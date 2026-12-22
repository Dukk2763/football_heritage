// ============================================================================
// TRUNG TÂM MINI-GAME TƯƠNG TÁC FOOTBALL HERITAGE
// 1. Đoán ĐTQG qua Áo Đấu (Kit Guesser — Wordle hàng ngày, làm mờ logo/hãng)
// 2. Xây dựng Đội Hình Trong Mơ (Squad Builder — kéo thả 200+ Huyền thoại + chọn áo + Xuất PNG Watermark)
// 3. Giả lập Nhánh Đấu (Tournament Simulator — World Cup, EURO, Asian Cup, Copa, AFCON + Xuất PNG)
// 4. Trắc nghiệm lịch sử áo đấu (Classic Quiz)
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('gamesHubApp');
  const classicPanel = document.getElementById('classicQuizPanel');
  if (!root) return;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').trim();
  }
  function getCountriesSafe() {
    if (typeof COUNTRIES_DATA !== 'undefined' && Array.isArray(COUNTRIES_DATA)) return COUNTRIES_DATA;
    return Array.isArray(window.COUNTRIES_DATA) ? window.COUNTRIES_DATA : [];
  }
  function getAllKits() {
    const base = window.KitCommunity
      ? window.KitCommunity.getAllKitsSafe()
      : (typeof ALL_KITS !== 'undefined' && Array.isArray(ALL_KITS))
        ? ALL_KITS
        : getCountriesSafe().flatMap((c) => (c.kits || []).map((k) => ({ ...k, countryId: c.id, countryName: c.name, countryFlag: c.flag, confed: c.confed })));
    const extra = [
      ...(Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : []),
      ...(Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
    ];
    const seen = new Set();
    const out = [];
    for (const k of [...base, ...extra]) {
      if (!k || !k.id || seen.has(k.id)) continue;
      seen.add(k.id);
      out.push(k);
    }
    return out;
  }
  function kitPhoto(k) {
    if (!k) return '';
    if (window.__getKitPhoto) return window.__getKitPhoto(k);
    return (window.STUDIO_PHOTOS_MAP && window.STUDIO_PHOTOS_MAP[k.id]) || k.realPhoto || '';
  }

  let activeMode = /[?#&](?:cup|clubCup)=/.test(location.href) ? 'simulator' : window.__gameMode||'guesser';
  window.__gameMode=activeMode;
  window.__showGame=mode=>{
    if(activeMode!==mode){activeMode=mode;renderHub()}else if(mode==='simulator')window.CupGame?.route()
  }; // 'guesser' | 'squad' | 'simulator' | 'classic'

  // ==========================================================================
  // 1. KIT GUESSER (WORDLE HÀNG NGÀY + CHẾ ĐỘ VÔ TẬN)
  // ==========================================================================
  const kitDate=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'});
  let TODAY_KEY=kitDate();
  const regions=new Intl.DisplayNames(['vi'],{type:'region'});
  const kitCountries=getCountriesSafe().map(c=>{
    const iso=[...c.flag].map(x=>String.fromCharCode(x.codePointAt(0)-127397)).join('');
    const vi=/^[A-Z]{2}$/.test(iso)?regions.of(iso):'';
    const name=c.name===c.nameEn&&vi?vi:c.name;
    const keys=[name,c.name,vi,c.nameEn,c.id,c.fifaCode,c.federationCode].map(norm).filter(Boolean);
    return {...c,name,keys};
  }).sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  function suggestions(input){
    const q=norm(input);
    return kitCountries.filter(c=>c.keys.some(key=>key.includes(q)))
      .sort((a,b)=>Number(b.keys.some(k=>k.startsWith(q)))-Number(a.keys.some(k=>k.startsWith(q))));
  }
  const LS_GUESSER = 'fh_kit_guesser_stats_v1';

  function loadGuesserStats() {
    try { return JSON.parse(localStorage.getItem(LS_GUESSER)) || { streak: 0, best: 0, solved: 0, dailyDone: '' }; }
    catch (_) { return { streak: 0, best: 0, solved: 0, dailyDone: '' }; }
  }
  function saveGuesserStats(s) {
    try { localStorage.setItem(LS_GUESSER, JSON.stringify(s));window.FHGuest?.save(LS_GUESSER); } catch (_) {}
  }

  const guesserPool = getAllKits().filter((k) => {
    const ph = kitPhoto(k);
    return !k.isClubKit && ph && k.year >= 1916 && ['UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'].includes(k.confed);
  });

  // --- CHẾ ĐỘ ĐOÁN ÁO ĐẤU CÂU LẠC BỘ (CLUB KIT GUESSER — QUỐC TẾ & CLB VIỆT NAM 26/27) ---
  let guesserScope = 'nations'; // 'nations' | 'clubs' | 'world-clubs' | 'vn-clubs'
  const isClubGuesserScope = (sc) => sc === 'clubs' || sc === 'world-clubs' || sc === 'vn-clubs';
  const LS_CLUB_GUESSER = 'fh_club_kit_guesser_stats_v1';
  function loadClubGuesserStats() {
    try { return JSON.parse(localStorage.getItem(LS_CLUB_GUESSER)) || { streak: 0, best: 0, solved: 0 }; }
    catch (_) { return { streak: 0, best: 0, solved: 0 }; }
  }
  function saveClubGuesserStats(s) {
    try { localStorage.setItem(LS_CLUB_GUESSER, JSON.stringify(s)); window.FHGuest?.save(LS_CLUB_GUESSER); } catch (_) {}
  }
  function formatSeasonFromYear(y) {
    const yr = Number(y) || 2026;
    const a = String(yr % 100).padStart(2, '0');
    const b = String((yr + 1) % 100).padStart(2, '0');
    return `${a}/${b}`;
  }
  function parseClubSeasonOrYearInput(val) {
    const raw = String(val || '').trim();
    const mSlash = raw.match(/^(\d{2}|\d{4})\s*[/-]\s*(\d{2}|\d{4})$/);
    if (mSlash) {
      let y1 = parseInt(mSlash[1], 10);
      if (y1 < 100) y1 += y1 >= 50 ? 1900 : 2000;
      return y1;
    }
    const yr = parseInt(raw, 10);
    return Number.isFinite(yr) ? yr : NaN;
  }
  function getClubEntities(scopeOverride) {
    const sc = scopeOverride || guesserScope;
    const rawClubs = sc === 'world-clubs'
      ? (Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS : [])
      : sc === 'vn-clubs'
        ? (Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [])
        : [
            ...(Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS : []),
            ...(Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [])
          ];
    const seen = new Set();
    const clubs = rawClubs.filter((c) => {
      const k = c.id || norm(c.name);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    return clubs.map((c) => {
      const keys = [c.name, c.nameEn, c.nickname, c.federationCode, c.fifaCode, c.leagueBadge, c.id.replace(/^(vn-)?club-/, '')]
        .map(norm)
        .filter(Boolean);
      return { ...c, keys };
    }).sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  }
  function clubSuggestions(input) {
    const list = getClubEntities();
    const q = norm(input);
    if (!q) return list;
    return list
      .filter((c) => c.keys.some((key) => key.includes(q)))
      .sort((a, b) => Number(b.keys.some((k) => k.startsWith(q))) - Number(a.keys.some((k) => k.startsWith(q))));
  }
  function getClubGuesserPool(scopeOverride) {
    const sc = scopeOverride || guesserScope;
    const raw = sc === 'world-clubs'
      ? (Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : [])
      : sc === 'vn-clubs'
        ? (Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
        : [
            ...(Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : []),
            ...(Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
          ];
    return raw.filter((k) => Boolean(kitPhoto(k)));
  }
  function pickRandomClubKit(excludeId) {
    const pool = getClubGuesserPool();
    if (!pool.length) return null;
    const filtered = excludeId && pool.length > 1 ? pool.filter((k) => k.id !== excludeId) : pool;
    return filtered[Math.floor(Math.random() * filtered.length)];
  }
  const cgState = {
    target: null,
    guesses: [],
    maxTries: 5,
    status: 'playing',
    hintLevel: 0,
    clubInput: '',
    yearInput: '2025',
    errMsg: '',
    stats: loadClubGuesserStats()
  };
  function startNewClubRound() {
    cgState.target = pickRandomClubKit(cgState.target?.id);
    cgState.guesses = [];
    cgState.status = 'playing';
    cgState.hintLevel = 0;
    cgState.clubInput = '';
    cgState.yearInput = '2025';
    cgState.errMsg = '';
  }
  startNewClubRound();

  function submitClubGuess() {
    if (!cgState.target) cgState.target = pickRandomClubKit();
    if (cgState.status !== 'playing' || !cgState.target) return;
    const cInpEl = root.querySelector('#gmClubInp');
    const yInpEl = root.querySelector('#gmClubYearInp');
    if (cInpEl) cgState.clubInput = cInpEl.value;
    if (yInpEl) cgState.yearInput = yInpEl.value;

    const q = norm(cgState.clubInput);
    const matches = clubSuggestions(q);
    const matchedClub = matches.find((c) => c.keys.includes(q)) || (q.length >= 2 && matches.length === 1 ? matches[0] : null);
    const yr = parseClubSeasonOrYearInput(cgState.yearInput);
    if (!matchedClub) {
      cgState.errMsg = `Không tìm thấy CLB "${cgState.clubInput || ''}". Hãy chọn từ danh sách gợi ý (vd: Real Madrid, Man Utd, Boca Juniors, Buriram United...).`;
      renderHub();
      return;
    }
    if (isNaN(yr) || yr < 1970 || yr > 2026) {
      cgState.errMsg = 'Vui lòng chọn mùa giải hợp lệ (từ 1970/71 đến 26/27).';
      renderHub();
      return;
    }
    cgState.errMsg = '';
    const targetClub = getClubEntities().find((c) => c.id === cgState.target.countryId);
    const clubHit = matchedClub.id === cgState.target.countryId;
    const nearClub = !clubHit && (matchedClub.leagueBadge === targetClub?.leagueBadge || matchedClub.fifaCode === cgState.target.fifaCode || matchedClub.confed === cgState.target.confed);
    const yearDiff = yr - cgState.target.year;

    cgState.guesses.push({
      clubName: matchedClub.name,
      leagueBadge: matchedClub.leagueBadge,
      confed: matchedClub.confed,
      fifaCode: matchedClub.fifaCode,
      year: yr,
      season: formatSeasonFromYear(yr),
      clubHit,
      nearClub,
      yearDiff
    });

    if (clubHit && Math.abs(yearDiff) <= 1) {
      cgState.status = 'won';
      cgState.stats.solved += 1;
      cgState.stats.streak += 1;
      cgState.stats.best = Math.max(cgState.stats.best, cgState.stats.streak);
      saveClubGuesserStats(cgState.stats);
    } else if (cgState.guesses.length >= cgState.maxTries) {
      cgState.status = 'lost';
      cgState.stats.streak = 0;
      saveClubGuesserStats(cgState.stats);
    }
    cgState.clubInput = '';
    renderHub();
  }

  function pickDailyKit() {
    return window.FHGuest ? null : window.GuestRules.pickKit(guesserPool,TODAY_KEY);
  }

  const gState = {
    target: pickDailyKit(),
    guesses: [], // { countryName, countryId, confed, year, countryHit, confedHit, yearDiff }
    maxTries: 5,
    status: 'playing', // 'playing' | 'won' | 'lost'
    hintLevel: 0,
    countryInput: '',
    yearInput: '2026',
    errMsg: '',
    stats: loadGuesserStats()
  };

  const hintCost=3;
  const kitReward=attempt=>Math.max(0,20-5*(attempt-1));
  function resetKitRound(){
    const daily=window.FHGuest ? window.FHGuest.read()?.kitDaily : window.FHWallet.read().kitDaily;
    const resume=daily?.date===TODAY_KEY;
    gState.target=resume?guesserPool.find(t=>t.id===daily.id)||pickDailyKit():pickDailyKit();
    Object.assign(gState,{guesses:[],status:'playing',hintLevel:0,countryInput:'',errMsg:'',reward:0});
    if(resume)Object.assign(gState,{guesses:daily.guesses,status:daily.status,hintLevel:daily.hintLevel,reward:daily.reward});
  }
  resetKitRound();
  function saveKitRound(wallet){
    const {guesses,status,hintLevel,reward}=gState;
    wallet.kitDaily={date:TODAY_KEY,id:gState.target.id,guesses,status,hintLevel,reward};
    window.FHWallet.store(wallet);
  }
  function refreshKitDay(){
    const today=kitDate();
    if(today===TODAY_KEY)return false;
    TODAY_KEY=today;
    window.FHGuest?.action('sync').then(()=>{
      resetKitRound();
      if(activeMode==='guesser')renderHub();
    }).catch(()=>{});
    resetKitRound();
    if(activeMode==='guesser')renderHub();
    return true;
  }
  setInterval(refreshKitDay,30000);
  window.addEventListener('focus',refreshKitDay);
  function kitWallet(){
    if(refreshKitDay())return null;
    const w=window.FHWallet.read();
    const d=w.kitDaily;
    if(d?.date===TODAY_KEY&&
      (d.id!==gState.target?.id||d.status!=='playing'||d.guesses.length!==gState.guesses.length||d.hintLevel!==gState.hintLevel)){
      resetKitRound();renderHub();return null;
    }
    return w;
  }
  let processing=false;
  async function kitAction(type,extra={}){
    if(processing)return false;
    processing=true;
    try{
      await FHGuest.action(type,{day:TODAY_KEY,target:gState.target.id,attempt:gState.guesses.length,hints:gState.hintLevel,...extra});
      return true;
    }catch(e){
      resetKitRound();gState.errMsg=e.message;renderHub();return false;
    }finally{processing=false}
  }
  window.FHGuest?.ready().then(()=>{
    resetKitRound();
    if(activeMode==='guesser')renderHub();
  }).catch(()=>{});
  async function submitGuess() {
    if (gState.status !== 'playing' || !gState.target) return;
    const cInpEl = root.querySelector('#gmCountryInp');
    const yInpEl = root.querySelector('#gmYearInp');
    if (cInpEl) gState.countryInput = cInpEl.value;
    if (yInpEl) gState.yearInput = yInpEl.value;

    const q=norm(gState.countryInput);
    const matches=suggestions(q);
    const matchedCountry=matches.find(c=>c.keys.includes(q))||(q.length>=2&&matches.length===1?matches[0]:null);
    const yr = parseInt(gState.yearInput, 10);
    if (!matchedCountry) {
      gState.errMsg = `Không tìm thấy đội tuyển "${gState.countryInput || ''}". Hãy chọn từ danh sách gợi ý (vd: Argentina, Brazil, Việt Nam, Pháp...).`;
      renderHub();
      return;
    }
    if (isNaN(yr) || yr < 1930 || yr > 2026) {
      gState.errMsg = 'Vui lòng nhập năm hợp lệ từ 1930 đến 2026.';
      renderHub();
      return;
    }
    gState.errMsg = '';

    const countryHit = matchedCountry.id === gState.target.countryId;
    const confedHit = matchedCountry.confed === gState.target.confed;
    const yearDiff = yr - gState.target.year; // > 0 means guess is too new; < 0 means too old

    const wallet=kitWallet();
    if(!wallet)return;
    if(window.FHGuest&&!await kitAction('guess',{country:matchedCountry.id,year:yr}))return;
    gState.guesses.push({
      countryName: matchedCountry.name,
      countryFlag: matchedCountry.flag,
      confed: matchedCountry.confed,
      year: yr,
      countryHit,
      confedHit,
      yearDiff
    });

    if (countryHit && Math.abs(yearDiff) <= 1) {
      gState.status = 'won';
      gState.reward=kitReward(gState.guesses.length);
      if(!window.FHGuest&&gState.reward)window.FHWallet.credit(wallet,gState.reward,`Đoán áo ĐTQG · Đúng lượt ${gState.guesses.length}`);
      gState.stats.solved += 1;
      gState.stats.streak += 1;
      gState.stats.best = Math.max(gState.stats.best, gState.stats.streak);
      gState.stats.dailyDone = TODAY_KEY;
      saveGuesserStats(gState.stats);
    } else if (gState.guesses.length >= gState.maxTries) {
      gState.status = 'lost';
      gState.stats.streak = 0;
      gState.stats.dailyDone = TODAY_KEY;
      saveGuesserStats(gState.stats);
    }
    if(!window.FHGuest)saveKitRound(wallet);
    gState.countryInput = '';
    renderHub();
  }

  function renderClubKitGuesser(scopeTabsHtml) {
    if (!cgState.target) cgState.target = pickRandomClubKit();
    const t = cgState.target;
    if (!t) return `${scopeTabsHtml}<div class="empty-state"><h3>Đang tải kho áo đấu CLB...</h3></div>`;
    const ph = kitPhoto(t);
    const revealed = cgState.status !== 'playing';
    const clubObj = getClubEntities().find((c) => c.id === t.countryId);
    const targetSeason = t.season || formatSeasonFromYear(t.year);
    const curYr = parseClubSeasonOrYearInput(cgState.yearInput) || 2025;
    const curSeasonLbl = formatSeasonFromYear(curYr);

    return `
      <div class="gm-card">
        ${scopeTabsHtml}
        <div class="gm-head">
          <div>
            <span class="eyebrow">CHẾ ĐỘ VÔ TẬN • ÁO ĐẤU CLB 5 CHÂU LỤC (9X – 26/27)</span>
            <h3>🏟️ Đoán Câu Lạc Bộ &amp; Mùa Giải Qua Áo Đấu Thực Tế</h3>
            <p class="muted">Logo CLB, hãng áo và nhà tài trợ ngực đã bị <strong>làm mờ</strong>! Bạn có <strong>${cgState.maxTries} lượt đoán</strong> tên CLB và mùa giải (sai số ±1 mùa giải vẫn tính thắng).</p>
          </div>
          <div class="gm-stat-pills">
            <div class="score-pill">🏟️ Kho CLB · <strong>${getClubGuesserPool().length} áo</strong></div>
            <div class="score-pill">🔥 Chuỗi CLB: <strong>${cgState.stats.streak}</strong></div>
            <div class="score-pill">🏆 Kỷ lục: <strong>${cgState.stats.best}</strong></div>
            <div class="score-pill">✅ Đã giải: <strong>${cgState.stats.solved}</strong></div>
          </div>
        </div>

        <div class="gm-sub-bar">
          <strong>♾️ Chế độ luyện tập Áo CLB không giới hạn lượt chơi mỗi ngày</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!revealed ? `<button class="btn-ghost btn-sm" id="gmClubHintBtn" ${cgState.hintLevel >= 2 ? 'disabled' : ''}>💡 Gợi ý (${cgState.hintLevel}/2) · Miễn phí</button>` : ''}
            <button class="btn-gold btn-sm" id="gmNewClubRoundBtn">🔄 Ván CLB mới</button>
          </div>
        </div>

        <div class="gm-guesser-grid">
          <div class="gm-kit-stage ${revealed ? 'is-revealed' : ''}">
            <div class="gm-kit-canvas">
              <img loading="lazy" src="${esc(ph)}" alt="Áo đấu CLB bí ẩn" draggable="false" />
              ${!revealed ? `
                <div class="gm-blur-patch crest" title="Logo CLB đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch brand" title="Hãng sản xuất áo đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch center" title="Nhà tài trợ ngực áo đã bị che mờ"></div>
              ` : ''}
            </div>
            <div class="gm-hints-strip">
              ${cgState.hintLevel >= 1 ? `<span class="modal-tag">🌍 Khu vực: <strong>${esc(t.confed)}</strong> · Giải: <strong>${esc(clubObj?.leagueBadge || t.fifaCode)}</strong></span>` : ''}
              ${cgState.hintLevel >= 2 ? `<span class="modal-tag">🏷 Hãng: <strong>${esc(t.brandName)}</strong> · Kiểu: ${esc(t.type)}</span>` : ''}
              ${revealed ? `<span class="modal-tag" style="border-color:var(--gold);color:var(--gold-bright);">🎯 Đáp án: CLB ${esc(t.countryName)} · Mùa ${esc(targetSeason)} (${esc(t.brandName)})</span>` : ''}
            </div>
          </div>

          <div class="gm-guess-panel">
            ${!revealed ? `
              <form id="gmClubGuessForm" class="gm-guess-form">
                <div class="gm-field">
                  <label for="gmClubInp">1. Chọn / Gõ tên Câu lạc bộ</label>
                  <input type="text" id="gmClubInp" role="combobox" aria-autocomplete="list" aria-controls="gmClubOptions" aria-expanded="false" value="${esc(cgState.clubInput).replaceAll('"', '&quot;')}" placeholder="Ví dụ: Real Madrid, Man Utd, Buriram United, Jeonbuk..." autocomplete="off" required />
                  <div id="gmClubOptions" role="listbox" hidden></div>
                </div>
                <div class="gm-field">
                  <label for="gmClubYearInp">2. Đoán Mùa giải: <strong id="gmClubYearVal" class="gold-text">Mùa ${esc(curSeasonLbl)}</strong></label>
                  <div class="gm-year-row">
                    <input type="range" id="gmClubYearRange" min="1988" max="2026" value="${curYr}" />
                    <input type="text" id="gmClubYearInp" value="${esc(curSeasonLbl)}" placeholder="vd: 98/99, 25/26, 26/27" style="width:92px;text-align:center;" required />
                  </div>
                </div>
                <button type="submit" class="btn-gold">🚀 Kiểm tra đáp án CLB (Lượt ${cgState.guesses.length + 1}/${cgState.maxTries})</button>
                ${cgState.errMsg ? `<div class="gm-err-msg">⚠️ ${esc(cgState.errMsg)}</div>` : ''}
              </form>` : `
              <div class="gm-result-banner ${cgState.status}">
                <h4>${cgState.status === 'won' ? '🎉 XUẤT SẮC! BẠN ĐÃ ĐOÁN ĐÚNG ÁO CLB!' : '💔 HẾT LƯỢT! ĐÁP ÁN CHÍNH XÁC LÀ:'}</h4>
                <p><strong>🏟️ CLB ${esc(t.countryName)} — Mùa ${esc(targetSeason)} (${esc(t.type)})</strong> · Hãng ${esc(t.brandName)}</p>
                <p class="muted" style="font-size:.84rem;margin-top:4px;">${esc(t.tournament)}</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                  <button class="btn-ghost btn-sm" data-open-kit="${esc(t.id)}">🔍 Xem chi tiết mẫu áo</button>
                  <button class="btn-gold btn-sm" id="gmPlayNextClubBtn">🔄 Đoán tiếp áo CLB khác →</button>
                </div>
              </div>`}

            <div class="gm-attempts-list">
              <div class="gm-att-head"><span>Lượt (${cgState.guesses.length}/${cgState.maxTries})</span><span>Câu lạc bộ</span><span>Mùa giải</span></div>
              ${cgState.guesses.map((g, i) => {
                const cCls = g.clubHit ? 'hit' : g.nearClub ? 'near' : 'miss';
                const yCls = Math.abs(g.yearDiff) <= 1 ? 'hit' : Math.abs(g.yearDiff) <= 4 ? 'near' : 'miss';
                const yArrow = g.yearDiff === 0 ? '✓' : g.yearDiff > 0 ? '↓ Xưa hơn' : '↑ Mới hơn';
                return `
                  <div class="gm-att-row">
                    <span class="gm-att-idx">#${i + 1}</span>
                    <span class="gm-cell ${cCls}"><span class="gm-cell-main">🏟️ <span>${esc(g.clubName)}</span></span> <small>(${esc(g.leagueBadge || g.confed)})</small></span>
                    <span class="gm-cell ${yCls}"><strong>${esc(g.season)}</strong> <small>${yArrow}</small></span>
                  </div>`;
              }).join('')}
              ${Array.from({ length: Math.max(0, cgState.maxTries - cgState.guesses.length) }).map((_, i) => `
                <div class="gm-att-row empty"><span class="gm-att-idx">#${cgState.guesses.length + i + 1}</span><span class="gm-cell">—</span><span class="gm-cell">—</span></div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderKitGuesser() {
    const scopeTabsHtml = `
      <div class="gm-scope-switch" id="gmGuesserScopeBar" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <button type="button" class="chip ${guesserScope === 'nations' ? 'active' : ''}" data-gscope="nations">🌐 Đoán Áo ĐTQG (Thử thách Ngày)</button>
        <button type="button" class="chip ${guesserScope === 'clubs' ? 'active' : ''}" data-gscope="clubs">🔥 Tất Cả CLB (${getClubGuesserPool('clubs').length} áo)</button>
        <button type="button" class="chip ${guesserScope === 'world-clubs' ? 'active' : ''}" data-gscope="world-clubs">🏟️ CLB Thế Giới (${getClubGuesserPool('world-clubs').length} áo)</button>
        <button type="button" class="chip ${guesserScope === 'vn-clubs' ? 'active' : ''}" data-gscope="vn-clubs">🇻🇳 CLB Việt Nam (${getClubGuesserPool('vn-clubs').length} áo)</button>
      </div>`;
    if (isClubGuesserScope(guesserScope)) return renderClubKitGuesser(scopeTabsHtml);
    const t = gState.target;
    if (!t) return '<div class="empty-state"><h3>Đang tải kho áo đấu...</h3></div>';
    const ph = kitPhoto(t);
    const revealed = gState.status !== 'playing';
    const answer=kitCountries.find(c=>c.id===t.countryId)?.name||t.countryName;

    return `
      <div class="gm-card">
        ${scopeTabsHtml}
        <div class="gm-head">
          <div>
            <span class="eyebrow">WORDLE BÓNG ĐÁ • MỖI NGÀY 1 CHIẾC ÁO</span>
            <h3>👕 Đoán Đội Tuyển &amp; Năm Phát Hành Qua Áo Đấu</h3>
            <p class="muted">Logo đội tuyển và logo hãng sản xuất đã bị <strong>làm mờ</strong>! Bạn có <strong>${gState.maxTries} lượt đoán</strong> tên ĐTQG và năm phát hành (sai số ±1 năm vẫn tính thắng).</p>
          </div>
          <div class="gm-stat-pills">
            <div class="score-pill">Ví · <strong id="kitPoints">${window.FHWallet.read().points} điểm</strong></div>
            <div class="score-pill">🔥 Chuỗi: <strong>${gState.stats.streak}</strong></div>
            <div class="score-pill">🏆 Kỷ lục: <strong>${gState.stats.best}</strong></div>
            <div class="score-pill">✅ Đã giải: <strong>${gState.stats.solved}</strong></div>
          </div>
        </div>

        <div class="gm-sub-bar">
          <strong>📅 Thử thách ${TODAY_KEY.slice(8)}/${TODAY_KEY.slice(5,7)} · 1 ván mỗi ngày</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!revealed ? `<button class="btn-ghost btn-sm" id="gmHintBtn" ${gState.hintLevel >= 2 ? 'disabled' : ''}>💡 Gợi ý (${gState.hintLevel}/2) · −3 điểm</button>` : ''}

          </div>
        </div>

        <div class="gm-guesser-grid">
          <div class="gm-kit-stage ${revealed ? 'is-revealed' : ''}">
            <div class="gm-kit-canvas">
              <img loading="lazy" src="${esc(ph)}" alt="Áo đấu bí ẩn" draggable="false" />
              ${!revealed ? `
                <div class="gm-blur-patch crest" title="Logo đội tuyển đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch brand" title="Nhà tài trợ áo đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch center" title="Vùng ngực áo đã bị che mờ"></div>
              ` : ''}
            </div>
            <div class="gm-hints-strip">
              ${gState.hintLevel >= 1 ? `<span class="modal-tag">🌍 Châu lục: <strong>${esc(t.confed)}</strong></span>` : ''}
              ${gState.hintLevel >= 2 ? `<span class="modal-tag">🏷 Hãng: <strong>${esc(t.brandName)}</strong> · Kiểu: ${esc(t.type)}</span>` : ''}
              ${revealed ? `<span class="modal-tag" style="border-color:var(--gold);color:var(--gold-bright);">🎯 Đáp án: ${esc(t.countryFlag)} ${esc(answer)} · ${t.year} (${esc(t.brandName)})</span>` : ''}
            </div>
          </div>

          <div class="gm-guess-panel">
            ${!revealed ? `
              <form id="gmGuessForm" class="gm-guess-form">
                <div class="gm-field">
                  <label for="gmCountryInp">1. Chọn / Gõ tên Đội tuyển Quốc gia</label>
                  <input type="text" id="gmCountryInp" role="combobox" aria-autocomplete="list" aria-controls="gmCountryOptions" aria-expanded="false" value="${esc(gState.countryInput).replaceAll('"','&quot;')}" placeholder="Ví dụ: Brazil, Việt Nam, Pháp, Croatia..." autocomplete="off" required />
                  <div id="gmCountryOptions" role="listbox" hidden></div>
                </div>
                <div class="gm-field">
                  <label for="gmYearInp">2. Đoán Năm phát hành: <strong id="gmYearVal" class="gold-text">${esc(gState.yearInput)}</strong></label>
                  <div class="gm-year-row">
                    <input type="range" id="gmYearRange" min="1966" max="2026" value="${esc(gState.yearInput)}" />
                    <input type="number" id="gmYearInp" min="1930" max="2026" value="${esc(gState.yearInput)}" required />
                  </div>
                </div>
                <button type="submit" class="btn-gold">🚀 Kiểm tra đáp án (Lượt ${gState.guesses.length + 1}/${gState.maxTries}) · +${kitReward(gState.guesses.length+1)} điểm</button>
                ${gState.errMsg ? `<div class="gm-err-msg">⚠️ ${esc(gState.errMsg)}</div>` : ''}
              </form>` : `
              <div class="gm-result-banner ${gState.status}">
                <h4>${gState.status === 'won' ? '🎉 XUẤT SẮC! BẠN ĐÃ ĐOÁN ĐÚNG!' : '💔 HẾT LƯỢT! ĐÁP ÁN CHÍNH XÁC LÀ:'}</h4>
                <p>Thưởng <strong>+${gState.reward} điểm</strong> · Gợi ý −${gState.hintLevel*hintCost} điểm</p>
                <p><strong>${esc(t.countryFlag)} ${esc(answer)} — ${t.year} (${esc(t.type)})</strong> · Hãng ${esc(t.brandName)}</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                  <button class="btn-ghost btn-sm" data-open-kit="${esc(t.id)}">🔍 Xem chi tiết mẫu áo</button>
                  <span>Quay lại ngày mai để đoán áo mới.</span>
                </div>
              </div>`}

            <div class="gm-attempts-list">
              <div class="gm-att-head"><span>Lượt (${gState.guesses.length}/${gState.maxTries})</span><span>Đội tuyển</span><span>Năm</span></div>
              ${gState.guesses.map((g, i) => {
                const cCls = g.countryHit ? 'hit' : g.confedHit ? 'near' : 'miss';
                const yCls = Math.abs(g.yearDiff) <= 1 ? 'hit' : Math.abs(g.yearDiff) <= 5 ? 'near' : 'miss';
                const yArrow = g.yearDiff === 0 ? '✓' : g.yearDiff > 0 ? '↓ Cũ hơn' : '↑ Mới hơn';
                return `
                  <div class="gm-att-row">
                    <span class="gm-att-idx">#${i + 1}</span>
                    <span class="gm-cell ${cCls}"><span class="gm-cell-main">${esc(g.countryFlag)} <span>${esc(g.countryName)}</span></span> <small>(${esc(g.confed)})</small></span>
                    <span class="gm-cell ${yCls}"><strong>${g.year}</strong> <small>${yArrow}</small></span>
                  </div>`;
              }).join('')}
              ${Array.from({ length: Math.max(0, gState.maxTries - gState.guesses.length) }).map((_, i) => `
                <div class="gm-att-row empty"><span class="gm-att-idx">#${gState.guesses.length + i + 1}</span><span class="gm-cell">—</span><span class="gm-cell">—</span></div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  // ==========================================================================
  // 2. DREAM SQUAD BUILDER (KÉO THẢ 200+ HUYỀN THOẠI + CHỌN ÁO ĐẤU + XUẤT PNG WATERMARK)
  // ==========================================================================
  const FORMATIONS = {
    '4-3-3': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'LB', x: 16, y: 71 }, { role: 'CB', x: 38, y: 74 }, { role: 'CB', x: 62, y: 74 }, { role: 'RB', x: 84, y: 71 },
      { role: 'CM', x: 26, y: 49 }, { role: 'CDM', x: 50, y: 54 }, { role: 'CM', x: 74, y: 49 },
      { role: 'LW', x: 20, y: 24 }, { role: 'ST', x: 50, y: 18 }, { role: 'RW', x: 80, y: 24 }
    ],
    '4-4-2': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'LB', x: 16, y: 72 }, { role: 'CB', x: 38, y: 75 }, { role: 'CB', x: 62, y: 75 }, { role: 'RB', x: 84, y: 72 },
      { role: 'LM', x: 16, y: 48 }, { role: 'CM', x: 39, y: 51 }, { role: 'CM', x: 61, y: 51 }, { role: 'RM', x: 84, y: 48 },
      { role: 'ST', x: 37, y: 21 }, { role: 'ST', x: 63, y: 21 }
    ],
    '3-5-2': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'CB', x: 25, y: 74 }, { role: 'CB', x: 50, y: 76 }, { role: 'CB', x: 75, y: 74 },
      { role: 'LWB', x: 14, y: 50 }, { role: 'CM', x: 34, y: 53 }, { role: 'CAM', x: 50, y: 42 }, { role: 'CM', x: 66, y: 53 }, { role: 'RWB', x: 86, y: 50 },
      { role: 'ST', x: 37, y: 20 }, { role: 'ST', x: 63, y: 20 }
    ],
    '4-2-3-1': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'LB', x: 16, y: 72 }, { role: 'CB', x: 38, y: 75 }, { role: 'CB', x: 62, y: 75 }, { role: 'RB', x: 84, y: 72 },
      { role: 'CDM', x: 37, y: 56 }, { role: 'CDM', x: 63, y: 56 },
      { role: 'LAM', x: 20, y: 36 }, { role: 'CAM', x: 50, y: 37 }, { role: 'RAM', x: 80, y: 36 },
      { role: 'ST', x: 50, y: 17 }
    ],
    '3-4-3': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'CB', x: 25, y: 74 }, { role: 'CB', x: 50, y: 76 }, { role: 'CB', x: 75, y: 74 },
      { role: 'LM', x: 16, y: 49 }, { role: 'CM', x: 39, y: 52 }, { role: 'CM', x: 61, y: 52 }, { role: 'RM', x: 84, y: 49 },
      { role: 'LW', x: 20, y: 23 }, { role: 'ST', x: 50, y: 18 }, { role: 'RW', x: 80, y: 23 }
    ]
  };

  const allPlayers = window.FHPlayers;
  function squadName(p) {
    const preferred = {
      messi: 'Messi', 'cristiano-ronaldo': 'C. Ronaldo', 'ronaldo-r9': 'Ronaldo R9',
      'de-bruyne': 'De Bruyne', 'van-dijk': 'Van Dijk', 'van-der-sar': 'Van der Sar',
      'van-basten': 'Van Basten', 'ruud-van-nistelrooy': 'Van Nistelrooy', 'robin-van-persie': 'Van Persie',
      'carlos-alberto': 'Carlos Alberto', 'nilton-santos': 'Nílton Santos', 'djalma-santos': 'Djalma Santos',
      'roberto-carlos': 'R. Carlos', 'roberto-baggio': 'R. Baggio', 'roberto-rivellino': 'Rivellino',
      'del-piero': 'Del Piero', 'di-stefano': 'Di Stéfano', 'di-maria': 'Di María',
      'bobby-charlton': 'B. Charlton', 'bobby-moore': 'Bobby Moore', 'george-best': 'George Best',
      'gerd-muller': 'Gerd Müller', 'muller-thomas': 'T. Müller', 'luis-suarez-esp': 'Luis Suárez',
      'kenny-dalglish': 'Dalglish', 'gordon-banks': 'Gordon Banks', 'sepp-maier': 'Sepp Maier',
      'walter-zenga': 'W. Zenga', 'jose-luis-chilavert': 'Chilavert', 'fabien-barthez': 'Barthez',
      'thibaut-courtois': 'Courtois', 'alisson-becker': 'Alisson', 'emiliano-martinez': 'Emi Martínez',
      'paul-breitner': 'Breitner', 'daniel-passarella': 'Passarella', 'gaetano-scirea': 'Scirea',
      'ronald-koeman': 'R. Koeman', 'marcel-desailly': 'Desailly', 'lilian-thuram': 'Thuram',
      'john-terry': 'John Terry', 'rio-ferdinand': 'Ferdinand', 'nemanja-vidic': 'Vidić',
      'ashley-cole': 'Ashley Cole', 'dani-alves': 'Dani Alves', 'giorgio-chiellini': 'Chiellini',
      'gerard-pique': 'Piqué', 'johan-neeskens': 'Neeskens', 'falcao-paulo': 'Falcão',
      'frank-rijkaard': 'Rijkaard', 'michael-laudrup': 'M. Laudrup', 'gheorghe-hagi': 'G. Hagi',
      'carlos-valderrama': 'Valderrama', 'jay-jay-okocha': 'Okocha', 'roy-keane': 'Roy Keane',
      'patrick-vieira': 'Vieira', 'claude-makelele': 'Makélélé', 'juan-roman-riquelme': 'Riquelme',
      'wesley-sneijder': 'Sneijder', 'bastian-schweinsteiger': 'Schweinsteiger', 'cesc-fabregas': 'Fàbregas',
      'yaya-toure': 'Yaya Touré', 'franck-ribery': 'Ribéry', 'david-silva': 'David Silva',
      'keisuke-honda': 'K. Honda', 'giuseppe-meazza': 'G. Meazza', 'josef-bican': 'J. Bican',
      'sandor-kocsis': 'S. Kocsis', 'just-fontaine': 'Fontaine', 'gigi-riva': 'Gigi Riva',
      'grzegorz-lato': 'G. Lato', 'mario-kempes': 'M. Kempes', 'ian-rush': 'Ian Rush',
      'gary-lineker': 'Lineker', 'jurgen-klinsmann': 'Klinsmann', 'davor-suker': 'D. Šuker',
      'roger-milla': 'Roger Milla', 'abedi-pele': 'Abedi Pele', 'ali-daei': 'Ali Daei',
      'henrik-larsson': 'H. Larsson', 'filippo-inzaghi': 'F. Inzaghi', 'landon-donovan': 'Donovan',
      'le-cong-vinh': 'Công Vinh', 'antoine-griezmann': 'Griezmann', 'eden-hazard': 'E. Hazard',
      'sadio-mane': 'Sadio Mané', 'son-heung-min': 'Son H.M.', 'park-ji-sung': 'Park Ji-sung',
      'cha-bum-kun': 'Cha Bum-kun', 'oliver-kahn': 'Oliver Kahn', 'dino-zoff': 'Dino Zoff'
    };
    if (preferred[p.id]) return preferred[p.id];
    const words = p.name.split(' ');
    if (p.name.length <= 12 || words.length === 1) return p.name;
    return words[0][0] + '. ' + words.at(-1);
  }
  const playerById = new Map(allPlayers.map((p) => [p.id, p]));
  const kitsListAll = getAllKits();
  const defaultSquadKit = kitsListAll.find((k) => /brazil.*1970|bra.*2026|argentina.*2022/i.test(k.id)) || kitsListAll[0] || null;

  const DREAM_XI_PRESETS = {
    ballondor: {
      label: '🏆 Ballon d\'Or Dream XI',
      name: 'BALLON D\'OR DREAM TEAM MỌI THỜI ĐẠI',
      formation: '3-4-3',
      slots: ['yashin', 'maldini', 'beckenbauer', 'carlos-alberto', 'maradona', 'matthaus', 'xavi', 'pele', 'cristiano-ronaldo', 'ronaldo-r9', 'messi']
    },
    selecao: {
      label: '🇧🇷 Selecao Bất Tử',
      name: 'BRAZIL — SELECAO HUYỀN THOẠI',
      formation: '4-3-3',
      slots: ['alisson-becker', 'nilton-santos', 'roberto-carlos', 'carlos-alberto', 'cafu', 'didi', 'zico', 'ronaldinho', 'garrincha', 'pele', 'ronaldo-r9']
    },
    seriea: {
      label: '🇮🇹 Thánh Địa Serie A',
      name: 'HUYỀN THOẠI SERIE A & CATENACCIO',
      formation: '4-3-3',
      slots: ['buffon', 'maldini', 'baresi', 'nesta', 'cannavaro', 'frank-rijkaard', 'pirlo', 'zidane', 'roberto-baggio', 'van-basten', 'maradona']
    },
    epl: {
      label: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Đế Chế Ngoại Hạng',
      name: 'PREMIER LEAGUE ALL-TIME DREAM XI',
      formation: '4-3-3',
      slots: ['schmeichel', 'ashley-cole', 'john-terry', 'rio-ferdinand', 'nemanja-vidic', 'patrick-vieira', 'roy-keane', 'de-bruyne', 'cristiano-ronaldo', 'henry', 'salah']
    }
  };

  const sqState = {
    teamName: 'DREAM XI — HUYỀN THOẠI THẾ GIỚI',
    formation: '4-3-3',
    slots: ['buffon', 'roberto-carlos', 'maldini', 'beckenbauer', 'cafu', 'iniesta', 'zidane', 'xavi', 'cristiano-ronaldo', 'pele', 'messi']
      .map((id) => (playerById.has(id) ? id : null)),
    selectedSlot: 0,
    playerSearch: '',
    posFilter: 'ALL',
    eraFilter: 'ALL',
    kitId: defaultSquadKit ? defaultSquadKit.id : '',
    kitSearch: '',
    kitCat: 'ALL', // 'ALL' | 'NT' | 'CLUB' | 'VN'
    exporting: false
  };

  function loadImgForCanvas(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function exportSquadPng() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1520;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, 1520);
    bg.addColorStop(0, '#09111f');
    bg.addColorStop(1, '#061912');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 1520);

    // Header band
    ctx.fillStyle = 'rgba(245, 196, 81, 0.12)';
    ctx.fillRect(0, 0, 1200, 170);
    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 26px Oswald, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('FOOTBALL HERITAGE • DREAM SQUAD BUILDER', 48, 56);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px Oswald, sans-serif';
    ctx.fillText((sqState.teamName || 'DREAM XI').slice(0, 34).toUpperCase(), 48, 118);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 22px sans-serif';
    ctx.fillText(`Sơ đồ chiến thuật: ${sqState.formation}  ·  ${sqState.slots.filter(Boolean).length}/11 Huyền thoại`, 48, 152);

    // Selected jersey preview top-right
    const kit = getAllKits().find((k) => k.id === sqState.kitId);
    if (kit) {
      const kImg = await loadImgForCanvas(kitPhoto(kit));
      if (kImg) {
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.strokeStyle = 'rgba(245,196,81,0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(960, 18, 196, 136, 16);
        ctx.fill();
        ctx.stroke();
        const sc = Math.min(120 / kImg.width, 96 / kImg.height);
        const dw = kImg.width * sc, dh = kImg.height * sc;
        ctx.drawImage(kImg, 960 + (196 - dw) / 2, 26 + (96 - dh) / 2, dw, dh);
        ctx.fillStyle = '#ffd978';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${kit.countryName} ${kit.season || kit.year}`, 1058, 144);
        ctx.restore();
      }
    }

    // Tactical Pitch rectangle
    const px = 56, py = 200, pw = 1088, ph = 1210;
    const pGrad = ctx.createLinearGradient(px, py, px, py + ph);
    pGrad.addColorStop(0, '#0f5132');
    pGrad.addColorStop(0.5, '#146c43');
    pGrad.addColorStop(1, '#0d472c');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 26);
    ctx.fill();

    // Grass stripes
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i < 10; i += 2) {
      ctx.fillRect(px, py + i * (ph / 10), pw, ph / 10);
    }

    // Pitch lines
    ctx.strokeStyle = 'rgba(255,255,255,0.38)';
    ctx.lineWidth = 3;
    ctx.strokeRect(px + 20, py + 20, pw - 40, ph - 40);
    ctx.beginPath();
    ctx.moveTo(px + 20, py + ph / 2);
    ctx.lineTo(px + pw - 20, py + ph / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + pw / 2, py + ph / 2, 110, 0, Math.PI * 2);
    ctx.stroke();
    // Penalty boxes
    ctx.strokeRect(px + pw / 2 - 210, py + 20, 420, 150);
    ctx.strokeRect(px + pw / 2 - 210, py + ph - 170, 420, 150);

    // Draw players
    const coords = FORMATIONS[sqState.formation] || FORMATIONS['4-3-3'];
    for (let i = 0; i < coords.length; i++) {
      const c = coords[i];
      const cx = px + (c.x / 100) * pw;
      const cy = py + (c.y / 100) * ph;
      const pid = sqState.slots[i];
      const pl = pid ? playerById.get(pid) : null;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 56, 0, Math.PI * 2);
      ctx.fillStyle = '#0c1526';
      ctx.fill();
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = pl ? '#f5c451' : 'rgba(255,255,255,0.35)';
      ctx.stroke();

      if (pl) {
        const img = await loadImgForCanvas(`assets/legends/${pl.id}.jpg?v=11`);
        if (img) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, 53, 0, Math.PI * 2);
          ctx.clip();
          const sc = Math.max(106 / img.width, 106 / img.height);
          const dw = img.width * sc, dh = img.height * sc;
          ctx.drawImage(img, cx - dw / 2, cy - dh * 0.35, dw, dh);
          ctx.restore();
        }
        // Shirt number badge
        ctx.fillStyle = '#f5c451';
        ctx.beginPath();
        ctx.arc(cx + 42, cy - 38, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#090d16';
        ctx.font = 'bold 17px Oswald, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`#${pl.shirtNumber || ''}`, cx + 42, cy - 32);

        // Name pill
        ctx.fillStyle = 'rgba(7, 11, 20, 0.88)';
        ctx.beginPath();
        ctx.roundRect(cx - 88, cy + 56, 176, 36, 10);
        ctx.fill();
        ctx.strokeStyle = 'rgba(245,196,81,0.5)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(squadName(pl), cx, cy + 80, 158);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.font = 'bold 20px Oswald, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(c.role, cx, cy + 7);
      }
      ctx.restore();
    }

    // Bottom Watermark Banner
    ctx.fillStyle = 'rgba(7, 11, 20, 0.92)';
    ctx.fillRect(0, 1438, 1200, 82);
    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 26px Oswald, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★  FOOTBALL HERITAGE  •  BÁCH KHOA BÓNG ĐÁ THẾ GIỚI  •  CHIA SẺ ĐỘI HÌNH TRONG MƠ  ★', 600, 1488);

    const a = document.createElement('a');
    a.download = `dream-xi-${sqState.formation}-footballheritage.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  }

  function renderSquadBuilder() {
    const coords = FORMATIONS[sqState.formation] || FORMATIONS['4-3-3'];
    const usedIds = new Set(sqState.slots.filter(Boolean));
    const pq = norm(sqState.playerSearch);
    const availPlayers = allPlayers.filter((p) => {
      if (sqState.posFilter !== 'ALL' && p.pos !== sqState.posFilter) return false;
      if (sqState.eraFilter !== 'ALL' && p.era !== sqState.eraFilter) return false;
      if (pq) {
        const clubStr = (p.clubs || []).map((c) => c.name).join(' ');
        if (!norm(`${p.name} ${p.fullName || ''} ${p.countryVi} #${p.shirtNumber} ${p.nickname || ''} ${clubStr}`).includes(pq)) return false;
      }
      return true;
    });
    const allSquadKits = getAllKits();
    const activeKit = allSquadKits.find((k) => k.id === sqState.kitId);
    const kq = norm(sqState.kitSearch);
    const catPool = sqState.kitCat === 'VN'
      ? allSquadKits.filter((k) => k.isVnClubKit)
      : sqState.kitCat === 'CLUB'
        ? allSquadKits.filter((k) => k.isClubKit && !k.isVnClubKit)
        : sqState.kitCat === 'NT'
          ? allSquadKits.filter((k) => !k.isClubKit)
          : allSquadKits;
    const kitChoices = kq
      ? catPool.filter((k) => norm(`${k.countryName} ${k.season || ''} ${k.year} ${k.brandName} ${k.type} ${k.federationCode || ''}`).includes(kq)).slice(0, 14)
      : sqState.kitCat !== 'ALL'
        ? catPool.slice(0, 14)
        : [
            ...allSquadKits.filter((k) => k.isVnClubKit && (k.season === '26/27' || k.year === 2026) && /^Sân nhà$/i.test(k.type)).slice(0, 5),
            ...allSquadKits.filter((k) => k.isClubKit && !k.isVnClubKit && (k.season === '26/27' || k.year === 2026) && /^Sân nhà$/i.test(k.type)).slice(0, 5),
            ...allSquadKits.filter((k) => !k.isClubKit && (k.year === 2026 || /1970|1986|1998|2002|2018|2022/.test(String(k.year)))).slice(0, 4)
          ];

    return `
      <div class="gm-card">
        <div class="gm-head">
          <div>
            <span class="eyebrow">XÂY DỰNG ĐỘI HÌNH TRONG MƠ • XUẤT ẢNH PNG</span>
            <h3>⚽ Dream Squad Builder — ${allPlayers.length} cầu thủ</h3>
            <p class="muted">Kéo thả cầu thủ từ cột bên phải vào sân (hoặc bấm chọn vị trí rồi bấm cầu thủ), chọn mẫu áo thi đấu và xuất file ảnh PNG có watermark <strong>FootballHeritage</strong> để chia sẻ Facebook/TikTok!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-ghost btn-sm" id="sqAutoBtn">⚡ Gợi ý Đội hình</button>
            <button class="btn-ghost btn-sm" id="sqSave">Lưu XI</button>
            <button class="btn-ghost btn-sm" id="sqRestore">Tải XI</button>
            <button class="btn-ghost btn-sm" id="sqClearBtn">🗑 Xóa sân</button>
            <button class="btn-gold btn-sm" id="sqExportBtn">📸 Xuất Ảnh PNG Chia Sẻ</button>
          </div>
        </div>

        <div class="muted" id="sqMessage" role="status"></div>
        <div class="sq-controls-row">
          <input type="text" id="sqTeamNameInp" class="sq-name-inp" value="${esc(sqState.teamName)}" placeholder="Đặt tên đội hình của bạn..." maxlength="36" />
          <div class="mode-seg" id="sqFormSeg">
            ${Object.keys(FORMATIONS).map((f) => `<button class="seg-btn ${sqState.formation === f ? 'active' : ''}" data-sq-form="${f}">${f}</button>`).join('')}
          </div>
        </div>
        <div class="filter-group" id="sqPresetBar" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;align-items:center;">
          <small class="muted" style="margin-right:4px;">Đội hình mẫu nhanh:</small>
          ${Object.entries(DREAM_XI_PRESETS).map(([k, pr]) =>
            `<button type="button" class="chip sm" data-sq-preset="${k}">${pr.label}</button>`
          ).join('')}
        </div>

        <div class="sq-builder-grid">
          <div class="sq-pitch-col">
            <div class="sq-pitch" id="sqPitch">
              <div class="sq-pitch-line mid"></div>
              <div class="sq-pitch-circle"></div>
              <div class="sq-pitch-box top"></div>
              <div class="sq-pitch-box bot"></div>
              ${activeKit ? `
                <div class="sq-pitch-kit-badge" title="Mẫu áo đấu của đội">
                  <img loading="lazy" src="${esc(kitPhoto(activeKit))}" alt="" />
                  <span>${esc(activeKit.countryName)} ${esc(activeKit.season || activeKit.year)}</span>
                </div>` : ''}
              ${coords.map((c, idx) => {
                const pid = sqState.slots[idx];
                const pl = pid ? playerById.get(pid) : null;
                return `
                  <div class="sq-slot ${sqState.selectedSlot === idx ? 'selected' : ''} ${pl ? 'filled' : ''}"
                       style="left:${c.x}%;top:${c.y}%"
                       draggable="${!!pl}" data-sq-slot="${idx}">
                    <div class="sq-slot-circle">
                      ${pl
                        ? `<img loading="lazy" src="assets/legends/${esc(pl.id)}.jpg?v=11" alt="${esc(pl.name)}" /><span class="sq-slot-num">#${esc(pl.shirtNumber)}</span>`
                        : `<span class="sq-slot-role">${c.role}</span>`}
                    </div>
                    <div class="sq-slot-name" title="${pl ? esc(pl.name) : ''}">${pl ? esc(squadName(pl)) : `Chọn ${c.role}`}</div>
                    ${pl ? `<button type="button" class="sq-slot-rm" data-sq-rm="${idx}" title="Bỏ cầu thủ">✕</button>` : ''}
                  </div>`;
              }).join('')}
            </div>

            <div class="sq-kit-picker-box">
              <div class="sq-kp-head">
                <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;width:100%;">
                  <strong>👕 Chọn mẫu áo đấu ĐTQG &amp; CLB cho đội hình (${allSquadKits.length.toLocaleString('vi-VN')} mẫu):</strong>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;" id="sqKitCatBar">
                    ${[['ALL', '🔥 Nổi bật'], ['VN', '🇻🇳 CLB Việt Nam'], ['CLUB', '🏟️ CLB Thế giới'], ['NT', '🌐 ĐTQG']].map(([code, lbl]) =>
                      `<button type="button" class="chip sm ${sqState.kitCat === code ? 'active' : ''}" data-sq-kcat="${code}">${lbl}</button>`
                    ).join('')}
                  </div>
                </div>
                <input type="text" id="sqKitSearch" value="${esc(sqState.kitSearch)}" placeholder="Tìm Hà Nội FC 26/27, Ninh Bình 26/27, Real Madrid 26/27, Man Utd 98/99, Việt Nam 2026..." />
              </div>
              <div class="sq-kit-strip">
                ${kitChoices.map((k) => `
                  <button type="button" class="sq-kit-opt ${sqState.kitId === k.id ? 'active' : ''}" data-sq-kit="${esc(k.id)}">
                    <img src="${esc(kitPhoto(k))}" alt="" loading="lazy" />
                    <span>${esc(k.countryName)} <b>${esc(k.season || k.year)}</b></span>
                  </button>`).join('')}
              </div>
            </div>
          </div>

          <div class="sq-roster-col">
            <div class="sq-roster-head">
              <div class="sq-roster-title-line">
                <strong>⭐ Kho ${allPlayers.length} cầu thủ</strong>
                <span class="sq-roster-cnt">${availPlayers.length}/${allPlayers.length}</span>
              </div>
              <small class="muted">Đang chọn vị trí: <b class="gold-text">#${sqState.selectedSlot + 1} (${coords[sqState.selectedSlot]?.role || ''})</b> — kéo thả hoặc bấm để đặt vào sân</small>
            </div>
            <div class="search-box sq-roster-search">
              <span class="search-icon">🔍</span>
              <input type="text" id="sqPlayerSearch" value="${esc(sqState.playerSearch)}" placeholder="Tìm tên, quốc gia, CLB, #10 (Pelé, Rijkaard, Công Vinh...)" autocomplete="off" />
            </div>
            <div class="filter-group sq-pos-filters" id="sqPosFilters">
              ${[['ALL', 'Tất cả'], ['GK', '🧤 GK'], ['DF', '🛡 DF'], ['MF', '⚙ MF'], ['FW', '⚡ FW']].map(([k, l]) =>
                `<button type="button" class="chip sm ${sqState.posFilter === k ? 'active' : ''}" data-sq-pos="${k}">${l}</button>`
              ).join('')}
            </div>
            <div class="filter-group sq-era-filters" id="sqEraFilters" style="margin-top:6px;">
              ${[['ALL', 'Mọi thời đại'], ['1950-1979', '50–79'], ['1980-1999', '80–99'], ['2000-2014', '00–14'], ['2015-2026', '15–26']].map(([k, l]) =>
                `<button type="button" class="chip sm ${sqState.eraFilter === k ? 'active' : ''}" data-sq-era="${k}">${l}</button>`
              ).join('')}
            </div>
            <div class="sq-player-list">
              ${availPlayers.length ? availPlayers.map((p) => {
                const inUse = usedIds.has(p.id);
                return `
                  <div class="sq-player-row ${inUse ? 'used' : ''}" draggable="true" data-sq-pick="${esc(p.id)}">
                    <img src="assets/legends/${esc(p.id)}.jpg?v=11" alt="${esc(p.name)}" loading="lazy" />
                    <div class="sq-pr-meta">
                      <strong>${esc(p.name)}</strong>
                      <small>${esc(p.countryVi)} · ${esc(p.pos)} · #${esc(p.shirtNumber)}</small>
                    </div>
                    <span class="sq-pr-act">${inUse ? '✓ Đã chọn' : '+ Đặt'}</span>
                  </div>`;
              }).join('') : '<div class="sq-empty-pool muted">Không tìm thấy cầu thủ phù hợp với từ khóa / vị trí này.</div>'}
            </div>
          </div>
        </div>
      </div>`;
  }

  // ==========================================================================
  // 3. TOURNAMENT SIMULATOR (GIẢ LẬP NHÁNH ĐẤU + XUẤT ẢNH PNG)
  // ==========================================================================
  // RENDER & EVENT WIRING
  // ==========================================================================
  function renderHub(resetRosterScroll) {
    if (classicPanel) classicPanel.classList.toggle('hidden', activeMode !== 'classic');
    const savedPoolScroll = resetRosterScroll ? 0 : (root.querySelector('.sq-player-list')?.scrollTop || 0);
    const savedKitStripScroll = root.querySelector('.sq-kit-strip')?.scrollLeft || 0;

    root.innerHTML = `
      <div class="gm-mode-tabs" id="gmModeTabs">
        <button class="seg-btn ${activeMode === 'guesser' ? 'active' : ''}" data-gmode="guesser">👕 Đoán Áo Đấu (ĐTQG &amp; CLB)</button>
        <button class="seg-btn ${activeMode === 'squad' ? 'active' : ''}" data-gmode="squad">⚽ Đội Hình Trong Mơ</button>
        <button class="seg-btn ${activeMode === 'simulator' ? 'active' : ''}" data-gmode="simulator">🏆 Giả Lập Nhánh Đấu</button>
        <button class="seg-btn ${activeMode === 'classic' ? 'active' : ''}" data-gmode="classic">🎯 Trắc Nghiệm 4 Đáp Án</button>
        <button class="seg-btn ${activeMode === 'album' ? 'active' : ''}" data-gmode="album">🎁 Mở pack & Album</button>
      </div>
      <div id="gmModeBody">
        ${activeMode === 'guesser' ? renderKitGuesser() : activeMode === 'squad' ? renderSquadBuilder() : activeMode === 'simulator' ? '<div class="cup" id="cup-game"></div>' : ''}
      </div>
    `;

    if (activeMode === 'squad') {
      const nextPool = root.querySelector('.sq-player-list');
      if (nextPool && savedPoolScroll > 0) nextPool.scrollTop = savedPoolScroll;
      const nextStrip = root.querySelector('.sq-kit-strip');
      if (nextStrip && savedKitStripScroll > 0) nextStrip.scrollLeft = savedKitStripScroll;
    }

    root.querySelector('#gmModeTabs')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-gmode]');
      if (!b) return;
      activeMode = window.__gameMode = b.dataset.gmode;
      window.__kitRouter.setSubParams('quiz',{});
      renderHub();
    });

    // Kit Guesser bindings
    if (activeMode === 'guesser') {
      root.querySelector('#gmGuesserScopeBar')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-gscope]');
        if (!b) return;
        const nextScope = b.dataset.gscope || 'nations';
        const scopeChanged = nextScope !== guesserScope;
        guesserScope = nextScope;
        if (isClubGuesserScope(guesserScope) && (scopeChanged || !cgState.target)) startNewClubRound();
        renderHub();
      });
      if (isClubGuesserScope(guesserScope)) {
        root.querySelector('#gmClubHintBtn')?.addEventListener('click', () => {
          if (cgState.status !== 'playing' || cgState.hintLevel >= 2) return;
          cgState.hintLevel += 1;
          renderHub();
        });
        root.querySelector('#gmNewClubRoundBtn')?.addEventListener('click', () => {
          startNewClubRound();
          renderHub();
        });
        root.querySelector('#gmPlayNextClubBtn')?.addEventListener('click', () => {
          startNewClubRound();
          renderHub();
        });
        const cRange = root.querySelector('#gmClubYearRange');
        const cYrInp = root.querySelector('#gmClubYearInp');
        const cYrVal = root.querySelector('#gmClubYearVal');
        const clubInp = root.querySelector('#gmClubInp');
        if (clubInp) {
          const list = root.querySelector('#gmClubOptions');
          let results = [], cursor = -1;
          const hide = () => {
            list.hidden = true;
            clubInp.setAttribute('aria-expanded', 'false');
            clubInp.removeAttribute('aria-activedescendant');
          };
          const search = () => {
            cgState.clubInput = clubInp.value;
            results = clubSuggestions(clubInp.value);
            cursor = -1;
            list.innerHTML = results.map((c, i) => `<div role="option" id="clubOption${i}" data-choice="${i}">🏟️ ${esc(c.name)} <small>${esc(c.leagueBadge)} · ${esc(c.fifaCode)}</small></div>`).join('') || '<div>Không tìm thấy CLB</div>';
            list.hidden = false;
            list.scrollTop = 0;
            clubInp.setAttribute('aria-expanded', 'true');
            clubInp.removeAttribute('aria-activedescendant');
          };
          const choose = (i) => {
            clubInp.value = cgState.clubInput = results[i].name;
            hide();
          };
          list.onmousedown = (e) => e.preventDefault();
          list.onclick = (e) => {
            const option = e.target.closest('[data-choice]');
            if (option) choose(+option.dataset.choice);
          };
          clubInp.onfocus = clubInp.oninput = clubInp.oncompositionend = search;
          clubInp.onclick = () => { if (list.hidden) search(); };
          clubInp.onblur = hide;
          clubInp.onkeydown = (e) => {
            if (e.isComposing) return;
            if (e.key === 'Escape') return hide();
            if (e.key === 'Enter' && !list.hidden && cursor >= 0) { e.preventDefault(); choose(cursor); return; }
            if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
            e.preventDefault();
            if (list.hidden) search();
            if (!results.length) return;
            list.children[cursor]?.removeAttribute('aria-selected');
            cursor = e.key === 'ArrowDown' ? (cursor + 1) % results.length : cursor <= 0 ? results.length - 1 : cursor - 1;
            const option = list.children[cursor];
            option.setAttribute('aria-selected', 'true');
            clubInp.setAttribute('aria-activedescendant', option.id);
            option.scrollIntoView({ block: 'nearest' });
          };
        }
        if (cRange && cYrInp) {
          cRange.addEventListener('input', (e) => {
            cgState.yearInput = e.target.value;
            const lbl = formatSeasonFromYear(e.target.value);
            cYrInp.value = lbl;
            if (cYrVal) cYrVal.textContent = `Mùa ${lbl}`;
          });
          cYrInp.addEventListener('input', (e) => {
            cgState.yearInput = e.target.value;
            const parsed = parseClubSeasonOrYearInput(e.target.value);
            if (!isNaN(parsed) && parsed >= 1970 && parsed <= 2026) {
              cRange.value = String(parsed);
              if (cYrVal) cYrVal.textContent = `Mùa ${formatSeasonFromYear(parsed)}`;
            }
          });
        }
        root.querySelector('#gmClubGuessForm')?.addEventListener('submit', (e) => { e.preventDefault(); submitClubGuess(); });
      }
      root.querySelector('#gmHintBtn')?.addEventListener('click', async () => {
        if(gState.status!=='playing'||gState.hintLevel>=2)return;
        const wallet=kitWallet();
        if(!wallet)return;
        if(wallet.points<hintCost){
          gState.errMsg='Không đủ điểm. Mỗi gợi ý cần 3 điểm.';
        }else{
          if(window.FHGuest){
            if(await kitAction('hint')){resetKitRound();renderHub()}
            return;
          }
          window.FHWallet.credit(wallet,-hintCost,'Đoán áo ĐTQG · Gợi ý '+(gState.hintLevel+1));
          gState.hintLevel++;
          gState.errMsg='';
          saveKitRound(wallet);
        }
        renderHub();
      });
      const yrRange = root.querySelector('#gmYearRange');
      const yrInp = root.querySelector('#gmYearInp');
      const yrVal = root.querySelector('#gmYearVal');
      const cInp = root.querySelector('#gmCountryInp');
      if(cInp){
        const list=root.querySelector('#gmCountryOptions');
        let results=[],cursor=-1;
        function hide(){
          list.hidden=true;
          cInp.setAttribute('aria-expanded','false');
          cInp.removeAttribute('aria-activedescendant');
        }
        function search(){
          gState.countryInput=cInp.value;
          results=suggestions(cInp.value);cursor=-1;
          list.innerHTML=results.map((c,i)=>`<div role="option" id="kitOption${i}" data-choice="${i}">${esc(c.name)} <small>${esc(c.fifaCode)}</small></div>`).join('')||'<div>Không tìm thấy đội tuyển</div>';
          list.hidden=false;list.scrollTop=0;
          cInp.setAttribute('aria-expanded','true');
          cInp.removeAttribute('aria-activedescendant');
        }
        function choose(i){
          cInp.value=gState.countryInput=results[i].name;
          hide();
        }
        list.onmousedown=e=>e.preventDefault();
        list.onclick=e=>{
          const option=e.target.closest('[data-choice]');
          if(option)choose(+option.dataset.choice);
        };
        cInp.onfocus=cInp.oninput=cInp.oncompositionend=search;
        cInp.onclick=()=>{if(list.hidden)search()};
        cInp.onblur=hide;
        cInp.onkeydown=e=>{
          if(e.isComposing)return;
          if(e.key==='Escape')return hide();
          if(e.key==='Enter'&&!list.hidden&&cursor>=0){e.preventDefault();choose(cursor);return}
          if(!['ArrowUp','ArrowDown'].includes(e.key))return;
          e.preventDefault();
          if(list.hidden)search();
          if(!results.length)return;
          list.children[cursor]?.removeAttribute('aria-selected');
          cursor=e.key==='ArrowDown'?(cursor+1)%results.length:cursor<=0?results.length-1:cursor-1;
          const option=list.children[cursor];
          option.setAttribute('aria-selected','true');
          cInp.setAttribute('aria-activedescendant',option.id);
          option.scrollIntoView({block:'nearest'});
        };
      }
      if (yrRange && yrInp) {
        yrRange.addEventListener('input', (e) => { gState.yearInput = e.target.value; yrInp.value = e.target.value; if (yrVal) yrVal.textContent = e.target.value; });
        yrInp.addEventListener('input', (e) => { gState.yearInput = e.target.value; yrRange.value = e.target.value; if (yrVal) yrVal.textContent = e.target.value; });
      }
      root.querySelector('#gmGuessForm')?.addEventListener('submit', (e) => { e.preventDefault(); submitGuess(); });
      root.querySelector('[data-open-kit]')?.addEventListener('click', (e) => {
        const kId = e.currentTarget.dataset.openKit;
        if (window.__openKitModalById) window.__openKitModalById(kId);
      });
    }

    // Squad Builder bindings
    if (activeMode === 'squad') {
      const message = text => root.querySelector('#sqMessage').textContent=text;
      const canPlace=(pid,i)=>playerById.has(pid)&&(playerById.get(pid).pos==='GK')===(FORMATIONS[sqState.formation][i]?.role==='GK');
      const place=(pid,i)=>{
        if(!canPlace(pid,i)){message('Thủ môn chỉ đổi với thủ môn.');return false}
        const prev=sqState.slots.indexOf(pid);
        if(prev>=0)sqState.slots[prev]=sqState.slots[i];
        sqState.slots[i]=pid;return true;
      };
      const slots=sqState.slots.map(id=>playerById.get(id)).filter(Boolean);
      message('Đã chọn '+slots.length+'/11 · '+new Set(slots.map(p=>p.countryCode)).size+' quốc gia · Kéo để đổi chỗ hoặc bấm hai ô trên sân.');
      root.querySelector('#sqSave').onclick=()=>{localStorage.setItem('fh.dream.xi',JSON.stringify(sqState));window.FHGuest?.save('fh.dream.xi');message('Đã lưu đội hình trên thiết bị.')};
      root.querySelector('#sqRestore').onclick=()=>{
        const saved=JSON.parse(localStorage.getItem('fh.dream.xi')||'null');
        if(!saved||!FORMATIONS[saved.formation]||!saved.slots.every((id,i)=>!id||canPlace(id,i)))return message('Chưa có đội hình đã lưu.');
        Object.assign(sqState,saved);renderHub();
      };
      root.querySelector('#sqTeamNameInp')?.addEventListener('input', (e) => { sqState.teamName = e.target.value; });
      root.querySelector('#sqFormSeg')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-form]');
        if (!b) return;
        sqState.formation = b.dataset.sqForm;
        renderHub();
      });
      root.querySelector('#sqAutoBtn')?.addEventListener('click', () => {
        const byPos = (pos) => allPlayers.filter((p) => p.pos === pos && (sqState.eraFilter === 'ALL' || p.era === sqState.eraFilter));
        const coords = FORMATIONS[sqState.formation] || FORMATIONS['4-3-3'];
        const used = new Set();
        sqState.slots = coords.map((c) => {
          const want = c.role === 'GK' ? 'GK' : /B$/.test(c.role) ? 'DF' : /M$/.test(c.role) ? 'MF' : 'FW';
          let pool = byPos(want).filter((p) => !used.has(p.id));
          if (!pool.length) pool = allPlayers.filter((p) => p.pos === want && !used.has(p.id));
          const pick = pool[Math.floor(Math.random() * pool.length)] || allPlayers.find((p) => !used.has(p.id));
          if (pick) used.add(pick.id);
          return pick ? pick.id : null;
        });
        renderHub();
      });
      root.querySelector('#sqPresetBar')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-preset]');
        if (!b) return;
        const pr = DREAM_XI_PRESETS[b.dataset.sqPreset];
        if (!pr) return;
        sqState.formation = pr.formation;
        sqState.teamName = pr.name;
        sqState.slots = pr.slots.map((id) => (playerById.has(id) ? id : null));
        renderHub();
      });
      root.querySelector('#sqClearBtn')?.addEventListener('click', () => { sqState.slots = Array(11).fill(null); renderHub(); });
      root.querySelector('#sqExportBtn')?.addEventListener('click', () => exportSquadPng());

      const ps = root.querySelector('#sqPlayerSearch');
      if (ps) ps.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        sqState.playerSearch = e.target.value;
        renderHub(true);
        const n = root.querySelector('#sqPlayerSearch');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
      const ks = root.querySelector('#sqKitSearch');
      if (ks) ks.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        sqState.kitSearch = e.target.value;
        renderHub();
        const n = root.querySelector('#sqKitSearch');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
      root.querySelector('#sqPosFilters')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-pos]');
        if (!b) return;
        sqState.posFilter = b.dataset.sqPos;
        renderHub(true);
      });
      root.querySelector('#sqEraFilters')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-era]');
        if (!b) return;
        sqState.eraFilter = b.dataset.sqEra || 'ALL';
        renderHub(true);
      });
      root.querySelector('#sqKitCatBar')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-kcat]');
        if (!b) return;
        sqState.kitCat = b.dataset.sqKcat || 'ALL';
        renderHub();
      });
      root.querySelectorAll('[data-sq-kit]').forEach((b) => b.addEventListener('click', () => {
        sqState.kitId = b.dataset.sqKit;
        renderHub();
      }));
      root.querySelectorAll('[data-sq-rm]').forEach((b) => b.addEventListener('click', (e) => {
        e.stopPropagation();
        sqState.slots[Number(b.dataset.sqRm)] = null;
        renderHub();
      }));
      root.querySelectorAll('[data-sq-slot]').forEach((slotEl) => {
        const idx = Number(slotEl.dataset.sqSlot);
        slotEl.addEventListener('dragstart',e=>{if(sqState.slots[idx])e.dataTransfer.setData('text/plain',sqState.slots[idx])});
        slotEl.addEventListener('click', () => {
          const first=sqState.swapFrom;
          if(first!=null&&first!==idx&&sqState.slots[first]){
            sqState.swapFrom=null;
            if(!place(sqState.slots[first],idx))return;
          }else sqState.swapFrom=first===idx?null:idx;
          sqState.selectedSlot=idx;renderHub()
        });
        slotEl.addEventListener('dragover', (e) => { e.preventDefault(); slotEl.classList.add('drag-over'); });
        slotEl.addEventListener('dragleave', () => slotEl.classList.remove('drag-over'));
        slotEl.addEventListener('drop', (e) => {
          e.preventDefault();
          slotEl.classList.remove('drag-over');
          const pid = e.dataTransfer.getData('text/plain');
          if (!pid || !playerById.has(pid)) return;
          if(!place(pid,idx))return;
          sqState.swapFrom=null;
          sqState.selectedSlot = idx;
          renderHub();
        });
      });
      root.querySelectorAll('[data-sq-pick]').forEach((row) => {
        const pid = row.dataset.sqPick;
        row.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/plain', pid); });
        row.addEventListener('click', () => {
          if(!place(pid,sqState.selectedSlot))return;
          sqState.swapFrom=null;
          // Tự động chuyển sang ô trống tiếp theo
          const nextEmpty = sqState.slots.findIndex((x) => !x);
          if (nextEmpty >= 0) sqState.selectedSlot = nextEmpty;
          renderHub();
        });
      });
    }

    // Tournament Simulator bindings
    if(activeMode==='simulator'){
      const panel=root.querySelector('#cup-game');
      if(window.CupGame)window.CupGame.mount(panel);
      else window.loadPanel(panel,'simulationData',()=>window.CupGame.mount(panel));
    }
    if (activeMode === 'album') {
      root.querySelector('#gmModeBody').innerHTML='<div class="cup" id="fhAlbum"></div>';
      window.Collection.mount(root.querySelector('#fhAlbum'));
    }
  }

  renderHub();
})();
