(() => {
  const by = window.ClubPool.build();
  const presets = {
    UCL: ['UEFA Champions League', 'UEFA', 36],
    UEL: ['UEFA Europa League', 'UEFA', 36],
    UECL: ['UEFA Conference League', 'UEFA', 36],
    ACL_ELITE: ['AFC Champions League Elite', 'AFC', 24],
    ACL2: ['AFC Champions League Two', 'AFC', 32],
    LIBERTADORES: ['Copa Libertadores', 'CONMEBOL', 32],
    SUDAMERICANA: ['Copa Sudamericana', 'CONMEBOL', 32],
    CAF: ['CAF Champions League', 'CAF', 16],
    CCC: ['CONCACAF Champions Cup', 'CONCACAF', 16],
    CWC: ['FIFA Club World Cup', '', 32],
    CUSTOM: ['Cúp của tôi', '', 32],
  };
  const formats = { league: 'League Phase (Mới)', groups: 'Vòng bảng truyền thống (Cũ)', ko: 'Loại trực tiếp' };
  const modes = (k) =>
    k === 'CUSTOM'
      ? ['groups', 'league', 'ko']
      : k === 'CCC'
        ? ['ko']
        : presets[k][2] === 36 || k === 'ACL_ELITE'
          ? ['league', 'groups']
          : ['groups'];
  const sizes = (k, f) =>
    k === 'CUSTOM'
      ? f === 'league'
        ? [36, 24, 16]
        : [32, 16, 8]
      : [f === 'groups' && modes(k).length > 1 ? 32 : presets[k][2]];
  const regional = (k) => presets[k][1] === 'AFC';
  const rank = (a, b) => (by[b]?.rating ?? 1350) - (by[a]?.rating ?? 1350);
  const eligible = (k) =>
    Object.keys(by)
      .filter((i) => !presets[k][1] || by[i].confederation === presets[k][1])
      .sort(rank);
  function defaults(k, f = modes(k)[0], n = sizes(k, f)[0]) {
    const pool = eligible(k).sort(
      (a, b) => Number(by[b].defaultCups.includes(k)) - Number(by[a].defaultCups.includes(k)) || rank(a, b),
    );
    let codes;
    if (regional(k)) {
      codes = ['WEST', 'EAST'].flatMap((r) => pool.filter((i) => by[i].afcRegion === r).slice(0, n / 2));
    } else if (presets[k][1] === 'UEFA') {
      const cap = k === 'UECL' ? 2 : 4;
      const perNation = new Map();
      codes = [];
      for (const id of pool) {
        if (codes.length >= n) break;
        const c = by[id].countryCode;
        const cnt = perNation.get(c) || 0;
        if (!by[id].defaultCups.includes(k) && cnt >= cap) continue;
        codes.push(id);
        perNation.set(c, cnt + 1);
      }
      if (codes.length < n) {
        for (const id of pool) {
          if (codes.length >= n) break;
          if (!codes.includes(id)) codes.push(id);
        }
      }
    } else {
      codes = pool.slice(0, n);
    }
    return {
      club: true,
      k,
      f,
      n,
      name: presets[k][0],
      codes,
      legs: k === 'CWC' ? 1 : 2,
      ko: k === 'CWC' ? 1 : 2,
      chaos: 25,
    };
  }
  // Fill vacancies without touching manual picks. A full field requests a new draw.
  function balancedField({ k, f, n, codes, coach }) {
    const reroll = codes.length === n;
    const fixed = reroll ? (coach ? [coach] : []) : codes;
    const previous = new Set(codes);
    const baseline = codes.length ? codes : defaults(k, f, n).codes;
    const target = baseline.reduce((sum, id) => sum + by[id].stars, 0) / baseline.length;
    const pool = eligible(k).filter((id) => !fixed.includes(id));
    const region = (id) => (regional(k) ? by[id].afcRegion : k === 'CWC' ? by[id].confederation : 'all');
    const quota = new Map();
    for (const id of defaults(k, f, n).codes) {
      const r = region(id);
      quota.set(r, (quota.get(r) || 0) + 1);
    }
    for (const id of fixed) quota.set(region(id), (quota.get(region(id)) || 0) - 1);
    // Allow manual Club World Cup entries above the default regional allocation.
    let extra = [...quota.values()].reduce((sum, x) => sum + Math.max(x, 0), 0) - (n - fixed.length);
    while (extra-- > 0) {
      const [r, value] = [...quota].sort((a, b) => b[1] - a[1])[0];
      quota.set(r, value - 1);
    }
    const uefa = presets[k][1] === 'UEFA';
    const limit = uefa ? 4 : f === 'groups' ? n / 4 : n;
    for (let attempt = 0; attempt < 12; attempt++) {
      const result = fixed.slice(),
        left = new Map(quota),
        counts = new Map();
      const record = (id) => counts.set(cc(id), (counts.get(cc(id)) || 0) + 1);
      fixed.forEach(record);
      // Weighted sampling without replacement, with a preference for comparable teams.
      const candidates = pool
        .map((id) => {
          const gap = Math.abs(by[id].stars - target);
          const weight = Math.exp(-2 * gap) * (reroll && previous.has(id) ? 0.45 : 1);
          return { id, order: -Math.log(1 - Math.random()) / weight };
        })
        .sort((a, b) => a.order - b.order);
      for (const spread of [0.5, 1, 1.5, 4]) {
        for (const { id } of candidates) {
          const r = region(id);
          if (!(left.get(r) > 0) || result.includes(id) || by[id].stars < target - spread) continue;
          if ((counts.get(cc(id)) || 0) >= limit && (uefa || spread < 4)) continue;
          result.push(id);
          left.set(r, left.get(r) - 1);
          record(id);
        }
        if (result.length === n) break;
      }
      if (result.length !== n || (reroll && result.every((id) => previous.has(id)))) continue;
      if (uefa && f === 'league') {
        const size = k === 'UECL' ? 6 : 9;
        const pots = chunks(result.slice().sort(rank), size);
        if (pots.some((p) => p.some((id) => p.filter((j) => cc(j) === cc(id)).length > Math.floor(size / 2))))
          continue;
      }
      return result;
    }
    return null;
  }
  // A share link needs only the original selection, seed and per-matchday settings.
  let seed;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const cc = (i) => by[i]?.countryCode || '';
  const chunks = (a, n) => Array.from({ length: a.length / n }, (_, i) => a.slice(i * n, i * n + n));
  // Augmenting paths match two pots without committing to a greedy dead end.
  function pair(left, right, ok) {
    const partners = new Map();
    function assign(a, seen) {
      for (const b of shuffle(right)) {
        if (seen.has(b) || !ok(a, b)) continue;
        seen.add(b);
        if (!partners.has(b) || assign(partners.get(b), seen)) {
          partners.set(b, a);
          return true;
        }
      }
      return false;
    }
    for (const a of shuffle(left)) if (!assign(a, new Set())) return null;
    return [...partners].map(([b, a]) => [a, b]);
  }
  function groups(pots, strict) {
    for (let attempt = 0; attempt < 120; attempt++) {
      let g = shuffle(pots[0]).map((i) => [i]);
      for (const pot of pots.slice(1)) {
        const pairs = pair(g, pot, (row, i) => row.every((j) => cc(j) !== cc(i)));
        if (!pairs) break;
        pairs.forEach(([row, i]) => row.push(i));
      }
      if (g.every((row) => row.length === 4)) return g;
    }
    if (strict) throw Error('Không thể tách các CLB cùng quốc gia. Hãy đổi bớt đội cùng nước.');
    // Minimise repeats when the draw permits domestic opponents.
    const g = shuffle(pots[0]).map((i) => [i]);
    for (const pot of pots.slice(1)) {
      const left = shuffle(pot);
      for (const row of g) {
        const count = (i) => row.filter((j) => cc(j) === cc(i)).length;
        left.sort((a, b) => count(a) - count(b));
        row.push(left.shift());
      }
    }
    return g;
  }
  // Decompose a regular fixture graph into full matchdays. Reject odd residual cycles.
  function calendar(edges, teams) {
    for (let attempt = 0; attempt < 24; attempt++) {
      let left = edges.slice(),
        days = [];
      while (left.length) {
        const adj = Object.fromEntries(teams.map((i) => [i, []]));
        for (const e of shuffle(left)) for (const i of e) adj[i].push(e);
        let free = new Set(teams),
          picked = [],
          budget = 600;
        function visit() {
          if (!free.size) return true;
          if (--budget < 0) return false;
          let candidates;
          for (const i of free) {
            const options = adj[i].filter(([a, b]) => free.has(a) && free.has(b));
            if (!options.length) return false;
            if (!candidates || options.length < candidates.length) candidates = options;
          }
          for (const e of candidates) {
            free.delete(e[0]);
            free.delete(e[1]);
            picked.push(e);
            if (visit()) return true;
            picked.pop();
            free.add(e[0]);
            free.add(e[1]);
          }
          return false;
        }
        if (!visit()) break;
        days.push(picked);
        left = left.filter((e) => !picked.includes(e));
      }
      if (!left.length) return days;
    }
  }
  function league(pots, k) {
    const teams = pots.flat(),
      conference = k === 'UECL',
      custom = k === 'CUSTOM';
    if (!custom) {
      // Each domestic team must find distinct foreign opponents in its own pot.
      for (const pot of pots) {
        const counts = new Map();
        for (const id of pot) {
          const country = cc(id), n = (counts.get(country) || 0) + 1;
          counts.set(country, n);
          if (n * 2 > pot.length)
            throw Error('Nhóm hạt giống có quá nhiều CLB ' + country + '. Hãy đổi bớt đội cùng quốc gia.');
        }
      }
      // Every club of one association needs two opponents in EACH pot.
      // Each foreign club can face at most two clubs from that association.
      if (!conference && teams.some(id => {
        const needed = teams.filter(j => cc(j) === cc(id)).length;
        return pots.some(pot => pot.filter(j => cc(j) !== cc(id)).length < needed);
      }))
        throw Error('Không đủ đối thủ khác quốc gia trong một nhóm hạt giống. Hãy đổi bớt CLB cùng nước.');
    }
    for (let attempt = 0; attempt < 160; attempt++) {
      const edges = [],
        seen = Object.fromEntries(teams.map((i) => [i, []]));
      const allowed = (a, b) =>
        a !== b &&
        !seen[a].includes(b) &&
        (custom || cc(a) !== cc(b)) &&
        (custom ||
          conference ||
          [a, b].every((i) => seen[i].filter((j) => cc(j) === cc(i === a ? b : a)).length < 2));
      function add([a, b]) {
        edges.push([a, b]);
        seen[a].push(b);
        seen[b].push(a);
      }
      let failed = false;
      for (const p of pots) {
        let found = false;
        for (let t = 0; t < 250 && !found; t++) {
          const order = shuffle(p),
            pairs = conference ? chunks(order, 2) : order.map((a, i) => [a, order[(i + 1) % p.length]]);
          if (pairs.every(([a, b]) => allowed(a, b))) {
            pairs.forEach(add);
            found = true;
          }
        }
        if (!found) {
          failed = true;
          break;
        }
      }
      if (failed) continue;
      for (let i = 0; i < pots.length && !failed; i++)
        for (let j = i + 1; j < pots.length; j++) {
          for (const [p, q] of conference
            ? [[i, j]]
            : [
                [i, j],
                [j, i],
              ]) {
            const pairs = pair(pots[p], pots[q], allowed);
            if (!pairs) {
              failed = true;
              break;
            }
            pairs.forEach(add);
          }
        }
      if (failed) continue;
      // An Euler tour balances the three home and three away fixtures.
      if (conference) {
        let v = teams[0],
          remaining = edges.splice(0);
        while (remaining.length) {
          let idx = remaining.findIndex((e) => e.includes(v));
          if (idx < 0) {
            v = remaining[0][0];
            continue;
          }
          const e = remaining.splice(idx, 1)[0],
            next = e[0] === v ? e[1] : e[0];
          edges.push([v, next]);
          v = next;
        }
      }
      const rounds = calendar(edges, teams);
      if (rounds) return rounds;
    }
    throw Error('Chưa tìm được lịch hợp lệ. Hãy giảm số CLB cùng quốc gia trong mỗi nhóm hạt giống.');
  }
  function groupDays(g, legs) {
    const days = [
      [
        [0, 1],
        [2, 3],
      ],
      [
        [3, 0],
        [1, 2],
      ],
      [
        [0, 2],
        [3, 1],
      ],
    ].map((day) => day.map(([i, j]) => [g[i], g[j]]));
    return legs === 1 ? days : days.concat(days.map((d) => d.map(([a, b]) => [b, a])));
  }
  function create(config, initial = Math.floor(Math.random() * 4294967296)) {
    seed = initial >>> 0;
    const { k, f, n, codes } = config;
    if (
      !Object.hasOwn(presets, k) ||
      !modes(k).includes(f) ||
      !sizes(k, f).includes(n) ||
      codes.length !== n ||
      new Set(codes).size !== n ||
      codes.some((i) => !by[i] || (presets[k][1] && by[i].confederation !== presets[k][1]))
    )
      throw Error('Hãy chọn đủ ' + n + ' CLB hợp lệ.');
    const s = {
      club: true,
      k,
      f,
      n,
      name: config.name,
      coach: codes.includes(config.coach) ? config.coach : '',
      managed: {},
      legs: config.legs,
      ko: config.ko,
      chaos: config.chaos,
      initial,
      history: [],
      codes: codes.slice(),
      sections: [],
      days: [],
      rounds: [],
      champion: null,
    };
    if (f === 'ko') {
      knockout(s, shuffle(codes));
      s.seed = seed;
      return s;
    }
    for (const region of regional(k) ? ['WEST', 'EAST'] : ['']) {
      const teams = codes.filter((i) => !region || by[i].afcRegion === region).sort(rank);
      if (region && teams.length !== n / 2) throw Error('Mỗi miền cần đúng ' + n / 2 + ' CLB.');
      const pots = chunks(teams, teams.length / (k === 'UECL' && f === 'league' ? 6 : 4));
      const blocks = f === 'league' ? [teams] : groups(pots, presets[k][1] === 'UEFA');
      for (const block of blocks) {
        const index = s.sections.length;
        const days =
          f === 'groups'
            ? groupDays(block, s.legs)
            : region
              ? calendar(
                  [1, 2, 3, 4].flatMap((d) => block.map((a, i) => [a, block[(i + d) % 12]])),
                  block,
                )
              : league(pots, k);
        if (!days) throw Error('Vui lòng bốc thăm lại.');
        s.sections.push({ region, teams: block });
        days.forEach((day, j) => {
          s.days[j] ??= [];
          for (const [a, b] of day) s.days[j].push({ a, b, index });
        });
      }
    }
    s.seed = seed;
    return s;
  }
  function tables(s) {
    const rows = Object.fromEntries(
      s.codes.map((id) => [id, { id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }]),
    );
    for (const { a, b, r } of s.days.flat())
      if (r) {
        for (const [id, x, y] of [
          [a, ...r],
          [b, r[1], r[0]],
        ]) {
          const t = rows[id];
          t.p++;
          t.gf += x;
          t.ga += y;
          t[x > y ? 'w' : x === y ? 'd' : 'l']++;
          t.pts += x > y ? 3 : x === y ? 1 : 0;
        }
      }
    return s.sections.map((g) =>
      g.teams
        .map((i) => rows[i])
        .sort((a, b) => b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf || b.w - a.w),
    );
  }
  const direct = (s) => (s.n === 16 ? 4 : 8);
  const titles = { 2: 'Chung kết', 4: 'Bán kết', 8: 'Tứ kết', 16: 'Vòng 1/8', 32: 'Vòng 1/16' };
  function knockout(s, ids, playoff = false) {
    const size = ids.length;
    const legs =
      s.k === 'CAF' ? 2 : size === 2 || (s.k === 'ACL_ELITE' && s.f === 'league' && size <= 8) ? 1 : s.ko;
    const regionalRound = regional(s.k) && (s.f === 'league' ? size === 16 : size > 2);
    s.rounds.push({
      title: playoff ? 'Play-off' : titles[size],
      legs,
      playoff,
      ties: chunks(ids, 2).map(([a, b]) => ({ a, b, region: regionalRound ? by[a].afcRegion : '', games: [] })),
    });
  }
  function qualify(s) {
    const standings = tables(s).map((t) => t.map((x) => x.id));
    if (s.f === 'groups') {
      const ids = [];
      for (const rows of chunks(standings, regional(s.k) ? 4 : standings.length)) {
        const winners = rows.map((g) => g[0]),
          seconds = rows.map((g) => g[1]);
        const other = (a, b) => seconds.indexOf(b) !== winners.indexOf(a);
        let draw = pair(winners, seconds, (a, b) => other(a, b) && cc(a) !== cc(b));
        if (!draw && presets[s.k][1] === 'UEFA')
          throw Error('Không có cách ghép cặp hợp lệ giữa các đội nhất và nhì bảng.');
        ids.push(...(draw || pair(winners, seconds, other)).flat());
      }
      knockout(s, ids);
    } else if (regional(s.k)) {
      knockout(
        s,
        standings.flatMap((row) => [0, 1, 2, 3].flatMap((i) => [row[i], row[7 - i]])),
      );
    } else {
      const n = direct(s),
        row = standings[0];
      knockout(
        s,
        row.slice(n, 2 * n).flatMap((a, i) => [a, row[3 * n - 1 - i]]),
        true,
      );
    }
  }
  function nextRound(s, round) {
    const ids = round.ties.map((t) => t.winner);
    if (ids.length === 1) {
      s.champion = ids[0];
      return;
    }
    if (round.playoff) {
      const top = tables(s)[0].slice(0, direct(s));
      knockout(
        s,
        top.flatMap((t, i) => [t.id, ids[ids.length - i - 1]]),
      );
    } else if (s.k === 'ACL_ELITE' && s.f === 'league' && ids.length === 8) {
      knockout(
        s,
        ids.slice(0, 4).flatMap((a, i) => [a, ids[i + 4]]),
      );
    } else knockout(s, ids);
  }
  function goals(rate) {
    let n = 0,
      v = random();
    while (v > Math.exp(-rate)) {
      n++;
      v *= random();
    }
    return n;
  }
  function game(s, a, b, minutes = 90, neutral = false) {
    const delta = (((by[a]?.rating ?? 1350) - (by[b]?.rating ?? 1350)) * (1 - s.chaos / 100)) / 480 + (neutral ? 0 : 0.1);
    return [delta, -delta].map((x) => goals((1.32 * Math.exp(Math.max(-1, Math.min(1, x))) * minutes) / 90));
  }
  function nextMatch(s) {
    const own = (m) => m.a === s.coach || m.b === s.coach;
    if (!s.coach || s.champion) return null;
    const index = s.days.findIndex((d) => !d[0].r);
    if (index >= 0) {
      const m = s.days[index].find(own);
      return m && { a: m.a, b: m.b, label: 'Lượt ' + (index + 1), knockout: false, firstLegDiff: 0 };
    }
    const round = s.rounds.at(-1),
      tie = round?.ties.find(own);
    if (!tie) return null;
    const prev = tie.games[0];
    return {
      a: prev ? tie.b : tie.a,
      b: prev ? tie.a : tie.b,
      label: round.title + (round.legs === 1 ? '' : prev ? ' · Lượt về' : ' · Lượt đi'),
      knockout: round.legs === 1 || !!prev,
      firstLegDiff: prev ? prev[1] - prev[0] : 0,
      previous: prev?.slice().reverse(),
    };
  }
  function playTie(s, t, legs, played) {
    const second = t.games.length > 0;
    const r = played ? [played.x, played.y] : second ? game(s, t.b, t.a) : game(s, t.a, t.b, 90, legs === 1);
    t.games.push(r);
    if (t.games.length < legs) return;
    const total = (t.total = t.games[0].slice());
    if (second) {
      total[0] += r[1];
      total[1] += r[0];
    }
    if (played) {
      if (played.ft != null) t.extra = true;
      if (played.p) t.pens = second ? played.p.slice().reverse() : played.p.slice();
      if ((total[0] === total[1]) !== !!t.pens) throw Error('Tổng tỉ số không hợp lệ.');
    } else if (total[0] === total[1]) {
      t.regulation = r.slice();
      const extra = game(s, t.a, t.b, 30, true);
      t.extra = true;
      for (let i = 0; i < 2; i++) {
        total[i] += extra[i];
        r[second ? 1 - i : i] += extra[i];
      }
      if (total[0] === total[1]) {
        const pens = (t.pens = [0, 0]);
        t.kicks = [];
        for (let i = 0; i < 5 || pens[0] === pens[1]; i++) {
          const home = +(random() < 0.76);
          pens[0] += home;
          t.kicks.push(home);
          if (i < 5 && pens[0] - pens[1] > 5 - i) break;
          const away = +(random() < 0.76);
          pens[1] += away;
          t.kicks.push(away);
          if (i < 5 && Math.abs(pens[0] - pens[1]) > 4 - i) break;
        }
      }
    }
    const [x, y] = t.pens || total;
    t.winner = x > y ? t.a : t.b;
  }
  function step(s, played) {
    if (s.champion) return;
    const day = s.days.find((d) => !d[0].r);
    if (day) {
      for (const m of day)
        m.r =
          played && played.a === m.a && played.b === m.b
            ? [played.x, played.y]
            : game(s, m.a, m.b, 90, s.k === 'CWC');
      if (day === s.days.at(-1)) qualify(s);
    } else {
      const round = s.rounds.at(-1);
      for (const t of round.ties)
        playTie(s, t, round.legs, played && (t.a === played.a || t.b === played.a) ? played : null);
      if (round.ties[0].winner) nextRound(s, round);
    }
  }
  function advance(s, mode, played) {
    if (played) {
      const m = nextMatch(s);
      if (
        !m ||
        m.a !== played.a ||
        m.b !== played.b ||
        played.plan?.c !== s.coach ||
        ![played.x, played.y].every((x) => Number.isInteger(x) && x >= 0 && x <= 30) ||
        (played.p &&
          (!Array.isArray(played.p) ||
            played.p.length !== 2 ||
            played.p[0] === played.p[1] ||
            !played.p.every((x) => Number.isInteger(x) && x >= 0 && x <= 20))) ||
        !window.CupModel.validPlan(played.plan) ||
        ![-1, 0, 1].includes(played.approach) ||
        ![played.ta, played.tb].every((x) => window.CupModel.tactics.some((t) => t[0] === x))
      )
        throw Error('Trận đấu không hợp lệ.');
      (s.managed ??= {})[s.history.length] = played;
    }
    seed = s.seed;
    do {
      if (s.champion) break;
      s.history.push(s.chaos);
      step(s, played);
      played = null;
      s.seed = seed;
    } while (!s.champion && (mode === 'all' || (mode === 'phase' && !s.rounds.length)));
  }
  function exportData({ k, f, n, codes, name, legs, ko, chaos, history, initial, coach, managed }) {
    const results = Object.entries(managed || {}).map(([i, r]) => [
      +i,
      r.x,
      r.y,
      r.p || null,
      r.ft ?? null,
      r.ta,
      r.tb,
      r.approach,
      r.plan.xi,
      r.plan.subs,
      r.seed,
      r.goalMinutes,
      r.kicks,
    ]);
    return [k, f, n, codes, name, legs, ko, chaos, history, initial, coach, results];
  }
  function replay([k, f, n, codes, name, legs, ko, chaos, history, initial, coach, results = []]) {
    if (
      typeof name !== 'string' ||
      name.length > 80 ||
      !Array.isArray(codes) ||
      codes.some((i) => typeof i !== 'string' || !Object.hasOwn(by, i)) ||
      !Array.isArray(history) ||
      history.length > 24 ||
      ![1, 2].includes(legs) ||
      ![1, 2].includes(ko) ||
      !Number.isInteger(initial) ||
      [...history, chaos].some((x) => !Number.isInteger(x) || x < 0 || x > 100)
    )
      throw Error('Liên kết không hợp lệ.');
    const s = create({ k, f, n, codes, name, legs, ko, chaos, coach }, initial);
    for (const value of history) {
      s.chaos = value;
      const row = results.find((r) => r[0] === s.history.length);
      if (!row) {
        advance(s, 'next');
        continue;
      }
      const [, x, y, p, ft, ta, tb, approach, xi, subs, seed, goalMinutes, kicks] = row;
      if (
        goalMinutes &&
        (!Array.isArray(goalMinutes) ||
          goalMinutes.length !== 2 ||
          goalMinutes.some(
            (list, i) =>
              !Array.isArray(list) ||
              list.length !== (i ? y : x) ||
              list.some((t) => !Number.isInteger(t) || t < 1 || t > (ft == null ? 90 : 120)),
          ))
      )
        throw Error('Diễn biến không hợp lệ.');
      if (kicks && (!Array.isArray(kicks) || kicks.length > 40 || kicks.some((v) => v !== 0 && v !== 1)))
        throw Error('Luân lưu không hợp lệ.');
      const { a, b } = nextMatch(s);
      advance(s, 'next', {
        a,
        b,
        x,
        y,
        p,
        ft,
        ta,
        tb,
        approach,
        seed,
        goalMinutes,
        kicks,
        plan: { c: coach, xi, subs, national: true },
      });
    }
    s.chaos = chaos;
    return s;
  }
  const count = (s) =>
    s.days.flat().filter((m) => m.r).length +
    s.rounds.reduce((n, r) => n + r.ties.reduce((m, t) => m + t.games.length, 0), 0);
  // Stable match keys distinguish both legs, repeated opponents and archived results.
  function fixture(s, key) {
    const [kind, roundIndex, index, legIndex] = key.split(':');
    const round = +roundIndex,
      leg = +legIndex || 0;
    if (kind === 'd') {
      const m = s.days[round][index],
        group = s.sections[m.index];
      const section =
        s.f === 'groups'
          ? 'Bảng ' + String.fromCharCode(65 + m.index)
          : group.region
            ? group.region === 'WEST'
              ? 'Miền Tây'
              : 'Miền Đông'
            : 'League Phase';
      return { ...m, step: round, label: section + ' · Lượt ' + (round + 1), key };
    }
    const stage = s.rounds[round],
      tie = stage.ties[index],
      last = leg === stage.legs - 1;
    const step = s.days.length + s.rounds.slice(0, round).reduce((sum, item) => sum + item.legs, 0) + leg;
    return {
      key,
      step,
      a: leg ? tie.b : tie.a,
      b: leg ? tie.a : tie.b,
      r: tie.games[leg],
      previous: leg ? tie.games[0]?.slice().reverse() : null,
      extra: last && tie.extra,
      regulation: last && tie.regulation,
      kicks: last && tie.kicks,
      p: last && tie.pens ? (leg ? tie.pens.slice().reverse() : tie.pens) : null,
      label: stage.title + (stage.legs === 1 ? '' : leg ? ' · Lượt về' : ' · Lượt đi'),
      other: stage.legs === 2 ? ['k', round, index, 1 - leg].join(':') : null,
    };
  }
  function matchRecord(s, m) {
    const actual = s.managed?.[m.step];
    const [x, y] = m.r;
    const played = actual?.a === m.a && actual.b === m.b ? actual : null;
    const r = { a: m.a, b: m.b, x, y, ta: 0, tb: 0, p: m.p, ...played };
    r.seed ||= Array.from(m.key).reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, s.initial) || 1;
    if (m.extra && r.ft == null) r.ft = m.regulation?.[0] ?? x;
    if (!r.goalMinutes) {
      r.goalMinutes = [x, y].map((count, i) =>
        Array.from({ length: count }, (_, j) => {
          const extra = j >= (m.regulation?.[i] ?? count);
          const hash = Math.imul(r.seed ^ (i * 7919 + j), 2654435761) >>> 0;
          return extra ? 91 + (hash % 30) : 1 + (hash % 90);
        }).sort((a, b) => a - b),
      );
    }
    if (r.p && !r.kicks && m.kicks) {
      // Draw order is stored in the first leg's orientation.
      r.kicks = m.kicks.slice();
      if (m.previous) {
        if (r.kicks.length % 2) r.kicks.push(0);
        for (let j = 0; j < r.kicks.length; j += 2) [r.kicks[j], r.kicks[j + 1]] = [r.kicks[j + 1], r.kicks[j]];
      }
    }
    if (r.p && !r.kicks) {
      r.kicks = [];
      for (let i = 0; i < Math.max(5, ...r.p); i++) r.kicks.push(+(i < r.p[0]), +(i < r.p[1]));
    }
    return r;
  }
  window.ClubCup = {
    fixture,
    matchRecord,
    nextMatch,
    exportData,
    replay,
    by,
    presets,
    formats,
    modes,
    sizes,
    regional,
    eligible,
    defaults,
    balancedField,
    create,
    tables,
    direct,
    advance,
    count,
    rank,
  };
})();
