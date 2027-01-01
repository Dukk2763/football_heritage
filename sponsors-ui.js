// ============================================================================
// BÁCH KHOA NHÀ TÀI TRỢ & HÃNG SẢN XUẤT ÁO ĐẤU — SPONSORS UI
// Tự động tổng hợp 100% nhà tài trợ từ toàn bộ kho áo ĐTQG & CLB trên web
// ============================================================================
(function () {
  'use strict';

  const esc = (s) => String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

  const norm = (s) => String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .trim();

  const slugify = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'brand';

  const IGNORED_BRANDS = new Set([
    'chua xac dinh',
    'hang noi dia (co dien)',
    'hang co dien',
    'chinh hang clb',
    'chinh hang',
    'clb tu san xuat',
    'lien doan tu san xuat',
    'tu san xuat',
    'tu san xuat (bff)',
    'retro',
    'co dien',
    'cotton truyen thong',
    'custom 2-stripes',
    'apparel',
    'khong ro',
    'unknown',
    'n/a'
  ]);

  const BRAND_ALIASES = {
    'burrda sport': 'burrda',
    'baraka sports': 'baraka',
    'delta sport': 'delta',
    'forward sports': 'forward',
    'one all sports': 'one',
    'mafro': 'mafro-sports',
    'shamel': 'shammel',
    'ennerre (nr)': 'ennerre'
  };

  const CAT_LABELS = {
    all: 'Tất cả',
    global: '🌍 Ông lớn toàn cầu',
    europe: '🇪🇺 Di sản Châu Âu',
    asia: '🌏 Châu Á',
    regional: '🌎 Châu Mỹ & Châu Phi',
    vietnam: '🇻🇳 Thương hiệu Việt Nam',
    other: '⚽ Hãng khu vực khác'
  };

  const SOURCE_LABELS = {
    vn: 'ĐTQG Việt Nam',
    world: 'ĐTQG Thế Giới',
    clubs: 'CLB Thế Giới',
    'vn-clubs': 'CLB Việt Nam'
  };

  // Logo chính thức 100% cục bộ (.webp) đã xác minh trong assets/sponsor-logos/
  const SPONSOR_LOGOS = {
    '2t-sport': 'assets/sponsor-logos/2t-sport.webp',
    '7saber': 'assets/sponsor-logos/7saber.webp',
    '90mins': 'assets/sponsor-logos/90mins.webp',
    'a-line': 'assets/sponsor-logos/a-line.webp',
    'a2z-sports': 'assets/sponsor-logos/a2z-sports.webp',
    'ab-sport': 'assets/sponsor-logos/ab-sport.webp',
    'aba-sport': 'assets/sponsor-logos/aba-sport.webp',
    'abm': 'assets/sponsor-logos/abm.webp',
    'acerbis': 'assets/sponsor-logos/acerbis.webp',
    'adidas': 'assets/sponsor-logos/adidas.webp',
    'admiral': 'assets/sponsor-logos/admiral.webp',
    'airness': 'assets/sponsor-logos/airness.webp',
    'all-kasi': 'assets/sponsor-logos/all-kasi.webp',
    'amac': 'assets/sponsor-logos/amac.webp',
    'ams': 'assets/sponsor-logos/ams.webp',
    'anta': 'assets/sponsor-logos/anta.webp',
    'aora': 'assets/sponsor-logos/aora.webp',
    'apollo-sport': 'assets/sponsor-logos/apollo-sport.webp',
    'arawak-sports': 'assets/sponsor-logos/arawak-sports.webp',
    'ari': 'assets/sponsor-logos/ari.webp',
    'asics': 'assets/sponsor-logos/asics.webp',
    'athleta': 'assets/sponsor-logos/athleta.webp',
    'atletica': 'assets/sponsor-logos/atletica.webp',
    'aura-revive': 'assets/sponsor-logos/aura-revive.webp',
    'azul-sport': 'assets/sponsor-logos/azul-sport.webp',
    'baliston': 'assets/sponsor-logos/baliston.webp',
    'baraka': 'assets/sponsor-logos/baraka.webp',
    'beltona': 'assets/sponsor-logos/beltona.webp',
    'bol': 'assets/sponsor-logos/bol.webp',
    'brooks': 'assets/sponsor-logos/brooks.webp',
    'bukta': 'assets/sponsor-logos/bukta.webp',
    'bulbal': 'assets/sponsor-logos/bulbal.webp',
    'burrda': 'assets/sponsor-logos/burrda.webp',
    'burrda-sport': 'assets/sponsor-logos/burrda.webp',
    'calvo': 'assets/sponsor-logos/calvo.webp',
    'canterbury': 'assets/sponsor-logos/canterbury.webp',
    'capelli-sport': 'assets/sponsor-logos/capelli-sport.webp',
    'casports': 'assets/sponsor-logos/casports.webp',
    'castore': 'assets/sponsor-logos/castore.webp',
    'champion': 'assets/sponsor-logos/champion.webp',
    'charly': 'assets/sponsor-logos/charly.webp',
    'cikers': 'assets/sponsor-logos/cikers.webp',
    'cp-sport': 'assets/sponsor-logos/cp-sport.webp',
    'cr-sport': 'assets/sponsor-logos/cr-sport.webp',
    'custom-athletics': 'assets/sponsor-logos/custom-athletics.webp',
    'cv-sport': 'assets/sponsor-logos/cv-sport.webp',
    'daei-sport': 'assets/sponsor-logos/daei-sport.webp',
    'demenino-sport': 'assets/sponsor-logos/demenino-sport.webp',
    'deportes-condor': 'assets/sponsor-logos/deportes-condor.webp',
    'descente': 'assets/sponsor-logos/descente.webp',
    'diadora': 'assets/sponsor-logos/diadora.webp',
    'domin': 'assets/sponsor-logos/domin.webp',
    'donexsport': 'assets/sponsor-logos/donexsport.webp',
    'dour': 'assets/sponsor-logos/dour.webp',
    'drako': 'assets/sponsor-logos/drako.webp',
    'dull-kill': 'assets/sponsor-logos/dull-kill.webp',
    'dynasty': 'assets/sponsor-logos/dynasty.webp',
    'ea7': 'assets/sponsor-logos/ea7.webp',
    'ego-sport': 'assets/sponsor-logos/ego-sport.webp',
    'ellesse': 'assets/sponsor-logos/ellesse.webp',
    'ennerre': 'assets/sponsor-logos/ennerre.webp',
    'entes': 'assets/sponsor-logos/entes.webp',
    'erima': 'assets/sponsor-logos/erima.webp',
    'errea': 'assets/sponsor-logos/errea.webp',
    'erspo': 'assets/sponsor-logos/erspo.webp',
    'fabd': 'assets/sponsor-logos/fabd.webp',
    'fana': 'assets/sponsor-logos/fana.webp',
    'fbt': 'assets/sponsor-logos/fbt.webp',
    'fila': 'assets/sponsor-logos/fila.webp',
    'finta': 'assets/sponsor-logos/finta.webp',
    'forward': 'assets/sponsor-logos/forward.webp',
    'forward-sports': 'assets/sponsor-logos/forward.webp',
    'fourteen': 'assets/sponsor-logos/fourteen.webp',
    'fss': 'assets/sponsor-logos/fss.webp',
    'g7': 'assets/sponsor-logos/g7.webp',
    'garcis': 'assets/sponsor-logos/garcis.webp',
    'garman': 'assets/sponsor-logos/garman.webp',
    'gems': 'assets/sponsor-logos/gems.webp',
    'givova': 'assets/sponsor-logos/givova.webp',
    'grand-sport': 'assets/sponsor-logos/grand-sport.webp',
    'guisport': 'assets/sponsor-logos/guisport.webp',
    'gym-armour': 'assets/sponsor-logos/gym-armour.webp',
    'habrix': 'assets/sponsor-logos/habrix.webp',
    'hi-tec': 'assets/sponsor-logos/hi-tec.webp',
    'hp-sport': 'assets/sponsor-logos/hp-sport.webp',
    'ht-sport': 'assets/sponsor-logos/ht-sport.webp',
    'hummel': 'assets/sponsor-logos/hummel.webp',
    'icon': 'assets/sponsor-logos/icon.webp',
    'impact': 'assets/sponsor-logos/impact.webp',
    'ina': 'assets/sponsor-logos/ina.webp',
    'jako': 'assets/sponsor-logos/jako.webp',
    'janzi': 'assets/sponsor-logos/janzi.webp',
    'jerzia': 'assets/sponsor-logos/jerzia.webp',
    'jogarbola': 'assets/sponsor-logos/jogarbola.webp',
    'jogel': 'assets/sponsor-logos/jogel.webp',
    'joma': 'assets/sponsor-logos/joma.webp',
    'just-play': 'assets/sponsor-logos/just-play.webp',
    'kaiwin': 'assets/sponsor-logos/kaiwin.webp',
    'kamito': 'assets/sponsor-logos/kamito.webp',
    'kappa': 'assets/sponsor-logos/kappa.webp',
    'kdy': 'assets/sponsor-logos/kdy.webp',
    'keepdri': 'assets/sponsor-logos/keepdri.webp',
    'keepfly': 'assets/sponsor-logos/keepfly.webp',
    'kelme': 'assets/sponsor-logos/kelme.webp',
    'keuka': 'assets/sponsor-logos/keuka.webp',
    'kika': 'assets/sponsor-logos/kika.webp',
    'klupp': 'assets/sponsor-logos/klupp.webp',
    'kopa': 'assets/sponsor-logos/kopa.webp',
    'ks-sport': 'assets/sponsor-logos/ks-sport.webp',
    'ktm-cty': 'assets/sponsor-logos/ktm-cty.webp',
    'kukri': 'assets/sponsor-logos/kukri.webp',
    'l-sporto': 'assets/sponsor-logos/l-sporto.webp',
    'labrum-london': 'assets/sponsor-logos/labrum-london.webp',
    'lacatoni': 'assets/sponsor-logos/lacatoni.webp',
    'lanzera': 'assets/sponsor-logos/lanzera.webp',
    'le-coq-sportif': 'assets/sponsor-logos/le-coq-sportif.webp',
    'league': 'assets/sponsor-logos/league.webp',
    'ledury': 'assets/sponsor-logos/ledury.webp',
    'legea': 'assets/sponsor-logos/legea.webp',
    'levi-s': 'assets/sponsor-logos/levi-s.webp',
    'lgr': 'assets/sponsor-logos/lgr.webp',
    'li-ning': 'assets/sponsor-logos/li-ning.webp',
    'lika': 'assets/sponsor-logos/lika.webp',
    'line-7': 'assets/sponsor-logos/line-7.webp',
    'locust': 'assets/sponsor-logos/locust.webp',
    'lotto': 'assets/sponsor-logos/lotto.webp',
    'luanvi': 'assets/sponsor-logos/luanvi.webp',
    'lupo': 'assets/sponsor-logos/lupo.webp',
    'maana-sport': 'assets/sponsor-logos/maana-sport.webp',
    'macron': 'assets/sponsor-logos/macron.webp',
    'mafro': 'assets/sponsor-logos/mafro-sports.webp',
    'mafro-sports': 'assets/sponsor-logos/mafro-sports.webp',
    'majid': 'assets/sponsor-logos/merooj.webp',
    'marathon': 'assets/sponsor-logos/marathon.webp',
    'masita': 'assets/sponsor-logos/masita.webp',
    'masu': 'assets/sponsor-logos/masu.webp',
    'maxumax': 'assets/sponsor-logos/maxumax.webp',
    'mercury': 'assets/sponsor-logos/mercury.webp',
    'merooj': 'assets/sponsor-logos/merooj.webp',
    'meyba': 'assets/sponsor-logos/meyba.webp',
    'mills': 'assets/sponsor-logos/mills.webp',
    'mira': 'assets/sponsor-logos/mira.webp',
    'mitre': 'assets/sponsor-logos/mitre.webp',
    'mizuno': 'assets/sponsor-logos/mizuno.webp',
    'mon-amie': 'assets/sponsor-logos/mon-amie.webp',
    'motive': 'assets/sponsor-logos/motive.webp',
    'moto': 'assets/sponsor-logos/moto.webp',
    'narrow': 'assets/sponsor-logos/narrow.webp',
    'nd-sport': 'assets/sponsor-logos/nd-sport.webp',
    'new-balance': 'assets/sponsor-logos/new-balance.webp',
    'nexxus': 'assets/sponsor-logos/nexxus.webp',
    'nike': 'assets/sponsor-logos/nike.webp',
    'nivia': 'assets/sponsor-logos/nivia.webp',
    'nr-ennerre': 'assets/sponsor-logos/ennerre.webp',
    'o-neills': 'assets/sponsor-logos/o-neills.webp',
    'offside': 'assets/sponsor-logos/offside.webp',
    'olimpia': 'assets/sponsor-logos/olimpia.webp',
    'oliver': 'assets/sponsor-logos/oliver.webp',
    'olympic': 'assets/sponsor-logos/olympic.webp',
    'olympikus': 'assets/sponsor-logos/olympikus.webp',
    'one': 'assets/sponsor-logos/one.webp',
    'one-all-sports': 'assets/sponsor-logos/one.webp',
    'orbit-sports': 'assets/sponsor-logos/orbit-sports.webp',
    'orion-elite-apparel': 'assets/sponsor-logos/orion-elite-apparel.webp',
    'pasifika': 'assets/sponsor-logos/pasifika.webp',
    'patrick': 'assets/sponsor-logos/patrick.webp',
    'peak': 'assets/sponsor-logos/peak.webp',
    'penalty': 'assets/sponsor-logos/penalty.webp',
    'performax': 'assets/sponsor-logos/performax.webp',
    'pirma': 'assets/sponsor-logos/pirma.webp',
    'polmer': 'assets/sponsor-logos/polmer.webp',
    'pony': 'assets/sponsor-logos/pony.webp',
    'pro-specs': 'assets/sponsor-logos/pro-specs.webp',
    'prostar': 'assets/sponsor-logos/prostar.webp',
    'puma': 'assets/sponsor-logos/puma.webp',
    'qelemes': 'assets/sponsor-logos/qelemes.webp',
    'rainha': 'assets/sponsor-logos/rainha.webp',
    'rapido': 'assets/sponsor-logos/rapido.webp',
    'reebok': 'assets/sponsor-logos/reebok.webp',
    'reusch': 'assets/sponsor-logos/reusch.webp',
    'rhino': 'assets/sponsor-logos/rhino.webp',
    'rhumell': 'assets/sponsor-logos/rhumell.webp',
    'riki-sport': 'assets/sponsor-logos/riki-sport.webp',
    'robey-sports': 'assets/sponsor-logos/robey-sports.webp',
    'romai': 'assets/sponsor-logos/romai.webp',
    'rossi': 'assets/sponsor-logos/rossi.webp',
    'runic': 'assets/sponsor-logos/runic.webp',
    'russell-athletic': 'assets/sponsor-logos/russell-athletic.webp',
    'saeta': 'assets/sponsor-logos/saeta.webp',
    'saillev': 'assets/sponsor-logos/saillev.webp',
    'saller': 'assets/sponsor-logos/saller.webp',
    'sandaland': 'assets/sponsor-logos/sandaland.webp',
    'savi': 'assets/sponsor-logos/savi.webp',
    'score': 'assets/sponsor-logos/score.webp',
    'shamel': 'assets/sponsor-logos/shammel.webp',
    'shammel': 'assets/sponsor-logos/shammel.webp',
    'shekari': 'assets/sponsor-logos/shekari.webp',
    'signia': 'assets/sponsor-logos/signia.webp',
    'silver-sport': 'assets/sponsor-logos/silver-sport.webp',
    'sindio': 'assets/sponsor-logos/sindio.webp',
    'six5six': 'assets/sponsor-logos/six5six.webp',
    'skyros-sports': 'assets/sponsor-logos/skyros-sports.webp',
    'slazenger': 'assets/sponsor-logos/slazenger.webp',
    'sonitex': 'assets/sponsor-logos/sonitex.webp',
    'spadd': 'assets/sponsor-logos/spadd.webp',
    'spalding': 'assets/sponsor-logos/spalding.webp',
    'specs': 'assets/sponsor-logos/specs.webp',
    'sport-globe': 'assets/sponsor-logos/sport-globe.webp',
    'sporta': 'assets/sponsor-logos/sporta.webp',
    'sportama': 'assets/sponsor-logos/sportama.webp',
    'sportika': 'assets/sponsor-logos/sportika.webp',
    'squadra': 'assets/sponsor-logos/squadra.webp',
    'starter': 'assets/sponsor-logos/starter.webp',
    'stimulus': 'assets/sponsor-logos/stimulus.webp',
    'sudu': 'assets/sponsor-logos/sudu.webp',
    'sunais': 'assets/sponsor-logos/sunais.webp',
    'tempo': 'assets/sponsor-logos/tempo.webp',
    'tepa': 'assets/sponsor-logos/tepa.webp',
    'tgsp': 'assets/sponsor-logos/tgsp.webp',
    'tiger': 'assets/sponsor-logos/tiger.webp',
    'topper': 'assets/sponsor-logos/topper.webp',
    'tor-star': 'assets/sponsor-logos/tor-star.webp',
    'torino': 'assets/sponsor-logos/torino.webp',
    'tovio': 'assets/sponsor-logos/tovio.webp',
    'trigema': 'assets/sponsor-logos/trigema.webp',
    'uhlsport': 'assets/sponsor-logos/uhlsport.webp',
    'umbro': 'assets/sponsor-logos/umbro.webp',
    'under-armour': 'assets/sponsor-logos/under-armour.webp',
    'v-n-s': 'assets/sponsor-logos/v-n-s.webp',
    'varaman': 'assets/sponsor-logos/varaman.webp',
    'vecchio': 'assets/sponsor-logos/vecchio.webp',
    'venecia': 'assets/sponsor-logos/venecia.webp',
    'venezia': 'assets/sponsor-logos/venecia.webp',
    'veto': 'assets/sponsor-logos/veto.webp',
    'vevoca': 'assets/sponsor-logos/vevoca.webp',
    'vina-authentic': 'assets/sponsor-logos/vina-authentic.webp',
    'vio': 'assets/sponsor-logos/vio.webp',
    'virma': 'assets/sponsor-logos/virma.webp',
    'vloop': 'assets/sponsor-logos/vloop.webp',
    'vnasports': 'assets/sponsor-logos/vnasports.webp',
    'wa-team-sport': 'assets/sponsor-logos/wa-team-sport.webp',
    'walon': 'assets/sponsor-logos/walon.webp',
    'wanam': 'assets/sponsor-logos/wanam.webp',
    'wanaw': 'assets/sponsor-logos/wanaw.webp',
    'warrior-pride': 'assets/sponsor-logos/warrior-pride.webp',
    'warrix': 'assets/sponsor-logos/warrix.webp',
    'wika': 'assets/sponsor-logos/wika.webp',
    'wilson': 'assets/sponsor-logos/wilson.webp',
    'xtep': 'assets/sponsor-logos/xtep.webp',
    'yp': 'assets/sponsor-logos/yp.webp',
    'zaicro': 'assets/sponsor-logos/zaicro.webp'
  };

  // Xếp hạng độ nổi tiếng của các ĐTQG & CLB để luôn ưu tiên hiển thị những cái tên lừng danh nhất
  const FAMOUS_NATIONS = [
    'Brazil', 'Argentina', 'Đức', 'Pháp', 'Tây Ban Nha', 'Anh', 'Ý', 'Bồ Đào Nha',
    'Hà Lan', 'Uruguay', 'Bỉ', 'Croatia', 'Colombia', 'Mexico', 'Nhật Bản', 'Hàn Quốc',
    'Việt Nam', 'Ma-rốc', 'Đan Mạch', 'Thụy Điển', 'Thụy Sĩ', 'Ba Lan', 'Hoa Kỳ', 'Mỹ',
    'Nigeria', 'Cameroon', 'Senegal', 'Ai Cập', 'Chile', 'Paraguay', 'Ecuador', 'Peru',
    'Úc', 'Iran', 'Ả Rập Xê Út', 'Thái Lan', 'Indonesia', 'Scotland', 'Xứ Wales', 'Áo',
    'CH Séc', 'Cộng hòa Séc', 'Serbia', 'Ukraina', 'Thổ Nhĩ Kỳ', 'Hy Lạp', 'Na Uy',
    'Ghana', 'Bờ Biển Ngà', 'Algeria', 'Tunisia', 'Nam Phi', 'Costa Rica', 'Panama',
    'Iceland', 'Slovakia', 'Romania', 'Hungary', 'Nga', 'Trung Quốc', 'Qatar', 'Iraq', 'Jordan', 'Uzbekistan'
  ];
  const FAMOUS_CLUBS = [
    'Real Madrid', 'FC Barcelona', 'Manchester United', 'Liverpool', 'Bayern Munich',
    'Arsenal', 'Chelsea', 'Manchester City', 'AC Milan', 'Inter Milan', 'Juventus',
    'Paris Saint-Germain', 'Borussia Dortmund', 'Atlético Madrid', 'Tottenham Hotspur',
    'Ajax', 'FC Porto', 'SL Benfica', 'Celtic FC', 'Rangers FC', 'Bayer Leverkusen',
    'AS Roma', 'SSC Napoli', 'Sevilla', 'Valencia', 'Olympique de Marseille', 'AS Monaco',
    'Boca Juniors', 'River Plate', 'Flamengo', 'São Paulo FC', 'SC Corinthians', 'Santos FC',
    'Hà Nội FC', 'Công An Hà Nội', 'Thép Xanh Nam Định', 'Hoàng Anh Gia Lai',
    'Thể Công – Viettel', 'Sông Lam Nghệ An', 'Đông Á Thanh Hóa', 'SHB Đà Nẵng',
    'Becamex Bình Dương', 'Hải Phòng FC', 'Buriram United', 'Yokohama F. Marinos', 'Persib Bandung'
  ];

  const NATION_RANK = new Map(FAMOUS_NATIONS.map((n, i) => [norm(n), i]));
  const CLUB_RANK = new Map(FAMOUS_CLUBS.map((n, i) => [norm(n), i]));

  function getFifa2026RankMap() {
    const map = new Map();
    const teams = window.FIFA_INITIAL_DATA?.men?.teams || [];
    for (const t of teams) {
      if (t.code && Number.isFinite(Number(t.rank))) {
        map.set(String(t.code).toUpperCase(), Number(t.rank));
      }
    }
    return map;
  }

  function getTeamPrestige(teamName, isNation, fifaCode, fifaMap) {
    if (isNation) {
      const code = String(fifaCode || '').toUpperCase();
      if (code && fifaMap && fifaMap.has(code)) {
        return 2500 - fifaMap.get(code) * 10;
      }
      const key = norm(teamName);
      if (NATION_RANK.has(key)) return 1000 - NATION_RANK.get(key) * 10;
      return 120;
    }
    const key = norm(teamName);
    if (CLUB_RANK.has(key)) return 500 - CLUB_RANK.get(key) * 5;
    return 40;
  }

  function resolveKit3DPhoto(kit) {
    if (!kit) return '';
    if (typeof window.getEffectiveRealPhoto === 'function') {
      const p = window.getEffectiveRealPhoto(kit);
      if (p) return p;
    }
    const raw = kit.realPhoto || '';
    const clean = String(raw).split('?')[0];
    if (clean && window.STUDIO_DARK_MAP && window.STUDIO_DARK_MAP[clean]) {
      return window.STUDIO_DARK_MAP[clean];
    }
    return raw;
  }

  function scoreKitPhoto(kit, teamName, isNation, effectivePhoto, fifaCode, fifaMap) {
    // Uy tín đội bóng (BXH FIFA 12/2026 & CLB hàng đầu) quyết định thứ tự hiển thị giữa các đội
    // Trong cùng 1 đội, ưu tiên ảnh 3D studio / cutouts / Sân nhà / mới nhất
    let score = getTeamPrestige(teamName, isNation, fifaCode, fifaMap) * 10;
    const u = String(effectivePhoto || '').toLowerCase();
    const rawClean = String(kit.realPhoto || '').split('?')[0];
    const hasStudioMap = Boolean(rawClean && window.STUDIO_DARK_MAP && window.STUDIO_DARK_MAP[rawClean]);
    if (hasStudioMap || u.includes('/cutouts/') || u.includes('studio-')) score += 600;
    else if (u.includes('/world/') || u.includes('-shirt.png') || u.includes('/real-photos/')) score += 450;
    const type = norm(kit.type || kit.title || '');
    if (type.includes('san nha') || type.includes('home')) score += 220;
    const ym = String(kit.year || '').match(/\d{4}/);
    if (ym) {
      const y = Number(ym[0]);
      if (y >= 2024) score += 200;
      else if (y >= 2020) score += 120;
      else if (y >= 2010) score += 50;
    }
    return score;
  }

  let allBrands = null;
  const state = {
    cat: 'all',
    q: '',
    sort: 'count',
    limit: 24,
    activeBrandId: ''
  };

  function buildCatalog() {
    if (allBrands) return allBrands;
    const curated = Array.isArray(window.SPONSORS_ENCYCLOPEDIA) ? window.SPONSORS_ENCYCLOPEDIA : [];
    const aliasToCurated = new Map();
    for (const c of curated) {
      aliasToCurated.set(norm(c.name), c);
      for (const a of (c.aliases || [])) aliasToCurated.set(norm(a), c);
    }

    const fifaMap = getFifa2026RankMap();
    const byKey = new Map();
    const ensureEntry = (rawName) => {
      const n = norm(rawName);
      if (!n || IGNORED_BRANDS.has(n)) return null;
      const aliased = BRAND_ALIASES[n];
      const cur = aliasToCurated.get(aliased || n) || aliasToCurated.get(n);
      const key = cur ? cur.id : (aliased || slugify(rawName));
      if (!byKey.has(key)) {
        byKey.set(key, {
          id: key,
          name: cur ? cur.name : rawName.trim(),
          logo: SPONSOR_LOGOS[key] || (cur && cur.logo) || '',
          category: cur ? cur.category : 'other',
          country: cur ? cur.country : '',
          countryCode: cur ? cur.countryCode : '',
          founded: cur ? cur.founded : null,
          founder: cur ? cur.founder : '',
          hq: cur ? cur.hq : '',
          tagline: cur ? cur.tagline : '',
          accent: cur ? cur.accent : '#d4af37',
          origin: cur ? cur.origin : '',
          evolution: cur ? cur.evolution : '',
          iconic: cur ? cur.iconic : '',
          milestones: cur ? (cur.milestones || []) : [],
          isCurated: Boolean(cur),
          count: 0,
          sources: new Set(),
          nationTeams: new Map(), // ĐTQG -> { count, code, current2026 }
          clubTeams: new Map(),   // CLB -> count
          bestKitByTeam: new Map(), // teamKey -> { score, kitObj }
          allPhotoKits: [],         // toàn bộ áo có ảnh (dùng lấp đủ 12 mẫu cho hãng ít đội)
          minYear: 9999,
          maxYear: 0
        });
      }
      return byKey.get(key);
    };

    for (const c of curated) ensureEntry(c.name);

    const ingestKit = (k, teamName, src, countryFifaCode, isCurrent2026) => {
      if (!k || k.qualityHidden) return;
      const raw = String(k.brandName || k.brand || '').trim();
      if (!raw) return;
      const parts = raw.includes(' / ') ? raw.split(' / ').map((x) => x.trim()).filter(Boolean) : [raw];
      const isNation = src === 'vn' || src === 'world';
      const tName = teamName || k.countryName || '';
      const tKey = norm(tName);
      const fifaCode = countryFifaCode || k.fifaCode || '';

      for (const part of parts) {
        const entry = ensureEntry(part);
        if (!entry) continue;
        entry.count += 1;
        entry.sources.add(src);
        if (tName) {
          if (isNation) {
            const curN = entry.nationTeams.get(tName) || { count: 0, code: fifaCode, current2026: false };
            curN.count += 1;
            if (fifaCode && !curN.code) curN.code = fifaCode;
            if (isCurrent2026) curN.current2026 = true;
            entry.nationTeams.set(tName, curN);
          } else {
            entry.clubTeams.set(tName, (entry.clubTeams.get(tName) || 0) + 1);
          }
        }
        const ym = String(k.year || '').match(/\d{4}/);
        if (ym) {
          const y = Number(ym[0]);
          if (y > 1850 && y < 2100) {
            if (y < entry.minYear) entry.minYear = y;
            if (y > entry.maxYear) entry.maxYear = y;
          }
        }
        const effectivePhoto = resolveKit3DPhoto(k);
        if (effectivePhoto && tKey) {
          const sc = scoreKitPhoto(k, tName, isNation, effectivePhoto, fifaCode, fifaMap);
          const kitItem = {
            score: sc,
            isNation,
            id: k.id,
            title: k.title || `${tName} ${k.year || ''}`.trim(),
            team: tName,
            year: k.year || k.season || '',
            photo: effectivePhoto,
            rawKit: k
          };
          entry.allPhotoKits.push(kitItem);
          const prev = entry.bestKitByTeam.get(tKey);
          if (!prev || sc > prev.score) {
            entry.bestKitByTeam.set(tKey, kitItem);
          }
        }
      }
    };

    const seenPhotos = new Set();
    const origIngest = ingestKit;
    const trackIngest = (k, teamName, src, code, isCur) => {
      if (!k || k.qualityHidden) return;
      const p = resolveKit3DPhoto(k);
      if (p) seenPhotos.add(String(p).split('?')[0]);
      origIngest(k, teamName, src, code, isCur);
    };

    try {
      const countries = typeof COUNTRIES_DATA !== 'undefined' ? COUNTRIES_DATA : (window.COUNTRIES_DATA || []);
      for (const c of countries) {
        const src = c.id === 'vietnam' ? 'vn' : 'world';
        const cKits = c.kits || [];
        // Xác định năm áo mới nhất của ĐTQG này (2025/2026) để biết hãng tài trợ 12/2026 hiện tại
        let latestY = 0;
        for (const k of cKits) {
          if (k.qualityHidden) continue;
          const ym = String(k.year || '').match(/\d{4}/);
          if (ym && Number(ym[0]) > latestY) latestY = Number(ym[0]);
        }
        for (const k of cKits) {
          const ym = String(k.year || '').match(/\d{4}/);
          const ky = ym ? Number(ym[0]) : 0;
          const isCur = latestY >= 2024 && ky >= latestY - 1;
          trackIngest(k, c.name || c.vnName, src, c.fifaCode || k.fifaCode || '', isCur);
        }
      }
    } catch (_) {}
    try {
      for (const c of (window.CLUB_KITS_CLUBS || [])) {
        for (const k of (c.kits || [])) trackIngest(k, c.name || c.vnName, 'clubs', '', false);
      }
    } catch (_) {}
    try {
      for (const c of (window.VN_CLUB_KITS_CLUBS || [])) {
        for (const k of (c.kits || [])) trackIngest(k, c.name || c.vnName, 'vn-clubs', '', false);
      }
    } catch (_) {}
    try {
      for (const d of (window.DEFUNCT_NATIONS_DATA || [])) {
        for (const k of (d.kits || [])) {
          if (!k || k.qualityHidden) continue;
          const kitObj = k.realPhoto ? k : { ...k, realPhoto: k.photo || '' };
          const pClean = String(resolveKit3DPhoto(kitObj) || '').split('?')[0];
          if (pClean && seenPhotos.has(pClean)) continue;
          trackIngest(kitObj, d.name || d.enName || '', 'world', d.code || '', false);
        }
      }
    } catch (_) {}

    const list = [];
    for (const b of byKey.values()) {
      // Loại bỏ hoàn toàn nhà tài trợ không có mẫu áo nào trên web
      if (b.count === 0) continue;

      // Sắp xếp ĐTQG theo BXH FIFA 12/2026 (ưu tiên ĐTQG đang mặc hãng năm 2025–2026 trước, rồi theo thứ hạng FIFA 12/2026)
      const sortedNations = [...b.nationTeams.entries()]
        .sort((a, z) => {
          const curDiff = (z[1].current2026 ? 1 : 0) - (a[1].current2026 ? 1 : 0);
          if (curDiff !== 0) return curDiff;
          const pa = getTeamPrestige(a[0], true, a[1].code, fifaMap);
          const pz = getTeamPrestige(z[0], true, z[1].code, fifaMap);
          return pz - pa || z[1].count - a[1].count || a[0].localeCompare(z[0], 'vi');
        })
        .map((x) => x[0]);

      // Sắp xếp CLB theo độ nổi tiếng
      const sortedClubs = [...b.clubTeams.entries()]
        .sort((a, z) => {
          const pa = getTeamPrestige(a[0], false, '', fifaMap);
          const pz = getTeamPrestige(z[0], false, '', fifaMap);
          return pz - pa || z[1] - a[1] || a[0].localeCompare(z[0], 'vi');
        })
        .map((x) => x[0]);

      // 3 thẻ nổi bật trên card: Ưu tiên 3 ĐTQG nổi tiếng nhất; nếu ít hơn 3 ĐTQG thì bổ sung CLB nổi tiếng
      b.cardTopTeams = [...sortedNations.slice(0, 3)];
      if (b.cardTopTeams.length < 3) {
        for (const cl of sortedClubs) {
          if (b.cardTopTeams.length >= 3) break;
          b.cardTopTeams.push(cl);
        }
      }
      b.allFamousTeams = [...sortedNations, ...sortedClubs];

      // Mẫu áo tiêu biểu: Vòng 1 lấy mỗi đội 1 áo 3D đẹp nhất; nếu hãng có ít hơn 12 đội thì Vòng 2 lấy thêm nhiều mẫu áo khác của các đội đó cho đủ tối đa 12 mẫu
      const round1 = [...b.bestKitByTeam.values()]
        .sort((a, z) => z.score - a.score)
        .slice(0, 12);
      if (round1.length < 12 && b.allPhotoKits.length > round1.length) {
        const pickedIds = new Set(round1.map((x) => x.id));
        const extras = b.allPhotoKits
          .filter((x) => !pickedIds.has(x.id))
          .sort((a, z) => z.score - a.score || Number(z.year || 0) - Number(a.year || 0));
        for (const ex of extras) {
          if (round1.length >= 12) break;
          if (pickedIds.has(ex.id)) continue;
          pickedIds.add(ex.id);
          round1.push(ex);
        }
      }
      b.sampleKits = round1;

      b.sourcesArr = [...b.sources];
      const span = b.minYear <= b.maxYear ? `${b.minYear}–${b.maxYear}` : 'Đang cập nhật';
      b.eraSpan = span;

      if (!b.isCurated) {
        const isVn = b.sources.has('vn-clubs') && !b.sources.has('world') && !b.sources.has('clubs');
        if (isVn) {
          b.category = 'vietnam';
          b.country = 'Việt Nam';
          b.countryCode = 'VIE';
        }
        const scopeText = b.sourcesArr.map((s) => SOURCE_LABELS[s] || s).join(', ');
        const teamsPreview = b.allFamousTeams.slice(0, 4).join(', ') || 'các đội bóng trong kho lưu trữ';
        b.tagline = isVn
          ? `Thương hiệu đồng hành cùng ${teamsPreview} tại hệ thống bóng đá Việt Nam`
          : `Hãng trang phục thi đấu đồng hành cùng ${teamsPreview} (${span})`;
        b.origin = isVn
          ? `${b.name} là thương hiệu trang phục thể thao góp mặt trong hệ thống bóng đá Việt Nam, cung cấp áo đấu thi đấu chính thức cho ${teamsPreview}.`
          : `${b.name} là nhà sản xuất / tài trợ trang phục thi đấu xuất hiện trong kho lưu trữ Football Heritage ở mảng ${scopeText}, gắn liền với ${teamsPreview}.`;
        b.evolution = `Trong giai đoạn ${span}, ${b.name} đã đóng góp ${b.count} mẫu áo đấu vào bức tranh di sản trang phục bóng đá trên Football Heritage. Thương hiệu ghi dấu ấn qua các thiết kế mang bản sắc riêng của ${teamsPreview}, phản ánh sự đa dạng phong phú của ngành công nghiệp áo đấu ngoài nhóm các ông lớn toàn cầu.`;
        b.iconic = b.allFamousTeams.slice(0, 6).join(', ');
        b.milestones = [
          { year: span, text: `Xuất hiện ${b.count} mẫu áo đấu trong kho lưu trữ Football Heritage (${scopeText}).` }
        ];
      }
      list.push(b);
    }

    allBrands = list;
    return allBrands;
  }

  function renderFlag(code, country) {
    if (!code) return '';
    return `<img class="sp-flag" src="assets/fifa/flags/${esc(code)}.webp" alt="${esc(country)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function brandInitials(name) {
    const words = String(name || '').replace(/[^A-Za-zÀ-ỹ0-9\s]/g, '').split(/\s+/).filter(Boolean);
    return (words.length >= 2 ? words[0][0] + words[1][0] : String(name || 'SP').slice(0, 2)).toUpperCase();
  }

  // Biểu tượng logo ngực áo thể thao (Jersey Chest Wordmark + Emblem) cho các hãng khu vực/cổ điển (100% 300+ hãng đều có logo sắc nét như trên áo)
  function brandFallbackSvg(name, accent) {
    const clean = String(name || 'SP').replace(/\s*\([^)]*\)\s*/g, '').trim();
    const upper = clean.toUpperCase();
    const shortWord = upper.length <= 9 ? upper : (upper.split(/\s+/)[0].slice(0, 8));
    let hash = 0;
    for (let i = 0; i < upper.length; i++) hash = ((hash << 5) - hash + upper.charCodeAt(i)) | 0;
    const palettes = ['#0f172a', '#b91c1c', '#1d4ed8', '#15803d', '#c2410c', '#6d28d9', '#0e7490'];
    const ink = accent && accent !== '#ffffff' && accent !== '#d4af37' ? accent : palettes[Math.abs(hash) % palettes.length];
    const markType = Math.abs(hash) % 5;
    let mark = '';
    if (markType === 0) {
      // Twin speed chevrons
      mark = `<path d="M22 14 L32 23 L42 14 M22 21 L32 30 L42 21" fill="none" stroke="${esc(ink)}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (markType === 1) {
      // Athletic winged slash
      mark = `<path d="M16 26 L36 12 L48 16 L28 28 Z" fill="${esc(ink)}"/><path d="M24 29 L46 21 L42 27 Z" fill="#f59e0b"/>`;
    } else if (markType === 2) {
      // Double sport diamond
      mark = `<polygon points="27,13 36,21 27,29 18,21" fill="none" stroke="${esc(ink)}" stroke-width="3.2"/><polygon points="37,13 46,21 37,29 28,21" fill="none" stroke="${esc(ink)}" stroke-width="3.2"/>`;
    } else if (markType === 3) {
      // Three dynamic stripes
      mark = `<path d="M19 29 L27 13 H33 L25 29 Z M29 29 L37 13 H43 L35 29 Z M39 29 L45 17 H50 L44 29 Z" fill="${esc(ink)}"/>`;
    } else {
      // Crest star mark
      mark = `<polygon points="32,11 35,19 44,19 37,24 40,32 32,27 24,32 27,24 20,19 29,19" fill="${esc(ink)}"/>`;
    }
    const fontSize = shortWord.length <= 4 ? 14 : shortWord.length <= 6 ? 11.5 : 9.5;
    return `<svg class="sp-svg-emblem" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="64" height="64" rx="10" fill="#ffffff"/>
      ${mark}
      <text x="32" y="51" text-anchor="middle" fill="#0f172a" font-family="system-ui,-apple-system,sans-serif" font-weight="900" font-style="italic" font-size="${fontSize}" letter-spacing="0.4">${esc(shortWord)}</text>
    </svg>`;
  }

  const CLASSIC_NO_LOGO_IDS = new Set([
    'tu-san-xuat',
    'hang-co-dien',
    'hang-noi-dia-co-dien',
    'chinh-hang-clb',
    'retro',
    'classic'
  ]);

  function isClassicNoLogo(brand) {
    if (!brand) return false;
    if (CLASSIC_NO_LOGO_IDS.has(brand.id)) return true;
    return /cổ điển|tự sản xuất/i.test(brand.name || '');
  }

  function renderLogoBox(brand, large = false) {
    const cls = large ? 'sp-modal-logo-box' : 'sp-logo-box';
    if (isClassicNoLogo(brand)) {
      return `<div class="${cls} is-blank-white" title="Hãng cổ điển (không logo)"></div>`;
    }
    const fb = brandFallbackSvg(brand.name, brand.accent);
    const kit3D = brand.sampleKits?.[0]?.photo || '';
    if (brand.logo) {
      return `<div class="${cls} has-img">
        <img src="${esc(brand.logo)}" alt="Logo ${esc(brand.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <span class="sp-logo-fb" style="display:none">${kit3D ? `<img src="${esc(kit3D)}" alt="Áo đấu ${esc(brand.name)}" class="sp-kit-fb-img" />` : fb}</span>
      </div>`;
    }
    if (kit3D) {
      return `<div class="${cls} is-kit-preview" title="Ảnh áo đấu 3D của ${esc(brand.name)}">
        <img src="${esc(kit3D)}" alt="Áo đấu ${esc(brand.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <span class="sp-logo-fb" style="display:none">${fb}</span>
      </div>`;
    }
    return `<div class="${cls} is-svg-only"><span class="sp-logo-fb">${fb}</span></div>`;
  }

  function getFilteredBrands() {
    const list = buildCatalog();
    const q = norm(state.q);
    let out = list.filter((b) => {
      if (state.cat !== 'all' && b.category !== state.cat) return false;
      if (q) {
        const hay = norm(`${b.name} ${b.country} ${b.tagline} ${b.iconic} ${(b.allFamousTeams || []).join(' ')}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (state.sort === 'founded') {
      out.sort((a, b) => (a.founded || 9999) - (b.founded || 9999) || b.count - a.count);
    } else if (state.sort === 'name') {
      out.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    } else {
      out.sort((a, b) => b.count - a.count || (b.isCurated ? 1 : 0) - (a.isCurated ? 1 : 0) || a.name.localeCompare(b.name, 'vi'));
    }
    return out;
  }

  let returnToSponsorId = '';
  let kitModalObserverBound = false;

  function bindKitModalReturnObserver() {
    if (kitModalObserverBound || typeof MutationObserver === 'undefined') return;
    const km = document.getElementById('kitModal');
    if (!km) return;
    kitModalObserverBound = true;
    new MutationObserver(() => {
      if (returnToSponsorId && km.classList.contains('hidden')) {
        const targetId = returnToSponsorId;
        returnToSponsorId = '';
        openSponsorModal(targetId, true);
      }
    }).observe(km, { attributes: true, attributeFilter: ['class'] });
  }

  function stepSponsor(delta) {
    if (!state.activeBrandId) return;
    const list = getFilteredBrands();
    if (list.length <= 1) return;
    const idx = list.findIndex((b) => b.id === state.activeBrandId);
    if (idx < 0) return;
    const next = list[(idx + delta + list.length) % list.length];
    if (next) openSponsorModal(next.id, true);
  }

  function renderModal(brand) {
    let dlg = document.getElementById('fhSponsorModal');
    if (!dlg) {
      dlg = document.createElement('div');
      dlg.id = 'fhSponsorModal';
      dlg.className = 'modal-backdrop sp-modal-backdrop hidden';
      dlg.innerHTML = `<div class="modal-panel sp-modal-card" role="dialog" aria-modal="true"><div id="fhSpModalContent"></div></div>`;
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) closeSponsorModal();
      });
      document.body.appendChild(dlg);
    }

    const navList = getFilteredBrands();
    const curIdx = navList.findIndex((b) => b.id === brand.id);
    const scopePills = brand.sourcesArr.map((s) => `<span class="sp-scope-pill">${esc(SOURCE_LABELS[s] || s)}</span>`).join('');
    const kitCards = brand.sampleKits.slice(0, 12).map((k, idx) => `
      <button type="button" class="sp-kit-mini" data-sp-kit-idx="${idx}" title="${esc(k.title)}">
        <div class="sp-kit-thumb">
          <img src="${esc(k.photo)}" alt="${esc(k.title)}" loading="lazy" />
        </div>
        <div class="sp-kit-cap">
          <strong>${esc(k.team)}</strong>
          <span>${esc(k.year)}</span>
        </div>
      </button>
    `).join('');

    const content = dlg.querySelector('#fhSpModalContent');
    if (content) {
      content.innerHTML = `
        <div class="sp-modal-head" style="--sp-acc:${esc(brand.accent || '#d4af37')}">
          ${renderLogoBox(brand, true)}
          <div class="sp-modal-head-info">
            <div class="sp-modal-kicker">
              <span>${esc(CAT_LABELS[brand.category] || 'Nhà tài trợ áo đấu')}</span>
              ${brand.founded ? `<span>• Thành lập ${brand.founded}</span>` : ''}
            </div>
            <h3>${esc(brand.name)}</h3>
            <p class="sp-modal-tagline">${esc(brand.tagline)}</p>
            <div class="sp-modal-meta-row">
              ${brand.country ? `<span>${renderFlag(brand.countryCode, brand.country)} ${esc(brand.country)}</span>` : ''}
              ${brand.founder ? `<span>👤 Sáng lập: <strong>${esc(brand.founder)}</strong></span>` : ''}
              ${brand.hq ? `<span>📍 ${esc(brand.hq)}</span>` : ''}
            </div>
          </div>
          <div class="sp-modal-stat-box">
            <strong>${brand.count.toLocaleString('vi-VN')}</strong>
            <small>mẫu áo trên web</small>
            <span>${esc(brand.eraSpan)}</span>
          </div>
        </div>

        <div class="sp-modal-body">
          ${scopePills ? `<div class="sp-scope-row">${scopePills}</div>` : ''}

          <div class="sp-story-grid">
            <section class="sp-story-block">
              <h4>📜 Sự ra đời</h4>
              <p>${esc(brand.origin)}</p>
            </section>
            <section class="sp-story-block">
              <h4>📈 Quá trình hình thành &amp; phát triển</h4>
              <p>${esc(brand.evolution)}</p>
            </section>
          </div>

          ${brand.iconic ? `
            <section class="sp-story-block sp-story-full">
              <h4>🏆 Dấu ấn &amp; Các đội bóng tiêu biểu</h4>
              <p>${esc(brand.iconic)}</p>
            </section>
          ` : ''}

          ${brand.milestones && brand.milestones.length ? `
            <section class="sp-story-block sp-story-full">
              <h4>⏳ Các cột mốc lịch sử nổi bật</h4>
              <div class="sp-timeline">
                ${brand.milestones.map((m) => `
                  <div class="sp-tl-item">
                    <span class="sp-tl-yr">${esc(m.year)}</span>
                    <p>${esc(m.text)}</p>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          ${kitCards ? `
            <section class="sp-story-block sp-story-full">
              <h4>👕 Mẫu áo 3D tiêu biểu của ${esc(brand.name)} (mỗi đội nổi tiếng 1 áo · bấm vào áo để xem chi tiết)</h4>
              <div class="sp-kit-grid">${kitCards}</div>
            </section>
          ` : ''}
        </div>
      `;
    }

    if (typeof window.updatePlayerNav === 'function' && curIdx >= 0) {
      window.updatePlayerNav(
        dlg,
        navList.map((b) => b.name),
        curIdx,
        (d) => stepSponsor(d),
        'Nhà tài trợ'
      );
    }

    dlg.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const panel = dlg.querySelector('.modal-panel');
    if (panel) panel.scrollTop = 0;

    dlg.querySelectorAll('[data-sp-kit-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = brand.sampleKits[Number(btn.dataset.spKitIdx)];
        if (item?.id && typeof window.openKitModal === 'function') {
          bindKitModalReturnObserver();
          returnToSponsorId = brand.id;
          dlg.classList.add('hidden');
          window.openKitModal(item.id);
        }
      });
    });
  }

  function openSponsorModal(brandId, syncUrl = true) {
    const list = buildCatalog();
    const brand = list.find((b) => b.id === brandId);
    if (!brand) return;
    state.activeBrandId = brand.id;
    renderModal(brand);
    if (syncUrl && window.history?.replaceState) {
      const sp = new URLSearchParams(window.location.search);
      sp.set('view', 'sponsors');
      sp.set('brand', brand.id);
      window.history.replaceState(null, '', '?' + sp.toString());
    }
  }

  function closeSponsorModal(syncUrl = true) {
    returnToSponsorId = '';
    const dlg = document.getElementById('fhSponsorModal');
    if (dlg) dlg.classList.add('hidden');
    document.body.style.overflow = '';
    state.activeBrandId = '';
    if (syncUrl && window.history?.replaceState) {
      const sp = new URLSearchParams(window.location.search);
      if (sp.get('view') === 'sponsors' && sp.has('brand')) {
        sp.delete('brand');
        window.history.replaceState(null, '', '?' + sp.toString());
      }
    }
  }

  document.addEventListener('keydown', (e) => {
    const dlg = document.getElementById('fhSponsorModal');
    if (!state.activeBrandId || !dlg || dlg.classList.contains('hidden')) return;
    const km = document.getElementById('kitModal');
    if (km && !km.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeSponsorModal();
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepSponsor(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepSponsor(1); }
  });

  function render() {
    const root = document.getElementById('sponsorsApp');
    if (!root) return;
    const all = buildCatalog();
    const filtered = getFilteredBrands();
    const shown = filtered.slice(0, state.limit);

    const totalKits = all.reduce((acc, b) => acc + b.count, 0);
    const curatedCount = all.filter((b) => b.isCurated).length;
    const oldest = all.filter((b) => b.founded).sort((a, b) => a.founded - b.founded)[0];
    const topBrand = [...all].sort((a, b) => b.count - a.count)[0];

    const catCounts = { all: all.length };
    for (const b of all) catCounts[b.category] = (catCounts[b.category] || 0) + 1;

    root.innerHTML = `
      <div class="sp-shell">
        <div class="sp-kpi-grid">
          <div class="sp-kpi-card">
            <small>TỔNG NHÀ TÀI TRỢ</small>
            <strong>${all.length}</strong>
            <span>Thương hiệu có mặt trên web</span>
          </div>
          <div class="sp-kpi-card">
            <small>MẪU ÁO ĐÃ ĐỊNH DANH</small>
            <strong>${totalKits.toLocaleString('vi-VN')}</strong>
            <span>ĐTQG &amp; CLB Thế giới / Việt Nam</span>
          </div>
          <div class="sp-kpi-card">
            <small>HỒ SƠ CHUYÊN SÂU</small>
            <strong>${curatedCount}</strong>
            <span>Lịch sử hình thành &amp; cột mốc chi tiết</span>
          </div>
          <div class="sp-kpi-card">
            <small>LÂU ĐỜI NHẤT / ĐÔNG NHẤT</small>
            <strong>${oldest ? `${esc(oldest.name)} (${oldest.founded})` : '—'}</strong>
            <span>${topBrand ? `Nhiều áo nhất: ${esc(topBrand.name)} (${topBrand.count.toLocaleString('vi-VN')})` : ''}</span>
          </div>
        </div>

        <div class="sp-toolbar">
          <div class="sp-search-wrap">
            <span class="sp-search-ico">🔍</span>
            <input type="text" id="spSearchInput" value="${esc(state.q)}" placeholder="Tìm nhà tài trợ (VD: Adidas, Nike, Umbro, Kappa, Kamito, Grand Sport...)" autocomplete="off" />
          </div>
          <select id="spSortSelect" class="sp-sort-select" aria-label="Sắp xếp nhà tài trợ">
            <option value="count" ${state.sort === 'count' ? 'selected' : ''}>Sắp xếp: Nhiều mẫu áo nhất</option>
            <option value="founded" ${state.sort === 'founded' ? 'selected' : ''}>Sắp xếp: Lâu đời nhất (Năm thành lập)</option>
            <option value="name" ${state.sort === 'name' ? 'selected' : ''}>Sắp xếp: Tên A → Z</option>
          </select>
        </div>

        <div class="sp-cat-row">
          ${Object.entries(CAT_LABELS).map(([k, label]) => {
            const cnt = catCounts[k] || 0;
            if (k !== 'all' && !cnt) return '';
            return `<button type="button" class="chip sm ${state.cat === k ? 'active' : ''}" data-sp-cat="${k}">${label} (${cnt})</button>`;
          }).join('')}
        </div>

        ${shown.length ? `
          <div class="sp-grid">
            ${shown.map((b) => `
              <article class="sp-card ${b.isCurated ? 'is-curated' : ''}" data-sp-open="${esc(b.id)}" style="--sp-acc:${esc(b.accent || '#d4af37')}">
                <div class="sp-card-top">
                  ${renderLogoBox(b, false)}
                  <div class="sp-card-head">
                    <div class="sp-card-name-row">
                      <h3>${esc(b.name)}</h3>
                      ${b.founded ? `<span class="sp-year-pill">${b.founded}</span>` : ''}
                    </div>
                    <div class="sp-card-sub">
                      ${b.country ? `${renderFlag(b.countryCode, b.country)}<span>${esc(b.country)}</span>` : `<span>${esc(CAT_LABELS[b.category] || 'Quốc tế')}</span>`}
                      <span>• ${esc(b.eraSpan)}</span>
                    </div>
                  </div>
                </div>
                <p class="sp-card-desc">${esc(b.tagline)}</p>
                <div class="sp-card-teams">
                  ${(b.cardTopTeams || []).slice(0, 3).map((t) => `<span class="sp-team-tag">${esc(t)}</span>`).join('')}
                </div>
                <div class="sp-card-foot">
                  <span class="sp-kit-count">👕 <strong>${b.count.toLocaleString('vi-VN')}</strong> mẫu áo</span>
                  <span class="sp-open-cta">Xem lịch sử →</span>
                </div>
              </article>
            `).join('')}
          </div>
          ${filtered.length > shown.length ? `
            <div class="sp-more-wrap">
              <button type="button" class="btn-ghost" id="spLoadMoreBtn">Xem thêm nhà tài trợ (còn ${filtered.length - shown.length} hãng)</button>
            </div>
          ` : ''}
        ` : `<div class="sp-empty">Không tìm thấy nhà tài trợ nào khớp với "${esc(state.q)}".</div>`}
      </div>
    `;

    const inp = root.querySelector('#spSearchInput');
    if (inp) {
      inp.addEventListener('input', () => {
        state.q = inp.value;
        state.limit = 24;
        render();
        const fresh = document.getElementById('spSearchInput');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      });
    }

    root.querySelector('#spSortSelect')?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });

    root.querySelectorAll('[data-sp-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cat = btn.dataset.spCat;
        state.limit = 24;
        render();
      });
    });

    root.querySelectorAll('[data-sp-open]').forEach((card) => {
      card.addEventListener('click', () => openSponsorModal(card.dataset.spOpen, true));
    });

    root.querySelector('#spLoadMoreBtn')?.addEventListener('click', () => {
      state.limit += 36;
      render();
    });
  }

  window.__renderSponsorsPage = function () {
    allBrands = null;
    render();
  };
  window.__applySponsorsUrl = function (sp) {
    render();
    const brandId = sp?.get ? sp.get('brand') : '';
    if (brandId) {
      openSponsorModal(brandId, false);
    } else if (state.activeBrandId) {
      closeSponsorModal(false);
    }
  };

  function checkActiveAndRender() {
    const sec = document.getElementById('view-sponsors');
    if (sec && sec.classList.contains('active')) {
      allBrands = null;
      render();
    }
  }

  window.addEventListener('fh:view', checkActiveAndRender);

  const spSection = document.getElementById('view-sponsors');
  if (spSection && typeof MutationObserver !== 'undefined') {
    new MutationObserver(() => {
      if (spSection.classList.contains('active') && !document.getElementById('sponsorsApp')?.children.length) {
        allBrands = null;
        render();
      }
    }).observe(spSection, { attributes: true, attributeFilter: ['class'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkActiveAndRender);
  } else {
    checkActiveAndRender();
  }
})();
