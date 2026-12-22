const sources=require('./national-sources.json');
const parse=require('./national-roster.cjs');
const heritageDb=require('./heritage-db.cjs');
const cache=new Map();
async function load(code,year){
  if(heritageDb.isConfigured()){
    try{
      const pgRow=await heritageDb.getNationalSquads({code,year,kind:'career'});
      if(pgRow?.players?.length)return pgRow;
    }catch{}
  }
  const url=sources[code].replace('/2026/', '/'+year+'/');
  const file=require('path').join(require('os').tmpdir(),'cup-rosters-20261215',code+year+'.json');
  let local;
  try{
    const cached=JSON.parse(await require('fs/promises').readFile(file,'utf8'));
    if(cached.url===url&&cached.players?.length)local=cached.players;
  }catch{}
  const res=local?null:await fetch(url,{signal:AbortSignal.timeout(6000)});
  if(res?.status===429)module.exports.throttled=true;
  if(res&&!res.ok)throw Error('Roster unavailable');
  const players=(local||parse(await res.text())).sort((a,b)=>b[4]*3+b[5]-a[4]*3-a[5]).map(([name,pos,role])=>{
    const parts=name.split(' ');
    return [code==='VIE'?[parts.pop(),...parts].join(' '):name,role,pos];
  });
  return players.length?{url,players}:null;
}
module.exports=function team(params){
  const code=params.get('code'),year=Number(params.get('year'));
  if(!Object.hasOwn(sources,code)||!Number.isInteger(year)||year<1872||year>2025)return Promise.resolve(null);
  const key=code+year;
  if(!cache.has(key)){
    if(cache.size>=400)cache.delete(cache.keys().next().value);
    cache.set(key,load(code,year).catch(()=>{cache.delete(key);return null}));
  }
  return cache.get(key);
};
