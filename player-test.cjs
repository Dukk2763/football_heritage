'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {Readable}=require('node:stream');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'fh-account-test-'));
let pgClient;
if(process.argv.includes('--pg')){
  require('./local-services.cjs').configure();
  require('./guest-wallet.cjs').ensureKitDay=async()=>false;
  const pg=require('pg');
  assert(process.env.FH_DATABASE_URL);
  pgClient=new pg.Client({connectionString:process.env.FH_DATABASE_URL});
  // Isolate all test rows in temporary tables on one dedicated connection.
  pg.Pool=class{
    on(){}
    async query(sql,args){
      if(sql.includes('CREATE TABLE')){
        await pgClient.connect();
        await pgClient.query('SET search_path TO pg_temp');
        sql=sql.replaceAll('CREATE TABLE','CREATE TEMP TABLE');
      }
      return pgClient.query(sql,args);
    }
  };
}else{
  os.homedir=()=>dir;
  delete process.env.FH_DATABASE_URL;
}
process.env.FH_GOOGLE_CLIENT_ID='test.apps.googleusercontent.com';
require('google-auth-library').OAuth2Client.prototype.verifyIdToken=async({idToken,audience})=>{
  assert.equal(audience,process.env.FH_GOOGLE_CLIENT_ID);
  if(idToken!=='fixture')throw Error('invalid');
  return {getPayload:()=>({email_verified:true,email:'fixture@example.org',sub:'test-only'})};
};
delete process.env.FH_REDIS_URL;
const guest=require('./guest-api.cjs'),db=require('./guest-db.cjs');
async function send(c,p){
  const req=Readable.from([Buffer.from(JSON.stringify({code:c.code,revision:c.revision,...p}))]);
  Object.assign(req,{method:'POST',headers:{cookie:Object.values(c.cookies).join('; '),'x-fh-guest':'1'},socket:{}});
  let result;
  await guest.handle(req,{setHeader(k,v){if(k==='Set-Cookie')c.cookies[v.split('=')[0]]=v.split(';')[0]}},false,(_,status,data)=>{result={status,...data}});
  if(result.wallet)Object.assign(c,{code:result.code,revision:result.revision});
  return result;
}
const account=async(c,op,input={})=>{
  const response=await send(c,{type:'account',op,...input});
  if(op==='otp')await new Promise(resolve=>setImmediate(resolve));
  return response;
};
const init=c=>send(c,{type:'init'});
const mail=require('./player-mail.cjs'),pins=new Map();
mail.status=()=>({user:'mock@gmail.com'});
mail.send=async(email,purpose,code)=>pins.set(email,code);
async function test(){
  const a={cookies:{}},b={cookies:{}};
  await init(a);await init(b);
  const codes=[a.code,b.code],password=require('crypto').randomBytes(18).toString('hex');
  const login={email:'test@example.org',password};
  const pack=await send(a,{type:'pack'});
  const old=structuredClone(a);
  const secret=(await send(a,{type:'issue'})).secret;
  for(const slot of ['fh.coach.v1','fh_collector_closets_v1','fh_daily_quiz_v1','fh_club_kit_guesser_stats_v1'])
    assert.equal((await send(a,{type:'save',slot,content:'{"test":true}',rev:0})).status,200);
  assert.equal((await account(a,'register',login)).status,400);
  assert.equal((await account(a,'otp',{purpose:'register',email:login.email})).status,200);
  assert.equal((await account(a,'register',{...login,otp:pins.get(login.email),nickname:'Người chơi'})).status,200);
  assert.equal((await init(a)).code,codes[0]);
  assert.notEqual((await init(old)).code,codes[0]);
  assert.notEqual((await send(b,{type:'recover',secret})).status,200);
  assert.notEqual((await account(b,'login',{...login,password:'wrong'})).status,200);
  assert.equal((await account(b,'login',login)).status,200);
  const synced=await init(b);
  assert.equal(synced.code,codes[0]);
  assert.deepEqual(synced.wallet.owned,pack.wallet.owned);
  assert.equal(synced.wallet.points,pack.wallet.points);
  assert.equal(synced.saves.length,4);
  assert.equal((await account(a,'board')).rows.length,0);
  assert.equal((await account(b,'profile',{listed:true,nickname:'Đội trưởng',avatar:'⚽'})).status,200);
  const top=(await account(a,'board')).rows[0];
  assert(top.me&&!top.email&&top.nickname==='Đội trưởng');
  assert.equal((await db.list(login.email,0)).total,1);
  assert.equal((await account(b,'logout')).status,200);
  assert.equal((await init(b)).code,codes[1]);
  await db.setLocked(a.code,true);
  assert.equal((await send(a,{type:'sync'})).status,401);
  assert.equal((await account(b,'board')).rows.length,0);
  assert.notEqual((await account(b,'login',login)).status,200);
  await db.setLocked(a.code,false);
  assert.equal((await send(a,{type:'sync'})).status,401);
  assert.equal((await account(b,'login',login)).status,200);
  assert.equal((await init(b)).code,codes[0]);
  await init(a);
  assert.equal((await db.list('',0,true)).total,1);
  const sessions=await db.sessions(b.code);
  assert.equal(sessions.length,1);
  assert(!sessions[0].token);
  assert(await db.revoke(b.code,sessions[0].id));
  assert.equal((await send(b,{type:'sync'})).status,401);
  await init(b);
  assert.equal((await account(b,'login',login)).status,200);
  await init(b);
  assert.equal((await account(b,'changePassword',{current:'bad',password:password+'1'})).status,400);
  assert.equal((await account(b,'changePassword',{current:password,password:password+'1'})).status,200);
  await init(b);
  assert.equal((await account(b,'login',{...login,password:password+'1'})).status,200);
  await init(b);
  assert.equal((await account(a,'otp',{purpose:'reset',email:login.email})).status,200);
  const reset={...login,password:password+'2',otp:pins.get(login.email)};
  assert.equal((await account(a,'resetPassword',{...reset,otp:'x'})).status,400);
  assert.equal((await account(a,'resetPassword',reset)).status,200);
  assert.equal((await account(a,'resetPassword',reset)).status,400);
  assert.equal((await send(b,{type:'sync'})).status,401);
  assert.equal((await account(a,'login',reset)).status,200);
  assert.deepEqual((await init(a)).wallet.owned,pack.wallet.owned);
  const email='updated@example.org';
  const taken='taken@example.org';
  await db.run('INSERT INTO player_accounts(owner,email,nickname,avatar) SELECT owner,?,?,? FROM guests WHERE code=?',taken,'Other','test',codes[1]);
  const blocked=await account(a,'otp',{purpose:'email',email:taken});
  const accepted=await account(a,'otp',{purpose:'email',email});
  assert.equal(accepted.status,200);
  assert.deepEqual(blocked,accepted);
  assert.deepEqual(await account(a,'otp',{purpose:'email',email:taken}),accepted);
  assert(!pins.has(taken));
  assert(pins.has(email));
  assert.equal((await account(a,'changeEmail',{current:reset.password,email:taken,otp:pins.get(email)})).status,400);
  const change={current:reset.password,email,otp:pins.get(email)};
  assert.equal((await account(a,'changeEmail',{...change,current:'bad'})).status,400);
  assert.equal((await account(a,'changeEmail',{...change,otp:'bad'})).status,400);
  assert.equal((await account(a,'changeEmail',change)).status,200);
  await init(a);
  assert.equal((await account(a,'login',reset)).status,400);
  assert.equal((await account(a,'login',{email,password:reset.password})).status,200);
  assert.deepEqual((await init(a)).wallet.owned,pack.wallet.owned);
  assert.equal(a.code,codes[0]);
  assert(await db.revoke(a.code,'all'));
  assert.equal((await db.sessions(a.code)).length,0);
  const google={cookies:{}},other={cookies:{}};
  await init(google);await init(other);
  assert.equal((await account(google,'google',{credential:'bad'})).status,400);
  assert.equal((await account(google,'otp',{purpose:'register',email:'fixture@example.org'})).status,200);
  assert.equal((await account(google,'google',{credential:'fixture',create:true,otp:pins.get('fixture@example.org')})).status,200);
  assert.equal((await account(other,'google',{credential:'fixture'})).status,200);
  assert.equal((await init(other)).code,google.code);
  console.log('Registration, guest data, login, sessions, profile, leaderboard and admin lock PASS');
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>pgClient?.end());
