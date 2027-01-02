// ============================================================================
// LƯU TRỮ LỊCH SỬ BRACKET & ĐỘI HÌNH XUẤT SẮC NHẤT FIFA WORLD CUP (1930 – 2026)
// Bao gồm đủ 23 kỳ World Cup, logo chính thức từng kỳ, nhánh đấu loại trực tiếp
// đúng thể thức từng thời kỳ và Đội hình Tiêu biểu (bỏ qua các kỳ FIFA không bầu chọn)
// ============================================================================
window.WC_ARCHIVE_DATA = [
  {
    year: 2026, host: 'Hoa Kỳ • Canada • Mexico', hostCodes: ['USA','CAN','MEX'],
    logo: 'assets/tournaments/wc-logos/wc-2026.webp',
    teams: 48, matches: 104, goals: 298,
    podium: [['ESP','Tây Ban Nha'], ['ARG','Argentina'], ['ENG','Anh'], ['FRA','Pháp']],
    awards: { goldenBall: 'Rodri (Tây Ban Nha)', goldenBoot: 'Kylian Mbappé (Pháp • 10 bàn)', goldenGlove: 'Unai Simón (Tây Ban Nha)', young: 'Pau Cubarsí (Tây Ban Nha)' },
    format: 'knockout32',
    formatNote: 'Kỳ World Cup đầu tiên mở rộng 48 đội với nhánh đấu loại trực tiếp từ Vòng 1/16 (32 đội) gồm 5 vòng đấu.',
    rounds: [
      { key: 'r32', name: 'Vòng 32 đội', matches: [
        ['ESP','Tây Ban Nha','AUT','Áo','3–0',0],
        ['POR','Bồ Đào Nha','CRO','Croatia','2–1',0],
        ['BEL','Bỉ','SEN','Senegal','3–2',0,'HP'],
        ['USA','Hoa Kỳ','BIH','Bosnia & Herz.','2–0',0],
        ['FRA','Pháp','SWE','Thụy Điển','3–0',0],
        ['GER','Đức','PAR','Paraguay','1–1',1,'3–4 pen'],
        ['NED','Hà Lan','MAR','Ma-rốc','1–1',1,'2–3 pen'],
        ['RSA','Nam Phi','CAN','Canada','0–1',1],
        ['ARG','Argentina','CPV','Cabo Verde','3–2',0,'HP'],
        ['AUS','Úc','EGY','Ai Cập','1–1',1,'2–4 pen'],
        ['SUI','Thụy Sĩ','ALG','Algeria','2–0',0],
        ['COL','Colombia','GHA','Ghana','1–0',0],
        ['ENG','Anh','COD','CHDC Congo','2–1',0],
        ['MEX','Mexico','ECU','Ecuador','2–0',0],
        ['BRA','Brazil','JPN','Nhật Bản','2–1',0],
        ['CIV','Bờ Biển Ngà','NOR','Na Uy','1–2',1]
      ]},
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['ESP','Tây Ban Nha','POR','Bồ Đào Nha','1–0',0],
        ['BEL','Bỉ','USA','Hoa Kỳ','4–1',0],
        ['FRA','Pháp','PAR','Paraguay','1–0',0],
        ['MAR','Ma-rốc','CAN','Canada','3–0',0],
        ['ARG','Argentina','EGY','Ai Cập','3–2',0],
        ['SUI','Thụy Sĩ','COL','Colombia','0–0',0,'4–3 pen'],
        ['ENG','Anh','MEX','Mexico','3–2',0],
        ['BRA','Brazil','NOR','Na Uy','1–2',1]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['ESP','Tây Ban Nha','BEL','Bỉ','2–1',0],
        ['FRA','Pháp','MAR','Ma-rốc','2–0',0],
        ['ARG','Argentina','SUI','Thụy Sĩ','3–1',0,'HP'],
        ['ENG','Anh','NOR','Na Uy','2–1',0,'HP']
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['ESP','Tây Ban Nha','FRA','Pháp','2–0',0],
        ['ARG','Argentina','ENG','Anh','2–1',0]
      ]}
    ],
    thirdPlace: ['ENG','Anh','FRA','Pháp','6–4',0],
    finalMatch: ['ESP','Tây Ban Nha','ARG','Argentina','1–0',0,'HP • Ferran Torres 106\''],
    bestXI: null // FIFA không công bố Đội hình All-Star chính thức
  },
  {
    year: 2022, host: 'Qatar', hostCodes: ['QAT'],
    logo: 'assets/tournaments/wc-logos/wc-2022.webp',
    teams: 32, matches: 64, goals: 172,
    podium: [['ARG','Argentina'], ['FRA','Pháp'], ['CRO','Croatia'], ['MAR','Ma-rốc']],
    awards: { goldenBall: 'Lionel Messi (Argentina)', goldenBoot: 'Kylian Mbappé (Pháp • 8 bàn)', goldenGlove: 'Emiliano Martínez (Argentina)', young: 'Enzo Fernández (Argentina)' },
    format: 'knockout16',
    formatNote: 'Nhánh đấu loại trực tiếp 16 đội (Vòng 1/8 → Tứ kết → Bán kết → Chung kết tại SVĐ Lusail).',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['NED','Hà Lan','USA','Hoa Kỳ','3–1',0],
        ['ARG','Argentina','AUS','Úc','2–1',0],
        ['JPN','Nhật Bản','CRO','Croatia','1–1',1,'1–3 pen'],
        ['BRA','Brazil','KOR','Hàn Quốc','4–1',0],
        ['ENG','Anh','SEN','Senegal','3–0',0],
        ['FRA','Pháp','POL','Ba Lan','3–1',0],
        ['MAR','Ma-rốc','ESP','Tây Ban Nha','0–0',0,'3–0 pen'],
        ['POR','Bồ Đào Nha','SUI','Thụy Sĩ','6–1',0]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['NED','Hà Lan','ARG','Argentina','2–2',1,'3–4 pen'],
        ['CRO','Croatia','BRA','Brazil','1–1',0,'4–2 pen'],
        ['ENG','Anh','FRA','Pháp','1–2',1],
        ['MAR','Ma-rốc','POR','Bồ Đào Nha','1–0',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['ARG','Argentina','CRO','Croatia','3–0',0],
        ['FRA','Pháp','MAR','Ma-rốc','2–0',0]
      ]}
    ],
    thirdPlace: ['CRO','Croatia','MAR','Ma-rốc','2–1',0],
    finalMatch: ['ARG','Argentina','FRA','Pháp','3–3',0,'4–2 pen'],
    bestXI: null // FIFA không công bố Đội hình All-Star chính thức
  },
  {
    year: 2018, host: 'Nga', hostCodes: ['RUS'],
    logo: 'assets/tournaments/wc-logos/wc-2018.webp',
    teams: 32, matches: 64, goals: 169,
    podium: [['FRA','Pháp'], ['CRO','Croatia'], ['BEL','Bỉ'], ['ENG','Anh']],
    awards: { goldenBall: 'Luka Modrić (Croatia)', goldenBoot: 'Harry Kane (Anh • 6 bàn)', goldenGlove: 'Thibaut Courtois (Bỉ)', young: 'Kylian Mbappé (Pháp)' },
    format: 'knockout16',
    formatNote: 'Nhánh đấu loại trực tiếp 16 đội tại Nga (Chung kết tại SVĐ Luzhniki, Moscow).',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['URU','Uruguay','POR','Bồ Đào Nha','2–1',0],
        ['FRA','Pháp','ARG','Argentina','4–3',0],
        ['BRA','Brazil','MEX','Mexico','2–0',0],
        ['BEL','Bỉ','JPN','Nhật Bản','3–2',0],
        ['ESP','Tây Ban Nha','RUS','Nga','1–1',1,'3–4 pen'],
        ['CRO','Croatia','DEN','Đan Mạch','1–1',0,'3–2 pen'],
        ['SWE','Thụy Điển','SUI','Thụy Sĩ','1–0',0],
        ['COL','Colombia','ENG','Anh','1–1',1,'3–4 pen']
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['URU','Uruguay','FRA','Pháp','0–2',1],
        ['BRA','Brazil','BEL','Bỉ','1–2',1],
        ['RUS','Nga','CRO','Croatia','2–2',1,'3–4 pen'],
        ['SWE','Thụy Điển','ENG','Anh','0–2',1]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['FRA','Pháp','BEL','Bỉ','1–0',0],
        ['CRO','Croatia','ENG','Anh','2–1',0,'HP']
      ]}
    ],
    thirdPlace: ['BEL','Bỉ','ENG','Anh','2–0',0],
    finalMatch: ['FRA','Pháp','CRO','Croatia','4–2',0],
    bestXI: {
      source: 'FIFA.com Fan Dream Team 2018',
      formation: '4-2-3-1',
      starters: [
        ['Thibaut Courtois','BEL','GK','Thủ môn'],
        ['Ashley Young','ENG','DF','Hậu vệ trái'], ['Raphaël Varane','FRA','DF','Trung vệ'], ['Diego Godín','URU','DF','Trung vệ'], ['Marcelo','BRA','DF','Hậu vệ'],
        ['Luka Modrić','CRO','MF','Tiền vệ'], ['Philippe Coutinho','BRA','MF','Tiền vệ'], ['Kevin De Bruyne','BEL','MF','Tiền vệ'],
        ['Kylian Mbappé','FRA','FW','Tiền đạo'], ['Harry Kane','ENG','FW','Tiền đạo'], ['Cristiano Ronaldo','POR','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 2014, host: 'Brazil', hostCodes: ['BRA'],
    logo: 'assets/tournaments/wc-logos/wc-2014.webp',
    teams: 32, matches: 64, goals: 171,
    podium: [['GER','Đức'], ['ARG','Argentina'], ['NED','Hà Lan'], ['BRA','Brazil']],
    awards: { goldenBall: 'Lionel Messi (Argentina)', goldenBoot: 'James Rodríguez (Colombia • 6 bàn)', goldenGlove: 'Manuel Neuer (Đức)', young: 'Paul Pogba (Pháp)' },
    format: 'knockout16',
    formatNote: 'Nhánh đấu loại trực tiếp 16 đội tại Brazil (nổi bật trận Bán kết Brazil 1–7 Đức và Chung kết tại Maracanã).',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['BRA','Brazil','CHI','Chile','1–1',0,'3–2 pen'],
        ['COL','Colombia','URU','Uruguay','2–0',0],
        ['FRA','Pháp','NGA','Nigeria','2–0',0],
        ['GER','Đức','ALG','Algeria','2–1',0,'HP'],
        ['NED','Hà Lan','MEX','Mexico','2–1',0],
        ['CRC','Costa Rica','GRE','Hy Lạp','1–1',0,'5–3 pen'],
        ['ARG','Argentina','SUI','Thụy Sĩ','1–0',0,'HP'],
        ['BEL','Bỉ','USA','Hoa Kỳ','2–1',0,'HP']
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['BRA','Brazil','COL','Colombia','2–1',0],
        ['FRA','Pháp','GER','Đức','0–1',1],
        ['NED','Hà Lan','CRC','Costa Rica','0–0',0,'4–3 pen'],
        ['ARG','Argentina','BEL','Bỉ','1–0',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['BRA','Brazil','GER','Đức','1–7',1],
        ['NED','Hà Lan','ARG','Argentina','0–0',1,'2–4 pen']
      ]}
    ],
    thirdPlace: ['BRA','Brazil','NED','Hà Lan','0–3',1],
    finalMatch: ['GER','Đức','ARG','Argentina','1–0',0,'HP • Mario Götze 113\''],
    bestXI: {
      source: 'FIFA.com Dream Team 2014',
      formation: '4-3-3',
      starters: [
        ['Manuel Neuer','GER','GK','Thủ môn'],
        ['Marcelo','BRA','DF','Hậu vệ trái'], ['Mats Hummels','GER','DF','Trung vệ'], ['Thiago Silva','BRA','DF','Trung vệ'], ['David Luiz','BRA','DF','Trung vệ'],
        ['Ángel Di María','ARG','MF','Tiền vệ'], ['Toni Kroos','GER','MF','Tiền vệ'], ['James Rodríguez','COL','MF','Tiền vệ'],
        ['Neymar','BRA','FW','Tiền đạo'], ['Thomas Müller','GER','FW','Tiền đạo'], ['Lionel Messi','ARG','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 2010, host: 'Nam Phi', hostCodes: ['RSA'],
    logo: 'assets/tournaments/wc-logos/wc-2010.webp',
    teams: 32, matches: 64, goals: 145,
    podium: [['ESP','Tây Ban Nha'], ['NED','Hà Lan'], ['GER','Đức'], ['URU','Uruguay']],
    awards: { goldenBall: 'Diego Forlán (Uruguay)', goldenBoot: 'Thomas Müller (Đức • 5 bàn)', goldenGlove: 'Iker Casillas (Tây Ban Nha)', young: 'Thomas Müller (Đức)' },
    format: 'knockout16',
    formatNote: 'Kỳ World Cup đầu tiên tại châu Phi — Tây Ban Nha thắng cả 4 trận knock-out với cùng tỷ số 1–0.',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['URU','Uruguay','KOR','Hàn Quốc','2–1',0],
        ['USA','Hoa Kỳ','GHA','Ghana','1–2',1,'HP'],
        ['NED','Hà Lan','SVK','Slovakia','2–1',0],
        ['BRA','Brazil','CHI','Chile','3–0',0],
        ['ARG','Argentina','MEX','Mexico','3–1',0],
        ['GER','Đức','ENG','Anh','4–1',0],
        ['PAR','Paraguay','JPN','Nhật Bản','0–0',0,'5–3 pen'],
        ['ESP','Tây Ban Nha','POR','Bồ Đào Nha','1–0',0]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['URU','Uruguay','GHA','Ghana','1–1',0,'4–2 pen'],
        ['NED','Hà Lan','BRA','Brazil','2–1',0],
        ['ARG','Argentina','GER','Đức','0–4',1],
        ['PAR','Paraguay','ESP','Tây Ban Nha','0–1',1]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['URU','Uruguay','NED','Hà Lan','2–3',1],
        ['GER','Đức','ESP','Tây Ban Nha','0–1',1]
      ]}
    ],
    thirdPlace: ['URU','Uruguay','GER','Đức','2–3',1],
    finalMatch: ['NED','Hà Lan','ESP','Tây Ban Nha','0–1',1,'HP • Iniesta 116\''],
    bestXI: {
      source: 'FIFA.com All-Star Dream Team 2010',
      formation: '4-4-2',
      starters: [
        ['Iker Casillas','ESP','GK','Thủ môn'],
        ['Philipp Lahm','GER','DF','Hậu vệ phải'], ['Carles Puyol','ESP','DF','Trung vệ'], ['Sergio Ramos','ESP','DF','Hậu vệ'], ['Maicon','BRA','DF','Hậu vệ phải'],
        ['Bastian Schweinsteiger','GER','MF','Tiền vệ'], ['Xavi','ESP','MF','Tiền vệ'], ['Andrés Iniesta','ESP','MF','Tiền vệ'], ['Wesley Sneijder','NED','MF','Tiền vệ'],
        ['David Villa','ESP','FW','Tiền đạo'], ['Diego Forlán','URU','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 2006, host: 'Đức', hostCodes: ['GER'],
    logo: 'assets/tournaments/wc-logos/wc-2006.webp',
    teams: 32, matches: 64, goals: 147,
    podium: [['ITA','Ý'], ['FRA','Pháp'], ['GER','Đức'], ['POR','Bồ Đào Nha']],
    awards: { goldenBall: 'Zinédine Zidane (Pháp)', goldenBoot: 'Miroslav Klose (Đức • 5 bàn)', goldenGlove: 'Gianluigi Buffon (Ý)', young: 'Lukas Podolski (Đức)' },
    format: 'knockout16',
    formatNote: 'Kỳ World Cup cuối cùng FIFA công bố Đội hình All-Star chính thức của Tiểu ban Kỹ thuật (23 cầu thủ).',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['GER','Đức','SWE','Thụy Điển','2–0',0],
        ['ARG','Argentina','MEX','Mexico','2–1',0,'HP'],
        ['ITA','Ý','AUS','Úc','1–0',0],
        ['SUI','Thụy Sĩ','UKR','Ukraine','0–0',1,'0–3 pen'],
        ['ENG','Anh','ECU','Ecuador','1–0',0],
        ['POR','Bồ Đào Nha','NED','Hà Lan','1–0',0],
        ['BRA','Brazil','GHA','Ghana','3–0',0],
        ['ESP','Tây Ban Nha','FRA','Pháp','1–3',1]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['GER','Đức','ARG','Argentina','1–1',0,'4–2 pen'],
        ['ITA','Ý','UKR','Ukraine','3–0',0],
        ['ENG','Anh','POR','Bồ Đào Nha','0–0',1,'1–3 pen'],
        ['BRA','Brazil','FRA','Pháp','0–1',1]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['GER','Đức','ITA','Ý','0–2',1,'HP'],
        ['POR','Bồ Đào Nha','FRA','Pháp','0–1',1]
      ]}
    ],
    thirdPlace: ['GER','Đức','POR','Bồ Đào Nha','3–1',0],
    finalMatch: ['ITA','Ý','FRA','Pháp','1–1',0,'5–3 pen'],
    bestXI: {
      source: 'FIFA Technical Study Group All-Star Team (23 cầu thủ)',
      formation: '4-4-2',
      starters: [
        ['Gianluigi Buffon','ITA','GK','Thủ môn'],
        ['Gianluca Zambrotta','ITA','DF','Hậu vệ'], ['Fabio Cannavaro','ITA','DF','Trung vệ'], ['John Terry','ENG','DF','Trung vệ'], ['Philipp Lahm','GER','DF','Hậu vệ trái'],
        ['Andrea Pirlo','ITA','MF','Tiền vệ'], ['Gennaro Gattuso','ITA','MF','Tiền vệ'], ['Patrick Vieira','FRA','MF','Tiền vệ'], ['Zinédine Zidane','FRA','MF','Tiền vệ'],
        ['Miroslav Klose','GER','FW','Tiền đạo'], ['Thierry Henry','FRA','FW','Tiền đạo']
      ],
      extras: [
        ['Jens Lehmann','GER','GK'], ['Ricardo','POR','GK'], ['Roberto Ayala','ARG','DF'], ['William Gallas','FRA','DF'], ['Ricardo Carvalho','POR','DF'],
        ['Francesco Totti','ITA','MF'], ['Michael Ballack','GER','MF'], ['Gilberto Silva','BRA','MF'], ['Luís Figo','POR','MF'], ['Maniche','POR','MF'],
        ['Luca Toni','ITA','FW'], ['Hernán Crespo','ARG','FW']
      ]
    }
  },
  {
    year: 2002, host: 'Hàn Quốc • Nhật Bản', hostCodes: ['KOR','JPN'],
    logo: 'assets/tournaments/wc-logos/wc-2002.webp',
    teams: 32, matches: 64, goals: 161,
    podium: [['BRA','Brazil'], ['GER','Đức'], ['TUR','Thổ Nhĩ Kỳ'], ['KOR','Hàn Quốc']],
    awards: { goldenBall: 'Oliver Kahn (Đức)', goldenBoot: 'Ronaldo (Brazil • 8 bàn)', goldenGlove: 'Oliver Kahn (Đức)', young: 'Landon Donovan (Mỹ)' },
    format: 'knockout16',
    formatNote: 'Kỳ World Cup đầu tiên tổ chức tại châu Á và đồng đăng cai bởi 2 quốc gia.',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['GER','Đức','PAR','Paraguay','1–0',0],
        ['MEX','Mexico','USA','Hoa Kỳ','0–2',1],
        ['ESP','Tây Ban Nha','IRL','CH Ireland','1–1',0,'3–2 pen'],
        ['KOR','Hàn Quốc','ITA','Ý','2–1',0,'BTV'],
        ['DEN','Đan Mạch','ENG','Anh','0–3',1],
        ['BRA','Brazil','BEL','Bỉ','2–0',0],
        ['SWE','Thụy Điển','SEN','Senegal','1–2',1,'BTV'],
        ['JPN','Nhật Bản','TUR','Thổ Nhĩ Kỳ','0–1',1]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['GER','Đức','USA','Hoa Kỳ','1–0',0],
        ['ESP','Tây Ban Nha','KOR','Hàn Quốc','0–0',1,'3–5 pen'],
        ['ENG','Anh','BRA','Brazil','1–2',1],
        ['SEN','Senegal','TUR','Thổ Nhĩ Kỳ','0–1',1,'BTV']
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['GER','Đức','KOR','Hàn Quốc','1–0',0],
        ['BRA','Brazil','TUR','Thổ Nhĩ Kỳ','1–0',0]
      ]}
    ],
    thirdPlace: ['KOR','Hàn Quốc','TUR','Thổ Nhĩ Kỳ','2–3',1],
    finalMatch: ['GER','Đức','BRA','Brazil','0–2',1],
    bestXI: {
      source: 'FIFA All-Star Team 2002 (16 cầu thủ)',
      formation: '3-4-3',
      starters: [
        ['Oliver Kahn','GER','GK','Thủ môn'],
        ['Roberto Carlos','BRA','DF','Hậu vệ trái'], ['Sol Campbell','ENG','DF','Trung vệ'], ['Hong Myung-bo','KOR','DF','Trung vệ'],
        ['Michael Ballack','GER','MF','Tiền vệ'], ['Rivaldo','BRA','MF','Tiền vệ'], ['Ronaldinho','BRA','MF','Tiền vệ'], ['Claudio Reyna','USA','MF','Tiền vệ'],
        ['Ronaldo','BRA','FW','Tiền đạo'], ['Miroslav Klose','GER','FW','Tiền đạo'], ['Hasan Şaş','TUR','FW','Tiền đạo']
      ],
      extras: [
        ['Rüştü Reçber','TUR','GK'], ['Fernando Hierro','ESP','DF'], ['Alpay Özalan','TUR','DF'], ['Yoo Sang-chul','KOR','MF'], ['El Hadji Diouf','SEN','FW']
      ]
    }
  },
  {
    year: 1998, host: 'Pháp', hostCodes: ['FRA'],
    logo: 'assets/tournaments/wc-logos/wc-1998.webp',
    teams: 32, matches: 64, goals: 171,
    podium: [['FRA','Pháp'], ['BRA','Brazil'], ['CRO','Croatia'], ['NED','Hà Lan']],
    awards: { goldenBall: 'Ronaldo (Brazil)', goldenBoot: 'Davor Šuker (Croatia • 6 bàn)', goldenGlove: 'Fabien Barthez (Pháp)', young: 'Michael Owen (Anh)' },
    format: 'knockout16',
    formatNote: 'Kỳ World Cup đầu tiên mở rộng lên 32 đội bóng — Pháp lần đầu đăng quang ngay trên sân nhà.',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['BRA','Brazil','CHI','Chile','4–1',0],
        ['NGA','Nigeria','DEN','Đan Mạch','1–4',1],
        ['NED','Hà Lan','SRB','Nam Tư','2–1',0],
        ['ARG','Argentina','ENG','Anh','2–2',0,'4–3 pen'],
        ['ITA','Ý','NOR','Na Uy','1–0',0],
        ['FRA','Pháp','PAR','Paraguay','1–0',0,'BTV'],
        ['GER','Đức','MEX','Mexico','2–1',0],
        ['ROU','Romania','CRO','Croatia','0–1',1]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['BRA','Brazil','DEN','Đan Mạch','3–2',0],
        ['NED','Hà Lan','ARG','Argentina','2–1',0],
        ['ITA','Ý','FRA','Pháp','0–0',1,'3–4 pen'],
        ['GER','Đức','CRO','Croatia','0–3',1]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['BRA','Brazil','NED','Hà Lan','1–1',0,'4–2 pen'],
        ['FRA','Pháp','CRO','Croatia','2–1',0]
      ]}
    ],
    thirdPlace: ['NED','Hà Lan','CRO','Croatia','1–2',1],
    finalMatch: ['BRA','Brazil','FRA','Pháp','0–3',1],
    bestXI: {
      source: 'FIFA All-Star Team 1998 (16 cầu thủ)',
      formation: '4-3-3',
      starters: [
        ['Fabien Barthez','FRA','GK','Thủ môn'],
        ['Lilian Thuram','FRA','DF','Hậu vệ phải'], ['Marcel Desailly','FRA','DF','Trung vệ'], ['Frank de Boer','NED','DF','Trung vệ'], ['Roberto Carlos','BRA','DF','Hậu vệ trái'],
        ['Dunga','BRA','MF','Tiền vệ'], ['Edgar Davids','NED','MF','Tiền vệ'], ['Zinédine Zidane','FRA','MF','Tiền vệ'],
        ['Rivaldo','BRA','FW','Tiền đạo'], ['Ronaldo','BRA','FW','Tiền đạo'], ['Davor Šuker','CRO','FW','Tiền đạo']
      ],
      extras: [
        ['José Luis Chilavert','PAR','GK'], ['Carlos Gamarra','PAR','DF'], ['Michael Laudrup','DEN','MF'], ['Dennis Bergkamp','NED','FW'], ['Brian Laudrup','DEN','FW']
      ]
    }
  },
  {
    year: 1994, host: 'Hoa Kỳ', hostCodes: ['USA'],
    logo: 'assets/tournaments/wc-logos/wc-1994.webp',
    teams: 24, matches: 52, goals: 141,
    podium: [['BRA','Brazil'], ['ITA','Ý'], ['SWE','Thụy Điển'], ['BUL','Bulgaria']],
    awards: { goldenBall: 'Romário (Brazil)', goldenBoot: 'Oleg Salenko & Hristo Stoichkov (6 bàn)', goldenGlove: 'Michel Preud\'homme (Bỉ)', young: 'Marc Overmars (Hà Lan)' },
    format: 'knockout16',
    formatNote: 'Kỳ World Cup đầu tiên có trận Chung kết phân định thắng thua bằng loạt sút luân lưu 11m.',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['ROU','Romania','ARG','Argentina','3–2',0],
        ['KSA','Ả Rập Xê Út','SWE','Thụy Điển','1–3',1],
        ['NED','Hà Lan','IRL','CH Ireland','2–0',0],
        ['BRA','Brazil','USA','Hoa Kỳ','1–0',0],
        ['MEX','Mexico','BUL','Bulgaria','1–1',1,'1–3 pen'],
        ['GER','Đức','BEL','Bỉ','3–2',0],
        ['NGA','Nigeria','ITA','Ý','1–2',1,'HP'],
        ['ESP','Tây Ban Nha','SUI','Thụy Sĩ','3–0',0]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['ROU','Romania','SWE','Thụy Điển','2–2',1,'4–5 pen'],
        ['NED','Hà Lan','BRA','Brazil','2–3',1],
        ['BUL','Bulgaria','GER','Đức','2–1',0],
        ['ITA','Ý','ESP','Tây Ban Nha','2–1',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['SWE','Thụy Điển','BRA','Brazil','0–1',1],
        ['BUL','Bulgaria','ITA','Ý','1–2',1]
      ]}
    ],
    thirdPlace: ['SWE','Thụy Điển','BUL','Bulgaria','4–0',0],
    finalMatch: ['BRA','Brazil','ITA','Ý','0–0',0,'3–2 pen'],
    bestXI: {
      source: 'FIFA All-Star Team 1994',
      formation: '4-4-2',
      starters: [
        ['Michel Preud\'homme','BEL','GK','Thủ môn'],
        ['Jorginho','BRA','DF','Hậu vệ phải'], ['Márcio Santos','BRA','DF','Trung vệ'], ['Paolo Maldini','ITA','DF','Hậu vệ trái'], ['Dunga','BRA','MF','Tiền vệ phòng ngự'],
        ['Krasimir Balakov','BUL','MF','Tiền vệ'], ['Gheorghe Hagi','ROU','MF','Tiền vệ'], ['Tomas Brolin','SWE','MF','Tiền vệ'],
        ['Romário','BRA','FW','Tiền đạo'], ['Hristo Stoichkov','BUL','FW','Tiền đạo'], ['Roberto Baggio','ITA','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1990, host: 'Ý', hostCodes: ['ITA'],
    logo: 'assets/tournaments/wc-logos/wc-1990.webp',
    teams: 24, matches: 52, goals: 115,
    podium: [['GER','Tây Đức'], ['ARG','Argentina'], ['ITA','Ý'], ['ENG','Anh']],
    awards: { goldenBall: 'Salvatore Schillaci (Ý)', goldenBoot: 'Salvatore Schillaci (Ý • 6 bàn)', goldenGlove: 'Sergio Goycochea (Argentina)', young: 'Robert Prosinečki (Nam Tư)' },
    format: 'knockout16',
    formatNote: 'Italia \'90 — tái hiện trận Chung kết 1986, Tây Đức đòi nợ thành công trước Argentina tại Rome.',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['CMR','Cameroon','COL','Colombia','2–1',0,'HP'],
        ['ENG','Anh','BEL','Bỉ','1–0',0,'HP'],
        ['GER','Tây Đức','NED','Hà Lan','2–1',0],
        ['CZE','Tiệp Khắc','CRC','Costa Rica','4–1',0],
        ['ITA','Ý','URU','Uruguay','2–0',0],
        ['IRL','CH Ireland','ROU','Romania','0–0',0,'5–4 pen'],
        ['ESP','Tây Ban Nha','SRB','Nam Tư','1–2',1,'HP'],
        ['BRA','Brazil','ARG','Argentina','0–1',1]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['CMR','Cameroon','ENG','Anh','2–3',1,'HP'],
        ['GER','Tây Đức','CZE','Tiệp Khắc','1–0',0],
        ['ITA','Ý','IRL','CH Ireland','1–0',0],
        ['SRB','Nam Tư','ARG','Argentina','0–0',1,'2–3 pen']
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['ENG','Anh','GER','Tây Đức','1–1',1,'3–4 pen'],
        ['ITA','Ý','ARG','Argentina','1–1',1,'3–4 pen']
      ]}
    ],
    thirdPlace: ['ITA','Ý','ENG','Anh','2–1',0],
    finalMatch: ['GER','Tây Đức','ARG','Argentina','1–0',0],
    bestXI: {
      source: 'FIFA All-Star Team 1990',
      formation: '3-5-2',
      starters: [
        ['Sergio Goycochea','ARG','GK','Thủ môn'],
        ['Andreas Brehme','GER','DF','Hậu vệ trái'], ['Paolo Maldini','ITA','DF','Hậu vệ'], ['Franco Baresi','ITA','DF','Trung vệ'],
        ['Diego Maradona','ARG','MF','Tiền vệ'], ['Lothar Matthäus','GER','MF','Tiền vệ'], ['Dragan Stojković','SRB','MF','Tiền vệ'], ['Paul Gascoigne','ENG','MF','Tiền vệ'],
        ['Salvatore Schillaci','ITA','FW','Tiền đạo'], ['Roger Milla','CMR','FW','Tiền đạo'], ['Jürgen Klinsmann','GER','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1986, host: 'Mexico', hostCodes: ['MEX'],
    logo: 'assets/tournaments/wc-logos/wc-1986.webp',
    teams: 24, matches: 52, goals: 132,
    podium: [['ARG','Argentina'], ['GER','Tây Đức'], ['FRA','Pháp'], ['BEL','Bỉ']],
    awards: { goldenBall: 'Diego Maradona (Argentina)', goldenBoot: 'Gary Lineker (Anh • 6 bàn)' },
    format: 'knockout16',
    formatNote: 'Kỳ World Cup đầu tiên áp dụng nhánh 16 đội loại trực tiếp hiện đại — giải đấu huyền thoại của Diego Maradona.',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['ARG','Argentina','URU','Uruguay','1–0',0],
        ['ENG','Anh','PAR','Paraguay','3–0',0],
        ['RUS','Liên Xô','BEL','Bỉ','3–4',1,'HP'],
        ['DEN','Đan Mạch','ESP','Tây Ban Nha','1–5',1],
        ['BRA','Brazil','POL','Ba Lan','4–0',0],
        ['ITA','Ý','FRA','Pháp','0–2',1],
        ['MEX','Mexico','BUL','Bulgaria','2–0',0],
        ['MAR','Ma-rốc','GER','Tây Đức','0–1',1]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['ARG','Argentina','ENG','Anh','2–1',0],
        ['BEL','Bỉ','ESP','Tây Ban Nha','1–1',0,'5–4 pen'],
        ['BRA','Brazil','FRA','Pháp','1–1',1,'3–4 pen'],
        ['MEX','Mexico','GER','Tây Đức','0–0',1,'1–4 pen']
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['ARG','Argentina','BEL','Bỉ','2–0',0],
        ['FRA','Pháp','GER','Tây Đức','0–2',1]
      ]}
    ],
    thirdPlace: ['FRA','Pháp','BEL','Bỉ','4–2',0,'HP'],
    finalMatch: ['ARG','Argentina','GER','Tây Đức','3–2',0],
    bestXI: {
      source: 'FIFA All-Star Team 1986',
      formation: '4-3-3',
      starters: [
        ['Jean-Marie Pfaff','BEL','GK','Thủ môn'],
        ['Josimar','BRA','DF','Hậu vệ phải'], ['Manuel Amoros','FRA','DF','Hậu vệ trái'], ['Júlio César','BRA','DF','Trung vệ'],
        ['Jan Ceulemans','BEL','MF','Tiền vệ'], ['Jean Tigana','FRA','MF','Tiền vệ'], ['Michel Platini','FRA','MF','Tiền vệ'], ['Diego Maradona','ARG','MF','Tiền vệ'],
        ['Preben Elkjær','DEN','FW','Tiền đạo'], ['Emilio Butragueño','ESP','FW','Tiền đạo'], ['Gary Lineker','ENG','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1982, host: 'Tây Ban Nha', hostCodes: ['ESP'],
    logo: 'assets/tournaments/wc-logos/wc-1982.webp',
    teams: 24, matches: 52, goals: 146,
    podium: [['ITA','Ý'], ['GER','Tây Đức'], ['POL','Ba Lan'], ['FRA','Pháp']],
    awards: { goldenBall: 'Paolo Rossi (Ý)', goldenBoot: 'Paolo Rossi (Ý • 6 bàn)' },
    format: 'group2_sf',
    formatNote: 'Vòng bảng thứ 2 gồm 4 bảng (mỗi bảng 3 đội) chọn 4 đội nhất bảng vào Bán kết.',
    stageGroups: [
      { name: 'Bảng A (Vòng 2)', teams: [['POL','Ba Lan',3,'3–0',true], ['RUS','Liên Xô',3,'1–0',false], ['BEL','Bỉ',0,'0–4',false]] },
      { name: 'Bảng B (Vòng 2)', teams: [['GER','Tây Đức',3,'2–1',true], ['ENG','Anh',2,'0–0',false], ['ESP','Tây Ban Nha',1,'1–2',false]] },
      { name: 'Bảng C (Vòng 2)', teams: [['ITA','Ý',4,'5–3',true], ['BRA','Brazil',2,'5–4',false], ['ARG','Argentina',0,'2–5',false]] },
      { name: 'Bảng D (Vòng 2)', teams: [['FRA','Pháp',4,'5–1',true], ['AUT','Áo',1,'2–3',false], ['NIR','Bắc Ireland',1,'3–6',false]] }
    ],
    rounds: [
      { key: 'sf', name: 'Bán kết', matches: [
        ['POL','Ba Lan','ITA','Ý','0–2',1],
        ['GER','Tây Đức','FRA','Pháp','3–3',0,'5–4 pen']
      ]}
    ],
    thirdPlace: ['POL','Ba Lan','FRA','Pháp','3–2',0],
    finalMatch: ['ITA','Ý','GER','Tây Đức','3–1',0],
    bestXI: {
      source: 'FIFA All-Star Team 1982',
      formation: '4-3-3',
      starters: [
        ['Dino Zoff','ITA','GK','Thủ môn'],
        ['Luizinho','BRA','DF','Trung vệ'], ['Júnior','BRA','DF','Hậu vệ trái'], ['Claudio Gentile','ITA','DF','Hậu vệ'], ['Fulvio Collovati','ITA','DF','Trung vệ'],
        ['Zbigniew Boniek','POL','MF','Tiền vệ'], ['Falcão','BRA','MF','Tiền vệ'], ['Michel Platini','FRA','MF','Tiền vệ'], ['Zico','BRA','MF','Tiền vệ'],
        ['Paolo Rossi','ITA','FW','Tiền đạo'], ['Karl-Heinz Rummenigge','GER','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1978, host: 'Argentina', hostCodes: ['ARG'],
    logo: 'assets/tournaments/wc-logos/wc-1978.webp',
    teams: 16, matches: 38, goals: 102,
    podium: [['ARG','Argentina'], ['NED','Hà Lan'], ['BRA','Brazil'], ['ITA','Ý']],
    awards: { goldenBall: 'Mario Kempes (Argentina)', goldenBoot: 'Mario Kempes (Argentina • 6 bàn)' },
    format: 'group2_final',
    formatNote: 'Vòng bảng thứ 2 gồm 2 bảng (mỗi bảng 4 đội): 2 đội nhất bảng vào thẳng Chung kết, 2 đội nhì bảng tranh Hạng Ba.',
    stageGroups: [
      { name: 'Bảng A (Vòng 2)', teams: [['NED','Hà Lan',5,'9–4',true], ['ITA','Ý',3,'2–2',false], ['GER','Tây Đức',2,'4–5',false], ['AUT','Áo',2,'4–8',false]] },
      { name: 'Bảng B (Vòng 2)', teams: [['ARG','Argentina',5,'8–0',true], ['BRA','Brazil',5,'6–1',false], ['POL','Ba Lan',2,'2–5',false], ['PER','Peru',0,'0–10',false]] }
    ],
    rounds: [],
    thirdPlace: ['BRA','Brazil','ITA','Ý','2–1',0],
    finalMatch: ['ARG','Argentina','NED','Hà Lan','3–1',0,'HP'],
    bestXI: {
      source: 'FIFA All-Star Team 1978',
      formation: '4-3-3',
      starters: [
        ['Ubaldo Fillol','ARG','GK','Thủ môn'],
        ['Berti Vogts','GER','DF','Hậu vệ phải'], ['Ruud Krol','NED','DF','Trung vệ'], ['Daniel Passarella','ARG','DF','Trung vệ'], ['Alberto Tarantini','ARG','DF','Hậu vệ trái'],
        ['Dirceu','BRA','MF','Tiền vệ'], ['Teófilo Cubillas','PER','MF','Tiền vệ'], ['Rob Rensenbrink','NED','MF','Tiền vệ'],
        ['Roberto Bettega','ITA','FW','Tiền đạo'], ['Paolo Rossi','ITA','FW','Tiền đạo'], ['Mario Kempes','ARG','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1974, host: 'Tây Đức', hostCodes: ['GER'],
    logo: 'assets/tournaments/wc-logos/wc-1974.webp',
    teams: 16, matches: 38, goals: 97,
    podium: [['GER','Tây Đức'], ['NED','Hà Lan'], ['POL','Ba Lan'], ['BRA','Brazil']],
    awards: { goldenBall: 'Johan Cruyff (Hà Lan)', goldenBoot: 'Grzegorz Lato (Ba Lan • 7 bàn)' },
    format: 'group2_final',
    formatNote: 'Vòng bảng thứ 2 gồm 2 bảng 4 đội: đội nhất mỗi bảng vào Chung kết (Tây Đức gặp Hà Lan "Bóng đá tổng lực").',
    stageGroups: [
      { name: 'Bảng A (Vòng 2)', teams: [['NED','Hà Lan',6,'8–0',true], ['BRA','Brazil',4,'3–3',false], ['GER','Đông Đức',1,'1–4',false], ['ARG','Argentina',1,'2–7',false]] },
      { name: 'Bảng B (Vòng 2)', teams: [['GER','Tây Đức',6,'7–2',true], ['POL','Ba Lan',4,'3–2',false], ['SWE','Thụy Điển',2,'4–6',false], ['SRB','Nam Tư',0,'2–6',false]] }
    ],
    rounds: [],
    thirdPlace: ['BRA','Brazil','POL','Ba Lan','0–1',1],
    finalMatch: ['NED','Hà Lan','GER','Tây Đức','1–2',1],
    bestXI: {
      source: 'FIFA All-Star Team 1974',
      formation: '4-3-3',
      starters: [
        ['Sepp Maier','GER','GK','Thủ môn'],
        ['Berti Vogts','GER','DF','Hậu vệ phải'], ['Ruud Krol','NED','DF','Hậu vệ trái'], ['Franz Beckenbauer','GER','DF','Libero'], ['Paul Breitner','GER','DF','Hậu vệ'],
        ['Elías Figueroa','CHI','DF','Trung vệ'], ['Wolfgang Overath','GER','MF','Tiền vệ'], ['Kazimierz Deyna','POL','MF','Tiền vệ'],
        ['Johan Neeskens','NED','MF','Tiền vệ'], ['Rob Rensenbrink','NED','FW','Tiền đạo'], ['Johan Cruyff','NED','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1970, host: 'Mexico', hostCodes: ['MEX'],
    logo: 'assets/tournaments/wc-logos/wc-1970.webp',
    teams: 16, matches: 32, goals: 95,
    podium: [['BRA','Brazil'], ['ITA','Ý'], ['GER','Tây Đức'], ['URU','Uruguay']],
    awards: { goldenBoot: 'Gerd Müller (Tây Đức • 10 bàn)' },
    format: 'knockout8',
    formatNote: 'Nhánh đấu loại trực tiếp từ Tứ kết (8 đội) — Brazil vô địch lần thứ 3 và giữ vĩnh viễn cúp Nữ thần Vàng Jules Rimet.',
    rounds: [
      { key: 'qf', name: 'Tứ kết', matches: [
        ['BRA','Brazil','PER','Peru','4–2',0],
        ['URU','Uruguay','RUS','Liên Xô','1–0',0,'HP'],
        ['ITA','Ý','MEX','Mexico','4–1',0],
        ['GER','Tây Đức','ENG','Anh','3–2',0,'HP']
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['BRA','Brazil','URU','Uruguay','3–1',0],
        ['ITA','Ý','GER','Tây Đức','4–3',0,'HP • Trận đấu Thế kỷ']
      ]}
    ],
    thirdPlace: ['GER','Tây Đức','URU','Uruguay','1–0',0],
    finalMatch: ['BRA','Brazil','ITA','Ý','4–1',0],
    bestXI: {
      source: 'FIFA All-Star Team 1970',
      formation: '4-2-4',
      starters: [
        ['Ladislao Mazurkiewicz','URU','GK','Thủ môn'],
        ['Carlos Alberto','BRA','DF','Hậu vệ phải'], ['Atilio Ancheta','URU','DF','Trung vệ'], ['Franz Beckenbauer','GER','DF','Libero'], ['Giacinto Facchetti','ITA','DF','Hậu vệ trái'],
        ['Gérson','BRA','MF','Tiền vệ'], ['Rivellino','BRA','MF','Tiền vệ'], ['Bobby Charlton','ENG','MF','Tiền vệ'],
        ['Jairzinho','BRA','FW','Tiền đạo'], ['Gerd Müller','GER','FW','Tiền đạo'], ['Pelé','BRA','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1966, host: 'Anh', hostCodes: ['ENG'],
    logo: 'assets/tournaments/wc-logos/wc-1966.webp',
    teams: 16, matches: 32, goals: 89,
    podium: [['ENG','Anh'], ['GER','Tây Đức'], ['POR','Bồ Đào Nha'], ['RUS','Liên Xô']],
    awards: { goldenBoot: 'Eusébio (Bồ Đào Nha • 9 bàn)' },
    format: 'knockout8',
    formatNote: 'Nhánh đấu từ Tứ kết (8 đội) — Tuyển Anh lần đầu vô địch thế giới tại Wembley với hat-trick của Geoff Hurst.',
    rounds: [
      { key: 'qf', name: 'Tứ kết', matches: [
        ['ENG','Anh','ARG','Argentina','1–0',0],
        ['POR','Bồ Đào Nha','PRK','CHDCND Triều Tiên','5–3',0],
        ['GER','Tây Đức','URU','Uruguay','4–0',0],
        ['RUS','Liên Xô','HUN','Hungary','2–1',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['ENG','Anh','POR','Bồ Đào Nha','2–1',0],
        ['GER','Tây Đức','RUS','Liên Xô','2–1',0]
      ]}
    ],
    thirdPlace: ['POR','Bồ Đào Nha','RUS','Liên Xô','2–1',0],
    finalMatch: ['ENG','Anh','GER','Tây Đức','4–2',0,'HP'],
    bestXI: {
      source: 'FIFA All-Star Team 1966',
      formation: '4-3-3',
      starters: [
        ['Gordon Banks','ENG','GK','Thủ môn'],
        ['George Cohen','ENG','DF','Hậu vệ phải'], ['Bobby Moore','ENG','DF','Trung vệ'], ['Vicente','POR','DF','Trung vệ'], ['Silvio Marzolini','ARG','DF','Hậu vệ trái'],
        ['Franz Beckenbauer','GER','MF','Tiền vệ'], ['Mário Coluna','POR','MF','Tiền vệ'], ['Bobby Charlton','ENG','MF','Tiền vệ'],
        ['Flórián Albert','HUN','FW','Tiền đạo'], ['Uwe Seeler','GER','FW','Tiền đạo'], ['Eusébio','POR','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1962, host: 'Chile', hostCodes: ['CHI'],
    logo: 'assets/tournaments/wc-logos/wc-1962.webp',
    teams: 16, matches: 32, goals: 89,
    podium: [['BRA','Brazil'], ['CZE','Tiệp Khắc'], ['CHI','Chile'], ['SRB','Nam Tư']],
    awards: { goldenBoot: 'Garrincha & 5 cầu thủ khác (4 bàn)' },
    format: 'knockout8',
    formatNote: 'Nhánh đấu từ Tứ kết (8 đội) — Garrincha tỏa sáng rực rỡ giúp Brazil bảo vệ thành công ngôi vương.',
    rounds: [
      { key: 'qf', name: 'Tứ kết', matches: [
        ['BRA','Brazil','ENG','Anh','3–1',0],
        ['CHI','Chile','RUS','Liên Xô','2–1',0],
        ['CZE','Tiệp Khắc','HUN','Hungary','1–0',0],
        ['SRB','Nam Tư','GER','Tây Đức','1–0',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['BRA','Brazil','CHI','Chile','4–2',0],
        ['CZE','Tiệp Khắc','SRB','Nam Tư','3–1',0]
      ]}
    ],
    thirdPlace: ['CHI','Chile','SRB','Nam Tư','1–0',0],
    finalMatch: ['BRA','Brazil','CZE','Tiệp Khắc','3–1',0],
    bestXI: {
      source: 'FIFA All-Star Team 1962',
      formation: '4-2-4',
      starters: [
        ['Viliam Schrojf','CZE','GK','Thủ môn'],
        ['Djalma Santos','BRA','DF','Hậu vệ phải'], ['Cesare Maldini','ITA','DF','Trung vệ'], ['Valery Voronin','RUS','DF','Hậu vệ'], ['Karl-Heinz Schnellinger','GER','DF','Hậu vệ trái'],
        ['Zágallo','BRA','MF','Tiền vệ'], ['Zito','BRA','MF','Tiền vệ'], ['Josef Masopust','CZE','MF','Tiền vệ'],
        ['Vavá','BRA','FW','Tiền đạo'], ['Garrincha','BRA','FW','Tiền đạo'], ['Leonel Sánchez','CHI','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1958, host: 'Thụy Điển', hostCodes: ['SWE'],
    logo: 'assets/tournaments/wc-logos/wc-1958.webp',
    teams: 16, matches: 35, goals: 126,
    podium: [['BRA','Brazil'], ['SWE','Thụy Điển'], ['FRA','Pháp'], ['GER','Tây Đức']],
    awards: { goldenBoot: 'Just Fontaine (Pháp • 13 bàn — Kỷ lục)' },
    format: 'knockout8',
    formatNote: 'Nhánh đấu từ Tứ kết — "Vua bóng đá" Pelé 17 tuổi ra mắt thế giới, cùng Brazil vô địch lần đầu tiên.',
    rounds: [
      { key: 'qf', name: 'Tứ kết', matches: [
        ['BRA','Brazil','WAL','Xứ Wales','1–0',0],
        ['FRA','Pháp','NIR','Bắc Ireland','4–0',0],
        ['SWE','Thụy Điển','RUS','Liên Xô','2–0',0],
        ['GER','Tây Đức','SRB','Nam Tư','1–0',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['BRA','Brazil','FRA','Pháp','5–2',0],
        ['SWE','Thụy Điển','GER','Tây Đức','3–1',0]
      ]}
    ],
    thirdPlace: ['FRA','Pháp','GER','Tây Đức','6–3',0],
    finalMatch: ['BRA','Brazil','SWE','Thụy Điển','5–2',0],
    bestXI: {
      source: 'FIFA All-Star Team 1958',
      formation: '4-2-4',
      starters: [
        ['Harry Gregg','NIR','GK','Thủ môn'],
        ['Djalma Santos','BRA','DF','Hậu vệ phải'], ['Bellini','BRA','DF','Trung vệ'], ['Nílton Santos','BRA','DF','Hậu vệ trái'],
        ['Danny Blanchflower','NIR','MF','Tiền vệ'], ['Didi','BRA','MF','Tiền vệ'], ['Gunnar Gren','SWE','MF','Tiền vệ'],
        ['Raymond Kopa','FRA','FW','Tiền đạo'], ['Pelé','BRA','FW','Tiền đạo'], ['Garrincha','BRA','FW','Tiền đạo'], ['Just Fontaine','FRA','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1954, host: 'Thụy Sĩ', hostCodes: ['SUI'],
    logo: 'assets/tournaments/wc-logos/wc-1954.webp',
    teams: 16, matches: 26, goals: 140,
    podium: [['GER','Tây Đức'], ['HUN','Hungary'], ['AUT','Áo'], ['URU','Uruguay']],
    awards: { goldenBoot: 'Sándor Kocsis (Hungary • 11 bàn)' },
    format: 'knockout8',
    formatNote: 'Kỳ World Cup nhiều bàn thắng nhất/trận (5,38 bàn) — "Phép màu Bern" của Tây Đức trước Hungary bất bại.',
    rounds: [
      { key: 'qf', name: 'Tứ kết', matches: [
        ['GER','Tây Đức','SRB','Nam Tư','2–0',0],
        ['AUT','Áo','SUI','Thụy Sĩ','7–5',0],
        ['HUN','Hungary','BRA','Brazil','4–2',0],
        ['URU','Uruguay','ENG','Anh','4–2',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['GER','Tây Đức','AUT','Áo','6–1',0],
        ['HUN','Hungary','URU','Uruguay','4–2',0,'HP']
      ]}
    ],
    thirdPlace: ['AUT','Áo','URU','Uruguay','3–1',0],
    finalMatch: ['GER','Tây Đức','HUN','Hungary','3–2',0],
    bestXI: {
      source: 'FIFA All-Star Team 1954',
      formation: '3-2-5',
      starters: [
        ['Gyula Grosics','HUN','GK','Thủ môn'],
        ['Ernst Ocwirk','AUT','DF','Hậu vệ'], ['Djalma Santos','BRA','DF','Hậu vệ'], ['José Santamaría','URU','DF','Trung vệ'],
        ['Fritz Walter','GER','MF','Tiền vệ'], ['József Bozsik','HUN','MF','Tiền vệ'],
        ['Nándor Hidegkuti','HUN','FW','Tiền đạo'], ['Sándor Kocsis','HUN','FW','Tiền đạo'], ['Ferenc Puskás','HUN','FW','Tiền đạo'], ['Helmut Rahn','GER','FW','Tiền đạo'], ['Zoltán Czibor','HUN','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1950, host: 'Brazil', hostCodes: ['BRA'],
    logo: 'assets/tournaments/wc-logos/wc-1950.webp',
    teams: 13, matches: 22, goals: 88,
    podium: [['URU','Uruguay'], ['BRA','Brazil'], ['SWE','Thụy Điển'], ['ESP','Tây Ban Nha']],
    awards: { goldenBoot: 'Ademir (Brazil • 8 bàn)' },
    format: 'final_group_1950',
    formatNote: 'Kỳ World Cup duy nhất không đá bán kết/chung kết loại trực tiếp mà đá Vòng bảng Chung kết 4 đội vòng tròn tính điểm (trận cuối Uruguay thắng Brazil 2–1 tại Maracanã đi vào lịch sử với tên gọi "Maracanazo").',
    stageGroups: [
      { name: 'Vòng bảng Chung kết (4 đội tranh ngôi vô địch)', teams: [
        ['URU','Uruguay',5,'7–5',true],
        ['BRA','Brazil',4,'14–4',false],
        ['SWE','Thụy Điển',2,'6–11',false],
        ['ESP','Tây Ban Nha',1,'4–11',false]
      ]}
    ],
    rounds: [
      { key: 'fg', name: '6 trận Vòng bảng Chung kết', matches: [
        ['BRA','Brazil','SWE','Thụy Điển','7–1',0],
        ['URU','Uruguay','ESP','Tây Ban Nha','2–2',-1],
        ['BRA','Brazil','ESP','Tây Ban Nha','6–1',0],
        ['URU','Uruguay','SWE','Thụy Điển','3–2',0],
        ['SWE','Thụy Điển','ESP','Tây Ban Nha','3–1',0],
        ['URU','Uruguay','BRA','Brazil','2–1',0,'Maracanazo • Trận quyết định']
      ]}
    ],
    thirdPlace: null,
    finalMatch: ['URU','Uruguay','BRA','Brazil','2–1',0,'Quyết định ngôi vương tại Maracanã'],
    bestXI: {
      source: 'FIFA All-Star Team 1950',
      formation: '3-2-5',
      starters: [
        ['Roque Máspoli','URU','GK','Thủ môn'],
        ['Erik Nilsson','SWE','DF','Hậu vệ'], ['José Parra','ESP','DF','Hậu vệ'], ['Víctor Rodríguez Andrade','URU','DF','Hậu vệ'],
        ['Obdulio Varela','URU','MF','Tiền vệ'], ['Bauer','BRA','MF','Tiền vệ'],
        ['Alcides Ghiggia','URU','FW','Tiền đạo'], ['Jair','BRA','FW','Tiền đạo'], ['Zizinho','BRA','FW','Tiền đạo'], ['Ademir','BRA','FW','Tiền đạo'], ['Juan Alberto Schiaffino','URU','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1938, host: 'Pháp', hostCodes: ['FRA'],
    logo: 'assets/tournaments/wc-logos/wc-1938.webp',
    teams: 15, matches: 18, goals: 84,
    podium: [['ITA','Ý'], ['HUN','Hungary'], ['BRA','Brazil'], ['SWE','Thụy Điển']],
    awards: { goldenBoot: 'Leônidas (Brazil • 7 bàn)' },
    format: 'knockout16',
    formatNote: 'Toàn bộ giải đấu diễn ra theo thể thức loại trực tiếp 16 đội ngay từ Vòng 1/8 (Áo rút lui nên Thụy Điển vào thẳng Tứ kết).',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['ITA','Ý','NOR','Na Uy','2–1',0,'HP'],
        ['FRA','Pháp','BEL','Bỉ','3–1',0],
        ['BRA','Brazil','POL','Ba Lan','6–5',0,'HP'],
        ['CZE','Tiệp Khắc','NED','Hà Lan','3–0',0,'HP'],
        ['HUN','Hungary','IDN','Đông Ấn Hà Lan','6–0',0],
        ['SUI','Thụy Sĩ','GER','Đức','4–2',0,'Đá lại (1–1)'],
        ['CUB','Cuba','ROU','Romania','2–1',0,'Đá lại (3–3)'],
        ['SWE','Thụy Điển','AUT','Áo','w/o',0,'Áo rút lui']
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['ITA','Ý','FRA','Pháp','3–1',0],
        ['BRA','Brazil','CZE','Tiệp Khắc','2–1',0,'Đá lại (1–1)'],
        ['HUN','Hungary','SUI','Thụy Sĩ','2–0',0],
        ['SWE','Thụy Điển','CUB','Cuba','8–0',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['ITA','Ý','BRA','Brazil','2–1',0],
        ['HUN','Hungary','SWE','Thụy Điển','5–1',0]
      ]}
    ],
    thirdPlace: ['BRA','Brazil','SWE','Thụy Điển','4–2',0],
    finalMatch: ['ITA','Ý','HUN','Hungary','4–2',0],
    bestXI: {
      source: 'FIFA All-Star Team 1938',
      formation: '2-3-5',
      starters: [
        ['František Plánička','CZE','GK','Thủ môn'],
        ['Pietro Rava','ITA','DF','Hậu vệ'], ['Alfredo Foni','ITA','DF','Hậu vệ'], ['Domingos da Guia','BRA','DF','Trung vệ'],
        ['Michele Andreolo','ITA','MF','Tiền vệ'], ['Ugo Locatelli','ITA','MF','Tiền vệ'],
        ['Gino Colaussi','ITA','FW','Tiền đạo'], ['György Sárosi','HUN','FW','Tiền đạo'], ['Giuseppe Meazza','ITA','FW','Tiền đạo'], ['Leônidas','BRA','FW','Tiền đạo'], ['Silvio Piola','ITA','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1934, host: 'Ý', hostCodes: ['ITA'],
    logo: 'assets/tournaments/wc-logos/wc-1934.webp',
    teams: 16, matches: 17, goals: 70,
    podium: [['ITA','Ý'], ['CZE','Tiệp Khắc'], ['GER','Đức'], ['AUT','Áo']],
    awards: { goldenBoot: 'Oldřich Nejedlý (Tiệp Khắc • 5 bàn)' },
    format: 'knockout16',
    formatNote: 'Toàn bộ 16 đội thi đấu loại trực tiếp ngay từ Vòng 1/8 — Ý vô địch lần đầu trên sân nhà.',
    rounds: [
      { key: 'r16', name: 'Vòng 1/8', matches: [
        ['ITA','Ý','USA','Hoa Kỳ','7–1',0],
        ['ESP','Tây Ban Nha','BRA','Brazil','3–1',0],
        ['AUT','Áo','FRA','Pháp','3–2',0,'HP'],
        ['HUN','Hungary','EGY','Ai Cập','4–2',0],
        ['CZE','Tiệp Khắc','ROU','Romania','2–1',0],
        ['SUI','Thụy Sĩ','NED','Hà Lan','3–2',0],
        ['GER','Đức','BEL','Bỉ','5–2',0],
        ['SWE','Thụy Điển','ARG','Argentina','3–2',0]
      ]},
      { key: 'qf', name: 'Tứ kết', matches: [
        ['ITA','Ý','ESP','Tây Ban Nha','1–0',0,'Đá lại (1–1)'],
        ['AUT','Áo','HUN','Hungary','2–1',0],
        ['CZE','Tiệp Khắc','SUI','Thụy Sĩ','3–2',0],
        ['GER','Đức','SWE','Thụy Điển','2–1',0]
      ]},
      { key: 'sf', name: 'Bán kết', matches: [
        ['ITA','Ý','AUT','Áo','1–0',0],
        ['CZE','Tiệp Khắc','GER','Đức','3–1',0]
      ]}
    ],
    thirdPlace: ['GER','Đức','AUT','Áo','3–2',0],
    finalMatch: ['ITA','Ý','CZE','Tiệp Khắc','2–1',0,'HP'],
    bestXI: {
      source: 'FIFA All-Star Team 1934',
      formation: '2-3-5',
      starters: [
        ['Ricardo Zamora','ESP','GK','Thủ môn'],
        ['Jacinto Quincoces','ESP','DF','Hậu vệ'], ['Eraldo Monzeglio','ITA','DF','Hậu vệ'],
        ['Luis Monti','ITA','MF','Tiền vệ'], ['Attilio Ferraris','ITA','MF','Tiền vệ'], ['Leonardo Cilaurren','ESP','MF','Tiền vệ'],
        ['Giuseppe Meazza','ITA','FW','Tiền đạo'], ['Raimundo Orsi','ITA','FW','Tiền đạo'], ['Enrique Guaita','ITA','FW','Tiền đạo'], ['Matthias Sindelar','AUT','FW','Tiền đạo'], ['Oldřich Nejedlý','CZE','FW','Tiền đạo']
      ]
    }
  },
  {
    year: 1930, host: 'Uruguay', hostCodes: ['URU'],
    logo: 'assets/tournaments/wc-logos/wc-1930.webp',
    teams: 13, matches: 18, goals: 70,
    podium: [['URU','Uruguay'], ['ARG','Argentina'], ['USA','Hoa Kỳ'], ['SRB','Nam Tư']],
    awards: { goldenBoot: 'Guillermo Stábile (Argentina • 8 bàn)' },
    format: 'knockout4',
    formatNote: 'Kỳ World Cup đầu tiên trong lịch sử: 4 đội đứng đầu 4 bảng vào thẳng Bán kết (không có trận tranh hạng Ba; FIFA xếp Mỹ hạng 3 nhờ hiệu số).',
    rounds: [
      { key: 'sf', name: 'Bán kết', matches: [
        ['ARG','Argentina','USA','Hoa Kỳ','6–1',0],
        ['URU','Uruguay','SRB','Nam Tư','6–1',0]
      ]}
    ],
    thirdPlace: null,
    finalMatch: ['URU','Uruguay','ARG','Argentina','4–2',0],
    bestXI: {
      source: 'FIFA All-Star Team 1930',
      formation: '2-3-5',
      starters: [
        ['Enrique Ballesteros','URU','GK','Thủ môn'],
        ['José Nasazzi','URU','DF','Hậu vệ'], ['Milutin Ivković','SRB','DF','Hậu vệ'],
        ['Luis Monti','ARG','MF','Tiền vệ'], ['Álvaro Gestido','URU','MF','Tiền vệ'], ['José Leandro Andrade','URU','MF','Tiền vệ'],
        ['Pedro Cea','URU','FW','Tiền đạo'], ['Héctor Castro','URU','FW','Tiền đạo'], ['Héctor Scarone','URU','FW','Tiền đạo'], ['Guillermo Stábile','ARG','FW','Tiền đạo'], ['Bert Patenaude','USA','FW','Tiền đạo']
      ]
    }
  }
];
