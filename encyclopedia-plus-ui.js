// ============================================================================
// BÁCH KHOA MỞ RỘNG FOOTBALL HERITAGE (4 CHUYÊN TRANG):
// 1. Kỷ Lục Chuyển Nhượng & Đánh Giá Bom Tấn / Bom Xịt (#transfersApp · ?view=transfers)
// 2. Bách Khoa Thánh Địa Sân Vận Động Thế Giới & Việt Nam (#stadiumsApp · ?view=stadiums)
// 3. Tái Hiện Trận Cầu Kinh Điển & Sa Bàn Chiến Thuật (#classicMatchesApp · ?view=classic-matches)
// 4. Ngày Này Năm Xưa — Lịch 366 Ngày Bóng Đá (#onThisDayApp · ?view=on-this-day)
// ============================================================================
(function () {
  'use strict';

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
      .replace(/đ/gi, 'd')
      .replace(/æ/gi, 'ae')
      .replace(/ø/gi, 'o')
      .replace(/ß/g, 'ss')
      .toLowerCase()
      .trim();
  }

  const HIST_FLAG_URI = {
    URS: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 24"><rect width="36" height="24" fill="#cc0000"/><polygon points="7,3 7.7,5 9.8,5 8.1,6.2 8.7,8.2 7,7 5.3,8.2 5.9,6.2 4.2,5 6.3,5" fill="none" stroke="#ffd700" stroke-width="0.8"/><path d="M5.2,13.8 A3.4,3.4 0 1,0 9.4,9.3 M5.4,9.8 L9.6,14 M4.8,10.6 L6.5,8.9" fill="none" stroke="#ffd700" stroke-width="1.25" stroke-linecap="round"/></svg>'),
    YUG: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 24"><rect width="36" height="8" fill="#003893"/><rect y="8" width="36" height="8" fill="#ffffff"/><rect y="16" width="36" height="8" fill="#dd0000"/><polygon points="18,7 19.3,10.8 23.2,10.8 20,13.1 21.2,17 18,14.6 14.8,17 16,13.1 12.8,10.8 16.7,10.8" fill="#dd0000" stroke="#ffd700" stroke-width="0.8"/></svg>'),
    TCH: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 24"><rect width="36" height="12" fill="#ffffff"/><rect y="12" width="36" height="12" fill="#d7141a"/><polygon points="0,0 18,12 0,24" fill="#11457e"/></svg>')
  };

  function flagImg(code, cls) {
    if (!code) return '';
    const src = HIST_FLAG_URI[code] || `assets/nations/flags/${esc(code)}.webp`;
    return `<img class="${cls || 'lg-flag'}" src="${src}" alt="${esc(code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function fmtFeeM(val) {
    const n = Number(val) || 0;
    return '€' + n.toLocaleString('vi-VN', { minimumFractionDigits: n % 1 ? 1 : 0, maximumFractionDigits: 2 }) + 'M';
  }

  // ==========================================================================
  // 1. KỶ LỤC CHUYỂN NHƯỢNG & BOM TẤN / BOM XỊT (?view=transfers)
  // ==========================================================================
  function initTransfers() {
    const root = document.getElementById('transfersApp');
    const items = window.TRANSFERS_DATA || [];
    if (!root || !items.length) return;

    const VERDICT_META = {
      masterpiece: { label: 'Siêu bom tấn để đời', cls: 'vd-master' },
      hit: { label: 'Thành công lớn', cls: 'vd-hit' },
      mixed: { label: 'Trái chiều', cls: 'vd-mixed' },
      flop: { label: 'Bom xịt đắt giá', cls: 'vd-flop' }
    };

    const state = {
      pos: 'ALL',
      decade: 'ALL',
      verdict: 'ALL',
      sortBy: 'fee', // 'fee' | 'inflation' | 'impact' | 'year'
      sortDir: 'desc',
      q: '',
      activeId: ''
    };

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop hidden';
    modal.id = 'transfersModal';
    modal.innerHTML = `<div class="modal-panel lg-modal hc-modal"><div id="transfersModalBody"></div></div>`;
    document.body.appendChild(modal);
    const modalBody = modal.querySelector('#transfersModalBody');

    function closeModal() {
      state.activeId = '';
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepDetail(e.key === 'ArrowRight' ? 1 : -1);
      }
    });

    function getFiltered() {
      const q = norm(state.q);
      const list = items.filter((it) => {
        if (state.pos !== 'ALL' && it.pos !== state.pos) return false;
        if (state.decade !== 'ALL' && it.decade !== state.decade) return false;
        if (state.verdict !== 'ALL' && it.verdict !== state.verdict) return false;
        if (q && !norm(`${it.player} ${it.fromClub} ${it.toClub} ${it.countryVi} ${it.year} ${it.headline} ${it.summary}`).includes(q)) return false;
        return true;
      });
      const mul = state.sortDir === 'asc' ? 1 : -1;
      return [...list].sort((a, b) => {
        const va = state.sortBy === 'inflation' ? a.inflation2026M : state.sortBy === 'impact' ? a.impactScore : state.sortBy === 'year' ? a.year : a.feeM;
        const vb = state.sortBy === 'inflation' ? b.inflation2026M : state.sortBy === 'impact' ? b.impactScore : state.sortBy === 'year' ? b.year : b.feeM;
        if (va !== vb) return (va - vb) * mul;
        return b.feeM - a.feeM;
      });
    }

    function stepDetail(delta) {
      const seq = getFiltered();
      const list = seq.length ? seq : items;
      const idx = list.findIndex((x) => x.id === state.activeId);
      if (idx < 0) return;
      openDetail(list[(idx + delta + list.length) % list.length].id);
    }

    function openDetail(id) {
      const it = items.find((x) => x.id === id);
      if (!it) return;
      state.activeId = it.id;
      const seq = getFiltered();
      const list = seq.some((x) => x.id === it.id) ? seq : items;
      const idx = list.findIndex((x) => x.id === it.id);
      const vm = VERDICT_META[it.verdict] || VERDICT_META.mixed;

      modal.scrollTop = 0;
      const panel = modal.querySelector('.modal-panel');
      if (panel) panel.scrollTop = 0;

      modalBody.innerHTML = `
        <div class="tf-modal-wrap">
          <div class="tf-md-top">
            <div class="tf-md-avatar">
              <img src="${esc(it.photo)}" alt="${esc(it.player)}" onerror="this.style.opacity='0.2'" />
            </div>
            <div class="tf-md-title">
              <div class="tf-md-tags">
                <span class="hc-pill">Mùa ${esc(it.season)} (${it.year})</span>
                ${it.isWorldRecord ? '<span class="hc-pill is-gold">Phá Kỷ Lục Thế Giới Thời Điểm Mua</span>' : ''}
                <span class="tf-verdict-pill ${vm.cls}">${esc(vm.label)} · ${it.impactScore.toFixed(1)}/10</span>
              </div>
              <h2>${esc(it.player)}</h2>
              <div class="tf-md-route">
                <span>${flagImg(it.countryCode)} ${esc(it.countryVi)} · Vị trí: <strong>${esc(it.pos)}</strong></span>
              </div>
              <div class="tf-club-bridge">
                <div class="tf-cb-side">
                  ${it.fromLogo ? `<img src="${esc(it.fromLogo)}" alt="" onerror="this.style.display='none'" />` : ''}
                  <div><small>CLB BÁN</small><strong>${esc(it.fromClub)}</strong></div>
                </div>
                <span class="tf-cb-arrow">→</span>
                <div class="tf-cb-side to">
                  ${it.toLogo ? `<img src="${esc(it.toLogo)}" alt="" onerror="this.style.display='none'" />` : ''}
                  <div><small>CLB CHIÊU MỘ</small><strong>${esc(it.toClub)}</strong></div>
                </div>
              </div>
            </div>
          </div>

          <div class="tf-kpi-strip">
            <div class="tf-kpi-box highlight">
              <small>PHÍ CHUYỂN NHƯỢNG GỐC</small>
              <strong>${esc(fmtFeeM(it.feeM))}</strong>
            </div>
            <div class="tf-kpi-box">
              <small>QUY ĐỔI TRƯỢT GIÁ BÓNG ĐÁ 2026</small>
              <strong>${esc(fmtFeeM(it.inflation2026M))}</strong>
            </div>
            <div class="tf-kpi-box">
              <small>ĐIỂM HIỆU QUẢ ĐÓNG GÓP</small>
              <strong>${it.impactScore.toFixed(1)} / 10</strong>
            </div>
          </div>

          <div class="hc-section-card">
            <h4>Đóng góp thực tế tại ${esc(it.toClub)}</h4>
            <p><strong>${esc(it.statsAtClub)}</strong></p>
          </div>

          <div class="hc-section-card">
            <h4>${esc(it.headline)}</h4>
            <p>${esc(it.summary)}</p>
            <p style="margin-top:10px;">${esc(it.analysis)}</p>
          </div>
        </div>
      `;

      if (typeof window.updatePlayerNav === 'function') {
        window.updatePlayerNav(
          modal,
          list.map((x) => `${x.player} (${fmtFeeM(x.feeM)})`),
          idx,
          (d) => stepDetail(d),
          'Thương vụ'
        );
      }
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function sortTh(key, label) {
      const active = state.sortBy === key;
      const arrow = active ? (state.sortDir === 'desc' ? '↓' : '↑') : '⇅';
      return `<th class="num mv-th-sortable"><button type="button" class="mv-sort-btn ${active ? 'active' : ''}" data-tf-sort="${key}"><span>${esc(label)}</span><em class="mv-sort-arrow">${arrow}</em></button></th>`;
    }

    function render() {
      const list = getFiltered();
      const masterpieces = items.filter((x) => x.verdict === 'masterpiece').length;
      const flops = items.filter((x) => x.verdict === 'flop').length;

      root.innerHTML = `
        <div class="tf-summary-grid">
          <div class="mv-stat-card"><small>KỶ LỤC MỌI THỜI ĐẠI</small><strong>€222,0M</strong><span>Neymar Jr (Barca → PSG, 2017)</span></div>
          <div class="mv-stat-card"><small>ĐỈNH CAO QUY ĐỔI TRƯỢT GIÁ</small><strong>€318,0M</strong><span>Theo quy mô doanh thu bóng đá 2026</span></div>
          <div class="mv-stat-card"><small>SIÊU BOM TẤN ĐỂ ĐỜI</small><strong>${masterpieces} thương vụ</strong><span>Ronaldo 2009, Salah, Haaland, Van Dijk, Modrić...</span></div>
          <div class="mv-stat-card"><small>BOM XỊT ĐẮT GIÁ</small><strong>${flops} thương vụ</strong><span>Hazard, Coutinho, Lukaku 2021, Neymar Al-Hilal...</span></div>
        </div>

        <div class="hc-toolbar">
          <div class="hc-filter-groups">
            <div class="chip-row">
              ${[['ALL', 'Tất cả đánh giá'], ['masterpiece', 'Siêu bom tấn'], ['hit', 'Thành công'], ['mixed', 'Trái chiều'], ['flop', 'Bom xịt']].map(([id, lbl]) =>
                `<button type="button" class="chip sm ${state.verdict === id ? 'active' : ''}" data-tf-verdict="${id}">${esc(lbl)}</button>`
              ).join('')}
            </div>
            <div class="chip-row">
              ${[['ALL', 'Mọi vị trí'], ['FW', 'Tiền đạo (FW)'], ['MF', 'Tiền vệ (MF)'], ['DF', 'Hậu vệ (DF)'], ['GK', 'Thủ môn (GK)']].map(([id, lbl]) =>
                `<button type="button" class="chip sm ${state.pos === id ? 'active' : ''}" data-tf-pos="${id}">${esc(lbl)}</button>`
              ).join('')}
              <span class="nav-sep"></span>
              ${[['ALL', 'Mọi thời kỳ'], ['2020s', '2020–2026'], ['2010s', '2010–2019'], ['2000s', '2000–2009'], ['pre2000', 'Trước 2000']].map(([id, lbl]) =>
                `<button type="button" class="chip sm ${state.decade === id ? 'active' : ''}" data-tf-dec="${id}">${esc(lbl)}</button>`
              ).join('')}
            </div>
          </div>
          <div class="search-box" style="max-width:320px;">
            <input type="text" id="tfSearchInput" value="${esc(state.q)}" placeholder="Tìm cầu thủ, Real Madrid, Barca, Liverpool..." autocomplete="off" />
          </div>
        </div>

        <div class="mv-table-wrap">
          <table class="mv-table tf-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Cầu thủ</th>
                <th>Hành trình Chuyển nhượng</th>
                ${sortTh('year', 'Năm')}
                ${sortTh('fee', 'Phí gốc')}
                ${sortTh('inflation', 'Quy đổi 2026')}
                ${sortTh('impact', 'Điểm & Đánh giá')}
              </tr>
            </thead>
            <tbody>
              ${list.map((it, idx) => {
                const vm = VERDICT_META[it.verdict] || VERDICT_META.mixed;
                return `
                  <tr class="mv-row-click" data-open-tf="${esc(it.id)}">
                    <td class="mv-td-rank">#${idx + 1}</td>
                    <td>
                      <div class="mv-entity-cell">
                        <img class="mv-player-thumb" src="${esc(it.photo)}" alt="" loading="lazy" onerror="this.style.opacity='0.25'" />
                        <div>
                          <strong>${esc(it.player)} ${it.isWorldRecord ? '<span class="tf-wr-tag">Kỷ lục TG</span>' : ''}</strong>
                          <small>${flagImg(it.countryCode)} ${esc(it.countryVi)} · ${esc(it.pos)}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div class="tf-route-cell">
                        <span class="tf-club-inline">${it.fromLogo ? `<img src="${esc(it.fromLogo)}" alt="" loading="lazy" onerror="this.style.display='none'" />` : ''}${esc(it.fromClub)}</span>
                        <em class="tf-arr">→</em>
                        <strong class="tf-club-inline">${it.toLogo ? `<img src="${esc(it.toLogo)}" alt="" loading="lazy" onerror="this.style.display='none'" />` : ''}${esc(it.toClub)}</strong>
                      </div>
                      <small class="tf-sub-stats">${esc(it.statsAtClub)}</small>
                    </td>
                    <td class="num">${it.year}</td>
                    <td class="num"><strong class="gold-text">${esc(fmtFeeM(it.feeM))}</strong></td>
                    <td class="num mv-muted-num">${esc(fmtFeeM(it.inflation2026M))}</td>
                    <td class="num">
                      <span class="tf-verdict-pill ${vm.cls}">${it.impactScore.toFixed(1)} · ${esc(vm.label)}</span>
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

      root.querySelectorAll('[data-tf-verdict]').forEach((b) => b.addEventListener('click', () => { state.verdict = b.dataset.tfVerdict; render(); }));
      root.querySelectorAll('[data-tf-pos]').forEach((b) => b.addEventListener('click', () => { state.pos = b.dataset.tfPos; render(); }));
      root.querySelectorAll('[data-tf-dec]').forEach((b) => b.addEventListener('click', () => { state.decade = b.dataset.tfDec; render(); }));
      root.querySelectorAll('[data-tf-sort]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.tfSort;
        if (state.sortBy === k) state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        else { state.sortBy = k; state.sortDir = 'desc'; }
        render();
      }));
      const inp = root.querySelector('#tfSearchInput');
      if (inp) {
        inp.addEventListener('input', (e) => {
          const p = e.target.selectionStart;
          state.q = e.target.value;
          render();
          const n = root.querySelector('#tfSearchInput');
          if (n) { n.focus(); n.setSelectionRange(p, p); }
        });
      }
      root.querySelectorAll('[data-open-tf]').forEach((row) => row.addEventListener('click', () => openDetail(row.dataset.openTf)));
    }

    window.__applyTransfersUrl = (sp) => {
      const id = sp.get('id');
      render();
      if (id) openDetail(id);
    };
    render();
  }

  // ==========================================================================
  // 2. BÁCH KHOA THÁNH ĐỊA SÂN VẬN ĐỘNG (?view=stadiums + Cross-link toàn web)
  // ==========================================================================
  function initStadiums() {
    const root = document.getElementById('stadiumsApp');
    const items = window.STADIUMS_DATA || window.HERITAGE_STADIUMS || [];
    if (!items.length) return;

    const REGION_VIEWPORTS = {
      ALL: { x: -174, y: -74, w: 348, h: 134, label: 'Toàn cầu' },
      UEFA: { x: -14.5, y: -59.5, w: 38, h: 24.5, label: 'Châu Âu (UEFA)' },
      CONMEBOL: { x: -84, y: -13, w: 54, h: 64, label: 'Nam Mỹ (CONMEBOL)' },
      CONCACAF: { x: -124, y: -52, w: 66, h: 42, label: 'Bắc & Trung Mỹ' },
      AFC: { x: 42, y: -47, w: 106, h: 56, label: 'Châu Á (AFC)' },
      CAF: { x: -20, y: -38, w: 74, h: 74, label: 'Châu Phi (CAF)' },
      VIE: { x: 100.5, y: -24.2, w: 17.5, h: 16.4, label: 'Việt Nam & Hoàng Sa - Trường Sa' }
    };

    const CONFED_COLORS = {
      UEFA: '#60a5fa',
      CONMEBOL: '#34d399',
      CONCACAF: '#c084fc',
      AFC: '#2dd4bf',
      CAF: '#fb923c',
      VIE: '#facc15'
    };

    const state = {
      confed: 'ALL',
      sortBy: 'default', // 'default' | 'capacity' | 'oldest'
      q: '',
      activeId: '',
      hoveredPinId: '',
      vb: { ...REGION_VIEWPORTS.ALL }
    };

    let worldSvgPathsHtml = '';
    let worldLoading = false;

    function stdThumbSrc(s) {
      return s && s.id ? `assets/heritage/thumbs/${s.id}.webp` : (s?.img || '');
    }

    function buildWorldPaths() {
      if (worldSvgPathsHtml) return worldSvgPathsHtml;
      if (!Array.isArray(window.WorldShapes) || !window.WorldShapes.length) return '';
      const stadiumCodes = new Set(items.map((s) => s.code));
      const dBase = [];
      const dHasStd = [];
      const dVie = [];
      for (const [code, , , polys] of window.WorldShapes) {
        const d = (polys || [])
          .flat()
          .map((r) => 'M' + r.map(([a, b]) => Number(a).toFixed(2) + ',' + Number(-b).toFixed(2)).join('L') + 'Z')
          .join('');
        if (!d) continue;
        if (code === 'VIE') dVie.push(d);
        else if (stadiumCodes.has(code)) dHasStd.push(d);
        else dBase.push(d);
      }
      worldSvgPathsHtml =
        (dBase.length ? `<path class="std-land" fill-rule="evenodd" d="${dBase.join('')}"/>` : '') +
        (dHasStd.length ? `<path class="std-land has-std" fill-rule="evenodd" d="${dHasStd.join('')}"/>` : '') +
        (dVie.length ? `<path class="std-land is-vie" fill-rule="evenodd" d="${dVie.join('')}"/>` : '');
      return worldSvgPathsHtml;
    }

    function ensureWorldShapesLoaded() {
      if (Array.isArray(window.WorldShapes) && window.WorldShapes.length) {
        buildWorldPaths();
        return;
      }
      if (worldLoading) return;
      worldLoading = true;
      const done = () => {
        worldLoading = false;
        buildWorldPaths();
        const g = root?.querySelector('#stdMapCountriesG');
        if (g && worldSvgPathsHtml) g.innerHTML = worldSvgPathsHtml;
      };
      if (typeof window.loadFeature === 'function' && document.getElementById('worldData')) {
        window.loadFeature('worldData').then(done).catch(() => { worldLoading = false; });
      } else {
        const s = document.createElement('script');
        s.src = 'world-shapes.js?v=20261216m5';
        s.onload = done;
        s.onerror = () => { worldLoading = false; };
        document.head.appendChild(s);
      }
    }

    function fmtCoords(lat, lon) {
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return '';
      const ns = lat >= 0 ? `${lat.toFixed(4)}°B` : `${Math.abs(lat).toFixed(4)}°N`;
      const ew = lon >= 0 ? `${lon.toFixed(4)}°Đ` : `${Math.abs(lon).toFixed(4)}°T`;
      return `${ns} · ${ew}`;
    }

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop hidden';
    modal.id = 'stadiumsEncModal';
    modal.innerHTML = `<div class="modal-panel lg-modal hc-modal"><div id="stadiumsEncBody"></div></div>`;
    document.body.appendChild(modal);
    const modalBody = modal.querySelector('#stadiumsEncBody');

    function closeModal() {
      state.activeId = '';
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepDetail(e.key === 'ArrowRight' ? 1 : -1);
      }
    });

    function getFiltered() {
      const q = norm(state.q);
      const list = items.filter((s) => {
        if (state.confed !== 'ALL' && s.confed !== state.confed) return false;
        if (q && !norm(`${s.name} ${s.city} ${s.homeTeams} ${s.opened} ${(s.finals || []).join(' ')}`).includes(q)) return false;
        return true;
      });
      if (state.sortBy === 'capacity') return [...list].sort((a, b) => (b.capacityNum || 0) - (a.capacityNum || 0));
      if (state.sortBy === 'oldest') return [...list].sort((a, b) => (a.opened || 2000) - (b.opened || 2000));
      return list;
    }

    function stepDetail(delta) {
      const seq = getFiltered();
      const list = seq.length ? seq : items;
      const idx = list.findIndex((x) => x.id === state.activeId);
      if (idx < 0) return;
      openStadiumModal(list[(idx + delta + list.length) % list.length].id);
    }

    function resolveStadium(idOrName) {
      if (!idOrName) return null;
      const direct = items.find((s) => s.id === idOrName);
      if (direct) return direct;
      const target = norm(idOrName).replace(/\b(san van dong|svd|stadium|estadio|stadio|arena|park)\b/g, '').trim();
      if (!target || target.length < 3) return null;
      return items.find((s) => {
        const sn = norm(s.name);
        return sn.includes(target) || target.includes(sn.replace(/\b(san van dong|estadio|stadio|stadium)\b/g, '').trim());
      }) || null;
    }

    function openStadiumModal(idOrName) {
      const s = resolveStadium(idOrName);
      if (!s) return false;
      state.activeId = s.id;
      const seq = getFiltered();
      const list = seq.some((x) => x.id === s.id) ? seq : items;
      const idx = list.findIndex((x) => x.id === s.id);

      modal.scrollTop = 0;
      const panel = modal.querySelector('.modal-panel');
      if (panel) panel.scrollTop = 0;

      modalBody.innerHTML = `
        <div class="std-modal-wrap">
          <div class="std-md-hero">
            <img src="${esc(s.img)}" alt="${esc(s.name)}" class="std-md-img" />
            <div class="std-md-overlay">
              <div class="std-md-pills">
                <span class="hc-pill is-gold">Khánh thành ${s.opened}</span>
                <span class="hc-pill">Sức chứa: ${esc(s.capacity)}</span>
                ${Number.isFinite(s.lat) && Number.isFinite(s.lon) ? `<span class="hc-pill">Tọa độ: ${esc(fmtCoords(s.lat, s.lon))}</span>` : ''}
              </div>
              <h2>${esc(s.name)}</h2>
              <div class="std-md-loc">${flagImg(s.code)} <strong>${esc(s.city)}</strong> · Chủ nhà: ${esc(s.homeTeams)}</div>
            </div>
          </div>

          <div class="hr-dm-specs" style="margin-top:16px;">
            <div class="hr-dm-spec-box"><small>Sức chứa hiện hành</small><strong>${esc(s.capacity)}</strong></div>
            <div class="hr-dm-spec-box"><small>Kỷ lục khán giả lịch sử</small><strong>${esc(s.recordAttendance || s.capacity)}</strong></div>
            <div class="hr-dm-spec-box"><small>Nâng cấp / Đại tu</small><strong>${esc(s.renovated || String(s.opened))}</strong></div>
            <div class="hr-dm-spec-box"><small>Kích thước &amp; Kiến trúc</small><strong>${esc(s.pitchSize)}${s.architect ? ' · ' + esc(s.architect) : ''}</strong></div>
          </div>

          <div class="hc-section-card" style="margin-top:14px;">
            <h4>Lịch sử kiến trúc &amp; Di sản sân cỏ</h4>
            <p>${esc(s.detail)}</p>
          </div>

          <div class="hc-section-card" style="margin-top:12px;">
            <h4>Các trận Chung kết &amp; Cột mốc bất tử từng đăng cai</h4>
            <ul class="std-finals-list">
              ${(s.finals || []).map((f) => `<li>${esc(f)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;

      if (typeof window.updatePlayerNav === 'function') {
        window.updatePlayerNav(
          modal,
          list.map((x) => `${x.name} (${x.opened})`),
          idx,
          (d) => stepDetail(d),
          'Sân vận động'
        );
      }
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      return true;
    }

    window.__openStadiumDetailById = (idOrName) => openStadiumModal(idOrName);
    window.__findIconicStadium = resolveStadium;

    if (!root) return;

    function clampVb(vb) {
      const w = Math.max(1.2, Math.min(364, vb.w));
      const h = w * (148 / 364);
      const x = Math.max(-184, Math.min(184 - w, vb.x));
      const y = Math.max(-88, Math.min(68 - h, vb.y));
      return { x, y, w, h };
    }

    function setRegionViewport(confedKey) {
      const target = REGION_VIEWPORTS[confedKey] || REGION_VIEWPORTS.ALL;
      state.vb = clampVb({ ...target });
    }

    function focusStadiumOnMap(s, zoomW) {
      if (!s || !Number.isFinite(s.lat) || !Number.isFinite(s.lon)) return;
      const w = zoomW || (s.confed === 'VIE' ? 7.5 : 11);
      const h = w * (148 / 364);
      state.vb = clampVb({ x: s.lon - w / 2, y: -s.lat - h / 2, w, h });
      updateMapViewportOnly();
    }

    let mapDom = null;
    let mapRafId = 0;
    let mapResizeObs = null;

    function scheduleMapViewport() {
      if (mapRafId) return;
      mapRafId = requestAnimationFrame(() => {
        mapRafId = 0;
        updateMapViewportOnly();
      });
    }

    function measureStageBox() {
      if (!mapDom || !mapDom.stage) return;
      const r = mapDom.stage.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        mapDom.w = r.width;
        mapDom.h = r.height;
        mapDom.left = r.left;
        mapDom.top = r.top;
      }
    }

    function relaxPinOffsetsForScale(pins, scale, minSep) {
      const n = pins.length;
      for (let i = 0; i < n; i++) {
        pins[i].rx = pins[i].lon * scale;
        pins[i].ry = -pins[i].lat * scale;
      }
      if (minSep > 0) {
        const minSepSq = minSep * minSep;
        for (let pass = 0; pass < 3; pass++) {
          for (let i = 0; i < n; i++) {
            const pi = pins[i];
            for (let j = i + 1; j < n; j++) {
              const pj = pins[j];
              let dx = pj.rx - pi.rx;
              let dy = pj.ry - pi.ry;
              const d2 = dx * dx + dy * dy;
              if (d2 < minSepSq) {
                let dist = Math.sqrt(d2);
                if (dist < 0.01) {
                  dx = ((i + j) % 2 ? 1 : -1) * 0.5;
                  dy = ((i * 3 + j) % 2 ? 1 : -1) * 0.5;
                  dist = 0.7071;
                }
                const push = ((minSep - dist) * 0.52) / dist;
                const px = dx * push;
                const py = dy * push;
                pi.rx -= px;
                pi.ry -= py;
                pj.rx += px;
                pj.ry += py;
              }
            }
          }
        }
      }
      for (let i = 0; i < n; i++) {
        pins[i].ox = pins[i].rx - pins[i].lon * scale;
        pins[i].oy = pins[i].ry - (-pins[i].lat * scale);
      }
    }

    function updateMapViewportOnly() {
      if (!mapDom || !mapDom.svg || !mapDom.stage || !mapDom.stage.isConnected) return;
      if (!mapDom.w || !mapDom.h) measureStageBox();
      const sw = mapDom.w;
      const sh = mapDom.h;
      if (!sw || !sh) return;

      const vb = state.vb;
      mapDom.svg.setAttribute('viewBox', `${vb.x.toFixed(3)} ${vb.y.toFixed(3)} ${vb.w.toFixed(3)} ${vb.h.toFixed(3)}`);

      const scale = Math.min(sw / vb.w, sh / vb.h);
      const unitPerPx = 1 / (scale || 1);
      if (Math.abs(unitPerPx - mapDom.lastUnitPerPx) > unitPerPx * 0.02) {
        mapDom.lastUnitPerPx = unitPerPx;
        mapDom.svg.style.setProperty('--std-u', unitPerPx.toFixed(4));
      }

      const offX = (sw - vb.w * scale) * 0.5;
      const offY = (sh - vb.h * scale) * 0.5;

      const zoomTier = vb.w <= 32 ? 2 : vb.w <= 115 ? 1 : 0;
      if (mapDom.zoomTier !== zoomTier) {
        mapDom.zoomTier = zoomTier;
        mapDom.stage.classList.toggle('zoom-mid', zoomTier === 1);
        mapDom.stage.classList.toggle('zoom-close', zoomTier === 2);
      }

      const minSep = vb.w > 115 ? 21 : vb.w > 32 ? 27 : vb.w > 6 ? 24 : 0;
      if (Math.abs(scale - mapDom.relaxScale) > scale * 0.004 || minSep !== mapDom.relaxSep) {
        mapDom.relaxScale = scale;
        mapDom.relaxSep = minSep;
        relaxPinOffsetsForScale(mapDom.pins, scale, minSep);
      }

      const showLabels = vb.w <= 46;
      const pins = mapDom.pins;
      for (let i = 0; i < pins.length; i++) {
        const p = pins[i];
        const ax = offX + (p.lon - vb.x) * scale + p.ox;
        const ay = offY + (-p.lat - vb.y) * scale + p.oy;
        const visible = ax >= -40 && ax <= sw + 40 && ay >= -40 && ay <= sh + 40;
        if (p.visible !== visible) {
          p.visible = visible;
          p.el.style.display = visible ? '' : 'none';
        }
        if (visible) {
          p.el.style.transform = `translate3d(${ax.toFixed(1)}px,${ay.toFixed(1)}px,0) translate(-50%,-50%)`;
          if (p.showLbl !== showLabels) {
            p.showLbl = showLabels;
            p.el.classList.toggle('show-lbl', showLabels);
          }
        }
      }
    }

    function renderTooltipCard(s) {
      const tip = root.querySelector('#stdMapHoverCard');
      if (!tip) return;
      if (!s) {
        tip.classList.add('hidden');
        return;
      }
      tip.innerHTML = `
        <img src="${esc(stdThumbSrc(s))}" alt="${esc(s.name)}" decoding="async" onerror="this.onerror=null;this.src='${esc(s.img)}'" />
        <div class="std-mhc-info">
          <div class="std-mhc-top">${flagImg(s.code)} <span>${esc(s.city)}</span></div>
          <strong>${esc(s.name)}</strong>
          <small>Sức chứa: ${esc(s.capacity.split(' (')[0])} · Từ ${s.opened}</small>
          <em>Ấn vào vị trí để xem hồ sơ chi tiết →</em>
        </div>
      `;
      tip.classList.remove('hidden');
    }

    function bindMapInteractions() {
      const stage = root.querySelector('#stdMapStage');
      const svg = root.querySelector('#stdWorldSvg');
      const pinsLayer = root.querySelector('#stdMapPinsLayer');
      if (!stage || !svg || !pinsLayer) return;

      const pinMap = new Map();
      const sideMap = new Map();
      root.querySelectorAll('[data-std-side]').forEach((el) => sideMap.set(el.dataset.stdSide, el));

      const pins = [...pinsLayer.querySelectorAll('.std-map-pin')].map((el) => {
        const sid = el.dataset.stdPin;
        pinMap.set(sid, el);
        return {
          el,
          sid,
          lat: Number(el.dataset.lat),
          lon: Number(el.dataset.lon),
          rx: 0,
          ry: 0,
          ox: 0,
          oy: 0,
          visible: null,
          showLbl: null
        };
      });

      mapDom = {
        stage,
        svg,
        pinsLayer,
        pins,
        w: 0,
        h: 0,
        left: 0,
        top: 0,
        zoomTier: -1,
        relaxScale: -1,
        relaxSep: -1,
        lastUnitPerPx: -1
      };
      measureStageBox();

      if (mapResizeObs) mapResizeObs.disconnect();
      if (typeof ResizeObserver !== 'undefined') {
        mapResizeObs = new ResizeObserver((entries) => {
          const cr = entries[0]?.contentRect;
          if (cr && cr.width > 0 && cr.height > 0 && mapDom) {
            mapDom.w = cr.width;
            mapDom.h = cr.height;
            scheduleMapViewport();
          }
        });
        mapResizeObs.observe(stage);
      }

      let dragging = false;
      let startX = 0;
      let startY = 0;
      let startVb = null;
      let dragScale = 1;
      let suppressClickUntil = 0;

      function zoomAtClientPoint(clientX, clientY, scaleFactor, panDx = 0, panDy = 0) {
        const r = stage.getBoundingClientRect();
        if (!r.width || !r.height) return;
        mapDom.w = r.width;
        mapDom.h = r.height;
        const vb = state.vb;
        const oldScale = Math.min(r.width / vb.w, r.height / vb.h);
        const oldOffX = (r.width - vb.w * oldScale) * 0.5;
        const oldOffY = (r.height - vb.h * oldScale) * 0.5;
        const anchorX = vb.x + (clientX - panDx - r.left - oldOffX) / oldScale;
        const anchorY = vb.y + (clientY - panDy - r.top - oldOffY) / oldScale;
        const nextW = Math.max(1.4, Math.min(364, vb.w / scaleFactor));
        const nextH = nextW * (148 / 364);
        const nextScale = Math.min(r.width / nextW, r.height / nextH);
        const nextOffX = (r.width - nextW * nextScale) * 0.5;
        const nextOffY = (r.height - nextH * nextScale) * 0.5;
        state.vb = clampVb({
          x: anchorX - (clientX - r.left - nextOffX) / nextScale,
          y: anchorY - (clientY - r.top - nextOffY) / nextScale,
          w: nextW,
          h: nextH
        });
        scheduleMapViewport();
      }

      stage.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return;
        if (e.target.closest('.std-map-pin') || e.target.closest('.std-map-ctrl-bar') || e.target.closest('.std-map-hover-card')) return;
        measureStageBox();
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        startVb = { ...state.vb };
        dragScale = Math.min((mapDom.w || 1) / startVb.w, (mapDom.h || 1) / startVb.h) || 1;
        stage.classList.add('is-dragging');
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      });

      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch' || !dragging || !startVb) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        state.vb = clampVb({
          x: startVb.x - dx / dragScale,
          y: startVb.y - dy / dragScale,
          w: startVb.w,
          h: startVb.h
        });
        scheduleMapViewport();
      });

      const endDrag = (e) => {
        if (e && e.pointerType === 'touch') return;
        if (!dragging) return;
        dragging = false;
        startVb = null;
        stage.classList.remove('is-dragging');
        scheduleMapViewport();
      };
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);

      let touchDrag = null;
      let touchMoved = false;
      let pinchState = null;
      let lastTapTime = 0;
      let lastTapX = 0;
      let lastTapY = 0;

      stage.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
      stage.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });

      stage.addEventListener('touchstart', (e) => {
        if (e.target.closest('.std-map-ctrl-bar') || e.target.closest('.std-map-hover-card')) return;
        measureStageBox();
        if (e.touches.length === 2) {
          e.preventDefault();
          const t0 = e.touches[0];
          const t1 = e.touches[1];
          touchDrag = null;
          touchMoved = true;
          lastTapTime = 0;
          dragging = true;
          stage.classList.add('is-dragging');
          pinchState = {
            dist: Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY),
            midX: (t0.clientX + t1.clientX) / 2,
            midY: (t0.clientY + t1.clientY) / 2
          };
          suppressClickUntil = Date.now() + 300;
          return;
        }
        if (e.touches.length === 1) {
          const t = e.touches[0];
          pinchState = null;
          touchMoved = false;
          const vbSnap = { ...state.vb };
          touchDrag = {
            startX: t.clientX,
            startY: t.clientY,
            startVb: vbSnap,
            scale: Math.min((mapDom.w || 1) / vbSnap.w, (mapDom.h || 1) / vbSnap.h) || 1
          };
        }
      }, { passive: false });

      stage.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2) {
          e.preventDefault();
          const t0 = e.touches[0];
          const t1 = e.touches[1];
          const dist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY);
          const midX = (t0.clientX + t1.clientX) / 2;
          const midY = (t0.clientY + t1.clientY) / 2;
          if (!pinchState) {
            pinchState = { dist, midX, midY };
            return;
          }
          if (pinchState.dist > 4 && dist > 4) {
            zoomAtClientPoint(midX, midY, dist / pinchState.dist, midX - pinchState.midX, midY - pinchState.midY);
          }
          pinchState = { dist, midX, midY };
          touchMoved = true;
          dragging = true;
          stage.classList.add('is-dragging');
          suppressClickUntil = Date.now() + 300;
          return;
        }
        if (e.touches.length === 1 && touchDrag) {
          const t = e.touches[0];
          const dx = t.clientX - touchDrag.startX;
          const dy = t.clientY - touchDrag.startY;
          if (!touchMoved && Math.hypot(dx, dy) < 6) return;
          e.preventDefault();
          touchMoved = true;
          dragging = true;
          stage.classList.add('is-dragging');
          state.vb = clampVb({
            x: touchDrag.startVb.x - dx / touchDrag.scale,
            y: touchDrag.startVb.y - dy / touchDrag.scale,
            w: touchDrag.startVb.w,
            h: touchDrag.startVb.h
          });
          scheduleMapViewport();
          suppressClickUntil = Date.now() + 260;
        }
      }, { passive: false });

      const onTouchEnd = (e) => {
        if (e.touches.length === 1) {
          const t = e.touches[0];
          measureStageBox();
          pinchState = null;
          const vbSnap = { ...state.vb };
          touchDrag = {
            startX: t.clientX,
            startY: t.clientY,
            startVb: vbSnap,
            scale: Math.min((mapDom.w || 1) / vbSnap.w, (mapDom.h || 1) / vbSnap.h) || 1
          };
          touchMoved = true;
          suppressClickUntil = Date.now() + 260;
          return;
        }
        if (e.touches.length === 0) {
          if (e.type === 'touchend' && !touchMoved && !pinchState && e.changedTouches.length === 1 && !e.target.closest('.std-map-pin')) {
            const t = e.changedTouches[0];
            const now = Date.now();
            if (now - lastTapTime < 320 && Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 28) {
              e.preventDefault();
              zoomAtClientPoint(t.clientX, t.clientY, 1.75);
              lastTapTime = 0;
              suppressClickUntil = now + 320;
            } else {
              lastTapTime = now;
              lastTapX = t.clientX;
              lastTapY = t.clientY;
            }
          }
          pinchState = null;
          touchDrag = null;
          if (dragging) {
            dragging = false;
            stage.classList.remove('is-dragging');
            scheduleMapViewport();
          }
        }
      };
      stage.addEventListener('touchend', onTouchEnd, { passive: false });
      stage.addEventListener('touchcancel', onTouchEnd, { passive: false });

      stage.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY * (e.deltaMode ? 32 : 1);
        const sens = e.ctrlKey ? 0.01 : 0.0028;
        zoomAtClientPoint(e.clientX, e.clientY, Math.exp(-Math.max(-120, Math.min(120, delta)) * sens));
      }, { passive: false });

      root.querySelector('#stdZoomInBtn')?.addEventListener('click', () => {
        const vb = state.vb;
        const nextW = Math.max(1.4, vb.w * 0.68);
        const nextH = nextW * (148 / 364);
        state.vb = clampVb({ x: vb.x + (vb.w - nextW) / 2, y: vb.y + (vb.h - nextH) / 2, w: nextW, h: nextH });
        scheduleMapViewport();
      });

      root.querySelector('#stdZoomOutBtn')?.addEventListener('click', () => {
        const vb = state.vb;
        const nextW = Math.min(364, vb.w * 1.45);
        const nextH = nextW * (148 / 364);
        state.vb = clampVb({ x: vb.x + (vb.w - nextW) / 2, y: vb.y + (vb.h - nextH) / 2, w: nextW, h: nextH });
        scheduleMapViewport();
      });

      root.querySelector('#stdZoomResetBtn')?.addEventListener('click', () => {
        setRegionViewport(state.confed);
        scheduleMapViewport();
      });

      const itemById = new Map(items.map((x) => [x.id, x]));
      pinsLayer.addEventListener('pointerover', (e) => {
        if (dragging) return;
        const pinEl = e.target.closest('.std-map-pin');
        if (!pinEl) return;
        const sid = pinEl.dataset.stdPin;
        if (state.hoveredPinId === sid) return;
        if (state.hoveredPinId) {
          pinMap.get(state.hoveredPinId)?.classList.remove('is-hot');
          sideMap.get(state.hoveredPinId)?.classList.remove('is-hot');
        }
        state.hoveredPinId = sid;
        pinEl.classList.add('is-hot');
        sideMap.get(sid)?.classList.add('is-hot');
        renderTooltipCard(itemById.get(sid));
      });
      pinsLayer.addEventListener('pointerout', (e) => {
        const pinEl = e.target.closest('.std-map-pin');
        if (!pinEl) return;
        if (e.relatedTarget && pinEl.contains(e.relatedTarget)) return;
        const sid = pinEl.dataset.stdPin;
        pinEl.classList.remove('is-hot');
        sideMap.get(sid)?.classList.remove('is-hot');
        if (state.hoveredPinId === sid) {
          state.hoveredPinId = '';
          renderTooltipCard(null);
        }
      });
      pinsLayer.addEventListener('click', (e) => {
        if (Date.now() < suppressClickUntil) return;
        const pinEl = e.target.closest('.std-map-pin');
        if (!pinEl) return;
        e.stopPropagation();
        openStadiumModal(pinEl.dataset.stdPin);
      });

      const listEl = root.querySelector('.std-atlas-list');
      if (listEl) {
        listEl.addEventListener('pointerover', (e) => {
          const rowEl = e.target.closest('[data-std-side]');
          if (!rowEl) return;
          const sid = rowEl.dataset.stdSide;
          if (state.hoveredPinId === sid) return;
          if (state.hoveredPinId) pinMap.get(state.hoveredPinId)?.classList.remove('is-hot');
          state.hoveredPinId = sid;
          pinMap.get(sid)?.classList.add('is-hot');
          renderTooltipCard(itemById.get(sid));
        });
        listEl.addEventListener('pointerleave', () => {
          if (state.hoveredPinId) {
            pinMap.get(state.hoveredPinId)?.classList.remove('is-hot');
            state.hoveredPinId = '';
          }
          renderTooltipCard(null);
        });
        listEl.addEventListener('click', (e) => {
          const rowEl = e.target.closest('[data-std-side]');
          if (!rowEl) return;
          const sid = rowEl.dataset.stdSide;
          const stObj = itemById.get(sid);
          if (e.target.closest('[data-std-locate]')) {
            e.stopPropagation();
            focusStadiumOnMap(stObj);
            renderTooltipCard(stObj);
            return;
          }
          openStadiumModal(sid);
        });
      }

      scheduleMapViewport();
    }

    function render() {
      ensureWorldShapesLoaded();
      const list = getFiltered();
      const vnCnt = items.filter((s) => s.confed === 'VIE').length;
      const pathsHtml = buildWorldPaths();
      const filteredSet = new Set(list.map((s) => s.id));

      root.innerHTML = `
        <div class="hc-toolbar">
          <div class="hc-filter-groups">
            <div class="chip-row">
              ${[
                ['ALL', `Tất cả (${items.length})`],
                ['UEFA', 'Châu Âu (UEFA)'],
                ['CONMEBOL', 'Nam Mỹ'],
                ['CONCACAF', 'Bắc & Trung Mỹ'],
                ['AFC', 'Châu Á (AFC)'],
                ['CAF', 'Châu Phi'],
                ['VIE', `Thánh Địa Việt Nam (${vnCnt})`]
              ].map(([id, lbl]) => `<button type="button" class="chip sm ${state.confed === id ? 'active' : ''}" data-std-cf="${id}">${esc(lbl)}</button>`).join('')}
            </div>
            <div class="chip-row">
              ${[
                ['default', 'Sắp xếp: Tầm vóc di sản'],
                ['capacity', 'Sức chứa Cao → Thấp'],
                ['oldest', 'Lâu đời nhất → Mới nhất']
              ].map(([id, lbl]) => `<button type="button" class="chip sm ${state.sortBy === id ? 'active' : ''}" data-std-sort="${id}">${esc(lbl)}</button>`).join('')}
            </div>
          </div>
          <div class="search-box" style="max-width:320px;">
            <input type="text" id="stdEncSearch" value="${esc(state.q)}" placeholder="Tìm Bernabéu, Mỹ Đình, Thiên Trường, Wembley..." autocomplete="off" />
          </div>
        </div>

        <section class="std-atlas-shell" aria-label="Bản đồ vị trí các Thánh Địa Sân Vận Động">
          <div class="std-atlas-head">
            <div>
              <strong>Bản Đồ Tương Tác Vị Trí ${list.length}/${items.length} Thánh Địa Sân Vận Động</strong>
              <small class="muted">Kéo để di chuyển, chụm 2 ngón tay hoặc cuộn chuột để thu phóng · Ấn trực tiếp vào vị trí SVĐ trên bản đồ hoặc danh sách bên phải để mở hồ sơ chi tiết</small>
            </div>
            <div class="std-atlas-legend">
              ${[
                ['UEFA', 'Châu Âu'],
                ['CONMEBOL', 'Nam Mỹ'],
                ['CONCACAF', 'Bắc & Trung Mỹ'],
                ['AFC', 'Châu Á'],
                ['CAF', 'Châu Phi'],
                ['VIE', 'Việt Nam']
              ].map(([k, lbl]) => `<span><i style="background:${CONFED_COLORS[k]}"></i>${lbl}</span>`).join('')}
            </div>
          </div>

          <div class="std-atlas-body">
            <div class="std-map-stage" id="stdMapStage">
              <div class="std-map-ctrl-bar">
                <button type="button" id="stdZoomInBtn" title="Phóng to">+</button>
                <button type="button" id="stdZoomOutBtn" title="Thu nhỏ">−</button>
                <button type="button" id="stdZoomResetBtn" title="Đặt lại khung nhìn khu vực">Đặt lại</button>
              </div>
              <svg id="stdWorldSvg" class="std-world-svg" viewBox="${state.vb.x} ${state.vb.y} ${state.vb.w} ${state.vb.h}" preserveAspectRatio="xMidYMid meet">
                <g class="std-graticule" pointer-events="none">
                  ${[-60, -30, 0, 30, 60].map((lat) => `<line x1="-180" y1="${-lat}" x2="180" y2="${-lat}" class="${lat === 0 ? 'eq' : ''}"/>`).join('')}
                  ${[-120, -60, 0, 60, 120].map((lon) => `<line x1="${lon}" y1="-85" x2="${lon}" y2="62"/>`).join('')}
                </g>
                <g id="stdMapCountriesG">${pathsHtml}</g>
                <g class="std-vn-islands" pointer-events="none">
                  <circle cx="112.1" cy="-16.55" r="0.34"/>
                  <text x="112.1" y="-17.05">QĐ. Hoàng Sa (VN)</text>
                  <circle cx="114.2" cy="-10.75" r="0.34"/>
                  <text x="113.9" y="-11.45">QĐ. Trường Sa (VN)</text>
                </g>
              </svg>
              <div class="std-map-pins-layer" id="stdMapPinsLayer">
                ${items.filter((s) => Number.isFinite(s.lat) && Number.isFinite(s.lon)).map((s) => {
                  const inFilter = filteredSet.has(s.id);
                  const col = CONFED_COLORS[s.confed] || '#f5c451';
                  const shortName = s.name.replace(/^Sân vận động (Quốc gia )?|^Estádio (do )?|^Estadio (Mâs |de )?|^Stadio /i, '').split(' (')[0];
                  return `
                    <button type="button" class="std-map-pin ${inFilter ? '' : 'is-dim'} ${s.confed === 'VIE' ? 'is-vn' : ''}"
                      data-std-pin="${esc(s.id)}" data-lat="${s.lat}" data-lon="${s.lon}"
                      style="--pin-color:${col}"
                      aria-label="${esc(s.name)} — ${esc(s.city)}"
                      title="${esc(s.name)} (${esc(s.city)}) · Ấn để xem chi tiết">
                      <span class="std-pin-thumb"><img src="${esc(stdThumbSrc(s))}" alt="${esc(shortName)}" decoding="async" onerror="this.onerror=null;this.src='${esc(s.img)}'" /></span>
                      <span class="std-pin-lbl">${esc(shortName)}</span>
                    </button>`;
                }).join('')}
              </div>
              <div class="std-map-hover-card hidden" id="stdMapHoverCard"></div>
            </div>

            <aside class="std-atlas-list" aria-label="Danh sách SVĐ trên bản đồ">
              ${list.map((s) => `
                <div class="std-side-item" data-std-side="${esc(s.id)}">
                  <img class="std-side-thumb" src="${esc(stdThumbSrc(s))}" alt="${esc(s.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${esc(s.img)}'" style="border-color:${CONFED_COLORS[s.confed] || '#f5c451'}" />
                  <div class="std-side-txt">
                    <strong>${esc(s.name)}</strong>
                    <small>${flagImg(s.code)} ${esc(s.city)} · ${esc(s.capacity.split(' (')[0])}</small>
                  </div>
                  <button type="button" class="std-side-zoom" data-std-locate="${esc(s.id)}" title="Định vị SVĐ này trên bản đồ">Định vị</button>
                </div>`).join('')}
            </aside>
          </div>
        </section>

        <div class="std-cards-grid">
          ${list.map((s) => `
            <article class="std-card" data-open-std-enc="${esc(s.id)}">
              <div class="std-card-media">
                <img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy" decoding="async" />
                <span class="std-cap-badge">${esc(s.capacity.split(' (')[0])} chỗ</span>
                <span class="std-yr-badge">Từ ${s.opened}</span>
              </div>
              <div class="std-card-body">
                <div class="std-card-loc">${flagImg(s.code)} <span>${esc(s.city)}</span></div>
                <h3>${esc(s.name)}</h3>
                <div class="std-card-teams">Chủ nhà: <strong>${esc(s.homeTeams)}</strong></div>
                <p>${esc(s.detail)}</p>
                <div class="std-card-foot">
                  <span>${(s.finals || []).length} đại sự kiện lịch sử</span>
                  <strong>Xem hồ sơ thánh địa →</strong>
                </div>
              </div>
            </article>`).join('')}
        </div>
      `;

      bindMapInteractions();

      root.querySelectorAll('[data-std-cf]').forEach((b) => b.addEventListener('click', () => {
        state.confed = b.dataset.stdCf;
        setRegionViewport(state.confed);
        render();
      }));
      root.querySelectorAll('[data-std-sort]').forEach((b) => b.addEventListener('click', () => { state.sortBy = b.dataset.stdSort; render(); }));
      const inp = root.querySelector('#stdEncSearch');
      if (inp) {
        inp.addEventListener('input', (e) => {
          const p = e.target.selectionStart;
          state.q = e.target.value;
          render();
          const n = root.querySelector('#stdEncSearch');
          if (n) { n.focus(); n.setSelectionRange(p, p); }
        });
      }
      root.querySelectorAll('[data-open-std-enc]').forEach((el) => el.addEventListener('click', () => openStadiumModal(el.dataset.openStdEnc)));
    }

    window.addEventListener('resize', () => {
      if (document.getElementById('view-stadiums')?.classList.contains('active')) {
        measureStageBox();
        scheduleMapViewport();
      }
    });
    new MutationObserver(() => {
      if (document.getElementById('view-stadiums')?.classList.contains('active')) {
        measureStageBox();
        scheduleMapViewport();
      }
    }).observe(document.getElementById('view-stadiums') || document.body, { attributes: true, attributeFilter: ['class'] });

    let hasRenderedStadiums = false;
    window.__applyStadiumsUrl = (sp) => {
      const id = sp.get('id');
      hasRenderedStadiums = true;
      render();
      if (id) openStadiumModal(id);
    };
    const stdSection = document.getElementById('view-stadiums');
    const mountStdIfActive = () => {
      if (!hasRenderedStadiums && stdSection?.classList.contains('active')) {
        hasRenderedStadiums = true;
        render();
      }
    };
    mountStdIfActive();
    if (stdSection) {
      new MutationObserver(mountStdIfActive).observe(stdSection, { attributes: true, attributeFilter: ['class'] });
    }
  }

  // ==========================================================================
  // 3. TÁI HIỆN TRẬN CẦU KINH ĐIỂN & SA BÀN CHIẾN THUẬT (?view=classic-matches)
  //    + MÔ PHỎNG ĐỘNG TOÀN BỘ 72 BÀN THẮNG THỰC TẾ TRỰC TIẾP TRÊN SA BÀN
  // ==========================================================================
  function initClassicMatches() {
    const root = document.getElementById('classicMatchesApp');
    const items = window.CLASSIC_MATCHES_DATA || [];
    if (!root || !items.length) return;

    const state = {
      cat: 'ALL',
      q: '',
      activeMatchId: items[0].id,
      stepIdx: items[0].timeline.length - 1,
      playing: false,
      activeMode: 'idle', // 'idle' | 'goal' | 'pen'
      activeGoalNo: null,
      activePenNo: null,
      goalAnimState: 'idle', // 'idle' | 'playing' | 'paused' | 'done'
      goalSpeed: 1, // 0.75 | 1 | 1.4
      playAllActive: false,
      playAllPenActive: false
    };
    let playTimer = null;
    let goalRafId = null;
    let goalNextTimeout = null;
    let goalAnimCtx = null;

    function getMatchGoals(matchId) {
      const map = window.CLASSIC_GOAL_REPLAYS || {};
      return Array.isArray(map[matchId]) ? map[matchId] : [];
    }

    function getMatchPens(matchId) {
      const map = window.CLASSIC_PENALTY_SHOOTOUTS || {};
      return Array.isArray(map[matchId]) ? map[matchId] : [];
    }

    function shortPlayerName(raw) {
      const s = String(raw || '').replace(/\(.*?\)/g, '').trim();
      const parts = s.split(/\s+/);
      if (parts.length <= 2) return s;
      return parts.slice(-2).join(' ');
    }

    function stopGoalAnim(clearVisuals) {
      if (goalRafId) {
        cancelAnimationFrame(goalRafId);
        goalRafId = null;
      }
      if (goalNextTimeout) {
        clearTimeout(goalNextTimeout);
        goalNextTimeout = null;
      }
      goalAnimCtx = null;
      state.playAllActive = false;
      state.playAllPenActive = false;
      if (clearVisuals) {
        state.activeMode = 'idle';
        state.activeGoalNo = null;
        state.activePenNo = null;
        state.goalAnimState = 'idle';
        clearPitchGoalVisuals();
      } else if (state.goalAnimState === 'playing' || state.goalAnimState === 'paused') {
        state.goalAnimState = 'idle';
      }
    }

    function stopAuto() {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      state.playing = false;
    }

    const SUB_JERSEY_MAP = {
      'sheringham': 10, 'solskjaer': 20, 'fink': 17,
      'hamann': 16, 'smicer': 7,
      'kolo muani': 12, 'thuram': 26, 'coman': 20, 'martinez': 22, 'montiel': 4,
      'bojan': 9, 'krkic': 9, 'jeffren': 11,
      'hong duy': 7,
      'schurrle': 9,
      'roberto': 20,
      'wijnaldum': 5,
      'rivera': 14, 'held': 19,
      'barnes': 19,
      'marcelo': 12,
      'dzeko': 10, 'balotelli': 45, 'de jong': 34,
      'rummenigge': 11, 'hrubesch': 9, 'battiston': 3,
      'vieira': 4, 'dugarry': 21,
      'pessotto': 11, 'wiltord': 13, 'trezeguet': 20, 'pires': 11,
      'casillas': 13, 'beckham': 7, 'fran': 10,
      'phan van duc': 20, 'van duc': 20, 'xu xin': 13, 'wei shihao': 14,
      'llorente': 18, 'rodrygo': 21, 'camavinga': 25, 'asensio': 11,
      'olic': 11, 'under': 17, 'rush': 9, 'quintero': 8, 'mayada': 18,
      'zico': 10, 'bellone': 16, 'cafu': 14, 'apolloni': 2, 'evani': 17,
      'gilardino': 11, 'del piero': 7, 'iaquinta': 15,
      'abreu': 13, 'scotti': 19, 'appiah': 10, 'adiyiah': 18,
      'heinz': 18, 'bosvelt': 21,
      'xuan truong': 6, 'minh vuong': 14, 'baha faisal': 9, 'ahmed samir': 10, 'ahmad ersan': 14,
      'hai long': 24, 'quang hai': 19, 'tien linh': 22,
      'torres': 9, 'mata': 13, 'eder': 9, 'moutinho': 8, 'nanninga': 20, 'voller': 9, 'bale': 11, 'de rossi': 4,
      'weghorst': 19, 'koopmeiners': 20, 'berghuis': 11, 'fabregas': 10, 'gotze': 19, 'palmer': 24,
      'oyarzabal': 21, 'berardi': 11, 'paredes': 5, 'lo celso': 16, 'coutinho': 10, 'wirtz': 10,
      'palacios': 25, 'grimaldo': 20, 'sidorov': 19, 'duc chinh': 13, 'manh dung': 17,
      'nani': 17, 'anderson': 8, 'giggs': 11, 'anelka': 39, 'kalou': 21, 'belletti': 35,
      'lewandowski': 9, 'rodriguez': 10, 'gomes': 21
    };

    function clampPct(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    function cleanActorName(part) {
      return String(part || '').replace(/\(.*?\)/g, '').trim();
    }

    function isGenericTeamActor(cleanName) {
      const n = norm(cleanName);
      if (!n || n.length < 3) return true;
      return /^(bong bat ra|hau ve|u23 qatar|psg|tay duc|qpr|phat goc|da phat)$/.test(n) || /hau ve/.test(n);
    }

    function parseStepActors(step, goalSide) {
      const raw = String(step.actor || '');
      const isDef = /đẩy ra|phá|phản lưới|lỗi|nảy bổng|bật ra/i.test(raw);
      const defSide = goalSide === 'home' ? 'away' : 'home';
      const parts = raw.split('→').map((s) => s.trim()).filter(Boolean);
      if (parts.length >= 2) {
        const p1 = cleanActorName(parts[0]);
        const p2 = cleanActorName(parts[1]);
        const p2Def = /lỗi|phá|đẩy ra/i.test(parts[1]);
        return {
          fromActor: isGenericTeamActor(p1) ? '' : p1,
          fromSide: isDef && !p2Def ? defSide : goalSide,
          toActor: isGenericTeamActor(p2) ? '' : p2,
          toSide: p2Def ? defSide : goalSide
        };
      }
      const p0 = cleanActorName(parts[0] || raw);
      return {
        fromActor: isGenericTeamActor(p0) ? '' : p0,
        fromSide: isDef ? defSide : goalSide,
        toActor: '',
        toSide: goalSide
      };
    }

    function lookupSubJersey(nameStr) {
      const n = norm(nameStr);
      for (const [k, num] of Object.entries(SUB_JERSEY_MAP)) {
        if (n.includes(k)) return num;
      }
      return '★';
    }

    function clearPitchGoalVisuals(keepTimelineShift) {
      const svgG = root.querySelector('#cmGoalSvgGroup');
      const domOv = root.querySelector('#cmGoalDomOverlay');
      const hud = root.querySelector('#cmGoalStepHud');
      const pitchEl = root.querySelector('.cm-tactical-pitch');
      if (pitchEl) pitchEl.classList.remove('is-rAF-animating');
      if (svgG) svgG.innerHTML = '';
      if (domOv) domOv.innerHTML = '';
      if (hud) {
        hud.classList.add('hidden');
        hud.classList.remove('is-goal-climax');
        hud.innerHTML = '';
      }
      root.querySelectorAll('.cm-goal-net').forEach((n) => n.classList.remove('is-net-hit'));
      root.querySelectorAll('.cm-pitch-node.is-sub-spawned').forEach((n) => n.remove());
      root.querySelectorAll('.cm-pitch-node').forEach((n) => {
        n.classList.remove('is-ball-carrier', 'is-making-run', 'is-pressing');
        if (!keepTimelineShift) {
          if (n.dataset.origX) n.style.left = n.dataset.origX + '%';
          if (n.dataset.origY) n.style.top = n.dataset.origY + '%';
        }
      });
      syncGoalToolbarButtons();
    }

    function syncGoalToolbarButtons() {
      root.querySelectorAll('[data-cm-play-goal]').forEach((b) => {
        b.classList.toggle('active', state.activeMode === 'goal' && Number(b.dataset.cmPlayGoal) === state.activeGoalNo);
      });
      root.querySelectorAll('[data-cm-play-pen]').forEach((b) => {
        b.classList.toggle('active', state.activeMode === 'pen' && Number(b.dataset.cmPlayPen) === state.activePenNo);
      });
      const canToggle = state.goalAnimState === 'playing' || state.goalAnimState === 'paused';
      const pauseBtn = root.querySelector('#cmPauseGoalBtn');
      if (pauseBtn) {
        pauseBtn.disabled = !canToggle;
        pauseBtn.textContent = state.goalAnimState === 'paused' ? '▶ Tiếp tục' : '⏸ Tạm dừng';
      }
      const dockPauseBtn = root.querySelector('#cmDockPauseBtn');
      if (dockPauseBtn) {
        dockPauseBtn.disabled = !canToggle;
        dockPauseBtn.textContent = state.goalAnimState === 'paused' ? '▶' : '⏸';
        dockPauseBtn.title = state.goalAnimState === 'paused' ? 'Tiếp tục pha bóng' : 'Tạm dừng pha bóng';
      }
      const gs = getMatchGoals(state.activeMatchId);
      const allBtn = root.querySelector('#cmPlayAllGoalsBtn');
      if (allBtn) {
        allBtn.classList.toggle('is-running', state.playAllActive);
        allBtn.textContent = state.playAllActive ? 'Dừng phát chuỗi bàn' : `▶ Phát tất cả (${gs.length} bàn)`;
      }
      const dockAllBtn = root.querySelector('#cmDockPlayAllGoalsBtn');
      if (dockAllBtn) {
        dockAllBtn.classList.toggle('is-running', state.playAllActive);
        dockAllBtn.textContent = state.playAllActive ? 'Dừng' : `▶ ${gs.length} bàn`;
      }
      const pens = getMatchPens(state.activeMatchId);
      root.querySelectorAll('[data-cm-play-all-pen]').forEach((btn) => {
        btn.classList.toggle('is-running', state.playAllPenActive);
        const isCompact = btn.classList.contains('is-compact');
        btn.textContent = state.playAllPenActive
          ? (isCompact ? '⏹ Dừng Pen' : '⏹ Dừng loạt luân lưu')
          : (isCompact ? `▶ Đủ ${pens.length} lượt` : `▶ Phát trọn loạt luân lưu (${pens.length} lượt)`);
      });
      root.querySelectorAll('[data-cm-gspeed]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.cmGspeed) === state.goalSpeed);
      });
      root.querySelectorAll('.cm-pdock-pills').forEach((wrap) => {
        const act = wrap.querySelector('.cm-pdock-pill.active');
        if (act) {
          const targetLeft = Math.max(0, act.offsetLeft - wrap.offsetLeft - Math.round((wrap.clientWidth - act.offsetWidth) / 2));
          wrap.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
      });
    }

    function shortActorLabel(actorStr) {
      const first = String(actorStr || '').split('→').pop().replace(/\(.*?\)/g, '').trim();
      return first || String(actorStr || '');
    }

    function findMatchingPitchNode(actorStr, preferSide) {
      const clean = shortActorLabel(actorStr);
      const targetNorm = norm(clean);
      if (!targetNorm || targetNorm.length < 3) return null;
      const tokens = targetNorm.split(/\s+/).filter((w) => w.length >= 3);
      const lastWord = tokens[tokens.length - 1] || targetNorm;
      const selector = preferSide ? `.cm-pitch-node.${preferSide}` : '.cm-pitch-node';
      let candidates = Array.from(root.querySelectorAll(selector));
      if (!candidates.length) candidates = Array.from(root.querySelectorAll('.cm-pitch-node'));
      for (const el of candidates) {
        const pName = norm((el.dataset.playerName || '').replace(/\(C\)/i, ''));
        if (!pName) continue;
        if (pName === targetNorm || pName.endsWith(' ' + lastWord) || pName === lastWord || targetNorm.includes(pName) || (targetNorm.length >= 4 && pName.startsWith(targetNorm + ' '))) {
          return el;
        }
      }
      return null;
    }

    function evalStepPoint(step, t) {
      const [x0, y0] = step.from;
      const [x2, y2] = step.to;
      if (Array.isArray(step.curve) && step.curve.length === 2) {
        const [cx, cy] = step.curve;
        const u = 1 - t;
        return [
          u * u * x0 + 2 * u * t * cx + t * t * x2,
          u * u * y0 + 2 * u * t * cy + t * t * y2
        ];
      }
      return [x0 + (x2 - x0) * t, y0 + (y2 - y0) * t];
    }

    function stepSvgPathD(step) {
      const x0 = (step.from[0] * 10).toFixed(1);
      const y0 = (step.from[1] * 6.2).toFixed(1);
      const x2 = (step.to[0] * 10).toFixed(1);
      const y2 = (step.to[1] * 6.2).toFixed(1);
      if (Array.isArray(step.curve) && step.curve.length === 2) {
        const cx = (step.curve[0] * 10).toFixed(1);
        const cy = (step.curve[1] * 6.2).toFixed(1);
        return `M ${x0} ${y0} Q ${cx} ${cy} ${x2} ${y2}`;
      }
      return `M ${x0} ${y0} L ${x2} ${y2}`;
    }

    function getStepVisualStyle(type) {
      if (type === 'shot') return { stroke: '#fb7185', width: 5.2, dash: '', marker: 'url(#cmArrShot)', badge: 'DỨT ĐIỂM', cls: 'is-shot' };
      if (type === 'dribble') return { stroke: '#fde047', width: 3.8, dash: '9 6', marker: 'url(#cmArrDribble)', badge: 'DẪN BÓNG', cls: 'is-dribble' };
      if (type === 'cross') return { stroke: '#fbbf24', width: 3.8, dash: '12 6', marker: 'url(#cmArrCross)', badge: 'TẠT / TREO BÓNG', cls: 'is-cross' };
      if (type === 'rebound') return { stroke: '#fb923c', width: 3.8, dash: '', marker: 'url(#cmArrCross)', badge: 'CẢN PHÁ / BẬT RA', cls: 'is-rebound' };
      if (type === 'through') return { stroke: '#22d3ee', width: 4.0, dash: '', marker: 'url(#cmArrPass)', badge: 'CHỌC KHE', cls: 'is-through' };
      return { stroke: '#38bdf8', width: 3.6, dash: '', marker: 'url(#cmArrPass)', badge: 'CHUYỀN BÓNG', cls: 'is-pass' };
    }

    function syncMatchUiToGoalMoment(match, goal) {
      const tl = match.timeline || [];
      let foundIdx = tl.findIndex((t) => t.min === goal.tlMin || t.min === goal.min);
      if (foundIdx < 0) {
        foundIdx = tl.findIndex((t) => Number(t.scoreH) === goal.scoreH && Number(t.scoreA) === goal.scoreA);
      }
      if (foundIdx >= 0) {
        state.stepIdx = foundIdx;
        const ev = tl[foundIdx];
        root.querySelectorAll('[data-cm-step]').forEach((b, idx) => {
          b.classList.toggle('active', idx === foundIdx);
          b.classList.toggle('passed', idx < foundIdx);
        });
        const badgeEl = root.querySelector('.cm-lc-badge');
        const h3El = root.querySelector('.cm-live-commentary h3');
        const pEl = root.querySelector('.cm-live-commentary p');
        if (badgeEl) badgeEl.textContent = `Phút ${ev.min} · ${ev.actor}`;
        if (h3El) h3El.textContent = ev.title;
        if (pEl) pEl.textContent = ev.note;
      }
      const clockStrong = root.querySelector('.cm-sb-clock strong');
      if (clockStrong) clockStrong.textContent = goal.min;
      const digits = root.querySelectorAll('.cm-sb-digits span');
      if (digits.length === 2) {
        // Khi bắt đầu dựng pha bóng, hiển thị tỉ số ngay trước cú dứt điểm cuối rồi nổ tỉ số mới khi bóng vào lưới
        const preH = Math.max(0, goal.side === 'home' ? goal.scoreH - 1 : goal.scoreH);
        const preA = Math.max(0, goal.side === 'away' ? goal.scoreA - 1 : goal.scoreA);
        digits[0].textContent = String(preH);
        digits[1].textContent = String(preA);
      }
    }

    // Dịch chuyển đội hình chiến thuật tự nhiên trên sa bàn khi người dùng bấm chọn từng mốc phút (ngay cả trước khi bấm Xem Bàn)
    function applyTimelineTacticalShift(match, ev, sIdx) {
      if (!match || !ev) return;
      const nodes = Array.from(root.querySelectorAll('.cm-pitch-node:not(.is-sub-spawned)'));
      if (!nodes.length) return;
      // Phút PEN (Loạt sút luân lưu 11m): Dàn 20 cầu thủ hai đội khoác vai ở vòng tròn giữa sân, 2 thủ môn trực chiến ở cầu môn phải!
      const minStr = String(ev.min || '');
      if (/^pen$/i.test(minStr.trim())) {
        let hSlot = 0, aSlot = 0;
        for (const el of nodes) {
          const ox = parseFloat(el.dataset.origX) || 50;
          const side = el.classList.contains('home') ? 'home' : 'away';
          const isGk = ox <= 10 || ox >= 90;
          if (isGk) {
            el.style.left = (side === 'away' ? '97.8' : '84.5') + '%';
            el.style.top = (side === 'away' ? '50.0' : '16.0') + '%';
          } else if (side === 'home') {
            const lx = 46.8 - Math.abs(hSlot - 4.5) * 0.35;
            const ly = 20 + hSlot * 6.6;
            hSlot++;
            el.style.left = lx.toFixed(1) + '%';
            el.style.top = clampPct(ly, 16, 84).toFixed(1) + '%';
          } else {
            const rx = 53.2 + Math.abs(aSlot - 4.5) * 0.35;
            const ry = 20 + aSlot * 6.6;
            aSlot++;
            el.style.left = rx.toFixed(1) + '%';
            el.style.top = clampPct(ry, 16, 84).toFixed(1) + '%';
          }
        }
        return;
      }
      // Phút 0' (khai cuộc) hoặc Chung cuộc -> giữ đội hình xuất phát chuẩn
      if (sIdx === 0 || /^0/.test(minStr) || /120'|90\+4'.*mourinho/i.test(minStr + ' ' + (ev.actor || ''))) {
        for (const el of nodes) {
          el.style.left = el.dataset.origX + '%';
          el.style.top = el.dataset.origY + '%';
        }
        return;
      }
      const matchGoals = getMatchGoals(match.id);
      const linked = matchGoals.find((g) => g.tlMin === minStr || g.min === minStr);
      // Xác định hướng ép sân ở mốc thời gian này
      let attackSide = linked ? linked.side : '';
      if (!attackSide) {
        const acNorm = norm(`${ev.actor || ''} ${ev.title || ''}`);
        const homeCoachOrPlayer = match.home.xi.some((p) => acNorm.includes(norm(p.name.replace(/\(C\)/i, '')).split(' ').pop()));
        const awayCoachOrPlayer = match.away.xi.some((p) => acNorm.includes(norm(p.name.replace(/\(C\)/i, '')).split(' ').pop()));
        if (homeCoachOrPlayer && !awayCoachOrPlayer) attackSide = 'home';
        else if (awayCoachOrPlayer && !homeCoachOrPlayer) attackSide = 'away';
      }
      const focusY = linked ? linked.steps[linked.steps.length - 1].from[1] : 50;
      for (const el of nodes) {
        const ox = parseFloat(el.dataset.origX) || 50;
        const oy = parseFloat(el.dataset.origY) || 50;
        const side = el.classList.contains('home') ? 'home' : 'away';
        const isGk = ox <= 10 || ox >= 90;
        if (!attackSide) {
          // Thế trận giằng co giữa sân: hai đội dâng nhẹ 5% về khu trung tuyến
          const nx = isGk ? ox : (side === 'home' ? ox + 5 : ox - 5);
          el.style.left = clampPct(nx, 4, 96).toFixed(1) + '%';
          el.style.top = oy.toFixed(1) + '%';
          continue;
        }
        if (side === attackSide) {
          const dir = side === 'home' ? 1 : -1;
          const push = isGk ? 6 : (ox > 38 && side === 'home') || (ox < 62 && side === 'away') ? 26 : 19;
          const nx = clampPct(ox + dir * push, 6, 94);
          const ny = isGk ? oy : clampPct(oy + (focusY - oy) * 0.14, 10, 90);
          el.style.left = nx.toFixed(1) + '%';
          el.style.top = ny.toFixed(1) + '%';
        } else {
          const dir = side === 'home' ? -1 : 1;
          const drop = isGk ? 2.2 : 10;
          const nx = clampPct(ox + dir * drop, 3.8, 96.2);
          const ny = isGk ? clampPct(50 + (focusY - 50) * 0.12, 45, 55) : clampPct(oy + (focusY - oy) * 0.18, 12, 88);
          el.style.left = nx.toFixed(1) + '%';
          el.style.top = ny.toFixed(1) + '%';
        }
      }
      // Nếu mốc này gắn với một bàn thắng, đặt cầu thủ ghi bàn áp sát đúng khu vực dứt điểm
      if (linked) {
        const lastStep = linked.steps[linked.steps.length - 1];
        const scorerNode = findMatchingPitchNode(lastStep.actor, linked.side);
        if (scorerNode) {
          scorerNode.style.left = clampPct(lastStep.from[0], 6, 94).toFixed(1) + '%';
          scorerNode.style.top = clampPct(lastStep.from[1], 10, 90).toFixed(1) + '%';
        }
      }
    }

    function buildPitchAgentsForGoal(match, goal, pitchEl) {
      const agents = [];
      const nodeEls = Array.from(pitchEl.querySelectorAll('.cm-pitch-node:not(.is-sub-spawned)'));
      nodeEls.forEach((el, idx) => {
        const ox = parseFloat(el.dataset.origX) || 50;
        const oy = parseFloat(el.dataset.origY) || 50;
        const side = el.classList.contains('home') ? 'home' : 'away';
        const isGk = ox <= 10 || ox >= 90;
        // Lấy vị trí hiện tại trên sân để bắt đầu trượt mượt mà không giật
        const startX = parseFloat(el.style.left) || ox;
        const startY = parseFloat(el.style.top) || oy;
        agents.push({
          id: 'xi-' + idx,
          el,
          side,
          isGk,
          isSub: false,
          name: el.dataset.playerName || '',
          origX: ox,
          origY: oy,
          curX: startX,
          curY: startY,
          setupX: ox,
          setupY: oy
        });
      });

      function matchAgentByName(actorName, side) {
        if (!actorName) return null;
        const targetNorm = norm(actorName.replace(/\(C\)/i, ''));
        if (!targetNorm || targetNorm.length < 3) return null;
        const words = targetNorm.split(/\s+/).filter((w) => w.length >= 3);
        const lastWord = words[words.length - 1] || targetNorm;
        for (const ag of agents) {
          if (side && ag.side !== side) continue;
          const pName = norm(ag.name.replace(/\(C\)/i, ''));
          if (!pName) continue;
          if (pName === targetNorm || pName.endsWith(' ' + lastWord) || pName === lastWord || targetNorm.includes(pName)) {
            return ag;
          }
        }
        return null;
      }

      // Tự động đưa các cầu thủ dự bị thực tế tham gia bàn thắng (Solskjær, Sheringham, Wijnaldum, Schürrle, Džeko, Balotelli...) vào sa bàn!
      function ensureActorAgent(actorName, side, hintPt) {
        if (!actorName) return null;
        const hit = matchAgentByName(actorName, side);
        if (hit) return hit;
        const teamObj = side === 'home' ? match.home : match.away;
        const jersey = lookupSubJersey(actorName);
        const baseX = side === 'home' ? clampPct(hintPt[0] - 18, 28, 62) : clampPct(hintPt[0] + 18, 38, 72);
        const baseY = clampPct(hintPt[1], 14, 86);
        const el = document.createElement('div');
        el.className = `cm-pitch-node ${side} is-sub-spawned`;
        el.dataset.playerName = actorName;
        el.style.left = baseX + '%';
        el.style.top = baseY + '%';
        el.title = `${teamObj.name} (Vào sân thay người) · #${jersey} ${actorName}`;
        el.innerHTML = `
          <span class="cm-pn-circle" style="background:${esc(teamObj.color)};color:${esc(teamObj.textColor || '#fff')}">${esc(String(jersey))}</span>
          <span class="cm-pn-name">${esc(actorName)} <em>🔼</em></span>`;
        pitchEl.insertBefore(el, pitchEl.querySelector('#cmGoalDomOverlay'));
        const ag = {
          id: 'sub-' + agents.length,
          el,
          side,
          isGk: false,
          isSub: true,
          name: actorName,
          origX: baseX,
          origY: baseY,
          curX: baseX,
          curY: baseY,
          setupX: baseX,
          setupY: baseY
        };
        agents.push(ag);
        return ag;
      }

      // Gán diễn viên chính (cầu thủ chạm bóng & cầu thủ chạy chỗ nhận bóng) cho từng nhịp của bàn thắng
      const stepRoles = goal.steps.map((st, idx) => {
        const parsed = parseStepActors(st, goal.side);
        const fromAg = ensureActorAgent(parsed.fromActor, parsed.fromSide, st.from);
        let toAg = parsed.toActor ? ensureActorAgent(parsed.toActor, parsed.toSide, st.to) : null;
        if (!toAg && idx < goal.steps.length - 1) {
          const nextParsed = parseStepActors(goal.steps[idx + 1], goal.side);
          const nextAg = ensureActorAgent(nextParsed.fromActor, nextParsed.fromSide, st.to);
          if (nextAg && nextAg !== fromAg) toAg = nextAg;
        }
        return { fromAg, toAg };
      });

      // Ghi nhớ lịch các điểm chạm bóng của từng cầu thủ tham gia pha bóng để họ chủ động di chuyển vào vị trí trước khi bóng tới
      const firstTouchByAgent = new Map();
      goal.steps.forEach((st, idx) => {
        const { fromAg, toAg } = stepRoles[idx];
        if (fromAg && !firstTouchByAgent.has(fromAg)) {
          firstTouchByAgent.set(fromAg, { stepIdx: idx, pt: st.from });
        }
        if (toAg && !firstTouchByAgent.has(toAg)) {
          firstTouchByAgent.set(toAg, { stepIdx: idx + 0.8, pt: st.to });
        }
      });

      return { agents, stepRoles, firstTouchByAgent };
    }

    function updateAll22PlayersFrame(ctx, phase, stepIdx, easedT, ballPt, dtMs) {
      const { goal, agents, stepRoles, firstTouchByAgent } = ctx;
      const step = goal.steps[stepIdx] || goal.steps[0];
      const roles = stepRoles[stepIdx] || {};
      const atkDir = goal.side === 'home' ? 1 : -1;
      const penSpotX = goal.side === 'home' ? 88.8 : 11.2;
      const isPenaltyStep = step.type === 'shot' && Math.hypot(step.from[0] - penSpotX, step.from[1] - 50) < 3.0;
      const isSetPieceStart = stepIdx === 0 && (step.from[0] > 94 || step.from[0] < 6 || /phạt góc|đá phạt/i.test(step.actor || ''));

      const lockedAgents = new Set();

      // 1. Giai đoạn Setup (380ms đầu): Toàn bộ 22 cầu thủ dàn đội hình vào đúng vị trí xuất phát của tình huống bóng
      if (phase === 'setup') {
        firstTouchByAgent.forEach((info, ag) => {
          lockedAgents.add(ag);
          if (info.stepIdx === 0) {
            // Cầu thủ mở đầu pha bóng đứng ngay tại điểm đặt bóng (hoặc lùi 2.5% lấy đà nếu sút 11m / đá phạt)
            const runup = (isPenaltyStep || /đá phạt/i.test(step.actor || '')) ? -atkDir * 2.8 : 0;
            ag.targetX = clampPct(info.pt[0] + runup, 1.5, 98.5);
            ag.targetY = clampPct(info.pt[1], 3, 97);
          } else {
            // Các cầu thủ sắp nhận bóng ở nhịp 2, 3, 4... dâng lên vị trí chờ chạy chỗ (cách điểm nhận bóng 9–14%)
            const backOffset = Math.min(18, 7 + info.stepIdx * 4.5);
            ag.targetX = clampPct(info.pt[0] - atkDir * backOffset, 8, 93);
            ag.targetY = clampPct(info.pt[1] + (ag.origY - info.pt[1]) * 0.28, 8, 92);
          }
        });
      } else {
        // 2. Trong từng nhịp bóng lăn (stepIdx):
        const carrier = roles.fromAg;
        const receiver = roles.toAg;

        if (carrier) {
          lockedAgents.add(carrier);
          if (step.type === 'dribble') {
            // Cầu thủ dẫn bóng lướt đi sát ngay sau trái bóng!
            carrier.targetX = clampPct(ballPt[0] - atkDir * 0.8, 2, 98);
            carrier.targetY = clampPct(ballPt[1], 3, 97);
          } else {
            // Cầu thủ chuyền / tạt / dứt điểm chạy đà vào điểm chạm và theo đà quán tính 2.4% sau khi vung chân
            const dx = step.to[0] - step.from[0];
            const dy = step.to[1] - step.from[1];
            const dist = Math.hypot(dx, dy) || 1;
            const follow = Math.min(2.8, dist * 0.22) * easedT;
            carrier.targetX = clampPct(step.from[0] + (dx / dist) * follow, 1.8, 98.2);
            carrier.targetY = clampPct(step.from[1] + (dy / dist) * follow, 3, 97);
          }
        }

        if (receiver && receiver !== carrier) {
          lockedAgents.add(receiver);
          // Cầu thủ nhận bóng BỨT TỐC CHẠY CHỖ Không Bóng đón đúng điểm rơi ngay khi bóng vừa tới!
          if (!receiver._runStartStep || receiver._runStartStep !== stepIdx + 1) {
            receiver._runStartStep = stepIdx + 1;
            receiver._runFromX = receiver.curX;
            receiver._runFromY = receiver.curY;
          }
          const runT = Math.min(1, easedT * 1.06);
          receiver.targetX = clampPct(receiver._runFromX + (step.to[0] - receiver._runFromX) * runT, 2, 98);
          receiver.targetY = clampPct(receiver._runFromY + (step.to[1] - receiver._runFromY) * runT, 3, 97);
        }

        // Các cầu thủ tham gia ở những nhịp kế tiếp (idx > stepIdx + 1) tiếp tục dâng dần mở khoảng trống
        goal.steps.forEach((futureSt, fIdx) => {
          if (fIdx <= stepIdx) return;
          const fAg = stepRoles[fIdx]?.fromAg;
          if (fAg && !lockedAgents.has(fAg)) {
            lockedAgents.add(fAg);
            const stepsAway = fIdx - stepIdx;
            const leadBack = Math.max(4.5, stepsAway * 6.5 - easedT * 5.0);
            fAg.targetX = clampPct(futureSt.from[0] - atkDir * leadBack, 7, 94);
            fAg.targetY = clampPct(futureSt.from[1] + (fAg.origY - futureSt.from[1]) * 0.16 * stepsAway, 7, 93);
          }
        });

        // Các cầu thủ vừa chuyền bóng ở nhịp trước tiếp tục dâng nhẹ giữ cự ly hỗ trợ quanh vị trí vừa phối hợp (không trôi ngược về vị trí giao bóng)
        for (let pIdx = stepIdx - 1; pIdx >= 0; pIdx--) {
          const pAg = stepRoles[pIdx]?.fromAg;
          if (pAg && !lockedAgents.has(pAg) && !pAg.isGk) {
            lockedAgents.add(pAg);
            const lastEnd = goal.steps[pIdx].type === 'dribble' ? goal.steps[pIdx].to : goal.steps[pIdx].from;
            const supportPush = pAg.side === goal.side ? atkDir * Math.min(9, (stepIdx - pIdx) * 3.2) : 0;
            pAg.targetX = clampPct(lastEnd[0] + supportPush, 8, 92);
            pAg.targetY = clampPct(lastEnd[1], 7, 93);
          }
        }
      }

      // 3. Tìm 1 hậu vệ đối phương gần bóng nhất để lao ra áp sát / truy cản khi cầu thủ tấn công dẫn bóng hoặc dứt điểm bóng sống
      let pressingDef = null;
      if (!isPenaltyStep && !isSetPieceStart && phase !== 'setup') {
        let bestDist = Infinity;
        for (const ag of agents) {
          if (ag.side === goal.side || ag.isGk || lockedAgents.has(ag)) continue;
          const d = Math.hypot(ag.curX - ballPt[0], ag.curY - ballPt[1]);
          if (d < bestDist) {
            bestDist = d;
            pressingDef = ag;
          }
        }
      }

      // 4. Tính toán chuyển động chiến thuật đồng bộ của toàn bộ các cầu thủ còn lại (cả 2 đội + 2 thủ môn)
      const atkProgress = goal.side === 'home'
        ? clampPct((ballPt[0] - 18) / 76, 0, 1)
        : clampPct((82 - ballPt[0]) / 76, 0, 1);

      let penArcSlot = 0;
      let boxAtkSlot = 0;
      let boxDefSlot = 0;

      for (const ag of agents) {
        ag.el.classList.toggle('is-pressing', ag === pressingDef);
        if (lockedAgents.has(ag)) continue;

        const isAtkTeam = ag.side === goal.side;

        // A. Tình huống SÚT PHẠT ĐỀN 11M: Toàn bộ cầu thủ 2 đội đứng xếp hàng bên ngoài vạch 16m50 & vòng cung D, thủ môn đứng trên vạch vôi rồi bay người đổ bóng!
        if (isPenaltyStep) {
          if (ag.isGk) {
            if (isAtkTeam) {
              ag.targetX = goal.side === 'home' ? 18 : 82;
              ag.targetY = 50;
            } else {
              const goalLineX = goal.side === 'home' ? 97.4 : 2.6;
              const diveDir = step.to[1] >= 50 ? 1 : -1;
              const diveY = phase === 'play' ? (50 + diveDir * 4.8 * easedT) : 50;
              ag.targetX = goalLineX;
              ag.targetY = clampPct(diveY, 43.5, 56.5);
            }
          } else {
            const boxEdgeX = goal.side === 'home' ? (80.8 - (penArcSlot % 2) * 2.2) : (19.2 + (penArcSlot % 2) * 2.2);
            const arcYs = [24, 31, 38, 44, 56, 62, 69, 76, 20, 80, 34, 66, 27, 73];
            const slotY = arcYs[penArcSlot % arcYs.length];
            penArcSlot++;
            const surge = phase === 'play' ? atkDir * 2.2 * easedT : 0;
            ag.targetX = boxEdgeX + surge;
            ag.targetY = slotY;
          }
          continue;
        }

        // B. Thủ môn trong bóng sống & phạt góc/đá phạt
        if (ag.isGk) {
          if (isAtkTeam) {
            ag.targetX = goal.side === 'home' ? (7 + atkProgress * 8.5) : (93 - atkProgress * 8.5);
            ag.targetY = clampPct(50 + (ballPt[1] - 50) * 0.08, 45, 55);
          } else {
            const baseGkX = goal.side === 'home' ? 95.8 : 4.2;
            if (step.type === 'shot' && phase === 'play') {
              // Thủ môn bay người cản phá theo hướng sút!
              ag.targetX = goal.side === 'home' ? 96.8 : 3.2;
              ag.targetY = clampPct(50 + (step.to[1] - 50) * 0.78 * easedT, 43, 57);
            } else {
              ag.targetX = baseGkX - atkDir * (1 - atkProgress) * 2.2;
              ag.targetY = clampPct(50 + (ballPt[1] - 50) * 0.22, 44, 56);
            }
          }
          continue;
        }

        // C. Hậu vệ đang lao ra áp sát trực tiếp cầu thủ cầm bóng
        if (ag === pressingDef) {
          const goalX = goal.side === 'home' ? 98.2 : 1.8;
          const vx = goalX - ballPt[0];
          const vy = 50 - ballPt[1];
          const vd = Math.hypot(vx, vy) || 1;
          // Chắn giữa cầu thủ cầm bóng và khung thành (cách bóng 2.8%)
          ag.targetX = clampPct(ballPt[0] + (vx / vd) * 2.8, 3.5, 96.5);
          ag.targetY = clampPct(ballPt[1] + (vy / vd) * 2.8, 6, 94);
          continue;
        }

        // D. Tình huống PHẠT GÓC / ĐÁ PHẠT TREO BÓNG: Trung vệ & tiền đạo dâng vào vòng cấm tranh chấp, hậu vệ biên lùi chống phản công
        if (isSetPieceStart) {
          if (isAtkTeam) {
            if (boxAtkSlot < 2) {
              // 2 cầu thủ giữ cự ly chống phản công ở vạch giữa sân
              ag.targetX = goal.side === 'home' ? (53 + boxAtkSlot * 5) : (47 - boxAtkSlot * 5);
              ag.targetY = boxAtkSlot === 0 ? 32 : 68;
            } else {
              const spotsY = [36, 45, 54, 63, 41, 59, 28, 72];
              const depth = (boxAtkSlot % 3) * 4.2;
              ag.targetX = goal.side === 'home' ? (84 + depth) : (16 - depth);
              ag.targetY = spotsY[boxAtkSlot % spotsY.length];
            }
            boxAtkSlot++;
          } else {
            const defSpotsY = [38, 44, 49, 53, 58, 64, 33, 69, 46];
            const depth = (boxDefSlot % 3) * 3.2;
            ag.targetX = goal.side === 'home' ? (88 + depth) : (12 - depth);
            ag.targetY = defSpotsY[boxDefSlot % defSpotsY.length];
            boxDefSlot++;
          }
          continue;
        }

        // E. BÓNG SỐNG (Phản công, Tiki-Taka, Solo, Chọc khe): Cả khối đội hình dâng lên / lùi về nhịp nhàng theo trái bóng
        if (isAtkTeam) {
          const isForwardLine = (goal.side === 'home' && ag.origX >= 34) || (goal.side === 'away' && ag.origX <= 66);
          const pushDist = (isForwardLine ? 14 : 9) + atkProgress * (isForwardLine ? 41 : 34);
          const maxOffsideX = goal.side === 'home' ? 90.5 : 9.5;
          const rawX = ag.origX + atkDir * pushDist;
          ag.targetX = goal.side === 'home' ? clampPct(Math.min(rawX, maxOffsideX), 12, 91) : clampPct(Math.max(rawX, maxOffsideX), 9, 88);
          ag.targetY = clampPct(ag.origY + (ballPt[1] - ag.origY) * 0.17, 8, 92);
        } else {
          // Khối phòng ngự lùi bọc lót theo đúng 3 tuyến (Hậu vệ giữ vạch 16m50, Tiền vệ che chắn Zone 14, Tiền đạo giữ cự ly phản công) tránh dồn cục
          const isDefLine = (goal.side === 'home' && ag.origX >= 78) || (goal.side === 'away' && ag.origX <= 22);
          const isMidLine = !isDefLine && ((goal.side === 'home' && ag.origX >= 64) || (goal.side === 'away' && ag.origX <= 36));
          if (isDefLine) {
            const baseLineX = goal.side === 'home' ? (84 + atkProgress * 5.2) : (16 - atkProgress * 5.2);
            ag.targetX = clampPct(baseLineX, 7.5, 92.5);
            ag.targetY = clampPct(ag.origY + (ballPt[1] - ag.origY) * 0.2, 12, 88);
          } else if (isMidLine) {
            const midLineX = goal.side === 'home' ? (71 + atkProgress * 8.5) : (29 - atkProgress * 8.5);
            ag.targetX = clampPct(midLineX, 16, 84);
            ag.targetY = clampPct(ag.origY + (ballPt[1] - ag.origY) * 0.18, 12, 88);
          } else {
            const fwdLineX = goal.side === 'home' ? (56 + atkProgress * 8.0) : (44 - atkProgress * 8.0);
            ag.targetX = clampPct(fwdLineX, 30, 70);
            ag.targetY = clampPct(ag.origY + (ballPt[1] - ag.origY) * 0.12, 12, 88);
          }
        }
      }

      // Nội suy mượt theo thời gian thực (60fps exponential smoothing) để các cầu thủ lướt trên mặt cỏ cực kỳ tự nhiên
      const smoothAlpha = phase === 'setup'
        ? (1 - Math.exp(-dtMs / 115))
        : (1 - Math.exp(-dtMs / 125));

      for (const ag of agents) {
        const isDirectDribbler = phase === 'play' && step.type === 'dribble' && ag === roles.fromAg;
        const alpha = isDirectDribbler ? 0.85 : lockedAgents.has(ag) ? Math.min(1, smoothAlpha * 1.45) : smoothAlpha;
        ag.curX += (ag.targetX - ag.curX) * alpha;
        ag.curY += (ag.targetY - ag.curY) * alpha;
        ag.el.style.left = ag.curX.toFixed(2) + '%';
        ag.el.style.top = ag.curY.toFixed(2) + '%';
      }
    }

    function runGoalAnimationLoop(ctx) {
      const { match, goal, teamObj, ballEl, hud, domOv, svgG } = ctx;

      function dropTouchPin(pt, numText, actorLabel, extraCls) {
        const pin = document.createElement('div');
        pin.className = `cm-touch-pin ${extraCls || ''}`;
        pin.style.left = pt[0] + '%';
        pin.style.top = pt[1] + '%';
        pin.innerHTML = `<span class="cm-tp-num">${esc(numText)}</span>${actorLabel ? `<em class="cm-tp-lbl">${esc(actorLabel)}</em>` : ''}`;
        domOv.appendChild(pin);
      }

      function beginStep(idx) {
        const step = goal.steps[idx];
        const stStyle = getStepVisualStyle(step.type);
        const roles = ctx.stepRoles[idx] || {};

        ctx.agents.forEach((ag) => {
          ag.el.classList.toggle('is-ball-carrier', ag === roles.fromAg);
          ag.el.classList.toggle('is-making-run', Boolean(roles.toAg && ag === roles.toAg && ag !== roles.fromAg));
        });

        dropTouchPin(step.from, String(idx + 1), shortActorLabel(step.actor), stStyle.cls);

        if (step.type === 'cross' || (Array.isArray(step.curve) && step.type === 'shot')) {
          const shadowLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          shadowLine.setAttribute('x1', (step.from[0] * 10).toFixed(1));
          shadowLine.setAttribute('y1', (step.from[1] * 6.2).toFixed(1));
          shadowLine.setAttribute('x2', (step.to[0] * 10).toFixed(1));
          shadowLine.setAttribute('y2', (step.to[1] * 6.2).toFixed(1));
          shadowLine.setAttribute('stroke', 'rgba(0,0,0,0.34)');
          shadowLine.setAttribute('stroke-width', '3');
          shadowLine.setAttribute('stroke-dasharray', '6 6');
          svgG.appendChild(shadowLine);
        }

        const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        pathEl.setAttribute('d', stepSvgPathD(step));
        pathEl.setAttribute('fill', 'none');
        pathEl.setAttribute('stroke', stStyle.stroke);
        pathEl.setAttribute('stroke-width', String(stStyle.width));
        pathEl.setAttribute('stroke-linecap', 'round');
        if (stStyle.dash) pathEl.setAttribute('stroke-dasharray', stStyle.dash);
        svgG.appendChild(pathEl);

        let totalLen = 0;
        if (!stStyle.dash) {
          try {
            totalLen = pathEl.getTotalLength();
            pathEl.style.strokeDasharray = `${totalLen}`;
            pathEl.style.strokeDashoffset = `${totalLen}`;
          } catch (_) { totalLen = 0; }
        }
        ctx.activePathEl = pathEl;
        ctx.activePathLen = totalLen;
        ctx.activeStyle = stStyle;

        hud.innerHTML = `
          <div class="cm-ghud-top">
            <span class="cm-ghud-pill">BÀN ${goal.no} (${esc(goal.min)}) · NHỊP ${idx + 1}/${goal.steps.length}</span>
            <span class="cm-ghud-type ${stStyle.cls}">${stStyle.badge}</span>
            <strong class="cm-ghud-actor">${esc(step.actor)}</strong>
          </div>
          <div class="cm-ghud-desc">${esc(step.desc)}</div>`;
      }

      function finishClimax() {
        state.goalAnimState = 'done';
        goalRafId = null;
        const pitchEl = root.querySelector('.cm-tactical-pitch');
        if (pitchEl) pitchEl.classList.remove('is-rAF-animating');
        ctx.agents.forEach((ag) => ag.el.classList.remove('is-making-run', 'is-pressing'));

        const lastStep = goal.steps[goal.steps.length - 1];
        if (ctx.activePathEl && ctx.activeStyle?.marker) {
          ctx.activePathEl.setAttribute('marker-end', ctx.activeStyle.marker);
        }

        const netId = goal.side === 'home' ? '#cmGoalNetRight' : '#cmGoalNetLeft';
        root.querySelector(netId)?.classList.add('is-net-hit');

        const burst = document.createElement('div');
        burst.className = 'cm-goal-burst';
        burst.style.left = clampPct(lastStep.to[0], 5.5, 94.5) + '%';
        burst.style.top = clampPct(lastStep.to[1], 12, 88) + '%';
        burst.innerHTML = '<span>VÀO!</span>';
        domOv.appendChild(burst);

        const digits = root.querySelectorAll('.cm-sb-digits span');
        if (digits.length === 2) {
          digits[0].textContent = String(goal.scoreH);
          digits[1].textContent = String(goal.scoreA);
        }

        hud.classList.add('is-goal-climax');
        hud.innerHTML = `
          <div class="cm-ghud-top">
            <span class="cm-ghud-pill is-goal">VÀO!!! TỈ SỐ ${goal.scoreH}–${goal.scoreA}</span>
            <strong class="cm-ghud-actor">${esc(teamObj.name)} · ${esc(goal.scorer)} (${esc(goal.min)})</strong>
          </div>
          <div class="cm-ghud-desc">${esc(goal.summary)}</div>`;

        syncGoalToolbarButtons();

        if (state.playAllActive) {
          const allGoals = getMatchGoals(match.id);
          const curPos = allGoals.findIndex((g) => g.no === goal.no);
          if (curPos >= 0 && curPos < allGoals.length - 1) {
            goalNextTimeout = setTimeout(() => {
              if (!state.playAllActive) return;
              playGoalOnPitch(match, allGoals[curPos + 1], true);
            }, 2200);
          } else {
            state.playAllActive = false;
            syncGoalToolbarButtons();
          }
        }
      }

      function tick(ts) {
        if (state.goalAnimState !== 'playing' || goalAnimCtx !== ctx) return;
        if (!ctx.lastTs) ctx.lastTs = ts;
        const dt = Math.min(64, ts - ctx.lastTs) * state.goalSpeed;
        ctx.lastTs = ts;

        // Giai đoạn 0 (380ms): Cả 22 cầu thủ di chuyển dàn đội hình vào vị trí xuất phát của pha bóng
        if (ctx.phase === 'setup') {
          ctx.setupElapsed += dt;
          const startPt = goal.steps[0].from;
          updateAll22PlayersFrame(ctx, 'setup', 0, Math.min(1, ctx.setupElapsed / 380), startPt, dt);
          ballEl.style.left = startPt[0] + '%';
          ballEl.style.top = startPt[1] + '%';
          if (ctx.setupElapsed >= 380) {
            ctx.phase = 'play';
            ctx.stepIndex = 0;
            ctx.stepElapsed = 0;
            ballEl.classList.add('is-visible');
            beginStep(0);
          }
          goalRafId = requestAnimationFrame(tick);
          return;
        }

        const step = goal.steps[ctx.stepIndex];
        const dur = Math.max(280, Number(step.dur) || 620);
        ctx.stepElapsed += dt;
        const rawT = Math.min(1, ctx.stepElapsed / dur);
        const easedT = step.type === 'shot'
          ? 1 - Math.pow(1 - rawT, 2.25)
          : step.type === 'dribble'
            ? rawT
            : 1 - Math.pow(1 - rawT, 1.65);

        const pt = evalStepPoint(step, easedT);
        ballEl.style.left = pt[0] + '%';
        ballEl.style.top = pt[1] + '%';

        const isAerial = step.type === 'cross' || (Array.isArray(step.curve) && step.type === 'shot');
        const lift = isAerial ? 1 + 0.34 * Math.sin(Math.PI * easedT) : (step.type === 'shot' ? 1.12 : 1);
        const spinDeg = (ctx.stepIndex * 220 + easedT * 300).toFixed(1);
        ballEl.style.transform = `translate(-50%, -50%) scale(${lift.toFixed(3)}) rotate(${spinDeg}deg)`;

        if (ctx.activePathEl && ctx.activePathLen > 0) {
          ctx.activePathEl.style.strokeDashoffset = `${(ctx.activePathLen * (1 - easedT)).toFixed(1)}`;
        }

        // Di chuyển đồng bộ toàn bộ 22 cầu thủ + cầu thủ chạy chỗ đón bóng + hậu vệ áp sát + thủ môn bay người!
        updateAll22PlayersFrame(ctx, 'play', ctx.stepIndex, easedT, pt, dt);

        if (rawT >= 1) {
          if (ctx.activePathEl && ctx.activeStyle?.marker) {
            ctx.activePathEl.setAttribute('marker-end', ctx.activeStyle.marker);
          }
          if (ctx.stepIndex < goal.steps.length - 1) {
            ctx.stepIndex += 1;
            ctx.stepElapsed = 0;
            beginStep(ctx.stepIndex);
            goalRafId = requestAnimationFrame(tick);
          } else {
            finishClimax();
          }
          return;
        }
        goalRafId = requestAnimationFrame(tick);
      }

      goalRafId = requestAnimationFrame(tick);
    }

    function scrollToPitchStageCentered() {
      requestAnimationFrame(() => {
        const stageEl = root.querySelector('#cmPitchStage') || root.querySelector('.cm-tactical-pitch');
        if (!stageEl) return;
        const topbarEl = document.querySelector('.topbar');
        const topbarH = topbarEl ? topbarEl.offsetHeight : 88;
        const sRect = stageEl.getBoundingClientRect();
        const visibleH = Math.max(250, window.innerHeight - topbarH);
        // Nếu cụm [HUD + Sân đấu + Thanh chọn nhanh dưới sân] đã nằm trọn trong màn hình thì giữ nguyên không cuộn giật
        if (sRect.top >= topbarH + 2 && sRect.bottom <= window.innerHeight - 2) return;
        const padTop = Math.max(6, Math.round((visibleH - sRect.height) / 2));
        const targetScrollY = Math.max(0, Math.round(window.scrollY + sRect.top - topbarH - padTop));
        window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
      });
    }

    function createBallElement(startPt) {
      const ballEl = document.createElement('div');
      ballEl.className = 'cm-pitch-ball';
      ballEl.id = 'cmPitchBall';
      ballEl.innerHTML = `
        <svg viewBox="0 0 36 36" aria-hidden="true">
          <defs>
            <radialGradient id="cmBallGrad" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="72%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </radialGradient>
          </defs>
          <circle cx="18" cy="18" r="16.5" fill="url(#cmBallGrad)" stroke="#0f172a" stroke-width="1.8"/>
          <polygon points="18,10.2 24.4,14.8 22,22.2 14,22.2 11.6,14.8" fill="#0f172a"/>
          <path d="M18,10.2 L18,2 M24.4,14.8 L32.2,12 M22,22.2 L27.5,29.5 M14,22.2 L8.5,29.5 M11.6,14.8 L3.8,12" stroke="#0f172a" stroke-width="1.7" stroke-linecap="round"/>
        </svg>`;
      ballEl.style.left = startPt[0] + '%';
      ballEl.style.top = startPt[1] + '%';
      return ballEl;
    }

    function renderPenTrackerInlineHtml(match, pens, uptoNo, showDoneUpto) {
      const renderSideDots = (side) => {
        const sideKicks = pens.filter((k) => k.side === side);
        return sideKicks.map((k) => {
          const revealed = showDoneUpto ? k.no <= uptoNo : k.no < uptoNo;
          const isCurrent = !showDoneUpto && k.no === uptoNo;
          if (!revealed) {
            return `<span class="cm-pt-dot ${isCurrent ? 'is-now' : 'is-wait'}" title="Lượt ${k.round}: ${esc(k.kicker)}"></span>`;
          }
          const cls = k.outcome === 'goal' ? 'is-hit' : k.outcome === 'saved' ? 'is-saved' : 'is-miss';
          const sym = k.outcome === 'goal' ? '✓' : '✕';
          return `<span class="cm-pt-dot ${cls}" title="Lượt ${k.round}: #${k.num} ${esc(k.kicker)}">${sym}</span>`;
        }).join('');
      };
      return `
        <div class="cm-pen-tracker-inline">
          <span class="cm-pti-team">${flagImg(match.home.code, 'cm-gb-flag')} ${renderSideDots('home')}</span>
          <span class="cm-pti-sep">vs</span>
          <span class="cm-pti-team">${flagImg(match.away.code, 'cm-gb-flag')} ${renderSideDots('away')}</span>
        </div>`;
    }

    function runPenAnimationLoop(ctx) {
      const { match, penKick, allPens, kickerAg, defKeeperAg, waitKeeperAg, lineAgents, ballEl, hud, domOv, svgG } = ctx;
      const teamObj = penKick.side === 'home' ? match.home : match.away;
      const defTeamObj = penKick.side === 'home' ? match.away : match.home;
      const preH = penKick.outcome === 'goal' && penKick.side === 'home' ? Math.max(0, penKick.penH - 1) : penKick.penH;
      const preA = penKick.outcome === 'goal' && penKick.side === 'away' ? Math.max(0, penKick.penA - 1) : penKick.penA;

      function finishPenClimax() {
        state.goalAnimState = 'done';
        goalRafId = null;
        const pitchEl = root.querySelector('.cm-tactical-pitch');
        if (pitchEl) pitchEl.classList.remove('is-rAF-animating');
        kickerAg.el.classList.remove('is-making-run', 'is-ball-carrier');
        if (defKeeperAg) defKeeperAg.el.classList.remove('is-pressing');

        if (ctx.shotPathEl && ctx.shotMarker) {
          ctx.shotPathEl.setAttribute('marker-end', ctx.shotMarker);
        }

        const burst = document.createElement('div');
        burst.className = `cm-goal-burst is-pen-${penKick.outcome}`;
        if (penKick.outcome === 'goal') {
          root.querySelector('#cmGoalNetRight')?.classList.add('is-net-hit');
          kickerAg.el.classList.add('is-ball-carrier');
          burst.style.left = '94.2%';
          burst.style.top = clampPct(penKick.targetY, 18, 82) + '%';
          const tagLbl = penKick.style === 'panenka'
            ? `PANENKA! PEN ${penKick.penH}–${penKick.penA}`
            : `VÀO! PEN ${penKick.penH}–${penKick.penA}`;
          burst.innerHTML = `<span>${tagLbl}</span>`;
        } else if (penKick.outcome === 'saved') {
          if (defKeeperAg) defKeeperAg.el.classList.add('is-pressing');
          burst.style.left = '92.5%';
          burst.style.top = clampPct(penKick.keeperDiveY, 18, 82) + '%';
          burst.innerHTML = `<span class="is-save-pill">CẢN PHÁ! PEN ${penKick.penH}–${penKick.penA}</span>`;
        } else {
          burst.style.left = '93.5%';
          burst.style.top = clampPct(penKick.targetY, 16, 84) + '%';
          burst.innerHTML = `<span class="is-miss-pill">HỎNG PEN! PEN ${penKick.penH}–${penKick.penA}</span>`;
        }
        domOv.appendChild(burst);

        const clockEl = root.querySelector('.cm-sb-clock');
        if (clockEl) {
          clockEl.innerHTML = `Mốc thời gian: <strong>PEN (Lượt ${penKick.round})</strong> · Luân lưu: <strong>${penKick.penH}–${penKick.penA}</strong>`;
        }

        const pillCls = penKick.outcome === 'goal' ? 'is-goal' : penKick.outcome === 'saved' ? 'is-saved' : 'is-miss';
        const pillTxt = penKick.outcome === 'goal'
          ? (penKick.style === 'panenka' ? `SIÊU PHẨM PANENKA · PEN ${penKick.penH}–${penKick.penA}` : `VÀO!!! LUÂN LƯU ${penKick.penH}–${penKick.penA}`)
          : penKick.outcome === 'saved'
            ? `THỦ MÔN ${defTeamObj.name.toUpperCase()} CẢN PHÁ · PEN ${penKick.penH}–${penKick.penA}`
            : `KHÔNG VÀO · LUÂN LƯU ${penKick.penH}–${penKick.penA}`;

        hud.classList.add('is-goal-climax');
        hud.innerHTML = `
          <div class="cm-ghud-top">
            <span class="cm-ghud-pill ${pillCls}">${esc(pillTxt)}</span>
            <strong class="cm-ghud-actor">#${penKick.num} ${esc(penKick.kicker)} (${esc(teamObj.name)}) vs GK ${esc(penKick.keeper)}</strong>
            ${renderPenTrackerInlineHtml(match, allPens, penKick.no, true)}
          </div>
          <div class="cm-ghud-desc">${esc(penKick.desc)}</div>`;

        syncGoalToolbarButtons();

        if (state.playAllPenActive) {
          const curPos = allPens.findIndex((k) => k.no === penKick.no);
          if (curPos >= 0 && curPos < allPens.length - 1) {
            goalNextTimeout = setTimeout(() => {
              if (!state.playAllPenActive) return;
              playPenaltyOnPitch(match, allPens[curPos + 1], true, true);
            }, 2100);
          } else {
            state.playAllPenActive = false;
            syncGoalToolbarButtons();
          }
        }
      }

      function setAgPos(ag, tx, ty, alpha) {
        if (!ag) return;
        ag.curX += (tx - ag.curX) * alpha;
        ag.curY += (ty - ag.curY) * alpha;
        ag.el.style.left = ag.curX.toFixed(2) + '%';
        ag.el.style.top = ag.curY.toFixed(2) + '%';
      }

      function tick(ts) {
        if (state.goalAnimState !== 'playing' || goalAnimCtx !== ctx) return;
        if (!ctx.lastTs) ctx.lastTs = ts;
        const dt = Math.min(64, ts - ctx.lastTs) * state.goalSpeed;
        ctx.lastTs = ts;
        const alpha = 1 - Math.exp(-dt / 105);

        // Giữ 20 cầu thủ đồng đội khoác vai ở vòng tròn giữa sân và thủ môn chờ ở vạch giao vòng cấm [84.5, 16]
        for (const item of lineAgents) {
          setAgPos(item.ag, item.tx, item.ty, alpha);
        }
        if (waitKeeperAg) setAgPos(waitKeeperAg, 84.5, 15.5, alpha);

        // Giai đoạn 1 (600ms): Cầu thủ sút luân lưu bước từ vòng tròn giữa sân tiến lên đỉnh vòng cung 16m50
        if (ctx.phase === 'walkup') {
          ctx.elapsed += dt;
          const t = Math.min(1, ctx.elapsed / 600);
          const ease = 1 - Math.pow(1 - t, 1.5);
          const kx = ctx.walkStartX + (ctx.runupStartX - ctx.walkStartX) * ease;
          const ky = ctx.walkStartY + (ctx.runupStartY - ctx.walkStartY) * ease;
          kickerAg.curX = kx;
          kickerAg.curY = ky;
          kickerAg.el.style.left = kx.toFixed(2) + '%';
          kickerAg.el.style.top = ky.toFixed(2) + '%';
          kickerAg.el.classList.add('is-making-run');
          // Thủ môn bắt pen nhún nhảy thị uy trên vạch vôi [97.8, 50]
          if (defKeeperAg) {
            const swayY = 50 + Math.sin(t * Math.PI * 3) * 1.6;
            setAgPos(defKeeperAg, 97.8, swayY, Math.min(1, alpha * 1.5));
          }
          if (t >= 1) {
            ctx.phase = 'runup';
            ctx.elapsed = 0;
            kickerAg.el.classList.remove('is-making-run');
            kickerAg.el.classList.add('is-ball-carrier');
            hud.innerHTML = `
              <div class="cm-ghud-top">
                <span class="cm-ghud-pill">LUÂN LƯU LƯỢT ${penKick.round} (${penKick.no}/${allPens.length}) · CHẠY ĐÀ</span>
                <strong class="cm-ghud-actor">#${penKick.num} ${esc(penKick.kicker)} lấy đà đối mặt ${esc(penKick.keeper)} (Pen ${preH}–${preA})</strong>
                ${renderPenTrackerInlineHtml(match, allPens, penKick.no, false)}
              </div>
              <div class="cm-ghud-desc">${esc(teamObj.name)} chuẩn bị thực hiện cú sút từ chấm 11m...</div>`;
          }
          goalRafId = requestAnimationFrame(tick);
          return;
        }

        // Giai đoạn 2 (400ms): Chạy đà bứt tốc vào chấm 11m [88.8, 50]
        if (ctx.phase === 'runup') {
          ctx.elapsed += dt;
          const t = Math.min(1, ctx.elapsed / 400);
          const ease = t * t * (3 - 2 * t);
          const kx = ctx.runupStartX + (87.6 - ctx.runupStartX) * ease;
          const ky = ctx.runupStartY + (50.0 - ctx.runupStartY) * ease;
          kickerAg.curX = kx;
          kickerAg.curY = ky;
          kickerAg.el.style.left = kx.toFixed(2) + '%';
          kickerAg.el.style.top = ky.toFixed(2) + '%';
          if (defKeeperAg) {
            const swayY = 50 - Math.sin(t * Math.PI * 2) * 1.2;
            setAgPos(defKeeperAg, 97.8, swayY, 0.35);
          }
          if (t >= 1) {
            ctx.phase = 'shot';
            ctx.elapsed = 0;
            // Tạo chấm ghim điểm sút 11m & vector đường sút
            const pin = document.createElement('div');
            pin.className = 'cm-touch-pin is-shot';
            pin.style.left = '88.8%';
            pin.style.top = '50%';
            pin.innerHTML = `<span class="cm-tp-num">${penKick.no}</span><em class="cm-tp-lbl">${esc(shortPlayerName(penKick.kicker))}</em>`;
            domOv.appendChild(pin);

            const endX = penKick.outcome === 'saved' ? 97.3 : (penKick.outcome === 'miss' ? 99.8 : 99.3);
            const shotStep = penKick.style === 'panenka'
              ? { from: [88.8, 50], to: [endX, penKick.targetY], curve: [94.0, 44.5] }
              : { from: [88.8, 50], to: [endX, penKick.targetY] };
            ctx.shotStep = shotStep;
            const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            pathEl.setAttribute('d', stepSvgPathD(shotStep));
            pathEl.setAttribute('fill', 'none');
            const strokeCol = penKick.outcome === 'goal' ? '#fb7185' : penKick.outcome === 'saved' ? '#38bdf8' : '#94a3b8';
            pathEl.setAttribute('stroke', strokeCol);
            pathEl.setAttribute('stroke-width', penKick.style === 'panenka' ? '4.4' : '5.0');
            pathEl.setAttribute('stroke-linecap', 'round');
            if (penKick.outcome === 'miss') pathEl.setAttribute('stroke-dasharray', '8 6');
            svgG.appendChild(pathEl);
            let pLen = 0;
            if (penKick.outcome !== 'miss') {
              try {
                pLen = pathEl.getTotalLength();
                pathEl.style.strokeDasharray = `${pLen}`;
                pathEl.style.strokeDashoffset = `${pLen}`;
              } catch (_) { pLen = 0; }
            }
            ctx.shotPathEl = pathEl;
            ctx.shotPathLen = pLen;
            ctx.shotMarker = penKick.outcome === 'goal' ? 'url(#cmArrShot)' : 'url(#cmArrPass)';
          }
          goalRafId = requestAnimationFrame(tick);
          return;
        }

        // Giai đoạn 3: Trái bóng bay về khung thành & Thủ môn đổ người bay cản phá!
        if (ctx.phase === 'shot') {
          const shotDur = penKick.style === 'panenka' ? 760 : 480;
          ctx.elapsed += dt;
          const rawT = Math.min(1, ctx.elapsed / shotDur);
          const easedT = penKick.style === 'panenka'
            ? (1 - Math.pow(1 - rawT, 1.45))
            : (1 - Math.pow(1 - rawT, 2.3));

          const pt = evalStepPoint(ctx.shotStep, easedT);
          ballEl.style.left = pt[0] + '%';
          ballEl.style.top = pt[1] + '%';
          const lift = penKick.style === 'panenka'
            ? (1 + 0.52 * Math.sin(Math.PI * easedT))
            : (penKick.style === 'over' ? 1 + 0.38 * easedT : 1.12);
          ballEl.style.transform = `translate(-50%, -50%) scale(${lift.toFixed(3)}) rotate(${(easedT * 320).toFixed(0)}deg)`;

          if (ctx.shotPathEl && ctx.shotPathLen > 0) {
            ctx.shotPathEl.style.strokeDashoffset = `${(ctx.shotPathLen * (1 - easedT)).toFixed(1)}`;
          }

          // Đà quán tính vung chân của cầu thủ sút & cú bay người đổ bóng của thủ môn!
          setAgPos(kickerAg, 89.2, 50.0, 0.26);
          if (defKeeperAg) {
            defKeeperAg.el.classList.add('is-pressing');
            const diveT = Math.min(1, rawT * 1.25);
            const gkY = 50 + (penKick.keeperDiveY - 50) * diveT;
            const gkX = penKick.outcome === 'saved' ? 97.3 : 97.7;
            defKeeperAg.curX = gkX;
            defKeeperAg.curY = gkY;
            defKeeperAg.el.style.left = gkX.toFixed(2) + '%';
            defKeeperAg.el.style.top = gkY.toFixed(2) + '%';
          }

          if (rawT >= 1) {
            if (penKick.outcome === 'saved') {
              ctx.phase = 'rebound';
              ctx.elapsed = 0;
              const rebTo = Array.isArray(penKick.rebound) ? penKick.rebound : [91.8, penKick.keeperDiveY >= 50 ? 61 : 39];
              ctx.rebStep = { from: [97.3, penKick.targetY], to: rebTo };
              const rPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
              rPath.setAttribute('d', stepSvgPathD(ctx.rebStep));
              rPath.setAttribute('fill', 'none');
              rPath.setAttribute('stroke', '#34d399');
              rPath.setAttribute('stroke-width', '3.8');
              rPath.setAttribute('stroke-dasharray', '7 5');
              svgG.appendChild(rPath);
            } else {
              finishPenClimax();
              return;
            }
          }
          goalRafId = requestAnimationFrame(tick);
          return;
        }

        // Giai đoạn 4 (360ms — chỉ khi thủ môn cản phá): Trái bóng bật văng ra khỏi găng tay thủ môn!
        if (ctx.phase === 'rebound') {
          ctx.elapsed += dt;
          const t = Math.min(1, ctx.elapsed / 360);
          const ease = 1 - Math.pow(1 - t, 1.8);
          const pt = evalStepPoint(ctx.rebStep, ease);
          ballEl.style.left = pt[0] + '%';
          ballEl.style.top = pt[1] + '%';
          ballEl.style.transform = `translate(-50%, -50%) scale(1.05) rotate(${(320 + ease * 240).toFixed(0)}deg)`;
          if (t >= 1) {
            finishPenClimax();
            return;
          }
          goalRafId = requestAnimationFrame(tick);
        }
      }

      goalRafId = requestAnimationFrame(tick);
    }

    function playPenaltyOnPitch(match, penKick, isAutoNext, keepPlayAll) {
      stopAuto();
      if (goalRafId) { cancelAnimationFrame(goalRafId); goalRafId = null; }
      if (goalNextTimeout) { clearTimeout(goalNextTimeout); goalNextTimeout = null; }
      state.playAllActive = false;
      if (!isAutoNext && !keepPlayAll) state.playAllPenActive = false;

      clearPitchGoalVisuals(true);
      state.activeMode = 'pen';
      state.activeGoalNo = null;
      state.activePenNo = penKick.no;
      state.goalAnimState = 'playing';

      // Chuyển thanh timeline sang mốc PEN nếu có
      const tl = match.timeline || [];
      const penTlIdx = tl.findIndex((t) => /^pen$/i.test(String(t.min || '').trim()));
      if (penTlIdx >= 0) {
        state.stepIdx = penTlIdx;
        const ev = tl[penTlIdx];
        root.querySelectorAll('[data-cm-step]').forEach((b, idx) => {
          b.classList.toggle('active', idx === penTlIdx);
          b.classList.toggle('passed', idx < penTlIdx);
        });
        const badgeEl = root.querySelector('.cm-lc-badge');
        const h3El = root.querySelector('.cm-live-commentary h3');
        const pEl = root.querySelector('.cm-live-commentary p');
        if (badgeEl) badgeEl.textContent = `Loạt Luân Lưu 11m · Lượt ${penKick.round}`;
        if (h3El) h3El.textContent = ev.title;
        if (pEl) pEl.textContent = ev.note;
      }
      const digits = root.querySelectorAll('.cm-sb-digits span');
      if (digits.length === 2) {
        digits[0].textContent = String(match.home.score);
        digits[1].textContent = String(match.away.score);
      }
      const preH = penKick.outcome === 'goal' && penKick.side === 'home' ? Math.max(0, penKick.penH - 1) : penKick.penH;
      const preA = penKick.outcome === 'goal' && penKick.side === 'away' ? Math.max(0, penKick.penA - 1) : penKick.penA;
      const clockEl = root.querySelector('.cm-sb-clock');
      if (clockEl) {
        clockEl.innerHTML = `Mốc thời gian: <strong>PEN (Lượt ${penKick.round})</strong> · Luân lưu: <strong>${preH}–${preA}</strong>`;
      }
      syncGoalToolbarButtons();

      const svgG = root.querySelector('#cmGoalSvgGroup');
      const domOv = root.querySelector('#cmGoalDomOverlay');
      const hud = root.querySelector('#cmGoalStepHud');
      const pitchEl = root.querySelector('.cm-tactical-pitch');
      if (!svgG || !domOv || !hud || !pitchEl) return;

      pitchEl.classList.add('is-rAF-animating');
      const allPens = getMatchPens(match.id);
      const teamObj = penKick.side === 'home' ? match.home : match.away;

      hud.classList.remove('hidden', 'is-goal-climax');
      hud.innerHTML = `
        <div class="cm-ghud-top">
          <span class="cm-ghud-pill">LUÂN LƯU LƯỢT ${penKick.round} (${penKick.no}/${allPens.length}) · TIẾN LÊN CHẤM 11M</span>
          <strong class="cm-ghud-actor">#${penKick.num} ${esc(penKick.kicker)} (${esc(teamObj.name)}) bước lên từ vòng tròn giữa sân</strong>
          ${renderPenTrackerInlineHtml(match, allPens, penKick.no, false)}
        </div>
        <div class="cm-ghud-desc">Đối mặt thủ môn ${esc(penKick.keeper)} — Tỉ số luân lưu hiện tại: ${preH}–${preA}</div>`;

      if (!isAutoNext) scrollToPitchStageCentered();

      // Xây dựng danh sách 22 cầu thủ trên sân
      const nodeEls = Array.from(pitchEl.querySelectorAll('.cm-pitch-node:not(.is-sub-spawned)'));
      const agents = nodeEls.map((el, idx) => {
        const ox = parseFloat(el.dataset.origX) || 50;
        const oy = parseFloat(el.dataset.origY) || 50;
        const side = el.classList.contains('home') ? 'home' : 'away';
        const isGk = ox <= 10 || ox >= 90;
        return {
          id: 'xi-' + idx,
          el,
          side,
          isGk,
          name: el.dataset.playerName || '',
          curX: parseFloat(el.style.left) || ox,
          curY: parseFloat(el.style.top) || oy
        };
      });

      const defSide = penKick.side === 'home' ? 'away' : 'home';
      const defKeeperAg = agents.find((a) => a.isGk && a.side === defSide) || null;
      const waitKeeperAg = agents.find((a) => a.isGk && a.side === penKick.side) || null;

      // Tìm cầu thủ sút pen trong 11 người xuất phát; nếu là cầu thủ vào thay người (Dybala, Montiel, Paredes, Coman, Šmicer, Đức Chinh, Hrubesch...) thì đưa vào sân đúng số áo!
      const kTarget = norm(penKick.kicker.replace(/\(C\)/i, ''));
      const kWords = kTarget.split(/\s+/).filter((w) => w.length >= 3);
      const kLast = kWords[kWords.length - 1] || kTarget;
      let kickerAg = agents.find((a) => {
        if (a.side !== penKick.side || a.isGk) return false;
        const pn = norm(a.name.replace(/\(C\)/i, ''));
        return pn === kTarget || pn.endsWith(' ' + kLast) || pn === kLast || kTarget.includes(pn);
      });

      if (!kickerAg) {
        const startX = penKick.side === 'home' ? 48.0 : 52.0;
        const el = document.createElement('div');
        el.className = `cm-pitch-node ${penKick.side} is-sub-spawned`;
        el.dataset.playerName = penKick.kicker;
        el.style.left = startX + '%';
        el.style.top = '50%';
        el.title = `${teamObj.name} · #${penKick.num} ${penKick.kicker} (Sút luân lưu)`;
        el.innerHTML = `
          <span class="cm-pn-circle" style="background:${esc(teamObj.color)};color:${esc(teamObj.textColor || '#fff')}">${esc(String(penKick.num))}</span>
          <span class="cm-pn-name">${esc(penKick.kicker)}</span>`;
        pitchEl.insertBefore(el, pitchEl.querySelector('#cmGoalDomOverlay'));
        kickerAg = { id: 'pen-sub', el, side: penKick.side, isGk: false, name: penKick.kicker, curX: startX, curY: 50 };
      }

      // Xếp các đồng đội còn lại khoác vai thành 2 hàng vòng cung ở vòng tròn giữa sân
      const lineAgents = [];
      let hIdx = 0, aIdx = 0;
      for (const ag of agents) {
        if (ag.isGk || ag === kickerAg) continue;
        if (ag.side === 'home') {
          const tx = 46.6 - Math.abs(hIdx - 4.5) * 0.35;
          const ty = clampPct(19 + hIdx * 6.8, 16, 84);
          hIdx++;
          lineAgents.push({ ag, tx, ty });
        } else {
          const tx = 53.4 + Math.abs(aIdx - 4.5) * 0.35;
          const ty = clampPct(19 + aIdx * 6.8, 16, 84);
          aIdx++;
          lineAgents.push({ ag, tx, ty });
        }
      }

      // Đặt bóng sẵn trên chấm phạt đền khung thành Phải [88.8, 50]
      const ballEl = createBallElement([88.8, 50]);
      domOv.appendChild(ballEl);

      const walkStartX = clampPct(kickerAg.curX, 44, 58);
      const walkStartY = clampPct(kickerAg.curY, 24, 76);
      const runupStartY = penKick.no % 2 === 0 ? 52.8 : 47.2;

      const ctx = {
        mode: 'pen',
        match,
        penKick,
        allPens,
        kickerAg,
        defKeeperAg,
        waitKeeperAg,
        lineAgents,
        ballEl,
        hud,
        domOv,
        svgG,
        walkStartX,
        walkStartY,
        runupStartX: 81.4,
        runupStartY,
        phase: 'walkup',
        elapsed: 0,
        lastTs: null
      };
      goalAnimCtx = ctx;
      runPenAnimationLoop(ctx);
    }

    function playGoalOnPitch(match, goal, isAutoNext, keepPlayAll) {
      stopAuto();
      if (goalRafId) { cancelAnimationFrame(goalRafId); goalRafId = null; }
      if (goalNextTimeout) { clearTimeout(goalNextTimeout); goalNextTimeout = null; }
      state.playAllPenActive = false;
      if (!isAutoNext && !keepPlayAll) state.playAllActive = false;

      clearPitchGoalVisuals(true);
      state.activeMode = 'goal';
      state.activePenNo = null;
      state.activeGoalNo = goal.no;
      state.goalAnimState = 'playing';
      syncMatchUiToGoalMoment(match, goal);
      syncGoalToolbarButtons();

      const svgG = root.querySelector('#cmGoalSvgGroup');
      const domOv = root.querySelector('#cmGoalDomOverlay');
      const hud = root.querySelector('#cmGoalStepHud');
      const pitchEl = root.querySelector('.cm-tactical-pitch');
      if (!svgG || !domOv || !hud || !pitchEl) return;

      pitchEl.classList.add('is-rAF-animating');

      const teamObj = goal.side === 'home' ? match.home : match.away;
      hud.classList.remove('hidden', 'is-goal-climax');
      hud.innerHTML = `
        <div class="cm-ghud-top">
          <span class="cm-ghud-pill">BÀN ${goal.no} (${esc(goal.min)}) · DÀN ĐỘI HÌNH</span>
          <strong class="cm-ghud-actor">${esc(teamObj.name)} triển khai vị trí</strong>
        </div>
        <div class="cm-ghud-desc">${esc(goal.summary)}</div>`;

      if (!isAutoNext) scrollToPitchStageCentered();

      const { agents, stepRoles, firstTouchByAgent } = buildPitchAgentsForGoal(match, goal, pitchEl);
      const ballEl = createBallElement(goal.steps[0].from);
      domOv.appendChild(ballEl);

      const ctx = {
        mode: 'goal',
        match,
        goal,
        teamObj,
        agents,
        stepRoles,
        firstTouchByAgent,
        ballEl,
        hud,
        domOv,
        svgG,
        phase: 'setup',
        setupElapsed: 0,
        stepIndex: 0,
        stepElapsed: 0,
        lastTs: null,
        activePathEl: null,
        activePathLen: 0
      };
      goalAnimCtx = ctx;
      runGoalAnimationLoop(ctx);
    }

    function togglePauseGoal() {
      if (state.goalAnimState === 'playing' && goalAnimCtx) {
        state.goalAnimState = 'paused';
        if (goalRafId) { cancelAnimationFrame(goalRafId); goalRafId = null; }
        syncGoalToolbarButtons();
      } else if (state.goalAnimState === 'paused' && goalAnimCtx) {
        state.goalAnimState = 'playing';
        goalAnimCtx.lastTs = null;
        syncGoalToolbarButtons();
        if (goalAnimCtx.mode === 'pen') runPenAnimationLoop(goalAnimCtx);
        else runGoalAnimationLoop(goalAnimCtx);
      }
    }

    function getFiltered() {
      const q = norm(state.q);
      return items.filter((m) => {
        if (state.cat !== 'ALL' && m.category !== state.cat) return false;
        if (q && !norm(`${m.title} ${m.competition} ${m.home.name} ${m.away.name} ${m.home.coach} ${m.away.coach} ${m.tacticalStyle}`).includes(q)) return false;
        return true;
      });
    }

    function cmTeamBadge(team, cls, matchComp) {
      if (!team) return '';
      const isClubComp = /champions league|cúp c1|cúp c2|uefa cup|europa|fa cup|la liga|ngoại hạng|premier league|serie a|bundesliga|ligue 1|libertadores|club world cup|intercontinental/i.test(matchComp || '');
      const clubLogo = team.logo || (isClubComp && (
        (window.CLUB_CHAMPION_LOGOS && window.CLUB_CHAMPION_LOGOS[team.name]) ||
        (window.CLUB_LOGOS_MAP && window.CLUB_LOGOS_MAP[team.name])
      )) || '';
      if (clubLogo) {
        return `<img class="${cls} is-club-crest" src="${esc(clubLogo)}" alt="${esc(team.name || '')}" loading="lazy" onerror="this.style.display='none'" />`;
      }
      return flagImg(team.code, cls);
    }

    function renderGoalReplayToolbarHtml(match) {
      const goals = getMatchGoals(match.id);
      const pens = getMatchPens(match.id);
      if (!goals.length && !pens.length) return '';
      return `
        <div class="cm-goal-replay-bar">
          <div class="cm-grb-head">
            <div class="cm-grb-title">
              <span class="cm-grb-badge">SA BÀN ĐỘNG THỰC TẾ</span>
              <strong>${goals.length
                ? `Xem trực tiếp từng bàn thắng${pens.length ? ` &amp; ${pens.length} lượt luân lưu` : ''} trên sa bàn (${goals.length} bàn):`
                : `Xem trực tiếp trọn loạt sút luân lưu (${pens.length} lượt) trên sa bàn:`}</strong>
            </div>
            <div class="cm-grb-actions">
              ${goals.length ? `<button type="button" class="btn-gold btn-xs" id="cmPlayAllGoalsBtn">▶ Phát tất cả (${goals.length} bàn)</button>` : ''}
              ${pens.length ? `<button type="button" class="btn-gold btn-xs is-pen-trigger" data-cm-play-all-pen="1">▶ Phát trọn loạt luân lưu (${pens.length} lượt)</button>` : ''}
              <button type="button" class="btn-ghost btn-xs" id="cmPauseGoalBtn" disabled>Tạm dừng</button>
              <div class="cm-gspeed-seg" aria-label="Tốc độ mô phỏng bàn thắng">
                ${[[0.75, '0.75x'], [1, '1x'], [1.4, '1.4x']].map(([spd, lbl]) => `
                  <button type="button" class="cm-gspeed-btn ${state.goalSpeed === spd ? 'active' : ''}" data-cm-gspeed="${spd}">${lbl}</button>`).join('')}
              </div>
              <button type="button" class="btn-ghost btn-xs" id="cmResetGoalBtn">↺ Đặt lại sa bàn</button>
            </div>
          </div>
          ${goals.length ? `<div class="cm-goal-pills-row">
            ${goals.map((g) => {
              const teamFlag = g.side === 'home' ? cmTeamBadge(match.home, 'cm-gb-flag', match.competition) : cmTeamBadge(match.away, 'cm-gb-flag', match.competition);
              return `
                <button type="button" class="cm-goal-btn side-${g.side} ${state.activeMode === 'goal' && state.activeGoalNo === g.no ? 'active' : ''}" data-cm-play-goal="${g.no}" title="${esc(g.summary)}">
                  <span class="cm-gb-tag">Xem Bàn ${g.no}</span>
                  ${teamFlag}
                  <span class="cm-gb-info">${esc(g.scorer)} <em>${esc(g.min)}</em> <b>(${g.scoreH}–${g.scoreA})</b></span>
                </button>`;
            }).join('')}
          </div>` : ''}
          ${pens.length ? `
          <div class="cm-pen-shootout-block">
            <div class="cm-psb-head">
              <span class="cm-psb-badge">LOẠT SÚT LUÂN LƯU 11M (${match.home.pen}–${match.away.pen})</span>
              <small>Chọn từng cầu thủ đá luân lưu hoặc bấm phát trọn loạt để xem 22 cầu thủ &amp; thủ môn bay người cản phá trên sa bàn:</small>
            </div>
            <div class="cm-goal-pills-row is-pen-grid">
              ${pens.map((k) => {
                const kFlag = k.side === 'home' ? cmTeamBadge(match.home, 'cm-gb-flag', match.competition) : cmTeamBadge(match.away, 'cm-gb-flag', match.competition);
                const stText = k.outcome === 'goal' ? (k.style === 'panenka' ? 'PANENKA' : 'VÀO') : k.outcome === 'saved' ? 'CẢN PHÁ' : 'HỎNG';
                return `
                  <button type="button" class="cm-goal-btn is-pen-btn outcome-${k.outcome} ${state.activeMode === 'pen' && state.activePenNo === k.no ? 'active' : ''}" data-cm-play-pen="${k.no}" title="${esc(k.desc)}">
                    <span class="cm-gb-tag">Lượt ${k.round}</span>
                    ${kFlag}
                    <span class="cm-gb-info">#${k.num} ${esc(k.kicker)} <em class="pen-st-${k.outcome}">${stText}</em> <b>(${k.penH}–${k.penA})</b></span>
                  </button>`;
              }).join('')}
            </div>
          </div>` : ''}
        </div>`;
    }

    function renderPitchDockHtml(match) {
      const goals = getMatchGoals(match.id);
      const pens = getMatchPens(match.id);
      if (!goals.length && !pens.length) return '';
      return `
        <div class="cm-pitch-dock" aria-label="Chọn nhanh bàn thắng và luân lưu ngay dưới sân đấu">
          <div class="cm-pdock-row">
            <div class="cm-pdock-ctrl">
              <button type="button" class="cm-pdock-btn" id="cmDockPrevBtn" title="Xem bàn / lượt trước">⏮</button>
              <button type="button" class="cm-pdock-btn" id="cmDockPauseBtn" disabled title="Tạm dừng / Tiếp tục">⏸</button>
              <button type="button" class="cm-pdock-btn" id="cmDockNextBtn" title="Xem bàn / lượt tiếp theo">⏭</button>
              ${goals.length ? `<button type="button" class="cm-pdock-btn is-gold" id="cmDockPlayAllGoalsBtn">▶ ${goals.length} bàn</button>` : ''}
            </div>
            <div class="cm-pdock-pills">
              ${goals.map((g) => {
                const tFlag = g.side === 'home' ? cmTeamBadge(match.home, 'cm-gb-flag', match.competition) : cmTeamBadge(match.away, 'cm-gb-flag', match.competition);
                return `
                  <button type="button" class="cm-pdock-pill ${state.activeMode === 'goal' && state.activeGoalNo === g.no ? 'active' : ''}" data-cm-play-goal="${g.no}" title="${esc(g.summary)}">
                    <b>B${g.no}</b>${tFlag}<span>${esc(shortPlayerName(g.scorer))}</span><em>${esc(g.min)}</em>
                  </button>`;
              }).join('')}
            </div>
            <button type="button" class="cm-pdock-btn is-top-jump" id="cmDockTopBtn" title="Cuộn lên bảng tỉ số">↑ Tỉ số</button>
          </div>
          ${pens.length ? `
          <div class="cm-pdock-row is-pen-row">
            <div class="cm-pdock-ctrl">
              <span class="cm-pdock-pen-lbl">PEN ${match.home.pen}–${match.away.pen}</span>
              <button type="button" class="cm-pdock-btn is-gold is-compact" data-cm-play-all-pen="1">▶ Đủ ${pens.length} lượt</button>
            </div>
            <div class="cm-pdock-pills">
              ${pens.map((k) => {
                const kFlag = k.side === 'home' ? cmTeamBadge(match.home, 'cm-gb-flag', match.competition) : cmTeamBadge(match.away, 'cm-gb-flag', match.competition);
                const mark = k.outcome === 'goal' ? '✓' : '✕';
                return `
                  <button type="button" class="cm-pdock-pill is-pen outcome-${k.outcome} ${state.activeMode === 'pen' && state.activePenNo === k.no ? 'active' : ''}" data-cm-play-pen="${k.no}" title="${esc(k.desc)}">
                    <b>L${k.round}</b>${kFlag}<span>#${k.num} ${esc(shortPlayerName(k.kicker))}</span><i class="pen-mk-${k.outcome}">${mark}</i>
                  </button>`;
              }).join('')}
            </div>
          </div>` : ''}
        </div>`;
    }

    function renderPitchHtml(match, activeEv) {
      const actorNorm = norm(activeEv?.actor || '');
      const renderSideNodes = (team, side) => team.xi.map((pl) => {
        const isActor = actorNorm && pl.name && (actorNorm.includes(norm(pl.name.replace(/\(C\)/i, '')).split(' ').pop()) || norm(pl.name).includes(actorNorm));
        return `
          <div class="cm-pitch-node ${side} ${isActor ? 'is-actor' : ''}" data-orig-x="${pl.x}" data-orig-y="${pl.y}" data-player-name="${esc(pl.name)}" style="left:${pl.x}%;top:${pl.y}%;" title="${esc(team.name)} · #${pl.num} ${esc(pl.name)} (${esc(pl.pos)})">
            <span class="cm-pn-circle" style="background:${esc(team.color)};color:${esc(team.textColor)}">${pl.num}</span>
            <span class="cm-pn-name">${esc(pl.name)}${pl.badge ? ` <em>${esc(pl.badge)}</em>` : ''}</span>
          </div>`;
      }).join('');

      return `
        <div class="cm-tactical-pitch">
          <svg viewBox="0 0 1000 620" class="cm-pitch-lines" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id="cmNetMesh" width="7" height="7" patternUnits="userSpaceOnUse">
                <path d="M 7 0 L 0 0 0 7" fill="none" stroke="rgba(255,255,255,0.36)" stroke-width="1"/>
              </pattern>
              <marker id="cmArrPass" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#38bdf8"/>
              </marker>
              <marker id="cmArrDribble" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#fde047"/>
              </marker>
              <marker id="cmArrCross" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#fbbf24"/>
              </marker>
              <marker id="cmArrShot" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
                <path d="M 0 0.8 L 10 5 L 0 9.2 z" fill="#fb7185"/>
              </marker>
            </defs>
            <!-- Khung thành & lưới Trái (Đội khách tấn công vào đây) -->
            <rect id="cmGoalNetLeft" class="cm-goal-net" x="2" y="254" width="16" height="112" rx="2" fill="url(#cmNetMesh)" stroke="#ffffff" stroke-width="2.6"/>
            <!-- Khung thành & lưới Phải (Đội chủ nhà tấn công vào đây & Khung thành đá Luân lưu) -->
            <rect id="cmGoalNetRight" class="cm-goal-net" x="982" y="254" width="16" height="112" rx="2" fill="url(#cmNetMesh)" stroke="#ffffff" stroke-width="2.6"/>
            <!-- Đường biên & Vòng cấm chuẩn FIFA -->
            <rect x="18" y="18" width="964" height="584" fill="none" stroke="rgba(255,255,255,0.36)" stroke-width="3"/>
            <line x1="500" y1="18" x2="500" y2="602" stroke="rgba(255,255,255,0.36)" stroke-width="3"/>
            <circle cx="500" cy="310" r="82" fill="none" stroke="rgba(255,255,255,0.36)" stroke-width="3"/>
            <circle cx="500" cy="310" r="5" fill="rgba(255,255,255,0.55)"/>
            <rect x="18" y="135" width="150" height="350" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.5"/>
            <rect x="18" y="220" width="54" height="180" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.5"/>
            <circle cx="112" cy="310" r="4" fill="rgba(255,255,255,0.6)"/>
            <path d="M 168 244 A 82 82 0 0 1 168 376" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="2.4"/>
            <rect x="832" y="135" width="150" height="350" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.5"/>
            <rect x="928" y="220" width="54" height="180" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.5"/>
            <circle cx="888" cy="310" r="4" fill="rgba(255,255,255,0.6)"/>
            <path d="M 832 244 A 82 82 0 0 0 832 376" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="2.4"/>
            <!-- Lớp Vector đường chuyền, dẫn bóng, tạt cánh & dứt điểm -->
            <g id="cmGoalSvgGroup"></g>
          </svg>
          <div class="cm-pitch-watermark left">${esc(match.home.name)} (${esc(match.home.formation)}) →</div>
          <div class="cm-pitch-watermark right">← ${esc(match.away.name)} (${esc(match.away.formation)})</div>
          ${renderSideNodes(match.home, 'home')}
          ${renderSideNodes(match.away, 'away')}
          <div class="cm-goal-dom-overlay" id="cmGoalDomOverlay"></div>
        </div>`;
    }

    function render() {
      stopGoalAnim(false);
      state.activeMode = 'idle';
      state.activeGoalNo = null;
      state.activePenNo = null;
      const list = getFiltered();
      let active = list.find((m) => m.id === state.activeMatchId) || items.find((m) => m.id === state.activeMatchId) || list[0] || items[0];
      if (!active) return;
      state.activeMatchId = active.id;
      const tl = active.timeline || [];
      const sIdx = Math.max(0, Math.min(tl.length - 1, state.stepIdx));
      state.stepIdx = sIdx;
      const ev = tl[sIdx] || { min: "90'", scoreH: active.home.score, scoreA: active.away.score, title: active.title, note: active.summary };
      const isFinalStep = sIdx === tl.length - 1;
      const matchGoals = getMatchGoals(active.id);
      const matchPens = getMatchPens(active.id);
      const linkedGoal = matchGoals.find((g) => g.tlMin === ev.min || g.min === ev.min);
      const isPenEv = /^pen$/i.test(String(ev.min || '').trim()) && matchPens.length > 0;

      root.innerHTML = `
        <div class="hc-toolbar cm-toolbar">
          <div class="cm-toolbar-top">
            <div class="search-box cm-search-box">
              <input type="text" id="cmClassicSearch" value="${esc(state.q)}" placeholder="Tìm Đêm Istanbul, Maracanazo, Bern 1954, Thường Châu..." autocomplete="off" />
            </div>
            <span class="cm-toolbar-count">Hiển thị <strong>${list.length}</strong> / ${items.length} trận</span>
          </div>
          <div class="chip-row cm-toolbar-chips">
            ${[
              ['ALL', `Tất cả (${items.length})`],
              ['worldcup', 'FIFA World Cup'],
              ['euro', 'UEFA EURO'],
              ['copa', 'Copa América'],
              ['ucl', 'Cúp C1 / UCL'],
              ['vietnam', 'Hùng Ca Việt Nam'],
              ['tactics', 'Chiến Thuật & Kinh Điển CLB']
            ].map(([id, lbl]) => `<button type="button" class="chip sm ${state.cat === id ? 'active' : ''}" data-cm-cat="${id}">${esc(lbl)}</button>`).join('')}
          </div>
        </div>

        <div class="cm-selector-strip">
          ${list.map((m) => {
            const epLabel = (String(m.title || '').split('—')[1] || '').trim();
            const hasPen = m.home.pen !== null && m.away.pen !== null;
            const homeWin = m.home.score > m.away.score || (m.home.score === m.away.score && hasPen && m.home.pen > m.away.pen);
            const awayWin = m.away.score > m.home.score || (m.home.score === m.away.score && hasPen && m.away.pen > m.home.pen);
            return `
            <button type="button" class="cm-sel-card ${m.id === active.id ? 'active' : ''}" data-cm-pick="${esc(m.id)}">
              <div class="cm-sel-top">
                <span class="cm-sel-date">${esc(m.date)}</span>
                ${hasPen
                  ? `<span class="cm-sel-pen-pill">Pen ${m.home.pen}–${m.away.pen}</span>`
                  : `<span class="cm-sel-yr">${esc(m.year)}</span>`}
              </div>
              <div class="cm-sel-matchup">
                <div class="cm-sel-trow ${homeWin ? 'is-win' : ''}">
                  ${cmTeamBadge(m.home, 'cm-sel-flag', m.competition)}
                  <span class="cm-sel-tname">${esc(m.home.name)}</span>
                  <strong class="cm-sel-tscore">${m.home.score}</strong>
                </div>
                <div class="cm-sel-trow ${awayWin ? 'is-win' : ''}">
                  ${cmTeamBadge(m.away, 'cm-sel-flag', m.competition)}
                  <span class="cm-sel-tname">${esc(m.away.name)}</span>
                  <strong class="cm-sel-tscore">${m.away.score}</strong>
                </div>
              </div>
              <div class="cm-sel-foot">
                ${epLabel ? `<div class="cm-sel-ep">${esc(epLabel)}</div>` : ''}
                <small class="cm-sel-comp">${esc(m.competition)}</small>
              </div>
            </button>`;
          }).join('')}
        </div>

        <div class="cm-arena-shell">
          <div class="cm-scoreboard-box">
            <div class="cm-sb-side home">
              ${cmTeamBadge(active.home, 'cm-sb-flag', active.competition)}
              <div>
                <strong>${esc(active.home.name)}</strong>
                <small>HLV: ${esc(active.home.coach)} · Sơ đồ ${esc(active.home.formation)}</small>
              </div>
            </div>
            <div class="cm-sb-center">
              <span class="cm-sb-comp">${esc(active.competition)} · ${esc(active.date)}</span>
              <div class="cm-sb-digits">
                <span>${ev.scoreH}</span><em>–</em><span>${ev.scoreA}</span>
              </div>
              <span class="cm-sb-clock">Mốc thời gian: <strong>${esc(ev.min)}</strong>${isFinalStep && active.home.pen !== null ? ` · Luân lưu: <strong>${active.home.pen}–${active.away.pen}</strong>` : ''}</span>
            </div>
            <div class="cm-sb-side away">
              <div>
                <strong>${esc(active.away.name)}</strong>
                <small>HLV: ${esc(active.away.coach)} · Sơ đồ ${esc(active.away.formation)}</small>
              </div>
              ${cmTeamBadge(active.away, 'cm-sb-flag', active.competition)}
            </div>
          </div>

          <div class="cm-scrubber-bar">
            <div class="cm-scrubber-controls">
              <button type="button" class="btn-ghost btn-xs" id="cmPrevStepBtn" ${sIdx <= 0 ? 'disabled' : ''}>← Mốc trước</button>
              <button type="button" class="btn-gold btn-xs" id="cmAutoPlayBtn">${state.playing ? 'Tạm dừng tua' : 'Tự chạy diễn biến theo phút'}</button>
              <button type="button" class="btn-ghost btn-xs" id="cmNextStepBtn" ${sIdx >= tl.length - 1 ? 'disabled' : ''}>Mốc tiếp →</button>
            </div>
            <div class="cm-timeline-nodes">
              ${tl.map((step, i) => `
                <button type="button" class="cm-tl-step ${i === sIdx ? 'active' : ''} ${i < sIdx ? 'passed' : ''}" data-cm-step="${i}">
                  <strong>${esc(step.min)}</strong>
                  <small>${esc(step.actor)}</small>
                </button>`).join('')}
            </div>
          </div>

          <div class="cm-live-commentary">
            <div class="cm-lc-head-row">
              <div class="cm-lc-badge">Phút ${esc(ev.min)} · ${esc(ev.actor)}</div>
              ${linkedGoal ? `<button type="button" class="btn-gold btn-xs" data-cm-play-goal="${linkedGoal.no}">▶ Xem mô phỏng Bàn ${linkedGoal.no} trên sa bàn</button>` : ''}
              ${isPenEv ? `<button type="button" class="btn-gold btn-xs" data-cm-play-all-pen="1">▶ Xem mô phỏng trọn loạt Luân lưu (${matchPens.length} lượt) trên sa bàn</button>` : ''}
            </div>
            <h3>${esc(ev.title)}</h3>
            <p>${esc(ev.note)}</p>
          </div>

          ${renderGoalReplayToolbarHtml(active)}

          <div class="cm-pitch-stage ${matchPens.length ? 'has-shootout' : ''}" id="cmPitchStage">
            <div class="cm-goal-step-hud hidden" id="cmGoalStepHud" aria-live="polite"></div>
            ${renderPitchHtml(active, ev)}
            ${renderPitchDockHtml(active)}
          </div>

          <div class="cm-tactical-notes-grid">
            <div class="hc-section-card">
              <h4>${esc(active.tacticalStyle)}</h4>
              <p>${esc(active.summary)}</p>
            </div>
            ${(active.tacticalAnalysis || []).map(([head, body]) => `
              <div class="hc-section-card">
                <h4>${esc(head)}</h4>
                <p>${esc(body)}</p>
              </div>`).join('')}
          </div>

          <div class="cm-venue-footer">
            <span class="hc-pill">Địa điểm: ${esc(active.stadium)}</span>
            ${active.stadiumId ? `<button type="button" class="btn-ghost btn-xs" data-cm-open-std="${esc(active.stadiumId)}">Xem hồ sơ Thánh địa SVĐ này →</button>` : ''}
          </div>
        </div>
      `;

      // Dịch chuyển tự nhiên vị trí 22 cầu thủ theo từng mốc thời gian trên thanh diễn biến
      requestAnimationFrame(() => {
        if (state.goalAnimState === 'idle') applyTimelineTacticalShift(active, ev, sIdx);
      });

      // Sự kiện điều khiển Xem Bàn Thắng Động Trên Sa Bàn (cả trên thanh tổng lẫn thanh gắn ngay dưới sân đấu)
      root.querySelectorAll('[data-cm-play-goal]').forEach((b) => b.addEventListener('click', () => {
        const gNo = Number(b.dataset.cmPlayGoal);
        const foundGoal = matchGoals.find((g) => g.no === gNo);
        if (foundGoal) playGoalOnPitch(active, foundGoal, false);
      }));

      // Sự kiện điều khiển Xem Từng Lượt Sút Luân Lưu 11m
      root.querySelectorAll('[data-cm-play-pen]').forEach((b) => b.addEventListener('click', () => {
        const pNo = Number(b.dataset.cmPlayPen);
        const foundPen = matchPens.find((k) => k.no === pNo);
        if (foundPen) playPenaltyOnPitch(active, foundPen, false);
      }));

      const triggerPlayAllGoals = () => {
        if (state.playAllActive) {
          stopGoalAnim(false);
          syncGoalToolbarButtons();
          return;
        }
        if (!matchGoals.length) return;
        state.playAllPenActive = false;
        state.playAllActive = true;
        playGoalOnPitch(active, matchGoals[0], false, true);
      };
      root.querySelector('#cmPlayAllGoalsBtn')?.addEventListener('click', triggerPlayAllGoals);
      root.querySelector('#cmDockPlayAllGoalsBtn')?.addEventListener('click', triggerPlayAllGoals);

      root.querySelectorAll('[data-cm-play-all-pen]').forEach((btn) => btn.addEventListener('click', () => {
        if (state.playAllPenActive) {
          stopGoalAnim(false);
          syncGoalToolbarButtons();
          return;
        }
        if (!matchPens.length) return;
        state.playAllActive = false;
        state.playAllPenActive = true;
        playPenaltyOnPitch(active, matchPens[0], false, true);
      }));

      root.querySelector('#cmPauseGoalBtn')?.addEventListener('click', togglePauseGoal);
      root.querySelector('#cmDockPauseBtn')?.addEventListener('click', togglePauseGoal);

      // Chuyển nhanh Bàn / Lượt Luân Lưu trước & tiếp theo ngay dưới sân mà không cần cuộn lên
      const stepReplayDelta = (delta) => {
        const seq = [
          ...matchGoals.map((g) => ({ kind: 'goal', item: g })),
          ...matchPens.map((k) => ({ kind: 'pen', item: k }))
        ];
        if (!seq.length) return;
        let curIdx = -1;
        if (state.activeMode === 'goal' && state.activeGoalNo) {
          curIdx = seq.findIndex((x) => x.kind === 'goal' && x.item.no === state.activeGoalNo);
        } else if (state.activeMode === 'pen' && state.activePenNo) {
          curIdx = seq.findIndex((x) => x.kind === 'pen' && x.item.no === state.activePenNo);
        }
        const nextIdx = curIdx < 0
          ? (delta >= 0 ? 0 : seq.length - 1)
          : (curIdx + delta + seq.length) % seq.length;
        const target = seq[nextIdx];
        if (target.kind === 'pen') playPenaltyOnPitch(active, target.item, false);
        else playGoalOnPitch(active, target.item, false);
      };
      root.querySelector('#cmDockPrevBtn')?.addEventListener('click', () => stepReplayDelta(-1));
      root.querySelector('#cmDockNextBtn')?.addEventListener('click', () => stepReplayDelta(1));

      root.querySelector('#cmDockTopBtn')?.addEventListener('click', () => {
        const arena = root.querySelector('.cm-arena-shell');
        if (!arena) return;
        const topbarH = document.querySelector('.topbar')?.offsetHeight || 88;
        const y = Math.max(0, Math.round(window.scrollY + arena.getBoundingClientRect().top - topbarH - 10));
        window.scrollTo({ top: y, behavior: 'smooth' });
      });

      root.querySelectorAll('[data-cm-gspeed]').forEach((b) => b.addEventListener('click', () => {
        const spd = Number(b.dataset.cmGspeed);
        if (spd > 0) {
          state.goalSpeed = spd;
          syncGoalToolbarButtons();
        }
      }));

      root.querySelector('#cmResetGoalBtn')?.addEventListener('click', () => {
        stopGoalAnim(true);
        const digits = root.querySelectorAll('.cm-sb-digits span');
        if (digits.length === 2) {
          digits[0].textContent = String(ev.scoreH);
          digits[1].textContent = String(ev.scoreA);
        }
        const clockEl = root.querySelector('.cm-sb-clock');
        if (clockEl) {
          clockEl.innerHTML = `Mốc thời gian: <strong>${esc(ev.min)}</strong>${isFinalStep && active.home.pen !== null ? ` · Luân lưu: <strong>${active.home.pen}–${active.away.pen}</strong>` : ''}`;
        }
        applyTimelineTacticalShift(active, ev, sIdx);
      });

      root.querySelectorAll('[data-cm-cat]').forEach((b) => b.addEventListener('click', () => {
        stopAuto();
        stopGoalAnim(false);
        state.cat = b.dataset.cmCat;
        const nextList = getFiltered();
        if (nextList.length) { state.activeMatchId = nextList[0].id; state.stepIdx = nextList[0].timeline.length - 1; }
        render();
      }));

      const inp = root.querySelector('#cmClassicSearch');
      if (inp) {
        inp.addEventListener('input', (e) => {
          stopAuto();
          stopGoalAnim(false);
          const p = e.target.selectionStart;
          state.q = e.target.value;
          render();
          const n = root.querySelector('#cmClassicSearch');
          if (n) { n.focus(); n.setSelectionRange(p, p); }
        });
      }

      root.querySelectorAll('[data-cm-pick]').forEach((b) => b.addEventListener('click', () => {
        stopAuto();
        stopGoalAnim(false);
        const found = items.find((x) => x.id === b.dataset.cmPick);
        if (!found) return;
        state.activeMatchId = found.id;
        state.stepIdx = found.timeline.length - 1;
        render();
        requestAnimationFrame(() => {
          const arena = root.querySelector('.cm-arena-shell');
          if (!arena) return;
          const topbarEl = document.querySelector('.topbar');
          const topbarH = topbarEl ? topbarEl.offsetHeight : 88;
          const targetScrollY = Math.max(0, Math.round(window.scrollY + arena.getBoundingClientRect().top - topbarH - 10));
          window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
        });
      }));

      root.querySelectorAll('[data-cm-step]').forEach((b) => b.addEventListener('click', () => {
        stopAuto();
        stopGoalAnim(false);
        state.stepIdx = Number(b.dataset.cmStep);
        render();
      }));

      root.querySelector('#cmPrevStepBtn')?.addEventListener('click', () => {
        stopAuto();
        stopGoalAnim(false);
        state.stepIdx = Math.max(0, state.stepIdx - 1);
        render();
      });

      root.querySelector('#cmNextStepBtn')?.addEventListener('click', () => {
        stopAuto();
        stopGoalAnim(false);
        state.stepIdx = Math.min(tl.length - 1, state.stepIdx + 1);
        render();
      });

      root.querySelector('#cmAutoPlayBtn')?.addEventListener('click', () => {
        stopGoalAnim(false);
        if (state.playing) {
          stopAuto();
          render();
        } else {
          state.playing = true;
          if (state.stepIdx >= tl.length - 1) state.stepIdx = 0;
          render();
          playTimer = setInterval(() => {
            const curMatch = items.find((x) => x.id === state.activeMatchId);
            const maxLen = curMatch?.timeline?.length || 1;
            if (state.stepIdx < maxLen - 1) {
              state.stepIdx++;
              render();
            } else {
              stopAuto();
              render();
            }
          }, 2600);
        }
      });

      root.querySelector('[data-cm-open-std]')?.addEventListener('click', (e) => {
        window.__openStadiumDetailById?.(e.currentTarget.dataset.cmOpenStd);
      });
    }

    window.__applyClassicMatchesUrl = (sp) => {
      stopGoalAnim(false);
      const id = sp.get('id');
      if (id && items.some((x) => x.id === id)) {
        state.activeMatchId = id;
        state.stepIdx = (items.find((x) => x.id === id)?.timeline?.length || 1) - 1;
      }
      render();
      const goalParam = Number(sp.get('goal'));
      if (goalParam > 0) {
        const curMatch = items.find((x) => x.id === state.activeMatchId);
        const foundGoal = curMatch ? getMatchGoals(curMatch.id).find((g) => g.no === goalParam) : null;
        if (curMatch && foundGoal) setTimeout(() => playGoalOnPitch(curMatch, foundGoal, false), 80);
      }
    };
    render();
  }

  // ==========================================================================
  // 4. NGÀY NÀY NĂM XƯA — LỊCH 366 NGÀY BÓNG ĐÁ (?view=on-this-day)
  // ==========================================================================
  function initOnThisDay() {
    const root = document.getElementById('onThisDayApp');
    const dbOtd = window.ON_THIS_DAY_DATA || {};
    const dayKeys = Object.keys(dbOtd);
    if (!root || !dayKeys.length) return;

    const now = new Date();
    const todayMM = String(now.getMonth() + 1).padStart(2, '0');
    const todayDD = String(now.getDate()).padStart(2, '0');
    const todayMD = dbOtd[`${todayMM}-${todayDD}`] ? `${todayMM}-${todayDD}` : '12-16';

    const DAYS_PER_MONTH = [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const CAT_LABELS = {
      finals: 'Chung kết & Danh hiệu',
      vietnam: 'Bóng đá Việt Nam',
      matches: 'Trận cầu & Kỷ lục',
      clubs: 'Thành lập CLB & Thánh địa',
      birthdays: 'Sinh nhật Huyền thoại & HLV'
    };

    const state = {
      md: todayMD,
      cat: 'ALL',
      q: '',
      activeIdx: -1
    };
    let currentDisplayEvents = [];

    const otdModal = document.createElement('div');
    otdModal.className = 'modal-backdrop hidden';
    otdModal.id = 'otdDetailModal';
    otdModal.innerHTML = `<div class="modal-panel lg-modal hc-modal"><div id="otdDetailModalBody"></div></div>`;
    document.body.appendChild(otdModal);
    const otdModalBody = otdModal.querySelector('#otdDetailModalBody');

    function closeOtdModal() {
      state.activeIdx = -1;
      otdModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
    otdModal.addEventListener('click', (e) => { if (e.target === otdModal) closeOtdModal(); });
    document.addEventListener('keydown', (e) => {
      if (otdModal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeOtdModal();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepOtdDetail(e.key === 'ArrowRight' ? 1 : -1);
      }
    });

    function getCountryNameByCode(code) {
      if (!code) return '';
      const up = String(code).toUpperCase();
      const cList = window.COUNTRIES_DATA || [];
      const hit = cList.find((c) => String(c.fifaCode || c.federationCode || '').toUpperCase() === up);
      if (hit) return hit.name;
      const fMen = window.FIFA_RANKINGS_DATA?.men || [];
      const fHit = fMen.find((x) => String(x.code || '').toUpperCase() === up);
      return fHit ? (fHit.nameVi || fHit.name || up) : up;
    }

    function analyzeOtdEvent(ev) {
      const [emm, edd] = (ev._md || state.md).split('-');
      const fullDateStr = ev.year ? `${edd}/${emm}/${ev.year}` : `${edd}/${emm}`;
      const yearsAgo = ev.year ? Math.max(0, 2026 - Number(ev.year)) : null;
      const nationName = getCountryNameByCode(ev.countryCode);
      const specs = [
        ['Thời điểm lịch sử', fullDateStr],
        ['Chuyên mục di sản', CAT_LABELS[ev.category] || 'Cột mốc lịch sử']
      ];
      if (yearsAgo !== null) specs.push(['Dấu mốc thời gian', yearsAgo === 0 ? 'Năm hiện tại (2026)' : `Cách đây ${yearsAgo} năm`]);
      if (nationName) specs.push(['Quốc gia gắn liền', nationName]);

      const compMatch = ev.desc.match(/thuộc khuôn khổ\s+(.+?)\s+diễn ra ngày/i);
      const hostMatch = ev.desc.match(/tại\s+([^,.]+(?:,\s*[^,.]+)?),\s*kết thúc với tỉ số\s+(.+?)\.?$/i);
      const stadiumMatch = ev.desc.match(/sân nhà\s+([^.]+)/i);
      const honorsMatch = ev.desc.match(/Danh hiệu tiêu biểu:\s*([^.]+)/i);

      if (compMatch && !ev.matchDetail) specs.push(['Giải đấu', compMatch[1].trim()]);
      if (hostMatch && !ev.matchDetail) {
        specs.push(['Địa điểm tổ chức', hostMatch[1].trim()]);
        specs.push(['Kết quả chung cuộc', hostMatch[2].trim()]);
      }
      if (stadiumMatch) specs.push(['Sân vận động sân nhà', stadiumMatch[1].trim()]);
      if (honorsMatch) specs.push(['Danh hiệu tiêu biểu', honorsMatch[1].trim()]);

      const actions = [];
      const titleNorm = norm(ev.title);

      if (ev.category === 'birthdays') {
        const personRaw = ev.title.replace(/^Ngày sinh\s+/i, '').replace(/\s*\([^)]*\)\s*$/, '').trim();
        const pNorm = norm(personRaw);
        const mgr = (window.MANAGERS_DATA || []).find((m) => norm(m.name) === pNorm || norm(m.fullName || '').includes(pNorm));
        const leg = (window.LEGENDS_DATA || []).find((l) => norm(l.name) === pNorm || norm(l.fullName || '').includes(pNorm));
        if (mgr) {
          actions.push({ label: `Xem hồ sơ HLV ${mgr.name} →`, run: () => window.__kitRouter?.go('managers', { id: mgr.id }) });
        } else if (leg) {
          actions.push({ label: `Xem hồ sơ Huyền thoại ${leg.name} →`, run: () => window.__kitRouter?.go('legends', { player: leg.id }) });
        } else if (/hlv/i.test(ev.desc)) {
          actions.push({ label: 'Khám phá Ngôi đền HLV Vĩ Đại →', run: () => window.__kitRouter?.go('managers', {}) });
        } else {
          actions.push({ label: 'Khám phá Ngôi đền Huyền Thoại →', run: () => window.__kitRouter?.go('legends', {}) });
        }
      }

      const classicHit = (window.CLASSIC_MATCHES_DATA || []).find((cm) => {
        if (!ev.year || !String(cm.date || '').includes(String(ev.year))) return false;
        const [dPart, mPart] = String(cm.date || '').split('/');
        return dPart === edd && mPart === emm;
      });
      if (classicHit) {
        actions.push({
          label: `Mở Sa bàn chiến thuật trận ${classicHit.home.name} vs ${classicHit.away.name} →`,
          run: () => window.__kitRouter?.go('classic-matches', { id: classicHit.id })
        });
      }

      if (stadiumMatch && typeof window.__findIconicStadium === 'function') {
        const stHit = window.__findIconicStadium(stadiumMatch[1]);
        if (stHit) {
          actions.push({
            label: `Xem hồ sơ Thánh địa ${stHit.name} →`,
            run: () => window.__openStadiumDetailById?.(stHit.id)
          });
        }
      }

      if (ev.category === 'clubs') {
        actions.push({ label: 'Tra cứu trên Bản đồ CLB Thế giới →', run: () => window.__kitRouter?.go('club-map', { map: 'clubs' }) });
      } else if (ev.category === 'finals' || /world cup|euro|copa america|asian cup|champions league/i.test(titleNorm)) {
        actions.push({ label: 'Xem Lịch Sử Vô Địch các giải đấu →', run: () => window.__kitRouter?.go('champions', {}) });
      }

      if (ev.countryCode) {
        const cHit = (window.COUNTRIES_DATA || []).find((c) => String(c.fifaCode || '').toUpperCase() === String(ev.countryCode).toUpperCase());
        if (cHit) {
          actions.push({
            label: `Bộ sưu tập Áo đấu ĐT ${cHit.name} →`,
            run: () => window.__kitRouter?.go('gallery', { country: cHit.id })
          });
        }
      }

      const yr = Number(ev.year) || 2000;
      const eraNote = yr < 1950
        ? 'Cột mốc thuộc kỷ nguyên sơ khai đặt nền móng cho cấu trúc các câu lạc bộ, thánh địa sân cỏ và các giải vô địch quốc tế đầu tiên của bóng đá thế giới.'
        : yr < 1990
        ? 'Sự kiện diễn ra trong giai đoạn vàng son định hình bản sắc chiến thuật cổ điển và những cuộc đối đầu kinh điển thế kỷ 20.'
        : yr < 2015
        ? 'Dấu ấn thuộc kỷ nguyên hiện đại hóa toàn cầu của bóng đá đỉnh cao, khi các giải đấu châu lục và cấp CLB bùng nổ quy mô truyền hình khắp hành tinh.'
        : 'Cột mốc thuộc kỷ nguyên bóng đá đương đại tốc độ cao, gắn liền với thế hệ ngôi sao mới và những trang sử rực rỡ của bóng đá thế giới & Việt Nam.';

      return { edd, emm, fullDateStr, yearsAgo, nationName, specs, actions, eraNote };
    }

    function stepOtdDetail(delta) {
      if (!currentDisplayEvents.length || state.activeIdx < 0) return;
      const next = (state.activeIdx + delta + currentDisplayEvents.length) % currentDisplayEvents.length;
      openOtdDetail(next);
    }

    function parseGoalLabel(raw) {
      const s = String(raw || '').trim();
      if (!s) return null;
      const pen = /\(Pen\)|\(Phạt đền\)/i.test(s);
      const og = /\(OG\)|\(Phản lưới\)/i.test(s);
      const clean = s.replace(/\s*\((?:Pen|Phạt đền|OG|Phản lưới)\)/gi, '').trim();
      const m = clean.match(/^(.+?)\s+(\d+(?:\+\d+)?')$/);
      if (m) return { player: m[1].trim(), clock: m[2], pen, og };
      return { player: clean, clock: '', pen, og };
    }

    function guessPosGroupByIndex(idx, total, rawName) {
      if (/\(GK\)/i.test(rawName) || idx === 0) return { pos: 'GK', group: 'GK' };
      if (total >= 11) {
        if (idx <= 4) return { pos: 'DF', group: 'DF' };
        if (idx <= 7) return { pos: 'MF', group: 'MF' };
        return { pos: 'FW', group: 'FW' };
      }
      return { pos: '', group: idx < 4 ? 'DF' : idx < 7 ? 'MF' : 'FW' };
    }

    function buildLineupFromSimpleXi(xiArr, teamName, logoUrl, coachAndForm, goalObjs) {
      if (!Array.isArray(xiArr) || !xiArr.length) return null;
      const formMatch = String(coachAndForm || '').match(/\b(\d-\d(?:-\d){1,2})\b/);
      const formation = formMatch ? formMatch[1] : (xiArr.length === 11 ? '4-3-3' : '');
      const starters = xiArr.slice(0, 11).map((item, idx) => {
        const s = String(item || '').trim();
        const numM = s.match(/^(\d{1,2})\.\s*(.+)$/);
        const jersey = numM ? numM[1] : '';
        const name = (numM ? numM[2] : s).replace(/\s*\(GK\)/i, '').trim();
        const { pos, group } = guessPosGroupByIndex(idx, xiArr.length, s);
        const lastToken = name.split(/\s+/).slice(-1)[0]?.toLowerCase() || '';
        const goals = (goalObjs || []).filter((g) => !g.og && lastToken.length >= 3 && g.player.toLowerCase().includes(lastToken)).length;
        return { name, shortName: name, jersey, pos, group, goals };
      });
      return { teamName, logo: logoUrl || '', formation, projected: false, starters, subs: [] };
    }

    const OTD_CODE_ALIAS = {
      SIN: 'SGP', FRG: 'GER', GDR: 'GER', URS: 'RUS', CIS: 'RUS',
      TCH: 'CZE', YUG: 'SRB', SCG: 'SRB', ZAI: 'COD', BIR: 'MYA',
      HOL: 'NED', ROM: 'ROU'
    };
    const OTD_NATIONAL_SHIRT_CRESTS = {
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

    function otdNationCrestPath(code) {
      const raw = String(code || '').toUpperCase().trim();
      if (!raw) return '';
      const c = OTD_CODE_ALIAS[raw] || raw;
      return OTD_NATIONAL_SHIRT_CRESTS[c] || `assets/nations/crests/${c}.webp`;
    }

    function hydrateWcSquadAndStats(wcId, md, details) {
      const squads = wcId && window.WC_HISTORIC_SQUADS?.[wcId];
      if (Array.isArray(squads) && squads.length === 2) {
        details.lineups = { home: null, away: null };
        details.substitutions = { home: [], away: [] };
        for (let sIdx = 0; sIdx < 2; sIdx++) {
          const side = sIdx === 0 ? 'home' : 'away';
          const code = sIdx === 0 ? md.hc : md.ac;
          const tName = sIdx === 0 ? md.hn : md.an;
          const teamArr = squads[sIdx] || [];
          const lineup = {
            teamName: tName,
            formation: '',
            projected: false,
            starters: [],
            subs: [],
            logo: code ? otdNationCrestPath(code) : ''
          };
          details.lineups[side] = lineup;
          for (const [name, jersey, pos, starter, goals, yellow, red, outTime, inTime] of teamArr) {
            const group = pos === 'GK' ? 'GK' : /^(DF|LB|RB|CB|SW|LWB|RWB)$/.test(pos) ? 'DF' : (String(pos).endsWith('M') || pos === 'MF') ? 'MF' : 'FW';
            const p = {
              name, shortName: name, jersey, pos, group,
              goals: Number(goals) || 0,
              yellow: yellow ? 1 : 0,
              red: red ? 1 : 0,
              subIn: Boolean(inTime),
              subOut: Boolean(outTime),
              subInClock: inTime || '',
              subOutClock: outTime || ''
            };
            (starter ? lineup.starters : lineup.subs).push(p);
            if (yellow) details.events.push({ side, kind: 'yellow', clock: String(yellow), player: name });
            if (red) details.events.push({ side, kind: 'red', clock: String(red), player: name });
          }
          const allP = [...lineup.starters, ...lineup.subs];
          for (const p of lineup.subs) {
            const off = allP.filter((q) => q.subOutClock && q.subOutClock === p.subInClock);
            if (!p.subInClock || off.length !== 1) continue;
            p.subInFor = off[0].name;
            off[0].subOutFor = p.name;
            details.substitutions[side].push({ clock: p.subInClock, playerIn: p.name, playerOut: off[0].name });
          }
          details.substitutions[side].sort((a, b) => (parseInt(a.clock, 10) || 0) - (parseInt(b.clock, 10) || 0));
        }
      }

      const rec = wcId && window.ARCHIVE_STATS?.[wcId];
      if (Array.isArray(rec)) {
        const [, , homeCode, , , values = []] = rec;
        const STAT_META = [
          ['possessionPct', 'Kiểm soát bóng (%)'],
          ['totalShots', 'Tổng số cú sút'],
          ['shotsOnTarget', 'Sút trúng đích'],
          ['wonCorners', 'Phạt góc'],
          ['accuratePasses', 'Đường chuyền chính xác'],
          ['passPct', 'Tỉ lệ chuyền chuẩn (%)'],
          ['saves', 'Cứu thua (Thủ môn)'],
          ['foulsCommitted', 'Phạm lỗi'],
          ['offsides', 'Việt vị'],
          ['yellowCards', 'Thẻ vàng'],
          ['redCards', 'Thẻ đỏ']
        ];
        const built = [];
        values.forEach((pair, i) => {
          if (!Array.isArray(pair) || !pair.every(Number.isFinite) || !STAT_META[i]) return;
          if ((pair[0] + pair[1]) === 0 && i < 6) return;
          const [hv, av] = (!homeCode || homeCode === md.hc) ? pair : [pair[1], pair[0]];
          built.push({ key: STAT_META[i][0], label: STAT_META[i][1], home: String(hv), away: String(av), homeNum: hv, awayNum: av });
        });
        if (built.length) details.stats = built;
      }
    }

    function renderOtdTeamBadge(code, logo, name) {
      if (logo) {
        return `<img class="mc-sb-logo" src="${esc(logo)}" alt="${esc(name)}" loading="lazy" onerror="this.style.display='none'" />`;
      }
      if (code) {
        return `<img class="mc-sb-logo" src="${esc(otdNationCrestPath(code))}" alt="${esc(name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/nations/flags/${esc(code)}.webp'" />`;
      }
      const abbr = String(name || '').split(/\s+/).map((w) => w[0] || '').join('').slice(0, 3).toUpperCase() || 'FC';
      return `<span class="tm-logo-fallback mc-sb-logo">${esc(abbr)}</span>`;
    }

    function renderOtdMatchCenterHtml(ev, info) {
      const md = ev.matchDetail;
      if (!md || !md.hn || !md.an) return '';
      const hGoals = (md.gh || []).map(parseGoalLabel).filter(Boolean);
      const aGoals = (md.ga || []).map(parseGoalLabel).filter(Boolean);
      const hasScorers = hGoals.length > 0 || aGoals.length > 0;
      const isZeroZero = String(md.hs) === '0' && String(md.as) === '0';
      const scorersHtml = hasScorers && typeof window.renderArchiveScorers === 'function'
        ? window.renderArchiveScorers({ home: hGoals, away: aGoals })
        : (isZeroZero
          ? '<div class="mc-scorers-bar" style="justify-content:center;text-align:center;color:var(--text-muted);font-size:0.81rem;">Hòa 0–0 (Không có bàn thắng trong thời gian thi đấu chính thức)</div>'
          : '');

      const stdHit = md.venue && typeof window.__findIconicStadium === 'function' ? window.__findIconicStadium(md.venue) : null;
      const hCountryName = md.hc ? getCountryNameByCode(md.hc) : '';
      const aCountryName = md.ac ? getCountryNameByCode(md.ac) : '';

      return `
        <div class="mc-header otd-mc-header" style="margin-top:14px;">
          <div class="mc-league-top" id="otdMcTopMeta">
            ${md.comp ? `<span>🏆 ${esc(md.comp)}${md.stage ? ' · ' + esc(md.stage) : ''}</span>` : ''}
            <span>📅 ${esc(info.fullDateStr)}</span>
            ${md.venue ? (stdHit
              ? `<button type="button" class="tm-follow-btn in-modal" data-otd-std="${esc(stdHit.id)}" title="Xem hồ sơ Bách khoa Thánh địa ${esc(stdHit.name)}">${esc(md.venue)} ↗</button>`
              : `<span id="otdMcVenueSpan">🏟 ${esc(md.venue)}</span>`) : '<span id="otdMcVenueSpan" hidden></span>'}
            ${md.att ? `<span id="otdMcAttSpan">👥 ${Number(md.att).toLocaleString('vi-VN')} khán giả</span>` : '<span id="otdMcAttSpan" hidden></span>'}
            ${md.ref ? `<span>⚖ TT: ${esc(md.ref)}</span>` : ''}
          </div>

          <div class="mc-scoreboard">
            <div class="mc-sb-team">
              ${renderOtdTeamBadge(md.hc, md.hLogo, md.hn)}
              <strong>${esc(md.hn)}</strong>
              ${md.coachH ? `<span class="tm-dom-rank-pill detail">HLV: ${esc(md.coachH.replace(/\s*\([^)]*\)$/, ''))}</span>` : ''}
              ${md.hc ? `<span class="tm-country-tag">${flagImg(md.hc)} ${esc(hCountryName)}</span>` : ''}
            </div>

            <div class="mc-sb-center">
              <div class="mc-big-score"><span>${esc(md.hs)}</span><em>–</em><span>${esc(md.as)}</span></div>
              <span class="mc-status-badge finished">${esc(md.note || 'FT')}</span>
            </div>

            <div class="mc-sb-team">
              ${renderOtdTeamBadge(md.ac, md.aLogo, md.an)}
              <strong>${esc(md.an)}</strong>
              ${md.coachA ? `<span class="tm-dom-rank-pill detail">HLV: ${esc(md.coachA.replace(/\s*\([^)]*\)$/, ''))}</span>` : ''}
              ${md.ac ? `<span class="tm-country-tag">${flagImg(md.ac)} ${esc(aCountryName)}</span>` : ''}
            </div>
          </div>

          <div id="otdMcScorersWrap">${scorersHtml}</div>
        </div>
        <div id="otdMcDynamicSections"></div>
      `;
    }

    async function mountOtdMatchCenterSections(ev, info) {
      const md = ev.matchDetail;
      const target = otdModalBody.querySelector('#otdMcDynamicSections');
      if (!md || !target || typeof window.renderArchiveSections !== 'function') return;

      const hGoals = (md.gh || []).map(parseGoalLabel).filter(Boolean);
      const aGoals = (md.ga || []).map(parseGoalLabel).filter(Boolean);
      const baseEvents = [
        ...hGoals.filter((g) => g.clock || g.player).map((g) => ({ side: 'home', kind: 'goal', clock: g.clock || '•', player: g.player, pen: g.pen, og: g.og })),
        ...aGoals.filter((g) => g.clock || g.player).map((g) => ({ side: 'away', kind: 'goal', clock: g.clock || '•', player: g.player, pen: g.pen, og: g.og }))
      ];

      const details = {
        home: { name: md.hn },
        away: { name: md.an },
        events: [...baseEvents],
        stats: Array.isArray(md.stats) ? md.stats.map(([lbl, hv, av]) => ({
          key: lbl,
          label: lbl,
          home: String(hv),
          away: String(av),
          homeNum: parseFloat(String(hv).replace(/[^0-9.]/g, '')) || 0,
          awayNum: parseFloat(String(av).replace(/[^0-9.]/g, '')) || 0
        })) : [],
        lineups: {
          home: buildLineupFromSimpleXi(md.xiH, md.hn, md.hLogo || (md.hc ? otdNationCrestPath(md.hc) : ''), md.coachH, hGoals),
          away: buildLineupFromSimpleXi(md.xiA, md.an, md.aLogo || (md.ac ? otdNationCrestPath(md.ac) : ''), md.coachA, aGoals)
        },
        substitutions: { home: [], away: [] }
      };

      if (md.wcMatchId) {
        hydrateWcSquadAndStats(md.wcMatchId, md, details);
      }

      const sortEvents = (arr) => arr.sort((a, b) => (parseInt(a.clock, 10) || 999) - (parseInt(b.clock, 10) || 999));
      sortEvents(details.events);

      const paint = () => {
        if (!target.isConnected) return;
        target.innerHTML = window.renderArchiveSections(details);
      };
      paint();

      // Live ESPN Boxscore hydration (for all Club Finals, ESPN-linked matches, & post-1994 International matches)
      if (!location.protocol.startsWith('http')) return;
      const dateIso = `${ev.year}-${info.emm}-${info.edd}`;
      let apiUrl = '';
      if (Array.isArray(md.espn) && md.espn[0] && md.espn[1]) {
        apiUrl = `/api/match-detail?league=${encodeURIComponent(md.espn[0])}&eventId=${encodeURIComponent(md.espn[1])}`;
      } else if (Number(ev.year) >= 1994 && md.hc && md.ac && md.comp) {
        const q = new URLSearchParams({ date: dateIso, h: md.hc, a: md.ac, hs: String(md.hs), as: String(md.as), tour: md.comp });
        apiUrl = `/api/international-match?${q}`;
      }
      if (!apiUrl) return;

      try {
        const res = await fetch(apiUrl, { signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined });
        if (!res.ok || !target.isConnected) return;
        const json = await res.json();
        const data = json?.data;
        if (!data || data.state !== 'post' || !target.isConnected) return;

        let swap = false;
        if (json.names && md.hc && json.names[md.hc]) {
          swap = data.away?.name === json.names[md.hc];
        } else if (String(data.home?.score) !== String(md.hs) && String(data.away?.score) === String(md.hs)) {
          swap = true;
        } else if (norm(data.away?.name || '').includes(norm(md.hn)) && !norm(data.home?.name || '').includes(norm(md.hn))) {
          swap = true;
        }
        const left = swap ? 'away' : 'home';
        const right = swap ? 'home' : 'away';
        const mapSide = (s) => (swap ? (s === 'home' ? 'away' : 'home') : s);

        const apiEvents = (data.events || []).map((e) => ({ ...e, side: mapSide(e.side) }));
        const apiGoals = apiEvents.filter((e) => e.kind === 'goal');
        const apiCards = apiEvents.filter((e) => e.kind !== 'goal');
        const oldGoals = details.events.filter((e) => e.kind === 'goal');
        const oldCards = details.events.filter((e) => e.kind !== 'goal');
        const chosenGoals = apiGoals.length >= oldGoals.length ? apiGoals : oldGoals;
        const chosenCards = apiCards.length >= oldCards.length ? apiCards : oldCards;
        details.events = sortEvents([...chosenGoals, ...chosenCards]);

        if (apiGoals.length && typeof window.renderArchiveScorers === 'function') {
          const scorersWrap = otdModalBody.querySelector('#otdMcScorersWrap');
          if (scorersWrap && (!hGoals.length && !aGoals.length || apiGoals.some((g) => g.assist))) {
            scorersWrap.innerHTML = window.renderArchiveScorers({
              home: apiGoals.filter((g) => g.side === 'home'),
              away: apiGoals.filter((g) => g.side === 'away')
            });
          }
        }

        if (data.venue) {
          const vSpan = otdModalBody.querySelector('#otdMcVenueSpan');
          if (vSpan && vSpan.hidden) {
            vSpan.textContent = `🏟 ${data.venue}`;
            vSpan.hidden = false;
          }
        }
        if (Number(data.attendance) > 0) {
          const aSpan = otdModalBody.querySelector('#otdMcAttSpan');
          if (aSpan && aSpan.hidden) {
            aSpan.textContent = `👥 ${Number(data.attendance).toLocaleString('vi-VN')} khán giả`;
            aSpan.hidden = false;
          }
        }

        const pickLu = (k, fallbackLu, teamLabel, logoFallback) => {
          const lu = data.lineups?.[k];
          if (!lu || lu.projected || !lu.starters?.length) return fallbackLu;
          return { ...lu, teamName: teamLabel, logo: lu.logo || logoFallback || '' };
        };
        details.lineups = {
          home: pickLu(left, details.lineups.home, md.hn, md.hLogo || (md.hc ? otdNationCrestPath(md.hc) : '')),
          away: pickLu(right, details.lineups.away, md.an, md.aLogo || (md.ac ? otdNationCrestPath(md.ac) : ''))
        };
        if (data.substitutions?.[left]?.length || data.substitutions?.[right]?.length) {
          details.substitutions = {
            home: data.substitutions?.[left] || details.substitutions.home || [],
            away: data.substitutions?.[right] || details.substitutions.away || []
          };
        }

        const validStats = (data.stats || []).filter((s) => !s.incomplete && Number.isFinite(s.homeNum) && Number.isFinite(s.awayNum) && (s.homeNum + s.awayNum > 0 || !['possessionPct', 'passPct', 'accuratePasses'].includes(s.key)));
        if (validStats.length) {
          details.stats = validStats.map((s) => (swap ? { ...s, home: s.away, away: s.home, homeNum: s.awayNum, awayNum: s.homeNum } : s));
        }

        paint();
      } catch (_) {}
    }

    function openOtdDetail(idx) {
      const ev = currentDisplayEvents[idx];
      if (!ev) return;
      state.activeIdx = idx;
      const info = analyzeOtdEvent(ev);

      otdModal.scrollTop = 0;
      const panel = otdModal.querySelector('.modal-panel');
      if (panel) panel.scrollTop = 0;

      otdModalBody.innerHTML = `
        <div class="otd-modal-wrap">
          <div class="otd-md-head">
            <div class="otd-md-datebox">
              <strong>${ev.year || '—'}</strong>
              <span>Ngày ${info.edd}/${info.emm}</span>
            </div>
            ${ev.clubLogo
              ? `<img class="otd-md-clublogo" src="${esc(ev.clubLogo)}" alt="${esc(ev.clubName || '')}" loading="lazy" onerror="this.style.display='none'" />`
              : (!ev.matchDetail && ev.countryCode
                ? `<img class="otd-md-clublogo" src="${esc(otdNationCrestPath(ev.countryCode))}" alt="${esc(info.nationName || '')}" loading="lazy" onerror="this.onerror=null;this.src='assets/nations/flags/${esc(ev.countryCode)}.webp'" />`
                : '')}
            <div class="otd-md-titles">
              <div class="otd-ev-meta">
                <span class="hc-pill is-gold">${esc(CAT_LABELS[ev.category] || 'Cột mốc lịch sử')}</span>
                ${ev.countryCode ? `<span class="hc-pill">${flagImg(ev.countryCode)} ${esc(info.nationName)}</span>` : ''}
                ${info.yearsAgo !== null ? `<span class="hc-pill">${info.yearsAgo === 0 ? 'Sự kiện năm 2026' : `Kỷ niệm ${info.yearsAgo} năm`}</span>` : ''}
              </div>
              <h2>${esc(ev.title)}</h2>
            </div>
          </div>

          ${ev.matchDetail ? renderOtdMatchCenterHtml(ev, info) : ''}

          ${!ev.matchDetail ? `
            <div class="hr-dm-specs" style="margin-top:16px;">
              ${info.specs.map(([k, v]) => `
                <div class="hr-dm-spec-box">
                  <small>${esc(k)}</small>
                  <strong>${esc(v)}</strong>
                </div>`).join('')}
            </div>` : ''}

          <div class="hc-section-card" style="margin-top:14px;">
            <h4>Hồ sơ &amp; Diễn biến cột mốc lịch sử</h4>
            <p>${esc(ev.desc)}</p>
          </div>

          ${!ev.matchDetail ? `
            <div class="hc-section-card" style="margin-top:12px;">
              <h4>Bối cảnh biên niên sử bóng đá</h4>
              <p>${esc(info.eraNote)}</p>
            </div>` : ''}

          ${info.actions.length ? `
            <div class="otd-md-actions">
              ${info.actions.map((act, aIdx) => `<button type="button" class="${aIdx === 0 ? 'btn-gold' : 'btn-ghost'} btn-sm" data-otd-act="${aIdx}">${esc(act.label)}</button>`).join('')}
            </div>` : ''}
        </div>
      `;

      otdModalBody.querySelector('[data-otd-std]')?.addEventListener('click', (e) => {
        const sid = e.currentTarget.dataset.otdStd;
        closeOtdModal();
        window.__openStadiumDetailById?.(sid);
      });

      if (ev.matchDetail) {
        mountOtdMatchCenterSections(ev, info);
      }

      otdModalBody.querySelectorAll('[data-otd-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = info.actions[Number(btn.dataset.otdAct)];
          if (!act) return;
          closeOtdModal();
          act.run();
        });
      });

      if (typeof window.updatePlayerNav === 'function') {
        window.updatePlayerNav(
          otdModal,
          currentDisplayEvents.map((x) => `${x.year ? x.year + ' · ' : ''}${x.title}`),
          idx,
          (d) => stepOtdDetail(d),
          'Cột mốc'
        );
      }

      otdModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function shiftDay(md, delta) {
      const idx = dayKeys.indexOf(md);
      if (idx < 0) return todayMD;
      return dayKeys[(idx + delta + dayKeys.length) % dayKeys.length];
    }

    function fmtMdVi(md) {
      const [m, d] = md.split('-');
      return `Ngày ${Number(d)} tháng ${Number(m)}`;
    }

    function render() {
      const [curMM, curDD] = state.md.split('-');
      const mNum = Number(curMM);
      const maxD = DAYS_PER_MONTH[mNum] || 31;
      const q = norm(state.q);

      let displayEvents = [];
      let isGlobalSearch = false;
      if (q.length >= 2) {
        isGlobalSearch = true;
        for (const [md, arr] of Object.entries(dbOtd)) {
          for (const ev of arr) {
            if (state.cat !== 'ALL' && ev.category !== state.cat) continue;
            if (norm(`${ev.title} ${ev.desc} ${ev.year}`).includes(q)) {
              displayEvents.push({ ...ev, _md: md });
              if (displayEvents.length >= 60) break;
            }
          }
          if (displayEvents.length >= 60) break;
        }
      } else {
        const dayArr = dbOtd[state.md] || [];
        displayEvents = dayArr
          .filter((ev) => state.cat === 'ALL' || ev.category === state.cat)
          .map((ev) => ({ ...ev, _md: state.md }));
      }

      currentDisplayEvents = displayEvents;

      root.innerHTML = `
        <div class="otd-cal-shell">
          <div class="otd-cal-top">
            <div class="otd-months-row">
              ${Array.from({ length: 12 }, (_, idx) => {
                const mm = String(idx + 1).padStart(2, '0');
                return `<button type="button" class="chip sm ${mm === curMM && !isGlobalSearch ? 'active' : ''}" data-otd-month="${mm}">Tháng ${idx + 1}</button>`;
              }).join('')}
            </div>
            <div class="otd-nav-actions">
              <button type="button" class="btn-ghost btn-xs" id="otdPrevDayBtn">← Ngày trước</button>
              <button type="button" class="btn-gold btn-xs" id="otdTodayBtn">Hôm nay (${todayDD}/${todayMM})</button>
              <button type="button" class="btn-ghost btn-xs" id="otdNextDayBtn">Ngày tiếp →</button>
            </div>
          </div>

          <div class="otd-days-grid">
            ${Array.from({ length: maxD }, (_, idx) => {
              const dd = String(idx + 1).padStart(2, '0');
              const key = `${curMM}-${dd}`;
              const cnt = (dbOtd[key] || []).length;
              const isToday = key === todayMD;
              const isSel = key === state.md && !isGlobalSearch;
              return `
                <button type="button" class="otd-day-cell ${isSel ? 'active' : ''} ${isToday ? 'is-today' : ''}" data-otd-md="${key}" title="Ngày ${Number(dd)}/${mNum}: ${cnt} sự kiện lịch sử">
                  <strong>${Number(dd)}</strong>
                  <small>${cnt} mốc</small>
                </button>`;
            }).join('')}
          </div>

          <div class="hc-toolbar" style="margin-top:14px;">
            <div class="chip-row">
              ${[
                ['ALL', 'Tất cả sự kiện'],
                ['finals', 'Chung kết & Danh hiệu'],
                ['vietnam', 'Bóng đá Việt Nam'],
                ['matches', 'Trận cầu & Kỷ lục'],
                ['clubs', 'Thành lập CLB & SVĐ'],
                ['birthdays', 'Sinh nhật Huyền thoại & HLV']
              ].map(([id, lbl]) => `<button type="button" class="chip sm ${state.cat === id ? 'active' : ''}" data-otd-cat="${id}">${esc(lbl)}</button>`).join('')}
            </div>
            <div class="search-box" style="max-width:310px;">
              <input type="text" id="otdFullSearch" value="${esc(state.q)}" placeholder="Tìm xuyên suốt 366 ngày (vd: Việt Nam, Pelé, 2022)..." autocomplete="off" />
            </div>
          </div>
        </div>

        <div class="otd-results-head">
          <h3>${isGlobalSearch ? `Kết quả tra cứu "${esc(state.q)}" trên toàn lịch 366 ngày (${displayEvents.length} cột mốc)` : `Biên Niên Sử ${fmtMdVi(state.md)} (${displayEvents.length} cột mốc lịch sử có thật)`}</h3>
        </div>

        <div class="otd-timeline-list">
          ${displayEvents.length ? displayEvents.map((ev, i) => {
            const [emm, edd] = (ev._md || state.md).split('-');
            const md = ev.matchDetail;
            const hasScorers = md && ((md.gh && md.gh.length) || (md.ga && md.ga.length));
            const scorerPreview = hasScorers
              ? [...(md.gh || []).slice(0, 2), ...(md.ga || []).slice(0, 2)].join(', ') + (((md.gh?.length || 0) + (md.ga?.length || 0)) > 4 ? '…' : '')
              : '';
            const miniTeamIcon = (code, logo, tName) => {
              const resolvedClub = logo ||
                (md && (md.hLogo || md.aLogo) && ((window.CLUB_CHAMPION_LOGOS && window.CLUB_CHAMPION_LOGOS[tName]) || (window.CLUB_LOGOS_MAP && window.CLUB_LOGOS_MAP[tName]))) || '';
              if (resolvedClub) return `<img class="otd-cm-crest" src="${esc(resolvedClub)}" alt="" loading="lazy" onerror="this.style.display='none'" />`;
              if (code) return `<img class="otd-cm-crest" src="${esc(otdNationCrestPath(code))}" alt="" loading="lazy" onerror="this.onerror=null;this.src='assets/nations/flags/${esc(code)}.webp'" />`;
              return '';
            };
            const metaClubLogo = ev.clubLogo || (md && (Number(md.hs) >= Number(md.as) ? (md.hLogo || md.aLogo) : (md.aLogo || md.hLogo))) || '';
            const aggTagMatch = md && md.comp ? String(md.comp).match(/\((Chung cuộc[^)]+)\)/i) : null;
            const aggPillHtml = aggTagMatch && !/chung cuộc/i.test(md.note || '')
              ? `<span class="otd-cm-agg">${esc(aggTagMatch[1])}</span>`
              : '';
            return `
              <article class="otd-ev-card is-clickable cat-${esc(ev.category)}" data-otd-open="${i}" tabindex="0" role="button" aria-label="Xem chi tiết cột mốc: ${esc(ev.title)}">
                <div class="otd-ev-year">
                  <strong>${ev.year || '—'}</strong>
                  <small>${edd}/${emm}</small>
                </div>
                <div class="otd-ev-body">
                  <div class="otd-ev-meta">
                    <span class="hc-pill">${esc(CAT_LABELS[ev.category] || 'Cột mốc lịch sử')}</span>
                    ${metaClubLogo
                      ? `<img class="otd-club-crest" src="${esc(metaClubLogo)}" alt="${esc(ev.clubName || '')}" title="${esc(ev.clubName || '')}" loading="lazy" onerror="this.style.display='none'" />`
                      : (ev.countryCode
                        ? `<img class="otd-club-crest" src="${esc(otdNationCrestPath(ev.countryCode))}" alt="${esc(ev.countryCode)}" loading="lazy" onerror="this.onerror=null;this.src='assets/nations/flags/${esc(ev.countryCode)}.webp'" />`
                        : '')}
                    ${ev.countryCode ? flagImg(ev.countryCode) : ''}
                    ${ev.year ? `<span class="muted">Cách đây ${Math.max(0, 2026 - Number(ev.year))} năm</span>` : ''}
                    <span class="otd-ev-more">${md ? 'Chi tiết trận đấu →' : 'Xem chi tiết →'}</span>
                  </div>
                  <h4>${esc(ev.title)}</h4>
                  <p>${esc(ev.desc)}</p>
                  ${md ? `
                    <div class="otd-card-matchbar">
                      <span class="otd-cm-score">${miniTeamIcon(md.hc, md.hLogo, md.hn)} <b>${esc(md.hn)}</b> <strong>${esc(md.hs)}–${esc(md.as)}</strong>${md.note ? ` <em>(${esc(md.note)})</em>` : ''} <b>${esc(md.an)}</b> ${miniTeamIcon(md.ac, md.aLogo, md.an)}</span>
                      ${aggPillHtml}
                      ${md.comp ? `<span class="otd-cm-comp">${esc(String(md.comp).replace(/\s*\(Chung cuộc[^)]+\)/i, ''))}</span>` : ''}
                      ${md.venue ? `<span class="otd-cm-venue">🏟 ${esc(md.venue)}</span>` : ''}
                      ${scorerPreview ? `<span class="otd-cm-goals">⚽ ${esc(scorerPreview)}</span>` : ''}
                    </div>
                  ` : ''}
                </div>
              </article>`;
          }).join('') : '<div class="empty-state"><p class="muted">Không có sự kiện thuộc bộ lọc này trong ngày đang chọn — hãy chuyển sang Tất cả sự kiện.</p></div>'}
        </div>
      `;

      root.querySelectorAll('[data-otd-month]').forEach((b) => b.addEventListener('click', () => {
        const mm = b.dataset.otdMonth;
        const maxDay = DAYS_PER_MONTH[Number(mm)] || 28;
        const dd = String(Math.min(Number(curDD), maxDay)).padStart(2, '0');
        state.q = '';
        state.md = `${mm}-${dd}`;
        render();
      }));

      root.querySelectorAll('[data-otd-md]').forEach((b) => b.addEventListener('click', () => {
        state.q = '';
        state.md = b.dataset.otdMd;
        render();
      }));

      root.querySelectorAll('[data-otd-cat]').forEach((b) => b.addEventListener('click', () => {
        state.cat = b.dataset.otdCat;
        render();
      }));

      root.querySelector('#otdPrevDayBtn')?.addEventListener('click', () => { state.q = ''; state.md = shiftDay(state.md, -1); render(); });
      root.querySelector('#otdNextDayBtn')?.addEventListener('click', () => { state.q = ''; state.md = shiftDay(state.md, 1); render(); });
      root.querySelector('#otdTodayBtn')?.addEventListener('click', () => { state.q = ''; state.md = todayMD; render(); });

      root.querySelectorAll('[data-otd-open]').forEach((card) => {
        const idx = Number(card.dataset.otdOpen);
        card.addEventListener('click', () => openOtdDetail(idx));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openOtdDetail(idx);
          }
        });
      });

      const inp = root.querySelector('#otdFullSearch');
      if (inp) {
        inp.addEventListener('input', (e) => {
          const p = e.target.selectionStart;
          state.q = e.target.value;
          render();
          const n = root.querySelector('#otdFullSearch');
          if (n) { n.focus(); n.setSelectionRange(p, p); }
        });
      }
    }

    window.__applyOnThisDayUrl = (sp) => {
      const d = sp.get('day');
      if (d && dbOtd[d]) state.md = d;
      render();
    };
    render();
  }

  // Nút mở nhanh toàn bộ lịch 366 ngày ngay trong hộp #onThisDayBox ở Trang Chủ
  function injectHomeOtdButton() {
    const homeOtdBox = document.getElementById('onThisDayBox');
    if (homeOtdBox && !homeOtdBox.querySelector('[data-open-full-otd]')) {
      const head = homeOtdBox.querySelector('.otd-head') || homeOtdBox.firstElementChild;
      if (head) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-ghost btn-xs';
        btn.dataset.openFullOtd = '1';
        btn.style.marginLeft = 'auto';
        btn.textContent = 'Tra cứu trọn bộ 366 ngày →';
        btn.addEventListener('click', () => window.__kitRouter?.go('on-this-day', {}));
        head.appendChild(btn);
      }
    }
  }

  // Tải theo yêu cầu (on-demand + nền nhàn rỗi) cho 3 kho dữ liệu lớn (Transfers, Classic Matches, 366-Day On This Day)
  let encDataPromise = null;
  let initedTransfers = false;
  let initedClassic = false;
  let initedOtd = false;

  function ensureEncPlusData() {
    if (window.TRANSFERS_DATA && window.CLASSIC_MATCHES_DATA && window.ON_THIS_DAY_DATA) {
      return Promise.resolve();
    }
    if (!encDataPromise) {
      if (typeof window.loadFeature === 'function' && document.getElementById('encPlusData')) {
        encDataPromise = window.loadFeature('encPlusData').catch(() => {});
      } else {
        encDataPromise = Promise.resolve();
      }
    }
    return encDataPromise;
  }

  function bootTransfers(sp) {
    return ensureEncPlusData().then(() => {
      if (!initedTransfers) {
        initedTransfers = true;
        initTransfers();
      }
      if (sp && typeof window.__applyTransfersUrl === 'function') window.__applyTransfersUrl(sp);
    });
  }
  function bootClassic(sp) {
    return ensureEncPlusData().then(() => {
      if (!initedClassic) {
        initedClassic = true;
        initClassicMatches();
      }
      if (sp && typeof window.__applyClassicMatchesUrl === 'function') window.__applyClassicMatchesUrl(sp);
    });
  }
  function bootOtd(sp) {
    return ensureEncPlusData().then(() => {
      if (!initedOtd) {
        initedOtd = true;
        initOnThisDay();
      }
      if (sp && typeof window.__applyOnThisDayUrl === 'function') window.__applyOnThisDayUrl(sp);
    });
  }

  window.__applyTransfersUrl = (sp) => { bootTransfers(sp); };
  window.__applyClassicMatchesUrl = (sp) => { bootClassic(sp); };
  window.__applyOnThisDayUrl = (sp) => { bootOtd(sp); };

  function watchLazySection(sectionId, bootFn) {
    const sec = document.getElementById(sectionId);
    if (!sec) return;
    if (sec.classList.contains('active')) bootFn();
    new MutationObserver(() => {
      if (sec.classList.contains('active')) bootFn();
    }).observe(sec, { attributes: true, attributeFilter: ['class'] });
  }

  initStadiums();
  setTimeout(injectHomeOtdButton, 60);
  watchLazySection('view-transfers', () => bootTransfers());
  watchLazySection('view-classic-matches', () => bootClassic());
  watchLazySection('view-on-this-day', () => bootOtd());

  // Làm ấm dữ liệu nền khi trình duyệt nhàn rỗi sau khi Trang chủ hiển thị xong để chuyển tab sau đó đạt 0ms
  const idleFn = window.requestIdleCallback || ((cb) => setTimeout(cb, 1800));
  idleFn(() => { ensureEncPlusData(); }, { timeout: 3200 });
})();
