// ============================================================================
// GIAO DIỆN CHUYÊN TRANG: CÁC ĐỘI TUYỂN QUỐC GIA ĐÃ GIẢI THỂ / TỪNG TỒN TẠI
// (#defunctNationsApp · ?view=defunct-nations)
// Hiển thị thống kê thành tích, phòng trưng bày áo đấu lịch sử & danh sách
// các quốc gia kế thừa (có nút nhảy thẳng sang bộ sưu tập ĐTQG tương ứng)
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

  function resolvePhoto(path) {
    if (!path) return '';
    const map = window.STUDIO_DARK_MAP || {};
    const base = path.split('?')[0];
    return map[path] || map[base] || path;
  }

  function flagImg(code, cls) {
    if (!code) return '';
    return `<img class="${cls || 'dn-flag'}" src="assets/nations/flags/${esc(code)}.webp" alt="${esc(code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function renderRetroJerseySvg(spec, title) {
    const p = esc(spec.primary || '#1E5CC6');
    const s = esc(spec.secondary || '#FFFFFF');
    const col = esc(spec.collar || s);
    const cuf = esc(spec.cuff || s);
    const txt = esc(spec.text || '');
    const tc = esc(spec.textColor || s);
    const stripes = spec.stripe
      ? `<g opacity="0.22"><rect x="76" y="34" width="10" height="176" fill="${s}"/><rect x="98" y="34" width="10" height="176" fill="${s}"/><rect x="120" y="34" width="10" height="176" fill="${s}"/><rect x="142" y="34" width="10" height="176" fill="${s}"/></g>`
      : '';
    const fontSize = txt.length > 4 ? 14 : txt.length === 1 ? 26 : 19;
    return `
      <svg class="dn-svg-jersey" viewBox="0 0 228 240" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dnShade_${txt.replace(/[^a-zA-Z0-9]/g, '')}_${p.replace('#','')}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>
            <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.24"/>
          </linearGradient>
        </defs>
        <path d="M74 26 L44 38 L16 86 L46 104 L62 80 L62 214 Q114 222 166 214 L166 80 L182 104 L212 86 L184 38 L154 26 Q114 48 74 26 Z"
              fill="${p}" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
        ${stripes}
        <path d="M74 26 L44 38 L16 86 L46 104 L62 80 L62 214 Q114 222 166 214 L166 80 L182 104 L212 86 L184 38 L154 26 Q114 48 74 26 Z"
              fill="url(#dnShade_${txt.replace(/[^a-zA-Z0-9]/g, '')}_${p.replace('#','')})"/>
        <path d="M18 82 L47 99 L42 107 L13 90 Z" fill="${cuf}"/>
        <path d="M210 82 L181 99 L186 107 L215 90 Z" fill="${cuf}"/>
        <path d="M72 25 Q114 54 156 25 L148 19 Q114 42 80 19 Z" fill="${col}"/>
        <path d="M84 22 Q114 36 144 22 Q114 42 84 22 Z" fill="rgba(0,0,0,0.38)"/>
        ${txt ? `<text x="114" y="114" text-anchor="middle" fill="${tc}" font-family="system-ui,-apple-system,sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="1.6">${txt}</text>` : ''}
      </svg>`;
  }

  function renderKitVisual(kit, extraClass) {
    if (kit && kit.photo) {
      const isModal = String(extraClass || '').includes('dn-modal-kit-img');
      const loadAttr = isModal ? 'loading="eager" decoding="async"' : 'loading="lazy" decoding="async"';
      return `<img class="dn-kit-img ${extraClass || ''}" src="${esc(resolvePhoto(kit.photo))}" alt="${esc(kit.label)}" ${loadAttr} />`;
    }
    if (kit && kit.svgKit) {
      return renderRetroJerseySvg(kit.svgKit, kit.label || 'Retro Kit');
    }
    return `<div class="dn-kit-empty">👕</div>`;
  }

  function crestImg(it, cls) {
    const src = (it && it.crest) ? it.crest : `assets/nations/defunct-crests/${it && it.id ? it.id : 'ussr'}.webp`;
    return `<img class="${cls || 'dn-crest'}" src="${esc(src)}" alt="Logo ${esc(it && it.name || '')}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function defunctFlagImg(it, cls) {
    const src = (it && it.flagImg) ? it.flagImg : (it && it.id ? `assets/nations/defunct-flags/${it.id}.webp` : '');
    if (!src) return '';
    return `<img class="${cls || 'dn-nation-flag'}" src="${esc(src)}" alt="Quốc kỳ ${esc(it && it.name || '')}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function jumpToSuccessorNation(fifaCode) {
    if (!fifaCode) return false;
    const modal = document.getElementById('defunctNationsModal');
    if (modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
    if (typeof window.__openNationalTeam === 'function') {
      return window.__openNationalTeam(fifaCode);
    }
    if (typeof COUNTRIES_DATA === 'undefined') return false;
    const codeUpper = String(fifaCode).trim().toUpperCase();
    const target = COUNTRIES_DATA.find((c) => !c.isClub && (
      String(c.fifaCode || '').toUpperCase() === codeUpper ||
      String(c.federationCode || '').toUpperCase() === codeUpper
    ));
    if (!target) return false;
    const nationsBtn = document.querySelector('.nav-btn[data-view="gallery"][data-collection="nations"]');
    if (nationsBtn) nationsBtn.click();
    setTimeout(() => {
      const confedAll = document.querySelector('#continentFilters [data-confed="ALL"]');
      if (confedAll && !confedAll.classList.contains('active')) confedAll.click();
      const sel = document.getElementById('nationSelect');
      if (sel) {
        sel.value = target.id;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      setTimeout(() => {
        const closet = document.querySelector('#countriesContainer .country-section')
          || document.getElementById('countriesContainer');
        if (closet) {
          const top = closet.getBoundingClientRect().top + window.scrollY - 82;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      }, 60);
    }, 60);
    return true;
  }

  function sortDefunctKitsDesc(kits) {
    if (!Array.isArray(kits) || !kits.length) return [];
    // Xếp áo theo năm giảm dần (mới nhất -> cũ nhất từ trái qua phải); cùng năm ưu tiên Sân nhà trước Sân khách
    return [...kits].sort((a, b) => {
      const yrDiff = (Number(b.year) || 0) - (Number(a.year) || 0);
      if (yrDiff !== 0) return yrDiff;
      const aAway = /sân khách|away/i.test(a.label || '') ? 1 : 0;
      const bAway = /sân khách|away/i.test(b.label || '') ? 1 : 0;
      if (aAway !== bAway) return aAway - bAway;
      return Number(Boolean(b.photo)) - Number(Boolean(a.photo));
    });
  }

  function pickHeroKit(kits) {
    return sortDefunctKitsDesc(kits)[0] || null;
  }

  function inferDefunctKitType(label) {
    const s = String(label || '').toLowerCase();
    if (s.includes('sân khách') || s.includes('away')) return 'Sân khách';
    if (s.includes('thứ 3') || s.includes('third')) return 'Áo thứ 3';
    if (s.includes('đặc biệt') || s.includes('special')) return 'Phiên bản đặc biệt';
    return 'Sân nhà';
  }

  function registerDefunctKitsForModal(items) {
    const entities = [];
    const allItems = [];
    items.forEach((it) => {
      const entityId = `defunct-${it.id}`;
      const crestSrc = it.crest || `assets/nations/defunct-crests/${it.id}.webp`;
      const entityKits = [];
      const sortedKits = sortDefunctKitsDesc(it.kits || []);
      it.kits = sortedKits;
      sortedKits.forEach((k, idx) => {
        const kitId = `dn-kit-${it.id}-${idx}`;
        const typeStr = inferDefunctKitType(k.label);
        const primary = k.primary || (k.svgKit && k.svgKit.primary) || it.accentColor || '#d4af37';
        const secondary = k.secondary || (k.svgKit && k.svgKit.secondary) || '#FFFFFF';
        const shorts = k.shorts || secondary || '#111827';
        const kitObj = {
          id: kitId,
          _isDefunct: true,
          countryId: entityId,
          countryName: it.name,
          year: Number(k.year) || 0,
          season: String(k.year || ''),
          type: typeStr,
          title: k.label || `${it.name} ${k.year}`,
          tournament: `${k.label || it.years} · ${it.years}`,
          brandName: k.brand || 'Cổ điển',
          collarLabel: k.collarLabel || `Thiết kế cổ điển thời kỳ ${k.year || it.years}`,
          material: k.material || (Number(k.year) < 1980 ? 'Cotton thể thao cổ điển' : 'Polyester dệt cổ điển'),
          primary,
          secondary,
          shorts,
          realPhoto: k.photo ? resolvePhoto(k.photo) : '',
          story: k.desc || it.story || ''
        };
        k._modalKitId = kitId;
        entityKits.push(kitObj);
        allItems.push(kitObj);
      });
      entities.push({
        id: entityId,
        name: it.name,
        isClub: false,
        fifaCode: it.code,
        federationCode: it.code,
        federationName: `${it.name} (${it.years})`,
        federationCrest: crestSrc,
        flag: it.flagBadge || '🏛',
        nickname: it.nickname || '',
        historicalAlias: it.years,
        kits: entityKits
      });
    });
    window.__DEFUNCT_KIT_ENTITIES = entities;
    window.__DEFUNCT_KIT_ITEMS = allItems;
  }

  function initDefunctNations() {
    const root = document.getElementById('defunctNationsApp');
    const items = window.DEFUNCT_NATIONS_DATA;
    const cats = window.DEFUNCT_NATIONS_CATEGORIES || [];
    if (!root || !Array.isArray(items) || !items.length) return;

    registerDefunctKitsForModal(items);

    const byId = new Map(items.map((x) => [x.id, x]));
    const state = {
      cat: 'ALL',
      q: '',
      activeId: ''
    };

    const uniqueSucc = new Set();
    let totalKits = 0;
    items.forEach((n) => {
      (n.successors || []).forEach((s) => uniqueSucc.add(s.code));
      totalKits += (n.kits || []).length;
    });

    let modal = document.getElementById('defunctNationsModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-backdrop hidden';
      modal.id = 'defunctNationsModal';
      modal.innerHTML = `<div class="modal-panel lg-modal hc-modal dn-modal"><div id="defunctNationsModalBody"></div></div>`;
      document.body.appendChild(modal);
    }
    const modalBody = modal.querySelector('#defunctNationsModalBody');

    function resetScroll() {
      const panel = modal.querySelector('.modal-panel');
      modal.scrollTop = 0;
      if (panel) panel.scrollTop = 0;
    }

    function syncUrl() {
      try {
        if (window.__kitRouter && typeof window.__kitRouter.setSubParams === 'function') {
          window.__kitRouter.setSubParams('defunct-nations', {
            cat: state.cat !== 'ALL' ? state.cat : '',
            q: state.q || '',
            team: state.activeId || ''
          }, true);
        }
      } catch (_) {}
    }

    function getFiltered() {
      const qn = norm(state.q);
      return items.filter((it) => {
        if (state.cat !== 'ALL' && it.category !== state.cat) return false;
        if (!qn) return true;
        const hay = norm([
          it.name, it.nameEn, it.code, it.years, it.region, it.categoryLabel,
          it.dissolutionCause, it.story,
          ...(it.legends || []),
          ...(it.highlights || []),
          ...(it.successors || []).map((s) => `${s.name} ${s.code} ${s.note || ''}`),
          ...(it.kits || []).map((k) => `${k.year} ${k.label} ${k.brand}`)
        ].join(' '));
        return hay.includes(qn);
      });
    }

    function closeModal() {
      state.activeId = '';
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      syncUrl();
    }

    function openDetail(id) {
      const it = byId.get(id);
      if (!it) return;
      state.activeId = id;
      const filtered = getFiltered();
      const navList = filtered.some((x) => x.id === id) ? filtered : items;
      const navIdx = Math.max(0, navList.findIndex((x) => x.id === id));

      const kitsHtml = sortDefunctKitsDesc(it.kits || []).map((k, idx) => {
        const kitId = k._modalKitId || `dn-kit-${it.id}-${idx}`;
        return `
        <div class="dn-modal-kit-card is-clickable" data-open-kit-id="${esc(kitId)}" role="button" tabindex="0" title="Nhấn để xem chi tiết & soi phóng to mẫu áo này">
          <div class="dn-modal-kit-stage">
            ${renderKitVisual(k, 'dn-modal-kit-img')}
          </div>
          <div class="dn-modal-kit-info">
            <div class="dn-modal-kit-top">
              <span class="dn-kit-year">${esc(k.year)}</span>
              <span class="dn-kit-brand">${esc(k.brand || 'Cổ điển')}</span>
            </div>
            <strong>${esc(k.label)}</strong>
            <p>${esc(k.desc || '')}</p>
            <span class="dn-kit-zoom-cta">🔍 Xem chi tiết áo →</span>
          </div>
        </div>
      `;
      }).join('');

      const succHtml = (it.successors || []).map((s) => {
        const existsInApp = typeof COUNTRIES_DATA !== 'undefined' &&
          COUNTRIES_DATA.some((c) => !c.isClub && (c.fifaCode === s.code || c.federationCode === s.code));
        return `
          <div class="dn-succ-card ${existsInApp ? 'is-clickable' : ''}" ${existsInApp ? `data-jump-code="${esc(s.code)}" role="button" tabindex="0"` : ''}>
            <div class="dn-succ-head">
              ${flagImg(s.code, 'dn-succ-flag')}
              <div>
                <strong>${esc(s.name)}</strong>
                <span class="dn-succ-code">${esc(s.code)}</span>
              </div>
            </div>
            ${s.note ? `<div class="dn-succ-note">${esc(s.note)}</div>` : ''}
            ${existsInApp ? `<span class="dn-succ-cta">Xem tủ áo →</span>` : ''}
          </div>
        `;
      }).join('');

      modalBody.innerHTML = `
        <div class="dn-modal-head" style="--dn-accent:${esc(it.accentColor || '#d4af37')}">
          <div class="dn-modal-head-top">
            <div class="dn-modal-badges">
              <span class="dn-pill dn-pill-code">${esc(it.code)}</span>
              <span class="dn-pill dn-pill-era">${esc(it.years)}</span>
              <span class="dn-pill dn-pill-cat">${esc(it.categoryLabel)}</span>
              <span class="dn-pill">${esc(it.region)}</span>
            </div>
            <button type="button" class="dn-close-btn" id="dnModalClose" data-dn-close="1" aria-label="Đóng" title="Đóng (Esc)">✕</button>
          </div>
          <div class="dn-modal-title-row">
            ${defunctFlagImg(it, 'dn-modal-flag')}
            ${crestImg(it, 'dn-modal-crest')}
            <div>
              <h2>${esc(it.name)}</h2>
              <p class="dn-modal-sub">${esc(it.nameEn)} · Mốc giải thể: <strong>${esc(it.dissolutionDate)}</strong></p>
              ${it.nickname ? `<div class="country-nickname-row"><span class="nickname-tag">${esc(it.nickname)}</span></div>` : ''}
            </div>
          </div>
        </div>

        <div class="dn-modal-body">
          <div class="dn-cause-box">
            <strong>Bối cảnh chính trị &amp; nguyên nhân giải thể:</strong>
            <p>${esc(it.dissolutionCause)}</p>
          </div>

          <section class="dn-section">
            <h3>Thống kê thành tích lịch sử</h3>
            <div class="dn-stats-grid">
              <div class="dn-stat-item"><span>Số trận &amp; thành tích</span><strong>${esc(it.stats.matches)}</strong><small>${esc(it.stats.record)}</small></div>
              <div class="dn-stat-item"><span>FIFA World Cup</span><strong>${esc(it.stats.worldCups)}</strong></div>
              <div class="dn-stat-item"><span>Giải vô địch châu lục</span><strong>${esc(it.stats.continental)}</strong></div>
              <div class="dn-stat-item"><span>Olympic &amp; khu vực</span><strong>${esc(it.stats.olympics)}</strong></div>
              <div class="dn-stat-item"><span>Chân sút vĩ đại</span><strong>${esc(it.stats.topScorer)}</strong></div>
              <div class="dn-stat-item"><span>Khoác áo nhiều nhất</span><strong>${esc(it.stats.mostCapped)}</strong></div>
            </div>
          </section>

          <section class="dn-section">
            <h3>Bộ sưu tập áo đấu tiêu biểu (${(it.kits || []).length} mẫu)</h3>
            <p class="dn-section-hint">Nhấn vào từng mẫu áo để mở chế độ xem chi tiết, phóng to soi vải &amp; thông số như tủ áo đấu.</p>
            <div class="dn-modal-kits-grid">${kitsHtml}</div>
          </section>

          <section class="dn-section">
            <h3>Tách / Hợp nhất thành các Đội tuyển Quốc gia (${(it.successors || []).length} quốc gia)</h3>
            <p class="dn-section-hint">Ấn vào từng đội tuyển kế thừa để mở thẳng bộ sưu tập áo đấu của đội tuyển đó trên FootballHeritage.</p>
            <div class="dn-succ-grid">${succHtml}</div>
          </section>

          <section class="dn-section">
            <h3>Hồ sơ lịch sử &amp; Dấu ấn bất tử</h3>
            <p class="dn-story">${esc(it.story)}</p>
            <ul class="dn-highlights">
              ${(it.highlights || []).map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>
            ${(it.legends || []).length ? `
              <div class="dn-legends">
                <span>Huyền thoại tiêu biểu:</span>
                ${it.legends.map((l) => `<span class="dn-legend-chip">${esc(l)}</span>`).join('')}
              </div>
            ` : ''}
          </section>
        </div>
      `;

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (typeof window.updatePlayerNav === 'function') {
        window.updatePlayerNav(
          modal,
          navList.map((x) => x.name),
          navIdx,
          (delta) => {
            const nextIdx = (navIdx + delta + navList.length) % navList.length;
            openDetail(navList[nextIdx].id);
          },
          'ĐTQG'
        );
      }
      resetScroll();
      syncUrl();
    }

    // Event delegation attached once to modalBody — never fails or drops listeners!
    modalBody.addEventListener('click', (e) => {
      if (e.target.closest('[data-dn-close]')) {
        e.stopPropagation();
        closeModal();
        return;
      }
      const kitEl = e.target.closest('[data-open-kit-id]');
      if (kitEl && kitEl.dataset.openKitId) {
        e.stopPropagation();
        if (typeof window.openKitModal === 'function') {
          window.openKitModal(kitEl.dataset.openKitId, 'both');
        }
        return;
      }
      const jumpEl = e.target.closest('[data-jump-code]');
      if (jumpEl && jumpEl.dataset.jumpCode) {
        e.stopPropagation();
        jumpToSuccessorNation(jumpEl.dataset.jumpCode);
      }
    });

    modalBody.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const kitEl = e.target.closest('[data-open-kit-id]');
      if (kitEl && kitEl.dataset.openKitId) {
        e.preventDefault();
        if (typeof window.openKitModal === 'function') {
          window.openKitModal(kitEl.dataset.openKitId, 'both');
        }
        return;
      }
      const jumpEl = e.target.closest('[data-jump-code]');
      if (jumpEl && jumpEl.dataset.jumpCode) {
        e.preventDefault();
        jumpToSuccessorNation(jumpEl.dataset.jumpCode);
      }
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      const kitModal = document.getElementById('kitModal');
      if (kitModal && !kitModal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') {
        modal.querySelector('.player-nav [data-step="-1"]')?.click();
      } else if (e.key === 'ArrowRight') {
        modal.querySelector('.player-nav [data-step="1"]')?.click();
      }
    });

    function render() {
      const list = getFiltered();
      const gridHtml = list.length ? list.map((it) => {
        const heroKit = pickHeroKit(it.kits || []);
        const succs = it.successors || [];
        const shownSuccs = succs.slice(0, 6);
        const moreCount = succs.length - shownSuccs.length;
        return `
          <article class="dn-card" data-dn-id="${esc(it.id)}" style="--dn-accent:${esc(it.accentColor || '#d4af37')}">
            <div class="dn-card-head">
              <div class="dn-card-meta">
                ${defunctFlagImg(it, 'dn-card-flag')}
                <span class="dn-pill dn-pill-code">${esc(it.code)}</span>
                <span class="dn-pill dn-pill-era">${esc(it.years)}</span>
              </div>
              <span class="dn-pill dn-pill-cat" title="${esc(it.categoryLabel)}">${esc(it.categoryLabel)}</span>
            </div>

            <div class="dn-kit-stage">
              ${crestImg(it, 'dn-stage-crest')}
              ${defunctFlagImg(it, 'dn-stage-flag')}
              ${renderKitVisual(heroKit, 'dn-card-kit-img')}
              <span class="dn-kit-count">${(it.kits || []).length} mẫu áo</span>
            </div>

            <div class="dn-card-body">
              <div class="dn-card-title-row">
                ${crestImg(it, 'dn-card-crest')}
                <div>
                  <h3>${esc(it.name)}</h3>
                  <div class="dn-card-en">${esc(it.nameEn)} · ${esc(it.region)}</div>
                  ${it.nickname ? `<div class="country-nickname-row"><span class="nickname-tag">${esc(it.nickname)}</span></div>` : ''}
                </div>
              </div>

              <div class="dn-ach-box">
                <div><span>🏆 World Cup:</span> ${esc(it.stats.worldCups)}</div>
                <div><span>🌍 Châu lục:</span> ${esc(it.stats.continental)}</div>
              </div>

              <div class="dn-succ-strip">
                <div class="dn-succ-label">Tách / hợp nhất thành (${succs.length}):</div>
                <div class="dn-succ-chips">
                  ${shownSuccs.map((s) => `
                    <button type="button" class="dn-mini-chip" data-jump-code="${esc(s.code)}" title="Xem tủ áo ${esc(s.name)}">
                      ${flagImg(s.code, 'dn-mini-flag')}<span>${esc(s.name)}</span>
                    </button>
                  `).join('')}
                  ${moreCount > 0 ? `<span class="dn-mini-more">+${moreCount} ĐTQG</span>` : ''}
                </div>
              </div>
            </div>

            <div class="dn-card-foot">
              <span>Giải thể: <strong>${esc(it.dissolutionDate.split('(')[0].trim())}</strong></span>
              <span class="dn-open-cta">Xem hồ sơ &amp; áo đấu →</span>
            </div>
          </article>
        `;
      }).join('') : `<div class="dn-empty">Không tìm thấy đội tuyển đã giải thể nào phù hợp với từ khóa "${esc(state.q)}".</div>`;

      root.innerHTML = `
        <div class="dn-summary-bar">
          <div class="dn-sum-card"><strong>${items.length}</strong><span>ĐTQG đã giải thể</span></div>
          <div class="dn-sum-card"><strong>${uniqueSucc.size}+</strong><span>Quốc gia kế thừa</span></div>
          <div class="dn-sum-card"><strong>${totalKits}</strong><span>Mẫu áo đấu lịch sử</span></div>
          <div class="dn-sum-card"><strong>1882 – 2010</strong><span>Giai đoạn biến động</span></div>
        </div>

        <div class="dn-toolbar">
          <div class="dn-filter-pills" role="tablist">
            ${cats.map((c) => `
              <button type="button" class="dn-filter-btn ${state.cat === c.id ? 'active' : ''}" data-dn-cat="${esc(c.id)}">${esc(c.label)}</button>
            `).join('')}
          </div>
          <div class="dn-search-wrap">
            <input type="search" id="dnSearchInput" class="dn-search-input" placeholder="Tìm Liên Xô, Nam Tư, Tiệp Khắc, Đông Đức, Croatia, Panenka..." value="${esc(state.q)}" />
          </div>
        </div>

        <div class="dn-grid">${gridHtml}</div>
      `;

      root.querySelectorAll('[data-dn-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.cat = btn.dataset.dnCat || 'ALL';
          render();
          syncUrl();
        });
      });

      const inp = root.querySelector('#dnSearchInput');
      if (inp) {
        inp.addEventListener('input', (e) => {
          state.q = e.target.value;
          const pos = e.target.selectionStart;
          render();
          const nextInp = root.querySelector('#dnSearchInput');
          if (nextInp) {
            nextInp.focus();
            try { nextInp.setSelectionRange(pos, pos); } catch (_) {}
          }
          syncUrl();
        });
      }

      root.querySelectorAll('.dn-mini-chip[data-jump-code]').forEach((chip) => {
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          jumpToSuccessorNation(chip.dataset.jumpCode);
        });
      });

      root.querySelectorAll('.dn-card[data-dn-id]').forEach((card) => {
        card.addEventListener('click', () => openDetail(card.dataset.dnId));
      });
    }

    window.__applyDefunctNationsUrl = function (sp) {
      if (!sp) return;
      const cat = sp.get('cat');
      const q = sp.get('q');
      const team = sp.get('team');
      if (cat && cats.some((c) => c.id === cat)) state.cat = cat;
      if (q !== null) state.q = q;
      render();
      if (team && byId.has(team)) openDetail(team);
    };

    window.__renderDefunctNationsPage = render;
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDefunctNations);
  } else {
    initDefunctNations();
  }
})();
