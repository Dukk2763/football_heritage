'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFile}=require('node:child_process');
const nodemailer=require('nodemailer');
const file=path.join(process.env.LOCALAPPDATA||os.homedir(),'FootballHeritage','admin','gmail.json');
const valid=user=>typeof user==='string'&&/^[a-z0-9.]+@gmail\.com$/i.test(user);
let cached;
function protect(value,encrypt){
  if(process.platform!=='win32')throw Error('Windows required');
  // DPAPI CurrentUser. Only the fixed command appears on the command line.
  const op=encrypt?'Protect':'Unprotect';
  const script=`$ErrorActionPreference='Stop';Add-Type -AssemblyName System.Security
    $bytes=[Convert]::FromBase64String([Console]::ReadLine())
    $result=[Security.Cryptography.ProtectedData]::${op}($bytes,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser)
    [Console]::Write([Convert]::ToBase64String($result))`;
  return new Promise((resolve,reject)=>{
    const proc=execFile('powershell.exe',['-NoProfile','-NonInteractive','-Command',script],{windowsHide:true,timeout:8000},(err,out)=>{
      if(err||!out.trim())return reject(Error('DPAPI unavailable'));
      resolve(encrypt?out.trim():Buffer.from(out.trim(),'base64').toString());
    });
    proc.stdin.on('error',()=>reject(Error('DPAPI unavailable')));
    proc.stdin.end((encrypt?Buffer.from(value).toString('base64'):value)+'\n');
  });
}
function transport(user,pass){
  return nodemailer.createTransport({host:'smtp.gmail.com',port:465,secure:true,
    auth:{user,pass},tls:{minVersion:'TLSv1.2'},connectionTimeout:8000,greetingTimeout:6000,socketTimeout:12000,
    disableFileAccess:true,disableUrlAccess:true});
}
function status(){
  if(process.env.FH_GMAIL_USER&&process.env.FH_GMAIL_APP_PASSWORD)return {user:process.env.FH_GMAIL_USER,env:true};
  if(fs.existsSync(file))return {user:JSON.parse(fs.readFileSync(file,'utf8')).user};
  return {};
}
async function configure(user,password){
  user=String(user||'').trim().toLowerCase();
  const pass=String(password||'').replace(/\s/g,'');
  if(!valid(user)||!/^[a-zA-Z0-9]{16}$/.test(pass)||status().env)throw Error('Invalid settings');
  const client=transport(user,pass);
  await client.verify();
  const encrypted=await protect(pass,true);
  fs.mkdirSync(path.dirname(file),{recursive:true,mode:0o700});
  const tmp=file+'.'+require('node:crypto').randomUUID();
  fs.writeFileSync(tmp,JSON.stringify({user,encrypted}),{flag:'wx',mode:0o600});
  fs.renameSync(tmp,file);
  cached={client,user};
}
async function send(email,purpose,code){
  if(!cached){
    const {user,env}=status();
    if(!user)throw Error('Not configured');
    const pass=env?process.env.FH_GMAIL_APP_PASSWORD.replace(/\s/g,''):await protect(JSON.parse(fs.readFileSync(file,'utf8')).encrypted,false);
    cached={user,client:transport(user,pass)};
  }
  const action=purpose==='email'?'đổi email đăng nhập':purpose==='register'?'đăng ký tài khoản':'đặt lại mật khẩu';
  await cached.client.sendMail({from:{name:'FootballHeritage',address:cached.user},to:{address:email,name:''},
    subject:'FootballHeritage · Mã xác minh '+action,
    text:'Mã '+action+' của bạn là '+code+'.\n\nMã có hiệu lực 10 phút và chỉ dùng một lần. Nhập mã vào đúng trình duyệt đã yêu cầu. Không chia sẻ mã với bất kỳ ai. Nếu bạn không yêu cầu, hãy bỏ qua thư này.'});
}
module.exports={send,status,configure};
