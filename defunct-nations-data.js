// ============================================================================
// DỮ LIỆU CHUYÊN TRANG: CÁC ĐỘI TUYỂN QUỐC GIA ĐÃ GIẢI THỂ / TỪNG TỒN TẠI
// (Liên Xô, Nam Tư, Tiệp Khắc, Tây Đức, Đông Đức, Serbia & Montenegro, SNG/CIS,
//  Saarland, Đông Ấn Hà Lan, Zaire, Antille thuộc Hà Lan, CH Ả Rập Thống Nhất,
//  VNCH & VNDCCH, Bắc/Nam Yemen, Ireland Thống Nhất, Rhodesia, CH Khmer, Bohemia)
// ============================================================================
window.DEFUNCT_NATIONS_CATEGORIES = [
  { id: 'ALL', label: 'Tất cả (20 ĐTQG)' },
  { id: 'breakup', label: 'Tan rã / Tách nước' },
  { id: 'reunification', label: 'Tái thống nhất / Hợp nhất' },
  { id: 'regime', label: 'Đổi chế độ / Phi thực dân hóa' },
  { id: 'transition', label: 'Chuyển tiếp đặc biệt' }
];

window.DEFUNCT_NATIONS_DATA = [
  {
    id: 'ussr',
    crest: 'assets/defunct-crests/ussr.webp',
    name: 'Liên Xô (CCCP)',
    nameEn: 'Soviet Union (USSR)',
    code: 'URS',
    years: '1923 – 1991',
    confed: 'UEFA',
    region: 'Châu Âu & Á-Âu',
    category: 'breakup',
    categoryLabel: 'Tan rã liên bang',
    dissolutionDate: '26/12/1991',
    dissolutionCause: 'Liên bang Cộng hòa Xã hội Chủ nghĩa Xô viết tan rã cuối năm 1991, tách thành 15 quốc gia độc lập (12 nước tạm thi đấu chung dưới tên SNG/CIS tại EURO 1992).',
    fifaSuccessor: { code: 'RUS', name: 'Nga' },
    flagBadge: '☭',
    accentColor: '#CC1D24',
    stats: {
      matches: '372 trận',
      record: '204T · 91H · 77B',
      worldCups: '7 lần (Hạng 4 năm 1966)',
      continental: '1 VĐ EURO (1960) · 3 Á quân (1964, 1972, 1988)',
      olympics: '2 HCV Olympic (1956, 1988) · 3 HCĐ',
      topScorer: 'Oleg Blokhin (42 bàn)',
      mostCapped: 'Oleg Blokhin (112 trận)'
    },
    highlights: [
      'Vô địch kỳ EURO đầu tiên trong lịch sử năm 1960 tại Paris (thắng Nam Tư 2–1 sau hiệp phụ).',
      'Sở hữu 3 Quả Bóng Vàng châu Âu: Lev Yashin (1963 — thủ môn duy nhất lịch sử), Oleg Blokhin (1975) và Igor Belanov (1986).',
      '2 lần giành Huy chương Vàng Olympic (Melbourne 1956 và Seoul 1988).'
    ],
    legends: ['Lev Yashin', 'Oleg Blokhin', 'Igor Belanov', 'Rinat Dasayev', 'Valeriy Lobanovskyi (HLV)', 'Eduard Streltsov'],
    kits: [
      { year: 1960, label: 'EURO 1960 (Vô địch)', brand: 'Cổ điển', photo: 'assets/cutouts/champions/RUS-1960.webp?v=20261225rus2', desc: 'Áo đỏ cổ điển chữ CCCP trắng trước ngực — chiếc áo vô địch EURO đầu tiên lịch sử.' },
      { year: 1966, label: 'World Cup 1966 (Hạng 4)', brand: 'Cổ điển', photo: 'assets/cutouts/tournaments/RUS-1966-worldcup.webp?v=20261225rus2', desc: 'Thành tích tốt nhất của Liên Xô tại World Cup cùng thủ thành huyền thoại Lev Yashin.' },
      { year: 1986, label: 'World Cup 1986', brand: 'Adidas', photo: 'assets/cutouts/tournaments/RUS-1986-worldcup.webp?v=20261225rus2', desc: 'Thế hệ vàng Dynamo Kyiv của Lobanovskyi với cú đè bẹp Hungary 6–0.' },
      { year: 1988, label: 'EURO 1988 (Á quân)', brand: 'Adidas', photo: 'assets/cutouts/history/RUS/rus-1988-home.webp?v=20261225rus2', desc: 'Mẫu áo đỏ Adidas mang tính biểu tượng đưa Liên Xô vào chung kết EURO 1988.' },
      { year: 1990, label: 'World Cup 1990', brand: 'Adidas', photo: 'assets/cutouts/history/RUS/rus-1990-home.webp?v=20261225rus2', desc: 'Kỳ World Cup cuối cùng của Liên Xô trước khi tan rã.' }
    ],
    successors: [
      { code: 'RUS', name: 'Nga', note: 'Kế thừa kỷ lục FIFA' },
      { code: 'UKR', name: 'Ukraina' },
      { code: 'BLR', name: 'Belarus' },
      { code: 'GEO', name: 'Gruzia' },
      { code: 'ARM', name: 'Armenia' },
      { code: 'AZE', name: 'Azerbaijan' },
      { code: 'KAZ', name: 'Kazakhstan' },
      { code: 'UZB', name: 'Uzbekistan' },
      { code: 'LTU', name: 'Litva' },
      { code: 'LVA', name: 'Latvia' },
      { code: 'EST', name: 'Estonia' },
      { code: 'MDA', name: 'Moldova' },
      { code: 'KGZ', name: 'Kyrgyzstan' },
      { code: 'TJK', name: 'Tajikistan' },
      { code: 'TKM', name: 'Turkmenistan' }
    ],
    story: 'Đội tuyển Liên Xô (CCCP) từng là một trong những thế lực đáng gờm nhất bóng đá thế giới thế kỷ 20. Nổi tiếng với thứ bóng đá khoa học, kỷ luật thể lực và tư duy pressing hiện đại do HLV Valeriy Lobanovskyi xây dựng, Liên Xô vô địch EURO đầu tiên năm 1960, 3 lần về nhì châu Âu và 2 lần đoạt HCV Olympic. Sau khi Liên Xô giải thể tháng 12/1991, di sản bóng đá khổng lồ ấy chia tách thành 15 đội tuyển quốc gia tại cả UEFA lẫn AFC.'
  },
  {
    id: 'yugoslavia',
    crest: 'assets/defunct-crests/yugoslavia.webp',
    name: 'Nam Tư (SFR Yugoslavia)',
    nameEn: 'SFR Yugoslavia',
    code: 'YUG',
    years: '1920 – 1992',
    confed: 'UEFA',
    region: 'Châu Âu (Balkan)',
    category: 'breakup',
    categoryLabel: 'Tan rã liên bang',
    dissolutionDate: '27/04/1992',
    dissolutionCause: 'Chiến tranh Nam Tư bùng phát (1991–1992) khiến liên bang tan rã. Đội tuyển Nam Tư bị loại khỏi EURO 1992 ngay trước giờ khai mạc (nhường suất cho Đan Mạch — đội sau đó vô địch).',
    fifaSuccessor: { code: 'SRB', name: 'Serbia' },
    flagBadge: '★',
    accentColor: '#1E52A8',
    stats: {
      matches: '502 trận',
      record: '245T · 113H · 144B',
      worldCups: '8 lần (2 lần Hạng 4: 1930, 1962)',
      continental: '2 Á quân EURO (1960, 1968) · Hạng 4 (1976)',
      olympics: '1 HCV (1960) · 3 HCB (1948, 1952, 1956) · 1 HCĐ',
      topScorer: 'Stjepan Bobek (38 bàn)',
      mostCapped: 'Dragan Džajić (85 trận)'
    },
    highlights: [
      'Được mệnh danh là "Brazil của châu Âu" nhờ lối đá kỹ thuật hào hoa kết hợp tinh hoa Croatia, Serbia, Bosnia, Slovenia...',
      'Dự kỳ World Cup đầu tiên 1930 tại Uruguay và vào thẳng Bán kết.',
      'Thế hệ vàng vô địch U20 World Cup 1987 (Šuker, Boban, Prosinečki, Mijatović, Savićević) chưa kịp chinh phục EURO 1992 cùng nhau vì chiến tranh.'
    ],
    legends: ['Dragan Džajić', 'Dragan Stojković', 'Dejan Savićević', 'Robert Prosinečki', 'Davor Šuker', 'Safet Sušić'],
    kits: [
      { year: 1930, label: 'World Cup 1930 (Bán kết)', brand: 'Cổ điển', photo: 'assets/cutouts/tournaments/SRB-1930-worldcup.webp?v=20261225srb1', desc: 'Áo xanh lam cổ điển tại kỳ World Cup khai sinh ở Uruguay.' },
      { year: 1962, label: 'World Cup 1962 (Hạng 4)', brand: 'Cổ điển', photo: 'assets/cutouts/tournaments/SRB-1962-worldcup.webp?v=20261225srb1', desc: 'Đánh bại Tây Đức ở tứ kết Chile 1962 để tái lập thành tích hạng 4 thế giới.' },
      { year: 1974, label: 'World Cup 1974', brand: 'Adidas', photo: 'assets/cutouts/tournaments/SRB-1974-worldcup.webp?v=20261225srb1', desc: 'Áo Adidas xanh hoàng gia — ghi dấu chiến thắng kỷ lục 9–0 trước Zaire.' },
      { year: 1990, label: 'World Cup 1990 (Tứ kết)', brand: 'Adidas', photo: 'assets/cutouts/tournaments/SRB-1990-worldcup.webp?v=20261225srb1', desc: 'Kỳ World Cup cuối cùng của Nam Tư thống nhất; Dragan Stojković tỏa sáng rực rỡ hạ Tây Ban Nha.' }
    ],
    successors: [
      { code: 'SRB', name: 'Serbia', note: 'Kế thừa kỷ lục FIFA' },
      { code: 'CRO', name: 'Croatia', note: 'Á quân WC 2018 · Hạng 3 WC 1998, 2022' },
      { code: 'SVN', name: 'Slovenia' },
      { code: 'BIH', name: 'Bosnia & Herzegovina' },
      { code: 'MKD', name: 'Bắc Macedonia' },
      { code: 'MNE', name: 'Montenegro' },
      { code: 'KOS', name: 'Kosovo', note: 'Gia nhập FIFA 2016' }
    ],
    story: 'Bóng đá Nam Tư được giới chuyên môn tôn vinh là "Brazil của châu Âu" — một lò đào tạo thiên tài không ngừng nghỉ suốt 7 thập kỷ. Nỗi tiếc nuối lớn nhất lịch sử túc cầu là thế hệ vàng đầu thập niên 1990 (Prosinečki, Boban, Šuker, Stojković, Savićević, Mijatović, Mihajlović) bị chia cắt bởi nội chiến đúng vào đỉnh cao phong độ. Từ đống tro tàn của Nam Tư, 7 đội tuyển quốc gia ra đời — nổi bật nhất là Croatia với 3 tấm huy chương World Cup.'
  },
  {
    id: 'czechoslovakia',
    crest: 'assets/defunct-crests/czechoslovakia.webp',
    name: 'Tiệp Khắc (Czechoslovakia)',
    nameEn: 'Czechoslovakia',
    code: 'TCH',
    years: '1920 – 1993',
    confed: 'UEFA',
    region: 'Trung Âu',
    category: 'breakup',
    categoryLabel: 'Tách nước hòa bình',
    dissolutionDate: '01/01/1993 (Đội tuyển đá nốt vòng loại WC đến 17/11/1993)',
    dissolutionCause: '"Cuộc ly hôn Nhung" hòa bình tách Liên bang Tiệp Khắc thành Cộng hòa Séc và Slovakia. Trong năm 1993, hai nước vẫn thi đấu chung dưới tên gọi RČS để hoàn tất vòng loại World Cup 1994.',
    fifaSuccessor: { code: 'CZE', name: 'Cộng hòa Séc' },
    flagBadge: '🦁',
    accentColor: '#C81E2B',
    stats: {
      matches: '499 trận',
      record: '227T · 123H · 149B',
      worldCups: '8 lần (2 lần Á quân: 1934, 1962)',
      continental: '1 VĐ EURO (1976) · 2 Hạng 3 (1960, 1980)',
      olympics: '1 HCV (1980) · 1 HCB (1964)',
      topScorer: 'Antonín Puč (34 bàn)',
      mostCapped: 'Zdeněk Nehoda (90 trận)'
    },
    highlights: [
      'Vô địch EURO 1976 tại Belgrade với cú đá luân lưu "Panenka" bất tử của Antonín Panenka vào lưới Tây Đức.',
      '2 lần vào Chung kết World Cup (1934 thua Ý 1–2 sau hiệp phụ; 1962 thua Brazil 1–3).',
      'Josef Masopust giành Quả Bóng Vàng 1962; giành HCV Olympic Moscow 1980.'
    ],
    legends: ['Josef Masopust', 'Antonín Panenka', 'František Plánička', 'Oldřich Nejedlý', 'Ivo Viktor', 'Tomáš Skuhravý'],
    kits: [
      { year: 1934, label: 'World Cup 1934 (Á quân)', brand: 'Cổ điển', photo: 'assets/cutouts/tournaments/CZE-1934-worldcup.webp?v=20261225cze2', desc: 'Áo đỏ cổ điển cùng Vua phá lưới World Cup 1934 Oldřich Nejedlý.' },
      { year: 1962, label: 'World Cup 1962 (Á quân)', brand: 'Cổ điển', photo: 'assets/cutouts/tournaments/CZE-1962-worldcup.webp?v=20261225cze2', desc: 'Chiếc áo trắng đưa Josef Masopust và Tiệp Khắc vào trận chung kết Chile 1962.' },
      { year: 1976, label: 'EURO 1976 (Vô địch)', brand: 'Adidas', photo: 'assets/cutouts/champions/CZE-1976.webp?v=20261225cze2', desc: 'Chiếc áo đỏ bất tử của đêm chung kết Belgrade và cú sục bóng Panenka.' },
      { year: 1990, label: 'World Cup 1990 (Tứ kết)', brand: 'Adidas', photo: 'assets/cutouts/tournaments/CZE-1990-worldcup.webp?v=20261225cze2', desc: 'Kỳ World Cup cuối cùng của Tiệp Khắc, lọt vào tới Tứ kết tại Ý.' }
    ],
    successors: [
      { code: 'CZE', name: 'Cộng hòa Séc', note: 'Á quân EURO 1996 · Bán kết EURO 2004' },
      { code: 'SVK', name: 'Slovakia', note: 'Vòng 1/8 WC 2010 · EURO 2016, 2020, 2024' }
    ],
    story: 'Tiệp Khắc là cường quốc bóng đá hàng đầu Trung Âu suốt thế kỷ 20, đóng góp tới 8 cầu thủ Slovakia trong đội hình xuất phát vô địch EURO 1976 bên cạnh các ngôi sao người Séc. Khác với bi kịch Nam Tư, "Cuộc ly hôn Nhung" diễn ra hoàn toàn hòa bình — cả hai quốc gia thậm chí còn chơi nốt vòng loại World Cup 1994 cùng nhau dưới tên RČS trước khi chính thức chia đôi di sản.'
  },
  {
    id: 'west-germany',
    crest: 'assets/defunct-crests/west-germany.webp',
    name: 'Tây Đức (CHLB Đức · FRG)',
    nameEn: 'West Germany (FRG)',
    code: 'FRG',
    years: '1950 – 1990',
    confed: 'UEFA',
    region: 'Tây Âu',
    category: 'reunification',
    categoryLabel: 'Tái thống nhất đất nước',
    dissolutionDate: '03/10/1990',
    dissolutionCause: 'Bức tường Berlin sụp đổ (1989) dẫn tới sự kiện tái thống nhất nước Đức ngày 3/10/1990. Tây Đức và Đông Đức hợp nhất thành Đội tuyển Đức thống nhất (DFB kế thừa toàn bộ thành tích Tây Đức).',
    fifaSuccessor: { code: 'GER', name: 'Đức' },
    flagBadge: '🦅',
    accentColor: '#E5B82E',
    stats: {
      matches: '366 trận',
      record: '218T · 82H · 66B',
      worldCups: '10 lần · 3 VĐ (1954, 1974, 1990) · 3 Á quân',
      continental: '2 VĐ EURO (1972, 1980) · 1 Á quân (1976)',
      olympics: 'HCĐ Olympic 1988',
      topScorer: 'Gerd Müller (68 bàn / 62 trận)',
      mostCapped: 'Franz Beckenbauer (103 trận thời FRG)'
    },
    highlights: [
      'Giai đoạn 1954–1990 là đế chế ổn định bậc nhất lịch sử: 6 lần vào chung kết World Cup, vô địch 3 lần.',
      '"Phép màu thành Bern" 1954 đánh bại Hungary bất bại để vực dậy tinh thần nước Đức sau chiến tranh.',
      'Vô địch World Cup Italia 1990 ngay trước lễ thống nhất đất nước chỉ 3 tháng.'
    ],
    legends: ['Franz Beckenbauer', 'Gerd Müller', 'Lothar Matthäus', 'Karl-Heinz Rummenigge', 'Fritz Walter', 'Sepp Maier'],
    kits: [
      { year: 1954, label: 'World Cup 1954 (Vô địch)', brand: 'Cổ điển', photo: 'assets/cutouts/champions/GER-1954.webp?v=20261218ntw1', desc: 'Áo trắng cổ dây rút của "Phép màu thành Bern".' },
      { year: 1974, label: 'World Cup 1974 (Vô địch)', brand: 'Adidas', photo: 'assets/cutouts/champions/GER-1974.webp?v=20261224ger2', desc: 'Franz Beckenbauer và Gerd Müller nâng cúp vàng ngay trên sân nhà Munich.' },
      { year: 1980, label: 'EURO 1980 (Vô địch)', brand: 'Adidas', photo: 'assets/cutouts/champions/GER-1980.webp?v=20261224ger2', desc: 'Chức vô địch châu Âu thứ hai của Tây Đức tại Rome.' },
      { year: 1990, label: 'World Cup 1990 (Vô địch)', brand: 'Adidas', photo: 'assets/cutouts/de-1990.webp?v=20261224ger2', desc: 'Kiệt tác dải băng tam sắc gấp khúc — chiếc áo cuối cùng và huy hoàng nhất thời Tây Đức.' }
    ],
    successors: [
      { code: 'GER', name: 'Đức (Thống nhất)', note: 'Kế thừa 3 sao World Cup & 2 EURO của Tây Đức' }
    ],
    story: 'Đội tuyển Tây Đức (FRG) ra đời sau sự chia cắt nước Đức hậu Thế chiến II và nhanh chóng trở thành cỗ máy chiến thắng đáng sợ nhất hành tinh. Với 3 chức vô địch World Cup (1954, 1974, 1990) và 2 chức vô địch EURO (1972, 1980), Tây Đức khép lại kỷ nguyên 40 năm chia cắt bằng ngôi vương Italia 1990 trước khi hòa chung một nhà với Đông Đức.'
  },
  {
    id: 'east-germany',
    crest: 'assets/defunct-crests/east-germany.webp',
    name: 'Đông Đức (CHDC Đức · DDR)',
    nameEn: 'East Germany (GDR / DDR)',
    code: 'GDR',
    years: '1952 – 1990',
    confed: 'UEFA',
    region: 'Trung Âu',
    category: 'reunification',
    categoryLabel: 'Tái thống nhất đất nước',
    dissolutionDate: '03/10/1990 (Trận cuối: thắng Bỉ 2–0 ngày 12/09/1990)',
    dissolutionCause: 'Nước Đức tái thống nhất ngày 3/10/1990. Liên đoàn bóng đá Đông Đức (DFV) sáp nhập vào DFB; các ngôi sao Đông Đức như Matthias Sammer, Ulf Kirsten, Thomas Doll khoác áo ĐT Đức thống nhất.',
    fifaSuccessor: { code: 'GER', name: 'Đức' },
    flagBadge: '⚒',
    accentColor: '#1C5EC2',
    stats: {
      matches: '293 trận',
      record: '138T · 69H · 86B',
      worldCups: '1 lần (1974 — Vòng 2, đánh bại Tây Đức 1–0)',
      continental: 'Chưa từng dự VCK EURO',
      olympics: '1 HCV (1976) · 1 HCB (1980) · 2 HCĐ (1964, 1972)',
      topScorer: 'Joachim Streich (55 bàn)',
      mostCapped: 'Joachim Streich (102 trận)'
    },
    highlights: [
      'Cơn địa chấn lịch sử ngày 22/6/1974 tại Hamburg: Jürgen Sparwasser ghi bàn duy nhất giúp Đông Đức thắng Tây Đức 1–0 ngay tại World Cup 1974.',
      'Giành HCV Olympic Montreal 1976 (thắng Ba Lan 3–1 ở chung kết) và thống trị bóng đá Olympic suốt thập niên 1970.',
      'Sản sinh Quả Bóng Vàng 1996 Matthias Sammer — người ghi cả 2 bàn trong trận đấu cuối cùng lịch sử của Đông Đức (thắng Bỉ 2–0).'
    ],
    legends: ['Jürgen Sparwasser', 'Joachim Streich', 'Matthias Sammer', 'Jürgen Croy', 'Hans-Jürgen Dörner', 'Ulf Kirsten'],
    kits: [
      { year: 1974, label: 'World Cup 1974 (Sân nhà — Xanh DDR)', brand: 'Cổ điển', photo: 'assets/defunct-kits/ddr-1974-home.webp', primary: '#1E5CC6', secondary: '#FFFFFF', shorts: '#FFFFFF', collarLabel: 'Cổ tim viền trắng · Chữ DDR + Quốc huy ngực trái', material: 'Cotton thể thao cổ điển thập niên 1970', desc: 'Áo xanh lam in chữ DDR trắng trước ngực — chứng nhân chiến thắng 1–0 lịch sử trước Tây Đức tại Hamburg.' },
      { year: 1974, label: 'World Cup 1974 (Sân khách — Trắng)', brand: 'Cổ điển', photo: 'assets/defunct-kits/ddr-1974-away.webp', primary: '#F3F5F8', secondary: '#1E5CC6', shorts: '#1E5CC6', collarLabel: 'Cổ tim xanh lam · Chữ DDR xanh ngực trái', material: 'Cotton thể thao cổ điển thập niên 1970', desc: 'Bộ áo sân khách trắng chữ DDR xanh lam thường dùng tại vòng bảng World Cup 1974 và Olympic.' },
      { year: 1990, label: 'Trận đấu cuối cùng 1990 (Sân nhà)', brand: 'Adidas', photo: 'assets/defunct-kits/ddr-1990-home.webp', primary: '#F8FAFC', secondary: '#1D4ED8', shorts: '#1D4ED8', collarLabel: 'Cổ tim xanh trắng · Tay dài 3 sọc Adidas vai', material: 'Polyester dệt Adidas Originals cuối thập niên 1980', desc: 'Áo trắng tay dài Adidas 3 sọc xanh mà Matthias Sammer lập cú đúp hạ Bỉ 2–0 tại Brussels để khép lại lịch sử bóng đá Đông Đức.' }
    ],
    successors: [
      { code: 'GER', name: 'Đức (Thống nhất)', note: 'Sáp nhập DFV vào DFB ngày 20/11/1990' }
    ],
    story: 'Dù chỉ 1 lần dự VCK World Cup (1974) và chưa từng góp mặt tại EURO, Đông Đức (DDR) lại để lại hai dấu ấn bất tử: đánh bại người anh em Tây Đức 1–0 ngay trên đất Tây Đức tại World Cup 1974 bằng pha lập công của Jürgen Sparwasser, và đoạt HCV Olympic 1976. Một chi tiết thú vị: vì chỉ thắng Tây Đức ở trận duy nhất hai đội gặp nhau, Đông Đức rời lịch sử với tỷ lệ thắng 100% trước Tây Đức!'
  },
  {
    id: 'serbia-montenegro',
    crest: 'assets/defunct-crests/serbia-montenegro.webp',
    name: 'Serbia & Montenegro (FR Yugoslavia)',
    nameEn: 'Serbia and Montenegro / FR Yugoslavia',
    code: 'SCG',
    years: '1992 – 2006',
    confed: 'UEFA',
    region: 'Châu Âu (Balkan)',
    category: 'breakup',
    categoryLabel: 'Tách nước trưng cầu dân ý',
    dissolutionDate: '03/06/2006 (Đá nốt World Cup 2006 đến 21/06/2006)',
    dissolutionCause: 'Montenegro trưng cầu dân ý tuyên bố độc lập tháng 6/2006 — đúng 1 tuần trước khi World Cup 2006 khai mạc! Đội tuyển đã giành vé nên vẫn đá nốt giải dưới tên Serbia & Montenegro rồi chính thức giải thể.',
    fifaSuccessor: { code: 'SRB', name: 'Serbia' },
    flagBadge: '🦅',
    accentColor: '#1D4C9A',
    stats: {
      matches: '112 trận',
      record: '55T · 30H · 27B',
      worldCups: '2 lần (1998 — Vòng 1/8; 2006 — Vòng bảng)',
      continental: '1 lần dự EURO (2000 — Tứ kết)',
      olympics: 'Dự Olympic 2004',
      topScorer: 'Savo Milošević (35 bàn)',
      mostCapped: 'Savo Milošević (101 trận)'
    },
    highlights: [
      'Sở hữu hàng phòng ngự thép "Famous Four" (Gavrančić, Vidić, Krstajić, Dragutinović) chỉ thủng lưới đúng 1 bàn sau 10 trận vòng loại World Cup 2006.',
      'Lọt vào Vòng 1/8 World Cup 1998 và Tứ kết EURO 2000 (Savo Milošević đồng Vua phá lưới EURO 2000 với 5 bàn).',
      'Trường hợp hiếm hoi nhất lịch sử World Cup: thi đấu tại Đức 2006 dù quốc gia trên danh nghĩa đã tách đôi vài ngày trước khai mạc.'
    ],
    legends: ['Predrag Mijatović', 'Siniša Mihajlović', 'Savo Milošević', 'Dejan Stanković', 'Nemanja Vidić', 'Mateja Kežman'],
    kits: [
      { year: 1998, label: 'World Cup 1998 (CHLB Nam Tư)', brand: 'Adidas', photo: 'assets/cutouts/tournaments/SRB-1998-worldcup.webp?v=20261225srb1', desc: 'Áo xanh lam Adidas tại World Cup Pháp 1998 — lọt vào vòng 1/8.' },
      { year: 2000, label: 'EURO 2000 (Tứ kết)', brand: 'Adidas', photo: 'assets/cutouts/tournaments/SRB-2000-euro.webp?v=20261225srb1', desc: 'Savo Milošević giành danh hiệu đồng Vua phá lưới EURO 2000.' },
      { year: 2006, label: 'World Cup 2006 (Sân nhà)', brand: 'Lotto', photo: 'assets/cutouts/history/SRB/2006-home-22849.webp?v=20261225srb1', desc: 'Chiếc áo cuối cùng của Serbia & Montenegro tại World Cup 2006 ở Đức.' },
      { year: 2006, label: 'World Cup 2006 (Sân khách)', brand: 'Lotto', photo: 'assets/cutouts/history/SRB/2006-away-69386.webp?v=20261225srb1', desc: 'Mẫu sân khách trắng Lotto sử dụng tại giải đấu chia tay năm 2006.' }
    ],
    successors: [
      { code: 'SRB', name: 'Serbia', note: 'Kế thừa kỷ lục FIFA' },
      { code: 'MNE', name: 'Montenegro', note: 'Gia nhập FIFA 2007' },
      { code: 'KOS', name: 'Kosovo', note: 'Gia nhập FIFA 2016' }
    ],
    story: 'Sau khi 4 nước cộng hòa tách khỏi Nam Tư cũ năm 1991–1992, Serbia và Montenegro lập nên CHLB Nam Tư (từ 2003 đổi tên thành Liên minh Serbia & Montenegro). Ở kỳ World Cup 2006, đội tuyển ra sân trong bối cảnh hoàn toàn đặc biệt: Montenegro vừa chính thức độc lập chỉ vài ngày trước giải, khiến "bảng tử thần" cùng Argentina và Hà Lan trở thành lời chia tay buồn của đội bóng xanh lam.'
  },
  {
    id: 'cis',
    crest: 'assets/defunct-crests/cis.webp',
    name: 'SNG / CIS (Cộng đồng các Quốc gia Độc lập)',
    nameEn: 'CIS (Commonwealth of Independent States)',
    code: 'CIS',
    years: '01/1992 – 06/1992',
    confed: 'UEFA',
    region: 'Châu Âu & Á-Âu',
    category: 'transition',
    categoryLabel: 'Đội tuyển chuyển tiếp',
    dissolutionDate: '18/06/1992',
    dissolutionCause: 'Liên Xô đã giành vé dự EURO 1992 nhưng tan rã cuối năm 1991. UEFA cho phép 12 nước cộng hòa cũ lập đội tuyển tạm thời mang tên SNG/CIS để thi đấu trọn vẹn EURO 1992 rồi giải tán ngay sau vòng bảng.',
    fifaSuccessor: { code: 'RUS', name: 'Nga' },
    flagBadge: '🕊',
    accentColor: '#D62828',
    stats: {
      matches: '10 trận (tồn tại đúng 6 tháng)',
      record: '3T · 5H · 2B',
      worldCups: 'Không tham dự',
      continental: '1 lần dự EURO (1992 — Vòng bảng)',
      olympics: 'Không tham dự',
      topScorer: 'Igor Kolyvanov / Sergei Kiriakov / Igor Dobrovolski (2 bàn)',
      mostCapped: 'Dmitri Kharine & Andrei Kanchelskis (9 trận)'
    },
    highlights: [
      'Thi đấu dưới lá cờ trắng in 3 chữ "C.I.S." và lấy Bản giao hưởng số 9 của Beethoven làm quốc ca tạm thời!',
      'Cầm hòa cả hai ông lớn Đương kim vô địch thế giới Đức (1–1) và Đương kim vô địch châu Âu Hà Lan (0–0) tại EURO 1992.',
      'Đội hình quy tụ cầu thủ từ Nga, Ukraina, Belarus, Gruzia... trong lần cuối sát cánh chung màu áo.'
    ],
    legends: ['Andrei Kanchelskis', 'Igor Dobrovolski', 'Viktor Onopko', 'Oleksiy Mykhaylychenko', 'Kakhaber Tskhadadze', 'Dmitri Kharine'],
    kits: [
      { year: 1992, label: 'EURO 1992 (Độc bản lịch sử)', brand: 'Adidas', photo: 'assets/cutouts/history/RUS/rus-1992-home.webp?v=20261218ntw1', desc: 'Áo đỏ Adidas không quốc huy, chỉ in chữ CIS — một trong những mẫu áo độc nhất vô nhị lịch sử EURO.' }
    ],
    successors: [
      { code: 'RUS', name: 'Nga' },
      { code: 'UKR', name: 'Ukraina' },
      { code: 'BLR', name: 'Belarus' },
      { code: 'GEO', name: 'Gruzia' },
      { code: 'ARM', name: 'Armenia' },
      { code: 'AZE', name: 'Azerbaijan' },
      { code: 'KAZ', name: 'Kazakhstan' },
      { code: 'UZB', name: 'Uzbekistan' },
      { code: 'MDA', name: 'Moldova' },
      { code: 'KGZ', name: 'Kyrgyzstan' },
      { code: 'TJK', name: 'Tajikistan' },
      { code: 'TKM', name: 'Turkmenistan' }
    ],
    story: 'Không có quốc gia riêng, không có quốc kỳ chính thức và hát nhạc Beethoven thay quốc ca — đội tuyển SNG (CIS) tại EURO 1992 là chương đặc biệt bậc nhất lịch sử bóng đá thế giới. Chỉ tồn tại vỏn vẹn 6 tháng với 10 trận đấu, tập thể gồm các ngôi sao Nga, Ukraina, Belarus và Gruzia đã chơi kiên cường trước Đức và Hà Lan trước khi tan rã ngay sau trận gặp Scotland.'
  },
  {
    id: 'saarland',
    crest: 'assets/defunct-crests/saarland.webp',
    name: 'Saarland (Vùng Bảo Hộ Saar)',
    nameEn: 'Saarland',
    code: 'SAA',
    years: '1950 – 1956',
    confed: 'UEFA',
    region: 'Tây Âu',
    category: 'reunification',
    categoryLabel: 'Sáp nhập trở lại',
    dissolutionDate: '01/01/1957',
    dissolutionCause: 'Sau Thế chiến II, vùng công nghiệp Saarland bị tách khỏi Đức đặt dưới sự bảo hộ kinh tế của Pháp và có ĐTQG riêng (gia nhập FIFA năm 1950). Sau trưng cầu dân ý năm 1955, Saarland sáp nhập trở lại Tây Đức đầu năm 1957.',
    fifaSuccessor: { code: 'GER', name: 'Đức' },
    flagBadge: '✚',
    accentColor: '#2B7CD3',
    stats: {
      matches: '19 trận',
      record: '6T · 3H · 10B',
      worldCups: 'Dự vòng loại WC 1954 (Xếp nhì bảng sau Tây Đức)',
      continental: 'Giải thể trước khi EURO ra đời',
      olympics: 'Không tham dự',
      topScorer: 'Herbert Binkert & Herbert Martin (6 bàn)',
      mostCapped: 'Waldemar Philippi (18 trận)'
    },
    highlights: [
      'Từng gây sốc khi đánh bại Na Uy 3–2 ngay tại Oslo tại vòng loại World Cup 1954.',
      'Đối đầu trực tiếp với chính Tây Đức ở vòng loại World Cup 1954 — trận đấu nội bộ kỳ lạ của người Đức.',
      'Được dẫn dắt bởi HLV Helmut Schön — người sau này đưa Tây Đức vô địch EURO 1972 và World Cup 1974!'
    ],
    legends: ['Helmut Schön (HLV)', 'Herbert Binkert', 'Herbert Martin', 'Waldemar Philippi', 'Gerhard Siedl'],
    kits: [
      { year: 1953, label: 'Vòng loại World Cup 1954 (1953 — Sân nhà)', brand: 'Cổ điển', photo: 'assets/defunct-kits/saarland-1953-home.webp', primary: '#5A8EC4', secondary: '#FFFFFF', shorts: '#FFFFFF', collarLabel: 'Cổ polo bẻ gài nút · Quốc huy Saarland ngực trái', material: 'Cotton dệt dày cổ điển thập niên 1950', desc: 'Áo xanh da trời cổ polo gắn quốc huy Vùng Bảo hộ Saar dưới thời HLV Helmut Schön tại vòng loại World Cup 1954.' }
    ],
    successors: [
      { code: 'GER', name: 'Đức (qua Tây Đức)', note: 'Sáp nhập trở lại Tây Đức ngày 1/1/1957' }
    ],
    story: 'Ít người biết rằng giữa hai nước Tây Đức và Đông Đức trong thập niên 1950 từng tồn tại một "nước Đức thứ ba" ở FIFA: Vùng Bảo hộ Saarland. Dù dân số chưa tới 1 triệu người, Saarland vẫn đánh bại Na Uy ở vòng loại World Cup 1954 và là bệ phóng sự nghiệp của vị HLV huyền thoại Helmut Schön.'
  },
  {
    id: 'dutch-east-indies',
    crest: 'assets/defunct-crests/dutch-east-indies.webp',
    name: 'Đông Ấn Hà Lan',
    nameEn: 'Dutch East Indies',
    code: 'DEI',
    years: '1934 – 1945',
    confed: 'AFC (tiền thân)',
    region: 'Đông Nam Á',
    category: 'regime',
    categoryLabel: 'Phi thực dân hóa',
    dissolutionDate: '17/08/1945',
    dissolutionCause: 'Quần đảo thuộc địa Đông Ấn Hà Lan tuyên bố độc lập năm 1945 và thành lập nước Cộng hòa Indonesia (được Hà Lan công nhận năm 1949).',
    fifaSuccessor: { code: 'IDN', name: 'Indonesia' },
    flagBadge: '🦁',
    accentColor: '#E86A17',
    stats: {
      matches: '6 trận chính thức',
      record: '2T · 0H · 4B',
      worldCups: '1 lần (1938 — Vòng 1/8 · Đội châu Á đầu tiên dự WC!)',
      continental: 'Giải thể trước khi Asian Cup ra đời',
      olympics: 'Không tham dự',
      topScorer: 'Tjaak Pattiwael & Tan Hong Djien',
      mostCapped: 'Achmad Nawir (đội trưởng WC 1938)'
    },
    highlights: [
      'Làm nên lịch sử khi trở thành đại diện CHÂU Á ĐẦU TIÊN góp mặt tại một VCK FIFA World Cup (Pháp 1938).',
      'Đội trưởng Achmad Nawir là một bác sĩ người bản địa đeo kính thi đấu trực tiếp tại World Cup 1938.',
      'Đội hình đa sắc tộc gồm cầu thủ bản địa Indonesia, gốc Hoa và người Hà Lan sinh tại thuộc địa.'
    ],
    legends: ['Achmad Nawir', 'Tan Mo Heng', 'Tjaak Pattiwael', 'Hans Taihuttu', 'Johannes Mastenbroek (HLV)'],
    kits: [
      { year: 1938, label: 'World Cup 1938 (Pháp)', brand: 'Cổ điển', photo: 'assets/cutouts/idn-user-v2/tour-idn-1938-worldcup.webp', desc: 'Chiếc áo cam thuộc địa Hà Lan đi vào lịch sử khi lần đầu mang bóng đá châu Á tới World Cup.' }
    ],
    successors: [
      { code: 'IDN', name: 'Indonesia', note: 'Kế thừa lịch sử World Cup 1938' }
    ],
    story: 'Năm 1938, sau khi Nhật Bản rút lui khỏi vòng loại, Đông Ấn Hà Lan vượt nửa vòng trái đất bằng tàu biển tới Pháp để trở thành đội bóng châu Á đầu tiên dự World Cup. Dù thua á quân Hungary 0–6 ngay trận ra quân theo thể thức loại trực tiếp, dấu ấn áo cam năm 1938 vẫn là niềm tự hào lịch sử của bóng đá Indonesia và Đông Nam Á.'
  },
  {
    id: 'zaire',
    crest: 'assets/defunct-crests/zaire.webp',
    name: 'Zaire (Cộng hòa Zaire)',
    nameEn: 'Zaire',
    code: 'ZAI',
    years: '1971 – 1997',
    confed: 'CAF',
    region: 'Trung Phi',
    category: 'regime',
    categoryLabel: 'Đổi chế độ & quốc hiệu',
    dissolutionDate: '17/05/1997',
    dissolutionCause: 'Chế độ Mobutu Sese Seko sụp đổ năm 1997; đất nước đổi tên trở lại thành Cộng hòa Dân chủ Congo (DR Congo).',
    fifaSuccessor: { code: 'COD', name: 'CHDC Congo' },
    flagBadge: '🐆',
    accentColor: '#1B8A4B',
    stats: {
      matches: '185+ trận',
      record: 'Thế lực hàng đầu châu Phi thập niên 1970',
      worldCups: '1 lần (1974 — Đội châu Phi cận Sahara đầu tiên dự WC!)',
      continental: '1 VĐ AFCON (1974) · 3 lần Tứ kết AFCON (1992, 1994, 1996)',
      olympics: 'Không tham dự',
      topScorer: 'Ndaye Mulamba (9 bàn riêng tại AFCON 1974!)',
      mostCapped: 'Mwepu Ilunga / Kazadi Mwamba'
    },
    highlights: [
      'Vô địch AFCON 1974 với kỷ lục ghi 9 bàn trong một kỳ AFCON của Ndaye Mulamba (kỷ lục đến nay chưa ai phá nổi!).',
      'Trở thành đội tuyển châu Phi cận Sahara ĐẦU TIÊN trong lịch sử giành vé dự VCK FIFA World Cup (1974 tại Tây Đức).',
      'Biệt danh "Những chú báo" (Les Léopards) gắn liền với chiếc áo xanh lá in đầu báo vàng huyền thoại.'
    ],
    legends: ['Ndaye Mulamba', 'Mwepu Ilunga', 'Kazadi Mwamba', 'Kidumu Mantantu', 'Etepe Kakoko'],
    kits: [
      { year: 1974, label: 'World Cup & VĐ AFCON 1974', brand: 'Adidas', photo: 'assets/cutouts/history/COD/1974-home-784.webp?v=20261225cod1', desc: 'Áo xanh lá cổ vàng in hình báo Zaire huyền thoại tại AFCON & World Cup 1974.' },
      { year: 1979, label: 'Áo sân nhà 1979', brand: 'Puma', photo: 'assets/cutouts/history/COD/1979-home-43623.webp?v=20261225cod1', desc: 'Mẫu áo xanh lá viền vàng đỏ giai đoạn cuối thập niên 1970.' }
    ],
    successors: [
      { code: 'COD', name: 'CHDC Congo', note: 'Kế thừa 2 cúp AFCON (1968, 1974) & kỷ lục WC 1974' }
    ],
    story: 'Năm 1974 là đỉnh cao không thể nào quên của bóng đá Zaire: vô địch châu Phi cùng kỷ lục 9 bàn của Ndaye Mulamba và trở thành lá cờ đầu của châu Phi đen tại World Cup. Dù dính bê bối đe dọa chính trị ở trận gặp Brazil (tình huống Mwepu Ilunga chạy khỏi hàng rào sút bóng nổi tiếng), hình ảnh chiếc áo xanh in đầu báo Zaire vẫn mãi là biểu tượng retro kinh điển.'
  },
  {
    id: 'netherlands-antilles',
    crest: 'assets/defunct-crests/netherlands-antilles.webp',
    name: 'Antille thuộc Hà Lan',
    nameEn: 'Netherlands Antilles',
    code: 'ANT',
    years: '1954 – 2010',
    confed: 'CONCACAF',
    region: 'Caribe',
    category: 'breakup',
    categoryLabel: 'Giải thể lãnh thổ tự trị',
    dissolutionDate: '10/10/2010',
    dissolutionCause: 'Ngày 10/10/2010, lãnh thổ tự trị Antille thuộc Hà Lan chính thức giải thể trong Vương quốc Hà Lan; Curaçao và Sint Maarten trở thành quốc gia tự trị riêng (trước đó Aruba đã tách năm 1986).',
    fifaSuccessor: { code: 'CUW', name: 'Curaçao' },
    flagBadge: '✦',
    accentColor: '#1E63C6',
    stats: {
      matches: '215+ trận',
      record: 'Thế lực Caribe giữa thế kỷ 20',
      worldCups: 'Chưa từng dự VCK World Cup',
      continental: '2 lần Hạng 3 CONCACAF Championship (1963, 1969)',
      olympics: 'Dự Olympic 1952 (Helsinki)',
      topScorer: 'Ergilio Hato / Eugene Martis',
      mostCapped: 'Ergilio Hato (thủ môn huyền thoại "Báo Đen")'
    },
    highlights: [
      '2 lần giành Huy chương Đồng giải vô địch CONCACAF (1963 và 1969) — thành tích ấn tượng với quốc đảo nhỏ bé.',
      'Giành vé dự Thế vận hội Olympic 1952 tại Helsinki.',
      'Thủ môn huyền thoại Ergilio Hato được đặt tên cho sân vận động quốc gia Curaçao ngày nay.'
    ],
    legends: ['Ergilio Hato', 'Wensley Christoph', 'Angelo Zimmerman', 'Eugene Martis'],
    kits: [
      { year: 2006, label: 'Áo sân nhà 2006 (Beltona)', brand: 'Beltona', photo: 'assets/cutouts/history/CUW/2006-home-15914.webp?v=20261225cuw1', desc: 'Áo xanh lam phối đỏ trắng theo sắc cờ 5 ngôi sao của Antille thuộc Hà Lan.' },
      { year: 2006, label: 'Áo sân khách 2006 (Beltona)', brand: 'Beltona', photo: 'assets/cutouts/history/CUW/2006-away-15937.webp?v=20261225cuw1', desc: 'Mẫu sân khách trắng xanh trước khi lãnh thổ giải thể năm 2010.' }
    ],
    successors: [
      { code: 'CUW', name: 'Curaçao', note: 'Kế thừa kỷ lục FIFA từ 2011' },
      { code: 'ARU', name: 'Aruba', note: 'Tách sớm năm 1986' }
    ],
    story: 'Hơn nửa thế kỷ tồn tại trên bản đồ CONCACAF, Antille thuộc Hà Lan quy tụ các hòn đảo Caribe thuộc Vương quốc Hà Lan (Curaçao, Bonaire, Sint Maarten, Saba, Sint Eustatius và trước 1986 là Aruba). Sau ngày giải thể 10/10/2010, Curaçao kế thừa ghế FIFA và vươn mình mạnh mẽ với làn sóng cầu thủ Hà Lan gốc đảo, trong khi Sint Maarten và Bonaire thi đấu tại CONCACAF.'
  },
  {
    id: 'united-arab-republic',
    crest: 'assets/defunct-crests/united-arab-republic.webp',
    name: 'Cộng hòa Ả Rập Thống Nhất (UAR)',
    nameEn: 'United Arab Republic (Egypt & Syria)',
    code: 'UAR',
    years: '1958 – 1971',
    confed: 'CAF',
    region: 'Bắc Phi & Tây Á',
    category: 'reunification',
    categoryLabel: 'Liên minh chính trị tan rã',
    dissolutionDate: '02/09/1971 (Syria tách năm 1961)',
    dissolutionCause: 'Ai Cập và Syria hợp nhất thành một quốc gia liên bang duy nhất năm 1958. Dù Syria rút khỏi liên minh năm 1961, Ai Cập vẫn giữ quốc hiệu Cộng hòa Ả Rập Thống Nhất suốt thập niên 1960 đến tận năm 1971.',
    fifaSuccessor: { code: 'EGY', name: 'Ai Cập' },
    flagBadge: '★★',
    accentColor: '#C81E24',
    stats: {
      matches: '90+ trận',
      record: 'Đội bóng số 1 châu Phi cuối thập niên 1950',
      worldCups: 'Chưa dự VCK giai đoạn 1958–1971',
      continental: '1 VĐ AFCON (1959) · 1 Á quân (1962) · 2 Hạng 3 (1963, 1970)',
      olympics: 'Hạng 4 Olympic Tokyo 1964',
      topScorer: 'Hassan El-Shazly (42 bàn)',
      mostCapped: 'Rifaat El-Fanagily / Moustafa Reyadh'
    },
    highlights: [
      'Vô địch AFCON 1959 ngay trên sân nhà Cairo với tỷ lệ toàn thắng.',
      'Á quân AFCON 1962 (thua Ethiopia trong hiệp phụ) và 2 lần đoạt hạng 3 châu Phi (1963, 1970).',
      'Tiến tới trận tranh HCĐ Olympic Tokyo 1964 — thành tích bóng đá Olympic đỉnh cao của thế giới Ả Rập.'
    ],
    legends: ['Hassan El-Shazly', 'Mahmoud El-Gohary', 'Saleh Selim', 'Moustafa Reyadh', 'Badawi Abdel Fattah'],
    kits: [
      { year: 1962, label: 'AFCON 1962 (Á quân)', brand: 'Cổ điển', photo: 'assets/cutouts/tournaments/EGY-1962-afcon.webp?v=20261224egy2', desc: 'Áo đỏ truyền thống gắn quốc kỳ hai sao xanh (biểu trưng cho Ai Cập và Syria hợp nhất).' }
    ],
    successors: [
      { code: 'EGY', name: 'Ai Cập', note: 'Kế thừa chức vô địch AFCON 1959' },
      { code: 'SYR', name: 'Syria', note: 'Tách khỏi liên minh năm 1961' }
    ],
    story: 'Sự kiện Ai Cập và Syria sáp nhập năm 1958 tạo nên Cộng hòa Ả Rập Thống Nhất — quốc gia liên lục địa hiếm hoi trải dài từ Bắc Phi sang Trung Đông. Dưới quốc hiệu UAR, đội tuyển đã đăng quang AFCON 1959, vào chung kết AFCON 1962 và xếp hạng 4 Olympic 1964 trước khi Ai Cập khôi phục quốc hiệu năm 1971.'
  },
  {
    id: 'south-north-vietnam',
    crest: 'assets/defunct-crests/south-north-vietnam.webp',
    name: 'Việt Nam Cộng Hòa & VNDC Cộng Hòa',
    nameEn: 'South Vietnam (1949–1975) & North Vietnam (1956–1975)',
    code: 'VSO',
    years: '1949 – 1975',
    confed: 'AFC',
    region: 'Đông Nam Á',
    category: 'reunification',
    categoryLabel: 'Thống nhất đất nước',
    dissolutionDate: '30/04/1975 – 02/07/1976',
    dissolutionCause: 'Đất nước chia cắt sau Hiệp định Genève 1954 tạo nên hai đội tuyển riêng biệt: ĐT Việt Nam Cộng hòa (thành viên FIFA/AFC) và ĐT Việt Nam Dân chủ Cộng hòa (thi đấu các giải xã hội chủ nghĩa & GANEFO). Sau ngày thống nhất 1975–1976, hai miền hợp nhất thành ĐT Việt Nam thống nhất.',
    fifaSuccessor: { code: 'VIE', name: 'Việt Nam' },
    flagBadge: '★',
    accentColor: '#D4A017',
    stats: {
      matches: 'VNCH ~140+ trận · VNDCCH ~24 trận',
      record: 'Thế lực hàng đầu Đông Nam Á thập niên 1950–1960',
      worldCups: 'VNCH dự vòng loại WC 1974',
      continental: 'VNCH 2 lần Hạng 4 Asian Cup (1956, 1960)',
      olympics: 'HCV SEAP Games 1959 · VĐ Merdeka Cup 1966 · Hạng 4 ASIAD 1962',
      topScorer: 'Phạm Huỳnh Tam Lang · Lê Văn Tỉ · Nguyễn Thế Anh (Ba Đẻn)',
      mostCapped: 'Phạm Huỳnh Tam Lang (Đội trưởng huyền thoại)'
    },
    highlights: [
      'VNCH giành HCV môn bóng đá tại kỳ SEAP Games (tiền thân SEA Games) ĐẦU TIÊN trong lịch sử năm 1959 tại Bangkok (thắng Thái Lan 3–1 ở chung kết).',
      '2 lần liên tiếp xếp Hạng 4 VCK Asian Cup (1956 và 1960) và vô địch Merdeka Cup 1966.',
      'Miền Bắc (VNDCCH) nổi tiếng với thế hệ Thể Công – Công an Hà Nội (Ba Đẻn, Cao Cường...) từng thi đấu ấn tượng tại GANEFO 1963 & 1966.'
    ],
    legends: ['Phạm Huỳnh Tam Lang', 'Phạm Văn Rạng (Lưỡng thủ vạn năng)', 'Đỗ Thới Vinh', 'Nguyễn Văn Mộng', 'Nguyễn Thế Anh (Ba Đẻn)', 'Trần Duy Long'],
    kits: [
      { year: 1959, label: 'VNCH 1959 (HCV SEAP Games đầu tiên)', brand: 'Cổ điển', photo: 'assets/defunct-kits/south-vietnam-1959-home.webp', primary: '#F2C529', secondary: '#C81E24', shorts: '#FFFFFF', collarLabel: 'Cổ tim viền đỏ · 3 sọc đỏ ngang ngực & khiên Việt Nam', material: 'Cotton thể thao cổ điển thập niên 1950', desc: 'Áo vàng phối viền đỏ truyền thống của ĐT miền Nam thời vô địch SEAP Games 1959 và Merdeka 1966.' },
      { year: 1966, label: 'VNDCCH 1956–1975 (Áo đỏ sao vàng)', brand: 'Cổ điển', photo: 'assets/defunct-kits/north-vietnam-1966-home.webp', primary: '#C81D25', secondary: '#F5CE27', shorts: '#FFFFFF', collarLabel: 'Cổ tròn đỏ viền vàng · Sao vàng 5 cánh ngực trái', material: 'Cotton thể thao cổ điển thập niên 1960', desc: 'Áo đỏ sao vàng của ĐT miền Bắc thi đấu các giải quốc tế với Trung Quốc, Triều Tiên, Cuba, Indonesia.' }
    ],
    successors: [
      { code: 'VIE', name: 'Việt Nam', note: 'Thống nhất hoàn toàn từ 1976 · VĐ AFF Cup 2008, 2018, 2024' }
    ],
    story: 'Giai đoạn 1954–1975 là trang lịch sử đặc biệt của bóng đá Việt Nam khi hai miền có hai đội tuyển song song. Đội tuyển miền Nam (VNCH) từng là thế lực đáng nể nhất Đông Nam Á với HCV SEAP Games 1959, 2 lần dự VCK Asian Cup và thủ môn Phạm Văn Rạng vào đội hình Ngôi sao châu Á; trong khi miền Bắc (VNDCCH) xây dựng nền tảng CLB giàu bản sắc với Thể Công, Hải Phòng và Công an Hà Nội. Sau năm 1975, hai dòng chảy hợp nhất tạo nên Đội tuyển Việt Nam ngày nay.'
  },
  {
    id: 'north-south-yemen',
    crest: 'assets/defunct-crests/north-south-yemen.svg',
    name: 'Bắc Yemen & Nam Yemen',
    nameEn: 'North Yemen (YAR) & South Yemen (PDRY)',
    code: 'YMD',
    years: '1965 – 1990',
    confed: 'AFC',
    region: 'Tây Á (Trung Đông)',
    category: 'reunification',
    categoryLabel: 'Thống nhất đất nước',
    dissolutionDate: '22/05/1990',
    dissolutionCause: 'Cộng hòa Ả Rập Yemen (Bắc Yemen) và Cộng hòa Dân chủ Nhân dân Yemen (Nam Yemen) chính thức thống nhất ngày 22/5/1990 để thành lập Cộng hòa Yemen.',
    fifaSuccessor: { code: 'YEM', name: 'Yemen' },
    flagBadge: '🇾🇪',
    accentColor: '#CE1126',
    stats: {
      matches: 'Bắc Yemen ~45 trận · Nam Yemen ~35 trận',
      record: 'Nam Yemen từng dự VCK Asian Cup 1976',
      worldCups: 'Cả hai từng dự vòng loại WC 1986',
      continental: 'Nam Yemen dự VCK Asian Cup 1976 (Iran)',
      olympics: 'Bắc Yemen dự ASIAD 1982',
      topScorer: 'Abubakar Al-Mass (Nam Yemen)',
      mostCapped: 'Abubakar Al-Mass'
    },
    highlights: [
      'Nam Yemen lập cột mốc lịch sử khi giành quyền dự VCK Asian Cup 1976 tại Iran (phải đến 43 năm sau, Yemen thống nhất mới trở lại Asian Cup năm 2019!).',
      'Cả Bắc Yemen và Nam Yemen đều tham dự vòng loại World Cup 1986 cùng lúc.',
      'FIFA ghi nhận thành tích của Bắc Yemen làm dòng kế thừa chính của ĐT Yemen sau thống nhất 1990.'
    ],
    legends: ['Abubakar Al-Mass', 'Jamil Saif', 'Khaled Afarah'],
    kits: [
      { year: 1985, label: 'Nam Yemen 1985 (PDR Yemen — Sân nhà)', brand: 'Adidas', photo: 'assets/defunct-kits/south-yemen-1985-home.webp', primary: '#7FB3D5', secondary: '#1E3A5F', shorts: '#1E3A5F', collarLabel: 'Cổ tim xanh navy · 3 sọc Adidas & chữ PDR YEMEN', material: 'Polyester dệt sọc mờ Adidas thập niên 1980', desc: 'Áo xanh da trời sọc chìm Adidas in chữ PDR YEMEN của Cộng hòa Dân chủ Nhân dân Yemen giai đoạn vòng loại World Cup 1986.' },
      { year: 1989, label: 'Bắc Yemen 1989 (Yemen AR — Sân nhà)', brand: 'Adidas', photo: 'assets/defunct-kits/north-yemen-1989-home.webp', primary: '#F8FAFC', secondary: '#1B6B3A', shorts: '#1B6B3A', collarLabel: 'Cổ tròn xanh lá · 3 sọc Adidas vai & huy hiệu YAR', material: 'Polyester dệt Adidas cuối thập niên 1980', desc: 'Mẫu áo trắng phối xanh lá Adidas của Bắc Yemen (Cộng hòa Ả Rập Yemen) ngay trước mốc thống nhất tháng 5/1990.' }
    ],
    successors: [
      { code: 'YEM', name: 'Yemen', note: 'Thống nhất 22/5/1990' }
    ],
    story: 'Trước năm 1990, bán đảo Ả Rập có tới hai đội tuyển Yemen thi đấu độc lập tại AFC và FIFA. Nam Yemen là đội sớm ghi dấu ấn lớn hơn khi giành vé tới VCK Asian Cup 1976 ở Tehran. Tháng 5/1990, hai nước thống nhất thành Cộng hòa Yemen — khép lại 25 năm tồn tại song song của hai đội tuyển.'
  },
  {
    id: 'ireland-ifa',
    crest: 'assets/defunct-crests/ireland-ifa.svg',
    name: 'Ireland Thống Nhất (IFA)',
    nameEn: 'Ireland (All-Ireland IFA Team)',
    code: 'EIR',
    years: '1882 – 1950',
    confed: 'UEFA (tiền thân)',
    region: 'Tây Âu (Đảo Ireland)',
    category: 'breakup',
    categoryLabel: 'Phân tách chính trị',
    dissolutionDate: '1950 (FIFA quy định rõ ranh giới triệu tập)',
    dissolutionCause: 'Đảo Ireland chia tách năm 1921 khiến hai liên đoàn cùng tồn tại và cùng triệu tập cầu thủ toàn đảo suốt 3 thập kỷ: IFA (đặt trụ sở tại Belfast) và FAI (Dublin). Đến năm 1950, FIFA chấm dứt tình trạng "hai đội tuyển Ireland" bằng cách tách rạch ròi thành Bắc Ireland và Cộng hòa Ireland.',
    fifaSuccessor: { code: 'NIR', name: 'Bắc Ireland' },
    flagBadge: '☘',
    accentColor: '#138849',
    stats: {
      matches: '163 trận (1882–1950)',
      record: 'Đội tuyển quốc gia lâu đời thứ 4 thế giới',
      worldCups: 'Chưa dự VCK trước 1950',
      continental: 'Vô địch British Home Championship 1914 (độc lập) + đồng VĐ 1903',
      olympics: 'Không tham dự',
      topScorer: 'Billy Gillespie & Joe Bambrick (13 / 12 bàn)',
      mostCapped: 'Elisha Scott (31 trận)'
    },
    highlights: [
      'Ra đời năm 1882 — chỉ sau Anh, Scotland và Xứ Wales — là ĐTQG lâu đời thứ 4 lịch sử bóng đá thế giới.',
      'Vô địch tuyệt đối British Home Championship năm 1914 sau khi đánh bại cả Anh lẫn Xứ Wales.',
      'Giai đoạn 1924–1950 từng xảy ra nghịch lý nhiều cầu thủ khoác áo CẢ HAI đội tuyển Ireland (IFA lẫn FAI)!'
    ],
    legends: ['Billy Gillespie', 'Elisha Scott', 'Joe Bambrick', 'Peter Doherty', 'Olphie Stanfield'],
    kits: [
      { year: 1914, label: 'Ireland IFA 1914 (VĐ Anh Quốc)', brand: 'Cổ điển', photo: 'assets/defunct-kits/ireland-ifa-1914-home.webp', primary: '#1E4DB7', secondary: '#FFFFFF', shorts: '#FFFFFF', collarLabel: 'Cổ bẻ thắt dây trắng · Tay dài xanh St. Patrick Blue', material: 'Cotton dệt dày cổ điển thập niên 1910', desc: 'Áo xanh St. Patrick Blue cổ điển trước khi đảo Ireland chuyển sang sắc xanh lục nổi tiếng.' },
      { year: 1938, label: 'Ireland IFA 1938 (Xanh lục cổ dây)', brand: 'Cổ điển', photo: 'assets/defunct-kits/ireland-ifa-1938-home.webp', primary: '#0F8A47', secondary: '#FFFFFF', shorts: '#FFFFFF', collarLabel: 'Cổ bẻ thắt dây trắng · Thập tự Celtic IFA ngực trái', material: 'Cotton dệt dày cổ điển thập niên 1930', desc: 'Mẫu áo xanh lục truyền thống những năm cuối thời kỳ IFA triệu tập cầu thủ toàn đảo Ireland.' }
    ],
    successors: [
      { code: 'NIR', name: 'Bắc Ireland', note: 'Kế thừa lịch sử IFA (1882–1950)' },
      { code: 'IRL', name: 'Cộng hòa Ireland', note: 'Tách riêng dưới FAI từ 1921' }
    ],
    story: 'Đội tuyển Ireland của IFA thành lập năm 1882 là một trong bốn đội tuyển đầu tiên trên địa cầu. Biến cố chia cắt đảo Ireland năm 1921 tạo nên giai đoạn hỗn loạn chưa từng có khi cả IFA lẫn FAI đều tự nhận đại diện cho toàn đảo Ireland và dùng chung cầu thủ. Phải tới năm 1950, FIFA mới chính thức phân định ranh giới thành Bắc Ireland và Cộng hòa Ireland.'
  },
  {
    id: 'rhodesia',
    crest: 'assets/defunct-crests/rhodesia.svg',
    name: 'Rhodesia',
    nameEn: 'Rhodesia',
    code: 'RHO',
    years: '1939 – 1979',
    confed: 'CAF',
    region: 'Nam Phi',
    category: 'regime',
    categoryLabel: 'Đổi chế độ & phi thực dân hóa',
    dissolutionDate: '18/04/1980',
    dissolutionCause: 'Chế độ thiểu số da trắng tại Rhodesia chấm dứt; quốc gia giành độc lập thực sự và đổi tên thành Cộng hòa Zimbabwe năm 1980.',
    fifaSuccessor: { code: 'ZIM', name: 'Zimbabwe' },
    flagBadge: '🦅',
    accentColor: '#1E7F43',
    stats: {
      matches: '~40 trận quốc tế',
      record: 'Suýt giành vé dự World Cup 1970',
      worldCups: 'Vòng play-off cuối cùng vòng loại WC 1970 (thua Úc 1–3 ở trận đá lại)',
      continental: 'Bị tẩy chay nên không được dự AFCON',
      olympics: 'Không tham dự',
      topScorer: 'Bobby Chalmers / George Shaya',
      mostCapped: 'George Shaya ("Mastermind")'
    },
    highlights: [
      'Vì các nước châu Phi tẩy chay chế độ Rhodesia, FIFA xếp Rhodesia đá vòng loại World Cup 1970 tận khu vực Châu Á / Châu Đại Dương!',
      'Cầm hòa Úc 1–1 và 0–0 ở hai lượt trận tại Mozambique trước khi thua 1–3 ở trận đá lại quyết định.',
      'Bị FIFA đình chỉ năm 1970 và chỉ trở lại bóng đá quốc tế năm 1980 dưới quốc hiệu mới Zimbabwe.'
    ],
    legends: ['George Shaya', 'Bobby Chalmers', 'Gibson Homela', 'Bruce Grobbelaar (đá 1 trận cho Rhodesia 1977)'],
    kits: [
      { year: 1969, label: 'Vòng loại World Cup 1970 (1969)', brand: 'Cổ điển', photo: 'assets/cutouts/zim-user-v2/fka-272052.webp', desc: 'Áo xanh lá viền trắng sử dụng trong hành trình vòng loại World Cup 1970 đầy kịch tính gặp Úc.' }
    ],
    successors: [
      { code: 'ZIM', name: 'Zimbabwe', note: 'Độc lập & tái gia nhập FIFA năm 1980' }
    ],
    story: 'Hành trình vòng loại World Cup 1970 của Rhodesia là một trong những câu chuyện địa chính trị kỳ lạ nhất lịch sử FIFA: bị châu Phi tẩy chay, họ phải sang thi đấu nhánh châu Á – Thái Bình Dương và chỉ cách vòng loại cuối cùng đúng 1 trận đấu với Úc. Năm 1980, khi đất nước trở thành Zimbabwe, thủ môn huyền thoại Liverpool Bruce Grobbelaar tiếp tục khoác áo đội tuyển mới.'
  },
  {
    id: 'khmer-republic',
    crest: 'assets/defunct-crests/khmer-republic.svg',
    name: 'Cộng Hòa Khmer (Khmer Republic)',
    nameEn: 'Khmer Republic',
    code: 'KHM',
    years: '1970 – 1975',
    confed: 'AFC',
    region: 'Đông Nam Á',
    category: 'regime',
    categoryLabel: 'Biến cố chính trị & nội chiến',
    dissolutionDate: '17/04/1975',
    dissolutionCause: 'Chế độ Cộng hòa Khmer sụp đổ tháng 4/1975 khi Khmer Đỏ lên nắm quyền; bóng đá Campuchia bị đóng băng gần 20 năm trước khi trở lại đấu trường quốc tế đầu thập niên 1990.',
    fifaSuccessor: { code: 'CAM', name: 'Campuchia' },
    flagBadge: '🏛',
    accentColor: '#1E4EA8',
    stats: {
      matches: '~55 trận (1970–1974)',
      record: 'Thời kỳ hoàng kim nhất lịch sử bóng đá Campuchia',
      worldCups: 'Không tham dự',
      continental: 'Hạng 4 VCK Asian Cup 1972 (Thái Lan)',
      olympics: 'Vô địch President\'s Cup 1973 (Hàn Quốc)',
      topScorer: 'Doeur Sokhom (ghi 3 bàn tại Asian Cup 1972)',
      mostCapped: 'Pen Phath / Sea Cheng Eang'
    },
    highlights: [
      'Xếp Hạng 4 VCK Asian Cup 1972 tại Bangkok (đánh bại Kuwait 4–0 ở vòng bảng) — thành tích châu lục cao nhất mọi thời đại của bóng đá Campuchia!',
      'Đoạt đồng chức vô địch giải quốc tế President\'s Cup 1973 tại Seoul cùng Myanmar.',
      'Biến cố 1975 cướp đi gần như toàn bộ thế hệ vàng bóng đá Campuchia thập niên 1970.'
    ],
    legends: ['Doeur Sokhom', 'Pen Phath', 'Sea Cheng Eang', 'Sok Sun Hean'],
    kits: [
      { year: 1972, label: 'VCK Asian Cup 1972 (Hạng 4 châu Á)', brand: 'Cổ điển', photo: 'assets/cutouts/gemini143/fka-519886.webp', desc: 'Chiếc áo thi đấu lịch sử đưa Cộng hòa Khmer vào tới Bán kết Asian Cup 1972.' }
    ],
    successors: [
      { code: 'CAM', name: 'Campuchia', note: 'Tái thiết đội tuyển từ thập niên 1990' }
    ],
    story: 'Giai đoạn 1970–1974 chứng kiến đỉnh cao rực rỡ nhất trong lịch sử bóng đá Campuchia dưới quốc hiệu Cộng hòa Khmer: đánh bại Kuwait 4–0, vào tới Bán kết Asian Cup 1972 và đăng quang tại Seoul năm 1973. Đáng tiếc, biến cố chính trị năm 1975 đã cắt đứt hoàn toàn thế hệ tài năng ấy suốt gần hai thập kỷ.'
  },
  {
    id: 'bohemia',
    crest: 'assets/defunct-crests/bohemia.svg',
    name: 'Bohemia (Đế quốc Áo-Hung)',
    nameEn: 'Bohemia (Kingdom of Bohemia)',
    code: 'BOH',
    years: '1903 – 1908',
    confed: 'UEFA (tiền thân)',
    region: 'Trung Âu',
    category: 'breakup',
    categoryLabel: 'Tan rã Đế quốc Áo-Hung',
    dissolutionDate: '1908 (Bị loại khỏi FIFA do phản đối từ Áo; 1918 lập Tiệp Khắc)',
    dissolutionCause: 'Bohemia là vùng lãnh thổ của người Séc thuộc Đế quốc Áo-Hung. Sau khi FIFA thu hồi tư cách thành viên năm 1908 trước áp lực của LĐBĐ Áo, đội tuyển tạm dừng hoạt động và đến năm 1918 (khi Áo-Hung tan rã) tái sinh thành ĐT Tiệp Khắc.',
    fifaSuccessor: { code: 'CZE', name: 'Cộng hòa Séc' },
    flagBadge: '🦁',
    accentColor: '#B91C24',
    stats: {
      matches: '7 trận FIFA chính thức',
      record: '1T · 2H · 4B (thắng Hungary 5–3 năm 1907)',
      worldCups: 'Tồn tại trước kỷ nguyên World Cup',
      continental: 'Tồn tại trước kỷ nguyên EURO',
      olympics: 'Đăng ký Olympic 1908 nhưng buộc rút lui',
      topScorer: 'Jan Košek (4 bàn)',
      mostCapped: 'Jindřich Baumruk & Jan Košek'
    },
    highlights: [
      'Đặt nền móng cho trường phái bóng đá "Danube School" kỹ thuật hoa mỹ của Praha và Trung Âu.',
      'Đánh bại Hungary 5–3 tại Praha năm 1907 và từng đá giao hữu với chính ĐT Anh năm 1908.',
      'Tiền thân trực tiếp của Tiệp Khắc (2 lần Á quân WC, 1 VĐ EURO) và Cộng hòa Séc ngày nay.'
    ],
    legends: ['Jan Košek', 'Josef Bělka', 'Jindřich Baumruk', 'Karel Pešek'],
    kits: [
      { year: 1907, label: 'Bohemia 1907 (Sư tử Bohemia)', brand: 'Cổ điển', photo: 'assets/defunct-kits/bohemia-1907-home.webp', primary: '#F5F6F8', secondary: '#C41E2A', shorts: '#C41E2A', collarLabel: 'Cổ bẻ dây buộc đỏ · Khiên Sư tử Bohemia hai đuôi ngực trái', material: 'Cotton dệt dày cổ điển đầu thế kỷ 20', desc: 'Áo trắng tay dài dây buộc đỏ mang sắc cờ truyền thống và huy hiệu Sư tử Bohemia đầu thế kỷ 20.' }
    ],
    successors: [
      { code: 'CZE', name: 'Cộng hòa Séc', note: 'Kế thừa trực tiếp trung tâm Praha' },
      { code: 'SVK', name: 'Slovakia', note: 'Cùng hợp thành Tiệp Khắc giai đoạn 1918–1992' }
    ],
    story: 'Dù chỉ kịp đá 7 trận chính thức trong 5 năm tồn tại (1903–1908) trước khi bị LĐBĐ Áo phản đối tại đại hội FIFA, Đội tuyển Bohemia chính là cái nôi khai sinh nền bóng đá Séc – Tiệp Khắc lừng lẫy. Hai CLB Sparta Praha và Slavia Praha thời Bohemia đã nuôi dưỡng trường phái ban bật đẹp mắt làm say lòng cả châu Âu suốt thế kỷ 20.'
  },
  {
    id: 'mandatory-palestine',
    crest: 'assets/defunct-crests/mandatory-palestine.webp',
    name: 'Palestine Ủy Trị (Eretz Israel)',
    nameEn: 'Mandatory Palestine',
    code: 'PAL',
    years: '1934 – 1940',
    confed: 'FIFA (1929)',
    region: 'Trung Đông',
    category: 'breakup',
    categoryLabel: 'Phân tách lãnh thổ hậu Ủy trị Anh',
    dissolutionDate: '14/05/1948',
    dissolutionCause: 'Đội tuyển thuộc Lãnh thổ Ủy trị Palestine của Anh (thành lập LĐBĐ năm 1928, gia nhập FIFA năm 1929). Sau khi chế độ Ủy trị Anh kết thúc năm 1948, Nhà nước Israel ra đời (kế thừa suất FIFA của PFA cũ), còn Đội tuyển Palestine hiện đại được FIFA công nhận năm 1998.',
    fifaSuccessor: { code: 'ISR', name: 'Israel' },
    flagBadge: '⚖',
    accentColor: '#1E5AB6',
    stats: {
      matches: '5 trận chính thức (1934–1940)',
      record: '1T · 0H · 4B (thắng Liban 5–1 năm 1940)',
      worldCups: 'Dự vòng loại WC 1934 & WC 1938',
      continental: 'Giải thể trước khi Asian Cup ra đời',
      olympics: 'Không tham dự',
      topScorer: 'Avraham Nudelman & Gaul Machlis (2 bàn)',
      mostCapped: 'Avraham Reznik / Perry Neufeld'
    },
    highlights: [
      'Tham dự cả hai kỳ vòng loại World Cup 1934 (gặp Ai Cập) và 1938 (gặp Hy Lạp).',
      'Trận thắng 5–1 trước Liban ngày 27/4/1940 tại Tel Aviv là trận đấu quốc tế cuối cùng của đội tuyển trước khi Thế chiến II làm gián đoạn hoàn toàn.',
      'Di sản lịch sử gắn liền với hai thực thể bóng đá riêng biệt ngày nay: Israel (UEFA) và Palestine (AFC).'
    ],
    legends: ['Avraham Reznik', 'Gaul Machlis', 'Werner Kaspi', 'Perry Neufeld'],
    kits: [
      { year: 1938, label: 'Vòng loại World Cup 1938', brand: 'Cổ điển', photo: 'assets/defunct-kits/mandatory-palestine-1938-home.webp', primary: '#F3F5F8', secondary: '#1B55B5', shorts: '#1B55B5', collarLabel: 'Cổ polo thắt dây xanh navy · Huy hiệu tam giác PFA 1938', material: 'Cotton dệt dày cổ điển thập niên 1930', desc: 'Áo trắng cổ dây xanh navy gắn huy hiệu tam giác LĐBĐ Palestine Ủy trị tại vòng loại World Cup 1934 và 1938.' }
    ],
    successors: [
      { code: 'ISR', name: 'Israel', note: 'Kế thừa pháp lý PFA từ 1948' },
      { code: 'PLE', name: 'Palestine', note: 'Gia nhập FIFA năm 1998 (AFC)' }
    ],
    story: 'Được thành lập dưới thời Ủy trị Anh năm 1928 và dự vòng loại World Cup từ rất sớm (1934, 1938), đội tuyển Palestine Ủy trị chỉ thi đấu đúng 5 trận chính thức trong lịch sử. Sau biến cố địa chính trị năm 1948, dòng lịch sử bóng đá vùng đất này phân tách thành hai đội tuyển độc lập thuộc hai liên đoàn châu lục khác nhau: Israel (UEFA) và Palestine (AFC).'
  },
  {
    id: 'malaya',
    crest: 'assets/defunct-crests/malaya.svg',
    name: 'Liên Bang Mã Lai (Malaya)',
    nameEn: 'Federation of Malaya',
    code: 'MAL',
    years: '1948 – 1963',
    confed: 'AFC',
    region: 'Đông Nam Á',
    category: 'reunification',
    categoryLabel: 'Mở rộng liên bang',
    dissolutionDate: '16/09/1963',
    dissolutionCause: 'Ngày 16/9/1963, Liên bang Mã Lai hợp nhất với Singapore, Sarawak và Bắc Borneo (Sabah) thành Liên bang Malaysia. Hai năm sau (1965), Singapore tách ra trở thành quốc gia độc lập.',
    fifaSuccessor: { code: 'MAS', name: 'Malaysia' },
    flagBadge: '🐯',
    accentColor: '#E5B80B',
    stats: {
      matches: '95+ trận (1948–1963)',
      record: 'Đội bóng hàng đầu Đông Nam Á cuối thập niên 1950',
      worldCups: 'Chưa dự vòng loại thời Malaya',
      continental: 'HCĐ ASIAD 1962 (Jakarta) · 3 VĐ Merdeka Cup (1958, 1959, 1960)',
      olympics: 'HCV SEAP Games 1961',
      topScorer: 'Abdul Ghani Minhat ("Vua bóng đá Malaya")',
      mostCapped: 'Abdul Ghani Minhat (61 bàn / 57 trận)'
    },
    highlights: [
      'Vô địch Merdeka Cup 3 năm liên tiếp (1958, 1959, 1960) — giải đấu danh giá nhất châu Á thời bấy giờ.',
      'Giành HCV SEAP Games 1961 tại Rangoon và HCĐ Á vận hội ASIAD 1962 tại Jakarta.',
      'Sản sinh huyền thoại Abdul Ghani Minhat — cầu thủ Đông Nam Á đầu tiên được mệnh danh "Vua bóng đá" (Raja Bola).'
    ],
    legends: ['Abdul Ghani Minhat', 'Arthur Koh', 'Robert Choe', 'Edwin Dutton', 'Sexton Lourdes'],
    kits: [
      { year: 1961, label: 'Malaya 1961 (HCV SEAP Games & HCĐ ASIAD)', brand: 'Cổ điển', photo: 'assets/defunct-kits/malaya-1961-home.webp', primary: '#F5C400', secondary: '#141414', shorts: '#141414', collarLabel: 'Cổ polo đen · Sọc dọc vàng-đen Harimau Malaya & Quốc huy Malaya', material: 'Cotton thể thao cổ điển thập niên 1960', desc: 'Chiếc áo sọc vàng đen "Harimau Malaya" đặt nền móng cho biểu tượng Hổ Mã Lai đến tận hôm nay.' }
    ],
    successors: [
      { code: 'MAS', name: 'Malaysia', note: 'Kế thừa trực tiếp kỷ lục Malaya từ 16/9/1963' },
      { code: 'SGP', name: 'Singapore', note: 'Từng thuộc Liên bang Malaysia (1963–1965) rồi độc lập' }
    ],
    story: 'Trước khi Liên bang Malaysia ra đời ngày 16/9/1963, đội tuyển Liên bang Mã Lai (Malaya) đã làm mưa làm gió khắp Đông Nam Á và châu Á trong giai đoạn 1958–1962 với 3 cúp Merdeka liên tiếp, HCV SEAP Games 1961 và HCĐ ASIAD 1962. Cũng chính từ thời Malaya, màu áo vàng sọc đen "Harimau Malaya" trở thành di sản bất diệt của bóng đá Malaysia.'
  }
];
