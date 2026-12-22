'use strict';
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {randomBytes,timingSafeEqual,scrypt}=require('node:crypto');
const derive=require('node:util').promisify(scrypt);
const token=()=>randomBytes(32).toString('hex');
const hash=(password,salt)=>derive(password,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024});
const same=(a,b)=>a.length===b.length&&timingSafeEqual(a,b);
const minute=60000;
function create(dir=path.join(process.env.LOCALAPPDATA||os.homedir(),'FootballHeritage','admin')){
  fs.mkdirSync(dir,{recursive:true,mode:0o700});
  const account=path.join(dir,'account.json'),setup=path.join(dir,'setup.txt');
  let user=fs.existsSync(account)?JSON.parse(fs.readFileSync(account,'utf8')):null;
  if(!user&&!fs.existsSync(setup))fs.writeFileSync(setup,randomBytes(18).toString('base64url'),{flag:'wx',mode:0o600});
  if(user&&fs.existsSync(setup))fs.unlinkSync(setup);
  const recoveryFile=path.join(dir,'recovery.txt');
  let recovery=null;
  function clearRecovery(){
    recovery=null;
    try{fs.unlinkSync(recoveryFile)}catch(err){if(err.code!=='ENOENT')console.warn('Cannot remove expired admin recovery file')}
  }
  clearRecovery();
  const sessions=new Map();
  let busy=false,failures=[],blocked=0;
  function revoke(id){
    const s=sessions.get(id);
    sessions.delete(id);
    if(s)for(const stream of s.streams)stream.end();
  }
  function valid(id){
    const s=sessions.get(id);
    if(!s)return false;
    if(Date.now()>=s.end||Date.now()>=s.idle){revoke(id);return false}
    return true;
  }
  const timer=setInterval(()=>{if(recovery&&Date.now()>=recovery.until)clearRecovery();for(const id of sessions.keys())valid(id)},10000);
  timer.unref();
  function read(req){
    const id=/(?:^|;\s*)fhAdmin=([0-9a-f]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1];
    return valid(id)?id:null;
  }
  function cookie(res,id){
    res.setHeader('Set-Cookie','fhAdmin='+id+'; Path=/; HttpOnly; SameSite=Strict'+(id?'':'; Max-Age=0'));
  }
  async function action(req,res,route,send){
    const id=read(req);
    if(route==='/auth/logout'){
      revoke(id);cookie(res,'');return send(200,{ok:true});
    }
    if(route==='/auth/activity'){
      if(!id)return send(401,null);
      sessions.get(id).idle=Date.now()+30*minute;
      return send(200,{ok:true});
    }
    const change=route==='/auth/change',reset=route==='/auth/reset';
    if(change&&!id)return send(401,null);
    if(!change&&!reset&&!['/auth/login','/auth/setup','/auth/request'].includes(route))return send(404,null);
    if((route==='/auth/setup')!==!user)return send(409,null);
    if(busy||Date.now()<blocked){
      res.setHeader('Retry-After',String(Math.max(1,Math.ceil((blocked-Date.now())/1000))));
      return send(429,null);
    }
    if(route==='/auth/request'){
      if(!recovery||Date.now()>=recovery.until||!fs.existsSync(recoveryFile)){
        clearRecovery();
        const code=randomBytes(18).toString('base64url');
        try{fs.writeFileSync(recoveryFile,code,{flag:'wx',mode:0o600})}catch{return send(500,null)}
        recovery={code,until:Date.now()+10*minute};
      }
      return send(200,{expires:recovery.until});
    }
    let body;
    try{
      let len=0,chunks=[];
      for await(const chunk of req){
        if((len+=chunk.length)>4096)return send(413,null);
        chunks.push(chunk);
      }
      body=JSON.parse(Buffer.concat(chunks).toString());
    }catch{return send(400,null)}
    if(busy||Date.now()<blocked)return send(429,null);
    if((route==='/auth/setup')!==!user)return send(409,null);
    if((change||reset)&&body&&typeof body==='object')body.username=user.username;
    if(typeof body?.username!=='string'||typeof body.password!=='string'||body.password.length>256||body.username.length>64)return send(400,null);
    const username=body.username.trim().normalize('NFC'),password=body.password;
    function denied(status=401){
      const now=Date.now();
      failures=failures.filter(t=>now-t<10*minute);
      failures.push(now);
      if(failures.length>=5){blocked=now+5*minute;failures=[]}
      return send(status,null);
    }
    busy=true;
    try{
      if(change||reset){
        if(change){
          if(typeof body.current!=='string'||body.current.length>256)return send(400,null);
          const current=await hash(body.current,user.salt);
          if(!same(current,Buffer.from(user.digest,'hex')))return denied(403);
        }else if(!recovery||Date.now()>=recovery.until||typeof body.code!=='string'||
          !same(Buffer.from(body.code.trim()),Buffer.from(recovery.code)))return denied(403);
        if(password.trim().length<15||password.toLowerCase()===username.toLowerCase())return send(422,null);
        if(change?password===body.current:same(await hash(password,user.salt),Buffer.from(user.digest,'hex')))return send(400,null);
        const salt=token(),digest=(await hash(password,salt)).toString('hex');
        if(change&&!valid(id))return send(401,null);
        if(reset&&(!recovery||Date.now()>=recovery.until))return send(403,null);
        const record={username,salt,digest};
        const temp=account+'.'+token()+'.tmp';
        try{
          fs.writeFileSync(temp,JSON.stringify(record),{flag:'wx',mode:0o600});
          fs.renameSync(temp,account);
        }finally{fs.rmSync(temp,{force:true})}
        user=record;
        clearRecovery();
        for(const key of sessions.keys())revoke(key);
        failures=[];cookie(res,'');
        return send(200,{ok:true});
      }
      if(!user){
        if(!/^[\p{L}\p{M}0-9._-]{3,64}$/u.test(username)||password.trim().length<15||password.toLowerCase()===username.toLowerCase())return send(422,null);
        const code=fs.readFileSync(setup,'utf8').trim();
        if(!code||typeof body.code!=='string'||!same(Buffer.from(code),Buffer.from(body.code.trim())))return denied();
        const salt=token(),digest=(await hash(password,salt)).toString('hex');
        const record={username,salt,digest};
        fs.writeFileSync(account,JSON.stringify(record),{flag:'wx',mode:0o600});
        user=record;
        fs.unlinkSync(setup);
      }else{
        const actual=await hash(password,user.salt);
        if(!same(actual,Buffer.from(user.digest,'hex'))||username!==user.username)return denied();
      }
      failures=[];revoke(id);
      if(sessions.size>=5)revoke(sessions.keys().next().value);
      const key=token();
      sessions.set(key,{end:Date.now()+480*minute,idle:Date.now()+30*minute,streams:new Set()});
      cookie(res,key);return send(200,{ok:true});
    }catch{return send(500,null)}
    finally{busy=false}
  }
  return {read,action,needsSetup:()=>!user,attach(id,res){
    const s=sessions.get(id);
    if(!s)return res.end();
    s.streams.add(res);res.once('close',()=>s.streams.delete(res));
  }};
}
module.exports={create};
