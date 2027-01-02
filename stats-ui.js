// ============================================================================
// TRANG VUA PHÁ LƯỚI, VUA KIẾN TẠO & KỶ LỤC LỊCH SỬ BÓNG ĐÁ — FOOTBALL HERITAGE
// - Chế độ 1: Vua Phá Lưới & Vua Kiến Tạo theo từng mùa / kỳ giải (15 giải, Live 26/27)
// - Chế độ 2: Top Ghi Bàn & Top Kiến Tạo mọi thời đại (13 Bảng Kỷ Lục Lịch Sử)
// - 100% cầu thủ có ảnh chân dung & cửa sổ hồ sơ chi tiết 2 cột ngay tại chỗ
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('statsApp');
  if (!root) return;

  const COMPS = window.STATS_SEASON_COMPETITIONS || [];
  const BOARDS = window.STATS_ALLTIME_BOARDS || [];
  const IMG_V = '11';

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().trim();
  const flagImg = (code) => code ? `<img class="lg-flag" src="assets/fifa/flags/${esc(code)}.webp" alt="" loading="lazy" onerror="this.style.display='none'" />` : '';
  const clubHtml = (name) => (window.renderClubNamesWithLogos ? window.renderClubNamesWithLogos(name) : esc(name));

  // Hợp nhất toàn bộ kho hồ sơ cầu thủ (Legends + Ballon d'Or + Puskás + Extra Awards + Stats Profiles)
  const profileById = new Map();
  const profileByNormName = new Map();
  const statsProfs = window.STATS_EXTRA_PROFILES || {};
  const extraProfs = window.EXTRA_AWARD_PROFILES || {};

  for (const src of [
    window.LEGENDS_DATA,
    window.BALLONDOR_EXTRA_PROFILES,
    window.PUSKAS_EXTRA_PROFILES,
    Object.values(extraProfs),
    Object.values(statsProfs)
  ]) {
    for (const p of src || []) {
      if (!p || !p.id) continue;
      if (!profileById.has(p.id)) profileById.set(p.id, p);
      profileByNormName.set(norm(p.name), p);
    }
  }

  function findProfile(id, name) {
    if (id && profileById.has(id)) return profileById.get(id);
    if (name && profileByNormName.has(norm(name))) return profileByNormName.get(norm(name));
    return null;
  }

  function resolvePhoto(id) {
    if (!id) return '';
    if (statsProfs[id]) return `assets/stats-players/${id}.webp?v=${IMG_V}`;
    if (extraProfs[id]) return `assets/awards-players/${id}.webp?v=${IMG_V}`;
    return `assets/legends/${id}.webp?v=${IMG_V}`;
  }

  // Trạng thái giao diện
  const st = {
    mode: 'seasons',        // 'seasons' | 'alltime'
    compId: 'worldcup',     // id trong COMPS
    boardId: 'world-career',// id trong BOARDS
    metric: 'both',         // 'both' | 'goals' | 'assists'
    query: ''
  };

  // Trạng thái điều hướng ‹ › trong modal cầu thủ
  let modalItems = [];
  let modalIdx = -1;

  function syncUrl(replace) {
    if (!window.__kitRouter) return;
    const params = { mode: st.mode };
    if (st.mode === 'seasons') params.comp = st.compId;
    else params.board = st.boardId;
    if (st.metric !== 'both') params.metric = st.metric;
    window.__kitRouter.setSubParams('stats', params, replace);
  }

  const POS_LABEL = { GK: '🧤 Thủ môn', DF: '🛡 Hậu vệ', MF: '⚙ Tiền vệ', FW: '⚡ Tiền đạo' };
  const ERA_LABEL = { '1930-1959': '1930 – 1959', '1950-1979': '1950 – 1979', '1980-1999': '1980 – 1999', '2000-2014': '2000 – 2014', '2015-2026': '2015 – 2026' };

  function ensureModal() {
    let modal = document.getElementById('statsPlayerModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'modal-backdrop hidden';
    modal.id = 'statsPlayerModal';
    modal.innerHTML = `
      <div class="modal-panel lg-modal">

        <div id="spModalBody"></div>
      </div>`;
    document.body.appendChild(modal);

    const closeModal = () => {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    };
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') stepModal(-1);
      else if (e.key === 'ArrowRight') stepModal(1);
    });
    return modal;
  }

  function stepModal(delta) {
    if (modalItems.length < 2) return;
    modalIdx = (modalIdx + delta + modalItems.length) % modalItems.length;
    renderModalItem(modalItems[modalIdx]);
  }

  function openPlayerModal(items, idx) {
    modalItems = items || [];
    modalIdx = Math.max(0, Math.min(idx || 0, modalItems.length - 1));
    if (!modalItems[modalIdx]) return;
    const modal = ensureModal();
    renderModalItem(modalItems[modalIdx]);
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function renderModalItem(item) {
    const modal = ensureModal();
    window.updatePlayerNav(modal, modalItems.map(({entry, period}, i) =>
      (period || '#' + (i + 1)) + ' · ' + entry.name), modalIdx, stepModal);
    const entry = item.entry;
    const ctx = item.ctx || {};
    const p = findProfile(entry.id, entry.name);
    const photo = resolvePhoto(entry.id);
    const nt = (p && p.nationalTeam) || {};
    const posCode = (p && p.pos) || 'FW';
    const shirtNum = (p && p.shirtNumber) || '—';
    const eraText = p ? (ERA_LABEL[p.era] || p.era || '') : '';
    const code = p?.countryCode || p?.code || entry.code || '';
    const nation = (p && p.countryVi) || entry.nation || '';
    const team = (nt.team || nation).replace(/^ĐT(?:QG)?\s+/i, '');
    const period = /\d{4}/.test(nt.period) ? nt.period : '';
    const honors = window.playerHonorLines(nt.honors, 'national');

    const body = modal.querySelector('#spModalBody');
    body.innerHTML = `
      ${ctx.badge ? `
      <div class="aw-modal-highlight" style="margin-bottom:16px;">
        <div class="aw-mh-top">
          <span class="aw-mh-badge">${esc(ctx.badge)}</span>
          ${ctx.metric ? `<span class="aw-mh-club">${esc(ctx.metric)}</span>` : ''}
        </div>
        ${ctx.note ? `<p class="aw-hs-note" style="margin:6px 0 0;">${esc(ctx.note)}</p>` : ''}
      </div>` : ''}
      <div class="lg-md-layout">
        <div class="lg-md-left">
          <div class="lg-md-photo-card">
            <img loading="lazy" class="lg-md-photo" src="${esc(photo)}" alt="${esc(entry.name)}" onerror="this.style.opacity='0.15'" />
            <div class="lg-md-num-badge" title="Số áo biểu tượng"><span>#</span><strong>${esc(shirtNum)}</strong></div>
            <span class="lg-md-pos-pill pos-${esc(posCode)}">${esc(POS_LABEL[posCode] || (p && p.posVi) || '')}</span>
            ${p && p.ballonDor > 0 ? `<span class="lg-md-bdor-pill">🏆 ${p.ballonDor} Quả bóng Vàng</span>` : ''}
          </div>

          <div class="lg-md-shirt-box">
            <div class="lg-md-shirt-head">
              <span class="lg-jersey-emblem"><span>#${esc(shirtNum)}</span></span>
              <div>
                <strong>Số áo gắn liền: #${esc(shirtNum)}</strong>
                ${p && p.altNumbers && p.altNumbers.length ? `<small>Số áo khác từng mặc: ${p.altNumbers.map((n) => `#${esc(n)}`).join(', ')}</small>` : '<small>Số áo biểu tượng trong sự nghiệp</small>'}
              </div>
            </div>
            <p>${esc((p && p.shirtNote) || `Số áo gắn liền với sự nghiệp ghi bàn & kiến tạo của ${entry.name}.`)}</p>
          </div>

          <div class="lg-md-info-card">
            <h4>📋 Thông tin cá nhân</h4>
            <dl class="lg-dl">
              <div><dt>Tên đầy đủ</dt><dd>${esc((p && p.fullName) || entry.name)}</dd></div>
              <div><dt>Quốc tịch</dt><dd>${flagImg(code)} <strong>${esc(nation)}</strong></dd></div>
              <div><dt>Ngày sinh</dt><dd>${esc((p && p.born) || '—')}</dd></div>
              ${p && p.died ? `<div><dt>Qua đời</dt><dd>${esc(p.died)}</dd></div>` : ''}
              <div><dt>Vị trí</dt><dd>${esc((p && p.posVi) || POS_LABEL[posCode] || '—')}</dd></div>
              <div><dt>Chiều cao</dt><dd>${esc((p && p.height) || '—')}</dd></div>
              <div><dt>Chân thuận</dt><dd>${esc((p && p.foot) || '—')}</dd></div>
            </dl>
          </div>
        </div>

        <div class="lg-md-right">
          <div class="lg-md-header">
            <div class="lg-md-eyebrow">${flagImg(code)} <span>${esc(nation.toUpperCase())}</span>${eraText ? ` · <span>${esc(eraText)}</span>` : ''}</div>
            <h2>${esc(entry.name)}</h2>
            ${p && p.nickname ? `<div class="lg-md-nick">✨ ${esc(p.nickname)}</div>` : ''}
          </div>

          ${p && p.quote ? `<blockquote class="lg-md-quote">${esc(p.quote)}</blockquote>` : ''}

          <div class="lg-md-sec">
            <h3>📖 Tiểu sử &amp; Di sản sân cỏ</h3>
            <p class="lg-md-bio">${esc((p && p.bio) || entry.extra || '')}</p>
          </div>

          ${p && p.individualHonors && p.individualHonors.length ? `
            <div class="lg-md-sec">
              <h3>🏅 Thành tích cá nhân nổi bật</h3>
              <ul class="lg-honors-list">${window.playerHonorLines(p.individualHonors).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
            </div>` : ''}

          ${p && p.clubs && p.clubs.length ? `
            <div class="lg-md-sec">
              <h3>🏟 Sự nghiệp &amp; Thành tích Câu lạc bộ</h3>
              <div class="lg-clubs-list">
                ${p.clubs.map((cl) => `
                  <div class="lg-club-item">
                    <div class="lg-club-top">
                      <span class="lg-club-names">${clubHtml(cl.name)}</span>
                      <span class="lg-club-period">${esc(cl.period)}</span>
                    </div>
                    ${cl.stats ? `<div class="lg-club-stats">📊 ${esc(cl.stats)}</div>` : ''}
                    ${window.playerHonorLines(cl.honors, 'club').map(h => `<div class="lg-club-honors">🏆 ${esc(h)}</div>`).join('')}
                  </div>`).join('')}
              </div>
            </div>` : ''}

          ${p?.nationalTeam ? `
            <div class="lg-md-sec st-national">
              <h3>🏳 Sự nghiệp &amp; Thành tích Đội tuyển Quốc gia</h3>
              <div class="lg-nt-card">
                <div class="lg-nt-top">
                  <div class="lg-nt-name">
                    ${flagImg(code)} <strong>ĐTQG ${esc(team)}</strong>
                    ${period ? `<span class="muted">(${esc(period)})</span>` : ''}
                  </div>
                  <div class="lg-nt-kpis">
                    <span><strong>${esc(String(nt.caps ?? '—'))}</strong> trận</span>
                    <span><strong>${esc(String(nt.goals ?? '—'))}</strong> bàn thắng</span>
                  </div>
                </div>
                ${honors.length ? `<ul class="lg-honors-list nt">${honors.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
              </div>
            </div>` : ''}
        </div>
      </div>`;
  }

  // ==========================================================================
  // RENDER RANKED LIST (CHO LIVE 26/27 & KỶ LỤC MỌI THỜI ĐẠI)
  // ==========================================================================
  const profileCue = '<span class="lg-open-cue st-profile-cue">Xem hồ sơ chi tiết</span>';

  function renderRankList(list, type, listKey, showPodium) {
    const isGoal = type === 'goals';
    const unit = isGoal ? 'bàn' : 'kiến tạo';
    const icon = isGoal ? '⚽' : '🎯';
    const maxVal = list.length ? Math.max(...list.map((r) => Number(r.val) || 1)) : 1;

    let podiumHtml = '';
    if (showPodium && list.length >= 3) {
      const top3 = [list[1], list[0], list[2]];
      const ranks = [2, 1, 3];
      const medals = ['🥈', '🥇', '🥉'];
      podiumHtml = `
        <div class="st-podium">
          ${top3.map((r, i) => {
            const origIdx = ranks[i] - 1;
            const rk = ranks[i];
            return `
              <button type="button" class="st-pod-card rank-${rk}" data-st-open="${esc(listKey)}" data-st-idx="${origIdx}">
                <span class="st-pod-medal">${medals[i]} #${rk}</span>
                <div class="st-pod-img-wrap">
                  <img src="${esc(resolvePhoto(r.id))}" alt="${esc(r.name)}" loading="lazy" />
                </div>
                <strong>${esc(r.name)}</strong>
                <div class="st-pod-sub">${flagImg(r.code)} ${esc(r.nation)}</div>
                <div class="st-pod-val ${isGoal ? 'goal' : 'assist'}">${icon} ${r.val} ${unit}</div>
                ${profileCue}
              </button>`;
          }).join('')}
        </div>`;
    }

    const rowsHtml = list.map((r, idx) => {
      const pct = Math.max(12, Math.round(((Number(r.val) || 0) / maxVal) * 100));
      const rkCls = idx === 0 ? 'r1' : idx === 1 ? 'r2' : idx === 2 ? 'r3' : '';
      return `
        <article class="st-rank-row ${rkCls}" data-st-open="${esc(listKey)}" data-st-idx="${idx}" tabindex="0" role="button">
          <div class="st-rk-num ${rkCls}">#${idx + 1}</div>
          <img class="st-avatar" src="${esc(resolvePhoto(r.id))}" alt="${esc(r.name)}" loading="lazy" />
          <div class="st-rk-info">
            <div class="st-rk-name">
              <strong>${esc(r.name)}</strong>
              <span class="st-rk-nat">${flagImg(r.code)} ${esc(r.nation)}</span>
            </div>
            <div class="st-rk-team">${clubHtml(r.team)}</div>
            ${r.extra ? `<div class="st-rk-note">${esc(r.extra)}</div>` : ''}
            <div class="st-bar-track"><div class="st-bar-fill ${isGoal ? 'goal' : 'assist'}" style="width:${pct}%"></div></div>
            ${profileCue}
          </div>
          <div class="st-val-pill ${isGoal ? 'goal' : 'assist'}">
            <strong>${r.val}</strong>
            <span>${unit}</span>
          </div>
        </article>`;
    }).join('');

    return podiumHtml + `<div class="st-rank-list">${rowsHtml || '<p class="muted" style="padding:18px;text-align:center;">Không tìm thấy cầu thủ phù hợp.</p>'}</div>`;
  }

  // ==========================================================================
  // RENDER CHÍNH
  // ==========================================================================
  async function refreshCareer(board) {
    if (!board || Date.now() < board.nextCheck || document.hidden) return;
    board.nextCheck = Date.now() + 60000;
    try {
      const data = await (await fetch('/api/career-goals?board=' + encodeURIComponent(board.id), {cache: 'no-store'})).json();
      if (!data.goals) throw Error();
      for (const row of board.goals) {
        if (data.goals[row.id] && row.val !== data.goals[row.id]) { row.val = data.goals[row.id]; row.extra = ''; }
      }
      board.goals.sort((a,b) => b.val - a.val);
      board.source = data.url;
      board.live = data.liveChecked;
      board.status = (data.stale ? 'Dữ liệu lưu lần trước' : 'Đã đối chiếu') + ' ' + Object.keys(data.goals).length + '/' + board.goals.length
        + ' cầu thủ' + (data.checked ? ' · ' + new Date(data.checked).toLocaleString('vi-VN') : '');
    } catch {
      board.status = 'Không thể đồng bộ · đang dùng số liệu đã lưu';
    }
    if (st.mode === 'alltime' && st.boardId === board.id) {
      const input = document.activeElement;
      render();
      if (input?.id === 'stSearchInput') {
        const field = document.getElementById('stSearchInput');
        field?.focus({ preventScroll: true });
        field?.setSelectionRange(input.selectionStart, input.selectionEnd);
      }
    }
  }
  setInterval(() => {
    if (st.mode === 'alltime')
      refreshCareer(BOARDS.find(b => b.id === st.boardId));
  }, 5000);

  function render() {
    const nq = norm(st.query);
    const clickRegistry = {}; // listKey -> array of { entry, ctx }

    let bodyHtml = '';

    if (st.mode === 'seasons') {
      const comp = COMPS.find((c) => c.id === st.compId) || COMPS[0];
      const ntComps = COMPS.filter((c) => c.group === 'nt');
      const clubComps = COMPS.filter((c) => c.group === 'club');

      // Filter live & seasons by search query
      const matchEntry = (e, seasonStr) => !nq || norm(`${e.name} ${e.nation} ${e.team} ${e.extra} ${seasonStr || ''}`).includes(nq);

      const liveScorers = (comp.liveScorers || []).filter((e) => matchEntry(e, comp.liveSeason));
      const liveAssisters = (comp.liveAssisters || []).filter((e) => matchEntry(e, comp.liveSeason));
      const filteredSeasons = (comp.seasons || []).filter((row) =>
        !nq || matchEntry(row.scorer, `${row.s} ${row.host || ''}`) || matchEntry(row.assister, `${row.s} ${row.host || ''}`)
      );

      // Register click targets
      clickRegistry.liveGoals = liveScorers.map((e, i) => ({
        entry: e,
        ctx: { badge: `🔴 #${i + 1} Ghi bàn · ${comp.short} ${comp.liveSeason}`, metric: `⚽ ${e.val} bàn thắng · ${e.team}`, note: e.extra }
      }));
      clickRegistry.liveAssists = liveAssisters.map((e, i) => ({
        entry: e,
        ctx: { badge: `🔴 #${i + 1} Kiến tạo · ${comp.short} ${comp.liveSeason}`, metric: `🎯 ${e.val} kiến tạo · ${e.team}`, note: e.extra }
      }));
      clickRegistry.seasonGoals = filteredSeasons.map((row) => ({
        entry: row.scorer, period: row.s,
        ctx: { badge: `⚽ Vua Phá Lưới · ${comp.short} ${row.s}`, metric: `⚽ ${row.scorer.val} bàn thắng · ${row.scorer.team}`, note: row.scorer.extra }
      }));
      clickRegistry.seasonAssists = filteredSeasons.map((row) => ({
        entry: row.assister, period: row.s,
        ctx: { badge: `🎯 Vua Kiến Tạo · ${comp.short} ${row.s}`, metric: `🎯 ${row.assister.val} kiến tạo · ${row.assister.team}`, note: row.assister.extra }
      }));

      const showG = st.metric === 'both' || st.metric === 'goals';
      const showA = st.metric === 'both' || st.metric === 'assists';

      bodyHtml = `
        <div class="st-comp-groups">
          <div class="st-comp-row">
            <span class="st-group-lbl">🌍 Giải ĐTQG:</span>
            <div class="st-pill-bar">
              ${ntComps.map((c) => `<button type="button" class="st-comp-pill ${c.id === comp.id ? 'active' : ''}" data-st-comp="${esc(c.id)}">${c.icon} ${esc(c.short)}</button>`).join('')}
            </div>
          </div>
          <div class="st-comp-row">
            <span class="st-group-lbl">🏟 Giải CLB (Live 26/27):</span>
            <div class="st-pill-bar">
              ${clubComps.map((c) => `<button type="button" class="st-comp-pill ${c.id === comp.id ? 'active' : ''}" data-st-comp="${esc(c.id)}">${c.icon} ${esc(c.short)}</button>`).join('')}
            </div>
          </div>
        </div>

        <div class="st-comp-banner">
          <div>
            <div class="st-banner-head">
              <h3>${comp.icon} ${esc(comp.name)}</h3>
              <span class="st-badge-pill">${esc(comp.badge)}</span>
            </div>
            <p class="muted">${esc(comp.desc)}</p>
          </div>
          <div class="mode-seg" id="stMetricSeg">
            <button type="button" class="seg-btn ${st.metric === 'both' ? 'active' : ''}" data-st-metric="both">⚡ Cả 2</button>
            <button type="button" class="seg-btn ${st.metric === 'goals' ? 'active' : ''}" data-st-metric="goals">⚽ Phá lưới</button>
            <button type="button" class="seg-btn ${st.metric === 'assists' ? 'active' : ''}" data-st-metric="assists">🎯 Kiến tạo</button>
          </div>
        </div>

        ${comp.liveSeason ? `
          <div class="st-live-box">
            <div class="st-live-head">
              <span class="st-live-dot"></span>
              <strong>MÙA GIẢI HIỆN TẠI: ${esc(comp.short)} ${esc(comp.liveSeason)}</strong>
              <span class="st-live-sub">Cập nhật dữ liệu mới nhất tháng 12/2026 · Nhấn vào cầu thủ để xem hồ sơ chi tiết</span>
            </div>
            <div class="st-dual-cols ${st.metric !== 'both' ? 'single' : ''}">
              ${showG ? `<div class="st-col-card"><h4 class="st-col-title goal">⚽ Top Ghi Bàn ${esc(comp.liveSeason)}</h4>${renderRankList(liveScorers, 'goals', 'liveGoals', false)}</div>` : ''}
              ${showA ? `<div class="st-col-card"><h4 class="st-col-title assist">🎯 Top Kiến Tạo ${esc(comp.liveSeason)}</h4>${renderRankList(liveAssisters, 'assists', 'liveAssists', false)}</div>` : ''}
            </div>
          </div>
        ` : ''}

        <div class="st-seasons-block">
          <div class="st-sec-title">
            <h4>📜 Lịch Sử Vua Phá Lưới &amp; Vua Kiến Tạo Các Kỳ / Mùa Giải (${filteredSeasons.length})</h4>
            <span class="muted">Nhấn vào bất kỳ cầu thủ nào để xem ảnh lớn, số áo &amp; hồ sơ sự nghiệp</span>
          </div>
          <div class="st-seasons-grid">
            ${filteredSeasons.map((row, idx) => `
              <div class="st-season-card">
                <div class="st-season-top">
                  <span class="st-yr-chip">${comp.icon} ${esc(row.s)}</span>
                  ${row.host ? `<span class="st-host-chip">📍 ${esc(row.host)}</span>` : `<span class="st-host-chip">${esc(comp.short)}</span>`}
                </div>
                <div class="st-season-pair ${st.metric !== 'both' ? 'single' : ''}">
                  ${showG ? `
                    <button type="button" class="st-player-tile goal" data-st-open="seasonGoals" data-st-idx="${idx}">
                      <div class="st-tile-role">⚽ VUA PHÁ LƯỚI</div>
                      <div class="st-tile-main">
                        <img class="st-avatar" src="${esc(resolvePhoto(row.scorer.id))}" alt="${esc(row.scorer.name)}" loading="lazy" />
                        <div class="st-tile-info">
                          <strong>${esc(row.scorer.name)}</strong>
                          <div class="st-tile-sub">${flagImg(row.scorer.code)} ${clubHtml(row.scorer.team)}</div>
                        </div>
                        <div class="st-val-pill goal"><strong>${row.scorer.val}</strong><span>bàn</span></div>
                      </div>
                      ${row.scorer.extra ? `<p class="st-tile-note">${esc(row.scorer.extra)}</p>` : ''}
                      ${profileCue}
                    </button>` : ''}
                  ${showA ? `
                    <button type="button" class="st-player-tile assist" data-st-open="seasonAssists" data-st-idx="${idx}">
                      <div class="st-tile-role">🎯 VUA KIẾN TẠO</div>
                      <div class="st-tile-main">
                        <img class="st-avatar" src="${esc(resolvePhoto(row.assister.id))}" alt="${esc(row.assister.name)}" loading="lazy" />
                        <div class="st-tile-info">
                          <strong>${esc(row.assister.name)}</strong>
                          <div class="st-tile-sub">${flagImg(row.assister.code)} ${clubHtml(row.assister.team)}</div>
                        </div>
                        <div class="st-val-pill assist"><strong>${row.assister.val}</strong><span>kiến tạo</span></div>
                      </div>
                      ${row.assister.extra ? `<p class="st-tile-note">${esc(row.assister.extra)}</p>` : ''}
                      ${profileCue}
                    </button>` : ''}
                </div>
              </div>
            `).join('') || '<p class="muted" style="padding:20px;text-align:center;">Không tìm thấy mùa giải hoặc cầu thủ phù hợp.</p>'}
          </div>
        </div>
      `;
    } else {
      // MODE 2: KỶ LỤC MỌI THỜI ĐẠI (ALL-TIME LEADERBOARDS)
      const board = BOARDS.find((b) => b.id === st.boardId) || BOARDS[0];
      refreshCareer(board);
      const filterRow = (r) => !nq || norm(`${r.name} ${r.nation} ${r.team} ${r.extra}`).includes(nq);
      const goalsList = (board.goals || []).filter(filterRow);
      const assistsList = (board.assists || []).filter(filterRow);

      clickRegistry.allGoals = goalsList.map((e, i) => ({
        entry: e,
        ctx: { badge: `👑 #${i + 1} Ghi bàn mọi thời đại · ${board.short}`, metric: `⚽ ${e.val} bàn thắng · ${e.team}`, note: e.extra }
      }));
      clickRegistry.allAssists = assistsList.map((e, i) => ({
        entry: e,
        ctx: { badge: `👑 #${i + 1} Kiến tạo mọi thời đại · ${board.short}`, metric: `🎯 ${e.val} kiến tạo · ${e.team}`, note: e.extra }
      }));

      const showG = st.metric === 'both' || st.metric === 'goals';
      const showA = st.metric === 'both' || st.metric === 'assists';

      bodyHtml = `
        <div class="st-comp-groups">
          <div class="st-comp-row">
            <span class="st-group-lbl">👑 Chọn Bảng Kỷ Lục Lịch Sử (13):</span>
            <div class="st-pill-bar">
              ${BOARDS.map((b) => `<button type="button" class="st-comp-pill ${b.id === board.id ? 'active' : ''}" data-st-board="${esc(b.id)}">${b.icon} ${esc(b.short)}</button>`).join('')}
            </div>
          </div>
        </div>

        <div class="st-comp-banner">
          <div>
            <div class="st-banner-head">
              <h3>${board.icon} Top Ghi Bàn &amp; Kiến Tạo Mọi Thời Đại — ${esc(board.name)}</h3>
              <span class="st-badge-pill">Bàn thắng</span>
            </div>
            <p class="muted">${esc(board.desc)}</p>
            <p class="muted">${esc(board.status || "Đang kiểm tra bàn thắng…")} ${board.source ? ` · <a href="${esc(board.source)}" target="_blank" rel="noopener">Bảng nguồn</a>` : ""} ${board.live ? ` · <a href="https://www.messivsronaldo.app/" target="_blank" rel="noopener">Messi & Ronaldo</a> · ${new Date(board.live).toLocaleTimeString("vi-VN")}` : ""}</p>
          </div>
          <div class="mode-seg" id="stMetricSeg">
            <button type="button" class="seg-btn ${st.metric === 'both' ? 'active' : ''}" data-st-metric="both">⚡ Song song</button>
            <button type="button" class="seg-btn ${st.metric === 'goals' ? 'active' : ''}" data-st-metric="goals">⚽ Top Ghi Bàn</button>
            <button type="button" class="seg-btn ${st.metric === 'assists' ? 'active' : ''}" data-st-metric="assists">🎯 Top Kiến Tạo</button>
          </div>
        </div>

        <div class="st-dual-cols ${st.metric !== 'both' ? 'single' : ''}">
          ${showG ? `
            <div class="st-col-card">
              <h4 class="st-col-title goal">⚽ Top Ghi Bàn Lịch Sử — ${esc(board.short)}</h4>
              ${renderRankList(goalsList, 'goals', 'allGoals', !nq)}
            </div>` : ''}
          ${showA ? `
            <div class="st-col-card">
              <h4 class="st-col-title assist">🎯 Top Kiến Tạo Lịch Sử — ${esc(board.short)}</h4>
              ${renderRankList(assistsList, 'assists', 'allAssists', !nq)}
            </div>` : ''}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="st-topbar">
        <div class="mode-seg" id="stModeSeg">
          <button type="button" class="seg-btn ${st.mode === 'seasons' ? 'active' : ''}" data-st-mode="seasons">🏆 Vua Phá Lưới &amp; Kiến Tạo Theo Mùa (Live 26/27)</button>
          <button type="button" class="seg-btn ${st.mode === 'alltime' ? 'active' : ''}" data-st-mode="alltime">👑 Top Ghi Bàn &amp; Kiến Tạo Mọi Thời Đại</button>
        </div>
        <div class="search-box st-search">
          <span class="search-icon">🔍</span>
          <input type="text" id="stSearchInput" value="${esc(st.query)}" placeholder="Tìm Mbappé, Messi, Haaland, Kane, Xuân Son, 2026..." autocomplete="off" />
        </div>
      </div>
      ${bodyHtml}
    `;

    // Events
    root.querySelector('#stModeSeg')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-st-mode]');
      if (!b || b.dataset.stMode === st.mode) return;
      st.mode = b.dataset.stMode;
      syncUrl(false);
      render();
    });

    root.querySelector('#stMetricSeg')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-st-metric]');
      if (!b || b.dataset.stMetric === st.metric) return;
      st.metric = b.dataset.stMetric;
      syncUrl(true);
      render();
    });

    root.querySelectorAll('[data-st-comp]').forEach((b) => b.addEventListener('click', () => {
      st.compId = b.dataset.stComp;
      syncUrl(false);
      render();
    }));

    root.querySelectorAll('[data-st-board]').forEach((b) => b.addEventListener('click', () => {
      st.boardId = b.dataset.stBoard;
      syncUrl(false);
      render();
    }));

    const inp = root.querySelector('#stSearchInput');
    if (inp) {
      inp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        st.query = e.target.value;
        render();
        const n = root.querySelector('#stSearchInput');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
    }

    root.querySelectorAll('[data-st-open]').forEach((el) => {
      const handler = () => {
        const key = el.dataset.stOpen;
        const idx = Number(el.dataset.stIdx);
        const list = clickRegistry[key] || [];
        if (list[idx]) openPlayerModal(list, idx);
      };
      el.addEventListener('click', handler);
      if (el.tagName !== 'BUTTON') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
        });
      }
    });
  }

  // Deep-link URL handler & global helper
  window.__applyStatsUrl = function (sp) {
    if (!sp) return;
    const m = sp.get('mode');
    if (m === 'seasons' || m === 'alltime') st.mode = m;
    const c = sp.get('comp');
    if (c && COMPS.some((x) => x.id === c)) st.compId = c;
    const b = sp.get('board');
    if (b && BOARDS.some((x) => x.id === b)) st.boardId = b;
    const mt = sp.get('metric');
    if (mt === 'both' || mt === 'goals' || mt === 'assists') st.metric = mt;
    render();
  };

  window.__openStatsPlayerById = function (playerId, customCtx) {
    const p = findProfile(playerId, '');
    if (!p) return;
    const ctx = customCtx || { badge: '🎯 Hồ sơ cầu thủ chi tiết', metric: p.nickname || p.posVi, note: '' };
    openPlayerModal([{ entry: { id: p.id, name: p.name, code: p.code, nation: p.countryVi, team: '', val: '', extra: p.bio }, ctx }], 0);
  };

  render();
})();
