// ============================================================================
// KITHERITAGE — CƠ SỞ DỮ LIỆU 50 MẪU ÁO ĐẤU ĐỐI CHIẾU THỰC TẾ 1:1 & 16 LIÊN ĐOÀN
// Toàn bộ bản vẽ SVG được đối chiếu trực tiếp từ ảnh chụp áo đấu thật ngoài đời.
// ============================================================================

const ERA_STORIES = [
  {
    period: '1930 – 1969',
    title: 'Kỷ Nguyên Sơ Mi Cotton & Cổ Dây Buộc Thủ Công',
    desc: 'Áo thi đấu may từ vải bông dày, cổ sơ mi hoặc luồn dây bông đan chéo, hoàn toàn chưa xuất hiện logo nhà sản xuất trên ngực áo mà chỉ thêu huy hiệu Liên đoàn.'
  },
  {
    period: '1970 – 1989',
    title: 'Truyền Hình Màu & Biểu Tượng Cỏ Ba Lá Cổ Điển',
    desc: 'Sự ra đời của sợi tổng hợp nhẹ cùng logo hãng thể thao (Adidas Trefoil, Le Coq Sportif, Umbro) và những dải sọc cầu vai kinh điển định hình thẩm mỹ sân cỏ.'
  },
  {
    period: '1990 – 2009',
    title: 'Hoàng Kim Đồ Họa Bản Sắc & Phá Cách Bố Cục',
    desc: 'Từ dải băng gấp khúc Đức 1990, Đá Mặt Trời Aztec Mexico 1998, cờ bay Croatia 1998 cho tới bố cục logo đặt chính giữa ngực và đường cắt cong Teamgeist.'
  },
  {
    period: '2010 – 2026',
    title: 'Công Nghệ Dệt Jacquard & Tôn Vinh Văn Hóa Dân Tộc',
    desc: 'Phom áo raglan khí động học kết hợp họa tiết dệt tinh xảo: Chim Lạc & trống đồng Đông Sơn Việt Nam, hạc giấy Origami Nhật Bản 2022, lông vũ đại bàng Nigeria 2018.'
  }
];

