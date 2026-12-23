'use strict';
const players=require('./player-accounts.cjs');
const db=require('./guest-db.cjs');
const heritageDb=require('./heritage-db.cjs');
const {check,login,apply,empty,ensureKitDay}=require('./guest-wallet.cjs');
const reqIp=req=>String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'').split(',')[0].trim();
const logEvent=(entry)=>{heritageDb.addLog(entry).catch(()=>{})};
const {randomBytes,createHash,createCipheriv,createDecipheriv}=require('node:crypto');
const hash=s=>createHash('sha256').update(s).digest('hex');
const slots=new Set(['fh_collector_closets_v1','fh.guest.closet-name','fh.dream.xi','fh.coach.v1','fh_daily_quiz_v1','fh_kit_guesser_stats_v1','fh_club_kit_guesser_stats_v1','fh_career_path_stats_v1','fh_bookmarks_v1',
  'heritage.cup.1','heritage.cup.1.mode','heritage.cup.1.saves','heritage.cup.1.clubs','fh.notif.seen']);
function cookie(req,res,token){
  res.setHeader('Set-Cookie','fhGuest='+token+'; Path=/api; Max-Age=31536000; HttpOnly; SameSite=Strict'+(req.socket.encrypted||req.headers.origin?.startsWith('https://')?'; Secure':''));
}
function identity(req,res){
  let token=/(?:^|;\s*)fhGuest=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1];
  if(!token){
    if(!res)return;
    token=randomBytes(32).toString('hex');
    cookie(req,res,token);
  }
  const owner=hash(token);
  return {owner,token,code:hash('public:'+owner).slice(0,12)};
}
// The random recovery secret never goes into the database. Only it can decrypt the cookie.
const recoveryKey=secret=>createHash('sha256').update('key:'+secret).digest();
async function issue(guest){
  const secret=randomBytes(16).toString('hex').toUpperCase();
  const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',recoveryKey(secret),iv);
  const sealed=Buffer.concat([iv,cipher.update(guest.token,'hex'),cipher.final(),cipher.getAuthTag()]);
  const expires=Date.now()+90*86400000;
  await db.issue(guest.owner,hash('lookup:'+secret),sealed.toString('base64'),expires);
  return {secret:'FH-'+secret.match(/.{4}/g).join('-'),expires};
}
async function redeem(req,res,guest,input){
  const secret=String(input||'').replace(/[\s-]/g,'').toUpperCase().replace(/^FH/,'');
  const row=/^[A-F0-9]{32}$/.test(secret)&&await db.consume(hash('lookup:'+secret),guest.owner);
  check(row,'Mã không hợp lệ, đã dùng, hết hạn hoặc thuộc hồ sơ hiện tại.');
  const bytes=Buffer.from(row.sealed,'base64');
  const cipher=createDecipheriv('aes-256-gcm',recoveryKey(secret),bytes.subarray(0,12));
  cipher.setAuthTag(bytes.subarray(-16));
  const token=Buffer.concat([cipher.update(bytes.subarray(12,-16)),cipher.final()]).toString('hex');
  check(hash(token)===row.owner);
  check(await players.resolve(req,{owner:row.owner}),'Hồ sơ đã gắn tài khoản. Hãy đăng nhập.');
  cookie(req,res,token);
  return {restored:true};
}
async function body(req){
  let size=0;const chunks=[];
  for await(const b of req){
    size+=b.length;
    if(size>5*1024*1024)throw Object.assign(Error('Bản lưu quá lớn.'),{status:413});
    chunks.push(b);
  }
  try{return JSON.parse(Buffer.concat(chunks).toString())}catch{check(false)}
}
// Migration is restricted to direct development use on the local machine.
function localImport(a){
  check(a&&Number.isSafeInteger(a.points)&&a.points>=0&&Number.isInteger(a.opened)&&a.opened>=0&&a.owned&&a.awards&&a.days&&Array.isArray(a.last));
  check(Array.isArray(a.ledger)&&a.ledger.every(t=>typeof t.label==='string'&&Number.isSafeInteger(t.value)&&Number.isFinite(t.time)));
  return a;
}
async function handle(req,res,local,send){
  const t0=Date.now();
  let p,guestCode='';
  try{
    check(req.method==='POST'&&req.headers['x-fh-guest']==='1');
    p=await body(req);
    check(p&&typeof p.type==='string');
    const init=p.type==='init';
    let guest=await resolve(req);
    if(!guest&&init)guest=identity({headers:{},socket:req.socket},res);
    if(!guest)return send(res,401,{error:'Phiên đã hết hạn. Hãy tải lại trang.'});
    if(!init&&p.code!==guest.code&&req.headers.cookie?.includes('fhPlayer='))return send(res,401,{error:'Phiên đã thay đổi. Hãy tải lại trang.'});
    const {owner,code}=guest;
    guestCode=code;
    if(!init)check(p.code===code,'Phiên đã thay đổi. Hãy tải lại trang.');
    if(p.type==='account'){
      const out=await players.action(req,res,guest,p);
      if(p.op&&p.op!=='me'&&p.op!=='board'){
        logEvent({
          level:'info',category:'auth',action:'account_'+p.op,
          message:'Thành công: '+p.op,
          actor:String(p.email||guest.account?.email||code),
          method:'POST',path:'/api/guest',status:200,durationMs:Date.now()-t0,ip:reqIp(req),
          meta:{op:p.op,code,nickname:p.nickname||out?.profile?.nickname||''}
        });
      }
      return send(res,200,out);
    }
    if(guest.account&&['issue','recover'].includes(p.type))check(false,'Vui lòng đăng xuất trước khi chuyển hồ sơ khách.');
    if(p.type==='recover'){
      const out=await redeem(req,res,guest,p.secret);
      logEvent({level:'info',category:'auth',action:'guest_recover',message:'Khôi phục hồ sơ khách thành công',actor:code,method:'POST',path:'/api/guest',status:200,durationMs:Date.now()-t0,ip:reqIp(req)});
      return send(res,200,out);
    }
    if(p.type==='issue'){
      const out=await issue(guest);
      logEvent({level:'info',category:'auth',action:'guest_issue_code',message:'Tạo mã khôi phục hồ sơ khách',actor:code,method:'POST',path:'/api/guest',status:200,durationMs:Date.now()-t0,ip:reqIp(req)});
      return send(res,200,out);
    }
    if(p.type==='save'){
      check(slots.has(p.slot)&&Number.isSafeInteger(p.rev)&&typeof p.content==='string'&&Buffer.byteLength(p.content)<=4194304);
      let parsed;
      try{parsed=JSON.parse(p.content)}catch{check(false)}
      const result=p.slot==='fh.notif.seen'
        ? await db.mergeNotifSeen(owner,parsed)
        : await db.save(owner,p.slot,p.content,p.rev);
      return send(res,result?200:409,result||{error:'Bản lưu đã thay đổi ở thẻ khác. Hãy tải lại trang.'});
    }
    let row=await db.read(owner);
    if(!row&&init){
      const a=local&&!req.headers['x-forwarded-for']&&!req.headers.forwarded&&!process.env.FH_DATABASE_URL&&process.env.NODE_ENV!=='production'&&p.legacy?localImport(p.legacy):empty();
      login(a);await ensureKitDay(a);
      await db.create(owner,code,a,Date.now());
      row=await db.read(owner);
    }
    check(row,'Hãy tải lại trang để kết nối lại.');
    const a=JSON.parse(row.wallet);
    let revision=row.revision,result;
    const sync=init||p.type==='sync';
    const conflict=async()=>{
      const latest=await db.read(owner);
      send(res,409,{code,revision:latest.revision,wallet:JSON.parse(latest.wallet),error:'Ví đã thay đổi. Hãy kiểm tra lại trước khi tiếp tục.'});
    };
    if(!sync&&p.revision!==revision)return await conflict();
    const changed=login(a);
    const newRound=sync&&await ensureKitDay(a);
    if(!sync)result=await apply(a,p);
    if(changed||newRound||!sync){
      if(!await db.update(owner,revision,a))return await conflict();
      revision++;
    }else if(init)await db.touch(owner);
    const saves=(init||(p.type==='sync'&&p.known&&typeof p.known==='object'))
      ? await db.slots(owner,init?(p.knownCode===code?p.known:null):p.known)
      : undefined;
    return send(res,200,{code,revision,wallet:a,result,saves,account:!!guest.account});
  }catch(e){
    const st=e.status||503;
    if(!e.status)console.error('Guest storage:',e.code||e.name);
    logEvent({
      level:st>=500?'error':'warn',
      category:p?.type==='account'?'auth':'guest',
      action:(p?.type==='account'&&p?.op)?('account_'+p.op+'_failed'):('guest_'+(p?.type||'error')),
      message:e.status?e.message:(e.message||e.code||e.name||'Guest storage error'),
      actor:String(p?.email||guestCode||'anonymous'),
      method:'POST',path:'/api/guest',status:st,durationMs:Date.now()-t0,ip:reqIp(req),
      meta:{type:p?.type||'',op:p?.op||'',code:e.code||''}
    });
    send(res,st,{error:e.status?e.message:'Tạm thời không thể lưu dữ liệu.'});
  }
}
const resolve=req=>players.resolve(req,identity(req));
module.exports={identity,resolve,handle};
