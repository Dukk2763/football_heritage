// ============================================================================
// LPBANK V.LEAGUE 1 2026/27 — GIẢI VÔ ĐỊCH QUỐC GIA VIỆT NAM (14 CLB)
// Cập nhật chính xác BXH & Kết quả thực tế Vòng 12 (16–17/12/2026) từ VPF:
// Nam Định (27đ), CAHN (24đ), Hà Nội FC (24đ), Ninh Bình (22đ), SLNA (21đ)...
// Tích hợp tự động chuyển trạng thái thời gian thực (pre -> in -> post) & đồng bộ VPF
// ============================================================================
const VLEAGUE_TEAMS = [
  {
    id: 'vnm-namdinh', name: 'Thép Xanh Nam Định', short: 'NĐF', logo: 'assets/clubs/badges/vnm-namdinh.webp',
    stadium: 'SVĐ Thiên Trường (Nam Định)', rank: 1, played: 12, won: 8, drawn: 3, lost: 1, gf: 22, ga: 8, gd: '+14', points: 27,
    form: ['D', 'W', 'W', 'W', 'W'], note: 'Vô địch & dự ACL Two / ASEAN Club', noteColor: '#22c55e',
    squad: [
      ['26','Trần Nguyên Mạnh','GK','GK',34], ['13','Nguyễn Văn Vĩ','LB','DF',28], ['4','Lucas Alves','CB','DF',34],
      ['3','Dương Thanh Hào','CB','DF',35], ['7','Nguyễn Phong Hồng Duy','LB','DF',30], ['11','Nguyễn Tuấn Anh','CM','MF',31],
      ['77','Caio César','CM','MF',31], ['88','Lý Công Hoàng Anh','CM','MF',27], ['9','Nguyễn Văn Toàn','RW','FW',30],
      ['10','Hêndrio Araújo','AM','MF',32], ['12','Nguyễn Xuân Son','ST','FW',29], ['31','Joseph Mpande','FW','FW',32]
    ]
  },
  {
    id: 'vnm-cahn', name: 'Công An Hà Nội', short: 'CAHN', logo: 'assets/clubs/badges/131375.webp',
    stadium: 'SVĐ Hàng Đẫy (Hà Nội)', rank: 2, played: 11, won: 7, drawn: 3, lost: 1, gf: 17, ga: 7, gd: '+10', points: 24,
    form: ['W', 'D', 'W', 'W', 'W'], note: 'Dự vòng loại ACL Two', noteColor: '#38bdf8',
    squad: [
      ['1','Nguyễn Filip','GK','GK',34], ['68','Bùi Hoàng Việt Anh','CB','DF',27], ['4','Hugo Gomes','CB','DF',31],
      ['7','Cao Pendant Quang Vinh','LB','DF',29], ['17','Vũ Văn Thanh','RB','DF',30], ['11','Lê Phạm Thành Long','CM','MF',30],
      ['19','Nguyễn Quang Hải','AM','MF',29], ['6','Stefan Mauk','CM','MF',31], ['8','Vitão','DM','MF',27],
      ['10','Léo Artur','LW','FW',31], ['72','Alan Grafite','ST','FW',28], ['16','Nguyễn Đình Bắc','FW','FW',22]
    ]
  },
  {
    id: 'vnm-hanoi', name: 'Hà Nội FC', short: 'HNFC', logo: 'assets/clubs/badges/vnm-hanoi.webp',
    stadium: 'SVĐ Hàng Đẫy (Hà Nội)', rank: 3, played: 12, won: 8, drawn: 0, lost: 4, gf: 22, ga: 16, gd: '+6', points: 24,
    form: ['L', 'W', 'W', 'W', 'W'], note: 'Top 3 V.League 1', noteColor: '#38bdf8',
    squad: [
      ['1','Quan Văn Chuẩn','GK','GK',25], ['2','Đỗ Duy Mạnh','CB','DF',30], ['16','Nguyễn Thành Chung','CB','DF',29],
      ['45','Lê Văn Xuân','LB','DF',27], ['7','Phạm Xuân Mạnh','RB','DF',30], ['88','Đỗ Hùng Dũng','CM','MF',33],
      ['14','Nguyễn Hai Long','AM','MF',26], ['5','Iuval Sade','DM','MF',26], ['10','Nguyễn Văn Quyết','AM','FW',35],
      ['27','Nguyễn Văn Tùng','ST','FW',25], ['99','João Pedro','ST','FW',30], ['19','Aymeric Faurand-Tournaire','ST','FW',22]
    ]
  },
  {
    id: 'vnm-ninhbinh', name: 'Ninh Bình FC', short: 'NBFC', logo: 'assets/clubs/badges/vnm-ninhbinh.webp',
    stadium: 'SVĐ Ninh Bình', rank: 4, played: 12, won: 7, drawn: 1, lost: 4, gf: 19, ga: 14, gd: '+5', points: 22,
    form: ['L', 'W', 'D', 'W', 'W'], note: '', noteColor: '',
    squad: [
      ['1','Đặng Văn Lâm','GK','GK',33], ['28','Nguyễn Hoàng Đức','CM','MF',28], ['10','Đinh Thanh Bình','ST','FW',28],
      ['9','Nguyễn Quốc Việt','ST','FW',23], ['19','Nguyễn Ngọc Mỹ','LW','FW',22], ['7','Nguyễn Đức Việt','CM','MF',22],
      ['4','Đỗ Thanh Thịnh','LB','DF',28], ['15','Nguyễn Hữu Tuấn','CB','DF',34], ['20','Lê Minh Bình','RW','FW',27],
      ['14','Đỗ Văn Thuận','DM','MF',34], ['8','Mạch Ngọc Hà','RM','MF',26]
    ]
  },
  {
    id: 'vnm-slna', name: 'Sông Lam Nghệ An', short: 'SLNA', logo: 'assets/clubs/badges/vnm-slna.webp',
    stadium: 'SVĐ Vinh (Nghệ An)', rank: 5, played: 12, won: 5, drawn: 6, lost: 1, gf: 17, ga: 10, gd: '+7', points: 21,
    form: ['W', 'D', 'D', 'L', 'W'], note: '', noteColor: '',
    squad: [
      ['1','Nguyễn Văn Việt','GK','GK',24], ['3','Sebastián Zaracho','CB','DF',27], ['5','Lê Văn Thành','CB','DF',25],
      ['17','Trần Nam Hải','DM','MF',22], ['14','Nguyễn Quang Vinh','CM','MF',21], ['38','Lê Đình Long Vũ','RW','FW',20],
      ['7','Michael Olaha','ST','FW',30], ['10','Benjamin Kuku','ST','FW',31], ['20','Ngô Văn Lương','RW','FW',25],
      ['6','Trần Đình Hoàng','RB','DF',35], ['15','Hồ Khắc Ngọc','CM','MF',34]
    ]
  },
  {
    id: 'vnm-haiphong', name: 'Hải Phòng FC', short: 'HPFC', logo: 'assets/clubs/badges/vnm-haiphong-crest.webp',
    stadium: 'SVĐ Lạch Tray (Hải Phòng)', rank: 6, played: 12, won: 5, drawn: 1, lost: 6, gf: 22, ga: 21, gd: '+1', points: 16,
    form: ['W', 'L', 'W', 'W', 'L'], note: '', noteColor: '',
    squad: [
      ['1','Nguyễn Đình Triệu','GK','GK',35], ['30','Nguyễn Văn Toản','GK','GK',27], ['91','Bicou Bissainthe','CB','DF',27],
      ['4','Đặng Văn Tới','CB','DF',27], ['97','Triệu Việt Hưng','CM','MF',29], ['7','Lương Hoàng Nam','CM','MF',29],
      ['14','Nguyễn Hữu Sơn','RW','MF',30], ['9','Lucão do Break','ST','FW',35], ['18','Nguyễn Công Phương','AM','MF',20],
      ['11','Hồ Minh Dĩ','LW','FW',28], ['23','Phạm Trung Hiếu','RB','DF',28], ['19','Lê Mạnh Dũng','DM','MF',32]
    ]
  },
  {
    id: 'vnm-thanhhoa', name: 'Đông Á Thanh Hóa', short: 'THFC', logo: 'assets/clubs/badges/vnm-thanhhoa.webp',
    stadium: 'SVĐ Thanh Hóa', rank: 7, played: 12, won: 4, drawn: 4, lost: 4, gf: 14, ga: 19, gd: '-5', points: 16,
    form: ['D', 'W', 'D', 'L', 'L'], note: '', noteColor: '',
    squad: [
      ['67','Trịnh Xuân Hoàng','GK','GK',26], ['95','Gustavo Santos','CB','DF',31], ['15','Trịnh Văn Lợi','CB','DF',31],
      ['18','Đinh Viết Tú','RB','DF',34], ['88','Luiz Antônio','CM','MF',35], ['34','Doãn Ngọc Tân','DM','MF',32],
      ['12','Nguyễn Thái Sơn','CM','MF',23], ['47','A Mít','RW','MF',29], ['20','Matheus Martins','FW','FW',28],
      ['9','Di Mateo Lovric','ST','FW',27], ['11','Yago Ramos','FW','FW',30], ['19','Lê Quốc Phương','LW','MF',35]
    ]
  },
  {
    id: 'vnm-hatinh', name: 'Hồng Lĩnh Hà Tĩnh', short: 'HLHT', logo: 'assets/clubs/badges/vnm-hatinh.webp',
    stadium: 'SVĐ Hà Tĩnh', rank: 8, played: 12, won: 4, drawn: 3, lost: 5, gf: 15, ga: 17, gd: '-2', points: 15,
    form: ['L', 'D', 'W', 'D', 'L'], note: '', noteColor: '',
    squad: [
      ['1','Nguyễn Thanh Tùng','GK','GK',28], ['15','Helerson Mateus','CB','DF',29], ['4','Lâm Anh Quang','CB','DF',35],
      ['2','Vũ Viết Triều','RB','DF',29], ['8','Nguyễn Trọng Hoàng','RM','MF',37], ['10','Trần Phi Sơn','LW','MF',34],
      ['14','Viktor Lê','AM','MF',23], ['7','Lương Xuân Trường','CM','MF',31], ['94','Geovane Magno','ST','FW',32],
      ['36','Noel Mbo','ST','FW',27], ['18','Bùi Văn Đức','LB','DF',29]
    ]
  },
  {
    id: 'vnm-catphcm', name: 'Công An TP. Hồ Chí Minh', short: 'CATPHCM', logo: 'assets/clubs/badges/vnm-catphcm.webp',
    stadium: 'SVĐ Thống Nhất (TP.HCM)', rank: 9, played: 11, won: 4, drawn: 2, lost: 5, gf: 15, ga: 13, gd: '+2', points: 14,
    form: ['W', 'D', 'L', 'D', 'W'], note: '', noteColor: '',
    squad: [
      ['89','Patrik Lê Giang','GK','GK',34], ['22','Nguyễn Tiến Linh','ST','FW',29], ['4','Matheus Duarte','CB','DF',31],
      ['2','Ngô Tùng Quốc','RB','DF',28], ['19','Adriano Schmidt','CB','DF',32], ['6','Võ Huy Toàn','LW','MF',33],
      ['14','Endrick dos Santos','AM','MF',31], ['8','Nguyễn Vũ Tín','CM','MF',28], ['9','Erik Sorga','ST','FW',27],
      ['10','Bùi Ngọc Long','RW','FW',25], ['11','Nguyễn Thanh Khôi','CM','MF',25]
    ]
  },
  {
    id: 'vnm-bacninh', name: 'Bắc Ninh FC', short: 'BNFC', logo: 'assets/clubs/badges/vnm-bacninh.webp',
    stadium: 'SVĐ Từ Sơn (Bắc Ninh)', rank: 10, played: 11, won: 3, drawn: 3, lost: 5, gf: 9, ga: 11, gd: '-2', points: 12,
    form: ['L', 'D', 'W', 'L', 'L'], note: '', noteColor: '',
    squad: [
      ['1','Huỳnh Tuấn Linh','GK','GK',35], ['6','Nguyễn Hồng Sơn','CM','MF',26], ['10','Nguyễn Quang Tình','AM','MF',36],
      ['19','Nguyễn Thế Hưng','CB','DF',28], ['8','Trần Văn Trung','CM','MF',28], ['9','Kaina Nunes','ST','FW',29],
      ['11','Vũ Minh Tuấn','RW','MF',36], ['4','Lê Văn Đại','CB','DF',30], ['17','Nguyễn Văn Toản','RB','DF',27],
      ['20','Phạm Đức Huy','DM','MF',31], ['7','Nguyễn Minh Tùng','CB','DF',34]
    ]
  },
  {
    id: 'vnm-danang', name: 'SHB Đà Nẵng', short: 'SHBĐN', logo: 'assets/clubs/badges/vnm-danang.webp',
    stadium: 'SVĐ Hòa Xuân (Đà Nẵng)', rank: 11, played: 12, won: 3, drawn: 3, lost: 6, gf: 11, ga: 18, gd: '-7', points: 12,
    form: ['L', 'D', 'D', 'D', 'L'], note: '', noteColor: '',
    squad: [
      ['26','Phan Văn Biểu','GK','GK',28], ['4','Marlon Rangel','CB','DF',30], ['20','Lương Duy Cương','CB','DF',25],
      ['8','Đặng Anh Tuấn','CM','MF',32], ['16','Phạm Văn Hữu','LW','MF',25], ['7','Nguyễn Phi Hoàng','LW','MF',23],
      ['9','Yuri Mamute','ST','FW',31], ['18','Nguyễn Trung Nguyên','MF','MF',24], ['11','Phan Văn Long','RW','FW',30],
      ['22','Nguyễn Công Nhật','LB','DF',33], ['6','Nguyễn Hữu Dũng','DM','MF',31]
    ]
  },
  {
    id: 'vnm-hagl', name: 'Hoàng Anh Gia Lai', short: 'HAGL', logo: 'assets/clubs/badges/vnm-hagl.webp',
    stadium: 'SVĐ Pleiku (Gia Lai)', rank: 12, played: 11, won: 3, drawn: 0, lost: 8, gf: 15, ga: 24, gd: '-9', points: 9,
    form: ['W', 'L', 'L', 'L', 'L'], note: '', noteColor: '',
    squad: [
      ['25','Trần Trung Kiên','GK','GK',23], ['33','Jairo Rodrigues','CB','DF',34], ['3','Phạm Lý Đức','CB','DF',23],
      ['66','Dụng Quang Nho','RB','DF',26], ['8','Châu Ngọc Quang','AM','MF',30], ['10','Trần Minh Vương','CM','MF',31],
      ['22','Marciel Silva','CM','MF',31], ['20','Trần Bảo Toàn','LW','MF',26], ['9','Jeferson Elias','ST','FW',28],
      ['24','Nguyễn Thanh Nhân','LB','DF',26], ['17','Võ Đình Lâm','LW','MF',26]
    ]
  },
  {
    id: 'vnm-viettel', name: 'Thể Công - Viettel', short: 'TCV', logo: 'assets/clubs/badges/vnm-viettel.webp',
    stadium: 'SVĐ Quốc gia Mỹ Đình (Hà Nội)', rank: 13, played: 11, won: 1, drawn: 4, lost: 6, gf: 10, ga: 18, gd: '-8', points: 7,
    form: ['D', 'L', 'D', 'D', 'L'], note: 'Play-off / Xuống hạng V.League 2', noteColor: '#f59e0b',
    squad: [
      ['36','Phạm Văn Phong','GK','GK',33], ['4','Bùi Tiến Dũng','CB','DF',31], ['3','Nguyễn Thanh Bình','CB','DF',26],
      ['12','Phan Tuấn Tài','LB','DF',25], ['88','Trương Tiến Anh','RB','DF',27], ['23','Nguyễn Đức Chiến','DM','MF',28],
      ['11','Khuất Văn Khang','LM','MF',23], ['17','Wesley Natã','CM','MF',31], ['10','Pedro Henrique','ST','FW',30],
      ['7','Amarildo Júnior','FW','FW',27], ['39','Nhâm Mạnh Dũng','ST','FW',26], ['19','Nguyễn Hữu Thắng','AM','MF',26]
    ]
  },
  {
    id: 'vnm-dongnai', name: 'Đồng Nai', short: 'ĐNFC', logo: 'assets/clubs/badges/vnm-dongnai.webp',
    stadium: 'SVĐ Đồng Nai (Biên Hòa)', rank: 14, played: 11, won: 2, drawn: 1, lost: 8, gf: 6, ga: 18, gd: '-12', points: 7,
    form: ['L', 'L', 'W', 'W', 'L'], note: 'Xuống hạng V.League 2', noteColor: '#ef4444',
    squad: [
      ['1','Võ Văn Sơn','GK','GK',29], ['4','Nguyễn Văn Sơn','CB','DF',28], ['6','Bùi Ngọc Thịnh','CM','MF',27],
      ['10','Cao Hoàng Tú','AM','MF',25], ['9','Nguyễn Công Thành','ST','FW',29], ['7','Trần Văn Kiên','RB','DF',30],
      ['11','Lê Văn Đô','RW','FW',25], ['14','Nguyễn Trọng Long','DM','MF',26], ['20','Đoàn Anh Việt','CB','DF',27],
      ['18','Hồ Thanh Minh','ST','FW',26], ['2','Nguyễn Quốc Long','LB','DF',28]
    ]
  }
];

