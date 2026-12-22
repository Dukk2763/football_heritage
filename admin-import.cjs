const fs=require('node:fs/promises');
const path=require('node:path');
const os=require('node:os');
const execute=require('node:util').promisify(require('node:child_process').execFile);
const scripts={
  'nation-h2h-data':['sync-nation-h2h.js','NATION_H2H'],
  'club-players':['sync-club-players.cjs','ClubPlayers','--refresh'],
  'team-squads-data':['sync-team-squads.js','TOURNAMENT_SQUADS_DATA']
};
function merge(id,old,next){
  if(id==='nation-h2h-data'){
    if(!next.total||!next.pairs)throw Error('empty');
    if(old && (next.total<old.total||next.last<old.last))return old;
    return next;
  }
  const merged={...old};
  let received=0;
  for(const [key,entry] of Object.entries(next)){
    if(!/^\d+$/.test(key))continue;
    const prev=merged[key];
    const squad=id==='club-players'?entry:entry.sq;
    if(!squad?.length)continue;
    received++;
    if(squad.length<(prev?.sq||prev||[]).length)continue;
    merged[key]=id==='club-players'?entry:{...prev,...entry,st:entry.st||prev?.st||'',fm:prev?.fm||{}};
  }
  if(!received)throw Error('empty');
  return merged;
}
async function refresh(id){
  const [script,variable,...args]=scripts[id];
  const file=path.join(__dirname,id+'.js');
  const temp=await fs.mkdtemp(path.join(os.tmpdir(),'fh-sync-'));
  const output=path.join(temp,'data.js');
  const parse=text=>JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1));
  try{
    await execute(process.execPath,[script,...args],{windowsHide:true,cwd:__dirname,timeout:900000,env:{...process.env,FH_SNAPSHOT:output}});
    const next=parse(await fs.readFile(output,'utf8'));
    const original=await fs.readFile(file,'utf8').catch(err=>{if(err.code!=='ENOENT')throw err;return ''});
    const old=original?parse(original):null;
    const content=JSON.stringify(merge(id,old,next));
    if(content===JSON.stringify(old))return;
    const prefix=original.startsWith('//')?original.split('\n')[0]+'\n':'';
    await fs.writeFile(file+'.tmp',prefix+'window.'+variable+' = '+content+';\n');
    await fs.rename(file+'.tmp',file);
  }finally{
    await fs.rm(output,{force:true});
    await fs.rmdir(temp);
  }
}
module.exports={refresh,merge};
