(() => {
  'use strict';
  const M = window.CupModel,
    { teams, by, field, draw, presets, history, historic, run, winner, play, detail, summary } = M;
  const esc = (v) =>
    String(v ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const opt = (v, t, x) => `<option value="${esc(v)}" ${v == x ? 'selected' : ''}>${esc(t)}</option>`;
  const btn = (action, label, v = '', cls = '') =>
    `<button type="button" data-do="${action}" data-v="${esc(v)}" class="${cls}">${label}</button>`;
  const select = (id, title, content) => `<label>${title}<select id="cup-${id}">${content}</select></label>`;
  const norm = (v) =>
    v
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  const key = 'heritage.cup.1';
  function load(k, f) {
    try {
      return JSON.parse(localStorage.getItem(key + k)) || f;
    } catch {
      return f;
    }
  }
  let saved = load('.saves', []),
    undo = [],
    root,
    s,
    d,
    tab = 'play',
    draft,
    projection,
    busy = 0,
    dialog,
    timer,
    notice = '';
  const shared =
    new URLSearchParams(location.hash.slice(1)).get('cup') ||
    new URLSearchParams(location.protocol === 'file:' ? location.hash.split('?')[1] : location.search).get(
      'cup',
    );
  const fresh = () =>
    draw({ key: 'custom', codes: field('custom', 16), host: '', coach: '', name: 'Cúp của tôi', chaos: 25 });
  s = load('', null) || fresh();
  const clubs=window.ClubUI;
  function ensureValidClubState(st){
    if(!st||!Array.isArray(st.codes)||!st.codes.length)return null;
    const cBy=window.ClubCup?.by||{};
    const fallbackConf=window.ClubCup?.presets?.[st.k]?.[1]||'UEFA';
    for(const cid of st.codes){
      if(!cBy[cid]){
        cBy[cid]={
          id:cid,
          name:'CLB #'+String(cid).replace(/^c/,''),
          shortName:String(cid).replace(/^c/,'').slice(0,3).toUpperCase(),
          logo:cid.startsWith('c')?`https://a.espncdn.com/i/teamlogos/soccer/500/${cid.slice(1)}.png`:'',
          countryCode:fallbackConf==='CONMEBOL'?'URU':fallbackConf==='AFC'?'KSA':'ENG',
          confederation:fallbackConf,
          afcRegion:fallbackConf==='AFC'?'WEST':null,
          league:st.name||'Cúp CLB',
          rank:null,
          rating:1420,
          stars:3.5,
          defaultCups:st.k?[st.k]:[],
          titles:0,
        };
      }
    }
    return st;
  }
  saved=saved.filter(entry=>entry?.state&&(entry.state.club?ensureValidClubState(entry.state):Array.isArray(entry.state.codes)));
  let clubState=ensureValidClubState(load('.clubs',null)), clubMode=!!clubState&&load('.mode','')==='club'&&!shared;
  if (clubs.payload) {
    try {clubState=ensureValidClubState(clubs.restore());clubMode=!!clubState}
    catch {notice='Không thể mở liên kết giải CLB.'}
  }
  if(clubState){
    try{clubs.edit(clubState)}catch{clubState=null;clubMode=false}
  }
  function switchMode(enabled){
    clubMode=enabled;
    write('.mode',enabled?'club':'national');
  }
  function clubContext(){
    return {render,clubMatch,clubPreview,clubDetails,clubWatch,setup:tab==='setup',note(msg){
      note(msg);
      const info=root.querySelector('#cl-status');
      if(info)info.textContent=msg;
    },begin(state){
      switchMode(true);clubs.edit(state);tab='play';this.update(state);showSchedule();
    },update(state,auto=false){
      clubState=state;
      if(clubMode)write('.mode','club');
      if(clubs.payload && window.__gameMode==='simulator')window.__kitRouter.setSubParams('quiz',{tab},true);
      write('.clubs',state);
      if(auto){
        let count=0;
        const entries=[{state:structuredClone(state),time:new Date().toLocaleString('vi-VN'),auto:true},...saved].filter(x=>!x.auto||++count<=15);
        if(write('.saves',entries))saved=entries;
      }
      render();
    }};
  }
  const modeButtons=()=>`<div class="cp-line cl-mode">${btn('mode','Đội tuyển Quốc gia','national',clubMode?'':'on')}${btn('mode','Câu lạc bộ','club',clubMode?'on':'')}</div>`;
  // Two Vietnamese roster entries formerly referred to the same player.
  function migrateXI(state) {
    for (const { plan } of Object.values(state?.results || {})) {
      if (plan?.c !== 'VIE' || !plan.national || plan.rosterVersion) continue;
      const used = new Set();
      const pool = M.squad('VIE');
      const remap = (id) => {
        let n = id === 44 ? 23 : id > 44 ? id - 1 : id;
        if (used.has(n)) n = pool.findIndex((p) => p.pos === 'DF' && !used.has(p.id));
        used.add(n);
        return n;
      };
      plan.xi = plan.xi.map(remap);
      for (const change of plan.subs) change[2] = remap(change[2]);
      plan.rosterVersion = 2;
    }
  }
  migrateXI(s);
  for (const entry of saved) if(!entry.state.club)migrateXI(entry.state);
  function write(k, v) {
    try {
      localStorage.setItem(key + k, JSON.stringify(v));
      window.FHGuest?.save(key+k);
      return true;
    } catch {
      notice = 'Không lưu được trên trình duyệt này.';
      return false;
    }
  }
  const name = (c) => window.ClubCup.by[c]?.name || (s.year ? history(s.year).names[c] || c : by[c]?.name || c);
  const team = (c, coach = s.coach) =>
    window.ClubCup.by[c]?clubs.team(c):c
      ? `<span data-squad="${esc(c)}" class="cp-team${coach === c ? ' cp-managed' : ''}"${coach === c ? ' title="Đội bạn dẫn dắt"' : ''}>${by[c] ? `<img loading="lazy" src="assets/fifa/flags/${c}.webp" alt="">` : ''}${esc(name(c))}</span>`
      : '—';
  const score = (r) =>
    r ? `${r.x} – ${r.y}${r.p ? ' · LL ' + r.p.join('–') : r.ft != null ? ' HP' : ''}` : '– : –';
  const line = (m) => (m ? name(m.a) + ' ' + score(m.r) + ' ' + name(m.b) : '—');
  const tabs = {
    play: 'Lịch đấu',
    setup: 'Tạo giải',
    career: 'Sự nghiệp HLV',
    past: 'Viết lại lịch sử',
    odds: 'Xác suất',
    end: 'Tổng kết',
    save: 'Kho giải',
  };
  function commit(fn, mode = 'view', page = 'play') {
    undo.push(JSON.stringify(s));
    if (undo.length > 35) undo.shift();
    fn();
    projection = null;
    busy++;
    tab = page;
    d = run(s, mode);
    if (mode === 'view') s.results = d.results;
    if (
      d.podium[0] &&
      Object.keys(s.results).length &&
      (['all', 'coach', 'ko', 'fill'].includes(mode) || (!s.year && page === 'end'))
    ) {
      const recent = [
        { state: structuredClone(s), time: new Date().toLocaleString('vi-VN') + ' · Tự lưu', auto: true },
        ...saved,
      ];
      let count = 0;
      saved = recent.filter((x) => !x.auto || ++count <= 15);
      write('.saves', saved);
    }
    write('', s);
    render();
  }
  function chaos(v) {
    return `<div class="cp-line ${tab==='setup'?'cl-chaos':''}">${[
      ['Thực tế', 0],
      ['Cân bằng', 50],
      ['Hỗn loạn', 100],
    ]
      .map(([t, n]) => btn('level', t, n, v === n ? 'on' : ''))
      .join('')}
 <label><input type="range" min="0" max="100" value="${v}" id="cup-chaos" aria-label="Mức độ bất ngờ"> <output>${v}%</output></label></div>`;
  }
  function official(key) {
    const wc = key === 'wc';
    const ed = wc ? window.WC_ARCHIVE_DATA[0] : window.CONTINENTAL_ARCHIVE_DATA?.[key]?.editions[0];
    if (!ed) return null;
    const data = wc ? window.WC_MATCHES_DETAILS[ed.year] : window.CONTINENTAL_MATCHES_DETAILS[key][ed.key];
    const groups = data.groupList.map((b) => b.rows.map((row) => row[0]));
    return { groups, year: ed.year, host: ed.hostCodes[0] };
  }
  function seedPanel(pools, coach = s.coach) {
    return `<div class="seed-grid">${pools.map((pot, i) => `<div><h4>Pot ${i + 1}</h4>${pot.map((c) => `<div>${team(c, coach)} <small>${esc(by[c]?.confed)} · ${M.stars(c).toLocaleString('vi-VN')} ★</small></div>`).join('')}</div>`).join('')}</div>`;
  }
  function strengthStars(c) {
    const n = M.stars(c);
    const label = n.toLocaleString('vi-VN') + ' / 5 sao';
    return `<span class="cp-stars" role="img" aria-label="${label}" title="${label} · Hạng FIFA và phong độ 5 trận gần nhất"><span style="--rating:${20*n}%">★★★★★</span> ${n.toLocaleString('vi-VN')}</span>`;
  }
  function setup() {
    draft ??= s.year ? fresh() : structuredClone(s);
    const a = draft;
    a.count ??= a.codes.length;
    const region = presets[a.key]?.[2];
    const sizes = [8,16,24,32,48].filter(n => n <= M.eligibleTeams(a.key,n).length);
    if (region && !sizes.includes(a.count)) a.count = presets[a.key][1];
    const eligible = M.eligibleTeams(a.key,a.count);
    const rule = M.guestRule(a.key,a.count);
    const guest = c => rule && by[c]?.confed !== region;
    if (region) {
      a.codes = M.fillSlots(a.key,a.count,[a.coach,a.host,...a.codes]);
      if (!a.codes.includes(a.host)) a.host='';
      if (!a.codes.includes(a.coach)) a.coach='';
    }
    const options = (c, text) =>
      opt('', text, c) + eligible.map((t) => opt(t.code, t.name + ' · ' + t.code + (guest(t.code) ? ' · Khách mời' : ''), c)).join('');
    const original = official(a.key);
    const confeds = [...new Set(eligible.map(t => t.confed))];
    return `<section class="cl-setup cp-national"><h3>Thiết lập giải đấu</h3>${modeButtons()}
      <div class="cl-cups">${Object.entries(presets).map(([k, [title, count, conf]]) =>
        btn('preset', `<small>${conf || 'Thế giới'} · ${k==='custom'?'Tùy chỉnh':count+' đội'}</small>${title}`, k, a.key===k?'on':'')
      ).join('')}</div>
      <div class="cp-line cl-config">
        <label>Tên giải<input id="cup-name" maxlength="55" value="${esc(a.name)}"></label>
        ${select('size', 'Số đội', sizes.map(n=>opt(n,n,a.count)).join(''))}
        ${select('host', 'Chủ nhà', options(a.host, 'Sân trung lập'))}
        ${select('coach', 'Đội tuyển bạn dẫn dắt', options(a.coach, 'Không dẫn dắt · Tự mô phỏng'))}
      </div>
      <div class="cl-rule">4 nhóm hạt giống theo hạng FIFA · Chủ nhà ở bảng A.
        ${rule?`<div>${presets[a.key][0]} ${rule.year} · ${a.count-rule.slots} đội ${region} + ${rule.slots} khách mời ${rule.from||'ngoài khu vực'} · <b id="cup-guests"></b></div>`:''}
        ${a.key==='wc'?'<div id="cup-limits" role="status"></div>':''}
      </div>
      ${chaos(a.chaos)}
      <div class="cl-toolbar"><strong id="cup-count"></strong><div class="cp-line">
        ${original?btn('original','Dùng bảng gốc '+original.year):''}
        ${btn('create','Bốc thăm & bắt đầu →','','gold')}
      </div></div>
      <div class="cp-line cl-filters">
        <label>Tìm đội tuyển<input type="search" id="cup-find" placeholder="Tên hoặc mã FIFA…"></label>
        ${confeds.length>1?select('confed','Liên đoàn',opt('','Tất cả','')+confeds.map(c=>opt(c,c,'')).join('')):''}
        ${btn('filter','Đã chọn','picked')}${btn('filter','Tất cả '+eligible.length+' đội','all')}
        ${btn('random-fill','🎲 Bổ sung ngẫu nhiên')}${btn('seed','Bổ sung theo BXH')}${btn('clear','Bỏ chọn tất cả')}
      </div>
      <div class="cp-pool" data-filter="all">${eligible.map(t=>`
        <div class="cl-option" data-v="${t.code}" data-confed="${t.confed}" data-q="${esc(norm(t.name+' '+t.nameEn+' '+t.code))}">
          <button type="button" class="cl-pick" data-do="pick" data-v="${t.code}">
            <img loading="lazy" src="assets/fifa/flags/${t.code}.webp" alt="">
            <span><strong>${esc(t.name)}</strong><small>#${t.rank} · ${t.code} · ${t.confed}${guest(t.code)?' · Khách mời':''}</small>${strengthStars(t.code)}</span>
          </button>
          <div>${btn('roster','Xem đội hình',t.code)}${btn('manage-team','Dẫn dắt',t.code)}</div>
        </div>`).join('')}
      </div>
      <div id="seed-preview"></div>
    </section>`;
  }
  function syncPool() {
    const a = draft,
      box = root.querySelector('.cp-pool'),
      q = norm(root.querySelector('#cup-find').value);
    const confed = root.querySelector('#cup-confed')?.value;
    for(const button of root.querySelectorAll('[data-do="filter"]')){
      const on = button.dataset.v === box.dataset.filter;
      button.classList.toggle('on',on);
      button.setAttribute('aria-pressed',on);
    }
    for (const b of box.children) {
      const active = a.codes.includes(b.dataset.v);
      const managed = a.coach === b.dataset.v;
      b.classList.toggle('cl-mine',managed);
      const manager=b.querySelector('[data-do="manage-team"]');
      manager.textContent=managed?'Đang dẫn dắt':'Dẫn dắt';
      manager.setAttribute('aria-pressed',managed);
      b.firstElementChild.title = a.coach === b.dataset.v ? 'Đội bạn dẫn dắt' : '';
      b.firstElementChild.classList.toggle('on', active);
      b.firstElementChild.setAttribute('aria-pressed', active);
      b.hidden = (confed && confed!==b.dataset.confed) || !b.dataset.q.includes(q) || (box.dataset.filter === 'picked' && !active);
    }
    root.querySelector('[data-do="random-fill"]').textContent=a.codes.length===size()?'🎲 Chọn lại ngẫu nhiên':'🎲 Bổ sung ngẫu nhiên';
    root.querySelector('#seed-preview').innerHTML =
      a.codes.length === size()
        ? `<h3 style="margin-top:28px">4 nhóm hạt giống</h3><p>World Cup 2026 dùng pot khi bốc thăm và các đội thắng play-off. Giải tùy chỉnh ưu tiên chủ nhà, sau đó theo điểm FIFA.</p>${seedPanel(M.pots(a), a.coach)}`
        : '';
    if(a.key==='wc'){
      const warning=M.wcLimit(a.codes,size()/4);
      root.querySelector('#cup-limits').textContent=warning||'Mỗi bảng tối đa 2 đội UEFA và 1 đội từ mỗi liên đoàn khác.';
    }
    const guestCount = root.querySelector('#cup-guests');
    if (guestCount) {
      const added = a.codes.filter(c => by[c].confed !== presets[a.key][2]).length;
      guestCount.textContent = 'Khách mời đã chọn · ' + added + '/' + M.guestRule(a.key,size()).slots;
    }
    root.querySelector('#cup-count').textContent = 'Đã chọn '+a.codes.length+'/'+size()+' đội tuyển';
  }
  const size = () => +root.querySelector('#cup-size').value;
  function include(c) {
    if (!c || draft.codes.includes(c)) return;
    const priority = [draft.coach,draft.host].filter(Boolean);
    draft.codes = M.fillSlots(draft.key,size(),[...priority,...draft.codes]);
  }
  function past() {
    return `<section><h3>Thay đổi một khoảnh khắc World Cup</h3>
 <p>Chọn năm rồi mở một trận và sửa tỷ số. Các cặp đấu thay đổi sẽ được mô phỏng lại. Bảng xếp hạng dùng điểm, hiệu số và bàn thắng. Trận đá lại ở vòng loại trực tiếp sẽ được bỏ qua nếu đã có đội thắng.</p>
 <div class="cp-grid">${window.WC_ARCHIVE_DATA.map((w) => `<button class="cp-ed" data-do="year" data-v="${w.year}"><b>${w.year}</b> ${esc(w.host)}<small>🏆 ${esc(w.podium[0][1])} · ${w.teams} đội</small></button>`).join('')}</div></section>`;
  }
  function match(m) {
    const w = winner(m.r);
    return `<button class="cp-match" data-side-a="${esc(m.a)}" data-side-b="${esc(m.b)}" data-do="match" data-v="${m.id}">
 <span class="${w === m.a ? 'win' : ''}">${team(m.a)}</span>
 <b>${m.r?.lock ? '🔒 ' : ''}${score(m.r)}</b>
 <span class="${w === m.b ? 'win' : ''}">${team(m.b)}</span>
 ${s.year ? `<small>${m.r?.real ? 'Gốc' : 'Giả lập'} · ${score(m.real)}</small>` : ''}</button>`;
  }
  function board() {
    const next = d.matches.find((m) => m.id === d.pending);
    const side = c => `<div class="cp-fixture-team">${team(c)}${strengthStars(c)}</div>`;
    const actions = s.coach
      ? next ? `<div class="cp-next">
          <small>${esc(next.label)} · Trận tiếp theo</small>
          <div>${side(next.a)}<b>VS</b>${side(next.b)}</div>
          ${btn('match', 'Chọn chiến thuật & thi đấu →', next.id, 'gold')}
        </div>` : `<div class="cp-line">${team(s.coach)}${d.podium[0] ? 'Giải đã kết thúc' : btn('fill', 'Tiếp tục giải', '', 'gold')}</div>`
      : `<div class="cp-line">${!s.year ? btn('groups', 'Mô phỏng vòng bảng') + btn('ko', 'Mô phỏng knockout') : ''}
        ${btn('all', '⚡ Mô phỏng cả giải', '', 'gold')}${btn('fill', 'Chơi các trận còn trống')}</div>`;
    return `<section class="cp-dashboard">${s.year ? `<p>🏆 Vô địch gốc · ${team(run(historic(s.year)).podium[0])} &nbsp; → &nbsp; Kịch bản của bạn · ${team(d.podium[0])}</p>` : ''}
 ${d.podium[0] ? `<button class="cp-cup" data-do="tab" data-v="end">🏆 ${team(d.podium[0])} · Xem tổng kết →</button>` : ''}
 ${!d.podium[0] || s.year ? actions : ''}
 <div class="cp-settings"><div><strong>Mức độ bất ngờ</strong>${chaos(s.chaos)}</div>
 <div class="cp-line">${btn('reset', s.year ? 'Khôi phục lịch sử' : 'Làm lại')}${!s.year ? btn('draw', 'Bốc thăm lại') : ''}</div></div>
 ${!s.year && s.pots ? `<details><summary>4 pot · Xem hạt giống</summary>${seedPanel(s.pots)}</details>` : ''}
 <small>${s.coach?'Khi đội bạn đá xong, các trận còn lại cùng lượt sẽ được mô phỏng.':s.year ? 'Mở một trận để viết lại kết quả.' : 'Mở một trận để xem trực tiếp, xem lại hoặc khóa kết quả.'}</small></section>

 ${
   d.blocks.some((b) => b.n)
     ? `<h3>Nhánh đấu</h3><div class="cp-line cp-round-tabs" role="group" aria-label="Chọn vòng đấu"></div><div class="cp-bracket">${d.blocks
         .filter(b=>b.n&&b.n!==3)
         .map(b=>`<section><h4>${b.label}</h4>${b.list.map(match).join('')}${b.n===2?d.blocks.filter(t=>t.n===3).map(t=>`<div class="bronze-game"><h4>${t.label}</h4>${t.list.map(match).join('')}</div>`).join(''):''}</section>`)
         .join('')}</div>`
     : ''
 }
 <div class="cp-groups">${d.blocks
   .filter((b) => !b.n)
   .map(
     (b) => `<section><h3>${esc(b.label)}</h3>
 <table><thead><tr><th>Đội tuyển</th><th>Tr</th><th>T</th><th>H</th><th>B</th><th>HS</th><th>Đ</th></tr></thead>
 <tbody>${b.rows.map((t) => `<tr><td>${team(t.c)}</td><td>${t.n}</td><td>${t.w}</td><td>${t.d}</td><td>${t.n - t.w - t.d}</td><td>${t.gd}</td><td><b>${t.pt}</b></td></tr>`).join('')}</tbody></table>
 ${b.list.map(match).join('')}</section>`,
   )
   .join('')}</div>`;
  }
  function forecast() {
    return `<section><h3>Xác suất đi tiếp</h3><p>Giữ các trận đã có tỷ số, mô phỏng những trận còn lại. Để dự báo từ đầu, hãy làm lại giải trước khi chạy.</p>
 <div class="cp-line">${[100, 1000, 10000].map((n) => btn('project', n.toLocaleString('vi') + ' lượt', n)).join('')}</div>
 <div id="cup-projection">${projection || ''}</div></section>`;
  }
  async function project(n) {
    const id = ++busy,
      box = root.querySelector('#cup-projection'),
      counts = Object.fromEntries(s.codes.map((c) => [c, [0, 0, 0, 0]]));
    if (d.matches.every((m) => m.r))
      return (box.textContent = 'Giải đã đủ kết quả. Hãy làm lại hoặc tạo giải mới để dự báo.');
    for (let i = 0; i < n; i++) {
      if (i % 100 === 0) {
        box.textContent = 'Đang tính… ' + i + ' / ' + n;
        await new Promise((r) => setTimeout(r, 0));
        if (id !== busy || !box.isConnected) return;
      }
      const res = run(s, 'odds');
      for (const m of res.matches) {
        const j = [8, 4, 2].indexOf(m.n);
        if (j >= 0) {
          counts[m.a][j]++;
          counts[m.b][j]++;
        }
      }
      counts[res.podium[0]][3]++;
    }
    const rows = Object.entries(counts).sort((a, b) => b[1][3] - a[1][3] || b[1][2] - a[1][2]);
    projection =
      box.innerHTML = `<p>${n} lượt · Ước tính giả lập</p><table><tr><th>Đội</th><th>TK</th><th>BK</th><th>CK</th><th>Cúp</th></tr>
 ${rows.map(([c, row]) => `<tr><td>${team(c)}</td>${row.map((x) => `<td style="background:linear-gradient(90deg,#16b98133 ${(100 * x) / n}%,transparent 0)">${((100 * x) / n).toFixed(1)}%</td>`).join('')}</tr>`).join('')}</table>`;
  }
  function awardText([t, p, k, u]) {
    return (
      t +
      ' · ' +
      (p && p[k] ? p.name + ' (' + p.c + ') · ' + (k === 'rating' ? p[k].toFixed(2) : p[k]) + ' ' + u : '—')
    );
  }
  function emptyCup(archive,current=archive&&clubMode&&clubState?clubState:s) {
    const played = current.club?window.ClubCup.count(current):d.matches.filter(m => m.r).length;
    const icon = archive
      ? '<path d="M4 13h21l7 8h27v30H4z" fill="#244365"/><path d="M12 31h51l-7 20H4z" fill="#ffc957"/><path d="M35 9v17m-7-7 7 7 7-7"/>'
      : '<path d="M11 51V34h10v17zm16 0V12h10v39zm16 0V23h10v28z" fill="#ffc957"/>';
    return `<section class="cp-blank">
      <svg width="84" height="80" viewBox="0 0 68 64" fill="none" stroke="#ffda86" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icon}</svg>
      <h3>${archive ? 'Kho giải đang trống' : 'Giải đấu chưa kết thúc'}</h3>
      <p>${archive ? 'Lưu tiến trình trên thiết bị này để tiếp tục chơi bất cứ lúc nào.' : 'Hoàn thành giải để xem thứ hạng, trận nổi bật và danh hiệu cá nhân.'}</p>
      <div><strong>${esc(current.name)}</strong><small>${current.codes.length} đội · ${played} trận đã đấu</small></div>
      ${archive ? btn('save', '+ Lưu bản hiện tại', '', 'gold') : btn('tab', 'Đến lịch đấu →', 'play', 'gold')}
    </section>`;
  }
  function end(){return finals(s,d)}
  function finals(s,d) {
    if (!d.podium[0]) return emptyCup(false,s);
    const affiliation=c=>s.club?name(c):c;
    const z = summary(s, d);
    const original = s.year && run(historic(s.year)).podium[0];
    const comparison = !original
      ? ''
      : `<section><h3>World Cup ${s.year} · Lịch sử và giả lập</h3>
 <p>Vô địch gốc · ${team(original)} &nbsp; → &nbsp; ${team(d.podium[0])}</p>
 ${[...new Set([original, d.podium[0]])]
   .map((c) => {
     const titles = window.WC_ARCHIVE_DATA.filter((w) => w.podium[0][0] === c).length;
     return `<p>${team(c)} · Tổng số cúp trong kho lịch sử <b>${titles} → ${titles - Number(c === original) + Number(c === d.podium[0])}</b></p>`;
   })
   .join('')}</section>`;
    const highlight = (title, m) => {
      if(!m)return '';
      const content=`<small>${title} ↗</small><span>${team(m.a)}<b>${score(m.r)}</b>${team(m.b)}</span>`;
      return s.club ? `<button type="button" class="cp-highlight" data-cl="fixture" data-v="${m.id}">${content}</button>` : btn('match',content,m.id,'cp-highlight');
    };
    const final=s.club?s.rounds.at(-1).ties[0]:null;
    const labels=s.club?['Á quân','Bán kết','Bán kết']:['Á quân','Hạng ba','Hạng tư'];
    const awards = z.awards.map(([title, p, key, unit]) => `<article>
      <b>${esc(title)}</b>
      ${p?.[key] ? `<strong>${esc(p.name)}</strong><small>${esc(affiliation(p.c))} · ${key === 'rating' ? p[key].toFixed(2) : p[key]} ${unit}</small>` : '<small>Chưa có dữ liệu</small>'}
    </article>`).join('');
    return `<section class="cp-finals">
      <div class="cp-crown">
        <svg width="90" height="96" viewBox="0 0 90 96" aria-hidden="true">
          <g fill="none" stroke="#ffc348" stroke-width="5"><path d="M24 18H5Q5 45 30 46M66 18H85Q85 45 60 46M45 56V76"/></g>
          <path fill="#ffc348" d="M19 9H71Q70 61 45 61T19 9M34 73H56L63 80H27Z"/>
          <path fill="#ffe39b" d="M19 9H45V61Q20 61 19 9M24 81H66V87H24Z"/>
          <path fill="#965711" d="M45 19l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z"/>
        </svg>
        <div><small>NHÀ VÔ ĐỊCH</small><h2>${team(d.podium[0])}</h2>${esc(s.name)}</div>
      </div>
      <div class="cp-ranks">${d.podium.slice(1).map((c,i)=>c ? `<div><b>${s.club&&i>0?'—':'0'+(i+2)}</b><small>${labels[i]}</small>${team(c)}</div>` : '').join('')}</div>
      <div class="cp-totals">${[[s.codes.length,s.club?'Câu lạc bộ':'Đội tuyển'],[d.matches.filter(m=>m.r).length,'Trận đấu'],[z.total,'Bàn thắng'],[z.avg,'Bàn/trận']].map(([n,label])=>`<div><strong>${n}</strong><small>${label}</small></div>`).join('')}</div>
    </section>
    ${comparison}
    <div class="cp-highlights">${highlight('Trận nhiều bàn thắng nhất', z.top)}${highlight(s.club?'Bất ngờ lớn nhất theo sức mạnh':'Bất ngờ lớn nhất theo hạng FIFA', z.shock)}
    ${final?highlight(final.games.length===2?'Chung kết · Tổng hai lượt':'Chung kết',{id:'k:'+(s.rounds.length-1)+':0:'+(final.games.length-1),a:final.a,b:final.b,r:{x:final.total[0],y:final.total[1],p:final.pens,ft:final.extra?0:null}}):''}</div>
    ${z.sim
     ? `<section><h3>Danh hiệu cá nhân · ${z.sim} trận giả lập</h3><div class="cp-honors">${awards}</div></section>
 <section><h3>Đội hình tiêu biểu · 4-3-3</h3><div class="cp-pitch">${['FW', 'MF', 'DF', 'GK']
   .map(
     (pos) =>
       `<div>${z.xi
         .filter((p) => p.pos === pos)
         .map((p) => `<span>${esc(p.name)}<small>${esc(affiliation(p.c))} · ${p.rating.toFixed(1)}</small></span>`)
         .join('')}</div>`,
   )
   .join('')}</div></section>`
     : '<section>Chưa có trận giả lập để chấm điểm cá nhân.</section>'
 }`;
  }
  function shelf() {
    if (!saved.length) return emptyCup(true);
    const cards = saved.map(({ state, time, auto }, i) => {
      const teamName = (code) => esc((state.club && window.ClubCup.by[code]?.name) || (state.year && history(state.year).names[code]) || by[code]?.name || code);
      const champion = state.club?state.champion:run(state).podium[0];
      const count = state.club?window.ClubCup.count(state):Object.values(state.results || {}).filter(Boolean).length;
      return `<article class="cp-snapshot">
        <div class="cp-stamp"><input type="checkbox" data-snapshot="${i}" aria-label="Chọn ${esc(state.name)} · ${esc(time)}"><span class="${auto ? 'auto' : ''}">${auto ? 'Tự lưu' : 'Thủ công'}</span>
          <time>${esc(time.replace(/ · Tự lưu$/, ''))}</time></div>
        <h4>${esc(state.name)}</h4>
        <div class="cp-facts"><span><b>${state.codes.length}</b> đội</span><span><b>${count}</b> trận đã đấu</span></div>
        <p>${state.club?'CLB · '+window.ClubCup.formats[state.f]+(state.coach?' · HLV '+teamName(state.coach):''):state.coach ? 'Dẫn dắt · ' + teamName(state.coach) : state.host ? 'Chủ nhà · ' + teamName(state.host) : 'Sân trung lập'}</p>
        ${champion ? `<div class="cp-saved-champion">🏆 Vô địch <span class="cp-team">${by[champion] ? `<img loading="lazy" src="assets/fifa/flags/${esc(champion)}.webp" alt="">` : ''}${teamName(champion)}</span></div>` : ''}
        <div class="cp-actions">${btn('load', 'Tiếp tục →', i)}${btn('remove', 'Xóa', i)}</div>
      </article>`;
    });
    return `<section class="cp-shelf">
      <div class="cp-shelf-head"><div><h3>Kho giải</h3><small>${saved.length} bản lưu trên thiết bị này</small></div>
        ${btn('save', '+ Lưu bản hiện tại', '', 'gold')}</div>
      <div class="cp-line cp-bulk">
        <label><input type="checkbox" id="cp-select-all"> Chọn tất cả</label>
        <button type="button" data-do="remove-picked" disabled>Xóa đã chọn (0)</button>
        <button type="button" data-do="remove-all">Xóa tất cả</button>
      </div>
      <div class="cp-snapshots">${cards.join('')}</div>
    </section>`;
  }
  function readTab(){
    const k=new URLSearchParams(location.hash.startsWith('#?')?location.hash.slice(2):location.search).get('tab');
    return Object.hasOwn(tabs,k)?k:'play';
  }
  function render() {
    if(window.__gameMode==='simulator'&&tab!==readTab())window.__kitRouter.setSubParams('quiz',{tab},true);
    d = run(s);
    const clubView=clubMode&&tab!=='career'&&tab!=='past';
    const body=clubView&&tab==='setup'?()=>`<section class="cl-setup"><h3>Thiết lập giải đấu</h3>${modeButtons()}${clubs.setup()}</section>`:
      clubView&&clubState?({play:()=>clubs.board(clubState),odds:()=>clubs.forecast(clubState),end:()=>finals(clubState,clubs.summary(clubState)),save:shelf})[tab]:
      ({play:board,setup,past,odds:forecast,end,save:shelf,career:()=>'<div id="coach-career"></div>'})[tab];
    root.innerHTML = `<div class="cp-hero">${clubView&&clubState?clubs.hero(clubState):clubView&&tab==='setup'?'<small>GIẢ LẬP GIẢI ĐẤU</small><h2>Câu lạc bộ</h2>':`<small>FOOTBALL HERITAGE &nbsp; / &nbsp; GIẢ LẬP NHÁNH ĐẤU</small>
 <h2>${esc(s.name)}</h2><div class="cp-line">${s.codes.length} đội · ${s.host ? 'Chủ nhà ' + esc(name(s.host)) : 'Sân trung lập'} · ${d.matches.filter((m) => m.r).length} trận đã đấu
 ${undo.length ? btn('undo', '↶ Hoàn tác') : ''}${btn('save', 'Lưu')}${btn('share', 'Chia sẻ')}${btn('png', 'Tải PNG')}</div>`}</div>
 <nav class="cp-line">${Object.entries(tabs)
   .map(([k, t]) => `<a class="cup-tab ${k===tab?'on':''}" ${k===tab?'aria-current="page"':''} href="${location.protocol==='file:'?'#':''}?view=simulator&tab=${k}" data-do="tab" data-v="${k}">${t}</a>`)
   .join('')}</nav>
 <div role="status" id="cup-note">${esc(notice)}</div>
 ${body()}
`;
    if(clubView && clubState?.coach)for(const el of root.querySelectorAll('[data-club]')){
      if(el.dataset.club===clubState.coach)el.classList.add('cp-managed');
    }
    for (const el of root.querySelectorAll('.cl-team[data-club], [data-squad]')) {
      const code=el.dataset.club || el.dataset.squad;
      const historical = s.year && !clubView && tab!=='setup' && history(s.year).names[code];
      if (!window.ClubCup.by[code] && !by[code] && !historical) continue;
      el.tabIndex=0;
      el.setAttribute('role','button');
      el.title='Xem đội hình · '+name(code);
      el.setAttribute('aria-label',el.title);
      el.onkeydown=e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();el.click()}
      };
      el.onclick=e=>{
        e.preventDefault();
        e.stopPropagation();
        if (window.ClubCup.by[code]) return clubPreview(code);
        if(historical){
          const list=M.roster(s.year,code).filter(p=>!p.name.startsWith(code+' · '));
          modal(`<h2>${esc(historical)} · ${s.year}</h2><h3>Đội hình giả lập</h3>${list.map(p=>`<p>${badge(p)} ${esc(p.name)}</p>`).join('')||'Chưa có danh sách cầu thủ cho kỳ này.'}`);
          return;
        }
        const plan=Object.values(s.results||{}).findLast(r=>r.plan?.c===code)?.plan;
        const side=plan?.national && M.validPlan(plan) ? {players:plan.xi.map(j=>M.squad(code)[j])}:null;
        modal('<div class="cp-scout">'+opponentPitch(code,s.tactics?.[code]||0,side)+'</div>');
        Collection.observe(dialog);
      };
    }
    window.connectBracket(root.querySelector('.cp-bracket'),'cup');
    notice = '';
    if (tab === 'career') {
      root.querySelector('.cp-hero').innerHTML =
        '<small>GIẢ LẬP NHÁNH ĐẤU</small><h2>Sự nghiệp HLV</h2><p>Tự động lưu trên thiết bị · Tiến trình độc lập với giải đấu đơn</p>';

      window.CoachCareer.mount(root.querySelector('#coach-career'),(r,ctx,replay)=>live(r,window.fixtureTitle(r.title)+' · '+r.day,null,false,ctx,replay));
    }
    if (tab === 'setup') clubMode?clubs.list(root):syncPool();
  }

  function close() {
    clearInterval(timer);
    dialog?.close();
    dialog?.remove();
    dialog = null;
  }
  function modal(html) {
    close();
    dialog = document.createElement('dialog');
    dialog.className = 'cup cp-dialog';
    dialog.innerHTML = html;
    dialog.onclick = (e) => {
      if (e.target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) close();
    };
    dialog.oncancel = close;
    document.body.append(dialog);
    dialog.showModal();
  }
  const roleNames = {
    GK: 'Thủ môn',
    DF: 'Hậu vệ',
    CB: 'Trung vệ',
    LB: 'Hậu vệ trái',
    RB: 'Hậu vệ phải',
    LWB: 'Hậu vệ biên trái',
    RWB: 'Hậu vệ biên phải',
    MF: 'Tiền vệ',
    DM: 'Tiền vệ phòng ngự',
    CM: 'Tiền vệ trung tâm',
    AM: 'Tiền vệ công',
    LM: 'Tiền vệ trái',
    RM: 'Tiền vệ phải',
    FW: 'Tiền đạo',
    LW: 'Tiền đạo cánh trái',
    RW: 'Tiền đạo cánh phải',
    CF: 'Trung phong',
    ST: 'Tiền đạo cắm',
    SS: 'Hộ công',
  };
  const badge = (p) => `<b title="${roleNames[p.role || p.pos]}">${p.role || p.pos}</b>`;
  function sourceNote(c) {
    if(window.ClubCup.by[c]){
      const pool=M.squad(c),missing=pool.filter(p=>p.generated).length;
      return `<small class="cp-source">${pool.length-missing} cầu thủ có dữ liệu${missing?' · '+missing+' vị trí mô phỏng':''}</small>`;
    }
    const data = window.CUP_NATIONAL[c];
    return `<small class="cp-source">Vị trí sở trường · <a target="_blank" rel="noopener" href="${esc(data.source)}">National Football Teams ${data.year}</a>${data.month ? ` · <a target="_blank" rel="noopener" href="${esc(data.wiki)}#Current_squad">● Trùng danh sách triệu tập ${data.month.split('-').reverse().join('/')}</a>` : ' · Chưa xác minh đợt triệu tập gần nhất'}</small>`;
  }
  function avatar(p, t = 0, seed = 0) {
    const energy = p.j == null ? 100 : M.stamina(p, t, seed);
    return `<span class="fh-ring" data-bio="${Collection.tag(p.c, p.id)}" title="${esc(p.name)} · ${energy}% · Xem hồ sơ" style="--energy:${energy}%;--tone:${energy > 55 ? '#59efaf' : energy > 30 ? '#ffca50' : '#ff655c'}">${Collection.face(p.c, p.id)}</span>`;
  }
  function opponentPitch(c, tactic, side, t = 0, seed = 0) {
    const pool = M.squad(c),
      players = side?.players || M.automatic(c, tactic);
    const active = players.slice(0, 11).map((p) => {
      while (p.next && p.off <= t) p = p.next;
      return p;
    });
    const used = new Set(players.filter((p, j) => j < 11 || p.on <= t).map((p) => p.id));
    const bench = pool.filter((p) => !used.has(p.id));
    const shape = M.tacticFor(tactic)[1];
    let start = 0;
    const lines = [1, ...M.formationRows(tactic)]
      .map((n) => {
        const row = active
          .slice(start, start + n)
          .map(
            (p) =>
              `<div class="cp-rival" data-bio="${Collection.tag(c, p.id)}">${avatar(p, t, seed)}${p.off <= t ? '🟥' : badge(p)}<span>${p.hurt <= t ? '🩹 ' : ''}${p.cardAt <= t && p.card === '🟨' ? '🟨 ' : ''}${p.on ? '↑ ' : ''}${esc(p.name)}</span></div>`,
          )
          .join('');
        start += n;
        return '<div>' + row + '</div>';
      })
      .reverse()
      .join('');
    return `<h4>${team(c)} · ${shape} · Giả lập</h4><div class="cp-coaching"><div class="cp-field">${lines}</div>
    <div class="cp-reserves"><h4>Dự bị · ${bench.length}</h4><div>${bench.map((p) => `<div class="cp-spare" data-bio="${Collection.tag(c, p.id)}">${badge(p)} ${esc(p.name)}${p.recent ? ' ●' : ''}</div>`).join('')}</div></div></div>${sourceNote(c)}`;
  }
  function tacticsBoard(box, plan, tactic, liveMode = false, red = [], onSub, side = null, t = 0, seed = 0) {
    const pool = M.squad(plan.c),
      xi = plan.xi.slice(),
      used = new Set(xi);
    for (const [, slot, j] of plan.subs) {
      xi[slot] = j;
      used.add(j);
    }
    const [value, shape, , desc] = M.tacticFor(tactic);
    const positions = M.roles(value);
    let selected = -1;
    function drawBoard() {
      let start = 0;
      const lines = [1, ...M.formationRows(tactic)]
        .map((n) => {
          const row = xi
            .slice(start, start + n)
            .map((id, i) => {
              const slot = start + i,
                p = pool[id],
                out = red.includes(id);
              return `<button type="button" draggable="${!out}" data-slot="${slot}" aria-pressed="${slot === selected}" ${out ? 'disabled' : ''}>
          ${avatar(side?.players.find((x) => x.id === id) || p, t, seed)}${out ? '🟥' : badge(p)}<span>${esc(p.name)}${p.recent ? ' ●' : ''}</span></button>`;
            })
            .join('');
          start += n;
          return `<div>${row}</div>`;
        })
        .reverse()
        .join('');
      const pick = selected < 0 ? null : pool[xi[selected]];
      const bench = pool
        .map((p, j) => ({ p, j }))
        .filter(({ j }) => !used.has(j))
        .sort((a, b) => Number(b.p.pos === positions[selected]) - Number(a.p.pos === positions[selected]));
      box.innerHTML = `<p>${liveMode ? 'Thay người · ' + plan.subs.length + '/5 · ' + shape : desc} · Kéo thả để thay người. Bấm ảnh hoặc tên dự bị để xem hồ sơ.</p>
        <div class="cp-coaching"><div class="cp-field">${lines}</div>
        <div class="cp-reserves"><h4>Ghế dự bị · ${bench.length}</h4>
        <p aria-live="polite">${pick ? 'Đang chọn ' + esc(pick.name) : liveMode ? 'Chọn cầu thủ rời sân rồi chọn người vào.' : 'Chọn một cầu thủ trên sân, sau đó chọn đồng đội để đổi chỗ hoặc chọn dự bị.'}</p>
        <div>${bench.map(({ p, j }) => `<button type="button" draggable="true" data-in="${j}">${badge(p)} <span data-bio="${Collection.tag(plan.c, j)}">${esc(p.name)}</span>${p.recent ? ' ●' : ''} <i>⇄</i></button>`).join('')}</div></div></div>${sourceNote(plan.c)}`;
      Collection.observe(box);
    }
    let drag;
    box.ondragstart = (e) => {
      const b = e.target.closest('[data-slot],[data-in]');
      if (!b || b.disabled) return;
      drag = b.dataset;
      e.dataTransfer.setData('text/plain', b.textContent);
    };
    box.ondragover = (e) => {
      if (drag) e.preventDefault();
    };
    box.ondragend = () => (drag = null);
    box.ondrop = (e) => {
      e.preventDefault();
      const b = e.target.closest('button');
      if (!drag || !b || b.disabled) return;
      const from = drag;
      drag = null;
      if (from.slot != null && b.dataset.slot != null && !liveMode) {
        if (+from.slot > 0 && +b.dataset.slot > 0) {
          selected = +from.slot;
          b.click();
        }
        return;
      }
      const slot = from.slot ?? b.dataset.slot,
        j = from.in ?? b.dataset.in;
      if (slot == null || j == null || red.includes(xi[slot])) return;
      selected = +slot;
      box.querySelector('[data-in="' + j + '"]').click();
    };
    box.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      if (b.dataset.slot != null) {
        const slot = +b.dataset.slot;
        if (selected === slot) selected = -1;
        else if (!liveMode && selected > 0 && slot > 0) {
          [xi[slot], xi[selected]] = [xi[selected], xi[slot]];
          plan.xi = xi.slice();
          selected = -1;
        } else selected = slot;
      } else if (b.dataset.in != null && selected >= 0) {
        const j = +b.dataset.in;
        if ((selected === 0) !== (pool[j].pos === 'GK')) return;
        if (liveMode) return onSub(selected, j);
        used.delete(xi[selected]);
        used.add(j);
        xi[selected] = j;
        plan.xi = xi.slice();
        selected = -1;
      }
      drawBoard();
    };
    drawBoard();
  }
  function approachPicker(value = 0) {
    return `<div class="cp-approach" role="group" aria-label="Xu hướng"><span>Xu hướng</span>${['Phòng thủ','Trung bình','Tấn công'].map((label,i) =>
      `<button type="button" data-approach="${i-1}" aria-pressed="${value === i-1}">${label}</button>`).join('')}</div>`;
  }
  function bindApproach(box, change) {
    const buttons = box.querySelectorAll('[data-approach]');
    for (const button of buttons) button.onclick = () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      change(+button.dataset.approach);
    };
  }
  function historyEditor(m) {
    const sides = [m.a, m.b];
    const selected = winner(m.r) || m.a;
    return `<section class="cp-rewrite">
      <h3>Viết lại kết quả</h3>
      <form>
        <div class="cp-score-edit">
          ${sides.map((c,i) => {
            const field = i ? 'y' : 'x';
            return `<div class="cp-score-side">
              ${team(c)}
              <div class="cp-stepper">
                <button type="button" data-step="-1" aria-label="Giảm bàn thắng của ${esc(name(c))}">−</button>
                <input aria-label="Bàn thắng của ${esc(name(c))}" name="${field}" type="number" inputmode="numeric" required min="0" max="30" value="${m.r?.[field] ?? 0}">
                <button type="button" data-step="1" aria-label="Tăng bàn thắng của ${esc(name(c))}">+</button>
              </div>
            </div>`;
          }).join('<span aria-hidden="true">–</span>')}
        </div>
        ${m.n ? `<fieldset class="cp-tiebreak">
          <legend>Đội thắng luân lưu</legend>
          <div>${sides.map(c => `<label><input type="radio" name="tie" value="${esc(c)}" ${selected===c?'checked':''}>${team(c)}</label>`).join('')}</div>
        </fieldset>` : ''}
        <div class="cp-rewrite-footer">
          ${m.n ? sides.map(c => btn('win',esc(name(c))+' thắng 1–0',c)).join('') : ''}
          <button class="gold" type="submit">Áp dụng kết quả →</button>
        </div>
      </form>
    </section>`;
  }
  function setupEditor(selector,change){
      dialog.classList.add('cp-pregame');
      bindApproach(dialog, change);
      const start = dialog.querySelector('[data-do="live"]');
      start.textContent = '▶ Bắt đầu trận';
      const bar = document.createElement('div');
      bar.className = 'cp-startbar';
      dialog.prepend(bar);
      bar.append(dialog.querySelector('h2'), start);
      const scout = dialog.querySelector('.cp-scout');
      if (scout) {
        const section = selector.closest('section');
        const preview = document.createElement('div');
        preview.className = 'cp-preview';
        preview.append(...scout.querySelectorAll(':scope > :not(summary)'));
        section.append(preview);
        const summary = scout.querySelector('summary');
        const title = summary.textContent;
        scout.ontoggle = () => {
          summary.textContent = scout.open ? 'Quay lại đội hình của bạn' : title;
        };
      }
  }
  function clubPreview(c){
    if(window.FHDatabase?.isHttp && !window.ClubPlayers?.[c.slice(1)] && !window.FHDatabase._checkedClub?.[c]){
      (window.FHDatabase._checkedClub ??= {})[c] = 1;
      window.FHDatabase.ensureClubSquads([c]).then(() => clubPreview(c));
      return;
    }
    const last=tab==='play'&&clubState?.coach===c?Object.values(clubState.managed||{}).at(-1):null;
    const tactic=last?(last.a===c?last.ta:last.tb):0;
    const side=last&&M.validPlan(last.plan)?{players:last.plan.xi.map(j=>M.squad(c)[j])}:null;
    modal(`<div class="cp-scout">${opponentPitch(c,tactic,side)}</div>`);
    Collection.observe(dialog);
  }
  function clubWatch(state,m,replay,finish){
    const r=window.ClubCup.matchRecord(state,m);
    const context={club:true,previous:m.previous,firstLegDiff:m.previous?m.previous[0]-m.previous[1]:0};
    live(r,m.label+' · '+state.name,null,false,null,replay,finish,false,context);
  }
  function clubDetails(state,m,show,play){
    if(m.r){
      clubWatch(state,m,true);
      Collection.observe(dialog);
    }
    else {
      modal(`<small>${esc(m.label)} · ${esc(state.name)}</small>
        <div class="cp-score">${team(m.a)}<strong>VS</strong>${team(m.b)}</div>
        ${m.previous?`<p>Lượt đi · ${m.previous.join('–')}</p>`:''}
        ${[m.a,m.b].map(c=>`<details class="cp-scout"><summary>Xem đội hình · ${esc(name(c))}</summary>${opponentPitch(c,0)}</details>`).join('')}
        <div class="cp-line">${play?btn('start-club',window.ClubCup.nextMatch(state)?'Chọn chiến thuật & thi đấu →':'▶ Xem trực tiếp và mô phỏng lượt này','','gold'):'Chờ hoàn thành lượt đấu hiện tại.'}</div>`);
      Collection.observe(dialog);
      if(play)dialog.querySelector('[data-do=start-club]').onclick=play;
    }
    const toolbar=document.createElement('div');
    toolbar.className='cp-line cl-details';
    if(m.other){
      toolbar.innerHTML=btn('other-leg',m.key.endsWith(':1')?'‹ Xem lượt đi':'Xem lượt về ›');
      toolbar.firstElementChild.onclick=()=>show(m.other);
    }
    if(m.r){
      toolbar.insertAdjacentHTML('beforeend',btn('replay-club','▶ Xem lại trận đấu','','gold'));
      toolbar.lastElementChild.onclick=()=>clubWatch(state,m,false);
    }
    dialog.querySelector('.cp-score').after(toolbar);
  }
  function clubMatch(state,m,finish){
    const c=state.coach,rival=m.a===c?m.b:m.a;
    const previous=Object.values(state.managed||{}).at(-1);
    const tactic=previous?(previous.a===c?previous.ta:previous.tb):0;
    let approach=previous?.approach??0;
    modal(`<h2>${team(m.a)} · ${team(m.b)}</h2>
      <details class="cp-scout"><summary>Xem đội hình đối thủ · ${esc(name(rival))}</summary>${opponentPitch(rival,0)}</details>
      <section><div class="cp-strategy">${select('tactic','Sơ đồ',M.tactics.map(([v,shape,title])=>opt(v,title+' · '+shape,tactic)).join(''))}${approachPicker(approach)}</div><div id="cp-editor"></div></section>
      <div class="cp-line">${btn('live','▶ Bắt đầu trận','','gold')}</div>`);
    const selector=dialog.querySelector('#cup-tactic');
    setupEditor(selector,value=>approach=value);
    const plan={c,national:true,xi:M.chooseXI(c,tactic,previous?.plan.xi||[]),subs:[]};
    if(previous && M.validPlan({...plan,xi:previous.plan.xi}))plan.xi=previous.plan.xi.slice();
    const redraw=()=>tacticsBoard(dialog.querySelector('#cp-editor'),plan,+selector.value);
    selector.onchange=()=>{plan.xi=M.chooseXI(c,+selector.value,plan.xi);redraw()};
    redraw();
    Collection.observe(dialog);
    dialog.querySelector('[data-do=live]').onclick=()=>{
      const cfg={club:true,coach:c,chaos:state.chaos,firstLegDiff:m.firstLegDiff,previous:m.previous,
        host:state.k==='CWC'||(m.knockout&&!m.previous)?'':m.a,
        tactics:{[c]:+selector.value},ratings:{[m.a]:window.ClubCup.by[m.a].rating,[m.b]:window.ClubCup.by[m.b].rating}};
      const r={a:m.a,b:m.b,ta:cfg.tactics[m.a]||0,tb:cfg.tactics[m.b]||0,plan,seed:Math.floor(Math.random()*2147483646)+1};
      M.setApproach(cfg,r,m.knockout,0,approach);
      live(r,m.label+' · '+state.name,null,true,null,false,()=>finish(r),m.knockout,cfg);
    };
  }
  function openMatch(m) {
    if(s.coach&&!m.r&&m.id!==d.pending&&(m.a===s.coach||m.b===s.coach)){
      note('Hãy hoàn thành lượt hiện tại trước.');
      return;
    }
    const own = s.coach && (s.coach === m.a || s.coach === m.b);
    const rival = own ? (s.coach === m.a ? m.b : m.a) : null;
    const manual = !s.coach,
      ko = m.n;
    const finished=m.r&&!m.r.real&&!s.year;
    if(finished){
      live(m.r,m.label+' · '+s.name,m.id,false,null,true);
      dialog.querySelector('.cp-score').insertAdjacentHTML('afterend',`<div class="cp-line cl-details">
        ${btn('live','▶ Xem lại trận đấu','','gold')}
        ${manual?btn('lock',m.r.lock?'Mở khóa':'🔒 Khóa kết quả'):''}
      </div>`);
    } else {
    const head = `<small>${esc(m.label)} · ${esc(s.name)}</small><h2>${team(m.a)} &nbsp; ${score(m.r)} &nbsp; ${team(m.b)}</h2>`;
    modal(
      head +
        `
 ${m.real ? `<p>Trận gốc · ${esc(line(m.real))} ${esc(window.WC_MATCHES_DETAILS[s.year].matches[m.id].n)}</p>` : ''}
 ${rival ? `<details class="cp-scout"><summary>Xem đội hình đối thủ · ${esc(name(rival))}</summary>${opponentPitch(rival, (m.r ? (rival === m.a ? m.r.ta : m.r.tb) : s.tactics[rival]) || 0)}</details>` : ''}
 ${!rival && !s.year ? [m.a, m.b].map((c, i) => `<details class="cp-scout"><summary>Xem đội hình · ${esc(name(c))}</summary>${opponentPitch(c, (i ? m.r?.tb : m.r?.ta) || 0)}</details>`).join('') : ''}
 ${
   own && !m.r
     ? `<section><h3>Chiến thuật của ${team(s.coach)}</h3>
 <div class="cp-strategy">${select('tactic', 'Sơ đồ', M.tactics.map(([v, shape, title]) => opt(v, title + ' · ' + shape, s.tactics[s.coach] || 0)).join(''))}${approachPicker(s.approach)}</div><div id="cp-editor"></div></section>`
     : ''
 }
 <div class="cp-line">${!m.r?.real && (manual || own || m.r) ? btn('live', m.r ? '▶ Xem lại trận giả lập' : '▶ Thi đấu trực tiếp', '', 'gold') : ''}
 ${m.r && !m.r.real && manual ? btn('lock', m.r.lock ? 'Mở khóa' : '🔒 Khóa kết quả') : ''}
 ${m.r?.real && window.openNationMatch ? btn('archive', 'Xem chi tiết gốc') : ''}</div>
 ${s.year && manual && !m.r?.lock ? historyEditor(m) : '' }`,
    );
    }
    Collection.observe(dialog);
    let plan;
    let approach = s.approach ?? 0;
    const selector = dialog.querySelector('#cup-tactic');
    if (selector) {
      setupEditor(selector,value=>approach=value);
      const c = s.coach;
      const last = Object.values(s.results)
        .filter((r) => r.plan?.c === c)
        .at(-1)?.plan;
      plan = {
        c,
        national: true,
        rosterVersion: 2,
        xi: last?.national ? last.xi.slice() : M.chooseXI(c, +selector.value),
        subs: [],
      };
      const edit = () => tacticsBoard(dialog.querySelector('#cp-editor'), plan, +selector.value);
      selector.onchange = () => {
        plan.xi = M.chooseXI(c, +selector.value, plan.xi);
        edit();
      };
      edit();
    }
    function action(k, fn) {
      dialog.querySelectorAll('[data-do="' + k + '"]').forEach((b) => (b.onclick = () => fn(b.dataset.v)));
    }
    function apply(r) {
      close();
      commit(
        () => {
          s.results[m.id] = r;
        },
        s.coach ? 'coach' : s.year ? 'fill' : 'view',
        m.n === 2 ? 'end' : 'play',
      );
    }
    action('lock', () => apply({ ...m.r, lock: !m.r.lock }));
    action('archive', () => {
      const item = window.WC_MATCHES_DETAILS[s.year].matches[m.id];
      close();
      window.openNationMatch([{ ...item, tour: 'FIFA World Cup', year: s.year, stageLabel: m.label }], 0);
    });
    function manualResult(x, y) {
      const r = { a: m.a, b: m.b, x, y, seed: Math.floor(Math.random() * 1e9) + 1 };
      if (x === y && ko) {
        const a = form.elements.tie.value === m.a;
        r.p = a ? [5, 4] : [4, 5];
        r.ft = x;
        r.kicks = [1, 1, 1, 1, 1, 1, 1, 1, +a, +!a];
      }
      apply(r);
    }
    const form = dialog.querySelector('form');
    if (form) {
      const tie = form.querySelector('.cp-tiebreak');
      const updateScore = () => {
        if (tie) tie.hidden = form.elements.x.valueAsNumber !== form.elements.y.valueAsNumber;
        for (const button of form.querySelectorAll('[data-step]')) {
          const input = button.parentElement.querySelector('input');
          button.disabled = +button.dataset.step < 0 ? input.valueAsNumber <= 0 : input.valueAsNumber >= 30;
        }
      };
      form.oninput = updateScore;
      for (const button of form.querySelectorAll('[data-step]')) {
        button.onclick = () => {
          const input = button.parentElement.querySelector('input');
          if (+button.dataset.step > 0) input.stepUp();
          else input.stepDown();
          updateScore();
        };
      }
      updateScore();
      form.onsubmit = (e) => {
        e.preventDefault();
        manualResult(+form.elements.x.value, +form.elements.y.value);
      };
    }
    action('win', (c) => manualResult(+(c === m.a), +(c === m.b)));
    action('live', () => {
      const tactic = dialog.querySelector('#cup-tactic');
      const cfg = { ...s, tactics: { ...s.tactics } };
      if (tactic) cfg.tactics[s.coach] = +tactic.value;
      const r = m.r || play(cfg, m.a, m.b, m.n);
      if (plan) {
        r.plan = plan;
        M.setApproach(cfg, r, ko, 0, approach);
      }
      const finishMatch=()=> {
        commit(
          () => {
            s.tactics = cfg.tactics;
            if (plan) s.approach = r.approach;
            s.results[m.id] = r;
          },
          s.coach ? 'coach' : s.year ? 'fill' : 'view',
          m.n === 2 ? 'end' : 'play',
        );
      }
      live(r, m.label, m.id, !!plan,null,false,m.r?null:finishMatch, ko);
    });
  }
  function live(r, label, matchId, canSub,career=null,replay=false,onFinish=null, knockout=false,club=null) {
    const state=club||s;
    const matchTeam=career?career.team:team;
    const rivalSide = career||replay?-1:r.a === state.coach ? 1 : r.b === state.coach ? 0 : -1;
    const rival = [r.a, r.b][rivalSide];
    let { events, sides, duration, end } = detail(career||state, r);
    let minute = replay?end:0,
      paused = false,
      speed = 2,
      done = false;
    modal(`<small>${esc(label)} · Trận giả lập</small><div class="cp-score">${matchTeam(r.a)}<strong id="cp-board"></strong>${matchTeam(r.b)}</div>
 <div id="cp-clock"></div><div class="cp-line">${canSub ? btn('sub', '🔄 Thay người', '', 'gold') : ''}${btn('pause', 'Tạm dừng')}${[1, 2, 5].map((n) => btn('speed', '×' + n, n, n === 2 ? 'on' : '')).join('')}${btn('skip', 'Bỏ qua →')}${btn('back', career?'Về sự nghiệp':'Về giải đấu', '', 'gold')}</div>
 ${canSub ? approachPicker(r.approach) : ''}
 ${canSub ? '<label class="fh-autosub"><input type="checkbox" id="cp-auto" checked> Tự thay khi chấn thương, thể lực ≤ 32% hoặc có thẻ vàng từ phút 45</label>' : ''}
 <div id="cp-sub" hidden></div>${rival && r.plan?.national ? `<details class="cp-scout"><summary>Thể lực · ${esc(name(state.coach))}</summary><div id="cp-own"></div></details>` : ''}${rival ? `<details class="cp-scout"><summary>Xem đội hình đối thủ · ${esc(name(rival))}</summary><div id="cp-rival"></div></details>` : ''}<h3>⚡ Diễn biến trận đấu</h3><div id="cp-events"></div>
 <h3>📊 Thông số trận đấu</h3><section id="cp-stats"></section>
 <section id="cp-changes" hidden></section>
 <h3>Đội hình & chấm điểm</h3><div class="cp-grid" id="cp-lineups"></div>`);
    if(replay&&!career&&(club||!state.year)){
      const pitches=[r.a,r.b].map((c,i)=>`<details class="cp-scout"><summary>Đội hình xuất phát · ${esc(name(c))}</summary>${opponentPitch(c,i?r.tb:r.ta,sides[i],0,r.seed)}</details>`).join('');
      dialog.querySelector('#cp-sub').insertAdjacentHTML('afterend',pitches);
    }
    const el = (id) => dialog.querySelector('#cp-' + id);
    const subBtn = dialog.querySelector('[data-do="sub"]');
    if (canSub) bindApproach(dialog, value => {
      if (minute >= duration) return;
      M.setApproach(state, r, knockout, minute, value);
      ({events, sides, duration, end} = detail(state, r));
      paint();
    });
    function substitute(slot, id, reason) {
      r.plan.subs.push([minute + 1, slot, id]);
      if (reason) (r.reasons ??= {})[minute + 1] = reason;
      ({ events, sides } = detail(state, r));
      if(club)return;
      write('', s);
      const recent = saved.find((x) => x.auto && !x.state.club);
      if (recent?.state.results?.[matchId]?.seed === r.seed) {
        recent.state.results[matchId] = structuredClone(r);
        write('.saves', saved);
      }
    }
    function step() {
      if (subBtn && el('auto').checked && minute < duration - 1) {
        const pick = M.recommend(r, sides[1 - rivalSide], minute);
        if (pick) substitute(pick.slot, pick.id, pick.reason);
      }
      minute = Math.min(end, minute + 1);
      if(minute===end&&onFinish){
        const finish=onFinish;
        onFinish=null;
        finish();
      }
    }
    if (subBtn)
      subBtn.onclick = () => {
        const box = el('sub');
        if (!box.hidden) {
          box.hidden = true;
          paused = false;
          dialog.querySelector('[data-do="pause"]').textContent = 'Tạm dừng';
          return;
        }
        paused = true;
        dialog.querySelector('[data-do="pause"]').textContent = 'Tiếp tục';
        box.hidden = false;
        const side = sides[r.plan.c === r.a ? 0 : 1],
          red = side.players
            .filter((p) => (p.card === '🟥' || p.second) && p.off <= minute)
            .map((p) => (p.j < 11 ? r.plan.xi[p.j] : r.plan.subs[p.j - 11][2]));
        tacticsBoard(
          box,
          r.plan,
          r.plan.c === r.a ? r.ta : r.tb,
          true,
          red,
          (slot, id) => {
            substitute(slot, id);
            box.hidden = true;
            minute++;
            if(minute===end&&onFinish){onFinish();onFinish=null}
            paint();
            render();
            if (!done) {
              paused = false;
              dialog.querySelector('[data-do="pause"]').textContent = 'Tạm dừng';
            }
          },
          side,
          minute,
          r.seed,
        );
      };
    function paint() {
      const t = Math.floor(minute),
        seen = events.filter((e) => e.min <= t),
        g = [0, 0],
        p = [0, 0];
      for (const e of seen) {
        if (e.icon === '⚽') g[e.i]++;
        if (e.icon === '✅') p[e.i]++;
      }
      done = t >= end;
      if (
        rival &&
        (t % 5 === 0 ||
          done ||
          seen.some((e) => e.i === rivalSide && e.min === t && ['🔄', '🟥'].includes(e.icon)))
      ) {
        el('rival').innerHTML = opponentPitch(rival, rivalSide ? r.tb : r.ta, sides[rivalSide], t, r.seed);
        Collection.observe(el('rival'));
      }
      if (el('own') && (t % 5 === 0 || done || seen.some((e) => e.min === t))) {
        const side = sides[1 - rivalSide];
        el('own').innerHTML = opponentPitch(state.coach, rivalSide ? r.ta : r.tb, side, t, r.seed);
        Collection.observe(el('own'));
      }
      if (subBtn) {
        dialog.querySelector('.cp-approach').hidden = t >= duration;
        subBtn.hidden = t >= duration || r.plan.subs.length >= 5;
        subBtn.textContent = '🔄 Thay người · ' + r.plan.subs.length + '/5';
      }
      if (done) {
        clearInterval(timer);
        dialog
          .querySelectorAll('[data-do="speed"],[data-do="pause"],[data-do="skip"]')
          .forEach((b) => (b.hidden = true));
      }
      el('board').textContent = g.join(' – ') + (t > 120 ? ' · LL ' + p.join('–') : '');
      if(club?.previous){
        const total=g.map((v,i)=>v+club.previous[i]);
        el('board').textContent+=' · Tổng '+total.join('–');
      }
      el('clock').textContent = done
        ? (club?.previous ? 'Hết trận · '+name(winner({...r,x:r.x+club.firstLegDiff}))+' đi tiếp' : 'Hết trận' + (winner(r) ? ' · ' + name(winner(r)) + ' thắng' : ' · Hòa'))
        : t > 120
          ? 'Luân lưu'
          : t + '′' + (t > 90 ? ' · Hiệp phụ' : '');
      el('events').innerHTML =
        seen
          .slice()
          .reverse()
          .map(
            (e) =>
              `<p class="${e.i ? 'right' : ''}">${e.pen ? 'LL ' + (e.min - 120) : e.min + '′'} ${e.icon} ${esc(e.p.name)} ${e.icon === '🔄' && e.p.c === r.plan?.c ? esc(r.reasons?.[e.min]) : ''} ${e.extra ? ' · ' + (e.icon === '⚽' ? 'Kiến tạo ' : 'Ra sân ') + esc(e.extra.name) : ''}</p>`,
          )
          .join('') || '⚽ Giao bóng';
      if (seen.some((e) => e.min === t && e.icon === '⚽'))
        el('board').animate?.([{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 500);
      const f = Math.min(1, t / duration);
      el('stats').innerHTML = Object.entries({
        pos: 'Kiểm soát bóng (%)',
        shots: 'Cú sút',
        target: 'Trúng đích',
        corners: 'Phạt góc',
        fouls: 'Phạm lỗi',
        '🟨': 'Thẻ vàng',
        '🟥': 'Thẻ đỏ',
      })
        .map(([k, title]) => {
          const [l, h] = sides.map((v, i) =>
            k === '🟨' || k === '🟥' ? seen.filter(e => e.i === i && e.icon.includes(k)).length :
            k === 'pos' ? v.pos : Math.max(['target', 'shots'].includes(k) ? g[i] : 0, Math.floor(v[k] * f)),
          );
          return `<div class="cp-stat"><b>${l}</b>${title}<b>${h}</b></div><div class="cp-bar" style="--pct:${(100 * l) / (l + h || 1)}%"></div>`;
        })
        .join('');
      const changes=seen.filter(e=>e.icon==='🔄');
      el('changes').hidden=!changes.length;
      if(changes.length)el('changes').innerHTML=`<h3>🔄 Thay người · ${changes.length} lượt</h3><div class="cp-grid">${[r.a,r.b].map((c,i)=>
        `<div>${matchTeam(c)}${changes.filter(e=>e.i===i).map(e=>`<div class="cp-swap"><b>${e.min}′</b><span>▲ ${esc(e.p.name)}</span><span>▼ ${esc(e.extra?.name)}</span></div>`).join('')||'<p>Chưa thay người</p>'}</div>`
      ).join('')}</div>`;
      el('lineups').innerHTML = sides
        .map((side, i) => {
          const tactic = (i ? r.tb : r.ta) || 0;
          return `<section><h4>${matchTeam(i ? r.b : r.a)} · ${M.tacticFor(tactic)[1]}</h4>
     ${side.players
       .map((v, j) => {
         if (j >= 11 && !(v.on <= t)) return '';
         const pos = v.role || v.pos;
         return `${j === 11 ? '<h4>Vào sân</h4>' : ''}<div class="cp-stat" ${!state.year && v.id != null ? 'data-bio="' + Collection.tag(v.c, v.id) + '"' : ''}><span class="fh-energy" style="--energy:${M.stamina(v, t, r.seed)}%">${M.stamina(v, t, r.seed)}</span> ${pos} · ${esc(v.name)} ${seen
           .filter((e) => e.p === v)
           .map((e) => e.icon)
           .join('')}${v.off <= t ? ' ↓' : ''}<b>${done ? v.rating.toFixed(1) : ''}</b></div>`;
       })
       .join('')}</section>`;
        })
        .join('');
    }
    dialog.querySelectorAll('[data-do]').forEach((b) =>
      b.addEventListener('click', () => {
        switch (b.dataset.do) {
          case 'pause':
            el('sub').hidden = true;
            paused = !paused;
            b.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
            break;
          case 'speed':
            speed = +b.dataset.v;
            dialog.querySelectorAll('[data-do="speed"]').forEach((x) => x.classList.toggle('on', x === b));
            break;
          case 'skip':
            el('sub').hidden = true;
            while (minute < end) step();
            if(!career)render();
            paint();
            break;
          case 'back':
            close();
            if(career||club)return;
            tab = d.podium[0] ? 'end' : 'play';
            render();
            break;
        }
      }),
    );
    paint();
    if(replay)return;
    let tick = 0;
    timer = setInterval(() => {
      if (!paused && !document.querySelector('.fh-profile[open]') && (tick += speed) >= 5) {
        tick -= 5;
        step();
        if (minute === end&&!career) render();
        paint();
      }
    }, 100);
  }
  function png() {
    const cols = s.codes.length > 24 ? 3 : 2,
      w = cols * 610,
      rows = [];
    const z = summary(s, d);
    for (const b of d.blocks) {
      const lines = [
        b.label,
        ...(b.rows || []).map((t) => name(t.c) + '    ' + t.pt + ' đ   HS ' + t.gd),
        ...b.list.map(line),
      ];
      rows.push(lines);
    }
    if (d.podium[0]) {
      rows.push([
        'Danh hiệu · Giả lập',
        ...d.podium.map((c, i) => i + 1 + '. ' + name(c)),
        ...z.awards.map(awardText),
        z.total + ' bàn · ' + z.avg + ' bàn/trận',
      ]);
      if (z.xi.length)
        rows.push([
          'Đội hình tiêu biểu',
          ...z.xi.map((p) => p.pos + ' · ' + p.name + ' (' + p.c + ') · ' + p.rating.toFixed(1)),
        ]);
    }
    const layout = Array(cols).fill(150);
    const boxes = rows.map((lines) => {
      const i = layout.indexOf(Math.min(...layout)),
        y = layout[i];
      layout[i] += lines.length * 34 + 46;
      return { x: i * 610 + 18, y, lines };
    });
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = Math.max(...layout) + 35;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#080f1e';
    ctx.fillRect(0, 0, w, canvas.height);
    ctx.fillStyle = '#ffcf60';
    ctx.font = 'bold 34px Arial';
    ctx.fillText(s.name, 34, 55, w - 68);
    ctx.font = '22px Arial';
    ctx.fillText(
      'FOOTBALL HERITAGE   /   GIẢ LẬP     •     ' +
        (d.podium[0] ? 'Vô địch: ' + name(d.podium[0]) : 'Đang thi đấu'),
      34,
      104,
    );
    for (const { x, y, lines } of boxes) {
      ctx.fillStyle = '#152137';
      ctx.fillRect(x, y, 575, lines.length * 34 + 28);
      lines.forEach((l, i) => {
        ctx.font = i ? '19px Arial' : 'bold 22px Arial';
        ctx.fillStyle = i ? '#eff4ff' : '#ffcf60';
        ctx.fillText(l, x + 16, y + 34 + i * 34, 545);
      });
    }
    const a = document.createElement('a');
    a.download = 'FootballHeritage.png';
    a.href = canvas.toDataURL();
    a.click();
  }
  async function share() {
    const url = new URL(location.href);
    url.hash = '';
    url.search = '';
    const data = new TextEncoder().encode(JSON.stringify(s));
    let bytes = data,
      prefix = 'u';
    if (window.CompressionStream) {
      bytes = new Uint8Array(
        await new Response(
          new Blob([data]).stream().pipeThrough(new CompressionStream('deflate')),
        ).arrayBuffer(),
      );
      prefix = 'z';
    }
    const payload =
      prefix +
      btoa(Array.from(bytes, (x) => String.fromCharCode(x)).join(''))
        .replaceAll('+', '-')
        .replaceAll('/', '_');
    if (url.protocol === 'file:') url.hash = '?view=simulator&cup=' + payload;
    else (url.searchParams.set('view', 'simulator'), (url.hash = 'cup=' + payload));
    try {
      await navigator.clipboard.writeText(url.href);
      note('Đã sao chép liên kết giải đấu.');
    } catch {
      modal('<label>Liên kết giải đấu<input readonly value="' + esc(url.href) + '"></label>');
      dialog.querySelector('input').select();
    }
  }
  async function restore(payload) {
    if (payload.length > 90000) throw Error();
    const bytes = Uint8Array.from(atob(payload.slice(1).replaceAll('-', '+').replaceAll('_', '/')), (c) =>
      c.charCodeAt(0),
    );
    const data =
      payload[0] === 'z'
        ? await new Response(
            new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')),
          ).arrayBuffer()
        : bytes;
    const v = JSON.parse(new TextDecoder().decode(data));
    if (
      ![v.coach, v.host].every((c) => typeof c === 'string' && (!c || /^[A-Z]{3}$/.test(c))) ||
      !Array.isArray(v.codes) ||
      v.codes.length > 48 ||
      typeof v.name !== 'string' ||
      !Number.isInteger(v.chaos) ||
      !v.tactics ||
      !v.results
    )
      throw Error();
    if (v.year) {
      if (!Number.isInteger(v.year) || !window.WC_MATCHES_DETAILS[v.year]) throw Error();
      v.codes = historic(v.year).codes;
    } else if (
      ![8, 16, 24, 32, 48].includes(v.codes.length) ||
      !v.codes.every((c) => typeof c === 'string' && teams.some((t) => t.code === c)) ||
      !v.groups.every((g) => g.length === 4) ||
      v.codes.length !== v.groups.length * 4 ||
      new Set(v.groups.flat()).size !== v.codes.length ||
      !v.groups.flat().every((c) => v.codes.includes(c))
    )
      throw Error();
    migrateXI(v);
    for (const r of Object.values(v.results)) {
      if (
        ![r.x, r.y].every((x) => Number.isInteger(x) && x >= 0 && x <= 30) ||
        (r.plan && (!M.validPlan(r.plan) || ![r.a, r.b].includes(r.plan.c))) ||
        r.real ||
        (r.p && (!Array.isArray(r.p) || r.p.length !== 2 || !r.p.every(Number.isInteger))) ||
        (r.kicks && (!Array.isArray(r.kicks) || r.kicks.length > 40)) ||
        (r.ft != null && (!Number.isInteger(r.ft) || r.ft > 30 || r.ft < 0))
      )
        throw Error();
    }
    if (
      !Object.values(v.tactics).every((t) => M.tactics.some(([v]) => v === t)) ||
      !Number.isFinite(+v.chaos) ||
      v.chaos < 0 ||
      v.chaos > 100
    )
      throw Error();
    const model = run(v);
    if (model.matches.some((m) => m.r && m.n && !m.r.real && !winner(m.r))) throw Error();
    commit(() => (s = v));
  }

  function note(msg) {
    root.querySelector('#cup-note').textContent = msg;
  }
  function change(e) {
    if(e.target.dataset.field){
      if(!['q','name'].includes(e.target.dataset.field))clubs.field(e.target,root,clubState,clubContext());
      return;
    }
    const el = e.target,
      id = el.id.slice(4),
      v = el.value;
    if(tab==='save'&&el.matches('#cp-select-all,[data-snapshot]')){
      const all=root.querySelector('#cp-select-all');
      const boxes=[...root.querySelectorAll('[data-snapshot]')];
      if(el===all)boxes.forEach(b=>b.checked=all.checked);
      const count=boxes.filter(b=>b.checked).length;
      all.checked=count===boxes.length;
      all.indeterminate=count>0&&!all.checked;
      const button=root.querySelector('[data-do=remove-picked]');
      button.disabled=!count;
      button.textContent=`Xóa đã chọn (${count})`;
      return;
    }
    if (id === 'chaos') {
      if (tab === 'setup') draft.chaos = +v;
      else return commit(() => (s.chaos = +v));
      render();
    }
    if (tab !== 'setup') return;
    if (id === 'confed') return syncPool();
    if (id === 'size') {
      if (!presets[draft.key]?.[2]) draft.key = 'custom';
      draft.count = +v;
      draft.codes = draft.codes.slice(0, +v);
      include(draft.host);
      include(draft.coach);
      render();
    }
    if (['host', 'coach'].includes(id)) {
      const other = id === 'coach' ? draft.host : draft.coach;
      if (v && other && other !== v && M.fillSlots(draft.key,size(),[v,other]).length < 2) {
        e.target.value = draft[id] || '';
        return note('Chỉ có một suất khách mời. Hãy đổi chủ nhà hoặc đội dẫn dắt.');
      }
      draft[id] = v;
      include(v);
      note('');
      syncPool();
    }
  }
  function showSchedule() {
    requestAnimationFrame(() => {
      if (tab !== 'play' || !root.isConnected) return;
      const target = root.querySelector('.cp-next') || root.querySelector('.cp-dashboard');
      if (!target) return;
      const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom || 0;
      window.scrollBy({top:target.getBoundingClientRect().top - Math.max(0,top) - 16, behavior:'instant'});
    });
  }
  function click(e) {
    const cl=e.target.closest('[data-cl]');
    if(cl)return clubs.action(cl.dataset.cl,cl.dataset.v,root,clubState,clubContext());
    const b = e.target.closest('[data-do]');
    if (!b) return;
    const v = b.dataset.v,
      k = b.dataset.do;
    switch (k) {
      case 'mode':
        switchMode(v==='club');
        render();break;
      case 'tab':
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        e.preventDefault();
        window.__kitRouter.setSubParams('quiz',{tab:v});
        if (v === 'setup' && tab !== 'setup') {draft=null;clubs.edit(clubState)}
        if(v==='past'||(!clubState&&v!=='setup'))switchMode(false);
        tab = v;
        render();
        break;
      case 'preset': {
        const [name, n] = presets[v],
          original = official(v);
        draft = {
          key: v,
          name,
          chaos: 25,
          host: original?.host || '',
          coach: '',
          codes: M.fillSlots(v,n,[original?.host,...(original?.groups.flat() || []),...field(v,n)]),
          count: n,
        };
        render();
        break;
      }
      case 'manage-team': {
        const coach=root.querySelector('#cup-coach');
        coach.value=coach.value===v?'':v;
        change({target:coach});
        break;
      }
      case 'filter':
        if(v==='all'&&root.querySelector('#cup-confed'))root.querySelector('#cup-confed').value='';
        root.querySelector('.cp-pool').dataset.filter = v;
        root.querySelector('#cup-find').value = '';
        syncPool();
        break;
      case 'roster':
        modal(opponentPitch(v, 0));
        Collection.observe(dialog);
        break;
      case 'pick':
        if (draft.codes.includes(v)) {
          if (v === draft.host || v === draft.coach)
            return note('Đổi chủ nhà hoặc đội dẫn dắt trước khi bỏ chọn đội này.');
          draft.codes = draft.codes.filter((c) => c !== v);
        } else {
          if (draft.codes.length >= size()) return note('Đã đủ đội. Hãy bỏ một đội trước.');
          if (M.fillSlots(draft.key,size(),[...draft.codes,v]).length === draft.codes.length)
            return note('Đã đủ suất của nhóm này. Hãy chọn đội thuộc nhóm còn thiếu.');
          draft.codes.push(v);
        }
        note('');
        syncPool();
        break;
      case 'clear':
        draft.codes = [...new Set([draft.host, draft.coach].filter(Boolean))];
        syncPool();
        break;
      case 'random-fill': {
        const reroll = draft.codes.length === size();
        const next = M.balancedField(draft, size());
        if (!next) return note('Không đủ đội có mức sao phù hợp. Hãy đổi bớt đội đã chọn.');
        const added = next.length - draft.codes.length;
        draft.codes = next;
        note(reroll ? 'Đã bốc lại 4 nhóm hạt giống, giữ chủ nhà và đội bạn dẫn dắt.' : 'Đã bổ sung ' + added + ' đội cùng tầm.');
        syncPool();
        break;
      }
      case 'seed': {
        const missing = size() - draft.codes.length;
        if (missing <= 0) return note('Đã đủ đội. Bỏ chọn một số đội hoặc tăng số đội để bổ sung.');
        const pool = M.eligibleTeams(draft.key,size()).map((t) => t.code).filter((c) => !draft.codes.includes(c));
        const next=[...draft.codes];
        for(const c of pool){
          if(draft.key==='wc'&&M.wcLimit([...next,c],size()/4))continue;
          if (M.guestRule(draft.key,size()) && M.fillSlots(draft.key,size(),[...next,c]).length===next.length) continue;
          next.push(c);
          if(next.length===size())break;
        }
        if(next.length!==size())return note(M.wcLimit(draft.codes,size()/4)||'Không đủ đội phù hợp.');
        draft.codes=next;
        note('Đã bổ sung ' + missing + ' đội.');
        syncPool();
        break;
      }
      case 'original': {
        const orig = official(draft.key),
          codes = orig.groups.flat();
        if (draft.coach && !codes.includes(draft.coach))
          return note('Đội bạn dẫn dắt không có trong bảng gốc. Hãy bốc thăm lại hoặc chọn đội khác.');
        if (!draft.name.trim()) draft.name = presets[draft.key][0];
        commit(
          () => {
            s = { ...draft, count: codes.length, host: orig.host, codes, groups: orig.groups, results: {}, tactics: {} };
            draft = null;
          },
          draft.coach ? 'coach' : 'view',
        );
        showSchedule();
        break;
      }
      case 'create':
        if (draft.codes.length !== size()) return note('Hãy chọn đủ ' + size() + ' đội.');
        if (M.fillSlots(draft.key,size(),draft.codes).length !== size()) return note('Hãy kiểm tra số suất khách mời.');
        if(draft.key==='wc'&&M.wcLimit(draft.codes,size()/4))return note(M.wcLimit(draft.codes,size()/4));
        draft.name = draft.name.trim() || 'Cúp của tôi';
        commit(
          () => {
            s = draw(draft);
            draft = null;
          },
          draft.coach ? 'coach' : 'view',
        );
        showSchedule();
        break;
      case 'level':
        if (tab === 'setup') {
          draft.chaos = +v;
          render();
        } else commit(() => (s.chaos = +v));
        break;
      case 'year':
        commit(() => {
          s = historic(+v);
          draft = null;
        });
        break;
      case 'reset':
        commit(
          () => {
            s.results = {};
            s.tactics = {};
          },
          s.coach ? 'coach' : 'view',
        );
        break;
      case 'draw':
        if(s.key==='wc'&&M.wcLimit(s.codes,s.codes.length/4))return note(M.wcLimit(s.codes,s.codes.length/4));
        commit(() => (s = draw(s)), s.coach ? 'coach' : 'view');
        showSchedule();
        break;
      case 'match':
        openMatch(d.matches.find((m) => m.id === v));
        break;
      case 'ko':
      case 'groups':
      case 'fill':
      case 'all':
        commit(() => {}, k);
        break;
      case 'undo':
        if (undo.length) {
          s = JSON.parse(undo.pop());
          draft = null;
          tab = 'play';
          projection = null;
          busy++;
          write('', s);
          render();
        }
        break;
      case 'project':
        project(+v);
        break;
      case 'save': {
        const arr = [{ state: structuredClone(clubMode&&clubState?clubState:s), time: new Date().toLocaleString('vi-VN') }, ...saved];
        if (write('.saves', arr)) {
          saved = arr;
          notice = 'Đã lưu vào kho giải.';
        }
        render();
        break;
      }
      case 'load':
        if(saved[+v].state.club){clubs.reset();clubContext().begin(structuredClone(saved[+v].state));break}
        switchMode(false);
        commit(() => {
          s = structuredClone(saved[+v].state);
          draft = null;
        });
        break;
      case 'remove':
      case 'remove-picked':
      case 'remove-all': {
        const chosen=new Set([...root.querySelectorAll('[data-snapshot]:checked')].map(b=>+b.dataset.snapshot));
        const keep=saved.filter((entry,i)=>k==='remove'?i!==+v:k==='remove-picked'&&!chosen.has(i));
        const count=saved.length-keep.length;
        if(!count)return;
        const label=k==='remove-all'?`tất cả ${count} bản lưu trong Kho giải`:k==='remove'?`bản lưu “${saved[+v].state.name}”`:`${count} bản lưu đã chọn`;
        if(!confirm(`Xóa ${label}? Giải đang chơi vẫn được giữ. Không thể hoàn tác.`))return;
        if(write('.saves',keep)){
          saved=keep;
          notice=`Đã xóa ${count} bản lưu.`;
        }
        render();
        break;
      }
      case 'png':
        png();
        break;
      case 'share':
        share();
        break;
    }
  }
  let opened = false;
  window.CupGame = {
    shared:shared||clubs.payload,
    route(){
      if(root?.isConnected && tab!==readTab()){close();tab=readTab();render()}
    },
    mount(el) {
      tab=readTab();
      root = el;
      root.onclick = click;
      root.onchange = change;
      root.oninput = (e) => {
        const el = e.target;
        if(el.dataset.field==='q'||el.dataset.field==='name')return clubs.field(el,root,clubState,clubContext());
        if(el.dataset.field==='chaos')el.nextElementSibling.textContent=el.value+'%';
        if (el.id === 'cup-name') draft.name = el.value;
        if (el.id === 'cup-find') syncPool();
        if (el.id === 'cup-chaos') el.parentElement.querySelector('output').textContent = el.value + '%';
      };
      if (clubState?.codes?.length) {
        window.FHDatabase?.ensureClubSquads(clubState.codes).then(() => {
          if (clubMode && root?.isConnected) render();
        });
      }
      render();
      if (shared && !opened) {
        opened = true;
        restore(shared).catch(() => note('Không đọc được liên kết giải đấu.'));
      }
    },
  };
})();
