(() => {
  const kits = [
    {
      id: 'w-bra-2027-women-special', fifaCode: 'BRA', year: 2027, type: 'Đặc biệt', gender: 'women',
      title: 'Brazil 2027 — Áo đặc biệt tuyển nữ', brandName: 'Nike',
      tournament: 'Phiên bản đặc biệt trước World Cup nữ 2027',
      primary: '#F5F5FA', secondary: '#16448A', accent: '#218150',
      collarLabel: 'Cổ xanh lam, họa tiết đốm chìm trên nền trắng',
      story: 'Nike và CBF giới thiệu mẫu áo trắng này trước World Cup nữ 2027 tại Brazil. Cách phối trắng và xanh lam gợi lại màu áo của các đội tuyển Brazil trước năm 1950. Trên nền vải dệt đốm chìm, dấu Swoosh và huy hiệu CBF cùng dùng màu xanh lá viền vàng.'
    },
    {
      id: 'w-arg-2027-away', fifaCode: 'ARG', year: 2027, type: 'Sân khách',
      title: 'Argentina 2027 — Áo sân khách', brandName: 'Adidas',
      primary: '#152544', secondary: '#315589', accent: '#D9BF81',
      collarLabel: 'Cổ chữ V viền vàng, sọc dọc xanh đậm xen đường ngang lượn sóng',
      story: 'Áo sân khách Argentina 2027 có các mảng sọc dọc xanh lam trên nền xanh navy. Những đường ngang nhỏ lượn sóng chạy từ thân sang tay áo. Logo ba lá Adidas và huy hiệu AFA ba sao cùng màu vàng với viền cổ, gấu tay và ba sọc trên vai.'
    },
    {
      id: 'w-wal-2027-home', fifaCode: 'WAL', year: 2027, type: 'Sân nhà',
      title: 'Xứ Wales 2027 — Áo sân nhà', brandName: 'SUDU',
      primary: '#C42729', secondary: '#FFFFFF', accent: '#14633A',
      collarLabel: 'Cổ chữ V trắng, bo tay trắng, họa tiết ô vuông',
      story: 'Trên áo sân nhà 2027 của Xứ Wales, các cụm hoa nhỏ xen kẽ với ô bốn cánh cùng tông đỏ. Họa tiết chạy từ thân lên cả hai tay. Cổ chữ V và bo tay trắng cùng màu với nền khiên rồng đỏ viền xanh.'
    },
    {
      id: 'w-wal-2027-away', fifaCode: 'WAL', year: 2027, type: 'Sân khách',
      title: 'Xứ Wales 2027 — Áo sân khách', brandName: 'SUDU',
      primary: '#F4CC32', secondary: '#181818', accent: '#B52026',
      collarLabel: 'Cổ bẻ đen sọc vàng, đường viền đen dọc sườn',
      story: 'Áo sân khách giữ họa tiết ô vuông của mẫu sân nhà nhưng chuyển sang nền vàng. Hai sọc đen ở mỗi cổ tay lặp lại cách phối màu trên cổ bẻ. Logo SUDU màu đen nằm đối diện huy hiệu rồng đỏ.'
    },
    {
      id: 'arg-2026-messi-tribute', fifaCode: 'ARG', year: 2026, type: 'Đặc biệt',
      title: 'Argentina 2026 — Áo tri ân Lionel Messi', brandName: 'Adidas',
      tournament: 'Phiên bản tri ân Lionel Messi', legendName: 'Lionel Messi', legendNumber: '10',
      primary: '#89BADA', secondary: '#FFFFFF', accent: '#C8A75A',
      collarLabel: 'Cổ tròn đen viền vàng, dải trắng giữa thân và họa tiết tia nắng',
      story: 'Adidas tri ân Lionel Messi bằng cách đưa biểu tượng cá nhân màu vàng của anh lên ngực phải, đối diện huy hiệu AFA ba sao. Dải trắng giữa hai mảng xanh da trời gợi màu quốc kỳ Argentina. Những đường kẻ mảnh tỏa ra từ giữa áo tạo hình mặt trời.'
    },
    {
      id: 'w-phi-2027-women-home', fifaCode: 'PHI', year: 2027, type: 'Sân nhà',
      title: 'Philippines 2027 — Áo sân nhà tuyển nữ', brandName: 'Adidas', gender: 'women',
      primary: '#FFFFFF', secondary: '#2955AB', accent: '#B01E32',
      collarLabel: 'Cổ chữ V xanh viền đỏ, ba dải sóng xanh trên nền trắng',
      story: 'Mẫu sân nhà 2027 của tuyển nữ Philippines có ba dải họa tiết xanh chạy ngang ngực, bụng và gấu áo. Các đường đồng tâm nối thành từng cụm sóng, bao quanh logo Adidas và huy hiệu PFF ở ngực. Viền đỏ nhấn ở cổ và mép tay.'
    },
    {
      id: 'w-cze-2027-home', fifaCode: 'CZE', year: 2027, type: 'Sân nhà',
      title: 'Cộng hòa Séc 2027 — Áo sân nhà', brandName: 'Adidas',
      primary: '#AF202B', secondary: '#FFFFFF', accent: '#19213C',
      collarLabel: 'Cổ tròn trắng lót xanh đậm, ba sọc trắng trên vai',
      story: 'Trên nền đỏ trơn của áo sân nhà Séc 2027, sư tử trắng đội vương miện nằm trong khiên đỏ viền vàng. Logo Adidas ba vạch màu trắng đồng bộ với ba sọc trên vai, cổ tròn và dải trắng sát mép tay.'
    },
    {
      id: 'w-cze-2027-away', fifaCode: 'CZE', year: 2027, type: 'Sân khách',
      title: 'Cộng hòa Séc 2027 — Áo sân khách', brandName: 'Adidas',
      primary: '#FFFFFF', secondary: '#192440', accent: '#A41C31',
      collarLabel: 'Cổ đắp chéo xanh đậm viền đỏ, bo tay hai màu',
      story: 'Áo sân khách Séc 2027 đảo màu huy hiệu thành sư tử đỏ trên khiên trắng. Logo ba lá Adidas màu đỏ sẫm là điểm khác biệt với mẫu sân nhà. Ba sọc xanh đậm kéo từ cổ xuống vai, cùng màu với bo tay và cổ đắp chéo.'
    },
    {
      id: 'w-rus-2026-retro', fifaCode: 'RUS', year: 2026, type: 'Retro', cut: 'boxy',
      title: 'Nga 2026 — Áo Đấu Retro Tay Dài (Jögel)', brandName: 'Jögel',
      tournament: 'Phiên bản kỷ niệm Retro 2026', legendName: 'GOLOVIN', legendNumber: '10',
      primary: '#C81E24', secondary: '#8F1419', accent: '#FFFFFF', shorts: '#FFFFFF',
      realPhoto: 'assets/cutouts/world/RUS-2026-retro.webp',
      collarLabel: 'Cổ bẻ Polo chữ V đỏ • Tay dài cổ điển & dòng chữ РОССИЯ trắng trước ngực (Jögel)',
      material: 'Vải dệt thể thao cổ điển chính hãng Jögel phiên bản Retro 2026',
      story: 'Phiên bản áo đấu Retro tay dài năm 2026 của Đội tuyển Nga do Jögel thiết kế theo phong cách hoài cổ tri ân những chiếc áo đỏ huyền thoại thời Liên Xô. Nổi bật với sắc đỏ toàn thân, cổ bẻ polo chữ V viền trong in chữ ОСНОВА, logo Jögel và quốc huy đại bàng hai đầu in chìm tông đỏ cùng dòng chữ РОССИЯ trắng cỡ lớn ngang ngực.'
    },
    {
      id: 'rus-2024-home', fifaCode: 'RUS', year: 2024, type: 'Sân nhà', cut: 'raglan',
      title: 'Nga 2024 — Áo Đấu Sân Nhà (Jögel)', brandName: 'Jögel',
      tournament: 'Giao hữu quốc tế 2024', legendName: 'GOLOVIN', legendNumber: '17',
      primary: '#D41E22', secondary: '#FFFFFF', accent: '#D4AF37', shorts: '#FFFFFF',
      realPhoto: 'assets/real-photos/history/RUS/rus-2024-home.jpg',
      collarLabel: 'Cổ tròn trắng • Họa tiết lông Chim Lửa (Zhar-Ptitsa) tỏa tâm & quốc huy vàng kim',
      material: 'Polyester thi đấu chính hãng Jögel mùa giải 2024',
      story: 'Mẫu áo đấu sân nhà chính thức đầu tiên của Đội tuyển Nga do thương hiệu nội địa Jögel sản xuất năm 2024. Thiết kế mang tên "Chim Lửa" (Zhar-Ptitsa) lấy cảm hứng từ truyền thuyết dân gian Nga với họa tiết cánh lông tỏa tròn từ chính giữa ngực trên nền đỏ rực, phối cổ tròn và viền tay áo trắng tinh tế.'
    },
    {
      id: 'rus-2022-home', fifaCode: 'RUS', year: 2022, type: 'Sân nhà', cut: 'raglan',
      title: 'Nga 2022 — Áo Đấu Sân Nhà (Adidas • Không phát hành)', brandName: 'Adidas',
      tournament: 'Không phát hành (Bị hủy vì lý do chính trị 2022)', legendName: 'GOLOVIN', legendNumber: '17',
      primary: '#C81D25', secondary: '#FFFFFF', accent: '#D4AF37', shorts: '#FFFFFF',
      realPhoto: 'assets/real-photos/history/RUS/rus-2022-home.jpg',
      collarLabel: 'Cổ tròn trắng (phom Adidas 2022) • 3 sọc vai & bo tay trắng, vân dệt caro chìm (Chưa từng phát hành)',
      material: 'Polyester thi đấu Adidas mẫu 2022 (Bản mẫu không phát hành thương mại)',
      story: 'Mẫu áo đấu sân nhà dự kiến năm 2022 của Đội tuyển Nga do Adidas thiết kế trên phom chuẩn World Cup 2022 với sắc đỏ truyền thống, vân dệt ô chìm, logo Adidas 3 vạch mới không chữ cùng cổ tròn, bo tay và đường sườn trắng. Tuy nhiên, chiếc áo này không bao giờ được phát hành chính thức hay sử dụng thi đấu do các biến động chính trị năm 2022 khiến FIFA/UEFA đình chỉ ĐT Nga và Adidas chấm dứt hợp đồng tài trợ.'
    }
  ];
  for (const k of kits) {
    k.realPhoto ||= 'assets/cutouts/' + k.id + '.webp';
    k.specId = k.id;
    k.cut ||= 'raglan';
    k.tournament ||= 'Chưa xác định';
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = kits;
  if (typeof COUNTRIES_DATA === 'undefined') return;
  for (const k of kits) {
    const c = COUNTRIES_DATA.find(t => t.fifaCode === k.fifaCode || t.id === (k.fifaCode === 'ARG' ? 'argentina' : 'fifa-' + k.fifaCode.toLowerCase()));
    if (!c || c.kits.some(item => item.id === k.id)) continue;
    const at = c.kits.findIndex(item => item.year < k.year);
    c.kits.splice(at < 0 ? c.kits.length : at, 0, k);
    ALL_KITS.push({...k, countryId:c.id, countryName:c.name, countryFlag:c.flag, confed:c.confed,
      federationCode:c.federationCode, federationName:c.federationName, federationCrest:c.federationCrest, countryNickname:c.nickname});
  }
  const kitTextPatches = {
    'rus-2020-home': {
      collarLabel: 'Cổ chữ V trắng • Bo tay trắng, 3 sọc vai trắng & họa tiết vân cọ đỏ loang toàn thân',
      story: 'Mẫu áo đấu sân nhà chính thức của ĐT Nga tại VCK UEFA EURO 2020 (thi đấu năm 2021 tại Saint Petersburg & Copenhagen), nổi bật với sắc đỏ rực phối họa tiết vân cọ loang hiện đại trên thân áo cùng cổ chữ V, 3 sọc vai và bo tay trắng tinh giản (phiên bản chỉnh sửa thay cho bản bo tay sọc cờ gây tranh cãi trước đó).'
    },
    'h-ukr-1990-home-9878': {
      year: 1992,
      title: 'Ukraina 1992 — Áo Sân nhà (Umbro)',
      brandName: 'Umbro',
      tournament: 'Trận đấu lịch sử đầu tiên của ĐT Ukraina (1992)',
      collarLabel: 'Cổ bẻ Polo xanh lam viền vàng • Tay raglan xanh lam phối mảng đỏ - cam cổ điển (Umbro)',
      material: 'Polyester thi đấu Umbro giai đoạn 1992',
      story: 'Mẫu áo đấu sân nhà lịch sử đầu tiên của Đội tuyển Ukraina độc lập năm 1992 (ra mắt trong trận giao hữu gặp Hungary ngày 29/4/1992) do Umbro sản xuất, nổi bật với thân vàng, tay áo raglan xanh lam điểm sọc đỏ - cam và huy hiệu đinh ba УКРАЇНА.'
    },
    'h-cod-2005-home-73318': {
      year: 2002,
      title: 'CHDC Congo 2002 — Áo Sân nhà (Nike)',
      brandName: 'Nike',
      tournament: 'CAF / AFCON 2002',
      collarLabel: 'Cổ bẻ Polo vàng viền chữ V xanh navy • Mảng sườn & dưới tay phối xanh navy - trắng (Nike)',
      material: 'Polyester thi đấu Nike giai đoạn 2002',
      story: 'Mẫu áo đấu sân nhà năm 2002 của Đội tuyển CHDC Congo (biệt danh "Les Léopards") do Nike sản xuất, đồng hành cùng đội tại VCK AFCON 2002 (lọt vào Tứ kết) với sắc vàng chủ đạo phối mảng sườn xanh navy - trắng và huy hiệu FECOFA.'
    },
    'h-cmr-1980-home-2949': {
      type: 'Sân khách',
      title: 'Cameroon 1980 — Áo Sân khách (Puma)',
      brandName: 'Puma',
      collarLabel: 'Cổ chữ V xanh lá viền vàng • Dải vai vàng, bo tay xanh lá & đầu sư tử thêu vàng (Puma)',
      material: 'Cotton / Polyester cổ điển (Puma 1980)',
      story: 'Mẫu áo đấu sân khách cổ điển năm 1980 của Đội tuyển Cameroon (biệt danh "Les Lions Indomptables") do Puma sản xuất, nổi bật với sắc đỏ chủ đạo phối dải vai vàng, cổ chữ V và bo tay xanh lá cùng biểu tượng đầu sư tử thêu vàng trước ngực.'
    },
    'h-mli-1993-away-74136': {
      year: 1991,
      type: 'Sân nhà',
      title: 'Mali 1991 — Áo Sân nhà',
      brandName: 'Chưa xác định',
      collarLabel: 'Cổ bẻ Polo chữ V trắng • Dải vai & bo tay trắng trên nền xanh lá cổ điển',
      material: 'Polyester / Cotton thi đấu giai đoạn 1991',
      story: 'Mẫu áo đấu sân nhà cổ điển năm 1991 của Đội tuyển Mali (biệt danh "Les Aigles") với sắc xanh lá truyền thống phối cổ bẻ polo chữ V, dải vai và bo tay trắng cùng huy hiệu FEMAFOOT.'
    },
    'h-srb-2006-away-69386': {
      brandName: 'Lotto',
      title: 'Serbia (Serbia & Montenegro) 2006 — Áo Sân khách (Lotto)'
    },
    'h-svn-1991-home-87896': {
      title: 'Slovenia (Nam Tư) 1990 — Áo Đấu FIFA World Cup 1990 (Adidas)',
      brandName: 'Adidas',
      tournament: 'FIFA World Cup 1990 (Nam Tư)',
      collarLabel: 'Cổ chữ V trắng • 3 sọc vai trắng, họa tiết xanh-đỏ-trắng cổ điển (Adidas — Nam Tư 1990)',
      material: 'Polyester thi đấu chính thức Adidas (1990)',
      story: 'Năm 1990 Slovenia vẫn thuộc Liên bang Nam Tư (chưa tách độc lập và chưa có trận đấu riêng). Các tuyển thủ Slovenia như Srečko Katanec khoác áo ĐT Nam Tư tranh tài tại FIFA World Cup 1990 trong mẫu áo xanh Adidas kinh điển này.'
    },
    'h-mne-2006-home-23918': {
      title: 'Montenegro (Serbia & Montenegro) 2006 — Áo Đấu FIFA World Cup 2006 (Lotto)',
      brandName: 'Lotto',
      tournament: 'FIFA World Cup 2006 (Serbia & Montenegro)',
      collarLabel: 'Cổ bẻ xanh lam • Phối mảng trắng góc vai & sườn (Lotto — Serbia & Montenegro 2006)',
      material: 'Polyester thi đấu chính thức Lotto (2006)',
      story: 'Mùa hè 2006 Montenegro vừa tuyên bố độc lập nhưng vẫn thi đấu chung cùng Serbia tại FIFA World Cup 2006 dưới tên gọi Serbia & Montenegro (ĐT Montenegro chỉ ra mắt trận đầu tiên vào tháng 3/2007).'
    },
    'h-kos-2000-home-30724': {
      title: 'Kosovo (Nam Tư) 2000 — Áo Đấu UEFA EURO 2000 (Adidas)',
      brandName: 'Adidas',
      tournament: 'UEFA EURO 2000 (Nam Tư)',
      collarLabel: 'Cổ bẻ Polo chữ V trắng • 3 sọc vai trắng & mảng sườn trắng (Adidas — Nam Tư 2000)',
      material: 'Polyester thi đấu chính thức Adidas (2000)',
      story: 'Năm 2000 Kosovo chưa có trận đấu quốc tế riêng và vẫn thuộc Liên bang Nam Tư (FR Yugoslavia), sử dụng mẫu áo xanh Adidas thi đấu tại VCK UEFA EURO 2000.'
    },
    'h-kos-2000-away-66605': {
      qualityHidden: true
    },
    'h-cze-1994-home-91455': {
      qualityHidden: true
    },
    'h-ksa-1997-away-63059': {
      qualityHidden: true
    },
    'tour-qat-2007-asian': {
      qualityHidden: true
    },
    'h-qat-2006-away-34474': {
      year: 2006,
      type: 'Sân nhà',
      title: 'Qatar 2006 — Áo Sân nhà (Adidas)',
      brandName: 'Adidas',
      primary: '#7A1C32',
      secondary: '#FFFFFF',
      collarLabel: 'Cổ tròn phom Adidas Teamgeist • Đường cong trắng vai & sườn kinh điển, logo Adidas giữa ngực',
      material: 'Polyester ClimaCool thi đấu chính thức Adidas Teamgeist (2006)',
      story: 'Mẫu áo đấu sân nhà năm 2006 của Đội tuyển Qatar do Adidas sản xuất trên thiết kế Teamgeist trứ danh, nổi bật với sắc đỏ mận truyền thống phối đường cong trắng chạy dọc vai và sườn áo, gắn liền với cột mốc giành Huy chương Vàng bóng đá nam ASIAD 2006 ngay trên sân nhà Doha.'
    },
    'h-jam-1975-home-77939': {
      qualityHidden: true
    },
    'h-oma-1988-away-22657': {
      year: 1998,
      type: 'Sân nhà',
      title: 'Oman 1998 — Áo Sân nhà (Grand Sport)',
      brandName: 'Grand Sport',
      tournament: 'Asian Games 1998 (theo mùa áo)',
      collarLabel: 'Cổ bẻ Polo phối viền đỏ • Hoa văn truyền thống chạy dọc cầu vai & tay áo',
      material: 'Polyester thi đấu Grand Sport giai đoạn 1998',
      story: 'Áo sân nhà màu trắng phối họa tiết hoa văn đỏ chạy dọc cầu vai và cổ bẻ Polo của Đội tuyển Oman mùa 1998 do Grand Sport sản xuất, gắn liền với hành trình thi đấu tại Đại hội Thể thao châu Á (Asian Games 1998) ở Bangkok.'
    },
    'tour-tri-2013-concacaf': {
      year: 2014,
      type: 'Sân khách',
      title: 'Trinidad và Tobago 2014 — Áo Sân khách (Joma)',
      brandName: 'Joma',
      tournament: 'CFU Caribbean Cup 2014',
      primary: '#FFFFFF',
      secondary: '#C8102E',
      accent: '#111111',
      collarLabel: 'Cổ bẻ Polo khoét V viền đỏ • Sọc mảnh dọc màu đỏ tinh tế và đường viền cầu vai đỏ đặc trưng của Joma',
      material: 'Polyester thi đấu chính thức Joma (2014)',
      story: 'Mẫu áo đấu sân khách mùa 2014 của Đội tuyển Trinidad và Tobago do Joma sản xuất, nổi bật với nền trắng chủ đạo điểm xuyết các đường sọc mảnh dọc màu đỏ, cổ bẻ Polo khoét V viền đỏ thanh lịch cùng viền bo tay và cầu vai đỏ đồng bộ. Thiết kế gắn liền với chiến dịch CFU Caribbean Cup 2014, nơi Soca Warriors tiến vào tận trận chung kết và giành ngôi Á quân khu vực Caribe.'
    },
    'h-lby-2011-home-25056': {
      year: 2009,
      type: 'Sân nhà',
      title: 'Libya 2009 — Áo Sân nhà (Nike)',
      brandName: 'Nike',
      tournament: 'Giao hữu & Vòng loại khu vực (theo mùa áo)',
      primary: '#1F7A3E',
      secondary: '#FFFFFF',
      accent: '#F5D033',
      collarLabel: 'Cổ tròn bo trắng cổ điển • Viền tay áo trắng, logo Nike kèm nhà tài trợ Eni',
      material: 'Polyester Dri-FIT thi đấu Nike giai đoạn 2009',
      story: 'Mẫu áo đấu sân nhà năm 2009 của Đội tuyển Libya do Nike sản xuất với tông xanh lục truyền thống thời kỳ trước năm 2011, nổi bật với cổ tròn và bo tay áo màu trắng tương phản cùng dấu ấn đặc trưng của logo Nike và biểu trưng nhà tài trợ Eni trên ngực phải.'
    }
  };
  window.__FH_KIT_TEXT_PATCHES = kitTextPatches;

  const HISTORICAL_COUNTRY_META = {
    RUS: { alias: 'Liên Xô', search: 'Liên Xô USSR CCCP Soviet SNG CIS' },
    SRB: { alias: 'Nam Tư', search: 'Nam Tư Yugoslavia Serbia và Montenegro Serbia & Montenegro' },
    CZE: { alias: 'Tiệp Khắc', search: 'Tiệp Khắc Czechoslovakia' },
    GER: { alias: 'Tây Đức', search: 'Tây Đức West Germany FRG' },
    COD: { alias: 'Zaire', search: 'Zaire Zaïre' },
    IDN: { alias: 'Đông Ấn Hà Lan', search: 'Đông Ấn Hà Lan Dutch East Indies' },
    ZIM: { alias: 'Rhodesia', search: 'Rhodesia' },
    CUW: { alias: 'Antille thuộc Hà Lan', search: 'Antille thuộc Hà Lan Netherlands Antilles' },
    SWZ: { alias: 'Swaziland', search: 'Swaziland' },
    MKD: { alias: 'Macedonia', search: 'Macedonia FYR Macedonia' },
    SAM: { alias: 'Tây Samoa', search: 'Tây Samoa Western Samoa' }
  };

  function getKitHistoricalName(code, year) {
    const y = Number(year) || 0;
    if (!code || !y) return '';
    if (code === 'RUS') return y <= 1991 ? 'Liên Xô' : (y === 1992 ? 'SNG / CIS' : '');
    if (code === 'SRB') return y <= 2002 ? 'Nam Tư' : (y <= 2006 ? 'Serbia & Montenegro' : '');
    if (code === 'CZE') return y <= 1993 ? 'Tiệp Khắc' : '';
    if (code === 'GER') return (y >= 1950 && y <= 1990) ? 'Tây Đức' : '';
    if (code === 'COD') return (y >= 1971 && y <= 1997) ? 'Zaire' : '';
    if (code === 'IDN') return y <= 1945 ? 'Đông Ấn Hà Lan' : '';
    if (code === 'ZIM') return y <= 1979 ? 'Rhodesia' : '';
    if (code === 'CUW') return y <= 2010 ? 'Antille thuộc Hà Lan' : '';
    if (code === 'SWZ') return y <= 2018 ? 'Swaziland' : '';
    if (code === 'MKD') return y <= 2018 ? 'Macedonia' : '';
    if (code === 'EGY') return (y >= 1958 && y <= 1971) ? 'CH Ả Rập Thống Nhất' : '';
    if (code === 'CAM') return (y >= 1970 && y <= 1975) ? 'CH Khmer' : '';
    if (code === 'SAM') return y <= 1997 ? 'Tây Samoa' : '';
    return '';
  }

  function decorateKitTitle(item, code, countryName) {
    if (!item || !item.title || !code) return;
    const hist = getKitHistoricalName(code, item.year);
    if (!hist) return;
    const t = String(item.title);
    const low = t.toLowerCase();
    if (low.includes(hist.toLowerCase())) return;
    if (code === 'SRB' && hist === 'Serbia & Montenegro' && low.includes('serbia và montenegro')) return;
    if (countryName && t.startsWith(countryName + ' ')) {
      item.title = `${countryName} (${hist})` + t.slice(countryName.length);
    } else if (!low.includes('(' + hist.toLowerCase() + ')')) {
      item.title = `${t} (${hist})`;
    }
  }

  for (const c of COUNTRIES_DATA) {
    const code = c.fifaCode || c.federationCode;
    const meta = !c.isClub && code ? HISTORICAL_COUNTRY_META[code] : null;
    if (meta) {
      c.historicalAlias = meta.alias;
      c.historicalSearch = meta.search;
    }
    for (const item of (c.kits || [])) {
      if (kitTextPatches[item.id]) Object.assign(item, kitTextPatches[item.id]);
      if (!c.isClub) decorateKitTitle(item, code, c.name);
    }
  }
  for (const item of ALL_KITS) {
    if (kitTextPatches[item.id]) Object.assign(item, kitTextPatches[item.id]);
    const code = item.fifaCode || item.federationCode;
    if (!item.isClubKit) decorateKitTitle(item, code, item.countryName);
  }
})();
