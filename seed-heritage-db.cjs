'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const services = require('./local-services.cjs');
const db = require('./heritage-db.cjs');

const ROOT = __dirname;
const HOME_DIR = path.join(os.homedir(), '.footballheritage');

function readJsonSafe(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {}
  return fallback;
}

function createSandbox() {
  const dummyEl = () => ({
    innerHTML: '',
    textContent: '',
    style: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => true },
    addEventListener() {},
    querySelector: () => dummyEl(),
    querySelectorAll: () => [],
    appendChild() {},
    append() {},
    replaceChildren() {},
    setAttribute() {},
    getAttribute: () => '0 0 100 100'
  });
  const sandbox = {
    console,
    Date,
    Math,
    JSON,
    Number,
    String,
    Boolean,
    Array,
    Object,
    RegExp,
    Map,
    Set,
    Error,
    parseInt,
    parseFloat,
    encodeURIComponent,
    decodeURIComponent,
    setTimeout: () => 0,
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    location: { protocol: 'file:', search: '', href: 'http://localhost:8090/' },
    history: { replaceState() {}, pushState() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    innerHeight: 900,
    innerWidth: 1440,
    addEventListener() {},
    dispatchEvent() {},
    CustomEvent: function () {},
    Event: function () {},
    URL,
    URLSearchParams,
    updatePlayerNav() {},
    playerHonorLines: (x) => (Array.isArray(x) ? x : [])
  };
  sandbox.document = {
    documentElement: { dataset: {} },
    head: dummyEl(),
    body: dummyEl(),
    getElementById: () => dummyEl(),
    querySelector: () => dummyEl(),
    querySelectorAll: () => [],
    createElement: () => dummyEl(),
    createDocumentFragment: () => dummyEl(),
    addEventListener() {}
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  return vm.createContext(sandbox);
}

function loadJsFiles(ctx, files) {
  for (const file of files) {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full)) continue;
    vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: file });
  }
}

async function batchUpsert(client, table, columns, rows, jsonCols = new Set(), overwrite = false) {
  if (!rows.length) return 0;
  const colList = columns.join(', ');
  const chunkSize = Math.max(1, Math.floor(4000 / columns.length));
  let total = 0;
  const updateClause = overwrite
    ? 'ON CONFLICT (id) DO UPDATE SET ' + columns.filter((c) => c !== 'id').map((c) => `${c} = EXCLUDED.${c}`).join(', ')
    : 'ON CONFLICT (id) DO NOTHING';

  for (let start = 0; start < rows.length; start += chunkSize) {
    const chunk = rows.slice(start, start + chunkSize);
    const values = [];
    const valueGroups = chunk.map((row, rIdx) => {
      const base = rIdx * columns.length;
      const placeholders = columns.map((col, cIdx) => {
        const val = row[col];
        if (jsonCols.has(col)) {
          values.push(JSON.stringify(val ?? null));
          return `$${base + cIdx + 1}::jsonb`;
        }
        values.push(val);
        return `$${base + cIdx + 1}`;
      });
      return `(${placeholders.join(', ')})`;
    });
    const sql = `INSERT INTO ${table} (${colList}) VALUES ${valueGroups.join(', ')} ${updateClause}`;
    await client.query(sql, values);
    total += chunk.length;
  }
  return total;
}

// Step 1: Báo lỗi, góp ý, đánh giá cộng đồng & thống kê truy cập
async function seedStep1(client, overwrite = false) {
  const reports = readJsonSafe(path.join(ROOT, 'feedback-reports.json'), []);
  const updates = readJsonSafe(path.join(HOME_DIR, 'updates.json'), {});
  const fbStatus = updates.feedback || {};
  const fbCompleted = updates.completed || {};

  const fbRows = reports.filter((r) => r && r.id && r.message).map((r) => ({
    id: String(r.id),
    category: String(r.category || 'general'),
    url: String(r.url || ''),
    message: String(r.message),
    source: String(r.source || ''),
    sender: String(r.sender || ''),
    status: String(fbStatus[r.id] || r.status || 'new'),
    completed_at: fbCompleted[r.id] ? Number(fbCompleted[r.id]) : null,
    created_at: r.createdAt || new Date().toISOString()
  }));
  await batchUpsert(
    client,
    'feedback_reports',
    ['id', 'category', 'url', 'message', 'source', 'sender', 'status', 'completed_at', 'created_at'],
    fbRows,
    new Set(),
    overwrite
  );

  const comm = readJsonSafe(path.join(ROOT, 'community-state.json'), { ratings: {}, closets: {} });
  const ratingRows = [];
  for (const [kitId, r] of Object.entries(comm.ratings || {})) {
    if (!r || typeof r !== 'object') continue;
    ratingRows.push({
      id: kitId,
      sum: Number(r.sum) || 0,
      cnt: Number(r.cnt) || 0,
      tiers: r.tiers || {},
      top_tier: String(r.topTier || '')
    });
    for (const [userKey, vote] of Object.entries(r.users || {})) {
      await client.query(
        `INSERT INTO community_votes (kit_id, user_key, stars, tier)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (kit_id, user_key) DO NOTHING`,
        [kitId, userKey, Number(vote.stars) || 5, String(vote.tier || '')]
      );
    }
  }
  await batchUpsert(client, 'community_ratings', ['id', 'sum', 'cnt', 'tiers', 'top_tier'], ratingRows, new Set(['tiers']), overwrite);

  const closetRows = Object.entries(comm.closets || {}).map(([userKey, c]) => ({
    id: userKey,
    user_name: 'collector',
    owned: Array.isArray(c?.owned) ? c.owned : [],
    wishlist: Array.isArray(c?.wishlist) ? c.wishlist : []
  }));
  await batchUpsert(client, 'community_closets', ['id', 'user_name', 'owned', 'wishlist'], closetRows, new Set(['owned', 'wishlist']), overwrite);

  const traffic = readJsonSafe(path.join(HOME_DIR, 'traffic.json'), {});
  const trafficRows = [];
  for (const [visitDate, viewsObj] of Object.entries(traffic || {})) {
    if (!viewsObj || typeof viewsObj !== 'object') continue;
    for (const [viewName, count] of Object.entries(viewsObj)) {
      if (Number(count) > 0) {
        trafficRows.push({
          id: `${visitDate}|${viewName}`,
          visit_date: visitDate,
          view_name: viewName,
          views: Number(count)
        });
      }
    }
  }
  await batchUpsert(client, 'traffic_daily', ['id', 'visit_date', 'view_name', 'views'], trafficRows, new Set(), overwrite);

  return {
    feedback: fbRows.length,
    communityRatings: ratingRows.length,
    communityClosets: closetRows.length,
    traffic: trafficRows.length
  };
}

