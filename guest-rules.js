(function () {
  'use strict';
  function credit(a, value, label) {
    if (!Number.isSafeInteger(value) || a.points + value < 0 || !Number.isSafeInteger(a.points + value))
      throw Error('Điểm không hợp lệ');
    a.points += value;
    (a.ledger ??= []).unshift({ label, value, time: Date.now(), balance: a.points });
  }
  const bonuses = [10, 10, 15, 10, 10, 20, 30];

  // December 2026. International retirement alone does not end a club career.
  const playing = new Set(('messi cristiano-ronaldo ramos modric neuer benzema lewandowski suarez neymar mbappe rodri salah son-heung-min kane de-bruyne haaland muller-thomas kante van-dijk di-maria thibaut-courtois alisson-becker emiliano-martinez keisuke-honda antoine-griezmann sadio-mane').split(' ').map(id=>'icon-'+id));
  function openPacks(a,request,normal,icons,random){
    const count=request.count===undefined?1:request.count;
    if(count!==1&&count!==10)throw Error('Số pack không hợp lệ.');
    const trade=request.trade;
    if(trade!==undefined){
      if(count!==1||!Array.isArray(trade)||trade.length!==30)throw Error('Chọn đúng 30 thẻ trùng.');
      const allowed=new Set([...normal,...icons]), used=new Map();
      for(const k of trade){
        const n=(used.get(k)||0)+1;
        if(!allowed.has(k)||!(a.owned[k]>n))throw Error('Không đủ bản trùng để đổi.');
        used.set(k,n);
      }
    }
    const cost=trade?0:count===10?90:10;
    if(a.points<cost)throw Error('Không đủ điểm mở pack.');
    const active=icons.filter(k=>playing.has(k)), retired=icons.filter(k=>!playing.has(k));
    if(!normal.length||!active.length||!retired.length)throw Error('Chưa tải đủ danh sách cầu thủ.');
    const pick=xs=>xs[random(xs.length)], cards=[];
    for(let i=0;i<count;i++){
      const roll=random(1000), slot=roll<75?random(10):-1;
      for(let j=0;j<10;j++)cards.push(pick(j!==slot?normal:roll<50?active:retired));
    }
    credit(a,-cost,trade?'Đổi 30 thẻ trùng lấy 1 pack':count===10?'Mở 10 pack':'Mở pack');
    if(trade){
      for(const k of trade)a.owned[k]--;
      a.exchanges=(a.exchanges||0)+1;
    }
    a.opened+=count;
    a.last=cards;
    for(const key of cards)a.owned[key]=(a.owned[key]||0)+1;
  }

  function normName(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/đ/gi, 'd')
      .replace(/ø/gi, 'o')
      .replace(/æ/gi, 'ae')
      .replace(/ß/g, 'ss')
      .replace(/ł/gi, 'l')
      .toLowerCase()
      .replace(/\b(jr|sr)\b\.?/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const NAME_ALIASES = {
    'alejandro grimaldo': 'alex grimaldo',
    grimaldo: 'alex grimaldo',
    alisson: 'alisson becker',
    'erling haaland': 'erling haland',
    'erling haland': 'erling haaland',
    'son heung min': 'heung min son',
    'vini': 'vinicius junior',
    'vinicius': 'vinicius junior',
    gabriel: 'gabriel magalhaes',
    bremer: 'gleison bremer',
    kvaratskhelia: 'khvicha kvaratskhelia',
    'lucas paqueta': 'lucas paqueta',
    'n golo kante': 'ngolo kante',
  };

  const TOTS_LEAGUE_LABELS = {
    ultimate: 'Ultimate TOTS',
    'premier-league': 'Premier League TOTS',
    laliga: 'La Liga TOTS',
    bundesliga: 'Bundesliga TOTS',
    'serie-a': 'Serie A TOTS',
    'ligue-1': 'Ligue 1 TOTS',
  };

  function catalogRules(catalog, country, honours) {
    // Index catalog entries so players who have BOTH a national-team card (n<id>-<CODE>) and an Icon card (icon-<slug>) share one logical slot
    const byNorm = new Map();
    const addByNorm = (n, key) => {
      if (!n) return;
      let list = byNorm.get(n);
      if (!list) {
        list = [];
        byNorm.set(n, list);
      }
      if (!list.includes(key)) list.push(key);
    };
    for (const [key, p] of catalog.entries()) {
      const n = normName(p.name);
      addByNorm(n, key);
      addByNorm(n.replace(/aa/g, 'a'), key);
      if (NAME_ALIASES[n]) addByNorm(NAME_ALIASES[n], key);
    }

    function expandKeySlot(primaryKey) {
      if (!catalog.has(primaryKey)) return null;
      const p = catalog.get(primaryKey);
      const n = normName(p.name);
      const same = [primaryKey];
      for (const cand of [...(byNorm.get(n) || []), ...(byNorm.get(n.replace(/aa/g, 'a')) || []), ...(NAME_ALIASES[n] ? byNorm.get(NAME_ALIASES[n]) || [] : [])]) {
        if (cand !== primaryKey && catalog.get(cand)?.c === p.c && !same.includes(cand)) {
          same.push(cand);
        }
      }
      return same;
    }

    function resolveNameSlot(rawName) {
      const n = normName(rawName);
      if (!n) return null;
      const candidates =
        byNorm.get(n) ||
        (NAME_ALIASES[n] && byNorm.get(NAME_ALIASES[n])) ||
        byNorm.get(n.replace(/aa/g, 'a')) ||
        null;
      if (candidates?.length) {
        // Prefer national team card first, with icon card as alternate key
        const sorted = [...candidates].sort((a, b) => Number(a.startsWith('icon-')) - Number(b.startsWith('icon-')));
        const baseC = catalog.get(sorted[0])?.c;
        return sorted.filter((k, idx) => idx === 0 || catalog.get(k)?.c === baseC);
      }
      // Fallback suffix match for single/compound names >= 7 chars (e.g. "Donnarumma", "Bellingham")
      if (n.length >= 7) {
        for (const [kn, ks] of byNorm.entries()) {
          if (kn.endsWith(' ' + n)) {
            const sorted = [...ks].sort((a, b) => Number(a.startsWith('icon-')) - Number(b.startsWith('icon-')));
            return [sorted[0]];
          }
        }
      }
      return null;
    }

    function buildSlotsFromKeys(keys) {
      const slots = [];
      const seen = new Set();
      for (const k of keys) {
        const slot = expandKeySlot(k);
        if (!slot || seen.has(slot[0])) continue;
        seen.add(slot[0]);
        slots.push(slot);
      }
      return slots;
    }

    // 1. Bộ ba & Tam tấu Huyền thoại (Icon Trios — giữ nguyên ID 'MSN' & 'BBC' ở đầu để tương thích 100%)
    const trios = [
      ['MSN', ['messi', 'suarez', 'neymar'], 'Tam tấu Nam Mỹ huyền thoại FC Barcelona'],
      ['BBC', ['benzema', 'bale', 'cristiano-ronaldo'], 'Tam tấu thống trị Champions League của Real Madrid'],
      ['XIB', ['xavi', 'iniesta', 'busquets'], 'Bộ ba tuyến giữa Tiki-Taka Tây Ban Nha & Barcelona'],
      ['RRR', ['ronaldo-r9', 'ronaldinho', 'rivaldo'], 'Tam tấu Samba đưa Brazil vô địch World Cup 2002'],
      ['NED88', ['cruyff', 'gullit', 'van-basten'], 'Tam đại huyền thoại Cơn Lốc Da Cam Hà Lan'],
      ['MIL89', ['gullit', 'van-basten', 'frank-rijkaard'], 'Bộ ba Hà Lan bay bất tử của AC Milan'],
      ['BRA70', ['pele', 'jairzinho', 'carlos-alberto'], 'Tam đại anh hào Selecao vô địch World Cup 1970'],
      ['GER74', ['beckenbauer', 'matthaus', 'gerd-muller'], 'Trục xương sống bất diệt của Cỗ Xe Tăng Đức'],
      ['ITA06', ['buffon', 'cannavaro', 'maldini'], 'Bức tường phòng ngự bất tử của ĐT Ý'],
      ['FRA98', ['zidane', 'platini', 'henry'], 'Ba biểu tượng vàng son lịch sử bóng đá Pháp'],
      ['ENG99', ['beckham', 'scholes', 'gerrard'], 'Bộ ba tiền vệ huyền thoại Tam Sư'],
      ['KOR3', ['cha-bum-kun', 'park-ji-sung', 'son-heung-min'], 'Tam đại huyền thoại bóng đá Hàn Quốc & Châu Á'],
    ].filter(([, ids]) => ids.every((id) => catalog.has('icon-' + id)));

    // 2. Các Nhà Vô Địch Giải Đấu Lớn (World Cup 2026, Châu lục & Cúp CLB)
    const championDefs = [
      {
        id: 'wc26-esp',
        title: '🇪🇸 Tây Ban Nha · Vô Địch World Cup 2026',
        subtitle: 'Chung kết thắng Argentina 1–0 (HP, Ferran Torres 106\') · Dàn sao La Roja lên ngôi thế giới',
        keys: ['n80312-ESP', 'n82109-ESP', 'n94395-ESP', 'n82792-ESP', 'n83305-ESP', 'n70793-ESP', 'n74491-ESP', 'n81927-ESP', 'n92078-ESP', 'n88812-ESP', 'n79218-ESP'],
        need: 11,
        bonus: 120,
      },
      {
        id: 'wc26-awards',
        title: '🏅 Bộ Tứ Danh Hiệu Cá Nhân World Cup 2026',
        subtitle: 'Quả bóng Vàng Rodri · Giày Vàng Mbappé · Găng Vàng Unai Simón · Cầu thủ trẻ Pau Cubarsí',
        keys: ['n70793-ESP', 'n67592-FRA', 'n80312-ESP', 'n94395-ESP'],
        need: 4,
        bonus: 65,
      },
      {
        id: 'euro24-esp',
        title: '🇪🇸 Tây Ban Nha · Vô Địch UEFA EURO 2024',
        subtitle: 'Toàn thắng cả 7 trận tại Đức · Đánh bại Anh 2–1 trong trận chung kết Berlin',
        keys: ['n80312-ESP', 'n91252-ESP', 'n82792-ESP', 'n83305-ESP', 'n70793-ESP', 'n74491-ESP', 'n76187-ESP', 'n79220-ESP', 'n92078-ESP', 'n88812-ESP', 'n64458-ESP'],
        need: 11,
        bonus: 95,
      },
      {
        id: 'champ-arg',
        title: '🇦🇷 Argentina · Vô Địch World Cup 2022 & Copa América 2024',
        subtitle: 'Thế hệ vàng La Albiceleste bảo vệ ngôi vương Nam Mỹ và Thế giới',
        keys: ['n82716-ARG', 'n82719-ARG', 'n82717-ARG', 'n73957-ARG', 'n31477-ARG', 'n72126-ARG', 'n88719-ARG', 'n75349-ARG', 'n12066-ARG', 'n82718-ARG', 'n70948-ARG'],
        need: 11,
        bonus: 110,
      },
      {
        id: 'asean26-vie',
        title: '🇻🇳 Việt Nam · Vô Địch ASEAN Cup 2024 & 2026',
        subtitle: 'Những Chiến Binh Sao Vàng 2 kỳ liên tiếp đánh bại Thái Lan ở chung kết Đông Nam Á',
        keys: ['n93370-VIE', 'n60732-VIE', 'n72940-VIE', 'n85676-VIE', 'n70962-VIE', 'n87641-VIE', 'n76140-VIE', 'n68373-VIE', 'n93372-VIE', 'n84329-VIE', 'n96974-VIE'],
        need: 11,
        bonus: 100,
      },
      {
        id: 'afcon25-sen',
        title: '🇸🇳 Senegal · Vô Địch AFCON 2025',
        subtitle: 'Sư Tử Teranga đánh bại chủ nhà Ma-rốc 1–0 (HP) đăng quang Cúp Châu Phi',
        keys: ['n72606-SEN', 'n60403-SEN', 'n90520-SEN', 'n45752-SEN', 'n82038-SEN', 'n88132-SEN', 'n65184-SEN', 'n89355-SEN', 'n47674-SEN'],
        need: 9,
        bonus: 85,
      },
      {
        id: 'afcon23-civ',
        title: '🇨🇮 Bờ Biển Ngà · Vô Địch AFCON 2023',
        subtitle: 'Hành trình ngược dòng kỳ diệu lên ngôi vô địch Châu Phi trên sân nhà',
        keys: ['n92129-CIV', 'n92131-CIV', 'n79713-CIV', 'n82835-CIV', 'n56934-CIV', 'n69296-CIV', 'n61073-CIV', 'n92132-CIV'],
        need: 8,
        bonus: 80,
      },
      {
        id: 'gold25-mex',
        title: '🇲🇽 Mexico · Vô Địch CONCACAF Gold Cup 2025',
        subtitle: 'Kỷ lục lần thứ 13 lên ngôi vương Bắc Trung Mỹ (thắng Mỹ 2–1 ở chung kết)',
        keys: ['n94913-MEX', 'n68550-MEX', 'n75649-MEX', 'n65514-MEX', 'n66604-MEX', 'n76300-MEX', 'n65061-MEX', 'n50936-MEX', 'n84499-MEX'],
        need: 9,
        bonus: 85,
      },
      {
        id: 'asian23-qat',
        title: '🇶🇦 Qatar · Vô Địch AFC Asian Cup',
        subtitle: 'Bảo vệ thành công ngôi vương bóng đá Châu Á',
        keys: ['n54348-QAT', 'n63631-QAT', 'n68681-QAT', 'n76320-QAT', 'n54351-QAT', 'n43751-QAT', 'n27516-QAT', 'n60310-QAT', 'n54358-QAT'],
        need: 9,
        bonus: 85,
      },
      {
        id: 'ucl26-psg',
        title: '🏟 Paris Saint-Germain · Vô Địch Champions League 2025 & 2026',
        subtitle: 'Sưu tầm trọn bộ 12 ngôi sao quốc tế giúp PSG thống trị Cúp C1 Châu Âu 2 mùa liên tiếp',
        keys: ['n65011-ITA', 'n65567-MAR', 'n54092-BRA', 'n90737-ECU', 'n81869-POR', 'n87104-POR', 'n92658-POR', 'n93013-FRA', 'n74491-ESP', 'n65010-FRA', 'n94911-FRA', 'n98891-FRA'],
        need: 12,
        bonus: 100,
      },
      {
        id: 'fcwc25-che',
        title: '🌍 Chelsea · Vô Địch FIFA Club World Cup 2025',
        subtitle: 'Sưu tầm trọn bộ 10 ngôi sao đưa Chelsea đăng quang Cúp CLB Thế Giới 32 đội tại Mỹ',
        keys: ['n99913-DEN', 'n79719-ENG', 'n99998-ENG', 'n83305-ESP', 'n79727-ECU', 'n88719-ARG', 'n92970-ENG', 'n80326-POR', 'n95804-ENG', 'n89355-SEN'],
        need: 10,
        bonus: 85,
      },
      {
        id: 'ucl24-rma',
        title: '👑 Real Madrid · Vô Địch Champions League 2024 (Decimoquinta)',
        subtitle: 'Sưu tầm trọn bộ 10 trụ cột đưa Kền Kền Trắng chinh phục chiếc Cúp C1 thứ 15 tại Wembley',
        keys: ['n44299-BEL', 'n55292-GER', 'n79302-FRA', 'n83573-FRA', 'n68833-URU', 'n80451-ENG', 'icon-kroos', 'n13117-CRO', 'n75555-BRA', 'n83303-MAR'],
        need: 10,
        bonus: 95,
      },
    ]
      .map((d) => {
        const slots = buildSlotsFromKeys(d.keys);
        return { ...d, slots, need: slots.length };
      })
      .filter((d) => d.slots.length >= 3);

    // 3. EA Sports FC TOTY & TOTS Các Mùa (FC 26, FC 25, FC 24)
    const totyDefs = [];
    const totsDefs = [];
    const honoursList = Array.isArray(honours) ? [...honours] : [];
    const leagueOrder = ['ultimate', 'premier-league', 'laliga', 'bundesliga', 'serie-a', 'ligue-1'];
    honoursList.sort((a, b) => b.yr - a.yr || leagueOrder.indexOf(a.league) - leagueOrder.indexOf(b.league));

    for (const ed of honoursList) {
      const sourceRows = ed.kind === 'TOTY' ? (ed.rows || []).slice(0, 11) : ed.rows || [];
      const slots = [];
      const seenPrimary = new Set();
      for (const r of sourceRows) {
        const slot = resolveNameSlot(r.name);
        if (!slot || seenPrimary.has(slot[0])) continue;
        seenPrimary.add(slot[0]);
        slots.push(slot);
      }
      if (slots.length < 5) continue;
      if (ed.kind === 'TOTY') {
        totyDefs.push({
          id: `toty-fc${ed.yr}`,
          title: `🌟 EA FC ${ed.yr} · Team of the Year (TOTY)`,
          subtitle: `Đội hình tiêu biểu xuất sắc nhất năm mùa EA Sports FC ${ed.yr}`,
          slots,
          need: slots.length,
          bonus: ed.yr === 26 ? 110 : 100,
          season: `FC ${ed.yr}`,
        });
      } else {
        const lgLabel = TOTS_LEAGUE_LABELS[ed.league] || ed.league.toUpperCase() + ' TOTS';
        const teamSlots = slots.slice(0, 11);
        const need = teamSlots.length;
        totsDefs.push({
          id: `tots-fc${ed.yr}-${ed.league}`,
          title: `🔥 FC ${ed.yr} · ${lgLabel}`,
          subtitle: `Sưu tầm trọn bộ ${need} ngôi sao thuộc đội hình ${lgLabel} mùa FC ${ed.yr}`,
          slots: teamSlots,
          need,
          bonus: ed.league === 'ultimate' ? 95 : 75,
          season: `FC ${ed.yr}`,
        });
      }
    }

    function countOwnedSlots(owned, slots) {
      let c = 0;
      for (const slot of slots) {
        if (slot.some((k) => owned[k])) c++;
      }
      return c;
    }

    function tasks(a) {
      const ownedMap = a.owned || {};
      const own = Object.keys(ownedMap)
          .map((k) => catalog.get(k))
          .filter(Boolean),
        list = [];

      // 1. Icon Trios (MSN, BBC first!)
      for (const [k, ids, sub] of trios) {
        const slots = ids.map((id) => ['icon-' + id]);
        list.push([
          k,
          k + ' · ' + ids.map((id) => catalog.get('icon-' + id).name).join(', '),
          countOwnedSlots(ownedMap, slots),
          3,
          50,
          { group: 'trios', shortTitle: k, subtitle: sub, slots },
        ]);
      }

      // 2. Special Tournament Champions (WC 2026 Spain, EURO 24, Copa 24, ASEAN 26 Vietnam, UCL, FCWC...)
      for (const d of championDefs) {
        list.push([
          d.id,
          d.title,
          countOwnedSlots(ownedMap, d.slots),
          d.need,
          d.bonus,
          { group: 'champions', subtitle: d.subtitle, slots: d.slots },
        ]);
      }

      // 3. EA Sports FC TOTY (FC 26, FC 25, FC 24)
      for (const d of totyDefs) {
        list.push([
          d.id,
          d.title,
          countOwnedSlots(ownedMap, d.slots),
          d.need,
          d.bonus,
          { group: 'toty', subtitle: d.subtitle, slots: d.slots, season: d.season },
        ]);
      }

      // 4. EA Sports FC TOTS across seasons & leagues (FC 26, FC 25, FC 24)
      for (const d of totsDefs) {
        list.push([
          d.id,
          d.title,
          countOwnedSlots(ownedMap, d.slots),
          d.need,
          d.bonus,
          { group: 'tots', subtitle: d.subtitle, slots: d.slots, season: d.season },
        ]);
      }

      // 5. Collection size milestones
      for (const n of [10, 50, 100, 250, 500, 1000, 2000]) {
        list.push([
          'size' + n,
          'Sưu tầm ' + n + ' thẻ khác nhau',
          own.length,
          n,
          n === 10 ? 5 : n <= 500 ? Math.min(n / 2, 100) : n === 1000 ? 150 : 250,
          { group: 'collection' },
        ]);
      }

      const series=(key,label,value,steps)=>{
        for(const [need,bonus] of steps)list.push(['series-'+key+'-'+need,label.replace('#',need),value,need,bonus,{group:'collection'}]);
      };
      const distinct=Object.keys(ownedMap).filter(k=>ownedMap[k]>0&&catalog.has(k));
      const legends=distinct.filter(k=>k.startsWith('icon-'));
      series('packs','Mở # pack',a.opened,[[5,3],[20,5],[50,10],[100,15],[250,30],[500,50]]);
      series('trade','Đổi thẻ trùng # lần',a.exchanges||0,[[1,3],[5,5],[15,10],[30,15],[60,25]]);
      series('countries','Sưu tầm cầu thủ từ # đội tuyển',new Set(own.map(p=>p.c)).size,[[10,3],[25,5],[50,8],[100,15],[150,25],[200,50]]);
      series('active','# ICON còn thi đấu',legends.filter(k=>playing.has(k)).length,[[1,5],[3,10],[5,15],[10,25],[20,50]]);
      series('retired','# ICON đã giải nghệ',legends.filter(k=>!playing.has(k)).length,[[1,8],[3,15],[5,25],[10,40],[25,75],[50,125]]);
      for(const [pos,label] of Object.entries({GK:'thủ môn',DF:'hậu vệ',MF:'tiền vệ',FW:'tiền đạo'}))
        series(pos,'Sưu tầm # '+label,own.filter(p=>p.pos===pos).length,[[10,3],[25,5],[50,8],[100,12]]);

      // 6. National team 4-3-3 formations
      const groups = {};
      for (const p of own) {
        const g = (groups[p.c] ??= { GK: 0, DF: 0, MF: 0, FW: 0 });
        if (g[p.pos] !== undefined) g[p.pos]++;
      }
      const xi = Object.entries(groups).map(([c, g]) => [
        'xi' + c,
        country(c) + ' · 4-3-3',
        Math.min(g.GK, 1) + Math.min(g.DF, 4) + Math.min(g.MF, 3) + Math.min(g.FW, 3),
        11,
        40,
        { group: 'nations', posCounts: g },
      ]);
      return list.concat(xi.sort((x, y) => y[2] - x[2]));
    }

    return { trios, tasks };
  }

  function pickKit(guesserPool, TODAY_KEY) {
    const uniq = [];
    const seen = new Set();
    for (const k of guesserPool || []) {
      if (k && k.id && !k.isClubKit && !seen.has(k.id)) {
        seen.add(k.id);
        uniq.push(k);
      }
    }
    if (!uniq.length) return null;
    uniq.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const major = uniq.filter(
      (k) =>
        k.year >= 1986 &&
        /^(brazil|argentina|france|germany|spain|italy|england|portugal|netherlands|croatia|japan|south-korea|vietnam|mexico|uruguay|belgium|colombia|nigeria|morocco|usa)/i.test(
          k.countryId
        )
    );
    const pool = major.length ? major : uniq;
    let h = 2166136261;
    for (let i = 0; i < TODAY_KEY.length; i++) {
      h ^= TODAY_KEY.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return pool[(h >>> 0) % pool.length];
  }

  function questions(kits, TODAY) {
    const ordered = [];
    const seenIds = new Set();
    for (const k of kits || []) {
      if (k && k.id && !k.isClubKit && k.realPhoto && Number(k.year) >= 1970 && !seenIds.has(k.id)) {
        seenIds.add(k.id);
        ordered.push(k);
      }
    }
    if (ordered.length < 8) return [];
    ordered.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    let h = 2166136261;
    for (let i = 0; i < TODAY.length; i++) {
      h ^= TODAY.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const rand = () => {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      return (h >>> 0) / 4294967296;
    };
    const qs = [];
    const used = new Set();
    for (let q = 0; q < 5; q++) {
      let pick = ordered[Math.floor(rand() * ordered.length)];
      while (used.has(pick.id)) pick = ordered[Math.floor(rand() * ordered.length)];
      used.add(pick.id);
      const opts = [pick];
      while (opts.length < 4) {
        const cand = ordered[Math.floor(rand() * ordered.length)];
        if (!opts.some((o) => o.countryId === cand.countryId)) opts.push(cand);
      }
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      qs.push({ kit: pick, opts, answered: null });
    }
    return qs;
  }

  function claimAll(a, rows) {
    let count = 0, bonus = 0;
    for (const [id, title, progress, need, points] of rows) {
      if (!(progress >= need) || a.awards[id]) continue;
      a.awards[id] = true;
      credit(a, points, 'Mốc thưởng · ' + title);
      count++;
      bonus += points;
    }
    return { count, bonus };
  }
  const rules = { claimAll, isPlayingIcon:key=>playing.has(key), openPacks, credit, bonuses, catalogRules, pickKit, questions };
  if (typeof module !== 'undefined' && module.exports) module.exports = rules;
  else window.GuestRules = rules;
})();
