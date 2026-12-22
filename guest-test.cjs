'use strict';
// Local integration tests. Keep all data in a separate temporary database.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {Readable}=require('node:stream');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'fh-guests-'));
os.homedir=()=>dir;
delete process.env.FH_DATABASE_URL;
delete process.env.FH_REDIS_URL;
const guest=require('./guest-api.cjs'),db=require('./guest-db.cjs'),rules=require('./guest-rules'),wallet=require('./guest-wallet.cjs');
async function send(client,p){
  const req=Readable.from([Buffer.from(JSON.stringify({code:client.code,revision:client.revision,...p}))]);
  Object.assign(req,{method:'POST',headers:{cookie:client.cookie,'x-fh-guest':'1'},socket:{}});
  const res={setHeader(k,v){if(k==='Set-Cookie')client.cookie=v.split(';')[0]}};
  let out;
  await guest.handle(req,res,false,(_,status,data)=>{out={status,...data}});
  if(out.code)Object.assign(client,{code:out.code,revision:out.revision});
  return out;
}
async function test(){
  const a={},b={};
  const start=await send(a,{type:'init',legacy:{points:999999}});
  assert.equal(start.wallet.points,10);
  assert.equal((await send(a,{type:'init'})).wallet.points,10);
  await send(b,{type:'init'});
  assert.notEqual(a.code,b.code);
  assert.equal((await send(a,{type:'credit',points:1000})).status,400);
  assert.equal((await send(b,{type:'pack',code:a.code})).status,400);
  const results=await Promise.all([send(a,{type:'pack'}),send(a,{type:'pack'})]);
  assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);
  const after=(await send(a,{type:'sync'})).wallet;
  assert.equal(after.opened,1);assert.equal(after.last.length,10);
  assert(after.last.every(k=>typeof k==='string'&&k.length>2));
  assert.equal((await send(a,{type:'pack'})).status,400);
  const save={type:'save',slot:'fh.coach.v1',content:'{"year":2017}',rev:0};
  assert.equal((await send(a,save)).status,200);
  assert.equal((await send(a,save)).status,409);
  assert.equal((await send(a,{type:'init'})).saves[0].content,save.content);
  assert.equal((await send(b,{type:'init'})).saves.length,0);
  const ts=require('./tournaments-sync');
  const event={state:'pre',date:new Date(Date.now()+3600000).toISOString(),home:{name:'A'},away:{name:'B'},winProb:{home:50,draw:25,away:25}};
  ts.fetchMatchDetail=async()=>event;
  ts.snapshot=()=>({leagues:[{id:'test',fixtures:[{id:'123'}]}]});
  const bet={type:'predict',id:'123',league:ts.snapshot().leagues[0].id,stake:10,pick:0,rate:1.86};
  assert.equal((await send(b,{...bet,rate:99})).status,400);
  assert.equal((await send(b,bet)).wallet.points,0);
  assert.equal((await send(b,bet)).status,400);
  const clock=Date.now;
  Date.now=()=>clock()+7500000;
  event.state='post';event.home.score=2;event.away.score=0;
  assert.equal((await send(b,{...bet,type:'settle'})).wallet.points,19);
  assert.equal((await send(b,{...bet,type:'settle'})).status,400);
  Date.now=clock;

  // Test Parlay (2-match parlay) & Predictor Alias
  const aliasRes=await send(b,{type:'set_alias',alias:'CaoThuVietNam'});
  assert.equal(aliasRes.status,200);
  assert.equal(aliasRes.wallet.alias,'CaoThuVietNam');
  const evs={
    'p1':{state:'pre',date:new Date(Date.now()+3600000).toISOString(),home:{name:'Real'},away:{name:'Barca'},winProb:{home:50,draw:25,away:25}},
    'p2':{state:'pre',date:new Date(Date.now()+3600000).toISOString(),home:{name:'ManCity'},away:{name:'Arsenal'},winProb:{home:50,draw:25,away:25}}
  };
  ts.fetchMatchDetail=async(_,id)=>evs[id]||event;
  ts.snapshot=()=>({leagues:[{id:'test',fixtures:[{id:'p1'},{id:'p2'}],results:[]}]});
  const plBet=await send(b,{type:'parlay_predict',stake:10,legs:[{league:'test',id:'p1',pick:0},{league:'test',id:'p2',pick:0}]});
  assert.equal(plBet.status,200);
  assert.equal(plBet.wallet.points,9);
  const parlayId=plBet.result;
  evs.p1.state='post';evs.p1.home.score=2;evs.p1.away.score=1;
  evs.p2.state='post';evs.p2.home.score=3;evs.p2.away.score=0;
  const plSettled=await send(b,{type:'parlay_settle',parlayId});
  assert.equal(plSettled.status,200);
  assert(plSettled.wallet.points>30);
  const ctx=require('vm').createContext({window:{}});
  for(const f of ['kits-data','world-kits-data','champion-kits-data'])require('vm').runInContext(fs.readFileSync(f+'.js','utf8'),ctx);
  const kits=require('vm').runInContext('ALL_KITS',ctx),day=wallet.today();
  const answers=rules.questions(kits.filter(k=>k.realPhoto&&k.year>=1970),day).map(q=>q.kit.id);
  const five=(await send(a,{type:'quizSet',day})).result;
  assert.deepEqual(five.map(q=>q.id),answers);
  assert.deepEqual((await send(a,{type:'quizSet',day})).result,five);
  assert.equal((await send(a,{type:'daily',day,answers:answers.map(()=>'stale')})).status,400);
  const daily={type:'daily',day,answers};
  assert.equal((await send(a,daily)).result,30);
  assert.equal((await send(a,daily)).result,0);
  const target=rules.pickKit(kits.filter(k=>k.realPhoto&&k.year>=1966&&['UEFA','CONMEBOL','AFC','CAF','CONCACAF','OFC'].includes(k.confed)),day);
  assert.equal(start.wallet.kitDaily.id,target.id);
  const kit={day,target:target.id,attempt:0,hints:0};
  const hinted=await send(a,{...kit,type:'hint'});
  assert.equal(hinted.wallet.points,after.points+27);
  const resumed=await send(a,{type:'sync'});
  assert.deepEqual(resumed.wallet.kitDaily,hinted.wallet.kitDaily);
  assert.equal((await send(a,{...kit,type:'hint',target:'stale',hints:1})).status,400);
  assert.equal((await send(a,{type:'sync'})).wallet.points,hinted.wallet.points);
  const guess={...kit,type:'guess',hints:1,country:target.countryId,year:target.year};
  assert.equal((await send(a,guess)).wallet.points,after.points+47);
  assert.equal((await send(a,guess)).status,400);
  const other={},third={};
  await send(other,{type:'init'});await send(third,{type:'init'});
  const old=await send(a,{type:'issue'}),fresh=await send(a,{type:'issue'});
  assert.equal(fresh.status,200);
  assert.equal((await send(other,{type:'recover',secret:old.secret})).status,400);
  const race=await Promise.all([other,third].map(c=>send(c,{type:'recover',secret:fresh.secret})));
  assert.deepEqual(race.map(x=>x.status).sort(),[200,400]);
  const restored=await send(race[0].status===200?other:third,{type:'init'});
  assert.equal(restored.code,a.code);assert.equal(restored.wallet.opened,1);
  assert.equal(restored.saves[0].content,save.content);
  console.log('Single use and replacement: PASS');
  console.log('Guest isolation, check-in, CAS, packs, progress, predictions, quiz and kit: PASS');
}
async function benchmark(){
  // In-process concurrent sessions, never sends load to a network endpoint.
  for(const n of [100,500,1000,2000]){
    const clients=Array.from({length:n},()=>({}));
    const t=performance.now();
    const times=await Promise.all(clients.map(async c=>{
      const r=await send(c,{type:'init'});
      assert.equal(r.wallet.points,10);
      return performance.now()-t;
    }));
    assert.equal(new Set(clients.map(c=>c.code)).size,n);
    times.sort((a,b)=>a-b);
    console.log(n,'guest initializations: p95',Math.ceil(times[Math.floor(.95*n)]),'ms, batch',Math.ceil(performance.now()-t),'ms');
  }
  assert.equal((await db.list('',0)).total,3604);
}
test().then(()=>process.argv.includes('--bench')&&benchmark()).catch(e=>{console.error(e);process.exitCode=1});
