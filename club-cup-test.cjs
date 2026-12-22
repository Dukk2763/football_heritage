const assert = require('node:assert/strict');
global.window = {};
for (let f of [
  'fifa-rankings-data',
  'nation-h2h-data',
  'wc-matches-details',
  'wc-archive-data',
  'wc-squads-history',
  'cup-model',
  'league-points',
  'lower-leagues',
  'club-finals-data',
  'champions-data',
  'tournaments-data',
  'club-logos-map',
  'club-pool',
])
  require('./' + f);
const by = window.ClubPool.build(),
  all = Object.values(by);
require('./club-cup');
const M = window.ClubCup;

const counts = {
  UCL: [189, 125],
  UEL: [189, 125],
  UECL: [153, 125],
  ACL_ELITE: [119, 125],
  ACL2: [125],
  CWC: [63],
  CAF: [62],
  CCC: [29],
  LIBERTADORES: [125],
  SUDAMERICANA: [125],
};
for (const t of all) {
  assert.equal(t.shortName.length, 3);
  assert.equal(t.confederation, window.CupModel.by[t.countryCode].confed);
  assert(t.stars >= 1 && t.stars <= 5 && Number.isInteger(t.stars * 2));
  assert(t.rating >= 1200 && t.rating <= 2050);
}
assert(by.c364.titles > 0 && !by.c5492.titles);
// Stress the draw with six English and six Spanish clubs across several pots.
for (const k of ['UCL', 'UEL', 'UECL']) {
  const a = M.defaults(k);
  const countries = ['ENG', 'ESP'];
  const domestic = countries.flatMap(c => M.eligible(k).filter(id => by[id].countryCode === c)
    .sort(M.rank).filter((_, j) => j % 3 === 0).slice(0, 6));
  const rest = M.defaults(k === 'UEL' ? 'UCL' : k).codes.filter(id => !countries.includes(by[id].countryCode));
  a.codes = domestic.concat(rest.slice(0, 24));
  for (let seed = 0; seed < 15; seed++) {
    const s = M.create(a, seed);
    assert.equal(s.days.length, k === 'UECL' ? 6 : 8);
    for (const day of s.days) {
      assert.equal(day.length, 18);
      assert.equal(new Set(day.flatMap(m => [m.a,m.b])).size, 36);
      for (const m of day) assert.notEqual(by[m.a].countryCode, by[m.b].countryCode);
    }
  }
  a.codes = countries.flatMap(c => M.eligible(k).filter(id => by[id].countryCode === c).slice(0,18));
  assert.throws(() => M.create(a, 1), /quốc gia|CLB/);
}
let runs = 0,
  pens = 0;
