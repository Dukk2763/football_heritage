const fs=require('node:fs');
const path=require('node:path');
const gzip=require('node:util').promisify(require('node:zlib').gzip);
const {createHash,randomBytes}=require('node:crypto');
const root=__dirname;
const local=ip=>['127.0.0.1','::1','::ffff:127.0.0.1'].includes(ip);
const indexPath=path.join(root,'index.html');
const publicFiles=new Set(['index.html','ao-can-3d.html','sw.js','manifest.json','favicon.ico']);
let indexMtime=0;
function syncPublicFiles(){
  try{
    const mt=fs.statSync(indexPath).mtimeMs;
    if(mt===indexMtime)return;
    indexMtime=mt;
    const html=fs.readFileSync(indexPath,'utf8');
    for(const match of html.matchAll(/(?:src|href)="([\w.-]+\.(?:css|js))(?:\?[^"]*)?"/g))publicFiles.add(match[1]);
  }catch{}
}
syncPublicFiles();
function publicPath(name){
  syncPublicFiles();
  if(/^references-dtqg\/[A-Za-z0-9_-]+\.(?:webp|jpe?g|png)$/.test(name))return true;
  if(publicFiles.has(name))return true;
  if(/^historical-teams\/[A-Z]{3}\d{4}\.json$/.test(name))return true;
  if(/^assets\/(?:data\/)?club-atlas\/[A-Z]{3}\.json$/.test(name))return true;
  if(name==='assets/data/kit-studio/world-clubs-catalog.json')return true;
  return name.startsWith('assets/') && !/[\\:\x00-\x1f]/.test(name) &&
    !name.split('/').some(part=>!part||part.startsWith('.')||/[. ]$/.test(part)) &&
    /\.(png|webp|gif|jpe?g|ico|svg|woff2?|ttf|avif)$/i.test(name);
}
function limits(server,admin=false){
  server.maxConnections=admin?100:10000;
  server.headersTimeout=10000;
  server.requestTimeout=30000;
  server.keepAliveTimeout=5000;
  server.maxHeadersCount=80;
  server.setTimeout(120000);
}
const buckets=new Map();
const policies={guest:[50,5],files:[900,100],api:[120,15],write:[20,1],feedback:[5,1/30],admin:[100,12],changes:[20,1]};
function allow(ip,group){
  const [burst,rate]=policies[group],now=Date.now(),key=ip+'|'+group;
  let bucket=buckets.get(key);
  if(!bucket){
    if(buckets.size>=50000)return false;
    bucket={tokens:burst,last:now};
    buckets.set(key,bucket);
  }
  bucket.tokens=Math.min(burst,bucket.tokens+Math.max(0,now-bucket.last)*rate/1000);
  bucket.last=now;
  if(bucket.tokens<1)return false;
  bucket.tokens--;
  return true;
}
setInterval(()=>{for(const [k,b] of buckets)if(Date.now()-b.last>300000)buckets.delete(k)},60000).unref();
function guard(req,res,admin=false){
  const ip=req.socket.remoteAddress;
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy',"frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'");
  function deny(status){
    res.setHeader('Cache-Control','no-store');
    if(status===429)res.setHeader('Retry-After','30');
    res.writeHead(status);res.end();return false;
  }
  if(!req.url.startsWith('/')||req.url.startsWith('//')||!req.headers.host)return deny(400);
  const write=['POST','DELETE'].includes(req.method);
  if(!write && !['GET','HEAD'].includes(req.method))return deny(405);
  if(write){
    if(req.headers['sec-fetch-site']==='cross-site')return deny(403);
    if(req.headers.origin && !['http://'+req.headers.host,'https://'+req.headers.host].includes(req.headers.origin))return deny(403);
  }
  if(admin && !local(ip))return deny(403);
  const api=req.url.startsWith('/api/');
  const group=admin?(write?'changes':'admin'):req.url==='/api/guest'?'guest':write&&!req.url.startsWith('/api/visit?')?
    (req.url.startsWith('/api/feedback')?'feedback':'write'):api?'api':'files';
  if(!allow(ip,group))return deny(429);
  return true;
}
function owner(req){
  const match=/(?:^|;\s*)fhDevice=([a-f0-9]{48})(?:;|$)/.exec(req.headers.cookie||'');
  return match?.[1];
}
function communityKey(req,res,name){
  let token=owner(req);
  if(!token){
    token=randomBytes(24).toString('hex');
    res.setHeader('Set-Cookie','fhDevice='+token+'; Path=/api/community; Max-Age=31536000; HttpOnly; SameSite=Strict'+(req.socket.encrypted||req.headers.origin?.startsWith('https://')?'; Secure':''));
  }
  return createHash('sha256').update(token+'|'+name).digest('hex');
}

