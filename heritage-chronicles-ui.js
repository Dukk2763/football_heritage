// ============================================================================
// GIAO DIỆN CHUYÊN TRANG BIÊN NIÊN SỬ DI SẢN BÓNG ĐÁ:
// 1. Những Cái "Nhất" Trong Lịch Sử Bóng Đá (#superlativesApp · ?view=superlatives)
// 2. Những Bê Bối & Scandal Chấn Động Lịch Sử Bóng Đá (#scandalsApp · ?view=scandals)
// (Hỗ trợ lọc chuyên mục, tìm kiếm tức thì, ấn ra ngoài đóng thẻ chi tiết, luôn mở ở đầu thẻ & phím ← →)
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
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function flagImg(code, cls) {
    if (!code) return '';
    return `<img class="${cls || 'lg-flag'}" src="assets/nations/flags/${esc(code)}.webp" alt="${esc(code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  // ==========================================================================
  // MODULE A: NHỮNG CÁI "NHẤT" TRONG LỊCH SỬ BÓNG ĐÁ (?view=superlatives)
  // ==========================================================================
  function initSuperlatives() {
    const root = document.getElementById('superlativesApp');
    const items = window.SUPERLATIVES_DATA;
    const cats = window.SUPERLATIVES_CATEGORIES || [];
    if (!root || !Array.isArray(items) || !items.length) return;

    const byId = new Map(items.map((x) => [x.id, x]));
    const catLabelMap = Object.fromEntries(cats.map((c) => [c.id, c.label]));

    const state = {
      cat: 'ALL',
      q: '',
      activeId: ''
    };

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop hidden';
    modal.id = 'superlativesModal';
    modal.innerHTML = `<div class="modal-panel lg-modal hc-modal"><div id="superlativesModalBody"></div></div>`;
    document.body.appendChild(modal);
    const modalBody = modal.querySelector('#superlativesModalBody');

    function resetScroll() {
      const panel = modal.querySelector('.modal-panel');
      modal.scrollTop = 0;
      if (panel) panel.scrollTop = 0;
    }

    function syncUrl() {
      if (window.__kitRouter) {
        window.__kitRouter.setSubParams('superlatives', { id: state.activeId || '' }, true);
      }
    }

    function closeModal() {
      state.activeId = '';
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      syncUrl();
    }

    function getFiltered() {
      const q = norm(state.q);
      return items.filter((it) => {
        if (state.cat !== 'ALL' && it.category !== state.cat) return false;
        if (q) {
          const hay = norm([
            it.title, it.holder, it.metric, it.team, it.era, it.summary,
            ...(it.stats || []),
            ...(it.sections || []).map((s) => `${s.heading} ${s.body}`)
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function openDetail(id) {
      const it = byId.get(id);
      if (!it) return;
      state.activeId = it.id;
      const filtered = getFiltered();
      const seq = filtered.some((x) => x.id === it.id) ? filtered : items;
      const idx = seq.findIndex((x) => x.id === it.id);

      resetScroll();
      modalBody.innerHTML = `
        <article class="hc-article">
          <header class="hc-art-head">
            <div class="hc-art-top">
              <span class="hc-cat-badge">${esc(catLabelMap[it.category] || 'Kỷ lục Lịch sử')}</span>
              <span class="hc-era-pill">${esc(it.era)}</span>
            </div>
            <div class="hc-hero-metric-row">
              <div class="hc-big-metric"><strong>${esc(it.metric)}</strong></div>
              <div class="hc-holder-box">
                <small>CHỦ NHÂN KỶ LỤC / CỘT MỐC</small>
                <strong>${flagImg(it.countryCode)} ${esc(it.holder)}</strong>
                <span>${esc(it.team)}</span>
              </div>
            </div>
            <h2>${esc(it.title)}</h2>
            <p class="hc-lead">${esc(it.summary)}</p>
          </header>

          ${Array.isArray(it.stats) && it.stats.length ? `
            <div class="hc-kpi-strip">
              ${it.stats.map((st) => `<div class="hc-kpi-chip">${esc(st)}</div>`).join('')}
            </div>
          ` : ''}

          <div class="hc-sections">
            ${(it.sections || []).map((sec) => `
              <section class="hc-sec">
                <h3>${esc(sec.heading)}</h3>
                <p>${esc(sec.body)}</p>
              </section>
            `).join('')}
          </div>
        </article>
      `;

      if (typeof window.updatePlayerNav === 'function') {
        const navLabels = seq.map((x) => `${x.holder} · ${x.metric}`);
        window.updatePlayerNav(
          modal,
          navLabels,
          idx,
          (d) => openDetail(seq[(idx + d + seq.length) % seq.length].id),
          'Cái Nhất'
        );
      }

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      resetScroll();
      syncUrl();
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const filtered = getFiltered();
        const seq = filtered.some((x) => x.id === state.activeId) ? filtered : items;
        const idx = seq.findIndex((x) => x.id === state.activeId);
        if (idx < 0) return;
        const next = seq[(idx + (e.key === 'ArrowRight' ? 1 : -1) + seq.length) % seq.length];
        openDetail(next.id);
      }
    });

    function render() {
      const filtered = getFiltered();
      const catCounts = {};
      for (const it of items) catCounts[it.category] = (catCounts[it.category] || 0) + 1;

      root.innerHTML = `
        <div class="lg-stats-bar hc-stats-bar">
          <div class="lg-stat-pill"><strong>${items.length}</strong> Kỷ lục &amp; Cái "Nhất" Độc nhất</div>
          <div class="lg-stat-pill"><strong>${catCounts.player || 0}</strong> Đỉnh cao Cầu thủ</div>
          <div class="lg-stat-pill"><strong>${catCounts.club_nt || 0}</strong> Đế chế CLB &amp; ĐTQG</div>
          <div class="lg-stat-pill"><strong>${catCounts.match || 0}</strong> Trận đấu Không tưởng</div>
          <div class="lg-stat-pill"><strong>${catCounts.vietnam_asean || 0}</strong> Cột mốc Việt Nam &amp; ĐNÁ</div>
        </div>

        <div class="lg-toolbar hc-toolbar">
          <div class="lg-toolbar-row">
            <div class="search-box lg-search no-icon-search">
              <input type="text" id="supSearchInput" value="${esc(state.q)}" placeholder="Tìm kỷ lục, cầu thủ, CLB, tỷ số (Messi, Ronaldo, Pelé, Yamal, 149-0, 31-0, Sheffield, Xuân Son, Thể Công...)" autocomplete="off" />
            </div>
            <div class="filter-group" id="supCatFilters">
              ${cats.map((c) => {
                const cnt = c.id === 'ALL' ? items.length : (catCounts[c.id] || 0);
                return `<button type="button" class="chip ${state.cat === c.id ? 'active' : ''}" data-sup-cat="${esc(c.id)}">${esc(c.label)} (${cnt})</button>`;
              }).join('')}
            </div>
          </div>
        </div>

        ${filtered.length ? `
          <div class="hc-grid">
            ${filtered.map((it) => `
              <article class="hc-card" data-open-sup="${esc(it.id)}">
                <div class="hc-card-top">
                  <span class="hc-metric-pill"><strong>${esc(it.metric)}</strong></span>
                  <span class="hc-era-tag">${esc(it.era)}</span>
                </div>
                <h3>${esc(it.title)}</h3>
                <div class="hc-holder-line">
                  ${flagImg(it.countryCode)}
                  <strong>${esc(it.holder)}</strong>
                </div>
                <div class="hc-team-sub">${esc(it.team)}</div>
                <p class="hc-summary">${esc(it.summary)}</p>
                <div class="hc-card-foot">
                  <span class="hc-cat-mini">${esc(catLabelMap[it.category] || '')}</span>
                  <span class="hc-read-more">Đọc hồ sơ chi tiết →</span>
                </div>
              </article>
            `).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <h3>Không tìm thấy kỷ lục phù hợp</h3>
            <p class="muted">Hãy thử từ khóa khác hoặc chọn "Tất cả Cái Nhất".</p>
          </div>
        `}
      `;

      const inp = root.querySelector('#supSearchInput');
      if (inp) {
        inp.addEventListener('input', (e) => {
          const pos = e.target.selectionStart;
          state.q = e.target.value;
          render();
          const ni = root.querySelector('#supSearchInput');
          if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
        });
      }

      root.querySelector('#supCatFilters')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sup-cat]');
        if (!b) return;
        state.cat = b.dataset.supCat;
        render();
      });

      root.querySelectorAll('[data-open-sup]').forEach((card) => {
        card.addEventListener('click', () => openDetail(card.dataset.openSup));
      });
    }

    window.__applySuperlativesUrl = (sp) => {
      const id = sp.get('id') || '';
      render();
      if (id && byId.has(id)) openDetail(id);
    };

    render();
  }

  // ==========================================================================
  // MODULE B: NHỮNG BÊ BỐI & SCANDAL CHẤN ĐỘNG LỊCH SỬ BÓNG ĐÁ (?view=scandals)
  // ==========================================================================
  function initScandals() {
    const root = document.getElementById('scandalsApp');
    const items = window.SCANDALS_DATA;
    const cats = window.SCANDALS_CATEGORIES || [];
    if (!root || !Array.isArray(items) || !items.length) return;

    const byId = new Map(items.map((x) => [x.id, x]));
    const catLabelMap = Object.fromEntries(cats.map((c) => [c.id, c.label]));

    const state = {
      cat: 'ALL',
      q: '',
      sort: 'impact', // impact | newest | oldest
      activeId: ''
    };

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop hidden';
    modal.id = 'scandalsModal';
    modal.innerHTML = `<div class="modal-panel lg-modal hc-modal hc-scandal-modal"><div id="scandalsModalBody"></div></div>`;
    document.body.appendChild(modal);
    const modalBody = modal.querySelector('#scandalsModalBody');

    function resetScroll() {
      const panel = modal.querySelector('.modal-panel');
      modal.scrollTop = 0;
      if (panel) panel.scrollTop = 0;
    }

    function syncUrl() {
      if (window.__kitRouter) {
        window.__kitRouter.setSubParams('scandals', { id: state.activeId || '' }, true);
      }
    }

    function closeModal() {
      state.activeId = '';
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      syncUrl();
    }

    function getFiltered() {
      const q = norm(state.q);
      const list = items.filter((it) => {
        if (state.cat !== 'ALL' && it.category !== state.cat) return false;
        if (q) {
          const hay = norm([
            it.title, it.year, it.eraLabel, it.location, it.parties, it.severity, it.summary,
            ...(it.highlights || []),
            ...(it.chronicle || []).map((c) => `${c.heading} ${c.body}`)
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      if (state.sort === 'newest') return [...list].sort((a, b) => b.year - a.year);
      if (state.sort === 'oldest') return [...list].sort((a, b) => a.year - b.year);
      return list;
    }

    function openDetail(id) {
      const it = byId.get(id);
      if (!it) return;
      state.activeId = it.id;
      const filtered = getFiltered();
      const seq = filtered.some((x) => x.id === it.id) ? filtered : items;
      const idx = seq.findIndex((x) => x.id === it.id);

      resetScroll();
      modalBody.innerHTML = `
        <article class="hc-article is-scandal">
          <header class="hc-art-head">
            <div class="hc-art-top">
              <span class="hc-cat-badge is-crimson">${esc(catLabelMap[it.category] || 'Hồ sơ Lịch sử')}</span>
              <span class="hc-severity-pill">${esc(it.severity)}</span>
            </div>
            <div class="hc-hero-metric-row">
              <div class="hc-big-metric is-crimson"><strong>${esc(it.year)}</strong><small>${esc(it.eraLabel)}</small></div>
              <div class="hc-holder-box">
                <small>ĐỊA ĐIỂM &amp; CÁC BÊN LIÊN QUAN</small>
                <strong>${flagImg(it.countryCode)} ${esc(it.location)}</strong>
                <span>${esc(it.parties)}</span>
              </div>
            </div>
            <h2>${esc(it.title)}</h2>
            <p class="hc-lead">${esc(it.summary)}</p>
          </header>

          ${Array.isArray(it.highlights) && it.highlights.length ? `
            <div class="hc-kpi-strip is-crimson">
              ${it.highlights.map((h) => `<div class="hc-kpi-chip">${esc(h)}</div>`).join('')}
            </div>
          ` : ''}

          <div class="hc-sections">
            ${(it.chronicle || []).map((sec) => `
              <section class="hc-sec">
                <h3>${esc(sec.heading)}</h3>
                <p>${esc(sec.body)}</p>
              </section>
            `).join('')}
          </div>
        </article>
      `;

      if (typeof window.updatePlayerNav === 'function') {
        const navLabels = seq.map((x) => `${x.year} · ${String(x.title || '').split('—')[0].trim()}`);
        window.updatePlayerNav(
          modal,
          navLabels,
          idx,
          (d) => openDetail(seq[(idx + d + seq.length) % seq.length].id),
          'Hồ sơ'
        );
      }

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      resetScroll();
      syncUrl();
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const filtered = getFiltered();
        const seq = filtered.some((x) => x.id === state.activeId) ? filtered : items;
        const idx = seq.findIndex((x) => x.id === state.activeId);
        if (idx < 0) return;
        const next = seq[(idx + (e.key === 'ArrowRight' ? 1 : -1) + seq.length) % seq.length];
        openDetail(next.id);
      }
    });

    function render() {
      const filtered = getFiltered();
      const catCounts = {};
      for (const it of items) catCounts[it.category] = (catCounts[it.category] || 0) + 1;

      root.innerHTML = `
        <div class="lg-stats-bar hc-stats-bar">
          <div class="lg-stat-pill"><strong>${items.length}</strong> Hồ sơ Scandal Chấn động</div>
          <div class="lg-stat-pill"><strong>${catCounts.match_fixing || 0}</strong> Đại án Dàn xếp &amp; Trọng tài</div>
          <div class="lg-stat-pill"><strong>${catCounts.governance || 0}</strong> Thượng tầng &amp; Tài chính</div>
          <div class="lg-stat-pill"><strong>${catCounts.controversial_match || 0}</strong> Trận cầu Thay đổi Luật FIFA</div>
          <div class="lg-stat-pill"><strong>${catCounts.player_deception || 0}</strong> Biến cố &amp; Trò lừa Thế kỷ</div>
        </div>

        <div class="lg-toolbar hc-toolbar">
          <div class="lg-toolbar-row">
            <div class="search-box lg-search no-icon-search">
              <input type="text" id="scnSearchInput" value="${esc(state.q)}" placeholder="Tìm hồ sơ bê bối (Calciopoli, FIFA Gate, Negreira, Gijón 1982, Byron Moreno, Henry, Zidane, Cantona, Bacolod, Carlos Kaiser...)" autocomplete="off" />
            </div>
            <div class="mode-seg" id="scnSortSeg">
              <button type="button" class="seg-btn ${state.sort === 'impact' ? 'active' : ''}" data-scn-sort="impact">Chấn động nhất</button>
              <button type="button" class="seg-btn ${state.sort === 'newest' ? 'active' : ''}" data-scn-sort="newest">↓ Mới → Cũ</button>
              <button type="button" class="seg-btn ${state.sort === 'oldest' ? 'active' : ''}" data-scn-sort="oldest">↑ Cũ → Mới</button>
            </div>
          </div>
          <div class="lg-toolbar-row sub">
            <div class="filter-group" id="scnCatFilters">
              ${cats.map((c) => {
                const cnt = c.id === 'ALL' ? items.length : (catCounts[c.id] || 0);
                return `<button type="button" class="chip ${state.cat === c.id ? 'active' : ''}" data-scn-cat="${esc(c.id)}">${esc(c.label)} (${cnt})</button>`;
              }).join('')}
            </div>
          </div>
        </div>

        ${filtered.length ? `
          <div class="hc-grid">
            ${filtered.map((it) => `
              <article class="hc-card is-scandal" data-open-scn="${esc(it.id)}">
                <div class="hc-card-top">
                  <span class="hc-metric-pill is-crimson"><strong>${esc(it.year)}</strong> · ${esc(it.severity)}</span>
                  <span class="hc-era-tag">${flagImg(it.countryCode)} ${esc(it.location)}</span>
                </div>
                <h3>${esc(it.title)}</h3>
                <div class="hc-team-sub"><strong>Liên quan:</strong> ${esc(it.parties)}</div>
                <p class="hc-summary">${esc(it.summary)}</p>
                <div class="hc-card-foot">
                  <span class="hc-cat-mini">${esc(catLabelMap[it.category] || '')}</span>
                  <span class="hc-read-more is-crimson">Mở toàn văn hồ sơ →</span>
                </div>
              </article>
            `).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <h3>Không tìm thấy hồ sơ sự kiện phù hợp</h3>
            <p class="muted">Hãy thử xóa từ khóa hoặc chọn "Tất cả Hồ sơ".</p>
          </div>
        `}
      `;

      const inp = root.querySelector('#scnSearchInput');
      if (inp) {
        inp.addEventListener('input', (e) => {
          const pos = e.target.selectionStart;
          state.q = e.target.value;
          render();
          const ni = root.querySelector('#scnSearchInput');
          if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
        });
      }

      root.querySelector('#scnCatFilters')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-scn-cat]');
        if (!b) return;
        state.cat = b.dataset.scnCat;
        render();
      });

      root.querySelector('#scnSortSeg')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-scn-sort]');
        if (!b) return;
        state.sort = b.dataset.scnSort;
        render();
      });

      root.querySelectorAll('[data-open-scn]').forEach((card) => {
        card.addEventListener('click', () => openDetail(card.dataset.openScn));
      });
    }

    window.__applyScandalsUrl = (sp) => {
      const id = sp.get('id') || '';
      render();
      if (id && byId.has(id)) openDetail(id);
    };

    render();
  }

  initSuperlatives();
  initScandals();
})();
