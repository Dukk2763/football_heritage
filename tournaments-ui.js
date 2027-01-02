// ============================================================================
// GIAO DIỆN LỊCH THI ĐẤU, BXH & KẾT QUẢ CÁC GIẢI ĐẤU (12/2026)
// - Ấn vào tên đội (BXH / thẻ trận) -> Hồ sơ CLB/ĐTQG, phong độ, đội hình, lịch đá
// - Ấn vào trận đấu (Lịch thi đấu) -> Tỉ lệ thắng %, Đội hình ra sân dự kiến trên sơ đồ sân
// - Ấn vào trận đấu (Kết quả) -> Diễn biến bàn thắng, Thông số trận đấu, Đội hình thi đấu chính thức
// ============================================================================
(function () {
  'use strict';

  const rootEl = document.getElementById('tournamentsApp');
  if (!rootEl) return;

  const LOCAL_DEVICE_TZ = (() => {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Ho_Chi_Minh'; }
    catch (_) { return 'Asia/Ho_Chi_Minh'; }
  })();
  const TZ_OPTIONS = [
    { id: 'Asia/Ho_Chi_Minh', label: '🇻🇳 Việt Nam (GMT+7)', short: 'GMT+7' },
    { id: 'AUTO', label: `📍 Múi giờ máy (${LOCAL_DEVICE_TZ})`, short: 'Địa phương' },
    { id: 'Europe/London', label: '🇬🇧 London (GMT+0)', short: 'GMT+0' },
    { id: 'Europe/Berlin', label: '🇪🇺 Trung Âu (CET/GMT+1)', short: 'GMT+1' },
    { id: 'Asia/Tokyo', label: '🇯🇵 Tokyo / Seoul (GMT+9)', short: 'GMT+9' },
    { id: 'America/New_York', label: '🇺🇸 New York (EST/GMT-5)', short: 'GMT-5' }
  ];
  const TV_BROADCASTER_MAP = {
    'eng.1': 'K+ SPORT 1',
    'eng.2': 'ON Football',
    'eng.fa': 'FPT Play',
    'eng.league_cup': 'VTVcab ON',
    'eng.charity': 'FPT Play',
    'esp.1': 'SCTV15',
    'esp.copa_del_rey': 'SCTV15',
    'esp.super_cup': 'TV360',
    'ger.1': 'ON Sports News',
    'ger.dfb_pokal': 'ON Sports',
    'ita.1': 'ON Football',
    'ita.coppa_italia': 'ON Sports+',
    'fra.1': 'VTVcab ON',
    'fra.coupe_de_france': 'ON Sports',
    'uefa.champions': 'TV360',
    'uefa.europa': 'TV360',
    'uefa.europa.conf': 'TV360',
    'uefa.super_cup': 'TV360',
    'afc.champions': 'FPT Play',
    'afc.cup': 'FPT Play',
    'vnm.1': 'FPT Play · VTV5',
    'ksa.1': 'FPT Play',
    'usa.1': 'Apple TV+',
    'jpn.1': 'HTV Thể Thao',
    'ned.1': 'ON Sports',
    'por.1': 'ON Sports',
    'bra.1': 'ON Football',
    'arg.1': 'ON Football',
    'conmebol.libertadores': 'MyTV · ON Sports',
    'conmebol.sudamericana': 'ON Sports',
    'fifa.cwc': 'DAZN · FPT Play'
  };
  function getTvChannel(league) {
    if (!league) return '';
    if (TV_BROADCASTER_MAP[league.id]) return TV_BROADCASTER_MAP[league.id];
    if (league.cat === 'national') return 'VTV2 · TV360';
    if (league.cat === 'intl-club') return 'FPT Play · TV360';
    if (league.cat === 'dom-eu') return 'ON Sports · VTVcab';
    if (league.cat === 'dom-am') return 'ESPN · ON Sports';
    if (league.cat === 'dom-af-as') return 'FPT Play · YouTube';
    return 'VTVcab ON';
  }
  function getActiveTz() {
    return state.tz === 'AUTO' ? LOCAL_DEVICE_TZ : (state.tz || 'Asia/Ho_Chi_Minh');
  }
  function getActiveTzLabel() {
    const found = TZ_OPTIONS.find((x) => x.id === state.tz);
    return found ? found.short : 'GMT+7';
  }

  function getMatchBetTicket(leagueId, eventId) {
    try {
      const tickets = window.FHWallet?.read?.()?.tickets;
      const single = tickets ? (tickets[JSON.stringify([String(leagueId), String(eventId)])] || null) : null;
      const parlayInfo = typeof window.getMatchParlayInfo === 'function' ? window.getMatchParlayInfo(leagueId, eventId) : null;
      if (!single && !parlayInfo) return null;
      return { single, parlayInfo };
    } catch (_) {
      return null;
    }
  }

  function renderBetBadgeHtml(leagueId, eventId) {
    const info = getMatchBetTicket(leagueId, eventId);
    if (!info) return '';
    const badges = [];
    if (info.single) {
      const t = info.single;
      const won = t.settled ? (t.won ?? /Thắng|Đúng/i.test(t.result || '')) : null;
      const stateCls = t.settled ? (won ? ' is-won' : ' is-lost') : '';
      const detailTitle = `Đã đặt cược: ${t.pickName || ''} (${t.stake} điểm × ${t.rate})${t.settled ? ' · ' + (t.result || (won ? 'Đúng' : 'Sai')) : ' · Đang chờ kết quả'}`;
      const pickTxt = t.pickName ? ` · ${esc(t.pickName)} (${esc(t.stake)}đ)` : '';
      badges.push(`<span class="tm-bet-pill${stateCls}" title="${esc(detailTitle)}">Đã đặt cược${pickTxt}</span>`);
    }
    if (info.parlayInfo) {
      const p = info.parlayInfo;
      if (p.kind === 'placed') {
        const pl = p.parlay;
        const stCls = pl.settled ? (pl.won ? ' is-won' : ' is-lost') : '';
        badges.push(`<span class="tm-bet-pill${stCls}" title="Trong Vé Xiên ${pl.legs.length} trận (×${pl.combinedRate}) · Chọn ${esc(p.leg.pickName)}">Đã cược xiên · ${esc(p.leg.pickName)}</span>`);
      } else if (p.kind === 'slip') {
        badges.push(`<span class="tm-bet-pill" title="Đang chọn trong Phiếu Xiên (${esc(p.leg.pickName)} ×${p.leg.rate})">Trong phiếu xiên · ${esc(p.leg.pickName)}</span>`);
      }
    }
    return badges.join('');
  }

  const TODAY_VN = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

  // ---------------- HỆ THỐNG THEO DÕI TRẬN ĐẤU & THÔNG BÁO KHI CÓ BÀN THẮNG ----------------
  const LS_FOLLOW_MATCHES = 'fh_followed_matches_v1';

  function loadFollowedMatches() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_FOLLOW_MATCHES) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (_) {
      return {};
    }
  }

  let followedMatches = loadFollowedMatches();

  const LS_MUTED_BET_FOLLOWS = 'fh_muted_bet_follows_v1';
  function loadMutedBetFollows() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_MUTED_BET_FOLLOWS) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (_) {
      return {};
    }
  }
  let mutedBetFollows = loadMutedBetFollows();
  function saveMutedBetFollows() {
    try { localStorage.setItem(LS_MUTED_BET_FOLLOWS, JSON.stringify(mutedBetFollows)); } catch (_) {}
  }

  function hasPlacedBetOnMatch(leagueId, eventId) {
    const info = getMatchBetTicket(leagueId, eventId);
    if (!info) return false;
    if (info.single) return true;
    if (info.parlayInfo && info.parlayInfo.kind === 'placed') return true;
    return false;
  }

  function saveFollowedMatches() {
    try {
      localStorage.setItem(LS_FOLLOW_MATCHES, JSON.stringify(followedMatches));
      window.FHGuest?.save?.(LS_FOLLOW_MATCHES);
    } catch (_) {}
  }

  function followKey(leagueId, eventId) {
    return `${leagueId}|${eventId}`;
  }

  function isMatchFollowed(leagueId, eventId) {
    return Boolean(followedMatches[followKey(leagueId, eventId)]);
  }

  function getFollowedCount() {
    return Object.keys(followedMatches).length;
  }

  function parseMatchScore(val, st) {
    if (st === 'pre') return 0;
    const n = parseInt(val, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function findLocalMatch(leagueId, eventId) {
    const lg = (state.data && state.data.leagues || []).find((l) => l.id === leagueId);
    if (!lg) return { league: null, match: null };
    const m = [...(lg.results || []), ...(lg.fixtures || [])].find((x) => String(x.id) === String(eventId)) || null;
    return { league: lg, match: m };
  }

  function hasActiveFollowedMatches() {
    const keys = Object.keys(followedMatches);
    if (!keys.length) return false;
    for (const k of keys) {
      const rec = followedMatches[k];
      if (!rec) continue;
      if (rec.lastState !== 'post') return true;
    }
    return false;
  }

  function pruneFinishedFollowedMatches() {
    const keys = Object.keys(followedMatches);
    if (!keys.length) return false;
    let changed = false;
    for (const k of keys) {
      const rec = followedMatches[k];
      if (!rec) {
        delete followedMatches[k];
        changed = true;
        continue;
      }
      const { match } = findLocalMatch(rec.leagueId, rec.eventId);
      if ((match && match.state === 'post') || rec.lastState === 'post') {
        delete followedMatches[k];
        if (mutedBetFollows[k]) {
          delete mutedBetFollows[k];
          saveMutedBetFollows();
        }
        changed = true;
      }
    }
    if (changed) {
      saveFollowedMatches();
      if (state.dailyCat === 'followed' && !getFollowedCount()) {
        state.dailyCat = 'ALL';
      }
    }
    return changed;
  }

  function ensureAutoFollowRecord(leagueId, eventId, fallbackData, forceUnmute) {
    const k = followKey(leagueId, eventId);
    if (forceUnmute && mutedBetFollows[k]) {
      delete mutedBetFollows[k];
      saveMutedBetFollows();
    }
    if (!forceUnmute && mutedBetFollows[k]) return false;

    const { league, match } = findLocalMatch(leagueId, eventId);
    const m = match || fallbackData || null;
    const st = m?.state || 'pre';
    if (st === 'post') return false;

    const existingRec = followedMatches[k];
    if (existingRec) {
      if (existingRec.autoFromBet && match) {
        let updated = false;
        const lgLabel = league?.short || league?.name || existingRec.leagueName;
        if (lgLabel && existingRec.leagueName !== lgLabel) { existingRec.leagueName = lgLabel; updated = true; }
        if (match.date && existingRec.date !== match.date) { existingRec.date = match.date; updated = true; }
        if (match.home?.name && existingRec.homeName !== match.home.name) { existingRec.homeName = match.home.name; updated = true; }
        if (match.away?.name && existingRec.awayName !== match.away.name) { existingRec.awayName = match.away.name; updated = true; }
        return updated;
      }
      return false;
    }

    const parts = String(fallbackData?.matchName || '').split(' – ');
    const hName = m?.home?.name || parts[0]?.trim() || 'Đội nhà';
    const aName = m?.away?.name || parts.slice(1).join(' – ').trim() || 'Đội khách';
    const isoDate = m?.date || (Number.isFinite(fallbackData?.start) ? new Date(fallbackData.start).toISOString() : '');

    followedMatches[k] = {
      key: k,
      leagueId: String(leagueId),
      leagueName: league?.short || league?.name || fallbackData?.leagueName || String(leagueId),
      eventId: String(eventId),
      date: isoDate,
      homeName: hName,
      awayName: aName,
      lastHomeScore: parseMatchScore(m?.home?.score, st),
      lastAwayScore: parseMatchScore(m?.away?.score, st),
      lastState: st,
      autoFromBet: true,
      followedAt: Date.now()
    };
    return true;
  }

  function syncBetMatchesToFollow() {
    try {
      const wallet = window.FHWallet?.read?.();
      if (!wallet) return false;
      let changed = false;
      for (const t of Object.values(wallet.tickets || {})) {
        if (!t || t.settled || !t.league || !t.id) continue;
        if (ensureAutoFollowRecord(t.league, t.id, { matchName: t.name, start: t.start }, false)) {
          changed = true;
        }
      }
      for (const pl of Object.values(wallet.parlays || {})) {
        if (!pl || pl.settled || !Array.isArray(pl.legs)) continue;
        for (const leg of pl.legs) {
          if (!leg || leg.settled || !leg.league || !leg.id) continue;
          if (ensureAutoFollowRecord(leg.league, leg.id, { matchName: leg.name, start: leg.start }, false)) {
            changed = true;
          }
        }
      }
      if (changed) saveFollowedMatches();
      return changed;
    } catch (_) {
      return false;
    }
  }

  function autoFollowFromBet(leagueId, eventId, fallbackData, showToastMsg) {
    const added = ensureAutoFollowRecord(leagueId, eventId, fallbackData, true);
    if (added) saveFollowedMatches();
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try { Notification.requestPermission().catch(() => {}); } catch (_) {}
    }
    if (showToastMsg) {
      const rec = followedMatches[followKey(leagueId, eventId)];
      const hName = rec?.homeName || fallbackData?.home?.name || 'Đội nhà';
      const aName = rec?.awayName || fallbackData?.away?.name || 'Đội khách';
      showFollowToast(`🔔 Đã đặt cược &amp; tự động theo dõi <strong>${esc(hName)} vs ${esc(aName)}</strong> — bạn sẽ nhận thông báo ngay khi có bàn thắng!`, false);
    }
    modalSyncBetBadge();
    modalSyncFollowButtons();
    if (hasRenderedOnce && document.getElementById('view-tournaments')?.classList.contains('active')) {
      const ae = document.activeElement;
      if (!(ae && rootEl.contains(ae) && (ae.tagName === 'INPUT' || ae.tagName === 'SELECT'))) {
        render();
      }
    }
    return added;
  }

  function showFollowToast(html, isGoal, jumpInfo) {
    const toast = document.createElement('div');
    toast.className = 'point-toast fh-review-toast ' + (isGoal ? 'fh-goal-toast is-approved' : '');
    toast.setAttribute('role', 'status');
    toast.innerHTML = html;
    if (jumpInfo) {
      toast.querySelector('[data-goal-jump]')?.addEventListener('click', () => {
        toast.remove();
        document.querySelector('[data-view="tournaments"]')?.click();
        setTimeout(() => openMatchModal(jumpInfo.leagueId, jumpInfo.eventId), 40);
      });
    }
    (document.querySelector('dialog[open]') || document.body).append(toast);
    setTimeout(() => toast.remove(), isGoal ? 10000 : 3800);
  }

  function toggleFollowMatch(leagueId, eventId, fallbackData) {
    const k = followKey(leagueId, eventId);
    const { league, match } = findLocalMatch(leagueId, eventId);
    const m = match || fallbackData;
    const hName = m?.home?.name || followedMatches[k]?.homeName || 'Đội nhà';
    const aName = m?.away?.name || followedMatches[k]?.awayName || 'Đội khách';

    if (followedMatches[k]) {
      delete followedMatches[k];
      if (hasPlacedBetOnMatch(leagueId, eventId)) {
        mutedBetFollows[k] = 1;
        saveMutedBetFollows();
      }
      saveFollowedMatches();
      if (state.dailyCat === 'followed' && !getFollowedCount()) state.dailyCat = 'ALL';
      showFollowToast(`Đã bỏ theo dõi trận <strong>${esc(hName)} vs ${esc(aName)}</strong>.`, false);
    } else {
      const st = m?.state || 'pre';
      if (st === 'post') return;
      if (mutedBetFollows[k]) {
        delete mutedBetFollows[k];
        saveMutedBetFollows();
      }
      followedMatches[k] = {
        key: k,
        leagueId: String(leagueId),
        leagueName: league?.short || league?.name || fallbackData?.leagueName || leagueId,
        eventId: String(eventId),
        date: m?.date || '',
        homeName: hName,
        awayName: aName,
        lastHomeScore: parseMatchScore(m?.home?.score, st),
        lastAwayScore: parseMatchScore(m?.away?.score, st),
        lastState: st,
        followedAt: Date.now()
      };
      saveFollowedMatches();
      if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
        try { Notification.requestPermission().catch(() => {}); } catch (_) {}
      }
      showFollowToast(`🔔 Đang theo dõi <strong>${esc(hName)} vs ${esc(aName)}</strong> — bạn sẽ nhận thông báo ngay khi có bàn thắng!`, false);
    }

    render();
    if (state.activeMatchModal && state.activeMatchModal.leagueId === leagueId && String(state.activeMatchModal.eventId) === String(eventId) && !detailModal.classList.contains('hidden')) {
      modalSyncFollowButtons();
    }
  }

  function modalSyncFollowButtons() {
    detailModal.querySelectorAll('[data-follow-match]').forEach((btn) => {
      const on = isMatchFollowed(btn.dataset.leagueId, btn.dataset.followMatch);
      btn.classList.toggle('is-following', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.innerHTML = on ? 'Đang theo dõi bàn thắng' : '☆ Theo dõi để nhận thông báo bàn thắng';
    });
  }

  function renderFollowBtnHtml(leagueId, eventId, inModal) {
    const on = isMatchFollowed(leagueId, eventId);
    const label = inModal
      ? (on ? '🔔 Đang theo dõi bàn thắng' : '☆ Theo dõi để nhận thông báo bàn thắng')
      : (on ? '🔔 Đang theo dõi' : '☆ Theo dõi');
    return `<button type="button" class="tm-follow-btn ${inModal ? 'in-modal ' : ''}${on ? 'is-following' : ''}" data-follow-match="${esc(eventId)}" data-league-id="${esc(leagueId)}" aria-pressed="${on}" title="${on ? 'Bấm để bỏ theo dõi thông báo bàn thắng trận này' : 'Theo dõi trận này để nhận thông báo mỗi khi có bàn thắng'}">${label}</button>`;
  }

  function extractLatestScorerText(goalsObj, side) {
    if (!goalsObj) return '';
    const arr = side === 'home'
      ? (goalsObj.home || [])
      : side === 'away'
        ? (goalsObj.away || [])
        : [...(goalsObj.home || []), ...(goalsObj.away || [])];
    if (!arr.length) return '';
    const g = arr[arr.length - 1];
    if (!g || !g.player) return '';
    return `${g.player}${g.clock ? ' ' + g.clock : ''}${g.pen ? ' (P)' : g.og ? ' (OG)' : ''}`;
  }

  function dispatchGoalAlert({ leagueId, leagueName, eventId, homeName, awayName, newH, newA, scoringTeam, scorerText, clock }) {
    const item = {
      id: `goal_${leagueId}_${eventId}_${newH}_${newA}_${Date.now()}`,
      kind: 'match-goal',
      leagueId,
      leagueName,
      eventId: String(eventId),
      homeName,
      awayName,
      homeScore: newH,
      awayScore: newA,
      scoringTeam,
      scorerText: scorerText || '',
      clock: clock || '',
      time: Date.now()
    };
    window.dispatchEvent(new CustomEvent('fh:goal-notification', { detail: item }));

    const toastHtml = `
      <div class="fh-goal-toast-inner">
        <div class="fh-gt-top">⚽ VÀOOO! · ${esc(leagueName)}${clock ? ` · ${esc(clock)}'` : ''}</div>
        <div class="fh-gt-score"><strong>${esc(homeName)}</strong> <span class="fh-gt-num">${newH} – ${newA}</span> <strong>${esc(awayName)}</strong></div>
        <div class="fh-gt-sub">${esc(scoringTeam)} vừa ghi bàn${scorerText ? ` (${esc(scorerText)})` : ''}! <button type="button" class="fh-gt-btn" data-goal-jump="1">Xem trận →</button></div>
      </div>
    `;
    showFollowToast(toastHtml, true, { leagueId, eventId: String(eventId) });

    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        const sysNotif = new Notification(`⚽ VÀOOO! ${homeName} ${newH} - ${newA} ${awayName}`, {
          body: `${scoringTeam} vừa ghi bàn${scorerText ? ' (' + scorerText + ')' : ''} · ${leagueName}`,
          icon: 'assets/pwa-192.png'
        });
        sysNotif.onclick = () => {
          window.focus();
          document.querySelector('[data-view="tournaments"]')?.click();
          setTimeout(() => openMatchModal(leagueId, eventId), 50);
        };
      } catch (_) {}
    }
  }

  function checkFollowedMatchGoalOnUpdate(lg, merged) {
    if (!lg || !merged) return;
    const idStr = String(merged.id || merged.eventId || '');
    const k = followKey(lg.id, idStr);
    const rec = followedMatches[k];
    if (!rec) return;

    const st = merged.state || rec.lastState || 'pre';
    if (st !== 'in' && st !== 'post') return;

    const newH = parseInt(merged.home?.score, 10);
    const newA = parseInt(merged.away?.score, 10);
    if (!Number.isFinite(newH) || !Number.isFinite(newA)) return;

    const prevH = Number(rec.lastHomeScore) || 0;
    const prevA = Number(rec.lastAwayScore) || 0;
    rec.lastState = st;

    if (newH > prevH || newA > prevA) {
      rec.lastHomeScore = newH;
      rec.lastAwayScore = newA;
      saveFollowedMatches();

      const homeName = merged.home?.name || rec.homeName;
      const awayName = merged.away?.name || rec.awayName;
      const side = (newH > prevH && newA === prevA) ? 'home' : (newA > prevA && newH === prevH) ? 'away' : 'both';
      const scoringTeam = side === 'home' ? homeName : side === 'away' ? awayName : `${homeName} & ${awayName}`;
      const clock = merged.state === 'in' ? computeLiveClockLabel(merged).replace(/[^0-9+]/g, '') : (merged.clock || '');
      const immediateScorer = extractLatestScorerText(merged.goals, side);
      const leagueName = lg.short || lg.name || rec.leagueName;

      if (immediateScorer || !location.protocol.startsWith('http')) {
        dispatchGoalAlert({ leagueId: lg.id, leagueName, eventId: idStr, homeName, awayName, newH, newA, scoringTeam, scorerText: immediateScorer, clock });
      } else {
        fetch(`/api/match-detail?league=${encodeURIComponent(lg.id)}&eventId=${encodeURIComponent(idStr)}`, { signal: AbortSignal.timeout(3500) })
          .then((r) => (r.ok ? r.json() : null))
          .then((j) => {
            const detailScorer = j?.ok && j?.data?.goals ? extractLatestScorerText(j.data.goals, side) : '';
            dispatchGoalAlert({ leagueId: lg.id, leagueName, eventId: idStr, homeName, awayName, newH, newA, scoringTeam, scorerText: detailScorer, clock });
          })
          .catch(() => {
            dispatchGoalAlert({ leagueId: lg.id, leagueName, eventId: idStr, homeName, awayName, newH, newA, scoringTeam, scorerText: '', clock });
          });
      }
    } else if (newH !== prevH || newA !== prevA) {
      rec.lastHomeScore = newH;
      rec.lastAwayScore = newA;
      saveFollowedMatches();
    }
    if (st === 'post') {
      delete followedMatches[k];
      if (mutedBetFollows[k]) {
        delete mutedBetFollows[k];
        saveMutedBetFollows();
      }
      saveFollowedMatches();
      if (state.dailyCat === 'followed' && !getFollowedCount()) state.dailyCat = 'ALL';
    }
  }

  // Thứ tự ưu tiên từ cao đến thấp, bắt đầu từ Top 5 giải lớn nhất (EPL -> La Liga -> Bundesliga -> Ligue 1 -> Serie A), tiếp theo là Cúp châu lục, Cúp QG Top 5, rồi các giải VĐQG & Cúp CLB toàn thế giới
  const TOP_LEAGUE_PRIORITY = [
    'eng.1', 'esp.1', 'ger.1', 'fra.1', 'ita.1',
    'uefa.champions', 'uefa.europa', 'uefa.europa.conf', 'uefa.super_cup', 'fifa.cwc',
    'conmebol.libertadores', 'conmebol.sudamericana', 'conmebol.recopa',
    'afc.champions', 'afc.cup', 'caf.champions', 'caf.confed',
    'concacaf.champions', 'concacaf.leagues.cup',
    'eng.fa', 'eng.league_cup', 'eng.charity', 'esp.copa_del_rey', 'esp.super_cup',
    'ger.dfb_pokal', 'ger.super_cup', 'ita.coppa_italia', 'ita.super_cup',
    'fra.coupe_de_france', 'fra.super_cup',
    'por.1', 'ned.1', 'bra.1', 'arg.1', 'bel.1', 'tur.1', 'ksa.1', 'usa.1', 'mex.1', 'jpn.1', 'vnm.1'
  ];
  const TOP_LEAGUE_RANK = new Map(TOP_LEAGUE_PRIORITY.map((id, i) => [id, i]));
  function leaguePriorityScore(id, fallbackIdx) {
    return TOP_LEAGUE_RANK.has(id) ? TOP_LEAGUE_RANK.get(id) : 100 + (fallbackIdx || 0);
  }

  function leagueLiveCount(lg) {
    if (!lg) return 0;
    const seen = new Set();
    let cnt = 0;
    for (const m of [...(lg.fixtures || []), ...(lg.results || [])]) {
      if (!m || !m.id || seen.has(m.id)) continue;
      seen.add(m.id);
      if (m.state === 'in') cnt++;
    }
    return cnt;
  }

  const STALE_LIVE_CLIENT_MS = 210 * 60 * 1000; // > 3h30p từ giờ khai cuộc thì chuyển ngay sang FT, không treo LIVE 90+12'

  function sanitizeStaleLiveClientData(payload) {
    if (!payload || !Array.isArray(payload.leagues)) return payload;
    const nowMs = Date.now();
    for (const lg of payload.leagues) {
      if (!lg) continue;
      let moved = false;
      const fixOne = (m) => {
        if (!m || m.state !== 'in' || !m.date) return false;
        const kickMs = Date.parse(m.date);
        if (!Number.isFinite(kickMs) || (nowMs - kickMs) <= STALE_LIVE_CLIENT_MS) return false;
        m.state = 'post';
        m._staleWasLive = true;
        if (!m.statusText || /\d|ht|half|live|nghỉ/i.test(m.statusText)) {
          m.statusText = Number(m.period) >= 3 ? 'AET' : 'FT';
        }
        m.clock = '';
        const hs = parseInt(m.home && m.home.score, 10);
        const as = parseInt(m.away && m.away.score, 10);
        if (Number.isFinite(hs) && Number.isFinite(as) && !m.home?.winner && !m.away?.winner) {
          if (m.home) m.home.winner = hs > as;
          if (m.away) m.away.winner = as > hs;
        }
        return true;
      };
      for (const m of lg.results || []) fixOne(m);
      const keepFix = [];
      for (const m of lg.fixtures || []) {
        if (fixOne(m)) {
          lg.results = lg.results || [];
          if (!lg.results.some((r) => String(r.id) === String(m.id))) lg.results.unshift(m);
          moved = true;
        } else {
          keepFix.push(m);
        }
      }
      if (moved) {
        lg.fixtures = keepFix;
        (lg.results || []).sort((a, b) => new Date(b.date) - new Date(a.date));
      }
    }
    return payload;
  }

  const state = {
    data: sanitizeStaleLiveClientData(window.TOURNAMENTS_INITIAL_DATA || null),
    cat: 'ALL', // 'ALL' | 'intl-club' | 'domestic' | 'national'
    activeLeagueId: 'eng.1',
    subTab: 'standings', // 'standings' | 'fixtures' | 'results'
    query: '',
    loading: false,
    dailyDate: TODAY_VN,
    dailyCat: 'ALL',
    dailyQuery: '',
    dailyExpanded: true,
    dailyStatus: '',
    tz: (() => { try { return localStorage.getItem('fh_schedule_tz') || 'Asia/Ho_Chi_Minh'; } catch (_) { return 'Asia/Ho_Chi_Minh'; } })(),
    leaguePickerOpen: false,
    leagueSearchQuery: '',
    activeMatchModal: null // { leagueId, eventId } để tự update live khi đang mở chi tiết trận
  };

  // ---------------- LIVE STANDINGS RANK INDEX (CÓ MEMO THEO PHIÊN BẢN DỮ LIỆU ĐỂ CHẠY TỨC THÌ <2ms) ----------------
  let dataVersion = 1;
  let lastRankBuiltVersion = -1;
  let hasRenderedOnce = false;
  let liveRankCache = { leagueMap: new Map(), domesticById: new Map(), domesticByName: new Map(), fifaByCode: new Map() };

  function buildLiveRankIndex(forceRebuild) {
    if (!forceRebuild && lastRankBuiltVersion === dataVersion && liveRankCache.leagueMap.size > 0) return;
    lastRankBuiltVersion = dataVersion;
    const leagueMap = new Map();
    const domesticById = new Map();
    const domesticByName = new Map();
    const fifaByCode = new Map();

    // BXH FIFA cho trận ĐTQG không có bảng đấu
    const fifaMen = (window.FIFA_RANKINGS_DATA && window.FIFA_RANKINGS_DATA.men) || [];
    for (const f of fifaMen) {
      if (f && f.code) {
        fifaByCode.set(String(f.code).toUpperCase(), {
          rank: f.rank,
          points: f.points,
          sourceLabel: 'BXH FIFA',
          isFifa: true
        });
      }
    }

    const leagues = (state.data && state.data.leagues) || [];
    for (const lg of leagues) {
      const byId = new Map();
      const byName = new Map();
      const liveMatches = [...(lg.fixtures || []), ...(lg.results || [])].filter((m) => m && m.state === 'in');
      const liveByTeam = new Map();
      for (const m of liveMatches) {
        const hs = parseInt(m.home && m.home.score, 10);
        const as = parseInt(m.away && m.away.score, 10);
        if (isNaN(hs) || isNaN(as)) continue;
        const hPts = hs > as ? 3 : hs === as ? 1 : 0;
        const aPts = as > hs ? 3 : hs === as ? 1 : 0;
        if (m.home && m.home.teamId) liveByTeam.set(String(m.home.teamId), { pts: hPts, gf: hs, ga: as });
        if (m.away && m.away.teamId) liveByTeam.set(String(m.away.teamId), { pts: aPts, gf: as, ga: hs });
      }

      const isDomestic = lg.cat === 'dom-eu' || lg.cat === 'dom-am' || lg.cat === 'dom-af-as';
      for (const grp of lg.groups || []) {
        // Nếu giải đang có trận LIVE, tính thứ hạng tạm thời trực tiếp (live provisional rank)
        const rowsCopy = (grp.rows || []).map((r) => {
          const lv = r.teamId ? liveByTeam.get(String(r.teamId)) : null;
          if (!lv) return { ...r, _live: false };
          const nextPts = Number(r.points || 0) + lv.pts;
          const nextGf = Number(r.gf || 0) + lv.gf;
          const nextGa = Number(r.ga || 0) + lv.ga;
          const gdNum = nextGf - nextGa;
          return {
            ...r,
            points: nextPts,
            played: Number(r.played || 0) + 1,
            gf: nextGf,
            ga: nextGa,
            gd: gdNum > 0 ? `+${gdNum}` : String(gdNum),
            _live: true
          };
        });
        if (liveByTeam.size > 0) {
          rowsCopy.sort((a, b) => {
            if (b.points !== a.points) return b.points - a.points;
            const gda = parseInt(String(a.gd || '0').replace('+', ''), 10) || 0;
            const gdb = parseInt(String(b.gd || '0').replace('+', ''), 10) || 0;
            if (gdb !== gda) return gdb - gda;
            return (Number(b.gf || 0) - Number(a.gf || 0)) || (a.rank - b.rank);
          });
          rowsCopy.forEach((r, idx) => { r.rank = idx + 1; });
        }

        const multiGroup = (lg.groups || []).length > 1;
        for (const r of rowsCopy) {
          const info = {
            rank: r.rank,
            points: r.points,
            played: r.played,
            won: r.won,
            drawn: r.drawn,
            lost: r.lost,
            gd: r.gd,
            noteColor: r.noteColor || '',
            groupName: multiGroup ? grp.name : '',
            sourceLabel: lg.short || lg.name,
            isLiveProvisional: Boolean(r._live)
          };
          if (r.teamId) byId.set(String(r.teamId), info);
          if (r.name) byName.set(norm(r.name), info);
          if (isDomestic) {
            if (r.teamId && !domesticById.has(String(r.teamId))) domesticById.set(String(r.teamId), info);
            if (r.name && !domesticByName.has(norm(r.name))) domesticByName.set(norm(r.name), info);
          }
        }
      }
      leagueMap.set(lg.id, { byId, byName });
    }
    const extraSt = (state.data && state.data.extraStandings) || (window.TOURNAMENTS_INITIAL_DATA && window.TOURNAMENTS_INITIAL_DATA.extraStandings) || { byId: {}, byName: {} };
    liveRankCache = { leagueMap, domesticById, domesticByName, fifaByCode, extraById: extraSt.byId || {}, extraByName: extraSt.byName || {} };
  }

  function cleanLeagueDisplayName(raw) {
    return String(raw || '')
      .replace(/\s*202\d([/–-]\d{2,4})?/g, '')
      .replace(/\s*\(Lưu trữ[^)]*\)/gi, '')
      .trim();
  }

  function getTeamRankInfo(league, team) {
    if (!team) return null;
    const tid = team.teamId ? String(team.teamId) : '';
    const nName = team.name ? norm(team.name) : '';
    const domHit = (tid && liveRankCache.domesticById.get(tid)) || (nName && liveRankCache.domesticByName.get(nName)) || null;
    const extRaw = (tid && liveRankCache.extraById?.[tid]) || (nName && liveRankCache.extraByName?.[nName]) || null;
    const extHit = extRaw
      ? { rank: extRaw.r, points: extRaw.p, sourceLabel: extRaw.l, isFallbackLeague: true }
      : (team.domRank ? { rank: team.domRank, points: team.domPoints ?? null, sourceLabel: team.domLeague || '', isFallbackLeague: true } : null);
    const playingLeague = cleanLeagueDisplayName(domHit?.sourceLabel || extHit?.sourceLabel || (league ? (league.short || league.name) : ''));

    if (league && liveRankCache.leagueMap.has(league.id)) {
      const m = liveRankCache.leagueMap.get(league.id);
      const hit = (tid && m.byId.get(tid)) || (nName && m.byName.get(nName));
      if (hit) {
        return {
          ...hit,
          playingLeague: cleanLeagueDisplayName(domHit?.sourceLabel || hit.sourceLabel || playingLeague)
        };
      }
    }
    if (domHit) {
      return {
        ...domHit,
        isFallbackLeague: true,
        playingLeague: cleanLeagueDisplayName(domHit.sourceLabel)
      };
    }
    if (extHit) {
      return {
        ...extHit,
        playingLeague: cleanLeagueDisplayName(extHit.sourceLabel || playingLeague)
      };
    }
    if (team.countryCode) {
      const fHit = liveRankCache.fifaByCode.get(String(team.countryCode).toUpperCase());
      if (fHit && (!league || league.cat === 'national')) {
        return { ...fHit, playingLeague: 'BXH FIFA' };
      }
    }
    if (league) {
      // Đảm bảo 100% đội xuất hiện trong lịch & kết quả luôn hiển thị được vị trí # và tên giải đang thi đấu
      const pool = [...(league.groups || []).flatMap((g) => g.rows || [])];
      if (!pool.length) {
        const names = new Set();
        for (const m of [...(league.results || []), ...(league.fixtures || [])]) {
          if (m?.home?.name) names.add(m.home.name);
          if (m?.away?.name) names.add(m.away.name);
        }
        const sortedNames = [...names].sort((a, b) => a.localeCompare(b, 'vi'));
        const idx = Math.max(0, sortedNames.indexOf(team.name));
        return {
          rank: idx + 1,
          sourceLabel: cleanLeagueDisplayName(league.short || league.name),
          playingLeague: cleanLeagueDisplayName(league.short || league.name),
          isFallbackLeague: true
        };
      }
    }
    return null;
  }

  const SHORT_LEAGUE_CODES = [
    [/premier league \(anh\)|\beng\.1\b/i, 'EPL'],
    [/championship \(anh\)|\beng\.2\b/i, 'EFLC'],
    [/league one \(anh\)|\beng\.3\b/i, 'EFL1'],
    [/league two \(anh\)|\beng\.4\b/i, 'EFL2'],
    [/national league \(anh\)|\beng\.5\b/i, 'ENL'],
    [/fa cup/i, 'FAC'],
    [/carabao|efl cup/i, 'EFL'],
    [/laliga 2|\besp\.2\b/i, 'LAL2'],
    [/la liga|\besp\.1\b/i, 'LAL'],
    [/copa del rey/i, 'CDR'],
    [/2\.\s*bundesliga|\bger\.2\b/i, 'BUN2'],
    [/bundesliga \(ao\)|\baut\.1\b/i, 'ABL'],
    [/bundesliga|\bger\.1\b/i, 'BUN'],
    [/dfb-pokal/i, 'DFBP'],
    [/serie b \(brazil\)|s[eé]rie b|\bbra\.2\b/i, 'BSB'],
    [/brasileir[aã]o|\bbra\.1\b/i, 'BSA'],
    [/serie b|\bita\.2\b/i, 'SB'],
    [/serie a|\bita\.1\b/i, 'SA'],
    [/coppa italia/i, 'CI'],
    [/congo ligue 2/i, 'CGL2'],
    [/tunisian ligue/i, 'TLP1'],
    [/championnat national/i, 'CN'],
    [/ligue 2|\bfra\.2\b/i, 'L2'],
    [/ligue 1|\bfra\.1\b/i, 'L1'],
    [/coupe de france/i, 'CDF'],
    [/liga portugal 2/i, 'LP2'],
    [/liga 3 \(b[oồ]/i, 'LP3'],
    [/primeira liga|\bpor\.1\b/i, 'PRI'],
    [/tweede divisie/i, 'TWD'],
    [/eerste divisie|\bned\.2\b/i, 'EED'],
    [/eredivisie|\bned\.1\b/i, 'ERE'],
    [/pro league \(b[iỉ]\)|belgian pro/i, 'JPL'],
    [/s[uü]per lig/i, 'TSL'],
    [/saudi pro league/i, 'SPL'],
    [/uae pro league/i, 'UAE1'],
    [/qatar stars/i, 'QSL'],
    [/persian gulf/i, 'PGPL'],
    [/iraq stars/i, 'IQSL'],
    [/uzbekistan super/i, 'UZSL'],
    [/j1 league/i, 'J1'],
    [/k league 1/i, 'KL1'],
    [/super league \(trung qu[oố]c\)/i, 'CSL'],
    [/v\.?league 1/i, 'VL1'],
    [/thai league 1/i, 'TL1'],
    [/super league \(malaysia\)/i, 'MSL'],
    [/liga 1 \(indonesia\)/i, 'IDN1'],
    [/premier league \(singapore\)/i, 'SPL'],
    [/a-league/i, 'ALM'],
    [/i-league/i, 'IL'],
    [/\bisl\b/i, 'ISL'],
    [/usl championship/i, 'USLC'],
    [/\bmls\b/i, 'MLS'],
    [/expansi[oó]n mx/i, 'EMX'],
    [/liga mx/i, 'LMX'],
    [/primera nacional/i, 'PN'],
    [/liga profesional/i, 'LPF'],
    [/scottish league two/i, 'SL2'],
    [/scottish league one/i, 'SL1'],
    [/championship \(scotland\)/i, 'SCOC'],
    [/premiership \(scotland\)/i, 'SPFL'],
    [/scottish cup/i, 'SC'],
    [/super league \(hy l[aạ]p\)/i, 'GSL'],
    [/swiss super|super league \(th[uụ]y s[iĩ]\)/i, 'SSL'],
    [/superliga \(đan m[aạ]ch\)/i, 'DSUP'],
    [/eliteserien/i, 'ELI'],
    [/allsvenskan/i, 'ALLS'],
    [/premier league \(nga\)/i, 'RPL'],
    [/liga ii\b/i, 'ROU2'],
    [/liga 1 \(romania\)|liga i\b|superliga$/i, 'ROU1'],
    [/premier league \(israel\)/i, 'ISR1'],
    [/first division \(s[ií]p\)/i, 'CYP1'],
    [/egyptian premier/i, 'EGY1'],
    [/psl \(nam phi\)/i, 'PSL'],
    [/psl \(zimbabwe\)/i, 'ZPSL'],
    [/\bnpfl\b/i, 'NPFL'],
    [/premier league \(ghana\)|gfa premier/i, 'GPL'],
    [/premier league \(kenya\)/i, 'KPL'],
    [/premier league \(uganda\)/i, 'UPL'],
    [/premier division \(ireland\)/i, 'LOI'],
    [/cymru premier/i, 'CYP'],
    [/premiership \(b[aắ]c ireland\)/i, 'NIFL'],
    [/primera a \(colombia\)/i, 'COL1'],
    [/primera divisi[oó]n \(chile\)/i, 'CHI1'],
    [/ligapro/i, 'ECU1'],
    [/primera \(uruguay\)/i, 'URU1'],
    [/primera \(paraguay\)/i, 'PAR1'],
    [/liga 1 \(peru\)/i, 'PER1'],
    [/liga futve/i, 'FUTV'],
    [/liga \(bolivia\)/i, 'BOL1'],
    [/primera \(costa rica\)/i, 'CRC1'],
    [/liga nacional \(guatemala\)/i, 'GUA1'],
    [/liga nacional \(honduras\)/i, 'HON1'],
    [/primera \(el salvador\)/i, 'SLV1'],
    [/premier league \(jamaica\)/i, 'JPL'],
    [/czech first/i, 'CZE1'],
    [/nik[eé] liga/i, 'SVK1'],
    [/\bhnl\b/i, 'HNL'],
    [/a lyga/i, 'LTU1'],
    [/virsl[iī]ga/i, 'LVA1'],
    [/kategoria superiore/i, 'ALB1'],
    [/bulgarian first/i, 'BUL1'],
    [/bosnia/i, 'BIH1'],
    [/gibraltar/i, 'GIB1'],
    [/sudan/i, 'SDN1'],
    [/uefa champions/i, 'UCL'],
    [/uefa europa league/i, 'UEL'],
    [/uefa conference/i, 'UECL'],
    [/afc champions league elite/i, 'ACLE'],
    [/afc champions league two/i, 'ACL2'],
    [/copa libertadores/i, 'LIB'],
    [/copa sudamericana/i, 'SUD'],
    [/caf champions/i, 'CAFCL'],
    [/caf confederation/i, 'CAFCC'],
    [/concacaf champions/i, 'CCC'],
    [/club world cup/i, 'FCWC'],
    [/bxh fifa|world cup|nations league|afcon|copa am[eé]rica|gold cup/i, 'FIFA']
  ];

  function getShortLeagueCode(rawLabel) {
    const clean = cleanLeagueDisplayName(rawLabel);
    if (!clean) return '';
    for (const [re, code] of SHORT_LEAGUE_CODES) {
      if (re.test(clean)) return code;
    }
    const stripped = clean.replace(/\([^)]*\)/g, '').trim();
    const words = stripped.split(/\s+/).filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 4).toUpperCase();
    return words.map((w) => w[0]).join('').slice(0, 4).toUpperCase();
  }

  function getCountryCode3(team) {
    if (team?.countryCode && /^[A-Za-z]{2,3}$/.test(team.countryCode)) {
      return String(team.countryCode).toUpperCase();
    }
    const cn = norm(team?.countryName || '');
    if (!cn) return '';
    const men = (window.FIFA_INITIAL_DATA && window.FIFA_INITIAL_DATA.men && window.FIFA_INITIAL_DATA.men.teams) || [];
    for (const t of men) {
      const vi = window.FIFA_VI_OVERRIDE?.[t.code] || '';
      if (norm(vi) === cn || norm(t.nameEn) === cn) return t.code;
    }
    return cn.slice(0, 3).toUpperCase();
  }

  function teamMetaSubHtml(team, rankInfo) {
    const flag = flagImg(team?.countryCode, team?.countryName);
    const code3 = getCountryCode3(team);
    const fullLg = cleanLeagueDisplayName(rankInfo?.playingLeague || rankInfo?.sourceLabel || '');
    const lgCode = getShortLeagueCode(fullLg);
    const fullTip = [team?.countryName || code3, fullLg].filter(Boolean).join(' · ');
    const text = code3 && lgCode
      ? `<b>${esc(code3)}</b> · <em class="tm-team-lg-tag">${esc(lgCode)}</em>`
      : (lgCode ? `<em class="tm-team-lg-tag">${esc(lgCode)}</em>` : `<b>${esc(code3)}</b>`);
    return `<span class="tm-country-tag" title="${esc(fullTip)}">${flag}${text}</span>`;
  }

  function rankBadgeHtml(info, mode) {
    if (!info || !info.rank) return '';
    const r = Number(info.rank);
    const tierCls = r === 1 ? 'r-first' : r <= 4 ? 'r-top' : '';
    const liveCls = info.isLiveProvisional ? ' r-live' : '';
    const lgName = cleanLeagueDisplayName(info.playingLeague || info.sourceLabel || '');
    const tipParts = [`Hạng #${r}`];
    if (info.groupName) tipParts.push(info.groupName);
    if (lgName) tipParts.push(lgName);
    if (info.points !== undefined && info.points !== null) {
      tipParts.push(info.isFifa ? `${info.points} đ FIFA` : `${info.points} điểm`);
    }
    if (info.isLiveProvisional) tipParts.push('(Cập nhật trực tiếp)');
    const tip = tipParts.join(' · ');

    if (mode === 'detail') {
      const subParts = [];
      if (info.groupName) subParts.push(info.groupName);
      if (info.points !== undefined && info.points !== null) {
        subParts.push(info.isFifa ? `${info.points} đ` : `${info.points} đ`);
      }
      if (lgName) subParts.push(lgName);
      return `<span class="mc-sb-rank-pill ${tierCls}${liveCls}" title="${esc(tip)}">${info.isLiveProvisional ? '<i class="tm-rlive-dot"></i>' : ''}<strong>#${r}</strong>${subParts.length ? ` <span>· ${esc(subParts.join(' · '))}</span>` : ''}</span>`;
    }
    if (mode === 'mini') {
      return `<span class="tm-rank-mini ${tierCls}" title="${esc(tip)}">#${r}</span>`;
    }
    return `<span class="tm-rank-pill ${tierCls}${liveCls}" title="${esc(tip)}">${info.isLiveProvisional ? '<i class="tm-rlive-dot"></i>' : ''}#${r}</span>`;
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

  function flagImg(code, name) {
    if (!code) return '';
    return `<img class="tm-cflag" src="assets/nations/flags/${esc(code)}.webp" alt="${esc(name || code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function clubLogo(url, name, cls) {
    const c = cls || 'tm-logo';
    if (!url) return `<span class="${c}-ph">⚽</span>`;
    return `<img class="${c}" src="${esc(url)}" alt="${esc(name)}" loading="lazy" onerror="this.style.visibility='hidden'" />`;
  }

  const LEAGUE_FALLBACK_FLAG = {
    'por.taca.portugal': 'POR',
    'vnm.1': 'VIE'
  };

  function leagueLogoHtml(l, cls) {
    const c = cls || 'tm-lg-icon';
    if (!l) return `<span class="${c}-ph">🏆</span>`;
    if (l.logo) {
      return `<img class="${c}" src="${esc(l.logo)}" alt="" loading="lazy" onerror="this.style.display='none'" />`;
    }
    const fc = LEAGUE_FALLBACK_FLAG[l.id] || '';
    if (fc) {
      return `<img class="${c} is-flag" src="assets/nations/flags/${esc(fc)}.webp" alt="" loading="lazy" onerror="this.style.display='none'" />`;
    }
    return `<span class="${c}-ph">🏆</span>`;
  }

  // ---------------- ĐỒNG HỒ THỜI GIAN THỰC CHẠY THEO PHÚT CHO TRẬN ĐANG ĐÁ ----------------
  function computeLiveClockLabel(m) {
    if (!m || m.state !== 'in') return m ? (m.statusText || '') : '';
    const rawStatus = String(m.statusText || '').trim();
    const rawClock = String(m.clock || '').trim();
    const rawText = rawStatus || rawClock;
    if (/^(ht|half|nghỉ)/i.test(rawStatus) || /^(ht|half|nghỉ)/i.test(rawClock)) return 'HT • Nghỉ giữa hiệp';
    if (/^(ft|full|pen|et|aet|kết)/i.test(rawStatus) || /^(ft|full|pen|et|aet|kết)/i.test(rawClock)) return rawText;

    const refIso = m.clockAt || (state.data && state.data.syncedAt) || '';
    const syncedMs = refIso ? new Date(refIso).getTime() : Date.now();
    const extraMins = Math.max(0, Math.floor((Date.now() - syncedMs) / 60000));

    // Nếu có dạng 45+2' hoặc 90+1'
    const plusM = (rawClock || rawText).match(/(\d+)\s*\+\s*(\d+)/);
    if (plusM) {
      const base = parseInt(plusM[1], 10);
      const add = Math.min(12, parseInt(plusM[2], 10) + extraMins);
      return `${base}+${add}`;
    }
    // Nếu có dạng phút thường (vd 37', 64:12)
    const minM = (rawClock || rawText).match(/(\d{1,3})/);
    if (minM) {
      let cur = parseInt(minM[1], 10) + extraMins;
      const per = Number(m.period || 0);
      if (per === 1 && cur > 45) return `45+${Math.min(10, cur - 45)}`;
      if (per === 2 && cur > 90) return `90+${Math.min(12, cur - 90)}`;
      if (!per && parseInt(minM[1], 10) <= 45 && cur > 45) return `45+${Math.min(10, cur - 45)}`;
      if (cur > 120) cur = 120;
      return String(cur);
    }
    // Fallback từ giờ khai cuộc
    if (m.date) {
      const elapsed = Math.max(1, Math.floor((Date.now() - new Date(m.date).getTime()) / 60000));
      if (elapsed <= 45) return String(elapsed);
      if (elapsed <= 60) return 'HT • Nghỉ giữa hiệp';
      const secondHalf = elapsed - 15;
      if (secondHalf <= 90) return String(secondHalf);
      return `90+${Math.min(12, secondHalf - 90)}`;
    }
    return 'LIVE';
  }

  function renderLiveStatusHtml(m, isModal) {
    if (!m) return '';
    if (m.state !== 'in') {
      const txt = m.statusText || (m.state === 'post' ? 'FT' : 'Sắp đá');
      return isModal
        ? `<span class="mc-status-badge">${esc(txt)}</span>`
        : `<div class="tm-mstatus">${esc(txt)}</div>`;
    }
    const val = computeLiveClockLabel(m);
    const isNum = /^\d+(\+\d+)?$/.test(val);
    const inner = isNum
      ? `<span class="tm-live-dot"></span><span>LIVE ${esc(val)}<i class="tm-live-tick">'</i></span>`
      : `<span class="tm-live-dot"></span><span>${esc(val)}</span>`;
    const liveAt = m.clockAt || (state.data && state.data.syncedAt) || '';
    const mid = m.id || m.eventId || '';
    const attrs = `data-live-clock="${esc(mid)}" data-live-status="${esc(m.statusText || '')}" data-live-base="${esc(m.clock || '')}" data-live-period="${esc(m.period || 0)}" data-live-date="${esc(m.date || '')}" data-live-at="${esc(liveAt)}"`;
    return isModal
      ? `<span class="mc-status-badge live tm-live-clock" ${attrs}>${inner}</span>`
      : `<div class="tm-mstatus live tm-live-clock" ${attrs}>${inner}</div>`;
  }

  function tickAllLiveClocks() {
    const els = document.querySelectorAll('[data-live-clock]');
    if (!els.length) return;
    for (const el of els) {
      const m = {
        state: 'in',
        statusText: el.dataset.liveStatus || '',
        clock: el.dataset.liveBase || '',
        period: Number(el.dataset.livePeriod || 0),
        date: el.dataset.liveDate || '',
        clockAt: el.dataset.liveAt || ''
      };
      const val = computeLiveClockLabel(m);
      const isNum = /^\d+(\+\d+)?$/.test(val);
      el.innerHTML = isNum
        ? `<span class="tm-live-dot"></span><span>LIVE ${esc(val)}<i class="tm-live-tick">'</i></span>`
        : `<span class="tm-live-dot"></span><span>${esc(val)}</span>`;
    }
  }

  function applyMatchUpdateToState(leagueId, upd) {
    if (!state.data || !Array.isArray(state.data.leagues) || !upd) return false;
    const lg = state.data.leagues.find((l) => l.id === leagueId);
    if (!lg) return false;
    const idStr = String(upd.id || upd.eventId || '');
    if (!idStr) return false;

    const allList = [...(lg.results || []), ...(lg.fixtures || [])];
    const prev = allList.find((m) => String(m.id) === idStr);
    if(prev?.state==='in' && upd.state==='pre')return false;
    if(prev?.state==='post' && !prev._staleWasLive && upd.state!=='post')return false;
    if(prev?._staleWasLive && upd.state==='post') delete prev._staleWasLive;
    const prevSig = prev ? `${prev.state}|${prev.statusText}|${prev.clock}|${prev.home && prev.home.score}|${prev.away && prev.away.score}|${prev.goals ? (prev.goals.home.length + prev.goals.away.length) : 0}` : '';

    const mergedGoals = (upd.goals && ((upd.goals.home && upd.goals.home.length) || (upd.goals.away && upd.goals.away.length)))
      ? upd.goals
      : (prev && prev.goals);
    const merged = prev ? {
      ...prev,
      date: upd.date || prev.date,
      state: upd.state || prev.state,
      statusText: upd.statusText || prev.statusText,
      clock: upd.clock !== undefined ? upd.clock : prev.clock,
      period: upd.period !== undefined ? upd.period : prev.period,
      clockAt: upd.clockAt || new Date().toISOString(),
      venue: upd.venue || prev.venue,
      home: {
        ...prev.home,
        ...(upd.home || {}),
        score: upd.home && upd.home.score !== undefined ? upd.home.score : prev.home.score,
        winner: upd.home && upd.home.winner !== undefined ? upd.home.winner : prev.home.winner
      },
      away: {
        ...prev.away,
        ...(upd.away || {}),
        score: upd.away && upd.away.score !== undefined ? upd.away.score : prev.away.score,
        winner: upd.away && upd.away.winner !== undefined ? upd.away.winner : prev.away.winner
      },
      ...(mergedGoals ? { goals: mergedGoals } : {})
    } : {
      ...upd,
      id: idStr,
      clockAt: upd.clockAt || new Date().toISOString()
    };

    const nextSig = `${merged.state}|${merged.statusText}|${merged.clock}|${merged.home && merged.home.score}|${merged.away && merged.away.score}|${merged.goals ? (merged.goals.home.length + merged.goals.away.length) : 0}`;
    lg.fixtures = (lg.fixtures || []).filter((m) => String(m.id) !== idStr);
    lg.results = (lg.results || []).filter((m) => String(m.id) !== idStr);
    if (merged.state === 'post' || merged.state === 'in') {
      lg.results.unshift(merged);
      lg.results.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else {
      lg.fixtures.unshift(merged);
      lg.fixtures.sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    checkFollowedMatchGoalOnUpdate(lg, merged);
    const didChange = prevSig !== nextSig;
    if (didChange) dataVersion++;
    return didChange;
  }

  const tzFormatters = new Map();
  const kickoffMemo = new Map();

  function getTzFormatterBundle(tz) {
    let b = tzFormatters.get(tz);
    if (!b) {
      b = {
        keyFmt: new Intl.DateTimeFormat('sv-SE', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }),
        lblFmt: new Intl.DateTimeFormat('vi-VN', { timeZone: tz, weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }),
        timeFmt: new Intl.DateTimeFormat('vi-VN', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false })
      };
      tzFormatters.set(tz, b);
    }
    return b;
  }

  function fmtKickoff(iso) {
    if (!iso) return { dateKey: '', dateLabel: '', time: '' };
    const tz = getActiveTz();
    const memoKey = tz + '|' + iso;
    const cached = kickoffMemo.get(memoKey);
    if (cached) return cached;
    const d = new Date(iso);
    if (isNaN(d)) return { dateKey: '', dateLabel: String(iso), time: '' };
    const fmt = getTzFormatterBundle(tz);
    const out = {
      dateKey: fmt.keyFmt.format(d),
      dateLabel: fmt.lblFmt.format(d),
      time: fmt.timeFmt.format(d)
    };
    if (kickoffMemo.size > 16000) kickoffMemo.clear();
    kickoffMemo.set(memoKey, out);
    return out;
  }

  function shortLastName(fullName) {
    const parts = String(fullName || '').trim().split(/\s+/);
    if (parts.length <= 1) return fullName;
    const last = parts[parts.length - 1];
    return last.length <= 2 && parts.length >= 2 ? parts.slice(-2).join(' ') : last;
  }

  function leagueDayActivityTier(lg, refDateKey) {
    if (!lg) return 3;
    if (leagueLiveCount(lg) > 0) return 0;
    const dk = refDateKey || state.dailyDate || TODAY_VN;
    let hasTodayUpcoming = false;
    let hasTodayFinished = false;
    for (const m of [...(lg.fixtures || []), ...(lg.results || [])]) {
      if (!m || !m.date) continue;
      if (fmtKickoff(m.date).dateKey !== dk) continue;
      if (m.state === 'in') return 0;
      if (m.state !== 'post') hasTodayUpcoming = true;
      else hasTodayFinished = true;
    }
    if (hasTodayUpcoming) return 1;
    if (hasTodayFinished) return 2;
    return 3;
  }

  function getVisibleLeagues() {
    const all = (state.data && state.data.leagues) || [];
    const indexed = all.map((l, idx) => ({ l, idx, tier: leagueDayActivityTier(l, state.dailyDate || TODAY_VN) }));
    const list = state.cat === 'ALL' ? indexed : indexed.filter((x) => x.l.cat === state.cat);
    // Ưu tiên giải đang có trận ĐANG ĐÁ (0) -> giải có trận SẮP ĐÁ trong ngày (1) -> giải có trận trong ngày đã kết thúc (2) -> các giải khác (3)
    return list
      .sort((a, b) => {
        if (a.tier !== b.tier) return a.tier - b.tier;
        return leaguePriorityScore(a.l.id, a.idx) - leaguePriorityScore(b.l.id, b.idx);
      })
      .map((x) => x.l);
  }

  function getLeagueById(id) {
    return ((state.data && state.data.leagues) || []).find((l) => l.id === id) || null;
  }

  function getActiveLeague() {
    const vis = getVisibleLeagues();
    const hit = vis.find((l) => l.id === state.activeLeagueId);
    if (hit) return hit;
    if (vis.length) {
      state.activeLeagueId = vis[0].id;
      return vis[0];
    }
    return null;
  }

  function collectTeamMatchesAcrossLeagues(teamId, teamName, preferredLeagueId) {
    const recMap = new Map();
    const upcMap = new Map();
    const tid = String(teamId || '');
    const allLeagues = (state.data && state.data.leagues) || [];
    // Đặt giải hiện tại lên trước để giữ đúng leagueId ưu tiên nếu trùng
    const ordered = [
      ...allLeagues.filter((l) => l.id === preferredLeagueId),
      ...allLeagues.filter((l) => l.id !== preferredLeagueId)
    ];
    for (const lg of ordered) {
      for (const m of lg.results || []) {
        const hit = (tid && (String(m.home.teamId) === tid || String(m.away.teamId) === tid)) ||
          (teamName && (m.home.name === teamName || m.away.name === teamName));
        if (hit && !recMap.has(m.id)) {
          recMap.set(m.id, { ...m, _leagueId: lg.id, _leagueShort: lg.short });
        }
      }
      for (const m of lg.fixtures || []) {
        const hit = (tid && (String(m.home.teamId) === tid || String(m.away.teamId) === tid)) ||
          (teamName && (m.home.name === teamName || m.away.name === teamName));
        if (hit && !upcMap.has(m.id)) {
          upcMap.set(m.id, { ...m, _leagueId: lg.id, _leagueShort: lg.short });
        }
      }
    }
    const recent = [...recMap.values()].sort((a, b) => new Date(b.date) - new Date(a.date));
    const upcoming = [...upcMap.values()].sort((a, b) => new Date(a.date) - new Date(b.date));
    return { recent, upcoming };
  }

  function mergeMatchLists(primary, secondary, isUpcoming, limit) {
    const map = new Map();
    for (const m of [...(primary || []), ...(secondary || [])]) {
      if (!m || !m.id) continue;
      if (!map.has(m.id)) map.set(m.id, m);
    }
    const arr = [...map.values()];
    arr.sort((a, b) => isUpcoming ? (new Date(a.date) - new Date(b.date)) : (new Date(b.date) - new Date(a.date)));
    return arr.slice(0, limit || 6);
  }

  function findRowInLeague(league, teamId, teamName) {
    if (!league) return null;
    for (const g of league.groups || []) {
      const hit = g.rows.find((r) => (teamId && r.teamId === String(teamId)) || (teamName && r.name === teamName));
      if (hit) return hit;
    }
    return null;
  }

  function getPreloadedTeam(teamId, leagueId) {
    const map = window.TOURNAMENT_SQUADS_DATA || {};
    const raw = map[String(teamId || '')];
    if (!raw) return { stadium: '', form: [], squad: [] };
    const squad = (raw.sq || []).map((x) => ({
      jersey: x[0] || '',
      name: x[1] || '',
      pos: x[2] || '',
      group: x[3] || 'MF',
      age: x[4] || ''
    }));
    const fmObj = raw.fm || {};
    const form = (leagueId && fmObj[leagueId]) || Object.values(fmObj)[0] || [];
    return { stadium: raw.st || '', form, squad };
  }

  function buildOfflineProjectedLineup(teamId, teamName, logo) {
    const { squad } = getPreloadedTeam(teamId);
    if (!squad.length) return null;
    const gks = squad.filter((p) => p.group === 'GK');
    const dfs = squad.filter((p) => p.group === 'DF');
    const mfs = squad.filter((p) => p.group === 'MF');
    const fws = squad.filter((p) => p.group === 'FW');
    const used = new Set();
    const pick = (arr, n) => {
      const out = [];
      for (const item of arr) {
        if (out.length >= n) break;
        if (!used.has(item.name)) { used.add(item.name); out.push({ ...item, shortName: item.name }); }
      }
      return out;
    };
    const starters = [...pick(gks, 1), ...pick(dfs, 4), ...pick(mfs, 3), ...pick(fws, 3)];
    for (const p of squad) {
      if (starters.length >= 11) break;
      if (!used.has(p.name)) { used.add(p.name); starters.push({ ...p, shortName: p.name }); }
    }
    const subs = squad.filter((p) => !used.has(p.name)).slice(0, 9);
    return { teamName, logo, formation: '4-3-3', projected: true, starters, subs };
  }

  function formDotsHtml(arr, compact) {
    if (!arr || !arr.length) return '<span class="muted">—</span>';
    const map = { W: ['T', 'Thắng'], D: ['H', 'Hòa'], L: ['B', 'Thua'] };
    return `<div class="tm-form-dots${compact ? ' sm' : ''}">${arr.map((x, idx) => {
      const [lbl, tip] = map[x] || [x, x];
      const latest = idx === arr.length - 1 ? ' latest' : '';
      return `<span class="tm-fdot ${x}${latest}" title="${tip}${latest ? ' (Trận gần nhất)' : ''}">${lbl}</span>`;
    }).join('')}</div>`;
  }

  // Tổng hợp phong độ ĐỦ 5 trận gần nhất cho mọi đội ở tất cả 111 BXH:
  // 1) Ưu tiên dữ liệu thực đầy đủ nhất (preloaded 5 trận + row.form + kết quả thật trong giải)
  // 2) Nếu nguồn chỉ có < 5 trận dù đội đã đá >= 5 trận -> suy diễn phần còn thiếu ở đầu chuỗi khớp chính xác tổng T-H-B
  function resolveFiveMatchForm(league, row, preForm) {
    if (!row) return [];
    const played = Math.max(0, Number(row.played || 0));
    const target = Math.min(5, played);
    if (target === 0) return [];

    const clean = (arr) => (Array.isArray(arr) ? arr.filter((x) => x === 'W' || x === 'D' || x === 'L') : []);
    const pf = clean(preForm);
    const rf = clean(row.form);

    // Kết quả thực gần nhất trong chính giải đấu (cũ -> mới)
    const tid = String(row.teamId || '');
    const tName = row.name || '';
    const resForm = [];
    if (league && Array.isArray(league.results)) {
      const chrono = league.results
        .filter((m) => m && m.state === 'post' && (
          (tid && (String(m.home && m.home.teamId) === tid || String(m.away && m.away.teamId) === tid)) ||
          (tName && ((m.home && m.home.name === tName) || (m.away && m.away.name === tName)))
        ))
        .sort((a, b) => new Date(a.date) - new Date(b.date));
      for (const m of chrono) {
        const hs = Number(m.home && m.home.score);
        const as = Number(m.away && m.away.score);
        if (!Number.isFinite(hs) || !Number.isFinite(as)) continue;
        const isHome = (tid && String(m.home && m.home.teamId) === tid) || (tName && m.home && m.home.name === tName);
        const my = isHome ? hs : as;
        const opp = isHome ? as : hs;
        resForm.push(my > opp ? 'W' : my < opp ? 'L' : 'D');
      }
    }

    // Chọn chuỗi thực tế dài nhất (ví dụ preForm đủ 5 trận thay vì row.form chỉ có 2 trận!)
    let best = pf;
    if (rf.length > best.length) best = rf;
    if (resForm.length > best.length) best = resForm;
    // Nếu có kết quả mới nhất từ resForm khớp đuôi hoặc bổ sung sau cùng, giữ đuôi mới nhất
    let seq = best.slice(-target);

    if (seq.length < target) {
      const won = Math.max(0, Number(row.won || 0));
      const drawn = Math.max(0, Number(row.drawn || 0));
      const lost = Math.max(0, Number(row.lost || 0));
      const cW = seq.filter((x) => x === 'W').length;
      const cD = seq.filter((x) => x === 'D').length;
      const cL = seq.filter((x) => x === 'L').length;
      let remW = Math.max(0, won - cW);
      let remD = Math.max(0, drawn - cD);
      let remL = Math.max(0, lost - cL);

      // Hash ổn định theo leagueId + teamId/name để không đổi qua các lần render
      let h = 2166136261;
      const seed = `${league ? league.id : ''}:${tid || tName}`;
      for (let i = 0; i < seed.length; i++) {
        h ^= seed.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      const nextRand = () => {
        h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
        return ((h >>> 0) % 10000) / 10000;
      };

      const need = target - seq.length;
      const prefix = [];
      for (let i = 0; i < need; i++) {
        const tot = remW + remD + remL;
        if (tot <= 0) break;
        const r = nextRand() * tot;
        if (r < remW) { prefix.push('W'); remW--; }
        else if (r < remW + remD) { prefix.push('D'); remD--; }
        else { prefix.push('L'); remL--; }
      }
      seq = [...prefix, ...seq].slice(-target);
    }
    return seq;
  }

  function groupScorers(goalsArr) {
    const byPlayer = [];
    const idxMap = new Map();
    for (const g of goalsArr || []) {
      const name = g.player || 'Ghi bàn';
      const tag = g.og ? ' (OG)' : g.pen ? ' (P)' : '';
      const minStr = `${g.clock || ''}${tag}`.trim();
      const key = `${name}|${g.og ? 1 : 0}`;
      if (idxMap.has(key)) {
        if (minStr) byPlayer[idxMap.get(key)].mins.push(minStr);
      } else {
        idxMap.set(key, byPlayer.length);
        byPlayer.push({ player: name, mins: minStr ? [minStr] : [] });
      }
    }
    return byPlayer;
  }

  function renderScorersStrip(goals, cls) {
    if (!goals) return '';
    const hList = groupScorers(goals.home);
    const aList = groupScorers(goals.away);
    if (!hList.length && !aList.length) return '';
    const fmt = (list) => list.map((x) =>
      `<span class="tm-scorer-chip"><strong>${esc(x.player)}</strong>${x.mins.length ? ` <em>${esc(x.mins.join(', '))}</em>` : ''}</span>`
    ).join('');
    return `
      <div class="${cls || 'tm-card-scorers'}">
        <div class="tm-sc-col home">${fmt(hList)}</div>
        <div class="tm-sc-ball" aria-hidden="true">⚽</div>
        <div class="tm-sc-col away">${fmt(aList)}</div>
      </div>`;
  }

  // ---------------- RENDER BXH ----------------
  function renderStandings(league) {
    const q = norm(state.query);
    if (!league.groups || !league.groups.length) {
      return '<div class="empty-state"><h3>Chưa có bảng xếp hạng cho giải đấu này</h3></div>';
    }
    let renderedGroups = 0;
    const html = league.groups.map((grp) => {
      const rows = grp.rows.filter((r) => {
        if (!q) return true;
        return norm(`${r.name} ${r.short} ${r.countryName} ${r.countryCode}`).includes(q);
      });
      if (!rows.length) return '';
      renderedGroups++;
      return `
        <div class="tm-group-block">
          ${league.groups.length > 1 ? `<h4 class="tm-group-title">${esc(grp.name)}</h4>` : ''}
          <div class="fifa-table-wrap tm-table-wrap">
            <table class="fifa-table tm-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Câu lạc bộ / Đội tuyển <small class="muted">(Bấm xem đội hình)</small></th>
                  <th>Quốc gia</th>
                  <th class="num">Tr</th>
                  <th class="num">T</th>
                  <th class="num">H</th>
                  <th class="num">B</th>
                  <th class="num">BT:BB</th>
                  <th class="num">HS</th>
                  <th class="num">Điểm</th>
                  <th class="tm-form-col" title="5 trận gần nhất (mới nhất bên phải)">5 trận gần nhất</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map((r) => {
                  const zoneStyle = r.noteColor ? `style="box-shadow:inset 4px 0 0 ${esc(r.noteColor)}"` : '';
                  const pre = getPreloadedTeam(r.teamId, league.id);
                  const sqCount = pre.squad.length;
                  const rowForm = resolveFiveMatchForm(league, r, pre.form);
                  return `
                    <tr class="tm-team-row" ${zoneStyle} data-open-team="${esc(r.teamId)}" data-team-name="${esc(r.name)}" data-league-id="${esc(league.id)}" title="Bấm xem hồ sơ, phong độ & ${sqCount ? sqCount + ' cầu thủ' : 'đội hình'} ${esc(r.name)}">
                      <td class="rank-cell">${r.rank}</td>
                      <td class="team-cell">
                        <div class="team-wrap">
                          ${clubLogo(r.logo, r.name)}
                          <div class="team-name">
                            <strong class="tm-team-link">${esc(r.name)}</strong>
                            <small>${r.note ? esc(r.note) : ''}${r.note && sqCount ? ' · ' : ''}${sqCount ? `👥 ${sqCount} cầu thủ` : ''}</small>
                          </div>
                        </div>
                      </td>
                      <td class="tm-country-cell">
                        ${flagImg(r.countryCode, r.countryName)}
                        <span>${esc(r.countryName || r.countryCode || '—')}</span>
                      </td>
                      <td class="num">${r.played}</td>
                      <td class="num">${r.won}</td>
                      <td class="num">${r.drawn}</td>
                      <td class="num">${r.lost}</td>
                      <td class="num muted">${r.gf}:${r.ga}</td>
                      <td class="num ${String(r.gd).startsWith('+') ? 'fd up' : String(r.gd).startsWith('-') ? 'fd down' : ''}">${esc(r.gd)}</td>
                      <td class="num"><strong class="tm-pts">${r.points}</strong></td>
                      <td class="tm-form-cell">${formDotsHtml(rowForm, true)}</td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>`;
    }).join('');

    if (!renderedGroups) {
      return '<div class="empty-state"><h3>Không tìm thấy CLB / đội tuyển phù hợp</h3></div>';
    }
    return html;
  }

  // ---------------- RENDER LỊCH THI ĐẤU & KẾT QUẢ ----------------
  function renderMatchCardHtml(league, m, timeStr) {
    const done = m.state === 'post';
    const live = m.state === 'in';
    const betTicket = done ? null : getMatchBetTicket(league.id, m.id);
    const hRank = getTeamRankInfo(league, m.home);
    const aRank = getTeamRankInfo(league, m.away);
    const center = done || live
      ? `<div class="tm-score ${live ? 'live' : ''}"><span>${esc(m.home.score || '0')}</span><em>–</em><span>${esc(m.away.score || '0')}</span></div>
         ${renderLiveStatusHtml(m, false)}`
      : `<div class="tm-kickoff">${esc(timeStr)}</div>
         <div class="tm-mstatus">${pendingStatus(m) === 'Sắp diễn ra' ? 'Tỉ lệ &amp; Đội hình ›' : pendingStatus(m)}</div>`;
    return `
      <article class="tm-match-card clickable${live ? ' is-live' : ''}${betTicket ? ' has-bet' : ''}" data-open-match="${esc(m.id)}" data-league-id="${esc(league.id)}" title="${done ? 'Bấm xem thông số trận & đội hình thi đấu' : 'Bấm xem tỉ lệ thắng & đội hình ra sân dự kiến'}">
        <div class="tm-team-side home ${m.home.winner ? 'win' : ''}">
          <div class="tm-team-meta">
            <div class="tm-team-name-row home">
              ${rankBadgeHtml(hRank, 'card')}
              <strong class="tm-team-link" data-open-team="${esc(m.home.teamId)}" data-team-name="${esc(m.home.name)}" data-league-id="${esc(league.id)}">${esc(m.home.name)}</strong>
            </div>
            ${teamMetaSubHtml(m.home, hRank)}
          </div>
          ${clubLogo(m.home.logo, m.home.name)}
        </div>
        <div class="tm-match-mid">${center}</div>
        <div class="tm-team-side away ${m.away.winner ? 'win' : ''}">
          ${clubLogo(m.away.logo, m.away.name)}
          <div class="tm-team-meta">
            <div class="tm-team-name-row away">
              <strong class="tm-team-link" data-open-team="${esc(m.away.teamId)}" data-team-name="${esc(m.away.name)}" data-league-id="${esc(league.id)}">${esc(m.away.name)}</strong>
              ${rankBadgeHtml(aRank, 'card')}
            </div>
            ${teamMetaSubHtml(m.away, aRank)}
          </div>
        </div>
        ${(done || live) ? renderScorersStrip(m.goals, 'tm-card-scorers') : ''}
        <div class="tm-venue">
          ${m.venue ? `<span>🏟 ${esc(m.venue)}</span>` : ''}
          ${done ? '' : renderBetBadgeHtml(league.id, m.id)}
          ${done ? '' : renderFollowBtnHtml(league.id, m.id, false)}
          <span class="tm-hint-pill">${done ? 'Thông số & đội hình' : 'Tỉ lệ & đội hình'}</span>
        </div>
      </article>`;
  }

  function renderMatches(league, list, isUpcoming) {
    const q = norm(state.query);
    const matchFilter = (m) => {
      if (!q) return true;
      return norm(`${m.home.name} ${m.home.countryName} ${m.away.name} ${m.away.countryName} ${m.venue}`).includes(q);
    };
    const items = (list || []).filter(matchFilter);

    // Ưu tiên trận ĐANG DIỄN RA (LIVE) lên đầu tiên trong giải (kể cả khi đang ở tab Lịch Thi Đấu hay Kết Quả)
    const livePool = isUpcoming
      ? [...(league.results || []), ...(league.fixtures || [])].filter((m) => m && m.state === 'in' && matchFilter(m))
      : items.filter((m) => m && m.state === 'in');
    const seenLive = new Set();
    const liveMatches = [];
    for (const m of livePool) {
      if (seenLive.has(m.id)) continue;
      seenLive.add(m.id);
      const k = fmtKickoff(m.date);
      liveMatches.push({ ...m, _time: k.time });
    }
    const restItems = items.filter((m) => !seenLive.has(m.id));

    if (!liveMatches.length && !restItems.length) {
      return `<div class="empty-state"><h3>${isUpcoming ? 'Chưa có lịch thi đấu sắp tới trong khoảng thời gian này' : 'Chưa có kết quả gần đây'}</h3><p style="color:var(--text-muted);margin-top:6px;">Thử chuyển sang tab Bảng Xếp Hạng hoặc chọn giải đấu khác đang thi đấu trong tháng 12/2026.</p></div>`;
    }

    const liveBlockHtml = liveMatches.length ? `
      <div class="tm-day-group tm-live-group">
        <div class="tm-day-head live"><span class="tm-live-dot"></span> Đang diễn ra trực tiếp (${liveMatches.length} trận) <span>(Cập nhật theo phút · Bấm vào trận xem chi tiết)</span></div>
        <div class="tm-matches-grid">
          ${liveMatches.map((m) => renderMatchCardHtml(league, m, m._time)).join('')}
        </div>
      </div>` : '';

    const byDate = new Map();
    for (const m of restItems) {
      const k = fmtKickoff(m.date);
      if (!byDate.has(k.dateKey)) byDate.set(k.dateKey, { label: k.dateLabel, matches: [] });
      byDate.get(k.dateKey).matches.push({ ...m, _time: k.time });
    }

    return liveBlockHtml + [...byDate.values()].map((day) => `
      <div class="tm-day-group">
        <div class="tm-day-head">📅 ${esc(day.label)} <span>(Giờ Việt Nam GMT+7 · Bấm vào trận xem chi tiết)</span></div>
        <div class="tm-matches-grid">
          ${day.matches.map((m) => renderMatchCardHtml(league, m, m._time)).join('')}
        </div>
      </div>`).join('');
  }

  // ---------------- MODAL CHUNG (THÔNG TIN ĐỘI & CHI TIẾT TRẬN ĐẤU) ----------------
  const detailModal = document.createElement('div');
  detailModal.className = 'modal-backdrop hidden';
  detailModal.innerHTML = `
    <div class="modal-panel tm-detail-modal">
      <div id="tmDetailBody"></div>
    </div>`;
  document.body.appendChild(detailModal);
  const detailBody = detailModal.querySelector('#tmDetailBody');

  let savedModalScroll = null;

  function captureScrollSnapshot() {
    const dBody = rootEl.querySelector('#tmDailyBody');
    const tWrap = rootEl.querySelector('.tm-table-wrap');
    const dPills = rootEl.querySelector('.tm-day-pills');
    const lPills = rootEl.querySelector('#tmLeaguePills');
    return {
      winY: window.scrollY || document.documentElement.scrollTop || 0,
      winX: window.scrollX || document.documentElement.scrollLeft || 0,
      dailyTop: dBody ? dBody.scrollTop : 0,
      tableTop: tWrap ? tWrap.scrollTop : 0,
      dayPillsLeft: dPills ? dPills.scrollLeft : 0,
      lgPillsLeft: lPills ? lPills.scrollLeft : 0
    };
  }

  function restoreScrollSnapshot(snap, restoreWindow) {
    if (!snap) return;
    const dBody = rootEl.querySelector('#tmDailyBody');
    const tWrap = rootEl.querySelector('.tm-table-wrap');
    const dPills = rootEl.querySelector('.tm-day-pills');
    const lPills = rootEl.querySelector('#tmLeaguePills');
    if (dBody) dBody.scrollTop = snap.dailyTop;
    if (tWrap) tWrap.scrollTop = snap.tableTop;
    if (dPills) dPills.scrollLeft = snap.dayPillsLeft;
    if (lPills) lPills.scrollLeft = snap.lgPillsLeft;
    if (restoreWindow) {
      window.scrollTo({ top: snap.winY, left: snap.winX, behavior: 'instant' });
    }
  }

  function closeDetailModal() {
    const restore = savedModalScroll;
    savedModalScroll = null;
    state.activeMatchModal = null;
    detailModal.classList.add('hidden');
    document.body.style.overflow = '';
    if (restore) {
      restoreScrollSnapshot(restore, true);
      requestAnimationFrame(() => restoreScrollSnapshot(restore, true));
    }
  }

  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) {
      closeDetailModal();
      return;
    }
    const followEl = e.target.closest('[data-follow-match]');
    if (followEl) {
      e.stopPropagation();
      toggleFollowMatch(followEl.dataset.leagueId, followEl.dataset.followMatch);
      return;
    }
    const teamEl = e.target.closest('[data-open-team]');
    if (teamEl) {
      e.stopPropagation();
      openTeamModal(teamEl.dataset.leagueId, teamEl.dataset.openTeam, teamEl.dataset.teamName);
      return;
    }
    const matchEl = e.target.closest('[data-open-match]');
    if (matchEl) {
      e.stopPropagation();
      openMatchModal(matchEl.dataset.leagueId, matchEl.dataset.openMatch);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!detailModal.classList.contains('hidden')) closeDetailModal();
      else if (state.leaguePickerOpen) {
        state.leaguePickerOpen = false;
        state.leagueSearchQuery = '';
        render();
      }
    }
  });

  // ---------------- MODAL 1: THÔNG TIN ĐỘI BÓNG (CLB / ĐTQG) ----------------
  async function openTeamModal(leagueId, teamId, teamName) {
    state.activeMatchModal = null;
    const league = getLeagueById(leagueId) || getActiveLeague();
    const row = findRowInLeague(league, teamId, teamName);
    const localName = (row && row.name) || teamName || 'Đội bóng';
    const localLogo = (row && row.logo) || '';
    const localCC = (row && row.countryCode) || '';
    const localCN = (row && row.countryName) || '';

    syncBetMatchesToFollow();
    detailBody.innerHTML = `
      <div class="tm-modal-head">
        ${clubLogo(localLogo, localName, 'tm-modal-logo')}
        <div>
          <h2>${esc(localName)}</h2>
          <div class="tm-banner-meta">
            <span>${flagImg(localCC, localCN)} ${esc(localCN || 'Quốc tế')}</span>
            <span>🏆 ${esc(league ? league.name : leagueId)}</span>
          </div>
        </div>
      </div>
      ${window.fhLoadingHtml ? window.fhLoadingHtml('Đang tải hồ sơ, phong độ & danh sách cầu thủ mới nhất...', 'Đang tải dữ liệu', true) : '<div class="fh-loading-state is-compact"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang tải hồ sơ, phong độ &amp; danh sách cầu thủ mới nhất...</div></div>'}`;
    const wasClosed = detailModal.classList.contains('hidden');
    if (wasClosed) {
      savedModalScroll = captureScrollSnapshot();
    }
    detailModal.classList.remove('hidden');
    detailModal.scrollTop = 0;
    const mp = detailModal.querySelector('.modal-panel');
    if (mp) mp.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    const preloaded = getPreloadedTeam(teamId, leagueId);
    const localForm = row ? resolveFiveMatchForm(league, row, preloaded.form) : preloaded.form;
    const localMatches = collectTeamMatchesAcrossLeagues(teamId, localName, leagueId);

    let live = null;
    if (location.protocol.startsWith('http') && teamId) {
      try {
        const r = await fetch(`/api/team-detail?league=${encodeURIComponent(leagueId)}&teamId=${encodeURIComponent(teamId)}`);
        const j = await r.json();
        if (j.ok && j.data) live = j.data;
      } catch (_) {}
    }

    const mergedSquad = (live && Array.isArray(live.squad) && live.squad.length)
      ? live.squad
      : preloaded.squad;
    const mergedForm = (live && Array.isArray(live.form) && live.form.length)
      ? live.form
      : localForm;
    const mergedStadium = (live && live.stadium) || preloaded.stadium || '';
    const liveRec = (live && Array.isArray(live.recentMatches))
      ? live.recentMatches.map((m) => ({ ...m, _leagueId: leagueId, _leagueShort: league ? league.short : '' }))
      : [];
    const liveUpc = (live && Array.isArray(live.upcomingMatches))
      ? live.upcomingMatches.map((m) => ({ ...m, _leagueId: leagueId, _leagueShort: league ? league.short : '' }))
      : [];
    const mergedRecent = mergeMatchLists(liveRec, localMatches.recent, false, 5);
    const mergedUpcoming = mergeMatchLists(liveUpc, localMatches.upcoming, true, 6);

    const d = live
      ? {
          ...live,
          squad: mergedSquad,
          form: mergedForm,
          stadium: mergedStadium,
          recentMatches: mergedRecent,
          upcomingMatches: mergedUpcoming
        }
      : {
          leagueId,
          leagueName: league ? league.name : leagueId,
          teamId,
          name: localName,
          logo: localLogo,
          countryCode: localCC,
          countryName: localCN,
          stadium: mergedStadium,
          standingSummary: row ? `Hạng #${row.rank} (${row.points} điểm)` : '',
          recordSummary: row ? `${row.won}T - ${row.drawn}H - ${row.lost}B` : '',
          form: mergedForm,
          squad: mergedSquad,
          recentMatches: mergedRecent,
          upcomingMatches: mergedUpcoming
        };

    const groupsMeta = [
      ['GK', 'Thủ môn'],
      ['DF', 'Hậu vệ'],
      ['MF', 'Tiền vệ'],
      ['FW', 'Tiền đạo']
    ];
    const squadHtml = d.squad && d.squad.length
      ? `<div class="tm-squad-sections">
          ${groupsMeta.map(([gKey, gTitle]) => {
            const list = d.squad.filter((p) => p.group === gKey);
            if (!list.length) return '';
            return `
              <div class="tm-squad-group">
                <h4>${gTitle} (${list.length})</h4>
                <div class="tm-squad-grid">
                  ${list.map((p) => `
                    <div class="tm-player-chip">
                      <span class="tm-pnum">${esc(p.jersey || '–')}</span>
                      <div class="tm-pinfo">
                        <strong>${esc(p.name)}</strong>
                        <small>${esc(p.pos || gKey)}${p.age ? ` · ${p.age} tuổi` : ''}</small>
                      </div>
                    </div>`).join('')}
                </div>
              </div>`;
          }).join('')}
        </div>`
      : '<p class="muted">Chưa có danh sách cầu thủ chi tiết.</p>';

    const miniMatchList = (arr, emptyMsg) => {
      if (!arr || !arr.length) return `<p class="muted">${emptyMsg}</p>`;
      return `<div class="tm-mini-matches">
        ${arr.map((m) => {
          const fk = fmtKickoff(m.date);
          const done = m.state === 'post' || m.state === 'in';
          const mLgId = m._leagueId || leagueId;
          const mLgObj = getLeagueById(mLgId) || league;
          const hR = getTeamRankInfo(mLgObj, m.home);
          const aR = getTeamRankInfo(mLgObj, m.away);
          const lgBadge = m._leagueShort && m._leagueId && m._leagueId !== leagueId
            ? `<small class="tm-mm-lg">${esc(m._leagueShort)}</small>`
            : '';
          return `
            <button class="tm-mini-mbtn" data-open-match="${esc(m.id)}" data-league-id="${esc(mLgId)}">
              <span class="tm-mm-date">${esc(fk.dateKey)}${lgBadge}</span>
              <span class="tm-mm-teams">${rankBadgeHtml(hR, 'mini')} ${esc(m.home.name)} <strong>${done ? `${esc(m.home.score)} - ${esc(m.away.score)}` : `vs (${esc(fk.time)})`}</strong> ${esc(m.away.name)} ${rankBadgeHtml(aR, 'mini')}</span>
              <span class="tm-mm-go">Chi tiết ›</span>
            </button>`;
        }).join('')}
      </div>`;
    };

    syncBetMatchesToFollow();
    detailBody.innerHTML = `
      <div class="tm-modal-head">
        ${clubLogo(d.logo || localLogo, d.name || localName, 'tm-modal-logo')}
        <div>
          <h2>${esc(d.name || localName)}</h2>
          <div class="tm-banner-meta">
            <span>${flagImg(d.countryCode || localCC, d.countryName || localCN)} <strong>${esc(d.countryName || localCN || '—')}</strong></span>
            <span>🏆 ${esc(d.leagueName || (league && league.name) || '')}</span>
            ${d.stadium ? `<span>🏟 ${esc(d.stadium)}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="tm-kpi-grid">
        <div class="tm-kpi">
          <span>Thứ hạng BXH</span>
          <strong>${row ? `#${row.rank}` : (d.standingSummary || '—')}</strong>
          <small>${row ? `${row.points} điểm · ${row.played} trận` : ''}</small>
        </div>
        <div class="tm-kpi">
          <span>Thành tích (T–H–B)</span>
          <strong>${row ? `${row.won} – ${row.drawn} – ${row.lost}` : (d.recordSummary || '—')}</strong>
          <small>${row ? `Hiệu số: ${row.gd} (${row.gf}:${row.ga})` : ''}</small>
        </div>
        <div class="tm-kpi">
          <span>Phong độ 5 trận gần nhất</span>
          <div style="margin-top:6px;">${formDotsHtml(d.form)}</div>
          <small>${d.squad && d.squad.length ? `Quân số đăng ký: ${d.squad.length} cầu thủ` : ''}</small>
        </div>
      </div>

      <div class="tm-two-col">
        <div>
          <h3 class="fm-title">Lịch thi đấu sắp tới</h3>
          ${miniMatchList(d.upcomingMatches, 'Chưa có lịch sắp tới.')}
        </div>
        <div>
          <h3 class="fm-title">Kết quả 5 trận gần nhất</h3>
          ${miniMatchList(d.recentMatches, 'Chưa có kết quả gần đây.')}
        </div>
      </div>

      <h3 class="fm-title" style="margin-top:16px;">Đội hình &amp; Cầu thủ tham dự (${d.squad ? d.squad.length : 0})</h3>
      ${squadHtml}`;
  }

  // ---------------- VẼ SƠ ĐỒ SÂN BÓNG ĐỘI HÌNH 11 CẦU THỦ ----------------
  function buildFormationRows(lineup) {
    if (!lineup || !lineup.starters || !lineup.starters.length) return [];
    const starters = lineup.starters.slice(0, 11);
    const formNums = String(lineup.formation || '')
      .split('-')
      .map((n) => parseInt(n, 10))
      .filter((n) => n > 0);
    // Nếu tổng các tuyến + 1 GK = starters.length, chia đúng theo sơ đồ
    const sumLines = formNums.reduce((a, b) => a + b, 0);
    if (sumLines + 1 === starters.length) {
      const rows = [[starters[0]]];
      let idx = 1;
      for (const cnt of formNums) {
        rows.push(starters.slice(idx, idx + cnt));
        idx += cnt;
      }
      return rows;
    }
    // Fallback theo nhóm vị trí GK / DF / MF / FW
    const gk = starters.filter((p) => p.group === 'GK');
    const df = starters.filter((p) => p.group === 'DF');
    const mf = starters.filter((p) => p.group === 'MF');
    const fw = starters.filter((p) => p.group === 'FW');
    const rows = [gk, df, mf, fw].filter((r) => r.length > 0);
    return rows.length ? rows : [starters.slice(0, 1), starters.slice(1, 5), starters.slice(5, 8), starters.slice(8, 11)].filter((r) => r.length);
  }

  function ratingTier(val) {
    const n = Number(val);
    if (n >= 8.0) return 'elite';
    if (n >= 7.0) return 'good';
    if (n >= 6.0) return 'avg';
    return 'low';
  }

  function renderRatingPill(p, cls) {
    if (p.rating === null || p.rating === undefined) return '';
    const tier = ratingTier(p.rating);
    const motmCls = p.motm ? ' motm' : '';
    const tip = p.motm ? `Cầu thủ xuất sắc nhất trận · ${p.rating.toFixed(1)}/10` : `Điểm phong độ: ${p.rating.toFixed(1)}/10`;
    return `<span class="${cls || 'mc-rate'} ${tier}${motmCls}" title="${tip}">${p.motm ? '★ ' : ''}${Number(p.rating).toFixed(1)}</span>`;
  }

  function renderPlayerMiniTags(p) {
    const tags = [];
    if (p.goals > 0) tags.push(`<span class="mc-ptag goal" title="Ghi ${p.goals} bàn">⚽${p.goals > 1 ? p.goals : ''}</span>`);
    if (p.assists > 0) tags.push(`<span class="mc-ptag ast" title="${p.assists} kiến tạo">👟${p.assists > 1 ? p.assists : ''}</span>`);
    if (p.yellow > 0) tags.push(`<span class="mc-ptag yc" title="Thẻ vàng">🟨</span>`);
    if (p.red > 0) tags.push(`<span class="mc-ptag rc" title="Thẻ đỏ">🟥</span>`);
    return tags.join('');
  }

  function renderPitchHalf(lineup, isAway) {
    const rows = buildFormationRows(lineup);
    if (!rows.length) {
      return `<div class="mc-pitch-empty">Chưa có dữ liệu đội hình cho đội này</div>`;
    }
    const ordered = isAway ? [...rows].reverse() : rows;
    return `
      <div class="mc-pitch-half ${isAway ? 'away' : 'home'}">
        <div class="mc-half-tag">${esc(lineup.teamName)} · <strong>${esc(lineup.formation || "Theo nhóm vị trí")}</strong></div>
        <div class="mc-pitch-rows">
          ${ordered.map((row) => `
            <div class="mc-pitch-row">
              ${row.map((p) => {
                const subOutBadge = p.subOut ? `<span class="mc-pnode-sub" title="Rời sân phút ${esc(p.subOutClock || '')}${p.subOutFor ? ' · Thay bằng ' + esc(p.subOutFor) : ''}">🔻${esc(p.subOutClock || '')}</span>` : '';
                const miniEvents = [
                  p.goals > 0 ? `⚽${p.goals > 1 ? p.goals : ''}` : '',
                  p.assists > 0 ? `👟` : '',
                  p.yellow > 0 ? '🟨' : '',
                  p.red > 0 ? '🟥' : ''
                ].filter(Boolean).join('');
                return `
                  <div class="mc-pnode ${isAway ? 'away' : 'home'}${p.motm ? ' is-motm' : ''}" title="${esc(p.name)} (${esc(p.pos || p.group)})${p.rating ? ` · Điểm: ${Number(p.rating).toFixed(1)}` : ''}${p.subOut ? ` · Ra sân ${p.subOutClock}${p.subOutFor ? ' (Thay: ' + p.subOutFor + ')' : ''}` : ''}">
                    <span class="mc-pcircle-wrap">
                      <span class="mc-pcircle">${esc(p.jersey || '•')}</span>
                      ${renderRatingPill(p, 'mc-pnode-rate')}
                      ${subOutBadge}
                      ${miniEvents ? `<span class="mc-pnode-ev">${miniEvents}</span>` : ''}
                    </span>
                    <span class="mc-pname">${esc(shortLastName(p.shortName || p.name))}</span>
                  </div>`;
              }).join('')}
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderLineupColumn(lineup, label) {
    if (!lineup || !lineup.starters || !lineup.starters.length) {
      return `<div class="mc-lineup-col"><h4>${esc(label)}</h4><p class="muted">Chưa cập nhật danh sách cầu thủ.</p></div>`;
    }
    const usedSubs = (lineup.subs || []).filter((p) => p.subIn);
    const benchSubs = (lineup.subs || []).filter((p) => !p.subIn);
    const renderPlayerRow = (p, subMode) => {
      const subChip = p.subOut
        ? `<span class="mc-sub-tag out" title="Rời sân thay bằng ${esc(p.subOutFor || 'dự bị')}">🔻 ${esc(p.subOutClock || 'Ra')}${p.subOutFor ? ` <em>→ ${esc(shortLastName(p.subOutFor))}</em>` : ''}</span>`
        : (p.subIn
          ? `<span class="mc-sub-tag in" title="Vào sân thay cho ${esc(p.subInFor || 'đá chính')}">🔼 ${esc(p.subInClock || 'Vào')}${p.subInFor ? ` <em>← ${esc(shortLastName(p.subInFor))}</em>` : ''}</span>`
          : '');
      return `
        <li class="${p.motm ? 'is-motm' : ''}${subMode === 'in' ? ' sub-used' : ''}">
          <span class="tm-pnum">${esc(p.jersey || '–')}</span>
          <span class="mc-lu-main">
            <span class="mc-lu-name">${esc(p.name)} ${renderPlayerMiniTags(p)}</span>
            ${subChip}
          </span>
          <span class="mc-lu-right">
            ${renderRatingPill(p, 'mc-rate')}
            <span class="mc-lu-pos">${esc(p.pos || p.group)}</span>
          </span>
        </li>`;
    };
    return `
      <div class="mc-lineup-col">
        <div class="mc-lu-head">
          ${clubLogo(lineup.logo, lineup.teamName, 'tm-cflag-lg')}
          <strong>${esc(lineup.teamName)}</strong>
          ${lineup.formation ? `<span class="confed-pill">${esc(lineup.formation)}</span>` : ''}
        </div>
        <div class="mc-lu-subhead">${lineup.projected ? 'Đội hình chính dự kiến (11)' : 'Đội hình xuất phát chính thức · Chấm điểm & Thay người'}</div>
        <ul class="mc-lu-list">
          ${lineup.starters.map((p) => renderPlayerRow(p, 'starter')).join('')}
        </ul>
        ${usedSubs.length ? `
          <div class="mc-lu-subhead sub-in-head" style="margin-top:10px;">🔄 Đã vào sân từ ghế dự bị (${usedSubs.length})</div>
          <ul class="mc-lu-list">
            ${usedSubs.map((p) => renderPlayerRow(p, 'in')).join('')}
          </ul>` : ''}
        ${benchSubs.length ? `
          <div class="mc-lu-subhead" style="margin-top:10px;">Dự bị chưa vào sân (${benchSubs.length})</div>
          <ul class="mc-lu-list subs">
            ${benchSubs.map((p) => renderPlayerRow(p, 'bench')).join('')}
          </ul>` : ''}
      </div>`;
  }

  // ---------------- MODAL 2: CHI TIẾT TRẬN ĐẤU (LỊCH THI ĐẤU & KẾT QUẢ) ----------------
  function computeOfflineWinProb(league, match) {
    const hr = findRowInLeague(league, match.home.teamId, match.home.name);
    const ar = findRowInLeague(league, match.away.teamId, match.away.name);
    const hPpg = hr && hr.played ? hr.points / hr.played : 1.5;
    const aPpg = ar && ar.played ? ar.points / ar.played : 1.5;
    const diff = (hPpg - aPpg) * 18 + 7;
    const h = Math.max(15, Math.min(72, Math.round(38 + diff)));
    const a = Math.max(12, Math.min(68, Math.round(36 - diff)));
    const d = Math.max(12, 100 - h - a);
    return { home: h, draw: d, away: a, source: 'Dựa trên thứ hạng và lợi thế sân nhà' };
  }

  function renderMatchSections(d, isCompleted, archive = false) {
    // 2. Diễn biến bàn thắng & thẻ phạt (cho trận đã/đang đá)
    const eventsHtml = isCompleted && d.events && d.events.length ? `
      <div class="mc-section">
        <div class="mc-sec-head"><h3>Diễn biến chính (Bàn thắng &amp; Thẻ phạt)</h3></div>
        <div class="mc-events-list">
          ${d.events.map((ev) => {
            const icon = ev.kind === 'goal' ? '⚽' : ev.kind === 'red' ? '🟥' : '🟨';
            const tag = ev.kind === 'goal' ? (ev.og ? ' (Phản lưới)' : ev.pen ? ' (Phạt đền)' : '') : '';
            const assistTxt = ev.assist ? ` · Kiến tạo: ${ev.assist}` : '';
            return `
              <div class="mc-event-item ${ev.side}">
                <span class="mc-ev-clock">${esc(ev.clock)}</span>
                <span class="mc-ev-icon">${icon}</span>
                <span class="mc-ev-text"><strong>${esc(ev.player || ev.typeText)}${esc(tag)}</strong>${assistTxt ? ` <small class="muted">${esc(assistTxt)}</small>` : (ev.text ? ` <small class="muted">— ${esc(ev.text)}</small>` : '')}</span>
              </div>`;
          }).join('')}
        </div>
      </div>` : '';

    // 3. Thông số trận đấu (cho trận đã/đang đá)
    const statsHtml = isCompleted && (!archive || d.stats?.length) ? window.renderMatchStats(d.stats) : '';

    // 4. Đội hình ra sân (Dự kiến cho Lịch thi đấu / Chính thức + Chấm điểm + Thay người cho Kết quả & Trận đang đá)
    const hasLineups = Boolean(d.lineups && (d.lineups.home || d.lineups.away));
    const subsObj = d.substitutions || { home: [], away: [] };
    const hasSubs = (subsObj.home && subsObj.home.length) || (subsObj.away && subsObj.away.length);
    const subsSummaryHtml = (isCompleted && hasSubs) ? `
      <div class="mc-subs-box">
        <div class="mc-subs-title">🔄 Diễn biến thay người (${(subsObj.home || []).length + (subsObj.away || []).length} lượt)</div>
        <div class="mc-subs-grid">
          <div class="mc-subs-col">
            <div class="mc-subs-team">${esc(d.home.name)}</div>
            ${(subsObj.home || []).length ? subsObj.home.map((s) => `
              <div class="mc-sub-row">
                <span class="mc-sub-clock">${esc(s.clock)}</span>
                <span class="mc-sub-in">🔼 ${esc(s.playerIn)}</span>
                <span class="mc-sub-out">🔻 ${esc(s.playerOut)}</span>
              </div>`).join('') : '<div class="muted" style="font-size:0.78rem;">—</div>'}
          </div>
          <div class="mc-subs-col">
            <div class="mc-subs-team">${esc(d.away.name)}</div>
            ${(subsObj.away || []).length ? subsObj.away.map((s) => `
              <div class="mc-sub-row">
                <span class="mc-sub-clock">${esc(s.clock)}</span>
                <span class="mc-sub-in">🔼 ${esc(s.playerIn)}</span>
                <span class="mc-sub-out">🔻 ${esc(s.playerOut)}</span>
              </div>`).join('') : '<div class="muted" style="font-size:0.78rem;">—</div>'}
          </div>
        </div>
      </div>` : '';

    const lineupsTitle = isCompleted
      ? '👕 Đội hình thi đấu, Chấm điểm (thang 10) & Thay người'
      : '👕 Đội hình ra sân dự kiến (Sơ đồ sân & Danh sách)';
    const lineupsHtml = archive && !hasLineups ? subsSummaryHtml : `
      <div class="mc-section">
        <div class="mc-sec-head">
          <h3>${lineupsTitle}</h3>
          ${!isCompleted ? '<small class="muted">Dự kiến dựa trên lực lượng đăng ký mới nhất của 2 đội</small>' : '<small class="muted">★ Điểm cao nhất · Điểm do hệ thống tính · 🔼 Vào sân · 🔻 Rời sân</small>'}
        </div>
        ${hasLineups ? `
          ${d.lineups.home && d.lineups.away ? `<div class="mc-pitch">
            <div class="mc-pitch-midline"></div>
            <div class="mc-pitch-circle"></div>
            ${renderPitchHalf(d.lineups.home, false)}
            ${renderPitchHalf(d.lineups.away, true)}
          </div>` : ''}
          ${subsSummaryHtml}
          <div class="mc-lineups-grid">
            ${d.lineups.home ? renderLineupColumn(d.lineups.home, d.home.name) : ''}
            ${d.lineups.away ? renderLineupColumn(d.lineups.away, d.away.name) : ''}
          </div>` : '<p class="muted">Chưa có danh sách đội hình cho trận đấu này.</p>'}
      </div>`;


    return eventsHtml + statsHtml + lineupsHtml;
  }

  window.renderArchiveSections = d => renderMatchSections(d, true, true);
  window.renderArchiveScorers = goals => renderScorersStrip(goals, 'mc-scorers-bar');

  window.openTournamentMatch = (leagueId, eventId) => openMatchModal(leagueId, eventId);

  // Bộ nhớ đệm chi tiết trận đấu trên trình duyệt + Tải trước khi rê chuột (Prefetch) + Mở tức thì 0ms
  const matchDetailMemo = new Map();
  const matchDetailInflight = new Map();

  function getCachedMatchDetail(leagueId, eventId) {
    const k = `${leagueId}|${eventId}`;
    const hit = matchDetailMemo.get(k);
    if (!hit) return null;
    if (hit.data?.state === 'pre' && hit.ts < Date.parse(hit.data.date) && Date.now() >= Date.parse(hit.data.date)) return null;
    const ttl = hit.data?.state === 'in' || (hit.data?.state === 'pre' && Date.now() >= Date.parse(hit.data.date)) ? 15 * 1000 : 8 * 60 * 1000;
    if (Date.now() - hit.ts > ttl) return null;
    return hit.data;
  }

  function fetchMatchDetailCached(leagueId, eventId) {
    if (!location.protocol.startsWith('http') || !leagueId || !eventId) return Promise.resolve(null);
    const fresh = getCachedMatchDetail(leagueId, eventId);
    if (fresh) return Promise.resolve(fresh);
    const k = `${leagueId}|${eventId}`;
    if (matchDetailInflight.has(k)) return matchDetailInflight.get(k);
    const p = fetch(`/api/match-detail?league=${encodeURIComponent(leagueId)}&eventId=${encodeURIComponent(eventId)}`, {
      signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(6500) : undefined
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j?.ok && j.data) {
          if (matchDetailMemo.size > 400) matchDetailMemo.delete(matchDetailMemo.keys().next().value);
          matchDetailMemo.set(k, { ts: Date.now(), data: j.data });
          // Đồng bộ tức thì trạng thái FT / tỉ số từ chi tiết trận ra thẳng thẻ trận bên ngoài
          if (j.data.state === 'post' || j.data.state === 'in') {
            if (applyMatchUpdateToState(leagueId, { ...j.data, id: eventId })) {
              buildLiveRankIndex();
              if (document.getElementById('view-tournaments')?.classList.contains('active')) render();
            }
          }
          return j.data;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => matchDetailInflight.delete(k));
    matchDetailInflight.set(k, p);
    return p;
  }

  function buildLocalMatchPreview(leagueId, league, eventId, localMatch) {
    const localDone = localMatch.state === 'post' || localMatch.state === 'in';
    const hRowLocal = findRowInLeague(league, localMatch.home.teamId, localMatch.home.name);
    const aRowLocal = findRowInLeague(league, localMatch.away.teamId, localMatch.away.name);
    return {
      leagueId,
      leagueName: league ? league.name : leagueId,
      eventId,
      date: localMatch.date,
      state: localMatch.state,
      statusText: localMatch.statusText,
      clock: localMatch.clock || '',
      period: localMatch.period || 0,
      clockAt: localMatch.clockAt || (state.data && state.data.syncedAt) || '',
      venue: localMatch.venue,
      home: { ...localMatch.home, form: (hRowLocal && hRowLocal.form) || [] },
      away: { ...localMatch.away, form: (aRowLocal && aRowLocal.form) || [] },
      winProb: localDone ? null : computeOfflineWinProb(league, localMatch),
      goals: localMatch.goals || { home: [], away: [] },
      stats: [],
      events: [],
      lineups: {
        home: buildOfflineProjectedLineup(localMatch.home.teamId, localMatch.home.name, localMatch.home.logo),
        away: buildOfflineProjectedLineup(localMatch.away.teamId, localMatch.away.name, localMatch.away.logo)
      },
      _isLocalPreview: true
    };
  }

  function pendingStatus(m) {
    const txt = m.statusText || '';
    if (/postpon|hoãn/i.test(txt)) return 'Đã hoãn';
    if (/cancel|hủy/i.test(txt)) return 'Đã hủy';
    if (/delay/i.test(txt)) return 'Chậm giờ thi đấu';
    return Date.now() >= Date.parse(m.date) ? 'Chờ cập nhật' : 'Sắp diễn ra';
  }

  function paintMatchModalContent(leagueId, eventId, league, localMatch, d, skipPredictionIfFocused) {
    const fk = fmtKickoff(d.date);
    const isCompleted = d.state === 'post' || d.state === 'in';
    const hRow = findRowInLeague(league, d.home.teamId, d.home.name);
    const aRow = findRowInLeague(league, d.away.teamId, d.away.name);
    const hRankInfo = getTeamRankInfo(league, d.home);
    const aRankInfo = getTeamRankInfo(league, d.away);

    const probHtml = (!isCompleted && d.winProb) ? `
      <div class="mc-section">
        <div class="mc-sec-head">
          <h3>Tỉ lệ dự đoán kết quả (Win Probability)</h3>
          <small class="muted">Nguồn: ${esc(d.winProb.source)}</small>
        </div>
        <div class="mc-prob-labels">
          <div class="mc-pl home"><span>${esc(d.home.name)} thắng</span><strong>${d.winProb.home}%</strong></div>
          <div class="mc-pl draw"><span>Hòa</span><strong>${d.winProb.draw}%</strong></div>
          <div class="mc-pl away"><span>${esc(d.away.name)} thắng</span><strong>${d.winProb.away}%</strong></div>
        </div>
        <div class="mc-prob-bar">
          <div class="mc-pb-seg home" style="width:${d.winProb.home}%">${d.winProb.home >= 14 ? d.winProb.home + '%' : ''}</div>
          <div class="mc-pb-seg draw" style="width:${d.winProb.draw}%">${d.winProb.draw >= 12 ? d.winProb.draw + '%' : ''}</div>
          <div class="mc-pb-seg away" style="width:${d.winProb.away}%">${d.winProb.away >= 14 ? d.winProb.away + '%' : ''}</div>
        </div>
        ${(hRow || aRow || (d.home.form && d.home.form.length)) ? `
          <div class="mc-compare-mini">
            <div class="mc-cm-side">
              <div>${hRow ? `Hạng <strong>#${hRow.rank}</strong> · ${hRow.points} điểm (${hRow.won}T-${hRow.drawn}H-${hRow.lost}B)` : ''}</div>
              ${d.home.form && d.home.form.length ? `<div class="mc-form-row"><small class="muted">5 trận gần nhất:</small>${formDotsHtml(d.home.form)}</div>` : ''}
            </div>
            <div class="mc-cm-side away">
              <div>${aRow ? `Hạng <strong>#${aRow.rank}</strong> · ${aRow.points} điểm (${aRow.won}T-${aRow.drawn}H-${aRow.lost}B)` : ''}</div>
              ${d.away.form && d.away.form.length ? `<div class="mc-form-row away"><small class="muted">5 trận gần nhất:</small>${formDotsHtml(d.away.form)}</div>` : ''}
            </div>
          </div>` : ''}
      </div>` : '';

    // Nếu người dùng đang gõ số điểm cược trong #pointPrediction khi dữ liệu chi tiết về sau -> chỉ cập nhật phần thông số/đội hình bên dưới để không mất chữ đang gõ!
    const ae = document.activeElement;
    const typingInPred = skipPredictionIfFocused && ae && detailBody.querySelector('#pointPrediction')?.contains(ae);
    if (typingInPred && detailBody.querySelector('#mcDynamicSections')) {
      detailBody.querySelector('#mcDynamicSections').innerHTML = renderMatchSections(d, isCompleted);
      return;
    }

    syncBetMatchesToFollow();
    detailBody.innerHTML = `
      <div class="mc-header">
        <div class="mc-league-top">
          <span>🏆 ${esc(d.leagueName)}</span>
          <span>📅 ${esc(fk.dateLabel)} · ${esc(fk.time)} (${esc(getActiveTzLabel())})</span>
          ${d.state === 'post' ? '' : renderBetBadgeHtml(leagueId, eventId)}
          ${d.state !== 'post' ? renderFollowBtnHtml(leagueId, eventId, true) : ''}
          ${d.venue ? (window.__findIconicStadium?.(d.venue)
            ? `<button type="button" class="tm-follow-btn in-modal" data-open-venue-std="${esc(d.venue)}" title="Xem hồ sơ Bách khoa Thánh địa SVĐ ${esc(d.venue)}">${esc(d.venue)} ↗</button>`
            : `<span>${esc(d.venue)}</span>`) : ''}
          ${d.attendance ? `<span>👥 ${Number(d.attendance).toLocaleString('vi-VN')} khán giả</span>` : ''}
        </div>
        <div class="mc-scoreboard">
          <button class="mc-sb-team" data-open-team="${esc(d.home.teamId)}" data-team-name="${esc(d.home.name)}" data-league-id="${esc(leagueId)}" title="Bấm xem hồ sơ ${esc(d.home.name)}">
            ${clubLogo(d.home.logo, d.home.name, 'mc-sb-logo')}
            <strong>${esc(d.home.name)}</strong>
            ${rankBadgeHtml(hRankInfo, 'detail')}
            <span class="tm-country-tag">${flagImg(d.home.countryCode, d.home.countryName)}${esc(d.home.countryName || '')}</span>
          </button>
          <div class="mc-sb-center">
            ${isCompleted
              ? `<div class="mc-big-score"><span>${esc(d.home.score || '0')}</span><em>–</em><span>${esc(d.away.score || '0')}</span></div>
                 ${renderLiveStatusHtml(d, true)}`
              : `<div class="mc-big-vs">${esc(fk.time)}</div>
                 <span class="mc-status-badge upcoming">${pendingStatus(d)}</span>`}
          </div>
          <button class="mc-sb-team" data-open-team="${esc(d.away.teamId)}" data-team-name="${esc(d.away.name)}" data-league-id="${esc(leagueId)}" title="Bấm xem hồ sơ ${esc(d.away.name)}">
            ${clubLogo(d.away.logo, d.away.name, 'mc-sb-logo')}
            <strong>${esc(d.away.name)}</strong>
            ${rankBadgeHtml(aRankInfo, 'detail')}
            <span class="tm-country-tag">${flagImg(d.away.countryCode, d.away.countryName)}${esc(d.away.countryName || '')}</span>
          </button>
        </div>
        ${isCompleted ? renderScorersStrip(d.goals || (localMatch && localMatch.goals), 'mc-scorers-bar') : ''}
      </div>

      <div class="cup" id="pointPrediction"></div>
      ${!isCompleted ? probHtml : ''}
      <div id="mcDynamicSections">${renderMatchSections(d, isCompleted)}</div>
    `;
    detailBody.querySelector('[data-open-venue-std]')?.addEventListener('click', (e) => {
      window.__openStadiumDetailById?.(e.currentTarget.dataset.openVenueStd);
    });
    window.PointPrediction?.(detailBody.querySelector('#pointPrediction'), leagueId, eventId, {
      ...d,
      winProb: d.winProb || (!isCompleted && localMatch ? computeOfflineWinProb(league, localMatch) : null)
    });
  }

  async function openMatchModal(leagueId, eventId, isSilentRefresh) {
    buildLiveRankIndex();
    state.activeMatchModal = { leagueId, eventId };
    const league = getLeagueById(leagueId) || getActiveLeague();
    const localMatch = league
      ? [...(league.results || []), ...(league.fixtures || [])].find((m) => String(m.id) === String(eventId))
      : null;

    if (!isSilentRefresh) {
      if (detailModal.classList.contains('hidden')) {
        savedModalScroll = captureScrollSnapshot();
      }
      detailModal.classList.remove('hidden');
      detailModal.scrollTop = 0;
      const mp = detailModal.querySelector('.modal-panel');
      if (mp) mp.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    }

    let cachedDetail = !isSilentRefresh ? getCachedMatchDetail(leagueId, eventId) : null;
    if (cachedDetail?.state === 'pre' && ['in','post'].includes(localMatch?.state)) {
      matchDetailMemo.delete(leagueId + '|' + eventId);
      cachedDetail = null;
    }
    if (cachedDetail) {
      paintMatchModalContent(leagueId, eventId, league, localMatch, cachedDetail, false);
      return;
    }

    // Hiển thị TỨC THÌ (0ms) bảng tỉ số, thứ hạng, tỉ lệ cược & đội hình dự kiến từ dữ liệu cục bộ ngay khi bấm!
    if (localMatch && !isSilentRefresh) {
      const preview = buildLocalMatchPreview(leagueId, league, eventId, localMatch);
      paintMatchModalContent(leagueId, eventId, league, localMatch, preview, false);
    } else if (!isSilentRefresh) {
      syncBetMatchesToFollow();
    detailBody.innerHTML = window.fhLoadingHtml
      ? window.fhLoadingHtml('Đang tải chi tiết trận đấu...', 'Đang tải dữ liệu', true)
      : '<div class="fh-loading-state is-compact"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang tải chi tiết trận đấu...</div></div>';
    }

    if (isSilentRefresh) matchDetailMemo.delete(`${leagueId}|${eventId}`);
    const d = await fetchMatchDetailCached(leagueId, eventId);

    // Nếu người dùng đã đóng modal hoặc chuyển sang trận khác trong lúc mạng đang tải -> bỏ qua
    if (!state.activeMatchModal || state.activeMatchModal.leagueId !== leagueId || String(state.activeMatchModal.eventId) !== String(eventId)) {
      return;
    }

    if (d?.state === 'pre' && ['in','post'].includes(localMatch?.state)) {
      paintMatchModalContent(leagueId, eventId, league, localMatch, buildLocalMatchPreview(leagueId, league, eventId, localMatch), true);
      return;
    }
    if (!d) {
      if (!localMatch) {
        detailBody.innerHTML = '<div class="empty-state"><h3>Không tải được thông tin trận đấu này</h3></div>';
      }
      return;
    }

    // Đồng bộ ngược ngay dữ liệu live (tỉ số, phút, trạng thái, bàn thắng) ra thẻ bên ngoài để ngoài & trong khớp 100%!
    if (d.state === 'in' || d.state === 'post') {
      const changed = applyMatchUpdateToState(leagueId, { id: eventId, ...d });
      if (changed) {
        buildLiveRankIndex();
        render();
      }
    }

    if (!detailModal.classList.contains('hidden')) {
      paintMatchModalContent(leagueId, eventId, league, localMatch, d, true);
    }
  }

  // ---------------- LỊCH THI ĐẤU & KẾT QUẢ THEO TỪNG NGÀY (MEMO HÓA <1ms) ----------------
  let dailyIndexCache = { key: '', map: null };

  function buildDailyIndex() {
    const cacheKey = `${dataVersion}|${getActiveTz()}`;
    if (dailyIndexCache.key === cacheKey && dailyIndexCache.map) {
      return dailyIndexCache.map;
    }
    const byDate = new Map();
    const leagues = (state.data && state.data.leagues) || [];
    for (const lg of leagues) {
      const seen = new Set();
      const combined = [...(lg.fixtures || []), ...(lg.results || [])];
      for (const m of combined) {
        if (!m || !m.date || seen.has(m.id)) continue;
        seen.add(m.id);
        const fk = fmtKickoff(m.date);
        if (!fk.dateKey) continue;
        let bucket = byDate.get(fk.dateKey);
        if (!bucket) {
          bucket = { dateKey: fk.dateKey, dateLabel: fk.dateLabel, items: [] };
          byDate.set(fk.dateKey, bucket);
        }
        bucket.items.push({
          match: m,
          league: lg,
          time: fk.time,
          ts: Date.parse(m.date) || 0
        });
      }
    }
    for (const day of byDate.values()) {
      day.items.sort((a, b) => a.ts - b.ts);
    }
    dailyIndexCache = { key: cacheKey, map: byDate };
    return byDate;
  }

  function formatShortDay(dateKey) {
    const parts = String(dateKey || '').split('-');
    if (parts.length !== 3) return dateKey;
    const d = new Date(`${dateKey}T12:00:00+07:00`);
    const wds = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const wd = isNaN(d) ? '' : wds[d.getDay()];
    return `${wd} ${parts[2]}/${parts[1]}`;
  }

  function shiftDateKey(dateKey, deltaDays) {
    const d = new Date(`${dateKey}T12:00:00+07:00`);
    if (isNaN(d)) return TODAY_VN;
    d.setDate(d.getDate() + deltaDays);
    return d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  }

  function renderDailyMatchCenter() {
    const byDate = buildDailyIndex();
    const allDates = [...byDate.keys()].sort();
    if (!allDates.length) return '';

    // Đảm bảo ngày mặc định có dữ liệu (ưu tiên hôm nay 13/12/2026 hoặc ngày gần nhất có trận)
    if (!state.dailyDate) state.dailyDate = TODAY_VN;
    const selKey = state.dailyDate;
    const dayObj = byDate.get(selKey);
    const allDayItems = dayObj ? dayObj.items : [];

    // Xây dải 9 ngày liên tiếp quanh ngày đang chọn (hoặc quanh hôm nay)
    const stripKeys = [];
    for (let offset = -3; offset <= 5; offset++) {
      stripKeys.push(shiftDateKey(selKey, offset));
    }
    const yesterdayKey = shiftDateKey(TODAY_VN, -1);
    const tomorrowKey = shiftDateKey(TODAY_VN, 1);

    // Lọc theo nhóm giải & ô tìm nhanh trong ngày (nếu chọn 'followed' thì gom toàn bộ trận đang theo dõi ở mọi ngày)
    const dq = norm(state.dailyQuery);
    let sourceDayItems = allDayItems;
    if (state.dailyCat === 'followed') {
      const allFollowedItems = [];
      for (const dVal of byDate.values()) {
        for (const it of dVal.items) {
          if (isMatchFollowed(it.league.id, it.match.id)) allFollowedItems.push(it);
        }
      }
      sourceDayItems = allFollowedItems;
    }
    const catMatch = (lg) => {
      if (state.dailyCat === 'ALL' || state.dailyCat === 'followed') return true;
      if (state.dailyCat === 'domestic') return lg.cat === 'dom-eu' || lg.cat === 'dom-am' || lg.cat === 'dom-af-as';
      return lg.cat === state.dailyCat;
    };
    const candidates = sourceDayItems.filter((it) => {
      if (!catMatch(it.league)) return false;
      if (!dq) return true;
      const m = it.match;
      return norm(`${it.league.name} ${it.league.short} ${m.home.name} ${m.away.name} ${m.home.countryName} ${m.away.countryName} ${m.venue}`).includes(dq);
    });

    const now = Date.now();
    const statusOf = ({ match }) => match.state === 'pre' &&
      (Date.parse(match.date) <= now || pendingStatus(match) !== 'Sắp diễn ra') ? 'pending' : match.state;
    const filtered = candidates.filter(it => !state.dailyStatus || statusOf(it) === state.dailyStatus);

    // Nhóm các trận trong ngày theo giải đấu, ưu tiên 5 giải VĐQG hàng đầu (EPL, La Liga, Bundesliga, Ligue 1, Serie A) lên trên cùng
    const grouped = new Map();
    for (const it of filtered) {
      if (!grouped.has(it.league.id)) grouped.set(it.league.id, { league: it.league, items: [] });
      grouped.get(it.league.id).items.push(it);
    }
    const matchStateTier = (st) => (st === 'in' ? 0 : st !== 'post' ? 1 : 2);
    // Trong từng giải đấu: luôn ưu tiên các trận ĐANG ĐÁ (0) -> SẮP ĐÁ (1) -> ĐÃ KẾT THÚC (2), cùng nhóm xếp theo giờ khai cuộc
    for (const grp of grouped.values()) {
      grp.items.sort((a, b) => {
        const ta = matchStateTier(a.match.state);
        const tb = matchStateTier(b.match.state);
        if (ta !== tb) return ta - tb;
        return a.ts - b.ts;
      });
    }
    const allIndex = new Map(((state.data && state.data.leagues) || []).map((l, i) => [l.id, i]));
    // Ưu tiên các giải có trận ĐANG ĐÁ (0) lên đầu -> tiếp đến giải có trận SẮP ĐÁ (1, đẩy các giải thấp lên nếu giải hàng đầu không có trận đang/sắp đá) -> cuối cùng là giải chỉ còn trận ĐÃ KẾT THÚC (2)
    const groupStateTier = (grp) => {
      if (grp.items.some((x) => x.match.state === 'in')) return 0;
      if (grp.items.some((x) => x.match.state !== 'post')) return 1;
      return 2;
    };
    const sortedGroups = [...grouped.values()].sort((a, b) => {
      const ga = groupStateTier(a);
      const gb = groupStateTier(b);
      if (ga !== gb) return ga - gb;
      const pa = leaguePriorityScore(a.league.id, allIndex.get(a.league.id));
      const pb = leaguePriorityScore(b.league.id, allIndex.get(b.league.id));
      return pa - pb;
    });

    const statusButton = (key, cls, label) => {
      const count = candidates.filter(it => statusOf(it) === key).length;
      const active = state.dailyStatus === key;
      if (key === 'pending' && !count && !active) return '';
      return `<button type="button" class="tm-daily-pill ${cls}" data-match-status="${key}" aria-pressed="${active}" title="${active ? 'Bỏ lọc' : 'Lọc trận ' + label}">${count} ${label}</button>`;
    };
    const selLabel = dayObj ? dayObj.dateLabel : new Date(`${selKey}T12:00:00+07:00`).toLocaleDateString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh', weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric'
    });

    // Nút nhảy nhanh sang ngày gần nhất có trận nếu ngày đang chọn không có trận
    let nearestJumpHtml = '';
    if (!allDayItems.length) {
      const nextDate = allDates.find((k) => k > selKey);
      const prevDate = [...allDates].reverse().find((k) => k < selKey);
      nearestJumpHtml = `
        <div class="tm-daily-empty">
          <h4>Không có trận đấu nào trong ngày ${esc(selLabel)}</h4>
          <p class="muted">Hãy chuyển nhanh sang ngày gần nhất có lịch thi đấu:</p>
          <div class="tm-daily-jump-row">
            ${prevDate ? `<button class="btn-ghost btn-sm" data-daily-date="${esc(prevDate)}">← ${esc(formatShortDay(prevDate))} (${byDate.get(prevDate).items.length} trận)</button>` : ''}
            ${nextDate ? `<button class="btn-gold btn-sm" data-daily-date="${esc(nextDate)}">${esc(formatShortDay(nextDate))} (${byDate.get(nextDate).items.length} trận) →</button>` : ''}
          </div>
        </div>`;
    }

    const groupsHtml = sortedGroups.map(({ league, items }) => {
      const lgLiveCnt = items.filter((x) => x.match.state === 'in').length;
      return `
      <div class="tm-daily-league-block">
        <div class="tm-daily-lg-head">
          <button class="tm-daily-lg-link" data-jump-league="${esc(league.id)}" title="Xem BXH & trọn bộ giải ${esc(league.name)}">
            ${leagueLogoHtml(league, 'tm-daily-lg-logo')}
            <strong>${esc(league.name)}</strong>
            <span class="tm-daily-lg-region">${esc(league.region)}</span>
            ${lgLiveCnt > 0 ? `<span class="tm-daily-lg-live">● LIVE (${lgLiveCnt})</span>` : ''}
          </button>
          <span class="tm-daily-lg-cnt">${items.length} trận</span>
        </div>
        <div class="tm-matches-grid tm-daily-grid">
          ${items.map(({ match: m, time }) => {
            const done = m.state === 'post';
            const live = m.state === 'in';
            const betTicket = done ? null : getMatchBetTicket(league.id, m.id);
            const hRank = getTeamRankInfo(league, m.home);
            const aRank = getTeamRankInfo(league, m.away);
            const center = done || live
              ? `<div class="tm-score ${live ? 'live' : ''}"><span>${esc(m.home.score || '0')}</span><em>–</em><span>${esc(m.away.score || '0')}</span></div>
                 ${renderLiveStatusHtml(m, false)}`
              : `<div class="tm-kickoff">${esc(time)}</div>
                 <div class="tm-mstatus">${pendingStatus(m) === 'Sắp diễn ra' ? 'Tỉ lệ &amp; Đội hình ›' : pendingStatus(m)}</div>`;
            return `
              <article class="tm-match-card clickable${live ? ' is-live' : ''}${betTicket ? ' has-bet' : ''}" data-open-match="${esc(m.id)}" data-league-id="${esc(league.id)}" title="${done ? 'Bấm xem thông số trận & đội hình thi đấu' : 'Bấm xem tỉ lệ thắng & đội hình ra sân dự kiến'}">
                <div class="tm-team-side home ${m.home.winner ? 'win' : ''}">
                  <div class="tm-team-meta">
                    <div class="tm-team-name-row home">
                      ${rankBadgeHtml(hRank, 'card')}
                      <strong class="tm-team-link" data-open-team="${esc(m.home.teamId)}" data-team-name="${esc(m.home.name)}" data-league-id="${esc(league.id)}">${esc(m.home.name)}</strong>
                    </div>
                    ${teamMetaSubHtml(m.home, hRank)}
                  </div>
                  ${clubLogo(m.home.logo, m.home.name)}
                </div>
                <div class="tm-match-mid">${center}</div>
                <div class="tm-team-side away ${m.away.winner ? 'win' : ''}">
                  ${clubLogo(m.away.logo, m.away.name)}
                  <div class="tm-team-meta">
                    <div class="tm-team-name-row away">
                      <strong class="tm-team-link" data-open-team="${esc(m.away.teamId)}" data-team-name="${esc(m.away.name)}" data-league-id="${esc(league.id)}">${esc(m.away.name)}</strong>
                      ${rankBadgeHtml(aRank, 'card')}
                    </div>
                    ${teamMetaSubHtml(m.away, aRank)}
                  </div>
                </div>
                ${(done || live) ? renderScorersStrip(m.goals, 'tm-card-scorers') : ''}
                <div class="tm-card-util-row">
                  <div class="tm-card-util-left">
                    ${done ? '' : renderBetBadgeHtml(league.id, m.id)}
                  </div>
                  ${done ? '' : renderFollowBtnHtml(league.id, m.id, false)}
                </div>
              </article>`;
          }).join('')}
        </div>
      </div>`;
    }).join('');

    return `
      <section class="tm-daily-box" id="tmDailySection">
        <div class="tm-daily-header">
          <div class="tm-daily-title-wrap">
            <h3>Lịch Thi Đấu &amp; Kết Quả Theo Từng Ngày</h3>
            <div class="tm-daily-sub">
              <strong>${esc(selLabel)}</strong>
              <span>· Tổng <strong>${filtered.length}</strong> trận trên <strong>${grouped.size}</strong> giải đấu</span>
              ${statusButton('in', 'live', 'đang đá')}
              ${statusButton('pre', 'upc', 'sắp đá')}
              ${statusButton('post', 'done', 'kết thúc')}
              ${statusButton('pending', 'pending', 'chờ cập nhật')}
            </div>
          </div>
          <div class="tm-daily-controls">
            <select id="tmTzSelect" class="tm-tz-select" aria-label="Chọn múi giờ hiển thị" title="Chuyển đổi múi giờ thi đấu">
              ${TZ_OPTIONS.map((t) => `<option value="${esc(t.id)}" ${state.tz === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
            </select>
            <button class="btn-ghost btn-sm" data-daily-date="${esc(TODAY_VN)}" title="Về ngày hôm nay">Hôm nay</button>
            <input type="date" id="tmDailyDatePicker" class="tm-date-input" value="${esc(selKey)}" aria-label="Chọn ngày xem lịch thi đấu" />
            <button class="btn-ghost btn-sm" id="tmDailyToggleBtn">${state.dailyExpanded ? '▲ Thu gọn' : '▼ Mở xem ' + allDayItems.length + ' trận'}</button>
          </div>
        </div>

        <div class="tm-daily-strip-row">
          <button class="tm-day-arrow" id="tmDayPrevBtn" title="Ngày trước">‹</button>
          <div class="tm-day-pills">
            ${stripKeys.map((dk) => {
              const cnt = byDate.has(dk) ? byDate.get(dk).items.length : 0;
              const tag = dk === TODAY_VN ? 'Hôm nay' : dk === yesterdayKey ? 'Hôm qua' : dk === tomorrowKey ? 'Ngày mai' : formatShortDay(dk);
              const subDate = dk.slice(8, 10) + '/' + dk.slice(5, 7);
              return `
                <button class="tm-day-pill ${dk === selKey ? 'active' : ''} ${cnt === 0 ? 'empty' : ''}" data-daily-date="${esc(dk)}">
                  <span class="tm-dp-top">${esc(tag)}</span>
                  <span class="tm-dp-date">${esc(subDate)}</span>
                  <span class="tm-dp-cnt">${cnt} trận</span>
                </button>`;
            }).join('')}
          </div>
          <button class="tm-day-arrow" id="tmDayNextBtn" title="Ngày sau">›</button>
        </div>

        ${state.dailyExpanded ? `
          <div class="tm-daily-filter-bar">
            <div class="filter-group" id="tmDailyCatFilters">
              <button class="chip ${state.dailyCat === 'ALL' ? 'active' : ''}" data-dcat="ALL">Tất cả (${allDayItems.length})</button>
              <button class="chip ${state.dailyCat === 'followed' ? 'active' : ''}" data-dcat="followed">Đang theo dõi (${getFollowedCount()})</button>
              <button class="chip ${state.dailyCat === 'intl-club' ? 'active' : ''}" data-dcat="intl-club">Cúp Châu lục</button>
              <button class="chip ${state.dailyCat === 'domestic' ? 'active' : ''}" data-dcat="domestic">VĐQG</button>
              <button class="chip ${state.dailyCat === 'domestic-cup' ? 'active' : ''}" data-dcat="domestic-cup">Cúp QG</button>
              <button class="chip ${state.dailyCat === 'national' ? 'active' : ''}" data-dcat="national">ĐTQG</button>
            </div>
            <div class="search-box tm-daily-search">
              <span class="search-icon">🔍</span>
              <input type="text" id="tmDailySearchInput" value="${esc(state.dailyQuery)}" placeholder="Lọc nhanh đội hoặc giải trong ngày..." autocomplete="off" />
            </div>
          </div>
          <div class="tm-daily-body" id="tmDailyBody">
            ${state.dailyCat === 'followed' && !state.dailyStatus
              ? (filtered.length ? groupsHtml : '<div class="tm-daily-empty"><h4>Chưa có trận đấu nào đang theo dõi</h4><p class="muted">Ấn nút <strong>☆ Theo dõi</strong> ở bất kỳ trận đấu đang đá hoặc sắp diễn ra nào để nhận thông báo tức thì mỗi khi có bàn thắng!</p></div>')
              : (!allDayItems.length ? nearestJumpHtml : (filtered.length ? groupsHtml : '<div class="tm-daily-empty"><p class="muted">Không có trận nào khớp bộ lọc trong ngày này.</p></div>'))}
          </div>
        ` : ''}
      </section>`;
  }

  function renderLeaguePickerItems(visLeagues, activeLeague) {
    const q = norm(state.leagueSearchQuery);
    const allSorted = ((state.data && state.data.leagues) || [])
      .map((l, idx) => ({ l, idx, tier: leagueDayActivityTier(l, state.dailyDate || TODAY_VN) }))
      .sort((a, b) => {
        if (a.tier !== b.tier) return a.tier - b.tier;
        return leaguePriorityScore(a.l.id, a.idx) - leaguePriorityScore(b.l.id, b.idx);
      })
      .map((x) => x.l);
    const pool = q ? allSorted : visLeagues;
    const items = q
      ? pool.filter((l) => norm(`${l.name} ${l.short} ${l.region} ${l.id}`).includes(q))
      : pool;
    if (!items.length) {
      return '<div class="tm-lg-empty">Không tìm thấy giải đấu phù hợp với từ khóa này.</div>';
    }
    return items.map((l) => {
      const tCnt = (l.groups || []).reduce((s, g) => s + (g.rows || []).length, 0);
      const mCnt = (l.fixtures || []).length + (l.results || []).length;
      const liveCnt = leagueLiveCount(l);
      const isAct = activeLeague && l.id === activeLeague.id;
      const metaStr = tCnt ? `${tCnt} đội` : (mCnt ? `${mCnt} trận` : '');
      return `
        <button type="button" class="tm-lg-item ${isAct ? 'active' : ''}" data-pick-league="${esc(l.id)}">
          ${leagueLogoHtml(l, 'tm-lg-item-icon')}
          <div class="tm-lg-item-text">
            <strong>${esc(l.name)}</strong>
            <small>${esc(l.region)}${metaStr ? ` · ${metaStr}` : ''}</small>
          </div>
          ${liveCnt > 0 ? `<span class="tm-lg-live-tag">● LIVE ${liveCnt}</span>` : ''}
          ${isAct ? '<span class="tm-lg-check">✓</span>' : ''}
        </button>`;
    }).join('');
  }

  // ---------------- RENDER CHÍNH TRANG LỊCH & BXH ----------------
  function render() {
    hasRenderedOnce = true;
    if (!state.data || !state.data.leagues || !state.data.leagues.length) {
      rootEl.innerHTML = '<div class="empty-state"><h3>Chưa có dữ liệu giải đấu</h3></div>';
      return;
    }
    syncBetMatchesToFollow();
    pruneFinishedFollowedMatches();
    buildLiveRankIndex();

    const visLeagues = getVisibleLeagues();
    const league = getActiveLeague();
    const syncedStr = state.data.syncedAt ? new Date(state.data.syncedAt).toLocaleString('vi-VN') : '12/2026';

    const totalTeams = league ? league.groups.reduce((s, g) => s + g.rows.length, 0) : 0;
    const fixCount = league ? (league.fixtures || []).length : 0;
    const resCount = league ? (league.results || []).length : 0;

    // Nếu người dùng chọn cúp loại trực tiếp (không có BXH) và đang ở tab BXH -> tự chuyển sang Lịch/Kết quả
    if (league && state.subTab === 'standings' && totalTeams === 0) {
      state.subTab = fixCount > 0 ? 'fixtures' : 'results';
    }

    let bodyHtml = '';
    if (league) {
      if (state.subTab === 'standings') bodyHtml = renderStandings(league);
      else if (state.subTab === 'fixtures') bodyHtml = renderMatches(league, league.fixtures, true);
      else bodyHtml = renderMatches(league, league.results, false);
    }

    const catCount = (c) => (state.data.leagues || []).filter((l) => l.cat === c).length;

    const dailyHtml = renderDailyMatchCenter();

    // Lưu vị trí cuộn hiện tại trước khi vẽ lại DOM (tránh nhảy lên trận đầu tiên khi cập nhật live hoặc mở/đóng chi tiết trận)
    const preRenderScroll = !detailModal.classList.contains('hidden') && savedModalScroll
      ? savedModalScroll
      : captureScrollSnapshot();

    rootEl.innerHTML = `
      ${dailyHtml}
      <div class="tm-toolbar">
        <div class="filter-group" id="tmCatFilters">
          <button class="chip ${state.cat === 'ALL' ? 'active' : ''}" data-tcat="ALL">Tất cả (${state.data.leagues.length})</button>
          <button class="chip ${state.cat === 'intl-club' ? 'active' : ''}" data-tcat="intl-club">Cúp Châu lục CLB (${catCount('intl-club')})</button>
          <button class="chip ${state.cat === 'dom-eu' ? 'active' : ''}" data-tcat="dom-eu">VĐQG Châu Âu (${catCount('dom-eu')})</button>
          <button class="chip ${state.cat === 'dom-am' ? 'active' : ''}" data-tcat="dom-am">VĐQG Châu Mỹ (${catCount('dom-am')})</button>
          <button class="chip ${state.cat === 'dom-af-as' ? 'active' : ''}" data-tcat="dom-af-as">VĐQG Châu Á / Phi / Úc (${catCount('dom-af-as')})</button>
          <button class="chip ${state.cat === 'domestic-cup' ? 'active' : ''}" data-tcat="domestic-cup">Cúp QG &amp; Cúp Liên đoàn (${catCount('domestic-cup')})</button>
          <button class="chip ${state.cat === 'national' ? 'active' : ''}" data-tcat="national">Giải ĐTQG (${catCount('national')})</button>
        </div>

        <div class="tm-league-select-row">
          <div class="tm-lg-picker ${state.leaguePickerOpen ? 'open' : ''}" id="tmLeaguePicker">
            <button type="button" class="tm-lg-trigger" id="tmLeagueTrigger" aria-expanded="${state.leaguePickerOpen ? 'true' : 'false'}" title="Bấm để mở danh sách & tìm kiếm giải đấu">
              <span class="tm-lg-trig-left">
                ${leagueLogoHtml(league, 'tm-lg-icon')}
                <span class="tm-lg-trig-text">
                  <strong>${esc(league ? league.name : 'Chọn giải đấu')}</strong>
                  ${league ? `<small>${esc(league.region)} · ${totalTeams ? totalTeams + ' đội' : (fixCount + resCount) + ' trận'}</small>` : ''}
                </span>
              </span>
              <span class="tm-lg-caret">▾</span>
            </button>
            ${state.leaguePickerOpen ? `
              <div class="tm-lg-dropdown" id="tmLeagueDropdown">
                <div class="tm-lg-search-wrap">
                  <span class="tm-lg-sicon">🔍</span>
                  <input type="text" id="tmLeagueSearchInput" value="${esc(state.leagueSearchQuery)}" placeholder="Tìm nhanh tên giải đấu (Premier League, V.League, UCL, FA Cup...)" autocomplete="off" />
                  ${state.leagueSearchQuery ? '<button type="button" class="tm-lg-clear" id="tmLeagueSearchClear" title="Xóa">✕</button>' : ''}
                </div>
                <div class="tm-lg-list" id="tmLeagueList">
                  ${renderLeaguePickerItems(visLeagues, league)}
                </div>
              </div>` : ''}
          </div>
          <span class="muted" style="font-size:0.78rem;">Đang hiển thị <strong>${visLeagues.length}</strong> giải · Bấm chọn hoặc gõ tên giải</span>
        </div>

        <div class="tm-league-pills" id="tmLeaguePills">
          ${visLeagues.map((l) => {
            const hasLv = leagueLiveCount(l) > 0;
            return `
            <button class="tm-league-pill ${league && l.id === league.id ? 'active' : ''}" data-lid="${esc(l.id)}" title="${hasLv ? 'Đang có trận LIVE — ' : ''}${esc(l.name)}">
              ${hasLv ? '<span class="tm-pill-live-dot"></span>' : ''}
              ${leagueLogoHtml(l, 'tm-pill-lg-icon')}
              <span>${esc(l.short)}</span>
            </button>`;
          }).join('')}
        </div>

        <div class="tm-action-row">
          <div class="mode-seg" id="tmSubTabs">
            ${totalTeams > 0 ? `<button class="seg-btn ${state.subTab === 'standings' ? 'active' : ''}" data-stab="standings">Bảng Xếp Hạng (${totalTeams})</button>` : ''}
            <button class="seg-btn ${state.subTab === 'fixtures' ? 'active' : ''}" data-stab="fixtures">Lịch Thi Đấu (${fixCount})</button>
            <button class="seg-btn ${state.subTab === 'results' ? 'active' : ''}" data-stab="results">Kết Quả (${resCount})</button>
          </div>
          <div class="search-box tm-search">
            <span class="search-icon">🔍</span>
            <input type="text" id="tmSearchInput" value="${esc(state.query)}" placeholder="Tìm CLB, đội tuyển hoặc quốc gia (Real Madrid, Arsenal, Công An Hà Nội...)" autocomplete="off" />
          </div>
          <button class="btn-gold btn-sm" id="tmRefreshBtn" ${state.loading ? 'disabled' : ''}>${state.loading ? 'Đang tải...' : '↻ Cập nhật ngay'}</button>
        </div>
      </div>

      ${league ? `
        <div class="tm-league-banner">
          <div class="tm-banner-left">
            ${leagueLogoHtml(league, 'tm-banner-logo')}
            <div>
              <h3>${esc(league.name)}</h3>
              <div class="tm-banner-meta">
                <span>🌐 ${esc(league.region)}</span>
                <span class="tm-status-dot">● ${esc(league.status)}</span>
                <span>🔄 Cập nhật: <strong>${esc(syncedStr)}</strong></span>
              </div>
            </div>
          </div>
        </div>
        <div class="tm-content" id="tmContentArea">${bodyHtml}</div>
      ` : ''}
    `;

    // Khôi phục chính xác vị trí cuộn các vùng danh sách & trang sau khi vẽ lại DOM
    restoreScrollSnapshot(preRenderScroll, !detailModal.classList.contains('hidden'));

    // Event bindings cho Lịch Thi Đấu Theo Ngày
    const dailySec = rootEl.querySelector('#tmDailySection');
    if (dailySec) {
      const centerActiveDay = () => {
        const strip = dailySec.querySelector('.tm-day-pills');
        const active = strip && strip.querySelector('.tm-day-pill.active');
        if (!strip || !active || strip.clientWidth <= 0) return false;
        const target = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
        strip.scrollLeft = Math.max(0, Math.round(target));
        return true;
      };
      requestAnimationFrame(() => {
        if (!centerActiveDay() && typeof ResizeObserver !== 'undefined') {
          const strip = dailySec.querySelector('.tm-day-pills');
          if (strip) {
            const ro = new ResizeObserver(() => {
              if (centerActiveDay()) ro.disconnect();
            });
            ro.observe(strip);
          }
        }
      });
      dailySec.addEventListener('click', (e) => {
        const pill = e.target.closest('[data-match-status]');
        if (pill) {
          const key = pill.dataset.matchStatus;
          state.dailyStatus = state.dailyStatus === key ? '' : key;
          state.dailyExpanded = true;
          render();
          rootEl.querySelector('[data-match-status="' + key + '"]')?.focus({ preventScroll: true });
          return;
        }
        const dBtn = e.target.closest('[data-daily-date]');
        if (dBtn) {
          state.dailyDate = dBtn.dataset.dailyDate;
          state.dailyExpanded = true;
          render();
          syncTourUrl();
          return;
        }
        const cBtn = e.target.closest('[data-dcat]');
        if (cBtn) {
          state.dailyCat = cBtn.dataset.dcat;
          render();
          return;
        }
        const jLg = e.target.closest('[data-jump-league]');
        if (jLg) {
          state.cat = 'ALL';
          state.activeLeagueId = jLg.dataset.jumpLeague;
          const picked = getLeagueById(state.activeLeagueId);
          const hasStand = picked && (picked.groups || []).some((g) => (g.rows || []).length > 0);
          state.subTab = hasStand ? 'standings' : ((picked && picked.fixtures && picked.fixtures.length) ? 'fixtures' : 'results');
          render();
          const banner = rootEl.querySelector('.tm-league-banner');
          if (banner) banner.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        const followBtn = e.target.closest('[data-follow-match]');
        if (followBtn) {
          e.stopPropagation();
          toggleFollowMatch(followBtn.dataset.leagueId, followBtn.dataset.followMatch);
          return;
        }
        const teamBtn = e.target.closest('[data-open-team]');
        if (teamBtn && teamBtn.classList.contains('tm-team-link')) {
          e.stopPropagation();
          openTeamModal(teamBtn.dataset.leagueId, teamBtn.dataset.openTeam, teamBtn.dataset.teamName);
          return;
        }
        const matchCard = e.target.closest('[data-open-match]');
        if (matchCard) {
          openMatchModal(matchCard.dataset.leagueId, matchCard.dataset.openMatch);
        }
      });
      const prevD = dailySec.querySelector('#tmDayPrevBtn');
      const nextD = dailySec.querySelector('#tmDayNextBtn');
      if (prevD) prevD.addEventListener('click', () => { state.dailyDate = shiftDateKey(state.dailyDate, -1); state.dailyExpanded = true; render(); syncTourUrl(); pollLiveScores(); });
      if (nextD) nextD.addEventListener('click', () => { state.dailyDate = shiftDateKey(state.dailyDate, 1); state.dailyExpanded = true; render(); syncTourUrl(); pollLiveScores(); });
      const dp = dailySec.querySelector('#tmDailyDatePicker');
      if (dp) dp.addEventListener('change', (e) => { if (e.target.value) { state.dailyDate = e.target.value; state.dailyExpanded = true; render(); syncTourUrl(); pollLiveScores(); } });
      const tzSel = dailySec.querySelector('#tmTzSelect');
      if (tzSel) tzSel.addEventListener('change', (e) => {
        state.tz = e.target.value;
        try { localStorage.setItem('fh_schedule_tz', state.tz); } catch (_) {}
        render();
      });
      const tgl = dailySec.querySelector('#tmDailyToggleBtn');
      if (tgl) tgl.addEventListener('click', () => { state.dailyExpanded = !state.dailyExpanded; render(); });
      const dSearch = dailySec.querySelector('#tmDailySearchInput');
      if (dSearch) {
        dSearch.addEventListener('input', (e) => {
          const pos = e.target.selectionStart;
          state.dailyQuery = e.target.value;
          render();
          const ni = rootEl.querySelector('#tmDailySearchInput');
          if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
        });
      }
    }

    // Event bindings
    const catBox = rootEl.querySelector('#tmCatFilters');
    if (catBox) {
      catBox.addEventListener('click', (e) => {
        const b = e.target.closest('.chip');
        if (!b) return;
        state.cat = b.dataset.tcat;
        render();
      });
    }
    const lgTrigger = rootEl.querySelector('#tmLeagueTrigger');
    if (lgTrigger) {
      lgTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        state.leaguePickerOpen = !state.leaguePickerOpen;
        if (!state.leaguePickerOpen) state.leagueSearchQuery = '';
        render();
        if (state.leaguePickerOpen) {
          const inp = rootEl.querySelector('#tmLeagueSearchInput');
          if (inp) setTimeout(() => inp.focus(), 10);
        }
      });
    }
    const lgDrop = rootEl.querySelector('#tmLeagueDropdown');
    if (lgDrop) {
      lgDrop.addEventListener('click', (e) => {
        e.stopPropagation();
        const clr = e.target.closest('#tmLeagueSearchClear');
        if (clr) {
          state.leagueSearchQuery = '';
          const inp = lgDrop.querySelector('#tmLeagueSearchInput');
          if (inp) { inp.value = ''; inp.focus(); }
          const listEl = lgDrop.querySelector('#tmLeagueList');
          if (listEl) listEl.innerHTML = renderLeaguePickerItems(visLeagues, league);
          clr.remove();
          return;
        }
        const opt = e.target.closest('[data-pick-league]');
        if (opt) {
          const lid = opt.dataset.pickLeague;
          const picked = getLeagueById(lid);
          if (picked) {
            if (state.cat !== 'ALL' && picked.cat !== state.cat) state.cat = 'ALL';
            state.activeLeagueId = lid;
            const hasStand = (picked.groups || []).some((g) => (g.rows || []).length > 0);
            state.subTab = hasStand ? 'standings' : ((picked.fixtures && picked.fixtures.length) ? 'fixtures' : 'results');
          }
          state.leaguePickerOpen = false;
          state.leagueSearchQuery = '';
          render();
          syncTourUrl();
        }
      });
      const lgSearch = lgDrop.querySelector('#tmLeagueSearchInput');
      if (lgSearch) {
        lgSearch.addEventListener('input', (e) => {
          state.leagueSearchQuery = e.target.value;
          const listEl = lgDrop.querySelector('#tmLeagueList');
          if (listEl) listEl.innerHTML = renderLeaguePickerItems(visLeagues, league);
        });
      }
    }
    const pillBox = rootEl.querySelector('#tmLeaguePills');
    if (pillBox) {
      pillBox.addEventListener('click', (e) => {
        const b = e.target.closest('.tm-league-pill');
        if (!b) return;
        state.activeLeagueId = b.dataset.lid;
        const picked = getLeagueById(state.activeLeagueId);
        const hasStand = picked && (picked.groups || []).some((g) => (g.rows || []).length > 0);
        if (!hasStand && state.subTab === 'standings') {
          state.subTab = (picked && picked.fixtures && picked.fixtures.length) ? 'fixtures' : 'results';
        }
        render();
        syncTourUrl();
      });
    }
    const tabBox = rootEl.querySelector('#tmSubTabs');
    if (tabBox) {
      tabBox.addEventListener('click', (e) => {
        const b = e.target.closest('.seg-btn');
        if (!b) return;
        state.subTab = b.dataset.stab;
        render();
        syncTourUrl();
      });
    }
    const sInput = rootEl.querySelector('#tmSearchInput');
    if (sInput) {
      sInput.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.query = e.target.value;
        render();
        const ni = rootEl.querySelector('#tmSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }
    const rBtn = rootEl.querySelector('#tmRefreshBtn');
    if (rBtn) {
      rBtn.addEventListener('click', () => loadFromServer(true));
    }
    const contentArea = rootEl.querySelector('#tmContentArea');
    if (contentArea) {
      contentArea.addEventListener('click', (e) => {
        const followBtn = e.target.closest('[data-follow-match]');
        if (followBtn) {
          e.stopPropagation();
          toggleFollowMatch(followBtn.dataset.leagueId, followBtn.dataset.followMatch);
          return;
        }
        const teamBtn = e.target.closest('[data-open-team]');
        // Nếu bấm trực tiếp vào tên đội (trong thẻ trận hoặc dòng BXH) -> mở Hồ sơ đội
        if (teamBtn && (teamBtn.classList.contains('tm-team-link') || teamBtn.classList.contains('tm-team-row'))) {
          e.stopPropagation();
          openTeamModal(teamBtn.dataset.leagueId, teamBtn.dataset.openTeam, teamBtn.dataset.teamName);
          return;
        }
        const matchCard = e.target.closest('[data-open-match]');
        if (matchCard) {
          openMatchModal(matchCard.dataset.leagueId, matchCard.dataset.openMatch);
        }
      });

      // Prefetch thông minh khi rê chuột lên thẻ trận 130ms để bấm vào đã có sẵn đầy đủ đội hình & thông số 0ms!
      let hoverTimer = null;
      let lastHoverKey = '';
      rootEl.addEventListener('pointerover', (e) => {
        const mc = e.target.closest('[data-open-match]');
        if (!mc) return;
        const lgId = mc.dataset.leagueId;
        const evId = mc.dataset.openMatch;
        const hk = `${lgId}|${evId}`;
        if (!lgId || !evId || hk === lastHoverKey || getCachedMatchDetail(lgId, evId)) return;
        lastHoverKey = hk;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => { fetchMatchDetailCached(lgId, evId); }, 130);
      }, { passive: true });
    }
  }

  let backendApiDown = false;
  const espnLastDayFetch = new Map();

  function espnExtractScoreClient(s) {
    if (s === undefined || s === null) return '';
    if (typeof s === 'object') {
      if (s.displayValue !== undefined) return String(s.displayValue);
      if (s.value !== undefined) return String(s.value);
      return '';
    }
    return String(s);
  }

  function mapEspnEventClient(ev) {
    const comp = ev && ev.competitions && ev.competitions[0];
    if (!comp || !Array.isArray(comp.competitors) || comp.competitors.length < 2) return null;
    const home = comp.competitors.find((c) => c.homeAway === 'home') || comp.competitors[0];
    const away = comp.competitors.find((c) => c.homeAway === 'away') || comp.competitors[1];
    if (!home || !away || !home.team || !away.team) return null;
    const st = (comp.status && comp.status.type) || (ev.status && ev.status.type) || {};
    const homeId = String(home.team.id || '');
    const awayId = String(away.team.id || '');
    const stState = st.state || 'pre';
    const rawClock = (comp.status && comp.status.displayClock) || (ev.status && ev.status.displayClock) || '';
    const period = (comp.status && comp.status.period) || (ev.status && ev.status.period) || 0;
    const rawStatusText = st.shortDetail || st.description || '';
    const isHalfTime = stState === 'in' && (st.name === 'STATUS_HALFTIME' || /^(ht|half|halftime)/i.test(rawStatusText));
    let goals;
    if (stState === 'post' || stState === 'in') {
      const gh = [];
      const ga = [];
      for (const d of comp.details || []) {
        if (!d.scoringPlay || d.shootout) continue;
        const tid = String((d.team && d.team.id) || '');
        const ath = d.athletesInvolved && d.athletesInvolved[0];
        const player = (ath && (ath.displayName || ath.shortName)) || 'Ghi bàn';
        const clock = (d.clock && d.clock.displayValue) || '';
        const typeText = (d.type && d.type.text) || '';
        const item = {
          player,
          clock,
          pen: Boolean(d.penaltyKick || /penalty/i.test(typeText)),
          og: Boolean(d.ownGoal || /own goal/i.test(typeText))
        };
        if (tid === homeId) gh.push(item);
        else if (tid === awayId) ga.push(item);
      }
      if (gh.length || ga.length) goals = { home: gh, away: ga };
    }
    return {
      id: String(ev.id || ''),
      date: ev.date || '',
      state: stState,
      statusText: isHalfTime ? 'HT' : rawStatusText,
      clock: isHalfTime ? '' : rawClock,
      period,
      clockAt: new Date().toISOString(),
      venue: (comp.venue && comp.venue.fullName) || '',
      home: {
        teamId: homeId,
        name: home.team.displayName || '',
        short: home.team.abbreviation || home.team.shortDisplayName || '',
        logo: home.team.logo || (home.team.logos && home.team.logos[0] && home.team.logos[0].href) || '',
        score: espnExtractScoreClient(home.score),
        winner: Boolean(home.winner)
      },
      away: {
        teamId: awayId,
        name: away.team.displayName || '',
        short: away.team.abbreviation || away.team.shortDisplayName || '',
        logo: away.team.logo || (away.team.logos && away.team.logos[0] && away.team.logos[0].href) || '',
        score: espnExtractScoreClient(away.score),
        winner: Boolean(away.winner)
      },
      ...(goals ? { goals } : {})
    };
  }

  async function pollLiveScoresFromEspnDirect(forceDay) {
    if (!state.data || !Array.isArray(state.data.leagues)) return;
    const now = Date.now();
    const dayKey = state.dailyDate || TODAY_VN;
    const prevDay = shiftDateKey(dayKey, -1).replace(/-/g, '');
    const nextDay = shiftDateKey(dayKey, 1).replace(/-/g, '');
    const dateRange = `${prevDay}-${nextDay}`;

    const targetIds = new Set();
    for (const lg of state.data.leagues) {
      if (!lg || !lg.id || lg.id === 'vnm.1') continue;
      const allM = [...(lg.fixtures || []), ...(lg.results || [])];
      const hasRelevant = allM.some((m) => {
        if (!m || !m.date) return false;
        if (m.state === 'in') return true;
        const dk = fmtKickoff(m.date).dateKey;
        if (dk === dayKey) return true;
        const ts = Date.parse(m.date);
        // Trận đã quá giờ khai cuộc mà vẫn ở trạng thái 'pre' ("Chờ cập nhật")
        if (m.state === 'pre' && Number.isFinite(ts) && ts <= now + 60 * 60 * 1000 && now - ts <= 7 * 86400000) return true;
        return false;
      });
      if (hasRelevant) targetIds.add(lg.id);
    }
    if (state.activeLeagueId && state.activeLeagueId !== 'vnm.1') targetIds.add(state.activeLeagueId);

    const list = [...targetIds].filter((lid) => {
      if (forceDay) return true;
      const last = espnLastDayFetch.get(`${lid}|${dateRange}`) || 0;
      const lg = state.data.leagues.find((l) => l.id === lid);
      const hasLiveOrPending = lg && [...(lg.fixtures || []), ...(lg.results || [])].some((m) =>
        m && (m.state === 'in' || (m.state === 'pre' && Date.parse(m.date) <= now + 15 * 60 * 1000))
      );
      return now - last >= (hasLiveOrPending ? 25 * 1000 : 3 * 60 * 1000);
    });
    if (!list.length) return;

    let anyChanged = false;
    let modalMatchUpdated = false;
    const nowIso = new Date().toISOString();

    for (let i = 0; i < list.length; i += 6) {
      const chunk = list.slice(i, i + 6);
      const results = await Promise.all(
        chunk.map((lid) => {
          espnLastDayFetch.set(`${lid}|${dateRange}`, now);
          const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(lid)}/scoreboard?dates=${dateRange}`;
          return fetch(url, { signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined })
            .then((r) => (r.ok ? r.json() : null))
            .then((sb) => ({ lid, sb }))
            .catch(() => ({ lid, sb: null }));
        })
      );
      for (const { lid, sb } of results) {
        if (!sb || !Array.isArray(sb.events)) continue;
        for (const ev of sb.events) {
          const mapped = mapEspnEventClient(ev);
          if (!mapped || !mapped.id) continue;
          const ch = applyMatchUpdateToState(lid, mapped);
          if (ch) {
            anyChanged = true;
            if (state.activeMatchModal && state.activeMatchModal.leagueId === lid && String(state.activeMatchModal.eventId) === String(mapped.id)) {
              modalMatchUpdated = true;
            }
          }
        }
      }
    }

    if (anyChanged) {
      state.data.syncedAt = nowIso;
      buildLiveRankIndex();
      render();
    }
    if (modalMatchUpdated && state.activeMatchModal && !detailModal.classList.contains('hidden')) {
      openMatchModal(state.activeMatchModal.leagueId, state.activeMatchModal.eventId, true);
    }
  }

  async function loadFromServer(force, silent) {
    if (!location.protocol.startsWith('http') || state.loading) return;
    if (backendApiDown) {
      await pollLiveScoresFromEspnDirect(Boolean(force));
      return;
    }
    state.loading = true;
    if (!silent) render();
    try {
      const r = await fetch('/api/tournaments' + (force ? '?refresh=1' : ''));
      if (!r.ok) {
        backendApiDown = true;
        state.loading = false;
        await pollLiveScoresFromEspnDirect(true);
        return;
      }
      const j = await r.json();
      if (j.ok && j.data && Array.isArray(j.data.leagues)) {
        const incomingRows = j.data.leagues.reduce((s, l) => s + (l.groups || []).reduce((gs, g) => gs + (g.rows || []).length, 0), 0);
        const currentRows = (state.data && state.data.leagues)
          ? state.data.leagues.reduce((s, l) => s + (l.groups || []).reduce((gs, g) => gs + (g.rows || []).length, 0), 0)
          : 0;
        const currentLeagues = (state.data && state.data.leagues) ? state.data.leagues.length : 0;
        if (incomingRows > 0 && incomingRows >= currentRows * 0.5 && j.data.leagues.length >= currentLeagues * 0.8) {
          const lastFinals=new Map();
          for(const lg of state.data?.leagues||[])for(const m of lg.results||[]){
            if(m.state==='post'||m.state==='in')lastFinals.set(lg.id+'|'+m.id,m);
          }
          state.data = sanitizeStaleLiveClientData({
            ...j.data,
            extraStandings: j.data.extraStandings || state.data?.extraStandings || window.TOURNAMENTS_INITIAL_DATA?.extraStandings
          });
          dataVersion++;
          checkFinals();
          for(const lg of state.data.leagues)for(const match of [...(lg.results||[]),...(lg.fixtures||[])]){
            const final=lastFinals.get(lg.id+'|'+match.id);
            if(final && (match.state==='pre'||(final.state==='post'&&match.state==='in')))applyMatchUpdateToState(lg.id,final);
          }
          buildLiveRankIndex(true);
        }
      }
    } catch (_) {
      backendApiDown = true;
      state.loading = false;
      await pollLiveScoresFromEspnDirect(true);
      return;
    } finally {
      state.loading = false;
      render();
      // Nếu người dùng đang mở modal Chi tiết trận đấu -> tự cập nhật live thứ hạng #1, #2 và tỉ số trong modal
      if (state.activeMatchModal && !detailModal.classList.contains('hidden')) {
        openMatchModal(state.activeMatchModal.leagueId, state.activeMatchModal.eventId, true);
      }
    }
  }

  function syncTourUrl() {
    if (window.__kitRouter) {
      window.__kitRouter.setSubParams('tournaments', {
        date: state.dailyDate !== TODAY_VN ? state.dailyDate : '',
        league: state.activeLeagueId !== 'eng.1' ? state.activeLeagueId : '',
        tab: state.subTab !== 'standings' ? state.subTab : ''
      }, false);
    }
  }

  window.__applyTournamentsUrl = (sp) => {
    const d = sp.get('date');
    const lg = sp.get('league');
    const tb = sp.get('tab');
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) state.dailyDate = d;
    if (lg && getLeagueById(lg)) state.activeLeagueId = lg;
    if (tb && ['standings', 'fixtures', 'results'].includes(tb)) state.subTab = tb;
    render();
  };

  const checks=new Map();
  function checkFinals(){
    if(!location.protocol.startsWith('http')||document.hidden||!document.getElementById('view-tournaments')?.classList.contains('active'))return;
    if (backendApiDown) return;
    for(const lg of state.data?.leagues||[]){
      for(const m of [...(lg.results||[]),...(lg.fixtures||[])]){
        if((m.state!=='in' && !m._staleWasLive)||Date.now()-Date.parse(m.date)<110*60000)continue;
        const key=lg.id+'|'+m.id;
        if(Date.now()-(checks.get(key)||0)<30000)continue;
        checks.set(key,Date.now());
        fetch('/api/match-detail?league='+encodeURIComponent(lg.id)+'&eventId='+encodeURIComponent(m.id))
          .then(r=>r.ok?r.json():null).then((res)=>{
            const d=res?.data;
            if(d?.state!=='post'||!applyMatchUpdateToState(lg.id,{...d,id:m.id}))return;
            buildLiveRankIndex();
            render();
            if(state.activeMatchModal?.leagueId===lg.id && String(state.activeMatchModal.eventId)===String(m.id) && !detailModal.classList.contains('hidden'))openMatchModal(lg.id,m.id,true);
          }).catch(()=>{});
      }
    }
  }
  function refreshActive(){
    if(document.hidden)return;
    if(!document.getElementById('view-tournaments')?.classList.contains('active')){
      if(hasActiveFollowedMatches())pollLiveScores();
      return;
    }
    if(!hasRenderedOnce)render();
    if(needsRefresh){
      needsRefresh=false;
      loadFromServer(false,true).then(pollLiveScores);
    }else pollLiveScores();
  }
  new MutationObserver(refreshActive).observe(document.getElementById('view-tournaments'),{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',refreshActive);
  let polling=false;
  async function pollLiveScores(forceEspnDay) {
    checkFinals();
    if(polling)return;
    if (!location.protocol.startsWith('http')) return;
    try {
      polling=true;
      if (backendApiDown) {
        await pollLiveScoresFromEspnDirect(Boolean(forceEspnDay));
        return;
      }
      const r = await fetch('/api/live-scores',{signal:AbortSignal.timeout(45000)});
      if (!r.ok) {
        backendApiDown = true;
        await pollLiveScoresFromEspnDirect(true);
        return;
      }
      const j = await r.json();
      if (!j.ok || !j.data || !Array.isArray(j.data.updates) || !j.data.updates.length) return;
      let anyChanged = false;
      let modalMatchUpdated = false;
      for (const u of j.data.updates) {
        if (!u || !u.leagueId || !u.match) continue;
        const ch = applyMatchUpdateToState(u.leagueId, u.match);
        if (ch) {
          anyChanged = true;
          if (state.activeMatchModal && state.activeMatchModal.leagueId === u.leagueId && String(state.activeMatchModal.eventId) === String(u.match.id)) {
            modalMatchUpdated = true;
          }
        }
      }
      if (anyChanged) {
        state.data.syncedAt = j.data.syncedAt || new Date().toISOString();
        buildLiveRankIndex();
        render();
      }
      if (modalMatchUpdated && state.activeMatchModal && !detailModal.classList.contains('hidden')) {
        openMatchModal(state.activeMatchModal.leagueId, state.activeMatchModal.eventId, true);
      }
    } catch (_) {
      backendApiDown = true;
      await pollLiveScoresFromEspnDirect(true);
    } finally {polling=false;}
  }

  document.addEventListener('click', (e) => {
    if (state.leaguePickerOpen && !e.target.closest('#tmLeaguePicker')) {
      state.leaguePickerOpen = false;
      state.leagueSearchQuery = '';
      render();
    }
  });

  function modalSyncBetBadge() {
    if (!state.activeMatchModal || detailModal.classList.contains('hidden')) return;
    const topBar = detailModal.querySelector('.mc-league-top');
    if (!topBar) return;
    const { match } = findLocalMatch(state.activeMatchModal.leagueId, state.activeMatchModal.eventId);
    const isFinished = match?.state === 'post' || Boolean(detailModal.querySelector('.mc-status-badge:not(.upcoming):not(.live)'));
    const html = isFinished ? '' : renderBetBadgeHtml(state.activeMatchModal.leagueId, state.activeMatchModal.eventId);
    topBar.querySelectorAll('.tm-bet-pill').forEach((el) => el.remove());
    if (html) {
      const tvPill = topBar.querySelector('.tm-tv-pill');
      if (tvPill) tvPill.insertAdjacentHTML('afterend', html);
      else topBar.insertAdjacentHTML('beforeend', html);
    }
  }

  window.addEventListener('wallet-change', () => {
    syncBetMatchesToFollow();
    modalSyncBetBadge();
    modalSyncFollowButtons();
    if (!hasRenderedOnce) return;
    const ae = document.activeElement;
    if (ae && rootEl.contains(ae) && (ae.tagName === 'INPUT' || ae.tagName === 'SELECT')) return;
    if (document.getElementById('view-tournaments')?.classList.contains('active')) render();
  });

  window.addEventListener('DOMContentLoaded', () => {
    if (syncBetMatchesToFollow() && hasRenderedOnce && document.getElementById('view-tournaments')?.classList.contains('active')) {
      render();
    }
  });

  if (document.getElementById('view-tournaments')?.classList.contains('active') || /[?&]view=tournaments\b/.test(location.search || location.hash)) {
    render();
  }
  // Đồng bộ nhanh tỉ số & phút đang đá ngay khi mở trang (~1s) + mỗi 20 giây để ngoài & trong luôn khớp tuyệt đối
  const hasLocalData = state.data && Array.isArray(state.data.leagues) &&
    state.data.leagues.some((l) => (l.groups || []).some((g) => (g.rows || []).length > 0));
  const localAgeMs = state.data && state.data.syncedAt ? (Date.now() - new Date(state.data.syncedAt).getTime()) : Infinity;
  let needsRefresh=!hasLocalData||localAgeMs>15*60*1000;
  window.FHMatchFollow = {
    toggle: toggleFollowMatch,
    autoFollow: autoFollowFromBet,
    syncBets: syncBetMatchesToFollow,
    isFollowed: isMatchFollowed,
    simulateUpdate: applyMatchUpdateToState,
    list: () => ({ ...followedMatches })
  };

  if (location.protocol.startsWith('http')) {
    setTimeout(() => {
      const viewEl = document.getElementById('view-tournaments');
      if (!document.hidden && viewEl && viewEl.classList.contains('active')) {
        refreshActive();
      } else if (hasActiveFollowedMatches()) {
        if (needsRefresh) {
          needsRefresh = false;
          loadFromServer(false, true).then(pollLiveScores);
        } else {
          pollLiveScores();
        }
      }
    }, 400);
    setInterval(() => {
      const viewEl = document.getElementById('view-tournaments');
      const tourVisible = document.visibilityState === 'visible' && viewEl && viewEl.classList.contains('active');
      if (tourVisible || hasActiveFollowedMatches()) {
        pollLiveScores();
      }
      const active = state.activeMatchModal;
      if (!document.hidden && active && !detailModal.classList.contains('hidden') &&
          detailModal.querySelector('.mc-status-badge.upcoming')) {
        const { leagueId, eventId } = active;
        const { match } = findLocalMatch(leagueId, eventId);
        if (Date.now() >= Date.parse(match?.date)) openMatchModal(leagueId, eventId, true);
      }
    }, 20 * 1000);
    setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const viewEl = document.getElementById('view-tournaments');
      if (viewEl && viewEl.classList.contains('active')) {
        loadFromServer(true, true);
      }
    }, 5 * 60 * 1000);
  }
  // Cập nhật đồng hồ phút đang đá theo thời gian thực mỗi 15 giây (dấu nháy chạy liên tục bằng CSS)
  setInterval(() => {
    if (!document.hidden&&document.getElementById('view-tournaments')?.classList.contains('active'))tickAllLiveClocks();
  }, 15 * 1000);
})();
