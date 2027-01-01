(() => {
  let map;
  const mapRoot = document.querySelector('#view-club-map'),
    fc = document.querySelector('#view-fc-awards');
  const esc = (v) =>
    String(v ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const button = (k, v, t, active) =>
    `<button type="button" data-${k}="${v}" class="${active ? 'on' : ''}">${esc(t)}</button>`;
  const labels = {
    ultimate: 'Ultimate',
    'premier-league': 'Premier League',
    laliga: 'La Liga',
    bundesliga: 'Bundesliga',
    'serie-a': 'Serie A',
    'ligue-1': 'Ligue 1',
  };
  let yr = 26,
    kind = 'TOTY',
    league = 'ultimate',
    female = false;
  function awards() {
    if (!fc || !window.FC_HONOURS) return;
    const pool = window.FC_HONOURS.filter((x) => x.kind === kind && x.yr === yr);
    const data = pool.find((x) => x.league === league) || pool[0];
    if (!data) return;
    const players = kind === 'TOTY' ? data.rows.slice(female ? 11 : 0, female ? 22 : 11) : data.rows;
    const edition = kind + ' · FC ' + yr + ' · ' + (kind === 'TOTY' ? (female ? 'Nữ' : 'Nam') : labels[league]);
    const roster = players.map((p) => ({ ...p, club: p.club?.includes('<') ? '' : p.club }));
    fc.innerHTML = `<div class="cup"><div class="cp-hero"><small>EA SPORTS FC · ULTIMATE TEAM</small><h2>Đội hình của năm & mùa giải</h2>
 <a class="fh-vote" href="https://www.easports.com/toty" target="_blank" rel="noopener">Bình chọn TOTY 27 trên trang EA ↗</a></div>
 <nav class="cp-line">${['TOTY', 'TOTS'].map((k) => button('kind', k, k, k === kind)).join('')}${[26, 25, 24].map((n) => button('yr', n, 'FC ' + n, n === yr)).join('')}</nav>
 <div class="cp-line">${
   kind === 'TOTY'
     ? button('side', 0, 'Nam', !female) + button('side', 1, 'Nữ', female)
     : Object.entries(labels)
         .map(([k, v]) => button('league', k, v, k === league))
         .join('')
 }</div>
 <h3>${kind} · ${kind === 'TOTY' ? 'FC ' + yr : '20' + (yr - 1) + '/' + yr + ' · ' + labels[league]} · ${players.length} cầu thủ</h3>
 ${HonoursUI.pitch(roster, edition)}
 <p><a href="${data.url}" target="_blank" rel="noopener">Nguồn đội hình · FIFAUTeam ↗</a></p></div>`;
  }
  if (fc) {
    fc.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b || b.hasAttribute('data-honour')) return;
      const a = b.dataset;
      if (a.kind) kind = a.kind;
      if (a.yr) yr = +a.yr;
      if (a.league) league = a.league;
      if (a.side != null) female = !!+a.side;
      awards();
    };
    awards();
  }

  // Specific stadium-municipality notes for historic clubs
  const venues = {
    331: 'Falmer · Brighton & Hove', 337: 'Brentford · London', 367: 'Tottenham · London',
    384: 'South Norwood · London', 393: 'West Bridgford', 360: 'Old Trafford · Trafford',
    88: 'Cornellà de Llobregat · El Prat de Llobregat', 167: 'Décines-Charpieu',
    166: "Villeneuve-d’Ascq", 3997: 'Reggio Emilia', 358: 'Horwich · Bolton',
    20179: 'Encamp', 3267: 'Tomblaine', 272: 'Montbéliard', 10597: 'Ouder-Amstel',
    18748: 'Wijdewormer', 280: 'Canons Park · London', 386: 'Cleethorpes',
    'vnm-danang': 'Hòa Xuân · TP. Đà Nẵng',
    'vnm-namdinh': 'Nam Định · Tỉnh Ninh Bình',
    'vnm-becamex-hcmc': 'Thủ Dầu Một · TP. Hồ Chí Minh',
    'vnm-becamex-hcm': 'Thủ Dầu Một · TP. Hồ Chí Minh',
    'vnm-hcmc-fc': 'Bà Rịa · TP. Hồ Chí Minh',
    'vnm-quynhon': 'Quy Nhơn · Tỉnh Gia Lai',
    'vnm-longan': 'Tỉnh Tây Ninh'
  };

  // Official international standard league abbreviations
  const OFFICIAL_LEAGUE_ABBR = {
    // England & UK
    'eng.1': 'EPL', 'eng.2': 'EFLC', 'eng.3': 'EFL1', 'eng.4': 'EFL2',
    'sco.1': 'SPFL', 'sco.2': 'SCH', 'sco.3': 'SL1', 'sco.4': 'SL2',
    'wal.1': 'CPL', 'wal.2': 'CWN',
    'nir.1': 'NIFL', 'nir.2': 'NIFLC',
    'irl.1': 'LOIP', 'irl.2': 'LOIF',
    // Top UEFA Leagues
    'esp.1': 'LL', 'esp.2': 'LL2', 'esp.3': '1RFEF',
    'ger.1': 'BL', 'ger.2': '2.BL', 'ger.3': '3.L',
    'ita.1': 'SA', 'ita.2': 'SB', 'ita.3': 'SC',
    'fra.1': 'L1', 'fra.2': 'L2', 'fra.3': 'NAT',
    'ned.1': 'ERE', 'ned.2': 'KKD', 'ned.3': 'TWD',
    'por.1': 'LP1', 'por.2': 'LP2', 'por.3': 'L3',
    'bel.1': 'JPL', 'bel.2': 'CPL', 'bel.3': 'ND1', 'bel.4': 'BD2',
    'tur.1': 'TSL', 'tur.2': '1.L', 'tur.3': '2.L', 'tur.4': '3.L',
    'rus.1': 'RPL', 'rus.2': 'FNL', 'rus.3': 'FNL2',
    'ukr.1': 'UPL', 'ukr.2': 'PFL1', 'ukr.3': 'PFL2',
    'pol.1': 'EKS', 'pol.2': '1.L', 'pol.3': '2.L',
    'cze.1': 'CFL1', 'cze.2': 'FNL', 'cze.3': 'ČFL',
    'aut.1': 'ÖBL', 'aut.2': '2.L', 'aut.3': 'RL',
    'sui.1': 'SSL', 'sui.2': 'BCL', 'sui.3': 'PL', 'sui.4': '1.LC',
    'den.1': 'SL', 'den.2': '1.DIV', 'den.3': '2.DIV', 'den.4': '3.DIV',
    'nor.1': 'ES', 'nor.2': 'OBOS', 'nor.3': '2.DIV', 'nor.4': '3.DIV',
    'swe.1': 'ALLS', 'swe.2': 'SE', 'swe.3': 'ETT', 'swe.4': 'DIV2',
    'gre.1': 'SL1', 'gre.2': 'SL2', 'gre.3': 'GE',
    'cro.1': 'HNL', 'cro.2': '1.NL', 'cro.3': '2.NL', 'cro.4': '3.NL',
    'srb.1': 'SLS', 'srb.2': 'PLS', 'srb.3': 'SL',
    'rou.1': 'L1', 'rou.2': 'L2', 'rou.3': 'L3',
    'bul.1': 'PFL1', 'bul.2': 'VAFG',
    'hun.1': 'NB I', 'hun.2': 'NB II', 'hun.3': 'NB III', 'hun.4': 'MB I',
    'svk.1': 'NL', 'svk.2': '2.L',
    'svn.1': '1.SNL', 'svn.2': '2.SNL',
    'cyp.1': 'CFD', 'cyp.2': 'CSD',
    'isr.1': 'IPL', 'isr.2': 'LL',
    'kaz.1': 'KPL', 'kaz.2': 'KFL',
    'aze.1': 'APL', 'aze.2': 'AFD',
    'geo.1': 'EL', 'geo.2': 'EL2',
    'arm.1': 'APL', 'arm.2': 'AFL',
    'blr.1': 'BPL', 'blr.2': 'BFL',
    'fin.1': 'VL', 'fin.2': 'YKK',
    'isl.1': 'BD', 'isl.2': '1.D',
    'bih.1': 'PLBiH', 'bih.2': 'FBiH1',
    'mkd.1': '1.MFL', 'mkd.2': '2.MFL',
    'alb.1': 'KS', 'alb.2': 'KP',
    'mne.1': '1.CFL', 'mne.2': '2.CFL',
    'kos.1': 'SLK', 'kos.2': 'LP',
    'est.1': 'ML', 'est.2': 'EL',
    'lva.1': 'VIR', 'lva.2': '1.L',
    'ltu.1': 'AL', 'ltu.2': '1L',
    'lux.1': 'BGL', 'lux.2': 'PH',
    'mlt.1': 'MPL', 'mlt.2': 'MCL',
    'fro.1': 'EFFO', 'fro.2': '1.D',
    'and.1': 'PD', 'and.2': 'SD',
    'gib.1': 'GFL',
    'smr.1': 'CSC',
    'lie.cup': 'LFVC',
    // AFC (Vietnam & Asia)
    'vnm.1': 'VL1', 'vnm.2': 'VL2', 'vnm.3': 'VSD', 'vnm.4': 'VTD',
    'vie.1': 'VL1', 'vie.2': 'VL2', 'vie.3': 'VSD', 'vie.4': 'VTD',
    'jpn.1': 'J1', 'jpn.2': 'J2', 'jpn.3': 'J3',
    'kor.1': 'KL1', 'kor.2': 'KL2', 'kor.3': 'K3',
    'chn.1': 'CSL', 'chn.2': 'CL1', 'chn.3': 'CL2',
    'tha.1': 'TL1', 'tha.2': 'TL2', 'tha.3': 'TL3',
    'mas.1': 'MSL', 'mas.2': 'MA1',
    'idn.1': 'L1', 'idn.2': 'L2', 'idn.3': 'L3',
    'sgp.1': 'SPL', 'sgp.2': 'SFL1',
    'phi.1': 'PFL', 'phi.2': 'PFFNL',
    'mya.1': 'MNL', 'mya.2': 'MNL-2',
    'cam.1': 'CPL', 'cam.2': 'CL2',
    'lao.1': 'LL1', 'lao.2': 'LL2',
    'bru.1': 'BSL', 'bru.2': 'BPL',
    'tls.1': 'LFTL', 'tls.2': 'LFTL2',
    'aus.1': 'ALM', 'aus.2': 'NPL',
    'ind.1': 'ISL', 'ind.2': 'IL', 'ind.3': 'IL2',
    'ksa.1': 'SPL', 'ksa.2': 'FDL', 'ksa.3': 'SDL',
    'qat.1': 'QSL', 'qat.2': 'QSD',
    'uae.1': 'UAEPL', 'uae.2': 'UAE1', 'uae.3': 'UAE2',
    'irn.1': 'PGPL', 'irn.2': 'AZL',
    'irq.1': 'ISL', 'irq.2': 'IPD',
    'uzb.1': 'USL', 'uzb.2': 'UPL', 'uzb.3': 'UPBL',
    'jor.1': 'JPL', 'jor.2': 'JFD',
    'syr.1': 'SPL', 'syr.2': 'SL2',
    'lbn.1': 'LPL', 'lbn.2': 'LSD',
    'kuw.1': 'KPL', 'kuw.2': 'KD1',
    'bhr.1': 'BPL', 'bhr.2': 'B2D',
    'oma.1': 'OPL', 'oma.2': 'OFD',
    'yem.1': 'YL', 'yem.2': 'YSD',
    'hkg.1': 'HKPL', 'hkg.2': 'HKFD',
    'tpe.1': 'TFPL', 'tpe.2': 'TSDL',
    'prk.1': 'DPRKP', 'prk.2': 'DPRK2',
    // CONMEBOL
    'bra.1': 'BSA', 'bra.2': 'BSB', 'bra.3': 'BSC',
    'arg.1': 'LPF', 'arg.2': 'PN', 'arg.3': 'PBM',
    'col.1': 'CPA', 'col.2': 'CPB',
    'chi.1': 'LP1', 'chi.2': 'LPB',
    'uru.1': 'UPD', 'uru.2': 'USD',
    'par.1': 'PPD', 'par.2': 'PDI',
    'per.1': 'L1', 'per.2': 'L2',
    'ecu.1': 'LPA', 'ecu.2': 'LPB',
    'ven.1': 'LFV', 'ven.2': 'L2V',
    'bol.1': 'DPB', 'bol.2': 'CSB',
    // CONCACAF
    'usa.1': 'MLS', 'usa.2': 'USLC', 'usa.3': 'USL1',
    'mex.1': 'LMX', 'mex.2': 'LEMX',
    'can.1': 'CPL', 'can.2': 'L1C',
    'crc.1': 'FPD', 'crc.2': 'LINAFA',
    'hon.1': 'LNH', 'hon.2': 'LNA',
    'gua.1': 'LNG', 'gua.2': 'PDG',
    'slv.1': 'LMF', 'slv.2': 'SDP',
    'pan.1': 'LPF', 'pan.2': 'LNP',
    'jam.1': 'JPL', 'jam.2': 'JFD',
    'tri.1': 'TTPL', 'tri.2': 'TTPL2',
    'dom.1': 'LDF', 'dom.2': 'LDFB',
    'hai.1': 'LH1', 'hai.2': 'LH2',
    // CAF
    'egy.1': 'EPL', 'egy.2': 'ESD',
    'mar.1': 'BP1', 'mar.2': 'BP2',
    'alg.1': 'LP1', 'alg.2': 'LP2',
    'tun.1': 'CLP1', 'tun.2': 'CLP2',
    'rsa.1': 'PSL', 'rsa.2': 'NFD',
    'nga.1': 'NPFL', 'nga.2': 'NNL',
    'sen.1': 'SPL', 'sen.2': 'SL2',
    'civ.1': 'L1CI', 'civ.2': 'L2CI',
    'cmr.1': 'EO1', 'cmr.2': 'EO2',
    'gha.1': 'GPL', 'gha.2': 'DOL',
    'cod.1': 'LNF1', 'cod.2': 'LNF2',
    'ang.1': 'GIRA', 'ang.2': 'SEG',
    'tan.1': 'TPL', 'tan.2': 'TCS',
    'ken.1': 'FKFPL', 'ken.2': 'NSL',
    'uga.1': 'UPL', 'uga.2': 'FBL',
    'zam.1': 'ZSL', 'zam.2': 'ZND1',
    'zim.1': 'ZPSL', 'zim.2': 'ZD1',
    'mli.1': 'MPD', 'mli.2': 'MD2',
    // OFC
    'nzl.1': 'NZNL', 'nzl.2': 'NZRL',
    'fij.1': 'FPL', 'fij.2': 'FSL',
    'png.1': 'PNGSL', 'png.2': 'PNGNL',
    'sol.1': 'TSL', 'sol.2': 'HFL',
    'tah.1': 'TL1', 'tah.2': 'TL2',
    'ncl.1': 'NCSL', 'ncl.2': 'NCPH',
    'van.1': 'PVFL', 'van.2': 'VNL'
  };

  function getLeagueAbbr(leagueId, leagueTitle, tierNo, countryCode) {
    const idKey = String(leagueId || '').toLowerCase();
    if (OFFICIAL_LEAGUE_ABBR[idKey]) return OFFICIAL_LEAGUE_ABBR[idKey];
    const title = String(leagueTitle || '').trim();
    // Check explicit uppercase acronym inside parentheses, e.g. "(MLS)", "(CPL)", "(LDF)"
    const paren = title.match(/\(([A-Z0-9.-]{2,6})\)/);
    if (paren) return paren[1];
    // Standard short patterns
    if (/^Ligue\s*([1-4])\b/i.test(title)) return 'L' + RegExp.$1;
    if (/^Liga\s*([1-4])\b/i.test(title)) return 'L' + RegExp.$1;
    if (/^Serie\s*([A-D])\b/i.test(title)) return 'S' + RegExp.$1.toUpperCase();
    if (/Primera\s+Divisi[oó]n/i.test(title)) return (countryCode || '').slice(0, 1) + 'PD';
    if (/Segunda\s+Divisi[oó]n/i.test(title)) return (countryCode || '').slice(0, 1) + 'SD';
    if (/Premier\s+League/i.test(title)) return (countryCode || '').slice(0, 2) + 'PL';
    if (/Super\s+League/i.test(title)) return (countryCode || '').slice(0, 2) + 'SL';
    if (/First\s+Division/i.test(title)) return tierNo === 1 ? (countryCode || '').slice(0, 2) + 'D1' : 'FD';
    if (/Second\s+Division/i.test(title)) return 'D2';
    // Build clean uppercase initials from significant words
    const stop = new Set(['of', 'the', 'and', 'de', 'da', 'do', 'du', 'des', 'la', 'el', 'in', 'football', 'soccer']);
    const words = title
      .replace(/\([^)]*\)/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .split(/[\s-]+/)
      .filter((w) => w && !stop.has(w.toLowerCase()));
    if (words.length >= 2 && words.length <= 5) {
      const acr = words
        .map((w) => (/^\d/.test(w) ? w[0] : w[0].toUpperCase()))
        .join('');
      if (acr.length >= 2 && acr.length <= 6) return acr;
    }
    return `${countryCode || 'D'}${tierNo || 1}`;
  }

  const nations = window.FIFA_INITIAL_DATA?.men?.teams || [];
  const iso2Map = window.FIFA_ISO2 || {};
  const dnVi = typeof Intl !== 'undefined' && Intl.DisplayNames ? new Intl.DisplayNames(['vi'], { type: 'region' }) : null;
  const nationLabels = new Map(
    nations.map((t) => {
      if (t.code === 'UAE') return ['UAE', 'UAE'];
      let vi = window.FIFA_VI_OVERRIDE?.[t.code];
      if (!vi && dnVi && iso2Map[t.code]) {
        try { vi = dnVi.of(iso2Map[t.code]); } catch {}
      }
      return [t.code, vi || t.nameEn];
    })
  );

  const controls =
    '<div class="map-tools"><button type="button" data-zoom="1.6" aria-label="Phóng to">＋</button><button type="button" data-zoom="0.625" aria-label="Thu nhỏ">−</button><button type="button" data-zoom="0">Vừa khung</button></div>';

  const normStr = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replaceAll('đ', 'd')
      .trim();

  // Monogram SVG shield fallback showing club initials cleanly when a club has no official crest
  const TIER_COLORS = {
    1: ['#9a3412', '#f5c451'],
    2: ['#0f766e', '#5eead4'],
    3: ['#1e40af', '#93c5fd'],
    4: ['#5b21b6', '#c4b5fd']
  };
  const crestCache = new Map();
  function monogramCrest(name, tier = 1) {
    const key = `${name}|${tier}`;
    if (crestCache.has(key)) return crestCache.get(key);
    const cleaned = String(name || 'FC')
      .replace(/\([^)]*\)/g, '')
      .replace(/\b(F\.?C\.?|S\.?C\.?|A\.?C\.?|C\.?F\.?|C\.?D\.?|F\.?K\.?|S\.?K\.?|S\.?V\.?|A\.?S\.?|U\.?S\.?|Club|CLB|Bóng đá)\b/gi, ' ')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .trim();
    const words = cleaned.split(/\s+/).filter(Boolean);
    let initials = '';
    if (words.length >= 3) initials = (words[0][0] + words[1][0] + words[2][0]).toUpperCase();
    else if (words.length === 2) initials = (words[0][0] + words[1][0]).toUpperCase();
    else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
    else initials = 'FC';
    const fontSize = initials.length >= 3 ? 17 : 21;
    const [bg, fg] = TIER_COLORS[tier] || TIER_COLORS[1];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 4L56 13V31C56 46.5 45.5 56.5 32 60C18.5 56.5 8 46.5 8 31V13L32 4Z" fill="${bg}" stroke="${fg}" stroke-width="3"/><text x="32" y="38" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-weight="800" font-size="${fontSize}" fill="#ffffff">${esc(initials)}</text></svg>`;
    const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    crestCache.set(key, uri);
    return uri;
  }
  let extraCrestLookup = null;
  function buildExtraCrestLookup() {
    if (extraCrestLookup) return extraCrestLookup;
    const byName = new Map();
    const byId = new Map();
    const add = (name, logo, id) => {
      if (!logo) return;
      if (id) byId.set(String(id), logo);
      const n = normStr(name);
      if (n && !byName.has(n)) byName.set(n, logo);
    };
    for (const [nm, lg] of Object.entries(window.CLUB_LOGOS_MAP || {})) add(nm, lg);
    for (const c of window.CLUB_KITS_CLUBS || []) add(c.name, c.federationCrest, c.id);
    for (const c of window.VN_CLUB_KITS_CLUBS || []) add(c.name, c.federationCrest, c.id);
    for (const lg of window.TOURNAMENTS_INITIAL_DATA?.leagues || []) {
      for (const grp of lg.groups || []) {
        for (const r of grp.rows || []) add(r.name, r.logo, r.teamId);
      }
      for (const m of [...(lg.fixtures || []), ...(lg.results || [])]) {
        if (m?.home) add(m.home.name, m.home.logo, m.home.teamId);
        if (m?.away) add(m.away.name, m.away.logo, m.away.teamId);
      }
    }
    extraCrestLookup = { byName, byId };
    return extraCrestLookup;
  }

  function resolveClubCrestUrl(team) {
    if (!team) return '';
    let raw = String(team.logo || '').trim();
    if (!raw) {
      const lkp = buildExtraCrestLookup();
      raw = (team.teamId && lkp.byId.get(String(team.teamId))) || lkp.byName.get(normStr(team.name)) || '';
    }
    if (!raw) return '';
    // Proxy Wikimedia URLs through local disk-caching /api/club-crest to eliminate browser 429 burst blocks on SVG map pins
    if (location.protocol.startsWith('http') && /^https:\/\/(thumb|upload)\.wikimedia\.org\//i.test(raw)) {
      return '/api/club-crest?u=' + encodeURIComponent(raw);
    }
    return raw;
  }

  window.__fhClubCrestFallback = function (imgEl, name, tier) {
    if (!imgEl || imgEl.dataset.fbApplied) return;
    imgEl.dataset.fbApplied = '1';
    const uri = monogramCrest(name, tier);
    if (imgEl.tagName.toLowerCase() === 'image') {
      imgEl.setAttribute('href', uri);
      imgEl.setAttributeNS('http://www.w3.org/1999/xlink', 'href', uri);
    } else {
      imgEl.src = uri;
    }
  };

  let mapObserver;
  function zoom() {
    const svg = map.querySelector('svg');
    if (!svg) return () => {};
    const worldMap = svg.classList.contains('world');
    const [left, top, w, h] = svg.getAttribute('viewBox').split(' ').map(Number);
    let x = left,
      y = top,
      k = 1,
      drag,
      moved = false;
    function align() {
      if (!worldMap) return;
      const box = svg.parentElement.getBoundingClientRect();
      const header = Math.max(0, document.querySelector('.topbar').getBoundingClientRect().bottom);
      if (box.top < header || box.bottom > innerHeight)
        window.scrollBy({ top: box.top - header - 8, behavior: 'instant' });
    }
    function paint() {
      const ratio = worldMap && svg.clientHeight ? svg.clientWidth / svg.clientHeight : w / h;
      const vw = Math.max(w, h * ratio) / k,
        vh = Math.max(h, w / ratio) / k;
      const clamp = (center, start, size, visible) =>
        visible >= size
          ? start + size / 2
          : Math.max(start + visible / 2, Math.min(start + size - visible / 2, center));
      const cx = clamp(x + w / (2 * k), left, w, vw);
      const cy = clamp(y + h / (2 * k), top, h, vh);
      x = cx - w / (2 * k);
      y = cy - h / (2 * k);
      svg.setAttribute('viewBox', [cx - vw / 2, cy - vh / 2, vw, vh].join(' '));
      svg.querySelectorAll('[data-pin]').forEach((p) => p.setAttribute('r', 0.83 / k));
      svg.querySelectorAll('[data-arch-xy]').forEach((g) => {
        const [ax, ay] = g.dataset.archXy.split(',').map(Number);
        g.setAttribute('transform', `translate(${ax} ${ay}) scale(${+(1 / Math.pow(k, 0.55)).toFixed(4)})`);
      });
      svg.querySelectorAll('[data-club]').forEach((g) => {
        const [a, b, u, v] = g.dataset.xy.split(',').map(Number);
        const gx = u + (a - u) / k,
          gy = v + (b - v) / k;
        g.setAttribute('transform', 'translate(' + gx + ' ' + gy + ') scale(' + 1 / k + ')');
        const line = svg.querySelector('#leader' + g.dataset.club);
        if (line) {
          line.setAttribute('x2', gx);
          line.setAttribute('y2', gy);
        }
      });
    }
    function scale(f, a = x + w / (2 * k), b = y + h / (2 * k)) {
      target = null;
      const old = k;
      k = Math.min(worldMap ? 1024 : 64, Math.max(1, f === 0 ? 1 : k * f));
      if (f === 0) {
        x = left;
        y = top;
      } else {
        x = a + ((x - a) * old) / k;
        y = b + ((y - b) * old) / k;
      }
      paint();
    }
    map.querySelectorAll('[data-zoom]').forEach((b) => (b.onclick = () => {
      align();
      scale(+b.dataset.zoom);
    }));
    function clientToSvg(clientX, clientY) {
      const ctm = svg.getScreenCTM();
      if (!ctm) return null;
      return new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
    }
    svg.addEventListener(
      'wheel',
      (e) => {
        if (!e.ctrlKey && worldMap && k === 1 && e.deltaY > 0 && svg.getBoundingClientRect().bottom <= innerHeight) return;
        e.preventDefault();
        align();
        const p = clientToSvg(e.clientX, e.clientY);
        if (!p) return;
        const delta = e.deltaY * (e.deltaMode ? 32 : 1);
        const sens = e.ctrlKey ? 0.01 : 0.0028;
        scale(Math.exp(-Math.max(-120, Math.min(120, delta)) * sens), p.x, p.y);
      },
      { passive: false }
    );
    let suppressClickUntil = 0;
    svg.onpointerdown = (e) => {
      if (e.pointerType === 'touch') return;
      moved = false;
      drag = [e.clientX, e.clientY, x, y];
    };
    svg.onpointermove = (e) => {
      if (e.pointerType === 'touch' || !drag) return;
      const dx = e.clientX - drag[0],
        dy = e.clientY - drag[1];
      if (!moved && Math.hypot(dx, dy) < 4) return;
      moved = true;
      target = null;
      try { svg.setPointerCapture(e.pointerId); } catch {}
      const s = svg.getScreenCTM()?.a || 1;
      x = drag[2] - dx / s;
      y = drag[3] - dy / s;
      paint();
    };
    svg.onpointerup = svg.onpointercancel = (e) => {
      if (e.pointerType === 'touch') return;
      drag = null;
    };
    let touchDrag = null;
    let pinchState = null;
    let lastTapTime = 0;
    let lastTapX = 0;
    let lastTapY = 0;
    svg.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
    svg.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
    svg.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 2) {
          e.preventDefault();
          const t0 = e.touches[0],
            t1 = e.touches[1];
          touchDrag = null;
          moved = true;
          lastTapTime = 0;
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
          moved = false;
          touchDrag = { startX: t.clientX, startY: t.clientY, startMapX: x, startMapY: y };
        }
      },
      { passive: false }
    );
    svg.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length === 2) {
          e.preventDefault();
          const t0 = e.touches[0],
            t1 = e.touches[1];
          const dist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY);
          const midX = (t0.clientX + t1.clientX) / 2;
          const midY = (t0.clientY + t1.clientY) / 2;
          if (!pinchState) {
            pinchState = { dist, midX, midY };
            return;
          }
          const prevMid = clientToSvg(pinchState.midX, pinchState.midY);
          if (prevMid && pinchState.dist > 4 && dist > 4) {
            scale(dist / pinchState.dist, prevMid.x, prevMid.y);
            const currMid = clientToSvg(midX, midY);
            if (currMid) {
              x -= currMid.x - prevMid.x;
              y -= currMid.y - prevMid.y;
              paint();
            }
          }
          pinchState = { dist, midX, midY };
          moved = true;
          suppressClickUntil = Date.now() + 300;
          return;
        }
        if (e.touches.length === 1 && touchDrag) {
          const t = e.touches[0];
          const dx = t.clientX - touchDrag.startX;
          const dy = t.clientY - touchDrag.startY;
          if (!moved && Math.hypot(dx, dy) < 6) return;
          e.preventDefault();
          moved = true;
          target = null;
          const s = svg.getScreenCTM()?.a || 1;
          x = touchDrag.startMapX - dx / s;
          y = touchDrag.startMapY - dy / s;
          paint();
          suppressClickUntil = Date.now() + 260;
        }
      },
      { passive: false }
    );
    const onTouchEnd = (e) => {
      if (e.touches.length === 1) {
        const t = e.touches[0];
        pinchState = null;
        touchDrag = { startX: t.clientX, startY: t.clientY, startMapX: x, startMapY: y };
        moved = true;
        suppressClickUntil = Date.now() + 260;
        return;
      }
      if (e.touches.length === 0) {
        if (e.type === 'touchend' && !moved && !pinchState && e.changedTouches.length === 1) {
          const t = e.changedTouches[0];
          const now = Date.now();
          if (now - lastTapTime < 320 && Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 28) {
            e.preventDefault();
            const pt = clientToSvg(t.clientX, t.clientY);
            if (pt) scale(1.85, pt.x, pt.y);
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
      }
    };
    svg.addEventListener('touchend', onTouchEnd, { passive: false });
    svg.addEventListener('touchcancel', onTouchEnd, { passive: false });
    svg.addEventListener(
      'click',
      (e) => {
        if (moved || Date.now() < suppressClickUntil) {
          e.stopImmediatePropagation();
          e.preventDefault();
          moved = false;
        }
      },
      true
    );
    paint();
    let target;
    function focus(a, b, bounds) {
      target = bounds;
      k = 1;
      if (bounds) {
        const width = svg.clientWidth || 800,
          height = svg.clientHeight || 450;
        const base = Math.min(width / w, height / h);
        k = Math.min(1024, Math.max(1, Math.min((width * 0.82) / bounds.width, (height * 0.68) / bounds.height) / base));
      }
      x = a - w / (2 * k);
      y = b - h / (2 * k);
      paint();
    }
    if (worldMap) {
      const header = document.querySelector('.topbar');
      const fit = () => {
        const atlasEl = svg.closest('.fh-atlas');
        if (atlasEl && header) {
          atlasEl.style.setProperty('--map-space', Math.ceil(header.getBoundingClientRect().height) + 20 + 'px');
        }
        if (target) focus(target.x, target.y, target);
        else paint();
      };
      if (typeof ResizeObserver !== 'undefined' && header) {
        mapObserver = new ResizeObserver(fit);
        mapObserver.observe(header);
        mapObserver.observe(svg);
      }
      fit();
    }
    focus.align = align;
    return focus;
  }

  // ==================== 1. BẢN ĐỒ ĐTQG FIFA (211 QUỐC GIA) ====================
  function world() {
    const areas = [],
      centers = new Map();
    const palette = {
      UEFA: '#527ec2',
      AFC: '#288980',
      CAF: '#ad7342',
      CONMEBOL: '#508757',
      CONCACAF: '#8266b0',
      OFC: '#337eaa',
    };
    const byCode = new Map(nations.map((t) => [t.code, t]));
    for (const [code, x, y, polys] of window.WorldShapes || []) {
      const team = byCode.get(code);
      const attr = team ? `data-nation="${code}" style="--land:${palette[team.confed]}"` : '';
      const d = polys
        .flat()
        .map((r) => 'M' + r.map(([a, b]) => a + ',' + -b).join('L') + 'Z')
        .join('');
      if (d) areas.push(`<path ${attr} fill-rule="evenodd" d="${d}"><title>${esc(nationLabels.get(code) || '')}</title></path>`);
      if (team && (!centers.has(code) || centers.get(code).size < d.length)) {
        let west = Infinity, east = -Infinity, north = -Infinity, south = Infinity;
        for (const [lon, lat] of polys.flat(2)) {
          if (Math.abs(lon - x) > 180) continue;
          west = Math.min(west, lon);
          east = Math.max(east, lon);
          north = Math.max(north, lat);
          south = Math.min(south, lat);
        }
        centers.set(code, {
          x: west <= east ? (west + east) / 2 : x,
          y: south <= north ? -(south + north) / 2 : -y,
          width: Math.max(0.2, east - west),
          height: Math.max(0.2, north - south),
          size: d.length,
        });
      }
    }
    map.innerHTML = `<div class="cup">
      <div class="geo-search"><input type="search" placeholder="Tìm đội tuyển, mã FIFA, thứ hạng…" aria-label="Tìm đội tuyển">
      <select aria-label="Liên đoàn"><option value="">Tất cả liên đoàn</option>${Object.keys(palette)
        .map((c) => `<option>${c}</option>`)
        .join('')}</select><output></output></div>
      <div class="fh-atlas"><div class="fh-map">${controls}
      <svg class="world" viewBox="-182 -86 364 148" aria-label="Bản đồ FIFA">${areas.join('')}<g class="vn-archipelago-world" pointer-events="none"><text x="112.1" y="-17.15">QĐ. Hoàng Sa (VN)</text><text x="113.8" y="-11.75">QĐ. Trường Sa (VN)</text></g><circle data-pin r="0" visibility="hidden"/></svg>
      <div class="geo-bar-actions">
        <button type="button" class="geo-name" aria-live="polite" disabled>Chọn quốc gia để xem hồ sơ FIFA</button>
        <button type="button" class="geo-club-btn" hidden>🏟️ Xem bản đồ CLB quốc gia này ↗</button>
      </div></div>
      <div class="fh-clubs">${nations.map((t) => `<button data-nation="${t.code}"><i style="background:${palette[t.confed]}"></i><span>${esc(nationLabels.get(t.code))} <small>${t.code}</small></span><b>#${t.rank}</b></button>`).join('')}</div></div>
      <small>Kéo để di chuyển, cuộn để thu phóng. Màu vùng theo liên đoàn. Dữ liệu địa lý minh họa · <a href="https://www.naturalearthdata.com/">Natural Earth</a></small></div>`;
    const focus = zoom(),
      input = map.querySelector('input'),
      filter = map.querySelector('select'),
      pin = map.querySelector('[data-pin]'),
      clubJumpBtn = map.querySelector('.geo-club-btn');
    let hits = nations,
      chosen = '';
    function mark(code, move) {
      chosen = code;
      map.querySelectorAll('[data-nation]').forEach((el) => el.classList.toggle('geo-active', el.dataset.nation === code));
      const label = map.querySelector('.geo-name');
      label.disabled = !code;
      label.textContent = code ? nationLabels.get(code) + ' · ' + code + ' · Hồ sơ FIFA ↗' : 'Chọn quốc gia để xem hồ sơ FIFA';
      if (clubJumpBtn) {
        clubJumpBtn.hidden = !code;
        if (code) clubJumpBtn.textContent = `🏟️ Bản đồ CLB ${nationLabels.get(code)} ↗`;
      }
      pin.setAttribute('visibility', 'hidden');
      if (code && centers.has(code)) {
        const bounds = centers.get(code);
        const { x, y, size } = bounds;
        if (move) focus(x, y, bounds);
        if (move || size < 400) {
          pin.setAttribute('cx', x);
          pin.setAttribute('cy', y);
          pin.dataset.nation = code;
          pin.setAttribute('visibility', 'visible');
        }
      }
    }
    function search() {
      const q = normStr(input.value);
      hits = nations.filter(
        (t) =>
          (!filter.value || filter.value === t.confed) &&
          (!q ||
            normStr(nationLabels.get(t.code) + ' ' + t.nameEn + ' ' + t.code + (t.code === 'UAE' ? ' Các Tiểu vương quốc Ả Rập Thống nhất' : '')).includes(q) ||
            String(t.rank) === q.replace(/^#/, ''))
      );
      const codes = new Set(hits.map((t) => t.code));
      for (const b of map.querySelectorAll('button[data-nation]')) b.hidden = !codes.has(b.dataset.nation);
      for (const p of map.querySelectorAll('path[data-nation]')) p.classList.toggle('geo-muted', !codes.has(p.dataset.nation));
      map.querySelector('output').textContent = hits.length ? hits.length + ' đội' : 'Không tìm thấy đội';
      const exact = hits.find(
        (t) => normStr(t.code) === q || normStr(t.nameEn) === q || normStr(nationLabels.get(t.code)) === q
      );
      const target = exact || (hits.length === 1 ? hits[0] : null);
      mark(target?.code || '', true);
      if (!target) focus(0, -12);
      map.querySelector('.fh-clubs').scrollTop = 0;
    }
    input.oninput = filter.onchange = search;
    input.onkeydown = (e) => {
      if (e.key === 'Enter' && chosen) window.__openFifaTeam(chosen);
    };
    map.onmouseover = null;
    map.onclick = (e) => {
      if (chosen && e.target.closest('.geo-club-btn')) {
        show(true, chosen);
        return;
      }
      const code = e.target.closest('[data-nation]')?.dataset.nation;
      if (chosen && e.target.closest('.geo-name')) return window.__openFifaTeam(chosen);
      if (code) {
        mark(code, true);
        focus.align();
        window.__openFifaTeam(code);
      }
    };
    search();
  }

  // ==================== 2. BẢN ĐỒ CÂU LẠC BỘ 211 QUỐC GIA ====================
  const atlasCache = new Map();
  const atlasState = {
    confed: 'ALL',
    countrySearch: '',
    countryCode: 'VIE',
    tier: 'ALL',
    regionFilter: '',
    clubQuery: '',
    activeIdx: 0
  };

  async function loadCountryAtlas(code) {
    const c = String(code || 'VIE').toUpperCase();
    if (atlasCache.has(c)) return atlasCache.get(c);
    if (location.protocol.startsWith('http')) {
      try {
        const res = await fetch(`/api/db/club-atlas?code=${encodeURIComponent(c)}`);
        if (res.ok) {
          const j = await res.json();
          if (j?.ok && j.atlas) {
            atlasCache.set(c, j.atlas);
            return j.atlas;
          }
        }
      } catch {}
    }
    const res2 = await fetch(`assets/club-atlas/${encodeURIComponent(c)}.json?v=20261216m65`);
    if (!res2.ok) throw new Error('Không tải được dữ liệu bản đồ CLB ' + c);
    const doc = await res2.json();
    atlasCache.set(c, doc);
    return doc;
  }

  function getPlaceDisplay(team) {
    if (venues[team.teamId]) return venues[team.teamId];
    if (team.city && team.region && !team.city.includes(team.region)) {
      return `${team.city} · ${team.region}`;
    }
    return team.region || team.city || '';
  }

  function cleanAdminLabel(raw) {
    return String(raw || '')
      .replace(/\s*\(Chuẩn địa[^)]*\)/gi, '')
      .trim();
  }

  function makeProjector(countryDoc, visibleTeams) {
    let hasFarEast = false, hasFarWest = false;
    for (const reg of countryDoc.regions || []) {
      for (const ring of reg.polys || []) {
        for (const [lon] of ring) {
          if (lon > 150) hasFarEast = true;
          if (lon < -150) hasFarWest = true;
        }
      }
    }
    const wrapDateline = hasFarEast && hasFarWest;
    const normLon = (lon) => (wrapDateline && lon < 0 ? lon + 360 : lon);
    const project = ([lon, lat]) => {
      const clampedLat = Math.max(-84, Math.min(84, lat));
      return [
        normLon(lon),
        (-180 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (clampedLat * Math.PI) / 360)),
      ];
    };

    const allPts = [];
    for (const reg of countryDoc.regions || []) {
      for (const ring of reg.polys || []) {
        for (const pt of ring) allPts.push(project(pt));
      }
    }
    for (const ar of countryDoc.archipelagos || []) {
      for (const pt of ar.box || []) allPts.push(project(pt));
      if (Array.isArray(ar.labelAt)) allPts.push(project(ar.labelAt));
    }
    for (const t of visibleTeams) {
      if (Array.isArray(t.ll) && t.ll.length === 2) {
        allPts.push(project([t.ll[1], t.ll[0]]));
      }
    }
    if (!allPts.length) allPts.push([0, 0], [1, 1]);

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [px, py] of allPts) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    const spanX = Math.max(0.01, maxX - minX);
    const spanY = Math.max(0.01, maxY - minY);
    const z = Math.min(620 / spanX, 620 / spanY);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const xy = ([px, py]) => [
      +(350 + (px - midX) * z).toFixed(2),
      +(350 + (py - midY) * z).toFixed(2),
    ];
    return { project, xy };
  }

  function getActiveTeams(countryDoc) {
    const out = [];
    for (const lg of countryDoc.leagues || []) {
      if (atlasState.tier !== 'ALL' && String(lg.tier) !== String(atlasState.tier)) continue;
      const abbr = getLeagueAbbr(lg.id, lg.title, lg.tier, countryDoc.code);
      for (const t of lg.teams || []) {
        out.push({
          ...t,
          tierNo: lg.tier,
          leagueId: lg.id,
          leagueTitle: lg.title,
          leagueAbbr: abbr
        });
      }
    }
    return out;
  }

  let currentDoc = null;
  let currentTeams = [];

  async function atlas() {
    map.onmouseover = null;
    const idxData = window.ClubAtlasIndex || { countries: [] };
    const countries = idxData.countries || [];
    if (!countries.some((c) => c.code === atlasState.countryCode) && countries.length) {
      atlasState.countryCode = countries[0].code;
    }

    let doc;
    try {
      doc = await loadCountryAtlas(atlasState.countryCode);
    } catch (err) {
      map.innerHTML = `<div class="cup"><p>${esc(err.message)}</p></div>`;
      return;
    }
    if (!window.clubMapSelected) return;
    currentDoc = doc;

    if (atlasState.tier !== 'ALL' && !(doc.leagues || []).some((l) => String(l.tier) === String(atlasState.tier))) {
      atlasState.tier = 'ALL';
    }
    const allCountryTeams = (doc.leagues || []).reduce((s, l) => s + (l.teams?.length || 0), 0);
    currentTeams = getActiveTeams(doc);
    if (atlasState.activeIdx >= currentTeams.length) atlasState.activeIdx = 0;

    const cq = normStr(atlasState.countrySearch);
    let filteredCountries = countries.filter((c) => {
      if (atlasState.confed !== 'ALL' && c.confed !== atlasState.confed) return false;
      if (cq && !normStr(`${c.nameVi} ${c.nameEn} ${c.code} ${c.searchAlias || ''}`).includes(cq)) return false;
      return true;
    });
    if (!filteredCountries.some((c) => c.code === doc.code)) {
      const curMeta = countries.find((c) => c.code === doc.code);
      if (curMeta) filteredCountries = [curMeta, ...filteredCountries];
    }

    const regionClubCounts = new Map();
    for (const t of currentTeams) {
      if (t.region) regionClubCounts.set(t.region, (regionClubCounts.get(t.region) || 0) + 1);
    }

    const { project, xy } = makeProjector(doc, currentTeams);

    // Always render real-world Admin-1 province/state boundaries
    const adminSvgPaths = (doc.regions || []).map((reg, ri) => {
      const d = (reg.polys || [])
        .map((ring) => 'M' + ring.map((pt) => xy(project(pt)).join(',')).join('L') + 'Z')
        .join('');
      const cnt = regionClubCounts.get(reg.name) || 0;
      const hue = 166 + ((ri * 31) % 48);
      const light = cnt > 0 ? 31 + (ri % 3) * 4 : 22 + (ri % 3) * 2;
      const sat = cnt > 0 ? 48 : 30;
      const lightModeL = cnt > 0 ? 74 + (ri % 3) * 3 : 86 + (ri % 3) * 2;
      const lightModeS = cnt > 0 ? 44 : 22;
      return `<path data-province="${esc(reg.name)}" data-has-clubs="${cnt > 0 ? '1' : '0'}" style="--p-dark:hsl(${hue} ${sat}% ${light}%);--p-light:hsl(${hue} ${lightModeS}% ${lightModeL}%)" fill-rule="evenodd" stroke-width=".85" vector-effect="non-scaling-stroke" d="${d}"><title>${esc(reg.name)} (${cnt} CLB)</title></path>`;
    }).join('');

    const archipelagoSvg = (doc.archipelagos || []).map((ar) => {
      const boxPts = (ar.box || []).map((pt) => xy(project(pt)));
      const boxD = boxPts.length ? `M${boxPts.map((p) => p.join(',')).join('L')}Z` : '';
      const [lx, ly] = xy(project(ar.labelAt || ar.box?.[0] || [112, 16.5]));
      let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
      for (const [lon, lat] of ar.box || []) {
        if (lon < minLon) minLon = lon;
        if (lon > maxLon) maxLon = lon;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      }
      const islandDots = [];
      for (const reg of doc.regions || []) {
        if (ar.province && reg.name !== ar.province) continue;
        for (const ring of reg.polys || []) {
          if (!ring?.length) continue;
          let sLon = 0, sLat = 0;
          for (const [lon, lat] of ring) { sLon += lon; sLat += lat; }
          const cLon = sLon / ring.length;
          const cLat = sLat / ring.length;
          if (cLon >= minLon - 0.15 && cLon <= maxLon + 0.15 && cLat >= minLat - 0.15 && cLat <= maxLat + 0.15) {
            const [ix, iy] = xy(project([cLon, cLat]));
            islandDots.push(`<circle class="vn-island-dot" cx="${ix}" cy="${iy}" r="2.7" vector-effect="non-scaling-stroke"/>`);
          }
        }
      }
      return `<g class="vn-archipelago-group">
        ${boxD ? `<path class="vn-arch-zone" data-province="${esc(ar.province)}" d="${boxD}" vector-effect="non-scaling-stroke"><title>${esc(ar.name)} — ${esc(ar.sub)} (Việt Nam)</title></path>` : ''}
        <g class="vn-arch-islands" pointer-events="none">${islandDots.join('')}</g>
        <g class="vn-arch-label" data-arch-xy="${lx},${ly}" transform="translate(${lx} ${ly})" pointer-events="none">
          <text text-anchor="middle" y="-2">${esc(ar.name)}</text>
          <text class="vn-arch-sub" text-anchor="middle" y="10">(${esc(ar.sub)})</text>
        </g>
      </g>`;
    }).join('');

    const pinR = currentTeams.length > 60 ? 12.5 : currentTeams.length > 35 ? 14.5 : 17.5;
    const minGap = pinR * 2.15;
    const placed = [];
    const marks = currentTeams.map((t, i) => {
      let [x, y] = xy(project([t.ll[1], t.ll[0]]));
      while (placed.some((p) => p[2] === x && p[3] === y)) x = +(x + 0.3).toFixed(2);
      let a = x,
        b = y;
      for (let step = 1; placed.some(([u, v]) => Math.hypot(u - a, v - b) < minGap) && step < 220; step++) {
        a = Math.round(x + Math.cos(step * 2.4) * (pinR * 0.58) * Math.sqrt(step));
        b = Math.round(y + Math.sin(step * 2.4) * (pinR * 0.58) * Math.sqrt(step));
        if (a < 22 || a > 678 || b < 22 || b > 678) {
          a = x;
          b = y;
        }
      }
      placed.push([a, b, x, y]);
      return { x, y, a, b, t, i };
    });

    const imgHalf = +(pinR * 0.72).toFixed(1);
    const imgSize = +(imgHalf * 2).toFixed(1);

    const confedCounts = { ALL: countries.length };
    for (const c of countries) confedCounts[c.confed] = (confedCounts[c.confed] || 0) + 1;
    const adminText = cleanAdminLabel(doc.adminLabelVi);

    map.innerHTML = `<div class="cup">
      <div class="cp-hero club-atlas-hero">
        <small>FOOTBALL HERITAGE · ${idxData.totalCountries || 211} QUỐC GIA · ${idxData.totalLeagues || 526} GIẢI ĐẤU · ${(idxData.totalClubs || 8400).toLocaleString('vi-VN')} CLB</small>
        <h2>Bản đồ câu lạc bộ thế giới</h2>
        <div class="atlas-controls-grid">
          <select id="atlasConfedSel" aria-label="Lọc theo liên đoàn châu lục">
            <option value="ALL" ${atlasState.confed === 'ALL' ? 'selected' : ''}>Tất cả liên đoàn (${confedCounts.ALL})</option>
            ${['AFC', 'UEFA', 'CAF', 'CONCACAF', 'CONMEBOL', 'OFC']
              .map((cf) => `<option value="${cf}" ${atlasState.confed === cf ? 'selected' : ''}>${cf} (${confedCounts[cf] || 0} quốc gia)</option>`)
              .join('')}
          </select>
          <input type="search" id="atlasCountrySearch" value="${esc(atlasState.countrySearch)}" placeholder="Tìm quốc gia…" aria-label="Tìm nhanh quốc gia" autocomplete="off">
          <select id="atlasCountrySel" aria-label="Chọn quốc gia xem bản đồ CLB">
            ${filteredCountries
              .map((c) => {
                const sub = c.hasNationalLeague ? `${c.leagueCount} giải · ${c.clubCount} CLB` : `Hệ thống Thụy Sĩ · ${c.clubCount} CLB`;
                const cLabel = c.code === 'UAE' || c.nameVi === c.code ? c.code : `${c.nameVi} (${c.code})`;
                return `<option value="${c.code}" ${c.code === doc.code ? 'selected' : ''}>${esc(cLabel)} — ${sub}</option>`;
              })
              .join('')}
          </select>
        </div>
        <div class="atlas-tier-stack">
          <div class="cp-line atlas-tiers" role="tablist" aria-label="Chọn hạng đấu">
            ${(doc.leagues || []).length > 1
              ? `<button type="button" data-tier="ALL" class="${atlasState.tier === 'ALL' ? 'on' : ''}">Tất cả hạng (${allCountryTeams})</button>`
              : ''}
            ${(doc.leagues || [])
              .map((lg) => `<button type="button" data-tier="${lg.tier}" class="${String(atlasState.tier) === String(lg.tier) || (doc.leagues.length === 1 && atlasState.tier === 'ALL') ? 'on' : ''}">Hạng ${lg.tier} · ${esc(lg.title)} (${lg.teams.length})</button>`)
              .join('')}
          </div>
          <div class="cp-line atlas-admin-row">
            <button type="button" class="on" data-admin-reset="1">🗺️ Địa giới Tỉnh/Bang (${doc.regions.length})</button>
          </div>
        </div>
        ${doc.specialNote ? `<div class="atlas-special-note">ℹ️ ${esc(doc.specialNote)}</div>` : ''}
      </div>

      <div class="fh-atlas">
        <div class="fh-map">
          ${controls}
          <div class="atlas-nation-pill">
            <img src="assets/fifa/flags/${esc(doc.code)}.webp" alt="" onerror="this.style.display='none'">
            <strong>${esc(doc.code === 'UAE' ? 'UAE' : doc.nameVi)}</strong>
          </div>
          <svg class="club-map-svg" viewBox="0 0 700 700" aria-label="Bản đồ CLB ${esc(doc.code === 'UAE' ? 'UAE' : doc.nameVi)}">
            <defs>
              <clipPath id="atlasPinClip"><circle r="${+(imgHalf * 1.04).toFixed(1)}"/></clipPath>
            </defs>
            ${archipelagoSvg}
            ${adminSvgPaths}
            ${marks.map(({ i, x, y }) => `<line class="atlas-leader" id="leader${i}" x1="${x}" y1="${y}" vector-effect="non-scaling-stroke" pointer-events="none"/>`).join('')}
            ${marks.map(({ t, i, a, b }) => {
              const realLogo = resolveClubCrestUrl(t);
              const crest = realLogo || monogramCrest(t.name, t.tierNo);
              return `<g data-xy="${[a, b, marks[i].x, marks[i].y]}" data-club="${i}" data-has-logo="${realLogo ? '1' : '0'}" transform="translate(${a} ${b})">
                <title>${esc(t.name)} · ${esc(t.leagueAbbr)} (${esc(t.region || '')})</title>
                <circle r="${pinR}"/>
                <image href="${esc(crest)}" x="${-imgHalf}" y="${-imgHalf}" width="${imgSize}" height="${imgSize}" preserveAspectRatio="xMidYMid meet" clip-path="url(#atlasPinClip)" data-club-idx="${i}"/>
              </g>`;
            }).join('')}
          </svg>
          <div id="fh-location"></div>
        </div>

        <div class="fh-clubs">
          <div class="atlas-club-filter">
            <input type="search" id="atlasClubSearch" value="${esc(atlasState.clubQuery)}" placeholder="Tìm trong ${currentTeams.length} CLB, giải đấu, sân nhà…" aria-label="Lọc câu lạc bộ">
            ${atlasState.regionFilter ? `<button type="button" id="atlasClearRegion" class="atlas-reg-chip" title="Bỏ lọc vùng">📍 ${esc(atlasState.regionFilter)} ✕</button>` : ''}
          </div>
          ${currentTeams.map((t, i) => {
            const crest = resolveClubCrestUrl(t) || monogramCrest(t.name, t.tierNo);
            return `<button type="button" data-club="${i}">
              <img loading="lazy" src="${esc(crest)}" alt="" data-club-idx="${i}">
              <span class="atlas-club-name">${esc(t.name)}</span>
              <b class="atlas-tier-tag t${t.tierNo}" title="${esc(t.leagueTitle)}">${esc(t.leagueAbbr)}</b>
            </button>`;
          }).join('')}
        </div>
      </div>

      <small>
        ${esc(doc.code === 'UAE' ? 'UAE' : doc.nameVi)}${adminText ? ` · ${esc(adminText)}` : ''}. Bấm vào từng vùng hành chính hoặc huy hiệu CLB trên bản đồ để xem chi tiết. Đường nối vàng chỉ vị trí tọa độ sân nhà gốc.
      </small>
    </div>`;

    bindAtlasEvents();
    map.querySelectorAll('image[data-club-idx], img[data-club-idx]').forEach((el) => {
      const idx = +el.dataset.clubIdx;
      const tm = currentTeams[idx];
      if (!tm) return;
      el.addEventListener('error', () => window.__fhClubCrestFallback(el, tm.name, tm.tierNo), { once: true });
    });
    zoom();
    applyClubListFilter();
    highlight();
  }

  function applyClubListFilter() {
    const q = normStr(atlasState.clubQuery);
    const regF = atlasState.regionFilter;
    for (const btn of map.querySelectorAll('.fh-clubs button[data-club]')) {
      const idx = +btn.dataset.club;
      const t = currentTeams[idx];
      if (!t) continue;
      const matchReg = !regF || t.region === regF;
      const matchQ = !q || normStr(`${t.name} ${t.leagueAbbr} ${t.leagueTitle} ${t.region} ${t.city} ${t.ground}`).includes(q);
      btn.hidden = !(matchReg && matchQ);
    }
    for (const g of map.querySelectorAll('svg g[data-club]')) {
      const idx = +g.dataset.club;
      const t = currentTeams[idx];
      if (!t) continue;
      const matchReg = !regF || t.region === regF;
      const matchQ = !q || normStr(`${t.name} ${t.leagueAbbr} ${t.leagueTitle} ${t.region} ${t.city} ${t.ground}`).includes(q);
      g.style.opacity = matchReg && matchQ ? '1' : '0.18';
    }
  }

  function bindAtlasEvents() {
    const confSel = map.querySelector('#atlasConfedSel');
    const cSearch = map.querySelector('#atlasCountrySearch');
    const cSel = map.querySelector('#atlasCountrySel');
    const clubSearch = map.querySelector('#atlasClubSearch');
    const clearReg = map.querySelector('#atlasClearRegion');

    if (confSel) {
      confSel.onchange = (e) => {
        atlasState.confed = e.target.value;
        atlasState.regionFilter = '';
        atlasState.clubQuery = '';
        const list = (window.ClubAtlasIndex?.countries || []).filter(
          (c) => atlasState.confed === 'ALL' || c.confed === atlasState.confed
        );
        if (list.length && !list.some((c) => c.code === atlasState.countryCode)) {
          atlasState.countryCode = list[0].code;
          atlasState.tier = 'ALL';
          atlasState.activeIdx = 0;
        }
        atlas();
      };
    }

    if (cSel) {
      cSel.onchange = (e) => {
        atlasState.countryCode = e.target.value;
        atlasState.tier = 'ALL';
        atlasState.regionFilter = '';
        atlasState.clubQuery = '';
        atlasState.activeIdx = 0;
        atlas();
      };
    }

    if (cSearch) {
      cSearch.oninput = (e) => {
        atlasState.countrySearch = e.target.value;
        const q = normStr(atlasState.countrySearch);
        const matches = (window.ClubAtlasIndex?.countries || []).filter(
          (c) =>
            (atlasState.confed === 'ALL' || c.confed === atlasState.confed) &&
            (!q || normStr(`${c.nameVi} ${c.nameEn} ${c.code} ${c.searchAlias || ''}`).includes(q))
        );
        if (cSel && matches.length) {
          cSel.innerHTML = matches
            .map((c) => {
              const sub = c.hasNationalLeague ? `${c.leagueCount} giải · ${c.clubCount} CLB` : `Hệ thống Thụy Sĩ · ${c.clubCount} CLB`;
              const cLabel = c.code === 'UAE' || c.nameVi === c.code ? c.code : `${c.nameVi} (${c.code})`;
              return `<option value="${c.code}" ${c.code === atlasState.countryCode ? 'selected' : ''}>${esc(cLabel)} — ${sub}</option>`;
            })
            .join('');
          const exact = matches.find(
            (c) => normStr(c.code) === q || normStr(c.nameVi) === q || normStr(c.nameEn) === q || (c.searchAlias && normStr(c.searchAlias) === q)
          );
          if (exact && exact.code !== atlasState.countryCode) {
            atlasState.countryCode = exact.code;
            atlasState.tier = 'ALL';
            atlasState.regionFilter = '';
            atlasState.clubQuery = '';
            atlasState.activeIdx = 0;
            atlas().then(() => {
              const ni = map.querySelector('#atlasCountrySearch');
              if (ni) {
                ni.focus();
                ni.setSelectionRange(ni.value.length, ni.value.length);
              }
            });
          }
        }
      };
      cSearch.onkeydown = (e) => {
        if (e.key === 'Enter' && cSel && cSel.options.length) {
          const picked = cSel.options[0].value;
          if (picked && picked !== atlasState.countryCode) {
            atlasState.countryCode = picked;
            atlasState.tier = 'ALL';
            atlasState.regionFilter = '';
            atlasState.clubQuery = '';
            atlasState.activeIdx = 0;
            atlas();
          }
        }
      };
    }

    if (clubSearch) {
      clubSearch.oninput = (e) => {
        atlasState.clubQuery = e.target.value;
        applyClubListFilter();
      };
    }

    if (clearReg) {
      clearReg.onclick = (e) => {
        e.stopPropagation();
        atlasState.regionFilter = '';
        atlas();
      };
    }

    map.onclick = pickClub;
  }

  function highlight() {
    if (!currentTeams.length) {
      const loc = map.querySelector('#fh-location');
      if (loc) loc.textContent = 'Chưa có dữ liệu câu lạc bộ cho lựa chọn này.';
      return;
    }
    const t = currentTeams[atlasState.activeIdx] || currentTeams[0];
    map.querySelectorAll('[data-province]').forEach((p) =>
      p.classList.toggle('on', p.dataset.province === (atlasState.regionFilter || t.region))
    );
    for (const el of map.querySelectorAll('[data-club]')) {
      el.classList.toggle('on', +el.dataset.club === atlasState.activeIdx);
    }
    const loc = map.querySelector('#fh-location');
    if (loc) {
      loc.innerHTML = `<strong>${esc(t.name)}</strong> · ${esc(getPlaceDisplay(t))} · ${esc(t.leagueTitle)} (${esc(t.leagueAbbr)}) · <a href="https://www.openstreetmap.org/?mlat=${t.ll[0]}&mlon=${t.ll[1]}#map=13/${t.ll.join('/')}" target="_blank" rel="noopener">Xem khu vực ↗</a>`;
    }
  }

  const VIE_TEAM_TO_VN_CLUB = {
    'vnm-namdinh': 'vn-club-nam-dinh',
    'vnm-cahn': 'vn-club-cahn',
    'vnm-hanoi': 'vn-club-hanoi-fc',
    'vnm-ninhbinh': 'vn-club-ninh-binh',
    'vnm-slna': 'vn-club-slna',
    'vnm-haiphong': 'vn-club-hai-phong',
    'vnm-thanhhoa': 'vn-club-thanh-hoa',
    'vnm-hatinh': 'vn-club-ha-tinh',
    'vnm-bacninh': 'vn-club-bac-ninh',
    'vnm-catphcm': 'vn-club-ca-tphcm',
    'vnm-danang': 'vn-club-da-nang',
    'vnm-hagl': 'vn-club-hagl',
    'vnm-viettel': 'vn-club-the-cong-viettel',
    'vnm-dongnai': 'vn-club-dong-nai',
    'vnm-becamex-hcmc': 'vn-club-becamex',
    'vnm-hcmc-fc': 'vn-club-tphcm',
    'vnm-vanhien': 'vn-club-van-hien',
    'vnm-binh-minh-sg': 'vn-club-binh-minh-sai-gon',
    'vnm-aurora-saigon': 'vn-club-aurora-saigon',
    'vnm-cand-pvf': 'vn-club-pvf-cand',
    'vnm-hungyen': 'vn-club-hung-yen',
    'vnm-phutho': 'vn-club-phu-tho',
    'vnm-thainguyen': 'vn-club-thai-nguyen',
    'vnm-hue': 'vn-club-hue',
    'vnm-quynhon': 'vn-club-binh-dinh',
    'vnm-khanhhoa': 'vn-club-khanh-hoa',
    'vnm-lamdong': 'vn-club-lam-dong',
    'vnm-longan': 'vn-club-long-an',
    'vnm-cantho': 'vn-club-can-tho',
    'vnm-quangninh': 'vn-club-quang-ninh',
    'vnm-daklak': 'vn-club-dak-lak',
    'vnm-quangngai': 'vn-club-quang-ngai',
    'vnm-vinhlong': 'vn-club-vinh-long',
    'vnm-tayninh': 'vn-club-tay-ninh',
    'vnm-phudong-bn': 'vn-club-phu-dong-bn',
    'vnm-pvf-acad': 'vn-club-pvf-acad',
    'vnm-mekong-ct': 'vn-club-mekong-ct',
    'vnm-tggd': 'vn-club-tggd',
    'vnm-tthl-hatinh': 'vn-club-tthl-tdtdtt-ha-tinh',
    'vnm-danang-b': 'vn-club-tre-da-nang',
    'vnm-cahn-b': 'vn-club-tre-cahn',
    'vnm-hanoi-b': 'vn-club-tre-ha-noi',
    'vnm-angiang': 'vn-club-an-giang',
    'vnm-binhdinh-hb': 'vn-club-binh-dinh-hb',
    'vnm-dongnai-hb': 'vn-club-dong-nai-hb',
    'vnm-dongthap': 'vn-club-dong-thap',
    'vnm-hanoi-bulls': 'vn-club-ha-noi-bulls',
    'vnm-hcm-united': 'vn-club-aurora-saigon',
    'vnm-stpfood-hcm': 'vn-club-stpfood-tp-hcm',
    'vnm-taymo-hanoi': 'vn-club-tay-mo-ha-noi',
    'vnm-tthl-khanhhoa': 'vn-club-trung-tam-hl-dttt-khanh-hoa',
    'vnm-tttt2-ninhbinh': 'vn-club-tttt-ii-ninh-binh',
    'vnm-vanxuan-dp': 'vn-club-van-xuan-dan-phuong'
  };

  function resolveVietnamClub2627Kits(team) {
    if (currentDoc?.code !== 'VIE' || !team) return null;
    const clubs = Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [];
    const targetId = team.vnClubId || VIE_TEAM_TO_VN_CLUB[team.teamId] || '';
    const tn = normStr(String(team.name || '').replace(/\b(fc|clb|club)\b/gi, ''));
    const vnClub = (targetId && clubs.find((c) => c.id === targetId))
      || clubs.find((c) => normStr(String(c.name || '').replace(/\b(fc|clb|club)\b/gi, '')) === tn);

    const resolvePhoto = (kit, fallbackPhoto) => {
      if (kit && typeof window.__getKitPhoto === 'function') {
        const p = window.__getKitPhoto(kit);
        if (p) return p;
      }
      return kit?.realPhoto || fallbackPhoto || '';
    };

    let homeItem = null;
    let awayItem = null;
    if (vnClub && Array.isArray(vnClub.kits) && vnClub.kits.length) {
      const kits26 = vnClub.kits.filter((k) => k.season === '26/27' || k.season === '2026' || k.year === 2026);
      const kits25 = vnClub.kits.filter((k) => k.season === '25/26' || k.season === '2025' || k.year === 2025);
      const hk = kits26.find((k) => /^Sân nhà$/i.test(k.type))
        || kits26.find((k) => /^Sân nhà/i.test(k.type))
        || kits25.find((k) => /^Sân nhà/i.test(k.type))
        || vnClub.kits.find((k) => /^Sân nhà/i.test(k.type));
      const ak = kits26.find((k) => /^Sân khách$/i.test(k.type))
        || kits26.find((k) => /^Sân khách/i.test(k.type))
        || kits26.find((k) => k.id !== hk?.id && /^Áo thứ ba/i.test(k.type))
        || kits25.find((k) => /^Sân khách/i.test(k.type))
        || vnClub.kits.find((k) => k.id !== hk?.id && /^Sân khách/i.test(k.type));

      if (hk) {
        homeItem = {
          id: hk.id,
          badge: `SÂN NHÀ · ${hk.season || hk.year}`,
          label: `Áo Sân Nhà (${hk.season || hk.year})`,
          brand: hk.brandName || 'Chính hãng CLB',
          photo: resolvePhoto(hk)
        };
      }
      if (ak) {
        const isThirdFallback = /^Áo thứ ba/i.test(ak.type);
        awayItem = {
          id: ak.id,
          badge: `${isThirdFallback ? 'SÂN KHÁCH / MẪU 2' : 'SÂN KHÁCH'} · ${ak.season || ak.year}`,
          label: `Áo Sân Khách (${ak.season || ak.year})`,
          brand: ak.brandName || 'Chính hãng CLB',
          photo: resolvePhoto(ak)
        };
      }
    } else if (team.kits2627) {
      if (team.kits2627.home) {
        const h = team.kits2627.home;
        homeItem = { id: h.id, badge: `SÂN NHÀ · ${h.season || '26/27'}`, label: h.label || 'Áo Sân Nhà 26/27', brand: h.brand || '', photo: h.photo };
      }
      if (team.kits2627.away) {
        const a = team.kits2627.away;
        awayItem = { id: a.id, badge: `SÂN KHÁCH · ${a.season || '26/27'}`, label: a.label || 'Áo Sân Khách 26/27', brand: a.brand || '', photo: a.photo };
      }
    }

    const list = [homeItem, awayItem].filter((x) => x && x.photo);
    return list.length ? list : null;
  }

  function clubDetails(team) {
    if (!team) return;
    const legacyInfo = window.MapClubs?.[team.teamId] || {};
    const liveRow = (window.TOURNAMENTS_INITIAL_DATA?.leagues || [])
      .filter((l) => l.id === team.leagueId || (!/(champions|europa|conference|libertadores|sudamericana|cup|world|euro|copa|afcon|asian|nations)/i.test(l.id) || /championship/i.test(l.id)))
      .flatMap((l) => l.groups || [])
      .flatMap((g) => g.rows || [])
      .find((r) => String(r.teamId) === String(team.teamId) || normStr(r.name || r.team) === normStr(team.name));
    const row = (team.season && Number(team.season.played) >= 1 ? team.season : null) || (liveRow && Number(liveRow.played) >= 1 ? liveRow : null);

    const wikiSlug = (team.wiki || legacyInfo.title || team.name || '').replaceAll(' ', '_');
    const link = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(wikiSlug);
    const dialog = document.createElement('dialog');
    dialog.className = 'cup cp-dialog club-sheet';
    dialog.tabIndex = -1;

    const crest = resolveClubCrestUrl(team) || monogramCrest(team.name, team.tierNo);
    const groundName = team.ground || legacyInfo.ground || 'Sân vận động địa phương';
    const founded = team.founded || legacyInfo.start || '';
    const original = legacyInfo.original || '';
    const rawTrophies = (Array.isArray(team.trophies) && team.trophies.length ? team.trophies : legacyInfo.trophies) || [];
    const trophies = rawTrophies.filter((x) => Array.isArray(x) && x[0] && Number(x[1]) >= 1);
    const regionType = team.regionType || 'Tỉnh / Vùng hành chính';
    const groundUrl = `https://www.openstreetmap.org/?mlat=${team.ll[0]}&mlon=${team.ll[1]}#map=13/${team.ll.join('/')}`;
    const record = row ? [row.won, row.drawn, row.lost].map((n) => Math.max(0, Number(n) || 0)) : [];
    const nationDisplay = currentDoc?.code === 'UAE' ? 'UAE' : (currentDoc?.nameVi || '');
    const vnKits2627 = resolveVietnamClub2627Kits(team);

    dialog.innerHTML = `<header class="club-head">
        <img loading="lazy" src="${esc(crest)}" alt="" onerror="window.__fhClubCrestFallback(this,'${esc(team.name).replace(/'/g, '')}',${team.tierNo})">
        <div>
          <small>${esc(nationDisplay)} · ${esc(team.leagueTitle)} (${esc(team.leagueAbbr)})</small>
          <h2>${esc(team.name)}</h2>
          ${founded ? `<span>Thành lập · ${esc(founded)}</span>` : ''}
        </div>
      </header>
      <div class="club-body">
        ${original && !/\d{4}$|Merger club/.test(original) ? `<div class="club-origin">Tên trước đây <b>${esc(original)}</b></div>` : ''}
        ${team.region ? `<div class="club-origin">${esc(regionType)} <b>${esc(team.region)}</b></div>` : ''}
        ${team.city && team.city !== team.region ? `<div class="club-origin">Đô thị / Khu vực <b>${esc(team.city)}</b></div>` : ''}
        <a class="club-ground" href="${groundUrl}" target="_blank" rel="noopener">
          <div>
            <small>SÂN NHÀ</small>
            <strong>${esc(groundName)}</strong>
            <small>${esc(getPlaceDisplay(team))}</small>
          </div>
          <span>Bản đồ ↗</span>
        </a>
        ${window.__findIconicStadium?.(groundName) ? `<button type="button" class="btn-ghost btn-xs" data-open-std-profile="${esc(groundName)}" style="width:100%;margin-top:6px;justify-content:center;">Xem hồ sơ Bách khoa Thánh địa SVĐ này →</button>` : ''}
        ${vnKits2627 ? `<div class="club-kits-2627">
          <h3>Áo đấu mùa giải 26/27</h3>
          <div class="club-kits-2627-grid">
            ${vnKits2627.map((item) => `
              <button type="button" class="club-kit-2627-card" data-open-vn-kit="${esc(item.id)}" title="Bấm để xem chi tiết &amp; phóng to mẫu áo">
                <span class="club-kit-2627-badge">${esc(item.badge)}</span>
                <div class="club-kit-2627-stage">
                  <img loading="lazy" src="${esc(item.photo)}" alt="${esc(team.name)} ${esc(item.label)}" />
                </div>
                <strong class="club-kit-2627-name">${esc(item.label)}</strong>
                <small class="club-kit-2627-brand">${esc(item.brand)}</small>
              </button>
            `).join('')}
          </div>
        </div>` : ''}
        ${row ? `<div class="club-form"><h3>Thành tích mùa giải hiện tại</h3>
          <div class="club-metrics">${[['Xếp hạng', '#' + row.rank], ['Điểm', row.points], ['Đã đấu', row.played]].map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>
          <div class="club-bar">${record.map((n) => `<i style="flex:${n}"></i>`).join('')}</div>
          <div class="club-key">${record.map((n, i) => `<span>${n} ${['thắng', 'hòa', 'thua'][i]}</span>`).join('')}</div>
        </div>` : ''}
        ${trophies.length ? `<h3>Danh hiệu tiêu biểu</h3>${trophies.map(([cup, n]) => `<div class="club-honor"><span>🏆 ${esc(cup === 'Premier League' ? 'Vô địch Anh' : cup)}</span><b>× ${n}</b></div>`).join('')}` : ''}
        <footer>
          <a href="${link}" target="_blank" rel="noopener">Hồ sơ Wikipedia ↗</a>
          <a href="${groundUrl}" target="_blank" rel="noopener">Tọa độ OpenStreetMap ↗</a>
        </footer>
      </div>`;

    document.body.append(dialog);
    dialog.onclose = () => dialog.remove();
    dialog.onclick = (e) => {
      const stdBtn = e.target.closest('[data-open-std-profile]');
      if (stdBtn) {
        const gName = stdBtn.dataset.openStdProfile;
        dialog.close();
        window.__openStadiumDetailById?.(gName);
        return;
      }
      const kitBtn = e.target.closest('[data-open-vn-kit]');
      if (kitBtn) {
        const kid = kitBtn.dataset.openVnKit;
        dialog.close();
        if (kid && typeof window.__openKitModalById === 'function') {
          window.__openKitModalById(kid);
        }
        return;
      }
      const r = dialog.getBoundingClientRect();
      if (
        e.target === dialog &&
        (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      ) {
        dialog.close();
      }
    };
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.focus({ preventScroll: true });
  }

  function pickClub(e) {
    const tierBtn = e.target.closest('button[data-tier]');
    if (tierBtn) {
      atlasState.tier = tierBtn.dataset.tier;
      atlasState.activeIdx = 0;
      atlas();
      return;
    }
    const adminResetBtn = e.target.closest('button[data-admin-reset]');
    if (adminResetBtn) {
      if (atlasState.regionFilter) {
        atlasState.regionFilter = '';
        atlas();
      }
      return;
    }
    const regionEl = e.target.closest('[data-province]');
    if (regionEl) {
      const prov = regionEl.dataset.province;
      atlasState.regionFilter = atlasState.regionFilter === prov ? '' : prov;
      const matching = currentTeams
        .map((t, i) => (t.region === prov ? `<button type="button" class="atlas-inline-club" data-club="${i}">${esc(t.name)} (${esc(t.leagueAbbr)})</button>` : ''))
        .filter(Boolean);
      map.querySelectorAll('[data-province]').forEach((p) => p.classList.toggle('on', p.dataset.province === atlasState.regionFilter));
      applyClubListFilter();
      const filterWrap = map.querySelector('.atlas-club-filter');
      if (filterWrap) {
        const oldChip = filterWrap.querySelector('#atlasClearRegion');
        if (oldChip) oldChip.remove();
        if (atlasState.regionFilter) {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.id = 'atlasClearRegion';
          chip.className = 'atlas-reg-chip';
          chip.textContent = `📍 ${atlasState.regionFilter} ✕`;
          chip.onclick = (ev) => {
            ev.stopPropagation();
            atlasState.regionFilter = '';
            chip.remove();
            map.querySelectorAll('[data-province]').forEach((p) => p.classList.remove('on'));
            applyClubListFilter();
            highlight();
          };
          filterWrap.append(chip);
        }
      }
      const loc = map.querySelector('#fh-location');
      if (loc) {
        loc.innerHTML = atlasState.regionFilter
          ? `<strong>📍 ${esc(prov)}</strong> (${matching.length} CLB) · ${matching.join(' ') || 'Chưa có CLB ở hạng đấu đang chọn'}`
          : '';
        if (!atlasState.regionFilter) highlight();
      }
      return;
    }
    const b = e.target.closest('[data-club]');
    if (!b) return;
    atlasState.activeIdx = +b.dataset.club;
    highlight();
    clubDetails(currentTeams[atlasState.activeIdx]);
  }

  const panel = document.createElement('div');
  if (mapRoot) mapRoot.append(panel);
  map = panel;

  function show(clubs, targetCountryCode) {
    mapObserver?.disconnect();
    window.clubMapSelected = clubs;
    if (targetCountryCode) {
      atlasState.countryCode = String(targetCountryCode).toUpperCase();
      atlasState.tier = 'ALL';
      atlasState.regionFilter = '';
      atlasState.clubQuery = '';
      atlasState.activeIdx = 0;
    }
    if (window.__kitRouter?.setSubParams) {
      window.__kitRouter.setSubParams('club-map', { map: clubs ? 'clubs' : '' }, true);
    }
    document.querySelectorAll('[data-map]').forEach((b) =>
      b.classList.toggle('active', !!mapRoot?.classList.contains('active') && (b.dataset.map === 'clubs') === clubs)
    );
    window.loadPanel(panel, clubs ? 'clubData' : 'worldData', () => {
      if (window.clubMapSelected === clubs) clubs ? atlas() : world();
    });
  }
  window.showFootballMap = show;
  if (mapRoot?.classList.contains('active')) show(window.__kitRouter?.getParams().get('map') === 'clubs');
})();
