// ============================================================================
// GIAO DIỆN TIMELINE LỊCH SỬ VÔ ĐỊCH CÁC GIẢI ĐẤU QUỐC TẾ (1916 – 2026)
// World Cup, EURO, Copa América, Asian Cup, AFCON, CONCACAF Gold Cup, ASEAN/AFF Cup, OFC
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('championsApp');
  if (!root || !window.CHAMPIONS_TOURNAMENTS || !window.CHAMPIONS_HISTORY) return;

  const tours = window.CHAMPIONS_TOURNAMENTS;
  const tourMap = new Map(tours.map((t) => [t.id, t]));
  const clubLogos = window.CLUB_CHAMPION_LOGOS || {};
  const wikiPhotos = window.CHAMPIONS_WIKI_PHOTOS || {};
  const noTrophySet = new Set(window.CHAMPIONS_NO_TROPHY_PHOTO_IDS || []);
  const CODE_ALIAS = { SIN: 'SGP' };
  // Ưu tiên logo chính thức in trên ngực áo ĐTQG (không dùng logo doanh nghiệp liên đoàn)
  const NATIONAL_SHIRT_CRESTS = {
    ARG: 'assets/nations/legacy-crests/argentina_color.webp',
    BRA: 'assets/nations/legacy-crests/brazil.webp',
    CRO: 'assets/nations/legacy-crests/croatia.webp',
    ENG: 'assets/nations/legacy-crests/england.webp',
    ESP: 'assets/nations/legacy-crests/spain.webp',
    FRA: 'assets/nations/legacy-crests/france.webp',
    GER: 'assets/nations/legacy-crests/germany.webp',
    ITA: 'assets/nations/legacy-crests/italy.webp',
    JPN: 'assets/nations/legacy-crests/japan.webp',
    KOR: 'assets/nations/legacy-crests/korea.webp',
    MEX: 'assets/nations/legacy-crests/mexico.webp',
    NED: 'assets/nations/legacy-crests/netherlands.webp',
    NGA: 'assets/nations/legacy-crests/nigeria.webp',
    POR: 'assets/nations/legacy-crests/portugal.webp',
    URU: 'assets/nations/legacy-crests/uruguay.webp',
    AUS: 'assets/nations/legacy-kit-crests/AUS.webp',
    CHN: 'assets/nations/legacy-kit-crests/CHN.webp',
    IRN: 'assets/nations/legacy-kit-crests/IRN.webp',
    KSA: 'assets/nations/legacy-kit-crests/KSA.webp',
    NZL: 'assets/nations/legacy-kit-crests/NZL.webp',
    RUS: 'assets/nations/legacy-kit-crests/RUS.webp',
    SYR: 'assets/nations/legacy-kit-crests/SYR.webp',
    THA: 'assets/nations/legacy-kit-crests/THA.webp',
    VIE: 'assets/nations/legacy-kit-crests/VIE.webp'
  };

  function normalizeFifaCode(code) {
    const c = String(code || '').toUpperCase().trim();
    return CODE_ALIAS[c] || c;
  }

  function nationCrestPath(code) {
    const c = normalizeFifaCode(code);
    if (!c) return '';
    return NATIONAL_SHIRT_CRESTS[c] || `assets/nations/crests/${c}.webp`;
  }

  const {rows,seasons,keys}=window.ChampionsTimeline;
  const allItems = rows.map((r) => {
    const tObj = tourMap.get(r[1]);
    const isClub = Boolean(tObj && tObj.group === 'club');
    const code = normalizeFifaCode(r[4]);
    const clubKey = r[10] || r[5];
    const clubLogo = isClub ? (clubLogos[clubKey] || clubLogos[r[5]] || window.EarlierCrests?.[clubKey] || window.EarlierCrests?.[r[5]] || window.EXTRA_ARCHIVE_CLUB_LOGOS?.[clubKey] || window.EXTRA_ARCHIVE_CLUB_LOGOS?.[r[5]] || window.CLUB_LOGOS_MAP?.[clubKey] || window.CLUB_LOGOS_MAP?.[r[5]] || '') : '';
    const nationCrest = !isClub ? nationCrestPath(code) : '';
    const wikiPhoto = wikiPhotos[r[0]] || '';
    return {
      id: r[0],
      tour: r[1],
      isClub,
      year: r[2], season:seasons[r[0]]||r[2],
      host: r[3],
      champCode: code,
      champVi: r[5],
      runnerVi: r[6],
      score: r[7].replace(/^(\d+)–\1$/, '$& (luân lưu)'),
      titleNo: r[8],
      story: r[9],
      clubLogo,
      nationCrest,
      logoUrl: isClub ? clubLogo : nationCrest,
      useLogoCard: !wikiPhoto && noTrophySet.has(r[0]),
      leaderKey: isClub ? r[5] : code,
      photo: wikiPhoto || `assets/tournaments/champions/${r[0]}.webp?v=20261213t`
    };
  });
  const itemById = new Map(allItems.map((it) => [it.id, it]));

  const state = {
    scope: 'ALL', // 'ALL' | 'national' | 'club'
    tour: 'worldcup', // mặc định mở World Cup
    query: '',
    nationFilter: 'ALL',
    order: 'desc', // 'desc' (mới -> cũ) | 'asc' (cũ -> mới)
    lightboxIdx: -1
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function norm(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function flagImg(code, name) {
    if (!code) return '';
    return `<img class="ch-flag" src="assets/nations/flags/${esc(code)}.webp" alt="${esc(name)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function getChampionKit(editionId) {
    const kitId = window.CHAMPION_KIT_MAP && window.CHAMPION_KIT_MAP[editionId];
    if (!kitId) return null;
    const kit =
      (typeof ALL_KITS !== 'undefined' ? ALL_KITS.find((k) => k.id === kitId) : null) ||
      (Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS.find((k) => k.id === kitId) : null) ||
      (Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS.find((k) => k.id === kitId) : null);
    if (!kit || kit.qualityHidden || !kit.realPhoto) return null;
    const it = itemById.get(editionId);
    if (it && Number.isFinite(kit.year) && Number.isFinite(it.year)) {
      const yr = it.year;
      const seasonStr = String(kit.season || '');
      const tourStr = String(kit.tournament || '');
      const explicitInMeta = tourStr.includes(String(yr)) || seasonStr.includes(String(yr));
      const rangeM = seasonStr.match(/^(\d{4})[–-](\d{2,4})$/);
      let inRange = false;
      if (rangeM) {
        const y1 = Number(rangeM[1]);
        const y2 = rangeM[2].length === 2 ? Math.floor(y1 / 100) * 100 + Number(rangeM[2]) : Number(rangeM[2]);
        if (yr >= y1 && yr <= y2) inRange = true;
      }
      if (!explicitInMeta && !inRange && Math.abs(yr - kit.year) > 1) return null;
    }
    const rawClean = String(kit.realPhoto).split('?')[0];
    const cutMap = window.STUDIO_DARK_MAP || {};
    const imgSrc = (typeof window.__getKitPhoto === 'function' ? window.__getKitPhoto(kit) : null) || cutMap[rawClean] || kit.realPhoto;
    const isCut = !!cutMap[rawClean];
    return { kit, imgSrc, isCut };
  }

  function openChampKitDetail(kitId) {
    if (!kitId) return;
    closeLb();
    if (typeof window.__openKitModalById === 'function') {
      window.__openKitModalById(kitId);
    }
  }

  function clubCrestImg(url, name, cls) {
    if (!url) return '';
    return `<img class="${cls || 'ch-club-crest'}" src="${esc(url)}" alt="${esc(name)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function renderLogoShowcase(it, t, isLightbox) {
    if(it.id==='concacafcl-1978'){
      return `<div class="ch-club-banner ch-shared"><strong>CONCACAF · 1978</strong>
        <div>${it.champVi.split(' · ').map((name,i)=>`<figure>${clubCrestImg(i?window.EarlierCrests[name]:it.clubLogo,name,'ch-shared-logo')}<figcaption>${esc(name)}</figcaption></figure>`).join('')}</div>Đồng vô địch</div>`;
    }
    const acc = t ? t.accent : '#f5c451';
    const logoSrc = it.logoUrl || (it.champCode ? `assets/nations/flags/${it.champCode}.webp` : '');
    const flagFallback = it.champCode ? `assets/nations/flags/${it.champCode}.webp` : '';
    const onErrAttr = flagFallback && logoSrc !== flagFallback
      ? `onerror="this.onerror=null;this.src='${esc(flagFallback)}';this.classList.add('is-flag-fallback');"`
      : `onerror="this.style.display='none'"`;
    if (isLightbox) {
      return `
        <div class="ch-lb-club-stage" style="--tacc:${acc}">
          <div class="ch-club-glow"></div>
          <div class="ch-logo-medallion lg">
            ${logoSrc
              ? `<img class="ch-lb-club-logo" src="${esc(logoSrc)}" alt="Logo ${esc(it.champVi)}" loading="lazy" ${onErrAttr} />`
              : `<div class="ch-club-trophy-fallback">🏆</div>`}
          </div>
          <div class="ch-club-banner-foot">
            ${!it.isClub && it.champCode ? flagImg(it.champCode, it.champVi) : ''}
            <span>${esc(t ? t.short : '')}</span>
            <strong>${esc(it.season)}</strong>
          </div>
        </div>`;
    }
    return `
      <div class="ch-club-banner" style="--tacc:${acc}" title="Bấm để xem chi tiết">
        <div class="ch-club-glow"></div>
        <div class="ch-banner-top">
          <span class="ch-tour-pill" style="--tacc:${acc}">${esc(t ? t.short : '')} ${esc(it.season)}</span>
          <span class="ch-title-badge inline">🏆 Lần thứ ${it.titleNo}</span>
        </div>
        <div class="ch-logo-medallion">
          ${logoSrc
            ? `<img class="ch-club-logo-big" src="${esc(logoSrc)}" alt="Logo ${esc(it.champVi)}" loading="lazy" ${onErrAttr} />`
            : `<div class="ch-club-trophy-fallback">🏆</div>`}
        </div>
        <div class="ch-club-banner-foot">
          ${!it.isClub && it.champCode ? flagImg(it.champCode, it.champVi) : ''}
          <span>${esc(it.champVi)}</span>
        </div>
      </div>`;
  }

  window.__chPhotoFallback = function (imgEl, editionId, isLightbox) {
    const it = itemById.get(editionId);
    if (!it || !imgEl) return;
    const t = tourMap.get(it.tour);
    const box = imgEl.closest('.ch-photo-wrap') || imgEl;
    const tmp = document.createElement('div');
    tmp.innerHTML = renderLogoShowcase(it, t, !!isLightbox).trim();
    if (tmp.firstElementChild) box.replaceWith(tmp.firstElementChild);
  };

  function renderVisualBox(it, t, isLightbox) {
    if (it.useLogoCard) {
      return renderLogoShowcase(it, t, isLightbox);
    }
    if (isLightbox) {
      return `<img loading="lazy" class="ch-lb-img" src="${esc(it.photo)}" alt="${esc(it.champVi)} ${esc(it.season)}" onerror="window.__chPhotoFallback(this,'${esc(it.id)}',true)" />`;
    }
    return `
      <div class="ch-photo-wrap" title="Bấm để xem ảnh lớn">
        <img class="ch-photo" src="${esc(it.photo)}" alt="${esc(it.champVi)} vô địch ${esc(t ? t.short : '')} ${esc(it.season)}" loading="lazy" onerror="window.__chPhotoFallback(this,'${esc(it.id)}',false)" />
        <span class="ch-tour-pill floating" style="--tacc:${t ? t.accent : '#f5c451'}">${esc(t ? t.short : '')} ${esc(it.season)}</span>
        <span class="ch-title-badge">🏆 Lần thứ ${it.titleNo}</span>
      </div>`;
  }

  function getVisibleTours() {
    if (state.scope === 'national') return tours.filter((t) => t.group !== 'club');
    if (state.scope === 'club') return tours.filter((t) => t.group === 'club');
    return tours;
  }

  function getFiltered() {
    const q = norm(state.query);
    let list = allItems.filter((it) => {
      if (state.scope === 'national' && it.isClub) return false;
      if (state.scope === 'club' && !it.isClub) return false;
      if (state.tour !== 'ALL' && it.tour !== state.tour) return false;
      if (state.nationFilter !== 'ALL' && !it.leaderKey.split(' · ').includes(state.nationFilter)) return false;
      if (q) {
        const t = tourMap.get(it.tour);
        const hay = norm(`${esc(it.season)} ${it.champVi} ${it.runnerVi} ${it.host} ${it.score} ${it.story} ${t ? t.name : ''}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => (state.order === 'desc' ? (b.year - a.year) : (a.year - b.year)));
    return list;
  }

  function computeLeaderboard() {
    const base = allItems.filter((x) => {
      if (state.scope === 'national' && x.isClub) return false;
      if (state.scope === 'club' && !x.isClub) return false;
      if (state.tour !== 'ALL' && x.tour !== state.tour) return false;
      return true;
    });
    const counts = new Map();
    for (const entry of base) for (const [i,k] of entry.leaderKey.split(' · ').entries()) {
      const it=entry.id==='concacafcl-1978'
        ? {...entry,champVi:k,champCode:['MEX','GUA','TRI'][i],clubLogo:i?window.EarlierCrests[k]:entry.clubLogo}
        : entry;
      const prev = counts.get(k) || { key: k, code: it.champCode, name: it.champVi, clubLogo: it.clubLogo, isClub: it.isClub, count: 0, maxTitleNo: 0, latest: 0 };
      prev.count++;
      if (it.titleNo > prev.maxTitleNo) prev.maxTitleNo = it.titleNo;
      if (it.year >= prev.latest) {
        prev.latest = it.year;
        prev.name = it.champVi;
        if (it.clubLogo) prev.clubLogo = it.clubLogo;
      }
      counts.set(k, prev);
    }
    return [...counts.values()]
      .sort((a, b) => (state.tour === 'ALL' ? b.count - a.count : b.maxTitleNo - a.maxTitleNo) || b.latest - a.latest)
      .slice(0, 12);
  }

  // Lightbox xem ảnh lớn + điều hướng < >
  const lb = document.createElement('div');
  lb.className = 'modal-backdrop ch-viewer hidden';
  lb.innerHTML = `
    <div class="modal-panel ch-lb-modal">
      <div id="chLbBody"></div>
    </div>`;
  document.body.appendChild(lb);
  const lbBody = lb.querySelector('#chLbBody');

  const panel = lb.querySelector('.ch-lb-modal');
  const arrows = [-1, 1].map(step => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = step < 0 ? 'chLbPrev' : 'chLbNext';
    button.className = 'fifa-side-nav ' + (step < 0 ? 'prev' : 'next');
    button.innerHTML = step < 0
      ? '<span class="fsn-arrow">‹</span><span class="fsn-label"></span>'
      : '<span class="fsn-label"></span><span class="fsn-arrow">›</span>';
    button.addEventListener('click', () => openLb(state.lightboxIdx + step));
    lb.appendChild(button);
    return {button, step};
  });

  function isRoundRobinScore(score) {
    return /^Vòng/i.test(String(score || '').trim());
  }

  const rrCache = new Map();
  function getRoundRobinInfo(it) {
    if (!it || it.isClub) return null;
    if (rrCache.has(it.id)) return rrCache.get(it.id);
    const extra = window.EXTRA_RR_MATCHES && window.EXTRA_RR_MATCHES[it.id];
    let games = [];
    if (Array.isArray(extra) && extra.length) {
      games = extra.map((m) => ({ ...m }));
    } else {
      const editions = it.tour === 'worldcup'
        ? window.WC_MATCHES_DETAILS
        : window.CONTINENTAL_MATCHES_DETAILS && window.CONTINENTAL_MATCHES_DETAILS[it.tour];
      const all = Object.values((editions && editions[keys[it.id] || it.year] && editions[keys[it.id] || it.year].matches) || {});
      if (all.length) {
        const finalPool = all.filter((m) => /final round|vòng chung kết|final pool|final group/i.test(String(m.st || '')));
        games = (finalPool.length >= 3 ? finalPool : all).map((m) => ({ ...m }));
      }
    }
    games.sort((a, b) => String(a.d || '').localeCompare(String(b.d || '')));
    if (!games.length) {
      rrCache.set(it.id, null);
      return null;
    }
    const ptsWin = it.year >= 1995 ? 3 : 2;
    const tableMap = new Map();
    for (const m of games) {
      const hs = parseInt(m.hs, 10);
      const as = parseInt(m.as, 10);
      if (!Number.isFinite(hs) || !Number.isFinite(as)) continue;
      const hKey = normalizeFifaCode(m.hc) || m.hn;
      const aKey = normalizeFifaCode(m.ac) || m.an;
      if (!tableMap.has(hKey)) tableMap.set(hKey, { code: normalizeFifaCode(m.hc), name: m.hn || hKey, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 });
      if (!tableMap.has(aKey)) tableMap.set(aKey, { code: normalizeFifaCode(m.ac), name: m.an || aKey, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 });
      const H = tableMap.get(hKey);
      const A = tableMap.get(aKey);
      H.p++; A.p++;
      H.gf += hs; H.ga += as;
      A.gf += as; A.ga += hs;
      if (hs > as) { H.w++; H.pts += ptsWin; A.l++; }
      else if (hs < as) { A.w++; A.pts += ptsWin; H.l++; }
      else { H.d++; A.d++; H.pts += 1; A.pts += 1; }
    }
    const runnerCode = runnerCodes[it.runnerVi] || '';
    const standings = [...tableMap.values()].sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      // Respect official tournament champion/runner-up tiebreakers (playoff / goal ratio / GD)
      if (a.code === it.champCode && b.code !== it.champCode) return -1;
      if (b.code === it.champCode && a.code !== it.champCode) return 1;
      if (runnerCode && a.code === runnerCode && b.code !== runnerCode) return -1;
      if (runnerCode && b.code === runnerCode && a.code !== runnerCode) return 1;
      return (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf;
    });
    const champRow = tableMap.get(it.champCode);
    let champSummary = '';
    if (champRow && champRow.p > 0) {
      const parts = [`${champRow.w} thắng`];
      if (champRow.d > 0) parts.push(`${champRow.d} hòa`);
      if (champRow.l > 0) parts.push(`${champRow.l} thua`);
      parts.push(`${champRow.pts} điểm`);
      champSummary = parts.join(' · ');
    }
    const info = { games, standings, ptsWin, champSummary };
    rrCache.set(it.id, info);
    return info;
  }

  function hasFinalDetail(it) {
    if (it.isClub) {
      return Boolean((window.CLUB_FINALS && window.CLUB_FINALS[it.id] && window.CLUB_FINALS[it.id].length) ||
        (window.EXTRA_CLUB_FINALS && window.EXTRA_CLUB_FINALS[it.id] && window.EXTRA_CLUB_FINALS[it.id].length) ||
        (it.score && !isRoundRobinScore(it.score)));
    }
    if (isRoundRobinScore(it.score)) {
      return Boolean(getRoundRobinInfo(it));
    }
    return Boolean(it.score);
  }

  function finalButton(it) {
    if (!hasFinalDetail(it)) return '';
    const isRR = isRoundRobinScore(it.score);
    const label = isRR ? `Xem các trận vòng tròn (${getRoundRobinInfo(it)?.games.length || ''} trận)` : 'Chi tiết trận đấu';
    return `<button type="button" class="ch-match-btn" data-final="${esc(it.id)}">${esc(label.replace(/\(\s*trận\)/, '').trim())} <span aria-hidden="true">›</span></button>`;
  }

  function renderResultBox(it, isLightbox) {
    if (!it.runnerVi && !it.score) return '';
    const cls = isLightbox ? 'ch-final-line' : 'ch-final-box';
    if (isRoundRobinScore(it.score)) {
      const rr = getRoundRobinInfo(it);
      const parenMatch = String(it.score).match(/\(([^)]+)\)/);
      const recordNote = rr?.champSummary || (parenMatch ? parenMatch[1] : '');
      return `
        <div class="${cls} is-round-robin">
          <span class="ch-rr-pill">🔄 Đấu vòng tròn tính điểm (không đá chung kết)${recordNote ? ` · ${esc(it.champVi)}: ${esc(recordNote)}` : ''}</span>
          <div class="ch-rr-podium">
            <span class="ch-rr-rank">🥇 Hạng 1: <strong>${esc(it.champVi)}</strong></span>
            ${it.runnerVi ? `<span class="ch-rr-sep">•</span><span class="ch-rr-rank">🥈 Hạng 2: <strong>${esc(it.runnerVi)}</strong></span>` : ''}
            ${finalButton(it)}
          </div>
        </div>`;
    }
    if (!it.score) {
      return `
        <div class="${cls}">
          <span>🥇 Vô địch: <strong>${esc(it.champVi)}</strong></span>
          ${it.runnerVi ? `<span>·</span><span>🥈 Á quân: <strong>${esc(it.runnerVi)}</strong></span>` : ''}
        </div>`;
    }
    return `
      <div class="${cls}">
        <span>Chung kết</span>
        <strong>${esc(it.champVi)}</strong>
        <em class="ch-score-pill">${esc(it.score)}</em>
        <span>${esc(it.runnerVi)}</span>
        ${finalButton(it)}
      </div>`;
  }

  const runnerCodes = {'Thái Lan':'THA','Việt Nam':'VIE',Indonesia:'IDN',Malaysia:'MAS',Vanuatu:'VAN',
    'Papua New Guinea':'PNG','New Caledonia':'NCL','Quần đảo Solomon':'SOL',Tahiti:'TAH','Hàn Quốc':'KOR',
    'Nhật Bản':'JPN','Trung Quốc':'CHN',Pakistan:'PAK',Kuwait:'KUW',Nepal:'NEP','Ấn Độ':'IND',Afghanistan:'AFG',
    Maldives:'MDV',Bangladesh:'BAN','Sri Lanka':'SRI',Iraq:'IRQ',Jordan:'JOR',Iran:'IRN',Syria:'SYR',Uzbekistan:'UZB',
    Brazil:'BRA',Argentina:'ARG',Israel:'ISR',Uruguay:'URU',Paraguay:'PAR',Chile:'CHI',Peru:'PER',Bolivia:'BOL',Colombia:'COL'};
  const regional = {asean:['AFF Championship','ASEAN Championship'],ofc:['Oceania Nations Cup'],
    eaff:['EAFF Championship'],saff:['SAFF Cup'],waff:['WAFF Championship'],cafa:['CAFA Nations Cup']};

  function finalGames(it) {
    if (it.isClub) {
      return (window.CLUB_FINALS && window.CLUB_FINALS[it.id]) ||
        (window.EXTRA_CLUB_FINALS && window.EXTRA_CLUB_FINALS[it.id]) || [];
    }
    const round = isRoundRobinScore(it.score) || it.tour === 'eaff' || ['wc-1950', 'copa-1989', 'copa-1991'].includes(it.id);
    if (round) {
      const rr = getRoundRobinInfo(it);
      if (rr && rr.games.length) return rr.games;
    }
    const editions = it.tour==='worldcup' ? window.WC_MATCHES_DETAILS : window.CONTINENTAL_MATCHES_DETAILS?.[it.tour];
    const champ = it.champCode;
    const runner = runnerCodes[it.runnerVi];
    const games = Object.values(editions?.[keys[it.id]||it.year]?.matches || {}).filter(m=>{
      if (![m.hc,m.ac].includes(champ)) return false;
      const goals = m.hc===champ ? [m.hs,m.as] : [m.as,m.hs];
      return /^(final$|final round|chung kết)/i.test(m.st) && it.score.startsWith(goals.join('–'));
    });
    if (games.length) return games.sort((a,b)=>a.d.localeCompare(b.d)).slice(-1);
    const archive=window.NATION_H2H;
    const pair=archive?.pairs[[champ,runner].sort().join('|')] || [];
    const start=it.year+(it.id==='aff-2020'?1:0);
    const eligible=pair.filter(([date,,,,t])=>regional[it.tour]?.includes(archive.tournaments[t]) &&
      date>=start+'-01-01' && date<=(start+1)+'-03-31').reverse();
    const two = it.score.includes('2 lượt');
    const chosen=eligible.slice(two?-2:-1);
    if (!chosen.length || (two && chosen.length!==2)) return [];
    const totals=[0,0];
    const result=chosen.map(([d,hc,hs,as,t,pen,c,goals=[]])=>{
      const first=hc===champ;
      totals[first?0:1]+=hs;
      totals[first?1:0]+=as;
      const scorers=side=>goals.filter(g=>g[0]===side).map(([,name,min,kind])=>name+(min?' '+min+"'":'')+(kind===1?' (P)':kind===2?' (OG)':''));
      return {d,hc,ac:first?runner:champ,hs:String(hs),as:String(as),tour:archive.tournaments[t],c,
        hn:first?it.champVi:it.runnerVi,an:first?it.runnerVi:it.champVi,gh:scorers(0),ga:scorers(1),
        n:pen?it.champVi+' thắng luân lưu':''};
    });
    return round || it.score.startsWith(totals.join('–')) ? result : [];
  }

  async function showFinal(it,origin) {
    if (!it) return;
    const round = isRoundRobinScore(it.score) || it.tour === 'eaff' || ['wc-1950','copa-1989','copa-1991'].includes(it.id);
    if (!it.isClub && !round) {
      const runner=runnerCodes[it.runnerVi];
      if(window.FHDatabase?.isHttp&&it.champCode&&runner){
        await window.FHDatabase.ensureH2HPair(it.champCode,runner);
      }else if(!window.NATION_H2H){
        try{await window.loadFeature('versus')}catch{}
      }
      if(origin && !origin.isConnected)return;
    }
    const tour=tourMap.get(it.tour);
    const games=finalGames(it).slice();
    const aggregate=/2 lượt|sân khách/.test(it.score);
    const rrInfo = round ? getRoundRobinInfo(it) : null;
    if (!games.length) {
      const score=it.score.match(/^(\d+)–(\d+)/);
      games.push({hn:it.champVi,an:it.runnerVi,hc:it.isClub?'':it.champCode,ac:runnerCodes[it.runnerVi]||'',
        hs:score?.[1]||'',as:score?.[2]||'',c:it.host,summaryOnly:true});
    }
    const finalPayload = rrInfo ? { ...it, rrStandings: rrInfo.standings, rrPtsWin: rrInfo.ptsWin } : it;
    const matches=games.map((m,i)=>({
      ...m,finalInfo:finalPayload,competitionName:tour.name,icon:tour.icon,
      stageLabel:round
        ? `Lượt trận vòng tròn (${i + 1}/${games.length})`
        : games.length===3 && i===2
          ? 'Chung kết · Play-off phân định'
          : games.length>1
            ? 'Chung kết · Lượt '+(i+1)
            : aggregate ? 'Tổng tỷ số hai lượt' : 'Chung kết',
      w:m.w ?? (m.hs===m.as?-1:+m.hs>+m.as?0:1),
      n:m.n || (games.length===1 && !round ? it.score.replace(/^\d+–\d+\s*/,'').replace(/^\(|\)$/g,'') : ''),
      club:it.isClub,
      homeLogo:clubLogos[m.hn] || window.EarlierCrests?.[m.hn] || window.EXTRA_ARCHIVE_CLUB_LOGOS?.[m.hn] || window.CLUB_LOGOS_MAP?.[m.hn] || '',
      awayLogo:clubLogos[m.an] || window.EarlierCrests?.[m.an] || window.EXTRA_ARCHIVE_CLUB_LOGOS?.[m.an] || window.CLUB_LOGOS_MAP?.[m.an] || ''
    }));
    // For round-robin tournaments, open on the decisive match involving the champion (usually the last champion match)
    let startIdx = 0;
    if (round && matches.length > 1) {
      const runner = runnerCodes[it.runnerVi];
      let best = -1;
      for (let i = matches.length - 1; i >= 0; i--) {
        const codes = [normalizeFifaCode(matches[i].hc), normalizeFifaCode(matches[i].ac)];
        if (codes.includes(it.champCode) && runner && codes.includes(runner)) { best = i; break; }
      }
      if (best < 0) {
        for (let i = matches.length - 1; i >= 0; i--) {
          const codes = [normalizeFifaCode(matches[i].hc), normalizeFifaCode(matches[i].ac)];
          if (codes.includes(it.champCode)) { best = i; break; }
        }
      }
      if (best >= 0) startIdx = best;
    }
    const fromPhoto=origin && lb.contains(origin);
    if(fromPhoto)lb.classList.add('hidden');
    window.openNationMatch(matches,startIdx,()=>{
      if(fromPhoto){lb.classList.remove('hidden');document.body.style.overflow='hidden';}
      if(origin && origin.focus) origin.focus({preventScroll:true});
    });
  }

  function closeLb() {
    state.lightboxIdx = -1;
    lb.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function openLb(idx) {
    const list = getFiltered();
    if (!list.length) return;
    state.lightboxIdx = (idx + list.length) % list.length;
    const it = list[state.lightboxIdx];
    const t = tourMap.get(it.tour);
    const ck = getChampionKit(it.id);
    lbBody.innerHTML = `
      <div class="ch-lb-stage">
        ${renderVisualBox(it, t, true)}
      </div>
      <div class="ch-lb-info">
        <div class="ch-lb-top">
          <span class="ch-tour-pill" style="--tacc:${t ? t.accent : '#f5c451'}">${esc(t ? t.name : '')} ${esc(it.season)}</span>
          <span class="muted" ${it.host?'':'hidden'}>📍 Đăng cai: <strong>${esc(it.host)}</strong></span>
          <span class="muted">${state.lightboxIdx + 1} / ${list.length}</span>
        </div>
        <h3>${it.isClub && it.id!=='concacafcl-1978' ? clubCrestImg(it.clubLogo, it.champVi, 'ch-club-crest lg') : ''}${flagImg(it.champCode, it.champVi)} Vô địch: <span class="gold-text">${esc(it.champVi)}</span> <small>(Danh hiệu thứ ${it.titleNo})</small></h3>
        ${renderResultBox(it, true)}
        <p>${esc(it.story || (it.champVi + " · " + t.name + " " + it.season))}</p>
        ${ck ? `
          <div class="ch-lb-kit-card" data-open-kit="${esc(ck.kit.id)}" title="Bấm để mở chi tiết áo đấu & phóng to">
            <div class="ch-lb-kit-vis">
              <img loading="lazy" class="ch-kit-img ${ck.isCut ? 'is-cutout' : ''}" src="${esc(ck.imgSrc)}" alt="${esc(ck.kit.title)}" />
            </div>
            <div class="ch-lb-kit-meta">
              <span class="ch-kit-eyebrow">👕 Áo đấu vô địch trong Bộ sưu tập</span>
              <strong>${esc(ck.kit.title)}</strong>
              <small class="muted">Hãng sản xuất: ${esc(ck.kit.brandName || 'Đang cập nhật')} • ${ck.kit.season ? 'Mùa ' + esc(ck.kit.season) : 'Năm ' + ck.kit.year}</small>
            </div>
            <button type="button" class="btn-gold btn-sm ch-kit-open-btn" data-open-kit="${esc(ck.kit.id)}">Xem &amp; Zoom áo</button>
          </div>` : ''}
      </div>`;
    lb.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const detail = lbBody.querySelector('[data-final]');
    if (detail) detail.addEventListener('click', () => showFinal(it, detail));
    panel.scrollTop = 0;
    for (const {button, step} of arrows) {
      const item = list[(state.lightboxIdx + step + list.length) % list.length];
      const label = item.season + ' · ' + item.champVi;
      button.classList.toggle('hidden', list.length < 2);
      button.querySelector('.fsn-label').textContent = label;
      button.title = label;
      button.setAttribute('aria-label', (step < 0 ? 'Kỳ trước, ' : 'Kỳ sau, ') + label);
    }
    const kEl = lbBody.querySelector('[data-open-kit]');
    if (kEl) kEl.addEventListener('click', (e) => {
      e.stopPropagation();
      openChampKitDetail(kEl.dataset.openKit);
    });
  }

  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLb();
  });
  document.addEventListener('keydown', (e) => {
    if (lb.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') openLb(state.lightboxIdx - 1);
    else if (e.key === 'ArrowRight') openLb(state.lightboxIdx + 1);
  });

  function render() {
    const visTours = getVisibleTours();
    const list = getFiltered();
    const leaders = computeLeaderboard();
    const activeTourObj = tourMap.get(state.tour);
    const natCnt = tours.filter((t) => t.group !== 'club').length;
    const clubCnt = tours.filter((t) => t.group === 'club').length;
    const scopeTotalEditions = allItems.filter((x) => (state.scope === 'national' ? !x.isClub : state.scope === 'club' ? x.isClub : true)).length;

    const renderTourChip = (t) => {
      const years = allItems.filter((x) => x.tour === t.id).map((x) => parseInt(x.year, 10)).filter(Number.isFinite);
      const cnt = years.length;
      const cls = t.group === 'club' ? 'is-club' : 'is-nat';
      return `<button class="chip ${cls} ${state.tour === t.id ? 'active' : ''}" data-ctour="${esc(t.id)}"><i class="ch-chip-dot" aria-hidden="true"></i>${esc(t.short)} (${cnt} kỳ${cnt && !t.isClub ? ` · ${Math.min(...years)}–${Math.max(...years)}` : ''})</button>`;
    };
    const natVis = visTours.filter((t) => t.group !== 'club');
    const clubVis = visTours.filter((t) => t.group === 'club');
    const tourFiltersHtml = (state.scope === 'ALL' && natVis.length && clubVis.length)
      ? `
        <div class="ch-tour-group is-nat">
          <span class="ch-tg-label">ĐTQG (${natVis.length})</span>
          <div class="ch-tg-pills">
            <button class="chip is-all ${state.tour === 'ALL' ? 'active' : ''}" data-ctour="ALL">Tất cả (${scopeTotalEditions})</button>
            ${natVis.map(renderTourChip).join('')}
          </div>
        </div>
        <div class="ch-tour-group is-club">
          <span class="ch-tg-label">Cúp CLB (${clubVis.length})</span>
          <div class="ch-tg-pills">
            ${clubVis.map(renderTourChip).join('')}
          </div>
        </div>`
      : `
        <div class="ch-tour-group ${state.scope === 'club' ? 'is-club' : 'is-nat'}">
          <div class="ch-tg-pills">
            <button class="chip is-all ${state.tour === 'ALL' ? 'active' : ''}" data-ctour="ALL">Tất cả (${scopeTotalEditions})</button>
            ${visTours.map(renderTourChip).join('')}
          </div>
        </div>`;

    root.innerHTML = `
      <div class="ch-toolbar">
        <div class="ch-scope-row" id="chScopeTabs">
          <button class="seg-btn ${state.scope === 'ALL' ? 'active' : ''}" data-cscope="ALL">Tất cả (${tours.length} giải)</button>
          <button class="seg-btn ${state.scope === 'national' ? 'active' : ''}" data-cscope="national">Giải ĐTQG (${natCnt} giải)</button>
          <button class="seg-btn ${state.scope === 'club' ? 'active' : ''}" data-cscope="club">Cúp Câu lạc bộ (${clubCnt} giải — UCL, UEL, UECL, ACL, ACL2, Nam Mỹ...)</button>
        </div>

        <details class="mob-drop-list" ${window.innerWidth > 680 ? 'open' : ''}>
          <summary class="mob-drop-toggle">
            <span>Chọn giải đấu: <strong>${esc(activeTourObj ? activeTourObj.short : `Tất cả (${scopeTotalEditions})`)}</strong></span>
            <span class="mob-drop-arrow">▾</span>
          </summary>
          <div class="filter-group ch-tour-groups" id="chTourFilters">
            ${tourFiltersHtml}
          </div>
        </details>

        <div class="ch-controls-row">
          <div class="search-box ch-search">
            <span class="search-icon">🔍</span>
            <input type="text" id="chSearchInput" value="${esc(state.query)}" placeholder="Tìm đội vô địch, CLB, năm, cầu thủ (Real Madrid, PSG, Al-Ahli, Palmeiras, Việt Nam, 2026...)" autocomplete="off" />
          </div>
          <div class="mode-seg" id="chOrderSeg">
            <button class="seg-btn ${state.order === 'desc' ? 'active' : ''}" data-ord="desc">↓ Mới → Cũ</button>
            <button class="seg-btn ${state.order === 'asc' ? 'active' : ''}" data-ord="asc">↑ Cũ → Mới</button>
          </div>
          ${(state.nationFilter !== 'ALL' || state.query) ? `<button class="btn-ghost btn-sm" id="chResetBtn">↻ Đặt lại lọc</button>` : ''}
        </div>
      </div>

      <div class="ch-leaderboard">
        <div class="ch-lb-head">
          <strong>Bảng vàng thành tích ${activeTourObj ? activeTourObj.name : (state.scope === 'club' ? 'Các Cúp CLB' : state.scope === 'national' ? 'Các Cúp ĐTQG' : 'Tất cả giải đấu')}</strong>
          <small class="muted">(Bấm vào đội bóng để lọc các kỳ vô địch)</small>
        </div>
        <div class="ch-leaders-row" id="chLeadersRow">
          <button class="ch-leader-chip ${state.nationFilter === 'ALL' ? 'active' : ''}" data-ncode="ALL">Tất cả đội</button>
          ${leaders.map((l) => {
            const val = state.tour === 'ALL' ? l.count : l.maxTitleNo;
            return `
              <button class="ch-leader-chip ${state.nationFilter === l.key ? 'active' : ''}" data-ncode="${esc(l.key)}">
                ${l.isClub && l.clubLogo ? clubCrestImg(l.clubLogo, l.name, 'ch-leader-crest') : flagImg(l.code, l.name)}
                <span>${esc(l.name)}</span>
                <strong>${val} 🏆</strong>
              </button>`;
          }).join('')}
        </div>
      </div>

      ${list.length ? `
        <div class="ch-timeline" id="chTimeline">
          ${list.map((it, idx) => {
            const t = tourMap.get(it.tour);
            const ck = getChampionKit(it.id);
            return `
              <article class="ch-item" data-lb-idx="${idx}">
                <div class="ch-year-col">
                  <div class="ch-year-dot ${String(it.season).length>4?'long-season':''}" style="--tacc:${t ? t.accent : '#f5c451'}">${esc(it.season)}</div>
                  <div class="ch-year-line"></div>
                </div>
                <div class="ch-card">
                  ${renderVisualBox(it, t, false)}
                  <div class="ch-body">
                    <div class="ch-champ-row">
                      ${it.isClub && it.clubLogo && it.id!=='concacafcl-1978' ? clubCrestImg(it.clubLogo, it.champVi, 'ch-club-crest') : ''}
                      ${flagImg(it.champCode, it.champVi)}
                      <div>
                        <h3>${esc(it.champVi)}</h3>
                        <small class="muted" ${it.host?'':'hidden'}>📍 Đăng cai / Chung kết: ${esc(it.host)}</small>
                      </div>
                    </div>
                    ${renderResultBox(it, false)}
                    <p class="ch-story">${esc(it.story || (it.champVi + " · " + t.name + " " + it.season))}</p>
                    ${ck ? `
                      <div class="ch-kit-strip" data-open-kit="${esc(ck.kit.id)}" title="Bấm để xem chi tiết mẫu áo vô địch trong Bộ sưu tập">
                        <div class="ch-kit-thumb-box">
                          <img class="ch-kit-img ${ck.isCut ? 'is-cutout' : ''}" src="${esc(ck.imgSrc)}" alt="${esc(ck.kit.title)}" loading="lazy" />
                        </div>
                        <div class="ch-kit-info">
                          <span class="ch-kit-eyebrow">👕 Áo vô địch ${esc(it.season)} • ${esc(ck.kit.brandName || '')}</span>
                          <strong>${esc(ck.kit.title)}</strong>
                        </div>
                        <span class="ch-kit-cta">Xem áo ›</span>
                      </div>` : ''}
                  </div>
                </div>
              </article>`;
          }).join('')}
        </div>` : '<div class="empty-state"><h3>Không tìm thấy kỳ vô địch phù hợp</h3></div>'}
    `;

    // Bindings
    const scBox = root.querySelector('#chScopeTabs');
    if (scBox) {
      scBox.addEventListener('click', (e) => {
        const b = e.target.closest('.seg-btn');
        if (!b) return;
        state.scope = b.dataset.cscope;
        state.nationFilter = 'ALL';
        const vis = getVisibleTours();
        if (state.tour !== 'ALL' && !vis.some((t) => t.id === state.tour)) {
          state.tour = vis.length ? vis[0].id : 'ALL';
        }
        render();
        if (window.__kitRouter) {
          window.__kitRouter.setSubParams('champions', { tour: state.tour !== 'worldcup' ? state.tour : '' }, false);
        }
      });
    }
    const tBox = root.querySelector('#chTourFilters');
    if (tBox) {
      tBox.addEventListener('click', (e) => {
        const b = e.target.closest('.chip');
        if (!b) return;
        state.tour = b.dataset.ctour;
        state.nationFilter = 'ALL';
        render();
        if (window.__kitRouter) {
          window.__kitRouter.setSubParams('champions', { tour: state.tour !== 'worldcup' ? state.tour : '' }, false);
        }
      });
    }
    const lBox = root.querySelector('#chLeadersRow');
    if (lBox) {
      lBox.addEventListener('click', (e) => {
        const b = e.target.closest('.ch-leader-chip');
        if (!b) return;
        state.nationFilter = b.dataset.ncode;
        render();
      });
    }
    const oSeg = root.querySelector('#chOrderSeg');
    if (oSeg) {
      oSeg.addEventListener('click', (e) => {
        const b = e.target.closest('.seg-btn');
        if (!b) return;
        state.order = b.dataset.ord;
        render();
      });
    }
    const sIn = root.querySelector('#chSearchInput');
    if (sIn) {
      sIn.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.query = e.target.value;
        render();
        const ni = root.querySelector('#chSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }
    const rBtn = root.querySelector('#chResetBtn');
    if (rBtn) {
      rBtn.addEventListener('click', () => {
        state.query = '';
        state.nationFilter = 'ALL';
        render();
      });
    }
    const tl = root.querySelector('#chTimeline');
    if (tl) {
      tl.addEventListener('click', (e) => {
        const detail = e.target.closest('[data-final]');
        if (detail) {
          e.stopPropagation();
          return showFinal(allItems.find(it=>it.id===detail.dataset.final),detail);
        }
        const kitBtn = e.target.closest('[data-open-kit]');
        if (kitBtn) {
          e.stopPropagation();
          openChampKitDetail(kitBtn.dataset.openKit);
          return;
        }
        const item = e.target.closest('[data-lb-idx]');
        if (item) openLb(parseInt(item.dataset.lbIdx, 10));
      });
    }
  }

  window.__applyChampionsUrl = (sp) => {
    const t = sp.get('tour');
    if (t && (t === 'ALL' || tourMap.has(t))) {
      state.tour = t;
      const obj = tourMap.get(t);
      if (obj) state.scope = obj.group === 'club' ? 'club' : 'national';
      state.nationFilter = 'ALL';
      render();
    }
  };

  render();
})();