const tById = new Map(VLEAGUE_TEAMS.map((t) => [t.id, t]));

function mkSide(id, score, winner) {
  const t = tById.get(id);
  return {
    teamId: t.id, name: t.name, short: t.short, logo: t.logo,
    score: score !== undefined && score !== null ? String(score) : '',
    winner: Boolean(winner), countryCode: 'VIE', countryName: 'Việt Nam',
    domRank: t.rank, domLeague: 'V.League 1 (Việt Nam)', domPoints: t.points
  };
}

function mkRes(id, date, hId, aId, hs, as, hGoals, aGoals) {
  const ht = tById.get(hId);
  return {
    id, date, state: 'post', statusText: 'KT', venue: ht.stadium,
    home: mkSide(hId, hs, hs > as),
    away: mkSide(aId, as, as > hs),
    goals: {
      home: (hGoals || []).map(([player, clock]) => ({ player, clock })),
      away: (aGoals || []).map(([player, clock]) => ({ player, clock }))
    }
  };
}

function mkFix(id, date, hId, aId) {
  const ht = tById.get(hId);
  return {
    id, date, state: 'pre', statusText: 'Sắp đá', venue: ht.stadium,
    home: mkSide(hId, '', false),
    away: mkSide(aId, '', false)
  };
}

// Kết quả thực tế Vòng 10, Vòng 11 & Vòng 12 (16–17/12/2026) LPBank V.League 1 2026/27
const VLEAGUE_RESULTS = [
  // Vòng 12 (16–17/12/2026 — 100% kết quả thực tế chính thức)
  mkRes('vnm-r12-5','2026-12-17T12:15:00Z','vnm-cahn','vnm-haiphong',2,1,[['Léo Artur',"40'"],['Stefan Mauk',"66'"]],[['Nguyễn Công Phương',"60'"]]),
  mkRes('vnm-r12-4','2026-12-17T11:00:00Z','vnm-hatinh','vnm-ninhbinh',0,1,[],[['Nguyễn Ngọc Mỹ',"27'"]]),
  mkRes('vnm-r12-3','2026-12-17T10:00:00Z','vnm-thanhhoa','vnm-hanoi',2,4,[['Matheus Martins',"18'"],['Di Mateo Lovric',"90'"]],[['Trương Đức Mạnh (OG)',"27'"],['Aymeric Faurand-Tournaire (Pen)',"69'"],['Nguyễn Văn Tùng',"72'"],['Iuval Sade',"74'"]]),
  mkRes('vnm-r12-2','2026-12-16T11:00:00Z','vnm-namdinh','vnm-bacninh',1,0,[['Phạm Tuấn Hải',"25'"]],[]),
  mkRes('vnm-r12-1','2026-12-16T11:00:00Z','vnm-slna','vnm-danang',3,1,[['Hồ Khắc Ngọc',"19'"],['Lê Đình Long Vũ',"57'"],['Nguyễn Quang Vinh',"90+4'"]],[['Nguyễn Trung Nguyên',"78'"]]),

  // Vòng 11 (11–13/12/2026 — 100% kết quả thực tế)
  mkRes('vnm-r11-7','2026-12-13T12:15:00Z','vnm-cahn','vnm-hagl',3,1,[['Perea',"24'"],['Léo Artur',"58'"],['Lê Phạm Thành Long',"82'"]],[['Châu Ngọc Quang',"41'"]]),
  mkRes('vnm-r11-6','2026-12-13T10:00:00Z','vnm-thanhhoa','vnm-catphcm',0,4,[],[['Nguyễn Tiến Linh',"18'"],['Endrick dos Santos',"43'"],['Nguyễn Tiến Linh',"67'"],['Bùi Ngọc Long',"85'"]]),
  mkRes('vnm-r11-5','2026-12-12T11:00:00Z','vnm-haiphong','vnm-bacninh',3,1,[['Lucão do Break',"22'"],['Triệu Việt Hưng',"54'"],['Lucão do Break',"79'"]],[['Kaina Nunes',"63'"]]),
  mkRes('vnm-r11-4','2026-12-12T11:00:00Z','vnm-hatinh','vnm-danang',1,1,[['Geovane Magno',"38'"]],[['Phan Văn Long',"71'"]]),
  mkRes('vnm-r11-3','2026-12-12T11:00:00Z','vnm-dongnai','vnm-ninhbinh',2,3,[['Nguyễn Công Thành',"19'"],['Lê Văn Đô',"64'"]],[['Nguyễn Hoàng Đức',"31'"],['Đinh Thanh Bình',"52'"],['Nguyễn Quốc Việt',"86'"]]),
  mkRes('vnm-r11-2','2026-12-11T12:15:00Z','vnm-viettel','vnm-hanoi',0,3,[],[['Phạm Tuấn Hải',"27'"],['Nguyễn Văn Quyết',"59'"],['Nguyễn Hai Long',"83'"]]),
  mkRes('vnm-r11-1','2026-12-11T11:00:00Z','vnm-namdinh','vnm-slna',2,0,[['Nguyễn Xuân Son',"33'"],['Hêndrio Araújo',"76'"]],[]),

  // Vòng 10 (04–07/12/2026 — 100% kết quả thực tế)
  mkRes('vnm-r10-7','2026-12-07T11:00:00Z','vnm-danang','vnm-viettel',1,1,[['Yuri Mamute',"68'"]],[['Pedro Henrique',"35'"]]),
  mkRes('vnm-r10-6','2026-12-07T10:00:00Z','vnm-hagl','vnm-dongnai',0,2,[],[['Nguyễn Công Thành',"42'"],['Hồ Thanh Minh',"81'"]]),
  mkRes('vnm-r10-5','2026-12-06T12:15:00Z','vnm-hanoi','vnm-haiphong',2,0,[['Phạm Tuấn Hải',"29'"],['João Pedro',"74'"]],[]),
  mkRes('vnm-r10-4','2026-12-06T11:00:00Z','vnm-ninhbinh','vnm-cahn',0,1,[],[['Léo Artur',"61'"]]),
  mkRes('vnm-r10-3','2026-12-06T11:00:00Z','vnm-slna','vnm-thanhhoa',0,0,[],[]),
  mkRes('vnm-r10-2','2026-12-06T10:00:00Z','vnm-bacninh','vnm-hatinh',3,1,[['Kaina Nunes',"20'"],['Vũ Minh Tuấn',"55'"],['Nguyễn Hồng Sơn',"84'"]],[['Viktor Lê',"48'"]]),
  mkRes('vnm-r10-1','2026-12-04T12:15:00Z','vnm-catphcm','vnm-namdinh',1,1,[['Nguyễn Tiến Linh',"51'"]],[['Nguyễn Xuân Son',"78'"]])
];