const COUNTRIES_DATA = [
  {
    "id": "vietnam",
    "name": "Việt Nam",
    "flag": "🇻🇳",
    "confed": "AFC",
    "federationCode": "VFF",
    "federationName": "Liên đoàn Bóng đá Việt Nam • Vietnam Football Federation (VFF)",
    "federationCrest": "assets/nations/legacy-crests/vietnam.webp",
    "nickname": "Những Chiến Binh Sao Vàng",
    "honors": "3× Vô địch Đông Nam Á (2008, 2018, 2024) • Á quân Tiger Cup 1998 & AFF Cup 2022 • Tứ kết Asian Cup 2007, 2019 • Vòng loại thứ 3 World Cup 2022",
    "featured": true,
    "desc": "Gia nhập FIFA năm 1964, sắc đỏ cờ Tổ quốc cùng ngôi sao vàng năm cánh trên ngực trái là niềm tự hào của bóng đá Việt Nam — gắn liền với 3 chức vô địch Đông Nam Á (2008, 2018, 2024), hai lần vào Tứ kết Asian Cup và cột mốc Vòng loại thứ 3 World Cup 2022.",
    "kits": [
      {
        "id": "vn-2026-home",
        "year": 2026,
        "title": "2026 — Sóng Núi Chìm, Mảng Vai & Bo Tay Vàng Rực Jogarbola",
        "type": "Sân nhà",
        "tournament": "Vòng loại Asian Cup & ASEAN Cup 2025–2026",
        "brandName": "Jogarbola",
        "cut": "raglan",
        "specId": "vn-2026-home",
        "primary": "#D50C1B",
        "secondary": "#FACC15",
        "accent": "#B00816",
        "shorts": "#D50C1B",
        "legendName": "QUANG HAI",
        "legendNumber": "19",
        "realPhoto": "assets/cutouts/vn-2026-home.webp?v=20261231fix1",
        "collarLabel": "Cổ V đỏ viền đen mặt trong, hai mảng tam giác vàng cầu vai, bo tay vàng bản lớn & 3 tầng sóng núi chữ W chìm",
        "material": "Jogarbola SPEED VAPOR · polyester siêu nhẹ chuẩn Oeko-Tex 100 phối lưới tản nhiệt hai bên sườn",
        "story": "Mẫu áo đấu chính thức mùa 2025–2026 của Đội tuyển Việt Nam do Jogarbola sản xuất: sắc đỏ cờ chủ đạo với 3 tầng sóng chữ W chìm gợi hình dãy Trường Sơn, nhấn mạnh bằng hai mảng vàng ở cổ vai và gấu tay vàng rực, logo hoa Jogarbola trắng cùng Cờ Đỏ Sao Vàng viền vàng."
      },
      {
        "id": "vn-2026-away",
        "year": 2026,
        "title": "2026 — Áo Khách Trắng Cổ V Đỏ & Sóng Núi Bạc Jogarbola",
        "type": "Sân khách",
        "tournament": "Vòng loại Asian Cup & ASEAN Cup 2025–2026",
        "brandName": "Jogarbola",
        "cut": "raglan",
        "specId": "vn-2026-away",
        "primary": "#F8FAFC",
        "secondary": "#DC1424",
        "accent": "#E2E8F0",
        "shorts": "#F8FAFC",
        "legendName": "TIEN LINH",
        "legendNumber": "22",
        "realPhoto": "assets/cutouts/vn-2026-away.webp?v=20261231fix1",
        "collarLabel": "Cổ V đỏ nổi bật kèm 2 mảng đỏ cầu vai, bo tay đỏ rực & 3 tầng sóng chữ W xám bạc tinh tế trên nền trắng",
        "material": "Jogarbola SPEED VAPOR · polyester siêu nhẹ chuẩn Oeko-Tex 100 phối lưới tản nhiệt hai bên sườn",
        "story": "Phiên bản sân khách 2025–2026 của Jogarbola mang sắc trắng tinh khôi với hệ họa tiết 3 tầng sóng chữ W xám bạc chìm, nổi bật cổ chữ V đỏ, mảng vai đỏ, bo tay đỏ cùng logo Jogarbola đỏ và Cờ Đỏ Sao Vàng trên ngực trái."
      },
      {
        "id": "vn-2024",
        "year": 2024,
        "title": "ASEAN Cup 2024 — Hào Khí Chim Lạc & Trống Đồng Jogarbola",
        "type": "Sân nhà",
        "tournament": "Vô địch ASEAN Cup 2024",
        "brandName": "Jogarbola",
        "cut": "raglan",
        "specId": "vn-2024",
        "primary": "#E01A2B",
        "secondary": "#FFFFFF",
        "accent": "#9E0B18",
        "shorts": "#E01A2B",
        "legendName": "XUAN SON",
        "legendNumber": "12",
        "realPhoto": "assets/cutouts/vn-2024.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V bo thun sọc trắng-đỏ, bo tay kẻ trắng & đồ họa Chim Lạc xoay quanh ngôi sao giữa bụng",
        "material": "Jogarbola dệt chìm đa lớp đục lỗ laser hai bên sườn",
        "story": "Mẫu áo Jogarbola chính thức năm 2024 gây ấn tượng mạnh với cổ chữ V và gấu tay dệt sọc trắng nổi bật trên nền đỏ, chính giữa thân áo khắc họa đàn Chim Lạc Đông Sơn tung cánh quanh ngôi sao 5 cánh cùng logo hoa Jogarbola trắng bên ngực phải."
      },
      {
        "id": "vn-adv-viet-nam-2024-away",
        "year": 2024,
        "title": "AFC Asian Cup 2023 · ASEAN Championship 2024 · Vòng loại World Cup 2026 — Áo Sân khách ĐTQG Việt Nam (Jogarbola)",
        "type": "Sân khách",
        "tournament": "AFC Asian Cup 2023 · ASEAN Championship 2024 · Vòng loại World Cup 2026",
        "brandName": "Jogarbola",
        "cut": "raglan",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2024-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn thể thao hiện đại phối hoa văn ngôi sao năm cánh (Trắng – Đỏ)",
        "material": "Jogarbola Jacquard chuẩn Oeko-Tex 100 phối lưới thoáng khí hai bên sườn",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2024 của Đội tuyển Quốc gia Việt Nam do hãng Jogarbola tài trợ trang phục, sử dụng tại chiến dịch AFC Asian Cup 2023 · ASEAN Championship 2024 · Vòng loại World Cup 2026. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2023-home",
        "year": 2023,
        "title": "AFF Cup 2022 · Vòng loại World Cup 2026 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân nhà",
        "tournament": "AFF Cup 2022 · Vòng loại World Cup 2026",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#B8893A",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2023-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tim / cổ tròn viền gân, họa tiết ngôi sao & hoa văn dân tộc in chìm (Đỏ – Vàng đồng)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 2023 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch AFF Cup 2022 · Vòng loại World Cup 2026. Phối màu chủ đạo: Đỏ – Vàng đồng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2023-away",
        "year": 2023,
        "title": "AFF Cup 2022 · Vòng loại World Cup 2026 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân khách",
        "tournament": "AFF Cup 2022 · Vòng loại World Cup 2026",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2023-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tim / cổ tròn viền gân, họa tiết ngôi sao & hoa văn dân tộc in chìm (Trắng – Đỏ)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2023 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch AFF Cup 2022 · Vòng loại World Cup 2026. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-2022",
        "year": 2022,
        "title": "Vòng Loại Thứ 3 World Cup 2022 — Ngôi Sao Tỏa Quang",
        "type": "Sân nhà",
        "tournament": "Vòng loại thứ 3 FIFA World Cup 2022",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2022",
        "primary": "#D4142A",
        "secondary": "#6B0F1A",
        "accent": "#FACC15",
        "shorts": "#D4142A",
        "legendName": "HOANG DUC",
        "legendNumber": "14",
        "realPhoto": "assets/cutouts/vn-2022.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn đỏ đô, dải vàng tươi trên cầu vai - dọc sườn & ngôi sao 5 cánh đồng tâm lớn trước ngực",
        "material": "Grand Sport dệt Jacquard thoáng khí",
        "story": "Chiếc áo đánh dấu cột mốc lần đầu tiên trong lịch sử bóng đá Việt Nam góp mặt tại Vòng loại cuối cùng của một kỳ World Cup, nổi bật với hình ngôi sao 5 cánh khổng lồ tỏa tia đồng tâm khắp mặt trước."
      },
      {
        "id": "vn-adv-viet-nam-2020-home",
        "year": 2020,
        "title": "2020 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân nhà",
        "tournament": "Vòng loại World Cup 2022 khu vực châu Á & giao hữu ĐTQG 2020",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#B8893A",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2020-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn viền vàng đồng • Bo tay vàng đồng, họa tiết chìm bông sen & tia sáng trên nền đỏ thẫm (Grand Sport)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · 100% polyester vi sợi siêu nhẹ, dệt vân thoáng khí thấm hút mồ hôi",
        "story": "Mẫu áo đấu sân nhà năm 2020 của Đội tuyển Quốc gia Việt Nam do Grand Sport (Thái Lan) thiết kế cho chiến dịch Vòng loại World Cup 2022 khu vực châu Á và AFF Cup 2020 (sau dời sang 2021 vì đại dịch COVID-19). Trên nền đỏ truyền thống, áo nổi bật với hoa văn bông sen cách điệu kết hợp dải tia sáng in chìm chéo thân trước cùng viền cổ và bo tay màu vàng đồng sang trọng."
      },
      {
        "id": "vn-adv-viet-nam-2020-away",
        "year": 2020,
        "title": "2020 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân khách",
        "tournament": "Vòng loại World Cup 2022 khu vực châu Á & giao hữu ĐTQG 2020",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2020-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn trắng viền đỏ mảnh • Bo tay đỏ, họa tiết chìm bông sen & tia sáng xám bạc (Grand Sport)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · 100% polyester vi sợi siêu nhẹ, dệt vân thoáng khí thấm hút mồ hôi",
        "story": "Phiên bản sân khách năm 2020 của Đội tuyển Quốc gia Việt Nam do Grand Sport sản xuất song hành cùng mẫu sân nhà đỏ. Thiết kế lấy sắc trắng chủ đạo điểm xuyết viền cổ và bo tay đỏ, kết hợp họa tiết hoa sen cùng các tia sáng in chìm màu xám bạc chạy chéo ngực áo, gắn với giai đoạn chuẩn bị cho Vòng loại World Cup 2022 của thầy trò HLV Park Hang-seo."
      },
      {
        "id": "vn-adv-viet-nam-2019-home",
        "year": 2019,
        "title": "AFC Asian Cup 2019 · King's Cup 2019 · Vòng loại World Cup 2022 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân nhà",
        "tournament": "AFC Asian Cup 2019 · King's Cup 2019 · Vòng loại World Cup 2022",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#B8893A",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2019-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tim / cổ tròn viền gân, họa tiết ngôi sao & hoa văn dân tộc in chìm (Đỏ – Vàng đồng)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 2019 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch AFC Asian Cup 2019 · King's Cup 2019 · Vòng loại World Cup 2022. Phối màu chủ đạo: Đỏ – Vàng đồng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2019-away",
        "year": 2019,
        "title": "AFC Asian Cup 2019 · King's Cup 2019 · Vòng loại World Cup 2022 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân khách",
        "tournament": "AFC Asian Cup 2019 · King's Cup 2019 · Vòng loại World Cup 2022",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2019-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tim / cổ tròn viền gân, họa tiết ngôi sao & hoa văn dân tộc in chìm (Trắng – Đỏ)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2019 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch AFC Asian Cup 2019 · King's Cup 2019 · Vòng loại World Cup 2022. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-2018",
        "year": 2018,
        "title": "Thường Châu & AFF Cup 2018 — Tay Áo Xương Cá Grand Sport",
        "type": "Sân nhà",
        "tournament": "Á quân U23 Châu Á & Vô địch AFF Cup 2018",
        "brandName": "Grand Sport",
        "cut": "athletic",
        "specId": "vn-2018",
        "primary": "#CC1228",
        "secondary": "#590814",
        "accent": "#FACC15",
        "shorts": "#CC1228",
        "legendName": "QUANG HAI",
        "legendNumber": "19",
        "realPhoto": "assets/cutouts/vn-2018.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn đỏ đô viền vàng kèm đáp tam giác dưới họng & họa tiết xương cá đỏ đô phủ hai tay áo",
        "material": "Grand Sport Microlite siêu nhẹ co giãn 4 chiều",
        "story": "Thiết kế chuẩn xác của Grand Sport năm 2018 có phần cổ và bo tay màu đỏ rượu đậm viền chỉ vàng, hai ống tay in kín các dải sọc chevron xương cá đỏ sẫm, logo Grand Sport vàng bên ngực phải và Quốc kỳ viền vàng nơi ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2018-away",
        "year": 2018,
        "title": "Vòng loại Asian Cup 2019 · AFF Cup 2018 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân khách",
        "tournament": "Vòng loại Asian Cup 2019 · AFF Cup 2018",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#8A8D91",
        "accent": "#C8102E",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2018-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tim phối viền tinh gọn đặc trưng Grand Sport (Trắng – Xám – Đỏ)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2018 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch Vòng loại Asian Cup 2019 · AFF Cup 2018. Phối màu chủ đạo: Trắng – Xám – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2017-home",
        "year": 2017,
        "title": "Vòng loại Asian Cup 2019 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân nhà",
        "tournament": "Vòng loại Asian Cup 2019",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2017-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tim phối viền tinh gọn đặc trưng Grand Sport (Đỏ – Vàng)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 2017 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch Vòng loại Asian Cup 2019. Phối màu chủ đạo: Đỏ – Vàng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2017-away",
        "year": 2017,
        "title": "Vòng loại Asian Cup 2019 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân khách",
        "tournament": "Vòng loại Asian Cup 2019",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2017-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tim phối viền tinh gọn đặc trưng Grand Sport (Trắng – Đỏ)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2017 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch Vòng loại Asian Cup 2019. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2016-home",
        "year": 2016,
        "title": "Vòng loại World Cup 2018 · AFF Cup 2016 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân nhà",
        "tournament": "Vòng loại World Cup 2018 · AFF Cup 2016",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2016-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tim phối viền tinh gọn đặc trưng Grand Sport (Đỏ – Vàng)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 2016 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch Vòng loại World Cup 2018 · AFF Cup 2016. Phối màu chủ đạo: Đỏ – Vàng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2016-away",
        "year": 2016,
        "title": "Vòng loại World Cup 2018 · AFF Cup 2016 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân khách",
        "tournament": "Vòng loại World Cup 2018 · AFF Cup 2016",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2016-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tim phối viền tinh gọn đặc trưng Grand Sport (Trắng – Đỏ)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2016 của Đội tuyển Quốc gia Việt Nam do hãng Grand Sport tài trợ trang phục, sử dụng tại chiến dịch Vòng loại World Cup 2018 · AFF Cup 2016. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2014-2015-home",
        "year": 2014,
        "season": "2014-2015",
        "title": "AFF Cup 2014 · Vòng loại World Cup 2018 · Vòng loại Asian Cup 2019 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân nhà",
        "tournament": "AFF Suzuki Cup 2014 (Bán kết) · Vòng loại World Cup 2018 & Asian Cup 2019",
        "brandName": "Grand Sport",
        "cut": "raglan",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2014-2015-home.webp?v=20270102vn3",
        "collarLabel": "Cổ chữ V viền gân đỏ • Bo tay vàng tươi, họa tiết hàng nghìn ngôi sao 5 cánh in chìm toàn thân (Grand Sport)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · 100% polyester vi sợi thoáng khí, thấm hút mồ hôi nhanh",
        "story": "Mẫu áo đấu sân nhà đầu tiên đánh dấu sự hợp tác chính thức giữa VFF và hãng Grand Sport (Thái Lan) từ cuối năm 2014. Trên nền đỏ truyền thống điểm bo tay vàng rực rỡ và cổ chữ V bo gân tinh tế, toàn bộ thân trước áo nổi bật với họa tiết hàng trăm ngôi sao 5 cánh in chìm tượng trưng cho tinh thần Chiến binh Sao Vàng, đồng hành cùng thầy trò HLV Toshiya Miura tại AFF Cup 2014 và khởi đầu Vòng loại World Cup 2018."
      },
      {
        "id": "vn-adv-viet-nam-2014-2015-away",
        "year": 2014,
        "season": "2014-2015",
        "title": "AFF Cup 2014 · Vòng loại World Cup 2018 · Vòng loại Asian Cup 2019 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)",
        "type": "Sân khách",
        "tournament": "AFF Cup 2014 · Vòng loại World Cup 2018 · Vòng loại Asian Cup 2019",
        "brandName": "Grand Sport",
        "cut": "athletic",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2014-2015-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tim phối viền tinh gọn đặc trưng Grand Sport (Trắng – Đỏ)",
        "material": "Grand Sport Geo-Lite / Micro-Lite · polyester siêu nhẹ co giãn thoáng khí",
        "story": "Mẫu áo được Grand Sport hỗ trợ gấp rút để đội tuyển Việt Nam có thể sử dụng sớm tại AFF Cup 2014"
      },
      {
        "id": "vn-adv-viet-nam-2012-2014-home",
        "year": 2012,
        "season": "2012-2014",
        "title": "AFF Cup 2012 · Vòng loại Asian Cup 2015 — Áo Sân nhà ĐTQG Việt Nam (Nike)",
        "type": "Sân nhà",
        "tournament": "AFF Cup 2012 · Vòng loại Asian Cup 2015",
        "brandName": "Nike",
        "cut": "athletic",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2012-2014-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn / cổ chữ V thể thao tối giản đặc trưng Nike (Đỏ – Vàng)",
        "material": "Nike Dri-FIT / Sphere Dry · polyester thấm hút mồ hôi",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 2012-2014 của Đội tuyển Quốc gia Việt Nam do hãng Nike tài trợ trang phục, sử dụng tại chiến dịch AFF Cup 2012 · Vòng loại Asian Cup 2015. Phối màu chủ đạo: Đỏ – Vàng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2012-2014-away",
        "year": 2012,
        "season": "2012-2014",
        "title": "AFF Cup 2012 · Vòng loại Asian Cup 2015 — Áo Sân khách ĐTQG Việt Nam (Nike)",
        "type": "Sân khách",
        "tournament": "AFF Cup 2012 · Vòng loại Asian Cup 2015",
        "brandName": "Nike",
        "cut": "athletic",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2012-2014-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn / cổ chữ V thể thao tối giản đặc trưng Nike (Trắng – Đỏ)",
        "material": "Nike Dri-FIT / Sphere Dry · polyester thấm hút mồ hôi",
        "story": "Tại AFF Cup 2012, đội tuyển Việt Nam chỉ sử dụng duy nhất thiết kế sân khách màu trắng ở cả ba trận đấu Vòng bảng"
      },
      {
        "id": "vn-adv-viet-nam-2010-2013-home",
        "year": 2010,
        "season": "2010-2013",
        "title": "AFF Cup 2010 · Vòng loại World Cup 2014 · Vòng loại Asian Cup 2015 — Áo Sân nhà ĐTQG Việt Nam (Nike)",
        "type": "Sân nhà",
        "tournament": "AFF Cup 2010 · Vòng loại World Cup 2014 · Vòng loại Asian Cup 2015",
        "brandName": "Nike",
        "cut": "athletic",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2010-2013-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn / cổ chữ V thể thao tối giản đặc trưng Nike (Đỏ – Vàng)",
        "material": "Nike Dri-FIT / Sphere Dry · polyester thấm hút mồ hôi",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 2010-2013 của Đội tuyển Quốc gia Việt Nam do hãng Nike tài trợ trang phục, sử dụng tại chiến dịch AFF Cup 2010 · Vòng loại World Cup 2014 · Vòng loại Asian Cup 2015. Phối màu chủ đạo: Đỏ – Vàng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2010-2013-away",
        "year": 2010,
        "season": "2010-2013",
        "title": "AFF Cup 2010 · Vòng loại World Cup 2014 · Vòng loại Asian Cup 2015 — Áo Sân khách ĐTQG Việt Nam (Nike)",
        "type": "Sân khách",
        "tournament": "AFF Cup 2010 · Vòng loại World Cup 2014 · Vòng loại Asian Cup 2015",
        "brandName": "Nike",
        "cut": "athletic",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2010-2013-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn / cổ chữ V thể thao tối giản đặc trưng Nike (Trắng – Đỏ)",
        "material": "Nike Dri-FIT / Sphere Dry · polyester thấm hút mồ hôi",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2010-2013 của Đội tuyển Quốc gia Việt Nam do hãng Nike tài trợ trang phục, sử dụng tại chiến dịch AFF Cup 2010 · Vòng loại World Cup 2014 · Vòng loại Asian Cup 2015. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2009-home",
        "year": 2009,
        "title": "Vòng loại Asian Cup 2011 · SEA Games 25 — Áo Sân nhà ĐTQG Việt Nam (Nike)",
        "type": "Sân nhà",
        "tournament": "Vòng loại AFC Asian Cup 2011 · SEA Games 25 (2009)",
        "brandName": "Nike",
        "cut": "athletic",
        "specId": "vn-2018",
        "primary": "#D11E27",
        "secondary": "#FACC15",
        "accent": "#FFD700",
        "shorts": "#D11E27",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2009-home.webp?v=20270102vn3",
        "collarLabel": "Cổ chữ V viền vàng nổi bật • Hai đường chỉ vàng uốn cong chạy dọc sườn áo, dấu Swoosh vàng (Nike)",
        "material": "Nike Dri-FIT / Sphere Dry · 100% polyester vi sợi thấm hút mồ hôi, dệt thoáng khí",
        "story": "Mẫu áo đấu sân nhà mở màn kỷ nguyên tài trợ lịch sử của Nike với bóng đá Việt Nam năm 2009 ngay sau chức vô địch AFF Cup 2008. Thiết kế gọn gàng, sắc nét với sắc đỏ rực phối viền cổ chữ V màu vàng, dấu Swoosh vàng ở ngực phải và hai đường viền vàng mảnh uốn dọc eo — đồng hành cùng ĐTQG Việt Nam của HLV Henrique Calisto tại Vòng loại Asian Cup 2011 và U23 Việt Nam tại SEA Games 25."
      },
      {
        "id": "vn-adv-viet-nam-2009-away",
        "year": 2009,
        "title": "Vòng loại Asian Cup 2011 — Áo Sân khách ĐTQG Việt Nam (Nike)",
        "type": "Sân khách",
        "tournament": "Vòng loại Asian Cup 2011",
        "brandName": "Nike",
        "cut": "athletic",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2009-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn / cổ chữ V thể thao tối giản đặc trưng Nike (Trắng – Vàng)",
        "material": "Nike Dri-FIT / Sphere Dry · polyester thấm hút mồ hôi",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2009 của Đội tuyển Quốc gia Việt Nam do hãng Nike tài trợ trang phục, sử dụng tại chiến dịch Vòng loại Asian Cup 2011. Phối màu chủ đạo: Trắng – Vàng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2009-interim",
        "year": 2009,
        "title": "Vòng loại Asian Cup 2011 — Áo tạm thời ĐTQG Việt Nam (Nike)",
        "type": "Áo tạm thời",
        "tournament": "Vòng loại Asian Cup 2011",
        "brandName": "Nike",
        "cut": "athletic",
        "specId": "vn-2018",
        "primary": "#FFFFFF",
        "secondary": "#111111",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2009-interim.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn / cổ chữ V thể thao tối giản đặc trưng Nike (Trắng – Đen)",
        "material": "Nike Dri-FIT / Sphere Dry · polyester thấm hút mồ hôi",
        "story": "Mẫu áo được Nike cung cấp cho đội tuyển Việt Nam sử dụng tạm thời ở các trận đấu Vòng loại Asian Cup vào đầu năm 2009, trong thời gian chờ các thiết kế chính thức"
      },
      {
        "id": "vn-2008",
        "year": 2008,
        "title": "AFF Suzuki Cup 2008 — Áo Đỏ Vòng Cung Trắng Li-Ning",
        "type": "Sân nhà",
        "tournament": "Vô địch AFF Cup 2008",
        "brandName": "Li-Ning",
        "cut": "athletic",
        "specId": "vn-2008-home",
        "primary": "#DC1F26",
        "secondary": "#FFFFFF",
        "accent": "#FFDD00",
        "shorts": "#DC1F26",
        "legendName": "MINH PHUONG",
        "legendNumber": "12",
        "realPhoto": "assets/cutouts/vn-2008-home.webp?v=20261231fix1",
        "collarLabel": "Cổ trụ đỏ xẻ V nhỏ giữa họng & hai dải trắng uốn cong từ cổ xuống nách sườn",
        "material": "Thun thể thao thoáng khí Li-Ning 2006–2008",
        "story": "Giai đoạn 2006–2008, Li-Ning là nhà tài trợ trang phục chính thức của ĐT Việt Nam. Mẫu sân nhà màu đỏ nổi bật với hai dải cong màu trắng vuốt mềm mại từ chân cổ xuống hai bên nách áo và khung Quốc kỳ kèm chữ VIỆT NAM bên ngực trái."
      },
      {
        "id": "vn-2008-final",
        "year": 2008,
        "title": "Chung Kết Lượt Về AFF Cup 2008 — Áo Trắng Lịch Sử Mỹ Đình",
        "type": "Sân khách (Chung kết)",
        "tournament": "Vô địch AFF Cup 2008",
        "brandName": "Li-Ning",
        "cut": "athletic",
        "specId": "vn-2008-away",
        "primary": "#F8FAFC",
        "secondary": "#DC1F26",
        "accent": "#FFDD00",
        "shorts": "#FFFFFF",
        "legendName": "CONG VINH",
        "legendNumber": "9",
        "realPhoto": "assets/cutouts/vn-2008-away.webp?v=20261231fix1",
        "collarLabel": "Cổ trụ trắng xẻ chữ V nhỏ & hai dải lượn màu đỏ ôm dọc đường ráp nách áo",
        "material": "Thun lạnh thể thao Li-Ning phối lưới thoáng khí",
        "story": "Đêm 28/12/2008 trên sân Mỹ Đình, tuyển Việt Nam ra sân trong bộ trang phục trắng viền cong đỏ của Li-Ning. Phút 90+4, cú đánh đầu ngược bất tử của Lê Công Vinh đã đưa Việt Nam lần đầu tiên lên ngôi vô địch Đông Nam Á."
      },
      {
        "id": "vn-adv-viet-nam-dtqg-2006-home",
        "year": 2006,
        "title": "2006 — Áo tạm thời ĐTQG Việt Nam (Li-Ning)",
        "type": "Áo tạm thời",
        "tournament": "Vòng loại Asian Cup 2007 & Agribank Cup / King's Cup 2006",
        "brandName": "Li-Ning",
        "cut": "athletic",
        "specId": "vn-2018",
        "primary": "#E65656",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#E65656",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-dtqg-2006-home.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn viền gân đỏ đậm • Thiết kế trơn tối giản, logo Li-Ning trắng & Quốc kỳ kèm chữ VIỆT NAM",
        "material": "Li-Ning AT Dry · polyester dệt mịn thoáng khí, thoát ẩm nhanh",
        "story": "Mẫu áo đấu sân nhà giai đoạn chuyển giao năm 2006 của Đội tuyển Quốc gia Việt Nam do thương hiệu Li-Ning (Trung Quốc) cung cấp trước khi VFF ký hợp đồng dài hạn với đối tác mới. Chiếc áo mang phong cách tối giản với toàn thân đỏ trơn, cổ tròn bo đỏ đậm cùng logo Li-Ning trắng ở ngực phải — ghi dấu hành trình chuẩn bị của tuyển Việt Nam hướng tới VCK Asian Cup 2007 trên sân nhà."
      },
      {
        "id": "vn-adv-viet-nam-2005-home",
        "year": 2005,
        "title": "2005 — Áo Sân nhà ĐTQG Việt Nam (Tự sản xuất)",
        "type": "Sân nhà",
        "tournament": "Giao hữu quốc tế & chuẩn bị SEA Games 23 (2005)",
        "brandName": "Tự sản xuất",
        "cut": "athletic",
        "specId": "vn-2018",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2005-home.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V viền trắng • Mảng phối trắng chạy dọc vai và tay áo, Quốc kỳ kèm chữ VIỆT NAM",
        "material": "Polyester dệt mịn thoáng khí sản xuất trong nước (giai đoạn chuyển giao sau Adidas)",
        "story": "Mẫu áo đấu sân nhà năm 2005 của Đội tuyển Quốc gia Việt Nam được đơn vị trong nước tự sản xuất trong giai đoạn chuyển giao sau khi kết thúc hợp đồng tài trợ kéo dài gần một thập kỷ với Adidas. Áo mang sắc đỏ tươi phối cổ tim trắng và mảng vai – tay trắng nổi bật, không gắn logo thương hiệu ngoại, chỉ đặt trang trọng Quốc kỳ cùng dòng chữ VIỆT NAM trên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2005-away",
        "year": 2005,
        "title": "2005 — Áo Sân khách ĐTQG Việt Nam (Tự sản xuất)",
        "type": "Sân khách",
        "tournament": "Giao hữu quốc tế & chuẩn bị SEA Games 23 (2005)",
        "brandName": "Tự sản xuất",
        "cut": "athletic",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2005-away.webp?v=20261231fix1",
        "collarLabel": "Cổ tròn viền xanh dương • Mảng phối xanh dương dọc vai và tay áo trên nền trắng",
        "material": "Polyester dệt mịn thoáng khí sản xuất trong nước (giai đoạn chuyển giao sau Adidas)",
        "story": "Phiên bản sân khách năm 2005 của Đội tuyển Quốc gia Việt Nam cùng bộ thiết kế nội địa giai đoạn hậu Adidas. Khác với sắc trắng – đỏ quen thuộc, chiếc áo sử dụng phối màu trắng kết hợp viền cổ và dải cầu vai xanh dương đầy mới lạ, không in logo nhà tài trợ mà giữ trọn sự mộc mạc với Quốc kỳ Đỏ Sao Vàng trên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2004-home-mau-2",
        "year": 2004,
        "title": "Vòng loại World Cup 2006 — Áo Sân nhà (Mẫu 2) ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "Vòng loại World Cup 2006",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2004-home-mau-2.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V / cổ tròn thể thao phối 3 sọc vai Adidas (Đỏ – Trắng)",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới thoáng khí",
        "story": "Mẫu áo thi đấu sân nhà (Mẫu 2) giai đoạn 2004 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Vòng loại World Cup 2006. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2004-away-mau-1",
        "year": 2004,
        "title": "Vòng loại World Cup 2006 — Áo Sân khách (Mẫu 1) ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "Vòng loại World Cup 2006",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2004-away-mau-1.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V / cổ tròn thể thao phối 3 sọc vai Adidas (Trắng – Xanh dương)",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới thoáng khí",
        "story": "Mẫu áo thi đấu sân khách (Mẫu 1) giai đoạn 2004 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Vòng loại World Cup 2006. Phối màu chủ đạo: Trắng – Xanh dương, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2004-away-mau-2",
        "year": 2004,
        "title": "Tiger Cup 2004 — Áo Sân khách (Mẫu 2) ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "Tiger Cup 2004",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2004-away-mau-2.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V / cổ tròn thể thao phối 3 sọc vai Adidas (Trắng – Xanh dương)",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới thoáng khí",
        "story": "Mẫu áo thi đấu sân khách (Mẫu 2) giai đoạn 2004 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Tiger Cup 2004. Phối màu chủ đạo: Trắng – Xanh dương, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2003-home",
        "year": 2003,
        "title": "Vòng loại Asian Cup 2004 — Áo Sân nhà ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "Vòng loại Asian Cup 2004",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2003-home.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V / cổ tròn thể thao phối 3 sọc vai Adidas (Đỏ – Trắng)",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới thoáng khí",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 2003 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Vòng loại Asian Cup 2004. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2003-away",
        "year": 2003,
        "title": "Vòng loại Asian Cup 2004 — Áo Sân khách ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "Vòng loại Asian Cup 2004",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2003-away.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V / cổ tròn thể thao phối 3 sọc vai Adidas (Trắng – Xanh dương)",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới thoáng khí",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 2003 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Vòng loại Asian Cup 2004. Phối màu chủ đạo: Trắng – Xanh dương, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2002-home-mau-1",
        "year": 2002,
        "title": "2002 — Áo Sân nhà (Mẫu 1) ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "Tiger Cup 2002 (Huy chương Đồng) & giao hữu quốc tế 2002",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2002-home-mau-1.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ chữ V đỏ viền trắng • Tay áo và mảng sườn trắng bản rộng đặc trưng form Adidas 2002",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới 2 lớp thoáng khí",
        "story": "Mẫu áo đấu sân nhà (Mẫu 1) năm 2002 của Đội tuyển Quốc gia Việt Nam do Adidas thiết kế theo phom chuẩn World Cup 2002 với thân đỏ kết hợp mảng vai, tay áo và hai bên sườn trắng bản rộng. Giai đoạn này gắn liền với hành trình HLV Henrique Calisto dẫn dắt thế hệ Huỳnh Đức, Hồng Sơn, Minh Phương, Tài Em giành Huy chương Đồng Tiger Cup 2002."
      },
      {
        "id": "vn-adv-viet-nam-2002-home-mau-2",
        "year": 2002,
        "title": "Tiger Cup 2002 — Áo Sân nhà (Mẫu 2) ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "Tiger Cup 2002",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2002-home-mau-2.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V / cổ tròn thể thao phối 3 sọc vai Adidas (Đỏ – Trắng)",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới thoáng khí",
        "story": "Mẫu áo thi đấu sân nhà (Mẫu 2) giai đoạn 2002 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Tiger Cup 2002. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-2002-away",
        "year": 2002,
        "title": "Tiger Cup 2002 — Áo Sân khách ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "Tiger Cup 2002",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-2002-away.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V / cổ tròn thể thao phối 3 sọc vai Adidas (Trắng – Xanh dương)",
        "material": "Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới thoáng khí",
        "story": "Từ 2002-2005, áo sân khách của đội tuyển Việt Nam thường được phối cùng sắc xanh dương theo màu của nhà tài trợ VFF lúc bấy giờ, Công ty PepsiCo"
      },
      {
        "id": "vn-adv-viet-nam-1999-2001-home",
        "year": 1999,
        "season": "1999-2001",
        "title": "SEA Games 1999 · Vòng loại Asian Cup 2000 · Tiger Cup 2000 · Vòng loại World Cup 2002 — Áo Sân nhà ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "SEA Games 1999 · Vòng loại Asian Cup 2000 · Tiger Cup 2000 · Vòng loại World Cup 2002",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1999-2001-home.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Đỏ – Trắng)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 1999-2001 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch SEA Games 1999 · Vòng loại Asian Cup 2000 · Tiger Cup 2000 · Vòng loại World Cup 2002. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1999-2001-away",
        "year": 1999,
        "season": "1999-2001",
        "title": "SEA Games 1999 · Vòng loại Asian Cup 2000 · Tiger Cup 2000 · Vòng loại World Cup 2002 — Áo Sân khách ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "SEA Games 1999 · Vòng loại Asian Cup 2000 · Tiger Cup 2000 · Vòng loại World Cup 2002",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1999-2001-away.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Trắng – Đỏ)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 1999-2001 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch SEA Games 1999 · Vòng loại Asian Cup 2000 · Tiger Cup 2000 · Vòng loại World Cup 2002. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-1998",
        "year": 1998,
        "title": "Tiger Cup 1998 — Áo Đỏ Sọc Chìm Adidas Của Thế Hệ Vàng",
        "type": "Sân nhà",
        "tournament": "Tiger Cup 1998 (Á quân)",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#E11D23",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "legendName": "HONG SON",
        "legendNumber": "8",
        "realPhoto": "assets/cutouts/vn-1998-m2.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ Polo đỏ cài 1 cúc đen, chữ adidas vàng giữa ngực & 3 sọc trắng vòng quanh bắp tay",
        "material": "Polyester Adidas dệt sọc dọc đậm nhạt toàn thân",
        "story": "Mẫu áo thực tế tại Tiger Cup 1998 có nền đỏ dệt các dải sọc dọc đồng màu đậm-nhạt, cổ bẻ đỏ 1 cúc đen, chữ adidas màu vàng thêu chính giữa dưới nẹp cổ, Quốc kỳ viền vàng kèm dòng chữ VIỆT NAM bên ngực trái và 3 sọc trắng lớn quấn chéo quanh ống tay dưới."
      },
      {
        "id": "vn-adv-viet-nam-1998-away",
        "year": 1998,
        "title": "Tiger Cup 1998 — Áo Sân khách ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "Tiger Cup 1998 tại Việt Nam (Á quân — Thế hệ Vàng)",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#F2CC1B",
        "secondary": "#C8102E",
        "accent": "#1E1E1E",
        "shorts": "#F2CC1B",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1998-away.webp?v=20270102vn3",
        "collarLabel": "Cổ bẻ polo đỏ 1 khuy đen • Thân vàng sọc dọc dệt chìm, 3 sọc đỏ ngang tay & huy hiệu VFF cổ điển (Adidas)",
        "material": "Adidas Equipment · polyester dệt Jacquard bóng vân sọc dọc cổ điển thập niên 1990",
        "story": "Mẫu áo sân khách màu vàng cực kỳ hiếm gặp và giàu giá trị sưu tầm của Đội tuyển Quốc gia Việt Nam do Adidas sản xuất năm 1998 trong kỳ Tiger Cup tổ chức trên sân nhà. Nổi bật với sắc vàng tươi dệt sọc dọc Jacquard chìm, cổ bẻ polo đỏ cài khuy đen, 3 sọc đỏ quấn ngang ống tay cùng huy hiệu Liên đoàn Bóng đá Việt Nam (VFF) hình tròn cổ điển trên ngực trái — dấu ấn khó quên của Thế hệ Vàng Hồng Sơn, Huỳnh Đức, Văn Sỹ Hùng."
      },
      {
        "id": "vn-adv-viet-nam-1998-1999-home-mau-1",
        "year": 1998,
        "season": "1998-1999",
        "title": "Tiger Cup 1998 — Áo Sân nhà (Mẫu 1) ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "Tiger Cup 1998",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1998-1999-home-mau-1.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Đỏ – Vàng)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Phiên bản được gỡ bỏ sọc trên tay áo, được sử dụng từ vòng đấu thứ hai Tiger Cup 1998"
      },
      {
        "id": "vn-adv-viet-nam-1998-1999-home-mau-2",
        "year": 1998,
        "season": "1998-1999",
        "title": "1998-1999 — Áo Sân nhà (Mẫu 2) ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "Giao hữu quốc tế 1998 & chuẩn bị Tiger Cup 1998 / SEA Games 20",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1998-1999-home-mau-2.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo đỏ cổ điển • Sọc dọc dệt chìm thân áo & 3 sọc trắng Adidas quấn ngang tay áo",
        "material": "Adidas Equipment · polyester dệt Jacquard bóng vân sọc dọc thập niên 1990",
        "story": "Mẫu áo sân nhà thứ 2 giai đoạn 1998–1999 của Đội tuyển Quốc gia Việt Nam do Adidas cung cấp, được sử dụng trong loạt trận giao hữu với các CLB nước ngoài đầu năm 1998 nhằm chuẩn bị cho Tiger Cup 1998 tại Hà Nội và TP.HCM. Thiết kế đậm chất retro cuối thập niên 1990 với cổ bẻ polo đỏ, vải Jacquard sọc dọc chìm bóng nhẹ cùng 3 sọc trắng bản lớn chạy vòng ngang tay áo."
      },
      {
        "id": "vn-adv-viet-nam-1997-home",
        "year": 1997,
        "title": "SEA Games 1997 — Áo Sân nhà ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "SEA Games 1997",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1997-home.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Đỏ – Trắng)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 1997 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch SEA Games 1997. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1997-away",
        "year": 1997,
        "title": "SEA Games 1997 — Áo Sân khách ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "SEA Games 1997",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1997-away.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Trắng – Đỏ)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 1997 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch SEA Games 1997. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1996-1997-home",
        "year": 1996,
        "season": "1996-1997",
        "title": "Tiger Cup 1996 · Vòng loại World Cup 1998 — Áo Sân nhà ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "Tiger Cup 1996 · Vòng loại World Cup 1998",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1996-1997-home.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Đỏ – Trắng)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 1996-1997 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Tiger Cup 1996 · Vòng loại World Cup 1998. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1996-1997-away",
        "year": 1996,
        "season": "1996-1997",
        "title": "Tiger Cup 1996 · Vòng loại World Cup 1998 — Áo Sân khách ĐTQG Việt Nam (Adidas)",
        "type": "Sân khách",
        "tournament": "Tiger Cup 1996 · Vòng loại World Cup 1998",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#C8102E",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1996-1997-away.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Trắng – Đỏ)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 1996-1997 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch Tiger Cup 1996 · Vòng loại World Cup 1998. Phối màu chủ đạo: Trắng – Đỏ, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1993-1995-home",
        "year": 1995,
        "title": "1995 — Áo Sân nhà ĐTQG Việt Nam (Diadora)",
        "type": "Sân nhà",
        "tournament": "SEA Games 18 tại Chiang Mai 1995 (Huy chương Bạc lịch sử)",
        "brandName": "Diadora",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#E2481F",
        "secondary": "#F5C400",
        "accent": "#FFD700",
        "shorts": "#E2481F",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1993-1995-home.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo đỏ viền chấm vàng • Sọc dọc đỏ – vàng phối hiệu ứng chuyển sắc cổ điển Diadora",
        "material": "Diadora Polyester Jacquard · vải dệt bóng cổ điển thập niên 1990",
        "story": "Một trong những thiết kế phá cách và hiếm gặp nhất lịch sử áo đấu ĐTQG Việt Nam giai đoạn 1993–1995 do hãng Diadora (Ý) sản xuất. Áo gây ấn tượng mạnh với họa tiết sọc dọc đỏ – vàng rực rỡ cùng hiệu ứng chuyển sắc đặc trưng thập niên 1990, gắn liền với kỷ nguyên HLV Karl-Heinz Weigang đưa Thế hệ Vàng Huỳnh Đức, Hồng Sơn, Hoàng Bửu, Công Minh giành tấm Huy chương Bạc SEA Games 18 năm 1995 đầy cảm xúc."
      },
      {
        "id": "vn-adv-viet-nam-1995-home",
        "year": 1995,
        "title": "SEA Games 1995 — Áo Sân nhà ĐTQG Việt Nam (Adidas)",
        "type": "Sân nhà",
        "tournament": "SEA Games 1995",
        "brandName": "Adidas",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1995-home.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo cổ điển phối 3 sọc vai đặc trưng Adidas thập niên 1990s (Đỏ – Trắng)",
        "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 1995 của Đội tuyển Quốc gia Việt Nam do hãng Adidas tài trợ trang phục, sử dụng tại chiến dịch SEA Games 1995. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1995-away",
        "year": 1995,
        "title": "SEA Games 1995 — Áo Sân khách ĐTQG Việt Nam (Diadora)",
        "type": "Sân khách",
        "tournament": "SEA Games 1995",
        "brandName": "Diadora",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#F5C400",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#F5C400",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1995-away.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ dệt kim phối sọc vai cổ điển Diadora (Vàng – Xanh dương)",
        "material": "Polyester dệt Jacquard bóng Diadora",
        "story": "Đây là mẫu áo đến từ Diadora, nhưng logo hãng đã bị may đè lá Quốc kỳ lên vì thời điểm đó, adidas là nhà cung cấp trang phục cho đội tuyển Việt Nam"
      },
      {
        "id": "vn-adv-viet-nam-1993-1994-home",
        "year": 1993,
        "season": "1993-1994",
        "title": "SEA Games 1993 — Áo Sân nhà ĐTQG Việt Nam (Diadora)",
        "type": "Sân nhà",
        "tournament": "SEA Games 1993",
        "brandName": "Diadora",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1993-1994-home.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ dệt kim phối sọc vai cổ điển Diadora (Đỏ – Trắng)",
        "material": "Polyester dệt Jacquard bóng Diadora",
        "story": "Tới SEA Games 17 năm 1993, các cầu thủ đội tuyển Việt Nam mới có lần đầu được diện áo \"hãng\" từ Diadora - thương hiệu danh tiếng từ Ý - đồng thời là nhà tài trợ trang phục của đội tuyển Ý lúc bấy giờ"
      },
      {
        "id": "vn-adv-viet-nam-1993-home",
        "year": 1993,
        "title": "Vòng loại World Cup 1994 — Áo Sân nhà ĐTQG Việt Nam (Tự sản xuất)",
        "type": "Sân nhà",
        "tournament": "Vòng loại World Cup 1994",
        "brandName": "Tự sản xuất",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#E00000",
        "secondary": "#FFFFFF",
        "accent": "#F06C00",
        "shorts": "#E00000",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1993-home.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ / cổ chữ V thể thao cổ điển thập niên 1990s–2000s (Đỏ – Trắng – Cam)",
        "material": "Polyester dệt Jacquard bóng cổ điển (Tự sản xuất)",
        "story": "Mẫu áo xuất hiện tại các buổi chụp hình chuẩn bị trước thềm Vòng loại World Cup 1994"
      },
      {
        "id": "vn-adv-viet-nam-1993-1995-away",
        "year": 1993,
        "season": "1993-1994",
        "title": "SEA Games 1993 — Áo Sân khách ĐTQG Việt Nam (Diadora)",
        "type": "Sân khách",
        "tournament": "SEA Games 1993",
        "brandName": "Diadora",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#F5C400",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#F5C400",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1993-1995-away.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ dệt kim phối sọc vai cổ điển Diadora (Vàng – Trắng)",
        "material": "Polyester dệt Jacquard bóng Diadora",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 1993-1994 của Đội tuyển Quốc gia Việt Nam do hãng Diadora tài trợ trang phục, sử dụng tại chiến dịch SEA Games 1993. Phối màu chủ đạo: Vàng – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1993-away",
        "year": 1993,
        "title": "Vòng loại World Cup 1994 — Áo Sân khách ĐTQG Việt Nam (Umbro)",
        "type": "Sân khách",
        "tournament": "Vòng loại World Cup 1994",
        "brandName": "Umbro",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFEA05",
        "secondary": "#DA251D",
        "accent": "#FFD700",
        "shorts": "#FFEA05",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1993-away.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ polo dệt kim cổ điển Umbro (Vàng)",
        "material": "Polyester Umbro dệt Jacquard bóng đặc trưng",
        "story": "Mẫu áo duy nhất của Việt Nam tới từ Umbro, nhiều khả năng Liên đoàn tự cung, được sử dụng phần lớn tại Vòng loại World Cup 1994"
      },
      {
        "id": "vn-adv-viet-nam-1991-1992-home",
        "year": 1991,
        "season": "1991-1992",
        "title": "1991-1992 — Áo Sân nhà ĐTQG Việt Nam (Tự sản xuất)",
        "type": "Sân nhà",
        "tournament": "SEA Games 16 tại Manila 1991 (Lần đầu ĐTQG Việt Nam thống nhất dự SEA Games)",
        "brandName": "Tự sản xuất",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1991-1992-home.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V viền trắng bản dày • Sọc vai và bo tay trắng, in chữ COLUSA MILIKET vàng giữa ngực",
        "material": "Polyester dệt thun cổ điển sản xuất trong nước đầu thập niên 1990",
        "story": "Chiếc áo đấu sân nhà đầu tiên trong lịch sử Đội tuyển Quốc gia Việt Nam thống nhất khi trở lại đấu trường khu vực tại SEA Games 16 năm 1991 (Manila, Philippines). Mang đậm dấu ấn mộc mạc của thuở sơ khai hội nhập: áo chưa có logo Liên đoàn hay Quốc kỳ trên ngực, mà in nổi bật tên nhà tài trợ Colusa – Miliket màu vàng cỡ lớn ngay chính giữa ngực áo."
      },
      {
        "id": "vn-adv-viet-nam-1991-1992-home-sea-games",
        "year": 1991,
        "season": "1991-1992",
        "title": "SEA Games 1991 — Áo Sân nhà ĐTQG Việt Nam (Tự sản xuất)",
        "type": "Sân nhà",
        "tournament": "SEA Games 1991",
        "brandName": "Tự sản xuất",
        "cut": "boxy",
        "specId": "vn-1998",
        "primary": "#C8102E",
        "secondary": "#FFFFFF",
        "accent": "#FFD700",
        "shorts": "#C8102E",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1991-1992-home-sea-games.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ / cổ chữ V thể thao cổ điển thập niên 1990s–2000s (Đỏ – Trắng)",
        "material": "Polyester dệt Jacquard bóng cổ điển (Tự sản xuất)",
        "story": "Mẫu áo thi đấu sân nhà giai đoạn 1991-1992 của Đội tuyển Quốc gia Việt Nam do đơn vị trong nước sản xuất, sử dụng tại chiến dịch SEA Games 1991. Phối màu chủ đạo: Đỏ – Trắng, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      },
      {
        "id": "vn-adv-viet-nam-1991-1992-away",
        "year": 1991,
        "season": "1991-1992",
        "title": "1991-1992 — Áo Sân khách ĐTQG Việt Nam (Tự sản xuất)",
        "type": "Sân khách",
        "tournament": "SEA Games 16 tại Manila 1991 (Lần đầu ĐTQG Việt Nam thống nhất dự SEA Games)",
        "brandName": "Tự sản xuất",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1991-1992-away.webp?v=20261231fix1",
        "collarLabel": "Cổ chữ V viền xanh dương • Mảng vai xanh dương trên nền trắng, in chữ COLUSA MILIKET xanh giữa ngực",
        "material": "Polyester dệt thun cổ điển sản xuất trong nước đầu thập niên 1990",
        "story": "Phiên bản sân khách đầu tiên của Đội tuyển Quốc gia Việt Nam thống nhất giai đoạn 1991–1992, sử dụng song song với mẫu áo đỏ trong hành trình trở lại đấu trường Đông Nam Á tại SEA Games 16 (Manila 1991). Trên nền trắng phối cổ tim và vai xanh dương, áo giữ nguyên dấu ấn lịch sử độc đáo với dòng chữ nhà tài trợ Colusa – Miliket màu xanh in giữa ngực thay vì Quốc kỳ hay logo VFF."
      },
      {
        "id": "vn-adv-viet-nam-1991-1992-away-sea-games",
        "year": 1991,
        "season": "1991-1992",
        "title": "SEA Games 1991 — Áo Sân khách ĐTQG Việt Nam (Tự sản xuất)",
        "type": "Sân khách",
        "tournament": "SEA Games 1991",
        "brandName": "Tự sản xuất",
        "cut": "boxy",
        "specId": "vn-2008-away",
        "primary": "#FFFFFF",
        "secondary": "#1F5FBF",
        "accent": "#FFD700",
        "shorts": "#FFFFFF",
        "realPhoto": "assets/kits/national/vietnam/viet-nam-1991-1992-away-sea-games.webp?v=20261231fix1",
        "collarLabel": "Cổ bẻ / cổ chữ V thể thao cổ điển thập niên 1990s–2000s (Trắng – Xanh dương)",
        "material": "Polyester dệt Jacquard bóng cổ điển (Tự sản xuất)",
        "story": "Mẫu áo thi đấu sân khách giai đoạn 1991-1992 của Đội tuyển Quốc gia Việt Nam do đơn vị trong nước sản xuất, sử dụng tại chiến dịch SEA Games 1991. Phối màu chủ đạo: Trắng – Xanh dương, nổi bật Quốc kỳ Đỏ Sao Vàng bên ngực trái."
      }
    ]
  },
  {
    id: 'brazil',
    name: 'Brazil',
    flag: '🇧🇷',
    confed: 'CONMEBOL',
    federationCode: 'CBF',
    federationName: "Liên đoàn Bóng đá Brazil • Confederação Brasileira de Futebol (CBF)",
    federationCrest: 'assets/nations/legacy-crests/brazil.webp',
    nickname: "Seleção Canarinho (Binh đoàn Vàng Xanh)",
    honors: '5× Vô địch World Cup (1958, 1962, 1970, 1994, 2002)',
    featured: true,
    desc: "Gia nhập FIFA năm 1923, từ chiếc áo trắng cổ xanh thời kỳ CBD năm 1950 đến sắc vàng Canarinho huyền thoại của Pelé, Romário và Ronaldo, huy hiệu chữ thập CBF cùng 5 ngôi sao xanh lá là đỉnh cao của bóng đá thế giới.",
    kits: [
      {
        id: 'br-1950',
        year: 1950,
        title: 'World Cup 1950 — Áo Trắng Cổ Xanh Dương Thời Kỳ CBD',
        type: 'Sân nhà gốc',
        tournament: 'World Cup 1950',
        brandName: 'Athleta',
        cut: 'boxy',
        specId: 'br-1950',
        primary: '#F5F2EB',
        secondary: '#1D4ED8',
        accent: '#15803D',
        shorts: '#1D4ED8',
        legendName: 'ZIZINHO',
        legendNumber: '8',
        realPhoto: 'assets/real-photos/br-1950.jpg',
        collarLabel: 'Cổ sơ mi xanh dương bản lớn, nẹp cúc dọc & bo tay xanh dương đính cúc',
        material: 'Cotton mộc truyền thống thập niên 1950',
        story: 'Chiếc áo nguyên bản lưu giữ trong bảo tàng năm 1950 mang sắc trắng ngà cotton, cổ sơ mi xanh dương to bản và huy hiệu CBD (tiền thân của CBF) trước khi Brazil chuyển sang màu áo vàng từ năm 1954.'
      },
      {
        id: 'br-1970',
        year: 1970,
        title: 'Mexico 1970 — Sắc Vàng Cổ Tròn Xanh Của Vua Bóng Đá Pelé',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1970',
        brandName: 'Athleta',
        cut: 'boxy',
        specId: 'br-1970',
        primary: '#FACC15',
        secondary: '#047857',
        accent: '#1D4ED8',
        shorts: '#1D4ED8',
        legendName: 'PELE',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/br-1970-shirt.jpg',
        collarLabel: 'Cổ tròn bo thun xanh lá đậm, viền ống tay xanh lá & khiên CBD 3 sao xanh lá',
        material: 'Cotton mịn nhẹ tối ưu nắng nóng Mexico',
        story: 'Tuyệt tác tối giản vĩ đại nhất lịch sử World Cup: thân áo vàng rực không một logo quảng cáo, nổi bật viền cổ tròn xanh lá, bo tay xanh lá và huy hiệu CBD đính 3 ngôi sao xanh lá trên ngực trái.'
      },
      {
        id: 'br-1994',
        year: 1994,
        title: 'USA 1994 — Ba Khiên CBF Cam Vàng Xếp Chéo Của Romário',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1994',
        brandName: 'Umbro',
        cut: 'boxy',
        specId: 'br-1994',
        primary: '#FDE047',
        secondary: '#14532D',
        accent: '#EA580C',
        shorts: '#1D4ED8',
        legendName: 'ROMARIO',
        legendNumber: '11',
        realPhoto: 'assets/real-photos/br-1994.png',
        collarLabel: 'Cổ Polo xanh lá đậm kẻ sọc vàng kèm đáp chữ V xanh lá & 3 khiên CBF cam vàng lớn xếp chéo',
        material: 'Polyester Umbro dệt Jacquard bóng',
        story: 'Mẫu áo Umbro năm 1994 sở hữu 3 hình khiên CBF lớn màu vàng cam in xếp tầng chéo từ ngực phải xuống hông trái, dòng chữ UMBRO xanh lá bên phải và huy hiệu CBF 4 sao nơi ngực trái.'
      },
      {
        id: 'br-2002',
        year: 2002,
        title: 'Yokohama 2002 — Phối Xanh Lá Khí Động Học Của Ronaldo',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 2002',
        brandName: 'Nike',
        cut: 'athletic',
        specId: 'br-2002',
        primary: '#FFE11F',
        secondary: '#15803D',
        accent: '#1E3A8A',
        shorts: '#1E3A8A',
        legendName: 'RONALDO',
        legendNumber: '9',
        realPhoto: 'assets/real-photos/br-2002.png',
        collarLabel: 'Cổ tròn vàng kẹp 2 mảng tam giác xanh lá ở vai, sọc xanh dọc tay & dải xanh vát cong dưới nách',
        material: 'Nike Cool Motion 2 lớp lưới siêu thoáng',
        story: 'Thiết kế kinh điển của Nike tại World Cup 2002 với hai mảng tam giác xanh lá áp sát chân cổ, đường xanh dọc ống tay và hai dải xanh lá lớn thuôn nhọn từ nách xuống hông.'
      }
    ]
  },
  {
    id: 'argentina',
    name: 'Argentina',
    flag: '🇦🇷',
    confed: 'CONMEBOL',
    federationCode: 'AFA',
    federationName: "Hiệp hội Bóng đá Argentina • Asociación del Fútbol Argentino (AFA)",
    federationCrest: 'assets/nations/legacy-crests/argentina_color.webp',
    nickname: "La Albiceleste (Đoàn quân Xanh – Trắng)",
    honors: '3× Vô địch World Cup (1978, 1986, 2022) • 16× Copa América',
    featured: true,
    desc: "Gia nhập FIFA năm 1912, những sọc dọc xanh da trời và trắng Albiceleste cùng huy hiệu vòng nguyệt quế vàng AFA với 3 ngôi sao vô địch đã chứng kiến Kempes, Maradona và Messi bước vào ngôi đền bất tử.",
    kits: [
      {
        id: 'ar-1978',
        year: 1978,
        title: 'World Cup 1978 — Sọc Xanh Cổ Tròn Trắng Bo Tay Rộng',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1978',
        brandName: 'Adidas Originals',
        cut: 'boxy',
        specId: 'ar-1978',
        primary: '#60A5FA',
        secondary: '#FFFFFF',
        accent: '#111827',
        shorts: '#111827',
        legendName: 'KEMPES',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/ar-1978-shirt.jpg',
        collarLabel: 'Cổ tròn trắng & bo ống tay trắng bản rộng, logo Trefoil đen & khiên vàng AFA viền đen',
        material: 'Cotton pha polyamide dệt bóng nhẹ',
        story: 'Phiên bản vô địch năm 1978 có sọc trắng nằm chính giữa ngực kèm hai sọc xanh da trời mỗi bên, bo ống tay trắng bản to cổ điển và tấm khiên vàng chữ AFA viền đen chưa đính sao.'
      },
      {
        id: 'ar-1986',
        year: 1986,
        title: 'Mexico 1986 — Áo Sọc Le Coq Sportif Của Diego Maradona',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1986',
        brandName: 'Le Coq Sportif',
        cut: 'boxy',
        specId: 'ar-1986',
        primary: '#5BA4CF',
        secondary: '#FFFFFF',
        accent: '#1E3A8A',
        shorts: '#111827',
        legendName: 'MARADONA',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/ar-1986.png',
        collarLabel: 'Cổ tròn trắng mảnh, ống tay sọc không bo & logo tam giác Le Coq Sportif bên ngực phải',
        material: 'Vải đục lỗ thoáng khí Air-Tech của Le Coq Sportif',
        story: 'Khác với bản 1978, mẫu Le Coq Sportif năm 1986 bỏ phần bo trắng ở ống tay để các sọc xanh-trắng chảy thẳng tới gấu tay, đặt logo gà trống trong tam giác đen bên phải và khiên AFA nền xanh đậm bên trái.'
      },
      {
        id: 'ar-1994',
        year: 1994,
        title: 'USA 1994 — Áo Sân Nhà Sọc Xanh Thiên Thanh Cổ Polo Adidas',
        type: 'Sân nhà',
        tournament: 'World Cup 1994',
        brandName: 'Adidas',
        cut: 'boxy',
        specId: 'ar-1994',
        primary: '#75AADB',
        secondary: '#FFFFFF',
        accent: '#0F172A',
        shorts: '#0F172A',
        legendName: 'MARADONA',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/ar-1994-shirt.jpg',
        collarLabel: 'Cổ bẻ Polo trắng, sọc dọc xanh thiên thanh – trắng in chìm họa tiết & dòng chữ adidas giữa ngực',
        material: 'Polyester Jacquard in chìm họa tiết Adidas thập niên 90',
        story: 'Mẫu áo đấu sân nhà kinh điển của Argentina tại World Cup 1994 trên đất Mỹ: thiết kế sọc dọc xanh thiên thanh – trắng truyền thống với cổ bẻ Polo trắng, chữ adidas đặt chính giữa ngực và huy hiệu AFA bên ngực trái.'
      },
      {
        id: 'ar-2022',
        year: 2022,
        title: 'Qatar 2022 — Ba Sọc Đen Cầu Vai & Đỉnh Vinh Quang Messi',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 2022',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'ar-2022',
        primary: '#6CB4EE',
        secondary: '#FFFFFF',
        accent: '#111827',
        shorts: '#111827',
        legendName: 'MESSI',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/ar-2022-shirt.png',
        collarLabel: 'Cổ tròn đen, bo tay đen, 3 sọc đen trên vai trắng & huy hiệu vàng FIFA ở giữa ngực',
        material: 'Adidas HEAT.RDY sợi tái chế đại dương',
        story: 'Thiết kế mặt trước gồm 3 sọc xanh da trời có vân chuyển sắc nhẹ, kết hợp sắc đen mạnh mẽ ở cổ áo, gấu tay và 3 sọc cầu vai, chính giữa ngực gắn huy hiệu vàng nhà vô địch thế giới bên cạnh khiên AFA 3 sao.'
      }
    ]
  },
  {
    id: 'germany',
    name: 'Đức',
    flag: '🇩🇪',
    confed: 'UEFA',
    federationCode: 'DFB',
    federationName: "Liên đoàn Bóng đá Đức • Deutscher Fußball-Bund (DFB)",
    federationCrest: 'assets/nations/legacy-crests/germany.webp',
    nickname: "Die Mannschaft (Cỗ xe tăng Đức)",
    honors: '4× Vô địch World Cup (1954, 1974, 1990, 2014) • 3× EURO',
    featured: true,
    desc: "Gia nhập FIFA năm 1904, huy hiệu tròn Đại bàng đen Bundesadler của DFB trên nền áo trắng truyền thống cùng 4 ngôi sao vô địch World Cup luôn tạo nên những thiết kế đồ họa tam sắc Đen – Đỏ – Vàng mang tính biểu tượng toàn cầu.",
    kits: [
      {
        id: 'de-1954',
        year: 1954,
        title: 'Bern 1954 — Sơ Mi Trắng Dây Rút Cổ Phép Màu Thành Bern',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1954',
        brandName: 'Cotton truyền thống',
        cut: 'boxy',
        specId: 'de-1954',
        primary: '#F8FAFC',
        secondary: '#FFFFFF',
        accent: '#111827',
        shorts: '#111827',
        legendName: 'WALTER',
        legendNumber: '16',
        realPhoto: 'assets/kits/national/champions/GER-1954.jpg',
        collarLabel: 'Cổ bẻ sơ mi trắng cùng dây bông đan chéo trước ngực & huy hiệu đại bàng DFB tròn',
        material: 'Cotton dệt dày truyền thống',
        story: 'Chiếc áo trắng mộc mạc với dây luồn đan chữ X nơi cổ áo đã cùng đội trưởng Fritz Walter ngược dòng đánh bại Hungary 3-2 để mang về ngôi vô địch thế giới đầu tiên cho nước Đức.'
      },
      {
        id: 'de-1990',
        year: 1990,
        title: 'Italia 1990 — Dải Băng Tam Sắc Gấp Khúc Bất Tử',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1990',
        brandName: 'Adidas Originals',
        cut: 'boxy',
        specId: 'de-1990',
        primary: '#FFFFFF',
        secondary: '#DD0000',
        accent: '#FFCE00',
        shorts: '#111827',
        legendName: 'MATTHAUS',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/de-1990.png',
        collarLabel: 'Cổ tròn trắng, 3 sọc đen vai & dải Đen-Đỏ-Vàng lao xuống nhọn bên phải rồi vắt ngang ngực lên vai trái',
        material: 'Polyester dệt vân chìm Adidas 1988–1990',
        story: 'Thiết kế mang tính biểu tượng năm 1990 với dải băng tam sắc Đen – Đỏ – Vàng bắt đầu ngang từ tay phải người mặc, lao chéo xuống tạo đỉnh nhọn ngay dưới logo Trefoil đen, rồi bẻ ngang qua bụng ngực ngay dưới vòng tròn đại bàng DFB trước khi vút lên tay trái.'
      },
      {
        id: 'de-1994',
        year: 1994,
        title: 'USA 1994 — Đôi Cánh Kim Cương Vàng Đỏ Đen Rực Lửa',
        type: 'Sân nhà',
        tournament: 'World Cup 1994',
        brandName: 'Adidas',
        cut: 'boxy',
        specId: 'de-1994',
        primary: '#FFFFFF',
        secondary: '#DD0000',
        accent: '#FACC15',
        shorts: '#111827',
        legendName: 'KLINSMANN',
        legendNumber: '18',
        realPhoto: 'assets/real-photos/de-1994-shirt.jpg',
        collarLabel: 'Cổ V đen viền đỏ-vàng & mảng lưới hình thoi Vàng-Đỏ-Đen phủ kín toàn bộ vai và ngực trên',
        material: 'Polyester dệt nổi Jacquard thập niên 90',
        story: 'Thiết kế táo bạo bậc nhất lịch sử Adidas khi biến toàn bộ phần cầu vai và ngực trên thành đôi cánh đại bàng ghép từ hàng chục khối hình thoi Vàng - Đỏ - Đen chuyển hạt.'
      },
      {
        id: 'de-2014',
        year: 2014,
        title: 'Maracanã 2014 — Mũi Giáo Đỏ Ba Tầng & Ngôi Vương Thứ Tư',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 2014',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'de-2014',
        primary: '#FFFFFF',
        secondary: '#991B1B',
        accent: '#111827',
        shorts: '#FFFFFF',
        legendName: 'GOTZE',
        legendNumber: '19',
        realPhoto: 'assets/real-photos/de-2014-shirt.jpg',
        collarLabel: 'Cổ V đen viền đỏ, bo tay đen-đỏ & dải chữ V đỏ chuyển sắc kèm đường kẻ bạc và viền vàng kim',
        material: 'Adidas Adizero siêu nhẹ',
        story: 'Mặt trước nổi bật khối chữ V chuyển từ đỏ đen sang đỏ tươi, viền dưới mạ vàng đồng và viền trên kẻ sọc mảnh xám bạc, logo Adidas trắng bên phải và đại bàng DFB đen-bạc bên trái.'
      }
    ]
  },
  {
    id: 'france',
    name: 'Pháp',
    flag: '🇫🇷',
    confed: 'UEFA',
    federationCode: 'FFF',
    federationName: "Liên đoàn Bóng đá Pháp • Fédération Française de Football (FFF)",
    federationCrest: 'assets/nations/legacy-crests/france.webp',
    nickname: "Les Bleus (Đoàn quân Áo Lam)",
    honors: '2× Vô địch World Cup (1998, 2018) • 2× EURO (1984, 2000)',
    featured: true,
    desc: "Gia nhập FIFA năm 1904, chú gà trống Gaulois của FFF trên nền xanh lam thanh lịch gắn liền với hai ngôi sao vô địch World Cup (1998, 2018) cùng di sản thiết kế dải đỏ – trắng kinh điển thời Platini và Zidane.",
    kits: [
      {
        id: 'fr-1984',
        year: 1984,
        title: 'EURO 1984 — Dải Đỏ Trên & Ba Vạch Trắng Dưới Của Platini',
        type: 'Sân nhà',
        tournament: 'Vô địch EURO 1984',
        brandName: 'Adidas Originals',
        cut: 'boxy',
        specId: 'fr-1984',
        primary: '#1E40AF',
        secondary: '#DC2626',
        accent: '#FFFFFF',
        shorts: '#FFFFFF',
        legendName: 'PLATINI',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/fr-1984-shirt.png',
        collarLabel: 'Cổ bẻ V màu xanh đồng màu thân, 1 dải đỏ lớn đè dưới logo Trefoil/FFF & 3 kẻ ngang trắng bên dưới',
        material: 'Polyester Adidas bóng nhẹ',
        story: 'Bố cục chuẩn xác của Pháp 1984: cổ bẻ xẻ chữ V màu xanh cùng màu áo, một dải ngang màu đỏ to bản chạy ngang ngực (nơi đặt Trefoil trắng và Gà trống vàng F.F.F. ngay trên dải đỏ) và 3 sọc ngang trắng mảnh nằm phía dưới.'
      },
      {
        id: 'fr-1998',
        year: 1998,
        title: 'France 1998 — Cổ Trắng Viền Đỏ & Hào Quang Zidane',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1998',
        brandName: 'Adidas',
        cut: 'boxy',
        specId: 'fr-1998',
        primary: '#1D4ED8',
        secondary: '#EF4444',
        accent: '#FFFFFF',
        shorts: '#FFFFFF',
        legendName: 'ZIDANE',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/fr-1998.png',
        collarLabel: 'Cổ bẻ V trắng kẻ chỉ xanh-đỏ, bo tay trắng dày sọc đỏ, logo adidas giữa ngực, 1 dải đỏ trên + 3 sọc trắng dưới',
        material: 'Polyester Adidas dệt dày phom rộng',
        story: 'Tái hiện từ mẫu 1984 nhưng nâng cấp cổ bẻ chữ V trắng viền đỏ-xanh, bo ống tay trắng bản rộng kẻ chỉ đỏ, logo adidas đặt chính giữa dưới cổ áo, bên dưới là 1 dải đỏ lớn trên cùng và 3 đường kẻ trắng song song.'
      },
      {
        id: 'fr-2006',
        year: 2006,
        title: 'World Cup 2006 — Áo Trắng Sọc Nơ Xanh Đỏ Teamgeist',
        type: 'Sân khách (Chung kết)',
        tournament: 'Á quân World Cup 2006',
        brandName: 'Adidas',
        cut: 'athletic',
        specId: 'fr-2006',
        primary: '#F8FAFC',
        secondary: '#1D4ED8',
        accent: '#DC2626',
        shorts: '#FFFFFF',
        legendName: 'ZIDANE',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/fr-2006-shirt.jpg',
        collarLabel: 'Viền cổ & hai đường lượn sườn màu đỏ, logo adidas giữa ngực & dải sọc mảnh hình cánh nơ Xanh - Đỏ ngang ngực',
        material: 'Adidas Formotion / Teamgeist cắt lượn cong',
        story: 'Mẫu áo trắng Zidane mặc ở tứ kết, bán kết và chung kết 2006 có hai đường cong đỏ chạy dọc từ ngực xuống gấu áo, nối giữa là dải sọc dọc siêu mảnh tạo hình cánh nơ nửa xanh dương - nửa đỏ.'
      },
      {
        id: 'fr-2018',
        year: 2018,
        title: 'Moscow 2018 — Xanh Đêm Midnight Cài Cúc Của Mbappé',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 2018',
        brandName: 'Nike',
        cut: 'raglan',
        specId: 'fr-2018',
        primary: '#172038',
        secondary: '#2563EB',
        accent: '#FFFFFF',
        shorts: '#FFFFFF',
        legendName: 'MBAPPE',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/fr-2018f-shirt.jpg',
        collarLabel: 'Thân xanh tím than sẫm cài 1 cúc cổ, băng cờ Pháp nhỏ trong cổ & hai tay raglan dệt sợi xanh biển sáng',
        material: 'Nike VaporKnit dệt vân sóng tốc độ trên ống tay',
        story: 'Tông xanh navy cực trầm tương phản với hai cánh tay raglan dệt vân sợi xanh lam tươi sáng, đi cùng huy hiệu Gà trống trắng bạc và 2 ngôi sao vô địch thế giới.'
      }
    ]
  },
  {
    id: 'italy',
    name: 'Ý',
    flag: '🇮🇹',
    confed: 'UEFA',
    federationCode: 'FIGC',
    federationName: "Liên đoàn Bóng đá Ý • Federazione Italiana Giuoco Calcio (FIGC)",
    federationCrest: 'assets/nations/legacy-crests/italy.webp',
    nickname: "Gli Azzurri (Đoàn quân Thiên thanh)",
    honors: '4× Vô địch World Cup (1934, 1938, 1982, 2006) • 2× EURO',
    featured: false,
    desc: "Gia nhập FIFA năm 1905, sắc xanh Azzurri Hoàng gia Savoy kết hợp tấm khiên quốc kỳ Scudetto Tricolore 4 sao vàng của FIGC mang vẻ đẹp tinh tế chuẩn mực thời trang Ý qua bốn lần đăng quang World Cup.",
    kits: [
      {
        id: 'it-1982',
        year: 1982,
        title: 'España 1982 — Xanh Thiên Thanh Thuần Khiết Của Paolo Rossi',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1982',
        brandName: 'Le Coq Sportif',
        cut: 'boxy',
        specId: 'it-1982',
        primary: '#1D4ED8',
        secondary: '#16A34A',
        accent: '#DC2626',
        shorts: '#FFFFFF',
        legendName: 'ROSSI',
        legendNumber: '20',
        realPhoto: 'assets/real-photos/it-1982-shirt.jpg',
        collarLabel: 'Xanh thiên thanh trơn tối giản tuyệt đối cùng tấm khiên ITALIA tam sắc viền vàng bên ngực trái',
        material: 'Cotton pha sợi mịn truyền thống Ý',
        story: 'Do quy định khắt khe của FIGC thập niên 80 không cho phép hiện logo hãng lên ngực áo, mẫu áo vô địch năm 1982 mang vẻ đẹp thuần khiết tuyệt đối với duy nhất tấm khiên quốc kỳ ITALIA trên ngực trái.'
      },
      {
        id: 'it-1994',
        year: 1994,
        title: 'USA 1994 — Viền Tam Giác Tam Sắc Diadora Của Baggio',
        type: 'Sân nhà',
        tournament: 'Á quân World Cup 1994',
        brandName: 'Diadora',
        cut: 'boxy',
        specId: 'it-1994',
        primary: '#1E40AF',
        secondary: '#16A34A',
        accent: '#DC2626',
        shorts: '#FFFFFF',
        legendName: 'R. BAGGIO',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/it-1994.png',
        collarLabel: 'Cổ Polo xanh & gấu tay áo dệt chuỗi tam giác Xanh lá - Trắng - Đỏ kèm huy hiệu FIGC chữ b 3 sao',
        material: 'Diadora Jacquard dệt chìm họa tiết tròn-vuông toàn thân',
        story: 'Chiếc áo gắn liền với Roberto Baggio có phần rìa cổ bẻ và viền ống tay điểm chuỗi hoa văn tam giác 3 màu cờ Ý cực kỳ tinh xảo cùng huy hiệu FIGC dáng chữ "b" đặc trưng của thập niên 90.'
      },
      {
        id: 'it-2006',
        year: 2006,
        title: 'Berlin 2006 — Huy Hiệu Đặt Giữa Ngực & Ngôi Sao Thứ Tư',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 2006',
        brandName: 'Puma',
        cut: 'raglan',
        specId: 'it-2006',
        primary: '#1D4ED8',
        secondary: '#0F172A',
        accent: '#EAB308',
        shorts: '#1D4ED8',
        legendName: 'CANNAVARO',
        legendNumber: '5',
        realPhoto: 'assets/real-photos/it-2006.png',
        collarLabel: 'Cổ tròn xanh, hai mảng vòm xanh đen đậm dưới nách & khiên ITALIA + báo vàng Puma đặt thẳng hàng giữa ngực',
        material: 'Puma USP lưới vi mô ôm dáng',
        story: 'Điểm nhận diện độc nhất trên chiếc áo vô địch World Cup 2006: tấm khiên ITALIA và chú báo vàng Puma đều nằm chính giữa ngực áo, kết hợp hai mảng xanh đen sẫm uốn cong hai bên nách.'
      }
    ]
  },
  {
    id: 'england',
    name: 'Anh',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    confed: 'UEFA',
    federationCode: 'The FA',
    federationName: "Hiệp hội Bóng đá Anh • The Football Association (The FA)",
    federationCrest: 'assets/nations/legacy-crests/england.webp',
    nickname: "The Three Lions (Tam Sư)",
    honors: '1× Vô địch World Cup (1966)',
    featured: false,
    desc: "Gia nhập FIFA năm 1905, huy hiệu Ba chú sư tử xanh và mười bông hồng Tudor đỏ của The FA hiện diện xuyên suốt từ chiếc áo đỏ bất tử tại Wembley 1966 tới kỷ nguyên Umbro kinh điển thập niên 90.",
    kits: [
      {
        id: 'en-1966',
        year: 1966,
        title: 'Wembley 1966 — Áo Đỏ Chung Kết Huyền Thoại Của Bobby Moore',
        type: 'Sân khách (Chung kết)',
        tournament: 'Vô địch World Cup 1966',
        brandName: 'Umbro',
        cut: 'boxy',
        specId: 'en-1966',
        primary: '#DC2626',
        secondary: '#DC2626',
        accent: '#FFFFFF',
        shorts: '#FFFFFF',
        legendName: 'MOORE',
        legendNumber: '6',
        realPhoto: 'assets/real-photos/en-1966-shirt.jpg',
        collarLabel: 'Áo thun đỏ cổ tròn đồng màu tối giản với tấm khiên trắng thêu 3 chú sư tử bên ngực trái',
        material: 'Cotton dệt kim Umbro cổ điển',
        story: 'Chiếc áo duy nhất đưa đội tuyển Anh lên đỉnh thế giới năm 1966: sắc đỏ tươi liền mạch từ cổ tới tay áo và huy hiệu khiên trắng Tam Sư nổi bật bên ngực trái.'
      },
      {
        id: 'en-1990',
        year: 1990,
        title: 'Italia 1990 — Cổ Navy Kẻ Sọc & Bo Tay Kim Cương Umbro',
        type: 'Sân nhà',
        tournament: 'Hạng tư World Cup 1990',
        brandName: 'Umbro',
        cut: 'boxy',
        specId: 'en-1990',
        primary: '#F8FAFC',
        secondary: '#1E3A8A',
        accent: '#DC2626',
        shorts: '#1E3A8A',
        legendName: 'GASCOIGNE',
        legendNumber: '19',
        realPhoto: 'assets/real-photos/en-1990-shirt.png',
        collarLabel: 'Cổ Polo xanh navy viền vạch trắng kèm đáp V kẻ sọc & bo ống tay dệt chuỗi thoi Umbro xanh đen',
        material: 'Polyester Umbro dệt chìm vân thoi chéo toàn thân',
        story: 'Mẫu áo biểu tượng của mùa hè Italia 90 với cổ bẻ xanh tím than, miếng đáp chữ V kẻ sọc mảnh dưới cổ và dải băng kim cương Umbro chạy viền quanh hai cửa tay áo.'
      },
      {
        id: 'en-1998',
        year: 1998,
        title: 'France 1998 — Huy Hiệu Đặt Giữa Ngực & Nẹp Cổ Đỏ Navy',
        type: 'Sân nhà',
        tournament: 'World Cup 1998',
        brandName: 'Umbro',
        cut: 'boxy',
        specId: 'en-1998',
        primary: '#FFFFFF',
        secondary: '#0F172A',
        accent: '#B91C1C',
        shorts: '#0F172A',
        legendName: 'BECKHAM',
        legendNumber: '7',
        realPhoto: 'assets/real-photos/en-1998-shirt.jpg',
        collarLabel: 'Cổ bẻ xanh đen với nẹp khuy nửa đỏ - nửa đen, chữ UMBRO & khiên Tam Sư đặt chính giữa ngực, hai sườn phối đỏ',
        material: 'Vải dệt sọc gân dọc Umbro 1998',
        story: 'Thiết kế đối xứng độc đáo năm 1998 đặt cả chữ UMBRO lẫn tấm khiên Tam Sư thẳng hàng ngay chính giữa ngực dưới nẹp cổ hai màu đỏ - đen, hai bên sườn ôm bởi hai mảng cong màu đỏ thẫm.'
      }
    ]
  },
  {
    id: 'netherlands',
    name: 'Hà Lan',
    flag: '🇳🇱',
    confed: 'UEFA',
    federationCode: 'KNVB',
    federationName: "Hiệp hội Bóng đá Hoàng gia Hà Lan • Koninklijke Nederlandse Voetbalbond (KNVB)",
    federationCrest: 'assets/nations/legacy-crests/netherlands.webp',
    nickname: "Oranje (Cơn lốc màu da cam)",
    honors: 'Vô địch EURO 1988 • 3× Á quân World Cup (1974, 1978, 2010)',
    featured: true,
    desc: "Gia nhập FIFA năm 1904, chú sư tử vương miện KNVB trên nền cam rực rỡ gắn liền với Bóng đá Tổng lực của Johan Cruyff năm 1974 và kiệt tác đồ họa kỷ hà vô địch EURO 1988.",
    kits: [
      {
        id: 'nl-1974',
        year: 1974,
        title: 'World Cup 1974 — Áo Cam Cổ V Hai Sọc Đen Của Johan Cruyff',
        type: 'Sân nhà',
        tournament: 'Á quân World Cup 1974',
        brandName: 'Custom 2-Stripes',
        cut: 'boxy',
        specId: 'nl-1974',
        primary: '#FF6B00',
        secondary: '#111827',
        accent: '#FFFFFF',
        shorts: '#FFFFFF',
        legendName: 'CRUYFF',
        legendNumber: '14',
        realPhoto: 'assets/real-photos/nl-1974-real.jpg',
        collarLabel: 'Cổ tim màu cam đồng màu thân áo, đúng 2 sọc đen dọc vai-tay & Sư tử đen lớn bên ngực trái',
        material: 'Cotton pha sợi tổng hợp co giãn',
        story: 'Thiết kế huyền thoại năm 1974 sở hữu cổ chữ V màu cam đồng bộ với thân áo, trên vai và ống tay của riêng đội trưởng Cruyff chỉ chạy đúng 2 sọc đen thay vì 3 sọc, cùng Sư tử đen thêu lớn bên ngực trái.'
      },
      {
        id: 'nl-1988',
        year: 1988,
        title: 'EURO 1988 — Cột Mũi Tên Chevron Chuyển Sắc Huyền Thoại',
        type: 'Sân nhà',
        tournament: 'Vô địch EURO 1988',
        brandName: 'Adidas Originals',
        cut: 'boxy',
        specId: 'nl-1988',
        primary: '#F97316',
        secondary: '#FFFFFF',
        accent: '#111827',
        shorts: '#FFFFFF',
        legendName: 'VAN BASTEN',
        legendNumber: '12',
        realPhoto: 'assets/real-photos/nl-1988-real.jpg',
        collarLabel: 'Cổ V trắng vạt chéo viền trong cam, 3 sọc trắng dọc vai-tay, Trefoil đen & Sư tử KNVB đen trên nền chevron 3D',
        material: 'Polyester in chuyển nhiệt hoa văn kỷ hà chấm hạt',
        story: 'Một trong những chiếc áo đắt giá nhất hành tinh: các cột hình khối mũi tên hướng lên chuyển độ từ cam sang trắng chấm hạt tạo chiều sâu 3D, cổ V trắng viền cam và cả logo Trefoil lẫn Sư tử KNVB đều in màu đen sắc nét.'
      },
      {
        id: 'nl-2014',
        year: 2014,
        title: 'Brazil 2014 — Xanh Biển Chuyển Sắc Chữ V Của Van Persie',
        type: 'Sân khách',
        tournament: 'Hạng ba World Cup 2014',
        brandName: 'Nike',
        cut: 'raglan',
        specId: 'nl-2014',
        primary: '#1E3A8A',
        secondary: '#2563EB',
        accent: '#FF6B00',
        shorts: '#172554',
        legendName: 'VAN PERSIE',
        legendNumber: '9',
        realPhoto: 'assets/real-photos/nl-2014-real.jpg',
        collarLabel: 'Cổ V xanh dương, dải chữ V chuyển sắc từ xanh sáng trên ngực xuống tím than đậm ở gấu & khiên Sư tử cam lớn',
        material: 'Nike Dri-FIT lưới thoáng khí',
        story: 'Các dải ô chữ V lớn đan từ xanh lam sáng ở vai tối dần xuống xanh đen ở vạt dưới làm nền cho dấu Swoosh và tấm khiên Sư tử KNVB màu cam rực cháy trong trận thắng Tây Ban Nha 5-1.'
      }
    ]
  },
  {
    id: 'spain',
    name: 'Tây Ban Nha',
    flag: '🇪🇸',
    confed: 'UEFA',
    federationCode: 'RFEF',
    federationName: "Liên đoàn Bóng đá Hoàng gia Tây Ban Nha • Real Federación Española de Fútbol (RFEF)",
    federationCrest: 'assets/nations/legacy-crests/spain.webp',
    nickname: "La Roja (Đoàn quân Áo đỏ)",
    honors: '2× Vô địch World Cup (2010, 2026) • 4× Kỷ lục EURO (1964, 2008, 2012, 2024)',
    featured: true,
    desc: "Gia nhập FIFA năm 1904, Quốc huy Hoàng gia RFEF 2 sao vàng (cập nhật 12/2026) kết hợp sắc đỏ La Roja rực rỡ — chứng nhân cho thời đại Tiki-Taka 2010, chức vô địch toàn thắng EURO 2024 và ngôi vương World Cup 2026.",
    kits: [
      {
        id: 'es-1994',
        year: 1994,
        title: 'USA 1994 — Lưới Kim Cương Vàng Xanh Đen Dọc Sườn Phải',
        type: 'Sân nhà',
        tournament: 'World Cup 1994',
        brandName: 'Adidas',
        cut: 'boxy',
        specId: 'es-1994',
        primary: '#CE1126',
        secondary: '#EAB308',
        accent: '#0F172A',
        shorts: '#1E3A8A',
        legendName: 'HIERRO',
        legendNumber: '6',
        realPhoto: 'assets/real-photos/es-1994-shirt.jpg',
        collarLabel: 'Cổ Polo xanh đen viền sọc đỏ-vàng, chữ adidas trắng giữa ngực & 3 dãy thoi Đen-Vàng chạy suốt sườn phải',
        material: 'Polyester dệt sọc chìm thập niên 90',
        story: 'Cùng khuôn mẫu thiết kế 1994 với áo khách Argentina: ba dãy hình thoi màu xanh đen và vàng đồng đan khít từ vai phải thẳng xuống gấu áo, chữ adidas trắng nằm chính giữa ngực.'
      },
      {
        id: 'es-2010',
        year: 2010,
        title: 'Nam Phi 2010 — Sọc Vai & Gấu Tay Vàng Xanh Của Iniesta',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 2010',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'es-2010',
        primary: '#C8102E',
        secondary: '#FACC15',
        accent: '#1D4ED8',
        shorts: '#1E3A8A',
        legendName: 'INIESTA',
        legendNumber: '6',
        realPhoto: 'assets/real-photos/es-2010.png',
        collarLabel: 'Cổ V đỏ điểm sọc xanh dương, logo adidas vàng giữa ngực, 3 sọc vàng trên vai & 3 vạch vàng + viền xanh ở gấu tay',
        material: 'Adidas ClimaCool / TechFit',
        story: 'Thiết kế vô địch World Cup 2010 nổi bật khi ngoài 3 sọc vàng trên cầu vai, phần cuối hai ống tay còn có thêm 3 vạch sọc vàng ngắn kèm gấu tay xanh dương và logo Adidas vàng đặt chính giữa ngực.'
      },
      {
        id: 'es-2024',
        year: 2024,
        title: 'EURO 2024 — Sắc Đỏ Cẩm Chướng Phối Sườn Vàng Của Yamal',
        type: 'Sân nhà',
        tournament: 'Vô địch EURO 2024',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'es-2024',
        primary: '#D91A2A',
        secondary: '#FDE047',
        accent: '#991B1B',
        shorts: '#1D4ED8',
        legendName: 'YAMAL',
        legendNumber: '19',
        realPhoto: 'assets/real-photos/es-2024-shirt.png',
        collarLabel: 'Cổ tròn đỏ viền vàng hai bên, 3 sọc vàng cầu vai & hai mảng vàng vuốt dọc hông dưới',
        material: 'Adidas HEAT.RDY dệt vân sóng cát biển',
        story: 'Thiết kế hiện đại với vân sóng chìm trên nền đỏ rực, hai mảng vàng chạy vát dọc hai bên hông dưới và khiên RFEF 1 sao nổi bật trên ngực trái của nhà vô địch EURO 2024.'
      },
      {
        id: 'es-2026',
        year: 2026,
        title: 'World Cup 2026 — Ngôi Vương Ngôi Sao Thứ Hai Tại MetLife',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 2026',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'es-2026',
        primary: '#C8102E',
        secondary: '#FACC15',
        accent: '#0A1A4F',
        shorts: '#0A1A4F',
        legendName: 'FERRAN',
        legendNumber: '11',
        realPhoto: 'assets/kits/national/world/es-2026-3d.webp?v=20261230b1',
        collarLabel: 'Cổ tròn xanh navy viền vàng kim, 3 sọc vàng cầu vai, mảng tay xanh navy & khiên RFEF 2 sao vàng (2010, 2026)',
        material: 'Adidas CLIMACOOL+ (Authentic — cấu trúc nổi 3D tản nhiệt) / CLIMACOOL (Replica) · 100% polyester tái chế',
        story: 'Mẫu áo đấu lịch sử giúp La Roja đánh bại Argentina 1–0 sau hiệp phụ tại sân MetLife (Ferran Torres 106\') để đăng quang FIFA World Cup 2026, chính thức gắn ngôi sao vàng thứ 2 trên khiên RFEF.'
      }
    ]
  },
  {
    id: 'portugal',
    name: 'Bồ Đào Nha',
    flag: '🇵🇹',
    confed: 'UEFA',
    federationCode: 'FPF',
    federationName: "Liên đoàn Bóng đá Bồ Đào Nha • Federação Portuguesa de Futebol (FPF)",
    federationCrest: 'assets/nations/legacy-crests/portugal.webp',
    nickname: "A Seleção das Quinas (Đoàn quân Năm Tấm Khiên)",
    honors: 'Vô địch EURO 2016 • 2× Nations League (2019, 2025)',
    featured: false,
    desc: "Gia nhập FIFA năm 1923, tấm khiên chữ thập và 5 khiên xanh Quinas của FPF đồng hành cùng sắc đỏ bordeaux Bồ Đào Nha từ thời Eusébio 1966 đến chức vô địch EURO 2016 của kỷ nguyên Cristiano Ronaldo.",
    kits: [
      {
        id: 'pt-1966',
        year: 1966,
        title: 'England 1966 — Đỏ Rượu Vang Cổ Trắng Của Báo Đen Eusébio',
        type: 'Sân nhà',
        tournament: 'Hạng ba World Cup 1966',
        brandName: 'Cotton truyền thống',
        cut: 'boxy',
        specId: 'pt-1966',
        primary: '#881337',
        secondary: '#FFFFFF',
        accent: '#15803D',
        shorts: '#FFFFFF',
        legendName: 'EUSEBIO',
        legendNumber: '13',
        realPhoto: 'assets/kits/national/champions/POR-1966.jpg',
        collarLabel: 'Cổ tròn trắng mảnh & viền tay trắng trên nền đỏ rượu vang cổ điển',
        material: 'Cotton dệt kim thập niên 1960',
        story: 'Trang phục đỏ rượu vang cổ trắng chứng kiến Eusébio ghi 9 bàn thắng đoạt Chiếc giày vàng ngay lần đầu Bồ Đào Nha dự World Cup.'
      },
      {
        id: 'pt-2004',
        year: 2004,
        title: 'EURO 2004 — Cổ Xanh Lá & Viền Vàng Dọc Thân Total 90',
        type: 'Sân nhà',
        tournament: 'Á quân EURO 2004',
        brandName: 'Nike Total 90',
        cut: 'athletic',
        specId: 'pt-2004',
        primary: '#DC2626',
        secondary: '#15803D',
        accent: '#FACC15',
        shorts: '#15803D',
        legendName: 'RONALDO',
        legendNumber: '17',
        realPhoto: 'assets/real-photos/pt-2004-shirt.jpg',
        collarLabel: 'Cổ tròn xanh lá đậm, vạt xanh lá cửa tay & hai đường piping vàng chạy từ cổ dọc suốt xuống gấu áo',
        material: 'Nike Dri-FIT dệt ô chữ thập chìm toàn thân',
        story: 'Thiết kế sân nhà EURO 2004 nổi bật với cổ tròn màu xanh lá cây đậm, hai đường chỉ vàng chạy từ hai bên cổ vòng qua ngực rồi đổ thẳng xuống gấu áo trên nền vải đỏ dệt hoa văn chữ thập chìm.'
      },
      {
        id: 'pt-2016',
        year: 2016,
        title: 'Paris 2016 — Đỏ Tươi Tay Raglan Đỏ Rượu Sẫm Của CR7',
        type: 'Sân nhà',
        tournament: 'Vô địch EURO 2016',
        brandName: 'Nike',
        cut: 'raglan',
        specId: 'pt-2016',
        primary: '#CE1126',
        secondary: '#7F1D1D',
        accent: '#15803D',
        shorts: '#CE1126',
        legendName: 'RONALDO',
        legendNumber: '7',
        realPhoto: 'assets/real-photos/pt-2016.png',
        collarLabel: 'Cổ V đỏ điểm băng xanh lá hai bên vai, thân đỏ tươi & hai ống tay raglan dệt sợi đỏ mận sẫm',
        material: 'Nike AeroSwift siêu nhẹ dệt gân ngang trên ống tay',
        story: 'Chiếc áo lịch sử mang về danh hiệu lớn đầu tiên cho Bồ Đào Nha tại EURO 2016 với sự tương phản sang trọng giữa thân áo đỏ tươi và hai cánh tay raglan màu đỏ rượu vang sẫm.'
      }
    ]
  },
  {
    id: 'croatia',
    name: 'Croatia',
    flag: '🇭🇷',
    confed: 'UEFA',
    federationCode: 'HNS',
    federationName: "Liên đoàn Bóng đá Croatia • Hrvatski nogometni savez (HNS)",
    federationCrest: 'assets/nations/legacy-crests/croatia.webp',
    nickname: "Vatreni (Những chiến binh lửa)",
    honors: 'Á quân World Cup 2018 • Hạng ba World Cup 1998, 2022',
    featured: true,
    desc: "Gia nhập FIFA năm 1992, huy hiệu HNS viền vàng cùng họa tiết bàn cờ Đỏ – Trắng Šahovnica tạo nên bộ nhận diện độc nhất vô nhị cho Croatia từ hạng Ba World Cup 1998 tới chung kết 2018.",
    kits: [
      {
        id: 'hr-1998',
        year: 1998,
        title: 'France 1998 — Lá Cờ Caro Tung Bay Chéo Ngực Lotto',
        type: 'Sân nhà',
        tournament: 'Hạng ba World Cup 1998',
        brandName: 'Lotto',
        cut: 'boxy',
        specId: 'hr-1998',
        primary: '#FFFFFF',
        secondary: '#DC2626',
        accent: '#1D4ED8',
        shorts: '#FFFFFF',
        legendName: 'SUKER',
        legendNumber: '9',
        realPhoto: 'assets/real-photos/hr-1998.png',
        collarLabel: 'Cổ bẻ V trắng kẻ sọc xanh-đỏ, chữ lotto xanh & khiên HNS đặt chính giữa ngực đè lên cánh cờ caro bên phải',
        material: 'Lotto Polyester in chìm khiên HNS mờ khắp nền trắng',
        story: 'Thiết kế huyền thoại của Lotto tại World Cup 1998 với lá cờ caro đỏ – trắng uốn lượn phủ kín vai và tay phải người mặc rồi vắt chéo qua giữa ngực, nơi đặt chữ lotto màu xanh dương ngay phía trên tấm khiên HNS chính giữa!'
      },
      {
        id: 'hr-2018',
        year: 2018,
        title: 'Nga 2018 — Ô Vuông Bản Lớn Tay Raglan Đỏ Của Modrić',
        type: 'Sân nhà',
        tournament: 'Á quân World Cup 2018',
        brandName: 'Nike',
        cut: 'raglan',
        specId: 'hr-2018',
        primary: '#DC2626',
        secondary: '#FFFFFF',
        accent: '#1D4ED8',
        shorts: '#FFFFFF',
        legendName: 'MODRIC',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/hr-2018-home.jpg',
        collarLabel: 'Ô vuông đỏ-trắng cỡ đại viền răng cưa ở thân trước, logo Nike xanh đen trên ô trắng & hai ống tay raglan màu đỏ liền mạch',
        material: 'Nike VaporKnit co giãn khí động học',
        story: 'Mẫu áo sân nhà ca-rô cỡ đại kinh điển đồng hành cùng Luka Modrić (Quả bóng vàng World Cup 2018) trong chiến thắng Nigeria 2–0 ở Kaliningrad và trận Chung kết lịch sử World Cup 2018 tại Moskva.'
      }
    ]
  },
  {
    id: 'japan',
    name: 'Nhật Bản',
    flag: '🇯🇵',
    confed: 'AFC',
    federationCode: 'JFA',
    federationName: "Hiệp hội Bóng đá Nhật Bản • Japan Football Association (JFA)",
    federationCrest: 'assets/nations/legacy-crests/japan.webp',
    nickname: "Samurai Blue (Samurai Xanh)",
    honors: '4× Vô địch Asian Cup (1992, 2000, 2004, 2011)',
    featured: true,
    desc: "Gia nhập FIFA năm 1929, huy hiệu chim thần Quạ ba chân Yatagarasu của JFA trên nền xanh Samurai luôn đi đầu châu Á về sự sáng tạo mỹ thuật cùng kỷ lục 4 lần vô địch Asian Cup.",
    kits: [
      {
        id: 'jp-1998',
        year: 1998,
        title: 'France 1998 — Ngọn Lửa Đỏ Dọc Cánh Tay Asics Của Nakata',
        type: 'Sân nhà',
        tournament: 'World Cup 1998',
        brandName: 'Asics',
        cut: 'boxy',
        specId: 'jp-1998',
        primary: '#1E3A8A',
        secondary: '#DC2626',
        accent: '#FFFFFF',
        shorts: '#FFFFFF',
        legendName: 'NAKATA',
        legendNumber: '8',
        realPhoto: 'assets/real-photos/jp-1998.png',
        collarLabel: 'Cổ Polo trắng kẻ chỉ đỏ-xanh, đường piping trắng vòng xuống nách & ngọn lửa đỏ viền trắng dọc mặt ngoài tay áo',
        material: 'Asics Jacquard dệt vân lửa chìm dọc thân xanh',
        story: 'Thiết kế kinh điển của Asics tại World Cup 1998 sở hữu cổ bẻ màu trắng viền đỏ – xanh, hai đường chỉ trắng cong nối từ cổ xuống nách, khung chữ nhật asics bên ngực phải, khiên vàng JFA bên ngực trái và ngọn lửa đỏ viền trắng rực cháy dọc hai ống tay.'
      },
      {
        id: 'jp-2010',
        year: 2010,
        title: 'Nam Phi 2010 — Ô Đỏ Dưới Cổ Áo & Vân Lông Quạ Ba Chân',
        type: 'Sân nhà',
        tournament: 'Vòng 1/8 World Cup 2010',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'jp-2010',
        primary: '#1E40AF',
        secondary: '#DC2626',
        accent: '#FFFFFF',
        shorts: '#FFFFFF',
        legendName: 'HONDA',
        legendNumber: '18',
        realPhoto: 'assets/real-photos/jp-2010-front.jpg',
        collarLabel: 'Khối chữ nhật đỏ tươi nối ngay dưới cổ tròn xanh, vân lông vũ đậm khắp ngực & Quốc kỳ Nhật nằm trên khiên JFA',
        material: 'Adidas ClimaCool / TechFit dệt nổi vân lông vũ',
        story: 'Chiếc áo Nam Phi 2010 có mảng chữ nhật đỏ rực ngay dưới cổ áo, hoa văn lông chim thần xanh đậm phủ toàn mặt trước và lá Quốc kỳ Nhật Bản thêu trang trọng ngay phía trên huy hiệu JFA.'
      },
      {
        id: 'jp-2022',
        year: 2022,
        title: 'Qatar 2022 — Hạc Giấy Origami Kẻ Sọc Hạ Đức & Tây Ban Nha',
        type: 'Sân nhà',
        tournament: 'World Cup 2022',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'jp-2022',
        primary: '#1E3A8A',
        secondary: '#93C5FD',
        accent: '#DC2626',
        shorts: '#172554',
        legendName: 'MITOMA',
        legendNumber: '9',
        realPhoto: 'assets/real-photos/jp-2022-real.png',
        collarLabel: 'Họa tiết hạc Origami kẻ sọc mảnh trắng-xanh khắp thân và tay, kèm dải đỏ dọc hai bên sườn & vạt gấu dưới',
        material: 'Adidas HEAT.RDY sợi nhựa đại dương tái chế',
        story: 'Thiết kế sân nhà World Cup 2022 nổi bật với các mảng tam giác gấp giấy Origami được tạo thành từ những đường sọc chéo mảnh màu trắng-xanh trải khắp mặt trước, kết hợp dải lưới màu đỏ chạy dọc hai mạn sườn và gấu áo sau.'
      }
    ]
  },
  {
    id: 'korea',
    name: 'Hàn Quốc',
    flag: '🇰🇷',
    confed: 'AFC',
    federationCode: 'KFA',
    federationName: "Hiệp hội Bóng đá Hàn Quốc • Korea Football Association (KFA)",
    federationCrest: 'assets/nations/legacy-crests/korea.webp',
    nickname: "Taegeuk Warriors (Chiến binh Taegeuk)",
    honors: 'Hạng tư World Cup 2002 • 2× Asian Cup',
    featured: false,
    desc: "Gia nhập FIFA năm 1948, huy hiệu Hổ trắng Baekho của KFA gắn liền với sắc đỏ rực lửa từng làm nên kỳ tích bán kết World Cup 2002 trên sân nhà và chuỗi góp mặt liên tiếp tại World Cup.",
    kits: [
      {
        id: 'kr-2002',
        year: 2002,
        title: 'Seoul 2002 — Lưới Đường Cong Trắng & Kỳ Tích Top 4 Thế Giới',
        type: 'Sân nhà',
        tournament: 'Hạng tư World Cup 2002',
        brandName: 'Nike',
        cut: 'athletic',
        specId: 'kr-2002',
        primary: '#E11D2E',
        secondary: '#FFFFFF',
        accent: '#1E3A8A',
        shorts: '#1E3A8A',
        legendName: 'J.S. PARK',
        legendNumber: '21',
        realPhoto: 'assets/real-photos/kr-2002-shirt.jpg',
        collarLabel: 'Cổ bẻ Polo đỏ truyền thống • Lưới đường cong trắng & viền hông trắng',
        material: 'Nike Cool Motion 2 lớp siêu nhẹ',
        story: 'Thiết kế sân nhà World Cup 2002 nổi bật với cổ bẻ đỏ kẹp hai mảng tam giác trắng ở đầu vai, hai mảng trắng lớn ôm dọc sườn, đặc biệt là chùm đường kẻ chỉ trắng chạy dọc từ ngực trái đan với các đường cong trắng vắt chéo bụng áo!'
      },
      {
        id: 'kr-2022',
        year: 2022,
        title: 'Qatar 2022 — Vằn Hổ Đen Đỏ Cầu Vai Của Son Heung-min',
        type: 'Sân nhà',
        tournament: 'Vòng 1/8 World Cup 2022',
        brandName: 'Nike',
        cut: 'raglan',
        specId: 'kr-2022',
        primary: '#E11D48',
        secondary: '#0F172A',
        accent: '#FFFFFF',
        shorts: '#0F172A',
        legendName: 'SON',
        legendNumber: '7',
        realPhoto: 'assets/kits/national/champions/KOR-2022.jpg',
        collarLabel: 'Cổ tròn đen mảnh & họa tiết vằn hổ đen mạnh mẽ bao phủ hai bên vai và ống tay raglan',
        material: 'Nike Dri-FIT ADV dệt khí động học',
        story: 'Những vệt vằn hổ đen dữ dội trên hai cầu vai kết hợp logo KFA hiện đại đã chứng kiến màn bứt tốc kiến tạo phút bù giờ lịch sử của đội trưởng Son Heung-min tại Qatar.'
      }
    ]
  },
  {
    id: 'uruguay',
    name: 'Uruguay',
    flag: '🇺🇾',
    confed: 'CONMEBOL',
    federationCode: 'AUF',
    federationName: "Hiệp hội Bóng đá Uruguay • Asociación Uruguaya de Fútbol (AUF)",
    federationCrest: 'assets/nations/legacy-crests/uruguay.webp',
    nickname: "La Celeste (Đoàn quân Xanh Thiên thanh)",
    honors: '4 Ngôi sao FIFA (1924, 1928, 1930, 1950) • 15× Copa América',
    featured: false,
    desc: "Gia nhập FIFA năm 1923, huy hiệu AUF đính 4 ngôi sao vàng tự hào tôn vinh quốc gia đầu tiên đăng cai và lên ngôi vô địch World Cup năm 1930 cùng kỳ tích Maracanazo 1950 trong sắc xanh Celeste.",
    kits: [
      {
        id: 'uy-1930',
        year: 1930,
        title: 'Montevideo 1930 — Áo Xanh Dây Rút Cổ Đầu Tiên Của World Cup',
        type: 'Sân nhà',
        tournament: 'Vô địch World Cup 1930',
        brandName: 'St. Margaret',
        cut: 'boxy',
        specId: 'uy-1930',
        primary: '#60A5FA',
        secondary: '#FFFFFF',
        accent: '#111827',
        shorts: '#111827',
        legendName: 'ANDRADE',
        legendNumber: '4',
        realPhoto: 'assets/kits/national/champions/URU-1930.jpg',
        collarLabel: 'Cổ sơ mi trắng xẻ ngực luồn dây bông trắng buộc chéo & bo tay trắng cổ điển',
        material: 'Cotton dệt dày thập niên 1930',
        story: 'Chiếc áo xanh da trời mộc mạc không logo tại sân Centenario năm 1930 nơi Uruguay đánh bại Argentina 4-2 để trở thành nhà vô địch World Cup đầu tiên trong lịch sử nhân loại.'
      },
      {
        id: 'uy-2010',
        year: 2010,
        title: 'Nam Phi 2010 — Vân Mặt Trời Tháng Năm & Vạt Vàng Kim Forlán',
        type: 'Sân nhà',
        tournament: 'Hạng tư World Cup 2010',
        brandName: 'Puma',
        cut: 'raglan',
        specId: 'uy-2010',
        primary: '#5BC0EB',
        secondary: '#FFFFFF',
        accent: '#EAB308',
        shorts: '#111827',
        legendName: 'FORLAN',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/uy-2010-shirt.jpg',
        collarLabel: 'Cổ bẻ xanh lồng cổ V trắng, mảng trắng gấu tay, hai vạt vàng kim ở hông dưới & Mặt trời in chìm khắp thân',
        material: 'Puma PowerCat dệt chìm Mặt trời tháng Năm',
        story: 'Thiết kế sân nhà World Cup 2010 của PUMA mang nền xanh Celeste in chìm hàng chục hình Mặt trời tháng Năm tỏa tia, cổ bẻ xanh kết hợp viền V trắng, đáp trắng ở cửa tay và hai mảng vàng đồng uốn cong phía dưới hông.'
      }
    ]
  },
  {
    id: 'mexico',
    name: 'Mexico',
    flag: '🇲🇽',
    confed: 'CONCACAF',
    federationCode: 'FMF',
    federationName: "Liên đoàn Bóng đá Mexico • Federación Mexicana de Fútbol (FMF)",
    federationCrest: 'assets/nations/legacy-crests/mexico.webp',
    nickname: "El Tri (Đoàn quân Tam sắc)",
    honors: 'Vô địch Confederations Cup 1999 • 9× Gold Cup',
    featured: true,
    desc: "Gia nhập FIFA năm 1929, huy hiệu Đại bàng Mexico của FMF kết hợp di sản văn minh Aztec và Mixtec đã tạo nên những kiệt tác đồ họa bậc nhất lịch sử trang phục bóng đá thế giới.",
    kits: [
      {
        id: 'mx-1998',
        year: 1998,
        title: 'France 1998 — Gương Mặt Thần Mặt Trời Aztec ABA Sport',
        type: 'Sân nhà',
        tournament: 'World Cup 1998',
        brandName: 'ABA Sport',
        cut: 'boxy',
        specId: 'mx-1998',
        primary: '#057A44',
        secondary: '#034727',
        accent: '#DC2626',
        shorts: '#FFFFFF',
        legendName: 'BLANCO',
        legendNumber: '11',
        realPhoto: 'assets/real-photos/mx-1998.png',
        collarLabel: 'Cổ Polo trắng viền đỏ, bo tay trắng viền đỏ & bức phù điêu gương mặt Thần Mặt Trời Tonatiuh chiếm trọn mặt trước',
        material: 'ABA Sport Polyester in chuyển nhiệt toàn phần',
        story: 'Thiết kế huyền thoại của ABA Sport tại World Cup 1998 sở hữu cổ bẻ trắng viền chỉ đỏ đồng bộ với gấu tay trắng viền đỏ, chính giữa bụng áo là gương mặt Thần Mặt Trời Tonatiuh đeo khuyên tai tròn và thè lưỡi đá nghi lễ nằm trong vòng tròn lịch Aztec.'
      },
      {
        id: 'mx-2022',
        year: 2022,
        title: 'Qatar 2022 — Hoa Văn Thần Rắn Lông Vũ Đỏ Rượu Trên Nền Kem',
        type: 'Sân khách',
        tournament: 'World Cup 2022',
        brandName: 'Adidas',
        cut: 'raglan',
        specId: 'mx-2022',
        primary: '#F5F2EB',
        secondary: '#881337',
        accent: '#065F46',
        shorts: '#065F46',
        legendName: 'OCHOA',
        legendNumber: '13',
        realPhoto: 'assets/real-photos/mx-2022-real.jpg',
        collarLabel: 'Cổ tròn đỏ rượu viền trong xanh lục đậm, 3 sọc đỏ rượu trên vai & họa tiết xoắn ốc Mixtec phủ kín thân và tay',
        material: 'Adidas HEAT.RDY siêu nhẹ',
        story: 'Thiết kế sân khách World Cup 2022 của Adidas mang nền vải kem ngà phủ kín các dải xoắn ốc và chùm lông vũ kẻ sọc mảnh màu đỏ rượu vang trên cả thân lẫn hai tay áo, đi cùng logo FMF đơn sắc đỏ rượu.'
      }
    ]
  },
  {
    id: 'nigeria',
    name: 'Nigeria',
    flag: '🇳🇬',
    confed: 'CAF',
    federationCode: 'NFF',
    federationName: "Liên đoàn Bóng đá Nigeria • Nigeria Football Federation (NFF)",
    federationCrest: 'assets/nations/legacy-crests/nigeria.webp',
    nickname: "Super Eagles (Siêu Đại bàng)",
    honors: '3× Vô địch AFCON (1980, 1994, 2013) • HCV Olympic 1996',
    featured: true,
    desc: "Gia nhập FIFA năm 1960, huy hiệu Đại bàng xanh NFF cùng những họa tiết thổ cẩm và lông vũ táo bạo trên nền xanh lá – trắng đã biến trang phục của Nigeria thành biểu tượng thời trang toàn cầu.",
    kits: [
      {
        id: 'ng-1994',
        year: 1994,
        title: 'USA 1994 — Áo Trắng Ô Thổ Cẩm Xanh Đen & Viền Răng Cưa',
        type: 'Sân khách huyền thoại',
        tournament: 'Vòng 1/8 World Cup 1994',
        brandName: 'Adidas',
        cut: 'boxy',
        specId: 'ng-1994',
        primary: '#F8FAFC',
        secondary: '#15803D',
        accent: '#111827',
        shorts: '#15803D',
        legendName: 'OKOCHA',
        legendNumber: '10',
        realPhoto: 'assets/real-photos/ng-1994-shirt.jpg',
        collarLabel: 'Cổ bẻ V trắng và bo tay trắng đính dải tam giác răng cưa xanh lá, thân áo dệt bàn cờ thổ cẩm xanh-đen',
        material: 'Polyester dệt hoa văn truyền thống Tây Phi Adidas 1994',
        story: 'Thiết kế kinh điển tại World Cup 1994 nổi bật với các khối chữ nhật họa tiết thổ cẩm sọc xanh lá - đen xếp so le như bàn cờ khắp thân và ống tay trắng, đặc biệt cổ áo và gấu tay điểm chuỗi răng cưa tam giác xanh lá cực kỳ độc đáo.'
      },
      {
        id: 'ng-2018',
        year: 2018,
        title: 'Nga 2018 — Lông Vũ Xanh Cốm Neon & Tay Áo Ziczac Đen Trắng',
        type: 'Sân nhà',
        tournament: 'World Cup 2018 (3 triệu đơn đặt trước)',
        brandName: 'Nike',
        cut: 'raglan',
        specId: 'ng-2018',
        primary: '#84FF33',
        secondary: '#FFFFFF',
        accent: '#111827',
        shorts: '#FFFFFF',
        legendName: 'MUSA',
        legendNumber: '7',
        realPhoto: 'assets/real-photos/ng-2018-shirt.jpg',
        collarLabel: 'Cổ V trắng đính 2 vạch xanh sau gáy, thân ziczac dọc xanh neon - trắng & hai tay raglan trắng ziczac đen sắc nhọn',
        material: 'Nike VaporKnit in họa tiết lông cánh đại bàng',
        story: 'Thiết kế đình đám của Nike tại World Cup 2018 với phần thân gồm các dải ziczac nhọn hướng dọc màu xanh cốm phát quang xen kẽ trắng, trong khi hai cánh tay raglan mang nền trắng in các dải ziczac lông vũ màu đen nghiêng chéo.'
      }
    ]
  }
];

const ALL_KITS = COUNTRIES_DATA.flatMap((country) =>
  country.kits.map((kit) => ({
    ...kit,
    countryId: country.id,
    countryName: country.name,
    countryFlag: country.flag,
    confed: country.confed,
    federationCode: country.federationCode,
    federationName: country.federationName,
    federationCrest: country.federationCrest,
    countryNickname: country.nickname
  }))
);

// ============================================================================
// BỘ DỰNG ĐỒ HỌA SVG ĐỐI CHIẾU TRỰC TIẾP 1:1 VỚI ÁO THẬT NGOÀI ĐỜI
// ============================================================================
function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getContrastText(hex) {
  const c = (hex || '#ffffff').replace('#', '');
  if (c.length !== 6) return '#111827';
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 158 ? '#0F172A' : '#FFFFFF';
}

function getJerseyGeometry(cut) {
  if (cut === 'boxy') {
    return {
      bodyPath: `
        M 122,26
        Q 160,38 198,26
        L 242,40
        L 304,84
        L 278,132
        L 238,110
        L 236,256
        Q 160,264 84,256
        L 82,110
        L 42,132
        L 16,84
        L 78,40
        Z
      `,
      leftSeam: 'M 78,40 L 82,110',
      rightSeam: 'M 242,40 L 238,110',
      leftCuff: 'M 17,83 L 43,131',
      rightCuff: 'M 303,83 L 277,131'
    };
  }
  return {
    bodyPath: `
      M 124,25
      Q 160,37 196,25
      C 218,31 238,40 256,54
      L 302,94
      L 273,136
      L 238,110
      C 235,158 235,205 238,255
      Q 160,265 82,255
      C 85,205 85,158 82,110
      L 47,136
      L 18,94
      L 64,54
      C 82,40 102,31 124,25
      Z
    `,
    leftSeam: 'M 124,26 C 102,54 88,82 82,110',
    rightSeam: 'M 196,26 C 218,54 232,82 238,110',
    leftCuff: 'M 19,93 L 48,135',
    rightCuff: 'M 301,93 L 272,135'
  };
}

// ----------------------------------------------------------------------------
// LỚP 1: THÂN ÁO, SỌC, HOA VĂN VÀ VIỀN ỐNG TAY ĐỐI CHIẾU TỪNG MẪU THỰC TẾ
// ----------------------------------------------------------------------------
function renderExactKitBody(kit, isBack, geo) {
  const p = kit.primary;
  const s = kit.secondary;
  const a = kit.accent;

  switch (kit.specId) {
    // ================= VIỆT NAM (6 MẪU ĐỐI CHIẾU 1:1) =================
    case 'vn-1998':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#E11D23"/>
        <!-- Sọc dọc jacquard đỏ đậm - đỏ tươi khắp thân -->
        <g fill="#C41218" opacity="0.55">
          <rect x="86" y="26" width="14" height="236"/><rect x="114" y="26" width="14" height="236"/>
          <rect x="142" y="26" width="14" height="236"/><rect x="170" y="26" width="14" height="236"/>
          <rect x="198" y="26" width="14" height="236"/><rect x="226" y="26" width="12" height="236"/>
        </g>
        <!-- 3 sọc trắng lớn quấn chéo quanh bắp tay dưới đúng ảnh vn-1998-m2.webp -->
        <g stroke="#FFFFFF" stroke-width="5.2">
          <line x1="20" y1="74" x2="54" y2="118"/>
          <line x1="27" y1="68" x2="61" y2="112"/>
          <line x1="34" y1="62" x2="68" y2="106"/>
          <line x1="300" y1="74" x2="266" y2="118"/>
          <line x1="293" y1="68" x2="259" y2="112"/>
          <line x1="286" y1="62" x2="252" y2="106"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#C41218" stroke-width="7"/>
        <path d="${geo.rightCuff}" stroke="#C41218" stroke-width="7"/>
      `;

    case 'vn-2008-home':
    case 'vn-2008-away':
      {
        const archCol = kit.specId === 'vn-2008-home' ? '#FFFFFF' : '#DC1F26';
        return `
          <rect x="0" y="0" width="320" height="275" fill="${p}"/>
          <!-- Hai dải vòng cung đặc trưng của Li-Ning 2006–2008 từ chân cổ vuốt xuống nách/sườn -->
          <path d="M 122,31 C 94,54 80,82 81,158 L 88,142 C 89,84 102,58 128,36 Z" fill="${archCol}"/>
          <path d="M 198,31 C 226,54 240,82 239,158 L 232,142 C 231,84 218,58 192,36 Z" fill="${archCol}"/>
        `;
      }

    case 'vn-2018':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Hai ống tay phủ kín họa tiết xương cá đỏ đô Grand Sport 2018 -->
        <g stroke="#6D0716" stroke-width="3.2" fill="none" opacity="0.82">
          <polyline points="20,82 48,68 62,96"/><polyline points="26,92 54,78 68,106"/><polyline points="32,102 60,88 74,116"/>
          <polyline points="42,56 66,46 78,72"/><polyline points="48,66 72,56 82,82"/>
          <polyline points="300,82 272,68 258,96"/><polyline points="294,92 266,78 252,106"/><polyline points="288,102 260,88 246,116"/>
          <polyline points="278,56 254,46 242,72"/><polyline points="272,66 248,56 238,82"/>
        </g>
        <!-- 3 sọc chìm đỏ đô trên cầu vai -->
        <g stroke="#7A0919" stroke-width="2.4">
          <line x1="122" y1="28" x2="72" y2="52"/><line x1="125" y1="33" x2="75" y2="57"/><line x1="128" y1="38" x2="78" y2="62"/>
          <line x1="198" y1="28" x2="248" y2="52"/><line x1="195" y1="33" x2="245" y2="57"/><line x1="192" y1="38" x2="242" y2="62"/>
        </g>
        <!-- Bo tay đỏ đô viền vàng kim -->
        <path d="${geo.leftCuff}" stroke="#590814" stroke-width="10"/>
        <path d="${geo.leftCuff}" stroke="#FACC15" stroke-width="3.2"/>
        <path d="${geo.rightCuff}" stroke="#590814" stroke-width="10"/>
        <path d="${geo.rightCuff}" stroke="#FACC15" stroke-width="3.2"/>
      `;

    case 'vn-2022':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Ngôi sao 5 cánh đồng tâm tỏa rộng khắp mặt trước -->
        ${!isBack ? `
          <g stroke="#9E0B18" fill="none" opacity="0.48">
            <polygon points="160,64 176,108 224,108 185,136 200,182 160,154 120,182 135,136 96,108 144,108" stroke-width="4"/>
            <polygon points="160,46 182,102 242,102 194,138 212,198 160,162 108,198 126,138 78,102 138,102" stroke-width="3.5"/>
            <polygon points="160,28 188,96 260,96 202,140 224,214 160,170 96,214 118,140 60,96 132,96" stroke-width="3"/>
          </g>
        ` : ''}
        <!-- Mảng vàng tươi trên cầu vai và hai bên sườn -->
        <path d="M 120,27 L 68,52 L 76,66 Q 92,48 124,33 Z" fill="#FACC15"/>
        <path d="M 200,27 L 252,52 L 244,66 Q 228,48 196,33 Z" fill="#FACC15"/>
        <rect x="80" y="114" width="6" height="142" fill="#FACC15"/>
        <rect x="234" y="114" width="6" height="142" fill="#FACC15"/>
      `;

    case 'vn-2024':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Ngôi sao lớn lồng vòng Chim Lạc Đông Sơn giữa thân áo Jogarbola 2024 -->
        ${!isBack ? `
          <g stroke="#A30B1A" fill="none" opacity="0.52">
            <polygon points="160,108 168,128 190,128 172,140 179,162 160,149 141,162 148,140 130,128 152,128" stroke-width="3"/>
            <circle cx="160" cy="138" r="44" stroke-width="2" stroke-dasharray="12 8"/>
            <circle cx="160" cy="138" r="64" stroke-width="3" stroke-dasharray="18 10"/>
            <path d="M 122,52 L 178,108 L 236,104" stroke-width="4"/>
            <path d="M 128,44 L 184,100 L 238,96" stroke-width="2.5"/>
          </g>
        ` : ''}
        <!-- Bo tay đỏ kẻ vạch trắng chuẩn Jogarbola 2024 -->
        <path d="${geo.leftCuff}" stroke="#B91020" stroke-width="11"/>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="3"/>
        <path d="${geo.rightCuff}" stroke="#B91020" stroke-width="11"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="3"/>
      `;

    case 'vn-2026-home':
    case 'vn-2026-away':
      {
        const isAway = kit.specId === 'vn-2026-away';
        const waveCol = isAway ? '#E2E8F0' : '#B50917';
        const accentCol = isAway ? '#DC1424' : '#FACC15';
        return `
          <rect x="0" y="0" width="320" height="275" fill="${p}"/>
          <g fill="${waveCol}" opacity="${isAway ? '0.78' : '0.58'}">
            <polygon points="78,96 118,76 160,96 202,76 242,96 242,130 202,110 160,130 118,110 78,130"/>
            <polygon points="78,154 118,134 160,154 202,134 242,154 242,188 202,168 160,188 118,168 78,188"/>
            <polygon points="78,212 118,192 160,212 202,192 242,212 242,248 202,228 160,248 118,228 78,248"/>
          </g>
          <polygon points="124,25 90,46 106,44 128,31" fill="${accentCol}"/>
          <polygon points="196,25 230,46 214,44 192,31" fill="${accentCol}"/>
          <path d="${geo.leftCuff}" stroke="${accentCol}" stroke-width="9"/>
          <path d="${geo.rightCuff}" stroke="${accentCol}" stroke-width="9"/>
        `;
      }

    case 'ger-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F8FAFC"/>
        <polygon points="74,40 160,104 246,40 246,56 160,120 74,56" fill="#111827"/>
        <polygon points="74,56 160,120 246,56 246,72 160,136 74,72" fill="#B91C1C"/>
        <polygon points="74,72 160,136 246,72 246,88 160,152 74,88" fill="#F59E0B"/>
        <g stroke="#111827" stroke-width="3.5">
          <line x1="120" y1="26" x2="54" y2="66"/><line x1="124" y1="31" x2="58" y2="71"/><line x1="128" y1="36" x2="62" y2="76"/>
          <line x1="200" y1="26" x2="266" y2="66"/><line x1="196" y1="31" x2="262" y2="71"/><line x1="192" y1="36" x2="258" y2="76"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#111827" stroke-width="9"/><path d="${geo.leftCuff}" stroke="#B91C1C" stroke-width="3"/>
        <path d="${geo.rightCuff}" stroke="#111827" stroke-width="9"/><path d="${geo.rightCuff}" stroke="#B91C1C" stroke-width="3"/>
      `;

    case 'fra-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#1836A8"/>
        <g stroke="#0C1740" stroke-width="5.5" opacity="0.72">
          <line x1="40" y1="20" x2="180" y2="275"/><line x1="65" y1="20" x2="205" y2="275"/>
          <line x1="90" y1="20" x2="230" y2="275"/><line x1="115" y1="20" x2="255" y2="275"/>
          <line x1="140" y1="20" x2="280" y2="275"/><line x1="165" y1="20" x2="305" y2="275"/>
          <line x1="15" y1="60" x2="155" y2="275"/><line x1="0" y1="110" x2="120" y2="275"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#0C1740" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#0C1740" stroke-width="6"/>
      `;

    case 'jpn-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#1E3588"/>
        <g fill="none" stroke="#6FA3F2" stroke-width="1.3" opacity="0.55">
          <path d="M 78,68 Q 160,104 242,68"/><path d="M 78,80 Q 160,116 242,80"/>
          <path d="M 78,92 Q 160,128 242,92"/><path d="M 78,104 Q 160,140 242,104"/>
          <path d="M 78,116 Q 160,152 242,116"/><path d="M 78,128 Q 160,164 242,128"/>
          <path d="M 78,150 Q 160,116 242,150"/><path d="M 78,164 Q 160,130 242,164"/>
          <path d="M 78,178 Q 160,144 242,178"/><path d="M 78,192 Q 160,158 242,192"/>
        </g>
        <g stroke="#FFFFFF" stroke-width="3.8">
          <line x1="120" y1="26" x2="54" y2="66"/><line x1="124" y1="31" x2="58" y2="71"/><line x1="128" y1="36" x2="62" y2="76"/>
          <line x1="200" y1="26" x2="266" y2="66"/><line x1="196" y1="31" x2="262" y2="71"/><line x1="192" y1="36" x2="258" y2="76"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#142362" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#142362" stroke-width="6"/>
      `;

    case 'arg-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F8FAFC"/>
        <!-- 3 sọc dọc xanh da trời viền chuyển sắc xanh đậm đúng ảnh ARG-home.jpg -->
        <g>
          <rect x="92" y="20" width="28" height="252" fill="#2563EB"/>
          <rect x="97" y="20" width="18" height="252" fill="#93C5FD"/>
          <rect x="146" y="20" width="28" height="252" fill="#2563EB"/>
          <rect x="151" y="20" width="18" height="252" fill="#93C5FD"/>
          <rect x="200" y="20" width="28" height="252" fill="#2563EB"/>
          <rect x="205" y="20" width="18" height="252" fill="#93C5FD"/>
        </g>
        <path d="M 0,18 L 122,22 L 90,124 L 68,148 L 0,148 Z" fill="#F8FAFC"/>
        <path d="M 320,18 L 198,22 L 230,124 L 252,148 L 320,148 Z" fill="#F8FAFC"/>
        <g stroke="#111827" stroke-width="3.5">
          <line x1="120" y1="26" x2="54" y2="66"/><line x1="124" y1="31" x2="58" y2="71"/><line x1="128" y1="36" x2="62" y2="76"/>
          <line x1="200" y1="26" x2="266" y2="66"/><line x1="196" y1="31" x2="262" y2="71"/><line x1="192" y1="36" x2="258" y2="76"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#111827" stroke-width="7"/>
        <path d="${geo.rightCuff}" stroke="#111827" stroke-width="7"/>
      `;

    case 'bra-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F9E422"/>
        <path d="M 78,162 L 92,174 L 86,256 L 74,256 Z" fill="#15803D"/>
        <path d="M 242,162 L 228,174 L 234,256 L 246,256 Z" fill="#15803D"/>
        <path d="${geo.leftCuff}" stroke="#14532D" stroke-width="7.5"/>
        <path d="${geo.rightCuff}" stroke="#14532D" stroke-width="7.5"/>
      `;

    case 'eng-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F8FAFC"/>
        <path d="M 78,158 L 96,178 L 88,258 L 74,258 Z" fill="#DC2626"/>
        <path d="M 242,158 L 224,178 L 232,258 L 246,258 Z" fill="#DC2626"/>
        <line x1="94" y1="176" x2="86" y2="258" stroke="#14224A" stroke-width="2.5"/>
        <line x1="226" y1="176" x2="234" y2="258" stroke="#14224A" stroke-width="2.5"/>
        <path d="${geo.leftCuff}" stroke="#14224A" stroke-width="8"/><path d="${geo.leftCuff}" stroke="#DC2626" stroke-width="2.5"/>
        <path d="${geo.rightCuff}" stroke="#14224A" stroke-width="8"/><path d="${geo.rightCuff}" stroke="#DC2626" stroke-width="2.5"/>
      `;

    case 'ned-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FF6B1A"/>
        <path d="M 78,158 L 96,176 L 88,258 L 74,258 Z" fill="#121E42"/>
        <path d="M 242,158 L 224,176 L 232,258 L 246,258 Z" fill="#121E42"/>
        <path d="${geo.leftCuff}" stroke="#121E42" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#121E42" stroke-width="8"/>
      `;

    case 'por-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#B82132"/>
        <g fill="none" stroke="#E05A66" stroke-width="2" opacity="0.48">
          <path d="M 20,56 Q 90,46 160,56 T 300,56"/><path d="M 20,76 Q 90,66 160,76 T 300,76"/>
          <path d="M 20,96 Q 90,86 160,96 T 300,96"/><path d="M 20,116 Q 90,106 160,116 T 300,116"/>
          <path d="M 20,136 Q 90,126 160,136 T 300,136"/><path d="M 20,156 Q 90,146 160,156 T 300,156"/>
          <path d="M 20,176 Q 90,166 160,176 T 300,176"/><path d="M 20,196 Q 90,186 160,196 T 300,196"/>
          <path d="M 20,216 Q 90,206 160,216 T 300,216"/><path d="M 20,236 Q 90,226 160,236 T 300,236"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#0E6B47" stroke-width="8.5"/>
        <path d="${geo.rightCuff}" stroke="#0E6B47" stroke-width="8.5"/>
      `;

    case 'ita-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#1D42C8"/>
        <g fill="#122B8E" opacity="0.52">
          ${Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) =>
            `<ellipse cx="${72 + c * 25 + (r % 2) * 12}" cy="${42 + r * 28}" rx="4.5" ry="9" transform="rotate(${(c % 2 ? 25 : -25)} ${72 + c * 25 + (r % 2) * 12} ${42 + r * 28})"/>`
          ).join('')).join('')}
        </g>
        <g stroke="#F3DC86" stroke-width="3.6">
          <line x1="120" y1="26" x2="54" y2="66"/><line x1="124" y1="31" x2="58" y2="71"/><line x1="128" y1="36" x2="62" y2="76"/>
          <line x1="200" y1="26" x2="266" y2="66"/><line x1="196" y1="31" x2="262" y2="71"/><line x1="192" y1="36" x2="258" y2="76"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#F3DC86" stroke-width="6.5"/>
        <path d="${geo.rightCuff}" stroke="#F3DC86" stroke-width="6.5"/>
      `;

    case 'cro-2026-home':
      {
        let svg = `<rect x="0" y="0" width="320" height="275" fill="#F8FAFC"/>`;
        const sz = 16;
        for (let r = 0; r < 16; r++) {
          for (let c = 0; c < 10; c++) {
            const x = 80 + c * sz;
            const y = 20 + r * sz;
            // Dải trắng rộng chính giữa ngực (c = 4, 5) đúng ảnh CRO-home.jpg!
            if (c === 4 || c === 5) continue;
            if ((r + c) % 2 === 0) {
              const op = (c === 3 || c === 6) ? '0.62' : '1';
              svg += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="#DC2026" opacity="${op}"/>`;
            }
          }
        }
        svg += `<path d="M 0,18 L 96,22 L 84,124 L 64,148 L 0,148 Z" fill="#DC2026"/>`;
        svg += `<path d="M 320,18 L 224,22 L 236,124 L 256,148 L 320,148 Z" fill="#DC2026"/>`;
        svg += `<path d="M 48,108 L 86,104 L 80,136 L 44,132 Z" fill="#1D4ED8"/>`;
        svg += `<path d="M 272,108 L 234,104 L 240,136 L 276,132 Z" fill="#1D4ED8"/>`;
        return svg;
      }

    case 'mex-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#1D8A4E"/>
        <!-- Mặt trời đá Aztec cỡ đại phủ toàn thân trước đúng ảnh MEX-home.jpg -->
        <g fill="none" stroke="#0C4527" opacity="0.72">
          <circle cx="160" cy="144" r="24" stroke-width="5" stroke-dasharray="6 4"/>
          <circle cx="160" cy="144" r="46" stroke-width="6" stroke-dasharray="10 6"/>
          <circle cx="160" cy="144" r="70" stroke-width="7" stroke-dasharray="14 6"/>
          <circle cx="160" cy="144" r="96" stroke-width="8" stroke-dasharray="12 8"/>
        </g>
        <rect x="78" y="218" width="164" height="42" fill="#0E542E" opacity="0.65"/>
        <g stroke="#FFFFFF" stroke-width="3.8">
          <line x1="120" y1="26" x2="54" y2="66"/><line x1="124" y1="31" x2="58" y2="71"/><line x1="128" y1="36" x2="62" y2="76"/>
          <line x1="200" y1="26" x2="266" y2="66"/><line x1="196" y1="31" x2="262" y2="71"/><line x1="192" y1="36" x2="258" y2="76"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#DC2626" stroke-width="8"/><path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="2.5"/>
        <path d="${geo.rightCuff}" stroke="#DC2626" stroke-width="8"/><path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="2.5"/>
      `;

    case 'uru-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#B8CDE8"/>
        <line x1="88" y1="115" x2="84" y2="256" stroke="#1E293B" stroke-width="1.8"/>
        <line x1="232" y1="115" x2="236" y2="256" stroke="#1E293B" stroke-width="1.8"/>
        <path d="${geo.leftCuff}" stroke="#9BB6DA" stroke-width="5"/>
        <path d="${geo.rightCuff}" stroke="#9BB6DA" stroke-width="5"/>
      `;

    case 'kor-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#DF2226"/>
        <!-- Vân vằn hổ đỏ sẫm phủ khắp thân áo đúng ảnh KOR-home.jpg -->
        <g fill="#A8141A" opacity="0.62">
          <path d="M 76,58 Q 124,44 168,62 Q 204,74 244,54 L 244,72 Q 198,90 156,74 Q 112,62 76,78 Z"/>
          <path d="M 76,104 Q 134,88 182,110 Q 214,120 244,100 L 244,120 Q 202,136 164,122 Q 120,108 76,124 Z"/>
          <path d="M 76,154 Q 128,136 176,158 Q 212,172 244,150 L 244,172 Q 204,190 162,174 Q 118,158 76,176 Z"/>
          <path d="M 76,204 Q 132,188 180,208 Q 214,220 244,200 L 244,222 Q 204,238 160,222 Q 118,208 76,226 Z"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#111827" stroke-width="6"/><path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="2"/>
        <path d="${geo.rightCuff}" stroke="#111827" stroke-width="6"/><path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="2"/>
      `;

    case 'nga-2026-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#0B5E31"/>
        <!-- Mảng trung tâm xanh nõn chuối nổi bật + hai sườn đen/xanh sẫm đúng ảnh NGA-home.jpg -->
        <polygon points="104,52 160,24 216,52 222,258 98,258" fill="#6CE03A"/>
        <path d="M 80,82 L 106,104 L 102,258 L 76,258 Z" fill="#0C2618"/>
        <path d="M 240,82 L 214,104 L 218,258 L 244,258 Z" fill="#0C2618"/>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="7.5"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="7.5"/>
      `;

    // ================= BRAZIL =================
    case 'br-1950':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <path d="${geo.leftCuff}" stroke="${s}" stroke-width="12"/>
        <path d="${geo.rightCuff}" stroke="${s}" stroke-width="12"/>
      `;

    case 'br-1970':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <path d="${geo.leftCuff}" stroke="${s}" stroke-width="9"/>
        <path d="${geo.rightCuff}" stroke="${s}" stroke-width="9"/>
      `;

    case 'br-1994':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        ${!isBack ? `
          <!-- 3 khiên CBF màu cam-vàng lớn xếp chéo từ ngực phải xuống bụng trái đúng ảnh br-1994.png -->
          <g stroke="#D97706" stroke-width="2.2" fill="rgba(234,88,12,0.26)">
            <path d="M126,88 L162,100 V142 C162,166 145,180 126,188 C107,180 90,166 90,142 V100 Z"/>
            <path d="M172,116 L206,128 V168 C206,190 190,204 172,212 C154,204 138,190 138,168 V128 Z"/>
            <path d="M206,144 L236,154 V192 C236,212 222,224 206,232 C190,224 176,212 176,192 V154 Z"/>
          </g>
          <g stroke="#FDE047" stroke-width="5">
            <line x1="126" y1="96" x2="126" y2="180"/><line x1="96" y1="138" x2="156" y2="138"/>
            <line x1="172" y1="124" x2="172" y2="204"/><line x1="144" y1="164" x2="200" y2="164"/>
          </g>
        ` : ''}
        <path d="${geo.leftCuff}" stroke="${s}" stroke-width="4"/>
        <path d="${geo.rightCuff}" stroke="${s}" stroke-width="4"/>
      `;

    case 'br-2002':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- 2 mảng tam giác xanh lá kẹp sát cổ + sọc xanh dọc tay + 2 dải xanh vát dưới nách đúng ảnh br-2002.png -->
        <polygon points="124,28 102,42 94,64 130,42" fill="${s}"/>
        <polygon points="196,28 218,42 226,64 190,42" fill="${s}"/>
        <line x1="102" y1="36" x2="22" y2="98" stroke="${s}" stroke-width="7"/>
        <line x1="218" y1="36" x2="298" y2="98" stroke="${s}" stroke-width="7"/>
        <path d="M 80,104 L 94,116 L 106,198 L 82,192 Z" fill="${s}"/>
        <path d="M 240,104 L 226,116 L 214,198 L 238,192 Z" fill="${s}"/>
        <line x1="82" y1="192" x2="112" y2="202" stroke="${s}" stroke-width="3.5"/>
        <line x1="238" y1="192" x2="208" y2="202" stroke="${s}" stroke-width="3.5"/>
      `;

    // ================= ARGENTINA =================
    case 'ar-1978':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>
        <!-- Sọc trắng ở chính giữa (146..174), hai bên là các sọc xanh đúng ảnh ar-1978-shirt.jpg -->
        <rect x="82" y="24" width="22" height="240" fill="${p}"/>
        <rect x="124" y="24" width="22" height="240" fill="${p}"/>
        <rect x="174" y="24" width="22" height="240" fill="${p}"/>
        <rect x="216" y="24" width="22" height="240" fill="${p}"/>
        <line x1="82" y1="42" x2="28" y2="96" stroke="${p}" stroke-width="18"/>
        <line x1="238" y1="42" x2="292" y2="96" stroke="${p}" stroke-width="18"/>
        <!-- Bo ống tay trắng bản rộng đặc trưng 1978 -->
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="14"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="14"/>
      `;

    case 'ar-1986':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>
        <!-- Sọc trắng chính giữa ngực, 4 sọc xanh đều nhau, ống tay KHÔNG bo trắng đúng ảnh ar-1986.png -->
        <rect x="82" y="24" width="22" height="240" fill="${p}"/>
        <rect x="124" y="24" width="22" height="240" fill="${p}"/>
        <rect x="174" y="24" width="22" height="240" fill="${p}"/>
        <rect x="216" y="24" width="22" height="240" fill="${p}"/>
        <line x1="80" y1="42" x2="22" y2="92" stroke="${p}" stroke-width="17"/>
        <line x1="240" y1="42" x2="298" y2="92" stroke="${p}" stroke-width="17"/>
      `;

    case 'ar-1994':
      {
        let diamonds = '';
        for (let y = 40; y < 258; y += 14) {
          diamonds += `
            <polygon points="94,${y} 106,${y + 7} 94,${y + 14} 82,${y + 7}" fill="#0F172A"/>
            <polygon points="116,${y} 128,${y + 7} 116,${y + 14} 104,${y + 7}" fill="#0F172A"/>
          `;
        }
        return `
          <rect x="0" y="0" width="320" height="275" fill="${p}"/>
          ${!isBack ? diamonds : ''}
          <g stroke="#0F172A" stroke-width="4.2">
            <line x1="112" y1="29" x2="26" y2="86"/><line x1="208" y1="29" x2="294" y2="86"/>
          </g>
        `;
      }

    case 'ar-2022':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>
        ${!isBack ? `
          <!-- Mặt trước đúng 3 sọc xanh da trời (1 sọc chính giữa ngực 147..173) đúng ảnh ar-2022-shirt.png -->
          <rect x="96" y="42" width="26" height="222" fill="${p}"/>
          <rect x="147" y="42" width="26" height="222" fill="${p}"/>
          <rect x="198" y="42" width="26" height="222" fill="${p}"/>
        ` : `
          <rect x="86" y="26" width="34" height="238" fill="${p}"/>
          <rect x="153" y="26" width="14" height="238" fill="${p}"/>
          <rect x="200" y="26" width="34" height="238" fill="${p}"/>
          <circle cx="160" cy="48" r="4" fill="#FACC15"/>
        `}
        <!-- 3 sọc đen trên cầu vai trắng & bo tay đen -->
        <g stroke="#111827" stroke-width="3.8">
          <line x1="120" y1="27" x2="58" y2="62"/><line x1="124" y1="32" x2="62" y2="67"/><line x1="128" y1="37" x2="66" y2="72"/>
          <line x1="200" y1="27" x2="262" y2="62"/><line x1="196" y1="32" x2="258" y2="67"/><line x1="192" y1="37" x2="254" y2="72"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#111827" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#111827" stroke-width="8"/>
        <rect x="82" y="135" width="4" height="120" fill="#111827"/>
        <rect x="234" y="135" width="4" height="120" fill="#111827"/>
      `;

    // ================= ĐỨC =================
    case 'de-1954':
      return `<rect x="0" y="0" width="320" height="275" fill="${p}"/>`;

    case 'de-1990':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>
        ${!isBack ? `
          <!-- Đúng hình học 1:1 của ảnh de-1990.png: Vai trái -> Đỉnh nhọn dưới Trefoil -> Bậc ngang dưới DFB -> Vai phải -->
          <polyline points="26,64 72,64 134,116 146,98 206,98 250,58 294,58" fill="none" stroke="#111827" stroke-width="11" stroke-linejoin="miter"/>
          <polyline points="26,75 72,75 134,127 146,109 206,109 250,69 294,69" fill="none" stroke="#DD0000" stroke-width="11" stroke-linejoin="miter"/>
          <polyline points="26,86 72,86 134,138 146,120 206,120 250,80 294,80" fill="none" stroke="#FFCE00" stroke-width="11" stroke-linejoin="miter"/>
        ` : ''}
        <g stroke="#111827" stroke-width="3.2">
          <line x1="118" y1="27" x2="78" y2="42"/><line x1="122" y1="32" x2="82" y2="47"/>
          <line x1="202" y1="27" x2="242" y2="42"/><line x1="198" y1="32" x2="238" y2="47"/>
        </g>
      `;

    case 'de-1994':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>
        ${!isBack ? `
          <!-- Lưới kim cương Vàng - Đỏ - Đen phủ vai và ngực trên đúng ảnh de-1994-shirt.jpg -->
          <g>
            <polygon points="72,38 102,28 116,48 86,58" fill="#FACC15"/><polygon points="102,28 132,38 116,58 86,48" fill="#FACC15"/>
            <polygon points="248,38 218,28 204,48 234,58" fill="#FACC15"/><polygon points="218,28 188,38 204,58 234,48" fill="#FACC15"/>
            <polygon points="146,52 160,42 174,52 160,64" fill="#FACC15"/>
            <polygon points="58,56 88,46 102,68 72,78" fill="#DD0000"/><polygon points="102,48 132,58 118,80 88,68" fill="#DD0000"/>
            <polygon points="132,58 160,64 160,84 132,78" fill="#DD0000"/><polygon points="188,58 160,64 160,84 188,78" fill="#DD0000"/>
            <polygon points="218,48 188,58 202,80 232,68" fill="#DD0000"/><polygon points="262,56 232,46 218,68 248,78" fill="#DD0000"/>
            <polygon points="44,74 74,64 88,88 58,98" fill="#111827"/><polygon points="88,68 118,78 104,100 74,90" fill="#111827"/>
            <polygon points="118,78 146,84 132,104 104,98" fill="#111827"/><polygon points="146,84 160,82 174,84 160,104" fill="#111827"/>
            <polygon points="202,78 174,84 188,104 216,98" fill="#111827"/><polygon points="232,68 202,78 216,100 246,90" fill="#111827"/>
            <polygon points="276,74 246,64 232,88 262,98" fill="#111827"/>
          </g>
        ` : ''}
      `;

    case 'de-2014':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>
        ${!isBack ? `
          <!-- Khối chữ V đỏ 3 sắc độ viền đen trên & viền vàng đồng dưới đúng ảnh de-2014-shirt.jpg -->
          <polygon points="82,64 160,96 238,64 238,70 160,102 82,70" fill="#111827"/>
          <polygon points="82,70 160,102 238,70 238,84 160,116 82,84" fill="#7F1D1D"/>
          <polygon points="82,84 160,116 238,84 238,98 160,130 82,98" fill="#B91C1C"/>
          <polygon points="82,98 160,130 238,98 238,110 160,142 82,110" fill="#DC2626"/>
          <polyline points="82,112 160,144 238,112" fill="none" stroke="#CA8A04" stroke-width="3.2"/>
          <polyline points="84,58 160,90 236,58" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
        ` : `
          <path d="M 80,56 Q 160,48 240,56" fill="none" stroke="#CA8A04" stroke-width="4"/>
        `}
        <g stroke="#111827" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="68"/><line x1="124" y1="32" x2="60" y2="73"/><line x1="128" y1="37" x2="64" y2="78"/>
          <line x1="200" y1="27" x2="264" y2="68"/><line x1="196" y1="32" x2="260" y2="73"/><line x1="192" y1="37" x2="256" y2="78"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#111827" stroke-width="8"/>
        <path d="${geo.leftCuff}" stroke="#B91C1C" stroke-width="2.5"/>
        <path d="${geo.rightCuff}" stroke="#111827" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#B91C1C" stroke-width="2.5"/>
      `;

    // ================= PHÁP (ĐỐI CHIẾU 1:1 — DẢI ĐỎ TRÊN, 3 SỌC TRẮNG DƯỚI!) =================
    case 'fr-1984':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        ${!isBack ? `
          <!-- 1 dải đỏ dày phía TRÊN (y=90..112) & 3 vạch trắng mảnh phía DƯỚI đúng ảnh fr-1984-shirt.png -->
          <rect x="80" y="90" width="160" height="22" fill="${s}"/>
          <rect x="80" y="126" width="160" height="3.5" fill="#FFFFFF"/>
          <rect x="80" y="142" width="160" height="3.5" fill="#FFFFFF"/>
          <rect x="80" y="158" width="160" height="3.5" fill="#FFFFFF"/>
        ` : ''}
        <g stroke="#FFFFFF" stroke-width="3.6">
          <line x1="112" y1="29" x2="24" y2="86"/><line x1="118" y1="34" x2="30" y2="91"/><line x1="124" y1="39" x2="36" y2="96"/>
          <line x1="208" y1="29" x2="296" y2="86"/><line x1="202" y1="34" x2="290" y2="91"/><line x1="196" y1="39" x2="284" y2="96"/>
        </g>
      `;

    case 'fr-1998':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        ${!isBack ? `
          <!-- 1 dải đỏ dày phía TRÊN (y=102..118) & 3 vạch trắng phía DƯỚI đúng 100% ảnh fr-1998.png! -->
          <rect x="80" y="102" width="160" height="16" fill="${s}"/>
          <rect x="80" y="132" width="160" height="4.5" fill="#FFFFFF"/>
          <rect x="80" y="152" width="160" height="4.5" fill="#FFFFFF"/>
          <rect x="80" y="172" width="160" height="4.5" fill="#FFFFFF"/>
        ` : ''}
        <!-- Đường chỉ trắng viền vai & 3 sọc trắng-đỏ trên tay + bo ống tay trắng bản rộng kẻ đỏ -->
        <path d="M 116,32 Q 92,58 82,92" fill="none" stroke="#FFFFFF" stroke-width="2"/>
        <path d="M 204,32 Q 228,58 238,92" fill="none" stroke="#FFFFFF" stroke-width="2"/>
        <g stroke="#FFFFFF" stroke-width="6">
          <line x1="96" y1="35" x2="24" y2="84"/><line x1="224" y1="35" x2="296" y2="84"/>
        </g>
        <g stroke="#EF4444" stroke-width="2.5">
          <line x1="96" y1="35" x2="24" y2="84"/><line x1="224" y1="35" x2="296" y2="84"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="16"/>
        <path d="${geo.leftCuff}" stroke="#EF4444" stroke-width="3"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="16"/>
        <path d="${geo.rightCuff}" stroke="#EF4444" stroke-width="3"/>
      `;

    case 'fr-2006':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Dải cánh nơ sọc mảnh nửa trái Xanh dương - nửa phải Đỏ + hai đường cong Đỏ Teamgeist đúng ảnh fr-2006-shirt.jpg -->
        ${!isBack ? `
          <polygon points="94,104 160,112 160,126 94,136" fill="#1D4ED8" opacity="0.55"/>
          <polygon points="226,104 160,112 160,126 226,136" fill="#DC2626" opacity="0.55"/>
        ` : ''}
        <path d="M 92,86 Q 100,170 112,246" fill="none" stroke="#DC2626" stroke-width="5"/>
        <path d="M 228,86 Q 220,170 208,246" fill="none" stroke="#DC2626" stroke-width="5"/>
        <path d="M 122,32 Q 94,40 84,56" fill="none" stroke="#DC2626" stroke-width="6"/>
        <path d="M 198,32 Q 226,40 236,56" fill="none" stroke="#DC2626" stroke-width="6"/>
        <g stroke="#1D4ED8" stroke-width="3.2">
          <line x1="62" y1="56" x2="24" y2="92"/><line x1="258" y1="56" x2="296" y2="92"/>
        </g>
      `;

    case 'fr-2018':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Hai cánh tay raglan dệt vân sóng xanh biển sáng đúng ảnh fr-2018f-shirt.jpg -->
        <path d="M 0,0 L 124,25 C 102,54 88,82 82,115 L 0,145 Z" fill="#1E40AF"/>
        <path d="M 320,0 L 196,25 C 218,54 232,82 238,115 L 320,145 Z" fill="#1E40AF"/>
        <g stroke="#3B82F6" stroke-width="1.6" opacity="0.65">
          <line x1="22" y1="84" x2="92" y2="44"/><line x1="28" y1="94" x2="98" y2="54"/><line x1="36" y1="104" x2="102" y2="64"/>
          <line x1="298" y1="84" x2="228" y2="44"/><line x1="292" y1="94" x2="222" y2="54"/><line x1="284" y1="104" x2="218" y2="64"/>
        </g>
      `;

    // ================= Ý =================
    case 'it-1982':
      return `<rect x="0" y="0" width="320" height="275" fill="${p}"/>`;

    case 'it-1994':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <g fill="#1D4ED8" opacity="0.35">
          <circle cx="116" cy="84" r="10"/><circle cx="160" cy="116" r="10"/><circle cx="204" cy="84" r="10"/>
          <circle cx="116" cy="156" r="10"/><circle cx="160" cy="188" r="10"/><circle cx="204" cy="156" r="10"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="6"/>
        <path d="${geo.leftCuff}" stroke="#16A34A" stroke-width="4" stroke-dasharray="6 6"/>
        <path d="${geo.leftCuff}" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 8"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#16A34A" stroke-width="4" stroke-dasharray="6 6"/>
        <path d="${geo.rightCuff}" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 8"/>
      `;

    case 'it-2006':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <path d="M 80,68 C 108,76 108,124 84,158 L 76,112 Z" fill="#0B132B" opacity="0.82"/>
        <path d="M 240,68 C 212,76 212,124 236,158 L 244,112 Z" fill="#0B132B" opacity="0.82"/>
      `;

    // ================= ANH =================
    case 'en-1966':
      return `<rect x="0" y="0" width="320" height="275" fill="${p}"/>`;

    case 'en-1990':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <g fill="#E2E8F0" opacity="0.45">
          <polygon points="116,80 130,94 116,108 102,94"/><polygon points="160,80 174,94 160,108 146,94"/><polygon points="204,80 218,94 204,108 190,94"/>
          <polygon points="138,118 152,132 138,146 124,132"/><polygon points="182,118 196,132 182,146 168,132"/>
          <polygon points="116,156 130,170 116,184 102,170"/><polygon points="160,156 174,170 160,184 146,170"/><polygon points="204,156 218,170 204,184 190,170"/>
        </g>
        <!-- Bo ống tay dệt băng kim cương xanh navy đúng ảnh en-1990-shirt.png -->
        <path d="${geo.leftCuff}" stroke="#1E3A8A" stroke-width="9" stroke-dasharray="7 3"/>
        <path d="${geo.rightCuff}" stroke="#1E3A8A" stroke-width="9" stroke-dasharray="7 3"/>
      `;

    case 'en-1998':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Hai mảng cong màu đỏ viền xanh đen ôm dọc hai bên sườn + băng xanh đen ở ống tay đúng ảnh en-1998-shirt.jpg -->
        <path d="M 82,88 Q 104,136 86,216 L 80,216 Z" fill="#B91C1C"/>
        <path d="M 238,88 Q 216,136 234,216 L 240,216 Z" fill="#B91C1C"/>
        <line x1="82" y1="92" x2="84" y2="220" stroke="#0F172A" stroke-width="3.5"/>
        <line x1="238" y1="92" x2="236" y2="220" stroke="#0F172A" stroke-width="3.5"/>
        <path d="${geo.leftCuff}" stroke="#0F172A" stroke-width="14"/>
        <path d="${geo.rightCuff}" stroke="#0F172A" stroke-width="14"/>
      `;

    // ================= HÀ LAN =================
    case 'nl-1974':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Đúng 2 sọc đen dọc vai-tay áo số 14 của Cruyff đúng ảnh nl-1974-real.jpg -->
        <g stroke="#111827" stroke-width="3.8">
          <line x1="116" y1="28" x2="24" y2="86"/><line x1="122" y1="33" x2="30" y2="91"/>
          <line x1="204" y1="28" x2="296" y2="86"/><line x1="198" y1="33" x2="290" y2="91"/>
        </g>
      `;

    case 'nl-1988':
      {
        let chevrons = `<rect x="0" y="0" width="320" height="275" fill="${p}"/>`;
        const cols = [104, 160, 216];
        for (const cx of cols) {
          for (let y = 54; y < 260; y += 34) {
            chevrons += `
              <polygon points="${cx - 28},${y + 20} ${cx},${y} ${cx},${y + 16} ${cx - 28},${y + 36}" fill="#FED7AA" opacity="0.65"/>
              <polygon points="${cx + 28},${y + 20} ${cx},${y} ${cx},${y + 16} ${cx + 28},${y + 36}" fill="#C2410C" opacity="0.45"/>
            `;
          }
        }
        chevrons += `
          <g stroke="#FFFFFF" stroke-width="3.6">
            <line x1="114" y1="28" x2="24" y2="86"/><line x1="120" y1="33" x2="30" y2="91"/><line x1="126" y1="38" x2="36" y2="96"/>
            <line x1="206" y1="28" x2="296" y2="86"/><line x1="200" y1="33" x2="290" y2="91"/><line x1="194" y1="38" x2="284" y2="96"/>
          </g>
        `;
        return chevrons;
      }

    case 'nl-2014':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#172554"/>
        <!-- Dải chữ V lớn chuyển sắc từ xanh lam sáng trên vai xuống xanh đen ở gấu đúng ảnh nl-2014-real.jpg -->
        <polygon points="0,20 160,96 320,20 320,66 160,142 0,66" fill="#2563EB"/>
        <polygon points="0,66 160,142 320,66 320,116 160,192 0,116" fill="#1D4ED8"/>
        <polygon points="0,116 160,192 320,116 320,170 160,246 0,170" fill="#1E3A8A"/>
      `;

    // ================= TÂY BAN NHA =================
    case 'es-1994':
      {
        let mesh = `<rect x="0" y="0" width="320" height="275" fill="${p}"/>`;
        if (!isBack) {
          for (let y = 36; y < 258; y += 14) {
            mesh += `
              <polygon points="92,${y} 104,${y + 7} 92,${y + 14} 80,${y + 7}" fill="#0F172A"/>
              <polygon points="114,${y} 126,${y + 7} 114,${y + 14} 102,${y + 7}" fill="#EAB308"/>
            `;
          }
        }
        return mesh;
      }

    case 'es-2010':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- 3 sọc vàng trên vai + 3 vạch vàng ở gấu tay kèm viền xanh dương đúng ảnh es-2010.png -->
        <g stroke="#FACC15" stroke-width="3.6">
          <line x1="120" y1="27" x2="68" y2="54"/><line x1="124" y1="32" x2="72" y2="59"/><line x1="128" y1="37" x2="76" y2="64"/>
          <line x1="200" y1="27" x2="252" y2="54"/><line x1="196" y1="32" x2="248" y2="59"/><line x1="192" y1="37" x2="244" y2="64"/>
          <line x1="24" y1="88" x2="38" y2="76"/><line x1="30" y1="96" x2="44" y2="84"/><line x1="36" y1="104" x2="50" y2="92"/>
          <line x1="296" y1="88" x2="282" y2="76"/><line x1="290" y1="96" x2="276" y2="84"/><line x1="284" y1="104" x2="270" y2="92"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#1D4ED8" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#1D4ED8" stroke-width="6"/>
      `;

    case 'es-2024':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <path d="M 94,160 L 84,256 L 96,256 Z" fill="#FDE047"/>
        <path d="M 226,160 L 236,256 L 224,256 Z" fill="#FDE047"/>
        <g stroke="#FDE047" stroke-width="3.8">
          <line x1="120" y1="27" x2="58" y2="64"/><line x1="124" y1="32" x2="62" y2="69"/><line x1="128" y1="37" x2="66" y2="74"/>
          <line x1="200" y1="27" x2="262" y2="64"/><line x1="196" y1="32" x2="258" y2="69"/><line x1="192" y1="37" x2="254" y2="74"/>
        </g>
      `;

    case 'es-2026':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <rect x="0" y="20" width="84" height="125" fill="#0A1A4F"/>
        <rect x="236" y="20" width="84" height="125" fill="#0A1A4F"/>
        <g stroke="#FACC15" stroke-width="1.2" opacity="0.35">
          <line x1="104" y1="20" x2="104" y2="270"/><line x1="120" y1="20" x2="120" y2="270"/><line x1="136" y1="20" x2="136" y2="270"/>
          <line x1="152" y1="20" x2="152" y2="270"/><line x1="168" y1="20" x2="168" y2="270"/><line x1="184" y1="20" x2="184" y2="270"/>
          <line x1="200" y1="20" x2="200" y2="270"/><line x1="216" y1="20" x2="216" y2="270"/>
        </g>
        <g stroke="#FACC15" stroke-width="3.8">
          <line x1="120" y1="27" x2="58" y2="64"/><line x1="124" y1="32" x2="62" y2="69"/><line x1="128" y1="37" x2="66" y2="74"/>
          <line x1="200" y1="27" x2="262" y2="64"/><line x1="196" y1="32" x2="258" y2="69"/><line x1="192" y1="37" x2="254" y2="74"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#FACC15" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#FACC15" stroke-width="6"/>
      `;

    // ================= BỒ ĐÀO NHA =================
    case 'pt-1966':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="8"/>
      `;

    case 'pt-2004':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Hai đường chỉ vàng chạy từ cổ dọc suốt xuống gấu áo đúng ảnh pt-2004-shirt.jpg -->
        <path d="M 122,30 C 102,48 98,74 100,258" fill="none" stroke="#FACC15" stroke-width="2.6"/>
        <path d="M 198,30 C 218,48 222,74 220,258" fill="none" stroke="#FACC15" stroke-width="2.6"/>
        <path d="${geo.leftCuff}" stroke="#15803D" stroke-width="7"/>
        <path d="${geo.rightCuff}" stroke="#15803D" stroke-width="7"/>
      `;

    case 'pt-2016':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <path d="M 0,0 L 124,25 C 102,54 88,82 82,115 L 0,145 Z" fill="${s}"/>
        <path d="M 320,0 L 196,25 C 218,54 232,82 238,115 L 320,145 Z" fill="${s}"/>
        <line x1="84" y1="185" x2="84" y2="256" stroke="#15803D" stroke-width="3.5"/>
        <line x1="236" y1="185" x2="236" y2="256" stroke="#15803D" stroke-width="3.5"/>
      `;

    // ================= CROATIA =================
    case 'hr-1998':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>
        ${!isBack ? `
          <!-- Cánh cờ bàn cờ Đỏ - Trắng bay lượn từ vai/tay trái ảnh vắt chéo qua giữa ngực đúng ảnh hr-1998.png -->
          <g fill="#DC2626">
            <polygon points="82,34 112,48 96,72 68,56"/>
            <polygon points="112,48 142,64 126,88 96,72" fill="#FFFFFF"/>
            <polygon points="142,64 176,72 168,98 126,88"/>
            <polygon points="52,68 86,84 72,110 38,92"/>
            <polygon points="116,92 152,106 142,132 106,118"/>
            <polygon points="152,106 184,112 180,138 142,132" fill="#DC2626"/>
            <polygon points="86,116 122,132 112,158 78,140"/>
            <polygon points="136,138 178,148 174,174 132,162"/>
            <polygon points="24,82 50,96 38,120 16,104"/>
          </g>
        ` : ''}
        <path d="${geo.leftCuff}" stroke="#DC2626" stroke-width="6"/>
        <path d="${geo.leftCuff}" stroke="#1D4ED8" stroke-width="2.5"/>
        <path d="${geo.rightCuff}" stroke="#DC2626" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#1D4ED8" stroke-width="2.5"/>
      `;

    case 'hr-2018':
      {
        let svg = `<rect x="0" y="0" width="320" height="275" fill="#FFFFFF"/>`;
        const sz = 34;
        for (let y = 26; y < 262; y += sz) {
          for (let x = 80; x < 244; x += sz) {
            const r = Math.floor((y - 26) / sz);
            const c = Math.floor((x - 80) / sz);
            if ((r + c) % 2 === 0) {
              svg += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${p}"/>`;
            }
          }
        }
        svg += `
          <path d="M 0,0 L 124,25 C 102,54 88,82 82,115 L 0,145 Z" fill="${p}"/>
          <path d="M 320,0 L 196,25 C 218,54 232,82 238,115 L 320,145 Z" fill="${p}"/>
        `;
        if (isBack) svg += `<rect x="106" y="76" width="108" height="110" rx="8" fill="${p}"/>`;
        return svg;
      }

    // ================= NHẬT BẢN =================
    case 'jp-1998':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Vân lửa chìm trên thân & đường piping trắng từ cổ xuống nách + ngọn lửa đỏ viền trắng trên tay đúng ảnh jp-1998.png -->
        <g stroke="#2563EB" stroke-width="2" fill="none" opacity="0.45">
          <path d="M110,245 Q102,170 124,130 Q116,180 138,245"/><path d="M160,245 Q150,160 172,115 Q166,175 186,245"/>
          <path d="M204,245 Q196,175 216,135"/>
        </g>
        <path d="M 118,32 Q 92,62 80,108" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>
        <path d="M 202,32 Q 228,62 240,108" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>
        <path d="M 24,84 Q 54,54 76,72 Q 54,82 64,102 Q 40,92 26,108 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.2"/>
        <path d="M 296,84 Q 266,54 244,72 Q 266,82 256,102 Q 280,92 294,108 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.2"/>
      `;

    case 'jp-2010':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        ${!isBack ? `<rect x="143" y="40" width="34" height="22" fill="#DC2626"/>` : `<rect x="144" y="25" width="32" height="14" fill="#DC2626"/>`}
        <!-- Vân lông quạ xanh navy đậm trên thân -->
        <g fill="#172554" opacity="0.42">
          <ellipse cx="122" cy="112" rx="22" ry="8" transform="rotate(-24 122 112)"/>
          <ellipse cx="188" cy="128" rx="24" ry="9" transform="rotate(22 188 128)"/>
          <ellipse cx="134" cy="168" rx="26" ry="9" transform="rotate(-18 134 168)"/>
          <ellipse cx="192" cy="186" rx="22" ry="8" transform="rotate(25 192 186)"/>
        </g>
        <g stroke="#FFFFFF" stroke-width="3.6">
          <line x1="120" y1="27" x2="58" y2="64"/><line x1="124" y1="32" x2="62" y2="69"/><line x1="128" y1="37" x2="66" y2="74"/>
          <line x1="200" y1="27" x2="262" y2="64"/><line x1="196" y1="32" x2="258" y2="69"/><line x1="192" y1="37" x2="254" y2="74"/>
        </g>
      `;

    case 'jp-2022':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        ${!isBack ? `
          <!-- Mảng gấp giấy Origami kẻ sọc mảnh trắng-xanh + sườn đỏ đúng ảnh jp-2022-real.png -->
          <g stroke="#BFDBFE" stroke-width="1.5" fill="rgba(147,197,253,0.16)">
            <polygon points="88,76 136,52 122,102"/><polygon points="136,52 182,84 122,102"/>
            <polygon points="182,84 228,58 214,108"/><polygon points="92,134 146,106 134,158"/>
            <polygon points="146,106 196,138 134,158"/><polygon points="196,138 234,114 220,166"/>
            <polygon points="96,196 152,168 140,222"/><polygon points="152,168 208,198 140,222"/>
            <polygon points="172,226 226,198 212,248"/>
          </g>
        ` : ''}
        <rect x="80" y="120" width="6" height="138" fill="#DC2626"/>
        <rect x="234" y="120" width="6" height="138" fill="#DC2626"/>
        <path d="M 84,254 Q 160,263 236,254" fill="none" stroke="#DC2626" stroke-width="4.5"/>
        <g stroke="#FFFFFF" stroke-width="3.6">
          <line x1="120" y1="27" x2="58" y2="64"/><line x1="124" y1="32" x2="62" y2="69"/><line x1="128" y1="37" x2="66" y2="74"/>
          <line x1="200" y1="27" x2="262" y2="64"/><line x1="196" y1="32" x2="258" y2="69"/><line x1="192" y1="37" x2="254" y2="74"/>
        </g>
      `;

    // ================= HÀN QUỐC =================
    case 'kr-2002':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- 2 tam giác trắng đầu vai + 2 dải trắng lớn dọc sườn + lưới đường cong trắng đúng 100% ảnh kr-2002-shirt.jpg -->
        <polygon points="118,34 88,46 112,48" fill="#FFFFFF"/>
        <polygon points="202,34 232,46 208,48" fill="#FFFFFF"/>
        <path d="M 82,92 L 96,128 L 106,214 L 82,198 Z" fill="#FFFFFF"/>
        <path d="M 238,92 L 224,128 L 214,214 L 238,198 Z" fill="#FFFFFF"/>
        ${!isBack ? `
          <g stroke="#FFFFFF" stroke-width="0.9" fill="none" opacity="0.72">
            <line x1="176" y1="42" x2="184" y2="195"/><line x1="186" y1="44" x2="194" y2="195"/>
            <line x1="196" y1="46" x2="204" y2="195"/><line x1="206" y1="48" x2="214" y2="195"/>
            <path d="M 96,152 Q 165,102 224,114"/><path d="M 98,170 Q 165,120 222,132"/>
            <path d="M 100,188 Q 165,138 220,150"/><path d="M 102,206 Q 165,156 218,168"/>
            <path d="M 104,224 Q 165,174 216,186"/><path d="M 110,242 Q 165,192 214,204"/>
          </g>
        ` : ''}
      `;

    case 'kr-2022':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <g stroke="#0F172A" stroke-width="5.5" stroke-linecap="round">
          <path d="M 32,74 Q 58,66 86,74"/><path d="M 24,88 Q 52,80 80,88"/><path d="M 38,104 Q 58,98 78,104"/>
          <path d="M 288,74 Q 262,66 234,74"/><path d="M 296,88 Q 268,80 240,88"/><path d="M 282,104 Q 262,98 242,104"/>
        </g>
      `;

    // ================= URUGUAY =================
    case 'uy-1930':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="9"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="9"/>
      `;

    case 'uy-2010':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Hình Mặt trời tháng Năm in chìm lặp lại + hai vạt vàng kim ở hông dưới đúng ảnh uy-2010-shirt.jpg -->
        <g fill="#38BDF8" opacity="0.45">
          <circle cx="116" cy="116" r="11"/><circle cx="160" cy="116" r="11"/><circle cx="204" cy="116" r="11"/>
          <circle cx="138" cy="156" r="11"/><circle cx="182" cy="156" r="11"/>
          <circle cx="116" cy="196" r="11"/><circle cx="160" cy="196" r="11"/><circle cx="204" cy="196" r="11"/>
        </g>
        <path d="M 94,186 Q 102,226 112,248 L 90,242 Z" fill="#EAB308"/>
        <path d="M 226,186 Q 218,226 208,248 L 230,242 Z" fill="#EAB308"/>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="9"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="9"/>
      `;

    // ================= MEXICO =================
    case 'mx-1998':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        ${!isBack ? `
          <!-- Gương mặt Thần Mặt Trời Tonatiuh trong vòng tròn Đá Aztec đúng ảnh mx-1998.png -->
          <g stroke="#022C16" fill="none" opacity="0.62">
            <circle cx="160" cy="166" r="76" stroke-width="5"/>
            <circle cx="160" cy="166" r="56" stroke-width="4"/>
            <!-- Hai mắt, khuyên tai tròn & lưỡi đá nghi lễ -->
            <ellipse cx="138" cy="146" rx="12" ry="7" stroke-width="3.5"/>
            <circle cx="138" cy="146" r="3.5" fill="#022C16"/>
            <ellipse cx="182" cy="146" rx="12" ry="7" stroke-width="3.5"/>
            <circle cx="182" cy="146" r="3.5" fill="#022C16"/>
            <circle cx="96" cy="168" r="12" stroke-width="4"/>
            <circle cx="224" cy="168" r="12" stroke-width="4"/>
            <rect x="134" y="172" width="52" height="14" rx="5" stroke-width="3.5"/>
            <path d="M 148,186 L 160,224 L 172,186 Z" fill="rgba(2,44,22,0.35)" stroke-width="3.5"/>
          </g>
        ` : ''}
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="9"/>
        <path d="${geo.leftCuff}" stroke="#DC2626" stroke-width="3"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="9"/>
        <path d="${geo.rightCuff}" stroke="#DC2626" stroke-width="3"/>
      `;

    case 'mx-2022':
      return `
        <rect x="0" y="0" width="320" height="275" fill="${p}"/>
        <!-- Hoa văn cổ thư xoắn ốc & lông vũ đỏ rượu vang phủ kín cả thân lẫn hai tay áo đúng ảnh mx-2022-real.jpg -->
        <g stroke="${s}" stroke-width="2" fill="none" opacity="0.58">
          <path d="M40,76 Q65,56 85,82 M280,76 Q255,56 235,82"/>
          <path d="M92,72 Q125,52 142,88 T196,76 T232,96"/>
          <path d="M88,118 Q118,96 146,126 T204,114 T234,136"/>
          <path d="M90,164 Q124,142 154,172 T212,158"/>
          <path d="M92,210 Q128,188 162,218 T224,204"/>
          <circle cx="116" cy="96" r="7"/><circle cx="188" cy="102" r="7"/>
          <circle cx="132" cy="148" r="8"/><circle cx="196" cy="142" r="7"/>
          <circle cx="118" cy="192" r="7"/><circle cx="184" cy="196" r="8"/>
        </g>
        <g stroke="${s}" stroke-width="3.6">
          <line x1="120" y1="27" x2="58" y2="64"/><line x1="124" y1="32" x2="62" y2="69"/><line x1="128" y1="37" x2="66" y2="74"/>
          <line x1="200" y1="27" x2="262" y2="64"/><line x1="196" y1="32" x2="258" y2="69"/><line x1="192" y1="37" x2="254" y2="74"/>
        </g>
      `;

    // ================= NIGERIA =================
    case 'ng-1994':
      {
        let blocks = `<rect x="0" y="0" width="320" height="275" fill="#F8FAFC"/>`;
        for (let row = 0; row < 5; row++) {
          const y = 46 + row * 42;
          for (let col = 0; col < 5; col++) {
            if ((row + col) % 2 === 0) {
              const x = 82 + col * 32;
              blocks += `
                <rect x="${x}" y="${y}" width="26" height="38" fill="none" stroke="#111827" stroke-width="1.6"/>
                <line x1="${x}" y1="${y + 10}" x2="${x + 26}" y2="${y + 10}" stroke="#15803D" stroke-width="4"/>
                <line x1="${x}" y1="${y + 20}" x2="${x + 26}" y2="${y + 20}" stroke="#111827" stroke-width="3"/>
                <line x1="${x}" y1="${y + 30}" x2="${x + 26}" y2="${y + 30}" stroke="#15803D" stroke-width="4"/>
              `;
            }
          }
        }
        blocks += `
          <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="11"/>
          <path d="${geo.leftCuff}" stroke="#15803D" stroke-width="4" stroke-dasharray="5 4"/>
          <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="11"/>
          <path d="${geo.rightCuff}" stroke="#15803D" stroke-width="4" stroke-dasharray="5 4"/>
        `;
        return blocks;
      }

    case 'ng-2018':
      return `
        <rect x="78" y="20" width="164" height="255" fill="#84FF33"/>
        <path d="M 0,0 L 124,25 C 102,54 88,82 82,118 L 0,148 Z" fill="#FFFFFF"/>
        <path d="M 320,0 L 196,25 C 218,54 232,82 238,118 L 320,148 Z" fill="#FFFFFF"/>
        <g stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linejoin="miter">
          <polyline points="82,62 108,108 134,62 160,108 186,62 212,108 238,62"/>
          <polyline points="82,110 108,156 134,110 160,156 186,110 212,156 238,110"/>
          <polyline points="82,158 108,204 134,158 160,204 186,158 212,204 238,158"/>
          <polyline points="82,206 108,252 134,206 160,252 186,206 212,252 238,206"/>
        </g>
        <g stroke="#111827" stroke-width="7" fill="none" stroke-linejoin="miter">
          <polyline points="18,66 48,88 78,60"/><polyline points="22,90 52,112 80,84"/>
          <polyline points="302,66 272,88 242,60"/><polyline points="298,90 268,112 240,84"/>
        </g>
      `;

    case 'arg-2026-away':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#0D111A"/>
        <!-- Họa tiết hoa văn Baroque uốn lượn xanh coban & xanh thiên thanh phủ thân + tay áo đúng 100% ảnh ARG-away.jpg -->
        <g fill="none" stroke-linecap="round">
          <path d="M 110,56 C 145,38 195,58 186,96 C 178,124 134,118 128,90 C 124,72 146,62 162,74" stroke="#2244E6" stroke-width="6.5" opacity="0.92"/>
          <path d="M 114,58 C 146,42 190,62 182,94 C 174,118 138,112 132,88" stroke="#5EA6FF" stroke-width="2.2" opacity="0.88"/>
          <path d="M 96,122 C 138,154 206,122 224,72 C 234,98 202,158 152,188 C 122,206 106,232 114,260" stroke="#2244E6" stroke-width="7.5" opacity="0.9"/>
          <path d="M 98,125 C 140,152 202,122 222,78 C 226,106 198,154 150,184 C 122,202 110,230 118,258" stroke="#64ADFF" stroke-width="2.4" opacity="0.85"/>
          <path d="M 222,196 C 194,162 152,180 156,216 C 160,244 202,254 218,228 C 228,212 206,192 186,204" stroke="#2244E6" stroke-width="7" opacity="0.92"/>
          <path d="M 218,198 C 192,168 158,184 162,216 C 166,238 198,248 214,226" stroke="#64ADFF" stroke-width="2.2" opacity="0.88"/>
          <path d="M 98,176 C 122,156 154,162 140,196 C 128,224 98,228 90,254" stroke="#1E3ED8" stroke-width="5.5" opacity="0.88"/>
          <path d="M 184,126 C 216,136 236,158 228,192" stroke="#2852F0" stroke-width="5.2" opacity="0.88"/>
          <!-- Hoa văn uốn trên hai tay áo -->
          <path d="M 24,84 C 52,62 82,78 70,112 C 60,132 34,128 24,142" stroke="#2244E6" stroke-width="5.2" opacity="0.9"/>
          <path d="M 28,86 C 52,68 76,82 66,110" stroke="#64ADFF" stroke-width="1.8" opacity="0.85"/>
          <path d="M 296,84 C 268,62 238,78 250,112 C 260,132 286,128 296,142" stroke="#2244E6" stroke-width="5.2" opacity="0.9"/>
          <path d="M 292,86 C 268,68 244,82 254,110" stroke="#64ADFF" stroke-width="1.8" opacity="0.85"/>
        </g>
        <!-- 3 sọc trắng Adidas trên hai vai -->
        <g stroke="#FFFFFF" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#0D111A" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#0D111A" stroke-width="8"/>
      `;

    case 'ger-2026-away':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#152840"/>
        <!-- Vân chìm chữ V dệt jacquard + các chấm kim cương xanh ngọc nhỏ đúng ảnh GER-away.jpg -->
        <g stroke="#1E3B5A" stroke-width="6" fill="none" opacity="0.65">
          <polyline points="86,62 114,48 142,62 170,48 198,62 226,48"/>
          <polyline points="86,98 114,84 142,98 170,84 198,98 226,84"/>
          <polyline points="86,134 114,120 142,134 170,120 198,134 226,120"/>
          <polyline points="86,170 114,156 142,170 170,156 198,170 226,156"/>
          <polyline points="86,206 114,192 142,206 170,192 198,206 226,192"/>
          <polyline points="86,242 114,228 142,242 170,228 198,242 226,228"/>
        </g>
        <g fill="#73E5DA" opacity="0.92">
          <rect x="158" y="64" width="4" height="10" rx="2"/>
          <rect x="122" y="106" width="4" height="10" rx="2"/>
          <rect x="196" y="114" width="4" height="10" rx="2"/>
          <rect x="158" y="150" width="4" height="10" rx="2"/>
          <rect x="118" y="196" width="4" height="10" rx="2"/>
          <rect x="198" y="206" width="4" height="10" rx="2"/>
          <rect x="158" y="226" width="4" height="10" rx="2"/>
        </g>
        <g stroke="#73E5DA" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#73E5DA" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#73E5DA" stroke-width="8"/>
      `;

    case 'esp-2026-away':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F2F0E9"/>
        <g stroke="#6B1B2E" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#6B1B2E" stroke-width="9"/>
        <path d="${geo.leftCuff}" stroke="#D9BA58" stroke-width="2.4"/>
        <path d="${geo.rightCuff}" stroke="#6B1B2E" stroke-width="9"/>
        <path d="${geo.rightCuff}" stroke="#D9BA58" stroke-width="2.4"/>
      `;

    case 'fra-2026-away':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#CFECE6"/>
        <g stroke="#B8DDD5" stroke-width="1.2" opacity="0.6">
          <line x1="94" y1="30" x2="94" y2="255"/><line x1="108" y1="30" x2="108" y2="255"/>
          <line x1="122" y1="30" x2="122" y2="255"/><line x1="136" y1="30" x2="136" y2="255"/>
          <line x1="150" y1="30" x2="150" y2="255"/><line x1="164" y1="30" x2="164" y2="255"/>
          <line x1="178" y1="30" x2="178" y2="255"/><line x1="192" y1="30" x2="192" y2="255"/>
          <line x1="206" y1="30" x2="206" y2="255"/><line x1="220" y1="30" x2="220" y2="255"/>
        </g>
        <path d="M 102,42 L 82,58" stroke="#A66A38" stroke-width="1.8"/>
        <path d="M 218,42 L 238,58" stroke="#A66A38" stroke-width="1.8"/>
        <path d="${geo.leftCuff}" stroke="#1E3A8A" stroke-width="8"/>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="4.5"/>
        <path d="${geo.leftCuff}" stroke="#DC2626" stroke-width="2"/>
        <path d="${geo.rightCuff}" stroke="#1E3A8A" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="4.5"/>
        <path d="${geo.rightCuff}" stroke="#DC2626" stroke-width="2"/>
      `;

    case 'bra-2026-away':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#0E213C"/>
        <!-- Đồ họa đường sọc mảnh xanh điện hai bên hông & vai áo đúng ảnh BRA-away.jpg -->
        <g stroke="#1146C4" stroke-width="2.2" opacity="0.88">
          <line x1="88" y1="48" x2="88" y2="258"/><line x1="94" y1="44" x2="94" y2="258"/>
          <line x1="100" y1="42" x2="100" y2="178"/><line x1="106" y1="44" x2="106" y2="148"/>
          <line x1="112" y1="50" x2="112" y2="128"/><line x1="100" y1="192" x2="100" y2="258"/>
          <line x1="106" y1="204" x2="106" y2="258"/><line x1="112" y1="216" x2="112" y2="258"/>
          <line x1="232" y1="48" x2="232" y2="258"/><line x1="226" y1="44" x2="226" y2="258"/>
          <line x1="220" y1="42" x2="220" y2="178"/><line x1="214" y1="44" x2="214" y2="148"/>
          <line x1="208" y1="50" x2="208" y2="128"/><line x1="220" y1="192" x2="220" y2="258"/>
          <line x1="214" y1="204" x2="214" y2="258"/><line x1="208" y1="216" x2="208" y2="258"/>
          <line x1="42" y1="68" x2="42" y2="132"/><line x1="48" y1="64" x2="48" y2="132"/>
          <line x1="54" y1="60" x2="54" y2="132"/><line x1="60" y1="58" x2="60" y2="132"/>
          <line x1="278" y1="68" x2="278" y2="132"/><line x1="272" y1="64" x2="272" y2="132"/>
          <line x1="266" y1="60" x2="266" y2="132"/><line x1="260" y1="58" x2="260" y2="132"/>
        </g>
        <path d="M 80,152 L 90,164 L 86,244 L 78,244 Z" fill="#5CE0B8"/>
        <path d="M 240,152 L 230,164 L 234,244 L 242,244 Z" fill="#5CE0B8"/>
        <path d="M 102,42 L 80,58" stroke="#F4DF30" stroke-width="1.8"/>
        <path d="M 218,42 L 240,58" stroke="#F4DF30" stroke-width="1.8"/>
      `;

    // ================= NGA (RUSSIA 1988–2020 — MỖI 2 NĂM 1 MẪU CHUẨN ẢNH THẬT) =================
    case 'rus-2020-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#C9242D"/>
        <g fill="#B31B24" opacity="0.35">
          <ellipse cx="122" cy="128" rx="34" ry="18" transform="rotate(-14 122 128)"/>
          <ellipse cx="196" cy="162" rx="38" ry="20" transform="rotate(12 196 162)"/>
          <ellipse cx="136" cy="212" rx="36" ry="18" transform="rotate(-10 136 212)"/>
        </g>
        <g stroke="#FFFFFF" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="11"/>
        <path d="${geo.leftCuff}" stroke="#1D4ED8" stroke-width="4"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="11"/>
        <path d="${geo.rightCuff}" stroke="#1D4ED8" stroke-width="4"/>
      `;

    case 'rus-2018-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#D21D28"/>
        <!-- Dải sọc trắng đậm vắt chéo qua vai xuống hai ống tay (tri ân Olympic 1988) -->
        <path d="M 122,26 L 86,58 L 28,94 L 38,112 L 94,76 L 128,44 Z" fill="#FFFFFF"/>
        <path d="M 198,26 L 234,58 L 292,94 L 282,112 L 226,76 L 192,44 Z" fill="#FFFFFF"/>
        <g stroke="#FFFFFF" stroke-width="3.4">
          <line x1="118" y1="26" x2="66" y2="58"/><line x1="202" y1="26" x2="254" y2="58"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="6"/>
      `;

    case 'rus-2016-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#631A22"/>
        <!-- Họa tiết đại bàng hai đầu in chìm mờ toàn thân + 3 sọc vàng kim dọc hai sườn -->
        <g fill="#7A242E" opacity="0.45">
          <circle cx="118" cy="112" r="9"/><circle cx="160" cy="112" r="9"/><circle cx="202" cy="112" r="9"/>
          <circle cx="138" cy="152" r="9"/><circle cx="182" cy="152" r="9"/>
          <circle cx="118" cy="192" r="9"/><circle cx="160" cy="192" r="9"/><circle cx="202" cy="192" r="9"/>
          <circle cx="138" cy="232" r="9"/><circle cx="182" cy="232" r="9"/>
        </g>
        <g stroke="#C59B38" stroke-width="3">
          <line x1="86" y1="122" x2="86" y2="262"/><line x1="92" y1="122" x2="92" y2="262"/><line x1="98" y1="122" x2="98" y2="262"/>
          <line x1="222" y1="122" x2="222" y2="262"/><line x1="228" y1="122" x2="228" y2="262"/><line x1="234" y1="122" x2="234" y2="262"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#C59B38" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#C59B38" stroke-width="6"/>
      `;

    case 'rus-2014-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#9C1C23"/>
        <path d="M 86,250 L 234,92 L 234,132 L 122,258 Z" fill="#82141B" opacity="0.55"/>
        <g stroke="#E5D4A0" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#1E3A8A" stroke-width="7"/>
        <path d="${geo.leftCuff}" stroke="#FFFFFF" stroke-width="2.5"/>
        <path d="${geo.rightCuff}" stroke="#1E3A8A" stroke-width="7"/>
        <path d="${geo.rightCuff}" stroke="#FFFFFF" stroke-width="2.5"/>
      `;

    case 'rus-2012-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#DA1A20"/>
        <!-- Dải chéo quốc kỳ Nga (Trắng - Xanh - Đỏ) vắt từ vai trái sang hông phải -->
        <polygon points="104,48 114,48 214,258 204,258" fill="#FFFFFF"/>
        <polygon points="114,48 124,48 224,258 214,258" fill="#1D4ED8"/>
        <polygon points="124,48 131,48 231,258 224,258" fill="#991B1B"/>
        <g stroke="#EAB308" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
      `;

    case 'rus-2010-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#5E122C"/>
        <!-- Các đường kẻ ngang kép vàng kim đặc trưng mẫu 2009–2011 -->
        <g stroke="#C9A96E" stroke-width="1.8" opacity="0.82" fill="none">
          <path d="M 80,104 Q 160,96 240,104"/><path d="M 80,136 Q 160,128 240,136"/>
          <path d="M 80,168 Q 160,160 240,168"/><path d="M 80,200 Q 160,192 240,200"/>
          <path d="M 80,232 Q 160,224 240,232"/>
        </g>
        <g stroke="#FFFFFF" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        <path d="${geo.leftCuff}" stroke="#C9A96E" stroke-width="5"/>
        <path d="${geo.rightCuff}" stroke="#C9A96E" stroke-width="5"/>
      `;

    case 'rus-2008-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F3F4F6"/>
        <!-- Hai mảng cờ Nga (Xanh dương - Đỏ) đối xứng ngang ngực đúng ảnh EURO 2008 -->
        <rect x="86" y="114" width="44" height="10" fill="#1D4ED8"/>
        <rect x="86" y="124" width="44" height="10" fill="#DC2626"/>
        <rect x="190" y="114" width="44" height="10" fill="#1D4ED8"/>
        <rect x="190" y="124" width="44" height="10" fill="#DC2626"/>
        <path d="${geo.leftCuff}" stroke="#1D4ED8" stroke-width="4"/>
        <path d="${geo.rightCuff}" stroke="#1D4ED8" stroke-width="4"/>
      `;

    case 'rus-2006-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F1F3F6"/>
        <path d="M 96,42 Q 86,140 94,254" fill="none" stroke="#CBD5E1" stroke-width="2.2"/>
        <path d="M 224,42 Q 234,140 226,254" fill="none" stroke="#CBD5E1" stroke-width="2.2"/>
      `;

    case 'rus-2004-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F8FAFC"/>
        <!-- Đường viền cong xanh lam Nike Total 90 đặc trưng EURO 2004 -->
        <path d="M 118,34 C 98,64 98,162 104,236 Q 160,254 216,236 C 222,162 222,64 202,34" fill="none" stroke="#2546A0" stroke-width="2.6"/>
        <path d="${geo.leftCuff}" stroke="#2546A0" stroke-width="5"/>
        <path d="${geo.rightCuff}" stroke="#2546A0" stroke-width="5"/>
      `;

    case 'rus-2002-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F1F3F5"/>
        <path d="M 80,148 Q 96,178 92,256 L 78,256 Z" fill="#1E3A8A"/>
        <path d="M 240,148 Q 224,178 228,256 L 242,256 Z" fill="#1E3A8A"/>
        <path d="${geo.leftCuff}" stroke="#1E3A8A" stroke-width="5"/>
        <path d="${geo.rightCuff}" stroke="#1E3A8A" stroke-width="5"/>
      `;

    case 'rus-2000-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F8F9FA"/>
        <!-- Hai dải vai xanh dương đậm chạy dọc ra tay + bo tay xanh đen -->
        <path d="M 122,24 L 30,68 L 38,84 L 128,40 Z" fill="#1D4ED8"/>
        <path d="M 198,24 L 290,68 L 282,84 L 192,40 Z" fill="#1D4ED8"/>
        <path d="${geo.leftCuff}" stroke="#0F172A" stroke-width="8"/>
        <path d="${geo.rightCuff}" stroke="#0F172A" stroke-width="8"/>
      `;

    case 'rus-1998-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F2F4F6"/>
        <!-- Mảng sườn & dưới nách màu đỏ thẫm đúng mẫu Nike 1997–98 -->
        <path d="M 78,118 Q 102,158 96,258 L 74,258 Z" fill="#C81E2B"/>
        <path d="M 242,118 Q 218,158 224,258 L 246,258 Z" fill="#C81E2B"/>
        <path d="${geo.leftCuff}" stroke="#1E3A8A" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#1E3A8A" stroke-width="6"/>
      `;

    case 'rus-1996-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F4F5F7"/>
        <path d="${geo.leftCuff}" stroke="#1D4ED8" stroke-width="6"/>
        <path d="${geo.rightCuff}" stroke="#1D4ED8" stroke-width="6"/>
      `;

    case 'rus-1994-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#F8FAFC"/>
        <!-- Cánh biểu tượng Reebok Vector Xanh - Đỏ khổng lồ vắt chéo ngực & vai -->
        <polygon points="34,74 114,48 178,108 158,112 104,64 42,88" fill="#DC2626"/>
        <polygon points="24,96 108,68 122,82 40,114" fill="#1D4ED8"/>
        <polygon points="196,26 286,58 280,74 192,46" fill="#1D4ED8"/>
      `;

    case 'rus-1992-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#D91E28"/>
        <!-- 3 vạch dọc trắng to bản Adidas Equipment trên hai vai mẫu CIS EURO 1992 -->
        <g fill="#FFFFFF">
          <rect x="82" y="34" width="9" height="44"/><rect x="96" y="30" width="9" height="48"/><rect x="110" y="28" width="9" height="50"/>
          <rect x="201" y="28" width="9" height="50"/><rect x="215" y="30" width="9" height="48"/><rect x="229" y="34" width="9" height="44"/>
        </g>
        ${!isBack ? `<text x="160" y="108" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="16" fill="#FFFFFF" letter-spacing="2">CIS</text>` : ''}
      `;

    case 'rus-1990-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#DC1E28"/>
        <!-- Họa tiết vệt cọ loang trắng kinh điển Liên Xô World Cup 1990 -->
        <g stroke="#FFFFFF" stroke-width="4" opacity="0.45" fill="none" stroke-linecap="round">
          <path d="M 88,68 L 118,92 M 136,58 L 112,118 M 176,66 L 214,88 M 204,104 L 172,138"/>
          <path d="M 94,142 L 132,168 M 146,154 L 188,184 M 198,148 L 228,186"/>
          <path d="M 88,204 L 128,236 M 152,202 L 194,240 M 208,210 L 234,244"/>
          <path d="M 32,82 L 66,104 M 288,82 L 254,104"/>
        </g>
        <g stroke="#FFFFFF" stroke-width="3.4">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        ${!isBack ? `<text x="160" y="138" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="26" fill="#FFFFFF" letter-spacing="3">CCCP</text>` : ''}
      `;

    case 'rus-1988-home':
      return `
        <rect x="0" y="0" width="320" height="275" fill="#D91E2A"/>
        <!-- Họa tiết hình học khối lập phương Adidas 1988 huyền thoại (EURO 1988 & HCV Olympic) -->
        <g fill="#EC6872" opacity="0.42">
          <polygon points="84,84 114,66 114,102"/><polygon points="114,84 144,66 144,102"/><polygon points="144,84 174,66 174,102"/>
          <polygon points="174,84 204,66 204,102"/><polygon points="204,84 234,66 234,102"/>
          <polygon points="84,132 114,114 114,150"/><polygon points="114,132 144,114 144,150"/><polygon points="144,132 174,114 174,150"/>
          <polygon points="174,132 204,114 204,150"/><polygon points="204,132 234,114 234,150"/>
          <polygon points="84,180 114,162 114,198"/><polygon points="114,180 144,162 144,198"/><polygon points="144,180 174,162 174,198"/>
          <polygon points="174,180 204,162 204,198"/><polygon points="204,180 234,162 234,198"/>
          <polygon points="84,228 114,210 114,246"/><polygon points="144,228 174,210 174,246"/><polygon points="204,228 234,210 234,246"/>
        </g>
        <g stroke="#FFFFFF" stroke-width="3.6">
          <line x1="120" y1="27" x2="56" y2="65"/><line x1="124" y1="32" x2="60" y2="70"/><line x1="128" y1="37" x2="64" y2="75"/>
          <line x1="200" y1="27" x2="264" y2="65"/><line x1="196" y1="32" x2="260" y2="70"/><line x1="192" y1="37" x2="256" y2="75"/>
        </g>
        ${!isBack ? `<text x="160" y="138" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="26" fill="#FFFFFF" letter-spacing="3">CCCP</text>` : ''}
      `;

    default:
      return renderParametricWorldBody(kit, isBack, geo);
  }
}

function renderParametricWorldBody(kit, isBack, geo) {
  const p = kit.primary || '#1D4ED8';
  const s = kit.secondary || '#FFFFFF';
  const a = kit.accent || s;
  const wk = kit.worldKit || {};
  const la = wk.leftArm || p;
  const ra = wk.rightArm || la;
  const cuff = wk.cuffColor || s;
  const pat = wk.pattern || 'solid';
  const stripeCount = wk.stripeCount || 5;
  const bandY = wk.bandY || 98;
  const bandH = wk.bandH || 38;

  // Base torso
  let out = `<rect x="0" y="0" width="320" height="275" fill="${p}"/>`;

  // Optional vertical gradient fade when upper & lower torso differ smoothly
  if (pat === 'gradient' && s !== p) {
    const gid = `wg-${kit.id}`;
    out = `
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p}"/>
          <stop offset="48%" stop-color="${p}"/>
          <stop offset="100%" stop-color="${s}"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="320" height="275" fill="url(#${gid})"/>
    `;
  }

  // Pattern layer clipped to torso area (x: 78..242) so sleeves stay clean unless matching
  if (pat === 'stripes') {
    const torsoW = 164;
    const step = torsoW / stripeCount;
    const sw = step * 0.52;
    for (let i = 0; i < stripeCount; i++) {
      const x = 78 + i * step + (step - sw) / 2;
      out += `<rect x="${x.toFixed(1)}" y="18" width="${sw.toFixed(1)}" height="252" fill="${s}"/>`;
    }
  } else if (pat === 'pinstripes') {
    for (let x = 90; x <= 230; x += 13) {
      out += `<rect x="${x}" y="18" width="2.2" height="252" fill="${s}" opacity="0.65"/>`;
    }
  } else if (pat === 'hoops') {
    const step = wk.hoopStep || 34;
    const hh = Math.round(step * 0.5);
    for (let y = 44; y <= 248; y += step) {
      out += `<rect x="74" y="${y}" width="172" height="${hh}" fill="${s}"/>`;
    }
  } else if (pat === 'sash') {
    out += `<polygon points="78,34 114,18 246,232 210,258" fill="${s}"/>`;
    if (a !== s && a !== p) {
      out += `<line x1="78" y1="34" x2="210" y2="258" stroke="${a}" stroke-width="3.5"/>`;
      out += `<line x1="114" y1="18" x2="246" y2="232" stroke="${a}" stroke-width="3.5"/>`;
    }
  } else if (pat === 'sash-rev') {
    out += `<polygon points="242,34 206,18 74,232 110,258" fill="${s}"/>`;
    if (a !== s && a !== p) {
      out += `<line x1="242" y1="34" x2="110" y2="258" stroke="${a}" stroke-width="3.5"/>`;
      out += `<line x1="206" y1="18" x2="74" y2="232" stroke="${a}" stroke-width="3.5"/>`;
    }
  } else if (pat === 'halves') {
    out += `<rect x="160" y="18" width="88" height="252" fill="${s}"/>`;
  } else if (pat === 'quarters') {
    out += `<rect x="160" y="18" width="88" height="122" fill="${s}"/>`;
    out += `<rect x="72" y="140" width="88" height="130" fill="${s}"/>`;
  } else if (pat === 'chestband') {
    out += `<rect x="74" y="${bandY}" width="172" height="${bandH}" fill="${s}"/>`;
    if (a !== s && a !== p) {
      out += `<rect x="74" y="${bandY - 4}" width="172" height="4" fill="${a}"/>`;
      out += `<rect x="74" y="${bandY + bandH}" width="172" height="4" fill="${a}"/>`;
    }
  } else if (pat === 'doubleband') {
    out += `<rect x="74" y="${bandY - 6}" width="172" height="16" fill="${s}"/>`;
    out += `<rect x="74" y="${bandY + 18}" width="172" height="16" fill="${a !== p ? a : s}"/>`;
  } else if (pat === 'cross') {
    // Nordic / national cross (Norway, Iceland, Finland, Georgia)
    const cx = wk.crossX || 138;
    const cy = wk.crossY || 104;
    if (a !== s && a !== p) {
      out += `<rect x="${cx - 14}" y="18" width="28" height="252" fill="${a}"/>`;
      out += `<rect x="0" y="${cy - 14}" width="320" height="28" fill="${a}"/>`;
    }
    out += `<rect x="${cx - 9}" y="18" width="18" height="252" fill="${s}"/>`;
    out += `<rect x="0" y="${cy - 9}" width="320" height="18" fill="${s}"/>`;
  } else if (pat === 'vband') {
    out += `<rect x="136" y="18" width="48" height="252" fill="${s}"/>`;
    if (a !== s && a !== p) {
      out += `<rect x="131" y="18" width="5" height="252" fill="${a}"/>`;
      out += `<rect x="184" y="18" width="5" height="252" fill="${a}"/>`;
    }
  } else if (pat === 'checks') {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 6; c++) {
        if ((r + c) % 2 === 0) {
          out += `<rect x="${76 + c * 28}" y="${22 + r * 28}" width="28" height="28" fill="${s}"/>`;
        }
      }
    }
  } else if (pat === 'chevron') {
    out += `<polygon points="74,90 160,146 246,90 246,120 160,176 74,120" fill="${s}"/>`;
    if (a !== s && a !== p) {
      out += `<polyline points="74,122 160,178 246,122" fill="none" stroke="${a}" stroke-width="5"/>`;
    }
  } else if (pat === 'yoke') {
    out += `<rect x="74" y="18" width="172" height="${wk.yokeH || 76}" fill="${s}"/>`;
    if (a !== s && a !== p) {
      out += `<rect x="74" y="${(wk.yokeH || 76) + 16}" width="172" height="5" fill="${a}"/>`;
    }
  } else if (pat === 'shoulders') {
    out += `<path d="M 80,26 L 130,20 L 128,72 L 80,88 Z" fill="${s}"/>`;
    out += `<path d="M 240,26 L 190,20 L 192,72 L 240,88 Z" fill="${s}"/>`;
  } else if (pat === 'sidepanels') {
    out += `<path d="M 78,108 L 98,118 L 94,262 L 74,262 Z" fill="${s}"/>`;
    out += `<path d="M 242,108 L 222,118 L 226,262 L 246,262 Z" fill="${s}"/>`;
  }

  // Anatomical raglan/set-in sleeves when sleeve color differs from torso
  if (la !== p) {
    out += `<path d="M 0,18 L 122,22 L 90,124 L 68,148 L 0,148 Z" fill="${la}"/>`;
  }
  if (ra !== p) {
    out += `<path d="M 320,18 L 198,22 L 230,124 L 252,148 L 320,148 Z" fill="${ra}"/>`;
  }

  // Brand shoulder stripes (Adidas 3 stripes) or subtle shoulder accent when detected
  const bn = String(kit.brandName || '').toLowerCase();
  if (bn.includes('adidas')) {
    const sc = wk.shoulderColor || s;
    out += `
      <g stroke="${sc}" stroke-width="3.2" opacity="0.92">
        <line x1="120" y1="26" x2="54" y2="66"/><line x1="124" y1="31" x2="58" y2="71"/><line x1="128" y1="36" x2="62" y2="76"/>
        <line x1="200" y1="26" x2="266" y2="66"/><line x1="196" y1="31" x2="262" y2="71"/><line x1="192" y1="36" x2="258" y2="76"/>
      </g>`;
  } else if (wk.shoulderPiping) {
    out += `
      <line x1="122" y1="27" x2="54" y2="68" stroke="${s}" stroke-width="3" opacity="0.88"/>
      <line x1="198" y1="27" x2="266" y2="68" stroke="${s}" stroke-width="3" opacity="0.88"/>`;
  }

  // Optional bottom hem band if detected in real photo
  if (wk.hemColor && wk.hemColor !== p) {
    out += `<rect x="74" y="246" width="172" height="14" fill="${wk.hemColor}"/>`;
  }

  // Subtle knit micro-lines for textile realism (matches studio fabric look)
  out += `
    <g stroke="${getContrastText(p)}" stroke-width="0.6" opacity="0.05">
      <line x1="86" y1="54" x2="234" y2="54"/><line x1="86" y1="84" x2="234" y2="84"/>
      <line x1="86" y1="114" x2="234" y2="114"/><line x1="86" y1="144" x2="234" y2="144"/>
      <line x1="86" y1="174" x2="234" y2="174"/><line x1="86" y1="204" x2="234" y2="204"/>
      <line x1="86" y1="234" x2="234" y2="234"/>
    </g>
  `;

  // Sleeve cuffs (exact cuff color from real photo!)
  if (cuff && cuff !== la) {
    out += `<path d="${geo.leftCuff}" stroke="${cuff}" stroke-width="7"/>`;
  }
  if (cuff && cuff !== ra) {
    out += `<path d="${geo.rightCuff}" stroke="${cuff}" stroke-width="7"/>`;
  }

  return out;
}

// ----------------------------------------------------------------------------
// LỚP 2: CỔ ÁO ĐỐI CHIẾU CHÍNH XÁC VỚI ÁO THẬT
// ----------------------------------------------------------------------------
function renderExactCollar(kit, isBack) {
  if (isBack) {
    let bc = kit.secondary;
    if (['vn-1998', 'fr-1984', 'it-1982', 'en-1966', 'nl-1974', 'kr-2002'].includes(kit.specId)) bc = kit.primary;
    if (['ar-2022', 'de-2014', 'kr-2022'].includes(kit.specId)) bc = '#111827';
    return `<path d="M 122,25 Q 160,38 198,25 L 194,34 Q 160,46 126,34 Z" fill="${bc}" stroke="rgba(0,0,0,0.25)" stroke-width="1"/>`;
  }

  const inner = `<path d="M 124,25 Q 160,18 196,25 Q 160,43 124,25 Z" fill="rgba(10,14,24,0.36)"/>`;

  switch (kit.specId) {
    case 'de-1954':
    case 'uy-1930':
      return `
        ${inner}
        <path d="M 120,23 L 152,44 L 138,55 L 108,34 Z" fill="#FFFFFF" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>
        <path d="M 200,23 L 168,44 L 182,55 L 212,34 Z" fill="#FFFFFF" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>
        <rect x="153" y="40" width="14" height="30" rx="2" fill="rgba(0,0,0,0.14)"/>
        <g stroke="#FFFFFF" stroke-width="2" stroke-linecap="round">
          <line x1="151" y1="46" x2="169" y2="52"/><line x1="169" y1="46" x2="151" y2="52"/>
          <line x1="151" y1="56" x2="169" y2="62"/><line x1="169" y1="56" x2="151" y2="62"/>
        </g>
      `;

    case 'vn-1998':
      return `
        ${inner}
        <rect x="154" y="40" width="12" height="24" fill="#E11D23" stroke="#991B1B" stroke-width="1"/>
        <circle cx="160" cy="47" r="2.6" fill="#111827"/>
        <path d="M 120,22 L 154,44 L 138,56 L 108,34 Z" fill="#E11D23" stroke="#7F1D1D" stroke-width="1.2"/>
        <path d="M 200,22 L 166,44 L 182,56 L 212,34 Z" fill="#E11D23" stroke="#7F1D1D" stroke-width="1.2"/>
      `;

    case 'vn-2008-home':
    case 'vn-2008-away':
      return `
        ${inner}
        <path d="M 122,23 Q 160,43 198,23 L 193,34 Q 160,52 127,34 Z" fill="${kit.primary}" stroke="rgba(0,0,0,0.2)" stroke-width="1.2"/>
        <polygon points="156,38 160,47 164,38" fill="rgba(0,0,0,0.35)"/>
      `;

    case 'vn-2018':
      return `
        ${inner}
        <polygon points="146,40 160,58 174,40" fill="#590814"/>
        <path d="M 122,24 Q 160,46 198,24 L 191,20 Q 160,38 129,20 Z" fill="#590814" stroke="#FACC15" stroke-width="1.8"/>
      `;

    case 'vn-2024':
      return `
        ${inner}
        <path d="M 122,24 L 160,58 L 198,24 L 188,21 L 160,46 L 132,21 Z" fill="#FFFFFF" stroke="#E01A2B" stroke-width="2.2"/>
      `;

    case 'vn-2026-home':
    case 'vn-2026-away':
      return `
        ${inner}
        <path d="M 122,24 L 160,58 L 198,24 L 189,21 L 160,47 L 131,21 Z" fill="${kit.specId === 'vn-2026-away' ? '#DC1424' : '#B50917'}" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>
      `;

    case 'ger-2026-home':
      return `${inner}<path d="M 122,24 L 160,56 L 198,24 L 189,21 L 160,46 L 131,21 Z" fill="#111827" stroke="#B91C1C" stroke-width="1.8"/>`;

    case 'fra-2026-home':
      return `
        ${inner}
        <path d="M 118,22 L 152,44 L 136,56 L 106,34 Z" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.2"/>
        <path d="M 202,22 L 168,44 L 184,56 L 214,34 Z" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.2"/>
      `;

    case 'jpn-2026-home':
      return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,21 L 160,45 L 131,21 Z" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.6"/>`;

    case 'arg-2026-home':
      return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,21 L 160,45 L 131,21 Z" fill="#111827" stroke="#60A5FA" stroke-width="1.4"/>`;

    case 'arg-2026-away':
      return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,20 L 160,44 L 131,20 Z" fill="#0D111A" stroke="#FFFFFF" stroke-width="2.4"/>`;

    case 'ger-2026-away':
      return `${inner}<path d="M 122,24 L 160,56 L 198,24 L 189,20 L 160,45 L 131,20 Z" fill="#73E5DA" stroke="#FFFFFF" stroke-width="2"/>`;

    case 'esp-2026-away':
      return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,20 L 160,44 L 131,20 Z" fill="#6B1B2E" stroke="#D9BA58" stroke-width="2.2"/>`;

    case 'fra-2026-away':
      return `${inner}<path d="M 122,25 Q 160,46 198,25 L 190,21 Q 160,38 130,21 Z" fill="#CFECE6" stroke="#1E3A8A" stroke-width="1.4"/>`;

    case 'bra-2026-away':
      return `${inner}<path d="M 122,25 Q 160,45 198,25 L 190,20 Q 160,37 130,20 Z" fill="#0E213C" stroke="#090D16" stroke-width="2"/>`;

    case 'rus-2020-home':
    case 'rus-2018-home':
    case 'rus-1988-home':
      return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,20 L 160,44 L 131,20 Z" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.4"/>`;

    case 'rus-2016-home':
    case 'rus-2014-home':
    case 'rus-2012-home':
    case 'rus-2010-home':
      return `${inner}<path d="M 122,24 L 160,52 L 198,24 L 189,20 L 160,42 L 131,20 Z" fill="${kit.primary}" stroke="#E5C158" stroke-width="1.3"/>`;

    case 'rus-2008-home':
    case 'rus-2006-home':
    case 'rus-2004-home':
    case 'rus-2002-home':
      return `${inner}<path d="M 122,24 Q 160,48 198,24 L 190,20 Q 160,39 130,20 Z" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="1.2"/>`;

    case 'rus-2000-home':
    case 'rus-1998-home':
    case 'rus-1996-home':
      return `
        ${inner}
        <path d="M 118,22 L 152,44 L 136,56 L 106,34 Z" fill="#1E3A8A" stroke="#DC2626" stroke-width="1.2"/>
        <path d="M 202,22 L 168,44 L 184,56 L 214,34 Z" fill="#1E3A8A" stroke="#DC2626" stroke-width="1.2"/>
      `;

    case 'rus-1994-home':
    case 'rus-1990-home':
      return `
        ${inner}
        <path d="M 118,22 L 152,44 L 136,56 L 106,34 Z" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.2"/>
        <path d="M 202,22 L 168,44 L 184,56 L 214,34 Z" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.2"/>
      `;

    case 'rus-1992-home':
      return `
        ${inner}
        <path d="M 118,22 L 152,44 L 136,56 L 106,34 Z" fill="#D91E28" stroke="#FFFFFF" stroke-width="1.4"/>
        <path d="M 202,22 L 168,44 L 184,56 L 214,34 Z" fill="#D91E28" stroke="#FFFFFF" stroke-width="1.4"/>
      `;

    case 'bra-2026-home':
      return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,21 L 160,45 L 131,21 Z" fill="#14532D" stroke="#F9E422" stroke-width="1.2"/>`;

    case 'eng-2026-home':
      return `${inner}<path d="M 122,24 Q 160,50 198,24 L 189,20 Q 160,40 131,20 Z" fill="#14224A" stroke="#DC2626" stroke-width="1.6"/>`;

    case 'ned-2026-home':
      return `${inner}<path d="M 122,23 L 146,48 L 138,52 L 116,27 Z" fill="#121E42"/><path d="M 198,23 L 174,48 L 182,52 L 204,27 Z" fill="#121E42"/>`;

    case 'por-2026-home':
      return `${inner}<path d="M 122,24 L 160,56 L 198,24 L 189,21 L 160,46 L 131,21 Z" fill="#0E6B47" stroke="#B82132" stroke-width="1.3"/>`;

    case 'ita-2026-home':
      return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,21 L 160,45 L 131,21 Z" fill="#122B8E" stroke="#F3DC86" stroke-width="1.8"/>`;

    case 'cro-2026-home':
      return `${inner}<path d="M 122,24 L 160,54 L 198,24 L 189,21 L 160,44 L 131,21 Z" fill="#DC2026"/>`;

    case 'mex-2026-home':
      return `${inner}<path d="M 122,24 L 160,56 L 198,24 L 189,21 L 160,46 L 131,21 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.8"/>`;

    case 'uru-2026-home':
      return `
        ${inner}
        <path d="M 118,22 L 152,44 L 136,56 L 106,34 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.2"/>
        <path d="M 202,22 L 168,44 L 184,56 L 214,34 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.2"/>
      `;

    case 'kor-2026-home':
      return `${inner}<path d="M 122,24 L 160,52 L 198,24 L 189,21 L 160,43 L 131,21 Z" fill="#DF2226" stroke="#A8141A" stroke-width="1.3"/>`;

    case 'nga-2026-home':
      return `${inner}<path d="M 122,24 L 160,50 L 198,24 L 189,20 L 160,41 L 131,20 Z" fill="#FFFFFF" stroke="#0C2618" stroke-width="1.2"/>`;

    case 'br-1950':
      return `
        ${inner}
        <rect x="155" y="42" width="10" height="26" fill="${kit.primary}" stroke="rgba(0,0,0,0.2)" stroke-width="1"/>
        <path d="M 118,21 L 154,44 L 134,58 L 104,36 Z" fill="#1D4ED8"/>
        <path d="M 202,21 L 166,44 L 186,58 L 216,36 Z" fill="#1D4ED8"/>
      `;

    case 'br-1994':
      return `
        ${inner}
        <path d="M 136,42 L 160,64 L 184,42 L 176,38 L 160,53 L 144,38 Z" fill="#14532D"/>
        <path d="M 118,22 L 150,43 L 134,55 L 106,34 Z" fill="#14532D" stroke="#FDE047" stroke-width="1.8"/>
        <path d="M 202,22 L 170,43 L 186,55 L 214,34 Z" fill="#14532D" stroke="#FDE047" stroke-width="1.8"/>
      `;

    case 'ar-1994':
    case 'es-1994':
      return `
        ${inner}
        <path d="M 118,22 L 152,45 L 136,57 L 106,34 Z" fill="#0F172A" stroke="${kit.specId === 'ar-1994' ? '#FFFFFF' : '#EAB308'}" stroke-width="1.8"/>
        <path d="M 202,22 L 168,45 L 184,57 L 214,34 Z" fill="#0F172A" stroke="${kit.specId === 'ar-1994' ? '#FFFFFF' : '#EAB308'}" stroke-width="1.8"/>
      `;

    case 'fr-1984':
    case 'kr-2002':
      return `
        ${inner}
        <path d="M 138,40 L 160,60 L 182,40" fill="none" stroke="rgba(0,0,0,0.25)" stroke-width="1.5"/>
        <path d="M 118,22 L 150,44 L 136,55 L 108,34 Z" fill="${kit.primary}" stroke="rgba(0,0,0,0.25)" stroke-width="1.2"/>
        <path d="M 202,22 L 170,44 L 184,55 L 212,34 Z" fill="${kit.primary}" stroke="rgba(0,0,0,0.25)" stroke-width="1.2"/>
      `;

    case 'fr-1998':
    case 'hr-1998':
    case 'jp-1998':
    case 'mx-1998':
      return `
        ${inner}
        <path d="M 134,40 L 160,60 L 186,40 L 178,36 L 160,50 L 142,36 Z" fill="#FFFFFF"/>
        <path d="M 118,22 L 150,44 L 134,56 L 106,34 Z" fill="#FFFFFF" stroke="#DC2626" stroke-width="2"/>
        <path d="M 202,22 L 170,44 L 186,56 L 214,34 Z" fill="#FFFFFF" stroke="#DC2626" stroke-width="2"/>
      `;

    case 'en-1990':
      return `
        ${inner}
        <polygon points="144,42 160,64 176,42" fill="#E2E8F0" stroke="#1E3A8A" stroke-width="1.2"/>
        <path d="M 118,22 L 152,45 L 136,56 L 106,34 Z" fill="#1E3A8A" stroke="#FFFFFF" stroke-width="1.6"/>
        <path d="M 202,22 L 168,45 L 184,56 L 214,34 Z" fill="#1E3A8A" stroke="#FFFFFF" stroke-width="1.6"/>
      `;

    case 'en-1998':
      return `
        ${inner}
        <rect x="153" y="40" width="7" height="28" fill="#B91C1C"/>
        <rect x="160" y="40" width="7" height="28" fill="#0F172A"/>
        <path d="M 118,22 L 152,44 L 136,56 L 106,34 Z" fill="#0F172A"/>
        <path d="M 202,22 L 168,44 L 184,56 L 214,34 Z" fill="#0F172A"/>
      `;

    case 'nl-1988':
      return `
        ${inner}
        <path d="M 122,24 L 160,56 L 198,24 L 188,21 L 160,45 L 132,21 Z" fill="#FFFFFF" stroke="#F97316" stroke-width="1.6"/>
      `;

    case 'de-1994':
    case 'de-2014':
      return `
        ${inner}
        <path d="M 122,24 L 160,57 L 198,24 L 189,21 L 160,46 L 131,21 Z" fill="#111827" stroke="#DC2626" stroke-width="1.6"/>
      `;

    case 'uy-2010':
      return `
        ${inner}
        <path d="M 132,36 L 160,58 L 188,36 L 180,32 L 160,48 L 140,32 Z" fill="#FFFFFF"/>
        <path d="M 118,22 L 146,40 L 134,50 L 108,34 Z" fill="${kit.primary}"/>
        <path d="M 202,22 L 174,40 L 186,50 L 212,34 Z" fill="${kit.primary}"/>
      `;

    case 'ng-1994':
      return `
        ${inner}
        <path d="M 130,36 L 160,58 L 190,36" fill="none" stroke="#FFFFFF" stroke-width="7"/>
        <path d="M 118,22 L 148,42 L 134,54 L 106,34 Z" fill="#FFFFFF" stroke="#15803D" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M 202,22 L 172,42 L 186,54 L 214,34 Z" fill="#FFFFFF" stroke="#15803D" stroke-width="2" stroke-dasharray="4 3"/>
      `;

    case 'fr-2018':
      return `
        ${inner}
        <rect x="157" y="19" width="6" height="8" fill="#FFFFFF"/>
        <rect x="155" y="19" width="2.5" height="8" fill="#2563EB"/>
        <rect x="162.5" y="19" width="2.5" height="8" fill="#DC2626"/>
        <path d="M 124,25 L 160,50 L 196,25" fill="none" stroke="#172038" stroke-width="7"/>
        <circle cx="160" cy="54" r="2.3" fill="#CBD5E1"/>
      `;

    case 'nl-1974':
    case 'nl-2014':
    case 'pt-2016':
    case 'hr-2018':
    case 'ng-2018':
      {
        const vc = kit.specId === 'ng-2018' ? '#FFFFFF' : kit.primary;
        return `${inner}<path d="M 122,24 L 160,55 L 198,24 L 189,21 L 160,45 L 131,21 Z" fill="${vc}" stroke="rgba(0,0,0,0.18)" stroke-width="1"/>`;
      }

    default:
      {
        const wk = kit.worldKit;
        if (wk) {
          const cc = wk.collarColor || kit.secondary || kit.primary;
          const ct = wk.collarTrim || 'rgba(0,0,0,0.22)';
          const style = wk.collarStyle || (kit.year < 1960 ? 'lace' : (kit.year < 1998 ? 'polo' : 'crew'));
          if (style === 'lace') {
            return `
              ${inner}
              <path d="M 120,23 L 152,44 L 138,55 L 108,34 Z" fill="${cc}" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>
              <path d="M 200,23 L 168,44 L 182,55 L 212,34 Z" fill="${cc}" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>
              <rect x="154" y="40" width="12" height="26" rx="2" fill="rgba(0,0,0,0.16)"/>
              <g stroke="${cc}" stroke-width="1.8" stroke-linecap="round">
                <line x1="152" y1="46" x2="168" y2="52"/><line x1="168" y1="46" x2="152" y2="52"/>
                <line x1="152" y1="55" x2="168" y2="61"/><line x1="168" y1="55" x2="152" y2="61"/>
              </g>
            `;
          }
          if (style === 'polo') {
            return `
              ${inner}
              <polygon points="148,40 160,56 172,40" fill="${cc}" opacity="0.9"/>
              <path d="M 118,22 L 152,44 L 136,56 L 106,34 Z" fill="${cc}" stroke="${ct}" stroke-width="1.5"/>
              <path d="M 202,22 L 168,44 L 184,56 L 214,34 Z" fill="${cc}" stroke="${ct}" stroke-width="1.5"/>
            `;
          }
          if (style === 'vneck') {
            return `${inner}<path d="M 122,24 L 160,56 L 198,24 L 189,21 L 160,45 L 131,21 Z" fill="${cc}" stroke="${ct}" stroke-width="1.4"/>`;
          }
          return `${inner}<path d="M 122,25 Q 160,46 198,25 L 190,21 Q 160,38 130,21 Z" fill="${cc}" stroke="${ct}" stroke-width="1.3"/>`;
        }
        let cc = kit.secondary;
        if (['de-1990', 'ar-1978', 'ar-1986', 'pt-1966'].includes(kit.specId)) cc = '#FFFFFF';
        if (['ar-2022', 'kr-2022'].includes(kit.specId)) cc = '#111827';
        if (['br-2002', 'it-1982', 'it-2006', 'en-1966', 'jp-2010', 'jp-2022', 'es-2010', 'es-2024'].includes(kit.specId)) cc = kit.primary;
        if (kit.specId === 'es-2026') cc = '#0A1A4F';
        return `${inner}<path d="M 122,25 Q 160,46 198,25 L 190,21 Q 160,38 130,21 Z" fill="${cc}" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>`;
      }
  }
}

