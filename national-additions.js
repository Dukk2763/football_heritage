(() => {
  const kits = [
    {"fifaCode":"IND","id":"h-ind-1996-home-55246","year":1997,"title":"Ấn Độ 1997 — Áo Sân Nhà Vô Địch SAFF Gold Cup (Umbro)","type":"Sân nhà","tournament":"SAFF Championship 1997 • Vô địch","brandName":"Umbro","cut":"raglan","specId":"h-ind-1996-home-55246","primary":"#DDDDDD","secondary":"#A4ACA8","accent":"#4E5356","shorts":"#00A9FF","worldKit":{"bandH":38,"bandY":98,"leftArm":"#9197A5","pattern":"solid","rightArm":"#9197A5","cuffColor":"#4E5356","collarColor":"#4E5356","collarStyle":"polo","stripeCount":5,"shoulderPiping":false},"legendName":"SANDHU","legendNumber":"10","realPhoto":"assets/kits/national/archive/ind-user-v2__h-ind-1996-home-55246.webp","collarLabel":"Cổ bẻ Polo ba màu quốc kỳ Ấn Độ (Xanh lá – Trắng – Cam) • Umbro","material":"Polyester dệt Jacquard bóng cổ điển","story":"Mẫu áo sân nhà trắng cổ bẻ polo viền ba màu quốc kỳ của Umbro đồng hành cùng Đội tuyển Ấn Độ thắng đậm Maldives 5–1 ở trận chung kết tại Kathmandu để lần thứ 2 vô địch SAFF Gold Cup 1997.","fkaId":"99300","fkaPhoto":"assets/fka/99300.jpg","kitReference":"https://www.footballkitarchive.com/india-1996-home-kit-99300/","referenceSeason":"1996","sourcePhotoPath":"assets/fka/99300.jpg","studioMode":"user3d","studioSource":"assets/fka/99300.jpg","competitionSource":"https://github.com/martj42/international_results/blob/master/results.csv","competitionBasis":"season","qualifierMatches":[{"date":"1996-03-04","match":"Indonesia 7–1 India","event":"Asian Cup"},{"date":"1996-09-21","match":"India 2–0 Philippines","event":"World Cup"}],"qualifierSeason":[1996,1996],"historyContext":"season"},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-2014-2015-home","year":2014,"season":"2014-2015","title":"AFF Cup 2014 · Vòng loại World Cup 2018 · Vòng loại Asian Cup 2019 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)","type":"Sân nhà","tournament":"AFF Suzuki Cup 2014 (Bán kết) · Vòng loại World Cup 2018 & Asian Cup 2019","brandName":"Grand Sport","cut":"raglan","specId":"vn-2018","primary":"#C8102E","secondary":"#F5C400","accent":"#FFD700","shorts":"#C8102E","realPhoto":"assets/kits/national/vietnam/viet-nam-2014-2015-home.webp?v=20270102vn3","collarLabel":"Cổ chữ V viền gân đỏ • Bo tay vàng tươi, họa tiết hàng nghìn ngôi sao 5 cánh in chìm toàn thân (Grand Sport)","material":"Grand Sport Geo-Lite / Micro-Lite · 100% polyester vi sợi thoáng khí, thấm hút mồ hôi nhanh","story":"Mẫu áo đấu sân nhà đầu tiên đánh dấu sự hợp tác chính thức giữa VFF và hãng Grand Sport (Thái Lan) từ cuối năm 2014. Trên nền đỏ truyền thống điểm bo tay vàng rực rỡ và cổ chữ V bo gân tinh tế, toàn bộ thân trước áo nổi bật với họa tiết hàng trăm ngôi sao 5 cánh in chìm tượng trưng cho tinh thần Chiến binh Sao Vàng, đồng hành cùng thầy trò HLV Toshiya Miura tại AFF Cup 2014 và khởi đầu Vòng loại World Cup 2018."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-2009-home","year":2009,"title":"Vòng loại Asian Cup 2011 · SEA Games 25 — Áo Sân nhà ĐTQG Việt Nam (Nike)","type":"Sân nhà","tournament":"Vòng loại AFC Asian Cup 2011 · SEA Games 25 (2009)","brandName":"Nike","cut":"athletic","specId":"vn-2018","primary":"#D11E27","secondary":"#FACC15","accent":"#FFD700","shorts":"#D11E27","realPhoto":"assets/kits/national/vietnam/viet-nam-2009-home.webp?v=20270102vn3","collarLabel":"Cổ chữ V viền vàng nổi bật • Hai đường chỉ vàng uốn cong chạy dọc sườn áo, dấu Swoosh vàng (Nike)","material":"Nike Dri-FIT / Sphere Dry · 100% polyester vi sợi thấm hút mồ hôi, dệt thoáng khí","story":"Mẫu áo đấu sân nhà mở màn kỷ nguyên tài trợ lịch sử của Nike với bóng đá Việt Nam năm 2009 ngay sau chức vô địch AFF Cup 2008. Thiết kế gọn gàng, sắc nét với sắc đỏ rực phối viền cổ chữ V màu vàng, dấu Swoosh vàng ở ngực phải và hai đường viền vàng mảnh uốn dọc eo — đồng hành cùng ĐTQG Việt Nam của HLV Henrique Calisto tại Vòng loại Asian Cup 2011 và U23 Việt Nam tại SEA Games 25."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-1998-away","year":1998,"title":"Tiger Cup 1998 — Áo Sân khách ĐTQG Việt Nam (Adidas)","type":"Sân khách","tournament":"Tiger Cup 1998 tại Việt Nam (Á quân — Thế hệ Vàng)","brandName":"Adidas","cut":"boxy","specId":"vn-1998","primary":"#F2CC1B","secondary":"#C8102E","accent":"#1E1E1E","shorts":"#F2CC1B","realPhoto":"assets/kits/national/vietnam/viet-nam-1998-away.webp?v=20270102vn3","collarLabel":"Cổ bẻ polo đỏ 1 khuy đen • Thân vàng sọc dọc dệt chìm, 3 sọc đỏ ngang tay & huy hiệu VFF cổ điển (Adidas)","material":"Adidas Equipment · polyester dệt Jacquard bóng vân sọc dọc cổ điển thập niên 1990","story":"Mẫu áo sân khách màu vàng cực kỳ hiếm gặp và giàu giá trị sưu tầm của Đội tuyển Quốc gia Việt Nam do Adidas sản xuất năm 1998 trong kỳ Tiger Cup tổ chức trên sân nhà. Nổi bật với sắc vàng tươi dệt sọc dọc Jacquard chìm, cổ bẻ polo đỏ cài khuy đen, 3 sọc đỏ quấn ngang ống tay cùng huy hiệu Liên đoàn Bóng đá Việt Nam (VFF) hình tròn cổ điển trên ngực trái — dấu ấn khó quên của Thế hệ Vàng Hồng Sơn, Huỳnh Đức, Văn Sỹ Hùng."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-2020-home","year":2020,"title":"2020 — Áo Sân nhà ĐTQG Việt Nam (Grand Sport)","type":"Sân nhà","tournament":"Vòng loại World Cup 2022 khu vực châu Á & giao hữu ĐTQG 2020","brandName":"Grand Sport","cut":"raglan","specId":"vn-2018","primary":"#C8102E","secondary":"#B8893A","accent":"#FFD700","shorts":"#C8102E","realPhoto":"assets/kits/national/vietnam/viet-nam-2020-home.webp?v=20261231fix1","collarLabel":"Cổ tròn viền vàng đồng • Bo tay vàng đồng, họa tiết chìm bông sen & tia sáng trên nền đỏ thẫm (Grand Sport)","material":"Grand Sport Geo-Lite / Micro-Lite · 100% polyester vi sợi siêu nhẹ, dệt vân thoáng khí thấm hút mồ hôi","story":"Mẫu áo đấu sân nhà năm 2020 của Đội tuyển Quốc gia Việt Nam do Grand Sport (Thái Lan) thiết kế cho chiến dịch Vòng loại World Cup 2022 khu vực châu Á và AFF Cup 2020 (sau dời sang 2021 vì đại dịch COVID-19). Trên nền đỏ truyền thống, áo nổi bật với hoa văn bông sen cách điệu kết hợp dải tia sáng in chìm chéo thân trước cùng viền cổ và bo tay màu vàng đồng sang trọng."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-2020-away","year":2020,"title":"2020 — Áo Sân khách ĐTQG Việt Nam (Grand Sport)","type":"Sân khách","tournament":"Vòng loại World Cup 2022 khu vực châu Á & giao hữu ĐTQG 2020","brandName":"Grand Sport","cut":"raglan","specId":"vn-2008-away","primary":"#FFFFFF","secondary":"#C8102E","accent":"#FFD700","shorts":"#FFFFFF","realPhoto":"assets/kits/national/vietnam/viet-nam-2020-away.webp?v=20261231fix1","collarLabel":"Cổ tròn trắng viền đỏ mảnh • Bo tay đỏ, họa tiết chìm bông sen & tia sáng xám bạc (Grand Sport)","material":"Grand Sport Geo-Lite / Micro-Lite · 100% polyester vi sợi siêu nhẹ, dệt vân thoáng khí thấm hút mồ hôi","story":"Phiên bản sân khách năm 2020 của Đội tuyển Quốc gia Việt Nam do Grand Sport sản xuất song hành cùng mẫu sân nhà đỏ. Thiết kế lấy sắc trắng chủ đạo điểm xuyết viền cổ và bo tay đỏ, kết hợp họa tiết hoa sen cùng các tia sáng in chìm màu xám bạc chạy chéo ngực áo, gắn với giai đoạn chuẩn bị cho Vòng loại World Cup 2022 của thầy trò HLV Park Hang-seo."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-dtqg-2006-home","year":2006,"title":"2006 — Áo tạm thời ĐTQG Việt Nam (Li-Ning)","type":"Áo tạm thời","tournament":"Vòng loại Asian Cup 2007 & Agribank Cup / King's Cup 2006","brandName":"Li-Ning","cut":"athletic","specId":"vn-2018","primary":"#E65656","secondary":"#FFFFFF","accent":"#FFD700","shorts":"#E65656","realPhoto":"assets/kits/national/vietnam/viet-nam-dtqg-2006-home.webp?v=20261231fix1","collarLabel":"Cổ tròn viền gân đỏ đậm • Thiết kế trơn tối giản, logo Li-Ning trắng & Quốc kỳ kèm chữ VIỆT NAM","material":"Li-Ning AT Dry · polyester dệt mịn thoáng khí, thoát ẩm nhanh","story":"Mẫu áo đấu sân nhà giai đoạn chuyển giao năm 2006 của Đội tuyển Quốc gia Việt Nam do thương hiệu Li-Ning (Trung Quốc) cung cấp trước khi VFF ký hợp đồng dài hạn với đối tác mới. Chiếc áo mang phong cách tối giản với toàn thân đỏ trơn, cổ tròn bo đỏ đậm cùng logo Li-Ning trắng ở ngực phải — ghi dấu hành trình chuẩn bị của tuyển Việt Nam hướng tới VCK Asian Cup 2007 trên sân nhà."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-2005-home","year":2005,"title":"2005 — Áo Sân nhà ĐTQG Việt Nam (Tự sản xuất)","type":"Sân nhà","tournament":"Giao hữu quốc tế & chuẩn bị SEA Games 23 (2005)","brandName":"Tự sản xuất","cut":"athletic","specId":"vn-2018","primary":"#C8102E","secondary":"#FFFFFF","accent":"#FFD700","shorts":"#C8102E","realPhoto":"assets/kits/national/vietnam/viet-nam-2005-home.webp?v=20261231fix1","collarLabel":"Cổ chữ V viền trắng • Mảng phối trắng chạy dọc vai và tay áo, Quốc kỳ kèm chữ VIỆT NAM","material":"Polyester dệt mịn thoáng khí sản xuất trong nước (giai đoạn chuyển giao sau Adidas)","story":"Mẫu áo đấu sân nhà năm 2005 của Đội tuyển Quốc gia Việt Nam được đơn vị trong nước tự sản xuất trong giai đoạn chuyển giao sau khi kết thúc hợp đồng tài trợ kéo dài gần một thập kỷ với Adidas. Áo mang sắc đỏ tươi phối cổ tim trắng và mảng vai – tay trắng nổi bật, không gắn logo thương hiệu ngoại, chỉ đặt trang trọng Quốc kỳ cùng dòng chữ VIỆT NAM trên ngực trái."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-2005-away","year":2005,"title":"2005 — Áo Sân khách ĐTQG Việt Nam (Tự sản xuất)","type":"Sân khách","tournament":"Giao hữu quốc tế & chuẩn bị SEA Games 23 (2005)","brandName":"Tự sản xuất","cut":"athletic","specId":"vn-2008-away","primary":"#FFFFFF","secondary":"#1F5FBF","accent":"#FFD700","shorts":"#FFFFFF","realPhoto":"assets/kits/national/vietnam/viet-nam-2005-away.webp?v=20261231fix1","collarLabel":"Cổ tròn viền xanh dương • Mảng phối xanh dương dọc vai và tay áo trên nền trắng","material":"Polyester dệt mịn thoáng khí sản xuất trong nước (giai đoạn chuyển giao sau Adidas)","story":"Phiên bản sân khách năm 2005 của Đội tuyển Quốc gia Việt Nam cùng bộ thiết kế nội địa giai đoạn hậu Adidas. Khác với sắc trắng – đỏ quen thuộc, chiếc áo sử dụng phối màu trắng kết hợp viền cổ và dải cầu vai xanh dương đầy mới lạ, không in logo nhà tài trợ mà giữ trọn sự mộc mạc với Quốc kỳ Đỏ Sao Vàng trên ngực trái."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-2002-home-mau-1","year":2002,"title":"2002 — Áo Sân nhà (Mẫu 1) ĐTQG Việt Nam (Adidas)","type":"Sân nhà","tournament":"Tiger Cup 2002 (Huy chương Đồng) & giao hữu quốc tế 2002","brandName":"Adidas","cut":"boxy","specId":"vn-1998","primary":"#C8102E","secondary":"#FFFFFF","accent":"#FFD700","shorts":"#C8102E","realPhoto":"assets/kits/national/vietnam/viet-nam-2002-home-mau-1.webp?v=20261231fix1","collarLabel":"Cổ bẻ chữ V đỏ viền trắng • Tay áo và mảng sườn trắng bản rộng đặc trưng form Adidas 2002","material":"Adidas ClimaCool (Authentic) / Climalite (Replica) · polyester dệt lưới 2 lớp thoáng khí","story":"Mẫu áo đấu sân nhà (Mẫu 1) năm 2002 của Đội tuyển Quốc gia Việt Nam do Adidas thiết kế theo phom chuẩn World Cup 2002 với thân đỏ kết hợp mảng vai, tay áo và hai bên sườn trắng bản rộng. Giai đoạn này gắn liền với hành trình HLV Henrique Calisto dẫn dắt thế hệ Huỳnh Đức, Hồng Sơn, Minh Phương, Tài Em giành Huy chương Đồng Tiger Cup 2002."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-1998-1999-home-mau-2","year":1998,"season":"1998-1999","title":"1998-1999 — Áo Sân nhà (Mẫu 2) ĐTQG Việt Nam (Adidas)","type":"Sân nhà","tournament":"Giao hữu quốc tế 1998 & chuẩn bị Tiger Cup 1998 / SEA Games 20","brandName":"Adidas","cut":"boxy","specId":"vn-1998","primary":"#C8102E","secondary":"#F5C400","accent":"#FFD700","shorts":"#C8102E","realPhoto":"assets/kits/national/vietnam/viet-nam-1998-1999-home-mau-2.webp?v=20261231fix1","collarLabel":"Cổ bẻ polo đỏ cổ điển • Sọc dọc dệt chìm thân áo & 3 sọc trắng Adidas quấn ngang tay áo","material":"Adidas Equipment · polyester dệt Jacquard bóng vân sọc dọc thập niên 1990","story":"Mẫu áo sân nhà thứ 2 giai đoạn 1998–1999 của Đội tuyển Quốc gia Việt Nam do Adidas cung cấp, được sử dụng trong loạt trận giao hữu với các CLB nước ngoài đầu năm 1998 nhằm chuẩn bị cho Tiger Cup 1998 tại Hà Nội và TP.HCM. Thiết kế đậm chất retro cuối thập niên 1990 với cổ bẻ polo đỏ, vải Jacquard sọc dọc chìm bóng nhẹ cùng 3 sọc trắng bản lớn chạy vòng ngang tay áo."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-1993-1995-home","year":1995,"title":"1995 — Áo Sân nhà ĐTQG Việt Nam (Diadora)","type":"Sân nhà","tournament":"SEA Games 18 tại Chiang Mai 1995 (Huy chương Bạc lịch sử)","brandName":"Diadora","cut":"boxy","specId":"vn-1998","primary":"#E2481F","secondary":"#F5C400","accent":"#FFD700","shorts":"#E2481F","realPhoto":"assets/kits/national/vietnam/viet-nam-1993-1995-home.webp?v=20261231fix1","collarLabel":"Cổ bẻ polo đỏ viền chấm vàng • Sọc dọc đỏ – vàng phối hiệu ứng chuyển sắc cổ điển Diadora","material":"Diadora Polyester Jacquard · vải dệt bóng cổ điển thập niên 1990","story":"Một trong những thiết kế phá cách và hiếm gặp nhất lịch sử áo đấu ĐTQG Việt Nam giai đoạn 1993–1995 do hãng Diadora (Ý) sản xuất. Áo gây ấn tượng mạnh với họa tiết sọc dọc đỏ – vàng rực rỡ cùng hiệu ứng chuyển sắc đặc trưng thập niên 1990, gắn liền với kỷ nguyên HLV Karl-Heinz Weigang đưa Thế hệ Vàng Huỳnh Đức, Hồng Sơn, Hoàng Bửu, Công Minh giành tấm Huy chương Bạc SEA Games 18 năm 1995 đầy cảm xúc."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-1991-1992-home","year":1991,"season":"1991-1992","title":"1991-1992 — Áo Sân nhà ĐTQG Việt Nam (Tự sản xuất)","type":"Sân nhà","tournament":"SEA Games 16 tại Manila 1991 (Lần đầu ĐTQG Việt Nam thống nhất dự SEA Games)","brandName":"Tự sản xuất","cut":"boxy","specId":"vn-1998","primary":"#C8102E","secondary":"#FFFFFF","accent":"#FFD700","shorts":"#C8102E","realPhoto":"assets/kits/national/vietnam/viet-nam-1991-1992-home.webp?v=20261231fix1","collarLabel":"Cổ chữ V viền trắng bản dày • Sọc vai và bo tay trắng, in chữ COLUSA MILIKET vàng giữa ngực","material":"Polyester dệt thun cổ điển sản xuất trong nước đầu thập niên 1990","story":"Chiếc áo đấu sân nhà đầu tiên trong lịch sử Đội tuyển Quốc gia Việt Nam thống nhất khi trở lại đấu trường khu vực tại SEA Games 16 năm 1991 (Manila, Philippines). Mang đậm dấu ấn mộc mạc của thuở sơ khai hội nhập: áo chưa có logo Liên đoàn hay Quốc kỳ trên ngực, mà in nổi bật tên nhà tài trợ Colusa – Miliket màu vàng cỡ lớn ngay chính giữa ngực áo."},
    {"fifaCode":"VIE","id":"vn-adv-viet-nam-1991-1992-away","year":1991,"season":"1991-1992","title":"1991-1992 — Áo Sân khách ĐTQG Việt Nam (Tự sản xuất)","type":"Sân khách","tournament":"SEA Games 16 tại Manila 1991 (Lần đầu ĐTQG Việt Nam thống nhất dự SEA Games)","brandName":"Tự sản xuất","cut":"boxy","specId":"vn-2008-away","primary":"#FFFFFF","secondary":"#1F5FBF","accent":"#FFD700","shorts":"#FFFFFF","realPhoto":"assets/kits/national/vietnam/viet-nam-1991-1992-away.webp?v=20261231fix1","collarLabel":"Cổ chữ V viền xanh dương • Mảng vai xanh dương trên nền trắng, in chữ COLUSA MILIKET xanh giữa ngực","material":"Polyester dệt thun cổ điển sản xuất trong nước đầu thập niên 1990","story":"Phiên bản sân khách đầu tiên của Đội tuyển Quốc gia Việt Nam thống nhất giai đoạn 1991–1992, sử dụng song song với mẫu áo đỏ trong hành trình trở lại đấu trường Đông Nam Á tại SEA Games 16 (Manila 1991). Trên nền trắng phối cổ tim và vai xanh dương, áo giữ nguyên dấu ấn lịch sử độc đáo với dòng chữ nhà tài trợ Colusa – Miliket màu xanh in giữa ngực thay vì Quốc kỳ hay logo VFF."},
    {
      id: 'w-bra-2027-women-special', material: 'Nike Aero-FIT (Match Authentic — sợi dệt 3D tăng 238% độ thoáng khí) / Dri-FIT (Replica) · 2027',  fifaCode: 'BRA', year: 2027, type: 'Đặc biệt', gender: 'women',
      title: 'Brazil 2027 — Áo đặc biệt tuyển nữ', brandName: 'Nike',
      tournament: 'Phiên bản đặc biệt trước World Cup nữ 2027',
      primary: '#F5F5FA', secondary: '#16448A', accent: '#218150',
      collarLabel: 'Cổ xanh lam, họa tiết đốm chìm trên nền trắng',
      story: 'Nike và CBF giới thiệu mẫu áo trắng này trước World Cup nữ 2027 tại Brazil. Cách phối trắng và xanh lam gợi lại màu áo của các đội tuyển Brazil trước năm 1950. Trên nền vải dệt đốm chìm, dấu Swoosh và huy hiệu CBF cùng dùng màu xanh lá viền vàng.'
    },
    {
      id: 'w-arg-2027-away', tournament: 'Chu kỳ giải đấu quốc tế & giao hữu FIFA 2026–2027', material: 'Adidas CLIMACOOL+ (Authentic — cấu trúc nổi 3D tối ưu tản nhiệt) / CLIMACOOL (Replica) · 2026–2027',  fifaCode: 'ARG', year: 2027, type: 'Sân khách',
      title: 'Argentina 2027 — Áo sân khách', brandName: 'Adidas',
      primary: '#152544', secondary: '#315589', accent: '#D9BF81',
      collarLabel: 'Cổ chữ V viền vàng, sọc dọc xanh đậm xen đường ngang lượn sóng',
      story: 'Áo sân khách Argentina 2027 có các mảng sọc dọc xanh lam trên nền xanh navy. Những đường ngang nhỏ lượn sóng chạy từ thân sang tay áo. Logo ba lá Adidas và huy hiệu AFA ba sao cùng màu vàng với viền cổ, gấu tay và ba sọc trên vai.'
    },
    {
      id: 'w-wal-2027-home', tournament: "UEFA Nations League 2026/27 & Vòng loại EURO 2028", material: "SUDU Eco-Lite · 100% polyester tái chế siêu nhẹ thoáng khí", fifaCode: 'WAL', year: 2027, type: 'Sân nhà',
      title: 'Xứ Wales 2027 — Áo sân nhà', brandName: 'SUDU',
      primary: '#C42729', secondary: '#FFFFFF', accent: '#14633A',
      collarLabel: 'Cổ chữ V trắng, bo tay trắng, họa tiết ô vuông',
      story: 'Trên áo sân nhà 2027 của Xứ Wales, các cụm hoa nhỏ xen kẽ với ô bốn cánh cùng tông đỏ. Họa tiết chạy từ thân lên cả hai tay. Cổ chữ V và bo tay trắng cùng màu với nền khiên rồng đỏ viền xanh.'
    },
    {
      id: 'w-wal-2027-away', tournament: "UEFA Nations League 2026/27 & Vòng loại EURO 2028", material: "SUDU Eco-Lite · 100% polyester tái chế siêu nhẹ thoáng khí", fifaCode: 'WAL', year: 2027, type: 'Sân khách',
      title: 'Xứ Wales 2027 — Áo sân khách', brandName: 'SUDU',
      primary: '#F4CC32', secondary: '#181818', accent: '#B52026',
      collarLabel: 'Cổ bẻ đen sọc vàng, đường viền đen dọc sườn',
      story: 'Áo sân khách giữ họa tiết ô vuông của mẫu sân nhà nhưng chuyển sang nền vàng. Hai sọc đen ở mỗi cổ tay lặp lại cách phối màu trên cổ bẻ. Logo SUDU màu đen nằm đối diện huy hiệu rồng đỏ.'
    },
    {
      id: 'arg-2026-messi-tribute', material: 'Adidas CLIMACOOL+ / CLIMACOOL phiên bản đặc biệt · 2026',  fifaCode: 'ARG', year: 2026, type: 'Đặc biệt',
      title: 'Argentina 2026 — Áo tri ân Lionel Messi', brandName: 'Adidas',
      tournament: 'Phiên bản tri ân Lionel Messi', legendName: 'Lionel Messi', legendNumber: '10',
      primary: '#89BADA', secondary: '#FFFFFF', accent: '#C8A75A',
      collarLabel: 'Cổ tròn đen viền vàng, dải trắng giữa thân và họa tiết tia nắng',
      story: 'Adidas tri ân Lionel Messi bằng cách đưa biểu tượng cá nhân màu vàng của anh lên ngực phải, đối diện huy hiệu AFA ba sao. Dải trắng giữa hai mảng xanh da trời gợi màu quốc kỳ Argentina. Những đường kẻ mảnh tỏa ra từ giữa áo tạo hình mặt trời.'
    },
    {
      id: 'w-phi-2027-women-home', tournament: "FIFA Women's World Cup 2027 & Chu kỳ giải đấu châu Á", material: "Adidas CLIMACOOL+ / CLIMACOOL phiên bản ĐT Nữ · 2027", fifaCode: 'PHI', year: 2027, type: 'Sân nhà',
      title: 'Philippines 2027 — Áo sân nhà tuyển nữ', brandName: 'Adidas', gender: 'women',
      primary: '#FFFFFF', secondary: '#2955AB', accent: '#B01E32',
      collarLabel: 'Cổ chữ V xanh viền đỏ, ba dải sóng xanh trên nền trắng',
      story: 'Mẫu sân nhà 2027 của tuyển nữ Philippines có ba dải họa tiết xanh chạy ngang ngực, bụng và gấu áo. Các đường đồng tâm nối thành từng cụm sóng, bao quanh logo Adidas và huy hiệu PFF ở ngực. Viền đỏ nhấn ở cổ và mép tay.'
    },
    {
      id: 'w-cze-2027-home', tournament: "UEFA Nations League 2026/27 & Vòng loại EURO 2028", material: "Adidas CLIMACOOL+ (Authentic) / CLIMACOOL (Replica) · 2026–2027", fifaCode: 'CZE', year: 2027, type: 'Sân nhà',
      title: 'Cộng hòa Séc 2027 — Áo sân nhà', brandName: 'Adidas',
      primary: '#AF202B', secondary: '#FFFFFF', accent: '#19213C',
      collarLabel: 'Cổ tròn trắng lót xanh đậm, ba sọc trắng trên vai',
      story: 'Trên nền đỏ trơn của áo sân nhà Séc 2027, sư tử trắng đội vương miện nằm trong khiên đỏ viền vàng. Logo Adidas ba vạch màu trắng đồng bộ với ba sọc trên vai, cổ tròn và dải trắng sát mép tay.'
    },
    {
      id: 'w-cze-2027-away', material: "Adidas CLIMACOOL+ (Authentic) / CLIMACOOL (Replica) · 2026–2027", fifaCode: 'CZE', year: 2027, type: 'Sân khách',
      title: 'Cộng hòa Séc 2027 — Áo sân khách', brandName: 'Adidas',
      tournament: 'UEFA Nations League 2026/27 (gặp Croatia)',
      primary: '#FFFFFF', secondary: '#192440', accent: '#A41C31',
      collarLabel: 'Cổ đắp chéo xanh đậm viền đỏ, bo tay hai màu',
      story: 'Áo sân khách Séc 2027 (sử dụng tại UEFA Nations League 2026/27 gặp Croatia) đảo màu huy hiệu thành sư tử đỏ trên khiên trắng. Logo ba lá Adidas màu đỏ sẫm là điểm khác biệt với mẫu sân nhà. Ba sọc xanh đậm kéo từ cổ xuống vai, cùng màu với bo tay và cổ đắp chéo.'
    },
    {
      id: 'w-den-2026-alis', fifaCode: 'DEN', year: 2026, type: 'Đặc biệt',
      title: 'Đan Mạch 2026 — Áo đặc biệt Hummel x ALIS "Echoes of Denmark"', brandName: 'Hummel',
      tournament: 'Trận gặp Na Uy (17/11/2026)',
      primary: '#18181B', secondary: '#8E1624', accent: '#FFFFFF',
      collarLabel: 'Cổ tròn đen lót đỏ, chuyển sắc đen sang đỏ thẫm & đường viền đỏ dọc vai',
      material: 'Hummel BeeCool + ECO8 · 100% polyester tái chế từ 8 chai nhựa PET',
      story: 'Phiên bản áo đấu đặc biệt "Echoes of Denmark" năm 2026 là màn hợp tác giữa Hummel và thương hiệu streetwear Đan Mạch ALIS, được Đội tuyển Đan Mạch sử dụng trong trận gặp Na Uy ngày 17/11/2026. Thiết kế phá cách với phần thân trên đen chuyển sắc dần sang đỏ thẫm về phía gấu áo, phối đường chỉ đỏ mảnh quanh vai, viền tay và lót cổ cùng logo Hummel và huy hiệu DBU đơn sắc trắng đen.'
    },
    {
      id: 'w-nor-2027-women-home', fifaCode: 'NOR', year: 2027, type: 'Sân nhà', gender: 'women',
      title: 'Na Uy 2027 — Áo sân nhà tuyển nữ', brandName: 'Nike',
      tournament: 'FIFA Women\'s World Cup 2027',
      primary: '#B81C24', secondary: '#16233E', accent: '#F2E7C9',
      collarLabel: 'Cổ chữ V xanh navy viền trắng, mảng sườn xanh đậm & họa tiết hình học đỏ chìm',
      material: 'Nike Aero-FIT (Match Authentic — dệt 3D tăng 238% độ thoáng khí, 100% sợi tái chế) / Dri-FIT (Replica)',
      story: 'Mẫu áo đấu sân nhà của Đội tuyển nữ Na Uy hướng tới VCK FIFA Women\'s World Cup 2027 do Nike thiết kế. Thân áo đỏ rực phủ họa tiết khối hình học in chìm tông đậm nhạt, kết hợp cổ chữ V xanh navy viền trắng mảnh, mảng phối xanh đậm dưới tay và dọc hai bên sườn, nổi bật cùng dấu Swoosh vàng kem và huy hiệu NFF.'
    },
    {
      id: 'w-rus-2026-retro', fifaCode: 'RUS', year: 2026, type: 'Retro', cut: 'boxy',
      title: 'Nga 2026 — Áo Đấu Retro Tay Dài (Jögel)', brandName: 'Jögel',
      tournament: 'Phiên bản kỷ niệm Retro 2026', legendName: 'GOLOVIN', legendNumber: '10',
      primary: '#C81E24', secondary: '#8F1419', accent: '#FFFFFF', shorts: '#FFFFFF',
      realPhoto: 'assets/kits/national/world/RUS-2026-retro.webp',
      collarLabel: 'Cổ bẻ Polo chữ V đỏ • Tay dài cổ điển & dòng chữ РОССИЯ trắng trước ngực (Jögel)',
      material: 'Vải dệt thể thao cổ điển chính hãng Jögel phiên bản Retro 2026',
      story: 'Phiên bản áo đấu Retro tay dài năm 2026 của Đội tuyển Nga do Jögel thiết kế theo phong cách hoài cổ tri ân những chiếc áo đỏ huyền thoại thời Liên Xô. Nổi bật với sắc đỏ toàn thân, cổ bẻ polo chữ V viền trong in chữ ОСНОВА, logo Jögel và quốc huy đại bàng hai đầu in chìm tông đỏ cùng dòng chữ РОССИЯ trắng cỡ lớn ngang ngực.'
    },
    {
      id: 'rus-2024-home', fifaCode: 'RUS', year: 2024, type: 'Sân nhà', cut: 'raglan',
      title: 'Nga 2024 — Áo Đấu Sân Nhà (Jögel)', brandName: 'Jögel',
      tournament: 'Giao hữu quốc tế 2024', legendName: 'GOLOVIN', legendNumber: '17',
      primary: '#D41E22', secondary: '#FFFFFF', accent: '#D4AF37', shorts: '#FFFFFF',
      realPhoto: 'assets/kits/national/history/RUS/rus-2024-home.webp?v=20261227u17',
      collarLabel: 'Cổ tròn trắng • Họa tiết lông Chim Lửa (Zhar-Ptitsa) tỏa tâm & quốc huy vàng kim',
      material: 'Polyester vi sợi thoáng khí thấm hút mồ hôi (Jögel)',
      story: 'Mẫu áo đấu sân nhà chính thức đầu tiên của Đội tuyển Nga do thương hiệu nội địa Jögel sản xuất năm 2024. Thiết kế mang tên "Chim Lửa" (Zhar-Ptitsa) lấy cảm hứng từ truyền thuyết dân gian Nga với họa tiết cánh lông tỏa tròn từ chính giữa ngực trên nền đỏ rực, phối cổ tròn và viền tay áo trắng tinh tế.'
    },
    {
      id: 'rus-2022-home', fifaCode: 'RUS', year: 2022, type: 'Sân nhà', cut: 'raglan',
      title: 'Nga 2022 — Áo Đấu Sân Nhà (Adidas • Không phát hành)', brandName: 'Adidas',
      tournament: 'Không phát hành (Bị hủy vì lý do chính trị 2022)', legendName: 'GOLOVIN', legendNumber: '17',
      primary: '#C81D25', secondary: '#FFFFFF', accent: '#D4AF37', shorts: '#FFFFFF',
      realPhoto: 'assets/kits/national/history/RUS/rus-2022-home.webp?v=20261227u17',
      collarLabel: 'Cổ tròn trắng (phom Adidas 2022) • 3 sọc vai & bo tay trắng, vân dệt caro chìm (Chưa từng phát hành)',
      material: 'Adidas HEAT.RDY (Authentic) / AEROREADY (Replica) · 100% polyester tái chế',
      story: 'Mẫu áo đấu sân nhà dự kiến năm 2022 của Đội tuyển Nga do Adidas thiết kế trên phom chuẩn World Cup 2022 với sắc đỏ truyền thống, vân dệt ô chìm, logo Adidas 3 vạch mới không chữ cùng cổ tròn, bo tay và đường sườn trắng. Tuy nhiên, chiếc áo này không bao giờ được phát hành chính thức hay sử dụng thi đấu do các biến động chính trị năm 2022 khiến FIFA/UEFA đình chỉ ĐT Nga và Adidas chấm dứt hợp đồng tài trợ.'
    },
    {
      id: 'mda-2022-third', fifaCode: 'MDA', year: 2022, type: 'Áo thứ 3', cut: 'raglan',
      title: 'Moldova 2022 — Áo thứ ba (Jako)', brandName: 'Jako',
      tournament: 'UEFA Nations League & Vòng loại EURO (2022–2024)', legendName: 'NICOLAESCU', legendNumber: '9',
      primary: '#C81D25', secondary: '#FFFFFF', accent: '#8F141B', shorts: '#C81D25',
      realPhoto: 'assets/kits/national/world/MDA-2022-third.webp',
      collarLabel: 'Cổ chữ V viền trắng • Họa tiết Cây Sự Sống (Pomul Vieții) in chìm toàn thân & dải thổ cẩm trắng dọc sườn/bo tay (Jako)',
      material: 'JAKO Keep Dry · 100% polyester tái chế vi sợi thoát ẩm nhanh',
      story: 'Mẫu áo đấu thứ ba giai đoạn 2022–2024 của Đội tuyển Moldova do Jako thiết kế với sắc đỏ rực rỡ thuộc bộ sưu tập ba màu quốc kỳ (Xanh – Vàng – Đỏ). Toàn thân áo phủ họa tiết dân gian truyền thống "Cây Sự Sống" (Pomul Vieții) in chìm, phối dải hoa văn thổ cẩm trắng chạy dọc hai bên sườn và cổ tay áo, nổi bật cùng quốc huy đại bàng Moldova trên ngực phải, huy hiệu FMF bên trái và chữ JAKO ở chính giữa.'
    },
    {
      id: 'w-irn-2023-cafa-champ', fifaCode: 'IRN', year: 2023, type: 'Sân khách',
      title: 'Iran 2023 — Vô địch CAFA Nations Cup (Majid)', brandName: 'Majid',
      tournament: 'Vô địch CAFA Nations Cup 2023',
      primary: '#C81E2B', secondary: '#FFFFFF', accent: '#1E8A4C',
      realPhoto: 'assets/kits/national/tournaments/IRN-2023-cafa.webp?v=20261229champ1',
      collarLabel: 'Cổ tròn viền xanh lá – trắng • Tay áo họa tiết báo săn Ba Tư',
      material: 'Polyester vi sợi thoáng khí thấm hút mồ hôi (Majid)',
      story: 'Mẫu áo đỏ sân khách của ĐT Iran do Majid sản xuất, mặc trong chiến dịch vô địch CAFA Nations Cup 2023 (thắng Uzbekistan 1–0 ở chung kết tại Tashkent, Sardar Azmoun ghi bàn quyết định).'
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
    'w-png-2026-home': { qualityHidden: true },
    'h-uzb-2025-home-96737': {
      title: 'Uzbekistan 2025 — Sân nhà (7Saber)',
      brandName: '7Saber',
      tournament: 'Vô địch CAFA Nations Cup 2025'
    },
    'h-ind-1996-home-55246': {"year":1997,"title":"Ấn Độ 1997 — Áo Sân Nhà Vô Địch SAFF Gold Cup (Umbro)","tournament":"SAFF Championship 1997 • Vô địch","collarLabel":"Cổ bẻ Polo ba màu quốc kỳ Ấn Độ (Xanh lá – Trắng – Cam) • Umbro","story":"Mẫu áo sân nhà trắng cổ bẻ polo viền ba màu quốc kỳ của Umbro đồng hành cùng Đội tuyển Ấn Độ thắng đậm Maldives 5–1 ở trận chung kết tại Kathmandu để lần thứ 2 vô địch SAFF Gold Cup 1997.","qualityHidden":false},
    'w-cze-2027-away': {
      tournament: 'UEFA Nations League 2026/27 (gặp Croatia)',
      story: 'Áo sân khách Séc 2027 (sử dụng tại UEFA Nations League 2026/27 gặp Croatia) đảo màu huy hiệu thành sư tử đỏ trên khiên trắng. Logo ba lá Adidas màu đỏ sẫm là điểm khác biệt với mẫu sân nhà. Ba sọc xanh đậm kéo từ cổ xuống vai, cùng màu với bo tay và cổ đắp chéo.'
    },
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
      material: 'Polyester Umbro dệt Jacquard bóng đặc trưng',
      story: 'Mẫu áo đấu sân nhà lịch sử đầu tiên của Đội tuyển Ukraina độc lập năm 1992 (ra mắt trong trận giao hữu gặp Hungary ngày 29/4/1992) do Umbro sản xuất, nổi bật với thân vàng, tay áo raglan xanh lam điểm sọc đỏ - cam và huy hiệu đinh ba УКРАЇНА.'
    },
    'h-cod-2005-home-73318': {
      year: 2002,
      title: 'CHDC Congo 2002 — Áo Sân nhà (Nike)',
      brandName: 'Nike',
      tournament: 'CAF / AFCON 2002',
      collarLabel: 'Cổ bẻ Polo vàng viền chữ V xanh navy • Mảng sườn & dưới tay phối xanh navy - trắng (Nike)',
      material: 'Nike Cool Motion 2 lớp lưới / Dri-FIT · polyester thoáng khí',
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
      brandName: 'Liên đoàn tự sản xuất',
      collarLabel: 'Cổ bẻ Polo chữ V trắng • Dải vai & bo tay trắng trên nền xanh lá cổ điển',
      material: 'Polyester dệt Jacquard bóng cổ điển',
      story: 'Mẫu áo đấu sân nhà cổ điển năm 1991 của Đội tuyển Mali (biệt danh "Les Aigles") với sắc xanh lá truyền thống phối cổ bẻ polo chữ V, dải vai và bo tay trắng cùng huy hiệu FEMAFOOT.'
    },
    'h-srb-2006-away-69386': {
      "brandName": "Lotto",
      "title": "Serbia (Serbia & Montenegro) 2006 — Áo Sân khách (Lotto)",
      "material": "Lotto Deep Dry · polyester vi sợi thấm hút mồ hôi nhanh",
      "collarLabel": "Cổ chữ V hiện đại • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Serbia mùa 2006 do Lotto sản xuất. Ngày 16/6/2006, Serbia thua Argentina 0–6 tại World Cup 2006. Tại giải này, đội thua 3 trận."
    },
    'h-svn-1991-home-87896': {
      title: 'Slovenia (Nam Tư) 1990 — Áo Đấu FIFA World Cup 1990 (Adidas)',
      brandName: 'Adidas',
      tournament: 'FIFA World Cup 1990 (Nam Tư)',
      collarLabel: 'Cổ chữ V trắng • 3 sọc vai trắng, họa tiết xanh-đỏ-trắng cổ điển (Adidas — Nam Tư 1990)',
      material: 'Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990',
      story: 'Năm 1990 Slovenia vẫn thuộc Liên bang Nam Tư (chưa tách độc lập và chưa có trận đấu riêng). Các tuyển thủ Slovenia như Srečko Katanec khoác áo ĐT Nam Tư tranh tài tại FIFA World Cup 1990 trong mẫu áo xanh Adidas kinh điển này.'
    },
    'h-mne-2006-home-23918': {
      title: 'Montenegro (Serbia & Montenegro) 2006 — Áo Đấu FIFA World Cup 2006 (Lotto)',
      brandName: 'Lotto',
      tournament: 'FIFA World Cup 2006 (Serbia & Montenegro)',
      collarLabel: 'Cổ bẻ xanh lam • Phối mảng trắng góc vai & sườn (Lotto — Serbia & Montenegro 2006)',
      material: 'Lotto Deep Dry · polyester vi sợi thấm hút mồ hôi nhanh',
      story: 'Mùa hè 2006 Montenegro vừa tuyên bố độc lập nhưng vẫn thi đấu chung cùng Serbia tại FIFA World Cup 2006 dưới tên gọi Serbia & Montenegro (ĐT Montenegro chỉ ra mắt trận đầu tiên vào tháng 3/2007).'
    },
    'h-kos-2000-home-30724': {
      title: 'Kosovo (Nam Tư) 2000 — Áo Đấu UEFA EURO 2000 (Adidas)',
      brandName: 'Adidas',
      tournament: 'UEFA EURO 2000 (Nam Tư)',
      collarLabel: 'Cổ bẻ Polo chữ V trắng • 3 sọc vai trắng & mảng sườn trắng (Adidas — Nam Tư 2000)',
      material: 'Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990',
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
      material: 'Polyester dệt thể thao thấm hút Grand Sport',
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
      material: 'Joma Dry MX · polyester thấm hút mồ hôi',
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
      material: 'Nike Dri-FIT / Sphere Dry · polyester tái chế thấm hút mồ hôi',
      story: 'Mẫu áo đấu sân nhà năm 2009 của Đội tuyển Libya do Nike sản xuất với tông xanh lục truyền thống thời kỳ trước năm 2011, nổi bật với cổ tròn và bo tay áo màu trắng tương phản cùng dấu ấn đặc trưng của logo Nike và biểu trưng nhà tài trợ Eni trên ngực phải.'
    },
    'tour-mtn-2021-afcon': {
      type: 'Sân khách',
      title: 'Mauritania 2021 — Áo Sân khách AFCON 2021 (AB Sport)',
      brandName: 'AB Sport',
      primary: '#FFFFFF',
      secondary: '#007A3D',
      accent: '#D21034',
      collarLabel: 'Cổ tròn đỏ • Dải vân cọ xanh lá - đỏ dọc chính giữa ngực, bo tay & sườn bất đối xứng in chữ FFRIM (AB Sport)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AB Sport)',
      story: 'Mẫu áo đấu sân khách mùa 2021 của Đội tuyển Mauritania do AB Sport sản xuất, đồng hành cùng đội tại VCK AFCON 2021 (thi đấu tháng 1/2022 tại Cameroon). Thiết kế nổi bật trên nền trắng vân xám với dải họa tiết cọ xanh lá - đỏ chạy dọc chính giữa ngực cùng bo tay và đường sườn bất đối xứng xanh lá - đỏ mang đậm màu cờ Mauritania.'
    },
    'w-aze-2026-home': {
      year: 2026,
      title: 'Azerbaijan 2026 — Áo Sân nhà (Puma)',
      brandName: 'Puma',
      primary: '#165B7A',
      secondary: '#0E425B',
      accent: '#FFFFFF',
      collarLabel: 'Cổ tròn xanh đậm • Họa tiết sọc mảnh dọc chuyển sắc phần ngực trên & cầu vai (Puma)',
      material: 'PUMA ULTRAWEAVE 2.0 + dryCELL (Authentic — ripstop siêu nhẹ 72g co giãn 4 chiều) / RE:FIBRE + dryCELL (Replica)',
      story: 'Mẫu áo đấu sân nhà mùa 2026 của Đội tuyển Azerbaijan do Puma sản xuất với tông xanh lam đậm (teal) đặc trưng, nổi bật với các đường sọc mảnh dọc mờ dần từ ngực xuống thân áo cùng logo Puma trắng và huy hiệu ngọn lửa AFFA.'
    },
    'w-aze-2026-away': {
      year: 2026,
      title: 'Azerbaijan 2026 — Áo Sân khách (Puma)',
      brandName: 'Puma',
      primary: '#FFFFFF',
      secondary: '#D0D5DC',
      accent: '#181818',
      collarLabel: 'Cổ tròn trắng • Họa tiết sọc mảnh dọc xám nhạt chuyển sắc phần ngực trên (Puma)',
      material: 'PUMA ULTRAWEAVE 2.0 + dryCELL (Authentic — ripstop siêu nhẹ 72g co giãn 4 chiều) / RE:FIBRE + dryCELL (Replica)',
      story: 'Mẫu áo đấu sân khách mùa 2026 của Đội tuyển Azerbaijan do Puma sản xuất trên nền trắng tối giản, đồng bộ thiết kế sọc mảnh dọc xám nhạt mờ dần ở nửa thân trên cùng logo Puma đen và huy hiệu AFFA.'
    },
    'w-yem-2026-home': {
      year: 2025,
      title: 'Yemen 2025 — Sân nhà (Offside)',
      tournament: 'Vòng loại Asian Cup (theo mùa áo)',
      brandName: 'Offside',
      primary: '#C81D25',
      secondary: '#1A1A1A',
      accent: '#FFFFFF',
      collarLabel: 'Cổ chữ V viền đen • Họa tiết chữ cổ Musnad dọc thân áo & quốc kỳ Yemen giữa ngực (Offside)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Offside)',
      story: 'Áo sân nhà mùa 2025 của Đội tuyển Yemen do Offside sản xuất với sắc đỏ đặc trưng phủ họa tiết chữ cổ Musnad (Sabaean) đầy bản sắc, cổ V và bo tay đen cùng quốc kỳ Yemen đặt giữa ngực. Tại vòng loại Asian Cup 2025, Yemen thắng đậm Brunei 9–0 (14/10/2025).'
    },
    'w-yem-2026-away': {
      year: 2025,
      title: 'Yemen 2025 — Sân khách (Offside)',
      tournament: 'Vòng loại Asian Cup (theo mùa áo)',
      brandName: 'Offside',
      primary: '#F5F5F7',
      secondary: '#C81D25',
      accent: '#1A1A1A',
      collarLabel: 'Cổ chữ V trắng viền đỏ • Họa tiết dải chữ cổ Musnad màu xám bạc (Offside)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Offside)',
      story: 'Áo sân khách mùa 2025 của Đội tuyển Yemen do Offside sản xuất trên nền trắng tinh khôi điểm xuyết các dải họa tiết chữ cổ Musnad màu xám bạc dọc thân áo, phối viền cổ và bo tay đỏ cùng quốc kỳ Yemen giữa ngực. Tại vòng loại Asian Cup 2025, đội thắng Brunei 2–0 (9/10/2025).'
    },
    'w-cta-2026-home': {
      year: 2025,
      title: 'Cộng hòa Trung Phi 2025 — Sân nhà (AB Sport)',
      tournament: 'Vòng loại World Cup & AFCON (theo mùa áo)',
      brandName: 'AB Sport',
      primary: '#2346B8',
      secondary: '#FFFFFF',
      accent: '#FACC15',
      collarLabel: 'Cổ tròn xanh dương • Họa tiết mặt sư tử Bamara in chìm & bản đồ quốc kỳ trước ngực (AB Sport)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AB Sport)',
      story: 'Mẫu áo đấu sân nhà mùa 2025 của Đội tuyển Cộng hòa Trung Phi (Les Fauves) do AB Sport thiết kế với tông xanh dương chủ đạo, nổi bật với họa tiết đầu sư tử Bamara in chìm giữa thân áo, bản đồ Cộng hòa Trung Phi màu quốc kỳ trước ngực và bo tay sọc cờ 4 màu.'
    },
    'w-cta-2026-away': {
      year: 2025,
      title: 'Cộng hòa Trung Phi 2025 — Sân khách (AB Sport)',
      tournament: 'Vòng loại World Cup & AFCON (theo mùa áo)',
      brandName: 'AB Sport',
      primary: '#FFFFFF',
      secondary: '#2346B8',
      accent: '#FACC15',
      collarLabel: 'Cổ chữ V trắng • Họa tiết mặt sư tử Bamara & chữ bamara giữa ngực (AB Sport)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AB Sport)',
      story: 'Mẫu áo đấu sân khách mùa 2025 của Đội tuyển Cộng hòa Trung Phi do AB Sport thiết kế trên nền trắng trang nhã, giữ trọn họa tiết đầu sư tử Bamara cùng dòng chữ "bamara" in chìm giữa thân áo, bản đồ quốc kỳ trước ngực và viền tay áo đa sắc.'
    },
    'w-mda-2026-home': {
      qualityHidden: true
    },
    'w-mda-2026-away': {
      qualityHidden: true
    },
    'h-mda-2022-home-88041': {
      year: 2022,
      title: 'Moldova 2022 — Sân nhà (Jako)',
      brandName: 'Jako',
      primary: '#1846A8',
      secondary: '#FFFFFF',
      accent: '#0C2579',
      collarLabel: 'Cổ chữ V viền trắng • Họa tiết Cây Sự Sống (Pomul Vieții) in chìm & dải thổ cẩm trắng hai bên sườn/bo tay (Jako)',
      material: 'JAKO Keep Dry · 100% polyester tái chế vi sợi thoát ẩm nhanh',
      story: 'Mẫu áo đấu sân nhà giai đoạn 2022–2024 của Đội tuyển Moldova do Jako thiết kế với sắc xanh lam truyền thống, phủ họa tiết dân gian "Cây Sự Sống" (Pomul Vieții) in chìm toàn thân cùng dải hoa văn trắng dọc sườn và bo tay áo. Đội tuyển sử dụng bộ trang phục này xuyên suốt chiến dịch UEFA Nations League 2022 và vòng loại EURO 2024 đầy ấn tượng.'
    },
    'fka-66781': {
      qualityHidden: false,
      year: 2022,
      title: 'Moldova 2022 — Sân khách (Jako)',
      type: 'Sân khách',
      tournament: 'UEFA Nations League & Vòng loại EURO (2022–2024)',
      brandName: 'Jako',
      primary: '#F4B92B',
      secondary: '#FFFFFF',
      accent: '#D99714',
      collarLabel: 'Cổ chữ V vàng • Tay áo trắng phối bo tay và dải sườn họa tiết thổ cẩm vàng, thân áo in chìm Cây Sự Sống (Jako)',
      material: 'JAKO Keep Dry · 100% polyester tái chế vi sợi thoát ẩm nhanh',
      story: 'Mẫu áo đấu sân khách giai đoạn 2022–2024 của Đội tuyển Moldova do Jako sản xuất, kết hợp thân áo vàng rực in chìm họa tiết dân gian "Cây Sự Sống" với đôi tay trắng nổi bật cùng dải hoa văn truyền thống vàng chạy dọc sườn và cổ tay áo.'
    },
    'w-afg-2026-home': {
      year: 2025,
      title: 'Afghanistan 2025 — Sân nhà (SIX5SIX)',
      brandName: 'SIX5SIX',
      primary: '#C41E22',
      secondary: '#FFFFFF',
      accent: '#9E1418',
      collarLabel: 'Cổ tròn viền trắng • Họa tiết ô trám gốm Thánh đường Xanh (Blue Mosque) & thư pháp Ả Rập chìm (SIX5SIX)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (SIX5SIX)',
      story: 'Mẫu áo đấu sân nhà giai đoạn 2024–2025 của Đội tuyển Afghanistan do SIX5SIX thiết kế với sắc đỏ truyền thống, nổi bật với họa tiết ô trám lấy cảm hứng từ gạch khảm Thánh đường Xanh (Blue Mosque) kết hợp nét thư pháp Ả Rập khắc tên đất nước Afghanistan, cổ tròn và bo tay trắng tinh giản.'
    },
    'w-afg-2026-away': {
      year: 2025,
      title: 'Afghanistan 2025 — Sân khách (SIX5SIX)',
      brandName: 'SIX5SIX',
      primary: '#F4F5F7',
      secondary: '#C41E22',
      accent: '#1F2937',
      collarLabel: 'Cổ tròn viền đỏ • Họa tiết ô trám gốm Thánh đường Xanh xám bạc in chìm trên nền trắng (SIX5SIX)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (SIX5SIX)',
      story: 'Mẫu áo đấu sân khách giai đoạn 2024–2025 của Đội tuyển Afghanistan do SIX5SIX thiết kế trên nền trắng trang nhã phủ họa tiết ô trám gạch khảm Thánh đường Xanh tông xám bạc, phối viền cổ và bo tay đỏ nổi bật cùng logo SIX5SIX đen và huy hiệu AFF.'
    },
    'w-tpe-2026-home': {
      year: 2026,
      title: 'Đài Bắc Trung Hoa 2026 — Sân nhà (Entes)',
      brandName: 'Entes',
      primary: '#153C9E',
      secondary: '#38BDF8',
      accent: '#0B2466',
      collarLabel: 'Cổ tròn viền xanh ngọc • Họa tiết vân sóng lam đậm chìm toàn thân & dòng chữ ENTES giữa ngực',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Entes)',
      story: 'Mẫu áo đấu sân nhà giai đoạn 2025–2026 của Đội tuyển Đài Bắc Trung Hoa do thương hiệu nội địa Entes sản xuất với sắc xanh lam truyền thống phối họa tiết vân sóng chéo màu xanh đậm đầy năng động, cổ tròn và bo tay viền xanh ngọc cùng huy hiệu CTFA.'
    },
    'w-tpe-2026-away': {
      year: 2026,
      title: 'Đài Bắc Trung Hoa 2026 — Sân khách (Entes)',
      brandName: 'Entes',
      primary: '#E6F1F8',
      secondary: '#153C9E',
      accent: '#C81D25',
      collarLabel: 'Cổ tròn xám nhạt • Nền trắng xanh băng phủ họa tiết vân mây chìm & bo tay viền đỏ – navy (Entes)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Entes)',
      story: 'Mẫu áo đấu sân khách giai đoạn 2025–2026 của Đội tuyển Đài Bắc Trung Hoa do Entes thiết kế trên nền trắng pha ánh xanh băng thanh thoát phủ họa tiết vân sóng nhạt chìm, phối bo tay viền đỏ – xanh navy nổi bật cùng chữ ENTES giữa ngực và huy hiệu CTFA.'
    },
    'w-dma-2026-home': {
      year: 2025,
      title: 'Dominica 2025 — Sân nhà (Stimulus)',
      brandName: 'Stimulus',
      primary: '#1C8C54',
      secondary: '#F2C94C',
      accent: '#FFFFFF',
      collarLabel: 'Cổ chữ V viền vàng • Thân áo xanh lá họa tiết hình học chìm & vai phối dải vàng – trắng (Stimulus)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Stimulus)',
      story: 'Mẫu áo đấu sân nhà mùa 2025 của Đội tuyển Dominica do Stimulus sản xuất với sắc xanh lá đặc trưng phủ họa tiết hình học chìm tinh tế, nổi bật cùng viền cổ chữ V, dải cầu vai và bo tay vàng – trắng đi kèm huy hiệu DFA.'
    },
    'w-dma-2026-away': {
      year: 2025,
      title: 'Dominica 2025 — Sân khách (Stimulus)',
      brandName: 'Stimulus',
      primary: '#F7F8FA',
      secondary: '#1C8C54',
      accent: '#F2C94C',
      collarLabel: 'Cổ chữ V viền xanh lá • Nền trắng tối giản phối đường viền vai, sườn và bo tay xanh lá (Stimulus)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Stimulus)',
      story: 'Mẫu áo đấu sân khách mùa 2025 của Đội tuyển Dominica do Stimulus thiết kế trên nền trắng thanh lịch, tạo điểm nhấn bằng cổ chữ V, đường kẻ vai, bo tay và mảng sườn xanh lá cùng họa tiết logo Stimulus chạy dọc tay áo.'
    },
    'h-tga-2024-home-97036': {
      qualityHidden: false
    },
    'h-tga-2007-home-63056': {
      qualityHidden: true
    },
    'w-cay-2026-home': {
      year: 2025,
      title: 'Quần đảo Cayman 2025 — Sân nhà (Skyros Sports)',
      brandName: 'Skyros Sports',
      primary: '#1652B8',
      secondary: '#C81D25',
      accent: '#FFFFFF',
      collarLabel: 'Cổ tròn phối trắng – đỏ • Họa tiết 3 sư tử hải quân bên ngực trái & dải chéo đỏ rực (Skyros Sports)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Skyros Sports)',
      story: 'Mẫu áo đấu sân nhà giai đoạn 2024–2025 của Đội tuyển Quần đảo Cayman do Skyros Sports thiết kế với sắc xanh lam chủ đạo, nổi bật với họa tiết 3 chú sư tử truyền thống từ quốc huy bao quanh huy hiệu CIFA, các vệt chéo đỏ năng động ở thân dưới và tay áo.'
    },
    'w-cay-2026-away': {
      year: 2025,
      title: 'Quần đảo Cayman 2025 — Sân khách (Skyros Sports)',
      brandName: 'Skyros Sports',
      primary: '#C81D25',
      secondary: '#1652B8',
      accent: '#181818',
      collarLabel: 'Cổ tròn phối trắng – đen • Họa tiết 3 sư tử đen bên ngực trái & dải chéo xanh lam (Skyros Sports)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Skyros Sports)',
      story: 'Mẫu áo đấu sân khách giai đoạn 2024–2025 của Đội tuyển Quần đảo Cayman do Skyros Sports sản xuất trên nền đỏ rực, đồng bộ thiết kế 3 chú sư tử đen cùng họa tiết vệt chéo xanh lam ở thân áo và bo tay đen.'
    },
    'fka-31786': {
      qualityHidden: false,
      year: 2016,
      title: 'Quần đảo Cayman 2016 — Sân nhà (Adidas)',
      brandName: 'Adidas',
      primary: '#A81920',
      secondary: '#FFFFFF',
      accent: '#7F1218',
      collarLabel: 'Cổ chữ V viền trắng • Ba sọc vai trắng và bo tay trắng cổ điển (Adidas)',
      material: 'Adidas Adizero (Authentic — siêu nhẹ) / ClimaCool (Replica)',
      story: 'Mẫu áo đấu sân nhà giai đoạn 2015–2016 của Đội tuyển Quần đảo Cayman do Adidas sản xuất với sắc đỏ thẫm đặc trưng, phối cổ chữ V, 3 sọc vai và bo tay trắng gọn gàng cùng huy hiệu CIFA trên ngực trái.'
    },
    'h-cay-1995-home-90862': {
      year: 1998,
      title: 'Quần đảo Cayman 1998 — Sân nhà (Umbro)',
      brandName: 'Umbro',
      primary: '#C81E24',
      secondary: '#FFFFFF',
      accent: '#1E3A8A',
      collarLabel: 'Cổ bẻ Polo viền trắng • Hai sọc dọc trắng chạy từ vai trái xuống gấu áo & chữ CIFA giữa ngực (Umbro)',
      material: 'Polyester cổ điển chính hãng Umbro cuối thập niên 1990',
      story: 'Mẫu áo đấu sân nhà năm 1998 của Đội tuyển Quần đảo Cayman do Umbro sản xuất theo phong cách cổ điển cuối thập niên 1990 với cổ bẻ polo trắng, hai sọc dọc trắng bất đối xứng chạy suốt bên trái thân áo và logo Umbro – CIFA đặt trang trọng chính giữa ngực.'
    },
    'w-vir-2026-away': {
      qualityHidden: true
    },
    'fka-283713': {
      qualityHidden: false,
      year: 2024,
      title: 'Quần đảo Virgin (Mỹ) 2024 — Sân nhà',
      primary: '#6AB3E0',
      secondary: '#F5C400',
      accent: '#1C7C54',
      collarLabel: 'Cổ tròn xanh thiên thanh • Họa tiết xoắn ốc chìm toàn thân & dải chữ V caro Madras đa sắc ngang ngực',
      material: 'Polyester vi sợi thoáng khí thấm hút mồ hôi'
    },
    'w-vgb-2026-home': {
      qualityHidden: false,
      brandName: 'Savi',
      title: 'Quần đảo Virgin (Anh) 2026 — Sân nhà (Savi)',
      primary: '#F2A528',
      secondary: '#197D49',
      accent: '#C8232C',
      collarLabel: 'Cổ tròn viền xanh lá • Họa tiết đồ họa lấy cảm hứng từ cờ & thiên nhiên quần đảo (Savi)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Savi)',
      story: 'Áo sân nhà của Quần đảo Virgin (Anh) mùa 2026 do Savi sản xuất. Ngày 29/3/2026, Quần đảo Virgin (Anh) thắng Anguilla 4–0 tại CONCACAF Series. Tính riêng năm 2026 tại CONCACAF Series, đội thắng 1 trận, hòa 1 trận.'
    },
    'w-vgb-2026-away': {
      qualityHidden: false,
      brandName: 'Savi',
      title: 'Quần đảo Virgin (Anh) 2026 — Sân khách (Savi)',
      primary: '#1D9455',
      secondary: '#F2B828',
      accent: '#1652B8',
      collarLabel: 'Cổ tròn viền vàng • Thân áo xanh lá họa tiết đồ họa cờ & đường nét bản địa (Savi)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Savi)',
      story: 'Áo sân khách của Quần đảo Virgin (Anh) mùa 2026 do Savi sản xuất. Ngày 26/3/2026, Quần đảo Virgin (Anh) hòa Quần đảo Cayman 1–1 tại CONCACAF Series. Tính riêng năm 2026 tại CONCACAF Series, đội thắng 1 trận, hòa 1 trận.'
    },
    'fka-384385': {
      qualityHidden: true
    },
    'fka-432353': {
      qualityHidden: false,
      year: 2016,
      title: 'Quần đảo Virgin (Anh) 2016 — Sân nhà (Adidas)',
      brandName: 'Adidas',
      primary: '#1F7A52',
      secondary: '#F2C94C',
      accent: '#134B32',
      collarLabel: 'Cổ bẻ Polo vàng cổ điển • Phối tay xanh đậm & ba sọc vai vàng (Adidas)',
      material: 'Adidas Adizero (Authentic — siêu nhẹ) / ClimaCool (Replica)'
    },
    'h-vgb-1999-home-76353': {
      qualityHidden: false,
      year: 2001,
      title: 'Quần đảo Virgin (Anh) 2001 — Sân nhà (Nike)',
      primary: '#157A42',
      secondary: '#FFFFFF',
      accent: '#F2C94C',
      collarLabel: 'Cổ tròn viền trắng • Tay dài xanh lá cổ điển phối bo tay trắng (Nike)'
    },
    'fka-444989': {
      qualityHidden: true
    },
    'w-aia-2026-home': {
      qualityHidden: false,
      brandName: 'Stimulus',
      title: 'Anguilla 2026 — Sân nhà (Stimulus)',
      primary: '#4CC2E6',
      secondary: '#F05A28',
      accent: '#FFFFFF',
      collarLabel: 'Cổ chữ V viền cam • Nền xanh ngọc biển phủ họa tiết hoa văn hình học cam tinh tế (Stimulus)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Stimulus)',
      story: 'Áo sân nhà của Anguilla mùa 2026 do Stimulus sản xuất. Ngày 29/9/2026, Anguilla thua Aruba 0–2 tại CONCACAF Nations League. Tính riêng năm 2026 tại CONCACAF Nations League, đội thua 4 trận.'
    },
    'w-aia-2026-away': {
      qualityHidden: false,
      brandName: 'Stimulus',
      title: 'Anguilla 2026 — Sân khách (Stimulus)',
      primary: '#F7F8FA',
      secondary: '#F28C28',
      accent: '#28A9E0',
      collarLabel: 'Cổ chữ V viền cam • Nền trắng hiện đại phối họa tiết tam giác đa sắc cam – xanh ngọc ở thân dưới (Stimulus)',
      material: 'Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Stimulus)',
      story: 'Áo sân khách của Anguilla mùa 2026 do Stimulus sản xuất. Ngày 26/3/2026, Anguilla thắng Bahamas 3–1 tại CONCACAF Series. Tính riêng năm 2026 tại CONCACAF Series, đội thắng 1 trận, thua 1 trận.'
    },
    'w-atg-2026-home': {
      year: 2026,
      title: 'Antigua và Barbuda 2026 — Sân nhà (Joma)',
      brandName: 'Joma',
      primary: '#F2D63D',
      secondary: '#1E1E1E',
      accent: '#4E6B2D',
      collarLabel: 'Cổ chữ V viền đen • Thân áo vàng rực phối tay họa tiết lá cọ đen – vàng nổi bật (Joma)',
      material: 'Joma Micro-Mesh System · 100% polyester tái chế thoáng khí nhanh khô',
      story: 'Áo sân nhà của Antigua và Barbuda giai đoạn 2024–2026 do Joma sản xuất. Ngày 5/6/2024, Antigua và Barbuda hòa Bermuda 1–1 tại vòng loại World Cup. Tính riêng năm 2024 tại vòng loại World Cup, đội hòa 1 trận, thua 1 trận.'
    },
    'w-atg-2026-away': {
      year: 2026,
      title: 'Antigua và Barbuda 2026 — Sân khách (Joma)',
      brandName: 'Joma',
      primary: '#F7F8FA',
      secondary: '#F2C94C',
      accent: '#C81D25',
      collarLabel: 'Cổ chữ V viền vàng • Nền trắng tối giản phối bo tay vàng và quốc kỳ Antigua & Barbuda giữa ngực (Joma)',
      material: 'Joma Micro-Mesh System · 100% polyester tái chế thoáng khí nhanh khô'
    },
    'tour-bra-1996-concacaf': {
      "brandName": "Umbro",
      "title": "Brazil 1996 — Áo Đấu CONCACAF Gold Cup 1996 (Umbro)",
      "material": "Polyester Umbro dệt Jacquard bóng đặc trưng",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu CONCACAF Gold Cup 1996 (Umbro)",
      "story": "Mẫu áo đấu thi đấu chính thức của Đội tuyển Brazil tại CONCACAF Gold Cup 1996 do Umbro thiết kế, lưu giữ dấu ấn bản sắc màu áo và phom dáng đặc trưng của đội tuyển tại giải đấu."
    },
    'h-sui-1982-home-55315': {
      "brandName": "Adidas",
      "title": "Thụy Sĩ 1982 — Áo Sân nhà (Adidas)",
      "material": "Cotton / Polyester cổ điển",
      "collarLabel": "Cổ bẻ Polo truyền thống • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Thụy Sĩ mùa 1982 do Adidas sản xuất. Ngày 17/11/1982, Thụy Sĩ thắng Scotland 2–0 tại vòng loại EURO. Tính riêng năm 1982 tại vòng loại EURO, đội thắng 1 trận, thua 1 trận."
    },
    'tour-aut-2020-euro': {
      "brandName": "Puma",
      "title": "Áo 2020 — Áo Đấu UEFA EURO 2020 (Puma)",
      "material": "PUMA evoKNIT / dryCELL · polyester dệt liền mạch thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu UEFA EURO 2020",
      "story": "Áo sân nhà của Áo mùa 2020 do Puma sản xuất. Ngày 13/6/2021, Áo thắng Bắc Macedonia 3–1 tại UEFA EURO 2020. Trong 4 trận tại giải, đội thắng 2 trận, thua 2 trận."
    },
    'tour-irn-2007-asian': {
      "brandName": "Daei Sport",
      "title": "Iran 2007 — Áo Đấu AFC Asian Cup 2007 (Daei Sport)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Daei Sport)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFC Asian Cup 2007 • WAFF Championship 2007 (Daei Sport)",
      "story": "Áo sân nhà của Iran mùa 2007 do Daei Sport sản xuất. Ngày 11/7/2007, Iran thắng Uzbekistan 2–1 tại AFC Asian Cup 2007. Trong 4 trận tại giải, đội thắng 2 trận, hòa 2 trận (không tính luân lưu)."
    },
    'tour-ecu-2021-copa': {
      "brandName": "Marathon",
      "title": "Ecuador 2021 — Áo Đấu Copa América 2021 (Marathon)",
      "material": "Marathon Hidrotec · polyester kháng khuẩn, chống tia UV và kiểm soát độ ẩm",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu Copa América 2021",
      "story": "Áo sân nhà của Ecuador mùa 2021 do Marathon sản xuất. Ngày 23/6/2021, Ecuador hòa Peru 2–2 tại Copa América 2021. Trong 5 trận tại giải, đội hòa 3 trận, thua 2 trận (không tính luân lưu)."
    },
    'h-civ-1984-away-49088': {
      "brandName": "Adidas",
      "title": "Bờ Biển Ngà 1984 — Áo Sân khách (Adidas)",
      "material": "Cotton / Polyester cổ điển",
      "collarLabel": "Cổ bẻ Polo truyền thống • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Bờ Biển Ngà mùa 1984 do Adidas sản xuất. Ngày 4/3/1984, Bờ Biển Ngà thắng Togo 3–0 tại AFCON. Tính riêng năm 1984 tại AFCON, đội thắng 1 trận, thua 2 trận."
    },
    'tour-par-1986-worldcup': {
      "brandName": "Rainha",
      "title": "Paraguay 1986 — Áo Đấu FIFA World Cup 1986 (Rainha)",
      "material": "Cotton pha Polyester dệt cổ điển thập niên 1980 (Rainha)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu FIFA World Cup 1986",
      "story": "Áo sân nhà của Paraguay mùa 1986 do Rainha sản xuất. Ngày 4/6/1986, Paraguay thắng Iraq 1–0 tại FIFA World Cup 1986. Trong 4 trận tại giải, đội thắng 1 trận, hòa 2 trận, thua 1 trận (không tính luân lưu)."
    },
    'tour-alg-2014-worldcup': {
      "brandName": "Puma",
      "title": "Algeria 2014 — Áo Đấu FIFA World Cup 2014 (Puma)",
      "material": "PUMA ACTV Thermo-R + dryCELL · vải nén cơ điều hòa nhiệt",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu FIFA World Cup 2014",
      "story": "Áo sân nhà của Algeria mùa 2014 do Puma sản xuất. Ngày 26/6/2014, Algeria hòa Nga 1–1 tại FIFA World Cup 2014. Trong 4 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'tour-pol-1986-worldcup': {
      "brandName": "Adidas",
      "title": "Ba Lan 1986 — Áo Đấu FIFA World Cup 1986 (Adidas)",
      "material": "Polyester pha Cotton dệt vân sọc chìm Adidas thập niên 1980",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu FIFA World Cup 1986",
      "story": "Áo sân nhà của Ba Lan mùa 1986 do Adidas sản xuất. Ngày 7/6/1986, Ba Lan thắng Bồ Đào Nha 1–0 tại FIFA World Cup 1986. Trong 4 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'h-wal-2004-home-11244': {
      "brandName": "Kappa",
      "title": "Wales 2004 — Áo Sân nhà (Kappa)",
      "material": "Kappa KOMBAT · vải co giãn ôm sát cơ thể thoáng khí",
      "collarLabel": "Cổ chữ V hiện đại • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Wales mùa 2004 do Kappa sản xuất. Ngày 8/9/2004, Wales hòa Bắc Ireland 2–2 tại vòng loại World Cup. Tính riêng năm 2004 tại vòng loại World Cup, đội hòa 2 trận, thua 2 trận."
    },
    'h-cmr-1991-home-1460': {
      "brandName": "Adidas",
      "title": "Cameroon 1990 — Áo Sân nhà (Adidas)",
      "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
      "collarLabel": "Cổ bẻ Polo truyền thống • Mảng phối ngực trên tương phản",
      "story": "Áo sân nhà của Cameroon mùa 1990 do Adidas sản xuất. Ngày 14/6/1990, Cameroon thắng Romania 2–1 tại World Cup 1990. Tại giải này, đội thắng 3 trận, thua 2 trận."
    },
    'w-mli-2026-home': {
      "brandName": "WA Team Sport",
      "title": "Mali 2026 — Áo Đấu Sân Nhà Chính Thức (WA Team Sport)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (WA Team Sport)",
      "collarLabel": "Cổ tròn thể thao • Mảng phối ngực trên tương phản",
      "story": "Áo sân nhà của Mali mùa 2026 do WA Team Sport sản xuất. Ngày 3/1/2026, Mali hòa Tunisia 1–1 tại AFCON. Tính riêng năm 2026 tại AFCON, đội hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'w-mli-2026-away': {
      "brandName": "WA Team Sport",
      "title": "Mali 2026 — Áo Đấu Sân Khách (WA Team Sport)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (WA Team Sport)",
      "collarLabel": "Cổ tròn thể thao • Sọc dọc",
      "story": "Áo sân khách của Mali mùa 2026 do WA Team Sport sản xuất. Ngày 3/1/2026, Mali hòa Tunisia 1–1 tại AFCON. Tính riêng năm 2026 tại AFCON, đội hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'tour-mli-2017-afcon': {
      "brandName": "Airness",
      "title": "Mali 2017 — Áo Đấu AFCON 2017 (Airness)",
      "material": "Airness Dry-Tech · polyester dệt thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 2017",
      "story": "Áo sân nhà của Mali mùa 2017 do Airness sản xuất. Ngày 17/1/2017, Mali hòa Ai Cập 0–0 tại AFCON 2017. Trong 3 trận tại giải, đội hòa 2 trận, thua 1 trận (không tính luân lưu)."
    },
    'tour-mli-2015-afcon': {
      "brandName": "Airness",
      "title": "Mali 2015 — Áo Đấu AFCON 2015 (Airness)",
      "material": "Airness Dry-Tech · polyester dệt thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 2015",
      "story": "Áo sân nhà của Mali mùa 2015 do Airness sản xuất. Ngày 20/1/2015, Mali hòa Cameroon 1–1 tại AFCON 2015. Trong 3 trận tại giải, đội hòa 3 trận (không tính luân lưu)."
    },
    'tour-mli-2012-afcon': {
      "brandName": "Airness",
      "title": "Mali 2012 — Áo Đấu AFCON 2012 (Airness)",
      "material": "Airness Dry-Tech · polyester dệt thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 2012",
      "story": "Áo sân nhà của Mali mùa 2012 do Airness sản xuất. Ngày 24/1/2012, Mali thắng Guinea 1–0 tại AFCON 2012. Trong 6 trận tại giải, đội thắng 3 trận, hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'tour-svk-2024-euro': {
      "brandName": "Nike",
      "title": "Slovakia 2024 — Áo Đấu UEFA EURO 2024 (Nike)",
      "material": "Nike Dri-FIT ADV (Match Authentic — dệt kim 3D theo bản đồ nhiệt) / Dri-FIT (Replica)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu UEFA EURO 2024 (Nike)",
      "story": "Áo sân nhà của Slovakia mùa 2024 do Nike sản xuất. Ngày 21/6/2024, Slovakia thua Ukraina 1–2 tại UEFA EURO 2024. Trong 4 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'h-bih-2023-home-91941': {
      "brandName": "Adidas",
      "title": "Bosnia và Herzegovina 2022 — Áo Sân nhà (Adidas)",
      "material": "Adidas HEAT.RDY (Authentic) / AEROREADY (Replica) · 100% polyester tái chế",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Bosnia và Herzegovina mùa 2022 do Adidas sản xuất. Ngày 7/6/2022, Bosnia và Herzegovina thắng Romania 1–0 tại UEFA Nations League. Tính riêng năm 2022 tại UEFA Nations League, đội thắng 3 trận, hòa 2 trận, thua 1 trận."
    },
    'h-isr-2022-home-90956': {
      "brandName": "Puma",
      "title": "Israel 2022 — Áo Sân nhà (Puma)",
      "material": "PUMA ULTRAWEAVE + dryCELL (Authentic — siêu nhẹ 72g) / dryCELL (Replica)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Israel mùa 2022 do Puma sản xuất. Ngày 24/9/2022, Israel thắng Albania 2–1 tại UEFA Nations League. Tính riêng năm 2022 tại UEFA Nations League, đội thắng 2 trận, hòa 2 trận."
    },
    'h-kos-2021-home-86882': {
      "brandName": "Fourteen",
      "title": "Kosovo 2020 — Áo Sân nhà (Fourteen)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Fourteen)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Kosovo mùa 2020 do Fourteen sản xuất. Ngày 8/10/2020, Kosovo thua Bắc Macedonia 1–2 tại vòng loại EURO."
    },
    'h-kos-2021-away-90447': {
      "brandName": "Fourteen",
      "title": "Kosovo 2020 — Áo Sân khách (Fourteen)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Fourteen)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Kosovo mùa 2020 do Fourteen sản xuất. Ngày 8/10/2020, Kosovo thua Bắc Macedonia 1–2 tại vòng loại EURO."
    },
    'tour-gui-2015-afcon': {
      "brandName": "Airness",
      "title": "Guinea 2015 — Áo Đấu AFCON 2015 (Airness)",
      "material": "Airness Dry-Tech · polyester dệt thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 2015",
      "story": "Áo sân nhà của Guinea mùa 2015 do Airness sản xuất. Ngày 28/1/2015, Guinea hòa Mali 1–1 tại AFCON 2015. Trong 4 trận tại giải, đội hòa 3 trận, thua 1 trận (không tính luân lưu)."
    },
    'tour-gui-2012-afcon': {
      "brandName": "Airness",
      "title": "Guinea 2012 — Áo Đấu AFCON 2012 (Airness)",
      "material": "Airness Dry-Tech · polyester dệt thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 2012",
      "story": "Áo sân nhà của Guinea mùa 2012 do Airness sản xuất. Ngày 28/1/2012, Guinea thắng Botswana 6–1 tại AFCON 2012. Trong 3 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'h-cuw-2025-away-96729': {
      "brandName": "Adidas",
      "title": "Curaçao 2025 — Áo Sân khách (Adidas)",
      "material": "Adidas HEAT.RDY (Authentic) / AEROREADY (Replica) · 100% polyester tái chế",
      "collarLabel": "Cổ tròn thể thao • Mảng phối ngực trên tương phản",
      "story": "Áo sân khách của Curaçao mùa 2025 do Adidas sản xuất. Ngày 24/6/2025, Curaçao thua Honduras 1–2 tại Gold Cup 2025. Tại giải này, đội hòa 2 trận, thua 1 trận (không tính luân lưu)."
    },
    'h-nzl-2001-home-24943': {
      "brandName": "Adidas",
      "title": "New Zealand 2000 — Áo Sân nhà (Adidas)",
      "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của New Zealand mùa 2000 do Adidas sản xuất. Ngày 21/6/2000, New Zealand thắng Vanuatu 3–1 tại OFC Nations Cup. Tính riêng năm 2000 tại OFC Nations Cup, đội thắng 3 trận, thua 1 trận."
    },
    'w-gab-2026-home': {
      "brandName": "Puma",
      "title": "Gabon 2026 — Áo Đấu Sân Nhà Chính Thức (Puma)",
      "material": "PUMA ULTRAWEAVE 2.0 + dryCELL (Authentic 72g ripstop) / RE:FIBRE + dryCELL (Replica ≥95% sợi tái chế) · 2026",
      "collarLabel": "Cổ tròn thể thao • Mảng phối ngực trên tương phản",
      "story": "Áo sân nhà của Gabon mùa 2026 do Puma sản xuất. Ngày 29/9/2026, Gabon thắng Niger 2–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, thua 2 trận."
    },
    'w-gab-2026-away': {
      "brandName": "Puma",
      "title": "Gabon 2026 — Áo Đấu Sân Khách (Puma)",
      "material": "PUMA ULTRAWEAVE 2.0 + dryCELL (Authentic 72g ripstop) / RE:FIBRE + dryCELL (Replica ≥95% sợi tái chế) · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Gabon mùa 2026 do Puma sản xuất. Ngày 25/9/2026, Gabon thua Ma-rốc 0–2 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, thua 2 trận."
    },
    'w-uga-2026-home': {
      "brandName": "Janzi",
      "title": "Uganda 2026 — Áo Đấu Sân Nhà Chính Thức (Janzi)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Janzi)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Uganda mùa 2026 do Janzi sản xuất. Ngày 29/9/2026, Uganda thắng Libya 1–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, hòa 3 trận."
    },
    'w-uga-2026-away': {
      "brandName": "Janzi",
      "title": "Uganda 2026 — Áo Đấu Sân Khách (Janzi)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Janzi)",
      "collarLabel": "Cổ tròn thể thao • Sọc ngang",
      "story": "Áo sân khách của Uganda mùa 2026 do Janzi sản xuất. Ngày 24/9/2026, Uganda hòa Tunisia 1–1 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, hòa 3 trận."
    },
    'tour-zam-1994-afcon': {
      "brandName": "Adidas",
      "title": "Zambia 1994 — Áo Đấu AFCON 1994 (Adidas)",
      "material": "Adidas Equipment / Polyester dệt Jacquard bóng thập niên 1990",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 1994",
      "story": "Áo sân nhà của Zambia mùa 1994 do Adidas sản xuất. Ngày 31/3/1994, Zambia thắng Bờ Biển Ngà 1–0 tại AFCON 1994. Trong 5 trận tại giải, đội thắng 3 trận, hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'h-ple-2025-home-96701': {
      "brandName": "Kelme",
      "title": "Palestine 2025 — Áo Sân nhà (Kelme)",
      "material": "Kelme K-Air / Cool-Dry · polyester dệt mắt lưới siêu nhẹ thoáng khí",
      "collarLabel": "Cổ tròn thể thao • Sọc ngang",
      "story": "Áo sân nhà của Palestine mùa 2025 do Kelme sản xuất. Ngày 25/3/2025, Palestine thắng Iraq 2–1 tại vòng loại World Cup. Tính riêng năm 2025 tại vòng loại World Cup, đội thắng 2 trận, hòa 1 trận, thua 1 trận."
    },
    'tour-ple-2023-asian': {
      "brandName": "Kelme",
      "title": "Palestine 2023 — Áo Đấu AFC Asian Cup 2023 (Kelme)",
      "material": "Kelme K-Air / Cool-Dry · polyester dệt mắt lưới siêu nhẹ thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFC Asian Cup 2023 (Kelme)",
      "story": "Áo sân nhà của Palestine mùa 2023 do Kelme sản xuất. Ngày 18/1/2024, Palestine hòa Các TVQ Ả Rập Thống nhất 1–1 tại AFC Asian Cup 2023. Trong 4 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'h-slv-1982-away-33034': {
      "brandName": "Adidas",
      "title": "El Salvador 1982 — Áo Sân khách (Adidas)",
      "material": "Cotton / Polyester cổ điển",
      "collarLabel": "Cổ bẻ Polo truyền thống • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của El Salvador mùa 1982 do Adidas sản xuất. Ngày 15/6/1982, El Salvador thua Hungary 1–10 tại World Cup 1982. Tại giải này, đội thua 3 trận."
    },
    'h-kgz-2022-home-89532': {
      "brandName": "Joma",
      "title": "Kyrgyzstan 2022 — Áo Sân nhà (Joma)",
      "material": "Joma Micro-Mesh System · 100% polyester tái chế thoáng khí nhanh khô",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Kyrgyzstan mùa 2022–2023 do Joma sản xuất. Ngày 8/6/2022, Kyrgyzstan thắng Singapore 2–1 tại vòng loại Asian Cup. Tính riêng năm 2022 tại vòng loại Asian Cup, đội thắng 2 trận, hòa 1 trận."
    },
    'h-kgz-2022-away-90495': {
      "brandName": "Joma",
      "title": "Kyrgyzstan 2022 — Áo Sân khách (Joma)",
      "material": "Joma Micro-Mesh System · 100% polyester tái chế thoáng khí nhanh khô",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Kyrgyzstan mùa 2022–2023 do Joma sản xuất. Ngày 8/6/2022, Kyrgyzstan thắng Singapore 2–1 tại vòng loại Asian Cup. Tính riêng năm 2022 tại vòng loại Asian Cup, đội thắng 2 trận, hòa 1 trận."
    },
    'w-com-2026-home': {
      "brandName": "Puma",
      "title": "Comoros 2026 — Áo Đấu Sân Nhà Chính Thức (Puma)",
      "material": "PUMA ULTRAWEAVE 2.0 + dryCELL (Authentic 72g ripstop) / RE:FIBRE + dryCELL (Replica ≥95% sợi tái chế) · 2026",
      "collarLabel": "Cổ tròn thể thao • Mảng phối sườn thân áo",
      "story": "Áo sân nhà của Comoros mùa 2026 do Puma sản xuất. Ngày 29/9/2026, Comoros thắng Namibia 1–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, hòa 1 trận, thua 1 trận."
    },
    'w-com-2026-away': {
      "brandName": "Puma",
      "title": "Comoros 2026 — Áo Đấu Sân Khách (Puma)",
      "material": "PUMA ULTRAWEAVE 2.0 + dryCELL (Authentic 72g ripstop) / RE:FIBRE + dryCELL (Replica ≥95% sợi tái chế) · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Comoros mùa 2026 do Puma sản xuất. Ngày 17/11/2026, Comoros thắng Cộng hòa Congo 1–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, hòa 1 trận, thua 1 trận."
    },
    'h-com-2020-home-80524': {
      "brandName": "Joma",
      "title": "Comoros 2020 — Áo Sân nhà (Joma)",
      "material": "Joma Micro-Mesh System · 100% polyester tái chế thoáng khí nhanh khô",
      "collarLabel": "Cổ tròn thể thao • Mảng phối sườn thân áo",
      "story": "Áo sân nhà của Comoros mùa 2020–2021 do Joma sản xuất. Ngày 15/11/2020, Comoros thắng Kenya 2–1 tại vòng loại AFCON. Tính riêng năm 2020 tại vòng loại AFCON, đội thắng 1 trận, hòa 1 trận."
    },
    'h-com-2006-home-23951': {
      "brandName": "Umbro",
      "title": "Comoros 2006 — Áo Sân nhà (Umbro)",
      "material": "Umbro Climate Control · polyester thấm hút mồ hôi",
      "collarLabel": "Cổ chữ V hiện đại • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Comoros mùa 2006–2007 do Umbro sản xuất. Ngày 17/11/2007, Comoros thua Madagascar 0–4 tại vòng loại World Cup. Tính riêng năm 2007 tại vòng loại World Cup, đội thua 2 trận."
    },
    'h-gam-1995-home-78754': {
      "brandName": "Reebok",
      "title": "Gambia 1994 — Áo Sân nhà (Reebok)",
      "material": "Polyester dệt Jacquard bóng Reebok",
      "collarLabel": "Cổ bẻ Polo truyền thống • Sọc ngang",
      "story": "Áo sân nhà của Gambia mùa 1994 do Reebok sản xuất. Ngày 7/2/1994, Gambia hòa Senegal 0–0 trong trận giao hữu."
    },
    'h-mad-2025-home-96059': {
      "brandName": "Macron",
      "title": "Madagascar 2025 — Áo Sân nhà (Macron)",
      "material": "Macron Eco-Softlock + Eco-Micromesh · 100% polyester tái chế từ chai PET",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Madagascar mùa 2025 do Macron sản xuất. Ngày 4/9/2025, Madagascar thắng Cộng hòa Trung Phi 2–0 tại vòng loại World Cup. Tính riêng năm 2025 tại vòng loại World Cup, đội thắng 4 trận, thua 2 trận."
    },
    'h-mad-2024-away-96058': {
      "brandName": "Macron",
      "title": "Madagascar 2024 — Áo Sân khách (Macron)",
      "material": "Macron Eco-Softlock + Eco-Micromesh · 100% polyester tái chế từ chai PET",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Madagascar mùa 2024–2025 do Macron sản xuất. Ngày 19/3/2025, Madagascar thắng Cộng hòa Trung Phi 4–1 tại vòng loại World Cup. Tính riêng năm 2025 tại vòng loại World Cup, đội thắng 4 trận, thua 2 trận."
    },
    'h-ken-2002-home-82219': {
      "brandName": "Umbro",
      "title": "Kenya 2002 — Áo Sân nhà (Umbro)",
      "material": "Polyester Umbro dệt Jacquard bóng đặc trưng",
      "collarLabel": "Cổ chữ V hiện đại • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Kenya mùa 2002–2003 do Umbro sản xuất. Ngày 7/9/2002, Kenya thắng Togo 3–0 tại vòng loại AFCON. Tính riêng năm 2002 tại vòng loại AFCON, đội thắng 2 trận."
    },
    'tour-idn-2022-asean': {
      "brandName": "Mills",
      "title": "Indonesia 2022 — Áo Đấu ASEAN / AFF Cup 2022 (Mills)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Mills)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu ASEAN / AFF Cup 2022",
      "story": "Áo sân nhà của Indonesia mùa 2022 do Mills sản xuất. Ngày 23/12/2022, Indonesia thắng Campuchia 2–1 tại ASEAN / AFF Cup 2022. Trong 4 trận tại giải, đội thắng 2 trận, hòa 2 trận (không tính luân lưu)."
    },
    'tour-prk-2011-asian': {
      "brandName": "Legea",
      "title": "CHDCND Triều Tiên 2011 — Áo Đấu AFC Asian Cup 2011 (Legea)",
      "material": "Legea Tree-Tech · polyester dệt thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFC Asian Cup 2011",
      "story": "Áo sân nhà của CHDCND Triều Tiên mùa 2011 do Legea sản xuất. Ngày 11/1/2011, CHDCND Triều Tiên hòa Các TVQ Ả Rập Thống nhất 0–0 tại AFC Asian Cup 2011. Trong 3 trận tại giải, đội hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'tour-prk-2010-worldcup': {
      "brandName": "Legea",
      "title": "CHDCND Triều Tiên 2010 — Áo Đấu FIFA World Cup 2010 (Legea)",
      "material": "Legea Tree-Tech · polyester dệt thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu FIFA World Cup 2010",
      "story": "Áo sân nhà của CHDCND Triều Tiên mùa 2010 do Legea sản xuất. Ngày 25/6/2010, CHDCND Triều Tiên thua Bờ Biển Ngà 0–3 tại FIFA World Cup 2010. Trong 3 trận tại giải, đội thua 3 trận."
    },
    'tour-sdn-2012-afcon': {
      "brandName": "Puma",
      "title": "Sudan 2012 — Áo Đấu AFCON 2012 (Puma)",
      "material": "PUMA USP Dry / dryCELL · polyester thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 2012",
      "story": "Áo sân nhà của Sudan mùa 2012 do Puma sản xuất. Ngày 30/1/2012, Sudan thắng Burkina Faso 2–1 tại AFCON 2012. Trong 4 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'w-zim-2026-home': {
      "brandName": "Warrior Pride",
      "title": "Zimbabwe 2025 — Sân nhà (Warrior Pride)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Warrior Pride)",
      "collarLabel": "Warrior Pride",
      "story": "Áo sân nhà của Zimbabwe mùa 2025 do Warrior Pride sản xuất. Ngày 29/12/2025, Zimbabwe thua Nam Phi 2–3 tại AFCON 2025. Tại giải này, đội hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'w-nam-2026-home': {
      "brandName": "90mins+",
      "title": "Namibia 2026 — Sân nhà (90mins+)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (90mins+)",
      "collarLabel": "90mins+",
      "story": "Áo sân nhà của Namibia mùa 2026 do 90mins+ sản xuất. Ngày 24/9/2026, Namibia thắng Cộng hòa Congo 1–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, thua 3 trận."
    },
    'w-nam-2026-away': {
      "brandName": "90mins+",
      "title": "Namibia 2026 — Sân khách (90mins+)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (90mins+)",
      "collarLabel": "90mins+",
      "story": "Áo sân khách của Namibia mùa 2026 do 90mins+ sản xuất. Ngày 29/9/2026, Namibia thua Comoros 0–1 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, thua 3 trận."
    },
    'tour-nam-2023-afcon': {
      "brandName": "Vecchio",
      "title": "Namibia 2023 — Áo Đấu AFCON 2023 (Vecchio)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Vecchio)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu AFCON 2023 (Vecchio)",
      "story": "Áo sân nhà của Namibia mùa 2023 do Vecchio sản xuất. Ngày 24/1/2024, Namibia hòa Mali 0–0 tại AFCON 2023. Trong 4 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 2 trận (không tính luân lưu)."
    },
    'w-mwi-2026-home': {
      "brandName": "Admiral",
      "title": "Malawi 2026 — Sân nhà (Admiral)",
      "material": "Admiral Pro-Dry · polyester thoáng khí",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Malawi mùa 2026 do Admiral sản xuất. Ngày 25/9/2026, Malawi thắng Nam Sudan 2–1 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, hòa 1 trận, thua 2 trận."
    },
    'w-mwi-2026-away': {
      "brandName": "Admiral",
      "title": "Malawi 2026 — Sân khách (Admiral)",
      "material": "Admiral Pro-Dry · polyester thoáng khí",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Malawi mùa 2026 do Admiral sản xuất. Ngày 6/10/2026, Malawi thua Angola 1–3 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, hòa 1 trận, thua 2 trận."
    },
    'fka-544275': {
      "brandName": "Admiral",
      "title": "Malawi 1975 — Sân nhà (Admiral)",
      "material": "Polyester pha Cotton dệt cổ điển Admiral",
      "collarLabel": "Admiral",
      "story": "Áo sân nhà của Malawi mùa 1975 do Admiral sản xuất. Ngày 30/3/1975, Malawi thua Zambia 1–6 tại vòng loại AFCON. Tính riêng năm 1975 tại vòng loại AFCON, đội hòa 1 trận, thua 1 trận."
    },
    'tour-mas-2018-asean': {
      "brandName": "Nike",
      "title": "Malaysia 2018 — Áo Đấu ASEAN / AFF Cup 2018 (Nike)",
      "material": "Nike VaporKnit (Authentic — co giãn đa chiều) / Dri-FIT Breathe (Replica)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu ASEAN / AFF Cup 2018",
      "story": "Áo sân nhà của Malaysia mùa 2018 do Nike sản xuất. Ngày 12/11/2018, Malaysia thắng Lào 3–1 tại ASEAN / AFF Cup 2018. Malaysia giành ngôi á quân, xếp sau Việt Nam."
    },
    'w-kuw-2026-home': {
      "brandName": "Adidas",
      "title": "Kuwait 2026 — Sân nhà (Adidas)",
      "material": "Adidas CLIMACOOL+ (Authentic — cấu trúc nổi 3D tối ưu tản nhiệt) / CLIMACOOL (Replica) · 2026",
      "collarLabel": "Cổ tròn",
      "story": "Áo sân nhà của Kuwait mùa 2026 do Adidas sản xuất. Ngày 26/9/2026, Kuwait thua Iraq 2–3 tại Gulf Cup. Tính riêng năm 2026 tại Gulf Cup, đội thua 3 trận."
    },
    'tour-cgo-1972-afcon': {
      "brandName": "Liên đoàn tự sản xuất",
      "title": "Cộng hòa Congo 1972 — Áo Đấu AFCON 1972",
      "material": "Cotton dệt kim cổ điển 100%",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân nhà của Cộng hòa Congo mùa 1972. Ngày 29/2/1972, Cộng hòa Congo thắng Sudan 4–2 tại AFCON 1972. Trong 5 trận tại giải, đội thắng 3 trận, hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'tour-cgo-1968-afcon': {
      "brandName": "Liên đoàn tự sản xuất",
      "title": "Cộng hòa Congo 1968 — Áo Đấu AFCON 1968",
      "material": "Cotton dệt kim cổ điển 100%",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân nhà của Cộng hòa Congo mùa 1968. Ngày 12/1/1968, Cộng hòa Congo thua CHDC Congo 0–3 tại AFCON 1968. Trong 3 trận tại giải, đội thua 3 trận (không tính luân lưu)."
    },
    'w-bdi-2026-home': {
      "brandName": "Wanam",
      "title": "Burundi 2026 — Áo Đấu Sân Nhà Chính Thức (Wanam)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Wanam)",
      "collarLabel": "Cổ tròn thể thao • Chuyển sắc dọc thân áo",
      "story": "Áo sân nhà của Burundi mùa 2026 do Wanam sản xuất. Ngày 31/3/2026, Burundi thắng Chad 4–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, hòa 3 trận, thua 1 trận."
    },
    'w-bdi-2026-away': {
      "brandName": "Wanam",
      "title": "Burundi 2026 — Áo Đấu Sân Khách (Wanam)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Wanam)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Burundi mùa 2026 do Wanam sản xuất. Ngày 27/3/2026, Burundi thắng Chad 4–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, hòa 3 trận, thua 1 trận."
    },
    'w-guy-2026-home': {
      "brandName": "Meyba",
      "title": "Guyana 2026 — Sân nhà (Meyba) · Ảnh dựng 3D",
      "material": "Polyester siêu nhẹ thoáng khí thi đấu hiện đại",
      "collarLabel": "Cổ chữ V",
      "story": "Áo sân nhà của Guyana mùa 2026 do Meyba sản xuất. Ngày 27/3/2026, Guyana thắng Dominica 2–0 tại CONCACAF Series. Tính riêng năm 2026 tại CONCACAF Series, đội thắng 2 trận."
    },
    'w-guy-2026-away': {
      "brandName": "Meyba",
      "title": "Guyana 2026 — Sân khách (Meyba)",
      "material": "Polyester pha Cotton dệt vân chìm Meyba cổ điển",
      "collarLabel": "Meyba",
      "story": "Áo sân khách của Guyana mùa 2026 do Meyba sản xuất. Ngày 24/9/2026, Guyana thắng Puerto Rico 1–0 tại CONCACAF Nations League. Tính riêng năm 2026 tại CONCACAF Nations League, đội thắng 6 trận."
    },
    'tour-ind-2015-saff': {
      "brandName": "Nike",
      "title": "Ấn Độ 2015 — Áo Đấu SAFF Championship 2015 (Nike)",
      "material": "Nike Dri-FIT / Sphere Dry · polyester thấm hút mồ hôi",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu SAFF Championship 2015",
      "story": "Áo sân nhà của Ấn Độ mùa 2015 do Nike sản xuất. Ngày 25/12/2015, Ấn Độ thắng Sri Lanka 2–0 tại SAFF Championship 2015. Ấn Độ vô địch giải đấu, còn Afghanistan giành ngôi á quân."
    },
    'w-ltu-2026-home': {
      "brandName": "Hummel",
      "title": "Litva 2026 — Sân nhà (Hummel)",
      "material": "Hummel BeeCool / ECO8 (100% Polyester tái chế thoáng khí) · 2026",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân nhà của Litva mùa 2026 do Hummel sản xuất. Ngày 16/11/2026, Litva thắng Liechtenstein 2–1 tại UEFA Nations League. Tính riêng năm 2026 tại UEFA Nations League, đội thắng 2 trận, hòa 1 trận, thua 1 trận."
    },
    'w-ltu-2026-away': {
      "brandName": "Hummel",
      "title": "Litva 2026 — Sân khách (Hummel)",
      "material": "Hummel BeeCool / ECO8 (100% Polyester tái chế thoáng khí) · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Litva mùa 2026 do Hummel sản xuất. Ngày 24/9/2026, Litva thắng Liechtenstein 2–0 tại UEFA Nations League. Tính riêng năm 2026 tại UEFA Nations League, đội thắng 2 trận, hòa 1 trận, thua 1 trận."
    },
    'tour-sgp-2024-asean': {
      "brandName": "Nike",
      "title": "Singapore 2024 — Áo Đấu ASEAN / AFF Cup 2024 (Nike)",
      "material": "Nike Dri-FIT ADV (Match Authentic — dệt kim 3D theo bản đồ nhiệt) / Dri-FIT (Replica)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu ASEAN / AFF Cup 2024",
      "story": "Áo sân nhà của Singapore mùa 2024 do Nike sản xuất. Ngày 11/12/2024, Singapore thắng Campuchia 2–1 tại ASEAN / AFF Cup 2024. Trong 6 trận tại giải, đội thắng 2 trận, hòa 1 trận, thua 3 trận (không tính luân lưu)."
    },
    'tour-sgp-2018-asean': {
      "brandName": "Nike",
      "title": "Singapore 2018 — Áo Đấu ASEAN / AFF Cup 2018 (Nike)",
      "material": "Nike VaporKnit (Authentic — co giãn đa chiều) / Dri-FIT Breathe (Replica)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu ASEAN / AFF Cup 2018",
      "story": "Áo sân nhà của Singapore mùa 2018 do Nike sản xuất. Ngày 9/11/2018, Singapore thắng Indonesia 1–0 tại ASEAN / AFF Cup 2018. Trong 4 trận tại giải, đội thắng 2 trận, thua 2 trận."
    },
    'tour-mya-2016-asean': {
      "brandName": "FBT",
      "title": "Myanmar 2016 — Áo Đấu ASEAN / AFF Cup 2016 (FBT)",
      "material": "FBT Micro-Polyester · vải thể thao siêu nhẹ thoáng khí",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu ASEAN / AFF Cup 2016",
      "story": "Áo sân nhà của Myanmar mùa 2016 do FBT sản xuất. Ngày 23/11/2016, Myanmar thắng Campuchia 3–1 tại ASEAN / AFF Cup 2016. Trong 5 trận tại giải, đội thắng 2 trận, thua 3 trận."
    },
    'w-swz-2026-home': {
      "brandName": "Umbro",
      "title": "Eswatini 2026 — Sân nhà (Umbro)",
      "material": "Umbro Micro-Eyelet / Climate Control · polyester dệt lưới siêu nhẹ thoáng khí",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân nhà của Eswatini mùa 2026 do Umbro sản xuất. Ngày 31/3/2026, Eswatini thua Eritrea 1–2 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thua 2 trận."
    },
    'w-swz-2026-away': {
      "brandName": "Umbro",
      "title": "Eswatini 2026 — Sân khách (Umbro)",
      "material": "Umbro Micro-Eyelet / Climate Control · polyester dệt lưới siêu nhẹ thoáng khí",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân khách của Eswatini mùa 2026 do Umbro sản xuất. Ngày 25/3/2026, Eswatini thua Eritrea 0–2 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thua 2 trận."
    },
    'tour-png-2024-ofc': {
      "brandName": "Veto",
      "title": "Papua New Guinea 2024 — Áo Đấu OFC Nations Cup 2024 (Veto)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Veto)",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu OFC Nations Cup 2024",
      "story": "Áo sân nhà của Papua New Guinea mùa 2024 do Veto sản xuất. Ngày 19/6/2024, Papua New Guinea hòa Tahiti 1–1 tại OFC Nations Cup 2024. Trong 3 trận tại giải, đội thắng 1 trận, hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'tour-afg-2011-saff': {
      "brandName": "Hummel",
      "title": "Afghanistan 2011 — Áo Đấu SAFF Championship 2011 (Hummel)",
      "material": "Hummel BeeCool · polyester dệt thoáng khí",
      "collarLabel": "Cổ tròn thể thao • Thiết kế chính hãng",
      "story": "Áo sân nhà của Afghanistan mùa 2011 do Hummel sản xuất. Ngày 9/12/2011, Afghanistan thắng Nepal 1–0 tại SAFF Championship 2011. Afghanistan giành ngôi á quân, xếp sau Ấn Độ."
    },
    'w-ssd-2026-home': {
      "brandName": "AB Sport",
      "title": "Nam Sudan 2026 — Sân nhà (AB Sport)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AB Sport)",
      "collarLabel": "AB Sport",
      "story": "Áo sân nhà của Nam Sudan mùa 2026 do AB Sport sản xuất. Ngày 26/3/2026, Nam Sudan thắng Djibouti 4–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, thua 5 trận."
    },
    'w-ssd-2026-away': {
      "brandName": "AB Sport",
      "title": "Nam Sudan 2026 — Áo Đấu Sân Khách (AB Sport)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AB Sport)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Nam Sudan mùa 2026 do AB Sport sản xuất. Ngày 25/9/2026, Nam Sudan thua Malawi 1–2 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, thua 5 trận."
    },
    'w-ber-2026-home': {
      "brandName": "Score",
      "title": "Bermuda 2026 — Sân nhà (Score)",
      "material": "Score Dry-Mesh · polyester dệt thoáng khí",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân nhà của Bermuda mùa 2026 do Score sản xuất. Ngày 25/9/2026, Bermuda thua Guadeloupe 1–2 tại CONCACAF Nations League. Tính riêng năm 2026 tại CONCACAF Nations League, đội thua 6 trận."
    },
    'tour-mdv-2018-saff': {
      "brandName": "Joma",
      "title": "Maldives 2018 — Áo Đấu SAFF Championship 2018 (Joma)",
      "material": "Joma Micro-Mesh System · 100% polyester tái chế thoáng khí nhanh khô",
      "collarLabel": "Thiết kế cổ & họa tiết thi đấu SAFF Championship 2018",
      "story": "Áo sân nhà của Maldives mùa 2018 do Joma sản xuất. Ngày 15/9/2018, Maldives thắng Ấn Độ 2–1 tại SAFF Championship 2018. Maldives vô địch giải đấu, còn Ấn Độ giành ngôi á quân."
    },
    'fka-348518': {
      "brandName": "Umbro",
      "title": "Maldives 1997 — Sân khách (Umbro)",
      "material": "Polyester Umbro dệt Jacquard bóng đặc trưng",
      "collarLabel": "Umbro",
      "story": "Áo sân khách của Maldives mùa 1997 do Umbro sản xuất. Ngày 4/6/1997, Maldives thua Syria 0–12 tại vòng loại World Cup. Tính riêng năm 1997 tại vòng loại World Cup, đội thua 6 trận."
    },
    'w-mri-2026-home': {
      "brandName": "Nivia",
      "title": "Mauritius 2026 — Áo Đấu Sân Nhà Chính Thức (Nivia)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Nivia)",
      "collarLabel": "Cổ tròn thể thao • Mảng phối ngực trên tương phản",
      "story": "Áo sân nhà của Mauritius mùa 2026 do Nivia sản xuất. Ngày 31/3/2026, Mauritius hòa Somalia 0–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội hòa 2 trận."
    },
    'w-mri-2026-away': {
      "brandName": "Nivia",
      "title": "Mauritius 2026 — Sân khách (Nivia)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (Nivia)",
      "collarLabel": "Nivia",
      "story": "Áo sân khách của Mauritius mùa 2026 do Nivia sản xuất. Ngày 27/3/2026, Mauritius hòa Somalia 0–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội hòa 2 trận."
    },
    'w-cha-2026-home': {
      "brandName": "YP",
      "title": "Chad 2026 — Áo Đấu Sân Nhà Chính Thức (YP)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (YP)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Chad mùa 2026 do YP sản xuất. Ngày 27/3/2026, Chad thua Burundi 0–4 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thua 2 trận."
    },
    'w-cha-2026-away': {
      "brandName": "YP",
      "title": "Chad 2026 — Sân khách (YP)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (YP)",
      "collarLabel": "YP",
      "story": "Áo sân khách của Chad mùa 2026 do YP sản xuất. Ngày 31/3/2026, Chad thua Burundi 0–4 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thua 2 trận."
    },
    'w-blz-2026-home': {
      "brandName": "Liên đoàn tự sản xuất",
      "title": "Belize 2026 — Sân nhà",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân nhà của Belize mùa 2026. Ngày 26/9/2026, Belize thắng Sint Maarten 1–0 tại CONCACAF Nations League. Tính riêng năm 2026 tại CONCACAF Nations League, đội thắng 1 trận, thua 5 trận."
    },
    'w-sri-2026-home': {
      "brandName": "Nexxus",
      "title": "Sri Lanka 2026 — Sân nhà (Nexxus)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Nexxus)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Sri Lanka mùa 2026 do Nexxus sản xuất. Ngày 8/11/2026, Sri Lanka hòa Bhutan 2–2 tại SAFF Championship 2026. Tại giải này, đội hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'w-sri-2026-away': {
      "brandName": "Nexxus",
      "title": "Sri Lanka 2026 — Sân khách (Nexxus)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (Nexxus)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Sri Lanka mùa 2026 do Nexxus sản xuất. Ngày 11/11/2026, Sri Lanka thua Bangladesh 0–4 tại SAFF Championship 2026. Tại giải này, đội hòa 1 trận, thua 1 trận (không tính luân lưu)."
    },
    'w-eri-2026-home': {
      "brandName": "AMS",
      "title": "Eritrea 2026 — Sân nhà (AMS)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AMS)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Eritrea mùa 2026 do AMS sản xuất. Ngày 25/3/2026, Eritrea thắng Eswatini 2–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, hòa 1 trận, thua 3 trận."
    },
    'w-eri-2026-away': {
      "brandName": "Liên đoàn tự sản xuất",
      "title": "Eritrea 2026 — Sân khách",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân khách của Eritrea mùa 2026. Ngày 31/3/2026, Eritrea thắng Eswatini 2–1 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 2 trận, hòa 1 trận, thua 3 trận."
    },
    'w-cok-2026-home': {
      "brandName": "Lotto",
      "title": "Quần đảo Cook 2026 — Sân nhà (Lotto)",
      "material": "Lotto Deep Dry Polyester thoáng khí · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Quần đảo Cook mùa 2026 do Lotto sản xuất. Ngày 1/10/2026, Quần đảo Cook thắng Tahiti 3–2 trong trận giao hữu."
    },
    'h-cok-2015-home-54842': {
      "brandName": "Lotto",
      "title": "Quần đảo Cook 2014 — Áo Sân nhà (Lotto)",
      "material": "Lotto Deep Dry · polyester vi sợi thấm hút mồ hôi nhanh",
      "collarLabel": "Cổ tròn thể thao • Sọc ngang",
      "story": "Áo sân nhà của Quần đảo Cook mùa 2014 do Lotto sản xuất. Chưa có đủ tư liệu để xác nhận trận đấu cụ thể mà đội mặc mẫu này."
    },
    'h-sam-1997-home-22848': {
      "brandName": "Puma",
      "title": "Samoa 1996 — Áo Sân nhà (Puma)",
      "material": "Polyester dệt Jacquard bóng PUMA thập niên 1990",
      "collarLabel": "Cổ bẻ Polo truyền thống • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Samoa mùa 1996 do Puma sản xuất. Ngày 13/11/1996, Samoa thắng Quần đảo Cook 2–1 tại vòng loại World Cup. Tính riêng năm 1996 tại vòng loại World Cup, đội thắng 1 trận, thua 1 trận."
    },
    'w-mng-2026-home': {
      "brandName": "Kelme",
      "title": "Mông Cổ 2026 — Áo Đấu Sân Nhà Chính Thức (Kelme)",
      "material": "Kelme K-Air / CoolDry Polyester · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Mông Cổ mùa 2026 do Kelme sản xuất. Ngày 31/5/2026, Mông Cổ thua Singapore 0–4 trong trận giao hữu."
    },
    'w-mng-2026-away': {
      "brandName": "Kelme",
      "title": "Mông Cổ 2026 — Áo Đấu Sân Khách (Kelme)",
      "material": "Kelme K-Air / CoolDry Polyester · 2026",
      "collarLabel": "Cổ tròn thể thao • Sọc ngang",
      "story": "Áo sân khách của Mông Cổ mùa 2026 do Kelme sản xuất. Ngày 31/5/2026, Mông Cổ thua Singapore 0–4 trong trận giao hữu."
    },
    'w-mac-2026-home': {
      "brandName": "Adidas",
      "title": "Ma Cao (TQ) 2026 — Sân nhà (Adidas)",
      "material": "Adidas CLIMACOOL+ (Authentic — cấu trúc nổi 3D tối ưu tản nhiệt) / CLIMACOOL (Replica) · 2026",
      "collarLabel": "Cổ tròn thể thao • Mảng phối ngực trên tương phản",
      "story": "Áo sân nhà của Ma Cao (TQ) mùa 2026 do Adidas sản xuất. Ngày 29/3/2026, Ma Cao (TQ) thua Tanzania 0–6 tại FIFA Series. Tính riêng năm 2026 tại FIFA Series, đội thua 2 trận."
    },
    'w-stp-2026-home': {
      "brandName": "G7",
      "title": "São Tomé và Príncipe 2026 — Sân nhà (G7)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (G7)",
      "collarLabel": "G7",
      "story": "Áo sân nhà của São Tomé và Príncipe mùa 2026 do G7 sản xuất. Ngày 27/3/2026, São Tomé và Príncipe thua Ethiopia 0–3 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thua 2 trận."
    },
    'w-stp-2026-away': {
      "brandName": "G7",
      "title": "São Tomé và Príncipe 2026 — Sân khách (G7)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (G7)",
      "collarLabel": "G7",
      "story": "Áo sân khách của São Tomé và Príncipe mùa 2026 do G7 sản xuất. Ngày 31/3/2026, São Tomé và Príncipe thua Ethiopia 0–1 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thua 2 trận."
    },
    'w-dji-2026-home': {
      "brandName": "AB Sport",
      "title": "Djibouti 2026 — Sân nhà (AB Sport)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AB Sport)",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân nhà của Djibouti mùa 2026 do AB Sport sản xuất. Ngày 29/3/2026, Djibouti thắng Nam Sudan 1–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, thua 1 trận."
    },
    'w-dji-2026-away': {
      "brandName": "AB Sport",
      "title": "Djibouti 2026 — Sân khách (AB Sport)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (AB Sport)",
      "collarLabel": "Chưa xác định",
      "story": "Áo sân khách của Djibouti mùa 2026 do AB Sport sản xuất. Ngày 29/3/2026, Djibouti thắng Nam Sudan 1–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội thắng 1 trận, thua 1 trận."
    },
    'w-som-2026-home': {
      "brandName": "A2Z Sports",
      "title": "Somalia 2026 — Sân nhà (A2Z Sports)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (A2Z Sports)",
      "collarLabel": "Cổ tròn thể thao • Sọc dọc",
      "story": "Áo sân nhà của Somalia mùa 2026 do A2Z Sports sản xuất. Ngày 27/3/2026, Somalia hòa Mauritius 0–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội hòa 2 trận, thua 4 trận."
    },
    'w-som-2026-away': {
      "brandName": "A2Z Sports",
      "title": "Somalia 2026 — Sân khách (A2Z Sports)",
      "material": "Polyester thể thao dệt lưới vi sợi thấm hút nhanh (A2Z Sports)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Somalia mùa 2026 do A2Z Sports sản xuất. Ngày 31/3/2026, Somalia hòa Mauritius 0–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội hòa 2 trận, thua 4 trận."
    },
    'w-gum-2026-home': {
      "brandName": "Macron",
      "title": "Guam 2026 — Sân nhà (Macron)",
      "material": "Macron Eco-Softlock + Eco-Micromesh (100% Polyester PET tái chế) · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Guam mùa 2026 do Macron sản xuất. Ngày 28/3/2026, Guam thắng Samoa thuộc Mỹ 6–0 tại FIFA Series. Tính riêng năm 2026 tại FIFA Series, đội thắng 1 trận, thua 1 trận."
    },
    'w-tca-2026-home': {
      "brandName": "BOL",
      "title": "Quần đảo Turks và Caicos 2026 — Sân nhà (BOL)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (BOL)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Quần đảo Turks và Caicos mùa 2026 do BOL sản xuất. Ngày 29/9/2026, Quần đảo Turks và Caicos thắng Quần đảo Virgin (Anh) 3–0 tại CONCACAF Nations League. Tính riêng năm 2026 tại CONCACAF Nations League, đội thắng 2 trận, thua 2 trận."
    },
    'w-tca-2026-away': {
      "brandName": "BOL",
      "title": "Quần đảo Turks và Caicos 2026 — Sân khách (BOL)",
      "material": "Polyester vi sợi thoáng khí thấm hút mồ hôi (BOL)",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Quần đảo Turks và Caicos mùa 2026 do BOL sản xuất. Ngày 29/9/2026, Quần đảo Turks và Caicos thắng Quần đảo Virgin (Anh) 3–0 tại CONCACAF Nations League. Tính riêng năm 2026 tại CONCACAF Nations League, đội thắng 2 trận, thua 2 trận."
    },
    'w-sey-2026-home': {
      "brandName": "Adidas",
      "title": "Seychelles 2026 — Sân nhà (Adidas)",
      "material": "Adidas CLIMACOOL+ (Authentic — cấu trúc nổi 3D tối ưu tản nhiệt) / CLIMACOOL (Replica) · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân nhà của Seychelles mùa 2026 do Adidas sản xuất. Ngày 26/3/2026, Seychelles hòa Lesotho 0–0 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội hòa 1 trận, thua 1 trận."
    },
    'w-sey-2026-away': {
      "brandName": "Adidas",
      "title": "Seychelles 2026 — Sân khách (Adidas)",
      "material": "Adidas CLIMACOOL+ (Authentic — cấu trúc nổi 3D tối ưu tản nhiệt) / CLIMACOOL (Replica) · 2026",
      "collarLabel": "Cổ tròn thể thao • Phom dáng thể thao chuẩn màu chính hãng",
      "story": "Áo sân khách của Seychelles mùa 2026 do Adidas sản xuất. Ngày 29/3/2026, Seychelles thua Lesotho 1–2 tại vòng loại AFCON. Tính riêng năm 2026 tại vòng loại AFCON, đội hòa 1 trận, thua 1 trận."
    },
    'champ-asian-1996': {
      "brandName": "Shammel",
      "title": "Ả Rập Xê Út 1996 — Áo Vô Địch AFC Asian Cup (Shammel)",
      "material": "Polyester dệt Jacquard bóng cổ điển (Shammel)",
      "collarLabel": "Thiết kế cổ & họa tiết áo vô địch AFC Asian Cup 1996 • Shammel",
      "story": "Chiếc áo đấu lịch sử đồng hành cùng Đội tuyển Ả Rập Xê Út lên ngôi vô địch AFC Asian Cup 1996 (danh hiệu thứ 3) tại UAE, sau chiến thắng 0–0 (4–2 pen) trước UAE ở trận chung kết. Ả Rập Xê Út đánh bại chủ nhà UAE trên chấm luân lưu để lần thứ 3 đăng quang châu Á."
    },
    'h-alg-1996-home-46894': {
      brandName: 'Umbro',
      title: 'Algeria 1996 — Áo Sân nhà (Umbro)'
    },
    'h-syr-2009-home-6898': {
      brandName: 'Diadora',
      title: 'Syria 2010 — Áo Sân nhà (Diadora)'
    },
    'h-syr-2005-home-54794': {
      brandName: 'Mizuno',
      title: 'Syria 2004 — Áo Sân nhà (Mizuno)'
    },
    'h-tha-1998-home-20469': {
      brandName: 'FBT',
      title: 'Thái Lan 1998 — Áo Sân nhà (FBT)'
    },
    'h-slv-2003-home-5310': {
      brandName: 'Atletica',
      title: 'El Salvador 2003 — Áo Sân nhà (Atletica)'
    },
    'h-com-2016-away-72183': {
      brandName: 'Maana Sport',
      title: 'Comoros 2016 — Áo Sân khách (Maana Sport)'
    }
  };
  window.__FH_KIT_TEXT_PATCHES = kitTextPatches;

  // Curated hide list for FIFA #110-#211 (keep notable tournament/event kits + 2026 current kits)
  const CURATED_HIDDEN_110_211 = new Set(["fka-444989","w-vir-2026-away","fka-384385","h-tga-2007-home-63056","h-ban-2026-vietnam","tour-van-2004-ofc","tour-van-2002-ofc","tour-van-2000-ofc","w-mda-2026-home","w-mda-2026-away","fka-100790","fka-100791","fka-100856","fka-100857","fka-100858","fka-100859","fka-104976","fka-107990","fka-109319","fka-11012","fka-11013","fka-11014","fka-11015","fka-11020","fka-110482","fka-110846","fka-110847","fka-111539","fka-111565","fka-111567","fka-111568","fka-111818","fka-114421","fka-114424","fka-115322","fka-115830","fka-117678","fka-122308","fka-126272","fka-126277","fka-126278","fka-126281","fka-126282","fka-126529","fka-126530","fka-126531","fka-126532","fka-126542","fka-126543","fka-126545","fka-126546","fka-126549","fka-126550","fka-126559","fka-126682","fka-126683","fka-130316","fka-131386","fka-131387","fka-131935","fka-132363","fka-13251","fka-134310","fka-134536","fka-136630","fka-136649","fka-13666","fka-136721","fka-140969","fka-141079","fka-141111","fka-141112","fka-141135","fka-141136","fka-141500","fka-142818","fka-143909","fka-143922","fka-144066","fka-144442","fka-144443","fka-144446","fka-15106","fka-15107","fka-152962","fka-154267","fka-155258","fka-157113","fka-157171","fka-158059","fka-158060","fka-158131","fka-159228","fka-160368","fka-160369","fka-16196","fka-16197","fka-16207","fka-16208","fka-163275","fka-164394","fka-164395","fka-16538","fka-165635","fka-165638","fka-165640","fka-165874","fka-166109","fka-166248","fka-169321","fka-169322","fka-172565","fka-173580","fka-173585","fka-173588","fka-173598","fka-173599","fka-173600","fka-173602","fka-173604","fka-17748","fka-17751","fka-17758","fka-17760","fka-17762","fka-17777","fka-178369","fka-17874","fka-17875","fka-17876","fka-17878","fka-17879","fka-17983","fka-17984","fka-180203","fka-181182","fka-182653","fka-182885","fka-184767","fka-184972","fka-186752","fka-186753","fka-189511","fka-189927","fka-190328","fka-190329","fka-190719","fka-192255","fka-192256","fka-193087","fka-19414","fka-19415","fka-19423","fka-194279","fka-19505","fka-19506","fka-19507","fka-19508","fka-19509","fka-195672","fka-195673","fka-195674","fka-197445","fka-19750","fka-19752","fka-19753","fka-19754","fka-19756","fka-19757","fka-19758","fka-19779","fka-19780","fka-19782","fka-19783","fka-19784","fka-19785","fka-19786","fka-19787","fka-19823","fka-19824","fka-19825","fka-19826","fka-19856","fka-19857","fka-19858","fka-19859","fka-19860","fka-19861","fka-19862","fka-199277","fka-19939","fka-19942","fka-199741","fka-199742","fka-201455","fka-201493","fka-201545","fka-202285","fka-202293","fka-202337","fka-20327","fka-203302","fka-20369","fka-20373","fka-20375","fka-20376","fka-20378","fka-20380","fka-20381","fka-20382","fka-204228","fka-205385","fka-205595","fka-205597","fka-206143","fka-206144","fka-206145","fka-206146","fka-206147","fka-206148","fka-206514","fka-206764","fka-206780","fka-206789","fka-207160","fka-208702","fka-212365","fka-212401","fka-215920","fka-216035","fka-216036","fka-216802","fka-218817","fka-221077","fka-221198","fka-221200","fka-221229","fka-221230","fka-221234","fka-222607","fka-223200","fka-223201","fka-22331","fka-22332","fka-224415","fka-224416","fka-224645","fka-224648","fka-224649","fka-224942","fka-224943","fka-22536","fka-22537","fka-226247","fka-228446","fka-228447","fka-228563","fka-228566","fka-230070","fka-230071","fka-230073","fka-230074","fka-230075","fka-230076","fka-230077","fka-230206","fka-230210","fka-230211","fka-230213","fka-230214","fka-230216","fka-230676","fka-230686","fka-23260","fka-23261","fka-23262","fka-23263","fka-23264","fka-23265","fka-23267","fka-23270","fka-23271","fka-23279","fka-23289","fka-23290","fka-23296","fka-23306","fka-23310","fka-23312","fka-23315","fka-23317","fka-23322","fka-23323","fka-23324","fka-23325","fka-23331","fka-23332","fka-23335","fka-23339","fka-23341","fka-23344","fka-233611","fka-233671","fka-233893","fka-233898","fka-233900","fka-233920","fka-23437","fka-23438","fka-23439","fka-23442","fka-23446","fka-23447","fka-23448","fka-23449","fka-23450","fka-235257","fka-235261","fka-235607","fka-23594","fka-23595","fka-23602","fka-23603","fka-23604","fka-23606","fka-23609","fka-23654","fka-236815","fka-236891","fka-236894","fka-237573","fka-237574","fka-237605","fka-237837","fka-238374","fka-239744","fka-241334","fka-241336","fka-241337","fka-241880","fka-241881","fka-243301","fka-243302","fka-247007","fka-247033","fka-247557","fka-247604","fka-248217","fka-248279","fka-249847","fka-249848","fka-25200","fka-25202","fka-25203","fka-25204","fka-253091","fka-253322","fka-25343","fka-254598","fka-255647","fka-255648","fka-256894","fka-257607","fka-257608","fka-257626","fka-257627","fka-257635","fka-257637","fka-257638","fka-259010","fka-259011","fka-259975","fka-260261","fka-260262","fka-260983","fka-261363","fka-261501","fka-262094","fka-262095","fka-262096","fka-262097","fka-262098","fka-262099","fka-262100","fka-262101","fka-262911","fka-262966","fka-262967","fka-263396","fka-263399","fka-263401","fka-263404","fka-263406","fka-263408","fka-263410","fka-263413","fka-263414","fka-263416","fka-263417","fka-263448","fka-264358","fka-264375","fka-264376","fka-270817","fka-273737","fka-273741","fka-273743","fka-273759","fka-273761","fka-275113","fka-275114","fka-275667","fka-276355","fka-282700","fka-282753","fka-282950","fka-283377","fka-283378","fka-283660","fka-283661","fka-283662","fka-283663","fka-283674","fka-283714","fka-283856","fka-283857","fka-283899","fka-283901","fka-284116","fka-284166","fka-284278","fka-284650","fka-284651","fka-285184","fka-285185","fka-28552","fka-28553","fka-28555","fka-28557","fka-28558","fka-28562","fka-28575","fka-28576","fka-28577","fka-28579","fka-28580","fka-28592","fka-28593","fka-28595","fka-286007","fka-28603","fka-28604","fka-28607","fka-28611","fka-28612","fka-28613","fka-28614","fka-28615","fka-28654","fka-28655","fka-28658","fka-28669","fka-28670","fka-28712","fka-28713","fka-28715","fka-28720","fka-28723","fka-28730","fka-28732","fka-28733","fka-28748","fka-28753","fka-28822","fka-28823","fka-28824","fka-28825","fka-28826","fka-28828","fka-28830","fka-28831","fka-28833","fka-28835","fka-28846","fka-28848","fka-28849","fka-28851","fka-28852","fka-28853","fka-28854","fka-28903","fka-290184","fka-29132","fka-29166","fka-29175","fka-292669","fka-292694","fka-292696","fka-29284","fka-29285","fka-29290","fka-29297","fka-29301","fka-29302","fka-29310","fka-293116","fka-29319","fka-29320","fka-294908","fka-295129","fka-295130","fka-295132","fka-295133","fka-295134","fka-295136","fka-295349","fka-295388","fka-295389","fka-297459","fka-297460","fka-300141","fka-300355","fka-30071","fka-301327","fka-302742","fka-303207","fka-303885","fka-303939","fka-305517","fka-30572","fka-30868","fka-30869","fka-30872","fka-30874","fka-30875","fka-30877","fka-30879","fka-310826","fka-310827","fka-31121","fka-31122","fka-312370","fka-314317","fka-314318","fka-315630","fka-315631","fka-31780","fka-31783","fka-318895","fka-319192","fka-319193","fka-322876","fka-322881","fka-322882","fka-322883","fka-324990","fka-324991","fka-325094","fka-325095","fka-325989","fka-326636","fka-330597","fka-330603","fka-330604","fka-331696","fka-333463","fka-333465","fka-333466","fka-335102","fka-336801","fka-337419","fka-339730","fka-340434","fka-343211","fka-345019","fka-345038","fka-345041","fka-346281","fka-348516","fka-349522","fka-349989","fka-349995","fka-349996","fka-349998","fka-35023","fka-353504","fka-355692","fka-355694","fka-355695","fka-356317","fka-356319","fka-356402","fka-356405","fka-357078","fka-357898","fka-357900","fka-357914","fka-358503","fka-358504","fka-359404","fka-360059","fka-360060","fka-361087","fka-361088","fka-361151","fka-363085","fka-367019","fka-367020","fka-368159","fka-368162","fka-368163","fka-369105","fka-369848","fka-369917","fka-369918","fka-370106","fka-370430","fka-370650","fka-372433","fka-372598","fka-372601","fka-372652","fka-37334","fka-374157","fka-374161","fka-375086","fka-375087","fka-375590","fka-37563","fka-37565","fka-375885","fka-377022","fka-377344","fka-377349","fka-378092","fka-378249","fka-378250","fka-379717","fka-380137","fka-380832","fka-381507","fka-381508","fka-382278","fka-382339","fka-383065","fka-383670","fka-384361","fka-385094","fka-385943","fka-386542","fka-388348","fka-388396","fka-388480","fka-388506","fka-39440","fka-39442","fka-39443","fka-395089","fka-395090","fka-395401","fka-39780","fka-401039","fka-401101","fka-401494","fka-40295","fka-40330","fka-40331","fka-40332","fka-40336","fka-40337","fka-40338","fka-40340","fka-407421","fka-407488","fka-40764","fka-40932","fka-40933","fka-40934","fka-41209","fka-41210","fka-41211","fka-41215","fka-41216","fka-41218","fka-41334","fka-41335","fka-41337","fka-41338","fka-41339","fka-41340","fka-41341","fka-41343","fka-41345","fka-41347","fka-41348","fka-41349","fka-41350","fka-41351","fka-41557","fka-41558","fka-41561","fka-41562","fka-41563","fka-41564","fka-41565","fka-41568","fka-41569","fka-41570","fka-415946","fka-41611","fka-41612","fka-41613","fka-41615","fka-41616","fka-41617","fka-41619","fka-41620","fka-41622","fka-416752","fka-416754","fka-416758","fka-416762","fka-41677","fka-41710","fka-41711","fka-418129","fka-418289","fka-418331","fka-42363","fka-42365","fka-42366","fka-42367","fka-42368","fka-42369","fka-42370","fka-42371","fka-42395","fka-42399","fka-42400","fka-42402","fka-42403","fka-42497","fka-42500","fka-42501","fka-42503","fka-42504","fka-42664","fka-426903","fka-426904","fka-427834","fka-427835","fka-427837","fka-427840","fka-427845","fka-427846","fka-427850","fka-427851","fka-427853","fka-427854","fka-429869","fka-430824","fka-43183","fka-43186","fka-43191","fka-43193","fka-432328","fka-432480","fka-43569","fka-43570","fka-438395","fka-439617","fka-439620","fka-439625","fka-439714","fka-441382","fka-441846","fka-443399","fka-445205","fka-445405","fka-445406","fka-447563","fka-45187","fka-45195","fka-45196","fka-45197","fka-460364","fka-462946","fka-46747","fka-46782","fka-46843","fka-46852","fka-46853","fka-46854","fka-472013","fka-472121","fka-473356","fka-473357","fka-47816","fka-47817","fka-480197","fka-484948","fka-484949","fka-485891","fka-48676","fka-48677","fka-48681","fka-48685","fka-48694","fka-48697","fka-48811","fka-488446","fka-48888","fka-48889","fka-490099","fka-49120","fka-49124","fka-49125","fka-49127","fka-49346","fka-49347","fka-493725","fka-495570","fka-496918","fka-496922","fka-49701","fka-49708","fka-49709","fka-499996","fka-499997","fka-500182","fka-500183","fka-50141","fka-50142","fka-50239","fka-50240","fka-502696","fka-502712","fka-503426","fka-503428","fka-520793","fka-520804","fka-520811","fka-520837","fka-520843","fka-52172","fka-523249","fka-523267","fka-52993","fka-530719","fka-530907","fka-530909","fka-530925","fka-530926","fka-530927","fka-531668","fka-532034","fka-532038","fka-532043","fka-532044","fka-532056","fka-532057","fka-532058","fka-532384","fka-532388","fka-533735","fka-534515","fka-534516","fka-534544","fka-534699","fka-53493","fka-53494","fka-53495","fka-53496","fka-53497","fka-53498","fka-53500","fka-53501","fka-53502","fka-53506","fka-53511","fka-53512","fka-53517","fka-53521","fka-53522","fka-53533","fka-535707","fka-535718","fka-53609","fka-53692","fka-53889","fka-53890","fka-53947","fka-53951","fka-53953","fka-540092","fka-540101","fka-57217","fka-57219","fka-57221","fka-57222","fka-57760","fka-58982","fka-58983","fka-60346","fka-60468","fka-61157","fka-61159","fka-61933","fka-61934","fka-62398","fka-63058","fka-63059","fka-63117","fka-63118","fka-63120","fka-63520","fka-63972","fka-64112","fka-64583","fka-6547","fka-66066","fka-66067","fka-66072","fka-66076","fka-66078","fka-66080","fka-66081","fka-66082","fka-66084","fka-66994","fka-67214","fka-67217","fka-67218","fka-67272","fka-67274","fka-67277","fka-67278","fka-67417","fka-67418","fka-67447","fka-68567","fka-68768","fka-69501","fka-69502","fka-69503","fka-69837","fka-70635","fka-70935","fka-73256","fka-73291","fka-73294","fka-73863","fka-73864","fka-73866","fka-73867","fka-73959","fka-74340","fka-74992","fka-77719","fka-79157","fka-79168","fka-79170","fka-79171","fka-79175","fka-79240","fka-79241","fka-80020","fka-80021","fka-80353","fka-80358","fka-80359","fka-80361","fka-80470","fka-80566","fka-80567","fka-81804","fka-81805","fka-83268","fka-83269","fka-83273","fka-83281","fka-83283","fka-83285","fka-83287","fka-83288","fka-83292","fka-83296","fka-83312","fka-83324","fka-83325","fka-83328","fka-83330","fka-83356","fka-83359","fka-83361","fka-83364","fka-83377","fka-83378","fka-83382","fka-83384","fka-83389","fka-83390","fka-83398","fka-83405","fka-83411","fka-83634","fka-85166","fka-86139","fka-86144","fka-86610","fka-86612","fka-86754","fka-89407","fka-89410","fka-89411","fka-89476","fka-89477","fka-90039","fka-90281","fka-90760","fka-91626","fka-91658","fka-91659","fka-91661","fka-91662","fka-91667","fka-91668","fka-91695","fka-91696","fka-91697","fka-91724","fka-93909","fka-94920","fka-95953","fka-95954","fka-96275","fka-96278","fka-96282","fka-96285","fka-96292","fka-96353","fka-96354","fka-96359","fka-96361","fka-96370","fka-96403","fka-96412","fka-96413","fka-96415","fka-96417","fka-96418","fka-96419","fka-96420","fka-96423","fka-96425","fka-96427","fka-96436","fka-96444","fka-96446","fka-96447","fka-96449","fka-96450","fka-96452","fka-96456","fka-96457","fka-96458","fka-96462","fka-96463","fka-96464","fka-96466","fka-96467","fka-96468","fka-96469","fka-96482","fka-96483","fka-96484","fka-96486","fka-96487","fka-96490","fka-96491","fka-96492","fka-96495","fka-96500","fka-96501","fka-96505","fka-96506","fka-96507","fka-96516","fka-96517","fka-96519","fka-96527","fka-96528","fka-96535","fka-96548","fka-96556","fka-96557","fka-96558","fka-96559","fka-96560","fka-96569","fka-96575","fka-96578","fka-96579","fka-96601","fka-96608","fka-96616","fka-96618","fka-96620","fka-96621","fka-96622","fka-96624","fka-96626","fka-96631","fka-96632","fka-96638","fka-96649","fka-96654","fka-96655","fka-97015","fka-97022","fka-97029","fka-97071","fka-97075","fka-97076","fka-97081","fka-97082","fka-97084","fka-97087","fka-97093","fka-97096","fka-97116","fka-97123","fka-97126","fka-97131","fka-97144","fka-97145","fka-97156","fka-97158","fka-97159","fka-97163","fka-97164","fka-97168","fka-97170","fka-97175","fka-97177","fka-97178","fka-97182","fka-97186","fka-97188","fka-97199","fka-97208","fka-97322","fka-97331","fka-97334","fka-97339","fka-97341","fka-97345","fka-97347","fka-97348","fka-97350","fka-97352","fka-97353","fka-97365","fka-97366","fka-97368","fka-97369","fka-97370","fka-97372","fka-97373","fka-97379","fka-97388","fka-97390","fka-97391","fka-97392","fka-97393","fka-97400","fka-97411","fka-97420","fka-97421","fka-97423","fka-97437","fka-97438","fka-97587","fka-97588","fka-97596","fka-97603","fka-97606","fka-97614","fka-97620","fka-97626","fka-97627","fka-97630","fka-97633","fka-97637","fka-97640","fka-97643","fka-97647","fka-97648","fka-97649","fka-97657","fka-97661","fka-97662","fka-97663","fka-97667","fka-97668","fka-97676","fka-97677","fka-97678","fka-97679","fka-97680","fka-97681","fka-97682","fka-97683","fka-97684","fka-97685","fka-97687","fka-97688","fka-97689","fka-97691","fka-97692","fka-97693","fka-97694","fka-97695","fka-97700","fka-97701","fka-97703","fka-97707","fka-97711","fka-97714","fka-97717","fka-97721","fka-97725","fka-97726","fka-97727","fka-97729","fka-97732","fka-97735","fka-97736","fka-97739","fka-97742","fka-97743","fka-97744","fka-97745","fka-97746","fka-97749","fka-97750","fka-97753","fka-97755","fka-97756","fka-97765","fka-97768","fka-97769","fka-97770","fka-97773","fka-97776","fka-97777","fka-97779","fka-97781","fka-97783","fka-97785","fka-97788","fka-97789","fka-97792","fka-97799","fka-97801","fka-97804","fka-97807","fka-97808","fka-97809","fka-97810","fka-97811","fka-97812","fka-97813","fka-97814","fka-97816","fka-97819","fka-97825","fka-97826","fka-97827","fka-97828","fka-97830","fka-97831","fka-97832","fka-97835","fka-97837","fka-97839","fka-97842","fka-97843","fka-97844","fka-97845","fka-97848","fka-97849","fka-97857","fka-97863","fka-97864","fka-97865","fka-97869","fka-97870","fka-97904","fka-97907","fka-97909","fka-97910","fka-97911","fka-97918","fka-97919","fka-97920","fka-97921","fka-97922","fka-97926","fka-97927","fka-97928","fka-97932","fka-97933","fka-97934","fka-97942","fka-97943","fka-98209","fka-98210","fka-98211","fka-98212","fka-98214","fka-98215","fka-98216","fka-98222","fka-98224","fka-98225","fka-98232","fka-98235","fka-98242","fka-98244","fka-98249","fka-98250","fka-98251","fka-98252","fka-98254","fka-98255","fka-98256","fka-98258","fka-98259","fka-98260","fka-98261","fka-98262","fka-98264","fka-98271","fka-98275","fka-98276","fka-98279","fka-98283","fka-98289","fka-98290","fka-98292","fka-98310","fka-98316","fka-98317","fka-98318","fka-98319","fka-98321","fka-98322","fka-98326","fka-98328","fka-98329","fka-98330","fka-98331","fka-98334","fka-98335","fka-98336","fka-98337","fka-98338","fka-98339","fka-98340","fka-98341","fka-98345","fka-98346","fka-98348","fka-98351","fka-98352","fka-98354","fka-98360","fka-98361","fka-98366","fka-98368","fka-98370","fka-98371","fka-98373","fka-98374","fka-98380","fka-98381","fka-98382","fka-98383","fka-98385","fka-98386","fka-98390","fka-98391","fka-98394","fka-98396","fka-98397","fka-98399","fka-98400","fka-98401","fka-98403","fka-98758","fka-98759","fka-98760","fka-98776","fka-98777","fka-98778","fka-98781","fka-98783","fka-98784","fka-98790","fka-98796","fka-98797","fka-98799","fka-98800","fka-98802","fka-98803","fka-98804","fka-98807","fka-98808","fka-98809","fka-98810","fka-98811","fka-98812","fka-9904","fka-99281","fka-99283","fka-99285","fka-99286","fka-99287","fka-99301","fka-99310","fka-99313","fka-99314","fka-99315","fka-99321","fka-99322","fka-99323","fka-99324","fka-99325","fka-99330","fka-99331","fka-99332","fka-99333","fka-99339","fka-99342","fka-99344","fka-99365","fka-99366","fka-99367","fka-99368","fka-99369","fka-99924","fka-99974","h-afg-2008-home-75440","h-afg-2010-away-76025","h-afg-2010-home-23430","h-afg-2013-home-62300","h-afg-2016-away-56700","h-afg-2016-home-51003","h-aia-2011-home-28772","h-aia-2012-home-37753","h-aia-2015-home-56985","h-aia-2018-away-73301","h-and-2000-away-38338","h-and-2006-home-32003","h-and-2010-home-35215","h-and-2014-home-45870","h-and-2016-home-52515","h-and-2020-away-84884","h-and-2022-home-87307","h-arm-1996-away-68957","h-arm-2007-home-68949","h-arm-2011-home-48969","h-arm-2022-away-89842","h-arm-2022-home-89843","h-aru-2015-away-45116","h-aru-2021-home-93418","h-asa-2015-home-57335","h-asa-2024-away-93419","h-atg-2000-away-65315","h-atg-2002-home-61770","h-atg-2016-home-54841","h-atg-2023-home-89388","h-atg-2024-away-97085","h-aze-2002-home-39133","h-aze-2005-home-79793","h-aze-2009-home-28946","h-aze-2012-away-35228","h-aze-2012-home-35227","h-aze-2022-away-90568","h-bah-2021-away-80945","h-bah-2021-home-80944","h-bah-2021-third-80959","h-ban-2007-home-57318","h-ban-2010-home-30995","h-ban-2013-away-66201","h-ban-2015-home-54081","h-ban-2021-away-89786","h-ban-2021-home-89791","h-bdi-2009-away-18568","h-bdi-2010-home-28753","h-bdi-2013-third-97088","h-bdi-2014-home-45111","h-bdi-2016-home-61964","h-bdi-2018-home-83384","h-bdi-2022-away-95487","h-ber-2004-home-67123","h-ber-2007-home-18921","h-ber-2012-home-28102","h-ber-2015-away-68947","h-ber-2015-home-56530","h-ber-2018-home-77801","h-ber-2022-away-96731","h-bhu-2000-home-42902","h-bhu-2016-away-56698","h-bhu-2023-home-91482","h-blz-2008-away-31505","h-blz-2008-home-15942","h-blz-2011-home-31515","h-blz-2013-away-35231","h-blz-2017-home-96736","h-blz-2019-home-86206","h-bot-2002-home-57333","h-bot-2004-home-39321","h-bot-2010-home-73345","h-bot-2012-away-35198","h-bot-2016-home-58408","h-bot-2021-home-87734","h-brb-2008-away-15431","h-brb-2008-home-13917","h-brb-2011-home-60087","h-brb-2012-home-90604","h-brb-2013-home-37684","h-brb-2016-away-42995","h-bru-2018-home-86662","h-cam-2011-away-26035","h-cam-2011-home-26285","h-cam-2015-home-73575","h-cam-2018-away-70020","h-cam-2018-home-71321","h-cay-2006-home-15963","h-cay-2011-home-27692","h-cay-2021-away-86485","h-cgo-2001-away-32215","h-cgo-2006-home-87530","h-cgo-2009-home-27977","h-cgo-2010-home-39144","h-cgo-2015-away-52541","h-cgo-2017-home-76324","h-cgo-2020-home-80608","h-cgo-2022-home-95382","h-cha-2006-home-23739","h-cha-2010-home-33849","h-cha-2012-home-29771","h-cha-2014-away-40477","h-cha-2015-away-53046","h-cha-2019-home-71327","h-cha-2022-home-95383","h-cha-2023-home-91886","h-cok-2022-home-92557","h-cta-2013-away-84331","h-cta-2015-away-53047","h-cta-2015-home-52811","h-cta-2016-home-59758","h-cta-2021-home-82774","h-cta-2024-home-96735","h-cub-2004-away-88964","h-cub-2004-home-70509","h-cub-2006-home-86504","h-cub-2008-home-22850","h-cub-2019-away-88268","h-cyp-1977-away-66826","h-cyp-1995-home-86190","h-cyp-2016-home-58321","h-cyp-2018-away-64393","h-cyp-2024-home-95480","h-dji-2016-home-52261","h-dma-2009-home-65455","h-dma-2010-home-57329","h-dma-2012-away-39322","h-dma-2012-home-25832","h-dma-2015-home-82371","h-dma-2022-away-84460","h-dom-2006-away-42164","h-dom-2008-home-87523","h-dom-2013-home-95155","h-dom-2014-home-44692","h-dom-2015-home-45199","h-dom-2016-away-57605","h-dom-2018-away-65345","h-eri-2000-home-84330","h-eri-2015-away-59944","h-eri-2015-home-48225","h-eri-2015-third-51829","h-est-1994-home-16129","h-est-2000-away-62341","h-est-2003-home-28738","h-est-2009-home-35798","h-est-2018-home-84282","h-est-2020-away-88674","h-est-2024-home-93980","h-eth-2011-home-35259","h-eth-2012-home-47551","h-eth-2013-away-53751","h-eth-2017-home-56695","h-eth-2019-away-77528","h-fij-2000-home-17072","h-fij-2025-home-97037","h-fro-1994-home-34692","h-fro-2004-home-90659","h-fro-2008-home-17678","h-fro-2022-home-88901","h-fro-2024-away-93143","h-gib-2018-away-85480","h-gnb-2011-home-45108","h-gnb-2012-home-32862","h-gnb-2014-away-42855","h-gnb-2014-home-43014","h-gnb-2017-away-56687","h-grn-2004-home-67886","h-grn-2011-away-27976","h-grn-2015-away-85330","h-grn-2015-home-70367","h-grn-2019-home-89490","h-gum-2020-home-87524","h-gum-2023-home-91219","h-guy-2004-home-54083","h-guy-2011-home-26977","h-guy-2012-away-41716","h-guy-2014-home-55944","h-hkg-2002-home-60333","h-hkg-2007-home-25137","h-hkg-2010-home-23766","h-hkg-2016-away-72517","h-hkg-2016-home-53722","h-hkg-2020-home-83300","h-idn-1984-away-92509","h-idn-1985-home-92496","h-idn-1993-home-87488","h-idn-2012-home-32526","h-idn-2020-away-89129","h-ind-2006-away-17293","h-ind-2022-away-91138","h-ind-2022-home-96883","h-kaz-2010-home-28944","h-kaz-2014-home-84173","h-kaz-2017-home-61824","h-kaz-2020-away-91242","h-ken-2007-home-44035","h-ken-2011-away-71297","h-ken-2017-away-56657","h-ken-2017-home-56690","h-kuw-1977-home-76080","h-kuw-2002-away-21496","h-kuw-2006-home-75129","h-kuw-2013-home-51080","h-kuw-2023-home-92924","h-lao-2013-home-70963","h-lao-2016-home-66133","h-lbn-2008-home-31063","h-lbn-2011-away-36989","h-lbn-2013-home-37335","h-lbn-2017-away-84326","h-lbn-2017-home-62291","h-lbn-2023-home-92133","h-lbr-2006-home-16931","h-lbr-2012-home-86210","h-lca-2008-away-23254","h-lca-2008-home-38314","h-lca-2009-home-17070","h-lca-2014-home-49476","h-lca-2015-home-52262","h-lca-2019-home-77346","h-les-2006-home-28104","h-les-2008-home-87520","h-les-2012-away-35193","h-les-2014-home-26963","h-les-2017-away-59107","h-les-2019-away-86370","h-lie-1994-away-28830","h-lie-2012-home-55228","h-lie-2016-home-61174","h-lie-2018-away-81570","h-lie-2024-home-94279","h-ltu-1999-away-55596","h-ltu-2004-home-62455","h-ltu-2013-home-53747","h-ltu-2019-home-81982","h-ltu-2021-away-85898","h-ltu-2023-home-92084","h-lva-1997-away-80961","h-lva-2000-home-91241","h-lva-2020-home-86625","h-lva-2023-away-89562","h-lva-2024-home-92750","h-mac-2007-home-74124","h-mac-2013-home-93832","h-mac-2015-away-72640","h-mac-2018-home-91488","h-mac-2022-home-88898","h-mas-1988-home-35606","h-mas-2001-home-33535","h-mas-2022-away-88613","h-mas-2025-home-94371","h-mda-1998-home-61574","h-mda-2000-away-73669","h-mda-2003-home-18571","h-mda-2014-home-42922","h-mda-2016-away-82374","h-mda-2016-home-75974","h-mdv-2004-away-78018","h-mdv-2011-home-35220","h-mdv-2015-away-71322","h-mdv-2022-home-86191","h-mlt-1986-home-40301","h-mlt-1992-home-46931","h-mlt-1998-home-66994","h-mlt-2005-home-18706","h-mlt-2012-home-58909","h-mlt-2019-away-89338","h-mlt-2022-home-87557","h-mng-2007-away-15905","h-mng-2011-home-74100","h-mng-2015-away-45476","h-mng-2015-home-63280","h-mng-2021-away-87732","h-mri-1997-away-31299","h-mri-1999-home-53742","h-mri-2003-home-15869","h-mri-2010-home-73322","h-mri-2011-home-36583","h-mri-2016-home-51690","h-mri-2023-home-92781","h-msr-2014-home-87522","h-msr-2018-home-72732","h-msr-2021-away-85978","h-msr-2021-home-85101","h-mtn-2003-home-80005","h-mtn-2014-home-51284","h-mtn-2016-away-59928","h-mtn-2019-away-69978","h-mwi-2002-away-30908","h-mwi-2008-home-53317","h-mwi-2009-home-40474","h-mwi-2014-home-75123","h-mwi-2018-home-86208","h-mwi-2021-away-86484","h-mya-2008-away-21652","h-mya-2008-home-22562","h-mya-2013-home-43008","h-mya-2015-home-54109","h-mya-2017-home-62293","h-mya-2023-away-91341","h-nam-2007-home-21126","h-nam-2011-home-61247","h-nam-2013-home-46877","h-nam-2015-away-82740","h-nam-2021-home-85465","h-nca-2004-away-31004","h-nca-2006-home-92880","h-nca-2010-home-28054","h-nca-2015-home-55229","h-nca-2017-away-70332","h-nca-2023-away-90367","h-ncl-2004-home-28101","h-ncl-2022-away-97039","h-ncl-2022-home-90783","h-nep-2001-home-36136","h-nep-2006-home-60088","h-nep-2007-away-25680","h-nep-2007-home-18399","h-nep-2024-away-94359","h-nig-2010-home-31986","h-nig-2016-home-56528","h-nig-2019-home-80920","h-nig-2020-home-77381","h-nig-2022-home-95384","h-pak-2001-home-18926","h-pak-2011-away-29135","h-pak-2011-home-29095","h-pak-2012-home-40472","h-pak-2018-home-72201","h-pak-2023-away-90987","h-phi-2008-home-27319","h-phi-2016-home-83958","h-phi-2021-away-91481","h-phi-2023-home-88879","h-png-2022-third-96728","h-prk-2005-away-55275","h-prk-2008-home-75812","h-prk-2025-away-95478","h-pur-2014-home-41677","h-pur-2018-home-86240","h-pur-2019-away-85940","h-pur-2019-home-80919","h-rwa-2011-away-54107","h-rwa-2012-home-38556","h-rwa-2015-away-49925","h-rwa-2015-home-47395","h-sam-2002-home-22847","h-sam-2004-away-22852","h-sam-2015-away-53706","h-sdn-2010-away-18918","h-sdn-2011-home-48906","h-sdn-2015-home-56145","h-sdn-2016-home-80627","h-sdn-2018-home-80915","h-sdn-2021-away-87285","h-sey-2011-away-26973","h-sey-2012-home-47560","h-sey-2013-away-35192","h-sey-2015-home-51691","h-sey-2019-away-79074","h-sey-2019-home-88205","h-sey-2021-away-95479","h-sgp-1992-home-30403","h-sgp-2022-away-90951","h-sgp-2022-home-92389","h-skn-2004-home-7225","h-skn-2011-away-83818","h-skn-2012-home-39143","h-skn-2015-home-80665","h-skn-2016-away-56677","h-skn-2016-home-56656","h-skn-2019-home-87774","h-sle-2011-away-75125","h-sle-2014-away-42813","h-sle-2014-home-43019","h-sle-2017-away-59624","h-sle-2017-home-74690","h-sle-2018-home-76178","h-sle-2019-home-74138","h-smr-1991-away-87468","h-smr-2020-home-76165","h-sol-2012-third-31971","h-som-2018-home-72288","h-som-2021-away-83369","h-som-2021-home-83368","h-som-2023-home-92098","h-sri-2011-away-67009","h-sri-2011-home-36895","h-sri-2013-home-67994","h-sri-2015-away-89495","h-sri-2015-home-53729","h-sri-2019-away-76461","h-ssd-2014-away-40313","h-ssd-2015-away-80620","h-ssd-2017-away-59771","h-ssd-2017-home-49065","h-ssd-2018-home-85693","h-ssd-2020-away-82315","h-ssd-2022-away-91484","h-stp-2012-home-53741","h-stp-2014-home-41690","h-stp-2017-away-86219","h-stp-2020-away-80619","h-stp-2020-home-83485","h-stp-2024-home-92595","h-sur-1998-home-26319","h-sur-2001-home-41897","h-sur-2002-away-12972","h-sur-2010-home-28755","h-sur-2012-away-53720","h-sur-2015-home-46415","h-swz-2024-home-96867","h-tah-2021-away-86523","h-tah-2021-home-86522","h-tah-2025-away","h-tah-2025-home","h-tan-2001-home-70014","h-tan-2015-away-56675","h-tan-2015-home-59762","h-tan-2017-home-58582","h-tan-2023-away-91340","h-tca-2008-away-17309","h-tca-2011-home-26969","h-tca-2018-home-80914","h-tca-2019-away-81105","h-tca-2019-home-81104","h-tkm-2015-home-47053","h-tkm-2016-home-67079","h-tkm-2017-away-70641","h-tkm-2021-home-86458","h-tls-2016-home-56532","h-tls-2023-away-95490","h-tog-1998-away-91479","h-tog-2005-home-31601","h-tog-2008-home-7545","h-tog-2012-home-31399","h-tog-2017-away-53743","h-tog-2021-home-87262","h-tpe-1981-home-23327","h-tpe-2005-away-72463","h-tpe-2008-home-60936","h-tpe-2017-away-60615","h-van-2024-away-94918","h-vgb-2010-home-38316","h-vgb-2011-away-25828","h-vgb-2016-home-54839","h-vgb-2018-away-73323","h-vgb-2021-away-89705","h-vgb-2021-home-88569","h-vin-2004-home-68080","h-vin-2005-away-67995","h-vin-2008-home-57319","h-vin-2010-home-57328","h-vin-2014-home-49446","h-vin-2016-away-76091","h-vin-2021-home-84447","h-vir-2017-away-91830","h-vir-2019-away-86308","h-yem-2008-home-15915","h-yem-2011-home-27963","h-yem-2014-away-93054","h-yem-2014-home-94178","h-yem-2015-home-48899","h-yem-2019-away-92090","h-yem-2023-home-90835","h-zim-1982-away-81291","h-zim-1993-home-47306","h-zim-2014-home-38511","h-zim-2021-away-86835","tour-ind-2013-saff","tour-ind-2018-saff","tour-mas-2016-asean","tour-sgp-2016-asean"]);
  window.__FH_HIDDEN_KIT_IDS = CURATED_HIDDEN_110_211;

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

  function kitOrderRank(k) {
    const g = k && k.gender === 'women' ? 10 : 0;
    const t = String((k && k.type) || '').toLowerCase();
    if (t.includes('nhà') || t.includes('home')) return g + 0;
    if (t.includes('khách') || t.includes('away')) return g + 1;
    if (t.includes('thứ 3') || t.includes('thứ ba') || t.includes('third')) return g + 2;
    return g + 3;
  }

  function kitSectionTier(k) {
    const y = Number((k && k.year) || 0);
    const isWomen = Boolean(k && k.gender === 'women');
    if (!isWomen && y >= 2026) return 0; // Áo nam chu kỳ hiện tại (2026+) luôn lên đầu
    if (isWomen) return 1;               // Áo tuyển nữ đứng sau áo nam hiện tại
    return 2;                            // Áo nam lịch sử (< 2026)
  }

  const LEGACY_LOGO_PREFIXES = [
    ['assets/fifa/flags/', 'assets/nations/flags/'],
    ['assets/fifa/crests/', 'assets/nations/crests/'],
    ['assets/fifa/team-crests/', 'assets/nations/kit-crests/'],
    ['assets/defunct-flags/', 'assets/nations/defunct-flags/'],
    ['assets/defunct-crests/', 'assets/nations/defunct-crests/'],
    ['assets/crests/', 'assets/nations/legacy-crests/'],
    ['assets/team-crests/', 'assets/nations/legacy-kit-crests/'],
    ['assets/club-crests/', 'assets/clubs/crests/'],
    ['assets/club-logos/', 'assets/clubs/logos/'],
    ['assets/tour-logos/', 'assets/tournaments/logos/'],
    ['assets/wc-logos/', 'assets/tournaments/wc-logos/'],
    ['assets/sponsor-logos/', 'assets/sponsors/']
  ];
  const WEBP_ASSET_RE = /^(assets\/(?:nations|clubs|tournaments|sponsors)\/.+?)\.(?:png|jpg|jpeg|svg)(\?.*)?$/i;
  const normalizeLogoFields = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    for (const k of ['federationCrest', 'teamCrest', 'crest', 'flagImg', 'logo', 'clubLogo']) {
      if (typeof obj[k] !== 'string') continue;
      let val = obj[k];
      for (const [oldP, newP] of LEGACY_LOGO_PREFIXES) {
        if (val.startsWith(oldP)) { val = newP + val.slice(oldP.length); break; }
      }
      if (WEBP_ASSET_RE.test(val)) {
        val = val.replace(WEBP_ASSET_RE, '$1.webp$2');
      }
      obj[k] = val;
    }
  };

  for (const c of COUNTRIES_DATA) {
    normalizeLogoFields(c);
    const code = c.fifaCode || c.federationCode;
    const meta = !c.isClub && code ? HISTORICAL_COUNTRY_META[code] : null;
    if (meta) {
      c.historicalAlias = meta.alias;
      c.historicalSearch = meta.search;
    }
    for (const item of (c.kits || [])) {
      if (kitTextPatches[item.id]) Object.assign(item, kitTextPatches[item.id]);
      if (CURATED_HIDDEN_110_211.has(item.id)) item.qualityHidden = true;
      normalizeLogoFields(item);
      if (!c.isClub) decorateKitTitle(item, code, c.name);
    }
    if (!c.isClub && Array.isArray(c.kits) && c.kits.length > 1) {
      c.kits = c.kits
        .map((k, idx) => ({ k, idx }))
        .sort((a, b) =>
          kitSectionTier(a.k) - kitSectionTier(b.k) ||
          (Number(b.k.year) || 0) - (Number(a.k.year) || 0) ||
          kitOrderRank(a.k) - kitOrderRank(b.k) ||
          a.idx - b.idx
        )
        .map(x => x.k);
    }
  }
  for (const item of ALL_KITS) {
    if (kitTextPatches[item.id]) Object.assign(item, kitTextPatches[item.id]);
    if (CURATED_HIDDEN_110_211.has(item.id)) item.qualityHidden = true;
    normalizeLogoFields(item);
    const code = item.fifaCode || item.federationCode;
    if (!item.isClubKit) decorateKitTitle(item, code, item.countryName);
  }
})();
