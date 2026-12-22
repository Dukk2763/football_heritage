(()=>{
  // Keep simulator ratings and historical team IDs independent of presentation.
  const rows=window.CHAMPIONS_HISTORY.map(r=>r.slice());
  const editions=window.CONTINENTAL_ARCHIVE_DATA;
  const details=window.CONTINENTAL_MATCHES_DETAILS;
  const seasons={},keys={};
  function add(id,tour,year,host,code,winner,runner,score,label,story){
    rows.push([id,tour,year,host,code,winner,runner,score,0,story||'']);
    seasons[id]=label;
    window.CHAMPIONS_NO_TROPHY_PHOTO_IDS.push(id);
  }
  // Two same-day bronze matches had been classified as finals in the feed.
  for(const [tour,year] of [['afcon',1968],['concacaf',1996]]){
    const ed=editions[tour].editions.find(e=>e.year===year);
    const games=Object.values(details[tour][year].matches);
    const final=games.find(m=>m.st==='Tranh Hạng Ba');
    const bronze=games.find(m=>m.st==='Chung kết');
    if(final?.hc===(year===1968?'COD':'MEX') && bronze){
      final.st='Chung kết'; bronze.st='Tranh Hạng Ba';
      ed.podium=[ed.podium[2],ed.podium[3],ed.podium[0],ed.podium[1]];
    }
  }
  const argentina=editions.copa.editions.find(e=>e.year===1925);
  if(argentina.podium[0][0]==='BRA'){
    argentina.podium.splice(0,2,argentina.podium[1],argentina.podium[0]);
    Object.values(details.copa[1925].matches).at(-1).st='group stage';
  }
  const scores={
    'afcon-1974':'2–0 (đá lại)','afcon-1982':'1–1 (LL 7–6)','afcon-1986':'0–0 (LL 5–4)',
    'afcon-1992':'0–0 (LL 11–10)','afcon-2000':'2–2 (LL 4–3)','concacaf-2005':'0–0 (LL 3–1)',
    'copa-1979':'3–1 (sau trận phân định)','copa-1983':'3–1 (2 lượt)',
    'copa-1919':'1–0 (HP)','copa-1922':'3–0','copa-1937':'2–0 (HP)','copa-1949':'7–0','copa-1953':'3–2'
  };
  for(const [tour,data] of Object.entries(editions)){
    for(const e of data.editions){
      const id=tour+'-'+e.key;
      const old=rows.find(r=>r[1]===tour&&r[2]===e.year&& !e.key.includes('-'));
      keys[old?.[0]||id]=e.key;
      if(old)continue;
      const [[code,winner],[,runner]]=e.podium;
      const game=Object.values(details[tour][e.key]?.matches||{}).find(m=>m.st==='Chung kết');
      const score=scores[id] || (game?(game.hc===code?[game.hs,game.as]:[game.as,game.hs]).join('–'):'Vòng tròn');
      add(id,tour,e.year,e.host,code,winner,runner,score,e.label,e.formatNote);
    }
  }
  for(const [tour,y,host,code,winner,runner,score] of [
    ['asean',1998,'Việt Nam','SGP','Singapore','Việt Nam','1–0'],
    ['asean',2002,'Indonesia · Singapore','THA','Thái Lan','Indonesia','2–2 (LL 4–2)'],
    ['ofc',1980,'New Caledonia','AUS','Úc','Tahiti','4–2'],
    ['ofc',1996,'Sân nhà và sân khách','AUS','Úc','Tahiti','11–0 (2 lượt)'],
    ['ofc',1998,'Úc','NZL','New Zealand','Úc','1–0'],
    ['ofc',2000,'Tahiti','AUS','Úc','New Zealand','2–0'],
    ['ofc',2002,'New Zealand','NZL','New Zealand','Úc','1–0'],
    ['ofc',2008,'Sân nhà và sân khách','NZL','New Zealand','New Caledonia','Vòng tròn']
  ])add(tour+'-'+y,tour,y,host,code,winner,runner,score,y);
  for(const [tour,label,y,code,winner,runner,score,venue] of window.EarlierChampions){
    add(tour+'-'+label,tour,y,venue,code,winner,runner,score.replace(/^(\d+)–\1$/, '$& (luân lưu)'),label,
      tour==='concacafcl'&&y===1978?'Ba CLB đồng vô địch CONCACAF năm 1978.':'');
  }
  const tally=new Map();
  for(const row of rows.slice().sort((a,b)=>a[2]-b[2])){
    const key=row[1]+'|'+(window.CHAMPIONS_TOURNAMENTS.find(t=>t.id===row[1]).group==='club'?row[5]:row[4]);
    if(row[0]==='concacafcl-1978'){
      for(const name of row[5].split(' · ')) tally.set(row[1]+'|'+name,1);
    }
    row[8]=(tally.get(key)||0)+1;
    tally.set(key,row[8]);
  }
  window.ChampionsTimeline={rows,seasons,keys};
})();
