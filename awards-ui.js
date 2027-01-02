// ============================================================================
// GIAO DIỆN TRANG QUẢ BÓNG VÀNG (1956–2026) & TRANG BÀN THẮNG PUSKÁS (2009–2025)
// - Đầy đủ ảnh cầu thủ thời thi đấu, số áo gắn liền, thông tin cá nhân,
//   thành tích cá nhân, CLB & ĐTQG + Video bàn thắng trực tiếp cho Puskás!
// ============================================================================
(function () {
  'use strict';

  const bdRoot = document.getElementById('ballondorApp');
  const pkRoot = document.getElementById('puskasApp');
  if (!bdRoot && !pkRoot) return;

  // Hợp nhất hồ sơ từ LEGENDS_DATA + BALLONDOR_EXTRA_PROFILES + PUSKAS_EXTRA_PROFILES
  const profileById = new Map();
  for (const src of [window.LEGENDS_DATA, window.BALLONDOR_EXTRA_PROFILES, window.PUSKAS_EXTRA_PROFILES]) {
    for (const p of src || []) {
      if (p && p.id && !profileById.has(p.id)) profileById.set(p.id, p);
    }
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

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function flagImg(code, name, cls) {
    if (!code) return '';
    return `<img class="${cls || 'lg-flag'}" src="assets/fifa/flags/${esc(code)}.webp" alt="${esc(name || code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  const POS_LABEL = { GK: '🧤 Thủ môn', DF: '🛡 Hậu vệ', MF: '⚙ Tiền vệ', FW: '⚡ Tiền đạo' };
  const ERA_LABEL = {
    '1950-1979': '1950 – 1979',
    '1980-1999': '1980 – 1999',
    '2000-2014': '2000 – 2014',
    '2015-2026': '2015 – 2026'
  };

  function renderFullPlayerDossier(p) {
    if (!p) return '<p class="muted">Đang cập nhật hồ sơ chi tiết cầu thủ.</p>';
    const nt = p.nationalTeam || {};
    return `
      <div class="lg-md-layout">
        <div class="lg-md-left">
          <div class="lg-md-photo-card">
            <img loading="lazy" class="lg-md-photo" src="assets/legends/${esc(p.id)}.webp?v=11" alt="${esc(p.name)}" onerror="this.style.opacity='0.15'" />
            <div class="lg-md-num-badge" title="Số áo biểu tượng"><span>#</span><strong>${esc(p.shirtNumber || '—')}</strong></div>
            <span class="lg-md-pos-pill pos-${esc(p.pos || 'FW')}">${esc(POS_LABEL[p.pos] || p.posVi || '')}</span>
            ${p.ballonDor > 0 ? `<span class="lg-md-bdor-pill">🏆 ${p.ballonDor} Quả bóng Vàng</span>` : ''}
          </div>

          <div class="lg-md-shirt-box">
            <div class="lg-md-shirt-head">
              <span class="lg-jersey-emblem"><span>#${esc(p.shirtNumber || '—')}</span></span>
              <div>
                <strong>Số áo gắn liền: #${esc(p.shirtNumber || '—')}</strong>
                ${p.altNumbers && p.altNumbers.length ? `<small>Số áo khác từng mặc: ${p.altNumbers.map((n) => `#${esc(n)}`).join(', ')}</small>` : '<small>Số áo biểu tượng trong sự nghiệp</small>'}
              </div>
            </div>
            <p>${esc(p.shirtNote || '')}</p>
          </div>

          <div class="lg-md-info-card">
            <h4>📋 Thông tin cá nhân</h4>
            <dl class="lg-dl">
              <div><dt>Tên đầy đủ</dt><dd>${esc(p.fullName || p.name)}</dd></div>
              <div><dt>Quốc tịch</dt><dd>${flagImg(p.countryCode, p.countryVi)} <strong>${esc(p.countryVi)}</strong></dd></div>
              <div><dt>Ngày sinh</dt><dd>${esc(p.born || '—')}</dd></div>
              ${p.died ? `<div><dt>Qua đời</dt><dd>${esc(p.died)}</dd></div>` : ''}
              <div><dt>Vị trí</dt><dd>${esc(p.posVi || '—')}</dd></div>
              <div><dt>Chiều cao</dt><dd>${esc(p.height || '—')}</dd></div>
              <div><dt>Chân thuận</dt><dd>${esc(p.foot || '—')}</dd></div>
            </dl>
          </div>
        </div>

        <div class="lg-md-right">
          <div class="lg-md-header">
            <div class="lg-md-eyebrow">${flagImg(p.countryCode, p.countryVi)} <span>${esc((p.countryVi || '').toUpperCase())}</span> · <span>${esc(ERA_LABEL[p.era] || p.era || '')}</span></div>
            <h2>${esc(p.name)}</h2>
            ${p.nickname ? `<div class="lg-md-nick">✨ ${esc(p.nickname)}</div>` : ''}
          </div>

          ${p.quote ? `<blockquote class="lg-md-quote">${esc(p.quote)}</blockquote>` : ''}

          <div class="lg-md-sec">
            <h3>📖 Tiểu sử &amp; Dấu ấn sự nghiệp</h3>
            <p class="lg-md-bio">${esc(p.bio || '')}</p>
          </div>

          <div class="lg-md-sec">
            <h3>🏅 Thành tích cá nhân nổi bật</h3>
            <ul class="lg-honors-list">
              ${window.playerHonorLines(p.individualHonors).map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>
          </div>

          <div class="lg-md-sec">
            <h3>🏟 Sự nghiệp &amp; Thành tích Câu lạc bộ</h3>
            <div class="lg-clubs-list">
              ${(p.clubs || []).map((c) => `
                <div class="lg-club-item">
                  <div class="lg-club-top">
                    <strong class="lg-club-names">${window.renderClubNamesWithLogos ? window.renderClubNamesWithLogos(c.name) : esc(c.name)}</strong>
                    <span class="lg-club-period">${esc(c.period)}</span>
                  </div>
                  ${c.stats ? `<div class="lg-club-stats">📊 ${esc(c.stats)}</div>` : ''}
                  ${window.playerHonorLines(c.honors, 'club').map(h => `<div class="lg-club-honors">🏆 ${esc(h)}</div>`).join('')}
                </div>`).join('')}
            </div>
          </div>

          <div class="lg-md-sec">
            <h3>🏳 Sự nghiệp &amp; Thành tích Đội tuyển Quốc gia</h3>
            <div class="lg-nt-card">
              <div class="lg-nt-top">
                <div class="lg-nt-name">${flagImg(p.countryCode, p.countryVi, 'lg-flag-md')} <strong>ĐTQG ${esc(p.countryVi)}</strong> <span class="muted">(${esc(nt.period || '')})</span></div>
                <div class="lg-nt-kpis">
                  <span><strong>${esc(nt.caps || '—')}</strong> trận</span>
                  <span><strong>${esc(nt.goals || '0')}</strong> bàn</span>
                </div>
              </div>
              <ul class="lg-honors-list nt">
                ${window.playerHonorLines(nt.honors, 'national').map((h) => `<li>${esc(h)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>`;
  }

  // Modal dùng chung cho Quả Bóng Vàng & Bàn Thắng Puskás
  const awardModal = document.createElement('div');
  awardModal.className = 'modal-backdrop hidden';
  awardModal.id = 'awardDetailModal';
  awardModal.innerHTML = `
    <div class="modal-panel lg-modal aw-modal">

      <div id="awardModalBody"></div>
    </div>`;
  document.body.appendChild(awardModal);
  const awardModalBody = awardModal.querySelector('#awardModalBody');
  let modalNavHandler = null;

  function closeAwardModal() {
    modalNavHandler = null;
    awardModalBody.innerHTML = ''; // Dừng video YouTube ngay khi đóng modal!
    awardModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  awardModal.addEventListener('click', (e) => {
    if (e.target === awardModal) closeAwardModal();
  });

  document.addEventListener('keydown', (e) => {
    if (awardModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeAwardModal();
    else if (e.key === 'ArrowLeft' && modalNavHandler) modalNavHandler(-1);
    else if (e.key === 'ArrowRight' && modalNavHandler) modalNavHandler(1);
  });

  // ==========================================================================
  // 1. TRANG QUẢ BÓNG VÀNG (BALLON D'OR: 1956 – 2026)
  // ==========================================================================
  if (bdRoot && Array.isArray(window.BALLONDOR_HISTORY)) {
    const bdHistory = window.BALLONDOR_HISTORY;
    const bdState = {
      query: '',
      decade: 'ALL',
      mode: 'editions', // 'editions' | 'winners'
      playerFilter: ''
    };

    // Bảng tổng sắp cầu thủ nhiều Quả bóng Vàng nhất
    const winCounts = new Map();
    for (const ed of bdHistory) {
      const cur = winCounts.get(ed.id) || { id: ed.id, name: ed.name, code: ed.code, count: 0, years: [], lastClub: ed.club };
      cur.count++;
      cur.years.push(ed.year);
      winCounts.set(ed.id, cur);
    }
    const leaderboard = [...winCounts.values()].sort((a, b) => (b.count - a.count) || (b.years[0] - a.years[0]));

    function getFilteredBd() {
      const q = norm(bdState.query);
      return bdHistory.filter((ed) => {
        if (bdState.playerFilter && ed.id !== bdState.playerFilter) return false;
        if (bdState.decade !== 'ALL') {
          if (bdState.decade === '2020s' && ed.year < 2020) return false;
          if (bdState.decade === '2010s' && (ed.year < 2010 || ed.year > 2019)) return false;
          if (bdState.decade === '2000s' && (ed.year < 2000 || ed.year > 2009)) return false;
          if (bdState.decade === '1990s' && (ed.year < 1990 || ed.year > 1999)) return false;
          if (bdState.decade === '1980s' && (ed.year < 1980 || ed.year > 1989)) return false;
          if (bdState.decade === 'early' && ed.year > 1979) return false;
        }
        if (q) {
          const p = profileById.get(ed.id);
          const hay = norm([
            ed.year, ed.name, ed.club, ed.runnerUp, ed.third, ed.note,
            p ? `${p.countryVi} #${p.shirtNumber} ${p.nickname}` : ''
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function openBdModal(year) {
      const list = getFilteredBd();
      const curList = list.some((x) => x.year === year) ? list : bdHistory;
      const idx = curList.findIndex((x) => x.year === year);
      if (idx < 0) return;
      const ed = curList[idx];
      const p = profileById.get(ed.id);

      awardModalBody.innerHTML = `
        <div class="aw-hero-strip gold">
          <div class="aw-hs-top">
            <span class="aw-pill">🏆 QUẢ BÓNG VÀNG (BALLON D'OR) ${ed.year}</span>
            <span class="aw-pill sub">Lần thứ ${ed.titleNo} · ${esc(ed.club)}</span>
          </div>
          <p class="aw-hs-note">${esc(ed.note)}</p>
          <div class="aw-podium-inline">
            <span class="aw-p1">🥇 <strong>${esc(ed.name)}</strong></span>
            ${ed.runnerUp && ed.runnerUp !== '—' ? `<span>🥈 Á quân: <strong>${esc(ed.runnerUp)}</strong></span>` : ''}
            ${ed.third && ed.third !== '—' ? `<span>🥉 Hạng Ba: <strong>${esc(ed.third)}</strong></span>` : ''}
          </div>
        </div>

        ${renderFullPlayerDossier(p)}
      `;

      awardModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      modalNavHandler = (delta) => {
        const nxt = curList[(idx + delta + curList.length) % curList.length];
        openBdModal(nxt.year);
      };
      window.updatePlayerNav(awardModal, curList.map(x => x.year + ' · ' + x.name), idx, modalNavHandler);
    }

    function renderBallonDor() {
      const filtered = getFilteredBd();
      const topMulti = leaderboard.filter((x) => x.count >= 2);
      const cardsData = bdState.mode === 'winners'
        ? leaderboard.filter((w) => {
            if (bdState.playerFilter && w.id !== bdState.playerFilter) return false;
            const q = norm(bdState.query);
            if (!q) return true;
            const p = profileById.get(w.id);
            return norm(`${w.name} ${w.lastClub} ${w.years.join(' ')} ${p ? p.countryVi + ' #' + p.shirtNumber : ''}`).includes(q);
          })
        : filtered;

      bdRoot.innerHTML = `
        <div class="aw-leaders-box">
          <div class="aw-leaders-title">👑 Bảng Vàng Danh Vọng — Nhiều Quả Bóng Vàng nhất lịch sử (1956 – 2026)</div>
          <div class="aw-leaders-row" id="bdLeaderRow">
            ${topMulti.map((w) => `
              <button type="button" class="aw-leader-chip ${bdState.playerFilter === w.id ? 'active' : ''}" data-bd-player="${esc(w.id)}">
                <img class="aw-lc-ava" src="assets/legends/${esc(w.id)}.webp?v=11" alt="${esc(w.name)}" loading="lazy" />
                <span><strong>${esc(w.name)}</strong><small>${flagImg(w.code, w.name)} ${w.years.slice().reverse().join(', ')}</small></span>
                <em class="aw-lc-cnt">×${w.count}</em>
              </button>`).join('')}
            ${bdState.playerFilter ? '<button type="button" class="btn-ghost btn-sm" id="bdClearPlayer">✕ Xem tất cả</button>' : ''}
          </div>
        </div>

        <div class="lg-toolbar">
          <div class="lg-toolbar-row">
            <div class="mode-seg" id="bdModeSeg">
              <button class="seg-btn ${bdState.mode === 'editions' ? 'active' : ''}" data-bd-mode="editions">📅 70 Kỳ Trao Giải (1956–2026)</button>
              <button class="seg-btn ${bdState.mode === 'winners' ? 'active' : ''}" data-bd-mode="winners">👑 47 Chủ Nhân Quả Bóng Vàng</button>
            </div>
            <div class="search-box lg-search">
              <span class="search-icon">🔍</span>
              <input type="text" id="bdSearchInput" value="${esc(bdState.query)}" placeholder="Tên, năm, CLB, số áo…" autocomplete="off" />
            </div>
          </div>
          ${bdState.mode === 'editions' ? `
            <div class="lg-toolbar-row sub">
              <div class="filter-group" id="bdDecadeFilters">
                <button class="chip sm ${bdState.decade === 'ALL' ? 'active' : ''}" data-bd-dec="ALL">Tất cả (70 kỳ)</button>
                <button class="chip sm ${bdState.decade === '2020s' ? 'active' : ''}" data-bd-dec="2020s">2020 – 2026</button>
                <button class="chip sm ${bdState.decade === '2010s' ? 'active' : ''}" data-bd-dec="2010s">2010 – 2019</button>
                <button class="chip sm ${bdState.decade === '2000s' ? 'active' : ''}" data-bd-dec="2000s">2000 – 2009</button>
                <button class="chip sm ${bdState.decade === '1990s' ? 'active' : ''}" data-bd-dec="1990s">1990 – 1999</button>
                <button class="chip sm ${bdState.decade === '1980s' ? 'active' : ''}" data-bd-dec="1980s">1980 – 1989</button>
                <button class="chip sm ${bdState.decade === 'early' ? 'active' : ''}" data-bd-dec="early">1956 – 1979</button>
              </div>
              <span class="muted" style="font-size:0.76rem;">ℹ️ Năm 2020 France Football hủy trao giải do đại dịch COVID-19</span>
            </div>` : ''}
        </div>

        <div class="lg-grid aw-bd-grid" id="bdGrid">
          ${bdState.mode === 'editions'
            ? cardsData.map((ed) => {
                const p = profileById.get(ed.id);
                const shirt = p ? p.shirtNumber : '';
                return `
                  <article class="lg-card aw-bd-card" data-open-bd="${ed.year}" title="Xem hồ sơ chi tiết · ${esc(ed.name)}">
                    <div class="lg-card-media">
                      <img class="lg-card-photo" src="assets/legends/${esc(ed.id)}.webp?v=11" alt="${esc(ed.name)}" loading="lazy" onerror="this.style.opacity='0.15'" />
                      <div class="lg-card-vignette"></div>
                      <div class="lg-card-top">
                        <span class="aw-year-badge">🏆 ${ed.year}</span>
                        ${shirt ? `<span class="lg-card-num" title="Số áo gắn liền">#${esc(shirt)}</span>` : ''}
                      </div>
                      <span class="lg-bdor-tag">QBV lần thứ ${ed.titleNo}</span>
                      <div class="lg-card-head-overlay">
                        <div class="lg-card-country">${flagImg(ed.code, p ? p.countryVi : ed.code)} <span>${esc(ed.club)}</span></div>
                        <h3>${esc(ed.name)}</h3>
                        <small>${esc(p ? p.posVi : '')}</small>
                      </div>
                    </div>
                    <div class="lg-card-body">
                      <p class="lg-card-hon aw-note-clamp">${esc(ed.note)}</p>
                      <div class="aw-card-podium">
                        ${ed.runnerUp && ed.runnerUp !== '—' ? `<div>🥈 ${esc(ed.runnerUp)}</div>` : ''}
                        ${ed.third && ed.third !== '—' ? `<div>🥉 ${esc(ed.third)}</div>` : ''}
                      </div>
                      <div class="lg-card-foot">
                        <span class="lg-era-tag">${p ? `👕 Số áo #${esc(p.shirtNumber)}` : ''}</span>
                        <span class="lg-open-cue">Xem hồ sơ chi tiết</span>
                      </div>
                    </div>
                  </article>`;
              }).join('')
            : cardsData.map((w) => {
                const p = profileById.get(w.id);
                return `
                  <article class="lg-card aw-bd-card" data-open-bd="${w.years[0]}" title="Xem hồ sơ chi tiết · ${esc(w.name)}">
                    <div class="lg-card-media">
                      <img class="lg-card-photo" src="assets/legends/${esc(w.id)}.webp?v=11" alt="${esc(w.name)}" loading="lazy" onerror="this.style.opacity='0.15'" />
                      <div class="lg-card-vignette"></div>
                      <div class="lg-card-top">
                        <span class="aw-year-badge">🏆 ×${w.count} QBV</span>
                        ${p && p.shirtNumber ? `<span class="lg-card-num">#${esc(p.shirtNumber)}</span>` : ''}
                      </div>
                      <div class="lg-card-head-overlay">
                        <div class="lg-card-country">${flagImg(w.code, p ? p.countryVi : w.code)} <span>${esc(p ? p.countryVi : '')}</span></div>
                        <h3>${esc(w.name)}</h3>
                        <small>Năm đoạt giải: ${w.years.slice().reverse().join(', ')}</small>
                      </div>
                    </div>
                    <div class="lg-card-body">
                      <div class="lg-card-clubs">🏟 ${esc(p ? (p.clubs || []).slice(0, 3).map((c) => c.name).join(' · ') : w.lastClub)}</div>
                      ${p && p.nationalTeam ? `<div class="lg-card-nt">🏳 ĐTQG: <strong>${esc(p.nationalTeam.caps)}</strong> trận · <strong>${esc(p.nationalTeam.goals)}</strong> bàn</div>` : ''}
                      <div class="lg-card-foot">
                        <span class="lg-era-tag">${p ? `👕 Số áo #${esc(p.shirtNumber)}` : ''}</span>
                        <span class="lg-open-cue">Xem hồ sơ chi tiết</span>
                      </div>
                    </div>
                  </article>`;
              }).join('')}
        </div>
      `;

      const lRow = bdRoot.querySelector('#bdLeaderRow');
      if (lRow) lRow.addEventListener('click', (e) => {
        if (e.target.closest('#bdClearPlayer')) { bdState.playerFilter = ''; renderBallonDor(); return; }
        const b = e.target.closest('[data-bd-player]');
        if (!b) return;
        bdState.playerFilter = bdState.playerFilter === b.dataset.bdPlayer ? '' : b.dataset.bdPlayer;
        renderBallonDor();
      });
      const mSeg = bdRoot.querySelector('#bdModeSeg');
      if (mSeg) mSeg.addEventListener('click', (e) => {
        const b = e.target.closest('[data-bd-mode]');
        if (!b) return;
        bdState.mode = b.dataset.bdMode;
        renderBallonDor();
      });
      const decBox = bdRoot.querySelector('#bdDecadeFilters');
      if (decBox) decBox.addEventListener('click', (e) => {
        const b = e.target.closest('[data-bd-dec]');
        if (!b) return;
        bdState.decade = b.dataset.bdDec;
        renderBallonDor();
      });
      const sInp = bdRoot.querySelector('#bdSearchInput');
      if (sInp) sInp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        bdState.query = e.target.value;
        renderBallonDor();
        const ni = bdRoot.querySelector('#bdSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
      const grid = bdRoot.querySelector('#bdGrid');
      if (grid) grid.addEventListener('click', (e) => {
        const card = e.target.closest('[data-open-bd]');
        if (card) openBdModal(parseInt(card.dataset.openBd, 10));
      });
    }

    window.__applyBallonDorUrl = (sp) => {
      renderBallonDor();
      const yr = parseInt(sp.get('year') || '', 10);
      if (yr && bdHistory.some((x) => x.year === yr)) openBdModal(yr);
    };

    renderBallonDor();
  }

  // ==========================================================================
  // 2. TRANG BÀN THẮNG PUSKÁS (FIFA PUSKÁS AWARD: 2009 – 2025) + VIDEO
  // ==========================================================================
  if (pkRoot && Array.isArray(window.PUSKAS_HISTORY)) {
    const pkHistory = window.PUSKAS_HISTORY;
    const pkState = {
      query: '',
      kind: 'ALL' // 'ALL' | 'overhead' | 'volley' | 'skill'
    };

    function classifyGoal(g) {
      const t = norm(`${g.goalType} ${g.goalDesc}`);
      if (/xe dap|moc bong|nga ban den|overhead|bicycle/.test(t)) return 'overhead';
      if (/vo-le|sut xa|dai bac|da phat|knuckleball|volley/.test(t)) return 'volley';
      return 'skill';
    }

    function getFilteredPk() {
      const q = norm(pkState.query);
      return pkHistory.filter((g) => {
        if (pkState.kind !== 'ALL' && classifyGoal(g) !== pkState.kind) return false;
        if (q) {
          const p = profileById.get(g.playerId);
          const hay = norm([
            g.year, g.playerName, g.countryVi, g.club, g.match, g.competition, g.goalType, g.goalDesc,
            p ? `#${p.shirtNumber} ${p.nickname}` : ''
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function openPuskasModal(year) {
      const list = getFilteredPk();
      const curList = list.some((x) => x.year === year) ? list : pkHistory;
      const idx = curList.findIndex((x) => x.year === year);
      if (idx < 0) return;
      const g = curList[idx];
      const p = profileById.get(g.playerId);
      const ytWatchUrl = g.videoId
        ? `https://www.youtube.com/watch?v=${encodeURIComponent(g.videoId)}`
        : `https://www.youtube.com/results?search_query=${encodeURIComponent(g.videoQuery || `${g.playerName} Puskas ${g.year}`)}`;

      awardModalBody.innerHTML = `
        <div class="pk-cinema-box">
          <div class="pk-cinema-head">
            <div>
              <span class="aw-pill">⚽ FIFA PUSKÁS AWARD ${g.year}</span>
              <span class="aw-pill sub">${esc(g.goalType)}</span>
            </div>
            <a class="btn-gold btn-sm pk-yt-btn" href="${esc(ytWatchUrl)}" target="_blank" rel="noopener noreferrer">▶ Xem trực tiếp trên YouTube</a>
          </div>

          ${g.videoId ? `
            <div class="pk-video-frame">
              <iframe
                src="https://www.youtube.com/embed/${esc(g.videoId)}?rel=0"
                title="FIFA Puskás ${g.year} — ${esc(g.playerName)}"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
              </iframe>
            </div>` : ''}

          <div class="pk-goal-summary">
            <h3>${esc(g.match)} <small>· Phút ${esc(g.minute)}</small></h3>
            <div class="pk-goal-meta">
              <span>🏆 ${esc(g.competition)}</span>
              <span>📅 ${esc(g.date)}</span>
              <span>👕 ${esc(g.club)}</span>
            </div>
            <p>${esc(g.goalDesc)}</p>
          </div>
        </div>

        <div class="pk-dossier-divider">👤 Hồ sơ, Số áo &amp; Thành tích chủ nhân siêu phẩm Puskás ${g.year}</div>
        ${renderFullPlayerDossier(p)}
      `;

      awardModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      modalNavHandler = (delta) => {
        const nxt = curList[(idx + delta + curList.length) % curList.length];
        openPuskasModal(nxt.year);
      };
      window.updatePlayerNav(awardModal, curList.map(x => x.year + ' · ' + x.playerName), idx, modalNavHandler);
    }

    function renderPuskas() {
      const filtered = getFilteredPk();
      pkRoot.innerHTML = `
        <div class="lg-stats-bar">
          <div class="lg-stat-pill">⚽ <strong>${pkHistory.length}</strong> Siêu phẩm Puskás (2009 – 2025)</div>
          <div class="lg-stat-pill">🎬 <strong>${pkHistory.filter((x) => x.videoId).length}/${pkHistory.length}</strong> Video bàn thắng tích hợp</div>
          <div class="lg-stat-pill">🌍 <strong>${new Set(pkHistory.map((x) => x.code)).size}</strong> Quốc gia</div>
          <div class="lg-stat-pill">ℹ️ Bấm vào bất kỳ thẻ nào để xem Video siêu phẩm + Hồ sơ, Số áo &amp; Thành tích cầu thủ</div>
        </div>

        <div class="lg-toolbar">
          <div class="lg-toolbar-row">
            <div class="search-box lg-search">
              <span class="search-icon">🔍</span>
              <input type="text" id="pkSearchInput" value="${esc(pkState.query)}" placeholder="Tìm theo tên cầu thủ, trận đấu, năm (Garnacho, Son, Zlatan, Ronaldo, 2025...)" autocomplete="off" />
            </div>
            <div class="filter-group" id="pkKindFilters">
              <button class="chip ${pkState.kind === 'ALL' ? 'active' : ''}" data-pk-kind="ALL">🌍 Tất cả (${pkHistory.length})</button>
              <button class="chip ${pkState.kind === 'overhead' ? 'active' : ''}" data-pk-kind="overhead">🤸 Xe đạp chổng ngược / Ngả bàn đèn</button>
              <button class="chip ${pkState.kind === 'volley' ? 'active' : ''}" data-pk-kind="volley">🚀 Sút xa / Vô-lê / Đá phạt</button>
              <button class="chip ${pkState.kind === 'skill' ? 'active' : ''}" data-pk-kind="skill">⚡ Solo / Rabona / Bọ cạp</button>
            </div>
          </div>
        </div>

        <div class="pk-grid" id="pkGrid">
          ${filtered.map((g) => {
            const p = profileById.get(g.playerId);
            const shirt = p ? p.shirtNumber : '';
            return `
              <article class="pk-card" data-open-pk="${g.year}" title="Xem hồ sơ chi tiết · ${esc(g.playerName)}">
                <div class="pk-card-media">
                  <img class="lg-card-photo" src="assets/legends/${esc(g.playerId)}.webp?v=11" alt="${esc(g.playerName)}" loading="lazy" onerror="this.style.opacity='0.15'" />
                  <div class="lg-card-vignette"></div>
                  <div class="lg-card-top">
                    <span class="aw-year-badge">⚽ PUSKÁS ${g.year}</span>
                    ${shirt ? `<span class="lg-card-num" title="Số áo gắn liền">#${esc(shirt)}</span>` : ''}
                  </div>
                  <span class="pk-play-pill">▶ Video bàn thắng</span>
                  <div class="lg-card-head-overlay">
                    <div class="lg-card-country">${flagImg(g.code, g.countryVi)} <span>${esc(g.club)} · ${esc(g.date)}</span></div>
                    <h3>${esc(g.playerName)}</h3>
                    <small>${esc(g.goalType)}</small>
                  </div>
                </div>
                <div class="pk-card-body">
                  <div class="pk-match-line">⚔ <strong>${esc(g.match)}</strong> <span>(${esc(g.minute)})</span></div>
                  <div class="pk-comp-line">🏆 ${esc(g.competition)}</div>
                  <p class="pk-desc">${esc(g.goalDesc)}</p>
                  <div class="lg-card-foot">
                    <span class="lg-era-tag">${shirt ? `👕 Số áo #${esc(shirt)}` : ''}</span>
                    <span class="lg-open-cue">Xem hồ sơ chi tiết</span>
                  </div>
                </div>
              </article>`;
          }).join('')}
        </div>
      `;

      const kBox = pkRoot.querySelector('#pkKindFilters');
      if (kBox) kBox.addEventListener('click', (e) => {
        const b = e.target.closest('[data-pk-kind]');
        if (!b) return;
        pkState.kind = b.dataset.pkKind;
        renderPuskas();
      });
      const sInp = pkRoot.querySelector('#pkSearchInput');
      if (sInp) sInp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        pkState.query = e.target.value;
        renderPuskas();
        const ni = pkRoot.querySelector('#pkSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
      const grid = pkRoot.querySelector('#pkGrid');
      if (grid) grid.addEventListener('click', (e) => {
        const card = e.target.closest('[data-open-pk]');
        if (card) openPuskasModal(parseInt(card.dataset.openPk, 10));
      });
    }

    window.__applyPuskasUrl = (sp) => {
      renderPuskas();
      const yr = parseInt(sp.get('year') || '', 10);
      if (yr && pkHistory.some((x) => x.year === yr)) openPuskasModal(yr);
    };

    renderPuskas();
  }
})();
