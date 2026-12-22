(()=>{
  const observers=new Map();
  window.connectBracket=(grid,key)=>{
    observers.get(key)?.disconnect();
    if(!grid)return;
    const columns=Array.from(grid.children);
    const cards=columns.map(col=>Array.from(col.querySelectorAll('[data-side-a]')));
    const cup=key==='cup';
    let focus=Number(grid.dataset.focus ?? columns.length-1),first=0,last=focus;
    let buttons=[];
    if(cup){
      const bar=grid.previousElementSibling;
      buttons=columns.map((col,i)=>{
        col.style.setProperty('--games',Math.max(1,cards[i].filter(m=>!m.closest('.bronze-game')).length));
        const button=document.createElement('button');
        button.type='button';
        button.textContent=col.querySelector('h4').textContent;
        button.onclick=()=>{focus=i;draw()};
        bar.append(button);
        return button;
      });
      let touch;
      grid.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
      grid.addEventListener('touchend',e=>{
        if(!touch || e.touches.length)return;
        const end=e.changedTouches[0],dx=end.clientX-touch.clientX,dy=end.clientY-touch.clientY;
        touch=null;
        if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5){
          focus=Math.max(0,Math.min(columns.length-1,first-Math.sign(dx)));
          draw();
        }
      },{passive:true});
    }
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.classList.add('bracket-lines');
    svg.setAttribute('aria-hidden','true');
    grid.append(svg);
    function draw(){
      if(!grid.clientWidth)return;
      if(cup){
        const width=grid.clientWidth;
        const count=Math.min(columns.length,width>=880?3:width>=570?2:1);
        first=Math.max(0,Math.min(focus,columns.length-count));
        last=first+count-1;
        while(first<focus&&cards[first].length>4&&cards[focus].length<=4)first++;
        const visible=last-first+1;
        columns.forEach((col,i)=>{
          col.hidden=i<first||i>last;
          buttons[i].classList.toggle('on',!col.hidden);
          buttons[i].setAttribute('aria-pressed',String(!col.hidden));
        });
        const bronze=columns[last].querySelector('.bronze-game');
        grid.style.setProperty('--slots',Math.max(cards[first].length,bronze?4:1));
        grid.style.setProperty('--columns',visible);
      }
      const origin=grid.getBoundingClientRect();
      const x=grid.scrollLeft-origin.left,y=grid.scrollTop-origin.top;
      const rects=new Map(cards.flat().map(el=>[el,el.getBoundingClientRect()]));
      svg.setAttribute('width',cup?grid.clientWidth:Math.ceil(columns.at(-1).getBoundingClientRect().right+x));
      svg.setAttribute('height',grid.clientHeight);
      const paths=[];
      for(let i=first+1;i<=last;i++){
        for(const target of cards[i]){
          const bronze=target.matches('.is-third')||target.closest('.bronze-game');
          const b=rects.get(target);
          const feeds=target.dataset.from?.split(',');
          const sources=feeds ? feeds.map(index=>cards[i-1][index]) :
            [target.dataset.sideA,target.dataset.sideB].map(team=>{
            if(!team||['—','TBD','undefined','null'].includes(team))return;
            return cards[i-1].findLast(m=>m.dataset.sideA===team||m.dataset.sideB===team);
          });
          sources.forEach((src,k)=>{
            if(!src)return;
            const a=rects.get(src);
            const start=a.right+x, end=b.left+x;
            const from=a.top+y+a.height*(bronze?.68:.5);
            const to=b.top+y+b.height*(cup&&!bronze?.5:k?.65:.35);
            const mid=start+(end-start)*(bronze?.75:cup?.5:.42);
            paths.push('<path class="'+(bronze?'bronze':'advance')+'" d="M'+start+' '+from+'H'+mid+'V'+to+'H'+end+'"/>');
          });
        }
      }
      svg.innerHTML=paths.join('');
    }
    const ro=new ResizeObserver(draw);
    observers.set(key,ro);
    [grid,...columns,...cards.flat()].forEach(el=>ro.observe(el));
    draw();
  };
})();