// Step 2: ĐTQG, CLB, cầu thủ, đội hình & đối đầu H2H
async function seedStep2(client, ctx, overwrite = false) {
  const countries = vm.runInContext('COUNTRIES_DATA', ctx);
  const teamInfo = ctx.FIFA_TEAM_INFO || {};
  const fifaMen = ctx.FIFA_INITIAL_DATA?.men?.teams || [];
  const rankMap = new Map(fifaMen.map((t) => [t.code, t]));

  const seenFifa = new Set();
  const nationRows = [];
  countries.forEach((c, idx) => {
    let code = String(c.fifaCode || c.federationCode || c.id.replace(/^fifa-/, '')).toUpperCase().slice(0, 3);
    if (seenFifa.has(code)) code = (code.slice(0, 2) + idx).slice(0, 4);
    seenFifa.add(code);
    const rk = rankMap.get(code);
    nationRows.push({
      id: String(c.id),
      fifa_code: code,
      name: String(c.name || code),
      name_en: String(c.nameEn || rk?.nameEn || ''),
      flag: String(c.flag || ''),
      confed: String(c.confed || rk?.confed || ''),
      fifa_rank: Number(c.fifaRank || rk?.rank || 999),
      federation_code: String(c.federationCode || code),
      federation_name: String(c.federationName || ''),
      federation_crest: String(c.federationCrest || ''),
      nickname: String(c.nickname || ''),
      honors: String(c.honors || ''),
      brand_2026: String(c.brand2026 || ''),
      featured: Boolean(c.featured),
      description: String(c.desc || ''),
      sort_order: idx,
      team_info: teamInfo[code] || {}
    });
  });
  await batchUpsert(
    client,
    'nations',
    ['id', 'fifa_code', 'name', 'name_en', 'flag', 'confed', 'fifa_rank', 'federation_code', 'federation_name', 'federation_crest', 'nickname', 'honors', 'brand_2026', 'featured', 'description', 'sort_order', 'team_info'],
    nationRows,
    new Set(['team_info']),
    overwrite
  );

  // Merge clubs from MapClubs, ClubCities, VNMap, TOURNAMENTS_INITIAL_DATA, ClubPlayers, TOURNAMENT_SQUADS_DATA
  const mapClubs = ctx.MapClubs || {};
  const clubCities = { ...(ctx.ClubCities || {}), ...(ctx.VNMap?.clubs || {}) };
  const tourLeagues = ctx.TOURNAMENTS_INITIAL_DATA?.leagues || [];
  const tourSquads = ctx.TOURNAMENT_SQUADS_DATA || {};
  const clubPlayers = ctx.ClubPlayers || {};
  const clubMap = new Map();

  function ensureClub(id) {
    const key = String(id);
    if (!clubMap.has(key)) {
      clubMap.set(key, {
        id: key,
        name: '',
        short_name: '',
        country_code: key.startsWith('vnm-') ? 'VIE' : '',
        city: String(clubCities[key] || ''),
        ground: '',
        founded: '',
        original_name: '',
        logo: '',
        league_id: '',
        trophies: [],
        extra: {}
      });
    }
    return clubMap.get(key);
  }

  for (const [id, mc] of Object.entries(mapClubs)) {
    const c = ensureClub(id);
    c.name = mc.title || c.name;
    c.ground = mc.ground || c.ground;
    c.founded = mc.start || c.founded;
    c.original_name = mc.original || '';
    c.trophies = Array.isArray(mc.trophies) ? mc.trophies : [];
  }
  for (const lg of tourLeagues) {
    for (const grp of lg.groups || []) {
      for (const row of grp.rows || []) {
        if (!row.teamId) continue;
        const c = ensureClub(row.teamId);
        if (!c.name) c.name = row.name || '';
        if (!c.short_name) c.short_name = row.short || '';
        if (!c.country_code) c.country_code = row.countryCode || '';
        if (!c.logo) c.logo = row.logo || '';
        if (!c.league_id) c.league_id = lg.id || '';
      }
    }
    for (const m of [...(lg.results || []), ...(lg.fixtures || [])]) {
      for (const side of [m.home, m.away]) {
        if (!side?.teamId) continue;
        const c = ensureClub(side.teamId);
        if (!c.name) c.name = side.name || '';
        if (!c.short_name) c.short_name = side.short || '';
        if (!c.country_code) c.country_code = side.countryCode || '';
        if (!c.logo) c.logo = side.logo || '';
        if (!c.league_id) c.league_id = lg.id || '';
      }
    }
  }
  for (const [id, ts] of Object.entries(tourSquads)) {
    const c = ensureClub(id);
    if (!c.ground && ts.st) c.ground = ts.st;
  }
  for (const id of Object.keys(clubPlayers)) {
    const c = ensureClub(id);
    if (!c.name) c.name = `Club #${id}`;
  }
  // Merge all 211-country Club Atlas teams (Tier 1, Tier 2, Tier 3/4 + exact 16/12/2026 Admin-1 regions)
  const atlasDir = path.join(ROOT, 'assets', 'data', 'club-atlas');
  if (fs.existsSync(atlasDir)) {
    for (const fn of fs.readdirSync(atlasDir)) {
      if (!fn.endsWith('.json')) continue;
      const doc = readJsonSafe(path.join(atlasDir, fn), null);
      if (!doc || !Array.isArray(doc.leagues)) continue;
      for (const lg of doc.leagues) {
        for (const t of lg.teams || []) {
          if (!t.teamId) continue;
          const c = ensureClub(t.teamId);
          if (!c.name || c.name.startsWith('Club #')) c.name = t.name || c.name;
          c.country_code = doc.code || c.country_code;
          const locLabel = t.region && t.city && t.city !== t.region ? `${t.city} · ${t.region}` : (t.region || t.city || '');
          if (locLabel) c.city = locLabel;
          if (!c.ground && t.ground) c.ground = t.ground;
          if (!c.founded && t.founded) c.founded = String(t.founded);
          if (!c.original_name && t.original) c.original_name = t.original;
          if (!c.logo && t.logo) c.logo = t.logo;
          if (!c.league_id) c.league_id = lg.id || '';
          if (Array.isArray(t.trophies) && t.trophies.length) c.trophies = t.trophies;
          c.extra = {
            ...(c.extra || {}),
            ll: t.ll,
            region: t.region || '',
            regionTypeVi: t.regionType || t.regionTypeVi || '',
            tier: lg.tier,
            leagueTitle: lg.title || '',
            wiki: t.wiki || '',
            ...(t.season && Number(t.season.played) >= 1 ? { season: t.season } : {})
          };
        }
      }
    }
  }
  for (const c of clubMap.values()) {
    if (!c.name) c.name = `CLB ${c.id}`;
  }
  const clubRows = [...clubMap.values()];
  await batchUpsert(
    client,
    'clubs',
    ['id', 'name', 'short_name', 'country_code', 'city', 'ground', 'founded', 'original_name', 'logo', 'league_id', 'trophies', 'extra'],
    clubRows,
    new Set(['trophies', 'extra']),
    overwrite
  );
  if (overwrite && clubRows.length) {
    await client.query(`DELETE FROM clubs WHERE NOT (id = ANY($1::text[]))`, [clubRows.map((r) => r.id)]);
  }

  // Players: Legends + Award Profiles + Stats Profiles
  const playerMap = new Map();
  function addPlayer(p, category, order) {
    if (!p || !p.id || playerMap.has(p.id)) return;
    const clubsText = Array.isArray(p.clubs) ? p.clubs.map((c) => c.name || c[0]).filter(Boolean).join(' · ') : '';
    playerMap.set(p.id, {
      id: String(p.id),
      name: String(p.name || p.id),
      full_name: String(p.fullName || p.name || ''),
      country_code: String(p.countryCode || p.code || ''),
      country_vi: String(p.countryVi || ''),
      pos: String(p.pos || ''),
      pos_vi: String(p.posVi || ''),
      era: String(p.era || ''),
      shirt_number: String(p.shirtNumber || ''),
      ballon_dor: Number(p.ballonDor) || 0,
      club_summary: clubsText,
      category,
      sort_order: order,
      data: p
    });
  }
  (ctx.LEGENDS_DATA || []).forEach((p, i) => addPlayer(p, 'legend', i));
  let pOrder = 1000;
  for (const p of [...(ctx.BALLONDOR_EXTRA_PROFILES || []), ...(ctx.PUSKAS_EXTRA_PROFILES || []), ...Object.values(ctx.EXTRA_AWARD_PROFILES || {})]) {
    addPlayer(p, 'award', pOrder++);
  }
  for (const p of Object.values(ctx.STATS_EXTRA_PROFILES || {})) {
    addPlayer(p, 'stats', pOrder++);
  }
  const pBios = ctx.PlayerBios || {};
  const bExtra = ctx.BioExtra || {};
  const countryViByCode = new Map(nationRows.map((n) => [n.fifa_code, n.name]));
  for (const [code, team] of Object.entries(ctx.CUP_NATIONAL || {})) {
    (team.players || []).forEach(([name, role, pos, , pid], j) => {
      const key = pid ? `n${pid}-${code}` : `${code}-${j}`;
      if (playerMap.has(key)) return;
      const [slug, born, club, espn, height, weight] = pBios[pid] || [];
      const more = bExtra[pid] || bExtra[key] || {};
      const espnUrl = espn ? `https://a.espncdn.com/i/headshots/soccer/players/full/${espn}.png` : '';
      const photo = more.photo || more.altPhoto || espnUrl || '';
      playerMap.set(key, {
        id: key,
        name: String(name || key),
        full_name: String(name || ''),
        country_code: code,
        country_vi: String(countryViByCode.get(code) || code),
        pos: String(pos || ''),
        pos_vi: String(role || pos || ''),
        era: '2026',
        shirt_number: '',
        ballon_dor: 0,
        club_summary: String(club || ''),
        category: 'album',
        sort_order: pOrder++,
        data: {
          id: key,
          nftId: pid || null,
          slug: slug || '',
          born: born || '',
          club: club || '',
          height: height || more.height || null,
          weight: weight || more.weight || null,
          foot: more.foot || null,
          ovr: more.ovr || null,
          ntFallback: more.ntFallback || null,
          photo,
          wiki: more.wiki || '',
        },
      });
    });
  }
  const playerRows = [...playerMap.values()];
  await batchUpsert(
    client,
    'players',
    ['id', 'name', 'full_name', 'country_code', 'country_vi', 'pos', 'pos_vi', 'era', 'shirt_number', 'ballon_dor', 'club_summary', 'category', 'sort_order', 'data'],
    playerRows,
    new Set(['data']),
    overwrite
  );

  // Club Squads (ClubPlayers 2.65 MB + TOURNAMENT_SQUADS_DATA)
  const squadClubIds = new Set([...Object.keys(clubPlayers), ...Object.keys(tourSquads)]);
  const clubSquadRows = [];
  for (const id of squadClubIds) {
    const cp = Array.isArray(clubPlayers[id]) ? clubPlayers[id] : [];
    const ts = tourSquads[id] || {};
    const tsq = Array.isArray(ts.sq) ? ts.sq : [];
    const clubObj = clubMap.get(String(id));
    clubSquadRows.push({
      id: String(id),
      club_name: clubObj?.name || `Club #${id}`,
      stadium: String(ts.st || clubObj?.ground || ''),
      form: ts.fm || {},
      players: cp,
      tournament_players: tsq,
      player_count: cp.length || tsq.length
    });
  }
  await batchUpsert(
    client,
    'club_squads',
    ['id', 'club_name', 'stadium', 'form', 'players', 'tournament_players', 'player_count'],
    clubSquadRows,
    new Set(['form', 'players', 'tournament_players']),
    overwrite
  );

  // National Squads (CareerSquads 7.38 MB + CUP_NATIONAL + WC_SQUADS_HISTORY)
  const natSquadRows = [];
  for (const [key, val] of Object.entries(ctx.CareerSquads || {})) {
    const m = /^([A-Z]{3})(\d{4})$/.exec(key);
    if (!m || !Array.isArray(val?.players)) continue;
    natSquadRows.push({
      id: key,
      fifa_code: m[1],
      year: Number(m[2]),
      kind: 'career',
      source_url: String(val.url || ''),
      players: val.players,
      player_count: val.players.length
    });
  }
  for (const [code, val] of Object.entries(ctx.CUP_NATIONAL || {})) {
    if (!Array.isArray(val?.players)) continue;
    natSquadRows.push({
      id: `NT2026-${code}`,
      fifa_code: code,
      year: 2026,
      kind: 'national_2026',
      source_url: String(val.url || ''),
      players: val.players,
      player_count: val.players.length
    });
  }
  for (const [yearStr, teamsObj] of Object.entries(ctx.WC_SQUADS_HISTORY || {})) {
    const yr = Number(yearStr);
    if (!yr || !teamsObj || typeof teamsObj !== 'object') continue;
    for (const [code, sq] of Object.entries(teamsObj)) {
      const players = Array.isArray(sq) ? sq : Array.isArray(sq?.players) ? sq.players : [];
      if (!players.length) continue;
      natSquadRows.push({
        id: `WC-${yr}-${code}`,
        fifa_code: code,
        year: yr,
        kind: 'wc_history',
        source_url: 'FIFA World Cup Archive',
        players,
        player_count: players.length
      });
    }
  }
  await batchUpsert(
    client,
    'national_squads',
    ['id', 'fifa_code', 'year', 'kind', 'source_url', 'players', 'player_count'],
    natSquadRows,
    new Set(['players']),
    overwrite
  );

  // Nation H2H (nation-h2h-data.js 4.05 MB — 46,996 matches)
  const h2h = ctx.NATION_H2H || {};
  if (h2h.pairs) {
    await batchUpsert(
      client,
      'nation_h2h_meta',
      ['id', 'first_date', 'last_date', 'total', 'tournaments'],
      [{
        id: 'meta',
        first_date: String(h2h.first || '1872-11-30'),
        last_date: String(h2h.last || '2026-11-17'),
        total: Number(h2h.total || 0),
        tournaments: h2h.tournaments || []
      }],
      new Set(['tournaments']),
      overwrite
    );
    const pairRows = Object.entries(h2h.pairs).map(([pairKey, matches]) => {
      const [a, b] = pairKey.split('|');
      return {
        id: pairKey,
        team_a: a || '',
        team_b: b || '',
        match_count: Array.isArray(matches) ? matches.length : 0,
        last_date: Array.isArray(matches) && matches[0]?.[0] ? String(matches[0][0]) : '',
        matches: Array.isArray(matches) ? matches : []
      };
    });
    await batchUpsert(
      client,
      'nation_h2h_pairs',
      ['id', 'team_a', 'team_b', 'match_count', 'last_date', 'matches'],
      pairRows,
      new Set(['matches']),
      overwrite
    );
  }

  return {
    nations: nationRows.length,
    clubs: clubRows.length,
    players: playerRows.length,
    clubSquads: clubSquadRows.length,
    nationalSquads: natSquadRows.length,
    h2hPairs: Object.keys(h2h.pairs || {}).length
  };
}

