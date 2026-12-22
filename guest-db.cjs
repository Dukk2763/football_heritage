'use strict';
const path=require('node:path'),fs=require('node:fs');
const folder=path.join(require('node:os').homedir(),'.footballheritage');
const schema=`
CREATE TABLE IF NOT EXISTS guests (
 owner TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, created BIGINT NOT NULL, seen BIGINT NOT NULL,
 revision INTEGER NOT NULL, wallet TEXT NOT NULL, points BIGINT NOT NULL, packs INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS guest_recovery (
 owner TEXT PRIMARY KEY REFERENCES guests(owner) ON DELETE CASCADE,
 digest TEXT UNIQUE NOT NULL, sealed TEXT NOT NULL, expires BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS player_accounts (
 owner TEXT PRIMARY KEY REFERENCES guests(owner) ON DELETE CASCADE,
 email TEXT UNIQUE NOT NULL, salt TEXT, digest TEXT, google_id TEXT UNIQUE,
 nickname TEXT NOT NULL, avatar TEXT NOT NULL, listed INTEGER NOT NULL DEFAULT 0,
 locked INTEGER NOT NULL DEFAULT 0, version INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS player_sessions (
 token TEXT PRIMARY KEY, owner TEXT NOT NULL REFERENCES player_accounts(owner) ON DELETE CASCADE,
 expires BIGINT NOT NULL, version INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS player_session_owner ON player_sessions(owner);
CREATE INDEX IF NOT EXISTS player_expiry ON player_sessions(expires);
CREATE INDEX IF NOT EXISTS by_activity ON guests(seen DESC);
CREATE TABLE IF NOT EXISTS progress (
 owner TEXT REFERENCES guests(owner) ON DELETE CASCADE, slot TEXT NOT NULL, content TEXT NOT NULL,
 revision INTEGER NOT NULL, PRIMARY KEY(owner,slot)
);`;
let query,ready;
function init(){
  if(process.env.FH_DATABASE_URL){
    const url=process.env.FH_DATABASE_URL;
    const useSsl=/sslmode=require|neon\.tech|render\.com|supabase\.co|amazonaws\.com/i.test(url);
    const pool=new (require('pg').Pool)({connectionString:url,max:10,connectionTimeoutMillis:12000,...(useSsl?{ssl:{rejectUnauthorized:false}}:{})});
    pool.on('error',()=>console.warn('PostgreSQL tạm mất kết nối'));
    query=async(sql,args)=>{
      let n=0;
      return (await pool.query(sql.replace(/\?/g,()=>'$'+(++n)),args)).rows;
    };
    return pool.query(schema);
  }
  fs.mkdirSync(folder,{recursive:true,mode:0o700});
  const db=new (require('node:sqlite').DatabaseSync)(path.join(folder,'guests.sqlite'));
  db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000; PRAGMA synchronous=NORMAL;'+schema);
  const cache=new Map();
  query=(sql,args)=>{
    if(!cache.has(sql))cache.set(sql,db.prepare(sql));
    return cache.get(sql).all(...args);
  };
}
async function run(sql,...args){
  await (ready??=Promise.resolve().then(init).catch(e=>{ready=null;throw e}));
  return query(sql,args);
}
exports.schema=schema;
exports.issue=(owner,digest,sealed,expires)=>run(
  'INSERT INTO guest_recovery(owner,digest,sealed,expires) VALUES(?,?,?,?) ON CONFLICT(owner) DO UPDATE SET digest=excluded.digest,sealed=excluded.sealed,expires=excluded.expires',
  owner,digest,sealed,expires);
exports.consume=async(digest,owner)=>(await run(
  'DELETE FROM guest_recovery WHERE digest=? AND owner<>? AND expires>? RETURNING owner,sealed',digest,owner,Date.now()))[0];
