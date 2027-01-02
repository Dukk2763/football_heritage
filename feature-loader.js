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
  const PANEL_LOADING_SUBTITLES = {
    simulationData: 'Đang chuẩn bị dữ liệu giải đấu & đội hình...',
    clubData: 'Đang nạp dữ liệu câu lạc bộ...',
    worldData: 'Đang nạp dữ liệu đội tuyển quốc gia...',
    versus: 'Đang tổng hợp lịch sử đối đầu...',
    careerData: 'Đang nạp dữ liệu sự nghiệp cầu thủ...'
  };
  window.fhLoadingHtml = function (sub, title, compact) {
    return (
      '<div class="fh-loading-state' + (compact ? ' is-compact' : '') + '" role="status" aria-live="polite">' +
        '<div class="fh-load-spinner" aria-hidden="true"><span></span></div>' +
        '<div class="fh-load-title">' + (title || 'Đang tải dữ liệu') + '</div>' +
        (sub ? '<div class="fh-load-sub">' + sub + '</div>' : '') +
      '</div>'
    );
  };
  window.loadPanel=async (node,id,draw)=>{
    const sub = PANEL_LOADING_SUBTITLES[id] || 'Vui lòng đợi trong giây lát...';
    node.innerHTML = window.fhLoadingHtml(sub);
    try{
      await window.loadFeature(id);
      if(node.isConnected)draw();
    }catch(e){
      console.error(e);
      const wrap = document.createElement('div');
      wrap.className = 'fh-loading-state is-error';
      const title = document.createElement('div');
      title.className = 'fh-load-title';
      title.textContent = 'Chưa tải được dữ liệu';
      const msg = document.createElement('div');
      msg.className = 'fh-load-sub';
      msg.textContent = 'Kết nối bị gián đoạn. Hãy thử tải lại.';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'fh-load-retry-btn';
      retry.textContent = '↻ Tải lại';
      retry.onclick = () => window.loadPanel(node, id, draw);
      wrap.append(title, msg, retry);
      node.replaceChildren(wrap);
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

    // Tự động nạp ngầm bộ đồng bộ Lịch & Tỉ số trực tiếp nếu người dùng đang theo dõi trận hoặc có vé cược mở,
    // để nhận thông báo bàn thắng realtime ngay cả khi đang xem các tab khác!
    let bgStarted = false;
    const maybePreloadLiveTracker = () => {
      if (bgStarted || !location.protocol.startsWith('http')) return;
      let hasFollowed = false;
      try {
        const raw = JSON.parse(localStorage.getItem('fh_followed_matches_v1') || '{}');
        hasFollowed = raw && typeof raw === 'object' && Object.values(raw).some((r) => r && r.lastState !== 'post');
      } catch (_) {}
      let hasOpenBet = false;
      try {
        const w = window.FHPoints && typeof window.FHPoints.getState === 'function' ? window.FHPoints.getState() : null;
        if (w) {
          hasOpenBet = (Array.isArray(w.predictions) && w.predictions.some((p) => p && !p.settled)) ||
            (Array.isArray(w.parlays) && w.parlays.some((p) => p && !p.settled));
        }
      } catch (_) {}
      if (hasFollowed || hasOpenBet) {
        bgStarted = true;
        window.loadFeature('tournamentsLazyData').catch(() => { bgStarted = false; });
      }
    };
    setTimeout(maybePreloadLiveTracker, 1200);
    window.addEventListener('wallet-change', maybePreloadLiveTracker);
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
