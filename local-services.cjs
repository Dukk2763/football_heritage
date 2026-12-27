'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const {randomBytes}=require('node:crypto');
const base=path.join(require('node:os').homedir(),'.footballheritage');
const dir=path.join(base,'runtime'),data=path.join(dir,'pgdata'),cfg=path.join(dir,'private.json');
const pgBin=path.join(dir,'node_modules','@embedded-postgres','windows-x64','native','bin');
const redisBin=path.join(dir,'redis','Redis-8.12.2-Windows-x64-msys2','redis-server.exe');
const enabled=path.join(dir,'enabled');
const run=(file,args)=>cp.execFileSync(path.join(pgBin,file+'.exe'),args,{cwd:dir,windowsHide:true,stdio:'inherit'});
function configure(localDb=true,localRedis=true){
  const c=JSON.parse(fs.readFileSync(cfg,'utf8'));
  if(localDb)process.env.FH_DATABASE_URL='postgres://fh_app:'+c.app+'@127.0.0.1:55432/footballheritage';
  if(localRedis)process.env.FH_REDIS_URL='redis://:'+c.cache+'@127.0.0.1:56379/0';
  return c;
}
function startPostgres(){
  const pidfile=path.join(data,'postmaster.pid');
  let alive=false;
  if(fs.existsSync(pidfile)){
    try{process.kill(Number(fs.readFileSync(pidfile,'utf8').split('\n')[0]),0);alive=true}catch{}
  }
  if(!alive)run('pg_ctl',['start','-D',data,'-l',path.join(dir,'postgres.log'),'-w']);
}
function startRedis(){
  const client=require('node:net').connect(56379,'127.0.0.1',()=>client.end());
  client.on('error',()=>{
    const child=cp.spawn(redisBin,['cache.conf'],{cwd:dir,windowsHide:true,detached:true,stdio:'ignore'});
    child.on('error',()=>console.warn('Redis chưa khởi động.'));
    child.unref();
  });
}
async function install(){
  if(!fs.existsSync(cfg)){
    const key=()=>randomBytes(28).toString('hex');
    fs.writeFileSync(cfg,JSON.stringify({root:key(),app:key(),cache:key()}),{flag:'wx',mode:0o600});
  }
  const c=configure();
  if(!fs.existsSync(path.join(data,'PG_VERSION'))){
    const pw=path.join(dir,'init-'+randomBytes(8).toString('hex'));
    fs.writeFileSync(pw,c.root+'\n',{mode:0o600,flag:'wx'});
    try{run('initdb',['-D',data,'-U','fh_owner','--pwfile='+pw,'-A','scram-sha-256','--locale=C','-E','UTF8'])}
    finally{fs.unlinkSync(pw)}
  }
  fs.writeFileSync(path.join(data,'postgresql.auto.conf'),"listen_addresses = '127.0.0.1'\nport = 55432\n");
  fs.writeFileSync(path.join(dir,'cache.conf'),'bind 127.0.0.1\nprotected-mode yes\nport 56379\nrequirepass '+c.cache+'\nsave ""\nappendonly no\nmaxmemory 96mb\nmaxmemory-policy allkeys-lru\nlogfile redis.log\n',{mode:0o600});
  startPostgres();
  startRedis();
  const root=new (require('pg').Client)({host:'127.0.0.1',port:55432,user:'fh_owner',password:c.root,database:'postgres'});
  await root.connect();
  try{
    if(!(await root.query("SELECT 1 FROM pg_roles WHERE rolname='fh_app'")).rowCount)
      await root.query("CREATE ROLE fh_app LOGIN PASSWORD '"+c.app+"'");
    if(!(await root.query("SELECT 1 FROM pg_database WHERE datname='footballheritage'")).rowCount)
      await root.query('CREATE DATABASE footballheritage OWNER fh_app');
    console.log('PostgreSQL', (await root.query('SHOW server_version')).rows[0].server_version);
  }finally{await root.end()}
  const cache=require('redis').createClient({url:process.env.FH_REDIS_URL,socket:{reconnectStrategy:n=>n<10?400:false}});
  cache.on('error',()=>{});
  await cache.connect();console.log('Redis',await cache.ping());await cache.quit();
}
function loadDotEnv(){
  try{
    const envFile=path.join(__dirname,'.env');
    if(!fs.existsSync(envFile))return;
    for(const line of fs.readFileSync(envFile,'utf8').split(/\r?\n/)){
      const m=/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
      if(!m||process.env[m[1]])continue;
      process.env[m[1]]=m[2].replace(/^(['"])(.*)\1$/,'$2');
    }
  }catch{}
}
exports.auto=(opts={})=>{
  loadDotEnv();
  const forceLocal=Boolean(opts&&opts.forceLocal||process.argv.includes('--local')||process.env.FH_USE_LOCAL==='1');
  if(forceLocal){
    if(process.env.FH_LOCAL_DATABASE_URL){
      process.env.FH_DATABASE_URL=process.env.FH_LOCAL_DATABASE_URL;
      if(process.env.FH_LOCAL_REDIS_URL)process.env.FH_REDIS_URL=process.env.FH_LOCAL_REDIS_URL;
      else if(process.platform==='win32'&&fs.existsSync(cfg)){configure(false,true);startRedis();}
      return;
    }
    if(process.platform==='win32'&&fs.existsSync(cfg)){
      configure(true,true);
      startPostgres();
      startRedis();
      return;
    }
  }
  if(process.platform!=='win32'||!fs.existsSync(enabled))return;
  const localDb=!process.env.FH_DATABASE_URL,localRedis=!process.env.FH_REDIS_URL;
  if(!localDb&&!localRedis)return;
  configure(localDb,localRedis);
  if(localDb)startPostgres();
  if(localRedis)startRedis();
};
exports.configure=configure;
exports.enabled=enabled;
if(require.main===module)install().catch(e=>{console.error(e.code||e.message);process.exitCode=1});

