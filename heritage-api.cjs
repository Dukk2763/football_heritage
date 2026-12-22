'use strict';
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const gzip = require('node:util').promisify(zlib.gzip);
const { acceptsGzip } = require('./http-runtime.cjs');
const db = require('./heritage-db.cjs');

// Bộ đệm RAM đã nén sẵn cho live-catalog.js & bootstrap (giảm thời gian phản hồi từ ~85ms xuống <0.2ms + hỗ trợ 304 ETag)
const hotBundles = new Map();

async function serveHotBundle(req, res, key, ttlMs, contentType, builder) {
  let entry = hotBundles.get(key);
  const now = Date.now();
  if (!entry || entry.until < now) {
    const rawStr = await builder();
    const raw = Buffer.isBuffer(rawStr) ? rawStr : Buffer.from(rawStr);
    const zipped = raw.length > 1024 ? await gzip(raw, { level: 4 }) : null;
    const tag = 'W/"' + crypto.createHash('sha1').update(raw).digest('hex').slice(0, 20) + '"';
    entry = { raw, zipped, tag, until: now + ttlMs };
    hotBundles.set(key, entry);
  }
  res.setHeader('Vary', 'Accept-Encoding');
  res.setHeader('ETag', entry.tag);
  res.setHeader('Cache-Control', 'public, max-age=15, stale-while-revalidate=60');
  if (req.headers['if-none-match'] === entry.tag) {
    res.writeHead(304);
    res.end();
    return;
  }
  if (entry.zipped && acceptsGzip(req)) {
    res.setHeader('Content-Encoding', 'gzip');
    res.writeHead(200, { 'Content-Type': contentType, 'Content-Length': entry.zipped.length });
    res.end(entry.zipped);
    return;
  }
  res.writeHead(200, { 'Content-Type': contentType, 'Content-Length': entry.raw.length });
  res.end(entry.raw);
}

async function sendCompressed(req, res, status, contentType, rawBuffer) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'Accept-Encoding');
  if (rawBuffer.length > 1024 && acceptsGzip(req)) {
    try {
      const zipped = await gzip(rawBuffer, { level: 4 });
      res.setHeader('Content-Encoding', 'gzip');
      res.writeHead(status, { 'Content-Type': contentType, 'Content-Length': zipped.length });
      res.end(zipped);
      return;
    } catch {}
  }
  res.writeHead(status, { 'Content-Type': contentType, 'Content-Length': rawBuffer.length });
  res.end(rawBuffer);
}

async function sendApiJson(req, res, status, obj) {
  const buf = Buffer.from(JSON.stringify(obj));
  return sendCompressed(req, res, status, 'application/json; charset=utf-8', buf);
}