// ----------------------------------------------------------------------------
// LỚP 3: LOGO HÃNG & HUY HIỆU LIÊN ĐOÀN ĐÚNG VỊ TRÍ & ĐÚNG THỜI KỲ LỊCH SỬ
// ----------------------------------------------------------------------------
function renderExactLogosAndCrests(kit) {
  const id = kit.specId;

  // Các mẫu thế kỷ 20 chưa có logo hãng và huy hiệu đặt riêng
  if (id === 'uy-1930') return '';

  // Hàm phụ vẽ Cờ Đỏ Sao Vàng Việt Nam theo đúng đời áo
  const vnFlag = (x, y, withText) => `
    <g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="30" height="20" fill="#DA251D" stroke="#FFDD00" stroke-width="1.5"/>
      <polygon points="15,3.5 17,9 23,9.2 18.2,12.6 19.8,18 15,14.8 10.2,18 11.8,12.6 7,9.2 13,9" fill="#FFFF00"/>
      ${withText ? `<text x="15" y="28" text-anchor="middle" font-family="Oswald, sans-serif" font-size="6.5" font-weight="700" fill="#FFDD00">VIỆT NAM</text>` : ''}
    </g>
  `;

  // Hàm phụ vẽ Trefoil Adidas
  const trefoil = (x, y, col) => `
    <g transform="translate(${x}, ${y})" fill="${col}">
      <ellipse cx="0" cy="-3" rx="3.2" ry="6.8"/>
      <ellipse cx="-5.5" cy="-1" rx="2.8" ry="5.6" transform="rotate(-35 -5.5 -1)"/>
      <ellipse cx="5.5" cy="-1" rx="2.8" ry="5.6" transform="rotate(35 5.5 -1)"/>
      <text x="0" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.2">adidas</text>
    </g>
  `;

  // Hàm phụ vẽ Adidas 3-Bars
  const adidasBars = (x, y, col, withWord = true) => `
    <g transform="translate(${x}, ${y})" fill="${col}">
      <polygon points="-8,3 -4,3 -1,-2 -5,-2"/>
      <polygon points="-2,3 2,3 6,-5 2,-5"/>
      <polygon points="4,3 8,3 13,-8 9,-8"/>
      ${withWord ? `<text x="2" y="10" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.2">adidas</text>` : ''}
    </g>
  `;

  // Hàm phụ vẽ Nike Swoosh
  const swoosh = (x, y, col) => `
    <path d="M ${x - 10},${y + 2} C ${x - 6},${y + 9} ${x + 3},${y + 6} ${x + 14},${y - 2} C ${x + 4},${y + 2} ${x - 4},${y + 3} ${x - 7},${y - 2} Z" fill="${col}"/>
  `;

  // ---------------- XỬ LÝ TỪNG MẪU CHUẨN XÁC ----------------
  switch (id) {
    // VIỆT NAM
    case 'vn-1998':
      return `
        <text x="160" y="78" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="11" fill="#FFD700">adidas</text>
        ${vnFlag(188, 66, true)}
      `;
    case 'vn-2008-home':
      return `
        <path d="M 108,82 Q 118,75 128,83 Q 118,80 108,82 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2"/>
        ${vnFlag(188, 68, true)}
      `;
    case 'vn-2008-away':
      return `
        <path d="M 108,82 Q 118,75 128,83 Q 118,80 108,82 Z" fill="#DC1F26" stroke="#DC1F26" stroke-width="2"/>
        <g transform="translate(188, 68)">
          <rect x="0" y="0" width="30" height="26" fill="#DA251D" stroke="#EAB308" stroke-width="1.4"/>
          <polygon points="15,3 16.8,8 22,8.2 17.8,11.2 19.2,16 15,13.2 10.8,16 12.2,11.2 8,8.2 13.2,8" fill="#FFFF00"/>
          <line x1="0" y1="18.5" x2="30" y2="18.5" stroke="#EAB308" stroke-width="1"/>
          <text x="15" y="24.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="5.2" fill="#FFFFFF">VIET NAM</text>
        </g>
      `;
    case 'vn-2018':
    case 'vn-2022':
      return `
        <g transform="translate(116, 76)" fill="none" stroke="#FACC15" stroke-width="1.8">
          <path d="M -11,-4 Q 0,-8 11,-4 Q 8,6 0,9 Q -8,6 -11,-4 Z"/>
          <path d="M -7,-1 L 0,5 L 7,-1"/>
        </g>
        ${vnFlag(188, 68, false)}
      `;
    case 'vn-2024':
    case 'vn-2026-home':
    case 'vn-2026-away':
      {
        const jc = id === 'vn-2026-away' ? '#DC1424' : '#FFFFFF';
        return `
          <g transform="translate(116, 76)" fill="${jc}">
            <circle cx="0" cy="-2" r="6" fill="none" stroke="${jc}" stroke-width="2.2" stroke-dasharray="4 2.5"/>
            <text x="0" y="10" text-anchor="middle" font-family="Oswald, sans-serif" font-size="6" font-weight="700">JOGARBOLA</text>
          </g>
          ${vnFlag(188, 68, false)}
        `;
      }

    case 'ger-2026-home':
      return `
        ${adidasBars(116, 82, '#FFFFFF', false)}
        <image href="assets/nations/kit-crests/GER.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'fra-2026-home':
      return `
        ${swoosh(116, 82, '#E5A978')}
        <image href="assets/nations/kit-crests/FRA.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'jpn-2026-home':
      return `
        ${adidasBars(160, 68, '#FFFFFF', false)}
        <image href="assets/nations/kit-crests/JPN.webp" x="147" y="78" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'arg-2026-home':
      return `
        ${adidasBars(122, 82, '#D4AF37', false)}
        <image href="assets/nations/kit-crests/ARG.webp" x="186" y="62" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'arg-2026-away':
      return `
        ${trefoil(118, 82, '#FFFFFF')}
        <path d="M 150,67 H 170 V 83 C 170,90 160,94 160,94 C 160,94 150,90 150,83 Z" fill="#E6D28B" stroke="#FFFFFF" stroke-width="1.2"/>
        <circle cx="160" cy="76" r="3.5" fill="#B58B2A"/>
        <image href="assets/nations/kit-crests/ARG.webp" x="186" y="62" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'ger-2026-away':
      return `
        ${trefoil(118, 82, '#FFFFFF')}
        <image href="assets/nations/kit-crests/GER.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'esp-2026-away':
      return `
        ${trefoil(118, 82, '#6B1B2E')}
        <image href="assets/nations/kit-crests/ESP.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'fra-2026-away':
      return `
        ${swoosh(118, 82, '#5C3A21')}
        <image href="assets/nations/kit-crests/FRA.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'bra-2026-away':
      return `
        <g transform="translate(118, 82)" fill="#F4DF30">
          <circle cx="0" cy="-6" r="2.2"/>
          <path d="M 0,-4 L -6,5 M 0,-4 L 6,5 M -7,-2 L 7,-5" stroke="#F4DF30" stroke-width="2" stroke-linecap="round"/>
        </g>
        <image href="assets/nations/kit-crests/BRA.webp" x="146" y="66" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'rus-2020-home':
    case 'rus-2018-home':
    case 'rus-2016-home':
    case 'rus-2014-home':
    case 'rus-2012-home':
    case 'rus-2010-home':
      {
        const lc = (id === 'rus-2016-home' || id === 'rus-2012-home') ? '#E5C158' : '#FFFFFF';
        return `
          ${adidasBars(id === 'rus-2010-home' ? 160 : 118, id === 'rus-2010-home' ? 68 : 82, lc, false)}
          <image href="assets/nations/kit-crests/RUS.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
        `;
      }

    case 'rus-2008-home':
    case 'rus-2006-home':
    case 'rus-2004-home':
    case 'rus-2002-home':
    case 'rus-2000-home':
    case 'rus-1998-home':
      {
        const sc = (id === 'rus-2008-home' || id === 'rus-2000-home') ? '#1D4ED8' : '#DC2626';
        return `
          ${swoosh(118, 82, sc)}
          <image href="assets/nations/kit-crests/RUS.webp" x="${id === 'rus-2004-home' ? 147 : 186}" y="64" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
        `;
      }

    case 'rus-1996-home':
    case 'rus-1994-home':
      return `
        <text x="118" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="7.5" fill="#1D4ED8">Reebok</text>
        <image href="assets/nations/kit-crests/RUS.webp" x="186" y="64" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'rus-1992-home':
    case 'rus-1990-home':
    case 'rus-1988-home':
      return `
        ${trefoil(118, 80, '#FFFFFF')}
        <circle cx="198" cy="78" r="11" fill="#FACC15" stroke="#B91C1C" stroke-width="1.8"/>
      `;

    case 'bra-2026-home':
      return `
        ${swoosh(118, 82, '#14532D')}
        <image href="assets/nations/kit-crests/BRA.webp" x="186" y="62" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'eng-2026-home':
      return `
        ${swoosh(118, 82, '#14224A')}
        <image href="assets/nations/kit-crests/ENG.webp" x="186" y="62" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'ned-2026-home':
      return `
        ${swoosh(118, 76, '#121E42')}
        <image href="assets/nations/kit-crests/NED.webp" x="146" y="88" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'por-2026-home':
      return `
        <path d="M 106,84 Q 115,74 127,78 L 122,83 Q 115,81 109,86 Z" fill="#FFFFFF"/>
        <image href="assets/nations/kit-crests/POR.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'ita-2026-home':
      return `
        ${adidasBars(116, 82, '#F3DC86', false)}
        <image href="assets/nations/kit-crests/ITA.webp" x="186" y="62" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'cro-2026-home':
      return `
        <image href="assets/nations/kit-crests/CRO.webp" x="147" y="66" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
        ${swoosh(160, 108, '#1D4ED8')}
      `;

    case 'mex-2026-home':
      return `
        ${adidasBars(116, 82, '#FFFFFF', false)}
        <image href="assets/nations/kit-crests/MEX.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'uru-2026-home':
      return `
        ${swoosh(118, 82, '#1E293B')}
        <image href="assets/nations/kit-crests/URU.webp" x="186" y="62" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'kor-2026-home':
      return `
        ${swoosh(118, 82, '#FEF08A')}
        <image href="assets/nations/kit-crests/KOR.webp" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    case 'nga-2026-home':
      return `
        <image href="assets/nations/kit-crests/NGA.webp" x="146" y="66" width="28" height="30" preserveAspectRatio="xMidYMid meet"/>
        ${swoosh(160, 108, '#FFFFFF')}
      `;

    // BRAZIL (Đúng số sao từng thời kỳ!)
    case 'br-1950':
    case 'br-1970':
    case 'br-1994':
    case 'br-2002':
      {
        const starNum = id === 'br-1950' ? 0 : id === 'br-1970' ? 3 : id === 'br-1994' ? 4 : 5;
        let st = '';
        for (let i = 0; i < starNum; i++) {
          const sx = 202 - ((starNum - 1) * 5.5) / 2 + i * 5.5;
          st += `<circle cx="${sx}" cy="64" r="1.9" fill="#15803D"/>`;
        }
        const brandMark =
          id === 'br-1994'
            ? `<text x="122" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="8" fill="#14532D">UMBRO</text>`
            : id === 'br-2002'
              ? swoosh(118, 82, '#15803D')
              : '';
        return `
          ${brandMark}
          ${st}
          <g transform="translate(190, 68)">
            <path d="M12,0 L24,4 V15 C24,22 18.5,27 12,30 C5.5,27 0,22 0,15 V4 Z" fill="#1E3A8A" stroke="#FACC15" stroke-width="1.5"/>
            <rect x="9.5" y="2" width="5" height="25" fill="#15803D"/>
            <rect x="2" y="11" width="20" height="5" fill="#FACC15"/>
            <rect x="6" y="8" width="12" height="11" fill="#FFFFFF"/>
            <text x="12" y="15.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="5.2" fill="#1E3A8A">${id === 'br-1950' || id === 'br-1970' ? 'CBD' : 'CBF'}</text>
          </g>
        `;
      }

    // ARGENTINA
    case 'ar-1978':
      return `
        ${trefoil(118, 82, '#111827')}
        <g transform="translate(190, 70)">
          <path d="M2,0 H22 V16 C22,22 12,26 12,26 C12,26 2,22 2,16 Z" fill="#CA8A04" stroke="#111827" stroke-width="1.6"/>
          <text x="12" y="16" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#111827">AFA</text>
        </g>
      `;
    case 'ar-1986':
      return `
        <g transform="translate(118, 80)">
          <polygon points="0,-9 10,6 -10,6" fill="none" stroke="#111827" stroke-width="1.6"/>
          <circle cx="0" cy="1" r="2.5" fill="#111827"/>
        </g>
        <g transform="translate(190, 68)">
          <path d="M1,0 H23 V18 C23,25 12,29 12,29 C12,29 1,25 1,18 Z" fill="#1E3A8A" stroke="#EAB308" stroke-width="1.5"/>
          <text x="12" y="18" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#FACC15">AFA</text>
        </g>
      `;
    case 'ar-1994':
      return `
        <text x="160" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="10.5" fill="#FFFFFF">adidas</text>
        <g transform="translate(190, 68)">
          <path d="M2,0 H22 V18 C22,24 12,28 12,28 C12,28 2,24 2,18 Z" fill="#1D4ED8" stroke="#FACC15" stroke-width="2"/>
          <text x="12" y="17" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#FACC15">AFA</text>
        </g>
      `;
    case 'ar-2022':
      return `
        ${adidasBars(116, 82, '#111827', false)}
        <!-- Huy hiệu vàng FIFA World Cup 2022 giữa ngực -->
        <rect x="151" y="68" width="18" height="24" rx="3" fill="#CA8A04" stroke="#78350F" stroke-width="1"/>
        <circle cx="160" cy="76" r="4" fill="#FEF08A"/>
        <image href="assets/nations/legacy-crests/argentina_color.webp" x="188" y="62" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    // ĐỨC
    case 'de-1954':
    case 'de-1990':
    case 'de-1994':
      return `
        ${id === 'de-1990' ? trefoil(128, 78, '#111827') : id === 'de-1994' ? `<text x="118" y="112" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="9.5" fill="#111827">adidas</text>` : ''}
        <g transform="translate(${id === 'de-1994' ? 202 : 196}, ${id === 'de-1994' ? 108 : 74})">
          <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke="#111827" stroke-width="2"/>
          <circle cx="0" cy="0" r="9.5" fill="none" stroke="#111827" stroke-width="0.9"/>
          <path d="M-5,-2 L0,-6 L5,-2 L3,5 L0,3 L-3,5 Z" fill="#111827"/>
        </g>
      `;
    case 'de-2014':
      return `
        ${adidasBars(118, 86, '#FFFFFF', true)}
        <g transform="translate(202, 86)">
          <circle cx="0" cy="0" r="12.5" fill="#111827" stroke="#E2E8F0" stroke-width="1.8"/>
          <path d="M-5,-2 L0,-6 L5,-2 L3,5 L0,3 L-3,5 Z" fill="#E2E8F0"/>
          <circle cx="-7" cy="-16" r="1.8" fill="#E2E8F0"/><circle cx="0" cy="-18" r="1.8" fill="#E2E8F0"/><circle cx="7" cy="-16" r="1.8" fill="#E2E8F0"/>
        </g>
      `;

    // PHÁP
    case 'fr-1984':
      return `
        ${trefoil(118, 101, '#FFFFFF')}
        <g transform="translate(198, 92)">
          <path d="M-3,-6 Q2,-12 6,-4 Q9,-6 8,2 L-4,2 Z" fill="#FACC15"/>
          <rect x="-10" y="3" width="22" height="11" fill="#1E40AF" stroke="#FACC15" stroke-width="1.4"/>
          <text x="1" y="11" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.5" fill="#FACC15">F.F.F.</text>
        </g>
      `;
    case 'fr-1998':
      return `
        ${adidasBars(160, 78, '#FFFFFF', true)}
        <g transform="translate(200, 78)">
          <path d="M-3,-6 Q2,-13 6,-4 Q9,-6 8,2 L-4,2 Z" fill="#FACC15"/>
          <rect x="-10" y="3" width="22" height="10" fill="#1E3A8A" stroke="#FACC15" stroke-width="1.2"/>
          <text x="1" y="10" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="5.5" fill="#FACC15">FFF</text>
        </g>
      `;
    case 'fr-2006':
      return `
        ${adidasBars(160, 78, '#1D4ED8', true)}
        <image href="assets/nations/legacy-crests/france.webp" x="188" y="64" width="24" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'fr-2018':
      return `
        ${swoosh(118, 84, '#FFFFFF')}
        <image href="assets/nations/legacy-crests/france.webp" x="188" y="66" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    // Ý (Lưu ý it-2006 đặt CHÍNH GIỮA NGỰC!)
    case 'it-1982':
    case 'it-1994':
      return `
        <g transform="translate(192, 68)">
          <path d="M0,0 H22 V16 C22,23 11,27 11,27 C11,27 0,23 0,16 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="1.8"/>
          <rect x="2" y="6" width="6" height="16" fill="#16A34A"/>
          <rect x="8" y="6" width="6" height="18" fill="#FFFFFF"/>
          <rect x="14" y="6" width="6" height="16" fill="#DC2626"/>
          <rect x="1" y="1" width="20" height="5" fill="#1E3A8A"/>
        </g>
      `;
    case 'it-2006':
      return `
        <!-- Đúng 100% ảnh it-2006.png: Khiên ITALIA + Báo vàng Puma đặt thẳng hàng CHÍNH GIỮA NGỰC -->
        <g transform="translate(149, 64)">
          <path d="M0,0 H22 V16 C22,23 11,27 11,27 C11,27 0,23 0,16 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="1.6"/>
          <rect x="2" y="5" width="6" height="16" fill="#16A34A"/>
          <rect x="8" y="5" width="6" height="18" fill="#FFFFFF"/>
          <rect x="14" y="5" width="6" height="16" fill="#DC2626"/>
        </g>
        <path d="M 152,102 Q 160,93 170,96 L 165,101 Q 159,99 154,104 Z" fill="#EAB308"/>
      `;

    // ANH (Lưu ý en-1998 đặt CHÍNH GIỮA NGỰC!)
    case 'en-1966':
      return `<image href="assets/nations/legacy-crests/england.webp" x="188" y="66" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>`;
    case 'en-1990':
      return `
        <g transform="translate(118, 82)" fill="none" stroke="#1E3A8A" stroke-width="1.6">
          <polygon points="0,-6 11,0 0,6 -11,0"/><polygon points="0,-3 6,0 0,3 -6,0"/>
        </g>
        <image href="assets/nations/legacy-crests/england.webp" x="188" y="66" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'en-1998':
      return `
        <text x="160" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="9.5" letter-spacing="1" fill="#0F172A">UMBRO</text>
        <image href="assets/nations/legacy-crests/england.webp" x="146" y="86" width="28" height="34" preserveAspectRatio="xMidYMid meet"/>
      `;

    // HÀ LAN
    case 'nl-1974':
      return `
        <g transform="translate(198, 78)" fill="#111827">
          <path d="M-8,-10 L4,-12 L10,-4 L4,4 L8,12 L-6,12 L-2,4 L-10,0 Z"/>
        </g>
      `;
    case 'nl-1988':
      return `
        ${trefoil(118, 80, '#111827')}
        <g transform="translate(198, 78)" fill="#111827">
          <path d="M-8,-10 L4,-12 L10,-4 L4,4 L8,12 L-6,12 L-2,4 L-10,0 Z"/>
          <text x="0" y="20" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.5">KNVB</text>
        </g>
      `;
    case 'nl-2014':
      return `
        ${swoosh(118, 84, '#FF6B00')}
        <image href="assets/nations/legacy-crests/netherlands.webp" x="188" y="68" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    // TÂY BAN NHA
    case 'es-1994':
      return `
        <text x="160" y="86" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="10" fill="#FFFFFF">adidas</text>
        <image href="assets/nations/legacy-crests/spain_1star.webp" x="188" y="64" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'es-2010':
      return `
        ${adidasBars(160, 76, '#FACC15', true)}
        <image href="assets/nations/legacy-crests/spain_1star.webp" x="188" y="68" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'es-2024':
      return `
        ${adidasBars(116, 82, '#FDE047', false)}
        <image href="assets/nations/legacy-crests/spain_1star.webp" x="188" y="64" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'es-2026':
      return `
        ${adidasBars(116, 82, '#FACC15', false)}
        <image href="assets/nations/legacy-crests/spain.webp" x="186" y="60" width="28" height="36" preserveAspectRatio="xMidYMid meet"/>
      `;

    // BỒ ĐÀO NHA
    case 'pt-1966':
      return `<image href="assets/nations/legacy-crests/portugal.webp" x="188" y="68" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>`;
    case 'pt-2004':
      return `
        ${swoosh(118, 78, '#FACC15')}
        <image href="assets/nations/legacy-crests/portugal.webp" x="188" y="68" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'pt-2016':
      return `
        ${swoosh(118, 82, '#FFFFFF')}
        <image href="assets/nations/legacy-crests/portugal.webp" x="188" y="68" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;

    // CROATIA (Lưu ý hr-1998 đặt CHÍNH GIỮA NGỰC!)
    case 'hr-1998':
      return `
        <text x="160" y="76" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="900" font-size="13" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="0.8">lotto</text>
        <image href="assets/nations/legacy-crests/croatia.webp" x="147" y="80" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'hr-2018':
      return `
        ${swoosh(118, 82, '#141B2D')}
        <image href="assets/nations/legacy-crests/croatia.webp" x="188" y="68" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;

    // NHẬT BẢN
    case 'jp-1998':
      return `
        <rect x="104" y="74" width="26" height="11" rx="2" fill="#0F172A" stroke="#FFFFFF" stroke-width="1"/>
        <text x="117" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="7" fill="#FFFFFF">asics</text>
        <image href="assets/nations/legacy-crests/japan.webp" x="188" y="68" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'jp-2010':
      return `
        ${adidasBars(118, 66, '#FFFFFF', true)}
        <rect x="193" y="60" width="16" height="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="0.8"/>
        <circle cx="201" cy="65" r="3" fill="#DC2626"/>
        <image href="assets/nations/legacy-crests/japan.webp" x="188" y="74" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'jp-2022':
      return `
        ${adidasBars(116, 82, '#FFFFFF', false)}
        <image href="assets/nations/legacy-crests/japan.webp" x="188" y="68" width="26" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;

    // HÀN QUỐC
    case 'kr-2002':
      return `
        ${swoosh(118, 82, '#FFFFFF')}
        <g transform="translate(189, 68)">
          <path d="M12,0 L24,4 V16 C24,23 12,28 12,28 C12,28 0,23 0,16 V4 Z" fill="#1E3A8A" stroke="#FFFFFF" stroke-width="1.5"/>
          <circle cx="12" cy="13" r="6.5" fill="#FFFFFF"/>
        </g>
      `;
    case 'kr-2022':
      return `
        ${swoosh(118, 82, '#0F172A')}
        <image href="assets/nations/legacy-crests/korea.webp" x="188" y="68" width="25" height="30" preserveAspectRatio="xMidYMid meet"/>
      `;

    // URUGUAY
    case 'uy-2010':
      return `
        <path d="M 110,84 Q 118,75 128,78 L 123,83 Q 117,81 112,86 Z" fill="#FFFFFF"/>
        <image href="assets/nations/legacy-crests/uruguay.webp" x="188" y="66" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    // MEXICO
    case 'mx-1998':
      return `
        <text x="118" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="9.5" fill="#FFFFFF">ABA</text>
        <text x="118" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="6.5" fill="#FFFFFF">SPORT</text>
        <image href="assets/nations/legacy-crests/mexico.webp" x="188" y="66" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'mx-2022':
      return `
        ${adidasBars(116, 82, '#881337', false)}
        <image href="assets/nations/legacy-crests/mexico.webp" x="188" y="68" width="26" height="32" preserveAspectRatio="xMidYMid meet"/>
      `;

    // NIGERIA
    case 'ng-1994':
      return `
        <rect x="102" y="76" width="32" height="11" fill="#111827"/>
        <text x="118" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="7.5" fill="#FFFFFF">adidas</text>
        <image href="assets/nations/legacy-crests/nigeria.webp" x="188" y="68" width="26" height="28" preserveAspectRatio="xMidYMid meet"/>
      `;
    case 'ng-2018':
      return `
        ${swoosh(118, 82, '#111827')}
        <image href="assets/nations/legacy-crests/nigeria.webp" x="188" y="68" width="26" height="28" preserveAspectRatio="xMidYMid meet"/>
      `;

    default:
      {
        const crestSrc = kit.federationCrest || (kit.fifaCode ? `assets/nations/kit-crests/${kit.fifaCode}.webp` : '');
        const brandCol = (kit.worldKit && kit.worldKit.brandColor) || getContrastText(kit.primary || '#1D4ED8');
        let brandSvg = '';
        const bn = String(kit.brandName || '').toLowerCase();
        if (bn.includes('adidas')) {
          brandSvg = kit.year < 1992 ? trefoil(116, 80, brandCol) : adidasBars(116, 82, brandCol, kit.year < 2022);
        } else if (bn.includes('nike')) {
          brandSvg = swoosh(116, 82, brandCol);
        } else if (bn.includes('puma')) {
          brandSvg = `<path d="M 106,84 Q 115,74 127,78 L 122,83 Q 115,81 109,86 Z" fill="${brandCol}"/>`;
        } else if (bn.includes('umbro')) {
          brandSvg = `<g transform="translate(116,80)" fill="none" stroke="${brandCol}" stroke-width="1.7"><polygon points="0,-6 11,0 0,6 -11,0"/><polygon points="0,-3 6,0 0,3 -6,0"/></g>`;
        } else if (bn.includes('macron')) {
          brandSvg = `<g transform="translate(116,80)" fill="${brandCol}"><circle cx="0" cy="-6" r="2.2"/><path d="M-8,-3 L0,6 L8,-3 L5,-3 L0,2 L-5,-3 Z"/></g>`;
        } else if (bn.includes('errea') || bn.includes('erreà')) {
          brandSvg = `<g transform="translate(116,80)" fill="${brandCol}"><polygon points="-8,0 -2,-6 4,0 -2,6"/><polygon points="0,0 5,-5 10,0 5,5"/></g>`;
        } else if (bn.includes('hummel')) {
          brandSvg = `<g transform="translate(116,80)" fill="none" stroke="${brandCol}" stroke-width="2"><polyline points="-8,-4 0,2 8,-4"/><polyline points="-8,2 0,8 8,2"/></g>`;
        } else if (bn.includes('joma')) {
          brandSvg = `<text x="116" y="84" text-anchor="middle" font-family="Oswald, sans-serif" font-style="italic" font-weight="800" font-size="10" fill="${brandCol}">Joma</text>`;
        } else if (bn.includes('kappa')) {
          brandSvg = `<text x="116" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="8.5" fill="${brandCol}">Kappa</text>`;
        } else if (bn.includes('jako')) {
          brandSvg = `<text x="116" y="84" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="800" font-size="9.5" fill="${brandCol}">JAKO</text>`;
        } else if (bn.includes('kelme')) {
          brandSvg = `<text x="116" y="84" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="800" font-size="9" fill="${brandCol}">KELME</text>`;
        } else if (bn.includes('lotto')) {
          brandSvg = `<text x="116" y="84" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="900" font-size="9.5" fill="${brandCol}">lotto</text>`;
        } else if (kit.brandName && !bn.includes('chính thức') && !bn.includes('lịch sử')) {
          brandSvg = `<text x="116" y="84" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="8" letter-spacing="0.4" fill="${brandCol}">${escapeXml(kit.brandName.slice(0, 10).toUpperCase())}</text>`;
        }
        return `
          ${brandSvg}
          ${crestSrc ? `<image href="${escapeXml(crestSrc)}" x="186" y="64" width="28" height="32" preserveAspectRatio="xMidYMid meet"/>` : ''}
        `;
      }
  }
}

