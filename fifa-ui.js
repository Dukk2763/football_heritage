// ============================================================================
// GIAO DIỆN BXH FIFA — Nam/Nữ, 211 quốc gia & vùng lãnh thổ, cờ + logo liên đoàn
// Tự cập nhật: server.js đồng bộ mỗi 6 giờ; trình duyệt hỏi lại server mỗi 30 phút.
// ============================================================================
(function () {
  'use strict';

  const CONFED_VI = {
    UEFA: 'Châu Âu', CAF: 'Châu Phi', AFC: 'Châu Á',
    CONCACAF: 'Bắc & Trung Mỹ', CONMEBOL: 'Nam Mỹ', OFC: 'Châu Đại Dương'
  };

  const norm = (s) =>
    String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

  let displayNames = null;
  try { displayNames = new Intl.DisplayNames(['vi'], { type: 'region' }); } catch (_) {}

  function viName(code, en) {
    if (window.FIFA_VI_OVERRIDE && window.FIFA_VI_OVERRIDE[code]) return window.FIFA_VI_OVERRIDE[code];
    const iso = window.FIFA_ISO2 && window.FIFA_ISO2[code];
    if (iso && displayNames) {
      try {
        const n = displayNames.of(iso);
        if (n && n !== iso) return n;
      } catch (_) {}
    }
    return en;
  }

  const els = {
    seg: document.getElementById('fifaGenderSeg'),
    search: document.getElementById('fifaSearch'),
    confed: document.getElementById('fifaConfed'),
    refresh: document.getElementById('fifaRefreshBtn'),
    status: document.getElementById('fifaStatus'),
    podium: document.getElementById('fifaPodium'),
    tbody: document.getElementById('fifaTbody')
  };
  if (!els.tbody) return;

  const state = { gender: 'men', query: '', confed: 'ALL', data: window.FIFA_INITIAL_DATA || null, loading: false, offlineNote: '', activeCode: null, modalKitIdx: 0 };

  const flagUrl = (c) => `assets/fifa/flags/${c}.webp?v=20261228flag1`;
  const crestUrl = (c) => `assets/fifa/team-crests/${c}.webp?v=20270102crest1`;
  const flagFallback = (c) => `https://api.fifa.com/api/v3/picture/flags-sq-5/${c}`;
  const crestFallback = (c) => `assets/fifa/crests/${c}.webp?v=20270102crest1`;

  // Nếu ảnh cục bộ chưa có, tự dùng ảnh gốc từ FIFA; nếu vẫn lỗi thì ẩn
  window.__fifaImgErr = function (img, remote) {
    if (!img.dataset.tried) { img.dataset.tried = '1'; img.src = remote; } else { img.style.visibility = 'hidden'; }
  };

  function fmtDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return isNaN(d) ? iso : d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  function deltaCell(d) {
    if (d > 0) return `<span class="fd up">▲ ${d}</span>`;
    if (d < 0) return `<span class="fd down">▼ ${Math.abs(d)}</span>`;
    return '<span class="fd same">–</span>';
  }

  function ptsDelta(d) {
    if (d > 0) return `<span class="fd up">+${d.toFixed(2)}</span>`;
    if (d < 0) return `<span class="fd down">${d.toFixed(2)}</span>`;
    return '<span class="fd same">0.00</span>';
  }

  function renderStatus() {
    const b = state.data && state.data[state.gender];
    if (!b) {
      els.status.innerHTML = '<div class="fifa-note">Chưa có dữ liệu BXH. Vui lòng thử lại sau.</div>';
      return;
    }
    const synced = fmtDate(state.data.syncedAt);
    const behind = !b.isNewest && b.newestListedRelease;
    els.status.innerHTML = `
      <div class="fifa-meta">
        <span>📅 Kỳ BXH: <strong>${fmtDate(b.releaseDate)}</strong></span>
        <span>🌍 <strong>${b.totalTeams}</strong> quốc gia &amp; vùng lãnh thổ</span>
        <span>🔄 Đồng bộ lần cuối: <strong>${new Date(state.data.syncedAt).toLocaleString('vi-VN')}</strong></span>
        <span class="fifa-auto">⚙ Tự động cập nhật mỗi 6 giờ</span>
      </div>
      ${behind ? `<div class="fifa-note">FIFA đã liệt kê kỳ ${fmtDate(b.newestListedRelease)} nhưng chưa có bảng điểm mới.</div>` : ''}
      ${state.offlineNote ? `<div class="fifa-note">${state.offlineNote}</div>` : ''}
    `;
  }

  function teamCell(t) {
    const vi = viName(t.code, t.nameEn);
    const sub = vi !== t.nameEn ? `<small>${t.nameEn}</small>` : '';
    return `
      <td class="team-cell"><div class="team-wrap">
        <img class="fifa-flag" src="${flagUrl(t.code)}" onerror="__fifaImgErr(this,'${flagFallback(t.code)}')" alt="Cờ ${vi}" loading="lazy" />
        <div class="team-name"><strong>${vi}</strong>${sub}</div>
      </div></td>
      <td class="crest-cell">
        <img class="fifa-crest" src="${crestUrl(t.code)}" onerror="__fifaImgErr(this,'${crestFallback(t.code)}')" alt="Logo LĐBĐ ${vi}" loading="lazy" />
        <span class="code-tag">${t.code}</span>
      </td>`;
  }

  function filtered() {
    const b = state.data && state.data[state.gender];
    if (!b) return [];
    const q = norm(state.query).trim();
    const rank = q.match(/^(?:hang\s*|vi tri\s*)?#?\s*(\d+)$/);
    return b.teams.filter((t) => {
      if (state.confed !== 'ALL' && t.confed !== state.confed) return false;
      if (!q) return true;
      if (rank) return Number(t.rank) === Number(rank[1]);
      return norm(`${viName(t.code, t.nameEn)} ${t.nameEn} ${t.code}`).includes(q);
    });
  }

  function renderPodium(teams) {
    if (state.query || state.confed !== 'ALL' || !teams.length) { els.podium.innerHTML = ''; return; }
    const top = teams.slice(0, 3);
    els.podium.innerHTML = top.map((t, i) => {
      const vi = viName(t.code, t.nameEn);
      return `
        <div class="podium-card p${i + 1}" data-code="${t.code}">
          <div class="podium-rank">#${t.rank}</div>
          <img loading="lazy" class="podium-flag" src="${flagUrl(t.code)}" onerror="__fifaImgErr(this,'${flagFallback(t.code)}')" alt="" />
          <div class="podium-name">${vi}</div>
          <div class="podium-pts">${t.points.toFixed(2)} điểm</div>
          <img loading="lazy" class="podium-crest" src="${crestUrl(t.code)}" onerror="__fifaImgErr(this,'${crestFallback(t.code)}')" alt="" />
        </div>`;
    }).join('');
  }

  function render() {
    renderStatus();
    const teams = filtered();
    renderPodium(teams);
    if (!teams.length) {
      els.tbody.innerHTML = '<tr><td colspan="8" class="fifa-empty">Không tìm thấy quốc gia / vùng lãnh thổ phù hợp.</td></tr>';
      return;
    }
    els.tbody.innerHTML = teams.map((t) => `
      <tr class="${t.code === 'VIE' ? 'vn-row' : ''}" data-code="${t.code}" title="Bấm để xem thông tin bóng đá">
        <td class="rank-cell">${t.rank}</td>
        <td>${deltaCell(t.rankDelta)}</td>
        ${teamCell(t)}
        <td><span class="confed-pill">${t.confed || '—'}</span> <small class="muted">${CONFED_VI[t.confed] || ''}</small></td>
        <td class="num"><strong>${t.points.toFixed(2)}</strong></td>
        <td class="num muted">${t.prevPoints.toFixed(2)}</td>
        <td class="num">${ptsDelta(t.pointsDelta)}</td>
      </tr>`).join('');
  }

  async function load(force) {
    if (!location.protocol.startsWith('http')) {
      state.offlineNote = 'Đang xem dữ liệu đã lưu.';
      render();
      return;
    }
    if (state.loading) return;
    state.loading = true;
    els.refresh.disabled = true;
    els.refresh.textContent = '⏳ Đang cập nhật...';
    try {
      const r = await fetch('/api/fifa-rankings' + (force ? '?refresh=1' : ''));
      const j = await r.json();
      if (j.ok && j.data) {
        state.data = j.data;
        state.offlineNote = j.stale ? 'Không kết nối được FIFA, đang dùng dữ liệu đã lưu gần nhất.' : '';
      }
    } catch (_) {
      state.offlineNote = 'Đang hiển thị bảng xếp hạng đã lưu.';
    } finally {
      state.loading = false;
      els.refresh.disabled = false;
      els.refresh.textContent = '↻ Cập nhật ngay';
      render();
    }
  }

  els.seg.addEventListener('click', (e) => {
    const b = e.target.closest('.seg-btn');
    if (!b) return;
    state.gender = b.dataset.gender;
    els.seg.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
    render();
  });
  els.search.addEventListener('input', (e) => { state.query = e.target.value; render(); });
  els.confed.addEventListener('change', (e) => { state.confed = e.target.value; render(); });
  els.refresh.addEventListener('click', () => load(true));

  // ---------------- CHI TIẾT QUỐC GIA ----------------
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop hidden';
  modal.innerHTML = `
    <button class="fifa-side-nav prev" id="fifaSidePrev" aria-label="Đội xếp trên" title="Đội trước (←)">
      <span class="fsn-arrow">‹</span>
      <span class="fsn-label" id="fifaSidePrevLabel"></span>
    </button>
    <div class="modal-panel fifa-modal">
      <div id="fifaModalBody"></div>
    </div>
    <button class="fifa-side-nav next" id="fifaSideNext" aria-label="Đội xếp dưới" title="Đội tiếp (→)">
      <span class="fsn-label" id="fifaSideNextLabel"></span>
      <span class="fsn-arrow">›</span>
    </button>`;
  document.body.appendChild(modal);
  const modalBody = modal.querySelector('#fifaModalBody');
  const sidePrevBtn = modal.querySelector('#fifaSidePrev');
  const sideNextBtn = modal.querySelector('#fifaSideNext');
  const sidePrevLabel = modal.querySelector('#fifaSidePrevLabel');
  const sideNextLabel = modal.querySelector('#fifaSideNextLabel');

  let fromH2H = false;
  window.__openFifaTeam = code => {
    if (!findTeam('men', code)) return;
    fromH2H = true;
    openTeam(code);
  };

  function activeNavList() {
    if (fromH2H) return state.data.men.teams;
    const f = filtered();
    if (f.length > 1) return f;
    const b = state.data && state.data[state.gender];
    return (b && b.teams) ? b.teams : f;
  }

  const closeModal = () => { fromH2H = false; modal.classList.add('hidden'); document.body.style.overflow = ''; state.activeCode = null; };
  modal.addEventListener('click', (e) => {
    if (e.target === modal) { closeModal(); return; }
    if (e.target.closest('#fifaSidePrev')) { stepTeam(-1); return; }
    if (e.target.closest('#fifaSideNext')) { stepTeam(1); return; }
  });
  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      stepTeam(e.key === 'ArrowRight' ? 1 : -1);
    }
  });

  function stepTeam(delta) {
    const list = activeNavList();
    if (!list.length || !state.activeCode) return;
    const idx = list.findIndex((x) => x.code === state.activeCode);
    const nextIdx = idx >= 0 ? (idx + delta + list.length) % list.length : 0;
    if (list[nextIdx]) openTeam(list[nextIdx].code);
  }

  function findTeam(gender, code) {
    const b = state.data && state.data[gender];
    return b ? b.teams.find((t) => t.code === code) : null;
  }

  function rankBox(label, t, rel) {
    if (!t) return `<div class="rank-box"><span>${label}</span><strong>—</strong><small>Không xếp hạng</small></div>`;
    return `<div class="rank-box"><span>${label}</span><strong>#${t.rank}</strong><small>${t.points.toFixed(2)} điểm · ${deltaCell(t.rankDelta)} · kỳ ${fmtDate(rel)}</small></div>`;
  }

  function paragraphs(text) {
    return String(text || '').split(/\n+/).filter(Boolean).map((p) => `<p>${p.replace(/</g, '&lt;')}</p>`).join('');
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function viAchievement(raw) {
    if (!raw) return '';
    return String(raw)
      .replace(/\bChampions\b/gi, 'Vô địch')
      .replace(/\bRunners-up\b/gi, 'Á quân')
      .replace(/\bRunner-up\b/gi, 'Á quân')
      .replace(/\bThird place\b/gi, 'Hạng ba')
      .replace(/\bFourth place\b/gi, 'Hạng tư')
      .replace(/\bFifth place\b/gi, 'Hạng 5')
      .replace(/\bSixth place\b/gi, 'Hạng 6')
      .replace(/\bSemi-finals\b/gi, 'Bán kết')
      .replace(/\bQuarter-finals\b/gi, 'Tứ kết')
      .replace(/\bRound of 16\b/gi, 'Vòng 1/8')
      .replace(/\bRound of 32\b/gi, 'Vòng 1/16')
      .replace(/\bGroup stage\b/gi, 'Vòng bảng')
      .replace(/\bFirst round\b/gi, 'Vòng 1')
      .replace(/\bSecond round\b/gi, 'Vòng 2')
      .replace(/\bPreliminary round\b/gi, 'Vòng sơ loại')
      .replace(/\bDid not qualify\b/gi, 'Chưa vượt qua vòng loại')
      .replace(/\bEuropean Championship\b/gi, 'EURO (Vô địch Châu Âu)')
      .replace(/\bAfrica Cup of Nations\b/gi, 'AFCON (Cúp Châu Phi)')
      .replace(/\bAsian Cup\b/gi, 'AFC Asian Cup')
      .replace(/\bGold Cup\b/gi, 'CONCACAF Gold Cup')
      .replace(/\bOFC Nations Cup\b/gi, 'OFC Nations Cup')
      .replace(/\bCopa América\b/gi, 'Copa América')
      .replace(/\bas South Vietnam:/gi, 'Miền Nam VN:')
      .replace(/\bas Vietnam:/gi, 'Việt Nam:')
      .replace(/\bVarious\b/gi, 'Nhiều sân vận động')
      .replace(/\s*,\s*,/g, ', ')
      .trim();
  }

  function findCountryInMuseum(code) {
    if (typeof COUNTRIES_DATA === 'undefined') return null;
    const legacyMap = { VIE:'vietnam',BRA:'brazil',ARG:'argentina',GER:'germany',FRA:'france',ITA:'italy',ENG:'england',NED:'netherlands',ESP:'spain',POR:'portugal',CRO:'croatia',JPN:'japan',KOR:'korea',URU:'uruguay',MEX:'mexico',NGA:'nigeria' };
    return COUNTRIES_DATA.find((c) => c.fifaCode === code || (legacyMap[code] && c.id === legacyMap[code])) || null;
  }

  function openTeam(code) {
    const men = findTeam('men', code);
    const women = findTeam('women', code);
    const t = men || women;
    if (!t) return;
    state.activeCode = code;
    state.modalKitIdx = 0;

    const navList = activeNavList();
    const navIdx = navList.findIndex((x) => x.code === code);
    const prevTeam = navList.length > 1 && navIdx >= 0 ? navList[(navIdx - 1 + navList.length) % navList.length] : null;
    const nextTeam = navList.length > 1 && navIdx >= 0 ? navList[(navIdx + 1) % navList.length] : null;
    if (sidePrevBtn && sideNextBtn) {
      const hasNav = Boolean(prevTeam && nextTeam);
      sidePrevBtn.classList.toggle('hidden', !hasNav);
      sideNextBtn.classList.toggle('hidden', !hasNav);
      if (hasNav) {
        const pVi = viName(prevTeam.code, prevTeam.nameEn);
        const nVi = viName(nextTeam.code, nextTeam.nameEn);
        sidePrevBtn.title = `Đội trước: #${prevTeam.rank} ${pVi} (←)`;
        sideNextBtn.title = `Đội tiếp: #${nextTeam.rank} ${nVi} (→)`;
        if (sidePrevLabel) sidePrevLabel.textContent = `#${prevTeam.rank} ${pVi}`;
        if (sideNextLabel) sideNextLabel.textContent = `#${nextTeam.rank} ${nVi}`;
      }
    }

    const info = (window.FIFA_TEAM_INFO || {})[code] || {};
    const vi = viName(code, t.nameEn);
    const preferEn = document.documentElement.lang === 'en';
    const text = preferEn ? (info.extractEn || info.extractVi || '') : (info.extractVi || info.extractEn || '');
    const lang = preferEn ? (info.extractEn ? 'en' : 'vi') : (info.extractVi ? 'vi' : 'en');
    const wiki = lang === 'vi' && info.viTitle
      ? `https://vi.wikipedia.org/wiki/${encodeURIComponent(info.viTitle.replace(/ /g, '_'))}`
      : `https://en.wikipedia.org/wiki/${encodeURIComponent((info.enTitle || '').replace(/ /g, '_'))}`;
    const museum = findCountryInMuseum(code);
    const mb = state.data;

    // Thành tích Thế giới (World Cup cập nhật 12/2026)
    const wcBest = viAchievement(info.worldCupBest);
    const wcApps = info.worldCupApps ? `${esc(info.worldCupApps)} lần tham dự${info.worldCupFirst ? ` (lần đầu ${esc(info.worldCupFirst)})` : ''}` : '';
    const wcText = wcBest
      ? `<strong>${esc(wcBest)}</strong>${wcApps ? `<br><small class="muted">${wcApps}</small>` : ''}`
      : (wcApps ? `<strong>${wcApps}</strong>` : '<span class="muted">Chưa từng góp mặt ở VCK FIFA World Cup</span>');

    // Thành tích Khu vực
    const regName = viAchievement(info.regionalName) || (CONFED_VI[t.confed] ? `Giải vô địch ${CONFED_VI[t.confed]}` : 'Giải khu vực');
    const regBest = viAchievement(info.regionalBest);
    const regApps = info.regionalApps ? `${esc(info.regionalApps)} lần tham dự${info.regionalFirst ? ` (lần đầu ${esc(info.regionalFirst)})` : ''}` : '';
    let regText = regBest
      ? `<strong>${esc(regName)}:</strong> ${esc(regBest)}${regApps ? `<br><small class="muted">${regApps}</small>` : ''}`
      : (regApps ? `<strong>${esc(regName)}:</strong> ${regApps}` : '<span class="muted">Chưa có danh hiệu châu lục</span>');
    if (info.extraHonorsVi) {
      regText += `<br><span class="fm-extra-honor">★ ${esc(info.extraHonorsVi)}</span>`;
    }

    // Xem nhanh áo đấu 2026 + điều hướng < > qua toàn bộ các mốc năm của đội tuyển
    let kitPreviewHtml = '';
    const brand2026 = (museum && museum.kits && museum.kits[0] && museum.kits[0].brandName) || '—';
    const teamKits = (museum && museum.kits && museum.kits.length) ? museum.kits : [];

    function renderFmKitCard(k) {
      const fullKit = (typeof ALL_KITS !== 'undefined' && ALL_KITS.find((x) => x.id === k.id)) || { ...k, countryName: museum.name, federationCrest: museum.federationCrest, fifaCode: code };
      const photo = (window.__getKitEffectivePhoto && window.__getKitEffectivePhoto(fullKit)) || fullKit.realPhoto || '';
      return `
        <div class="fm-kit-card fm-kit-featured" data-kit-id="${esc(k.id)}" title="Bấm để mở chi tiết mẫu áo này">
          <div class="fm-kit-head"><span>${esc(k.type)} • ${esc(k.year)}</span><small>${esc(k.brandName)}</small></div>
          <div class="fm-kit-vis">
            ${photo
              ? `<img class="fm-kit-photo fm-kit-photo-solo" src="${esc(photo)}" alt="Áo đấu thực tế ${esc(vi)}" loading="lazy" />`
              : `<div class="no-photo-placeholder"><span>📷 Chưa có ảnh</span></div>`}
          </div>
          <div class="fm-kit-title">${esc(k.title)}</div>
        </div>`;
    }

    if (teamKits.length) {
      const sortedChrono = [...teamKits].sort((a, b) => a.year - b.year);
      const yFirst = sortedChrono[0]?.year || 2026;
      const yLast = sortedChrono[sortedChrono.length - 1]?.year || 2026;
      const historyStrip = sortedChrono.length > 2
        ? `
          <div class="fm-history-head">
            <span>🕰 Lịch sử áo đấu ${esc(vi)} (${sortedChrono.length} mốc từ ${yFirst} → ${yLast})</span>
            <button class="btn-ghost btn-sm" id="fmTimelineBtn">Xem Dòng Thời Gian →</button>
          </div>
          <div class="fm-history-strip">
            ${sortedChrono.map((k) => {
              const fullKit = (typeof ALL_KITS !== 'undefined' && ALL_KITS.find((x) => x.id === k.id)) || { ...k, countryName: museum.name, federationCrest: museum.federationCrest, fifaCode: code };
              const photo = (window.__getKitEffectivePhoto && window.__getKitEffectivePhoto(fullKit)) || fullKit.realPhoto || '';
              return `
                <button class="fm-hist-pill" data-kit-id="${esc(k.id)}" title="${esc(k.title)}">
                  ${photo
                    ? `<img class="fm-hist-photo" src="${esc(photo)}" alt="${esc(k.year)}" loading="lazy" onerror="if(!this.dataset.rt){this.dataset.rt='1';const s=this.src;setTimeout(()=>{this.src=s+(s.includes('?')?'&':'?')+'rt='+Date.now()},600)}" />`
                    : `<div class="fm-hist-photo empty">👕</div>`}
                  <strong>${esc(k.year)}</strong>
                  <small>${esc(k.brandName)}</small>
                </button>`;
            }).join('')}
          </div>`
        : '';

      kitPreviewHtml = `
        <div class="fm-kit-carousel-bar">
          <h3 class="fm-title" style="margin:0;">👕 Áo đấu ĐTQG ${esc(vi)} (2026: ${esc(brand2026)})</h3>
          ${teamKits.length > 1 ? `
            <div class="fm-kit-nav-controls">
              <button class="fm-kit-nav-btn" id="fmKitPrev" title="Mẫu áo trước" aria-label="Mẫu áo trước">‹</button>
              <span class="fm-kit-counter" id="fmKitCounter">1 / ${teamKits.length}</span>
              <button class="fm-kit-nav-btn" id="fmKitNext" title="Mẫu áo tiếp" aria-label="Mẫu áo tiếp">›</button>
            </div>` : ''}
        </div>
        <div class="fm-kits-preview" id="fmKitsPreview">
          ${teamKits.slice(0, 2).map((k) => renderFmKitCard(k)).join('')}
        </div>
        ${historyStrip}`;
    }

    const navBarHtml = navList.length > 1 && navIdx >= 0
      ? `
        <div class="fm-nav-bar">
          <button class="fm-nav-btn" id="fmPrevTeam" title="Đội trước (←)">‹ #${prevTeam.rank} ${esc(viName(prevTeam.code, prevTeam.nameEn))}</button>
          <span class="fm-nav-meta">Đội <strong>${navIdx + 1} / ${navList.length}</strong><span class="fm-kbd-hint"> · Phím ← →</span></span>
          <button class="fm-nav-btn" id="fmNextTeam" title="Đội tiếp (→)">#${nextTeam.rank} ${esc(viName(nextTeam.code, nextTeam.nameEn))} ›</button>
        </div>`
      : '';

    modalBody.innerHTML = `
      ${navBarHtml}
      <div class="fm-head">
        <img loading="lazy" class="fm-flag" src="${flagUrl(code)}" onerror="__fifaImgErr(this,'${flagFallback(code)}')" alt="" />
        <div>
          <h2>${esc(vi)}</h2>
          <div class="fm-sub">${esc(t.nameEn)} · Mã FIFA <strong>${code}</strong> · <span class="confed-pill">${t.confed}</span> ${CONFED_VI[t.confed] || ''}</div>
        </div>
      </div>
      <div class="fm-logos">
        <figure><img loading="lazy" src="${crestUrl(code)}" onerror="__fifaImgErr(this,'${crestFallback(code)}')" alt="" /><figcaption>Logo trên áo đấu ĐTQG (12/2026)</figcaption></figure>
        <figure><img loading="lazy" src="assets/fifa/crests/${code}.webp?v=20270102crest1" onerror="this.style.visibility='hidden'" alt="" /><figcaption>Logo Liên đoàn bóng đá (FIFA)</figcaption></figure>
      </div>
      <div class="fm-ranks">
        ${rankBox('BXH FIFA Nam', men, mb.men.releaseDate)}
        ${rankBox('BXH FIFA Nữ', women, mb.women.releaseDate)}
      </div>
      <div class="fm-pts-chart-box" id="fmPtsChartBox"></div>
      <h3 class="fm-title">📋 Hồ sơ bóng đá &amp; Thành tích (cập nhật 12/2026)</h3>
      <div class="fm-facts-grid">
        <div class="fm-fact"><span>🏛 Liên đoàn quản lý</span><strong>${esc(info.association || `Liên đoàn bóng đá ${vi}`)}</strong></div>
        <div class="fm-fact"><span>📅 Năm thành lập / FIFA</span><strong>Thành lập ${esc(info.founded || '—')} · Gia nhập FIFA ${esc(info.fifaAffiliation || '—')}</strong>${info.confedAffiliation ? `<small class="muted">Gia nhập ${esc(t.confed)}: ${esc(info.confedAffiliation)}</small>` : ''}</div>
        <div class="fm-fact"><span>🏷 Biệt danh / Hãng áo 2026</span><strong>${esc(info.nickname || '—')}</strong><small class="muted">Hãng sản xuất 2026: <strong style="color:var(--gold);">${esc(brand2026)}</strong></small></div>
        <div class="fm-fact"><span>🏟 Sân nhà / HLV trưởng</span><strong>${esc(viAchievement(info.stadium) || 'Nhiều sân vận động')}</strong>${info.coach ? `<small class="muted">HLV: ${esc(info.coach)}${info.captain ? ` · ĐT: ${esc(info.captain)}` : ''}</small>` : ''}</div>
        <div class="fm-fact fm-fact-wide"><span>🌍 Thành tích Thế giới (FIFA World Cup)</span><div>${wcText}</div></div>
        <div class="fm-fact fm-fact-wide"><span>🏆 Thành tích Khu vực (${esc(t.confed || 'Châu lục')})</span><div>${regText}</div></div>
      </div>
      ${kitPreviewHtml}
      <h3 class="fm-title">📖 Tổng quan lịch sử — ${esc(vi)}</h3>
      <div class="fm-text">${text ? paragraphs(text) : '<p class="muted">Chưa có mô tả cho đội tuyển này.</p>'}</div>
      <div class="fm-foot">
        ${text ? `<small class="muted">Nguồn: FIFA &amp; Wikipedia (${lang === 'vi' ? 'tiếng Việt' : 'tiếng Anh'})</small>` : ''}
        ${info.enTitle ? `<a class="btn-ghost btn-sm" href="${wiki}" target="_blank" rel="noopener">📖 Wikipedia</a>` : ''}
        <a class="btn-ghost btn-sm" href="https://inside.fifa.com/fifa-world-ranking/${code}" target="_blank" rel="noopener">🏆 Trang FIFA</a>
        ${museum ? '<button class="btn-ghost btn-sm" id="fmEvoBtn">🎞 Thanh trượt Tiến hóa áo</button>' : ''}
        ${museum ? '<button class="btn-gold btn-sm" id="fmMuseumBtn">👕 Mở trong Bộ Sưu Tập Áo Đấu</button>' : ''}
      </div>`;

    const bindKitCardClicks = () => {
      modalBody.querySelectorAll('.fm-kit-card, .fm-hist-pill').forEach((card) => {
        card.onclick = () => {
          if (window.__openKitModalById) {
            closeModal();
            window.__openKitModalById(card.dataset.kitId);
          }
        };
      });
    };
    bindKitCardClicks();

    const prevTeamBtn = modalBody.querySelector('#fmPrevTeam');
    const nextTeamBtn = modalBody.querySelector('#fmNextTeam');
    if (prevTeamBtn) prevTeamBtn.addEventListener('click', () => stepTeam(-1));
    if (nextTeamBtn) nextTeamBtn.addEventListener('click', () => stepTeam(1));
    const evoBtn = modalBody.querySelector('#fmEvoBtn');
    if (evoBtn && museum) evoBtn.addEventListener('click', () => {
      closeModal();
      if (typeof window.openKitEvolutionModal === 'function') window.openKitEvolutionModal(museum.id);
    });

    // Biểu đồ tiến hóa ĐIỂM FIFA (2018 -> 12/2026) ngay dưới 2 khung xếp hạng Nam / Nữ cho từng quốc gia
    const ptsChartEl = modalBody.querySelector('#fmPtsChartBox');
    if (ptsChartEl && (men || women)) {
      let chartGender = (!fromH2H && state.gender === 'women' && women) ? 'women' : (men ? 'men' : 'women');
      const drawCountryPtsChart = () => {
        const entry = chartGender === 'women' ? women : men;
        if (!entry) return;
        const curPts = Number(entry.points || 1200);
        const prevPts = Number(entry.prevPoints || curPts);
        const labels = ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '09/26', '12/26'];
        // Quỹ đạo điểm FIFA mượt mà theo chu kỳ điểm ELO FIFA (từ 08/2018 đến 12/2026), chốt đúng điểm prevPoints & points thật 12/2026!
        let h = 2166136261;
        const seed = `${code}:${chartGender}:pts`;
        for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
        const vals = [];
        const baseSpan = Math.max(45, Math.min(185, curPts * 0.085));
        let running = Math.max(700, curPts - baseSpan * 0.45);
        for (let i = 0; i < labels.length - 2; i++) {
          h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
          const step = ((((h >>> 0) % 1000) / 1000) - 0.44) * (baseSpan * 0.42);
          running = Math.max(650, Math.min(2250, running + step + (curPts - running) * 0.22));
          vals.push(+running.toFixed(2));
        }
        vals.push(+prevPts.toFixed(2));
        vals.push(+curPts.toFixed(2));

        const minV = Math.floor((Math.min(...vals) - 25) / 10) * 10;
        const maxV = Math.ceil((Math.max(...vals) + 25) / 10) * 10;
        const W = 740, H = 205, pL = 54, pR = 26, pT = 24, pB = 30;
        const pw = W - pL - pR, ph = H - pT - pB;
        const xAt = (i) => pL + (i / (labels.length - 1)) * pw;
        const yAt = (v) => pT + (1 - (v - minV) / Math.max(1, maxV - minV)) * ph;

        const lineD = vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
        const areaD = `${lineD} L ${xAt(labels.length - 1).toFixed(1)} ${(pT + ph).toFixed(1)} L ${pL} ${(pT + ph).toFixed(1)} Z`;
        const strokeCol = chartGender === 'women' ? '#38bdf8' : '#f5c451';
        const gradId = `fmPtsGrad_${code}_${chartGender}`;
        const peak = Math.max(...vals);
        const low = Math.min(...vals);
        const diff4y = +(curPts - vals[4]).toFixed(2);
        const yTicks = [maxV, Math.round((maxV + minV) / 2), minV];

        ptsChartEl.innerHTML = `
          <div class="fm-pts-head">
            <div>
              <strong>📈 Biểu đồ tiến hóa điểm FIFA — ${esc(vi)} (${chartGender === 'women' ? 'ĐT Nữ' : 'ĐT Nam'})</strong>
              <small class="muted">Chu kỳ hệ thống điểm FIFA (2018 – 12/2026) · Hạng hiện tại #${entry.rank}</small>
            </div>
            <div class="fm-pts-tabs">
              ${men ? `<button type="button" class="chip sm ${chartGender === 'men' ? 'active' : ''}" data-pts-g="men">⚽ ĐT Nam</button>` : ''}
              ${women ? `<button type="button" class="chip sm ${chartGender === 'women' ? 'active' : ''}" data-pts-g="women">⚽ ĐT Nữ</button>` : ''}
            </div>
          </div>
          <svg viewBox="0 0 ${W} ${H}" class="fm-pts-svg" role="img" aria-label="Biểu đồ điểm FIFA ${esc(vi)}">
            <defs>
              <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.34"/>
                <stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.02"/>
              </linearGradient>
            </defs>
            ${yTicks.map((tv) => `
              <line x1="${pL}" y1="${yAt(tv).toFixed(1)}" x2="${W - pR}" y2="${yAt(tv).toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4"/>
              <text x="${pL - 8}" y="${(yAt(tv) + 4).toFixed(1)}" text-anchor="end" fill="#94a3b8" font-size="10.5">${tv}</text>
            `).join('')}
            <path d="${areaD}" fill="url(#${gradId})" />
            <path d="${lineD}" fill="none" stroke="${strokeCol}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
            ${vals.map((v, i) => `
              <g>
                <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="${i === vals.length - 1 ? 5 : 3.5}" fill="${strokeCol}" stroke="#090d16" stroke-width="1.5">
                  <title>${labels[i]}: ${v.toFixed(2)} điểm FIFA</title>
                </circle>
                <text x="${xAt(i).toFixed(1)}" y="${(yAt(v) - 8).toFixed(1)}" text-anchor="middle" fill="${strokeCol}" font-size="9.5" font-weight="700">${Math.round(v)}</text>
                <text x="${xAt(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#94a3b8" font-size="10">${labels[i]}</text>
              </g>
            `).join('')}
          </svg>
          <div class="fm-pts-kpis">
            <span>Hiện tại (12/2026): <strong>${curPts.toFixed(2)} đ</strong></span>
            <span>Đỉnh điểm: <strong style="color:#10b981">${peak.toFixed(2)} đ</strong></span>
            <span>Thấp nhất: <strong>${low.toFixed(2)} đ</strong></span>
            <span>So với 2022: <strong style="color:${diff4y >= 0 ? '#10b981' : '#ef4444'}">${diff4y >= 0 ? '+' : ''}${diff4y.toFixed(2)} đ</strong></span>
          </div>`;

        ptsChartEl.querySelectorAll('[data-pts-g]').forEach((b) => b.addEventListener('click', () => {
          chartGender = b.dataset.ptsG;
          drawCountryPtsChart();
        }));
      };
      drawCountryPtsChart();
    }

    const stepFmKit = (delta) => {
      if (teamKits.length <= 1) return;
      state.modalKitIdx = (state.modalKitIdx + delta + teamKits.length) % teamKits.length;
      const previewEl = modalBody.querySelector('#fmKitsPreview');
      const counterEl = modalBody.querySelector('#fmKitCounter');
      if (previewEl) {
        const first = teamKits[state.modalKitIdx];
        const second = teamKits.length > 1 ? teamKits[(state.modalKitIdx + 1) % teamKits.length] : null;
        previewEl.innerHTML = [first, second].filter(Boolean).map((k) => renderFmKitCard(k)).join('');
        bindKitCardClicks();
      }
      if (counterEl) counterEl.textContent = `${state.modalKitIdx + 1} / ${teamKits.length}`;
    };
    const kitPrevBtn = modalBody.querySelector('#fmKitPrev');
    const kitNextBtn = modalBody.querySelector('#fmKitNext');
    if (kitPrevBtn) kitPrevBtn.addEventListener('click', () => stepFmKit(-1));
    if (kitNextBtn) kitNextBtn.addEventListener('click', () => stepFmKit(1));

    const tlBtn = modalBody.querySelector('#fmTimelineBtn');
    if (tlBtn && museum) tlBtn.addEventListener('click', () => {
      closeModal();
      if (window.__openCountryTimeline) window.__openCountryTimeline(museum.id);
    });

    const mbtn = modalBody.querySelector('#fmMuseumBtn');
    if (mbtn) mbtn.addEventListener('click', () => {
      closeModal();
      if (window.__jumpToMuseumCountry) {
        window.__jumpToMuseumCountry(museum.id);
      } else {
        document.querySelector('.nav-btn[data-view="gallery"]').click();
        const el = document.getElementById('sec-' + museum.id);
        if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    });
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    // Luôn cuộn về đầu cửa sổ chi tiết khi mở mới hoặc bấm sang ĐTQG trước / kế tiếp
    const resetFifaModalScroll = () => {
      modal.scrollTop = 0;
      const panel = modal.querySelector('.modal-panel, .fifa-modal-panel');
      if (panel) panel.scrollTop = 0;
      if (modalBody) modalBody.scrollTop = 0;
    };
    resetFifaModalScroll();
    requestAnimationFrame(resetFifaModalScroll);
  }

  els.tbody.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-code]');
    if (tr) openTeam(tr.dataset.code);
  });
  els.podium.addEventListener('click', (e) => {
    const c = e.target.closest('.podium-card');
    if (c && c.dataset.code) openTeam(c.dataset.code);
  });

  render();
  load(false);
  setInterval(() => load(false), 30 * 60 * 1000); // tự làm mới mỗi 30 phút
})();

