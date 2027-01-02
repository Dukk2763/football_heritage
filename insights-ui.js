// ============================================================================
// INSIGHTS & KHÁM PHÁ CHÉO FOOTBALL HERITAGE
// 1. Head-to-Head (Cầu thủ vs Cầu thủ, ĐTQG vs ĐTQG từ năm 1872, Áo đấu vs Áo đấu)
// 2. Biểu đồ biến động BXH FIFA (1–3 đội tuyển, 1993–2026 SVG Line Chart)
// 3. Thanh trượt tiến hóa áo đấu (Kit Evolution Slider) cho mọi ĐTQG
// 4. Mục "Ngày Này Năm Xưa" (On This Day) ngay trang chủ
// 5. Liên kết chéo dữ liệu + Đánh giá sao / Tủ áo trong Modal Chi Tiết Áo Đấu
// ============================================================================
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().trim();
  }
  function kitPhoto(k) {
    if (!k) return '';
    if (window.__getKitPhoto) return window.__getKitPhoto(k);
    return (window.STUDIO_PHOTOS_MAP && window.STUDIO_PHOTOS_MAP[k.id]) || k.realPhoto || '';
  }
  function parseNum(v) {
    const m = String(v || '').match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }
  function getCountriesSafe() {
    const base = (typeof COUNTRIES_DATA !== 'undefined' && Array.isArray(COUNTRIES_DATA))
      ? COUNTRIES_DATA
      : (Array.isArray(window.COUNTRIES_DATA) ? window.COUNTRIES_DATA : []);
    const clubs = [
      ...(Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS : []),
      ...(Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [])
    ];
    return clubs.length ? [...base, ...clubs] : base;
  }
  function viTeamName(code, fallback) {
    if (window.FIFA_VI_OVERRIDE && window.FIFA_VI_OVERRIDE[code]) return window.FIFA_VI_OVERRIDE[code];
    return fallback || code;
  }

  // ==========================================================================
  // 1. HEAD-TO-HEAD SUITE (TRONG VIEW-COMPARE)
  // ==========================================================================
  const h2hRoot = document.getElementById('h2hApp');
  const kitComparePanel = document.getElementById('kitComparePanel');
  const players = window.FHPlayers;
  const playerById = new Map(players.map((p) => [p.id, p]));

  function nationRecord(codeA, codeB) {
    const matches = window.NATION_H2H?.pairs[[codeA,codeB].sort().join('|')] || [];
    let winsA = 0, draws = 0, winsB = 0, goalsA = 0, goalsB = 0;
    for (const [,home,h,a] of matches) {
      const [x,y] = home === codeA ? [h,a] : [a,h];
      goalsA += x;
      goalsB += y;
      if (x === y) draws++;
      else if (x > y) winsA++;
      else winsB++;
    }
    return {matches,winsA,draws,winsB,goalsA,goalsB};
  }

  function countNationTitles(code) {
    // Số lần đăng quang đến từng kỳ, kể cả các kỳ chưa có trong kho.
    const counts = new Map();
    for (const row of window.CHAMPIONS_HISTORY || []) {
      const tour = row[1];
      if (row[4] !== code || !['worldcup','euro','copa','asian','afcon','concacaf','ofc'].includes(tour)) continue;
      counts.set(tour, Math.max(counts.get(tour) || 0, Number(row[8]) || 0));
    }
    const wc = counts.get('worldcup') || 0;
    counts.delete('worldcup');
    return {wc, continental: [...counts.values()].reduce((a,b)=>a+b,0)};
  }

  const matchDate = date => date.split('-').reverse().join('/');
  const tourLabels = {
    'Friendly':'Giao hữu quốc tế', 'FIFA World Cup qualification':'Vòng loại World Cup',
    'Confederations Cup':'Cúp Liên đoàn các châu lục', 'UEFA Euro qualification':'Vòng loại EURO'
  };

  let matchList = [];
  if (h2hRoot) {
    h2hRoot.addEventListener('click', e => {
      const match = e.target.closest('[data-h2h-match]');
      if (match) return window.openNationMatch(matchList, Number(match.dataset.h2hMatch));
      const team = e.target.closest('[data-fifa-team]');
      if (team) window.__openFifaTeam(team.dataset.fifaTeam);
      const btn = e.target.closest('[data-h2h-profile]');
      if (btn) window.__openStatsPlayerById(btn.dataset.h2hProfile);
    });
    const h2hState = {
      mode: 'kits', // 'kits' | 'clubs' | 'mv-players' | 'players' | 'nations'
      pA: 'messi',
      pB: 'cristiano-ronaldo',
      nA: 'BRA',
      nB: 'ARG',
      cA: '',
      cB: '',
      mpA: '',
      mpB: ''
    };

    let mvDbCache = null;
    let mvLoading = false;
    const mapClubsByNorm = new Map();
    for (const mc of Object.values(window.MapClubs || {})) {
      if (mc && mc.title) mapClubsByNorm.set(norm(mc.title), mc);
    }

    function lookupMapClubInfo(clubName) {
      const n = norm(clubName);
      if (mapClubsByNorm.has(n)) return mapClubsByNorm.get(n);
      for (const [k, v] of mapClubsByNorm.entries()) {
        if (k.includes(n) || n.includes(k)) return v;
      }
      return null;
    }

    function countClubHonors(clubName) {
      const n = norm(clubName);
      let continental = 0;
      let domestic = 0;
      const mc = lookupMapClubInfo(clubName);
      if (mc && Array.isArray(mc.trophies)) {
        for (const [cup, cnt] of mc.trophies) {
          const v = Number(cnt) || 0;
          if (/champions league|libertadores|club world cup|europa|uefa cup|super cup|continental|afc|caf/i.test(cup)) continental += v;
          else domestic += v;
        }
      }
      if (!continental) {
        for (const row of (window.CHAMPIONS_HISTORY || [])) {
          if (['ucl', 'libertadores', 'acl', 'cafcl', 'cwc'].includes(row[1]) && norm(row[5]).includes(n)) {
            continental = Math.max(continental, Number(row[8]) || 1);
          }
        }
      }
      return { continental, domestic, ground: mc?.ground || '', founded: mc?.start || '' };
    }

    function findClubCurrentKit(clubName) {
      const n = norm(clubName);
      const allClubEntities = [
        ...(window.CLUB_KITS_CLUBS || []),
        ...(window.VN_CLUB_KITS_CLUBS || [])
      ];
      const ent = allClubEntities.find((c) => norm(c.name) === n || norm(c.name).includes(n) || n.includes(norm(c.name)));
      if (!ent || !Array.isArray(ent.kits) || !ent.kits.length) return null;
      const sorted = [...ent.kits].sort((a, b) => (b.year - a.year));
      return sorted.find((k) => /sân nhà|home/i.test(k.type || '')) || sorted[0];
    }

    function applyH2HFromUrl() {
      try {
        const sp = new URLSearchParams(location.search);
        const hp = sp.get('h2h');
        const hn = sp.get('h2h-nt');
        const hk = sp.get('h2h-kit');
        const hc = sp.get('h2h-cl');
        const hm = sp.get('h2h-mv');
        if (hk && hk.includes('-vs-')) {
          const [ka, kb] = hk.split('-vs-');
          h2hState.mode = 'kits';
          if (typeof window.__setH2HKitsPair === 'function') window.__setH2HKitsPair(ka, kb);
          else setTimeout(() => window.__setH2HKitsPair?.(ka, kb), 60);
        } else if (hc && hc.includes('-vs-')) {
          const [a, b] = hc.split('-vs-');
          h2hState.cA = a;
          h2hState.cB = b;
          h2hState.mode = 'clubs';
        } else if (hm && hm.includes('-vs-')) {
          const [a, b] = hm.split('-vs-');
          h2hState.mpA = a;
          h2hState.mpB = b;
          h2hState.mode = 'mv-players';
        } else if (hp && hp.includes('-vs-')) {
          const [a, b] = hp.split('-vs-');
          if (playerById.has(a)) h2hState.pA = a;
          if (playerById.has(b)) h2hState.pB = b;
          h2hState.mode = 'players';
        } else if (hn && hn.includes('-vs-')) {
          const [a, b] = hn.split('-vs-').map((x) => x.toUpperCase());
          if (a) h2hState.nA = a;
          if (b) h2hState.nB = b;
          h2hState.mode = 'nations';
        } else {
          const tab = u.searchParams.get('tab');
          if (['kits', 'clubs', 'mv-players', 'players', 'nations'].includes(tab)) {
            h2hState.mode = tab;
          }
        }
      } catch (_) {}
    }

    function syncH2HToUrl() {
      try {
        const u = new URL(location.href);
        const curView = u.searchParams.get('view');
        if (curView !== 'compare') return;
        ['h2h', 'h2h-nt', 'h2h-kit', 'h2h-cl', 'h2h-mv', 'tab'].forEach((k) => u.searchParams.delete(k));
        if (h2hState.mode === 'kits') {
          const kp = window.__getH2HKitsPair?.() || {};
          if (kp.a && kp.b) u.searchParams.set('h2h-kit', `${kp.a}-vs-${kp.b}`);
        } else if (h2hState.mode === 'players') {
          u.searchParams.set('h2h', `${h2hState.pA}-vs-${h2hState.pB}`);
        } else if (h2hState.mode === 'nations') {
          u.searchParams.set('h2h-nt', `${h2hState.nA}-vs-${h2hState.nB}`);
        } else if (h2hState.mode === 'clubs') {
          if (h2hState.cA && h2hState.cB) u.searchParams.set('h2h-cl', `${h2hState.cA}-vs-${h2hState.cB}`);
          else u.searchParams.set('tab', 'clubs');
        } else if (h2hState.mode === 'mv-players') {
          if (h2hState.mpA && h2hState.mpB) u.searchParams.set('h2h-mv', `${h2hState.mpA}-vs-${h2hState.mpB}`);
          else u.searchParams.set('tab', 'mv-players');
        }
        history.replaceState(null, '', u.pathname + '?' + u.searchParams.toString());
      } catch (_) {}
    }

    applyH2HFromUrl();

    const fifaMen = (window.FIFA_INITIAL_DATA && window.FIFA_INITIAL_DATA.men && window.FIFA_INITIAL_DATA.men.teams)
      || (window.FIFA_RANKINGS_DATA && window.FIFA_RANKINGS_DATA.men) || [];
    const fifaByCode = new Map(fifaMen.map((t) => [t.code, t]));

    function statCompareBar(label, vA, vB, suffix) {
      const nA = Number(vA) || 0, nB = Number(vB) || 0;
      const max = Math.max(1, nA, nB);
      const pA = Math.round((nA / max) * 100);
      const pB = Math.round((nB / max) * 100);
      const wA = nA > nB ? 'win' : '';
      const wB = nB > nA ? 'win' : '';
      return `
        <div class="h2h-bar-row">
          <div class="h2h-bar-top">
            <strong class="${wA}">${nA}${suffix || ''} ${wA ? '👑' : ''}</strong>
            <span>${label}</span>
            <strong class="${wB}">${wB ? '👑 ' : ''}${nB}${suffix || ''}</strong>
          </div>
          <div class="h2h-dual-track">
            <div class="h2h-track left"><i class="${wA}" style="width:${pA}%"></i></div>
            <div class="h2h-track right"><i class="${wB}" style="width:${pB}%"></i></div>
          </div>
        </div>`;
    }

    function worldCups(p) {
      const years = window.WCEntries[p.id];
      if (!years) return '—';
      return `<strong>${years.length}</strong><small>${years.join(' · ')}</small>`;
    }
    function nationalTitles(p) {
      const titles = (p.nationalTeam?.honors || []).flatMap(row => row.split('·'))
        .map(t=>t.trim()).filter(t=>/^(?:\d+ lần )?vô địch\b|^FIFA Confederations Cup/i.test(t))
        .filter(t=>!/(?:U-?\d\d|Olympic|trẻ)/i.test(t))
        .map(t=>esc(t.split(/\s+\((?!\d{4})/)[0].replace(/^(?:Vô địch )/i,'').replace(/\s*\(?(\d{4}), (\d{4})$/, ' ($1, $2)')));
      if (p.id==='cristiano-ronaldo') return 'EURO 2016<br>Nations League 2019, 2025';
      return titles.join('<br>') || '—';
    }
    function nationalRow(title, render, a, b) {
      return `<div class="h2h-national"><span>${render(a)}</span><b>${title}</b><span>${render(b)}</span></div>`;
    }

    function countLegendClubGoals(p) {
      let sum = 0;
      for (const c of (p.clubs || [])) {
        const m = String(c.stats || '').match(/(\d+)\+?\s*bàn/i);
        if (m) sum += parseInt(m[1], 10) || 0;
      }
      return sum;
    }

    function countLegendContinentalCups(p) {
      let sum = 0;
      for (const c of (p.clubs || [])) {
        const parts = String(c.honors || '').split(/[,;]/);
        for (const seg of parts) {
          if (/á quân|bán kết|tứ kết/i.test(seg)) continue;
          if (/(?:champions league|cúp c1|copa libertadores)/i.test(seg)) {
            const m = seg.match(/(\d+)\s*(?:×|x\b|lần|\s+(?:UEFA|CONMEBOL|Cúp C1|Champions League|Copa Libertadores))/i);
            sum += m ? (parseInt(m[1], 10) || 1) : 1;
          }
        }
      }
      return sum;
    }

    function buildGroupedPlayerOptions(selectedId) {
      const groups = [
        ['FW', 'Tiền đạo (FW)'],
        ['MF', 'Tiền vệ (MF)'],
        ['DF', 'Hậu vệ (DF)'],
        ['GK', 'Thủ môn (GK)']
      ];
      return groups.map(([posKey, gLabel]) => {
        const list = players.filter((p) => p.pos === posKey);
        if (!list.length) return '';
        const rows = list.map((p) => {
          const extraSearch = `${p.fullName || ''} ${p.nickname || ''} ${p.era || ''} ${(p.clubs || []).map((c) => c.name).join(' ')}`;
          const sel = p.id === selectedId ? ' selected' : '';
          return `<option value="${esc(p.id)}" data-search="${esc(extraSearch).replaceAll('"', '&quot;')}"${sel}>${esc(p.name)} (${esc(p.countryVi)} · #${esc(p.shirtNumber)})</option>`;
        }).join('');
        return `<optgroup label="${esc(gLabel)}">${rows}</optgroup>`;
      }).join('');
    }

    function renderPlayersH2H() {
      const a = playerById.get(h2hState.pA) || players[0];
      const b = playerById.get(h2hState.pB) || players[1];
      if (!a || !b) return '';
      const card = (p) => `
        <div class="h2h-player-card">
          <div class="h2h-p-img">
            <img loading="lazy" src="assets/people/legends/${esc(p.id)}.webp?v=11" alt="${esc(p.name)}" />
            <span class="h2h-p-num">#${esc(p.shirtNumber)}</span>
          </div>
          <h3>${esc(p.name)}</h3>
          <div class="h2h-p-sub"><img loading="lazy" class="lg-flag" src="assets/nations/flags/${esc(p.countryCode)}.webp" alt="" /> ${esc(p.countryVi)} · ${esc(p.posVi)}</div>
          <small class="muted">${esc(p.nickname || '')}</small>
          <button type="button" class="btn-ghost btn-sm lg-open-cue" data-h2h-profile="${esc(p.id)}">Xem hồ sơ chi tiết</button>
          <div class="h2h-p-clubs">
            ${(p.clubs || []).map((c) => `
              <div class="h2h-p-club-line">
                ${window.renderClubNamesWithLogos ? window.renderClubNamesWithLogos(c.name) : esc(c.name)}
                <small>${esc(c.period)}</small>
              </div>`).join('')}
          </div>
        </div>`;

      const playerPresets = [
        ['messi', 'cristiano-ronaldo', 'Messi vs Ronaldo'],
        ['pele', 'maradona', 'Pelé vs Maradona'],
        ['yashin', 'gordon-banks', 'Yashin vs Gordon Banks'],
        ['maldini', 'carlos-alberto', 'Maldini vs Carlos Alberto'],
        ['frank-rijkaard', 'patrick-vieira', 'Rijkaard vs Vieira'],
        ['van-basten', 'ruud-van-nistelrooy', 'Van Basten vs Van Nistelrooy'],
        ['le-cong-vinh', 'son-heung-min', 'Công Vinh vs Son Heung-min']
      ].filter(([id1, id2]) => playerById.has(id1) && playerById.has(id2));

      const clubGoalsA = countLegendClubGoals(a);
      const clubGoalsB = countLegendClubGoals(b);
      const uclA = countLegendContinentalCups(a);
      const uclB = countLegendContinentalCups(b);

      return `
        <div class="kit-compare-toolbar h2h-sub-toolbar" style="display:flex;flex-direction:column;align-items:flex-start;gap:10px;margin-bottom:14px;">
          <span class="muted" style="font-size:0.84rem;">So sánh trực diện danh hiệu, Quả Bóng Vàng, Cúp Châu Lục &amp; thống kê của <strong>${players.length}</strong> huyền thoại</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn-gold btn-sm" id="btnRandomPlayersH2H">Ngẫu nhiên H2H</button>
            ${playerPresets.map(([id1, id2, lbl]) => `<button type="button" class="btn-ghost btn-sm" data-h2h-ppreset="${esc(id1)}|${esc(id2)}">${lbl}</button>`).join('')}
          </div>
        </div>
        <div class="compare-selectors">
          <div class="compare-slot-picker">
            <label>Cầu thủ thứ nhất (A)</label>
            <select id="h2hPlayerA">${buildGroupedPlayerOptions(a.id)}</select>
          </div>
          <button class="btn-ghost swap-btn" id="h2hSwapPlayers">⇄ Đổi bên</button>
          <div class="compare-slot-picker">
            <label>Cầu thủ thứ hai (B)</label>
            <select id="h2hPlayerB">${buildGroupedPlayerOptions(b.id)}</select>
          </div>
        </div>
        <div class="h2h-arena">
          ${card(a)}
          <div class="h2h-metrics">
            <h4>Chỉ Số Đối Đầu Trực Diện</h4>
            ${statCompareBar('🏆 Quả Bóng Vàng', a.ballonDor || 0, b.ballonDor || 0, '')}
            ${(uclA > 0 || uclB > 0) ? statCompareBar('🌟 Cúp C1 / Champions League & Libertadores', uclA, uclB, '') : ''}
            ${statCompareBar('🏅 Danh hiệu cá nhân tiêu biểu', (a.individualHonors || []).length, (b.individualHonors || []).length, '')}
            ${(clubGoalsA > 0 || clubGoalsB > 0) ? statCompareBar('⚽ Bàn thắng các CLB tiêu biểu', clubGoalsA, clubGoalsB, '') : ''}
            ${statCompareBar('⚽ Bàn thắng ĐTQG', parseNum(a.nationalTeam?.goals), parseNum(b.nationalTeam?.goals), '')}
            ${statCompareBar('👕 Số trận ĐTQG', parseNum(a.nationalTeam?.caps), parseNum(b.nationalTeam?.caps), '')}
            ${nationalRow('Số kỳ World Cup tham dự',worldCups,a,b)}
            ${nationalRow('Danh hiệu cùng ĐTQG',nationalTitles,a,b)}
            ${statCompareBar('🏟 Giai đoạn CLB nổi bật', (a.clubs || []).length, (b.clubs || []).length, '')}
          </div>
          ${card(b)}
        </div>`;
    }

    function renderNationsH2H() {
      const tA = fifaByCode.get(h2hState.nA) || fifaMen[0];
      const tB = fifaByCode.get(h2hState.nB) || fifaMen[1];
      if (!tA || !tB) return '';
      const nameA = viTeamName(tA.code, tA.nameEn);
      const nameB = viTeamName(tB.code, tB.nameEn);
      const opts = fifaMen.map((t) => `<option value="${esc(t.code)}">#${t.rank} ${esc(viTeamName(t.code, t.nameEn))} (${esc(t.code)})</option>`).join('');

      const titA = countNationTitles(tA.code);
      const titB = countNationTitles(tB.code);
      const archive = window.NATION_H2H;
      const {matches,winsA,draws,winsB,goalsA,goalsB} = nationRecord(tA.code,tB.code);
      const first = matches.at(-1)?.[0].slice(0,4);
      const same = tA.code === tB.code;
      matchList = matches.map(([d,hc,hs,as,t,pen,c,goals=[]]) => {
        const ac=hc===tA.code?tB.code:tA.code;
        const hn=hc===tA.code?nameA:nameB, an=hc===tA.code?nameB:nameA;
        const events=goals.map(([side,player,min,kind,assist])=>({
          side:side?'away':'home',player,clock:min?min+"'":'',kind:'goal',og:kind===2,pen:kind===1,assist
        }));
        const scorers=side=>events.filter(e=>e.side===side).map(e=>e.player+' '+e.clock+(e.og?' (OG)':e.pen?' (P)':''));
        const tour=archive.tournaments[t];
        return {d,hc,ac,hn,an,hs:String(hs),as:String(as),tour,c,events,gh:scorers('home'),ga:scorers('away'),
          stageLabel:tourLabels[tour] || 'Đội tuyển quốc gia',n:pen?(pen===hc?hn:an)+' thắng luân lưu':'',
          w:pen?(pen===hc?0:1):hs===as?-1:hs>as?0:1};
      });

      const find2026Kit = (t, nm) => {
        const codeUp = String(t.code || '').toUpperCase();
        const codeLo = codeUp.toLowerCase();
        const nmNorm = norm(nm);
        const enNorm = norm(t.nameEn || '');
        const c = getCountriesSafe().find((x) => {
          if (!x || x.isClub) return false;
          if ((x.fifaCode || '').toUpperCase() === codeUp) return true;
          if (x.id === `fifa-${codeLo}` || x.id === codeLo) return true;
          if ((x.federationCode || '').toUpperCase() === codeUp) return true;
          if (norm(x.name) === nmNorm || (enNorm && (norm(x.name) === enNorm || norm(x.nameEn) === enNorm))) return true;
          if (Array.isArray(x.kits) && x.kits.some((k) => (k.fifaCode || '').toUpperCase() === codeUp)) return true;
          return false;
        });
        if (!c || !c.kits || !c.kits.length) return null;
        return c.kits.find((k) => k.year === 2026 && /sân nhà|home/i.test(`${k.type || ''} ${k.id || ''}`))
          || c.kits.find((k) => k.year === 2026)
          || c.kits.find((k) => /sân nhà|home/i.test(`${k.type || ''} ${k.id || ''}`))
          || c.kits[0];
      };
      const kA = find2026Kit(tA, nameA);
      const kB = find2026Kit(tB, nameB);

      const nCard = (t, nm, tit, kit) => `
        <div class="h2h-player-card h2h-nation-card">
          <button type="button" class="h2h-team-link" data-fifa-team="${esc(t.code)}" aria-label="Xem hồ sơ FIFA của ${esc(nm)}"></button>
          <div class="h2h-n-badges">
            <img loading="lazy" class="h2h-n-flag" src="assets/nations/flags/${esc(t.code)}.webp" alt="" />
            <img loading="lazy" class="h2h-n-crest" src="assets/nations/kit-crests/${esc(t.code)}.webp" onerror="this.src='assets/nations/crests/${esc(t.code)}.webp'" alt="" />
          </div>
          <h3>${esc(nm)}</h3>
          <div class="h2h-p-sub">FIFA <strong>#${t.rank}</strong> · ${Number(t.points || 0).toFixed(1)} điểm · ${esc(t.confed)}</div>
          <div class="h2h-n-titles">
            <span>🌍 World Cup: <strong>${tit.wc}</strong></span>
            <span>🏆 Cúp Châu lục: <strong>${tit.continental}</strong></span>
          </div>
          ${kit ? `
            <div class="h2h-n-kit" data-open-kit="${esc(kit.id)}" title="Xem chi tiết áo ${esc(nm)}">
              <img loading="lazy" src="${esc(kitPhoto(kit))}" alt="" />
              <small>Áo ${kit.year} (${esc(kit.brandName)})</small>
            </div>` : ''}
        </div>`;

      return `
        <div class="kit-compare-toolbar h2h-sub-toolbar" style="display:flex;flex-direction:column;align-items:flex-start;gap:10px;margin-bottom:14px;">
          <span class="muted" style="font-size:0.84rem;">Đối chiếu thành tích đối đầu trực tiếp từ năm 1872 &amp; bộ sưu tập cúp của <strong>211</strong> ĐTQG</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn-gold btn-sm" id="btnRandomNationsH2H">Ngẫu nhiên H2H</button>
            <button type="button" class="btn-ghost btn-sm" data-h2h-npreset="VIE|THA">Việt Nam vs Thái Lan</button>
            <button type="button" class="btn-ghost btn-sm" data-h2h-npreset="BRA|ARG">Brazil vs Argentina</button>
            <button type="button" class="btn-ghost btn-sm" data-h2h-npreset="GER|FRA">Đức vs Pháp</button>
            <button type="button" class="btn-ghost btn-sm" data-h2h-npreset="ESP|ENG">Tây Ban Nha vs Anh</button>
          </div>
        </div>
        <div class="compare-selectors">
          <div class="compare-slot-picker">
            <label>Đội tuyển thứ nhất (A)</label>
            <select id="h2hNationA">${opts.replace(`value="${esc(tA.code)}"`, `value="${esc(tA.code)}" selected`)}</select>
          </div>
          <button class="btn-ghost swap-btn" id="h2hSwapNations">⇄ Đổi bên</button>
          <div class="compare-slot-picker">
            <label>Đội tuyển thứ hai (B)</label>
            <select id="h2hNationB">${opts.replace(`value="${esc(tB.code)}"`, `value="${esc(tB.code)}" selected`)}</select>
          </div>
        </div>
        <div class="h2h-arena">
          ${nCard(tA, nameA, titA, kA)}
          <div class="h2h-metrics">
            <h4>Lịch sử đối đầu${matches.length ? ` · ${matches.length} trận từ năm ${first}` : ''}</h4>
            ${matches.length ? `
              <div class="h2h-wdl-box">
                <div class="h2h-wdl a"><strong>${winsA}</strong><span>${esc(nameA)} thắng</span></div>
                <div class="h2h-wdl d"><strong>${draws}</strong><span>Hòa</span></div>
                <div class="h2h-wdl b"><strong>${winsB}</strong><span>${esc(nameB)} thắng</span></div>
              </div>
              ${statCompareBar('Tổng số bàn thắng đối đầu', goalsA, goalsB, ' bàn')}
              <div class="h2h-match-list" tabindex="0" aria-label="Kết quả đối đầu từ mới đến cũ">
                ${matches.map(([date,home,h,a,t,pen],index) => {
                  const homeA = home === tA.code;
                  const tour = archive.tournaments[t];
                  return `<button type="button" class="h2h-m-item" data-h2h-match="${index}" title="Xem chi tiết trận đấu">
                    <span class="h2h-m-yr">${matchDate(date)}</span>
                    <strong>${esc(homeA ? nameA : nameB)} ${h}–${a} ${esc(homeA ? nameB : nameA)}</strong>
                    <small>${esc(tourLabels[tour] || tour)}${pen ? ' · ' + esc(pen === tA.code ? nameA : nameB) + ' thắng luân lưu' : ''}</small>
                  </button>`;
                }).join('')}
              </div>` : `<p class="muted">${same ? 'Hãy chọn hai đội tuyển khác nhau.' : archive ? 'Chưa có trận đấu giữa hai đội trong dữ liệu hiện có.' : 'Không tải được dữ liệu đối đầu.'}</p>`}
            ${archive ? `<small class="muted">ĐTQG nam · Gồm cả giao hữu và vòng loại. Trận phân định bằng luân lưu được tính hòa. <a href="https://github.com/martj42/international_results" target="_blank" rel="noopener">Kho kết quả</a> từ ${matchDate(archive.first)} đến ${matchDate(archive.last)}.</small>` : ''}
            ${statCompareBar('Chức vô địch World Cup', titA.wc, titB.wc, '')}
            ${statCompareBar('Chức vô địch Châu lục', titA.continental, titB.continental, '')}
            ${statCompareBar('Điểm BXH FIFA 12/2026', Math.round(tA.points || 0), Math.round(tB.points || 0), ' đ')}
          </div>
          ${nCard(tB, nameB, titB, kB)}
        </div>`;
    }

    function findClubByKeyword(clubs, kw) {
      const n = norm(kw);
      return clubs.find((c) => norm(c.name) === n) || clubs.find((c) => norm(c.name).includes(n)) || null;
    }

    function findMvPlayerByKeyword(mvPlayers, kw) {
      const n = norm(kw);
      return mvPlayers.find((p) => norm(p.name) === n) || mvPlayers.find((p) => norm(p.name).includes(n)) || null;
    }

    function renderClubsH2H() {
      if (!mvDbCache) return window.fhLoadingHtml ? window.fhLoadingHtml('Đang nạp cơ sở dữ liệu 1.140 Câu lạc bộ...') : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang nạp cơ sở dữ liệu 1.140 Câu lạc bộ...</div></div>';
      const clubs = mvDbCache.clubs;
      if (!h2hState.cA || !mvDbCache.clubById.has(h2hState.cA)) {
        h2hState.cA = findClubByKeyword(clubs, 'real madrid')?.id || clubs[0]?.id;
      }
      if (!h2hState.cB || !mvDbCache.clubById.has(h2hState.cB)) {
        h2hState.cB = findClubByKeyword(clubs, 'fc barcelona')?.id || clubs[1]?.id;
      }
      const cA = mvDbCache.clubById.get(h2hState.cA) || clubs[0];
      const cB = mvDbCache.clubById.get(h2hState.cB) || clubs[1];
      const fmtEur = window.__mvHelpers?.fmtEur || ((k) => `€${(k / 1000).toFixed(1)}M`);

      const opts = clubs.map((c) => `<option value="${esc(c.id)}">#${c.rank} ${esc(c.name)} (${esc(c.countryVi)} · ${esc(fmtEur(c.totalKeur, false))})</option>`).join('');
      const hA = countClubHonors(cA.name);
      const hB = countClubHonors(cB.name);
      const kitA = findClubCurrentKit(cA.name);
      const kitB = findClubCurrentKit(cB.name);

      const clubCard = (c, hon, kit) => `
        <div class="h2h-player-card h2h-nation-card">
          <div class="h2h-n-badges">
            ${c.logo ? `<img loading="lazy" class="h2h-n-crest" src="${esc(c.logo)}" alt="${esc(c.name)}" />` : ''}
            <img loading="lazy" class="h2h-n-flag" src="assets/nations/flags/${esc(c.countryCode)}.webp" alt="" onerror="this.style.display='none'" />
          </div>
          <h3>${esc(c.name)}</h3>
          <div class="h2h-p-sub">Hạng định giá <strong>#${c.rank}</strong> · ${esc(c.countryVi)}${c.leagueName ? ` · ${esc(c.leagueName)}` : ''}</div>
          <div class="h2h-n-titles">
            <span>Tổng giá trị: <strong>${esc(fmtEur(c.totalKeur, false))}</strong></span>
            ${c.topPlayer ? `<span>Ngôi sao số 1: <strong>${esc(c.topPlayer.name)} (${esc(fmtEur(c.topPlayer.valueKeur, false))})</strong></span>` : ''}
            ${hon.ground ? `<span>Sân nhà: <strong>${esc(hon.ground)}</strong></span>` : ''}
          </div>
          <button type="button" class="btn-ghost btn-xs" style="margin-top:8px;" data-h2h-mv-club="${esc(c.id)}">Xem bảng định giá CLB →</button>
          ${kit ? `
            <div class="h2h-n-kit" data-open-kit="${esc(kit.id)}" title="Xem mẫu áo ${esc(c.name)}">
              <img loading="lazy" src="${esc(kitPhoto(kit))}" alt="" />
              <small>Áo ${esc(kit.season || kit.year)} (${esc(kit.brandName)})</small>
            </div>` : ''}
        </div>`;

      const presets = [
        ['real madrid', 'fc barcelona', 'Real Madrid vs Barcelona'],
        ['manchester united', 'liverpool', 'Man Utd vs Liverpool'],
        ['ac milan', 'inter milan', 'AC Milan vs Inter Milan'],
        ['bayern munich', 'borussia dortmund', 'Bayern vs Dortmund'],
        ['ha noi', 'nam dinh', 'Hà Nội FC vs Nam Định']
      ].map(([k1, k2, lbl]) => {
        const f1 = findClubByKeyword(clubs, k1);
        const f2 = findClubByKeyword(clubs, k2);
        return f1 && f2 ? [f1.id, f2.id, lbl] : null;
      }).filter(Boolean);

      return `
        <div class="kit-compare-toolbar h2h-sub-toolbar" style="display:flex;flex-direction:column;align-items:flex-start;gap:10px;margin-bottom:14px;">
          <span class="muted" style="font-size:0.84rem;">So sánh trực diện giá trị đội hình, ngôi sao đắt giá nhất, danh hiệu &amp; mẫu áo của <strong>${clubs.length.toLocaleString('vi-VN')}</strong> CLB</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn-gold btn-sm" id="btnRandomClubsH2H">Ngẫu nhiên H2H</button>
            ${presets.map(([id1, id2, lbl]) => `<button type="button" class="btn-ghost btn-sm" data-h2h-cpreset="${esc(id1)}|${esc(id2)}">${esc(lbl)}</button>`).join('')}
          </div>
        </div>
        <div class="compare-selectors">
          <div class="compare-slot-picker">
            <label>Câu lạc bộ thứ nhất (A)</label>
            <select id="h2hClubA">${opts.replace(`value="${esc(cA.id)}"`, `value="${esc(cA.id)}" selected`)}</select>
          </div>
          <button class="btn-ghost swap-btn" id="h2hSwapClubs">⇄ Đổi bên</button>
          <div class="compare-slot-picker">
            <label>Câu lạc bộ thứ hai (B)</label>
            <select id="h2hClubB">${opts.replace(`value="${esc(cB.id)}"`, `value="${esc(cB.id)}" selected`)}</select>
          </div>
        </div>
        <div class="h2h-arena">
          ${clubCard(cA, hA, kitA)}
          <div class="h2h-metrics">
            <h4>So Sánh Quy Mô &amp; Phòng Truyền Thống CLB</h4>
            ${statCompareBar('Tổng giá trị đội hình (Triệu €)', Math.round(cA.totalKeur / 1000), Math.round(cB.totalKeur / 1000), 'M €')}
            ${statCompareBar('Giá trị trung bình / cầu thủ (Triệu €)', Number((cA.avgKeur / 1000).toFixed(1)), Number((cB.avgKeur / 1000).toFixed(1)), 'M €')}
            ${statCompareBar('Cầu thủ đắt giá nhất CLB (Triệu €)', Math.round((cA.topPlayer?.valueKeur || 0) / 1000), Math.round((cB.topPlayer?.valueKeur || 0) / 1000), 'M €')}
            ${(hA.continental || hB.continental) ? statCompareBar('Cúp Châu lục & Liên lục địa', hA.continental, hB.continental, '') : ''}
            ${(hA.domestic || hB.domestic) ? statCompareBar('Danh hiệu VĐQG & Cúp Quốc nội', hA.domestic, hB.domestic, '') : ''}
            ${statCompareBar('Số lượng cầu thủ đội một', cA.playerIndices.length, cB.playerIndices.length, ' cầu thủ')}
          </div>
          ${clubCard(cB, hB, kitB)}
        </div>`;
    }

    function renderDual5YearSvg(pA, pB, fmtEur) {
      const years = [2022, 2023, 2024, 2025, 2026];
      const vA = pA.history5y || [pA.valueKeur, pA.valueKeur, pA.valueKeur, pA.valueKeur, pA.valueKeur];
      const vB = pB.history5y || [pB.valueKeur, pB.valueKeur, pB.valueKeur, pB.valueKeur, pB.valueKeur];
      const maxV = Math.max(...vA, ...vB, 50);
      const W = 560, H = 190, padX = 46, topY = 26, botY = 148;
      const stepX = (W - padX * 2) / 4;
      const toPts = (arr) => arr.map((v, i) => ({
        x: Math.round(padX + i * stepX),
        y: Math.round(botY - (v / (maxV * 1.12)) * (botY - topY)),
        v
      }));
      const ptsA = toPts(vA);
      const ptsB = toPts(vB);
      return `
        <div class="h2h-dual-chart-box">
          <div class="h2h-dc-legend">
            <span><i style="background:#f5c451"></i>${esc(pA.name)} (${esc(fmtEur(vA[4], false))})</span>
            <span><i style="background:#38bdf8"></i>${esc(pB.name)} (${esc(fmtEur(vB[4], false))})</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" class="mv-chart-svg" role="img" aria-label="So sánh biến động giá trị 5 năm">
            <line class="mv-chart-grid" x1="${padX - 10}" y1="${topY}" x2="${W - padX + 10}" y2="${topY}" />
            <line class="mv-chart-grid" x1="${padX - 10}" y1="${Math.round((topY + botY) / 2)}" x2="${W - padX + 10}" y2="${Math.round((topY + botY) / 2)}" />
            <line class="mv-chart-axis" x1="${padX - 10}" y1="${botY}" x2="${W - padX + 10}" y2="${botY}" />
            <polyline points="${ptsB.map((p) => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            <polyline points="${ptsA.map((p) => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="#f5c451" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
            ${years.map((yr, i) => `
              <circle cx="${ptsB[i].x}" cy="${ptsB[i].y}" r="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5" />
              <circle cx="${ptsA[i].x}" cy="${ptsA[i].y}" r="4.8" fill="#0f172a" stroke="#f5c451" stroke-width="2.5" />
              <text x="${ptsA[i].x}" y="${botY + 22}" text-anchor="middle" class="mv-chart-yr">${yr}</text>
            `).join('')}
          </svg>
        </div>`;
    }

    function renderMvPlayersH2H() {
      if (!mvDbCache) return window.fhLoadingHtml ? window.fhLoadingHtml('Đang nạp cơ sở dữ liệu 33.960 Cầu thủ đương đại...') : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang nạp cơ sở dữ liệu 33.960 Cầu thủ đương đại...</div></div>';
      const allP = mvDbCache.players;
      if (!h2hState.mpA || !mvDbCache.playerById.has(h2hState.mpA)) {
        h2hState.mpA = findMvPlayerByKeyword(allP, 'lamine yamal')?.id || allP[0]?.id;
      }
      if (!h2hState.mpB || !mvDbCache.playerById.has(h2hState.mpB)) {
        h2hState.mpB = findMvPlayerByKeyword(allP, 'kylian mbappe')?.id || allP[1]?.id;
      }
      const a = mvDbCache.playerById.get(h2hState.mpA) || allP[0];
      const b = mvDbCache.playerById.get(h2hState.mpB) || allP[1];
      const fmtEur = window.__mvHelpers?.fmtEur || ((k) => `€${(k / 1000).toFixed(1)}M`);
      const renderPortrait = window.__mvHelpers?.renderPortraitImg || (() => '');

      const pCard = (p) => `
        <div class="h2h-player-card">
          <div class="h2h-p-img">
            ${renderPortrait(p, '', true)}
            <span class="h2h-p-num">${p.num ? '#' + esc(p.num) : esc(p.pos)}</span>
          </div>
          <h3>${esc(p.name)}</h3>
          <div class="h2h-p-sub"><img loading="lazy" class="lg-flag" src="assets/nations/flags/${esc(p.countryCode)}.webp" alt="" onerror="this.style.display='none'" /> ${esc(p.countryVi)} · ${p.age} tuổi · ${esc(p.pos)}</div>
          <div class="h2h-n-titles" style="margin-top:8px;">
            <span>CLB: <strong>${esc(p.clubName || 'Tự do')}</strong></span>
            <span>Định giá: <strong class="gold-text">${esc(fmtEur(p.valueKeur, false))}</strong></span>
            <span>Hạng TG: <strong>#${p.rank.toLocaleString('vi-VN')}</strong></span>
            <span>Hạng tại ${esc(p.countryVi)}: <strong>#${p.countryRank}</strong></span>
          </div>
          <button type="button" class="btn-ghost btn-xs" style="margin-top:10px;" data-h2h-mv-player="${esc(p.id)}">Xem hồ sơ định giá →</button>
        </div>`;

      const presets = [
        ['lamine yamal', 'kylian mbappe', 'Yamal vs Mbappé'],
        ['erling haaland', 'jude bellingham', 'Haaland vs Bellingham'],
        ['vinicius', 'bukayo saka', 'Vinícius vs Saka'],
        ['nguyen xuan son', 'nguyen quang hai', 'Xuân Son vs Quang Hải']
      ].map(([k1, k2, lbl]) => {
        const f1 = findMvPlayerByKeyword(allP, k1);
        const f2 = findMvPlayerByKeyword(allP, k2);
        return f1 && f2 ? [f1.id, f2.id, lbl] : null;
      }).filter(Boolean);

      return `
        <div class="kit-compare-toolbar h2h-sub-toolbar" style="display:flex;flex-direction:column;align-items:flex-start;gap:10px;margin-bottom:14px;">
          <span class="muted" style="font-size:0.84rem;">So sánh định giá thị trường, đỉnh cao sự nghiệp &amp; biểu đồ tăng trưởng 5 năm của <strong>${allP.length.toLocaleString('vi-VN')}</strong> cầu thủ</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn-gold btn-sm" id="btnRandomMvPlayersH2H">Ngẫu nhiên H2H</button>
            ${presets.map(([id1, id2, lbl]) => `<button type="button" class="btn-ghost btn-sm" data-h2h-mvpreset="${esc(id1)}|${esc(id2)}">${esc(lbl)}</button>`).join('')}
          </div>
        </div>
        <div class="compare-selectors">
          <div class="compare-slot-picker mv-fast-picker" data-mv-slot="A">
            <label>Cầu thủ đương đại thứ nhất (A)</label>
            <input type="text" class="compare-query" id="h2hMvInputA" value="${esc(`#${a.rank} ${a.name} (${a.clubName || a.countryVi} · ${fmtEur(a.valueKeur, false)})`)}" placeholder="Gõ tên cầu thủ, CLB hoặc quốc gia..." autocomplete="off" />
            <div class="compare-results" id="h2hMvListA" hidden></div>
          </div>
          <button class="btn-ghost swap-btn" id="h2hSwapMvPlayers">⇄ Đổi bên</button>
          <div class="compare-slot-picker mv-fast-picker" data-mv-slot="B">
            <label>Cầu thủ đương đại thứ hai (B)</label>
            <input type="text" class="compare-query" id="h2hMvInputB" value="${esc(`#${b.rank} ${b.name} (${b.clubName || b.countryVi} · ${fmtEur(b.valueKeur, false)})`)}" placeholder="Gõ tên cầu thủ, CLB hoặc quốc gia..." autocomplete="off" />
            <div class="compare-results" id="h2hMvListB" hidden></div>
          </div>
        </div>
        <div class="h2h-arena">
          ${pCard(a)}
          <div class="h2h-metrics">
            <h4>Đối Chiếu Định Giá &amp; Biến Động 5 Năm (2022 – 2026)</h4>
            ${renderDual5YearSvg(a, b, fmtEur)}
            ${statCompareBar('Giá trị thị trường hiện tại (Triệu €)', Number((a.valueKeur / 1000).toFixed(2)), Number((b.valueKeur / 1000).toFixed(2)), 'M €')}
            ${statCompareBar('Đỉnh cao sự nghiệp Peak (Triệu €)', Number((a.peakKeur / 1000).toFixed(2)), Number((b.peakKeur / 1000).toFixed(2)), 'M €')}
            ${statCompareBar('Giá trị năm 2022 (Triệu €)', Number(((a.history5y?.[0] || 0) / 1000).toFixed(2)), Number(((b.history5y?.[0] || 0) / 1000).toFixed(2)), 'M €')}
            ${statCompareBar('Tuổi thi đấu', a.age, b.age, ' tuổi')}
          </div>
          ${pCard(b)}
        </div>`;
    }

    function bindFastMvPickers() {
      if (!mvDbCache) return;
      const allP = mvDbCache.players;
      const fmtEur = window.__mvHelpers?.fmtEur || ((k) => `€${(k / 1000).toFixed(1)}M`);
      ['A', 'B'].forEach((slot) => {
        const inp = h2hRoot.querySelector(`#h2hMvInput${slot}`);
        const list = h2hRoot.querySelector(`#h2hMvList${slot}`);
        if (!inp || !list) return;
        const curId = slot === 'A' ? h2hState.mpA : h2hState.mpB;
        const curP = mvDbCache.playerById.get(curId);
        const curLabel = curP ? `#${curP.rank} ${curP.name} (${curP.clubName || curP.countryVi} · ${fmtEur(curP.valueKeur, false)})` : '';

        function populate(rawQ) {
          const q = norm(rawQ);
          const matches = [];
          for (let i = 0; i < allP.length && matches.length < 40; i++) {
            if (!q || allP[i].searchKey.includes(q)) matches.push(allP[i]);
          }
          list.innerHTML = matches.length
            ? matches.map((p) => `<div role="option" data-pick-mvp="${esc(p.id)}">#${p.rank} ${esc(p.name)} — ${esc(p.clubName || p.countryVi)} (${esc(fmtEur(p.valueKeur, false))})</div>`).join('')
            : '<div class="muted" style="padding:8px 12px;">Không tìm thấy cầu thủ phù hợp</div>';
          list.hidden = false;
        }

        inp.addEventListener('focus', () => { inp.value = ''; populate(''); });
        inp.addEventListener('input', () => populate(inp.value));
        inp.addEventListener('blur', () => {
          setTimeout(() => { list.hidden = true; inp.value = curLabel; }, 160);
        });
        list.addEventListener('mousedown', (e) => {
          const item = e.target.closest('[data-pick-mvp]');
          if (!item) return;
          e.preventDefault();
          if (slot === 'A') h2hState.mpA = item.dataset.pickMvp;
          else h2hState.mpB = item.dataset.pickMvp;
          renderH2H();
        });
      });
    }

    function renderH2H() {
      if ((h2hState.mode === 'clubs' || h2hState.mode === 'mv-players') && !mvDbCache) {
        if (!mvLoading && typeof window.__ensureMarketValuesDb === 'function') {
          mvLoading = true;
          window.__ensureMarketValuesDb().then((loaded) => {
            mvDbCache = loaded;
            mvLoading = false;
            renderH2H();
          }).catch(() => { mvLoading = false; });
        }
      }
      if (kitComparePanel) kitComparePanel.classList.toggle('hidden', h2hState.mode !== 'kits');
      if (h2hState.mode === 'nations') {
        const pairKey = [h2hState.nA, h2hState.nB].sort().join('|');
        const hasPair = window.NATION_H2H && (!window.NATION_H2H._partial || Object.prototype.hasOwnProperty.call(window.NATION_H2H.pairs || {}, pairKey));
        if (h2hState.nA !== h2hState.nB && !hasPair) {
          if (window.FHDatabase?.isHttp) {
            h2hRoot.innerHTML = window.fhLoadingHtml
              ? window.fhLoadingHtml('Đang tổng hợp lịch sử đối đầu...')
              : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang tổng hợp lịch sử đối đầu...</div></div>';
            window.FHDatabase.ensureH2HPair(h2hState.nA, h2hState.nB).then(() => {
              if (h2hRoot.isConnected) renderH2H();
            });
            return;
          }
          window.loadPanel(h2hRoot, 'versus', renderH2H);
          return;
        }
      }
      h2hRoot.innerHTML = `
        <div class="h2h-top-bar">
          <div class="gm-mode-tabs" id="h2hModeTabs">
            <button class="seg-btn ${h2hState.mode === 'kits' ? 'active' : ''}" data-hmode="kits">Áo đấu vs Áo đấu (${(window.__FH_ALL_KITS || []).length.toLocaleString('vi-VN')})</button>
            <button class="seg-btn ${h2hState.mode === 'clubs' ? 'active' : ''}" data-hmode="clubs">CLB vs CLB (${mvDbCache ? mvDbCache.clubs.length.toLocaleString('vi-VN') : '1.140'})</button>
            <button class="seg-btn ${h2hState.mode === 'mv-players' ? 'active' : ''}" data-hmode="mv-players">Cầu thủ Đương đại (${mvDbCache ? mvDbCache.players.length.toLocaleString('vi-VN') : '33.960'})</button>
            <button class="seg-btn ${h2hState.mode === 'players' ? 'active' : ''}" data-hmode="players">Huyền thoại vs Huyền thoại (${players.length})</button>
            <button class="seg-btn ${h2hState.mode === 'nations' ? 'active' : ''}" data-hmode="nations">ĐTQG vs ĐTQG (211)</button>
          </div>
          <button type="button" class="btn-ghost btn-sm h2h-share-btn" id="h2hCopyLinkBtn">Sao chép link so sánh</button>
        </div>
        <div>
          ${h2hState.mode === 'players'
            ? renderPlayersH2H()
            : h2hState.mode === 'nations'
              ? renderNationsH2H()
              : h2hState.mode === 'clubs'
                ? renderClubsH2H()
                : h2hState.mode === 'mv-players'
                  ? renderMvPlayersH2H()
                  : ''}
        </div>
      `;
      syncH2HToUrl();
      requestAnimationFrame(() => {
        const cards = h2hRoot.querySelectorAll('.h2h-arena > .h2h-player-card');
        if (cards.length < 2) return;
        const [cardA, cardB] = cards;
        ['h3', '.h2h-p-sub', ':scope > small.muted', '.h2h-n-titles'].forEach((sel) => {
          const a = cardA.querySelector(sel);
          const b = cardB.querySelector(sel);
          if (!a || !b) return;
          a.style.minHeight = '';
          b.style.minHeight = '';
          const h = Math.max(a.getBoundingClientRect().height, b.getBoundingClientRect().height);
          if (h > 0) {
            a.style.minHeight = Math.ceil(h) + 'px';
            b.style.minHeight = Math.ceil(h) + 'px';
          }
        });
      });

      h2hRoot.querySelector('#h2hCopyLinkBtn')?.addEventListener('click', (e) => {
        const u = new URL(location.href);
        u.searchParams.set('view', 'compare');
        ['h2h', 'h2h-nt', 'h2h-kit', 'h2h-cl', 'h2h-mv'].forEach((k) => u.searchParams.delete(k));
        if (h2hState.mode === 'kits') {
          const kp = window.__getH2HKitsPair?.() || {};
          if (kp.a && kp.b) u.searchParams.set('h2h-kit', `${kp.a}-vs-${kp.b}`);
        } else if (h2hState.mode === 'players') u.searchParams.set('h2h', `${h2hState.pA}-vs-${h2hState.pB}`);
        else if (h2hState.mode === 'nations') u.searchParams.set('h2h-nt', `${h2hState.nA}-vs-${h2hState.nB}`);
        else if (h2hState.mode === 'clubs') u.searchParams.set('h2h-cl', `${h2hState.cA}-vs-${h2hState.cB}`);
        else if (h2hState.mode === 'mv-players') u.searchParams.set('h2h-mv', `${h2hState.mpA}-vs-${h2hState.mpB}`);
        const shareUrl = u.toString();
        history.replaceState(null, '', u.pathname + '?' + u.searchParams.toString());
        navigator.clipboard?.writeText(shareUrl).catch(() => {});
        const btn = e.currentTarget;
        const old = btn.textContent;
        btn.textContent = 'Đã chép link!';
        setTimeout(() => { btn.textContent = old; }, 2200);
      });

      h2hRoot.querySelector('#h2hModeTabs')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-hmode]');
        if (!b) return;
        h2hState.mode = b.dataset.hmode;
        renderH2H();
      });

      // Clubs H2H events
      h2hRoot.querySelector('#h2hClubA')?.addEventListener('change', (e) => { h2hState.cA = e.target.value; renderH2H(); });
      h2hRoot.querySelector('#h2hClubB')?.addEventListener('change', (e) => { h2hState.cB = e.target.value; renderH2H(); });
      h2hRoot.querySelector('#h2hSwapClubs')?.addEventListener('click', () => { [h2hState.cA, h2hState.cB] = [h2hState.cB, h2hState.cA]; renderH2H(); });
      h2hRoot.querySelector('#btnRandomClubsH2H')?.addEventListener('click', () => {
        if (!mvDbCache || mvDbCache.clubs.length < 2) return;
        const pool = mvDbCache.clubs.slice(0, Math.min(250, mvDbCache.clubs.length));
        let i1 = Math.floor(Math.random() * pool.length);
        let i2 = Math.floor(Math.random() * pool.length);
        while (i2 === i1) i2 = Math.floor(Math.random() * pool.length);
        h2hState.cA = pool[i1].id;
        h2hState.cB = pool[i2].id;
        renderH2H();
      });
      h2hRoot.querySelectorAll('[data-h2h-cpreset]').forEach((b) => b.addEventListener('click', () => {
        const [c1, c2] = b.dataset.h2hCpreset.split('|');
        h2hState.cA = c1; h2hState.cB = c2; renderH2H();
      }));
      h2hRoot.querySelectorAll('[data-h2h-mv-club]').forEach((b) => b.addEventListener('click', () => {
        window.__kitRouter?.go('market-value', { tab: 'clubs', kind: 'club', id: b.dataset.h2hMvClub });
      }));

      // Active Players H2H events
      bindFastMvPickers();
      h2hRoot.querySelector('#h2hSwapMvPlayers')?.addEventListener('click', () => { [h2hState.mpA, h2hState.mpB] = [h2hState.mpB, h2hState.mpA]; renderH2H(); });
      h2hRoot.querySelector('#btnRandomMvPlayersH2H')?.addEventListener('click', () => {
        if (!mvDbCache || mvDbCache.players.length < 2) return;
        const pool = mvDbCache.players.slice(0, Math.min(350, mvDbCache.players.length));
        let i1 = Math.floor(Math.random() * pool.length);
        let i2 = Math.floor(Math.random() * pool.length);
        while (i2 === i1) i2 = Math.floor(Math.random() * pool.length);
        h2hState.mpA = pool[i1].id;
        h2hState.mpB = pool[i2].id;
        renderH2H();
      });
      h2hRoot.querySelectorAll('[data-h2h-mvpreset]').forEach((b) => b.addEventListener('click', () => {
        const [p1, p2] = b.dataset.h2hMvpreset.split('|');
        h2hState.mpA = p1; h2hState.mpB = p2; renderH2H();
      }));
      h2hRoot.querySelectorAll('[data-h2h-mv-player]').forEach((b) => b.addEventListener('click', () => {
        if (typeof window.__openMarketValuePlayerOverlay === 'function') {
          window.__openMarketValuePlayerOverlay(b.dataset.h2hMvPlayer);
        } else {
          window.__kitRouter?.go('market-value', { tab: 'players', kind: 'player', id: b.dataset.h2hMvPlayer });
        }
      }));
      h2hRoot.querySelector('#h2hPlayerA')?.addEventListener('change', (e) => { h2hState.pA = e.target.value; renderH2H(); });
      h2hRoot.querySelector('#h2hPlayerB')?.addEventListener('change', (e) => { h2hState.pB = e.target.value; renderH2H(); });
      h2hRoot.querySelector('#h2hSwapPlayers')?.addEventListener('click', () => { [h2hState.pA, h2hState.pB] = [h2hState.pB, h2hState.pA]; renderH2H(); });
      h2hRoot.querySelector('#btnRandomPlayersH2H')?.addEventListener('click', () => {
        if (players.length < 2) return;
        let p1 = players[Math.floor(Math.random() * players.length)];
        const samePosPool = players.filter((p) => p.pos === p1.pos && p.id !== p1.id);
        let p2 = (samePosPool.length >= 2 && Math.random() < 0.82)
          ? samePosPool[Math.floor(Math.random() * samePosPool.length)]
          : players[Math.floor(Math.random() * players.length)];
        let guard = 0;
        while ((p2.id === p1.id || (p1.id === h2hState.pA && p2.id === h2hState.pB)) && guard++ < 25) {
          p2 = players[Math.floor(Math.random() * players.length)];
        }
        h2hState.pA = p1.id;
        h2hState.pB = p2.id;
        renderH2H();
      });
      h2hRoot.querySelectorAll('[data-h2h-ppreset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [id1, id2] = String(btn.dataset.h2hPpreset || '').split('|');
          if (playerById.has(id1) && playerById.has(id2)) {
            h2hState.pA = id1;
            h2hState.pB = id2;
            renderH2H();
          }
        });
      });

      h2hRoot.querySelector('#h2hNationA')?.addEventListener('change', (e) => { h2hState.nA = e.target.value; renderH2H(); });
      h2hRoot.querySelector('#h2hNationB')?.addEventListener('change', (e) => { h2hState.nB = e.target.value; renderH2H(); });
      h2hRoot.querySelector('#h2hSwapNations')?.addEventListener('click', () => { [h2hState.nA, h2hState.nB] = [h2hState.nB, h2hState.nA]; renderH2H(); });
      h2hRoot.querySelector('#btnRandomNationsH2H')?.addEventListener('click', () => {
        if (fifaMen.length < 2) return;
        const pairKeys = Object.entries(window.NATION_H2H?.pairs || {})
          .filter(([, arr]) => Array.isArray(arr) && arr.length >= 3)
          .map(([k]) => k.split('|'))
          .filter(([c1, c2]) => fifaByCode.has(c1) && fifaByCode.has(c2));

        if (pairKeys.length >= 10 && Math.random() < 0.72) {
          let pick = pairKeys[Math.floor(Math.random() * pairKeys.length)];
          let guard = 0;
          while (((pick[0] === h2hState.nA && pick[1] === h2hState.nB) || (pick[1] === h2hState.nA && pick[0] === h2hState.nB)) && guard++ < 20) {
            pick = pairKeys[Math.floor(Math.random() * pairKeys.length)];
          }
          const flip = Math.random() < 0.5;
          h2hState.nA = flip ? pick[1] : pick[0];
          h2hState.nB = flip ? pick[0] : pick[1];
        } else {
          let i1 = Math.floor(Math.random() * fifaMen.length);
          let i2 = Math.floor(Math.random() * fifaMen.length);
          let guard = 0;
          while ((i2 === i1 || (fifaMen[i1].code === h2hState.nA && fifaMen[i2].code === h2hState.nB)) && guard++ < 25) {
            i1 = Math.floor(Math.random() * fifaMen.length);
            i2 = Math.floor(Math.random() * fifaMen.length);
          }
          h2hState.nA = fifaMen[i1].code;
          h2hState.nB = fifaMen[i2].code;
        }
        renderH2H();
      });
      h2hRoot.querySelectorAll('[data-h2h-npreset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [c1, c2] = String(btn.dataset.h2hNpreset || '').split('|');
          if (fifaByCode.has(c1) && fifaByCode.has(c2)) {
            h2hState.nA = c1;
            h2hState.nB = c2;
            renderH2H();
          }
        });
      });
      h2hRoot.querySelectorAll('.compare-slot-picker select').forEach(window.setupCompareSearch);
      h2hRoot.querySelectorAll('[data-open-kit]').forEach((el) => el.addEventListener('click', () => {
        if (window.__openKitModalById) window.__openKitModalById(el.dataset.openKit);
      }));
    }

    window.__setH2HMode = (mode) => {
      if (mode && ['kits', 'clubs', 'mv-players', 'players', 'nations'].includes(mode)) {
        h2hState.mode = mode;
        renderH2H();
      }
    };
    renderH2H();
  }

  // ==========================================================================
  // 3. THANH TRƯỢT TIẾN HÓA ÁO ĐẤU (KIT EVOLUTION SLIDER MODAL)
  // ==========================================================================
  const evoModal = document.createElement('div');
  evoModal.className = 'modal-backdrop hidden';
  evoModal.id = 'kitEvolutionModal';
  evoModal.innerHTML = `
    <div class="modal-panel evo-modal">
      <div id="kitEvoBody"></div>
    </div>`;
  document.body.appendChild(evoModal);
  const evoBody = evoModal.querySelector('#kitEvoBody');
  let evoTimer = null;

  function stopEvoAuto() {
    if (evoTimer) { clearInterval(evoTimer); evoTimer = null; }
  }
  function closeEvoModal() {
    stopEvoAuto();
    evoModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  evoModal.addEventListener('click', (e) => {
    if (e.target === evoModal) closeEvoModal();
  });

  window.openKitEvolutionModal = function (countryIdOrCode) {
    const countries = getCountriesSafe();
    const country = countries.find((c) => c.id === countryIdOrCode || c.federationCode === countryIdOrCode)
      || countries.find((c) => norm(c.name) === norm(countryIdOrCode));
    if (!country || !country.kits || !country.kits.length) return;

    const kLbl = (x) => x.season || x.year;
    // Sắp xếp áo theo thứ tự tiến hóa CŨ -> MỚI
    const kits = [...country.kits].sort((a, b) => (a.year - b.year) || String(a.type).localeCompare(String(b.type)));
    let curIdx = 0;

    function drawEvo() {
      const k = kits[curIdx];
      const ph = kitPhoto(k);
      evoBody.innerHTML = `
        <div class="evo-head">
          <div class="evo-head-left">
            <img loading="lazy" class="evo-crest" src="${esc(country.federationCrest)}" alt="" />
            <div>
              <span class="eyebrow">THANH TRƯỢT TIẾN HÓA ÁO ĐẤU (${esc(kLbl(kits[0]))} → ${esc(kLbl(kits[kits.length - 1]))})</span>
              <h2>${esc(country.flag)} Tiến Hóa Áo Đấu ${country.isClub ? 'CLB' : 'ĐTQG'} ${esc(country.name)}</h2>
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="btn-gold btn-sm" id="evoPlayBtn">${evoTimer ? 'Tạm dừng' : '▶ Tự chạy tiến hóa'}</button>
          </div>
        </div>

        <div class="evo-stage">
          <div class="evo-photo-col">
            <div class="evo-year-watermark">${esc(kLbl(k))}</div>
            ${ph ? `<img loading="lazy" class="evo-kit-img" src="${esc(ph)}" alt="${esc(k.title)}" />` : '<div class="muted">Chưa có ảnh</div>'}
          </div>
          <div class="evo-info-col">
            <div class="evo-badges">
              <span class="modal-tag">📅 ${k.season ? 'Mùa ' + esc(k.season) : 'Năm ' + k.year}</span>
              <span class="modal-tag">🏷 Hãng: <strong>${esc(k.brandName)}</strong></span>
              <span class="modal-tag">🏆 ${esc(k.tournament)}</span>
              <span class="modal-tag">👕 ${esc(k.type)}</span>
            </div>
            <h3>${esc(k.title)}</h3>
            <p class="evo-story">${esc(k.story)}</p>
            <div class="evo-swatches">
              <span class="swatch"><i class="swatch-dot" style="background:${esc(k.primary)}"></i>Chính ${esc(k.primary)}</span>
              <span class="swatch"><i class="swatch-dot" style="background:${esc(k.secondary)}"></i>Phối ${esc(k.secondary)}</span>
            </div>
            <div style="margin-top:14px;">
              <button class="btn-ghost btn-sm" id="evoOpenFullBtn">Mở chi tiết &amp; Zoom áo này</button>
            </div>
          </div>
        </div>

        <div class="evo-slider-box">
          <div class="evo-slider-top">
            <strong>${esc(kLbl(kits[0]))}</strong>
            <span>Mốc <b class="gold-text">${curIdx + 1} / ${kits.length}</b> · ${esc(kLbl(k))} (${esc(k.brandName)})</span>
            <strong>${esc(kLbl(kits[kits.length - 1]))}</strong>
          </div>
          <input type="range" id="evoRange" class="evo-range" min="0" max="${kits.length - 1}" value="${curIdx}" />
          <div class="evo-ticks">
            ${kits.map((tk, i) => `
              <button type="button" class="evo-tick ${i === curIdx ? 'active' : ''}" data-evo-idx="${i}">
                <strong>${esc(kLbl(tk))}</strong>
                <small>${esc(tk.brandName)}</small>
              </button>`).join('')}
          </div>
        </div>
      `;

      evoBody.querySelector('#evoRange')?.addEventListener('input', (e) => {
        stopEvoAuto();
        curIdx = Number(e.target.value);
        drawEvo();
      });
      evoBody.querySelectorAll('[data-evo-idx]').forEach((b) => b.addEventListener('click', () => {
        stopEvoAuto();
        curIdx = Number(b.dataset.evoIdx);
        drawEvo();
      }));
      evoBody.querySelector('#evoPlayBtn')?.addEventListener('click', () => {
        if (evoTimer) { stopEvoAuto(); drawEvo(); }
        else {
          evoTimer = setInterval(() => {
            curIdx = (curIdx + 1) % kits.length;
            drawEvo();
          }, 1800);
          drawEvo();
        }
      });
      evoBody.querySelector('#evoOpenFullBtn')?.addEventListener('click', () => {
        closeEvoModal();
        if (window.__openKitModalById) window.__openKitModalById(k.id);
      });
    }

    stopEvoAuto();
    drawEvo();
    evoModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  // ==========================================================================
  // 4. NGÀY NÀY NĂM XƯA (ON THIS DAY — CHỈ HIỆN SỰ KIỆN ĐÚNG NGÀY DD/MM CÁC NĂM XƯA)
  // ==========================================================================
  const otdBox = document.getElementById('onThisDayBox');
  if (otdBox) {
    const now = new Date();
    const dd = now.getDate();
    const mm = now.getMonth() + 1;
    const ddStr = String(dd).padStart(2, '0');
    const mmStr = String(mm).padStart(2, '0');
    const keyMD = `${mmStr}-${ddStr}`;

    // Modal xem chi tiết sự kiện "Ngày Này Năm Xưa" ngay tại Trang Chủ (đóng ra vẫn ở nguyên Trang Chủ!)
    function openOtdEventModal(ev) {
      let modal = document.getElementById('otdEventModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.className = 'modal-backdrop hidden';
        modal.id = 'otdEventModal';
        modal.innerHTML = `<div class="modal-panel hr-detail-modal"><div id="otdEvBody"></div></div>`;
        document.body.appendChild(modal);
        const closeEv = () => { modal.classList.add('hidden'); document.body.style.overflow = ''; };
        modal.addEventListener('click', (e) => { if (e.target === modal) closeEv(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeEv(); });
      }
      const body = modal.querySelector('#otdEvBody');
      body.innerHTML = `
        <div class="hr-dm-grid">
          <div class="hr-dm-media std" style="min-height:240px;">
            <img loading="lazy" src="${esc(ev.img)}" alt="${esc(ev.title)}" style="object-fit:contain;background:rgba(15,23,42,0.85);padding:10px;" />
          </div>
          <div>
            <span class="eyebrow">${esc(ev.badge)}</span>
            <h2 style="font-family:var(--font-display);font-size:1.55rem;margin:6px 0 10px;">${esc(ev.title)}</h2>
            <p class="hr-dm-story">${esc(ev.detail || ev.desc)}</p>
            ${ev.facts && ev.facts.length ? `
              <div class="hr-dm-specs">
                ${ev.facts.map((f) => `<div class="hr-dm-spec-box"><small>${esc(f[0])}</small><strong>${esc(f[1])}</strong></div>`).join('')}
              </div>` : ''}
            ${ev.jumpLabel ? `<div style="margin-top:14px;"><button type="button" class="btn-gold btn-sm" id="otdEvJumpBtn">${esc(ev.jumpLabel)}</button></div>` : ''}
          </div>
        </div>`;
      const jBtn = body.querySelector('#otdEvJumpBtn');
      if (jBtn && ev.onJump) {
        jBtn.addEventListener('click', () => {
          modal.classList.add('hidden');
          document.body.style.overflow = '';
          ev.onJump();
        });
      }
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    // Kho sự kiện bóng đá có thật theo ĐÚNG NGÀY (MM-DD) — mở modal trực tiếp ngay tại Trang Chủ
    const EXACT_DATE_EVENTS = {
      '12-14': [
        {
          badge: '🏟 KHÁNH THÀNH THÁNH ĐỊA (14/12/1947)',
          title: 'Estadio Santiago Bernabéu chính thức khánh thành tại Madrid',
          desc: 'Ngày 14/12/1947, Real Madrid khánh thành SVĐ mới (khi đó tên Nuevo Estadio Chamartín) bằng trận thắng 3–1 trước Os Belenenses — khởi đầu biểu tượng vĩ đại bậc nhất lịch sử bóng đá châu Âu.',
          img: 'assets/heritage/std-bernabeu.webp',
          actionLabel: 'Xem chi tiết SVĐ Bernabéu ›',
          onClick: () => {
            window.__openStadiumDetailById?.('std-bernabeu', { standalone: true });
          }
        },
        {
          badge: '🏆 BÁN KẾT WORLD CUP (14/12/2022)',
          title: 'Pháp 2–0 Ma-rốc — Bán kết FIFA World Cup 2022 tại Qatar',
          desc: 'Ngày 14/12/2022 tại sân Al Bayt, Theo Hernández (5\') và Randal Kolo Muani (79\') đưa Les Bleus vào trận Chung kết World Cup lần thứ 2 liên tiếp, khép lại hành trình cổ tích của Sư tử Atlas.',
          detail: 'Ngày 14/12/2022 tại sân vận động Al Bayt (Qatar), ĐKVĐ Pháp đánh bại hiện tượng Ma-rốc — đội bóng châu Phi đầu tiên trong lịch sử lọt tới Bán kết World Cup — với tỉ số 2–0. Theo Hernández tung cú vô-lê mở tỷ số ngay phút thứ 5 trước khi Randal Kolo Muani ấn định chiến thắng ở phút 79 chỉ 44 giây sau khi vào sân từ ghế dự bị.',
          facts: [['Giải đấu', 'Bán kết FIFA World Cup 2022'], ['Tỉ số', 'Pháp 2–0 Ma-rốc'], ['Ghi bàn', 'T. Hernández (5\'), Kolo Muani (79\')'], ['Địa điểm', 'Al Bayt Stadium, Al Khor (Qatar)']],
          img: 'assets/kits/national/world/FRA-home.webp',
          actionLabel: 'Xem chi tiết trận Bán kết WC 2022 ›',
          jumpLabel: '🗺 Mở toàn bộ Bracket World Cup 2022 →',
          onJump: () => {
            document.querySelector('.nav-btn[data-view="wc-archive"]')?.click();
            setTimeout(() => document.querySelector('[data-wc-key="2022"]')?.click(), 80);
          },
          onClick: function () { openOtdEventModal(this); }
        },
        {
          badge: '🥇 QUẢ BÓNG VÀNG (14/12/2004)',
          title: 'Andriy Shevchenko đăng quang Quả Bóng Vàng 2004',
          desc: 'Ngày 14/12/2004, tiền đạo người Ukraine của AC Milan vượt qua Deco và Ronaldinho để giành Quả Bóng Vàng danh giá với 175 điểm bầu chọn.',
          img: 'assets/people/legends/shevchenko.webp?v=11',
          actionLabel: 'Xem hồ sơ chi tiết',
          onClick: () => {
            if (window.__openStatsPlayerById) {
              window.__openStatsPlayerById('shevchenko', {
                badge: '🥇 QUẢ BÓNG VÀNG 2004 · 14/12/2004',
                metric: '🏆 175 điểm bầu chọn · AC Milan (vượt Deco & Ronaldinho)',
                note: 'Ngày 14/12/2004, Andriy Shevchenko trở thành cầu thủ Ukraine thứ 3 trong lịch sử giành Quả Bóng Vàng sau Oleg Blokhin (1975) và Igor Belanov (1986).'
              });
            }
          }
        }
      ],
      '12-13': [
        {
          badge: '🏆 WORLD CUP 2022 (13/12/2022)',
          title: 'Argentina 3–0 Croatia — Bán kết World Cup 2022',
          desc: 'Lionel Messi và cú đúp của Julián Álvarez đưa Albiceleste vào chung kết tại Lusail.',
          facts: [['Giải đấu', 'Bán kết FIFA World Cup 2022'], ['Tỉ số', 'Argentina 3–0 Croatia'], ['Ghi bàn', 'Messi (34\' pen), J. Álvarez (39\', 69\')'], ['Địa điểm', 'Lusail Iconic Stadium']],
          img: 'assets/people/legends/messi.webp?v=11',
          actionLabel: 'Xem chi tiết trận đấu ›',
          jumpLabel: '🗺 Mở Bracket WC 2022 →',
          onJump: () => { document.querySelector('.nav-btn[data-view="wc-archive"]')?.click(); setTimeout(() => document.querySelector('[data-wc-key="2022"]')?.click(), 80); },
          onClick: function () { openOtdEventModal(this); }
        }
      ],
      '12-15': [
        {
          badge: '🏆 AFF CUP 2018 (15/12/2018)',
          title: 'Việt Nam 1–0 Malaysia — Vô địch AFF Cup 2018 tại Mỹ Đình',
          desc: 'Cú vô-lê phút thứ 6 của Nguyễn Anh Đức giúp tuyển Việt Nam đăng quang Đông Nam Á sau tròn 10 năm chờ đợi.',
          facts: [['Giải đấu', 'Chung kết lượt về AFF Cup 2018'], ['Tỉ số', 'Việt Nam 1–0 Malaysia (chung cuộc 3–2)'], ['Ghi bàn', 'Nguyễn Anh Đức (6\' · Kiến tạo: Quang Hải)'], ['Địa điểm', 'SVĐ Quốc gia Mỹ Đình']],
          img: 'assets/heritage/std-mydinh.webp',
          actionLabel: 'Xem chi tiết cột mốc ›',
          jumpLabel: '👑 Mở Lịch Sử Vô Địch →',
          onJump: () => document.querySelector('.nav-btn[data-view="champions"]')?.click(),
          onClick: function () { openOtdEventModal(this); }
        }
      ],
      '12-18': [
        {
          badge: '🏆 CHUNG KẾT WORLD CUP (18/12/2022)',
          title: 'Argentina vô địch World Cup 2022 sau trận chung kết vĩ đại nhất lịch sử',
          desc: 'Hòa 3–3 kịch tính trước Pháp sau 120 phút, Argentina thắng 4–2 luân lưu tại Lusail đưa Lionel Messi lên đỉnh thế giới.',
          facts: [['Giải đấu', 'Chung kết FIFA World Cup 2022'], ['Tỉ số', 'Argentina 3–3 Pháp (4–2 pen)'], ['Ngôi sao', 'Messi (2 bàn) & Mbappé (hat-trick)'], ['Địa điểm', 'Lusail Iconic Stadium']],
          img: 'assets/people/legends/messi.webp?v=11',
          actionLabel: 'Xem chi tiết chung kết ›',
          jumpLabel: '👑 Mở Lịch Sử Vô Địch →',
          onJump: () => document.querySelector('.nav-btn[data-view="champions"]')?.click(),
          onClick: function () { openOtdEventModal(this); }
        }
      ],
      '12-28': [
        {
          badge: '🏆 AFF CUP 2008 (28/12/2008)',
          title: 'Cú đánh đầu ngược phút 90+4 của Lê Công Vinh tại Mỹ Đình',
          desc: 'Việt Nam đánh bại Thái Lan chung cuộc 3–2, lần đầu tiên trong lịch sử lên ngôi vô địch Đông Nam Á.',
          facts: [['Giải đấu', 'Chung kết lượt về AFF Cup 2008'], ['Tỉ số', 'Việt Nam 1–1 Thái Lan (chung cuộc 3–2)'], ['Ghi bàn', 'Lê Công Vinh (90+4\')'], ['Địa điểm', 'SVĐ Quốc gia Mỹ Đình']],
          img: 'assets/heritage/std-mydinh.webp',
          actionLabel: 'Xem chi tiết cột mốc ›',
          jumpLabel: '👑 Mở Lịch Sử Vô Địch →',
          onJump: () => document.querySelector('.nav-btn[data-view="champions"]')?.click(),
          onClick: function () { openOtdEventModal(this); }
        }
      ]
    };

    const events = [];

    // 1) Sinh nhật ĐÚNG NGÀY DD/MM của các Huyền thoại (121 Legends) — mở hồ sơ ngay tại Trang Chủ
    const exactBdays = players.filter((p) => {
      const m = String(p.born || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
      return m && Number(m[1]) === dd && Number(m[2]) === mm;
    });
    for (const bp of exactBdays.slice(0, 2)) {
      events.push({
        badge: `🎂 SINH NHẬT HUYỀN THOẠI (${ddStr}/${mmStr})`,
        title: `${bp.name} (${bp.born})`,
        desc: `${bp.nickname || bp.posVi} · ĐTQG ${bp.countryVi} · Số áo #${bp.shirtNumber}.`,
        img: `assets/people/legends/${bp.id}.webp?v=11`,
        actionLabel: 'Xem hồ sơ chi tiết',
        onClick: () => {
          if (window.__openStatsPlayerById) {
            window.__openStatsPlayerById(bp.id, {
              badge: `🎂 SINH NHẬT HUYỀN THOẠI (${bp.born})`,
              metric: `${bp.countryVi} · Số áo #${bp.shirtNumber}${bp.ballonDor ? ` · 🏆 ${bp.ballonDor} QBV` : ''}`,
              note: bp.nickname || bp.posVi || ''
            });
          }
        }
      });
    }

    // 2) Siêu phẩm Puskás ghi bàn ĐÚNG NGÀY DD/MM — mở ngay tại Trang Chủ
    for (const pk of (window.PUSKAS_HISTORY || [])) {
      const m = String(pk.date || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
      if (m && Number(m[1]) === dd && Number(m[2]) === mm) {
        events.push({
          badge: `⚽ SIÊU PHẨM PUSKÁS (${pk.date})`,
          title: `${pk.playerName} — ${pk.goalType}`,
          desc: `${pk.match} (${pk.date}) · ${pk.competition}`,
          img: `assets/people/legends/${pk.playerId}.webp?v=11`,
          actionLabel: 'Xem hồ sơ chi tiết',
          onClick: () => {
            if (window.__openStatsPlayerById) {
              window.__openStatsPlayerById(pk.playerId, {
                badge: `⚽ FIFA PUSKÁS AWARD ${pk.year} · ${pk.date}`,
                metric: `${pk.match} · ${pk.competition}`,
                note: pk.goalType || ''
              });
            }
          }
        });
      }
    }

    // 3) Các sự kiện lịch sử ĐÚNG NGÀY MM-DD
    for (const ev of (EXACT_DATE_EVENTS[keyMD] || [])) {
      if (events.length < 4) events.push(ev);
    }

    if (events.length) {
      otdBox.innerHTML = `
        <div class="otd-strip">
          <div class="otd-head">
            <div>
              <span class="eyebrow">📆 NGÀY NÀY NĂM XƯA • ĐÚNG NGÀY ${ddStr} THÁNG ${mmStr}</span>
              <h3>Ký Ức Túc Cầu &amp; Dấu Ấn Lịch Sử Ngày ${ddStr}/${mmStr}</h3>
            </div>
          </div>
          <div class="otd-grid">
            ${events.map((ev, i) => `
              <article class="otd-card" data-otd-idx="${i}">
                <img class="otd-thumb" src="${esc(ev.img)}" alt="" loading="lazy" onerror="this.style.display='none'" />
                <div class="otd-body">
                  <span class="otd-badge">${esc(ev.badge)}</span>
                  <h4>${esc(ev.title)}</h4>
                  <p>${esc(ev.desc)}</p>
                  <span class="otd-cta">${esc(ev.actionLabel)}</span>
                </div>
              </article>`).join('')}
          </div>
        </div>`;

      otdBox.querySelectorAll('[data-otd-idx]').forEach((card) => {
        card.addEventListener('click', () => {
          const ev = events[Number(card.dataset.otdIdx)];
          if (ev && ev.onClick) ev.onClick();
        });
      });
    } else {
      otdBox.innerHTML = '';
    }
  }

  // ==========================================================================
  // 5. LIÊN KẾT CHÉO DỮ LIỆU + ĐÁNH GIÁ SAO / TIER / TỦ ÁO TRONG MODAL ÁO ĐẤU
  // ==========================================================================
  window.renderKitModalExtras = function (containerEl, kit, country) {
    if (!containerEl || !kit || !country) return;
    const yr = Number(kit.year) || 0;
    const code = String(country.federationCode || '').toUpperCase();

    // A) Tiện ích Cộng đồng: Chấm sao 1-5, Tier S/A/B/C, Đã sở hữu / Muốn mua
    const C = window.KitCommunity;
    const rSum = C ? C.getRatingSummary(kit.id) : null;
    const owned = C ? C.isOwned(kit.id) : false;
    const wish = C ? C.isWishlisted(kit.id) : false;

    const communityHtml = C ? `
      <div class="kit-comm-box">
        <div class="kit-comm-row">
          <div class="kit-rate-group">
            <span class="kit-comm-lbl">⭐ Đánh giá cộng đồng: <strong>${rSum.cnt ? `${rSum.avg.toFixed(1)}/5` : 'Chưa có'}</strong> <small>(${rSum.cnt} lượt)</small></span>
            <div class="kit-stars-pick">
              ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="kit-star-btn ${rSum.myStars >= n ? 'on' : ''}" data-rate-star="${n}" title="Chấm ${n} sao">★</button>`).join('')}
            </div>
          </div>
          <div class="kit-tier-group">
            <span class="kit-comm-lbl">Tier:</span>
            ${['S', 'A', 'B', 'C'].map((t) => `<button type="button" class="cm-tier-btn sm t-${t} ${rSum.myTier === t ? 'active' : ''}" data-rate-tier="${t}">${t}</button>`).join('')}
          </div>
        </div>
        <div class="kit-closet-row">
          <button type="button" class="btn-ghost btn-sm ${owned ? 'is-owned' : ''}" id="kitOwnedBtn">${owned ? 'Đã có trong Tủ Áo' : 'Đánh dấu Đã sở hữu'}</button>
          <button type="button" class="btn-ghost btn-sm ${wish ? 'is-wish' : ''}" id="kitWishBtn">${wish ? 'Trong Wishlist' : 'Muốn mua'}</button>
          <button type="button" class="btn-ghost btn-sm" id="kitOpenEvoBtn">Thanh trượt Tiến hóa (${country.kits.length} mẫu)</button>
          <button type="button" class="btn-ghost btn-sm" id="kitCommunityBtn">Cộng đồng &amp; Tủ áo ↗</button>
        </div>
      </div>` : '';

    // B) Liên kết chéo: Các Icon đã mặc áo tuyển này trong giai đoạn năm đó
    const matchingIcons = players.filter((p) => {
      if (String(p.countryCode || '').toUpperCase() !== code) return false;
      const period = String(p.nationalTeam?.period || '');
      const pm = period.match(/(\d{4})\s*[–-]\s*(\d{4}|nay)/i);
      if (pm) {
        const s = parseInt(pm[1], 10);
        const e = pm[2].toLowerCase() === 'nay' ? 2026 : parseInt(pm[2], 10);
        return yr >= s - 1 && yr <= e + 1;
      }
      return true;
    }).slice(0, 6);

    // Nếu không trùng năm khít, lấy các huyền thoại nổi bật nhất của ĐTQG đó
    const iconsToShow = matchingIcons.length
      ? matchingIcons
      : players.filter((p) => String(p.countryCode || '').toUpperCase() === code).slice(0, 4);

    // C) Chủ nhân Quả Bóng Vàng cùng năm với chiếc áo đấu!
    const bdYear = (window.BALLONDOR_HISTORY || []).find((b) => Number(b.year) === yr);

    // D) Giải đấu lớn trong năm đó (World Cup / EURO / Copa / Asian / AFCON...)
    const tourHits = [];
    for (const t of (window.CHAMPIONS_DATA || [])) {
      if (t.isClub) continue;
      const ed = (t.editions || []).find((e) => Number(e.year) === yr);
      if (ed) tourHits.push({ tour: t.short || t.name, winner: ed.winner, final: ed.final, isThisCountry: ed.code === code });
    }

    const crossHtml = (iconsToShow.length || bdYear || tourHits.length) ? `
      <div class="kit-cross-box">
        <h4>Khám Phá Chéo Dữ Liệu Lịch Sử (${esc(country.name)} • ${yr})</h4>
        ${iconsToShow.length ? `
          <div class="kit-cross-sec">
            <span class="kit-cross-lbl">⭐ ${matchingIcons.length ? `Huyền thoại gắn liền với chiếc áo ${yr}:` : `Huyền thoại tiêu biểu của ĐTQG ${esc(country.name)}:`}</span>
            <div class="kit-cross-icons">
              ${iconsToShow.map((p) => `
                <button type="button" class="kit-icon-chip" data-jump-legend="${esc(p.id)}">
                  <img loading="lazy" src="assets/people/legends/${esc(p.id)}.webp?v=11" alt="" />
                  <span><strong>${esc(p.name)}</strong> <small>#${esc(p.shirtNumber)}</small></span>
                </button>`).join('')}
            </div>
          </div>` : ''}
        <div class="kit-cross-meta-row">
          ${bdYear ? `
            <button type="button" class="kit-bd-chip" data-jump-bd="${bdYear.year}">
              <img loading="lazy" src="assets/people/legends/${esc(bdYear.id)}.webp?v=11" alt="" />
              <div>
                <small>🥇 Quả Bóng Vàng ${bdYear.year}</small>
                <strong>${esc(bdYear.name)} (${esc(bdYear.club)})</strong>
              </div>
            </button>` : ''}
          ${tourHits.slice(0, 2).map((th) => `
            <div class="kit-tour-chip ${th.isThisCountry ? 'champ' : ''}">
              <small>🏆 ${esc(th.tour)} ${yr}</small>
              <strong>Vô địch: ${esc(th.winner)}</strong>
              <span>${esc(th.final)}</span>
            </div>`).join('')}
        </div>
      </div>` : '';

    containerEl.innerHTML = communityHtml + crossHtml;

    // Bind interactive actions inside modal
    containerEl.querySelectorAll('[data-rate-star]').forEach((b) => b.addEventListener('click', () => {
      C.rateKit(kit.id, Number(b.dataset.rateStar), '');
      window.renderKitModalExtras(containerEl, kit, country);
    }));
    containerEl.querySelectorAll('[data-rate-tier]').forEach((b) => b.addEventListener('click', () => {
      const t = b.dataset.rateTier;
      const st = { S: 5, A: 4, B: 3, C: 2 }[t] || 4;
      C.rateKit(kit.id, rSum.myStars || st, t);
      window.renderKitModalExtras(containerEl, kit, country);
    }));
    containerEl.querySelector('#kitOwnedBtn')?.addEventListener('click', () => {
      C.toggleOwned(kit.id);
      window.renderKitModalExtras(containerEl, kit, country);
    });
    containerEl.querySelector('#kitWishBtn')?.addEventListener('click', () => {
      C.toggleWishlist(kit.id);
      window.renderKitModalExtras(containerEl, kit, country);
    });
    containerEl.querySelector('#kitCommunityBtn')?.addEventListener('click', () => {
      window.__closeKitModal();
      window.__kitRouter.go('community');
    });
    containerEl.querySelector('#kitOpenEvoBtn')?.addEventListener('click', () => {
      window.__closeKitModal?.();
      window.openKitEvolutionModal(country.id);
    });
    containerEl.querySelectorAll('[data-jump-legend]').forEach((b) => b.addEventListener('click', () => {
      window.__closeKitModal?.();
      if (window.__kitRouter) window.__kitRouter.go('legends', { id: b.dataset.jumpLegend });
    }));
    containerEl.querySelectorAll('[data-jump-bd]').forEach((b) => b.addEventListener('click', () => {
      window.__closeKitModal?.();
      if (window.__kitRouter) window.__kitRouter.go('ballondor', { year: b.dataset.jumpBd });
    }));
  };
})();