exports.read=async owner=>(await run('SELECT revision,wallet,code FROM guests WHERE owner=?',owner))[0];
exports.create=(owner,code,a,now)=>run('INSERT INTO guests VALUES (?,?,?,?,1,?,?,?) ON CONFLICT(owner) DO NOTHING',owner,code,now,now,JSON.stringify(a),a.points,a.opened);
exports.update=async(owner,rev,a)=>!!(await run('UPDATE guests SET wallet=?,points=?,packs=?,revision=revision+1,seen=? WHERE owner=? AND revision=? RETURNING revision',JSON.stringify(a),a.points,a.opened,Date.now(),owner,rev)).length;
exports.touch=owner=>run('UPDATE guests SET seen=? WHERE owner=? AND seen<?',Date.now(),owner,Date.now()-60000);
exports.slots=async(owner,known)=>{
  const rows=await run('SELECT slot,revision FROM progress WHERE owner=?',owner);
  return Promise.all(rows.map(async row=>{
    if(known?.[row.slot]===row.revision)return row;
    return (await run('SELECT slot,content,revision FROM progress WHERE owner=? AND slot=?',owner,row.slot))[0];
  }));
};
exports.save=async(owner,slot,content,rev)=> (rev===0?
  await run('INSERT INTO progress VALUES(?,?,?,1) ON CONFLICT(owner,slot) DO NOTHING RETURNING revision',owner,slot,content):
  await run('UPDATE progress SET content=?,revision=revision+1 WHERE owner=? AND slot=? AND revision=? RETURNING revision',content,owner,slot,rev))[0];
exports.mergeNotifSeen=async(owner,incoming)=>{
  const existing=(await run('SELECT content,revision FROM progress WHERE owner=? AND slot=?',owner,'fh.notif.seen'))[0];
  let cur={};
  try{if(existing?.content)cur=JSON.parse(existing.content)||{}}catch{}
  const inc=incoming&&typeof incoming==='object'?incoming:{};
  const merged={
    walletCount:Math.max(0,Number(cur.walletCount)||0,Number(inc.walletCount)||0),
    walletTime:Math.max(0,Number(cur.walletTime)||0,Number(inc.walletTime)||0),
    feedbackTime:Math.max(0,Number(cur.feedbackTime)||0,Number(inc.feedbackTime)||0),
    updatedAt:Date.now()
  };
  const content=JSON.stringify(merged);
  const row=(await run(
    'INSERT INTO progress(owner,slot,content,revision) VALUES(?,?,?,1) ON CONFLICT(owner,slot) DO UPDATE SET content=excluded.content,revision=progress.revision+1 RETURNING revision',
    owner,'fh.notif.seen',content
  ))[0];
  return row?{revision:row.revision,content}:null;
};
exports.run=run;
exports.list=async(search,offset,registered=false)=>{
  const q='%'+search.toLowerCase().trim().slice(0,128)+'%';
  const from=' FROM guests g '+(registered?'JOIN':'LEFT JOIN')+' player_accounts a ON g.owner=a.owner WHERE g.code LIKE ? OR a.email LIKE ? OR lower(a.nickname) LIKE ?';
  const [{total}]=await run('SELECT COUNT(*) AS total'+from,q,q,q);
  const guests=await run('SELECT g.code,g.created,g.seen,g.points,g.packs,a.nickname,a.email,a.locked'+from+' ORDER BY g.seen DESC,g.code LIMIT 25 OFFSET ?',q,q,q,offset);
  return {total:Number(total),guests};
};
const sessionId=t=>require('node:crypto').createHash('sha256').update('admin:'+t).digest('hex').slice(0,24);
async function active(code){
  return run('SELECT s.token,s.expires FROM player_sessions s JOIN player_accounts a ON a.owner=s.owner JOIN guests g ON g.owner=a.owner WHERE g.code=? AND a.locked=0 AND s.version=a.version AND s.expires>? ORDER BY s.expires DESC',code,Date.now());
}
exports.sessions=async code=>(await active(code)).map(s=>({id:sessionId(s.token),expires:Number(s.expires)}));
exports.revoke=async(code,id)=>{
  if(id==='all')return (await run('UPDATE player_accounts SET version=version+1 WHERE owner=(SELECT owner FROM guests WHERE code=?) RETURNING owner',code)).length>0;
  const row=(await active(code)).find(s=>sessionId(s.token)===id);
  return !!row&&(await run('DELETE FROM player_sessions WHERE token=? RETURNING owner',row.token)).length>0;
};
exports.setLocked=async(code,locked)=>{
  const rows=await run('UPDATE player_accounts SET locked=?,version=version+1 WHERE owner=(SELECT owner FROM guests WHERE code=?) AND locked<>? RETURNING owner',+locked,code,+locked);
  return !!rows.length;
};
exports.allForLeaderboard=()=>run('SELECT code,wallet,points,seen FROM guests WHERE NOT EXISTS (SELECT 1 FROM player_accounts a WHERE a.owner=guests.owner AND a.locked=1) ORDER BY seen DESC LIMIT 400');