function renderBackLegendSVG(kit) {
  let numColor = getContrastText(kit.primary);
  if (['br-1970', 'br-1994', 'br-2002'].includes(kit.specId)) numColor = '#15803D';
  if (['ar-1978', 'ar-1986', 'ar-2022', 'ng-1994'].includes(kit.specId)) numColor = '#111827';
  if (kit.specId === 'vn-2008-away') numColor = '#DC1F26';
  if (['es-2010', 'es-2024', 'it-2006', 'pt-2004'].includes(kit.specId)) numColor = '#FDE047';
  if (kit.specId === 'hr-1998') numColor = '#1D4ED8';

  const showName = kit.year >= 1990;
  return `
    ${showName ? `<text x="160" y="88" text-anchor="middle" font-family="Oswald, sans-serif" font-size="18.5" font-weight="700" letter-spacing="1.5" fill="${numColor}" stroke="rgba(0,0,0,0.25)" stroke-width="0.6">${escapeXml(kit.legendName)}</text>` : ''}
    <text x="160" y="178" text-anchor="middle" font-family="Oswald, sans-serif" font-size="84" font-weight="700" fill="${numColor}" stroke="rgba(0,0,0,0.3)" stroke-width="1.8">${escapeXml(kit.legendNumber)}</text>
  `;
}