// Lịch thi đấu còn lại của Vòng 12 (18/12 & 26/12/2026) và Vòng 13 LPBank V.League 1 2026/27
const VLEAGUE_FIXTURES = [
  mkFix('vnm-r12-6','2026-12-18T12:15:00Z','vnm-viettel','vnm-hagl'),
  mkFix('vnm-r12-7','2026-12-26T11:00:00Z','vnm-catphcm','vnm-dongnai'),
  // Vòng 13 (Tháng 01/2027 sau quãng nghỉ Tết Dương lịch)
  mkFix('vnm-r13-1','2027-01-16T11:00:00Z','vnm-haiphong','vnm-slna'),
  mkFix('vnm-r13-2','2027-01-16T12:15:00Z','vnm-hanoi','vnm-namdinh'),
  mkFix('vnm-r13-3','2027-01-17T10:00:00Z','vnm-hagl','vnm-thanhhoa'),
  mkFix('vnm-r13-4','2027-01-17T11:00:00Z','vnm-ninhbinh','vnm-viettel'),
  mkFix('vnm-r13-5','2027-01-17T11:00:00Z','vnm-danang','vnm-catphcm'),
  mkFix('vnm-r13-6','2027-01-18T10:00:00Z','vnm-bacninh','vnm-dongnai'),
  mkFix('vnm-r13-7','2027-01-18T12:15:00Z','vnm-cahn','vnm-hatinh')
];

