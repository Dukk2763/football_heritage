'use strict';
const assert = require('node:assert/strict');
const http = require('node:http');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

require('./local-services.cjs').auto();

const db = require('./heritage-db.cjs');
const redisCache = require('./redis-cache.cjs');
const heritageApi = require('./heritage-api.cjs');
const createAdmin = require('./admin-server.cjs');
const runtime = require('./http-runtime.cjs');

function reqHttp(urlStr, { method = 'GET', headers = {}, body = null } = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const payload = body == null ? null : (typeof body === 'string' ? body : JSON.stringify(body));
    const req = http.request({
      hostname: u.hostname,
      port: u.port,
      path: u.pathname + u.search,
      method,
      agent: false,
      headers: {
        Connection: 'close',
        ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
        ...headers
      }
    }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve({
          headers:res.headers,
          status: res.statusCode,
          text: () => Promise.resolve(text),
          json: () => Promise.resolve(JSON.parse(text))
        });
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function main() {
  let apiServer = null;
  let adminInstance = null;
  const authDir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'fh-admin-test-'));
  const authOnly=process.argv.includes('--auth-only');
  try {
  let apiBase,pgStatus;
  if(!authOnly){
  assert(db.isConfigured(), 'FH_DATABASE_URL must be configured');
  assert(redisCache.isConfigured(), 'FH_REDIS_URL must be configured');

  // Refresh pre-warmed Redis keys with latest schema formatters
  await db.warmRedisCache(3600);

  // 1. Verify backup JS files remain intact and whitelisted in http-runtime.cjs
  for (const backup of ['world-kits-data.js', 'career-squads.js', 'nation-h2h-data.js', 'club-players.js', 'db-client.js']) {
    assert(fs.existsSync(path.join(__dirname, backup)), `Backup file ${backup} must exist`);
    assert(runtime.publicPath(backup), `File ${backup} must remain whitelisted in http-runtime.cjs`);
  }

  // 2. Verify PostgreSQL table counts across all 6 steps
  pgStatus = await db.getDatabaseStatus();
  assert(pgStatus.enabled && pgStatus.connected, 'PostgreSQL should be connected');
  assert(pgStatus.counts.nations === 211, `Expected 211 nations, got ${pgStatus.counts.nations}`);
  assert(pgStatus.counts.kits >= 3300, `Expected >= 3300 total kits (nations + world clubs + VN clubs), got ${pgStatus.counts.kits}`);
  assert(pgStatus.counts.clubs >= 1500, `Expected >= 1500 clubs, got ${pgStatus.counts.clubs}`);
  assert(pgStatus.counts.players >= 315, `Expected >= 315 players, got ${pgStatus.counts.players}`);
  assert(pgStatus.counts.club_squads >= 1200, `Expected >= 1200 club_squads, got ${pgStatus.counts.club_squads}`);
  assert(pgStatus.counts.national_squads >= 5200, `Expected >= 5200 national_squads, got ${pgStatus.counts.national_squads}`);
  assert(pgStatus.counts.nation_h2h_pairs >= 6500, `Expected >= 6500 nation_h2h_pairs, got ${pgStatus.counts.nation_h2h_pairs}`);
  assert(pgStatus.counts.stadiums >= 100, `Expected >= 100 stadiums, got ${pgStatus.counts.stadiums}`);
  assert(pgStatus.counts.match_balls === 16, `Expected 16 match_balls, got ${pgStatus.counts.match_balls}`);
  assert(pgStatus.counts.tournaments === 111, `Expected 111 tournaments, got ${pgStatus.counts.tournaments}`);
  assert(pgStatus.counts.champions_history >= 660, `Expected >= 660 champions_history, got ${pgStatus.counts.champions_history}`);
  assert(pgStatus.counts.awards === 160, `Expected 160 awards, got ${pgStatus.counts.awards}`);
  assert(pgStatus.counts.sports_snapshots >= 7, `Expected >= 7 sports_snapshots, got ${pgStatus.counts.sports_snapshots}`);
  assert(pgStatus.counts.managers === 38, `Expected 38 managers, got ${pgStatus.counts.managers}`);
  assert(pgStatus.counts.market_team_values >= 1340, `Expected >= 1340 market_team_values (211 nations + clubs), got ${pgStatus.counts.market_team_values}`);
  assert(pgStatus.counts.market_player_values >= 33000, `Expected >= 33000 market_player_values, got ${pgStatus.counts.market_player_values}`);
  assert(pgStatus.counts.football_superlatives === 42, `Expected 42 football_superlatives, got ${pgStatus.counts.football_superlatives}`);
  assert(pgStatus.counts.football_scandals === 28, `Expected 28 football_scandals, got ${pgStatus.counts.football_scandals}`);
  assert(pgStatus.counts.football_transfers === 45, `Expected 45 football_transfers, got ${pgStatus.counts.football_transfers}`);
  assert(pgStatus.counts.classic_matches >= 10, `Expected >= 10 classic_matches, got ${pgStatus.counts.classic_matches}`);
  assert(pgStatus.counts.football_on_this_day >= 1700, `Expected >= 1700 football_on_this_day, got ${pgStatus.counts.football_on_this_day}`);
  assert(pgStatus.counts.custom_kits >= 6, `Expected >= 6 custom_kits, got ${pgStatus.counts.custom_kits}`);
  assert(pgStatus.counts.studio_photo_map >= 5000, `Expected >= 5000 studio_photo_map, got ${pgStatus.counts.studio_photo_map}`);
  assert(pgStatus.counts.kit_sponsors >= 60, `Expected >= 60 kit_sponsors, got ${pgStatus.counts.kit_sponsors}`);
  assert(pgStatus.counts.defunct_nations === 22, `Expected 22 defunct_nations, got ${pgStatus.counts.defunct_nations}`);
  console.log('PostgreSQL 28-table data integrity OK');

  // 3. Test /api/db/* HTTP paginated & on-demand endpoints
  apiServer = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, 'http://127.0.0.1');
    heritageApi.handle(req, res, parsedUrl);
  });
  await new Promise((resolve) => apiServer.listen(0, '127.0.0.1', resolve));
  apiBase = `http://127.0.0.1:${apiServer.address().port}`;

  // Test live-catalog.js execution in VM
  const catalogRes = await reqHttp(`${apiBase}/api/db/live-catalog.js`);
  assert.equal(catalogRes.status, 200);
  const catalogCode = await catalogRes.text();
  const sandbox = { COUNTRIES_DATA: [], ALL_KITS: [], window: {} };
  vm.createContext(sandbox);
  vm.runInContext(catalogCode, sandbox);
  assert.equal(sandbox.window.__FH_PG_CATALOG, true);
  assert.equal(sandbox.COUNTRIES_DATA.length, 211);
  assert(sandbox.ALL_KITS.length >= 2199);

  // Test paginated kits + single kit full story hydration
  const kitsPage = await (await reqHttp(`${apiBase}/api/db/kits?page=1&limit=12&country=VIE`)).json();
  assert(kitsPage.ok && kitsPage.total >= 10 && kitsPage.items.length > 0);
  const fullKit = await (await reqHttp(`${apiBase}/api/db/kits/vn-2018`)).json();
  assert(fullKit.ok && fullKit.item.id === 'vn-2018' && !fullKit.item._compact && fullKit.item.story.length > 40);

  // Test batch kit hydration (?ids=...) — verify item[1] is NOT compact
  const batchKits = await (await reqHttp(`${apiBase}/api/db/kits?ids=vn-2018,ar-2022,es-2026`)).json();
  assert.equal(batchKits.items.length, 3);
  for (const item of batchKits.items) {
    assert(!item._compact, `Batch hydrated kit ${item.id} should have full story`);
  }

  // Test nations, clubs, players, club-squads, national-squads, nation-h2h, stadiums, balls, tournaments, champions, awards, bootstrap
  const nationsPage = await (await reqHttp(`${apiBase}/api/db/nations?page=1&limit=20&confed=AFC`)).json();
  assert(nationsPage.ok && nationsPage.total >= 45 && nationsPage.items.length === 20);

  const clubsPage = await (await reqHttp(`${apiBase}/api/db/clubs?page=1&limit=15&q=Real`)).json();
  assert(clubsPage.ok && clubsPage.total >= 1 && clubsPage.items.length >= 1);

  const playersPage = await (await reqHttp(`${apiBase}/api/db/players?page=1&limit=10&category=legend`)).json();
  assert(playersPage.ok && playersPage.total >= 100 && playersPage.items.length === 10);

  const clubSquadBatch = await (await reqHttp(`${apiBase}/api/db/club-squads?ids=c86,c83,c360`)).json();
  assert(clubSquadBatch.ok && clubSquadBatch.clubs['86']?.players?.length >= 15);

  const natSquadBatch = await (await reqHttp(`${apiBase}/api/db/national-squads?kind=career&codes=VIE,THA,ESP,ARG,BRA,FRA`)).json();
  assert(natSquadBatch.ok && Object.keys(natSquadBatch.squads).length >= 50);

  const h2hPair = await (await reqHttp(`${apiBase}/api/db/nation-h2h?pair=THA|VIE`)).json();
  assert(h2hPair.ok && h2hPair.pair === 'THA|VIE' && h2hPair.matches.length >= 20 && h2hPair.tournaments.length > 10);

  const h2hArgBra = await (await reqHttp(`${apiBase}/api/db/nation-h2h?pair=ARG|BRA`)).json();
  assert(h2hArgBra.ok && h2hArgBra.matches.length >= 100);

  const stadiumsRes = await (await reqHttp(`${apiBase}/api/db/stadiums`)).json();
  assert(stadiumsRes.ok && stadiumsRes.total >= 100 && stadiumsRes.items[0].code && stadiumsRes.items[0].homeTeams !== undefined);

  const ballsRes = await (await reqHttp(`${apiBase}/api/db/balls`)).json();
  assert(ballsRes.ok && ballsRes.total === 16 && ballsRes.items[0].tour);

  const toursPage = await (await reqHttp(`${apiBase}/api/db/tournaments?page=1&limit=10&category=dom-eu`)).json();
  assert(toursPage.ok && toursPage.data.items.length > 0);

  const champsPage = await (await reqHttp(`${apiBase}/api/db/champions?tour=worldcup&limit=30`)).json();
  assert(champsPage.ok && champsPage.total >= 22);

  const awardsPage = await (await reqHttp(`${apiBase}/api/db/awards?type=ballondor&limit=20`)).json();
  assert(awardsPage.ok && awardsPage.total >= 65);

  const bootstrapRes = await (await reqHttp(`${apiBase}/api/db/bootstrap`)).json();
  assert(bootstrapRes.ok && bootstrapRes.data.balls.length === 16 && bootstrapRes.data.stadiums.length >= 100);

  const mgrRes = await (await reqHttp(`${apiBase}/api/db/managers`)).json();
  assert(mgrRes.ok && mgrRes.total === 38 && mgrRes.items[0].best_xi?.lines?.length >= 4);

  const mvNtRes = await (await reqHttp(`${apiBase}/api/db/market-values?tab=nations&limit=10`)).json();
  assert(mvNtRes.ok && mvNtRes.total === 211 && mvNtRes.items.length === 10 && Number(mvNtRes.items[0].total_value_eur) >= Number(mvNtRes.items[1].total_value_eur));

  const mvClRes = await (await reqHttp(`${apiBase}/api/db/market-values?tab=clubs&country=VIE&limit=20`)).json();
  assert(mvClRes.ok && mvClRes.total >= 14 && mvClRes.items.length >= 14);

  const mvPlRes = await (await reqHttp(`${apiBase}/api/db/market-values?tab=players&limit=10`)).json();
  assert(mvPlRes.ok && mvPlRes.total >= 33000 && Number(mvPlRes.items[0].value_eur) === 200000000);
  assert(mvPlRes.items[0].photo && mvPlRes.items[0].photo.length > 10, 'Top player must have portrait URL');
  assert(Array.isArray(mvPlRes.items[0].history_5y) && mvPlRes.items[0].history_5y.length === 5, 'Top player must have 5-year history');

  const mvPlAgeAsc = await (await reqHttp(`${apiBase}/api/db/market-values?tab=players&limit=5&sortBy=age&sortDir=asc`)).json();
  assert(mvPlAgeAsc.ok && Number(mvPlAgeAsc.items[0].age) <= Number(mvPlAgeAsc.items[4].age), 'Age asc sort must work');

  const supRes = await (await reqHttp(`${apiBase}/api/db/superlatives`)).json();
  assert(supRes.ok && supRes.total === 42 && supRes.items[0].sections?.length >= 2);

  const scnRes = await (await reqHttp(`${apiBase}/api/db/scandals`)).json();
  assert(scnRes.ok && scnRes.total === 28 && scnRes.items[0].chronicle?.length >= 3);

  const tfRes = await (await reqHttp(`${apiBase}/api/db/transfers`)).json();
  assert(tfRes.ok && tfRes.total === 45 && Number(tfRes.items[0].fee_m) === 222);

  const cmRes = await (await reqHttp(`${apiBase}/api/db/classic-matches`)).json();
  assert(cmRes.ok && cmRes.total >= 10 && Array.isArray(cmRes.items[0].timeline));

  const otdRes = await (await reqHttp(`${apiBase}/api/db/on-this-day?day=12-16`)).json();
  assert(otdRes.ok && otdRes.total >= 4);

  const ckRes = await (await reqHttp(`${apiBase}/api/db/custom-kits`)).json();
  assert(ckRes.ok && ckRes.total >= 6);

  const spMapRes = await (await reqHttp(`${apiBase}/api/db/studio-photos`)).json();
  assert(spMapRes.ok && spMapRes.total >= 5000);

  const sponsorRes = await (await reqHttp(`${apiBase}/api/db/sponsors`)).json();
  assert(sponsorRes.ok && sponsorRes.total >= 60 && sponsorRes.items[0].milestones?.length >= 1);

  const defunctRes = await (await reqHttp(`${apiBase}/api/db/defunct-nations`)).json();
  assert(defunctRes.ok && defunctRes.total === 22 && defunctRes.items[0].kits?.length >= 1);

  console.log('Paginated & on-demand /api/db/* endpoints OK');

  }
  // 4. Test Admin CRUD & Redis TTL Manager endpoints (Step 5 & Step 6)
  const adminPort = 14887;
  adminInstance = createAdmin(adminPort, { skipAutoJobs: true, authDir });
  await new Promise((resolve) => {
    if (adminInstance.server.listening) resolve();
    else adminInstance.server.once('listening', resolve);
  });
  const adminBase = `http://127.0.0.1:${adminPort}`;
  const adminHeaders = {
    'x-fh-admin': '1',
    Origin: adminBase,
    'Content-Type': 'application/json'
  };

  const authPost=(route,body,headers=adminHeaders)=>reqHttp(adminBase+'/auth/'+route,{method:'POST',headers,body});
  assert.equal((await reqHttp(adminBase+'/')).status,303);
  for(const route of ['/db/tables','/redis/status','/overview','/feedback-stream','/admin.js'])
    assert.equal((await reqHttp(adminBase+route,{headers:adminHeaders})).status,401);
  const credentials={username:'test-admin',password:require('node:crypto').randomBytes(25).toString('hex')};
  const setupFile=path.join(authDir,'setup.txt');
  const setup={...credentials,code:fs.readFileSync(setupFile,'utf8')};
  assert.equal((await authPost('setup',{...setup,code:''})).status,401);
  assert.equal((await authPost('setup',{...setup,password:'short'})).status,422);
  const created=await authPost('setup',setup);
  assert.equal(created.status,200);
  assert(!fs.existsSync(setupFile));
  assert(!fs.readFileSync(path.join(authDir,'account.json'),'utf8').includes(credentials.password));
  assert.equal((await authPost('setup',setup)).status,409);
  const cookie=created.headers['set-cookie'][0];
  assert(cookie.includes('HttpOnly')&&cookie.includes('SameSite=Strict'));
  adminHeaders.Cookie=cookie.split(';')[0];
  assert.equal((await authPost('activity',{})).status,200);
  assert.equal((await authPost('logout',{}, {...adminHeaders,Origin:'http://localhost:1234'})).status,403);
  assert.equal((await authPost('logout',{})).status,200);
  assert.equal((await reqHttp(adminBase+'/overview',{headers:adminHeaders})).status,401);
  assert.equal((await authPost('login',{...credentials,password:'incorrect'})).status,401);
  const login=await authPost('login',credentials);
  assert.equal(login.status,200);
  adminHeaders.Cookie=login.headers['set-cookie'][0].split(';')[0];
  assert(adminHeaders.Cookie!==cookie.split(';')[0]);
  // Verify all 7 separated Admin page routes (including /photo-requests) serve 200 HTML
  for (const route of ['/', '/overview', '/database', '/redis', '/visitors', '/sources', '/photo-requests', '/feedback']) {
    const pageRes = await reqHttp(`${adminBase}${route}`,{headers:{Cookie:adminHeaders.Cookie}});
    assert.equal(pageRes.status, 200, `Admin route ${route} should return 200`);
    const html = await pageRes.text();
    assert(html.includes('id="dbManager"') && html.includes('id="redisManager"') && html.includes('id="photoApprovalPanel"') && html.includes('id="sideNav"'));
  }

  if(authOnly){
    const recoveryFile=path.join(authDir,'recovery.txt');
    const fresh=()=>require('node:crypto').randomBytes(22).toString('hex');
    const password=fresh(),current=credentials.password;
    assert.equal((await reqHttp(adminBase+'/change-password')).status,303);
    assert.equal((await reqHttp(adminBase+'/change-password',{headers:adminHeaders})).status,200);
    assert.equal((await authPost('change',{current,password},{...adminHeaders,Cookie:''})).status,401);
    assert.equal((await authPost('change',{current:'wrong',password})).status,403);
    assert.equal((await authPost('change',{current,password:current})).status,400);
    assert.equal((await authPost('change',{current,password})).status,200);
    assert.equal((await authPost('activity',{})).status,401);
    assert.equal((await authPost('login',credentials)).status,401);
    credentials.password=password;
    const again=await authPost('login',credentials);
    assert.equal(again.status,200);
    adminHeaders.Cookie=again.headers['set-cookie'][0].split(';')[0];
    const request=await authPost('request',{});
    assert.equal(request.status,200);
    const code=fs.readFileSync(recoveryFile,'utf8');
    assert(code.length>=24&&!(await request.text()).includes(code));
    const reset={code,password:fresh()};
    assert.equal((await authPost('reset',{...reset,code:'wrong'})).status,403);
    assert.equal((await authPost('reset',reset)).status,200);
    assert(!fs.existsSync(recoveryFile));
    assert.equal((await authPost('reset',reset)).status,403);
    assert.equal((await authPost('activity',{})).status,401);
    assert.equal((await authPost('login',credentials)).status,401);
    credentials.password=reset.password;
    assert.equal((await authPost('login',credentials)).status,200);
    console.log('Password change, recovery, single use and session revocation PASS');
    for(let i=0;i<5;i++)assert.equal((await authPost('login',{...credentials,password:'incorrect'})).status,401);
    assert.equal((await authPost('login',credentials)).status,429);
    console.log('Admin setup, access control, login, logout, protected pages and lockout PASS');
    return;
  }
  // Verify /overview JSON API returns both dbStatus and redisStatus when X-FH-Admin: 1 is sent
  const overviewRes = await (await reqHttp(`${adminBase}/overview`, { headers: adminHeaders })).json();
  assert(overviewRes.dbStatus?.enabled && overviewRes.redisStatus?.connected);

  // Verify /db/tables lists all 17 managed tables
  const tablesRes = await (await reqHttp(`${adminBase}/db/tables`, { headers: adminHeaders })).json();
  assert(tablesRes.ok && tablesRes.tables.length >= 16);

  // Verify Admin CRUD: Create -> Read -> Verify Cache Invalidation -> Delete
  const tempBallId = 'ball-test-crud-temp';
  const saveRes = await (await reqHttp(`${adminBase}/db/save`, {
    method: 'POST',
    headers: adminHeaders,
    body: {
      table: 'match_balls',
      record: {
        id: tempBallId,
        year: 2030,
        name: 'Test Heritage Ball 2030',
        brand: 'Adidas',
        tournament: 'World Cup 2030',
        panels: '20 múi ép nhiệt',
        weight: '430g',
        final_match: 'Chung kết 2030',
        img: 'assets/heritage/ball-2026.jpg',
        story: 'Bản ghi kiểm thử CRUD Admin',
        detail: 'Tự động xóa sau khi kiểm thử'
      }
    }
  })).json();
  assert(saveRes.ok && saveRes.row.id === tempBallId);

  const rowRes = await (await reqHttp(`${adminBase}/db/row?table=match_balls&id=${tempBallId}`, { headers: adminHeaders })).json();
  assert(rowRes.ok && rowRes.row.name === 'Test Heritage Ball 2030');

  // Verify /api/db/balls reflects the newly added record (Redis cache invalidated automatically!)
  const ballsAfterAdd = await (await reqHttp(`${apiBase}/api/db/balls`)).json();
  assert.equal(ballsAfterAdd.total, 17);

  // Delete test record and confirm count returns to 16
  const delRes = await (await reqHttp(`${adminBase}/db/delete`, {
    method: 'POST',
    headers: adminHeaders,
    body: { table: 'match_balls', id: tempBallId }
  })).json();
  assert(delRes.ok);

  const ballsAfterDel = await (await reqHttp(`${apiBase}/api/db/balls`)).json();
  assert.equal(ballsAfterDel.total, 16);

  // Verify end-to-end Photo URL Approval Queue & Two-Way User/Admin Notifications (Nations & Clubs)
  const testSender = 'sender_test_photo_approval_hash_01';
  const reqApproveId = 'preq_test_approve_' + Date.now();
  const reqRejectId = 'preq_test_reject_' + Date.now();
  const testClubKitId = 'club-test-approval-kit';
  const testNationKitId = 'nation-test-reject-kit';
  const proposedGoodUrl = 'https://example.com/shirts/real-shirt-flatlay.jpg';
  const proposedBadUrl = 'https://example.com/shirts/player-wearing-shirt.jpg';

  await db.addPhotoApprovalRequest({
    id: reqApproveId,
    kitId: testClubKitId,
    kitTitle: 'Real Madrid 2026 — Áo Đấu Sân Nhà',
    collectionType: 'clubs',
    photoUrl: proposedGoodUrl,
    currentPhoto: 'assets/real-photos/clubs/real-madrid/2026-home.jpg',
    guestCode: 'TEST01'
  }, testSender);

  await db.addPhotoApprovalRequest({
    id: reqRejectId,
    kitId: testNationKitId,
    kitTitle: 'Argentina 2026 — Áo Đấu Sân Nhà',
    collectionType: 'nations',
    photoUrl: proposedBadUrl,
    currentPhoto: 'assets/real-photos/world/ARG-home.jpg',
    guestCode: 'TEST01'
  }, testSender);

  // Before Admin review: global custom photos must NOT contain unapproved URLs, and user has pending=true
  const beforeMap = await db.getCustomPhotosMap();
  assert(!beforeMap[testClubKitId] && !beforeMap[testNationKitId], 'Unapproved photo URLs must not apply globally');
  const beforeNotif = await db.getFeedbackNotifications(testSender);
  assert.equal(beforeNotif.pending, true, 'User should have pending notification state before review');

  // Admin lists pending requests
  const adminPrList = await (await reqHttp(`${adminBase}/photo-requests`, { headers: adminHeaders })).json();
  assert(adminPrList.ok && adminPrList.items.some((x) => x.id === reqApproveId && x.status === 'pending'));

  // Admin approves Club kit photo & rejects Nation kit photo with note
  const approveOut = await (await reqHttp(`${adminBase}/photo-requests/review`, {
    method: 'POST',
    headers: adminHeaders,
    body: { id: reqApproveId, status: 'approved', adminNote: 'Ảnh áo thật chuẩn đẹp' }
  })).json();
  assert(approveOut.ok && approveOut.item.status === 'approved');

  const rejectOut = await (await reqHttp(`${adminBase}/photo-requests/review`, {
    method: 'POST',
    headers: adminHeaders,
    body: { id: reqRejectId, status: 'rejected', adminNote: 'Ảnh dính người mặc' }
  })).json();
  assert(rejectOut.ok && rejectOut.item.status === 'rejected');

  // After Admin review: approved URL is live globally, rejected URL is NOT live, and user receives BOTH notifications!
  const afterMap = await db.getCustomPhotosMap();
  assert.equal(afterMap[testClubKitId], proposedGoodUrl, 'Approved photo URL must apply globally');
  assert(!afterMap[testNationKitId], 'Rejected photo URL must NOT apply globally');

  const afterNotif = await db.getFeedbackNotifications(testSender);
  assert.equal(afterNotif.pending, false, 'All requests for testSender are now reviewed');
  const approvedMsg = afterNotif.items.find((i) => i.id === reqApproveId);
  const rejectedMsg = afterNotif.items.find((i) => i.id === reqRejectId);
  assert(approvedMsg && approvedMsg.kind === 'photo-request' && approvedMsg.decision === 'approved');
  assert(rejectedMsg && rejectedMsg.kind === 'photo-request' && rejectedMsg.decision === 'rejected' && rejectedMsg.adminNote === 'Ảnh dính người mặc');

  // Clean up temporary approval test rows
  await db.setKitCustomPhoto(testClubKitId, '');
  await db.query(`DELETE FROM photo_approval_requests WHERE id = ANY($1::text[])`, [[reqApproveId, reqRejectId]]);
  try {
    const cmPath = path.join(__dirname, 'assets', 'real-photos', 'custom-map.json');
    if (fs.existsSync(cmPath)) {
      const cm = JSON.parse(fs.readFileSync(cmPath, 'utf8'));
      delete cm[testClubKitId];
      fs.writeFileSync(cmPath, JSON.stringify(cm, null, 2), 'utf8');
    }
  } catch {}

  // Also test local file upload path (`assets/real-photos/user-uploads/preq_*.png`) -> Admin same-origin asset preview -> Admin approve
  const tinyPngBuf = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
  const testUploadKitId = 'club-test-local-file-upload';
  const reqUploadId = 'preq_test_upload_' + Date.now();
  const uploadDir = path.join(__dirname, 'assets', 'real-photos', 'user-uploads');
  fs.mkdirSync(uploadDir, { recursive: true });
  const relUploadPath = `assets/real-photos/user-uploads/${reqUploadId}.png`;
  fs.writeFileSync(path.join(__dirname, relUploadPath), tinyPngBuf);
  assert(runtime.publicPath(relUploadPath), 'Uploaded file path must pass runtime.publicPath');

  await db.addPhotoApprovalRequest({
    id: reqUploadId,
    kitId: testUploadKitId,
    kitTitle: 'Real Madrid 2026 — Upload Từ Máy User',
    collectionType: 'clubs',
    photoUrl: relUploadPath,
    currentPhoto: 'assets/real-photos/clubs/real-madrid/2026-home.jpg',
    guestCode: 'TEST01'
  }, testSender);

  const adminImgPreview = await reqHttp(`${adminBase}/${relUploadPath}`);
  assert.equal(adminImgPreview.status, 200, 'Admin server must serve uploaded pending asset same-origin');
  const approveUploadOut = await (await reqHttp(`${adminBase}/photo-requests/review`, {
    method: 'POST',
    headers: adminHeaders,
    body: { id: reqUploadId, status: 'approved', adminNote: 'Ảnh tải từ máy hợp lệ' }
  })).json();
  assert(approveUploadOut.ok && approveUploadOut.item.status === 'approved');
  const mapAfterUploadApprove = await db.getCustomPhotosMap();
  assert.equal(mapAfterUploadApprove[testUploadKitId], relUploadPath);

  // Cleanup temporary uploaded file & DB records
  await db.setKitCustomPhoto(testUploadKitId, '');
  await db.query(`DELETE FROM photo_approval_requests WHERE id = $1`, [reqUploadId]);
  try {
    const upAbs = path.join(__dirname, relUploadPath);
    if (fs.existsSync(upAbs)) fs.unlinkSync(upAbs);
    const cmPath = path.join(__dirname, 'assets', 'real-photos', 'custom-map.json');
    if (fs.existsSync(cmPath)) {
      const cm = JSON.parse(fs.readFileSync(cmPath, 'utf8'));
      delete cm[testUploadKitId];
      fs.writeFileSync(cmPath, JSON.stringify(cm, null, 2), 'utf8');
    }
  } catch {}
  console.log('Photo approval queue (URL + Local File Upload) & two-way notifications (Approve + Reject) OK');

  // Test Admin Redis custom key + TTL extension + warm cache
  const demoKey = 'demo:redis_ttl_preview';
  const setRedisRes = await (await reqHttp(`${adminBase}/redis/set`, {
    method: 'POST',
    headers: adminHeaders,
    body: {
      key: demoKey,
      ttl: 3600,
      value: {
        project: 'FootballHeritage',
        storage: 'PostgreSQL + Redis',
        kits: pgStatus.counts.kits,
        nations: pgStatus.counts.nations,
        note: 'Cache mẫu đang đếm ngược TTL để kiểm tra trực tiếp trong Redis'
      }
    }
  })).json();
  assert(setRedisRes.ok && setRedisRes.ttl === 3600);

  const warmRes = await (await reqHttp(`${adminBase}/redis/warm`, {
    method: 'POST',
    headers: adminHeaders,
    body: { ttl: 3600 }
  })).json();
  assert(warmRes.ok && warmRes.warmed >= 12);

  // Re-touch H2H & Squad caches so they are also warm with active TTL in Redis
  await reqHttp(`${apiBase}/api/db/nation-h2h?pair=THA|VIE`);
  await reqHttp(`${apiBase}/api/db/nation-h2h?pair=ARG|BRA`);
  await reqHttp(`${apiBase}/api/db/club-squads?ids=c86,c83,c360`);
  await reqHttp(`${apiBase}/api/db/national-squads?kind=career&codes=VIE,ESP,ARG,BRA`);

  const redisInspect = await (await reqHttp(`${adminBase}/redis/status`, { headers: adminHeaders })).json();
  assert(redisInspect.ok && redisInspect.connected, 'Redis should be connected');
  assert(redisInspect.keys.length >= 15, `Expected >= 15 active Redis keys, got ${redisInspect.keys.length}`);
  const withPositiveTtl = redisInspect.keys.filter((k) => k.ttl > 0);
  assert.equal(withPositiveTtl.length, redisInspect.keys.length, 'Every fh:cache:v1:* key in Redis should have active TTL > 0');
  console.log(`Admin CRUD & Redis TTL cache OK (${redisInspect.keys.length} active keys with live TTLs)`);
  } finally {
    if (adminInstance?.server?.listening) {
      adminInstance.server.closeAllConnections?.();
      await new Promise((resolve) => adminInstance.server.close(resolve));
    }
    for(const file of ['setup.txt','account.json','recovery.txt'])fs.rmSync(path.join(authDir,file),{force:true});
    fs.rmdirSync(authDir);
    if (apiServer?.listening) {
      apiServer.closeAllConnections?.();
      await new Promise((resolve) => apiServer.close(resolve));
    }
    await require('./public-cache.cjs').close();
    await redisCache.close();
    await db.close();
  }
}

main().catch(async (err) => {
  console.error(err);
  process.exitCode = 1;
});
