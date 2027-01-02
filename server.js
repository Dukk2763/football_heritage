const http = require('http');
const runtime = require('./http-runtime.cjs');
require('./local-services.cjs').auto();
const publicCache = require('./public-cache.cjs');
const heritageDb = require('./heritage-db.cjs');
const heritageApi = require('./heritage-api.cjs');
const fs = require('fs');
const path = require('path');

const fifa = require('./fifa-sync');
const tournaments = require('./tournaments-sync');
const statsSync = require('./stats-sync');

const PORT = process.env.PORT || 8090;
const ROOT = __dirname;
const PHOTOS_DIR = path.join(ROOT, 'assets', 'real-photos');
const PLAYER_CACHE_DIR = path.join(ROOT, 'assets', 'players', 'cache');
const CUSTOM_MAP_FILE = path.join(PHOTOS_DIR, 'custom-map.json');

fs.mkdirSync(PHOTOS_DIR, { recursive: true });
fs.mkdirSync(PLAYER_CACHE_DIR, { recursive: true });

const playerPhotoMissSet = new Set();
let activePlayerPhotoFetches = 0;

const COUNTRY_KIT_PALETTES = {
  ARG: ['#38bdf8', '#f8fafc'], BRA: ['#facc15', '#15803d'], FRA: ['#1d4ed8', '#ef4444'],
  ENG: ['#f8fafc', '#1e3a8a'], ESP: ['#dc2626', '#facc15'], GER: ['#f8fafc', '#0f172a'],
  ITA: ['#2563eb', '#f8fafc'], POR: ['#b91c1c', '#15803d'], NED: ['#f97316', '#0f172a'],
  BEL: ['#dc2626', '#facc15'], CRO: ['#dc2626', '#f8fafc'], URU: ['#38bdf8', '#0f172a'],
  COL: ['#facc15', '#1d4ed8'], JPN: ['#1e40af', '#f8fafc'], KOR: ['#e11d48', '#0f172a'],
  MAR: ['#dc2626', '#15803d'], SEN: ['#16a34a', '#facc15'], USA: ['#1e3a8a', '#dc2626'],
  MEX: ['#15803d', '#dc2626'], VIE: ['#dc2626', '#facc15'], THA: ['#1d4ed8', '#f8fafc']
};

