// ============================================================================
// PLATFORM ENHANCEMENTS — FOOTBALL HERITAGE
// 1. Global Search Spotlight (Ctrl + K) tìm xuyên suốt 7 kho dữ liệu
// 2. Chuyển đổi ngôn ngữ song ngữ (VI / EN)
// 3. Mở rộng Di Sản trong Bộ Sưu Tập: Trái Bóng Thi Đấu (15 mẫu) & Sân Vận Động Biểu Tượng (18 sân)
// 4. Daily Challenge (Thử thách 5 câu mỗi ngày + Streak) cho Trắc Nghiệm 4 Đáp Án
// 5. Menu Dropdown gộp Giải Thưởng (Quả Bóng Vàng + Puskás + mở rộng tương lai)
// ============================================================================
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().trim();
  }
  function getCountriesSafe() {
    if (typeof COUNTRIES_DATA !== 'undefined' && Array.isArray(COUNTRIES_DATA)) return COUNTRIES_DATA;
    return Array.isArray(window.COUNTRIES_DATA) ? window.COUNTRIES_DATA : [];
  }
  function getAllKitsSafe() {
    if (window.KitCommunity) return window.KitCommunity.getAllKitsSafe();
    if (Array.isArray(window.__FH_ALL_KITS)) return window.__FH_ALL_KITS;
    return [];
  }
  function getAllPlayersSafe() {
    const map = new Map();
    for (const src of [window.LEGENDS_DATA, window.BALLONDOR_EXTRA_PROFILES, window.PUSKAS_EXTRA_PROFILES]) {
      for (const p of src || []) if (p && p.id && !map.has(p.id)) map.set(p.id, p);
    }
    return [...map.values()];
  }

  // ==========================================================================
  // 1. DỮ LIỆU DI SẢN: TRÁI BÓNG THI ĐẤU (1930–2026) & SÂN VẬN ĐỘNG BIỂU TƯỢNG
  // ==========================================================================
  const MATCH_BALLS = [
    {
      id: 'ball-2026', year: 2026, name: 'Adidas Trionda', brand: 'Adidas', tour: 'FIFA World Cup 2026 (Mỹ • Canada • Mexico)',
      panels: '4 múi hình học sâu ép nhiệt không đường chỉ + Connected Ball 500Hz', weight: '420–445g · Chu vi 68.5–69.5cm',
      finalMatch: 'Tây Ban Nha 1–0 (HP) Argentina — MetLife Stadium',
      img: 'assets/heritage/ball-2026.webp',
      story: 'Trái bóng chính thức FIFA World Cup 2026 mang tên "Trionda" (Ba Làn Sóng), tôn vinh 3 nước đồng chủ nhà Mỹ – Canada – Mexico với 3 gam màu xanh lam, đỏ và xanh lục cuộn xoáy.',
      detail: 'Adidas Trionda đánh dấu bước ngoặt kiến trúc khi rút gọn cấu trúc xuống còn 4 múi uốn lượn đối xứng ghép nhiệt hoàn toàn, tích hợp hệ thống cảm biến gắn thành bóng (side-mounted Connected Ball Tech 500Hz) hỗ trợ VAR và bắt việt vị bán tự động chuẩn xác từng mili-giây. Họa tiết lá phong Canada, đại bàng Mexico và ngôi sao Hoa Kỳ dập nổi vi mô giúp tăng độ bám trong mọi điều kiện thời tiết Bắc Mỹ — chứng nhân cho chức vô địch thế giới lần thứ 2 của Tây Ban Nha tại MetLife.'
    },
    {
      id: 'ball-2024', year: 2024, name: 'Adidas Fussballliebe', brand: 'Adidas', tour: 'UEFA EURO 2024 (Đức)',
      panels: '20 múi Precisionshell + Connected Ball Tech', weight: '430g · Vật liệu sinh học tái chế',
      finalMatch: 'Tây Ban Nha 2–1 Anh — Olympiastadion Berlin',
      img: 'assets/heritage/ball-2024.webp',
      story: '"Tình yêu bóng đá" — trang bị công nghệ cảm biến chạm bóng chính xác từng mili-giây hỗ trợ VAR, đồng hành cùng Tây Ban Nha đăng quang kỷ lục lần thứ 4.',
      detail: 'Fussballliebe là trái bóng EURO đầu tiên tích hợp Connected Ball Technology, truyền dữ liệu gia tốc theo thời gian thực để trọng tài xác định chính xác cả những tình huống chạm tay cực nhẹ. Vỏ bóng Precisionshell 20 múi có các rãnh vi khí động học được thử nghiệm trong hầm gió giúp giảm lực cản và tối ưu độ chuẩn khi sút xa — nơi Lamine Yamal vẽ siêu phẩm vào lưới Pháp ở bán kết.'
    },
    {
      id: 'ball-2022', year: 2022, name: 'Adidas Al Rihla', brand: 'Adidas', tour: 'FIFA World Cup 2022 (Qatar)',
      panels: '20 múi Speedshell + cảm biến IMU 500Hz', weight: '428g · Keo & mực gốc nước thân thiện môi trường',
      finalMatch: 'Argentina 3–3 Pháp (4–2 pen) — Lusail Iconic Stadium',
      img: 'assets/heritage/ball-2022.webp',
      story: '"Hành trình" trong tiếng Ả Rập — trái bóng bay nhanh nhất lịch sử World Cup và lần đầu tích hợp cảm biến bắt việt vị bán tự động (SAOT), khép lại bằng trận chung kết kinh điển Argentina – Pháp.',
      detail: 'Lấy cảm hứng từ kiến trúc, thuyền buồm truyền thống và quốc kỳ Qatar, Al Rihla (cùng phiên bản Al Hilm cho bán kết & chung kết) sở hữu lõi CTR-Core giúp giữ hơi và độ tròn tuyệt đối ở tốc độ cao. Cảm biến quán tính 500Hz treo chính giữa ruột bóng cho phép xác định thời điểm chạm chân cầu thủ chính xác đến từng phần nghìn giây.'
    },
    {
      id: 'ball-2020', year: 2021, name: 'Adidas Uniforia', brand: 'Adidas', tour: 'UEFA EURO 2020 (11 Quốc gia châu Âu)',
      panels: '6 múi ép nhiệt đồng bộ + họa tiết nét cọ neon', weight: '432g · Công nghệ Hi-White',
      finalMatch: 'Ý 1–1 Anh (3–2 pen) — Wembley Stadium',
      img: 'assets/heritage/ball-2020.webp',
      story: 'Biểu tượng cho sự đoàn kết (Unity) và thăng hoa (Euphoria) của kỳ EURO đặc biệt tổ chức xuyên lục địa, nơi tuyển Ý đăng quang tại Wembley.',
      detail: 'Uniforia in tọa độ GPS của toàn bộ 12 thành phố đăng cai ban đầu trên khắp châu Âu lên bề mặt bóng. Bề mặt dùng chung cấu trúc 6 múi ổn định từ Telstar 18 nhưng nâng cấp chất liệu mực Hi-White giúp cầu thủ quan sát bóng dễ dàng hơn dưới ánh đèn pha buổi tối.'
    },
    {
      id: 'ball-2018', year: 2018, name: 'Adidas Telstar 18', brand: 'Adidas', tour: 'FIFA World Cup 2018 (Nga)',
      panels: '6 múi pixel đen-trắng tích hợp chip NFC', weight: '435g · Chip NFC tương tác smartphone',
      finalMatch: 'Pháp 4–2 Croatia — Luzhniki Stadium Moscow',
      img: 'assets/heritage/ball-2018.webp',
      story: 'Tái hiện huyền thoại Telstar 1970 theo phong cách điểm ảnh hiện đại và là trái bóng World Cup đầu tiên gắn chip NFC tương tác.',
      detail: 'Telstar 18 dùng khung carcass hoàn toàn mới gồm 6 múi cắt liền khối không góc nhọn giúp bóng giữ áp suất ổn định suốt 90 phút. Bước vào vòng knock-out World Cup 2018, Adidas ra mắt phiên bản Telstar Mechta màu đỏ rực, đồng hành cùng Pháp giành ngôi sao thứ 2 và siêu phẩm vô-lê của Benjamin Pavard.'
    },
    {
      id: 'ball-2014', year: 2014, name: 'Adidas Brazuca', brand: 'Adidas', tour: 'FIFA World Cup 2014 (Brazil)',
      panels: '6 múi cánh đối xứng Polyurethane siêu ổn định', weight: '437g · Thử nghiệm 2,5 năm với 600+ cầu thủ',
      finalMatch: 'Đức 1–0 (HP) Argentina — Estádio do Maracanã',
      img: 'assets/heritage/ball-2014.webp',
      story: 'Được hơn 600 cầu thủ thử nghiệm suốt 2,5 năm trước giải, Brazuca được giới chuyên môn khen ngợi là trái bóng có quỹ đạo ổn định và dễ kiểm soát bậc nhất lịch sử World Cup.',
      detail: 'Tên gọi "Brazuca" được hơn 1 triệu CĐV Brazil bình chọn, mang ý nghĩa niềm tự hào văn hóa xứ Samba. Sau bài học từ Jabulani 2010, Adidas tăng chiều dài đường rãnh nối giữa 6 múi cánh chong chóng và bổ sung hàng nghìn hạt nhám nhỏ giúp bóng bám chân hơn và bay chuẩn xác ngay cả trong mưa lớn.'
    },
    {
      id: 'ball-2010', year: 2010, name: 'Adidas Jabulani', brand: 'Adidas', tour: 'FIFA World Cup 2010 (Nam Phi)',
      panels: '8 múi đúc 3D Grip-n-Groove', weight: '440g · Hình cầu đúc nhiệt 3D',
      finalMatch: 'Tây Ban Nha 1–0 (HP) Hà Lan — Soccer City Johannesburg',
      img: 'assets/heritage/ball-2010.webp',
      story: 'Trái bóng gây tranh cãi nhất lịch sử vì quỹ đạo bay "knuckleball" cực dị ở độ cao Nam Phi — nỗi ám ảnh của các thủ môn nhưng lại tạo nên những siêu phẩm để đời của Diego Forlán.',
      detail: 'Tên "Jabulani" trong tiếng Zulu nghĩa là "Ăn mừng", trang trí 11 màu sắc đại diện cho 11 cầu thủ, 11 ngôn ngữ chính thức và 11 bộ tộc Nam Phi. Vì quá tròn và ít đường rãnh ma sát kết hợp không khí loãng ở độ cao 1.700m tại Johannesburg, bóng thường đột ngột đổi hướng giữa không trung — nhưng Diego Forlán đã thuần hóa hoàn hảo để giành Quả Bóng Vàng World Cup 2010.'
    },
    {
      id: 'ball-2006', year: 2006, name: 'Adidas +Teamgeist', brand: 'Adidas', tour: 'FIFA World Cup 2006 (Đức)',
      panels: '14 múi cánh quạt ép nhiệt siêu tròn', weight: '441g · Giảm 60% điểm giao múi so với 32 múi',
      finalMatch: 'Ý 1–1 Pháp (5–3 pen) — Olympiastadion Berlin',
      img: 'assets/heritage/ball-2006.webp',
      story: 'Giảm từ 32 xuống còn 14 múi cong giúp bóng tròn gần như tuyệt đối; riêng trận chung kết Ý – Pháp sử dụng phiên bản mạ vàng +Teamgeist Berlin.',
      detail: '"+Teamgeist" (Tinh thần đồng đội) là cuộc cách mạng thiết kế phá vỡ cấu trúc 32 múi lục giác – ngũ giác tồn tại từ 1970. Lần đầu tiên trong lịch sử World Cup, mỗi trận đấu được in riêng tên 2 đội tuyển, tên SVĐ và ngày giờ thi đấu trực tiếp lên bề mặt trái bóng.'
    },
    {
      id: 'ball-2004', year: 2004, name: 'Adidas Roteiro', brand: 'Adidas', tour: 'UEFA EURO 2004 (Bồ Đào Nha)',
      panels: '32 múi ép nhiệt không đường chỉ đầu tiên', weight: '435g · Công nghệ Thermal Bonding đầu tiên',
      finalMatch: 'Hy Lạp 1–0 Bồ Đào Nha — Estádio da Luz Lisbon',
      img: 'assets/heritage/ball-2004.webp',
      story: 'Đặt tên theo cuốn hải trình của Vasco da Gama — trái bóng đầu tiên ứng dụng công nghệ ép nhiệt liền mạch không cần khâu chỉ, chứng kiến kỳ tích Hy Lạp vô địch.',
      detail: 'Bằng việc loại bỏ hoàn toàn đường chỉ khâu tay truyền thống, Roteiro chống thấm nước gần như 100%, không bị nặng lên khi thi đấu dưới mưa và giữ độ nảy đồng đều ở mọi góc tiếp xúc. Gam màu xanh bạc ánh kim gợi nhớ đại dương thời đại hàng hải Bồ Đào Nha.'
    },
    {
      id: 'ball-2002', year: 2002, name: 'Adidas Fevernova', brand: 'Adidas', tour: 'FIFA World Cup 2002 (Hàn Quốc & Nhật Bản)',
      panels: '32 múi họa tiết phi tiêu vàng-đỏ châu Á', weight: '438g · Lớp bọt syntactic foam 3 lớp',
      finalMatch: 'Brazil 2–0 Đức — Yokohama Stadium',
      img: 'assets/heritage/ball-2002.webp',
      story: 'Chấm dứt kỷ nguyên họa tiết Tango kéo dài 24 năm; nổi tiếng với quỹ đạo liệng khó đoán cùng những siêu phẩm sút phạt của Roberto Carlos, Beckham và Ronaldo R9.',
      detail: 'Fevernova lấy cảm hứng từ văn hóa phương Đông (vàng – đỏ – ngọn lửa – shuriken) và tích hợp lớp bọt tổng hợp chứa hàng triệu vi cầu khí giúp tăng vận tốc bóng sau cú sút lên rõ rệt. Ronaldinho từng dùng Fevernova vẽ đường cong đá phạt bất tử qua đầu thủ môn David Seaman ở tứ kết Anh – Brazil.'
    },
    {
      id: 'ball-1998', year: 1998, name: 'Adidas Tricolore', brand: 'Adidas', tour: 'FIFA World Cup 1998 (Pháp)',
      panels: '32 múi bọt tổng hợp in đa sắc đầu tiên', weight: '435g · Lớp bọt syntactic đầu tiên',
      finalMatch: 'Pháp 3–0 Brazil — Stade de France',
      img: 'assets/heritage/ball-1998.webp',
      story: 'Trái bóng đa màu đầu tiên tại World Cup, mang sắc lam-trắng-đỏ và chú gà trống Gô-loa, đồng hành cùng cú đúp đánh đầu của Zinédine Zidane tại Stade de France.',
      detail: 'Tricolore là trái bóng World Cup cuối cùng sử dụng họa tiết Tango kinh điển nhưng khoác lên diện mạo tam sắc quốc kỳ Pháp cùng biểu tượng chú gà trống ở các bộ ba tam giác. Lớp vỏ mới tăng độ đàn hồi rõ rệt, tạo nên một trong những kỳ World Cup có nhiều bàn thắng đẹp nhất thập niên 1990.'
    },
    {
      id: 'ball-1994', year: 1994, name: 'Adidas Questra', brand: 'Adidas', tour: 'FIFA World Cup 1994 (Mỹ)',
      panels: '32 múi bọc lớp bọt Polystyrene công nghệ không gian', weight: '430g · Lớp vỏ 5 tầng chống nước',
      finalMatch: 'Brazil 0–0 Ý (3–2 pen) — Rose Bowl Pasadena',
      img: 'assets/heritage/ball-1994.webp',
      story: 'Lấy cảm hứng từ cuộc chinh phục vũ trụ, nhẹ hơn, bay nhanh hơn và gắn liền với chiến tích vô địch lần thứ 4 của Brazil (Romário, Bebeto).',
      detail: 'Ra mắt nhân kỷ niệm 25 năm con người đặt chân lên Mặt Trăng (Apollo 11), Questra kết hợp họa tiết ngôi sao – hành tinh vào khung Tango. Lớp bọt polystyrene khiến bóng mềm chân hơn cho tiền đạo nhưng lại tăng tốc đột biến khi sút căng, khiến nhiều thủ môn hàng đầu gặp không ít thử thách.'
    },
    {
      id: 'ball-1986', year: 1986, name: 'Adidas Azteca', brand: 'Adidas', tour: 'FIFA World Cup 1986 (Mexico)',
      panels: '32 múi tổng hợp Polyurethane đầu tiên', weight: '435g · 100% da tổng hợp không thấm nước',
      finalMatch: 'Argentina 3–2 Tây Đức — Estadio Azteca',
      img: 'assets/heritage/ball-1986.webp',
      story: 'Trái bóng tổng hợp hoàn toàn đầu tiên trong lịch sử World Cup, mang họa tiết kiến trúc Aztec — chứng nhân của "Bàn tay của Chúa" và siêu phẩm thế kỷ của Diego Maradona.',
      detail: 'Azteca chấm dứt vĩnh viễn thời đại bóng da bò tự nhiên dễ hút nước và biến dạng ở World Cup. Các họa tiết hình học khắc trên 20 bộ ba lấy cảm hứng trực tiếp từ đền đài cổ đại của nền văn minh Aztec tại Mexico — và mãi mãi gắn liền với đỉnh cao sự nghiệp của huyền thoại Diego Maradona.'
    },
    {
      id: 'ball-1978', year: 1978, name: 'Adidas Tango Durlast', brand: 'Adidas', tour: 'FIFA World Cup 1978 (Argentina)',
      panels: '32 múi họa tiết 20 bộ ba tạo 12 vòng tròn', weight: '440g · Da thật phủ lớp bóng Durlast',
      finalMatch: 'Argentina 3–1 (HP) Hà Lan — Estadio Monumental',
      img: 'assets/heritage/ball-1978.webp',
      story: 'Khai sinh ngôn ngữ thiết kế "Tango" huyền thoại thống trị suốt hơn 20 năm các kỳ World Cup và EURO sau đó.',
      detail: 'Tango Durlast tạo nên ảo giác thị giác tuyệt mỹ gồm 12 vòng tròn đồng nhất bao quanh bề mặt bóng bằng cách in 20 họa tiết chữ Y lên 32 múi da thật. Thiết kế này mang tính biểu tượng sâu sắc đến mức Adidas duy trì khung họa tiết Tango qua liền 5 kỳ World Cup (1978–1998).'
    },
    {
      id: 'ball-1970', year: 1970, name: 'Adidas Telstar', brand: 'Adidas', tour: 'FIFA World Cup 1970 (Mexico)',
      panels: '32 múi (20 lục giác trắng + 12 ngũ giác đen)', weight: '435g · Khâu tay da bò cao cấp',
      finalMatch: 'Brazil 4–1 Ý — Estadio Azteca',
      img: 'assets/heritage/ball-1970.webp',
      story: 'Thiết kế đen-trắng kinh điển nhất lịch sử bóng đá, ra đời để khán giả truyền hình đen trắng toàn cầu dễ nhìn thấy quỹ đạo bóng cùng Pelé và Brazil vô địch lần 3.',
      detail: 'Được đặt tên theo vệ tinh viễn thông Telstar (Star of Television), đây là trái bóng World Cup đầu tiên do Adidas sản xuất chính thức. Sự tương phản giữa 12 ngũ giác đen và 20 lục giác trắng đã biến hình ảnh Telstar trở thành biểu tượng phổ quát nhất của môn thể thao vua trên toàn cầu suốt hơn nửa thế kỷ.'
    },
    {
      id: 'ball-1930', year: 1930, name: 'Tiento & T-Model', brand: 'Thủ công (Argentina & Uruguay)', tour: 'FIFA World Cup 1930 (Uruguay)',
      panels: '12 múi da khâu tay có dây buộc', weight: '430–450g · Ruột bóng bơm hơi thủ công',
      finalMatch: 'Uruguay 4–2 Argentina — Estadio Centenario',
      img: 'assets/heritage/ball-1930.webp',
      story: 'Kỳ World Cup đầu tiên chứng kiến trận chung kết lịch sử dùng 2 trái bóng khác nhau: hiệp 1 đá bóng Tiento của Argentina, hiệp 2 đổi sang T-Model của Uruguay giúp chủ nhà lội ngược dòng 4–2.',
      detail: 'Trước giờ bóng lăn trận Chung kết World Cup đầu tiên năm 1930, Argentina và Uruguay không thống nhất được trái bóng thi đấu nên FIFA quyết định tung đồng xu chia đôi 2 hiệp: Argentina dẫn 2–1 trong hiệp 1 với trái Tiento nhỏ gọn hơn, nhưng hiệp 2 Uruguay lội ngược dòng thắng 4–2 cùng trái T-Model lớn và nặng hơn.'
    }
  ];

  const ICONIC_STADIUMS = [
    {
      id: 'std-maracana', name: 'Estádio do Maracanã', city: 'Rio de Janeiro, Brazil', code: 'BRA', opened: 1950, renovated: '2013 (World Cup 2014)',
      capacity: '78.838 (kỷ lục 199.854 năm 1950)', homeTeams: 'Flamengo · Fluminense · ĐT Brazil', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-maracana.webp',
      finals: ['CK World Cup 1950 (Maracanaço — Uruguay 2–1 Brazil)', 'CK World Cup 2014 (Đức 1–0 HP Argentina)', 'CK Copa América 2019 & 2021', 'CK Copa Libertadores 2020 & 2023'],
      detail: 'Được xây dựng để đăng cai FIFA World Cup 1950, Maracanã từng là sân vận động lớn nhất hành tinh và là chứng nhân của bi kịch "Maracanaço" trước gần 200.000 khán giả. Nơi đây còn ghi dấu bàn thắng thứ 1.000 của Pelé (1969), HCV Olympic đầu tiên của Brazil (2016) và danh hiệu ĐTQG đầu tiên của Lionel Messi tại Copa América 2021.'
    },
    {
      id: 'std-wembley', name: 'Wembley Stadium', city: 'London, Anh', code: 'ENG', opened: 1923, renovated: '2007 (Xây mới mái vòm 133m)',
      capacity: '90.000', homeTeams: 'Đội tuyển Anh (The Three Lions)', pitchSize: '105m × 69m',
      img: 'assets/heritage/std-wembley.webp',
      finals: ['CK World Cup 1966 (Anh 4–2 Tây Đức)', 'CK EURO 1996 & EURO 2020', '8 trận CK Cúp C1/UCL (1963, 1968, 1971, 1978, 1992, 2011, 2013, 2024)', 'CK FA Cup hàng năm'],
      detail: 'Được Pelé tôn vinh là "Nhà thờ của bóng đá", Wembley giữ kỷ lục tổ chức tới 8 trận chung kết Cúp C1/Champions League. Từ hai tòa tháp đôi cổ điển năm 1923 đến vòm thép cao 133 mét mang tính biểu tượng ngày nay, Wembley luôn là thánh địa tối thượng của bóng đá Anh và châu Âu.'
    },
    {
      id: 'std-azteca', name: 'Estadio Azteca', city: 'Mexico City, Mexico', code: 'MEX', opened: 1966, renovated: '2025–2026 (World Cup 2026)',
      capacity: '87.523', homeTeams: 'Club América · ĐT Mexico', pitchSize: '105m × 68m · Độ cao 2.200m',
      img: 'assets/heritage/std-azteca.webp',
      finals: ['CK World Cup 1970 (Brazil 4–1 Ý — Pelé)', 'CK World Cup 1986 (Argentina 3–2 Tây Đức — Maradona)', 'Khai mạc World Cup 2026 (Sân đầu tiên đăng cai 3 kỳ WC)'],
      detail: 'Thánh địa duy nhất trên hành tinh đăng cai tới 3 kỳ FIFA World Cup (1970, 1986, 2026) và chứng kiến cả hai siêu huyền thoại Pelé lẫn Diego Maradona nâng cúp vàng thế giới. Nằm ở độ cao 2.200m so với mực nước biển, Azteca nổi tiếng với "Trận đấu thế kỷ" Ý 4–3 Tây Đức (1970) và siêu phẩm solo thế kỷ của Maradona (1986).'
    },
    {
      id: 'std-bernabeu', name: 'Estadio Santiago Bernabéu', city: 'Madrid, Tây Ban Nha', code: 'ESP', opened: 1947, renovated: '2024 (Mái vòm đóng mở & sân cỏ thu gọn)',
      capacity: '85.000', homeTeams: 'Real Madrid CF', pitchSize: '105m × 68m · Bảng LED 360°',
      img: 'assets/heritage/std-bernabeu.webp',
      finals: ['CK World Cup 1982 (Ý 3–1 Tây Đức)', 'CK EURO 1964 (Tây Ban Nha 2–1 Liên Xô)', '4 trận CK Cúp C1/UCL (1957, 1969, 1980, 2010)', 'CK Copa Libertadores 2018'],
      detail: 'Khánh thành ngày 14/12/1947 và mang tên vị chủ tịch huyền thoại Santiago Bernabéu, sân nhà của Real Madrid vừa hoàn tất đại tu trị giá hơn 1 tỷ euro với lớp vỏ thép tương lai, mái che đóng mở hoàn toàn, bảng điện tử 360 độ và hệ thống hầm bảo quản mặt cỏ tự động dưới lòng đất.'
    },
    {
      id: 'std-campnou', name: 'Spotify Camp Nou', city: 'Barcelona, Tây Ban Nha', code: 'ESP', opened: 1957, renovated: '2024–2026 (Dự án Espai Barça)',
      capacity: '105.000 (lớn nhất châu Âu)', homeTeams: 'FC Barcelona', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-campnou.webp',
      finals: ['CK Champions League 1999 (Man Utd lội ngược dòng 2–1 Bayern)', 'CK Cúp C1 1989 (AC Milan 4–0 Steaua)', 'CK Olympic 1992'],
      detail: 'Sân vận động có sức chứa lớn nhất châu Âu, nơi chứng kiến kỷ nguyên Tiki-Taka đỉnh cao của Pep Guardiola và Lionel Messi cùng hàng trăm màn trình diễn nghệ thuật. Đêm 26/5/1999 tại Camp Nou còn ghi dấu màn ngược dòng 2 bàn phút bù giờ vĩ đại nhất lịch sử Champions League của Manchester United.'
    },
    {
      id: 'std-sansiro', name: 'San Siro (Giuseppe Meazza)', city: 'Milan, Ý', code: 'ITA', opened: 1926, renovated: '1990 (Tháp xoắn ốc biểu tượng)',
      capacity: '75.817', homeTeams: 'AC Milan · Inter Milan', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-sansiro.webp',
      finals: ['4 trận CK Cúp C1/UCL (1965, 1970, 2001, 2016)', 'Khai mạc World Cup 1990', 'Thánh địa chung của AC Milan & Inter Milan'],
      detail: 'Được mệnh danh là "La Scala của bóng đá thế giới", San Siro nổi bật với 11 tòa tháp bê tông xoắn ốc cùng giàn mái đỏ rực đặc trưng. Đây là sân vận động duy nhất từng là mái nhà chung của hai CLB cùng đoạt tổng cộng 10 chiếc cúp C1/Champions League.'
    },
    {
      id: 'std-oldtrafford', name: 'Old Trafford ("Nhà hát của những giấc mơ")', city: 'Manchester, Anh', code: 'ENG', opened: 1910, renovated: '2006',
      capacity: '74.310', homeTeams: 'Manchester United', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-oldtrafford.webp',
      finals: ['CK Champions League 2003 (AC Milan – Juventus)', 'Bán kết World Cup 1966 & EURO 1996', 'Thánh địa của Manchester United suốt hơn 115 năm'],
      detail: 'Biệt danh "Nhà hát của những giấc mơ" do huyền thoại Sir Bobby Charlton đặt tên. Khán đài Stretford End và bức tượng Bộ Ba Thánh Thần (Best – Law – Charlton) cùng tượng Sir Alex Ferguson tạo nên không gian di sản hàng đầu bóng đá Anh.'
    },
    {
      id: 'std-anfield', name: 'Anfield', city: 'Liverpool, Anh', code: 'ENG', opened: 1884, renovated: '2024 (Khán đài Anfield Road mới)',
      capacity: '61.276', homeTeams: 'Liverpool FC', pitchSize: '101m × 68m',
      img: 'assets/heritage/std-anfield.webp',
      finals: ['Đêm ngược dòng lịch sử Liverpool 4–0 Barcelona (2019)', 'EURO 1996', 'Khán đài The Kop & bản thánh ca You\'ll Never Walk Alone'],
      detail: 'Với tấm biển "This Is Anfield" nổi tiếng trong đường hầm và khán đài The Kop cuồng nhiệt, Anfield là pháo đài châu Âu khét tiếng bậc nhất thế giới, nơi âm vang "You\'ll Never Walk Alone" từng làm chùn bước mọi gã khổng lồ lục địa.'
    },
    {
      id: 'std-allianz', name: 'Allianz Arena', city: 'Munich, Đức', code: 'GER', opened: 2005, renovated: '2024 (EURO 2024)',
      capacity: '75.024', homeTeams: 'FC Bayern Munich', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-allianz.webp',
      finals: ['CK Champions League 2012 & 2025', 'Khai mạc World Cup 2006 & EURO 2024', 'Kiến trúc đổi màu mặt ngoài độc nhất thế giới'],
      detail: 'Được bao phủ bởi 2.760 tấm đệm khí ETFE phát sáng đổi màu đỏ rực mỗi khi Bayern Munich ra sân và trắng sáng khi ĐT Đức thi đấu, Allianz Arena là kiệt tác kiến trúc hiện đại của bộ đôi Herzog & de Meuron.'
    },
    {
      id: 'std-dortmund', name: 'Signal Iduna Park (Westfalenstadion)', city: 'Dortmund, Đức', code: 'GER', opened: 1974, renovated: '2006',
      capacity: '81.365 (lớn nhất nước Đức)', homeTeams: 'Borussia Dortmund', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-dortmund.webp',
      finals: ['CK UEFA Cup 2001 (Liverpool 5–4 Alavés)', 'Bán kết World Cup 2006 & EURO 2024', 'Bức tường Vàng (Die Gelbe Wand) sức chứa 25.000 chỗ đứng'],
      detail: 'Khán đài phía Nam Südtribüne ("Bức tường Vàng" — Die Gelbe Wand) là khán đài đứng lớn nhất châu Âu với gần 25.000 CĐV áo vàng-đen tạo nên bầu không khí cuồng nhiệt hàng đầu thế giới mỗi cuối tuần Bundesliga.'
    },
    {
      id: 'std-sdf', name: 'Stade de France', city: 'Saint-Denis (Paris), Pháp', code: 'FRA', opened: 1998, renovated: '2024 (Olympic Paris 2024)',
      capacity: '81.338', homeTeams: 'Đội tuyển Pháp (Les Bleus)', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-sdf.webp',
      finals: ['CK World Cup 1998 (Pháp 3–0 Brazil)', 'CK EURO 2016 (Bồ Đào Nha 1–0 Pháp)', '3 trận CK Champions League (2000, 2006, 2022)'],
      detail: 'Khánh thành ngay trước World Cup 1998 với mái vòm elip treo lơ lửng độc đáo, Stade de France là chứng nhân cho đêm đăng quang World Cup đầu tiên của Les Bleus (cú đúp đánh đầu của Zidane) và từng tổ chức cả 3 trận chung kết Champions League lẫn Olympic Paris 2024.'
    },
    {
      id: 'std-olimpico', name: 'Stadio Olimpico', city: 'Rome, Ý', code: 'ITA', opened: 1953, renovated: '1990 (World Cup Italia \'90)',
      capacity: '70.634', homeTeams: 'AS Roma · SS Lazio', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-olimpico.webp',
      finals: ['CK World Cup 1990 (Tây Đức 1–0 Argentina)', 'CK EURO 1968 & 1980', '4 trận CK Cúp C1/UCL (1977, 1984, 1996, 2009)'],
      detail: 'Tọa lạc trong quần thể thể thao Foro Italico lịch sử, Stadio Olimpico là sân đấu hiếm hoi từng đăng cai cả Chung kết World Cup, hai trận Chung kết EURO, Olympic 1960 và 4 trận Chung kết Cúp C1/Champions League.'
    },
    {
      id: 'std-lusail', name: 'Lusail Iconic Stadium', city: 'Lusail, Qatar', code: 'QAT', opened: 2021, renovated: 'Mới xây 2021',
      capacity: '88.966 (lớn nhất Trung Đông)', homeTeams: 'Đội tuyển Qatar (các trận lớn)', pitchSize: '105m × 68m · Điều hòa làm mát',
      img: 'assets/heritage/std-lusail.webp',
      finals: ['CK World Cup 2022 kinh điển (Argentina 3–3 Pháp, Pen 4–2)', 'CK AFC Asian Cup 2023 (Qatar 3–1 Jordan)'],
      detail: 'Thiết kế mô phỏng chiếc bát vàng thủ công truyền thống vùng Ả Rập cùng hoa văn đèn lồng Fanar, Lusail mãi mãi đi vào lịch sử bóng đá thế giới nhờ trận chung kết World Cup 2022 kịch tính bậc nhất lịch sử giữa Messi và Mbappé.'
    },
    {
      id: 'std-metlife', name: 'MetLife Stadium', city: 'New York / New Jersey, Mỹ', code: 'USA', opened: 2010, renovated: '2025–2026 (World Cup 2026)',
      capacity: '82.500', homeTeams: 'Sân tổ chức các đại sự kiện FIFA tại Mỹ', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-metlife.webp',
      finals: ['CK FIFA World Cup 2026 (Tây Ban Nha 1–0 HP Argentina)', 'CK Copa América Centenario 2016', 'CK FIFA Club World Cup 2025'],
      detail: 'Tâm điểm của bóng đá thế giới năm 2025–2026 khi đăng cai liên tiếp cả Chung kết FIFA Club World Cup 2025 lẫn Chung kết FIFA World Cup 2026 — nơi Tây Ban Nha đánh bại ĐKVĐ Argentina 1–0 trong hiệp phụ để khắc ngôi sao thứ 2 lên ngực áo.'
    },
    {
      id: 'std-bombonera', name: 'La Bombonera (Alberto J. Armando)', city: 'Buenos Aires, Argentina', code: 'ARG', opened: 1940, renovated: '1996',
      capacity: '54.000', homeTeams: 'Boca Juniors', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-bombonera.webp',
      finals: ['11 trận CK Copa Libertadores của Boca Juniors', 'Nổi tiếng với khán đài dựng đứng rung chuyển theo nhịp nhảy CĐV'],
      detail: 'Có kiến trúc hình chữ D độc nhất vô nhị do diện tích đất chật hẹp, khán đài 3 tầng dựng gần như thẳng đứng khiến sân bóng thực sự rung nhịp ("La Bombonera không rung, nó đập như trái tim") mỗi khi 54.000 CĐV Boca Juniors đồng thanh hò reo.'
    },
    {
      id: 'std-monumental', name: 'Estadio Más Monumental', city: 'Buenos Aires, Argentina', code: 'ARG', opened: 1938, renovated: '2023–2024 (Mở rộng 84.567 chỗ)',
      capacity: '84.567 (lớn nhất Nam Mỹ)', homeTeams: 'River Plate · ĐT Argentina', pitchSize: '105m × 70m',
      img: 'assets/heritage/std-monumental.webp',
      finals: ['CK World Cup 1978 (Argentina 3–1 Hà Lan)', 'CK Copa América 1987 & 2011', 'CK Copa Libertadores 2024'],
      detail: 'Sau đợt cải tạo hạ thấp mặt sân và mở rộng khán đài sát đường biên năm 2023–2024, Más Monumental vượt qua Maracanã trở thành sân vận động có sức chứa lớn nhất Nam Mỹ và là pháo đài bất khả xâm phạm của ĐT Argentina.'
    },
    {
      id: 'std-cruyff', name: 'Johan Cruyff ArenA', city: 'Amsterdam, Hà Lan', code: 'NED', opened: 1996, renovated: '2018 (Đổi tên vinh danh Johan Cruyff)',
      capacity: '55.865', homeTeams: 'AFC Ajax · ĐT Hà Lan', pitchSize: '105m × 68m · Mái che trượt',
      img: 'assets/heritage/std-cruyff.webp',
      finals: ['CK Champions League 1998 (Real Madrid 1–0 Juventus)', 'CK Europa League 2013 (Chelsea 2–1 Benfica)', 'Bán kết EURO 2000'],
      detail: 'Sân vận động đầu tiên tại châu Âu sở hữu mái che trượt hoàn toàn và chạy trên mặt đường cao tốc xuyên qua gầm sân, từ năm 2018 chính thức mang tên huyền thoại bất tử Johan Cruyff.'
    },
    {
      id: 'std-mydinh', name: 'Sân vận động Quốc gia Mỹ Đình', city: 'Hà Nội, Việt Nam', code: 'VIE', opened: 2003, renovated: '2022 (SEA Games 31)',
      capacity: '40.192', homeTeams: 'Đội tuyển Việt Nam (Những Chiến Binh Sao Vàng)', pitchSize: '105m × 68m',
      img: 'assets/heritage/std-mydinh.webp',
      finals: ['CK AFF Cup 2008 (cú đánh đầu phút 90+4 của Lê Công Vinh)', 'CK AFF Cup 2018 (Việt Nam 1–0 Malaysia)', 'SEA Games 22 (2003) & SEA Games 31 (2022)', 'Vòng bảng & Tứ kết Asian Cup 2007'],
      detail: 'Thánh địa của bóng đá Việt Nam, khánh thành năm 2003 với kiến trúc mái vòm cánh cung hai khán đài A–B đặc trưng. Mỹ Đình là nơi lưu giữ hai đêm không ngủ vĩ đại nhất lịch sử bóng đá nước nhà: chung kết AFF Cup 2008, AFF Cup 2018 và chiến thắng 3–1 trước Trung Quốc ngày mùng 1 Tết 2022.'
    }
  ];

  window.HERITAGE_BALLS = MATCH_BALLS;
  if (!Array.isArray(window.HERITAGE_STADIUMS) || !window.HERITAGE_STADIUMS.length) {
    window.HERITAGE_STADIUMS = ICONIC_STADIUMS;
  }

  // Render chuyên mục Trái Bóng Thi Đấu (1930–2026) tại #matchBallsApp (?view=match-balls)
  const galSubTabs = document.getElementById('gallerySubTabs');
  const galKitsWrap = document.getElementById('galleryKitsWrap');
  const galBallsWrap = document.getElementById('matchBallsApp') || document.getElementById('galleryBallsWrap');
  const galStadiumsWrap = document.getElementById('galleryStadiumsWrap');

  let curHeritageTab = 'kits'; // 'kits' | 'balls' | 'stadiums'
  let ballQuery = '';
  let stdQuery = '';

  // Modal chi tiết Trái Bóng & Sân Vận Động (có nút ‹ › chuyển nhanh)
  const hrModal = document.createElement('div');
  hrModal.className = 'modal-backdrop hidden';
  hrModal.id = 'heritageDetailModal';
  hrModal.innerHTML = `<div class="modal-panel hr-detail-modal"><div id="hrDmBody"></div></div>`;
  document.body.appendChild(hrModal);

  let stepHeritage = null;
  document.addEventListener('keydown', e => {
    if (hrModal.classList.contains('hidden') || !gsModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') return closeHrModal();
    if (!stepHeritage) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    stepHeritage(e.key === 'ArrowLeft' ? -1 : 1);
  });

  function showHeritage(labels, index, step, title) {
    stepHeritage = labels.length > 1 ? step : null;
    window.updatePlayerNav(hrModal, labels, index, step, title);
    hrModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeHrModal() {
    stepHeritage = null;
    hrModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  hrModal.addEventListener('click', (e) => {
    if (e.target === hrModal) closeHrModal();
  });

  function openBallDetail(idx, list = MATCH_BALLS) {
    if (!list.length) return;
    const i = ((idx % list.length) + list.length) % list.length;
    const b = list[i];
    const body = hrModal.querySelector('#hrDmBody');
    body.innerHTML = `
      <div class="hr-dm-grid">
        <div class="hr-dm-media ball">
          <img loading="lazy" src="${esc(b.img)}" alt="${esc(b.name)}" />
        </div>
        <div>
          <span class="eyebrow">⚽ TRÁI BÓNG THI ĐẤU CHÍNH THỨC • ${b.year}</span>
          <h2 style="font-family:var(--font-display);font-size:1.75rem;margin:4px 0 6px;">${esc(b.name)}</h2>
          <div class="hr-meta" style="margin-bottom:10px;">🏆 ${esc(b.tour)}</div>
          <div class="hr-dm-specs">
            <div class="hr-dm-spec-box"><small>Hãng sản xuất</small><strong>${esc(b.brand)}</strong></div>
            <div class="hr-dm-spec-box"><small>Cấu trúc múi &amp; Công nghệ</small><strong>${esc(b.panels)}</strong></div>
            <div class="hr-dm-spec-box"><small>Thông số tiêu chuẩn FIFA</small><strong>${esc(b.weight || '420–445g')}</strong></div>
            <div class="hr-dm-spec-box"><small>Trận chung kết gắn liền</small><strong>${esc(b.finalMatch || b.tour)}</strong></div>
          </div>
          <p class="hr-dm-story"><strong>📌 Dấu ấn lịch sử:</strong> ${esc(b.story)}</p>
          <p class="hr-dm-story"><strong>🔬 Công nghệ &amp; Câu chuyện chi tiết:</strong> ${esc(b.detail || b.story)}</p>
        </div>
      </div>`;
    showHeritage(list.map(item => item.year + ' · ' + item.name), i,
      delta => openBallDetail(i + delta, list), 'Trái bóng');
  }

  function openStadiumDetail(idx, list = ICONIC_STADIUMS) {
    if (!list.length) return;
    const i = ((idx % list.length) + list.length) % list.length;
    const s = list[i];
    const body = hrModal.querySelector('#hrDmBody');
    body.innerHTML = `
      <div class="hr-dm-grid">
        <div class="hr-dm-media std">
          <img loading="lazy" src="${esc(s.img)}" alt="${esc(s.name)}" />
        </div>
        <div>
          <span class="eyebrow">🏟 SÂN VẬN ĐỘNG BIỂU TƯỢNG • KHÁNH THÀNH ${s.opened}</span>
          <h2 style="font-family:var(--font-display);font-size:1.65rem;margin:4px 0 6px;">${esc(s.name)}</h2>
          <div class="hr-meta" style="margin-bottom:10px;"><img loading="lazy" class="lg-flag" src="assets/fifa/flags/${esc(s.code)}.webp" alt="" /> ${esc(s.city)}</div>
          <div class="hr-dm-specs">
            <div class="hr-dm-spec-box"><small>Sức chứa chính thức</small><strong>${esc(s.capacity)}</strong></div>
            <div class="hr-dm-spec-box"><small>Đội bóng chủ nhà</small><strong>${esc(s.homeTeams || '—')}</strong></div>
            <div class="hr-dm-spec-box"><small>Cải tạo / Nâng cấp gần nhất</small><strong>${esc(s.renovated || String(s.opened))}</strong></div>
            <div class="hr-dm-spec-box"><small>Mặt sân &amp; Quy mô</small><strong>${esc(s.pitchSize || '105m × 68m')}</strong></div>
          </div>
          <p class="hr-dm-story"><strong>📖 Kiến trúc &amp; Di sản lịch sử:</strong> ${esc(s.detail || '')}</p>
          <div>
            <strong style="font-size:0.84rem;">🏆 Các trận chung kết &amp; sự kiện bất tử:</strong>
            <ul class="hr-finals" style="margin-top:6px;">
              ${s.finals.map((f) => `<li>🏆 ${esc(f)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>`;
    showHeritage(list.map(item => item.opened + ' · ' + item.name), i,
      delta => openStadiumDetail(i + delta, list), 'Sân vận động');
  }

  function renderBallsPanel() {
    if (!galBallsWrap) return;
    const q = norm(ballQuery);
    const list = MATCH_BALLS.filter((b) => !q || norm(`${b.name} ${b.year} ${b.tour} ${b.brand} ${b.story}`).includes(q));
    galBallsWrap.innerHTML = `
      <div class="section-intro">
        <h2>Lịch Sử Trái Bóng Thi Đấu Chính Thức (1930 – 2026)</h2>
        <p>Từ trái bóng da khâu tay Tiento 1930, Telstar 1970, Jabulani 2010 đến Al Rihla 2022, Fussballliebe 2024 &amp; Adidas Trionda 2026. Ấn vào từng trái bóng để xem thông số công nghệ và lịch sử.</p>
      </div>
      <div class="hc-toolbar">
        <div class="muted" style="font-size:0.84rem;font-weight:700;">Hiển thị ${list.length}/${MATCH_BALLS.length} mẫu bóng thi đấu biểu tượng</div>
        <div class="search-box" style="max-width:320px;">
          <input type="text" id="hrBallSearch" value="${esc(ballQuery)}" placeholder="Tìm Trionda, Telstar, Jabulani, 2026..." autocomplete="off" />
        </div>
      </div>
      <div class="hr-grid">
        ${list.map((b) => {
          const origIdx = MATCH_BALLS.indexOf(b);
          return `
          <article class="hr-card" data-open-ball="${origIdx}">
            <div class="hr-img-box ball">
              <span class="hr-yr-pill">${b.year}</span>
              <img src="${esc(b.img)}" alt="${esc(b.name)}" loading="lazy" />
            </div>
            <div class="hr-body">
              <div class="hr-meta">${esc(b.tour)}</div>
              <h4>${esc(b.name)}</h4>
              <div class="hr-spec"><strong>${esc(b.brand)}</strong> · ${esc(b.panels)}</div>
              <p>${esc(b.story)}</p>
              <div class="hr-card-cta">Xem chi tiết công nghệ &amp; lịch sử →</div>
            </div>
          </article>`;
        }).join('')}
      </div>`;
    const inp = galBallsWrap.querySelector('#hrBallSearch');
    if (inp) inp.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      ballQuery = e.target.value;
      renderBallsPanel();
      const n = galBallsWrap.querySelector('#hrBallSearch');
      if (n) { n.focus(); n.setSelectionRange(pos, pos); }
    });
    galBallsWrap.querySelectorAll('[data-open-ball]').forEach((el) => {
      el.addEventListener('click', () => openBallDetail(list.indexOf(MATCH_BALLS[Number(el.dataset.openBall)]), list));
    });
  }

  function renderStadiumsPanel() {
    if (!galStadiumsWrap) return;
    const q = norm(stdQuery);
    const list = ICONIC_STADIUMS.filter((s) => !q || norm(`${s.name} ${s.city} ${s.code} ${s.opened} ${s.finals.join(' ')}`).includes(q));
    galStadiumsWrap.innerHTML = `
      <div class="hr-toolbar">
        <div>
          <h3>🏟 Các Sân Vận Động Biểu Tượng Của Bóng Đá Thế Giới (${ICONIC_STADIUMS.length} Thánh Địa)</h3>
          <p class="muted">Thông tin sức chứa, năm khánh thành, kiến trúc và những trận chung kết kinh điển. Bấm vào từng SVĐ để xem hồ sơ chi tiết!</p>
        </div>
        <div class="search-box" style="max-width:320px;">
          <span class="search-icon">🔍</span>
          <input type="text" id="hrStdSearch" value="${esc(stdQuery)}" placeholder="Tìm Maracanã, Bernabéu, Wembley, Mỹ Đình..." autocomplete="off" />
        </div>
      </div>
      <div class="hr-grid">
        ${list.map((s) => {
          const origIdx = ICONIC_STADIUMS.indexOf(s);
          return `
          <article class="hr-card stadium" data-open-std="${origIdx}">
            <div class="hr-img-box std">
              <span class="hr-yr-pill">Khánh thành ${s.opened}</span>
              <img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy" />
            </div>
            <div class="hr-body">
              <div class="hr-meta"><img loading="lazy" class="lg-flag" src="assets/fifa/flags/${esc(s.code)}.webp" alt="" /> ${esc(s.city)}</div>
              <h4>${esc(s.name)}</h4>
              <div class="hr-spec">👥 Sức chứa: <strong>${esc(s.capacity)}</strong></div>
              <ul class="hr-finals">
                ${s.finals.slice(0, 3).map((f) => `<li>🏆 ${esc(f)}</li>`).join('')}
              </ul>
              <div class="hr-card-cta">Xem chi tiết kiến trúc &amp; lịch sử ›</div>
            </div>
          </article>`;
        }).join('')}
      </div>`;
    const inp = galStadiumsWrap.querySelector('#hrStdSearch');
    if (inp) inp.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      stdQuery = e.target.value;
      renderStadiumsPanel();
      const n = galStadiumsWrap.querySelector('#hrStdSearch');
      if (n) { n.focus(); n.setSelectionRange(pos, pos); }
    });
    galStadiumsWrap.querySelectorAll('[data-open-std]').forEach((el) => {
      el.addEventListener('click', () => openStadiumDetail(list.indexOf(ICONIC_STADIUMS[Number(el.dataset.openStd)]), list));
    });
  }

  function setHeritageSubTab(tab) {
    curHeritageTab = tab;
    if (galSubTabs) {
      galSubTabs.querySelectorAll('[data-htab]').forEach((b) => b.classList.toggle('active', b.dataset.htab === tab));
    }
    if (galKitsWrap) galKitsWrap.classList.toggle('hidden', tab !== 'kits');
    if (galBallsWrap && galBallsWrap.id !== 'matchBallsApp') {
      galBallsWrap.classList.toggle('hidden', tab !== 'balls');
      if (tab === 'balls') renderBallsPanel();
    }
    if (galStadiumsWrap) {
      galStadiumsWrap.classList.toggle('hidden', tab !== 'stadiums');
      if (tab === 'stadiums') renderStadiumsPanel();
    }
  }

  const matchBallsSection = document.getElementById('view-match-balls');
  let matchBallsRendered = false;
  function ensureMatchBallsRendered() {
    const wrap = document.getElementById('matchBallsApp');
    if (!wrap) return;
    wrap.classList.remove('hidden');
    if (!matchBallsRendered || !wrap.children.length) {
      matchBallsRendered = true;
      renderBallsPanel();
    }
  }
  window.__renderMatchBallsPage = ensureMatchBallsRendered;
  if (matchBallsSection) {
    if (matchBallsSection.classList.contains('active')) ensureMatchBallsRendered();
    new MutationObserver(() => {
      if (matchBallsSection.classList.contains('active')) ensureMatchBallsRendered();
    }).observe(matchBallsSection, { attributes: true, attributeFilter: ['class'] });
  }

  window.addEventListener('fh:db-sync', () => {
    if (matchBallsRendered || curHeritageTab === 'balls') renderBallsPanel();
    else if (curHeritageTab === 'stadiums') renderStadiumsPanel();
  });
  window.__setHeritageSubTab = setHeritageSubTab;
  window.__openBallDetailById = (ballId, { standalone = false } = {}) => {
    const idx = MATCH_BALLS.findIndex((b) => b.id === ballId);
    if (idx >= 0) openBallDetail(idx, standalone ? [MATCH_BALLS[idx]] : MATCH_BALLS);
  };
  if (typeof window.__openStadiumDetailById !== 'function') {
    window.__openStadiumDetailById = (stdId, { standalone = false } = {}) => {
      const idx = ICONIC_STADIUMS.findIndex((s) => s.id === stdId);
      if (idx >= 0) openStadiumDetail(idx, standalone ? [ICONIC_STADIUMS[idx]] : ICONIC_STADIUMS);
    };
  }

  function scrollToTargetEl(elOrSel, offset) {
    const pad = typeof offset === 'number' ? offset : 92;
    const go = () => {
      const el = typeof elOrSel === 'string' ? document.querySelector(elOrSel) : elOrSel;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - pad;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    requestAnimationFrame(() => setTimeout(go, 40));
  }

  function jumpToGallerySubSection(subTab, opts) {
    const o = opts || {};
    if (subTab === 'kits' || subTab === 'gallery') {
      window.__kitRouter?.go('gallery', { collection: o.collection || 'nations' });
      scrollToTargetEl('#galleryGrid', 96);
      return;
    }
    if (subTab === 'stadiums') {
      const targetStd = typeof o.openStdIdx === 'number' ? ICONIC_STADIUMS[o.openStdIdx] : null;
      window.__kitRouter.go('stadiums', targetStd ? { id: targetStd.id } : {});
      if (targetStd) setTimeout(() => window.__openStadiumDetailById?.(targetStd.id), 80);
      return;
    }
    if (o.ballQuery !== undefined) ballQuery = o.ballQuery;
    ensureMatchBallsRendered();
    if (o.ballQuery !== undefined) renderBallsPanel();
    window.__kitRouter.go('match-balls', {});
    if (typeof o.openBallIdx === 'number') setTimeout(() => openBallDetail(o.openBallIdx), 100);
  }

  function highlightMatchingText(containerSel, needle) {
    if (!needle) return;
    const q = norm(needle);
    setTimeout(() => {
      const root = document.querySelector(containerSel);
      if (!root) return;
      const targets = root.querySelectorAll('tr, .ea-card, .aw-card, .card, article, li');
      for (const el of targets) {
        if (norm(el.textContent || '').includes(q)) {
          scrollToTargetEl(el, 110);
          el.style.outline = '2px solid var(--gold, #f5c451)';
          el.style.outlineOffset = '2px';
          setTimeout(() => { el.style.outline = ''; el.style.outlineOffset = ''; }, 2200);
          return;
        }
      }
      scrollToTargetEl(root, 88);
    }, 140);
  }

  if (galSubTabs) {
    const initial = window.__kitRouter.getParams().get('view');
    if (['balls', 'stadiums'].includes(initial)) setHeritageSubTab(initial);
    if (location.protocol === 'file:') {
      galSubTabs.querySelectorAll('[data-htab]').forEach(a => a.href = '#' + a.getAttribute('href'));
    }
    galSubTabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-htab]');
      if (!b || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      window.__kitRouter.heritage(b.dataset.htab);
    });
  }

  // ==========================================================================
  // 2. THANH TÌM KIẾM TOÀN CỤC (GLOBAL SEARCH / CTRL + K)
  // ==========================================================================
  const gsModal = document.createElement('div');
  gsModal.className = 'modal-backdrop hidden';
  gsModal.id = 'globalSearchModal';
  gsModal.innerHTML = `
    <div class="modal-panel gs-modal">
      <div class="gs-input-bar">
        <span class="gs-icon">🔍</span>
        <input type="text" id="gsInput" placeholder="Tìm nhanh toàn web: Zidane, Brazil 2002, World Cup 2018, Premier League, Jabulani, Wembley..." autocomplete="off" />
        <button type="button" class="gs-kbd" id="gsCloseBtn" aria-label="Đóng tìm kiếm">✕</button>
      </div>
      <div class="gs-results" id="gsResults"></div>
      <div class="gs-foot">
        <span>↑↓ Di chuyển · Enter để mở nhanh · Phím tắt <strong>Ctrl + F</strong></span>
        <span>Tìm xuyên suốt ${window.__FH_ALL_KITS.length.toLocaleString("vi-VN")} áo · 285 Cầu thủ · 169 kỳ giải · 111 BXH · 16 bóng · 18 sân</span>
      </div>
    </div>`;
  document.body.appendChild(gsModal);

  const gsInput = gsModal.querySelector('#gsInput');
  const gsResults = gsModal.querySelector('#gsResults');
  let gsItems = [];
  let gsActiveIdx = 0;

  function openGlobalSearch() {
    gsModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    gsInput.value = '';
    runGlobalSearch('');
    setTimeout(() => gsInput.focus(), 30);
  }
  function closeGlobalSearch() {
    gsModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function runGlobalSearch(raw) {
    const q = norm(raw);
    const out = [];

    if (!q) {
      // Gợi ý nhanh khi chưa gõ — trỏ thẳng tới đúng vị trí từng mục
      out.push(
        { cat: 'Gợi ý nhanh', icon: '⭐', title: 'Zinédine Zidane', sub: 'Huyền thoại Pháp · Quả Bóng Vàng 1998 · #10', run: () => window.__kitRouter?.go('legends', { id: 'zidane' }) },
        { cat: 'Gợi ý nhanh', icon: '👔', title: 'Sir Alex Ferguson & Pep Guardiola — Ngôi Đền HLV Vĩ Đại', sub: '38 HLV giàu thành tích nhất lịch sử & Bàn cân So sánh HLV vs HLV', run: () => window.__kitRouter?.go('managers', {}) },
        { cat: 'Gợi ý nhanh', icon: '👕', title: 'Brazil 2002 — World Cup Hàn-Nhật', sub: 'Áo đấu vô địch thế giới lần thứ 5 · Nike', run: () => { const k = getAllKitsSafe().find((x) => /brazil|bra/i.test(x.countryId) && x.year === 2002); window.__kitRouter?.go('gallery', {}, true); if (k && window.__openKitModalById) setTimeout(() => window.__openKitModalById(k.id), 60); } },
        { cat: 'Gợi ý nhanh', icon: '🗺', title: 'FIFA World Cup 2018 (Nga)', sub: 'Xem trọn bộ Vòng bảng, Bracket & Đội hình tiêu biểu', run: () => { window.__kitRouter?.go('wc-archive', {}); setTimeout(() => { document.querySelector('[data-wc-key="2018"]')?.click(); scrollToTargetEl('#wcArchiveApp', 88); }, 80); } },
        { cat: 'Gợi ý nhanh', icon: '⚽', title: 'Lịch sử Trái Bóng Thi Đấu (1930–2026)', sub: 'Telstar 1970, Jabulani 2010, Al Rihla 2022, Trionda 2026...', run: () => jumpToGallerySubSection('balls', { ballQuery: '' }) },
        { cat: 'Gợi ý nhanh', icon: '🏟', title: '18 Sân Vận Động Biểu Tượng Thế Giới', sub: 'Maracanã, Wembley, Azteca, Bernabéu, Mỹ Đình...', run: () => jumpToGallerySubSection('stadiums', { stdQuery: '' }) },
        { cat: 'Gợi ý nhanh', icon: '🎯', title: 'Vua Phá Lưới, Kiến Tạo & Kỷ Lục Lịch Sử (Live 26/27)', sub: '15 giải ĐTQG/CLB & 13 Bảng Kỷ Lục mọi thời đại', run: () => window.__kitRouter?.go('stats', {}) }
      );
    } else {
      const qTokens = q.split(/\s+/).filter(Boolean);

      // 0) Lối tắt trực tiếp tới các Chuyên mục / Vị trí cụ thể trên web
      const SECTION_SHORTCUTS = [
        { kw: 'lich su trai bong thi dau ball 1930 2026 trionda', cat: 'Chuyên mục Trang Chủ', icon: '⚽', title: 'Lịch sử 16 Trái Bóng Thi Đấu (1930–2026)', sub: 'Cuộn thẳng tới mục Trái Bóng trên Trang Chủ', run: () => jumpToGallerySubSection('balls', { ballQuery: '' }) },
        { kw: 'san van dong svd bieu tuong stadium thanh dia', cat: 'Chuyên mục Trang Chủ', icon: '🏟', title: '18 Sân Vận Động Biểu Tượng Thế Giới', sub: 'Cuộn thẳng tới mục Sân Vận Động trên Trang Chủ', run: () => jumpToGallerySubSection('stadiums', { stdQuery: '' }) },
        { kw: 'ngay nay nam xua on this day hom nay su kien', cat: 'Chuyên mục', icon: '📆', title: 'Ngày Này Năm Xưa — Sự kiện lịch sử hôm nay', sub: 'Mở trang Ngày Này Năm Xưa với lịch sử bóng đá theo ngày', run: () => window.__kitRouter?.go('on-this-day', {}) },
        { kw: 'ban do bong da club map atlas the gioi viet nam tinh thanh', cat: 'Chuyên mục', icon: '🗺️', title: 'Bản Đồ Bóng Đá Thế Giới & CLB Việt Nam', sub: 'Khám phá bản đồ 211 ĐTQG và 52+ CLB Việt Nam theo tỉnh thành', run: () => window.__kitRouter?.go('club-map', {}) },
        { kw: 'bo suu tap ao dau 211 quoc gia kit', cat: 'Chuyên mục Trang Chủ', icon: '👕', title: 'Bộ Sưu Tập Áo Đấu 211 ĐTQG', sub: 'Cuộn thẳng tới danh sách Áo đấu trên Trang Chủ', run: () => jumpToGallerySubSection('kits') },
        { kw: 'vua pha luoi kien tao top ghi ban ky luc lich su stats', cat: 'Chuyên mục', icon: '🎯', title: 'Vua Phá Lưới, Kiến Tạo & Top Ghi Bàn Lịch Sử', sub: '15 giải đấu (Live 26/27) & 13 Bảng Kỷ Lục mọi thời đại', run: () => window.__kitRouter?.go('stats', {}) },
        { kw: 'bxh fifa bang xep hang fifa', cat: 'Chuyên mục', icon: '🏆', title: 'Bảng Xếp Hạng FIFA (211 Quốc Gia · 12/2026)', sub: 'Xem bảng Nam / Nữ & biểu đồ tiến hóa điểm FIFA', run: () => window.__kitRouter?.go('fifa', {}) },
        { kw: 'lich thi dau bxh live ket qua giai dau', cat: 'Chuyên mục', icon: '📅', title: 'Lịch Thi Đấu & BXH Trực Tiếp (111 Giải)', sub: 'Cập nhật live tỉ số, bảng xếp hạng & lịch đấu theo ngày', run: () => window.__kitRouter?.go('tournaments', {}) },
        { kw: 'lich su vo dich cup timeline', cat: 'Chuyên mục', icon: '👑', title: 'Lịch Sử Vô Địch Các Giải Lớn', sub: 'World Cup, EURO, Copa, AFCON, Asian Cup, UCL, ACL...', run: () => window.__kitRouter?.go('champions', {}) },
        { kw: 'so sanh h2h doi dau head to head', cat: 'Chuyên mục', icon: '⚖', title: 'Phòng So Sánh Trực Diện (H2H)', sub: 'So sánh Cầu thủ vs Cầu thủ · ĐTQG vs ĐTQG · Áo đấu', run: () => window.__kitRouter?.go('compare', {}) },
        { kw: 'mini game doan ao doi hinh trong mo gia lap nhanh dau quiz', cat: 'Chuyên mục', icon: '🎮', title: 'Mini-Game Bóng Đá (Đoán Áo · Đội Hình · Bracket)', sub: 'Thử thách mỗi ngày, Squad Builder & Giả lập nhánh đấu', run: () => window.__kitRouter?.go('quiz', {}) },
        { kw: 'hlv huan luyen vien chien luoc gia coach manager thanh cong nhat the gioi doi hinh manh nhat', cat: 'Chuyên mục', icon: '👔', title: 'Ngôi Đền 38 Huấn Luyện Viên Vĩ Đại & Thành Công Nhất Thế Giới', sub: 'Sir Alex Ferguson, Pep Guardiola, Ancelotti, Mourinho, Park Hang-seo + Đội hình mạnh nhất...', run: () => window.__kitRouter?.go('managers', {}) },
        { kw: 'dinh gia gia tri dtqg doi tuyen quoc gia market value 16 12 2026', cat: 'Định Giá 16/12/2026', icon: '🌐', title: 'Giá Trị 211 Đội Tuyển Quốc Gia (16/12/2026)', sub: 'Xếp hạng từ cao xuống thấp toàn bộ 211 ĐTQG & giá trị từng tuyển thủ', run: () => window.__kitRouter?.go('market-value', { tab: 'nations' }) },
        { kw: 'dinh gia gia tri clb cau lac bo market value 16 12 2026 vleague', cat: 'Định Giá 16/12/2026', icon: '🏟️', title: 'Giá Trị Câu Lạc Bộ Thế Giới & V.League (16/12/2026)', sub: 'Xếp hạng 1.135 CLB từ cao xuống thấp & giá trị từng cầu thủ CLB', run: () => window.__kitRouter?.go('market-value', { tab: 'clubs' }) },
        { kw: 'dinh gia gia tri cau thu dat nhat market value transfermarkt 16 12 2026', cat: 'Định Giá 16/12/2026', icon: '💰', title: 'Bảng Xếp Hạng Giá Trị 33.832 Cầu Thủ (16/12/2026)', sub: 'Lamine Yamal €200M, Haaland, Bellingham, Mbappé, Xuân Son, Quang Hải...', run: () => window.__kitRouter?.go('market-value', { tab: 'players' }) },
        { kw: 'nhung cai nhat ky luc lich su bong da superlatives doc nhat', cat: 'Hồ Sơ Lịch Sử', icon: '🏅', title: 'Những Cái "Nhất" Trong Lịch Sử Bóng Đá Thế Giới & Việt Nam', sub: '42 kỷ lục độc nhất vô nhị từ năm 1857 đến 2026 kèm mô tả chi tiết', run: () => window.__kitRouter?.go('superlatives', {}) },
        { kw: 'be boi scandal chan dong lich su bong da calciopoli fifa gate negreira', cat: 'Hồ Sơ Lịch Sử', icon: '⚡', title: 'Những Bê Bối & Scandal Chấn Động Lịch Sử Bóng Đá', sub: '28 hồ sơ đại án: Calciopoli, FIFA Gate, Gijón 1982, Byron Moreno, Bacolod...', run: () => window.__kitRouter?.go('scandals', {}) },
        { kw: 'cong dong tu ao tier list wishlist', cat: 'Chuyên mục', icon: '🏅', title: 'Cộng Đồng, Tier List & Tủ Áo Cá Nhân', sub: 'Chấm sao, xếp hạng Tier S/A/B/C & quản lý tủ áo sưu tầm', run: () => window.__kitRouter?.go('community', {}) }
      ];
      for (const sc of SECTION_SHORTCUTS) {
        if (qTokens.every((tk) => norm(`${sc.kw} ${sc.title}`).includes(tk))) {
          out.push(sc);
        }
      }
      // 1) Huyền thoại / QBV / Puskás
      for (const p of getAllPlayersSafe()) {
        if (norm(`${p.name} ${p.fullName} ${p.nickname} ${p.countryVi} #${p.shirtNumber}`).includes(q)) {
          out.push({
            cat: 'Huyền thoại & Giải thưởng',
            img: `assets/legends/${p.id}.webp?v=11`,
            title: `${p.name} (#${p.shirtNumber})`,
            sub: `${p.countryVi} · ${p.posVi}${p.ballonDor ? ` · 🏆 ${p.ballonDor} QBV` : ''}`,
            run: () => {
              if ((window.LEGENDS_DATA || []).some((x) => x.id === p.id)) window.__kitRouter?.go('legends', { id: p.id });
              else {
                const bd = (window.BALLONDOR_HISTORY || []).find((x) => x.id === p.id);
                if (bd) window.__kitRouter?.go('ballondor', { year: String(bd.year) });
                else {
                  const pk = (window.PUSKAS_HISTORY || []).find((x) => x.playerId === p.id);
                  if (pk) window.__kitRouter?.go('puskas', { year: String(pk.year) });
                }
              }
            }
          });
          if (out.filter((x) => x.cat === 'Huyền thoại & Giải thưởng').length >= 5) break;
        }
      }

      // 1b) Huấn luyện viên huyền thoại (38 HLV)
      for (const m of (window.MANAGERS_DATA || [])) {
        const mHay = norm(`${m.name} ${m.fullName} ${m.nickname} ${m.countryVi} ${m.formation} ${m.styleTag} ${(m.teams || []).map((t) => t.name).join(' ')}`);
        if (qTokens.every((tk) => mHay.includes(tk))) {
          out.push({
            cat: 'HLV Vĩ Đại Thế Giới',
            img: `assets/managers/${m.id}.webp?v=20261216m14`,
            icon: '👔',
            title: `${m.name} (${m.trophies} 🏆)`,
            sub: `${m.countryVi} · ${m.formation} · ${m.styleTag}`,
            run: () => window.__kitRouter?.go('managers', { id: m.id })
          });
          if (out.filter((x) => x.cat === 'HLV Vĩ Đại Thế Giới').length >= 5) break;
        }
      }

      // 1c) Những Cái "Nhất" Lịch Sử Bóng Đá (42 kỷ lục) & Hồ sơ Scandal (28 đại án)
      for (const sup of (window.SUPERLATIVES_DATA || [])) {
        const sHay = norm(`${sup.title} ${sup.holder} ${sup.metric} ${sup.team} ${sup.summary} cai nhat ky luc`);
        if (qTokens.every((tk) => sHay.includes(tk))) {
          out.push({
            cat: 'Những Cái "Nhất"',
            icon: sup.icon || '🏅',
            title: `${sup.title} (${sup.metric})`,
            sub: `${sup.holder} · ${sup.era}`,
            run: () => window.__kitRouter?.go('superlatives', { id: sup.id })
          });
          if (out.filter((x) => x.cat === 'Những Cái "Nhất"').length >= 4) break;
        }
      }
      for (const sc of (window.SCANDALS_DATA || [])) {
        const cHay = norm(`${sc.title} ${sc.year} ${sc.location} ${sc.parties} ${sc.summary} be boi scandal`);
        if (qTokens.every((tk) => cHay.includes(tk))) {
          out.push({
            cat: 'Hồ Sơ Scandal',
            icon: '⚡',
            title: `${sc.title} (${sc.year})`,
            sub: `${sc.location} · ${sc.severity}`,
            run: () => window.__kitRouter?.go('scandals', { id: sc.id })
          });
          if (out.filter((x) => x.cat === 'Hồ Sơ Scandal').length >= 4) break;
        }
      }

      // 1d) 211 Đội Tuyển Quốc Gia — trỏ thẳng tới Dòng thời gian áo đấu & hồ sơ ĐTQG
      let natHits = 0;
      for (const c of (window.COUNTRIES_DATA || [])) {
        const nHay = norm(`${c.name} ${c.id} ${c.fifaCode || ''} ${c.nickname || ''} ${c.confed || ''}`);
        if (qTokens.every((tk) => nHay.includes(tk))) {
          out.push({
            cat: 'Đội tuyển Quốc gia',
            icon: c.flag || '🏳️',
            title: `${c.flag || ''} ${c.name}${c.fifaCode ? ` (${c.fifaCode})` : ''}`.trim(),
            sub: `${c.confed || 'FIFA'}${c.nickname ? ` · ${c.nickname}` : ''} · Xem dòng thời gian áo đấu`,
            run: () => window.__kitRouter?.go('timeline', { country: c.id })
          });
          if (++natHits >= 5) break;
        }
      }

      // 2) Mẫu áo đấu (2.121 mẫu)
      let kitHits = 0;
      for (const k of getAllKitsSafe()) {
        const hay = norm(`${k.countryName} ${k.countryId} ${k.year} ${k.title} ${k.brandName} ${k.tournament}`);
        if (qTokens.every((tk) => hay.includes(tk))) {
          const ph = window.__getKitPhoto ? window.__getKitPhoto(k) : (k.realPhoto || '');
          out.push({
            cat: 'Áo đấu ĐTQG',
            img: ph,
            icon: '👕',
            title: `${k.countryFlag || ''} ${k.countryName} ${k.year} — ${k.type}`,
            sub: `${k.title} · Hãng ${k.brandName}`,
            run: () => {
              window.__kitRouter?.go('gallery', { collection: k.isClub ? 'clubs' : 'nations' }, true);
              if (window.__openKitModalById) setTimeout(() => window.__openKitModalById(k.id), 60);
            }
          });
          if (++kitHits >= 6) break;
        }
      }

      // 3) Kỳ giải đấu Bracket (WC / EURO / Copa / Asian / AFCON / CONCACAF)
      let edHits = 0;
      for (const ed of (window.WC_ARCHIVE_DATA || [])) {
        if (qTokens.every((tk) => norm(`world cup wc ${ed.year} ${ed.host} ${ed.winner}`).includes(tk))) {
          out.push({
            cat: 'Bracket & Giải đấu',
            icon: '🗺',
            title: `FIFA World Cup ${ed.year} (${ed.host})`,
            sub: `Vô địch: ${ed.winner || '—'} · Xem vòng bảng & nhánh đấu`,
            run: () => {
              window.__kitRouter?.go('wc-archive', {});
              setTimeout(() => {
                document.querySelector('[data-wca-tour="world-cup"]')?.click();
                setTimeout(() => {
                  document.querySelector(`[data-wc-key="${ed.year}"]`)?.click();
                  scrollToTargetEl('#wcArchiveApp', 88);
                }, 70);
              }, 70);
            }
          });
          if (++edHits >= 4) break;
        }
      }
      const contRaw = window.CONTINENTAL_ARCHIVE_DATA || {};
      const contArr = Array.isArray(contRaw) ? contRaw : Object.values(contRaw);
      for (const t of contArr) {
        if (!t) continue;
        for (const ed of (t.editions || [])) {
          if (edHits >= 6) break;
          if (qTokens.every((tk) => norm(`${t.name} ${t.short} ${ed.year} ${ed.host} ${ed.winner}`).includes(tk))) {
            out.push({
              cat: 'Bracket & Giải đấu',
              icon: '🗺',
              title: `${t.short || t.name} ${ed.year} (${ed.host || ''})`,
              sub: `Vô địch: ${ed.winner || '—'}`,
              run: () => {
                window.__kitRouter?.go('wc-archive', {});
                setTimeout(() => {
                  document.querySelector(`[data-wca-tour="${t.id}"]`)?.click();
                  setTimeout(() => {
                    document.querySelector(`[data-wc-key="${ed.year}"]`)?.click();
                    scrollToTargetEl('#wcArchiveApp', 88);
                  }, 70);
                }, 70);
              }
            });
            edHits++;
          }
        }
      }

      // 4) Giải đấu Lịch & BXH (111 giải)
      let lgHits = 0;
      for (const lg of (window.TOURNAMENTS_INITIAL_DATA?.leagues || [])) {
        if (qTokens.every((tk) => norm(`${lg.name} ${lg.short} ${lg.region} ${lg.id}`).includes(tk))) {
          out.push({
            cat: 'Lịch & BXH Trực tiếp',
            img: lg.logo || '',
            icon: '📅',
            title: lg.name,
            sub: `${lg.region} · ${lg.status || ''}`,
            run: () => window.__kitRouter?.go('tournaments', { league: lg.id })
          });
          if (++lgHits >= 4) break;
        }
      }

      // 5) Trái bóng & Sân vận động biểu tượng — cuộn thẳng tới đúng mục trên Trang Chủ & mở chi tiết
      for (let bi = 0; bi < MATCH_BALLS.length; bi++) {
        const b = MATCH_BALLS[bi];
        if (qTokens.every((tk) => norm(`${b.name} ${b.year} ${b.tour} ${b.brand} bong ball`).includes(tk))) {
          out.push({
            cat: 'Trái bóng thi đấu',
            img: b.img,
            title: `${b.name} (${b.year})`,
            sub: b.tour,
            run: () => jumpToGallerySubSection('balls', { ballQuery: '', openBallIdx: bi })
          });
        }
      }
      const allStads = window.STADIUMS_DATA || ICONIC_STADIUMS;
      for (let si = 0; si < allStads.length; si++) {
        const s = allStads[si];
        if (qTokens.every((tk) => norm(`${s.name} ${s.city} ${s.homeTeams || ''} ${s.opened} san svd stadium thanh dia`).includes(tk))) {
          out.push({
            cat: 'Thánh địa Sân vận động',
            img: s.img,
            title: s.name,
            sub: `${s.city} · Sức chứa ${s.capacity}`,
            run: () => window.__kitRouter?.go('stadiums', { id: s.id })
          });
        }
      }
      for (const tf of (window.TRANSFERS_DATA || [])) {
        if (qTokens.every((tk) => norm(`chuyen nhuong bom tan bom xit ${tf.player} ${tf.fromClub} ${tf.toClub} ${tf.year}`).includes(tk))) {
          out.push({
            cat: 'Kỷ lục Chuyển nhượng',
            img: tf.photo || '',
            title: `${tf.player} (${tf.fromClub} → ${tf.toClub})`,
            sub: `€${tf.feeM}M · Năm ${tf.year}`,
            run: () => window.__kitRouter?.go('transfers', { id: tf.id })
          });
          if (out.filter((x) => x.cat === 'Kỷ lục Chuyển nhượng').length >= 3) break;
        }
      }
      for (const cm of (window.CLASSIC_MATCHES_DATA || [])) {
        if (qTokens.every((tk) => norm(`tran cau kinh dien sa ban chien thuat ${cm.title} ${cm.home.name} ${cm.away.name} ${cm.home.coach} ${cm.away.coach}`).includes(tk))) {
          out.push({
            cat: 'Sa bàn Kinh điển',
            title: cm.title,
            sub: `${cm.competition} · ${cm.date}`,
            run: () => window.__kitRouter?.go('classic-matches', { id: cm.id })
          });
          if (out.filter((x) => x.cat === 'Sa bàn Kinh điển').length >= 3) break;
        }
      }
      if (qTokens.some((tk) => ['thiet', 'studio', 'custom', 'tao', 'phoi'].includes(tk))) {
        out.push({
          cat: 'Sáng tạo Áo đấu',
          title: 'Phòng Thiết Kế Áo Đấu (Custom Kit Designer Studio)',
          sub: 'Phối màu, chọn họa tiết, in tên số & bình chọn tuần',
          run: () => window.__kitRouter?.go('kit-studio', {})
        });
      }

      // 6) 3 giải thưởng mới (Chiếc Giày Vàng, Găng Tay Vàng / Yashin, Cậu Bé Vàng)
      const ea = window.EXTRA_AWARDS_DATA;
      if (ea) {
        for (const r of (ea.GOLDEN_SHOE_DATA || [])) {
          if (qTokens.every((tk) => norm(`chiec giay vang golden shoe ${r.name} ${r.club} ${r.season}`).includes(tk))) {
            out.push({ cat: 'Chiếc Giày Vàng', icon: '👟', title: `${r.name} (${r.season})`, sub: `${r.club} · ${r.goals} bàn (${r.pts} đ)`, run: () => { window.__kitRouter?.go('golden-shoe', {}); highlightMatchingText('#view-golden-shoe, #goldenShoeApp', r.name); } });
            if (out.filter((x) => x.cat === 'Chiếc Giày Vàng').length >= 3) break;
          }
        }
        for (const r of [...(ea.YASHIN_DATA || []), ...(ea.WC_GLOVE_DATA || [])]) {
          if (qTokens.every((tk) => norm(`gang tay vang yashin glove ${r.name} ${r.club} ${r.year}`).includes(tk))) {
            out.push({ cat: 'Găng Tay Vàng', icon: '🧤', title: `${r.name} (${r.year})`, sub: `${r.club} · ${r.nation}`, run: () => { window.__kitRouter?.go('yashin', {}); highlightMatchingText('#view-yashin, #yashinApp', r.name); } });
            if (out.filter((x) => x.cat === 'Găng Tay Vàng').length >= 3) break;
          }
        }
        for (const r of (ea.GOLDEN_BOY_DATA || [])) {
          if (qTokens.every((tk) => norm(`cau be vang golden boy ${r.name} ${r.club} ${r.year}`).includes(tk))) {
            out.push({ cat: 'Cậu Bé Vàng', icon: '🌟', title: `${r.name} (${r.year})`, sub: `${r.club} · ${r.age} tuổi`, run: () => { window.__kitRouter?.go('golden-boy', {}); highlightMatchingText('#view-golden-boy, #goldenBoyApp', r.name); } });
            if (out.filter((x) => x.cat === 'Cậu Bé Vàng').length >= 3) break;
          }
        }
      }

      // 7) Vua Phá Lưới & Vua Kiến Tạo (Hồ sơ bổ sung + Bảng Kỷ Lục Lịch Sử)
      const spMap = window.STATS_EXTRA_PROFILES || {};
      let spHits = 0;
      for (const p of Object.values(spMap)) {
        if (qTokens.every((tk) => norm(`${p.name} ${p.fullName} ${p.countryVi} ${p.nickname || ''} vua pha luoi kien tao`).includes(tk))) {
          out.push({
            cat: 'Vua Phá Lưới & Kiến Tạo',
            img: `assets/stats-players/${p.id}.webp?v=11`,
            title: p.name,
            sub: `${p.countryVi} · ${p.posVi} · ${p.nickname || ''}`,
            run: () => {
              window.__kitRouter?.go('stats', {});
              setTimeout(() => window.__openStatsPlayerById?.(p.id), 40);
            }
          });
          if (++spHits >= 4) break;
        }
      }
      if (qTokens.some((tk) => ['pha', 'luoi', 'kien', 'tao', 'ghi', 'ban', 'top', 'scorer', 'assist', 'ky', 'luc'].includes(tk))) {
        out.push({
          cat: 'Kỷ Lục & Thống Kê',
          icon: '🎯',
          title: 'Vua Phá Lưới, Vua Kiến Tạo & Top Ghi Bàn Lịch Sử',
          sub: '15 giải đấu (Live 26/27) & 13 Bảng Kỷ Lục mọi thời đại',
          run: () => window.__kitRouter?.go('stats', { mode: 'alltime' })
        });
      }
    }

    gsItems = out.slice(0, 18);
    gsActiveIdx = 0;
    renderGsList();
  }

  function renderGsList() {
    if (!gsItems.length) {
      gsResults.innerHTML = '<div class="gs-empty">Không tìm thấy kết quả phù hợp. Thử gõ tên cầu thủ, đội tuyển, năm (vd: 1998, 2002, 2026) hoặc tên giải đấu.</div>';
      return;
    }
    gsResults.innerHTML = gsItems.map((it, i) => `
      <button type="button" class="gs-item ${i === gsActiveIdx ? 'active' : ''}" data-gs-idx="${i}">
        <span class="gs-item-media">${it.img ? `<img loading="lazy" src="${esc(it.img)}" alt="" />` : `<em>${it.icon || '🔎'}</em>`}</span>
        <span class="gs-item-text">
          <strong>${esc(it.title)}</strong>
          <small>${esc(it.sub)}</small>
        </span>
        <span class="gs-item-cat">${esc(it.cat)}</span>
      </button>`).join('');
  }

  function pickGs(idx) {
    const it = gsItems[idx];
    if (!it) return;
    gsInput.blur();
    closeGlobalSearch();
    if (typeof window.__closeAllModals === 'function') window.__closeAllModals();
    if (it.run) it.run();
  }

  document.getElementById('globalSearchTrigger')?.addEventListener('click', openGlobalSearch);
  gsModal.querySelector('#gsCloseBtn')?.addEventListener('click', closeGlobalSearch);
  gsModal.addEventListener('click', (e) => {
    if (e.target === gsModal) closeGlobalSearch();
    const row = e.target.closest('[data-gs-idx]');
    if (row) pickGs(Number(row.dataset.gsIdx));
  });
  gsInput.addEventListener('input', (e) => runGlobalSearch(e.target.value));
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      if (gsModal.classList.contains('hidden')) openGlobalSearch();
      else closeGlobalSearch();
      return;
    }
    if (gsModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeGlobalSearch();
    else if (e.key === 'ArrowDown') { e.preventDefault(); gsActiveIdx = (gsActiveIdx + 1) % Math.max(1, gsItems.length); renderGsList(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); gsActiveIdx = (gsActiveIdx - 1 + Math.max(1, gsItems.length)) % Math.max(1, gsItems.length); renderGsList(); }
    else if (e.key === 'Enter') { e.preventDefault(); pickGs(gsActiveIdx); }
  });

  // ==========================================================================
  // 3. MENU DROPDOWN GỘP NHÓM "🏆 GIẢI THƯỞNG" (QUẢ BÓNG VÀNG + PUSKÁS + MỞ RỘNG)
  // ==========================================================================
  const awardsDrop = document.getElementById('awardsNavDrop');
  if (awardsDrop) {
    awardsDrop.querySelectorAll('[data-award-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetView = btn.dataset.awardView;
        awardsDrop.open=false;
        if (window.__kitRouter) window.__kitRouter.go(targetView, {});
      });
    });
    // Highlight nút Giải Thưởng khi đang ở bất kỳ trang Giải Thưởng nào
    const AWARD_VIEW_IDS = ['ballondor', 'puskas', 'golden-shoe', 'yashin', 'golden-boy'];
    const syncAwardsActive = () => {
      for (const vid of AWARD_VIEW_IDS) {
        const isOn = Boolean(document.getElementById(`view-${vid}`)?.classList.contains('active'));
        awardsDrop.querySelector(`[data-award-view="${vid}"]`)?.classList.toggle('active', isOn);
      }
    };
    const obs = new MutationObserver(syncAwardsActive);
    for (const vid of AWARD_VIEW_IDS) {
      const el = document.getElementById(`view-${vid}`);
      if (el) obs.observe(el, { attributes: true, attributeFilter: ['class'] });
    }
    syncAwardsActive();
  }

  // ==========================================================================
  // 4. DAILY CHALLENGE (THỬ THÁCH 5 CÂU MỖI NGÀY + STREAK) CHO TRẮC NGHIỆM 4 ĐÁP ÁN
  // ==========================================================================
  const dqBox = document.getElementById('dailyQuizChallengeBox');
  if (dqBox) {
    const TODAY = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
    const LS_DQ = 'fh_daily_quiz_v1';
    const loadDq = () => { try { return JSON.parse(localStorage.getItem(LS_DQ)) || { streak: 0, best: 0, lastDay: '', todayScore: null }; } catch (_) { return { streak: 0, best: 0, lastDay: '', todayScore: null }; } };
    const saveDq = (v) => { try { localStorage.setItem(LS_DQ, JSON.stringify(v));window.FHGuest?.save(LS_DQ); } catch (_) {} };

    let dqStats = loadDq();
    let dqRunning = false;
    let dqSubmittedRun = false;
    let dqUserInteracted = false;
    let dqStep = 0;
    let dqScore = 0;
    let dqAnswerMs = 0;
    let dqQs = [];
    const answerSeconds = 15;
    const nextSeconds = 10;
    let dqTimer;

    async function buildDaily5Questions() {
      const rawPool = getAllKitsSafe();
      const fallbackPool = rawPool.length ? rawPool : (typeof ALL_KITS !== 'undefined' && Array.isArray(ALL_KITS) ? ALL_KITS : []);
      const kits = fallbackPool.filter((k) => k && !k.isClubKit && k.realPhoto && Number(k.year) >= 1970);
      const byId = new Map(kits.map(k=>[k.id,k]));
      const qs = window.FHGuest
        ? (await window.FHGuest.action('quizSet',{day:TODAY})).map(q=>({kit:byId.get(q.id),opts:q.opts.map(id=>byId.get(id)),answered:null}))
        : window.GuestRules.questions(kits, TODAY);
      if(qs.some(q=>!q.kit||q.opts.some(o=>!o)))throw Error('Kho áo đã thay đổi. Hãy tải lại trang.');
      if (qs.length < 5) return [];
      // Shuffle after generating all five questions so the daily seed stays unchanged.
      const previous = dqStats.orderDay === TODAY ? dqStats.positions : null;
      dqStats.positions = qs.map(({ kit, opts }, q) => {
        const original = opts.indexOf(kit);
        const last = previous?.[q] ?? (dqStats.lastDay === TODAY ? original : null);
        if (last == null) return original;
        opts.splice(original, 1);
        for (let i = opts.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [opts[i], opts[j]] = [opts[j], opts[i]];
        }
        const position = (last + 1 + Math.floor(Math.random() * opts.length)) % (opts.length + 1);
        opts.splice(position, 0, kit);
        return position;
      });
      dqStats.orderDay = TODAY;
      saveDq(dqStats);
      return qs;
    }

    function renderDailyQuiz() {
      clearInterval(dqTimer);
      const walletDays = window.FHWallet?.read?.()?.days || {};
      const walletClaimedToday = Object.prototype.hasOwnProperty.call(walletDays, TODAY);
      const doneToday = dqStats.lastDay === TODAY || walletClaimedToday;
      const shownScore = Number.isInteger(dqStats.todayScore) && dqStats.lastDay === TODAY
        ? dqStats.todayScore
        : (walletClaimedToday ? (walletDays[TODAY] === 30 ? 5 : Math.floor((Number(walletDays[TODAY]) || 0) / 5)) : null);
      if (!dqRunning) {
        dqStats = loadDq();
        const freshWalletDays = window.FHWallet?.read?.()?.days || {};
        const freshClaimed = Object.prototype.hasOwnProperty.call(freshWalletDays, TODAY);
        const freshDone = (dqStats.lastDay === TODAY && Number.isInteger(dqStats.todayScore)) || freshClaimed;
        const freshScore = freshClaimed ? (freshWalletDays[TODAY]===30 ? 5 : Number(freshWalletDays[TODAY])/5)
          : (dqStats.lastDay===TODAY ? dqStats.todayScore : null);
        dqBox.innerHTML = `
          <div class="dq-banner">
            <div>
              <span class="eyebrow">📅 THỬ THÁCH HÔM NAY (${TODAY.slice(8, 10)}/${TODAY.slice(5, 7)}) • 5 CÂU CỐ ĐỊNH</span>
              <h4>🔥 Chuỗi ngày chơi liên tiếp (Daily Streak): <strong class="gold-text">${dqStats.streak} ngày</strong> (Kỷ lục: ${dqStats.best})</h4>
              <p class="muted">${freshDone && freshScore !== null ? `Bạn đã hoàn thành thử thách hôm nay với điểm số <strong>${freshScore}/5</strong>! Quay lại ngày mai để giữ chuỗi streak.` : 'Giải bộ 5 câu đố áo đấu cố định trong ngày (giống Wordle) để tích lũy chuỗi ngày chơi liên tiếp!'}</p>
            </div>
            <button type="button" class="btn-gold btn-sm" id="dqStartBtn">${freshDone ? '🔁 Xem / Chơi lại bộ 5 câu hôm nay' : '🚀 Bắt đầu Thử thách Hôm Nay (5 câu)'}</button>
          </div>`;
        dqBox.querySelector('#dqStartBtn')?.addEventListener('click', async (ev) => {
          const button=ev.currentTarget;
          button.disabled=true;
          let built;
          try {built=await buildDaily5Questions();}
          catch(e){button.disabled=false;button.textContent=e.message;return;}
          if (built.length < 5) return;
          dqQs = built;
          dqStep = 0;
          dqScore = 0;
          dqAnswerMs = 0;
          dqSubmittedRun = false;
          dqUserInteracted = false;
          dqRunning = true;
          renderDailyQuiz();
        });
        return;
      }

      if (dqQs.length === 5 && dqStep >= 5 && dqQs.every((q) => q.answered !== null)) {
        const hasRealAttempt = dqUserInteracted || dqQs.some((q) => q.answered !== null && q.answered >= 0);
        if (!hasRealAttempt) {
          dqRunning = false;
          renderDailyQuiz();
          return;
        }
        let reward = Promise.resolve(0);
        const alreadyClaimed = walletClaimedToday || dqSubmittedRun;
        if (!alreadyClaimed) {
          dqSubmittedRun = true;
          const answers = dqQs.map((q) => (q.answered >= 0 ? (q.opts[q.answered]?.id ?? null) : null));
          reward = Promise.resolve(window.Collection.daily(TODAY, dqScore, answers));
        }
        if (dqStats.lastDay !== TODAY) {
          const yest = new Date(Date.now() - 86400000).toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
          dqStats.streak = dqStats.lastDay === yest ? dqStats.streak + 1 : 1;
          dqStats.best = Math.max(dqStats.best, dqStats.streak);
          dqStats.lastDay = TODAY;
          dqStats.todayScore = dqScore;
          saveDq(dqStats);
        }
        dqBox.innerHTML = `
          <div class="dq-banner done">
            <div>
              <h4>🎉 HOÀN THÀNH THỬ THÁCH HÔM NAY: <strong class="gold-text">${dqScore} / 5 câu đúng!</strong></h4>
              <p>🪙 <span id="dailyAward">${alreadyClaimed ? 'Đã nhận thưởng thử thách hôm nay' : 'Đang tính điểm…'}</span> · <button class="btn-ghost btn-sm" id="dqAlbum">Mở album →</button></p>
              <p>⏱ Tổng thời gian trả lời: <strong class="gold-text">${(dqAnswerMs / 1000).toFixed(2).replace('.', ',')} giây</strong></p>
              <p class="muted">🔥 Chuỗi Daily Streak hiện tại của bạn: <strong>${dqStats.streak} ngày liên tiếp</strong>.</p>
            </div>
            <button type="button" class="btn-ghost btn-sm" id="dqCloseBtn">✓ Đóng bảng thử thách</button>
          </div>`;
        if (!alreadyClaimed) {
          const award = dqBox.querySelector('#dailyAward');
          reward.then((n) => {
            if (award) award.textContent = n ? '+' + n + ' điểm mở pack' : '0 điểm mở pack';
          }).catch((e) => {
            if (award) award.textContent = e.message;
          });
        }
        dqBox.querySelector('#dqCloseBtn')?.addEventListener('click', () => { dqRunning = false; renderDailyQuiz(); });
        dqBox.querySelector('#dqAlbum').onclick = () => document.querySelector('[data-gmode="album"]')?.click();
        return;
      }

      const cur = dqQs[dqStep];
      const ph = window.__getKitPhoto ? window.__getKitPhoto(cur.kit) : cur.kit.realPhoto;
      dqBox.innerHTML = `
        <div class="dq-play-box">
          <div class="dq-play-head">
            <strong>📅 Thử thách hôm nay — Câu ${dqStep + 1}/5
              ${cur.answered === null ? `<span class="gold-text" role="timer">⏳ <b id="dqSeconds">${answerSeconds}</b>s</span>` : cur.answered === -1 ? '<span class="gold-text">⏰ Hết giờ!</span>' : ''}
            </strong>
            <span>Điểm: <b class="gold-text">${dqScore}</b> · <button type="button" class="btn-ghost btn-xs" id="dqExitBtn">Thoát</button></span>
          </div>
          <div class="dq-play-grid">
            <div class="dq-img-wrap"><img loading="lazy" src="${esc(ph)}" alt="" /></div>
            <div class="dq-opts">
              <p><strong>Đây là mẫu áo đấu của đội tuyển nào và năm nào?</strong></p>
              ${cur.opts.map((o, i) => {
                let cls = '';
                if (cur.answered !== null) {
                  if (o.id === cur.kit.id) cls = 'correct';
                  else if (i === cur.answered) cls = 'wrong';
                }
                return `<button type="button" class="quiz-opt-btn ${cls}" data-dq-opt="${i}" ${cur.answered !== null ? 'disabled' : ''}>${esc(o.countryFlag || '')} ${esc(o.countryName)} — <strong>${o.year}</strong> (${esc(o.brandName)})</button>`;
              }).join('')}
              ${cur.answered !== null ? `
                <button type="button" class="dq-next" id="dqNextBtn">
                  <span>${dqStep < dqQs.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả 🏆'}</span>
                  <span class="dq-count" role="timer" id="dqCountdown">${nextSeconds}s</span>
                  <span aria-hidden="true" class="dq-arrow">→</span>
                </button>` : ''}
            </div>
          </div>
        </div>`;

      dqBox.querySelector('#dqExitBtn')?.addEventListener('click', () => { dqRunning = false; renderDailyQuiz(); });
      if (cur.answered === null) {
        const startedAt = Date.now();
        const deadline = startedAt + answerSeconds * 1000;
        const counter = dqBox.querySelector('#dqSeconds');
        function finish(idx) {
          if (cur.answered !== null) return;
          if (idx >= 0) dqUserInteracted = true;
          const now = Date.now();
          dqAnswerMs += Math.max(0, Math.min(now, deadline) - startedAt);
          cur.answered = idx >= 0 ? idx : -1;
          if (cur.answered >= 0 && cur.opts[cur.answered].id === cur.kit.id) dqScore++;
          renderDailyQuiz();
        }
        dqTimer = setInterval(() => {
          if (!dqRunning || !dqBox.isConnected || dqBox.offsetParent === null) {
            if (!dqUserInteracted) {
              clearInterval(dqTimer);
              dqRunning = false;
              renderDailyQuiz();
            }
            return;
          }
          const remaining = Math.ceil((deadline - Date.now()) / 1000);
          if (remaining <= 0) finish(-1);
          else if (counter && counter.textContent !== String(remaining)) counter.textContent = remaining;
        }, 200);
        dqBox.querySelectorAll('[data-dq-opt]').forEach(b =>
          b.addEventListener('click', () => finish(Number(b.dataset.dqOpt))));
      } else {
        const next = dqBox.querySelector('#dqNextBtn');
        const counter = dqBox.querySelector('#dqCountdown');
        function advance() {
          if (!dqRunning || dqQs[dqStep] !== cur) return;
          dqStep++;
          renderDailyQuiz();
        }
        next?.addEventListener('click', () => {
          dqUserInteracted = true;
          advance();
        });
        if (cur.answered >= 0) {
          const deadline = Date.now() + nextSeconds * 1000;
          dqTimer = setInterval(() => {
            if (!dqRunning || dqBox.offsetParent === null) return;
            const ms = deadline - Date.now();
            if (ms <= 0) return advance();
            if (counter) counter.textContent = Math.ceil(ms / 1000) + 's';
            next?.style.setProperty('--remaining', ms / (nextSeconds * 1000));
          }, 100);
        } else if (counter) {
          counter.textContent = '';
        }
      }
    }

    window.addEventListener('wallet-change', () => {
      if (!dqRunning) renderDailyQuiz();
    });
    renderDailyQuiz();
  }

  // ==========================================================================
  // 5. MOBILE BOTTOM NAV + SLIDE-OUT DRAWER
  // ==========================================================================
  const mbn = document.getElementById('mobileBottomNav');
  const drawerBack = document.getElementById('mobileDrawerBackdrop');
  const drawerOpen = document.getElementById('mbnDrawerOpen');

  function closeDrawer() {
    if (!drawerBack) return;
    drawerBack.classList.add('hidden');
    document.body.style.overflow = '';
  }
  function openDrawer() {
    if (!drawerBack) return;
    drawerBack.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  drawerOpen?.addEventListener('click', openDrawer);
  drawerBack?.addEventListener('click', (e) => {
    if (e.target === drawerBack) closeDrawer();
    const lnk = e.target.closest('[data-drawer-view]');
    if (lnk) {
      closeDrawer();
      const params = {};
      if (lnk.dataset.map === 'clubs') params.map = 'clubs';
      if (lnk.dataset.collection === 'clubs' || lnk.dataset.collection === 'vn-clubs') params.collection = lnk.dataset.collection;
      if (lnk.dataset.mvTab) params.tab = lnk.dataset.mvTab;
      if (window.__kitRouter) window.__kitRouter.go(lnk.dataset.drawerView, params);
    }
  });
  mbn?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mbn-view]');
    if (!b) return;
    if (window.__kitRouter) window.__kitRouter.go(b.dataset.mbnView, {});
    mbn.querySelectorAll('[data-mbn-view]').forEach((x) => x.classList.toggle('active', x === b));
  });

  // ==========================================================================
  // 6. NÚT CHIA SẺ BỘ LỌC BỘ SƯU TẬP (DEEP-LINKING URL)
  // ==========================================================================
  document.getElementById('shareGalleryFilterBtn')?.addEventListener('click', (e) => {
    const u = new URL(location.href);
    const qVal = document.getElementById('searchInput')?.value?.trim() || '';
    if (qVal) u.searchParams.set('q', qVal);
    else u.searchParams.delete('q');
    const urlStr = u.toString();
    navigator.clipboard?.writeText(urlStr).catch(() => {});
    const btn = e.currentTarget;
    const old = btn.textContent;
    btn.textContent = '✅ Đã chép link!';
    setTimeout(() => { btn.textContent = old; }, 2200);
  });

  // ==========================================================================
  // 7. NÚT "BÁO LỖI / ĐÓNG GÓP DỮ LIỆU" (GỬI /api/feedback -> WEBHOOK / FILE)
  // ==========================================================================
  const fbBtn = document.getElementById('feedbackFloatBtn');
  if (fbBtn) {
    const fbModal = document.createElement('div');
    fbModal.className = 'modal-backdrop hidden';
    fbModal.id = 'feedbackModal';
    fbModal.innerHTML = `
      <div class="modal-panel fb-modal">
        <div class="fb-head">
          <span class="eyebrow">CỘNG ĐỒNG FOOTBALL HERITAGE</span>
          <h3>🛠 Báo Lỗi / Đóng Góp Dữ Liệu Lịch Sử</h3>
          <p class="muted">Phát hiện nhầm năm áo đấu, thiếu danh hiệu, lệch chỉ số hay muốn gửi nguồn ảnh chuẩn? Gửi ngay tại đây — hệ thống tự lưu &amp; chuyển về kênh quản trị!</p>
        </div>
        <form id="fbForm" class="fb-form">
          <label>
            <span>Loại góp ý</span>
            <select id="fbCategory">
              ${Object.entries(window.FeedbackTypes).map(([key,text])=>`<option value="${key}">${text}</option>`).join('')}
            </select>
          </label>
          <label>
            <span>Trang / Mục đang xem (tự động gắn link)</span>
            <input type="text" id="fbUrl" readonly />
          </label>
          <label>
            <span>Chi tiết lỗi hoặc thông tin cần bổ sung *</span>
            <textarea id="fbMessage" rows="4" required placeholder="Ví dụ: Áo đấu Brazil 1994 sân khách nên cập nhật hãng Umbro; hoặc link ảnh chuẩn..."></textarea>
          </label>
          <label>
            <span>Nguồn tham khảo / Tên của bạn (không bắt buộc)</span>
            <input type="text" id="fbSource" placeholder="Link Wikipedia / FootballKitArchive hoặc tên / email..." />
          </label>
          <div class="fb-actions">
            <button type="submit" class="btn-gold">🚀 Gửi báo cáo</button>
            <span id="fbStatus" class="fb-status"></span>
          </div>
        </form>
      </div>`;
    document.body.appendChild(fbModal);

    const openFb = () => {
      fbModal.querySelector('#fbUrl').value = location.href;
      fbModal.querySelector('#fbStatus').textContent = '';
      fbModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    };
    const closeFb = () => {
      fbModal.classList.add('hidden');
      document.body.style.overflow = '';
    };
    fbBtn.addEventListener('click', openFb);
    fbModal.addEventListener('click', (e) => {
      if (e.target === fbModal) closeFb();
    });
    fbModal.querySelector('#fbForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = fbModal.querySelector('#fbStatus');
      const payload = {
        category: fbModal.querySelector('#fbCategory').value,
        url: fbModal.querySelector('#fbUrl').value,
        message: fbModal.querySelector('#fbMessage').value.trim(),
        source: fbModal.querySelector('#fbSource').value.trim(),
        createdAt: new Date().toISOString()
      };
      if (!payload.message) return;
      status.textContent = '⏳ Đang gửi...';
      try {
        if (location.protocol.startsWith('http')) {
          const r = await fetch('/api/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!r.ok) throw new Error('HTTP ' + r.status);
          localStorage.setItem('fh.feedback.pending','1');
          window.dispatchEvent(new Event('feedback-sent'));
          status.textContent = '✅ Đã ghi nhận. Bạn sẽ nhận thông báo khi góp ý được xử lý.';
        } else {
          throw new Error('offline');
        }
      } catch (_) {
        // Fallback lưu localStorage nếu chạy offline
        try {
          const prev = JSON.parse(localStorage.getItem('fh_feedback_queue') || '[]');
          prev.push(payload);
          localStorage.setItem('fh_feedback_queue', JSON.stringify(prev.slice(-50)));
        } catch (__) {}
        status.textContent = '✅ Đã lưu báo cáo trên thiết bị. Báo cáo sẽ được gửi khi có kết nối.';
      }
      fbModal.querySelector('#fbMessage').value = '';
      fbModal.querySelector('#fbSource').value = '';
      setTimeout(closeFb, 1800);
    });
  }

  // ==========================================================================
  // 8. SKELETON UI SHIMMER + LAZY-LOADING ẢNH TỰ ĐỘNG
  // ==========================================================================
  function enhanceImg(img) {
    if (!img || img.dataset.fhOpt) return;
    img.dataset.fhOpt = '1';
    if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
    if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
    if (img.complete && img.naturalWidth > 0) return;
    img.classList.add('img-skel-loading');
    const done = () => img.classList.remove('img-skel-loading');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
  document.querySelectorAll('img').forEach(enhanceImg);
  new MutationObserver((muts) => {
    for (const m of muts) {
      for (const n of m.addedNodes) {
        if (n.nodeType !== 1) continue;
        if (n.tagName === 'IMG') enhanceImg(n);
        else if (n.querySelectorAll) n.querySelectorAll('img').forEach(enhanceImg);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });

  // ==========================================================================
  // 9. CẬP NHẬT OPEN GRAPH & SEO META CLIENT-SIDE + ĐĂNG KÝ PWA SERVICE WORKER
  // ==========================================================================
  window.__updatePageSeo = function (title, desc, image) {
    if (title) document.title = title;
    const setMeta = (prop, val) => {
      if (!val) return;
      let el = document.querySelector(`meta[property="${prop}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute('property', prop); document.head.appendChild(el); }
      el.setAttribute('content', val);
    };
    setMeta('og:title', title);
    setMeta('og:description', desc);
    if (image) setMeta('og:image', image.startsWith('http') ? image : new URL(image, location.href).href);
    setMeta('og:url', location.href);
  };

  // ==========================================================================
  // 10. GLOBAL MODAL SCROLL-RESET (MỌI CỬA SỔ MỞ RA LUÔN Ở ĐẦU TRANG scrollTop = 0)
  // Khắc phục triệt để lỗi giữ vị trí cuộn của cửa sổ cũ trên SVĐ, Bóng, Áo, Cầu thủ, FIFA, Trận đấu...
  // ==========================================================================
  function resetModalScroll(backdrop) {
    if (!backdrop) return;
    const doReset = () => {
      backdrop.scrollTop = 0;
      const panel = backdrop.querySelector('.modal-panel');
      if (panel) {
        panel.scrollTop = 0;
        panel.querySelectorAll('.modal-info-col, .modal-visual-col, .lg-md-layout, .gs-results, .fm-body, .tm-modal-body').forEach((el) => {
          el.scrollTop = 0;
        });
      }
    };
    doReset();
    requestAnimationFrame(doReset);
  }

  function watchModalBackdrop(el) {
    if (!el || el.dataset.fhScrollWatched) return;
    el.dataset.fhScrollWatched = '1';
    let wasHidden = el.classList.contains('hidden');
    new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === 'attributes' && m.attributeName === 'class') {
          const isHidden = el.classList.contains('hidden');
          if (wasHidden && !isHidden) resetModalScroll(el);
          wasHidden = isHidden;
        }
      }
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  }

  // Cũng reset scroll lên đầu khi bấm nút chuyển ‹ › bên trong các cửa sổ chi tiết (SVĐ, Bóng, Áo, Cầu thủ, FIFA...)
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('#modalPrevKitBtn, #modalNextKitBtn, .fm-nav-btn, .mini-kit-btn, .lg-nav-btn, .aw-nav-btn, #spPrevBtn, #spNextBtn');
    if (!navBtn) return;
    const backdrop = navBtn.closest('.modal-backdrop');
    if (backdrop) setTimeout(() => resetModalScroll(backdrop), 0);
  });

  function watchDialogBackdrop(dlg) {
    if (!dlg || dlg.dataset.fhBackdropWatched) return;
    dlg.dataset.fhBackdropWatched = '1';
    const resetDlgTop = () => {
      dlg.scrollTop = 0;
      requestAnimationFrame(() => { dlg.scrollTop = 0; });
    };
    if (dlg.open) resetDlgTop();
    new MutationObserver(() => {
      if (dlg.open) resetDlgTop();
    }).observe(dlg, { attributes: true, attributeFilter: ['open'] });
    if (dlg.id === 'guestTransfer') return;
    let downOut = false;
    const isOut = (e) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dlg.addEventListener('pointerdown', (e) => {
      downOut = e.target === dlg && isOut(e);
    }, true);
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg && isOut(e) && downOut) {
        dlg.close();
      }
      downOut = false;
    });
  }

  document.querySelectorAll('.modal-backdrop').forEach(watchModalBackdrop);
  document.querySelectorAll('dialog').forEach(watchDialogBackdrop);
  new MutationObserver((muts) => {
    for (const m of muts) {
      // Khi chuyển cầu thủ bằng chuột hoặc bàn phím, cửa sổ vẫn mở và chỉ đổi nội dung.
      if (m.addedNodes.length && m.target.matches?.('#legendModalBody, #awardModalBody, #eaModalBody, #spModalBody, #managerModalBody, #marketValueModalBody, #superlativesModalBody, #scandalsModalBody')) {
        m.target.scrollTop = 0;
        resetModalScroll(m.target.closest('.modal-backdrop'));
      }
      for (const n of m.addedNodes) {
        if (n.nodeType !== 1) continue;
        if (n.classList?.contains('modal-backdrop')) watchModalBackdrop(n);
        else n.querySelectorAll?.('.modal-backdrop').forEach(watchModalBackdrop);
        if (n.tagName === 'DIALOG') watchDialogBackdrop(n);
        else n.querySelectorAll?.('dialog').forEach(watchDialogBackdrop);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
