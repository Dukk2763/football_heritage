(() => {
  const M = window.ClubCup,
    { by, presets, formats } = M,
    nations = window.CupModel.by,
    norm = window.ClubPool.norm;
  const esc = (s) =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const btn = (k, t, v = '', cls = '') =>
    `<button type="button" class="${cls}" data-cl="${k}" data-v="${esc(v)}">${t}</button>`;
  const select = (key, label, items, value, disabled = false) =>
    `<label>${label}<select data-field="${key}" ${disabled ? 'disabled' : ''}>${items.map(([v, t]) => `<option value="${esc(v)}" ${v == value ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const logo = (i) =>
    `<span class="cl-logo"><svg aria-hidden="true" viewBox="0 0 24 24" width="70%" height="70%"><path d="M3 4 12 1 21 4v8q0 6-9 11-9-5-9-11Z" fill="#284363"/><path d="M9 4h6v14l-3 2-3-2z" fill="#efbd57"/></svg>${by[i].logo ? `<img loading="lazy" alt="" src="${esc(by[i].logo)}" onerror="this.remove()">` : ''}</span>`;
  const team = (i) => `<span class="cl-team" data-club="${i}">${logo(i)}${esc(by[i].name)}</span>`;
  const phase = (s) => (s.f === 'league' ? 'League Phase' : 'vòng bảng');
  const region = (r) => (r === 'WEST' ? 'Miền Tây' : 'Miền Đông');
  const group = (i) => 'Bảng ' + String.fromCharCode(65 + i);
  const options = (items) => items.map((i) => [i, i]);
  let draft = M.defaults('UCL'),
    filter = {},
    side = 'WEST',
    day = 0,
    page = 'schedule',
    odds = null,
    revision = 0;
  const config = (s) => ({
    k: s.k,
    coach: s.coach || '',
    name: s.name,
    n: s.n,
    f: s.f,
    codes: s.codes.slice(),
    legs: s.legs,
    ko: s.ko,
    chaos: s.chaos,
  });
  function edit(s) {
    if (s) draft = config(s);
    filter = {};
  }
  function reset() {
    side = 'WEST';
    day = 0;
    page = 'schedule';
    odds = null;
    revision++;
  }
  function rules(s) {
    if (s.f === 'ko') return 'Loại trực tiếp từ trận đầu.';
    if (s.f === 'league') {
      if (M.regional(s.k))
        return '12 CLB mỗi miền · 8 lượt trong miền · 8 đội đầu mỗi miền vào vòng 1/8. Từ tứ kết bắt cặp chéo hai miền, đá một lượt.';
      const d = M.direct(s);
      return (
        (s.k === 'UECL'
          ? '6 nhóm · 6 đối thủ khác quốc gia · 3 sân nhà, 3 sân khách.'
          : '4 nhóm · 2 đối thủ mỗi nhóm · 4 sân nhà, 4 sân khách.' +
            (s.k === 'CUSTOM' ? '' : ' Tránh cùng quốc gia, tối đa 2 đối thủ từ mỗi nước khác.')) +
        ` Hạng 1–${d} vào thẳng, ${d + 1}–${3 * d} đá play-off.`
      );
    }
    return (
      `${s.n / 4} bảng · 4 nhóm hạt giống · ${s.legs * 3} trận mỗi đội · Nhất và nhì bảng đi tiếp. ` +
      (M.regional(s.k)
        ? 'Hai miền thi đấu riêng đến chung kết tổng.'
        : presets[s.k][1] === 'UEFA'
          ? 'Không cùng quốc gia trong bảng. Vòng 1/8 tránh cùng bảng và cùng quốc gia.'
          : 'Ưu tiên tách các CLB cùng quốc gia.')
    );
  }
  const chaos = (s) =>
    `<div class="cp-line cl-chaos">${[
      [0, 'Thực tế'],
      [25, 'Cân bằng'],
      [100, 'Hỗn loạn'],
    ]
      .map(([v, n]) => btn('chaos', n, v, s.chaos === v ? 'on' : ''))
      .join(
        '',
      )}<label><input type="range" min="0" max="100" aria-label="Mức độ bất ngờ" data-field="chaos" value="${s.chaos}"> <output>${s.chaos}%</output></label></div>`;
  function setup() {
    const s = draft,
      { k, f, n } = s,
      custom = k === 'CUSTOM',
      modes = M.modes(k),
      sizes = M.sizes(k, f);
    const confs = ['UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'];
    const countries = [
      ...new Set(
        M.eligible(k)
          .map((i) => by[i])
          .filter((a) => !filter.conf || a.confederation === filter.conf)
          .map((a) => a.countryCode),
      ),
    ]
      .map((c) => [c, nations[c].name])
      .sort((a, b) => a[1].localeCompare(b[1], 'vi'));
    return `<div class="cl-cups">${Object.entries(presets)
      .map(([id, [name, conf]]) =>
        btn('cup', `<small>${conf || 'Thế giới'}</small>${name}`, id, k === id ? 'on' : ''),
      )
      .join('')}</div>
    <div class="cp-line cl-config"><label>Tên giải<input data-field="name" maxlength="80" value="${esc(s.name)}"></label>${select('n', 'Số đội', options(sizes), n, !custom)}
    ${select(
      'f',
      'Thể thức',
      modes.map((i) => [i, formats[i]]),
      f,
      modes.length === 1,
    )}
    ${
      custom && f === 'groups'
        ? select(
            'legs',
            'Vòng bảng',
            [
              [1, '1 lượt'],
              [2, '2 lượt'],
            ],
            s.legs,
          )
        : ''
    }
    ${
      custom
        ? select(
            'ko',
            'Loại trực tiếp',
            [
              [1, '1 lượt'],
              [2, '2 lượt'],
            ],
            s.ko,
          )
        : ''
    }</div>
    <p class="cl-rule">${rules(s)} ${k === 'CAF' ? 'Chung kết hai lượt.' : s.ko === 2 && !(k === 'ACL_ELITE' && f === 'league') ? 'Loại trực tiếp hai lượt, chung kết một trận.' : s.ko === 1 ? 'Loại trực tiếp một lượt.' : ''}</p>
    ${chaos(s)}
    <div id="cl-manager" class="cp-line"></div>
    <div class="cl-toolbar"><div><strong id="cl-count"></strong><small id="cl-status" role="status"></small></div>${btn('start', 'Bốc thăm & bắt đầu →', '', 'gold')}</div>
    <div class="cp-line cl-filters"><label>Tìm CLB<input type="search" data-field="q" placeholder="Tên, quốc gia, giải đấu…" value="${esc(filter.q)}"></label>
    ${select('conf', 'Liên đoàn', [['', 'Tất cả'], ...options(confs)], presets[k][1] || filter.conf, !!presets[k][1])}
    ${select('country', 'Quốc gia', [['', 'Tất cả'], ...countries], filter.country)}
    ${btn('picked', 'Đã chọn', '', filter.picked ? 'on' : '')}${btn('random-fill', '🎲 Bổ sung ngẫu nhiên')}${btn('default', 'Chọn lại mặc định')}${btn('clear', 'Bỏ chọn tất cả')}</div>
    <div id="cl-grid"></div>`;
  }
  function list(root, keep = false) {
    const grid = root.querySelector('#cl-grid');
    if (!grid) return;
    const pos = keep ? grid.scrollTop : 0;
    if (!draft.codes.includes(draft.coach)) draft.coach = '';
    root.querySelector('#cl-manager').innerHTML =
      select(
        'coach',
        'CLB bạn dẫn dắt',
        [['', 'Không dẫn dắt · Tự mô phỏng'], ...draft.codes.map((i) => [i, by[i].name])],
        draft.coach,
      ) + (draft.coach ? btn('roster', 'Xem đội hình', draft.coach) : '');
    const s = draft,
      selected = new Set(s.codes),
      west = s.codes.filter((i) => by[i].afcRegion === 'WEST').length;
    root.querySelector('[data-cl="random-fill"]').textContent =
      selected.size === s.n ? '🎲 Chọn lại ngẫu nhiên' : '🎲 Bổ sung ngẫu nhiên';
    root.querySelector('#cl-count').textContent =
      `Đã chọn ${selected.size}/${s.n} CLB` +
      (M.regional(s.k) ? ` · Tây ${west}/${s.n / 2} · Đông ${selected.size - west}/${s.n / 2}` : '');
    const clubs = M.eligible(s.k).filter((i) => {
      const a = by[i],
        c = a.countryCode;
      return (
        (!filter.picked || selected.has(i)) &&
        (!filter.conf || a.confederation === filter.conf) &&
        (!filter.country || c === filter.country) &&
        (!filter.q ||
          norm([a.name, c, nations[c].name, nations[c].nameEn, a.league].join(' ')).includes(norm(filter.q)))
      );
    });
    grid.innerHTML =
      clubs
        .map((i) => {
          const a = by[i];
          return `<div class="cl-option ${s.coach === i ? 'cl-mine' : ''}"><button type="button" data-cl="pick" data-v="${i}" aria-pressed="${selected.has(i)}" class="cl-pick ${selected.has(i) ? 'on' : ''}">${logo(i)}<span><strong>${esc(a.name)}</strong><small>${esc(a.league)}</small><span class="cl-stars" title="${a.rating} điểm"><i style="width:${a.stars * 20}%">★★★★★</i>★★★★★</span> ${a.stars.toFixed(1)}</span></button><div>${btn('roster', 'Xem đội hình', i)}${btn('coach', s.coach === i ? 'Đang dẫn dắt' : 'Dẫn dắt', i)}</div></div>`;
        })
        .join('') || '<p>Không tìm thấy CLB phù hợp.</p>';
    grid.scrollTop = pos;
  }
  function standings(s) {
    const d = M.direct(s),
      playoff = s.f === 'league' && !M.regional(s.k);
    return (
      `<div class="cl-key"><b>Vào thẳng</b>${playoff ? '<b>Play-off</b>' : ''}<span>Bị loại</span></div><div class="cl-tables">` +
      M.tables(s)
        .map((table, j) => {
          if (s.sections[j].region && s.sections[j].region !== side) return '';
          return `<div><h3>${s.f === 'groups' ? group(j) : M.regional(s.k) ? region(side) : 'Bảng xếp hạng chung'}</h3>
      <table><thead><tr>${['#', 'Câu lạc bộ', 'Trận', 'T', 'H', 'B', 'BT:BB', 'HS', 'Đ'].map((x) => '<th>' + x + '</th>').join('')}</tr></thead>
      <tbody>${table.map((t, i) => `<tr class="${i < (s.f === 'groups' ? 2 : d) ? 'direct' : playoff && i < 3 * d ? 'playoff' : 'out'}"><td>${i + 1}</td><td>${team(t.id)}</td><td>${t.p}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td>${t.gf}:${t.ga}</td><td>${t.gf - t.ga}</td><td><b>${t.pts}</b></td></tr>`).join('')}</tbody></table></div>`;
        })
        .join('') +
      '</div>'
    );
  }
  const score = (r) => (r ? r.join('–') : '–');
  function fixtures(s) {
    return (
      `<div class="cp-line">${btn('day', 'Tất cả', 0, !day ? 'on' : '')}${s.days.map((_, i) => btn('day', 'Lượt ' + (i + 1), i + 1, day === i + 1 ? 'on' : '')).join('')}</div>` +
      s.days
        .map((matches, i) =>
          day && day !== i + 1
            ? ''
            : `<h3>Lượt ${i + 1}</h3><div class="cl-games">${matches
                .filter((m) => !s.sections[m.index].region || s.sections[m.index].region === side)
                .map(
                  (m) =>
                    `<button type="button" data-cl="fixture" data-v="d:${i}:${matches.indexOf(m)}">${team(m.a)}<b>${score(m.r)}${s.f === 'groups' ? '<small>' + group(m.index) + '</small>' : ''}</b>${team(m.b)}</button>`,
                )
                .join('')}</div>`,
        )
        .join('')
    );
  }
  function bracketLayout(s) {
    const rounds = [...s.rounds],
      lp = s.f === 'league' && !M.regional(s.k);
    if (lp && !rounds.length) rounds.push({ title: 'Play-off', ties: [], playoff: true });
    for (let i = s.f === 'ko' ? s.n : s.f === 'groups' ? s.n / 2 : lp ? 2 * M.direct(s) : 16; i >= 2; i /= 2) {
      const title = { 32: 'Vòng 1/16', 16: 'Vòng 1/8', 8: 'Tứ kết', 4: 'Bán kết', 2: 'Chung kết' }[i];
      if (!rounds.some((r) => r.title === title)) rounds.push({ title, ties: [] });
    }
    const counts = rounds.map((_, i) => 2 ** (rounds.length - 1 - Math.max(i, lp ? 1 : 0)));
    return rounds.map((r,ri)=>{
        const order = Array.from({length:counts[ri]}, (_, j) => j);
        // Align each feeder with its next fixture, preserving original match keys.
        if (r.playoff) order.reverse();
        if (s.k === 'ACL_ELITE' && s.f === 'league' && ri === 0)
          order.splice(0,8,0,4,1,5,2,6,3,7);
        return {...r,order};
    });
  }
  function bracket(s) {
    const rounds=bracketLayout(s);
    return `<div class="cl-bracket">
      <div class="cp-line cp-round-tabs" role="group" aria-label="Chọn vòng đấu"></div>
      <div class="cp-bracket" data-focus="${Math.max(0,s.rounds.length-1)}">${rounds
      .map((r, ri) => {
        const order=r.order;
        return `<section><h4>${r.title}</h4>${order.map((ti, slot) => {
                const t = r.ties[ti];
                if (!t) {
                  const from = !ri ? '' : rounds[ri-1].playoff ? String(slot) : `${2*slot},${2*slot+1}`;
                  return `<article data-side-a="" data-from="${from}" class="cl-wait">Chờ xác định cặp đấu</article>`;
                }
                const line = (i, j) =>
                  `<div class="${t.winner === i ? 'cl-win' : ''}">${team(i)}<b>${t.games[0]?.[j] ?? '–'}</b>${r.legs === 2 ? `<b>${t.games[1]?.[1 - j] ?? '–'}</b><b>${t.total?.[j] ?? '–'}</b>` : ''}</div>`;
                return `<article data-side-a="${t.a}" data-side-b="${t.b}"><button type="button" data-cl="fixture" data-v="k:${ri}:${ti}:${r.legs === 2 && t.games.length ? 1 : 0}"><small class="cl-leg-label"><span>${t.region ? region(t.region) : 'Tỉ số'}</span>${r.legs === 2 ? '<span>Đi</span><span>Về</span><span>Tổng</span>' : '<span>Trận</span>'}</small>${line(t.a, 0)}${line(t.b, 1)}${t.extra ? `<small>Sau hiệp phụ ${t.pens ? ' · Luân lưu ' + score(t.pens) : ''}</small>` : ''}</button></article>`;
              })
              .join('')}</section>`;
      })
      .join('')}</div></div>`;
  }
  function seeding(s) {
    if (s.f === 'ko') return '';
    const count = s.k === 'UECL' && s.f === 'league' ? 6 : 4;
    return `<details class="cl-seeds"><summary>${count} nhóm hạt giống · Xem phân nhóm</summary>${(M.regional(s.k)
      ? ['WEST', 'EAST']
      : ['']
    )
      .map((r) => {
        const ids = s.codes.filter((i) => !r || by[i].afcRegion === r).sort(M.rank),
          size = ids.length / count;
        return (
          (r ? '<h3>' + region(r) + '</h3>' : '') +
          '<div>' +
          Array.from(
            { length: count },
            (_, j) =>
              `<div><strong>Nhóm ${j + 1}</strong>${ids
                .slice(j * size, j * size + size)
                .map((i) => `<div>${team(i)} <small>${by[i].rating}</small></div>`)
                .join('')}</div>`,
          ).join('') +
          '</div>'
        );
      })
      .join('')}</details>`;
  }
  function board(s) {
    const phaseDone = !!s.rounds.length,
      ko = s.f === 'ko',
      current = ko ? 'bracket' : page;
    const r = s.rounds.at(-1),
      next = r
        ? r.title + (r.legs === 2 ? (r.ties[0].games.length ? ' · Lượt về' : ' · Lượt đi') : '')
        : 'Lượt ' + (s.days.findIndex((d) => !d[0].r) + 1);
    const match = M.nextMatch(s);
    const bye =
      s.coach &&
      !match &&
      r?.playoff &&
      M.tables(s)[0]
        .slice(0, M.direct(s))
        .some((t) => t.id === s.coach);
    const sideCard = (i) =>
      `<div class="cp-fixture-team">${team(i)}<span class="cp-stars" aria-label="${by[i].stars} sao"><span style="--rating:${by[i].stars * 20}%">★★★★★</span> ${by[i].stars.toLocaleString('vi-VN')}</span></div>`;
    const heading =
      match && !phaseDone
        ? M.fixture(s, 'd:' + s.history.length + ':' + s.days[s.history.length].findIndex((m) => m.a === match.a))
            .label
        : match?.label;
    return `<section class="cp-dashboard">
    ${
      match
        ? `<div class="cp-next">
      <small>${heading} · Trận tiếp theo${match.previous ? ' · Lượt đi ' + score(match.previous) : ''}</small>
      <div>${sideCard(match.a)}<b>VS</b>${sideCard(match.b)}</div>
      ${btn('manage', 'Chọn chiến thuật & thi đấu →', '', 'gold')}
    </div>`
        : s.champion
          ? `<button class="cp-cup" data-do="tab" data-v="end">🏆 ${team(s.champion)} · Xem tổng kết →</button>`
          : bye
            ? `<div class="cp-line">${team(s.coach)} Đã vào thẳng vòng tiếp theo ${btn('next', 'Mô phỏng ' + next, '', 'gold')}</div>`
            : `<div class="cp-line">${s.coach ? team(s.coach) + ' · Đã dừng bước' : ''}${btn('next', 'Mô phỏng ' + next)}${!phaseDone ? btn('phase', 'Mô phỏng ' + phase(s)) : ''}${btn('all', '⚡ Mô phỏng cả giải', '', 'gold')}</div>`
    }
    <div class="cp-settings"><div><strong>Mức độ bất ngờ</strong>${chaos(s)}</div>
    <div class="cp-line">${s.coach ? btn('roster', 'Xem đội hình', s.coach) : ''}${btn('restart', 'Làm lại')}${btn('redraw', 'Bốc thăm lại')}${s.history.length ? btn('undo', '↶ Hoàn tác') : ''}</div></div>
    ${seeding(s)}
    <small>${match ? 'Khi đội bạn đá xong, các trận còn lại cùng lượt sẽ được mô phỏng.' : 'Chọn trận để xem đội hình, diễn biến và thống kê.'}</small>
    </section><section><div class="cl-toolbar"><div class="cp-line">${(ko
      ? []
      : [
          ['schedule', 'Lịch đấu'],
          ['tables', 'Bảng xếp hạng'],
        ]
    )
      .concat([['bracket', 'Nhánh đấu']])
      .map(([id, n]) => btn('page', n, id, current === id ? 'on' : ''))
      .join('')}</div>
    ${M.regional(s.k) && current !== 'bracket' ? `<div class="cp-line">${['WEST', 'EAST'].map((r) => btn('side', region(r), r, r === side ? 'on' : '')).join('')}</div>` : ''}</div>
    ${current === 'bracket' ? bracket(s) : current === 'tables' ? standings(s) : fixtures(s)}</section>`;
  }
  function summary(s) {
    const keys=s.days.flatMap((day,i)=>day.map((m,j)=>m.r?'d:'+i+':'+j:null)).filter(Boolean);
    s.rounds.forEach((round,i)=>round.ties.forEach((tie,j)=>
      tie.games.forEach((_,leg)=>keys.push(['k',i,j,leg].join(':')))));
    const matches=keys.map(id=>{
      const m=M.fixture(s,id);
      return {...m,id,r:M.matchRecord(s,m)};
    });
    const loser=t=>t.winner===t.a?t.b:t.a;
    const podium=s.champion?[s.champion,loser(s.rounds.at(-1).ties[0]),...s.rounds.at(-2).ties.map(loser)]:[];
    return {matches,podium};
  }
  function forecast(s) {
    return `<section><h3>Xác suất vô địch</h3><p>Dựa trên các kết quả đã đấu và mức độ bất ngờ hiện tại.</p>
    ${btn('project', 'Mô phỏng 500 lần', '', 'gold')}<div id="cl-odds">${
      odds
        ? Object.entries(odds)
            .sort((a, b) => b[1] - a[1])
            .map(
              ([i, v]) =>
                `<div>${team(i)}<progress value="${v}" max="500"></progress><b>${(v / 5).toFixed(1)}%</b></div>`,
            )
            .join('')
        : ''
    }</div></section>`;
  }
  async function project(s, root) {
    const id = ++revision,
      out = root.querySelector('#cl-odds'),
      counts = Object.fromEntries(s.codes.map((i) => [i, 0]));
    for (let i = 0; i < 500; i++) {
      if (i % 25 === 0) {
        if (id !== revision || !out.isConnected) return;
        out.textContent = `Đang tính · ${i}/500`;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const sim = structuredClone(s);
      sim.seed = Math.floor(Math.random() * 4294967296);
      M.advance(sim, 'all');
      counts[sim.champion]++;
    }
    if (id === revision && out.isConnected) {
      odds = counts;
      out.parentNode.outerHTML = forecast(s);
    }
  }
  async function bracketPng(s) {
    const rounds=bracketLayout(s), logos=new Map();
    const ids=new Set(s.rounds.flatMap(r=>r.ties.flatMap(t=>[t.a,t.b])));
    await Promise.all([...ids].map(async id=>{
      if(!by[id].logo)return;
      const img=new Image();
      img.crossOrigin='anonymous';
      img.src=by[id].logo;
      try {
        await Promise.race([img.decode(),new Promise(resolve=>setTimeout(resolve,4000))]);
        if(img.naturalWidth)logos.set(id,img);
      } catch { /* Use the short club name if the logo is unavailable. */ }
    }));
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    const width=430, gap=42, height=rounds[0].order.length*158;
    canvas.width=2*((width+gap)*rounds.length+36);
    canvas.height=2*(height+176);
    ctx.scale(2,2);
    ctx.fillStyle='#091221';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    function text(str,x,y,size,color,max,align='left'){
      ctx.font='bold '+size+'px Arial';
      ctx.fillStyle=color;
      ctx.textAlign=align;
      ctx.fillText(str,x,y,max);
    }
    const gold='#ffd268',white='#f4f7ff',muted='#abc0dc';
    text(s.name,38,49,32,white,canvas.width/2-80);
    text(s.champion?'Vô địch · '+by[s.champion].name:'Nhánh đấu · '+formats[s.f],38,86,22,gold,canvas.width/2-80);
    rounds.forEach((r,i)=>{
      const x=38+i*(width+gap),step=height/r.order.length;
      text(r.title,x+width/2,131,21,gold,width,'center');
      r.order.forEach((index,j)=>{
        const t=r.ties[index],y=151+(j+.5)*step;
        if(i){
          const prev=rounds[i-1];
          for(const offset of prev.playoff?[0]:[-step/4,step/4]){
            ctx.beginPath();ctx.strokeStyle='#86adce';ctx.lineWidth=2;
            ctx.moveTo(x-gap,y+offset);ctx.lineTo(x-gap/2,y+offset);
            ctx.lineTo(x-gap/2,y);ctx.lineTo(x,y);ctx.stroke();
          }
        }
        ctx.beginPath();ctx.roundRect(x,y-70,width,140,14);
        ctx.fillStyle='#14243a';ctx.fill();ctx.strokeStyle='#39516c';ctx.stroke();
        if(!t){text('Chờ xác định cặp đấu',x+22,y+6,17,muted,width-44);return}
        const two=r.legs===2;
        (two?['Đi','Về','Tổng']:['Tỉ số']).forEach((v,k)=>text(v,x+width-30-(two?2-k:0)*44,y-46,14,muted,42,'center'));
        [t.a,t.b].forEach((id,n)=>{
          const cy=y-21+n*42,ink=id===t.winner?gold:white;
          ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(x+12,cy-17,34,34,7);ctx.fill();
          const img=logos.get(id);
          if(img){
            const scale=30/Math.max(img.naturalWidth,img.naturalHeight);
            const w=scale*img.naturalWidth,h=scale*img.naturalHeight;
            ctx.drawImage(img,x+29-w/2,cy-h/2,w,h);
          }else text(by[id].shortName,x+29,cy+4,12,'#172136',30,'center');
          text(by[id].name,x+56,cy+6,17,ink,two?232:310);
          const scores=two?[t.games[0]?.[n],t.games[1]?.[1-n],t.total?.[n]]:[t.total?.[n]];
          scores.forEach((v,k)=>text(v??'–',x+width-30-(scores.length-1-k)*44,cy+6,19,ink,40,'center'));
        });
        if(t.extra)text('Sau hiệp phụ'+(t.pens?' · Luân lưu '+score(t.pens):''),x+16,y+59,14,muted,width-32);
      });
    });
    canvas.toBlob(blob=>{
      if(!blob)return;
      const link=document.createElement('a');
      link.download='nhanh-dau-clb.png';
      link.href=URL.createObjectURL(blob);link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    });
  }
  function png(s) {
    const lines = [];
    const match = (a, b, r) => by[a].name + '   ' + score(r) + '   ' + by[b].name;
    s.days.forEach((d, i) => {
      lines.push('• Lượt ' + (i + 1));
      for (const m of d) lines.push((s.f === 'groups' ? group(m.index) + '    ' : '') + match(m.a, m.b, m.r));
    });
    for (const r of s.rounds) {
      lines.push('• ' + r.title);
      for (const t of r.ties)
        lines.push(
          match(t.a, t.b, t.total) +
            (r.legs === 2 ? '    Đi ' + score(t.games[0]) + '   Về ' + score(t.games[1]?.slice().reverse()) : '') +
            (t.extra ? '   HP' : '') +
            (t.pens ? '   Luân lưu ' + score(t.pens) : ''),
        );
    }
    const canvas = document.createElement('canvas');
    canvas.width = 1500;
    canvas.height = 150 + Math.ceil(lines.length / 2) * 38;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0b1221';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffd360';
    ctx.font = 'bold 38px Arial';
    ctx.fillText(s.name, 32, 57, 1400);
    ctx.font = 'bold 24px Arial';
    ctx.fillText(s.champion ? 'Vô địch · ' + by[s.champion].name : formats[s.f], 32, 102);
    const rows = Math.ceil(lines.length / 2);
    lines.forEach((text, i) => {
      ctx.font = '20px Arial';
      ctx.fillStyle = text.startsWith('•') ? '#ffd360' : '#f1f5ff';
      ctx.fillText(text, 32 + 750 * Math.floor(i / rows), 145 + (i % rows) * 38, 690);
    });
    const link = document.createElement('a');
    link.download = 'giai-clb.png';
    link.href = canvas.toDataURL();
    link.click();
  }
  const payload =
    new URLSearchParams(location.search).get('clubCup') ||
    new URLSearchParams(location.hash.split('?').at(-1).replace(/^#/, '')).get('clubCup');
  function restore() {
    return M.replay(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(payload), (c) => c.charCodeAt(0)))));
  }
  async function share(s) {
    const token = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(M.exportData(s)))));
    const url =
      location.href.split(/[?#]/)[0] +
      (location.protocol === 'file:' ? '#' : '') +
      '?view=simulator&tab=play&clubCup=' +
      encodeURIComponent(token);
    try {
      await navigator.clipboard.writeText(url);
      return 'Đã sao chép liên kết giải CLB.';
    } catch {
      prompt('Sao chép liên kết giải CLB', url);
      return '';
    }
  }
  function hero(s) {
    return `<small>CÂU LẠC BỘ · ${formats[s.f]}</small><h2>${esc(s.name)}</h2><div class="cp-line">${s.n} CLB · ${M.count(s)} trận đã đấu
    <button data-do="save">Lưu</button>${btn('share', 'Chia sẻ')}${s.rounds.length ? btn('tree-png','Tải PNG nhánh đấu') : ''}${btn('png', 'Tải PNG lịch đấu')}</div>`;
  }
  function field(el, root, s, ctx) {
    const k = el.dataset.field,
      v = el.value;
    if (k === 'coach') {
      draft.coach = v;
      list(root, true);
      return;
    }
    if (k === 'q') {
      filter.q = v;
      list(root);
      return;
    }
    if (k === 'name') {
      draft.name = v;
      return;
    }
    if (k === 'chaos') {
      el.nextElementSibling.textContent = v + '%';

      return action('chaos', v, root, s, ctx);
    }
    if (k === 'conf' || k === 'country') {
      filter[k] = v;
      if (k === 'conf') filter.country = '';
    } else if (k === 'n' || k === 'f') {
      const f = k === 'f' ? v : draft.f,
        n = k === 'n' ? +v : M.sizes(draft.k, f)[0];
      const a = M.defaults(draft.k, f, n);
      const ids = [...new Set([draft.coach, ...draft.codes, ...a.codes, ...M.eligible(a.k)].filter(Boolean))];
      a.codes = M.regional(a.k)
        ? ['WEST', 'EAST'].flatMap((r) => ids.filter((i) => by[i].afcRegion === r).slice(0, n / 2))
        : ids.slice(0, n);
      draft = { ...a, coach: draft.coach, name: draft.name, legs: draft.legs, ko: draft.ko, chaos: draft.chaos };
    } else draft[k] = +v;
    ctx.render();
  }
  async function action(k, v, root, s, ctx) {
    try {
      if (k === 'roster') {
        await window.FHDatabase?.ensureClubSquads([v]);
        return ctx.clubPreview(v);
      }
      if (['fixture', 'manage', 'start', 'redraw', 'restart', 'all', 'phase', 'next'].includes(k)) {
        await window.FHDatabase?.ensureClubSquads((s || draft)?.codes || []);
      }
      if (k === 'coach') {
        ctx.note('');
        if (!draft.codes.includes(v)) {
          const same = (i) => !M.regional(draft.k) || by[i].afcRegion === by[v].afcRegion;
          const full = draft.codes.filter(same).length >= draft.n / (M.regional(draft.k) ? 2 : 1);
          if (full) {
            const replace = draft.codes.findLastIndex(same);
            ctx.note('Đã thay ' + by[draft.codes[replace]].name + ' bằng ' + by[v].name + '.');
            draft.codes[replace] = v;
          } else draft.codes.push(v);
        }
        draft.coach = draft.coach === v ? '' : v;
        list(root, true);
        return;
      }
      if (k === 'fixture') {
        const show = (key) => {
          const m = M.fixture(s, key),
            own = M.nextMatch(s);
          const now = !m.r && m.step === s.history.length;
          const managed = now && own && own.a === m.a && own.b === m.b;
          const play = managed
            ? () => action('manage', '', root, s, ctx)
            : now && !own
              ? () => {
                  const state = structuredClone(s);
                  M.advance(state, 'next');
                  const result = M.fixture(state, key);
                  ctx.clubWatch(state, result, false, () => {
                    odds = null;
                    revision++;
                    if (state.rounds.length) page = 'bracket';
                    ctx.update(state, !!state.champion);
                  });
                }
              : null;
          ctx.clubDetails(s, m, show, play);
        };
        return show(v);
      }
      if (k === 'manage') {
        const match = M.nextMatch(s);
        if (!match) return;
        return ctx.clubMatch(s, match, (r) => {
          const state = structuredClone(s);
          M.advance(state, 'next', r);
          revision++;
          odds = null;
          if (state.rounds.length) page = 'bracket';
          else if (day) day = state.history.length + 1;
          ctx.update(state, !!state.champion);
        });
      }
      if (k === 'cup') {
        draft = M.defaults(v);
        filter = {};
      } else if (k === 'random-fill') {
        const missing = draft.n - draft.codes.length;
        const next = M.balancedField(draft);
        if (!next) return ctx.note('Không thể bốc đủ CLB hợp lệ. Hãy đổi bớt đội đã chọn.');
        draft.codes = next;
        filter = { picked: true };
        ctx.render();
        root.querySelector('#cl-status').textContent = missing
          ? `Đã bổ sung ${missing} CLB, giữ nguyên các đội bạn đã chọn.`
          : `Đã bốc lại danh sách ${draft.n} CLB.`;
        return;
      } else if (k === 'default' || k === 'clear') {
        draft.codes = k === 'clear' ? [] : M.defaults(draft.k, draft.f, draft.n).codes;
        filter = {};
      } else if (k === 'pick') {
        const a = draft.codes,
          i = a.indexOf(v);
        if (i >= 0) a.splice(i, 1);
        else if (a.length >= draft.n) return ctx.note('Đã đủ đội. Hãy bỏ chọn một CLB trước.');
        else if (M.regional(draft.k) && a.filter((c) => by[c].afcRegion === by[v].afcRegion).length >= draft.n / 2)
          return ctx.note('Miền này đã đủ đội.');
        else a.push(v);
        ctx.note('');
        list(root, true);
        return;
      } else if (k === 'picked') filter.picked = !filter.picked;
      else if (k === 'chaos') {
        if (ctx.setup) draft.chaos = +v;
        else {
          s.chaos = +v;
          odds = null;
          revision++;
          return ctx.update(s);
        }
      } else if (k === 'start' || k === 'redraw' || k === 'restart') {
        const a = config(k === 'start' ? draft : s);
        a.name = a.name.trim() || presets[a.k][0];
        const state = M.create(a, k === 'restart' ? s.initial : undefined);
        reset();
        if (state.coach && M.regional(state.k)) side = by[state.coach].afcRegion;
        return ctx.begin(state);
      } else if (k === 'undo') {
        const data = M.exportData(s);
        data[8] = s.history.slice(0, -1);
        const prev = M.replay(data);
        reset();
        return ctx.update(prev);
      } else if (['all', 'phase', 'next'].includes(k)) {
        const state = structuredClone(s);
        M.advance(state, k);
        revision++;
        odds = null;
        if (state.rounds.length) page = 'bracket';
        else if (day) day = Math.max(day, state.history.length);
        return ctx.update(state, !!state.champion);
      } else if (k === 'day') day = +v;
      else if (k === 'side') side = v;
      else if (k === 'page') page = v;
      else if (k === 'tree-png') return bracketPng(s);
      else if (k === 'png') return png(s);
      else if (k === 'share') return ctx.note(await share(s));
      else if (k === 'project') return await project(s, root);
      ctx.render();
    } catch (e) {
      ctx.note(e.message);
    }
  }
  window.ClubUI = {
    team,
    payload,
    restore,
    hero,
    setup,
    list,
    board,
    summary,
    forecast,
    action,
    field,
    reset,
    edit,
  };
})();
