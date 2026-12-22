const pages = [
'List_of_footballers_with_500_or_more_goals',
"List_of_men's_footballers_with_50_or_more_international_goals",
'List_of_FIFA_World_Cup_top_goalscorers',
'UEFA_European_Championship_top_goalscorers',
'Copa_América_records_and_statistics',
'Africa_Cup_of_Nations_records_and_statistics',
'AFC_Asian_Cup_records_and_statistics',
'List_of_UEFA_Champions_League_top_scorers',
'List_of_footballers_with_100_or_more_Premier_League_goals',
'La_Liga_top_scorers',
'List_of_Serie_A_players_with_100_or_more_goals',
'List_of_Bundesliga_top_scorers',
'List_of_Ligue_1_top_scorers',
'ASEAN_Championship','Kylian_Mbappé','Sergio_Agüero','List_of_international_goals_scored_by_Luis_Suárez','Brahim_Díaz','Jonathan_David','Neymar','Ousmane_Dembélé','Lautaro_Martínez'
];
const clean=s=>s.replace(/<sup\b[^>]*>[\s\S]*?<\/sup>/gi,'').replace(/<[^>]+>/g,'').replace(/&nbsp;|&#160;/g,' ').replace(/\s+/g,' ').trim();
async function tables(i){
 const r=await fetch('https://en.wikipedia.org/wiki/'+pages[i],{signal:AbortSignal.timeout(16000),headers:{'User-Agent':'FootballHistoryStats/1.0 (personal statistics viewer)'}});
 if(!r.ok)throw Error(r.status);

 const html=(await r.text()).replace(/ data-mw='[^']*'/g,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/g,'');
 return [...html.matchAll(/<table\b[^>]*class="[^"]*wikitable[^"]*"[^>]*>([\s\S]*?)<\/table>/gi)].map(t=>{
  const rows=[];
  [...t[1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].forEach((row,k)=>{
   let col=0;
   rows[k]??=[];
   for(const c of row[1].matchAll(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/gi)){
    while(rows[k][col]!=null)col++;
    const span=Math.min(200,Number(c[1].match(/rowspan="(\d+)"/)?.[1]||1));
    for(let n=k;n<k+span;n++)(rows[n]??=[])[col]=clean(c[2]);
    col++;
   }
  });
  return rows;
 });
}

const boards = require('./stats-data');
const aliases = {'ronaldo-r9':'Ronaldo',raul:'Raúl','andrew-cole':'Andy Cole','ademir-menezes':'Ademir'};
const extras = {0:[14],4:[15,16],5:[17],10:[21],12:[18,19,20]};
function individual(i, data) {
 const rows=data.flat();
 if(i===21) return ['lautaro-martinez',rows.filter(r=>r[2]==='Serie A').reduce((sum,r)=>sum+Number(r[4]),0)];
 if(i===14) return ['mbappe', Number(rows.find(r=>r[0]==='Career total')?.at(-1))+Number(rows.find(r=>r[0]==='Total' && r.length===3)?.at(-1))];
 if(i===16) return ['suarez',Number(rows.find(r=>r[0]==='Copa América')?.[1])];
 if(i===15 || i===17) return [i===15?'aguero':'brahim-diaz',rows.filter(r=>/^\d+$/.test(r[0]) && r.some(c=>i===15?/Copa América/.test(c):/Africa Cup of Nations$/.test(c))).length];
 return [['jonathan-david','neymar','dembele'][i-18],rows.filter(r=>r[2]==='Ligue 1').reduce((s,r)=>s+Number(r[4]),0)];
}
async function collect(i, read=tables) {
 const board=boards[i];
 const data=await read(i);
 const k=[7,4,3,3,3,3,4][i]||2;
 const table=data.find(t=>t[0]?.[1]==='Player' && (i===0 ? t[2]?.[1]==='Cristiano Ronaldo' && t[2].length===9 : /^Goals(\s*scored)?$/i.test(t[0][k]) && t[0][0]==='Rank'));
 if(!table) throw Error('Missing scoring table '+i);
 const goals={};
 for(const p of board.goals){
  const row=table.find(r=>r[1]?.replace(/\*$/,'')===(aliases[p.id]||p.name));
  if(row) goals[p.id]=Number(row[k]);
 }
 await Promise.all((extras[i]||[]).map(async j=>{
  try {
   const [id,value]=individual(j,await read(j));
   if(value && (!goals[id] || value>goals[id]))goals[id]=value;
  } catch {}
 }));
 for(const p of board.goals){
  const n=goals[p.id];
  if(!Number.isInteger(n)||n<1||n>p.val+Math.max(10,p.val*.4)) delete goals[p.id];
 }
 if(!Object.keys(goals).length) throw Error('No matching players');
 return {goals,checked:Date.now()};
}
const cache=new Map();
async function records(id){
 const i=boards.findIndex(b=>b.id===id);
 if(i<0)return {stale:true};
 const state=cache.get(i)||{};
 cache.set(i,state);
 if(Date.now()>= (state.next||0) && !state.pending){
  state.pending=collect(i).then(result=>{
   state.result=result;
   state.next=Date.now()+900000;
  }).catch(()=>{
   state.result={...state.result,stale:true};
   state.next=Date.now()+60000;
  }).finally(()=>state.pending=null);
 }
 await state.pending;
 const result={...state.result,url:'https://en.wikipedia.org/wiki/'+pages[i]};
 if(i===0){
  const live=await require('./career-sync')();
  if(!live.stale) {
   result.goals={...result.goals,...live.goals};
   result.liveChecked=live.checked;
  }
 }
 return result;
}
module.exports={records,collect};
if(require.main===module)(async()=>{
 for(const [i,b] of boards.entries()){
  const d=await records(b.id);
  console.log(b.id,b.goals.length,b.goals.filter(p=>!d.goals?.[p.id]).map(p=>p.id),JSON.stringify(d.goals));
 }
})();
