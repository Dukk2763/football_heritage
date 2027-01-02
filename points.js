(() => {
  const { read, credit, store, bonuses, login } = window.FHWallet;
  const home = document.getElementById('dailyWallet');
  const LS_PARLAY_SLIP = 'fh_parlay_slip_v1';
  const esc = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const date = (t) => new Date(t).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  function toast(text) {
    const n = document.createElement('div');
    n.className = 'point-toast';
    n.setAttribute('role', 'status');
    n.textContent = text;
    (document.querySelector('dialog[open]') || document.body).append(n);
    setTimeout(() => n.remove(), 6000);
  }

  function loadSlip() {
    try {
      const arr = JSON.parse(localStorage.getItem(LS_PARLAY_SLIP) || '[]');
      return Array.isArray(arr) ? arr.filter((x) => x && x.league && x.id).slice(0, 4) : [];
    } catch (_) {
      return [];
    }
  }

  let parlaySlip = loadSlip();
  function saveSlip() {
    try { localStorage.setItem(LS_PARLAY_SLIP, JSON.stringify(parlaySlip)); } catch (_) {}
    window.dispatchEvent(new Event('wallet-change'));
  }

  function computeWalletStats(a) {
    const singles = Object.values(a.tickets || {});
    const parlays = Object.values(a.parlays || {});
    const allItems = [
      ...singles.map((t) => ({
        time: t.settled || t.start || 0,
        settled: Boolean(t.settled),
        won: Boolean(t.settled && (t.won ?? /Thắng|Đúng/i.test(t.result || ''))),
        stake: Number(t.stake) || 0,
        ret: Number(t.returnPoints) || 0,
        isParlay: false
      })),
      ...parlays.map((pl) => ({
        time: pl.settled || pl.created || 0,
        settled: Boolean(pl.settled),
        won: Boolean(pl.settled && pl.won),
        stake: Number(pl.stake) || 0,
        ret: Number(pl.returnPoints) || 0,
        isParlay: true
      }))
    ].sort((x, y) => x.time - y.time);

    let totalBets = allItems.length;
    let settledBets = 0, wonBets = 0, parlayWins = 0, curStreak = 0, bestStreak = 0, netProfit = 0;
    for (const it of allItems) {
      if (!it.settled) continue;
      settledBets++;
      if (it.won) {
        wonBets++;
        if (it.isParlay) parlayWins++;
        curStreak++;
        if (curStreak > bestStreak) bestStreak = curStreak;
        netProfit += (it.ret - it.stake);
      } else {
        curStreak = 0;
        netProfit -= it.stake;
      }
    }
    const winRate = settledBets > 0 ? Math.round((wonBets / settledBets) * 100) : 0;
    let badge = '';
    if ((wonBets >= 10 && winRate >= 58) || netProfit >= 300 || parlayWins >= 2) badge = 'Đại Kiện Tướng Sân Cỏ';
    else if (wonBets >= 5 || netProfit >= 120) badge = 'Chuyên Gia Đọc Trận';
    else if (wonBets >= 2) badge = 'Nhà Phân Tích Chiến Thuật';
    else if (totalBets >= 1) badge = 'Tân Binh Dự Đoán';
    return { totalBets, settledBets, wonBets, parlayWins, winRate, bestStreak, netProfit, badge };
  }

  window.getMyPredictorBadge = () => computeWalletStats(read()).badge;

  window.getMatchParlayInfo = (leagueId, eventId) => {
    const lid = String(leagueId), eid = String(eventId);
    const a = read();
    for (const pl of Object.values(a.parlays || {})) {
      const leg = (pl.legs || []).find((x) => String(x.league) === lid && String(x.id) === eid);
      if (leg) return { kind: 'placed', parlay: pl, leg };
    }
    const slipLeg = parlaySlip.find((x) => String(x.league) === lid && String(x.id) === eid);
    if (slipLeg) return { kind: 'slip', leg: slipLeg };
    return null;
  };

  function verdict(ticket) {
    if (!ticket.settled) return '<b class="prediction-state">Chờ kết quả</b>';
    const score = String(ticket.result || '').split(' · ')[0];
    const won = ticket.won ?? /Thắng|Đúng/i.test(ticket.result || '');
    return `<b class="prediction-state ${won ? 'correct' : 'wrong'}">${esc(score)} · ${won ? 'Đúng' : 'Sai'}</b>`;
  }

  function parlayVerdict(pl) {
    if (!pl.settled) return '<b class="prediction-state">Chờ đủ kết quả</b>';
    return `<b class="prediction-state ${pl.won ? 'correct' : 'wrong'}">${pl.won ? 'Thắng +' + pl.returnPoints + 'đ' : 'Trượt xiên'}</b>`;
  }

  // Modal BXH Cao Thủ Dự Đoán
  let lbModal = null;
  async function openLeaderboardModal() {
    if (!lbModal) {
      lbModal = document.createElement('div');
      lbModal.className = 'modal-backdrop hidden';
      lbModal.id = 'predictorLeaderboardModal';
      lbModal.innerHTML = `<div class="modal-panel lg-modal hc-modal plb-modal"><div id="predLbBody"></div></div>`;
      document.body.appendChild(lbModal);
      const closeLb = () => { lbModal.classList.add('hidden'); document.body.style.overflow = ''; };
      lbModal.addEventListener('click', (e) => { if (e.target === lbModal) closeLb(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lbModal.classList.contains('hidden')) closeLb(); });
    }
    const body = lbModal.querySelector('#predLbBody');
    const a = read();
    const myStats = computeWalletStats(a);
    const curAlias = a.alias || window.KitCommunity?.getUser?.()?.name || '';
    body.innerHTML = window.fhLoadingHtml
      ? window.fhLoadingHtml('Đang tải Bảng Xếp Hạng Cao Thủ Dự Đoán...', 'Đang tải dữ liệu', true)
      : '<div class="fh-loading-state is-compact"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang tải Bảng Xếp Hạng Cao Thủ Dự Đoán...</div></div>';
    lbModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    let rows = [];
    if (location.protocol.startsWith('http')) {
      try {
        const r = await fetch('/api/predictor-leaderboard', { cache: 'no-store' });
        const j = await r.json();
        if (j.ok && Array.isArray(j.items)) rows = j.items;
      } catch (_) {}
    }
    if (!rows.length) {
      rows = [
        { alias: curAlias || 'Bạn (Hồ sơ hiện tại)', isMe: true, wonBets: myStats.wonBets, settledBets: myStats.settledBets, parlayWins: myStats.parlayWins, winRate: myStats.winRate, bestStreak: myStats.bestStreak, netProfit: myStats.netProfit, points: a.points, badge: myStats.badge || 'Tân Binh Dự Đoán' }
      ];
    }

    body.innerHTML = `
      <div class="plb-wrap">
        <div class="plb-head">
          <div>
            <span class="eyebrow">ĐẤU TRƯỜNG DỰ ĐOÁN TRẬN ĐẤU &amp; VÉ XIÊN</span>
            <h2>Bảng Xếp Hạng Cao Thủ Dự Đoán</h2>
            <p class="muted">Xếp hạng dựa trên lợi nhuận điểm dự đoán, số vé đơn &amp; vé xiên thắng cuộc cùng chuỗi dự đoán chính xác dài nhất.</p>
          </div>
          <form id="plbAliasForm" class="plb-alias-form">
            <input type="text" id="plbAliasInput" value="${esc(curAlias)}" maxlength="26" placeholder="Đặt biệt danh lên BXH..." required />
            <button type="submit" class="btn-gold btn-xs">Lưu biệt danh</button>
          </form>
        </div>

        <div class="plb-my-strip">
          <div><small>THÀNH TÍCH CỦA BẠN</small><strong>${esc(curAlias || 'Người chơi khách')}</strong> ${myStats.badge ? `<span class="cm-pred-badge">${esc(myStats.badge)}</span>` : ''}</div>
          <div><small>THẮNG / ĐÃ CHỐT</small><strong>${myStats.wonBets} / ${myStats.settledBets} (${myStats.winRate}%)</strong></div>
          <div><small>THẮNG XIÊN</small><strong>${myStats.parlayWins} vé</strong></div>
          <div><small>CHUỖI ĐÚNG KỶ LỤC</small><strong>${myStats.bestStreak} trận</strong></div>
          <div><small>LỢI NHUẬN DỰ ĐOÁN</small><strong class="${myStats.netProfit >= 0 ? 'gold-text' : ''}">${myStats.netProfit >= 0 ? '+' : ''}${myStats.netProfit} điểm</strong></div>
        </div>

        <div class="mv-table-wrap plb-table-wrap">
          <table class="mv-table plb-table">
            <thead>
              <tr>
                <th class="plb-th-rank">Hạng</th>
                <th>Cao thủ dự đoán</th>
                <th>Danh hiệu</th>
                <th class="num">Thắng kèo</th>
                <th class="num">Tỉ lệ đúng</th>
                <th class="num">Thắng xiên</th>
                <th class="num">Chuỗi dài nhất</th>
                <th class="num">Lợi nhuận điểm</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((r, idx) => `
                <tr class="${r.isMe ? 'plb-me-row' : ''}">
                  <td class="plb-td-rank"><span class="plb-rank-pill rank-${idx + 1}">#${idx + 1}</span></td>
                  <td class="plb-td-alias"><strong>${esc(r.alias)}</strong>${r.isMe ? ' <span class="plb-you-tag">Bạn</span>' : ''}</td>
                  <td class="plb-td-badge"><span class="cm-pred-badge">${esc(r.badge || 'Nhà Phân Tích')}</span></td>
                  <td class="num"><strong>${r.wonBets}</strong> <span class="muted">/ ${r.settledBets}</span></td>
                  <td class="num">${r.winRate}%</td>
                  <td class="num">${r.parlayWins || 0}</td>
                  <td class="num">${r.bestStreak || 0} trận</td>
                  <td class="num"><strong class="${r.netProfit >= 0 ? 'gold-text' : 'plb-neg-pts'}">${r.netProfit >= 0 ? '+' : ''}${r.netProfit} đ</strong></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    body.querySelector('#plbAliasForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = body.querySelector('#plbAliasInput')?.value?.trim() || '';
      if (val.length < 2) return toast('Biệt danh cần ít nhất 2 ký tự.');
      if (window.FHGuest) {
        try {
          await FHGuest.action('set_alias', { alias: val });
          toast('Đã cập nhật biệt danh trên BXH Cao Thủ Dự Đoán!');
          openLeaderboardModal();
        } catch (err) { toast(err.message); }
      } else {
        const w = read();
        w.alias = val;
        store(w);
        toast('Đã lưu biệt danh dự đoán!');
        openLeaderboardModal();
      }
    });
  }

  function renderParlaySlipBox(a) {
    if (!parlaySlip.length) {
      return `
        <div class="parlay-mini-banner">
          <div>
            <strong>Dự Đoán Xiên 2–4 Trận (Nhận Thưởng Nhân Hệ Số + Bonus Tới +10%)</strong>
            <small class="muted">Mở bất kỳ trận sắp diễn ra bên dưới và bấm <b>+ Chọn vào Vé Xiên</b> ở từ 2 đến 4 trận để ghép kèo nhân hệ số lớn!</small>
          </div>
          <button type="button" class="btn-gold btn-xs" data-open-pred-lb="1">BXH Cao Thủ Dự Đoán</button>
        </div>`;
    }

    const prod = parlaySlip.reduce((acc, l) => acc * (Number(l.rate) || 1), 1);
    const bonusMul = parlaySlip.length === 4 ? 1.10 : parlaySlip.length === 3 ? 1.05 : 1.00;
    const bonusPct = parlaySlip.length === 4 ? 10 : parlaySlip.length === 3 ? 5 : 0;
    const combinedRate = Math.round(prod * bonusMul * 100) / 100;

    return `
      <div class="parlay-slip-card">
        <div class="parlay-slip-head">
          <div>
            <strong>Phiếu Dự Đoán Xiên Đang Ghép (${parlaySlip.length}/4 trận)</strong>
            ${bonusPct > 0 ? `<span class="tm-bet-pill is-won">+${bonusPct}% Thưởng Bonus Xiên ${parlaySlip.length}</span>` : '<small class="muted">Chọn từ 2 đến 4 trận để đặt vé xiên</small>'}
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <button type="button" class="btn-ghost btn-xs" data-open-pred-lb="1">BXH Cao Thủ Dự Đoán</button>
            <button type="button" class="btn-ghost btn-xs" data-clear-parlay-slip="1">Xóa phiếu</button>
          </div>
        </div>
        <div class="parlay-legs-list">
          ${parlaySlip.map((leg, idx) => `
            <div class="parlay-leg-chip">
              <div>
                <strong>${esc(leg.matchName)}</strong>
                <small>Chọn: <b>${esc(leg.pickName)}</b> · ×${leg.rate}</small>
              </div>
              <button type="button" class="parlay-leg-del" data-del-parlay-leg="${idx}" title="Bỏ trận này khỏi phiếu xiên">×</button>
            </div>`).join('')}
        </div>
        <div class="parlay-slip-foot">
          <div class="parlay-odds-summary">
            Tổng hệ số nhân: <strong class="gold-text">×${combinedRate}</strong> · Ví của bạn: <strong>${a.points} điểm</strong>
          </div>
          ${parlaySlip.length >= 2 ? `
            <form class="parlay-submit-form" data-parlay-form="1">
              <input type="number" name="stake" min="1" max="${Math.max(1, a.points)}" value="${Math.min(10, Math.max(1, a.points))}" placeholder="Số điểm" required />
              <button type="submit" class="btn-gold btn-xs">Đặt Vé Xiên ${parlaySlip.length} Trận (×${combinedRate})</button>
            </form>` : '<small class="gold-text">Hãy chọn thêm ít nhất 1 trận nữa để đủ điều kiện mở Vé Xiên (tối thiểu 2 trận).</small>'}
        </div>
      </div>`;
  }

  async function submitParlayBet(stakeVal) {
    const stake = Number(stakeVal);
    const a = read();
    if (!Number.isSafeInteger(stake) || stake < 1) return toast('Số điểm đặt vé xiên không hợp lệ.');
    if (stake > a.points) return toast('Không đủ điểm. Bạn còn ' + a.points + ' điểm.');
    if (parlaySlip.length < 2 || parlaySlip.length > 4) return toast('Vé xiên cần từ 2 đến 4 trận.');

    const prod = parlaySlip.reduce((acc, l) => acc * (Number(l.rate) || 1), 1);
    const bonusMul = parlaySlip.length === 4 ? 1.10 : parlaySlip.length === 3 ? 1.05 : 1.00;
    const combinedRate = Math.round(prod * bonusMul * 100) / 100;
    const estReturn = Math.round(stake * combinedRate);

    if (!confirm(`Đặt Vé Xiên ${parlaySlip.length} trận với ${stake} điểm (hệ số ×${combinedRate})? Nếu thắng tất cả nhận ${estReturn} điểm.`)) return;

    const placedLegs = parlaySlip.slice();
    if (window.FHGuest) {
      try {
        await FHGuest.action('parlay_predict', {
          stake,
          legs: placedLegs.map((l) => ({ league: l.league, id: String(l.id), pick: l.pick }))
        });
        parlaySlip = [];
        saveSlip();
        for (const l of placedLegs) {
          window.FHMatchFollow?.autoFollow?.(l.league, String(l.id), { matchName: l.matchName, start: l.start }, false);
        }
        toast(`Đã đặt thành công Vé Xiên (×${combinedRate}) & tự động theo dõi ${placedLegs.length} trận!`);
      } catch (err) {
        toast(err.message);
      }
      return;
    }

    const parlayId = 'pl_' + Date.now();
    a.parlays ??= {};
    a.parlays[parlayId] = {
      id: parlayId,
      created: Date.now(),
      stake,
      bonusPct: parlaySlip.length === 4 ? 10 : parlaySlip.length === 3 ? 5 : 0,
      combinedRate,
      returnPoints: estReturn,
      legs: parlaySlip.map((l) => ({
        league: l.league,
        id: String(l.id),
        start: l.start || Date.now() + 3600000,
        name: l.matchName,
        pick: l.pick,
        pickName: l.pickName,
        rate: l.rate
      }))
    };
    credit(a, -stake, `Dự đoán xiên ${placedLegs.length} trận (×${combinedRate})`);
    store(a);
    parlaySlip = [];
    saveSlip();
    for (const l of placedLegs) {
      window.FHMatchFollow?.autoFollow?.(l.league, String(l.id), { matchName: l.matchName, start: l.start }, false);
    }
    toast(`Đã đặt thành công Vé Xiên (×${combinedRate}) & tự động theo dõi ${placedLegs.length} trận!`);
  }

  function render() {
    const a = read(),
      day = ((a.streak || 1) - 1) % 7;
    const tickets = Object.values(a.tickets || {}).reverse();
    const parlays = Object.values(a.parlays || {}).reverse();
    const pending = tickets.filter((t) => !t.settled).length + parlays.filter((p) => !p.settled).length;
    const stats = computeWalletStats(a);

    const parlayRowsHtml = parlays.map((pl) => `
      <div class="prediction-row is-parlay-row">
        <span><strong>Vé Xiên ${pl.legs.length} Trận (×${pl.combinedRate})</strong><small>${pl.legs.map((l) => `${esc(l.name)}: ${esc(l.pickName)}${l.score ? ' (' + esc(l.score) + ')' : ''}`).join(' · ')}</small></span>
        <span>Đặt <b>${esc(pl.stake)} điểm</b><small>Thưởng tối đa ${esc(pl.returnPoints)} điểm</small></span>
        ${parlayVerdict(pl)}
      </div>`).join('');

    const singleRowsHtml = tickets.map((t, i) => `
      <button type="button" class="prediction-row" data-ticket-idx="${i}" title="Xem chi tiết trận đấu">
        <span><strong>${esc(t.name)}</strong><small>Đá lúc ${date(t.start)}</small></span>
        <span>Chọn <b>${esc(t.pickName)}</b><small>${esc(t.stake)} điểm × ${esc(t.rate)}</small></span>
        ${verdict(t)}
      </button>`).join('');

    const predictions = `<summary>Đã dự đoán · ${tickets.length} kèo đơn · ${parlays.length} vé xiên · ${pending} đang chờ${stats.badge ? ` · ${esc(stats.badge)}` : ''}</summary>
      <div class="prediction-list">${(parlayRowsHtml + singleRowsHtml) || '<p>Bạn chưa dự đoán trận nào.</p>'}</div>`;

    const livePredEl = document.getElementById('livePredictions');
    if (livePredEl) {
      const wasOpen = livePredEl.querySelector('details')?.open;
      livePredEl.innerHTML = `
        ${renderParlaySlipBox(a)}
        <details ${wasOpen ? 'open' : ''} style="margin-top:8px;">${predictions}</details>
      `;
    }

    if (home) {
      const opened = home.querySelector('details')?.open;
      home.innerHTML = `<section class="wallet-board"><div class="wallet-title"><h3>Điểm danh · ${a.streak || 1} ngày liên tiếp${stats.badge ? ` · <span class="cm-pred-badge">${esc(stats.badge)}</span>` : ''}</h3><strong>${a.points} điểm</strong></div>
  <div class="wallet-week">${bonuses.map((n, i) => `<div class="${i === day ? 'today' : i < day ? 'claimed' : ''}"><small>${i === day ? 'Hôm nay' : 'Ngày ' + (i + 1)}</small><b>+${n}</b>${i <= day ? '✓' : ' '}</div>`).join('')}</div>
  <div class="cp-line"><button class="gold" id="toPack">Mở pack ↗</button><button id="toLive">Dự đoán &amp; Cược xiên ↗</button><button type="button" data-open-pred-lb="1">BXH Cao Thủ Dự Đoán</button>${window.FHGuest && !window.FHGuest.signedIn ? '<button data-recovery>Mã khôi phục</button>' : ''}<small>Thưởng lặp lại sau 7 ngày. Bỏ lỡ một ngày sẽ bắt đầu lại.</small></div>
  <details ${opened ? 'open' : ''}>${predictions}</details></section>`;
      home.querySelector('#toPack').onclick = () => {
        window.__kitRouter.go('quiz');
        document.querySelector('[data-gmode="album"]').click();
      };
      home.querySelector('#toLive').onclick = () => window.__kitRouter.go('tournaments');
    }

    for (const panel of [home, livePredEl]) {
      if (!panel) continue;
      panel.querySelectorAll('[data-ticket-idx]').forEach((row) => {
        const t = tickets[Number(row.dataset.ticketIdx)];
        if (t) row.onclick = () => window.openTournamentMatch(t.league, t.id);
      });
      panel.querySelectorAll('[data-open-pred-lb]').forEach((btn) => {
        btn.onclick = () => openLeaderboardModal();
      });
      panel.querySelectorAll('[data-clear-parlay-slip]').forEach((btn) => {
        btn.onclick = () => { parlaySlip = []; saveSlip(); };
      });
      panel.querySelectorAll('[data-del-parlay-leg]').forEach((btn) => {
        btn.onclick = () => {
          parlaySlip.splice(Number(btn.dataset.delParlayLeg), 1);
          saveSlip();
        };
      });
      panel.querySelector('[data-parlay-form]')?.addEventListener('submit', (e) => {
        e.preventDefault();
        submitParlayBet(e.currentTarget.elements.stake.value);
      });
    }
  }

  const settling = new Set();
  function settle(key, d) {
    if (d?.state !== 'post' || /cancel|postpon|abandon|suspend|hoãn|hủy/i.test(d.statusText || '')) return;
    const a = read(),
      t = a.tickets?.[key];
    if (!t || t.settled || ![d.home?.score, d.away?.score].every((n) => /^\d+$/.test(String(n)))) return;
    if (t.ids.some((id, i) => id && [d.home, d.away][i].teamId && String([d.home, d.away][i].teamId) !== id))
      return;
    if (window.FHGuest) {
      if (settling.has(key)) return;
      settling.add(key);
      return FHGuest.action('settle', { league: t.league, id: t.id }).then((result) => toast(t.name + ' · ' + result))
        .catch(() => {}).finally(() => settling.delete(key));
    }
    const x = +d.home.score,
      y = +d.away.score,
      won = t.pick === (x > y ? 0 : x === y ? 1 : 2);
    t.settled = Date.now();
    t.won = won;
    t.result = x + '–' + y + ' · ' + (won ? 'Đúng' : 'Sai');
    credit(a, won ? t.returnPoints : 0, t.name + ' · ' + t.result);
    store(a);
    document.getElementById('fhAlbum')?.refresh?.();
    toast(t.name + ' · ' + t.result);
  }

  function settleLocalParlays() {
    const a = read();
    if (!a.parlays) return;
    let changed = false;
    for (const [plId, pl] of Object.entries(a.parlays)) {
      if (!pl || pl.settled) continue;
      let anyLost = false, allDone = true;
      for (const leg of (pl.legs || [])) {
        const lg = window.TOURNAMENTS_INITIAL_DATA?.leagues?.find((l) => l.id === leg.league);
        const m = lg?.results?.find((x) => String(x.id) === String(leg.id) && x.state === 'post');
        if (m && [m.home?.score, m.away?.score].every((n) => /^\d+$/.test(String(n)))) {
          const x = +m.home.score, y = +m.away.score, hit = leg.pick === (x > y ? 0 : x === y ? 1 : 2);
          leg.settled = true; leg.won = hit; leg.score = `${x}–${y}`;
          if (!hit) anyLost = true;
        } else {
          allDone = false;
        }
      }
      if (anyLost || allDone) {
        if (window.FHGuest) {
          if (!settling.has(plId)) {
            settling.add(plId);
            FHGuest.action('parlay_settle', { parlayId: plId })
              .then((res) => toast(`Vé xiên ${pl.legs.length} trận · ${res}`))
              .catch(() => {})
              .finally(() => settling.delete(plId));
          }
        } else {
          pl.settled = Date.now();
          pl.won = !anyLost && allDone;
          pl.result = pl.won ? `Thắng xiên (+${pl.returnPoints}đ)` : 'Trượt xiên';
          credit(a, pl.won ? pl.returnPoints : 0, `Vé xiên ${pl.legs.length} trận · ${pl.result}`);
          changed = true;
          toast(`Vé xiên ${pl.legs.length} trận · ${pl.result}`);
        }
      }
    }
    if (changed) store(a);
  }

  let polling = false;
  async function poll() {
    if (polling) return;
    polling = true;
    try {
      login();
      if (window.FHGuest && document.hidden) return;
      settleLocalParlays();
      const open = Object.entries(read().tickets || {}).filter(
        ([, t]) => !t.settled && Date.now() >= t.start,
      );
      await Promise.allSettled(
        open.map(async ([key, t]) => {
          const l = window.TOURNAMENTS_INITIAL_DATA.leagues.find((l) => l.id === t.league);
          const local = l?.results?.find((m) => String(m.id) === t.id && m.state === 'post');
          if (local) return settle(key, local);
          if (location.protocol === 'file:') return;
          const r = await fetch(
            '/api/match-detail?league=' +
              encodeURIComponent(t.league) +
              '&eventId=' +
              encodeURIComponent(t.id),
            { cache: 'no-store', signal: AbortSignal.timeout(15000) },
          );
          if (r.ok) settle(key, (await r.json()).data);
        }),
      );
    } finally {
      polling = false;
    }
  }

  window.PointPrediction = (root, league, id, d) => {
    if (!root) return;
    const key = JSON.stringify([league, String(id)]),
      start = Date.parse(d.date);
    settle(key, d);
    if (d.state === 'post') {
      root.innerHTML = '';
      return;
    }
    const existing = read().tickets?.[key];
    const labels = [d.home?.name || 'Chủ nhà', 'Hòa', d.away?.name || 'Đội khách'];
    const p = ['home', 'draw', 'away'].map((k) => Number(d.winProb?.[k]));
    const hasOdds = !p.some((n) => !Number.isFinite(n) || n < 0) && p.some(Boolean);
    const sum = hasOdds ? p.reduce((a, b) => a + b) : 100;
    const rates = hasOdds ? p.map((n) => Math.max(1.1, Math.round(((0.93 * sum) / Math.max(n, sum * 0.01)) * 100) / 100)) : [2.0, 3.2, 2.5];
    const isPreOpen = d.state === 'pre' && Number.isFinite(start) && Date.now() < start - 300000 && !/postpon|cancel|suspend|hoãn|hủy/i.test(d.statusText || '');

    const curSlipIdx = parlaySlip.findIndex((x) => String(x.league) === String(league) && String(x.id) === String(id));
    const curSlipLeg = curSlipIdx >= 0 ? parlaySlip[curSlipIdx] : null;

    const parlayPickerHtml = (isPreOpen && hasOdds) ? `
      <div class="parlay-modal-adder">
        <div class="parlay-ma-top">
          <strong>Ghép vào Phiếu Dự Đoán Xiên (2–4 trận · đang chọn ${parlaySlip.length}/4):</strong>
          <button type="button" class="btn-ghost btn-xs" data-modal-open-lb="1">BXH Cao Thủ</button>
        </div>
        <div class="parlay-ma-btns">
          ${labels.map((lbl, idx) => `
            <button type="button" class="parlay-pick-chip ${curSlipLeg && curSlipLeg.pick === idx ? 'active' : ''}" data-add-parlay-pick="${idx}">
              ${curSlipLeg && curSlipLeg.pick === idx ? '✓ Trong vé xiên: ' : '+ Xiên: '}${esc(lbl)} <b>×${rates[idx]}</b>
            </button>`).join('')}
        </div>
      </div>` : '';

    function bindParlayModalBtns() {
      root.querySelector('[data-modal-open-lb]')?.addEventListener('click', () => openLeaderboardModal());
      root.querySelectorAll('[data-add-parlay-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pick = Number(btn.dataset.addParlayPick);
          const idx = parlaySlip.findIndex((x) => String(x.league) === String(league) && String(x.id) === String(id));
          if (idx >= 0 && parlaySlip[idx].pick === pick) {
            parlaySlip.splice(idx, 1);
            saveSlip();
            toast('Đã gỡ trận khỏi Phiếu Dự Đoán Xiên.');
            window.PointPrediction(root, league, id, d);
            return;
          }
          if (idx < 0 && parlaySlip.length >= 4) {
            toast('Mỗi vé xiên tối đa 4 trận — hãy đặt vé hoặc bỏ bớt 1 trận.');
            return;
          }
          const legObj = {
            league: String(league),
            id: String(id),
            start,
            matchName: `${labels[0]} – ${labels[2]}`,
            pick,
            pickName: labels[pick],
            rate: rates[pick]
          };
          if (idx >= 0) parlaySlip[idx] = legObj;
          else parlaySlip.push(legObj);
          saveSlip();
          toast(`Đã thêm "${legObj.matchName} (${legObj.pickName} ×${legObj.rate})" vào Phiếu Xiên (${parlaySlip.length}/4 trận)!`);
          window.PointPrediction(root, league, id, d);
        });
      });
    }

    if (existing) {
      root.innerHTML = `<div class="prediction-receipt">${existing.settled ? '' : `<span>Đã chọn <strong>${esc(existing.pickName)}</strong> · ${esc(existing.stake)} điểm × ${esc(existing.rate)}</span>`}${verdict(existing)}</div>${parlayPickerHtml}`;
      bindParlayModalBtns();
      return;
    }
    if (d.state !== 'pre' || !Number.isFinite(start)) return;
    if (!hasOdds) {
      root.textContent = 'Chưa có xác suất để mở dự đoán.';
      return;
    }
    const closed = () =>
      Date.now() >= start - 300000 || /postpon|cancel|suspend|hoãn|hủy/i.test(d.statusText || '');
    const lock = () => (root.textContent = 'Đã đóng dự đoán cho trận này.');
    if (closed()) return lock();
    root.innerHTML = `<section class="prediction-panel"><div class="wallet-title"><h3>Dự đoán kèo đơn</h3><strong>${read().points} điểm</strong></div><small>Đóng lúc ${date(start - 300000)} (giờ Việt Nam) · Mỗi trận một lượt kèo đơn (vẫn có thể ghép thêm vào Vé Xiên 2–4 trận bên dưới).</small>
  <form><div class="cp-line prediction-picks">${labels.map((label, i) => `<label><input type="radio" name="pick" value="${i}" required><span>${esc(label)}</span><b>×${rates[i]}</b></label>`).join('')}</div>
  <div class="cp-line"><input type="number" name="stake" min="1" max="${read().points}" placeholder="Số điểm" required><button type="button" data-all>Đặt tất cả</button><button class="gold">Đặt điểm</button><output></output></div></form>${parlayPickerHtml}</section>`;
    bindParlayModalBtns();

    const f = root.querySelector('form');
    const all = f.querySelector('[data-all]');
    function insufficient() {
      const balance = read().points;
      f.elements.stake.max = balance;
      if (balance > 0 && Number(f.elements.stake.value) <= balance) return false;
      toast('Không đủ điểm. Bạn còn ' + balance + ' điểm.');
      return true;
    }
    f.querySelector('button.gold').onclick = (e) => { if (insufficient()) e.preventDefault(); };
    f.elements.stake.oninvalid = () => insufficient();
    all.onclick = () => {
      if (closed()) return lock();
      const available = read().points;
      if (!available) return insufficient();
      f.elements.stake.max = available;
      f.elements.stake.value = available || '';
    };
    f.onsubmit = async (e) => {
      e.preventDefault();
      if (closed()) return lock();
      const stake = Number(f.elements.stake.value),
        pick = Number(f.elements.pick.value),
        rate = rates[pick],
        returnPoints = Math.round(stake * rate);
      if (
        !Number.isSafeInteger(stake) ||
        stake < 1 ||
        !Number.isSafeInteger(returnPoints) ||
        !confirm(
          'Đặt ' +
            stake +
            ' điểm cho ' +
            labels[pick] +
            '? Nếu đúng nhận ' +
            returnPoints +
            ' điểm. Không thể rút lại.',
        )
      )
        return;
      const a = read();
      a.tickets ??= {};
      if (closed()) return lock();
      if (stake > a.points) return toast('Không đủ điểm. Bạn còn ' + a.points + ' điểm.');
      if (a.tickets[key]) {
        f.querySelector('output').textContent = 'Đã đặt hoặc không đủ điểm.';
        return;
      }
      if (window.FHGuest) {
        const submit = f.querySelector('button.gold');
        if (submit.disabled) return;
        submit.disabled = true;
        try {
          await FHGuest.action('predict', { league, id: String(id), pick, stake, rate });
          window.FHMatchFollow?.autoFollow?.(league, String(id), { home: d.home, away: d.away, date: d.date, state: d.state, matchName: `${labels[0]} – ${labels[2]}`, start }, true);
          if (f.isConnected) window.PointPrediction(root, league, id, d);
        } catch (err) { toast(err.message); }
        finally { submit.disabled = false; }
        return;
      }
      const name = labels[0] + ' – ' + labels[2];
      a.tickets[key] = {
        league,
        id: String(id),
        start,
        ids: [d.home, d.away].map((t) => String(t.teamId || '')),
        name,
        pick,
        pickName: labels[pick],
        stake,
        rate,
        returnPoints,
      };
      credit(a, -stake, 'Dự đoán ' + name + ' · ' + labels[pick]);
      store(a);
      window.FHMatchFollow?.autoFollow?.(league, String(id), { home: d.home, away: d.away, date: d.date, state: d.state, matchName: name, start }, true);
      document.getElementById('fhAlbum')?.refresh?.();
      window.PointPrediction(root, league, id, d);
    };
    const timer = setInterval(() => {
      if (!f.isConnected || closed()) {
        clearInterval(timer);
        if (f.isConnected) lock();
      }
    }, 1000);
  };

  window.addEventListener('wallet-change', render);
  window.addEventListener('storage', (e) => {
    if (!window.FHGuest && e.key === 'fh.collection.1') {
      render();
      document.getElementById('fhAlbum')?.refresh?.();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) poll();
  });
  render();
  if (window.FHGuest) FHGuest.ready().then(poll).catch(() => {});
  else poll();
  setInterval(poll, 60000);
})();
