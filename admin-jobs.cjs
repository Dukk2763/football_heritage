const fs = require('node:fs');
const path = require('node:path');
const DAY=86400000, VN=7*3600000;
function nextRun(mode,value,now){
  if(mode==='off')return null;
  if(mode==='interval' && Number.isInteger(value) && value>=5 && value<=10080)return now+value*60000;
  if(mode==='daily' && typeof value==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)){
    const [h,m]=value.split(':').map(Number);
    const today=Math.floor((now+VN)/DAY)*DAY-VN+(60*h+m)*60000;
    return today>now?today:today+DAY;
  }
  throw new Error('Lịch không hợp lệ');
}
function store(file,object){
  fs.writeFileSync(file+'.tmp',JSON.stringify(object));
  fs.renameSync(file+'.tmp',file);
}
function createJobs(folder,sources,info){
  const file=path.join(folder,'updates.json');
  const live=sources.filter(s=>s[4]);
  let state={schedules:{fifa:{mode:'interval',value:360,next:Date.now()}},history:[],feedback:{}};
  let error=false;
  try {if(fs.existsSync(file))state=JSON.parse(fs.readFileSync(file,'utf8'));}
  catch {error=true;}
  const running=new Map();
  function persist(){
    if(error)return;
    try {store(file,state);}catch {error=true;}
  }
  function schedule(id,mode,value){
    if(!live.some(s=>s[0]===id))throw Error();
    state.schedules[id]={mode,value:mode==='off'?null:value,next:nextRun(mode,value,Date.now())};
    persist();
  }
  function run(id,trigger,action){
    if(running.has(id))return running.get(id);
    const [,,,filename,refresh]=live.find(s=>s[0]===id);
    const started=Date.now(),before=info(filename).mtimeMs;
    const task=Promise.resolve().then(action||refresh).then(data=>{
      const updated=info(filename).mtimeMs>before;
      return {data,status:updated?'Đã ghi dữ liệu':'Giữ bản hiện có'};
    }).catch(failure=>({failure,status:'Cập nhật thất bại'})).then(result=>{
      running.delete(id);
      if(trigger!=='Trang web'||result.status!=='Giữ bản hiện có'){
        state.history.unshift({id,trigger,started,ended:Date.now(),status:result.status});
        state.history.length=Math.min(500,state.history.length);
        persist();
      }
      return result;
    });
    running.set(id,task);
    return task;
  }
  function tick(now=Date.now()){
    for(const [id] of live){
      const rule=state.schedules[id];
      if(!rule?.next || rule.next>now || running.has(id))continue;
      rule.next=nextRun(rule.mode,rule.value,now);
      persist();
      run(id,'Tự động');
    }
  }
  function feedback(id,status){
    if(!['new','active','done','archived'].includes(status))throw Error();
    state.completed??={};
    if(status==='done' && !state.completed[id])state.completed[id]=Date.now();
    if(status==='active'||status==='new')delete state.completed[id];
    state.feedback[id]=status;
    persist();
  }
  return {run,tick,schedule,feedback,state,live,get error(){return error;},
    status(id){return running.has(id)?'Đang cập nhật':state.history.find(h=>h.id===id)?.status;},
    async fromWeb(id,action){
      const result=await run(id,'Trang web',action);
      if(result.failure)throw result.failure;
      return result.data;
    }
  };
}
module.exports={createJobs,nextRun};