function renderKitSVG(kit, opts = {}) {
  const isBack = Boolean(opts.back);
  const showShorts = Boolean(opts.shorts);
  const hideIdentity = Boolean(opts.hideIdentity);
  const uid = `${kit.id}-${isBack ? 'b' : 'f'}-${Math.random().toString(36).slice(2, 7)}`;

  const geo = getJerseyGeometry(kit.cut);
  const vbHeight = showShorts ? 372 : 272;

  const shortsMarkup = showShorts
    ? `
      <g transform="translate(0, 260)">
        <path d="M 92,4 Q 160,9 228,4 L 240,92 L 170,97 L 160,54 L 150,97 L 80,92 Z" fill="${kit.shorts}" stroke="rgba(255,255,255,0.24)" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M 92,12 Q 160,17 228,12" fill="none" stroke="rgba(0,0,0,0.28)" stroke-width="2.5"/>
        <line x1="160" y1="14" x2="160" y2="54" stroke="rgba(0,0,0,0.22)" stroke-width="1.4"/>
        <line x1="83" y1="84" x2="151" y2="89" stroke="${kit.secondary}" stroke-width="3.5"/>
        <line x1="237" y1="84" x2="169" y2="89" stroke="${kit.secondary}" stroke-width="3.5"/>
        ${!hideIdentity ? `<text x="208" y="74" text-anchor="middle" font-family="Oswald, sans-serif" font-size="18" font-weight="700" fill="${getContrastText(kit.shorts)}">${escapeXml(kit.legendNumber)}</text>` : ''}
      </g>
    `
    : '';

  return `
    <svg viewBox="0 0 320 ${vbHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(kit.countryName + ' ' + kit.year)}">
      <defs>
        <clipPath id="clip-${uid}">
          <path d="${geo.bodyPath}" />
        </clipPath>
        <linearGradient id="drape-${uid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(0,0,0,0.28)"/>
          <stop offset="16%" stop-color="rgba(255,255,255,0.09)"/>
          <stop offset="50%" stop-color="rgba(255,255,255,0.02)"/>
          <stop offset="84%" stop-color="rgba(255,255,255,0.09)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.30)"/>
        </linearGradient>
      </defs>

      <g clip-path="url(#clip-${uid})">
        ${renderExactKitBody(kit, isBack, geo)}
        <path d="M 80,251 Q 160,260 240,251" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="1.2" stroke-dasharray="3 2"/>
        <rect x="0" y="0" width="320" height="270" fill="url(#drape-${uid})" pointer-events="none"/>
      </g>

      <path d="${geo.leftSeam}" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="1.3"/>
      <path d="${geo.rightSeam}" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="1.3"/>
      <path d="${geo.bodyPath}" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.5" stroke-linejoin="round"/>

      ${renderExactCollar(kit, isBack)}

      ${!isBack && !hideIdentity ? renderExactLogosAndCrests(kit) : ''}
      ${isBack && !hideIdentity ? renderBackLegendSVG(kit) : ''}

      ${shortsMarkup}
    </svg>
  `;
}
