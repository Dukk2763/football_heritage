// ============================================================================
// GIAO DIỆN TRANG HUYỀN THOẠI BÓNG ĐÁ THẾ GIỚI (HALL OF FAME)
// - Ảnh chân dung thực tế, số áo biểu tượng gắn liền, thông tin cá nhân
// - Thành tích cá nhân, sự nghiệp CLB & thành tích ĐTQG
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('legendsApp');
  if (!root || !Array.isArray(window.LEGENDS_DATA) || !window.LEGENDS_DATA.length) return;

  const puskasExtraIds = new Set((window.PUSKAS_EXTRA_PROFILES || []).map((p) => p && p.id));
  const legends = (window.FHPlayers || window.LEGENDS_DATA || []).filter((p) => p && !puskasExtraIds.has(p.id));
  const byId = new Map(legends.map((l) => [l.id, l]));

  const state = {
    query: '',
    pos: 'ALL',
    era: 'ALL',
    shirt: 'ALL',
    activeId: null
  };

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

  function getFiltered() {
    const q = norm(state.query);
    return legends.filter((l) => {
      if (state.pos !== 'ALL' && l.pos !== state.pos) return false;
      if (state.era !== 'ALL' && l.era !== state.era) return false;
      if (state.shirt !== 'ALL') {
        const nums = [String(l.shirtNumber), ...(l.altNumbers || []).map(String)];
        if (!nums.includes(state.shirt)) return false;
      }
      if (q) {
        const hay = norm([
          l.name, l.fullName, l.nickname, l.countryVi, l.countryCode,
          l.posVi, `#${l.shirtNumber}`, l.shirtNumber,
          ...(l.altNumbers || []).map((n) => `#${n}`),
          ...(l.clubs || []).map((c) => `${c.name} ${c.honors}`),
          ...(l.individualHonors || [])
        ].join(' '));
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // ---------------- MODAL HỒ SƠ HUYỀN THOẠI ----------------
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop hidden';
  modal.id = 'legendProfileModal';
  modal.innerHTML = `
    <div class="modal-panel lg-modal">

      <div id="legendModalBody"></div>
    </div>`;
  document.body.appendChild(modal);
  const modalBody = modal.querySelector('#legendModalBody');

  function syncUrl() {
    if (window.__kitRouter) {
      window.__kitRouter.setSubParams('legends', {
        id: state.activeId || ''
      }, false);
    }
  }

  function closeModal() {
    state.activeId = null;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    syncUrl();
  }

  function openLegend(id) {
    const l = byId.get(id);
    if (!l) return;
    state.activeId = l.id;
    const list = getFiltered();
    const curList = list.some((x) => x.id === l.id) ? list : legends;
    const idx = curList.findIndex((x) => x.id === l.id);

    const nt = l.nationalTeam || {};
    modalBody.innerHTML = `
      <div class="lg-md-layout">
        <div class="lg-md-left">
          <div class="lg-md-photo-card">
            <img loading="lazy" class="lg-md-photo" src="assets/legends/${esc(l.id)}.webp?v=11" alt="${esc(l.name)}" onerror="this.style.opacity='0.15'" />
            <div class="lg-md-num-badge" title="Số áo biểu tượng"><span>#</span><strong>${esc(l.shirtNumber)}</strong></div>
            <span class="lg-md-pos-pill pos-${esc(l.pos)}">${esc(POS_LABEL[l.pos] || l.posVi)}</span>
            ${l.ballonDor > 0 ? `<span class="lg-md-bdor-pill">🏆 ${l.ballonDor} Quả bóng Vàng</span>` : ''}
          </div>

          <div class="lg-md-shirt-box">
            <div class="lg-md-shirt-head">
              <span class="lg-jersey-emblem"><span>#${esc(l.shirtNumber)}</span></span>
              <div>
                <strong>Số áo gắn liền: #${esc(l.shirtNumber)}</strong>
                ${l.altNumbers && l.altNumbers.length ? `<small>Số áo khác từng mặc: ${l.altNumbers.map((n) => `#${esc(n)}`).join(', ')}</small>` : '<small>Số áo biểu tượng xuyên suốt sự nghiệp</small>'}
              </div>
            </div>
            <p>${esc(l.shirtNote)}</p>
          </div>

          <div class="lg-md-info-card">
            <h4>📋 Thông tin cá nhân</h4>
            <dl class="lg-dl">
              <div><dt>Tên đầy đủ</dt><dd>${esc(l.fullName)}</dd></div>
              <div><dt>Quốc tịch</dt><dd>${flagImg(l.countryCode, l.countryVi)} <strong>${esc(l.countryVi)}</strong></dd></div>
              <div><dt>Ngày sinh</dt><dd>${esc(l.born)}</dd></div>
              ${l.died ? `<div><dt>Qua đời</dt><dd>${esc(l.died)}</dd></div>` : ''}
              <div><dt>Vị trí</dt><dd>${esc(l.posVi)}</dd></div>
              <div><dt>Chiều cao</dt><dd>${esc(l.height)}</dd></div>
              <div><dt>Chân thuận</dt><dd>${esc(l.foot)}</dd></div>
              <div><dt>Thời kỳ đỉnh cao</dt><dd>${esc(ERA_LABEL[l.era] || l.era)}</dd></div>
            </dl>
          </div>
        </div>

        <div class="lg-md-right">
          <div class="lg-md-header">
            <div class="lg-md-eyebrow">${flagImg(l.countryCode, l.countryVi)} <span>${esc(l.countryVi.toUpperCase())}</span> · <span>${esc(ERA_LABEL[l.era] || l.era)}</span></div>
            <h2>${esc(l.name)}</h2>
            <div class="lg-md-nick">✨ ${esc(l.nickname)}</div>
          </div>

          ${l.quote ? `<blockquote class="lg-md-quote">${esc(l.quote)}</blockquote>` : ''}

          <div class="lg-md-sec">
            <h3>📖 Tiểu sử &amp; Di sản sân cỏ</h3>
            <p class="lg-md-bio">${esc(l.bio)}</p>
          </div>

          <div class="lg-md-sec">
            <h3>🏅 Thành tích cá nhân nổi bật</h3>
            <ul class="lg-honors-list">
              ${window.playerHonorLines(l.individualHonors).map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>
          </div>

          <div class="lg-md-sec">
            <h3>🏟 Sự nghiệp &amp; Thành tích Câu lạc bộ</h3>
            <div class="lg-clubs-list">
              ${(l.clubs || []).map((c) => `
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
                <div class="lg-nt-name">${flagImg(l.countryCode, l.countryVi, 'lg-flag-md')} <strong>ĐTQG ${esc(l.countryVi)}</strong> <span class="muted">(${esc(nt.period || '')})</span></div>
                <div class="lg-nt-kpis">
                  <span><strong>${esc(nt.caps || '—')}</strong> trận</span>
                  <span><strong>${esc(nt.goals || '0')}</strong> bàn thắng</span>
                </div>
              </div>
              <ul class="lg-honors-list nt">
                ${window.playerHonorLines(nt.honors, 'national').map((h) => `<li>${esc(h)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    syncUrl();

    window.updatePlayerNav(modal, curList.map(x => x.name), idx, delta => {
      openLegend(curList[(idx + delta + curList.length) % curList.length].id);
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const list = getFiltered();
      const curList = list.some((x) => x.id === state.activeId) ? list : legends;
      const idx = curList.findIndex((x) => x.id === state.activeId);
      if (idx < 0) return;
      const next = curList[(idx + (e.key === 'ArrowRight' ? 1 : -1) + curList.length) % curList.length];
      openLegend(next.id);
    }
  });

  function render() {
    const filtered = getFiltered();
    const totalBdor = legends.reduce((s, l) => s + (l.ballonDor || 0), 0);
    const iconicNums = ['10', '7', '9', '1', '8', '11', '14', '5', '4', '3', '6', '13'];

    root.innerHTML = `
      <div class="lg-stats-bar">
        <div class="lg-stat-pill">⭐ <strong>${legends.length}</strong> Huyền thoại Thế giới</div>
        <div class="lg-stat-pill">🏆 <strong>${totalBdor}</strong> Quả bóng Vàng hội tụ</div>
        <div class="lg-stat-pill">🌍 <strong>${new Set(legends.map((l) => l.countryCode)).size}</strong> Quốc gia</div>
        <div class="lg-stat-pill">👕 Đầy đủ số áo biểu tượng, thành tích cá nhân, CLB &amp; ĐTQG</div>
      </div>

      <div class="lg-toolbar">
        <div class="lg-toolbar-row">
          <div class="search-box lg-search">
            <span class="search-icon">🔍</span>
            <input type="text" id="lgSearchInput" value="${esc(state.query)}" placeholder="Tên, CLB hoặc số áo…" autocomplete="off" />
          </div>
          <div class="filter-group" id="lgPosFilters">
            <button class="chip ${state.pos === 'ALL' ? 'active' : ''}" data-lpos="ALL">🌍 Tất cả (${legends.length})</button>
            <button class="chip ${state.pos === 'FW' ? 'active' : ''}" data-lpos="FW">⚡ Tiền đạo</button>
            <button class="chip ${state.pos === 'MF' ? 'active' : ''}" data-lpos="MF">⚙ Tiền vệ</button>
            <button class="chip ${state.pos === 'DF' ? 'active' : ''}" data-lpos="DF">🛡 Hậu vệ</button>
            <button class="chip ${state.pos === 'GK' ? 'active' : ''}" data-lpos="GK">🧤 Thủ môn</button>
          </div>
        </div>

        <div class="lg-toolbar-row sub">
          <div class="filter-group" id="lgEraFilters">
            <button class="chip sm ${state.era === 'ALL' ? 'active' : ''}" data-lera="ALL">Mọi thời đại</button>
            ${Object.entries(ERA_LABEL).map(([k, lbl]) =>
              `<button class="chip sm ${state.era === k ? 'active' : ''}" data-lera="${k}">${lbl}</button>`
            ).join('')}
          </div>
          <div class="lg-shirt-filters" id="lgShirtFilters">
            <span class="muted">Số áo:</span>
            <button class="lg-num-chip ${state.shirt === 'ALL' ? 'active' : ''}" data-lshirt="ALL">Tất cả</button>
            ${iconicNums.map((n) =>
              `<button class="lg-num-chip ${state.shirt === n ? 'active' : ''}" data-lshirt="${n}">#${n}</button>`
            ).join('')}
          </div>
        </div>
      </div>

      ${filtered.length ? `
        <div class="lg-grid" id="lgGrid">
          ${filtered.map((l) => `
            <article class="lg-card" data-open-legend="${esc(l.id)}" title="Xem hồ sơ chi tiết · ${esc(l.name)}">
              <div class="lg-card-media">
                <img class="lg-card-photo" src="assets/legends/${esc(l.id)}.webp?v=11" alt="${esc(l.name)}" loading="lazy" onerror="this.style.opacity='0.15'" />
                <div class="lg-card-vignette"></div>
                <div class="lg-card-top">
                  <span class="lg-pos-badge pos-${esc(l.pos)}">${esc(l.pos)}</span>
                  <span class="lg-card-num" title="Số áo huyền thoại">#${esc(l.shirtNumber)}</span>
                </div>
                ${l.ballonDor > 0 ? `<span class="lg-bdor-tag">🏆 x${l.ballonDor} QBV</span>` : ''}
                <div class="lg-card-head-overlay">
                  <div class="lg-card-country">${flagImg(l.countryCode, l.countryVi)} <span>${esc(l.countryVi)}</span></div>
                  <h3>${esc(l.name)}</h3>
                  <small>${esc(l.nickname)}</small>
                </div>
              </div>
              <div class="lg-card-body">
                <div class="lg-card-clubs">🏟 ${esc((l.clubs || []).slice(0, 3).map((c) => c.name).join(' · '))}</div>
                <div class="lg-card-nt">🏳 ĐTQG: <strong>${esc(l.nationalTeam.caps)}</strong> trận · <strong>${esc(l.nationalTeam.goals)}</strong> bàn</div>
                <p class="lg-card-hon">${esc(window.playerHonorLines(l.individualHonors)[0] || '')}</p>
                <div class="lg-card-foot">
                  <span class="lg-era-tag">${esc(ERA_LABEL[l.era] || l.era)}</span>
                  <span class="lg-open-cue">Xem hồ sơ chi tiết</span>
                </div>
              </div>
            </article>`).join('')}
        </div>` : `
        <div class="empty-state">
          <h3>Không tìm thấy huyền thoại phù hợp</h3>
          <p class="muted">Thử xóa bộ lọc hoặc tìm theo tên, quốc gia, CLB hoặc số áo (#10, #7, #9...).</p>
        </div>`}
    `;

    const sInp = root.querySelector('#lgSearchInput');
    if (sInp) {
      sInp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.query = e.target.value;
        render();
        const ni = root.querySelector('#lgSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }
    const posBox = root.querySelector('#lgPosFilters');
    if (posBox) posBox.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lpos]');
      if (!b) return;
      state.pos = b.dataset.lpos;
      render();
    });
    const eraBox = root.querySelector('#lgEraFilters');
    if (eraBox) eraBox.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lera]');
      if (!b) return;
      state.era = b.dataset.lera;
      render();
    });
    const shirtBox = root.querySelector('#lgShirtFilters');
    if (shirtBox) shirtBox.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lshirt]');
      if (!b) return;
      state.shirt = b.dataset.lshirt;
      render();
    });
    const grid = root.querySelector('#lgGrid');
    if (grid) grid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-legend]');
      if (card) openLegend(card.dataset.openLegend);
    });
  }

  window.__applyLegendsUrl = (sp) => {
    const id = sp.get('id') || '';
    render();
    if (id && byId.has(id)) openLegend(id);
  };

  render();
})();
