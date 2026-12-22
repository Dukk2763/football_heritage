// Public player pages resolved from local enriched multi-source catalogue + live fallback.
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
for (const f of ['./player-bios.js', './bio-extra.js']) {
  try {
    vm.runInNewContext(fs.readFileSync(require.resolve(f), 'utf8'), ctx);
  } catch {}
}
const bios = ctx.window.PlayerBios || {};
const extra = ctx.window.BioExtra || {};
const cache = new Map();
let nextRequest = 0;
const clean = (s) =>
  s
    .replace(/<sup\b[^]*?<\/sup>/gi, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|\s+/g, ' ')
    .trim();
async function page(url) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(9500),
    headers: { 'User-Agent': 'FootballHeritage/1.0 (player statistics)' },
  });
  if (!r.ok) throw Error(r.status);
  return r.text();
}
function totals(html) {
  for (const row of html.matchAll(/<tr\b[^]*?<\/tr>/gi)) {
    const cells = Array.from(row[0].matchAll(/<t[hd]\b[^>]*>([^]*?)<\/t[hd]>/gi), (m) => clean(m[1]));
    if (!/^career total$/i.test(cells[0]) || cells.length < 9) continue;
    const nums = cells.slice(-2).map((x) => x.replace(/,(?=\d{3}$)/g, ''));
    if (nums.every((x) => /^\d+$/.test(x)) && +nums[0] > 0) return nums.map(Number);
  }
}
async function profile(id, full) {
  const [slug, born] = bios[id] || [];
  if (!slug || !/^\d+$/.test(id)) return null;
  const pre = extra[id] || {};
  const data = cache.get(id) || {
    ...(pre.photo ? { photo: pre.photo } : {}),
    ...(pre.height ? { height: pre.height } : {}),
    ...(pre.weight ? { weight: pre.weight } : {}),
    ...(pre.ntFallback ? { nt: pre.ntFallback } : {}),
    ...(pre.wiki ? { wiki: pre.wiki } : {}),
  };
  if (!data.loaded) {
    if (data.photo && data.nt && !full) {
      data.loaded = true;
      cache.set(id, data);
      return data;
    }
    const wait = Math.max(0, nextRequest - Date.now());
    if (wait > 25000) return Object.keys(data).length ? data : null;
    nextRequest = Date.now() + wait + 550;
    await new Promise((r) => setTimeout(r, wait));
    try {
      const html = await page('https://www.national-football-teams.com/player/' + id + '/' + slug);
      const text = clean(html.slice(html.indexOf('<body')));
      const photo = html.match(
        /property="og:image" content="(https:\/\/www\.national-football-teams\.com\/uploads\/person_photos\/[^"]+)"/,
      )?.[1];
      if (photo && photo.includes('_' + id + '-') && !data.photo) data.photo = photo;
      const ht = html.match(/"height":\{"@type":"QuantitativeValue","value":([\d.]+),"unitCode":"MTR"/);
      if (ht && !data.height) data.height = Math.round(+ht[1] * 100);
      const nt = text.match(/Caps (\d+) \d+ starts? · \d+ as sub Goals (\d+)/i);
      if (nt) data.nt = [+nt[1], +nt[2]];
      data.loaded = true;
      cache.set(id, data);
    } catch {
      if (Object.keys(data).length) {
        data.loaded = true;
        cache.set(id, data);
      } else return null;
    }
  }
  if (full && born && !data.checked) {
    const title = slug.replace(/\.html$/, '');
    try {
      const wiki = pre.wiki || 'https://en.wikipedia.org/wiki/' + encodeURIComponent(decodeURIComponent(title));
      const html = await page(wiki);
      if (pre.wiki || html.includes('>' + born + '<')) {
        const club = totals(html);
        if (club) {
          data.club = club;
          data.wiki = wiki;
        } else if (!data.wiki) {
          data.wiki = wiki;
        }
        if (!data.photo) {
          const img = html.match(
            /class="infobox-image"[^]*?<img[^>]+src="((?:https:)?\/\/upload.wikimedia.org\/[^"]+)"/,
          )?.[1];
          if (img && !/logo|flag|icon|placeholder/i.test(img)) data.photo = img.replace(/^\/\//, 'https://');
        }
      }
    } catch {}
    data.checked = true;
  }
  return data;
}
module.exports = { profile, totals };