async function handle(req, res, parsedUrl) {
  if (req.method !== 'GET') {
    return sendApiJson(req, res, 405, { ok: false, error: 'Method not allowed' });
  }
  if (!db.isConfigured()) {
    return sendApiJson(req, res, 503, { ok: false, error: 'PostgreSQL chưa được kích hoạt' });
  }

  const pathname = decodeURIComponent(parsedUrl.pathname);
  const sp = parsedUrl.searchParams;

  try {
    if (pathname === '/api/db/status') {
      const [pgStatus, redisStatus] = await Promise.all([
        db.getDatabaseStatus(),
        require('./redis-cache.cjs').inspect('fh:*')
      ]);
      return sendApiJson(req, res, 200, {
        ok: true,
        postgres: pgStatus,
        redis: {
          connected: redisStatus.connected,
          info: redisStatus.info,
          activeKeys: redisStatus.keys.length,
          keys: redisStatus.keys.map(({ key, ttl, size }) => ({ key, ttl, size }))
        }
      });
    }

    if (pathname === '/api/db/live-catalog.js') {
      return serveHotBundle(req, res, 'live-catalog.js', 20000, 'application/javascript; charset=utf-8', async () => {
        const js = await db.buildLiveKitsCatalogJs();
        return js || '/* empty */';
      });
    }

    if (pathname === '/api/db/bootstrap') {
      return serveHotBundle(req, res, 'bootstrap.json', 25000, 'application/json; charset=utf-8', async () => {
        const data = await db.buildLiveHeritageBootstrap();
        return JSON.stringify({ ok: true, data });
      });
    }

    if (pathname === '/api/db/kits') {
      const data = await db.getPaginatedKits({
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 24,
        country: sp.get('country') || '',
        confed: sp.get('confed') || '',
        era: sp.get('era') || '',
        q: sp.get('q') || '',
        ids: sp.get('ids') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname.startsWith('/api/db/kits/')) {
      const id = pathname.slice('/api/db/kits/'.length).trim();
      const item = await db.getKitById(id);
      if (!item) return sendApiJson(req, res, 404, { ok: false, error: 'Không tìm thấy mẫu áo' });
      return sendApiJson(req, res, 200, { ok: true, item });
    }

    if (pathname === '/api/db/nations') {
      const data = await db.getPaginatedNations({
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 50,
        confed: sp.get('confed') || '',
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/clubs') {
      const data = await db.getPaginatedClubs({
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 50,
        country: sp.get('country') || '',
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/club-atlas') {
      const code = (sp.get('code') || 'VIE').toUpperCase();
      const atlas = await db.getClubAtlasByCountry(code);
      if (!atlas) return sendApiJson(req, res, 404, { ok: false, error: 'Không tìm thấy bản đồ CLB quốc gia' });
      return sendApiJson(req, res, 200, { ok: true, atlas });
    }

    if (pathname === '/api/db/players') {
      const data = await db.getPaginatedPlayers({
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 24,
        category: sp.get('category') || '',
        pos: sp.get('pos') || '',
        country: sp.get('country') || '',
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/club-squads') {
      const data = await db.getClubSquads({
        ids: sp.get('ids') || '',
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 25,
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/national-squads') {
      const data = await db.getNationalSquads({
        code: sp.get('code') || '',
        codes: sp.get('codes') || '',
        year: sp.get('year') || 0,
        kind: sp.get('kind') || 'career',
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 25
      });
      return sendApiJson(req, res, 200, { ok: true, ...(data || { squads: {} }) });
    }

    if (pathname === '/api/db/nation-h2h') {
      const data = await db.getNationH2H({
        pair: sp.get('pair') || '',
        team: sp.get('team') || '',
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 25
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/stadiums') {
      const items = await db.getStadiums();
      return sendApiJson(req, res, 200, { ok: true, total: items.length, items });
    }

    if (pathname === '/api/db/balls') {
      const items = await db.getMatchBalls();
      return sendApiJson(req, res, 200, { ok: true, total: items.length, items });
    }

    if (pathname === '/api/db/tournaments') {
      const data = await db.getTournamentsSnapshot({
        page: sp.get('page') || 0,
        limit: sp.get('limit') || 30,
        category: sp.get('category') || '',
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, data });
    }

    if (pathname === '/api/db/champions') {
      const data = await db.getChampions({
        tour: sp.get('tour') || '',
        scope: sp.get('scope') || '',
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 100,
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/awards') {
      const data = await db.getAwards({
        type: sp.get('type') || '',
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 100,
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/managers') {
      const data = await db.getManagers({
        scope: sp.get('scope') || '',
        q: sp.get('q') || '',
        id: sp.get('id') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/market-values') {
      const data = await db.getMarketValues({
        tab: sp.get('tab') || 'nations',
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 50,
        confed: sp.get('confed') || '',
        country: sp.get('country') || '',
        pos: sp.get('pos') || '',
        q: sp.get('q') || '',
        id: sp.get('id') || '',
        sortBy: sp.get('sortBy') || '',
        sortDir: sp.get('sortDir') || 'desc'
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/superlatives') {
      const data = await db.getSuperlatives({
        category: sp.get('category') || '',
        q: sp.get('q') || '',
        id: sp.get('id') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/scandals') {
      const data = await db.getScandals({
        category: sp.get('category') || '',
        q: sp.get('q') || '',
        id: sp.get('id') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/transfers') {
      const data = await db.getTransfers({
        pos: sp.get('pos') || '',
        verdict: sp.get('verdict') || '',
        decade: sp.get('decade') || '',
        q: sp.get('q') || '',
        id: sp.get('id') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/classic-matches') {
      const data = await db.getClassicMatches({
        category: sp.get('category') || '',
        q: sp.get('q') || '',
        id: sp.get('id') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/on-this-day') {
      const data = await db.getOnThisDay({
        day: sp.get('day') || '',
        category: sp.get('category') || '',
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    if (pathname === '/api/db/custom-kits') {
      const items = await db.getCustomKits();
      return sendApiJson(req, res, 200, { ok: true, total: items.length, items });
    }

    if (pathname === '/api/db/logs') {
      const isLocal =
        !req.headers['x-forwarded-for'] &&
        ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket?.remoteAddress || '') &&
        /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host || '');

      let allowed = isLocal;
      if (!allowed && process.env.FH_LOGS_KEY) {
        const provided = String(req.headers['x-fh-logs-key'] || '');
        const expected = String(process.env.FH_LOGS_KEY);
        if (provided.length === expected.length && provided.length > 0) {
          try {
            allowed = crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
          } catch {}
        }
      }
      if (!allowed) {
        try {
          const guest = await require('./guest-api.cjs').resolve(req);
          if (guest?.account && guest.owner) {
            const adminEmails = new Set(
              String(process.env.FH_ADMIN_EMAILS || 'ducc2763@gmail.com')
                .split(',')
                .map((s) => s.trim().toLowerCase())
                .filter(Boolean)
            );
            const rows = await require('./guest-db.cjs').run(
              'SELECT email FROM player_accounts WHERE owner=? AND locked=0',
              guest.owner
            );
            const email = String(rows?.[0]?.email || '').trim().toLowerCase();
            if (email && adminEmails.has(email)) allowed = true;
          }
        } catch {}
      }
      if (!allowed) {
        return sendApiJson(req, res, 403, {
          ok: false,
          authRequired: true,
          error: 'Chỉ tài khoản quản trị mới được xem nhật ký hệ thống.'
        });
      }
      const data = await db.getLogs({
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 50,
        level: sp.get('level') || '',
        category: sp.get('category') || '',
        q: sp.get('q') || ''
      });
      return sendApiJson(req, res, 200, { ok: true, ...data });
    }

    return sendApiJson(req, res, 404, { ok: false, error: 'Endpoint không tồn tại' });
  } catch (err) {
    db.addLog({
      level: 'error',
      category: 'db',
      action: 'heritage_api_error',
      message: err?.message || 'Database API error',
      method: req.method,
      path: pathname,
      status: 500,
      meta: { code: err?.code || '' }
    }).catch(() => {});
    return sendApiJson(req, res, 500, { ok: false, error: 'Nguồn dữ liệu tạm thời không khả dụng' });
  }
}

module.exports = { handle };
