const teams = new Map(require('./fifa-rankings-cache.json').men.teams.map(t=>[t.code,t]));
const competitions = new Map(Object.entries({
  Friendly:'fifa.friendly', 'Giao hữu Quốc tế':'fifa.friendly', 'Giao hữu':'fifa.friendly',
  'UEFA Euro qualification':'uefa.euroq', 'Vòng loại UEFA EURO':'uefa.euroq',
  'African Cup of Nations qualification':'caf.nations_qual', 'Vòng loại Cúp Châu Phi (AFCON)':'caf.nations_qual', 'Vòng loại Cúp châu Phi':'caf.nations_qual',
  'UEFA Nations League':'uefa.nations', 'CONCACAF Nations League':'concacaf.nations.league',
  'Confederations Cup':'fifa.confederations', 'FIFA Confederations Cup':'fifa.confederations',
  'AFF Championship':'aff.championship', 'ASEAN Championship':'aff.championship',
  'Giải Vô địch Đông Nam Á (AFF / ASEAN Cup)':'aff.championship', 'Giải Vô địch Đông Nam Á (ASEAN Cup)':'aff.championship', 'Giải vô địch Đông Nam Á':'aff.championship',
  'FIFA World Cup':'fifa.world', 'VCK FIFA World Cup':'fifa.world',
  'UEFA Euro':'uefa.euro', 'VCK UEFA EURO':'uefa.euro',
  'Copa América':'conmebol.america', 'VCK Copa América':'conmebol.america',
  'AFC Asian Cup':'afc.asian.cup', 'VCK AFC Asian Cup':'afc.asian.cup',
  'AFC Asian Cup qualification':'afc.cupq', 'Vòng loại AFC Asian Cup':'afc.cupq', 'Vòng loại Asian Cup':'afc.cupq',
  'African Cup of Nations':'caf.nations', 'VCK Cúp Châu Phi (AFCON)':'caf.nations', 'VCK AFCON':'caf.nations',
  'Gold Cup':'concacaf.gold', 'VCK CONCACAF Gold Cup':'concacaf.gold',
  'SAFF Championship':'aff.saff', 'SAFF Cup':'aff.saff', 'Giải Vô địch Nam Á (SAFF Cup)':'aff.saff',
  'EAFF E-1 Football Championship':'eaff.championship', 'Giải Vô địch Đông Á (EAFF)':'eaff.championship',
  'Olympic Games':'fifa.olympics', 'Thế vận hội Olympic':'fifa.olympics'
}));
const aliases = {USSR:'RUS',GFR:'GER',YUG:'SRB',CZK:'CZE',SER:'SRB',LIB:'LBN',BKA:'BFA',SUD:'SDN',SIN:'SGP',MRI:'MUS',MAD:'MDG',TAN:'TZA',ZAI:'COD'};
const cache=new Map();
async function scoreboard(league,day){
  const key=league+day;
  if(cache.has(key))return cache.get(key);
  const url='https://site.api.espn.com/apis/site/v2/sports/soccer/'+league+'/scoreboard?dates='+day+'&limit=200';
  const r=await fetch(url,{signal:AbortSignal.timeout(9000)});
  if(!r.ok)return [];
  const list=(await r.json()).events.map(e=>({
    id:e.id, teams:e.competitions[0].competitors.map(c=>[aliases[c.team.abbreviation]||c.team.abbreviation, Number(c.score), c.team.displayName])
  }));
  if(cache.size>=250)cache.delete(cache.keys().next().value);
  cache.set(key,list);
  return list;
}
module.exports = async function lookup(params){
  const [date,h,a,hs,as,tour]=['date','h','a','hs','as','tour'].map(k=>params.get(k));
  if(!teams.has(h)||!teams.has(a)||h===a||!/^\d{4}-\d\d-\d\d$/.test(date)||date<'1990-01-01'||!Number.isFinite(Date.parse(date)))return null;
  let league=competitions.get(tour);
  if(tour==='FIFA World Cup qualification' || tour==='Vòng loại FIFA World Cup' || tour==='Vòng loại World Cup'){
    const confed=teams.get(h).confed;
    league=confed===teams.get(a).confed?'fifa.worldq.'+confed.toLowerCase():'fifa.worldq.playoff';
  }
  if(!league)return null;
  const days=[0,1,-1].map(delta=>new Date(Date.parse(date)+delta*86400000).toISOString().slice(0,10).replaceAll('-',''));
  for(const day of days){
    const events=await scoreboard(league,day);
    const match=events.find(e=>e.teams.some(([c,n])=>c===h&&n===+hs)&&e.teams.some(([c,n])=>c===a&&n===+as));
    if(match)return {league,eventId:match.id,names:Object.fromEntries(match.teams.map(([c,,name])=>[c,name]))};
  }
  return null;
};
