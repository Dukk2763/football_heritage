'use strict';
const {randomInt,randomBytes,createHmac,timingSafeEqual}=require('node:crypto');
const mail=require('./player-mail.cjs');
const {check}=require('./guest-wallet.cjs');
const secret=randomBytes(32),codes=new Map(),cooldowns=new Map();
const digest=(key,code)=>createHmac('sha256',secret).update(key+'|'+code).digest();
const keyOf=(owner,email,purpose)=>owner+'|'+purpose+'|'+email;
const sweep=setInterval(()=>{
  const now=Date.now();
  for(const [k,v] of codes)if(v.until<=now)codes.delete(k);
  for(const [k,t] of cooldowns)if(t<=now)cooldowns.delete(k);
},60000);
sweep.unref();
async function issue(owner,email,purpose,version){
  check(mail.status().user,'Chưa cấu hình Gmail gửi mã. Vui lòng liên hệ quản trị viên.');
  const now=Date.now(),key=keyOf(owner,email,purpose);
  if(cooldowns.get(purpose+email)>now)return;
  cooldowns.set(purpose+email,now+60000);
  codes.delete(key);

  const code=String(randomInt(1000000)).padStart(6,'0');
  const entry={digest:digest(key,code),left:5,until:now+600000,version};
  // Keep SMTP latency and delivery failures out of the public response.
  setImmediate(async()=>{
    if(version===undefined)return;
    codes.set(key,entry);
    try{await mail.send(email,purpose,code)}
    catch{
      if(codes.get(key)===entry)codes.delete(key);
      console.warn('OTP delivery failed. Check Gmail SMTP settings.');
    }
  });
}
function consume(owner,email,purpose,input){
  const key=keyOf(owner,email,purpose),entry=codes.get(key);
  const err='Mã xác minh không đúng hoặc đã hết hạn. Hãy yêu cầu mã mới nếu cần.';
  check(entry&&entry.until>Date.now(),err);
  if(--entry.left<=0)codes.delete(key);
  check(typeof input==='string'&&/^\d{6}$/.test(input)&&timingSafeEqual(entry.digest,digest(key,input)),err);
  codes.delete(key);
  return entry.version;
}
module.exports={issue,consume};
