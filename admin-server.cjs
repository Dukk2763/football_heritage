require('./local-services.cjs').auto();
const runtime = require('./http-runtime.cjs');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const guestAPI = require('./guest-api.cjs');
const heritageDb = require('./heritage-db.cjs');
const redisCache = require('./redis-cache.cjs');
const publicCache = require('./public-cache.cjs');

const pages = {
  gallery: 'Bộ sưu tập', timeline: 'Dòng thời gian', about: 'Giới thiệu', champions: 'Lịch sử vô địch',
  'wc-archive': 'Nhánh đấu', legends: 'Huyền thoại', managers: 'HLV vĩ đại', 'market-value': 'Định giá 16/12/2026',
  superlatives: 'Những cái Nhất lịch sử', scandals: 'Hồ sơ Scandal lịch sử', ballondor: 'Quả bóng vàng', puskas: 'Puskás',
  'golden-shoe': 'Chiếc giày vàng', yashin: 'Găng tay vàng', 'golden-boy': 'Cậu bé vàng',
  stats: 'Ghi bàn và kiến tạo', tournaments: 'Lịch và BXH', fifa: 'BXH FIFA', compare: 'So sánh',
  quiz: 'Mini-game', community: 'Cộng đồng', 'club-map': 'Bản đồ', 'fc-awards': 'TOTY và TOTS',
  guesser: 'Đoán áo đấu', squad: 'Đội hình trong mơ', simulator: 'Giả lập giải đấu',
  classic: 'Trắc nghiệm', album: 'Mở pack và album', balls: 'Bóng thi đấu', stadiums: 'Sân vận động'
};

const sources = [
  ['fifa', 'BXH đội tuyển', 'FIFA', 'fifa-rankings-cache.json', async () => {
    const d = await require('./fifa-sync').syncAll();
    if (heritageDb.isConfigured() && d) await heritageDb.saveSportsSnapshot('fifa-rankings', 'Bảng xếp hạng FIFA Nam & Nữ', d, 1800).catch(() => {});
    return d;
  }],
  ['fixtures', 'Lịch đấu và bảng xếp hạng', 'ESPN', 'tournaments-data.js', async () => {
    const d = await require('./tournaments-sync').syncAll(true);
    if (heritageDb.isConfigured() && d) await heritageDb.saveTournamentsSnapshot(d).catch(() => {});
    return d;
  }],
  ['leaders', 'Ghi bàn và kiến tạo', 'ESPN', 'stats-leaders-cache.json', async () => {
    const d = await require('./stats-sync').syncAll(true);
    if (heritageDb.isConfigured() && d) await heritageDb.saveSportsSnapshot('stats-leaders', 'Vua phá lưới & Kiến tạo mùa giải live', d, 1800).catch(() => {});
    return d;
  }],
  ...Object.entries({
    'kits-data': 'Áo đấu (JS dự phòng)', 'world-kits-data': 'Áo đấu thế giới (JS dự phòng)', 'champion-kits-data': 'Áo vô địch (JS dự phòng)',
    'champions-data': 'Lịch sử vô địch (JS dự phòng)', 'wc-archive-data': 'World Cup (JS dự phòng)', 'continental-archive-data': 'Giải châu lục (JS dự phòng)',
    'club-finals-data': 'Chung kết CLB (JS dự phòng)', 'nation-h2h-data': 'Đối đầu quốc gia', 'legends-data': 'Huyền thoại (JS dự phòng)',
    'ballondor-data': 'Quả bóng vàng (JS dự phòng)', 'puskas-data': 'Puskás (JS dự phòng)', 'team-squads-data': 'Đội hình thi đấu',
    'career-squads': 'Đội hình lịch sử (JS dự phòng)', 'club-players': 'Cầu thủ CLB', 'map-clubs': 'Bản đồ CLB (JS dự phòng)', 'club-cities': 'Địa điểm CLB (JS dự phòng)',
    'player-bios': 'Hồ sơ cầu thủ Album (JS dự phòng)', 'bio-extra': 'Ảnh & thông số cầu thủ Album (JS dự phòng)',
    'managers-data': 'HLV vĩ đại & Đội hình Best XI (JS)', 'market-values-data': 'Định giá ĐTQG, CLB & Cầu thủ 16/12/2026 (JS)',
    'superlatives-data': 'Những cái Nhất lịch sử bóng đá (JS)', 'scandals-data': 'Hồ sơ Bê bối & Scandal lịch sử (JS)'
  }).map(([id, label]) => [id, label, 'Nội bộ', id + '.js'])
];

