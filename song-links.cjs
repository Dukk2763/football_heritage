const songs = [
  ['Waka Waka', 'Shakira'],
  ['Wavin’ Flag', 'K’naan'],
  ['Fire', 'Meduza'],
  ['DNA', 'Andrea Bocelli'],
  ['Hayya Hayya', 'Trinidad Cardona'],
  ['Dreamers', 'Jung Kook'],
  ['Live It Up', 'Nicky Jam'],
  ['We Are One', 'Pitbull'],
  ['La Copa de la Vida', 'Ricky Martin'],
  ['Un’estate italiana', 'Gianna Nannini'],
  ['This One’s for You', 'David Guetta'],
  ['We Are the People', 'Martin Garrix'],
  ['Endless Summer', 'Oceana'],
  ['Can You Hear Me', 'Enrique Iglesias'],
  ['Força', 'Nelly Furtado'],
  ['Campione 2000', 'E-Type'],
  ['Three Lions', 'Baddiel'],
  ['The Time of Our Lives', 'Il Divo'],
  ['Boom', 'Anastacia'],
  ['Colors', 'Jason Derulo'],
  ['Akwaba', 'Magic System'],
  ['Vibra Continente', 'Léo Santana'],
  ['Puntería', 'Shakira'],
  ['Arhbo', 'Ozuna'],
  ['Light the Sky', 'Nora Fatehi'],
  ['Gloryland', 'Daryl Hall'],
  ['Celebrate the Day', 'Herbert Grönemeyer'],
  ['More Than a Game', 'Towe Jaarnek'],
  ['La La La', 'Shakira Brazil'],
  ['El Rock del Mundial', 'Los Ramblers'],
];
const clean = (s) =>
  s
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
global.window={};
require('./song-links.js');
const results = window.SongLinks;
let album=window.WC26Songs||[];
function save(){
  require('fs').writeFileSync('song-links.js','window.SongLinks='+JSON.stringify(results)+';\nwindow.WC26Songs='+JSON.stringify(album)+';');
}
(async () => {
  const lookup=await fetch('https://itunes.apple.com/lookup?id=6776010591&entity=song&limit=100').then(r=>r.json()).catch(()=>null);
  const tracks=lookup?.results?.filter(t=>t.trackName&&t.previewUrl&&t.trackViewUrl).reverse();
  if(tracks?.length>=18){
    album=tracks.map(t=>t.trackName);
    for(const t of tracks)results[t.trackName]=[t.previewUrl,t.trackViewUrl,t.artistName];
    save();
  }
  for (const [song, artist] of songs) {
    try {
      const r = await fetch(
        'https://itunes.apple.com/search?entity=song&limit=12&term=' +
          encodeURIComponent(song + ' ' + artist),
        { signal: AbortSignal.timeout(10000) },
      );
      if (r.status === 429) break;
      const j = await r.json(),
        m = j.results.find(
          (t) =>
            clean(t.trackName).includes(clean(song)) &&
            clean(t.artistName).includes(clean(artist.replace(' Brazil', ''))) &&
            t.previewUrl &&
            t.trackViewUrl,
        );
      if (m) {
        results[song] = [m.previewUrl, m.trackViewUrl, m.artistName];
        console.log(song, m.trackName.slice(0, 44));
        save();
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 3200));
  }
})();
