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
    'clb tu san xuat',
    'custom 2-stripes',
    'apparel',
    'khong ro',
    'unknown',
    'n/a'
  ]);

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

  // Logo chính thức đã xác minh cho các nhà tài trợ
  const SPONSOR_LOGOS = {
    'adidas': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Adidas_2022_logo.svg/250px-Adidas_2022_logo.svg.png',
    'nike': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/250px-Logo_NIKE.svg.png',
    'puma': 'https://thumb.wikimedia.org/wikipedia/en/thumb/d/da/Puma_complete_logo.svg/250px-Puma_complete_logo.svg.png',
    'umbro': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Umbro_2024_logo.svg/250px-Umbro_2024_logo.svg.png',
    'new-balance': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/New_Balance_logo.svg/250px-New_Balance_logo.svg.png',
    'reebok': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Reebok_red_logo.svg/250px-Reebok_red_logo.svg.png',
    'under-armour': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Under_armour_logo.svg/250px-Under_armour_logo.svg.png',
    'castore': 'https://thumb.wikimedia.org/wikipedia/en/thumb/a/ad/Castore_brand_logo.svg/250px-Castore_brand_logo.svg.png',
    'mizuno': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/MIZUNO_logo.svg/250px-MIZUNO_logo.svg.png',
    'li-ning': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Li-Ning_logo_red.svg/250px-Li-Ning_logo_red.svg.png',
    'macron': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Macron_logo_horizontal_2025.svg/250px-Macron_logo_horizontal_2025.svg.png',
    'joma': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Joma_Sport.svg/250px-Joma_Sport.svg.png',
    'kelme': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Kelme_new_logo.svg/250px-Kelme_new_logo.svg.png',
    'kappa': 'https://thumb.wikimedia.org/wikipedia/en/thumb/8/83/Kappa_logo_%28full%29.svg/250px-Kappa_logo_%28full%29.svg.png',
    'lotto': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Lotto_Sport_Italia_Logo_colors.svg/250px-Lotto_Sport_Italia_Logo_colors.svg.png',
    'hummel': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Hummel_logo_aktuell.svg/250px-Hummel_logo_aktuell.svg.png',
    'errea': 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/c0/Erre%C3%A0_Sport_logo.svg/250px-Erre%C3%A0_Sport_logo.svg.png',
    'diadora': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Diadora_logo.svg/250px-Diadora_logo.svg.png',
    'jako': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Jako_logo.svg/250px-Jako_logo.svg.png',
    'admiral': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Admiral_Sportswear_logo.svg/250px-Admiral_Sportswear_logo.svg.png',
    'uhlsport': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Uhlsport_GmbH_Logo.svg/250px-Uhlsport_GmbH_Logo.svg.png',
    'le-coq-sportif': 'https://thumb.wikimedia.org/wikipedia/en/thumb/e/e9/Le_coq_sportif_logo16.svg/250px-Le_coq_sportif_logo16.svg.png',
    'mitre': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Mitre_sports_logo.png/250px-Mitre_sports_logo.png',
    'legea': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Legea.svg/250px-Legea.svg.png',
    'givova': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Givova_%28logo%29.svg/250px-Givova_%28logo%29.svg.png',
    'capelli-sport': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Capelli_Sport_Logo.svg/250px-Capelli_Sport_Logo.svg.png',
    'airness': 'https://thumb.wikimedia.org/wikipedia/en/thumb/d/dd/Airness_logo.png/250px-Airness_logo.png',
    'bukta': 'https://upload.wikimedia.org/wikipedia/en/1/16/Bukta_logo.png',
    'fila': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Fila_logo_%283%29.svg/250px-Fila_logo_%283%29.svg.png',
    'grand-sport': 'https://thumb.wikimedia.org/wikipedia/en/thumb/7/78/GrandSport_logo.png/250px-GrandSport_logo.png',
    'fbt': 'https://thumb.wikimedia.org/wikipedia/en/thumb/f/f7/Football_Thai_Sporting_Goods_%28logo%29.png/250px-Football_Thai_Sporting_Goods_%28logo%29.png',
    'marathon': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Marathon_blue_logo.png/250px-Marathon_blue_logo.png',
    'penalty': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Logotipo_da_Penalty_%282024%29.svg/250px-Logotipo_da_Penalty_%282024%29.svg.png',
    'topper': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Topper_logo_%28stacked%29.svg/250px-Topper_logo_%28stacked%29.svg.png',
    'walon': 'https://upload.wikimedia.org/wikipedia/commons/2/28/Walons_Sport_2022.png',
    'nivia': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Nivia_Sports_logo.svg/250px-Nivia_Sports_logo.svg.png',
    'pro-specs': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Pro-Specs_logo.svg/250px-Pro-Specs_logo.svg.png',
    'tovio': 'https://thumb.wikimedia.org/wikipedia/en/thumb/d/d9/Tovio.png/250px-Tovio.png',
    'merooj': 'https://thumb.wikimedia.org/wikipedia/en/thumb/b/b2/Merooj_Inc.svg/250px-Merooj_Inc.svg.png',
    'levi-s': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Levis-logo-quer.svg/250px-Levis-logo-quer.svg.png',
    'finta': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Finta_Logo_2022.png/250px-Finta_Logo_2022.png',
    'forward': 'https://upload.wikimedia.org/wikipedia/en/c/c6/Forward-logo.png',
    'forward-sports': 'https://upload.wikimedia.org/wikipedia/en/c/c6/Forward-logo.png',
    'asics': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Asics_Logo.svg/250px-Asics_Logo.svg.png',
    'sportika': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Sportika_logo.png/250px-Sportika_logo.png',
    '7saber': 'https://upload.wikimedia.org/wikipedia/en/f/f8/7SABER.png',
    'o-neills': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Oneills_logo19.png/250px-Oneills_logo19.png',
    'rainha': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Rainha_brand_logo.png/250px-Rainha_brand_logo.png',
    'jogel': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Logo_J%C3%B6gel_2026.svg/250px-Logo_J%C3%B6gel_2026.svg.png',
    'luanvi': 'https://upload.wikimedia.org/wikipedia/en/0/05/Luanvi.png',
    'hi-tec': 'https://thumb.wikimedia.org/wikipedia/en/thumb/9/9b/Logo_of_Hi-Tec_Sports.svg/250px-Logo_of_Hi-Tec_Sports.svg.png',
    'canterbury': 'https://thumb.wikimedia.org/wikipedia/en/thumb/e/e3/Canterbury_of_New_Zealand_logo.svg/250px-Canterbury_of_New_Zealand_logo.svg.png',
    'russell-athletic': 'https://thumb.wikimedia.org/wikipedia/en/thumb/2/28/Russell_Athletic_Logo.svg/250px-Russell_Athletic_Logo.svg.png',
    'pony': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Pony_sports_logo.png/250px-Pony_sports_logo.png',
    'peak': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Peak_Logo.svg/250px-Peak_Logo.svg.png',
    'patrick': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Patrick-logo.png/250px-Patrick-logo.png',
    'pirma': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Pirma_Logo.png/250px-Pirma_Logo.png',
    'acerbis': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Acerbis_brand_logo.svg/250px-Acerbis_brand_logo.svg.png',
    'saller': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Sport-Saller_logo.svg/250px-Sport-Saller_logo.svg.png',
    'burrda': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Burrda_Sport_logo.png/250px-Burrda_Sport_logo.png',
    'charly': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Logo_de_Charly.svg/250px-Logo_de_Charly.svg.png',
    'kukri': 'https://thumb.wikimedia.org/wikipedia/en/thumb/5/5c/Kukri_logo.jpg/250px-Kukri_logo.jpg',
    'slazenger': 'https://thumb.wikimedia.org/wikipedia/en/thumb/6/64/Slazenger_logo.svg/250px-Slazenger_logo.svg.png',
    'wilson': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Wilson_logo.svg/250px-Wilson_logo.svg.png',
    'champion': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Champion_USA_logo.svg/250px-Champion_USA_logo.svg.png',
    'spalding': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Spalding_logo.svg/250px-Spalding_logo.svg.png',
    'xtep': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Xtep_company_logo.png/250px-Xtep_company_logo.png',
    'anta': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Anta_logo.svg/250px-Anta_logo.svg.png',
    'starter': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Starter_inc_logo.png/250px-Starter_inc_logo.png',
    'ellesse': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Ellesse_logo.png/250px-Ellesse_logo.png',
    'descente': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/DESCENTE_company_logo_new.png/250px-DESCENTE_company_logo_new.png',
    'garcis': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Logo_Garcis.png/250px-Logo_Garcis.png',
    // Logo chính thức độ nét cao từ thư viện assets/sponsor-logos
    'demenino-sport': 'assets/sponsor-logos/demenino-sport.webp',
    'ab-sport': 'assets/sponsor-logos/ab-sport.webp',
    'ams': 'assets/sponsor-logos/ams.webp',
    'atletica': 'assets/sponsor-logos/atletica.webp',
    'cr-sport': 'assets/sponsor-logos/cr-sport.webp',
    'virma': 'assets/sponsor-logos/virma.webp',
    'casports': 'assets/sponsor-logos/casports.webp',
    'lika': 'assets/sponsor-logos/lika.webp',
    'stimulus': 'assets/sponsor-logos/stimulus.webp',
    'vnasports': 'assets/sponsor-logos/vnasports.webp',
    'a2z-sports': 'assets/sponsor-logos/a2z-sports.webp',
    'all-kasi': 'assets/sponsor-logos/all-kasi.webp',
    'locust': 'assets/sponsor-logos/ledury.webp',
    'ledury': 'assets/sponsor-logos/ledury.webp',
    'masu': 'assets/sponsor-logos/masu.webp',
    'custom-athletics': 'assets/sponsor-logos/custom-athletics.webp',
    'mafro-sports': 'assets/sponsor-logos/mafro-sports.webp',
    'mafro': 'assets/sponsor-logos/mafro-sports.webp',
    'masita': 'assets/sponsor-logos/masita.webp',
    'savi': 'assets/sponsor-logos/savi.webp',
    'athleta': 'assets/sponsor-logos/athleta.webp',
    'donexsport': 'assets/sponsor-logos/donexsport.webp',
    'sportama': 'assets/sponsor-logos/sportama.webp',
    'erima': 'assets/sponsor-logos/erima.webp',
    'fana': 'assets/sponsor-logos/fana.webp?v=2',
    'guisport': 'assets/sponsor-logos/guisport.webp',
    'l-sporto': 'assets/sponsor-logos/l-sporto.webp',
    'moto': 'assets/sponsor-logos/six5six.webp',
    'six5six': 'assets/sponsor-logos/ari.webp',
    'oliver': 'assets/sponsor-logos/oliver.webp',
    'prostar': 'assets/sponsor-logos/prostar.webp',
    'score': 'assets/sponsor-logos/score.webp',
    'vina-authentic': 'assets/sponsor-logos/vina-authentic.webp',
    'a-line': 'assets/sponsor-logos/a-line.webp',
    'rapido': 'assets/sponsor-logos/rapido.webp',
    'sandaland': 'assets/sponsor-logos/sandaland.webp',
    'skyros-sports': 'assets/sponsor-logos/skyros-sports.webp',
    'tor-star': 'assets/sponsor-logos/tor-star.webp',
    'varaman': 'assets/sponsor-logos/varaman.webp',
    'wanaw': 'assets/sponsor-logos/wanaw.webp',
    'vloop': 'assets/sponsor-logos/vloop.webp',
    'bol': 'assets/sponsor-logos/bol.webp',
    'dour': 'assets/sponsor-logos/dour.webp',
    'garman': 'assets/sponsor-logos/garman.webp',
    'kopa': 'assets/sponsor-logos/kopa.webp',
    'narrow': 'assets/sponsor-logos/narrow.webp',
    'rhino': 'assets/sponsor-logos/rhino.webp',
    'romai': 'assets/sponsor-logos/romai.webp',
    'shammel': 'assets/sponsor-logos/shammel.webp',
    'shamel': 'assets/sponsor-logos/shammel.webp',
    'squadra': 'assets/sponsor-logos/squadra.webp',
    'keuka': 'assets/sponsor-logos/keuka.webp',
    'ari': 'assets/sponsor-logos/ari-logo.webp',
    'league': 'assets/sponsor-logos/league.webp',
    'one': 'assets/sponsor-logos/one.webp',
    'one-all-sports': 'assets/sponsor-logos/one.webp',
    'apollo-sport': 'assets/sponsor-logos/apollo-sport.webp',
    'beltona': 'assets/sponsor-logos/beltona.webp',
    'brooks': 'assets/sponsor-logos/brooks.webp',
    'erspo': 'assets/sponsor-logos/erspo.webp',
    'impact': 'assets/sponsor-logos/impact.webp',
    'ina': 'assets/sponsor-logos/ina.webp',
    'jerzia': 'assets/sponsor-logos/kaiwin.webp',
    // Official brand domain icons (verified non-default logos)
    'kamito': 'https://www.google.com/s2/favicons?domain=kamito.vn&sz=128',
    'jogarbola': 'https://www.google.com/s2/favicons?domain=jogarbola.com.vn&sz=128',
    'wika': 'https://www.google.com/s2/favicons?domain=wikasports.com&sz=128',
    'bulbal': 'https://www.google.com/s2/favicons?domain=bulbal.vn&sz=128',
    'cp-sport': 'https://www.google.com/s2/favicons?domain=cpsport.vn&sz=128',
    'keepfly': 'https://www.google.com/s2/favicons?domain=keepfly.vn&sz=128',
    'just-play': 'https://www.google.com/s2/favicons?domain=justplay.vn&sz=128',
    'motive': 'https://www.google.com/s2/favicons?domain=motive.vn&sz=128',
    'hp-sport': 'https://www.google.com/s2/favicons?domain=hpsport.vn&sz=128',
    'riki-sport': 'https://www.google.com/s2/favicons?domain=rikisport.vn&sz=128',
    'mon-amie': 'https://www.google.com/s2/favicons?domain=monamie.vn&sz=128',
    'warrix': 'https://www.google.com/s2/favicons?domain=warrix.co.th&sz=128',
    'lacatoni': 'https://www.google.com/s2/favicons?domain=lacatoni.com&sz=128',
    'specs': 'https://www.google.com/s2/favicons?domain=specs.id&sz=128',
    'saeta': 'https://www.google.com/s2/favicons?domain=saetasport.com&sz=128',
    'veto': 'https://www.google.com/s2/favicons?domain=vetosports.com&sz=128',
    'trigema': 'https://www.google.com/s2/favicons?domain=trigema.de&sz=128',
    'lgr': 'https://www.google.com/s2/favicons?domain=lgrsportswear.com&sz=128',
    'gym-armour': 'https://www.google.com/s2/favicons?domain=gymarmour.co&sz=128',
    'kipsta': 'https://www.google.com/s2/favicons?domain=kipsta.com&sz=128'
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
      const cur = aliasToCurated.get(n);
      const key = cur ? cur.id : slugify(rawName);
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

    try {
      const countries = typeof COUNTRIES_DATA !== 'undefined' ? COUNTRIES_DATA : (window.COUNTRIES_DATA || []);
      for (const c of countries) {
        const src = c.id === 'vietnam' ? 'vn' : 'world';
        const cKits = c.kits || [];
        // Xác định năm áo mới nhất của ĐTQG này (2025/2026) để biết hãng tài trợ 12/2026 hiện tại
        let latestY = 0;
        for (const k of cKits) {
          const ym = String(k.year || '').match(/\d{4}/);
          if (ym && Number(ym[0]) > latestY) latestY = Number(ym[0]);
        }
        for (const k of cKits) {
          const ym = String(k.year || '').match(/\d{4}/);
          const ky = ym ? Number(ym[0]) : 0;
          const isCur = latestY >= 2024 && ky >= latestY - 1;
          ingestKit(k, c.name || c.vnName, src, c.fifaCode || k.fifaCode || '', isCur);
        }
      }
    } catch (_) {}
    try {
      for (const c of (window.CLUB_KITS_CLUBS || [])) {
        for (const k of (c.kits || [])) ingestKit(k, c.name || c.vnName, 'clubs', '', false);
      }
    } catch (_) {}
    try {
      for (const c of (window.VN_CLUB_KITS_CLUBS || [])) {
        for (const k of (c.kits || [])) ingestKit(k, c.name || c.vnName, 'vn-clubs', '', false);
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
