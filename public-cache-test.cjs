'use strict';
// Simulate readers of a shared API response without network traffic.
const assert=require('node:assert/strict');
delete process.env.FH_REDIS_URL;
const cache=require('./public-cache.cjs'),runtime=require('./http-runtime.cjs');
const url=new URL('http://localhost/api/live-scores');
async function exercise(n){
  let served=0,complete=0;
  const t=performance.now();
  const clients=Array.from({length:n},(_,i)=>{
    const req={method:'GET',headers:{'accept-encoding':i%2?'gzip':'identity'}};
    const headers={};
    const res={req,setHeader(k,v){headers[k]=v},writeHead(status){assert.equal(status,200)},end(data){
      assert.equal(headers['Content-Encoding'],i%2?'gzip':undefined);
      assert.ok(data.length);
      complete++;
    }};
    return cache.begin(req,res,url).then(async shared=>{
      if(!shared){
        served++;
        await res.finishShared(200,Buffer.from(JSON.stringify({updates:'a'.repeat(8192)})),'application/json');
      }
    });
  });
  await Promise.all(clients);
  assert.equal(complete,n);
  assert.equal(served,1);
  console.log(n,'readers of one live score update:',served,'producer,',Math.ceil(performance.now()-t),'ms');
}
(async()=>{
  for(const path of ['/api/guest','/api/feedback/notifications','/api/community','/api/visit']){
    assert.equal(await cache.begin({method:'GET'},{},new URL(path,url)),false);
  }
  for(const path of ['guest-db.cjs','guests.sqlite','admin.js','package-lock.json','node_modules/pg/lib/index.js'])assert.equal(runtime.publicPath(path),false);
  for(const n of [100,500,1000,2000]){
    await exercise(n);
    if(n!==2000)await new Promise(resolve=>setTimeout(resolve,1050));
  }
})().catch(e=>{console.error(e);process.exitCode=1});
