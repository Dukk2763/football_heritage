// ============================================================================
// KHO LƯU TRỮ VÒNG BẢNG, BRACKET & ĐỘI HÌNH TIÊU BIỂU 6 GIẢI ĐẤU LỚN THẾ GIỚI
// - FIFA World Cup (1930–2026 · 23 kỳ)
// - UEFA EURO (1960–2024 · 17 kỳ)
// - Copa América (1916–2024 · 48 kỳ)
// - AFC Asian Cup (1956–2023 · 18 kỳ)
// - AFCON — Cúp Châu Phi CAF (1957–2025 · 35 kỳ)
// - CONCACAF Gold Cup & Championship (1963–2025 · 28 kỳ)
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('wcArchiveApp');
  if (!root || !Array.isArray(window.WC_ARCHIVE_DATA) || !window.WC_ARCHIVE_DATA.length) return;

  const contArchive = window.CONTINENTAL_ARCHIVE_DATA || {};
  const contDetails = window.CONTINENTAL_MATCHES_DETAILS || {};
  const wcDetails = window.WC_MATCHES_DETAILS || {};
  const extraArchive = window.EXTRA_TOURNAMENTS_ARCHIVE || {};

  // Chuẩn hóa toàn bộ 23 giải đấu (12 giải ĐTQG & 11 giải CLB từ Lịch Sử Vô Địch) về cùng một cấu trúc thống nhất
  const BASE_TOURNAMENTS = [
    {
      id: 'worldcup',
      group: 'national',
      isClub: false,
      name: 'FIFA World Cup',
      short: 'World Cup',
      icon: '🏆',
      badgeLogo: 'assets/tournaments/wc-logos/wc-2026.webp',
      region: 'Thế giới (FIFA)',
      editions: window.WC_ARCHIVE_DATA.map((e) => ({ ...e, key: String(e.year), label: String(e.year) })),
      detailsMap: wcDetails
    },
    ...(contArchive.euro ? [{
      ...contArchive.euro,
      group: 'national',
      isClub: false,
      badgeLogo: (contArchive.euro.editions[0] && contArchive.euro.editions[0].logo) || 'assets/tournaments/logos/euro-default.webp',
      detailsMap: contDetails.euro || {}
    }] : []),
    ...(contArchive.copa ? [{
      ...contArchive.copa,
      group: 'national',
      isClub: false,
      badgeLogo: (contArchive.copa.editions[0] && contArchive.copa.editions[0].logo) || 'assets/tournaments/logos/copa-default.webp',
      detailsMap: contDetails.copa || {}
    }] : []),
    ...(contArchive.asian ? [{
      ...contArchive.asian,
      group: 'national',
      isClub: false,
      badgeLogo: (contArchive.asian.editions[0] && contArchive.asian.editions[0].logo) || 'assets/tournaments/logos/asian-default.webp',
      detailsMap: contDetails.asian || {}
    }] : []),
    ...(contArchive.afcon ? [{
      ...contArchive.afcon,
      group: 'national',
      isClub: false,
      badgeLogo: (contArchive.afcon.editions[0] && contArchive.afcon.editions[0].logo) || 'assets/tournaments/logos/afcon-default.webp',
      detailsMap: contDetails.afcon || {}
    }] : []),
    ...(contArchive.concacaf ? [{
      ...contArchive.concacaf,
      group: 'national',
      isClub: false,
      badgeLogo: (contArchive.concacaf.editions[0] && contArchive.concacaf.editions[0].logo) || 'assets/tournaments/logos/concacaf-default.webp',
      detailsMap: contDetails.concacaf || {}
    }] : [])
  ];

  const baseById = new Map(BASE_TOURNAMENTS.map((t) => [t.id, t]));
  const orderedIds = Array.isArray(window.CHAMPIONS_TOURNAMENTS) && window.CHAMPIONS_TOURNAMENTS.length
    ? window.CHAMPIONS_TOURNAMENTS.map((t) => t.id)
    : [...baseById.keys(), ...Object.keys(extraArchive)];
  const TOURNAMENTS = [];
  for (const tid of orderedIds) {
    if (baseById.has(tid)) TOURNAMENTS.push(baseById.get(tid));
    else if (extraArchive[tid] && Array.isArray(extraArchive[tid].editions) && extraArchive[tid].editions.length) {
      TOURNAMENTS.push(extraArchive[tid]);
    }
  }
  for (const [tid, tObj] of Object.entries(extraArchive)) {
    if (!TOURNAMENTS.some((x) => x.id === tid) && Array.isArray(tObj.editions) && tObj.editions.length) {
      TOURNAMENTS.push(tObj);
    }
  }

  const tourById = new Map(TOURNAMENTS.map((t) => [t.id, t]));

  const state = {
    scope: 'ALL', // 'ALL' | 'national' | 'club'
    tourId: 'worldcup',
    edKey: '2026',
    stageView: 'all', // 'all' | 'groups' | 'bracket'
    activeMatchIdx: -1
  };

  let currentEditionMatches = [];

  function getActiveTour() {
    return tourById.get(state.tourId) || TOURNAMENTS[0];
  }

  function getActiveEdition(tour) {
    const t = tour || getActiveTour();
    const hit = t.editions.find((e) => String(e.key) === String(state.edKey) || String(e.year) === String(state.edKey));
    if (hit) return hit;
    state.edKey = String(t.editions[0].key);
    return t.editions[0];
  }

  function getEditionDetails(tour, ed) {
    const dm = (tour && tour.detailsMap) || {};
    return dm[ed.key] || dm[ed.year] || null;
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function flagImg(code, name, cls) {
    if (!code) return '';
    return `<img class="${cls || 'wc-flag'}" src="assets/nations/flags/${esc(code)}.webp" alt="${esc(name || code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  let _clubLogoLowMap = null;
  let _clubLogoLowSize = -1;
  function getClubLogoLowMap() {
    const m1 = window.CLUB_CHAMPION_LOGOS || {};
    const m2 = window.EXTRA_ARCHIVE_CLUB_LOGOS || {};
    const m3 = window.EarlierCrests || {};
    const m4 = window.CLUB_LOGOS_MAP || {};
    const sz = Object.keys(m1).length + Object.keys(m2).length + Object.keys(m3).length + Object.keys(m4).length;
    if (_clubLogoLowMap && _clubLogoLowSize === sz) return _clubLogoLowMap;
    _clubLogoLowSize = sz;
    _clubLogoLowMap = new Map();
    for (const srcObj of [m4, m3, m2, m1]) {
      for (const [k, v] of Object.entries(srcObj)) {
        if (k && v && !/^assets\/fifa\/flags\//i.test(String(v))) {
          _clubLogoLowMap.set(k.toLowerCase().trim(), v);
        }
      }
    }
    return _clubLogoLowMap;
  }

  function resolveRuntimeClubLogo(name, explicit) {
    if (explicit) return explicit;
    if (!name) return '';
    const direct = (window.CLUB_CHAMPION_LOGOS && window.CLUB_CHAMPION_LOGOS[name]) ||
      (window.EXTRA_ARCHIVE_CLUB_LOGOS && window.EXTRA_ARCHIVE_CLUB_LOGOS[name]) ||
      (window.EarlierCrests && window.EarlierCrests[name]) ||
      (window.CLUB_LOGOS_MAP && window.CLUB_LOGOS_MAP[name]);
    if (direct && !/^assets\/fifa\/flags\//i.test(String(direct))) return direct;
    const low = String(name).toLowerCase().trim();
    const hit = getClubLogoLowMap().get(low);
    if (hit) return hit;
    return '';
  }

  function clubCrestImg(logo, name, cls) {
    const src = resolveRuntimeClubLogo(name, logo);
    if (src) {
      return `<img class="${cls || 'wca-m-crest'}" src="${esc(src)}" alt="${esc(name || '')}" loading="lazy" onerror="this.style.display='none'" />`;
    }
    const abbr = String(name || '').split(/\s+/).map((w) => w[0] || '').join('').slice(0, 3).toUpperCase() || 'FC';
    return `<span class="wca-crest-mono ${cls || ''}">${esc(abbr)}</span>`;
  }

  const STAGE_VI = {
    'group stage': 'Vòng bảng',
    'second group stage': 'Vòng bảng thứ 2',
    'final round': 'Vòng Chung kết (4 đội)',
    'round of 16': 'Vòng 1/8',
    'quarter-finals': 'Tứ kết',
    'semi-finals': 'Bán kết',
    'third-place match': 'Tranh Hạng Ba',
    'final': 'Chung kết'
  };

  function translateStage(st, gn) {
    const low = String(st || '').toLowerCase();
    const base = STAGE_VI[low] || st || '';
    if (gn) {
      const gVi = String(gn).replace(/^Group\s+/i, 'Bảng ');
      return base ? `${base} · ${gVi}` : gVi;
    }
    return base;
  }

  function formatDateVi(iso) {
    if (!iso) return '';
    const p = String(iso).split('-');
    if (p.length === 3) return `${p[2]}/${p[1]}/${p[0]}`;
    return iso;
  }

  function registerMatch(mObj) {
    const idx = currentEditionMatches.length;
    currentEditionMatches.push(mObj);
    return idx;
  }

  function resolveBracketDetail(tour, ed, m, stageLabel) {
    const [hc, hn, ac, an, score, winIdx, note, explicitMatchId, homeLogo, awayLogo] = m;
    const parts = String(score || '').split('–');
    const hs = parts.length === 2 ? parts[0].trim() : String(score || '');
    const as = parts.length === 2 ? parts[1].trim() : '';

    const det = getEditionDetails(tour, ed);
    if (explicitMatchId && det && det.matches && det.matches[explicitMatchId]) {
      const em = det.matches[explicitMatchId];
      return {
        ...em,
        hn: hn || em.hn,
        an: an || em.an,
        club: Boolean(tour?.isClub || em.club),
        homeLogo: resolveRuntimeClubLogo(hn || em.hn, homeLogo || em.homeLogo),
        awayLogo: resolveRuntimeClubLogo(an || em.an, awayLogo || em.awayLogo),
        stageLabel: stageLabel || translateStage(em.st, em.gn) || '',
        n: em.n || note || ''
      };
    }
    if (det && det.matches) {
      const all = Object.values(det.matches);
      const isKnockout = !/vòng bảng/i.test(stageLabel || '') || /chung kết|thứ 2/i.test(stageLabel || '');
      const candidates = [];
      for (const x of all) {
        const direct = x.hc === hc && x.ac === ac && String(x.hs) === hs && String(x.as) === as;
        const swapped = x.hc === ac && x.ac === hc && String(x.hs) === as && String(x.as) === hs;
        if (!direct && !swapped) continue;
        let prio = 0;
        if (isKnockout && String(x.st || '').toLowerCase() !== 'group stage') prio += 10;
        if (/chung kết/i.test(stageLabel || '') && /final|chung kết/i.test(x.st || '')) prio += 5;
        if (/hạng ba/i.test(stageLabel || '') && /third|hạng ba/i.test(x.st || '')) prio += 5;
        if (/bán kết/i.test(stageLabel || '') && /semi|bán kết/i.test(x.st || '')) prio += 5;
        if (/tứ kết/i.test(stageLabel || '') && /quarter|tứ kết/i.test(x.st || '')) prio += 5;
        if (/1\/8/i.test(stageLabel || '') && /16|1\/8/i.test(x.st || '')) prio += 5;
        if (/32 đội/i.test(stageLabel || '') && /32/i.test(x.st || '')) prio += 5;
        if (direct) prio += 1;
        candidates.push({ x, swapped, prio });
      }
      candidates.sort((a, b) => b.prio - a.prio);
      if (candidates.length) {
        const { x, swapped } = candidates[0];
        if (!swapped) {
          return {
            ...x,
            hn: hn || x.hn,
            an: an || x.an,
            club: Boolean(tour?.isClub || x.club),
            homeLogo: resolveRuntimeClubLogo(hn || x.hn, homeLogo || x.homeLogo),
            awayLogo: resolveRuntimeClubLogo(an || x.an, awayLogo || x.awayLogo),
            stageLabel: stageLabel || translateStage(x.st, x.gn),
            n: x.n || note || ''
          };
        }
        return {
          ...x,
          hc: x.ac, hn: hn || x.an,
          ac: x.hc, an: an || x.hn,
          hs: x.as, as: x.hs,
          w: x.w === 0 ? 1 : x.w === 1 ? 0 : -1,
          gh: x.ga || [],
          ga: x.gh || [],
          club: Boolean(tour?.isClub || x.club),
          homeLogo: resolveRuntimeClubLogo(hn || x.an, homeLogo || x.awayLogo),
          awayLogo: resolveRuntimeClubLogo(an || x.hn, awayLogo || x.homeLogo),
          stageLabel: stageLabel || translateStage(x.st, x.gn),
          n: x.n || note || ''
        };
      }
    }

    return {
      id: `${tour.id}-${ed.key}-${hc || hn}-${ac || an}`,
      d: '',
      t: '',
      s: '',
      c: ed.host,
      st: stageLabel || '',
      gn: '',
      stageLabel: stageLabel || '',
      hc, hn, ac, an, hs, as,
      w: winIdx,
      n: note || '',
      club: Boolean(tour?.isClub),
      homeLogo: tour?.isClub ? resolveRuntimeClubLogo(hn, homeLogo) : '',
      awayLogo: tour?.isClub ? resolveRuntimeClubLogo(an, awayLogo) : '',
      gh: [],
      ga: []
    };
  }

  function parsePenFromNotes(note, detNote, winIdx) {
    const src = `${note || ''} ${detNote || ''}`;
    if (!/pen|luân lưu/i.test(src)) return null;
    const pm = src.match(/(\d+)\s*[-–—]\s*(\d+)/);
    if (pm) return { p0: pm[1], p1: pm[2], exact: true };
    return { p0: winIdx === 0 ? 'P' : '', p1: winIdx === 1 ? 'P' : '', exact: false };
  }

  function cleanNoteWithoutPen(note) {
    if (!note) return '';
    let s = String(note)
      .replace(/\d+\s*[-–—]\s*\d+\s*pen/gi, '')
      .replace(/Luân lưu[^•]*/gi, '')
      .replace(/^[•\s]+|[•\s]+$/g, '')
      .trim();
    return s;
  }

  function renderMatchCard(tour, ed, m, extraCls, stageLabel) {
    if (!m) return '';
    const [hc, hn, ac, an, score, winIdx, note, , homeLogo, awayLogo] = m;
    const parts = String(score || '').split('–');
    const hs = parts.length === 2 ? parts[0] : score;
    const as = parts.length === 2 ? parts[1] : '';
    const detailObj = resolveBracketDetail(tour, ed, m, stageLabel);
    const isClubMatch = Boolean(tour?.isClub || detailObj.club);
    const midx = registerMatch(detailObj);
    const pen = parsePenFromNotes(note, detailObj.n, winIdx);
    const hsDisplay = pen && pen.p0 ? `${esc(hs)}<span class="wca-pen">(${esc(pen.p0)})</span>` : esc(hs);
    const asDisplay = pen && pen.p1 ? `${esc(as)}<span class="wca-pen">(${esc(pen.p1)})</span>` : esc(as);
    const footNote = pen ? (cleanNoteWithoutPen(note) || (detailObj.d ? formatDateVi(detailObj.d) : '')) : (note || (detailObj.d ? formatDateVi(detailObj.d) : ''));
    return `
      <button type="button" class="wca-match wca-match-btn ${extraCls || ''}" data-side-a="${esc(hc||hn)}" data-side-b="${esc(ac||an)}" data-wc-midx="${midx}" title="Bấm xem chi tiết trận ${esc(hn)} vs ${esc(an)}">
        <div class="wca-m-team ${winIdx === 0 ? 'win' : ''}">
          ${isClubMatch ? clubCrestImg(homeLogo || detailObj.homeLogo, hn, 'wca-m-crest') : flagImg(hc, hn)}
          <span class="wca-m-name">${esc(hn)}</span>
          <strong class="wca-m-score">${hsDisplay}</strong>
        </div>
        <div class="wca-m-team ${winIdx === 1 ? 'win' : ''}">
          ${isClubMatch ? clubCrestImg(awayLogo || detailObj.awayLogo, an, 'wca-m-crest') : flagImg(ac, an)}
          <span class="wca-m-name">${esc(an)}</span>
          <strong class="wca-m-score">${asDisplay}</strong>
        </div>
        <div class="wca-m-foot">
          <span class="wca-m-note-inline">${esc(footNote)}</span>
          <span class="wca-m-more">Chi tiết ›</span>
        </div>
      </button>`;
  }

  function renderStageGroups(tour, ed, groups) {
    if (!groups || !groups.length) return '';
    const det = getEditionDetails(tour, ed);
    const allDetMatches = det && det.matches ? Object.values(det.matches) : [];
    return `
      <div class="wca-groups-grid">
        ${groups.map((g) => {
          const teamCodes = new Set((g.teams || []).map((t) => t[0]));
          const stageMs = allDetMatches.filter((x) => {
            const low = String(x.st || '').toLowerCase();
            if (low !== 'second group stage' && low !== 'final round') return false;
            return teamCodes.has(x.hc) && teamCodes.has(x.ac);
          });
          return `
            <div class="wca-group-card">
              <h4>${esc(g.name)}</h4>
              <div class="wca-gtable-scroll">
                <table class="wca-gtable">
                  <thead><tr><th>#</th><th>Đội tuyển</th><th class="num">BT–BB</th><th class="num">Đ</th></tr></thead>
                  <tbody>
                    ${g.teams.map(([code, name, pts, gd, adv], idx) => `
                      <tr class="${adv ? 'adv' : ''}">
                        <td>${idx + 1}</td>
                        <td><div class="wca-gt-wrap">${flagImg(code, name)}<span>${esc(name)}</span>${adv ? '<em class="wca-adv-tag">Đi tiếp</em>' : ''}</div></td>
                        <td class="num muted">${esc(gd)}</td>
                        <td class="num"><strong>${pts}</strong></td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
              ${stageMs.length ? `
                <div class="wca-gm-list">
                  ${stageMs.map((mObj) => {
                    const midx = registerMatch({ ...mObj, stageLabel: `${g.name}` });
                    return `
                      <button type="button" class="wca-gm-row" data-wc-midx="${midx}" title="Xem chi tiết trận đấu">
                        <span class="wca-gm-date">${esc(formatDateVi(mObj.d).slice(0, 5))}</span>
                        <span class="wca-gm-side home ${mObj.w === 0 ? 'win' : ''}"><span>${esc(mObj.hn)}</span>${flagImg(mObj.hc, mObj.hn, 'wca-gm-flag')}</span>
                        <strong class="wca-gm-score">${esc(mObj.hs)}–${esc(mObj.as)}</strong>
                        <span class="wca-gm-side away ${mObj.w === 1 ? 'win' : ''}">${flagImg(mObj.ac, mObj.an, 'wca-gm-flag')}<span>${esc(mObj.an)}</span></span>
                      </button>`;
                  }).join('')}
                </div>` : ''}
            </div>`;
        }).join('')}
      </div>`;
  }

  function renderGroupStage(tour, ed) {
    const det = getEditionDetails(tour, ed);
    const groups = det && Array.isArray(det.groupList) ? det.groupList : [];
    if (!groups.length) return '';
    const matchesMap = det.matches || {};
    const totalGroupMatches = groups.reduce((s, g) => s + (g.matchIds ? g.matchIds.length : 0), 0);
    const isRoundRobin = ed.format === 'round_robin' || ed.format === 'round_robin_playoff';
    const isClubTour = Boolean(tour?.isClub || ed?.isClub);
    const isLeaguePhase = isClubTour && groups.length === 1 && groups[0].rows && groups[0].rows.length >= 16;
    const unitLabel = isClubTour ? 'CLB' : 'đội';

    const secTitle = isLeaguePhase
      ? `📊 Vòng Phân Hạng (${esc(groups[0].name)}) — ${esc(tour.name)} ${esc(ed.label)} (${groups[0].rows.length} CLB${totalGroupMatches ? ` · ${totalGroupMatches} trận` : ''})`
      : isRoundRobin
        ? `📊 Bảng Xếp Hạng Vòng Tròn Chung Cuộc — ${esc(tour.name)} ${esc(ed.label)} (${groups[0].rows.length} ${unitLabel}${totalGroupMatches ? ` · ${totalGroupMatches} trận` : ''})`
        : `📊 Vòng Bảng — ${esc(tour.name)} ${esc(ed.label)} (${groups.length} bảng đấu${totalGroupMatches ? ` · ${totalGroupMatches} trận` : ''})`;

    return `
      <div class="wca-section" id="wcaGroupStageSec">
        <div class="wca-sec-head">
          <h3>${secTitle}</h3>
          <small class="muted">Bấm vào bất kỳ trận đấu nào trong từng bảng để xem ngày đấu, địa điểm, thống kê &amp; cầu thủ ghi bàn</small>
        </div>
        <div class="wca-groups-grid-v2 ${groups.length === 1 ? 'single-group' : ''}">
          ${groups.map((g, gIdx) => {
            const gMatches = (g.matchIds || []).map((id) => matchesMap[id]).filter(Boolean);
            const hasManyMatches = gMatches.length > 14;
            const showFilter = gMatches.length > 20;
            return `
              <div class="wca-group-card v2 ${isLeaguePhase ? 'is-league-phase' : ''}">
                <div class="wca-gc-head">
                  <h4>${esc(g.name)}</h4>
                  <span>${g.rows.length} ${unitLabel}${gMatches.length ? ` · ${gMatches.length} trận` : ''}</span>
                </div>
                <div class="wca-gtable-scroll ${g.rows.length > 14 ? 'is-tall-table' : ''}">
                  <table class="wca-gtable">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>${isClubTour ? 'Câu lạc bộ' : 'Đội tuyển'}</th>
                        <th class="num">Tr</th>
                        <th class="num">T-H-B</th>
                        <th class="num">BT:BB</th>
                        <th class="num">HS</th>
                        <th class="num">Đ</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${g.rows.map(([code, name, p, w, d, l, gfga, gd, pts, adv, rowLogo], idx) => `
                        <tr class="${adv && !isRoundRobin ? 'adv' : (isRoundRobin && idx === 0 ? 'adv' : '')}">
                          <td>${idx + 1}</td>
                          <td><div class="wca-gt-wrap">${isClubTour ? clubCrestImg(rowLogo, name, 'wca-gm-crest') : flagImg(code, name)}<span>${esc(name)}</span>${isRoundRobin ? (idx === 0 ? '<em class="wca-adv-tag">Vô địch</em>' : '') : (adv ? '<em class="wca-adv-tag">Đi tiếp</em>' : '')}</div></td>
                          <td class="num muted">${p}</td>
                          <td class="num muted">${w}-${d}-${l}</td>
                          <td class="num muted">${esc(gfga)}</td>
                          <td class="num ${String(gd).startsWith('+') ? 'fd up' : String(gd).startsWith('-') ? 'fd down' : 'muted'}">${esc(gd)}</td>
                          <td class="num"><strong>${pts}</strong></td>
                        </tr>`).join('')}
                    </tbody>
                  </table>
                </div>
                ${gMatches.length ? `
                  ${showFilter ? `<div class="wca-gm-filter-bar"><input type="text" class="wca-gm-filter-inp" data-wca-gm-filter="${gIdx}" placeholder="Lọc nhanh trận của CLB trong ${esc(g.name)} (${gMatches.length} trận)..." autocomplete="off" /></div>` : ''}
                  <div class="wca-gm-list ${hasManyMatches ? 'is-scrollable' : ''}" data-wca-gm-box="${gIdx}">
                    ${gMatches.map((mObj) => {
                      const isClubM = Boolean(isClubTour || mObj.club);
                      const midx = registerMatch({
                        ...mObj,
                        club: isClubM,
                        espnSlug: mObj.espnSlug || tour?.espnSlug || '',
                        stageLabel: isRoundRobin ? `${g.name}` : `${isLeaguePhase ? 'League Phase' : 'Vòng bảng'} · ${g.name}`
                      });
                      return `
                        <button type="button" class="wca-gm-row" data-wc-midx="${midx}" data-gm-teams="${esc((mObj.hn + ' ' + mObj.an).toLowerCase())}" title="Bấm xem chi tiết trận ${esc(mObj.hn)} vs ${esc(mObj.an)}">
                          <span class="wca-gm-date">${esc(formatDateVi(mObj.d).slice(0, 5))}</span>
                          <span class="wca-gm-side home ${mObj.w === 0 ? 'win' : ''}"><span>${esc(mObj.hn)}</span>${isClubM ? clubCrestImg(mObj.homeLogo, mObj.hn, 'wca-gm-crest') : flagImg(mObj.hc, mObj.hn, 'wca-gm-flag')}</span>
                          <strong class="wca-gm-score">${esc(mObj.hs)}–${esc(mObj.as)}</strong>
                          <span class="wca-gm-side away ${mObj.w === 1 ? 'win' : ''}">${isClubM ? clubCrestImg(mObj.awayLogo, mObj.an, 'wca-gm-crest') : flagImg(mObj.ac, mObj.an, 'wca-gm-flag')}<span>${esc(mObj.an)}</span></span>
                        </button>`;
                    }).join('')}
                  </div>` : ''}
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderBracket(tour, ed) {
    const hasRounds = ed.rounds && ed.rounds.length > 0;
    const isFinalGroup = ed.format === 'final_group_1950' || ed.format === 'final_group';
    const isPureRoundRobin = ed.format === 'round_robin';
    const isBig32 = ed.format === 'knockout32';

    if (isPureRoundRobin && !ed.finalMatch && !hasRounds) return '';

    if (isFinalGroup) {
      return `
        <div class="wca-section">
          <div class="wca-sec-head">
            <h3>Vòng Bảng Chung Kết — ${esc(tour.name)} ${esc(ed.label)}</h3>
            <small class="muted">${esc(ed.formatNote)} · Bấm vào bất kỳ trận nào xem chi tiết</small>
          </div>
          ${renderStageGroups(tour, ed, ed.stageGroups)}
          ${hasRounds ? `
            <div class="wca-1950-grid">
              ${ed.rounds[0].matches.map((m) => renderMatchCard(tour, ed, m, m[6] ? 'is-final' : '', m[6] ? 'Trận quyết định' : 'Vòng Chung kết')).join('')}
            </div>` : ''}
        </div>`;
    }

    const apexHtml = (ed.finalMatch || ed.thirdPlace) ? `
      <div class="wca-round-col apex">
        <div class="wca-round-head gold">🏆 Chung kết</div>
        <div class="wca-round-list apex-list">
          ${ed.finalMatch ? `
            <div class="wca-final-wrap">
              <div class="wca-final-eyebrow">🏆 TRẬN CHUNG KẾT ${esc(tour.short.toUpperCase())} ${esc(ed.label)}</div>
              ${renderMatchCard(tour, ed, ed.finalMatch, 'is-final', 'Chung kết')}
            </div>` : ''}
          ${ed.thirdPlace ? `
            <div class="wca-third-wrap">
              <div class="wca-third-eyebrow">🥉 Tranh Hạng Ba</div>
              ${renderMatchCard(tour, ed, ed.thirdPlace, 'is-third', 'Tranh Hạng Ba')}
            </div>` : ''}
        </div>
      </div>` : '';

    return `
      <div class="wca-section">
        <div class="wca-sec-head">
          <h3>Nhánh Đấu Loại Trực Tiếp (Bracket) — ${esc(tour.name)} ${esc(ed.label)}</h3>
          <small class="muted">${esc(ed.formatNote)} · Bấm vào bất kỳ trận đấu nào xem chi tiết &amp; cầu thủ ghi bàn</small>
        </div>
        ${ed.stageGroups ? renderStageGroups(tour, ed, ed.stageGroups) : ''}
        <div class="wca-bracket-scroll ${isBig32 ? 'wide-32' : ''}">
          <div class="wca-bracket-grid">
            ${hasRounds ? ed.rounds.map((r) => `
              <div class="wca-round-col r-${esc(r.key)}">
                <div class="wca-round-head">${esc(r.name)} <span>(${r.matches.length})</span></div>
                <div class="wca-round-list">
                  ${r.matches.map((m) => renderMatchCard(tour, ed, m, '', r.name)).join('')}
                </div>
              </div>`).join('') : ''}
            ${apexHtml}
          </div>
        </div>
      </div>`;
  }

  function renderBestXI(tour, ed) {
    if (!ed.bestXI || !ed.bestXI.starters || !ed.bestXI.starters.length) return '';
    const xi = ed.bestXI;
    const profile = (name,code,pos,role) => {
      const rank = ed.podium?.findIndex(t => t[0] === code);
      const awards = Object.entries(ed.awards||{})
        .filter(([,text])=>typeof text==='string' && text.split(' (')[0]===name)
        .map(([type])=>({goldenBall:'Cầu thủ xuất sắc',goldenBoot:'Vua phá lưới',goldenGlove:'Thủ môn xuất sắc',young:'Cầu thủ trẻ xuất sắc'})[type]).filter(Boolean);
      return {name,code,pos,role,edition:tour.name+' '+ed.label,source:xi.source,
        finish:['Vô địch','Á quân',ed.thirdPlace?'Hạng ba':'Bán kết',ed.thirdPlace?'Hạng tư':'Bán kết'][rank],
        award:awards.join(' · ')};
    };
    const gk = xi.starters.filter((p) => p[2] === 'GK');
    const df = xi.starters.filter((p) => p[2] === 'DF');
    const mf = xi.starters.filter((p) => p[2] === 'MF');
    const fw = xi.starters.filter((p) => p[2] === 'FW');
    const rows = [fw, mf, df, gk].filter((r) => r.length > 0);

    return `
      <div class="wca-section">
        <div class="wca-sec-head">
          <h3>Đội Hình Xuất Sắc Nhất ${esc(tour.name)} ${esc(ed.label)}</h3>
          <small class="muted">${esc(xi.source)} · Sơ đồ ${esc(xi.formation)}</small>
        </div>
        <div class="wca-pitch">
          <div class="wca-pitch-box top"></div>
          <div class="wca-pitch-mid"></div>
          <div class="wca-pitch-circle"></div>
          <div class="wca-pitch-box bottom"></div>
          <div class="wca-pitch-rows">
            ${rows.map((row) => `
              <div class="wca-pitch-row">
                ${row.map(([name, code, pos, role]) => `
                  <button type="button" class="wca-player-card pos-${esc(pos)}" ${HonoursUI.attrs(profile(name,code,pos,role))}>
                    ${HonoursUI.photo({name,code})}
                    <div class="wca-p-badge">
                      ${flagImg(code, name, 'wca-p-flag')}
                      <span class="wca-p-pos">${esc(pos)}</span>
                    </div>
                    <strong class="wca-p-name">${esc(name)}</strong>
                    <small class="wca-p-role">${esc(role || pos)}</small>
                  </button>`).join('')}
              </div>`).join('')}
          </div>
        </div>
        ${xi.extras && xi.extras.length ? `
          <div class="wca-extras-box">
            <h4>Các cầu thủ khác trong Danh sách Tiêu biểu (${xi.starters.length + xi.extras.length} cầu thủ)</h4>
            <div class="wca-extras-grid">
              ${xi.extras.map(([name, code, pos]) => `
                <button type="button" class="wca-extra-chip" ${HonoursUI.attrs(profile(name,code,pos))}>
                  ${HonoursUI.photo({name,code})}
                  ${flagImg(code, name, 'wc-flag')}
                  <strong>${esc(name)}</strong>
                  <span>${esc(pos)}</span>
                </button>`).join('')}
            </div>
          </div>` : ''}
      </div>`;
  }

  // ---------------- MODAL CHI TIẾT TRẬN ĐẤU ----------------
  const matchModal = document.createElement('div');
  matchModal.className = 'modal-backdrop hidden';
  matchModal.id = 'wcaMatchModal';
  matchModal.innerHTML = `
    <div class="modal-panel wca-match-modal">
      <div id="wcaMatchBody"></div>
    </div>`;
  document.body.appendChild(matchModal);
  const matchBody = matchModal.querySelector('#wcaMatchBody');

  function closeMatchModal() {
    h2hMatches = null;
    const restore=onMatchClose;
    onMatchClose=null;
    state.activeMatchIdx = -1;
    matchModal.classList.add('hidden');
    document.body.style.overflow = '';
    restore?.();
  }

  const statKeys = ['possessionPct','totalShots','shotsOnTarget','wonCorners','foulsCommitted'];
  const statLabels = ['Kiểm soát bóng (%)','Tổng số cú sút','Sút trúng đích','Phạt góc','Phạm lỗi'];

  function archiveGoalStats(m) {
    const rows = [];
    const pair = (label, home, away) => rows.push({label, home, away, homeNum:home, awayNum:away});
    if (!/^\d+$/.test(m.hs) || !/^\d+$/.test(m.as)) return rows;
    pair('Bàn thắng', +m.hs, +m.as);
    const goals = [m.gh || [], m.ga || []];
    if (goals[0].length !== +m.hs || goals[1].length !== +m.as) return rows;
    const times = goals.map(team => team.map(g => Number(String(g).match(/(\d+)(?:\+\d+)?['’′]/)?.[1])));
    if (times.flat().some(t => !Number.isFinite(t))) return rows;
    const count = (label, from, to) => pair(label, ...times.map(team => team.filter(t => t>from && t<=to).length));
    count('Bàn thắng hiệp 1',0,45);
    count('Bàn thắng hiệp 2',45,90);
    if (times.flat().some(t => t>90)) count('Bàn thắng hiệp phụ',90,Infinity);
    return rows;
  }

  const competitions = {
    worldcup:'FIFA World Cup', euro:'UEFA Euro', copa:'Copa América',
    asian:'AFC Asian Cup', afcon:'African Cup of Nations', concacaf:'Gold Cup',
    asean:'AFF Championship', ofc:'Oceania Nations Cup', eaff:'EAFF Championship',
    saff:'SAFF Cup', waff:'WAFF Championship', cafa:'CAFA Nations Cup'
  };
  let archiveIndex;
  function findArchivedMatch(m) {
    if (!archiveIndex) {
      archiveIndex = new Map();
      for (const tour of TOURNAMENTS) for (const ed of Object.values(tour.detailsMap)) {
        for (const game of Object.values(ed.matches || {})) {
          const key = [competitions[tour.id],...[game.hc,game.ac].sort()].join('|');
          if (!archiveIndex.has(key)) archiveIndex.set(key,[]);
          archiveIndex.get(key).push(game);
        }
      }
    }
    const key = [m.tour,...[m.hc,m.ac].sort()].join('|');
    const x = archiveIndex.get(key)?.find(g => Math.abs(Date.parse(g.d)-Date.parse(m.d))<=86400000 &&
      (g.hc===m.hc ? +g.hs===+m.hs && +g.as===+m.as : +g.hs===+m.as && +g.as===+m.hs));
    if (!x) return m;
    return {...x,...m, c:m.c || x.c, n:x.n || m.n, gh:x.hc===m.hc?x.gh:x.ga, ga:x.hc===m.hc?x.ga:x.gh,
      stageLabel:translateStage(x.st,x.gn) || m.tour};
  }

  function recordedGoals(m) {
    if (m.events?.length) return m.events;
    const events = [];
    for (const side of ['home','away']) {
      for (const raw of (side==='home'?m.gh:m.ga) || []) {
        const minute = raw.match(/(\d+(?:\+\d+)?)['’′]/);
        if (!minute) continue;
        events.push({side,kind:'goal',player:raw.slice(0,minute.index).trim(),clock:minute[0],
          pen:/\(P\)/i.test(raw),og:/\(OG\)|phản lưới/i.test(raw)});
      }
    }
    return events.sort((a,b)=>parseInt(a.clock)-parseInt(b.clock));
  }

  function historicSquads(m,details) {
    const teams = window.WC_HISTORIC_SQUADS?.[m.id];
    if (!teams) return;
    const original = wcDetails[m.id.slice(2,6)]?.matches[m.id];
    if (!original) return;
    details.lineups = {};
    details.substitutions = {home:[],away:[]};
    for (const side of ['home','away']) {
      const home = side==='home';
      const code = home?m.hc:m.ac;
      const team = teams[code===original.hc?0:1];
      const lineup = {teamName:home?m.hn:m.an, starters:[], subs:[], logo:'assets/nations/flags/'+code+'.webp'};
      details.lineups[side]=lineup;
      for (const [name,jersey,pos,starter,goals,yellow,red,outTime,inTime] of team) {
        const group=pos==='GK'?'GK':/^(DF|LB|RB|CB|SW|LWB|RWB)$/.test(pos)?'DF':pos.endsWith('M')||pos==='MF'?'MF':'FW';
        const p={name,jersey,pos,group,goals,yellow:+!!yellow,red:+!!red,subIn:!!inTime,subOut:!!outTime,subInClock:inTime,subOutClock:outTime};
        (starter?lineup.starters:lineup.subs).push(p);
        for(const [kind,clock] of [['yellow',yellow],['red',red]]) {
          if(clock)details.events.push({side,kind,clock,player:name});
        }
      }
      const all=[...lineup.starters,...lineup.subs];
      for (const p of lineup.subs) {
        const off=all.filter(q=>q.subOutClock===p.subInClock);
        if (!p.subInClock || off.length!==1 || lineup.subs.filter(q=>q.subInClock===p.subInClock).length!==1) continue;
        p.subInFor=off[0].name;
        off[0].subOutFor=p.name;
        details.substitutions[side].push({clock:p.subInClock,playerIn:p.name,playerOut:p.subInFor});
      }
      details.substitutions[side].sort((a,b)=>parseInt(a.clock)-parseInt(b.clock));
    }
    details.events.sort((a,b)=>parseInt(a.clock)-parseInt(b.clock));
  }

  async function renderArchiveStats(m, target) {
    if (m.summaryOnly) return;
    const activeSlug = m.espnSlug || getActiveTour()?.espnSlug || '';
    const record = m.record || (m.e && activeSlug ? [activeSlug, String(m.e), 'HOME', m.hn, m.an, []] : window.ARCHIVE_STATS?.[m.id]);
    const [league,eventId,homeCode,homeName,awayName,values=[]] = record || [];
    const stats = new Map();
    values.forEach((pair,i) => {
      if (!pair || !pair.every(Number.isFinite)) return;
      const [home,away] = homeCode===m.hc ? pair : [pair[1],pair[0]];
      stats.set(statKeys[i], {label:statLabels[i],home,away,homeNum:home,awayNum:away});
    });
    const baseEvents = recordedGoals(m);
    const details = {home:{name:m.hn},away:{name:m.an},events:[...baseEvents]};
    historicSquads(m,details);
    const paint = () => {
      details.stats = [...stats.values(),...archiveGoalStats(m)];
      target.innerHTML = window.renderArchiveSections(details);
      if (window.WC_HISTORIC_SQUADS?.[m.id]) {
        target.innerHTML += '<small class="muted">Dữ liệu đội hình và sự kiện được tổng hợp từ <a href="https://github.com/jfjelstul/worldcup" target="_blank" rel="noopener">The Fjelstul World Cup Database</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></small>';
      }
    };
    paint();
    if (!record && (!m.d || m.d<'1990' || !m.tour)) return;
    const query = new URLSearchParams({date:m.d,h:m.hc,a:m.ac,hs:m.hs,as:m.as,tour:m.tour});
    const url = record ? '/api/match-detail?league='+encodeURIComponent(league)+'&eventId='+eventId
                       : '/api/international-match?'+query;
    const loading = document.createElement('div');
    loading.innerHTML = window.fhLoadingHtml
      ? window.fhLoadingHtml('Đang tải thêm dữ liệu trận đấu...', 'Đang tải dữ liệu', true)
      : '<div class="fh-loading-state is-compact"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang tải thêm dữ liệu trận đấu...</div></div>';
    target.prepend(loading);
    try {
      const response = await fetch(url,{signal:AbortSignal.timeout(22000)});
      if (!response.ok || !target.isConnected) return;
      const {data,names} = await response.json();
      if (!target.isConnected || !data || data.state !== 'post') return;
      const expected = record ? ((homeCode==='HOME' || homeCode===m.hc) ? [homeName,awayName] : [awayName,homeName]) : [names[m.hc],names[m.ac]];
      const normName = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const swap = data.home.name===expected[1] || (expected[1] && normName(data.home.name).includes(normName(expected[1])) && !normName(data.home.name).includes(normName(expected[0])));
      const left = swap?'away':'home', right = swap?'home':'away';
      if (!record && (data[left].name!==expected[0] || data[right].name!==expected[1])) return;
      const side = s => swap ? (s==='home'?'away':'home') : s;
      const events = (data.events||[]).map(e=>({...e,side:side(e.side)}));
      const goals = events.filter(e=>e.kind==='goal');
      const cards=events.filter(e=>e.kind!=='goal');
      const oldCards=details.events.filter(e=>e.kind!=='goal');
      const scoring=goals.length>=baseEvents.length && goals.length<=Number(m.hs)+Number(m.as) ? goals : baseEvents;
      details.events=[...scoring,...(cards.length>=oldCards.length?cards:oldCards)].sort((a,b)=>parseInt(a.clock)-parseInt(b.clock));
      if (goals.length && !m.gh?.length && !m.ga?.length) {
        const scorers = {home:goals.filter(e=>e.side==='home'),away:goals.filter(e=>e.side==='away')};
        target.parentElement.querySelector('.archive-scorers').innerHTML=window.renderArchiveScorers(scorers);
      }
      const extra = [];
      if (data.venue && !m.s) extra.push('🏟 '+data.venue);
      if (data.attendance>0) extra.push('👥 '+Number(data.attendance).toLocaleString('vi-VN')+' khán giả');
      if (!m.t && data.date) extra.push(new Date(data.date).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})+' (GMT+7)');
      target.parentElement.querySelector('.archive-extra').textContent=extra.join(' · ');
      const lineup = k => data.lineups?.[k]?.projected ? null : data.lineups?.[k];
      details.lineups={home:lineup(left)||details.lineups?.home,away:lineup(right)||details.lineups?.away};
      const subs=(key,side)=>data.substitutions?.[key]?.length ? data.substitutions[key] : details.substitutions?.[side]||[];
      details.substitutions={home:subs(left,'home'),away:subs(right,'away')};
      const hasStats=data.stats?.some(s=>!s.incomplete && s.homeNum+s.awayNum>0);
      for (const s of hasStats ? data.stats : []) {
        if (s.incomplete || !Number.isFinite(s.homeNum) || !Number.isFinite(s.awayNum)) continue;
        if (['possessionPct','passPct','accuratePasses'].includes(s.key) && !(s.homeNum+s.awayNum)) continue;
        stats.set(s.key, swap ? {...s,home:s.away,away:s.home,homeNum:s.awayNum,awayNum:s.homeNum} : s);
      }
      paint();
    } catch (err) {
      if (err.name!=='TimeoutError' && err.name!=='TypeError') console.warn(err);
    } finally { loading.remove(); }
  }

  let h2hMatches = null;
  let onMatchClose = null;
  window.openNationMatch = (matches,index,restore) => {
    onMatchClose = restore;
    h2hMatches = matches;
    openMatchModalByIdx(index);
  };

  function openMatchModalByIdx(idx) {
    const list=h2hMatches || currentEditionMatches;
    if (idx < 0 || idx >= list.length) return;
    state.activeMatchIdx = idx;
    const final = list[idx].finalInfo;
    const m = final ? list[idx] : h2hMatches ? findArchivedMatch(list[idx]) : {...list[idx],tour:competitions[getActiveTour().id]};
    const tour = final ? {name:m.competitionName,short:m.competitionName,icon:m.icon} : h2hMatches ? {name:m.tour,short:'H2H',icon:'⚽'} : getActiveTour();
    const ed = final ? {label:final.year,host:""} : h2hMatches ? {label:m.d.slice(0,4),host:''} : getActiveEdition(tour);
    const gh = Array.isArray(m.gh) ? m.gh : [];
    const ga = Array.isArray(m.ga) ? m.ga : [];
    const totalGoals = (parseInt(m.hs, 10) || 0) + (parseInt(m.as, 10) || 0);
    const stageStr = m.stageLabel || translateStage(m.st, m.gn) || `${tour.name} ${ed.label}`;
    const hasPrev = idx > 0;
    const hasNext = idx < list.length - 1;

    const scorersHtml = (gh.length || ga.length) ? `
      <div class="wca-md-scorers">
        <div class="wca-md-sc-title">⚽ Danh sách ghi bàn &amp; số phút</div>
        <div class="wca-md-sc-grid">
          <div class="wca-md-sc-col home">
            ${gh.length ? gh.map((g) => `<div class="wca-md-sc-item"><span>${esc(g)}</span></div>`).join('') : '<div class="wca-md-sc-none">—</div>'}
          </div>
          <div class="wca-md-sc-ball">⚽</div>
          <div class="wca-md-sc-col away">
            ${ga.length ? ga.map((g) => `<div class="wca-md-sc-item"><span>${esc(g)}</span></div>`).join('') : '<div class="wca-md-sc-none">—</div>'}
          </div>
        </div>
      </div>` : (totalGoals === 0
        ? '<div class="wca-md-scorers empty">⚖ Trận đấu khép lại không bàn thắng (0–0) trong thời gian thi đấu.</div>'
        : '<div class="wca-md-scorers empty">ℹ️ Tỉ số chính thức được ghi nhận trong hồ sơ lưu trữ giải đấu.</div>');

    matchBody.innerHTML = `
      <div class="wca-md-top">
        <div class="wca-md-brand">
          ${ed.logo ? `<img loading="lazy" class="wca-md-wclogo" src="${esc(ed.logo)}" alt="${esc(tour.name)} ${esc(ed.label)}" onerror="this.src='${esc(ed.fallbackLogo || tour.badgeLogo)}'" />` : ""}
          <div>
            <span class="wca-md-eyebrow">${esc(tour.icon)} ${esc(tour.name.toUpperCase())} ${esc(ed.label)}${ed.host ? " · "+esc(ed.host) : ""}</span>
            <h3>${esc(stageStr)}</h3>
          </div>
        </div>
        <div class="wca-md-meta">
          ${m.d ? `<span>📅 ${esc(formatDateVi(m.d))}${m.t ? ` · ${esc(m.t)}` : ''}</span>` : ''}
          ${m.s ? `<span>🏟 ${esc(m.s)}</span>` : ''}
          ${m.c ? `<span>📍 ${esc(m.c)}</span>` : ''}
        </div>
      </div>

      <div class="wca-md-scoreboard">
        <div class="wca-md-team ${m.w === 0 ? 'win' : ''}">
          ${(m.club || tour?.isClub) ? clubCrestImg(m.homeLogo, m.hn, 'wca-md-crest') : flagImg(m.hc, m.hn, 'wca-md-flag')}
          <strong>${esc(m.hn)}</strong>
          ${m.w === 0 ? '<span class="wca-md-win-tag">✓ Thắng trận</span>' : ''}
        </div>
        <div class="wca-md-center">
          ${(() => {
            if (m.summaryOnly && !m.hs) return '';
            const p = parsePenFromNotes(m.n, '', m.w);
            const hStr = p && p.p0 ? `${esc(m.hs)}<small class="wca-md-pen">(${esc(p.p0)})</small>` : esc(m.hs);
            const aStr = p && p.p1 ? `${esc(m.as)}<small class="wca-md-pen">(${esc(p.p1)})</small>` : esc(m.as);
            return `<div class="wca-md-score"><span>${hStr}</span><em>–</em><span>${aStr}</span></div>`;
          })()}
          ${m.n ? `<span class="wca-md-note-pill">${esc(m.n)}</span>` : '<span class="wca-md-ft">Kết thúc (FT)</span>'}
        </div>
        <div class="wca-md-team ${m.w === 1 ? 'win' : ''}">
          ${(m.club || tour?.isClub) ? clubCrestImg(m.awayLogo, m.an, 'wca-md-crest') : flagImg(m.ac, m.an, 'wca-md-flag')}
          <strong>${esc(m.an)}</strong>
          ${m.w === 1 ? '<span class="wca-md-win-tag">✓ Thắng trận</span>' : ''}
        </div>
      </div>

      ${final ? `<div class="ch-final-summary">
        <strong>🏆 Vô địch: ${esc(final.champVi)}${final.runnerVi ? ` · 🥈 Á quân: ${esc(final.runnerVi)}` : ''} (${Array.isArray(final.rrStandings) ? 'Thể thức đấu vòng tròn tính điểm' : esc(final.score)})</strong>
        ${final.story ? `<p>${esc(final.story)}</p>` : ''}
        ${Array.isArray(final.rrStandings) && final.rrStandings.length ? `
          <div class="ch-rr-standings-wrap">
            <div class="ch-rr-standings-head">
              <span>📊 Bảng xếp hạng vòng tròn (${list.length} trận)</span>
              <small>Quy tắc tính điểm: Thắng +${final.rrPtsWin || 2} · Hòa +1</small>
            </div>
            <table class="ch-rr-table">
              <thead>
                <tr><th>#</th><th>Đội tuyển</th><th>Tr</th><th>T</th><th>H</th><th>B</th><th>BT–BB</th><th>Đ</th></tr>
              </thead>
              <tbody>
                ${final.rrStandings.map((r, ri) => `
                  <tr class="${ri === 0 ? 'is-champ' : ri === 1 ? 'is-runner' : ''}">
                    <td>${ri === 0 ? '🥇' : ri === 1 ? '🥈' : ri === 2 ? '🥉' : (ri + 1)}</td>
                    <td class="team-col">${flagImg(r.code, r.name, 'ch-rr-flag')} <span>${esc(r.name)}</span></td>
                    <td>${r.p}</td>
                    <td>${r.w}</td>
                    <td>${r.d}</td>
                    <td>${r.l}</td>
                    <td>${r.gf}–${r.ga}</td>
                    <td><strong>${r.pts}</strong></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>` : ''}
      </div>` : ""}
      <div class="archive-extra muted"></div>
      <div class="archive-scorers">${gh.length || ga.length ? scorersHtml : ""}</div>
      <div id="wcaMatchStats"></div>

      ${list.length>1 ? `<div class="wca-md-nav">
        <button type="button" class="btn-ghost btn-sm" id="wcaMdPrev" ${hasPrev ? '' : 'disabled'}>‹ Trận trước</button>
        <span class="muted">Trận ${idx + 1} / ${list.length} · ${esc(tour.short)} ${esc(ed.label)}</span>
        <button type="button" class="btn-ghost btn-sm" id="wcaMdNext" ${hasNext ? '' : 'disabled'}>Trận sau ›</button>
      </div>` : ""}
    `;

    matchModal.classList.remove('hidden');
    matchModal.querySelector('.modal-panel').scrollTop = 0;
    renderArchiveStats(m, matchBody.querySelector('#wcaMatchStats'));
    document.body.style.overflow = 'hidden';

    const pBtn = matchBody.querySelector('#wcaMdPrev');
    const nBtn = matchBody.querySelector('#wcaMdNext');
    if (pBtn && hasPrev) pBtn.addEventListener('click', () => openMatchModalByIdx(idx - 1));
    if (nBtn && hasNext) nBtn.addEventListener('click', () => openMatchModalByIdx(idx + 1));
  }

  matchModal.addEventListener('click', (e) => {
    if (e.target === matchModal) closeMatchModal();
  });

  function syncUrl() {
    if (window.__kitRouter) {
      const tour = getActiveTour();
      const firstKey = String(tour.editions[0].key);
      window.__kitRouter.setSubParams('wc-archive', {
        tour: state.tourId !== 'worldcup' ? state.tourId : '',
        year: String(state.edKey) !== firstKey ? String(state.edKey) : ''
      }, false);
    }
  }

  function stepEdition(delta) {
    const tour = getActiveTour();
    const idx = tour.editions.findIndex((e) => String(e.key) === String(state.edKey));
    if (idx < 0) return;
    const next = tour.editions[(idx + delta + tour.editions.length) % tour.editions.length];
    state.edKey = String(next.key);
    render();
    syncUrl();
  }

  const tracks={
    worldcup:{
      1962:['El Rock del Mundial'],1966:['World Cup Willie'],1970:['Fútbol México 70'],1974:['Futbol'],1978:['El Mundial'],1982:['Mundial 82'],1986:['A Special Kind of Hero'],1990:["Un’estate italiana"],1994:['Gloryland'],1998:['La Copa de la Vida','La Cour des grands'],2002:['Boom · Anastacia','Anthem · Vangelis'],2006:['The Time of Our Lives','Celebrate the Day'],2010:['Waka Waka · Shakira','Wavin’ Flag · K’naan'],2014:['We Are One (Ole Ola)','La La La · Shakira'],2018:['Live It Up','Colors · Jason Derulo'],2022:['Hayya Hayya','Dreamers · Jung Kook','Arhbo','Light the Sky'],2026:['Dai Dai','The Official FIFA World Cup 26™ Theme']
    },
    euro:{1992:['More Than a Game'],1996:['We’re in This Together','Three Lions'],2000:['Campione 2000'],2004:['Força · Nelly Furtado'],2008:['Can You Hear Me · Enrique Iglesias'],2012:['Endless Summer · Oceana'],2016:['This One’s for You · David Guetta & Zara Larsson'],2020:['We Are the People · Martin Garrix, Bono & The Edge'],2024:['Fire · Meduza, OneRepublic & Leony']},
    copa:{2015:['Al Sur del Mundo'],2016:['Superstars · Pitbull & Becky G'],2019:['Vibra Continente'],2024:['Puntería · Shakira']},
    asian:{2019:['AFC Anthem · UAE 2019'],2023:['Hadaf']},
    afcon:{2019:['Metgamaeen'],2023:['Akwaba']}
  };
  const songs=Object.values(tracks).flatMap(years=>Object.entries(years).flatMap(([year,list])=>list.map(title=>({year:Number(year),title}))));
  const videoIds=["e_yafwjcf-w","mzaMjM4Ra7o","hP-mIP_wBmc","iHnOq9zsr-U","hCQdUFhc1P8","T59MYIv8pfo","H1mNj6u6YYA","X1ObinlL9Xw","9lyNR0UMVic","dZDj2CnG5dE","ewKX3c3CBNw","aYbwkEX7bko","iWMx50u64d4","4aOxDHqWyK0","cGB83476ZPA","pRpeEdMmmQ0","WTJSt4wP2ME","TGtWWb9emYI","7-7knsP2n5w","Pwd64EGQ1w0","p6E9R9qv1No","R0RF2UO1iAM","1SAZM2-S0AQ","AbNE7KMmK_M","2rrXe9BkNk4","fcnDmrtj6Sk","x-1zY4cPOpk","XSE2mstJiH0","TmQQJ8FQioc","ReQQDT0qBJM","j4SObT-9y9Y","GUkBa7uMIqU","VCl7vo4PXD8","5EVhiBGvVFc","B5jniFnIkFE","kGT73GcwhCU","C5B22ONbFrc","-dW3G_35PPk","S-tJuHsCDzc","rNtFkXtyWwo","PjS_VxgOQYo","gVx4TiAqn6g","bJjfKT-cTMg","cgjeLMW0f1Q","C2Ozs3u9iHI"];
  songs.forEach((song,i)=>song.id=videoIds[i]);
  songs.sort((a,b)=>b.year-a.year);
  const playlist=songs.map(song=>song.title);
  const ids=songs.map(song=>song.id);
  const toggle=document.getElementById('radioToggle');
  const dock=document.createElement('aside');
  dock.id='footballRadio';
  dock.hidden=true;
  dock.innerHTML=`<div id="radioScreen"></div><div class="radio-controls"><button aria-label="Bài trước">◀</button><strong aria-live="polite"></strong><button aria-label="Bài tiếp theo">▶</button><button aria-label="Dừng nhạc">■</button><button type="button" id="radioHide" aria-label="Ẩn vào lề" title="Ẩn vào lề"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3v14M3 10h10M8 5l5 5-5 5"/></svg></button></div>`;
  document.body.append(dock);
  const grip=dock.querySelector('strong');
  let drag,player,loading=false,playing=false,index=-1,failed=0;
  const handle=document.createElement('button');
  handle.id='radioHandle';
  handle.type='button';
  handle.hidden=true;
  handle.title='Kéo hoặc bấm để mở trình phát';
  handle.setAttribute('aria-label',handle.title);
  document.body.append(handle);
  let edge='';
  const hideButton = dock.querySelector('#radioHide');
  const nearestEdge = () => dock.offsetLeft + dock.offsetWidth / 2 < innerWidth / 2 ? 'left' : 'right';
  hideButton.onclick = () => {
    move(dock.offsetLeft, dock.offsetTop, nearestEdge());
    remember();
    handle.focus({preventScroll:true});
  };
  function move(x,y,side=''){
    edge=side;
    const maxX=Math.max(0,innerWidth-dock.offsetWidth);
    const top=Math.max(0,Math.min(y,innerHeight-dock.offsetHeight));
    dock.style.left=(side==='left'?0:side==='right'?maxX:Math.max(0,Math.min(x,maxX)))+'px';
    dock.style.top=top+'px';
    dock.style.right=dock.style.bottom='auto';
    dock.dataset.edge=side;
    hideButton.style.transform = nearestEdge() === 'left' ? 'scaleX(-1)' : '';
    const controlsEl = dock.querySelector('.radio-controls');
    if (controlsEl) controlsEl.inert = !!side;
    handle.hidden=!side;
    if(side){
      handle.dataset.edge=side;
      handle.textContent=resuming?'▶':side==='left'?'♫ ›':'‹ ♫';
      handle.style.top=Math.max(0,Math.min(innerHeight-handle.offsetHeight,top+(dock.offsetHeight-handle.offsetHeight)/2))+'px';
    }
  }
  function remember(){
    try{localStorage.setItem('fh.radio.position',JSON.stringify([dock.offsetLeft,dock.offsetTop,edge]))}catch{}
  }
  function openEdge(){
    move(edge==='left'?12:innerWidth-dock.offsetWidth-12,dock.offsetTop);
    remember();
  }
  handle.onclick=e=>{if(!e.detail&&edge)openEdge()};
  for(const el of [grip,handle]){
    el.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary||drag)return;
      el.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:dock.offsetLeft,top:dock.offsetTop,side:edge};
    };
    el.onpointermove=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)<5&&!drag.moved)return;
      drag.moved=true;
      if(drag.side){
        const inward=drag.side==='left'?dx:-dx;
        dock.style.setProperty('--reveal',Math.max(0,Math.min(dock.offsetWidth,inward))+'px');
        move(drag.left,drag.top+dy,drag.side);
      }else move(drag.left+dx,drag.top+dy);
    };
    el.onlostpointercapture=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      dock.style.removeProperty('--reveal');
      if(drag.side){
        if(!drag.moved||drag.open)openEdge();
      }else if(drag.moved){
        const x=dock.offsetLeft;
        move(x,dock.offsetTop,x<=14?'left':x+dock.offsetWidth>=innerWidth-14?'right':'');
      }
      drag=null;
      remember();
    };
    el.onpointerup=e=>{
      if(drag?.id===e.pointerId)drag.open=(e.clientX-drag.x)*(drag.side==='left'?1:-1)>18;
    };
  }
  window.addEventListener('resize',()=>{if(!dock.hidden&&dock.style.left)move(dock.offsetLeft,dock.offsetTop,edge)});
  function updateRadio(){
    const title=playlist[index]?.split(' · ')[0]||'';
    grip.textContent=title;
    grip.title=title+' · Kéo sát cạnh trái hoặc phải để thu gọn';
    toggle.textContent=playing?'Ⅱ':'♫';
    toggle.title=(playing?'Tạm dừng':'Phát nhạc')+(title?' · '+title:'');
    toggle.setAttribute('aria-label',toggle.title);
    for(const b of root.querySelectorAll('[data-track]')){
      const active=playing&&Number(b.dataset.track)===index;
      b.textContent=active?'Ⅱ':'▶';
      b.setAttribute('aria-label',(active?'Tạm dừng ':'Phát ')+playlist[b.dataset.track].split(' · ')[0]);
    }
  }
  const progressKey='fh.radio.progress';
  let position=0,blocked=false,resuming=false,wantPlay=false,gestureSeen=false;
  function readSavedProgress(){
    for(const store of [sessionStorage,localStorage]){
      try{
        const raw=store.getItem(progressKey);
        if(raw)return JSON.parse(raw);
      }catch{}
    }
    return null;
  }
  function writeSavedProgress(payload){
    const raw=JSON.stringify(payload);
    try{sessionStorage.setItem(progressKey,raw)}catch{}
    try{localStorage.setItem(progressKey,raw)}catch{}
  }
  function clearSavedProgress(){
    try{sessionStorage.removeItem(progressKey)}catch{}
    try{localStorage.removeItem(progressKey)}catch{}
  }
  function showResume(){
    handle.textContent='▶';
    handle.title='Bấm bất kỳ hoặc mở để phát tiếp nhạc nền';
    handle.setAttribute('aria-label',handle.title);
    toggle.title='Bấm để nghe tiếp';
  }
  function tryUnlockPlayback(){
    if(!wantPlay||playing)return;
    if(player?.playVideo){
      try{player.unMute?.();player.playVideo();}catch{}
    }
  }
  function resumeOnGesture(e){
    gestureSeen=true;
    if(!(wantPlay||resuming)||playing)return;
    if(e.target?.closest?.('#footballRadio,#radioToggle,[data-track]'))return;
    tryUnlockPlayback();
  }
  document.addEventListener('pointerdown',resumeOnGesture,true);
  document.addEventListener('touchstart',resumeOnGesture,{capture:true,passive:true});
  document.addEventListener('click',resumeOnGesture,true);
  document.addEventListener('keydown',resumeOnGesture,true);
  function savePlayback(){
    if(index<0)return;
    try{
      if(player?.getVideoData?.()?.video_id===ids[index]&&player.getCurrentTime?.()>0)
        position=player.getCurrentTime();
      writeSavedProgress({id:ids[index],position,playing:wantPlay||playing||blocked||resuming,ts:Date.now()});
    }catch{}
  }
  setInterval(()=>{if(playing||wantPlay)savePlayback()},1000);
  window.addEventListener('pagehide',savePlayback);
  window.addEventListener('beforeunload',savePlayback);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      savePlayback();
      // Keep playing seamlessly in background if browser tried to pause on tab hide
      setTimeout(()=>{if(document.hidden&&wantPlay&&player?.getPlayerState?.()===2){try{player.playVideo()}catch{}}},120);
    }else if(wantPlay&&!playing){
      tryUnlockPlayback();
    }
  });
  function stopRadio(){
    clearSavedProgress();
    blocked=false;resuming=false;wantPlay=false;
    player?.destroy();player=null;playing=false;index=-1;failed=0;dock.hidden=true;handle.hidden=true;
    if(!dock.querySelector('#radioScreen'))dock.insertAdjacentHTML('afterbegin','<div id="radioScreen"></div>');
    updateRadio();
  }
  function startRadio(){
    if(index<0||player)return;
    player=new YT.Player('radioScreen',{
      host:'https://www.youtube-nocookie.com',videoId:ids[index],
      playerVars:{autoplay:wantPlay?1:0,playsinline:1,rel:0,start:Math.floor(position)},
      events:{
        onReady:e=>{
          if(e.target!==player)return;
          const track={videoId:ids[index],startSeconds:position};
          if(wantPlay||resuming){
            player.loadVideoById(track);
            try{player.unMute?.();player.playVideo();}catch{}
            setTimeout(()=>{
              if(wantPlay&&!playing){
                blocked=true;resuming=true;updateRadio();showResume();
                if(gestureSeen)tryUnlockPlayback();
              }
            },750);
          }else{
            player.cueVideoById(track);
          }
        },
        onStateChange:e=>{
          if(e.target!==player)return;
          if(e.data===0)return selectTrack(index+1);
          if(e.data===1){
            failed=0;blocked=false;resuming=false;wantPlay=true;playing=true;
            handle.title='Kéo hoặc bấm để mở trình phát';
            handle.setAttribute('aria-label',handle.title);
            if(edge)handle.textContent=edge==='left'?'♫ ›':'‹ ♫';
            updateRadio();savePlayback();
          }else if(e.data===2){
            // If paused while hidden in background without user pressing pause, resume if allowed; otherwise mark paused
            if(document.hidden&&wantPlay){
              setTimeout(()=>{if(wantPlay)try{player.playVideo()}catch{}},150);
              return;
            }
            if(resuming)blocked=true;
            playing=false;updateRadio();savePlayback();
          }else if((e.data===-1||e.data===5)&&wantPlay&&gestureSeen){
            setTimeout(tryUnlockPlayback,120);
          }
        },
        onError:e=>{if(e.target===player){if(++failed>=ids.length)stopRadio();else selectTrack(index+1,0,wantPlay)}},
        onAutoplayBlocked:()=>{blocked=true;resuming=true;playing=false;updateRadio();showResume();if(gestureSeen)setTimeout(tryUnlockPlayback,100);}
      }
    });
  }
  function selectTrack(i,start=0,autoplay=true){
    blocked=false;resuming=autoplay;wantPlay=autoplay;position=start;
    index=(i+playlist.length)%playlist.length;
    if(dock.hidden){
      dock.hidden=false;
      try{const pos=JSON.parse(localStorage.getItem('fh.radio.position'));if(pos)move(...pos)}catch{}
    }
    if(!autoplay)playing=false;
    updateRadio();savePlayback();
    if(player?.loadVideoById){
      const track={videoId:ids[index],startSeconds:position};
      if(autoplay){player.loadVideoById(track);try{player.playVideo()}catch{}}
      else player.cueVideoById(track);
      return;
    }
    if(window.YT?.Player)return startRadio();
    if(loading)return;
    loading=true;
    const js=document.createElement('script');
    window.onYouTubeIframeAPIReady=()=>{loading=false;startRadio()};
    js.onerror=()=>{loading=false;stopRadio();toggle.title='Không tải được nhạc. Bấm để thử lại.'};
    js.src='https://www.youtube.com/iframe_api';document.head.append(js);
  }
  toggle.onclick=()=>{
    gestureSeen=true;
    if(index<0)return selectTrack(0,0,true);
    if(!player?.playVideo){wantPlay=true;resuming=true;startRadio();return;}
    if(playing){wantPlay=false;resuming=false;blocked=false;playing=false;player.pauseVideo();updateRadio();savePlayback();}
    else{wantPlay=true;resuming=false;blocked=false;player.unMute?.();player.playVideo();}
  };
  try{
    const saved=readSavedProgress();
    const current=ids.indexOf(saved?.id);
    if(current>=0&&saved?.playing){
      const resumePos=Number.isFinite(saved.position)?Math.max(0,saved.position):0;
      selectTrack(current,resumePos,true);
      try{
        const pos=JSON.parse(localStorage.getItem('fh.radio.position'));
        if(pos)move(...pos);
      }catch{}
      resuming=true;
    }
  }catch{}
  const [prev,next,stop]=dock.querySelectorAll('button');
  prev.onclick=()=>selectTrack(index-1);
  next.onclick=()=>selectTrack(index+1);
  stop.onclick=stopRadio;
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-track]');
    if(b)Number(b.dataset.track)===index?toggle.click():selectTrack(Number(b.dataset.track));
  });
  function music(tour,ed){
    const year=String(ed.year||ed.key).match(/\d{4}/)?.[0];
    const list=tracks[tour.id]?.[year]||[];
    if(!list.length)return '';
    return `<div class="cup music-strip">${list.map(song=>{
      const i=playlist.indexOf(song),title=esc(song.split(' · ')[0]),active=playing&&index===i;
      return `<div class="radio-row"><strong>${title}</strong><button type="button" data-track="${i}" aria-label="${active?'Tạm dừng':'Phát'} ${title}">${active?'Ⅱ':'▶'}</button></div>`;
    }).join('')}</div>`;
  }
  function getVisibleTours() {
    if (state.scope === 'national') return TOURNAMENTS.filter((t) => !t.isClub);
    if (state.scope === 'club') return TOURNAMENTS.filter((t) => t.isClub);
    return TOURNAMENTS;
  }

  function render() {
    currentEditionMatches = [];
    const tour = getActiveTour();
    const ed = getActiveEdition(tour);
    const podiumArr = (ed.podium || []).filter(Boolean);
    const [p1, p2, p3, p4] = podiumArr;
    const aw = ed.awards || {};
    const det = getEditionDetails(tour, ed);
    const groupCount = det && Array.isArray(det.groupList) ? det.groupList.length : 0;
    const hasBracket = ed.format !== 'round_robin' && Boolean(ed.finalMatch || (ed.rounds && ed.rounds.length));
    const visTours = getVisibleTours();
    const natCnt = TOURNAMENTS.filter((t) => !t.isClub).length;
    const clubCnt = TOURNAMENTS.filter((t) => t.isClub).length;

    if (state.stageView === 'groups' && groupCount === 0) state.stageView = 'all';
    if (state.stageView === 'bracket' && !hasBracket) state.stageView = 'all';

    const showGroups = groupCount > 0 && (state.stageView === 'all' || state.stageView === 'groups');
    const showBracket = hasBracket && (state.stageView === 'all' || state.stageView === 'bracket');

    const bracketHtml = showBracket ? renderBracket(tour, ed) : '';
    const groupHtml = showGroups ? renderGroupStage(tour, ed) : '';
    const renderPodiumIcon = (p) => {
      if (!p) return '';
      if (tour.isClub) {
        return `${clubCrestImg(p[2], p[1], 'wca-pod-crest')}${p[0] ? flagImg(p[0], p[1], 'wca-pod-flag') : ''}`;
      }
      return flagImg(p[0], p[1], 'wca-pod-flag');
    };

    root.innerHTML = `
      <div class="ch-scope-row wca-scope-row" id="wcaScopeTabs">
        <button type="button" class="seg-btn ${state.scope === 'ALL' ? 'active' : ''}" data-wca-scope="ALL">Tất cả (${TOURNAMENTS.length} giải)</button>
        <button type="button" class="seg-btn ${state.scope === 'national' ? 'active' : ''}" data-wca-scope="national">Giải ĐTQG (${natCnt} giải)</button>
        <button type="button" class="seg-btn ${state.scope === 'club' ? 'active' : ''}" data-wca-scope="club">Cúp Câu lạc bộ (${clubCnt} giải — UCL, UEL, UECL, ACL, Libertadores, CWC, Intercontinental...)</button>
      </div>

      <details class="mob-drop-list" ${window.innerWidth > 680 ? 'open' : ''}>
        <summary class="mob-drop-toggle">
          <span>🏆 Chọn giải đấu: <strong>${esc(tour.short)}</strong> (${visTours.length} giải)</span>
          <span class="mob-drop-arrow">▾</span>
        </summary>
        <div class="wca-tour-switcher" id="wcaTourSwitcher">
          ${visTours.map((t) => `
            <button type="button" class="wca-tour-btn ${t.id === tour.id ? 'active' : ''}" data-wca-tour="${esc(t.id)}">
              <img loading="lazy" class="wca-tour-logo" src="${esc(t.badgeLogo)}" alt="" onerror="this.style.display='none'" />
              <div class="wca-tour-btxt">
                <strong>${esc(t.short)}</strong>
                <small>${t.editions.length} kỳ · ${esc(t.editions[t.editions.length - 1].year)}–${esc(t.editions[0].year)}</small>
              </div>
            </button>`).join('')}
        </div>
      </details>

      <div class="wca-year-bar">
        <button class="wca-nav-btn" id="wcaPrevBtn" title="Kỳ mới hơn (←)">‹</button>
        <div class="wca-year-strip" id="wcaYearStrip">
          ${tour.editions.map((e) => `
            <button class="wca-year-pill ${String(e.key) === String(ed.key) ? 'active' : ''}" data-wc-key="${esc(e.key)}" title="${esc(tour.name)} ${esc(e.label)} (${esc(e.host)}) — Vô địch: ${esc(e.podium && e.podium[0] ? e.podium[0][1] : '')}">
              <strong>${esc(e.label)}</strong>
              ${e.podium && e.podium[0]
                ? (tour.isClub
                  ? clubCrestImg(e.podium[0][2], e.podium[0][1], 'wca-yp-crest')
                  : flagImg(e.podium[0][0], e.podium[0][1], 'wca-yp-flag'))
                : ''}
            </button>`).join('')}
        </div>
        <button class="wca-nav-btn" id="wcaNextBtn" title="Kỳ cũ hơn (→)">›</button>
      </div>

      ${music(tour,ed)}
      <div class="wca-hero">
        <div class="wca-logo-stage">
          <img loading="lazy" class="wca-official-logo" src="${esc(ed.logo || tour.badgeLogo)}" alt="Logo ${esc(tour.name)} ${esc(ed.label)}" onerror="this.src='${esc(ed.fallbackLogo || tour.badgeLogo)}'" />
        </div>
        <div class="wca-hero-main">
          <div class="wca-hero-top">
            <span class="wca-eyebrow">${esc(tour.icon)} ${esc(tour.name.toUpperCase())} ${esc(ed.label)}</span>
            <span class="wca-host-pill">${(ed.hostCodes || []).map((c) => flagImg(c, ed.host)).join('')} ${tour.isClub ? 'Chung kết / Đăng cai:' : 'Đăng cai:'} <strong>${esc(ed.host)}</strong></span>
          </div>
          <h3>${esc(tour.name)} ${esc(ed.label)} — ${esc(ed.host)}</h3>
          <div class="wca-stats-row">
            ${tour.isClub
              ? `<span>🏆 Danh hiệu thứ <strong>${ed.titleNo || 1}</strong> của <strong>${esc(p1 ? p1[1] : '')}</strong></span>
                 ${ed.matches ? `<span>⚔ <strong>${ed.matches}</strong> trận knock-out / chung kết lưu trữ</span>` : ''}
                 ${ed.goals ? `<span>⚽ <strong>${ed.goals}</strong> bàn thắng</span>` : ''}`
              : `${ed.teams ? `<span>🌍 <strong>${ed.teams}</strong> đội tuyển</span>` : ''}
                 ${ed.matches ? `<span>⚔ <strong>${ed.matches}</strong> trận đấu</span>` : ''}
                 ${Number.isFinite(ed.goals) ? `<span>⚽ <strong>${ed.goals}</strong> bàn thắng</span>` : ''}`}
          </div>

          <div class="wca-podium-grid ${podiumArr.length <= 2 ? 'cols-2' : ''}">
            ${p1 ? `<div class="wca-pod p1"><small>🥇 Vô địch</small><div>${renderPodiumIcon(p1)}<strong>${esc(p1[1])}</strong></div></div>` : ''}
            ${p2 ? `<div class="wca-pod p2"><small>🥈 Á quân</small><div>${renderPodiumIcon(p2)}<strong>${esc(p2[1])}</strong></div></div>` : ''}
            ${p3 ? `<div class="wca-pod p3"><small>${ed.thirdPlace || ed.format === 'round_robin' || ed.format === 'final_group' || ed.format === 'final_group_1950' ? '🥉 Hạng Ba' : '🥉 Bán kết / Đồng Hạng Ba'}</small><div>${renderPodiumIcon(p3)}<strong>${esc(p3[1])}</strong></div></div>` : ''}
            ${p4 ? `<div class="wca-pod p4"><small>${ed.thirdPlace || ed.format === 'round_robin' || ed.format === 'final_group' || ed.format === 'final_group_1950' ? '4. Hạng Tư' : '🥉 Bán kết / Đồng Hạng Ba'}</small><div>${renderPodiumIcon(p4)}<strong>${esc(p4[1])}</strong></div></div>` : ''}
          </div>

          ${ed.story ? `<p class="wca-hero-story">${esc(ed.story)}</p>` : ''}

          <div class="wca-awards-row">
            ${aw.goldenBall ? `<div class="wca-aw-chip">🏅 <span>Cầu thủ xuất sắc nhất:</span> <strong>${esc(aw.goldenBall)}</strong></div>` : ''}
            ${aw.goldenBoot ? `<div class="wca-aw-chip">👟 <span>Vua phá lưới:</span> <strong>${esc(aw.goldenBoot)}</strong></div>` : ''}
            ${aw.goldenGlove ? `<div class="wca-aw-chip">🧤 <span>Thủ môn xuất sắc nhất:</span> <strong>${esc(aw.goldenGlove)}</strong></div>` : ''}
            ${aw.young ? `<div class="wca-aw-chip">🌟 <span>Cầu thủ trẻ:</span> <strong>${esc(aw.young)}</strong></div>` : ''}
          </div>
        </div>
      </div>

      ${(groupCount > 0 && hasBracket) ? `
        <div class="wca-stage-tabs" id="wcaStageTabs">
          <button class="chip ${state.stageView === 'all' ? 'active' : ''}" data-wca-view="all">Tất cả (Vòng bảng &amp; Bracket)</button>
          <button class="chip ${state.stageView === 'groups' ? 'active' : ''}" data-wca-view="groups">Vòng bảng (${groupCount} bảng)</button>
          <button class="chip ${state.stageView === 'bracket' ? 'active' : ''}" data-wca-view="bracket">Nhánh Knock-out</button>
          <span class="wca-click-hint">💡 Ấn vào bất kỳ trận đấu nào để xem chi tiết &amp; cầu thủ ghi bàn</span>
        </div>` : `
        <div class="wca-stage-tabs">
          <span class="wca-click-hint">💡 Ấn vào bất kỳ trận đấu nào để xem chi tiết tỉ số, địa điểm &amp; danh sách cầu thủ ghi bàn</span>
        </div>`}

      ${bracketHtml}
      ${groupHtml}
      ${renderBestXI(tour, ed)}
    `;

    window.connectBracket(root.querySelector('.wca-bracket-grid'),'archive');
    const scTabs = root.querySelector('#wcaScopeTabs');
    if (scTabs) {
      scTabs.addEventListener('click', (e) => {
        const b = e.target.closest('[data-wca-scope]');
        if (!b) return;
        state.scope = b.dataset.wcaScope;
        const vis = getVisibleTours();
        if (vis.length && !vis.some((t) => t.id === state.tourId)) {
          state.tourId = vis[0].id;
          state.edKey = String(vis[0].editions[0].key);
          state.stageView = 'all';
        }
        render();
        syncUrl();
      });
    }
    const sw = root.querySelector('#wcaTourSwitcher');
    if (sw) {
      sw.addEventListener('click', (e) => {
        const b = e.target.closest('[data-wca-tour]');
        if (!b) return;
        const tid = b.dataset.wcaTour;
        if (tourById.has(tid) && tid !== state.tourId) {
          state.tourId = tid;
          state.edKey = String(tourById.get(tid).editions[0].key);
          state.stageView = 'all';
          render();
          syncUrl();
        }
      });
    }

    const strip = root.querySelector('#wcaYearStrip');
    if (strip) {
      strip.addEventListener('click', (e) => {
        const b = e.target.closest('[data-wc-key]');
        if (!b) return;
        state.edKey = b.dataset.wcKey;
        render();
        syncUrl();
      });
      const activePill = strip.querySelector('.wca-year-pill.active');
      if (activePill) activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    const prevBtn = root.querySelector('#wcaPrevBtn');
    const nextBtn = root.querySelector('#wcaNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => stepEdition(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepEdition(1));

    const stageTabs = root.querySelector('#wcaStageTabs');
    if (stageTabs) {
      stageTabs.addEventListener('click', (e) => {
        const b = e.target.closest('[data-wca-view]');
        if (!b) return;
        state.stageView = b.dataset.wcaView;
        render();
      });
    }

    root.querySelectorAll('[data-wca-gm-filter]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const gIdx = inp.dataset.wcaGmFilter;
        const box = root.querySelector(`[data-wca-gm-box="${gIdx}"]`);
        if (!box) return;
        const q = String(inp.value || '').toLowerCase().trim();
        box.querySelectorAll('.wca-gm-row').forEach((row) => {
          const hit = !q || String(row.dataset.gmTeams || '').includes(q);
          row.style.display = hit ? '' : 'none';
        });
      });
    });
  }

  root.addEventListener('click', handleMatchClick);

  function handleMatchClick(e) {
    const btn = e.target.closest('[data-wc-midx]');
    if (!btn) return;
    const idx = parseInt(btn.dataset.wcMidx, 10);
    if (!isNaN(idx)) { h2hMatches=null; openMatchModalByIdx(idx); }
  }

  document.addEventListener('keydown', (e) => {
    if (!matchModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeMatchModal();
      else if (e.key === 'ArrowLeft' && state.activeMatchIdx > 0) openMatchModalByIdx(state.activeMatchIdx - 1);
      else if (e.key === 'ArrowRight' && state.activeMatchIdx < (h2hMatches || currentEditionMatches).length - 1) openMatchModalByIdx(state.activeMatchIdx + 1);
      return;
    }
    const viewEl = document.getElementById('view-wc-archive');
    if (!viewEl || !viewEl.classList.contains('active')) return;
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') stepEdition(-1);
    else if (e.key === 'ArrowRight') stepEdition(1);
  });

  window.__applyWcArchiveUrl = (sp) => {
    const tid = sp.get('tour') || 'worldcup';
    state.tourId = tourById.has(tid) ? tid : 'worldcup';
    const t = getActiveTour();
    if (state.scope === 'national' && t.isClub) state.scope = 'ALL';
    if (state.scope === 'club' && !t.isClub) state.scope = 'ALL';
    const yr = sp.get('year') || '';
    const hit = yr ? t.editions.find((e) => String(e.key) === yr || String(e.year) === yr) : null;
    state.edKey = hit ? String(hit.key) : String(t.editions[0].key);
    render();
  };

  render();
})();
