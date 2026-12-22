(()=>{
  'use strict';
  if(!/^https?:$/.test(location.protocol)||location.hostname.endsWith('.github.io'))return;
  const walletKey='fh.collection.1',identity='fh.guest.code';
  const codeBefore=localStorage.getItem(identity);
  const slots=['fh_collector_closets_v1','fh.guest.closet-name','fh.dream.xi','fh.coach.v1','fh_daily_quiz_v1','fh_kit_guesser_stats_v1','fh_club_kit_guesser_stats_v1',
    'heritage.cup.1','heritage.cup.1.mode','heritage.cup.1.saves','heritage.cup.1.clubs'];
  let account=false,staticHost=false;
  let code,revision=0,wallet,tail=Promise.resolve(),initializing;
  const saved=new Map(),pending=new Map();
  function notice(message){
    const toast=document.createElement('div');
    toast.className='point-toast';toast.role='status';toast.textContent=message;
    (document.querySelector('dialog[open]')||document.body).append(toast);
    setTimeout(()=>toast.remove(),5500);
  }
  function accept(r){
    if(!r.wallet||r.revision<revision)return;
    const changed=revision!==r.revision;
    revision=r.revision;wallet=r.wallet;
    try{localStorage.setItem(walletKey,JSON.stringify(wallet))}catch{}
    if(changed){
      window.dispatchEvent(new Event('wallet-change'));
      document.getElementById('fhAlbum')?.refresh?.();
    }
  }
  async function request(payload){
    if(staticHost)throw Error('static_host');
    const response=await fetch('/api/guest',{method:'POST',headers:{'Content-Type':'application/json','X-FH-Guest':'1'},
      body:JSON.stringify({...payload,code,revision}),cache:'no-store',signal:AbortSignal.timeout(payload.op==='otp'?45000:20000)});
    if(response.status===404||response.status===405){staticHost=true;throw Error('static_host');}
    const data=await response.json();
    if(!response.ok){
      if(account&&response.status===401){location.reload();throw Error('Phiên đã hết hạn.')}
      if(data.code===code)accept(data);
      throw Error(data.error||'Không thể đồng bộ. Hãy thử lại.');
    }
    return data;
  }
  function save(slot){
    if(!slots.includes(slot))return;
    try{localStorage.setItem('fh.dirty.'+slot,'1')}catch{}
    clearTimeout(pending.get(slot));
    pending.set(slot,setTimeout(()=>flush(slot),400));
  }
  async function flush(slot){
    clearTimeout(pending.get(slot));pending.delete(slot);
    if(staticHost)return;
    try{
      await ready();
      const prev=saved.get(slot),content=localStorage.getItem(slot)??'null';
      if(!code||prev?.busy)return;
      if(prev?.content===content){localStorage.removeItem('fh.dirty.'+slot);return}
      const state={...prev,busy:true};saved.set(slot,state);
      try{
        const r=await request({type:'save',slot,content,rev:prev?.revision||0});
        saved.set(slot,{content,revision:r.revision});
        localStorage.setItem('fh.rev.'+slot,String(r.revision));
        if(content!==(localStorage.getItem(slot)??'null'))save(slot);
        else localStorage.removeItem('fh.dirty.'+slot);
      }finally{state.busy=false}
    }catch(e){if(!staticHost&&e.message!=='static_host')notice(e.message)}
  }
  async function init(){
    const raw=localStorage.getItem(walletKey);
    let legacy;
    if(!codeBefore&&raw&&['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
      try{legacy=JSON.parse(raw)}catch{}
    }
    const known={};
    for(const slot of slots)if(localStorage.getItem(slot)!==null)known[slot]=Number(localStorage.getItem('fh.rev.'+slot));
    const data=await request({type:'init',legacy,known,knownCode:codeBefore});
    if(!codeBefore&&raw&&legacy&&legacy.points!==data.wallet.points)try{localStorage.setItem('fh.legacy.wallet',raw)}catch{}
    const switched=codeBefore&&codeBefore!==data.code;
    account=!!data.account;
    code=data.code;
    localStorage.setItem(identity,code);
    if(switched){
      for(const key of ['fh_collector_user_v1','fh_community_ratings_v1','fh.wallet.seen','fh.legacy.wallet'])localStorage.removeItem(key);
    }
    const remote=new Map(data.saves.map(s=>[s.slot,s]));
    let restore=false;
    for(const slot of slots){
      const row=remote.get(slot),value=localStorage.getItem(slot);
      if(!switched&&localStorage.getItem('fh.dirty.'+slot)&&(!row||row.revision===Number(localStorage.getItem('fh.rev.'+slot)))){
        if(row)saved.set(slot,{revision:row.revision});
        save(slot);continue;
      }
      if(row){
        saved.set(slot,{...row,content:row.content??value});
        localStorage.setItem('fh.rev.'+slot,String(row.revision));
      }
      if(switched||row?.content!==undefined&&row.content!==(value??'null')){
        if(row&&row.content!=='null')localStorage.setItem(slot,row.content);
        else localStorage.removeItem(slot);
        localStorage.removeItem('fh.dirty.'+slot);
        restore=true;
      }else if(value!==null&&!row)save(slot);
    }
    if(restore){
      const name=JSON.parse(localStorage.getItem('fh.guest.closet-name')||'null');
      if(typeof name==='string'&&name)localStorage.setItem('fh_collector_user_v1',JSON.stringify({name}));
    }
    accept(data);
    if(restore)location.reload();
    return code;
  }
  function ready(){
    if(!initializing){
      initializing=(navigator.locks?navigator.locks.request('fh-guest-init',init):init()).catch(e=>{
        initializing=null;throw e;
      });
    }
    return initializing;
  }
  function action(type,payload={}){
    const result=tail.then(async()=>{
      await ready();
      const data=await request({...payload,type});
      accept(data);
      return data.result;
    });
    tail=result.catch(()=>{});
    return result;
  }
  async function transfer(type,secret){
    await ready();
    await tail;
    const name=JSON.parse(localStorage.getItem('fh_collector_user_v1')||'null')?.name;
    if(name)localStorage.setItem('fh.guest.closet-name',JSON.stringify(name));
    else localStorage.removeItem('fh.guest.closet-name');
    save('fh.guest.closet-name');
    for(const slot of slots){
      const deadline=Date.now()+20000;
      while(saved.get(slot)?.busy&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,40));
      if(localStorage.getItem('fh.dirty.'+slot))await flush(slot);
      if(localStorage.getItem('fh.dirty.'+slot))throw Error('Chưa đồng bộ xong. Hãy tải lại trang trước khi chuyển hồ sơ.');
    }
    return request(type==='account'?{type,...secret}:{type,secret});
  }
  window.FHGuest={ready,action,save,notice,transfer,get signedIn(){return account},
    async player(op,input={}){
      await ready();
      if(['register','login','google','logout','changePassword','changeEmail'].includes(op))return transfer('account',{op,...input});
      return request({type:'account',op,...input});
    },read:()=>wallet&&structuredClone(wallet),get code(){return code}};
  window.addEventListener('storage',e=>{
    if(e.key?.startsWith('fh.rev.')&&e.newValue){
      const slot=e.key.slice(7);
      if(slots.includes(slot)&&!pending.has(slot))saved.set(slot,{content:localStorage.getItem(slot)??'null',revision:Number(e.newValue)});
    }
    if(e.key===walletKey&&e.newValue&&JSON.stringify(wallet)!==e.newValue)action('sync').catch(()=>{});
    if(e.key===identity&&e.newValue&&code&&code!==e.newValue)location.reload();
  });
  window.addEventListener('online',()=>{
    for(const slot of slots)if(localStorage.getItem('fh.dirty.'+slot))save(slot);
    action('sync').catch(()=>{});
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)for(const slot of pending.keys())flush(slot);
  });
  ready().catch(e=>{if(!staticHost&&e?.message!=='static_host')notice('Chưa kết nối được hồ sơ khách. Hãy tải lại để đồng bộ.')});
})();