// Share compressed bytes and in-flight reads. Check file timestamps again after a short window.
const files=new Map(),pending=new Map();
let bytes=0;
const budget=128*1024*1024;
async function readAsset(file){
  let item=files.get(file);
  if(item&&item.until>Date.now())return item;
  if(pending.has(file))return pending.get(file);
  const task=(async()=>{
    const stat=await fs.promises.stat(file);
    const tag='W/"'+stat.size+'-'+stat.mtimeMs+'"';
    if(item?.tag===tag){item.until=Date.now()+4000;return item;}
    const raw=await fs.promises.readFile(file);
    const packed=raw.length>1024&&/\.(css|js|json|svg|html)$/.test(file)?await gzip(raw,{level:4}):null;
    const size=raw.length+(packed?.length||0);
    if(item&&files.delete(file))bytes-=item.size;
    item={raw,packed,size,tag,until:Date.now()+4000};
    if(size<=budget){
      while(bytes+size>budget||files.size>=4000){
        const first=files.keys().next().value;
        bytes-=files.get(first).size;files.delete(first);
      }
      bytes+=size;files.set(file,item);
    }
    return item;
  })().finally(()=>pending.delete(file));
  pending.set(file,task);
  return task;
}
function acceptsGzip(req){
  return /(?:^|,)\s*gzip\s*(?:,|$)/i.test(req.headers['accept-encoding']||'');
}
async function serveFile(req,res,file,type){
  try{
    const item=await readAsset(file);
    const useZip=item.packed&&acceptsGzip(req);
    const body=useZip?item.packed:item.raw;
    res.setHeader('Vary','Accept, Accept-Encoding');
    res.setHeader('ETag',item.tag);
    if(!res.getHeader('Cache-Control')){
      const immutableLike=(req.url&&req.url.includes('?v='))||/\.(?:woff2?|ttf|ico)$/i.test(file)||/[\\/]assets[\\/](?:fifa|crests|heritage|club-logos|wc-logos|tour-logos|kit-studio)[\\/]/i.test(file);
      res.setHeader('Cache-Control',immutableLike?'public, max-age=86400':'public, max-age=0, must-revalidate');
    }
    if(req.headers['if-none-match']===item.tag){res.writeHead(304);return res.end();}
    if(useZip)res.setHeader('Content-Encoding','gzip');
    res.writeHead(200,{'Content-Type':type,'Content-Length':body.length});
    res.end(body);
  }catch{res.writeHead(404);res.end();}
}
const variants=new Map();
function webpVariant(file,ext){
  const hit=variants.get(file);
  if(hit&&hit.until>Date.now())return hit.task;
  const task=(async()=>{
    for(const candidate of [file+'.webp',file.slice(0,-ext.length)+'.webp']){
      try{await fs.promises.access(candidate);return candidate}catch{}
    }
    return null;
  })();
  if(variants.size>=6000)variants.delete(variants.keys().next().value);
  variants.set(file,{task,until:Date.now()+60000});
  return task;
}
module.exports={webpVariant,guard,limits,local,communityKey,publicPath,readAsset,serveFile,acceptsGzip};
