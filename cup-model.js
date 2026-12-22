// Tournament model. A result belongs to a slot AND its participants.
(() => {
  'use strict';
  const teams = window.FIFA_INITIAL_DATA.men.teams.map((t) => ({
    ...t,
    name: window.FIFA_VI_OVERRIDE?.[t.code] || t.nameEn,
  }));
  const by = Object.fromEntries(teams.map((t) => [t.code, t]));
  const pair = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
  const rand = (n) => Math.floor(Math.random() * n);
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const presets = {
    wc: ['World Cup', 48],
    euro: ['EURO', 24, 'UEFA'],
    asian: ['Asian Cup', 24, 'AFC'],
    copa: ['Copa América', 16, 'CONMEBOL'],
    concacaf: ['CONCACAF Gold Cup', 16, 'CONCACAF'],
    ofc: ['OFC Nations Cup', 8, 'OFC'],
    afcon: ['Africa Cup of Nations', 24, 'CAF'],
    custom: ['Cúp của tôi', 16],
  };
  function guestRule(key, count) {
    if (count !== 16) return null;
    if (key === 'copa') return {year:2024, slots:6, from:'CONCACAF'};
    if (key === 'concacaf') return {year:2025, slots:1, from:''};
    return null;
  }
  function eligibleTeams(key, count = presets[key]?.[1]) {
    const conf = presets[key]?.[2], rule = guestRule(key,count);
    return teams.filter(t => !conf || t.confed === conf || (rule && (!rule.from || t.confed === rule.from)));
  }
  // Earlier entries take priority, including the host and the managed team.
  function fillSlots(key, count, candidates) {
    const region = presets[key]?.[2], rule = guestRule(key,count);
    let guests = rule?.slots || 0, local = count - guests;
    const out = [];
    for (const c of new Set(candidates)) {
      if (!by[c]) continue;
      if (!region || by[c].confed === region) {
        if (!local) continue;
        local--;
      } else {
        if (!guests || (rule.from && by[c].confed !== rule.from)) continue;
        guests--;
      }
      out.push(c);
      if (out.length === count) break;
    }
    return out;
  }
  function field(key, n) {
    return fillSlots(key,n,teams.map(t=>t.code));
  }
  const seeds26 = [
    'MEX CAN USA ESP ARG FRA ENG BRA POR NED BEL GER',
    'CRO MAR COL URU SUI JPN SEN IRN KOR ECU AUT AUS',
    'NOR PAN EGY ALG SCO PAR TUN CIV UZB QAT KSA RSA',
    'JOR CPV GHA CUW HAI NZL CZE BIH TUR SWE COD IRQ',
  ].map((p) => p.split(' '));
  function pots(config) {
    const { codes, host, key, ratings } = config;
    const n = codes.length / 4;
    if (
      key === 'wc' &&
      !ratings &&
      n === 12 &&
      ['MEX', 'CAN', 'USA', '', undefined].includes(host) &&
      seeds26.flat().every((c) => codes.includes(c))
    )
      return seeds26;
    const rank = (c) => ratings?.[c] ?? by[c]?.points ?? 0;
    const order = [...codes].sort((a, b) => Number(b === host) - Number(a === host) || rank(b) - rank(a));
    return Array.from({ length: 4 }, (_, i) => order.slice(i * n, (i + 1) * n));
  }
  function wcLimit(codes,n){
    const counts={};
    for(const c of codes){
      const zone=by[c].confed, cap=n*(zone==='UEFA'?2:1);
      counts[zone]=(counts[zone]||0)+1;
      if(counts[zone]>cap)return `${zone} chỉ được có tối đa ${cap} đội cho ${n} bảng. Hãy đổi bớt đội.`;
    }
    return '';
  }
  // Form one group per round, covering every confederation at remaining capacity.
  function wcGroups(pools,host){
    const n=pools[0].length;
    const european=shuffle(pools.flat().filter(c=>by[c].confed==='UEFA'));
    const second=new Set(european.slice(n));
    const zone=c=>second.has(c)?'UEFA2':by[c].confed;
    const left=pools.map(p=>shuffle([...p])), groups=[];
    for(let round=n;round>0;round--){
      const counts={};
      for(const c of left.flat())counts[zone(c)]=(counts[zone(c)]||0)+1;
      const required=Object.keys(counts).filter(k=>counts[k]===round);
      const choices=left.map(p=>[...new Map(p.map(c=>[zone(c),c])).values()]);
      const g=[],used=new Set();
      function choose(i){
        if(i===4)return required.every(k=>used.has(k));
        for(const c of choices[i]){
          const k=zone(c);
          if(used.has(k))continue;
          used.add(k);g[i]=c;
          if(choose(i+1))return true;
          used.delete(k);
        }
        return false;
      }
      if(!choose(0))throw Error('Không tìm được bảng hợp lệ.');
      g.forEach((c,i)=>left[i].splice(left[i].indexOf(c),1));
      groups.push(g);
    }
    const h=groups.findIndex(g=>g.includes(host));
    if(h>0)[groups[h],groups[0]]=[groups[0],groups[h]];
    return groups;
  }
  function draw(config) {
    const { codes, host, key } = config,
      pools = pots(config),
      official = pools === seeds26,
      n = codes.length / 4;
    if(key==='wc'&&!config.ratings){
      const warning=wcLimit(codes,n);
      if(warning)throw new RangeError(warning);
      if(!official)return {...config,groups:wcGroups(pools,host),pots:pools,relaxed:false,results:{},tactics:{}};
    }
    const conf = (c) => by[c]?.confed;
    const many = new Set(codes.map(conf)).size > 1;
    const strict = many && key !== 'copa';
    const euro = codes.filter((c) => conf(c) === 'UEFA').length;
    const fixed = official ? { MEX: 0, CAN: 1, USA: 3 } : host ? { [host]: 0 } : {};
    const paths = 'EIFHDG';
    const side = (i) => paths.includes(String.fromCharCode(65 + i));
    const risks = official ? { IRQ: ['CONMEBOL', 'CONCACAF'], COD: ['OFC', 'CONCACAF'] } : {};
    let best,
      loss = Infinity;
    for (let attempt = 0; attempt < (strict ? 160 : 1); attempt++) {
      const groups = Array.from({ length: n }, () => []);
      for (const pot of pools) {
        const available = shuffle(groups.map((_, i) => i));
        const list = shuffle([...pot]).sort(
          (a, b) => Number(b in fixed) - Number(a in fixed) || Number(!!risks[b]) - Number(!!risks[a]),
        );
        while (list.length) {
          const options = list.map((c) => {
            let slots = available.filter((i) => {
              if (c in fixed) return fixed[c] === i;
              if (official) {
                const partner = { ARG: 'ESP', ESP: 'ARG', FRA: 'ENG', ENG: 'FRA' }[c];
                const other = partner ? groups.findIndex((g) => g.includes(partner)) : -1;
                if (other >= 0 && side(other) === side(i)) return false;
              }
              if (!strict) return true;
              const g = groups[i].map(conf);
              if (risks[c]?.some((x) => g.includes(x))) return false;
              if (g.length === 3 && euro >= n && !g.includes('UEFA') && conf(c) !== 'UEFA') return false;
              return g.filter((x) => x === conf(c)).length < (conf(c) === 'UEFA' ? 2 : 1);
            });
            return { c, slots };
          });
          const { c, slots } =
            options.find((o) => o.c in fixed) || options.sort((a, b) => a.slots.length - b.slots.length)[0];
          const i = slots[0] ?? available[0];
          groups[i].push(c);
          available.splice(available.indexOf(i), 1);
          list.splice(list.indexOf(c), 1);
        }
      }
      let score = 0;
      if (strict)
        for (const group of groups) {
          const cs = group.map(conf);
          if (euro >= n && !cs.includes('UEFA')) score++;
          for (const c of new Set(cs))
            score += Math.max(0, cs.filter((x) => x === c).length - (c === 'UEFA' ? 2 : 1));
          for (const c of group) if (risks[c]?.some((x) => cs.includes(x))) score++;
        }
      if (official)
        for (const [a, b] of [
          ['ESP', 'ARG'],
          ['FRA', 'ENG'],
        ])
          if (side(groups.findIndex((g) => g.includes(a))) === side(groups.findIndex((g) => g.includes(b))))
            score++;
      if (score < loss) {
        best = groups;
        loss = score;
      }
      if (!loss) break;
    }
    if(official&&loss)return {...config,groups:wcGroups(pools,host),pots:pools,relaxed:false,results:{},tactics:{}};
    return { ...config, groups: best, pots: pools, relaxed: !!loss, results: {}, tactics: {} };
  }
  const form = {},
    meet = {},
    recent = {};
  for (const [key, games] of Object.entries(window.NATION_H2H.pairs)) {
    const [a, b] = key.split('|');
    games.slice(0, 5).forEach(([date, h, x, y], i) => {
      const r = Math.sign(x - y) * (h === a ? 1 : -1);
      meet[key] = (meet[key] || 0) + r * 10;
      (recent[a] ??= []).push([date, r]);
      (recent[b] ??= []).push([date, -r]);
    });
  }
  for (const [c, r] of Object.entries(recent))
    form[c] = r
      .sort((a, b) => b[0].localeCompare(a[0]))
      .slice(0, 5)
      .reduce((s, v) => s + v[1] * 14, 0);
  const strength = (c) => (by[c]?.points || 1450) + (form[c] || 0);
  function stars(c) {
    const rank = by[c]?.rank || teams.length;
    const base = 5 - 4 * (rank - 1) / (teams.length - 1);
    return clamp(Math.round((base + (form[c] || 0) / 140) * 2) / 2, 1, 5);
  }
  function balancedField(config, count) {
    const {codes, host, coach, key} = config;
    const reroll = codes.length === count;
    const fixed = reroll ? [...new Set([host, coach].filter(Boolean))] : [...codes];
    if (key === 'copa' && guestRule(key,count)) {
      for (const t of teams) if (t.confed === 'CONMEBOL' && !fixed.includes(t.code)) fixed.push(t.code);
      if (fixed.length === count && !reroll) return fixed;
    }
    const average = list => list.reduce((sum,c) => sum + stars(c),0) / list.length;
    const target = codes.length ? average(codes) : fixed.length ? average(fixed) : 3 + Math.random() * 1.5;
    const previous = new Set(codes);
    const available = eligibleTeams(key,count);
    const pool = available.map(t => t.code).filter(c => !fixed.includes(c));
    if (presets[key]?.[2]) {
      if (count > available.length || fillSlots(key,count,fixed).length !== fixed.length) return null;
      const needed = count - fixed.length;
      if (needed <= 0) return null;
      // Try bands close to the field first. Small confederations may need a wider spread.
      const floors = Array.from({length:9}, (_,i)=>1+i/2)
        .sort((a,b)=>Math.abs(a-target+1)-Math.abs(b-target+1));
      let best = null, gap = Infinity;
      for (const floor of floors) {
        const options = pool.filter(c=>stars(c)>=floor);
        if (options.length < needed) continue;
        for (let i=0;i<40;i++) {
          shuffle(options);
          const next = fillSlots(key,count,[...fixed,...options]);
          if (next.length !== count) continue;
          const added = next.slice(fixed.length);
          if (reroll && added.every(c=>previous.has(c))) continue;
          const spread = average(next) - Math.min(...added.map(stars));
          if (spread <= 1) return next;
          if (spread < gap) { best=next; gap=spread; }
        }
      }
      return best;
    }
    const eligible = list => key !== 'wc' || !wcLimit(list,count/4);
    if (!eligible(fixed)) return null;
    // Try nearby strength bands first. Check the final mean as well as the starting field.
    for (let radius = 0.75; radius <= 4; radius += 0.25) {
      const candidates = pool.filter(c => Math.abs(stars(c)-target) <= radius);
      if (candidates.length < count-fixed.length) continue;
      for (let attempt=0; attempt<12; attempt++) {
        const next = fixed.slice();
        shuffle(candidates);
        for (const c of candidates) {
          if (!eligible([...next,c])) continue;
          next.push(c);
          if (next.length===count) break;
        }
        if (next.length !== count || (reroll && next.every(c => previous.has(c)))) continue;
        const floor = Math.max(target, average(next)) - 1;
        if (next.slice(fixed.length).every(c => stars(c) >= floor)) return next;
      }
    }
    return null;
  }
  function matchRates(s, a, b) {
    const key = pair(a, b),
      h = (meet[key] || 0) * (a < b ? 1 : -1);
    const edge =
      (s.ratings ? s.ratings[a] - s.ratings[b] : strength(a) - strength(b) + h) +
      (s.host === a ? 85 : s.host === b ? -85 : 0);
    const diff = clamp(edge / 470, -1.8, 1.8) * (1 - s.chaos / 100);
    const ta = s.tactics[a] || 0,
      tb = s.tactics[b] || 0;
    const pace = clamp(1 + 0.17 * (ta + tb), 0.55, 1.5);
    const x = 1.32 * pace * Math.exp(diff * 0.65 + 0.09 * (ta - tb)),
      y = 1.32 * pace * Math.exp(-diff * 0.65 - 0.09 * (ta - tb));
    return {x,y,ta,tb};
  }
  function play(s, a, b, ko) {
    const {x,y,ta,tb} = matchRates(s,a,b);
    function goals(rate) {
      let p = Math.exp(-rate),
        v = Math.random(),
        n = 0;
      while (v > p && n < 12) {
        v -= p;
        p *= rate / ++n;
      }
      return n;
    }
    const r = { a, b, x: goals(x), y: goals(y), seed: rand(2147483646) + 1, ta, tb };
    if (ko && r.x === r.y) {
      r.ft = r.x;
      r.x += goals(x / 3);
      r.y += goals(y / 3);
      if (r.x === r.y) {
        shootout(r);
      }
    }
    return r;
  }
  // Use the same chances for each minute when changing approach, keeping all played minutes.
  function setApproach(s, r, knockout, minute, value) {
    if (minute >= (r.ft == null ? 90 : 120)) return;
    const rates = matchRates(s, r.a, r.b);
    r.approach = value;
    const goals = r.goalMinutes ??= [[], []];
    for (let i=0; i<2; i++) {
      goals[i] = goals[i].filter(t => t <= minute);
      const own = (i ? r.b : r.a) === s.coach;
      const rate = (i ? rates.y : rates.x) * Math.exp(value * (own ? .38 : .24));
      let seed = (r.seed ^ (i ? 0x9e3779b9 : 0)) >>> 0;
      for (let t=1; t<=120; t++) {
        seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
        if (t > minute && seed / 4294967296 < rate / 90 && goals[i].length < 30) goals[i].push(t);
      }
    }
    const [a,b] = goals.map(list => list.filter(t => t <= 90).length);
    const offset = s.club ? s.firstLegDiff || 0 : 0;
    const extra = knockout && a + offset === b;
    if (extra) r.ft = a;
    else {
      delete r.ft;
      goals[0].length = a;
      goals[1].length = b;
    }
    r.x = goals[0].length;
    r.y = goals[1].length;
    if (extra && r.x + offset === r.y) {
      if (!r.kicks) shootout(r);
    } else {
      delete r.p;
      delete r.kicks;
    }
  }
  function shootout(r){
        let u = 0,
          v = 0;
        r.kicks = [];
        for (let i = 0; i < 20; i++) {
          const l = Math.random() < 0.76 || i === 19;
          r.kicks.push(+l);
          u += l;
          if (i < 5 && (u > v + 5 - i || v > u + 4 - i)) break;
          const z = i !== 19 && Math.random() < 0.76;
          r.kicks.push(+z);
          v += z;
          if (i < 4 ? Math.abs(u - v) > 4 - i : u !== v) break;
        }
        r.p = [u, v];
  }
  function winner(r) {
    if (!r) return null;
    const d = r.x - r.y || (r.p ? r.p[0] - r.p[1] : 0);
    return d > 0 ? r.a : d < 0 ? r.b : null;
  }
  const loser = (r) => (winner(r) === r.a ? r.b : r.a);
  const cmp = (a, b) => b.pt - a.pt || b.gd - a.gd || b.gf - a.gf;
  function table(codes, results, year) {
    const rows = codes.map((c) => ({ c, pt: 0, gf: 0, gd: 0, n: 0, w: 0, d: 0 }));
    for (const r of results)
      if (r) {
        for (const t of rows) {
          if (t.c !== r.a && t.c !== r.b) continue;
          const g = t.c === r.a ? r.x : r.y,
            delta = 2 * g - r.x - r.y;
          t.n++;
          t.gf += g;
          t.gd += delta;
          if (delta > 0) {
            t.w++;
            t.pt += year && year < 1994 ? 2 : 3;
          }
          if (!delta) {
            t.d++;
            t.pt++;
          }
        }
      }
    return rows.sort(cmp);
  }
  const rounds = {
    32: 'Vòng 32 đội',
    16: 'Vòng 1/8',
    8: 'Tứ kết',
    4: 'Bán kết',
    3: 'Tranh hạng ba',
    2: 'Chung kết',
  };
  const stages = {
    'round of 16': 16,
    'quarter-finals': 8,
    'semi-finals': 4,
    'third-place match': 3,
    final: 2,
  };
  for (const [n, label] of Object.entries(rounds)) stages[label.toLowerCase()] = +n;
  const archive = {};
  const code = (c, n) => (n === 'Đông Đức' ? 'GDR' : c);
  function history(year) {
    if (archive[year]) return archive[year];
    const names = {},
      blocks = [],
      data = window.WC_MATCHES_DETAILS[year];
    for (const m of Object.values(data.matches)) {
      const a = code(m.hc, m.hn),
        b = code(m.ac, m.an);
      names[a] = m.hn;
      names[b] = m.an;
      const n = stages[m.st.toLowerCase()] || 0;
      const phase = n || (m.st === 'group stage' ? 100 : 50);
      const label = n
        ? rounds[n]
        : (phase === 50 ? 'Vòng hai · ' : '') + (m.gn.replace('Group', 'Bảng') || 'Bảng chung kết');
      let block = blocks.find((v) => v.label === label && v.phase === phase);
      if (!block) {
        block = { phase, label, n, list: [] };
        blocks.push(block);
      }
      const r = { a, b, x: +m.hs, y: +m.as, real: m.id, seed: year * 100 + block.list.length };
      if (n && r.x === r.y && m.w >= 0) {
        const p = m.n.match(/(\d+)[–-](\d+)/);
        r.p = p ? [+p[1], +p[2]] : m.w ? [0, 1] : [1, 0];
      }
      block.list.push(r);
    }
    blocks.sort((a, b) => b.phase - a.phase || a.label.localeCompare(b.label));
    for (const b of blocks)
      if (!b.n) {
        b.codes = [...new Set(b.list.flatMap((r) => [r.a, r.b]))];
        b.base = table(b.codes, b.list, year);
      }
    return (archive[year] = { names, blocks });
  }
  function historic(year) {
    const h = history(year);
    return {
      year,
      name: 'World Cup ' + year,
      host: window.WC_ARCHIVE_DATA.find((t) => t.year === year)?.hostCodes?.[0] || '',
      codes: Object.keys(h.names),
      chaos: 30,
      results: {},
      tactics: {},
      coach: '',
    };
  }
  const letter = (i) => String.fromCharCode(65 + i);
  // First-round slots in bracket order. Match best thirds to eligible group winners.
  function qualify(tables, key) {
    const n = tables.length,
      third = tables
        .map((t, i) => ({ ...t[2], i }))
        .sort(cmp)
        .slice(0, n === 6 ? 4 : n === 12 ? 8 : 0);
    const layouts = {
      2: 'A b B a',
      4: 'A b C d B a D c',
      8: 'A b C d E f G h B a D c F e H g',
      6: 'B *ADEF A c F *ABC d e E *ABCD D f C *DEF a b',
      12: 'E *ABCDF I *CDFGH a b F c k l H j D *BEFIJ G *AEHIJ C f e i A *CEFHI L *EHIJK J h d g B *EFGIJ K *DEIJL',
    };
    if (n === 4 && key === 'copa') layouts[4] = 'A b B a C d D c';
    if (n === 6 && key === 'asian') layouts[6] = 'B *ACD F e A *CDE b f E d C *ABF D *BEF a c';
    if (n === 6 && key === 'afcon') layouts[6] = 'D *BEF a c A *CDE b f B *ACD F e E d C *ABF';
    const tokens = layouts[n].split(' '),
      used = new Set(),
      out = [];
    if (key === 'euro' && n === 6) {
      // Third-place allocations in the order of group winners B, C, E, F.
      const allocation = {
        ABCD: 'ADBC',
        ABCE: 'AEBC',
        ABCF: 'AFBC',
        ABDE: 'DEAB',
        ABDF: 'DFAB',
        ABEF: 'EFBA',
        ACDE: 'EDCA',
        ACDF: 'FDCA',
        ACEF: 'EFCA',
        ADEF: 'EFDA',
        BCDE: 'EDBC',
        BCDF: 'FDCB',
        BCEF: 'FECB',
        BDEF: 'FEDB',
        CDEF: 'FEDC',
      };
      const groups = third
        .map((t) => letter(t.i))
        .sort()
        .join('');
      for (const [i, c] of [...allocation[groups]].entries()) tokens[tokens.indexOf('BCEF'[i]) + 1] = '*' + c;
    }
    function fill(i) {
      if (i === tokens.length) return true;
      const k = tokens[i];
      if (k[0] !== '*') {
        out[i] = tables[k.toUpperCase().charCodeAt(0) - 65][k === k.toLowerCase() ? 1 : 0].c;
        return fill(i + 1);
      }
      for (const row of third)
        if (!used.has(row.i) && k.includes(letter(row.i))) {
          used.add(row.i);
          out[i] = row.c;
          if (fill(i + 1)) return true;
          used.delete(row.i);
        }
      return false;
    }
    if (!fill(0)) {
      for (let i = 0; i < tokens.length; i++)
        if (tokens[i][0] === '*') tokens[i] = '*ABCDEFGHIJKL'.replace(tokens[i - 1], '');
      fill(0);
    }
    return out;
  }

  // mode: view, all, groups, ko, fill, odds, coach. No mutation during projections.
  function run(s, mode = 'view') {
    const blocks = [],
      matches = [],
      podium = [],
      results = {},
      odds = mode === 'odds';
    let pending = null;
    const byRound = mode==='coach' && s.coach && !s.year;
    const playedRounds = new Set();
    const roundOf=id=>id.startsWith('g')?['01','23','02','31','30','12'].indexOf(id.split('_')[1])>>1:id==='bronze'?'final':id.startsWith('k2_')?'final':id.split('_')[0];
    if(byRound)for(const [id,r] of Object.entries(s.results)){
      if(r&&(r.a===s.coach||r.b===s.coach))playedRounds.add(roundOf(id));
    }
    function slot(block, id, a, b, real) {
      const n = block.n,
        old = s.results[id],
        same = old && old.a === a && old.b === b;
      let r = same ? old : null;
      const historical = real && a === real.a && b === real.b;
      if (!r && historical) r = real;
      const reroll = mode === 'all' || (mode === 'groups' && !n) || (mode === 'ko' && n);
      if (reroll && !r?.lock && !s.coach) r = null;
      if (!r && a && b) {
        if ((s.coach === a || s.coach === b) && !odds) {
          if (!pending) pending = id;
        } else if(byRound){
          if(playedRounds.has(roundOf(id)))r=play(s,a,b,n);
        } else if ((mode !== 'view' && !(mode === 'groups' && n)) || (real && !historical && !s.coach))
          r = play(s, a, b, n);
      }
      if (r && !r.real && !odds) results[id] = r;
      const label=s.coach&&!s.year&&!n?block.label+' · Lượt '+(roundOf(id)+1):block.label;
      const m = { id, a, b, r, n, label, real };
      block.list.push(m);
      matches.push(m);
      return r;
    }
    if (s.year) {
      const h = history(s.year),
        map = {},
        lost = {};
      for (const phase of [...new Set(h.blocks.map((b) => b.phase))]) {
        const next = {},
          thirds = [],
          slots = [];
        for (const b of h.blocks.filter((b) => b.phase === phase)) {
          const block = { label: b.label, n: b.n, list: [] };
          blocks.push(block);
          const sub = (c) => (phase === 3 ? lost[c] || map[c] || c : map[c] || c);
          const replay = new Map();
          for (const real of b.list) {
            const previous = replay.get(pair(real.a, real.b));
            if (b.n && previous) {
              next[winner(real)] = winner(previous);
              lost[loser(real)] = loser(previous);
              continue;
            }
            const r = slot(block, real.real, sub(real.a), sub(real.b), real);
            if (b.n && !winner(real) && winner(r)) replay.set(pair(real.a, real.b), r);
            if (winner(real) && b.n && r) {
              next[winner(real)] = winner(r);
              lost[loser(real)] = loser(r);
              if (phase === 2) {
                podium[0] = winner(r);
                podium[1] = loser(r);
              }
              if (phase === 3) {
                podium[2] = winner(r);
                podium[3] = loser(r);
              }
            }
          }
          if (!b.n) {
            const rows = (block.rows = table(
              b.codes.map(sub),
              block.list.map((m) => m.r),
              s.year,
            ));
            b.base.forEach((v, i) => (next[v.c] = rows[i].c));
            if (s.year === 1950 && phase === 50) podium.push(...rows.map((t) => t.c));
            if (phase === 100 && [1986, 1990, 1994, 2026].includes(s.year)) {
              const orig = b.base[2].c;
              if (h.blocks.some((t) => t.n && t.list.some((r) => r.a === orig || r.b === orig)))
                slots.push(orig);
              thirds.push({ orig, ...rows[2] });
            }
          }
        }
        if (slots.length) {
          const best = thirds.sort(cmp).slice(0, slots.length);
          const changed = thirds.some((t) => t.orig !== t.c) || matches.some((m) => !m.r?.real);
          if (changed) {
            const free = best.filter((t) => !slots.includes(t.orig));
            for (const c of slots) next[c] = (best.find((t) => t.orig === c) || free.shift()).c;
          }
        }
        Object.assign(map, next);
      }
    } else {
      const tables = [];
      s.groups.forEach((codes, i) => {
        const block = { label: 'Bảng ' + letter(i), n: 0, list: [] };
        blocks.push(block);
        for (const [j, k] of [
          [0, 1],
          [2, 3],
          [0, 2],
          [3, 1],
          [3, 0],
          [1, 2],
        ])
          slot(block, 'g' + i + '_' + j + k, codes[j], codes[k]);
        block.rows = table(
          codes,
          block.list.map((m) => m.r),
        );
        tables.push(block.rows);
      });
      if (matches.every((m) => m.r)) {
        let pool = qualify(tables, s.key);
        while (pool.length >= 2) {
          const n = pool.length,
            block = { label: rounds[n], n, list: [] };
          blocks.push(block);
          const next = [],
            other = [];
          for (let j = 0; j < n; j += 2) {
            const r = slot(block, 'k' + n + '_' + j, pool[j], pool[j + 1]);
            if (r) {
              next.push(winner(r));
              other.push(loser(r));
            }
          }
          if (next.length !== n / 2) break;
          if (n === 4 && !['asian', 'euro'].includes(s.key)) {
            const bronze = { label: rounds[3], n: 3, list: [] };
            blocks.push(bronze);
            const r = slot(bronze, 'bronze', other[0], other[1]);
            if (r) {
              podium[2] = winner(r);
              podium[3] = loser(r);
            }
          }
          if (n === 2) {
            podium[0] = next[0];
            podium[1] = other[0];
          }
          pool = next;
        }
      }
    }
    if (!odds && mode !== 'view') s.results = results;
    return { blocks, matches, podium, pending, results };
  }
  window.CupModel = {
    teams,
    by,
    field,
    eligibleTeams,
    guestRule,
    fillSlots,
    wcLimit,
    draw,
    pots,
    table,
    presets,
    history,
    historic,
    run,
    shootout,
    stars,
    balancedField,
    setApproach,
    winner,
    play,
    code,
    clamp,
    shuffle,
  };
})();