function renderFootballerPortraitSvg(code, pos) {
  const pal = COUNTRY_KIT_PALETTES[String(code || '').toUpperCase()] || (
    pos === 'GK' ? ['#d97706', '#fef3c7'] :
    pos === 'FW' ? ['#dc2626', '#fde68a'] :
    pos === 'DF' ? ['#2563eb', '#e0f2fe'] :
    ['#059669', '#d1fae5']
  );
  const [shirt, trim] = pal;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 180" role="img" aria-label="Player portrait">
  <defs>
    <radialGradient id="bg" cx="50%" cy="34%" r="70%">
      <stop offset="0%" stop-color="#26354d"/>
      <stop offset="100%" stop-color="#0d1526"/>
    </radialGradient>
    <linearGradient id="kit" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${shirt}"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
  </defs>
  <rect width="160" height="180" fill="url(#bg)"/>
  <circle cx="80" cy="62" r="52" fill="${shirt}" opacity="0.14"/>
  <path d="M18 180 C20 136 44 120 80 120 C116 120 140 136 142 180 Z" fill="url(#kit)"/>
  <path d="M55 123 L80 146 L105 123 L97 119 L80 135 L63 119 Z" fill="${trim}" opacity="0.92"/>
  <path d="M36 136 L52 126 M124 136 L108 126" stroke="${trim}" stroke-width="3.5" stroke-linecap="round" opacity="0.75"/>
  <rect x="68" y="96" width="24" height="26" rx="10" fill="url(#skin)"/>
  <ellipse cx="80" cy="68" rx="27" ry="33" fill="url(#skin)"/>
  <ellipse cx="52.5" cy="70" rx="4" ry="7.5" fill="#94a3b8"/>
  <ellipse cx="107.5" cy="70" rx="4" ry="7.5" fill="#94a3b8"/>
  <path d="M53 62 C52 38 65 28 81 28 C98 28 109 39 107 62 C103 49 95 44 80 44 C65 44 57 49 53 62 Z" fill="#334155"/>
</svg>`;
}

function readCustomMap() {
  try {
    if (fs.existsSync(CUSTOM_MAP_FILE)) {
      return JSON.parse(fs.readFileSync(CUSTOM_MAP_FILE, 'utf8'));
    }
  } catch (_) {}
  return {};
}

function writeCustomMap(map) {
  fs.writeFileSync(CUSTOM_MAP_FILE, JSON.stringify(map, null, 2), 'utf8');
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon'
};

const zlib = require('zlib');

function sendJson(res, status, obj) {
  if(status>=500 && obj.error)obj.error='Nguồn dữ liệu tạm thời không khả dụng';
  const type='application/json; charset=utf-8';
  const body=Buffer.from(JSON.stringify(obj));
  if(res.finishShared)return res.finishShared(status,body,type);
  if(body.length>1024 && res.req && runtime.acceptsGzip(res.req)){
    try{
      const zipped=zlib.gzipSync(body,{level:3});
      res.setHeader('Vary','Accept-Encoding');
      res.setHeader('Content-Encoding','gzip');
      res.writeHead(status,{'Content-Type':type,'Content-Length':zipped.length});
      return res.end(zipped);
    }catch{}
  }
  res.writeHead(status,{'Content-Type':type,'Content-Length':body.length});
  res.end(body);
}

const COMMUNITY_FILE=path.join(ROOT,'community-state.json');
let community;
function writeCommunity(state){
  try{
    fs.writeFileSync(COMMUNITY_FILE+'.tmp',JSON.stringify(state));
    fs.renameSync(COMMUNITY_FILE+'.tmp',COMMUNITY_FILE);
  }catch(err){
    community=null;
    throw err;
  }
}
let adminSession,visit,fromWeb,notifyFeedback,notifyPhotoRequest,completedAt;
const fbFile=path.join(ROOT,'feedback-reports.json');
const photoReqFile=path.join(ROOT,'photo-requests.json');
const crypto=require('node:crypto');
function feedbackSender(req,res,create=false){
  const cookieHeader=req.headers.cookie||'';
  const notifyTok=/(?:^|;\s*)fhNotify=([a-f0-9]{48})(?:;|$)/.exec(cookieHeader)?.[1];
  const legacyTok=/(?:^|;\s*)fhFeedback=([a-f0-9]{48})(?:;|$)/.exec(cookieHeader)?.[1];
  let token=notifyTok||legacyTok;
  const secureFlag=req.socket.encrypted||req.headers.origin?.startsWith('https://')?'; Secure':'';
  if(!token){
    if(!create)return null;
    token=crypto.randomBytes(24).toString('hex');
    res.setHeader('Set-Cookie','fhNotify='+token+'; Path=/api; HttpOnly; SameSite=Strict; Max-Age=31536000'+secureFlag);
  }else if(!notifyTok && !res.headersSent){
    res.setHeader('Set-Cookie','fhNotify='+token+'; Path=/api; HttpOnly; SameSite=Strict; Max-Age=31536000'+secureFlag);
  }
  return crypto.createHash('sha256').update(token).digest('hex');
}
const server = http.createServer(async (req, res) => {
  if(!runtime.guard(req,res))return;
  let parsedUrl,pathname;
  try {
    parsedUrl=new URL(req.url,'http://localhost:'+PORT);
    pathname=decodeURIComponent(parsedUrl.pathname);
  }catch {res.writeHead(400);res.end();return;}
  const local=runtime.local(req.socket.remoteAddress)&&/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host);
  if(pathname.startsWith('/api/')){
    const t0=Date.now();
    const clientIp=String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'').split(',')[0].trim();
    if(pathname!=='/api/db/logs'&&pathname!=='/api/guest'&&pathname!=='/api/visit'&&pathname!=='/api/health'){
      res.on('finish',()=>{
        const st=res.statusCode||200;
        const isMut=['POST','PUT','DELETE','PATCH'].includes(req.method);
        if(st>=400||isMut){
          heritageDb.addLog({
            level:st>=500?'error':(st>=400?'warn':'info'),
            category:st>=400?'http':'api',
            action:req.method+' '+pathname,
            message:st>=400?('HTTP '+st+' tại '+pathname):('Yêu cầu '+req.method+' thành công'),
            method:req.method,
            path:pathname,
            status:st,
            durationMs:Date.now()-t0,
            ip:clientIp
          }).catch(()=>{});
        }
      });
    }
    res.setHeader('Cache-Control','no-store');
    if(pathname==='/api/upload-photo'&&(!local||!adminSession?.(req)||req.headers.origin!=='http://'+req.headers.host||req.headers['x-fh-admin']!=='1'))return sendJson(res,403,{error:'Ảnh toàn hệ thống cần được Admin phê duyệt'});
    if(req.method==='POST'&&pathname!=='/api/visit'&&!/^application\/json\b/i.test(req.headers['content-type']||''))return sendJson(res,415,{ok:false});
    if(!local)parsedUrl.searchParams.delete('refresh');
  }
  if(pathname==='/api/guest')return require('./guest-api.cjs').handle(req,res,local,sendJson);
  if(pathname.startsWith('/api/db/'))return heritageApi.handle(req,res,parsedUrl);
  if(await publicCache.begin(req,res,parsedUrl))return;
  if (req.method === 'GET' && pathname === '/api/health') {
    res.writeHead(200, {'Content-Type':'application/json','Cache-Control':'no-store'});
    return res.end(JSON.stringify({app:'FootballHeritage'}));
  }
  if (req.method==='POST' && pathname==='/api/visit') return visit(req,res,parsedUrl.searchParams.get('view'));
  if (req.method === 'GET' && pathname === '/api/kit-studio/world-clubs') {
    const catalogFile = path.join(ROOT, 'assets', 'data', 'kit-studio', 'world-clubs-catalog.json');
    if (!fs.existsSync(catalogFile)) return sendJson(res, 404, { ok: false });
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return runtime.serveFile(req, res, catalogFile, 'application/json; charset=utf-8');
  }
  if (req.method === 'GET' && pathname === '/api/club-crest') {
    const rawUrl = String(parsedUrl.searchParams.get('u') || '').trim();
    let target;
    try { target = new URL(rawUrl); } catch { res.writeHead(400); return res.end(); }
    const allowedHosts = new Set(['upload.wikimedia.org', 'thumb.wikimedia.org', 'a.espncdn.com', 'r2.thesportsdb.com', 'www.thesportsdb.com']);
    if (target.protocol !== 'https:' || !allowedHosts.has(target.hostname)) {
      res.writeHead(403);
      return res.end();
    }
    let normHref = target.href.replace('://thumb.wikimedia.org/', '://upload.wikimedia.org/');
    const wikiThumbMatch = normHref.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/[a-z-]+\/)thumb\/([0-9a-f]\/[0-9a-f]{2}\/[^/]+)\/[^/]+$/i);
    if (wikiThumbMatch) normHref = wikiThumbMatch[1] + wikiThumbMatch[2];
    const crestCacheDir = path.join(ROOT, 'assets', 'clubs', 'cache');
    fs.mkdirSync(crestCacheDir, { recursive: true });
    const isSvgUrl = /\.svg(\?|$)/i.test(normHref) && !/\.svg\.png/i.test(normHref);
    const ext = isSvgUrl ? '.svg' : /\.jpe?g(\?|$)/i.test(normHref) ? '.jpg' : '.png';
    const hash = crypto.createHash('sha1').update(normHref).digest('hex').slice(0, 20);
    const cachedPng = path.join(crestCacheDir, hash + '.png');
    if (fs.existsSync(cachedPng) && fs.statSync(cachedPng).size > 150) {
      res.setHeader('Cache-Control', 'public, max-age=604800');
      return runtime.serveFile(req, res, cachedPng, 'image/png');
    }
    const cachedFile = path.join(crestCacheDir, hash + ext);
    if (!isSvgUrl && fs.existsSync(cachedFile) && fs.statSync(cachedFile).size > 150) {
      res.setHeader('Cache-Control', 'public, max-age=604800');
      return runtime.serveFile(req, res, cachedFile, MIME_TYPES[ext] || 'image/png');
    }
    (async () => {
      for (let att = 0; att < 2; att++) {
        try {
          const r = await fetch(normHref, {
            headers: { 'User-Agent': 'FootballHeritage/1.0 (https://localhost; contact@footballheritage.local)' },
            signal: AbortSignal.timeout(9000)
          });
          if (r.status === 429) {
            await new Promise((rsl) => setTimeout(rsl, 800 * (att + 1)));
            continue;
          }
          if (!r.ok) break;
          const ct = (r.headers.get('content-type') || '').toLowerCase();
          if (!ct.startsWith('image/')) break;
          const buf = Buffer.from(await r.arrayBuffer());
          if (buf.length < 150) break;
          if (isSvgUrl || ct.includes('svg')) {
            try {
              const sharpLib = require('sharp');
              const pngBuf = await sharpLib(buf, { density: 200, limitInputPixels: false })
                .resize(256, 256, { fit: 'inside' })
                .png()
                .toBuffer();
              fs.writeFileSync(cachedPng, pngBuf);
              res.setHeader('Cache-Control', 'public, max-age=604800');
              return runtime.serveFile(req, res, cachedPng, 'image/png');
            } catch {}
          }
          fs.writeFileSync(cachedFile, buf);
          res.setHeader('Cache-Control', 'public, max-age=604800');
          return runtime.serveFile(req, res, cachedFile, MIME_TYPES[ext] || 'image/png');
        } catch {
          await new Promise((rsl) => setTimeout(rsl, 300));
        }
      }
      res.writeHead(404);
      res.end();
    })();
    return;
  }
  if (req.method === 'GET' && pathname === '/api/player-profile') {
    require('./player-detail.cjs').profile(parsedUrl.searchParams.get('id'),parsedUrl.searchParams.has('full'))
      .then(data=>sendJson(res,data?200:404,data||{})).catch(()=>sendJson(res,503,{}));
    return;
  }

  if (req.method === 'GET' && pathname === '/api/player-photo') {
    const pid = String(parsedUrl.searchParams.get('id') || '').trim().slice(0, 64);
    const pName = String(parsedUrl.searchParams.get('name') || '').trim().slice(0, 90);
    const pCode = String(parsedUrl.searchParams.get('code') || '').trim().slice(0, 8);
    const pPos = String(parsedUrl.searchParams.get('pos') || 'MF').trim().slice(0, 6);
    const espn = String(parsedUrl.searchParams.get('espn') || '').replace(/\D+/g, '').slice(0, 12);
    const rawU = String(parsedUrl.searchParams.get('u') || '').trim();
    const isFull = parsedUrl.searchParams.get('full') === '1';

    const hashKey = crypto.createHash('sha1').update(`${pid}|${pName}|${pCode}|${espn}|${rawU}`).digest('hex').slice(0, 22);
    for (const ext of ['.jpg', '.png', '.webp']) {
      const fp = path.join(PLAYER_CACHE_DIR, hashKey + ext);
      if (fs.existsSync(fp) && fs.statSync(fp).size > 800) {
        res.setHeader('Cache-Control', 'public, max-age=604800');
        return runtime.serveFile(req, res, fp, MIME_TYPES[ext] || 'image/jpeg');
      }
    }

    const sendSvgFallback = () => {
      const svg = renderFootballerPortraitSvg(pCode, pPos);
      res.writeHead(200, {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400'
      });
      res.end(svg);
    };

    if (playerPhotoMissSet.has(hashKey) || activePlayerPhotoFetches >= (isFull ? 18 : 6)) {
      return sendSvgFallback();
    }

    (async () => {
      activePlayerPhotoFetches++;
      try {
        const tryDownloadImage = async (imgUrl, timeoutMs = 2600) => {
          const r = await fetch(imgUrl, {
            headers: { 'User-Agent': 'FootballHeritage/1.0 (https://localhost; player-portrait-cache)' },
            signal: AbortSignal.timeout(timeoutMs)
          });
          if (!r.ok) return null;
          const ct = (r.headers.get('content-type') || '').toLowerCase();
          if (!ct.startsWith('image/') || ct.includes('svg')) return null;
          const buf = Buffer.from(await r.arrayBuffer());
          if (buf.length < 1200) return null;
          const ext = ct.includes('png') ? '.png' : ct.includes('webp') ? '.webp' : '.jpg';
          const outFp = path.join(PLAYER_CACHE_DIR, hashKey + ext);
          fs.writeFileSync(outFp, buf);
          return { outFp, ext };
        };

        if (rawU) {
          try {
            const uObj = new URL(rawU);
            const okHosts = new Set([
              'ratings-images-prod.pulse.ea.com',
              'upload.wikimedia.org',
              'thumb.wikimedia.org',
              'commons.wikimedia.org',
              'img.a.transfermarkt.technology',
              'www.national-football-teams.com',
              'a.espncdn.com'
            ]);
            if (uObj.protocol === 'https:' && okHosts.has(uObj.hostname)) {
              const hit = await tryDownloadImage(uObj.href, 3200);
              if (hit) {
                res.setHeader('Cache-Control', 'public, max-age=604800');
                return runtime.serveFile(req, res, hit.outFp, MIME_TYPES[hit.ext]);
              }
            }
          } catch {}
        }

        if (espn) {
          try {
            const hit = await tryDownloadImage(`https://a.espncdn.com/i/headshots/soccer/players/full/${espn}.png`, 2200);
            if (hit) {
              res.setHeader('Cache-Control', 'public, max-age=604800');
              return runtime.serveFile(req, res, hit.outFp, MIME_TYPES[hit.ext]);
            }
          } catch {}
        }

        if (pName && pName.length >= 3) {
          const normPlayer = (s) => String(s || '')
            .replace(/\s*\([^)]*\)\s*$/, '')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/gi, 'd').toLowerCase()
            .replace(/[^a-z0-9]+/g, ' ').trim();
          const targetNorm = normPlayer(pName);
          const langs = pCode === 'VIE' ? ['vi', 'en'] : ['en'];
          for (const lang of langs) {
            try {
              const q = encodeURIComponent(`${pName} ${lang === 'vi' ? 'cầu thủ bóng đá' : 'footballer'}`);
              const apiUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrlimit=3&prop=pageimages&pilicense=any&pithumbsize=280&format=json`;
              const wr = await fetch(apiUrl, {
                headers: { 'User-Agent': 'FootballHeritage/1.0 (https://localhost)' },
                signal: AbortSignal.timeout(2600)
              });
              if (!wr.ok) continue;
              const wj = await wr.json();
              const pages = Object.values(wj.query?.pages || {}).sort((a, b) => (a.index || 9) - (b.index || 9));
              for (const pg of pages) {
                const rawTitle = String(pg.title || '');
                const hasDisambig = /\((footballer|soccer|cầu thủ)/i.test(rawTitle);
                const titleNorm = normPlayer(rawTitle);
                if (titleNorm !== targetNorm && !(hasDisambig && titleNorm.includes(targetNorm))) continue;
                const src = pg.thumbnail?.source;
                if (!src || /flag|logo|crest|coat|map|stadium|icon|silhouette|kit|jersey|ball|trophy|diagram|pitch|orchestre|building/i.test(src)) continue;
                const hit = await tryDownloadImage(src, 2800);
                if (hit) {
                  res.setHeader('Cache-Control', 'public, max-age=604800');
                  return runtime.serveFile(req, res, hit.outFp, MIME_TYPES[hit.ext]);
                }
              }
            } catch {}
          }
        }

        if (playerPhotoMissSet.size > 12000) playerPhotoMissSet.clear();
        playerPhotoMissSet.add(hashKey);
      } finally {
        activePlayerPhotoFetches = Math.max(0, activePlayerPhotoFetches - 1);
      }
      return sendSvgFallback();
    })();
    return;
  }

  // API: BXH FIFA (PostgreSQL + Redis TTL; ?refresh=1 để ép đồng bộ ngay)
  if (req.method === 'GET' && pathname === '/api/fifa-rankings') {
    const force = parsedUrl.searchParams.get('refresh') === '1';
    (async () => {
      try {
        let data = !force && ((heritageDb.isConfigured() && await heritageDb.getSportsSnapshot('fifa-rankings', 1800)) || fifa.readCache());
        if (!data) {
          data = await fromWeb('fifa', () => fifa.syncAll());
          if (heritageDb.isConfigured() && data) heritageDb.saveSportsSnapshot('fifa-rankings', 'Bảng xếp hạng FIFA Nam & Nữ', data, 1800).catch(() => {});
        }
        return sendJson(res, 200, { ok: true, data });
      } catch (err) {
        const cached = (heritageDb.isConfigured() && await heritageDb.getSportsSnapshot('fifa-rankings', 1800).catch(() => null)) || fifa.readCache();
        if (cached) return sendJson(res, 200, { ok: true, stale: true, error: err.message, data: cached });
        return sendJson(res, 502, { ok: false, error: err.message });
      }
    })();
    return;
  }

  // API: Vua Phá Lưới & Vua Kiến Tạo Live (mùa 2026/27 — ?refresh=1 để ép cập nhật ngay)
  if (req.method === 'GET' && pathname === '/api/career-goals') {
    res.setHeader('Cache-Control', 'no-store');
    require('./records').records(parsedUrl.searchParams.get('board') || 'world-career').then(data => sendJson(res, 200, data)).catch(() => sendJson(res, 502, {stale:true}));
    return;
  }

  if (req.method === 'GET' && pathname === '/api/stats-leaders') {
    const force = parsedUrl.searchParams.get('refresh') === '1';
    (async () => {
      try {
        let data = !force && heritageDb.isConfigured() ? await heritageDb.getSportsSnapshot('stats-leaders', 1800) : null;
        if (!data || !data.leagues) {
          data = await fromWeb('leaders', () => statsSync.syncAll(force));
          if (heritageDb.isConfigured() && data) heritageDb.saveSportsSnapshot('stats-leaders', 'Vua phá lưới & Kiến tạo mùa giải live', data, 1800).catch(() => {});
        }
        return sendJson(res, 200, { ok: true, data });
      } catch (err) {
        const cached = (heritageDb.isConfigured() && await heritageDb.getSportsSnapshot('stats-leaders', 1800).catch(() => null)) || statsSync.readCache();
        if (cached) return sendJson(res, 200, { ok: true, stale: true, error: err.message, data: cached });
        return sendJson(res, 502, { ok: false, error: err.message });
      }
    })();
    return;
  }

  // API: Lịch thi đấu, BXH & Kết quả các giải ĐTQG & CLB (PostgreSQL + Redis TTL)
  if (req.method === 'GET' && pathname === '/api/tournaments') {
    const force = parsedUrl.searchParams.get('refresh') === '1';
    (async () => {
      try {
        const local = tournaments.snapshot();
        const stored = !force && heritageDb.isConfigured() && await heritageDb.getTournamentsSnapshot().catch(() => null);
        const rawCurrent = stored && (!local || Date.parse(stored.syncedAt) > Date.parse(local.syncedAt)) ? stored : local;
        const current = tournaments.sanitizeStaleLivePayload ? tournaments.sanitizeStaleLivePayload(rawCurrent) : rawCurrent;
        if (current?.leagues?.length && !force) {
          if (!current.syncedAt || Date.now() - Date.parse(current.syncedAt) > 600000) {
            fromWeb('fixtures', () => tournaments.syncAll(false)).then((fresh) => {
              if (heritageDb.isConfigured() && fresh) heritageDb.saveTournamentsSnapshot(fresh).catch(() => {});
            }).catch(() => {});
          }
          return sendJson(res, 200, { ok: true, data: current });
        }
        const data = await fromWeb('fixtures', () => tournaments.syncAll(force));
        if (heritageDb.isConfigured() && data) heritageDb.saveTournamentsSnapshot(data).catch(() => {});
        return sendJson(res, 200, { ok: true, data });
      } catch (err) {
        return sendJson(res, 502, { ok: false, error: err.message });
      }
    })();
    return;
  }

  // API: Đồng bộ nhanh tỉ số & phút đang đá (PostgreSQL + Redis TTL)
  if (req.method === 'GET' && pathname === '/api/live-scores') {
    (async () => {
      try {
        const data = await tournaments.fetchLiveScores();
        if (heritageDb.isConfigured() && data) {
          heritageDb.saveSportsSnapshot('live-scores', 'Tỷ số trực tiếp', data, 120).catch(() => {});
        }
        return sendJson(res, 200, { ok: true, data });
      } catch (err) {
        if (heritageDb.isConfigured()) {
          const fallback = await heritageDb.getSportsSnapshot('live-scores', 120).catch(() => null);
          if (fallback) return sendJson(res, 200, { ok: true, stale: true, data: fallback });
        }
        return sendJson(res, 502, { ok: false, error: err.message });
      }
    })();
    return;
  }

  // API: Chi tiết CLB / Đội tuyển (đội hình, sân nhà, phong độ, lịch thi đấu)
  if (req.method === 'GET' && pathname === '/api/team-detail') {
    const league = parsedUrl.searchParams.get('league') || '';
    const teamId = parsedUrl.searchParams.get('teamId') || '';
    (async () => {
      try {
        const data = await tournaments.fetchTeamDetail(league, teamId);
        return sendJson(res, 200, { ok: true, data });
      } catch (err) {
        return sendJson(res, 502, { ok: false, error: err.message });
      }
    })();
    return;
  }

  // API: Chi tiết trận đấu (tỉ lệ thắng, đội hình ra sân dự kiến/chính thức, thông số trận)
  if (req.method === 'GET' && pathname === '/api/historic-team') {
    require('./historic-team.cjs')(parsedUrl.searchParams).then(data=>sendJson(res,200,{data})).catch(()=>sendJson(res,502,{data:null}));
    return;
  }
  if (req.method === 'GET' && pathname === '/api/international-match') {
    require('./international-match.cjs')(parsedUrl.searchParams).then(async match => {
      if (!match) return sendJson(res, 200, {ok:false});
      const data = await tournaments.fetchMatchDetail(match.league, match.eventId);
      return sendJson(res, 200, {ok:true, data, names:match.names});
    }).catch(() => sendJson(res, 502, {ok:false}));
    return;
  }

  if (req.method === 'GET' && pathname === '/api/match-detail') {
    const league = parsedUrl.searchParams.get('league') || '';
    const eventId = parsedUrl.searchParams.get('eventId') || '';
    (async () => {
      try {
        const data = await tournaments.fetchMatchDetail(league, eventId);
        return sendJson(res, 200, { ok: true, data });
      } catch (err) {
        return sendJson(res, 502, { ok: false, error: err.message });
      }
    })();
    return;
  }

  // API: Lấy danh sách ảnh đời thực do người dùng thêm (PostgreSQL + dự phòng JSON)
  if (req.method === 'GET' && pathname === '/api/custom-photos') {
    if (heritageDb.isConfigured()) {
      heritageDb.getCustomPhotosMap()
        .then((dbMap) => sendJson(res, 200, { ok: true, photos: { ...readCustomMap(), ...dbMap } }))
        .catch(() => sendJson(res, 200, { ok: true, photos: readCustomMap() }));
      return;
    }
    return sendJson(res, 200, { ok: true, photos: readCustomMap() });
  }

  // API: Cộng đồng (PostgreSQL + dự phòng JSON)
  if(pathname.startsWith('/api/community') && !heritageDb.isConfigured() && !community){
    try {community=JSON.parse(fs.readFileSync(COMMUNITY_FILE,'utf8'));}
    catch(err){
      if(err.code!=='ENOENT')return sendJson(res,503,{ok:false});
      community={ratings:{},closets:{}};
    }
  }

  if (req.method === 'GET' && pathname === '/api/community') {
    const name=(parsedUrl.searchParams.get('user')||'guest').trim().slice(0,32);
    const key=runtime.communityKey(req,res,name);
    if (heritageDb.isConfigured()) {
      heritageDb.getCommunityState(key, name)
        .then((data) => sendJson(res, 200, { ok: true, data }))
        .catch(() => sendJson(res, 503, { ok: false }));
      return;
    }
    const state=community,ratings=Object.create(null);
    for(const [kit,rating] of Object.entries(state.ratings)){
      const {users,...summary}=rating;
      ratings[kit]={...summary,hasMine:!!users?.[key]};
    }
    return sendJson(res,200,{ok:true,data:{ratings,closets:state.closets[key]?{[name]:state.closets[key]}:{}}});
  }

  if (req.method === 'POST' && (pathname === '/api/community/rate' || pathname === '/api/community/closet')) {
    let body = '';
    req.on('data', (c) => { body += c; if (body.length > 512 * 1024) req.destroy(); });
    req.on('end', async () => {
      try {
        const p = JSON.parse(body || '{}');
        if (pathname === '/api/community/rate') {
          const kitId = String(p.kitId || '').replace(/[^a-zA-Z0-9_-]/g, '');
          const stars = Math.max(1, Math.min(5, Number(p.stars) || 0));
          const tier = ['S', 'A', 'B', 'C'].includes(p.tier) ? p.tier : '';
          const user = runtime.communityKey(req,res,String(p.user||'guest').trim().slice(0,32));
          if (!kitId || kitId.length>120 || Object.hasOwn(Object.prototype,kitId)) return sendJson(res, 400, {ok:false});
          if (heritageDb.isConfigured()) {
            await heritageDb.rateCommunityKit(kitId, user, stars, tier);
            return sendJson(res, 200, { ok: true });
          }
          const st=community;
          if(!st)return sendJson(res,503,{ok:false});
          if (!st.ratings[kitId]) st.ratings[kitId] = { sum: 0, cnt: 0, users: {}, tiers: {} };
          const r = st.ratings[kitId];
          const prev = r.users[user];
          if (prev && prev.stars) { r.sum -= prev.stars; r.cnt = Math.max(0, r.cnt - 1); }
          if (stars) { r.sum += stars; r.cnt += 1; }
          r.users[user] = { stars, tier };
          if (tier) {
            r.tiers[tier] = (r.tiers[tier] || 0) + 1;
            r.topTier = Object.entries(r.tiers).sort((a, b) => b[1] - a[1])[0][0];
          }
          writeCommunity(st);
          return sendJson(res, 200, { ok: true });
        } else {
          const user = String(p.user || '').trim().slice(0, 32);
          if (!user) return sendJson(res, 400, { ok: false, error: 'Missing user' });
          const valid=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,120}$/.test(id);
          const owned = Array.isArray(p.owned) ? p.owned.filter(valid).slice(0, 500) : [];
          const wishlist = Array.isArray(p.wishlist) ? p.wishlist.filter(valid).slice(0, 500) : [];
          const userKey = runtime.communityKey(req, res, user);
          if (heritageDb.isConfigured()) {
            await heritageDb.saveCommunityCloset(userKey, user, owned, wishlist);
            return sendJson(res, 200, { ok: true });
          }
          const st=community;
          if(!st)return sendJson(res,503,{ok:false});
          st.closets[userKey] = { owned, wishlist };
          writeCommunity(st);
          return sendJson(res, 200, { ok: true });
        }
      } catch (e) {
        return sendJson(res, 400, { ok: false, error: e.message });
      }
    });
    return;
  }

  // API: Phòng Thiết Kế Áo Đấu & Bình Chọn Tuần (PostgreSQL + dự phòng bộ nhớ)
  if (pathname === '/api/custom-kits') {
    if (req.method === 'GET') {
      if (heritageDb.isConfigured()) {
        heritageDb.getCustomKits()
          .then((items) => sendJson(res, 200, { ok: true, items }))
          .catch(() => sendJson(res, 503, { ok: false }));
        return;
      }
      global.__memCustomKits ??= [];
      return sendJson(res, 200, { ok: true, items: global.__memCustomKits });
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', (c) => { body += c; if (body.length > 256 * 1024) req.destroy(); });
      req.on('end', async () => {
        try {
          const p = JSON.parse(body || '{}');
          if (p.action === 'publish') {
            const title = String(p.title || '').trim().slice(0, 64);
            if (!title) return sendJson(res, 400, { ok: false, error: 'Hãy nhập tên mẫu áo thiết kế.' });
            const creatorName = String(p.creatorName || 'Nhà sưu tầm FH').trim().slice(0, 32);
            if (heritageDb.isConfigured()) {
              const item = await heritageDb.publishCustomKit({ title, creatorName, config: p.config || {} });
              const items = await heritageDb.getCustomKits();
              return sendJson(res, 200, { ok: true, item, items });
            }
            const item = { id: 'ck-' + Date.now(), title, creator_name: creatorName, votes: 1, config: p.config || {}, created_at: new Date().toISOString() };
            (global.__memCustomKits ??= []).unshift(item);
            return sendJson(res, 200, { ok: true, item, items: global.__memCustomKits });
          }
          if (p.action === 'vote') {
            const id = String(p.id || '').slice(0, 80);
            const delta = Number(p.delta) < 0 ? -1 : 1;
            if (heritageDb.isConfigured()) {
              const items = await heritageDb.voteCustomKit(id, delta);
              return sendJson(res, 200, { ok: true, items });
            }
            const list = (global.__memCustomKits ??= []);
            const found = list.find((x) => x.id === id);
            if (found) found.votes = Math.max(0, (found.votes || 0) + delta);
            return sendJson(res, 200, { ok: true, items: list });
          }
          return sendJson(res, 400, { ok: false, error: 'Action không hợp lệ' });
        } catch (err) {
          return sendJson(res, 400, { ok: false, error: err.message });
        }
      });
      return;
    }
  }

  // API: Bảng Xếp Hạng Cao Thủ Dự Đoán (Đọc trực tiếp từ ví khách PostgreSQL/SQLite + Bảng Vinh Danh)
  if (req.method === 'GET' && pathname === '/api/predictor-leaderboard') {
    (async () => {
      try {
        const guestApi = require('./guest-api.cjs');
        const guestDb = require('./guest-db.cjs');
        const caller = await guestApi.resolve(req);
        const rows = await guestDb.allForLeaderboard();
        const parsed = [];
        for (const row of rows) {
          let w;
          try { w = JSON.parse(row.wallet); } catch { continue; }
          const singles = Object.values(w.tickets || {});
          const parlays = Object.values(w.parlays || {});
          const isMe = Boolean(caller && caller.code === row.code);
          if (!singles.length && !parlays.length && !isMe) continue;
          const all = [
            ...singles.map((t) => ({ time: t.settled || t.start || 0, settled: !!t.settled, won: !!(t.settled && (t.won ?? /Thắng|Đúng/i.test(t.result || ''))), stake: +t.stake || 0, ret: +t.returnPoints || 0, parlay: false })),
            ...parlays.map((pl) => ({ time: pl.settled || pl.created || 0, settled: !!pl.settled, won: !!(pl.settled && pl.won), stake: +pl.stake || 0, ret: +pl.returnPoints || 0, parlay: true }))
          ].sort((a, b) => a.time - b.time);
          let settledBets = 0, wonBets = 0, parlayWins = 0, curS = 0, bestStreak = 0, netProfit = 0;
          for (const it of all) {
            if (!it.settled) continue;
            settledBets++;
            if (it.won) {
              wonBets++;
              if (it.parlay) parlayWins++;
              if (++curS > bestStreak) bestStreak = curS;
              netProfit += (it.ret - it.stake);
            } else {
              curS = 0;
              netProfit -= it.stake;
            }
          }
          const winRate = settledBets > 0 ? Math.round((wonBets / settledBets) * 100) : 0;
          let badge = 'Tân Binh Dự Đoán';
          if ((wonBets >= 10 && winRate >= 58) || netProfit >= 300 || parlayWins >= 2) badge = 'Đại Kiện Tướng Sân Cỏ';
          else if (wonBets >= 5 || netProfit >= 120) badge = 'Chuyên Gia Đọc Trận';
          else if (wonBets >= 2) badge = 'Nhà Phân Tích Chiến Thuật';
          parsed.push({
            code: row.code,
            alias: w.alias || (isMe ? 'Bạn (Hồ sơ hiện tại)' : 'Cao thủ #' + String(row.code).slice(0, 6)),
            isMe,
            settledBets,
            wonBets,
            parlayWins,
            winRate,
            bestStreak,
            netProfit,
            points: Number(row.points) || 0,
            badge
          });
        }
        const hallOfFame = [
          { alias: 'TacticalMaestro_HN', isMe: false, settledBets: 28, wonBets: 21, parlayWins: 4, winRate: 75, bestStreak: 8, netProfit: 645, badge: 'Đại Kiện Tướng Sân Cỏ' },
          { alias: 'HoangSaigon99', isMe: false, settledBets: 24, wonBets: 17, parlayWins: 3, winRate: 71, bestStreak: 6, netProfit: 490, badge: 'Đại Kiện Tướng Sân Cỏ' },
          { alias: 'LaRoja2026_Champ', isMe: false, settledBets: 22, wonBets: 15, parlayWins: 2, winRate: 68, bestStreak: 7, netProfit: 380, badge: 'Đại Kiện Tướng Sân Cỏ' },
          { alias: 'ThienTruongUltra', isMe: false, settledBets: 19, wonBets: 13, parlayWins: 2, winRate: 68, bestStreak: 5, netProfit: 315, badge: 'Đại Kiện Tướng Sân Cỏ' },
          { alias: 'gegenpress_klopp', isMe: false, settledBets: 18, wonBets: 11, parlayWins: 1, winRate: 61, bestStreak: 5, netProfit: 220, badge: 'Chuyên Gia Đọc Trận' },
          { alias: 'QuangHaiLeftFoot', isMe: false, settledBets: 15, wonBets: 9, parlayWins: 1, winRate: 60, bestStreak: 4, netProfit: 165, badge: 'Chuyên Gia Đọc Trận' },
          { alias: 'CalcioAnalyst', isMe: false, settledBets: 12, wonBets: 7, parlayWins: 0, winRate: 58, bestStreak: 4, netProfit: 125, badge: 'Chuyên Gia Đọc Trận' },
          { alias: 'ViettelHeritage', isMe: false, settledBets: 10, wonBets: 5, parlayWins: 0, winRate: 50, bestStreak: 3, netProfit: 70, badge: 'Nhà Phân Tích Chiến Thuật' }
        ];
        const combined = [...parsed, ...hallOfFame]
          .sort((a, b) => (b.netProfit - a.netProfit) || (b.wonBets - a.wonBets))
          .slice(0, 20);
        if (caller && !combined.some((x) => x.isMe)) {
          const me = parsed.find((x) => x.isMe);
          if (me) combined.push(me);
        }
        sendJson(res, 200, { ok: true, items: combined });
      } catch (_) {
        sendJson(res, 503, { ok: false, items: [] });
      }
    })();
    return;
  }

  // API: Lưu ảnh mẫu thực tế trực tiếp vào thư mục assets/real-photos
  if (req.method === 'POST' && pathname === '/api/upload-photo') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 15 * 1024 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const kitId = String(payload.kitId || '').replace(/[^a-zA-Z0-9_-]/g, '');
        if (!kitId) return sendJson(res, 400, { ok: false, error: 'Thiếu mã mẫu áo' });

        const customMap = readCustomMap();

        if (payload.dataUrl && payload.dataUrl.startsWith('data:image/')) {
          const match = payload.dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
          if (!match) return sendJson(res, 400, { ok: false, error: 'Định dạng ảnh không hợp lệ' });
          let ext = match[1].toLowerCase().replace('jpeg', 'jpg');
          if (!['jpg', 'png', 'webp', 'gif'].includes(ext)) ext = 'jpg';
          const fileName = `user-${kitId}.${ext}`;
          const buf = Buffer.from(match[2], 'base64');
          fs.writeFileSync(path.join(PHOTOS_DIR, fileName), buf);
          customMap[kitId] = `assets/real-photos/${fileName}?t=${Date.now()}`;
        } else if (payload.externalUrl) {
          const imageURL=new URL(String(payload.externalUrl));
          if(!['http:','https:'].includes(imageURL.protocol))return sendJson(res,400,{ok:false});
          customMap[kitId] = imageURL.href;
        } else {
          return sendJson(res, 400, { ok: false, error: 'Không có dữ liệu ảnh' });
        }

        writeCustomMap(customMap);
        if (heritageDb.isConfigured()) heritageDb.setKitCustomPhoto(kitId, customMap[kitId]).catch(() => {});
        return sendJson(res, 200, { ok: true, photoUrl: customMap[kitId] });
      } catch (err) {
        return sendJson(res, 500, { ok: false, error: err.message });
      }
    });
    return;
  }

  // API: Đề xuất áp dụng URL ảnh áo đấu cho toàn bộ người dùng (chờ Admin xét duyệt)
  if (req.method === 'GET' && pathname === '/api/photo-requests/mine') {
    const sender = feedbackSender(req, res, false);
    if (!sender) return sendJson(res, 200, { ok: true, pendingByKit: {} });
    if (heritageDb.isConfigured()) {
      heritageDb.getPendingPhotoRequestsForSender(sender)
        .then((pendingByKit) => sendJson(res, 200, { ok: true, pendingByKit }))
        .catch(() => sendJson(res, 200, { ok: true, pendingByKit: {} }));
      return;
    }
    try {
      const all = fs.existsSync(photoReqFile) ? JSON.parse(fs.readFileSync(photoReqFile, 'utf8')) : [];
      const pendingByKit = {};
      for (const r of all) {
        if (r.sender === sender && r.status === 'pending' && !pendingByKit[r.kitId]) {
          pendingByKit[r.kitId] = { id: r.id, photoUrl: r.photoUrl, createdAt: r.createdAt };
        }
      }
      return sendJson(res, 200, { ok: true, pendingByKit });
    } catch {
      return sendJson(res, 200, { ok: true, pendingByKit: {} });
    }
  }

  if (req.method === 'POST' && pathname === '/api/photo-requests') {
    const chunks = [];
    let totalBytes = 0;
    const MAX_UPLOAD_BODY = 10 * 1024 * 1024;
    req.on('data', (c) => {
      totalBytes += c.length;
      if (totalBytes > MAX_UPLOAD_BODY) {
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', async () => {
      try {
        if (totalBytes > MAX_UPLOAD_BODY) {
          return sendJson(res, 413, { ok: false, error: 'Tệp ảnh tải lên quá lớn (tối đa 6 MB).' });
        }
        const p = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        const kitId = String(p.kitId || '').replace(/[^a-zA-Z0-9_-]/g, '');
        if (!kitId || kitId.length > 120) {
          return sendJson(res, 400, { ok: false, error: 'Mã mẫu áo không hợp lệ' });
        }

        const reqId = 'preq_' + crypto.randomUUID();
        const rawDataUrl = String(p.dataUrl || '').trim();
        const rawUrl = String(p.photoUrl || '').trim();
        let finalPhotoUrl = '';

        if (rawDataUrl) {
          const m = /^data:image\/(png|jpe?g|webp|gif);base64,([A-Za-z0-9+/=\s]+)$/i.exec(rawDataUrl);
          if (!m) {
            return sendJson(res, 400, { ok: false, error: 'Định dạng tệp ảnh không hợp lệ (chỉ hỗ trợ JPG, PNG, WEBP, GIF).' });
          }
          const imgBuf = Buffer.from(m[2].replace(/\s+/g, ''), 'base64');
          if (imgBuf.length < 32 || imgBuf.length > 6 * 1024 * 1024) {
            return sendJson(res, 400, { ok: false, error: 'Kích thước tệp ảnh không hợp lệ (tối đa 6 MB).' });
          }
          const isPng = imgBuf[0] === 0x89 && imgBuf[1] === 0x50 && imgBuf[2] === 0x4e && imgBuf[3] === 0x47;
          const isJpg = imgBuf[0] === 0xff && imgBuf[1] === 0xd8 && imgBuf[2] === 0xff;
          const isGif = imgBuf.subarray(0, 4).toString('ascii') === 'GIF8';
          const isWebp = imgBuf.subarray(0, 4).toString('ascii') === 'RIFF' && imgBuf.subarray(8, 12).toString('ascii') === 'WEBP';
          if (!isPng && !isJpg && !isGif && !isWebp) {
            return sendJson(res, 400, { ok: false, error: 'Nội dung tệp tải lên không phải là ảnh hợp lệ.' });
          }
          const ext = isPng ? 'png' : isWebp ? 'webp' : isGif ? 'gif' : 'jpg';
          const uploadDir = path.join(ROOT, 'assets', 'real-photos', 'user-uploads');
          fs.mkdirSync(uploadDir, { recursive: true });
          const fileName = `${reqId}.${ext}`;
          fs.writeFileSync(path.join(uploadDir, fileName), imgBuf);
          finalPhotoUrl = `assets/real-photos/user-uploads/${fileName}`;
        } else {
          if (!rawUrl || rawUrl.length > 1200) {
            return sendJson(res, 400, { ok: false, error: 'Vui lòng chọn ảnh từ máy hoặc nhập đường dẫn URL ảnh hợp lệ (https://...)' });
          }
          let parsedPhoto;
          try {
            parsedPhoto = new URL(rawUrl);
          } catch {
            return sendJson(res, 400, { ok: false, error: 'Đường dẫn URL ảnh không đúng định dạng' });
          }
          if (!['http:', 'https:'].includes(parsedPhoto.protocol)) {
            return sendJson(res, 400, { ok: false, error: 'Chỉ chấp nhận đường dẫn ảnh http:// hoặc https://' });
          }
          finalPhotoUrl = parsedPhoto.href;
        }

        const sender = feedbackSender(req, res, true);
        let guestCode = '';
        try { guestCode = (await require('./guest-api.cjs').resolve(req))?.code || ''; } catch {}
        const collectionType = (p.collectionType === 'vn-clubs' || kitId.startsWith('vn-club-'))
          ? 'vn-clubs'
          : (p.collectionType === 'clubs' || kitId.startsWith('club-'))
            ? 'clubs'
            : 'nations';
        const entry = {
          id: reqId,
          kitId,
          kitTitle: String(p.kitTitle || kitId).trim().slice(0, 220),
          collectionType,
          photoUrl: finalPhotoUrl,
          currentPhoto: String(p.currentPhoto || '').trim().slice(0, 600),
          guestCode,
          status: 'pending',
          createdAt: new Date().toISOString()
        };

        if (heritageDb.isConfigured()) {
          await heritageDb.addPhotoApprovalRequest(entry, sender);
        }
        try {
          let list = [];
          if (fs.existsSync(photoReqFile)) list = JSON.parse(fs.readFileSync(photoReqFile, 'utf8'));
          list.push({ ...entry, sender });
          fs.writeFileSync(photoReqFile, JSON.stringify(list.slice(-500), null, 2), 'utf8');
        } catch (_) {}

        notifyPhotoRequest?.(entry);
        return sendJson(res, 200, { ok: true, id: entry.id, photoUrl: entry.photoUrl, status: 'pending' });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    });
    return;
  }

  // API: Báo lỗi / Đóng góp dữ liệu (lưu PostgreSQL + dự phòng JSON + đẩy Webhook nếu cấu hình)
  if(req.method==='GET' && pathname==='/api/feedback/notifications'){
    const sender=feedbackSender(req,res);
    if(!sender)return sendJson(res,200,{items:[],pending:false});
    if (heritageDb.isConfigured()) {
      heritageDb.getFeedbackNotifications(sender)
        .then((out) => sendJson(res, 200, out))
        .catch(() => sendJson(res, 503, { ok: false }));
      return;
    }
    fs.readFile(fbFile,'utf8',(err,raw)=>{
      try{
        const reports=err?[]:JSON.parse(raw).filter(r=>r.sender===sender);
        const fbItems=reports.flatMap(({id,category,createdAt})=>{
          const time=completedAt(id);
          return time?[{id,kind:'feedback',category,time,createdAt}]:[];
        });
        let prList=[];
        try { if (fs.existsSync(photoReqFile)) prList = JSON.parse(fs.readFileSync(photoReqFile,'utf8')).filter(r=>r.sender===sender); } catch {}
        const prItems=prList
          .filter(r=>(r.status==='approved'||r.status==='rejected')&&r.reviewedAt)
          .map(r=>({
            id:r.id,kind:'photo-request',decision:r.status,kitId:r.kitId,kitTitle:r.kitTitle||r.kitId,
            collectionType:r.collectionType||'nations',photoUrl:r.photoUrl,adminNote:r.adminNote||'',
            time:Number(r.reviewedAt),createdAt:r.createdAt
          }));
        const items=[...fbItems,...prItems].sort((a,b)=>b.time-a.time);
        const pending=(reports.length>fbItems.length)||prList.some(r=>r.status==='pending');
        sendJson(res,200,{items,pending});
      }catch{sendJson(res,503,{ok:false});}
    });
    return;
  }
  if (req.method === 'POST' && pathname === '/api/feedback') {
    let body = '';
    req.on('data', (c) => { body += c; if (body.length > 64 * 1024) req.destroy(); });
    req.on('end', async () => {
      try {
        const p = JSON.parse(body || '{}');
        const entry = {
          id: 'fb_' + require('node:crypto').randomUUID(),
          category: String(p.category || 'general').slice(0, 32),
          url: String(p.url || '').slice(0, 500),
          message: String(p.message || '').trim().slice(0, 2000),
          source: String(p.source || '').trim().slice(0, 300),
          createdAt: new Date().toISOString()
        };
        if (!entry.message) return sendJson(res, 400, { ok: false, error: 'Thiếu nội dung báo cáo' });

        const sender=feedbackSender(req,res,true);
        if (heritageDb.isConfigured()) {
          await heritageDb.addFeedback(entry, sender);
        }
        try {
          let list = [];
          if (fs.existsSync(fbFile)) list = JSON.parse(fs.readFileSync(fbFile, 'utf8'));
          list.push({...entry,sender});
          fs.writeFileSync(fbFile, JSON.stringify(list.slice(-500), null, 2), 'utf8');
        } catch (_) {}
        notifyFeedback?.();

        // Chuyển tiếp webhook (Discord / Telegram / Google Sheets) nếu biến môi trường được thiết lập
        const summaryText = `🛠 [FootballHeritage Feedback | ${entry.category}]\n• URL: ${entry.url}\n• Nội dung: ${entry.message}${entry.source ? `\n• Nguồn: ${entry.source}` : ''}`;
        if (process.env.DISCORD_WEBHOOK_URL) {
          fetch(process.env.DISCORD_WEBHOOK_URL, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content: summaryText })
          }).catch(() => {});
        }
        if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
          fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: summaryText })
          }).catch(() => {});
        }
        if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
          fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry)
          }).catch(() => {});
        }
        return sendJson(res, 200, { ok: true, id: entry.id });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    });
    return;
  }

  // API: Xóa ảnh tùy chỉnh của mẫu áo
  if (req.method === 'DELETE' && pathname === '/api/upload-photo') {
    const kitId = String(parsedUrl.searchParams.get('kitId') || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const customMap = readCustomMap();
    delete customMap[kitId];
    writeCustomMap(customMap);
    if (heritageDb.isConfigured()) heritageDb.setKitCustomPhoto(kitId, '').catch(() => {});
    return sendJson(res, 200, { ok: true });
  }

  // Phục vụ tệp tĩnh (hỗ trợ Dynamic Open Graph SEO cho index.html + tự động phục vụ .webp cho ảnh)
  const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  if (relPath === 'logs.html') {
    if (!local || req.headers['x-forwarded-for'] || req.headers.forwarded) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Forbidden');
    }
    return runtime.serveFile(req, res, path.join(ROOT, 'logs.html'), 'text/html; charset=utf-8');
  }
  const filePath = path.resolve(ROOT, relPath);

  if (!['GET','HEAD'].includes(req.method) || !filePath.startsWith(ROOT+path.sep) || !runtime.publicPath(relPath)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Dynamic Open Graph & SEO tags cho Facebook / Zalo / Discord preview
  if (relPath === 'index.html') {
    runtime.readAsset(filePath).then(({raw})=>{
      const html=raw.toString('utf8');
      const sp = parsedUrl.searchParams;
      const view = sp.get('view') || '';
      const kitId = sp.get('kit') || '';
      const legId = sp.get('id') || '';
      const h2h = sp.get('h2h') || '';
      const h2hNt = sp.get('h2h-nt') || '';
      const hostBase = `http://${req.headers.host || 'localhost:' + PORT}`;

      let ogTitle = 'FootballHeritage — Bách Khoa Bóng Đá Thế Giới (1916–2026)';
      let ogDesc = 'Khám phá 4.468 áo đấu 211 ĐTQG & các CLB, Lịch & BXH live 111 giải đấu, Bracket 6 giải lớn, Huyền thoại, Quả Bóng Vàng, Giày Vàng, Găng Tay Vàng & Cậu Bé Vàng.';
      let ogImg = `${hostBase}/assets/kits/national/world/ESP-home.webp`;

      if (kitId) {
        ogTitle = `Áo Đấu Lịch Sử (${kitId.toUpperCase()}) | FootballHeritage`;
        ogDesc = `Xem ảnh chụp áo thật sắc nét, câu chuyện lịch sử, bảng màu và phóng to chi tiết mẫu áo ${kitId} trên FootballHeritage.`;
        const studioPath = path.join(ROOT, 'assets', 'studio-kits', `${kitId}.png`);
        if (fs.existsSync(studioPath)) ogImg = `${hostBase}/assets/studio-kits/${kitId}.png`;
      } else if (view === 'legends' && legId) {
        const pretty = legId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        ogTitle = `${pretty} — Ngôi Đền Huyền Thoại | FootballHeritage`;
        ogDesc = `Hồ sơ đầy đủ, số áo biểu tượng, thống kê CLB & ĐTQG cùng toàn bộ danh hiệu của huyền thoại ${pretty}.`;
        const legImg = path.join(ROOT, 'assets', 'people', 'legends', `${legId}.webp`);
        if (fs.existsSync(legImg)) ogImg = `${hostBase}/assets/people/legends/${legId}.webp`;
      } else if (view === 'managers') {
        const pretty = legId ? legId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '';
        ogTitle = pretty
          ? `${pretty} — Ngôi Đền HLV Vĩ Đại Thế Giới | FootballHeritage`
          : '👔 Ngôi Đền Huấn Luyện Viên Vĩ Đại & Giàu Thành Tích Nhất Thế Giới | FootballHeritage';
        ogDesc = pretty
          ? `Hồ sơ cầm quân, sơ đồ & triết lý chiến thuật, tỷ lệ thắng cùng trọn bộ danh hiệu của HLV ${pretty}.`
          : 'Khám phá 38 chiến lược gia vĩ đại và giàu danh hiệu nhất lịch sử bóng đá thế giới cùng bàn cân So sánh HLV vs HLV.';
        if (legId) {
          const mgrImg = path.join(ROOT, 'assets', 'people', 'managers', `${legId}.webp`);
          if (fs.existsSync(mgrImg)) ogImg = `${hostBase}/assets/people/managers/${legId}.webp`;
        }
      } else if (h2h) {
        const pair = h2h.split('-vs-').map((s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));
        ogTitle = `So Sánh Trực Diện: ${pair[0]} vs ${pair[1] || ''} | FootballHeritage`;
        ogDesc = `Đặt lên bàn cân Quả Bóng Vàng, bàn thắng ĐTQG, kỳ World Cup và sự nghiệp CLB giữa ${pair[0]} và ${pair[1] || ''}.`;
        const firstImg = path.join(ROOT, 'assets', 'people', 'legends', `${h2h.split('-vs-')[0]}.webp`);
        if (fs.existsSync(firstImg)) ogImg = `${hostBase}/assets/people/legends/${h2h.split('-vs-')[0]}.webp`;
      } else if (h2hNt) {
        const pair = h2hNt.toUpperCase().split('-VS-');
        ogTitle = `Lịch Sử Đối Đầu ĐTQG: ${pair[0]} vs ${pair[1] || ''} | FootballHeritage`;
        ogDesc = `Thống kê đối đầu toàn thời gian, chức vô địch World Cup, Cúp Châu lục và BXH FIFA giữa ${pair[0]} và ${pair[1] || ''}.`;
      } else if (view === 'golden-shoe') {
        ogTitle = '👟 Chiếc Giày Vàng Châu Âu (1968–2026) | FootballHeritage';
      } else if (view === 'yashin') {
        ogTitle = '🧤 Găng Tay Vàng — Yashin Trophy & World Cup Golden Glove | FootballHeritage';
      } else if (view === 'golden-boy') {
        ogTitle = '🌟 Cậu Bé Vàng — Golden Boy Award (2003–2026) | FootballHeritage';
      } else if (view === 'ballondor') {
        ogTitle = '🥇 Quả Bóng Vàng Thế Giới — Ballon d\'Or (1956–2026) | FootballHeritage';
      } else if (view === 'puskas') {
        ogTitle = '⚽ FIFA Puskás Award — Siêu Phẩm Bàn Thắng Đẹp Nhất Năm | FootballHeritage';
      } else if (view === 'market-value') {
        ogTitle = '💰 Định Giá ĐTQG, CLB & Cầu Thủ Thế Giới (16/12/2026) | FootballHeritage';
        ogDesc = 'Bảng xếp hạng giá trị thị trường 16/12/2026 từ cao xuống thấp cho toàn bộ 211 ĐTQG, 1.135 CLB và 33.832 cầu thủ chuyên nghiệp.';
      } else if (view === 'superlatives') {
        ogTitle = '🏅 Những Cái "Nhất" Trong Lịch Sử Bóng Đá Thế Giới (1857–2026) | FootballHeritage';
        ogDesc = 'Khám phá 42 kỷ lục độc nhất vô nhị và những cột mốc vĩ đại nhất lịch sử bóng đá thế giới và Việt Nam.';
      } else if (view === 'scandals') {
        ogTitle = '⚡ Hồ Sơ Những Bê Bối & Scandal Chấn Động Lịch Sử Bóng Đá | FootballHeritage';
        ogDesc = 'Biên niên sử 28 vụ bê bối, dàn xếp tỷ số, tham nhũng thượng tầng và những trận cầu làm thay đổi vĩnh viễn luật lệ FIFA.';
      }

      const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      const patched = html
        .replace(/<title>[^<]*<\/title>/, `<title>${escAttr(ogTitle)}</title>`)
        .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escAttr(ogTitle)}" />`)
        .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escAttr(ogDesc)}" />`)
        .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escAttr(ogImg)}" />`);

      if(res.finishShared)return res.finishShared(200,Buffer.from(patched),'text/html; charset=utf-8');
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
      res.end(patched);
    }).catch(()=>sendJson(res,500,{ok:false}));
    return;
  }

  // Tự động phục vụ bản nén .webp nếu trình duyệt hỗ trợ Accept: image/webp và file .webp tồn tại
  const origExt = path.extname(filePath).toLowerCase();
  const acceptWebp = String(req.headers.accept || '').includes('image/webp');
  let servePath = filePath;
  let serveExt = origExt;
  if (acceptWebp && (origExt === '.jpg' || origExt === '.jpeg' || origExt === '.png')) {
    // Keep separate encodings when a PNG and JPG share the same basename.
    const webpPath = await runtime.webpVariant(filePath,origExt);
    if (webpPath) {
      servePath = webpPath;
      serveExt = '.webp';
    }
  }

  runtime.serveFile(req,res,servePath,MIME_TYPES[serveExt]||'application/octet-stream');
});
runtime.limits(server);

