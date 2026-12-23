(()=>{
  const loaded=new Map();
  function load(src){
    if(!loaded.has(src)){
      const script=document.createElement('script');
      script.async=false;
      script.src=src;
      loaded.set(src,new Promise((resolve,reject)=>{
        script.onload=resolve;
        script.onerror=()=>{loaded.delete(src);reject(Error('Không tải được dữ liệu.'))};
        document.head.append(script);
      }));
    }
    return loaded.get(src);
  }
  window.loadFeature=async function(id){
    if(id==='simulationData'&&window.FHDatabase?.isHttp){
      try{
        const clubIds=[];
        const savedClubs=JSON.parse(localStorage.getItem('heritage.cup.1.clubs')||'null');
        if(Array.isArray(savedClubs?.codes))clubIds.push(...savedClubs.codes);
        const saves=JSON.parse(localStorage.getItem('heritage.cup.1.saves')||'[]');
        if(Array.isArray(saves)){
          for(const entry of saves)if(entry?.state?.club&&Array.isArray(entry.state.codes))clubIds.push(...entry.state.codes);
        }
        const rawShare=new URLSearchParams(location.search).get('clubCup')||new URLSearchParams(location.hash.split('?').at(-1).replace(/^#/,'')).get('clubCup');
        if(rawShare){
          const parsed=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(rawShare),c=>c.charCodeAt(0))));
          if(Array.isArray(parsed?.[3]))clubIds.push(...parsed[3]);
        }
        if(clubIds.length)await window.FHDatabase.ensureClubSquads(clubIds);
      }catch{}
    }
    if(id==='simulationData'){
      if(!window.WC_MATCHES_DETAILS&&document.getElementById('wcArchiveLazyData'))await window.loadFeature('wcArchiveLazyData');
      if(!window.TOURNAMENTS_INITIAL_DATA&&document.getElementById('tournamentsLazyData'))await window.loadFeature('tournamentsLazyData');
    }
    const tpl=document.getElementById(id);
    if(!tpl||!tpl.content)return;
    const files=tpl.content.querySelectorAll('script');
    for(const file of files){
      await load(file.getAttribute('src')||file.src);
    }
    if(id==='simulationData'&&!window.CupGame)throw Error('Không tải được giải đấu.');
  };
  window.loadPanel=async (node,id,draw)=>{
    node.textContent='Đang tải dữ liệu…';
    try{
      await window.loadFeature(id);
      if(node.isConnected)draw();
    }catch(e){
      console.error(e);
      const retry=document.createElement('button');
      retry.textContent='Tải lại';
      retry.onclick=()=>window.loadPanel(node,id,draw);
      node.replaceChildren('Chưa tải được dữ liệu. ',retry);
    }
  };

  // Lazy-load heavy view bundles on demand when their section becomes active
  function bindLazyView(viewId, featureId) {
    const el = document.getElementById(viewId);
    if (!el) return;
    let started = false;
    const trigger = () => {
      if (started || !el.classList.contains('active')) return;
      started = true;
      window.loadFeature(featureId).catch((e) => { started = false; console.error(e); });
    };
    new MutationObserver(trigger).observe(el, { attributes: true, attributeFilter: ['class'] });
    trigger();
  }
  const initLazyViews = () => {
    bindLazyView('view-tournaments', 'tournamentsLazyData');
    bindLazyView('view-wc-archive', 'wcArchiveLazyData');
    bindLazyView('view-champions', 'wcArchiveLazyData');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLazyViews);
  else initLazyViews();

  // Transparent lazy-proxy stubs so callers work before heavy bundles finish loading
  function installLazyStub(fnName, featureId) {
    if (typeof window[fnName] === 'function') return;
    const stub = function (...args) {
      window.loadFeature(featureId).then(() => {
        if (typeof window[fnName] === 'function' && window[fnName] !== stub) {
          window[fnName](...args);
        }
      }).catch(console.error);
    };
    window[fnName] = stub;
  }
  installLazyStub('openNationMatch', 'wcArchiveLazyData');
  installLazyStub('__applyWcArchiveUrl', 'wcArchiveLazyData');
  installLazyStub('__applyTournamentsUrl', 'tournamentsLazyData');
})();