// Step 3: Toàn bộ áo đấu (ĐTQG + CLB Quốc tế + CLB Việt Nam), sân vận động (18) và bóng thi đấu (16)
async function seedStep3(client, ctx, overwrite = false) {
  const countries = [
    ...vm.runInContext('COUNTRIES_DATA', ctx),
    ...(Array.isArray(ctx.CLUB_KITS_CLUBS) ? ctx.CLUB_KITS_CLUBS : []),
    ...(Array.isArray(ctx.VN_CLUB_KITS_CLUBS) ? ctx.VN_CLUB_KITS_CLUBS : [])
  ];
  const customPhotos = readJsonSafe(path.join(ROOT, 'assets', 'real-photos', 'custom-map.json'), {});
  const studioMap = ctx.STUDIO_DARK_MAP || {};
  const kitRows = [];
  const seenKitIds = new Set();
  let order = 0;

  for (const c of countries) {
    const fifaCode = String(c.fifaCode || c.federationCode || c.id.replace(/^fifa-/, '')).toUpperCase().slice(0, 3);
    for (const k of c.kits || []) {
      if (!k || !k.id || seenKitIds.has(k.id)) continue;
      seenKitIds.add(k.id);
      const {
        id, year, title, type, tournament, brandName, primary, secondary, accent, shorts,
        legendName, legendNumber, realPhoto, isChampionKit, championEditionId, story,
        countryId, countryName, confed, ...rest
      } = k;
      const rawPhoto = String(realPhoto || '');
      const rawClean = rawPhoto ? rawPhoto.split('?')[0] : '';
      const resolvedStudio = String(
        studioMap['id:' + id] ||
        (rawClean && studioMap[rawClean]) ||
        (rawPhoto && studioMap[rawPhoto]) ||
        ''
      );
      kitRows.push({
        id: String(id),
        country_id: String(c.id),
        fifa_code: String(k.fifaCode || fifaCode),
        country_name: String(c.name || countryName || ''),
        confed: String(c.confed || confed || ''),
        year: Number(year) || 2026,
        title: String(title || '').replace(/\(([^()]+) \(Cổ điển\)\)/g, '($1 · Cổ điển)'),
        kit_type: String(type || 'Sân nhà'),
        tournament: String(tournament || ''),
        brand_name: String(brandName || '').replace(' (Cổ điển)', ' · Cổ điển'),
        primary_color: String(primary || '#1E293B'),
        secondary_color: String(secondary || '#FFFFFF'),
        accent_color: String(accent || '#F5C451'),
        shorts_color: String(shorts || '#0F172A'),
        legend_name: String(legendName || ''),
        legend_number: String(legendNumber || ''),
        real_photo: rawPhoto,
        studio_photo: resolvedStudio,
        custom_photo: String(customPhotos[id] || ''),
        status: k.qualityHidden ? 'hidden' : 'active',
        is_champion: Boolean(isChampionKit),
        champion_edition_id: String(championEditionId || ''),
        story: String(story || ''),
        sort_order: order++,
        data: rest
      });
    }
  }
  await batchUpsert(
    client,
    'kits',
    [
      'id', 'country_id', 'fifa_code', 'country_name', 'confed', 'year', 'title',
      'kit_type', 'tournament', 'brand_name', 'primary_color', 'secondary_color',
      'accent_color', 'shorts_color', 'legend_name', 'legend_number', 'real_photo',
      'studio_photo', 'custom_photo', 'status', 'is_champion', 'champion_edition_id', 'story', 'sort_order', 'data'
    ],
    kitRows,
    new Set(['data']),
    overwrite
  );
  if (overwrite && kitRows.length > 2199) {
    await client.query(`DELETE FROM kits WHERE NOT (id = ANY($1::text[]))`, [kitRows.map((r) => r.id)]);
  }
  // Preserve any admin-approved global_kit_photos into kits.custom_photo and mark active
  await client.query(
    `UPDATE kits k SET custom_photo = g.photo_url, status = 'active' FROM global_kit_photos g WHERE k.id = g.kit_id AND k.custom_photo = '' AND g.photo_url <> ''`
  );

  const studioMapRows = Object.entries(studioMap)
    .filter(([k, v]) => k && v)
    .map(([k, v]) => ({ id: String(k), cutout_path: String(v) }));
  await batchUpsert(
    client,
    'studio_photo_map',
    ['id', 'cutout_path'],
    studioMapRows,
    new Set(),
    overwrite
  );
  if (overwrite && studioMapRows.length) {
    await client.query(`DELETE FROM studio_photo_map WHERE NOT (id = ANY($1::text[]))`, [studioMapRows.map((r) => r.id)]);
  }

  const sponsorRows = (ctx.SPONSORS_ENCYCLOPEDIA || []).map((s, idx) => ({
    id: String(s.id),
    name: String(s.name || s.id),
    aliases: Array.isArray(s.aliases) ? s.aliases : [],
    category: String(s.category || 'global'),
    country: String(s.country || ''),
    country_code: String(s.countryCode || ''),
    founded: Number(s.founded) || 1900,
    founder: String(s.founder || ''),
    hq: String(s.hq || ''),
    tagline: String(s.tagline || ''),
    accent: String(s.accent || '#ffffff'),
    origin: String(s.origin || ''),
    evolution: String(s.evolution || ''),
    iconic: String(s.iconic || ''),
    milestones: Array.isArray(s.milestones) ? s.milestones : [],
    sort_order: idx
  }));
  await batchUpsert(
    client,
    'kit_sponsors',
    ['id', 'name', 'aliases', 'category', 'country', 'country_code', 'founded', 'founder', 'hq', 'tagline', 'accent', 'origin', 'evolution', 'iconic', 'milestones', 'sort_order'],
    sponsorRows,
    new Set(['aliases', 'milestones']),
    overwrite
  );
  if (overwrite && sponsorRows.length) {
    await client.query(`DELETE FROM kit_sponsors WHERE NOT (id = ANY($1::text[]))`, [sponsorRows.map((r) => r.id)]);
  }

  const stadiumSource = (Array.isArray(ctx.STADIUMS_DATA) && ctx.STADIUMS_DATA.length) ? ctx.STADIUMS_DATA : (ctx.HERITAGE_STADIUMS || []);
  const stadiumRows = stadiumSource.map((s, idx) => ({
    id: String(s.id),
    name: String(s.name),
    city: String(s.city || ''),
    country_code: String(s.code || ''),
    confed: String(s.confed || ''),
    opened: Number(s.opened) || 1900,
    renovated: String(s.renovated || ''),
    capacity_num: Number(s.capacityNum) || 0,
    capacity: String(s.capacity || ''),
    record_attendance: String(s.recordAttendance || ''),
    home_teams: String(s.homeTeams || ''),
    pitch_size: String(s.pitchSize || '105m × 68m'),
    architect: String(s.architect || ''),
    lat: Number.isFinite(s.lat) ? Number(s.lat) : null,
    lon: Number.isFinite(s.lon) ? Number(s.lon) : null,
    img: String(s.img || ''),
    finals: Array.isArray(s.finals) ? s.finals : [],
    detail: String(s.detail || ''),
    sort_order: idx
  }));
  await batchUpsert(
    client,
    'stadiums',
    ['id', 'name', 'city', 'country_code', 'confed', 'opened', 'renovated', 'capacity_num', 'capacity', 'record_attendance', 'home_teams', 'pitch_size', 'architect', 'lat', 'lon', 'img', 'finals', 'detail', 'sort_order'],
    stadiumRows,
    new Set(['finals']),
    overwrite
  );

  const ballRows = (ctx.HERITAGE_BALLS || []).map((b) => ({
    id: String(b.id),
    year: Number(b.year) || 2026,
    name: String(b.name),
    brand: String(b.brand || 'Adidas'),
    tournament: String(b.tour || ''),
    panels: String(b.panels || ''),
    weight: String(b.weight || ''),
    final_match: String(b.finalMatch || ''),
    img: String(b.img || ''),
    story: String(b.story || ''),
    detail: String(b.detail || '')
  }));
  await batchUpsert(
    client,
    'match_balls',
    ['id', 'year', 'name', 'brand', 'tournament', 'panels', 'weight', 'final_match', 'img', 'story', 'detail'],
    ballRows,
    new Set(),
    overwrite
  );

  const hiddenKits = kitRows.filter((r) => r.status === 'hidden').length;
  return {
    kits: kitRows.length,
    activeKits: kitRows.length - hiddenKits,
    hiddenKits,
    studioPhotos: studioMapRows.length,
    kitSponsors: sponsorRows.length,
    stadiums: stadiumRows.length,
    balls: ballRows.length
  };
}

