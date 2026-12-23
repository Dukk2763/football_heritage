'use strict';
const {credit,bonuses,catalogRules,pickKit,questions}=require('./guest-rules');
const {randomInt}=require('node:crypto');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const dateFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'});
const today=()=>dateFormat.format(new Date());
function check(ok,message='Yêu cầu không hợp lệ'){
  if(!ok)throw Object.assign(Error(message),{status:400});
}
function empty(){return {points:0,owned:{},awards:{},days:{},opened:0,last:[],ledger:[]}}
function login(a,day=today()){
  if(a.lastLogin>=day)return false;
  a.streak=Date.parse(day)-Date.parse(a.lastLogin)===86400000?(a.streak||1)+1:1;
  credit(a,bonuses[(a.streak-1)%7],'Điểm danh · ngày '+a.streak);
  a.lastLogin=day;
  return true;
}
let assets;
function load(){
  if(assets)return assets;
  const ctx=vm.createContext({window:{}});
  for(const file of ['cup-national','legends-data','ballondor-data','honours-data','kits-data','world-kits-data','champion-kits-data']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,file+'.js'),'utf8'),ctx);
  }
  const catalog=new Map(),normal=[],icons=[];
  for(const [c,t] of Object.entries(ctx.window.CUP_NATIONAL)){
    t.players.forEach(([name,,pos,,id],j)=>{
      const key=id?'n'+id+'-'+c:c+'-'+j;
      catalog.set(key,{name,c,pos});normal.push(key);
    });
  }
  for(const p of ctx.window.LEGENDS_DATA){
    const key='icon-'+p.id;
    catalog.set(key,{name:p.name,c:p.countryCode,pos:p.pos});icons.push(key);
  }
  const {tasks,trios}=catalogRules(catalog,c=>c,ctx.window.FC_HONOURS);
  const kits=vm.runInContext('ALL_KITS',ctx).filter(k=>k.realPhoto);
  const pool=kits.filter(k=>k.year>=1966&&['UEFA','CONMEBOL','AFC','CAF','CONCACAF','OFC'].includes(k.confed));
  assets={catalog,icons,normal,tasks,special:trios.flatMap(t=>t[1].map(id=>'icon-'+id)),kits:kits.filter(k=>k.year>=1970),pool,countries:vm.runInContext('COUNTRIES_DATA',ctx)};
  return assets;
}
function pack(a,p){
  const {normal,icons,tasks}=load();
  try{require('./guest-rules').openPacks(a,p,normal,icons,randomInt)}
  catch(e){check(false,e.message)}
  const unlocked=[];
  for(const [id,title,count,need,bonus] of tasks(a)){
    if(count>=need&&!a.awards[id]){
      unlocked.push('Đạt mốc «'+title+'» (bấm Mốc thưởng để nhận +'+bonus+' điểm)');
    }
  }
  return unlocked;
}
function claim(a,p){
  const {tasks}=load();
  const row=tasks(a).find(([id])=>id===p.id);
  check(row,'Mốc thưởng không tồn tại.');
  const [id,title,count,need,bonus]=row;
  check(count>=need&&!a.awards[id],'Mốc thưởng chưa đủ điều kiện hoặc đã nhận trước đó.');
  credit(a,bonus,'Mốc thưởng · '+title);
  a.awards[id]=true;
  return {id,title,bonus};
}
let currentPool;
async function dailyCatalog(day){
  if(!process.env.FH_DATABASE_URL)return load();
  if(currentPool?.day===day)return currentPool;
  const db=require('./heritage-db.cjs');
  const {rows}=await db.query(`SELECT k.id,k.country_id AS "countryId",k.year,k.real_photo AS "realPhoto",k.confed,n.name,n.flag
    FROM kits k JOIN nations n ON n.id=k.country_id
    WHERE (k.data->>'qualityHidden' IS DISTINCT FROM 'true' OR k.custom_photo <> '')
    AND (k.real_photo <> '' OR k.custom_photo <> '') AND k.year>=1916
    AND k.confed IN ('UEFA','CONMEBOL','AFC','CAF','CONCACAF','OFC')`);
  check(rows.length,'Chưa tải được kho áo đấu.');
  const countries=Array.from(new Map(rows.map(k=>[k.countryId,{id:k.countryId,name:k.name,flag:k.flag,confed:k.confed}])).values());
  return currentPool={day,pool:rows,countries};
}
async function ensureKitDay(a,day=today()){
  if(a.kitDaily?.date===day)return false;
  const target=pickKit((await dailyCatalog(day)).pool,day);
  a.kitDaily={date:day,id:target.id,guesses:[],status:'playing',hintLevel:0,reward:0};
  return true;
}
async function kit(a,p,day){
  await ensureKitDay(a,day);
  const {pool,countries}=await dailyCatalog(day);
  const target=pool.find(k=>k.id===a.kitDaily.id);
  check(target,'Mẫu áo của ván này không còn trong kho.');
  const d=a.kitDaily;
  check(p.day===day&&p.target===d.id&&d.status==='playing'&&d.guesses.length===p.attempt&&d.hintLevel===p.hints,'Ván này đã thay đổi. Hãy tải lại trang.');
  if(p.type==='hint'){
    check(d.hintLevel<2&&a.points>=3,'Không đủ điểm hoặc đã dùng hết gợi ý.');
    credit(a,-3,'Đoán áo ĐTQG · Gợi ý '+(++d.hintLevel));return;
  }
  const c=countries.find(c=>c.id===p.country);
  check(c&&Number.isInteger(p.year)&&p.year>=1930&&p.year<=2026);
  const countryHit=c.id===target.countryId,yearDiff=p.year-target.year;
  d.guesses.push({countryName:c.name,countryFlag:c.flag,confed:c.confed,year:p.year,countryHit,confedHit:c.confed===target.confed,yearDiff});
  if(countryHit&&Math.abs(yearDiff)<=1){
    d.status='won';d.reward=20-5*(d.guesses.length-1);
    if(d.reward)credit(a,d.reward,'Đoán áo ĐTQG · Đúng lượt '+d.guesses.length);
  }else if(d.guesses.length>=5)d.status='lost';
}
async function quizSet(a,day){
  if(a.dailySet?.day===day)return a.dailySet.items;
  const {pool}=await dailyCatalog(day);
  const items=questions(pool,day).map(q=>({id:q.kit.id,opts:q.opts.map(k=>k.id)}));
  check(items.length===5,'Không tải được bộ câu hỏi.');
  a.dailySet={day,items};
  return items;
}
async function daily(a,p,day){
  check(p.day===day&&Array.isArray(p.answers)&&p.answers.length===5);
  if(p.answers.every(x=>x===null||x===''))return 0;
  if(Object.hasOwn(a.days,day))return 0;
  const qs=await quizSet(a,day);
  check(p.answers.every((v,i)=>v===null||v===''||qs[i].opts.includes(v)),'Bộ câu hỏi đã thay đổi. Hãy mở lại thử thách.');
  const n=qs.filter((q,i)=>q.id===p.answers[i]).length;
  const value=n===5?30:n*5;
  a.days[day]=value;
  credit(a,value,'Thử thách ngày · '+n+'/5');
  return value;
}
const inflight=new Map();
async function match(p,a){
  check(typeof p.league==='string'&&/^[\w.-]{1,45}$/.test(p.league)&&typeof p.id==='string'&&/^[\w-]{1,32}$/.test(p.id));
  const key=JSON.stringify([p.league,p.id]),t=a.tickets?.[key];
  const src=require('./tournaments-sync');
  if(p.type==='settle'){
    check(t&&!t.settled&&Date.now()>=t.start);
  }else{
    check(!t&&Number.isSafeInteger(p.stake)&&p.stake>0&&p.stake<=a.points&&[0,1,2].includes(p.pick));
    const league=src.snapshot().leagues.find(l=>l.id===p.league);
    check(league?.fixtures?.some(m=>String(m.id)===p.id),'Trận đấu chưa có trong lịch dự đoán.');
  }
  const final=t&&src.snapshot().leagues.find(l=>l.id===p.league)?.results?.find(m=>String(m.id)===p.id&&m.state==='post');
  if(!final&&!inflight.has(key))inflight.set(key,src.fetchMatchDetail(p.league,p.id).finally(()=>inflight.delete(key)));
  const d=final||await inflight.get(key);
  check(d?.home&&d?.away&&!/cancel|postpon|abandon|suspend|hoãn|hủy/i.test(d.statusText||''),'Chưa xác minh được trận đấu.');
  const ids=[d.home,d.away].map(x=>String(x.teamId||''));
  if(t){
    check(d.state==='post'&&[d.home.score,d.away.score].every(n=>/^\d+$/.test(String(n)))&&t.ids.every((id,i)=>!id||!ids[i]||id===ids[i]),'Chưa có kết quả chính thức.');
    const x=+d.home.score,y=+d.away.score;
    t.settled=Date.now();t.won=t.pick===(x>y?0:x===y?1:2);
    t.result=x+'–'+y+' · '+(t.won?'Đúng':'Sai');
    credit(a,t.won?t.returnPoints:0,t.name+' · '+t.result);
    return t.result;
  }
  const start=Date.parse(d.date),values=['home','draw','away'].map(k=>Number(d.winProb?.[k]));
  check(d.state==='pre'&&Date.now()<start-300000,'Đã đóng dự đoán cho trận này.');
  check(values.every(n=>Number.isFinite(n)&&n>=0)&&values.some(Boolean));
  const {stake,pick,id,league}=p,sum=values.reduce((x,y)=>x+y);
  const rate=Math.max(1.1,Math.round(0.93*sum/Math.max(values[pick],sum*0.01)*100)/100);
  const returnPoints=Math.round(stake*rate);
  check(rate===p.rate&&Number.isSafeInteger(returnPoints),'Tỷ lệ đã thay đổi. Hãy mở lại trận đấu.');
  const name=d.home.name+' – '+d.away.name,pickName=[d.home.name,'Hòa',d.away.name][pick];
  (a.tickets??={})[key]={league,id,start,ids,name,pick,pickName,stake,rate,returnPoints};
  credit(a,-stake,'Dự đoán '+name+' · '+pickName);
}
async function parlay(p,a){
  const src=require('./tournaments-sync');
  if(p.type==='parlay_settle'){
    const pl=a.parlays?.[p.parlayId];
    check(pl&&!pl.settled&&Array.isArray(pl.legs)&&pl.legs.length>=2);
    let anyLost=false,allDone=true;
    for(const leg of pl.legs){
      const key=JSON.stringify([leg.league,leg.id]);
      const final=src.snapshot().leagues.find(l=>l.id===leg.league)?.results?.find(m=>String(m.id)===leg.id&&m.state==='post');
      if(!final&&!inflight.has(key))inflight.set(key,src.fetchMatchDetail(leg.league,leg.id).finally(()=>inflight.delete(key)));
      const d=final||await inflight.get(key);
      if(d?.state==='post'&&[d.home?.score,d.away?.score].every(n=>/^\d+$/.test(String(n)))){
        const x=+d.home.score,y=+d.away.score,hit=leg.pick===(x>y?0:x===y?1:2);
        leg.settled=true;leg.won=hit;leg.score=x+'–'+y;
        if(!hit)anyLost=true;
      }else{
        allDone=false;
      }
    }
    check(anyLost||allDone,'Vé xiên chưa có đủ kết quả chính thức.');
    pl.settled=Date.now();
    pl.won=!anyLost&&allDone;
    pl.result=pl.won?('Thắng xiên '+pl.legs.length+' (+'+pl.returnPoints+'đ)'):'Trượt xiên';
    credit(a,pl.won?pl.returnPoints:0,'Vé xiên '+pl.legs.length+' trận · '+pl.result);
    return pl.result;
  }
  check(Array.isArray(p.legs)&&p.legs.length>=2&&p.legs.length<=4,'Vé xiên cần từ 2 đến 4 trận khác nhau.');
  check(Number.isSafeInteger(p.stake)&&p.stake>0&&p.stake<=a.points,'Số điểm đặt không hợp lệ.');
  const seen=new Set();
  const builtLegs=[];
  let prod=1;
  for(const item of p.legs){
    check(item&&typeof item.league==='string'&&/^[\w.-]{1,45}$/.test(item.league)&&typeof item.id==='string'&&/^[\w-]{1,32}$/.test(item.id)&&[0,1,2].includes(item.pick));
    const key=JSON.stringify([item.league,item.id]);
    check(!seen.has(key),'Mỗi trận chỉ được chọn 1 lần trong vé xiên.');
    seen.add(key);
    const lg=src.snapshot().leagues.find(l=>l.id===item.league);
    check(lg?.fixtures?.some(m=>String(m.id)===item.id),'Có trận trong vé xiên chưa mở dự đoán.');
    if(!inflight.has(key))inflight.set(key,src.fetchMatchDetail(item.league,item.id).finally(()=>inflight.delete(key)));
    const d=await inflight.get(key);
    check(d?.home&&d?.away&&!/cancel|postpon|abandon|suspend|hoãn|hủy/i.test(d.statusText||''),'Chưa xác minh được trận đấu.');
    const start=Date.parse(d.date),values=['home','draw','away'].map(k=>Number(d.winProb?.[k]));
    check(d.state==='pre'&&Date.now()<start-300000,'Có trận trong vé xiên đã đóng dự đoán.');
    check(values.every(n=>Number.isFinite(n)&&n>=0)&&values.some(Boolean));
    const sum=values.reduce((x,y)=>x+y);
    const rate=Math.max(1.1,Math.round(0.93*sum/Math.max(values[item.pick],sum*0.01)*100)/100);
    prod*=rate;
    builtLegs.push({
      league:item.league,
      id:item.id,
      start,
      name:d.home.name+' – '+d.away.name,
      pick:item.pick,
      pickName:[d.home.name,'Hòa',d.away.name][item.pick],
      rate
    });
  }
  const bonusMul=builtLegs.length===4?1.10:builtLegs.length===3?1.05:1.00;
  const combinedRate=Math.round(prod*bonusMul*100)/100;
  const returnPoints=Math.round(p.stake*combinedRate);
  check(Number.isSafeInteger(returnPoints)&&returnPoints>=p.stake);
  const parlayId='pl_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
  (a.parlays??={})[parlayId]={
    id:parlayId,
    created:Date.now(),
    stake:p.stake,
    bonusPct:builtLegs.length===4?10:builtLegs.length===3?5:0,
    combinedRate,
    returnPoints,
    legs:builtLegs
  };
  credit(a,-p.stake,'Dự đoán xiên '+builtLegs.length+' trận (×'+combinedRate+')');
  return parlayId;
}
function setAlias(a,p){
  const clean=String(p.alias||'').replace(/[^\p{L}\p{N}\s._-]/gu,'').trim().slice(0,26);
  check(clean.length>=2,'Biệt danh cần ít nhất 2 ký tự.');
  a.alias=clean;
  return clean;
}
function career(a,p,day){
  check(p.day===day,'Đã sang ngày mới. Hãy tải lại trang.');
  const attempt=Number(p.attempt);
  check(Number.isInteger(attempt)&&attempt>=1&&attempt<=5,'Số lượt không hợp lệ.');
  const store=(a.careerDays??={});
  if(store[day])return 0;
  const reward=Math.max(10,30-5*(attempt-1));
  store[day]=reward;
  credit(a,reward,'Đoán cầu thủ (Career Path) · Lượt '+attempt+'/5');
  return reward;
}
async function apply(a,p){
  const day=today();
  switch(p.type){
    case 'pack':return pack(a,p);
    case 'claimAll':return require('./guest-rules').claimAll(a,load().tasks(a));
    case 'claim':return claim(a,p);
    case 'quizSet':check(p.day===day,'Đã sang ngày mới. Hãy tải lại trang.');return quizSet(a,day);
    case 'daily':return daily(a,p,day);
    case 'career':return career(a,p,day);
    case 'guess':case 'hint':return kit(a,p,day);
    case 'predict':case 'settle':return match(p,a);
    case 'parlay_predict':case 'parlay_settle':return parlay(p,a);
    case 'set_alias':return setAlias(a,p);
    default:check(false);
  }
}
module.exports={ensureKitDay,empty,login,apply,check,today};
