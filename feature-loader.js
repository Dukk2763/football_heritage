(()=>{
  const loaded=new Map();
  function load(src){
    if(!loaded.has(src)){
      const script=document.createElement('script');
      script.async=false;
      script.src=src;
      loaded.set(src,new Promise((resolve,reject)=>{
        script.onload=resolve;
        script.onerror=()=>{loaded.delete(src);reject(Error('Không tải được dữ liệu.'))};
        document.head.append(script);
      }));
    }
    return loaded.get(src);
  }
  window.loadFeature=async function(id){
    if(id==='simulationData'&&window.FHDatabase?.isHttp){
      try{
        const clubIds=[];
        const savedClubs=JSON.parse(localStorage.getItem('heritage.cup.1.clubs')||'null');
        if(Array.isArray(savedClubs?.codes))clubIds.push(...savedClubs.codes);
        const saves=JSON.parse(localStorage.getItem('heritage.cup.1.saves')||'[]');
        if(Array.isArray(saves)){
          for(const entry of saves)if(entry?.state?.club&&Array.isArray(entry.state.codes))clubIds.push(...entry.state.codes);
        }
        const rawShare=new URLSearchParams(location.search).get('clubCup')||new URLSearchParams(location.hash.split('?').at(-1).replace(/^#/,'')).get('clubCup');
        if(rawShare){
          const parsed=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(rawShare),c=>c.charCodeAt(0))));
          if(Array.isArray(parsed?.[3]))clubIds.push(...parsed[3]);
        }
        if(clubIds.length)await window.FHDatabase.ensureClubSquads(clubIds);
      }catch{}
    }
    const files=document.getElementById(id).content.querySelectorAll('script');
    await Promise.all([...files].map(file=>load(file.getAttribute('src')||file.src)));
    if(id==='simulationData'&&!window.CupGame)throw Error('Không tải được giải đấu.');
  };
  window.loadPanel=async (node,id,draw)=>{
    node.textContent='Đang tải dữ liệu…';
    try{
      await window.loadFeature(id);
      if(node.isConnected)draw();
    }catch(e){
      console.error(e);
      const retry=document.createElement('button');
      retry.textContent='Tải lại';
      retry.onclick=()=>window.loadPanel(node,id,draw);
      node.replaceChildren('Chưa tải được dữ liệu. ',retry);
    }
  };
})();