// Step 4: Lịch đấu, BXH, lịch sử giải đấu và giải thưởng
async function seedStep4(client, ctx, overwrite = false) {
  const tourInit = ctx.TOURNAMENTS_INITIAL_DATA || {};
  const tourRows = (tourInit.leagues || []).map((lg, idx) => ({
    id: String(lg.id),
    name: String(lg.name || lg.id),
    short_name: String(lg.short || ''),
    category: String(lg.cat || ''),
    region: String(lg.region || ''),
    status: String(lg.status || ''),
    logo: String(lg.logo || ''),
    sort_order: idx,
    groups: lg.groups || [],
    results: lg.results || [],
    fixtures: lg.fixtures || [],
    synced_at: tourInit.syncedAt || new Date().toISOString()
  }));
  await batchUpsert(
    client,
    'tournaments',
    ['id', 'name', 'short_name', 'category', 'region', 'status', 'logo', 'sort_order', 'groups', 'results', 'fixtures', 'synced_at'],
    tourRows,
    new Set(['groups', 'results', 'fixtures']),
    overwrite
  );

  // Sports snapshots (FIFA rankings, Stats leaders, WC & Continental archives, FC Honours, Stats seasons/all-time)
  const fifaCache = readJsonSafe(path.join(ROOT, 'fifa-rankings-cache.json'), ctx.FIFA_INITIAL_DATA || {});
  const leadersCache = readJsonSafe(path.join(ROOT, 'stats-leaders-cache.json'), {});
  const snapshots = [
    { id: 'fifa-rankings', label: 'Bảng xếp hạng FIFA Nam & Nữ', payload: fifaCache },
    { id: 'stats-leaders', label: 'Vua phá lưới & Kiến tạo mùa giải live', payload: leadersCache },
    { id: 'wc-archive', label: 'Nhánh đấu & Lưu trữ 23 kỳ FIFA World Cup', payload: { editions: ctx.WC_ARCHIVE_DATA || [], details: ctx.WC_MATCHES_DETAILS || {} } },
    { id: 'continental-archive', label: 'Nhánh đấu 5 giải Châu lục (EURO, Copa, Asian, AFCON, Gold Cup)', payload: { editions: ctx.CONTINENTAL_ARCHIVE_DATA || {}, details: ctx.CONTINENTAL_MATCHES_DETAILS || {} } },
    { id: 'extra-tournaments-archive', label: 'Nhánh đấu & Lưu trữ 17 giải ĐTQG Khu vực & Cúp CLB Thế giới (tổng 23 giải)', payload: ctx.EXTRA_TOURNAMENTS_ARCHIVE || {} },
    { id: 'fc-honours', label: 'Đội hình TOTY & TOTS', payload: ctx.FC_HONOURS || [] },
    { id: 'managers-hall-of-fame', label: 'Ngôi đền 38 HLV vĩ đại & giàu thành tích nhất thế giới', payload: ctx.MANAGERS_DATA || [] },
    { id: 'stats-seasons', label: 'Vua phá lưới & Kiến tạo theo mùa (15 giải)', payload: ctx.STATS_SEASON_COMPETITIONS || [] },
    { id: 'stats-alltime', label: '13 Bảng xếp hạng Ghi bàn & Kiến tạo mọi thời đại', payload: ctx.STATS_ALLTIME_BOARDS || [] }
  ];
  await batchUpsert(client, 'sports_snapshots', ['id', 'label', 'payload'], snapshots, new Set(['payload']), overwrite);

  // Champions History (all 23 tournaments from ChampionsTimeline + CLUB_FINALS + EXTRA_CLUB_FINALS + CHAMPION_KIT_MAP)
  const tourMeta = new Map((ctx.CHAMPIONS_TOURNAMENTS || []).map((t) => [t.id, t]));
  const champKitMap = ctx.CHAMPION_KIT_MAP || {};
  const clubFinals = ctx.CLUB_FINALS || {};
  const extraClubFinals = ctx.EXTRA_CLUB_FINALS || {};
  const timeline = ctx.ChampionsTimeline || { rows: ctx.CHAMPIONS_HISTORY || [], seasons: {} };
  const seenChamps = new Set();
  const champRows = [];
  timeline.rows.forEach((r, idx) => {
    const id = String(r[0]);
    if (!id || seenChamps.has(id)) return;
    seenChamps.add(id);
    const tObj = tourMeta.get(r[1]);
    champRows.push({
      id,
      tournament_id: String(r[1] || ''),
      tournament_name: String(tObj?.name || r[1] || ''),
      is_club: Boolean(tObj?.group === 'club'),
      year: Number(r[2]) || 0,
      season: String(timeline.seasons?.[id] || r[2] || ''),
      host: String(r[3] || ''),
      champ_code: String(r[4] || ''),
      champ_vi: String(r[5] || ''),
      runner_vi: String(r[6] || ''),
      score: String(r[7] || ''),
      title_no: Number(r[8]) || 1,
      highlight: String(r[9] || ''),
      kit_id: String(champKitMap[id] || ''),
      sort_order: idx,
      finals_detail: clubFinals[id] || extraClubFinals[id] || []
    });
  });
  await batchUpsert(
    client,
    'champions_history',
    ['id', 'tournament_id', 'tournament_name', 'is_club', 'year', 'season', 'host', 'champ_code', 'champ_vi', 'runner_vi', 'score', 'title_no', 'highlight', 'kit_id', 'sort_order', 'finals_detail'],
    champRows,
    new Set(['finals_detail']),
    overwrite
  );

  // Awards (Ballon d'Or, Puskás, Golden Shoe, Yashin, WC Golden Glove, Golden Boy)
  const awardRows = [];
  let aOrder = 0;
  for (const r of ctx.BALLONDOR_HISTORY || []) {
    awardRows.push({
      id: `ballondor-${r.year}`,
      award_type: 'ballondor',
      year: Number(r.year),
      season: String(r.year),
      player_id: String(r.id || ''),
      player_name: String(r.name || ''),
      country_code: String(r.code || ''),
      nation: '',
      club: String(r.club || ''),
      metric: `Lần thứ ${r.titleNo || 1}`,
      runner_up: String(r.runnerUp || ''),
      third_place: String(r.third || ''),
      note: String(r.note || ''),
      sort_order: aOrder++,
      data: r
    });
  }
  for (const r of ctx.PUSKAS_HISTORY || []) {
    awardRows.push({
      id: `puskas-${r.year}`,
      award_type: 'puskas',
      year: Number(r.year),
      season: String(r.year),
      player_id: String(r.playerId || ''),
      player_name: String(r.playerName || ''),
      country_code: String(r.code || ''),
      nation: String(r.countryVi || ''),
      club: String(r.club || ''),
      metric: String(r.goalType || ''),
      runner_up: String(r.match || ''),
      third_place: String(r.competition || ''),
      note: String(r.goalDesc || ''),
      sort_order: aOrder++,
      data: r
    });
  }
  const extraAwards = ctx.EXTRA_AWARDS_DATA || {};
  for (const r of extraAwards.GOLDEN_SHOE_DATA || []) {
    awardRows.push({
      id: `golden_shoe-${r.year}`,
      award_type: 'golden_shoe',
      year: Number(r.year),
      season: String(r.season || r.year),
      player_id: String(r.id || r.img || ''),
      player_name: String(r.name || ''),
      country_code: String(r.code || ''),
      nation: String(r.nation || ''),
      club: String(r.club || ''),
      metric: `${r.goals} bàn (${r.pts} đ)`,
      runner_up: '',
      third_place: '',
      note: String(r.note || ''),
      sort_order: aOrder++,
      data: r
    });
  }
  for (const r of extraAwards.YASHIN_DATA || []) {
    awardRows.push({
      id: `yashin-${r.year}`,
      award_type: 'yashin',
      year: Number(r.year),
      season: String(r.year),
      player_id: String(r.id || r.img || ''),
      player_name: String(r.name || ''),
      country_code: String(r.code || ''),
      nation: String(r.nation || ''),
      club: String(r.club || ''),
      metric: 'Yashin Trophy',
      runner_up: String(r.runner || ''),
      third_place: '',
      note: String(r.note || ''),
      sort_order: aOrder++,
      data: r
    });
  }
  for (const r of extraAwards.WC_GLOVE_DATA || []) {
    awardRows.push({
      id: `wc_glove-${r.year}`,
      award_type: 'wc_glove',
      year: Number(r.year),
      season: `World Cup ${r.year}`,
      player_id: String(r.id || r.img || ''),
      player_name: String(r.name || ''),
      country_code: String(r.code || ''),
      nation: String(r.nation || ''),
      club: String(r.club || ''),
      metric: `Chủ nhà: ${r.host || ''}`,
      runner_up: '',
      third_place: '',
      note: String(r.note || ''),
      sort_order: aOrder++,
      data: r
    });
  }
  for (const r of extraAwards.GOLDEN_BOY_DATA || []) {
    awardRows.push({
      id: `golden_boy-${r.year}`,
      award_type: 'golden_boy',
      year: Number(r.year),
      season: String(r.year),
      player_id: String(r.id || r.img || ''),
      player_name: String(r.name || ''),
      country_code: String(r.code || ''),
      nation: String(r.nation || ''),
      club: String(r.club || ''),
      metric: `${r.age} tuổi`,
      runner_up: '',
      third_place: '',
      note: String(r.note || ''),
      sort_order: aOrder++,
      data: r
    });
  }
  await batchUpsert(
    client,
    'awards',
    ['id', 'award_type', 'year', 'season', 'player_id', 'player_name', 'country_code', 'nation', 'club', 'metric', 'runner_up', 'third_place', 'note', 'sort_order', 'data'],
    awardRows,
    new Set(['data']),
    overwrite
  );

  return {
    tournaments: tourRows.length,
    snapshots: snapshots.length,
    champions: champRows.length,
    awards: awardRows.length
  };
}

