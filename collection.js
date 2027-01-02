(() => {
  'use strict';
  const names = new Map(
      window.FIFA_INITIAL_DATA.men.teams.map((t) => [t.code, window.FIFA_VI_OVERRIDE?.[t.code] || t.nameEn]),
    ),
    esc = (v) =>
      String(v ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
  const roster = new Map(),
    icons = [],
    byBio = new Map();
  const tag = (c, j) => c + '-' + j;
  function bio(key) {
    const [code, id] = key.split('-');
    return roster.get(key) || window.ClubRoster?.profile(code, id);
  }
  for (const [c, t] of Object.entries(window.CUP_NATIONAL))
    t.players.forEach(([name, role, pos, , id], j) => {
      const [slug, born, club, espn, height, weight] =
        window.PlayerBios[id] ||
        (c === 'VIE' && name === 'Nguyễn Văn Việt'
          ? ['Van_Viet_Nguyen.html', '2002-07-12', 'Sông Lam Nghệ An', null, 180, 74]
          : []);
      const key = id ? 'n' + id + '-' + c : tag(c, j);
      const more = window.BioExtra?.[id] || window.BioExtra?.[key] || {};
      const espnUrl = espn ? 'https://a.espncdn.com/i/headshots/soccer/players/full/' + espn + '.png' : '';
      const primaryImg = more.photo || more.altPhoto || espnUrl || '';
      const fallbacks = [more.altPhoto, espnUrl].filter((u, idx, arr) => u && u !== primaryImg && arr.indexOf(u) === idx);
      const p = {
        ...more,
        key,
        c,
        name,
        role,
        pos,
        id,
        slug,
        born,
        club,
        height: height || more.height,
        weight: weight || more.weight,
        img: primaryImg,
        fallbacks,
      };
      roster.set(tag(c, j), p);
      if (born) byBio.set(c + born, p);
    });
  const catalog = new Map([...roster.values()].map((p) => [p.key, p]));
  for (const l of window.LEGENDS_DATA) {
    const born = l.born?.split(' ')[0].split('/').reverse().join('-'),
      c = l.countryCode;
    const match = byBio.get(c + born);
    const same =
      match &&
      match.name
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .includes(l.name.split(' ')[0].normalize('NFD').replace(/\p{M}/gu, '').toLowerCase());
    const p = {
      nt: [l.nationalTeam?.caps, l.nationalTeam?.goals],
      ...(window.BioExtra?.['icon-' + l.id] || {}),
      ...(same ? match : {}),
      key: 'icon-' + l.id,
      name: l.name,
      role: l.pos,
      pos: l.pos,
      c,
      born,
      img: 'assets/people/legends/' + l.id + '.webp?v=11',
      fallbacks: same && match.img && match.img !== 'assets/people/legends/' + l.id + '.webp?v=11' ? [match.img] : [],
      height:
        (same && match.height) ||
        Math.round(parseFloat(l.height?.replace(',', '.')) * 100) ||
        window.BioExtra?.['icon-' + l.id]?.height ||
        null,
      weight: (same && match.weight) || window.BioExtra?.['icon-' + l.id]?.weight,
      club: (same && match.club) || l.clubs?.at(-1)?.name,
      icon: true,
    };
    icons.push(p);
    catalog.set(p.key, p);
    if (same) match.img = p.img;
  }
  const uri = (p) => (p?.id && p?.slug ? 'https://www.national-football-teams.com/player/' + p.id + '/' + p.slug : '');
  const faces = new Map();
  function photo(p) {
    if (!p) return '';
    const src = faces.get(p.key) || p.img;
    return `<span class="fh-face" data-face="${p.key}"><span>${esc(
      p.name
        .trim()
        .split(/\s+/)
        .slice(-2)
        .map((w) => w[0])
        .join(''),
    )}</span>${src ? `<img draggable="false" src="${esc(src)}" alt="" loading="lazy">` : ''}</span>`;
  }
  function metric(p, field, unit) {
    const source = p[field + 'Source'];
    const year = source === 'FIFA' && p.asOf ? ' (' + p.asOf + ')' : '';
    return p[field] ? p[field] + ' ' + unit + year : '—';
  }
  function measurements(p) {
    return [date(p.born), metric(p, 'height', 'cm'), metric(p, 'weight', 'kg')].filter((x) => x && x !== '—').join(' · ');
  }
  const inflight = new Map(),
    cache = new Map();
  async function info(p, full = false) {
    if (!p?.id || location.protocol === 'file:') return {};
    if (cache.has(p.id) && (!full || cache.get(p.id).checked)) return cache.get(p.id);
    if (full && inflight.has(p.id + ':false')) await inflight.get(p.id + ':false');
    const key = p.id + ':' + full;
    if (!inflight.has(key))
      inflight.set(
        key,
        fetch('/api/player-profile?id=' + p.id + (full ? '&full=' : ''), {
          signal: AbortSignal.timeout(30000),
        })
          .then((r) => (r.ok ? r.json() : {}))
          .catch(() => ({})),
      );
    const r = await inflight.get(key);
    inflight.delete(key);
    if (r.loaded) cache.set(p.id, r);
    if (r.height && !p.height) p.height = r.height;
    if (r.weight && !p.weight) p.weight = r.weight;
    for (const el of document.querySelectorAll('[data-card="' + p.key + '"] footer'))
      el.textContent = measurements(p);
    if (r.photo && !p.icon) {
      faces.set(p.key, r.photo);
      for (const face of document.querySelectorAll('[data-face="' + p.key + '"]'))
        if (!face.querySelector('img')) {
          const img = new Image();
          img.draggable = false;
          img.src = r.photo;
          face.append(img);
        }
    }
    return r;
  }
  document.addEventListener(
    'error',
    (e) => {
      const face = e.target.parentElement;
      if (!face?.dataset.face) return;
      const p = catalog.get(face.dataset.face);
      if (p?.fallbacks?.length) {
        const tried = Number(e.target.dataset.fbIdx || 0);
        if (tried < p.fallbacks.length) {
          const nextUrl = p.fallbacks[tried];
          e.target.dataset.fbIdx = String(tried + 1);
          e.target.src = nextUrl;
          faces.set(p.key, nextUrl);
          return;
        }
      }
      e.target.remove();
      if (p && !faces.has(p.key)) info(p);
    },
    true,
  );
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries)
      if (e.isIntersecting) {
        watch.unobserve(e.target);
        if (!e.target.querySelector('img')) info(catalog.get(e.target.dataset.face));
      }
  });
  function observe(el) {
    el.querySelectorAll('.fh-face').forEach((f) => watch.observe(f));
  }
  const date = (s) => (s?.match(/^\d{4}-\d\d-\d\d$/) ? s.split('-').reverse().join('/') : '—');
  const country = (c) => names.get(c) || c;
  function show(p) {
    if (!p) return;
    const dlg = document.createElement('dialog');
    dlg.className = 'cup cp-dialog fh-profile';
    let userScrolled = false;
    function resetScrollTop() {
      dlg.scrollTop = 0;
      requestAnimationFrame(() => {
        if (!userScrolled) dlg.scrollTop = 0;
      });
    }
    function paint(x = {}) {
      const now = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
      const age =
        date(p.born) !== '—'
          ? +now.slice(0, 4) - Number(p.born.slice(0, 4)) - Number(now.slice(5) < p.born.slice(5))
          : null;
      const backup = !x.nt && !p.nt?.[0] && p.ntFallback;
      const career = x.club && x.nt ? x.club[1] + x.nt[1] + ' / ' + (x.club[0] + x.nt[0]) : '—';
      const wikiLink = x.wiki || p.wiki || '';
      const rows = [
        ['Ngày sinh', date(p.born) + (age ? ' · ' + age + ' tuổi' : '')],
        ['Chiều cao', metric(p, 'height', 'cm')],
        ['Cân nặng', metric(p, 'weight', 'kg')],
        ...(p.foot ? [['Thuận chân', p.foot]] : []),
        ...(p.ovr ? [['Đánh giá EA Sports FC', 'OVR ' + p.ovr]] : []),
        [p.icon ? 'CLB gần nhất' : 'CLB theo hồ sơ', p.club || '—'],
        ['Sự nghiệp · bàn / trận', career],
        [
          backup ? 'ĐTQG · hồ sơ quốc tế' : 'ĐTQG · bàn / trận',
          backup
            ? backup[1] + ' bàn / ' + backup[0] + ' trận'
            : x.nt
              ? x.nt[1] + ' bàn / ' + x.nt[0] + ' trận'
              : p.nt?.[0]
                ? p.nt[1] + ' bàn / ' + p.nt[0] + ' trận'
                : '—',
        ],
      ];
      dlg.innerHTML = `<div class="fh-portrait" tabindex="-1" autofocus>${photo(p)}<h2>${esc(p.name)}</h2><p>${esc(country(p.c))} · ${esc(p.role)}</p></div>
 ${rows.map(([k, v]) => `<div class="cp-stat">${k}<b>${esc(v)}</b></div>`).join('')}
 ${p.asOf ? `<small>Số đo thể hình đối chiếu từ cơ sở dữ liệu FIFA / EA Sports FC &amp; Wikidata.</small>` : ''}
 <small>${x.pending ? 'Đang đối chiếu thêm hồ sơ trực tuyến…' : 'Dữ liệu tổng hợp từ National Football Teams, EA Sports FC, Wikidata & Wikipedia.'}</small>
 <div class="fh-profile-links">
   ${uri(p) ? `<a href="${esc(uri(p))}" target="_blank" rel="noopener">National Football Teams ↗</a>` : ''}
   ${wikiLink ? `<a target="_blank" rel="noopener" href="${esc(wikiLink)}">Wikipedia ↗</a>` : ''}
 </div>`;
      if (!userScrolled) resetScrollTop();
    }
    dlg.tabIndex = -1;
    dlg.addEventListener('wheel', () => { userScrolled = true; }, { passive: true });
    dlg.addEventListener('touchmove', () => { userScrolled = true; }, { passive: true });
    paint({ pending: Boolean(p.id) });
    document.body.append(dlg);
    dlg.showModal();
    dlg.focus({ preventScroll: true });
    resetScrollTop();
    dlg.onclose = () => dlg.remove();
    dlg.onclick = (e) => {
      const a = dlg.getBoundingClientRect();
      if (
        e.target === dlg &&
        (e.clientX < a.left || e.clientX > a.right || e.clientY < a.top || e.clientY > a.bottom)
      )
        dlg.close();
    };
    info(p, true).then((x) => {
      if (dlg.open) paint(x);
    });
  }
  document.addEventListener(
    'click',
    (e) => {
      const b = e.target.closest('[data-bio],[data-card]');
      if (!b) return;
      e.stopPropagation();
      show(b.dataset.bio ? bio(b.dataset.bio) : catalog.get(b.dataset.card));
    },
    true,
  );
  const storage = 'fh.collection.1';
  const guest = window.FHGuest;
  const read = () =>
    guest?.read() ||
    JSON.parse(localStorage.getItem(storage) || 'null') || {
      points: 0,
      owned: {},
      awards: {},
      days: {},
      opened: 0,
      last: [],
    };
  function store(a) {
    localStorage.setItem(storage, JSON.stringify(a));
    window.dispatchEvent(new Event('wallet-change'));
  }
  const { credit, bonuses } = window.GuestRules;
  window.FHWallet = { read, store, credit, bonuses, login };
  function login() {
    if (guest) {
      const day = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
      if (guest.code && read().lastLogin !== day) guest.action('sync').catch(() => {});
      return;
    }
    const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
    const a = read();
    if (a.lastLogin >= day) return;
    a.streak = Date.parse(day) - Date.parse(a.lastLogin) === 86400000 ? (a.streak || 1) + 1 : 1;
    credit(a, bonuses[(a.streak - 1) % 7], 'Điểm danh · ngày ' + a.streak);
    a.lastLogin = day;
    store(a);
    document.getElementById('fhAlbum')?.refresh?.();
  }
  login();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) login();
  });
  function daily(day, n, answers) {
    if (guest) return guest.action('daily', { day, answers });
    const a = read();
    if (Object.hasOwn(a.days, day)) return 0;
    const points = n === 5 ? 30 : 5 * n;
    a.days[day] = points;
    credit(a, points, 'Thử thách ngày · ' + n + '/5');
    store(a);
    return points;
  }

  const { trios, tasks } = window.GuestRules.catalogRules(catalog, country, window.FC_HONOURS);

  function renderSlotRoster(slots, ownedMap, maxVisible = 12) {
    if (!Array.isArray(slots) || !slots.length) return '';
    // Sort so owned players appear first when pool is larger than maxVisible
    const entries = slots.map((slot) => {
      const ownedKey = slot.find((k) => ownedMap[k]);
      const displayKey = ownedKey || slot[0];
      return { p: catalog.get(displayKey), displayKey, found: Boolean(ownedKey) };
    }).filter((x) => x.p);
    const ordered = entries.length > maxVisible
      ? [...entries].sort((x, y) => Number(y.found) - Number(x.found))
      : entries;
    const shown = ordered.slice(0, maxVisible);
    const hiddenCount = ordered.length - shown.length;
    const isSquad = shown.length > 3;
    return `<div class="ms-roster ${isSquad ? 'ms-squad' : ''}">${shown
      .map(
        ({ p, displayKey, found }) =>
          `<button type="button" class="ms-icon ${found ? 'found' : ''}" data-card="${esc(displayKey)}" title="${esc(p.name + ' (' + country(p.c) + ')')}">${photo(p)}<span>${esc(p.name)}</span></button>`,
      )
      .join('')}${hiddenCount > 0 ? `<span class="ms-more-pill">+${hiddenCount} đề cử khác</span>` : ''}</div>`;
  }

  function milestones(a, msFilter = 'all', totsSeason = 'all') {
    const rows = tasks(a);
    const tile = ([id, title, n, target, bonus, meta]) => {
      const done = !!a.awards[id];
      const readyToClaim = !done && n >= target;
      const infoObj = meta && typeof meta === 'object' && !('GK' in meta) ? meta : { posCounts: meta };
      const slots = infoObj.slots;
      const g = infoObj.posCounts;
      const headTitle = infoObj.shortTitle ? `${infoObj.shortTitle}` : title;
      const extra = slots
        ? renderSlotRoster(slots, a.owned || {}, slots.length)
        : g
          ? `<div class="ms-roster">${Object.entries({ GK: 1, DF: 4, MF: 3, FW: 3 })
              .map(
                ([pos, lim]) =>
                  `<span class="${g[pos] >= lim ? 'found' : ''}">${pos} ${Math.min(g[pos], lim)}/${lim}</span>`,
              )
              .join('')}</div>`
          : '';
      return `<article id="ms-goal-${esc(id)}" class="ms-tile ${done ? 'earned' : readyToClaim ? 'claimable' : ''} ${slots?.length > 3 ? 'ms-tile-squad' : ''}">
        <header><div><strong>${esc(headTitle)}</strong>${infoObj.subtitle ? `<small class="ms-sub">${esc(infoObj.subtitle)}</small>` : ''}</div>${readyToClaim ? `<button type="button" class="ms-claim-btn" data-claim-ms="${esc(id)}">🎁 Nhận +${bonus} điểm</button>` : `<b>+${bonus} điểm</b>`}</header>
        ${extra}
        <footer><span>${done ? '✓ Đã nhận thưởng' : readyToClaim ? '🎉 Đủ điều kiện nhận thưởng!' : 'Tiến độ sưu tầm'}</span><strong>${Math.min(n, target)} / ${target}</strong></footer>
        <progress value="${Math.min(n, target)}" max="${target}"></progress>
      </article>`;
    };

    const byGroup = {
      champions: rows.filter((r) => r[5]?.group === 'champions'),
      toty: rows.filter((r) => r[5]?.group === 'toty'),
      tots: rows.filter((r) => r[5]?.group === 'tots' && (totsSeason === 'all' || r[5]?.season === totsSeason)),
      trios: rows.filter((r) => r[5]?.group === 'trios'),
      collection: rows.filter((r) => r[5]?.group === 'collection'),
      nations: rows.filter((r) => r[5]?.group === 'nations' || (r[5] && 'GK' in r[5])),
    };

    const available = rows.reduce((sum,[id,,n,need,points]) =>
      n >= need && !a.awards[id] ? sum + points : sum, 0);
    const totalEarned = rows.filter((r) => a.awards[r[0]]).length;
    const filterTabs = [
      ['all', `Tất cả (${rows.length})`],
      ['champions', `🏆 Vô Địch Giải Đấu (${byGroup.champions.length})`],
      ['toty', `🌟 TOTY (${byGroup.toty.length})`],
      ['tots', `🔥 TOTS Các Mùa (${rows.filter((r) => r[5]?.group === 'tots').length})`],
      ['trios', `⚡ Bộ Ba Icon (${byGroup.trios.length})`],
      ['collection', `📦 Bộ Sưu Tập & ĐTQG (${byGroup.collection.length + byGroup.nations.length})`],
    ];

    const sections = [
      ['champions', '🏆 Nhà Vô Địch World Cup 2026, Châu Lục & Cúp CLB', byGroup.champions, true],
      ['toty', '🌟 Đội Hình Của Năm — EA Sports FC TOTY (FC 26 · FC 25 · FC 24)', byGroup.toty, true],
      ['tots', '🔥 Đội Hình Của Mùa Giải — EA Sports FC TOTS Các Giải & Các Mùa', byGroup.tots, true],
      ['trios', '⚡ Bộ Ba & Tam Tấu Huyền Thoại (Icon)', byGroup.trios, false],
      ['collection', 'Tiến độ album', byGroup.collection, false],
      ['nations', '🏳 Đội Hình 4-3-3 Các Đội Tuyển Quốc Gia', byGroup.nations, false],
    ].filter(([key]) => msFilter === 'all' || msFilter === key || (msFilter === 'collection' && key === 'nations'));

    const totsFilterBar =
      msFilter === 'all' || msFilter === 'tots'
        ? `<div class="ms-season-pills">${[
            ['all', 'Tất cả mùa TOTS'],
            ['FC 26', 'Mùa EA FC 26'],
            ['FC 25', 'Mùa EA FC 25'],
            ['FC 24', 'Mùa EA FC 24'],
          ]
            .map(
              ([sv, sl]) =>
                `<button type="button" class="ms-pill ${totsSeason === sv ? 'on' : ''}" data-tots-season="${esc(sv)}">${esc(sl)}</button>`,
            )
            .join('')}</div>`
        : '';

    return (
      `<div class="ms-summary-head">
        <div>
          <h3>Đã nhận ${totalEarned} / ${rows.length} mốc thưởng đặc biệt</h3>
          <p>Nhận tất cả áp dụng cho mọi nhóm, kể cả các mốc đang ẩn theo bộ lọc.</p>
        </div>
        <button type="button" class="ms-claim-btn" id="ms-claim-all" ${available ? '' : 'disabled'}>Nhận tất cả${available ? ' · +' + available + ' điểm' : ''}</button>
      </div>
      <div class="cp-line ms-filter-bar">${filterTabs
        .map(([k, label]) => `<button type="button" class="${msFilter === k ? 'on' : ''}" data-ms-filter="${k}">${esc(label)}</button>`)
        .join('')}</div>` +
      sections
        .map(
          ([key, title, items, wide]) =>
            `<section class="ms-section">
              <div class="ms-sec-head"><h3>${title}</h3>${key === 'tots' ? totsFilterBar : ''}</div>
              <div class="ms-grid ${wide ? 'ms-grid-wide' : ''}">${items.map(tile).join('') || '<p class="ms-empty">Mở pack để bắt đầu ghép đội hình 4-3-3 các đội tuyển quốc gia.</p>'}</div>
            </section>`,
        )
        .join('')
    );
  }

  function openPack(a,request) {
    window.GuestRules.openPacks(a,request,[...roster.values()].map(p=>p.key),icons.map(p=>p.key),n=>Math.floor(Math.random()*n));
    const unlocked = [];
    for (const [id, title, count, need, bonus] of tasks(a))
      if (count >= need && !a.awards[id]) {
        unlocked.push(`Đạt mốc «${title}» (bấm Mốc thưởng để nhận +${bonus} điểm)`);
      }
    store(a);
    return unlocked;
  }
  function claimLocalMilestone(a, msId) {
    const row = tasks(a).find(([id]) => id === msId);
    if (!row) return null;
    const [id, title, count, need, bonus] = row;
    if (count < need || a.awards[id]) return null;
    credit(a, bonus, 'Mốc thưởng · ' + title);
    a.awards[id] = true;
    store(a);
    return { id, title, bonus };
  }
  function card(p, a) {
    return `<button class="fh-card ${p.icon ? 'fh-icon' : ''}" data-card="${p.key}"><header>${p.icon ? '★ ICON' : p.role} <span>${esc(p.c)}${a.owned[p.key]>1?` <span class="card-qty" aria-label="Có ${a.owned[p.key]} bản">x${a.owned[p.key]}</span>`:""}</span></header>
 ${photo(p)}<strong>${esc(p.name)}</strong>${p.icon?'<small>'+(window.GuestRules.isPlayingIcon(p.key)?'Còn thi đấu':'Đã giải nghệ')+'</small>':''}<small>${esc(country(p.c))} · ${p.role}</small>${p.club ? `<small>${esc(p.club)}</small>` : ''}
 <footer>${esc(measurements(p))}</footer></button>`;
  }
  function pointHistory(ledger = []) {
    const clock = new Intl.DateTimeFormat('vi-VN', {
      dateStyle: 'short',
      timeStyle: 'medium',
      timeZone: 'Asia/Ho_Chi_Minh',
    });
    return `<section class="point-history"><h3>Lịch sử điểm · ${ledger.length} giao dịch</h3>
      ${
        ledger
          .map(
            (x) => `<div class="point-entry">
        <div><strong>${esc(x.label)}</strong><small>${clock.format(x.time)}</small></div>
        <div><b class="${x.value < 0 ? 'spent' : 'earned'}">${x.value > 0 ? '+' : ''}${esc(x.value)} điểm</b>
        ${x.balance == null ? '' : `<small>Số dư ${esc(x.balance)} điểm</small>`}</div>
      </div>`,
          )
          .join('') || '<p>Chưa có giao dịch điểm.</p>'
      }</section>`;
  }
  function mount(root) {
    login();
    try {
      const d = JSON.parse(localStorage.getItem('fh_daily_quiz_v1') || 'null');
      const day = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
      if (!guest && d?.lastDay === day && Number.isInteger(d.todayScore)) daily(day, d.todayScore);
    } catch {}
    let view = new URLSearchParams(location.search).get('section') === 'history' ? 'history' : 'last',
      query = '',
      limit = 40,
      msFilter = 'all',
      totsSeason = 'all';
    let busy=false;
    function render(message = '', jumpToFirstUnclaimed = false) {
      const a = read(),
        owned = Object.keys(a.owned),
        allMilestoneRows = tasks(a),
        unclaimedRows = allMilestoneRows.filter(([id, , cnt, need]) => cnt >= need && !a.awards[id]),
        unclaimedCount = unclaimedRows.length;
      const spare=owned.filter(k=>a.owned[k]>1&&catalog.has(k)).sort((x,y)=>Number(x.startsWith('icon-'))-Number(y.startsWith('icon-'))||a.owned[y]-a.owned[x]);
      const duplicates=spare.reduce((n,k)=>n+a.owned[k]-1,0);
      root.innerHTML = `<div class="album-desk" role="region" aria-label="Album cầu thủ">
        <div class="album-profile"><h2>Album cầu thủ</h2>
        <div class="album-totals"><span><b>${a.points}</b> điểm</span><span><b>${owned.length}</b> cầu thủ</span><span><b>${duplicates}</b> thẻ trùng</span></div>
        <small>${a.opened} pack đã mở · Điểm danh +${bonuses[((a.streak || 1)-1)%7]} điểm</small>
        <div class="album-links"><button id="pack-quiz">Thử thách hôm nay</button>${guest&&!guest.signedIn?'<button data-recovery>Mã khôi phục</button>':''}</div>
        ${guest?.code?'<small>'+(guest.signedIn?'Mã người chơi ':'Mã khách ')+esc(guest.code)+'</small>':''}</div>
        <div class="album-shop">
        <button data-buy="1" id="pack-buy" ${a.points<10?'disabled':''}><span>Mở 1 pack <small>10 thẻ</small></span><b>10 điểm</b></button>
        <button data-buy="10" ${a.points<90?'disabled':''}><span>Mở 10 pack <small>100 thẻ · Tiết kiệm 10 điểm</small></span><b>90 điểm</b></button>
        <button id="trade-open"><span>Đổi thẻ trùng <small>${Math.min(30,duplicates)}/30</small></span><b>Nhận 1 pack</b></button>
        <details><summary>Tỷ lệ mở ICON</summary>Tháng 12/2026 · 5% cầu thủ còn thi đấu · 2,5% cầu thủ đã giải nghệ. Mỗi pack có tối đa một ICON. Từng pack được quay độc lập.</details>
        </div></div>
 <div role="status">${esc(message)}</div><div class="cp-line album-nav-tabs">${[
   ['last', 'Lần mở gần nhất'],
   ['all', 'Album'],
   ['goals', 'Mốc thưởng'],
   ['history', 'Lịch sử điểm'],
 ]
   .map(([v, t]) => {
     const badge = v === 'goals' && unclaimedCount >= 1
       ? `<span class="ms-corner-badge" title="Có ${unclaimedCount} mốc thưởng chưa nhận — bấm để nhảy tới nhận điểm">${unclaimedCount}</span>`
       : '';
     return `<button class="${v === view ? 'on' : ''}${badge ? ' has-ms-badge' : ''}" data-album="${v}">${t}${badge}</button>`;
   })
   .join('')}</div>
 ${
   view === 'history'
     ? pointHistory(a.ledger)
     : view === 'goals'
       ? milestones(a, msFilter, totsSeason)
       : `${view === 'all' ? '<label class="album-search">⌕ <input id="album-query" type="search" placeholder="Tìm cầu thủ, mã FIFA hoặc đội tuyển…" aria-label="Tìm trong album"><output id="album-count"></output></label>' : ''}<div id="pack-cards"></div>`
 }`;
      const draw = () => {
        const box = root.querySelector('#pack-cards');
        if (!box) return;
        const normalize = (s) =>
          s
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replaceAll('đ', 'd')
            .trim();
        const list = (view === 'last' ? [...new Set(a.last)] : owned)
          .map((k) => catalog.get(k))
          .filter(
            (p) =>
              p &&
              (view === 'last' ||
                normalize(p.name + ' ' + p.c + ' ' + country(p.c) + ' ' + (p.club || '')).includes(normalize(query))),
          );
        if (view === 'all') root.querySelector('#album-count').textContent = list.length + ' thẻ';
        box.innerHTML =
          `<div class="fh-cards">${
            list
              .slice(0, limit)
              .map((p) => card(p, a))
              .join('') || '<p>Chưa có thẻ phù hợp.</p>'
          }</div>` + (list.length > limit ? '<button id="pack-more">Xem thêm</button>' : '');
        observe(box);
        const more = box.querySelector('#pack-more');
        if (more)
          more.onclick = () => {
            limit += 40;
            draw();
          };
      };
      draw();
      if (view === 'goals') {
        observe(root);
        for (const fb of root.querySelectorAll('[data-ms-filter]')) {
          fb.onclick = () => {
            const y = window.scrollY;
            msFilter = fb.dataset.msFilter;
            render();
            requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
          };
        }
        for (const sb of root.querySelectorAll('[data-tots-season]')) {
          sb.onclick = () => {
            const y = window.scrollY;
            totsSeason = sb.dataset.totsSeason;
            render();
            requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
          };
        }
        const buttons = root.querySelectorAll('[data-claim-ms], #ms-claim-all');
        for (const cb of buttons) {
          cb.onclick = async (e) => {
            e.stopPropagation();
            if (busy) return;
            busy = true;
            buttons.forEach(btn => btn.disabled = true);
            let message;
            try {
              const id = cb.dataset.claimMs;
              if (id) {
                const res = guest ? await guest.action('claim', {id}) : claimLocalMilestone(read(), id);
                message = res ? `Đã nhận +${res.bonus} điểm từ mốc «${res.title}».` : 'Mốc này chưa thể nhận.';
              } else {
                const wallet = read();
                const res = guest ? await guest.action('claimAll') : window.GuestRules.claimAll(wallet, tasks(wallet));
                if (!guest) store(wallet);
                message = res.count ? `Đã nhận +${res.bonus} điểm từ ${res.count} mốc.` : 'Không còn mốc nào để nhận.';
              }
            } catch (err) {
              message = err.message || 'Không thể nhận thưởng.';
            } finally { busy = false; }
            render(message);
            guest?.notice(message);
          };
        }
        if (jumpToFirstUnclaimed && unclaimedRows.length) {
          requestAnimationFrame(() => root.querySelector('#ms-claim-all')?.scrollIntoView({behavior:'smooth',block:'center'}));
        }
      }
      root.querySelector('#pack-quiz').onclick = () => {
        document.querySelector('[data-gmode="classic"]').click();
        document
          .querySelector('#dailyQuizChallengeBox')
          .scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      async function buy(count,trade){
        if(busy)return;
        busy=true;
        root.querySelectorAll('[data-buy],#trade-open').forEach(b=>b.disabled=true);
        try{
          const request={count,trade};
          if(guest)await guest.action('pack',request);
          else openPack(read(),request);
          const last=read().last, rare=last.filter(k=>k.startsWith('icon-'));
          view='last';limit=last.length;query='';
          render((trade?'Đã đổi 30 thẻ trùng. ':'')+'Đã nhận '+last.length+' thẻ'+(rare.length?' · '+rare.length+' ICON':''));
          requestAnimationFrame(()=>{
            const grid=root.querySelector('#pack-cards .fh-cards');
            if(!grid||!grid.isConnected||view!=='last')return;
            grid.scrollIntoView({behavior:'instant',block:'start',inline:'nearest'});
            if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
            Array.from(grid.children).forEach((el,i)=>{
              const back = document.createElement('span');
              back.className = 'pack-back';
              back.setAttribute('aria-hidden','true');
              back.innerHTML = '<b>FH</b>FootballHeritage';
              el.append(back);
              el.classList.add('revealing');
              el.disabled = true;
              const turn = angle => ({transform:`perspective(780px) rotateY(${angle}deg)`});
              const hide = el.animate([turn(0),turn(90)],{delay:850+Math.min(i,12)*95,duration:260,easing:'ease-in',fill:'forwards'});
              hide.onfinish = () => {
                hide.cancel();
                back.remove();
                el.classList.remove('revealing');
                el.disabled = false;
                const show = el.animate([turn(-90),turn(0)],{duration:340,easing:'ease-out'});
                if(el.dataset.card?.startsWith('icon-')) show.onfinish = () =>
                  el.animate([{filter:'brightness(1)'},{filter:'brightness(1.5) drop-shadow(0 0 12px #edb94e)'},{filter:'brightness(1)'}],{duration:750});
              };
            });
          });
        }catch(err){render(err.message)}finally{busy=false}
      }
      root.querySelectorAll('[data-buy]').forEach(btn=>btn.onclick=()=>buy(Number(btn.dataset.buy)));
      root.querySelector('#trade-open').onclick=()=>{
        const dlg=document.createElement('dialog');
        dlg.className='album-trade';
        dlg.innerHTML=`<h2>Đổi thẻ trùng</h2><p>Chọn 30 bản trùng để nhận 10 thẻ mới. Album luôn giữ lại một bản mỗi cầu thủ.</p>
        <button id="trade-auto">Chọn nhanh thẻ thường</button> <button id="trade-reset">Bỏ chọn</button>
        <div class="trade-list">${spare.map((k,i)=>'<label><span>'+esc(catalog.get(k).name)+(k.startsWith('icon-')?' · ICON':'')+' · '+esc(catalog.get(k).c)+'</span><small>Có '+(a.owned[k]-1)+' bản trùng</small><input type="number" min="0" max="'+Math.min(30,a.owned[k]-1)+'" value="0"></label>').join('')||'Bạn chưa có thẻ trùng.'}</div>
        <footer><strong></strong><button id="trade-cancel">Hủy</button><button id="trade-ok">Đổi và mở pack</button></footer>`;
        document.body.append(dlg);
        dlg.onclose=()=>dlg.remove();
        const inputs=[...dlg.querySelectorAll('input')],ok=dlg.querySelector('#trade-ok');
        function update(){
          const total=inputs.reduce((n,input)=>n+Number(input.value),0);
          dlg.querySelector('strong').textContent=total+'/30';
          ok.disabled=total!==30||inputs.some(i=>!i.validity.valid);
        }
        dlg.oninput=update;
        dlg.querySelector('#trade-auto').onclick=()=>{
          let n=30;
          inputs.forEach((input,i)=>{input.value=spare[i].startsWith('icon-')?0:Math.min(n,Number(input.max));n-=Number(input.value)});
          update();
        };
        dlg.querySelector('#trade-reset').onclick=()=>{inputs.forEach(i=>i.value=0);update()};
        dlg.querySelector('#trade-cancel').onclick=()=>dlg.close();
        ok.onclick=()=>{update();if(ok.disabled)return;const trade=inputs.flatMap((input,i)=>Array(Number(input.value)).fill(spare[i]));dlg.close();buy(1,trade)};
        update();dlg.showModal();
      };
      for (const b of root.querySelectorAll('[data-album]'))
        b.onclick = () => {
          const nextTab = b.dataset.album;
          const prevY = window.scrollY;
          const albumTop = Math.max(0, Math.round(root.getBoundingClientRect().top + window.scrollY - 108));
          if (nextTab === 'goals' && unclaimedCount >= 1) {
            msFilter = 'all';
            totsSeason = 'all';
          }
          view = nextTab;
          query = '';
          limit = 40;
          render('', false);
          requestAnimationFrame(() => {
            const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            const targetY = prevY > albumTop ? albumTop : Math.min(prevY, maxScroll);
            window.scrollTo({ top: Math.max(0, targetY), behavior: 'instant' });
          });
        };
      const q = root.querySelector('#album-query');
      if (q)
        q.oninput = () => {
          query = q.value;
          draw();
        };
    }
    root.refresh = render;
    render();
  }
  window.Collection = { mount, daily, observe, face: (c, id) => photo(bio(tag(c, id))), tag };
})();
