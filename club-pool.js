// Resolve domestic membership before joining international results by team ID.
(() => {
  const norm = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]/g, '');
  const aliases = {};
  for (const pair of [
    'Inter Milan|Internazionale',
    'Ajax|Ajax Amsterdam',
    'Feyenoord|Feyenoord Rotterdam',
    'Atlético Mineiro|Atlético-MG',
    'Club América|América',
    'Los Angeles FC|LAFC',
    'Seattle Sounders|Seattle Sounders FC',
    'Al-Ahli Dubai|Shabab Al Ahli',
    'Estudiantes|Estudiantes de La Plata',
    'Olimpia|Club Olimpia',
    'Espérance de Tunis|Esperance Sportive de Tunis',
    'LDU Quito|Liga de Quito',
    'Al-Seeb|Al-Seeb Club',
    'Al-Muharraq|Al-Muharraq SC',
    'Nasaf Qarshi|FC Nasaf',
    'The Cong-Viettel FC|Thể Công - Viettel',
    'Cong An Ha Noi|Công An Hà Nội',
    'Adelaide United|Adelaide United FC',
    'Central Coast Mariners|Central Coast Mariners FC',
    'Western Sydney Wanderers|Western Sydney Wanderers FC',
    'Kuala Lumpur City|Kuala Lumpur City FC',
    'Lion City Sailors|Lion City Sailors FC',
  ]) {
    const [a, b] = pair.split('|');
    aliases[norm(a)] = norm(b);
  }
  const key = (n) => aliases[norm(n)] || norm(n);
  const country = {};
  for (const [code, list] of Object.entries({
    ALB: 'Egnatia',
    CZE: 'Jablonec',
    BUL: 'CSKA Sofia',
    GEO: 'Iberia 1999',
    AND: "Inter D'Escaldes",
    LVA: 'Riga FC',
    GIB: 'Lincoln Red Imps',
    LTU: 'Kauno Zalgiris',
    NZL: 'Auckland City',
    COL: 'Deportes Tolima|Atlético Junior',
    VEN: 'UCV FC|Caracas FC|Academia Puerto Cabello|Deportivo Táchira|Monagas|Metropolitanos',
    URU: 'Peñarol|Nacional|Boston River|Montevideo City Torque|Juventud|Defensor Sporting|Danubio|Racing Montevideo|Cerro Largo',
    KUW: 'Kuwait SC|Qadsia',
    BHR: 'Al-Khaldiya SC|Al-Muharraq SC',
    TKM: 'Arkadag FK',
    IRN: 'Gol Gohar Sirjan FC|Persepolis',
    QAT: 'Al-Rayyan SC',
    OMA: 'Al-Nahda Club|Al-Seeb Club',
    JOR: 'Al-Faisaly SC|Al-Hussein SC',
    HKG: 'Tai Po FC',
    CAM: 'Phnom Penh Crown FC|PKR Svay Rieng',
    EGY: 'Al Ahly|Zamalek|Pyramids FC',
    TUN: 'Esperance Sportive de Tunis|Club Africain|Club Sportif Sfaxien',
    ANG: 'Petro de Luanda|Wiliete SC|CD Primeiro de Agosto',
    MTN: 'FC Nouadhibou',
    ALG: 'MC Alger|CR Belouizdad|USM Alger',
    TAN: 'Young Africans|Simba SC|Azam FC|Singida Black Stars',
    MAR: 'Wydad AC|RSB Berkane|Maghreb As De Fès|Raja Casablanca|AS FAR',
    CMR: 'Colombe Sportiv Du Dja Et Lobo',
    SDN: 'Al Hilal Omdurman',
    GUI: 'Horoya',
    TOG: 'ASKO Kara',
    LBY: 'Al Ahli Tripoli',
    COD: 'AS Maniema Union|TP Mazembe',
    ZAM: 'Red Arrows',
    MOZ: 'Associação Black Bulls',
    MLI: 'Réal Bamako',
    CAN: 'Vancouver Whitecaps|Toronto FC|CF Montréal',
    CHN: 'Guangzhou FC',
    UAE: 'Sharjah',
    LBN: 'Al-Ahed',
    TJK: 'Istiklol',
    MAS: 'Kuala Lumpur City',
    BRA: 'Atlético Mineiro',
    SGP: 'Lion City Sailors',
    KSA: 'Al-Nassr|Al-Hilal|Al-Ahli',
    USA: 'Los Angeles FC',
    MEX: 'Club América',
    QAT: 'Al Sadd',
  }))
    for (const n of list.split('|')) country[key(n)] = code;
  const cups = {
    'uefa.champions': 'UCL',
    'uefa.europa': 'UEL',
    'uefa.europa.conf': 'UECL',
    'afc.champions': 'ACL_ELITE',
    'afc.cup': 'ACL2',
    'conmebol.libertadores': 'LIBERTADORES',
    'conmebol.sudamericana': 'SUDAMERICANA',
    'caf.champions': 'CAF',
    'concacaf.champions': 'CCC',
    'fifa.cwc': 'CWC',
  };
  const west =
    'KSA QAT UAE IRN UZB IRQ JOR OMA KUW BHR LBN SYR IND BAN TJK TKM KGZ MDV NEP PAK PLE YEM AFG SRI BHU'.split(
      ' ',
    );
  function build() {
    const by = {},
      ids = new Map(),
      names = new Map(),
      leagues = {},
      fifa = window.CupModel.by;
    const code = (x) => ({ VNM: 'VIE', MYS: 'MAS', SIN: 'SGP', IDN: 'IDN', GBR: 'ENG' })[x] || x;
    const cupFallbackCountry = {
      UEFA: 'ENG',
      CONMEBOL: 'URU',
      AFC: 'KSA',
      CAF: 'EGY',
      CONCACAF: 'MEX',
    };
    function add(t, c, league, cup, fallbackConf = '') {
      if (!t?.name) return;
      const n = key(t.name),
        id = String(t.teamId || ''),
        rawCc = code(country[n] || c || t.countryCode),
        cc = fifa[rawCc]?.confed ? rawCc : (fallbackConf && cupFallbackCountry[fallbackConf]) || rawCc;
      let a = ids.get(id) || names.get(cc + n) || (!c && names.get(n));
      if (!a) {
        const conf = fifa[cc]?.confed || fallbackConf;
        if (!conf) return;
        const pk = id ? 'c' + id : 'h' + cc + n;
        a = by[pk] = {
          id: pk,
          name: t.name,
          shortName: (t.short || n).toUpperCase().padEnd(3, 'X').slice(0, 3),
          logo: t.logo || window.CLUB_CHAMPION_LOGOS?.[t.name] || window.CLUB_LOGOS_MAP?.[t.name] || '',
          countryCode: cc || 'INT',
          confederation: conf,
          afcRegion: conf === 'AFC' ? (west.includes(cc) ? 'WEST' : 'EAST') : null,
          league: league || leagues[cc] || (fifa[cc] ? 'VĐQG ' + fifa[cc].name : cup || 'Cúp Châu Lục'),
          rank: league ? t.rank : null,
          base: t.elo || t.rating,
          defaultCups: [],
          titles: 0,
        };
        names.set(cc + n, a);
        names.set(n, a);
      }
      if (id) ids.set(id, a);
      if (cup && !a.defaultCups.includes(cup)) a.defaultCups.push(cup);
      return a;
    }
    const all = window.TOURNAMENTS_INITIAL_DATA.leagues;
    const rows = (x) => x.groups.flatMap((g) => g.rows);
    const matches = (x) => [...x.results, ...x.fixtures].flatMap((m) => [m.home, m.away]);
    const domestic = all.filter((x) => !x.id.match(/^(uefa|afc|caf|concacaf|conmebol|fifa)\./));
    const cc = (x) => code(x.id.slice(0, 3).toUpperCase());
    for (const x of domestic.filter((x) => /\.\d$/.test(x.id))) {
      leagues[cc(x)] ||= x.short;
      for (const t of [...rows(x), ...matches(x)]) add(t, cc(x), x.short);
    }
    for (const [k, x] of Object.entries({ ...window.LeaguePoints, ...window.LowerLeagues }))
      for (const t of x.teams) add(t, cc({ id: k }), x.title);
    for (const x of domestic) for (const t of [...rows(x), ...matches(x)]) add(t, cc(x));
    const cupConfByPrefix = (lid) =>
      ({ uefa: 'UEFA', afc: 'AFC', caf: 'CAF', concacaf: 'CONCACAF', conmebol: 'CONMEBOL', fifa: 'UEFA' })[
        String(lid || '').split('.')[0]
      ] || '';
    for (const x of all.filter(
      (x) =>
        cups[x.id] || ['uefa.super_cup', 'conmebol.recopa', 'caf.confed', 'concacaf.leagues.cup'].includes(x.id),
    ))
      for (const t of rows(x).length ? rows(x) : matches(x)) add(t, null, null, cups[x.id], cupConfByPrefix(x.id));
    for (const x of all.filter((x) => cups[x.id])) for (const t of matches(x)) add(t, null, null, cups[x.id], cupConfByPrefix(x.id));
    for (const [, tour, , , cc, w, r] of window.CHAMPIONS_HISTORY) {
      if (
        ![
          'ucl',
          'uel',
          'uecl',
          'acl',
          'acl2',
          'libertadores',
          'sudamericana',
          'cafcl',
          'concacafcl',
          'fcwc',
        ].includes(tour)
      )
        continue;
      const winner = cc === 'JOR' && w === 'Al-Faisaly' ? 'Al-Faisaly SC' : w;
      const a = names.get(code(cc) + key(winner)) || add({ name: winner }, cc);
      if (a) a.titles++;
      if (!names.has(key(r))) add({ name: r });
    }
    const boosts = {
      ENG: 210,
      ESP: 190,
      GER: 170,
      ITA: 175,
      FRA: 150,
      BRA: 160,
      ARG: 125,
      POR: 120,
      NED: 100,
      KSA: 120,
      JPN: 100,
      KOR: 100,
      MEX: 110,
      USA: 95,
      EGY: 110,
      MAR: 100,
    };
    for (const a of Object.values(by)) {
      const baseline = { UEFA: 1510, CONMEBOL: 1460, AFC: 1410, CAF: 1380, CONCACAF: 1380, OFC: 1300 }[
        a.confederation
      ];
      const lower =
        /Championship|Eerste Divisie|Primera Nacional|Expansión MX|I-League|Hạng [12]|League (One|Two)|S[eé]rie B|2\. Bundesliga|Ligue 2|LaLiga 2|Segunda/i.test(
          a.league,
        );
      const value =
        baseline +
        (boosts[a.countryCode] || 0) +
        (a.rank ? Math.max(-75, 170 - 13 * a.rank) : 45) +
        (a.defaultCups.length ? 55 : 0) +
        Math.min(130, 40 * a.titles) -
        (lower ? 280 : 0);
      a.rating = Math.min(2050, Math.max(1200, Math.round(+a.base || value)));
      a.stars = 1 + Math.round(((a.rating - 1200) / 850) * 8) / 2;
    }
    for (const a of Object.values(by)) {
      if (a.name === 'Internazionale') a.name = 'Inter Milan';
      a.baseName=a.name;
      a.name += ' ('+a.countryCode+')';
    }
    return by;
  }
  window.ClubPool = { build, norm };
})();