// Step 5: HLV huyền thoại + Best XI (38), Định giá ĐTQG/CLB/Cầu thủ 16/12/2026, Những cái Nhất (42) & Hồ sơ Scandal (28)
async function seedStep5(client, ctx, overwrite = false) {
  function unpackPhoto(s, pRow) {
    const raw = String(s || '');
    if (raw.startsWith('a:')) {
      const rest = raw.slice(2);
      if (rest.includes('/')) {
        const [ver, pid] = rest.split('/');
        return `https://ratings-images-prod.pulse.ea.com/${ver}/full/player-portraits/p${pid}.png`;
      }
      return `https://ratings-images-prod.pulse.ea.com/FC25/full/player-portraits/p${rest}.png`;
    }
    if (raw.startsWith('n:')) {
      return `https://www.national-football-teams.com/uploads/person_photos/${raw.slice(2)}`;
    }
    if (!raw || raw.startsWith('e:')) {
      const espn = raw.startsWith('e:') ? raw.slice(2) : (String(pRow?.[0] || '').startsWith('ep-') ? String(pRow[0]).slice(3) : '');
      const sp = new URLSearchParams();
      sp.set('id', String(pRow?.[0] || ''));
      sp.set('name', String(pRow?.[1] || ''));
      sp.set('code', String(pRow?.[6] || 'INT'));
      sp.set('pos', String(pRow?.[3] || 'MF'));
      if (espn) sp.set('espn', espn);
      return `/api/player-photo?${sp.toString()}`;
    }
    return raw;
  }
  function unpackLogo(s) {
    if (!s) return '';
    return s.startsWith('e:') ? `https://a.espncdn.com/i/teamlogos/soccer/500/${s.slice(2)}.png` : s;
  }

  // 1. Managers (38) with Best XI
  const mgrRows = (ctx.MANAGERS_DATA || []).map((m, idx) => ({
    id: String(m.id),
    name: String(m.name || ''),
    full_name: String(m.fullName || ''),
    nickname: String(m.nickname || ''),
    country_code: String(m.countryCode || ''),
    country_vi: String(m.countryVi || ''),
    scope: String(m.scope || 'club'),
    era: String(m.era || ''),
    born: String(m.born || ''),
    active_years: String(m.activeYears || ''),
    trophies: Number(m.trophies) || 0,
    ucl_titles: Number(m.uclTitles) || 0,
    league_titles: Number(m.leagueTitles) || 0,
    world_cup_titles: Number(m.worldCupTitles) || 0,
    continental_nt_titles: Number(m.continentalNtTitles) || 0,
    matches: Number(m.matches) || 0,
    win_rate: String(m.winRate || ''),
    formation: String(m.formation || ''),
    style_tag: String(m.styleTag || ''),
    philosophy: String(m.philosophy || ''),
    bio: String(m.bio || ''),
    quote: String(m.quote || ''),
    major_honors: Array.isArray(m.majorHonors) ? m.majorHonors : [],
    teams: Array.isArray(m.teams) ? m.teams : [],
    best_xi: m.bestXI || {},
    sort_order: idx
  }));
  await batchUpsert(
    client,
    'managers',
    ['id', 'name', 'full_name', 'nickname', 'country_code', 'country_vi', 'scope', 'era', 'born', 'active_years', 'trophies', 'ucl_titles', 'league_titles', 'world_cup_titles', 'continental_nt_titles', 'matches', 'win_rate', 'formation', 'style_tag', 'philosophy', 'bio', 'quote', 'major_honors', 'teams', 'best_xi', 'sort_order'],
    mgrRows,
    new Set(['major_honors', 'teams', 'best_xi']),
    overwrite
  );

  // 2. Market Valuations (16/12/2026): 211 Nations + 1,135 Clubs + 33,832 Players
  const mvRaw = ctx.MARKET_VALUES_RAW || { nations: [], clubs: [], players: [] };
  const nationNameByCode = new Map((mvRaw.nations || []).map((n) => [n[1], n[2]]));

  const YEARS_5Y = [2022, 2023, 2024, 2025, 2026];
  const playerValRows = (mvRaw.players || []).map((p, idx) => {
    const valEur = Math.round((Number(p[9]) || 0) * 1000);
    const histRaw = Array.isArray(p[12]) && p[12].length === 5
      ? p[12]
      : [Number(p[9]) || 0, Number(p[9]) || 0, Number(p[9]) || 0, Number(p[9]) || 0, Number(p[9]) || 0];
    const history5y = histRaw.map((kVal, i) => ({
      year: YEARS_5Y[i],
      valueEur: Math.round((Number(kVal) || 0) * 1000)
    }));
    return {
      id: String(p[0]),
      rank_no: idx + 1,
      name: String(p[1] || ''),
      pos: String(p[2] || ''),
      pos_group: String(p[3] || 'MF'),
      age: Number(p[4]) || 25,
      shirt_number: String(p[5] || ''),
      country_code: String(p[6] || ''),
      country_vi: String(nationNameByCode.get(p[6]) || p[6] || ''),
      club_id: String(p[7] || ''),
      club_name: String(p[8] || ''),
      photo: unpackPhoto(String(p[11] || ''), p),
      value_eur: valEur,
      peak_value_eur: Math.round((Number(p[10]) || 0) * 1000),
      history_5y: history5y,
      valuation_date: '2026-12-16'
    };
  });

  const teamValRows = [];
  (mvRaw.nations || []).forEach((nt, idx) => {
    const pIndices = Array.isArray(nt[8]) ? nt[8] : [];
    const squad = pIndices.map((pi) => playerValRows[pi]).filter(Boolean).map((pl) => ({
      id: pl.id,
      name: pl.name,
      pos: pl.pos,
      age: pl.age,
      clubName: pl.club_name,
      valueEur: pl.value_eur
    }));
    teamValRows.push({
      id: String(nt[0]),
      entity_type: 'nation',
      rank_no: idx + 1,
      code: String(nt[1] || ''),
      name: String(nt[2] || ''),
      confed_or_league: String(nt[3] || ''),
      country_code: String(nt[1] || ''),
      logo: `assets/fifa/flags/${nt[1]}.webp`,
      player_count: squad.length,
      total_value_eur: Math.round((Number(nt[6]) || 0) * 1000),
      avg_value_eur: Math.round((Number(nt[7]) || 0) * 1000),
      top_player_name: squad[0]?.name || '',
      top_player_value_eur: squad[0]?.valueEur || 0,
      valuation_date: '2026-12-16',
      players: squad
    });
  });

  (mvRaw.clubs || []).forEach((c, idx) => {
    const pIndices = Array.isArray(c[8]) ? c[8] : [];
    const squad = pIndices.map((pi) => playerValRows[pi]).filter(Boolean).map((pl) => ({
      id: pl.id,
      name: pl.name,
      pos: pl.pos,
      age: pl.age,
      countryCode: pl.country_code,
      valueEur: pl.value_eur
    }));
    teamValRows.push({
      id: String(c[0]),
      entity_type: 'club',
      rank_no: idx + 1,
      code: String(c[3] || ''),
      name: String(c[1] || ''),
      confed_or_league: String(c[4] || c[3] || ''),
      country_code: String(c[2] || ''),
      logo: unpackLogo(String(c[5] || '')),
      player_count: squad.length,
      total_value_eur: Math.round((Number(c[6]) || 0) * 1000),
      avg_value_eur: Math.round((Number(c[7]) || 0) * 1000),
      top_player_name: squad[0]?.name || '',
      top_player_value_eur: squad[0]?.valueEur || 0,
      valuation_date: '2026-12-16',
      players: squad
    });
  });

  if (overwrite) {
    await client.query(`DELETE FROM market_team_values`);
    await client.query(`DELETE FROM market_player_values`);
  }
  await batchUpsert(
    client,
    'market_team_values',
    ['id', 'entity_type', 'rank_no', 'code', 'name', 'confed_or_league', 'country_code', 'logo', 'player_count', 'total_value_eur', 'avg_value_eur', 'top_player_name', 'top_player_value_eur', 'valuation_date', 'players'],
    teamValRows,
    new Set(['players']),
    overwrite
  );
  await batchUpsert(
    client,
    'market_player_values',
    ['id', 'rank_no', 'name', 'pos', 'pos_group', 'age', 'shirt_number', 'country_code', 'country_vi', 'club_id', 'club_name', 'photo', 'value_eur', 'peak_value_eur', 'history_5y', 'valuation_date'],
    playerValRows,
    new Set(['history_5y']),
    overwrite
  );

  // 3. Football Superlatives ("Những cái Nhất" - 42)
  const supRows = (ctx.SUPERLATIVES_DATA || []).map((s, idx) => ({
    id: String(s.id),
    category: String(s.category || 'player'),
    icon: String(s.icon || '🏅'),
    metric: String(s.metric || ''),
    title: String(s.title || ''),
    holder: String(s.holder || ''),
    country_code: String(s.countryCode || ''),
    team: String(s.team || ''),
    era: String(s.era || ''),
    summary: String(s.summary || ''),
    stats: Array.isArray(s.stats) ? s.stats : [],
    sections: Array.isArray(s.sections) ? s.sections : [],
    sort_order: idx
  }));
  await batchUpsert(
    client,
    'football_superlatives',
    ['id', 'category', 'icon', 'metric', 'title', 'holder', 'country_code', 'team', 'era', 'summary', 'stats', 'sections', 'sort_order'],
    supRows,
    new Set(['stats', 'sections']),
    overwrite
  );

  // 4. Football Scandals ("Bê bối & Scandal" - 28)
  const scnRows = (ctx.SCANDALS_DATA || []).map((s, idx) => ({
    id: String(s.id),
    year: Number(s.year) || 2000,
    era_label: String(s.eraLabel || ''),
    category: String(s.category || 'match_fixing'),
    severity: String(s.severity || ''),
    country_code: String(s.countryCode || ''),
    location: String(s.location || ''),
    title: String(s.title || ''),
    parties: String(s.parties || ''),
    summary: String(s.summary || ''),
    highlights: Array.isArray(s.highlights) ? s.highlights : [],
    chronicle: Array.isArray(s.chronicle) ? s.chronicle : [],
    sort_order: idx
  }));
  await batchUpsert(
    client,
    'football_scandals',
    ['id', 'year', 'era_label', 'category', 'severity', 'country_code', 'location', 'title', 'parties', 'summary', 'highlights', 'chronicle', 'sort_order'],
    scnRows,
    new Set(['highlights', 'chronicle']),
    overwrite
  );

  // 5. Football Transfers (45 kỷ lục chuyển nhượng & đánh giá Bom tấn / Bom xịt)
  const tfRows = (ctx.TRANSFERS_DATA || []).map((t, idx) => ({
    id: String(t.id),
    rank_no: Number(t.rank) || (idx + 1),
    player: String(t.player || ''),
    country_code: String(t.countryCode || ''),
    country_vi: String(t.countryVi || ''),
    pos: String(t.pos || 'FW'),
    year: Number(t.year) || 2020,
    season: String(t.season || ''),
    decade: String(t.decade || '2020s'),
    from_club: String(t.fromClub || ''),
    to_club: String(t.toClub || ''),
    fee_m: Number(t.feeM) || 0,
    inflation_2026_m: Number(t.inflation2026M) || 0,
    is_world_record: Boolean(t.isWorldRecord),
    stats_at_club: String(t.statsAtClub || ''),
    impact_score: Number(t.impactScore) || 5.0,
    verdict: String(t.verdict || 'mixed'),
    headline: String(t.headline || ''),
    summary: String(t.summary || ''),
    analysis: String(t.analysis || ''),
    photo: String(t.photo || ''),
    from_logo: String(t.fromLogo || ''),
    to_logo: String(t.toLogo || '')
  }));
  await batchUpsert(
    client,
    'football_transfers',
    ['id', 'rank_no', 'player', 'country_code', 'country_vi', 'pos', 'year', 'season', 'decade', 'from_club', 'to_club', 'fee_m', 'inflation_2026_m', 'is_world_record', 'stats_at_club', 'impact_score', 'verdict', 'headline', 'summary', 'analysis', 'photo', 'from_logo', 'to_logo'],
    tfRows,
    new Set(),
    overwrite
  );

  // 6. Classic Tactical Matches (Trận cầu kinh điển & Sa bàn chiến thuật)
  const cmRows = (ctx.CLASSIC_MATCHES_DATA || []).map((m, idx) => ({
    id: String(m.id),
    title: String(m.title || ''),
    competition: String(m.competition || ''),
    match_date: String(m.date || ''),
    year: Number(m.year) || 2000,
    category: String(m.category || 'worldcup'),
    stadium: String(m.stadium || ''),
    stadium_id: String(m.stadiumId || ''),
    tactical_style: String(m.tacticalStyle || ''),
    home_team: m.home || {},
    away_team: m.away || {},
    summary: String(m.summary || ''),
    tactical_analysis: Array.isArray(m.tacticalAnalysis) ? m.tacticalAnalysis : [],
    timeline: Array.isArray(m.timeline) ? m.timeline : [],
    sort_order: idx
  }));
  await batchUpsert(
    client,
    'classic_matches',
    ['id', 'title', 'competition', 'match_date', 'year', 'category', 'stadium', 'stadium_id', 'tactical_style', 'home_team', 'away_team', 'summary', 'tactical_analysis', 'timeline', 'sort_order'],
    cmRows,
    new Set(['home_team', 'away_team', 'tactical_analysis', 'timeline']),
    overwrite
  );

  // 7. On This Day 366-Day Calendar (1.724+ cột mốc có thật)
  const otdRows = [];
  for (const [md, arr] of Object.entries(ctx.ON_THIS_DAY_DATA || {})) {
    (arr || []).forEach((ev, idx) => {
      otdRows.push({
        id: `otd-${md}-${idx + 1}`,
        month_day: String(md),
        year: Number(ev.year) || 2000,
        category: String(ev.category || 'matches'),
        country_code: String(ev.countryCode || ''),
        title: String(ev.title || ''),
        description: String(ev.desc || ''),
        sort_order: idx,
        match_detail: ev.matchDetail || null,
        club_logo: String(ev.clubLogo || '')
      });
    });
  }
  await batchUpsert(
    client,
    'football_on_this_day',
    ['id', 'month_day', 'year', 'category', 'country_code', 'title', 'description', 'sort_order', 'match_detail', 'club_logo'],
    otdRows,
    new Set(['match_detail']),
    overwrite
  );

  // 8. Defunct National Teams (22 ĐTQG đã giải thể lịch sử + 84 áo đấu thực tế)
  const defunctRows = (ctx.DEFUNCT_NATIONS_DATA || []).map((d, idx) => ({
    id: String(d.id),
    name: String(d.name || d.id),
    name_en: String(d.nameEn || ''),
    code: String(d.code || ''),
    years: String(d.years || ''),
    confed: String(d.confed || ''),
    region: String(d.region || ''),
    category: String(d.category || 'breakup'),
    category_label: String(d.categoryLabel || ''),
    dissolution_date: String(d.dissolutionDate || ''),
    dissolution_cause: String(d.dissolutionCause || ''),
    crest: String(d.crest || ''),
    flag_badge: String(d.flagBadge || ''),
    accent_color: String(d.accentColor || '#D4AF37'),
    fifa_successor: d.fifaSuccessor || {},
    stats: d.stats || {},
    highlights: Array.isArray(d.highlights) ? d.highlights : [],
    legends: Array.isArray(d.legends) ? d.legends : [],
    kits: Array.isArray(d.kits) ? d.kits : [],
    successors: Array.isArray(d.successors) ? d.successors : [],
    story: String(d.story || ''),
    sort_order: idx
  }));
  await batchUpsert(
    client,
    'defunct_nations',
    [
      'id', 'name', 'name_en', 'code', 'years', 'confed', 'region', 'category', 'category_label',
      'dissolution_date', 'dissolution_cause', 'crest', 'flag_badge', 'accent_color',
      'fifa_successor', 'stats', 'highlights', 'legends', 'kits', 'successors', 'story', 'sort_order'
    ],
    defunctRows,
    new Set(['fifa_successor', 'stats', 'highlights', 'legends', 'kits', 'successors']),
    overwrite
  );
  if (overwrite && defunctRows.length) {
    await client.query(`DELETE FROM defunct_nations WHERE NOT (id = ANY($1::text[]))`, [defunctRows.map((r) => r.id)]);
  }

  // 9. Seed initial Community Custom Kits for Weekly Voting Board (chuẩn mẫu áo thực tế ngoài đời)
  const seedCustomKits = [
    { id: 'ck-seed-vn-lac-hong', title: 'ĐT Việt Nam Sân Nhà 2024–2026 — Đỏ Sao Vàng (Jogarbola)', creator_name: 'MinhKitsVN', votes: 49, config: { teamName: 'VIỆT NAM', sponsor: '', sponsorLogo: 'none', primary: '#DA1A22', secondary: '#BE1119', trim: '#FFD600', collarTone: 'body', cuffStyle: 'band', shoulder: 'flash', brand: 'jogarbola', brandColor: '#FFFFFF', print: '#FFD600', pattern: 'jacquard', collar: 'vneck', crest: 'flag', flagCode: 'VIE', clubId: '', stars: 0, playerName: 'QUANG HẢI', number: '19', frontNumber: false } },
    { id: 'ck-seed-real-centenary', title: 'Real Madrid Sân Nhà 2026/27 — Los Blancos (Adidas)', creator_name: 'Madridista_HN', votes: 45, config: { teamName: 'REAL MADRID', sponsor: '', sponsorLogo: 'emirates', primary: '#F8FAFC', secondary: '#EEF2F6', trim: '#111827', collarTone: 'body', cuffStyle: 'none', shoulder: 'stripes3', brand: 'adidas', brandColor: '#111827', print: '#111827', pattern: 'micro_check', collar: 'vneck', crest: 'club_crest', clubId: 'club-real-madrid', flagCode: 'ESP', stars: 0, playerName: 'MBAPPÉ', number: '9', frontNumber: false } },
    { id: 'ck-seed-arg-maradona86', title: 'ĐT Argentina Sân Nhà Vô Địch 3 Sao (Adidas)', creator_name: 'AlbiCollector', votes: 42, config: { teamName: 'ARGENTINA', sponsor: '', sponsorLogo: 'none', primary: '#FFFFFF', secondary: '#6CABDD', trim: '#111827', collarTone: 'trim', cuffStyle: 'double_ring', shoulder: 'stripes3', brand: 'adidas', brandColor: '#111827', print: '#111827', pattern: 'stripes', collar: 'crew', crest: 'fed_crest', flagCode: 'ARG', clubId: '', stars: 0, playerName: 'MESSI', number: '10', frontNumber: true } },
    { id: 'ck-seed-barca-cent', title: 'FC Barcelona Sân Nhà Kỷ Niệm 125 Năm (Nike Vapor)', creator_name: 'CuleHeritage', votes: 39, config: { teamName: 'FC BARCELONA', sponsor: '', sponsorLogo: 'spotify', primary: '#BA103B', secondary: '#1B2A7A', trim: '#131D4F', collarTone: 'trim', cuffStyle: 'band', shoulder: 'nike_vapor_swap', brand: 'nike', brandColor: '#E8C547', print: '#E8C547', pattern: 'half', collar: 'crew', crest: 'club_crest', clubId: 'club-barcelona', flagCode: 'ESP', stars: 0, playerName: 'LAMINE YAMAL', number: '19', frontNumber: false } },
    { id: 'ck-seed-thecong-red', title: 'Hà Nội FC Sân Nhà V.League 2026/27 (Adidas · T&T Homes)', creator_name: 'ThuDoFootball', votes: 36, config: { teamName: 'HÀ NỘI FC', sponsor: '', sponsorLogo: 'tt_homes', primary: '#3B1F7E', secondary: '#31186B', trim: '#F8FAFC', collarTone: 'trim', cuffStyle: 'band', shoulder: 'short_stripes3', brand: 'adidas', brandColor: '#FFFFFF', print: '#FFFFFF', pattern: 'solid', collar: 'crew', crest: 'club_crest', clubId: 'vn-club-hanoi-fc', flagCode: 'VIE', stars: 0, playerName: 'VĂN QUYẾT', number: '10', frontNumber: false } },
    { id: 'ck-seed-azzurri-renaissance', title: 'AC Milan Sân Nhà Rossoneri Kinh Điển (Puma)', creator_name: 'CalcioArt', votes: 33, config: { teamName: 'AC MILAN', sponsor: '', sponsorLogo: 'emirates', primary: '#C8102E', secondary: '#111827', trim: '#111827', collarTone: 'trim', cuffStyle: 'band', shoulder: 'nike_vapor', brand: 'puma', brandColor: '#FFFFFF', print: '#FFFFFF', pattern: 'stripes', collar: 'overlap_v', crest: 'club_crest', clubId: 'club-ac-milan', flagCode: 'ITA', stars: 1, playerName: 'MALDINI', number: '3', frontNumber: false } }
  ];
  await batchUpsert(
    client,
    'custom_kits',
    ['id', 'title', 'creator_name', 'votes', 'config'],
    seedCustomKits,
    new Set(['config']),
    false
  );

  return {
    managers: mgrRows.length,
    marketTeams: teamValRows.length,
    marketPlayers: playerValRows.length,
    superlatives: supRows.length,
    scandals: scnRows.length,
    transfers: tfRows.length,
    classicMatches: cmRows.length,
    onThisDay: otdRows.length,
    defunctNations: defunctRows.length,
    customKits: seedCustomKits.length
  };
}

