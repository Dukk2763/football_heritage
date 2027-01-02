(() => {
  'use strict';
  const M = window.CupModel,
    H = window.NATION_H2H,
    storage = 'fh.coach.v1';
  const name = (c) => M.by[c]?.name || c;
  const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const date = (y, d) => y + '-' + d,
    year = (d) => +d.slice(0, 4);
  const add = (d, n) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
  const conf = (c) => M.by[c]?.confed;
  const records = [];
  for (const [pair, games] of Object.entries(H.pairs)) {
    const [u, v] = pair.split('|');
    if (!M.by[u] || !M.by[v]) continue;
    for (const [day, a, x, y, id] of games) {
      records.push({ day, a, b: a === u ? v : u, x, y, id, title: H.tournaments[id] });
    }
  }
  if (!records.some((g) => g.day === '2026-03-31' && g.a === 'VIE' && g.b === 'MAS'))
    records.push({
      day: '2026-03-31',
      a: 'VIE',
      b: 'MAS',
      x: 3,
      y: 1,
      id: 32,
      title: 'AFC Asian Cup qualification',
    });
  const ids = {
    'afc.asian.cup': 34,
    'uefa.euroq': 38,
    'uefa.nations': 174,
    'fifa.friendly': 0,
    'caf.nations': 35,
    'concacaf.gold': 115,
    'uefa.euro': 41,
    'fifa.world': 20,
  };
  for (const [day, a, b, id, title] of window.CareerDates || [])
    records.push({ day, a, b, id: ids[id] ?? -1, title });
  records.sort((a, b) => a.day.localeCompare(b.day));
  const teams = M.teams.map((t) => t.code);
  const rank = (s, a, b) => s.rating[b] - s.rating[a];
  const sorted = (s, arr) => [...arr].sort((a, b) => rank(s, a, b));
  const members = (s, zone) =>
    sorted(
      s,
      teams.filter((c) => conf(c) === zone),
    );
  const hosts = (y) =>
    ({ 2026: ['CAN', 'MEX', 'USA'], 2030: ['ESP', 'POR', 'MAR', 'ARG', 'PAR', 'URU'], 2034: ['KSA'] })[y] ||
    [];
  const cupBy = {
    AFC: [34, 32, 2027, 4, 24, 'Asian Cup'],
    UEFA: [41, 38, 2024, 4, 24, 'EURO'],
    CAF: [35, 43, 2025, 2, 24, 'AFCON'],
    OFC: [65, 121, 2024, 4, 8, 'OFC Nations Cup'],
    CONCACAF: [115, 133, 2025, 2, 16, 'Gold Cup'],
    CONMEBOL: [10, 57, 2024, 4, 16, 'Copa América'],
  };
  function addGame(s, game) {
    if (game.key && game.opp)
      s.queue = s.queue.filter(
        (m) => m.key || Math.abs(Date.parse(m.day) - Date.parse(game.day)) > 2 * 86400000,
      );
    if (s.last && game.day <= s.last && game.opp) {
      game.day = add(s.last, 4);
      game.exact = false;
    }
    if (!s.queue.some((m) => m.day === game.day && m.opp === game.opp && m.key === game.key))
      s.queue.push(game);
    s.queue.sort((a, b) => a.day.localeCompare(b.day));
  }
  function rating(s, r, w) {
    const diff =
      (r.x > r.y ? 1 : r.x === r.y ? 0.5 : 0) - 1 / (1 + 10 ** ((s.rating[r.b] - s.rating[r.a]) / 600));
    s.rating[r.a] += w * diff;
    s.rating[r.b] -= w * diff;
  }
  function sim(s, a, b, ko = false, t = 0) {
    const r = M.play({ chaos: 20, host: '', tactics: { [s.code]: t }, ratings: s.rating }, a, b, ko);
    return r;
  }
  function stage(s, key, title, id, start, end, num, legs, dates, pool, forced) {
    const c = s.code;
    let games = records.filter((g) => g.id === id && g.day >= start && g.day <= end);
    let group = [c];
    for (let i = 0; i < num; i++) {
      const more = games.filter((g) => group.includes(g.a) || group.includes(g.b)).flatMap((g) => [g.a, g.b]);
      group = [...new Set([...group, ...more])];
      if (group.length > num) break;
    }
    const actual = group.length > 1 && group.length <= num && !forced;
    if (!actual) {
      group = [c];
      const order = sorted(s, [...new Set([c, ...pool])]),
        size = Math.ceil(order.length / num);
      for (let i = 0; i < num; i++) {
        const band = order.slice(i * size, i * size + size);
        if (band.length && !band.includes(c)) group.push(M.shuffle(band)[0]);
      }
      for (const a of M.shuffle([...pool])) if (group.length < num && !group.includes(a)) group.push(a);
      games = [];
    }
    const rivals = group.filter((x) => x !== c);
    const list = games.filter((g) => g.a === c || g.b === c);
    let schedule = list.map((g) => ({
      day: g.day,
      opp: g.a === c ? g.b : g.a,
      away: g.b === c,
      exact: true,
      x: g.x,
      y: g.y,
    }));
    if (!actual || !schedule.length) {
      schedule = Array.from({ length: legs }, (_, i) =>
        rivals.map((opp, j) => ({
          opp,
          away: !!((i + j) % 2),
          day: dates[i * rivals.length + j] || add(start, 6 * (i * rivals.length + j)),
        })),
      ).flat();
    }
    const others = [];
    for (let i = 0; i < rivals.length; i++)
      for (let j = i + 1; j < rivals.length; j++) {
        const a = rivals[i],
          b = rivals[j];
        const links = games.filter((g) => (g.a === a && g.b === b) || (g.b === a && g.a === b));
        for (let k = 0; k < legs; k++) {
          const event = links[k];
          others.push({
            day:
              event?.day ||
              schedule[Math.min(schedule.length - 1, k * rivals.length + ((i + j) % rivals.length))].day,
            r: event && event.day < s.start && event.x != null ? event : sim(s, a, b),
          });
        }
      }
    const standings = sorted(s, actual ? pool : [...new Set([...pool, c])]);
    const pot = Math.min(
      num,
      Math.floor(Math.max(0, standings.indexOf(c)) / Math.ceil(standings.length / num)) + 1,
    );
    s.stages[key] = { title, group, others, results: [], pot, actual };
    schedule.forEach((m, i) => addGame(s, { ...m, title, key, last: i === schedule.length - 1 }));
  }
  const dates = (y, list) => list.split(' ').map((x) => date(y + Number(x[0]), x.slice(1)));
  function qualify(s, y, round) {
    const c = s.code,
      z = conf(c),
      start = y - 3,
      teams = members(s, z).filter((a) => !hosts(y).includes(a));
    const put = (r, n, legs, ds, pool = teams, force = false) =>
      stage(
        s,
        'wc' + r,
        'Vòng loại World Cup ' + y + ' · Vòng ' + r,
        22,
        ds[0],
        ds.at(-1),
        n,
        legs,
        ds,
        pool,
        force,
      );
    if (hosts(y).includes(c)) {
      s.direct = true;
      return;
    }
    if (z === 'AFC') {
      const first = records.some(
        (g) => g.id === 22 && g.day.startsWith(start + '-10') && [g.a, g.b].includes(c),
      );
      if (round === 1 && (first || (y > 2026 && teams.indexOf(c) >= 26)))
        return put(1, 2, 2, dates(start, '010-12 010-17'), teams.slice(26));
      if (round <= 2)
        return put(2, 4, 2, dates(start, '011-16 011-21 103-21 103-26 106-06 106-11'), teams.slice(0, 36));
      if (round === 3)
        return put(
          3,
          6,
          2,
          dates(start, '109-05 109-10 110-10 110-15 111-14 111-19 203-20 203-25 206-05 206-10'),
          teams
            .filter((x) => x !== c)
            .slice(0, 17)
            .concat(c),
        );
      if (round === 4) return put(4, 3, 1, dates(y - 1, '010-08 010-14'), teams.slice(6, 12));
      return put(5, 2, 2, dates(y - 1, '011-13 011-18'), teams.slice(6, 12));
    }
    if (z === 'CONMEBOL')
      return put(
        1,
        teams.length,
        2,
        dates(
          start,
          '009-07 009-12 010-12 010-17 011-16 011-21 109-05 109-10 110-10 110-15 111-14 111-19 203-20 203-25 206-05 206-10 209-04 209-09',
        ),
      );
    if (z === 'CAF')
      return put(
        1,
        6,
        2,
        dates(start, '011-15 011-21 106-06 106-11 203-20 203-25 209-04 209-09 210-10 210-14'),
      );
    if (z === 'UEFA')
      return put(
        1,
        5,
        2,
        dates(y - 1, '003-21 003-25 006-06 006-10 009-04 009-09 010-10 010-14 011-14 011-18'),
      );
    if (z === 'CONCACAF') {
      if (round === 1 && teams.indexOf(c) >= 28 && teams.length === 32)
        return put(1, 2, 2, dates(y - 2, '003-22 003-26'), teams.slice(-4));
      if (round <= 2) return put(2, 5, 1, dates(y - 2, '006-05 006-09 106-06 106-10'));
      return put(3, 4, 2, dates(y - 1, '009-04 009-09 010-09 010-14 011-13 011-18'), teams.slice(0, 12));
    }
    if (round === 1 && teams.indexOf(c) >= 7)
      return knockout(s, 'OFC1', 'Vòng sơ loại OFC', date(y - 2, '09-06'), teams.slice(-4), 2);
    put(2, 4, 1, dates(y - 2, '010-10 011-14 011-18'));
  }
  function knockout(s, key, title, day, pool, rounds, forceOpponent) {
    const opp = forceOpponent || M.shuffle(pool.filter((x) => x !== s.code))[0];
    if (opp) addGame(s, { key, title, day, opp, ko: true, rounds });
  }
  function inter(s, y) {
    const zones = ['AFC', 'CAF', 'OFC', 'CONMEBOL', 'CONCACAF', 'CONCACAF'],
      entrants = [s.code];
    zones.splice(zones.indexOf(conf(s.code)), 1);
    for (const z of zones) {
      const list = members(s, z).filter((c) => !entrants.includes(c) && !hosts(y).includes(c));
      entrants.push(list[{ AFC: 8, CAF: 9, OFC: 1, CONMEBOL: 6, CONCACAF: 3 }[z]] || list[0]);
    }
    const [p, q, ...rest] = sorted(s, entrants);
    const bottom = M.shuffle(rest);
    const seeded = [p, q].includes(s.code);
    const path = seeded ? (s.code === p ? 0 : 1) : Math.floor(bottom.indexOf(s.code) / 2);
    const semi = bottom.slice(2 * path, 2 * path + 2);
    s.playoff = entrants;
    s.seed = [p, q][path];
    const opp = seeded ? M.winner(sim(s, ...semi, true)) : semi.find((c) => c !== s.code);
    knockout(
      s,
      'inter',
      'Play-off liên lục địa · ' + (seeded ? 'Chung kết' : 'Bán kết'),
      date(y, seeded ? '03-31' : '03-26'),
      entrants,
      seeded ? 1 : 2,
      opp,
    );
  }

  function finals(s, y, world, regionalYear) {
    const c = s.code,
      z = conf(c),
      [id, , base, , count, cup] = cupBy[z],
      n = world ? 48 : count;
    const pool = [];
    if (world) {
      const places = { UEFA: 16, AFC: 8, CAF: 9, OFC: 1, CONCACAF: 6, CONMEBOL: 6 };
      for (const [area, total] of Object.entries(places)) {
        const home = hosts(y).filter((t) => conf(t) === area);
        const contenders = members(s, area).filter((t) => t !== c && !home.includes(t));
        pool.push(
          ...home,
          ...contenders.slice(0, total - home.length - Number(z === area && !home.includes(c))),
        );
      }
      if (!pool.includes(c)) pool.push(c);
      for (const t of sorted(s, teams))
        if (
          pool.length < n &&
          !pool.includes(t) &&
          conf(t) !== 'UEFA' &&
          pool.filter((a) => conf(a) === conf(t)).length <
            Math.min(12, places[conf(t)] + (conf(t) === 'CONCACAF' ? 2 : 1))
        )
          pool.push(t);
    } else {
      pool.push(
        c,
        ...members(s, z)
          .filter((t) => t !== c)
          .slice(0, n - 1),
      );
      if (pool.length < n) pool.push(...members(s, 'CONCACAF').slice(0, n - pool.length));
    }
    const t = M.draw({
      key: world ? 'wc' : { UEFA: 'euro', AFC: 'asian', CAF: 'afcon', CONMEBOL: 'copa' }[z] || 'custom',
      codes: pool,
      host: world ? hosts(y)[0] : '',
      coach: c,
      chaos: 20,
      ratings: { ...s.rating },
    });
    const key = world ? 'world' : 'regional',
      label = world ? 'World Cup ' + y : cup + ' ' + regionalYear;
    let start = world ? date(y, '06-11') : date(regionalYear, z === 'AFC' ? '01-07' : '06-10');
    const historic = regionalYear === 2024 && (z === 'AFC' || z === 'CAF');
    if (historic) start = date(2024, '01-12');
    const actual = records
      .filter((g) => g.id === (world ? 20 : id) && year(g.day) === year(start) && [g.a, g.b].includes(c))
      .slice(0, 3);
    if (actual.length === 3 && new Set(actual.map((g) => (g.a === c ? g.b : g.a))).size === 3) {
      const rivals = actual.map((g) => (g.a === c ? g.b : g.a));
      const group = t.groups.find((g) => g.includes(c));
      const displaced = group.filter((a) => a !== c && !rivals.includes(a));
      t.groups = t.groups.map((g) =>
        g === group ? [c, ...rivals] : g.map((a) => (rivals.includes(a) ? displaced.pop() : a)),
      );
      start = actual[0].day;
    }
    const group = t.groups.find((g) => g.includes(c));
    s.finals[key] = { t, start, label, actual: actual.length === 3 ? actual : [] };
    s.stages[key] = {
      title: label,
      group,
      results: [],
      others: [],
      pot: t.pots.findIndex((p) => p.includes(c)) + 1,
      actual: actual.length === 3,
    };
    scheduleFinal(s, key);
  }
  function scheduleFinal(s, key) {
    const f = s.finals[key],
      t = f.t,
      model = M.run(t, 'career');
    const m = model.matches.find((x) => x.id === model.pending);
    const table = s.stages[key],
      c = s.code;
    table.results = model.matches.filter((m) => !m.n && table.group.includes(m.a) && m.r).map((m) => m.r);
    if (!m) {
      if (model.podium[0] === c) s.titles.unshift(f.label);
      return;
    }
    const opp = m.a === c ? m.b : m.a;
    const exact = !m.n && f.actual.find((g) => [g.a, g.b].includes(opp));
    const slot = table.results.filter((r) => [r.a, r.b].includes(c)).length;
    const cal =
      key === 'regional' && year(f.start) === 2024 && conf(c) === 'UEFA'
        ? { 16: '06-30', 8: '07-05', 4: '07-09', 2: '07-14' }
        : key === 'regional' && year(f.start) === 2024 && conf(c) === 'AFC'
          ? { 16: '01-29', 8: '02-02', 4: '02-06', 2: '02-10' }
          : key === 'world'
            ? { 32: '06-28', 16: '07-04', 8: '07-09', 4: '07-14', 3: '07-18', 2: '07-19' }
            : conf(c) === 'AFC'
              ? { 16: '01-23', 8: '01-28', 4: '02-01', 2: '02-05' }
              : conf(c) === 'UEFA'
                ? { 16: '06-25', 8: '06-30', 4: '07-04', 2: '07-09' }
                : {};
    const day =
      exact?.day ||
      (cal[m.n] ? date(year(f.start), cal[m.n]) : null) ||
      add(f.start, m.n ? { 32: 17, 16: 23, 8: 28, 4: 33, 2: 38, 3: 37 }[m.n] || 17 : slot * 5);
    addGame(s, {
      key,
      title: f.label + ' · ' + m.label,
      day,
      opp,
      away: m.b === c,
      ko: !!m.n,
      match: m.id,
      exact: !!exact,
      x: exact?.x,
      y: exact?.y,
    });
  }
  // Compare the user's runner-up with parallel groups in this simulated draw.
  function runnerRank(s, st, rows, count) {
    const field = members(s, conf(s.code)).filter((c) => !st.group.includes(c));
    const groups = Array.from({ length: count - 1 }, () => []);
    for (let i = 0; i < field.length; i += groups.length) {
      M.shuffle(field.slice(i, i + groups.length)).forEach((c, j) => groups[j].push(c));
    }
    const candidates = [rows[1]];
    for (const group of groups) {
      const results = [];
      for (const a of group) for (const b of group) if (a !== b) results.push(sim(s, a, b));
      if (group.length >= 2) candidates.push(M.table(group, results)[1]);
    }
    const per = (row, k) => row[k] / Math.max(row.n, 1);
    candidates.sort(
      (a, b) => per(b, 'pt') - per(a, 'pt') || per(b, 'gd') - per(a, 'gd') || per(b, 'gf') - per(a, 'gf'),
    );
    const place = candidates.indexOf(rows[1]) + 1;
    s.notes.unshift(st.title + ' · So sánh đội nhì bảng: ' + place + '/' + count);
    return place;
  }
  function route(s, g, r) {
    const c = s.code,
      z = conf(c),
      y = s.cycle,
      k = g.key,
      win = M.winner(r) === c;
    if (g.match) {
      s.finals[k].t.results[g.match] = r;
      scheduleFinal(s, k);
      return;
    }
    if (k === 'nlTie') {
      const delta = (r.a === c ? 1 : -1) * (r.x - r.y);
      if (!g.leg2) {
        s.aggregate = delta;
        return;
      }
      const through = s.aggregate + delta > 0 || (s.aggregate + delta === 0 && Math.random() < 0.5);
      s.notes.unshift(g.title + ' · ' + (through ? 'Thắng' : 'Thua') + ' sau hai lượt');
      if (g.quarter && through)
        knockout(
          s,
          'nationsFinal',
          'UEFA Nations League · Bán kết',
          date(year(g.day), '06-09'),
          members(s, z).slice(0, 12),
          2,
        );
      if (!g.quarter)
        s.division = Math.max(
          0,
          Math.min(3, s.division + (through && g.up ? -1 : !through && !g.up ? 1 : 0)),
        );
      return;
    }
    if (g.ko) {
      if (!win) return;
      if (g.rounds > 1) {
        const day =
          k === 'inter'
            ? date(y, '03-31')
            : k === 'nationsFinal'
              ? date(year(g.day), '06-13')
              : add(g.day, 5);
        knockout(
          s,
          k,
          k === 'inter'
            ? 'Play-off liên lục địa · Chung kết'
            : k === 'nationsFinal'
              ? 'Nations League · Chung kết'
              : g.title,
          day,
          members(s, z).filter((t) => t !== g.opp),
          g.rounds - 1,
          k === 'inter' ? s.seed : null,
        );
      } else if (k === 'OFC1') qualify(s, y, 2);
      else if (k === 'caf' || k === 'ofcLoser') inter(s, y);
      else if (k === 'nationsFinal') {
        s.titles.unshift(g.title);
      } else if (k === 'regionPO') finals(s, y, false, year(g.day));
      else finals(s, y, true);
      return;
    }
    const st = s.stages[k];
    if (!st) return;
    st.results.push(r);
    if (!g.last) return;
    const rows = standings(st, '9999'),
      pos = rows.findIndex((t) => t.c === c) + 1;
    s.notes.unshift(st.title + ' · Hạng ' + pos + '/' + rows.length);
    if (k === 'league') {
      const season = year(g.day) + 1;
      const ties = records.filter(
        (m) => m.id === 174 && m.day.startsWith(season + '-03') && [m.a, m.b].includes(c),
      );
      const realQ = season === 2027 && ['BEL', 'GER', 'FRA', 'ESP', 'NOR', 'ENG', 'NED', 'POR'].includes(c);
      const fixed = g.day < s.start && ties.length === 2;
      const quarter = fixed ? realQ : s.division === 0 && pos <= 2;
      const up = pos === 2 && s.division > 0;
      if (z === 'UEFA' && (fixed || quarter || up || (pos === 3 && s.division < 3))) {
        const exact = ties.length === 2 && quarter === realQ;
        const opponent = exact
          ? ties[0].a === c
            ? ties[0].b
            : ties[0].a
          : M.shuffle(
              members(s, z)
                .filter((a) => !st.group.includes(a))
                .slice(0, 14),
            )[0];
        for (let i = 0; i < 2; i++) {
          const m = exact ? ties[i] : null;
          addGame(s, {
            key: 'nlTie',
            quarter,
            up,
            leg2: i === 1,
            day: m?.day || date(season, i ? '03-28' : '03-25'),
            exact: !!m,
            opp: opponent,
            away: m ? m.b === c : !i,
            x: m?.x,
            y: m?.y,
            title: 'Nations League · ' + (quarter ? 'Tứ kết' : 'Play-off thăng hạng') + ' · Lượt ' + (i + 1),
          });
        }
      } else if (pos === 1 && s.division > 0) s.division--;
      else if (pos === rows.length && s.division < 3) s.division++;
      else if (pos <= 2 && s.division === 0)
        knockout(
          s,
          'nationsFinal',
          'Nations League · Bán kết',
          date(season, '06-09'),
          members(s, z).slice(0, 16),
          2,
        );
      return;
    }
    if (k === 'cq') {
      const target = st.target;
      if (
        pos === 1 ||
        (pos === 2 &&
          ((z !== 'AFC' && z !== 'UEFA') ||
            (z === 'UEFA' && (target === 2024 || runnerRank(s, st, rows, 12) <= 8))))
      )
        finals(s, y, false, target);
      else if (pos === 2 && z === 'UEFA')
        knockout(s, 'regionPO', 'Play-off EURO', date(target, '03-23'), members(s, z), 2);
      return;
    }
    if (!k.startsWith('wc')) return;
    const round = Number(k.slice(2));
    const advance = () => finals(s, y, true);
    const po = (key, day, n) => knockout(s, key, 'Play-off ' + z, day, members(s, z), n);
    if (z === 'AFC') {
      if (round === 1) {
        if (pos === 1) qualify(s, y, 2);
      }
      if (round === 2 && pos <= 2) {
        s.queue = s.queue.filter((m) => m.key !== 'cq' || year(m.day) > y);
        s.asian = y + 1;
        qualify(s, y, 3);
      }
      if (round === 3) {
        if (pos <= 2) advance();
        else if (pos <= 4) qualify(s, y, 4);
      }
      if (round === 4) {
        if (pos === 1) advance();
        else if (pos === 2) qualify(s, y, 5);
      }
      if (round === 5 && pos === 1) inter(s, y);
    } else if (z === 'CONMEBOL') {
      if (pos <= 6) advance();
      else if (pos === 7) inter(s, y);
    } else if (z === 'UEFA') {
      if (pos === 1) advance();
      else if (pos === 2) po('uefa', date(y, '03-26'), 2);
    } else if (z === 'CAF') {
      if (pos === 1) advance();
      else if (pos === 2 && runnerRank(s, st, rows, 9) <= 4) po('caf', date(y - 1, '11-13'), 2);
    } else if (z === 'OFC') {
      if (pos <= 2) po('ofc', date(y - 1, '03-21'), 2);
    } else if (round === 1) {
      if (pos === 1) qualify(s, y, 2);
    } else if (round === 2) {
      if (pos <= 2) qualify(s, y, 3);
    } else if (pos === 1) advance();
    else if (pos === 2 && runnerRank(s, st, rows, 3) <= 2) inter(s, y);
  }
  function standings(st, day) {
    return M.table(st.group, [...st.results, ...st.others.filter((e) => e.day <= day).map((e) => e.r)]);
  }
  function cycle(s, y) {
    s.cycle = y;
    s.direct = false;
    s.playoff = null;
    const z = conf(s.code),
      c = s.code;
    const [cup, q, base, period, n, title] = cupBy[z],
      from = y - 3;
    const games = records.filter((g) => year(g.day) >= from && year(g.day) <= y && (g.a === c || g.b === c));
    if (y === 2026 && ['AFC', 'CAF'].includes(z) && games.some((g) => g.id === cup && year(g.day) === 2024))
      finals(s, y, false, 2024);
    for (const g of games) {
      if ([22, 20, cup, q, 174, 176].includes(g.id)) continue;
      const archive=s.start<'2023'&&g.id===126&&g.day<'2023-02';
      addGame(s, { ...g, archive, exact: true, opp: g.a === c ? g.b : g.a, away: g.b === c });
    }
    qualify(s, y, 1);
    if (s.direct) finals(s, y, true);
    for (let yr = from; yr <= y; yr++) {
      if ((yr - base) % period === 0 && yr !== from) {
        const real = games.filter((g) => g.id === q && year(g.day) >= yr - 2 && year(g.day) < yr);
        if (
          z === 'CONMEBOL' ||
          s.asian === yr ||
          (yr === from && games.some((g) => g.id === cup && year(g.day) === yr))
        )
          finals(s, y, false, yr);
        else if (yr !== from || year(s.start) <= yr) {
          const ds = real.length
            ? real.map((g) => g.day)
            : z === 'AFC'
              ? dates(yr - 2, '003-25 006-10 010-09 010-14 011-18 103-31')
              : dates(yr - 1, '003-23 003-27 006-09 006-13 009-05 009-09 010-10 010-14 011-13 011-17');
          const marker = { key: 'initCup', target: yr, title, day: ds[0], ds };
          addGame(s, marker);
        }
      }
      if (yr === y && [1, 2].includes(period) && z !== 'CONMEBOL' && (yr + 1 - base) % period === 0) {
        const next = yr + 1,
          real = games.filter((g) => g.id === q && year(g.day) === yr);
        const ds = real.length
          ? real.map((g) => g.day)
          : dates(yr, '003-23 003-27 006-09 006-13 009-05 009-09');
        addGame(s, { key: 'initCup', target: next, title, day: ds[0], ds });
      }
      if (yr === y && z === 'AFC') {
        const ds = dates(yr - 1, '003-25 006-10 010-09 010-14 011-18 103-31');
        addGame(s, { key: 'initCup', target: yr + 1, title, day: ds[0], ds });
      }
      if ((z === 'UEFA' || z === 'CONCACAF') && yr % 2 === 0)
        addGame(s, { key: 'initLeague', day: date(yr, '09-01') });
      if (yr >= 2027)
        for (const md of ['03-28', '06-08', '09-26', '10-04', '11-15'])
          addGame(s, {
            key: 'free',
            day: date(yr, md),
            title: 'FIFA Days · Giao hữu',
            opp:
              M.shuffle(teams.filter((t) => t !== c && Math.abs(s.rating[c] - s.rating[t]) < 250))[0] ||
              teams.find((t) => t !== c),
          });
    }
  }

  // Rebuild complete round-robin groups from the archive, retaining real dates.
  const editions=new Map();
  function archivedCup(g){
    if(![20,41,34,35,115,10,126,188,65].includes(g.id))return;
    const key=g.id+'-'+g.day;
    if(editions.has(key))return editions.get(key);
    const games=records.filter(m=>m.id===g.id&&m.day>=add(g.day,-55)&&m.day<=add(g.day,55));
    if(!games.length)return;
    const field=[...new Set(games.flatMap(m=>[m.a,m.b]))];
    const size=[10,15].includes(field.length)?5:4;
    const count=field.length*(size-1)/2;
    const groupGames=games.slice(0,count),ko=games.slice(count);
    if(field.length%size||!ko.length||field.length<8)return;
    const groups=[];
    for(const c of field){
      if(groups.some(group=>group.includes(c)))continue;
      const group=[c,...groupGames.filter(m=>m.a===c||m.b===c).map(m=>m.a===c?m.b:m.a)];
      if(new Set(group).size!==size||group.length!==size)return;
      if(groupGames.filter(m=>group.includes(m.a)&&group.includes(m.b)).length!==size*(size-1)/2)return;
      groups.push(group);
    }
    const n=groups.length===2?4:groups.length<=4?8:16;
    if(ko.length<n-1)return;
    const edition={groupGames,groups,ko,n,first:games[0].day,end:games.at(-1).day};
    for(const m of games)editions.set(m.id+'-'+m.day,edition);
    return edition;
  }
  function archiveRound(s,g,r){
    const cup=archivedCup(g);
    if(!cup)return;
    const {groups,groupGames,ko,n,first,end}=cup;
    const c=s.code;
    const mine=groupGames.filter(m=>m.a===c||m.b===c);
    if(!g.round&&g.day<mine.at(-1)?.day)return;
    const title=H.tournaments[g.id]+' '+year(first);
    let alive=g.alive;
    if(!alive){
      const rows=groups.map(group=>M.table(group,groupGames.filter(m=>group.includes(m.a)).map(m=>{
        if(m.a!==c&&m.b!==c)return m;
        if(m.day===g.day)return r;
        return s.log.find(x=>x.day===m.day&&x.a===m.a&&x.b===m.b)||m;
      }),g.id===20?year(first):undefined));
      alive=rows.flatMap(t=>t.slice(0,2));
      alive.push(...rows.map(t=>t[2]).sort((a,b)=>b.pt-a.pt||b.gd-a.gd||b.gf-a.gf).slice(0,n-alive.length));
      alive=alive.map(t=>t.c);
      // A career beginning mid-knockout keeps its initial opponent.
      if(g.day>mine.at(-1).day){
        const remaining=ko.filter(m=>m.day>=g.day).length;
        const round=[2,4,8,16].find(k=>remaining<=k)||n;
        alive=[c,g.opp,...alive.filter(t=>t!==c&&t!==g.opp)].slice(0,round);
        g.round=round;
      }
    }
    s.queue=s.queue.filter(m=>m.id!==g.id||m.day>end);
    if(!alive.includes(c))return;
    const track=result=>{
      s.knockouts??=[];
      s.knockouts.push({first,id:g.id,round:g.round,a:result.a,b:result.b,x:result.x,y:result.y,p:result.p});
      if(s.knockouts.length>96)s.knockouts.shift();
    };
    if(g.round){
      track(r);
      if(g.firstLeg!=null){
        const diff=g.firstLeg+(r.a===c?1:-1)*(r.x-r.y);
        if(diff<0||(diff===0&&(!r.p||(r.a===c?r.p[0]<r.p[1]:r.p[1]<r.p[0]))))return;
      }else if(g.returnDay){
        addGame(s,{...g,day:g.returnDay,returnDay:null,firstLeg:(r.a===c?1:-1)*(r.x-r.y),away:!g.away,ko:true,title:g.title.replace('lượt đi','lượt về')});
        return;
      }else if(M.winner(r)!==c)return;
      const rest=alive.filter(t=>t!==c&&t!==g.opp);
      alive=[c];
      for(let i=0;i<rest.length;i+=2){
        const a=rest[i],b=rest[i+1];
        if(g.firstLeg!=null){
          const first=sim(s,a,b),second=sim(s,b,a);
          const diff=first.x-first.y+second.y-second.x;
          if(!diff)M.shootout(second);
          track(first);
          track(second);
          alive.push(diff?(diff>0?a:b):(second.p[0]>second.p[1]?b:a));
        }else{
          const result=sim(s,a,b,true);
          track(result);
          alive.push(M.winner(result)||a);
        }
      }
    }
    if(alive.length===1){s.titles.unshift(title);return}
    const round=alive.length;
    const twoLegs=g.id===126&&ko.length===2*(n-1);
    const stage=ko.slice((n-round)*(twoLegs?2:1),(n-round)*(twoLegs?2:1)+round/2);
    const candidates=alive.filter(t=>t!==c);
    const original=stage.find(m=>[m.a,m.b].includes(c)&&candidates.includes(m.a===c?m.b:m.a));
    const opp=original?(original.a===c?original.b:original.a):M.shuffle(candidates)[0];
    const returnDay=twoLegs?ko[(n-round)*2+round-1].day:null;
    const day=round===2&&!twoLegs?end:(original||stage[0]).day;
    const label={16:'Vòng 1/8',8:'Tứ kết',4:'Bán kết',2:'Chung kết'}[round];
    addGame(s,{archive:true,alive,round,ko:!twoLegs,returnDay,id:g.id,opp,away:original?.b===c,day,exact:!!original,title:title+' · '+label+(twoLegs?' · lượt đi':'')});
  }
  function finish(s, g, r) {
    if (g.key === 'ofc' && g.rounds === 1 && M.winner(r) !== s.code) inter(s, s.cycle);
    const titlesBefore=s.titles.length;
    const before = s.rating[s.code];
    rating(s, r, g.id === 0 || g.key === 'free' ? 10 : g.match ? 40 : 25);
    s.last = g.day;
    if(g.archive)archiveRound(s,g,r);else route(s,g,r);
    if (g.day >= s.start) {
      s.played++;
      s.log.unshift({ stageKey:g.key, day: g.day, title: g.title, ...r, delta: Math.round(s.rating[s.code] - before) });
      s.log.length = Math.min(100, s.log.length);
      rememberEvent(s,g,r,false,s.titles.length>titlesBefore);
    }
  }
  function prepare(s) {
    for (let guard = 0; guard < 1500; guard++) {
      if (!s.queue.length) cycle(s, s.cycle + 4);
      let g = s.queue[0],
        yr = year(g.day),
        z = conf(s.code);
      if (g.key === 'initCup') {
        s.queue.shift();
        if (
          s.asian === g.target ||
          (g.day < s.start &&
            records.some(
              (m) => m.id === cupBy[z][0] && year(m.day) === g.target && [m.a, m.b].includes(s.code),
            ) &&
            s.start >= date(g.target - 1, '12-01'))
        ) {
          finals(s, s.cycle, false, g.target);
          continue;
        }
        const [id, q, , , n, title] = cupBy[z];
        const ds = g.ds;
        stage(
          s,
          'cq',
          'Vòng loại ' + title + ' ' + g.target,
          q,
          ds[0],
          ds.at(-1),
          z === 'UEFA' ? 6 : 4,
          2,
          ds,
          members(s, z),
        );
        s.stages.cq.target = g.target;
        continue;
      }
      if (g.key === 'initLeague') {
        s.queue.shift();
        const band = members(s, z).slice(16 * s.division, 16 * s.division + 16);
        const ds = dates(yr, '009-05 009-10 010-10 010-14 011-14 011-18');
        stage(
          s,
          'league',
          'Nations League · Hạng ' + String.fromCharCode(65 + s.division),
          z === 'UEFA' ? 174 : 176,
          date(yr, '09-01'),
          date(yr, '11-30'),
          4,
          2,
          ds,
          band.length > 3 ? band : members(s, z),
        );
        continue;
      }
      if (
        g.key === 'free' &&
        [
          s.last,
          ...s.queue
            .slice(1)
            .filter((m) => m.key !== 'free')
            .map((m) => m.day),
        ].some((d) => Math.abs(Date.parse(d) - Date.parse(g.day)) <= 6 * 86400000)
      ) {
        s.queue.shift();
        continue;
      }
      if(g.archive&&!g.round){
        const cup=archivedCup(g);
        if(cup&&g.day>=cup.ko[0].day)g.ko=true;
      }
      if (g.day >= s.start) return g;
      s.queue.shift();
      const [a, b] = g.away ? [g.opp, s.code] : [s.code, g.opp];
      finish(s, g, g.x != null && g.y != null ? { a, b, x: g.x, y: g.y } : sim(s, a, b, g.ko));
    }
    throw Error('Lịch thi đấu không hợp lệ');
  }
  function create(code, start) {
    const rating = Object.fromEntries(M.teams.map((t) => [t.code, t.points]));
    const s = {
      code,
      start,
      rating,
      queue: [],
      stages: {},
      finals: {},
      log: [],
      played: 0,
      titles: [],
      notes: [],
      tactic: 0,
    };
    s.division = Math.min(3, Math.floor(members(s, conf(code)).indexOf(code) / 16));
    const historic=records.filter(g=>g.day>=start && g.day<'2023' && (g.a===code||g.b===code));
    if(historic.length){
      s.cycle=2022;
      s.queue=historic.map(g=>({day:g.day,id:g.id,title:g.title,exact:true,away:g.b===code,opp:g.a===code?g.b:g.a,archive:true}));
    }else cycle(s,2026);
    prepare(s);
    return s;
  }
  function play(s) {
    const g = prepare(s);
    s.queue.shift();
    const [a, b] = g.away ? [g.opp, s.code] : [s.code, g.opp];
    const r = sim(s, a, b, g.ko&&g.firstLeg==null, s.tactic);
    if(g.firstLeg!=null&&g.firstLeg+(a===s.code?1:-1)*(r.x-r.y)===0)M.shootout(r);
    const ctx=matchContext(r,g.day);
    r.careerXI=ctx.careerXI;
    recordGoals(r,ctx);
    finish(s, g, r);
    prepare(s);
    s.notes = s.notes.slice(0, 24);
  }
  function squad(c, y) {
    const t = window.CareerSquads?.[c + y];
    if (t?.players.length>=11) return t;
    if(y<2000){
      const players=new Map();
      for(const [id,m] of Object.entries(window.WC_MATCHES_DETAILS?.[y]?.matches||{})){
        if(m.hc!==c&&m.ac!==c)continue;
        for(const [n,,p] of window.WC_HISTORIC_SQUADS?.[id]?.[m.hc===c?0:1]||[])players.set(n,[n,p,p]);
      }
      if(players.size>=11)return {players:[...players.values()]};
    }
    if(t)return t;
    if (y >= 2026) {
      const team = window.CUP_NATIONAL?.[c];
      if (!team) return;
      return { url: team.source, players: team.players.map(([n, r, p]) => [n, p, r]), projected: y > 2026 };
    }
  }
  function formation(t, tactic) {
    const players = [...t.players];
    const shape = (M.tactics.find((a) => a[0] === tactic) || M.tactics[0])[1]
      .split('-')
      .map(Number);
    const lines = [1, ...shape].map((n, i) => {
      const role = i === 0 ? 'GK' : i === 1 ? 'DF' : i === shape.length ? 'FW' : 'MF';
      return Array.from(
        { length: n },
        () =>
          players.splice(
            players.findIndex((p) => p[1] === role),
            1,
          )[0],
      ).filter(Boolean);
    });
    return lines;
  }
  function lineup(c, y, tactic) {
    const t = squad(c, y);
    if (!t) return '<p>Chưa có danh sách xác minh cho năm này. Mô phỏng theo sức mạnh đội.</p>';
    const lines = formation(t, tactic);
    return `<p>${t.projected ? 'Dự phóng từ danh sách 2026' : 'Danh sách năm ' + y} · Đội hình mô phỏng</p><div class="season-field">${lines
      .reverse()
      .map(
        (line) =>
          `<div>${line.map(([n, p, r]) => `<span title="${esc(r)}"><b>${p}</b>${esc(n)}</span>`).join('')}</div>`,
      )
      .join('')}</div>${t.url?`<a href="${esc(t.url)}" target="_blank" rel="noopener">Nguồn đội hình ↗</a>`:'World Cup '+y}`;
  }
  const flag=c=>`<img loading="lazy" class="manager-flag" src="assets/nations/flags/${c}.webp" alt="">`;
  const teamLabel=c=>`<span class="cp-team">${flag(c)} ${esc(name(c))}</span>`;
  const unknown=n=>!n||/^Vị trí \d+|^Chưa rõ tên/.test(n);
  function matchContext(r,day){
    const careerXI={};
    for(const c of [r.a,r.b]){
      const old=r.careerXI?.[c];
      if(old?.length&&!old.some(p=>unknown(p.name))){careerXI[c]=old;continue}
      const pool=squad(c,year(day)),tactic=c===r.a?r.ta:r.tb;
      const starters=pool?formation(pool,tactic).flat():[];
      const bench=pool?pool.players.filter(p=>!starters.includes(p)&&p[1]!=='GK').slice(0,3):[];
      const slots=old||M.roles(tactic).map(pos=>({c,pos}));
      const available=starters.concat(bench).filter(([n])=>!slots.some(p=>p.name===n));
      careerXI[c]=slots.map(p=>{
        if(!unknown(p.name))return p;
        const candidate=available.shift();
        return {...p,name:candidate?.[0]||'Chưa rõ tên',pos:candidate?.[1]||p.pos};
      });
      if(!old)careerXI[c].push(...available.map(([name,pos])=>({c,name,pos})));
    }
    return {careerXI,team:teamLabel};
  }
  function recordGoals(r,ctx){
    const goals=M.detail(ctx,r).events.filter(e=>e.icon==='⚽');
    r.goals=goals.map(e=>({team:e.i?r.b:r.a,minute:e.min,player:e.p.name}));
    r.scorers=r.goals.map(g=>g.player+' '+g.minute+'′');
  }
  function repair(r){
    if(!r.seed||!r.day)return;
    const ctx=matchContext(r,r.day);
    r.careerXI=ctx.careerXI;
    recordGoals(r,ctx);
  }
  const requests=new Map();
  function loadRoster(c,y){
    const key=c+y;
    if(y>=2026||squad(c,y)||location.protocol==='file:')return;
    if(!requests.has(key))requests.set(key,(async()=>{
      const paths=y<2000?['historical-teams/'+key+'.json']: [];
      paths.push('/api/historic-team?code='+encodeURIComponent(c)+'&year='+y);
      for(const path of paths){
        try{
          const response=await fetch(path,{signal:AbortSignal.timeout(8500)});
          if(!response.ok)continue;
          const json=await response.json(),data=json.data||json;
          if(data.players?.length){window.CareerSquads[key]=data;return}
        }catch{}
      }
      requests.delete(key);
    })());
    return requests.get(key);
  }
  let loadingSquads;
  // Only use completed matches. A career score replaces the archived score.
  const competitive=g=>g.id!==0&&g.key!=='free'&&!/friendly|friendlies|giao hữu/i.test(g.title);
  // Store plain table rows and scores only. Never replay the simulator when opening history.
  // Complete a saved draw once, without advancing the coach's calendar or ratings.
  function completeDraw(s,e,cup){
    if(e.champion||!e.day)return;
    if(!e.rows.length&&!e.bracket.length)return;
    const labels={32:'Vòng 32 đội',16:'Vòng 1/8',8:'Tứ kết',4:'Bán kết',2:'Chung kết'};
    const rounds=new Map(e.bracket);
    const nations=/Nations League/i.test(e.title)&&/Bán kết|Chung kết|Tứ kết|Hạng /.test(e.title);
    if(nations&&e.rows.length&&e.continues)return;
    if(!cup&&e.rows.length>1&&!rounds.has(labels[2])){
      const id=Number(Object.keys(H.tournaments).find(i=>e.title===H.tournaments[i]+' '+e.title.slice(-4)));
      if(id>=0)cup=archivedCup({id,day:e.day});
    }
    function decide(games,forced){
      const [a,b]=games[0];
      let diff=0;
      for(const [home,,x,y] of games)diff+=(home===a?1:-1)*(x-y);
      if(diff)return diff>0?a:b;
      const last=games.at(-1);
      if(!last[4]){
        const shoot={};
        M.shootout(shoot);
        if(forced&&(shoot.p[0]>shoot.p[1])!==(last[0]===forced))shoot.p.reverse();
        last[4]=shoot.p;
        e.simulated=true;
      }
      return last[4][0]>last[4][1]?last[0]:last[1];
    }
    function playPair(list,a,b,two){
      const play=(x,y)=>{
        const r=sim(s,x,y,!two);
        const row=[x,y,r.x,r.y,r.p];
        list.push(row);
        return row;
      };
      e.simulated=true;
      return decide(two?[play(a,b),play(b,a)]:[play(a,b)]);
    }
    if(!cup&&!nations&&e.rows.length<2)return;
    const final=rounds.get(labels[2]);
    if(final?.length){
      e.champion=decide(final,e.status==='Vô địch'?s.code:e.status==='Á quân'?final[0].slice(0,2).find(t=>t!==s.code):null);
      return;
    }
    if(nations){
      if(e.status==='Thắng sau hai lượt')return;
      for(const [title,list] of e.bracket){
        const key=Object.values(labels).find(x=>title.includes(x));
        if(key&&key!==title){
          rounds.set(key,[...(rounds.get(key)||[]),...list]);
          rounds.delete(title);
        }
      }
    }
    if(nations&&rounds.has(labels[2])){
      e.champion=decide(rounds.get(labels[2]));
      e.bracket=[...rounds];
      return;
    }
    const n=cup?.n||(nations?(rounds.has(labels[8])?8:4):e.rows.length===2?4:e.rows.length<=4?8:e.rows.length<=8?16:32);
    const two=cup?.ko.length===2*(n-1)||[126,188].some(id=>e.title.startsWith(H.tournaments[id]+' '));
    const groups=e.rows.map(([,rows])=>rows);
    const thirds=groups.map(rows=>rows[2]).filter(Boolean).sort((a,b)=>b[6]-a[6]||b[5]-a[5]||b[4]-a[4]);
    const seeds=groups.flatMap(rows=>rows.slice(0,2)).concat(thirds).map(row=>row[0]);
    const eliminated=nations||/loại ở vòng bảng|Dừng ở vòng bảng/.test(e.status);
    const field=nations?members(s,conf(s.code)):seeds;
    let pool=field.filter(t=>!eliminated||t!==s.code).slice(0,n);
    if(!nations&&eliminated&&groups.length*2===n){
      pool=groups.flatMap(rows=>rows.filter(row=>row[0]!==s.code).slice(0,2).map(row=>row[0]));
    }
    if(pool.length<n)return;
    let losers=[];
    for(let size=n;size>=2;size/=2){
      const label=labels[size],list=rounds.get(label)||[];
      const ties=new Map();
      for(const game of list){
        const key=game.slice(0,2).sort().join('|');
        if(!ties.has(key))ties.set(key,[]);
        ties.get(key).push(game);
      }
      const used=new Set(list.flatMap(m=>m.slice(0,2)));
      const later=(rounds.get(labels[size/2])||[]).flatMap(m=>m.slice(0,2));
      const winners=[];
      const lost=[];
      for(const games of ties.values()){
        const pair=games[0].slice(0,2);
        const through=pair.find(t=>later.includes(t))||
          (pair.includes(s.code)&&/Bị loại|Thua sau/.test(e.status)?pair.find(t=>t!==s.code):null);
        const winner=decide(games,through);
        winners.push(winner);
        lost.push(pair.find(t=>t!==winner));
      }
      const remaining=[...new Set([...later,...pool,...field])].filter(t=>!used.has(t)&&t!==s.code).slice(0,size-used.size);
      if(remaining.length<size-used.size)return;
      while(remaining.length>=2){
        const a=remaining.shift(),b=remaining.pop();
        const winner=playPair(list,a,b,two||nations&&size===8);
        winners.push(winner);
        lost.push(winner===a?b:a);
      }
      if(size===4)losers=lost;
      rounds.set(label,list);
      pool=winners;
    }
    if((nations||cup?.ko.length===n)&&losers.length===2&&!losers.includes(s.code)&&!rounds.has('Tranh hạng ba')){
      const bronze=[];
      playPair(bronze,...losers,false);
      rounds.set('Tranh hạng ba',bronze);
    }
    e.bracket=[...rounds].sort(([a],[b])=>Number(a==='Chung kết')-Number(b==='Chung kết'));
    e.champion=pool[0];
  }
  function rememberEvent(s,g,r,legacy=false,won=false){
    if(!competitive(g))return;
    const c=s.code, cup=archivedCup(g), f=s.finals[g.key], st=s.stages[g.key];
    const next=s.queue.filter(m=>m.opp);
    if(g.key&&next.some(m=>m.key===g.key&&(!st||m.title===g.title||f)))return;
    if(cup&&!g.round&&cup.groupGames.some(m=>m.day>g.day&&[m.a,m.b].includes(c)))return;
    if(cup&&next.some(m=>m.id===g.id&&m.day<=cup.end))return;
    if(!g.key&&!cup&&next.some(m=>m.id===g.id&&m.day<=add(g.day,/qualification/i.test(g.title)?180:45)))return;
    if(st&&!f&&!legacy&&!g.last)return;
    if(st&&legacy&&g.key==='league'&&st.others.length&&Math.abs(year(st.others[0].day)-year(g.day))>0)return;
    const history=s.eventHistory??=[];
    const cutoff=cup&&cup.groupGames.at(-1).day>g.day?cup.groupGames.at(-1).day:g.day;
    const snapshot=competitionData(s,g,add(cutoff,1));
    let {title,tables,rounds}=snapshot;
    let status='Đã kết thúc';
    const rank=tables[0]?.rows.findIndex(t=>t.c===c)+1;
    const label={32:'vòng 32 đội',16:'vòng 1/8',8:'tứ kết',4:'bán kết',2:'chung kết'};
    if(f||cup){
      const matches=f?M.run(f.t,'view').matches.filter(m=>m.r&&m.n&&[m.a,m.b].includes(c)):[];
      const n=matches.at(-1)?.n||Number(g.round);
      const champion=won||s.titles.includes(title);
      if(champion)status='Vô địch';
      else if(n===3)status=M.winner(r)===c?'Hạng ba':'Hạng tư';
      else if(n===2&&(f||g.archive))status='Á quân';
      else if(n&&(f||g.archive))status='Bị loại ở '+label[n];
      else if(!n&&(f||g.archive)&&(!legacy||f||g.day===cup.groupGames.filter(m=>[m.a,m.b].includes(c)).at(-1)?.day))status='Bị loại ở vòng bảng';
      else if(!g.archive&&cup){
        const idx=cup.ko.findIndex(m=>m.day===g.day&&[m.a,m.b].includes(c));
        if(idx<0)status='Dừng ở vòng bảng';
        else if(idx===cup.ko.length-1&&cup.ko.length<2*(cup.n-1)&&M.winner(r))
          status=M.winner(r)===c?'Vô địch':'Á quân';
        else if(cup.ko.length===2*(cup.n-1)&&idx===cup.ko.length-1){
          const legs=cup.ko.slice(-2).map(m=>s.log.find(x=>x.day===m.day&&x.a===m.a&&x.b===m.b));
          const diff=legs.every(Boolean)?legs.reduce((sum,x)=>sum+(x.a===c?1:-1)*(x.x-x.y),0):0;
          status=diff>0?'Vô địch':diff<0?'Á quân':'Chung kết · Chưa rõ kết quả';
        }else status='Vòng loại trực tiếp';
      }else status='Chưa đủ dữ liệu';
    }else if(st){
      status=rank?'Hạng '+rank+'/'+tables[0].rows.length:'Đã kết thúc';
      if(!legacy&&g.key!=='league'){
        const advanced=next.some(m=>g.key==='cq'?['regional','regionPO'].includes(m.key):
          /^wc\d+$/.test(m.key)||['world','inter','uefa','caf','ofc'].includes(m.key));
        status+=' · '+(advanced?'Đi tiếp':'Bị loại');
      }
    }else if(g.ko||g.key==='nlTie'){
      if(won||legacy&&s.titles.includes(g.title)&&g.key==='nationsFinal'&&g.rounds===1)status='Vô địch';
      else if(g.key==='nlTie')status=legacy?'Đã đấu hai lượt':s.notes[0]?.split(' · ').at(-1)||status;
      else if(g.key==='nationsFinal')status=g.rounds===1?'Á quân':'Bị loại ở bán kết';
      else status=M.winner(r)===c?'Đi tiếp':'Thua play-off';
    }else if(rank)status='Hạng '+rank+'/'+tables[0].rows.length;
    if(history.some(e=>e.title===title&&(e.day===g.day||cup&&e.day>=cup.first&&e.day<=cup.end)))return;
    const bracket=[...rounds].map(([key,list])=>[key,list.filter(m=>m.r).map(({a,b,r})=>[a,b,r.x,r.y,r.p])]).filter(([,list])=>list.length);
    const rows=tables.map(t=>[t.label,t.rows.map(x=>[x.c,x.n,x.w,x.d,x.gf,x.gd,x.pt])]);
    const event={day:g.day,title,status,rows,bracket,legacy};
    if(g.key==='league')event.continues=next.some(m=>['nlTie','nationsFinal'].includes(m.key));
    completeDraw(s,event,cup);
    history.unshift(event);
  }
  function loadEvents(s){
    restoreEvents(s);
    if(s.drawVersion===1)return;
    for(const e of s.eventHistory)completeDraw(s,e);
    s.drawVersion=1;
  }
  function restoreEvents(s){
    if(s.eventHistory)return;
    s.eventHistory=[];
    const seen=new Set();
    for(const r of s.log){
      const opp=r.a===s.code?r.b:r.a;
      const key=(r.stageKey&&(!s.stages[r.stageKey]||r.title.startsWith(s.stages[r.stageKey].title))?r.stageKey:null)||Object.keys(s.stages).find(k=>r.title===s.stages[k].title||r.title.startsWith(s.stages[k].title+' · '));
      const original=records.find(m=>m.day===r.day&&m.a===r.a&&m.b===r.b)||
        (r.title.includes(' · ')?records.find(m=>m.day===r.day&&r.title.startsWith(H.tournaments[m.id]+' ')&&archivedCup(m)):null);
      if(!key&&!original){
        // Earlier saves may have lost a simulated tournament's model.
        const root=r.title.split(' · ')[0];
        if(!competitive(r)||!/[0-9]{4}/.test(root)||seen.has(root)||s.queue.some(m=>m.title?.split(' · ')[0]===root))continue;
        seen.add(root);
        const games=s.log.filter(x=>x.title.split(' · ')[0]===root).reverse();
        const bracket=games.map(x=>[x.title.slice(root.length+3)||'Trận đã đấu',[[x.a,x.b,x.x,x.y,x.p]]]);
        const title=s.titles.includes(root)?root:r.title;
        const status=s.titles.includes(root)?'Vô địch':r.title.includes('Chung kết')&&M.winner(r)&&M.winner(r)!==s.code?'Á quân':'Chưa đủ dữ liệu';
        s.eventHistory.push({day:r.day,title,status,rows:[],bracket,legacy:true});
        continue;
      }
      const g={day:r.day,opp,away:r.b===s.code,title:r.title,key,id:key?undefined:original.id,match:!!s.finals[key]};
      if(!competitive(g))continue;
      if(key&&!s.stages[key]){
        g.ko=true;
        if(key==='nationsFinal')g.rounds=g.title.includes('Chung kết')?1:2;
      }
      const cup=archivedCup(g);
      if(cup){
        g.archive=cup.first<'2023'||r.title.includes(' · ');
        g.round=Object.entries({16:'Vòng 1/8',8:'Tứ kết',4:'Bán kết',2:'Chung kết'}).find(([,v])=>r.title.includes(v))?.[0];
      }
      const id=key?key+'-'+(key==='league'||!s.stages[key]?year(g.day):s.stages[key].title):g.id+'-'+(cup?.first||year(g.day));
      if(seen.has(id))continue;
      seen.add(id);
      rememberEvent(s,g,r,true);
    }
    for(const title of s.titles)if(!s.eventHistory.some(e=>e.title===title&&e.status==='Vô địch'))
      s.eventHistory.push({day:'',title,status:'Vô địch',rows:[],bracket:[],legacy:true});
    s.eventHistory.sort((a,b)=>b.day.localeCompare(a.day));
  }
  function historyDraw(s,e){
    const tables=e.rows.map(([label,rows])=>({label,rows:rows.map(([c,n,w,d,gf,gd,pt])=>({c,n,w,d,gf,gd,pt}))}));
    const rounds=new Map(e.bracket.map(([label,list])=>[label,list.map(([a,b,x,y,p])=>({a,b,r:{x,y,p}}))]));
    return (e.champion?`<h4>Vô địch · ${flag(e.champion)} ${esc(name(e.champion))}</h4>`:'')+
      (e.simulated?'<p>Các trận còn thiếu đã được mô phỏng.</p>':e.legacy?'<p>Hồ sơ cũ · Chỉ hiện dữ liệu còn lưu.</p>':'')+
      (tables.length||rounds.size?drawBoard(s.code,{title:e.title,tables,rounds}):'<p>Chưa có dữ liệu bảng đấu hoặc sơ đồ đấu.</p>');
  }

  function competition(s,g,day){
    return drawBoard(s.code,competitionData(s,g,day));
  }
  function competitionData(s,g,day) {
    const c=s.code, st=s.stages[g.key], f=s.finals[g.key];
    const tables=[], rounds=new Map();
    const labels={32:'Vòng 32 đội',16:'Vòng 1/8',8:'Tứ kết',4:'Bán kết',3:'Tranh hạng ba',2:'Chung kết'};
    function pair(label,a,b,r){
      if(!rounds.has(label))rounds.set(label,[]);
      rounds.get(label).push({a,b,r});
    }
    const mine=m=>m.a===c||m.b===c;
    const score=m=>m.day>=day?null:mine(m)
      ? s.log.find(x=>x.day===m.day&&x.a===m.a&&x.b===m.b)||(m.day<s.start?m:null)
      : m.x!=null&&m.y!=null?m:null;
    function table(group,games,label){
      const results=games.filter(m=>group.includes(m.a)&&group.includes(m.b)).map(score).filter(Boolean);
      tables.push({label,rows:M.table(group,results,g.id===20?year(g.day):undefined)});
    }
    let title=st?.title||g.title;
    if(f && g.match){
      const model=M.run(f.t,'view');
      for(const b of model.blocks){
        if(!b.n) tables.push({label:b.label,rows:b.rows});
        else for(const m of b.list)pair(b.label,m.a,m.b,m.r);
      }
      for(let n=f.t.groups.length===2?4:f.t.groups.length<=4?8:f.t.groups.length<=8?16:32;n>=2;n/=2)
        if(!model.blocks.some(b=>b.n===n))rounds.set(labels[n],[]);
    }else if(st){
      tables.push({label:'Bảng của '+name(c),rows:standings(st,add(day,-1))});
    }else{
      const cup=archivedCup(g);
      if(cup){
        title=H.tournaments[g.id]+' '+year(cup.first);
        cup.groups.forEach((group,i)=>table(group,cup.groupGames,'Bảng '+String.fromCharCode(65+i)));
        const twoLegs=cup.ko.length===2*(cup.n-1);
        const remaining=cup.ko.filter(m=>m.day>=g.day).length;
        const current=g.round||([2,4,8,16].find(k=>remaining<=k)||cup.n);
        for(let n=cup.n;n>=2;n/=2){
          const label=labels[n];
          rounds.set(label,[]);
          const played=(s.knockouts||[]).filter(m=>m.id===g.id&&m.first===cup.first&&m.round===n);
          for(const m of played)pair(label,m.a,m.b,m);
          if(!g.archive){
            const start=(cup.n-n)*(twoLegs?2:1);
            const matches=cup.ko.slice(start,start+(twoLegs?n:n/2));
            if(n===2&&!twoLegs)matches[0]=cup.ko.at(-1);
            for(const m of matches)if(m.day<day||mine(m))pair(label,m.a,m.b,score(m));
            continue;
          }
          if(!played.length){
            for(const m of s.log.slice().reverse()){
              if(m.day>=cup.ko[0].day&&m.day<=cup.end&&m.title.startsWith(title+' · '+label))pair(label,m.a,m.b,m);
            }
          }
          if(day<=g.day&&current===n&&g.day>=cup.ko[0].day){
            pair(label,g.away?g.opp:c,g.away?c:g.opp);
            const rest=(g.alive||[]).filter(t=>t!==c&&t!==g.opp);
            for(let i=0;i+1<rest.length;i+=2)pair(label,rest[i],rest[i+1]);
          }
        }
      }else if(g.ko||g.key==='nlTie'){
        for(const m of s.log.filter(m=>m.stageKey===g.key&&g.key&&m.day>=add(g.day,-120)).reverse())
          pair(m.title,m.a,m.b,m);
        pair(g.title,g.away?g.opp:c,g.away?c:g.opp);
        if(g.rounds>1)rounds.set('Chung kết',[]);
      }else{
        // Separate successive qualifying groups by mutual fixtures around this match.
        const span=/qualification/i.test(H.tournaments[g.id]||'')?400:60;
        const lo=add(g.day,-span),hi=add(g.day,span);
        const games=records.filter(m=>m.id===g.id&&m.day>=lo&&m.day<=hi);
        const group=[c,g.opp];
        const own=games.filter(mine).sort((a,b)=>Math.abs(Date.parse(a.day)-Date.parse(g.day))-Math.abs(Date.parse(b.day)-Date.parse(g.day)));
        for(const m of own){
          const t=m.a===c?m.b:m.a;
          if(!group.includes(t)&&group.every(u=>games.some(x=>x.a===u&&x.b===t||x.a===t&&x.b===u)))group.push(t);
        }
        if(group.length>2)table(group,games,'Bảng của '+name(c));
        else for(const m of own.filter(m=>[m.a,m.b].includes(g.opp)).sort((a,b)=>a.day.localeCompare(b.day)))
          pair('Cặp đấu',m.a,m.b,score(m));
        if(!rounds.size&&!tables.length)pair('Cặp đấu',c,g.opp);
      }
    }
    tables.sort((a,b)=>Number(b.rows.some(t=>t.c===c))-Number(a.rows.some(t=>t.c===c)));
    return {title,tables,rounds};
  }
  function drawBoard(c,{title,tables,rounds}){
    const team=t=>t?flag(t)+esc(name(t)):'Chờ xác định';
    const board=b=>`<div class="coach-scroll"><table><thead><tr><th>#</th><th>Đội tuyển</th><th>Tr</th><th>T</th><th>H</th><th>B</th><th>BT–BB</th><th>HS</th><th>Đ</th></tr></thead><tbody>${b.rows.map((t,i)=>`<tr class="${t.c===c?'mine':''}"><td>${i+1}</td><td>${team(t.c)}</td><td>${t.n}</td><td>${t.w}</td><td>${t.d}</td><td>${t.n-t.w-t.d}</td><td>${t.gf}–${t.gf-t.gd}</td><td>${t.gd>0?'+':''}${t.gd}</td><td><b>${t.pt}</b></td></tr>`).join('')}</tbody></table></div>`;
    return `<h3>${esc(window.fixtureTitle(title))}</h3>${tables.map((b,i)=>i?`<details><summary>${esc(b.label)}</summary>${board(b)}</details>`:`<h4>BXH · ${esc(b.label)}</h4>${board(b)}`).join('')}
      ${rounds.size?`<h4>Sơ đồ đấu</h4><div class="coach-scroll coach-tree">${[...rounds].map(([label,list])=>`<div><strong>${esc(window.fixtureTitle(label))}</strong>${list.map(({a,b,r})=>`<article>${[a,b].map((t,i)=>`<div class="${t===c?'mine':''}">${team(t)}<b>${r?(i?r.y:r.x)+(r.p?' ('+r.p[i]+')':''):'–'}</b></div>`).join('')}</article>`).join('')||'<article>Chờ xác định</article>'}</div>`).join('')}</div>`:''}`;
  }
  function mount(box,openLive) {
    if(!window.CareerSquads){
      box.innerHTML = window.fhLoadingHtml
        ? window.fhLoadingHtml('Đang nạp đội hình theo năm...')
        : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang nạp đội hình theo năm...</div></div>';
      loadingSquads??=(window.FHDatabase?.isHttp
        ? (()=>{
            let saved=null;
            try{saved=JSON.parse(localStorage.getItem(storage)||'null')}catch{}
            const codes=saved?[saved.code,...(saved.queue||[]).slice(0,12).map(m=>m.opp).filter(Boolean)]:['VIE','ESP','ARG','BRA','FRA','GER'];
            return window.FHDatabase.ensureCareerSquads(codes);
          })()
        : new Promise(resolve=>{
            const script=document.createElement('script');
            script.src=document.getElementById('careerData').content.querySelector('script').getAttribute('src');
            script.onload=()=>resolve(Boolean(window.CareerSquads));
            script.onerror=()=>resolve(false);
            document.head.append(script);
          }));
      loadingSquads.then(ok=>{
        if(!box.isConnected)return;
        if(ok)mount(box,openLive);
        else {
          loadingSquads=null;
          const retry=document.createElement('button');
          retry.textContent='Tải lại đội hình';
          retry.onclick=()=>mount(box,openLive);
          box.replaceChildren(retry);
        }
      });
      return;
    }
    let loading=false;
    let auto;
    function stop(){clearInterval(auto);auto=null;}
    function advance(){
      if(!box.isConnected||!box.getClientRects().length||document.hidden||document.querySelector('dialog[open]')){
        stop();
        if(box.isConnected)show();
        return;
      }
      if(!loading){play(s);show();}
    }
    let s = JSON.parse(localStorage.getItem(storage) || 'null');
    if(s)loadEvents(s);
    if(s)for(const r of s.log)if(!r.goals||r.careerXI&&Object.values(r.careerXI).flat().some(p=>unknown(p.name)))repair(r);
    function show() {
      if (!s) {
        box.innerHTML = `<section><h3>Sự nghiệp HLV đội tuyển</h3><p>Đi qua các kỳ vòng loại, FIFA Days và cúp quốc tế. Thành tích làm thay đổi điểm và hạt giống. Tiến trình được lưu riêng trên thiết bị.</p>
 <form class="cp-line"><label>Đội tuyển<select id="coach-country">${M.teams.map((t) => `<option value="${t.code}" ${t.code === 'VIE' ? 'selected' : ''}>#${t.rank} ${esc(name(t.code))}</option>`).join('')}</select></label>
 <label>Ngày nhận đội<input required type="date" id="coach-date" min="1872-01-01" max="2026-12-15" value="2023-01-01"></label><button class="gold">Nhận đội</button></form></section>`;
        box.querySelector('form').onsubmit = (e) => {
          e.preventDefault();
          s = create(box.querySelector('select').value, box.querySelector('input').value);
          window.FHDatabase?.ensureCareerSquads([s.code, ...(s.queue || []).slice(0, 12).map((m) => m.opp).filter(Boolean)]);
          show();
        };
        return;
      }
      loadEvents(s);
      const g = prepare(s),
        events = s.queue.filter(m=>m.opp).slice(0,6)
          .filter(m=>m.id!==0&&m.key!=='free'&&!/friendly|giao hữu/i.test(m.title))
          .filter((m,i,list)=>list.findIndex(x=>(x.key??x.id)===(m.key??m.id)&&x.title===m.title)===i),
        team = s.code;
      localStorage.setItem(storage, JSON.stringify(s));window.FHGuest?.save(storage);
      const pretty = (d) => d.split('-').reverse().join('/');
      const item = m=>`<div class="fixture-row"><time>${pretty(m.day)}</time>${flag(m.opp)}<div><strong>${esc(name(m.opp))}</strong><small>${esc(window.fixtureTitle(m.title))}</small></div><small>${m.exact?'Theo lịch':'Mô phỏng'}</small></div>`;
      const recent=(r,i)=>{
        const home=r.a===team;
        const diff=(home?1:-1)*(r.x-r.y||(r.p?r.p[0]-r.p[1]:0));
        const outcome=diff>0?'win':diff<0?'loss':'draw';
        const goals=(r.goals||[]).map(g=>`<span>${flag(g.team)} ${unknown(g.player)?esc(name(g.team)):esc(g.player)} <b>${g.minute}′</b></span>`).join('');
        return `<article class="career-score ${outcome}" data-history="${i}">
          <div class="career-meta"><b>${diff>0?'Thắng':diff<0?'Thua':'Hòa'}</b><time>${pretty(r.day)}</time><span>${esc(window.fixtureTitle(r.title))}</span><strong>${r.delta>0?'+':''}${r.delta} điểm</strong></div>
          <div class="career-pair"><div>${esc(name(r.a))}${flag(r.a)}</div><strong>${r.x} – ${r.y}${r.p?`<small>Luân lưu ${r.p.join('–')}</small>`:''}</strong><div>${flag(r.b)}${esc(name(r.b))}</div></div>
          ${goals?`<div class="career-goals">${goals}</div>`:r.scorers?.length?`<div class="career-goals">${r.scorers.filter(n=>!unknown(n)).map(n=>`<span>⚽ ${esc(n)}</span>`).join('')}</div>`:''}
          ${r.seed?`<button data-replay="${i}">Chi tiết trận đấu →</button>`:''}
        </article>`;
      };
      const side=c=>`<div>${flag(c)}<strong>${esc(name(c))}</strong></div>`;
      box.innerHTML=`<section class="coach-home">
        <div class="manager-title">${flag(team)}<div><h3>${esc(name(team))}</h3><small>HLV từ ${pretty(s.start)}</small></div>
        <div class="manager-numbers">${[['BXH thế giới','#'+(sorted(s,teams).indexOf(team)+1)],['Điểm',s.rating[team].toFixed(1)],['Trận',s.played],['Danh hiệu',s.titles.length]].map(([label,v])=>`<div><b>${v}</b><small>${label}</small></div>`).join('')}</div>
        <button id="retire">Từ chức</button></div>
        <div class="manager-grid"><div><div class="manager-next"><small>TRẬN TIẾP THEO · ${pretty(g.day)} · ${g.exact?'Theo lịch':'Mô phỏng'}</small><h3>${esc(window.fixtureTitle(g.title))}</h3>
        <div class="fixture-sides">${side(g.away?g.opp:team)}<b>VS</b>${side(g.away?team:g.opp)}</div>
        <div class="cp-line"><select aria-label="Chiến thuật" id="career-tactic">${M.tactics.map(([t, shape, n]) => `<option value="${t}" ${s.tactic === t ? 'selected' : ''}>${n} · ${shape}</option>`).join('')}</select><button class="gold" id="career-play">▶ Thi đấu</button><button id="career-auto" aria-pressed="${!!auto}">${auto?'Ⅱ Dừng tự đấu':'▷ Tự động đấu'}</button></div>
        </div>

 ${events.length?`<section class="coach-board"><div class="cp-line"><h3>Diễn biến giải đấu</h3><select aria-label="Chọn giải theo trận" id="coach-event">${events.map((m,i)=>`<option value="${i}">${pretty(m.day)} · ${esc(window.fixtureTitle(m.title))} · ${esc(name(m.opp))}</option>`).join('')}</select></div><div id="coach-draw">${competition(s,events[0],g.day)}</div></section>`:''}
 ${s.playoff && g.key === 'inter' ? '<p>6 đội play-off · ' + s.playoff.map((c) => esc(name(c))).join(' · ') + '</p>' : ''}
 <details><summary>Đội hình hai đội</summary><div class="cp-grid">${[team, g.opp].map((c) => `<div><h4>${esc(name(c))}</h4>${lineup(c, year(g.day), c === team ? s.tactic : 0)}</div>`).join('')}</div></details>
 </div><aside class="manager-calendar"><h3>Lịch thi đấu</h3>${s.queue.filter(t=>t.opp).slice(0,6).map(item).join('')}</aside></div>
 <section class="coach-board coach-archive">
 <h3>Giải đã đấu · ${s.eventHistory.length}</h3>
 ${s.eventHistory.length?`<div class="coach-editions">${s.eventHistory.map((e,i)=>`<details data-edition="${i}"><summary><span>${e.day?pretty(e.day):'Hồ sơ cũ'}</span><b>${esc(window.fixtureTitle(e.title))}</b>${e.champion?`<span>Vô địch · ${flag(e.champion)} ${esc(name(e.champion))}</span>`:''}<strong class="${e.status==='Vô địch'?'champion':e.status.includes('loại')?'out':''}">${esc(e.status)}</strong></summary><div></div></details>`).join('')}</div>`:'<p>BXH và sơ đồ đấu sẽ được lưu khi đội kết thúc giải hoặc vòng loại.</p>'}
 </section>
 <div class="career-history"><h3>Kết quả thi đấu · ${s.played} trận</h3>
 ${s.titles.length||s.notes.length?`<details><summary>Danh hiệu & hành trình</summary>${s.titles.map(t=>'<p>🏆 '+esc(t)+'</p>').join('')}${s.notes.map(t=>'<p>'+esc(window.fixtureTitle(t))+'</p>').join('')}</details>`:''}
 <div class="career-cards">${s.log.slice(0,6).map(recent).join('')||'<p>Chưa có trận đã đấu.</p>'}</div>
 ${s.log.length>6?`<details><summary>Xem thêm ${s.log.length-6} trận</summary><div class="career-cards">${s.log.slice(6).map((r,i)=>recent(r,i+6)).join('')}</div></details>`:''}</div></section>`;
      for(const panel of box.querySelectorAll('[data-edition]')){
        panel.ontoggle=()=>{
          if(!panel.open)return;
          stop();
          const autoButton=box.querySelector('#career-auto');
          autoButton.textContent='▷ Tự động đấu';
          autoButton.setAttribute('aria-pressed','false');
          const content=panel.querySelector('div');
          if(!content.childElementCount)content.innerHTML=historyDraw(s,s.eventHistory[+panel.dataset.edition]);
        };
      }
      const selectEvent=box.querySelector('#coach-event');
      if(selectEvent)selectEvent.onchange=()=>box.querySelector('#coach-draw').innerHTML=competition(s,events[+selectEvent.value],g.day);
      box.querySelector('#career-tactic').onchange = (e) => {
        s.tactic = Number(e.target.value);
        show();
        box.querySelector('details').open = true;
      };
      const playButton=box.querySelector('#career-play');
      const pending=[team,g.opp].map(c=>loadRoster(c,year(g.day))).filter(Boolean);
      loading=!!pending.length;
      if(loading){
        playButton.disabled=true;
        playButton.textContent='Đang tải đội hình…';
        Promise.all(pending).then(()=>{
          if(!playButton.isConnected)return;
          loading=false;
          playButton.disabled=false;
          playButton.textContent='▶ Thi đấu';
          box.querySelectorAll('details .cp-grid > div').forEach((el,i)=>{
            const c=i?g.opp:team;
            if(c)el.innerHTML=`<h4>${esc(name(c))}</h4>${lineup(c,year(g.day),i?0:s.tactic)}`;
          });
        });
      }
      box.querySelector('#career-auto').onclick=()=>{
        if(auto)stop();else auto=setInterval(advance,3000);
        show();
      };
      box.querySelector('.career-history').onclick=async e=>{
        const b=e.target.closest('[data-replay]');
        if(!b)return;
        stop();
        const r=s.log[+b.dataset.replay];
        b.disabled=true;
        await Promise.all([r.a,r.b].map(c=>loadRoster(c,year(r.day))));
        if(!b.isConnected)return;
        repair(r);show();
        openLive(r,matchContext(r,r.day),true);
      };
      box.querySelector('#career-play').onclick = () => {
        stop();
        play(s);
        show();
        const r=s.log[0];openLive(r,matchContext(r,r.day),false);
      };
      box.querySelector('#retire').onclick = () => {
        if (confirm('Từ chức và xóa tiến trình sự nghiệp trên thiết bị này?')) {
          stop();localStorage.removeItem(storage);window.FHGuest?.save(storage);
          s = null;
          show();
        }
      };
    }
    show();
    if(s)refreshHistory(s);
    async function refreshHistory(state){
      const seen=new Set();
      for(const r of [...state.log]){
        if(!box.isConnected||s!==state)return;
        if(!r.seed||!r.careerXI)continue;
        const missing=[r.a,r.b].filter(c=>r.careerXI[c]?.some(p=>unknown(p.name)));
        if(!missing.length)continue;
        for(const c of missing){
          const key=c+year(r.day);
          if(!seen.has(key)){
            seen.add(key);
            await loadRoster(c,year(r.day));
          }
        }
        if(!box.isConnected||s!==state)return;
        repair(r);
        const idx=state.log.indexOf(r);
        const card=box.querySelector('[data-history="'+idx+'"]');
        if(card&&!card.querySelector('button:disabled')){
          const goals=r.goals.filter(g=>!unknown(g.player));
          if(goals.length){
            const area=card.querySelector('.career-goals');
            if(area)area.innerHTML=r.goals.map(g=>`<span>${flag(g.team)} ${esc(unknown(g.player)?name(g.team):g.player)} <b>${g.minute}′</b></span>`).join('');
          }
        }
      }
    }
  }
  window.CoachCareer = { create, play, mount, prepare, standings };
})();
