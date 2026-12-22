const {acceptsGzip}=require('./http-runtime.cjs');
const gzip=require('node:util').promisify(require('node:zlib').gzip);
const ttl=new Map(Object.entries({
  '/api/fifa-rankings':60000,'/api/tournaments':15000,'/api/stats-leaders':60000,
  '/api/live-scores':1000,'/api/team-detail':30000,'/api/match-detail':5000,
  '/api/historic-team':600000,'/api/international-match':60000,
  '/api/player-profile':60000,'/api/career-goals':60000
}));
// Only public sports feeds can be shared across processes. Never cache profiles.
const redisFeeds=new Set(['/api/tournaments','/api/fifa-rankings','/api/live-scores','/api/stats-leaders']);
let redis;
if(process.env.FH_REDIS_URL){
  redis=require('redis').createClient({url:process.env.FH_REDIS_URL,disableOfflineQueue:true,
    socket:{connectTimeout:1500,reconnectStrategy:()=>5000}});
  redis.on('error',()=>{});
  redis.connect().then(()=>redis.unref?.()).catch(()=>{});
}
const records=new Map(),pending=new Map();
let total=0;
function reply(res,entry){
  if(res.destroyed||res.writableEnded)return;
  const zip=entry.packed&&acceptsGzip(res.req);
  if(zip)res.setHeader('Content-Encoding','gzip');
  res.setHeader('Vary','Accept-Encoding');
  const body=zip?entry.packed:entry.raw;
  res.writeHead(entry.status,{'Content-Type':entry.type,'Content-Length':body.length});
  res.end(body);
}
async function begin(req,res,url){
  const html=['/','/index.html'].includes(url.pathname);
  let lifetime=html?1500:ttl.get(url.pathname);
  if(!lifetime||req.method!=='GET')return false;
  const query=new URLSearchParams(url.searchParams);
  const force=query.get('refresh')==='1';
  if(html){
    for(const key of [...query.keys()])if(!['view','kit','id','h2h','h2h-nt'].includes(key))query.delete(key);
  }else if(['/api/fifa-rankings','/api/tournaments','/api/stats-leaders','/api/live-scores'].includes(url.pathname)){
    for(const key of [...query.keys()])query.delete(key);
    if(force)query.set('refresh','1');
  }
  query.sort();
  const key=(html?req.headers.host:'')+url.pathname+'?'+query;
  const entry=records.get(key);
  if(entry&&entry.until>Date.now()){reply(res,entry);return true;}
  const existing=pending.get(key);
  if(existing){existing.push(res);return true;}
  if(pending.size>=128){res.writeHead(503,{'Retry-After':'3'});res.end();return true;}
  const wait=[res];
  pending.set(key,wait);
  const timer=setTimeout(()=>{
    pending.delete(key);
    for(const client of wait)if(!client.destroyed){client.writeHead(504);client.end();}
  },90000);
  const shared=redisFeeds.has(url.pathname)&&!force?'fh:public:v1:'+url.pathname:null;
  res.finishShared=async(status,raw,type,expires=0)=>{
    if(pending.get(key)!==wait)return;
    const packed=raw.length>1024?await gzip(raw,{level:4}).catch(()=>null):null;
    if(pending.get(key)!==wait)return;
    clearTimeout(timer);
    pending.delete(key);
    const size=raw.length+(packed?.length||0);
    const result={status,raw,packed,type,size,until:expires||Date.now()+lifetime};
    if(shared&&redis?.isReady&&!expires&&status===200){
      redis.set(shared,result.until+'|'+raw.toString(),{PX:lifetime}).catch(()=>{});
    }
    if(status===200&&size<16*1024*1024){
      const previous=records.get(key);
      if(previous){records.delete(key);total-=previous.size;}
      while(total+size>48*1024*1024||records.size>=512){
        const first=records.keys().next().value;
        total-=records.get(first).size;records.delete(first);
      }
      total+=size;
      records.set(key,result);
    }
    for(const client of wait)reply(client,result);
  };
  if(shared&&redis?.isReady){
    const hit=await Promise.race([redis.get(shared).catch(()=>null),new Promise(resolve=>setTimeout(resolve,60,null))]);
    if(hit){
      const pos=hit.indexOf('|'),expires=Number(hit.slice(0,pos));
      if(expires>Date.now()){
        await res.finishShared(200,Buffer.from(hit.slice(pos+1)),'application/json; charset=utf-8',expires);
        return true;
      }
    }
  }
  return false;
}
function invalidate(prefix=''){
  for(const k of [...records.keys()]){
    if(!prefix||k.includes(prefix)){
      total-=records.get(k).size;
      records.delete(k);
    }
  }
  if(redis?.isReady){
    for(const feed of redisFeeds){
      if(!prefix||feed.includes(prefix))redis.del('fh:public:v1:'+feed).catch(()=>{});
    }
  }
}
async function close(){
  if(redis){
    const r=redis;redis=null;
    try{await r.quit()}catch{}
  }
}
module.exports={begin,invalidate,close};
