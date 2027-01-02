// ============================================================================
// EXTRA AWARDS MODULE — FOOTBALL HERITAGE
// 1. 👟 Chiếc Giày Vàng Châu Âu (European Golden Shoe, 1968–2026)
// 2. 🧤 Găng Tay Vàng (Yashin Trophy 2019–2026 & World Cup Golden Glove 1994–2026)
// 3. 🌟 Cậu Bé Vàng (Golden Boy Award, 2003–2026)
// - Đầy đủ ảnh chân dung 100% chủ nhân giải thưởng
// - Mở hồ sơ chi tiết ngay tại chỗ (KHÔNG chuyển trang sang Huyền Thoại khi đóng!)
// ============================================================================
(function () {
  'use strict';

  const shoeRoot = document.getElementById('goldenShoeApp');
  const yashinRoot = document.getElementById('yashinApp');
  const boyRoot = document.getElementById('goldenBoyApp');
  if (!shoeRoot && !yashinRoot && !boyRoot) return;

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().trim();
  const flagImg = (code) => code ? `<img class="lg-flag" src="assets/fifa/flags/${esc(code)}.webp" alt="" loading="lazy" onerror="this.style.display='none'" />` : '';
  const clubHtml = (name) => (window.renderClubNamesWithLogos ? window.renderClubNamesWithLogos(name) : esc(name));

  // Hợp nhất hồ sơ cầu thủ có sẵn (121 Legends + Ballon d'Or + Puskás + 32 Extra Award Profiles)
  const profileById = new Map();
  const profileByNormName = new Map();
  const extraProfs = Object.values(window.EXTRA_AWARD_PROFILES || {});
  for (const src of [window.LEGENDS_DATA, window.BALLONDOR_EXTRA_PROFILES, window.PUSKAS_EXTRA_PROFILES, extraProfs]) {
    for (const p of src || []) {
      if (!p || !p.id) continue;
      if (!profileById.has(p.id)) profileById.set(p.id, p);
      profileByNormName.set(norm(p.name), p);
    }
  }
  function findProfile(id, name, imgSlug) {
    if (imgSlug && window.EXTRA_AWARD_PROFILES && window.EXTRA_AWARD_PROFILES[imgSlug]) return window.EXTRA_AWARD_PROFILES[imgSlug];
    if (id && profileById.has(id)) return profileById.get(id);
    if (name && profileByNormName.has(norm(name))) return profileByNormName.get(norm(name));
    return null;
  }

  function winnerGrid(list, type, source) {
    const icon = { shoe: '👟', yashin: '🧤', boy: '🌟' }[type];
    return `<div class="lg-grid aw-bd-grid">${list.map((r, idx) => {
      const profile = findProfile(r.id, r.name, r.img);
      const shirt = profile?.shirtNumber;
      const photo = resolvePhoto(r);
      const position = profile?.posVi || POS_LABEL[profile?.pos] || (type === 'yashin' ? 'Thủ môn' : '');
      const wins = source.filter(item => item.name === r.name && item.year <= r.year).length;
      const badge = type === 'shoe' ? `${r.goals} bàn thắng`
        : type === 'boy' ? `${r.age} tuổi` : `Lần thứ ${wins}`;
      const detail = type === 'shoe' ? `⚽ ${r.pts} điểm hệ số`
        : type === 'boy' ? `🌟 Golden Boy ${r.year}`
        : r.runner ? `🥈 Á quân · ${esc(r.runner)}` : `📍 World Cup · ${esc(r.host)}`;
      return `<article class="lg-card aw-bd-card" data-ea-${type}="${idx}" tabindex="0" role="button" title="Xem hồ sơ chi tiết · ${esc(r.name)}">
        <div class="lg-card-media">
          ${photo ? `<img class="lg-card-photo" src="${esc(photo)}" alt="${esc(r.name)}" loading="lazy" onerror="this.hidden=true">` : ''}
          <div class="lg-card-vignette"></div>
          <div class="lg-card-top">
            <span class="aw-year-badge">${icon} ${esc(r.season || r.year)}</span>
            ${shirt ? `<span class="lg-card-num" title="Số áo gắn liền">#${esc(shirt)}</span>` : ''}
          </div>
          <span class="lg-bdor-tag">${badge}</span>
          <div class="lg-card-head-overlay">
            <div class="lg-card-country">${flagImg(r.code)} <span>${esc(r.club)}</span></div>
            <h3>${esc(r.name)}</h3>
            <small>${esc(position)}</small>
          </div>
        </div>
        <div class="lg-card-body">
          <p class="lg-card-hon aw-note-clamp">${esc(r.note)}</p>
          <div class="aw-card-podium"><div>${detail}</div><div>${esc(r.nation)}</div></div>
          <div class="lg-card-foot">
            <span class="lg-era-tag">${shirt ? `👕 Số áo #${esc(shirt)}` : ''}</span>
            <span class="lg-open-cue">Xem hồ sơ chi tiết</span>
          </div>
        </div>
      </article>`;
    }).join('')}</div>`;
  }

  for (const root of [shoeRoot, yashinRoot, boyRoot]) {
    root?.addEventListener('keydown', e => {
      if (e.target.matches('.aw-bd-card') && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        e.target.click();
      }
    });
  }

  function resolvePhoto(r) {
    if (r.img) return `assets/awards-players/${r.img}.webp?v=11`;
    const p = findProfile(r.id, r.name);
    if (p) return `assets/legends/${p.id}.webp?v=11`;
    if (r.id) return `assets/legends/${r.id}.webp?v=11`;
    return '';
  }

  // ==========================================================================
  // 1. DỮ LIỆU CHIẾC GIÀY VÀNG CHÂU ÂU (EUROPEAN GOLDEN SHOE 1968–2026)
  // ==========================================================================
  const GOLDEN_SHOE_DATA = [
    { season: '2025–26', year: 2026, name: 'Harry Kane', id: 'kane', code: 'ENG', nation: 'Anh', club: 'Bayern Munich', goals: 38, pts: 76, note: 'Mùa giải rực rỡ đưa Kane giành cả Chiếc Giày Vàng châu Âu lần thứ 2 lẫn Quả Bóng Vàng 2026.' },
    { season: '2024–25', year: 2025, name: 'Kylian Mbappé', id: 'mbappe', code: 'FRA', nation: 'Pháp', club: 'Real Madrid', goals: 31, pts: 62, note: 'Chiếc Giày Vàng châu Âu đầu tiên của Mbappé ngay trong mùa giải ra mắt Real Madrid.' },
    { season: '2023–24', year: 2024, name: 'Harry Kane', id: 'kane', code: 'ENG', nation: 'Anh', club: 'Bayern Munich', goals: 36, pts: 72, note: '36 bàn ngay mùa đầu tiên tại Bundesliga, phá kỷ lục ghi bàn tân binh giải đấu.' },
    { season: '2022–23', year: 2023, name: 'Erling Haaland', id: 'haaland', code: 'NOR', nation: 'Na Uy', club: 'Manchester City', goals: 36, pts: 72, note: 'Phá kỷ lục mọi thời đại Premier League (36 bàn/35 trận) cùng cú ăn ba lịch sử.' },
    { season: '2021–22', year: 2022, name: 'Robert Lewandowski', id: 'lewandowski', code: 'POL', nation: 'Ba Lan', club: 'Bayern Munich', goals: 35, pts: 70, note: 'Bảo vệ thành công Chiếc Giày Vàng châu Âu với hiệu suất ghi bàn hủy diệt.' },
    { season: '2020–21', year: 2021, name: 'Robert Lewandowski', id: 'lewandowski', code: 'POL', nation: 'Ba Lan', club: 'Bayern Munich', goals: 41, pts: 82, note: 'Xô đổ kỷ lục 40 bàn tồn tại 49 năm của huyền thoại Gerd Müller tại Bundesliga.' },
    { season: '2019–20', year: 2020, name: 'Ciro Immobile', id: '', img: 'ciro-immobile', code: 'ITA', nation: 'Ý', club: 'Lazio', goals: 36, pts: 72, note: 'Cân bằng kỷ lục ghi bàn một mùa Serie A, vượt mặt Lewandowski và Ronaldo.' },
    { season: '2018–19', year: 2019, name: 'Lionel Messi', id: 'messi', code: 'ARG', nation: 'Argentina', club: 'FC Barcelona', goals: 36, pts: 72, note: 'Chiếc Giày Vàng thứ 6 — lập kỷ lục vô tiền khoáng hậu của bóng đá châu Âu (3 mùa liên tiếp).' },
    { season: '2017–18', year: 2018, name: 'Lionel Messi', id: 'messi', code: 'ARG', nation: 'Argentina', club: 'FC Barcelona', goals: 34, pts: 68, note: 'Giành Chiếc Giày Vàng thứ 5, vượt qua kỷ lục 4 lần trước đó của Cristiano Ronaldo.' },
    { season: '2016–17', year: 2017, name: 'Lionel Messi', id: 'messi', code: 'ARG', nation: 'Argentina', club: 'FC Barcelona', goals: 37, pts: 74, note: '37 bàn tại La Liga mang về danh hiệu Chiếc Giày Vàng châu Âu thứ 4.' },
    { season: '2015–16', year: 2016, name: 'Luis Suárez', id: 'suarez', code: 'URU', nation: 'Uruguay', club: 'FC Barcelona', goals: 40, pts: 80, note: 'Cầu thủ đầu tiên phá thế song mã Messi–Ronaldo trong kỷ nguyên đỉnh cao với 40 bàn La Liga.' },
    { season: '2014–15', year: 2015, name: 'Cristiano Ronaldo', id: 'cristiano-ronaldo', code: 'POR', nation: 'Bồ Đào Nha', club: 'Real Madrid', goals: 48, pts: 96, note: '48 bàn tại La Liga — kỷ lục cá nhân của CR7, trở thành người đầu tiên chạm mốc 4 Chiếc Giày Vàng.' },
    { season: '2013–14', year: 2014, name: 'Cristiano Ronaldo & Luis Suárez', id: 'cristiano-ronaldo', code: 'POR', nation: 'Bồ Đào Nha / Uruguay', club: 'Real Madrid / Liverpool', goals: 31, pts: 62, note: 'Đồng sở hữu danh hiệu với cùng 31 bàn tại La Liga và Premier League.' },
    { season: '2012–13', year: 2013, name: 'Lionel Messi', id: 'messi', code: 'ARG', nation: 'Argentina', club: 'FC Barcelona', goals: 46, pts: 92, note: 'Ghi bàn trong 21 trận liên tiếp tại La Liga — kỷ lục thế giới không tưởng.' },
    { season: '2011–12', year: 2012, name: 'Lionel Messi', id: 'messi', code: 'ARG', nation: 'Argentina', club: 'FC Barcelona', goals: 50, pts: 100, note: 'KỶ LỤC MỌI THỜI ĐẠI: 50 bàn thắng (100 điểm) trong một mùa giải La Liga!' },
    { season: '2010–11', year: 2011, name: 'Cristiano Ronaldo', id: 'cristiano-ronaldo', code: 'POR', nation: 'Bồ Đào Nha', club: 'Real Madrid', goals: 40, pts: 80, note: 'Người đầu tiên cán mốc 40 bàn trong một mùa giải La Liga hiện đại.' },
    { season: '2009–10', year: 2010, name: 'Lionel Messi', id: 'messi', code: 'ARG', nation: 'Argentina', club: 'FC Barcelona', goals: 34, pts: 68, note: 'Chiếc Giày Vàng châu Âu đầu tiên trong sự nghiệp của Lionel Messi ở tuổi 22.' },
    { season: '2008–09', year: 2009, name: 'Diego Forlán', id: 'forlan', code: 'URU', nation: 'Uruguay', club: 'Atlético Madrid', goals: 32, pts: 64, note: 'Chiếc Giày Vàng thứ 2 trong sự nghiệp của tiền đạo người Uruguay.' },
    { season: '2007–08', year: 2008, name: 'Cristiano Ronaldo', id: 'cristiano-ronaldo', code: 'POR', nation: 'Bồ Đào Nha', club: 'Manchester United', goals: 31, pts: 62, note: 'Cầu thủ chạy cánh đầu tiên đoạt Chiếc Giày Vàng châu Âu, mở ra cú đúp Ngoại hạng Anh – UCL.' },
    { season: '2006–07', year: 2007, name: 'Francesco Totti', id: 'totti', code: 'ITA', nation: 'Ý', club: 'AS Roma', goals: 26, pts: 52, note: 'Hoàng tử thành Rome giành Chiếc Giày Vàng sau khi chuyển sang vai trò số 9 ảo.' },
    { season: '2005–06', year: 2006, name: 'Luca Toni', id: '', img: 'luca-toni', code: 'ITA', nation: 'Ý', club: 'Fiorentina', goals: 31, pts: 62, note: 'Người Ý đầu tiên giành Chiếc Giày Vàng châu Âu ngay trước thềm vô địch World Cup 2006.' },
    { season: '2004–05', year: 2005, name: 'Thierry Henry & Diego Forlán', id: 'henry', code: 'FRA', nation: 'Pháp / Uruguay', club: 'Arsenal / Villarreal', goals: 25, pts: 50, note: 'Henry bảo vệ thành công danh hiệu, đồng đoạt giải cùng Forlán.' },
    { season: '2003–04', year: 2004, name: 'Thierry Henry', id: 'henry', code: 'FRA', nation: 'Pháp', club: 'Arsenal', goals: 30, pts: 60, note: 'Linh hồn của mùa giải bất bại "The Invincibles" huyền thoại tại Premier League.' },
    { season: '2002–03', year: 2003, name: 'Roy Makaay', id: '', img: 'roy-makaay', code: 'NED', nation: 'Hà Lan', club: 'Deportivo La Coruña', goals: 29, pts: 58, note: 'Vua phá lưới La Liga đưa Deportivo vào nhóm quyền lực châu Âu.' },
    { season: '2000–01', year: 2001, name: 'Henrik Larsson', id: '', img: 'henrik-larsson', code: 'SWE', nation: 'Thụy Điển', club: 'Celtic', goals: 35, pts: 52.5, note: '35 bàn giúp Celtic giành cú ăn ba quốc nội Scotland.' },
    { season: '1999–00', year: 2000, name: 'Kevin Phillips', id: '', img: 'kevin-phillips', code: 'ENG', nation: 'Anh', club: 'Sunderland', goals: 30, pts: 60, note: 'Cầu thủ người Anh đầu tiên giành Chiếc Giày Vàng châu Âu kể từ thời hệ số điểm.' },
    { season: '1996–97', year: 1997, name: 'Ronaldo Nazário', id: 'ronaldo-r9', code: 'BRA', nation: 'Brazil', club: 'FC Barcelona', goals: 34, pts: 68, note: 'Mùa giải ngoài hành tinh của "Người ngoài hành tinh" ở tuổi 20 với 34 bàn/37 trận La Liga.' },
    { season: '1989–90', year: 1990, name: 'Hugo Sánchez & Hristo Stoichkov', id: 'hugo-sanchez', code: 'MEX', nation: 'Mexico / Bulgaria', club: 'Real Madrid / CSKA Sofia', goals: 38, pts: 38, note: 'Hugo Sánchez ghi cả 38 bàn đều bằng chạm một huyền thoại.' },
    { season: '1985–86', year: 1986, name: 'Marco van Basten', id: 'van-basten', code: 'NED', nation: 'Hà Lan', club: 'Ajax', goals: 37, pts: 37, note: '37 bàn/26 trận ở tuổi 21 trước khi chuyển sang AC Milan chinh phục châu Âu.' },
    { season: '1983–84', year: 1984, name: 'Ian Rush', id: '', img: 'ian-rush', code: 'WAL', nation: 'Xứ Wales', club: 'Liverpool', goals: 32, pts: 32, note: 'Lập công đưa Liverpool đoạt cú ăn ba lịch sử gồm Cúp C1 châu Âu 1984.' },
    { season: '1971–72', year: 1972, name: 'Gerd Müller', id: 'gerd-muller', code: 'GER', nation: 'Tây Đức', club: 'Bayern Munich', goals: 40, pts: 40, note: 'Kỷ lục 40 bàn Bundesliga tồn tại gần nửa thế kỷ của "Kẻ dội bom".' },
    { season: '1969–70', year: 1970, name: 'Gerd Müller', id: 'gerd-muller', code: 'GER', nation: 'Tây Đức', club: 'Bayern Munich', goals: 38, pts: 38, note: 'Chiếc Giày Vàng đầu tiên của Gerd Müller cùng năm đoạt Quả Bóng Vàng 1970.' },
    { season: '1967–68', year: 1968, name: 'Eusébio', id: 'eusebio', code: 'POR', nation: 'Bồ Đào Nha', club: 'Benfica', goals: 42, pts: 42, note: 'Chủ nhân đầu tiên trong lịch sử giải thưởng Chiếc Giày Vàng châu Âu (cũng vô địch năm 1973).' }
  ];

  // ==========================================================================
  // 2. DỮ LIỆU GĂNG TAY VÀNG (YASHIN TROPHY 2019–2026 & WC GOLDEN GLOVE 1994–2026)
  // ==========================================================================
  const YASHIN_DATA = [
    { year: 2026, name: 'Unai Simón', id: '', img: 'unai-simon', code: 'ESP', nation: 'Tây Ban Nha', club: 'Athletic Bilbao', runner: 'Gianluigi Donnarumma', note: 'Người hùng khung gỗ đưa Tây Ban Nha lên ngôi vô địch World Cup 2026 tại MetLife.' },
    { year: 2025, name: 'Gianluigi Donnarumma', id: '', img: 'gianluigi-donnarumma', code: 'ITA', nation: 'Ý', club: 'Paris Saint-Germain', runner: 'Alisson Becker', note: 'Thủ thành thứ 2 trong lịch sử 2 lần đoạt Yashin Trophy sau màn trình diễn siêu hạng giúp PSG vô địch Champions League.' },
    { year: 2024, name: 'Emiliano Martínez', id: '', img: 'emiliano-martinez', code: 'ARG', nation: 'Argentina', club: 'Aston Villa', runner: 'Unai Simón', note: 'Thủ môn đầu tiên bảo vệ thành công Yashin Trophy 2 năm liên tiếp sau chức vô địch Copa América 2024.' },
    { year: 2023, name: 'Emiliano Martínez', id: '', img: 'emiliano-martinez', code: 'ARG', nation: 'Argentina', club: 'Aston Villa', runner: 'Ederson', note: 'Cú cản phá phút 120+3 trước Kolo Muani và màn bắt luân lưu huyền thoại chung kết World Cup 2022.' },
    { year: 2022, name: 'Thibaut Courtois', id: '', img: 'thibaut-courtois', code: 'BEL', nation: 'Bỉ', club: 'Real Madrid', runner: 'Alisson Becker', note: '9 pha cứu thua không tưởng trong trận chung kết Champions League 2022 trước Liverpool.' },
    { year: 2021, name: 'Gianluigi Donnarumma', id: '', img: 'gianluigi-donnarumma', code: 'ITA', nation: 'Ý', club: 'AC Milan / PSG', runner: 'Édouard Mendy', note: 'Cầu thủ xuất sắc nhất EURO 2020 khi cản phá liên tiếp loạt luân lưu trước Tây Ban Nha và Anh tại Wembley.' },
    { year: 2019, name: 'Alisson Becker', id: '', img: 'alisson-becker', code: 'BRA', nation: 'Brazil', club: 'Liverpool', runner: 'Marc-André ter Stegen', note: 'Chủ nhân đầu tiên của Yashin Trophy sau cú ăn ba Găng Tay Vàng: Premier League, Champions League & Copa América.' }
  ];

  const WC_GLOVE_DATA = [
    { year: 2026, host: 'Mỹ • Canada • Mexico', name: 'Unai Simón', id: '', img: 'unai-simon', code: 'ESP', nation: 'Tây Ban Nha', club: 'Athletic Bilbao', note: '5 trận giữ sạch lưới trên hành trình cùng La Roja chinh phục ngôi sao thứ 2.' },
    { year: 2022, host: 'Qatar', name: 'Emiliano Martínez', id: '', img: 'emiliano-martinez', code: 'ARG', nation: 'Argentina', club: 'Aston Villa', note: 'Bức tường thép trên chấm luân lưu trước Hà Lan và Pháp, đưa Argentina vô địch thế giới.' },
    { year: 2018, host: 'Nga', name: 'Thibaut Courtois', id: '', img: 'thibaut-courtois', code: 'BEL', nation: 'Bỉ', club: 'Chelsea / Real Madrid', note: '27 pha cứu thua (nhiều nhất giải), giúp Bỉ giành hạng Ba lịch sử.' },
    { year: 2014, host: 'Brazil', name: 'Manuel Neuer', id: 'neuer', code: 'GER', nation: 'Đức', club: 'Bayern Munich', note: 'Định nghĩa lại vai trò "thủ môn quét" (sweeper-keeper) trên hành trình vô địch World Cup 2014.' },
    { year: 2010, host: 'Nam Phi', name: 'Iker Casillas', id: 'casillas', code: 'ESP', nation: 'Tây Ban Nha', club: 'Real Madrid', note: 'Chỉ thủng lưới 2 bàn cả giải, cản phá cú đối mặt lịch sử của Arjen Robben trong trận chung kết.' },
    { year: 2006, host: 'Đức', name: 'Gianluigi Buffon', id: 'buffon', code: 'ITA', nation: 'Ý', club: 'Juventus', note: 'Giữ sạch lưới 5 trận, không lọt lưới bàn nào từ bóng sống suốt 7 trận World Cup 2006.' },
    { year: 2002, host: 'Hàn Quốc • Nhật Bản', name: 'Oliver Kahn', id: 'oliver-kahn', code: 'GER', nation: 'Đức', club: 'Bayern Munich', note: 'Thủ môn duy nhất lịch sử đoạt cả Quả Bóng Vàng World Cup lẫn Giải Lev Yashin trong cùng một kỳ.' },
    { year: 1998, host: 'Pháp', name: 'Fabien Barthez', id: '', img: 'fabien-barthez', code: 'FRA', nation: 'Pháp', club: 'AS Monaco', note: 'Chỉ lọt lưới 2 bàn suốt 7 trận giúp Les Bleus lần đầu vô địch thế giới trên sân nhà.' },
    { year: 1994, host: 'Hoa Kỳ', name: 'Michel Preud\'homme', id: '', img: 'michel-preudhomme', code: 'BEL', nation: 'Bỉ', club: 'Mechelen / Benfica', note: 'Chủ nhân đầu tiên của Giải Lev Yashin (tiền thân Găng Tay Vàng World Cup).' }
  ];

  // ==========================================================================
  // 3. DỮ LIỆU CẬU BÉ VÀNG (GOLDEN BOY AWARD 2003–2026)
  // ==========================================================================
  const GOLDEN_BOY_DATA = [
    { year: 2026, name: 'Estêvão Willian', id: '', img: 'estevao-willian', code: 'BRA', nation: 'Brazil', club: 'Chelsea', age: 19, note: 'Thần đồng "Messinho" bùng nổ tại Premier League và World Cup 2026 trong màu áo Brazil.' },
    { year: 2025, name: 'Désiré Doué', id: '', img: 'desire-doue', code: 'FRA', nation: 'Pháp', club: 'Paris Saint-Germain', age: 20, note: 'Ngôi sao trẻ tỏa sáng rực rỡ giúp PSG đăng quang UEFA Champions League 2025.' },
    { year: 2024, name: 'Lamine Yamal', id: '', img: 'lamine-yamal', code: 'ESP', nation: 'Tây Ban Nha', club: 'FC Barcelona', age: 17, note: 'Cầu thủ trẻ nhất lịch sử đoạt Golden Boy (17 tuổi) sau kỳ EURO 2024 chói sáng.' },
    { year: 2023, name: 'Jude Bellingham', id: '', img: 'jude-bellingham', code: 'ENG', nation: 'Anh', club: 'Real Madrid', age: 20, note: 'Bùng nổ không tưởng ngay mùa đầu tiên khoác áo số 5 huyền thoại tại Bernabéu.' },
    { year: 2022, name: 'Gavi', id: '', img: 'gavi', code: 'ESP', nation: 'Tây Ban Nha', club: 'FC Barcelona', age: 18, note: 'Tiền vệ chiến binh tuổi teen tiếp nối Pedri giúp Barcelona 2 năm liên tiếp sở hữu Golden Boy.' },
    { year: 2021, name: 'Pedri', id: '', img: 'pedri', code: 'ESP', nation: 'Tây Ban Nha', club: 'FC Barcelona', age: 18, note: 'Cầu thủ trẻ xuất sắc nhất EURO 2020 với hơn 70 trận đỉnh cao trong một mùa.' },
    { year: 2020, name: 'Erling Haaland', id: 'haaland', code: 'NOR', nation: 'Na Uy', club: 'Borussia Dortmund', age: 20, note: 'Cỗ máy săn bàn tuổi 20 khuấy đảo Champions League và Bundesliga.' },
    { year: 2019, name: 'João Félix', id: '', img: 'joao-felix', code: 'POR', nation: 'Bồ Đào Nha', club: 'Benfica / Atlético Madrid', age: 20, note: 'Bản hợp đồng kỷ lục của Atlético Madrid sau mùa giải đột phá tại Benfica.' },
    { year: 2018, name: 'Matthijs de Ligt', id: '', img: 'matthijs-de-ligt', code: 'NED', nation: 'Hà Lan', club: 'Ajax', age: 19, note: 'Hậu vệ đầu tiên và duy nhất trong lịch sử đoạt giải Cậu Bé Vàng.' },
    { year: 2017, name: 'Kylian Mbappé', id: 'mbappe', code: 'FRA', nation: 'Pháp', club: 'Monaco / PSG', age: 18, note: 'Ghi 6 bàn knock-out Champions League ở tuổi 18, 1 năm trước khi vô địch World Cup 2018.' },
    { year: 2016, name: 'Renato Sanches', id: '', img: 'renato-sanches', code: 'POR', nation: 'Bồ Đào Nha', club: 'Benfica / Bayern Munich', age: 19, note: 'Cầu thủ trẻ xuất sắc nhất trên hành trình vô địch EURO 2016 của Bồ Đào Nha.' },
    { year: 2015, name: 'Anthony Martial', id: '', img: 'anthony-martial', code: 'FRA', nation: 'Pháp', club: 'Monaco / Manchester United', age: 19, note: 'Màn ra mắt bùng nổ với siêu phẩm solo vào lưới Liverpool tại Old Trafford.' },
    { year: 2014, name: 'Raheem Sterling', id: '', img: 'raheem-sterling', code: 'ENG', nation: 'Anh', club: 'Liverpool', age: 19, note: 'Ngòi nổ tốc độ hàng đầu trong mùa giải đua vô địch Premier League 2013–14.' },
    { year: 2013, name: 'Paul Pogba', id: '', img: 'paul-pogba', code: 'FRA', nation: 'Pháp', club: 'Juventus', age: 20, note: 'Thủ lĩnh tuyến giữa trẻ tuổi vô địch Serie A và U20 World Cup 2013.' },
    { year: 2012, name: 'Isco', id: '', img: 'isco', code: 'ESP', nation: 'Tây Ban Nha', club: 'Málaga', age: 20, note: 'Nhạc trưởng tài hoa đưa Málaga vào tứ kết Champions League.' },
    { year: 2011, name: 'Mario Götze', id: '', img: 'mario-gotze', code: 'GER', nation: 'Đức', club: 'Borussia Dortmund', age: 19, note: 'Tài năng trẻ số 1 nước Đức, sau này ghi bàn thắng vàng chung kết World Cup 2014.' },
    { year: 2010, name: 'Mario Balotelli', id: '', img: 'mario-balotelli', code: 'ITA', nation: 'Ý', club: 'Inter Milan / Man City', age: 20, note: 'Giành cú ăn ba lịch sử cùng Inter Milan trước khi sang Premier League.' },
    { year: 2009, name: 'Alexandre Pato', id: '', img: 'alexandre-pato', code: 'BRA', nation: 'Brazil', club: 'AC Milan', age: 20, note: '"Chú vịt" tốc độ khuynh đảo Serie A trong màu áo Rossoneri.' },
    { year: 2008, name: 'Anderson', id: '', img: 'anderson', code: 'BRA', nation: 'Brazil', club: 'Manchester United', age: 20, note: 'Vô địch Premier League và Champions League 2008 ngay mùa đầu tại Old Trafford.' },
    { year: 2007, name: 'Sergio Agüero', id: 'aguero', code: 'ARG', nation: 'Argentina', club: 'Atlético Madrid', age: 19, note: 'Quả Bóng Vàng & Chiếc Giày Vàng U20 World Cup 2007 trước khi trở thành huyền thoại Man City.' },
    { year: 2006, name: 'Cesc Fàbregas', id: '', img: 'cesc-fabregas', code: 'ESP', nation: 'Tây Ban Nha', club: 'Arsenal', age: 19, note: 'Tiền vệ tuổi teen dẫn dắt Arsenal tiến tới chung kết Champions League 2006.' },
    { year: 2005, name: 'Lionel Messi', id: 'messi', code: 'ARG', nation: 'Argentina', club: 'FC Barcelona', age: 18, note: 'Bệ phóng huyền thoại của chủ nhân 8 Quả Bóng Vàng tương lai sau danh hiệu U20 World Cup 2005.' },
    { year: 2004, name: 'Wayne Rooney', id: 'rooney', code: 'ENG', nation: 'Anh', club: 'Everton / Manchester United', age: 19, note: 'Bùng nổ tại EURO 2004 và lập hat-trick ngay trận ra mắt Champions League cùng Man United.' },
    { year: 2003, name: 'Rafael van der Vaart', id: '', img: 'rafael-van-der-vaart', code: 'NED', nation: 'Hà Lan', club: 'Ajax', age: 20, note: 'Chủ nhân đầu tiên trong lịch sử giải thưởng Golden Boy do tờ Tuttosport sáng lập.' }
  ];

  // ==========================================================================
  // MODAL HỒ SƠ CHI TIẾT 2 CỘT ĐỒNG NHẤT 100% VỚI TRANG QUẢ BÓNG VÀNG & HUYỀN THOẠI
  // (MỞ NGAY TẠI CHỖ, ĐÓNG MODAL GIỮ NGUYÊN TRANG GIẢI THƯỞNG!)
  // ==========================================================================
  const POS_LABEL = { GK: '🧤 Thủ môn', DF: '🛡 Hậu vệ', MF: '⚙ Tiền vệ', FW: '⚡ Tiền đạo' };
  const ERA_LABEL = { '1950-1979': '1950 – 1979', '1980-1999': '1980 – 1999', '2000-2014': '2000 – 2014', '2015-2026': '2015 – 2026' };

  const sharedWinners = {
    2014: ['suarez', 'URU'],
    2005: ['forlan', 'URU'],
    1990: ['stoichkov', 'BUL']
  };

  function renderNationalTeams(row) {
    const names = row.name.split(' & ');
    const nations = row.nation.split(' / ');
    const cards = names.map((name, index) => {
      const [id, code] = index ? sharedWinners[row.year] : [row.id || row.img, row.code];
      const nt = window.AWARD_NATIONAL_TEAMS[id];
      if (!nt) return '';
      const keeper = nt.cleanSheets != null;
      const note = ['oliver-kahn', 'michel-preudhomme'].includes(id)
        ? 'Số trận đội tuyển không thủng lưới khi thủ môn ra sân, tính từ kết quả từng trận của RSSSF.'
        : 'Thống kê đội tuyển quốc gia';
      return `
        <div class="lg-nt-card">
          ${names.length > 1 ? '<strong class="ea-shared-name">' + esc(name) + '</strong>' : ''}
          <div class="lg-nt-top">
            <div class="lg-nt-name">
              <img loading="lazy" class="lg-flag-md" src="assets/fifa/flags/${esc(code)}.webp" alt="">
              <strong>ĐTQG ${esc(nations[index])}</strong>
              <span class="muted">(${esc(nt.period)})</span>
            </div>
            <div class="lg-nt-kpis" title="${note}">
              <span><strong>${nt.caps}</strong> ${keeper ? 'trận đã bắt' : 'trận'}</span>
              <span><strong>${keeper ? nt.cleanSheets : nt.goals}</strong> ${keeper ? 'trận giữ sạch lưới' : 'bàn'}</span>
            </div>
          </div>
          <ul class="lg-honors-list nt">${window.playerHonorLines(nt.honors, 'national').map(h => `<li>${esc(h)}</li>`).join('')}</ul>
        </div>`;
    }).join('');
    return cards ? `<div class="lg-md-sec ea-national">
      <h3>🏳 Sự nghiệp &amp; Thành tích Đội tuyển Quốc gia</h3>
      ${cards}
    </div>` : '';
  }

  let stepWinner;
  function openWinnerProfile(list, index, describe) {
    const row = list[index];
    const extra = describe(row);
    stepWinner = delta => openWinnerProfile(list, (index + delta + list.length) % list.length, describe);
    const p = findProfile(row.id, row.name, row.img);
    const photo = resolvePhoto(row);
    let modal = document.getElementById('extraAwardModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-backdrop hidden';
      modal.id = 'extraAwardModal';
      modal.innerHTML = `<div class="modal-panel lg-modal"><div id="eaModalBody"></div></div>`;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
          document.body.style.overflow = '';
        }
      });
      document.addEventListener('keydown', (e) => {
        if (modal.classList.contains('hidden')) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          stepWinner(e.key === 'ArrowLeft' ? -1 : 1);
        }
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
          modal.classList.add('hidden');
          document.body.style.overflow = '';
        }
      });
    }

    window.updatePlayerNav(modal, list.map(r => (r.season || r.year) + ' · ' + r.name), index, stepWinner);
    const body = modal.querySelector('#eaModalBody');

    const posCode = (p && p.pos) || 'FW';
    const shirtNum = (p && p.shirtNumber) || '—';
    const eraText = p ? (ERA_LABEL[p.era] || p.era || extra.period) : extra.period;

    body.innerHTML = `
      <div class="aw-modal-highlight" style="margin-bottom:16px;">
        <div class="aw-mh-top">
          <span class="aw-mh-badge">${esc(extra.awardLabel)} · ${esc(extra.period)}</span>
          ${extra.metric ? `<span class="aw-mh-club">${extra.metric}</span>` : ''}
        </div>
        <p class="aw-hs-note" style="margin:6px 0 0;">${esc(extra.note)}</p>
      </div>
      <div class="lg-md-layout">
        <div class="lg-md-left">
          <div class="lg-md-photo-card">
            ${photo
              ? `<img loading="lazy" class="lg-md-photo" src="${esc(photo)}" alt="${esc(row.name)}" onerror="this.style.opacity='0.15'" />`
              : `<div class="ea-d-avatar placeholder" style="width:100%;height:260px;">${flagImg(extra.code)}</div>`}
            <div class="lg-md-num-badge" title="Số áo biểu tượng"><span>#</span><strong>${esc(shirtNum)}</strong></div>
            <span class="lg-md-pos-pill pos-${esc(posCode)}">${esc(POS_LABEL[posCode] || (p && p.posVi) || '')}</span>
            ${p && p.ballonDor > 0 ? `<span class="lg-md-bdor-pill">🏆 ${p.ballonDor} Quả bóng Vàng</span>` : ''}
          </div>

          <div class="lg-md-shirt-box">
            <div class="lg-md-shirt-head">
              <span class="lg-jersey-emblem"><span>#${esc(shirtNum)}</span></span>
              <div>
                <strong>Số áo gắn liền: #${esc(shirtNum)}</strong>
                ${p && p.altNumbers && p.altNumbers.length ? `<small>Số áo khác từng mặc: ${p.altNumbers.map((n) => `#${esc(n)}`).join(', ')}</small>` : '<small>Số áo biểu tượng trong sự nghiệp</small>'}
              </div>
            </div>
            <p>${esc((p && p.shirtNote) || `Chủ nhân ${extra.awardLabel} (${extra.period}) trong màu áo ${extra.club}.`)}</p>
          </div>

          <div class="lg-md-info-card">
            <h4>📋 Thông tin cá nhân</h4>
            <dl class="lg-dl">
              <div><dt>Tên đầy đủ</dt><dd>${esc((p && p.fullName) || row.name)}</dd></div>
              <div><dt>Quốc tịch</dt><dd>${flagImg(extra.code)} <strong>${esc((p && p.countryVi) || extra.nation)}</strong></dd></div>
              <div><dt>Ngày sinh</dt><dd>${esc((p && p.born) || '—')}</dd></div>
              ${p && p.died ? `<div><dt>Qua đời</dt><dd>${esc(p.died)}</dd></div>` : ''}
              <div><dt>Vị trí</dt><dd>${esc((p && p.posVi) || POS_LABEL[posCode] || '—')}</dd></div>
              <div><dt>Chiều cao</dt><dd>${esc((p && p.height) || '—')}</dd></div>
              <div><dt>Chân thuận</dt><dd>${esc((p && p.foot) || '—')}</dd></div>
            </dl>
          </div>
        </div>

        <div class="lg-md-right">
          <div class="lg-md-header">
            <div class="lg-md-eyebrow">${flagImg(extra.code)} <span>${esc(((p && p.countryVi) || extra.nation || '').toUpperCase())}</span> · <span>${esc(eraText)}</span></div>
            <h2>${esc(row.name)}</h2>
            ${p && p.nickname ? `<div class="lg-md-nick">✨ ${esc(p.nickname)}</div>` : ''}
          </div>

          ${p && p.quote ? `<blockquote class="lg-md-quote">${esc(p.quote)}</blockquote>` : ''}

          <div class="lg-md-sec">
            <h3>📖 Tiểu sử &amp; Di sản sân cỏ</h3>
            <p class="lg-md-bio">${esc((p && p.bio) || extra.note)}</p>
          </div>

          ${p && p.individualHonors && p.individualHonors.length ? `
            <div class="lg-md-sec">
              <h3>🏅 Thành tích cá nhân nổi bật</h3>
              <ul class="lg-honors-list">${window.playerHonorLines(p.individualHonors).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
            </div>` : ''}

          ${p && p.clubs && p.clubs.length ? `
            <div class="lg-md-sec">
              <h3>🏟 Sự nghiệp &amp; Thành tích Câu lạc bộ</h3>
              <div class="lg-clubs-list">
                ${p.clubs.map((cl) => `
                  <div class="lg-club-item">
                    <div class="lg-club-top">
                      <span class="lg-club-names">${clubHtml(cl.name)}</span>
                      <span class="lg-club-period">${esc(cl.period)}</span>
                    </div>
                    ${cl.stats ? `<div class="lg-club-stats">📊 ${esc(cl.stats)}</div>` : ''}
                    ${window.playerHonorLines(cl.honors, 'club').map(h => `<div class="lg-club-honors">🏆 ${esc(h)}</div>`).join('')}
                  </div>`).join('')}
              </div>
            </div>` : ''}

          ${renderNationalTeams(row)}
        </div>
      </div>`;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  // ==========================================================================
  // RENDERER 1: CHIẾC GIÀY VÀNG CHÂU ÂU
  // ==========================================================================
  if (shoeRoot) {
    let q = '';
    let dec = 'ALL';
    function renderShoe() {
      const nq = norm(q);
      const list = GOLDEN_SHOE_DATA.filter((r) => {
        if (dec === '2020s' && r.year < 2020) return false;
        if (dec === '2010s' && (r.year < 2010 || r.year > 2019)) return false;
        if (dec === '2000s' && (r.year < 2000 || r.year > 2009)) return false;
        if (dec === 'classic' && r.year >= 2000) return false;
        if (nq && !norm(`${r.name} ${r.club} ${r.nation} ${r.season} ${r.note}`).includes(nq)) return false;
        return true;
      });
      shoeRoot.innerHTML = `
        <div class="ea-leaders">
          <div class="ea-leader-chip">🥇 <strong>Lionel Messi</strong> <span>6× (Kỷ lục)</span></div>
          <div class="ea-leader-chip">🥈 <strong>Cristiano Ronaldo</strong> <span>4×</span></div>
          <div class="ea-leader-chip">🥉 <strong>Eusébio · Gerd Müller · Thierry Henry · Diego Forlán · Luis Suárez · Lewandowski · Harry Kane</strong> <span>2×</span></div>
        </div>
        <div class="ea-toolbar">
          <div class="mode-seg" id="shoeDecSeg">
            <button class="seg-btn ${dec === 'ALL' ? 'active' : ''}" data-dec="ALL">Tất cả (${GOLDEN_SHOE_DATA.length})</button>
            <button class="seg-btn ${dec === '2020s' ? 'active' : ''}" data-dec="2020s">2020–2026</button>
            <button class="seg-btn ${dec === '2010s' ? 'active' : ''}" data-dec="2010s">2010–2019</button>
            <button class="seg-btn ${dec === '2000s' ? 'active' : ''}" data-dec="2000s">2000–2009</button>
            <button class="seg-btn ${dec === 'classic' ? 'active' : ''}" data-dec="classic">1968–1999</button>
          </div>
          <div class="search-box" style="max-width:300px;">
            <span class="search-icon">🔍</span>
            <input type="text" id="shoeSearch" value="${esc(q)}" placeholder="Tìm Messi, Kane, Haaland, Bayern..." autocomplete="off" />
          </div>
        </div>
        ${winnerGrid(list, 'shoe', GOLDEN_SHOE_DATA)}`;

      shoeRoot.querySelector('#shoeDecSeg')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-dec]');
        if (!b) return;
        dec = b.dataset.dec;
        renderShoe();
      });
      const inp = shoeRoot.querySelector('#shoeSearch');
      if (inp) inp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        q = e.target.value;
        renderShoe();
        const n = shoeRoot.querySelector('#shoeSearch');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
      shoeRoot.querySelectorAll('[data-ea-shoe]').forEach((el) => el.addEventListener('click', () => {
        openWinnerProfile(list, Number(el.dataset.eaShoe), r => ({ awardLabel: '👟 Chiếc Giày Vàng Châu Âu', period: r.season, code: r.code, nation: r.nation, club: r.club, metric: `⚽ ${r.goals} bàn thắng · ${r.pts} điểm hệ số UEFA`, note: r.note }));
      }));
    }
    renderShoe();
  }

  // ==========================================================================
  // RENDERER 2: GĂNG TAY VÀNG (YASHIN TROPHY & WORLD CUP GOLDEN GLOVE)
  // ==========================================================================
  if (yashinRoot) {
    let tab = 'yashin';
    function renderYashin() {
      const list = tab === 'yashin' ? YASHIN_DATA : WC_GLOVE_DATA;
      yashinRoot.innerHTML = `
        <div class="ea-toolbar">
          <div class="mode-seg" id="yashinTabSeg">
            <button class="seg-btn ${tab === 'yashin' ? 'active' : ''}" data-ytab="yashin">🧤 Yashin Trophy — France Football (2019–2026)</button>
            <button class="seg-btn ${tab === 'wc' ? 'active' : ''}" data-ytab="wc">🌍 Găng Tay Vàng World Cup (1994–2026)</button>
          </div>
        </div>
        <div class="ea-leaders">
          <div class="ea-leader-chip">🧤 <strong>Kỷ lục Yashin Trophy:</strong> <span>Emiliano Martínez (2×) · Gianluigi Donnarumma (2×)</span></div>
          <div class="ea-leader-chip">🌍 <strong>Thủ môn huyền thoại WC:</strong> <span>Oliver Kahn · Buffon · Casillas · Neuer · E. Martínez · Unai Simón</span></div>
        </div>
        ${winnerGrid(list, 'yashin', tab === 'yashin' ? YASHIN_DATA : WC_GLOVE_DATA)}`;

      yashinRoot.querySelector('#yashinTabSeg')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ytab]');
        if (!b) return;
        tab = b.dataset.ytab;
        renderYashin();
      });
      yashinRoot.querySelectorAll('[data-ea-yashin]').forEach((el) => el.addEventListener('click', () => {
        openWinnerProfile(list, Number(el.dataset.eaYashin), r => ({ awardLabel: tab === 'yashin' ? '🧤 Yashin Trophy' : '🧤 Găng Tay Vàng World Cup', period: String(r.year), code: r.code, nation: r.nation, club: r.club, metric: r.runner ? `🥈 Về nhì: ${r.runner}` : `📍 World Cup ${r.year} (${r.host})`, note: r.note }));
      }));
    }
    renderYashin();
  }

  // ==========================================================================
  // RENDERER 3: CẬU BÉ VÀNG (GOLDEN BOY 2003–2026)
  // ==========================================================================
  if (boyRoot) {
    let q = '';
    function renderBoy() {
      const nq = norm(q);
      const list = GOLDEN_BOY_DATA.filter((r) => !nq || norm(`${r.name} ${r.club} ${r.nation} ${r.year} ${r.note}`).includes(nq));
      boyRoot.innerHTML = `
        <div class="ea-leaders">
          <div class="ea-leader-chip">🏆 <strong>CLB nhiều Golden Boy nhất:</strong> <span>FC Barcelona (4×: Messi, Pedri, Gavi, Yamal) · Man United (3×)</span></div>
          <div class="ea-leader-chip">🌟 <strong>Trẻ nhất lịch sử:</strong> <span>Lamine Yamal (17 tuổi — 2024)</span></div>
        </div>
        <div class="ea-toolbar">
          <span class="muted">Tổng hợp đầy đủ <strong>24 chủ nhân giải thưởng Golden Boy</strong> do tờ Tuttosport trao tặng cho cầu thủ U21 xuất sắc nhất châu Âu (2003–2026).</span>
          <div class="search-box" style="max-width:300px;">
            <span class="search-icon">🔍</span>
            <input type="text" id="boySearch" value="${esc(q)}" placeholder="Tìm Yamal, Messi, Mbappé, Bellingham..." autocomplete="off" />
          </div>
        </div>
        ${winnerGrid(list, 'boy', GOLDEN_BOY_DATA)}`;

      const inp = boyRoot.querySelector('#boySearch');
      if (inp) inp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        q = e.target.value;
        renderBoy();
        const n = boyRoot.querySelector('#boySearch');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
      boyRoot.querySelectorAll('[data-ea-boy]').forEach((el) => el.addEventListener('click', () => {
        openWinnerProfile(list, Number(el.dataset.eaBoy), r => ({ awardLabel: '🌟 Cậu Bé Vàng (Golden Boy)', period: String(r.year), code: r.code, nation: r.nation, club: r.club, metric: `🎂 Đoạt giải ở tuổi ${r.age}`, note: r.note }));
      }));
    }
    renderBoy();
  }

  window.EXTRA_AWARDS_DATA = { GOLDEN_SHOE_DATA, YASHIN_DATA, WC_GLOVE_DATA, GOLDEN_BOY_DATA };
})();
