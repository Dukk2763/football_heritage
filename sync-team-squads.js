const fs = require('fs');
const path = require('path');
const vm = require('vm');
const https = require('https');

const ROOT = __dirname;
const DATA_JS = path.join(ROOT, 'tournaments-data.js');
const SQUADS_JS = path.join(ROOT, 'team-squads-data.js');

const agent = new https.Agent({ keepAlive: true, maxSockets: 16 });

function getJson(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { agent, headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 14000 }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        return getJson(r.headers.location).then(resolve);
      }
      let d = '';
      r.on('data', (c) => (d += c));
      r.on('end', () => {
        try { resolve(JSON.parse(d)); } catch { resolve({}); }
      });
    });
    req.on('error', () => resolve({}));
    req.on('timeout', () => { req.destroy(); resolve({}); });
  });
}

function extractScore(s) {
  if (s === undefined || s === null) return NaN;
  if (typeof s === 'object') {
    if (s.value !== undefined) return Number(s.value);
    if (s.displayValue !== undefined) return Number(s.displayValue);
    return NaN;
  }
  return Number(s);
}

function normalizePosGroup(posRaw) {
  const p = String(posRaw || '').toUpperCase();
  if (p === 'G' || p === 'GK' || p.includes('GOAL')) return 'GK';
  if (p === 'D' || p.endsWith('B') || p === 'DF' || p === 'CD' || p === 'SW' || p.includes('DEF')) return 'DF';
  if (p === 'F' || p === 'FW' || p === 'ST' || p === 'CF' || p === 'LW' || p === 'RW' || p.includes('FORW') || p.includes('STRIK')) return 'FW';
  return 'MF';
}

function parseFormFromSchedule(schedRes, teamId) {
  const done = [];
  for (const ev of schedRes.events || []) {
    const comp = ev.competitions && ev.competitions[0];
    if (!comp) continue;
    const st = (comp.status && comp.status.type && comp.status.type.state) || '';
    if (st !== 'post') continue;
    const me = (comp.competitors || []).find((c) => String((c.team && c.team.id) || c.id) === String(teamId));
    const opp = (comp.competitors || []).find((c) => c !== me);
    if (!me || !opp) continue;
    const ms = extractScore(me.score);
    const os = extractScore(opp.score);
    if (!Number.isFinite(ms) || !Number.isFinite(os)) continue;
    const res = ms > os ? 'W' : ms < os ? 'L' : 'D';
    done.push({
      ts: new Date(ev.date).getTime() || 0,
      res,
      homeVenue: me.homeAway === 'home' ? ((comp.venue && comp.venue.fullName) || '') : ''
    });
  }
  done.sort((a, b) => a.ts - b.ts); // chronological: oldest -> newest
  const last5 = done.slice(-5).map((x) => x.res);
  const stadium = (done.slice().reverse().find((x) => x.homeVenue) || {}).homeVenue || '';
  return { form: last5, stadium };
}

async function runPool(items, concurrency, fn) {
  let idx = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (idx < items.length) {
      const cur = items[idx++];
      await fn(cur);
    }
  });
  await Promise.all(workers);
}

