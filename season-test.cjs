const assert = require('node:assert/strict');
global.window = {};
for (const f of [
  'fifa-rankings-data',
  'nation-h2h-data',
  'wc-matches-details',
  'cup-model',
  'cup-match',
  'cup-national',
  'career-squads',
  'career-calendar',
  'coach-career',
])
  require('./' + f);
const M = window.CupModel,
  C = window.CoachCareer;
const codes = window.WC_MATCHES_DETAILS[2026].groupList.flatMap((g) => g.rows.map((r) => r[0]));
for (let i = 0; i < 150; i++) {
  const s = M.draw({ key: 'wc', codes, host: 'MEX' });
  assert(!s.relaxed);
  assert.equal(s.groups[0][0], 'MEX');
  assert.equal(s.groups[1][0], 'CAN');
  assert.equal(s.groups[3][0], 'USA');
  for (const g of s.groups) {
    const cs = g.map((c) => M.by[c].confed);
    assert(cs.includes('UEFA'));
    for (const c of cs) assert(cs.filter((a) => a === c).length <= (c === 'UEFA' ? 2 : 1));
    g.forEach((t, j) => assert(s.pots[j].includes(t)));
  }
}
console.log('150 draws OK');
for(let i=0;i<300;i++){
  const codes=[];
  for(const t of M.shuffle([...M.teams])){
    if(!M.wcLimit([...codes,t.code],12))codes.push(t.code);
    if(codes.length===48)break;
  }
  const s=M.draw({key:'wc',codes,host:codes[0]});
  assert.equal(s.groups[0][0],codes[0]);
  assert.equal(new Set(s.groups.flat()).size,48);
  for(const group of s.groups){
    assert.equal(M.wcLimit(group,1),'');
    group.forEach((c,j)=>assert(s.pots[j].includes(c)));
  }
}
assert.throws(()=>M.draw({key:'wc',codes:M.teams.filter(t=>t.confed==='UEFA').slice(0,48).map(t=>t.code)}),RangeError);
console.log('300 custom World Cup draws OK');
for (const team of M.teams) {
  let s = C.create(team.code, '2023-01-01'),
    day = '';
  for (let j = 0; j < 105; j++) {
    const g = C.prepare(s);
    assert(g.day >= day, team.code + ' ' + day + ' ' + g.day);
    assert(g.opp && g.opp !== s.code);
    assert(Number.isFinite(s.rating[team.code]));
    day = g.day;
    C.play(s);
    if (j === 40) s = JSON.parse(JSON.stringify(s));
  }
  assert.equal(s.played, 105);
}
console.log('211 careers OK');
const past=C.create('VIE','2022-12-01');
assert.equal(C.prepare(past).day.slice(0,4),'2022');
while(C.prepare(past).day<'2023')C.play(past);
assert.equal(C.prepare(past).day,'2023-01-03');
assert.equal(past.log[0].careerXI.VIE.length>=11,true);
console.log('History transition OK');
const simulate=M.play;
for(const [code,start] of [['VIE','2019-01-01'],['GER','2022-11-20'],['ITA','2021-06-10'],['VIE','2022-12-01']]){
  for(const win of [true,false]){
    M.play=(st,a,b,ko)=>a!==code&&b!==code?simulate(st,a,b,ko):{a,b,x:(a===code)===win?4:0,y:(b===code)===win?4:0,seed:7,ta:0,tb:0};
    const career=C.create(code,start);
    while(Date.parse(C.prepare(career).day)<Date.parse(start)+86400000*60)C.play(career);
    assert.equal(career.titles.length,win?1:0);
  }
}
M.play=simulate;
console.log('Historical knockout paths OK');
const vie = C.create('VIE', '2023-01-01');
const regular = M.play;
M.play = (s, a, b, ko) =>
  [a, b].includes('VIE') ? { a, b, x: a === 'VIE' ? 5 : 0, y: b === 'VIE' ? 5 : 0 } : regular(s, a, b, ko);
const seen = [];
while (C.prepare(vie).day < '2027-03-01') {
  const g = C.prepare(vie);
  seen.push(g.key);
  C.play(vie);
}
assert.equal(seen.filter((k) => k === 'wc2').length, 6);
assert.equal(seen.filter((k) => k === 'wc3').length, 10);
assert(vie.titles.includes('World Cup 2026'));
assert(vie.titles.includes('Asian Cup 2027'));
console.log('Vietnam qualification OK');
const playoff = C.create('VIE','2023-01-01');
playoff.queue = [{day:'2025-11-18',opp:'IRQ',key:'wc5',title:'Play-off AFC',last:true}];
playoff.stages.wc5={group:['VIE','IRQ'],others:[],results:[],title:'AFC'};
C.play(playoff);
assert.equal(playoff.playoff.length,6);
assert.deepEqual(playoff.playoff.map(c=>M.by[c].confed).sort(),['AFC','CAF','CONCACAF','CONCACAF','CONMEBOL','OFC']);
assert.equal(C.prepare(playoff).key,'inter');
while(C.prepare(playoff).key==='inter') C.play(playoff);
assert.equal(C.prepare(playoff).key,'world');
console.log('Intercontinental play-off OK');
