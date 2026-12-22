const assert = require('node:assert/strict');
global.window = {};
for (const f of [
  'fifa-rankings-data',
  'nation-h2h-data',
  'wc-matches-details',
  'wc-archive-data',
  'wc-squads-history',
  'cup-model',
  'cup-match',
])
  require('./' + f);
require('./cup-squads');
require('./cup-national');
assert.equal(Object.keys(window.CUP_NATIONAL).length, 211);
const M = window.CupModel;
{
  const xi = M.chooseXI('VIE', 0);
  const r = { seed: 19, plan: { c: 'VIE', national: true, xi, subs: [] } };
  const side = { players: xi.map((id, j) => ({ ...M.squad('VIE')[id], j })) };
  assert.equal(M.stamina(side.players[1], 0, r.seed), 100);
  assert(!M.recommend(r, side, 1));
  side.players[2].hurt = 2;
  assert.equal(M.recommend(r, side, 2).slot, 2);
  delete side.players[2].hurt;
  Object.assign(side.players[4], { card: '🟨', cardAt: 18 });
  assert.equal(M.recommend(r, side, 45).slot, 4);
  side.players[4].off = 46;
  assert.notEqual(M.recommend(r, side, 89).slot, 4);
  r.plan.subs = Array(5);
  assert(!M.recommend(r, side, 89));
}
assert.equal(Object.keys(window.CUP_SQUADS).length, 48);
for (const { code: c } of M.teams)
  for (const [tactic] of M.tactics) {
    const xi = M.chooseXI(c, tactic);
    assert(M.validPlan({ c, national: true, xi, subs: [] }), c);
    const auto = M.automatic(c, tactic);
    assert.equal(new Set(auto.map((p) => p.name)).size, auto.length);
    assert(auto.every((p) => p.role && p.name && !p.name.includes(' · ')));
  }
{
  const c = 'VIE',
    xi = M.chooseXI(c, -0.45),
    pool = M.squad(c);
  const reserve = pool.findIndex((p, i) => p.pos === 'FW' && !xi.includes(i));
  const plan = { c, national: true, xi, subs: [[46, 10, reserve]] };
  const state = { year: 2026 };
  let red = false;
  for (let seed = 1; seed <= 500; seed++) {
    const r = { a: c, b: 'ARG', x: 1, y: 1, ft: 1, kicks: [1, 0, 1, 0, 1, 0], ta: -0.45, plan, seed };
    const { events, sides } = M.detail(state, r);
    const players = sides[0].players;
    assert.equal(players[10].off, 46);
    assert.equal(players[11].name, pool[reserve].name);
    for (const e of events) {
      if (e.icon === '🟥') red = true;
      if (e.pen) assert(!e.p.off);
      if (e.icon === '⚽')
        for (const p of [e.p, e.extra].filter(Boolean)) {
          assert(!p.off || e.min < p.off);
          assert(!p.on || e.min >= p.on);
        }
    }
  }
  assert(red);
}
for (const [key, n, count] of [
  ['wc', 48, 104],
  ['euro', 24, 51],
  ['afcon', 24, 52],
  ['asian', 24, 51],
  ['copa', 16, 32],
  ['custom', 8, 16],
  ['custom', 32, 64],
]) {
  const s = M.draw({ codes: M.field(key, n), key, host: '', coach: '', chaos: 25 });
  assert.equal(s.codes.length, n);
  for (let i = 0; i < 100; i++) {
    const d = M.run(s, 'all');
    assert.equal(d.matches.length, count);
    for (const b of d.blocks)
      if (b.n) {
        const codes = b.list.flatMap((m) => [m.a, m.b]);
        assert.equal(new Set(codes).size, codes.length);
        assert(codes.every((c) => s.codes.includes(c)));
      }
    for (const { r, n } of d.matches) {
      if (n) assert(M.winner(r));
      if (r.p)
        assert.deepEqual(
          [0, 1].map((i) => r.kicks.filter((x, j) => x && j % 2 === i).length),
          r.p,
        );
      if (i === 0) {
        const z = M.detail(s, r);
        assert.equal(z.events.filter((e) => e.icon === '⚽').length, r.x + r.y);
      }
    }
    assert(d.podium[0]);
    if (!i) assert.equal(M.summary(s, d).xi.length, 11);
  }
  const r = s.results.g0_01;
  r.lock = true;
  M.run(s, 'all');
  assert.equal(s.results.g0_01, r);
  s.results = {};
  s.coach = s.codes[0];
  let d = M.run(s, 'coach'),
    k = 0;
  assert.equal(Object.keys(s.results).length,0);
  while (d.pending && k++ < 10) {
    const m = d.matches.find((m) => m.id === d.pending);
    s.results[m.id] = { a: m.a, b: m.b, x: +(s.coach === m.a), y: +(s.coach === m.b), seed: 1 };
    d = M.run(s, 'coach');
    if(k<=3){
      const counts=Object.fromEntries(s.codes.map(c=>[c,0]));
      for(const match of d.matches.filter(m=>m.r)){
        assert(!match.n);
        counts[match.a]++; counts[match.b]++;
      }
      assert(Object.values(counts).every(v=>v===k));
    }
  }
  assert.equal(d.podium[0], s.coach);
  console.log(key, n, 'OK');
}
for (const w of window.WC_ARCHIVE_DATA) {
  const s = M.historic(w.year),
    d = M.run(s);
  assert.equal(d.podium[0], w.podium[0][0]);
  assert(d.matches.every((m) => m.r.real));
  for (const m of d.matches) {
    s.results = {
      [m.id]: { a: m.a, b: m.b, x: +(M.winner(m.r) !== m.a), y: +(M.winner(m.r) === m.a), seed: 1 },
    };
    const updated = M.run(s, 'fill');
    assert(
      updated.matches.every((t) => t.a !== t.b && t.r),
      w.year + ' ' + m.id,
    );
    if (m.n === 2) assert.notEqual(updated.podium[0], d.podium[0]);
  }
}
console.log('Archive OK');
