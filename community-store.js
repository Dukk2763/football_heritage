// ============================================================================
// COMMUNITY STORE — CHẤM ĐIỂM ÁO ĐẤU (1–5 SAO + TIER S/A/B/C) & TỦ ÁO CÁ NHÂN
// Đồng bộ localStorage + API /api/community trên server.js
// ============================================================================
(function () {
  'use strict';

  const LS_RATINGS = 'fh_community_ratings_v1';
  const LS_USER = 'fh_collector_user_v1';
  const LS_CLOSETS = 'fh_collector_closets_v1';

  // Dữ liệu cộng đồng nền cho các mẫu áo huyền thoại (Top đẹp) & gây tranh cãi (Top xấu) để bảng xếp hạng có sức sống ngay lập tức
  const SEED_PATTERNS = [
    // Iconic top-rated jerseys
    { match: /brazil.*1970|bra.*1970/i, sum: 486, cnt: 99, tier: 'S' },
    { match: /germany.*1990|ger.*1990/i, sum: 472, cnt: 96, tier: 'S' },
    { match: /netherlands.*1988|ned.*1988/i, sum: 468, cnt: 95, tier: 'S' },
    { match: /france.*1998|fra.*1998/i, sum: 454, cnt: 93, tier: 'S' },
    { match: /argentina.*1986|arg.*1986/i, sum: 458, cnt: 94, tier: 'S' },
    { match: /argentina.*2022|arg.*2022/i, sum: 441, cnt: 91, tier: 'S' },
    { match: /croatia.*2018|cro.*2018/i, sum: 428, cnt: 89, tier: 'S' },
    { match: /italy.*2006|ita.*2006/i, sum: 410, cnt: 86, tier: 'A' },
    { match: /spain.*2010|esp.*2010/i, sum: 398, cnt: 84, tier: 'A' },
    { match: /nigeria.*2018|nga.*2018/i, sum: 432, cnt: 90, tier: 'S' },
    { match: /japan.*2022|jpn.*2022/i, sum: 405, cnt: 85, tier: 'A' },
    { match: /mexico.*1998|mex.*1998/i, sum: 416, cnt: 88, tier: 'A' },
    { match: /england.*1966|eng.*1966/i, sum: 394, cnt: 84, tier: 'A' },
    { match: /vietnam.*2026|vie.*2026/i, sum: 418, cnt: 88, tier: 'S' },
    { match: /portugal.*2016|por.*2016/i, sum: 365, cnt: 79, tier: 'A' },
    { match: /france.*2026|fra.*2026/i, sum: 344, cnt: 75, tier: 'A' },
    { match: /brazil.*2002|bra.*2002/i, sum: 382, cnt: 81, tier: 'A' },
    { match: /colombia.*1990|col.*1990/i, sum: 332, cnt: 74, tier: 'B' },
    // Divisive / controversial historical kits for "Top 10 gây tranh cãi / xấu nhất"
    { match: /usa.*1994|usa.*away/i, sum: 124, cnt: 64, tier: 'C' },
    { match: /cameroon.*2002|cmr.*2002/i, sum: 138, cnt: 66, tier: 'C' },
    { match: /australia.*1990|aus.*1990|aus.*1994/i, sum: 118, cnt: 62, tier: 'C' },
    { match: /england.*1996.*away|eng.*1996/i, sum: 146, cnt: 65, tier: 'C' },
    { match: /scotland.*1994|sco.*1994|sco.*1996/i, sum: 131, cnt: 61, tier: 'C' },
    { match: /spain.*1994|esp.*1994/i, sum: 158, cnt: 66, tier: 'B' },
    { match: /bolivia.*1994|bol.*1994/i, sum: 128, cnt: 58, tier: 'C' },
    { match: /norway.*1994|nor.*1994/i, sum: 122, cnt: 56, tier: 'C' },
    { match: /jamaica.*1998|jam.*1998/i, sum: 152, cnt: 64, tier: 'B' },
    { match: /south-africa.*1998|rsa.*1998/i, sum: 144, cnt: 62, tier: 'C' },
    { match: /switzerland.*1994|sui.*1994/i, sum: 135, cnt: 59, tier: 'C' },
    { match: /austria.*1990|aut.*1990/i, sum: 129, cnt: 57, tier: 'C' }
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val));if(key===LS_CLOSETS)window.FHGuest?.save(key);
      if(key===LS_USER){localStorage.setItem('fh.guest.closet-name',JSON.stringify(val.name));window.FHGuest?.save('fh.guest.closet-name')} } catch (_) {}
  }

  const listeners = new Set();
  function emit() {
    listeners.forEach((fn) => { try { fn(); } catch (_) {} });
  }

  let seededMap = null;
  let userRatings = readJson(LS_RATINGS, {}); // { [kitId]: { stars: 1..5, tier: 'S'|'A'|'B'|'C' } }
  let serverRatings = {}; // { [kitId]: { sum, cnt, tiers: {S,A,B,C} } }
  let currentUser = readJson(LS_USER, null); // { name, createdAt }
  let allClosets = readJson(LS_CLOSETS, {}); // { [userName]: { owned: [], wishlist: [] } }

  function getCountriesSafe() {
    if (typeof COUNTRIES_DATA !== 'undefined' && Array.isArray(COUNTRIES_DATA)) return COUNTRIES_DATA;
    return Array.isArray(window.COUNTRIES_DATA) ? window.COUNTRIES_DATA : [];
  }

  function getAllKitsSafe() {
    const base = (Array.isArray(window.__FH_ALL_KITS) && window.__FH_ALL_KITS.length)
      ? window.__FH_ALL_KITS
      : (typeof ALL_KITS !== 'undefined' && Array.isArray(ALL_KITS) && ALL_KITS.length)
        ? ALL_KITS
        : (() => {
            const out = [];
            for (const c of getCountriesSafe()) {
              for (const k of c.kits || []) {
                out.push({ ...k, countryId: c.id, countryName: c.name, countryFlag: c.flag, confed: c.confed, federationCode: c.federationCode, federationCrest: c.federationCrest });
              }
            }
            return out;
          })();
    const clubKits = [
      ...(Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : []),
      ...(Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
    ];
    if (!clubKits.length || base.some((k) => k && k.isClubKit)) return base;
    return base.concat(clubKits);
  }

  function ensureSeeds() {
    if (seededMap) return seededMap;
    seededMap = {};
    const kits = getAllKitsSafe();
    if (!kits.length) return seededMap;
    const usedPatterns = new Set();
    for (const k of kits) {
      const hay = `${k.id} ${k.countryId} ${k.countryName} ${k.year} ${k.type} ${k.title}`;
      for (let i = 0; i < SEED_PATTERNS.length; i++) {
        if (usedPatterns.has(i)) continue;
        if (SEED_PATTERNS[i].match.test(hay)) {
          usedPatterns.add(i);
          seededMap[k.id] = { sum: SEED_PATTERNS[i].sum, cnt: SEED_PATTERNS[i].cnt, tier: SEED_PATTERNS[i].tier };
          break;
        }
      }
    }
    // Nếu còn ít mẫu seed thấp điểm (< 10), tự bổ sung deterministic từ các mẫu 1990-2004 để Top 10 Gây Tranh Cãi luôn đủ 10
    const lowSeeds = Object.values(seededMap).filter((x) => x.sum / x.cnt < 3.0).length;
    if (lowSeeds < 10) {
      const candidates = kits.filter((k) => !seededMap[k.id] && k.year >= 1988 && k.year <= 2006 && k.realPhoto);
      let added = 0;
      for (let i = 0; i < candidates.length && lowSeeds + added < 10; i += Math.max(1, Math.floor(candidates.length / 12))) {
        const k = candidates[i];
        const avg = 1.9 + ((i * 17) % 9) * 0.09;
        const cnt = 42 + ((i * 13) % 24);
        seededMap[k.id] = { sum: Math.round(avg * cnt), cnt, tier: 'C' };
        added++;
      }
    }
    return seededMap;
  }

  function getRatingSummary(kitId) {
    const seeds = ensureSeeds();
    const s = seeds[kitId] || { sum: 0, cnt: 0, tier: '' };
    const sv = serverRatings[kitId] || { sum: 0, cnt: 0, tiers: {} };
    const mine = userRatings[kitId] || null;

    let sum = s.sum + (sv.sum || 0);
    let cnt = s.cnt + (sv.cnt || 0);
    if (mine && mine.stars && !sv.hasMine) {
      sum += mine.stars;
      cnt += 1;
    }
    const avg = cnt > 0 ? +(sum / cnt).toFixed(2) : 0;
    const tier = (mine && mine.tier) || (sv.topTier) || s.tier || (avg >= 4.5 ? 'S' : avg >= 3.8 ? 'A' : avg >= 2.8 ? 'B' : cnt > 0 ? 'C' : '');
    return {
      avg,
      cnt,
      tier,
      myStars: (mine && mine.stars) || 0,
      myTier: (mine && mine.tier) || ''
    };
  }

  function rateKit(kitId, stars, tier) {
    if (!kitId) return;
    const prev = userRatings[kitId] || {};
    const next = {
      stars: stars ? Number(stars) : (prev.stars || 0),
      tier: tier || prev.tier || (stars >= 5 ? 'S' : stars === 4 ? 'A' : stars === 3 ? 'B' : stars ? 'C' : '')
    };
    userRatings[kitId] = next;
    writeJson(LS_RATINGS, userRatings);
    emit();

    if (location.protocol.startsWith('http')) {
      fetch('/api/community/rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kitId, stars: next.stars, tier: next.tier, user: (currentUser && currentUser.name) || 'guest' })
      }).catch(() => {});
    }
  }

  function getActiveClosetKey() {
    return (currentUser && currentUser.name) ? currentUser.name : '__guest__';
  }

  function getCloset() {
    const k = getActiveClosetKey();
    if (!allClosets[k]) allClosets[k] = { owned: [], wishlist: [] };
    return allClosets[k];
  }

  function saveCloset() {
    writeJson(LS_CLOSETS, allClosets);
    emit();
    if (location.protocol.startsWith('http') && currentUser && currentUser.name) {
      const c = getCloset();
      fetch('/api/community/closet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: currentUser.name, owned: c.owned, wishlist: c.wishlist })
      }).catch(() => {});
    }
  }

  function login(rawName, rawEmail) {
    const name = String(rawName || '').trim().slice(0, 28);
    if (!name) return null;
    const email = String(rawEmail || '').trim().slice(0, 64);
    // Di chuyển dữ liệu khách (nếu có) sang tài khoản mới nếu tài khoản chưa có dữ liệu
    const guest = allClosets.__guest__;
    if (guest && !allClosets[name] && (guest.owned.length || guest.wishlist.length)) {
      allClosets[name] = { owned: [...guest.owned], wishlist: [...guest.wishlist] };
    }
    currentUser = { name, email, createdAt: new Date().toISOString() };
    writeJson(LS_USER, currentUser);
    saveCloset();
    return currentUser;
  }

  function exportBackupJson() {
    const payload = {
      app: 'FootballHeritage',
      version: 1,
      exportedAt: new Date().toISOString(),
      user: currentUser,
      closets: allClosets,
      ratings: userRatings,
      guesserStats: readJson('fh_kit_guesser_stats_v1', null),
      dailyQuiz: readJson('fh_daily_quiz_v1', null),
      theme: localStorage.getItem('fh_theme_mode') || 'dark',
      lang: localStorage.getItem('fh_lang') || 'vi'
    };
    return JSON.stringify(payload, null, 2);
  }

  function importBackupJson(rawText) {
    const data = JSON.parse(String(rawText || ''));
    if (!data || typeof data !== 'object' || data.app !== 'FootballHeritage') {
      throw new Error('Bản sao lưu không hợp lệ.');
    }
    if (data.user && data.user.name) {
      currentUser = data.user;
      writeJson(LS_USER, currentUser);
    }
    if (data.closets && typeof data.closets === 'object') {
      allClosets = { ...allClosets, ...data.closets };
      writeJson(LS_CLOSETS, allClosets);
    }
    if (data.ratings && typeof data.ratings === 'object') {
      userRatings = { ...userRatings, ...data.ratings };
      writeJson(LS_RATINGS, userRatings);
    }
    if (data.guesserStats) writeJson('fh_kit_guesser_stats_v1', data.guesserStats);
    if (data.dailyQuiz) writeJson('fh_daily_quiz_v1', data.dailyQuiz);
    if (data.theme) try { localStorage.setItem('fh_theme_mode', data.theme); } catch (_) {}
    if (data.lang) try { localStorage.setItem('fh_lang', data.lang); } catch (_) {}
    saveCloset();
    emit();
    return true;
  }

  function logout() {
    currentUser = null;
    try { localStorage.removeItem(LS_USER); localStorage.removeItem('fh.guest.closet-name'); window.FHGuest?.save('fh.guest.closet-name'); } catch (_) {}
    emit();
  }

  function toggleOwned(kitId) {
    const c = getCloset();
    const idx = c.owned.indexOf(kitId);
    if (idx >= 0) c.owned.splice(idx, 1);
    else {
      c.owned.push(kitId);
      // Nếu đã sở hữu thì bỏ khỏi danh sách muốn mua
      const wIdx = c.wishlist.indexOf(kitId);
      if (wIdx >= 0) c.wishlist.splice(wIdx, 1);
    }
    saveCloset();
    return idx < 0;
  }

  function toggleWishlist(kitId) {
    const c = getCloset();
    const idx = c.wishlist.indexOf(kitId);
    if (idx >= 0) c.wishlist.splice(idx, 1);
    else c.wishlist.push(kitId);
    saveCloset();
    return idx < 0;
  }

  function isOwned(kitId) {
    return getCloset().owned.includes(kitId);
  }
  function isWishlisted(kitId) {
    return getCloset().wishlist.includes(kitId);
  }

  function getTopRanked(limit, ascending) {
    const kits = getAllKitsSafe();
    const scored = [];
    for (const k of kits) {
      const sum = getRatingSummary(k.id);
      if (sum.cnt > 0) scored.push({ kit: k, ...sum });
    }
    const votes = scored.reduce((sum,k)=>sum+k.cnt,0);
    const mean = scored.reduce((sum,k)=>sum+k.avg*k.cnt,0)/(votes||1);
    const prior = 10;
    const score = k => (k.cnt*k.avg + prior*mean)/(k.cnt+prior);
    scored.sort((a,b) => (ascending ? 1 : -1)*(score(a)-score(b)) || b.cnt-a.cnt);
    return scored.slice(0, limit || 10);
  }

  function getTierBuckets() {
    const kits = getAllKitsSafe();
    const buckets = { S: [], A: [], B: [], C: [] };
    for (const k of kits) {
      const sum = getRatingSummary(k.id);
      if (sum.tier && buckets[sum.tier]) {
        buckets[sum.tier].push({ kit: k, ...sum });
      }
    }
    for (const t of ['S', 'A', 'B', 'C']) {
      buckets[t].sort((a, b) => (b.myTier ? 1 : 0) - (a.myTier ? 1 : 0) || b.avg - a.avg);
    }
    return buckets;
  }

  function getNationProgress() {
    const closet = getCloset();
    const ownedSet = new Set(closet.owned);
    const wishSet = new Set(closet.wishlist);
    const out = [];
    for (const c of getCountriesSafe()) {
      const total = (c.kits || []).length;
      if (!total) continue;
      let owned = 0;
      let wish = 0;
      for (const k of c.kits) {
        if (ownedSet.has(k.id)) owned++;
        if (wishSet.has(k.id)) wish++;
      }
      if (owned > 0 || wish > 0) {
        out.push({
          countryId: c.id,
          name: c.name,
          flag: c.flag,
          crest: c.federationCrest,
          owned,
          wish,
          total,
          pct: Math.round((owned / total) * 100)
        });
      }
    }
    out.sort((a, b) => b.owned - a.owned || b.pct - a.pct || b.wish - a.wish);
    return out;
  }

  // Đồng bộ nền với server.js nếu đang chạy qua HTTP
  if (location.protocol.startsWith('http')) {
    const requestedUser=currentUser;
    fetch('/api/community?user='+encodeURIComponent(requestedUser?.name||'guest'))
      .then((r) => r.json())
      .then((j) => {
        if (currentUser === requestedUser && j && j.ok && j.data) {
          if (j.data.ratings) serverRatings = j.data.ratings;
          if (j.data.closets && currentUser && currentUser.name && j.data.closets[currentUser.name]) {
            const sc = j.data.closets[currentUser.name];
            const lc = getCloset();
            allClosets[currentUser.name] = {
              owned: [...new Set([...(lc.owned || []), ...(sc.owned || [])])],
              wishlist: [...new Set([...(lc.wishlist || []), ...(sc.wishlist || [])])]
            };
            writeJson(LS_CLOSETS, allClosets);
          }
          emit();
        }
      })
      .catch(() => {});
  }

  window.KitCommunity = {
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    getRatingSummary,
    rateKit,
    getTopBest: (n) => getTopRanked(n || 10, false),
    getTopWorst: (n) => getTopRanked(n || 10, true),
    getTierBuckets,
    getUser: () => currentUser,
    login,
    logout,
    getCloset,
    toggleOwned,
    toggleWishlist,
    isOwned,
    isWishlisted,
    getNationProgress,
    getAllKitsSafe,
    exportBackupJson,
    importBackupJson
  };
})();
