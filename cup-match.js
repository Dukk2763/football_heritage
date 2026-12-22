(() => {
  const M = window.CupModel;
  const cache = {};
  const tactics = [
    [0, '4-3-3', 'Cân bằng', 'Dàn đều ba tuyến, triển khai bóng qua hai cánh.'],
    [-0.55, '4-3-3', 'Phòng thủ', 'Hai tiền vệ trụ bọc lót, một tiền vệ trung tâm nối bóng lên ba tiền đạo.', '4-2-1-3'],
    [0.55, '4-3-3', 'Tấn công', 'Một tiền vệ trụ, hai tiền vệ dâng cao hỗ trợ hai cánh.', '4-1-2-3'],
    [-0.35, '4-5-1', 'Giữ cự ly', 'Năm tiền vệ thu hẹp khoảng trống trước hàng thủ.'],
    [0.3, '4-3-1-2', 'Kim cương', 'Hộ công chơi sau hai tiền đạo, tập trung phối hợp trung lộ.'],
    [0.4, '3-4-2-1', 'Hai hộ công', 'Hai hộ công bó vào trong, nhường biên cho hàng tiền vệ.'],
    [-0.1, '3-2-4-1', 'Giữ bóng', 'Hai tiền vệ trụ hỗ trợ ba trung vệ và hàng công bốn người.'],
    [-1, '5-4-1', 'Phòng ngự sâu', 'Ưu tiên giữ sạch lưới, giảm số cơ hội của cả hai đội.'],
    [-0.7, '5-3-2', 'Phản công', 'Giữ năm hậu vệ, chờ cơ hội cho hai tiền đạo.'],
    [-0.45, '4-2-3-1', 'Kiểm soát bóng', 'Hai tiền vệ trụ giữ nhịp, ba cầu thủ hỗ trợ trung phong.'],
    [-0.2, '4-1-4-1', 'Khóa trung lộ', 'Một tiền vệ trụ che chắn trước hàng thủ bốn người.'],
    [0.2, '4-4-2', 'Đánh biên', 'Đẩy bóng ra hai cánh, tạt vào cho cặp tiền đạo.'],
    [0.45, '3-5-2', 'Áp đảo tuyến giữa', 'Dâng cao hai biên, tăng nhịp độ và quân số ở giữa sân.'],
    [0.7, '4-2-4', 'Tổng tấn công', 'Bốn mũi tấn công, chấp nhận khoảng trống ở giữa sân.'],
    [1, '3-4-3', 'Pressing tầm cao', 'Gây sức ép từ tuyến đầu, tăng cơ hội lẫn rủi ro.'],
  ];
  const tacticFor = (value) => tactics.find((t) => t[0] === value) || tactics[0];
  function formationRows(value) {
    const t = tacticFor(value);
    return (t[4] || t[1]).split('-').map(Number);
  }
  function roles(value) {
    const rows = formationRows(value);
    return [
      'GK',
      ...rows.flatMap((n, i) => Array(n).fill(i === 0 ? 'DF' : i === rows.length - 1 ? 'FW' : 'MF')),
    ];
  }
  function squad(c, legacy = false) {
    if(window.ClubCup?.by[c])return window.ClubRoster.squad(c);
    if (!legacy && window.CUP_NATIONAL?.[c]) {
      return window.CUP_NATIONAL[c].players.map(([name, role, pos, recent], id) => ({
        c,
        name,
        role,
        pos,
        recent,
        id,
      }));
    }
    if (window.CUP_SQUADS?.[c]) return window.CUP_SQUADS[c].map(([name, , pos]) => ({ c, name, pos }));
    return roster(2026, c).concat(
      ['GK', 'DF', 'DF', 'MF', 'MF', 'FW', 'FW', 'GK'].map((pos, i) => ({
        pos,
        c,
        name: c + ' · ' + pos + ' ' + (15 + i),
      })),
    );
  }
  function chooseXI(c, value, preferred = []) {
    const pool = squad(c),
      left = new Set([...preferred, ...pool.keys()].filter((j) => pool[j]));
    const shape = formationRows(value);
    const lines = [
      ['GK'],
      ...shape.map((n, i) => {
        if (!i)
          return n === 3
            ? ['CB', 'CB', 'CB']
            : n === 4
              ? ['LB', 'CB', 'CB', 'RB']
              : ['LWB', 'CB', 'CB', 'CB', 'RWB'];
        if (i === shape.length - 1)
          return [[], ['CF'], ['CF', 'ST'], ['LW', 'CF', 'RW'], ['LW', 'CF', 'ST', 'RW']][n];
        if (shape.length === 4 && i === 1) return Array(n).fill(n > 2 ? 'CM' : 'DM');
        if (shape.length === 4 && i === 2 && n <= 2) return Array(n).fill(value === -0.55 ? 'CM' : 'AM');
        return [
          [],
          ['DM'],
          ['CM', 'CM'],
          ['CM', 'AM', 'CM'],
          ['LM', 'CM', 'CM', 'RM'],
          ['LM', 'CM', 'DM', 'CM', 'RM'],
        ][n];
      }),
    ].flat();
    const similar = { LWB: 'LB', RWB: 'RB', LB: 'LWB', RB: 'RWB', CF: 'ST', ST: 'CF' };
    return roles(value).map((pos, slot) => {
      const fit = (j) =>
        (preferred.includes(j) ? 20 : 0) +
        (pool[j].role === lines[slot] ? 6 : pool[j].role === similar[lines[slot]] ? 5 : 0) +
        (pool[j].recent ? 3 : 0);
      const j =
        [...left].filter((j) => pool[j].pos === pos).sort((a, b) => fit(b) - fit(a))[0] ??
        [...left].find((j) => pool[j].pos !== 'GK');
      left.delete(j);
      return j;
    });
  }
  function automatic(c, tactic) {
    const pool = squad(c),
      xi = chooseXI(c, tactic);
    const bench = pool.filter((p) => !xi.includes(p.id) && p.pos !== 'GK');
    for (const pos of ['FW', 'MF', 'DF']) {
      if (!bench.length) break;
      const [sub] = bench.splice(
        Math.max(
          0,
          bench.findIndex((p) => p.pos === pos),
        ),
        1,
      );
      xi.push(sub.id);
    }
    return xi.map((j) => pool[j]);
  }
  function validPlan(plan) {
    if (
      !plan ||
      typeof plan.c !== 'string' ||
      (!M.by[plan.c] && !window.ClubCup?.by[plan.c]) ||
      !Array.isArray(plan.xi) ||
      plan.xi.length !== 11 ||
      !Array.isArray(plan.subs) ||
      plan.subs.length > 5
    )
      return false;
    const pool = squad(plan.c, !plan.national),
      used = new Set();
    function accept(j, k) {
      if (!Number.isInteger(j) || !pool[j] || used.has(j) || (pool[j].pos === 'GK') !== (k === 0))
        return false;
      used.add(j);
      return true;
    }
    return (
      plan.xi.every(accept) &&
      plan.subs.every(
        (row) =>
          Array.isArray(row) &&
          row.length === 3 &&
          row.every(Number.isInteger) &&
          row[0] >= 1 &&
          row[0] <= 120 &&
          row[1] >= 0 &&
          row[1] < 11 &&
          accept(row[2], row[1]),
      )
    );
  }
  function roster(year, c) {
    const key = year + '-' + c;
    if (cache[key]) return cache[key];
    const positions = ['GK', 'DF', 'DF', 'DF', 'DF', 'MF', 'MF', 'MF', 'FW', 'FW', 'FW', 'FW', 'MF', 'DF'];
    const names = [],
      scorers = new Set();
    if (year === 2026 && window.CUP_SQUADS?.[c]) {
      const pool = window.CUP_SQUADS[c].slice();
      return (cache[key] = positions.map((pos, j) => {
        let i = pool.findIndex((p) => p[2] === pos);
        if (i < 0) i = pool.findIndex((p) => p[2] !== 'GK');
        return { pos, c, name: i < 0 ? c + ' · ' + pos + ' ' + (j + 1) : pool.splice(i, 1)[0][0] };
      }));
    }
    for (const m of Object.values(window.WC_MATCHES_DETAILS[year].matches)) {
      const i = M.code(m.hc, m.hn) === c ? 0 : M.code(m.ac, m.an) === c ? 1 : -1;
      if (i < 0) continue;
      const squad = window.WC_HISTORIC_SQUADS?.[m.id]?.[i];
      if (squad && names.filter(Boolean).length < 11)
        for (const [name, , pos, start] of squad) {
          if (!start || names.includes(name)) continue;
          const p =
            pos === 'GK' ? 'GK' : /DF|CB|LB|RB/.test(pos) ? 'DF' : /MF|DM|CM|AM/.test(pos) ? 'MF' : 'FW';
          const j = positions.findIndex((v, j) => v === p && !names[j]);
          if (j >= 0) names[j] = name;
        }
      for (const g of (i ? m.ga : m.gh) || []) {
        const name = g.replace(/\s*\d+.*$/, '').trim();
        if (name && !/OG|phản lưới/i.test(g)) scorers.add(name);
      }
    }
    for (const name of scorers)
      if (!names.includes(name)) {
        const j = [9, 8, 10, 7, 6, 5, 11, 12, 4, 3, 2, 1, 13].find((j) => !names[j]);
        if (j !== undefined) names[j] = name;
      }
    return (cache[key] = positions.map((pos, i) => ({
      pos,
      c,
      name: names[i] || c + ' · ' + pos + ' ' + (i + 1),
    })));
  }
  function detail(s, r) {
    let seed = r.seed || 1;
    const random = (n) => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor((seed / 4294967296) * n);
    };
    const events = [],
      duration = r.ft != null ? 120 : 90;
    const pos = M.clamp(50 + random(17) - 8 + 3 * (r.ta - r.tb || 0) + 2 * (r.x - r.y), 25, 75);
    const sides = [r.a, r.b].map((c, i) => {
      const goals = i ? r.y : r.x,
        against = i ? r.x : r.y;
      const plan = r.plan?.c === c && validPlan(r.plan) ? r.plan : null;
      const pool = plan ? squad(c, !plan.national) : null;
      const positions = roles(i ? r.tb : r.ta);
      const lineup = s.careerXI?.[c] || (plan
        ? plan.xi.map((j) => pool[j])
        : !s.year && (window.CUP_NATIONAL?.[c] || window.ClubCup?.by[c])
          ? automatic(c, i ? r.tb : r.ta)
          : roster(s.year || 2026, c));
      const players = lineup.map((v, j) => ({
        ...v,
        pos: positions[j] || v.pos,
        j,
        g: 0,
        a: 0,
        clean: j === 0 && !against ? 1 : 0,
        rating: 6 + random(12) / 10,
      }));
      const add = (min, icon, p, extra) => events.push({ min, icon, i, p, extra });
      const onField = players.slice(0, 11);
      if (plan)
        for (const [min, slot, id] of plan.subs) {
          const old = onField[slot];
          const p = {
            ...pool[id],
            pos: positions[slot],
            j: players.length,
            g: 0,
            a: 0,
            clean: 0,
            on: min,
            rating: 6 + ((r.seed + id) % 12) / 10,
          };
          old.off = min;
          old.next = p;
          onField[slot] = p;
          players.push(p);
          add(min, '🔄', p, old);
        }
      if (!plan)
        [8, 6, 3].forEach((j, k) => {
          if (!players[11 + k]) return;
          const min = 56 + k * 9 + random(8);
          players[j].off = min;
          players[11 + k].on = min;
          players[j].next = players[11 + k];
          add(min, '🔄', players[11 + k], players[j]);
        });
      const at = (j, min) => {
        let p = players[j];
        while (p.next && p.off <= min) p = p.next;
        return p;
      };
      const involved = new Set();
      const attack = plan
        ? positions.flatMap((pos, j) =>
            Array(pos === 'GK' ? 0 : pos === 'FW' ? 6 : pos === 'MF' ? 3 : 1).fill(j),
          )
        : [9, 9, 8, 10, 7, 6, 5, 2];
      if (!r.goalMinutes) for (let g = 0; g < goals; g++) {
        const min = g >= r.ft && r.ft != null ? 91 + random(30) : 1 + random(90);
        const slot = attack[random(attack.length)],
          helper = 1 + random(10);
        const p = at(slot, min);
        let a = at(helper, min);
        if (p === a || random(5) === 0) a = null;
        involved.add(slot);
        if (a) involved.add(helper);
        p.g++;
        if (a) a.a++;
        add(min, '⚽', p, a);
      }
      const cards = random(4);
      for (let j = 0; j < cards; j++) {
        const min = 1 + random(90),
          p = at(j + 1, min);
        const red = random(22) === 0 && !p.off && !involved.has(j + 1);
        p.card = red ? '🟥' : '🟨';
        p.cardAt = min;
        if (red) p.off = min;
        add(min, p.card, p);
        const second = Math.max(55, min + 12) + ((r.seed + j) % 14);
        if (
          !red &&
          second < duration &&
          (r.seed + j) % 5 === 0 &&
          !involved.has(j + 1) &&
          !(p.off <= second)
        ) {
          p.off = second;
          p.second = second;
          add(second, '🟨🟥', p);
        }
      }
      // Derive knocks independently of scoring so a substitution preserves earlier events.
      const injuryAt = 20 + ((r.seed + 17 * i) % 62);
      if ((r.seed + 3 * i) % 4 === 0) {
        const injured = at(1 + ((Math.floor(r.seed / 13) + i) % 10), injuryAt);
        if (!(injured.off <= injuryAt)) {
          injured.hurt = injuryAt;
          add(injuryAt, '🩹', injured);
        }
      }
      // A separate stream keeps cards, substitutions and earlier scorers stable.
      for (const min of r.goalMinutes?.[i] || []) {
        const active = attack.map(j => at(j, min)).filter(p => !(p.off <= min));
        const hash = Math.imul(r.seed ^ (min * 7919 + i), 2654435761) >>> 0;
        const scorer = active[hash % active.length] || at(0, min);
        const helper = at(1 + ((hash >>> 8) % 10), min);
        const assist = helper !== scorer && !(helper.off <= min) && hash % 5 ? helper : null;
        scorer.g++;
        if (assist) assist.a++;
        add(min, '⚽', scorer, assist);
      }
      for (const p of players)
        p.rating = M.clamp(
          p.rating +
            p.g * 1.05 +
            p.a * 0.65 +
            p.clean * 0.9 +
            (goals > against ? 0.35 : 0) -
            (p.card === '🟥' ? 2 : p.card ? 0.3 : 0),
          3,
          10,
        );
      const target = goals + random(6);
      return {
        players,
        pos: i ? 100 - pos : pos,
        target,
        shots: target + random(9) + 2,
        corners: random(10),
        fouls: cards + random(10) + 4,
      };
    });
    (r.kicks || []).forEach((hit, j) =>
      events.push({
        min: 121 + j,
        i: j % 2,
        icon: hit ? '✅' : '❌',
        p: penaltyTaker(sides[j % 2].players, Math.floor(j / 2)),
        pen: true,
      }),
    );
    events.sort((a, b) => a.min - b.min);
    return { events, sides, duration, end: duration + (r.kicks?.length || 0) };
  }
  function summary(s, d) {
    const all = d.matches.filter((m) => m.r),
      sim = all.filter((m) => !m.r.real),
      pool = new Map();
    let total = 0,
      top,
      shock,
      gap = 0;
    for (const m of all) {
      const r = m.r,
        g = r.x + r.y,
        w = M.winner(r);
      total += g;
      if (!top || g > top.r.x + top.r.y) top = m;
      const opponent=w===r.a?r.b:r.a;
      const diff = !w ? 0 : s.club
        ? window.ClubCup.by[opponent].rating-window.ClubCup.by[w].rating
        : (M.by[w]?.rank || 0) - (M.by[opponent]?.rank || 0);
      if (diff > gap) {
        shock = m;
        gap = diff;
      }
    }
    for (const m of sim)
      for (const side of detail(s, m.r).sides)
        for (const p of side.players) {
          const k = p.c + '|' + (s.club ? p.id ?? p.name : p.name);
          if (!pool.has(k)) pool.set(k, { ...p, g: 0, a: 0, clean: 0, rating: 0, n: 0 });
          const t = pool.get(k);
          t.n++;
          for (const key of ['g', 'a', 'clean', 'rating']) t[key] += p[key];
        }
    const list = [...pool.values()];
    for (const t of list) {
      t.rating /= t.n;
      t.value = t.rating + Math.min(t.n, 7) * 0.15;
    }
    const best = (k, pos) =>
      list.filter((p) => !pos || p.pos === pos).sort((a, b) => b[k] - a[k] || b.value - a.value)[0];
    const xi = ['GK', 'DF', 'MF', 'FW'].flatMap((pos, i) =>
      list
        .filter((p) => p.pos === pos)
        .sort((a, b) => b.value - a.value)
        .slice(0, [1, 4, 3, 3][i]),
    );
    return {
      total,
      avg: (total / (all.length || 1)).toFixed(2),
      top,
      shock,
      sim: sim.length,
      xi,
      awards: [
        ['👟 Vua phá lưới', best('g'), 'g', 'bàn'],
        ['🧤 Găng tay vàng', best('clean', 'GK'), 'clean', 'trận sạch lưới'],
        ['⭐ Cầu thủ xuất sắc nhất giải', best('value'), 'rating', 'điểm TB'],
        ['🎯 Vua kiến tạo', best('a'), 'a', 'kiến tạo'],
      ],
    };
  }
  function penaltyTaker(players, n) {
    const active = players.filter((p) => !p.off);
    return active[active.length - 1 - (n % active.length)];
  }
  function stamina(p, t, seed) {
    const minutes = Math.max(0, Math.min(t, p.off ?? t) - (p.on || 0));
    return Math.max(
      0,
      Math.round(
        100 -
          minutes * (p.pos === 'GK' ? 0.36 : 0.78 + ((seed + 17 * p.j) % 30) / 100) -
          (p.hurt <= t ? 38 : 0),
      ),
    );
  }
  function recommend(r, side, t) {
    const plan = r.plan;
    if (!plan || plan.subs.length >= 5) return;
    const used = new Set([...plan.xi, ...plan.subs.map((x) => x[2])]);
    const bench = squad(plan.c).filter((p) => !used.has(p.id));
    const choices = [];
    side.players.slice(0, 11).forEach((starter, slot) => {
      let p = starter;
      while (p.next && p.off <= t) p = p.next;
      if (p.off <= t) return;
      const energy = stamina(p, t, r.seed);
      const risk = p.card === '🟨' && p.cardAt <= t && t >= 45;
      const reason =
        p.hurt <= t ? 'Chấn thương' : risk ? 'Nguy cơ thẻ vàng thứ hai' : energy <= 32 ? 'Thể lực thấp' : '';
      const sub =
        bench.find((q) => q.role === p.role) ||
        bench.find((q) => q.pos === p.pos) ||
        bench.find((q) => (q.pos === 'GK') === (slot === 0));
      if (reason && sub)
        choices.push({ slot, id: sub.id, reason, priority: (p.hurt <= t ? 300 : risk ? 150 : 100) - energy });
    });
    return choices.sort((a, b) => b.priority - a.priority)[0];
  }
  Object.assign(M, { stamina, recommend });
  Object.assign(M, { roster, detail, summary, tactics, tacticFor, formationRows, roles, squad, chooseXI, validPlan, automatic });
})();