for (const source of sources) {
  const id = source[0];
  if (['nation-h2h-data', 'club-players', 'team-squads-data'].includes(id)) {
    source[2] = id === 'nation-h2h-data' ? 'martj42' : 'ESPN';
    source[4] = async () => {
      await require('./admin-import.cjs').refresh(id);
      if (heritageDb.isConfigured()) {
        await require('./seed-heritage-db.cjs').seedAll({ overwrite: true }).catch(() => {});
      }
    };
  }
}

const day = (now = Date.now()) => new Date(now + 7 * 3600000).toISOString().slice(0, 10);
function info(file) {
  try {
    const { size, mtimeMs } = fs.statSync(path.join(__dirname, file));
    return { size, mtimeMs };
  } catch {
    return { size: 0, mtimeMs: null };
  }
}

async function readJsonBody(req, maxBytes = 2 * 1024 * 1024) {
  let raw = '';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    raw += chunk;
    if (Buffer.byteLength(raw) > maxBytes) {
      const err = new Error('Payload too large');
      err.status = 413;
      throw err;
    }
  }
  return JSON.parse(raw || '{}');
}

module.exports = function admin(port, opts = {}) {
  const folder = path.join(os.homedir(), '.footballheritage');
  const file = path.join(folder, 'traffic.json');
  let traffic = {}, storageError = false, pending;
  try {
    fs.mkdirSync(folder, { recursive: true });
    if (fs.existsSync(file)) traffic = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    storageError = true;
  }
  function save() {
    pending = null;
    if (storageError) return;
    try {
      fs.writeFileSync(file + '.tmp', JSON.stringify(traffic));
      fs.renameSync(file + '.tmp', file);
    } catch {
      storageError = true;
    }
  }
  process.on('exit', () => { if (pending) save(); });

  const jobs = require('./admin-jobs.cjs').createJobs(folder, sources, info);
  if (!opts.skipAutoJobs) {
    jobs.tick();
    setInterval(() => jobs.tick(), 15000).unref();
  }

  const reportsFile = path.join(__dirname, 'feedback-reports.json');
  function fallbackReports() {
    if (!fs.existsSync(reportsFile)) return [];
    return JSON.parse(fs.readFileSync(reportsFile, 'utf8')).reverse().map(({ sender, ...r }) => ({
      ...r,
      status: jobs.state.feedback[r.id] || 'new'
    }));
  }
  async function loadReports() {
    if (heritageDb.isConfigured()) {
      try { return await heritageDb.listFeedbackReports(); } catch {}
    }
    return fallbackReports();
  }
  const photoReqFile = path.join(__dirname, 'photo-requests.json');
  const customMapFile = path.join(__dirname, 'assets', 'real-photos', 'custom-map.json');
  function fallbackPhotoRequests() {
    try {
      if (!fs.existsSync(photoReqFile)) return [];
      return JSON.parse(fs.readFileSync(photoReqFile, 'utf8'))
        .slice()
        .reverse()
        .map((r) => ({
          id: r.id,
          kitId: r.kitId,
          kitTitle: r.kitTitle || r.kitId,
          collectionType: r.collectionType || 'nations',
          photoUrl: r.photoUrl,
          currentPhoto: r.currentPhoto || '',
          senderShort: String(r.sender || '').slice(0, 8),
          guestCode: r.guestCode || '',
          status: r.status || 'pending',
          adminNote: r.adminNote || '',
          reviewedAt: r.reviewedAt || null,
          createdAt: r.createdAt
        }));
    } catch {
      return [];
    }
  }
  async function loadPhotoRequests() {
    if (heritageDb.isConfigured()) {
      try { return await heritageDb.listPhotoApprovalRequests(); } catch {}
    }
    return fallbackPhotoRequests();
  }
  async function loadTraffic() {
    if (heritageDb.isConfigured()) {
      try {
        const dbTraffic = await heritageDb.getTrafficMap();
        if (Object.keys(dbTraffic).length) return dbTraffic;
      } catch {}
    }
    return traffic;
  }

  const subscribers = new Set();
  function broadcast(event) {
    for (const client of subscribers) {
      if (!client.write('data: ' + JSON.stringify(event) + '\n\n')) client.destroy();
    }
  }
  const heartbeat = setInterval(() => {
    for (const client of subscribers) client.write(': heartbeat\n\n');
  }, 20000);
  heartbeat.unref();

  const origin = 'http://127.0.0.1:' + port;
  const auth=require('./admin-auth.cjs').create(opts.authDir);
  const loginPage=fs.readFileSync(path.join(__dirname,'admin-login.html'),'utf8');
  const loginJS=fs.readFileSync(path.join(__dirname,'admin-login.js'),'utf8');
  const pageRoutes = new Set(['/', '/overview', '/database', '/redis', '/visitors', '/sources', '/photo-requests', '/feedback', '/logs']);
  const assets = new Map([
    ['/feedback-types.js', ['feedback-types.js', 'text/javascript']],
    ['/admin.css', ['admin.css', 'text/css']],
    ['/admin.js', ['admin.js', 'text/javascript']]
  ]);

  const server = http.createServer(async (req, res) => {
    if (!runtime.guard(req, res, true)) return;
    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(data));
    };
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' https: http: data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'");
    if (req.headers.host !== '127.0.0.1:' + port || (req.headers.origin && req.headers.origin !== origin)) return send(403, null);

    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Cross-Origin-Opener-Policy','same-origin');
    let parsed;
    try{parsed=new URL(req.url,origin)}catch{return send(400,null)}
    const pathname = parsed.pathname;
    const params = parsed.searchParams;
    const session=auth.read(req);
    if(req.method==='GET'&&pathname==='/login.js'){
      res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'});return res.end(loginJS);
    }
    if(req.method==='GET'&&pathname==='/change-password'){
      if(!session){res.writeHead(303,{Location:'/login'});return res.end()}
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
      return res.end(loginPage.replace('<body>','<body data-change="yes">'));
    }
    if(req.method==='GET'&&pathname==='/login'){
      if(session){res.writeHead(303,{Location:'/overview'});return res.end()}
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
      return res.end(loginPage.replace('<body>',auth.needsSetup()?'<body data-setup="yes">':'<body>'));
    }
    if(pathname.startsWith('/auth/')){
      if(req.method!=='POST'||req.headers.origin!==origin||req.headers['x-fh-admin']!=='1'||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(403,null);
      return auth.action(req,res,pathname,send);
    }
    if(!session){
      if(req.method==='GET'&&pageRoutes.has(pathname)&&req.headers['x-fh-admin']!=='1'){
        res.writeHead(303,{Location:'/login'});return res.end();
      }
      return send(401,null);
    }

    if (req.method === 'GET' && pathname === '/feedback-stream') {
      if ((req.headers.origin !== origin && req.headers['sec-fetch-site'] !== 'same-origin') || req.headers.accept !== 'text/event-stream') return send(403, null);
      if (subscribers.size >= 20) return send(429, null);
      res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' });
      res.write('retry: 3000\n\n');
      subscribers.add(res);
      auth.attach(session,res);
      res.on('close', () => subscribers.delete(res));
      return;
    }

    if (req.method === 'GET' && req.headers['x-fh-admin'] !== '1' && pageRoutes.has(pathname)) {
      return fs.readFile(path.join(__dirname, 'admin.html'), (err, content) => {
        if (err) return send(404, null);
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(content);
      });
    }

    if (req.method === 'GET' && assets.has(pathname)) {
      const [name, type] = assets.get(pathname);
      return fs.readFile(path.join(__dirname, name), (err, content) => {
        if (err) return send(404, null);
        res.writeHead(200, { 'Content-Type': type + '; charset=utf-8' });
        res.end(content);
      });
    }

    if (req.method === 'GET' && pathname.startsWith('/assets/')) {
      const relAsset = pathname.replace(/^\/+/, '');
      const fullAsset = path.resolve(__dirname, relAsset);
      if (fullAsset.startsWith(__dirname + path.sep) && runtime.publicPath(relAsset) && fs.existsSync(fullAsset)) {
        const ext = path.extname(fullAsset).toLowerCase();
        const mime = ext === '.svg' ? 'image/svg+xml' : ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
        res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'public, max-age=300' });
        fs.createReadStream(fullAsset).pipe(res);
        return;
      }
      return send(404, null);
    }

    if (req.headers['x-fh-admin'] !== '1') return send(403, null);

    // -------------------- GET ENDPOINTS --------------------
    if(req.method==='GET'&&pathname==='/players/mail')return send(200,require('./player-mail.cjs').status());
    if(req.method==='GET'&&pathname==='/players/sessions'){
      try{return send(200,await require('./guest-db.cjs').sessions(params.get('code')||''))}catch{return send(503,null)}
    }
    if (req.method === 'GET' && pathname === '/guests') {
      try {
        const offset = Math.max(0, Math.min(10000000, parseInt(params.get('offset'), 10) || 0));
        return send(200, await require('./guest-db.cjs').list(params.get('q') || '', offset,params.get('registered')==='1'));
      } catch {
        return send(503, null);
      }
    }

    if (req.method === 'GET' && pathname === '/online') {
      purgeOnline();
      return send(200, Array.from(online.values(), ({ touched, ...row }) => row).reverse());
    }

    if (req.method === 'GET' && pathname === '/reports') {
      try { return send(200, await loadReports()); } catch { return send(500, null); }
    }

    if (req.method === 'GET' && pathname === '/photo-requests') {
      try { return send(200, { ok: true, items: await loadPhotoRequests() }); } catch { return send(500, { ok: false }); }
    }

    if (req.method === 'GET' && pathname === '/overview') {
      const [feedback, photoRequests, liveTraffic, dbStatus, redisStatus] = await Promise.all([
        loadReports().catch(() => null),
        loadPhotoRequests().catch(() => []),
        loadTraffic().catch(() => traffic),
        heritageDb.getDatabaseStatus().catch(() => ({ enabled: false, connected: false })),
        redisCache.inspect('fh:*').catch(() => ({ connected: false, keys: [], info: {} }))
      ]);
      return send(200, {
        pages,
        traffic: liveTraffic,
        today: day(),
        storageError,
        feedback,
        photoRequests,
        dbStatus,
        redisStatus: {
          connected: redisStatus.connected,
          info: redisStatus.info || {},
          keyCount: (redisStatus.keys || []).length,
          ttlCount: (redisStatus.keys || []).filter((k) => k.ttl > 0).length
        },
        jobError: jobs.error,
        history: jobs.state.history,
        sources: sources.map(([id, name, provider, file, refresh]) => ({
          id, name, provider, file, refresh: !!refresh, ...info(file), status: jobs.status(id), schedule: jobs.state.schedules[id]
        }))
      });
    }

    // PostgreSQL Table CRUD (GET)
    if (req.method === 'GET' && pathname === '/db/tables') {
      try {
        const tables = await heritageDb.getAdminTablesOverview();
        return send(200, { ok: true, enabled: heritageDb.isConfigured(), tables });
      } catch (e) {
        return send(503, { ok: false, error: e.message });
      }
    }

    if (req.method === 'GET' && pathname === '/db/rows') {
      try {
        const result = await heritageDb.adminListRows(params.get('table') || '', {
          q: params.get('q') || '',
          filter: params.get('filter') || '',
          offset: params.get('offset') || 0,
          limit: params.get('limit') || 25
        });
        return send(200, { ok: true, ...result });
      } catch (e) {
        return send(400, { ok: false, error: e.message });
      }
    }

    if (req.method === 'GET' && pathname === '/db/row') {
      try {
        const row = await heritageDb.adminGetRow(params.get('table') || '', params.get('id') || '');
        if (!row) return send(404, { ok: false, error: 'Không tìm thấy bản ghi' });
        return send(200, { ok: true, row });
      } catch (e) {
        return send(400, { ok: false, error: e.message });
      }
    }

    // Redis Cache & TTL Viewer (GET)
    if (req.method === 'GET' && pathname === '/redis/status') {
      try {
        const q = (params.get('q') || '').trim();
        const pattern = q ? `*${q.replace(/[^a-zA-Z0-9:_-]/g, '')}*` : '*';
        const state = await redisCache.inspect(pattern);
        return send(200, { ok: true, ...state });
      } catch (e) {
        return send(503, { ok: false, error: e.message });
      }
    }

    if (req.method === 'GET' && pathname === '/redis/key') {
      try {
        const detail = await redisCache.getKeyDetail(params.get('key') || '');
        if (!detail) return send(404, { ok: false, error: 'Key không tồn tại hoặc đã hết TTL' });
        return send(200, { ok: true, ...detail });
      } catch (e) {
        return send(400, { ok: false, error: e.message });
      }
    }

    // -------------------- POST ENDPOINTS --------------------
    if (req.method === 'GET' && pathname === '/logs/data') {
      try {
        const result = await heritageDb.getLogs({
          page: params.get('page') || 1,
          limit: params.get('limit') || 50,
          level: params.get('level') || '',
          category: params.get('category') || '',
          q: params.get('q') || ''
        });
        return send(200, { ok: true, ...result });
      } catch (e) {
        return send(500, { ok: false, error: e.message });
      }
    }

    if (req.method !== 'POST' || req.headers.origin !== origin) return send(403, null);

    if(pathname==='/players/mail'){
      try{
        const {user,password}=await readJsonBody(req,2048);
        await require('./player-mail.cjs').configure(user,password);
        return send(200,{ok:true});
      }catch{return send(400,null)}
    }
    if(pathname==='/players/revoke'){
      try{
        const {code,id}=await readJsonBody(req,2048);
        if(!/^[a-f0-9]{12}$/.test(code)||!(/^[a-f0-9]{24}$/.test(id)||id==='all'))return send(400,null);
        return send(await require('./guest-db.cjs').revoke(code,id)?200:409,{});
      }catch{return send(400,null)}
    }
    if(pathname==='/players/lock'){
      try{
        const {code,locked}=await readJsonBody(req,2048);
        if(!/^[a-f0-9]{12}$/.test(code)||typeof locked!=='boolean')return send(400,null);
        const changed=await require('./guest-db.cjs').setLocked(code,locked);
        return send(changed?200:409,{ok:changed});
      }catch{return send(400,null)}
    }
    if (pathname === '/photo-requests/review') {
      try {
        const { id, status, adminNote } = await readJsonBody(req, 16384);
        if (!id || !['approved', 'rejected'].includes(status)) {
          return send(400, { ok: false, error: 'Trạng thái xét duyệt không hợp lệ' });
        }
        const cleanNote = String(adminNote || '').trim().slice(0, 500);
        let reviewed = null;
        if (heritageDb.isConfigured()) {
          reviewed = await heritageDb.reviewPhotoApprovalRequest(String(id), status, cleanNote);
        }
        try {
          if (fs.existsSync(photoReqFile)) {
            const arr = JSON.parse(fs.readFileSync(photoReqFile, 'utf8'));
            const hit = arr.find((x) => x.id === id);
            if (hit) {
              hit.status = status;
              hit.adminNote = cleanNote;
              hit.reviewedAt = reviewed?.reviewedAt || Date.now();
              fs.writeFileSync(photoReqFile, JSON.stringify(arr, null, 2), 'utf8');
              if (!reviewed) {
                reviewed = {
                  id: hit.id,
                  kitId: hit.kitId,
                  kitTitle: hit.kitTitle || hit.kitId,
                  collectionType: hit.collectionType || 'nations',
                  photoUrl: hit.photoUrl,
                  status: hit.status,
                  adminNote: hit.adminNote,
                  reviewedAt: hit.reviewedAt,
                  createdAt: hit.createdAt
                };
              }
            }
          }
        } catch {}
        if (!reviewed) return send(404, { ok: false, error: 'Không tìm thấy yêu cầu duyệt ảnh' });

        if (status === 'approved') {
          try {
            const customMap = fs.existsSync(customMapFile) ? JSON.parse(fs.readFileSync(customMapFile, 'utf8')) : {};
            customMap[reviewed.kitId] = reviewed.photoUrl;
            fs.writeFileSync(customMapFile, JSON.stringify(customMap, null, 2), 'utf8');
          } catch {}
          publicCache.invalidate();
        }
        broadcast({ type: 'photo-reviewed', id: reviewed.id, status: reviewed.status, kitId: reviewed.kitId });
        return send(200, { ok: true, item: reviewed });
      } catch (e) {
        return send(e.status || 400, { ok: false, error: e.message });
      }
    }

    if (pathname === '/schedule' || pathname === '/feedback') {
      try {
        const { id, mode, value, status } = await readJsonBody(req, 4096);
        if (pathname === '/schedule') {
          if (jobs.error) return send(500, null);
          jobs.schedule(id, mode, value);
          return send(jobs.error ? 500 : 200, { ok: !jobs.error });
        } else {
          let updated = false;
          if (heritageDb.isConfigured()) {
            updated = await heritageDb.updateFeedbackStatus(id, status);
          }
          try { jobs.feedback(id, status); updated = true; } catch {}
          if (!updated) return send(404, null);
          broadcast({ type: 'status', id, status });
          return send(200, { ok: true });
        }
      } catch (e) {
        return send(e.status || 400, null);
      }
    }

    // PostgreSQL Table CRUD (POST)
    if (pathname === '/db/save') {
      try {
        const { table, record } = await readJsonBody(req, 2 * 1024 * 1024);
        const saved = await heritageDb.adminUpsertRow(table, record || {});
        return send(200, { ok: true, row: saved });
      } catch (e) {
        return send(e.status || 400, { ok: false, error: e.message });
      }
    }

    if (pathname === '/db/delete') {
      try {
        const { table, id } = await readJsonBody(req, 16384);
        const deleted = await heritageDb.adminDeleteRow(table, id);
        if (!deleted) return send(404, { ok: false, error: 'Không tìm thấy bản ghi để xóa' });
        return send(200, { ok: true });
      } catch (e) {
        return send(e.status || 400, { ok: false, error: e.message });
      }
    }

    if (pathname === '/db/reseed') {
      try {
        const { overwrite } = await readJsonBody(req, 4096);
        const result = await require('./seed-heritage-db.cjs').seedAll({ overwrite: Boolean(overwrite) });
        publicCache.invalidate();
        return send(200, result);
      } catch (e) {
        return send(500, { ok: false, error: e.message });
      }
    }

    if (pathname === '/logs/prune') {
      try {
        const { keep } = await readJsonBody(req, 4096);
        const deleted = await heritageDb.pruneLogs(Number(keep) || 500);
        return send(200, { ok: true, deleted });
      } catch (e) {
        return send(500, { ok: false, error: e.message });
      }
    }

    // Redis Cache & TTL Management (POST)
    if (pathname === '/redis/warm') {
      try {
        const { ttl } = await readJsonBody(req, 4096);
        const result = await heritageDb.warmRedisCache(Number(ttl) || 3600);
        return send(200, { ok: true, ...result });
      } catch (e) {
        return send(500, { ok: false, error: e.message });
      }
    }

    if (pathname === '/redis/set') {
      try {
        const { key, value, ttl } = await readJsonBody(req, 512 * 1024);
        const cleanKey = String(key || '').trim();
        if (!cleanKey) return send(400, { ok: false, error: 'Thiếu tên key Redis' });
        const ttlSec = Math.max(10, Math.min(604800, Number(ttl) || 3600));
        const ok = await redisCache.setRaw(cleanKey, typeof value === 'string' ? value : JSON.stringify(value), ttlSec);
        return send(ok ? 200 : 503, { ok, key: redisCache.fullKey(cleanKey), ttl: ttlSec });
      } catch (e) {
        return send(400, { ok: false, error: e.message });
      }
    }

    if (pathname === '/redis/expire') {
      try {
        const { key, ttl } = await readJsonBody(req, 4096);
        const ok = await redisCache.extendTtl(String(key || ''), Number(ttl) || 3600);
        return send(ok ? 200 : 404, { ok });
      } catch (e) {
        return send(400, { ok: false, error: e.message });
      }
    }

    if (pathname === '/redis/delete') {
      try {
        const { key, flushAll } = await readJsonBody(req, 4096);
        let removed = 0;
        if (flushAll) {
          removed = await redisCache.delPrefix('fh:');
          publicCache.invalidate();
        } else if (key) {
          removed = await redisCache.del(String(key));
          publicCache.invalidate();
        }
        return send(200, { ok: true, removed });
      } catch (e) {
        return send(400, { ok: false, error: e.message });
      }
    }

    if (pathname === '/sync/all') {
      const results = await Promise.all(jobs.live.map(async ([id]) => ({ id, status: (await jobs.run(id, 'Tất cả')).status })));
      const files = sources.filter((s) => !s[4]);
      return send(200, { results, checked: files.length, missing: files.filter((s) => !info(s[3]).size).map((s) => s[1]) });
    }

    const source = jobs.live.find(([id]) => pathname === '/sync/' + id);
    if (!source) return send(404, null);
    const id = source[0];
    if (jobs.status(id) === 'Đang cập nhật') return send(409, null);
    const { status } = await jobs.run(id, 'Thủ công');
    send(200, { status });
  });

  runtime.limits(server, true);
  server.on('error', (err) => console.error('Quản trị:', err.message));
  server.listen(port, '127.0.0.1', () => console.log('Quản trị trên máy này:', origin));

  // Only the live admin list keeps connection details. Traffic totals stay anonymous.
  const online = new Map();
  function purgeOnline() {
    const cutoff = Date.now() - 60000;
    for (const [id, row] of online) {
      if (row.lastSeen > cutoff) break;
      online.delete(id);
    }
  }
  setInterval(purgeOnline, 5000).unref();

  async function presence(req, res, view) {
    const guest = await guestAPI.resolve(req);
    if (!guest) return;
    const id = guest.code;
    const ip = req.socket.remoteAddress?.replace(/^::ffff:/, '') || '—';
    const now = Date.now(), previous = online.get(id);
    if (!previous || now - (previous.touched || 0) >= 60000) require('./guest-db.cjs').touch(guest.owner).catch(() => {});
    online.delete(id);
    if (online.size >= 10000) online.delete(online.keys().next().value);
    online.set(id, {
      id, ip,
      touched: previous && now - previous.touched < 60000 ? previous.touched : now,
      page: pages[view],
      since: previous && now - previous.lastSeen < 60000 ? previous.since : now,
      lastSeen: now
    });
  }

  function visit(req, res, view) {
    if (['1', 'ping'].includes(req.headers['x-fh-view']) && Object.hasOwn(pages, view)) presence(req, res, view).catch(()=>{});
    if (req.headers['x-fh-view'] === '1' && Object.hasOwn(pages, view)) {
      const date = day();
      if (!traffic[date]) {
        traffic[date] = {};
        for (const old of Object.keys(traffic)) if (old < day(Date.now() - 89 * 86400000)) delete traffic[old];
      }
      traffic[date][view] = (traffic[date][view] || 0) + 1;
      if (!pending) pending = setTimeout(save, 500);
      if (heritageDb.isConfigured()) {
        heritageDb.recordTrafficVisit(date, view, 1).catch(() => {});
      }
    }
    res.writeHead(204);
    res.end();
  }

  return {
    server,
    adminSession:auth.read,
    visit,
    fromWeb: jobs.fromWeb,
    completedAt: (id) => jobs.state.completed?.[id],
    notifyFeedback: () => broadcast({ type: 'new' }),
    notifyPhotoRequest: (entry) => broadcast({ type: 'photo-request', id: entry?.id || '', kitTitle: entry?.kitTitle || '' })
  };
};

if (require.main === module) {
  const port = Number(process.env.FH_ADMIN_PORT || 8091);
  module.exports(port);
}