let seedingPromise = null;

async function seedAll({ overwrite = false, forceLocal = false, verbose = false } = {}) {
  services.auto({ forceLocal });
  if (!db.isConfigured()) throw new Error('Chưa cấu hình kết nối PostgreSQL (FH_DATABASE_URL)');
  if (seedingPromise) return seedingPromise;

  const log = (...args) => { if (verbose) console.log('[db:sync]', ...args); };
  seedingPromise = (async () => {
    const t0 = Date.now();
    try {
      const u = new URL(process.env.FH_DATABASE_URL);
      log(`Kết nối PostgreSQL: ${u.hostname}:${u.port || 5432}${u.pathname} (overwrite=${overwrite})`);
    } catch {}
    await db.ensureReady();
    log('Đang đọc dữ liệu web...');
    const ctx = createSandbox();
    loadJsFiles(ctx, [
      'fifa-meta.js',
      'fifa-rankings-data.js',
      'fifa-team-info.js',
      'tournaments-data.js',
      'team-squads-data.js',
      'kits-data.js',
      'world-kits-data.js',
      'champion-kits-data.js',
      'national-additions.js',
      'club-kits-data.js',
      'vn-club-kits-data.js',
      'studio-photos-map.js',
      'sponsors-data.js',
      'defunct-nations-data.js',
      'champions-data.js',
      'wc-archive-data.js',
      'wc-matches-details.js',
      'continental-archive-data.js',
      'club-finals-data.js',
      'champions-extra.js',
      'champions-timeline.js',
      'extra-tournaments-archive.js',
      'legends-data.js',
      'managers-data.js',
      'market-values-data.js',
      'superlatives-data.js',
      'scandals-data.js',
      'transfers-data.js',
      'classic-matches-data.js',
      'on-this-day-data.js',
      'ballondor-data.js',
      'puskas-data.js',
      'extra-awards-profiles.js',
      'award-national-teams.js',
      'extra-awards-ui.js',
      'stats-profiles.js',
      'stats-data.js',
      'honours-data.js',
      'map-clubs.js',
      'club-cities.js',
      'vn-provinces.js',
      'cup-national.js',
      'player-bios.js',
      'bio-extra.js',
      'wc-squads-history.js',
      'club-players.js',
      'career-squads.js',
      'nation-h2h-data.js'
    ]);
    // Load platform-enhancements safely to extract HERITAGE_BALLS & HERITAGE_STADIUMS, then override stadiums with full 32-stadium dataset
    try { loadJsFiles(ctx, ['platform-enhancements.js']); } catch {}
    try { loadJsFiles(ctx, ['stadiums-data.js']); } catch {}

    const client = await db.getPool().connect();
    let summary;
    try {
      await client.query('BEGIN');
      log('1/5 Đồng bộ góp ý, đánh giá cộng đồng & lượt truy cập...');
      const s1 = await seedStep1(client, overwrite);
      log('2/5 Đồng bộ 211 ĐTQG, CLB, cầu thủ, đội hình & H2H...');
      const s2 = await seedStep2(client, ctx, overwrite);
      log('3/5 Đồng bộ áo đấu (status + studio_photo), studio_photo_map, kit_sponsors, SVĐ & bóng...');
      const s3 = await seedStep3(client, ctx, overwrite);
      log('4/5 Đồng bộ giải đấu, BXH, lịch sử vô địch & giải thưởng...');
      const s4 = await seedStep4(client, ctx, overwrite);
      log('5/5 Đồng bộ HLV, định giá, kỷ lục, scandal, chuyển nhượng, OTD & 22 ĐTQG giải thể...');
      const s5 = await seedStep5(client, ctx, overwrite);
      await client.query('COMMIT');
      summary = { step1: s1, step2: s2, step3: s3, step4: s4, step5: s5 };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }

    log('Đang làm mới Redis cache...');
    if (overwrite) {
      await require('./redis-cache.cjs').delPrefix('');
    }
    const cacheResult = await db.warmRedisCache(3600);
    log(`Hoàn tất sau ${((Date.now() - t0) / 1000).toFixed(1)}s!`);
    return {
      ok: true,
      elapsedMs: Date.now() - t0,
      ...summary,
      redis: cacheResult
    };
  })().finally(() => {
    seedingPromise = null;
  });

  return seedingPromise;
}