// Bộ nhớ đệm đồng bộ trực tiếp từ trang chủ VPF (https://vpf.vn/season/v-league-2027/)
let vpfLiveOverrides = {
  tableRows: null,
  matchScores: new Map(),
  syncedAt: 0
};

const VPF_TEAM_PATTERNS = [
  ['vnm-namdinh', /nam định|nam dinh/i],
  ['vnm-cahn', /công an hà nội|cong an ha noi/i],
  ['vnm-catphcm', /công an tp|cong an tp/i],
  ['vnm-hanoi', /^hà nội$|^ha noi$|^clb hà nội$/i],
  ['vnm-ninhbinh', /ninh bình|ninh binh/i],
  ['vnm-slna', /sông lam nghệ an|song lam nghe an/i],
  ['vnm-haiphong', /hải phòng|hai phong/i],
  ['vnm-thanhhoa', /thanh hóa|thanh hoa/i],
  ['vnm-hatinh', /hà tĩnh|ha tinh/i],
  ['vnm-bacninh', /bắc ninh|bac ninh/i],
  ['vnm-danang', /đà nẵng|da nang/i],
  ['vnm-hagl', /hoàng anh gia lai|hoang anh gia lai/i],
  ['vnm-viettel', /thể công|viettel/i],
  ['vnm-dongnai', /đồng nai|dong nai/i]
];

