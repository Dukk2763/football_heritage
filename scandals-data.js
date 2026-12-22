// ============================================================================
// HỒ SƠ BIÊN NIÊN SỬ NHỮNG BÊ BỐI & SCANDAL CHẤN ĐỘNG LỊCH SỬ BÓNG ĐÁ (1962 – 2026)
// 28 Hồ sơ tư liệu báo chí khách quan: Bối cảnh, Diễn biến, Phán quyết & Hệ quả thay đổi luật lệ
// ============================================================================
window.SCANDALS_CATEGORIES = [
  { id: 'ALL', label: 'Tất cả Hồ sơ', icon: '' },
  { id: 'match_fixing', label: 'Dàn xếp tỷ số & Trọng tài', icon: '' },
  { id: 'governance', label: 'Tham nhũng Thượng tầng & Quản trị', icon: '' },
  { id: 'controversial_match', label: 'Trận cầu Tai tiếng & Đổi luật FIFA', icon: '' },
  { id: 'player_deception', label: 'Biến cố Cá nhân & Trò lừa Thế kỷ', icon: '' }
];

window.SCANDALS_DATA = [
  // ==========================================================================
  // 1. DÀN XẾP TỶ SỐ & THAO TÚNG TRỌNG TÀI (8)
  // ==========================================================================
  {
    id: 'calciopoli-2006',
    year: 2006,
    eraLabel: 'Tháng 5 – 7/2006',
    category: 'match_fixing',
    severity: 'Đại án Lịch sử Châu Âu',
    countryCode: 'ITA',
    location: 'Serie A · Italia',
    title: 'Đại án Calciopoli — Cơn địa chấn đánh tụt hạng Juventus & thay đổi trật tự Serie A',
    parties: 'Juventus (Luciano Moggi), AC Milan, Fiorentina, Lazio, Reggina & Hệ thống phân công trọng tài FIGC',
    summary: 'Hàng nghìn trang bản ghi âm nghe lén điện thoại phơi bày mạng lưới thao túng phân công trọng tài "có lợi" tại Serie A ngay trước thềm World Cup 2006 — khiến Juventus lần đầu tiên trong lịch sử bị tước 2 Scudetto và giáng xuống Serie B.',
    highlights: ['Juventus bị tước 2 chức vô địch Serie A (2004/05 & 2005/06) và giáng xuống Serie B (-9 điểm)', 'Luciano Moggi & Antonio Giraudo bị cấm hoạt động bóng đá suốt đời', 'AC Milan (-8đ), Fiorentina (-15đ), Reggina (-11đ) và Lazio (-3đ) đồng loạt chịu án phạt'],
    chronicle: [
      {
        heading: '1. Bối cảnh & Đường dây điện thoại Thụy Sĩ bí mật',
        body: 'Đầu tháng 5/2006, chỉ vài tuần trước khi Đội tuyển Ý lên đường dự FIFA World Cup tại Đức, các tờ báo lớn Italia như La Gazzetta dello Sport và Corriere della Sera đăng tải chấn động nội dung hàng trăm cuộc gọi nghe lén của Viện Công tố Naples và Turin. Trọng tâm vụ việc xoay quanh Tổng Giám đốc Juventus Luciano Moggi và mạng lưới thẻ SIM Thụy Sĩ dùng để liên lạc thường xuyên với Pierluigi Pairetto & Paolo Bergamo — những người trực tiếp phân công trọng tài bắt chính các trận đấu Serie A mùa 2004/05.'
      },
      {
        heading: '2. Diễn biến chấn động giữa kỳ World Cup Berlin 2006',
        body: 'Trong danh sách 23 tuyển thủ Ý dự World Cup 2006 có tới 13 cầu thủ thuộc biên chế các CLB bị truy tố (riêng Juventus góp mặt Buffon, Cannavaro, Zambrotta, Camoranesi, Del Piero — cộng thêm Ibrahimović, Vieira, Thuram ở các ĐTQG khác). Nghịch lý lịch sử xảy ra khi dưới áp lực khủng khiếp từ quê nhà, ĐT Ý của HLV Marcello Lippi lại đoàn kết phi thường để đăng quang chức vô địch thế giới đêm 09/07/2006 — và chỉ đúng 5 ngày sau lễ rước cúp ở Rome, Tòa án Thể thao FIGC công bố bản án sơ thẩm nặng nề nhất lịch sử bóng đá Ý.'
      },
      {
        heading: '3. Phán quyết & Hình phạt chính thức',
        body: 'Sau kháng cáo cuối cùng, Juventus bị tước bỏ cả hai danh hiệu Scudetto 2004/05 (bỏ trống không trao cho đội nào) và 2005/06 (trao lại cho đội xếp thứ ba Inter Milan), đồng thời bị đánh tụt xuống giải hạng Hai Serie B mùa 2006/07 với mức điểm xuất phát âm 9 điểm (-9). AC Milan, Fiorentina, Lazio và Reggina giữ được suất Serie A nhưng bị trừ điểm nặng và hạn chế suất dự cúp châu Âu; Giám đốc Moggi, Giraudo và Phó Chủ tịch FIGC Innocenzo Mazzini nhận án cấm hoạt động bóng đá vĩnh viễn.'
      },
      {
        heading: '4. Hệ quả lâu dài đối với bóng đá Ý',
        body: 'Calciopoli làm sụp đổ vị thế tài chính số một thế giới mà Serie A nắm giữ suốt thập niên 1990. Hàng loạt siêu sao (Ibrahimović, Vieira, Cannavaro, Emerson, Thuram, Zambrotta) rời Juventus trong mùa hè 2006, trong khi những huyền thoại trung thành gồm Buffon, Del Piero, Nedvěd, Trezeguet và Camoranesi ở lại Serie B đưa "Bà đầm già" trở lại sau đúng một mùa giải — mở ra kỷ nguyên thống trị mới của Inter Milan giai đoạn 2006–2010.'
      }
    ]
  },
  {
    id: 'totonero-1980',
    year: 1980,
    eraLabel: 'Ngày 23/03/1980',
    category: 'match_fixing',
    severity: 'Cảnh sát Bắt giữ Trên Sân',
    countryCode: 'ITA',
    location: 'Serie A & Serie B · Italia',
    title: 'Bê bối Cá độ Bất hợp pháp Totonero 1980 — Xe cảnh sát ập thẳng vào sân cỏ Serie A',
    parties: 'AC Milan, SS Lazio, Perugia, Bologna, Avellino & tiền đạo Paolo Rossi',
    summary: 'Hai doanh nhân tại Rome móc nối với hàng chục cầu thủ Serie A dàn xếp tỷ số để đánh bạc chui nhưng bị lỗ nặng và bị tố giác — dẫn đến cảnh tượng cảnh sát Ý tiến thẳng vào phòng thay đồ bắt giữ cầu thủ ngay khi tiếng còi mãn cuộc vừa vang lên!',
    highlights: ['AC Milan và SS Lazio bị đánh tụt thẳng xuống Serie B (lần đầu tiên Milan rớt hạng vì kỷ luật)', 'Chủ tịch AC Milan Felice Colombo bị cấm hoạt động bóng đá vĩnh viễn', 'Paolo Rossi bị treo giò 2 năm, trở lại đúng hạn để giành Vua phá lưới & QBV World Cup 1982'],
    chronicle: [
      {
        heading: '1. Khởi nguồn từ một quán ăn ở Rome',
        body: 'Năm 1979–1980, chủ nhà hàng Massimo Cruciani và người bán sỉ rau quả Alvaro Trinca tại Rome đã tiếp cận một số cầu thủ Lazio rồi lan rộng ra 7 CLB Serie A và Serie B để dàn xếp kết quả các trận đấu phục vụ mạng lưới cá cược ngầm ("Totonero" — nhại theo xổ số bóng đá hợp pháp Totocalcio). Tuy nhiên, nhiều trận đấu không diễn ra đúng kịch bản thỏa thuận khiến hai tay buôn này khánh kiệt nợ nần hàng trăm triệu lire và tự ra đầu thú với Cảnh sát Tài chính Italia (Guardia di Finanza).'
      },
      {
        heading: '2. Buổi chiều Chủ nhật 23/03/1980 rúng động truyền hình',
        body: 'Đúng giờ kết thúc loạt trận vòng 24 Serie A chiều 23/03/1980, lực lượng Guardia di Finanza đồng loạt ập vào nhiều sân vận động khắp nước Ý, tống đạt lệnh bắt giữ trực tiếp 11 cầu thủ ngay trong phòng thay đồ trước ống kính chương trình truyền hình nổi tiếng Novantesimo Minuto.'
      },
      {
        heading: '3. Phán quyết & Bi kịch – Hồi sinh của Paolo Rossi',
        body: 'Tòa án thể thao đánh tụt cả hai ông lớn AC Milan và SS Lazio xuống Serie B, trừ 5 điểm mùa kế tiếp đối với Avellino, Bologna và Perugia, đồng thời treo giò tổng cộng hơn 50 năm đối với 20 cầu thủ. Đáng chú ý nhất là ngôi sao trẻ Paolo Rossi của Perugia — người một mực khẳng định vô tội khi từ chối lời gạ gẫm trận hòa Avellino 2–2 — vẫn bị phạt treo giò 3 năm (sau giảm xuống 2 năm). Mãn hạn treo giò đúng cuối tháng 4/1982, Rossi được HLV Enzo Bearzot triệu tập dự World Cup 1982 và lập hat-trick kinh điển loại Brazil, ghi 6 bàn đưa Ý vô địch thế giới kèm Quả Bóng Vàng 1982!'
      }
    ]
  },
  {
    id: 'marseille-valenciennes-1993',
    year: 1993,
    eraLabel: 'Tháng 5/1993',
    category: 'match_fixing',
    severity: 'Tước Danh hiệu & Án Tù',
    countryCode: 'FRA',
    location: 'Division 1 · Pháp',
    title: 'Vụ Hối lộ Marseille – Valenciennes ("Affaire VA-OM") ngay sát Chung kết Champions League 1993',
    parties: 'Olympique de Marseille (Chủ tịch Bernard Tapie, Jean-Jacques Eydelie) & CLB Valenciennes (Jacques Glassmann)',
    summary: 'Chỉ 6 ngày trước khi đá Chung kết Champions League thắng AC Milan, lãnh đạo Marseille chi 250.000 franc mua chuộc 3 cầu thủ Valenciennes đá "nhẹ chân" giữ sức — và phong bì tiền hối lộ bị cảnh sát đào lên ngay trong vườn nhà!',
    highlights: ['Marseille bị tước chức vô địch Ligue 1 1992/93 & đánh tụt xuống hạng Nhì 2 mùa giải', 'Bị UEFA cấm bảo vệ ngôi vương Champions League 1993/94, cấm đá Siêu cúp châu Âu & Cúp Liên lục địa', 'Chủ tịch tỷ phú kiêm Bộ trưởng Bernard Tapie bị tuyên phạt tù giam'],
    chronicle: [
      {
        heading: '1. Toan tính giữ đôi chân trước trận Chung kết lịch sử tại Munich',
        body: 'Ngày 20/05/1993, Olympique de Marseille làm khách trên sân Valenciennes ở vòng áp chót giải VĐQG Pháp, chỉ đúng 6 ngày trước trận Chung kết UEFA Champions League gặp gã khổng lồ AC Milan. Lo sợ các trụ cột bị chấn thương và muốn sớm chốt ngôi vô địch Pháp để dồn toàn lực cho Munich, Tổng giám đốc Jean-Pierre Bernès và cầu thủ Jean-Jacques Eydelie (theo chỉ đạo của Chủ tịch Bernard Tapie) đã tiếp cận 3 cầu thủ cũ quen biết đang khoác áo Valenciennes là Jorge Burruchaga (người ghi bàn quyết định CK World Cup 1986), Christophe Robert và Jacques Glassmann.'
      },
      {
        heading: '2. Sự trung thực của Jacques Glassmann và gói tiền chôn dưới đất',
        body: 'Trong khi Robert và Burruchaga nhận tiền, hậu vệ Jacques Glassmann kiên quyết từ chối và báo cáo toàn bộ sự việc lên HLV Boro Primorac cùng trọng tài ngay trong giờ nghỉ giữa hiệp trận Marseille thắng 1–0. Dù ngày 26/05/1993 Marseille đánh bại AC Milan 1–0 tại Munich để trở thành CLB Pháp đầu tiên vô địch Cúp C1, cảnh sát Pháp ngay sau đó đã đột kích và đào được đúng phong bì chứa 250.000 franc tiền mặt chôn trong vườn nhà dì của vợ Christophe Robert!'
      },
      {
        heading: '3. Phán quyết sụp đổ cả một đế chế',
        body: 'LĐBĐ Pháp tước chức vô địch Pháp 1992/93 của Marseille (Paris Saint-Germain ở vị trí Á quân cũng từ chối nhận lại danh hiệu này vì lý do danh dự truyền thông Canal+) và đánh tụt Marseille xuống giải Hạng Nhì. UEFA cấm Marseille dự Champions League 1993/94, Siêu cúp châu Âu và Cúp Liên lục địa (nhường suất cho Á quân AC Milan). Chủ tịch Bernard Tapie bị kết án 2 năm tù (8 tháng tù giam), còn người tố giác dũng cảm Jacques Glassmann được trao Giải thưởng Fair Play Thế giới của FIFA năm 1995.'
      }
    ]
  },
  {
    id: 'robert-hoyzer-referee-2005',
    year: 2005,
    eraLabel: 'Tháng 1/2005',
    category: 'match_fixing',
    severity: 'Trọng tài Lĩnh Án Tù',
    countryCode: 'GER',
    location: 'DFB-Pokal & Hạng Nhì · Đức',
    title: 'Vụ Trọng tài Robert Hoyzer nhận tiền Mafia dàn xếp Cúp Quốc gia Đức sát thềm World Cup 2006',
    parties: 'Trọng tài Robert Hoyzer, tổ chức cá cược anh em nhà Šapina, Hamburger SV & SC Paderborn',
    summary: 'Trọng tài trẻ 25 tuổi Robert Hoyzer nhận 67.000 euro và một tivi màn hình phẳng từ băng đảng cá cược Berlin để rút thẻ đỏ và thổi 2 quả phạt đền tưởng tượng loại đội bóng lớn Hamburger SV ngay vòng 1 Cúp Quốc gia Đức.',
    highlights: ['Hamburger SV dẫn trước 2–0 bị thổi ngược thua đội hạng Ba Paderborn 2–4', '4 trọng tài chuyên nghiệp Đức (Felix Zwayer, Manuel Gräfe...) dũng cảm đứng ra tố giác đồng nghiệp', 'Robert Hoyzer lĩnh án 2 năm 5 tháng tù giam & cấm tham gia bóng đá vĩnh viễn'],
    chronicle: [
      {
        heading: '1. Trận cầu kỳ quặc ngày 21/08/2004 tại Paderborn',
        body: 'Ở vòng 1 DFB-Pokal mùa 2004/05, đại diện Bundesliga Hamburger SV sớm dẫn trước đội hạng Ba SC Paderborn 2–0 chỉ sau 30 phút. Đột nhiên, trọng tài 25 tuổi Robert Hoyzer rút thẻ đỏ trực tiếp đuổi tiền đạo Emile Mpenza chỉ vì một câu lẩm bẩm nhẹ, rồi lần lượt thổi hai quả phạt đền không tưởng cho Paderborn lội ngược dòng thắng 4–2 — mang về khoản thắng cược hàng triệu euro cho tổ chức cá độ của ba anh em nhà Šapina tại Berlin.'
      },
      {
        heading: '2. Bốn trọng tài trẻ giải cứu uy tín World Cup 2006',
        body: 'Nghi ngờ những tiếng còi bất thường và phát hiện Hoyzer tìm cách lôi kéo các trợ lý trọng tài, nhóm 4 đồng nghiệp gồm Manuel Gräfe, Lutz Michael Fröhlich, Olaf Blumenstein và Felix Zwayer đã báo cáo thẳng lên LĐBĐ Đức (DFB) vào tháng 1/2005. Ban đầu phủ nhận, Hoyzer sau đó suy sụp thú nhận đã thao túng hoặc tìm cách tác động ít nhất 9 trận đấu ở DFB-Pokal, 2. Bundesliga và Regionalliga.'
      },
      {
        heading: '3. Phán quyết hình sự & Bồi thường lịch sử',
        body: 'Tòa án Berlin tuyên phạt Robert Hoyzer 2 năm 5 tháng tù giam về tội gian lận có tổ chức (kẻ cầm đầu Ante Šapina nhận 2 năm 11 tháng tù). LĐBĐ Đức phải bồi thường cho Hamburger SV 2 triệu euro cùng lợi nhuận trận giao hữu của ĐTQG Đức trên sân Hamburg do đội bóng bị loại oan khỏi Cúp Quốc gia, đồng thời cải tổ toàn bộ quy trình bốc thăm phân công trọng tài trước World Cup 2006.'
      }
    ]
  },
  {
    id: 'bundesliga-scandal-1971',
    year: 1971,
    eraLabel: 'Ngày 06/06/1971',
    category: 'match_fixing',
    severity: '52 Cầu thủ Bị Phạt',
    countryCode: 'GER',
    location: 'Bundesliga · Tây Đức',
    title: 'Đại án Bán độ Bundesligaskandal 1971 — Cuộc đua trụ hạng bằng vali tiền mặt',
    parties: 'Kickers Offenbach (Horst-Gregorio Canellas), Arminia Bielefeld, Schalke 04, Hertha BSC & 52 cầu thủ',
    summary: 'Chủ tịch CLB bị rớt hạng Kickers Offenbach bật cuốn băng ghi âm ngay trong tiệc sinh nhật tuổi 50 trước mặt quan chức LĐBĐ Đức, vạch trần hàng loạt đội bóng mua bán điểm trụ hạng suốt giai đoạn cuối Bundesliga 1970/71!',
    highlights: ['52 cầu thủ, 2 HLV và 6 quan chức tại 7 CLB Bundesliga bị kết tội và treo giò', 'Arminia Bielefeld bị tước giấy phép đánh tụt hạng; cả đội hình chính Schalke 04 bị kỷ luật', 'Buộc Bundesliga xóa bỏ trần lương cứng nhắc để cầu thủ không bị cám dỗ bán độ'],
    chronicle: [
      {
        heading: '1. Cuốn băng ghi âm gây chấn động trong tiệc sinh nhật',
        body: 'Ngày 06/06/1971 — chỉ một ngày sau vòng hạ màn Bundesliga 1970/71 chứng kiến Kickers Offenbach rớt hạng tức tưởi vì các đối thủ cạnh tranh trực tiếp bỗng nhiên thắng hàng loạt trận không tưởng (như Bielefeld thắng trên sân Hertha Berlin và thắng Schalke 04 1–0) — Chủ tịch Offenbach là Horst-Gregorio Canellas tổ chức tiệc sinh nhật lần thứ 50 có mời cả HLV trưởng ĐT Tây Đức Helmut Schön và các nhà báo. Giữa bữa tiệc, ông bấm máy phát băng ghi âm trực tiếp cuộc mặc cả tiền bán trận đấu của các tuyển thủ quốc gia như Bernd Patzke và Manfred Manglitz!'
      },
      {
        heading: '2. Phán quyết & Cải cách kinh tế Bundesliga',
        body: 'Cuộc điều tra khẩn cấp của Công tố viên DFB Hans Kindermann phơi bày việc Arminia Bielefeld, Köln và Offenbach chi hàng trăm nghìn Mark tiền mặt mua bán các vòng cuối (riêng dàn sao Schalke 04 nhận 40.000 Mark để buông trận thua Bielefeld 0–1 rồi khai man trước tòa hình sự dẫn tới án phạt bổ sung kéo dài nhiều năm). Hệ quả là khán giả quay lưng khiến lượng người tới sân Bundesliga sụt giảm mạnh suốt đầu thập niên 1970, buộc DFB phải xóa bỏ trần lương tối đa 1.200 Mark/tháng và hợp pháp hóa tài trợ quảng cáo trên ngực áo đấu để chuyên nghiệp hóa hoàn toàn thu nhập cầu thủ.'
      }
    ]
  },
  {
    id: 'china-anti-corruption-black-whistle',
    year: 2010,
    eraLabel: '2009–2012 & 2022–2024',
    category: 'match_fixing',
    severity: 'Đại Thanh Trừng Hình Sự',
    countryCode: 'CHN',
    location: 'Chinese Super League · Trung Quốc',
    title: 'Hai làn sóng Đại thanh trừng "Còi Đen" & Tham nhũng Thượng tầng Bóng đá Trung Quốc',
    parties: 'Trọng tài World Cup Lục Tuấn, cựu Chủ tịch CFA Trần Tuất Nguyên, cựu HLV trưởng Lý Thiết & hàng chục CLB',
    summary: 'Từ việc "Còi vàng châu Á" Lục Tuấn và 4 tuyển thủ quốc gia vào tù năm 2012, đến chiến dịch 2022–2024 khiến cả cựu Chủ tịch LĐBĐ Trung Quốc lĩnh án tù chung thân và cựu HLV trưởng ĐTQG Lý Thiết lĩnh 20 năm tù.',
    highlights: ['Shanghai Shenhua bị tước chức vô địch quốc gia 2003; Quảng Châu & Thành Đô từng bị đánh tụt hạng (2010)', 'Cựu Chủ tịch CFA Trần Tuất Nguyên bị tuyên án tù chung thân (tháng 3/2024) vì nhận hối lộ >81 triệu NDT', 'Cựu HLV trưởng ĐTQG Lý Thiết bị tuyên 20 năm tù (tháng 12/2024) vì mua ghế HLV & dàn xếp trận đấu'],
    chronicle: [
      {
        heading: '1. Cơn bão "Còi Đen" lần thứ nhất (2009–2013)',
        body: 'Cuối năm 2009, Bộ Công an Trung Quốc mở chiến dịch truy quét nạn dàn xếp tỷ số lan tràn khắp giải VĐQG. Kết quả làm rúng động châu Á: cả hai vị cựu lãnh đạo điều hành LĐBĐ Trung Quốc (Nam Dũng và Tạ Á Long), 4 cựu tuyển thủ quốc gia cùng trọng tài số một đất nước Lục Tuấn (người từng bắt chính 2 trận tại VCK FIFA World Cup 2002 và 2 lần nhận giải Trọng tài xuất sắc nhất AFC!) đều bị kết án từ 5 năm rưỡi đến hơn 10 năm tù giam; CLB Shanghai Shenhua bị tước danh hiệu VĐQG 2003.'
      },
      {
        heading: '2. Chiến dịch đại thanh trừng thượng tầng lần thứ hai (2022–2024)',
        body: 'Sau sự sụp đổ bong bóng tài chính của hàng loạt CLB bất động sản, tháng 11/2022 cơ quan giám sát mở cuộc điều tra thẳng vào cựu danh thủ Ngoại hạng Anh kiêm cựu HLV trưởng ĐTQG Lý Thiết (Li Tie). Cuộc điều tra mở rộng bắt giữ hơn một chục lãnh đạo cao nhất của CFA: tháng 3/2024, cựu Chủ tịch CFA Trần Tuất Nguyên bị tuyên án tù chung thân vì nhận hối lộ hơn 81 triệu nhân dân tệ suốt 13 năm; tháng 12/2024, Lý Thiết bị tuyên phạt 20 năm tù và hơn 40 cầu thủ – HLV bị cấm hoạt động bóng đá suốt đời.'
      }
    ]
  },
  {
    id: 'turkish-match-fixing-2011-apito-dourado',
    year: 2011,
    eraLabel: 'Tháng 7/2011',
    category: 'match_fixing',
    severity: 'Cấm Dự Champions League',
    countryCode: 'TUR',
    location: 'Süper Lig · Thổ Nhĩ Kỳ',
    title: 'Cơn địa chấn Dàn xếp Tỷ số Thổ Nhĩ Kỳ 2011 — Nhà vô địch Fenerbahçe mất suất Champions League',
    parties: 'Fenerbahçe SK (Chủ tịch Aziz Yıldırım), Beşiktaş, Sivasspor & hơn 90 bị cáo',
    summary: 'Chỉ vài tuần sau khi Fenerbahçe vượt qua Trabzonspor nhờ hiệu số bàn thắng để vô địch Süper Lig 2010/11, cảnh sát Thổ Nhĩ Kỳ đồng loạt bắt giữ hơn 60 nhân vật bóng đá và UEFA lập tức loại nhà vô địch khỏi Champions League.',
    highlights: ['Fenerbahçe bị rút khỏi vòng bảng UEFA Champions League 2011/12 chỉ 24 giờ trước lễ bốc thăm', 'UEFA cấm Fenerbahçe dự cúp châu Âu thêm 2 mùa giải & cấm Beşiktaş 1 mùa (năm 2013)', 'Beşiktaş chủ động trả lại Cúp Quốc gia Thổ Nhĩ Kỳ 2011 trong thời gian điều tra'],
    chronicle: [
      {
        heading: '1. Cuộc đua vô địch 82 điểm nghẹt thở và cuộc đột kích ngày 03/07/2011',
        body: 'Mùa giải Süper Lig 2010/11 khép lại với kịch bản căng như dây đàn khi Fenerbahçe thắng tới 16 trên 17 vòng lượt về để san bằng 82 điểm và vượt qua Trabzonspor nhờ đối đầu. Thế nhưng sáng 03/07/2011, đơn vị chống tội phạm có tổ chức Istanbul mở 60 mũi đột kích bắt giữ Chủ tịch quyền lực của Fenerbahçe là Aziz Yıldırım cùng hàng chục lãnh đạo CLB, cầu thủ và người môi giới quanh nghi án thao túng hơn 19 trận đấu ở Süper Lig và giải Hạng Nhất.'
      },
      {
        heading: '2. Phán quyết của UEFA, CAS và bước ngoặt tư pháp phức tạp',
        body: 'Ngay trước lễ bốc thăm Champions League 2011/12 đúng 1 ngày, LĐBĐ Thổ Nhĩ Kỳ theo yêu cầu khẩn từ UEFA đã rút tên Fenerbahçe và trao suất dự vòng bảng cho Á quân Trabzonspor. Năm 2013, Ủy ban Kỷ luật UEFA và Tòa án Trọng tài Thể thao (CAS) giữ nguyên án cấm dự cúp châu Âu đối với cả Fenerbahçe (2 mùa) và Beşiktaş (1 mùa). Nhiều năm sau (2020–2021), tòa hình sự Thổ Nhĩ Kỳ hủy án ban đầu đối với Aziz Yıldırım do phát hiện sai phạm thu thập chứng cứ nghe lén của nhóm công tố cũ, biến vụ việc năm 2011 thành hồ sơ pháp lý phức tạp và gây chia rẽ nhất lịch sử bóng đá Thổ Nhĩ Kỳ.'
      }
    ]
  },
  {
    id: 'bacolod-sea-games-2005',
    year: 2005,
    eraLabel: 'Tháng 11 – 12/2005',
    category: 'match_fixing',
    severity: 'Cú Sốc Lịch Sử BĐ Việt Nam',
    countryCode: 'VIE',
    location: 'Bacolod, Philippines · SEA Games 23',
    title: 'Đại án Bán độ U23 tại Bacolod (SEA Games 2005) — Nỗi đau và cuộc đại phẫu bóng đá Việt Nam',
    parties: 'Nhóm 7 cầu thủ U23 Việt Nam tại SEA Games 23 (Văn Quyến, Quốc Vượng, Quốc Anh, Bật Hiếu, Phước Vĩnh, Hải Lâm, Văn Trương)',
    summary: 'Nhóm trụ cột thế hệ tài năng bậc nhất bóng đá Việt Nam thỏa thuận với giới cá cược giữ tỷ số thắng Myanmar đúng cách biệt 1 bàn — dẫn tới cuộc điều tra hình sự làm chấn động dư luận cả nước ngay khi đội vừa hạ cánh về sân bay.',
    highlights: ['7 tuyển thủ U23 Việt Nam bị khởi tố hình sự và nhận án kỷ luật treo giò từ VFF & FIFA', 'Kẻ chủ mưu Lê Quốc Vượng nhận án 6 năm tù giam (sau giảm án còn 4 năm); 6 cầu thủ khác hưởng án treo', 'Bước ngoặt thức tỉnh công tác giáo dục đạo đức & phòng chống tiêu cực của bóng đá chuyên nghiệp Việt Nam'],
    chronicle: [
      {
        heading: '1. Trận thắng Myanmar 1–0 bất thường tại sân Paglaum (Bacolod)',
        body: 'Bước vào SEA Games 23 cuối tháng 11/2005 tại Philippines sau những chiến thắng rực rỡ trước Singapore và Lào, U23 Việt Nam dưới sự dẫn dắt của HLV Alfred Riedl là ứng viên số một cho tấm HCV lịch sử. Tuy nhiên trước trận gặp đối thủ dưới cơ U23 Myanmar ngày 24/11/2005, tiền vệ trụ cột Lê Quốc Vượng đã móc nối với đường dây cá độ trong nước và lôi kéo nhóm đồng đội trụ cột thỏa thuận để U23 Việt Nam "chỉ thắng cách biệt 1 bàn" nhằm nhận hàng trăm triệu đồng tiền thưởng phi pháp.'
      },
      {
        heading: '2. Từ chiếc HCB tại Philippines đến lệnh triệu tập của C14',
        body: 'Trận đấu khép lại đúng với tỷ số 1–0 đầy bế tắc cho Việt Nam; sau đó U23 Việt Nam thắng Malaysia ở bán kết nhưng thua đậm Thái Lan 0–3 ở trận chung kết. Ngay trên chuyến tàu và chuyến bay trở về nước đầu tháng 12/2005, với tư liệu báo chí điều tra và nghiệp vụ của Cục Cảnh sát Hình sự (C14 - Bộ Công an), đường dây dàn xếp tỷ số tại Bacolod bị phanh phui hoàn toàn gây bàng hoàng cho hàng triệu người hâm mộ từng đặt trọn tình yêu vào "thần đồng" Phạm Văn Quyến.'
      },
      {
        heading: '3. Phán quyết nghiêm minh & Bài học xương máu',
        body: 'Tháng 1/2007, Tòa án Nhân dân TP.HCM tuyên phạt kẻ chủ mưu Lê Quốc Vượng 6 năm tù giam về tội tổ chức đánh bạc và đánh bạc; Phạm Văn Quyến, Lê Văn Trương, Trần Hải Lâm, Châu Lê Phước Vĩnh, Lê Bật Hiếu và Huỳnh Quốc Anh nhận các mức án tù treo cùng lệnh treo giò nhiều năm từ VFF và FIFA. Dù một số cầu thủ như Quốc Anh (sau này đoạt Quả Bóng Vàng Việt Nam 2012) hay Phước Vĩnh nỗ lực làm lại cuộc đời khi mãn hạn phạt, đại án Bacolod mãi mãi là lời cảnh tỉnh đắt giá nhất giúp bóng đá Việt Nam siết chặt kỷ luật để có được thế hệ vàng trong sạch một thập kỷ sau đó.'
      }
    ]
  },

  // ==========================================================================
  // 2. THAM NHŨNG THƯỢNG TẦNG, TÀI CHÍNH & QUẢN TRỊ (6)
  // ==========================================================================
  {
    id: 'fifa-gate-2015',
    year: 2015,
    eraLabel: 'Ngày 27/05/2015',
    category: 'governance',
    severity: 'Chấn Động Toàn Cầu',
    countryCode: 'SUI',
    location: 'Khách sạn Baur au Lac, Zurich (Thụy Sĩ) & New York (Mỹ)',
    title: 'Đại án Tham nhũng "FIFA Gate" 2015 — Cuộc đột kích lúc bình minh làm sụp đổ thượng tầng FIFA',
    parties: 'Hơn 40 quan chức cấp cao FIFA, CONCACAF, CONMEBOL (Jack Warner, Chuck Blazer, Jeffrey Webb...); Sepp Blatter & Michel Platini',
    summary: 'Rạng sáng 27/05/2015 ngay trước Đại hội bầu Chủ tịch FIFA, cảnh sát Thụy Sĩ phối hợp FBI ập vào khách sạn 5 sao Baur au Lac bắt giữ 7 phó chủ tịch & ủy viên điều hành FIFA trong bản cáo trạng hối lộ 150+ triệu USD suốt 24 năm!',
    highlights: ['Hơn 40 quan chức bóng đá cấp cao & lãnh đạo tập đoàn tiếp thị thể thao bị Bộ Tư pháp Mỹ truy tố', 'Chủ tịch FIFA Sepp Blatter phải tuyên bố từ chức chỉ 4 ngày sau khi vừa tái đắc cử', 'Cả Chủ tịch FIFA Blatter lẫn Chủ tịch UEFA Michel Platini đều bị cấm hoạt động bóng đá nhiều năm'],
    chronicle: [
      {
        heading: '1. Chiếc móc khóa ghi âm bí mật của Chuck Blazer và FBI',
        body: 'Từ năm 2011, Cục Điều tra Liên bang Mỹ (FBI) và Sở Thuế vụ Mỹ (IRS) phát hiện Tổng Thư ký quyền lực của CONCACAF kiêm Ủy viên Ban chấp hành FIFA là Chuck Blazer không khai thuế hàng chục triệu USD thu nhập bất minh (thậm chí thuê căn hộ hạng sang ở Trump Tower chỉ để... nuôi mèo!). Để giảm án, Blazer đồng ý làm nhân chứng ngầm mang thiết bị ghi âm siêu nhỏ ngụy trang trong chiếc móc chìa khóa đi dự các cuộc họp kín của giới chóp bu FIFA tại Olympic London 2012.'
      },
      {
        heading: '2. Bình minh ngày 27/05/2015 tại khách sạn Baur au Lac',
        body: 'Đúng 6 giờ sáng ngày 27/05/2015 tại Zurich — hai ngày trước cuộc bầu cử Chủ tịch FIFA nhiệm kỳ 5 của Sepp Blatter — cảnh sát Thụy Sĩ mặc thường phục tiến vào lễ tân khách sạn 5 sao Baur au Lac lấy chìa khóa phòng và dẫn giải các quan chức quyền lực bậc nhất bóng đá châu Mỹ (Jeffrey Webb, Eugenio Figueredo, Eduardo Li, José Maria Marin...) ra xe dưới những tấm ga trải giường trắng che ống kính báo chí quốc tế. Cùng giờ đó tại New York, Bộ trưởng Tư pháp Mỹ Loretta Lynch công bố bản cáo trạng 47 tội danh rửa tiền, gian lận chuyển khoản và tống tiền có hệ thống trị giá hơn 150 triệu USD quanh bản quyền Copa América, Gold Cup và vòng loại World Cup.'
      },
      {
        heading: '3. Sự sụp đổ của triều đại Blatter – Platini và cải tổ quản trị FIFA',
        body: 'Dù vẫn tái đắc cử ngày 29/05, sức ép hình sự khổng lồ buộc Sepp Blatter tuyên bố từ chức ngay ngày 02/06/2015 sau 17 năm nắm quyền tối cao. Tháng 10/2015, Văn phòng Công tố Thụy Sĩ mở thêm cuộc điều tra khoản thanh toán 2 triệu franc Thụy Sĩ không hợp đồng năm 2011 từ Blatter cho Chủ tịch UEFA Michel Platini (khi ấy là ứng viên số một kế nhiệm ghế Chủ tịch FIFA), khiến cả hai bị Ủy ban Đạo đức FIFA đình chỉ 8 năm (sau giảm còn 6 và 4 năm). Đại án FIFA Gate dẫn tới cuộc cải tổ hiến chương lớn nhất lịch sử FIFA năm 2016: giới hạn tối đa 3 nhiệm kỳ Chủ tịch, công khai lương thưởng và đưa quyền bầu chủ nhà World Cup ra toàn thể 211 liên đoàn thành viên.'
      }
    ]
  },
  {
    id: 'negreira-case-spain',
    year: 2023,
    eraLabel: '2001–2018 (Phanh phui 02/2023)',
    category: 'governance',
    severity: 'Điều Tra Tư Pháp Kéo Dài',
    countryCode: 'ESP',
    location: 'La Liga · Tây Ban Nha',
    title: 'Hồ sơ Vụ án Negreira — 17 năm thanh toán 7,3 triệu Euro cho Phó Chủ tịch Ủy ban Trọng tài TBN',
    parties: 'Cựu Phó Chủ tịch Ủy ban Kỹ thuật Trọng tài (CTA) José María Enríquez Negreira & các đời lãnh đạo FC Barcelona (2001–2018)',
    summary: 'Cuộc kiểm tra thuế của Cơ quan Thuế vụ Tây Ban Nha phát hiện các công ty của Phó Chủ tịch Ủy ban Trọng tài CTA Enríquez Negreira đã nhận tổng cộng hơn 7,3 triệu euro trong suốt 17 năm liên tiếp (2001–2018) dưới danh nghĩa "tư vấn báo cáo kỹ thuật trọng tài".',
    highlights: ['Tổng số tiền được Cơ quan Công tố ghi nhận: ~7,3 đến 8,4 triệu Euro giai đoạn 2001–2018', 'Chấm dứt đúng vào tháng 5/2018 — thời điểm ông Negreira rời ghế Phó Chủ tịch Ủy ban Trọng tài CTA', 'Vụ án tư pháp gây tranh luận dữ dội bậc nhất lịch sử La Liga hiện đại'],
    chronicle: [
      {
        heading: '1. Phát hiện từ cuộc thanh tra thuế công ty DASNIL 95',
        body: 'Tháng 2/2023, đài phát thanh Cadena SER (chương trình Qué T\'hi Jugues) tiết lộ Cơ quan Thuế vụ Tây Ban Nha trong quá trình kiểm toán công ty DASNIL 95 SL của ông José María Enríquez Negreira — cựu trọng tài La Liga giữ chức Phó Chủ tịch Ủy ban Kỹ thuật Trọng tài (CTA) thuộc LĐBĐ Hoàng gia Tây Ban Nha (RFEF) suốt từ năm 1994 đến 2018 — đã phát hiện các hóa đơn thanh toán đều đặn suốt 17 năm từ FC Barcelona qua 4 đời chủ tịch liên tiếp.'
      },
      {
        heading: '2. Lập luận đối lập giữa các bên trước Tòa án Barcelona',
        body: 'Tháng 3/2023, Viện Công tố chống tham nhũng Tây Ban Nha chính thức đệ đơn lên Tòa án điều tra số 1 Barcelona với cáo buộc xung đột lợi ích nghiêm trọng và nghi vấn tham nhũng trong lĩnh vực thể thao, lưu ý rằng các khoản chi dừng lại đúng thời điểm ông Negreira mất chức Phó Chủ tịch CTA năm 2018. Ở chiều ngược lại, phía FC Barcelona và các cựu lãnh đạo kiên quyết bác bỏ hoàn toàn mọi cáo buộc mua chuộc trọng tài hay dàn xếp kết quả trận đấu, khẳng định khoản chi chỉ dùng để thuê báo cáo phân tích phong cách cầm còi và tư vấn ứng xử trên sân của từng trọng tài thông qua con trai ông Negreira (người nộp hơn 600 báo cáo chuyên môn).'
      },
      {
        heading: '3. Hệ quả đối với hệ thống quản trị trọng tài Tây Ban Nha',
        body: 'Dù quá trình tố tụng tư pháp kéo dài nhiều năm với nhiều phán quyết thủ tục thượng thẩm (trong đó Tòa án hủy nhánh cáo buộc "đưa hối lộ công chức" hồi tháng 5/2024 nhưng vẫn tiếp tục điều tra nhánh tham nhũng thương mại thể thao), vụ Negreira đã đẩy căng thẳng giữa các CLB La Liga (đặc biệt là Real Madrid và RFEF) lên đỉnh điểm và buộc bóng đá Tây Ban Nha phải cải tổ toàn diện quy chế minh bạch, cấm tuyệt đối mọi quan chức ban trọng tài kinh doanh dịch vụ tư vấn cho bất kỳ CLB nào.'
      }
    ]
  },
  {
    id: 'european-super-league-48-hours-2021',
    year: 2021,
    eraLabel: '18 – 21/04/2021',
    category: 'governance',
    severity: 'Cơn Địa Chấn 48 Giờ',
    countryCode: 'ENG',
    location: 'Châu Âu (Anh · Tây Ban Nha · Ý)',
    title: 'Cuộc Ly Khai 48 Giờ Của "European Super League" — Khi người hâm mộ chặn đứng giải đấu tỷ đô',
    parties: '12 Siêu CLB Sáng lập (Big 6 Anh, Real Madrid, Barcelona, Atlético, Juventus, AC Milan, Inter) vs UEFA, FIFA & CĐV toàn cầu',
    summary: 'Đúng nửa đêm Chủ nhật 18/04/2021, 12 CLB giàu nhất châu Âu phát thông cáo ly khai khỏi Champions League để lập giải đấu khép kín không rớt hạng cho 15 thành viên cố định — nhưng sụp đổ chỉ sau 48 giờ trước biển người CĐV biểu tình!',
    highlights: ['Gói tài trợ cam kết khởi điểm 3,5 tỷ Euro từ ngân hàng đầu tư Mỹ JPMorgan Chase', 'Hàng nghìn CĐV Chelsea, Liverpool, Arsenal, Man Utd phong tỏa sân bóng phản đối chính chủ CLB mình', '9/12 CLB rút lui xin lỗi CĐV chỉ trong vòng 48–72 giờ; thúc đẩy thể thức Champions League 36 đội mới'],
    chronicle: [
      {
        heading: '1. Bản thông cáo nửa đêm gây sốc toàn thế giới bóng đá',
        body: 'Khuya ngày 18/04/2021, 12 câu lạc bộ hàng đầu châu Âu (Manchester United, Manchester City, Liverpool, Arsenal, Chelsea, Tottenham, Real Madrid, FC Barcelona, Atlético Madrid, Juventus, Inter Milan và AC Milan) bất ngờ công bố thành lập European Super League (ESL) do Florentino Pérez làm Chủ tịch và Andrea Agnelli làm Phó Chủ tịch. Điểm gây phẫn nộ nhất là mô hình "khép kín kiểu thể thao Mỹ": 15 CLB sáng lập sẽ mặc nhiên có suất dự giải trọn đời mỗi năm bất kể đứng thứ mấy ở giải VĐQG mà không bao giờ bị xuống hạng!'
      },
      {
        heading: '2. 48 giờ nổi dậy chưa từng có của cổ động viên và cầu thủ',
        body: 'Trái ngược dự tính của giới chủ tỷ phú, làn sóng phản đối bùng nổ dữ dội ngay từ chính các cầu thủ, HLV và CĐV ruột của 12 đội bóng ấy: HLV Pep Guardiola thẳng thắn tuyên bố "Thể thao không còn là thể thao nếu thành công được đảm bảo sẵn mà không sợ thất bại", đội trưởng Liverpool Jordan Henderson triệu tập cuộc họp toàn bộ thủ quân Premier League phản đối, còn tối 20/04/2021 hàng nghìn CĐV Chelsea chặn đứng xe buýt đội nhà trước cổng Stamford Bridge cho tới khi Cố vấn Petr Čech phải đích thân bước xuống xin mở đường.'
      },
      {
        heading: '3. Sự sụp đổ dây chuyền và hệ quả cải tổ cúp châu Âu',
        body: 'Ngay trong đêm 20/04 — chưa đầy 48 giờ sau khi ra mắt — toàn bộ 6 CLB Ngoại hạng Anh đồng loạt tuyên bố rút lui và gửi thư xin lỗi người hâm mộ, kéo theo Atlético Madrid, Inter Milan và AC Milan rút khỏi dự án sáng hôm sau. Chính cú chấn động Super League đã dẫn tới Đạo luật Quản trị Bóng đá Độc lập tại Vương quốc Anh bảo vệ quyền phủ quyết của CĐV, đồng thời thúc đẩy UEFA áp dụng thể thức "League Phase 36 đội" mới cho Champions League từ mùa 2024/25.'
      }
    ]
  },
  {
    id: 'parmalat-parma-bankruptcy',
    year: 2003,
    eraLabel: '2003 – 2015',
    category: 'governance',
    severity: 'Sụp Đổ Đế Chế Tài Chính',
    countryCode: 'ITA',
    location: 'Parma · Serie A, Italia',
    title: 'Đại án Tài chính Parmalat & Bi kịch sụp đổ xuống hạng Nghiệp dư của "Siêu Parma"',
    parties: 'Tập đoàn sữa Parmalat (Chủ tịch Calisto Tanzi) & CLB Parma AC / Parma FC',
    summary: 'Từng là một trong "Bảy chị em" hùng mạnh nhất Serie A thập niên 1990 giành 4 cúp châu Âu với Buffon, Cannavaro, Thuram, Crespo, Zola, Parma sụp đổ tan tành khi tập đoàn mẹ Parmalat lộ "hố đen" gian lận kế toán 14 tỷ Euro!',
    highlights: ['Vụ phá sản doanh nghiệp lớn nhất lịch sử châu Âu ("Enron của châu Âu" — nợ ẩn 14 tỷ Euro)', 'CLB Parma tiếp tục phá sản hoàn toàn năm 2015 đến mức phải đem bán đấu giá cả ghế phòng thay đồ và cúp UEFA!', 'Hồi sinh kỳ diệu từ giải nghiệp dư Serie D thăng 3 hạng liên tiếp trở lại Serie A'],
    chronicle: [
      {
        heading: '1. Ánh hào quang rực rỡ được bơm bằng hóa đơn ảo',
        body: 'Thập niên 1990, đội bóng tỉnh lẻ Parma vươn mình thành thế lực đáng gờm của châu Âu dưới sự hậu thuẫn của tập đoàn thực phẩm đa quốc gia Parmalat thuộc gia tộc Calisto Tanzi. Parma giành 2 UEFA Cup (1995, 1999), 1 Cúp C2 châu Âu (1993), 1 Siêu cúp châu Âu và 3 Coppa Italia với dàn sao trong mơ: Gianluigi Buffon, Fabio Cannavaro, Lilian Thuram, Juan Sebastián Verón, Hernán Crespo, Faustino Asprilla và Gianfranco Zola.'
      },
      {
        heading: '2. Tài khoản "ma" 3,95 tỷ Euro tại Bank of America và cuộc phá sản kép',
        body: 'Tháng 12/2003, ngân hàng Bank of America xác nhận tài liệu chứng nhận tài khoản tiền gửi 3,95 tỷ euro tại quần đảo Cayman của Parmalat thực chất là giấy tờ giả mạo cắt dán bằng máy quét! Khoản nợ khổng lồ 14 tỷ euro bị phanh phui khiến Calisto Tanzi lĩnh án 18 năm tù. Sống lay lắt qua nhiều đời chủ đổi tên, đến mùa 2014/15 Parma khánh kiệt đến mức không đủ tiền trả hóa đơn điện nước và thuê nhân viên an ninh mở sân Tardini, cầu thủ phải tự giặt áo tập và tự lái xe đi sân khách trước khi CLB chính thức phá sản xuống giải nghiệp dư Serie D hè 2015 — nơi CĐV địa phương đã góp tiền chuộc lại những chiếc cúp lịch sử và nâng đỡ đội bóng thăng 3 hạng liên tiếp trở lại Serie A.'
      }
    ]
  },
  {
    id: 'passaportopoli-serie-a-2001',
    year: 2001,
    eraLabel: '2000 – 2001',
    category: 'governance',
    severity: 'Giả Mạo Hộ Chiếu Châu Âu',
    countryCode: 'ITA',
    location: 'Serie A · Italia',
    title: 'Bê bối Hộ chiếu Giả "Passaportopoli" — Đường dây nhập tịch châu Âu khống của sao Nam Mỹ',
    parties: 'Inter Milan, AC Milan, Lazio, Udinese, AS Roma & hơn 14 cầu thủ ngoài EU (Álvaro Recoba, Dida, Juan Sebastián Verón...)',
    summary: 'Để lách quy định giới hạn tối đa cầu thủ ngoài Liên minh Châu Âu (non-EU), hàng loạt CLB Serie A và người đại diện đã sử dụng gia phả tổ tiên giả mạo để làm hộ chiếu Bồ Đào Nha, Tây Ban Nha và Ý bất hợp pháp.',
    highlights: ['14 cầu thủ Serie A bị đình chỉ thi đấu từ 4 tháng đến 1 năm (Recoba, Dida, Jorginho, Fábio Júnior...)', '6 CLB lớn của Ý bị phạt hành chính hàng tỷ lire và giám đốc điều hành bị cấm hành nghề', 'Buộc FIGC và Liên minh Châu Âu siết chặt cơ chế xác minh nguồn gốc nhập tịch cầu thủ'],
    chronicle: [
      {
        heading: '1. Cuộc kiểm tra hải quan tình cờ tại Ba Lan mở màn vụ đại án',
        body: 'Đầu thế kỷ 21, Serie A giới hạn nghiêm ngặt chỉ cho phép mỗi CLB đăng ký tối đa 5 cầu thủ ngoài khối EU (và tối đa 3 người trên sân). Khi trung vệ người Brazil Da Silva của Udinese bị cảnh sát biên phòng sân bay Warsaw (Ba Lan) phát hiện sử dụng hộ chiếu Bồ Đào Nha giả mạo lúc đi thi đấu UEFA Cup mùa thu năm 2000, Viện Công tố Udine và Rome đã lần ra cả một đường dây làm giả giấy khai sinh tổ tiên châu Âu cho hàng loạt ngôi sao Nam Mỹ.'
      },
      {
        heading: '2. Hàng loạt siêu sao dính vòng lao lý và hệ quả thay đổi luật quota',
        body: 'Ngôi sao lương cao nhất thế giới lúc bấy giờ là Álvaro Recoba (Uruguay, Inter Milan) cùng thủ thành Dida (Brazil, AC Milan) bị phát hiện mang hộ chiếu EU không hợp lệ, nhận án treo giò thi đấu tại Ý tới 1 năm (sau giảm xuống còn 4 tháng cộng án phạt tiền hàng triệu USD cho Inter, Milan, Udinese, Lazio). Riêng Juan Sebastián Verón (Lazio) được tòa tuyên trắng án năm 2007 trong khi người môi giới làm giấy tờ gia phả bị kết án giả mạo tài liệu. Ngay giữa mùa giải 2000/01, vụ bê bối buộc FIGC phải sửa đổi khẩn cấp quy chế hạn ngạch ngoại binh gây tranh cãi dữ dội trong cuộc đua Scudetto năm ấy.'
      }
    ]
  },
  {
    id: 'tevez-mascherano-tpo-2007',
    year: 2007,
    eraLabel: '2006/07 – Lệnh cấm FIFA 2015',
    category: 'governance',
    severity: 'Xóa Bỏ Luật Sở Hữu Thứ Ba',
    countryCode: 'ENG',
    location: 'Premier League · Anh',
    title: 'Vụ chuyển nhượng bí ẩn Tevez – Mascherano & Phán quyết cấm vĩnh viễn Sở hữu Bên thứ ba (TPO)',
    parties: 'West Ham United, Sheffield United, Quỹ đầu tư MSI (Kia Joorabchian), Carlos Tevez & Javier Mascherano',
    summary: 'Hai siêu sao trẻ sáng giá nhất ĐT Argentina bất ngờ cập bến đội bóng tầm trung West Ham ngày cuối chuyển nhượng 2006 bằng hợp đồng bí mật thuộc quyền kiểm soát của các quỹ đầu tư — châm ngòi vụ kiện 20 triệu Bảng và lệnh cấm TPO toàn cầu.',
    highlights: ['West Ham bị Premier League phạt tiền kỷ lục £5,5 triệu Bảng và phải bồi thường thêm ~£20 triệu cho Sheffield United', 'Carlos Tevez ghi 7 bàn trong 10 vòng cuối (có bàn thắng tại Old Trafford vòng 38) cứu West Ham trụ hạng thần kỳ', 'Trực tiếp dẫn tới quyết định lịch sử của FIFA năm 2015 cấm tuyệt đối Bên thứ ba sở hữu cầu thủ (TPO)'],
    chronicle: [
      {
        heading: '1. Cú sốc ngày 31/08/2006 làm ngỡ ngàng cả châu Âu',
        body: 'Trong khi Manchester United, Arsenal, Chelsea và Milan đều săn đón bộ đôi ngôi sao World Cup 2006 của Argentina là Carlos Tevez và Javier Mascherano (từ Corinthians), đúng ngày khóa sổ chuyển nhượng 31/08/2006 cả hai bất ngờ ra mắt tại... West Ham United! Sau đó cuộc điều tra của Premier League phanh phui rằng quyền kinh tế của hai cầu thủ không thuộc về CLB mà nằm trong tay liên doanh quỹ đầu tư bên thứ ba (MSI & Just Sports Inc) với các điều khoản bí mật cho phép bên thứ ba tự ý rút cầu thủ đi bất cứ lúc nào — vi phạm trực tiếp Quy tắc U18 của Ngoại hạng Anh.'
      },
      {
        heading: '2. Bàn thắng vòng cuối tại Old Trafford và lệnh cấm toàn cầu của FIFA',
        body: 'Tháng 4/2007, Premier League phạt West Ham số tiền kỷ lục 5,5 triệu bảng nhưng không trừ điểm, tạo điều kiện để Carlos Tevez tiếp tục ra sân ghi bàn duy nhất đánh bại nhà vô địch Man Utd 1–0 ngay tại Old Trafford ở vòng 38 giúp West Ham trụ hạng và đẩy Sheffield United rớt hạng. Sheffield United kiện thắng tại tòa trọng tài buộc West Ham phải bồi thường gần 20 triệu bảng ngoài tòa. Trọng đại hơn, vụ việc phơi bày nguy cơ các quỹ tài chính biến cầu thủ thành công cụ đầu cơ thao túng chuyển nhượng, buộc Premier League cấm ngay năm 2008 và FIFA chính thức cấm hoàn toàn quyền sở hữu bên thứ ba (TPO) trên toàn thế giới từ ngày 01/05/2015.'
      }
    ]
  },

  // ==========================================================================
  // 3. TRẬN CẦU TAI TIẾNG & QUYẾT ĐỊNH LÀM THAY ĐỔI LUẬT BÓNG ĐÁ (8)
  // ==========================================================================
  {
    id: 'disgrace-of-gijon-1982',
    year: 1982,
    eraLabel: 'Ngày 25/06/1982',
    category: 'controversial_match',
    severity: 'Thay Đổi Luật FIFA Vĩnh Viễn',
    countryCode: 'ESP',
    location: 'Sân El Molinón, Gijón · FIFA World Cup 1982',
    title: '"Nỗi Ô Nhục Gijón" (Tây Đức 1 – 0 Áo) — 80 phút đi bộ buộc FIFA đổi luật đá cùng giờ vòng cuối',
    parties: 'ĐTQG Tây Đức, ĐTQG Áo & Nạn nhân bị loại tức tưởi: ĐTQG Algeria',
    summary: 'Biết trước kết quả Algeria đã đá xong ngày hôm trước, Tây Đức mở tỷ số phút thứ 10 rồi cùng ĐT Áo... chuyền bóng qua lại không ai buồn tấn công suốt 80 phút còn lại để cả hai vừa khít hiệu số dắt tay nhau đi tiếp!',
    highlights: ['ĐT Algeria lần đầu dự World Cup gây chấn động thắng Tây Đức 2–1 nhưng bị loại vì đá trước 24 giờ', 'CĐV Tây Ban Nha trên khán đài vẫy khăn trắng, CĐV Algeria vẫy tiền giấy phản đối sự thông đồng ngầm', 'FIFA đổi luật vĩnh viễn từ World Cup 1986 tới nay: Mọi trận lượt cuối vòng bảng BẮT BUỘC phải đá cùng giờ!'],
    chronicle: [
      {
        heading: '1. Cơn địa chấn của Algeria và lỗ hổng lịch thi đấu lệch ngày',
        body: 'Tại bảng 2 World Cup 1982 trên đất Tây Ban Nha, đại diện châu Phi Algeria (với Rabah Madjer và Lakhdar Belloumi) tạo nên một trong những cú sốc lớn nhất lịch sử khi đánh bại ĐKVĐ châu Âu Tây Đức 2–1 ngay trận ra quân và thắng tiếp Chile 3–2 ở lượt cuối ngày 24/06. Thế nhưng vì lịch thi đấu thời ấy xếp trận Tây Đức – Áo diễn ra muộn hơn đúng 1 ngày (25/06), hai đội láng giềng nói tiếng Đức bước ra sân khi đã tính toán rõ: nếu Tây Đức thắng Áo với cách biệt 1 hoặc 2 bàn, cả Tây Đức và Áo sẽ cùng có 4 điểm và vượt qua hiệu số của Algeria để dắt tay nhau vào vòng hai!'
      },
      {
        heading: '2. 80 phút chuyền qua lại khiến chính bình luận viên Đức tắt micro',
        body: 'Ngay phút thứ 10, Horst Hrubesch đánh đầu mở tỷ số 1–0 cho Tây Đức. Từ khoảnh khắc ấy đến hết phút 90, cả 22 cầu thủ trên sân El Molinón gần như dừng hẳn mọi pha tranh chấp, chỉ chuyền bóng lòng vòng ở giữa sân và trả về cho thủ môn (trong hiệp hai gần như không có nổi một cú sút trúng đích nào!). Trên khán đài, khán giả Tây Ban Nha phẫn nộ đồng thanh hô vang "Fuera! Fuera!" (Cút đi!), CĐV Algeria giơ những tờ tiền giấy lên trời, BLV truyền hình quốc gia Áo Robert Seeger khuyên khán giả ở nhà... tắt tivi đi trong nửa giờ cuối, còn BLV huyền thoại Eberhard Stanjek của đài ARD Tây Đức từ chối bình luận vì xấu hổ!'
      },
      {
        heading: '3. Đạo luật mới vĩnh viễn của bóng đá thế giới',
        body: 'Vì không có bằng chứng văn bản chứng minh hai đội ký thỏa thuận trước trận nên FIFA không thể hủy kết quả (báo chí Đức gọi đây là "Hiệp ước không xâm lược Gijón" — Schande von Gijón). Tuy nhiên, ngay sau giải đấu, FIFA và UEFA đã ban hành điều luật bắt buộc áp dụng cho toàn bộ các giải đấu bóng đá trên toàn cầu từ EURO 1984 và World Cup 1986 tới tận ngày hôm nay: hai trận đấu ở lượt trận cuối cùng của mỗi bảng đấu bắt buộc phải khai cuộc cùng một thời điểm tới từng giây!'
      }
    ]
  },
  {
    id: 'byron-moreno-world-cup-2002',
    year: 2002,
    eraLabel: 'Ngày 18 & 22/06/2002',
    category: 'controversial_match',
    severity: 'Tranh Cãi Lớn Nhất World Cup',
    countryCode: 'KOR',
    location: 'Daejeon & Gwangju · FIFA World Cup 2002',
    title: 'Trọng tài Byron Moreno & Hai trận knock-out chấn động của Hàn Quốc trước Ý và Tây Ban Nha (2002)',
    parties: 'Trọng tài Byron Moreno (Ecuador), Gamal Al-Ghandour (Ai Cập), ĐTQG Hàn Quốc, ĐTQG Ý & ĐTQG Tây Ban Nha',
    summary: 'Liên tiếp trong 4 ngày tại Vòng 1/8 và Tứ kết World Cup 2002, hai cường quốc Ý và Tây Ban Nha bị từ chối tổng cộng 3 bàn thắng hợp lệ mười mươi cùng tấm thẻ đỏ oan nghiệt của Francesco Totti.',
    highlights: ['Ý bị thổi phạt đền đầu trận, làm ngơ cú đá vào đầu Maldini, đuổi Totti hiệp phụ & hủy bàn thắng vàng hợp lệ của Tommasi', 'Tứ kết 4 ngày sau: Tây Ban Nha tiếp tục bị từ chối 2 bàn thắng hợp lệ hoàn toàn trước Hàn Quốc', 'Năm 2010, cựu trọng tài Byron Moreno bị bắt tại sân bay JFK (New York) với hơn 6 kg heroin buộc quanh người!'],
    chronicle: [
      {
        heading: '1. Đêm Daejeon 18/06/2002 khiến cả nước Ý phẫn nộ suốt hai thập kỷ',
        body: 'Ở vòng 1/8 World Cup 2002 gặp đồng chủ nhà Hàn Quốc, ĐT Ý sớm dẫn 1–0 nhờ công Christian Vieri sau khi Buffon đẩy được quả phạt đền phút thứ 4 do trọng tài người Ecuador Byron Moreno thổi. Suốt trận đấu, Moreno bỏ qua hàng loạt pha phạm lỗi nguy hiểm (đỉnh điểm là pha vung chân đá thẳng vào gáy đội trưởng Paolo Maldini trong vòng cấm của Lee Chun-soo và pha đạp rách tất chảy máu đùi Zambrotta). Bước sang hiệp phụ sau khi Seol Ki-hyeon gỡ hòa 1–1 phút 88, phút 103 Francesco Totti bị va ngã trong vòng cấm nhưng Moreno lại rút thẻ vàng thứ hai đuổi số 10 của Ý khỏi sân vì "ăn vạ"; tiếp đó Damiano Tommasi băng xuống ghi Bàn thắng vàng mười mươi nhưng bị căng cờ việt vị sai lầm, trước khi Ahn Jung-hwan đánh đầu loại Azzurri ở phút 117!'
      },
      {
        heading: '2. Bi kịch lặp lại với Tây Ban Nha ở Tứ kết Gwangju & Đoạn kết của Moreno',
        body: 'Chỉ 4 ngày sau tại Tứ kết (22/06/2002) dưới tổ trọng tài của Gamal Al-Ghandour, đến lượt Tây Ban Nha bị từ chối tới hai bàn thắng hoàn toàn hợp lệ (trong đó ở hiệp phụ, Joaquin tạt bóng khi trái bóng vẫn còn nằm trọn trên vạch vôi biên ngang cho Fernando Morientes đánh đầu tung lưới nhưng trợ lý trọng tài Trinidad & Tobago vẫn phất cờ bóng đã ra ngoài!) khiến La Roja gục ngã trên chấm luân lưu. Về phần Byron Moreno, sau khi về Ecuador ông tiếp tục bị treo còi vì tự ý bù giờ tới... 13 phút giúp LDU Quito lội ngược dòng từ 2–3 thành thắng 4–3, trước khi giải nghệ và bị cảnh sát liên bang Mỹ bắt giữ năm 2010 tại sân bay JFK vì giấu 6,2 kg heroin trên người, lĩnh án 2 năm rưỡi tù tại Mỹ.'
      }
    ]
  },
  {
    id: 'thierry-henry-handball-ireland-2009',
    year: 2009,
    eraLabel: 'Ngày 18/11/2009',
    category: 'controversial_match',
    severity: 'Khủng Hoảng Ngoại Giao Thể Thao',
    countryCode: 'FRA',
    location: 'Stade de France, Paris · Play-off World Cup 2010',
    title: 'Bàn tay của Thierry Henry loại CH Ireland (2009) & Vụ chi 5 triệu Euro "dàn xếp im lặng" của FIFA',
    parties: 'Thierry Henry, ĐTQG Pháp, ĐTQG Cộng hòa Ireland (FAI) & Chủ tịch FIFA Sepp Blatter',
    summary: 'Phút 103 hiệp phụ trận play-off sinh tử giành vé đi Nam Phi, đội trưởng Pháp Thierry Henry dùng bàn tay trái vỗ bóng hai nhịp liên tiếp sát vạch biên ngang rồi căng ngang cho William Gallas ghi bàn loại tức tưởi Cộng hòa Ireland!',
    highlights: ['Henry thừa nhận ngay trên sân với hậu vệ Richard Dunne: "Tôi đã chạm tay, nhưng tôi không phải trọng tài"', 'Chính phủ Ireland đề nghị đá lại hoặc xin làm "Đội tuyển thứ 33" tại World Cup 2010 nhưng bị từ chối', 'Năm 2015, FAI xác nhận FIFA đã âm thầm chuyển cho LĐBĐ Ireland 5 triệu Euro để họ không khởi kiện pháp lý!'],
    chronicle: [
      {
        heading: '1. Pha bóng phút 103 tại Stade de France làm tan nát giấc mơ xanh',
        body: 'Thua Pháp 0–1 ở lượt đi tại Dublin, tuyển Cộng hòa Ireland của HLV lão làng Giovanni Trapattoni và đội trưởng Robbie Keane đã chơi trận cầu quả cảm bậc nhất lịch sử tại Paris tối 18/11/2009, thắng lại 1–0 trong 90 phút để kéo Les Bleus vào hiệp phụ. Phút 103, từ cú treo bóng dài của Florent Malouda sắp trôi hết đường biên ngang, đội trưởng Thierry Henry đã dùng bàn tay trái khống chế bóng hai lần rõ rệt để giữ bóng lại trước khi chuyền ngang một mét cho William Gallas đánh đầu nối gỡ hòa 1–1 (chung cuộc Pháp thắng 2–1). Tổ trọng tài Thụy Điển Martin Hansson bị che khuất tầm nhìn nên công nhận bàn thắng bất chấp sự uất ức tuyệt vọng của thủ môn Shay Given.'
      },
      {
        heading: '2. Khoản tiền 5 triệu Euro bí mật và chất xúc tác hướng tới VAR',
        body: 'Sự kiện biến thành cuộc tranh cãi cấp chính phủ giữa Thủ tướng Ireland Brian Cowen và Tổng thống Pháp Nicolas Sarkozy. Trong buổi họp báo của FIFA, Sepp Blatter thậm chí cười cợt tiết lộ yêu cầu xin làm "đội thứ 33 tại World Cup" của Ireland khiến dư luận càng phẫn nộ. Mãi đến khi đại án FIFA Gate nổ ra năm 2015, Giám đốc điều hành FAI John Delaney mới thừa nhận FIFA từng bí mật chuyển cho LĐBĐ Ireland khoản "vay không hoàn lại nếu không dự WC 2014" trị giá 5 triệu Euro để đổi lấy cam kết không kiện FIFA ra Tòa án Trọng tài Thể thao CAS! Vụ bóng chạm tay của Henry cũng trở thành một trong những ví dụ kinh điển nhất thúc đẩy IFAB phê chuẩn công nghệ Video Hỗ trợ Trọng tài (VAR) chín năm sau đó.'
      }
    ]
  },
  {
    id: 'battle-of-santiago-1962',
    year: 1962,
    eraLabel: 'Ngày 02/06/1962',
    category: 'controversial_match',
    severity: 'Bạo Lực Nhất Lịch Sử World Cup',
    countryCode: 'CHI',
    location: 'Estadio Nacional, Santiago · FIFA World Cup 1962',
    title: '"Trận Chiến Santiago" (Chile 2 – 0 Ý, 1962) — Cảnh sát vũ trang 4 lần tràn vào sân dẹp loạn',
    parties: 'ĐTQG Chile, ĐTQG Ý & Trọng tài người Anh Ken Aston',
    summary: 'Đài BBC giới thiệu bản tin phát lại trận đấu này là "màn phô diễn bóng đá ngu xuẩn, ghê tởm, tồi tệ và đáng hổ thẹn nhất từng diễn ra" — nơi các cầu thủ đấm vỡ mũi nhau và cảnh sát phải 4 lần vào sân áp giải!',
    highlights: ['Pha phạm lỗi đầu tiên xảy ra ở... giây thứ 12; cầu thủ đầu tiên bị đuổi phải mất 10 phút cảnh sát mới lôi được khỏi sân', 'Leonel Sánchez đấm thẳng tay làm gãy sống mũi Humberto Maschio ngay trên sân mà không bị truất quyền thi đấu', 'Chính trọng tài bắt trận này — Ken Aston — từ nỗi ám ảnh ấy đã phát minh ra Thẻ Vàng và Thẻ Đỏ!'],
    chronicle: [
      {
        heading: '1. Ngòi nổ từ những bài báo xúc phạm trước giờ bóng lăn',
        body: 'Hai năm trước World Cup 1962, đất nước Chile vừa hứng chịu trận động đất mạnh nhất lịch sử nhân loại (9,5 độ Richter tại Valdivia) khiến hạ tầng kiệt quệ. Hai phóng viên người Ý là Antonio Ghirelli và Corrado Pizzinelli gửi bài về nước mô tả thủ đô Santiago bằng những lời lẽ miệt thị nặng nề về đói nghèo và lạc hậu. Khi báo chí Chile dịch lại đăng trang nhất, hai nhà báo Ý phải trốn khỏi Chile trong đêm (một phóng viên Argentina bị đám đông ở quán bar đánh nhập viện vì bị nhận nhầm là người Ý!), biến cuộc chạm trán bảng 2 ngày 02/06/1962 thành thùng thuốc súng thực sự.'
      },
      {
        heading: '2. Võ đài quyền Anh dưới chân trọng tài Ken Aston',
        body: 'Chỉ 12 giây sau giao bóng pha chặt chém đầu tiên đã nổ ra. Phút thứ 8, Giorgio Ferrini (Ý) đá trả đũa Honorino Landa bị trọng tài Anh Ken Aston đuổi khỏi sân, nhưng Ferrini đứng lì từ chối ra ngoài buộc cảnh sát có vũ trang phải vây quanh áp giải. Cuối hiệp một, Leonel Sánchez (con trai của một nhà vô địch quyền Anh chuyên nghiệp Chile!) tung cú móc trái đấm gục Mario David nhưng trọng tài biên bị che khuất; vài phút sau khi Mario David bay người tung cước vào cổ Sánchez để trả thù thì Aston nhìn thấy và đuổi cầu thủ thứ hai của Ý! Sang hiệp hai, Sánchez tiếp tục tung cú đấm vỡ sống mũi Humberto Maschio trước khi Chile thắng 2–0 giữa 4 đợt can thiệp của cảnh sát chống bạo động. Bốn năm sau, chính Ken Aston đã sáng tạo ra Thẻ Vàng và Thẻ Đỏ để chấm dứt kỷ nguyên bạo lực hỗn loạn ấy.'
      }
    ]
  },
  {
    id: 'chelsea-barcelona-ovrebo-2009',
    year: 2009,
    eraLabel: 'Ngày 06/05/2009',
    category: 'controversial_match',
    severity: 'Đêm Tranh Cãi Nhất C1 Hiện Đại',
    countryCode: 'ENG',
    location: 'Stamford Bridge, London · Bán kết UEFA Champions League 2008/09',
    title: 'Đêm Stamford Bridge 2009 (Chelsea 1 – 1 Barcelona) & Cơn thịnh nộ của Didier Drogba với trọng tài Øvrebø',
    parties: 'Chelsea FC (Didier Drogba, Michael Ballack, Guus Hiddink), FC Barcelona & Trọng tài Tom Henning Øvrebø (Na Uy)',
    summary: 'Dẫn trước bằng siêu phẩm của Essien và chơi hơn người sau thẻ đỏ của Abidal, Chelsea bị trọng tài người Na Uy Tom Henning Øvrebø từ chối ít nhất 4 quả phạt đền trước khi Andrés Iniesta sút cháy lưới phút 90+3!',
    highlights: ['4–5 tình huống đòi phạt đền liên tiếp bị từ chối (pha kéo ngã Drogba, Malouda và 2 tình huống bóng chạm tay Piqué, Eto\'o)', 'Michael Ballack vừa chạy gào thét vừa rượt đuổi trọng tài Øvrebø suốt 40 mét dọc mặt sân', '10 năm sau, chính trọng tài Øvrebø thẳng thắn thừa nhận trên Marca: "Đó không phải ngày tốt nhất của tôi, lẽ ra Chelsea phải được hưởng phạt đền"'],
    chronicle: [
      {
        heading: '1. Chuỗi quyết định dồn nén cảm xúc đến tột cùng tại Tây London',
        body: 'Hòa 0–0 ở lượt đi tại Camp Nou, Chelsea của HLV tạm quyền Guus Hiddink khóa chặt hoàn toàn lối chơi Tiki-Taka của Pep Guardiola trong trận lượt về ngày 06/05/2009 và mở tỷ số ngay phút thứ 9 nhờ cú vô-lê sấm sét dội xà ngang của Michael Essien. Tuy nhiên xuyên suốt trận đấu, trọng tài Na Uy Tom Henning Øvrebø lần lượt xua tay từ chối hàng loạt pha phạm lỗi trong vòng cấm Barca: Dani Alves phạm lỗi với Malouda ngay trên vạch 16m50 (chỉ thổi phạt ngoài vòng cấm), Abidal kéo áo Drogba trong thế đối mặt, bàn tay dang rộng rõ mồn một của Gerard Piqué chặn pha qua người của Nicolas Anelka ở phút 82 và cú sút phút 90+5 của Michael Ballack đập trúng bắp tay giơ cao của Samuel Eto\'o!'
      },
      {
        heading: '2. Cú sút duy nhất trúng đích phút 90+3 của Iniesta và hệ lụy lịch sử',
        body: 'Đúng phút bù giờ 90+3 trong cú dứt điểm trúng đích đầu tiên của cả trận, Andrés Iniesta tung cú vuốt má ngoài từ rìa vòng cấm đưa Barcelona vào chung kết nhờ luật bàn thắng sân khách (và sau đó hoàn tất Cú ăn sáu lịch sử). Khi tiếng còi mãn cuộc vang lên, Didier Drogba đi giày dép lê lao thẳng về phía ống kính truyền hình trực tiếp toàn cầu gào lên câu nói khét tiếng dẫn tới án treo giò 4 trận cúp châu Âu (Bosingwa treo giò 3 trận), còn trọng tài Øvrebø phải được cảnh sát Anh hộ tống bí mật đổi khách sạn rời nước Anh trong đêm vì hàng nghìn lời đe dọa cực đoan.'
      }
    ]
  },
  {
    id: 'lampard-ghost-goal-2010-goal-line-tech',
    year: 2010,
    eraLabel: 'Ngày 27/06/2010',
    category: 'controversial_match',
    severity: 'Khai Sinh Công Nghệ Goal-Line',
    countryCode: 'ENG',
    location: 'Free State Stadium, Bloemfontein · FIFA World Cup 2010',
    title: '"Bàn Thắng Bị Đánh Cắp" Của Frank Lampard (World Cup 2010) — Giọt nước tràn ly khai sinh Goal-Line Technology',
    parties: 'Frank Lampard (ĐT Anh), Manuel Neuer (ĐT Đức), Trọng tài Jorge Larrionda & Chủ tịch FIFA Sepp Blatter',
    summary: 'Cú lốp bóng dội xà ngang của Frank Lampard đập thẳng xuống đất cách sau vạch vôi cầu môn tuyển Đức tới gần nửa mét trước mắt cả tỷ khán giả truyền hình, nhưng trọng tài vẫn cho trận đấu tiếp tục!',
    highlights: ['Trái bóng vượt qua hoàn toàn vạch cầu môn tới ~40–50 cm (gấp hơn 2 lần đường kính quả bóng!)', 'Nếu được công nhận, tuyển Anh đã gỡ hòa 2–2 ngay trước giờ nghỉ thay vì vỡ trận thua chung cuộc 1–4', 'Buộc Chủ tịch FIFA Sepp Blatter đảo ngược lập trường bảo thủ suốt 10 năm để phê chuẩn Công nghệ Goal-Line năm 2012'],
    chronicle: [
      {
        heading: '1. 38 giây làm thay đổi lập trường công nghệ của FIFA',
        body: 'Trong trận đại chiến kinh điển vòng 1/8 World Cup 2010 giữa Đức và Anh tại Bloemfontein ngày 27/06/2010, Đức dẫn trước 2–0 trước khi Matthew Upson đánh đầu rút ngắn tỷ số 1–2 ở phút 37. Chỉ đúng 52 giây sau tinh thần hưng phấn ấy, Frank Lampard tung cú lốp bóng tuyệt đẹp từ rìa vòng cấm vượt qua tầm với của thủ môn trẻ Manuel Neuer: bóng dội mép dưới xà ngang, đập thẳng xuống mặt cỏ phía bên trong khung thành cách vạch vôi trắng gần 50 cm rồi mới nảy ngược lên tay Neuer! Neuer lập tức ôm bóng phát nhanh lên trên như chưa có chuyện gì xảy ra, trong khi cả trọng tài chính người Uruguay Jorge Larrionda lẫn trợ lý Mauricio Espinosa đều đứng quá xa và không công nhận bàn gỡ hòa 2–2.'
      },
      {
        heading: '2. Lời xin lỗi hiếm hoi của Chủ tịch FIFA và cuộc cách mạng mắt thần Hawk-Eye',
        body: 'Sang hiệp hai khi Anh dâng cao tìm bàn gỡ, họ sập bẫy phản công của Thomas Müller và thảm bại 1–4. Trước đó chỉ vài tháng, Chủ tịch FIFA Sepp Blatter vẫn kiên quyết bác bỏ mọi đề xuất gắn chip hay camera cầu môn vì muốn giữ "yếu tố sai sót con người". Nhưng trước hình ảnh quay chậm rõ mồn một ở Bloemfontein (cộng thêm lỗi việt vị trận Argentina – Mexico tối cùng ngày!), Blatter buộc phải công khai xin lỗi LĐBĐ Anh ngay tại Nam Phi và mở lại hồ sơ công nghệ. Tháng 7/2012, IFAB chính thức thông qua Công nghệ Vạch vôi (Goal-Line Technology — truyền tín hiệu rung đồng hồ trọng tài trong chưa đầy 1 giây), chấm dứt vĩnh viễn mọi tranh cãi "bàn thắng ma" từ World Cup 2014 đến nay.'
      }
    ]
  },
  {
    id: 'argentina-peru-6-0-1978',
    year: 1978,
    eraLabel: 'Ngày 21/06/1978',
    category: 'controversial_match',
    severity: 'Nghi Án Chính Trị Lịch Sử',
    countryCode: 'ARG',
    location: 'Rosario · FIFA World Cup 1978',
    title: 'Nghi án Trận cầu Đêm Rosario: Argentina 6 – 0 Peru (World Cup 1978)',
    parties: 'ĐTQG Argentina, ĐTQG Peru (thủ môn sinh tại Argentina Ramón Quiroga) & Chính quyền quân sự Jorge Videla',
    summary: 'Thi đấu muộn hơn đối thủ cạnh tranh Brazil vài giờ đồng hồ, chủ nhà Argentina biết chính xác mình buộc phải thắng Peru từ 4 bàn cách biệt trở lên mới vào được Chung kết — và nghiền nát một Peru vốn cực kỳ chắc chắn với tỷ số 6–0!',
    highlights: ['Brazil thắng Ba Lan 3–1 vào buổi chiều, buộc Argentina phải thắng cách biệt tối thiểu +4 bàn vào buổi tối', 'Thủ môn bắt chính của ĐT Peru là Ramón Quiroga — người sinh ra ngay tại thành phố Rosario (Argentina)!', 'Tướng độc tài Jorge Videla cùng Cựu Ngoại trưởng Mỹ Henry Kissinger vào thẳng phòng thay đồ ĐT Peru trước giờ bóng lăn'],
    chronicle: [
      {
        heading: '1. Áp lực chính trị ngột ngạt và chuyến viếng thăm phòng thay đồ Peru',
        body: 'World Cup 1978 diễn ra tại Argentina đúng dưới thời chế độ chính quyền quân sự độc tài của Tướng Jorge Rafael Videla. Ở vòng bảng thứ hai tranh suất duy nhất vào thẳng Chung kết gặp Hà Lan, Brazil thi đấu lúc 16h45 chiều ngày 21/06 và đánh bại Ba Lan 3–1, đặt ra bài toán khốc liệt cho trận Argentina gặp Peru lúc 19h15 tối tại Rosario: chủ nhà buộc phải thắng cách biệt ít nhất 4 bàn! Ngay trước giờ ra sân, Tướng Videla đi cùng cựu Ngoại trưởng Mỹ Henry Kissinger bất ngờ bước vào tận phòng thay đồ của đội khách Peru để... nói lời chúc mừng "tình anh em đoàn kết Mỹ Latinh", khiến nhiều tuyển thủ Peru sau này thừa nhận cảm thấy bầu không khí áp lực nghẹt thở.'
      },
      {
        heading: '2. Chiến thắng 6–0 và những đồn đoán kéo dài gần nửa thế kỷ',
        body: 'Peru — đội trước đó từng đứng đầu bảng vượt qua cả Hà Lan lẫn Scotland ở vòng một — nhập cuộc có 2 cú sút dội cột dọc trong 15 phút đầu nhưng sau đó sụp đổ nhanh chóng trước các cú đúp của Mario Kempes và Leopoldo Luque, khép lại bằng tỷ số 6–0 đưa Argentina vào chung kết (nơi họ thắng tiếp Hà Lan 3–1 trong hiệp phụ để lần đầu vô địch thế giới). Suốt hàng chục năm sau, báo chí quốc tế liên tục đặt nghi vấn quanh khoản viện trợ 35.000 tấn ngũ cốc và mở phong tỏa tín dụng 50 triệu USD mà chính phủ Argentina dành cho Peru sau giải đấu, dù chưa bao giờ có bằng chứng pháp lý kết luận các cầu thủ trên sân dàn xếp tỷ số và Brazil đã gọi tên Argentina 1978 là "Campeão Moral" (còn người Brazil tự nhận mình là nhà vô địch tinh thần).'
      }
    ]
  },
  {
    id: 'brazil-argentina-anvisa-raid-2021',
    year: 2021,
    eraLabel: 'Ngày 05/09/2021',
    category: 'controversial_match',
    severity: 'Dừng Trận Đấu Phút Thứ 5',
    countryCode: 'BRA',
    location: 'Arena Corinthians, São Paulo · Vòng loại World Cup 2022',
    title: 'Cảnh sát & Nhân viên Y tế Brazil bước thẳng vào sân giải tán trận Siêu kinh điển Brazil – Argentina ở phút thứ 5',
    parties: 'Cơ quan Giám sát Y tế Quốc gia Brazil (ANVISA), ĐTQG Argentina (Emi Martínez, Romero, Lo Celso, Buendía) & ĐTQG Brazil',
    summary: 'Lần đầu tiên trong lịch sử hơn 100 năm đối đầu Superclásico, trận Vòng loại World Cup đang phát sóng trực tiếp toàn thế giới bị các viên chức y tế và cảnh sát Brazil đi thẳng vào mặt cỏ dừng trận đấu ở phút thứ 5 để trục xuất 4 cầu thủ khách!',
    highlights: ['Trận đấu bị đình chỉ vĩnh viễn ngay phút thứ 5 giây 08 trước hàng trăm triệu khán giả truyền hình trực tiếp', 'Lionel Messi khoác áo bib nhiếp ảnh gia bước ra sân chất vấn: "Chúng tôi ở khách sạn 3 ngày nay sao giờ các ông mới vào sân?"', 'FIFA phạt tiền cả hai LĐBĐ CBF & AFA và cuối cùng hủy bỏ hoàn toàn việc đá lại trận đấu'],
    chronicle: [
      {
        heading: '1. Tranh cãi quy định cách ly y tế thời kỳ đại dịch',
        body: 'Tháng 9/2021, quy định nhập cảnh phòng chống dịch của Cơ quan Giám sát Y tế Quốc gia Brazil (ANVISA) yêu cầu bất kỳ hành khách nào từng lưu trú tại Vương quốc Anh trong 14 ngày trước đó phải cách ly bắt buộc 14 ngày khi đặt chân tới Brazil. Trong đội hình Argentina bay từ Venezuela sang São Paulo có 4 ngôi sao đang thi đấu tại Ngoại hạng Anh là Emiliano Martínez, Cristian Romero, Giovani Lo Celso và Emiliano Buendía (trong khi 9 tuyển thủ Brazil chơi tại Ngoại hạng Anh đã không được CLB nhả về đợt ấy). Phía Argentina và CONMEBOL cho rằng đội tuyển được hưởng hành lang bong bóng thể thao miễn trừ đặc biệt của Nam Mỹ, còn ANVISA cáo buộc tờ khai nhập cảnh không kê khai điểm xuất phát từ Anh.'
      },
      {
        heading: '2. Khung cảnh siêu thực ở phút thứ 5 tại São Paulo',
        body: 'Dù đội tuyển Argentina đã lưu trú tập luyện tại São Paulo suốt 3 ngày, phải đến đúng phút thứ 5 khi bóng đang lăn trên sân Arena Corinthians (với Martínez, Romero và Lo Celso đều đá chính), các nhân viên ANVISA cùng Cảnh sát Liên bang mới bất ngờ bước vượt qua vạch vôi biên dọc vào thẳng sân yêu cầu giữ 4 cầu thủ! Toàn đội Argentina rút vào phòng thay đồ, Lionel Messi cởi áo đấu khoác tạm chiếc áo vest xanh của phóng viên ảnh bước ra trao đổi căng thẳng với Neymar, Dani Alves và giới chức. Sau gần một giờ gián đoạn, trận đấu bị hủy bỏ hoàn toàn — và vì sau đó cả Brazil lẫn Argentina đều sớm đoạt vé bất bại tới World Cup 2022 nên tháng 8/2022 cả hai LĐBĐ đạt thỏa thuận với FIFA hủy vĩnh viễn trận đá lại.'
      }
    ]
  },

  // ==========================================================================
  // 4. BIẾN CỐ CÁ NHÂN, GIẢ MẠO & TRÒ LỪA THẾ KỶ (6)
  // ==========================================================================
  {
    id: 'zidane-headbutt-materazzi-2006',
    year: 2006,
    eraLabel: 'Ngày 09/07/2006 (Phút 110)',
    category: 'player_deception',
    severity: 'Khoảnh Khắc Bi Kịch Nhất CK WC',
    countryCode: 'FRA',
    location: 'Olympiastadion Berlin · Chung kết FIFA World Cup 2006',
    title: 'Cú Húc Đầu Của Zinédine Zidane Vào Ngực Marco Materazzi Ở Phút 110 Trận Chung Kết World Cup 2006',
    parties: 'Zinédine Zidane (Đội trưởng ĐT Pháp), Marco Materazzi (ĐT Ý) & Trọng tài Horacio Elizondo',
    summary: 'Trong trận đấu cuối cùng của sự nghiệp trước khi giải nghệ — sau khi vừa sút phạt đền kiểu Panenka mở tỷ số — huyền thoại Zidane bất ngờ quay ngoắt lại húc thẳng đầu vào ngực trung vệ Materazzi, nhận thẻ đỏ bước qua chiếc Cúp Vàng!',
    highlights: ['Phút thứ 7: Zidane sút Panenka dội xà vào lưới Buffon · Phút 19: Chính Materazzi đánh đầu gỡ hòa 1–1', 'Phút 110 hiệp phụ: Thẻ đỏ thứ 28 và là dấu chấm hết cho sự nghiệp cầu thủ của một thiên tài', 'Bức ảnh Zidane cúi đầu bước ngang chiếc Cúp Vàng World Cup trở thành bức ảnh thể thao biểu tượng nhất thế kỷ 21'],
    chronicle: [
      {
        heading: '1. Hai nhân vật chính định đoạt toàn bộ kịch bản đêm Berlin',
        body: 'Trước thềm World Cup 2006, Zinédine Zidane (34 tuổi) đã tuyên bố sẽ treo giày vĩnh viễn ngay sau giải đấu. Anh chơi một kỳ World Cup hồi xuân kỳ diệu để đưa tuyển Pháp vào Chung kết gặp Ý tại Berlin đêm 09/07/2006 — và ngay phút thứ 7, Zizou thực hiện cú lốp bóng Panenka lạnh lùng đập mép dưới xà ngang hạ gục Gianluigi Buffon. Chỉ 12 phút sau, chính trung vệ Marco Materazzi (người vừa phạm lỗi dẫn đến quả 11m ấy) bật cao đánh đầu dũng mãnh gỡ hòa 1–1. Phút 104 hiệp phụ, Zidane lại suýt kết liễu trận đấu bằng cú đánh đầu cận thành buộc Buffon bay người cứu thua xuất thần.'
      },
      {
        heading: '2. Câu khiêu khích kéo áo và tấm thẻ đỏ định mệnh',
        body: 'Phút 110 khi bóng đang ở phần sân bên kia, Materazzi kéo áo kèm Zidane rồi Zidane buông lời mỉa mai: "Nếu thích áo của tôi đến thế thì hết trận tôi tặng cho". Materazzi lập tức đáp trả bằng câu nói xúc phạm nhắm vào chị gái của Zidane. Đi được vài bước, thủ quân nước Pháp khựng lại, xoay người 180 độ và lao tới húc trọn đỉnh đầu vào giữa lồng ngực khiến trung vệ cao 1m93 của Ý ngã vật ra sân! Trọng tài chính Horacio Elizondo không nhìn thấy nhưng sau khi tham khảo trọng tài thứ tư Luis Medina Cantalejo qua tai nghe (trong cơn phẫn nộ của BHL Pháp cáo buộc trọng tài xem màn hình phát lại bên đường biên), ông rút thẻ đỏ trực tiếp truất quyền thi đấu Zidane. Vắng người đội trưởng sút luân lưu số một, Pháp thất bại 3–5 trên chấm 11m dù Zidane vẫn được bầu chọn trao Quả Bóng Vàng World Cup 2006.'
      }
    ]
  },
  {
    id: 'eric-cantona-kungfu-kick-1995',
    year: 1995,
    eraLabel: 'Ngày 25/01/1995',
    category: 'player_deception',
    severity: 'Treo Giò 9 Tháng & Án Hình Sự',
    countryCode: 'ENG',
    location: 'Selhurst Park, London · Premier League 1994/95',
    title: 'Cú Đá Kung-Fu Của "King" Eric Cantona Vào Cổ Động Viên Tại Sân Selhurst Park (1995)',
    parties: 'Eric Cantona (Manchester United), CĐV Matthew Simmons (Crystal Palace) & Sir Alex Ferguson',
    summary: 'Trên đường rời sân sau khi nhận thẻ đỏ, ngôi sao số 7 của Man Utd bất ngờ bay người qua biển quảng cáo tung cú song phi Kung-Fu kèm một cú đấm vào cổ động viên đội chủ nhà vừa chạy xuống 11 hàng ghế buông lời nhục mạ!',
    highlights: ['Cantona bị treo giò toàn cầu suốt 9 tháng (mất chức vô địch Premier League 1994/95 vào tay Blackburn Rovers)', 'Bị Tòa án Anh tuyên 2 tuần tù giam (sau kháng cáo chuyển thành 120 giờ lao động công ích dạy bóng đá cho trẻ em)', 'Buổi họp báo duy nhất 1 câu nói triết lý về "đàn hải âu bay theo tàu đánh cá" trở thành huyền thoại văn hóa đại chúng'],
    chronicle: [
      {
        heading: '1. Giây phút mất kiểm soát làm rúng động cả Vương quốc Anh',
        body: 'Phút 48 trận Crystal Palace gặp Manchester United tối 25/01/1995 tại sân Selhurst Park, Eric Cantona bị hậu vệ Richard Shaw theo kèm kéo áo rát suốt hiệp một nên đá nguội trả đũa và nhận thẻ đỏ trực tiếp. Khi Cantona bẻ cổ áo dựng đứng bước dọc đường biên về hầm dưới sự hộ tống của nhân viên trang phục Norman Davies, một cổ động viên chủ nhà tên Matthew Simmons lao từ hàng ghế thứ 11 xuống sát rào chắn buông lời lăng mạ nặng nề nhắm vào quốc tịch Pháp và mẹ của anh. Tức thì, số 7 của Quỷ Đỏ bật nhảy lên không trung tung cú đá bay kiểu Kung-Fu thẳng vào ngực Simmons!'
      },
      {
        heading: '2. Câu nói "Đàn hải âu" và màn trở lại vĩ đại của Nhà Vua',
        body: 'Man Utd chủ động treo giò nội bộ Cantona hết mùa trước khi FA nâng mức phạt lên 9 tháng cấm thi đấu trên toàn thế giới (đến 30/09/1995), còn tòa hình sự Croydon tuyên phạt 2 tuần tù giam trước khi tòa phúc thẩm đổi thành 120 giờ lao động công ích. Trong buổi họp báo chật cứng hàng trăm phóng viên vây kín, Cantona bước vào ngồi xuống, nhấp ngụm nước và đọc chậm rãi đúng một câu: "Khi đàn hải âu bay theo chiếc tàu đánh cá, đó là vì chúng nghĩ rằng cá mòi sẽ được ném xuống biển. Xin cảm ơn!" rồi đứng dậy bước thẳng ra ngoài. Khi Sir Alex Ferguson đích thân phóng mô-tô tại Paris thuyết phục anh không giải nghệ, Cantona trở lại tháng 10/1995 (ghi bàn ngay trận tái xuất hòa Liverpool 2–2) và dẫn dắt lứa trẻ Class of \'92 của Man Utd lội ngược dòng kém Newcastle 12 điểm để giành Cú đúp Premier League & FA Cup 1995/96!'
      }
    ]
  },
  {
    id: 'maradona-doping-usa-1994',
    year: 1994,
    eraLabel: 'Ngày 25 – 30/06/1994',
    category: 'player_deception',
    severity: 'Trục Xuất Khỏi World Cup',
    countryCode: 'ARG',
    location: 'Boston / Dallas · FIFA World Cup 1994 (Mỹ)',
    title: 'Cú Sốc Doping Ephedrine Của Diego Maradona Tại World Cup 1994 & Câu Nói "Họ Đã Chặt Đứt Đôi Chân Tôi"',
    parties: 'Diego Armando Maradona, ĐTQG Argentina (LĐBĐ AFA Julio Grondona) & FIFA',
    summary: 'Vừa giảm 12 kg để tái xuất kỳ diệu với bàn thắng hét vang vào ống kính trước Hy Lạp, hình ảnh nữ y tá nắm tay dẫn Maradona rời sân Foxborough kiểm tra doping đã trở thành đoạn kết bi thương cho sự nghiệp World Cup của "Cậu bé Vàng".',
    highlights: ['Mẫu thử nước tiểu sau trận thắng Nigeria 2–1 dương tính với 5 hợp chất thuộc nhóm chất kích thích Ephedrine', 'FIFA đình chỉ thi đấu 15 tháng — trận gặp Nigeria (25/06/1994) trở thành lần cuối cùng Maradona khoác áo ĐT Argentina', 'Mất linh hồn số 10, ứng viên vô địch Argentina lập tức sụp đổ thua liền Bulgaria & Romania và dừng bước ở vòng 1/8'],
    chronicle: [
      {
        heading: '1. Màn hồi sinh rực rỡ tại Mỹ và cái nắm tay của nữ y tá Sue Carpenter',
        body: 'Sau án treo giò 15 tháng năm 1991 tại Napoli, ít ai tin Diego Maradona ở tuổi 33 có thể dự World Cup 1994 cho tới khi Argentina cầu viện ông vượt qua vòng play-off gặp Úc. Trải qua khóa ép cân khắc nghiệt giảm hơn 12 kg trước giải, Maradona chơi hai trận mở màn bảng D làm mê hoặc cả nước Mỹ: ghi siêu phẩm phối hợp tam giác vào lưới Hy Lạp (với màn ăn mừng mắt mở to gầm lên sát ống kính máy quay truyền hình) rồi kiến tạo hai bàn giúp Argentina thắng ngược Nigeria 2–1 ngày 25/06 tại Foxborough. Ngay khi trận đấu khép lại, cả thế giới thấy một nữ nhân viên y tế mặc áo blouse trắng bước vào trong sân tươi cười nắm tay dẫn Maradona đi lấy mẫu kiểm tra doping ngẫu nhiên.'
      },
      {
        heading: '2. Năm hoạt chất Ephedrine và giọt nước mắt tại Dallas',
        body: 'Bốn ngày sau tại đại bản doanh Dallas, kết quả xét nghiệm cả mẫu A lẫn mẫu B xác nhận mẫu thử của Maradona chứa 5 biến thể của chất cấm Ephedrine (một chất hỗ trợ giảm cân và thông mũi có trong lọ thực phẩm bổ sung Ripped Fuel mua tại Mỹ mà HLV thể lực cá nhân Daniel Cerrini đưa nhầm phiên bản không bán ở Argentina). Để tránh nguy cơ cả đội tuyển bị phạt nặng, Chủ tịch AFA Julio Grondona rút tên Maradona khỏi giải trước khi FIFA tuyên án cấm thi đấu 15 tháng. Ngồi trước micro truyền hình Argentina với đôi mắt đỏ hoe, huyền thoại số 10 nghẹn ngào để lại câu nói xé lòng đi vào từ điển bóng đá Nam Mỹ: "Me cortaron las piernas" — "Họ đã chặt đứt đôi chân của tôi rồi!"'
      }
    ]
  },
  {
    id: 'roberto-rojas-razor-blade-1989',
    year: 1989,
    eraLabel: 'Ngày 03/09/1989',
    category: 'player_deception',
    severity: 'Cấm Thi Đấu Suốt Đời & Cấm ĐTQG Dự WC',
    countryCode: 'CHI',
    location: 'Sân Maracanã, Rio de Janeiro · Vòng loại World Cup 1990',
    title: 'Màn Kịch Lưỡi Dao Lam "El Condorazo" (1989) — Thủ môn Chile tự rạch mặt đổ vạ pháo sáng Brazil',
    parties: 'Thủ môn đội trưởng Roberto "Cóndor" Rojas, ĐTQG Chile, CĐV Rosenery Mello & Phóng viên ảnh Ricardo Alfieri',
    summary: 'Bị Brazil dẫn 0–1 và đứng trước nguy cơ mất vé đi Italia \'90, thủ môn đội trưởng tuyển Chile giả vờ ngã gục trúng pháo sáng rồi lén rút lưỡi dao cạo giấu trong găng tay tự rạch trán đầm đìa máu để đòi FIFA xử Brazil thua trắng!',
    highlights: ['Một nhiếp ảnh gia Argentina chụp trúng bức ảnh quyết định chứng minh quả pháo sáng rơi cách Rojas tới hơn 1 mét!', 'Thủ môn Roberto Rojas, HLV Orlando Aravena và bác sĩ đội tuyển bị FIFA cấm tham gia bóng đá SUỐT ĐỜI', 'ĐTQG Chile bị xử thua 0–2 và bị FIFA cấm tham dự toàn bộ Vòng loại FIFA World Cup 1994!'],
    chronicle: [
      {
        heading: '1. Quả pháo sáng từ khán đài Maracanã và vũng máu trên mặt cỏ',
        body: 'Ngày 03/09/1989 tại chảo lửa Maracanã, trận quyết đấu tranh tấm vé duy nhất của bảng 3 Nam Mỹ đi World Cup 1990 buộc Chile phải thắng, trong khi chủ nhà Brazil chỉ cần hòa. Phút 49, Careca ghi bàn mở tỷ số 1–0 cho Brazil đẩy Chile vào chân tường. Phút 67, một nữ cổ động viên Brazil trên khán đài tên Rosenery Mello đốt một quả pháo sáng tín hiệu hàng hải ném xuống khu vực gần vòng cấm địa Chile. Khói lửa bốc lên, máy quay truyền hình quay sang đã thấy thủ môn danh tiếng bậc nhất Nam Mỹ lúc bấy giờ là đội trưởng Roberto "El Cóndor" Rojas nằm vật dưới sân với khuôn mặt bê bết máu tươi! Toàn đội Chile lập tức khiêng Rojas rời sân và từ chối đá tiếp, yêu cầu FIFA xử thua chủ nhà Brazil hoặc đá lại trên sân trung lập vì mất an toàn.'
      },
      {
        heading: '2. Bức ảnh vạch trần lưỡi dao lam giấu trong găng tay bắt bóng',
        body: 'Khi cả đất nước Chile đang biểu tình trước Đại sứ quán Brazil ở Santiago để đòi công lý cho người đội trưởng "anh hùng", nhiếp ảnh gia thể thao người Argentina Ricardo Alfieri đã rửa cuộn phim chụp liên thanh đúng khoảnh khắc quả pháo sáng bay từ khán đài xuống: chuỗi ảnh cho thấy rõ mồn một quả pháo rơi chạm đất và bốc khói cách vị trí đứng của Roberto Rojas tới hơn 1,2 mét — hoàn toàn không hề chạm vào người anh! Kết hợp giám định pháp y của cảnh sát Brazil xác nhận vết thương trên lông mày trái là vết cắt sắc ngọt của kim loại chứ không có bất kỳ dấu vết bỏng thuốc súng nào, Rojas và bác sĩ Daniel Rodríguez cuối cùng phải cúi đầu thú nhận kế hoạch đã bàn tính trước: giấu một mảnh lưỡi dao cạo râu bên trong cổ găng tay để chờ cơ hội giả tai nạn! FIFA lập tức tuyên án phạt nặng chưa từng có: cấm thi đấu suốt đời đối với Rojas (mãi năm 2001 mới được ân xá để làm HLV thủ môn cho São Paulo) và cấm toàn bộ ĐTQG Chile dự kỳ World Cup 1994 kế tiếp.'
      }
    ]
  },
  {
    id: 'fake-togo-national-team-bahrain-2010',
    year: 2010,
    eraLabel: 'Ngày 07/09/2010',
    category: 'player_deception',
    severity: 'Mạo Danh Cả Một Đội Tuyển QG',
    countryCode: 'TOG',
    location: 'Sân vận động Quốc gia Bahrain, Manama',
    title: 'Vụ "Đội Tuyển Quốc Gia Togo Giả Mạo" Bay Sang Đá Giao Hữu Chính Thức Với ĐT Bahrain (2010)',
    parties: 'LĐBĐ Bahrain, Bộ Thể thao Togo, Cựu HLV Bana Tchanilé & "Ông trùm dàn xếp toàn cầu" Wilson Raj Perumal',
    summary: 'Hát quốc ca, trao cờ lưu niệm và thi đấu đủ 90 phút trận giao hữu quốc tế cấp FIFA (thua Bahrain 0–3) — nhưng hôm sau Chính phủ và LĐBĐ Togo bàng hoàng tuyên bố họ... chưa hề cử bất kỳ đội tuyển nào sang Bahrain!',
    highlights: ['HLV tuyển Bahrain Josef Hickersberger nghi ngờ ngay trong trận vì "cầu thủ Togo thở dốc không đủ thể lực chạy hết hiệp 1"', 'Bộ trưởng Thể thao Togo phải cầu cứu FIFA điều tra vì không nhận ra nổi mặt bất kỳ cầu thủ nào trong ảnh chụp đội hình!', 'Sau này trùm dàn xếp tỷ số quốc tế Wilson Raj Perumal thú nhận chính hắn đã thuê công ty đại diện giả lập nguyên cả một ĐTQG!'],
    chronicle: [
      {
        heading: '1. Trận giao hữu quốc tế kỳ quặc nhất thế kỷ 21 tại Manama',
        body: 'Ngày 07/09/2010 tại thủ đô Manama, Đội tuyển Quốc gia Bahrain tổ chức trận giao hữu quốc tế chính thức gặp "Đội tuyển Quốc gia Togo" nhằm chuẩn bị cho Giải vô địch Tây Á. Nghi thức chào cờ, cử quốc ca hai nước diễn ra trang trọng và chủ nhà Bahrain dễ dàng giành chiến thắng 3–0. Sau trận, HLV trưởng người Áo của Bahrain là Josef Hickersberger than phiền trên báo chí rằng trận đấu quá vô bổ vì các cầu thủ khách chơi rời rạc như người nghiệp dư và hết sạch thể lực chỉ sau 30 phút. Chỉ đúng 4 ngày trước đó, ĐTQG Togo thật vừa đá vòng loại AFCON tại Botswana — và khi đọc bản tin thắng 3–0 của báo chí Trung Đông, Chủ tịch Ủy ban lâm thời LĐBĐ Togo Seiyi Memene cùng Bộ trưởng Thể thao Christophe Tchao sững sờ tuyên bố toàn bộ tuyển thủ Togo đã bay thẳng về CLB châu Âu và quê nhà chứ không có ai đặt chân tới Bahrain!'
      },
      {
        heading: '2. Chân tướng màn kịch của "vua dàn xếp" Wilson Raj Perumal',
        body: 'Cuộc điều tra phát hiện LĐBĐ Bahrain đã đặt lịch thông qua một đại lý tổ chức trận đấu quen biết mà không biết giấy ủy quyền con dấu đã bị làm giả. Cựu HLV tuyển Togo Bana Tchanilé (người trước đó vừa bị Togo treo giò 2 năm vì lén đưa một đội trẻ sang Ai Cập đá giải giao hữu!) đã phối hợp với đường dây của trùm cá cược quốc tế người Singapore Wilson Raj Perumal (kẻ sau này bị bắt tại Phần Lan năm 2011) tập hợp khoảng 18 cầu thủ hạng dưới và cầu thủ tự do không tên tuổi ở Tây Phi, mặc áo đấu Togo bay sang Manama thi đấu chỉ để đảm bảo trận đấu diễn ra đúng kèo cược "trên 2,5 bàn thắng" trên thị trường cá cược châu Á! Tchanilé sau đó bị LĐBĐ Togo nâng án cấm tham gia bóng đá lên 3 năm.'
      }
    ]
  },
  {
    id: 'carlos-kaiser-20-year-fake-footballer',
    year: 1986,
    eraLabel: '1979 – 1999 (20 năm)',
    category: 'player_deception',
    severity: 'Siêu Lừa Hài Hước Nhất Lịch Sử',
    countryCode: 'BRA',
    location: 'Rio de Janeiro (Brazil), Pháp, Mỹ & Mexico',
    title: 'Carlos Kaiser — "Siêu Lừa Thế Kỷ" Ký Hợp Đồng Với Hàng Loạt CLB Lớn Suốt 20 Năm Mà Không Ghi Nổi 1 Bàn Thắng',
    parties: 'Carlos Henrique Raposo ("Kaiser") & các CLB Botafogo, Flamengo, Fluminense, Vasco da Gama, Bangu, Gazélec Ajaccio...',
    summary: 'Muốn hưởng trọn cuộc sống hào nhoáng của ngôi sao bóng đá nhưng lại... ghét phải đá bóng thật, Carlos Kaiser dùng mạng lưới bạn thân siêu sao, báo giấy thời chưa có Internet và những màn giả chấn thương thiên tài để sống nghề cầu thủ suốt 2 thập kỷ!',
    highlights: ['Khoác áo cả 4 đại gia bang Rio (Botafogo, Flamengo, Fluminense, Vasco) cùng CLB Pháp Gazélec Ajaccio mà gần như không đá trận nào', 'Dùng chiếc điện thoại di động đồ chơi nói tiếng Anh bồi giả vờ được CLB châu Âu săn đón cho đồng đội nghe thấy', 'Khi bị Chủ tịch CLB Bangu ép tung vào sân, anh nhảy lên khán đài gây sự với CĐV đối phương để lĩnh thẻ đỏ trước khi phải chạm bóng!'],
    chronicle: [
      {
        heading: '1. Lợi dụng kỷ nguyên trước Internet và tình bạn với những huyền thoại thật',
        body: 'Thập niên 1980 khi chưa có Internet, YouTube hay cơ sở dữ liệu video toàn cầu, các giám đốc CLB chỉ thẩm định tân binh qua tin đồn truyền miệng và các bài cắt báo giấy. Carlos Henrique Raposo — người mang biệt danh "Kaiser" vì vóc dáng thể hình rắn chắc trông giống Franz Beckenbauer — đã kết thân cực kỳ khéo léo với dàn siêu sao thật sự của tuyển Brazil như Carlos Alberto Torres, Romário, Bebeto, Renato Gaúcho, Ricardo Rocha và Zico. Bất cứ khi nào bạn thân ký hợp đồng với một CLB lớn, họ đều giới thiệu cho chủ tịch ký kèm hợp đồng thử việc ngắn hạn 3–6 tháng với "tiền đạo tài năng vừa trở về từ nước ngoài Carlos Kaiser" (kèm bức ảnh anh mặc áo CLB Puebla hay Independiente — nơi tình cờ có một cầu thủ Argentina trùng tên Carlos Enrique vừa vô địch Copa Libertadores 1984!).'
      },
      {
        heading: '2. Tuyệt chiêu "đứt gân kheo" và tấm thẻ đỏ ngay lúc khởi động ở Bangu',
        body: 'Mỗi khi ký xong hợp đồng, Kaiser lập tức xin tập thể lực riêng 1 tháng để lấy lại cảm giác bóng, rồi đúng buổi tập đối kháng đầu tiên anh sẽ nhờ đồng đội chuyền một đường bóng mạnh để anh sút vọt xà, ôm chặt mặt sau đùi hét lên đau đớn — thời chưa có máy chụp cộng hưởng từ MRI phổ biến, bác sĩ nào cũng chỉ có thể cho anh nghỉ dưỡng thương hết hạn hợp đồng! Khi sang Pháp ra mắt CLB Gazélec Ajaccio trước hàng trăm CĐV đòi xem anh biểu diễn kỹ thuật, Kaiser nhanh trí sút hết toàn bộ rổ bóng tập lên khán đài tặng CĐV làm quà lưu niệm và hôn lên logo CLB khiến buổi tập biến thành... buổi giao lưu ký tặng mà không cần đỡ một quả bóng nào!'
      },
      {
        heading: '3. Lời xin lỗi làm tan chảy ông trùm Castor de Andrade',
        body: 'Nguy hiểm nhất là lần khoác áo CLB Bangu của ông trùm khét tiếng Castor de Andrade: đang ngồi ghế dự bị khi đội nhà bị dẫn 0–2, Castor gọi bộ đàm ép HLV phải tung "tân binh Kaiser" vào sân gỡ hòa. Biết nếu bước vào chạm bóng sẽ lộ tẩy ngay lập tức là mình không biết đá bóng chuyên nghiệp, ngay lúc chạy khởi động dọc đường biên Kaiser đã nhảy qua rào lao vào cãi nhau tay đôi với nhóm CĐV đối phương đang chửi rủa đội nhà — khiến trọng tài rút thẻ đỏ đuổi anh khỏi sân trước cả khi kịp vào thay người! Khi ông chủ Castor giận dữ lao xuống phòng thay đồ chất vấn, Kaiser rưng rưng nước mắt nói: "Chúa đã cướp đi cha mẹ tôi nhưng ban cho tôi một người cha thứ hai là ngài. CĐV trên khán đài dám chửi ngài là tên trộm cắp nên tôi không kìm nổi lòng phải bảo vệ danh dự cho ngài!". Cảm động đến rơi lệ, ông chủ Bangu ôm chầm lấy Kaiser và... gia hạn hợp đồng tăng lương gấp đôi cho anh thêm 6 tháng!'
      }
    ]
  }
];
