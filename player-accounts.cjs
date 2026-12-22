'use strict';
const {randomBytes,createHash,scrypt,timingSafeEqual}=require('node:crypto');
const {run}=require('./guest-db.cjs');
const {check}=require('./guest-wallet.cjs');
const token=()=>randomBytes(32).toString('hex');
const hash=s=>createHash('sha256').update(s).digest('hex');
const clientId=process.env.FH_GOOGLE_CLIENT_ID||'';
const avatars=['⚽','🏟️','🦁','🐯','🐉','🦅','🦊','🐼','⭐','🔥','🧤','👟'];
const derive=require('node:util').promisify(scrypt);
const attempts=new Map();
let busy=0,google;
async function passwordHash(input,salt){
  if(busy>=2)throw Object.assign(Error('Máy chủ đang bận. Vui lòng thử lại.'),{status:429});
  busy++;
  try{return await derive(input,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024})}
  finally{busy--}
}
function limit(key,max){
  const now=Date.now();
  if(attempts.size>1000)for(const [k,v] of attempts)if(v.until<now)attempts.delete(k);
  let a=attempts.get(key);
  if(!a||now>=a.until)attempts.set(key,a={n:0,until:now+300000});
  if(++a.n>max)throw Object.assign(Error('Đã thử quá nhiều lần. Vui lòng thử lại sau 5 phút.'),{status:429});
}
function cookie(req,res,value){
  res.setHeader('Set-Cookie','fhPlayer='+value+'; Path=/api; Max-Age='+(value?2592000:0)+'; HttpOnly; SameSite=Strict'+(req.socket.encrypted||req.headers.origin?.startsWith('https://')?'; Secure':''));
}
const sessionKey=req=>/(?:^|;\s*)fhPlayer=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1];
async function resolve(req,guest){
  const key=sessionKey(req);
  if(key){
    const [row]=await run('SELECT a.owner,g.code FROM player_sessions s JOIN player_accounts a ON a.owner=s.owner JOIN guests g ON g.owner=a.owner WHERE s.token=? AND s.expires>? AND a.locked=0 AND a.version=s.version',hash(key),Date.now());
    if(row)return {...row,account:true};
  }
  if(guest&&(await run('SELECT 1 FROM player_accounts WHERE owner=?',guest.owner)).length)return null;
  return guest;
}
function nickname(value){
  const n=String(value||'').normalize('NFC').trim();
  check(/^[\p{L}\p{M}0-9 _.\-]{2,30}$/u.test(n),'Tên hiển thị cần 2–30 chữ cái, chữ số, dấu cách, chấm, gạch ngang hoặc gạch dưới.');
  return n;
}
async function avatar(value){
  if(avatars.includes(value))return value;
  check(typeof value==='string'&&value.length<180000&&/^data:image\/(jpeg|webp|png);base64,/.test(value),'Ảnh không hợp lệ.');
  try{
    const b=await require('sharp')(Buffer.from(value.split(',')[1],'base64'),{limitInputPixels:1024*1024}).resize(96,96).webp({quality:80}).toBuffer();
    return 'data:image/webp;base64,'+b.toString('base64');
  }catch{check(false,'Không đọc được ảnh.')}
}
async function action(req,res,g,p){
  const owner=g.owner;
  if(p.op==='me'){
    const profile=g.account?(await run('SELECT email,nickname,avatar,listed FROM player_accounts WHERE owner=?',owner))[0]:null;
    return {profile,avatars,clientId};
  }
  if(p.op==='board'){
    const rows=await run('SELECT a.nickname,a.avatar,g.points,g.packs,g.code FROM player_accounts a JOIN guests g ON g.owner=a.owner WHERE a.listed=1 AND a.locked=0 ORDER BY g.points DESC,g.packs DESC,g.code LIMIT 100');
    return {rows:rows.map(({code,...r})=>({...r,me:code===g.code}))};
  }
  if(p.op==='logout'){
    if(sessionKey(req))await run('DELETE FROM player_sessions WHERE token=?',hash(sessionKey(req)));
    cookie(req,res,'');return {ok:true};
  }
  if(p.op==='profile'){
    check(g.account,'Vui lòng đăng nhập.');
    const name=nickname(p.nickname);
    const pic=p.avatar?await avatar(p.avatar):null;
    await run('UPDATE player_accounts SET nickname=?,avatar=COALESCE(?,avatar),listed=? WHERE owner=? AND locked=0',name,pic,p.listed===true?1:0,owner);
    return {ok:true};
  }

  const ip=req.socket.remoteAddress||'local';
  limit('ip:'+ip,40);
  const otp=require('./player-otp.cjs');
  const address=String(p.email||'').trim().toLowerCase();
  if(p.op==='otp'){
    const changing=p.purpose==='email';
    check(changing?g.account:!g.account&&['register','reset'].includes(p.purpose),'Yêu cầu không hợp lệ.');
    check(address.length<=254&&/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$/.test(address),'Email không hợp lệ.');
    limit('mail:'+ip,10);limit('mailOwner:'+owner,5);limit('allMail',50);
    const [row]=await run('SELECT owner,version,locked FROM player_accounts WHERE email=?',address);
    let version;
    if(changing){
      const [self]=await run('SELECT email,version,digest FROM player_accounts WHERE owner=? AND locked=0',owner);
      check(self?.digest,'Hãy đặt mật khẩu qua Quên mật khẩu trước khi đổi email.');
      check(address!==self.email,'Hãy nhập địa chỉ email mới.');
      if(!row)version=self.version;
    }else if(p.purpose==='register')version=row?undefined:0;
    else if(row&&!row.locked)version=row.owner+':'+row.version;
    await otp.issue(owner,address,p.purpose,version);
    return {ok:true};
  }
  if(p.op==='changeEmail'){
    check(g.account,'Vui lòng đăng nhập.');
    limit('current:'+owner,6);
    const [row]=await run('SELECT salt,digest,version FROM player_accounts WHERE owner=? AND locked=0',owner);
    check(row?.digest&&typeof p.current==='string'&&p.current.length<=256&&timingSafeEqual(await passwordHash(p.current,row.salt),Buffer.from(row.digest,'hex')),'Mật khẩu hiện tại không đúng.');
    check(otp.consume(owner,address,'email',p.otp)===row.version,'Mã đã hết hiệu lực.');
    const result=await run('UPDATE player_accounts SET email=?,version=version+1 WHERE owner=? AND version=? AND locked=0 AND NOT EXISTS (SELECT 1 FROM player_accounts WHERE email=?) RETURNING owner',address,owner,row.version,address);
    check(result.length,'Không thể đổi email. Hãy kiểm tra lại địa chỉ.');
    cookie(req,res,'');return {ok:true};
  }
  if(['resetPassword','changePassword'].includes(p.op)){
    const reset=p.op==='resetPassword';
    check(reset?!g.account:g.account,'Vui lòng tải lại trang.');
    limit('password:'+owner,8);
    check(typeof p.password==='string'&&p.password.trim().length>=15&&p.password.length<=256,'Mật khẩu cần 15–256 ký tự.');
    const version=reset?otp.consume(owner,address,'reset',p.otp):null;
    const [row]=await run('SELECT owner,email,digest,salt,version FROM player_accounts WHERE locked=0 AND '+(reset?'email':'owner')+'=?',reset?address:owner);
    check(row&&(!reset||row.owner+':'+row.version===version),'Yêu cầu đã hết hiệu lực.');
    const matches=async value=>row.digest&&timingSafeEqual(await passwordHash(value,row.salt),Buffer.from(row.digest,'hex'));
    if(!reset){
      limit('current:'+row.owner,6);
      check(typeof p.current==='string'&&p.current.length<=256&&await matches(p.current),'Mật khẩu hiện tại không đúng.');
    }
    check(p.password.toLowerCase()!==row.email&&!(await matches(p.password)),'Mật khẩu mới phải khác email và mật khẩu cũ.');
    const salt=token(),digest=(await passwordHash(p.password,salt)).toString('hex');
    const rows=await run('UPDATE player_accounts SET salt=?,digest=?,version=version+1 WHERE owner=? AND version=? AND locked=0 RETURNING owner',salt,digest,row.owner,row.version);
    check(rows.length,'Yêu cầu đã hết hiệu lực.');
    cookie(req,res,'');return {ok:true};
  }
  check(!g.account&&['login','register','google'].includes(p.op),'Vui lòng tải lại trang.');
  let account,email,salt=null,digest=null,sub=null;
  if(p.op==='google'){
    check(clientId&&typeof p.credential==='string'&&p.credential.length<8192,'Google chưa được cấu hình.');
    google??=new (require('google-auth-library').OAuth2Client)(clientId);
    let payload;
    try{payload=(await google.verifyIdToken({idToken:p.credential,audience:clientId})).getPayload()}catch{check(false,'Không xác minh được tài khoản Google.')}
    check(payload?.email_verified&&payload.sub&&payload.email,'Google chưa xác minh email.');
    sub=payload.sub;email=payload.email.toLowerCase();
    [account]=await run('SELECT owner,version,locked FROM player_accounts WHERE google_id=?',sub);
    if(!account&&p.create===true)otp.consume(owner,email,'register',p.otp);
    check(account||p.create===true,'Chưa có tài khoản Google này. Hãy chọn Đăng ký để giữ hồ sơ khách.');
  }else{
    email=String(p.email||'').trim().toLowerCase();
    check(email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),'Email không hợp lệ.');
    check(typeof p.password==='string'&&p.password.length<=256,'Mật khẩu không hợp lệ.');
    limit('email:'+email,10);
    if(p.op==='login'){
      [account]=await run('SELECT owner,salt,digest,locked,version FROM player_accounts WHERE email=?',email);
      const actual=await passwordHash(p.password,account?.salt||token());
      check(account?.digest&&timingSafeEqual(actual,Buffer.from(account.digest,'hex')),'Email hoặc mật khẩu không đúng.');
      attempts.delete('email:'+email);
    }else{
      check(p.password.trim().length>=15&&p.password.toLowerCase()!==email,'Chọn mật khẩu ít nhất 15 ký tự, khác email.');
      if(p.nickname)nickname(p.nickname);
      otp.consume(owner,email,'register',p.otp);
      salt=token();digest=(await passwordHash(p.password,salt)).toString('hex');
    }
  }
  if(!account){
    const name=nickname(p.nickname||'Cầu thủ '+g.code.slice(-5));
    [account]=await run('INSERT INTO player_accounts(owner,email,salt,digest,google_id,nickname,avatar,listed) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT DO NOTHING RETURNING owner,version,locked',owner,email,salt,digest,sub,name,avatars[0],p.listed===true?1:0);
    check(account,'Không thể đăng ký. Nếu đã có tài khoản, hãy chọn Đăng nhập.');
    await run('DELETE FROM guest_recovery WHERE owner=?',owner);
  }
  check(!account.locked,'Tài khoản đang bị khóa. Hãy liên hệ quản trị viên.');
  const session=token();
  await run('DELETE FROM player_sessions WHERE expires<=? OR (owner=? AND version<>?)',Date.now(),account.owner,account.version);
  await run('INSERT INTO player_sessions(token,owner,expires,version) VALUES(?,?,?,?)',hash(session),account.owner,Date.now()+2592000000,account.version);
  cookie(req,res,session);
  return {ok:true};
}
module.exports={resolve,action};