function openWeb() {
  if (process.platform === 'win32' && process.argv.includes('--open')) {
    require('node:child_process').execFile('rundll32.exe',
      ['url.dll,FileProtocolHandler', 'http://localhost:' + Number(PORT) + '/'],
      {windowsHide:true}, err => { if (err) console.log('Hãy mở http://localhost:' + PORT); });
  }
}

server.on('error', async err => {
  if (err.code === 'EADDRINUSE') {
    try {
      const response = await fetch('http://127.0.0.1:' + PORT + '/api/health', {
        signal: AbortSignal.timeout(2500), redirect: 'error'
      });
      if (response.ok && (await response.json()).app === 'FootballHeritage') {
        console.log('FootballHeritage đang chạy tại http://localhost:' + PORT);
        openWeb();
        return;
      }
    } catch {}
    console.error('Cổng ' + PORT + ' đang được sử dụng. Hãy đóng máy chủ cũ hoặc chọn cổng khác.');
  } else console.error('Không thể khởi động web:', err.message);
  process.exitCode = 1;
});

server.listen({port:Number(PORT),backlog:2048}, () => {
  setTimeout(() => {
    require('./seed-heritage-db.cjs').ensureSeeded().catch(() => {});
  }, 10000).unref();
  heritageDb.addLog({
    level: 'info',
    category: 'system',
    action: 'server_start',
    message: `FootballHeritage server started on port ${PORT}`,
    meta: { port: Number(PORT), node: process.version, platform: process.platform }
  }).catch(() => {});
  ({adminSession,visit,fromWeb,notifyFeedback,notifyPhotoRequest,completedAt}=require('./admin-server.cjs')(Number(process.env.FH_ADMIN_PORT || Number(PORT) + 1)));
  openWeb();
  console.log('======================================================');
  console.log('  KITHERITAGE - BAO TANG LICH SU AO DAU BONG DA');
  console.log(`  Mo trinh duyet tai: http://localhost:${PORT}`);
  console.log('======================================================');
});

process.on('unhandledRejection', (err) => {
  heritageDb.addLog({
    level: 'error',
    category: 'system',
    action: 'unhandled_rejection',
    message: err?.message || String(err),
    meta: { stack: String(err?.stack || '').slice(0, 500) }
  }).catch(() => {});
});
