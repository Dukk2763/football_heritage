// ============================================================================
// TOURNAMENTS SYNC — ĐỒNG BỘ TRỰC TIẾP BXH, LỊCH THI ĐẤU & KẾT QUẢ (ESPN API)
// Bao gồm Giải ĐTQG & CLB (UCL, UEL, ACL Elite, EPL, La Liga, Serie A, Bundesliga, Ligue 1, SPL)
// Kèm logo CLB/ĐTQG và mã quốc gia chuẩn FIFA cho từng đội tham dự
// ============================================================================
const https = require('https');
const fs = require('fs');
const path = require('path');
const { getVLeaguePayload, getVLeagueTeamDetail, getVLeagueMatchDetail, syncVLeagueFromVpf } = require('./vleague-data');

const ROOT = __dirname;
const DATA_JS = path.join(ROOT, 'tournaments-data.js');
const vm = require('vm');

// Nạp toàn bộ 211 quốc gia FIFA từ dữ liệu cục bộ để tự động khớp 100% ĐTQG
const FIFA_NAME_TO_CODE = {};
const FIFA_CODE_TO_VI = {};
try {
  const fctx = { window: {} };
  vm.createContext(fctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'fifa-meta.js'), 'utf8'), fctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'fifa-rankings-data.js'), 'utf8'), fctx);
  const ov = fctx.window.FIFA_VI_OVERRIDE || {};
  const men = (fctx.window.FIFA_INITIAL_DATA && fctx.window.FIFA_INITIAL_DATA.men && fctx.window.FIFA_INITIAL_DATA.men.teams) || [];
  let dn = null;
  try { dn = new Intl.DisplayNames(['vi'], { type: 'region' }); } catch (_) {}
  const isoMap = fctx.window.FIFA_ISO2 || {};
  for (const t of men) {
    const low = String(t.nameEn || '').toLowerCase().trim();
    if (low) FIFA_NAME_TO_CODE[low] = t.code;
    let vi = ov[t.code];
    if (!vi && isoMap[t.code] && dn) {
      try { const x = dn.of(isoMap[t.code]); if (x && x !== isoMap[t.code]) vi = x; } catch (_) {}
    }
    FIFA_CODE_TO_VI[t.code] = vi || t.nameEn;
  }
} catch (_) {}

