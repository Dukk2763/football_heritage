// ============================================================================
// FIFA RANKING SYNC — lấy BXH FIFA Nam/Nữ trực tiếp từ inside.fifa.com
// Dùng chung cho server.js (tự cập nhật định kỳ) và chạy tay: node fifa-sync.js
// ============================================================================
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const CACHE_FILE = path.join(ROOT, 'fifa-rankings-cache.json');
const DATA_JS = path.join(ROOT, 'fifa-rankings-data.js');
const FLAGS_DIR = path.join(ROOT, 'assets', 'fifa', 'flags');
const CRESTS_DIR = path.join(ROOT, 'assets', 'fifa', 'crests');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

fs.mkdirSync(FLAGS_DIR, { recursive: true });
fs.mkdirSync(CRESTS_DIR, { recursive: true });

async function getJson(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
  return r.json();
}

// Lấy danh sách các kỳ công bố (mới -> cũ) từ trang BXH của FIFA
async function listReleases(gender) {
  const r = await fetch(`https://inside.fifa.com/fifa-world-ranking/${gender}`, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`FIFA page HTTP ${r.status}`);
  const html = await r.text();
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error('Không đọc được __NEXT_DATA__');
  const rk = JSON.parse(m[1]).props.pageProps.pageData.ranking;
  return (rk.allAvailableDates || []).map((d) => ({
    id: d.id,
    date: d.matchWindowEndDate || d.date
  }));
}

function mapFdcpRankings(data) {
  return (data.Results || [])
    .filter((t) => t && t.IdCountry && t.Rank != null)
    .map((t) => {
      const nameObj = (t.TeamName || []).find((x) => x.Locale === 'en-GB' || x.Locale === 'en') || (t.TeamName || [])[0];
      const prevRank = t.PrevRank || t.Rank;
      const points = Number(t.TotalPoints || 0);
      const prevPoints = typeof t.PrevPoints === 'number' ? t.PrevPoints : points;
      return {
        rank: t.Rank,
        prevRank,
        rankDelta: prevRank - t.Rank,
        code: t.IdCountry,
        nameEn: (nameObj && nameObj.Description) || t.IdCountry,
        points: Number(points.toFixed(2)),
        prevPoints: Number(prevPoints.toFixed(2)),
        pointsDelta: Number((points - prevPoints).toFixed(2)),
        confed: t.ConfederationName || ''
      };
    })
    .sort((a, b) => a.rank - b.rank);
}

function mapRankings(data) {
  return (data.rankings || []).map((entry) => {
    const it = entry.rankingItem || {};
    const prevRank = it.previousRank || it.rank;
    const points = Number(it.totalPoints || 0);
    const prevPoints = typeof entry.previousPoints === 'number' ? entry.previousPoints : points;
    return {
      rank: it.rank,
      prevRank,
      rankDelta: prevRank - it.rank,
      code: it.countryCode,
      nameEn: it.name,
      points: Number(points.toFixed(2)),
      prevPoints: Number(prevPoints.toFixed(2)),
      pointsDelta: Number((points - prevPoints).toFixed(2)),
      confed: entry.tag?.id || ''
    };
  });
}