for (const k in M.presets)
  for (const f of M.modes(k))
    for (const n of M.sizes(k, f))
      for (let seed = 0; seed < 20; seed++) {
        const setup = M.defaults(k, f, n);
        if (seed < 3) {
          const previous = setup.codes;
          const fixed = seed === 0 ? [] : seed === 1 ? previous.slice(0, n / 2) : previous;
          const result = M.balancedField({ ...setup, codes: fixed });
          assert.equal(new Set(result).size, n);
          if (seed === 2) assert(result.some((id) => !previous.includes(id)));
          else assert(fixed.every((id) => result.includes(id)));
          if (k === 'CWC') {
            const regions = (ids) => ids.map((id) => by[id].confederation).sort();
            assert.deepEqual(regions(result), regions(previous));
          }
          setup.codes = result;
        }
        if (k === 'CUSTOM' && seed % 2 === 1) setup.ko = setup.legs = 1;
        const s = M.create(setup, seed);
        assert(s.club);
        assert.equal(M.count(s), 0);
        assert.equal(new Set(s.codes).size, n);
        for (const day of s.days) {
          assert.equal(new Set(day.flatMap((m) => [m.a, m.b])).size, n);
          assert.equal(day.length, n / 2);
          if (M.regional(k)) for (const m of day) assert.equal(by[m.a].afcRegion, by[m.b].afcRegion);
        }
        if (f === 'league')
          for (const id of s.codes) {
            const games = s.days.flat().filter((m) => m.a === id || m.b === id),
              rivals = games.map((m) => (m.a === id ? m.b : m.a));
            assert.equal(new Set(rivals).size, k === 'UECL' ? 6 : 8);
            assert.equal(games.filter((m) => m.a === id).length, games.length / 2);
            if (M.presets[k][1] === 'UEFA') {
              assert(rivals.every((i) => by[i].countryCode !== by[id].countryCode));
              if (k !== 'UECL')
                for (const i of rivals)
                  assert(rivals.filter((j) => by[j].countryCode === by[i].countryCode).length <= 2);
              const ids = s.codes.slice().sort(M.rank),
                size = k === 'UECL' ? 6 : 9;
              for (let j = 0; j < n; j += size) {
                const pot = ids.slice(j, j + size);
                assert.equal(rivals.filter((i) => pot.includes(i)).length, k === 'UECL' ? 1 : 2);
                if (k !== 'UECL') assert.equal(games.filter((m) => m.a === id && pot.includes(m.b)).length, 1);
              }
            }
          }
        if (f === 'groups' && M.presets[k][1] === 'UEFA')
          for (const g of s.sections) assert.equal(new Set(g.teams.map((i) => by[i].countryCode)).size, 4);
        M.advance(s, 'next');
        s.chaos = 80;
        M.advance(s, 'all');
        if (counts[k]) assert.equal(M.count(s), counts[k][M.modes(k).indexOf(f)]);
        assert(s.champion);
        assert.deepEqual(M.replay(M.exportData(s)), s);
        for (const r of s.rounds)
          for (const t of r.ties) {
            assert.equal(t.games.length, r.legs);
            assert.deepEqual(
              t.total,
              t.games[0].map((x, i) => x + (t.games[1]?.[1 - i] || 0)),
            );
            if (t.pens) {
              pens++;
              assert.equal(t.total[0], t.total[1]);
              assert.notEqual(...t.pens);
            }
            if (t.region) assert.equal(by[t.a].afcRegion, by[t.b].afcRegion);
            if (k === 'ACL_ELITE' && f === 'league' && r.title === 'Tứ kết')
              assert.notEqual(by[t.a].afcRegion, by[t.b].afcRegion);
            if (M.presets[k][1] === 'UEFA' && f === 'groups' && r === s.rounds[0]) {
              assert.notEqual(by[t.a].countryCode, by[t.b].countryCode);
              assert(!s.sections.some((g) => g.teams.includes(t.a) && g.teams.includes(t.b)));
            }
          }
        runs++;
      }
console.log(all.length, 'clubs', runs, 'runs', pens, 'shootouts');
for (const f of ['team-squads-data', 'club-players', 'club-roster', 'cup-match', 'cup-national', 'player-bios'])
  require('./' + f);
const N = window.CupModel;
let realTeams = 0,
  players = 0;
for (const t of all) {
  const real = N.squad(t.id).filter((p) => !p.generated).length;
  players += real;
  if (real >= 11) realTeams++;
  for (const tactic of [0, -0.55, 0.55]) {
    const xi = N.chooseXI(t.id, tactic);
    assert(N.validPlan({ c: t.id, national: true, xi, subs: [] }));
  }
}
console.log('Squads:', realTeams, 'with at least 11 known players,', players, 'players');
let controlled = 0,
  pensPlayed = 0;
for (const k in M.presets)
  for (const f of M.modes(k)) {
    const a = M.defaults(k, f);
    a.coach = a.codes[0];
    assert(M.balancedField(a).includes(a.coach));
    const s = M.create(a, 16);
    const plan = { c: s.coach, national: true, xi: N.chooseXI(s.coach, 0), subs: [] };
    const player = N.squad(s.coach).find((p) => p.pos === 'DF' && !plan.xi.includes(p.id));
    plan.subs.push([42, 1, player.id]);
    while (!s.champion) {
      const m = M.nextMatch(s);
      if (!m) {
        M.advance(s, 'next');
        continue;
      }
      const cfg = {
        club: true,
        coach: s.coach,
        ratings: { [m.a]: by[m.a].rating, [m.b]: by[m.b].rating },
        chaos: s.chaos,
        tactics: {},
        firstLegDiff: m.firstLegDiff,
      };
      const r = { a: m.a, b: m.b, plan, ta: 0, tb: 0, seed: 14247 + controlled };
      N.setApproach(cfg, r, m.knockout, 0, 0);
      N.setApproach(cfg, r, m.knockout, 50, 1);
      assert.equal(
        r.ft != null,
        m.knockout &&
          r.goalMinutes[0].filter((t) => t <= 90).length + m.firstLegDiff ===
            r.goalMinutes[1].filter((t) => t <= 90).length,
      );
      if (r.p) pensPlayed++;
      const detail = N.detail(cfg, r);
      assert.equal(detail.events.filter((e) => e.icon === '⚽').length, r.x + r.y);
      M.advance(s, 'next', r);
      controlled++;
      const restored = M.replay(JSON.parse(JSON.stringify(M.exportData(s))));
      assert.deepEqual(restored.days, s.days);
      assert.deepEqual(restored.rounds, s.rounds);
      assert.equal(restored.coach, s.coach);
    }
  }
