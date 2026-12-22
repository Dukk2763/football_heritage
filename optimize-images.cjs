// Generate missing WebP variants for newly added photos without replacing originals.
const sharp=require('sharp'),fs=require('node:fs'),path=require('node:path');
(async()=>{
  const folder=path.join(__dirname,'assets');
  let created=0,skipped=0;
  for(const name of fs.readdirSync(folder,{recursive:true})){
    if(!/\.(png|jpg|jpeg)$/i.test(name))continue;
    const file=path.join(folder,name);
    if(fs.existsSync(file+'.webp')||fs.existsSync(file.replace(/\.[^.]+$/,'.webp'))){skipped++;continue}
    const image=await sharp(file).rotate().webp({quality:83}).toBuffer();
    if(image.length>=fs.statSync(file).size)continue;
    fs.writeFileSync(file+'.webp',image,{flag:'wx'});
    created++;
  }
  console.log({created,skipped});
})().catch(e=>{console.error(e);process.exitCode=1});