// Đồng bộ BXH FIFA mới nhất qua FDCP API (2026+), fallback live và ranking-overview
async function syncGender(gender, maxTries = 20) {
  const genderNum = gender === 'women' ? 2 : 1;
  let releases = [];
  try {
    releases = await listReleases(gender);
  } catch (_) {}

  // 1) Ưu tiên FDCP API mới (api.fifa.com/api/v3/fifarankings/rankings/rankingsbyschedule)
  for (const rel of releases.slice(0, maxTries)) {
    try {
      const fdcp = await getJson(
        `https://api.fifa.com/api/v3/fifarankings/rankings/rankingsbyschedule?rankingScheduleId=${encodeURIComponent(rel.id)}&language=en&count=250`
      );
      const teams = mapFdcpRankings(fdcp);
      if (teams.length > 50) {
        return {
          gender,
          dateId: rel.id,
          releaseDate: rel.date,
          lastUpdateDate: rel.date,
          newestListedRelease: releases[0]?.date || rel.date,
          newestListedId: releases[0]?.id || rel.id,
          isNewest: !releases[0] || releases[0].id === rel.id,
          totalTeams: teams.length,
          teams
        };
      }
    } catch (_) {}
  }

  // 2) Fallback FDCP live ranking (luôn có dữ liệu mới nhất)
  try {
    const live = await getJson(
      `https://api.fifa.com/api/v3/fifarankings/rankings/live?gender=${genderNum}&sportType=0&language=en`
    );
    const teams = mapFdcpRankings(live);
    if (teams.length > 50) {
      const today = new Date().toISOString().slice(0, 10);
      return {
        gender,
        dateId: 'LiveRanking',
        releaseDate: releases[0]?.date || today,
        lastUpdateDate: today,
        newestListedRelease: releases[0]?.date || today,
        newestListedId: releases[0]?.id || 'LiveRanking',
        isNewest: true,
        totalTeams: teams.length,
        teams
      };
    }
  } catch (_) {}

  // 3) Fallback legacy ranking-overview
  for (const rel of releases.slice(0, maxTries)) {
    try {
      const data = await getJson(
        `https://inside.fifa.com/api/ranking-overview?locale=en&dateId=${encodeURIComponent(rel.id)}&rankingType=football`
      );
      const teams = mapRankings(data);
      if (teams.length > 50) {
        return {
          gender,
          dateId: rel.id,
          releaseDate: rel.date,
          lastUpdateDate: data.rankings[0]?.lastUpdateDate || null,
          newestListedRelease: releases[0]?.date || null,
          newestListedId: releases[0]?.id || null,
          isNewest: releases[0]?.id === rel.id,
          totalTeams: teams.length,
          teams
        };
      }
    } catch (_) {}
  }
  throw new Error(`Không có kỳ BXH nào trả về dữ liệu (${gender})`);
}

async function fetchBinary(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) return null;
  const buf = Buffer.from(await r.arrayBuffer());
  return buf.length > 200 ? buf : null;
}

// Tải cờ & logo liên đoàn về đĩa (chỉ tải mã còn thiếu)
async function ensureAssets(codes, concurrency = 12) {
  let i = 0;
  let flags = 0;
  let crests = 0;
  async function worker() {
    while (i < codes.length) {
      const code = codes[i++];
      const fp = path.join(FLAGS_DIR, `${code}.png`);
      const cp = path.join(CRESTS_DIR, `${code}.png`);
      try {
        if (!fs.existsSync(fp)) {
          const b = await fetchBinary(`https://api.fifa.com/api/v3/picture/flags-sq-2/${code}`);
          if (b) { fs.writeFileSync(fp, b); flags++; }
        }
        if (!fs.existsSync(cp)) {
          const b = (await fetchBinary(`https://api.fifa.com/api/v3/picture/associations-sq-3/${code}`))
            || (await fetchBinary(`https://api.fifa.com/api/v3/picture/associations-sq-2/${code}`));
          if (b) { fs.writeFileSync(cp, b); crests++; }
        }
      } catch (_) {}
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return { flags, crests };
}

let running = null;

async function syncAll(log = console.log) {
  if (running) return running;
  running = (async () => {
    const [men, women] = await Promise.all([syncGender('men'), syncGender('women')]);
    const codes = [...new Set([...men.teams, ...women.teams].map((t) => t.code))];
    const assets = await ensureAssets(codes);
    const payload = {
      syncedAt: new Date().toISOString(),
      source: 'https://inside.fifa.com/fifa-world-ranking',
      men,
      women
    };
    fs.writeFileSync(CACHE_FILE, JSON.stringify(payload), 'utf8');
    fs.writeFileSync(DATA_JS, 'window.FIFA_INITIAL_DATA = ' + JSON.stringify(payload) + ';\n', 'utf8');
    log(`[FIFA] Đồng bộ xong: Nam ${men.totalTeams} đội (${men.releaseDate}), Nữ ${women.totalTeams} đội (${women.releaseDate}); tải mới ${assets.flags} cờ, ${assets.crests} logo.`);
    return payload;
  })();
  try {
    return await running;
  } finally {
    running = null;
  }
}

function readCache() {
  try {
    return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
  } catch (_) {
    return null;
  }
}

module.exports = { syncAll, readCache, CACHE_FILE };

if (require.main === module) {
  syncAll().then((p) => {
    console.log('Nam #1:', p.men.teams[0].nameEn, '| Nữ #1:', p.women.teams[0].nameEn);
    console.log('Nam: kỳ', p.men.releaseDate, 'mới nhất FIFA liệt kê', p.men.newestListedRelease, '| isNewest', p.men.isNewest);
    console.log('Nữ: kỳ', p.women.releaseDate, 'mới nhất FIFA liệt kê', p.women.newestListedRelease, '| isNewest', p.women.isNewest);
  }).catch((e) => { console.error('LỖI:', e.message); process.exit(1); });
}