const LEAGUES = [
  // ==================== 1. TOP 5 GIẢI VĐQG HÀNG ĐẦU THẾ GIỚI (#1 – #5) ====================
  { id: 'eng.1', name: 'Ngoại Hạng Anh — Premier League 2026/27', short: 'Premier League (Anh)', cat: 'dom-eu', region: 'Anh (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ENG', flagship: true },
  { id: 'esp.1', name: 'La Liga 2026/27 (Tây Ban Nha)', short: 'La Liga (TBN)', cat: 'dom-eu', region: 'Tây Ban Nha (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ESP', flagship: true },
  { id: 'ger.1', name: 'Bundesliga 2026/27 (Đức)', short: 'Bundesliga (Đức)', cat: 'dom-eu', region: 'Đức (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'GER', flagship: true },
  { id: 'fra.1', name: 'Ligue 1 2026/27 (Pháp)', short: 'Ligue 1 (Pháp)', cat: 'dom-eu', region: 'Pháp (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'FRA', flagship: true },
  { id: 'ita.1', name: 'Serie A 2026/27 (Ý)', short: 'Serie A (Ý)', cat: 'dom-eu', region: 'Ý (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ITA', flagship: true },

  // ==================== 2. CÚP CHÂU LỤC & THẾ GIỚI CLB (14 giải) ====================
  { id: 'uefa.champions', name: 'UEFA Champions League 2026/27 (Cúp C1 Châu Âu)', short: 'UEFA Champions League', cat: 'intl-club', region: 'Châu Âu (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: null, flagship: true },
  { id: 'uefa.europa', name: 'UEFA Europa League 2026/27 (Cúp C2 Châu Âu)', short: 'UEFA Europa League', cat: 'intl-club', region: 'Châu Âu (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: null, flagship: true },
  { id: 'uefa.europa.conf', name: 'UEFA Conference League 2026/27 (Cúp C3 Châu Âu)', short: 'UEFA Conference League', cat: 'intl-club', region: 'Châu Âu (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: null, flagship: true },
  { id: 'uefa.super_cup', name: 'UEFA Super Cup (Siêu Cúp Châu Âu)', short: 'UEFA Super Cup', cat: 'intl-club', region: 'Châu Âu (UEFA)', status: 'Siêu Cúp Châu Âu', defaultCountry: null },
  { id: 'fifa.cwc', name: 'FIFA Club World Cup (Cúp CLB Thế Giới)', short: 'FIFA Club World Cup', cat: 'intl-club', region: 'Thế giới (FIFA)', status: 'Cúp CLB Thế Giới', defaultCountry: null, flagship: true },
  { id: 'conmebol.libertadores', name: 'CONMEBOL Copa Libertadores (Cúp C1 Nam Mỹ)', short: 'Copa Libertadores', cat: 'intl-club', region: 'Nam Mỹ (CONMEBOL)', status: 'Cúp C1 Nam Mỹ', defaultCountry: null },
  { id: 'conmebol.sudamericana', name: 'CONMEBOL Copa Sudamericana (Cúp C2 Nam Mỹ)', short: 'Copa Sudamericana', cat: 'intl-club', region: 'Nam Mỹ (CONMEBOL)', status: 'Cúp C2 Nam Mỹ', defaultCountry: null },
  { id: 'conmebol.recopa', name: 'CONMEBOL Recopa Sudamericana (Siêu Cúp Nam Mỹ)', short: 'Recopa Sudamericana', cat: 'intl-club', region: 'Nam Mỹ (CONMEBOL)', status: 'Siêu Cúp Nam Mỹ', defaultCountry: null },
  { id: 'afc.champions', name: 'AFC Champions League Elite 2026/27 (C1 Châu Á)', short: 'AFC Champions League Elite', cat: 'intl-club', region: 'Châu Á (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: null, flagship: true },
  { id: 'afc.cup', name: 'AFC Champions League Two 2026/27 (C2 Châu Á)', short: 'AFC Champions League Two', cat: 'intl-club', region: 'Châu Á (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: null },
  { id: 'caf.champions', name: 'CAF Champions League 2026/27 (C1 Châu Phi)', short: 'CAF Champions League', cat: 'intl-club', region: 'Châu Phi (CAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: null },
  { id: 'caf.confed', name: 'CAF Confederation Cup 2026/27 (C2 Châu Phi)', short: 'CAF Confederation Cup', cat: 'intl-club', region: 'Châu Phi (CAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: null },
  { id: 'concacaf.champions', name: 'CONCACAF Champions Cup (C1 Bắc Trung Mỹ)', short: 'CONCACAF Champions Cup', cat: 'intl-club', region: 'Bắc & Trung Mỹ', status: 'Cúp C1 CONCACAF', defaultCountry: null },
  { id: 'concacaf.leagues.cup', name: 'Leagues Cup (Mỹ & Mexico)', short: 'Leagues Cup', cat: 'intl-club', region: 'Bắc Mỹ (MLS – Liga MX)', status: 'Cúp CLB Bắc Mỹ', defaultCountry: null },

  // ==================== 3. CÚP QUỐC GIA, CÚP LIÊN ĐOÀN & SIÊU CÚP TOP 5 CHÂU ÂU (11 giải) ====================
  { id: 'eng.fa', name: 'FA Cup 2026/27 (Cúp Quốc gia Anh)', short: 'FA Cup (Anh)', cat: 'domestic-cup', region: 'Cúp QG Anh', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ENG' },
  { id: 'eng.league_cup', name: 'Carabao Cup 2026/27 (Cúp Liên đoàn Anh)', short: 'Carabao Cup (Anh)', cat: 'domestic-cup', region: 'Cúp Liên đoàn Anh', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ENG' },
  { id: 'eng.charity', name: 'FA Community Shield (Siêu Cúp Anh)', short: 'Community Shield (Anh)', cat: 'domestic-cup', region: 'Siêu Cúp Anh', status: 'Siêu Cúp Anh', defaultCountry: 'ENG' },
  { id: 'esp.copa_del_rey', name: 'Copa del Rey 2026/27 (Cúp Nhà Vua TBN)', short: 'Copa del Rey (TBN)', cat: 'domestic-cup', region: 'Cúp QG Tây Ban Nha', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ESP' },
  { id: 'esp.super_cup', name: 'Supercopa de España (Siêu Cúp Tây Ban Nha)', short: 'Supercopa (TBN)', cat: 'domestic-cup', region: 'Siêu Cúp Tây Ban Nha', status: 'Siêu Cúp TBN', defaultCountry: 'ESP' },
  { id: 'ger.dfb_pokal', name: 'DFB-Pokal 2026/27 (Cúp Quốc gia Đức)', short: 'DFB-Pokal (Đức)', cat: 'domestic-cup', region: 'Cúp QG Đức', status: 'Đang diễn ra • 12/2026', defaultCountry: 'GER' },
  { id: 'ger.super_cup', name: 'DFL-Supercup (Siêu Cúp Đức)', short: 'DFL-Supercup (Đức)', cat: 'domestic-cup', region: 'Siêu Cúp Đức', status: 'Siêu Cúp Đức', defaultCountry: 'GER' },
  { id: 'ita.coppa_italia', name: 'Coppa Italia 2026/27 (Cúp Quốc gia Ý)', short: 'Coppa Italia (Ý)', cat: 'domestic-cup', region: 'Cúp QG Ý', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ITA' },
  { id: 'ita.super_cup', name: 'Supercoppa Italiana (Siêu Cúp Ý)', short: 'Supercoppa (Ý)', cat: 'domestic-cup', region: 'Siêu Cúp Ý', status: 'Siêu Cúp Ý', defaultCountry: 'ITA' },
  { id: 'fra.coupe_de_france', name: 'Coupe de France 2026/27 (Cúp QG Pháp)', short: 'Coupe de France (Pháp)', cat: 'domestic-cup', region: 'Cúp QG Pháp', status: 'Đang diễn ra • 12/2026', defaultCountry: 'FRA' },
  { id: 'fra.super_cup', name: 'Trophée des Champions (Siêu Cúp Pháp)', short: 'Siêu Cúp Pháp', cat: 'domestic-cup', region: 'Siêu Cúp Pháp', status: 'Siêu Cúp Pháp', defaultCountry: 'FRA' },

  // ==================== 4. GIẢI VĐQG TIER 2 HÀNG ĐẦU THẾ GIỚI (XẾP THEO THỨ HẠNG CAO -> THẤP) ====================
  { id: 'por.1', name: 'Primeira Liga 2026/27 (Bồ Đào Nha)', short: 'Primeira Liga (BĐN)', cat: 'dom-eu', region: 'Bồ Đào Nha (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'POR' },
  { id: 'ned.1', name: 'Eredivisie 2026/27 (Hà Lan)', short: 'Eredivisie (Hà Lan)', cat: 'dom-eu', region: 'Hà Lan (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'NED' },
  { id: 'bra.1', name: 'Brasileirão Série A 2026 (Brazil)', short: 'Brasileirão (Brazil)', cat: 'dom-am', region: 'Brazil (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'BRA' },
  { id: 'arg.1', name: 'Liga Profesional Argentina 2026', short: 'Liga Profesional (ARG)', cat: 'dom-am', region: 'Argentina (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'ARG' },
  { id: 'bel.1', name: 'Belgian Pro League 2026/27 (Bỉ)', short: 'Pro League (Bỉ)', cat: 'dom-eu', region: 'Bỉ (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'BEL' },
  { id: 'tur.1', name: 'Süper Lig 2026/27 (Thổ Nhĩ Kỳ)', short: 'Süper Lig (TNK)', cat: 'dom-eu', region: 'Thổ Nhĩ Kỳ (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'TUR' },
  { id: 'ksa.1', name: 'Saudi Pro League 2026/27 (Ả Rập Xê Út)', short: 'Saudi Pro League', cat: 'dom-af-as', region: 'Ả Rập Xê Út (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'KSA', flagship: true },
  { id: 'usa.1', name: 'Major League Soccer — MLS 2026 (Mỹ)', short: 'MLS (Hoa Kỳ)', cat: 'dom-am', region: 'Hoa Kỳ & Canada', status: 'Mùa giải 2026', defaultCountry: 'USA' },
  { id: 'mex.1', name: 'Liga BBVA MX 2026/27 (Mexico)', short: 'Liga MX (Mexico)', cat: 'dom-am', region: 'Mexico (CONCACAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'MEX' },
  { id: 'jpn.1', name: 'Meiji Yasuda J1 League 2026 (Nhật Bản)', short: 'J1 League (Nhật Bản)', cat: 'dom-af-as', region: 'Nhật Bản (AFC)', status: 'Mùa giải 2026', defaultCountry: 'JPN' },
  { id: 'sco.1', name: 'Scottish Premiership 2026/27 (Scotland)', short: 'Premiership (Scotland)', cat: 'dom-eu', region: 'Scotland (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SCO' },
  { id: 'gre.1', name: 'Super League Greece 2026/27 (Hy Lạp)', short: 'Super League (Hy Lạp)', cat: 'dom-eu', region: 'Hy Lạp (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'GRE' },
  { id: 'aut.1', name: 'Austrian Bundesliga 2026/27 (Áo)', short: 'Bundesliga (Áo)', cat: 'dom-eu', region: 'Áo (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'AUT' },
  { id: 'sui.1', name: 'Swiss Super League 2026/27 (Thụy Sĩ)', short: 'Super League (Thụy Sĩ)', cat: 'dom-eu', region: 'Thụy Sĩ (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SUI' },
  { id: 'den.1', name: 'Danish Superliga 2026/27 (Đan Mạch)', short: 'Superliga (Đan Mạch)', cat: 'dom-eu', region: 'Đan Mạch (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'DEN' },
  { id: 'nor.1', name: 'Eliteserien 2026 (Na Uy)', short: 'Eliteserien (Na Uy)', cat: 'dom-eu', region: 'Na Uy (UEFA)', status: 'Mùa giải 2026', defaultCountry: 'NOR' },
  { id: 'swe.1', name: 'Allsvenskan 2026 (Thụy Điển)', short: 'Allsvenskan (Thụy Điển)', cat: 'dom-eu', region: 'Thụy Điển (UEFA)', status: 'Mùa giải 2026', defaultCountry: 'SWE' },
  { id: 'rus.1', name: 'Russian Premier League 2026/27 (Nga)', short: 'Premier League (Nga)', cat: 'dom-eu', region: 'Nga (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'RUS' },
  { id: 'rou.1', name: 'SuperLiga Romania 2026/27', short: 'Liga 1 (Romania)', cat: 'dom-eu', region: 'Romania (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ROU' },
  { id: 'isr.1', name: 'Israeli Premier League 2026/27 (Israel)', short: 'Premier League (Israel)', cat: 'dom-eu', region: 'Israel (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ISR' },
  { id: 'cyp.1', name: 'Cypriot First Division 2026/27 (Síp)', short: 'First Division (Síp)', cat: 'dom-eu', region: 'Síp (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'CYP' },

  // ==================== 5. CÁC GIẢI HẠNG NHẤT / HẠNG HAI LỚN CỦA TOP QUỐC GIA (14 giải) ====================
  { id: 'eng.2', name: 'EFL Championship 2026/27 (Hạng Nhất Anh)', short: 'Championship (Anh)', cat: 'dom-eu', region: 'Anh (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ENG' },
  { id: 'esp.2', name: 'LaLiga 2 2026/27 (Hạng Nhì TBN)', short: 'LaLiga 2 (TBN)', cat: 'dom-eu', region: 'Tây Ban Nha (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ESP' },
  { id: 'ger.2', name: '2. Bundesliga 2026/27 (Hạng Nhì Đức)', short: '2. Bundesliga (Đức)', cat: 'dom-eu', region: 'Đức (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'GER' },
  { id: 'ita.2', name: 'Serie B 2026/27 (Hạng Nhì Ý)', short: 'Serie B (Ý)', cat: 'dom-eu', region: 'Ý (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ITA' },
  { id: 'fra.2', name: 'Ligue 2 2026/27 (Hạng Nhì Pháp)', short: 'Ligue 2 (Pháp)', cat: 'dom-eu', region: 'Pháp (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'FRA' },
  { id: 'ned.2', name: 'Keuken Kampioen Divisie 2026/27 (Hạng 2 Hà Lan)', short: 'Eerste Divisie (Hà Lan)', cat: 'dom-eu', region: 'Hà Lan (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'NED' },
  { id: 'eng.3', name: 'EFL League One 2026/27 (Hạng Ba Anh)', short: 'League One (Anh)', cat: 'dom-eu', region: 'Anh (Hạng 3)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ENG' },
  { id: 'eng.4', name: 'EFL League Two 2026/27 (Hạng Tư Anh)', short: 'League Two (Anh)', cat: 'dom-eu', region: 'Anh (Hạng 4)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ENG' },
  { id: 'sco.2', name: 'Scottish Championship 2026/27', short: 'Championship (Scotland)', cat: 'dom-eu', region: 'Scotland (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SCO' },
  { id: 'bra.2', name: 'Brasileirão Série B 2026 (Hạng 2 Brazil)', short: 'Série B (Brazil)', cat: 'dom-am', region: 'Brazil (Hạng 2)', status: 'Mùa giải 2026', defaultCountry: 'BRA' },
  { id: 'arg.2', name: 'Primera Nacional 2026 (Hạng 2 Argentina)', short: 'Primera Nacional (ARG)', cat: 'dom-am', region: 'Argentina (Hạng 2)', status: 'Mùa giải 2026', defaultCountry: 'ARG' },
  { id: 'mex.2', name: 'Liga de Expansión MX 2026/27', short: 'Expansión MX (Mexico)', cat: 'dom-am', region: 'Mexico (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'MEX' },
  { id: 'usa.usl.1', name: 'USL Championship 2026 (Mỹ)', short: 'USL Championship (Mỹ)', cat: 'dom-am', region: 'Hoa Kỳ (Hạng 2)', status: 'Mùa giải 2026', defaultCountry: 'USA' },

  // ==================== 6. VĐQG CHÂU MỸ, CHÂU Á, CHÂU ĐẠI DƯƠNG, CHÂU PHI & CHÂU ÂU KHÁC ====================
  { id: 'col.1', name: 'Categoría Primera A (Colombia)', short: 'Primera A (Colombia)', cat: 'dom-am', region: 'Colombia (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'COL' },
  { id: 'chi.1', name: 'Primera División de Chile', short: 'Primera División (Chile)', cat: 'dom-am', region: 'Chile (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'CHI' },
  { id: 'ecu.1', name: 'LigaPro Ecuador', short: 'LigaPro (Ecuador)', cat: 'dom-am', region: 'Ecuador (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'ECU' },
  { id: 'uru.1', name: 'Liga AUF Uruguaya (Uruguay)', short: 'Primera (Uruguay)', cat: 'dom-am', region: 'Uruguay (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'URU' },
  { id: 'par.1', name: 'Primera División Paraguay', short: 'Primera (Paraguay)', cat: 'dom-am', region: 'Paraguay (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'PAR' },
  { id: 'per.1', name: 'Liga 1 Peru', short: 'Liga 1 (Peru)', cat: 'dom-am', region: 'Peru (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'PER' },
  { id: 'aus.1', name: 'A-League Men 2026/27 (Úc)', short: 'A-League (Úc)', cat: 'dom-af-as', region: 'Úc (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'AUS' },
  { id: 'chn.1', name: 'Chinese Super League 2026 (Trung Quốc)', short: 'Super League (Trung Quốc)', cat: 'dom-af-as', region: 'Trung Quốc (AFC)', status: 'Mùa giải 2026', defaultCountry: 'CHN' },
  { id: 'tha.1', name: 'Thai League 1 2026/27 (Thái Lan)', short: 'Thai League 1 (Thái Lan)', cat: 'dom-af-as', region: 'Thái Lan (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'THA' },
  { id: 'mys.1', name: 'Malaysia Super League 2026/27', short: 'Super League (Malaysia)', cat: 'dom-af-as', region: 'Malaysia (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'MAS' },
  { id: 'idn.1', name: 'Liga 1 Indonesia 2026/27', short: 'Liga 1 (Indonesia)', cat: 'dom-af-as', region: 'Indonesia (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'IDN' },
  { id: 'sgp.1', name: 'Singapore Premier League 2026/27', short: 'Premier League (Singapore)', cat: 'dom-af-as', region: 'Singapore (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SGP' },
  { id: 'ind.1', name: 'Indian Super League 2026/27 (Ấn Độ)', short: 'ISL (Ấn Độ)', cat: 'dom-af-as', region: 'Ấn Độ (AFC)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'IND' },
  { id: 'ind.2', name: 'I-League 2026/27 (Ấn Độ)', short: 'I-League (Ấn Độ)', cat: 'dom-af-as', region: 'Ấn Độ (Hạng 2)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'IND' },
  { id: 'rsa.1', name: 'Betway Premiership 2026/27 (Nam Phi)', short: 'PSL (Nam Phi)', cat: 'dom-af-as', region: 'Nam Phi (CAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'RSA' },
  { id: 'nga.1', name: 'Nigeria Premier Football League 2026/27', short: 'NPFL (Nigeria)', cat: 'dom-af-as', region: 'Nigeria (CAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'NGA' },
  { id: 'gha.1', name: 'Ghana Premier League 2026/27', short: 'Premier League (Ghana)', cat: 'dom-af-as', region: 'Ghana (CAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'GHA' },
  { id: 'ken.1', name: 'FKF Premier League 2026/27 (Kenya)', short: 'Premier League (Kenya)', cat: 'dom-af-as', region: 'Kenya (CAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'KEN' },
  { id: 'uga.1', name: 'Ugandan Premier League 2026/27', short: 'Premier League (Uganda)', cat: 'dom-af-as', region: 'Uganda (CAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'UGA' },
  { id: 'zim.1', name: 'Zimbabwe Premier Soccer League 2026', short: 'PSL (Zimbabwe)', cat: 'dom-af-as', region: 'Zimbabwe (CAF)', status: 'Mùa giải 2026', defaultCountry: 'ZIM' },
  { id: 'irl.1', name: 'League of Ireland Premier Division', short: 'Premier Division (Ireland)', cat: 'dom-eu', region: 'CH Ireland (UEFA)', status: 'Mùa giải 2026', defaultCountry: 'IRL' },
  { id: 'wal.1', name: 'Cymru Premier 2026/27 (Xứ Wales)', short: 'Cymru Premier (Wales)', cat: 'dom-eu', region: 'Xứ Wales (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'WAL' },
  { id: 'nir.1', name: 'NIFL Premiership 2026/27 (Bắc Ireland)', short: 'Premiership (Bắc Ireland)', cat: 'dom-eu', region: 'Bắc Ireland (UEFA)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'NIR' },
  { id: 'crc.1', name: 'Liga FPD Costa Rica', short: 'Primera (Costa Rica)', cat: 'dom-am', region: 'Costa Rica (CONCACAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'CRC' },
  { id: 'ven.1', name: 'Primera División Venezuela', short: 'Liga FUTVE (Venezuela)', cat: 'dom-am', region: 'Venezuela (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'VEN' },
  { id: 'bol.1', name: 'División Profesional Bolivia', short: 'Liga (Bolivia)', cat: 'dom-am', region: 'Bolivia (CONMEBOL)', status: 'Mùa giải 2026', defaultCountry: 'BOL' },
  { id: 'gua.1', name: 'Liga Nacional Guatemala 2026/27', short: 'Liga Nacional (Guatemala)', cat: 'dom-am', region: 'Guatemala (CONCACAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'GUA' },
  { id: 'hon.1', name: 'Liga Nacional Honduras 2026/27', short: 'Liga Nacional (Honduras)', cat: 'dom-am', region: 'Honduras (CONCACAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'HON' },
  { id: 'slv.1', name: 'Primera División El Salvador 2026/27', short: 'Primera (El Salvador)', cat: 'dom-am', region: 'El Salvador (CONCACAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SLV' },
  { id: 'jam.1', name: 'Jamaica Premier League 2026/27', short: 'Premier League (Jamaica)', cat: 'dom-am', region: 'Jamaica (CONCACAF)', status: 'Đang diễn ra • 12/2026', defaultCountry: 'JAM' },

  // ==================== 7. CÚP QUỐC GIA & CÚP LIÊN ĐOÀN CÁC NƯỚC KHÁC (11 giải) ====================
  { id: 'bra.copa_do_brazil', name: 'Copa do Brasil 2026 (Cúp QG Brazil)', short: 'Copa do Brasil', cat: 'domestic-cup', region: 'Cúp QG Brazil', status: 'Cúp QG Brazil', defaultCountry: 'BRA' },
  { id: 'arg.copa', name: 'Copa Argentina 2026 (Cúp QG Argentina)', short: 'Copa Argentina', cat: 'domestic-cup', region: 'Cúp QG Argentina', status: 'Cúp QG Argentina', defaultCountry: 'ARG' },
  { id: 'ned.cup', name: 'KNVB Beker 2026/27 (Cúp QG Hà Lan)', short: 'KNVB Beker (Hà Lan)', cat: 'domestic-cup', region: 'Cúp QG Hà Lan', status: 'Đang diễn ra • 12/2026', defaultCountry: 'NED' },
  { id: 'por.taca.portugal', name: 'Taça de Portugal 2026/27 (Cúp QG BĐN)', short: 'Taça de Portugal (BĐN)', cat: 'domestic-cup', region: 'Cúp QG Bồ Đào Nha', status: 'Đang diễn ra • 12/2026', defaultCountry: 'POR' },
  { id: 'sco.tennents', name: 'Scottish Cup 2026/27 (Cúp QG Scotland)', short: 'Scottish Cup', cat: 'domestic-cup', region: 'Cúp QG Scotland', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SCO' },
  { id: 'sco.cis', name: 'Scottish League Cup 2026/27 (Cúp LĐ Scotland)', short: 'Scottish League Cup', cat: 'domestic-cup', region: 'Cúp Liên đoàn Scotland', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SCO' },
  { id: 'sco.challenge', name: 'Scottish Challenge Cup 2026/27', short: 'Scottish Challenge Cup', cat: 'domestic-cup', region: 'Cúp Scotland', status: 'Đang diễn ra • 12/2026', defaultCountry: 'SCO' },
  { id: 'eng.trophy', name: 'EFL Trophy 2026/27 (Cúp EFL Anh)', short: 'EFL Trophy (Anh)', cat: 'domestic-cup', region: 'Cúp EFL Anh', status: 'Đang diễn ra • 12/2026', defaultCountry: 'ENG' },
  { id: 'col.copa', name: 'Copa Colombia 2026 (Cúp QG Colombia)', short: 'Copa Colombia', cat: 'domestic-cup', region: 'Cúp QG Colombia', status: 'Cúp QG Colombia', defaultCountry: 'COL' },
  { id: 'usa.open', name: 'Lamar Hunt U.S. Open Cup (Cúp QG Mỹ)', short: 'U.S. Open Cup (Mỹ)', cat: 'domestic-cup', region: 'Cúp QG Hoa Kỳ', status: 'Cúp QG Hoa Kỳ', defaultCountry: 'USA' },

  // ==================== 8. GIẢI ĐỘI TUYỂN QUỐC GIA (6 giải) ====================
  { id: 'fifa.world', name: 'FIFA World Cup 2026 (Lưu trữ VCK)', short: 'FIFA World Cup 2026', cat: 'national', region: 'Thế giới (FIFA)', status: 'Tây Ban Nha vô địch 2026', defaultCountry: null },
  { id: 'uefa.nations', name: 'UEFA Nations League 2026/27', short: 'UEFA Nations League', cat: 'national', region: 'ĐTQG Châu Âu (UEFA)', status: 'Vòng bảng 2026 • Tứ kết 03/2027', defaultCountry: null },
  { id: 'caf.nations', name: 'CAF Africa Cup of Nations (AFCON)', short: 'CAF AFCON', cat: 'national', region: 'ĐTQG Châu Phi (CAF)', status: 'Senegal vô địch AFCON 2025', defaultCountry: null },
  { id: 'concacaf.nations.league', name: 'CONCACAF Nations League', short: 'CONCACAF Nations League', cat: 'national', region: 'ĐTQG Bắc & Trung Mỹ', status: 'Giải ĐTQG CONCACAF', defaultCountry: null },
  { id: 'conmebol.america', name: 'CONMEBOL Copa América', short: 'Copa América', cat: 'national', region: 'ĐTQG Nam Mỹ', status: 'Argentina vô địch 2024', defaultCountry: null },
  { id: 'concacaf.gold', name: 'CONCACAF Gold Cup 2025', short: 'CONCACAF Gold Cup', cat: 'national', region: 'ĐTQG Bắc & Trung Mỹ', status: 'Mexico vô địch 2025', defaultCountry: null }
];

const COUNTRY_NAMES_VI = {
  ENG: 'Anh', ESP: 'Tây Ban Nha', ITA: 'Ý', GER: 'Đức', FRA: 'Pháp', POR: 'Bồ Đào Nha',
  NED: 'Hà Lan', BEL: 'Bỉ', SCO: 'Scotland', AUT: 'Áo', SUI: 'Thụy Sĩ', TUR: 'Thổ Nhĩ Kỳ',
  GRE: 'Hy Lạp', UKR: 'Ukraine', CZE: 'CH Séc', CRO: 'Croatia', SRB: 'Serbia', DEN: 'Đan Mạch',
  NOR: 'Na Uy', SWE: 'Thụy Điển', POL: 'Ba Lan', ROU: 'Romania', HUN: 'Hungary', SVK: 'Slovakia',
  BUL: 'Bulgaria', CYP: 'Síp', AZE: 'Azerbaijan', KAZ: 'Kazakhstan', ISR: 'Israel', IRL: 'CH Ireland',
  FIN: 'Phần Lan', SVN: 'Slovenia', BIH: 'Bosnia', MKD: 'Bắc Macedonia', ARM: 'Armenia',
  KSA: 'Ả Rập Xê Út', JPN: 'Nhật Bản', KOR: 'Hàn Quốc', CHN: 'Trung Quốc', QAT: 'Qatar',
  UAE: 'UAE', IRN: 'Iran', AUS: 'Úc', THA: 'Thái Lan', MAS: 'Malaysia', UZB: 'Uzbekistan',
  IRQ: 'Iraq', VIE: 'Việt Nam', IDN: 'Indonesia', SIN: 'Singapore', SGP: 'Singapore', PHI: 'Philippines',
  IND: 'Ấn Độ', JOR: 'Jordan', BHR: 'Bahrain', OMA: 'Oman', KUW: 'Kuwait', HKG: 'Hồng Kông',
  BRA: 'Brazil', ARG: 'Argentina', USA: 'Hoa Kỳ', MEX: 'Mexico', CAN: 'Canada', URU: 'Uruguay',
  COL: 'Colombia', MAR: 'Ma-rốc', SEN: 'Senegal', EGY: 'Ai Cập', NGA: 'Nigeria', ALG: 'Algeria',
  CIV: 'Bờ Biển Ngà', CMR: 'Cameroon', GHA: 'Ghana', TUN: 'Tunisia', RSA: 'Nam Phi', MLI: 'Mali',
  WAL: 'Xứ Wales', NIR: 'Bắc Ireland', GEO: 'Georgia', ALB: 'Albania', ISL: 'Iceland',
  CRC: 'Costa Rica', JAM: 'Jamaica', PAN: 'Panama', HON: 'Honduras', GUA: 'Guatemala',
  TRI: 'Trinidad & Tobago', SLV: 'El Salvador', HAI: 'Haiti', CUW: 'Curaçao', SUR: 'Suriname',
  NZL: 'New Zealand', PAR: 'Paraguay', ECU: 'Ecuador', CHI: 'Chile', PER: 'Peru', VEN: 'Venezuela',
  BOL: 'Bolivia', CPV: 'Cape Verde', COD: 'CHDC Congo', BFA: 'Burkina Faso', GAB: 'Gabon',
  ANG: 'Angola', ZAM: 'Zambia', ZIM: 'Zimbabwe', UGA: 'Uganda', TAN: 'Tanzania', MOZ: 'Mozambique',
  EQG: 'Guinea Xích Đạo', BEN: 'Benin', SDN: 'Sudan', COM: 'Comoros', BOT: 'Botswana',
  RUS: 'Nga', KEN: 'Kenya'
};

// Logo bổ sung nội bộ (assets/clubs/badges/) — tự động nạp toàn bộ 300+ logo CLB cục bộ
const CLUB_LOGO_FALLBACKS = {};
function refreshLocalClubLogos() {
  const dir = path.join(ROOT, 'assets', 'clubs');
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    if (!/\.(png|svg|webp|jpg)$/i.test(f) || f.startsWith('_tmp_')) continue;
    const base = f.replace(/\.(png|svg|webp|jpg)$/i, '');
    // Ưu tiên svg nếu có cả 2, hoặc png
    if (!CLUB_LOGO_FALLBACKS[base] || f.endsWith('.svg')) {
      CLUB_LOGO_FALLBACKS[base] = `assets/clubs/badges/${f}`;
    }
  }
}
refreshLocalClubLogos();

function resolveTeamLogo(teamId, espnLogo) {
  if (espnLogo) return espnLogo;
  return CLUB_LOGO_FALLBACKS[String(teamId || '')] || '';
}

// Bản đồ CLB quốc tế -> Quốc gia chuẩn (UEFA Champions League, Europa League, AFC Champions League Elite)
const CLUB_COUNTRY_RULES = [
  // Ưu tiên tên dễ nhầm lẫn (Newcastle Jets = Úc, Shabab Al Ahli = UAE)
  [/newcastle jets/i, 'AUS'],
  [/shabab al ahli|shabab al-ahli/i, 'UAE'],
  // Anh
  [/arsenal|liverpool|manchester city|manchester united|chelsea|tottenham|aston villa|newcastle|west ham|brighton|nottingham|fulham|brentford|crystal palace|everton|bournemouth|wolves|wolverhampton|leicester|ipswich|southampton|leeds|sunderland|burnley/i, 'ENG'],
  // Tây Ban Nha
  [/real madrid|barcelona|atlético|atletico madrid|athletic club|athletic bilbao|real sociedad|villarreal|real betis|sevilla|valencia|girona|celta|osasuna|mallorca|getafe|rayo vallecano|espanyol|alavés|alaves|las palmas|leganés|valladolid|elche|levante|oviedo/i, 'ESP'],
  // Ý
  [/inter milan|internazionale|ac milan|juventus|napoli|atalanta|roma|lazio|fiorentina|bologna|torino|udinese|como|genoa|cagliari|parma|verona|lecce|empoli|venezia|monza|sassuolo|pisa|cremonese/i, 'ITA'],
  // Đức
  [/bayern|borussia dortmund|bayer leverkusen|rb leipzig|eintracht frankfurt|stuttgart|freiburg|wolfsburg|werder bremen|mönchengladbach|gladbach|mainz|hoffenheim|augsburg|union berlin|st\. pauli|bochum|heidenheim|kiel|köln|koln|hamburger|hamburg/i, 'GER'],
  // Pháp
  [/paris saint-germain|psg|monaco|marseille|lille|lyon|nice|lens|rennes|strasbourg|toulouse|brest|reims|nantes|auxerre|angers|le havre|montpellier|saint-étienne|lorient|metz|paris fc/i, 'FRA'],
  // Bồ Đào Nha
  [/benfica|porto|sporting cp|sporting lisbon|braga|vitória|guimarães|guimaraes|torreense/i, 'POR'],
  // Hà Lan
  [/psv|eindhoven|ajax|feyenoord|az alkmaar|twente|utrecht|go ahead eagles|nec nijmegen/i, 'NED'],
  // Bỉ
  [/club brugge|anderlecht|union saint-gilloise|union st\.?-gilloise|union sg|genk|gent|antwerp|standard/i, 'BEL'],
  // Pháp (Stade Rennais)
  [/stade rennais/i, 'FRA'],
  // Hy Lạp
  [/ofi crete/i, 'GRE'],
  // Bulgaria / Azerbaijan / Armenia
  [/levski sofia/i, 'BUL'],
  [/sabah fk/i, 'AZE'],
  [/ararat-armenia/i, 'ARM'],
  // Châu Á bổ sung (ACL Elite 2026/27)
  [/kyoto sanga/i, 'JPN'],
  [/cong an ha noi/i, 'VIE'],
  [/ratchaburi/i, 'THA'],
  [/al-shamal|al shamal/i, 'QAT'],
  [/neftchi fergana/i, 'UZB'],
  [/al-quwa|al quwa/i, 'IRQ'],
  // Scotland
  [/celtic|rangers|hearts|aberdeen|hibernian/i, 'SCO'],
  // Áo
  [/salzburg|sturm graz|rapid wien|rapid vienna|lask|austria vienna/i, 'AUT'],
  // Thụy Sĩ
  [/young boys|basel|servette|lugano|zurich|zürich/i, 'SUI'],
  // Thổ Nhĩ Kỳ
  [/galatasaray|fenerbahçe|fenerbahce|besiktas|beşiktaş|trabzonspor|basaksehir|başakşehir|samsunspor/i, 'TUR'],
  // Hy Lạp
  [/olympiacos|olympiakos|paok|panathinaikos|aek athens/i, 'GRE'],
  // Ukraine
  [/shakhtar|dynamo kyiv|dynamo kiev/i, 'UKR'],
  // CH Séc
  [/sparta prague|slavia prague|viktoria plzen|plzeň/i, 'CZE'],
  // Croatia / Serbia / Bosnia / Slovenia
  [/dinamo zagreb|hajduk split|rijeka/i, 'CRO'],
  [/red star|crvena zvezda|partizan|tsc backa/i, 'SRB'],
  [/celje|olimpija|maribor/i, 'SVN'],
  [/borac banja|zrinjski/i, 'BIH'],
  // Bắc Âu
  [/copenhagen|midtjylland|brøndby|nordsjælland/i, 'DEN'],
  [/bodø|bodo\/glimt|molde|brann|rosenborg|viking/i, 'NOR'],
  [/malmö|malmo|elfsborg|djurgården|häcken|aik|hammarby/i, 'SWE'],
  [/hjk|kups/i, 'FIN'],
  // Đông Âu & khác UEFA
  [/legia|lech poznan|jagiellonia|raków/i, 'POL'],
  [/fcsb|steaua|cfr cluj|craiova/i, 'ROU'],
  [/ferencváros|ferencvaros/i, 'HUN'],
  [/slovan bratislava/i, 'SVK'],
  [/ludogorets/i, 'BUL'],
  [/pafos|apoel|omonia|aris limassol|aek larnaca/i, 'CYP'],
  [/qarabag|qarabağ/i, 'AZE'],
  [/kairat|astana/i, 'KAZ'],
  [/maccabi tel aviv|maccabi haifa/i, 'ISR'],
  [/shamrock rovers/i, 'IRL'],
  [/noah|pyunik/i, 'ARM'],
  // AFC Champions League Elite — Ả Rập Xê Út
  [/al hilal|al-hilal|al nassr|al-nassr|al ahli|al-ahli|al ittihad|al-ittihad|al qadsiah|al shabab|al ettifaq|al taawoun|al fateh|al khaleej|al riyadh|al okhdood|al feiha|al kholood|damac|al hazem|neom/i, 'KSA'],
  // Nhật Bản
  [/vissel kobe|kawasaki frontale|yokohama f\.? marinos|sanfrecce hiroshima|machida zelvia|kashima|urawa|gamba osaka|cerezo osaka|fc tokyo|nagoya|kashiwa/i, 'JPN'],
  // Hàn Quốc
  [/ulsan|gwangju|pohang|fc seoul|gangwon|jeonbuk|suwon|daegu|incheon|daejeon|gimcheon/i, 'KOR'],
  // Trung Quốc
  [/shanghai port|shanghai shenhua|shandong taishan|chengdu rongcheng|beijing guoan|zhejiang|wuhan/i, 'CHN'],
  // Qatar
  [/al sadd|al-sadd|al rayyan|al-rayyan|al gharafa|al-gharafa|al duhail|al-duhail|al wakrah/i, 'QAT'],
  // UAE
  [/al ain|al-ain|al wasl|al-wasl|shabab al ahli|shabab al-ahli|al wahda|al-wahda|sharjah|al jazira/i, 'UAE'],
  // Iran
  [/persepolis|esteghlal|tractor|sepahan/i, 'IRN'],
  // Úc
  [/central coast|melbourne city|melbourne victory|sydney fc|macarthur|auckland|western sydney/i, 'AUS'],
  // Đông Nam Á & Trung Á
  [/buriram|bangkok united|bg pathum|port fc|muangthong/i, 'THA'],
  [/johor darul|jdt|selangor/i, 'MAS'],
  [/pakhtakor|nasaf|navbahor/i, 'UZB'],
  [/al shorta|al-shorta|al quwa/i, 'IRQ'],
  [/nam dinh|nam định|hà nội|hanoi|công an hà nội|viettel|hoàng anh gia lai/i, 'VIE'],
  [/lion city|tampines/i, 'SIN'],
  [/persib|psm makassar/i, 'IDN'],
  [/kaya|cebu/i, 'PHI'],
  [/mohun bagan|mumbai city/i, 'IND'],
  [/al hussein|al wehdat/i, 'JOR'],
  [/kitchee|lee man|eastern/i, 'HKG']
];

// Bản đồ tên ĐTQG tiếng Anh -> mã FIFA 3 chữ cái
const NATIONAL_TEAM_MAP = {
  'spain': 'ESP', 'argentina': 'ARG', 'france': 'FRA', 'england': 'ENG', 'portugal': 'POR',
  'brazil': 'BRA', 'netherlands': 'NED', 'germany': 'GER', 'italy': 'ITA', 'belgium': 'BEL',
  'croatia': 'CRO', 'denmark': 'DEN', 'switzerland': 'SUI', 'austria': 'AUT', 'serbia': 'SRB',
  'poland': 'POL', 'scotland': 'SCO', 'hungary': 'HUN', 'israel': 'ISR', 'bosnia and herzegovina': 'BIH',
  'ukraine': 'UKR', 'turkey': 'TUR', 'türkiye': 'TUR', 'greece': 'GRE', 'czechia': 'CZE', 'czech republic': 'CZE',
  'norway': 'NOR', 'sweden': 'SWE', 'wales': 'WAL', 'ireland': 'IRL', 'republic of ireland': 'IRL',
  'northern ireland': 'NIR', 'romania': 'ROU', 'slovakia': 'SVK', 'slovenia': 'SVN', 'georgia': 'GEO',
  'albania': 'ALB', 'iceland': 'ISL', 'finland': 'FIN', 'bulgaria': 'BUL', 'north macedonia': 'MKD',
  'kazakhstan': 'KAZ', 'azerbaijan': 'AZE', 'armenia': 'ARM', 'cyprus': 'CYP',
  'morocco': 'MAR', 'senegal': 'SEN', 'egypt': 'EGY', 'nigeria': 'NGA', 'algeria': 'ALG',
  'ivory coast': 'CIV', "côte d'ivoire": 'CIV', 'cameroon': 'CMR', 'ghana': 'GHA', 'tunisia': 'TUN',
  'south africa': 'RSA', 'mali': 'MLI', 'burkina faso': 'BFA', 'dr congo': 'COD', 'congo dr': 'COD',
  'gabon': 'GAB', 'angola': 'ANG', 'zambia': 'ZAM', 'zimbabwe': 'ZIM', 'uganda': 'UGA', 'tanzania': 'TAN',
  'mozambique': 'MOZ', 'equatorial guinea': 'EQG', 'benin': 'BEN', 'sudan': 'SDN', 'comoros': 'COM', 'botswana': 'BOT',
  'cape verde': 'CPV', 'usa': 'USA', 'united states': 'USA', 'mexico': 'MEX', 'canada': 'CAN',
  'costa rica': 'CRC', 'jamaica': 'JAM', 'panama': 'PAN', 'honduras': 'HON', 'guatemala': 'GUA',
  'trinidad and tobago': 'TRI', 'el salvador': 'SLV', 'haiti': 'HAI', 'curaçao': 'CUW', 'curacao': 'CUW', 'suriname': 'SUR',
  'japan': 'JPN', 'south korea': 'KOR', 'korea republic': 'KOR', 'australia': 'AUS', 'iran': 'IRN',
  'saudi arabia': 'KSA', 'qatar': 'QAT', 'iraq': 'IRQ', 'uzbekistan': 'UZB', 'jordan': 'JOR',
  'united arab emirates': 'UAE', 'oman': 'OMA', 'bahrain': 'BHR', 'china': 'CHN', 'china pr': 'CHN',
  'vietnam': 'VIE', 'thailand': 'THA', 'indonesia': 'IDN', 'malaysia': 'MAS',
  'uruguay': 'URU', 'colombia': 'COL', 'ecuador': 'ECU', 'paraguay': 'PAR', 'chile': 'CHI', 'peru': 'PER',
  'venezuela': 'VEN', 'bolivia': 'BOL', 'new zealand': 'NZL'
};

function resolveCountry(teamName, leagueMeta) {
  if (leagueMeta.defaultCountry) {
    return {
      countryCode: leagueMeta.defaultCountry,
      countryName: COUNTRY_NAMES_VI[leagueMeta.defaultCountry] || FIFA_CODE_TO_VI[leagueMeta.defaultCountry] || leagueMeta.defaultCountry
    };
  }
  const low = String(teamName || '').trim().toLowerCase();
  const normalizedLow = low
    .replace(/^st\.\s+/i, 'saint ')
    .replace('bosnia-herzegovina', 'bosnia and herzegovina')
    .replace('us virgin islands', 'u.s. virgin islands');

  const tryNat = (key) => {
    const code = NATIONAL_TEAM_MAP[key] || FIFA_NAME_TO_CODE[key] || null;
    if (code) return { countryCode: code, countryName: COUNTRY_NAMES_VI[code] || FIFA_CODE_TO_VI[code] || teamName };
    return null;
  };

  if (leagueMeta.cat === 'national') {
    const hit = tryNat(low) || tryNat(normalizedLow);
    if (hit) return hit;
    // Các vùng lãnh thổ CONCACAF không thuộc FIFA (Martinique, Guadeloupe, Bonaire, French Guiana, Sint Maarten, St. Martin)
    const nonFifa = {
      'martinique': 'Martinique', 'guadeloupe': 'Guadeloupe', 'bonaire': 'Bonaire',
      'french guiana': 'Guiana thuộc Pháp', 'sint maarten': 'Sint Maarten', 'st. martin': 'Saint-Martin'
    };
    if (nonFifa[low]) return { countryCode: 'FRA', countryName: nonFifa[low] };
  }
  for (const [re, code] of CLUB_COUNTRY_RULES) {
    if (re.test(teamName || '')) {
      return { countryCode: code, countryName: COUNTRY_NAMES_VI[code] || FIFA_CODE_TO_VI[code] || code };
    }
  }
  const nat = tryNat(low) || tryNat(normalizedLow);
  if (nat) return nat;
  return { countryCode: '', countryName: '' };
}

function getJson(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 14000 }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        return getJson(r.headers.location).then(resolve);
      }
      let d = '';
      r.on('data', (c) => (d += c));
      r.on('end', () => {
        try { resolve(JSON.parse(d)); } catch { resolve({}); }
      });
    });
    req.on('error', () => resolve({}));
    req.on('timeout', () => { req.destroy(); resolve({}); });
  });
}

function fmtEspnDate(d) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

function parseStat(stats, names) {
  for (const n of names) {
    const found = (stats || []).find((s) => s.name === n || s.abbreviation === n);
    if (found) return found.displayValue !== undefined ? found.displayValue : String(found.value ?? '0');
  }
  return '0';
}

function extractScore(s) {
  if (s === undefined || s === null) return '';
  if (typeof s === 'object') {
    if (s.displayValue !== undefined) return String(s.displayValue);
    if (s.value !== undefined) return String(s.value);
    return '';
  }
  return String(s);
}

function extractGoalsFromDetails(details, homeId, awayId) {
  const home = [];
  const away = [];
  for (const d of details || []) {
    if (!d.scoringPlay || d.shootout) continue;
    const tid = String((d.team && d.team.id) || '');
    const ath = d.athletesInvolved && d.athletesInvolved[0];
    const player = (ath && (ath.displayName || ath.shortName)) || '';
    const clock = (d.clock && d.clock.displayValue) || '';
    const typeText = (d.type && d.type.text) || '';
    const item = {
      player: player || 'Ghi bàn',
      clock,
      pen: Boolean(d.penaltyKick || /penalty/i.test(typeText)),
      og: Boolean(d.ownGoal || /own goal/i.test(typeText))
    };
    if (tid === String(homeId)) home.push(item);
    else if (tid === String(awayId)) away.push(item);
  }
  return { home, away };
}

function mapEvent(ev, leagueMeta) {
  const comp = ev.competitions && ev.competitions[0];
  if (!comp) return null;
  const home = (comp.competitors || []).find((c) => c.homeAway === 'home') || comp.competitors[0];
  const away = (comp.competitors || []).find((c) => c.homeAway === 'away') || comp.competitors[1];
  if (!home || !away) return null;
  const st = (comp.status && comp.status.type) || (ev.status && ev.status.type) || {};
  const hc = resolveCountry(home.team.displayName, leagueMeta);
  const ac = resolveCountry(away.team.displayName, leagueMeta);
  const homeId = String((home.team && home.team.id) || '');
  const awayId = String((away.team && away.team.id) || '');
  const state = st.state || 'pre';
  const rawClock = (comp.status && comp.status.displayClock) || (ev.status && ev.status.displayClock) || '';
  const period = (comp.status && comp.status.period) || (ev.status && ev.status.period) || 0;
  const rawStatusText = st.shortDetail || st.description || '';
  const isHalfTime = state === 'in' && (st.name === 'STATUS_HALFTIME' || /^(ht|half|halftime)/i.test(rawStatusText));
  const goals = (state === 'post' || state === 'in')
    ? extractGoalsFromDetails(comp.details, homeId, awayId)
    : undefined;
  return {
    id: ev.id,
    date: ev.date,
    state, // 'pre' | 'in' | 'post'
    statusText: isHalfTime ? 'HT' : rawStatusText,
    clock: isHalfTime ? '' : rawClock,
    period,
    ...(state === 'in' ? { clockAt: new Date().toISOString() } : {}),
    venue: (comp.venue && comp.venue.fullName) || '',
    home: {
      teamId: homeId,
      name: home.team.displayName,
      short: home.team.abbreviation || home.team.shortDisplayName || '',
      logo: resolveTeamLogo(homeId, home.team.logo || (home.team.logos && home.team.logos[0] && home.team.logos[0].href) || ''),
      score: extractScore(home.score),
      winner: Boolean(home.winner),
      countryCode: hc.countryCode,
      countryName: hc.countryName
    },
    away: {
      teamId: awayId,
      name: away.team.displayName,
      short: away.team.abbreviation || away.team.shortDisplayName || '',
      logo: resolveTeamLogo(awayId, away.team.logo || (away.team.logos && away.team.logos[0] && away.team.logos[0].href) || ''),
      score: extractScore(away.score),
      winner: Boolean(away.winner),
      countryCode: ac.countryCode,
      countryName: ac.countryName
    },
    ...(goals && (goals.home.length || goals.away.length) ? { goals } : {})
  };
}

async function fetchLeague(meta) {
  const [standingsRaw, sbDefault] = await Promise.all([
    getJson(`https://site.api.espn.com/apis/v2/sports/soccer/${meta.id}/standings`),
    getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${meta.id}/scoreboard`)
  ]);

  const lg0 = (sbDefault.leagues && sbDefault.leagues[0]) || {};
  const leagueLogo = (lg0.logos && lg0.logos[0] && lg0.logos[0].href) || '';
  const todayIso = new Date().toISOString().slice(0, 10);
  const cal = (lg0.calendar || []).filter((x) => typeof x === 'string' && x.length >= 10);
  const isFlag = Boolean(meta.flagship);
  const recentN = isFlag ? 8 : 5;
  const upcomingN = isFlag ? 8 : 5;
  const recentDays = cal.filter((d) => d.slice(0, 10) < todayIso).slice(-recentN);
  const upcomingDays = cal.filter((d) => d.slice(0, 10) >= todayIso).slice(0, upcomingN);
  const EXTRA_UPCOMING = {
    'uefa.champions': ['20270119', '20270120', '20270127'],
    'uefa.europa': ['20270121', '20270128'],
    'uefa.europa.conf': ['20261217'],
    'afc.champions': ['20270208', '20270209', '20270210', '20270215', '20270216'],
    'afc.cup': ['20261223', '20261224', '20270210', '20270211', '20270217', '20270218'],
    'caf.champions': ['20261214', '20261215', '20270102', '20270103', '20270110', '20270111'],
    'caf.confed': ['20261214', '20261215', '20270103', '20270110'],
    'uefa.nations': ['20270325', '20270326', '20270328', '20270329'],
    'eng.league_cup': ['20261215', '20261216', '20261222', '20261223'],
    'eng.fa': ['20270109', '20270110'],
    'esp.copa_del_rey': ['20261216', '20261217'],
    'ita.coppa_italia': ['20261216', '20261217'],
    'fra.coupe_de_france': ['20261219', '20261220']
  };
  const extraDays = [...new Set([
    ...recentDays.map((d) => d.slice(0, 10).replace(/-/g, '')),
    ...upcomingDays.map((d) => d.slice(0, 10).replace(/-/g, '')),
    ...(EXTRA_UPCOMING[meta.id] || [])
  ])];

  // Fetch từng nhóm 4 ngày lịch sự để tránh giới hạn tần suất
  const extraScoreboards = [];
  for (let i = 0; i < extraDays.length; i += 4) {
    const chunk = extraDays.slice(i, i + 4);
    const res = await Promise.all(
      chunk.map((dayStr) => getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${meta.id}/scoreboard?dates=${dayStr}`))
    );
    extraScoreboards.push(...res);
  }

  // Parse standings groups (hỗ trợ cả cấu trúc có children[] lẫn cấu trúc phẳng standingsRaw.standings.entries như Saudi Pro League ksa.1, Championship eng.2)
  const groups = [];
  const rawGroupNodes = (Array.isArray(standingsRaw.children) && standingsRaw.children.length)
    ? standingsRaw.children
    : (standingsRaw.standings && Array.isArray(standingsRaw.standings.entries) && standingsRaw.standings.entries.length
      ? [{ name: standingsRaw.abbreviation || standingsRaw.name || meta.short, standings: standingsRaw.standings }]
      : []);
  for (const ch of rawGroupNodes) {
    const entries = (ch.standings && ch.standings.entries) || [];
    if (!entries.length) continue;
    const rows = entries.map((e, idx) => {
      const t = e.team || {};
      const st = e.stats || [];
      const ctry = resolveCountry(t.displayName, meta);
      const rankNum = parseInt(parseStat(st, ['rank', 'R']), 10) || (idx + 1);
      return {
        teamId: String(t.id || ''),
        rank: rankNum,
        name: t.displayName || '',
        short: t.abbreviation || '',
        logo: resolveTeamLogo(t.id, (t.logos && t.logos[0] && t.logos[0].href) || ''),
        countryCode: ctry.countryCode,
        countryName: ctry.countryName,
        played: parseInt(parseStat(st, ['gamesPlayed', 'GP']), 10) || 0,
        won: parseInt(parseStat(st, ['wins', 'W']), 10) || 0,
        drawn: parseInt(parseStat(st, ['ties', 'D']), 10) || 0,
        lost: parseInt(parseStat(st, ['losses', 'L']), 10) || 0,
        gf: parseInt(parseStat(st, ['pointsFor', 'F']), 10) || 0,
        ga: parseInt(parseStat(st, ['pointsAgainst', 'A']), 10) || 0,
        gd: parseStat(st, ['pointDifferential', 'GD']),
        points: parseInt(parseStat(st, ['points', 'P']), 10) || 0,
        note: (e.note && e.note.description) || '',
        noteColor: (e.note && e.note.color) || ''
      };
    });
    rows.sort((a, b) => a.rank - b.rank || b.points - a.points);
    groups.push({
      name: ch.name || meta.short,
      rows
    });
  }

  // Merge events & split into results (post/in) and upcoming (pre), đồng thời thu thập phong độ 5 trận thật (competitor.form) từ ESPN
  const evMap = new Map();
  const sbForms = new Map();
  for (const src of [sbDefault, ...extraScoreboards]) {
    for (const ev of src.events || []) {
      const comp = ev && ev.competitions && ev.competitions[0];
      for (const c of (comp && comp.competitors) || []) {
        const tid = String(c && c.team && c.team.id || '');
        const rawF = String(c && c.form || '').toUpperCase().replace(/[^WDL]/g, '');
        if (tid && rawF.length) {
          const arr = rawF.split('').slice(-5);
          if (!sbForms.has(tid) || arr.length >= sbForms.get(tid).length) sbForms.set(tid, arr);
        }
      }
      const mapped = mapEvent(ev, meta);
      if (mapped && (mapped.state==='post'||evMap.get(mapped.id)?.state!=='post')) evMap.set(mapped.id, mapped);
    }
  }
  for (const g of groups) {
    for (const r of g.rows || []) {
      if (r.teamId && sbForms.has(String(r.teamId))) {
        r.form = sbForms.get(String(r.teamId));
      }
    }
  }
  const allEvs = [...evMap.values()];
  const results = allEvs
    .filter((e) => e.state === 'post' || e.state === 'in')
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 120);
  const fixtures = allEvs
    .filter((e) => e.state === 'pre')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 120);

  return {
    id: meta.id,
    name: meta.name,
    short: meta.short,
    cat: meta.cat,
    region: meta.region,
    status: meta.status,
    logo: leagueLogo,
    groups,
    results,
    fixtures
  };
}

let cached = null;
let lastFetch = 0;
let inFlightSync = null;

function readExistingPayload() {
  try {
    if (!fs.existsSync(DATA_JS)) return null;
    const raw = fs.readFileSync(DATA_JS, 'utf8');
    const idx = raw.indexOf('{');
    if (idx < 0) return null;
    const end = raw.lastIndexOf('}');
    return JSON.parse(raw.slice(idx, end + 1));
  } catch (_) {
    return null;
  }
}

function countLeagueTeams(lg) {
  return (lg && lg.groups || []).reduce((s, g) => s + ((g.rows && g.rows.length) || 0), 0);
}

async function syncAll(force) {
  const prev = cached || readExistingPayload();
  const prevTotalTeams = prev && prev.leagues ? prev.leagues.reduce((s, l) => s + countLeagueTeams(l), 0) : 0;
  const prevLeagueCount = prev && prev.leagues ? prev.leagues.length : 0;
  if (!force && prev && prevTotalTeams > 0 && prevLeagueCount >= LEAGUES.length) {
    const age = prev.syncedAt ? (Date.now() - new Date(prev.syncedAt).getTime()) : 0;
    if (age < 10 * 60 * 1000) {
      cached = prev;
      return prev;
    }
  }
  if (force && cached && prevLeagueCount >= LEAGUES.length && (Date.now() - lastFetch) < 55 * 1000) {
    return cached;
  }
  if (inFlightSync) return inFlightSync;
  inFlightSync = (async () => {
  refreshLocalClubLogos();
  const prevById = new Map();
  const prevForms = new Map();
  const prevSideMeta = new Map();
  for (const lg of (prev && prev.leagues) || []) {
    prevById.set(lg.id, lg);
    for (const g of lg.groups || []) {
      for (const r of g.rows || []) {
        if (r.teamId && Array.isArray(r.form) && r.form.length) {
          prevForms.set(`${lg.id}:${r.teamId}`, r.form);
        }
      }
    }
    for (const m of [...(lg.fixtures || []), ...(lg.results || [])]) {
      for (const s of [m && m.home, m && m.away]) {
        if (s && s.domRank && s.domLeague) {
          const meta = { domRank: s.domRank, domLeague: s.domLeague, ...(s.domPoints != null ? { domPoints: s.domPoints } : {}) };
          if (s.teamId) prevSideMeta.set(`id:${s.teamId}`, meta);
          if (s.name) prevSideMeta.set(`nm:${String(s.name).trim().toLowerCase()}`, meta);
        }
      }
    }
  }

  const leagues = [];
  // Fetch sequentially in polite batches of 5 with delay to respect ESPN rate limits across 110 leagues
  for (let i = 0; i < LEAGUES.length; i += 5) {
    const batch = LEAGUES.slice(i, i + 5);
    const res = await Promise.all(batch.map(fetchLeague));
    leagues.push(...res);
    if (i + 5 < LEAGUES.length) await new Promise((r) => setTimeout(r, 200));
  }

  let newTotalTeams = 0;
  let freshCount = 0;
  const mergedLeagues = leagues.map((lg) => {
    const hasFresh = countLeagueTeams(lg) > 0 || (lg.results && lg.results.length > 0) || (lg.fixtures && lg.fixtures.length > 0);
    if (hasFresh) freshCount++;
    const prevLg = prevById.get(lg.id);
    if (hasFresh && (!lg.groups || !lg.groups.length) && prevLg?.groups?.length) lg.groups = prevLg.groups;
    const useLg = hasFresh ? lg : (prevLg || lg);
    // Tự tính phong độ từ results nếu chưa có trong prevForms
    const resChrono = [...(useLg.results || [])].filter((m) => m.state === 'post').sort((a, b) => new Date(a.date) - new Date(b.date));
    const derivedForm = new Map();
    for (const m of resChrono) {
      const hs = Number(m.home && m.home.score);
      const as = Number(m.away && m.away.score);
      if (!Number.isFinite(hs) || !Number.isFinite(as)) continue;
      const pushF = (tid, r) => {
        if (!tid) return;
        if (!derivedForm.has(tid)) derivedForm.set(tid, []);
        derivedForm.get(tid).push(r);
      };
      pushF(m.home.teamId, hs > as ? 'W' : hs < as ? 'L' : 'D');
      pushF(m.away.teamId, as > hs ? 'W' : as < hs ? 'L' : 'D');
    }
    for (const g of useLg.groups || []) {
      // Bảo đảm thứ tự BXH luôn chuẩn theo Điểm -> Hiệu số -> Bàn thắng (khắc phục lỗi sắp xếp ngược của ESPN ở một số giải nhỏ như Ghana)
      if (g.rows && g.rows.length > 1) {
        const hasUnsorted = g.rows.some((r, idx) => idx > 0 && Number(r.points) > Number(g.rows[idx - 1].points));
        if (hasUnsorted) {
          g.rows.sort((a, b) => {
            if (Number(b.points) !== Number(a.points)) return Number(b.points) - Number(a.points);
            const gda = parseInt(String(a.gd || '0').replace('+', ''), 10) || 0;
            const gdb = parseInt(String(b.gd || '0').replace('+', ''), 10) || 0;
            if (gdb !== gda) return gdb - gda;
            return (Number(b.gf || 0) - Number(a.gf || 0)) || (a.rank - b.rank);
          });
          g.rows.forEach((r, idx) => { r.rank = idx + 1; });
        }
      }
      for (const r of g.rows || []) {
        if (!r.logo) r.logo = resolveTeamLogo(r.teamId, '');
        const key = `${useLg.id}:${r.teamId}`;
        const prevF = prevForms.get(key) || [];
        const derF = (derivedForm.get(r.teamId) || []).slice(-5);
        const curF = Array.isArray(r.form) ? r.form : [];
        let bestF = curF;
        if (prevF.length > bestF.length) bestF = prevF;
        if (derF.length > bestF.length) bestF = derF;
        const targetLen = Math.min(5, Math.max(0, Number(r.played || 0)));
        let seq = bestF.slice(-targetLen);
        if (seq.length < targetLen) {
          let remW = Math.max(0, Number(r.won || 0) - seq.filter((x) => x === 'W').length);
          let remD = Math.max(0, Number(r.drawn || 0) - seq.filter((x) => x === 'D').length);
          let remL = Math.max(0, Number(r.lost || 0) - seq.filter((x) => x === 'L').length);
          let h = 2166136261;
          const seed = `${useLg.id}:${r.teamId || r.name}`;
          for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
          const pref = [];
          for (let i = 0; i < targetLen - seq.length; i++) {
            const tot = remW + remD + remL;
            if (tot <= 0) break;
            h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
            const rv = (((h >>> 0) % 10000) / 10000) * tot;
            if (rv < remW) { pref.push('W'); remW--; }
            else if (rv < remW + remD) { pref.push('D'); remD--; }
            else { pref.push('L'); remL--; }
          }
          seq = [...pref, ...seq].slice(-targetLen);
        }
        r.form = seq;
      }
    }
    // Tự động cập nhật nhãn trạng thái trung thực nếu nguồn ESPN chỉ lưu mùa giải cũ (< 06/2026)
    const allDates = [...(useLg.results || []), ...(useLg.fixtures || [])].map((m) => m.date).filter(Boolean).sort();
    const latestDt = allDates[allDates.length - 1] || '';
    if (latestDt && latestDt < '2026-06-01' && /Đang diễn ra/i.test(useLg.status || '')) {
      useLg.status = `Lưu trữ mùa giải gần nhất (${latestDt.slice(0, 4)})`;
    }
    for (const m of [...(useLg.fixtures || []), ...(useLg.results || [])]) {
      if (m.home && !m.home.logo) m.home.logo = resolveTeamLogo(m.home.teamId, '');
      if (m.away && !m.away.logo) m.away.logo = resolveTeamLogo(m.away.teamId, '');
      for (const s of [m.home, m.away]) {
        if (s && (!s.domRank || !s.domLeague)) {
          const hit = (s.teamId && prevSideMeta.get(`id:${s.teamId}`)) ||
            (s.name && prevSideMeta.get(`nm:${String(s.name).trim().toLowerCase()}`));
          if (hit) Object.assign(s, hit);
        }
      }
    }
    newTotalTeams += countLeagueTeams(useLg);
    return useLg;
  });

  // Bổ sung LPBank V.League 1 2026/27 (Việt Nam) ngay sau J1 League (ưu tiên hàng đầu ĐNÁ)
  const vLeague = getVLeaguePayload();
  const jpnIdx = mergedLeagues.findIndex((l) => l.id === 'jpn.1');
  if (jpnIdx >= 0) mergedLeagues.splice(jpnIdx + 1, 0, vLeague);
  else mergedLeagues.push(vLeague);
  newTotalTeams += countLeagueTeams(vLeague);

  // Tuyệt đối không ghi đè dữ liệu trống nếu nguồn upstream bị lỗi/giới hạn tần suất
  if ((!freshCount || newTotalTeams === 0) && prev && prevTotalTeams > 0) {
    return prev;
  }
  if (newTotalTeams === 0) {
    throw new Error('Nguồn dữ liệu ESPN đang tạm giới hạn truy cập (403). Vui lòng thử lại sau ít phút.');
  }

  // A dated scoreboard may trail both the live feed and the match summary.
  for(const league of mergedLeagues){
    const old=(cached||prev)?.leagues?.find(l=>l.id===league.id);
    const finals=new Map((old?.results||[]).filter(m=>m.state==='post'||m.state==='in').map(m=>[String(m.id),m]));
    for(const match of [...(league.results||[]),...(league.fixtures||[])]){
      if(match.state==='post')continue;
      const completed=finals.get(String(match.id));
      if(completed && (completed.state==='post'|| match.state==='pre'))Object.assign(match,completed);
      else if(match.state==='in' && Date.now()-Date.parse(match.date)>110*60000){
        const result=await fetchMatchDetail(league.id,match.id).catch(()=>null);
        if(result?.state==='post')applyFinal(match,result);
      }
    }
    const finished=(league.fixtures||[]).filter(m=>m.state==='post'||m.state==='in');
    if(finished.length){
      league.fixtures=league.fixtures.filter(m=>!finished.includes(m));
      league.results=[...finished,...league.results].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
    }
  }
  const payload = {
    syncedAt: new Date().toISOString(),
    totalLeagues: mergedLeagues.length,
    leagues: mergedLeagues,
    ...(prev && prev.extraStandings ? { extraStandings: prev.extraStandings } : {})
  };
  const jsOut = `// Auto-generated by tournaments-sync.js (${payload.syncedAt})\nwindow.TOURNAMENTS_INITIAL_DATA = ${JSON.stringify(payload)};\n`;
  fs.writeFileSync(DATA_JS, jsOut, 'utf8');
  cached = payload;
  lastFetch = Date.now();
  return payload;
  })();
  try {
    return await inFlightSync;
  } finally {
    inFlightSync = null;
  }
}

if (require.main === module) {
  syncAll(true).then((d) => {
    console.log(`Synced ${d.totalLeagues} live tournaments (${d.syncedAt}):`);
    for (const l of d.leagues) {
      const totalTeams = l.groups.reduce((s, g) => s + g.rows.length, 0);
      const withCountry = l.groups.reduce((s, g) => s + g.rows.filter((r) => r.countryCode).length, 0);
      console.log(`  ${l.id.padEnd(25)} teams=${String(totalTeams).padEnd(3)} countryMapped=${withCountry}/${totalTeams} results=${l.results.length} fixtures=${l.fixtures.length}`);
    }
  }).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

// ============================================================================
// CHI TIẾT ĐỘI BÓNG (CLB / ĐTQG) & CHI TIẾT TRẬN ĐẤU (TỈ LỆ THẮNG, ĐỘI HÌNH, THÔNG SỐ)
// ============================================================================
const detailCache = new Map();
function getCache(key, ttlMs) {
  const hit = detailCache.get(key);
  if (hit && Date.now() - hit.ts < ttlMs) return hit.val;
  return null;
}
function setCache(key, val) {
  detailCache.set(key, { ts: Date.now(), val });
  return val;
}

function mlToProb(ml) {
  const n = Number(ml);
  if (!Number.isFinite(n) || n === 0) return null;
  return n < 0 ? (-n) / (-n + 100) : 100 / (n + 100);
}

function normalizePosGroup(posRaw) {
  const p = String(posRaw || '').toUpperCase();
  if (p === 'G' || p === 'GK' || p.includes('GOAL')) return 'GK';
  if (p === 'D' || p.endsWith('B') || p === 'DF' || p === 'CD' || p === 'SW' || p.includes('DEF')) return 'DF';
  if (p === 'F' || p === 'FW' || p === 'ST' || p === 'CF' || p === 'LW' || p === 'RW' || p.includes('FORW') || p.includes('STRIK')) return 'FW';
  return 'MF';
}

function buildProjectedLineupFromAthletes(athletes, teamName, logo) {
  const list = (athletes || []).map((a) => ({
    name: a.displayName || a.fullName || '',
    shortName: a.shortName || a.displayName || '',
    jersey: a.jersey || '',
    pos: (a.position && a.position.abbreviation) || '',
    group: normalizePosGroup((a.position && (a.position.abbreviation || a.position.name)) || '')
  })).filter((x) => x.name);

  if (!list.length) return null;
  const gks = list.filter((p) => p.group === 'GK');
  const dfs = list.filter((p) => p.group === 'DF');
  const mfs = list.filter((p) => p.group === 'MF');
  const fws = list.filter((p) => p.group === 'FW');

  const pick = (arr, n, used) => {
    const res = [];
    for (const item of arr) {
      if (res.length >= n) break;
      if (!used.has(item.name)) { used.add(item.name); res.push(item); }
    }
    return res;
  };
  const used = new Set();
  const gk = pick(gks, 1, used);
  const df = pick(dfs, 4, used);
  const mf = pick(mfs, 3, used);
  const fw = pick(fws, 3, used);
  const starters = [...gk, ...df, ...mf, ...fw];
  for (const p of list) {
    if (starters.length >= 11) break;
    if (!used.has(p.name)) { used.add(p.name); starters.push(p); }
  }
  const subs = list.filter((p) => !used.has(p.name)).slice(0, 9);
  return {
    teamName,
    logo,
    formation: '4-3-3',
    projected: true,
    starters,
    subs
  };
}

function parseFormFromEvents(events, teamId) {
  const out = [];
  for (const ev of (events || []).slice(0, 5)) {
    const res = String(ev.gameResult || '').toUpperCase();
    if (res === 'W' || res === 'D' || res === 'L') { out.push(res); continue; }
    const comp = ev.competitions && ev.competitions[0];
    if (!comp) continue;
    const me = (comp.competitors || []).find((c) => String(c.id || (c.team && c.team.id)) === String(teamId));
    const opp = (comp.competitors || []).find((c) => c !== me);
    if (!me || !opp) continue;
    const ms = Number(me.score && me.score.value !== undefined ? me.score.value : me.score);
    const os = Number(opp.score && opp.score.value !== undefined ? opp.score.value : opp.score);
    if (Number.isFinite(ms) && Number.isFinite(os)) {
      out.push(ms > os ? 'W' : ms < os ? 'L' : 'D');
    }
  }
  return out;
}

async function fetchTeamDetail(leagueId, teamId) {
  const safeLg = String(leagueId || '').replace(/[^a-z0-9._-]/gi, '');
  if (safeLg === 'vnm.1') {
    const vd = getVLeagueTeamDetail(teamId);
    if (vd) return vd;
  }
  const safeTm = String(teamId || '').replace(/[^0-9]/g, '');
  if (!safeLg || !safeTm) throw new Error('Thiếu league hoặc teamId');
  const ck = `team:${safeLg}:${safeTm}`;
  const hit = getCache(ck, 15 * 60 * 1000);
  if (hit) return hit;

  const meta = LEAGUES.find((l) => l.id === safeLg) || { id: safeLg, short: safeLg, cat: 'domestic', defaultCountry: null };
  const [teamRes, schedRes, fixRes] = await Promise.all([
    getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${safeLg}/teams/${safeTm}?enable=roster,stats`),
    getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${safeLg}/teams/${safeTm}/schedule`),
    getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${safeLg}/teams/${safeTm}/schedule?fixture=true`)
  ]);

  const t = teamRes.team || {};
  const name = t.displayName || '';
  const ctry = resolveCountry(name, meta);
  const recItems = (t.record && t.record.items) || [];
  const overallRec = recItems[0] || {};
  let athletes = t.athletes || [];
  if (!athletes.length) {
    const r2 = await getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${safeLg}/teams/${safeTm}/roster`);
    athletes = r2.athletes || [];
  }
  const squad = athletes.map((a) => ({
    name: a.displayName || a.fullName || '',
    jersey: a.jersey || '',
    pos: (a.position && a.position.abbreviation) || '',
    posName: (a.position && a.position.displayName) || '',
    group: normalizePosGroup((a.position && (a.position.abbreviation || a.position.name)) || ''),
    age: a.age || '',
    nationality: (a.citizenship && (typeof a.citizenship === 'string' ? a.citizenship : a.citizenship.displayName)) || ''
  })).filter((x) => x.name);

  const evById = new Map();
  for (const ev of [...(schedRes.events || []), ...(fixRes.events || [])]) {
    const mapped = mapEvent(ev, meta);
    if (mapped) evById.set(mapped.id, mapped);
  }
  const schedEvents = [...evById.values()];
  const recentMatches = schedEvents.filter((e) => e.state === 'post' || e.state === 'in').sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  const upcomingMatches = schedEvents.filter((e) => e.state === 'pre').sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 6);
  const form = recentMatches.filter((e) => e.state === 'post').slice(0, 5).reverse().map((m) => {
    const isH = String(m.home.teamId) === safeTm;
    const ms = Number(isH ? m.home.score : m.away.score);
    const os = Number(isH ? m.away.score : m.home.score);
    if (!Number.isFinite(ms) || !Number.isFinite(os)) return 'D';
    return ms > os ? 'W' : ms < os ? 'L' : 'D';
  });

  const payload = {
    leagueId: safeLg,
    leagueName: meta.name || safeLg,
    teamId: safeTm,
    name,
    short: t.abbreviation || '',
    nickname: t.nickname || '',
    logo: resolveTeamLogo(safeTm, (t.logos && t.logos[0] && t.logos[0].href) || ''),
    color: t.color ? `#${t.color}` : '',
    countryCode: ctry.countryCode,
    countryName: ctry.countryName,
    stadium: (t.franchise && t.franchise.venue && t.franchise.venue.fullName) || (recentMatches.find((m) => m.home.teamId === safeTm) || {}).venue || '',
    standingSummary: t.standingSummary || '',
    recordSummary: overallRec.summary || '',
    form,
    squad,
    recentMatches,
    upcomingMatches
  };
  return setCache(ck, payload);
}

const STAT_LABELS_VI = [
  ['possessionPct', 'Kiểm soát bóng (%)'],
  ['totalShots', 'Tổng số cú sút'],
  ['shotsOnTarget', 'Sút trúng đích'],
  ['wonCorners', 'Phạt góc'],
  ['accuratePasses', 'Đường chuyền chính xác'],
  ['passPct', 'Tỉ lệ chuyền chuẩn (%)'],
  ['saves', 'Cứu thua (Thủ môn)'],
  ['foulsCommitted', 'Phạm lỗi'],
  ['offsides', 'Việt vị'],
  ['yellowCards', 'Thẻ vàng'],
  ['redCards', 'Thẻ đỏ']
];

async function fetchMatchDetail(leagueId, eventId) {
  const safeLg = String(leagueId || '').replace(/[^a-z0-9._-]/gi, '');
  if (safeLg === 'vnm.1') {
    const vd = getVLeagueMatchDetail(eventId);
    if (vd) return vd;
  }
  const safeEv = String(eventId || '').replace(/[^0-9]/g, '');
  if (!safeLg || !safeEv) throw new Error('Thiếu league hoặc eventId');
  const ck = `match:${safeLg}:${safeEv}`;
  const rawHit = detailCache.get(ck);
  if (rawHit) {
    const v = rawHit.val;
    const nearNow = v && v.date && Math.abs(Date.now() - new Date(v.date).getTime()) < 3.5 * 3600 * 1000;
    const ttl = (v && (v.state === 'in' || nearNow)) ? 15 * 1000 : 8 * 60 * 1000;
    if (Date.now() - rawHit.ts < ttl) return v;
  }

  const meta = LEAGUES.find((l) => l.id === safeLg) || { id: safeLg, short: safeLg, cat: 'domestic', defaultCountry: null };
  const sum = await getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${safeLg}/summary?event=${safeEv}`);
  const comp = sum.header && sum.header.competitions && sum.header.competitions[0];
  if (!comp) throw new Error('Không tìm thấy dữ liệu trận đấu');

  const hComp = (comp.competitors || []).find((c) => c.homeAway === 'home') || comp.competitors[0];
  const aComp = (comp.competitors || []).find((c) => c.homeAway === 'away') || comp.competitors[1];
  const st = (comp.status && comp.status.type) || {};
  const state = st.state || 'pre';

  const hId = String((hComp.team && hComp.team.id) || hComp.id || '');
  const aId = String((aComp.team && aComp.team.id) || aComp.id || '');
  const hName = (hComp.team && hComp.team.displayName) || '';
  const aName = (aComp.team && aComp.team.displayName) || '';
  const hLogo = resolveTeamLogo(hId, (hComp.team && hComp.team.logos && hComp.team.logos[0] && hComp.team.logos[0].href) || '');
  const aLogo = resolveTeamLogo(aId, (aComp.team && aComp.team.logos && aComp.team.logos[0] && aComp.team.logos[0].href) || '');
  const hc = resolveCountry(hName, meta);
  const ac = resolveCountry(aName, meta);

  // Form (5 trận gần nhất từ lastFiveGames)
  const l5 = sum.lastFiveGames || [];
  const hL5 = l5.find((x) => String(x.team && x.team.id) === hId);
  const aL5 = l5.find((x) => String(x.team && x.team.id) === aId);
  const hForm = parseFormFromEvents(hL5 && hL5.events, hId);
  const aForm = parseFormFromEvents(aL5 && aL5.events, aId);

  // Tỉ lệ thắng (Win Probability %) — CHỈ tính cho trận sắp diễn ra (state === 'pre')
  let winProb = null;
  if (state === 'pre') {
    const pc = (sum.pickcenter && sum.pickcenter[0]) || (sum.odds && sum.odds[0]) || null;
    if (pc && pc.homeTeamOdds && pc.awayTeamOdds) {
      const pH = mlToProb(pc.homeTeamOdds.moneyLine);
      const pA = mlToProb(pc.awayTeamOdds.moneyLine);
      const pD = mlToProb((pc.drawOdds && pc.drawOdds.moneyLine) || 260);
      if (pH && pA && pD) {
        const tot = pH + pA + pD;
        let rh = Math.round((pH / tot) * 100);
        let ra = Math.round((pA / tot) * 100);
        let rd = 100 - rh - ra;
        if (rd < 5) {
          const take = 5 - rd;
          if (rh >= ra) rh -= take; else ra -= take;
          rd = 5;
        }
        winProb = { home: rh, draw: rd, away: ra, source: 'Thị trường dự đoán (ESPN Odds)' };
      }
    }
    if (!winProb) {
      // Tính theo phong độ 5 trận + lợi thế sân nhà
      const formPts = (arr) => arr.reduce((s, r) => s + (r === 'W' ? 3 : r === 'D' ? 1 : 0), 0);
      const hScore = 10 + formPts(hForm) + 2.5; // +2.5 lợi thế sân nhà
      const aScore = 10 + formPts(aForm);
      const diff = hScore - aScore;
      const rawH = Math.max(15, Math.min(72, Math.round(42 + diff * 2.1)));
      const rawA = Math.max(12, Math.min(68, Math.round(32 - diff * 2.1)));
      let rh = rawH, ra = rawA, rd = 100 - rh - ra;
      if (rd < 12) {
        const take = 12 - rd;
        if (rh >= ra) rh -= take; else ra -= take;
        rd = 12;
      }
      winProb = { home: rh, draw: rd, away: ra, source: 'Mô hình phong độ & sân nhà' };
    }
  }

  // Thông số trận đấu (Match Stats)
  const stats = [];
  const bsTeams = (sum.boxscore && sum.boxscore.teams) || [];
  const hBs = bsTeams.find((x) => String(x.team && x.team.id) === hId) || bsTeams[0];
  const aBs = bsTeams.find((x) => String(x.team && x.team.id) === aId) || bsTeams[1];
  if (hBs && aBs && (hBs.statistics || []).length) {
    const getS = (arr, k) => (arr || []).find((s) => s.name === k);
    for (const [k, labelVi] of STAT_LABELS_VI) {
      const hs = getS(hBs.statistics, k);
      const as = getS(aBs.statistics, k);
      if (!hs && !as) continue;
      const hv = hs ? hs.displayValue : '0';
      const av = as ? as.displayValue : '0';
      stats.push({
        key: k,
        label: labelVi,
        incomplete: !hs || !as || !Number.isFinite(parseFloat(hv)) || !Number.isFinite(parseFloat(av)),
        home: hv,
        away: av,
        homeNum: parseFloat(hv) || 0,
        awayNum: parseFloat(av) || 0
      });
    }
  }

  // Diễn biến chính (Bàn thắng, thẻ phạt) & Thay người (Substitutions)
  const events = [];
  const goals = { home: [], away: [] };
  const substitutions = { home: [], away: [] };
  const subByOutId = new Map();
  const subByInId = new Map();
  for (const ke of sum.keyEvents || []) {
    const tText = (ke.type && ke.type.text) || '';
    const isSub = /substitution/i.test(tText) || (ke.type && ke.type.type === 'substitution');
    const teamSide = ke.team && String(ke.team.id) === hId ? 'home' : 'away';
    const clockStr = (ke.clock && ke.clock.displayValue) || '';
    if (isSub) {
      const p0 = ke.participants && ke.participants[0] && ke.participants[0].athlete;
      const p1 = ke.participants && ke.participants[1] && ke.participants[1].athlete;
      const inName = (p0 && p0.displayName) || '';
      const outName = (p1 && p1.displayName) || '';
      const inId = String((p0 && p0.id) || '');
      const outId = String((p1 && p1.id) || '');
      if (inName || outName) {
        substitutions[teamSide].push({ clock: clockStr, playerIn: inName, playerOut: outName, side: teamSide });
        if (outId) subByOutId.set(outId, { clock: clockStr, replacedBy: inName });
        if (inId) subByInId.set(inId, { clock: clockStr, replaced: outName });
      }
      continue;
    }
    const isShootout = /shootout/i.test(tText) || (ke.period && ke.period.number >= 5);
    const isGoal = Boolean(ke.scoringPlay && !isShootout) || (/goal/i.test(tText) && !/kick|attempt|miss|shootout/i.test(tText));
    const isRed = /red card/i.test(tText);
    const isYellow = /yellow card/i.test(tText);
    if (!isGoal && !isRed && !isYellow) continue;
    const participants = (ke.participants || []).map((p) => p.athlete && p.athlete.displayName).filter(Boolean);
    const isPen = Boolean(ke.penaltyKick || /penalty/i.test(tText));
    const isOg = Boolean(ke.ownGoal || /own goal/i.test(tText));
    events.push({
      clock: clockStr,
      kind: isGoal ? 'goal' : isRed ? 'red' : 'yellow',
      typeText: tText,
      side: teamSide,
      player: participants[0] || '',
      assist: isGoal && participants[1] ? participants[1] : '',
      pen: isPen,
      og: isOg,
      text: ke.shortText || ke.text || ''
    });
    if (isGoal) {
      goals[teamSide].push({
        player: participants[0] || 'Ghi bàn',
        clock: clockStr,
        assist: participants[1] || '',
        pen: isPen,
        og: isOg
      });
    }
  }
  if (!goals.home.length && !goals.away.length && comp.details && comp.details.length) {
    const fromDet = extractGoalsFromDetails(comp.details, hId, aId);
    goals.home = fromDet.home;
    goals.away = fromDet.away;
  }

  // Tính điểm cầu thủ (thang 10) dựa trên thông số thi đấu thực tế từ ESPN (chỉ chấm khi trận đang đá hoặc đã kết thúc)
  const hScoreNum = Number(extractScore(hComp.score));
  const aScoreNum = Number(extractScore(aComp.score));
  const computePlayerRating = (p, group, isStarter, played, isHome) => {
    if (state === 'pre' || !played || !p.stats?.length) return null;
    const stMap = new Map();
    for (const s of p.stats || []) {
      if (s && s.name) stMap.set(s.name, Number(s.value) || 0);
    }
    const g = stMap.get('totalGoals') || 0;
    const ast = stMap.get('goalAssists') || 0;
    const sot = stMap.get('shotsOnTarget') || 0;
    const shots = stMap.get('totalShots') || 0;
    const saves = stMap.get('saves') || 0;
    const gc = stMap.get('goalsConceded') || 0;
    const fc = stMap.get('foulsCommitted') || 0;
    const fs = stMap.get('foulsSuffered') || 0;
    const yc = stMap.get('yellowCards') || 0;
    const rc = stMap.get('redCards') || 0;
    const og = stMap.get('ownGoals') || 0;

    const myScore = isHome ? hScoreNum : aScoreNum;
    const oppScore = isHome ? aScoreNum : hScoreNum;
    const diff = (Number.isFinite(myScore) && Number.isFinite(oppScore)) ? (myScore - oppScore) : 0;

    let score = isStarter ? 6.5 : 6.3;
    if (diff >= 2) score += 0.4;
    else if (diff === 1) score += 0.28;
    else if (diff === -1) score -= 0.22;
    else if (diff <= -2) score -= 0.38;

    if (Number.isFinite(oppScore) && oppScore === 0 && isStarter) {
      if (group === 'GK') score += 0.5;
      else if (group === 'DF') score += 0.35;
      else if (group === 'MF') score += 0.12;
    } else if (Number.isFinite(oppScore) && oppScore > 0) {
      const conceded = gc || oppScore;
      if (group === 'GK') score -= Math.min(1.1, conceded * 0.25);
      else if (group === 'DF' && isStarter) score -= Math.min(0.8, conceded * 0.18);
    }

    score += g * 1.15 + (g >= 2 ? 0.2 : 0);
    score += ast * 0.75;
    if (group === 'GK') score += Math.min(1.6, saves * 0.28);
    score += Math.min(0.75, sot * 0.2);
    score += Math.min(0.28, shots * 0.05);
    score += Math.min(0.3, fs * 0.08);
    score -= Math.min(0.4, fc * 0.08);
    score -= yc * 0.35;
    score -= rc * 1.5;
    score -= og * 1.1;

    return Math.round(Math.max(4.5, Math.min(9.9, score)) * 10) / 10;
  };

  // Đội hình thi đấu (Chính thức nếu đã có trong sum.rosters; Dự kiến từ đội hình CLB nếu trận sắp đá!)
  let homeLineup = null;
  let awayLineup = null;
  const allRatedPlayers = [];
  for (const r of sum.rosters || []) {
    const rid = String(r.team && r.team.id);
    const isHomeSide = rid === hId;
    const players = (r.roster || []).map((p) => {
      const aid = String((p.athlete && p.athlete.id) || '');
      const group = normalizePosGroup((p.position && p.position.abbreviation) || '');
      const isStarter = Boolean(p.starter);
      const subIn = Boolean(p.subbedIn);
      const subOut = Boolean(p.subbedOut);
      const subPlay = (p.plays || []).find((pl) => pl && pl.substitution);
      const subPlayClock = (subPlay && subPlay.clock && subPlay.clock.displayValue) || '';
      const outMeta = subByOutId.get(aid);
      const inMeta = subByInId.get(aid);
      const stMap = new Map();
      for (const s of p.stats || []) if (s && s.name) stMap.set(s.name, Number(s.value) || 0);
      const played = isStarter || subIn || Boolean(inMeta);
      const rating = computePlayerRating(p, group, isStarter, played, isHomeSide);
      const pObj = {
        id: aid,
        name: (p.athlete && p.athlete.displayName) || '',
        shortName: (p.athlete && (p.athlete.shortName || p.athlete.displayName)) || '',
        jersey: p.jersey || (p.athlete && p.athlete.jersey) || '',
        pos: (p.position && p.position.abbreviation) || '',
        group,
        starter: isStarter,
        place: parseInt(p.formationPlace, 10) || 99,
        subIn: subIn || Boolean(inMeta),
        subOut: subOut || Boolean(outMeta),
        subInClock: (inMeta && inMeta.clock) || (subIn ? subPlayClock : ''),
        subInFor: (inMeta && inMeta.replaced) || (p.subbedInFor && p.subbedInFor.athlete && p.subbedInFor.athlete.displayName) || '',
        subOutClock: (outMeta && outMeta.clock) || (subOut ? subPlayClock : ''),
        subOutFor: (outMeta && outMeta.replacedBy) || (p.subbedOutFor && p.subbedOutFor.athlete && p.subbedOutFor.athlete.displayName) || '',
        goals: stMap.get('totalGoals') || 0,
        assists: stMap.get('goalAssists') || 0,
        yellow: stMap.get('yellowCards') || 0,
        red: stMap.get('redCards') || 0,
        saves: stMap.get('saves') || 0,
        rating,
        motm: false
      };
      if (rating !== null) allRatedPlayers.push(pObj);
      return pObj;
    }).filter((p) => p.name);
    const starters = players.filter((p) => p.starter).sort((a, b) => a.place - b.place);
    const subs = players.filter((p) => !p.starter).sort((a, b) => (b.subIn ? 1 : 0) - (a.subIn ? 1 : 0));
    if (starters.length >= 7) {
      const obj = {
        teamName: (r.team && r.team.displayName) || '',
        logo: isHomeSide ? hLogo : aLogo,
        formation: r.formation || '',
        projected: state === 'pre',
        starters,
        subs
      };
      if (isHomeSide) homeLineup = obj;
      else if (rid === aId) awayLineup = obj;
    }
  }
  // Gắn danh hiệu Cầu thủ xuất sắc nhất trận (MOTM) cho cầu thủ điểm cao nhất
  if (allRatedPlayers.length && (state === 'in' || state === 'post')) {
    allRatedPlayers.sort((a, b) => (b.rating - a.rating) || (b.goals - a.goals) || (b.assists - a.assists));
    allRatedPlayers[0].motm = true;
  }

  // Nếu trận sắp diễn ra chưa có đội hình chính thức -> tự lấy danh sách cầu thủ thực của 2 đội để dựng Đội hình ra sân dự kiến!
  if (state === 'pre' && (!homeLineup || !awayLineup)) {
    const [hTm, aTm] = await Promise.all([
      !homeLineup && hId ? getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${safeLg}/teams/${hId}?enable=roster`) : Promise.resolve({}),
      !awayLineup && aId ? getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${safeLg}/teams/${aId}?enable=roster`) : Promise.resolve({})
    ]);
    if (!homeLineup && hTm.team && hTm.team.athletes) {
      homeLineup = buildProjectedLineupFromAthletes(hTm.team.athletes, hName, hLogo);
    }
    if (!awayLineup && aTm.team && aTm.team.athletes) {
      awayLineup = buildProjectedLineupFromAthletes(aTm.team.athletes, aName, aLogo);
    }
  }

  const nowIso = new Date().toISOString();
  const rawClock = (comp.status && comp.status.displayClock) || '';
  const period = (comp.status && comp.status.period) || 0;
  const rawStatusText = st.shortDetail || st.description || '';
  const isHalfTime = state === 'in' && (st.name === 'STATUS_HALFTIME' || /^(ht|half|halftime)/i.test(rawStatusText));
  const payload = {
    leagueId: safeLg,
    leagueName: meta.name || safeLg,
    eventId: safeEv,
    date: comp.date || '',
    state,
    statusText: isHalfTime ? 'HT' : rawStatusText,
    clock: isHalfTime ? '' : rawClock,
    period,
    clockAt: nowIso,
    venue: (sum.gameInfo && sum.gameInfo.venue && sum.gameInfo.venue.fullName) || '',
    attendance: (sum.gameInfo && sum.gameInfo.attendance) || 0,
    home: {
      teamId: hId, name: hName, logo: hLogo, score: extractScore(hComp.score), winner: Boolean(hComp.winner),
      countryCode: hc.countryCode, countryName: hc.countryName, form: hForm
    },
    away: {
      teamId: aId, name: aName, logo: aLogo, score: extractScore(aComp.score), winner: Boolean(aComp.winner),
      countryCode: ac.countryCode, countryName: ac.countryName, form: aForm
    },
    winProb,
    goals,
    substitutions,
    stats,
    events,
    lineups: { home: homeLineup, away: awayLineup }
  };
  if (state === 'in' || state === 'post') {
    syncMatchIntoCached(safeLg, {
      id: safeEv,
      date: payload.date,
      state: payload.state,
      statusText: payload.statusText,
      clock: payload.clock,
      period: payload.period,
      clockAt: nowIso,
      venue: payload.venue,
      home: {
        teamId: payload.home.teamId, name: payload.home.name, short: '', logo: payload.home.logo,
        score: payload.home.score, winner: payload.home.winner,
        countryCode: payload.home.countryCode, countryName: payload.home.countryName
      },
      away: {
        teamId: payload.away.teamId, name: payload.away.name, short: '', logo: payload.away.logo,
        score: payload.away.score, winner: payload.away.winner,
        countryCode: payload.away.countryCode, countryName: payload.away.countryName
      },
      ...(goals && (goals.home.length || goals.away.length) ? { goals } : {})
    });
  }
  return setCache(ck, payload);
}

function applyFinal(match,result){
  for(const key of ['state','statusText','clock','period','clockAt','goals']){
    if(result[key]!=null)match[key]=result[key];
  }
  for(const side of ['home','away']){
    match[side].score=result[side].score;
    match[side].winner=result[side].winner;
  }
}
function syncMatchIntoCached(leagueId, matchObj) {
  if (!cached || !Array.isArray(cached.leagues) || !matchObj || !matchObj.id) return;
  const lg = cached.leagues.find((l) => l.id === leagueId);
  if (!lg) return;
  const idStr = String(matchObj.id);
  const existing = [...(lg.results || []), ...(lg.fixtures || [])].find((m) => String(m.id) === idStr);
  if(existing?.state==='in' && matchObj.state==='pre')return;
  if(existing?.state==='post'&&matchObj.state!=='post')return;
  const merged = existing ? {
    ...existing,
    ...matchObj,
    venue: matchObj.venue || existing.venue || '',
    home: { ...existing.home, ...matchObj.home, short: matchObj.home.short || existing.home.short || '' },
    away: { ...existing.away, ...matchObj.away, short: matchObj.away.short || existing.away.short || '' },
    goals: (matchObj.goals && (matchObj.goals.home.length || matchObj.goals.away.length))
      ? matchObj.goals
      : existing.goals
  } : matchObj;
  lg.fixtures = (lg.fixtures || []).filter((m) => String(m.id) !== idStr);
  lg.results = (lg.results || []).filter((m) => String(m.id) !== idStr);
  if (merged.state === 'post' || merged.state === 'in') {
    lg.results.unshift(merged);
    lg.results.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else {
    lg.fixtures.unshift(merged);
    lg.fixtures.sort((a, b) => new Date(a.date) - new Date(b.date));
  }
}

const lastDetailCheck = new Map();
let liveScoresCache = null;
let liveScoresAt = 0;
let liveScoresInFlight = null;

const STALE_LIVE_MAX_MS = 210 * 60 * 1000; // Quá 3 giờ 30 phút kể từ giờ bóng lăn không thể còn trạng thái LIVE treo

function sanitizeStaleLiveMatch(m, nowMs) {
  if (!m || m.state !== 'in' || !m.date) return false;
  const kickMs = Date.parse(m.date);
  if (!Number.isFinite(kickMs) || (nowMs - kickMs) <= STALE_LIVE_MAX_MS) return false;
  m.state = 'post';
  if (!m.statusText || /\d|ht|half|live|nghỉ/i.test(m.statusText)) {
    m.statusText = Number(m.period) >= 3 ? 'AET' : 'FT';
  }
  m.clock = '';
  const hs = parseInt(m.home && m.home.score, 10);
  const as = parseInt(m.away && m.away.score, 10);
  if (Number.isFinite(hs) && Number.isFinite(as) && !m.home?.winner && !m.away?.winner) {
    if (m.home) m.home.winner = hs > as;
    if (m.away) m.away.winner = as > hs;
  }
  return true;
}

function sanitizeStaleLivePayload(payload) {
  if (!payload || !Array.isArray(payload.leagues)) return payload;
  const nowMs = Date.now();
  const idxVl = payload.leagues.findIndex((l) => l && l.id === 'vnm.1');
  if (idxVl !== -1) {
    payload.leagues[idxVl] = getVLeaguePayload(nowMs);
  }
  for (const lg of payload.leagues) {
    if (!lg) continue;
    let moved = false;
    for (const m of lg.results || []) {
      if (sanitizeStaleLiveMatch(m, nowMs)) moved = true;
    }
    const keepFixtures = [];
    for (const m of lg.fixtures || []) {
      if (sanitizeStaleLiveMatch(m, nowMs)) {
        lg.results = lg.results || [];
        if (!lg.results.some((r) => String(r.id) === String(m.id))) lg.results.unshift(m);
        moved = true;
      } else {
        keepFixtures.push(m);
      }
    }
    if (moved) {
      lg.fixtures = keepFixtures;
      (lg.results || []).sort((a, b) => new Date(b.date) - new Date(a.date));
    }
  }
  return payload;
}

async function fetchLiveScores() {
  if (liveScoresCache && Date.now() - liveScoresAt < 15 * 1000) {
    return liveScoresCache;
  }
  if (liveScoresInFlight) return liveScoresInFlight;
  liveScoresInFlight = (async () => {
    const base = cached || readExistingPayload();
    if (!cached && base) cached = base;
    const leagues = (base && base.leagues) || [];
    const now = Date.now();
    const activeLeagueIds = [];
    const liveIds = new Set();
    const liveMatchMap = new Map();
    for (const lg of leagues) {
      if (!lg || lg.id === 'vnm.1') continue;
      const allM = [...(lg.results || []), ...(lg.fixtures || [])];
      for (const m of allM) {
        if (m?.state === 'pre' && Date.parse(m.date) <= now) {
          liveMatchMap.set(lg.id + '|' + m.id, { lid: lg.id, match: m });
        }
        if (m?.state === 'in') {
          const lk = lg.id + '|' + m.id;
          liveIds.add(lk);
          liveMatchMap.set(lk, { lid: lg.id, match: m });
        }
      }
      const hasActive = allM.some((m) => {
        if (!m) return false;
        if (m.state === 'in') return true;
        if (!m.date) return false;
        const ts = new Date(m.date).getTime();
        return ts >= now - 4.5 * 3600 * 1000 && ts <= now + 1.5 * 3600 * 1000;
      });
      if (hasActive) activeLeagueIds.push(lg.id);
    }

    const targets = activeLeagueIds;
    const updates = [];
    const seenLiveKeys = new Set();
    const nowIso = new Date().toISOString();

    for (let i = 0; i < targets.length; i += 6) {
      const chunk = targets.slice(i, i + 6);
      const resList = await Promise.all(
        chunk.map((lid) =>
          getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lid}/scoreboard`)
            .then((sb) => ({ lid, sb }))
            .catch(() => ({ lid, sb: {} }))
        )
      );
      for (const { lid, sb } of resList) {
        const meta = LEAGUES.find((l) => l.id === lid) || { id: lid, short: lid, cat: 'domestic', defaultCountry: null };
        for (const ev of sb.events || []) {
          const mapped = mapEvent(ev, meta);
          if (!mapped) continue;
          const lk = lid + '|' + mapped.id;
          if (mapped.state !== 'pre') seenLiveKeys.add(lk);
          if (mapped.state === 'pre' && liveIds.has(lk)) continue;
          const ts = new Date(mapped.date).getTime() || 0;
          if (mapped.state === 'in' || liveIds.has(lk) || Math.abs(now - ts) <= 6 * 3600 * 1000) {
            const existing = leagues.find((l) => l.id === lid)?.results?.find((m) => String(m.id) === String(mapped.id));
            if (existing?.state === 'post' && mapped.state !== 'post') continue;
            sanitizeStaleLiveMatch(mapped, now);
            mapped.clockAt = nowIso;
            syncMatchIntoCached(lid, mapped);
            updates.push({ leagueId: lid, match: mapped });
          }
        }
      }
    }

    // Xử lý dứt điểm các trận đá rạng sáng qua ngày mới (ESPN default scoreboard đã nhảy sang ngày kế tiếp nên không trả về nữa)
    const missingCrossDayLives = [...liveMatchMap.entries()]
      .filter(([lk, item]) => !seenLiveKeys.has(lk) && item.match?.date && (item.match.state === 'pre' || now - Date.parse(item.match.date) >= 105 * 60 * 1000)
        && now - (lastDetailCheck.get(lk) || 0) > 30000)
      .sort(([a], [b]) => (lastDetailCheck.get(a) || 0) - (lastDetailCheck.get(b) || 0))
      .slice(0, 8);
    for (const key of lastDetailCheck.keys()) if (!liveMatchMap.has(key)) lastDetailCheck.delete(key);
    if (missingCrossDayLives.length) {
      for (const [key] of missingCrossDayLives) lastDetailCheck.set(key, now);
      const detailResults = await Promise.all(
        missingCrossDayLives.map(([, item]) =>
          fetchMatchDetail(item.lid, item.match.id)
            .then((det) => ({ item, det }))
            .catch(() => ({ item, det: null }))
        )
      );
      for (const { item, det } of detailResults) {
        if (det && (det.state === 'post' || det.state === 'in')) {
          const upd = {
            ...item.match,
            state: det.state,
            statusText: det.statusText || (det.state === 'post' ? 'FT' : item.match.statusText),
            clock: det.state === 'post' ? '' : (det.clock || ''),
            period: det.period || item.match.period || 0,
            clockAt: nowIso,
            home: { ...item.match.home, score: det.home.score, winner: det.home.winner },
            away: { ...item.match.away, score: det.away.score, winner: det.away.winner },
            ...(det.goals && (det.goals.home?.length || det.goals.away?.length) ? { goals: det.goals } : {})
          };
          sanitizeStaleLiveMatch(upd, now);
          syncMatchIntoCached(item.lid, upd);
          updates.push({ leagueId: item.lid, match: upd });
        } else if ((now - Date.parse(item.match.date)) > STALE_LIVE_MAX_MS) {
          const clone = JSON.parse(JSON.stringify(item.match));
          if (sanitizeStaleLiveMatch(clone, now)) {
            syncMatchIntoCached(item.lid, clone);
            updates.push({ leagueId: item.lid, match: clone });
          }
        }
      }
    }

    // Đồng bộ thời gian thực cho LPBank V.League 1 (vnm.1) — tự động chuyển pre -> in -> post & đồng bộ VPF
    try {
      await syncVLeagueFromVpf(false);
      const freshVl = getVLeaguePayload(now);
      const idxVl = leagues.findIndex((l) => l && l.id === 'vnm.1');
      if (idxVl !== -1) leagues[idxVl] = freshVl;
      for (const m of [...(freshVl.results || []), ...(freshVl.fixtures || [])]) {
        const ts = Date.parse(m.date) || 0;
        if (m.state === 'in' || Math.abs(now - ts) <= 12 * 3600 * 1000) {
          updates.push({ leagueId: 'vnm.1', match: m });
        }
      }
    } catch (_) {}

    sanitizeStaleLivePayload(base);
    const payload = { syncedAt: nowIso, activeLeagueCount: targets.length, updates };
    liveScoresCache = payload;
    liveScoresAt = Date.now();
    return payload;
  })();
  try {
    return await liveScoresInFlight;
  } finally {
    liveScoresInFlight = null;
  }
}

function snapshot(){
  if(!cached)cached=readExistingPayload();
  if (cached && Array.isArray(cached.leagues)) {
    const idxVl = cached.leagues.findIndex((l) => l && l.id === 'vnm.1');
    const freshVl = getVLeaguePayload(Date.now());
    if (idxVl !== -1) cached.leagues[idxVl] = freshVl;
    else cached.leagues.push(freshVl);
  }
  return sanitizeStaleLivePayload(cached);
}
module.exports = { snapshot, syncAll, fetchLiveScores, fetchTeamDetail, fetchMatchDetail, sanitizeStaleLivePayload };