console.log('Managed:', controlled, 'shootouts:', pensPlayed);
// Return leg: a 1–0 defeat followed by a 1–0 win requires extra time on aggregate.
{
  const a = M.defaults('CCC');
  a.coach = a.codes[0];
  const s = M.create(a, 71),
    first = M.nextMatch(s);
  const play = (m, x, y, p, ft) =>
    M.advance(s, 'next', {
      a: m.a,
      b: m.b,
      x,
      y,
      p,
      ft,
      ta: 0,
      tb: 0,
      approach: 0,
      plan: { c: a.coach, national: true, xi: N.chooseXI(a.coach, 0), subs: [] },
    });
  play(first, 2, 1);
  const second = M.nextMatch(s);
  assert.equal(second.firstLegDiff, -1);
  assert.equal(first.a, second.b);
  play(second, 1, 0, [5, 3], 1);
  const tie = s.rounds[0].ties.find((t) => t.a === first.a);
  assert.deepEqual(tie.total, [2, 2]);
  assert.deepEqual(tie.pens, [3, 5]);
  assert.equal(tie.winner, second.a);
  assert(tie.extra);
  assert(s.rounds[1].ties.some(t=>t.a===second.a||t.b===second.a));
  assert.deepEqual(M.replay(M.exportData(s)).rounds, s.rounds);
}
for (const k of Object.keys(M.presets)) {
  const s = M.create(M.defaults(k), 512);
  M.advance(s, 'all');
  const keys = s.days.flatMap((day, i) => day.map((_, j) => 'd:' + i + ':' + j));
  s.rounds.forEach((round, i) =>
    round.ties.forEach((tie, j) => tie.games.forEach((_, leg) => keys.push(['k', i, j, leg].join(':')))),
  );
  assert.equal(keys.length, M.count(s));
  const matches = [], totals = new Map();
  for (const key of keys) {
    const m = M.fixture(s, key),
      r = M.matchRecord(s, m),
      d = N.detail({ club: true }, r);
    matches.push({ ...m, r });
    for (const side of d.sides) for (const p of side.players) {
      const id = p.c + '|' + (p.id ?? p.name);
      if (!totals.has(id)) totals.set(id, { g: 0, a: 0, clean: 0 });
      const stats = totals.get(id);
      for (const stat of Object.keys(stats)) stats[stat] += p[stat];
    }
    for (const side of [0, 1]) {
      assert.equal(d.events.filter((e) => e.i === side && e.icon === '⚽').length, m.r[side]);
      if (m.p) assert.equal(d.events.filter((e) => e.i === side && e.icon === '✅').length, m.p[side]);
    }
    if (m.other) assert.equal(M.fixture(s, m.other).a, m.b);
  }
  const result = N.summary(s, { matches });
  assert.equal(result.xi.length, 11);
  assert.equal(result.awards.length, 4);
  assert.equal(result.total, [...totals.values()].reduce((sum, p) => sum + p.g, 0));
  for (const [, player, stat] of result.awards) {
    assert.ok(player.name && M.by[player.c].name.endsWith('(' + M.by[player.c].countryCode + ')'));
    if (stat !== 'rating') assert.equal(player[stat], Math.max(...[...totals.values()].map(p => p[stat])));
  }
}
console.log('Match detail and awards OK');
