// ============================================================================
// STATS-SYNC.JS — ĐỒNG BỘ LIVE VUA PHÁ LƯỚI & VUA KIẾN TẠO (MÙA 2026–27)
// Nguồn: ESPN Core Soccer API (sports.core.api.espn.com) — Cache 15 phút trên đĩa
// ============================================================================
const fs = require('fs');
const path = require('path');

const CACHE_FILE = path.join(__dirname, 'stats-leaders-cache.json');
const CACHE_TTL_MS = 15 * 60 * 1000;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

const LEAGUE_SLUGS = {
  epl: { slug: 'eng.1', label: 'Premier League 2026–27' },
  laliga: { slug: 'esp.1', label: 'La Liga 2026–27' },
  seriea: { slug: 'ita.1', label: 'Serie A 2026–27' },
  bundesliga: { slug: 'ger.1', label: 'Bundesliga 2026–27' },
  ligue1: { slug: 'fra.1', label: 'Ligue 1 2026–27' },
  ucl: { slug: 'uefa.champions', label: 'UEFA Champions League 2026–27' },
  acl_lib: { slug: 'afc.champions', label: 'AFC Champions League Elite 2026–27' },
  worldcup: { slug: 'fifa.world', label: 'FIFA World Cup 2026' }
};

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function readCache() {
  try {
    if (fs.existsSync(CACHE_FILE)) return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
  } catch (_) {}
  return null;
}

async function fetchOneLeague(key, meta) {
  const url = `https://sports.core.api.espn.com/v2/sports/soccer/leagues/${meta.slug}/seasons/2026/types/1/leaders?lang=en&region=us`;
  const raw = await fetchJson(url);
  const subCache = new Map();
  const getCached = async (u) => {
    if (!u) return {};
    if (subCache.has(u)) return subCache.get(u);
    try {
      const d = await fetchJson(u);
      subCache.set(u, d);
      return d;
    } catch (_) {
      return {};
    }
  };

  const out = { label: meta.label, goals: [], assists: [] };
  for (const cat of (raw.categories || [])) {
    const isG = cat.name === 'goalsLeaders';
    const isA = cat.name === 'assistsLeaders';
    if (!isG && !isA) continue;
    const leaders = (cat.leaders || []).slice(0, 10);
    const resolved = await Promise.all(leaders.map(async (ld) => {
      const [ath, tm] = await Promise.all([
        getCached(ld.athlete?.$ref),
        getCached(ld.team?.$ref)
      ]);
      const dob = ath.dateOfBirth ? new Date(ath.dateOfBirth) : null;
      const bornStr = dob && !isNaN(dob)
        ? `${String(dob.getDate()).padStart(2, '0')}/${String(dob.getMonth() + 1).padStart(2, '0')}/${dob.getFullYear()}`
        : '';
      return {
        name: ath.displayName || ath.fullName || '—',
        fullName: ath.fullName || ath.displayName || '',
        val: Math.round(Number(ld.value || 0)),
        team: tm.displayName || tm.shortDisplayName || '',
        code: (ath.citizenshipCountry?.abbreviation || '').toUpperCase(),
        nationEn: ath.citizenship || '',
        posEn: ath.position?.displayName || '',
        height: ath.displayHeight || '',
        jersey: ath.jersey || '',
        born: bornStr,
        headshot: ath.headshot?.href || ''
      };
    }));
    if (isG) out.goals = resolved;
    else out.assists = resolved;
  }
  return out;
}

async function syncAll(force) {
  const cached = readCache();
  if (!force && cached && cached.syncedAt && (Date.now() - new Date(cached.syncedAt).getTime()) < CACHE_TTL_MS) {
    return cached;
  }
  const leagues = {};
  let fresh = 0;
  const entries = Object.entries(LEAGUE_SLUGS);
  await Promise.all(entries.map(async ([k, meta]) => {
    try {
      const result = await fetchOneLeague(k, meta);
      if (!result.goals.length && !result.assists.length) throw new Error('Chưa có thống kê');
      leagues[k] = result;
      fresh++;
    } catch (err) {
      if (cached && cached.leagues && cached.leagues[k]) leagues[k] = cached.leagues[k];
    }
  }));
  if (!fresh && cached) return cached;
  if (!Object.keys(leagues).length) throw new Error('Không có dữ liệu thống kê');
  const payload = { syncedAt: new Date().toISOString(), leagues };
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(payload, null, 2), 'utf8');
  } catch (_) {}
  return payload;
}

module.exports = { syncAll, readCache, LEAGUE_SLUGS };
