// ============================================================================
// KITHERITAGE — LOGIC TƯƠNG TÁC BẢO TÀNG, LOGO LIÊN ĐOÀN & STUDIO ẢNH THỰC TẾ
// ============================================================================

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // CHẾ ĐỘ NỀN TỐI / NỀN SÁNG (DARK / LIGHT THEME TOGGLE)
  // --------------------------------------------------------------------------
  (function initThemeToggle() {
    const KEY = 'fh_theme_mode';
    const applyTheme = (mode) => {
      const m = mode === 'light' ? 'light' : 'dark';
      document.documentElement.dataset.theme = m;
      const btn = document.getElementById('themeToggleBtn');
      if (btn) {
        btn.innerHTML = m === 'light' ? '🌙' : '☀️';
        btn.title = m === 'light' ? 'Chuyển sang giao diện Nền Tối' : 'Chuyển sang giao diện Nền Sáng';
      }
      try { localStorage.setItem(KEY, m); } catch (_) {}
    };
    let saved = 'dark';
    try { saved = localStorage.getItem(KEY) || 'dark'; } catch (_) {}
    applyTheme(saved);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
      });
    }
  })();

  function normalizeVN(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  // --------------------------------------------------------------------------
  // TRẠNG THÁI ỨNG DỤNG
  // --------------------------------------------------------------------------
  const state = {
    activeView: 'gallery',
    collectionMode: 'nations', // 'nations' (Home default) | 'clubs'
    searchQuery: '',
    confed: 'ALL',
    vnLeague: 'ALL',
    era: 'ALL',
    selectedCountry: 'ALL',
    page: 1,
    pageSize: 12,
    visualMode: 'photo', // 'photo' | 'split' | 'svg'
    // Timeline state (211 nations & top clubs)
    tlMode: 'nations', // 'nations' | 'clubs'
    tlCountry: 'ALL',
    tlConfed: 'ALL',
    tlDecade: 'ALL',
    tlQuery: '',
    tlPage: 1,
    tlPageSize: 30,

    globalBack: false,
    globalShorts: false,
    cardBackOverrides: {},

    // Ảnh đã duyệt trên server
    customPhotos: {},
    globalCustomPhotos: {},
    pendingPhotoRequests: {},

    // Hero showcase
    featuredKits: [],
    heroIndex: 0,
    heroBack: false,

    // Modal
    modalKitId: null,
    modalTab: 'both', // 'both' | 'svg' | 'real'
    modalBack: false,
    modalShorts: true,

    // Compare
    compareScope: 'all', // 'all' | 'nations' | 'world-clubs' | 'vn-clubs'
    compareA: 'vn-club-hanoi-fc-ha-noi-2026-27-home',
    compareB: 'vn-club-the-cong-viettel-the-cong-viettel-2026-27-home',

    // Quiz
    quizScope: 'all', // 'all' | 'nations' | 'clubs' | 'vn-clubs'
    quizScore: 0,
    quizStreak: 0,
    quizCurrent: null,
    quizAnswered: false
  };

  const els = {
    statNations: document.getElementById('statNations'),
    statKits: document.getElementById('statKits'),
    statPhotos: document.getElementById('statPhotos'),
    navBtns: document.querySelectorAll('.nav-btn'),
    views: document.querySelectorAll('.view-section'),

    // Hero
    heroKitCard: document.getElementById('heroKitCard'),
    heroEraBadge: document.getElementById('heroEraBadge'),
    heroFedCrest: document.getElementById('heroFedCrest'),
    heroSvgContainer: document.getElementById('heroSvgContainer'),
    heroCountryName: document.getElementById('heroCountryName'),
    heroKitTitle: document.getElementById('heroKitTitle'),
    heroFlipBtn: document.getElementById('heroFlipBtn'),
    heroInspectBtn: document.getElementById('heroInspectBtn'),
    heroNextBtn: document.getElementById('heroNextBtn'),

    // Gallery Controls
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    continentFilters: document.getElementById('continentFilters'),
    vnLeagueFilters: document.getElementById('vnLeagueFilters'),
    eraFilters: document.getElementById('eraFilters'),
    visualModeSeg: document.getElementById('visualModeSeg'),
    globalBackToggle: document.getElementById('globalBackToggle'),
    globalFullKitToggle: document.getElementById('globalFullKitToggle'),
    nationSelect: document.getElementById('nationSelect'),
    nationRibbon: document.getElementById('nationRibbon'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    heroSection: document.getElementById('top'),
    brandLink: document.querySelector('.brand'),
    resultsCount: document.getElementById('resultsCount'),
    countriesContainer: document.getElementById('countriesContainer'),

    // Timeline
    tlMainTitle: document.getElementById('tlMainTitle'),
    tlMainDesc: document.getElementById('tlMainDesc'),
    tlModeSwitch: document.getElementById('tlModeSwitch'),
    eraStoryBanner: document.getElementById('eraStoryBanner'),
    tlCountrySelect: document.getElementById('tlCountrySelect'),
    tlConfedSelect: document.getElementById('tlConfedSelect'),
    tlSearch: document.getElementById('tlSearch'),
    tlDecadeFilters: document.getElementById('tlDecadeFilters'),
    tlCount: document.getElementById('tlCount'),
    timelineContainer: document.getElementById('timelineContainer'),
    tlPagination: document.getElementById('tlPagination'),

    // Compare
    kitCompareToolbar: document.getElementById('kitCompareToolbar'),
    compareSelectA: document.getElementById('compareSelectA'),
    compareSelectB: document.getElementById('compareSelectB'),
    swapCompareBtn: document.getElementById('swapCompareBtn'),
    compareArena: document.getElementById('compareArena'),

    // Quiz
    quizScore: document.getElementById('quizScore'),
    quizStreak: document.getElementById('quizStreak'),
    quizStage: document.getElementById('quizStage'),


    // Modal
    kitModal: document.getElementById('kitModal'),
    modalMediaTabs: document.querySelectorAll('.media-tab'),
    modalKitStage: document.getElementById('modalKitStage'),
    modalPrevKitBtn: document.getElementById('modalPrevKitBtn'),
    modalNextKitBtn: document.getElementById('modalNextKitBtn'),
    modalEraPager: document.getElementById('modalEraPager'),
    modalSvgControls: document.getElementById('modalSvgControls'),
    modalFrontBtn: document.getElementById('modalFrontBtn'),
    modalBackBtn: document.getElementById('modalBackBtn'),
    modalShortsBtn: document.getElementById('modalShortsBtn'),
    photoProposalForm: document.getElementById('photoProposalForm'),
    realPhotoUrlInput: document.getElementById('realPhotoUrlInput'),
    proposeGlobalPhotoBtn: document.getElementById('proposeGlobalPhotoBtn'),
    photoStudioTitle: document.getElementById('photoStudioTitle'),
    photoPendingBanner: document.getElementById('photoPendingBanner'),
    photoStatusMsg: document.getElementById('photoStatusMsg'),
    modalSwatches: document.getElementById('modalSwatches'),
    modalFedBanner: document.getElementById('modalFedBanner'),
    modalTitle: document.getElementById('modalTitle'),
    modalTags: document.getElementById('modalTags'),
    modalStory: document.getElementById('modalStory'),
    modalSpecs: document.getElementById('modalSpecs'),
    modalSiblingKits: document.getElementById('modalSiblingKits'),
    modalCompareBtn: document.getElementById('modalCompareBtn')
  };

  function getActiveGalleryList() {
    if (state.collectionMode === 'vn-clubs' && Array.isArray(window.VN_CLUB_KITS_CLUBS)) {
      return window.VN_CLUB_KITS_CLUBS;
    }
    return state.collectionMode === 'clubs' && Array.isArray(window.CLUB_KITS_CLUBS)
      ? window.CLUB_KITS_CLUBS
      : [...COUNTRIES_DATA].sort((a, b) =>
          Number(b.fifaCode === 'VIE' || b.id === 'vietnam') - Number(a.fifaCode === 'VIE' || a.id === 'vietnam') ||
          a.fifaRank - b.fifaRank);
  }

  function findGalleryEntity(id) {
    return COUNTRIES_DATA.find((c) => c.id === id) ||
      (Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS.find((c) => c.id === id) : null) ||
      (Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS.find((c) => c.id === id) : null) ||
      (Array.isArray(window.__DEFUNCT_KIT_ENTITIES) ? window.__DEFUNCT_KIT_ENTITIES.find((c) => c.id === id) : null);
  }

  function setCollectionMode(mode, keepFilters) {
    const next = mode === 'vn-clubs' ? 'vn-clubs' : mode === 'clubs' ? 'clubs' : 'nations';
    const isClubs = next === 'clubs' || next === 'vn-clubs';
    const isVnClubs = next === 'vn-clubs';
    const changed = state.collectionMode !== next;
    state.collectionMode = next;
    document.body.dataset.collection = next;
    if (isClubs && heritageTab !== 'kits') {
      heritageTab = 'kits';
      window.__setHeritageSubTab?.('kits');
    }
    ['dailyWallet', 'onThisDayBox'].forEach((id) => {
      const box = document.getElementById(id);
      if (box) box.classList.toggle('hidden', isClubs);
    });
    if (els.continentFilters) {
      els.continentFilters.classList.toggle('hidden', isVnClubs);
    }
    if (els.vnLeagueFilters) {
      els.vnLeagueFilters.classList.toggle('hidden', !isVnClubs);
    }
    if (isClubs) {
      document.getElementById('galleryKitsWrap')?.classList.remove('hidden');
    }
    if (changed && !keepFilters) {
      state.searchQuery = '';
      state.confed = 'ALL';
      state.vnLeague = 'ALL';
      state.era = 'ALL';
      state.selectedCountry = 'ALL';
      state.page = 1;
      if (els.searchInput) els.searchInput.value = '';
      if (els.clearSearchBtn) els.clearSearchBtn.classList.add('hidden');
      els.continentFilters?.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === 'ALL'));
      els.vnLeagueFilters?.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.vnLeague === 'ALL'));
      els.eraFilters?.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p.dataset.era === 'ALL'));
    }
    const ofcChip = els.continentFilters?.querySelector('[data-confed="OFC"]');
    if (ofcChip) {
      const hasOfc = getActiveGalleryList().some((c) => c.confed === 'OFC');
      ofcChip.classList.toggle('hidden', !hasOfc);
      if (!hasOfc && state.confed === 'OFC') {
        state.confed = 'ALL';
        els.continentFilters?.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === 'ALL'));
      }
    }
    const kitsTabBtn = document.querySelector('#gallerySubTabs [data-htab="kits"]');
    if (kitsTabBtn) {
      const clubTotal = Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS.length : 40;
      const vnTotal = Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS.length : 25;
      kitsTabBtn.textContent = isVnClubs
        ? `🇻🇳 Áo Đấu ${vnTotal} CLB Việt Nam`
        : isClubs
          ? `🏟️ Áo Đấu ${clubTotal} CLB Hàng Đầu`
          : '👕 Áo Đấu 211 ĐTQG';
    }
    const resTitle = document.getElementById('resultsTitle');
    if (resTitle) {
      resTitle.textContent = isVnClubs
        ? 'Bộ sưu tập Lịch sử Áo đấu các Câu lạc bộ Bóng đá Việt Nam'
        : isClubs
          ? 'Bộ sưu tập Lịch sử Áo đấu các Câu lạc bộ Hàng đầu Thế giới'
          : 'Bộ sưu tập theo Liên đoàn Bóng đá Quốc gia';
    }
    if (els.searchInput) {
      els.searchInput.placeholder = isVnClubs
        ? 'Tìm nhanh CLB Việt Nam (Hà Nội FC, Thể Công Viettel, CAHN, Nam Định, HAGL, SLNA...), hãng áo, mùa 26/27...'
        : isClubs
          ? 'Tìm nhanh CLB (Real Madrid, Barca, Man Utd, Boca, Al Ahly, Al-Hilal...), hãng áo, năm...'
          : 'Tìm nhanh quốc gia, hãng áo (Nike, Adidas, Puma...), năm (1998, 2018, 2026)...';
    }
    if (els.heroSection) {
      els.heroSection.classList.toggle('hidden', state.activeView !== 'gallery' || isClubs);
    }
    document.querySelectorAll('[data-collection]').forEach((b) => {
      b.classList.toggle('active', state.activeView === 'gallery' && b.dataset.collection === next);
    });
  }

  function kitTypeLabel(kit) {
    return kit.gender === 'women' ? kit.type + ' · Nữ' : kit.type;
  }

  function kitEraLabel(kit) {
    if (!kit) return '';
    return kit.season ? String(kit.season) : String(kit.year || '');
  }

  function getKitById(id) {
    return ALL_KITS.find((k) => k.id === id) ||
      (Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS.find((k) => k.id === id) : null) ||
      (Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS.find((k) => k.id === id) : null) ||
      (Array.isArray(window.__DEFUNCT_KIT_ITEMS) ? window.__DEFUNCT_KIT_ITEMS.find((k) => k.id === id) : null) ||
      ALL_KITS[0];
  }

  function getEffectiveRealPhoto(kit) {
    if (!kit) return null;
    if (window.STUDIO_DARK_MAP && kit.id && window.STUDIO_DARK_MAP['id:' + kit.id]) {
      return window.STUDIO_DARK_MAP['id:' + kit.id];
    }
    const raw = kit.realPhoto || null;
    const rawClean = raw ? String(raw).split('?')[0] : null;
    const mappedCutout = rawClean && window.STUDIO_DARK_MAP && window.STUDIO_DARK_MAP[rawClean] ? window.STUDIO_DARK_MAP[rawClean] : null;

    const resolveCustomPhoto = (val) => {
      if (!val) return null;
      const clean = String(val).split('?')[0];
      if (window.STUDIO_DARK_MAP && window.STUDIO_DARK_MAP[clean]) {
        return window.STUDIO_DARK_MAP[clean];
      }
      const isLegacyPath = /^assets\/(?:real-photos|cutouts)\//i.test(clean);
      if (isLegacyPath && mappedCutout) return null;
      return val;
    };

    const gcp = resolveCustomPhoto(state.globalCustomPhotos[kit.id]);
    if (gcp) return gcp;
    const kcp = resolveCustomPhoto(kit.customPhoto);
    if (kcp) return kcp;
    if (mappedCutout) return mappedCutout;
    if (raw && raw === kit.sourcePhotoPath) return raw;
    if (raw && window.location.protocol.startsWith('http') && raw.startsWith('assets/') && !raw.includes('?')) {
      const version = raw.endsWith('-user105.svg') ? '20261220q107' : '20261216c5';
      return `${raw}?v=${version}`;
    }
    return raw;
  }
  window.getEffectiveRealPhoto = getEffectiveRealPhoto;

  function syncCombinedCustomPhotos() {
    state.customPhotos = { ...state.globalCustomPhotos };
  }

  function getAllWebKits() {
    return [
      ...ALL_KITS,
      ...(Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : []),
      ...(Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
    ].filter((k) => k && !k.qualityHidden);
  }

  function updatePhotosStatCount() {
    const allWebKits = getAllWebKits();
    const count = allWebKits.filter((k) => Boolean(getEffectiveRealPhoto(k))).length;
    els.statPhotos.textContent = `${count.toLocaleString('vi-VN')}/${allWebKits.length.toLocaleString('vi-VN')}`;
  }

  // --------------------------------------------------------------------------
  // KHỞI TẠO & ĐỒNG BỘ ẢNH THỰC TẾ (CÁ NHÂN TRÌNH DUYỆT VS TOÀN HỆ THỐNG ĐÃ DUYỆT)
  // --------------------------------------------------------------------------
  async function loadCustomPhotos() {
    state.globalCustomPhotos = {};

    if (window.location.protocol.startsWith('http')) {
      await Promise.all([
        fetch('/api/custom-photos', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data && data.photos) state.globalCustomPhotos = { ...data.photos };
          })
          .catch(() => {}),
        fetch('/api/photo-requests/mine', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data && data.pendingByKit) state.pendingPhotoRequests = { ...data.pendingByKit };
          })
          .catch(() => {})
      ]);
    }
    syncCombinedCustomPhotos();
    updatePhotosStatCount();
  }

  async function proposeGlobalPhoto(kitId, url) {
    if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) {
      showPhotoStatus('⚠ Vui lòng dán đường dẫn ảnh hợp lệ bắt đầu bằng https:// hoặc http://.', true);
      return false;
    }
    if (!window.location.protocol.startsWith('http')) {
      showPhotoStatus('⚠ Tính năng gửi Admin duyệt toàn hệ thống cần chạy qua máy chủ web.', true);
      return false;
    }
    const kit = getKitById(kitId);
    const entity = findGalleryEntity(kit?.countryId);
    const collectionType = entity?.isVnClub || kit?.isVnClubKit || String(kitId).startsWith('vn-club-')
      ? 'vn-clubs'
      : (entity?.isClub || String(kitId).startsWith('club-') ? 'clubs' : 'nations');
    const currentPhoto = state.globalCustomPhotos[kitId] || kit?.customPhoto || kit?.realPhoto || '';
    const kitTitle = kit ? `${kit.countryName} ${kitEraLabel(kit)} — ${kit.title}` : kitId;

    if (els.proposeGlobalPhotoBtn) els.proposeGlobalPhotoBtn.disabled = true;
    try {
      const res = await fetch('/api/photo-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kitId,
          kitTitle,
          collectionType,
          photoUrl: url,
          currentPhoto
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        showPhotoStatus(`⚠ ${data.error || 'Không thể gửi yêu cầu duyệt ảnh.'}`, true);
        return false;
      }
      state.pendingPhotoRequests[kitId] = {
        id: data.id,
        photoUrl: data.photoUrl || url,
        createdAt: new Date().toISOString()
      };
      try {
        localStorage.setItem('fh.feedback.pending', '1');
        window.dispatchEvent(new Event('feedback-sent'));
      } catch (_) {}
      if (state.modalKitId === kitId) {
        renderModalContent();
        showPhotoStatus('⏳ Đã gửi ảnh đề xuất cho Admin duyệt! Khi Admin duyệt hoặc từ chối, bạn sẽ nhận thông báo ngay ở chuông 🔔.');
      }
      return true;
    } catch (_) {
      showPhotoStatus('⚠ Lỗi kết nối máy chủ khi gửi yêu cầu duyệt ảnh.', true);
      return false;
    } finally {
      if (els.proposeGlobalPhotoBtn) els.proposeGlobalPhotoBtn.disabled = false;
    }
  }

  function showPhotoStatus(msg, isWarn) {
    if (!els.photoStatusMsg) return;
    els.photoStatusMsg.textContent = msg;
    els.photoStatusMsg.classList.toggle('is-warn', Boolean(isWarn));
    els.photoStatusMsg.classList.remove('hidden');
    clearTimeout(showPhotoStatus._t);
    showPhotoStatus._t = setTimeout(() => {
      if (els.photoStatusMsg) els.photoStatusMsg.classList.add('hidden');
    }, 6500);
  }

  // --------------------------------------------------------------------------
  // URL ROUTER — MỖI TRANG / TAB / SỐ PAGE CÓ ĐƯỜNG DẪN RIÊNG (HỖ TRỢ BACK/FORWARD & F5)
  // --------------------------------------------------------------------------
  const heritageViews = [];
  let heritageTab = 'kits';
  const gameViews=['guesser','career','squad','simulator','classic','album'];
  const VALID_VIEWS = new Set(['about', 'gallery', 'match-balls', 'sponsors', 'timeline', 'champions', 'wc-archive', 'legends', 'managers', 'market-value', 'superlatives', 'scandals', 'defunct-nations', 'kit-studio', 'transfers', 'stadiums', 'classic-matches', 'on-this-day', 'ballondor', 'puskas', 'golden-shoe', 'yashin', 'golden-boy', 'stats', 'tournaments', 'fifa', 'compare', 'quiz', 'community', 'club-map', 'fc-awards']);
  const IS_HTTP_ORIGIN = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  let routerSubParams = {};
  let isApplyingFromUrl = false;

  function readUrlParams() {
    if (IS_HTTP_ORIGIN && window.location.search && window.location.search.length > 1) {
      return new URLSearchParams(window.location.search);
    }
    const h = window.location.hash || '';
    const qIdx = h.indexOf('?');
    if (qIdx >= 0) return new URLSearchParams(h.slice(qIdx + 1));
    if (h.startsWith('#/')) {
      const segs = h.slice(2).split('/').filter(Boolean);
      const sp = new URLSearchParams();
      if (segs[0] && VALID_VIEWS.has(segs[0])) sp.set('view', segs[0]);
      if (segs[1] === 'page' && segs[2]) sp.set('page', segs[2]);
      return sp;
    }
    return new URLSearchParams();
  }

  function buildRouteParams() {
    const sp = new URLSearchParams();
    if (state.activeView && state.activeView !== 'gallery') {
      sp.set('view', state.activeView==='quiz' ? window.__gameMode||'guesser' : state.activeView);
    }
    if(state.activeView==='club-map'&&window.clubMapSelected)sp.set('map','clubs');
    if (state.activeView === 'gallery' && heritageTab !== 'kits') {
      sp.set('view', heritageTab);
    } else if (state.activeView === 'gallery') {
      if (state.collectionMode === 'clubs' || state.collectionMode === 'vn-clubs') sp.set('collection', state.collectionMode);
      if (state.selectedCountry && state.selectedCountry !== 'ALL') {
        sp.set('country', state.selectedCountry);
      } else if (state.page > 1) {
        sp.set('page', String(state.page));
      }
      if (state.confed && state.confed !== 'ALL') sp.set('confed', state.confed);
      if (state.era && state.era !== 'ALL') sp.set('era', state.era);
    } else if (state.activeView === 'timeline') {
      if (state.tlMode === 'clubs' || state.tlMode === 'vn-clubs') sp.set('collection', state.tlMode);
      if (state.tlCountry && state.tlCountry !== 'ALL') sp.set('country', state.tlCountry);
      if (state.tlPage > 1) sp.set('page', String(state.tlPage));
    } else {
      for (const [k, v] of Object.entries(routerSubParams)) {
        if (v !== undefined && v !== null && String(v) !== '') sp.set(k, String(v));
      }
    }
    return sp;
  }

  function syncRouteUrl(replace) {
    if (isApplyingFromUrl) return;
    const sp = buildRouteParams();
    const qs = sp.toString();
    try {
      if (IS_HTTP_ORIGIN) {
        const target = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
        const curr = window.location.pathname + window.location.search;
        if (target === curr && !window.location.hash) return;
        if (replace) window.history.replaceState(null, '', target);
        else window.history.pushState(null, '', target);
        window.dispatchEvent(new Event('fh:view'));
      } else {
        const targetHash = qs ? `#?${qs}` : '#';
        if (window.location.hash === targetHash || (!qs && !window.location.hash)) return;
        if (replace) window.history.replaceState(null, '', targetHash);
        else window.location.hash = targetHash;
      }
    } catch (_) {}
  }

  function applyRouteFromUrl(skipScroll) {
    isApplyingFromUrl = true;
    try {
      const sp = readUrlParams();
      const rawParamView = sp.get('view') || ((sp.get('h2h') || sp.get('h2h-nt') || sp.get('h2h-cl') || sp.get('h2h-mv')) ? 'compare' : 'gallery');
      const rawView = rawParamView === 'balls' ? 'match-balls' : rawParamView;
      const game=gameViews.includes(rawView);
      const view = game?'quiz':VALID_VIEWS.has(rawView)?rawView:'gallery';
      if(view==='quiz'){
        const mParam = sp.get('mode');
        window.__gameMode=game?rawView:(gameViews.includes(mParam)?mParam:(sp.has('cup')||location.hash.startsWith('#cup=')?'simulator':'guesser'));
        window.__showGame?.(window.__gameMode);
      }
      const pg = Math.max(1, parseInt(sp.get('page') || '1', 10) || 1);

      if (view === 'gallery') {
        heritageTab = heritageViews.includes(rawView) ? rawView : 'kits';
        window.__setHeritageSubTab?.(heritageTab);
        const rawCol = sp.get('collection');
        const rawCty = String(sp.get('country') || '');
        const colParam = (rawCol === 'vn-clubs' || rawCty.startsWith('vn-club-'))
          ? 'vn-clubs'
          : (rawCol === 'clubs' || rawCty.startsWith('club-') ? 'clubs' : 'nations');
        setCollectionMode(colParam, true);
        state.page = pg;
        state.selectedCountry = sp.get('country') || sp.get('nation') || 'ALL';
        state.confed = sp.get('confed') || 'ALL';
        state.era = sp.get('era') || 'ALL';
        const qParam = sp.get('q') || '';
        if (qParam) {
          state.search = qParam;
          if (els.searchInput) els.searchInput.value = qParam;
        }
        if (els.continentFilters) {
          els.continentFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === state.confed));
        }
        if (els.eraFilters) {
          els.eraFilters.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p.dataset.era === state.era));
        }
        renderNationRibbon();
        renderGallery();
        const kitParam = sp.get('kit');
        if (kitParam) {
          setTimeout(() => openKitModal(kitParam), 60);
        }
      } else if (view === 'timeline') {
        const rawTlCol = sp.get('collection');
        const rawTlCty = String(sp.get('country') || '');
        const tlCol = (rawTlCol === 'vn-clubs' || rawTlCty.startsWith('vn-club-'))
          ? 'vn-clubs'
          : (rawTlCol === 'clubs' || rawTlCty.startsWith('club-') ? 'clubs' : 'nations');
        setTimelineMode(tlCol, true);
        state.tlPage = pg;
        state.tlCountry = sp.get('country') || 'ALL';
        populateTimelineDropdown();
        if (els.tlCountrySelect) els.tlCountrySelect.value = state.tlCountry;
        renderTimeline();
      } else if (view === 'champions' && typeof window.__applyChampionsUrl === 'function') {
        window.__applyChampionsUrl(sp);
      } else if (view === 'wc-archive' && typeof window.__applyWcArchiveUrl === 'function') {
        window.__applyWcArchiveUrl(sp);
      } else if (view === 'legends' && typeof window.__applyLegendsUrl === 'function') {
        window.__applyLegendsUrl(sp);
      } else if (view === 'managers' && typeof window.__applyManagersUrl === 'function') {
        window.__applyManagersUrl(sp);
      } else if (view === 'market-value' && typeof window.__applyMarketValueUrl === 'function') {
        window.__applyMarketValueUrl(sp);
      } else if (view === 'superlatives' && typeof window.__applySuperlativesUrl === 'function') {
        window.__applySuperlativesUrl(sp);
      } else if (view === 'scandals' && typeof window.__applyScandalsUrl === 'function') {
        window.__applyScandalsUrl(sp);
      } else if (view === 'defunct-nations' && typeof window.__applyDefunctNationsUrl === 'function') {
        window.__applyDefunctNationsUrl(sp);
      } else if (view === 'transfers' && typeof window.__applyTransfersUrl === 'function') {
        window.__applyTransfersUrl(sp);
      } else if (view === 'stadiums' && typeof window.__applyStadiumsUrl === 'function') {
        window.__applyStadiumsUrl(sp);
      } else if (view === 'classic-matches' && typeof window.__applyClassicMatchesUrl === 'function') {
        window.__applyClassicMatchesUrl(sp);
      } else if (view === 'on-this-day' && typeof window.__applyOnThisDayUrl === 'function') {
        window.__applyOnThisDayUrl(sp);
      } else if (view === 'ballondor' && typeof window.__applyBallonDorUrl === 'function') {
        window.__applyBallonDorUrl(sp);
      } else if (view === 'puskas' && typeof window.__applyPuskasUrl === 'function') {
        window.__applyPuskasUrl(sp);
      } else if (view === 'tournaments' && typeof window.__applyTournamentsUrl === 'function') {
        window.__applyTournamentsUrl(sp);
      } else if (view === 'stats' && typeof window.__applyStatsUrl === 'function') {
        window.__applyStatsUrl(sp);
      } else if (view === 'community' && typeof window.__applyCommunityUrl === 'function') {
        window.__applyCommunityUrl(sp);
      } else if (view === 'sponsors' && typeof window.__applySponsorsUrl === 'function') {
        window.__applySponsorsUrl(sp);
      } else if (view === 'quiz' && typeof window.__applyQuizUrl === 'function') {
        window.__applyQuizUrl(sp);
      }

      if(view==='club-map')window.showFootballMap?.(sp.get('map')==='clubs');
      switchView(view, skipScroll, true);
    } finally {
      isApplyingFromUrl = false;
    }
  }

  window.__kitRouter = {
    getParams: readUrlParams,
    heritage(tab) {
      if (tab === 'balls' || tab === 'match-balls') {
        switchView('match-balls', false, false);
        syncRouteUrl(false);
        return;
      }
      if (tab === 'stadiums') {
        switchView('stadiums', false, false);
        syncRouteUrl(false);
        return;
      }
      switchView('gallery', true, true);
      syncRouteUrl(false);
    },
    go(viewName, paramsObj, skipScroll) {
      routerSubParams = paramsObj || {};
      switchView(viewName, Boolean(skipScroll), false);
      const sp = new URLSearchParams(paramsObj || {});
      if (viewName === 'legends' && typeof window.__applyLegendsUrl === 'function') window.__applyLegendsUrl(sp);
      else if (viewName === 'managers' && typeof window.__applyManagersUrl === 'function') window.__applyManagersUrl(sp);
      else if (viewName === 'market-value' && typeof window.__applyMarketValueUrl === 'function') window.__applyMarketValueUrl(sp);
      else if (viewName === 'superlatives' && typeof window.__applySuperlativesUrl === 'function') window.__applySuperlativesUrl(sp);
      else if (viewName === 'scandals' && typeof window.__applyScandalsUrl === 'function') window.__applyScandalsUrl(sp);
      else if (viewName === 'defunct-nations' && typeof window.__applyDefunctNationsUrl === 'function') window.__applyDefunctNationsUrl(sp);
      else if (viewName === 'transfers' && typeof window.__applyTransfersUrl === 'function') window.__applyTransfersUrl(sp);
      else if (viewName === 'stadiums' && typeof window.__applyStadiumsUrl === 'function') window.__applyStadiumsUrl(sp);
      else if (viewName === 'classic-matches' && typeof window.__applyClassicMatchesUrl === 'function') window.__applyClassicMatchesUrl(sp);
      else if (viewName === 'on-this-day' && typeof window.__applyOnThisDayUrl === 'function') window.__applyOnThisDayUrl(sp);
      else if (viewName === 'ballondor' && typeof window.__applyBallonDorUrl === 'function') window.__applyBallonDorUrl(sp);
      else if (viewName === 'puskas' && typeof window.__applyPuskasUrl === 'function') window.__applyPuskasUrl(sp);
      else if (viewName === 'champions' && typeof window.__applyChampionsUrl === 'function') window.__applyChampionsUrl(sp);
      else if (viewName === 'tournaments' && typeof window.__applyTournamentsUrl === 'function') window.__applyTournamentsUrl(sp);
      else if (viewName === 'sponsors' && typeof window.__applySponsorsUrl === 'function') window.__applySponsorsUrl(sp);
      else if (viewName === 'stats' && typeof window.__applyStatsUrl === 'function') window.__applyStatsUrl(sp);
      else if (viewName === 'club-map') window.showFootballMap?.(sp.get('map') === 'clubs');
      else if (viewName === 'gallery') {
        setCollectionMode(sp.get('collection') === 'clubs' ? 'clubs' : 'nations', false);
        renderNationRibbon();
        renderGallery();
      } else if (viewName === 'timeline') {
        setTimelineMode(sp.get('collection') === 'clubs' || String(sp.get('country') || '').startsWith('club-') ? 'clubs' : 'nations', Boolean(sp.get('country')));
        if (sp.get('country')) state.tlCountry = sp.get('country');
        populateTimelineDropdown();
        renderTimeline();
      }
    },
    setSubParams(viewName, paramsObj, replace) {
      if (state.activeView !== viewName) return;
      routerSubParams = paramsObj || {};
      syncRouteUrl(Boolean(replace));
    }
  };

  function buildPageNumbersHtml(currPage, totalPages, btnClass) {
    const nums = new Set([1, totalPages]);
    for (let p = Math.max(1, currPage - 2); p <= Math.min(totalPages, currPage + 2); p++) nums.add(p);
    const sorted = [...nums].sort((a, b) => a - b);
    let out = '';
    let prev = 0;
    for (const p of sorted) {
      if (prev && p - prev > 1) out += '<span class="page-ellipsis">…</span>';
      out += `<button class="page-num-btn ${btnClass} ${p === currPage ? 'active' : ''}" data-page="${p}" ${p === currPage ? 'aria-current="page"' : ''}>${p}</button>`;
      prev = p;
    }
    return out;
  }

  async function init() {
    const allWebKits = getAllWebKits();
    els.statNations.textContent = COUNTRIES_DATA.length;
    const years = allWebKits.map(k=>Number(k.year)).filter(Number.isFinite);
    const range = Math.min(...years) + '–' + Math.max(...years);
    els.statKits.textContent = allWebKits.length.toLocaleString('vi-VN');
    document.querySelectorAll('[data-kit-total]').forEach(el=>el.textContent=allWebKits.length.toLocaleString('vi-VN'));
    document.querySelectorAll('[data-kit-years]').forEach(el=>el.textContent=range);
    for(const k of ALL_KITS) {
      k.title = k.title.replace(/\(([^()]+) \(Cổ điển\)\)/g,'($1 · Cổ điển)');
      if(k.brandName) k.brandName=k.brandName.replace(' (Cổ điển)',' · Cổ điển');
    }

    const handpickedIds = [
      'vn-2026-home',
      'es-2026',
      'w-ger-2026-home',
      'w-fra-2026-home',
      'w-bra-2026-home',
      'w-arg-2026-home',
      'w-jpn-2026-home',
      'vn-2018',
      'br-1970',
      'ar-1986',
      'fr-1998',
      'hr-1998'
    ];
    state.featuredKits = handpickedIds.map(getKitById).filter(Boolean);

    // Expose hooks cho BXH FIFA Modal & các module mở rộng (Mini-Game, Insights, Community)
    window.COUNTRIES_DATA = COUNTRIES_DATA;
    window.__FH_ALL_KITS = allWebKits;
    window.__getKitPhoto = getEffectiveRealPhoto;
    window.__getKitEffectivePhoto = getEffectiveRealPhoto;
    window.__closeKitModal = closeKitModal;
    window.__openKitModalById = (kitId) => openKitModal(kitId, 'both');
    window.__jumpToMuseumCountry = (countryId) => {
      const ent = findGalleryEntity(countryId);
      if (ent) setCollectionMode(ent.isVnClub ? 'vn-clubs' : ent.isClub ? 'clubs' : 'nations', true);
      state.searchQuery = '';
      state.confed = 'ALL';
      state.vnLeague = 'ALL';
      state.era = 'ALL';
      state.selectedCountry = countryId;
      state.page = 1;
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('hidden');
      els.continentFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === 'ALL'));
      els.vnLeagueFilters?.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.vnLeague === 'ALL'));
      els.eraFilters.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p.dataset.era === 'ALL'));
      renderNationRibbon();
      renderGallery();
      switchView('gallery');
      const el = document.getElementById('sec-' + countryId);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    };
    window.__openCountryTimeline = (countryId) => {
      const cStr = String(countryId || '');
      const tlTarget = cStr.startsWith('vn-club-') ? 'vn-clubs' : cStr.startsWith('club-') ? 'clubs' : 'nations';
      setTimelineMode(tlTarget, true);
      state.tlCountry = countryId;
      state.tlConfed = 'ALL';
      state.tlDecade = 'ALL';
      state.tlQuery = '';
      state.tlPage = 1;
      populateTimelineDropdown();
      if (els.tlCountrySelect) els.tlCountrySelect.value = countryId;
      if (els.tlConfedSelect) els.tlConfedSelect.value = 'ALL';
      if (els.tlSearch) els.tlSearch.value = '';
      if (els.tlDecadeFilters) els.tlDecadeFilters.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p.dataset.dec === 'ALL'));
      renderTimeline();
      switchView('timeline');
      window.scrollTo({ top: 340, behavior: 'smooth' });
    };

    await loadCustomPhotos();
    renderHeroShowcase();
    renderNationRibbon();
    renderGallery();
    renderTimeline();
    populateCompareDropdowns();
    renderCompareArena();
    generateQuizQuestion();
    bindEvents();
    document.querySelector('.heritage-footer').addEventListener('click', event => {
      const link = event.target.closest('a[href^="?view="]');
      if (!link || !IS_HTTP_ORIGIN || event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.href !== link.href) history.pushState(null, '', link.href);
      routerSubParams = {};
      applyRouteFromUrl(true);
      window.scrollTo({top:0, behavior:'instant'});
      window.dispatchEvent(new Event('fh:view'));
    });
    applyRouteFromUrl(true);
    window.addEventListener('popstate', () => applyRouteFromUrl(true));
    window.addEventListener('hashchange', () => { if (!IS_HTTP_ORIGIN) applyRouteFromUrl(true); });
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((el) => {
      el.classList.add('hidden');
    });
    document.querySelectorAll('dialog[open]').forEach((d) => {
      try { d.close(); } catch {}
    });
    document.querySelectorAll('.fh-drop[open]').forEach((d) => {
      d.open = false;
    });
    document.body.style.overflow = '';
  }
  window.__closeAllModals = closeAllModals;

  window.__openNationalTeam = function (fifaCode) {
    if (!fifaCode || !Array.isArray(COUNTRIES_DATA)) return false;
    const codeUpper = String(fifaCode).trim().toUpperCase();
    const target = COUNTRIES_DATA.find((c) => !c.isClub && (
      String(c.fifaCode || '').toUpperCase() === codeUpper ||
      String(c.federationCode || '').toUpperCase() === codeUpper
    ));
    if (!target) return false;
    closeAllModals();
    setCollectionMode('nations', false);
    state.confed = 'ALL';
    state.era = 'ALL';
    state.searchQuery = '';
    if (els.searchInput) els.searchInput.value = '';
    if (els.continentFilters) {
      els.continentFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === 'ALL'));
    }
    state.selectedCountry = target.id;
    state.page = 1;
    renderNationRibbon();
    renderGallery();
    switchView('gallery', true, false);
    syncRouteUrl(false);
    // Tự động cuộn thẳng xuống khu vực tủ áo của đội tuyển
    requestAnimationFrame(() => {
      setTimeout(() => {
        const closet = document.querySelector('#countriesContainer .country-section')
          || document.getElementById('countriesContainer')
          || document.querySelector('#view-gallery .controls-bar');
        if (closet) {
          const top = closet.getBoundingClientRect().top + window.scrollY - 82;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      }, 40);
    });
    return true;
  };

  function switchView(viewName, skipScroll, fromUrl) {
    closeAllModals();
    closeQuizResultPopup();
    if (viewName === 'gallery' && !fromUrl) {
      heritageTab = 'kits';
      window.__setHeritageSubTab?.('kits');
    }
    const prevView = state.activeView;
    state.activeView = viewName;
    if (prevView !== viewName && !fromUrl) {
      routerSubParams = {};
    }
    els.navBtns.forEach((btn) => btn.classList.toggle('active',
      btn.dataset.view === viewName &&
      (!btn.dataset.map || (btn.dataset.map === 'clubs') === window.clubMapSelected) &&
      (!btn.dataset.collection || btn.dataset.collection === state.collectionMode) &&
      (!btn.dataset.tlMode || btn.dataset.tlMode === state.tlMode)
    ));
    els.views.forEach((sec) => sec.classList.toggle('active', sec.id === `view-${viewName}`));
    if (viewName === 'match-balls') window.__renderMatchBallsPage?.();
    if (viewName === 'sponsors') window.__renderSponsorsPage?.();
    if (viewName === 'defunct-nations') window.__renderDefunctNationsPage?.();
    // Ẩn banner Hero lớn khi chuyển sang các tab chuyên mục hoặc Bộ sưu tập CLB để người dùng thấy ngay nội dung chính
    if (els.heroSection) {
      els.heroSection.classList.toggle('hidden', viewName !== 'gallery' || state.collectionMode === 'clubs' || state.collectionMode === 'vn-clubs');
    }
    if (!fromUrl) {
      syncRouteUrl(false);
    }
    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function syncResetBtn() {
    if (!els.resetFiltersBtn) return;
    const active = Boolean(state.searchQuery || state.confed !== 'ALL' || state.vnLeague !== 'ALL' || state.era !== 'ALL' || state.selectedCountry !== 'ALL');
    els.resetFiltersBtn.classList.toggle('hidden', !active);
  }

  // --------------------------------------------------------------------------
  // HERO SHOWCASE
  // --------------------------------------------------------------------------
  function renderHeroShowcase() {
    const kit = state.featuredKits[state.heroIndex];
    if (!kit) return;

    const photoUrl = getEffectiveRealPhoto(kit);
    els.heroEraBadge.textContent = `${kit.federationCode} • MẪU LỊCH SỬ ${kit.year}`;
    els.heroFedCrest.src = kit.federationCrest;
    els.heroFedCrest.alt = kit.federationName;
    els.heroCountryName.textContent = `${kit.countryFlag} Đội tuyển ${kit.countryName} (${kit.brandName})`;
    els.heroKitTitle.textContent = kit.title;
    els.heroSvgContainer.innerHTML = photoUrl
      ? `<img loading="lazy" class="hero-real-photo" src="${photoUrl}" alt="${kit.title}" />`
      : `<div class="no-photo-placeholder"><span>📷 Chưa có ảnh áo đấu</span></div>`;
  }

  // --------------------------------------------------------------------------
  // THANH CHỌN NHANH QUỐC GIA KÈM LOGO LIÊN ĐOÀN
  // --------------------------------------------------------------------------
  const CONFED_DISPLAY_NAMES = {
    AFC: 'Châu Á (AFC)',
    UEFA: 'Châu Âu (UEFA)',
    CONMEBOL: 'Nam Mỹ (CONMEBOL)',
    CONCACAF: 'Bắc Trung Mỹ (CONCACAF)',
    CAF: 'Châu Phi (CAF)',
    OFC: 'Châu Đại Dương (OFC)'
  };

  function renderNationRibbon() {
    const rawList = getActiveGalleryList();
    const isVnClubs = state.collectionMode === 'vn-clubs';
    const activeList = (isVnClubs && state.vnLeague !== 'ALL')
      ? rawList.filter((c) => Array.isArray(c.vnLeagueSlugs) ? c.vnLeagueSlugs.includes(state.vnLeague) : c.vnLeagueKey === state.vnLeague)
      : (!isVnClubs && state.confed !== 'ALL')
        ? rawList.filter((c) => c.confed === state.confed)
        : rawList;
    if (state.selectedCountry !== 'ALL' && !activeList.some((c) => c.id === state.selectedCountry)) {
      state.selectedCountry = 'ALL';
    }
    const isClubs = state.collectionMode === 'clubs' || isVnClubs;
    const confedSuffix = (!isVnClubs && state.confed !== 'ALL') ? ` ${CONFED_DISPLAY_NAMES[state.confed] || state.confed}` : '';
    // 1) Populate dropdown
    if (els.nationSelect) {
      const opts = [
        isVnClubs
          ? `<option value="ALL">Tất cả ${activeList.length} Câu lạc bộ Bóng đá Việt Nam</option>`
          : isClubs
            ? `<option value="ALL">Tất cả ${activeList.length} Câu lạc bộ${confedSuffix || ' hàng đầu thế giới'}</option>`
            : `<option value="ALL">Tất cả ${activeList.length} Quốc gia &amp; Vùng lãnh thổ${confedSuffix}</option>`,
        ...activeList.map((c) => {
          const rk = c.fifaRank ? `#${c.fifaRank} ` : '';
          const sub = c.isVnClub ? c.leagueBadge : c.isClub ? `${c.leagueBadge} · ${c.fifaCode}` : (c.fifaCode || c.federationCode);
          const hist = !c.isClub && c.historicalAlias ? ` (${c.historicalAlias})` : '';
          return `<option value="${c.id}">${rk}${c.name}${hist} (${sub}) — ${c.kits.length} mẫu</option>`;
        })
      ];
      els.nationSelect.innerHTML = opts.join('');
      els.nationSelect.value = state.selectedCountry;
    }

    // 2) Show quick pills for featured items + currently selected item if outside top 16
    const quickList = activeList.slice(0, 16);
    if (state.selectedCountry !== 'ALL' && !quickList.some((c) => c.id === state.selectedCountry)) {
      const sel = activeList.find((c) => c.id === state.selectedCountry);
      if (sel) quickList.unshift(sel);
    }

    let html = `
      <button class="nation-pill ${state.selectedCountry === 'ALL' ? 'active' : ''}" data-country="ALL">
        <span>${isVnClubs ? '🇻🇳' : isClubs ? '🏟️' : '🌍'}</span> Tất cả ${activeList.length} ${isVnClubs ? 'CLB Việt Nam' : isClubs ? 'CLB' : 'Quốc gia'}
      </button>
    `;
    quickList.forEach((c) => {
      const isAct = state.selectedCountry === c.id ? 'active' : '';
      const subTag = c.isVnClub ? c.federationCode : (c.isClub ? c.fifaCode : (c.fifaCode || c.federationCode));
      const hist = !c.isClub && c.historicalAlias ? ` (${c.historicalAlias})` : '';
      html += `
        <button class="nation-pill ${isAct}" data-country="${c.id}">
          <img class="ribbon-crest" src="${c.federationCrest}" alt="${c.federationCode}" loading="lazy" />
          <span>${c.name}${hist} <small style="opacity:0.7">(${subTag})</small></span>
        </button>
      `;
    });
    els.nationRibbon.innerHTML = html;
  }

  // --------------------------------------------------------------------------
  // BỘ LỌC & HIỂN THỊ GALLERY (SVG / ẢNH THỰC TẾ / SONG SONG)
  // --------------------------------------------------------------------------
  function kitMatchesEra(year, eraStr) {
    if (eraStr === 'ALL') return true;
    if (eraStr === '1930-1969') return year < 1970;
    const [minY, maxY] = eraStr.split('-').map(Number);
    if (maxY >= 2026) return year >= minY;
    return year >= minY && year <= maxY;
  }

  function renderCardVisualInner(kitObj) {
    const photoUrl = getEffectiveRealPhoto(kitObj);
    if (photoUrl) {
      return `
        <img class="card-real-photo card-photo-full" src="${photoUrl}" alt="Ảnh áo đấu ${kitObj.countryName} ${kitObj.year}" loading="lazy" />
      `;
    }
    return `<div class="no-photo-placeholder"><span>📷 Chưa có ảnh thực</span><strong style="color:var(--gold);margin-top:4px;">Bấm để đề xuất ảnh</strong></div>`;
  }

  function countryPager(teams) {
    const clubs = state.collectionMode === 'clubs' || state.collectionMode === 'vn-clubs';
    if (!clubs) teams.sort((a, b) => a.fifaRank - b.fifaRank);
    const index = teams.findIndex(t => t.id === state.selectedCountry);
    if (index < 0 || teams.length < 2) return '';
    const link = (team, prev) => {
      if (!team) return '<span></span>';
      const label = clubs ? team.name : '#' + team.fifaRank + ' ' + team.name;
      return `<button type="button" data-neighbor="${team.id}" aria-label="${clubs ? 'CLB' : 'Đội'} ${prev ? 'trước' : 'sau'} · ${label}">
        ${prev ? '←' : ''}<span>${label}</span>${prev ? '' : '→'}
      </button>`;
    };
    const prevTeam = teams[(index - 1 + teams.length) % teams.length];
    const nextTeam = teams[(index + 1) % teams.length];
    return `<nav class="kit-country-pager" aria-label="${clubs ? 'Chuyển CLB' : 'Chuyển đội tuyển'}">
      ${link(prevTeam, true)}
      <strong>${index + 1} / ${teams.length}</strong>
      ${link(nextTeam, false)}
    </nav>`;
  }

  function nationalPreview(country, kits) {
    const finals = new Map();
    const tiers = { worldcup: 100, euro: 80, copa: 80, asian: 80, afcon: 80,
      concacaf: 80, ofc: 80, asean: 50, eaff: 50, saff: 50, waff: 50, cafa: 50 };
    for (const [edition, cup, year, , code, , runner] of window.CHAMPIONS_HISTORY || []) {
      if (!tiers[cup] || year >= 2026) continue;
      const won = country.fifaCode === code;
      if (!won && (!runner || normalizeVN(runner) !== normalizeVN(country.name))) continue;
      const score = tiers[cup] - (won ? 0 : 15);
      const exact = window.CHAMPION_KIT_MAP?.[edition];
      if (exact && won) finals.set(exact, Math.max(finals.get(exact) || 0, score + 3));
      finals.set(year, Math.max(finals.get(year) || 0, score));
    }
    const menOnly = kits.filter(item => {
      const k = getKitById(item.id) || item;
      return k.gender !== 'women';
    });
    const previewPool = menOnly.length ? menOnly : kits;
    const candidates = previewPool.map(item => {
      const k = getKitById(item.id) || item;
      const year = Number(k.year);
      const home = k.type === 'Sân nhà';
      const slot = year >= 2026 && home ? 0 : year >= 2026 && k.type === 'Sân khách' ? 1 : 2;
      const label = normalizeVN(k.tournament);
      const medal = /vo dich/.test(label) ? (/world cup/.test(label) ? 102 : 52)
        : /a quan|chung ket/.test(label) ? 35 : /hang ba|ban ket|huy chuong dong/.test(label) ? 25
        : /tu ket/.test(label) ? 15 : 0;
      const score = year >= 2027 && k.type === 'Đặc biệt' ? 120 :
        k.id === 'kr-2002' ? 110 : year < 2026 ? Math.max(finals.get(k.id) || 0, finals.get(year) || 0, medal) : -1;
      return { item, year, home, slot, score, photo: getEffectiveRealPhoto(k) };
    }).filter(c => c.photo);
    candidates.sort((a, b) => a.slot - b.slot || b.score - a.score ||
      b.year - a.year || Number(b.home) - Number(a.home));
    const chosen = [], years = new Set(), photos = new Set();
    // Prefer distinct historical campaigns, then fill gaps with other available kits.
    for (const fill of [false, true]) {
      for (const c of candidates) {
        if (photos.has(c.photo) || (c.slot < 2 ? years.has(c.slot) : !fill && years.has(c.year))) continue;
        chosen.push(c.item);
        photos.add(c.photo);
        years.add(c.slot < 2 ? c.slot : c.year);
        if (chosen.length === 4) return chosen;
      }
    }
    return chosen;
  }

  function renderGallery() {
    syncResetBtn();
    const q = normalizeVN(state.searchQuery);
    let totalMatchedKits = 0;

    galleryKits.clear();
    const matchedEntries = [];
    const activeList = getActiveGalleryList();
    const isClubsMode = state.collectionMode === 'clubs' || state.collectionMode === 'vn-clubs';
    const neighbors = [];
    activeList.forEach((country) => {
      if (state.confed !== 'ALL' && country.confed !== state.confed) return;
      if (state.collectionMode === 'vn-clubs' && state.vnLeague !== 'ALL') {
        const matchLg = Array.isArray(country.vnLeagueSlugs)
          ? country.vnLeagueSlugs.includes(state.vnLeague)
          : country.vnLeagueKey === state.vnLeague;
        if (!matchLg) return;
      }
      const selected = state.selectedCountry === 'ALL' || country.id === state.selectedCountry;

      const countryMatchText = normalizeVN(
        `${country.name} ${country.nameEn || ''} ${country.historicalAlias || ''} ${country.historicalSearch || ''} ${country.fifaCode || ''} ${country.leagueBadge || ''} ${country.nickname} ${country.confed} ${country.federationCode} ${country.federationName}`
      );

      const filteredKits = country.kits.filter((kit) => {
        if (!kitMatchesEra(kit.year, state.era)) return false;
        if (!q) return true;
        const haystack = normalizeVN(
          `${countryMatchText} ${kit.season || ''} ${kit.year} ${kit.title} ${kit.tournament} ${kit.brandName} ${kit.legendName || ''} ${kit.legendNumber || ''} ${kit.story}`
        );
        return haystack.includes(q);
      });

      if (filteredKits.length > 0) {
        if (state.selectedCountry !== 'ALL') neighbors.push(country);
        if (!selected) return;
        totalMatchedKits += filteredKits.length;
        galleryKits.set(country.id, filteredKits);
        matchedEntries.push({ country, filteredKits });
      }
    });

    const matchedCountries = matchedEntries.length;
    const totalPages = Math.max(1, Math.ceil(matchedCountries / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    const startIdx = (state.page - 1) * state.pageSize;
    const pageEntries = matchedEntries.slice(startIdx, startIdx + state.pageSize);

    const pager = countryPager(neighbors);
    const visibleCompactKits = [];
    const blocksHtml = pageEntries.map(({ country, filteredKits }) => {
      const isOverview = state.selectedCountry === 'ALL' && !q;
      let displayKits = filteredKits;
      let hiddenCount = 0;
      if (isOverview) {
        const photos = filteredKits;
        displayKits = !isClubsMode ? nationalPreview(country, filteredKits) :
          photos.length <= 4 ? photos :
            [photos[0], photos[1], photos[Math.floor(photos.length * 0.6)], photos[photos.length - 1]];
        hiddenCount = filteredKits.length - displayKits.length;
      }
      for (const dk of displayKits) {
        const fk = getKitById(dk.id);
        if (fk && fk._compact) visibleCompactKits.push(fk);
      }

      const cardsHtml = displayKits
        .map((kit) => {
          const fullKitObj = getKitById(kit.id);
          const showBack =
            state.cardBackOverrides[kit.id] !== undefined
              ? state.cardBackOverrides[kit.id]
              : state.globalBack;
          const inCompare = state.compareA === kit.id || state.compareB === kit.id;

          return `
            <article class="kit-card" data-kit-id="${kit.id}">
              <div class="kit-card-top">
                <div class="kit-top-left">
                  <img class="kit-mini-crest" src="${country.federationCrest}" alt="${country.federationCode}" title="${country.federationName}" loading="lazy" />
                  <span class="kit-year-badge">${kitEraLabel(kit)}</span>
                  <span class="kit-brand-tag">${kit.brandName}</span>
                </div>
                <span class="kit-type-pill">${kitTypeLabel(kit)}</span>
              </div>

              <div class="kit-visual-box" id="card-svg-${kit.id}">
                ${renderCardVisualInner(fullKitObj)}
              </div>

              <h4 class="kit-card-title">${kit.title}</h4>
              <div class="kit-tournament">${kit.tournament}</div>
              <p class="kit-snippet">${kit.story}</p>

              <div class="kit-card-footer">
                <span class="kit-legend-tag"><strong>${kit.brandName}</strong> • ${kitEraLabel(kit)}</span>
                <div class="kit-mini-actions">
                  <button class="icon-btn photo-card-btn" data-kit-id="${kit.id}" title="Xem / Thay đổi ảnh áo">📷</button>
                  <button class="icon-btn compare-card-btn ${inCompare ? 'selected' : ''}" data-kit-id="${kit.id}" title="Đưa vào So sánh">⚖</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      const rankBadge = country.isClub && country.leagueBadge
        ? `<span class="fed-code-pill" style="background:rgba(59,130,246,.16);color:#93c5fd;border-color:rgba(59,130,246,.32);">${country.leagueBadge}</span>`
        : country.fifaRank
          ? `<span class="fed-code-pill" style="background:rgba(59,130,246,.16);color:#93c5fd;border-color:rgba(59,130,246,.32);">FIFA #${country.fifaRank}</span>`
          : '';
      const flagHtml = country.fifaCode
        ? `<img src="assets/nations/flags/${country.fifaCode}.webp" alt="" style="width:20px;height:14px;object-fit:cover;border-radius:3px;box-shadow:0 1px 4px rgba(0,0,0,.5);" loading="lazy" />`
        : country.flag;
      const entityHeading = country.isClub
        ? `CLB ${country.name}`
        : `Đội tuyển ${country.name}${country.historicalAlias ? ` <span class="country-era-alias">(${country.historicalAlias})</span>` : ''}`;
      const entityMetaIcon = country.isClub ? '🏟' : '🏛';

      return `
        <section class="country-section ${country.id === 'vietnam' || country.id === 'club-hanoi-fc' || country.id === 'club-cahn' ? 'highlight-vn' : ''}" id="sec-${country.id}">
          ${pager}
          <div class="country-header">
            <div class="country-identity">
              <div class="country-crest-box" title="${country.federationName}">
                <img src="${country.federationCrest}" alt="${country.name}" loading="lazy" />
                <span class="crest-flag-corner">${flagHtml}</span>
              </div>
              <div>
                <div class="country-title-row">
                  <h3>${entityHeading}</h3>
                </div>
                <div class="country-meta-badges">
                  <span class="fed-code-pill">${country.federationCode}</span>
                  ${rankBadge}
                </div>
                ${country.nickname ? `<div class="country-nickname-row"><span class="nickname-tag">${country.nickname}</span></div>` : ''}
                <div class="fed-fullname">${entityMetaIcon} ${country.federationName}</div>
                <p class="country-desc">${country.desc}</p>
              </div>
            </div>
            <div class="country-honors">
              <div>${country.honors}</div>
              <div class="country-extra-actions">
                ${hiddenCount > 0 ? `<button class="btn-gold btn-sm country-expand-btn" data-expand-country="${country.id}">+ Xem trọn bộ ${filteredKits.length} mốc lịch sử</button>` : ''}
                <button class="btn-ghost btn-sm country-evo-btn" data-evo-country="${country.id}" title="Mở thanh trượt tiến hóa áo đấu qua các thập kỷ">Tiến hóa áo đấu</button>
                <button class="btn-ghost btn-sm country-tl-btn" data-tl-country="${country.id}">Dòng thời gian (${country.kits.length})</button>
              </div>
            </div>
          </div>
          <div class="kits-grid">
            ${cardsHtml}
          </div>
          ${pager}
        </section>
      `;
    }).join('');

    const unitLabel = isClubsMode ? 'câu lạc bộ' : 'quốc gia & vùng lãnh thổ';
    const paginationHtml = totalPages > 1
      ? `
        <div class="gallery-pagination">
          <button class="btn-ghost btn-sm" id="galPrevBtn" ${state.page <= 1 ? 'disabled' : ''}>← Trang trước</button>
          <div class="page-num-list">${buildPageNumbersHtml(state.page, totalPages, 'gal-page-num')}</div>
          <button class="btn-gold btn-sm" id="galNextBtn" ${state.page >= totalPages ? 'disabled' : ''}>Trang sau →</button>
          <span class="page-info">Trang <strong>${state.page}</strong>/${totalPages} (${startIdx + 1}–${Math.min(startIdx + state.pageSize, matchedCountries)} / ${matchedCountries} ${isClubsMode ? 'CLB' : 'quốc gia'})</span>
        </div>`
      : '';

    els.resultsCount.textContent = `Hiển thị ${totalMatchedKits} mẫu áo thuộc ${matchedCountries} ${unitLabel}`;

    if (!blocksHtml) {
      els.countriesContainer.innerHTML = `
        <div class="empty-state">
          <h3>Không tìm thấy mẫu áo phù hợp</h3>
          <p style="color:var(--text-muted);margin:8px 0 16px;">Thử tìm theo tên quốc gia, mã FIFA (VIE, ESP, BRA, MAR, JPN...) hoặc năm giải đấu.</p>
          <button class="btn-gold" type="button" data-reset-filters>Đặt lại tất cả bộ lọc</button>
        </div>
      `;
      const resetBtn = els.countriesContainer.querySelector('[data-reset-filters]');
      if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    } else {
      els.countriesContainer.innerHTML = blocksHtml + paginationHtml;
      const goGalPage = (p) => {
        state.page = Math.max(1, Math.min(totalPages, p));
        renderGallery();
        syncRouteUrl(false);
        const heading = els.resultsCount.parentElement;
        const bar = document.querySelector('.topbar');
        const offset = bar && ['sticky', 'fixed'].includes(getComputedStyle(bar).position) ? bar.offsetHeight : 0;
        window.scrollTo({ top: window.scrollY + heading.getBoundingClientRect().top - offset - 12, behavior: 'instant' });
      };
      const prevBtn = document.getElementById('galPrevBtn');
      const nextBtn = document.getElementById('galNextBtn');
      if (prevBtn) prevBtn.addEventListener('click', () => goGalPage(state.page - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goGalPage(state.page + 1));
      els.countriesContainer.querySelectorAll('.gal-page-num').forEach((b) => {
        b.addEventListener('click', () => goGalPage(parseInt(b.dataset.page, 10) || 1));
      });
      if (visibleCompactKits.length && window.FHDatabase?.hydrateKits) {
        window.FHDatabase.hydrateKits(visibleCompactKits, (items) => {
          for (const it of items) {
            const pEl = els.countriesContainer.querySelector(`.kit-card[data-kit-id="${CSS.escape(it.id)}"] .kit-snippet`);
            if (pEl && it.story) pEl.textContent = it.story;
          }
        });
      }
    }
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.confed = 'ALL';
    state.vnLeague = 'ALL';
    state.era = 'ALL';
    state.selectedCountry = 'ALL';
    state.page = 1;
    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    if (els.nationSelect) els.nationSelect.value = 'ALL';
    els.continentFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === 'ALL'));
    els.vnLeagueFilters?.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.vnLeague === 'ALL'));
    els.eraFilters.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p.dataset.era === 'ALL'));
    syncResetBtn();
    renderNationRibbon();
    renderGallery();
    syncRouteUrl(false);
  }

  // --------------------------------------------------------------------------
  // DÒNG THỜI GIAN ÁO ĐẤU ĐTQG & CLB
  // --------------------------------------------------------------------------
  const CLUB_ERA_STORIES = [
    {
      period: '1990s (90/91 – 99/00)',
      title: 'Kỷ Nguyên Cổ Rộng & Nhà Tài Trợ Kinh Điển',
      desc: 'Phom áo jacquard bóng mờ rộng rãi của Umbro, Kappa, Adidas Equipment & Nike Premier gắn liền với những huyền thoại JVC, Sharp, Teka, Pirelli, Opel, Parmalat.'
    },
    {
      period: '2000s (00/01 – 09/10)',
      title: 'Total 90, Teamgeist & Đế Chế Cúp Châu Lục',
      desc: 'Thiết kế khung viền công thái học 2 lớp lưới thoáng khí chứng kiến Arsenal Invincibles 03/04, Liverpool Istanbul 04/05, AC Milan 06/07, Man Utd 07/08 và Barca cú ăn sáu 08/09.'
    },
    {
      period: '2010s (10/11 – 19/20)',
      title: 'Siêu CLB Toàn Cầu & Công Nghệ Siêu Nhẹ',
      desc: 'Kỷ nguyên thống trị châu lục với chất liệu dệt kim siêu nhẹ AeroSwift / Climachill của Real Madrid La Décima, Bayern Munich, Boca Juniors, Al-Hilal và Kashima Antlers.'
    },
    {
      period: '2020s – Mùa 26/27',
      title: 'Phục Hưng Di Sản Retro & Đa Cực 5 Châu Lục',
      desc: 'Sự trở lại mạnh mẽ của cổ bẻ polo cổ điển, logo Trefoil / Swoosh nguyên bản kết hợp bản sắc địa phương từ Châu Âu, Nam Mỹ tới Đông Á và Đông Nam Á mùa 25/26 – 26/27.'
    }
  ];

  function setTimelineMode(mode, keepCountry) {
    const next = mode === 'vn-clubs' ? 'vn-clubs' : mode === 'clubs' ? 'clubs' : 'nations';
    const changed = state.tlMode !== next;
    state.tlMode = next;
    if (changed && !keepCountry) {
      state.tlCountry = 'ALL';
      state.tlConfed = 'ALL';
      state.tlDecade = 'ALL';
      state.tlQuery = '';
      state.tlPage = 1;
      if (els.tlConfedSelect) els.tlConfedSelect.value = 'ALL';
      if (els.tlSearch) els.tlSearch.value = '';
      if (els.tlDecadeFilters) {
        els.tlDecadeFilters.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p.dataset.dec === 'ALL'));
      }
    }
    if (els.tlModeSwitch) {
      els.tlModeSwitch.querySelectorAll('[data-tl-scope]').forEach((b) => {
        b.classList.toggle('active', b.dataset.tlScope === next);
      });
    }
    document.querySelectorAll('[data-tl-mode]').forEach((b) => {
      b.classList.toggle('active', state.activeView === 'timeline' && b.dataset.tlMode === next);
    });
    if (els.tlConfedSelect) {
      els.tlConfedSelect.classList.toggle('hidden', next === 'vn-clubs');
      const ofcOpt = els.tlConfedSelect.querySelector('option[value="OFC"]');
      const hasOfc = next === 'nations' || (window.CLUB_KITS_CLUBS || []).some((c) => c.confed === 'OFC');
      if (ofcOpt) ofcOpt.hidden = !hasOfc;
      if (!hasOfc && state.tlConfed === 'OFC') {
        state.tlConfed = 'ALL';
        els.tlConfedSelect.value = 'ALL';
      }
    }
    populateTimelineDropdown();
  }

  function populateTimelineDropdown() {
    if (!els.tlCountrySelect) return;
    const isVnClubs = state.tlMode === 'vn-clubs';
    const isClubs = state.tlMode === 'clubs';
    const rawClubs = isVnClubs
      ? (Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [])
      : (Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS : []);
    const clubs = (!isVnClubs && state.tlConfed !== 'ALL')
      ? rawClubs.filter((c) => c.confed === state.tlConfed)
      : rawClubs;
    const confedSuffix = (!isVnClubs && state.tlConfed !== 'ALL') ? ` ${CONFED_DISPLAY_NAMES[state.tlConfed] || state.tlConfed}` : '';
    if (isVnClubs || isClubs) {
      if (state.tlCountry !== 'ALL' && !clubs.some((c) => c.id === state.tlCountry)) state.tlCountry = 'ALL';
      const icon = isVnClubs ? '🇻🇳' : '🏟️';
      const allLbl = isVnClubs
        ? `${icon} Tất cả ${clubs.length} Câu lạc bộ Bóng đá Việt Nam`
        : `${icon} Tất cả ${clubs.length} Câu lạc bộ${confedSuffix || ' hàng đầu thế giới'}`;
      els.tlCountrySelect.innerHTML = [
        `<option value="ALL">${allLbl}</option>`,
        ...clubs.map((c) => {
          const sorted = [...c.kits].sort((a, b) => a.year - b.year);
          const s0 = sorted[0] ? kitEraLabel(sorted[0]) : '2010s';
          const s1 = sorted.length ? kitEraLabel(sorted[sorted.length - 1]) : '26/27';
          return `<option value="${c.id}">${icon} ${c.name} (${c.leagueBadge}) — ${c.kits.length} mẫu (${s0} – ${s1})</option>`;
        })
      ].join('');
    } else {
      const nations = state.tlConfed !== 'ALL'
        ? COUNTRIES_DATA.filter((c) => c.confed === state.tlConfed)
        : COUNTRIES_DATA;
      if (state.tlCountry !== 'ALL' && !nations.some((c) => c.id === state.tlCountry)) state.tlCountry = 'ALL';
      els.tlCountrySelect.innerHTML = [
        `<option value="ALL">${state.tlConfed !== 'ALL' ? `Tất cả ${nations.length} ĐTQG${confedSuffix}` : `Toàn thế giới (${nations.length} quốc gia &amp; vùng lãnh thổ)`}</option>`,
        ...nations.map((c) => {
          const rk = c.fifaRank ? `#${c.fifaRank} ` : '';
          const yrs = c.kits.map((k) => k.year);
          const y0 = yrs.length ? Math.min(...yrs) : 2026;
          const y1 = yrs.length ? Math.max(...yrs) : 2026;
          const hist = c.historicalAlias ? ` (${c.historicalAlias})` : '';
          return `<option value="${c.id}">${rk}${c.name}${hist} (${c.fifaCode || c.federationCode}) — ${c.kits.length} mốc (${y0}–${y1})</option>`;
        })
      ].join('');
    }
    els.tlCountrySelect.value = state.tlCountry;
  }

  const galleryKits = new Map();
  let timelineKits = [];
  let modalSequence = null;

  function renderTimeline() {
    const cStr = String(state.tlCountry || '');
    if (cStr.startsWith('vn-club-') && state.tlMode !== 'vn-clubs') state.tlMode = 'vn-clubs';
    else if (cStr.startsWith('club-') && state.tlMode !== 'clubs') state.tlMode = 'clubs';
    const isVnClubs = state.tlMode === 'vn-clubs';
    const isClubs = state.tlMode === 'clubs' || isVnClubs;

    const clubsList = isVnClubs
      ? (Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [])
      : (Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS : []);
    const clubKitsAll = isVnClubs
      ? (Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
      : (Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : []);

    if (els.eraStoryBanner && els.eraStoryBanner.dataset.mode !== state.tlMode) {
      const stories = isClubs ? CLUB_ERA_STORIES : ERA_STORIES;
      els.eraStoryBanner.innerHTML = stories.map(
        (e) => `
          <div class="era-info-card">
            <span>${e.period}</span>
            <h4>${e.title}</h4>
            <p>${e.desc}</p>
          </div>
        `
      ).join('');
      els.eraStoryBanner.dataset.mode = state.tlMode;
      populateTimelineDropdown();
    }

    if (els.tlModeSwitch) {
      els.tlModeSwitch.querySelectorAll('[data-tl-scope]').forEach((b) => {
        b.classList.toggle('active', b.dataset.tlScope === state.tlMode);
      });
    }
    if (els.tlMainTitle) {
      if (isVnClubs) {
        els.tlMainTitle.textContent = `Biên Niên Sử Tiến Hóa Áo Đấu ${clubsList.length} Câu Lạc Bộ Bóng Đá Việt Nam (V.League – 26/27)`;
      } else if (isClubs) {
        els.tlMainTitle.textContent = `Biên Niên Sử Tiến Hóa Áo Đấu ${clubsList.length} Câu Lạc Bộ Hàng Đầu 5 Châu Lục (9x – 26/27)`;
      } else {
        const years = ALL_KITS.map((k) => Number(k.year)).filter(Number.isFinite);
        const range = years.length ? `${Math.min(...years)}–${Math.max(...years)}` : '1930–2026';
        els.tlMainTitle.textContent = `Biên Niên Sử Tiến Hóa Áo Đấu ${COUNTRIES_DATA.length} Quốc Gia & Vùng Lãnh Thổ (${range})`;
      }
    }
    if (els.tlMainDesc) {
      els.tlMainDesc.textContent = isVnClubs
        ? `Hành trình ${clubKitsAll.length.toLocaleString('vi-VN')} mẫu áo đấu chính thức của các CLB V.League & Hạng Nhất Quốc gia qua các mùa giải tới 26/27.`
        : isClubs
          ? `Hành trình ${clubKitsAll.length.toLocaleString('vi-VN')} mẫu áo đấu vật lý thật qua từng mùa giải — từ thập niên 90s, 2000s, những chiếc áo chiến tích vô địch lịch sử tới mùa giải hiện tại 26/27.`
          : `Khám phá ${ALL_KITS.length.toLocaleString('vi-VN')} mốc lịch sử áo đấu thực tế của toàn bộ ${COUNTRIES_DATA.length} quốc gia & vùng lãnh thổ FIFA.`;
    }
    if (els.tlSearch) {
      els.tlSearch.placeholder = isVnClubs
        ? 'Tìm CLB Việt Nam (Hà Nội FC, Thể Công Viettel, CAHN, Nam Định, HAGL...), mùa 26/27, hãng áo...'
        : isClubs
          ? 'Tìm CLB (Real Madrid, Man Utd, Buriram, Jeonbuk...), mùa giải (98/99, 08/09, 25/26, 26/27), hãng áo...'
          : 'Tìm quốc gia, năm (1978, 1994, 2008, 2026), mã FIFA...';
    }

    const q = normalizeVN(state.tlQuery);
    const tlSourceKits = isClubs ? clubKitsAll : ALL_KITS;
    const filtered = tlSourceKits.filter((kit) => {
      if (state.tlCountry !== 'ALL' && kit.countryId !== state.tlCountry) return false;
      if (state.tlConfed !== 'ALL' && kit.confed !== state.tlConfed) return false;
      if (!kitMatchesEra(kit.year, state.tlDecade)) return false;
      if (q) {
        const hay = normalizeVN(`${kit.countryName} ${kit.fifaCode || ''} ${kit.federationCode} ${kit.season || ''} ${kit.year} ${kit.title} ${kit.brandName} ${kit.tournament} ${kit.story || ''}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sortedKits = filtered.sort((a, b) => a.year - b.year || a.countryName.localeCompare(b.countryName));
    timelineKits = sortedKits;
    const total = sortedKits.length;
    const totalPages = Math.max(1, Math.ceil(total / state.tlPageSize));
    if (state.tlPage > totalPages) state.tlPage = totalPages;
    const startIdx = (state.tlPage - 1) * state.tlPageSize;
    const pageKits = sortedKits.slice(startIdx, startIdx + state.tlPageSize);

    if (els.tlCount) {
      els.tlCount.textContent = isClubs
        ? `Hiển thị ${total} mẫu áo CLB theo mùa giải${state.tlCountry !== 'ALL' ? '' : ` trên toàn bộ ${clubsList.length} câu lạc bộ`}`
        : `Hiển thị ${total} mốc lịch sử áo đấu${state.tlCountry !== 'ALL' ? '' : ` trên toàn bộ ${COUNTRIES_DATA.length} quốc gia`}`;
    }

    if (!pageKits.length) {
      els.timelineContainer.innerHTML = `<div class="empty-state"><h3>Không có mốc lịch sử phù hợp</h3><p style="color:var(--text-muted);margin-top:8px;">Hãy thử đổi thập niên hoặc chọn ${isClubs ? 'câu lạc bộ' : 'quốc gia'} khác.</p></div>`;
      if (els.tlPagination) els.tlPagination.innerHTML = '';
      return;
    }

    els.timelineContainer.innerHTML = pageKits
      .map((kit) => {
        const photo = getEffectiveRealPhoto(kit);
        const eraLbl = kitEraLabel(kit);
        return `
          <div class="timeline-item" data-kit-id="${kit.id}">
            <div class="tl-year">
              <div>${eraLbl}</div>
              <img src="${kit.federationCrest}" alt="${kit.federationCode}" title="${kit.federationName}" loading="lazy" />
            </div>
            <div class="tl-media">
              ${photo
                ? `<img class="tl-photo" src="${photo}" alt="Áo thật ${kit.countryName} ${eraLbl}" loading="lazy" />`
                : `<div class="no-photo-placeholder" style="width:96px;height:110px;"><span>📷</span></div>`}
            </div>
            <div class="tl-body">
              <div class="tl-meta">${kit.countryFlag} <strong>${kit.isClubKit ? `CLB ${kit.countryName}` : kit.countryName}</strong> (${kit.isClubKit ? `${kit.federationCode} · ${kit.fifaCode}` : (kit.fifaCode || kit.federationCode)}) • ${kitTypeLabel(kit)} • ${kit.brandName} • ${kit.tournament}</div>
              <h3>${kit.title}</h3>
              <p>${kit.story}</p>
            </div>
          </div>
        `;
      })
      .join('');
    if (window.FHDatabase?.hydrateKits) {
      window.FHDatabase.hydrateKits(pageKits, (items) => {
        for (const it of items) {
          const pEl = els.timelineContainer.querySelector(`.timeline-item[data-kit-id="${CSS.escape(it.id)}"] .tl-body p`);
          if (pEl && it.story) pEl.textContent = it.story;
        }
      });
    }

    if (els.tlPagination) {
      els.tlPagination.innerHTML = totalPages > 1
        ? `
          <button class="btn-ghost btn-sm" id="tlPrevBtn" ${state.tlPage <= 1 ? 'disabled' : ''}>← Mốc trước</button>
          <div class="page-num-list">${buildPageNumbersHtml(state.tlPage, totalPages, 'tl-page-num')}</div>
          <button class="btn-gold btn-sm" id="tlNextBtn" ${state.tlPage >= totalPages ? 'disabled' : ''}>Mốc tiếp →</button>
          <span class="page-info">Trang <strong>${state.tlPage}</strong>/${totalPages} (${startIdx + 1}–${Math.min(startIdx + state.tlPageSize, total)} / ${total})</span>
        `
        : '';
      const goTlPage = (p) => {
        state.tlPage = Math.max(1, Math.min(totalPages, p));
        renderTimeline();
        syncRouteUrl(false);
        window.scrollTo({ top: 360, behavior: 'smooth' });
      };
      const pBtn = document.getElementById('tlPrevBtn');
      const nBtn = document.getElementById('tlNextBtn');
      if (pBtn) pBtn.addEventListener('click', () => goTlPage(state.tlPage - 1));
      if (nBtn) nBtn.addEventListener('click', () => goTlPage(state.tlPage + 1));
      els.tlPagination.querySelectorAll('.tl-page-num').forEach((b) => {
        b.addEventListener('click', () => goTlPage(parseInt(b.dataset.page, 10) || 1));
      });
    }
  }

  // --------------------------------------------------------------------------
  // PHÒNG SO SÁNH ÁO ĐẤU & ẢNH THỰC TẾ
  // --------------------------------------------------------------------------
  function getComparePoolByScope(scope) {
    const worldClubKits = Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : [];
    const vnClubKits = Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [];
    if (scope === 'nations') return ALL_KITS;
    if (scope === 'world-clubs') return worldClubKits;
    if (scope === 'vn-clubs') return vnClubKits;
    return [...vnClubKits, ...worldClubKits, ...ALL_KITS];
  }

  function renderCompareToolbar() {
    if (!els.kitCompareToolbar) return;
    const ntCnt = ALL_KITS.length;
    const wcCnt = (window.ALL_CLUB_KITS || []).length;
    const vnCnt = (window.ALL_VN_CLUB_KITS || []).length;
    const totalCnt = ntCnt + wcCnt + vnCnt;
    const sc = state.compareScope || 'all';
    els.kitCompareToolbar.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="chip sm ${sc === 'all' ? 'active' : ''}" data-cscope="all">Tất cả (${totalCnt.toLocaleString('vi-VN')})</button>
        <button type="button" class="chip sm ${sc === 'vn-clubs' ? 'active' : ''}" data-cscope="vn-clubs">CLB Việt Nam (${vnCnt.toLocaleString('vi-VN')})</button>
        <button type="button" class="chip sm ${sc === 'world-clubs' ? 'active' : ''}" data-cscope="world-clubs">CLB Thế Giới (${wcCnt.toLocaleString('vi-VN')})</button>
        <button type="button" class="chip sm ${sc === 'nations' ? 'active' : ''}" data-cscope="nations">ĐTQG (${ntCnt.toLocaleString('vi-VN')})</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn-gold btn-sm" id="btnRandomCompareH2H">Ngẫu nhiên H2H</button>
        <button type="button" class="btn-ghost btn-sm" data-cpreset="vn-club-hanoi-fc-ha-noi-2026-27-home|vn-club-the-cong-viettel-the-cong-viettel-2026-27-home">Derby Thủ Đô 26/27</button>
        <button type="button" class="btn-ghost btn-sm" data-cpreset="vn-club-nam-dinh-thep-xanh-nam-dinh-2026-27-home|vn-club-cahn-cong-an-ha-noi-2026-27-home">V.League 26/27</button>
        <button type="button" class="btn-ghost btn-sm" data-cpreset="club-real-madrid-2627-home|club-barcelona-2627-home">El Clásico 26/27</button>
        <button type="button" class="btn-ghost btn-sm" data-cpreset="club-liverpool-2627-home|club-man-utd-2627-home">󠁧󠁢󠁥󠁮󠁧󠁿 Derby Nước Anh 26/27</button>
      </div>
    `;
  }

  function populateCompareDropdowns() {
    const sc = state.compareScope || 'all';
    const nationOpts = (sc === 'all' || sc === 'nations') ? COUNTRIES_DATA.map((c) => {
      const opts = c.kits
        .map((k) => `<option value="${k.id}">${c.name} (${kitEraLabel(k)}) — ${k.title}</option>`)
        .join('');
      return `<optgroup label="${c.federationName}">${opts}</optgroup>`;
    }).join('') : '';
    const clubOpts = (sc === 'all' || sc === 'world-clubs') ? (window.CLUB_KITS_CLUBS || []).map((c) => {
      const opts = c.kits
        .map((k) => `<option value="${k.id}">${c.name} (${kitEraLabel(k)}) — ${k.title}</option>`)
        .join('');
      return `<optgroup label="CLB Thế Giới · ${c.name} (${c.leagueBadge})">${opts}</optgroup>`;
    }).join('') : '';
    const vnClubOpts = (sc === 'all' || sc === 'vn-clubs') ? (window.VN_CLUB_KITS_CLUBS || []).map((c) => {
      const opts = c.kits
        .map((k) => `<option value="${k.id}">${c.name} (${kitEraLabel(k)}) — ${k.title}</option>`)
        .join('');
      return `<optgroup label="CLB Việt Nam · ${c.name} (${c.leagueBadge})">${opts}</optgroup>`;
    }).join('') : '';
    const optionsHtml = vnClubOpts + clubOpts + nationOpts;

    const activePool = getComparePoolByScope(sc);
    const activeIds = new Set(activePool.map((k) => k.id));
    if (!activeIds.has(state.compareA) && activePool[0]) state.compareA = activePool[0].id;
    if ((!activeIds.has(state.compareB) || state.compareB === state.compareA) && activePool.length > 1) {
      const alt = activePool.find((k) => k.id !== state.compareA && k.countryId !== getKitById(state.compareA)?.countryId) || activePool.find((k) => k.id !== state.compareA);
      if (alt) state.compareB = alt.id;
    }

    els.compareSelectA.innerHTML = optionsHtml;
    els.compareSelectB.innerHTML = optionsHtml;
    els.compareSelectA.value = state.compareA;
    els.compareSelectB.value = state.compareB;
    renderCompareToolbar();
  }

  function renderCompareColumn(kit) {
    const realPhoto = getEffectiveRealPhoto(kit);
    return `
      <div class="compare-column">
        <div class="compare-fed-head">
          <div class="compare-fed-left">
            <img loading="lazy" src="${kit.federationCrest}" alt="${kit.federationCode}" />
            <div>
              <strong style="color:var(--gold);display:block;font-size:0.9rem;">${kit.countryFlag} ${kit.countryName} (${kit.federationCode})</strong>
              <span style="font-size:0.75rem;color:var(--text-muted);">${kit.federationName}</span>
            </div>
          </div>
          <span class="kit-type-pill">${kitEraLabel(kit)} • ${kitTypeLabel(kit)}</span>
        </div>

        <h3 class="compare-kit-title">${kit.title}</h3>

        <div class="compare-visual-single">
          ${
            realPhoto
              ? `<img loading="lazy" class="compare-real-single" src="${realPhoto}" alt="Ảnh thực tế ${kit.title}" />`
              : `<div class="no-photo-placeholder" style="height:240px;"><span>📷 Chưa có ảnh áo đấu</span></div>`
          }
        </div>
        <div class="compare-detail-actions">
          <button type="button" class="btn-ghost btn-sm" data-compare-detail="${kit.id}">Xem chi tiết áo</button>
        </div>

        <table class="compare-table">
          <tr>
            <th>${kit.isClubKit ? 'Câu lạc bộ &amp; Sân nhà' : 'Liên đoàn bóng đá'}</th>
            <td><strong>${kit.federationName}</strong></td>
          </tr>
          <tr>
            <th>Hãng thể thao</th>
            <td>${kit.brandName}</td>
          </tr>
          <tr>
            <th>Giải đấu gắn liền</th>
            <td>${kit.tournament}</td>
          </tr>
          <tr>
            <th>Kiểu cổ &amp; Chi tiết</th>
            <td>${kit.collarLabel}</td>
          </tr>
          <tr>
            <th>Chất liệu thực tế</th>
            <td>${kit.material}</td>
          </tr>
        </table>
      </div>
    `;
  }

  function syncCompareHeights() {
    if (!els.compareArena) return;
    const cols = els.compareArena.querySelectorAll('.compare-column');
    if (cols.length !== 2) return;
    const [colA, colB] = cols;
    const resetEl = (el) => { if (el) el.style.minHeight = ''; };
    const resetRows = (col) => col.querySelectorAll('.compare-table tr').forEach((tr) => { tr.style.height = ''; });

    ['.compare-fed-head', '.compare-kit-title'].forEach((sel) => {
      resetEl(colA.querySelector(sel));
      resetEl(colB.querySelector(sel));
    });
    resetRows(colA);
    resetRows(colB);

    ['.compare-fed-head', '.compare-kit-title'].forEach((sel) => {
      const a = colA.querySelector(sel);
      const b = colB.querySelector(sel);
      if (!a || !b) return;
      const h = Math.max(a.getBoundingClientRect().height, b.getBoundingClientRect().height);
      a.style.minHeight = h + 'px';
      b.style.minHeight = h + 'px';
    });

    const rowsA = colA.querySelectorAll('.compare-table tr');
    const rowsB = colB.querySelectorAll('.compare-table tr');
    const len = Math.min(rowsA.length, rowsB.length);
    for (let i = 0; i < len; i++) {
      const h = Math.max(rowsA[i].getBoundingClientRect().height, rowsB[i].getBoundingClientRect().height);
      rowsA[i].style.height = h + 'px';
      rowsB[i].style.height = h + 'px';
    }
  }

  window.addEventListener('resize', () => {
    if (els.compareArena && els.compareArena.children.length === 2) {
      requestAnimationFrame(syncCompareHeights);
    }
  });

  function renderCompareArena() {
    const kitA = getKitById(state.compareA);
    const kitB = getKitById(state.compareB);
    els.compareSelectA.value = kitA.id;
    els.compareSelectB.value = kitB.id;
    [els.compareSelectA, els.compareSelectB].forEach(window.setupCompareSearch);
    els.compareArena.innerHTML = renderCompareColumn(kitA) + renderCompareColumn(kitB);
    renderCompareToolbar();
    requestAnimationFrame(syncCompareHeights);
  }

  window.__getH2HKitsPair = () => ({ a: state.compareA, b: state.compareB });
  window.__setH2HKitsPair = (a, b) => {
    const ka = getKitById(a);
    const kb = getKitById(b);
    if (ka && ka.id === a) state.compareA = a;
    if (kb && kb.id === b) state.compareB = b;
    state.compareScope = 'all';
    populateCompareDropdowns();
    renderCompareArena();
  };

  function pushKitToCompare(kitId) {
    if (state.compareScope !== 'all') {
      state.compareScope = 'all';
      populateCompareDropdowns();
    }
    if (state.compareA !== kitId) {
      state.compareB = state.compareA;
      state.compareA = kitId;
      renderCompareArena();
      renderGallery();
    }
    if (window.__setH2HMode) window.__setH2HMode('kits');
    switchView('compare');
    window.scrollTo({ top: 320, behavior: 'smooth' });
  }

  // --------------------------------------------------------------------------
  // ĐỐ VUI NHẬN DIỆN ÁO ĐẤU (QUIZ)
  // --------------------------------------------------------------------------
  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function scrollQuizStageIntoView() {
    if (!els.quizStage) return;
    const rect = els.quizStage.getBoundingClientRect();
    const headerOffset = 112;
    if (rect.top < headerOffset - 16 || rect.bottom > window.innerHeight + 12) {
      const targetY = Math.max(0, window.scrollY + rect.top - headerOffset);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }

  function closeQuizResultPopup() {
    const existing = document.getElementById('quizResultPopup');
    if (existing) existing.remove();
  }

  function generateQuizQuestion(fromNextBtn) {
    closeQuizResultPopup();
    state.quizAnswered = false;
    const worldClubKits = Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : [];
    const vnClubKits = Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [];
    const allClubKits = [...worldClubKits, ...vnClubKits];
    const basePool = state.quizScope === 'vn-clubs'
      ? vnClubKits
      : state.quizScope === 'clubs'
        ? worldClubKits
        : state.quizScope === 'nations'
          ? ALL_KITS
          : [...ALL_KITS, ...allClubKits];
    const withPhotos = basePool.filter((k) => Boolean(getEffectiveRealPhoto(k)));
    const pool = withPhotos.length >= 4 ? withPhotos : ALL_KITS;
    const target = pool[Math.floor(Math.random() * pool.length)];
    const sameCategoryPool = pool.filter((k) =>
      Boolean(k.isVnClubKit) === Boolean(target.isVnClubKit) &&
      Boolean(k.isClubKit) === Boolean(target.isClubKit)
    );
    const dSource = sameCategoryPool.length >= 4 ? sameCategoryPool : pool;
    const distractors = shuffleArray(dSource.filter((k) => k.id !== target.id && k.countryId !== target.countryId)).slice(0, 3);
    const options = shuffleArray([target, ...distractors]);
    state.quizCurrent = { target, options };
    const targetPhoto = getEffectiveRealPhoto(target);

    els.quizStage.innerHTML = `
      <div class="quiz-top-bar">
        <div class="quiz-scope-bar">
          <button type="button" class="chip sm ${state.quizScope === 'all' ? 'active' : ''}" data-qscope="all">Tất cả (${(ALL_KITS.length + allClubKits.length).toLocaleString('vi-VN')} áo)</button>
          <button type="button" class="chip sm ${state.quizScope === 'nations' ? 'active' : ''}" data-qscope="nations">Áo ĐTQG (${ALL_KITS.length.toLocaleString('vi-VN')})</button>
          <button type="button" class="chip sm ${state.quizScope === 'clubs' ? 'active' : ''}" data-qscope="clubs">CLB Thế Giới (${worldClubKits.length.toLocaleString('vi-VN')})</button>
          <button type="button" class="chip sm ${state.quizScope === 'vn-clubs' ? 'active' : ''}" data-qscope="vn-clubs">CLB Việt Nam (${vnClubKits.length.toLocaleString('vi-VN')})</button>
        </div>
      </div>
      <div class="quiz-svg-box" id="quizMysterySvg">
        ${targetPhoto ? `<img loading="eager" class="quiz-real-photo" src="${targetPhoto}" alt="Mẫu áo bí ẩn" />` : ''}
      </div>
      <p class="quiz-hint">Gợi ý: ${target.isVnClubKit ? 'CLB Việt Nam' : target.isClubKit ? 'CLB Quốc tế' : 'Đội tuyển QG'} thuộc <strong>${target.confed}</strong> • Hãng: <strong>${target.brandName}</strong> • Kiểu: <em>${kitTypeLabel(target)}</em></p>
      <div class="quiz-options">
        ${options
          .map(
            (opt) => `
              <button class="quiz-opt-btn" data-opt-id="${opt.id}">
                <img loading="lazy" src="${opt.federationCrest}" alt="${opt.federationCode}" />
                <span>${opt.isClubKit ? `CLB ${opt.countryName} (${opt.federationCode}) — Mùa ${kitEraLabel(opt)}` : `${opt.countryName} (${opt.federationCode}) — Năm ${kitEraLabel(opt)}`}</span>
              </button>
            `
          )
          .join('')}
      </div>
      <div id="quizFeedbackArea"></div>
    `;

    els.quizStage.querySelectorAll('[data-qscope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizScope = btn.dataset.qscope || 'all';
        generateQuizQuestion(true);
      });
    });
    els.quizStage.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleQuizAnswer(btn.dataset.optId));
    });

    if (fromNextBtn) {
      requestAnimationFrame(() => scrollQuizStageIntoView());
    }
  }

  function handleQuizAnswer(chosenId) {
    if (state.quizAnswered || !state.quizCurrent) return;
    state.quizAnswered = true;
    const { target } = state.quizCurrent;
    const isCorrect = chosenId === target.id;

    if (isCorrect) {
      state.quizScore += 10;
      state.quizStreak += 1;
    } else {
      state.quizStreak = 0;
    }

    els.quizScore.textContent = state.quizScore;
    els.quizStreak.textContent = state.quizStreak;

    const mysteryBox = document.getElementById('quizMysterySvg');
    if (mysteryBox) {
      mysteryBox.classList.add('revealed');
    }

    els.quizStage.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.optId === target.id) btn.classList.add('correct');
      else if (btn.dataset.optId === chosenId && !isCorrect) btn.classList.add('wrong');
    });

    const targetPhoto = getEffectiveRealPhoto(target);
    const entityLabel = target.isClubKit ? `CLB ${target.countryName}` : target.countryName;
    const eraText = kitEraLabel(target);

    // Compact fallback bar inside stage (only visible if user dismisses the popup overlay)
    const fb = document.getElementById('quizFeedbackArea');
    if (fb) {
      fb.innerHTML = `
        <div class="quiz-inline-next">
          <span><strong>${isCorrect ? '🎉 Chính xác!' : '💡 Đáp án:'}</strong> ${entityLabel} (${eraText})</span>
          <button type="button" class="btn-gold btn-sm" id="nextQuizInlineBtn">Câu hỏi tiếp theo →</button>
        </div>
      `;
      document.getElementById('nextQuizInlineBtn')?.addEventListener('click', () => generateQuizQuestion(true));
    }

    // Centered single-screen Answer Result Popup Window
    closeQuizResultPopup();
    const popup = document.createElement('div');
    popup.id = 'quizResultPopup';
    popup.className = 'quiz-result-backdrop';
    popup.innerHTML = `
      <div class="quiz-result-dialog ${isCorrect ? 'is-correct' : 'is-wrong'}" role="dialog" aria-modal="true">
        <div class="quiz-result-badge ${isCorrect ? 'ok' : 'miss'}">
          ${isCorrect ? '🎉 Chính xác tuyệt đối! (+10 điểm)' : '💡 Chưa chính xác — Đáp án đúng là:'}
        </div>
        <div class="quiz-result-hero">
          ${targetPhoto ? `<div class="quiz-result-thumb"><img src="${targetPhoto}" alt="${entityLabel}" /></div>` : ''}
          <div class="quiz-result-meta">
            <div class="quiz-result-team">
              <img src="${target.federationCrest}" alt="${target.federationCode}" />
              <strong>${entityLabel} (${eraText})</strong>
            </div>
            <h4>${target.title}</h4>
            <div class="quiz-result-tags">
              <span>${target.tournament || target.confed}</span>
              <span>${target.brandName} • ${kitTypeLabel(target)}</span>
            </div>
          </div>
        </div>
        <p class="quiz-result-story" id="quizPopupStory">${target.story || ''}</p>
        <div class="quiz-result-footer">
          <div class="quiz-result-stats">
            Điểm: <strong>${state.quizScore}</strong> · Chuỗi thắng: <strong>${state.quizStreak}</strong> 🔥
          </div>
          <button type="button" class="btn-gold" id="nextQuizBtn">Câu hỏi tiếp theo →</button>
        </div>
      </div>
    `;
    document.body.appendChild(popup);

    if (target._compact && window.FHDatabase?.ensureKitFull) {
      window.FHDatabase.ensureKitFull(target).then((hydrated) => {
        const storyEl = document.getElementById('quizPopupStory');
        if (storyEl && hydrated?.story) storyEl.textContent = hydrated.story;
      });
    }

    const goNext = () => generateQuizQuestion(true);
    const nextBtn = document.getElementById('nextQuizBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', goNext);
      requestAnimationFrame(() => nextBtn.focus({ preventScroll: true }));
    }
    popup.addEventListener('click', (e) => {
      if (e.target === popup) closeQuizResultPopup();
    });
    const onEsc = (e) => {
      if (!document.getElementById('quizResultPopup')) {
        document.removeEventListener('keydown', onEsc);
        return;
      }
      if (e.key === 'Escape') {
        closeQuizResultPopup();
        document.removeEventListener('keydown', onEsc);
      }
    };
    document.addEventListener('keydown', onEsc);
  }

  // --------------------------------------------------------------------------
  // MODAL CHI TIẾT ÁO ĐẤU + STUDIO ĐỐI CHIẾU & THÊM ẢNH ĐỜI THỰC
  // --------------------------------------------------------------------------
  window.openKitModal = openKitModal;
  function openKitModal(kitId, preferredTab) {
    const kit = getKitById(kitId);
    if (!kit) return;
    modalSequence = state.activeView === 'timeline' && timelineKits.some(k => k.id === kit.id)
      ? timelineKits : null;
    if (state.activeView === 'gallery') {
      const filtered = galleryKits.get(kit.countryId);
      modalSequence = filtered?.some(k => k.id === kit.id)
        ? filtered : findGalleryEntity(kit.countryId)?.kits;
    } else if (kit._isDefunct) {
      modalSequence = findGalleryEntity(kit.countryId)?.kits || null;
    }
    if (!modalSequence) {
      els.kitModal.classList.remove('player-profile');
      els.kitModal.querySelectorAll('.player-nav, .fifa-side-nav').forEach(el => el.remove());
    }
    state.modalKitId = kit.id;
    state.modalBack = false;
    state.modalShorts = true;
    state.modalTab = preferredTab || 'both';
    if (els.realPhotoUrlInput) els.realPhotoUrlInput.value = '';
    if (els.photoStatusMsg) els.photoStatusMsg.classList.add('hidden');

    renderModalContent();
    if (modalSequence) {
      const gallery = state.activeView === 'gallery' || !!kit._isDefunct;
      const labels = modalSequence.map(k => gallery
        ? kitEraLabel(k) + ' · ' + k.type
        : kitEraLabel(k) + ' · ' + k.countryName + ' · ' + k.type);
      window.updatePlayerNav(els.kitModal, labels, modalSequence.findIndex(k => k.id === kit.id),
        stepModalKit, gallery ? 'Mẫu áo' : 'Mốc');
      els.kitModal.querySelectorAll('.modal-info-col, .modal-visual-col').forEach(el => el.scrollTop = 0);
    }
    els.kitModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    // Đẩy ?kit=<id> lên URL để chia sẻ trực tiếp & đồng bộ Open Graph SEO
    try {
      const u = new URL(location.href);
      u.searchParams.set('kit', kit.id);
      history.replaceState(null, '', u.pathname + '?' + u.searchParams.toString());
      if (window.__updatePageSeo) {
        const ph = getEffectiveRealPhoto(kit) || 'assets/kits/national/world/ESP-home.webp';
        window.__updatePageSeo(`${kit.countryName} ${kitEraLabel(kit)} — ${kit.title} | FootballHeritage`, kit.story || kit.title, ph);
      }
    } catch (_) {}
  }

  function renderModalStageBox(kit) {
    const photoUrl = getEffectiveRealPhoto(kit);
    if (photoUrl) {
      return `
        <div class="modal-photo-solo">
          <div class="modal-zoom-stage" id="modalZoomStage" title="Di chuột vào áo để phóng to từng chi tiết • Cuộn chuột để tăng/giảm độ phóng">
            <img loading="lazy" class="modal-real-img" id="modalZoomImg" src="${photoUrl}" alt="Ảnh mẫu đời thực ${kit.title}" draggable="false" />
            <div class="modal-zoom-lens" id="modalZoomLens" aria-hidden="true"></div>
            <div class="modal-zoom-badge" id="modalZoomBadge">🔍 Di chuột lên áo để soi chi tiết (2.6×)</div>
          </div>
          <div class="modal-stage-label">${kit.countryName} • ${kitEraLabel(kit)} (${kit.brandName})</div>
        </div>
      `;
    }
    return `
      <div class="modal-empty-photo">
        <div style="font-size:1.8rem;margin-bottom:6px;">📷</div>
        <strong style="color:var(--gold);display:block;margin-bottom:4px;">Chưa gắn ảnh thực tế cho mẫu ${kitEraLabel(kit)}</strong>
        <span>Dữ liệu ảnh thực tế đang được cập nhật.</span>
      </div>
    `;
  }

  // Key by the actual asset, so replacing a kit does not inherit the old filter.
  const kitZoomStrengths = new Map([
    ["es-1994-shirt.webp",0.65],
    ["history/ESP/1996-home-86781.webp",0.65],
    ["tournaments/ESP-1934-worldcup.webp",1.15],
    ["tournaments/ESP-1950-worldcup.webp",1.15],
    ["tournaments/ESP-1962-worldcup.webp",0.9],
    ["tournaments/ESP-1966-worldcup.webp",0.65],
    ["tournaments/ESP-1978-worldcup.webp",0.9],
    ["tournaments/ESP-1980-euro.webp",0.9],
    ["tournaments/ESP-1984-euro.webp",0.65],
    ["tournaments/ESP-1988-euro.webp",1.15],
    ["tournaments/ESP-1990-worldcup.webp",0.9],
    ["tournaments/ESP-1998-worldcup.webp",0.9],
    ["tournaments/ESP-2000-euro.webp",1.15],
    ["tournaments/ESP-2002-worldcup.webp",0.9],
    ["tournaments/ESP-2006-worldcup.webp",0.9],
    ["tournaments/ESP-2016-euro.webp",0.9],
    ["tournaments/ESP-2018-worldcup.webp",0.9],
    ["tournaments/ESP-2020-euro.webp",1.15],
    ["tournaments/ESP-2022-worldcup.webp",1.15],
    ["tournaments/ARG-1930-worldcup.webp",0.9],
    ["tournaments/ARG-1934-worldcup.webp",0.9],
    ["tournaments/ARG-1937-copa.webp",0.9],
    ["tournaments/ARG-1958-worldcup.webp",0.65],
    ["tournaments/ARG-1962-worldcup.webp",0.9],
    ["tournaments/ARG-1966-worldcup.webp",0.9],
    ["tournaments/ARG-1974-worldcup.webp",0.65],
    ["tournaments/ARG-1982-worldcup.webp",0.65],
    ["tournaments/ARG-1990-worldcup.webp",0.9],
    ["tournaments/ARG-1998-worldcup.webp",0.9],
    ["tournaments/ARG-1999-copa.webp",0.9],
    ["tournaments/ARG-2002-worldcup.webp",0.65],
    ["tournaments/ARG-2004-copa.webp",0.9],
    ["tournaments/ARG-2006-worldcup.webp",0.9],
    ["tournaments/ARG-2010-worldcup.webp",0.9],
    ["tournaments/ARG-2014-worldcup.webp",0.9],
    ["tournaments/ARG-2015-copa.webp",1.15],
    ["tournaments/ARG-2018-worldcup.webp",0.9],
    ["tournaments/ARG-2019-copa.webp",0.9],
    ["fr-1998.webp",0.65],
    ["tournaments/FRA-1930-worldcup.webp",0.9],
    ["tournaments/FRA-1934-worldcup.webp",0.9],
    ["tournaments/FRA-1938-worldcup.webp",1.15],
    ["tournaments/FRA-1954-worldcup.webp",1.15],
    ["tournaments/FRA-1958-worldcup.webp",1.15],
    ["tournaments/FRA-1960-euro.webp",0.9],
    ["tournaments/FRA-1966-worldcup.webp",0.65],
    ["tournaments/FRA-1978-worldcup.webp",1.15],
    ["tournaments/FRA-1982-worldcup.webp",0.9],
    ["tournaments/FRA-1986-worldcup.webp",0.9],
    ["tournaments/FRA-1996-euro.webp",0.9],
    ["tournaments/FRA-2002-worldcup.webp",0.9],
    ["tournaments/FRA-2008-euro.webp",1.15],
    ["tournaments/FRA-2010-worldcup.webp",0.9],
    ["tournaments/FRA-2014-worldcup.webp",0.65],
    ["tournaments/FRA-2016-euro.webp",1.15],
    ["tournaments/FRA-2020-euro.webp",1.15],
    ["tournaments/FRA-2022-worldcup.webp",0.9],
    ["history/ENG/2010-home-78033.webp",0.65],
    ["tournaments/ENG-1950-worldcup.webp",0.65],
    ["tournaments/ENG-1958-worldcup.webp",0.65],
    ["tournaments/ENG-1980-euro.webp",0.65],
    ["tournaments/ENG-1982-worldcup.webp",0.65],
    ["tournaments/ENG-1992-euro.webp",0.65],
    ["tournaments/ENG-2002-worldcup.webp",0.9],
    ["tournaments/ENG-2004-euro.webp",0.65],
    ["tournaments/ENG-2014-worldcup.webp",0.65],
    ["tournaments/ENG-2016-euro.webp",0.65],
    ["tournaments/ENG-2018-worldcup.webp",0.65],
    ["tournaments/ENG-2020-euro.webp",0.65],
    ["tournaments/ENG-2022-worldcup.webp",0.65],
    ["champions/POR-1966.webp",0.9],
    ["history/POR/1995-home-75473.webp",0.65],
    ["history/POR/2025-home-96217.webp",0.65],
    ["tournaments/POR-1984-euro.webp",0.9],
    ["tournaments/POR-1986-worldcup.webp",1.15],
    ["tournaments/POR-1996-euro.webp",1.15],
    ["tournaments/POR-2000-euro.webp",0.9],
    ["tournaments/POR-2006-worldcup.webp",1.15],
    ["tournaments/POR-2008-euro.webp",1.15],
    ["tournaments/POR-2010-worldcup.webp",0.9],
    ["tournaments/POR-2014-worldcup.webp",0.65],
    ["tournaments/POR-2018-worldcup.webp",1.15],
    ["tournaments/POR-2020-euro.webp",0.9],
    ["tournaments/POR-2022-worldcup.webp",1.15],
    ["world/POR-home.webp",0.65],
    ["history/BRA/2024-home-91957.webp",0.65],
    ["tournaments/BRA-1919-copa.webp",1.15],
    ["tournaments/BRA-1934-worldcup.webp",1.15],
    ["tournaments/BRA-1938-worldcup.webp",0.65],
    ["tournaments/BRA-1949-copa.webp",1.15],
    ["tournaments/BRA-1954-worldcup.webp",1.15],
    ["tournaments/BRA-1966-worldcup.webp",1.15],
    ["tournaments/BRA-1974-worldcup.webp",0.65],
    ["tournaments/BRA-1978-worldcup.webp",0.9],
    ["tournaments/BRA-1982-worldcup.webp",0.9],
    ["tournaments/BRA-1983-copa.webp",0.9],
    ["tournaments/BRA-1990-worldcup.webp",0.9],
    ["tournaments/BRA-1996-concacaf.webp",0.9],
    ["tournaments/BRA-1998-worldcup.webp",0.9],
    ["tournaments/BRA-2001-copa.webp",0.9],
    ["tournaments/BRA-2003-concacaf.webp",0.9],
    ["tournaments/BRA-2006-worldcup.webp",0.65],
    ["tournaments/BRA-2010-worldcup.webp",0.9],
    ["tournaments/BRA-2014-worldcup.webp",0.9],
    ["tournaments/BRA-2018-worldcup.webp",0.65],
    ["tournaments/BRA-2021-copa.webp",1.15],
    ["tournaments/BRA-2022-worldcup.webp",0.9],
    ["history/MAR/1994-home-2616.webp",0.65],
    ["history/MAR/2006-home-20545.webp",0.65],
    ["history/MAR/2013-home-35752.webp",1.15],
    ["history/MAR/2023-home-95911.webp",0.9],
    ["tournaments/MAR-1970-worldcup.webp",1.15],
    ["tournaments/MAR-1986-worldcup.webp",1.15],
    ["tournaments/MAR-1998-worldcup.webp",1.15],
    ["tournaments/MAR-2004-afcon.webp",1.15],
    ["tournaments/MAR-2012-afcon.webp",1.15],
    ["tournaments/MAR-2017-afcon.webp",1.15],
    ["tournaments/MAR-2018-worldcup.webp",1.15],
    ["tournaments/MAR-2021-afcon.webp",1.15],
    ["world/MAR-away.webp",0.9],
    ["history/BEL/2004-home-6908.webp",0.65],
    ["history/BEL/2024-home-92772.webp",0.65],
    ["tournaments/BEL-1930-worldcup.webp",0.9],
    ["tournaments/BEL-1934-worldcup.webp",1.15],
    ["tournaments/BEL-1938-worldcup.webp",1.15],
    ["tournaments/BEL-1954-worldcup.webp",1.15],
    ["tournaments/BEL-1972-euro.webp",0.9],
    ["tournaments/BEL-1982-worldcup.webp",1.15],
    ["tournaments/BEL-1984-euro.webp",1.15],
    ["tournaments/BEL-1986-worldcup.webp",0.9],
    ["tournaments/BEL-1990-worldcup.webp",0.65],
    ["tournaments/BEL-1998-worldcup.webp",1.15],
    ["tournaments/BEL-2000-euro.webp",1.15],
    ["tournaments/BEL-2002-worldcup.webp",1.15],
    ["tournaments/BEL-2016-euro.webp",0.9],
    ["tournaments/BEL-2018-worldcup.webp",1.15],
    ["tournaments/BEL-2020-euro.webp",1.15],
    ["tournaments/BEL-2022-worldcup.webp",1.15],
    ["history/NED/1980-home-82886.webp",0.9],
    ["history/NED/2024-away-93057.webp",0.65],
    ["nl-2014-real.webp",0.65],
    ["tournaments/NED-1934-worldcup.webp",0.9],
    ["tournaments/NED-1938-worldcup.webp",1.15],
    ["tournaments/NED-1976-euro.webp",0.9],
    ["tournaments/NED-1990-worldcup.webp",1.15],
    ["tournaments/NED-1992-euro.webp",1.15],
    ["tournaments/NED-1994-worldcup.webp",0.9],
    ["tournaments/NED-1998-worldcup.webp",1.15],
    ["tournaments/NED-2000-euro.webp",1.15],
    ["tournaments/NED-2004-euro.webp",0.9],
    ["tournaments/NED-2006-worldcup.webp",0.9],
    ["tournaments/NED-2008-euro.webp",0.9],
    ["tournaments/NED-2012-euro.webp",0.9],
    ["tournaments/NED-2020-euro.webp",1.15],
    ["tournaments/NED-2022-worldcup.webp",1.15],
    ["history/COL/1955-home-55327.webp",0.65],
    ["history/COL/1975-away-34120.webp",0.9],
    ["tournaments/COL-1962-worldcup.webp",0.9],
    ["tournaments/COL-1990-worldcup.webp",1.15],
    ["tournaments/COL-1994-worldcup.webp",0.9],
    ["tournaments/COL-1998-worldcup.webp",0.9],
    ["tournaments/COL-1999-copa.webp",1.15],
    ["tournaments/COL-2007-copa.webp",0.9],
    ["tournaments/COL-2011-copa.webp",0.9],
    ["tournaments/COL-2014-worldcup.webp",0.9],
    ["tournaments/COL-2018-worldcup.webp",0.9],
    ["tournaments/COL-2019-copa.webp",0.65],
    ["tournaments/COL-2021-copa.webp",0.65],
    ["tournaments/COL-2024-copa.webp",0.9],
    ["history/GER/2024-away-euro.webp",0.9],
    ["tournaments/GER-1938-worldcup.webp",0.65],
    ["tournaments/GER-1958-worldcup.webp",0.65],
    ["tournaments/GER-1962-worldcup.webp",0.65],
    ["tournaments/GER-1970-worldcup.webp",0.9],
    ["tournaments/GER-1982-worldcup.webp",0.65],
    ["tournaments/GER-1984-euro.webp",0.65],
    ["tournaments/GER-1986-worldcup.webp",0.9],
    ["tournaments/GER-1992-euro.webp",0.9],
    ["tournaments/GER-1998-worldcup.webp",0.9],
    ["tournaments/GER-2002-worldcup.webp",0.65],
    ["tournaments/GER-2004-euro.webp",0.65],
    ["tournaments/GER-2006-worldcup.webp",0.9],
    ["tournaments/GER-2008-euro.webp",0.9],
    ["tournaments/GER-2010-worldcup.webp",0.9],
    ["tournaments/GER-2016-euro.webp",0.65],
    ["tournaments/SUI-1934-worldcup.webp",0.9],
    ["tournaments/SUI-1938-worldcup.webp",1.15],
    ["tournaments/SUI-1950-worldcup.webp",1.15],
    ["tournaments/SUI-1954-worldcup.webp",1.15],
    ["tournaments/SUI-1962-worldcup.webp",0.9],
    ["tournaments/SUI-1994-worldcup.webp",0.9],
    ["tournaments/SUI-2006-worldcup.webp",0.65],
    ["tournaments/SUI-2008-euro.webp",0.9],
    ["tournaments/SUI-2010-worldcup.webp",0.9],
    ["tournaments/SUI-2014-worldcup.webp",0.65],
    ["tournaments/SUI-2016-euro.webp",0.65],
    ["tournaments/SUI-2018-worldcup.webp",0.65],
    ["champions/MEX-2003.webp",0.9],
    ["champions/MEX-concacaf-1971.webp",0.65],
    ["tournaments/MEX-1930-worldcup.webp",1.15],
    ["tournaments/MEX-1954-worldcup.webp",0.65],
    ["tournaments/MEX-1958-worldcup.webp",0.65],
    ["tournaments/MEX-1962-worldcup.webp",0.9],
    ["tournaments/MEX-1966-worldcup.webp",0.9],
    ["tournaments/MEX-1970-worldcup.webp",1.15],
    ["tournaments/MEX-1978-worldcup.webp",1.15],
    ["tournaments/MEX-1986-worldcup.webp",0.9],
    ["tournaments/MEX-1991-concacaf.webp",0.9],
    ["tournaments/MEX-1994-worldcup.webp",0.9],
    ["tournaments/MEX-2001-copa.webp",0.65],
    ["tournaments/MEX-2002-worldcup.webp",0.9],
    ["tournaments/MEX-2004-copa.webp",0.9],
    ["tournaments/MEX-2006-worldcup.webp",1.15],
    ["tournaments/MEX-2007-copa.webp",1.15],
    ["tournaments/MEX-2013-concacaf.webp",1.15],
    ["tournaments/MEX-2014-worldcup.webp",1.15],
    ["tournaments/MEX-2018-worldcup.webp",0.65],
    ["tournaments/MEX-2021-concacaf.webp",0.65],
    ["tournaments/ITA-1950-worldcup.webp",0.65],
    ["tournaments/ITA-1954-worldcup.webp",0.9],
    ["tournaments/ITA-1962-worldcup.webp",1.15],
    ["tournaments/ITA-1966-worldcup.webp",0.65],
    ["tournaments/ITA-1970-worldcup.webp",0.65],
    ["tournaments/ITA-1974-worldcup.webp",0.65],
    ["tournaments/ITA-1978-worldcup.webp",0.65],
    ["tournaments/ITA-1980-euro.webp",0.65],
    ["tournaments/ITA-1986-worldcup.webp",0.65],
    ["tournaments/ITA-1988-euro.webp",0.9],
    ["tournaments/ITA-1990-worldcup.webp",0.65],
    ["tournaments/ITA-1996-euro.webp",0.9],
    ["tournaments/ITA-1998-worldcup.webp",1.15],
    ["tournaments/ITA-2000-euro.webp",0.9],
    ["tournaments/ITA-2002-worldcup.webp",0.65],
    ["tournaments/ITA-2008-euro.webp",1.15],
    ["tournaments/ITA-2010-worldcup.webp",0.65],
    ["tournaments/ITA-2014-worldcup.webp",0.9],
    ["tournaments/ITA-2016-euro.webp",0.9],
    ["history/CRO/2024-away-94465.webp",0.65],
    ["hr-2018-home.webp",0.65],
    ["tournaments/CRO-1996-euro.webp",0.9],
    ["tournaments/CRO-2006-worldcup.webp",0.65],
    ["tournaments/CRO-2012-euro.webp",0.9],
    ["tournaments/CRO-2016-euro.webp",0.9],
    ["tournaments/CRO-2020-euro.webp",0.9],
    ["history/USA/2022-away-87088.webp",0.9],
    ["tournaments/USA-1950-worldcup.webp",0.9],
    ["tournaments/USA-1990-worldcup.webp",0.9],
    ["tournaments/USA-1993-copa.webp",0.9],
    ["tournaments/USA-1994-worldcup.webp",0.9],
    ["tournaments/USA-1998-worldcup.webp",0.9],
    ["tournaments/USA-2006-worldcup.webp",0.65],
    ["tournaments/USA-2010-worldcup.webp",1.15],
    ["tournaments/USA-2011-concacaf.webp",0.65],
    ["tournaments/USA-2015-concacaf.webp",0.65],
    ["tournaments/JPN-1999-copa.webp",0.9],
    ["tournaments/JPN-2002-worldcup.webp",0.65],
    ["tournaments/JPN-2007-asian.webp",0.65],
    ["tournaments/JPN-2015-asian.webp",0.65],
    ["tournaments/JPN-2018-worldcup.webp",0.9],
    ["tournaments/JPN-2019-copa.webp",0.65],
    ["history/SEN/2000-away-52435.webp",0.9],
    ["history/SEN/2022-away-86862.webp",0.9],
    ["tournaments/SEN-2002-worldcup.webp",1.15],
    ["tournaments/SEN-2012-afcon.webp",1.15],
    ["tournaments/SEN-2015-afcon.webp",0.9],
    ["tournaments/SEN-2017-afcon.webp",0.9],
    ["tournaments/SEN-2019-afcon.webp",0.9],
    ["tournaments/NOR-1938-worldcup.webp",0.65],
    ["tournaments/NOR-1994-worldcup.webp",0.9],
    ["tournaments/NOR-2000-euro.webp",0.9],
    ["world/NOR-away.webp",0.65],
    ["tournaments/URU-1919-copa.webp",1.15],
    ["tournaments/URU-1929-copa.webp",1.15],
    ["tournaments/URU-1954-worldcup.webp",0.9],
    ["tournaments/URU-1962-worldcup.webp",1.15],
    ["tournaments/URU-1966-worldcup.webp",1.15],
    ["tournaments/URU-1970-worldcup.webp",1.15],
    ["tournaments/URU-1974-worldcup.webp",1.15],
    ["tournaments/URU-1983-copa.webp",0.9],
    ["tournaments/URU-1986-worldcup.webp",0.9],
    ["tournaments/URU-1990-worldcup.webp",0.65],
    ["tournaments/URU-1999-copa.webp",0.9],
    ["tournaments/URU-2001-copa.webp",0.9],
    ["tournaments/URU-2004-copa.webp",0.9],
    ["tournaments/URU-2015-copa.webp",0.9],
    ["tournaments/URU-2018-worldcup.webp",0.9],
    ["tournaments/URU-2019-copa.webp",1.15],
    ["tournaments/URU-2024-copa.webp",0.9],
    ["tournaments/DEN-1964-euro.webp",1.15],
    ["tournaments/DEN-1988-euro.webp",1.15],
    ["tournaments/DEN-1996-euro.webp",0.9],
    ["tournaments/DEN-1998-worldcup.webp",0.9],
    ["tournaments/DEN-2000-euro.webp",0.9],
    ["tournaments/DEN-2004-euro.webp",0.9],
    ["tournaments/DEN-2010-worldcup.webp",0.9],
    ["tournaments/DEN-2012-euro.webp",1.15],
    ["tournaments/DEN-2020-euro.webp",0.9],
    ["tournaments/DEN-2022-worldcup.webp",1.15],
    ["tournaments/AUT-1958-worldcup.webp",0.65],
    ["tournaments/AUT-1978-worldcup.webp",0.65],
    ["tournaments/AUT-1982-worldcup.webp",0.9],
    ["tournaments/AUT-1990-worldcup.webp",1.15],
    ["tournaments/AUT-1998-worldcup.webp",1.15],
    ["tournaments/AUT-2008-euro.webp",1.15],
    ["tournaments/AUT-2016-euro.webp",0.9],
    ["tournaments/AUT-2020-euro.webp",0.9],
    ["tournaments/AUT-2024-euro.webp",0.9],
    ["tournaments/IRN-1978-worldcup.webp",0.65],
    ["tournaments/IRN-1998-worldcup.webp",1.15],
    ["tournaments/IRN-2007-asian.webp",0.9],
    ["tournaments/IRN-2015-asian.webp",0.9],
    ["tournaments/IRN-2018-worldcup.webp",0.65],
    ["tournaments/ECU-1993-copa.webp",1.15],
    ["tournaments/ECU-1999-copa.webp",0.65],
    ["tournaments/ECU-2001-copa.webp",0.9],
    ["tournaments/ECU-2002-worldcup.webp",0.9],
    ["tournaments/ECU-2004-copa.webp",0.65],
    ["tournaments/ECU-2007-copa.webp",0.65],
    ["tournaments/ECU-2011-copa.webp",0.9],
    ["tournaments/ECU-2014-worldcup.webp",0.65],
    ["tournaments/ECU-2015-copa.webp",0.65],
    ["tournaments/ECU-2019-copa.webp",0.9],
    ["tournaments/ECU-2021-copa.webp",0.65],
    ["tournaments/ECU-2022-worldcup.webp",0.9],
    ["tournaments/CAN-1991-concacaf.webp",0.9],
    ["tournaments/CAN-2011-concacaf.webp",1.15],
    ["tournaments/CAN-2013-concacaf.webp",0.65],
    ["tournaments/CAN-2019-concacaf.webp",0.65],
    ["tournaments/CAN-2022-worldcup.webp",0.65],
    ["champions/EGY-1957.webp",0.65],
    ["tournaments/EGY-1934-worldcup.webp",0.9],
    ["tournaments/EGY-1990-worldcup.webp",0.9],
    ["tournaments/EGY-2019-afcon.webp",0.9],
    ["tournaments/EGY-2021-afcon.webp",0.9],
    ["tournaments/AUS-2002-ofc.webp",0.9],
    ["tournaments/AUS-2007-asian.webp",0.9],
    ["tournaments/AUS-2010-worldcup.webp",1.15],
    ["tournaments/AUS-2011-asian.webp",1.15],
    ["tournaments/AUS-2018-worldcup.webp",0.9],
    ["tournaments/AUS-2019-asian.webp",0.9],
    ["history/CIV/2018-home-63928.webp",0.65],
    ["tournaments/CIV-2006-worldcup.webp",1.15],
    ["tournaments/CIV-2010-worldcup.webp",0.9],
    ["tournaments/CIV-2013-afcon.webp",0.9],
    ["tournaments/CIV-2017-afcon.webp",0.9],
    ["tournaments/CIV-2019-afcon.webp",0.9],
    ["tournaments/CIV-2021-afcon.webp",0.65],
    ["ng-2018-shirt.webp",0.9],
    ["tournaments/NGA-1980-afcon.webp",0.9],
    ["tournaments/NGA-1984-afcon.webp",0.9],
    ["tournaments/NGA-1988-afcon.webp",1.15],
    ["tournaments/NGA-1990-afcon.webp",1.15],
    ["tournaments/NGA-1998-worldcup.webp",0.9],
    ["tournaments/NGA-2000-afcon.webp",0.9],
    ["tournaments/NGA-2002-worldcup.webp",0.9],
    ["tournaments/NGA-2010-worldcup.webp",0.9],
    ["tournaments/NGA-2014-worldcup.webp",0.9],
    ["tournaments/NGA-2019-afcon.webp",1.15],
    ["tournaments/NGA-2021-afcon.webp",0.9],
    ["champions/KOR-1956.webp",0.65],
    ["history/KOR/1980-away-47317.webp",0.65],
    ["kr-2002-shirt.webp",0.65],
    ["tournaments/KOR-1954-worldcup.webp",0.9],
    ["tournaments/KOR-1986-worldcup.webp",1.15],
    ["tournaments/KOR-1990-worldcup.webp",1.15],
    ["tournaments/KOR-1994-worldcup.webp",0.9],
    ["tournaments/KOR-1998-worldcup.webp",1.15],
    ["tournaments/KOR-2006-worldcup.webp",1.15],
    ["tournaments/KOR-2007-asian.webp",0.9],
    ["tournaments/KOR-2010-worldcup.webp",1.15],
    ["tournaments/KOR-2014-worldcup.webp",0.65],
    ["tournaments/KOR-2018-worldcup.webp",0.9],
    ["tournaments/PAR-1930-worldcup.webp",0.9],
    ["tournaments/PAR-1950-worldcup.webp",0.9],
    ["tournaments/PAR-1958-worldcup.webp",0.9],
    ["tournaments/PAR-1986-worldcup.webp",0.65],
    ["tournaments/PAR-1998-worldcup.webp",0.65],
    ["tournaments/PAR-1999-copa.webp",0.9],
    ["tournaments/PAR-2001-copa.webp",0.9],
    ["tournaments/PAR-2002-worldcup.webp",1.15],
    ["tournaments/PAR-2004-copa.webp",0.9],
    ["tournaments/PAR-2006-worldcup.webp",0.65],
    ["tournaments/PAR-2007-copa.webp",0.65],
    ["tournaments/PAR-2010-worldcup.webp",0.65],
    ["tournaments/PAR-2015-copa.webp",0.9],
    ["tournaments/PAR-2019-copa.webp",0.65],
    ["tournaments/PAR-2024-copa.webp",0.9],
    ["tournaments/ALG-1980-afcon.webp",0.9],
    ["tournaments/ALG-1982-worldcup.webp",0.9],
    ["tournaments/ALG-1986-worldcup.webp",0.9],
    ["tournaments/ALG-2010-worldcup.webp",0.65],
    ["tournaments/ALG-2013-afcon.webp",0.65],
    ["tournaments/ALG-2014-worldcup.webp",0.65],
    ["tournaments/ALG-2015-afcon.webp",0.65],
    ["tournaments/ALG-2017-afcon.webp",1.15],
    ["tournaments/ALG-2021-afcon.webp",0.9],
    ["history/SWE/1958-home-50247.webp",0.65],
    ["tournaments/SWE-1934-worldcup.webp",1.15],
    ["tournaments/SWE-1938-worldcup.webp",1.15],
    ["tournaments/SWE-1950-worldcup.webp",0.9],
    ["tournaments/SWE-1970-worldcup.webp",0.9],
    ["tournaments/SWE-1974-worldcup.webp",0.9],
    ["tournaments/SWE-1978-worldcup.webp",0.9],
    ["tournaments/SWE-1990-worldcup.webp",0.9],
    ["tournaments/SWE-1992-euro.webp",1.15],
    ["tournaments/SWE-1994-worldcup.webp",0.9],
    ["tournaments/SWE-2002-worldcup.webp",0.9],
    ["tournaments/SWE-2004-euro.webp",0.9],
    ["tournaments/SWE-2006-worldcup.webp",0.9],
    ["tournaments/SWE-2012-euro.webp",0.9],
    ["tournaments/SWE-2016-euro.webp",0.9],
    ["tournaments/SWE-2018-worldcup.webp",0.9],
    ["tournaments/SWE-2020-euro.webp",0.65],
    ["tournaments/RUS-1958-worldcup.webp",1.15],
    ["tournaments/RUS-1962-worldcup.webp",1.15],
    ["tournaments/RUS-1964-euro.webp",0.9],
    ["tournaments/RUS-1966-worldcup.webp",1.15],
    ["tournaments/RUS-1968-euro.webp",1.15],
    ["tournaments/RUS-1970-worldcup.webp",0.9],
    ["tournaments/RUS-1972-euro.webp",1.15],
    ["tournaments/RUS-1982-worldcup.webp",0.65],
    ["tournaments/RUS-1986-worldcup.webp",0.9],
    ["tournaments/UKR-2006-worldcup.webp",0.9],
    ["tournaments/UKR-2016-euro.webp",0.65],
    ["tournaments/HUN-1934-worldcup.webp",0.9],
    ["tournaments/HUN-1938-worldcup.webp",0.9],
    ["tournaments/HUN-1954-worldcup.webp",0.9],
    ["tournaments/HUN-1958-worldcup.webp",1.15],
    ["tournaments/HUN-1962-worldcup.webp",1.15],
    ["tournaments/HUN-1964-euro.webp",1.15],
    ["tournaments/HUN-1972-euro.webp",0.9],
    ["tournaments/HUN-1978-worldcup.webp",1.15],
    ["tournaments/HUN-1982-worldcup.webp",0.9],
    ["tournaments/HUN-1986-worldcup.webp",1.15],
    ["tournaments/HUN-2016-euro.webp",0.9],
    ["tournaments/HUN-2020-euro.webp",0.9],
    ["tournaments/HUN-2024-euro.webp",0.9],
    ["tournaments/POL-1978-worldcup.webp",0.9],
    ["tournaments/POL-1982-worldcup.webp",1.15],
    ["tournaments/POL-1986-worldcup.webp",1.15],
    ["tournaments/POL-2006-worldcup.webp",0.9],
    ["tournaments/POL-2008-euro.webp",1.15],
    ["tournaments/POL-2016-euro.webp",0.9],
    ["tournaments/POL-2018-worldcup.webp",0.9],
    ["tournaments/POL-2020-euro.webp",0.9],
    ["history/COD/1979-home-43623.webp",0.65],
    ["history/COD/2007-away-18047.webp",0.65],
    ["tournaments/COD-2013-afcon.webp",1.15],
    ["tournaments/COD-2019-afcon.webp",0.9],
    ["tournaments/GRE-1980-euro.webp",0.9],
    ["tournaments/WAL-1958-worldcup.webp",1.15],
    ["tournaments/WAL-2016-euro.webp",1.15],
    ["tournaments/WAL-2020-euro.webp",0.9],
    ["tournaments/CMR-1982-worldcup.webp",1.15],
    ["tournaments/CMR-1984-afcon.webp",0.9],
    ["tournaments/CMR-1988-afcon.webp",0.9],
    ["tournaments/CMR-1994-worldcup.webp",0.9],
    ["tournaments/CMR-1998-worldcup.webp",1.15],
    ["tournaments/CMR-2010-worldcup.webp",0.9],
    ["tournaments/CMR-2014-worldcup.webp",0.65],
    ["tournaments/CMR-2019-afcon.webp",0.65],
    ["tournaments/CMR-2021-afcon.webp",0.9],
    ["tournaments/MLI-1972-afcon.webp",1.15],
    ["tournaments/MLI-2012-afcon.webp",0.9],
    ["tournaments/MLI-2015-afcon.webp",1.15],
    ["tournaments/MLI-2017-afcon.webp",0.9],
    ["tournaments/SCO-1954-worldcup.webp",0.65],
    ["tournaments/SCO-1958-worldcup.webp",0.65],
    ["tournaments/SCO-1974-worldcup.webp",0.65],
    ["tournaments/SCO-1978-worldcup.webp",0.65],
    ["tournaments/SCO-1982-worldcup.webp",0.65],
    ["tournaments/SCO-1986-worldcup.webp",0.65],
    ["tournaments/SCO-1990-worldcup.webp",0.65],
    ["tournaments/SCO-1992-euro.webp",0.65],
    ["tournaments/SCO-1998-worldcup.webp",0.65],
    ["tournaments/SCO-2020-euro.webp",0.65],
    ["tournaments/PAN-2013-concacaf.webp",1.15],
    ["tournaments/PAN-2018-worldcup.webp",0.9],
    ["tournaments/PAN-2021-concacaf.webp",0.9],
    ["tournaments/SRB-1930-worldcup.webp",0.65],
    ["tournaments/SRB-1950-worldcup.webp",0.9],
    ["tournaments/SRB-1954-worldcup.webp",0.9],
    ["tournaments/SRB-1958-worldcup.webp",0.9],
    ["tournaments/SRB-1960-euro.webp",0.9],
    ["tournaments/SRB-1962-worldcup.webp",0.9],
    ["tournaments/SRB-1968-euro.webp",0.9],
    ["tournaments/SRB-1974-worldcup.webp",0.9],
    ["tournaments/SRB-1976-euro.webp",1.15],
    ["tournaments/SRB-1982-worldcup.webp",0.9],
    ["tournaments/SRB-1984-euro.webp",0.65],
    ["tournaments/SRB-1990-worldcup.webp",1.15],
    ["tournaments/SRB-1998-worldcup.webp",0.65],
    ["tournaments/SRB-2000-euro.webp",0.9],
    ["tournaments/SRB-2010-worldcup.webp",0.9],
    ["tournaments/SRB-2018-worldcup.webp",0.9],
    ["tournaments/SVK-2010-worldcup.webp",1.15],
    ["tournaments/SVK-2024-euro.webp",0.9],
    ["tournaments/RSA-1998-worldcup.webp",1.15],
    ["tournaments/RSA-2010-worldcup.webp",1.15],
    ["tournaments/RSA-2013-afcon.webp",0.9],
    ["tournaments/RSA-2015-afcon.webp",1.15],
    ["tournaments/RSA-2019-afcon.webp",1.15],
    ["tournaments/RSA-2023-afcon.webp",0.65],
    ["tournaments/SVN-2000-euro.webp",0.65],
    ["tournaments/SVN-2010-worldcup.webp",0.9],
    ["tournaments/VEN-1999-copa.webp",0.9],
    ["tournaments/VEN-2001-copa.webp",0.65],
    ["tournaments/VEN-2007-copa.webp",0.65],
    ["tournaments/VEN-2011-copa.webp",0.9],
    ["tournaments/VEN-2019-copa.webp",0.9],
    ["tournaments/VEN-2021-copa.webp",1.15],
    ["world/VEN-away.webp",0.65],
    ["history/CHI/1962-home-21131.webp",0.65],
    ["history/CHI/2003-home-5302.webp",0.65],
    ["history/CHI/2015-home-50397.webp",1.15],
    ["tournaments/CHI-1930-worldcup.webp",0.9],
    ["tournaments/CHI-1950-worldcup.webp",1.15],
    ["tournaments/CHI-1966-worldcup.webp",1.15],
    ["tournaments/CHI-1974-worldcup.webp",1.15],
    ["tournaments/CHI-1982-worldcup.webp",0.9],
    ["tournaments/CHI-1987-copa.webp",1.15],
    ["tournaments/CHI-1998-worldcup.webp",1.15],
    ["tournaments/CHI-2001-copa.webp",0.9],
    ["tournaments/CHI-2004-copa.webp",1.15],
    ["tournaments/CHI-2007-copa.webp",0.9],
    ["tournaments/CHI-2010-worldcup.webp",1.15],
    ["tournaments/CHI-2011-copa.webp",1.15],
    ["tournaments/CHI-2014-worldcup.webp",1.15],
    ["tournaments/CHI-2019-copa.webp",1.15],
    ["tournaments/CHI-2021-copa.webp",1.15],
    ["history/PER/2025-away-96487.webp",0.65],
    ["history/PER/2025-home-96488.webp",0.65],
    ["tournaments/PER-1930-worldcup.webp",1.15],
    ["tournaments/PER-1978-worldcup.webp",0.9],
    ["tournaments/PER-1982-worldcup.webp",0.9],
    ["tournaments/PER-1993-copa.webp",0.9],
    ["tournaments/PER-1999-copa.webp",0.9],
    ["tournaments/PER-2001-copa.webp",0.65],
    ["tournaments/PER-2007-copa.webp",0.9],
    ["tournaments/PER-2011-copa.webp",0.9],
    ["tournaments/PER-2015-copa.webp",0.9],
    ["tournaments/PER-2018-worldcup.webp",0.9],
    ["tournaments/PER-2019-copa.webp",0.9],
    ["tournaments/PER-2021-copa.webp",0.9],
    ["champions/CZE-1976.webp",0.65],
    ["tournaments/CZE-1934-worldcup.webp",0.9],
    ["tournaments/CZE-1938-worldcup.webp",0.9],
    ["tournaments/CZE-1954-worldcup.webp",1.15],
    ["tournaments/CZE-1958-worldcup.webp",1.15],
    ["tournaments/CZE-1960-euro.webp",1.15],
    ["tournaments/CZE-1962-worldcup.webp",1.15],
    ["tournaments/CZE-1970-worldcup.webp",1.15],
    ["tournaments/CZE-1980-euro.webp",0.9],
    ["tournaments/CZE-1982-worldcup.webp",1.15],
    ["tournaments/CZE-1990-worldcup.webp",0.9],
    ["tournaments/CZE-1996-euro.webp",1.15],
    ["tournaments/CZE-2004-euro.webp",0.9],
    ["tournaments/CZE-2008-euro.webp",0.9],
    ["tournaments/CZE-2012-euro.webp",1.15],
    ["tournaments/KSA-2000-asian.webp",0.65],
    ["tournaments/KSA-2002-worldcup.webp",0.9],
    ["tournaments/KSA-2006-worldcup.webp",0.65],
    ["tournaments/KSA-2007-asian.webp",0.65],
    ["tournaments/KSA-2011-asian.webp",0.65],
    ["tournaments/KSA-2015-asian.webp",1.15],
    ["tournaments/KSA-2019-asian.webp",0.9],
    ["history/CRC/2014-home-40451.webp",0.9],
    ["tournaments/CRC-1990-worldcup.webp",0.65],
    ["tournaments/CRC-2001-copa.webp",1.15],
    ["tournaments/CRC-2006-worldcup.webp",1.15],
    ["tournaments/CRC-2011-copa.webp",1.15],
    ["tournaments/CRC-2013-concacaf.webp",1.15],
    ["tournaments/CRC-2015-concacaf.webp",0.65],
    ["tournaments/CRC-2018-worldcup.webp",0.9],
    ["tournaments/CRC-2021-concacaf.webp",0.65],
    ["history/IRL/2022-home-umbro.webp",0.65],
    ["tournaments/IRL-1988-euro.webp",1.15],
    ["tournaments/IRL-1990-worldcup.webp",1.15],
    ["tournaments/IRL-1994-worldcup.webp",1.15],
    ["tournaments/IRL-2002-worldcup.webp",1.15],
    ["tournaments/IRL-2012-euro.webp",1.15],
    ["tournaments/BIH-2014-worldcup.webp",0.9],
    ["tournaments/ROU-1934-worldcup.webp",0.9],
    ["tournaments/ROU-1938-worldcup.webp",0.9],
    ["tournaments/ROU-1970-worldcup.webp",0.9],
    ["tournaments/ROU-1984-euro.webp",0.9],
    ["tournaments/ROU-1990-worldcup.webp",1.15],
    ["tournaments/ROU-1996-euro.webp",1.15],
    ["tournaments/ROU-1998-worldcup.webp",0.9],
    ["tournaments/ROU-2008-euro.webp",0.9],
    ["tournaments/ROU-2016-euro.webp",0.9],
    ["tournaments/ROU-2024-euro.webp",0.65],
    ["history/BFA/2003-away-71817.webp",0.65],
    ["tournaments/BFA-2013-afcon.webp",0.9],
    ["tournaments/BFA-2015-afcon.webp",1.15],
    ["tournaments/BFA-2017-afcon.webp",0.65],
    ["tournaments/BFA-2023-afcon.webp",0.9],
    ["history/UZB/2025-home-96737.webp",0.65],
    ["tournaments/UZB-2007-asian.webp",0.65],
    ["tournaments/UZB-2011-asian.webp",0.9],
    ["tournaments/UZB-2015-asian.webp",0.65],
    ["tournaments/UZB-2019-asian.webp",0.9],
    ["tournaments/QAT-2007-asian.webp",0.9],
    ["tournaments/QAT-2011-asian.webp",0.9],
    ["tournaments/QAT-2015-asian.webp",0.9],
    ["tournaments/QAT-2021-concacaf.webp",0.9],
    ["history/IRQ/1998-home-34317.webp",0.65],
    ["tournaments/IRQ-1986-worldcup.webp",0.9],
    ["tournaments/IRQ-2015-asian.webp",0.65],
    ["tournaments/IRQ-2019-asian.webp",0.65],
    ["tournaments/NIR-1986-worldcup.webp",1.15],
    ["tournaments/TUN-1978-worldcup.webp",0.9],
    ["tournaments/TUN-1998-worldcup.webp",0.9],
    ["tournaments/TUN-2002-worldcup.webp",0.9],
    ["tournaments/TUN-2006-worldcup.webp",0.65],
    ["tournaments/TUN-2012-afcon.webp",0.9],
    ["tournaments/TUN-2015-afcon.webp",0.9],
    ["tournaments/TUN-2017-afcon.webp",0.9],
    ["tournaments/TUN-2018-worldcup.webp",0.65],
    ["tournaments/TUN-2019-afcon.webp",0.9],
    ["tournaments/TUN-2021-afcon.webp",0.65],
    ["tournaments/TUN-2022-worldcup.webp",0.65],
    ["history/ALB/1998-home-65853.webp",0.65],
    ["tournaments/ALB-2016-euro.webp",1.15],
    ["tournaments/ALB-2024-euro.webp",1.15],
    ["tournaments/UAE-2007-asian.webp",1.15],
    ["tournaments/UAE-2011-asian.webp",0.9],
    ["tournaments/UAE-2015-asian.webp",0.65],
    ["tournaments/UAE-2019-asian.webp",0.65],
    ["tournaments/JAM-1991-concacaf.webp",1.15],
    ["tournaments/JAM-1993-concacaf.webp",1.15],
    ["tournaments/JAM-2011-concacaf.webp",0.9],
    ["tournaments/JAM-2017-concacaf.webp",0.9],
    ["tournaments/JAM-2021-concacaf.webp",0.9],
    ["tournaments/HON-1991-concacaf.webp",0.65],
    ["tournaments/HON-2011-concacaf.webp",0.65],
    ["tournaments/HON-2014-worldcup.webp",0.9],
    ["tournaments/HON-2019-concacaf.webp",0.9],
    ["tournaments/GHA-1978-afcon.webp",0.9],
    ["tournaments/GHA-1982-afcon.webp",0.9],
    ["tournaments/GHA-2010-worldcup.webp",0.9],
    ["tournaments/GHA-2013-afcon.webp",0.9],
    ["tournaments/GHA-2014-worldcup.webp",0.9],
    ["tournaments/GHA-2017-afcon.webp",0.9],
    ["tournaments/GHA-2019-afcon.webp",0.9],
    ["tournaments/GHA-2021-afcon.webp",0.65],
    ["tournaments/ISL-2016-euro.webp",0.65],
    ["tournaments/ISL-2018-worldcup.webp",0.65],
    ["tournaments/CPV-2013-afcon.webp",1.15],
    ["tournaments/CPV-2015-afcon.webp",0.9],
    ["tournaments/CPV-2021-afcon.webp",0.9],
    ["tournaments/JOR-2011-asian.webp",0.65],
    ["tournaments/MKD-2020-euro.webp",0.9],
    ["history/GEO/2016-home-51876.webp",0.65],
    ["tournaments/FIN-2020-euro.webp",0.65],
    ["history/KOS/2007-home-25222.webp",0.65],
    ["tournaments/BOL-1930-worldcup.webp",0.9],
    ["tournaments/BOL-1950-worldcup.webp",1.15],
    ["tournaments/BOL-1997-copa.webp",0.9],
    ["tournaments/BOL-1999-copa.webp",1.15],
    ["tournaments/BOL-2001-copa.webp",0.9],
    ["tournaments/BOL-2004-copa.webp",0.65],
    ["tournaments/BOL-2007-copa.webp",1.15],
    ["tournaments/BOL-2011-copa.webp",0.9],
    ["tournaments/BOL-2015-copa.webp",0.9],
    ["tournaments/BOL-2019-copa.webp",0.65],
    ["tournaments/BOL-2021-copa.webp",0.9],
    ["tournaments/BOL-2024-copa.webp",0.9],
    ["tournaments/GUI-2012-afcon.webp",1.15],
    ["tournaments/GUI-2015-afcon.webp",1.15],
    ["tournaments/GUI-2021-afcon.webp",0.9],
    ["world/GUI-away.webp",0.65],
    ["history/CUW/2025-away-96729.webp",0.65],
    ["tournaments/OMA-2015-asian.webp",0.9],
    ["tournaments/ANG-2013-afcon.webp",1.15],
    ["tournaments/ANG-2019-afcon.webp",0.9],
    ["tournaments/ANG-2023-afcon.webp",1.15],
    ["tournaments/NZL-1982-worldcup.webp",0.65],
    ["tournaments/NZL-1998-ofc.webp",0.9],
    ["tournaments/NZL-2002-ofc.webp",0.9],
    ["tournaments/NZL-2010-worldcup.webp",0.9],
    ["history/HAI/2000-home-53837.webp",0.9],
    ["tournaments/HAI-1974-worldcup.webp",0.9],
    ["tournaments/HAI-2015-concacaf.webp",0.9],
    ["tournaments/HAI-2019-concacaf.webp",0.65],
    ["tournaments/HAI-2023-concacaf.webp",1.15],
    ["history/GAB/2012-home-79687.webp",0.65],
    ["tournaments/GAB-2015-afcon.webp",0.9],
    ["tournaments/GAB-2021-afcon.webp",0.9],
    ["history/SYR/2015-home-74129.webp",0.65],
    ["tournaments/SYR-2011-asian.webp",0.9],
    ["tournaments/SYR-2019-asian.webp",0.9],
    ["tournaments/UGA-1978-afcon.webp",0.9],
    ["tournaments/UGA-2019-afcon.webp",1.15],
    ["champions/THA-2000.webp",0.65],
    ["history/THA/2004-home-41807.webp",0.65],
    ["tournaments/THA-2007-asian.webp",0.9],
    ["tournaments/THA-2008-asean.webp",0.9],
    ["tournaments/THA-2019-asian.webp",0.65],
    ["tournaments/ZAM-1974-afcon.webp",0.65],
    ["tournaments/ZAM-1994-afcon.webp",0.9],
    ["tournaments/ZAM-2015-afcon.webp",1.15],
    ["tournaments/ZAM-2023-afcon.webp",0.9],
    ["history/PLE/2014-home-44377.webp",0.65],
    ["history/PLE/2017-home-72257.webp",0.65],
    ["tournaments/PLE-2015-asian.webp",0.9],
    ["tournaments/PLE-2019-asian.webp",0.65],
    ["tournaments/PLE-2023-asian.webp",0.65],
    ["history/BUL/2019-away-93915.webp",0.65],
    ["tournaments/BUL-1962-worldcup.webp",0.9],
    ["tournaments/BUL-1974-worldcup.webp",1.15],
    ["tournaments/BUL-1986-worldcup.webp",1.15],
    ["tournaments/BUL-1994-worldcup.webp",1.15],
    ["tournaments/BUL-1996-euro.webp",1.15],
    ["tournaments/BUL-2004-euro.webp",1.15],
    ["tournaments/CHN-1984-asian.webp",0.9],
    ["tournaments/CHN-2002-worldcup.webp",0.9],
    ["tournaments/CHN-2007-asian.webp",0.9],
    ["tournaments/CHN-2011-asian.webp",1.15],
    ["tournaments/CHN-2019-asian.webp",0.65],
    ["tournaments/BHR-2007-asian.webp",0.65],
    ["tournaments/BHR-2011-asian.webp",0.9],
    ["tournaments/BHR-2015-asian.webp",0.9],
    ["world/BHR-away.webp",0.9],
    ["tournaments/GUA-2011-concacaf.webp",1.15],
    ["history/MOZ/2006-home-91323.webp",1.15],
    ["history/MOZ/2009-home-52677.webp",0.9],
    ["history/MOZ/2014-home-59612.webp",0.9],
    ["history/TJK/2005-home-37778.webp",0.65],
    ["tournaments/SLV-1970-worldcup.webp",0.9],
    ["tournaments/SLV-2013-concacaf.webp",0.9],
    ["history/KGZ/2014-away-77106.webp",0.65],
    ["history/KGZ/2014-home-47450.webp",0.65],
    ["history/COM/2006-home-23951.webp",0.65],
    ["tournaments/GAM-2021-afcon.webp",1.15],
    ["history/EQG/2012-home-28954.webp",0.65],
  ]);

  function sharpenDetail(data,w,h,amount) {
    const light = new Float32Array(w*h);
    for(let i=0;i<light.length;i++){
      const p=i*4;
      light[i]=data[p]*.299+data[p+1]*.587+data[p+2]*.114;
    }
    // Local luminance contrast only. Skip transparency and suppress ringing.
    for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
      const i=y*w+x,p=i*4;
      if(data[p+3]!==255)continue;
      let sum=0,lo=255,hi=0,opaque=true;
      for(let dy=-2;dy<=2;dy++){
        const j=i+dy*w;
        for(let k=j-2;k<=j+2;k++){
          if(data[k*4+3]!==255){opaque=false;break}
          const v=light[k];
          sum+=v;
          if(v<lo)lo=v;
          if(v>hi)hi=v;
        }
        if(!opaque)break;
      }
      if(!opaque||hi-lo<10)continue;
      const l=light[i],detail=l-sum/25;
      const delta=Math.max(lo-l,-22,Math.min(hi-l,22,amount*detail));
      for(let j=p;j<p+3;j++)data[j]+=delta;
    }
  }

  const kitZoomDetail = img => {
    if(!img.naturalWidth)return null;
    const src=new URL(img.currentSrc||img.src,document.baseURI);
    if(src.origin!==location.origin)return null;
    const relKitPath = src.pathname.includes('/assets/kits/national/')
      ? src.pathname.split('/assets/kits/national/').pop()
      : src.pathname.includes('/assets/kits/')
        ? src.pathname.split('/assets/kits/').pop()
        : src.pathname.split('/assets/cutouts/').pop();
    const amount = kitZoomStrengths.get(relKitPath);
    if (!amount) return null;
    try{
      const layer=document.createElement('canvas');
      const w=layer.width=img.naturalWidth,h=layer.height=img.naturalHeight;
      const ctx=layer.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(img,0,0);
      const pixels=ctx.getImageData(0,0,w,h);
      sharpenDetail(pixels.data,w,h,amount);
      ctx.putImageData(pixels,0,0);
      layer.setAttribute('aria-hidden','true');
      layer.style.cssText='position:absolute;pointer-events:none;max-width:none;max-height:none;transform-origin:0 0';
      img.after(layer);
      return layer;
    }catch{return null}
  };

  function bindModalHoverZoom() {
    const stage = document.getElementById('modalZoomStage');
    const img = document.getElementById('modalZoomImg');
    const lens = document.getElementById('modalZoomLens');
    const badge = document.getElementById('modalZoomBadge');
    if (!stage || !img) return;

    let scale = 2.6;
    let detail;
    function showDetail(rx,ry){
      if(detail===undefined&&img.naturalWidth)detail=kitZoomDetail(img)||null;
      if(!detail)return false;
      const padding=parseFloat(getComputedStyle(img).paddingTop)||0;
      const ratio=Math.min((img.clientWidth-2*padding)/detail.width,(img.clientHeight-2*padding)/detail.height);
      const width=detail.width*ratio*scale,height=detail.height*ratio*scale;
      detail.style.width=width+'px';
      detail.style.height=height+'px';
      detail.style.left=(img.offsetLeft+img.offsetWidth*(scale/2+rx*(1-scale))-width/2)+'px';
      detail.style.top=(img.offsetTop+img.offsetHeight*(scale/2+ry*(1-scale))-height/2)+'px';
      detail.hidden=false;
      img.style.opacity='0';
      return true;
    }

    const applyAt = (clientX, clientY) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ry = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      if(!showDetail(rx,ry)){
        img.style.transformOrigin = `${(rx * 100).toFixed(2)}% ${(ry * 100).toFixed(2)}%`;
        img.style.transform = `scale(${scale.toFixed(2)})`;
      }
      stage.classList.add('is-zooming');
      if (lens) {
        lens.style.left = `${(rx * rect.width).toFixed(1)}px`;
        lens.style.top = `${(ry * rect.height).toFixed(1)}px`;
      }
      if (badge) badge.textContent = `🔍 Đang phóng to ${scale.toFixed(1)}× · Cuộn chuột để chỉnh`;
    };

    const resetZoom = () => {
      if(detail){detail.hidden=true;img.style.opacity='';}
      stage.classList.remove('is-zooming');
      img.style.transform = 'scale(1)';
      img.style.transformOrigin = '50% 50%';
      if (badge) badge.textContent = `🔍 Di chuột lên áo để soi chi tiết (${scale.toFixed(1)}×)`;
    };

    stage.addEventListener('mousemove', (e) => applyAt(e.clientX, e.clientY));
    stage.addEventListener('mouseleave', resetZoom);
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      scale = Math.max(1.6, Math.min(4.8, scale + (e.deltaY < 0 ? 0.35 : -0.35)));
      applyAt(e.clientX, e.clientY);
    }, { passive: false });
    stage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) applyAt(e.touches[0].clientX, e.touches[0].clientY);
      else resetZoom();
    }, { passive: true });
    stage.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length === 1) applyAt(e.touches[0].clientX, e.touches[0].clientY);
      else resetZoom();
    }, { passive: true });
    stage.addEventListener('touchend', resetZoom, { passive: true });
    stage.addEventListener('touchcancel', resetZoom, { passive: true });
  }

  // Khắc phục lỗi iOS Safari bị lệch/vỡ khung modal sau khi pinch-zoom lên rồi zoom về 1x
  if (window.visualViewport && !window.__fhVvZoomFixBound) {
    window.__fhVvZoomFixBound = true;
    let vvTimer = null;
    const syncAfterPinch = () => {
      clearTimeout(vvTimer);
      vvTimer = setTimeout(() => {
        if (!window.visualViewport || window.visualViewport.scale > 1.02) return;
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((bd) => {
          bd.scrollLeft = 0;
          const panel = bd.querySelector('.modal-panel');
          if (panel) panel.scrollLeft = 0;
        });
      }, 120);
    };
    window.visualViewport.addEventListener('resize', syncAfterPinch);
    window.visualViewport.addEventListener('scroll', syncAfterPinch);
  }

  function renderModalContent() {
    const kit = getKitById(state.modalKitId);
    const country = findGalleryEntity(kit?.countryId);
    if (!kit || !country) return;

    els.modalKitStage.innerHTML = renderModalStageBox(kit);
    bindModalHoverZoom();

    if (els.photoStudioTitle) {
      els.photoStudioTitle.textContent = country.isClub
        ? '📷 Đề xuất ảnh thực tế · Bộ Sưu Tập CLB'
        : '📷 Đề xuất ảnh thực tế · Bộ Sưu Tập ĐTQG';
    }
    if (els.photoPendingBanner) {
      const pend = state.pendingPhotoRequests[kit.id];
      if (pend) {
        els.photoPendingBanner.textContent = 'Bạn đang có 1 ảnh đề xuất chờ Admin xét duyệt áp dụng toàn server cho mẫu áo này.';
        els.photoPendingBanner.classList.remove('hidden');
      } else {
        els.photoPendingBanner.textContent = '';
        els.photoPendingBanner.classList.add('hidden');
      }
    }

    const shirtSwatches = [];
    if (kit.primary) {
      shirtSwatches.push(`<span class="swatch"><i class="swatch-dot" style="background:${kit.primary}"></i>Chính ${kit.primary}</span>`);
    }
    if (kit.secondary && String(kit.secondary).toUpperCase() !== String(kit.primary || '').toUpperCase()) {
      shirtSwatches.push(`<span class="swatch"><i class="swatch-dot" style="background:${kit.secondary}"></i>Phối ${kit.secondary}</span>`);
    }
    els.modalSwatches.innerHTML = shirtSwatches.join('');

    const fedParts = String(country.federationName || '').split(' • ');
    const fedPrimary = fedParts[0] || '';
    const fedSecondary = fedParts.slice(1).join(' • ');
    els.modalFedBanner.innerHTML = `
      <img loading="lazy" src="${country.federationCrest}" alt="${country.federationCode}" />
      <div class="modal-fed-text">
        <strong>${fedPrimary}</strong>
        ${fedSecondary ? `<div class="modal-fed-intl" style="font-size:0.86rem;color:var(--gold);opacity:0.88;font-weight:600;line-height:1.35;margin-top:2px;">${fedSecondary}</div>` : ''}
        <span>${country.isClub ? `CLB ${country.name} (${country.leagueBadge || country.fifaCode})` : `Đội tuyển ${country.name}${country.historicalAlias ? ` (${country.historicalAlias})` : ''}`}${country.nickname ? ` • Biệt danh: ${country.nickname}` : ''}</span>
      </div>
    `;

    els.modalTitle.textContent = `${kitEraLabel(kit)} — ${kit.title}`;

    els.modalTags.innerHTML = `
      <span class="modal-tag">${kit.tournament}</span>
      <span class="modal-tag">Hãng: ${kit.brandName}</span>
      <span class="modal-tag">${kitTypeLabel(kit)}</span>
    `;

    function showKitStory(item) {
      els.modalStory.textContent = item.story || '';

    }
    showKitStory(kit);

    els.modalSpecs.innerHTML = `
      <div class="spec-box">
        <span>Nhà sản xuất trang phục</span>
        <strong>${kit.brandName}</strong>
      </div>
      <div class="spec-box">
        <span>Giải đấu gắn liền</span>
        <strong>${kit.tournament}</strong>
      </div>
      <div class="spec-box">
        <span>Thiết kế cổ &amp; Họa tiết thực tế</span>
        <strong>${kit.collarLabel}</strong>
      </div>
      <div class="spec-box">
        <span>Chất liệu &amp; Công nghệ</span>
        <strong>${kit.material}</strong>
      </div>
    `;
    if (kit._compact && window.FHDatabase?.ensureKitFull) {
      window.FHDatabase.ensureKitFull(kit).then((hydrated) => {
        if (state.modalKitId !== kit.id || !hydrated) return;
        showKitStory(hydrated);
        els.modalSpecs.innerHTML = `
          <div class="spec-box"><span>Nhà sản xuất trang phục</span><strong>${hydrated.brandName}</strong></div>
          <div class="spec-box"><span>Giải đấu gắn liền</span><strong>${hydrated.tournament}</strong></div>
          <div class="spec-box"><span>Thiết kế cổ &amp; Họa tiết thực tế</span><strong>${hydrated.collarLabel}</strong></div>
          <div class="spec-box"><span>Chất liệu &amp; Công nghệ</span><strong>${hydrated.material}</strong></div>
        `;
      });
    }

    // Liên kết chéo dữ liệu (Icon, Quả bóng Vàng, Giải đấu cùng năm) + Đánh giá sao & Tủ áo cá nhân
    const crossEl = document.getElementById('modalCrossExtras');
    if (crossEl && typeof window.renderKitModalExtras === 'function') {
      window.renderKitModalExtras(crossEl, kit, country);
    }

    const evoHeading = document.querySelector('#kitModal .modal-evolution-strip h4');
    if (evoHeading) {
      evoHeading.textContent = country.isClub
        ? 'Các mẫu áo lịch sử khác của câu lạc bộ này'
        : 'Các mẫu áo lịch sử khác của đội tuyển này';
    }
    const siblings = modalSequence && state.activeView === 'timeline'
      ? modalSequence.filter(k => k.countryId === kit.countryId)
      : modalSequence || country.kits;
    els.modalSiblingKits.innerHTML = siblings
      .map(
        (sib) => `
          <button class="mini-kit-btn ${sib.id === kit.id ? 'current' : ''}" data-sib-id="${sib.id}">
            <strong>${kitEraLabel(sib)}</strong> • ${sib.type}
          </button>
        `
      )
      .join('');

    const sequence = modalSequence || country.kits;
    const sibIdx = sequence.findIndex((s) => s.id === kit.id);
    const totalSibs = sequence.length;

    if (els.modalPrevKitBtn) els.modalPrevKitBtn.disabled = totalSibs <= 1;
    if (els.modalNextKitBtn) els.modalNextKitBtn.disabled = totalSibs <= 1;
    if (els.modalEraPager) {
      els.modalEraPager.innerHTML = totalSibs > 1
        ? `<span>Mốc <strong>${sibIdx + 1} / ${totalSibs}</strong> — ${country.name} (${kitEraLabel(kit)} • ${kitTypeLabel(kit)})</span><small>Dùng ◀ ▶ hoặc phím ← → để chuyển nhanh</small>`
        : `<span>${country.name} (${kitEraLabel(kit)} • ${kitTypeLabel(kit)})</span>`;
    }
    const activeSibBtn = els.modalSiblingKits.querySelector('.mini-kit-btn.current');
    if (!modalSequence && activeSibBtn && activeSibBtn.scrollIntoView) {
      activeSibBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function stepModalKit(delta) {
    const kit = getKitById(state.modalKitId);
    if (!kit) return;
    const country = findGalleryEntity(kit.countryId);
    const sequence = modalSequence || country?.kits;
    if (!sequence || sequence.length <= 1) return;
    const idx = sequence.findIndex(k => k.id === kit.id);
    const nextIdx = (idx + delta + sequence.length) % sequence.length;
    if (modalSequence) {
      openKitModal(sequence[nextIdx].id, state.modalTab);
      return;
    }
    state.modalKitId = sequence[nextIdx].id;
    state.modalBack = false;
    renderModalContent();
  }

  function closeKitModal() {
    els.kitModal.classList.add('hidden');
    const dnModal = document.getElementById('defunctNationsModal');
    if (!dnModal || dnModal.classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }

  // --------------------------------------------------------------------------
  // GẮN SỰ KIỆN TƯƠNG TÁC
  // --------------------------------------------------------------------------
  function bindEvents() {
    const tabs = document.querySelector('.nav-tabs');
    function positionMenus(){
      if(tabs && matchMedia('(max-width:860px)').matches)
        tabs.style.setProperty('--menu-top', Math.ceil(tabs.getBoundingClientRect().bottom + 4)+'px');
    }
    tabs?.addEventListener('click', positionMenus, true);
    const menus = [...document.querySelectorAll('.nav-tabs .fh-drop')];
    let closeTimer;
    function syncMobilePortal(menu) {
      const panel = menu._panel;
      if (!panel) return;
      const isMobile = matchMedia('(max-width: 860px)').matches;
      if (menu.open && isMobile) {
        const top = tabs ? Math.ceil(tabs.getBoundingClientRect().bottom + 6) : 96;
        panel.classList.add('mobile-nav-portal');
        panel.style.top = top + 'px';
        panel.style.display = 'flex';
        if (panel.parentNode !== document.body) document.body.appendChild(panel);
        const sumRect = menu.querySelector('summary')?.getBoundingClientRect();
        const pw = panel.offsetWidth || 230;
        const rawLeft = sumRect ? Math.round(sumRect.left) : 12;
        const clampedLeft = Math.max(12, Math.min(rawLeft, window.innerWidth - pw - 12));
        panel.style.left = clampedLeft + 'px';
      } else {
        panel.classList.remove('mobile-nav-portal');
        panel.style.top = '';
        panel.style.left = '';
        panel.style.display = '';
        panel.style.transform = '';
        if (panel.parentNode !== menu) menu.appendChild(panel);
        if (menu.open) {
          const rect = panel.getBoundingClientRect();
          const pad = 12;
          let shiftX = 0;
          if (rect.left < pad) shiftX = Math.ceil(pad - rect.left);
          else if (rect.right > window.innerWidth - pad) shiftX = Math.floor(window.innerWidth - pad - rect.right);
          if (shiftX !== 0) panel.style.transform = `translateX(${shiftX}px)`;
        }
      }
    }
    for (const menu of menus) {
      menu._panel = menu.querySelector('.nav-drop-menu');
      const trigger=menu.querySelector('summary');
      let preview=false;
      menu.addEventListener('toggle', () => {
        if (menu.open) {
          for (const other of menus) if (other !== menu && other.open) other.open = false;
        }
        syncMobilePortal(menu);
      });
      menu.addEventListener('pointerenter', e=>{
        if(e.pointerType!=='mouse') return;
        clearTimeout(closeTimer);
        positionMenus();
        for(const other of menus) if(other!==menu)other.open=false;
        if(!menu.open){preview=true;menu.open=true}
      });
      trigger.addEventListener('click',e=>{
        if(preview && menu.open && e.detail) e.preventDefault();
        preview=false;
      });
      menu.addEventListener('pointerleave', e=>{
        if(e.pointerType!=='mouse')return;
        closeTimer=setTimeout(()=>{menu.open=false;preview=false},180);
      });
      menu.addEventListener('focusout',e=>{
        if(e.relatedTarget && !menu.contains(e.relatedTarget) && !menu._panel?.contains(e.relatedTarget))menu.open=false;
      });
    }
    document.addEventListener('keydown', e=>{
      if(e.key==='Escape')for(const menu of menus)if(menu.open){
        if(menu.contains(document.activeElement))menu.querySelector('summary').focus();
        menu.open=false;
      }
    });
    window.addEventListener('resize', () => {
      positionMenus();
      for (const menu of menus) if (menu.open) syncMobilePortal(menu);
    });
    document.addEventListener('click', (e) => {
      if (e.target.closest('.nav-btn[data-view], .hero-jump[data-jump], [data-award-tab], .mob-tab-btn')) {
        closeAllModals();
      }
      document.querySelectorAll('.fh-drop[open]').forEach(d=>{
        const inMenu = d.contains(e.target) || d._panel?.contains(e.target);
        if(!inMenu||e.target.closest('button'))d.open=false;
      });
    });
    // Đảm bảo mọi khung cửa sổ (.modal-backdrop) đều có nút "✕ Đóng" nổi rõ trên mobile
    const attachClosePill = (backdrop) => {
      if (!backdrop || backdrop.querySelector(':scope > .mob-modal-close-pill')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mob-modal-close-pill';
      btn.setAttribute('aria-label', 'Đóng cửa sổ');
      btn.textContent = '✕ Đóng';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const existingClose = backdrop.querySelector('.modal-close, .close-btn, [data-close-modal], #closeModalBtn, #fifaModalClose, #tmModalClose, #lgModalClose, #mgrModalClose, #chLbClose');
        if (existingClose) existingClose.click();
        else {
          backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          backdrop.classList.add('hidden');
        }
      });
      backdrop.appendChild(btn);
    };
    document.querySelectorAll('.modal-backdrop').forEach(attachClosePill);
    // Đảm bảo mọi cửa sổ <dialog> trong Mini-Game (chi tiết đội, cầu thủ, trận đấu, thẻ...) luôn có nút "✕ Đóng" nổi rõ
    const attachDialogClose = (dlg) => {
      if (!dlg || dlg.tagName !== 'DIALOG' || dlg.id === 'playerHub') return;
      if (dlg.querySelector(':scope > .fh-dialog-close-btn')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fh-dialog-close-btn';
      btn.setAttribute('aria-label', 'Đóng cửa sổ');
      btn.textContent = '✕ Đóng';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        try { dlg.close(); } catch { dlg.removeAttribute('open'); }
      });
      dlg.prepend(btn);
    };
    document.querySelectorAll('dialog').forEach(attachDialogClose);
    new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === 'attributes' && m.target?.tagName === 'DIALOG' && m.target.open) {
          attachDialogClose(m.target);
          continue;
        }
        if (m.target?.tagName === 'DIALOG') attachDialogClose(m.target);
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          if (n.classList?.contains('modal-backdrop')) attachClosePill(n);
          if (n.tagName === 'DIALOG') attachDialogClose(n);
          n.querySelectorAll?.('.modal-backdrop').forEach(attachClosePill);
          n.querySelectorAll?.('dialog').forEach(attachDialogClose);
        }
      }
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
    els.navBtns.forEach((btn) => {
      if (btn.dataset.view) btn.addEventListener('click', () => {
        if (btn.dataset.map) window.showFootballMap(btn.dataset.map === 'clubs');
        if (btn.dataset.collection) {
          setCollectionMode(btn.dataset.collection, false);
          renderNationRibbon();
          renderGallery();
        }
        if (btn.dataset.tlMode) {
          setTimelineMode(btn.dataset.tlMode, false);
          renderTimeline();
        }
        if (btn.dataset.mvNav) {
          routerSubParams = { tab: btn.dataset.mvNav };
          window.__setMarketValueTab?.(btn.dataset.mvNav);
        }
        switchView(btn.dataset.view);
      });
    });

    if (els.brandLink) {
      els.brandLink.addEventListener('click', (e) => {
        e.preventDefault();
        setCollectionMode('nations', false);
        resetAllFilters();
        routerSubParams = {};
        switchView('gallery');
        syncRouteUrl(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.querySelectorAll('.hero-jump').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.jump;
        if (target === 'gallery') {
          setCollectionMode('nations', true);
          renderNationRibbon();
          renderGallery();
          switchView('gallery', true);
          const dock = document.querySelector('#view-gallery .controls-bar');
          if (dock) dock.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (target) {
          switchView(target);
        }
      });
    });

    if (els.resetFiltersBtn) {
      els.resetFiltersBtn.addEventListener('click', resetAllFilters);
    }

    // Hero
    if (els.heroFlipBtn) {
      els.heroFlipBtn.addEventListener('click', () => {
        state.heroBack = !state.heroBack;
        renderHeroShowcase();
      });
    }

    els.heroInspectBtn.addEventListener('click', () => {
      const kit = state.featuredKits[state.heroIndex];
      if (kit) openKitModal(kit.id, 'both');
    });

    els.heroNextBtn.addEventListener('click', () => {
      state.heroIndex = (state.heroIndex + 1) % state.featuredKits.length;
      state.heroBack = false;
      renderHeroShowcase();
    });

    els.heroKitCard.addEventListener('mousemove', (e) => {
      const rect = els.heroKitCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      els.heroKitCard.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });

    els.heroKitCard.addEventListener('mouseleave', () => {
      els.heroKitCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });

    // Tìm kiếm & Bộ lọc
    els.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      state.page = 1;
      els.clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
      renderGallery();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.page = 1;
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('hidden');
      renderGallery();
    });

    els.continentFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.confed = btn.dataset.confed;
      state.selectedCountry = 'ALL';
      state.page = 1;
      els.continentFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
      renderNationRibbon();
      renderGallery();
    });

    if (els.vnLeagueFilters) {
      els.vnLeagueFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('.chip');
        if (!btn) return;
        state.vnLeague = btn.dataset.vnLeague || 'ALL';
        state.selectedCountry = 'ALL';
        state.page = 1;
        els.vnLeagueFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
        renderNationRibbon();
        renderGallery();
      });
    }

    els.eraFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.era-pill');
      if (!btn) return;
      state.era = btn.dataset.era;
      state.page = 1;
      els.eraFilters.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p === btn));
      renderGallery();
    });

    if (els.visualModeSeg) {
      els.visualModeSeg.addEventListener('click', (e) => {
        const btn = e.target.closest('.seg-btn');
        if (!btn) return;
        state.visualMode = btn.dataset.vmode;
        els.visualModeSeg.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderGallery();
      });
    }

    if (els.globalBackToggle) {
      els.globalBackToggle.addEventListener('change', (e) => {
        state.globalBack = e.target.checked;
        state.cardBackOverrides = {};
        renderGallery();
      });
    }

    if (els.globalFullKitToggle) {
      els.globalFullKitToggle.addEventListener('change', (e) => {
        state.globalShorts = e.target.checked;
        renderGallery();
      });
    }

    els.nationRibbon.addEventListener('click', (e) => {
      const pill = e.target.closest('.nation-pill');
      if (!pill) return;
      state.selectedCountry = pill.dataset.country;
      state.page = 1;
      if (state.selectedCountry !== 'ALL' && state.confed !== 'ALL') {
        const picked = findGalleryEntity(state.selectedCountry);
        if (picked && picked.confed && picked.confed !== state.confed) {
          state.confed = 'ALL';
          els.continentFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === 'ALL'));
        }
      }
      renderNationRibbon();
      renderGallery();
      syncRouteUrl(false);
    });

    if (els.nationSelect) {
      els.nationSelect.addEventListener('change', (e) => {
        state.selectedCountry = e.target.value;
        state.page = 1;
        if (state.selectedCountry !== 'ALL' && state.confed !== 'ALL') {
          const picked = findGalleryEntity(state.selectedCountry);
          if (picked && picked.confed && picked.confed !== state.confed) {
            state.confed = 'ALL';
            els.continentFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.confed === 'ALL'));
          }
        }
        renderNationRibbon();
        renderGallery();
        syncRouteUrl(false);
      });
    }

    // Click trên thẻ áo ở Gallery
    els.countriesContainer.addEventListener('click', (e) => {
      const neighbor = e.target.closest('[data-neighbor]');
      if (neighbor) {
        state.selectedCountry = neighbor.dataset.neighbor;
        state.page = 1;
        renderNationRibbon();
        renderGallery();
        syncRouteUrl(false);
        const nav = els.countriesContainer.querySelector('.kit-country-pager');
        if (nav) {
          const header = document.querySelector('.topbar');
          const offset = header?.getBoundingClientRect().height || 0;
          window.scrollBy({ top: nav.getBoundingClientRect().top - offset - 18, behavior: 'instant' });
          if (e.detail === 0) nav.querySelector('button')?.focus({ preventScroll: true });
        }
        return;
      }
      const expandBtn = e.target.closest('.country-expand-btn');
      if (expandBtn) {
        e.stopPropagation();
        if (state.collectionMode === 'clubs' || state.collectionMode === 'vn-clubs') {
          state.selectedCountry = expandBtn.dataset.expandCountry;
          state.page = 1;
          state.searchQuery = els.searchInput.value = '';
          state.era = 'ALL';
          els.clearSearchBtn.classList.add('hidden');
          els.eraFilters.querySelectorAll('.era-pill').forEach(p => p.classList.toggle('active', p.dataset.era === 'ALL'));
          renderNationRibbon();
          renderGallery();
          syncRouteUrl(false);
          document.getElementById('sec-' + state.selectedCountry)?.scrollIntoView({block: 'start'});
          return;
        }
        window.__jumpToMuseumCountry(expandBtn.dataset.expandCountry);
        return;
      }

      const evoBtn = e.target.closest('.country-evo-btn');
      if (evoBtn) {
        e.stopPropagation();
        if (typeof window.openKitEvolutionModal === 'function') {
          window.openKitEvolutionModal(evoBtn.dataset.evoCountry);
        }
        return;
      }

      const tlBtn = e.target.closest('.country-tl-btn');
      if (tlBtn) {
        e.stopPropagation();
        window.__openCountryTimeline(tlBtn.dataset.tlCountry);
        return;
      }

      const photoBtn = e.target.closest('.photo-card-btn');
      if (photoBtn) {
        e.stopPropagation();
        openKitModal(photoBtn.dataset.kitId, 'both');
        return;
      }

      const flipBtn = e.target.closest('.flip-card-btn');
      if (flipBtn) {
        e.stopPropagation();
        const id = flipBtn.dataset.kitId;
        const curr = state.cardBackOverrides[id] !== undefined ? state.cardBackOverrides[id] : state.globalBack;
        state.cardBackOverrides[id] = !curr;
        const box = document.getElementById(`card-svg-${id}`);
        if (box) {
          box.innerHTML = renderCardVisualInner(getKitById(id), state.cardBackOverrides[id]);
        }
        return;
      }

      const cmpBtn = e.target.closest('.compare-card-btn');
      if (cmpBtn) {
        e.stopPropagation();
        pushKitToCompare(cmpBtn.dataset.kitId);
        return;
      }

      const card = e.target.closest('.kit-card');
      if (card) openKitModal(card.dataset.kitId, 'both');
    });

    // Timeline click & filters
    els.timelineContainer.addEventListener('click', (e) => {
      const item = e.target.closest('.timeline-item');
      if (item) openKitModal(item.dataset.kitId, 'both');
    });

    if (els.tlModeSwitch) {
      els.tlModeSwitch.addEventListener('click', (e) => {
        const b = e.target.closest('[data-tl-scope]');
        if (!b) return;
        setTimelineMode(b.dataset.tlScope, false);
        renderTimeline();
        syncRouteUrl(false);
      });
    }
    if (els.tlCountrySelect) {
      els.tlCountrySelect.addEventListener('change', (e) => {
        state.tlCountry = e.target.value;
        state.tlPage = 1;
        renderTimeline();
        syncRouteUrl(false);
      });
    }
    if (els.tlConfedSelect) {
      els.tlConfedSelect.addEventListener('change', (e) => {
        state.tlConfed = e.target.value;
        state.tlCountry = 'ALL';
        populateTimelineDropdown();
        state.tlPage = 1;
        renderTimeline();
      });
    }
    if (els.tlSearch) {
      els.tlSearch.addEventListener('input', (e) => {
        state.tlQuery = e.target.value;
        state.tlPage = 1;
        renderTimeline();
      });
    }
    if (els.tlDecadeFilters) {
      els.tlDecadeFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('.era-pill');
        if (!btn) return;
        state.tlDecade = btn.dataset.dec;
        state.tlPage = 1;
        els.tlDecadeFilters.querySelectorAll('.era-pill').forEach((p) => p.classList.toggle('active', p === btn));
        renderTimeline();
      });
    }

    // Compare controls
    els.compareSelectA.addEventListener('change', (e) => {
      state.compareA = e.target.value;
      renderCompareArena();
    });

    els.compareSelectB.addEventListener('change', (e) => {
      state.compareB = e.target.value;
      renderCompareArena();
    });

    els.swapCompareBtn.addEventListener('click', () => {
      const tmp = state.compareA;
      state.compareA = state.compareB;
      state.compareB = tmp;
      renderCompareArena();
    });

    if (els.kitCompareToolbar) {
      els.kitCompareToolbar.addEventListener('click', (e) => {
        const scBtn = e.target.closest('[data-cscope]');
        if (scBtn) {
          state.compareScope = scBtn.dataset.cscope || 'all';
          populateCompareDropdowns();
          renderCompareArena();
          return;
        }
        const preBtn = e.target.closest('[data-cpreset]');
        if (preBtn) {
          const [idA, idB] = String(preBtn.dataset.cpreset || '').split('|');
          state.compareScope = 'all';
          if (idA) state.compareA = idA;
          if (idB) state.compareB = idB;
          populateCompareDropdowns();
          renderCompareArena();
          return;
        }
        if (e.target.closest('#btnRandomCompareH2H')) {
          const pool = getComparePoolByScope(state.compareScope).filter((k) => Boolean(getEffectiveRealPhoto(k)));
          if (pool.length >= 2) {
            const pickA = pool[Math.floor(Math.random() * pool.length)];
            const others = pool.filter((k) => k.id !== pickA.id && k.countryId !== pickA.countryId);
            const srcB = others.length ? others : pool.filter((k) => k.id !== pickA.id);
            const pickB = srcB[Math.floor(Math.random() * srcB.length)];
            state.compareA = pickA.id;
            state.compareB = pickB.id;
            renderCompareArena();
          }
        }
      });
    }

    if (els.compareArena) {
      els.compareArena.addEventListener('click', (e) => {
        const detailBtn = e.target.closest('[data-compare-detail]');
        if (detailBtn) openKitModal(detailBtn.dataset.compareDetail, 'both');
      });
    }

    // Modal controls
    els.kitModal.addEventListener('click', (e) => {
      if (e.target === els.kitModal) closeKitModal();
    });

    document.addEventListener('keydown', (e) => {
      if (els.kitModal.classList.contains('hidden')) return;
      if (e.key === 'Escape') {
        closeKitModal();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        e.preventDefault();
        stepModalKit(e.key === 'ArrowRight' ? 1 : -1);
      }
    });

    if (els.modalPrevKitBtn) {
      els.modalPrevKitBtn.addEventListener('click', () => stepModalKit(-1));
    }
    if (els.modalNextKitBtn) {
      els.modalNextKitBtn.addEventListener('click', () => stepModalKit(1));
    }

    if (els.modalMediaTabs) {
      els.modalMediaTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          state.modalTab = tab.dataset.mtab;
          renderModalContent();
        });
      });
    }

    if (els.modalFrontBtn) {
      els.modalFrontBtn.addEventListener('click', () => {
        state.modalBack = false;
        renderModalContent();
      });
    }

    if (els.modalBackBtn) {
      els.modalBackBtn.addEventListener('click', () => {
        state.modalBack = true;
        renderModalContent();
      });
    }

    if (els.modalShortsBtn) {
      els.modalShortsBtn.addEventListener('click', () => {
        state.modalShorts = !state.modalShorts;
        renderModalContent();
      });
    }

    els.modalSiblingKits.addEventListener('click', (e) => {
      const btn = e.target.closest('.mini-kit-btn');
      if (!btn) return;
      if (modalSequence) return openKitModal(btn.dataset.sibId, state.modalTab);
      state.modalKitId = btn.dataset.sibId;
      state.modalBack = false;
      renderModalContent();
    });

    els.modalCompareBtn.addEventListener('click', () => {
      const id = state.modalKitId;
      closeKitModal();
      pushKitToCompare(id);
    });

    if (els.photoProposalForm) {
      els.photoProposalForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const kitId = state.modalKitId;
        if (!kitId || !els.proposeGlobalPhotoBtn || els.proposeGlobalPhotoBtn.disabled) return;
        const url = els.realPhotoUrlInput ? els.realPhotoUrlInput.value.trim() : '';
        const ok = await proposeGlobalPhoto(kitId, url);
        if (ok && state.modalKitId === kitId && els.realPhotoUrlInput && els.realPhotoUrlInput.value.trim() === url) {
          els.realPhotoUrlInput.value = '';
        }
      });
    }

    window.addEventListener('fh:photo-reviewed', async (ev) => {
      const detail = ev.detail || {};
      if (detail.kitId) delete state.pendingPhotoRequests[detail.kitId];
      await loadCustomPhotos();
      renderGallery();
      renderCompareArena();
      if (state.modalKitId && !els.kitModal.classList.contains('hidden')) {
        renderModalContent();
      }
    });

  }

  init();
})();