async function ensureSeeded() {
  if (!db.isConfigured()) return false;
  await db.ensureReady();
  const [kitsRes, defunctRes, studioRes, sponsorRes] = await Promise.all([
    db.query(`SELECT COUNT(*)::int AS c FROM kits`),
    db.query(`SELECT COUNT(*)::int AS c FROM defunct_nations`),
    db.query(`SELECT COUNT(*)::int AS c FROM studio_photo_map`),
    db.query(`SELECT COUNT(*)::int AS c FROM kit_sponsors`)
  ]);
  const hasAllCore =
    (kitsRes.rows[0]?.c || 0) > 0 &&
    (defunctRes.rows[0]?.c || 0) > 0 &&
    (studioRes.rows[0]?.c || 0) > 0 &&
    (sponsorRes.rows[0]?.c || 0) > 0;
  if (hasAllCore) {
    // Still warm Redis if Redis has no keys yet
    const redisCache = require('./redis-cache.cjs');
    const hit = await redisCache.getRaw('kits:summary');
    if (!hit) db.warmRedisCache(3600).catch(() => {});
    return false;
  }
  await seedAll({ overwrite: false });
  return true;
}

module.exports = { seedAll, ensureSeeded };

if (require.main === module) {
  const overwrite = process.argv.includes('--force');
  const forceLocal = process.argv.includes('--local');
  seedAll({ overwrite, forceLocal, verbose: true })
    .then(async (res) => {
      console.log(JSON.stringify(res, null, 2));
      await require('./redis-cache.cjs').close();
      await db.getPool()?.end();
    })
    .catch(async (err) => {
      console.error('Seed error:', err);
      process.exitCode = 1;
      await require('./redis-cache.cjs').close();
      await db.getPool()?.end();
    });
}
