// ============================================================================
// DỮ LIỆU VUA PHÁ LƯỚI, VUA KIẾN TẠO & KỶ LỤC LỊCH SỬ BÓNG ĐÁ (CẬP NHẬT 12/2026)
// - 15 giải đấu (7 giải ĐTQG + 8 giải CLB hàng đầu thế giới & V-League 2026/27)
// - 13 Bảng xếp hạng Top Ghi Bàn & Top Kiến Tạo mọi thời đại
// - 100% cầu thủ liên kết ảnh chân dung & hồ sơ chi tiết 2 cột
// ============================================================================
(function () {
  'use strict';

  // Helper tạo entry gọn: [id, name, code, nation, clubOrTeam, val, extra]
  const p = (id, name, code, nation, team, val, extra) => ({ id, name, code, nation, team, val, extra: extra || '' });

  // ==========================================================================
  // PHẦN 1: VUA PHÁ LƯỚI & VUA KIẾN TẠO THEO TỪNG KỲ GIẢI / TỪNG MÙA (15 GIẢI)
  // ==========================================================================
  const SEASON_COMPETITIONS = [
    // ---------- 1. FIFA WORLD CUP (1930–2026) ----------
    {
      id: 'worldcup',
      group: 'nt',
      name: 'FIFA World Cup',
      short: 'World Cup',
      icon: '🏆',
      badge: '23 kỳ (1930–2026)',
      desc: 'Danh sách Chiếc Giày Vàng (Vua phá lưới) và Vua kiến tạo qua trọn vẹn 23 kỳ FIFA World Cup — cập nhật mới nhất World Cup 2026 tại Mỹ • Canada • Mexico.',
      seasons: [
        { s: '2026', host: 'Mỹ • Canada • Mexico', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Pháp', 10, 'Chiếc Giày Vàng WC26 (10 bàn) · Phá kỷ lục mọi thời đại 22 bàn WC'), assister: p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'Pháp', 7, 'KỶ LỤC 7 kiến tạo tại World Cup 2026 (vượt kỷ lục 6 kiến tạo của Pelé 1970)') },
        { s: '2022', host: 'Qatar', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Pháp', 8, 'Lập hat-trick lịch sử ở trận chung kết Lusail'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'Argentina', 3, 'Đồng dẫn đầu kiến tạo (3) · Quả Bóng Vàng WC22') },
        { s: '2018', host: 'Nga', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Anh', 6, 'Đưa Tam Sư vào bán kết World Cup sau 28 năm'), assister: p('eden-hazard', 'Eden Hazard', 'BEL', 'Bỉ', 'Bỉ', 2, 'Đồng dẫn đầu kiến tạo (cùng Griezmann, Messi, Coutinho)') },
        { s: '2014', host: 'Brazil', scorer: p('james-rodriguez', 'James Rodríguez', 'COL', 'Colombia', 'Colombia', 6, 'Giành cả Chiếc Giày Vàng lẫn Giải Puskás 2014'), assister: p('kroos', 'Toni Kroos', 'GER', 'Đức', 'Đức', 4, 'Nhạc trưởng đưa Đức vô địch tại Maracanã') },
        { s: '2010', host: 'Nam Phi', scorer: p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Đức', 5, 'Chiếc Giày Vàng (5 bàn, 3 kiến tạo) ở tuổi 20'), assister: p('mesut-ozil', 'Mesut Özil', 'GER', 'Đức', 'Đức', 3, 'Đồng Vua kiến tạo (cùng Müller, Kaká, Kuyt)') },
        { s: '2006', host: 'Đức', scorer: p('klose', 'Miroslav Klose', 'GER', 'Đức', 'Đức', 5, '5 bàn thắng trên sân nhà nước Đức'), assister: p('totti', 'Francesco Totti', 'ITA', 'Ý', 'Ý', 4, 'Kiến thiết hành trình vô địch lần 4 của Azzurri') },
        { s: '2002', host: 'Hàn Quốc • Nhật Bản', scorer: p('ronaldo-r9', 'Ronaldo Nazário', 'BRA', 'Brazil', 'Brazil', 8, 'Cú đúp chung kết · Phá lời nguyền 6 bàn tồn tại 28 năm'), assister: p('ballack', 'Michael Ballack', 'GER', 'Đức', 'Đức', 4, '4 kiến tạo & 3 bàn đưa Đức vào chung kết World Cup 2002') },
        { s: '1998', host: 'Pháp', scorer: p('davor-suker', 'Davor Šuker', 'CRO', 'Croatia', 'Croatia', 6, 'Đưa Croatia giành hạng Ba ngay lần đầu dự giải'), assister: p('beckham', 'David Beckham', 'ENG', 'Anh', 'Anh', 3, 'Đồng dẫn đầu cùng Dennis Bergkamp & Ronaldo R9') },
        { s: '1994', host: 'Hoa Kỳ', scorer: p('stoichkov', 'Hristo Stoichkov', 'BUL', 'Bulgaria', 'Bulgaria', 6, 'Đồng Chiếc Giày Vàng cùng Oleg Salenko (6 bàn)'), assister: p('romario', 'Romário', 'BRA', 'Brazil', 'Brazil', 3, 'Cặp song sát Romário – Bebeto đưa Brazil vô địch') },
        { s: '1990', host: 'Ý', scorer: p('salvatore-schillaci', 'Salvatore Schillaci', 'ITA', 'Ý', 'Ý', 6, 'Cú đúp Quả Bóng Vàng & Chiếc Giày Vàng Italia 90'), assister: p('pierre-littbarski', 'Pierre Littbarski', 'GER', 'Tây Đức', 'Tây Đức', 3, 'Ngòi nổ kiến tạo giúp Tây Đức vô địch') },
        { s: '1986', host: 'Mexico', scorer: p('gary-lineker', 'Gary Lineker', 'ENG', 'Anh', 'Anh', 6, 'Người Anh đầu tiên giành Chiếc Giày Vàng World Cup'), assister: p('maradona', 'Diego Maradona', 'ARG', 'Argentina', 'Argentina', 5, '5 bàn & 5 kiến tạo — màn trình diễn cá nhân vĩ đại nhất lịch sử') },
        { s: '1982', host: 'Tây Ban Nha', scorer: p('paolo-rossi', 'Paolo Rossi', 'ITA', 'Ý', 'Ý', 6, 'Hat-trick vào lưới Brazil · Cú đúp Quả Bóng Vàng & Giày Vàng'), assister: p('pierre-littbarski', 'Pierre Littbarski', 'GER', 'Tây Đức', 'Tây Đức', 5, '5 kiến tạo xuất sắc tại España 82') },
        { s: '1978', host: 'Argentina', scorer: p('mario-kempes', 'Mario Kempes', 'ARG', 'Argentina', 'Argentina', 6, 'Cú đúp chung kết đưa Argentina lần đầu vô địch'), assister: p('cruyff', 'Johan Cruyff', 'NED', 'Hà Lan', 'Hà Lan', 3, 'Giai đoạn Tổng lực (Rensenbrink 3 kiến tạo tại giải)') },
        { s: '1974', host: 'Tây Đức', scorer: p('grzegorz-lato', 'Grzegorz Lato', 'POL', 'Ba Lan', 'Ba Lan', 7, 'Đưa Ba Lan giành hạng Ba lịch sử'), assister: p('cruyff', 'Johan Cruyff', 'NED', 'Hà Lan', 'Hà Lan', 3, 'Quả Bóng Vàng WC74 · Kiến tạo lối chơi Bóng đá Tổng lực') },
        { s: '1970', host: 'Mexico', scorer: p('gerd-muller', 'Gerd Müller', 'GER', 'Tây Đức', 'Tây Đức', 10, '2 cú hat-trick liên tiếp · 10 bàn thắng'), assister: p('pele', 'Pelé', 'BRA', 'Brazil', 'Brazil', 6, 'Kỷ lục 6 kiến tạo trong 1 kỳ World Cup · Vô địch lần 3') },
        { s: '1966', host: 'Anh', scorer: p('eusebio', 'Eusébio', 'POR', 'Bồ Đào Nha', 'Bồ Đào Nha', 9, 'Cú poker ngược dòng 5–3 trước Triều Tiên'), assister: p('bobby-charlton', 'Bobby Charlton', 'ENG', 'Anh', 'Anh', 3, 'Quả Bóng Vàng 1966 · Nhạc trưởng vô địch của Tam Sư') },
        { s: '1962', host: 'Chile', scorer: p('garrincha', 'Garrincha', 'BRA', 'Brazil', 'Brazil', 4, 'Đồng Vua phá lưới cùng Vavá (4 bàn) · MVP giải đấu'), assister: p('garrincha', 'Garrincha', 'BRA', 'Brazil', 'Brazil', 3, 'Gánh vác Seleção khi Pelé chấn thương') },
        { s: '1958', host: 'Thụy Điển', scorer: p('just-fontaine', 'Just Fontaine', 'FRA', 'Pháp', 'Pháp', 13, 'KỶ LỤC BẤT TỬ: 13 bàn chỉ sau 6 trận!'), assister: p('pele', 'Pelé', 'BRA', 'Brazil', 'Brazil', 2, 'Tỏa sáng tuổi 17 cùng Raymond Kopa & Didi') },
        { s: '1954', host: 'Thụy Sĩ', scorer: p('sandor-kocsis', 'Sándor Kocsis', 'HUN', 'Hungary', 'Hungary', 11, '2 cú hat-trick · 11 bàn / 5 trận'), assister: p('puskas', 'Ferenc Puskás', 'HUN', 'Hungary', 'Hungary', 3, 'Nhạc trưởng "Đội bóng Vàng" Hungary') },
        { s: '1950', host: 'Brazil', scorer: p('ademir-menezes', 'Ademir de Menezes', 'BRA', 'Brazil', 'Brazil', 8, 'Ghi 4 bàn vào lưới Thụy Điển'), assister: p('zizinho', 'Zizinho', 'BRA', 'Brazil', 'Brazil', 3, 'Quả Bóng Vàng World Cup 1950') },
        { s: '1938', host: 'Pháp', scorer: p('leonidas-da-silva', 'Leônidas da Silva', 'BRA', 'Brazil', 'Brazil', 7, 'Viên Kim Cương Đen · 7 bàn'), assister: p('giuseppe-meazza', 'Giuseppe Meazza', 'ITA', 'Ý', 'Ý', 3, 'Đội trưởng đưa Ý bảo vệ ngôi vương thế giới') },
        { s: '1934', host: 'Ý', scorer: p('giuseppe-meazza', 'Giuseppe Meazza', 'ITA', 'Ý', 'Ý', 5, 'MVP WC34 (Oldřich Nejedlý ghi 5 bàn Vua phá lưới)'), assister: p('giuseppe-meazza', 'Giuseppe Meazza', 'ITA', 'Ý', 'Ý', 2, 'Ngôi sao số 1 Azzurri 1934') },
        { s: '1930', host: 'Uruguay', scorer: p('guillermo-stabile', 'Guillermo Stábile', 'ARG', 'Argentina', 'Argentina', 8, 'Vua phá lưới đầu tiên lịch sử World Cup (8 bàn/4 trận)'), assister: p('guillermo-stabile', 'Guillermo Stábile', 'ARG', 'Argentina', 'Argentina', 2, 'Mũi nhọn chủ lực của Argentina tại Montevideo') }
      ]
    },

    // ---------- 2. UEFA EURO (1960–2024) ----------
    {
      id: 'euro',
      group: 'nt',
      name: 'UEFA EURO',
      short: 'EURO',
      icon: '🇪🇺',
      badge: '17 kỳ (1960–2024)',
      desc: 'Vua phá lưới & Vua kiến tạo qua các kỳ Giải vô địch bóng đá châu Âu UEFA EURO từ 1960 đến EURO 2024 tại Đức.',
      seasons: [
        { s: '2024', host: 'Đức', scorer: p('dani-olmo', 'Dani Olmo', 'ESP', 'Tây Ban Nha', 'Tây Ban Nha', 3, 'Đồng Giày Vàng (3 bàn cùng Harry Kane, Cody Gakpo, Musiala)'), assister: p('lamine-yamal', 'Lamine Yamal', 'ESP', 'Tây Ban Nha', 'Tây Ban Nha', 4, 'Kỷ lục kiến tạo cầu thủ trẻ nhất (16–17 tuổi) · Vô địch EURO 2024') },
        { s: '2020', host: 'Châu Âu (2021)', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Bồ Đào Nha', 5, 'Chiếc Giày Vàng (5 bàn, 1 kiến tạo — hơn Patrik Schick chỉ số phụ)'), assister: p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Bỉ', 2, 'Đồng dẫn đầu kiến tạo (Steven Zuber 4 kiến tạo; KDB & Olmo nổi bật)') },
        { s: '2016', host: 'Pháp', scorer: p('antoine-griezmann', 'Antoine Griezmann', 'FRA', 'Pháp', 'Pháp', 6, 'Cú đúp MVP & Chiếc Giày Vàng EURO 2016'), assister: p('eden-hazard', 'Eden Hazard', 'BEL', 'Bỉ', 'Bỉ', 4, 'Đồng Vua kiến tạo giải (4 kiến tạo, cùng Aaron Ramsey)') },
        { s: '2012', host: 'Ba Lan • Ukraine', scorer: p('torres', 'Fernando Torres', 'ESP', 'Tây Ban Nha', 'Tây Ban Nha', 3, 'Chiếc Giày Vàng nhờ chỉ số phụ & 1 kiến tạo ở chung kết'), assister: p('mesut-ozil', 'Mesut Özil', 'GER', 'Đức', 'Đức', 3, 'Đồng dẫn đầu kiến tạo cùng David Silva, Gerrard & Arshavin') },
        { s: '2008', host: 'Áo • Thụy Sĩ', scorer: p('villa', 'David Villa', 'ESP', 'Tây Ban Nha', 'Tây Ban Nha', 4, 'Lập hat-trick trận mở màn gặp Nga'), assister: p('cesc-fabregas', 'Cesc Fàbregas', 'ESP', 'Tây Ban Nha', 'Tây Ban Nha', 3, 'Vua kiến tạo giúp Tây Ban Nha vô địch sau 44 năm') },
        { s: '2004', host: 'Bồ Đào Nha', scorer: p('milan-baros', 'Milan Baroš', 'CZE', 'CH Séc', 'CH Séc', 5, 'Đưa CH Séc vào bán kết với lối chơi rực lửa'), assister: p('karel-poborsky', 'Karel Poborský', 'CZE', 'CH Séc', 'CH Séc', 4, 'Vua kiến tạo EURO 2004 · Kỷ lục 8 kiến tạo lịch sử EURO') },
        { s: '2000', host: 'Bỉ • Hà Lan', scorer: p('patrick-kluivert', 'Patrick Kluivert', 'NED', 'Hà Lan', 'Hà Lan', 5, 'Cú poker vào lưới Nam Tư (đồng Vua phá lưới với Milošević)'), assister: p('figo', 'Luís Figo', 'POR', 'Bồ Đào Nha', 'Bồ Đào Nha', 4, 'Dẫn dắt Bồ Đào Nha vào bán kết · Quả Bóng Vàng 2000') },
        { s: '1996', host: 'Anh', scorer: p('shearer', 'Alan Shearer', 'ENG', 'Anh', 'Anh', 5, '5 bàn thắng bùng nổ tại sân nhà Wembley'), assister: p('karel-poborsky', 'Karel Poborský', 'CZE', 'CH Séc', 'CH Séc', 3, 'Cú lốp bóng huyền thoại & 3 kiến tạo đưa Séc vào chung kết') },
        { s: '1992', host: 'Thụy Điển', scorer: p('bergkamp', 'Dennis Bergkamp', 'NED', 'Hà Lan', 'Hà Lan', 3, 'Đồng Vua phá lưới (3 bàn) ở tuổi 23'), assister: p('schmeichel', 'Peter Schmeichel', 'DEN', 'Đan Mạch', 'Đan Mạch', 2, 'Cổ tích Đan Mạch 1992 (Brian Laudrup & Bergkamp kiến tạo chính)') },
        { s: '1988', host: 'Tây Đức', scorer: p('van-basten', 'Marco van Basten', 'NED', 'Hà Lan', 'Hà Lan', 5, 'Siêu phẩm vô-lê góc hẹp bất tử ở trận chung kết'), assister: p('gullit', 'Ruud Gullit', 'NED', 'Hà Lan', 'Hà Lan', 2, 'Đội trưởng kiến tạo & mở tỷ số trận chung kết EURO 88') },
        { s: '1984', host: 'Pháp', scorer: p('platini', 'Michel Platini', 'FRA', 'Pháp', 'Pháp', 9, 'KỶ LỤC BẤT TỬ: 9 bàn chỉ sau 5 trận (2 hat-trick)!'), assister: p('platini', 'Michel Platini', 'FRA', 'Pháp', 'Pháp', 2, 'Thống trị tuyệt đối EURO 1984 tại quê nhà') },
        { s: '1980', host: 'Ý', scorer: p('rummenigge', 'Karl-Heinz Rummenigge', 'GER', 'Tây Đức', 'Tây Đức', 3, 'Quả Bóng Vàng 1980 (Klaus Allofs ghi 3 bàn Vua phá lưới)'), assister: p('rummenigge', 'Karl-Heinz Rummenigge', 'GER', 'Tây Đức', 'Tây Đức', 2, 'Mũi nhọn chủ lực giúp Tây Đức vô địch') },
        { s: '1972', host: 'Bỉ', scorer: p('gerd-muller', 'Gerd Müller', 'GER', 'Tây Đức', 'Tây Đức', 4, 'Cú đúp bán kết & cú đúp chung kết thắng Liên Xô 3–0'), assister: p('beckenbauer', 'Franz Beckenbauer', 'GER', 'Tây Đức', 'Tây Đức', 2, 'Hoàng đế kiến thiết từ hàng thủ giúp Tây Đức vô địch') }
      ]
    },

    // ---------- 3. COPA AMÉRICA ----------
    {
      id: 'copa',
      group: 'nt',
      name: 'Copa América',
      short: 'Copa América',
      icon: '🌎',
      badge: '1945–2024',
      desc: 'Vua phá lưới & Vua kiến tạo các kỳ Copa América — giải đấu cấp ĐTQG lâu đời nhất hành tinh, cập nhật đến Copa América 2024.',
      seasons: [
        { s: '2024', host: 'Hoa Kỳ', scorer: p('lautaro-martinez', 'Lautaro Martínez', 'ARG', 'Argentina', 'Argentina', 5, 'Ghi bàn phút 112 chung kết · Vua phá lưới Copa 2024'), assister: p('james-rodriguez', 'James Rodríguez', 'COL', 'Colombia', 'Colombia', 6, 'KỶ LỤC 6 kiến tạo trong 1 kỳ Copa América · Quả Bóng Vàng giải') },
        { s: '2021', host: 'Brazil', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'Argentina', 4, 'Cú ăn ba danh hiệu cá nhân: MVP + Vua phá lưới (cùng Luis Díaz) + Vua kiến tạo'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'Argentina', 5, '5 kiến tạo đưa Argentina vô địch ngay tại Maracanã') },
        { s: '2019', host: 'Brazil', scorer: p('paolo-guerrero', 'Paolo Guerrero', 'PER', 'Peru', 'Peru', 3, 'Lần thứ 3 đoạt Vua phá lưới Copa América (đồng với Everton)'), assister: p('dani-alves', 'Dani Alves', 'BRA', 'Brazil', 'Brazil', 3, 'Đội trưởng & Cầu thủ xuất sắc nhất Copa América 2019') },
        { s: '2016', host: 'Hoa Kỳ (Centenario)', scorer: p('eduardo-vargas', 'Eduardo Vargas', 'CHI', 'Chile', 'Chile', 6, 'Ghi cú poker 4 bàn vào lưới Mexico · Vua phá lưới lần 2 liên tiếp'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'Argentina', 4, '5 bàn & 4 kiến tạo đưa Argentina vào chung kết') },
        { s: '2015', host: 'Chile', scorer: p('eduardo-vargas', 'Eduardo Vargas', 'CHI', 'Chile', 'Chile', 4, 'Đồng Vua phá lưới cùng Paolo Guerrero · Vô địch trên sân nhà'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'Argentina', 3, 'Đồng dẫn đầu kiến tạo (3) cùng Jorge Valdivia') },
        { s: '2011', host: 'Argentina', scorer: p('paolo-guerrero', 'Paolo Guerrero', 'PER', 'Peru', 'Peru', 5, 'Hat-trick trận tranh hạng Ba trước Venezuela'), assister: p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'Uruguay', 2, 'MVP giải đấu · 4 bàn & 2 kiến tạo đưa Uruguay vô địch') },
        { s: '2007', host: 'Venezuela', scorer: p('juan-roman-riquelme', 'Juan Román Riquelme', 'ARG', 'Argentina', 'Argentina', 5, '5 bàn & 3 kiến tạo (Robinho 6 bàn Vua phá lưới)'), assister: p('juan-roman-riquelme', 'Juan Román Riquelme', 'ARG', 'Argentina', 'Argentina', 3, 'Màn trình diễn nhạc trưởng đỉnh cao') },
        { s: '2004', host: 'Peru', scorer: p('ronaldo-r9', 'Ronaldo Nazário', 'BRA', 'Brazil', 'Brazil', 5, 'Di sản hàng công Brazil (Adriano 7 bàn Vua phá lưới 2004)'), assister: p('zanetti', 'Javier Zanetti', 'ARG', 'Argentina', 'Argentina', 3, 'Thủ lĩnh đưa Argentina tới chung kết') },
        { s: '1999', host: 'Paraguay', scorer: p('rivaldo', 'Rivaldo', 'BRA', 'Brazil', 'Brazil', 5, 'Đồng Vua phá lưới cùng Ronaldo R9 (5 bàn) · MVP giải'), assister: p('ronaldinho', 'Ronaldinho', 'BRA', 'Brazil', 'Brazil', 3, 'Màn ra mắt thiên tài ở tuổi 19') },
        { s: '1995', host: 'Uruguay', scorer: p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'Argentina', 4, 'Lần thứ 2 đoạt Vua phá lưới Copa América (13 bàn lịch sử)'), assister: p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'Argentina', 2, 'Sát thủ số 1 Nam Mỹ thập niên 90') },
        { s: '1991', host: 'Chile', scorer: p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'Argentina', 6, '6 bàn đưa Argentina vô địch Copa América 1991'), assister: p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'Argentina', 2, 'Cặp song sát Batistuta – Caniggia') },
        { s: '1945', host: 'Chile', scorer: p('norberto-mendez', 'Norberto Méndez', 'ARG', 'Argentina', 'Argentina', 6, 'Đồng kỷ lục 17 bàn lịch sử Copa América'), assister: p('zizinho', 'Zizinho', 'BRA', 'Brazil', 'Brazil', 4, 'Nhạc trưởng vĩ đại bậc nhất Nam Mỹ thập niên 1940') }
      ]
    },

    // ---------- 4. AFCON — CÚP CHÂU PHI (CAF) ----------
    {
      id: 'afcon',
      group: 'nt',
      name: 'AFCON — Cúp Châu Phi (CAF)',
      short: 'AFCON (CAF)',
      icon: '🌍',
      badge: '1992–2025',
      desc: 'Danh sách Vua phá lưới & Vua kiến tạo Giải vô địch bóng đá châu Phi AFCON (CAF), cập nhật kỳ mới nhất AFCON 2025 tại Morocco.',
      seasons: [
        { s: '2025', host: 'Morocco', scorer: p('brahim-diaz', 'Brahim Díaz', 'MAR', 'Morocco', 'Morocco', 5, 'Chiếc Giày Vàng Puma AFCON 2025 trên sân nhà (5 bàn)'), assister: p('ademola-lookman', 'Ademola Lookman', 'NGA', 'Nigeria', 'Nigeria', 4, 'Vua kiến tạo AFCON 2025 (4 kiến tạo · 7 lần góp dấu giày bàn thắng)') },
        { s: '2023', host: 'Bờ Biển Ngà (2024)', scorer: p('emilio-nsue', 'Emilio Nsue', 'EQG', 'Guinea Xích Đạo', 'Guinea Xích Đạo', 5, 'Kỳ tích Chiếc Giày Vàng tuổi 34 với cú hat-trick lịch sử'), assister: p('sadio-mane', 'Sadio Mané', 'SEN', 'Senegal', 'Senegal', 3, 'Nối dài thành tích Top 2 kiến tạo lịch sử AFCON (10)') },
        { s: '2021', host: 'Cameroon (2022)', scorer: p('vincent-aboubakar', 'Vincent Aboubakar', 'CMR', 'Cameroon', 'Cameroon', 8, '8 bàn — kỷ lục ghi bàn 1 kỳ AFCON trong thế kỷ XXI'), assister: p('sadio-mane', 'Sadio Mané', 'SEN', 'Senegal', 'Senegal', 3, 'MVP giải đấu · Sút penalty quyết định đưa Senegal lần đầu vô địch') },
        { s: '2019', host: 'Ai Cập', scorer: p('riyad-mahrez', 'Riyad Mahrez', 'ALG', 'Algeria', 'Algeria', 3, 'Siêu phẩm đá phạt phút 90+5 bán kết (Odion Ighalo 5 bàn VPL)'), assister: p('riyad-mahrez', 'Riyad Mahrez', 'ALG', 'Algeria', 'Algeria', 3, 'Đưa Algeria đăng quang AFCON 2019 tại Cairo') },
        { s: '2015', host: 'Guinea Xích Đạo', scorer: p('yaya-toure', 'Yaya Touré', 'CIV', 'Bờ Biển Ngà', 'Bờ Biển Ngà', 3, 'Đội trưởng vô địch AFCON 2015 · Kỷ lục 11 kiến tạo lịch sử'), assister: p('yaya-toure', 'Yaya Touré', 'CIV', 'Bờ Biển Ngà', 'Bờ Biển Ngà', 3, 'Cầu thủ kiến tạo số 1 lịch sử CAF') },
        { s: '2012', host: 'Gabon • Guinea XĐ', scorer: p('drogba', 'Didier Drogba', 'CIV', 'Bờ Biển Ngà', 'Bờ Biển Ngà', 3, 'Đồng Vua phá lưới (3 bàn) cùng Aubameyang'), assister: p('yaya-toure', 'Yaya Touré', 'CIV', 'Bờ Biển Ngà', 'Bờ Biển Ngà', 3, 'Nhạc trưởng đưa Bờ Biển Ngà vào chung kết bất bại') },
        { s: '2008', host: 'Ghana', scorer: p('etoo', 'Samuel Eto\'o', 'CMR', 'Cameroon', 'Cameroon', 5, 'Phá kỷ lục ghi bàn mọi thời đại AFCON (18 bàn)'), assister: p('mohamed-aboutrika', 'Mohamed Aboutrika', 'EGY', 'Ai Cập', 'Ai Cập', 3, 'Ghi bàn chung kết giúp Ai Cập bảo vệ ngôi vương') },
        { s: '2006', host: 'Ai Cập', scorer: p('etoo', 'Samuel Eto\'o', 'CMR', 'Cameroon', 'Cameroon', 5, 'Lần đầu giành Vua phá lưới AFCON'), assister: p('mohamed-aboutrika', 'Mohamed Aboutrika', 'EGY', 'Ai Cập', 'Ai Cập', 3, 'Đưa Ai Cập vô địch trên sân nhà') },
        { s: '2004', host: 'Tunisia', scorer: p('jay-jay-okocha', 'Jay-Jay Okocha', 'NGA', 'Nigeria', 'Nigeria', 4, 'Cú đúp MVP & Đồng Vua phá lưới (cùng Eto\'o)'), assister: p('jay-jay-okocha', 'Jay-Jay Okocha', 'NGA', 'Nigeria', 'Nigeria', 3, 'Nghệ sĩ vĩ đại nhất giải đấu') },
        { s: '1998', host: 'Burkina Faso', scorer: p('hossam-hassan', 'Hossam Hassan', 'EGY', 'Ai Cập', 'Ai Cập', 7, '7 bàn đưa Ai Cập vô địch AFCON 1998'), assister: p('hossam-hassan', 'Hossam Hassan', 'EGY', 'Ai Cập', 'Ai Cập', 2, 'Biểu tượng bóng đá Ai Cập') },
        { s: '1994', host: 'Tunisia', scorer: p('rashidi-yekini', 'Rashidi Yekini', 'NGA', 'Nigeria', 'Nigeria', 5, '2 kỳ liên tiếp Vua phá lưới (1992, 1994) · Đưa Nigeria vô địch'), assister: p('jay-jay-okocha', 'Jay-Jay Okocha', 'NGA', 'Nigeria', 'Nigeria', 3, 'Thế hệ vàng Đại bàng xanh Nigeria') }
      ]
    },

    // ---------- 5. AFC ASIAN CUP ----------
    {
      id: 'asiancup',
      group: 'nt',
      name: 'AFC Asian Cup',
      short: 'Asian Cup',
      icon: '🌏',
      badge: '1996–2023',
      desc: 'Vua phá lưới & Vua kiến tạo Cúp bóng đá châu Á AFC Asian Cup từ kỳ lục 8 bàn của Ali Daei (1996) đến Akram Afif (2023).',
      seasons: [
        { s: '2023', host: 'Qatar (2024)', scorer: p('akram-afif', 'Akram Afif', 'QAT', 'Qatar', 'Qatar', 8, 'Hat-trick chung kết · Thâu tóm cả MVP lẫn Vua phá lưới'), assister: p('akram-afif', 'Akram Afif', 'QAT', 'Qatar', 'Qatar', 3, 'Nối dài kỷ lục 13 kiến tạo mọi thời đại Asian Cup') },
        { s: '2019', host: 'UAE', scorer: p('almoez-ali', 'Almoez Ali', 'QAT', 'Qatar', 'Qatar', 9, 'KỶ LỤC MỌI THỜI ĐẠI: 9 bàn trong 1 kỳ Asian Cup!'), assister: p('akram-afif', 'Akram Afif', 'QAT', 'Qatar', 'Qatar', 10, 'KỶ LỤC BẤT TỬ: 10 kiến tạo chỉ trong 7 trận!') },
        { s: '2015', host: 'Australia', scorer: p('ali-mabkhout', 'Ali Mabkhout', 'UAE', 'UAE', 'UAE', 5, 'Ghi bàn thắng nhanh nhất lịch sử Asian Cup (14 giây)'), assister: p('son-heung-min', 'Son Heung-min', 'KOR', 'Hàn Quốc', 'Hàn Quốc', 2, 'Ghi 3 bàn đưa Hàn Quốc tới chung kết') },
        { s: '2011', host: 'Qatar', scorer: p('keisuke-honda', 'Keisuke Honda', 'JPN', 'Nhật Bản', 'Nhật Bản', 1, 'MVP Asian Cup 2011 (Koo Ja-cheol 5 bàn Vua phá lưới)'), assister: p('keisuke-honda', 'Keisuke Honda', 'JPN', 'Nhật Bản', 'Nhật Bản', 3, 'Dẫn dắt Nhật Bản lập kỷ lục 4 lần vô địch') },
        { s: '2007', host: 'Đông Nam Á', scorer: p('younis-mahmoud', 'Younis Mahmoud', 'IRQ', 'Iraq', 'Iraq', 4, 'Ghi bàn duy nhất chung kết · MVP & Đồng Vua phá lưới'), assister: p('shunsuke-nakamura', 'Shunsuke Nakamura', 'JPN', 'Nhật Bản', 'Nhật Bản', 3, 'Chuyên gia đá phạt hàng đầu châu Á') },
        { s: '2004', host: 'Trung Quốc', scorer: p('ali-daei', 'Ali Daei', 'IRN', 'Iran', 'Iran', 3, 'Nâng tổng kỷ lục lên 14 bàn lịch sử Asian Cup'), assister: p('shunsuke-nakamura', 'Shunsuke Nakamura', 'JPN', 'Nhật Bản', 'Nhật Bản', 4, 'MVP Asian Cup 2004 · Đưa Nhật Bản bảo vệ ngôi vương') },
        { s: '1996', host: 'UAE', scorer: p('ali-daei', 'Ali Daei', 'IRN', 'Iran', 'Iran', 8, 'Cú poker 4 bàn vào lưới Hàn Quốc (6–2)'), assister: p('ali-daei', 'Ali Daei', 'IRN', 'Iran', 'Iran', 2, 'Kỷ nguyên thống trị châu Á của Ali Daei') }
      ]
    },

    // ---------- 6. CONCACAF GOLD CUP ----------
    {
      id: 'goldcup',
      group: 'nt',
      name: 'CONCACAF Gold Cup',
      short: 'Gold Cup',
      icon: '🗽',
      badge: '2005–2025',
      desc: 'Vua phá lưới & Vua kiến tạo Giải vô địch Bắc – Trung Mỹ & Caribe (CONCACAF Gold Cup), cập nhật đến Gold Cup 2025.',
      seasons: [
        { s: '2025', host: 'Hoa Kỳ • Canada', scorer: p('raul-jimenez', 'Raúl Jiménez', 'MEX', 'Mexico', 'Mexico', 5, 'Ghi bàn chung kết giúp El Tri đoạt chức vô địch lần thứ 10'), assister: p('christian-pulisic', 'Christian Pulisic', 'USA', 'Hoa Kỳ', 'Hoa Kỳ', 4, 'Đưa Mỹ vào chung kết với 4 kiến tạo sắc bén') },
        { s: '2023', host: 'Hoa Kỳ • Canada', scorer: p('raul-jimenez', 'Raúl Jiménez', 'MEX', 'Mexico', 'Mexico', 3, 'Mexico vô địch lần 9 (Jesús Ferreira 7 bàn Vua phá lưới)'), assister: p('christian-pulisic', 'Christian Pulisic', 'USA', 'Hoa Kỳ', 'Hoa Kỳ', 3, 'Ngôi sao số 1 bóng đá Mỹ') },
        { s: '2021', host: 'Hoa Kỳ', scorer: p('almoez-ali', 'Almoez Ali', 'QAT', 'Qatar', 'Qatar', 4, 'Đội khách mời Qatar lập kỳ tích giành Vua phá lưới Gold Cup'), assister: p('akram-afif', 'Akram Afif', 'QAT', 'Qatar', 'Qatar', 3, 'Cặp đôi Qatar gây chấn động Bắc Mỹ') },
        { s: '2019', host: 'Hoa Kỳ • Costa Rica', scorer: p('jonathan-david', 'Jonathan David', 'CAN', 'Canada', 'Canada', 6, 'Chiếc Giày Vàng Gold Cup ở tuổi 19'), assister: p('christian-pulisic', 'Christian Pulisic', 'USA', 'Hoa Kỳ', 'Hoa Kỳ', 3, 'Cầu thủ trẻ xuất sắc nhất giải đấu') },
        { s: '2013', host: 'Hoa Kỳ', scorer: p('landon-donovan', 'Landon Donovan', 'USA', 'Hoa Kỳ', 'Hoa Kỳ', 5, 'Lần thứ 3 đoạt Vua phá lưới · MVP Gold Cup 2013'), assister: p('landon-donovan', 'Landon Donovan', 'USA', 'Hoa Kỳ', 'Hoa Kỳ', 7, 'Kỷ lục 7 kiến tạo trong 1 kỳ Gold Cup!') },
        { s: '2005', host: 'Hoa Kỳ', scorer: p('landon-donovan', 'Landon Donovan', 'USA', 'Hoa Kỳ', 'Hoa Kỳ', 3, 'Kỷ lục 18 bàn thắng lịch sử Gold Cup'), assister: p('landon-donovan', 'Landon Donovan', 'USA', 'Hoa Kỳ', 'Hoa Kỳ', 3, 'Biểu tượng bất tử của bóng đá Mỹ') }
      ]
    },

    // ---------- 7. ASEAN CUP (AFF CUP 1996–2026) ----------
    {
      id: 'aseancup',
      group: 'nt',
      name: 'ASEAN Cup (AFF Cup)',
      short: 'ASEAN Cup',
      icon: '🇻🇳',
      badge: '1996–2026',
      desc: 'Vua phá lưới & Vua kiến tạo Giải vô địch Đông Nam Á (AFF / ASEAN Cup) — cập nhật mới nhất ASEAN Cup 2026 Việt Nam vô địch!',
      seasons: [
        { s: '2026', host: 'Đông Nam Á', scorer: p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'Việt Nam', 7, 'Bảo vệ thành công cả ngôi vương ASEAN Cup lẫn Chiếc Giày Vàng (7 bàn)'), assister: p('nguyen-hoang-duc', 'Nguyễn Hoàng Đức', 'VIE', 'Việt Nam', 'Việt Nam', 5, 'Nhạc trưởng tuyến giữa kiến tạo 5 bàn giúp Việt Nam hạ Thái Lan 4–2') },
        { s: '2024', host: 'Đông Nam Á (2024–25)', scorer: p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'Việt Nam', 7, 'Thâu tóm MVP & Vua phá lưới ngay giải đấu đầu tiên khoác áo ĐT Việt Nam'), assister: p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Việt Nam', 3, 'Ghi bàn & kiến tạo quan trọng trên hành trình bất bại vô địch') },
        { s: '2022', host: 'Đông Nam Á', scorer: p('nguyen-tien-linh', 'Nguyễn Tiến Linh', 'VIE', 'Việt Nam', 'Việt Nam', 6, 'Đồng Vua phá lưới cùng Teerasil Dangda (6 bàn)'), assister: p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Việt Nam', 2, 'Ngòi nổ sáng tạo của ĐT Việt Nam') },
        { s: '2020', host: 'Singapore (2021)', scorer: p('teerasil-dangda', 'Teerasil Dangda', 'THA', 'Thái Lan', 'Thái Lan', 4, 'Đồng Vua phá lưới cùng Chanathip Songkrasin (4 bàn)'), assister: p('chanathip-songkrasin', 'Chanathip Songkrasin', 'THA', 'Thái Lan', 'Thái Lan', 2, 'Kỷ lục 3 lần MVP AFF Cup') },
        { s: '2018', host: 'Đông Nam Á', scorer: p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Việt Nam', 3, 'MVP AFF Cup 2018 đưa Việt Nam vô địch bất bại (Adisak 8 bàn VPL)'), assister: p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Việt Nam', 3, 'Kiến tạo bàn thắng vàng chung kết tại Mỹ Đình') },
        { s: '2016', host: 'Đông Nam Á', scorer: p('teerasil-dangda', 'Teerasil Dangda', 'THA', 'Thái Lan', 'Thái Lan', 6, 'Vua phá lưới lần thứ 3 · Vô địch AFF Cup 2016'), assister: p('chanathip-songkrasin', 'Chanathip Songkrasin', 'THA', 'Thái Lan', 'Thái Lan', 3, 'MVP AFF Cup 2016') },
        { s: '2008', host: 'Đông Nam Á', scorer: p('le-cong-vinh', 'Lê Công Vinh', 'VIE', 'Việt Nam', 'Việt Nam', 2, 'Ghi bàn lịch sử phút 90+4 chung kết (Dangda 4 bàn đồng VPL)'), assister: p('le-cong-vinh', 'Lê Công Vinh', 'VIE', 'Việt Nam', 'Việt Nam', 2, 'Hành trình cổ tích vô địch lần đầu của ĐT Việt Nam') }
      ]
    },

    // ---------- 8. PREMIER LEAGUE (EPL — LIVE 2026/27 + 1992/93–2025/26) ----------
    {
      id: 'epl',
      group: 'club',
      name: 'Premier League (EPL)',
      short: 'Premier League',
      icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      badge: 'LIVE 26/27 + 1992–2026',
      desc: 'Bảng xếp hạng Vua phá lưới & Vua kiến tạo Premier League mùa 2026/27 (cập nhật tháng 12/2026 — vòng 16) cùng toàn bộ lịch sử Chiếc Giày Vàng & Playmaker Award từ 1992/93.',
      liveSeason: '2026–27 (Live 14/12/2026)',
      liveScorers: [
        p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Manchester City', 13, 'Dẫn đầu Vua phá lưới Premier League 2026–27 (14/12/2026)'),
        p('nicolas-jackson', 'Nicolas Jackson', 'SEN', 'Senegal', 'Aston Villa', 9, 'Đứng thứ 2 cuộc đua Chiếc Giày Vàng EPL 26/27'),
        p('dominic-calvert-lewin', 'Dominic Calvert-Lewin', 'ENG', 'Anh', 'Leeds United', 7, 'Hồi sinh mạnh mẽ tại Elland Road'),
        p('alexander-isak', 'Alexander Isak', 'SWE', 'Thụy Điển', 'Liverpool', 7, 'Chủ công số 1 hàng công The Kop'),
        p('morgan-rogers', 'Morgan Rogers', 'ENG', 'Anh', 'Chelsea', 6, 'Bùng nổ trong màu áo The Blues'),
        p('harvey-barnes', 'Harvey Barnes', 'ENG', 'Anh', 'Newcastle United', 6, 'Mũi tên cánh trái hiệu quả của Chích chòe')
      ],
      liveAssisters: [
        p('declan-rice', 'Declan Rice', 'ENG', 'Anh', 'Arsenal', 6, 'Dẫn đầu cuộc đua Playmaker Award 26/27 (14/12/2026)'),
        p('florian-wirtz', 'Florian Wirtz', 'GER', 'Đức', 'Liverpool', 5, 'Nhạc trưởng kèo phải hàng đầu Anfield'),
        p('john-mcginn', 'John McGinn', 'SCO', 'Scotland', 'Aston Villa', 5, 'Đội trưởng dẫn dắt tuyến giữa Villa'),
        p('pedro-neto', 'Pedro Neto', 'POR', 'Bồ Đào Nha', 'Chelsea', 5, 'Chân tạt bùng nổ hành lang phải Chelsea')
      ],
      seasons: [
        { s: '2025–26', scorer: p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Manchester City', 27, 'Chiếc Giày Vàng EPL lần thứ 3 (27 bàn)'), assister: p('bruno-fernandes', 'Bruno Fernandes', 'POR', 'Bồ Đào Nha', 'Manchester United', 21, 'PHÁ KỶ LỤC LỊCH SỬ EPL: 21 kiến tạo/1 mùa (vượt Henry & De Bruyne)!') },
        { s: '2024–25', scorer: p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Liverpool', 29, 'Cú đúp Chiếc Giày Vàng lần 4 (ngang Henry) + Playmaker · Vô địch EPL'), assister: p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Liverpool', 18, '47 lần đóng góp bàn thắng — phá kỷ lục mùa 38 trận!') },
        { s: '2023–24', scorer: p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Manchester City', 27, 'Bảo vệ Chiếc Giày Vàng 2 mùa liên tiếp'), assister: p('ollie-watkins', 'Ollie Watkins', 'ENG', 'Anh', 'Aston Villa', 13, 'Playmaker Award 2023–24 (19 bàn + 13 kiến tạo)') },
        { s: '2022–23', scorer: p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Manchester City', 36, 'KỶ LỤC MỌI THỜI ĐẠI EPL: 36 bàn chỉ trong 35 trận!'), assister: p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Manchester City', 16, 'Playmaker Award lần 3 · Cú ăn ba lịch sử') },
        { s: '2021–22', scorer: p('son-heung-min', 'Son Heung-min', 'KOR', 'Hàn Quốc', 'Tottenham Hotspur', 23, 'Cầu thủ châu Á đầu tiên giành Chiếc Giày Vàng (0 penalty, đồng với Salah)'), assister: p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Liverpool', 13, 'Đoạt cả Chiếc Giày Vàng lẫn Playmaker Award') },
        { s: '2020–21', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Tottenham Hotspur', 23, 'Cú đúp Chiếc Giày Vàng (23) + Vua kiến tạo (14) trong cùng 1 mùa!'), assister: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Tottenham Hotspur', 14, 'Playmaker Award 2020–21') },
        { s: '2019–20', scorer: p('jamie-vardy', 'Jamie Vardy', 'ENG', 'Anh', 'Leicester City', 23, 'Chủ nhân Chiếc Giày Vàng lớn tuổi nhất lịch sử EPL (33 tuổi)'), assister: p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Manchester City', 20, 'SAN BẰNG KỶ LỤC 20 kiến tạo / 1 mùa của Thierry Henry!') },
        { s: '2018–19', scorer: p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Liverpool', 22, 'Đồng Chiếc Giày Vàng cùng Sadio Mané & Aubameyang (22 bàn)'), assister: p('eden-hazard', 'Eden Hazard', 'BEL', 'Bỉ', 'Chelsea', 15, 'Playmaker Award 2018–19') },
        { s: '2017–18', scorer: p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Liverpool', 32, 'Kỷ lục mùa 38 trận tại thời điểm đó (32 bàn)'), assister: p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Manchester City', 16, 'Chủ nhân đầu tiên của Playmaker Award · Man City 100 điểm') },
        { s: '2016–17', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Tottenham Hotspur', 29, '29 bàn / 30 trận · Chiếc Giày Vàng lần 2 liên tiếp'), assister: p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Manchester City', 18, 'Vua kiến tạo EPL 2016–17') },
        { s: '2015–16', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Tottenham Hotspur', 25, 'Chiếc Giày Vàng đầu tiên của Harry Kane'), assister: p('mesut-ozil', 'Mesut Özil', 'GER', 'Đức', 'Arsenal', 19, '19 kiến tạo — suýt chạm kỷ lục Henry') },
        { s: '2014–15', scorer: p('aguero', 'Sergio Agüero', 'ARG', 'Argentina', 'Manchester City', 26, 'Chiếc Giày Vàng EPL của huyền thoại sân Etihad'), assister: p('cesc-fabregas', 'Cesc Fàbregas', 'ESP', 'Tây Ban Nha', 'Chelsea', 18, 'Đưa Chelsea vô địch EPL 2014–15') },
        { s: '2013–14', scorer: p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'Liverpool', 31, '31 bàn / 33 trận (0 penalty) · Chiếc Giày Vàng châu Âu'), assister: p('gerrard', 'Steven Gerrard', 'ENG', 'Anh', 'Liverpool', 13, '13 bàn & 13 kiến tạo từ tuyến giữa') },
        { s: '2012–13', scorer: p('robin-van-persie', 'Robin van Persie', 'NED', 'Hà Lan', 'Manchester United', 26, 'Đưa Man United vô địch lần thứ 20'), assister: p('rooney', 'Wayne Rooney', 'ENG', 'Anh', 'Manchester United', 10, '10 kiến tạo (Juan Mata dẫn đầu 12)') },
        { s: '2011–12', scorer: p('robin-van-persie', 'Robin van Persie', 'NED', 'Hà Lan', 'Arsenal', 30, 'Cầu thủ xuất sắc nhất PFA & FWA'), assister: p('david-silva', 'David Silva', 'ESP', 'Tây Ban Nha', 'Manchester City', 15, 'Nhạc trưởng đưa Man City lần đầu vô địch EPL (Agüero 93:20)') },
        { s: '2009–10', scorer: p('drogba', 'Didier Drogba', 'CIV', 'Bờ Biển Ngà', 'Chelsea', 29, '29 bàn giúp Chelsea lập kỷ lục 103 bàn/mùa'), assister: p('lampard', 'Frank Lampard', 'ENG', 'Anh', 'Chelsea', 14, '22 bàn + 14 kiến tạo từ vị trí tiền vệ!') },
        { s: '2007–08', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Manchester United', 31, '31 bàn · Quả Bóng Vàng & Chiếc Giày Vàng châu Âu 2008'), assister: p('cesc-fabregas', 'Cesc Fàbregas', 'ESP', 'Tây Ban Nha', 'Arsenal', 17, 'Vua kiến tạo EPL ở tuổi 20') },
        { s: '2005–06', scorer: p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'Arsenal', 27, 'Kỷ lục 4 lần Chiếc Giày Vàng EPL (2002, 2004, 2005, 2006)'), assister: p('drogba', 'Didier Drogba', 'CIV', 'Bờ Biển Ngà', 'Chelsea', 11, 'Vô địch Premier League cùng Chelsea') },
        { s: '2003–04', scorer: p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'Arsenal', 30, 'Mùa giải bất bại "The Invincibles" huyền thoại'), assister: p('giggs', 'Ryan Giggs', 'WAL', 'Xứ Wales', 'Manchester United', 11, 'Vua kiến tạo mọi thời đại EPL (162)') },
        { s: '2002–03', scorer: p('ruud-van-nistelrooy', 'Ruud van Nistelrooy', 'NED', 'Hà Lan', 'Manchester United', 25, 'Đưa Man United lên ngôi vô địch'), assister: p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'Arsenal', 20, 'KỶ LỤC BẤT TỬ: 24 bàn + 20 kiến tạo trong 1 mùa!') },
        { s: '1999–00', scorer: p('kevin-phillips', 'Kevin Phillips', 'ENG', 'Anh', 'Sunderland', 30, 'Chiếc Giày Vàng châu Âu cùng tân binh Sunderland'), assister: p('beckham', 'David Beckham', 'ENG', 'Anh', 'Manchester United', 15, 'Cú đúp mùa liên tiếp Vua kiến tạo EPL (1999, 2000)') },
        { s: '1995–96', scorer: p('shearer', 'Alan Shearer', 'ENG', 'Anh', 'Blackburn Rovers', 31, '3 mùa liên tiếp vượt mốc 30 bàn (1994–1996)'), assister: p('cantona', 'Eric Cantona', 'FRA', 'Pháp', 'Manchester United', 11, 'Vua Eric dẫn dắt Man United đoạt cú đúp') },
        { s: '1993–94', scorer: p('andrew-cole', 'Andrew Cole', 'ENG', 'Anh', 'Newcastle United', 34, '34 bàn + 13 kiến tạo ngay mùa đầu tiên đá EPL!'), assister: p('andrew-cole', 'Andrew Cole', 'ENG', 'Anh', 'Newcastle United', 13, 'Đoạt cú đúp Vua phá lưới & Vua kiến tạo') }
      ]
    },

    // ---------- 9. LA LIGA (LIVE 2026/27 + 1992/93–2025/26) ----------
    {
      id: 'laliga',
      group: 'club',
      name: 'La Liga (Tây Ban Nha)',
      short: 'La Liga',
      icon: '🇪🇸',
      badge: 'LIVE 26/27 + 1992–2026',
      desc: 'Bảng xếp hạng Pichichi (Vua phá lưới) & Vua kiến tạo La Liga mùa 2026/27 (cập nhật 12/2026 — vòng 17) cùng lịch sử hoàng kim Messi – Ronaldo – Benzema – Mbappé.',
      liveSeason: '2026–27 (Live 14/12/2026)',
      liveScorers: [
        p('raphinha', 'Raphinha', 'BRA', 'Brazil', 'FC Barcelona', 22, 'Bùng nổ kinh ngạc: 22 bàn dẫn đầu tuyệt đối Pichichi 26/27!'),
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Real Madrid', 15, 'Đứng thứ 2 cuộc đua Pichichi (15 bàn)'),
        p('lamine-yamal', 'Lamine Yamal', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 12, '12 bàn + 11 kiến tạo chỉ mới hết lượt đi!'),
        p('ante-budimir', 'Ante Budimir', 'CRO', 'Croatia', 'CA Osasuna', 10, 'Sát thủ không chiến bền bỉ số 1 Navarre'),
        p('fermin-lopez', 'Fermín López', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 10, '10 bàn + 6 kiến tạo từ hàng tiền vệ Barca'),
        p('alejandro-grimaldo', 'Alejandro Grimaldo', 'ESP', 'Tây Ban Nha', 'Atlético Madrid', 8, '8 bàn từ hành lang trái cho Rojiblancos')
      ],
      liveAssisters: [
        p('lamine-yamal', 'Lamine Yamal', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 11, 'Độc chiếm ngôi đầu kiến tạo La Liga 26/27 (11 kiến tạo)'),
        p('arda-guler', 'Arda Güler', 'TUR', 'Thổ Nhĩ Kỳ', 'Real Madrid', 7, 'Nhạc trưởng kèo trái bùng nổ tại Bernabéu'),
        p('jude-bellingham', 'Jude Bellingham', 'ENG', 'Anh', 'Real Madrid', 6, 'Sáng tạo hàng đầu tuyến giữa Real Madrid'),
        p('fermin-lopez', 'Fermín López', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 6, '16 lần đóng góp bàn thắng trực tiếp'),
        p('julian-alvarez', 'Julián Álvarez', 'ARG', 'Argentina', 'Atlético Madrid', 6, 'Chân chuyền số 1 của Atlético Madrid')
      ],
      seasons: [
        { s: '2025–26', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Real Madrid', 25, 'Bảo vệ thành công danh hiệu Pichichi 2 mùa liên tiếp (25 bàn)'), assister: p('lamine-yamal', 'Lamine Yamal', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 11, 'Vua kiến tạo La Liga 2 mùa liên tiếp (11 kiến tạo)') },
        { s: '2024–25', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Real Madrid', 31, 'Pichichi & Chiếc Giày Vàng châu Âu ngay mùa đầu tiên tại Real Madrid'), assister: p('lamine-yamal', 'Lamine Yamal', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 13, 'Vua kiến tạo trẻ nhất lịch sử La Liga · Vô địch La Liga') },
        { s: '2023–24', scorer: p('artem-dovbyk', 'Artem Dovbyk', 'UKR', 'Ukraine', 'Girona FC', 24, 'Cầu thủ Ukraine đầu tiên đoạt Pichichi · Đưa Girona vào UCL'), assister: p('raphinha', 'Raphinha', 'BRA', 'Brazil', 'FC Barcelona', 9, 'Álex Baena 14 kiến tạo; Nico Williams 11; Raphinha & Kroos tỏa sáng') },
        { s: '2022–23', scorer: p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'FC Barcelona', 23, 'Pichichi ngay mùa ra mắt Barca · Vô địch La Liga'), assister: p('antoine-griezmann', 'Antoine Griezmann', 'FRA', 'Pháp', 'Atlético Madrid', 16, '15 bàn + 16 kiến tạo đỉnh cao') },
        { s: '2021–22', scorer: p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Real Madrid', 27, 'Pichichi & Quả Bóng Vàng 2022'), assister: p('dembele', 'Ousmane Dembélé', 'FRA', 'Pháp', 'FC Barcelona', 13, '13 kiến tạo chỉ sau 21 trận ra sân') },
        { s: '2020–21', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 30, 'KỶ LỤC VÔ TIỀN KHOÁNG HẬU: Pichichi thứ 8 (5 mùa liên tiếp)!'), assister: p('kroos', 'Toni Kroos', 'GER', 'Đức', 'Real Madrid', 10, 'Iago Aspas 13; Marcos Llorente 11; Kroos & Messi 9–10') },
        { s: '2019–20', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 25, '25 bàn + 21 kiến tạo — người đầu tiên lịch sử La Liga đạt 20+/20+!'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 21, 'Kỷ lục 21 kiến tạo trong 1 mùa La Liga!') },
        { s: '2018–19', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 36, 'Chiếc Giày Vàng châu Âu thứ 6'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 13, 'Đồng dẫn đầu kiến tạo La Liga') },
        { s: '2017–18', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 34, 'Pichichi thứ 5 · Vô địch La Liga'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 12, 'Đồng Vua kiến tạo cùng Luis Suárez (12)') },
        { s: '2015–16', scorer: p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'FC Barcelona', 40, '40 bàn + 16 kiến tạo — phá thế song mã Messi–CR7'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 16, 'Đồng Vua kiến tạo cùng Luis Suárez (16)') },
        { s: '2014–15', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 48, '48 bàn — kỷ lục cá nhân tại La Liga · Chiếc Giày Vàng thứ 4'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 18, 'Cú ăn ba 2014–15 cùng tam tấu MSN') },
        { s: '2013–14', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 31, 'Pichichi thứ 2 · La Décima cùng Real Madrid'), assister: p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Real Madrid', 17, '17 kiến tạo — MVP chung kết UCL 2014') },
        { s: '2011–12', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 50, 'KỶ LỤC BẤT TỬ CHÂU ÂU: 50 bàn trong 1 mùa La Liga!'), assister: p('mesut-ozil', 'Mesut Özil', 'GER', 'Đức', 'Real Madrid', 17, 'Đưa Real Madrid vô địch kỷ lục 100 điểm') },
        { s: '2010–11', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 40, 'Người đầu tiên chạm mốc 40 bàn La Liga hiện đại'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 18, 'Vua kiến tạo đưa Barca vô địch La Liga & UCL') },
        { s: '2008–09', scorer: p('forlan', 'Diego Forlán', 'URU', 'Uruguay', 'Atlético Madrid', 32, 'Pichichi & Chiếc Giày Vàng châu Âu thứ 2'), assister: p('xavi', 'Xavi Hernández', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 20, '20 kiến tạo · Cú ăn sáu lịch sử 2009!') },
        { s: '2006–07', scorer: p('ruud-van-nistelrooy', 'Ruud van Nistelrooy', 'NED', 'Hà Lan', 'Real Madrid', 25, 'Pichichi ngay mùa đầu tới Bernabéu'), assister: p('villa', 'David Villa', 'ESP', 'Tây Ban Nha', 'Valencia CF', 12, 'Toàn diện cả ghi bàn lẫn kiến tạo') },
        { s: '2005–06', scorer: p('etoo', 'Samuel Eto\'o', 'CMR', 'Cameroon', 'FC Barcelona', 26, 'Pichichi & ghi bàn chung kết UCL 2006'), assister: p('ronaldinho', 'Ronaldinho', 'BRA', 'Brazil', 'FC Barcelona', 14, 'Ảo thuật gia đỉnh cao thế giới') },
        { s: '2003–04', scorer: p('ronaldo-r9', 'Ronaldo Nazário', 'BRA', 'Brazil', 'Real Madrid', 24, 'Pichichi thứ 2 trong màu áo Real Madrid'), assister: p('ronaldinho', 'Ronaldinho', 'BRA', 'Brazil', 'FC Barcelona', 11, 'Mùa ra mắt mê hoặc tại Camp Nou') },
        { s: '2002–03', scorer: p('roy-makaay', 'Roy Makaay', 'NED', 'Hà Lan', 'Deportivo La Coruña', 29, 'Pichichi & Chiếc Giày Vàng châu Âu 2003'), assister: p('zidane', 'Zinedine Zidane', 'FRA', 'Pháp', 'Real Madrid', 12, 'Galácticos vô địch La Liga') },
        { s: '2000–01', scorer: p('raul', 'Raúl González', 'ESP', 'Tây Ban Nha', 'Real Madrid', 24, 'Pichichi thứ 2 · Chúa nhẫn Bernabéu'), assister: p('figo', 'Luís Figo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 17, '17 kiến tạo ngay mùa đầu tiên tại Real Madrid') },
        { s: '1996–97', scorer: p('ronaldo-r9', 'Ronaldo Nazário', 'BRA', 'Brazil', 'FC Barcelona', 34, '34 bàn/37 trận ở tuổi 20 · Chiếc Giày Vàng châu Âu'), assister: p('figo', 'Luís Figo', 'POR', 'Bồ Đào Nha', 'FC Barcelona', 14, 'Cặp đôi vàng của Barca 1996–97') },
        { s: '1993–94', scorer: p('romario', 'Romário', 'BRA', 'Brazil', 'FC Barcelona', 30, 'Hứa ghi 30 bàn và ghi đúng 30 bàn đưa Dream Team vô địch!'), assister: p('stoichkov', 'Hristo Stoichkov', 'BUL', 'Bulgaria', 'FC Barcelona', 12, 'Quả Bóng Vàng 1994') },
        { s: '1989–90', scorer: p('hugo-sanchez', 'Hugo Sánchez', 'MEX', 'Mexico', 'Real Madrid', 38, '38 bàn đều bằng chạm một · 5× Pichichi'), assister: p('michel-gonzalez', 'Míchel González', 'ESP', 'Tây Ban Nha', 'Real Madrid', 16, 'Top 2 kiến tạo lịch sử La Liga (147)') }
      ]
    },

    // ---------- 10. UEFA CHAMPIONS LEAGUE (LIVE 2026/27 + 1992/93–2025/26) ----------
    {
      id: 'ucl',
      group: 'club',
      name: 'UEFA Champions League',
      short: 'Champions League',
      icon: '⭐',
      badge: 'LIVE 26/27 + 1992–2026',
      desc: 'Bảng xếp hạng Vua phá lưới & Vua kiến tạo UEFA Champions League mùa 2026/27 (sau lượt 6 League Phase · 12/2026) cùng lịch sử Cúp C1 châu Âu.',
      liveSeason: '2026–27 (Live 14/12/2026)',
      liveScorers: [
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Real Madrid', 8, 'Dẫn đầu Vua phá lưới UCL 26/27 · Cán mốc 74 bàn lịch sử UCL!'),
        p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Manchester City', 6, '64 bàn lịch sử Champions League · Hiệu suất >1,0 bàn/trận'),
        p('donyell-malen', 'Donyell Malen', 'NED', 'Hà Lan', 'AS Roma', 5, 'Bùng nổ trên cả Serie A lẫn Champions League'),
        p('serhou-guirassy', 'Serhou Guirassy', 'GUI', 'Guinea', 'Borussia Dortmund', 5, 'Sát thủ quen mặt tại đấu trường Cúp C1'),
        p('raphinha', 'Raphinha', 'BRA', 'Brazil', 'FC Barcelona', 5, 'Tiếp nối phong độ rực cháy tại Camp Nou')
      ],
      liveAssisters: [
        p('nico-paz', 'Nico Paz', 'ARG', 'Argentina', 'Como 1907', 5, 'Dẫn đầu Vua kiến tạo Champions League 26/27 (5 kiến tạo)!'),
        p('lamine-yamal', 'Lamine Yamal', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 4, 'Bùng nổ kiến tạo trên cả La Liga & UCL'),
        p('arda-guler', 'Arda Güler', 'TUR', 'Thổ Nhĩ Kỳ', 'Real Madrid', 4, 'Nhạc trưởng kiến tạo cho Kylian Mbappé'),
        p('brahim-diaz', 'Brahim Díaz', 'MAR', 'Morocco', 'Real Madrid', 4, 'Ngòi nổ sáng tạo hàng đầu của Real Madrid'),
        p('florian-thauvin', 'Florian Thauvin', 'FRA', 'Pháp', 'RC Lens', 3, 'Đầu tàu kinh nghiệm của RC Lens tại Cúp C1')
      ],
      seasons: [
        { s: '2025–26', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Real Madrid', 15, '15 bàn — Vua phá lưới UEFA Champions League 2025–26!'), assister: p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'Bayern Munich', 6, 'Đồng Vua kiến tạo UCL 2025–26 (6 kiến tạo, cùng Achraf Hakimi)') },
        { s: '2024–25', scorer: p('raphinha', 'Raphinha', 'BRA', 'Brazil', 'FC Barcelona', 13, 'Đồng Vua phá lưới cùng Serhou Guirassy (13 bàn)'), assister: p('raphinha', 'Raphinha', 'BRA', 'Brazil', 'FC Barcelona', 8, '21 lần đóng góp bàn thắng — ngang kỷ lục của CR7!') },
        { s: '2023–24', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Bayern Munich', 8, 'Đồng Vua phá lưới cùng Kylian Mbappé (8 bàn)'), assister: p('jude-bellingham', 'Jude Bellingham', 'ENG', 'Anh', 'Real Madrid', 5, 'Đồng Vua kiến tạo cùng Sabitzer & Vinícius · Vô địch UCL 2024') },
        { s: '2022–23', scorer: p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Manchester City', 12, 'Cú ăn ba 2023 · Vua phá lưới UCL thứ 2'), assister: p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Manchester City', 7, 'Vua kiến tạo đưa Man City lần đầu vô địch châu Âu') },
        { s: '2021–22', scorer: p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Real Madrid', 15, '10 bàn vòng knock-out huyền thoại · Quả Bóng Vàng 2022'), assister: p('bruno-fernandes', 'Bruno Fernandes', 'POR', 'Bồ Đào Nha', 'Manchester United', 7, 'Vua kiến tạo UCL 2021–22 (7 kiến tạo)') },
        { s: '2020–21', scorer: p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Borussia Dortmund', 10, 'Vua phá lưới trẻ nhất lịch sử UCL (20 tuổi)'), assister: p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Paris Saint-Germain', 5, 'Top 2 kiến tạo lịch sử UCL (Cuadrado 6 mùa này)') },
        { s: '2019–20', scorer: p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Bayern Munich', 15, 'Cú ăn ba toàn thắng 11/11 trận cùng Bayern'), assister: p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Paris Saint-Germain', 6, 'Đồng Vua kiến tạo cùng Lewandowski (6)') },
        { s: '2018–19', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 12, 'Vua phá lưới UCL lần thứ 6'), assister: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Paris Saint-Germain', 5, 'Đồng dẫn đầu kiến tạo cùng Jordi Alba & Leroy Sané') },
        { s: '2017–18', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 15, '6 mùa liên tiếp Vua phá lưới UCL · 3 lần vô địch liên tiếp'), assister: p('james-milner', 'James Milner', 'ENG', 'Anh', 'Liverpool', 9, 'KỶ LỤC MỌI THỜI ĐẠI: 9 kiến tạo trong 1 mùa UCL!') },
        { s: '2016–17', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 12, '10 bàn từ Tứ kết đến Chung kết (cú đúp hạ Juventus)'), assister: p('neymar', 'Neymar', 'BRA', 'Brazil', 'FC Barcelona', 8, '8 kiến tạo — màn lội ngược dòng 6–1 PSG lịch sử') },
        { s: '2015–16', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 16, '16 bàn thắng đưa Real giành Undécima'), assister: p('neymar', 'Neymar', 'BRA', 'Brazil', 'FC Barcelona', 4, 'Đồng dẫn đầu kiến tạo cùng Alexis Sánchez & Coman (5)') },
        { s: '2014–15', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 10, 'Đồng Vua phá lưới cùng Neymar & Cristiano Ronaldo (10 bàn)'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 6, 'Đoạt cả Vua phá lưới & Vua kiến tạo · Cú ăn ba 2015') },
        { s: '2013–14', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 17, 'KỶ LỤC BẤT TỬ: 17 bàn trong 1 mùa Champions League!'), assister: p('rooney', 'Wayne Rooney', 'ENG', 'Anh', 'Manchester United', 8, '8 kiến tạo tại đấu trường châu Âu') },
        { s: '2011–12', scorer: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 14, '4 mùa liên tiếp Vua phá lưới UCL · Ghi 5 bàn 1 trận gặp Leverkusen'), assister: p('kaka', 'Kaká', 'BRA', 'Brazil', 'Real Madrid', 5, 'Đồng Vua kiến tạo cùng Benzema, Ribéry & Gaitán (5)') },
        { s: '2007–08', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Manchester United', 8, 'Ghi bàn chung kết Moscow · Lần đầu vô địch UCL'), assister: p('rooney', 'Wayne Rooney', 'ENG', 'Anh', 'Manchester United', 5, 'Bộ ba Ronaldo – Rooney – Tevez') },
        { s: '2006–07', scorer: p('kaka', 'Kaká', 'BRA', 'Brazil', 'AC Milan', 10, 'Màn độc diễn vĩ đại nhất UCL · Quả Bóng Vàng 2007'), assister: p('giggs', 'Ryan Giggs', 'WAL', 'Xứ Wales', 'Manchester United', 7, 'Vua kiến tạo UCL 2006–07') },
        { s: '2005–06', scorer: p('shevchenko', 'Andriy Shevchenko', 'UKR', 'Ukraine', 'AC Milan', 9, 'Vua phá lưới UCL lần thứ 2'), assister: p('ronaldinho', 'Ronaldinho', 'BRA', 'Brazil', 'FC Barcelona', 5, 'MVP giải · Đưa Barca lên ngôi tại Paris') },
        { s: '2002–03', scorer: p('ruud-van-nistelrooy', 'Ruud van Nistelrooy', 'NED', 'Hà Lan', 'Manchester United', 12, '3 lần Vua phá lưới UCL (2002, 2003, 2005)'), assister: p('figo', 'Luís Figo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 6, 'Đồng dẫn đầu kiến tạo cùng Pablo Aimar') },
        { s: '2000–01', scorer: p('raul', 'Raúl González', 'ESP', 'Tây Ban Nha', 'Real Madrid', 7, '2 mùa liên tiếp Vua phá lưới UCL (2000, 2001)'), assister: p('figo', 'Luís Figo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 7, 'Đệ nhất chân chuyền châu Âu') },
        { s: '1997–98', scorer: p('del-piero', 'Alessandro Del Piero', 'ITA', 'Ý', 'Juventus', 10, '10 bàn ở tuổi 23 đưa Juventus vào chung kết'), assister: p('zidane', 'Zinedine Zidane', 'FRA', 'Pháp', 'Juventus', 5, 'Nhạc trưởng hàng đầu thế giới') }
      ]
    },

    // ---------- 11. SERIE A (LIVE 2026/27 + 1992/93–2025/26) ----------
    {
      id: 'seriea',
      group: 'club',
      name: 'Serie A (Ý)',
      short: 'Serie A',
      icon: '🇮🇹',
      badge: 'LIVE 26/27 + 1992–2026',
      desc: 'Bảng xếp hạng Capocannoniere (Vua phá lưới) & Vua kiến tạo Serie A mùa 2026/27 (cập nhật 12/2026 — vòng 15) cùng lịch sử huyền thoại nước Ý.',
      liveSeason: '2026–27 (Live 14/12/2026)',
      liveScorers: [
        p('donyell-malen', 'Donyell Malen', 'NED', 'Hà Lan', 'AS Roma', 14, 'Dẫn đầu tuyệt đối Capocannoniere Serie A 26/27 (14 bàn)!'),
        p('marcus-thuram', 'Marcus Thuram', 'FRA', 'Pháp', 'Inter Milan', 9, 'Chân sút số 1 của Inter Milan tại Serie A 26/27'),
        p('lautaro-martinez', 'Lautaro Martínez', 'ARG', 'Argentina', 'Inter Milan', 7, 'ĐKVĐ Capocannoniere 2025–26 · Đội trưởng Inter'),
        p('christian-pulisic', 'Christian Pulisic', 'USA', 'Hoa Kỳ', 'AC Milan', 7, 'Trụ cột hàng công Rossoneri')
      ],
      liveAssisters: [
        p('mattia-zaccagni', 'Mattia Zaccagni', 'ITA', 'Ý', 'SS Lazio', 7, 'Đồng dẫn đầu Vua kiến tạo Serie A 26/27 (7 kiến tạo)'),
        p('nicola-zalewski', 'Nicola Zalewski', 'POL', 'Ba Lan', 'Atalanta', 7, 'Đồng dẫn đầu Vua kiến tạo Serie A 26/27 (7 kiến tạo)'),
        p('adrien-rabiot', 'Adrien Rabiot', 'FRA', 'Pháp', 'AC Milan', 6, 'Nhạc trưởng tuyến giữa AC Milan (6 kiến tạo)'),
        p('nico-paz', 'Nico Paz', 'ARG', 'Argentina', 'Como 1907', 5, 'Nhạc trưởng kèo trái hiện tượng của Como')
      ],
      seasons: [
        { s: '2025–26', scorer: p('lautaro-martinez', 'Lautaro Martínez', 'ARG', 'Argentina', 'Inter Milan', 17, 'Capocannoniere lần thứ 2 của El Toro (17 bàn)'), assister: p('nico-paz', 'Nico Paz', 'ARG', 'Argentina', 'Como 1907', 10, 'Đồng dẫn đầu kiến tạo Serie A 2025–26') },
        { s: '2024–25', scorer: p('mateo-retegui', 'Mateo Retegui', 'ITA', 'Ý', 'Atalanta', 25, 'Capocannoniere Serie A 2024–25 (25 bàn)'), assister: p('romelu-lukaku', 'Romelu Lukaku', 'BEL', 'Bỉ', 'Napoli', 10, 'Vua kiến tạo đưa Napoli vô địch Scudetto 2025') },
        { s: '2023–24', scorer: p('lautaro-martinez', 'Lautaro Martínez', 'ARG', 'Argentina', 'Inter Milan', 24, 'Capocannoniere & MVP Serie A · Ngôi sao thứ 2 cho Inter'), assister: p('paulo-dybala', 'Paulo Dybala', 'ARG', 'Argentina', 'AS Roma', 9, 'Đồng dẫn đầu kiến tạo cùng Rafael Leão & Pulisic') },
        { s: '2022–23', scorer: p('victor-osimhen', 'Victor Osimhen', 'NGA', 'Nigeria', 'Napoli', 26, 'Cầu thủ châu Phi đầu tiên đoạt Capocannoniere · Scudetto lịch sử'), assister: p('victor-osimhen', 'Victor Osimhen', 'NGA', 'Nigeria', 'Napoli', 4, 'Khvicha Kvaratskhelia 10 kiến tạo · Cặp đôi vàng Napoli') },
        { s: '2021–22', scorer: p('ciro-immobile', 'Ciro Immobile', 'ITA', 'Ý', 'Lazio', 27, 'Capocannoniere thứ 4 trong sự nghiệp'), assister: p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'AC Milan', 3, 'Domenico Berardi 14 kiến tạo · Milan vô địch Scudetto') },
        { s: '2020–21', scorer: p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Juventus', 29, 'Cầu thủ đầu tiên Vua phá lưới cả EPL, La Liga & Serie A!'), assister: p('romelu-lukaku', 'Romelu Lukaku', 'BEL', 'Bỉ', 'Inter Milan', 11, 'MVP Serie A · 24 bàn + 11 kiến tạo (Malinovskyi 12)') },
        { s: '2019–20', scorer: p('ciro-immobile', 'Ciro Immobile', 'ITA', 'Ý', 'Lazio', 36, 'San bằng kỷ lục 36 bàn Serie A · Chiếc Giày Vàng châu Âu'), assister: p('paulo-dybala', 'Paulo Dybala', 'ARG', 'Argentina', 'Juventus', 11, 'MVP Serie A 2019–20 (Papu Gómez 16 kiến tạo)') },
        { s: '2015–16', scorer: p('gonzalo-higuain', 'Gonzalo Higuaín', 'ARG', 'Argentina', 'Napoli', 36, 'Phá kỷ lục 36 bàn tồn tại 66 năm tại Serie A!'), assister: p('paul-pogba', 'Paul Pogba', 'FRA', 'Pháp', 'Juventus', 12, 'Đồng Vua kiến tạo Serie A cùng Miralem Pjanić (12)') },
        { s: '2012–13', scorer: p('edinson-cavani', 'Edinson Cavani', 'URU', 'Uruguay', 'Napoli', 29, '29 bàn thắng bùng nổ cho Napoli'), assister: p('marek-hamsik', 'Marek Hamšík', 'SVK', 'Slovakia', 'Napoli', 14, 'Vua kiến tạo Serie A 2012–13') },
        { s: '2011–12', scorer: p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'AC Milan', 28, 'Capocannoniere thứ 2 (đã từng thắng cùng Inter 2009)'), assister: p('pirlo', 'Andrea Pirlo', 'ITA', 'Ý', 'Juventus', 13, 'Vua kiến tạo đưa Juventus vô địch bất bại 38 trận!') },
        { s: '2010–11', scorer: p('antonio-di-natale', 'Antonio Di Natale', 'ITA', 'Ý', 'Udinese', 28, '2 mùa liên tiếp Capocannoniere (2010: 29, 2011: 28)'), assister: p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'AC Milan', 11, 'Đưa AC Milan vô địch Scudetto 2011') },
        { s: '2007–08', scorer: p('del-piero', 'Alessandro Del Piero', 'ITA', 'Ý', 'Juventus', 21, 'Capocannoniere ngay mùa đầu Juve trở lại Serie A'), assister: p('del-piero', 'Alessandro Del Piero', 'ITA', 'Ý', 'Juventus', 9, 'Thủ lĩnh vĩ đại của Lão Bà') },
        { s: '2006–07', scorer: p('totti', 'Francesco Totti', 'ITA', 'Ý', 'AS Roma', 26, 'Capocannoniere & Chiếc Giày Vàng châu Âu'), assister: p('totti', 'Francesco Totti', 'ITA', 'Ý', 'AS Roma', 10, 'Kỷ lục 139 kiến tạo mọi thời đại Serie A') },
        { s: '2005–06', scorer: p('luca-toni', 'Luca Toni', 'ITA', 'Ý', 'Fiorentina', 31, 'Người đầu tiên vượt mốc 30 bàn Serie A sau 47 năm · Chiếc Giày Vàng châu Âu'), assister: p('kaka', 'Kaká', 'BRA', 'Brazil', 'AC Milan', 10, 'Nhạc trưởng rực sáng nhất Serie A') },
        { s: '2003–04', scorer: p('shevchenko', 'Andriy Shevchenko', 'UKR', 'Ukraine', 'AC Milan', 24, 'Capocannoniere thứ 2 · Quả Bóng Vàng 2004'), assister: p('kaka', 'Kaká', 'BRA', 'Brazil', 'AC Milan', 10, 'Cầu thủ xuất sắc nhất Serie A ngay mùa ra mắt') },
        { s: '2001–02', scorer: p('david-trezeguet', 'David Trezeguet', 'FRA', 'Pháp', 'Juventus', 24, 'Capocannoniere & MVP Serie A 2002'), assister: p('del-piero', 'Alessandro Del Piero', 'ITA', 'Ý', 'Juventus', 12, 'Cặp song sát Del Piero – Trezeguet vô địch Scudetto') },
        { s: '1994–95', scorer: p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'Fiorentina', 26, 'Ghi bàn 11 trận mở màn liên tiếp kỷ lục Serie A'), assister: p('roberto-baggio', 'Roberto Baggio', 'ITA', 'Ý', 'Juventus', 10, 'Vô địch Scudetto 1995') },
        { s: '1991–92', scorer: p('van-basten', 'Marco van Basten', 'NED', 'Hà Lan', 'AC Milan', 25, 'Capocannoniere thứ 2 · Quả Bóng Vàng thứ 3 · Milan bất bại'), assister: p('gullit', 'Ruud Gullit', 'NED', 'Hà Lan', 'AC Milan', 10, 'Bộ ba Hà Lan bay thống trị nước Ý') }
      ]
    },

    // ---------- 12. BUNDESLIGA (LIVE 2026/27 + 1992/93–2025/26) ----------
    {
      id: 'bundesliga',
      group: 'club',
      name: 'Bundesliga (Đức)',
      short: 'Bundesliga',
      icon: '🇩🇪',
      badge: 'LIVE 26/27 + 1992–2026',
      desc: 'Bảng xếp hạng Torjägerkanone (Vua phá lưới) & Vua kiến tạo Bundesliga mùa 2026/27 (vòng 14 · 12/2026) cùng lịch sử Gerd Müller, Lewandowski & Harry Kane.',
      liveSeason: '2026–27 (Live 14/12/2026)',
      liveScorers: [
        p('patrik-schick', 'Patrik Schick', 'CZE', 'CH Séc', 'Bayer Leverkusen', 13, 'Dẫn đầu Torjägerkanone Bundesliga 26/27 (13 bàn · 14/12/2026)'),
        p('niclas-fullkrug', 'Niclas Füllkrug', 'GER', 'Đức', 'Werder Bremen', 11, 'Trở lại Bremen bùng nổ đứng thứ 2 giải đấu (11 bàn)'),
        p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'Bayern Munich', 7, 'Ngôi sao hàng công sáng nhất Bayern đầu mùa 26/27'),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'Bayern Munich', 6, 'Đóng góp 6 bàn + 8 kiến tạo (dẫn đầu kiến tạo Bundesliga!)')
      ],
      liveAssisters: [
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'Bayern Munich', 8, 'Dẫn đầu Vua kiến tạo Bundesliga 26/27 (8 kiến tạo · 14/12/2026)!'),
        p('antonio-nusa', 'Antonio Nusa', 'NOR', 'Na Uy', 'RB Leipzig', 7, 'Đứng thứ 2 kiến tạo Bundesliga ở tuổi 21 (7 kiến tạo)'),
        p('joshua-kimmich', 'Joshua Kimmich', 'GER', 'Đức', 'Bayern Munich', 5, 'Nhạc trưởng tuyến giữa Bayern Munich'),
        p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'Bayern Munich', 4, 'Song tấu sáng tạo cùng Harry Kane')
      ],
      seasons: [
        { s: '2025–26', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Bayern Munich', 36, 'Torjägerkanone lần thứ 3 liên tiếp (36 bàn) · Quả Bóng Vàng 2026!'), assister: p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'Bayern Munich', 17, 'Vua kiến tạo Bundesliga 2025–26') },
        { s: '2024–25', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Bayern Munich', 26, 'Lần đầu nâng Đĩa Bạc Bundesliga cùng khẩu Pháo Vua phá lưới thứ 2'), assister: p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'Bayern Munich', 15, 'Tân binh hay nhất mùa · Dẫn đầu kiến tạo cùng Florian Wirtz') },
        { s: '2023–24', scorer: p('kane', 'Harry Kane', 'ENG', 'Anh', 'Bayern Munich', 36, '36 bàn ngay mùa ra mắt · Chiếc Giày Vàng châu Âu'), assister: p('florian-wirtz', 'Florian Wirtz', 'GER', 'Đức', 'Bayer Leverkusen', 11, 'MVP Bundesliga bất bại (Grimaldo 13 kiến tạo)') },
        { s: '2021–22', scorer: p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Bayern Munich', 35, 'Lập kỷ lục 7× Vua phá lưới Bundesliga (5 mùa liên tiếp, ngang Gerd Müller)!'), assister: p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich', 18, '3 mùa liên tiếp Vua kiến tạo Bundesliga') },
        { s: '2020–21', scorer: p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Bayern Munich', 41, 'KỶ LỤC BẤT TỬ: 41 bàn — phá kỷ lục 49 năm của Gerd Müller!'), assister: p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich', 18, 'Vua kiến tạo mọi thời đại Bundesliga (211)') },
        { s: '2019–20', scorer: p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Bayern Munich', 34, 'Cú ăn sáu lịch sử cùng Bayern Munich'), assister: p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich', 21, 'KỶ LỤC BUNDESLIGA: 21 kiến tạo trong 1 mùa!') },
        { s: '2016–17', scorer: p('pierre-emerick-aubameyang', 'Pierre-Emerick Aubameyang', 'GAB', 'Gabon', 'Borussia Dortmund', 31, 'Vượt mặt Lewandowski để giành Torjägerkanone'), assister: p('dembele', 'Ousmane Dembélé', 'FRA', 'Pháp', 'Borussia Dortmund', 12, 'Tân binh xuất sắc nhất Bundesliga (Emil Forsberg 19)') },
        { s: '2014–15', scorer: p('robben', 'Arjen Robben', 'NED', 'Hà Lan', 'Bayern Munich', 17, '17 bàn chỉ sau 21 trận (Alex Meier 19 bàn VPL)'), assister: p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'VfL Wolfsburg', 21, 'Kỷ lục 21 kiến tạo · Cầu thủ xuất sắc nhất nước Đức 2015') },
        { s: '2012–13', scorer: p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Borussia Dortmund', 24, '4 bàn vào lưới Real Madrid ở bán kết UCL (Kießling 25 bàn VPL)'), assister: p('franck-ribery', 'Franck Ribéry', 'FRA', 'Pháp', 'Bayern Munich', 15, 'Vua kiến tạo · Cầu thủ xuất sắc nhất châu Âu 2013') },
        { s: '2009–10', scorer: p('robben', 'Arjen Robben', 'NED', 'Hà Lan', 'Bayern Munich', 16, 'Cầu thủ xuất sắc nhất nước Đức (Edin Džeko 22 bàn VPL)'), assister: p('mesut-ozil', 'Mesut Özil', 'GER', 'Đức', 'Werder Bremen', 14, 'Vua kiến tạo Bundesliga 2009–10 ở tuổi 21') },
        { s: '2007–08', scorer: p('luca-toni', 'Luca Toni', 'ITA', 'Ý', 'Bayern Munich', 24, 'Vua phá lưới ngay mùa đầu tiên tới Đức'), assister: p('franck-ribery', 'Franck Ribéry', 'FRA', 'Pháp', 'Bayern Munich', 11, 'Cầu thủ xuất sắc nhất nước Đức 2008') },
        { s: '2005–06', scorer: p('klose', 'Miroslav Klose', 'GER', 'Đức', 'Werder Bremen', 25, '25 bàn + 14 kiến tạo — Cú đúp Vua phá lưới & Vua kiến tạo!'), assister: p('klose', 'Miroslav Klose', 'GER', 'Đức', 'Werder Bremen', 14, 'Cầu thủ xuất sắc nhất nước Đức 2006') },
        { s: '1971–72', scorer: p('gerd-muller', 'Gerd Müller', 'GER', 'Tây Đức', 'Bayern Munich', 40, 'Kỷ lục 40 bàn đứng vững suốt 49 năm · 7× Vua phá lưới'), assister: p('beckenbauer', 'Franz Beckenbauer', 'GER', 'Tây Đức', 'Bayern Munich', 10, 'Quả Bóng Vàng 1972') }
      ]
    },

    // ---------- 13. LIGUE 1 (LIVE 2026/27 + 2000/01–2025/26) ----------
    {
      id: 'ligue1',
      group: 'club',
      name: 'Ligue 1 (Pháp)',
      short: 'Ligue 1',
      icon: '🇫🇷',
      badge: 'LIVE 26/27 + 1970–2026',
      desc: 'Bảng xếp hạng Vua phá lưới & Vua kiến tạo Ligue 1 mùa 2026/27 (vòng 15 · 12/2026) cùng lịch sử Delio Onnis, Ibrahimović, Cavani, Mbappé & Ousmane Dembélé.',
      liveSeason: '2026–27 (Live 14/12/2026)',
      liveScorers: [
        p('esteban-lepaul', 'Estéban Lepaul', 'FRA', 'Pháp', 'Stade Rennais', 12, 'ĐKVĐ Vua phá lưới 25/26 tiếp tục dẫn đầu Ligue 1 26/27 (12 bàn)!'),
        p('amine-gouiri', 'Amine Gouiri', 'ALG', 'Algeria', 'Olympique de Marseille', 11, 'Đứng thứ 2 cuộc đua ghi bàn Ligue 1 (11 bàn)'),
        p('elye-wahi', 'Elye Wahi', 'FRA', 'Pháp', 'OGC Nice', 9, 'Chủ công trẻ bùng nổ của OGC Nice (9 bàn)'),
        p('mason-greenwood', 'Mason Greenwood', 'ENG', 'Anh', 'Olympique de Marseille', 6, 'Đối tác săn bàn ăn ý của Gouiri tại OM')
      ],
      liveAssisters: [
        p('florian-thauvin', 'Florian Thauvin', 'FRA', 'Pháp', 'RC Lens', 9, 'Độc chiếm ngôi đầu Vua kiến tạo Ligue 1 26/27 (9 kiến tạo)!'),
        p('amine-gouiri', 'Amine Gouiri', 'ALG', 'Algeria', 'Olympique de Marseille', 4, '11 bàn + 4 kiến tạo — 15 G+A tại Ligue 1'),
        p('desire-doue', 'Désiré Doué', 'FRA', 'Pháp', 'Paris Saint-Germain', 4, 'Ngôi sao trẻ hàng đầu PSG'),
        p('bradley-barcola', 'Bradley Barcola', 'FRA', 'Pháp', 'Paris Saint-Germain', 4, 'Cánh trái tốc độ của PSG')
      ],
      seasons: [
        { s: '2025–26', scorer: p('esteban-lepaul', 'Estéban Lepaul', 'FRA', 'Pháp', 'Angers SCO', 21, 'Hiện tượng lớn nhất Ligue 1 2025–26 (21 bàn thắng)'), assister: p('adrien-thomasson', 'Adrien Thomasson', 'FRA', 'Pháp', 'RC Lens', 9, 'Vua kiến tạo Ligue 1 2025–26 (9 kiến tạo)') },
        { s: '2024–25', scorer: p('dembele', 'Ousmane Dembélé', 'FRA', 'Pháp', 'Paris Saint-Germain', 21, 'Vua phá lưới (21 bàn, ngang Greenwood) · Quả Bóng Vàng 2025!'), assister: p('bradley-barcola', 'Bradley Barcola', 'FRA', 'Pháp', 'Paris Saint-Germain', 10, 'Góp công lớn giúp PSG vô địch Ligue 1 & UCL 2025') },
        { s: '2023–24', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Paris Saint-Germain', 27, 'KỶ LỤC 6 MÙA LIÊN TIẾP Vua phá lưới Ligue 1 (2019–2024)!'), assister: p('dembele', 'Ousmane Dembélé', 'FRA', 'Pháp', 'Paris Saint-Germain', 8, 'Đồng dẫn đầu kiến tạo Ligue 1 (cùng Aubameyang & Del Castillo)') },
        { s: '2022–23', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Paris Saint-Germain', 29, 'Hơn Alexandre Lacazette (27 bàn) trong cuộc đua kịch tính'), assister: p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'Paris Saint-Germain', 16, 'Vua kiến tạo Ligue 1 · 16 bàn + 16 kiến tạo') },
        { s: '2021–22', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Paris Saint-Germain', 28, 'Cầu thủ đầu tiên lịch sử Ligue 1 đoạt CẢ Vua phá lưới & Vua kiến tạo!'), assister: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Paris Saint-Germain', 17, '28 bàn + 17 kiến tạo siêu hạng') },
        { s: '2019–20', scorer: p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Paris Saint-Germain', 18, 'Vua phá lưới thứ 2 liên tiếp'), assister: p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Paris Saint-Germain', 14, 'Lần thứ 2 đoạt Vua kiến tạo Ligue 1') },
        { s: '2017–18', scorer: p('edinson-cavani', 'Edinson Cavani', 'URU', 'Uruguay', 'Paris Saint-Germain', 28, '2 mùa liên tiếp Vua phá lưới Ligue 1 (2017: 35, 2018: 28)'), assister: p('neymar', 'Neymar', 'BRA', 'Brazil', 'Paris Saint-Germain', 13, 'MVP Ligue 1 ngay mùa đầu tiên tại Paris') },
        { s: '2015–16', scorer: p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'Paris Saint-Germain', 38, '38 bàn — kỷ lục PSG thời điểm đó · 3× Vua phá lưới Ligue 1'), assister: p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Paris Saint-Germain', 18, 'KỶ LỤC LIGUE 1: 18 kiến tạo ngay mùa ra mắt PSG!') },
        { s: '2014–15', scorer: p('alexandre-lacazette', 'Alexandre Lacazette', 'FRA', 'Pháp', 'Olympique Lyonnais', 27, 'Vua phá lưới & MVP Ligue 1 cùng Lyon'), assister: p('dimitri-payet', 'Dimitri Payet', 'FRA', 'Pháp', 'Olympique de Marseille', 16, 'Vua kiến tạo mọi thời đại Ligue 1 (115)') },
        { s: '2011–12', scorer: p('giroud', 'Olivier Giroud', 'FRA', 'Pháp', 'Montpellier', 21, 'Đưa Montpellier làm nên cổ tích vô địch Ligue 1'), assister: p('eden-hazard', 'Eden Hazard', 'BEL', 'Bỉ', 'Lille OSC', 16, '20 bàn + 16 kiến tạo · 2× MVP Ligue 1 liên tiếp') },
        { s: '2007–08', scorer: p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Olympique Lyonnais', 20, 'Vua phá lưới & MVP Ligue 1 ở tuổi 20'), assister: p('juninho-pernambucano', 'Juninho Pernambucano', 'BRA', 'Brazil', 'Olympique Lyonnais', 11, 'Chức vô địch Ligue 1 thứ 7 liên tiếp của Lyon') },
        { s: '1979–80', scorer: p('delio-onnis', 'Delio Onnis', 'ARG', 'Argentina', 'AS Monaco', 21, 'Kỷ lục 5× Vua phá lưới & 299 bàn mọi thời đại Ligue 1'), assister: p('platini', 'Michel Platini', 'FRA', 'Pháp', 'Saint-Étienne', 12, 'Nhạc trưởng số 1 nước Pháp') }
      ]
    },

    // ---------- 14. AFC CHAMPIONS LEAGUE ELITE & COPA LIBERTADORES ----------
    {
      id: 'acl_lib',
      group: 'club',
      name: 'ACL Elite & Copa Libertadores',
      short: 'ACL & Libertadores',
      icon: '🌏',
      badge: '2019–2026/27',
      desc: 'Những chân sút & chân chuyền thống trị 2 đấu trường cấp CLB danh giá nhất châu Á (AFC Champions League Elite) và Nam Mỹ (Copa Libertadores).',
      liveSeason: '2026–27 (Live 14/12/2026)',
      liveScorers: [
        p('julian-quinones', 'Julián Quiñones', 'MEX', 'Mexico', 'Al-Qadsiah', 7, 'ACL Elite 26/27 · Top 2 ghi bàn châu Á (14/12/2026)'),
        p('ollie-watkins', 'Ollie Watkins', 'ENG', 'Anh', 'Al-Hilal', 5, 'ACL Elite 26/27 · Tân binh bùng nổ của Al-Hilal'),
        p('salem-al-dawsari', 'Salem Al-Dawsari', 'KSA', 'Ả Rập Xê Út', 'Al-Hilal', 4, 'ACL Elite 26/27 · Ngôi sao số 1 châu Á'),
        p('gabriel-barbosa', 'Gabriel Barbosa', 'BRA', 'Brazil', 'Cruzeiro', 6, 'Copa Libertadores 2026 · Kỷ lục gia Brazil')
      ],
      liveAssisters: [
        p('riyad-mahrez', 'Riyad Mahrez', 'ALG', 'Algeria', 'Al-Shamal / Al-Ahli', 4, 'ACL Elite 26/27 · Chân chuyền đẳng cấp hàng đầu châu Á'),
        p('salem-al-dawsari', 'Salem Al-Dawsari', 'KSA', 'Ả Rập Xê Út', 'Al-Hilal', 3, 'ACL Elite 26/27 · Toàn diện hàng đầu'),
        p('akram-afif', 'Akram Afif', 'QAT', 'Qatar', 'Al-Sadd', 3, 'ACL Elite 26/27 · Nhạc trưởng Qatar')
      ],
      seasons: [
        { s: 'ACL 2025–26', scorer: p('aleksandar-mitrovic', 'Aleksandar Mitrović', 'SRB', 'Serbia', 'Al-Hilal', 11, 'Vua phá lưới ACL Elite 2025–26'), assister: p('riyad-mahrez', 'Riyad Mahrez', 'ALG', 'Algeria', 'Al-Ahli', 9, 'Đưa Al-Ahli bảo vệ thành công chức vô địch ACL Elite 2026') },
        { s: 'ACL 2024–25', scorer: p('salem-al-dawsari', 'Salem Al-Dawsari', 'KSA', 'Ả Rập Xê Út', 'Al-Hilal', 10, 'Vua phá lưới đầu tiên của kỷ nguyên ACL Elite'), assister: p('riyad-mahrez', 'Riyad Mahrez', 'ALG', 'Algeria', 'Al-Ahli', 8, '9 bàn + 8 kiến tạo giúp Al-Ahli lên ngôi vô địch 2025') },
        { s: 'Lib 2026', scorer: p('estevao-willian', 'Estêvão Willian', 'BRA', 'Brazil', 'Palmeiras / Chelsea', 7, 'Palmeiras lập kỷ lục 4× vô địch Libertadores 2026 (Flaco López & Estêvão nổi bật)'), assister: p('gabriel-barbosa', 'Gabriel Barbosa', 'BRA', 'Brazil', 'Cruzeiro', 5, 'Biểu tượng Copa Libertadores hiện đại') },
        { s: 'Lib 2021', scorer: p('gabriel-barbosa', 'Gabriel Barbosa', 'BRA', 'Brazil', 'Flamengo', 11, 'Vua phá lưới lần 2 · 31 bàn kỷ lục Brazil tại Libertadores'), assister: p('julian-alvarez', 'Julián Álvarez', 'ARG', 'Argentina', 'River Plate', 4, 'Cầu thủ xuất sắc nhất Nam Mỹ 2021') },
        { s: 'Lib 2019', scorer: p('gabriel-barbosa', 'Gabriel Barbosa', 'BRA', 'Brazil', 'Flamengo', 9, 'Cú đúp phút 89 & 90+2 chung kết hạ River Plate'), assister: p('gabriel-barbosa', 'Gabriel Barbosa', 'BRA', 'Brazil', 'Flamengo', 3, 'MVP Copa Libertadores 2019') }
      ]
    },

    // ---------- 15. V-LEAGUE 1 (VIỆT NAM — LIVE 2026/27 + LỊCH SỬ) ----------
    {
      id: 'vleague',
      group: 'club',
      name: 'V-League 1 (Việt Nam)',
      short: 'V-League 1',
      icon: '🇻🇳',
      badge: 'LIVE 26/27 + 2015–2026',
      desc: 'Bảng xếp hạng Vua phá lưới & Vua kiến tạo V-League 1 mùa 2026/27 (cập nhật tháng 12/2026) cùng lịch sử các chân sút & nhạc trưởng xuất sắc nhất Việt Nam.',
      liveSeason: '2026–27 (Vòng 11 · 12/2026)',
      liveScorers: [
        p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'Thép Xanh Nam Định', 10, '11 trận · Dẫn đầu Vua phá lưới V-League 26/27'),
        p('nguyen-tien-linh', 'Nguyễn Tiến Linh', 'VIE', 'Việt Nam', 'Becamex Bình Dương', 8, '11 trận · Tiền đạo nội số 1 V-League'),
        p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Công An Hà Nội', 5, '11 trận · 5 bàn + 6 kiến tạo'),
        p('nguyen-hoang-duc', 'Nguyễn Hoàng Đức', 'VIE', 'Việt Nam', 'Phù Đổng Ninh Bình', 4, '11 trận · 4 bàn + 7 kiến tạo')
      ],
      liveAssisters: [
        p('nguyen-hoang-duc', 'Nguyễn Hoàng Đức', 'VIE', 'Việt Nam', 'Phù Đổng Ninh Bình', 7, '11 trận · Dẫn đầu kiến tạo V-League 26/27'),
        p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Công An Hà Nội', 6, '11 trận · Nhạc trưởng hàng công CAHN'),
        p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'Thép Xanh Nam Định', 4, '11 trận · Toàn diện cả ghi bàn lẫn kiến tạo'),
        p('nguyen-tien-linh', 'Nguyễn Tiến Linh', 'VIE', 'Việt Nam', 'Becamex Bình Dương', 3, '11 trận · Đội trưởng Becamex Bình Dương')
      ],
      seasons: [
        { s: '2025–26', scorer: p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'Thép Xanh Nam Định', 22, 'Vua phá lưới V-League lần thứ 3'), assister: p('nguyen-hoang-duc', 'Nguyễn Hoàng Đức', 'VIE', 'Việt Nam', 'Phù Đổng Ninh Bình', 11, 'Chân chuyền số 1 giải đấu') },
        { s: '2024–25', scorer: p('nguyen-tien-linh', 'Nguyễn Tiến Linh', 'VIE', 'Việt Nam', 'Becamex Bình Dương', 14, 'Quả Bóng Vàng Việt Nam 2024 · Đồng Vua phá lưới V-League'), assister: p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Công An Hà Nội', 9, 'Nhạc trưởng kiến tạo hàng đầu') },
        { s: '2023–24', scorer: p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'Thép Xanh Nam Định', 31, 'KỶ LỤC BẤT TỬ V-LEAGUE: 31 bàn chỉ sau 24 trận!'), assister: p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Công An Hà Nội', 8, '8 bàn + 8 kiến tạo xuất sắc') },
        { s: '2023', scorer: p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'TopenLand Bình Định', 16, 'Vua phá lưới V-League 2023 (16 bàn)'), assister: p('nguyen-hoang-duc', 'Nguyễn Hoàng Đức', 'VIE', 'Việt Nam', 'Thể Công - Viettel', 7, 'Quả Bóng Vàng Việt Nam 2023') },
        { s: '2018', scorer: p('nguyen-tien-linh', 'Nguyễn Tiến Linh', 'VIE', 'Việt Nam', 'Becamex Bình Dương', 15, 'Vua phá lưới nội xuất sắc nhất V-League 2018 ở tuổi 20'), assister: p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'Hà Nội FC', 9, 'Quả Bóng Vàng Việt Nam 2018 · Vô địch V-League') },
        { s: '2004–2016', scorer: p('le-cong-vinh', 'Lê Công Vinh', 'VIE', 'Việt Nam', 'SLNA / Hà Nội T&T / Bình Dương', 116, 'Chân sút nội vĩ đại nhất kỷ nguyên V-League (116 bàn)'), assister: p('le-cong-vinh', 'Lê Công Vinh', 'VIE', 'Việt Nam', 'ĐT Việt Nam / V-League', 42, '3× Quả Bóng Vàng Việt Nam') }
      ]
    }
  ];

  // ==========================================================================
  // PHẦN 2: TOP GHI BÀN & TOP KIẾN TẠO MỌI THỜI ĐẠI (13 BẢNG KỶ LỤC · 12/2026)
  // ==========================================================================
  const ALLTIME_BOARDS = [
    {
      id: 'world-career',
      name: 'Lịch Sử Bóng Đá Thế Giới',
      short: 'Toàn Lịch Sử',
      icon: '🌍',
      desc: 'Bảng vàng những chân sút & chân chuyền vĩ đại nhất toàn bộ lịch sử bóng đá thế giới (mọi trận đấu chính thức cấp CLB & ĐTQG — dữ liệu gốc ngày 14/12/2026).',
      goals: [
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid • Man Utd • Juve • Al-Nassr', 989, 'Tổng bàn thắng chính thức cho CLB và tuyển Bồ Đào Nha'),
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona • PSG • Inter Miami', 937, 'Tổng bàn thắng chính thức cho CLB và tuyển Argentina'),
        p('josef-bican', 'Josef Bican', 'CZE', 'Áo / Tiệp Khắc', 'Slavia Praha • Rapid Wien', 722, ''),
        p('pele', 'Pelé', 'BRA', 'Brazil', 'Santos • New York Cosmos', 762, 'Vua Bóng Đá · 3 lần vô địch World Cup'),
        p('romario', 'Romário', 'BRA', 'Brazil', 'PSV • FC Barcelona • Vasco da Gama', 756, ''),
        p('puskas', 'Ferenc Puskás', 'HUN', 'Hungary', 'Honvéd • Real Madrid', 725, ''),
        p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Dortmund • Bayern • FC Barcelona', 711, ''),
        p('gerd-muller', 'Gerd Müller', 'GER', 'Đức', 'Bayern Munich', 634, 'Kẻ dội bom vĩ đại nhất lịch sử nước Đức'),
        p('eusebio', 'Eusébio', 'POR', 'Bồ Đào Nha', 'Benfica', 578, ''),
        p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'Ajax • Liverpool • Barcelona • Inter Miami', 617, ''),
        p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'Ajax • Inter • AC Milan • PSG', 561, ''),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'Tottenham • Bayern Munich', 529, ''),
        p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Lyon • Real Madrid • Al-Ittihad', 524, ''),
        p('hugo-sanchez', 'Hugo Sánchez', 'MEX', 'Mexico', 'Atlético • Real Madrid', 506, ''),
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Monaco • PSG • Real Madrid', 463, '')
      ],
      assists: [
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona • PSG • Inter Miami • ARG', 415, 'KỶ LỤC BẤT TỬ: Hơn 415 kiến tạo chính thức (cập nhật 14/12/2026)!'),
        p('puskas', 'Ferenc Puskás', 'HUN', 'Hungary', 'Honvéd • Real Madrid • HUN', 404, 'Huyền thoại vĩ đại cả ghi bàn lẫn kiến tạo'),
        p('pele', 'Pelé', 'BRA', 'Brazil', 'Santos • New York Cosmos • BRA', 369, 'Kỷ lục 10 kiến tạo tại các kỳ World Cup'),
        p('cruyff', 'Johan Cruyff', 'NED', 'Hà Lan', 'Ajax • FC Barcelona • NED', 358, 'Thánh Johan — Kiến trúc sư Bóng đá Tổng lực'),
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich • GER', 314, 'Raumdeuter — Kỷ lục 211 kiến tạo Bundesliga'),
        p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'Liverpool • FC Barcelona • URU', 304, 'Trung phong kiến tạo xuất sắc nhất kỷ nguyên hiện đại'),
        p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Wolfsburg • Manchester City • BEL', 292, 'Bậc thầy chuyền bóng số 1 thế hệ 2015–2026'),
        p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Real Madrid • PSG • Benfica • ARG', 286, 'Thiên thần của những trận chung kết lớn'),
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Man Utd • Real Madrid • Juve • POR', 269, 'Vua kiến tạo lịch sử Champions League (42) & EURO (8)'),
        p('neymar', 'Neymar', 'BRA', 'Brazil', 'Santos • FC Barcelona • PSG • BRA', 259, 'Nghệ sĩ sáng tạo hàng đầu Nam Mỹ thế kỷ XXI'),
        p('mesut-ozil', 'Mesut Özil', 'GER', 'Đức', 'Real Madrid • Arsenal • GER', 257, 'Vua kiến tạo ở 6 giải đấu hàng đầu khác nhau'),
        p('cesc-fabregas', 'Cesc Fàbregas', 'ESP', 'Tây Ban Nha', 'Arsenal • FC Barcelona • Chelsea • ESP', 253, 'Kiến tạo bàn thắng vàng chung kết World Cup 2010'),
        p('xavi', 'Xavi Hernández', 'ESP', 'Tây Ban Nha', 'FC Barcelona • ESP', 238, 'Bộ não của tiki-taka huyền thoại'),
        p('giggs', 'Ryan Giggs', 'WAL', 'Xứ Wales', 'Manchester United', 237, 'Kỷ lục 162 kiến tạo mọi thời đại Premier League'),
        p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'Arsenal • FC Barcelona • FRA', 234, 'Đứa con thần gió toàn diện nhất EPL')
      ]
    },

    {
      id: 'intl-career',
      name: 'Cấp Đội Tuyển Quốc Gia (ĐTQG)',
      short: 'Cấp ĐTQG',
      icon: '🏳️',
      desc: 'Top cầu thủ ghi bàn và kiến tạo nhiều nhất mọi thời đại trong màu áo Đội tuyển Quốc gia (FIFA A-matches — cập nhật 14/12/2026).',
      goals: [
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'ĐT Bồ Đào Nha', 146, 'Kỷ lục thế giới tuyệt đối cấp ĐTQG (234 trận · Chia tay ĐTQG 11/2026)'),
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'ĐT Argentina', 126, ''),
        p('ali-daei', 'Ali Daei', 'IRN', 'Iran', 'ĐT Iran', 108, 'Giữ kỷ lục thế giới cấp ĐTQG suốt 15 năm (148 trận)'),
        p('sunil-chhetri', 'Sunil Chhetri', 'IND', 'Ấn Độ', 'ĐT Ấn Độ', 95, ''),
        p('romelu-lukaku', 'Romelu Lukaku', 'BEL', 'Bỉ', 'ĐT Bỉ', 94, 'Chân sút số 1 lịch sử Bỉ (135 trận · Giải nghệ ĐTQG 11/2026)'),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'ĐT Anh', 93, 'Chân sút vĩ đại nhất lịch sử Tam Sư · Tiến sát cột mốc 100 bàn!'),
        p('ali-mabkhout', 'Ali Mabkhout', 'UAE', 'UAE', 'ĐT UAE', 85, 'Kỷ lục ghi bàn bóng đá UAE'),
        p('puskas', 'Ferenc Puskás', 'HUN', 'Hungary', 'ĐT Hungary', 84, '84 bàn chỉ sau 85 trận — hiệu suất gần 1,0 bàn/trận!'),
        p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'ĐT Ba Lan', 92, ''),
        p('neymar', 'Neymar', 'BRA', 'Brazil', 'ĐT Brazil', 80, ''),
        p('pele', 'Pelé', 'BRA', 'Brazil', 'ĐT Brazil', 77, '77 bàn chỉ sau 92 trận cùng 3 chức vô địch World Cup'),
        p('sandor-kocsis', 'Sándor Kocsis', 'HUN', 'Hungary', 'ĐT Hungary', 75, '75 bàn chỉ sau 68 trận (1,10 bàn/trận)!'),
        p('klose', 'Miroslav Klose', 'GER', 'Đức', 'ĐT Đức', 71, 'Kỷ lục ghi bàn mọi thời đại ĐT Đức'),
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'ĐT Pháp', 67, 'Kỷ lục ghi bàn mọi thời đại ĐT Pháp (108+ trận)')
      ],
      assists: [
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'ĐT Argentina', 68, 'Kỷ lục kiến tạo mọi thời đại cấp ĐTQG thế giới (14/12/2026)!'),
        p('neymar', 'Neymar', 'BRA', 'Brazil', 'ĐT Brazil', 59, 'Vua kiến tạo lịch sử ĐT Brazil'),
        p('landon-donovan', 'Landon Donovan', 'USA', 'Hoa Kỳ', 'ĐT Hoa Kỳ', 58, 'Huyền thoại số 1 bóng đá Mỹ & CONCACAF'),
        p('puskas', 'Ferenc Puskás', 'HUN', 'Hungary', 'ĐT Hungary', 53, 'Nhạc trưởng vĩ đại của Hungary'),
        p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'ĐT Bỉ', 53, 'Vua kiến tạo thế hệ vàng Bỉ'),
        p('sandor-kocsis', 'Sándor Kocsis', 'HUN', 'Hungary', 'ĐT Hungary', 50, 'Đóng góp cả bàn thắng lẫn kiến tạo'),
        p('pele', 'Pelé', 'BRA', 'Brazil', 'ĐT Brazil', 47, '47 kiến tạo cùng 77 bàn cho Seleção'),
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'ĐT Bồ Đào Nha', 46, 'Top kiến tạo hàng đầu lịch sử châu Âu'),
        p('mesut-ozil', 'Mesut Özil', 'GER', 'Đức', 'ĐT Đức', 40, 'Vua kiến tạo World Cup 2010 & EURO 2012'),
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'ĐT Đức', 41, '131 trận cho Die Mannschaft'),
        p('beckham', 'David Beckham', 'ENG', 'Anh', 'ĐT Anh', 36, 'Kỷ lục kiến tạo lịch sử ĐT Anh'),
        p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'ĐT Argentina', 35, 'Kiến tạo & ghi bàn ở mọi trận chung kết')
      ]
    },

    {
      id: 'worldcup-all',
      name: 'Lịch Sử FIFA World Cup (1930–2026)',
      short: 'World Cup',
      icon: '🏆',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại qua 23 kỳ FIFA World Cup (1930–2026 — cập nhật 14/12/2026 với Mbappé 22 bàn & Messi 21 bàn / 12 kiến tạo!).',
      goals: [
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'ĐT Pháp (2018–2026)', 22, 'KỶ LỤC MỚI MỌI THỜI ĐẠI WC: 4 (2018) + 8 (2022) + 10 (2026)!'),
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'ĐT Argentina (2006–2026)', 21, '21 bàn (13 + 8 bàn tại WC 2026!) · 2× Quả Bóng Vàng World Cup'),
        p('klose', 'Miroslav Klose', 'GER', 'Đức', 'ĐT Đức (2002–2014)', 16, 'Giữ kỷ lục thế giới suốt 12 năm qua 4 kỳ WC'),
        p('ronaldo-r9', 'Ronaldo Nazário', 'BRA', 'Brazil', 'ĐT Brazil (1998–2006)', 15, '15 bàn chỉ qua 19 trận · 2× Vô địch World Cup'),
        p('gerd-muller', 'Gerd Müller', 'GER', 'Tây Đức', 'ĐT Tây Đức (1970–1974)', 14, '14 bàn chỉ qua 13 trận (1,08 bàn/trận)'),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'ĐT Anh (2018–2026)', 14, '8 (2018–22) + 6 bàn tại WC 2026 · Kỷ lục gia WC của ĐT Anh'),
        p('just-fontaine', 'Just Fontaine', 'FRA', 'Pháp', 'ĐT Pháp (1958)', 13, '13 bàn chỉ trong DUY NHẤT 1 kỳ World Cup 1958!'),
        p('pele', 'Pelé', 'BRA', 'Brazil', 'ĐT Brazil (1958–1970)', 12, '12 bàn & 10 kiến tạo · 3× Vô địch World Cup'),
        p('sandor-kocsis', 'Sándor Kocsis', 'HUN', 'Hungary', 'ĐT Hungary (1954)', 11, '11 bàn chỉ trong 5 trận tại Thụy Sĩ 1954'),
        p('jurgen-klinsmann', 'Jürgen Klinsmann', 'GER', 'Đức', 'ĐT Đức (1990–1998)', 11, 'Ghi tối thiểu 3 bàn ở 3 kỳ WC liên tiếp'),
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'ĐT Đức (2010–2022)', 10, '5 bàn (2010) + 5 bàn (2014)'),
        p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'ĐT Argentina (1994–2002)', 10, 'Người duy nhất lập hat-trick ở 2 kỳ WC khác nhau'),
        p('gary-lineker', 'Gary Lineker', 'ENG', 'Anh', 'ĐT Anh (1986–1990)', 10, 'Chiếc Giày Vàng World Cup 1986')
      ],
      assists: [
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'ĐT Argentina (2006–2026)', 12, 'KỶ LỤC MỚI MỌI THỜI ĐẠI WC: 12 kiến tạo (8 + 4 tại WC 2026)!'),
        p('pele', 'Pelé', 'BRA', 'Brazil', 'ĐT Brazil (1958–1970)', 10, '10 kiến tạo huyền thoại qua 4 kỳ World Cup (6 ở WC 1970)'),
        p('maradona', 'Diego Maradona', 'ARG', 'Argentina', 'ĐT Argentina (1982–1994)', 8, '5 kiến tạo huyền thoại tại Mexico 1986'),
        p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'ĐT Pháp (2026)', 7, 'KỶ LỤC 7 kiến tạo trong DUY NHẤT 1 kỳ World Cup 2026!'),
        p('pierre-littbarski', 'Pierre Littbarski', 'GER', 'Tây Đức', 'ĐT Tây Đức (1982–1990)', 7, 'Chơi 3 trận chung kết World Cup liên tiếp'),
        p('grzegorz-lato', 'Grzegorz Lato', 'POL', 'Ba Lan', 'ĐT Ba Lan (1974–1982)', 7, '10 bàn & 7 kiến tạo cho thế hệ vàng Ba Lan'),
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'ĐT Pháp (2018–2026)', 6, '22 bàn + 6 kiến tạo — 28 G+A tại các kỳ World Cup!'),
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'ĐT Đức (2010–2022)', 6, '10 bàn & 6 kiến tạo tại World Cup'),
        p('beckham', 'David Beckham', 'ENG', 'Anh', 'ĐT Anh (1998–2006)', 6, 'Những đường tạt bóng thương hiệu ở 3 kỳ WC'),
        p('bruno-fernandes', 'Bruno Fernandes', 'POR', 'Bồ Đào Nha', 'ĐT Bồ Đào Nha (2022–2026)', 6, 'Nhạc trưởng kiến tạo số 1 của Bồ Đào Nha tại WC'),
        p('totti', 'Francesco Totti', 'ITA', 'Ý', 'ĐT Ý (2002–2006)', 5, 'Vua kiến tạo hành trình vô địch 2006')
      ]
    },

    {
      id: 'euro-all',
      name: 'Lịch Sử UEFA EURO (1960–2024)',
      short: 'UEFA EURO',
      icon: '🇪🇺',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại lịch sử Giải vô địch bóng đá châu Âu UEFA EURO.',
      goals: [
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'ĐT Bồ Đào Nha (2004–2024)', 14, 'Kỷ lục tuyệt đối: 14 bàn qua 6 kỳ EURO lịch sử!'),
        p('platini', 'Michel Platini', 'FRA', 'Pháp', 'ĐT Pháp (1984)', 9, '9 bàn chỉ trong DUY NHẤT 1 kỳ EURO 1984 (5 trận)!'),
        p('shearer', 'Alan Shearer', 'ENG', 'Anh', 'ĐT Anh (1996–2000)', 7, 'Chiếc Giày Vàng EURO 1996'),
        p('antoine-griezmann', 'Antoine Griezmann', 'FRA', 'Pháp', 'ĐT Pháp (2016–2024)', 7, 'MVP & Vua phá lưới EURO 2016 (6 bàn)'),
        p('alvaro-morata', 'Álvaro Morata', 'ESP', 'Tây Ban Nha', 'ĐT Tây Ban Nha (2016–2024)', 7, 'Đội trưởng vô địch EURO 2024'),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'ĐT Anh (2020–2024)', 7, 'Đồng Giày Vàng EURO 2024 · 2× Á quân EURO'),
        p('ruud-van-nistelrooy', 'Ruud van Nistelrooy', 'NED', 'Hà Lan', 'ĐT Hà Lan (2004–2008)', 6, '6 bàn chỉ sau 8 trận EURO'),
        p('patrick-kluivert', 'Patrick Kluivert', 'NED', 'Hà Lan', 'ĐT Hà Lan (1996–2000)', 6, 'Vua phá lưới EURO 2000'),
        p('rooney', 'Wayne Rooney', 'ENG', 'Anh', 'ĐT Anh (2004–2016)', 6, 'Bùng nổ tuổi 18 tại EURO 2004 (4 bàn)'),
        p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'ĐT Pháp (2000–2008)', 6, 'Vô địch EURO 2000'),
        p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'ĐT Thụy Điển (2004–2016)', 6, 'Ghi bàn ở 3 kỳ EURO liên tiếp'),
        p('romelu-lukaku', 'Romelu Lukaku', 'BEL', 'Bỉ', 'ĐT Bỉ (2016–2024)', 6, 'Kỷ lục ghi bàn vòng loại EURO (14 bàn)'),
        p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'ĐT Ba Lan (2012–2024)', 6, 'Ghi bàn ở 4 kỳ EURO liên tiếp!')
      ],
      assists: [
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'ĐT Bồ Đào Nha (2004–2024)', 8, 'Đồng kỷ lục kiến tạo mọi thời đại UEFA EURO (8)!'),
        p('karel-poborsky', 'Karel Poborský', 'CZE', 'CH Séc', 'ĐT CH Séc (1996–2004)', 8, 'Đồng kỷ lục kiến tạo mọi thời đại UEFA EURO (8)!'),
        p('cesc-fabregas', 'Cesc Fàbregas', 'ESP', 'Tây Ban Nha', 'ĐT Tây Ban Nha (2008–2016)', 5, '2× vô địch EURO (2008, 2012)'),
        p('bastian-schweinsteiger', 'Bastian Schweinsteiger', 'GER', 'Đức', 'ĐT Đức (2004–2016)', 5, 'Trụ cột 4 kỳ EURO liên tiếp'),
        p('robben', 'Arjen Robben', 'NED', 'Hà Lan', 'ĐT Hà Lan (2004–2012)', 5, 'Đôi cánh tốc độ Cơn lốc màu da cam'),
        p('figo', 'Luís Figo', 'POR', 'Bồ Đào Nha', 'ĐT Bồ Đào Nha (1996–2004)', 5, 'Vua kiến tạo EURO 2000 (4)'),
        p('eden-hazard', 'Eden Hazard', 'BEL', 'Bỉ', 'ĐT Bỉ (2016–2020)', 5, 'Vua kiến tạo EURO 2016 (4)'),
        p('beckham', 'David Beckham', 'ENG', 'Anh', 'ĐT Anh (2000–2004)', 5, 'Chuyên gia tạt bóng bậc nhất EURO'),
        p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'ĐT Bỉ (2016–2024)', 5, 'Nhạc trưởng Quỷ đỏ nước Bỉ'),
        p('lamine-yamal', 'Lamine Yamal', 'ESP', 'Tây Ban Nha', 'ĐT Tây Ban Nha (2024)', 4, '4 kiến tạo ngay ở kỳ EURO đầu tiên lúc 16–17 tuổi!')
      ]
    },

    {
      id: 'copa-all',
      name: 'Lịch Sử Copa América',
      short: 'Copa América',
      icon: '🌎',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo vĩ đại nhất lịch sử Copa América (từ 1916 đến 2024).',
      goals: [
        p('norberto-mendez', 'Norberto Méndez', 'ARG', 'Argentina', 'ĐT Argentina (1945–1947)', 17, 'Đồng kỷ lục mọi thời đại (17 bàn chỉ trong 17 trận!)'),
        p('zizinho', 'Zizinho', 'BRA', 'Brazil', 'ĐT Brazil (1942–1957)', 17, 'Đồng kỷ lục mọi thời đại Copa América (17 bàn)'),
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'ĐT Argentina (2007–2024)', 14, '14 bàn + 18 kiến tạo · Kỷ lục 39 trận · 2× Vô địch'),
        p('eduardo-vargas', 'Eduardo Vargas', 'CHI', 'Chile', 'ĐT Chile (2015–2024)', 14, '2× Vua phá lưới & 2× Vô địch (2015, 2016)'),
        p('paolo-guerrero', 'Paolo Guerrero', 'PER', 'Peru', 'ĐT Peru (2007–2024)', 14, '3× Vua phá lưới Copa América (2011, 2015, 2019)'),
        p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'ĐT Argentina (1991–1995)', 13, '13 bàn chỉ trong 16 trận · 2× Vô địch'),
        p('ademir-menezes', 'Ademir de Menezes', 'BRA', 'Brazil', 'ĐT Brazil (1945–1953)', 13, 'Vô địch Copa América 1949'),
        p('lautaro-martinez', 'Lautaro Martínez', 'ARG', 'Argentina', 'ĐT Argentina (2019–2024)', 10, 'Vua phá lưới Copa 2024 · Ghi bàn chung kết'),
        p('ronaldo-r9', 'Ronaldo Nazário', 'BRA', 'Brazil', 'ĐT Brazil (1997–1999)', 10, '2× Vô địch Copa América (1997, 1999)'),
        p('aguero', 'Sergio Agüero', 'ARG', 'Argentina', 'ĐT Argentina (2011–2021)', 9, 'Vô địch Copa América 2021'),
        p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'ĐT Uruguay (2011–2024)', 8, 'MVP Copa América 2011')
      ],
      assists: [
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'ĐT Argentina (2007–2024)', 18, 'KỶ LỤC BẤT TỬ: 18 kiến tạo — bỏ xa người xếp thứ 2 tới 10 kiến tạo!'),
        p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'ĐT Argentina (2011–2024)', 8, 'Ghi bàn chung kết 2021 · 2× Vô địch'),
        p('james-rodriguez', 'James Rodríguez', 'COL', 'Colombia', 'ĐT Colombia (2015–2024)', 7, 'Kỷ lục 6 kiến tạo riêng kỳ 2024 · MVP Copa 2024'),
        p('neymar', 'Neymar', 'BRA', 'Brazil', 'ĐT Brazil (2011–2021)', 7, '5 bàn & 7 kiến tạo tại Copa América'),
        p('alexis-sanchez', 'Alexis Sánchez', 'CHI', 'Chile', 'ĐT Chile (2011–2024)', 6, 'MVP Copa América 2016 · 2× Vô địch'),
        p('juan-roman-riquelme', 'Juan Román Riquelme', 'ARG', 'Argentina', 'ĐT Argentina (1999–2007)', 6, 'Số 10 cổ điển vĩ đại nhất Nam Mỹ'),
        p('dani-alves', 'Dani Alves', 'BRA', 'Brazil', 'ĐT Brazil (2007–2019)', 5, 'MVP Copa América 2019'),
        p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'ĐT Uruguay (2011–2024)', 5, 'Đóng góp 13 bàn + kiến tạo cho Uruguay')
      ]
    },

    {
      id: 'afcon-all',
      name: 'Lịch Sử AFCON — Cúp Châu Phi (CAF)',
      short: 'AFCON (CAF)',
      icon: '🌍',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại Giải vô địch bóng đá châu Phi AFCON (CAF, 1957–2025).',
      goals: [
        p('etoo', 'Samuel Eto\'o', 'CMR', 'Cameroon', 'ĐT Cameroon (2000–2010)', 18, 'KỶ LỤC MỌI THỜI ĐẠI AFCON (18 bàn · 2× Vô địch)'),
        p('rashidi-yekini', 'Rashidi Yekini', 'NGA', 'Nigeria', 'ĐT Nigeria (1984–1994)', 13, '2× Vua phá lưới · Vô địch AFCON 1994'),
        p('drogba', 'Didier Drogba', 'CIV', 'Bờ Biển Ngà', 'ĐT Bờ Biển Ngà (2006–2013)', 11, '2× Á quân · Biểu tượng bóng đá châu Phi'),
        p('hossam-hassan', 'Hossam Hassan', 'EGY', 'Ai Cập', 'ĐT Ai Cập (1986–2006)', 11, '3× Vô địch AFCON · Vua phá lưới 1998'),
        p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'ĐT Ai Cập (2017–2025)', 11, 'Ghi bàn ở 5 kỳ AFCON liên tiếp!'),
        p('sadio-mane', 'Sadio Mané', 'SEN', 'Senegal', 'ĐT Senegal (2015–2025)', 11, ''),
        p('vincent-aboubakar', 'Vincent Aboubakar', 'CMR', 'Cameroon', 'ĐT Cameroon (2015–2024)', 9, '8 bàn tại kỳ 2021 · Ghi bàn chung kết 2017'),
        p('riyad-mahrez', 'Riyad Mahrez', 'ALG', 'Algeria', 'ĐT Algeria (2015–2025)', 9, ''),
        p('jay-jay-okocha', 'Jay-Jay Okocha', 'NGA', 'Nigeria', 'ĐT Nigeria (1994–2006)', 7, 'MVP & Vua phá lưới AFCON 2004'),
        p('brahim-diaz', 'Brahim Díaz', 'MAR', 'Morocco', 'ĐT Morocco (2025)', 5, '')
      ],
      assists: [
        p('yaya-toure', 'Yaya Touré', 'CIV', 'Bờ Biển Ngà', 'ĐT Bờ Biển Ngà (2006–2015)', 11, 'KỶ LỤC KIẾN TẠO MỌI THỜI ĐẠI AFCON (11)!'),
        p('sadio-mane', 'Sadio Mané', 'SEN', 'Senegal', 'ĐT Senegal (2015–2025)', 10, 'Cầu thủ duy nhất đạt mốc 10 bàn + 10 kiến tạo lịch sử AFCON!'),
        p('riyad-mahrez', 'Riyad Mahrez', 'ALG', 'Algeria', 'ĐT Algeria (2015–2025)', 9, 'Đôi chân ma thuật của Cáo Sa Mạc'),
        p('mohamed-aboutrika', 'Mohamed Aboutrika', 'EGY', 'Ai Cập', 'ĐT Ai Cập (2006–2008)', 8, '2× Vô địch AFCON liên tiếp'),
        p('etoo', 'Samuel Eto\'o', 'CMR', 'Cameroon', 'ĐT Cameroon (2000–2010)', 7, '25 lần đóng góp trực tiếp bàn thắng tại AFCON'),
        p('jay-jay-okocha', 'Jay-Jay Okocha', 'NGA', 'Nigeria', 'ĐT Nigeria (1994–2006)', 7, 'Ảo thuật gia số 10 của Nigeria'),
        p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'ĐT Ai Cập (2017–2025)', 7, '18 lần đóng góp bàn thắng cho Ai Cập'),
        p('achraf-hakimi', 'Achraf Hakimi', 'MAR', 'Morocco', 'ĐT Morocco (2019–2025)', 6, 'Vua kiến tạo AFCON 2025')
      ]
    },

    {
      id: 'asian-all',
      name: 'Lịch Sử AFC Asian Cup',
      short: 'Asian Cup',
      icon: '🌏',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại lịch sử AFC Asian Cup.',
      goals: [
        p('ali-daei', 'Ali Daei', 'IRN', 'Iran', 'ĐT Iran (Asian Cup)', 14, 'Kỷ lục mọi thời đại AFC Asian Cup (14 bàn)'),
        p('almoez-ali', 'Almoez Ali', 'QAT', 'Qatar', 'ĐT Qatar (Asian Cup)', 11, 'Kỷ lục 9 bàn/1 kỳ (2019) · 2× Vô địch'),
        p('ali-mabkhout', 'Ali Mabkhout', 'UAE', 'UAE', 'ĐT UAE (Asian Cup)', 9, 'Vua phá lưới Asian Cup 2015'),
        p('akram-afif', 'Akram Afif', 'QAT', 'Qatar', 'ĐT Qatar (Asian Cup)', 9, 'MVP & Vua phá lưới Asian Cup 2023 (8 bàn)'),
        p('younis-mahmoud', 'Younis Mahmoud', 'IRQ', 'Iraq', 'ĐT Iraq (Asian Cup)', 8, 'Ghi bàn ở 4 kỳ Asian Cup liên tiếp · Vô địch 2007'),
        p('son-heung-min', 'Son Heung-min', 'KOR', 'Hàn Quốc', 'ĐT Hàn Quốc (Asian Cup)', 7, 'Ngôi sao số 1 bóng đá châu Á hiện đại'),
        p('teerasil-dangda', 'Teerasil Dangda', 'THA', 'Thái Lan', 'ĐT Thái Lan (ASEAN Cup)', 25, 'KỶ LỤC BẤT TỬ AFF / ASEAN Cup: 25 bàn · 5× VPL!'),
        p('le-cong-vinh', 'Lê Công Vinh', 'VIE', 'Việt Nam', 'ĐT Việt Nam (ASEAN Cup)', 15, 'Top 3 ghi bàn lịch sử AFF Cup · Vô địch 2008'),
        p('nguyen-xuan-son', 'Nguyễn Xuân Son', 'VIE', 'Việt Nam', 'ĐT Việt Nam (ASEAN Cup)', 12, ''),
        p('nguyen-tien-linh', 'Nguyễn Tiến Linh', 'VIE', 'Việt Nam', 'ĐT Việt Nam (ASEAN Cup)', 13, 'Chân sút nội số 1 Việt Nam ở 4 kỳ liên tiếp')
      ],
      assists: [
        p('akram-afif', 'Akram Afif', 'QAT', 'Qatar', 'ĐT Qatar (Asian Cup)', 13, 'KỶ LỤC MỌI THỜI ĐẠI AFC ASIAN CUP (13 kiến tạo)!'),
        p('shunsuke-nakamura', 'Shunsuke Nakamura', 'JPN', 'Nhật Bản', 'ĐT Nhật Bản (Asian Cup)', 7, '2× Vô địch Asian Cup · MVP 2004'),
        p('keisuke-honda', 'Keisuke Honda', 'JPN', 'Nhật Bản', 'ĐT Nhật Bản (Asian Cup)', 6, 'MVP Asian Cup 2011'),
        p('son-heung-min', 'Son Heung-min', 'KOR', 'Hàn Quốc', 'ĐT Hàn Quốc (Asian Cup)', 6, 'Góp mặt qua 4 kỳ Asian Cup'),
        p('park-ji-sung', 'Park Ji-sung', 'KOR', 'Hàn Quốc', 'ĐT Hàn Quốc (Asian Cup)', 5, 'Người ba phổi huyền thoại'),
        p('nguyen-quang-hai', 'Nguyễn Quang Hải', 'VIE', 'Việt Nam', 'ĐT Việt Nam (ASEAN Cup)', 10, '3× Vô địch ASEAN Cup (2018, 2024, 2026)'),
        p('nguyen-hoang-duc', 'Nguyễn Hoàng Đức', 'VIE', 'Việt Nam', 'ĐT Việt Nam (ASEAN Cup)', 9, 'Vua kiến tạo ASEAN Cup 2026'),
        p('chanathip-songkrasin', 'Chanathip Songkrasin', 'THA', 'Thái Lan', 'ĐT Thái Lan (ASEAN Cup)', 8, 'Kỷ lục 3× MVP AFF Cup')
      ]
    },

    {
      id: 'ucl-all',
      name: 'Lịch Sử UEFA Champions League',
      short: 'Champions League',
      icon: '⭐',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại tại đấu trường danh giá nhất cấp CLB — UEFA Champions League (cập nhật 14/12/2026).',
      goals: [
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Man Utd • Real Madrid • Juventus', 140, 'Mr. Champions League · 5× Vô địch · 7× Vua phá lưới'),
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona • PSG', 129, '4× Vô địch · 6× Vua phá lưới · 120 bàn riêng cho Barca'),
        p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Dortmund • Bayern • FC Barcelona', 109, 'Người thứ 3 trong lịch sử vượt mốc 100 bàn UCL!'),
        p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Lyon • Real Madrid', 90, '5× Vô địch UCL · Quả Bóng Vàng 2022'),
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'Monaco • PSG • Real Madrid', 78, ''),
        p('raul', 'Raúl González', 'ESP', 'Tây Ban Nha', 'Real Madrid • Schalke 04', 71, '3× Vô địch UCL · Chúa nhẫn Bernabéu'),
        p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Salzburg • Dortmund • Man City', 63, ''),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'Tottenham • Bayern Munich', 58, 'Chân sút Anh vĩ đại nhất lịch sử Champions League (58 bàn)'),
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich', 57, '2× Vô địch UCL · Hơn 160 trận UCL'),
        p('ruud-van-nistelrooy', 'Ruud van Nistelrooy', 'NED', 'Hà Lan', 'PSV • Man Utd • Real Madrid', 56, '3× Vua phá lưới UCL (56 bàn/73 trận)'),
        p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Basel • Roma • Liverpool', 50, 'Chân sút châu Phi vĩ đại nhất lịch sử UCL (50 bàn)'),
        p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'Monaco • Arsenal • FC Barcelona', 50, 'Vô địch UCL 2009 cùng Barcelona')
      ],
      assists: [
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Man Utd • Real Madrid • Juventus', 42, 'KỶ LỤC KÉP: Vừa số 1 Ghi bàn (140) vừa số 1 Kiến tạo (42)!'),
        p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Benfica • Real Madrid • PSG • Juve', 41, 'Chỉ kém Ronaldo đúng 1 kiến tạo!'),
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona • PSG', 40, '169 lần đóng góp bàn thắng tại UCL'),
        p('neymar', 'Neymar', 'BRA', 'Brazil', 'FC Barcelona • PSG', 33, 'Hiệu suất kiến tạo/trận cao nhất lịch sử UCL'),
        p('giggs', 'Ryan Giggs', 'WAL', 'Xứ Wales', 'Manchester United', 31, '2× Vô địch UCL (1999, 2008)'),
        p('xavi', 'Xavi Hernández', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 30, '4× Vô địch UCL · Kiến tạo ở 2 trận chung kết'),
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich', 30, '57 bàn + 30 kiến tạo cho Bayern tại UCL'),
        p('iniesta', 'Andrés Iniesta', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 29, '4× Vô địch UCL · MVP chung kết 2015'),
        p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Manchester City', 29, 'Vua kiến tạo UCL 2022–23'),
        p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Lyon • Real Madrid', 29, '90 bàn + 29 kiến tạo tại đấu trường châu Âu'),
        p('vinicius-junior', 'Vinícius Júnior', 'BRA', 'Brazil', 'Real Madrid', 28, 'Vua kiến tạo vòng knock-out thế hệ mới')
      ]
    },

    {
      id: 'epl-all',
      name: 'Lịch Sử Premier League (EPL)',
      short: 'Premier League',
      icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại kỷ nguyên Premier League (1992–2026, cập nhật 14/12/2026).',
      goals: [
        p('shearer', 'Alan Shearer', 'ENG', 'Anh', 'Blackburn • Newcastle United', 260, 'KỶ LỤC BẤT TỬ PREMIER LEAGUE: 260 bàn thắng!'),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'Tottenham Hotspur', 213, 'Kỷ lục ghi bàn nhiều nhất cho 1 CLB (213 bàn cho Spurs)'),
        p('rooney', 'Wayne Rooney', 'ENG', 'Anh', 'Everton • Manchester United', 208, 'Người đầu tiên đạt 200+ bàn & 100+ kiến tạo EPL'),
        p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Chelsea • Liverpool', 193, ''),
        p('andrew-cole', 'Andrew Cole', 'ENG', 'Anh', 'Newcastle • Man Utd • Blackburn', 187, '186/187 bàn đều từ bóng sống (chỉ 1 penalty)!'),
        p('aguero', 'Sergio Agüero', 'ARG', 'Argentina', 'Manchester City', 184, 'Kỷ lục 12 cú hat-trick EPL · Khoảnh khắc 93:20'),
        p('lampard', 'Frank Lampard', 'ENG', 'Anh', 'West Ham • Chelsea • Man City', 177, 'Tiền vệ ghi bàn vĩ đại nhất lịch sử Premier League!'),
        p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'Arsenal', 175, '4× Chiếc Giày Vàng · 2× Vô địch EPL'),
        p('robbie-fowler', 'Robbie Fowler', 'ENG', 'Anh', 'Liverpool • Leeds • Man City', 163, 'Kỷ lục hat-trick nhanh 4 phút 33 giây'),
        p('jermain-defoe', 'Jermain Defoe', 'ENG', 'Anh', 'West Ham • Tottenham • Sunderland', 162, 'Sát thủ vòng cấm bền bỉ 20 mùa'),
        p('owen', 'Michael Owen', 'ENG', 'Anh', 'Liverpool • Newcastle • Man Utd', 150, 'Quả Bóng Vàng 2001 · 2× Chiếc Giày Vàng EPL'),
        p('haaland', 'Erling Haaland', 'NOR', 'Na Uy', 'Manchester City', 125, 'Cán mốc 125 bàn nhanh nhất lịch sử EPL (14/12/2026)!')
      ],
      assists: [
        p('giggs', 'Ryan Giggs', 'WAL', 'Xứ Wales', 'Manchester United', 162, 'KỶ LỤC BẤT TỬ PREMIER LEAGUE: 162 kiến tạo · 13× Vô địch!'),
        p('de-bruyne', 'Kevin De Bruyne', 'BEL', 'Bỉ', 'Chelsea • Manchester City', 121, 'Cán mốc 100 kiến tạo nhanh nhất lịch sử EPL (237 trận)!'),
        p('cesc-fabregas', 'Cesc Fàbregas', 'ESP', 'Tây Ban Nha', 'Arsenal • Chelsea', 111, '2× Vua kiến tạo EPL'),
        p('rooney', 'Wayne Rooney', 'ENG', 'Anh', 'Everton • Manchester United', 103, '208 bàn + 103 kiến tạo huyền thoại'),
        p('lampard', 'Frank Lampard', 'ENG', 'Anh', 'West Ham • Chelsea • Man City', 102, '177 bàn + 102 kiến tạo từ hàng tiền vệ!'),
        p('salah', 'Mohamed Salah', 'EGY', 'Ai Cập', 'Liverpool', 94, 'Đang tiến sát cột mốc 200 bàn + 100 kiến tạo EPL (94 kiến tạo)!'),
        p('bergkamp', 'Dennis Bergkamp', 'NED', 'Hà Lan', 'Arsenal', 94, 'Nghệ sĩ bóng đá tinh tế bậc nhất EPL'),
        p('david-silva', 'David Silva', 'ESP', 'Tây Ban Nha', 'Manchester City', 93, 'El Mago — Tượng đài sân Etihad'),
        p('gerrard', 'Steven Gerrard', 'ENG', 'Anh', 'Liverpool', 92, 'Đội trưởng huyền thoại của The Kop'),
        p('james-milner', 'James Milner', 'ENG', 'Anh', 'Leeds • Villa • Man City • Liverpool', 89, 'Kỷ lục số lần ra sân Premier League'),
        p('beckham', 'David Beckham', 'ENG', 'Anh', 'Manchester United', 80, 'Chuyên gia tạt bóng cánh phải số 1 lịch sử'),
        p('bruno-fernandes', 'Bruno Fernandes', 'POR', 'Bồ Đào Nha', 'Manchester United', 79, 'Phá kỷ lục 21 kiến tạo mùa 2025–26 · Tiến sát Top 10 EPL!'),
        p('henry', 'Thierry Henry', 'FRA', 'Pháp', 'Arsenal', 74, '20 kiến tạo trong 1 mùa (2002–03)')
      ]
    },

    {
      id: 'laliga-all',
      name: 'Lịch Sử La Liga (Tây Ban Nha)',
      short: 'La Liga',
      icon: '🇪🇸',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại lịch sử La Liga — nơi ngự trị của Lionel Messi & Cristiano Ronaldo (cập nhật 12/2026).',
      goals: [
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 474, 'KỶ LỤC VÔ TIỀN KHOÁNG HẬU: 474 bàn · 8× Pichichi · 10× La Liga!'),
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 311, '311 bàn chỉ trong 292 trận (1,07 bàn/trận)!'),
        p('telmo-zarra', 'Telmo Zarra', 'ESP', 'Tây Ban Nha', 'Athletic Bilbao', 251, 'Giữ kỷ lục La Liga suốt 59 năm · 6× Pichichi'),
        p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Real Madrid', 238, '4× La Liga · Pichichi 2022'),
        p('hugo-sanchez', 'Hugo Sánchez', 'MEX', 'Mexico', 'Atlético • Real Madrid • Rayo', 234, '5× Pichichi La Liga'),
        p('raul', 'Raúl González', 'ESP', 'Tây Ban Nha', 'Real Madrid', 228, '6× La Liga · 2× Pichichi'),
        p('di-stefano', 'Alfredo Di Stéfano', 'ARG', 'Argentina / TBN', 'Real Madrid • Espanyol', 227, '8× La Liga · 5× Pichichi'),
        p('antoine-griezmann', 'Antoine Griezmann', 'FRA', 'Pháp', 'Real Sociedad • Atlético • Barca', 205, ''),
        p('villa', 'David Villa', 'ESP', 'Tây Ban Nha', 'Zaragoza • Valencia • Barca • Atlético', 186, ''),
        p('suarez', 'Luis Suárez', 'URU', 'Uruguay', 'FC Barcelona • Atlético Madrid', 179, '5× La Liga · 40 bàn mùa 2015–16')
      ],
      assists: [
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'FC Barcelona', 192, 'KỶ LỤC KÉP: Vừa số 1 Ghi bàn (474) vừa số 1 Kiến tạo (192)!'),
        p('michel-gonzalez', 'Míchel González', 'ESP', 'Tây Ban Nha', 'Real Madrid', 147, '6× La Liga · Huyền thoại La Quinta del Buitre'),
        p('xavi', 'Xavi Hernández', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 129, '8× La Liga · 20 kiến tạo mùa 2008–09'),
        p('benzema', 'Karim Benzema', 'FRA', 'Pháp', 'Real Madrid', 106, '238 bàn + 106 kiến tạo cho Real Madrid'),
        p('dani-alves', 'Dani Alves', 'BRA', 'Brazil', 'Sevilla • FC Barcelona', 103, 'Hậu vệ kiến tạo vĩ đại nhất lịch sử La Liga!'),
        p('joaquin', 'Joaquín', 'ESP', 'Tây Ban Nha', 'Real Betis • Valencia • Málaga', 98, 'Đồng kỷ lục 622 trận ra sân La Liga'),
        p('cristiano-ronaldo', 'Cristiano Ronaldo', 'POR', 'Bồ Đào Nha', 'Real Madrid', 95, '406 lần đóng góp bàn thắng chỉ sau 292 trận!'),
        p('figo', 'Luís Figo', 'POR', 'Bồ Đào Nha', 'FC Barcelona • Real Madrid', 94, '4× La Liga · Quả Bóng Vàng 2000'),
        p('iniesta', 'Andrés Iniesta', 'ESP', 'Tây Ban Nha', 'FC Barcelona', 87, '9× La Liga cùng FC Barcelona'),
        p('antoine-griezmann', 'Antoine Griezmann', 'FRA', 'Pháp', 'Real Sociedad • Atlético • Barca', 86, 'Toàn diện bậc nhất kỷ nguyên hiện đại'),
        p('kroos', 'Toni Kroos', 'GER', 'Đức', 'Real Madrid', 76, 'Độ chính xác chuyền bóng >93% suốt 10 mùa'),
        p('modric', 'Luka Modrić', 'CRO', 'Croatia', 'Real Madrid', 74, 'Quả Bóng Vàng 2018 · Nhạc trưởng vĩ đại Bernabéu')
      ]
    },

    {
      id: 'seriea-all',
      name: 'Lịch Sử Serie A (Ý)',
      short: 'Serie A',
      icon: '🇮🇹',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại lịch sử Serie A — từ Silvio Piola, Nordahl, Meazza đến Totti, Baggio, Del Piero & Lautaro Martínez.',
      goals: [
        p('silvio-piola', 'Silvio Piola', 'ITA', 'Ý', 'Pro Vercelli • Lazio • Juve • Novara', 274, 'KỶ LỤC BẤT TỬ SERIE A suốt hơn 70 năm!'),
        p('totti', 'Francesco Totti', 'ITA', 'Ý', 'AS Roma', 250, 'Hoàng tử thành Rome · Kỷ lục ghi bàn cho 1 CLB Serie A'),
        p('gunnar-nordahl', 'Gunnar Nordahl', 'SWE', 'Thụy Điển', 'AC Milan • AS Roma', 225, '225 bàn/291 trận · Kỷ lục 5× Capocannoniere!'),
        p('giuseppe-meazza', 'Giuseppe Meazza', 'ITA', 'Ý', 'Inter Milan • AC Milan • Juventus', 216, 'Huyền thoại sân San Siro · 2× Vô địch World Cup'),
        p('antonio-di-natale', 'Antonio Di Natale', 'ITA', 'Ý', 'Empoli • Udinese', 209, '2× Capocannoniere liên tiếp cùng Udinese'),
        p('roberto-baggio', 'Roberto Baggio', 'ITA', 'Ý', 'Fiorentina • Juve • Milan • Inter • Brescia', 205, 'Đuôi Ngựa Thần Thánh · Quả Bóng Vàng 1993'),
        p('ciro-immobile', 'Ciro Immobile', 'ITA', 'Ý', 'Torino • Lazio', 201, '4× Capocannoniere · 36 bàn mùa 2019–20'),
        p('del-piero', 'Alessandro Del Piero', 'ITA', 'Ý', 'Juventus', 188, '6× Scudetto · Vua phá lưới 2007–08'),
        p('batistuta', 'Gabriel Batistuta', 'ARG', 'Argentina', 'Fiorentina • AS Roma • Inter', 183, ''),
        p('luca-toni', 'Luca Toni', 'ITA', 'Ý', 'Palermo • Fiorentina • Hellas Verona', 157, '2× Capocannoniere (2006 ở tuổi 29 & 2015 ở tuổi 38!)'),
        p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'Juventus • Inter Milan • AC Milan', 156, '5× Scudetto · 2× Capocannoniere'),
        p('lautaro-martinez', 'Lautaro Martínez', 'ARG', 'Argentina', 'Inter Milan', 139, '')
      ],
      assists: [
        p('totti', 'Francesco Totti', 'ITA', 'Ý', 'AS Roma', 139, 'KỶ LỤC KIẾN TẠO MỌI THỜI ĐẠI SERIE A (139)!'),
        p('rivera', 'Gianni Rivera', 'ITA', 'Ý', 'AC Milan', 134, 'Cậu Bé Vàng nước Ý · Quả Bóng Vàng 1969'),
        p('roberto-baggio', 'Roberto Baggio', 'ITA', 'Ý', 'Fiorentina • Juve • Inter • Brescia', 116, '205 bàn + 116 kiến tạo tuyệt mỹ'),
        p('del-piero', 'Alessandro Del Piero', 'ITA', 'Ý', 'Juventus', 108, 'Biểu tượng số 10 bất tử của Lão Bà'),
        p('pirlo', 'Andrea Pirlo', 'ITA', 'Ý', 'Brescia • AC Milan • Juventus', 96, 'Kiến trúc sư tuyến giữa vĩ đại nhất nước Ý'),
        p('marek-hamsik', 'Marek Hamšík', 'SVK', 'Slovakia', 'Napoli', 80, '2× Vua kiến tạo Serie A'),
        p('paulo-dybala', 'Paulo Dybala', 'ARG', 'Argentina', 'Palermo • Juventus • AS Roma', 78, 'La Joya — Nhạc trưởng kèo trái hàng đầu thập kỷ'),
        p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'Juventus • Inter • AC Milan', 64, 'Trung phong kiến tạo cực đỉnh'),
        p('kaka', 'Kaká', 'BRA', 'Brazil', 'AC Milan', 59, 'Quả Bóng Vàng 2007'),
        p('nedved', 'Pavel Nedvěd', 'CZE', 'CH Séc', 'Lazio • Juventus', 58, 'Quả Bóng Vàng 2003')
      ]
    },

    {
      id: 'bundesliga-all',
      name: 'Lịch Sử Bundesliga (Đức)',
      short: 'Bundesliga',
      icon: '🇩🇪',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại Bundesliga (1963–2026) — kỷ lục bất tử của Gerd Müller, Robert Lewandowski & Thomas Müller.',
      goals: [
        p('gerd-muller', 'Gerd Müller', 'GER', 'Đức', 'Bayern Munich', 365, 'KỶ LỤC BẤT TỬ BUNDESLIGA: 365 bàn / 427 trận · 7× VPL!'),
        p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Borussia Dortmund • Bayern Munich', 312, '41 bàn mùa 2020–21 · 7× Torjägerkanone'),
        p('klaus-fischer', 'Klaus Fischer', 'GER', 'Đức', 'Schalke 04 • 1. FC Köln', 268, 'Ông hoàng xe đạp chổng ngược'),
        p('jupp-heynckes', 'Jupp Heynckes', 'GER', 'Đức', 'Borussia Mönchengladbach', 220, 'Huyền thoại vĩ đại cả trên sân lẫn ghế HLV'),
        p('claudio-pizarro', 'Claudio Pizarro', 'PER', 'Peru', 'Werder Bremen • Bayern Munich', 197, 'Chân sút Nam Mỹ số 1 lịch sử Bundesliga'),
        p('rummenigge', 'Karl-Heinz Rummenigge', 'GER', 'Đức', 'Bayern Munich', 162, '2× Quả Bóng Vàng · 3× Vua phá lưới Bundesliga'),
        p('marco-reus', 'Marco Reus', 'GER', 'Đức', 'Mönchengladbach • Dortmund', 156, '156 bàn + 101 kiến tạo tại Bundesliga'),
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich', 150, '150 bàn + 211 kiến tạo — 12× Vô địch Bundesliga!'),
        p('jurgen-klinsmann', 'Jürgen Klinsmann', 'GER', 'Đức', 'Stuttgart • Bayern Munich', 110, 'Vua phá lưới Bundesliga 1987–88'),
        p('kane', 'Harry Kane', 'ENG', 'Anh', 'Bayern Munich', 102, '')
      ],
      assists: [
        p('muller-thomas', 'Thomas Müller', 'GER', 'Đức', 'Bayern Munich', 211, 'KỶ LỤC VÔ TIỀN KHOÁNG HẬU: 211 kiến tạo (hơn người thứ 2 tới 91)!'),
        p('franck-ribery', 'Franck Ribéry', 'FRA', 'Pháp', 'Bayern Munich', 120, '9× Bundesliga · 3× Vua kiến tạo'),
        p('marco-reus', 'Marco Reus', 'GER', 'Đức', 'Mönchengladbach • Dortmund', 101, 'Người thứ 3 vượt mốc 100 kiến tạo Bundesliga'),
        p('joshua-kimmich', 'Joshua Kimmich', 'GER', 'Đức', 'Bayern Munich', 94, 'Đang tiến sát cột mốc 100 kiến tạo Bundesliga'),
        p('lewandowski', 'Robert Lewandowski', 'POL', 'Ba Lan', 'Dortmund • Bayern Munich', 75, '387 lần đóng góp bàn thắng tại Bundesliga'),
        p('robben', 'Arjen Robben', 'NED', 'Hà Lan', 'Bayern Munich', 69, 'Đôi cánh huyền thoại Robbery cùng Ribéry'),
        p('lahm', 'Philipp Lahm', 'GER', 'Đức', 'Stuttgart • Bayern Munich', 64, 'Hậu vệ cánh kiến tạo mẫu mực nhất nước Đức'),
        p('klose', 'Miroslav Klose', 'GER', 'Đức', 'Kaiserslautern • Bremen • Bayern', 59, 'Vua kiến tạo Bundesliga 2005–06'),
        p('florian-wirtz', 'Florian Wirtz', 'GER', 'Đức', 'Bayer Leverkusen', 55, 'Đạt 55 kiến tạo khi mới 22 tuổi!'),
        p('michael-olise', 'Michael Olise', 'FRA', 'Pháp', 'Bayern Munich', 42, '42 kiến tạo chỉ sau 2,5 mùa Bundesliga!')
      ]
    },

    {
      id: 'ligue1-all',
      name: 'Lịch Sử Ligue 1 (Pháp)',
      short: 'Ligue 1',
      icon: '🇫🇷',
      desc: 'Bảng vàng Top ghi bàn & Top kiến tạo mọi thời đại lịch sử Ligue 1 — từ Delio Onnis (299 bàn), Papin đến Mbappé, Cavani, Ibrahimović & Dimitri Payet.',
      goals: [
        p('delio-onnis', 'Delio Onnis', 'ARG', 'Argentina', 'Reims • Monaco • Tours • Toulon', 299, 'KỶ LỤC BẤT TỬ LIGUE 1: 299 bàn · 5× Vua phá lưới!'),
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'AS Monaco • PSG', 191, '6 mùa liên tiếp Vua phá lưới Ligue 1 (2019–2024)'),
        p('just-fontaine', 'Just Fontaine', 'FRA', 'Pháp', 'OGC Nice • Stade de Reims', 164, '164 bàn chỉ trong 200 trận Ligue 1'),
        p('alexandre-lacazette', 'Alexandre Lacazette', 'FRA', 'Pháp', 'Olympique Lyonnais', 161, ''),
        p('papin', 'Jean-Pierre Papin', 'FRA', 'Pháp', 'Olympique de Marseille', 156, '5 mùa liên tiếp Vua phá lưới (1988–1992) · Quả Bóng Vàng 1991'),
        p('edinson-cavani', 'Edinson Cavani', 'URU', 'Uruguay', 'Paris Saint-Germain', 138, '2× Vua phá lưới Ligue 1 · 6× Vô địch'),
        p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'Paris Saint-Germain', 113, '113 bàn chỉ trong 122 trận Ligue 1!'),
        p('jonathan-david', 'Jonathan David', 'CAN', 'Canada', 'Lille OSC', 87, 'Vô địch Ligue 1 2020–21 cùng Lille'),
        p('neymar', 'Neymar', 'BRA', 'Brazil', 'Paris Saint-Germain', 82, '82 bàn + 50 kiến tạo chỉ sau 112 trận Ligue 1'),
        p('dembele', 'Ousmane Dembélé', 'FRA', 'Pháp', 'Rennes • PSG', 48, '')
      ],
      assists: [
        p('dimitri-payet', 'Dimitri Payet', 'FRA', 'Pháp', 'Nantes • Saint-Étienne • Lille • OM', 115, 'KỶ LỤC KIẾN TẠO MỌI THỜI ĐẠI LIGUE 1 (115)!'),
        p('di-maria', 'Ángel Di María', 'ARG', 'Argentina', 'Paris Saint-Germain', 72, 'Kỷ lục 18 kiến tạo/1 mùa (2015–16) · 2× Vua kiến tạo'),
        p('mbappe', 'Kylian Mbappé', 'FRA', 'Pháp', 'AS Monaco • PSG', 61, 'Vua kiến tạo 2021–22 · 252 G+A tại Ligue 1'),
        p('juninho-pernambucano', 'Juninho Pernambucano', 'BRA', 'Brazil', 'Olympique Lyonnais', 60, '7× Ligue 1 liên tiếp cùng Lyon'),
        p('neymar', 'Neymar', 'BRA', 'Brazil', 'Paris Saint-Germain', 50, '50 kiến tạo chỉ sau 112 trận'),
        p('dembele', 'Ousmane Dembélé', 'FRA', 'Pháp', 'Rennes • PSG', 45, 'Vua kiến tạo Ligue 1 2023–24'),
        p('eden-hazard', 'Eden Hazard', 'BEL', 'Bỉ', 'Lille OSC', 39, 'Vua kiến tạo Ligue 1 2011–12 (16)'),
        p('ibrahimovic', 'Zlatan Ibrahimović', 'SWE', 'Thụy Điển', 'Paris Saint-Germain', 35, '3× Cầu thủ xuất sắc nhất Ligue 1'),
        p('messi', 'Lionel Messi', 'ARG', 'Argentina', 'Paris Saint-Germain', 30, '30 kiến tạo chỉ sau 58 trận (Vua kiến tạo 2022–23)')
      ]
    }
  ];

  const asian = ALLTIME_BOARDS.find(b => b.id === 'asian-all');
  const asean = { id: 'asean-all', icon: '🌏', name: 'ASEAN Cup', short: 'ASEAN Cup', desc: 'Thống kê giải vô địch bóng đá Đông Nam Á (AFF Cup / ASEAN Cup).' };
  for (const key of ['goals', 'assists']) {
    asean[key] = asian[key].filter(p => p.team.includes('ASEAN Cup'));
    asian[key] = asian[key].filter(p => !asean[key].includes(p));
  }
  ALLTIME_BOARDS.push(asean);
  for (const board of ALLTIME_BOARDS) board.goals.sort((a,b) => b.val - a.val);
  if (typeof window === 'undefined') {
    module.exports = ALLTIME_BOARDS;
    return;
  }
  window.STATS_SEASON_COMPETITIONS = SEASON_COMPETITIONS;
  window.STATS_ALLTIME_BOARDS = ALLTIME_BOARDS;
})();
