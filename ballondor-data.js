// ============================================================================
// CƠ SỞ DỮ LIỆU QUẢ BÓNG VÀNG (BALLON D'OR HALL OF FAME: 1956 – 2026)
// Đầy đủ 70 kỳ trao giải (1956–2026) + hồ sơ chi tiết toàn bộ 47 chủ nhân Quả bóng Vàng
// ============================================================================
window.BALLONDOR_HISTORY = [
  { year: 2026, id: 'kane', name: 'Harry Kane', code: 'ENG', club: 'Bayern Munich', titleNo: 1, runnerUp: 'Kylian Mbappé (Pháp)', third: 'Lamine Yamal (Tây Ban Nha)', note: 'Mùa giải săn bàn bùng nổ cùng Bayern Munich và chiến dịch Hạng Ba FIFA World Cup 2026 xuất sắc cùng Tam Sư.' },
  { year: 2025, id: 'dembele', name: 'Ousmane Dembélé', code: 'FRA', club: 'Paris Saint-Germain', titleNo: 1, runnerUp: 'Lamine Yamal (Tây Ban Nha)', third: 'Vitinha (Bồ Đào Nha)', note: 'Ngôi sao số 1 đưa PSG lần đầu lên đỉnh UEFA Champions League 2024/25 cùng cú ăn ba lịch sử.' },
  { year: 2024, id: 'rodri', name: 'Rodri', code: 'ESP', club: 'Manchester City', titleNo: 1, runnerUp: 'Vinícius Júnior (Brazil)', third: 'Jude Bellingham (Anh)', note: 'Cầu thủ xuất sắc nhất EURO 2024 và hòn đá tảng bất bại 74 trận cùng Man City vô địch 4 Premier League liên tiếp.' },
  { year: 2023, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'PSG / Inter Miami', titleNo: 8, runnerUp: 'Erling Haaland (Na Uy)', third: 'Kylian Mbappé (Pháp)', note: 'Kỷ lục Quả bóng Vàng thứ 8 sau chiến tích vô địch FIFA World Cup 2022 huyền thoại tại Qatar (Quả bóng Vàng World Cup).' },
  { year: 2022, id: 'benzema', name: 'Karim Benzema', code: 'FRA', club: 'Real Madrid', titleNo: 1, runnerUp: 'Sadio Mané (Senegal)', third: 'Kevin De Bruyne (Bỉ)', note: 'Chiến dịch Champions League 2021/22 vĩ đại nhất sự nghiệp (15 bàn, 2 hat-trick liên tiếp vòng knock-out) & vô địch La Liga.' },
  { year: 2021, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'Barcelona / PSG', titleNo: 7, runnerUp: 'Robert Lewandowski (Ba Lan)', third: 'Jorginho (Ý)', note: 'Lần đầu vô địch Copa América 2021 cùng ĐT Argentina (Vua phá lưới & Cầu thủ xuất sắc nhất giải) + Pichichi La Liga.' },
  { year: 2019, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'FC Barcelona', titleNo: 6, runnerUp: 'Virgil van Dijk (Hà Lan)', third: 'Cristiano Ronaldo (Bồ Đào Nha)', note: 'Giành Chiếc giày Vàng châu Âu thứ 6 (36 bàn La Liga) và vô địch La Liga, vượt mốc 6 Quả bóng Vàng.' },
  { year: 2018, id: 'modric', name: 'Luka Modrić', code: 'CRO', club: 'Real Madrid', titleNo: 1, runnerUp: 'Cristiano Ronaldo (Bồ Đào Nha)', third: 'Antoine Griezmann (Pháp)', note: 'Vô địch Champions League thứ 3 liên tiếp cùng Real Madrid và giành Quả bóng Vàng World Cup 2018 đưa Croatia vào Chung kết.' },
  { year: 2017, id: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', code: 'POR', club: 'Real Madrid', titleNo: 5, runnerUp: 'Lionel Messi (Argentina)', third: 'Neymar (Brazil)', note: 'Cú đúp Chung kết Champions League 2017 trước Juventus, Vua phá lưới UCL (12 bàn) và vô địch La Liga.' },
  { year: 2016, id: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', code: 'POR', club: 'Real Madrid', titleNo: 4, runnerUp: 'Lionel Messi (Argentina)', third: 'Antoine Griezmann (Pháp)', note: 'Năm rực rỡ nhất sự nghiệp: vô địch cả UEFA Champions League 2016 (16 bàn) lẫn UEFA EURO 2016 cùng Bồ Đào Nha.' },
  { year: 2015, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'FC Barcelona', titleNo: 5, runnerUp: 'Cristiano Ronaldo (Bồ Đào Nha)', third: 'Neymar (Brazil)', note: 'Cú ăn ba lịch sử 2014/15 cùng bộ ba MSN (Champions League, La Liga, Copa del Rey) và 58 bàn trên mọi đấu trường.' },
  { year: 2014, id: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', code: 'POR', club: 'Real Madrid', titleNo: 3, runnerUp: 'Lionel Messi (Argentina)', third: 'Manuel Neuer (Đức)', note: 'Kỷ lục 17 bàn trong một mùa Champions League mang về danh hiệu La Décima thứ 10 cho Real Madrid.' },
  { year: 2013, id: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', code: 'POR', club: 'Real Madrid', titleNo: 2, runnerUp: 'Lionel Messi (Argentina)', third: 'Franck Ribéry (Pháp)', note: 'Ghi 69 bàn thắng trong năm 2013, đỉnh cao là cú hat-trick play-off đưa Bồ Đào Nha tới World Cup 2014.' },
  { year: 2012, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'FC Barcelona', titleNo: 4, runnerUp: 'Cristiano Ronaldo (Bồ Đào Nha)', third: 'Andrés Iniesta (Tây Ban Nha)', note: 'Lập kỷ lục Guinness vô tiền khoáng hậu: 91 bàn thắng trong một năm dương lịch & 50 bàn một mùa La Liga.' },
  { year: 2011, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'FC Barcelona', titleNo: 3, runnerUp: 'Cristiano Ronaldo (Bồ Đào Nha)', third: 'Xavi (Tây Ban Nha)', note: 'Thống trị Champions League 2011 (MVP Chung kết tại Wembley), La Liga và FIFA Club World Cup.' },
  { year: 2010, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'FC Barcelona', titleNo: 2, runnerUp: 'Andrés Iniesta (Tây Ban Nha)', third: 'Xavi (Tây Ban Nha)', note: 'Giành Chiếc giày Vàng châu Âu đầu tiên (34 bàn) cùng 3 cầu thủ trưởng thành từ La Masia chiếm trọn Top 3.' },
  { year: 2009, id: 'messi', name: 'Lionel Messi', code: 'ARG', club: 'FC Barcelona', titleNo: 1, runnerUp: 'Cristiano Ronaldo (Bồ Đào Nha)', third: 'Xavi (Tây Ban Nha)', note: 'Cú ăn sáu lịch sử 2009 cùng Barcelona (đánh đầu ghi bàn Chung kết UCL tại Rome) — Quả bóng Vàng đầu tiên của Messi.' },
  { year: 2008, id: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', code: 'POR', club: 'Manchester United', titleNo: 1, runnerUp: 'Lionel Messi (Argentina)', third: 'Fernando Torres (Tây Ban Nha)', note: 'Ghi 42 bàn/mùa, giành cú đúp Premier League – Champions League và Chiếc giày Vàng châu Âu cùng Man United.' },
  { year: 2007, id: 'kaka', name: 'Kaká', code: 'BRA', club: 'AC Milan', titleNo: 1, runnerUp: 'Cristiano Ronaldo (Bồ Đào Nha)', third: 'Lionel Messi (Argentina)', note: 'Vua phá lưới Champions League (10 bàn) đưa AC Milan đăng quang tại Athens — ngôi sao sáng nhất châu Âu 2007.' },
  { year: 2006, id: 'cannavaro', name: 'Fabio Cannavaro', code: 'ITA', club: 'Juventus / Real Madrid', titleNo: 1, runnerUp: 'Gianluigi Buffon (Ý)', third: 'Thierry Henry (Pháp)', note: 'Đội trưởng dẫn dắt tuyển Ý vô địch FIFA World Cup 2006 với hàng thủ thép huyền thoại.' },
  { year: 2005, id: 'ronaldinho', name: 'Ronaldinho', code: 'BRA', club: 'FC Barcelona', titleNo: 1, runnerUp: 'Frank Lampard (Anh)', third: 'Steven Gerrard (Anh)', note: 'Vô địch La Liga và chinh phục cả thế giới bằng thứ bóng đá ma thuật (được sân Bernabéu đứng dậy vỗ tay).' },
  { year: 2004, id: 'shevchenko', name: 'Andriy Shevchenko', code: 'UKR', club: 'AC Milan', titleNo: 1, runnerUp: 'Deco (Bồ Đào Nha)', third: 'Ronaldinho (Brazil)', note: 'Vua phá lưới Serie A (24 bàn) giúp AC Milan đoạt Scudetto 2003/04 đầy thuyết phục.' },
  { year: 2003, id: 'nedved', name: 'Pavel Nedvěd', code: 'CZE', club: 'Juventus', titleNo: 1, runnerUp: 'Thierry Henry (Pháp)', third: 'Paolo Maldini (Ý)', note: 'Linh hồn đưa Juventus vô địch Serie A và lọt vào Chung kết UEFA Champions League 2003.' },
  { year: 2002, id: 'ronaldo-r9', name: 'Ronaldo Nazário', code: 'BRA', club: 'Inter Milan / Real Madrid', titleNo: 2, runnerUp: 'Roberto Carlos (Brazil)', third: 'Oliver Kahn (Đức)', note: 'Màn trở lại vĩ đại nhất lịch sử: 8 bàn giành Chiếc giày Vàng và cú đúp Chung kết World Cup 2002.' },
  { year: 2001, id: 'owen', name: 'Michael Owen', code: 'ENG', club: 'Liverpool FC', titleNo: 1, runnerUp: 'Raúl (Tây Ban Nha)', third: 'Oliver Kahn (Đức)', note: 'Cú ăn năm cúp cùng Liverpool 2001 (FA Cup, UEFA Cup, League Cup…) và hat-trick hạ Đức 5–1 tại Munich.' },
  { year: 2000, id: 'figo', name: 'Luís Figo', code: 'POR', club: 'Barcelona / Real Madrid', titleNo: 1, runnerUp: 'Zinedine Zidane (Pháp)', third: 'Andriy Shevchenko (Ukraine)', note: 'Dẫn dắt Bồ Đào Nha vào Bán kết EURO 2000 và trở thành bom tấn Galáctico đầu tiên tại Real Madrid.' },
  { year: 1999, id: 'rivaldo', name: 'Rivaldo', code: 'BRA', club: 'FC Barcelona', titleNo: 1, runnerUp: 'David Beckham (Anh)', third: 'Andriy Shevchenko (Ukraine)', note: 'Vô địch La Liga cùng Barcelona và tỏa sáng rực rỡ đoạt MVP + Vua phá lưới Copa América 1999.' },
  { year: 1998, id: 'zidane', name: 'Zinedine Zidane', code: 'FRA', club: 'Juventus', titleNo: 1, runnerUp: 'Davor Šuker (Croatia)', third: 'Ronaldo (Brazil)', note: 'Cú đúp đánh đầu ở Chung kết World Cup 1998 mang về chức vô địch thế giới đầu tiên cho ĐT Pháp.' },
  { year: 1997, id: 'ronaldo-r9', name: 'Ronaldo Nazário', code: 'BRA', club: 'Barcelona / Inter Milan', titleNo: 1, runnerUp: 'Predrag Mijatović (Nam Tư)', third: 'Zinedine Zidane (Pháp)', note: 'Chủ nhân Quả bóng Vàng trẻ nhất lịch sử (21 tuổi 3 tháng) sau mùa giải 47 bàn/49 trận cho Barcelona.' },
  { year: 1996, id: 'sammer', name: 'Matthias Sammer', code: 'GER', club: 'Borussia Dortmund', titleNo: 1, runnerUp: 'Ronaldo (Brazil)', third: 'Alan Shearer (Anh)', note: 'Cầu thủ xuất sắc nhất UEFA EURO 1996 trong vai trò Libero đưa ĐT Đức đăng quang tại Wembley.' },
  { year: 1995, id: 'weah', name: 'George Weah', code: 'LBR', club: 'PSG / AC Milan', titleNo: 1, runnerUp: 'Jürgen Klinsmann (Đức)', third: 'Jari Litmanen (Phần Lan)', note: 'Cầu thủ ngoài châu Âu & châu Phi đầu tiên đoạt Quả bóng Vàng ngay năm giải mở rộng toàn cầu.' },
  { year: 1994, id: 'stoichkov', name: 'Hristo Stoichkov', code: 'BUL', club: 'FC Barcelona', titleNo: 1, runnerUp: 'Roberto Baggio (Ý)', third: 'Paolo Maldini (Ý)', note: 'Chiếc giày Vàng World Cup 1994 (6 bàn) dẫn dắt Bulgaria làm nên kỳ tích Bán kết và vô địch La Liga.' },
  { year: 1993, id: 'roberto-baggio', name: 'Roberto Baggio', code: 'ITA', club: 'Juventus', titleNo: 1, runnerUp: 'Dennis Bergkamp (Hà Lan)', third: 'Eric Cantona (Pháp)', note: 'Đưa Juventus vô địch UEFA Cup 1993 với phong độ nghệ sĩ đỉnh cao.' },
  { year: 1992, id: 'van-basten', name: 'Marco van Basten', code: 'NED', club: 'AC Milan', titleNo: 3, runnerUp: 'Hristo Stoichkov (Bulgaria)', third: 'Dennis Bergkamp (Hà Lan)', note: 'Vua phá lưới Serie A giúp AC Milan vô địch bất bại cả mùa 1991/92, cân bằng kỷ lục 3 Quả bóng Vàng.' },
  { year: 1991, id: 'papin', name: 'Jean-Pierre Papin', code: 'FRA', club: 'Olympique de Marseille', titleNo: 1, runnerUp: 'Dejan Savićević / Darko Pančev / Matthäus', third: '—', note: 'Vua phá lưới Cúp C1 châu Âu và 5 lần liên tiếp Vua phá lưới Ligue 1 với những cú vô-lê “Papinade”.' },
  { year: 1990, id: 'matthaus', name: 'Lothar Matthäus', code: 'GER', club: 'Inter Milan', titleNo: 1, runnerUp: 'Salvatore Schillaci (Ý)', third: 'Andreas Brehme (Đức)', note: 'Đội trưởng vĩ đại dẫn dắt Tây Đức vô địch FIFA World Cup 1990 tại Ý.' },
  { year: 1989, id: 'van-basten', name: 'Marco van Basten', code: 'NED', club: 'AC Milan', titleNo: 2, runnerUp: 'Franco Baresi (Ý)', third: 'Frank Rijkaard (Hà Lan)', note: 'Cú đúp ở Chung kết Cúp C1 1989 (Milan 4–0 Steaua) — AC Milan chiếm trọn cả Top 3 Quả bóng Vàng.' },
  { year: 1988, id: 'van-basten', name: 'Marco van Basten', code: 'NED', club: 'AC Milan', titleNo: 1, runnerUp: 'Ruud Gullit (Hà Lan)', third: 'Frank Rijkaard (Hà Lan)', note: 'Siêu phẩm vô-lê Chung kết EURO 1988 và chức vô địch Serie A — bộ ba Hà Lan bay thống trị Top 3.' },
  { year: 1987, id: 'gullit', name: 'Ruud Gullit', code: 'NED', club: 'PSV / AC Milan', titleNo: 1, runnerUp: 'Paulo Futre (Bồ Đào Nha)', third: 'Emilio Butragueño (Tây Ban Nha)', note: 'Vô địch Hà Lan cùng PSV và khuấy đảo Serie A trong màu áo AC Milan.' },
  { year: 1986, id: 'belanov', name: 'Igor Belanov', code: 'UKR', club: 'Dynamo Kyiv', titleNo: 1, runnerUp: 'Gary Lineker (Anh)', third: 'Emilio Butragueño (Tây Ban Nha)', note: 'Vô địch UEFA Cup Winners\' Cup 1986 cùng Dynamo Kyiv và lập hat-trick ấn tượng tại World Cup 1986.' },
  { year: 1985, id: 'platini', name: 'Michel Platini', code: 'FRA', club: 'Juventus', titleNo: 3, runnerUp: 'Preben Elkjær (Đan Mạch)', third: 'Bernd Schuster (Đức)', note: 'Người đầu tiên lập kỳ tích 3 Quả bóng Vàng liên tiếp sau chức vô địch Cúp C1 châu Âu 1985.' },
  { year: 1984, id: 'platini', name: 'Michel Platini', code: 'FRA', club: 'Juventus', titleNo: 2, runnerUp: 'Jean Tigana (Pháp)', third: 'Preben Elkjær (Đan Mạch)', note: 'Kỷ lục 9 bàn trong 5 trận đưa ĐT Pháp lần đầu vô địch UEFA EURO 1984.' },
  { year: 1983, id: 'platini', name: 'Michel Platini', code: 'FRA', club: 'Juventus', titleNo: 1, runnerUp: 'Kenny Dalglish (Scotland)', third: 'Allan Simonsen (Đan Mạch)', note: 'Vua phá lưới Serie A ngay mùa đầu tại Ý và tỏa sáng cùng Juventus.' },
  { year: 1982, id: 'paolo-rossi', name: 'Paolo Rossi', code: 'ITA', club: 'Juventus', titleNo: 1, runnerUp: 'Alain Giresse (Pháp)', third: 'Zbigniew Boniek (Ba Lan)', note: 'Ghi 6 bàn (hat-trick loại Brazil, cú đúp Bán kết, bàn mở tỉ số Chung kết) giành cả QBV World Cup & QBV châu Âu.' },
  { year: 1981, id: 'rummenigge', name: 'Karl-Heinz Rummenigge', code: 'GER', club: 'Bayern Munich', titleNo: 2, runnerUp: 'Paul Breitner (Đức)', third: 'Bernd Schuster (Đức)', note: '2 năm liên tiếp giành Quả bóng Vàng và Vua phá lưới Bundesliga cùng Bayern Munich.' },
  { year: 1980, id: 'rummenigge', name: 'Karl-Heinz Rummenigge', code: 'GER', club: 'Bayern Munich', titleNo: 1, runnerUp: 'Bernd Schuster (Đức)', third: 'Michel Platini (Pháp)', note: 'Đưa Tây Đức vô địch UEFA EURO 1980 và vô địch Bundesliga cùng Bayern Munich.' },
  { year: 1979, id: 'keegan', name: 'Kevin Keegan', code: 'ENG', club: 'Hamburger SV', titleNo: 2, runnerUp: 'Karl-Heinz Rummenigge (Đức)', third: 'Ruud Krol (Hà Lan)', note: 'Giúp Hamburger SV vô địch Bundesliga 1978/79 và bảo vệ thành công Quả bóng Vàng.' },
  { year: 1978, id: 'keegan', name: 'Kevin Keegan', code: 'ENG', club: 'Hamburger SV', titleNo: 1, runnerUp: 'Hans Krankl (Áo)', third: 'Rob Rensenbrink (Hà Lan)', note: 'Trở thành ngôi sao sáng nhất Bundesliga sau khi rời Liverpool sang Hamburger SV.' },
  { year: 1977, id: 'simonsen', name: 'Allan Simonsen', code: 'DEN', club: 'Borussia Mönchengladbach', titleNo: 1, runnerUp: 'Kevin Keegan (Anh)', third: 'Michel Platini (Pháp)', note: 'Người Đan Mạch duy nhất đoạt Quả bóng Vàng — cầu thủ duy nhất ghi bàn ở Chung kết cả 3 cúp châu Âu (C1, C2, C3).' },
  { year: 1976, id: 'beckenbauer', name: 'Franz Beckenbauer', code: 'GER', club: 'Bayern Munich', titleNo: 2, runnerUp: 'Rob Rensenbrink (Hà Lan)', third: 'Ivo Viktor (Tiệp Khắc)', note: 'Hoàn tất cú hat-trick vô địch Cúp C1 châu Âu liên tiếp (1974–1976) cùng Bayern Munich.' },
  { year: 1975, id: 'blokhin', name: 'Oleg Blokhin', code: 'UKR', club: 'Dynamo Kyiv', titleNo: 1, runnerUp: 'Franz Beckenbauer (Đức)', third: 'Johan Cruyff (Hà Lan)', note: 'Dẫn dắt Dynamo Kyiv vô địch Cup Winners\' Cup và hạ Bayern Munich của Beckenbauer ở Siêu cúp châu Âu.' },
  { year: 1974, id: 'cruyff', name: 'Johan Cruyff', code: 'NED', club: 'FC Barcelona', titleNo: 3, runnerUp: 'Franz Beckenbauer (Đức)', third: 'Kazimierz Deyna (Ba Lan)', note: 'Người đầu tiên giành 3 Quả bóng Vàng sau chiến tích La Liga cùng Barca và Quả bóng Vàng World Cup 1974.' },
  { year: 1973, id: 'cruyff', name: 'Johan Cruyff', code: 'NED', club: 'Ajax / Barcelona', titleNo: 2, runnerUp: 'Dino Zoff (Ý)', third: 'Gerd Müller (Đức)', note: 'Hoàn tất cú hat-trick Cúp C1 châu Âu liên tiếp cùng Ajax Amsterdam trước khi gia nhập Barcelona.' },
  { year: 1972, id: 'beckenbauer', name: 'Franz Beckenbauer', code: 'GER', club: 'Bayern Munich', titleNo: 1, runnerUp: 'Gerd Müller / Günter Netzer (Đức)', third: '—', note: 'Đội trưởng Tây Đức vô địch EURO 1972 — lần đầu tiên một hậu vệ đoạt Quả bóng Vàng.' },
  { year: 1971, id: 'cruyff', name: 'Johan Cruyff', code: 'NED', club: 'AFC Ajax', titleNo: 1, runnerUp: 'Sandro Mazzola (Ý)', third: 'George Best (Bắc Ireland)', note: 'Mở ra kỷ nguyên Bóng đá Tổng lực bằng chức vô địch Cúp C1 châu Âu đầu tiên của Ajax.' },
  { year: 1970, id: 'gerd-muller', name: 'Gerd Müller', code: 'GER', club: 'Bayern Munich', titleNo: 1, runnerUp: 'Bobby Moore (Anh)', third: 'Luigi Riva (Ý)', note: 'Chiếc giày Vàng World Cup 1970 (10 bàn) và Chiếc giày Vàng châu Âu (38 bàn Bundesliga).' },
  { year: 1969, id: 'rivera', name: 'Gianni Rivera', code: 'ITA', club: 'AC Milan', titleNo: 1, runnerUp: 'Luigi Riva (Ý)', third: 'Gerd Müller (Đức)', note: '“Cậu bé Vàng” đầu tiên của nước Ý dẫn dắt AC Milan vô địch Cúp C1 châu Âu 1969 (4–1 Ajax).' },
  { year: 1968, id: 'george-best', name: 'George Best', code: 'NIR', club: 'Manchester United', titleNo: 1, runnerUp: 'Bobby Charlton (Anh)', third: 'Dragan Džajić (Nam Tư)', note: 'Chói sáng ở tuổi 22 giúp Man United trở thành CLB Anh đầu tiên vô địch Cúp C1 châu Âu.' },
  { year: 1967, id: 'florian-albert', name: 'Flórián Albert', code: 'HUN', club: 'Ferencváros', titleNo: 1, runnerUp: 'Bobby Charlton (Anh)', third: 'Jimmy Johnstone (Scotland)', note: '“Hoàng đế” bóng đá Hungary — người Hungary duy nhất trong lịch sử đoạt Quả bóng Vàng.' },
  { year: 1966, id: 'bobby-charlton', name: 'Sir Bobby Charlton', code: 'ENG', club: 'Manchester United', titleNo: 1, runnerUp: 'Eusébio (Bồ Đào Nha)', third: 'Franz Beckenbauer (Đức)', note: 'Quả bóng Vàng World Cup 1966 đưa tuyển Anh lần đầu lên ngôi vô địch thế giới.' },
  { year: 1965, id: 'eusebio', name: 'Eusébio', code: 'POR', club: 'SL Benfica', titleNo: 1, runnerUp: 'Giacinto Facchetti (Ý)', third: 'Luis Suárez (Tây Ban Nha)', note: '“Báo đen” thống trị bóng đá Bồ Đào Nha và đưa Benfica vào Chung kết Cúp C1 châu Âu.' },
  { year: 1964, id: 'denis-law', name: 'Denis Law', code: 'SCO', club: 'Manchester United', titleNo: 1, runnerUp: 'Luis Suárez (Tây Ban Nha)', third: 'Amancio (Tây Ban Nha)', note: '“The King” của Old Trafford — cầu thủ Scotland duy nhất từng giành Quả bóng Vàng (46 bàn/mùa).' },
  { year: 1963, id: 'yashin', name: 'Lev Yashin', code: 'RUS', club: 'Dynamo Moscow', titleNo: 1, runnerUp: 'Gianni Rivera (Ý)', third: 'Jimmy Greaves (Anh)', note: 'Thủ môn duy nhất trong lịch sử bóng đá thế giới giành Quả bóng Vàng.' },
  { year: 1962, id: 'masopust', name: 'Josef Masopust', code: 'CZE', club: 'Dukla Prague', titleNo: 1, runnerUp: 'Eusébio (Bồ Đào Nha)', third: 'Karl-Heinz Schnellinger (Đức)', note: 'Ghi bàn mở tỉ số ở Chung kết World Cup 1962 giúp Tiệp Khắc giành Á quân thế giới.' },
  { year: 1961, id: 'sivori', name: 'Omar Sívori', code: 'ITA', club: 'Juventus', titleNo: 1, runnerUp: 'Luis Suárez (Tây Ban Nha)', third: 'Johnny Haynes (Anh)', note: 'Nghệ sĩ gốc Argentina vô địch Serie A cùng Juventus và ghi 6 bàn trong một trận Derby d\'Italia trước Inter.' },
  { year: 1960, id: 'luis-suarez-esp', name: 'Luis Suárez Miramontes', code: 'ESP', club: 'FC Barcelona', titleNo: 1, runnerUp: 'Ferenc Puskás (Hungary)', third: 'Uwe Seeler (Đức)', note: '“Kiến trúc sư” Tây Ban Nha đầu tiên đoạt Quả bóng Vàng sau khi giúp Barca vô địch La Liga & Fairs Cup.' },
  { year: 1959, id: 'di-stefano', name: 'Alfredo Di Stéfano', code: 'ARG', club: 'Real Madrid', titleNo: 2, runnerUp: 'Raymond Kopa (Pháp)', third: 'John Charles (Xứ Wales)', note: 'Vô địch Cúp C1 châu Âu lần thứ 4 liên tiếp cùng Real Madrid và đoạt Quả bóng Vàng thứ 2.' },
  { year: 1958, id: 'kopa', name: 'Raymond Kopa', code: 'FRA', club: 'Real Madrid', titleNo: 1, runnerUp: 'Helmut Rahn (Đức)', third: 'Just Fontaine (Pháp)', note: 'Quả bóng Vàng World Cup 1958 (Hạng Ba cùng Pháp) và vô địch Cúp C1 châu Âu cùng Real Madrid.' },
  { year: 1957, id: 'di-stefano', name: 'Alfredo Di Stéfano', code: 'ARG', club: 'Real Madrid', titleNo: 1, runnerUp: 'Billy Wright (Anh)', third: 'Duncan Edwards / Raymond Kopa', note: 'Linh hồn của Real Madrid chinh phục cú đúp Cúp C1 châu Âu & La Liga.' },
  { year: 1956, id: 'matthews', name: 'Sir Stanley Matthews', code: 'ENG', club: 'Blackpool FC', titleNo: 1, runnerUp: 'Alfredo Di Stéfano (Tây Ban Nha)', third: 'Raymond Kopa (Pháp)', note: 'Chủ nhân Quả bóng Vàng đầu tiên trong lịch sử bóng đá thế giới ở tuổi 41!' }
];

// Hồ sơ đầy đủ của 18 chủ nhân Quả bóng Vàng bổ sung (những người chưa có trong LEGENDS_DATA)
window.BALLONDOR_EXTRA_PROFILES = [
  {
    id: 'dembele', wiki: 'Ousmane Dembélé', name: 'Ousmane Dembélé', fullName: 'Masour Ousmane Dembélé',
    nickname: 'Dembouz • Đôi chân hai chiều', countryCode: 'FRA', countryVi: 'Pháp', pos: 'FW', posVi: 'Tiền đạo cánh / Số 9 ảo', era: '2015-2026',
    born: '15/05/1997 · Vernon, Pháp', height: '1,78 m', foot: 'Thuận cả hai chân hoàn hảo',
    shirtNumber: '10', altNumbers: ['7', '11'],
    shirtNote: 'Kế thừa áo số 10 tại Paris Saint-Germain và tỏa sáng rực rỡ nhất sự nghiệp để giành Quả bóng Vàng 2025.',
    ballonDor: 1,
    bio: 'Một trong những cầu thủ thuận hai chân hiếm có nhất thế giới: rê bóng bằng chân trái nhưng sút phạt bằng chân phải. Dưới thời Luis Enrique tại PSG mùa 2024/25, Dembélé lột xác thành mũi nhọn ghi bàn hàng đầu châu Âu, đưa PSG lần đầu vô địch UEFA Champions League và đăng quang Quả bóng Vàng 2025.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 2025', 'Cầu thủ xuất sắc nhất UEFA Champions League 2024/25', 'Cầu thủ xuất sắc nhất Ligue 1 2024/25'],
    clubs: [
      { name: 'Rennes & Borussia Dortmund', period: '2015–2017', stats: '79 trận · 22 bàn', honors: 'DFB-Pokal 2016/17 (ghi bàn Chung kết)' },
      { name: 'FC Barcelona', period: '2017–2023', stats: '185 trận · 40 bàn', honors: '3 La Liga, 2 Copa del Rey' },
      { name: 'Paris Saint-Germain', period: '2023–nay', stats: '130+ trận · 55+ bàn', honors: 'UEFA Champions League 2024/25, 2025/26, 3 Ligue 1, 2 Cúp QG Pháp' }
    ],
    nationalTeam: { period: '2016–nay', caps: '65+', goals: '10+', honors: ['Vô địch FIFA World Cup 2018 · Á quân World Cup 2022'] },
    quote: '“Ousmane là cầu thủ duy nhất tôi gặp không phân biệt được đâu là chân thuận.” — Thomas Tuchel'
  },
  {
    id: 'owen', wiki: 'Michael Owen', name: 'Michael Owen', fullName: 'Michael James Owen',
    nickname: 'Thần đồng bóng đá Anh', countryCode: 'ENG', countryVi: 'Anh', pos: 'FW', posVi: 'Tiền đạo', era: '2000-2014',
    born: '14/12/1979 · Chester, Anh', height: '1,73 m', foot: 'Chân phải',
    shirtNumber: '10', altNumbers: ['11', '7'],
    shirtNote: 'Áo số 10 tốc độ xé gió của Liverpool và ĐT Anh — người đoạt Quả bóng Vàng 2001 ở tuổi 22.',
    ballonDor: 1,
    bio: 'Nổi danh toàn cầu từ tuổi 18 với pha solo ghi bàn kinh điển vào lưới Argentina tại World Cup 1998. Năm 2001, Owen lập cú đúp Chung kết FA Cup, giành cú ăn năm cùng Liverpool và lập hat-trick vào lưới Đức tại Munich để trở thành cầu thủ Anh cuối cùng trước Harry Kane giành Quả bóng Vàng.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 2001', '2 Chiếc giày Vàng Premier League (1997/98, 1998/99)', 'Cầu thủ trẻ xuất sắc nhất FIFA World Cup 1998'],
    clubs: [
      { name: 'Liverpool FC', period: '1996–2004', stats: '297 trận · 158 bàn', honors: 'UEFA Cup 2001, FA Cup 2001, 2 League Cup, Siêu cúp châu Âu 2001' },
      { name: 'Real Madrid, Newcastle & Man United', period: '2004–2012', stats: '176 trận · 63 bàn', honors: 'Premier League 2010/11 (Man United)' }
    ],
    nationalTeam: { period: '1998–2008', caps: '89', goals: '40', honors: ['40 bàn cho ĐT Anh · Ghi bàn ở 4 giải lớn liên tiếp (WC 1998, EURO 2000, WC 2002, EURO 2004)'] },
    quote: '“Tốc độ và sự lạnh lùng của Michael Owen ở tuổi 18 là điều chưa từng thấy.” — Glenn Hoddle'
  },
  {
    id: 'sammer', wiki: 'Matthias Sammer', name: 'Matthias Sammer', fullName: 'Matthias Sammer',
    nickname: 'Motzki • Libero thép nước Đức', countryCode: 'GER', countryVi: 'Đức', pos: 'DF', posVi: 'Libero / Tiền vệ', era: '1980-1999',
    born: '05/09/1967 · Dresden, Đông Đức', height: '1,81 m', foot: 'Chân phải',
    shirtNumber: '6',
    shirtNote: 'Số 6 huyền thoại tại Borussia Dortmund và ĐT Đức — một trong ba hậu vệ hiếm hoi trong lịch sử giành Quả bóng Vàng (cùng Beckenbauer và Cannavaro).',
    ballonDor: 1,
    bio: 'Hậu vệ quét xuất sắc bậc nhất thập niên 90, chuyển từ tiền vệ sang Libero và ngay lập tức tỏa sáng rực rỡ đưa ĐT Đức vô địch EURO 1996 và Borussia Dortmund lần đầu lên đỉnh UEFA Champions League 1997.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1996', 'Cầu thủ xuất sắc nhất UEFA EURO 1996', '2 năm liên tiếp Cầu thủ xuất sắc nhất nước Đức (1995, 1996)'],
    clubs: [
      { name: 'Dynamo Dresden, Stuttgart & Inter', period: '1985–1993', stats: '209 trận · 73 bàn', honors: '2 VĐQG Đông Đức, 1 Bundesliga (Stuttgart 1992)' },
      { name: 'Borussia Dortmund', period: '1993–1998', stats: '153 trận · 23 bàn', honors: '1 UEFA Champions League (1997), 2 Bundesliga (1995, 1996), 1 Cúp Liên lục địa' }
    ],
    nationalTeam: { period: '1986–1997', caps: '74 (23 DDR / 51 GER)', goals: '14', honors: ['Vô địch UEFA EURO 1996 (MVP giải đấu)'] },
    quote: '“Sammer là hiện thân của tinh thần chiến thắng không khoan nhượng.” — Ottmar Hitzfeld'
  },
  {
    id: 'papin', wiki: 'Jean-Pierre Papin', name: 'Jean-Pierre Papin', fullName: 'Jean-Pierre Papin',
    nickname: 'JPP • Ông vua vô-lê “Papinade”', countryCode: 'FRA', countryVi: 'Pháp', pos: 'FW', posVi: 'Tiền đạo cắm', era: '1980-1999',
    born: '05/11/1963 · Boulogne-sur-Mer, Pháp', height: '1,77 m', foot: 'Chân phải',
    shirtNumber: '9',
    shirtNote: 'Số 9 huyền thoại của Olympique de Marseille và ĐT Pháp, người khai sinh thuật ngữ “Papinade” cho những cú vô-lê bắt sống cháy lưới.',
    ballonDor: 1,
    bio: 'Sát thủ có khả năng bắt vô-lê một chạm đỉnh cao nhất thập niên 1980–90. Papin là cầu thủ đầu tiên giành Quả bóng Vàng khi đang thi đấu cho một CLB Pháp (Marseille 1991) với 5 danh hiệu Vua phá lưới Ligue 1 liên tiếp.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1991', '5 mùa liên tiếp Vua phá lưới Ligue 1 (1988–1992)', '3 mùa liên tiếp Vua phá lưới Cúp C1 châu Âu (1990–1992)'],
    clubs: [
      { name: 'Olympique de Marseille', period: '1986–1992', stats: '275 trận · 182 bàn', honors: '4 Ligue 1 liên tiếp (1989–1992), 1 Cúp QG Pháp' },
      { name: 'AC Milan & Bayern Munich', period: '1992–1996', stats: '103 trận · 37 bàn', honors: '1 UEFA Champions League (1994), 2 Serie A, 1 UEFA Cup (1996)' }
    ],
    nationalTeam: { period: '1986–1995', caps: '54', goals: '30', honors: ['Hạng Ba FIFA World Cup 1986'] },
    quote: '“Những cú vô-lê của Papin không cần đà, chỉ cần bản năng thiên tài.” — Bernard Tapie'
  },
  {
    id: 'belanov', wiki: 'Igor Belanov', name: 'Igor Belanov', fullName: 'Igor Ivanovich Belanov',
    nickname: 'Cơn lốc tốc độ Odessa', countryCode: 'UKR', countryVi: 'Ukraine / Liên Xô', pos: 'FW', posVi: 'Tiền đạo', era: '1980-1999',
    born: '25/09/1960 · Odessa, Liên Xô', height: '1,74 m', foot: 'Chân phải',
    shirtNumber: '19', altNumbers: ['9'],
    shirtNote: 'Số 19 bùng nổ của ĐT Liên Xô tại World Cup 1986 — lập hat-trick kinh điển vào lưới Bỉ ở vòng 1/8.',
    ballonDor: 1,
    bio: 'Mũi tên tốc độ khét tiếng dưới thời HLV huyền thoại Valeriy Lobanovskyi tại Dynamo Kyiv. Năm 1986, Belanov dẫn dắt Dynamo Kyiv vô địch Cup Winners\' Cup và chơi rực sáng tại World Cup 1986 để giành Quả bóng Vàng.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1986', 'Chiếc giày Đồng FIFA World Cup 1986 (4 bàn, 6 kiến tạo)'],
    clubs: [
      { name: 'Dynamo Kyiv', period: '1985–1989', stats: '160 trận · 54 bàn', honors: 'UEFA Cup Winners\' Cup 1986, 2 VĐQG Liên Xô, 2 Cúp QG Liên Xô' }
    ],
    nationalTeam: { period: '1985–1990', caps: '33', goals: '8', honors: ['Á quân UEFA EURO 1988 · Vòng 1/8 World Cup 1986'] },
    quote: '“Belanov chạy như thể đường biên không tồn tại.” — Valeriy Lobanovskyi'
  },
  {
    id: 'paolo-rossi', wiki: 'Paolo Rossi', name: 'Paolo Rossi', fullName: 'Paolo Rossi',
    nickname: 'Pablito • Người hùng Espana 82', countryCode: 'ITA', countryVi: 'Ý', pos: 'FW', posVi: 'Tiền đạo cắm', era: '1980-1999',
    born: '23/09/1956 · Prato, Ý', died: '09/12/2020', height: '1,74 m', foot: 'Chân phải',
    shirtNumber: '20',
    shirtNote: 'Chiếc áo số 20 bất tử tại World Cup 1982 — nơi Rossi ghi hat-trick loại Brazil huyền thoại và đưa Azzurri lên ngôi vô địch thế giới lần thứ 3.',
    ballonDor: 1,
    bio: 'Một trong 3 cầu thủ duy nhất trong lịch sử (cùng Garrincha và Mario Kempes) giành trọn cú hat-trick danh hiệu tại một kỳ World Cup: Vô địch + Quả bóng Vàng World Cup + Chiếc giày Vàng World Cup — và ngay năm đó đoạt luôn Quả bóng Vàng châu Âu 1982.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1982', 'Quả bóng Vàng & Chiếc giày Vàng FIFA World Cup 1982 (6 bàn)', 'Vua phá lưới Serie A 1977/78'],
    clubs: [
      { name: 'Vicenza & Perugia', period: '1976–1980', stats: '138 trận · 80 bàn', honors: 'Vua phá lưới Serie A 1977/78 (24 bàn)' },
      { name: 'Juventus', period: '1981–1985', stats: '138 trận · 44 bàn', honors: '1 Cúp C1 châu Âu (1985), 2 Serie A, 1 Cup Winners\' Cup, 1 Coppa Italia' }
    ],
    nationalTeam: { period: '1977–1986', caps: '48', goals: '20', honors: ['Vô địch FIFA World Cup 1982 (6 bàn — 9 bàn tổng qua các kỳ World Cup)'] },
    quote: '“Pablito không chạy theo bóng — trái bóng luôn tìm đến chân anh ấy.” — Enzo Bearzot'
  },
  {
    id: 'rummenigge', wiki: 'Karl-Heinz Rummenigge', name: 'Karl-Heinz Rummenigge', fullName: 'Karl-Heinz Rummenigge',
    nickname: 'Kalle • Ông vua tốc độ nước Đức', countryCode: 'GER', countryVi: 'Đức', pos: 'FW', posVi: 'Tiền đạo', era: '1980-1999',
    born: '25/09/1955 · Lippstadt, Đức', height: '1,82 m', foot: 'Chân phải',
    shirtNumber: '11',
    shirtNote: 'Số 11 biểu tượng của Bayern Munich và đội trưởng ĐT Tây Đức trong 2 trận Chung kết World Cup liên tiếp (1982, 1986).',
    ballonDor: 2,
    bio: 'Tiền đạo toàn diện với kỹ năng rê bóng tốc độ và dứt điểm đầy uy lực. Rummenigge là một trong số ít cầu thủ giành 2 Quả bóng Vàng liên tiếp (1980, 1981) trước khi trở thành Chủ tịch huyền thoại đưa Bayern Munich lên đỉnh châu Âu.',
    individualHonors: ['2 Quả bóng Vàng liên tiếp (Ballon d\'Or): 1980, 1981', '3 lần Vua phá lưới Bundesliga (1980, 1981, 1984)', 'Chiếc giày Bạc FIFA World Cup 1982'],
    clubs: [
      { name: 'Bayern Munich', period: '1974–1984', stats: '422 trận · 217 bàn', honors: '2 Cúp C1 châu Âu (1975, 1976), 2 Bundesliga, 2 DFB-Pokal, 1 Cúp Liên lục địa' },
      { name: 'Inter Milan & Servette', period: '1984–1989', stats: '167 trận · 78 bàn', honors: 'Vua phá lưới giải VĐQG Thụy Sĩ 1989' }
    ],
    nationalTeam: { period: '1976–1986', caps: '95', goals: '45', honors: ['Vô địch UEFA EURO 1980 · 2 lần Á quân FIFA World Cup (1982, 1986)'] },
    quote: '“Rummenigge có sức mạnh của xe tăng và sự uyển chuyển của báo đen.” — Franz Beckenbauer'
  },
  {
    id: 'keegan', wiki: 'Kevin Keegan', name: 'Kevin Keegan', fullName: 'Joseph Kevin Keegan',
    nickname: 'Mighty Mouse (Chú chuột dũng mãnh)', countryCode: 'ENG', countryVi: 'Anh', pos: 'FW', posVi: 'Tiền đạo', era: '1950-1979',
    born: '14/02/1951 · Armthorpe, Anh', height: '1,73 m', foot: 'Chân phải',
    shirtNumber: '7',
    shirtNote: 'Số 7 huyền thoại của Liverpool, Hamburger SV và ĐT Anh — cầu thủ Anh duy nhất từng 2 lần liên tiếp giành Quả bóng Vàng (1978, 1979).',
    ballonDor: 2,
    bio: 'Biểu tượng năng lượng không ngừng nghỉ của bóng đá Anh thập niên 1970. Keegan giúp Liverpool lần đầu vô địch Cúp C1 châu Âu 1977 rồi tạo cú sốc sang Đức khoác áo Hamburger SV và đoạt 2 Quả bóng Vàng liên tiếp.',
    individualHonors: ['2 Quả bóng Vàng liên tiếp (Ballon d\'Or): 1978, 1979', 'Cầu thủ xuất sắc nhất nước Anh PFA 1982 & FWA 1976'],
    clubs: [
      { name: 'Liverpool FC', period: '1971–1977', stats: '323 trận · 100 bàn', honors: '1 Cúp C1 châu Âu (1977), 2 UEFA Cup (1973, 1976), 3 VĐQG Anh, 1 FA Cup' },
      { name: 'Hamburger SV', period: '1977–1980', stats: '111 trận · 40 bàn', honors: 'Bundesliga 1978/79, Á quân Cúp C1 1980' }
    ],
    nationalTeam: { period: '1972–1982', caps: '63', goals: '21', honors: ['Đội trưởng ĐT Anh · Tham dự EURO 1980 & World Cup 1982'] },
    quote: '“Kevin Keegan chạy bằng trái tim to gấp đôi cơ thể cậu ấy.” — Bill Shankly'
  },
  {
    id: 'simonsen', wiki: 'Allan Simonsen', name: 'Allan Simonsen', fullName: 'Allan Rodenkam Simonsen',
    nickname: 'Mũi tên nhỏ Đan Mạch', countryCode: 'DEN', countryVi: 'Đan Mạch', pos: 'FW', posVi: 'Tiền đạo', era: '1950-1979',
    born: '15/12/1952 · Vejle, Đan Mạch', height: '1,65 m', foot: 'Chân phải',
    shirtNumber: '7',
    shirtNote: 'Số 7 huyền thoại của Borussia Mönchengladbach và ĐT Đan Mạch — cầu thủ DUY NHẤT lịch sử ghi bàn ở trận Chung kết của cả 3 cúp châu Âu (C1 1977, UEFA Cup 1975/79, C2 1982)!',
    ballonDor: 1,
    bio: 'Người Đan Mạch duy nhất đoạt Quả bóng Vàng. Dù chỉ cao 1m65, Simonsen cực kỳ nhanh nhẹn, kỹ thuật và sở hữu thành tích ghi bàn độc nhất vô nhị ở các trận chung kết châu Âu.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1977', 'Cầu thủ duy nhất ghi bàn ở Chung kết cả Cúp C1, Cúp C2 và Cúp UEFA'],
    clubs: [
      { name: 'Borussia Mönchengladbach', period: '1972–1979', stats: '245 trận · 116 bàn', honors: '2 UEFA Cup (1975, 1979), 3 Bundesliga liên tiếp (1975–1977)' },
      { name: 'FC Barcelona', period: '1979–1982', stats: '129 trận · 42 bàn', honors: 'UEFA Cup Winners\' Cup 1982 (ghi bàn quyết định Chung kết), Copa del Rey 1981' }
    ],
    nationalTeam: { period: '1972–1986', caps: '55', goals: '20', honors: ['Bán kết UEFA EURO 1984 · Tham dự World Cup 1986'] },
    quote: '“Nhỏ bé về vóc dáng nhưng khổng lồ về đẳng cấp.” — Hennes Weisweiler'
  },
  {
    id: 'blokhin', wiki: 'Oleg Blokhin', name: 'Oleg Blokhin', fullName: 'Oleh Volodymyrovych Blokhin',
    nickname: 'Mũi tên Kiev', countryCode: 'UKR', countryVi: 'Ukraine / Liên Xô', pos: 'FW', posVi: 'Tiền đạo', era: '1950-1979',
    born: '05/11/1952 · Kyiv, Liên Xô', height: '1,80 m', foot: 'Chân trái',
    shirtNumber: '11',
    shirtNote: 'Số 11 kỷ lục của Dynamo Kyiv (266 bàn) và ĐT Liên Xô (112 trận, 42 bàn — giữ kỷ lục cả hai hạng mục).',
    ballonDor: 1,
    bio: 'Con trai của một VĐV điền kinh nước rút, Blokhin sở hữu tốc độ chạy 100m trong 10,8 giây và kèo trái cực bén. Ông đánh bại cả Franz Beckenbauer lẫn Johan Cruyff để giành Quả bóng Vàng 1975.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1975', '5 lần Vua phá lưới VĐQG Liên Xô · Kỷ lục khoác áo & ghi bàn ĐT Liên Xô'],
    clubs: [
      { name: 'Dynamo Kyiv', period: '1969–1988', stats: '582 trận · 266 bàn', honors: '2 UEFA Cup Winners\' Cup (1975, 1986), 1 Siêu cúp châu Âu (1975 — ghi cả 3 bàn hạ Bayern), 8 VĐQG Liên Xô' }
    ],
    nationalTeam: { period: '1972–1988', caps: '112', goals: '42', honors: ['2 HCĐ Olympic (1972, 1976) · Tham dự 2 kỳ World Cup (1982, 1986)'] },
    quote: '“Đuổi theo Blokhin là chuyện bất khả thi.” — Franz Beckenbauer (1975)'
  },
  {
    id: 'rivera', wiki: 'Gianni Rivera', name: 'Gianni Rivera', fullName: 'Giovanni Rivera',
    nickname: 'Il Bambino d\'Oro (Cậu bé Vàng nước Ý)', countryCode: 'ITA', countryVi: 'Ý', pos: 'MF', posVi: 'Tiền vệ công', era: '1950-1979',
    born: '18/08/1943 · Alessandria, Ý', height: '1,75 m', foot: 'Chân phải',
    shirtNumber: '10',
    shirtNote: 'Số 10 huyền thoại của AC Milan suốt 19 mùa giải (658 trận) — cầu thủ Ý đầu tiên giành Quả bóng Vàng (1969).',
    ballonDor: 1,
    bio: 'Nhạc trưởng tài hoa bậc nhất lịch sử bóng đá Ý, nổi tiếng với nhãn quan siêu phàm và bàn thắng ấn định 4–3 kinh điển trong “Trận đấu của Thế kỷ” Ý thắng Tây Đức ở Bán kết World Cup 1970.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1969 (Quả bóng Bạc 1963)', 'Vua phá lưới Serie A 1972/73 · Cầu thủ Ý xuất sắc nhất thế kỷ 20 (IFFHS)'],
    clubs: [
      { name: 'AC Milan', period: '1960–1979', stats: '658 trận · 164 bàn', honors: '2 Cúp C1 châu Âu (1963, 1969), 2 Cup Winners\' Cup, 3 Serie A, 4 Coppa Italia, 1 Cúp Liên lục địa' }
    ],
    nationalTeam: { period: '1962–1974', caps: '60', goals: '14', honors: ['Vô địch UEFA EURO 1968 · Á quân FIFA World Cup 1970'] },
    quote: '“Rivera chơi bóng bằng đôi găng tay lụa.” — Nereo Rocco'
  },
  {
    id: 'florian-albert', wiki: 'Flórián Albert', name: 'Flórián Albert', fullName: 'Flórián Albert',
    nickname: 'Hoàng đế (Császár)', countryCode: 'HUN', countryVi: 'Hungary', pos: 'FW', posVi: 'Tiền đạo', era: '1950-1979',
    born: '15/09/1941 · Hercegszántó, Hungary', died: '31/10/2011', height: '1,81 m', foot: 'Chân phải',
    shirtNumber: '9',
    shirtNote: 'Số 9 thanh lịch gắn bó trọn đời với Ferencváros — người Hungary duy nhất giành Quả bóng Vàng (1967).',
    ballonDor: 1,
    bio: 'Tiền đạo hào hoa từng làm cả sân Goodison Park sững sờ khi dẫn dắt Hungary đánh bại ĐKVĐ Brazil 3–1 tại World Cup 1966.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1967', 'Đồng Vua phá lưới & Cầu thủ trẻ xuất sắc nhất World Cup 1962 (4 bàn)'],
    clubs: [
      { name: 'Ferencváros', period: '1958–1974', stats: '537 trận · 383 bàn (trọn đời 1 CLB)', honors: 'Inter-Cities Fairs Cup 1965, 4 VĐQG Hungary' }
    ],
    nationalTeam: { period: '1959–1974', caps: '75', goals: '31', honors: ['Hạng Ba UEFA EURO 1964 · HCĐ Olympic Rome 1960'] },
    quote: '“Flórián Albert là một trong những số 9 tinh tế nhất lịch sử châu Âu.” — Sir Bobby Charlton'
  },
  {
    id: 'denis-law', wiki: 'Denis Law', name: 'Denis Law', fullName: 'Denis Law',
    nickname: 'The King (Vua sân Old Trafford)', countryCode: 'SCO', countryVi: 'Scotland', pos: 'FW', posVi: 'Tiền đạo', era: '1950-1979',
    born: '24/02/1940 · Aberdeen, Scotland', died: '17/01/2025', height: '1,75 m', foot: 'Chân phải',
    shirtNumber: '10',
    shirtNote: 'Số 10 huyền thoại trong bộ ba “United Trinity” (Best – Law – Charlton) trước sân Old Trafford — người Scotland duy nhất đoạt Quả bóng Vàng.',
    ballonDor: 1,
    bio: 'Sát thủ có khả năng bật nhảy không chiến phi thường và bản năng dứt điểm chớp nhoáng. Denis Law ghi 237 bàn cho Manchester United (xếp thứ 3 lịch sử CLB) và được CĐV gọi tôn kính là “The King”.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1964', 'Đồng kỷ lục ghi bàn mọi thời đại ĐT Scotland (30 bàn / 55 trận)'],
    clubs: [
      { name: 'Manchester United', period: '1962–1973', stats: '404 trận · 237 bàn', honors: '1 Cúp C1 châu Âu (1968), 2 VĐQG Anh (1965, 1967), 1 FA Cup (1963)' }
    ],
    nationalTeam: { period: '1958–1974', caps: '55', goals: '30', honors: ['Tham dự FIFA World Cup 1974 · Huyền thoại số 1 bóng đá Scotland'] },
    quote: '“Denis Law là vị vua bất tử của khán đài Stretford End.” — George Best'
  },
  {
    id: 'masopust', wiki: 'Josef Masopust', name: 'Josef Masopust', fullName: 'Josef Masopust',
    nickname: 'Hiệp sĩ sân cỏ xứ Bohemia', countryCode: 'CZE', countryVi: 'Tiệp Khắc', pos: 'MF', posVi: 'Tiền vệ trung tâm', era: '1950-1979',
    born: '09/02/1931 · Střimice, Tiệp Khắc', died: '29/06/2015', height: '1,77 m', foot: 'Chân phải',
    shirtNumber: '6',
    shirtNote: 'Số 6 lịch lãm của Tiệp Khắc — người ghi bàn mở tỉ số trước Brazil ở Chung kết World Cup 1962 và là cầu thủ Đông Âu đầu tiên đoạt Quả bóng Vàng.',
    ballonDor: 1,
    bio: 'Tiền vệ trung tâm toàn diện mẫu mực bậc nhất thập niên 1960, nổi danh với những pha đi bóng slalom mượt mà và tinh thần thượng võ đến mức từng từ chối tranh bóng khi thấy Pelé bị đau ở World Cup 1962.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1962', 'Cầu thủ xuất sắc nhất CH Séc 50 năm qua của UEFA (2004)'],
    clubs: [
      { name: 'Dukla Prague', period: '1952–1968', stats: '386 trận · 79 bàn', honors: '8 VĐQG Tiệp Khắc, 3 Cúp QG Tiệp Khắc' }
    ],
    nationalTeam: { period: '1954–1966', caps: '63', goals: '10', honors: ['Á quân FIFA World Cup 1962 · Hạng Ba UEFA EURO 1960'] },
    quote: '“Masopust sinh ra ở châu Âu, nhưng đôi chân ông ấy mang tâm hồn Brazil.” — Pelé'
  },
  {
    id: 'sivori', wiki: 'Omar Sívori', name: 'Omar Sívori', fullName: 'Enrique Omar Sívori',
    nickname: 'El Cabezón • Maradona thập niên 60', countryCode: 'ITA', countryVi: 'Ý / Argentina', pos: 'FW', posVi: 'Tiền đạo', era: '1950-1979',
    born: '02/10/1935 · San Nicolás, Argentina', died: '17/02/2005', height: '1,63 m', foot: 'Chân trái',
    shirtNumber: '10',
    shirtNote: 'Số 10 nổi loạn luôn mang tất kéo tụt không đeo bọc ống đồng, nổi tiếng với cú xâu kim và kỷ lục ghi 6 bàn trong một trận Juventus thắng Inter 9–1 (1961).',
    ballonDor: 1,
    bio: 'Thiên tài kèo trái được ví như “tiền thân của Diego Maradona”. Sívori vô địch Copa América 1957 cùng Argentina trước khi sang Ý thống trị Serie A cùng Juventus và giành Quả bóng Vàng 1961.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1961', 'Cầu thủ xuất sắc nhất Copa América 1957 · Vua phá lưới Serie A 1959/60'],
    clubs: [
      { name: 'River Plate', period: '1954–1957', stats: '63 trận · 29 bàn', honors: '3 VĐQG Argentina liên tiếp' },
      { name: 'Juventus & Napoli', period: '1957–1969', stats: '325 trận · 182 bàn', honors: '3 Serie A, 3 Coppa Italia' }
    ],
    nationalTeam: { period: '1956–1957 (ARG) · 1961–1962 (ITA)', caps: '28 (19 ARG / 9 ITA)', goals: '17', honors: ['Vô địch Copa América 1957 (MVP) cùng ĐT Argentina'] },
    quote: '“Sívori chơi bóng như thể đối thủ không tồn tại.” — Giampiero Boniperti'
  },
  {
    id: 'luis-suarez-esp', wiki: 'Luis Suárez (footballer, born 1935)', name: 'Luis Suárez Miramontes', fullName: 'Luis Suárez Miramontes',
    nickname: 'El Arquitecto (Kiến trúc sư)', countryCode: 'ESP', countryVi: 'Tây Ban Nha', pos: 'MF', posVi: 'Tiền vệ kiến thiết', era: '1950-1979',
    born: '02/05/1935 · A Coruña, Tây Ban Nha', died: '09/07/2023', height: '1,77 m', foot: 'Chân phải',
    shirtNumber: '10',
    shirtNote: 'Số 10 kiến trúc sư huyền thoại của Barcelona, La Grande Inter và ĐT Tây Ban Nha vô địch EURO 1964 — cầu thủ sinh tại Tây Ban Nha đầu tiên đoạt Quả bóng Vàng.',
    ballonDor: 1,
    bio: 'Tiền vệ kiến thiết thanh thoát bậc nhất bóng đá thế kỷ 20, từng phá kỷ lục chuyển nhượng thế giới khi sang Inter Milan (1961) để dẫn dắt “La Grande Inter” chinh phục 2 Cúp C1 châu Âu liên tiếp.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1960 (2 Quả bóng Bạc 1961, 1964 · 1 Đồng 1965)', 'Đội hình tiêu biểu UEFA EURO 1964'],
    clubs: [
      { name: 'FC Barcelona', period: '1955–1961', stats: '176 trận · 80 bàn', honors: '2 La Liga, 2 Copa del Rey, 2 Inter-Cities Fairs Cup' },
      { name: 'Inter Milan', period: '1961–1970', stats: '328 trận · 55 bàn', honors: '2 Cúp C1 châu Âu liên tiếp (1964, 1965), 3 Serie A, 2 Cúp Liên lục địa' }
    ],
    nationalTeam: { period: '1957–1972', caps: '32', goals: '14', honors: ['Vô địch UEFA EURO 1964 (danh hiệu lớn đầu tiên của Tây Ban Nha)'] },
    quote: '“Nếu bạn không biết chuyền bóng cho ai, cứ đưa cho Luis Suárez.” — Helenio Herrera'
  },
  {
    id: 'kopa', wiki: 'Raymond Kopa', name: 'Raymond Kopa', fullName: 'Raymond Kopaszewski',
    nickname: 'Napoleon của bóng đá', countryCode: 'FRA', countryVi: 'Pháp', pos: 'MF', posVi: 'Tiền vệ công / Tiền đạo', era: '1950-1979',
    born: '13/10/1931 · Nœux-les-Mines, Pháp', died: '03/03/2017', height: '1,68 m', foot: 'Chân phải',
    shirtNumber: '7', altNumbers: ['10'],
    shirtNote: 'Số 7 huyền thoại của Real Madrid (vô địch 3 Cúp C1 liên tiếp) và ĐT Pháp — tên ông được France Football đặt cho giải Cầu thủ U21 xuất sắc nhất thế giới (Kopa Trophy).',
    ballonDor: 1,
    bio: 'Siêu sao đầu tiên của bóng đá Pháp, nổi tiếng với tài rê bóng lắt léo trong phạm vi hẹp và khả năng châm ngòi cho Just Fontaine lập kỷ lục 13 bàn tại World Cup 1958.',
    individualHonors: ['Quả bóng Vàng (Ballon d\'Or) 1958 · Quả bóng Vàng FIFA World Cup 1958', 'Tên ông được đặt cho giải thưởng Kopa Trophy (U21 xuất sắc nhất thế giới)'],
    clubs: [
      { name: 'Stade de Reims', period: '1951–1956, 1959–1967', stats: '402 trận · 88 bàn', honors: '4 VĐQG Pháp, Á quân Cúp C1 1956' },
      { name: 'Real Madrid', period: '1956–1959', stats: '103 trận · 30 bàn', honors: '3 Cúp C1 châu Âu liên tiếp (1957, 1958, 1959), 2 La Liga' }
    ],
    nationalTeam: { period: '1952–1962', caps: '45', goals: '18', honors: ['Hạng Ba FIFA World Cup 1958 (Quả bóng Vàng giải đấu)'] },
    quote: '“Raymond Kopa là đôi cánh thiên thần của Real Madrid.” — Alfredo Di Stéfano'
  },
  {
    id: 'matthews', wiki: 'Stanley Matthews', name: 'Sir Stanley Matthews', fullName: 'Sir Stanley Matthews',
    nickname: 'Phù thủy rê bóng (The Wizard of the Dribble)', countryCode: 'ENG', countryVi: 'Anh', pos: 'FW', posVi: 'Tiền đạo cánh phải', era: '1950-1979',
    born: '01/02/1915 · Hanley, Anh', died: '23/02/2000', height: '1,74 m', foot: 'Chân phải',
    shirtNumber: '7',
    shirtNote: 'Số 7 đầu tiên trong lịch sử giành Quả bóng Vàng (1956) ở tuổi 41 và thi đấu chuyên nghiệp đỉnh cao đến tận tuổi 50 mà KHÔNG BAO GIỜ bị phạt thẻ suốt 33 năm sự nghiệp!',
    ballonDor: 1,
    bio: 'Huyền thoại đầu tiên được Nữ hoàng Anh phong tước Hiệp sĩ khi vẫn còn đang thi đấu. Matthews là chủ nhân Quả bóng Vàng đầu tiên trong lịch sử (1956) và nổi tiếng với trận Chung kết FA Cup 1953 được mệnh danh là “Trận Chung kết Matthews”.',
    individualHonors: ['Chủ nhân Quả bóng Vàng ĐẦU TIÊN trong lịch sử (1956, ở tuổi 41)', '2 lần Cầu thủ xuất sắc nhất nước Anh FWA (1948, 1963 ở tuổi 48)', 'Thi đấu đỉnh cao tới tuổi 50 mà chưa từng nhận thẻ phạt'],
    clubs: [
      { name: 'Stoke City', period: '1932–1947, 1961–1965', stats: '355 trận · 54 bàn', honors: '2 lần vô địch Hạng Nhì Anh (lên hạng ở tuổi 48!)' },
      { name: 'Blackpool FC', period: '1947–1961', stats: '428 trận · 19 bàn', honors: 'FA Cup 1953 (“The Matthews Final”)' }
    ],
    nationalTeam: { period: '1934–1957', caps: '54', goals: '11', honors: ['Sự nghiệp ĐTQG dài nhất lịch sử Anh (22 năm 228 ngày) · Dự 2 World Cup (1950, 1954)'] },
    quote: '“Người đàn ông dạy chúng ta cách chơi bóng đá đúng nghĩa.” — Pelé'
  }
];


// Tự động đưa toàn bộ chủ nhân Quả Bóng Vàng trong BALLONDOR_EXTRA_PROFILES vào Ngôi Đền Huyền Thoại (LEGENDS_DATA)
(function promoteBallonDorWinnersToLegends() {
  if (!Array.isArray(window.LEGENDS_DATA) || !Array.isArray(window.BALLONDOR_EXTRA_PROFILES)) return;
  const existing = new Set(window.LEGENDS_DATA.map((p) => p && p.id));
  for (const p of window.BALLONDOR_EXTRA_PROFILES) {
    if (p && p.id && !existing.has(p.id)) {
      window.LEGENDS_DATA.push(p);
      existing.add(p.id);
    }
  }
})();
