// ============================================================================
// GIAO DIỆN NGÔI ĐỀN HUẤN LUYỆN VIÊN VĨ ĐẠI & THÀNH CÔNG NHẤT THẾ GIỚI
// - Ảnh chân dung thực tế, Bảng vàng danh hiệu, Sơ đồ & Triết lý chiến thuật
// - Bàn cân So sánh Trực diện HLV vs HLV & Hồ sơ cầm quân CLB / ĐTQG chi tiết
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('managersApp');
  if (!root || !Array.isArray(window.MANAGERS_DATA) || !window.MANAGERS_DATA.length) return;

  const managers = window.MANAGERS_DATA;
  const byId = new Map(managers.map((m) => [m.id, m]));

  const state = {
    query: '',
    scope: 'ALL',     // ALL | club | national | ucl | wc
    era: 'ALL',       // ALL | classic | golden | modern | contemporary
    sort: 'trophies', // trophies | ucl | winrate | name
    showCompare: false,
    cmpA: 'alex-ferguson',
    cmpB: 'pep-guardiola',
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
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function flagImg(code, name, cls) {
    if (!code) return '';
    return `<img class="${cls || 'lg-flag'}" src="assets/fifa/flags/${esc(code)}.webp" alt="${esc(name || code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function parseWinPct(str) {
    const n = parseFloat(String(str || '0').replace(',', '.').replace(/[^0-9.]/g, ''));
    return Number.isFinite(n) ? n : 0;
  }

  function matchesEra(m, eraKey) {
    if (eraKey === 'ALL') return true;
    const nums = String(m.activeYears || m.era || '').match(/\d{4}/g);
    const start = nums && nums[0] ? parseInt(nums[0], 10) : 1990;
    const end = /nay/i.test(String(m.activeYears || '')) ? 2026 : (nums && nums[1] ? parseInt(nums[1], 10) : start);
    if (eraKey === 'classic') return start <= 1979;
    if (eraKey === 'golden') return start <= 1999 && end >= 1980;
    if (eraKey === 'modern') return start <= 2014 && end >= 2000;
    if (eraKey === 'contemporary') return end >= 2015;
    return true;
  }

  const SCOPE_LABEL = {
    club: '🏟 CLB',
    national: '🏳 ĐTQG',
    both: '🌐 CLB & ĐTQG'
  };

  function getFiltered() {
    const q = norm(state.query);
    const list = managers.filter((m) => {
      if (state.scope === 'club' && m.scope === 'national') return false;
      if (state.scope === 'national' && m.scope === 'club') return false;
      if (state.scope === 'ucl' && !(m.uclTitles > 0)) return false;
      if (state.scope === 'wc' && !(m.worldCupTitles > 0)) return false;
      if (!matchesEra(m, state.era)) return false;
      if (q) {
        const hay = norm([
          m.name, m.fullName, m.nickname, m.countryVi, m.countryCode,
          m.formation, m.styleTag, m.philosophy, m.bio,
          ...(m.majorHonors || []),
          ...(m.teams || []).map((t) => `${t.name} ${t.honors}`)
        ].join(' '));
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (state.sort === 'ucl') {
        return (b.uclTitles - a.uclTitles) || (b.trophies - a.trophies);
      }
      if (state.sort === 'winrate') {
        return (parseWinPct(b.winRate) - parseWinPct(a.winRate)) || (b.trophies - a.trophies);
      }
      if (state.sort === 'name') {
        return a.name.localeCompare(b.name, 'vi');
      }
      return (b.trophies - a.trophies) || (b.worldCupTitles - a.worldCupTitles) || (b.uclTitles - a.uclTitles);
    });
  }

  // ---------------- MODAL HỒ SƠ CHIẾN LƯỢC GIA (ẤN RA NGOÀI ĐỂ ĐÓNG) ----------------
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop hidden';
  modal.id = 'managerProfileModal';
  modal.innerHTML = `
    <div class="modal-panel lg-modal mgr-modal">
      <div id="managerModalBody"></div>
    </div>`;
  document.body.appendChild(modal);
  const modalBody = modal.querySelector('#managerModalBody');

  function syncUrl() {
    if (window.__kitRouter) {
      window.__kitRouter.setSubParams('managers', {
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

  function pushToManagerCompare(id) {
    if (!byId.has(id)) return;
    if (state.cmpA !== id) {
      state.cmpB = state.cmpA;
      state.cmpA = id;
    }
    state.showCompare = true;
    closeModal();
    render();
    const box = root.querySelector('#mgrCompareArena');
    if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderBestXISection(m) {
    const b = m.bestXI;
    if (!b || !Array.isArray(b.lines)) return '';
    const teamLogo = window.getClubLogoUrl ? window.getClubLogoUrl(b.teamName) : '';
    const isNt = /^assets\/fifa\/flags\/|^assets\/club-logos\/ussr-flag\.svg$/i.test(teamLogo);
    return `
      <div class="mgr-bestxi-wrap">
        <button type="button" class="mgr-bestxi-toggle-bar" data-toggle-best-xi aria-expanded="false">
          <span class="mgr-bestxi-toggle-left">
            ${teamLogo ? `<img class="lg-club-logo ${isNt ? 'is-nt-flag' : ''}" src="${esc(teamLogo)}" alt="${esc(b.teamName)}" loading="lazy" />` : '<span>⚽</span>'}
            <span>
              <strong>⚽ Mở Đội Hình Mạnh Nhất Sự Nghiệp</strong>
              <small>${esc(b.title)}</small>
            </span>
          </span>
          <span class="mgr-bestxi-cta-pill" data-bestxi-cta-label>Xem sơ đồ ${esc(b.formation)} ▾</span>
        </button>

        <div class="mgr-bestxi-stage hidden" id="mgrBestXIPanel">
          <div class="mgr-bestxi-head">
            <div class="mgr-bestxi-title-row">
              ${teamLogo ? `<img class="mgr-bestxi-crest ${isNt ? 'is-nt-flag' : ''}" src="${esc(teamLogo)}" alt="${esc(b.teamName)}" loading="lazy" />` : ''}
              <div>
                <div class="mgr-bestxi-kicker">ĐỘI HÌNH ĐỈNH CAO SỰ NGHIỆP · ${esc(b.season)} · SƠ ĐỒ ${esc(b.formation)}</div>
                <h4>${esc(b.title)}</h4>
                <div class="mgr-bestxi-honors">🏆 ${esc(b.honors)}</div>
              </div>
            </div>
            <p class="mgr-bestxi-note">${esc(b.note)}</p>
          </div>

          <div class="mgr-pitch" role="region" aria-label="Sơ đồ đội hình mạnh nhất ${esc(b.title)}">
            <div class="mgr-pitch-box top"></div>
            <div class="mgr-pitch-midline"></div>
            <div class="mgr-pitch-circle"></div>
            <div class="mgr-pitch-box bottom"></div>

            <div class="mgr-pitch-rows">
              ${b.lines.map((line, li) => `
                <div class="mgr-pitch-row ${li === b.lines.length - 1 ? 'is-gk-row' : ''}">
                  ${line.map((p) => `
                    <div class="mgr-pitch-player">
                      <div class="mgr-pitch-token ${p.pos === 'GK' ? 'is-gk' : ''}">
                        <span class="mgr-pitch-num">${esc(p.num)}</span>
                        <span class="mgr-pitch-pos">${esc(p.pos)}</span>
                      </div>
                      <div class="mgr-pitch-label">
                        ${flagImg(p.code, p.code, 'mgr-pitch-flag')}
                        <strong>${esc(p.name)}</strong>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `).join('')}
            </div>
          </div>

          ${Array.isArray(b.bench) && b.bench.length ? `
            <div class="mgr-bestxi-bench">
              <span class="mgr-bench-title">🔄 Dự bị chiến lược &amp; Nhân tố tiêu biểu:</span>
              <div class="mgr-bench-chips">
                ${b.bench.map((sub) => `<span class="mgr-bench-chip">${esc(sub)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function openManager(id) {
    const m = byId.get(id);
    if (!m) return;
    state.activeId = m.id;
    const filtered = getFiltered();
    const curList = filtered.some((x) => x.id === m.id) ? filtered : managers;
    const idx = curList.findIndex((x) => x.id === m.id);

    const panel = modal.querySelector('.modal-panel');
    modal.scrollTop = 0;
    if (panel) panel.scrollTop = 0;

    modalBody.innerHTML = `
      <div class="lg-md-layout">
        <div class="lg-md-left">
          <div class="lg-md-photo-card mgr-md-photo-card">
            <img loading="lazy" class="lg-md-photo" src="assets/managers/${esc(m.id)}.webp?v=20261216m14" alt="${esc(m.name)}" onerror="this.style.opacity='0.15'" />
            <div class="lg-md-num-badge mgr-trophy-badge" title="Tổng danh hiệu chính thức">
              <span>🏆</span><strong>${m.trophies}</strong>
            </div>
            <span class="lg-md-pos-pill mgr-scope-pill">${esc(SCOPE_LABEL[m.scope] || '👔 HLV')}</span>
            ${m.worldCupTitles > 0
              ? `<span class="lg-md-bdor-pill">🌍 ${m.worldCupTitles}× FIFA World Cup</span>`
              : m.uclTitles > 0
                ? `<span class="lg-md-bdor-pill">⭐ ${m.uclTitles}× Cúp C1 / Libertadores</span>`
                : ''}
          </div>

          <div class="mgr-kpi-grid">
            <div class="mgr-kpi-box">
              <strong>${m.trophies}</strong>
              <span>Danh hiệu</span>
            </div>
            <div class="mgr-kpi-box">
              <strong>${Number(m.matches || 0).toLocaleString('vi-VN')}+</strong>
              <span>Trận cầm quân</span>
            </div>
            <div class="mgr-kpi-box">
              <strong>${esc(m.winRate)}</strong>
              <span>Tỷ lệ thắng</span>
            </div>
          </div>

          <div class="lg-md-shirt-box mgr-tactic-box">
            <div class="lg-md-shirt-head">
              <span class="mgr-formation-emblem">${esc(m.formation)}</span>
              <div>
                <strong>Sơ đồ &amp; Trường phái chiến thuật</strong>
                <small>${esc(m.styleTag)}</small>
              </div>
            </div>
            <p>${esc(m.philosophy)}</p>
          </div>

          <div class="lg-md-info-card">
            <h4>📋 Hồ sơ cá nhân</h4>
            <dl class="lg-dl">
              <div><dt>Tên đầy đủ</dt><dd>${esc(m.fullName)}</dd></div>
              <div><dt>Quốc tịch</dt><dd>${flagImg(m.countryCode, m.countryVi)} <strong>${esc(m.countryVi)}</strong></dd></div>
              <div><dt>Sinh</dt><dd>${esc(m.born)}</dd></div>
              <div><dt>Sự nghiệp HLV</dt><dd>${esc(m.activeYears)}</dd></div>
              ${m.leagueTitles > 0 ? `<div><dt>VĐQG</dt><dd><strong>${m.leagueTitles}</strong> chức vô địch</dd></div>` : ''}
              ${m.uclTitles > 0 ? `<div><dt>C1 / Libertadores</dt><dd><strong>${m.uclTitles}</strong> danh hiệu</dd></div>` : ''}
              ${(m.worldCupTitles > 0 || m.continentalNtTitles > 0) ? `<div><dt>Vinh quang ĐTQG</dt><dd><strong>${m.worldCupTitles ? `${m.worldCupTitles} World Cup` : ''}${m.worldCupTitles && m.continentalNtTitles ? ' · ' : ''}${m.continentalNtTitles ? `${m.continentalNtTitles} Cúp Châu lục/KV` : ''}</strong></dd></div>` : ''}
            </dl>
          </div>

          ${m.bestXI ? `<button type="button" class="btn-ghost mgr-bestxi-left-btn" data-toggle-best-xi="scroll">⚽ Mở Đội hình mạnh nhất sự nghiệp</button>` : ''}
          <button type="button" class="btn-gold mgr-cmp-push-btn" data-push-mgr-cmp="${esc(m.id)}">⚖ Đưa vào bàn cân So sánh HLV</button>
        </div>

        <div class="lg-md-right">
          <div class="lg-md-header">
            <div class="lg-md-eyebrow">${flagImg(m.countryCode, m.countryVi)} <span>${esc(m.countryVi.toUpperCase())}</span> · <span>${esc(m.activeYears)}</span></div>
            <h2>${esc(m.name)}</h2>
            <div class="lg-md-nick">👔 ${esc(m.nickname)}</div>
          </div>

          ${m.quote ? `<blockquote class="lg-md-quote">${esc(m.quote)}</blockquote>` : ''}

          <div class="lg-md-sec">
            <h3>📖 Di sản cầm quân &amp; Dấu ấn lịch sử</h3>
            <p class="lg-md-bio">${esc(m.bio)}</p>
          </div>

          ${renderBestXISection(m)}

          <div class="lg-md-sec">
            <h3>🏆 Bộ sưu tập Danh hiệu &amp; Kỷ lục tiêu biểu</h3>
            <ul class="lg-honors-list">
              ${(m.majorHonors || []).map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>
          </div>

          <div class="lg-md-sec">
            <h3>🏟 Hành trình huấn luyện Câu lạc bộ &amp; Đội tuyển Quốc gia</h3>
            <div class="lg-clubs-list">
              ${(m.teams || []).map((t) => `
                <div class="lg-club-item">
                  <div class="lg-club-top">
                    <strong class="lg-club-names">${window.renderClubNamesWithLogos ? window.renderClubNamesWithLogos(t.name) : esc(t.name)}</strong>
                    <span class="lg-club-period">${esc(t.period)}</span>
                  </div>
                  ${t.stats ? `<div class="lg-club-stats">📊 ${esc(t.stats)}</div>` : ''}
                  <div class="lg-club-honors">🏆 ${esc(t.honors)}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    const cmpBtn = modalBody.querySelector('[data-push-mgr-cmp]');
    if (cmpBtn) {
      cmpBtn.addEventListener('click', () => pushToManagerCompare(cmpBtn.dataset.pushMgrCmp));
    }

    const bestXiPanel = modalBody.querySelector('#mgrBestXIPanel');
    const bestXiBtns = modalBody.querySelectorAll('[data-toggle-best-xi]');
    if (bestXiPanel && bestXiBtns.length) {
      const syncBestXiButtons = (isOpen) => {
        const barBtn = modalBody.querySelector('.mgr-bestxi-toggle-bar');
        const leftBtn = modalBody.querySelector('.mgr-bestxi-left-btn');
        const ctaLbl = modalBody.querySelector('[data-bestxi-cta-label]');
        if (barBtn) {
          barBtn.classList.toggle('is-open', isOpen);
          barBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        if (leftBtn) {
          leftBtn.innerHTML = isOpen ? '⚽ Ẩn Đội hình mạnh nhất sự nghiệp' : '⚽ Mở Đội hình mạnh nhất sự nghiệp';
        }
        if (ctaLbl && m.bestXI) {
          ctaLbl.textContent = isOpen ? 'Thu gọn sân cỏ ▴' : `Xem sơ đồ ${m.bestXI.formation} ▾`;
        }
      };
      bestXiBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const wantScroll = btn.dataset.toggleBestXi === 'scroll';
          const wasHidden = bestXiPanel.classList.contains('hidden');
          const nextOpen = wantScroll ? (wasHidden ? true : false) : wasHidden;
          bestXiPanel.classList.toggle('hidden', !nextOpen);
          syncBestXiButtons(nextOpen);
          if (nextOpen && wantScroll) {
            bestXiPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      });
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    syncUrl();

    if (typeof window.updatePlayerNav === 'function') {
      window.updatePlayerNav(modal, curList.map((x) => x.name), idx, (delta) => {
        openManager(curList[(idx + delta + curList.length) % curList.length].id);
      }, 'HLV');
    }
    modal.scrollTop = 0;
    if (panel) panel.scrollTop = 0;
  }

  // Ấn ra ngoài khung để đóng modal (không dùng nút đóng thừa)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const filtered = getFiltered();
      const curList = filtered.some((x) => x.id === state.activeId) ? filtered : managers;
      const idx = curList.findIndex((x) => x.id === state.activeId);
      if (idx < 0) return;
      const next = curList[(idx + (e.key === 'ArrowRight' ? 1 : -1) + curList.length) % curList.length];
      openManager(next.id);
    }
  });

  function renderCompareSection() {
    if (!state.showCompare) return '';
    const a = byId.get(state.cmpA) || managers[0];
    const b = byId.get(state.cmpB) || managers[1];
    const rows = [
      { label: '🏆 Tổng danh hiệu chính thức', va: a.trophies, vb: b.trophies, da: `${a.trophies} cúp`, db: `${b.trophies} cúp` },
      { label: '⭐ Cúp C1 / Champions League / Libertadores', va: a.uclTitles, vb: b.uclTitles, da: `${a.uclTitles}`, db: `${b.uclTitles}` },
      { label: '🥇 Chức Vô địch Quốc gia (League)', va: a.leagueTitles, vb: b.leagueTitles, da: `${a.leagueTitles}`, db: `${b.leagueTitles}` },
      { label: '🌍 FIFA World Cup & Cúp Châu lục ĐTQG', va: (a.worldCupTitles * 2) + a.continentalNtTitles, vb: (b.worldCupTitles * 2) + b.continentalNtTitles, da: `${a.worldCupTitles} WC · ${a.continentalNtTitles} Châu lục`, db: `${b.worldCupTitles} WC · ${b.continentalNtTitles} Châu lục` },
      { label: '📊 Số trận cầm quân chuyên nghiệp', va: a.matches, vb: b.matches, da: `${Number(a.matches).toLocaleString('vi-VN')}+`, db: `${Number(b.matches).toLocaleString('vi-VN')}+` },
      { label: '🔥 Tỷ lệ chiến thắng trung bình', va: parseWinPct(a.winRate), vb: parseWinPct(b.winRate), da: a.winRate, db: b.winRate }
    ];

    const optsHtml = (selectedId) =>
      [...managers]
        .sort((x, y) => y.trophies - x.trophies)
        .map((m) => `<option value="${esc(m.id)}" ${m.id === selectedId ? 'selected' : ''}>${esc(m.name)} (${m.trophies} 🏆 · ${esc(m.countryVi)})</option>`)
        .join('');

    return `
      <div class="mgr-compare-arena" id="mgrCompareArena">
        <div class="mgr-cmp-top">
          <div>
            <span class="eyebrow">⚖ BÀN CÂN CHIẾN LƯỢC GIA</span>
            <h3>So Sánh Trực Diện Hai Huấn Luyện Viên Huyền Thoại</h3>
          </div>
          <div class="mgr-cmp-controls">
            <select id="mgrCmpSelectA" class="fifa-select">${optsHtml(a.id)}</select>
            <span class="mgr-vs-pill">VS</span>
            <select id="mgrCmpSelectB" class="fifa-select">${optsHtml(b.id)}</select>
          </div>
        </div>

        <div class="mgr-cmp-grid">
          <div class="mgr-cmp-fighter" data-open-manager="${esc(a.id)}">
            <img src="assets/managers/${esc(a.id)}.webp?v=20261216m14" alt="${esc(a.name)}" loading="lazy" />
            <div>
              <small>${flagImg(a.countryCode, a.countryVi)} ${esc(a.countryVi)} · ${esc(a.activeYears)}</small>
              <h4>${esc(a.name)}</h4>
              <span class="mgr-tactic-tag">🧠 ${esc(a.formation)} · ${esc(a.styleTag)}</span>
            </div>
          </div>

          <div class="mgr-cmp-bars">
            ${rows.map((r) => {
              const sum = (r.va + r.vb) || 1;
              const pctA = r.va === 0 && r.vb === 0 ? 50 : Math.max(8, Math.min(92, Math.round((r.va / sum) * 100)));
              const winA = r.va > r.vb;
              const winB = r.vb > r.va;
              return `
                <div class="mgr-bar-row">
                  <div class="mgr-bar-vals">
                    <strong class="${winA ? 'is-lead' : ''}">${esc(r.da)}</strong>
                    <span>${esc(r.label)}</span>
                    <strong class="${winB ? 'is-lead' : ''}">${esc(r.db)}</strong>
                  </div>
                  <div class="mgr-bar-track">
                    <div class="mgr-bar-a ${winA ? 'is-lead' : ''}" style="width:${pctA}%"></div>
                    <div class="mgr-bar-b ${winB ? 'is-lead' : ''}" style="width:${100 - pctA}%"></div>
                  </div>
                </div>`;
            }).join('')}
          </div>

          <div class="mgr-cmp-fighter right" data-open-manager="${esc(b.id)}">
            <img src="assets/managers/${esc(b.id)}.webp?v=20261216m14" alt="${esc(b.name)}" loading="lazy" />
            <div>
              <small>${flagImg(b.countryCode, b.countryVi)} ${esc(b.countryVi)} · ${esc(b.activeYears)}</small>
              <h4>${esc(b.name)}</h4>
              <span class="mgr-tactic-tag">🧠 ${esc(b.formation)} · ${esc(b.styleTag)}</span>
            </div>
          </div>
        </div>
      </div>`;
  }

  function render() {
    const filtered = getFiltered();
    const totalTrophies = managers.reduce((s, m) => s + (m.trophies || 0), 0);
    const totalC1 = managers.reduce((s, m) => s + (m.uclTitles || 0), 0);
    const totalWC = managers.reduce((s, m) => s + (m.worldCupTitles || 0), 0);
    const top10 = [...managers].sort((a, b) => b.trophies - a.trophies).slice(0, 10);

    root.innerHTML = `
      <div class="lg-stats-bar mgr-stats-bar">
        <div class="lg-stat-pill">👔 <strong>${managers.length}</strong> Chiến lược gia Vĩ đại</div>
        <div class="lg-stat-pill">🏆 <strong>${totalTrophies}</strong> Danh hiệu Chính thức</div>
        <div class="lg-stat-pill">⭐ <strong>${totalC1}</strong> Cúp C1 / Libertadores</div>
        <div class="lg-stat-pill">🌍 <strong>${totalWC}</strong> Cúp Vàng FIFA World Cup</div>
        <button type="button" class="btn-gold btn-sm mgr-toggle-cmp-btn" id="mgrToggleCmpBtn">
          ${state.showCompare ? '✕ Ẩn bàn cân So sánh HLV' : '⚖ So sánh Trực diện HLV vs HLV'}
        </button>
      </div>

      ${renderCompareSection()}

      <div class="ch-leaderboard mgr-podium-box">
        <div class="ch-lb-head">
          <strong>👑 Bảng Vàng Top 10 HLV Giàu Thành Tích Nhất Lịch Sử Bóng Đá Thế Giới</strong>
          <small class="muted">(Bấm vào HLV bất kỳ để xem hồ sơ chiến thuật &amp; trọn bộ danh hiệu)</small>
        </div>
        <div class="ch-leaders-row">
          ${top10.map((m, i) => `
            <button type="button" class="ch-leader-chip mgr-podium-chip" data-open-manager="${esc(m.id)}">
              <span class="mgr-rank-no">#${i + 1}</span>
              ${flagImg(m.countryCode, m.countryVi)}
              <span>${esc(m.name)}</span>
              <strong>${m.trophies} 🏆</strong>
            </button>`).join('')}
        </div>
      </div>

      <div class="lg-toolbar mgr-toolbar">
        <div class="lg-toolbar-row">
          <div class="search-box lg-search">
            <span class="search-icon">🔍</span>
            <input type="text" id="mgrSearchInput" value="${esc(state.query)}" placeholder="Tìm HLV, CLB, ĐTQG, sơ đồ (Ferguson, Pep, Ancelotti, Park Hang-seo, Tiki-Taka, 4-3-3...)" autocomplete="off" />
          </div>
          <div class="filter-group" id="mgrScopeFilters">
            <button class="chip ${state.scope === 'ALL' ? 'active' : ''}" data-mscope="ALL">🌍 Tất cả (${managers.length})</button>
            <button class="chip ${state.scope === 'club' ? 'active' : ''}" data-mscope="club">🏟 Đế chế CLB</button>
            <button class="chip ${state.scope === 'national' ? 'active' : ''}" data-mscope="national">🏳 Vinh quang ĐTQG</button>
            <button class="chip ${state.scope === 'ucl' ? 'active' : ''}" data-mscope="ucl">⭐ Vô địch C1 / Libertadores</button>
            <button class="chip ${state.scope === 'wc' ? 'active' : ''}" data-mscope="wc">🏆 Vô địch World Cup</button>
          </div>
        </div>

        <div class="lg-toolbar-row sub">
          <div class="filter-group" id="mgrEraFilters">
            <button class="chip sm ${state.era === 'ALL' ? 'active' : ''}" data-mera="ALL">Mọi thời đại</button>
            <button class="chip sm ${state.era === 'classic' ? 'active' : ''}" data-mera="classic">Kinh điển (1930–1979)</button>
            <button class="chip sm ${state.era === 'golden' ? 'active' : ''}" data-mera="golden">Hoàng kim (1980–1999)</button>
            <button class="chip sm ${state.era === 'modern' ? 'active' : ''}" data-mera="modern">Hiện đại (2000–2014)</button>
            <button class="chip sm ${state.era === 'contemporary' ? 'active' : ''}" data-mera="contemporary">Đương đại (2015–2026)</button>
          </div>
          <div class="mode-seg" id="mgrSortSeg">
            <button class="seg-btn ${state.sort === 'trophies' ? 'active' : ''}" data-msort="trophies">↓ Nhiều cúp nhất</button>
            <button class="seg-btn ${state.sort === 'ucl' ? 'active' : ''}" data-msort="ucl">⭐ Cúp C1</button>
            <button class="seg-btn ${state.sort === 'winrate' ? 'active' : ''}" data-msort="winrate">🔥 Tỷ lệ thắng</button>
            <button class="seg-btn ${state.sort === 'name' ? 'active' : ''}" data-msort="name">A → Z</button>
          </div>
        </div>
      </div>

      ${filtered.length ? `
        <div class="lg-grid mgr-grid" id="mgrGrid">
          ${filtered.map((m) => {
            const teamSummary = (m.teams || []).map((t) => t.name).join(' · ');
            const specialBadge = m.worldCupTitles > 0
              ? `🌍 ${m.worldCupTitles}× World Cup`
              : m.uclTitles > 0
                ? `⭐ ${m.uclTitles}× C1 / Libertadores`
                : m.continentalNtTitles > 0
                  ? `🏅 ${m.continentalNtTitles}× Cúp Châu lục/KV`
                  : '';
            return `
              <article class="lg-card mgr-card" data-open-manager="${esc(m.id)}" title="Xem hồ sơ chiến lược gia · ${esc(m.name)}">
                <div class="lg-card-media">
                  <img class="lg-card-photo" src="assets/managers/${esc(m.id)}.webp?v=20261216m14" alt="${esc(m.name)}" loading="lazy" onerror="this.style.opacity='0.15'" />
                  <div class="lg-card-vignette"></div>
                  <div class="lg-card-top">
                    <span class="lg-pos-badge mgr-form-badge">🧠 ${esc(m.formation.split('/')[0].trim())}</span>
                    <span class="lg-card-num mgr-card-trophies" title="Tổng danh hiệu chính thức">🏆 ${m.trophies}</span>
                  </div>
                  ${specialBadge ? `<span class="lg-bdor-tag">${esc(specialBadge)}</span>` : ''}
                  <div class="lg-card-head-overlay">
                    <div class="lg-card-country">${flagImg(m.countryCode, m.countryVi)} <span>${esc(m.countryVi)}</span> · <span>${esc(m.activeYears)}</span></div>
                    <h3>${esc(m.name)}</h3>
                    <small>${esc(m.nickname)}</small>
                  </div>
                </div>
                <div class="lg-card-body">
                  <div class="lg-card-clubs" title="${esc(teamSummary)}">🏟 ${esc(teamSummary)}</div>
                  <div class="lg-card-nt">📊 <strong>${Number(m.matches || 0).toLocaleString('vi-VN')}+</strong> trận · Thắng <strong>${esc(m.winRate)}</strong>${m.leagueTitles ? ` · <strong>${m.leagueTitles}</strong> VĐQG` : ''}</div>
                  <p class="lg-card-hon">⚡ ${esc(m.styleTag)}</p>
                  <div class="lg-card-foot">
                    <span class="lg-era-tag">${esc(SCOPE_LABEL[m.scope] || 'HLV')}</span>
                    <span class="lg-open-cue">Hồ sơ &amp; Chiến thuật</span>
                  </div>
                </div>
              </article>`;
          }).join('')}
        </div>` : `
        <div class="empty-state">
          <h3>Không tìm thấy huấn luyện viên phù hợp</h3>
          <p class="muted">Hãy thử xóa từ khóa hoặc đổi bộ lọc giai đoạn / danh hiệu.</p>
        </div>`}
    `;

    // Wire interactions
    const sInp = root.querySelector('#mgrSearchInput');
    if (sInp) {
      sInp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.query = e.target.value;
        render();
        const ni = root.querySelector('#mgrSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }

    root.querySelector('#mgrToggleCmpBtn')?.addEventListener('click', () => {
      state.showCompare = !state.showCompare;
      render();
    });

    root.querySelector('#mgrCmpSelectA')?.addEventListener('change', (e) => {
      state.cmpA = e.target.value;
      render();
    });

    root.querySelector('#mgrCmpSelectB')?.addEventListener('change', (e) => {
      state.cmpB = e.target.value;
      render();
    });

    root.querySelector('#mgrScopeFilters')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mscope]');
      if (!b) return;
      state.scope = b.dataset.mscope;
      render();
    });

    root.querySelector('#mgrEraFilters')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mera]');
      if (!b) return;
      state.era = b.dataset.mera;
      render();
    });

    root.querySelector('#mgrSortSeg')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-msort]');
      if (!b) return;
      state.sort = b.dataset.msort;
      render();
    });

    root.querySelectorAll('[data-open-manager]').forEach((el) => {
      el.addEventListener('click', () => openManager(el.dataset.openManager));
    });
  }

  window.__applyManagersUrl = (sp) => {
    const id = sp.get('id') || '';
    render();
    if (id && byId.has(id)) openManager(id);
  };

  render();
})();