(async () => {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(DATA_JS, 'utf8'), sandbox);
  const data = sandbox.window.TOURNAMENTS_INITIAL_DATA;
  if (!data || !Array.isArray(data.leagues)) throw new Error('Missing TOURNAMENTS_INITIAL_DATA');

  // 1. Collect all (leagueId, teamId) pairs for per-league 5-match form
  const pairTasks = [];
  const uniqueTeams = new Map(); // teamId -> preferred leagueId (domestic preferred for richest squad!)
  const leaguePriority = {
    'eng.1': 1, 'esp.1': 1, 'ita.1': 1, 'ger.1': 1, 'fra.1': 1, 'ksa.1': 1,
    'uefa.champions': 2, 'uefa.europa': 2, 'afc.champions': 2,
    'uefa.nations': 3, 'caf.nations': 3, 'concacaf.nations.league': 3, 'fifa.world': 3
  };

  for (const lg of data.leagues) {
    for (const g of lg.groups || []) {
      for (const r of g.rows || []) {
        if (!r.teamId) continue;
        pairTasks.push({ leagueId: lg.id, row: r });
        const prev = uniqueTeams.get(r.teamId);
        const curP = leaguePriority[lg.id] || 5;
        if (!prev || curP < prev.pri) {
          uniqueTeams.set(r.teamId, { teamId: r.teamId, leagueId: lg.id, pri: curP, name: r.name });
        }
      }
    }
  }

  console.log(`Fetching 5-match form for ${pairTasks.length} standings entries & squads for ${uniqueTeams.size} unique teams...`);

  // Fetch per-league 5-match form
  const pairStadium = new Map();
  const teamForms = new Map(); // teamId -> { [leagueId]: ['W', ...] }
  let formDone = 0;
  if(!process.env.FH_SNAPSHOT) await runPool(pairTasks, 14, async ({ leagueId, row }) => {
    const sch = await getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${leagueId}/teams/${row.teamId}/schedule`);
    const { form, stadium } = parseFormFromSchedule(sch, row.teamId);
    row.form = form;
    if (!teamForms.has(row.teamId)) teamForms.set(row.teamId, {});
    teamForms.get(row.teamId)[leagueId] = form;
    if (stadium && !pairStadium.has(row.teamId)) pairStadium.set(row.teamId, stadium);
    formDone++;
    if (formDone % 80 === 0 || formDone === pairTasks.length) {
      console.log(`  Form progress: ${formDone}/${pairTasks.length}`);
    }
  });

  // Fetch full squad for each unique teamId
  const squadsMap = {};
  const teamList = [...uniqueTeams.values()];
  let sqDone = 0;
  let teamsWithSquad = 0;
  let totalPlayers = 0;

  await runPool(teamList, process.env.FH_SNAPSHOT ? 4 : 14, async (item) => {
    let tmRes = await getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${item.leagueId}/teams/${item.teamId}?enable=roster`);
    let t = tmRes.team || {};
    let athletes = t.athletes || [];
    // Fallback to /roster endpoint if ?enable=roster returned empty
    if (!athletes.length) {
      const r2 = await getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${item.leagueId}/teams/${item.teamId}/roster`);
      athletes = r2.athletes || [];
    }
    const sq = athletes.map((a) => [
      String(a.jersey || ''),
      String(a.displayName || a.fullName || '').trim(),
      String((a.position && a.position.abbreviation) || ''),
      normalizePosGroup((a.position && (a.position.abbreviation || a.position.name)) || ''),
      a.age ? Number(a.age) : 0
    ]).filter((x) => x[1]);

    const stadium = (t.franchise && t.franchise.venue && t.franchise.venue.fullName) || pairStadium.get(item.teamId) || '';
    const fm = teamForms.get(item.teamId) || {};
    if (sq.length) {
      teamsWithSquad++;
      totalPlayers += sq.length;
    }
    if (sq.length || stadium || Object.keys(fm).length) {
      squadsMap[item.teamId] = { st: stadium, fm, sq };
    }
    sqDone++;
    if (sqDone % 80 === 0 || sqDone === teamList.length) {
      console.log(`  Squad progress: ${sqDone}/${teamList.length} (withSquad=${teamsWithSquad}, players=${totalPlayers})`);
    }
  });

  // Write updated tournaments-data.js (now with form[] on every standings row!)
  const formPopulated = pairTasks.filter((p) => p.row.form && p.row.form.length > 0).length;
  const jsOut = `// Auto-generated by tournaments-sync.js + sync-team-squads.js (${new Date().toISOString()})\nwindow.TOURNAMENTS_INITIAL_DATA = ${JSON.stringify(data)};\n`;
  if(!process.env.FH_SNAPSHOT) fs.writeFileSync(DATA_JS, jsOut, 'utf8');

  // Write compact team-squads-data.js
  const sqOut = `// Auto-generated squad & stadium snapshot for ${teamsWithSquad}/${teamList.length} teams (${totalPlayers} players)\nwindow.TOURNAMENT_SQUADS_DATA = ${JSON.stringify(squadsMap)};\n`;
  fs.writeFileSync(process.env.FH_SNAPSHOT || SQUADS_JS, sqOut, 'utf8');

  console.log(`\nDONE! Form populated: ${formPopulated}/${pairTasks.length} rows | Squads populated: ${teamsWithSquad}/${teamList.length} teams (${totalPlayers} players, ${(sqOut.length / 1024).toFixed(1)} KB)`);
})();
