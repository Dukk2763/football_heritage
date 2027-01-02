// ============================================================================
// GIAO DIỆN ĐỊNH GIÁ THỊ TRƯỜNG BÓNG ĐÁ THẾ GIỚI
// - Giá trị ĐTQG (211 đội -> bấm xem tổng, lọc theo tuyến & giá trị từng cầu thủ)
// - Giá trị CLB (1.135 CLB toàn cầu & V.League -> bấm xem tổng, lọc theo tuyến & từng cầu thủ)
// - Giá trị Cầu thủ (33.832 cầu thủ -> chân dung 100%, biểu đồ 5 năm, sắp xếp 2 chiều Tuổi / Đỉnh cao / Giá trị)
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('marketValueApp');
  if (!root) return;

  const PAGE_SIZE = 50;

  const state = {
    ready: false,
    loading: false,
    tab: 'nations', // nations | clubs | players
    q: '',
    confed: 'ALL',
    country: 'ALL',
    pos: 'ALL',
    ageBand: 'ALL',
    playerSortBy: 'value', // value | peak | age
    playerSortDir: 'desc', // desc | asc
    teamSortBy: 'total',   // total | avg
    teamSortDir: 'desc',   // desc | asc
    page: 1,
    modalKind: '', // 'nation' | 'club' | 'player'
    modalId: '',
    modalLine: 'ALL', // ALL | FW | MF | DF | GK
    backTeam: null // { kind: 'nation'|'club', id, name, line }
  };

  let db = null;
  let loadPromise = null;

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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

  const COUNTRY_KIT_PALETTES = {
    ARG: ['#38bdf8', '#f8fafc'], BRA: ['#facc15', '#15803d'], FRA: ['#1d4ed8', '#ef4444'],
    ENG: ['#f8fafc', '#1e3a8a'], ESP: ['#dc2626', '#facc15'], GER: ['#f8fafc', '#0f172a'],
    ITA: ['#2563eb', '#f8fafc'], POR: ['#b91c1c', '#15803d'], NED: ['#f97316', '#0f172a'],
    BEL: ['#dc2626', '#facc15'], CRO: ['#dc2626', '#f8fafc'], URU: ['#38bdf8', '#0f172a'],
    COL: ['#facc15', '#1d4ed8'], JPN: ['#1e40af', '#f8fafc'], KOR: ['#e11d48', '#0f172a'],
    MAR: ['#dc2626', '#15803d'], SEN: ['#16a34a', '#facc15'], USA: ['#1e3a8a', '#dc2626'],
    MEX: ['#15803d', '#dc2626'], VIE: ['#dc2626', '#facc15'], THA: ['#1d4ed8', '#f8fafc']
  };

  function buildPortraitSvgDataUri(code, pos) {
    const pal = COUNTRY_KIT_PALETTES[String(code || '').toUpperCase()] || (
      pos === 'GK' ? ['#d97706', '#fef3c7'] :
      pos === 'FW' ? ['#dc2626', '#fde68a'] :
      pos === 'DF' ? ['#2563eb', '#e0f2fe'] :
      ['#059669', '#d1fae5']
    );
    const [shirt, trim] = pal;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 180"><defs><radialGradient id="b" cx="50%" cy="34%" r="70%"><stop offset="0%" stop-color="#26354d"/><stop offset="100%" stop-color="#0d1526"/></radialGradient><linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${shirt}"/><stop offset="100%" stop-color="#0f172a"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient></defs><rect width="160" height="180" fill="url(#b)"/><circle cx="80" cy="62" r="52" fill="${shirt}" opacity="0.14"/><path d="M18 180 C20 136 44 120 80 120 C116 120 140 136 142 180 Z" fill="url(#k)"/><path d="M55 123 L80 146 L105 123 L97 119 L80 135 L63 119 Z" fill="${trim}" opacity="0.92"/><rect x="68" y="96" width="24" height="26" rx="10" fill="url(#s)"/><ellipse cx="80" cy="68" rx="27" ry="33" fill="url(#s)"/><ellipse cx="52.5" cy="70" rx="4" ry="7.5" fill="#94a3b8"/><ellipse cx="107.5" cy="70" rx="4" ry="7.5" fill="#94a3b8"/><path d="M53 62 C52 38 65 28 81 28 C98 28 109 39 107 62 C103 49 95 44 80 44 C65 44 57 49 53 62 Z" fill="#334155"/></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function parseRawPhoto(rawStr) {
    const s = String(rawStr || '');
    if (!s) return { verified: '', espnId: '' };
    if (s.startsWith('e:')) {
      return { verified: '', espnId: s.slice(2) };
    }
    if (s.startsWith('a:')) {
      const rest = s.slice(2);
      if (rest.includes('/')) {
        const [ver, pid] = rest.split('/');
        return { verified: `https://ratings-images-prod.pulse.ea.com/${ver}/full/player-portraits/p${pid}.png`, espnId: '' };
      }
      return { verified: `https://ratings-images-prod.pulse.ea.com/FC25/full/player-portraits/p${rest}.png`, espnId: '' };
    }
    if (s.startsWith('n:')) {
      return { verified: `https://www.national-football-teams.com/uploads/person_photos/${s.slice(2)}`, espnId: '' };
    }
    return { verified: s, espnId: '' };
  }

  function buildApiPortraitUrl(p, isFull) {
    const isFileProto = typeof location !== 'undefined' && location.protocol === 'file:';
    if (isFileProto) return buildPortraitSvgDataUri(p.countryCode, p.posGroup);
    const params = new URLSearchParams();
    params.set('id', p.id);
    params.set('name', p.name);
    params.set('code', p.countryCode || 'INT');
    params.set('pos', p.posGroup || 'MF');
    if (p.espnId) params.set('espn', p.espnId);
    if (isFull) params.set('full', '1');
    return `/api/player-photo?${params.toString()}`;
  }

  function renderPortraitImg(p, cls, isFull) {
    const apiUrl = buildApiPortraitUrl(p, isFull);
    const primary = p.verifiedPhoto || apiUrl;
    const altApi = p.verifiedPhoto ? apiUrl : '';
    return `<img class="${esc(cls || '')}" data-mv-portrait="1" src="${esc(primary)}" ${altApi ? `data-alt-api="${esc(altApi)}"` : ''} data-pcode="${esc(p.countryCode)}" data-ppos="${esc(p.posGroup)}" alt="${esc(p.name)}" loading="lazy" />`;
  }

  // Global resilient portrait fallback handler: Verified URL -> /api/player-photo -> SVG footballer portrait
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img || !img.matches || !img.matches('img[data-mv-portrait]')) return;
    if (img.dataset.altApi && !img.dataset.triedApi) {
      img.dataset.triedApi = '1';
      img.src = img.dataset.altApi;
      return;
    }
    if (!img.dataset.triedSvg) {
      img.dataset.triedSvg = '1';
      img.src = buildPortraitSvgDataUri(img.dataset.pcode, img.dataset.ppos);
    }
  }, true);

  function unpackLogo(s) {
    if (!s) return '';
    if (s.startsWith('e:')) return `https://a.espncdn.com/i/teamlogos/soccer/500/${s.slice(2)}.png`;
    return s;
  }

  function fmtEur(keur, fullVi) {
    const k = Number(keur) || 0;
    if (k >= 1000000) {
      const b = (k / 1000000).toFixed(2).replace('.', ',');
      const m = (k / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 1 });
      return fullVi ? `€${b} Tỷ (${m}M €)` : `€${b} Tỷ`;
    }
    if (k >= 1000) {
      const val = k / 1000;
      const digits = val >= 100 ? 1 : val >= 10 ? 1 : 2;
      const s = val.toLocaleString('vi-VN', { minimumFractionDigits: digits === 2 && val % 1 !== 0 ? 2 : 1, maximumFractionDigits: digits });
      return fullVi ? `€${s}M (${s} triệu €)` : `€${s}M`;
    }
    return fullVi ? `€${k.toLocaleString('vi-VN')}K (${k.toLocaleString('vi-VN')} nghìn €)` : `€${k.toLocaleString('vi-VN')}K`;
  }

  function flagImg(code, alt, cls) {
    if (!code || code === 'INT') return '';
    return `<img class="${cls || 'lg-flag'}" src="assets/nations/flags/${esc(code)}.webp" alt="${esc(alt || code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function getCountryNameVi(code) {
    if (!code || code === 'INT') return 'Quốc tế';
    if (db && db.nationByCode.has(code)) return db.nationByCode.get(code).name;
    if (window.FIFA_VI_OVERRIDE && window.FIFA_VI_OVERRIDE[code]) return window.FIFA_VI_OVERRIDE[code];
    return code;
  }

  const POS_LABEL = {
    GK: 'Thủ môn (GK)',
    DF: 'Hậu vệ (DF)',
    MF: 'Tiền vệ (MF)',
    FW: 'Tiền đạo (FW)'
  };

  const LINE_LABEL = {
    FW: 'Hàng công (FW)',
    MF: 'Tuyến giữa (MF)',
    DF: 'Hàng thủ (DF)',
    GK: 'Thủ môn (GK)'
  };

  function unpackDatabase() {
    if (db) return db;
    const raw = window.MARKET_VALUES_RAW;
    if (!raw) return null;

    const nationByCode = new Map();
    const nationById = new Map();
    const clubById = new Map();
    const playerById = new Map();

    const players = raw.players.map((r, idx) => {
      const ph = parseRawPhoto(r[11]);
      const idStr = String(r[0]);
      const inferredEspn = ph.espnId || (idStr.startsWith('ep-') ? idStr.slice(3) : '');
      const valK = Number(r[9]) || 0;
      const peakK = Number(r[10]) || valK;
      const hist = Array.isArray(r[12]) && r[12].length === 5
        ? r[12].map((v) => Number(v) || valK)
        : [valK, valK, valK, valK, valK];
      const p = {
        idx,
        rank: idx + 1,
        id: idStr,
        name: r[1],
        pos: r[2],
        posGroup: r[3],
        age: r[4],
        num: r[5],
        countryCode: r[6],
        clubId: r[7],
        clubName: r[8],
        valueKeur: valK,
        peakKeur: peakK,
        verifiedPhoto: ph.verified,
        espnId: inferredEspn,
        history5y: hist,
        searchKey: ''
      };
      playerById.set(p.id, p);
      return p;
    });

    const nations = raw.nations.map((r, idx) => {
      const nt = {
        rank: idx + 1,
        id: r[0],
        code: r[1],
        name: r[2],
        confed: r[3],
        fifaRank: r[4],
        crest: r[5],
        flag: `assets/nations/flags/${r[1]}.webp`,
        totalKeur: r[6],
        avgKeur: r[7],
        playerIndices: r[8] || [],
        searchKey: ''
      };
      nationById.set(nt.id, nt);
      nationByCode.set(nt.code, nt);
      return nt;
    });

    const clubs = raw.clubs.map((r, idx) => {
      const c = {
        rank: idx + 1,
        id: r[0],
        name: r[1],
        countryCode: r[2],
        leagueId: r[3],
        leagueName: r[4],
        logo: unpackLogo(r[5]),
        totalKeur: r[6],
        avgKeur: r[7],
        playerIndices: r[8] || [],
        searchKey: ''
      };
      clubById.set(c.id, c);
      return c;
    });

    const countryCounters = {};
    const clubCounters = {};
    const posCounters = { GK: 0, DF: 0, MF: 0, FW: 0 };

    for (const p of players) {
      const cName = nationByCode.get(p.countryCode)?.name || p.countryCode;
      p.countryVi = cName;
      p.clubLogo = p.clubId && clubById.has(p.clubId)
        ? clubById.get(p.clubId).logo
        : (window.getClubLogoUrl ? window.getClubLogoUrl(p.clubName) : '');
      countryCounters[p.countryCode] = (countryCounters[p.countryCode] || 0) + 1;
      p.countryRank = countryCounters[p.countryCode];
      if (p.clubId) {
        clubCounters[p.clubId] = (clubCounters[p.clubId] || 0) + 1;
        p.clubRank = clubCounters[p.clubId];
      } else {
        p.clubRank = 1;
      }
      posCounters[p.posGroup] = (posCounters[p.posGroup] || 0) + 1;
      p.posRank = posCounters[p.posGroup];
      p.searchKey = norm(`${p.name} ${p.countryCode} ${cName} ${p.clubName} ${p.pos}`);
    }

    for (const nt of nations) {
      const topP = nt.playerIndices.length ? players[nt.playerIndices[0]] : null;
      nt.topPlayer = topP;
      nt.searchKey = norm(`${nt.name} ${nt.code} ${nt.confed} ${topP ? topP.name : ''}`);
    }

    const clubCountryCounters = {};
    for (const c of clubs) {
      const topP = c.playerIndices.length ? players[c.playerIndices[0]] : null;
      c.topPlayer = topP;
      c.countryVi = nationByCode.get(c.countryCode)?.name || c.countryCode;
      clubCountryCounters[c.countryCode] = (clubCountryCounters[c.countryCode] || 0) + 1;
      c.countryClubRank = clubCountryCounters[c.countryCode];
      c.searchKey = norm(`${c.name} ${c.countryCode} ${c.countryVi} ${c.leagueName} ${c.leagueId} ${topP ? topP.name : ''}`);
    }

    db = {
      nations,
      clubs,
      players,
      nationById,
      nationByCode,
      clubById,
      playerById,
      countryTotals: countryCounters,
      posTotals: posCounters,
      clubCountryTotals: clubCountryCounters
    };
    state.ready = true;
    return db;
  }

  function ensureDataLoaded() {
    if (window.MARKET_VALUES_RAW) {
      unpackDatabase();
      return Promise.resolve(db);
    }
    if (loadPromise) return loadPromise;
    state.loading = true;
    render();
    loadPromise = new Promise((resolve, reject) => {
      if (typeof window.FHLoad === 'function' && document.getElementById('marketValuesBackup')) {
        window.FHLoad('marketValuesBackup')
          .then(() => {
            state.loading = false;
            resolve(unpackDatabase());
          })
          .catch(reject);
        return;
      }
      const s = document.createElement('script');
      s.src = 'market-values-data.js?v=20261216m16';
      s.onload = () => {
        state.loading = false;
        resolve(unpackDatabase());
      };
      s.onerror = (err) => {
        state.loading = false;
        reject(err);
      };
      document.head.appendChild(s);
    });
    return loadPromise;
  }

  // ---------------- MODAL CHI TIẾT ĐTQG / CLB / CẦU THỦ (ẤN RA NGOÀI ĐỂ ĐÓNG) ----------------
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop hidden';
  modal.id = 'marketValueModal';
  modal.innerHTML = `
    <div class="modal-panel lg-modal mv-modal">
      <div id="marketValueModalBody"></div>
    </div>
  `;
  document.body.appendChild(modal);
  const modalBody = modal.querySelector('#marketValueModalBody');

  function resetModalScroll() {
    const panel = modal.querySelector('.modal-panel');
    modal.scrollTop = 0;
    if (panel) panel.scrollTop = 0;
  }

  function syncUrl(replace = true) {
    if (state.overlayOnly || !window.__kitRouter) return;
    const params = { tab: state.tab };
    if (state.page > 1) params.page = String(state.page);
    if (state.modalKind && state.modalId) {
      params.kind = state.modalKind;
      params.id = state.modalId;
    }
    window.__kitRouter.setSubParams('market-value', params, replace);
  }

  function closeModal() {
    const wasOverlay = !!state.overlayOnly;
    state.overlayOnly = false;
    state.modalKind = '';
    state.modalId = '';
    state.modalLine = 'ALL';
    state.backTeam = null;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (!wasOverlay) syncUrl(true);
  }

  function restoreTeamScroll(scrollTop) {
    if (!Number.isFinite(scrollTop) || scrollTop <= 0) return;
    const panel = modal.querySelector('.modal-panel');
    if (panel) panel.scrollTop = scrollTop;
    modal.scrollTop = scrollTop;
  }

  function dismissOrBackModal() {
    if (state.modalKind === 'player' && state.backTeam) {
      const bt = state.backTeam;
      if (bt.kind === 'nation') {
        openNationModal(bt.id, bt.line || 'ALL', true);
        restoreTeamScroll(bt.scrollTop);
        return;
      }
      if (bt.kind === 'club') {
        openClubModal(bt.id, bt.line || 'ALL', true);
        restoreTeamScroll(bt.scrollTop);
        return;
      }
    }
    closeModal();
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) dismissOrBackModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      dismissOrBackModal();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      stepModalItem(delta);
    }
  });

  function getActiveListForKind(kind) {
    if (!db) return [];
    if (kind === 'nation') return getFilteredNations();
    if (kind === 'club') return getFilteredClubs();
    if (kind === 'player') {
      if (state.backTeam) {
        if (state.backTeam.kind === 'nation') {
          const nt = db.nationById.get(state.backTeam.id) || db.nationByCode.get(String(state.backTeam.id).toUpperCase());
          if (nt) {
            const sq = nt.playerIndices.map((idx) => db.players[idx]).filter(Boolean);
            return state.backTeam.line && state.backTeam.line !== 'ALL' ? sq.filter((p) => p.posGroup === state.backTeam.line) : sq;
          }
        } else if (state.backTeam.kind === 'club') {
          const c = db.clubById.get(state.backTeam.id);
          if (c) {
            const sq = c.playerIndices.map((idx) => db.players[idx]).filter(Boolean);
            return state.backTeam.line && state.backTeam.line !== 'ALL' ? sq.filter((p) => p.posGroup === state.backTeam.line) : sq;
          }
        }
      }
      return getFilteredPlayers();
    }
    return [];
  }

  function stepModalItem(delta) {
    if (!db || !state.modalKind || !state.modalId) return;
    const list = getActiveListForKind(state.modalKind);
    const fallback = state.modalKind === 'nation' ? db.nations : state.modalKind === 'club' ? db.clubs : db.players;
    const seq = list.some((x) => x.id === state.modalId) ? list : fallback;
    const idx = seq.findIndex((x) => x.id === state.modalId);
    if (idx < 0 || !seq.length) return;
    const next = seq[(idx + delta + seq.length) % seq.length];
    if (state.modalKind === 'nation') openNationModal(next.id, 'ALL');
    else if (state.modalKind === 'club') openClubModal(next.id, 'ALL');
    else if (state.modalKind === 'player') openPlayerModal(next.id, state.backTeam);
  }

  function buildLineBreakdown(squadPlayers, totalKeur) {
    const groups = [
      { key: 'FW', label: 'Hàng công (FW)', sum: 0, cnt: 0 },
      { key: 'MF', label: 'Tuyến giữa (MF)', sum: 0, cnt: 0 },
      { key: 'DF', label: 'Hàng thủ (DF)', sum: 0, cnt: 0 },
      { key: 'GK', label: 'Thủ môn (GK)', sum: 0, cnt: 0 }
    ];
    const map = Object.fromEntries(groups.map((g) => [g.key, g]));
    for (const p of squadPlayers) {
      const g = map[p.posGroup] || map.MF;
      g.sum += p.valueKeur;
      g.cnt++;
    }
    return groups.map((g) => ({
      ...g,
      pct: totalKeur > 0 ? Math.round((g.sum / totalKeur) * 100) : 0
    }));
  }

  function openNationModal(idOrCode, keepLine, skipScrollReset) {
    if (!db) return;
    const nt = db.nationById.get(idOrCode) || db.nationByCode.get(String(idOrCode).toUpperCase());
    if (!nt) return;
    state.modalKind = 'nation';
    state.modalId = nt.id;
    state.modalLine = keepLine || 'ALL';
    state.backTeam = null;

    const squad = nt.playerIndices.map((idx) => db.players[idx]).filter(Boolean);
    const visibleSquad = state.modalLine === 'ALL'
      ? squad
      : squad.filter((p) => p.posGroup === state.modalLine);
    const topVal = squad[0]?.valueKeur || 1;
    const lines = buildLineBreakdown(squad, nt.totalKeur);
    const confedRank = db.nations.filter((x) => x.confed === nt.confed && x.rank <= nt.rank).length;
    const confedTotal = db.nations.filter((x) => x.confed === nt.confed).length;
    const avgAge = squad.length ? (squad.reduce((s, p) => s + p.age, 0) / squad.length).toFixed(1).replace('.', ',') : '—';

    if (!skipScrollReset) resetModalScroll();
    modalBody.innerHTML = `
      <div class="mv-md-wrap">
        <div class="mv-md-banner">
          <div class="mv-md-identity">
            <div class="mv-md-crest-wrap">
              <img class="mv-md-crest" src="${esc(nt.crest || nt.flag)}" alt="${esc(nt.name)}" onerror="this.src='${esc(nt.flag)}'" />
              <img class="mv-md-mini-flag" src="${esc(nt.flag)}" alt="${esc(nt.code)}" />
            </div>
            <div>
              <div class="mv-md-eyebrow">ĐỊNH GIÁ ĐỘI TUYỂN QUỐC GIA</div>
              <h2>${esc(nt.name)} <span class="mv-code-pill">${esc(nt.code)}</span></h2>
              <div class="mv-md-sub">
                <span>Hạng định giá thế giới: <strong>#${nt.rank} / 211</strong></span>
                <span>·</span>
                <span>${esc(nt.confed)}: <strong>#${confedRank} / ${confedTotal}</strong></span>
                <span>·</span>
                <span>Hạng FIFA: <strong>#${nt.fifaRank}</strong></span>
              </div>
            </div>
          </div>
          <div class="mv-md-total-box">
            <small>TỔNG GIÁ TRỊ ĐỘI HÌNH (${squad.length} CẦU THỦ)</small>
            <strong>${esc(fmtEur(nt.totalKeur, false))}</strong>
            <span>Trung bình: ${esc(fmtEur(nt.avgKeur, false))} / cầu thủ · Tuổi TB: ${avgAge}</span>
          </div>
        </div>

        <div class="mv-line-grid" role="group" aria-label="Lọc cầu thủ theo tuyến">
          ${lines.map((l) => `
            <button type="button" class="mv-line-card is-clickable ${state.modalLine === l.key ? 'active' : ''}" data-mv-modal-line="${esc(l.key)}" aria-pressed="${state.modalLine === l.key}">
              <div class="mv-line-top">
                <span>${esc(l.label)} <em>(${l.cnt})</em></span>
                <strong>${esc(fmtEur(l.sum, false))}</strong>
              </div>
              <div class="mv-line-bar"><div style="width:${Math.max(4, l.pct)}%"></div></div>
              <small>${l.pct}% tổng giá trị ĐTQG · ${state.modalLine === l.key ? 'Đang lọc (ấn để bỏ lọc)' : 'Ấn để xem cầu thủ'}</small>
            </button>
          `).join('')}
        </div>

        <div class="mv-md-roster-sec">
          <div class="mv-md-roster-head">
            <h3>Bảng Giá Trị Cầu Thủ ĐTQG ${esc(nt.name)}${state.modalLine !== 'ALL' ? ` — ${esc(LINE_LABEL[state.modalLine])} (${visibleSquad.length})` : ` (${squad.length})`}</h3>
            <div class="mv-roster-head-actions">
              ${state.modalLine !== 'ALL' ? `<button type="button" class="chip sm active" data-mv-modal-line="ALL">Hiện tất cả (${squad.length})</button>` : '<small>Ấn vào từng tuyến ở trên để lọc · Ấn vào cầu thủ để xem hồ sơ</small>'}
            </div>
          </div>
          <div class="mv-roster-list">
            ${visibleSquad.length ? visibleSquad.map((p, i) => {
              const pct = Math.max(5, Math.round((p.valueKeur / topVal) * 100));
              const rankInTeam = state.modalLine === 'ALL' ? (i + 1) : (squad.indexOf(p) + 1);
              return `
                <button type="button" class="mv-roster-row" data-open-mv-player="${esc(p.id)}">
                  <span class="mv-r-rank ${rankInTeam <= 3 ? 'is-top' : ''}">#${rankInTeam}</span>
                  <span class="mv-r-avatar">
                    ${renderPortraitImg(p, '', true)}
                  </span>
                  <span class="mv-r-main">
                    <strong>${esc(p.name)} <span class="mv-pos-tag pos-${esc(p.posGroup.toLowerCase())}">${esc(p.pos)}</span></strong>
                    <small>
                      ${p.clubLogo ? `<img class="mv-inline-logo" src="${esc(p.clubLogo)}" alt="" loading="lazy" onerror="this.style.display='none'" />` : ''}
                      <span>${esc(p.clubName || 'CLB Quốc nội')}</span> · <span>${p.age} tuổi</span> · <span>Hạng TG #${p.rank.toLocaleString('vi-VN')}</span>
                    </small>
                  </span>
                  <span class="mv-r-val">
                    <strong>${esc(fmtEur(p.valueKeur, false))}</strong>
                    <span class="mv-mini-bar"><i style="width:${pct}%"></i></span>
                  </span>
                </button>
              `;
            }).join('') : `<div class="empty-state"><p class="muted">Không có cầu thủ ở tuyến này.</p></div>`}
          </div>
        </div>
      </div>
    `;

    modalBody.querySelectorAll('[data-mv-modal-line]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.dataset.mvModalLine;
        const nextLine = key === 'ALL' || state.modalLine === key ? 'ALL' : key;
        openNationModal(nt.id, nextLine, true);
      });
    });

    modalBody.querySelectorAll('[data-open-mv-player]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const panel = modal.querySelector('.modal-panel');
        const savedScroll = Math.max(modal.scrollTop || 0, panel ? panel.scrollTop : 0);
        openPlayerModal(btn.dataset.openMvPlayer, { kind: 'nation', id: nt.id, name: `ĐTQG ${nt.name}`, line: state.modalLine, scrollTop: savedScroll });
      });
    });

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (!skipScrollReset) resetModalScroll();
    syncUrl(true);
  }

  function openClubModal(clubId, keepLine, skipScrollReset) {
    if (!db) return;
    const c = db.clubById.get(clubId);
    if (!c) return;
    state.modalKind = 'club';
    state.modalId = c.id;
    state.modalLine = keepLine || 'ALL';
    state.backTeam = null;

    const squad = c.playerIndices.map((idx) => db.players[idx]).filter(Boolean);
    const visibleSquad = state.modalLine === 'ALL'
      ? squad
      : squad.filter((p) => p.posGroup === state.modalLine);
    const topVal = squad[0]?.valueKeur || 1;
    const lines = buildLineBreakdown(squad, c.totalKeur);
    const countryClubTotal = db.clubCountryTotals[c.countryCode] || 1;
    const avgAge = squad.length ? (squad.reduce((s, p) => s + p.age, 0) / squad.length).toFixed(1).replace('.', ',') : '—';

    if (!skipScrollReset) resetModalScroll();
    modalBody.innerHTML = `
      <div class="mv-md-wrap">
        <div class="mv-md-banner">
          <div class="mv-md-identity">
            <div class="mv-md-crest-wrap">
              ${c.logo
                ? `<img class="mv-md-crest" src="${esc(c.logo)}" alt="${esc(c.name)}" onerror="this.style.opacity='0.2'" />`
                : `<div class="mv-md-crest-fallback">${esc(c.name.slice(0, 3).toUpperCase())}</div>`}
              ${flagImg(c.countryCode, c.countryVi, 'mv-md-mini-flag')}
            </div>
            <div>
              <div class="mv-md-eyebrow">ĐỊNH GIÁ CÂU LẠC BỘ</div>
              <h2>${esc(c.name)}</h2>
              <div class="mv-md-sub">
                <span>Hạng CLB thế giới: <strong>#${c.rank.toLocaleString('vi-VN')} / ${db.clubs.length.toLocaleString('vi-VN')}</strong></span>
                <span>·</span>
                <span>${flagImg(c.countryCode, c.countryVi)} Hạng tại ${esc(c.countryVi)}: <strong>#${c.countryClubRank} / ${countryClubTotal}</strong></span>
                ${c.leagueName ? `<span>·</span><span>${esc(c.leagueName)}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="mv-md-total-box">
            <small>TỔNG GIÁ TRỊ ĐỘI HÌNH CLB (${squad.length} CẦU THỦ)</small>
            <strong>${esc(fmtEur(c.totalKeur, false))}</strong>
            <span>Trung bình: ${esc(fmtEur(c.avgKeur, false))} / cầu thủ · Tuổi TB: ${avgAge}</span>
          </div>
        </div>

        <div class="mv-line-grid" role="group" aria-label="Lọc cầu thủ theo tuyến">
          ${lines.map((l) => `
            <button type="button" class="mv-line-card is-clickable ${state.modalLine === l.key ? 'active' : ''}" data-mv-modal-line="${esc(l.key)}" aria-pressed="${state.modalLine === l.key}">
              <div class="mv-line-top">
                <span>${esc(l.label)} <em>(${l.cnt})</em></span>
                <strong>${esc(fmtEur(l.sum, false))}</strong>
              </div>
              <div class="mv-line-bar"><div style="width:${Math.max(4, l.pct)}%"></div></div>
              <small>${l.pct}% tổng giá trị CLB · ${state.modalLine === l.key ? 'Đang lọc (ấn để bỏ lọc)' : 'Ấn để xem cầu thủ'}</small>
            </button>
          `).join('')}
        </div>

        <div class="mv-md-roster-sec">
          <div class="mv-md-roster-head">
            <h3>Bảng Giá Trị Cầu Thủ CLB ${esc(c.name)}${state.modalLine !== 'ALL' ? ` — ${esc(LINE_LABEL[state.modalLine])} (${visibleSquad.length})` : ` (${squad.length})`}</h3>
            <div class="mv-roster-head-actions">
              ${state.modalLine !== 'ALL' ? `<button type="button" class="chip sm active" data-mv-modal-line="ALL">Hiện tất cả (${squad.length})</button>` : '<small>Ấn vào từng tuyến ở trên để lọc · Ấn vào cầu thủ để xem hồ sơ</small>'}
            </div>
          </div>
          <div class="mv-roster-list">
            ${visibleSquad.length ? visibleSquad.map((p, i) => {
              const pct = Math.max(5, Math.round((p.valueKeur / topVal) * 100));
              const rankInTeam = state.modalLine === 'ALL' ? (i + 1) : (squad.indexOf(p) + 1);
              return `
                <button type="button" class="mv-roster-row" data-open-mv-player="${esc(p.id)}">
                  <span class="mv-r-rank ${rankInTeam <= 3 ? 'is-top' : ''}">#${rankInTeam}</span>
                  <span class="mv-r-avatar">
                    ${renderPortraitImg(p, '', true)}
                  </span>
                  <span class="mv-r-main">
                    <strong>${p.num ? `<span class="mv-num-chip">#${esc(p.num)}</span> ` : ''}${esc(p.name)} <span class="mv-pos-tag pos-${esc(p.posGroup.toLowerCase())}">${esc(p.pos)}</span></strong>
                    <small>
                      ${flagImg(p.countryCode, p.countryVi)}
                      <span>${esc(p.countryVi)}</span> · <span>${p.age} tuổi</span> · <span>Hạng TG #${p.rank.toLocaleString('vi-VN')}</span>
                    </small>
                  </span>
                  <span class="mv-r-val">
                    <strong>${esc(fmtEur(p.valueKeur, false))}</strong>
                    <span class="mv-mini-bar"><i style="width:${pct}%"></i></span>
                  </span>
                </button>
              `;
            }).join('') : `<div class="empty-state"><p class="muted">Không có cầu thủ ở tuyến này.</p></div>`}
          </div>
        </div>
      </div>
    `;

    modalBody.querySelectorAll('[data-mv-modal-line]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.dataset.mvModalLine;
        const nextLine = key === 'ALL' || state.modalLine === key ? 'ALL' : key;
        openClubModal(c.id, nextLine, true);
      });
    });

    modalBody.querySelectorAll('[data-open-mv-player]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const panel = modal.querySelector('.modal-panel');
        const savedScroll = Math.max(modal.scrollTop || 0, panel ? panel.scrollTop : 0);
        openPlayerModal(btn.dataset.openMvPlayer, { kind: 'club', id: c.id, name: `CLB ${c.name}`, line: state.modalLine, scrollTop: savedScroll });
      });
    });

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (!skipScrollReset) resetModalScroll();
    syncUrl(true);
  }

  function renderPlayer5YearChart(p) {
    const years = [2022, 2023, 2024, 2025, 2026];
    const vals = Array.isArray(p.history5y) && p.history5y.length === 5
      ? p.history5y
      : [p.valueKeur, p.valueKeur, p.valueKeur, p.valueKeur, p.valueKeur];

    const maxV = Math.max(...vals, 25);
    const minV = Math.min(...vals, 0);
    const span = Math.max(maxV * 0.25, maxV - minV * 0.65, 25);
    const baseMin = Math.max(0, maxV - span * 1.12);
    const topMax = maxV + span * 0.16;
    const denom = Math.max(1, topMax - baseMin);

    const W = 680;
    const H = 198;
    const padX = 62;
    const topY = 34;
    const botY = 148;
    const plotH = botY - topY;
    const stepX = (W - padX * 2) / (years.length - 1);

    const pts = vals.map((v, idx) => {
      const x = Math.round(padX + idx * stepX);
      const y = Math.round(botY - ((v - baseMin) / denom) * plotH);
      return { x, y, v, year: years[idx], ageAtYear: Math.max(14, p.age - (4 - idx)) };
    });

    const polyPoints = pts.map((pt) => `${pt.x},${pt.y}`).join(' ');
    const areaPath = `M ${pts[0].x} ${botY} ` + pts.map((pt) => `L ${pt.x} ${pt.y}`).join(' ') + ` L ${pts[pts.length - 1].x} ${botY} Z`;

    const delta = vals[4] - vals[0];
    const pctDelta = vals[0] > 0 ? Math.round((delta / vals[0]) * 100) : 0;
    let deltaHtml = '<span class="mv-chart-delta is-flat">Ổn định (2022 – 2026)</span>';
    if (delta > 0) {
      deltaHtml = `<span class="mv-chart-delta is-up">+${esc(fmtEur(delta, false))} (+${pctDelta.toLocaleString('vi-VN')}% sau 5 năm)</span>`;
    } else if (delta < 0) {
      deltaHtml = `<span class="mv-chart-delta is-down">-${esc(fmtEur(Math.abs(delta), false))} (${pctDelta.toLocaleString('vi-VN')}% sau 5 năm)</span>`;
    }

    const peak5y = Math.max(...vals);

    return `
      <div class="mv-chart-card">
        <div class="mv-chart-head">
          <div>
            <strong>Biến động giá trị thị trường 5 năm (2022 – 2026)</strong>
            <small>Đỉnh 5 năm: ${esc(fmtEur(peak5y, false))} · Hiện tại: ${esc(fmtEur(vals[4], false))}</small>
          </div>
          ${deltaHtml}
        </div>
        <div class="mv-chart-svg-wrap">
          <svg class="mv-chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ biến động giá trị 5 năm của ${esc(p.name)}">
            <defs>
              <linearGradient id="mvAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#10b981" stop-opacity="0.34" />
                <stop offset="100%" stop-color="#10b981" stop-opacity="0.02" />
              </linearGradient>
              <linearGradient id="mvLineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#38bdf8" />
                <stop offset="55%" stop-color="#10b981" />
                <stop offset="100%" stop-color="#f5c451" />
              </linearGradient>
            </defs>

            <line class="mv-chart-grid" x1="${padX - 18}" y1="${topY}" x2="${W - padX + 18}" y2="${topY}" />
            <line class="mv-chart-grid" x1="${padX - 18}" y1="${Math.round((topY + botY) / 2)}" x2="${W - padX + 18}" y2="${Math.round((topY + botY) / 2)}" />
            <line class="mv-chart-axis" x1="${padX - 18}" y1="${botY}" x2="${W - padX + 18}" y2="${botY}" />

            <path d="${areaPath}" fill="url(#mvAreaGrad)" />
            <polyline points="${polyPoints}" fill="none" stroke="url(#mvLineGrad)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />

            ${pts.map((pt, idx) => {
              const isCurrent = idx === pts.length - 1;
              const isPeak = pt.v === peak5y;
              return `
                <g class="mv-chart-pt ${isCurrent ? 'is-cur' : ''} ${isPeak ? 'is-peak' : ''}">
                  <line class="mv-chart-drop" x1="${pt.x}" y1="${pt.y}" x2="${pt.x}" y2="${botY}" />
                  <circle cx="${pt.x}" cy="${pt.y}" r="${isCurrent ? 6.5 : 5}" class="mv-chart-dot" />
                  <text x="${pt.x}" y="${Math.max(15, pt.y - 12)}" text-anchor="middle" class="mv-chart-val">${esc(fmtEur(pt.v, false))}</text>
                  <text x="${pt.x}" y="${botY + 21}" text-anchor="middle" class="mv-chart-yr">${pt.year}</text>
                  <text x="${pt.x}" y="${botY + 37}" text-anchor="middle" class="mv-chart-age">${pt.ageAtYear} tuổi</text>
                </g>
              `;
            }).join('')}
          </svg>
        </div>
      </div>
    `;
  }

  function openPlayerModal(playerId, fromTeam) {
    if (!db) return;
    const p = db.playerById.get(playerId);
    if (!p) return;
    state.modalKind = 'player';
    state.modalId = p.id;
    state.backTeam = fromTeam || null;

    const nt = db.nationByCode.get(p.countryCode) || null;
    const club = p.clubId ? db.clubById.get(p.clubId) : null;
    const countryTotal = db.countryTotals[p.countryCode] || 1;
    const posTotal = db.posTotals[p.posGroup] || 1;
    const clubPlayerCount = club ? club.playerIndices.length : 0;
    const ntSharePct = nt && nt.totalKeur > 0 ? Math.min(100, ((p.valueKeur / nt.totalKeur) * 100)).toFixed(1).replace('.', ',') : null;
    const clubSharePct = club && club.totalKeur > 0 ? Math.min(100, ((p.valueKeur / club.totalKeur) * 100)).toFixed(1).replace('.', ',') : null;

    resetModalScroll();
    modalBody.innerHTML = `
      <div class="mv-md-wrap mv-player-profile">
        <div class="mv-p-hero">
          <div class="mv-p-photo-box">
            ${renderPortraitImg(p, '', true)}
            <span class="mv-pos-tag pos-${esc(p.posGroup.toLowerCase())} mv-p-pos-float">${esc(p.pos)}</span>
          </div>

          <div class="mv-p-info">
            <div class="mv-md-eyebrow">HỒ SƠ ĐỊNH GIÁ CẦU THỦ</div>
            <h2>${p.num ? `<span class="mv-num-chip lg">#${esc(p.num)}</span> ` : ''}${esc(p.name)}</h2>
            <div class="mv-md-sub">
              <span>${flagImg(p.countryCode, p.countryVi)} <strong>${esc(p.countryVi)}</strong></span>
              <span>·</span>
              <span><strong>${p.age} tuổi</strong></span>
              <span>·</span>
              <span>Vị trí: <strong>${esc(POS_LABEL[p.posGroup] || p.pos)}</strong></span>
            </div>

            <div class="mv-p-price-strip">
              <div class="mv-p-price-main">
                <small>GIÁ TRỊ THỊ TRƯỜNG</small>
                <strong>${esc(fmtEur(p.valueKeur, true))}</strong>
              </div>
              <div class="mv-p-price-peak">
                <small>ĐỈNH CAO SỰ NGHIỆP</small>
                <strong>${esc(fmtEur(p.peakKeur, false))}</strong>
              </div>
            </div>
          </div>
        </div>

        ${renderPlayer5YearChart(p)}

        <div class="mv-p-ranks-grid">
          <div class="mv-rank-box">
            <small>Xếp hạng Toàn thế giới</small>
            <strong>#${p.rank.toLocaleString('vi-VN')}</strong>
            <span>trên ${db.players.length.toLocaleString('vi-VN')} cầu thủ</span>
          </div>
          <div class="mv-rank-box">
            <small>${flagImg(p.countryCode, p.countryVi)} Xếp hạng theo Quốc tịch</small>
            <strong>#${p.countryRank.toLocaleString('vi-VN')}</strong>
            <span>tại ${esc(p.countryVi)} (${countryTotal.toLocaleString('vi-VN')} cầu thủ)</span>
          </div>
          <div class="mv-rank-box">
            <small>Xếp hạng nhóm ${esc(p.posGroup)}</small>
            <strong>#${p.posRank.toLocaleString('vi-VN')}</strong>
            <span>trên ${posTotal.toLocaleString('vi-VN')} ${esc(POS_LABEL[p.posGroup] || p.posGroup)}</span>
          </div>
          <div class="mv-rank-box">
            <small>Thứ hạng trong CLB</small>
            <strong>${club ? `#${p.clubRank}` : '—'}</strong>
            <span>${club ? `tại ${esc(club.name)} (${clubPlayerCount} cầu thủ)` : esc(p.clubName || 'CLB chủ quản')}</span>
          </div>
        </div>

        <div class="mv-p-teams-grid">
          ${club ? `
            <button type="button" class="mv-team-jump-card" data-jump-mv-club="${esc(club.id)}">
              <div class="mv-tj-left">
                ${club.logo
                  ? `<img src="${esc(club.logo)}" alt="${esc(club.name)}" loading="lazy" />`
                  : `<span class="mv-crest-txt">${esc(club.name.slice(0, 3).toUpperCase())}</span>`}
                <div>
                  <small>CLB CHỦ QUẢN</small>
                  <strong>${esc(club.name)}</strong>
                  <span>Tổng giá trị CLB: <b>${esc(fmtEur(club.totalKeur, false))}</b> (Hạng #${club.rank.toLocaleString('vi-VN')})${clubSharePct ? ` · Chiếm ${clubSharePct}% CLB` : ''}</span>
                </div>
              </div>
              <span class="mv-tj-cta">Xem cả CLB →</span>
            </button>
          ` : p.clubName ? `
            <div class="mv-team-jump-card is-static">
              <div class="mv-tj-left">
                ${p.clubLogo
                  ? `<img src="${esc(p.clubLogo)}" alt="${esc(p.clubName)}" loading="lazy" />`
                  : `<span class="mv-crest-txt">${esc(p.clubName.slice(0, 3).toUpperCase())}</span>`}
                <div>
                  <small>CLB CHỦ QUẢN</small>
                  <strong>${esc(p.clubName)}</strong>
                  <span>Quốc tịch thi đấu: ${esc(p.countryVi)}</span>
                </div>
              </div>
            </div>
          ` : ''}

          ${nt ? `
            <button type="button" class="mv-team-jump-card" data-jump-mv-nation="${esc(nt.id)}">
              <div class="mv-tj-left">
                <img src="${esc(nt.flag)}" alt="${esc(nt.name)}" class="is-flag" loading="lazy" />
                <div>
                  <small>ĐỘI TUYỂN QUỐC GIA (${esc(nt.code)})</small>
                  <strong>ĐTQG ${esc(nt.name)}</strong>
                  <span>Tổng giá trị ĐTQG: <b>${esc(fmtEur(nt.totalKeur, false))}</b> (Hạng #${nt.rank}/211)${ntSharePct ? ` · Tương đương ${ntSharePct}% ĐTQG` : ''}</span>
                </div>
              </div>
              <span class="mv-tj-cta">Xem ĐTQG →</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;

    modalBody.querySelector('[data-jump-mv-club]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openClubModal(e.currentTarget.dataset.jumpMvClub, 'ALL');
    });

    modalBody.querySelector('[data-jump-mv-nation]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openNationModal(e.currentTarget.dataset.jumpMvNation, 'ALL');
    });

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    resetModalScroll();
    syncUrl(true);
  }

  // ---------------- FILTERS, 2-WAY SORTING & PAGINATION ----------------
  function sortTeamsList(list) {
    if (state.teamSortBy === 'total' && state.teamSortDir === 'desc') return list;
    const mul = state.teamSortDir === 'asc' ? 1 : -1;
    return [...list].sort((a, b) => {
      const va = state.teamSortBy === 'avg' ? a.avgKeur : a.totalKeur;
      const vb = state.teamSortBy === 'avg' ? b.avgKeur : b.totalKeur;
      if (va !== vb) return (va - vb) * mul;
      return a.rank - b.rank;
    });
  }

  function getFilteredNations() {
    if (!db) return [];
    const q = norm(state.q);
    const filtered = db.nations.filter((nt) => {
      if (state.confed !== 'ALL' && nt.confed !== state.confed) return false;
      if (q && !nt.searchKey.includes(q)) return false;
      return true;
    });
    return sortTeamsList(filtered);
  }

  function getFilteredClubs() {
    if (!db) return [];
    const q = norm(state.q);
    const filtered = db.clubs.filter((c) => {
      if (state.country !== 'ALL' && c.countryCode !== state.country) return false;
      if (q && !c.searchKey.includes(q)) return false;
      return true;
    });
    return sortTeamsList(filtered);
  }

  function getFilteredPlayers() {
    if (!db) return [];
    const q = norm(state.q);
    const filtered = db.players.filter((p) => {
      if (state.pos !== 'ALL' && p.posGroup !== state.pos) return false;
      if (state.country !== 'ALL' && p.countryCode !== state.country) return false;
      if (state.ageBand === 'u21' && p.age > 21) return false;
      if (state.ageBand === 'u23' && p.age > 23) return false;
      if (state.ageBand === 'prime' && (p.age < 24 || p.age > 29)) return false;
      if (state.ageBand === 'vet' && p.age < 30) return false;
      if (q && !p.searchKey.includes(q)) return false;
      return true;
    });

    if (state.playerSortBy === 'value' && state.playerSortDir === 'desc') {
      return filtered;
    }
    const mul = state.playerSortDir === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const va = state.playerSortBy === 'age'
        ? a.age
        : state.playerSortBy === 'peak'
          ? a.peakKeur
          : a.valueKeur;
      const vb = state.playerSortBy === 'age'
        ? b.age
        : state.playerSortBy === 'peak'
          ? b.peakKeur
          : b.valueKeur;
      if (va !== vb) return (va - vb) * mul;
      return b.valueKeur - a.valueKeur || a.rank - b.rank;
    });
  }

  function renderSortTh(colKey, label, isNum, isPlayerTab) {
    const curBy = isPlayerTab ? state.playerSortBy : state.teamSortBy;
    const curDir = isPlayerTab ? state.playerSortDir : state.teamSortDir;
    const active = curBy === colKey;
    const arrow = active ? (curDir === 'desc' ? '↓' : '↑') : '⇅';
    const dirTitle = active
      ? (curDir === 'desc' ? 'Đang xếp Cao → Thấp (ấn để xếp Thấp → Cao)' : 'Đang xếp Thấp → Cao (ấn để xếp Cao → Thấp)')
      : 'Ấn để sắp xếp Cao → Thấp / Thấp → Cao';
    return `
      <th class="${isNum ? 'num ' : ''}mv-th-sortable">
        <button type="button" class="mv-sort-btn ${active ? 'active' : ''}" data-mv-sort="${esc(colKey)}" data-mv-sort-scope="${isPlayerTab ? 'player' : 'team'}" title="${esc(dirTitle)}">
          <span>${esc(label)}</span>
          <em class="mv-sort-arrow">${arrow}</em>
        </button>
      </th>
    `;
  }

  function renderPagination(totalItems) {
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    if (totalPages <= 1) return '';
    const cur = Math.min(state.page, totalPages);
    const nums = new Set([1, totalPages]);
    for (let p = Math.max(1, cur - 2); p <= Math.min(totalPages, cur + 2); p++) nums.add(p);
    const sorted = [...nums].sort((a, b) => a - b);
    let btns = '';
    let prev = 0;
    for (const p of sorted) {
      if (prev && p - prev > 1) btns += '<span class="page-ellipsis">…</span>';
      btns += `<button type="button" class="page-num-btn ${p === cur ? 'active' : ''}" data-mv-page="${p}">${p}</button>`;
      prev = p;
    }
    return `
      <div class="gallery-pagination mv-pagination">
        <button type="button" class="btn-ghost btn-sm" data-mv-page="${Math.max(1, cur - 1)}" ${cur <= 1 ? 'disabled' : ''}>← Trước</button>
        ${btns}
        <button type="button" class="btn-ghost btn-sm" data-mv-page="${Math.min(totalPages, cur + 1)}" ${cur >= totalPages ? 'disabled' : ''}>Tiếp →</button>
      </div>
    `;
  }

  function renderPodium(tab) {
    if (!db || state.q || state.page > 1) return '';
    if (tab === 'nations' && state.confed === 'ALL') {
      const top3 = db.nations.slice(0, 3);
      return `
        <div class="mv-podium-grid">
          ${top3.map((nt, i) => `
            <button type="button" class="mv-podium-card rank-${i + 1}" data-open-nation="${esc(nt.id)}">
              <span class="mv-pod-medal">#${i + 1} ĐTQG ĐẮT GIÁ NHẤT</span>
              <div class="mv-pod-head">
                <img src="${esc(nt.flag)}" alt="${esc(nt.name)}" class="mv-pod-flag" />
                <div>
                  <strong>${esc(nt.name)} (${esc(nt.code)})</strong>
                  <small>${esc(nt.confed)} · Hạng FIFA #${nt.fifaRank} · ${nt.playerIndices.length} cầu thủ</small>
                </div>
              </div>
              <div class="mv-pod-price">${esc(fmtEur(nt.totalKeur, false))}</div>
              <div class="mv-pod-mvp">Ngôi sao số 1: <strong>${esc(nt.topPlayer?.name || '')}</strong> (${esc(fmtEur(nt.topPlayer?.valueKeur || 0, false))})</div>
            </button>
          `).join('')}
        </div>
      `;
    }
    if (tab === 'clubs' && state.country === 'ALL') {
      const top3 = db.clubs.slice(0, 3);
      return `
        <div class="mv-podium-grid">
          ${top3.map((c, i) => `
            <button type="button" class="mv-podium-card rank-${i + 1}" data-open-club="${esc(c.id)}">
              <span class="mv-pod-medal">#${i + 1} CLB ĐẮT GIÁ NHẤT</span>
              <div class="mv-pod-head">
                ${c.logo ? `<img src="${esc(c.logo)}" alt="${esc(c.name)}" class="mv-pod-crest" />` : ''}
                <div>
                  <strong>${esc(c.name)}</strong>
                  <small>${flagImg(c.countryCode, c.countryVi)} ${esc(c.leagueName || c.countryVi)} · ${c.playerIndices.length} cầu thủ</small>
                </div>
              </div>
              <div class="mv-pod-price">${esc(fmtEur(c.totalKeur, false))}</div>
              <div class="mv-pod-mvp">Ngôi sao số 1: <strong>${esc(c.topPlayer?.name || '')}</strong> (${esc(fmtEur(c.topPlayer?.valueKeur || 0, false))})</div>
            </button>
          `).join('')}
        </div>
      `;
    }
    if (tab === 'players' && state.pos === 'ALL' && state.country === 'ALL' && state.ageBand === 'ALL') {
      const top3 = db.players.slice(0, 3);
      return `
        <div class="mv-podium-grid">
          ${top3.map((p, i) => `
            <button type="button" class="mv-podium-card rank-${i + 1}" data-open-player="${esc(p.id)}">
              <span class="mv-pod-medal">#${i + 1} CẦU THỦ ĐẮT GIÁ NHẤT</span>
              <div class="mv-pod-head">
                ${renderPortraitImg(p, 'mv-pod-avatar', true)}
                <div>
                  <strong>${esc(p.name)}</strong>
                  <small>${flagImg(p.countryCode, p.countryVi)} ${esc(p.countryVi)} · ${esc(p.clubName)} · ${p.age} tuổi</small>
                </div>
              </div>
              <div class="mv-pod-price">${esc(fmtEur(p.valueKeur, false))}</div>
              <div class="mv-pod-mvp">Vị trí: <strong>${esc(p.pos)}</strong> · Đỉnh cao: <strong>${esc(fmtEur(p.peakKeur, false))}</strong></div>
            </button>
          `).join('')}
        </div>
      `;
    }
    return '';
  }

  function renderCountryOptions(onlyWithClubs) {
    if (!db) return '';
    const list = onlyWithClubs
      ? [...Object.keys(db.clubCountryTotals)]
          .map((code) => ({ code, name: getCountryNameVi(code), cnt: db.clubCountryTotals[code] }))
          .sort((a, b) => (a.code === 'VIE' ? -1 : b.code === 'VIE' ? 1 : b.cnt - a.cnt))
      : [...db.nations]
          .sort((a, b) => (a.code === 'VIE' ? -1 : b.code === 'VIE' ? 1 : a.name.localeCompare(b.name, 'vi')))
          .map((n) => ({ code: n.code, name: n.name, cnt: db.countryTotals[n.code] || 0 }));

    return `
      <option value="ALL">Tất cả quốc gia (${list.length})</option>
      ${list.map((c) => `<option value="${esc(c.code)}" ${state.country === c.code ? 'selected' : ''}>${esc(c.name)} (${c.code} · ${c.cnt})</option>`).join('')}
    `;
  }

  function getSortSummaryLabel() {
    if (state.tab === 'players') {
      const col = state.playerSortBy === 'age' ? 'Tuổi' : state.playerSortBy === 'peak' ? 'Đỉnh cao' : 'Giá trị';
      const dir = state.playerSortDir === 'desc' ? 'Cao → Thấp' : 'Thấp → Cao';
      return `Sắp xếp theo ${col}: ${dir}`;
    }
    const col = state.teamSortBy === 'avg' ? 'TB / Cầu thủ' : 'Tổng giá trị';
    const dir = state.teamSortDir === 'desc' ? 'Cao → Thấp' : 'Thấp → Cao';
    return `Sắp xếp theo ${col}: ${dir}`;
  }

  function render() {
    if (state.loading || !db) {
      root.innerHTML = window.fhLoadingHtml
        ? window.fhLoadingHtml('211 Đội tuyển Quốc gia · 1.140 Câu lạc bộ · 33.960 Cầu thủ chuyên nghiệp', 'Đang nạp cơ sở dữ liệu định giá toàn cầu')
        : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang nạp cơ sở dữ liệu định giá toàn cầu</div><div class="fh-load-sub">211 Đội tuyển Quốc gia · 1.140 Câu lạc bộ · 33.960 Cầu thủ chuyên nghiệp</div></div>';
      return;
    }

    const activeList = state.tab === 'nations'
      ? getFilteredNations()
      : state.tab === 'clubs'
        ? getFilteredClubs()
        : getFilteredPlayers();

    const totalPages = Math.max(1, Math.ceil(activeList.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    const startIdx = (state.page - 1) * PAGE_SIZE;
    const slice = activeList.slice(startIdx, startIdx + PAGE_SIZE);

    const maxRefVal = state.tab === 'nations'
      ? (db.nations[0]?.totalKeur || 1)
      : state.tab === 'clubs'
        ? (db.clubs[0]?.totalKeur || 1)
        : (db.players[0]?.valueKeur || 1);

    root.innerHTML = `
      <div class="mv-top-strip">
        <div class="mv-mode-tabs" role="tablist" aria-label="Phân mục Định giá">
          <button type="button" class="mv-tab-btn ${state.tab === 'nations' ? 'active' : ''}" data-mv-tab="nations">
            <span>Giá Trị ĐTQG</span>
            <strong>211 đội</strong>
          </button>
          <button type="button" class="mv-tab-btn ${state.tab === 'clubs' ? 'active' : ''}" data-mv-tab="clubs">
            <span>Giá Trị CLB</span>
            <strong>${db.clubs.length.toLocaleString('vi-VN')} CLB</strong>
          </button>
          <button type="button" class="mv-tab-btn ${state.tab === 'players' ? 'active' : ''}" data-mv-tab="players">
            <span>Giá Trị Cầu Thủ</span>
            <strong>${db.players.length.toLocaleString('vi-VN')} cầu thủ</strong>
          </button>
        </div>
        <div class="mv-date-pill">${esc(getSortSummaryLabel())}</div>
      </div>

      ${renderPodium(state.tab)}

      <div class="lg-toolbar mv-toolbar">
        <div class="lg-toolbar-row">
          <div class="search-box lg-search no-icon-search">
            <input type="text" id="mvSearchInput" value="${esc(state.q)}" placeholder="${
              state.tab === 'nations'
                ? 'Tìm ĐTQG, mã FIFA hoặc ngôi sao (Việt Nam, Tây Ban Nha, VIE, Yamal...)'
                : state.tab === 'clubs'
                  ? 'Tìm CLB, giải đấu, quốc gia (Real Madrid, Công An Hà Nội, Hà Nội FC, Nam Định, EPL, V.League...)'
                  : 'Tìm cầu thủ, CLB, ĐTQG (Lamine Yamal, Bellingham, Mbappé, Xuân Son, Quang Hải, Filip Nguyễn...)'
            }" autocomplete="off" />
          </div>

          ${state.tab === 'nations' ? `
            <div class="filter-group" id="mvConfedFilters">
              ${['ALL', 'UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'].map((cf) => `
                <button type="button" class="chip ${state.confed === cf ? 'active' : ''}" data-mv-confed="${cf}">
                  ${cf === 'ALL' ? 'Tất cả (211)' : cf}
                </button>
              `).join('')}
            </div>
          ` : ''}

          ${state.tab === 'clubs' ? `
            <select id="mvCountrySelect" class="fifa-select" aria-label="Lọc quốc gia CLB">
              ${renderCountryOptions(true)}
            </select>
            <button type="button" class="chip ${state.country === 'VIE' ? 'active' : ''}" id="mvQuickVnBtn">CLB Việt Nam</button>
          ` : ''}

          ${state.tab === 'players' ? `
            <select id="mvCountrySelect" class="fifa-select" aria-label="Lọc quốc tịch cầu thủ">
              ${renderCountryOptions(false)}
            </select>
            <button type="button" class="chip ${state.country === 'VIE' ? 'active' : ''}" id="mvQuickVnBtn">Cầu thủ Việt Nam</button>
          ` : ''}
        </div>

        ${state.tab === 'players' ? `
          <div class="lg-toolbar-row sub">
            <div class="filter-group" id="mvPosFilters">
              <button type="button" class="chip sm ${state.pos === 'ALL' ? 'active' : ''}" data-mv-pos="ALL">Mọi vị trí</button>
              <button type="button" class="chip sm ${state.pos === 'FW' ? 'active' : ''}" data-mv-pos="FW">Tiền đạo (FW)</button>
              <button type="button" class="chip sm ${state.pos === 'MF' ? 'active' : ''}" data-mv-pos="MF">Tiền vệ (MF)</button>
              <button type="button" class="chip sm ${state.pos === 'DF' ? 'active' : ''}" data-mv-pos="DF">Hậu vệ (DF)</button>
              <button type="button" class="chip sm ${state.pos === 'GK' ? 'active' : ''}" data-mv-pos="GK">Thủ môn (GK)</button>
            </div>
            <div class="filter-group" id="mvAgeFilters">
              <button type="button" class="chip sm ${state.ageBand === 'ALL' ? 'active' : ''}" data-mv-age="ALL">Mọi độ tuổi</button>
              <button type="button" class="chip sm ${state.ageBand === 'u21' ? 'active' : ''}" data-mv-age="u21">U21 (≤21t)</button>
              <button type="button" class="chip sm ${state.ageBand === 'u23' ? 'active' : ''}" data-mv-age="u23">U23 (≤23t)</button>
              <button type="button" class="chip sm ${state.ageBand === 'prime' ? 'active' : ''}" data-mv-age="prime">Độ chín (24–29t)</button>
              <button type="button" class="chip sm ${state.ageBand === 'vet' ? 'active' : ''}" data-mv-age="vet">Kinh nghiệm (30+)</button>
            </div>
          </div>
        ` : ''}
      </div>

      <div class="mv-results-meta">
        <span>Hiển thị <strong>${slice.length ? (startIdx + 1).toLocaleString('vi-VN') : 0}–${(startIdx + slice.length).toLocaleString('vi-VN')}</strong> trên tổng số <strong>${activeList.length.toLocaleString('vi-VN')}</strong> ${state.tab === 'nations' ? 'Đội tuyển Quốc gia' : state.tab === 'clubs' ? 'Câu lạc bộ' : 'Cầu thủ'}</span>
        <small>${state.tab === 'players' ? 'Ấn vào tiêu đề cột Tuổi, Đỉnh cao hoặc Giá trị để đổi chiều sắp xếp' : 'Ấn vào dòng bất kỳ để xem đội hình & giá trị từng cầu thủ'}</small>
      </div>

      ${slice.length ? `
        <div class="fifa-table-wrap mv-table-wrap">
          <table class="fifa-table mv-table">
            <thead>
              ${state.tab === 'nations' ? `
                <tr>
                  <th>Hạng</th>
                  <th>Đội tuyển Quốc gia</th>
                  <th>Liên đoàn</th>
                  <th>Hạng FIFA</th>
                  <th>Đội hình</th>
                  <th>Cầu thủ đắt giá nhất</th>
                  ${renderSortTh('avg', 'TB / Cầu thủ', true, false)}
                  ${renderSortTh('total', 'Tổng giá trị', true, false)}
                </tr>
              ` : state.tab === 'clubs' ? `
                <tr>
                  <th>Hạng</th>
                  <th>Câu lạc bộ</th>
                  <th>Quốc gia &amp; Giải đấu</th>
                  <th>Đội hình</th>
                  <th>Cầu thủ đắt giá nhất</th>
                  ${renderSortTh('avg', 'TB / Cầu thủ', true, false)}
                  ${renderSortTh('total', 'Tổng giá trị', true, false)}
                </tr>
              ` : `
                <tr>
                  <th>Hạng</th>
                  <th>Cầu thủ</th>
                  <th>Vị trí</th>
                  ${renderSortTh('age', 'Tuổi', false, true)}
                  <th>Quốc tịch</th>
                  <th>Câu lạc bộ</th>
                  ${renderSortTh('peak', 'Đỉnh cao', true, true)}
                  ${renderSortTh('value', 'Giá trị', true, true)}
                </tr>
              `}
            </thead>
            <tbody>
              ${slice.map((item) => {
                if (state.tab === 'nations') {
                  const pct = Math.max(3, Math.round((item.totalKeur / maxRefVal) * 100));
                  return `
                    <tr class="mv-click-row" data-open-nation="${esc(item.id)}">
                      <td class="mv-rank-cell ${item.rank <= 3 ? 'is-medal' : ''}">#${item.rank}</td>
                      <td>
                        <div class="mv-entity-cell">
                          <img class="mv-flag-lg" src="${esc(item.flag)}" alt="${esc(item.code)}" loading="lazy" />
                          <div>
                            <strong>${esc(item.name)}</strong>
                            <small>${esc(item.code)}</small>
                          </div>
                        </div>
                      </td>
                      <td><span class="mv-confed-pill">${esc(item.confed)}</span></td>
                      <td>#${item.fifaRank}</td>
                      <td>${item.playerIndices.length} cầu thủ</td>
                      <td>
                        ${item.topPlayer ? `<div class="mv-mvp-cell"><strong>${esc(item.topPlayer.name)}</strong><small>${esc(fmtEur(item.topPlayer.valueKeur, false))}</small></div>` : '—'}
                      </td>
                      <td class="num mv-muted-num">${esc(fmtEur(item.avgKeur, false))}</td>
                      <td class="num">
                        <div class="mv-price-cell">
                          <strong>${esc(fmtEur(item.totalKeur, false))}</strong>
                          <span class="mv-mini-bar"><i style="width:${pct}%"></i></span>
                        </div>
                      </td>
                    </tr>
                  `;
                }
                if (state.tab === 'clubs') {
                  const pct = Math.max(3, Math.round((item.totalKeur / maxRefVal) * 100));
                  return `
                    <tr class="mv-click-row" data-open-club="${esc(item.id)}">
                      <td class="mv-rank-cell ${item.rank <= 3 ? 'is-medal' : ''}">#${item.rank.toLocaleString('vi-VN')}</td>
                      <td>
                        <div class="mv-entity-cell">
                          ${item.logo
                            ? `<img class="mv-crest-sm" src="${esc(item.logo)}" alt="${esc(item.name)}" loading="lazy" onerror="this.style.opacity='0.2'" />`
                            : `<span class="mv-crest-txt">${esc(item.name.slice(0, 3).toUpperCase())}</span>`}
                          <div>
                            <strong>${esc(item.name)}</strong>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="mv-league-cell">
                          ${flagImg(item.countryCode, item.countryVi)}
                          <span>${esc(item.leagueName || item.countryVi)}</span>
                        </div>
                      </td>
                      <td>${item.playerIndices.length} cầu thủ</td>
                      <td>
                        ${item.topPlayer ? `<div class="mv-mvp-cell"><strong>${esc(item.topPlayer.name)}</strong><small>${esc(fmtEur(item.topPlayer.valueKeur, false))}</small></div>` : '—'}
                      </td>
                      <td class="num mv-muted-num">${esc(fmtEur(item.avgKeur, false))}</td>
                      <td class="num">
                        <div class="mv-price-cell">
                          <strong>${esc(fmtEur(item.totalKeur, false))}</strong>
                          <span class="mv-mini-bar"><i style="width:${pct}%"></i></span>
                        </div>
                      </td>
                    </tr>
                  `;
                }
                const pct = Math.max(3, Math.round((item.valueKeur / maxRefVal) * 100));
                return `
                  <tr class="mv-click-row" data-open-player="${esc(item.id)}">
                    <td class="mv-rank-cell ${item.rank <= 3 ? 'is-medal' : ''}">#${item.rank.toLocaleString('vi-VN')}</td>
                    <td>
                      <div class="mv-entity-cell">
                        <span class="mv-r-avatar sm">
                          ${renderPortraitImg(item, '', false)}
                        </span>
                        <div>
                          <strong>${esc(item.name)}</strong>
                          ${item.num ? `<small>#${esc(item.num)}</small>` : ''}
                        </div>
                      </div>
                    </td>
                    <td><span class="mv-pos-tag pos-${esc(item.posGroup.toLowerCase())}">${esc(item.pos)}</span></td>
                    <td>${item.age}</td>
                    <td>
                      <div class="mv-league-cell">
                        ${flagImg(item.countryCode, item.countryVi)}
                        <span>${esc(item.countryVi)}</span>
                      </div>
                    </td>
                    <td>
                      <div class="mv-league-cell">
                        ${item.clubLogo ? `<img class="mv-inline-logo" src="${esc(item.clubLogo)}" alt="" loading="lazy" onerror="this.style.display='none'" />` : ''}
                        <span>${esc(item.clubName || '—')}</span>
                      </div>
                    </td>
                    <td class="num mv-muted-num">${esc(fmtEur(item.peakKeur, false))}</td>
                    <td class="num">
                      <div class="mv-price-cell">
                        <strong>${esc(fmtEur(item.valueKeur, false))}</strong>
                        <span class="mv-mini-bar"><i style="width:${pct}%"></i></span>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        ${renderPagination(activeList.length)}
      ` : `
        <div class="empty-state">
          <h3>Không tìm thấy kết quả định giá phù hợp</h3>
          <p class="muted">Hãy thử xóa từ khóa hoặc đặt lại bộ lọc quốc gia / vị trí.</p>
        </div>
      `}
    `;

    // Bind UI events
    root.querySelectorAll('[data-mv-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.mvTab;
        if (state.tab === nextTab) return;
        state.tab = nextTab;
        state.page = 1;
        state.q = '';
        render();
        syncUrl(false);
        syncNavHighlight();
      });
    });

    root.querySelectorAll('[data-mv-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.mvSort;
        const scope = btn.dataset.mvSortScope;
        if (scope === 'player') {
          if (state.playerSortBy === key) {
            state.playerSortDir = state.playerSortDir === 'desc' ? 'asc' : 'desc';
          } else {
            state.playerSortBy = key;
            state.playerSortDir = 'desc';
          }
        } else {
          if (state.teamSortBy === key) {
            state.teamSortDir = state.teamSortDir === 'desc' ? 'asc' : 'desc';
          } else {
            state.teamSortBy = key;
            state.teamSortDir = 'desc';
          }
        }
        state.page = 1;
        render();
      });
    });

    const sInp = root.querySelector('#mvSearchInput');
    if (sInp) {
      sInp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.q = e.target.value;
        state.page = 1;
        render();
        const ni = root.querySelector('#mvSearchInput');
        if (ni) {
          ni.focus();
          ni.setSelectionRange(pos, pos);
        }
      });
    }

    root.querySelector('#mvConfedFilters')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mv-confed]');
      if (!b) return;
      state.confed = b.dataset.mvConfed;
      state.page = 1;
      render();
    });

    root.querySelector('#mvCountrySelect')?.addEventListener('change', (e) => {
      state.country = e.target.value;
      state.page = 1;
      render();
    });

    root.querySelector('#mvQuickVnBtn')?.addEventListener('click', () => {
      state.country = state.country === 'VIE' ? 'ALL' : 'VIE';
      state.page = 1;
      render();
    });

    root.querySelector('#mvPosFilters')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mv-pos]');
      if (!b) return;
      state.pos = b.dataset.mvPos;
      state.page = 1;
      render();
    });

    root.querySelector('#mvAgeFilters')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mv-age]');
      if (!b) return;
      state.ageBand = b.dataset.mvAge;
      state.page = 1;
      render();
    });

    root.querySelectorAll('[data-mv-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.page = Math.max(1, parseInt(btn.dataset.mvPage, 10) || 1);
        render();
        syncUrl(false);
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    root.querySelectorAll('[data-open-nation]').forEach((el) => {
      el.addEventListener('click', () => openNationModal(el.dataset.openNation, 'ALL'));
    });

    root.querySelectorAll('[data-open-club]').forEach((el) => {
      el.addEventListener('click', () => openClubModal(el.dataset.openClub, 'ALL'));
    });

    root.querySelectorAll('[data-open-player]').forEach((el) => {
      el.addEventListener('click', () => openPlayerModal(el.dataset.openPlayer, null));
    });
  }

  function syncNavHighlight() {
    document.querySelectorAll('[data-mv-nav]').forEach((btn) => {
      const isMvActive = document.getElementById('view-market-value')?.classList.contains('active');
      btn.classList.toggle('active', Boolean(isMvActive && btn.dataset.mvNav === state.tab));
    });
  }

  window.__ensureMarketValuesDb = () => ensureDataLoaded().then(() => db);
  window.__mvHelpers = { fmtEur, renderPortraitImg };

  window.__setMarketValueTab = (tabName) => {
    const valid = ['nations', 'clubs', 'players'].includes(tabName) ? tabName : 'nations';
    state.tab = valid;
    state.page = 1;
    ensureDataLoaded().then(() => {
      render();
      syncNavHighlight();
    });
  };

  window.__openMarketValuePlayerOverlay = (id) => {
    ensureDataLoaded().then(() => {
      state.overlayOnly = true;
      openPlayerModal(id, null);
    });
  };

  window.__openMarketValueEntity = (kind, id) => {
    ensureDataLoaded().then(() => {
      state.overlayOnly = false;
      if (kind === 'nation') {
        state.tab = 'nations';
        render();
        openNationModal(id, 'ALL');
      } else if (kind === 'club') {
        state.tab = 'clubs';
        render();
        openClubModal(id, 'ALL');
      } else if (kind === 'player') {
        state.tab = 'players';
        render();
        openPlayerModal(id, null);
      }
    });
  };

  window.__applyMarketValueUrl = (sp) => {
    const tab = sp.get('tab');
    if (['nations', 'clubs', 'players'].includes(tab)) state.tab = tab;
    const pg = parseInt(sp.get('page') || '1', 10);
    state.page = Number.isFinite(pg) && pg >= 1 ? pg : 1;
    const kind = sp.get('kind') || '';
    const id = sp.get('id') || '';
    ensureDataLoaded().then(() => {
      render();
      syncNavHighlight();
      if (kind === 'nation' && id) openNationModal(id, 'ALL');
      else if (kind === 'club' && id) openClubModal(id, 'ALL');
      else if (kind === 'player' && id) {
        const p = db?.playerById?.get(id);
        let inferredBack = null;
        if (p && state.tab === 'nations') {
          const nt = db.nationByCode.get(p.countryCode);
          if (nt) inferredBack = { kind: 'nation', id: nt.id, name: `ĐTQG ${nt.name}`, line: 'ALL', scrollTop: 0 };
        } else if (p && state.tab === 'clubs' && p.clubId) {
          const c = db.clubById.get(p.clubId);
          if (c) inferredBack = { kind: 'club', id: c.id, name: `CLB ${c.name}`, line: 'ALL', scrollTop: 0 };
        }
        openPlayerModal(id, inferredBack);
      }
    });
  };

  const sec = document.getElementById('view-market-value');
  if (sec) {
    const obs = new MutationObserver(() => {
      if (sec.classList.contains('active')) {
        ensureDataLoaded().then(() => {
          render();
          syncNavHighlight();
        });
      } else {
        syncNavHighlight();
      }
    });
    obs.observe(sec, { attributes: true, attributeFilter: ['class'] });
    if (sec.classList.contains('active')) {
      ensureDataLoaded().then(render);
    }
  }
})();