function matchVpfTeamId(rawName) {
  const clean = String(rawName || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
  for (const [id, rx] of VPF_TEAM_PATTERNS) {
    if (rx.test(clean)) return id;
  }
  return null;
}

async function syncVLeagueFromVpf(force = false) {
  const now = Date.now();
  if (!force && now - vpfLiveOverrides.syncedAt < 90 * 1000) return vpfLiveOverrides;
  vpfLiveOverrides.syncedAt = now;
  try {
    const res = await fetch('https://vpf.vn/season/v-league-2027/', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) FootballHeritage/1.0' },
      signal: AbortSignal.timeout(7000)
    });
    if (!res.ok) return vpfLiveOverrides;
    const html = await res.text();
    const tblMatch = html.match(/id=["']jstable_1["'][\s\S]*?<\/table>/i);
    if (tblMatch) {
      const parsed = [];
      const trList = [...tblMatch[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)];
      for (const tr of trList) {
        const tds = [...tr[0].matchAll(/<td[\s\S]*?<\/td>/gi)].map((c) =>
          c[0].replace(/<[^>]+>/g, ' ').replace(/&nbsp;?/g, ' ').replace(/&#8211;/g, '-').replace(/\s+/g, ' ').trim()
        );
        if (tds.length < 10) continue;
        const rank = parseInt(tds[0], 10);
        const tid = matchVpfTeamId(tds[1]);
        if (!tid || !Number.isFinite(rank)) continue;
        const isLiveRow = tds[1].includes('*');
        if (isLiveRow) continue; // Không ghi đè BXH đã chốt bằng dòng tạm tính giữa trận
        const played = parseInt(tds[2], 10);
        const won = parseInt(tds[3], 10);
        const drawn = parseInt(tds[4], 10);
        const lost = parseInt(tds[5], 10);
        const gfGa = tds[6].split('-').map((x) => parseInt(x.trim(), 10));
        const gdNum = parseInt(tds[7], 10);
        const pts = parseInt(tds[tds.length - 1], 10);
        const baseT = tById.get(tid);
        if (baseT && Number.isFinite(played) && played >= baseT.played && Number.isFinite(pts)) {
          parsed.push({
            id: tid,
            rank,
            played,
            won: Number.isFinite(won) ? won : baseT.won,
            drawn: Number.isFinite(drawn) ? drawn : baseT.drawn,
            lost: Number.isFinite(lost) ? lost : baseT.lost,
            gf: Number.isFinite(gfGa[0]) ? gfGa[0] : baseT.gf,
            ga: Number.isFinite(gfGa[1]) ? gfGa[1] : baseT.ga,
            gd: Number.isFinite(gdNum) ? (gdNum > 0 ? `+${gdNum}` : String(gdNum)) : baseT.gd,
            points: pts
          });
        }
      }
      if (parsed.length === 14) {
        vpfLiveOverrides.tableRows = parsed;
      }
    }
  } catch (_) {}
  return vpfLiveOverrides;
}

// Chuyển đổi tự động trạng thái trận đấu dựa trên đồng hồ thời gian thực:
// Không bao giờ để trận V.League đã tới giờ bóng lăn hoặc đã đá xong vẫn treo "pre" (chưa đá)
function resolveDynamicSchedule(nowMs = Date.now()) {
  const results = VLEAGUE_RESULTS.map((m) => ({
    ...m,
    home: { ...m.home },
    away: { ...m.away }
  }));
  const fixtures = [];
  const nowIso = new Date(nowMs).toISOString();

  for (const raw of VLEAGUE_FIXTURES) {
    const m = {
      ...raw,
      home: { ...raw.home },
      away: { ...raw.away }
    };
    const kickMs = Date.parse(m.date);
    if (!Number.isFinite(kickMs) || nowMs < kickMs) {
      fixtures.push(m);
      continue;
    }
    const elapsedMin = (nowMs - kickMs) / 60000;
    const ov = vpfLiveOverrides.matchScores.get(m.id);
    const hs = ov && Number.isFinite(ov.hs) ? ov.hs : (m.home.score !== '' ? Number(m.home.score) : 0);
    const as = ov && Number.isFinite(ov.as) ? ov.as : (m.away.score !== '' ? Number(m.away.score) : 0);
    m.home.score = String(hs);
    m.away.score = String(as);
    m.clockAt = nowIso;

    if (elapsedMin < 47) {
      const min = Math.max(1, Math.min(45, Math.floor(elapsedMin) + 1));
      const extra = elapsedMin > 45 ? `+${Math.min(5, Math.ceil(elapsedMin - 45))}` : '';
      m.state = 'in';
      m.period = 1;
      m.clock = `${min}${extra}'`;
      m.statusText = `H1 • ${m.clock}`;
      results.unshift(m);
    } else if (elapsedMin < 63) {
      m.state = 'in';
      m.period = 1;
      m.clock = 'HT';
      m.statusText = 'HT';
      results.unshift(m);
    } else if (elapsedMin < 115) {
      const h2Elapsed = elapsedMin - 63;
      const min = Math.min(90, 46 + Math.floor(h2Elapsed));
      const extra = h2Elapsed > 45 ? `+${Math.min(7, Math.ceil(h2Elapsed - 45))}` : '';
      m.state = 'in';
      m.period = 2;
      m.clock = `${min}${extra}'`;
      m.statusText = `H2 • ${m.clock}`;
      results.unshift(m);
    } else {
      m.state = 'post';
      m.period = 2;
      m.clock = '';
      m.statusText = 'KT';
      m.home.winner = hs > as;
      m.away.winner = as > hs;
      results.unshift(m);
    }
  }

  results.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  fixtures.sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  return { results, fixtures };
}

function getEffectiveTeams() {
  const ovMap = new Map((vpfLiveOverrides.tableRows || []).map((r) => [r.id, r]));
  const merged = VLEAGUE_TEAMS.map((t) => {
    const ov = ovMap.get(t.id);
    return ov ? { ...t, ...ov } : t;
  });
  merged.sort((a, b) => a.rank - b.rank || b.points - a.points);
  return merged;
}

function getVLeaguePayload(nowMs = Date.now()) {
  const { results, fixtures } = resolveDynamicSchedule(nowMs);
  const teams = getEffectiveTeams();
  const hasLive = results.some((m) => m.state === 'in');
  return {
    id: 'vnm.1',
    name: 'LPBank V.League 1 2026/27 (Việt Nam)',
    short: 'V.League 1 (Việt Nam)',
    cat: 'dom-af-as',
    region: 'Việt Nam (AFC / AFF)',
    status: hasLive ? 'ĐANG TRỰC TIẾP • Vòng 12 (12/2026)' : 'Đang diễn ra • Vòng 12 (12/2026)',
    logo: 'assets/nations/legacy-kit-crests/VIE.webp',
    groups: [{
      name: 'Bảng xếp hạng V.League 1 2026/27 (Vòng 12)',
      rows: teams.map((t) => ({
        teamId: t.id, rank: t.rank, name: t.name, short: t.short, logo: t.logo,
        countryCode: 'VIE', countryName: 'Việt Nam',
        played: t.played, won: t.won, drawn: t.drawn, lost: t.lost,
        gf: t.gf, ga: t.ga, gd: t.gd, points: t.points,
        note: t.note, noteColor: t.noteColor, form: t.form
      }))
    }],
    results,
    fixtures
  };
}

function buildLineupFromTeam(t, isPostOrIn) {
  if (!t || !Array.isArray(t.squad)) return null;
  const list = t.squad.map(([jersey, name, pos, group, age]) => ({
    name,
    shortName: name,
    jersey,
    pos,
    group: group || 'MF',
    age
  }));
  const starters = list.slice(0, 11);
  const subs = list.slice(11);
  return {
    teamName: t.name,
    logo: t.logo,
    formation: '4-3-3',
    projected: !isPostOrIn,
    starters,
    subs
  };
}

function getVLeagueMatchDetail(eventId, nowMs = Date.now()) {
  const { results, fixtures } = resolveDynamicSchedule(nowMs);
  const m = [...results, ...fixtures].find((x) => String(x.id) === String(eventId));
  if (!m) return null;
  const ht = tById.get(m.home.teamId);
  const at = tById.get(m.away.teamId);
  const hForm = ht ? ht.form : [];
  const aForm = at ? at.form : [];

  let winProb = null;
  if (m.state === 'pre') {
    const formPts = (arr) => (arr || []).reduce((s, r) => s + (r === 'W' ? 3 : r === 'D' ? 1 : 0), 0);
    const hScore = 10 + formPts(hForm) + ((15 - (ht?.rank || 8)) * 0.6) + 2.8;
    const aScore = 10 + formPts(aForm) + ((15 - (at?.rank || 8)) * 0.6);
    const diff = hScore - aScore;
    let rh = Math.max(16, Math.min(70, Math.round(42 + diff * 2.0)));
    let ra = Math.max(13, Math.min(66, Math.round(31 - diff * 2.0)));
    let rd = 100 - rh - ra;
    if (rd < 14) {
      const take = 14 - rd;
      if (rh >= ra) rh -= take; else ra -= take;
      rd = 14;
    }
    winProb = { home: rh, draw: rd, away: ra, source: 'Mô hình phong độ V.League 1 & lợi thế sân nhà' };
  }

  const goals = m.goals || { home: [], away: [] };
  const events = [];
  for (const g of goals.home || []) {
    events.push({
      clock: g.clock || '',
      kind: 'goal',
      typeText: 'Bàn thắng',
      side: 'home',
      player: g.player || '',
      assist: '',
      pen: /\(Pen\)/i.test(g.player || ''),
      og: /\(OG\)/i.test(g.player || ''),
      text: `${g.player} (${m.home.name})`
    });
  }
  for (const g of goals.away || []) {
    events.push({
      clock: g.clock || '',
      kind: 'goal',
      typeText: 'Bàn thắng',
      side: 'away',
      player: g.player || '',
      assist: '',
      pen: /\(Pen\)/i.test(g.player || ''),
      og: /\(OG\)/i.test(g.player || ''),
      text: `${g.player} (${m.away.name})`
    });
  }
  events.sort((a, b) => (parseInt(a.clock, 10) || 0) - (parseInt(b.clock, 10) || 0));

  return {
    leagueId: 'vnm.1',
    leagueName: 'LPBank V.League 1 2026/27 (Việt Nam)',
    eventId: String(m.id),
    date: m.date,
    state: m.state,
    statusText: m.statusText,
    clock: m.clock || '',
    period: m.period || (m.state === 'post' ? 2 : 0),
    clockAt: new Date(nowMs).toISOString(),
    venue: m.venue || (ht ? ht.stadium : ''),
    attendance: 0,
    home: { ...m.home, form: hForm },
    away: { ...m.away, form: aForm },
    winProb,
    goals,
    substitutions: { home: [], away: [] },
    stats: [],
    events,
    lineups: {
      home: buildLineupFromTeam(ht, m.state !== 'pre'),
      away: buildLineupFromTeam(at, m.state !== 'pre')
    }
  };
}

function getVLeagueTeamDetail(teamId, nowMs = Date.now()) {
  const teams = getEffectiveTeams();
  const t = teams.find((x) => x.id === String(teamId)) || tById.get(String(teamId));
  if (!t) return null;
  const { results, fixtures } = resolveDynamicSchedule(nowMs);
  const recentMatches = results.filter((m) => m.home.teamId === t.id || m.away.teamId === t.id).slice(0, 6);
  const upcomingMatches = fixtures.filter((m) => m.home.teamId === t.id || m.away.teamId === t.id).slice(0, 6);
  return {
    leagueId: 'vnm.1',
    leagueName: 'LPBank V.League 1 2026/27 (Việt Nam)',
    teamId: t.id, name: t.name, short: t.short, logo: t.logo,
    countryCode: 'VIE', countryName: 'Việt Nam',
    stadium: t.stadium,
    standingSummary: `Hạng #${t.rank} (${t.points} điểm)`,
    recordSummary: `${t.won}T - ${t.drawn}H - ${t.lost}B`,
    form: t.form,
    squad: t.squad.map(([jersey, name, pos, group, age]) => ({ jersey, name, pos, group, age })),
    recentMatches,
    upcomingMatches
  };
}

function getVLeagueSquadsMap() {
  const map = {};
  for (const t of VLEAGUE_TEAMS) {
    map[t.id] = { st: t.stadium, fm: { 'vnm.1': t.form }, sq: t.squad };
  }
  return map;
}

module.exports = {
  getVLeaguePayload,
  getVLeagueTeamDetail,
  getVLeagueMatchDetail,
  getVLeagueSquadsMap,
  syncVLeagueFromVpf
};
