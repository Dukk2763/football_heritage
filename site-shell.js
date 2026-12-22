(()=>{
  const byId=id=>document.getElementById(id);
  const toTop=byId('backToTopBtn');
  const toggleTop=()=>toTop.classList.toggle('hidden',window.scrollY<320);
  window.addEventListener('scroll',toggleTop,{passive:true});
  toggleTop();
  toTop.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  const number=n=>n.toLocaleString('vi-VN');
  byId('aboutTeams').textContent=number(window.FIFA_INITIAL_DATA.men.teams.length);
  byId('aboutKits').textContent=number(window.__FH_ALL_KITS.length);
  byId('aboutEditions').textContent=number(window.ChampionsTimeline.rows.length);
  for(const [id,label] of [['aboutKits','mẫu áo'],['aboutTeams','đội tuyển']]){
    const item=document.createElement('span'),value=document.createElement('b');
    value.textContent=byId(id).textContent;
    item.append(value,' '+label);
    byId('footNumbers').append(item);
  }
  const editions=window.ChampionsTimeline.rows;
  const clubs=new Set(window.CHAMPIONS_TOURNAMENTS.filter(t=>t.group==='club').map(t=>t.id));
  const clubCount=editions.filter(row=>clubs.has(row[1])).length;
  byId('footHistory').textContent='Lịch sử vô địch · '+number(editions.length)+' kỳ';
  byId('footHistory').append(Object.assign(document.createElement('small'),{
    textContent:number(editions.length-clubCount)+' kỳ ĐTQG · '+number(clubCount)+' kỳ CLB'
  }));
  let lastView;
  function countView(){
    const view=new URLSearchParams(location.search).get('view')||'gallery';
    if(view===lastView || !/^https?:$/.test(location.protocol)) return;
    lastView=view;
    if(window.FHGuest)FHGuest.ready().then(()=>reportView(view,'1')).catch(()=>{});
    else reportView(view,'1');
  }
  function reportView(view,kind){
    fetch('/api/visit?view='+encodeURIComponent(view),{method:'POST',headers:{'X-FH-View':kind},keepalive:true,referrerPolicy:'no-referrer'}).catch(()=>{});
  }
  function heartbeat(){
    if(lastView && !document.hidden)reportView(lastView,'ping');
  }
  setInterval(heartbeat,20000);
  document.addEventListener('visibilitychange',heartbeat);
  window.addEventListener('fh:view',countView);
  window.addEventListener('popstate',countView);
  countView();

  const bell=byId('walletBell'),badge=bell.querySelector('span'),panel=byId('walletInbox');
  const mark=byId('walletSeen'),list=byId('walletEvents');
  const key='fh.wallet.seen';
  const date=new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'});
  const pendingKey='fh.feedback.pending',itemsKey='fh.feedback.completed',seenKey='fh.feedback.seen',notifSeenSlot='fh.notif.seen';
  const stored=()=>JSON.parse(localStorage.getItem(itemsKey)||'[]');
  const readSyncedSeen=()=>{try{return JSON.parse(localStorage.getItem(notifSeenSlot)||'null')||{}}catch{return {}}};
  let checking=false;
  function showReviewToast(text,isGain){
    const n=document.createElement('div');
    n.className='point-toast fh-review-toast '+(isGain?'is-approved':'is-rejected');
    n.setAttribute('role','status');
    n.textContent=text;
    (document.querySelector('dialog[open]')||document.body).append(n);
    setTimeout(()=>n.remove(),8500);
  }
  async function checkFeedback(forceBoot){
    if(checking||document.hidden||(!forceBoot&&!localStorage.getItem(pendingKey)))return;
    checking=true;
    try{
      const response=await fetch('/api/feedback/notifications',{cache:'no-store'});
      if(!response.ok)return;
      const {items,pending}=await response.json();
      if(!Array.isArray(items))return;
      const prevIds=new Set(stored().map(item=>item.id));
      const merged=new Map(stored().map(item=>[item.id,item]));
      const newlyReviewed=[];
      for(const item of items){
        if(!prevIds.has(item.id))newlyReviewed.push(item);
        merged.set(item.id,item);
      }
      localStorage.setItem(itemsKey,JSON.stringify([...merged.values()].sort((a,b)=>b.time-a.time).slice(0,60)));
      if(pending)localStorage.setItem(pendingKey,'1');
      else localStorage.removeItem(pendingKey);
      render();
      for(const item of newlyReviewed){
        if(item.kind==='photo-request'){
          window.dispatchEvent(new CustomEvent('fh:photo-reviewed',{detail:item}));
          if(item.decision==='approved'){
            showReviewToast(`✅ Admin đã DUYỆT link ảnh bạn đóng góp cho mẫu áo «${item.kitTitle}» — đã áp dụng cho toàn bộ người dùng!`,true);
          }else{
            showReviewToast(`❌ Admin đã TỪ CHỐI đề xuất ảnh toàn hệ thống cho mẫu áo «${item.kitTitle}»${item.adminNote?' · Ghi chú: '+item.adminNote:'.'}`,false);
          }
        }
      }
    }catch{}finally{checking=false;}
  }
  window.addEventListener('feedback-sent',()=>checkFeedback(true));
  document.addEventListener('visibilitychange',()=>checkFeedback(false));
  setInterval(()=>checkFeedback(false),6000);
  checkFeedback(true);
  function position(){
    const box=bell.getBoundingClientRect();
    panel.style.top=(box.bottom+10)+'px';
    panel.style.right=Math.max(10,Math.min(innerWidth-panel.offsetWidth-10,innerWidth-box.right))+'px';
    panel.style.maxHeight=Math.max(140,innerHeight-box.bottom-30)+'px';
  }
  function render(){
    const {ledger=[]}=FHWallet.read();
    const notices=stored();
    const synced=readSyncedSeen();
    const seen=Math.max(Number(localStorage.getItem(seenKey)||0),Number(synced.feedbackTime||0));
    const localWalletSeen=Number(localStorage.getItem(key)||0);
    const syncedWalletCount=Number(synced.walletCount||0);
    const syncedWalletTime=Number(synced.walletTime||0);
    const countUnread=Math.max(0,ledger.length-Math.max(localWalletSeen,syncedWalletCount));
    const timeUnread=syncedWalletTime>0?ledger.filter(item=>Number(item.time||0)>syncedWalletTime).length:countUnread;
    const pointUnread=Math.min(countUnread,timeUnread);
    const unread=pointUnread+notices.filter(n=>n.time>seen).length;
    badge.hidden=!unread;
    badge.textContent=unread>99?'99+':unread;
    bell.setAttribute('aria-label',unread?'Thông báo, '+unread+' chưa đọc':'Thông báo');
    if(!panel.matches(':popover-open'))return;
    mark.disabled=!unread;
    mark.textContent=unread?'Đánh dấu đã đọc':'Đã đọc tất cả';
    list.replaceChildren();
    if(!ledger.length&&!notices.length)list.textContent='Chưa có thông báo.';
    for(const item of notices){
      const entry=document.createElement('article');
      if(item.time>seen)entry.className='unread';
      const label=document.createElement('strong'),status=document.createElement('b'),time=document.createElement('small');
      if(item.kind==='match-goal'){
        status.className='gain';
        status.textContent=`⚽ ${item.homeScore}–${item.awayScore}`;
        label.textContent=`VÀOOO! ${item.scoringTeam} ghi bàn${item.scorerText?' ('+item.scorerText+')':''} · ${item.homeName} ${item.homeScore}–${item.awayScore} ${item.awayName}`;
        time.textContent=`${item.leagueName||'Trận đang theo dõi'}${item.clock?' · Phút '+item.clock:''} · ${date.format(item.time)} (Bấm để xem trận)`;
        entry.style.cursor='pointer';
        entry.onclick=()=>{
          try{panel.hidePopover?.();}catch{}
          document.querySelector('[data-view="tournaments"]')?.click();
          setTimeout(()=>window.openTournamentMatch?.(item.leagueId,item.eventId),60);
        };
      }else if(item.kind==='photo-request'){
        const ok=item.decision==='approved';
        status.className=ok?'gain':'loss';
        status.textContent=ok?'Đã duyệt':'Từ chối';
        label.textContent=ok
          ?`Ảnh bạn đề xuất cho «${item.kitTitle}» đã được Admin duyệt áp dụng cho toàn bộ người dùng!`
          :`Đề xuất áp dụng toàn hệ thống cho ảnh «${item.kitTitle}» đã bị từ chối.${item.adminNote?' Ghi chú: '+item.adminNote:''}`;
        const colName=item.collectionType==='vn-clubs'?'BST CLB Việt Nam':item.collectionType==='clubs'?'BST CLB':'BST ĐTQG';
        time.textContent=colName+' · Gửi '+date.format(new Date(item.createdAt))+' · Phản hồi '+date.format(item.time);
      }else{
        status.className='gain';
        status.textContent='Đã xử lý';
        label.textContent='Cảm ơn bạn đã giúp FootballHeritage hoàn thiện hơn!';
        time.textContent=(window.FeedbackTypes[item.category]||'Góp ý')+' · Gửi '+date.format(new Date(item.createdAt))+' · Xử lý '+date.format(item.time);
      }
      entry.append(label,status,time);
      entry.dataset.time=item.time;
      list.append(entry);
    }
    ledger.slice(0,30).forEach((item,i)=>{
      const entry=document.createElement('article');
      if(i<pointUnread)entry.className='unread';
      entry.dataset.time=item.time;
      const label=document.createElement('strong'),delta=document.createElement('b'),time=document.createElement('small');
      label.textContent=item.label;
      delta.textContent=(item.value>0?'+':'')+number(item.value)+' điểm';
      delta.className=item.value>0?'gain':item.value<0?'loss':'';
      time.textContent=date.format(item.time);
      entry.append(label,delta,time);
      list.append(entry);
    });
    for(const entry of [...list.children].sort((a,b)=>Number(b.dataset.time)-Number(a.dataset.time)))list.append(entry);
    position();
  }
  mark.onclick=()=>{
    const ledger=FHWallet.read().ledger||[];
    const now=Date.now();
    const feedbackTime=Math.max(Number(stored()[0]?.time||0),now);
    const walletTime=Math.max(Number(ledger[0]?.time||0),now);
    const walletCount=ledger.length;
    localStorage.setItem(seenKey,String(feedbackTime));
    localStorage.setItem(key,String(walletCount));
    const prev=readSyncedSeen();
    const next={
      walletCount:Math.max(Number(prev.walletCount||0),walletCount),
      walletTime:Math.max(Number(prev.walletTime||0),walletTime),
      feedbackTime:Math.max(Number(prev.feedbackTime||0),feedbackTime),
      updatedAt:now
    };
    localStorage.setItem(notifSeenSlot,JSON.stringify(next));
    window.FHGuest?.save(notifSeenSlot);
    render();
  };
  panel.addEventListener('toggle',()=>{
    render();
    if(panel.matches(':popover-open')){
      checkFeedback();
      window.FHGuest?.syncNotifSeen?.(true);
    }
  });
  window.addEventListener('resize',()=>{if(panel.matches(':popover-open'))position()});
  window.addEventListener('wallet-change',render);
  window.addEventListener('fh:notif-seen-sync',render);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.FHGuest?.syncNotifSeen?.()});
  window.addEventListener('focus',()=>window.FHGuest?.syncNotifSeen?.());
  setInterval(()=>{if(!document.hidden&&window.FHGuest?.signedIn)window.FHGuest.syncNotifSeen?.()},20000);
  window.addEventListener('fh:goal-notification',e=>{
    const item=e.detail;
    if(item&&item.id){
      const listNow=stored().filter(x=>x.id!==item.id);
      listNow.unshift(item);
      localStorage.setItem(itemsKey,JSON.stringify(listNow.slice(0,60)));
    }
    render();
  });
  window.addEventListener('storage',e=>{if(!e.key||[key,itemsKey,seenKey,notifSeenSlot,'fh.collection.1'].includes(e.key))render()});
  render();
})();
