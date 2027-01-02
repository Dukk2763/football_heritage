(() => {
  const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const norm = name => String(name).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/ø/g,'o').replace(/[^a-z0-9]/g,'');
  const clean = name => name.replace(/ (HL|HM)$/,'');
  const nations = window.FIFA_INITIAL_DATA.men.teams;
  const nationCode = name => ({USA:'USA','Republic Korea':'KOR','Korea Republic':'KOR','Ivory Coast':'CIV','DR Congo':'COD','Turkey':'TUR','Czechia':'CZE'}[name] || nations.find(n=>norm(n.nameEn)===norm(name))?.code);
  const key = (name,c) => norm(clean(name))+'|'+c;
  const ea = new Map(), legends = new Map(), history = new Map();
  for(const [id,data] of Object.entries(window.HONOURS_PEOPLE)){
    const [name,nation]=id.split('|');
    const c = nationCode(nation);
    if(c) ea.set(key(name,c),data);
  }
  for(const p of [...window.LEGENDS_DATA,...(window.BALLONDOR_EXTRA_PROFILES||[])])
    legends.set(key(p.name,p.countryCode),p);
  const tours = [{name:'FIFA World Cup',editions:window.WC_ARCHIVE_DATA},...Object.values(window.CONTINENTAL_ARCHIVE_DATA||{})];
  for(const t of tours) for(const ed of t.editions||[]){
    const xi=ed.bestXI;
    if(!xi) continue;
    for(const [name,c] of [...(xi.starters||[]),...(xi.extras||[])]){
      const k=key(name,c);
      if(!history.has(k)) history.set(k,new Set());
      history.get(k).add(t.name+' '+(ed.label||ed.year||ed.key));
    }
  }
  function lookup(p){
    const c=p.code||nationCode(p.nation), k=key(p.name,c);
    const card=window.HONOURS_PEOPLE[p.name+'|'+p.nation]||ea.get(k);
    const legend=legends.get(k);
    const squad=window.CUP_NATIONAL?.[c]?.players.filter(row=>norm(row[0])===norm(clean(p.name)));
    const id=squad?.length===1?squad[0][4]:null;
    const bio=window.PlayerBios?.[id],extra=window.BioExtra?.[id];
    const images = [
      card && 'https://ratings-images-prod.pulse.ea.com/FC25/full/player-portraits/p'+card[0]+'.png',
      legend && 'assets/people/legends/'+legend.id+'.webp?v=11',
      bio?.[3] && 'https://a.espncdn.com/i/headshots/soccer/players/full/'+bio[3]+'.png',
      extra?.photo
    ].filter(Boolean);
    return {c,k,card,legend,bio,extra,images};
  }
  function photo(p){
    const {images}=lookup(p);
    const initials=clean(p.name).split(/\s+/).slice(-2).map(w=>w[0]).join('');
    return `<span class="hon-face" aria-hidden="true">${esc(initials)}${images.length?`<img loading="lazy" src="${esc(images[0])}" data-alternates="${esc(JSON.stringify(images.slice(1)))}" alt="">`:''}</span>`;
  }
  document.addEventListener('error',e=>{
    if(!e.target.matches?.('.hon-face img'))return;
    const sources=JSON.parse(e.target.dataset.alternates);
    if(!sources.length)return e.target.remove();
    e.target.src=sources.shift();
    e.target.dataset.alternates=JSON.stringify(sources);
  },true);
  const attrs=p=>`data-honour="${esc(JSON.stringify(p))}" aria-label="Xem hồ sơ chi tiết · ${esc(clean(p.name))}"`;
  function open(p){
    const {c,k,card,legend,bio,extra}=lookup(p);
    const nation=window.CupModel?.by[c]?.name||p.nation||c;
    const height=bio?.[4]||extra?.height, weight=bio?.[5]||extra?.weight;
    const facts=[
      ['Quốc gia',nation],['Vị trí',p.role||p.pos],['Thành tích đội',p.finish],['Danh hiệu',p.award],['CLB mùa giải',p.club],['Chỉ số',p.ovr],
      ['Ngày sinh',card?.[1]||legend?.born||bio?.[1]?.split('-').reverse().join('/')],
      ['Chiều cao',height?height+' cm':legend?.height],['Cân nặng',weight?weight+' kg':null],
      ['Chân thuận',({Right:'Phải',Left:'Trái'})[card?.[2]]||legend?.foot],
      ['Số áo gắn liền',legend?.shirtNumber],['Nguồn đội hình',p.source]
    ];
    const dialog=document.createElement('dialog');
    dialog.className='cup cp-dialog hon-profile';
    dialog.setAttribute('aria-label',p.name);
    const honours=[...(history.get(k)||[])];
    dialog.innerHTML=`<header>${photo(p)}<h2>${esc(clean(p.name))}</h2><strong>${esc(p.edition)}</strong></header>
      ${facts.filter(([,v])=>v).map(([label,v])=>`<div class="cp-stat"><span>${label}</span><b>${esc(v)}</b></div>`).join('')}
      ${honours.length?`<h3>Đội hình tiêu biểu</h3><ul>${honours.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`:''}`;
    dialog.addEventListener('click',e=>{
      const b=dialog.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
    });
    dialog.tabIndex=-1;
    dialog.onclose=()=>dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
    dialog.focus({preventScroll:true});
    dialog.scrollTop=0;
    requestAnimationFrame(()=>{dialog.scrollTop=0;});
  }
  document.addEventListener('click',e=>{
    const target=e.target.closest('[data-honour]');
    if(target)open(JSON.parse(target.dataset.honour));
  });
  function pitch(players,edition){
    const group = pos => pos==='GK'?3:/^(LWB|RWB|LB|RB|CB)$/.test(pos)?2:pos.endsWith('M')?1:0;
    const rows=[[],[],[],[]], limits=[3,3,4,1];
    const used=new Set();
    for(const p of [...players].sort((a,b)=>b.ovr-a.ovr)){
      const i=group(p.pos),id=window.HONOURS_PEOPLE[p.name+'|'+p.nation]?.[0]||clean(p.name);
      if(used.has(id)||rows[i].length>=limits[i])continue;
      rows[i].push(p);
      used.add(id);
    }
    const order={LB:0,LWB:0,LW:0,LM:0,CB:1,CM:1,ST:1,CF:1,RB:2,RWB:2,RW:2,RM:2};
    for(const row of rows)row.sort((a,b)=>(order[a.pos]??1)-(order[b.pos]??1));
    const render = p=>`<button type="button" class="hon-card" ${attrs({...p,edition})}>${photo(p)}<span><b>${p.ovr} · ${esc(p.pos)}</b><strong>${esc(clean(p.name))}</strong><small>${esc([p.nation,p.club].filter(Boolean).join(' · '))}</small></span></button>`;
    return `<h4>4-3-3 · ${players.length>11?'Chọn theo chỉ số từng tuyến':'Đội hình xuất phát'}</h4>
      <div class="wca-pitch hon-pitch"><div class="wca-pitch-mid"></div><div class="wca-pitch-circle"></div>
      <div class="wca-pitch-rows">${rows.map((row,i)=>`<div class="wca-pitch-row">${row.map(render).join('')}${row.length<limits[i]?`<span class="hon-missing">Chưa có ${['tiền đạo','tiền vệ','hậu vệ','thủ môn'][i]}</span>`:''}</div>`).join('')}</div></div>
      ${players.length>11?`<h4>Danh sách đầy đủ · ${players.length} cầu thủ</h4><div class="hon-list">${players.map(render).join('')}</div>`:''}`;
  }
  window.HonoursUI={pitch,attrs,photo};
})();
