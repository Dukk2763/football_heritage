const clean = (s) =>
  s
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
module.exports=function parse(html){
  const players=[];
  for (const m of html.matchAll(/<tbody class="pos-(\w+)">([\s\S]*?)<\/tbody>/g)) {
    for (const row of m[2].split('<tr>').slice(1)) {
      const a = row.match(/href="\/player\/(\d+)\/[^"]+">([^<]+)<\/a>/);
      const p = row.match(/<td class="hide-sm muted">([^<]*)<\/td>/);
      if (!a || !p) continue;
      const nums = Array.from(row.matchAll(/<td class="num[^"]*">(\d+)<\/td>/g), (m) => +m[1]);
      players.push([clean(a[2]), clean(p[1]), m[1].toUpperCase(), +a[1], nums[0] || 0, nums[1] || 0]);
    }
  }
  return players;
};
