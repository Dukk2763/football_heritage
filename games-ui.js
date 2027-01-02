// ============================================================================
// HERITAGE HUB PLUS — FOOTBALL HERITAGE
// 1. Thẻ "Hôm Nay Trong Lịch Sử" tự động nạp từ kho 366 ngày ngay đầu trang chủ
// 2. Hệ thống Đánh Dấu Yêu Thích (Bookmarks: Trận kinh điển · Huyền thoại · SVĐ)
// 3. Hồ Sơ Người Dùng, XP, Cấp Bậc & 12 Huy Hiệu Thành Tích (Profile & Badges)
// 4. Mini-Game: Đoán Cầu Thủ Qua Sự Nghiệp (Career Path — 5 lượt, Daily & Vô tận)
// ============================================================================
(function () {
  'use strict';

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().trim();

  // ==========================================================================
  // 1. BOOKMARKS STORE (localStorage: fh_bookmarks_v1)
  // ==========================================================================
  const LS_BM = 'fh_bookmarks_v1';
  const bmListeners = new Set();

  function loadBookmarks() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_BM) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (_) { return []; }
  }
  function saveBookmarks(list) {
    try {
      localStorage.setItem(LS_BM, JSON.stringify(list));
      window.FHGuest?.save?.(LS_BM);
    } catch (_) {}
    bmListeners.forEach((fn) => { try { fn(list); } catch (_) {} });
  }

  const FHBookmarks = {
    getAll: loadBookmarks,
    has(type, id) {
      return loadBookmarks().some((x) => x.type === type && x.id === id);
    },
    toggle(item) {
      if (!item || !item.type || !item.id) return false;
      const list = loadBookmarks();
      const idx = list.findIndex((x) => x.type === item.type && x.id === item.id);
      let saved = false;
      if (idx >= 0) {
        list.splice(idx, 1);
        saved = false;
      } else {
        list.unshift({
          type: item.type,
          id: item.id,
          title: item.title || item.id,
          sub: item.sub || '',
          ts: Date.now()
        });
        saved = true;
      }
      saveBookmarks(list);
      return saved;
    },
    remove(type, id) {
      const list = loadBookmarks().filter((x) => !(x.type === type && x.id === id));
      saveBookmarks(list);
    },
    subscribe(fn) { bmListeners.add(fn); }
  };
  window.FHBookmarks = FHBookmarks;

  // Bookmarks Modal
  let bmFilter = 'all';
  function ensureBookmarksModal() {
    let m = document.getElementById('fhBookmarksModal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'fhBookmarksModal';
    m.className = 'modal-backdrop hidden';
    m.innerHTML = `<div class="modal-panel lg-modal fh-bm-modal"><div id="fhBookmarksBody"></div></div>`;
    document.body.appendChild(m);
    const close = () => { m.classList.add('hidden'); document.body.style.overflow = ''; };
    m.addEventListener('click', (e) => { if (e.target === m) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !m.classList.contains('hidden')) close(); });
    return m;
  }

  function openBookmarkItem(item) {
    const m = document.getElementById('fhBookmarksModal');
    if (m) { m.classList.add('hidden'); document.body.style.overflow = ''; }
    if (item.type === 'match') {
      window.__kitRouter?.go('classic-matches', {});
      setTimeout(() => {
        const btn = document.querySelector(`[data-cm-pick="${CSS.escape(item.id)}"]`);
        if (btn) btn.click();
      }, 280);
    } else if (item.type === 'legend') {
      window.__kitRouter?.go('legends', { id: item.id });
    } else if (item.type === 'stadium') {
      if (typeof window.__openStadiumDetailById === 'function') {
        window.__openStadiumDetailById(item.id, { standalone: true });
      } else {
        window.__kitRouter?.go('stadiums', {});
      }
    }
  }

  function renderBookmarksModal() {
    const m = ensureBookmarksModal();
    const body = m.querySelector('#fhBookmarksBody');
    const all = FHBookmarks.getAll();
    const filtered = bmFilter === 'all' ? all : all.filter((x) => x.type === bmFilter);
    const typeLabel = { match: '⚽ Trận kinh điển', legend: '⭐ Huyền thoại', stadium: '🏟 Sân vận động' };
    body.innerHTML = `
      <div class="fh-bm-head">
        <div>
          <span class="eyebrow">LƯU TRỮ CÁ NHÂN</span>
          <h3>★ Mục Yêu Thích Đã Đánh Dấu (${all.length})</h3>
        </div>
        <button type="button" class="btn-ghost btn-xs" id="fhBmCloseBtn">✕ Đóng</button>
      </div>
      <div class="chip-row" style="margin:10px 0 14px;">
        ${[
          ['all', `Tất cả (${all.length})`],
          ['match', `Trận kinh điển (${all.filter((x) => x.type === 'match').length})`],
          ['legend', `Huyền thoại (${all.filter((x) => x.type === 'legend').length})`],
          ['stadium', `Sân vận động (${all.filter((x) => x.type === 'stadium').length})`]
        ].map(([k, lbl]) => `<button type="button" class="chip sm ${bmFilter === k ? 'active' : ''}" data-bm-filt="${k}">${esc(lbl)}</button>`).join('')}
      </div>
      ${filtered.length ? `
        <div class="fh-bm-list">
          ${filtered.map((it) => `
            <div class="fh-bm-item">
              <button type="button" class="fh-bm-open" data-bm-open-type="${esc(it.type)}" data-bm-open-id="${esc(it.id)}">
                <span class="fh-bm-tag">${typeLabel[it.type] || '★ Mục đã lưu'}</span>
                <strong>${esc(it.title)}</strong>
                ${it.sub ? `<small>${esc(it.sub)}</small>` : ''}
              </button>
              <button type="button" class="btn-ghost btn-xs fh-bm-del" title="Bỏ lưu" data-bm-del-type="${esc(it.type)}" data-bm-del-id="${esc(it.id)}">✕</button>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="fh-bm-empty">
          <p>Chưa có mục nào trong danh sách này.</p>
          <small>Bấm nút <strong>☆ Lưu</strong> trên bất kỳ <em>Trận Cầu Kinh Điển</em>, <em>Huyền Thoại</em> hoặc <em>Sân Vận Động</em> nào để đánh dấu xem lại nhanh!</small>
        </div>
      `}
    `;
    body.querySelector('#fhBmCloseBtn')?.addEventListener('click', () => {
      m.classList.add('hidden');
      document.body.style.overflow = '';
    });
    body.querySelectorAll('[data-bm-filt]').forEach((b) => b.addEventListener('click', () => {
      bmFilter = b.dataset.bmFilt;
      renderBookmarksModal();
    }));
    body.querySelectorAll('[data-bm-open-id]').forEach((b) => b.addEventListener('click', () => {
      const it = all.find((x) => x.type === b.dataset.bmOpenType && x.id === b.dataset.bmOpenId);
      if (it) openBookmarkItem(it);
    }));
    body.querySelectorAll('[data-bm-del-id]').forEach((b) => b.addEventListener('click', () => {
      FHBookmarks.remove(b.dataset.bmDelType, b.dataset.bmDelId);
      renderBookmarksModal();
    }));
  }

  window.__openBookmarksModal = () => {
    const m = ensureBookmarksModal();
    renderBookmarksModal();
    m.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  function injectHeaderBookmarkBtn() {
    const utilRow = document.querySelector('.util-btn[data-view="community"]')?.parentElement;
    if (!utilRow || document.getElementById('fhHeaderBookmarksBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'fhHeaderBookmarksBtn';
    btn.className = 'nav-btn util-btn';
    btn.addEventListener('click', () => window.__openBookmarksModal());
    const updateLabel = () => {
      const n = FHBookmarks.getAll().length;
      btn.innerHTML = `★ Yêu Thích${n ? ` <span class="fh-bm-count">${n}</span>` : ''}`;
    };
    updateLabel();
    FHBookmarks.subscribe(updateLabel);
    utilRow.appendChild(btn);
  }

  // Auto-inject Bookmark buttons onto Classic Matches, Legends, and Stadiums
  function makeBookmarkBtn(type, id, title, sub) {
    const saved = FHBookmarks.has(type, id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `fh-bm-pin ${saved ? 'is-saved' : ''}`;
    btn.dataset.fhBmType = type;
    btn.dataset.fhBmId = id;
    btn.dataset.fhBmTitle = title;
    btn.dataset.fhBmSub = sub || '';
    btn.innerHTML = saved ? '★ Đã lưu' : '☆ Lưu';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      const nowSaved = FHBookmarks.toggle({ type, id, title, sub });
      btn.classList.toggle('is-saved', nowSaved);
      btn.innerHTML = nowSaved ? '★ Đã lưu' : '☆ Lưu';
    });
    return btn;
  }

  function syncInjectedBookmarkButtons() {
    // 1. Classic Matches: active scoreboard + compact star button on every match card
    const activePick = document.querySelector('#classicMatchesApp .cm-sel-card.active');
    const sbCenter = document.querySelector('#classicMatchesApp .cm-sb-center');
    if (activePick && sbCenter) {
      const mid = activePick.dataset.cmPick;
      const existing = sbCenter.querySelector('.fh-bm-pin');
      if (!existing || existing.dataset.fhBmId !== mid) {
        if (existing) existing.remove();
        const mObj = (window.CLASSIC_MATCHES_DATA || []).find((x) => x.id === mid);
        if (mObj) {
          const btn = makeBookmarkBtn('match', mObj.id, mObj.title, `${mObj.competition} · ${mObj.date}`);
          btn.style.marginTop = '6px';
          sbCenter.appendChild(btn);
        }
      }
    }
    document.querySelectorAll('#classicMatchesApp .cm-sel-card[data-cm-pick]').forEach((card) => {
      if (card.querySelector('.fh-bm-pin')) return;
      const mid = card.dataset.cmPick;
      const mObj = (window.CLASSIC_MATCHES_DATA || []).find((x) => x.id === mid);
      if (!mObj) return;
      const top = card.querySelector('.cm-sel-top');
      if (top) {
        const btn = makeBookmarkBtn('match', mObj.id, mObj.title, `${mObj.competition} · ${mObj.date}`);
        btn.style.padding = '1px 7px';
        btn.style.fontSize = '0.68rem';
        top.appendChild(btn);
      }
    });
    // 2. Stadium cards
    document.querySelectorAll('#stadiumsApp .std-card[data-open-std-enc]').forEach((card) => {
      if (card.querySelector('.fh-bm-pin')) return;
      const sid = card.dataset.openStdEnc;
      const sObj = (window.STADIUMS_DATA || []).find((x) => x.id === sid);
      if (!sObj) return;
      const loc = card.querySelector('.std-card-loc');
      if (loc) {
        const btn = makeBookmarkBtn('stadium', sObj.id, sObj.name, `${sObj.city || ''} · ${sObj.capacity ? sObj.capacity.toLocaleString('vi-VN') + ' chỗ' : ''}`);
        btn.style.marginLeft = 'auto';
        loc.appendChild(btn);
      }
    });
    // 3. Legend cards (data-open-legend)
    document.querySelectorAll('#view-legends .lg-card[data-open-legend]').forEach((card) => {
      if (card.querySelector('.fh-bm-pin')) return;
      const lid = card.dataset.openLegend;
      const lObj = (window.LEGENDS_DATA || []).find((x) => x.id === lid);
      if (!lObj) return;
      const top = card.querySelector('.lg-card-top');
      if (top) {
        const btn = makeBookmarkBtn('legend', lObj.id, lObj.name, `${lObj.countryVi || lObj.countryCode || ''} · ${lObj.posVi || lObj.pos || ''}`);
        btn.style.marginLeft = 'auto';
        top.appendChild(btn);
      }
    });
  }

  // ==========================================================================
  // 2. THẺ "HÔM NAY TRONG LỊCH SỬ" NGAY ĐẦU TRANG CHỦ (TỪ KHO 366 NGÀY)
  // ==========================================================================
  let homeOtdIdx = 0;
  function renderHomeOtdBanner() {
    const box = document.getElementById('onThisDayBox');
    if (!box) return;
    const data = window.ON_THIS_DAY_DATA;
    if (!data) return;

    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const key = `${mm}-${dd}`;
    const events = Array.isArray(data[key]) ? data[key] : [];
    if (!events.length) return;

    const safeIdx = ((homeOtdIdx % events.length) + events.length) % events.length;
    const ev = events[safeIdx];
    const catBadge = {
      vietnam: '🇻🇳 Bóng đá Việt Nam',
      matches: '⚽ Trận đấu lịch sử',
      birthdays: '🎂 Sinh nhật huyền thoại',
      clubs: '🏛 Ngày thành lập CLB',
      records: '🏆 Kỷ lục & Danh hiệu'
    }[ev.category] || '📅 Lịch sử bóng đá';

    const md = ev.matchDetail;
    const scorePill = md && md.hn && md.an ? `<span class="fh-otd-score">${esc(md.hn)} <strong>${esc(md.hs)}–${esc(md.as)}</strong> ${esc(md.an)}</span>` : '';

    let host = document.getElementById('fhHomeOtd366');
    if (!host) {
      host = document.createElement('div');
      host.id = 'fhHomeOtd366';
      host.className = 'fh-home-otd-card';
      box.prepend(host);
    }

    const thumbHtml = ev.clubLogo
      ? `<img class="fh-otd-thumb" src="${esc(ev.clubLogo)}" alt="" loading="lazy" onerror="this.style.display='none'" />`
      : ev.countryCode
        ? `<img class="fh-otd-flag" src="assets/nations/flags/${esc(ev.countryCode)}.webp" alt="" loading="lazy" onerror="this.style.display='none'" />`
        : '';

    host.innerHTML = `
      <div class="fh-home-otd-top">
        <div class="fh-home-otd-eyebrow">
          <span class="fh-otd-pill">📅 HÔM NAY TRONG LỊCH SỬ · ${dd}/${mm}</span>
          <span class="fh-otd-cat">${catBadge} · Năm ${esc(ev.year)}</span>
        </div>
        <div class="fh-home-otd-nav">
          <div class="fh-otd-pager">
            <button type="button" class="btn-ghost btn-xs" id="fhOtdPrev" aria-label="Sự kiện trước">‹</button>
            <span class="fh-otd-counter">${safeIdx + 1}/${events.length}</span>
            <button type="button" class="btn-ghost btn-xs" id="fhOtdNext" aria-label="Sự kiện tiếp">›</button>
          </div>
          <button type="button" class="btn-gold btn-xs" id="fhOtdOpenAll">Khám phá 366 ngày →</button>
        </div>
      </div>
      <div class="fh-home-otd-body">
        <div class="fh-home-otd-copy">
          <div class="fh-home-otd-title-row">
            ${thumbHtml}
            <h4>${esc(ev.title)}</h4>
          </div>
          <p>${esc(ev.desc)}</p>
          ${scorePill}
        </div>
      </div>
    `;

    host.querySelector('#fhOtdPrev')?.addEventListener('click', () => { homeOtdIdx = safeIdx - 1; renderHomeOtdBanner(); });
    host.querySelector('#fhOtdNext')?.addEventListener('click', () => { homeOtdIdx = safeIdx + 1; renderHomeOtdBanner(); });
    host.querySelector('#fhOtdOpenAll')?.addEventListener('click', () => {
      window.__kitRouter?.go('on-this-day', {});
    });
  }

  function scheduleHomeOtdLoad() {
    const run = () => {
      if (window.ON_THIS_DAY_DATA) { renderHomeOtdBanner(); return; }
      if (typeof window.loadFeature === 'function' && document.getElementById('encPlusData')) {
        window.loadFeature('encPlusData').then(() => renderHomeOtdBanner()).catch(() => {});
      }
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 2200 });
    } else {
      setTimeout(run, 1200);
    }
  }

  // ==========================================================================
  // 3. MINI-GAME: ĐOÁN CẦU THỦ QUA SỰ NGHIỆP (CAREER PATH — 5 LƯỢT)
  // ==========================================================================
  const LS_CP = 'fh_career_path_stats_v1';
  const CP_DAILY_RESET_TOKEN = '2026-12-23-r2';
  function loadCpStats() {
    let st;
    try { st = JSON.parse(localStorage.getItem(LS_CP)) || { played: 0, won: 0, streak: 0, best: 0, score: 0, dailyDone: '' }; }
    catch (_) { st = { played: 0, won: 0, streak: 0, best: 0, score: 0, dailyDone: '' }; }
    if (st.resetToken !== CP_DAILY_RESET_TOKEN) {
      if (st.dailyDone === '2026-12-23') st.dailyDone = '';
      if (st.dailyRewardDate === '2026-12-23') st.dailyRewardDate = '';
      if (st.dailyState && (st.dailyState.date === '2026-12-23' || st.dailyState.day === '2026-12-23')) delete st.dailyState;
      st.resetToken = CP_DAILY_RESET_TOKEN;
      try { localStorage.setItem(LS_CP, JSON.stringify(st)); } catch (_) {}
    }
    return st;
  }
  function saveCpStats(s) {
    try { localStorage.setItem(LS_CP, JSON.stringify(s)); window.FHGuest?.save?.(LS_CP); } catch (_) {}
  }

  const BASE_CAREER_POOL = [
    { name: 'Lionel Messi', aliases: ['messi', 'leo messi'], nat: 'Argentina 🇦🇷', pos: 'Tiền đạo cánh / Số 10', hint: '8 Quả Bóng Vàng · Vô địch World Cup 2022', clubs: [['FC Barcelona', '2004–2021'], ['Paris Saint-Germain', '2021–2023'], ['Inter Miami', '2023–nay']] },
    { name: 'Cristiano Ronaldo', aliases: ['ronaldo', 'cr7', 'cristiano'], nat: 'Bồ Đào Nha 🇵🇹', pos: 'Tiền đạo', hint: '5 Quả Bóng Vàng · Vua phá lưới C1 mọi thời đại', clubs: [['Sporting CP', '2002–2003'], ['Manchester United', '2003–2009'], ['Real Madrid', '2009–2018'], ['Juventus', '2018–2021'], ['Manchester United', '2021–2022'], ['Al-Nassr', '2023–nay']] },
    { name: 'Zlatan Ibrahimović', aliases: ['zlatan', 'ibrahimovic', 'ibra'], nat: 'Thụy Điển 🇸🇪', pos: 'Trung phong', hint: 'Chủ nhân giải Puskás 2013 · Vô địch tại 4 giải lớn châu Âu', clubs: [['Malmö FF', '1999–2001'], ['Ajax', '2001–2004'], ['Juventus', '2004–2006'], ['Inter Milan', '2006–2009'], ['FC Barcelona', '2009–2010'], ['AC Milan', '2010–2012'], ['PSG', '2012–2016'], ['Man Utd', '2016–2018'], ['AC Milan', '2020–2023']] },
    { name: 'Ronaldo Nazário', aliases: ['ronaldo r9', 'r9', 'ronaldo beo', 'ronaldo brazil'], nat: 'Brazil 🇧🇷', pos: 'Trung phong', hint: 'Người ngoài hành tinh · 2 World Cup & 2 Quả Bóng Vàng', clubs: [['Cruzeiro', '1993–1994'], ['PSV Eindhoven', '1994–1996'], ['FC Barcelona', '1996–1997'], ['Inter Milan', '1997–2002'], ['Real Madrid', '2002–2007'], ['AC Milan', '2007–2008'], ['Corinthians', '2009–2011']] },
    { name: 'Ronaldinho', aliases: ['ronaldinho gaucho', 'ro vau'], nat: 'Brazil 🇧🇷', pos: 'Tiền vệ công', hint: 'Ảo thuật gia sân cỏ · Quả Bóng Vàng 2005', clubs: [['Grêmio', '1998–2001'], ['Paris Saint-Germain', '2001–2003'], ['FC Barcelona', '2003–2008'], ['AC Milan', '2008–2011'], ['Flamengo', '2011–2012'], ['Atlético Mineiro', '2012–2014']] },
    { name: 'David Beckham', aliases: ['beckham', 'becks'], nat: 'Anh 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Tiền vệ phải', hint: 'Chuyên gia đá phạt & tạt bóng số 7 huyền thoại', clubs: [['Manchester United', '1992–2003'], ['Real Madrid', '2003–2007'], ['LA Galaxy', '2007–2012'], ['AC Milan (mượn)', '2009, 2010'], ['Paris Saint-Germain', '2013']] },
    { name: 'Thierry Henry', aliases: ['henry', 'titi'], nat: 'Pháp 🇫🇷', pos: 'Tiền đạo', hint: 'Đứa con của thần gió · Huyền thoại The Invincibles', clubs: [['AS Monaco', '1994–1999'], ['Juventus', '1999'], ['Arsenal', '1999–2007'], ['FC Barcelona', '2007–2010'], ['New York Red Bulls', '2010–2014']] },
    { name: 'Zinédine Zidane', aliases: ['zidane', 'zizou'], nat: 'Pháp 🇫🇷', pos: 'Tiền vệ công', hint: 'Quả Bóng Vàng 1998 · Cú vô-lê thiên thần 2002', clubs: [['AS Cannes', '1989–1992'], ['Girondins Bordeaux', '1992–1996'], ['Juventus', '1996–2001'], ['Real Madrid', '2001–2006']] },
    { name: 'Kaká', aliases: ['kaka', 'ricardo kaka'], nat: 'Brazil 🇧🇷', pos: 'Tiền vệ công', hint: 'Thiên thần sân cỏ · Quả Bóng Vàng 2007', clubs: [['São Paulo', '2001–2003'], ['AC Milan', '2003–2009'], ['Real Madrid', '2009–2013'], ['AC Milan', '2013–2014'], ['Orlando City', '2014–2017']] },
    { name: 'Luka Modrić', aliases: ['modric'], nat: 'Croatia 🇭🇷', pos: 'Tiền vệ trung tâm', hint: 'Quả Bóng Vàng 2018 · 6 lần vô địch Champions League', clubs: [['Dinamo Zagreb', '2003–2008'], ['Tottenham Hotspur', '2008–2012'], ['Real Madrid', '2012–2025'], ['AC Milan', '2025–nay']] },
    { name: 'Toni Kroos', aliases: ['kroos'], nat: 'Đức 🇩🇪', pos: 'Tiền vệ trung tâm', hint: 'Nhà vô địch World Cup 2014 · 6 Cúp C1 châu Âu', clubs: [['Bayern Munich', '2007–2014'], ['Bayer Leverkusen (mượn)', '2009–2010'], ['Real Madrid', '2014–2024']] },
    { name: 'Andrés Iniesta', aliases: ['iniesta'], nat: 'Tây Ban Nha 🇪🇸', pos: 'Tiền vệ trung tâm', hint: 'Ghi bàn phút 116 Chung kết World Cup 2010', clubs: [['FC Barcelona', '2002–2018'], ['Vissel Kobe', '2018–2023'], ['Emirates Club', '2023–2024']] },
    { name: 'Andrea Pirlo', aliases: ['pirlo'], nat: 'Ý 🇮🇹', pos: 'Tiền vệ kiến thiết lùi sâu', hint: 'Kiến trúc sư từng khoác áo cả 3 ông lớn nước Ý', clubs: [['Brescia', '1995–1998'], ['Inter Milan', '1998–2001'], ['AC Milan', '2001–2011'], ['Juventus', '2011–2015'], ['New York City FC', '2015–2017']] },
    { name: 'Gianluigi Buffon', aliases: ['buffon', 'gigi buffon'], nat: 'Ý 🇮🇹', pos: 'Thủ môn', hint: 'Thủ môn vĩ đại nhất lịch sử Serie A · Vô địch WC 2006', clubs: [['Parma', '1995–2001'], ['Juventus', '2001–2018'], ['Paris Saint-Germain', '2018–2019'], ['Juventus', '2019–2021'], ['Parma', '2021–2023']] },
    { name: 'Kylian Mbappé', aliases: ['mbappe'], nat: 'Pháp 🇫🇷', pos: 'Tiền đạo', hint: 'Hat-trick Chung kết World Cup 2022 · Tốc độ tia chớp', clubs: [['AS Monaco', '2015–2017'], ['Paris Saint-Germain', '2017–2024'], ['Real Madrid', '2024–nay']] },
    { name: 'Erling Haaland', aliases: ['haaland'], nat: 'Na Uy 🇳🇴', pos: 'Trung phong', hint: 'Kỷ lục 36 bàn trong 1 mùa Ngoại Hạng Anh', clubs: [['Molde FK', '2017–2019'], ['Red Bull Salzburg', '2019–2020'], ['Borussia Dortmund', '2020–2022'], ['Manchester City', '2022–nay']] },
    { name: 'Neymar Jr', aliases: ['neymar'], nat: 'Brazil 🇧🇷', pos: 'Tiền đạo cánh', hint: 'Bản hợp đồng kỷ lục thế giới €222 triệu', clubs: [['Santos', '2009–2013'], ['FC Barcelona', '2013–2017'], ['Paris Saint-Germain', '2017–2023'], ['Al-Hilal', '2023–2025'], ['Santos', '2025–nay']] },
    { name: 'Robert Lewandowski', aliases: ['lewandowski', 'lewy'], nat: 'Ba Lan 🇵🇱', pos: 'Trung phong', hint: 'Ghi 5 bàn trong 9 phút tại Bundesliga', clubs: [['Lech Poznań', '2008–2010'], ['Borussia Dortmund', '2010–2014'], ['Bayern Munich', '2014–2022'], ['FC Barcelona', '2022–nay']] },
    { name: 'Luis Suárez', aliases: ['suarez', 'el pistolero'], nat: 'Uruguay 🇺🇾', pos: 'Trung phong', hint: '2 Chiếc Giày Vàng châu Âu · Bộ ba MSN huyền thoại', clubs: [['Nacional', '2005–2006'], ['Groningen', '2006–2007'], ['Ajax', '2007–2011'], ['Liverpool', '2011–2014'], ['FC Barcelona', '2014–2020'], ['Atlético Madrid', '2020–2022'], ['Inter Miami', '2024–nay']] },
    { name: 'Karim Benzema', aliases: ['benzema', 'kb9'], nat: 'Pháp 🇫🇷', pos: 'Trung phong', hint: 'Quả Bóng Vàng 2022 · 5 lần vô địch Champions League', clubs: [['Olympique Lyonnais', '2005–2009'], ['Real Madrid', '2009–2023'], ['Al-Ittihad', '2023–nay']] },
    { name: 'Mohamed Salah', aliases: ['salah', 'mo salah'], nat: 'Ai Cập 🇪🇬', pos: 'Tiền đạo cánh phải', hint: 'Vị Vua Ai Cập tại Anfield · 3+ Chiếc Giày Vàng NHA', clubs: [['FC Basel', '2012–2014'], ['Chelsea', '2014–2016'], ['Fiorentina (mượn)', '2015'], ['AS Roma', '2015–2017'], ['Liverpool', '2017–nay']] },
    { name: 'Kevin De Bruyne', aliases: ['de bruyne', 'kdb'], nat: 'Bỉ 🇧🇪', pos: 'Tiền vệ công', hint: 'Vua kiến tạo Ngoại Hạng Anh · Nhạc trưởng Man City', clubs: [['Genk', '2008–2012'], ['Chelsea', '2012–2014'], ['Werder Bremen (mượn)', '2012–2013'], ['VfL Wolfsburg', '2014–2015'], ['Manchester City', '2015–2025']] },
    { name: 'Wayne Rooney', aliases: ['rooney', 'wazza'], nat: 'Anh 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Tiền đạo', hint: 'Chân sút số 1 lịch sử Manchester United (253 bàn)', clubs: [['Everton', '2002–2004'], ['Manchester United', '2004–2017'], ['Everton', '2017–2018'], ['D.C. United', '2018–2019'], ['Derby County', '2020–2021']] },
    { name: 'Didier Drogba', aliases: ['drogba'], nat: 'Bờ Biển Ngà 🇨🇮', pos: 'Trung phong', hint: 'Voi rừng · Người hùng Chung kết C1 2012 tại Munich', clubs: [['Guingamp', '2002–2003'], ['Marseille', '2003–2004'], ['Chelsea', '2004–2012'], ['Shanghai Shenhua', '2012'], ['Galatasaray', '2013–2014'], ['Chelsea', '2014–2015']] },
    { name: 'Eden Hazard', aliases: ['hazard'], nat: 'Bỉ 🇧🇪', pos: 'Tiền đạo cánh trái', hint: 'Ảo thuật gia số 10 Stamford Bridge', clubs: [['Lille OSC', '2007–2012'], ['Chelsea', '2012–2019'], ['Real Madrid', '2019–2023']] },
    { name: 'Gareth Bale', aliases: ['bale'], nat: 'Xứ Wales 🏴󠁧󠁢󠁷󠁬󠁳󠁿', pos: 'Tiền đạo cánh phải', hint: 'Cú xe đạp chổng ngược Chung kết C1 2018', clubs: [['Southampton', '2006–2007'], ['Tottenham Hotspur', '2007–2013'], ['Real Madrid', '2013–2022'], ['Tottenham (mượn)', '2020–2021'], ['LAFC', '2022–2023']] },
    { name: 'Harry Kane', aliases: ['kane'], nat: 'Anh 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Trung phong', hint: 'Chân sút số 1 lịch sử Tuyển Anh & Tottenham', clubs: [['Tottenham Hotspur', '2011–2023'], ['Leicester City (mượn)', '2013'], ['Bayern Munich', '2023–nay']] },
    { name: 'Son Heung-min', aliases: ['son', 'sonny'], nat: 'Hàn Quốc 🇰🇷', pos: 'Tiền đạo cánh trái', hint: 'Chủ nhân Puskás 2020 & Vua phá lưới NHA châu Á đầu tiên', clubs: [['Hamburger SV', '2010–2013'], ['Bayer Leverkusen', '2013–2015'], ['Tottenham Hotspur', '2015–2025']] },
    { name: 'Park Ji-sung', aliases: ['park ji sung'], nat: 'Hàn Quốc 🇰🇷', pos: 'Tiền vệ', hint: '"Ba lá phổi" châu Á đầu tiên vô địch Champions League', clubs: [['Kyoto Purple Sanga', '2000–2003'], ['PSV Eindhoven', '2003–2005'], ['Manchester United', '2005–2012'], ['QPR', '2012–2014']] },
    { name: 'Virgil van Dijk', aliases: ['van dijk', 'vvd'], nat: 'Hà Lan 🇳🇱', pos: 'Trung vệ', hint: 'Á quân Quả Bóng Vàng 2019 · Thủ quân Liverpool', clubs: [['Groningen', '2011–2013'], ['Celtic', '2013–2015'], ['Southampton', '2015–2018'], ['Liverpool', '2018–nay']] },
    { name: 'Sergio Ramos', aliases: ['ramos'], nat: 'Tây Ban Nha 🇪🇸', pos: 'Trung vệ', hint: 'Cú đánh đầu 92:48 mở ra La Décima', clubs: [['Sevilla', '2004–2005'], ['Real Madrid', '2005–2021'], ['Paris Saint-Germain', '2021–2023'], ['Sevilla', '2023–2024'], ['Monterrey', '2025–nay']] },
    { name: 'Ángel Di María', aliases: ['di maria'], nat: 'Argentina 🇦🇷', pos: 'Tiền vệ cánh', hint: 'Ghi bàn ở cả Chung kết Olympic, Copa 2021 & World Cup 2022', clubs: [['Rosario Central', '2005–2007'], ['Benfica', '2007–2010'], ['Real Madrid', '2010–2014'], ['Man Utd', '2014–2015'], ['PSG', '2015–2022'], ['Juventus', '2022–2023'], ['Benfica', '2023–2025']] },
    { name: 'Samuel Eto\'o', aliases: ['etoo', 'eto o'], nat: 'Cameroon 🇨🇲', pos: 'Trung phong', hint: 'Cầu thủ duy nhất giành 2 Cú Ăn Ba liên tiếp với 2 CLB khác nhau', clubs: [['Real Madrid', '1997–2000'], ['Mallorca', '2000–2004'], ['FC Barcelona', '2004–2009'], ['Inter Milan', '2009–2011'], ['Anzhi', '2011–2013'], ['Chelsea', '2013–2014']] },
    { name: 'Mesut Özil', aliases: ['ozil'], nat: 'Đức 🇩🇪', pos: 'Tiền vệ công', hint: 'Vua kiến tạo World Cup 2014 & số 10 tài hoa', clubs: [['Schalke 04', '2006–2008'], ['Werder Bremen', '2008–2010'], ['Real Madrid', '2010–2013'], ['Arsenal', '2013–2021'], ['Fenerbahçe', '2021–2022']] },
    { name: 'Sergio Agüero', aliases: ['aguero', 'kun aguero'], nat: 'Argentina 🇦🇷', pos: 'Trung phong', hint: 'Khoảnh khắc 93:20 lịch sử Ngoại Hạng Anh', clubs: [['Independiente', '2003–2006'], ['Atlético Madrid', '2006–2011'], ['Manchester City', '2011–2021'], ['FC Barcelona', '2021']] },
    { name: 'Carlos Tévez', aliases: ['tevez'], nat: 'Argentina 🇦🇷', pos: 'Tiền đạo', hint: 'Từng vô địch Ngoại Hạng Anh cùng cả Man Utd lẫn Man City', clubs: [['Boca Juniors', '2001–2004'], ['Corinthians', '2005–2006'], ['West Ham', '2006–2007'], ['Man Utd', '2007–2009'], ['Man City', '2009–2013'], ['Juventus', '2013–2015'], ['Boca Juniors', '2015–2021']] },
    { name: 'Jude Bellingham', aliases: ['bellingham'], nat: 'Anh 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Tiền vệ', hint: 'Cậu Bé Vàng 2023 · Số 5 bùng nổ tại Bernabéu', clubs: [['Birmingham City', '2019–2020'], ['Borussia Dortmund', '2020–2023'], ['Real Madrid', '2023–nay']] },
    { name: 'Antoine Griezmann', aliases: ['griezmann'], nat: 'Pháp 🇫🇷', pos: 'Tiền đạo / Hộ công', hint: 'Chân sút vĩ đại nhất lịch sử Atlético Madrid · Vô địch WC 2018', clubs: [['Real Sociedad', '2009–2014'], ['Atlético Madrid', '2014–2019'], ['FC Barcelona', '2019–2021'], ['Atlético Madrid', '2021–nay']] },
    { name: 'Nguyễn Quang Hải', aliases: ['quang hai'], nat: 'Việt Nam 🇻🇳', pos: 'Tiền vệ công', hint: 'Chủ nhân "Cầu vồng trong tuyết" Thường Châu & QBV Việt Nam 2018', clubs: [['CLB Hà Nội', '2016–2022'], ['Pau FC (Pháp)', '2022–2023'], ['Công An Hà Nội', '2023–nay']] },
    { name: 'Lê Công Vinh', aliases: ['cong vinh', 'cv9'], nat: 'Việt Nam 🇻🇳', pos: 'Tiền đạo', hint: 'Cú đánh đầu ngược phút 90+4 Mỹ Đình · 3 QBV Việt Nam', clubs: [['Sông Lam Nghệ An', '2004–2008'], ['Hà Nội T&T', '2008–2011'], ['Leixões (Bồ Đào Nha)', '2009'], ['Consadole Sapporo (Nhật)', '2013'], ['Becamex Bình Dương', '2015–2016']] },
    { name: 'Nguyễn Công Phượng', aliases: ['cong phuong'], nat: 'Việt Nam 🇻🇳', pos: 'Tiền đạo', hint: 'Số 10 kỹ thuật từng xuất ngoại sang Nhật Bản, Hàn Quốc & Bỉ', clubs: [['Hoàng Anh Gia Lai', '2015–2022'], ['Mito HollyHock (mượn)', '2016'], ['Incheon United (mượn)', '2019'], ['Sint-Truidense (mượn)', '2019'], ['Yokohama FC', '2023–2024'], ['Bình Phước', '2024–nay']] },
    { name: 'Nguyễn Xuân Son', aliases: ['xuan son', 'rafaelson'], nat: 'Việt Nam 🇻🇳', pos: 'Trung phong', hint: 'Vua phá lưới & Cầu thủ xuất sắc nhất ASEAN Cup 2024', clubs: [['Vitória (Brazil)', '2015–2018'], ['Vegalta Sendai (Nhật)', '2018'], ['Næstved (Đan Mạch)', '2019'], ['Nam Định', '2020'], ['SHB Đà Nẵng', '2021'], ['Bình Định', '2022–2023'], ['Thép Xanh Nam Định', '2023–nay']] },
    { name: 'Đoàn Văn Hậu', aliases: ['van hau'], nat: 'Việt Nam 🇻🇳', pos: 'Hậu vệ trái', hint: 'Hậu vệ trái tài năng từng khoác áo SC Heerenveen tại Hà Lan', clubs: [['CLB Hà Nội', '2017–2022'], ['SC Heerenveen (mượn)', '2019–2020'], ['Công An Hà Nội', '2023–nay']] },
    { name: 'Nguyễn Hoàng Đức', aliases: ['hoang duc'], nat: 'Việt Nam', pos: 'Tiền vệ trung tâm', hint: '2 Quả Bóng Vàng Việt Nam (2021, 2023)', clubs: [['Thể Công - Viettel', '2017–2024'], ['Phù Đổng Ninh Bình', '2024–nay']] },
    { name: 'Rodri', aliases: ['rodrigo hernandez'], nat: 'Tây Ban Nha', pos: 'Tiền vệ phòng ngự', hint: 'Quả Bóng Vàng 2024 · Ghi bàn Chung kết C1 2023', clubs: [['Villarreal', '2015–2018'], ['Atlético Madrid', '2018–2019'], ['Manchester City', '2019–nay']] },
    { name: 'Vinícius Júnior', aliases: ['vinicius', 'vini jr'], nat: 'Brazil', pos: 'Tiền đạo cánh trái', hint: 'Ghi bàn ở 2 trận Chung kết C1 (2022, 2024) · FIFA The Best 2024', clubs: [['Flamengo', '2017–2018'], ['Real Madrid', '2018–nay']] },
    { name: 'Emiliano Martínez', aliases: ['dibu martinez', 'emi martinez'], nat: 'Argentina', pos: 'Thủ môn', hint: '2× Cúp Yashin (2023, 2024) · Găng Tay Vàng World Cup 2022', clubs: [['Arsenal', '2012–2020'], ['Getafe (mượn)', '2017–2018'], ['Aston Villa', '2020–nay']] },
    { name: 'Thibaut Courtois', aliases: ['courtois'], nat: 'Bỉ', pos: 'Thủ môn', hint: 'Cúp Yashin 2022 · Găng Tay Vàng World Cup 2018', clubs: [['Genk', '2009–2011'], ['Atlético Madrid (mượn)', '2011–2014'], ['Chelsea', '2014–2018'], ['Real Madrid', '2018–nay']] },
    { name: 'Gianluigi Donnarumma', aliases: ['donnarumma'], nat: 'Ý', pos: 'Thủ môn', hint: 'Cúp Yashin 2021 · Cầu thủ xuất sắc nhất EURO 2020', clubs: [['AC Milan', '2015–2021'], ['Paris Saint-Germain', '2021–nay']] },
    { name: 'Alisson Becker', aliases: ['alisson'], nat: 'Brazil', pos: 'Thủ môn', hint: 'Chủ nhân Cúp Yashin đầu tiên (2019) · Vô địch C1 & Copa 2019', clubs: [['Internacional', '2013–2016'], ['AS Roma', '2016–2018'], ['Liverpool', '2018–nay']] },
    { name: 'Pedri', aliases: ['pedri gonzalez'], nat: 'Tây Ban Nha', pos: 'Tiền vệ trung tâm', hint: 'Cậu Bé Vàng (Golden Boy) 2021 · Vô địch EURO 2024', clubs: [['Las Palmas', '2019–2020'], ['FC Barcelona', '2020–nay']] },
    { name: 'Florian Wirtz', aliases: ['wirtz'], nat: 'Đức', pos: 'Tiền vệ công', hint: 'Cầu thủ xuất sắc nhất Bundesliga 2023/24 bất bại cùng Leverkusen', clubs: [['Bayer Leverkusen', '2020–2025'], ['Liverpool', '2025–nay']] },
    { name: 'Cole Palmer', aliases: ['palmer'], nat: 'Anh', pos: 'Tiền vệ công', hint: 'Ghi bàn Chung kết EURO 2024 · Ngôi sao số 1 Chelsea', clubs: [['Manchester City', '2020–2023'], ['Chelsea', '2023–nay']] },
    { name: 'Lautaro Martínez', aliases: ['lautaro'], nat: 'Argentina', pos: 'Trung phong', hint: 'Vua phá lưới Copa América 2024 & Serie A 2023/24', clubs: [['Racing Club', '2015–2018'], ['Inter Milan', '2018–nay']] },
    { name: 'Julián Álvarez', aliases: ['julian alvarez', 'alvarez'], nat: 'Argentina', pos: 'Tiền đạo', hint: 'Vô địch World Cup, Copa América, C1 & Libertadores trước tuổi 24', clubs: [['River Plate', '2018–2022'], ['Manchester City', '2022–2024'], ['Atlético Madrid', '2024–nay']] },
    { name: 'Ousmane Dembélé', aliases: ['dembele'], nat: 'Pháp', pos: 'Tiền đạo cánh', hint: 'Vô địch World Cup 2018 · Quả Bóng Vàng 2025', clubs: [['Stade Rennais', '2015–2016'], ['Borussia Dortmund', '2016–2017'], ['FC Barcelona', '2017–2023'], ['Paris Saint-Germain', '2023–nay']] },
    { name: 'N\'Golo Kanté', aliases: ['kante', 'ngolo kante'], nat: 'Pháp', pos: 'Tiền vệ phòng ngự', hint: 'Vô địch NHA liên tiếp cùng Leicester & Chelsea · Vô địch WC 2018', clubs: [['Caen', '2013–2015'], ['Leicester City', '2015–2016'], ['Chelsea', '2016–2023'], ['Al-Ittihad', '2023–nay']] }
  ];

  const NAT_TO_FIFA = {
    'argentina': 'ARG', 'bo dao nha': 'POR', 'thuy dien': 'SWE', 'brazil': 'BRA',
    'anh': 'ENG', 'phap': 'FRA', 'croatia': 'CRO', 'duc': 'GER', 'tay ban nha': 'ESP',
    'y': 'ITA', 'na uy': 'NOR', 'ba lan': 'POL', 'uruguay': 'URU', 'ai cap': 'EGY',
    'bi': 'BEL', 'bo bien nga': 'CIV', 'xu wales': 'WAL', 'han quoc': 'KOR',
    'ha lan': 'NED', 'cameroon': 'CMR', 'viet nam': 'VIE', 'hungary': 'HUN',
    'nhat ban': 'JPN', 'colombia': 'COL', 'chile': 'CHI', 'mexico': 'MEX',
    'scotland': 'SCO', 'ireland': 'IRL', 'bac ireland': 'NIR', 'dan mach': 'DEN',
    'cong hoa sec': 'CZE', 'ch sec': 'CZE', 'tiep khac': 'CZE', 'nga': 'RUS',
    'lien xo': 'RUS', 'ukraine': 'UKR', 'bulgaria': 'BUL', 'romania': 'ROU',
    'serbia': 'SRB', 'nam tu': 'SRB', 'ao': 'AUT', 'thuy si': 'SUI',
    'tho nhi ky': 'TUR', 'hy lap': 'GRE', 'nigeria': 'NGA', 'ghana': 'GHA',
    'senegal': 'SEN', 'ma roc': 'MAR', 'algeria': 'ALG', 'liberia': 'LBR',
    'hoa ky': 'USA', 'my': 'USA', 'canada': 'CAN', 'uc': 'AUS', 'iran': 'IRN',
    'peru': 'PER', 'paraguay': 'PAR', 'ecuador': 'ECU', 'costa rica': 'CRC',
    'slovakia': 'SVK', 'slovenia': 'SVN', 'bosnia': 'BIH', 'georgia': 'GEO',
    'gabon': 'GAB', 'guinea': 'GUI', 'mali': 'MLI', 'nam phi': 'RSA'
  };

  function cleanNatLabel(raw) {
    return String(raw || '').replace(/[\u{1F1E6}-\u{1F1FF}\u{1F3F4}\u{E0060}-\u{E007F}]+/gu, '').trim();
  }

  function resolveCountryCode(rawNat, existingCode) {
    if (existingCode && /^[A-Z]{3}$/.test(existingCode)) return existingCode;
    const clean = norm(cleanNatLabel(rawNat));
    return NAT_TO_FIFA[clean] || '';
  }

  function renderFlagImg(code, natLabel) {
    if (!code) return '';
    return `<img class="fh-cp-flag" src="assets/nations/flags/${esc(code)}.webp" alt="${esc(natLabel || code)}" loading="lazy" onerror="this.style.display='none'" />`;
  }

  function mapPosShort(pos) {
    const p = norm(pos);
    if (/thu mon|gk/.test(p)) return 'GK';
    if (/hau ve|trung ve|df|cb|lb|rb/.test(p)) return 'DF';
    if (/tien ve|mf|cm|cdm|cam/.test(p)) return 'MF';
    return 'FW';
  }

  function renderPlayerPortraitHtml(target) {
    const code = target.countryCode || 'FIFA';
    const pos = mapPosShort(target.pos);
    const apiUrl = `/api/player-photo?name=${encodeURIComponent(target.name)}&code=${encodeURIComponent(code)}&pos=${encodeURIComponent(pos)}&full=1`;
    if (target.legendId) {
      const legUrl = `assets/people/legends/${esc(target.legendId)}.webp?v=11`;
      return `<img class="fh-cp-res-img" src="${legUrl}" alt="${esc(target.name)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${apiUrl}';}else{this.style.display='none';}" />`;
    }
    return `<img class="fh-cp-res-img" src="${apiUrl}" alt="${esc(target.name)}" onerror="this.style.display='none'" />`;
  }

  const canonName = (s) => norm(s).replace(/[.'’\-]/g, '').replace(/\s+/g, ' ').trim();

  // Tự động gộp toàn bộ Huyền thoại, Icon, Quả Bóng Vàng, Giày Vàng, Cậu Bé Vàng, Găng Tay Vàng & Top Ghi Bàn/Kiến Tạo
  const CAREER_POOL = (() => {
    const allExternal = [
      ...(Array.isArray(window.LEGENDS_DATA) ? window.LEGENDS_DATA : []),
      ...(window.EXTRA_AWARD_PROFILES ? (Array.isArray(window.EXTRA_AWARD_PROFILES) ? window.EXTRA_AWARD_PROFILES : Object.values(window.EXTRA_AWARD_PROFILES)) : []),
      ...(window.STATS_EXTRA_PROFILES ? (Array.isArray(window.STATS_EXTRA_PROFILES) ? window.STATS_EXTRA_PROFILES : Object.values(window.STATS_EXTRA_PROFILES)) : [])
    ];
    const extByName = new Map();
    for (const ex of allExternal) {
      if (ex && ex.name && !extByName.has(canonName(ex.name))) extByName.set(canonName(ex.name), ex);
    }

    const formatNt = (nt, natClean) => {
      if (!nt) return `ĐTQG ${natClean}`;
      if (typeof nt === 'string') return nt;
      const str = [nt.period, nt.stats, nt.honors].filter(Boolean).slice(0, 2).join(' · ');
      return str || `ĐTQG ${natClean}`;
    };

    const out = BASE_CAREER_POOL.map((pl) => {
      const ex = extByName.get(canonName(pl.name));
      const natClean = cleanNatLabel(pl.nat);
      const code = resolveCountryCode(natClean, ex ? (ex.countryCode || ex.code) : '');
      const hasLegendImg = !!(ex && (window.LEGENDS_DATA || []).some((l) => l.id === ex.id));
      return {
        ...pl,
        nat: natClean,
        countryCode: code,
        ntInfo: formatNt(ex ? ex.nationalTeam : null, natClean),
        legendId: hasLegendImg ? ex.id : '',
        ballonDor: ex ? (Number(ex.ballonDor) || 0) : 0
      };
    });
    const seen = new Set(out.map((x) => canonName(x.name)));
    const legendIds = new Set((window.LEGENDS_DATA || []).map((l) => l.id));

    function expandClubEntry(rawName, rawPeriod) {
      const nameStr = String(rawName || '').trim();
      const per = String(rawPeriod || '').trim();
      if (!nameStr) return [];
      // Protect genuine "&" club names like "Brighton & Hove Albion"
      const safe = nameStr.replace(/Brighton\s*&\s*Hove(\s+Albion)?/gi, 'Brighton_AMP_Hove$1');
      const parts = safe
        .split(/\s*\/\s*|\s*,\s*|\s+&\s+|\s*[·•]\s*/)
        .map((s) => s.replace(/_AMP_/g, ' & ').trim())
        .filter((s) => s.length >= 2 && !/^và$/i.test(s));
      return (parts.length ? parts : [nameStr]).map((p) => [p, per]);
    }

    for (const lg of allExternal) {
      if (!lg || !lg.name || seen.has(canonName(lg.name))) continue;
      const rawClubs = Array.isArray(lg.clubs) ? lg.clubs : [];
      const clubs = [];
      for (const c of rawClubs) {
        if (c && c.name) clubs.push(...expandClubEntry(c.name, c.period));
      }
      if (clubs.length < 2) continue;
      seen.add(canonName(lg.name));
      const bd = Number(lg.ballonDor) || 0;
      const hintParts = [];
      if (bd > 0) hintParts.push(`🏆 ${bd}× Quả Bóng Vàng`);
      else if (Array.isArray(lg.individualHonors) && lg.individualHonors.length) {
        hintParts.push(String(lg.individualHonors[0]).slice(0, 72));
      }
      if (lg.nickname) hintParts.push(String(lg.nickname).split('•')[0].trim());
      if (lg.shirtNumber) hintParts.push(`Số áo #${lg.shirtNumber}`);
      if (!hintParts.length && lg.era) hintParts.push(`Kỷ nguyên ${lg.era}`);
      const aliases = [];
      if (lg.fullName && norm(lg.fullName) !== norm(lg.name)) aliases.push(lg.fullName);
      if (lg.wiki && norm(lg.wiki) !== norm(lg.name)) aliases.push(lg.wiki);
      const parts = String(lg.name).trim().split(/\s+/);
      if (parts.length >= 2 && parts[parts.length - 1].length >= 4) aliases.push(parts[parts.length - 1]);
      const natClean = cleanNatLabel(lg.countryVi || lg.countryCode || lg.code || 'Quốc tế');
      const code = resolveCountryCode(natClean, lg.countryCode || lg.code);
      out.push({
        name: lg.name,
        aliases,
        nat: natClean,
        countryCode: code,
        ntInfo: formatNt(lg.nationalTeam, natClean),
        pos: lg.posVi || lg.pos || 'Danh thủ',
        hint: hintParts.slice(0, 2).join(' · ') || 'Danh thủ bóng đá thế giới',
        clubs,
        legendId: legendIds.has(lg.id) ? lg.id : '',
        ballonDor: bd
      });
    }
    return out;
  })();

  const todayKey = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h);
  }

  const cpState = {
    mode: 'daily', // 'daily' | 'endless'
    targetIdx: 0,
    revealed: 2,
    guesses: [],
    status: 'playing', // 'playing' | 'won' | 'lost'
    lastReward: 0,
    creditedWallet: false,
    inputVal: ''
  };
  const careerReward = (attempt) => Math.max(10, 30 - 5 * (attempt - 1));

  function persistDailyState() {
    if (cpState.mode !== 'daily') return;
    const st = loadCpStats();
    const target = CAREER_POOL[cpState.targetIdx];
    st.dailyState = {
      date: todayKey(),
      targetName: target ? target.name : '',
      guesses: cpState.guesses,
      revealed: cpState.revealed,
      status: cpState.status,
      lastReward: cpState.lastReward,
      creditedWallet: cpState.creditedWallet
    };
    saveCpStats(st);
  }

  function startCareerRound(mode) {
    if (mode) cpState.mode = mode;
    if (cpState.mode === 'daily') {
      cpState.targetIdx = hashSeed(`cp-${todayKey()}`) % CAREER_POOL.length;
      const target = CAREER_POOL[cpState.targetIdx];
      const st = loadCpStats();
      const saved = st.dailyState;
      if (saved && saved.date === todayKey() && saved.targetName === target.name) {
        cpState.guesses = Array.isArray(saved.guesses) ? saved.guesses.slice() : [];
        cpState.revealed = Number(saved.revealed) || Math.min(2, target.clubs.length);
        cpState.status = saved.status || 'playing';
        cpState.lastReward = Number(saved.lastReward) || 0;
        cpState.creditedWallet = !!saved.creditedWallet;
        cpState.inputVal = '';
        return;
      }
    } else {
      let pick = Math.floor(Math.random() * CAREER_POOL.length);
      if (CAREER_POOL.length > 1 && pick === cpState.targetIdx) {
        pick = (pick + 1) % CAREER_POOL.length;
      }
      cpState.targetIdx = pick;
    }
    const target = CAREER_POOL[cpState.targetIdx];
    cpState.revealed = Math.min(2, target.clubs.length);
    cpState.guesses = [];
    cpState.status = 'playing';
    cpState.lastReward = 0;
    cpState.creditedWallet = false;
    cpState.inputVal = '';
  }
  startCareerRound('daily');

  function matchPlayerGuess(raw, target) {
    const q = canonName(raw);
    if (!q) return false;
    const allNames = [target.name, ...(target.aliases || [])].map(canonName);
    return allNames.some((n) => n === q);
  }

  const CLUB_LOGO_ALIASES = {
    'man utd': 'Manchester United',
    'man city': 'Manchester City',
    'psg': 'Paris Saint-Germain',
    'tottenham': 'Tottenham Hotspur',
    'clb ha noi': 'Hà Nội FC',
    'ha noi t&t': 'Hà Nội FC',
    'thep xanh nam dinh': 'Nam Định',
    'the cong - viettel': 'Thể Công Viettel',
    'becamex binh duong': 'Bình Dương',
    'shb da nang': 'SHB Đà Nẵng',
    'genk': 'KRC Genk',
    'guingamp': 'EA Guingamp',
    'molde fk': 'Molde',
    'qpr': 'Queens Park Rangers',
    'west ham': 'West Ham United',
    'marseille': 'Olympique de Marseille',
    'olympique lyonnais': 'Lyon',
    'girondins bordeaux': 'Bordeaux',
    'as monaco': 'Monaco',
    'new york red bulls': 'New York Red Bulls',
    'la galaxy': 'LA Galaxy',
    'lafc': 'LAFC',
    'fenerbahce': 'Fenerbahçe',
    'galatasaray': 'Galatasaray',
    'fc basel': 'FC Basel',
    'schalke 04': 'Schalke 04'
  };

  const CAREER_EXTRA_CLUB_LOGOS = {
    'genk': 'https://a.espncdn.com/i/teamlogos/soccer/500/938.png',
    'groningen': 'https://a.espncdn.com/i/teamlogos/soccer/500/145.png',
    'sc heerenveen': 'https://a.espncdn.com/i/teamlogos/soccer/500/146.png',
    'guingamp': 'https://a.espncdn.com/i/teamlogos/soccer/500/171.png',
    'rc lens': 'https://a.espncdn.com/i/teamlogos/soccer/500/175.png',
    'lens': 'https://a.espncdn.com/i/teamlogos/soccer/500/175.png',
    'hoffenheim': 'https://a.espncdn.com/i/teamlogos/soccer/500/7911.png',
    'tsg hoffenheim': 'https://a.espncdn.com/i/teamlogos/soccer/500/7911.png',
    'brighton': 'https://a.espncdn.com/i/teamlogos/soccer/500/331.png',
    'brighton & hove albion': 'https://a.espncdn.com/i/teamlogos/soccer/500/331.png',
    'ca osasuna': 'https://a.espncdn.com/i/teamlogos/soccer/500/97.png',
    'osasuna': 'https://a.espncdn.com/i/teamlogos/soccer/500/97.png',
    'angers sco': 'https://a.espncdn.com/i/teamlogos/soccer/500/7868.png',
    'angers': 'https://a.espncdn.com/i/teamlogos/soccer/500/7868.png',
    'caen': 'https://a.espncdn.com/i/teamlogos/soccer/500/2927.png',
    'sm caen': 'https://a.espncdn.com/i/teamlogos/soccer/500/2927.png',
    'como 1907': 'https://a.espncdn.com/i/teamlogos/soccer/500/2572.png',
    'como': 'https://a.espncdn.com/i/teamlogos/soccer/500/2572.png',
    'bg pathum': 'https://a.espncdn.com/i/teamlogos/soccer/500/8519.png',
    'bg pathum united': 'https://a.espncdn.com/i/teamlogos/soccer/500/8519.png',
    'al jazira': 'https://a.espncdn.com/i/teamlogos/soccer/500/8364.png',
    'bangu': 'https://a.espncdn.com/i/teamlogos/soccer/500/10265.png',
    'ifk norrkoping': 'https://a.espncdn.com/i/teamlogos/soccer/500/8544.png',
    'jef united ichihara': 'https://a.espncdn.com/i/teamlogos/soccer/500/7111.png',
    'mechelen': 'https://a.espncdn.com/i/teamlogos/soccer/500/7879.png',
    'kv mechelen': 'https://a.espncdn.com/i/teamlogos/soccer/500/7879.png',
    'novara': 'https://a.espncdn.com/i/teamlogos/soccer/500/3954.png',
    'reggina': 'https://a.espncdn.com/i/teamlogos/soccer/500/117.png',
    'tours': 'https://a.espncdn.com/i/teamlogos/soccer/500/6992.png',
    'vitoria de setubal': 'https://a.espncdn.com/i/teamlogos/soccer/500/5308.png',
    'messina': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Logo_of_ACR_Messina.svg/250px-Logo_of_ACR_Messina.svg.png',
    'pro vercelli': 'https://thumb.wikimedia.org/wikipedia/en/thumb/0/04/FC_Pro_Vercelli_1892_crest.svg/250px-FC_Pro_Vercelli_1892_crest.svg.png',
    'tampa bay mutiny': 'https://thumb.wikimedia.org/wikipedia/en/thumb/3/33/Tampa_Bay_Mutiny_logo.svg/250px-Tampa_Bay_Mutiny_logo.svg.png',
    'tonnerre yaounde': 'https://upload.wikimedia.org/wikipedia/en/6/6a/Tonnere_Yound%C3%A9_Logo.png',
    'toulon': 'https://thumb.wikimedia.org/wikipedia/en/thumb/a/a4/SC_Toulon_logo.svg/250px-SC_Toulon_logo.svg.png',
    'næstved': 'https://thumb.wikimedia.org/wikipedia/en/thumb/1/12/N%C3%A6stved_Boldklub_logo.png/250px-N%C3%A6stved_Boldklub_logo.png',
    'naestved': 'https://thumb.wikimedia.org/wikipedia/en/thumb/1/12/N%C3%A6stved_Boldklub_logo.png/250px-N%C3%A6stved_Boldklub_logo.png',
    'binh phuoc': 'assets/clubs/crests/vn-dong-nai.webp',
    'molde fk': 'https://a.espncdn.com/i/teamlogos/soccer/500/955.png',
    'malmo ff': 'https://a.espncdn.com/i/teamlogos/soccer/500/980.png',
    'lech poznan': 'https://a.espncdn.com/i/teamlogos/soccer/500/2743.png',
    'lafc': 'https://a.espncdn.com/i/teamlogos/soccer/500/18966.png',
    'd.c. united': 'https://a.espncdn.com/i/teamlogos/soccer/500/193.png',
    'new york city fc': 'https://a.espncdn.com/i/teamlogos/soccer/500/17606.png',
    'orlando city': 'https://a.espncdn.com/i/teamlogos/soccer/500/12011.png',
    'shanghai shenhua': 'https://a.espncdn.com/i/teamlogos/soccer/500/3322.png',
    'sint-truidense': 'https://a.espncdn.com/i/teamlogos/soccer/500/945.png',
    'vitoria': 'https://a.espncdn.com/i/teamlogos/soccer/500/3457.png',
    'yokohama fc': 'https://a.espncdn.com/i/teamlogos/soccer/500/5867.png',
    'vegalta sendai': 'https://a.espncdn.com/i/teamlogos/soccer/500/4907.png',
    'kyoto purple sanga': 'https://a.espncdn.com/i/teamlogos/soccer/500/4901.png',
    'mito hollyhock': 'https://a.espncdn.com/i/teamlogos/soccer/500/6737.png',
    'anzhi': 'https://a.espncdn.com/i/teamlogos/soccer/500/5855.png',
    'leixoes': 'https://a.espncdn.com/i/teamlogos/soccer/500/3835.png',
    'emirates club': 'https://a.espncdn.com/i/teamlogos/soccer/500/11104.png',
    'clb ha noi': 'https://a.espncdn.com/i/teamlogos/soccer/500/17853.png',
    'ha noi t&t': 'https://a.espncdn.com/i/teamlogos/soccer/500/17853.png',
    'phu dong ninh binh': 'assets/clubs/crests/vn-phu-dong-ninh-binh.webp'
  };

  function getCareerClubLogo(rawClub) {
    const clean = String(rawClub || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
    const map = window.CLUB_LOGOS_MAP || {};
    const champ = window.CLUB_CHAMPION_LOGOS || {};
    if (map[clean]) return map[clean];
    if (champ[clean]) return champ[clean];
    const nClean = norm(clean);
    if (CAREER_EXTRA_CLUB_LOGOS[nClean]) return CAREER_EXTRA_CLUB_LOGOS[nClean];
    const alias = CLUB_LOGO_ALIASES[nClean];
    if (alias && (map[alias] || champ[alias])) return map[alias] || champ[alias];
    for (const [k, v] of Object.entries(map)) {
      const nk = norm(k);
      if (nk === nClean || (nClean.length >= 4 && (nk.includes(nClean) || nClean.includes(nk)))) return v;
    }
    return '';
  }

  function getCareerClubInitials(rawClub) {
    const clean = String(rawClub || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    return (words.length >= 2 ? words[0][0] + words[1][0] : clean.slice(0, 2)).toUpperCase();
  }

  function renderCareerPathHtml() {
    const stats = loadCpStats();
    const target = CAREER_POOL[cpState.targetIdx];
    const maxTries = 5;
    const triesLeft = maxTries - cpState.guesses.length;
    const clubsShown = target.clubs.slice(0, cpState.status === 'playing' ? cpState.revealed : target.clubs.length);
    const hiddenCount = target.clubs.length - clubsShown.length;
    const showNat = cpState.guesses.length >= 1 || cpState.revealed >= 3 || cpState.status !== 'playing';
    const showPos = cpState.guesses.length >= 2 || cpState.revealed >= 4 || cpState.status !== 'playing';
    const showHint = cpState.guesses.length >= 3 || cpState.status !== 'playing';
    const isLoan = (club) => /\(mượn\)/i.test(club);
    const cleanClub = (club) => String(club || '').replace(/\s*\(mượn\)\s*/i, '').trim();

    const lifeDots = Array.from({ length: maxTries }, (_, i) => {
      const g = cpState.guesses[i];
      const cls = g ? (g.ok ? 'is-win' : 'is-miss') : 'is-left';
      return `<span class="fh-cp-dot ${cls}" title="Lượt ${i + 1}"></span>`;
    }).join('');

    const legendMatch = (window.LEGENDS_DATA || []).find((l) => norm(l.name) === norm(target.name));

    return `
      <div class="fh-cp-shell">
        <div class="fh-cp-head">
          <div class="fh-cp-title-wrap">
            <span class="eyebrow">CAREER PATH · 5 LƯỢT ĐOÁN</span>
            <h3>Đoán Cầu Thủ Qua Hành Trình Sự Nghiệp</h3>
            <p class="muted">Nhìn logo CLB &amp; mốc năm thi đấu theo thứ tự thời gian để tìm ra danh tính cầu thủ!</p>
          </div>
          <div class="fh-cp-stats">
            <div><small>Thắng</small><strong>${stats.won}/${stats.played}</strong></div>
            <div><small>Streak</small><strong>🔥 ${stats.streak}</strong></div>
            <div><small>Kỷ lục</small><strong>🏆 ${stats.best}</strong></div>
            ${window.FHWallet?.read ? `<div><small>Ví mở pack</small><strong id="fhCpWalletPts">💰 ${(window.FHWallet.read()?.points || 0).toLocaleString('vi-VN')}</strong></div>` : ''}
          </div>
        </div>

        <div class="fh-cp-mode-bar">
          <div class="chip-row">
            <button type="button" class="chip sm ${cpState.mode === 'daily' ? 'active' : ''}" data-cp-mode="daily">Thử thách hôm nay (${todayKey()})</button>
            <button type="button" class="chip sm ${cpState.mode === 'endless' ? 'active' : ''}" data-cp-mode="endless">Chơi tự do (${CAREER_POOL.length} danh thủ)</button>
          </div>
          <div class="fh-cp-tries-box">
            <div class="fh-cp-dots">${lifeDots}</div>
            <span class="fh-cp-tries">Còn <strong>${triesLeft}/${maxTries}</strong> lượt</span>
          </div>
        </div>

        <div class="fh-cp-journey">
          ${clubsShown.map(([club, yrs], i) => {
            const logo = getCareerClubLogo(club);
            const loan = isLoan(club);
            const label = cleanClub(club);
            return `
              ${i > 0 ? '<div class="fh-cp-arrow" aria-hidden="true">→</div>' : ''}
              <div class="fh-cp-step">
                <div class="fh-cp-step-top">
                  <span class="fh-cp-step-no">Chặng ${i + 1}</span>
                  <span class="fh-cp-yrs">${esc(yrs)}</span>
                </div>
                <div class="fh-cp-club-row">
                  <div class="fh-cp-crest">
                    ${logo
                      ? `<img src="${esc(logo)}" alt="${esc(label)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><span class="fh-cp-crest-fb" style="display:none">${esc(getCareerClubInitials(club))}</span>`
                      : `<span class="fh-cp-crest-fb">${esc(getCareerClubInitials(club))}</span>`}
                  </div>
                  <div class="fh-cp-club-meta">
                    <strong>${esc(label)}</strong>
                    ${loan ? '<span class="fh-cp-loan-pill">Cho mượn</span>' : '<span class="fh-cp-era-sub">CLB chính thức</span>'}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
          ${hiddenCount > 0 ? `
            <div class="fh-cp-arrow is-dim" aria-hidden="true">→</div>
            <button type="button" class="fh-cp-step is-locked" id="fhCpLockedRevealBtn" title="Bấm để mở thêm CLB tiếp theo">
              <div class="fh-cp-step-top">
                <span class="fh-cp-step-no">?</span>
                <span class="fh-cp-yrs">+${hiddenCount} chặng</span>
              </div>
              <div class="fh-cp-club-row">
                <div class="fh-cp-crest is-locked-crest">🔒</div>
                <div class="fh-cp-club-meta">
                  <strong>CLB tiếp theo đang ẩn</strong>
                  <span class="fh-cp-era-sub">Bấm để mở gợi ý</span>
                </div>
              </div>
            </button>
          ` : ''}
        </div>

        <div class="fh-cp-clues">
          <div class="fh-cp-clue ${showNat ? 'is-open' : ''}">
            <small>🌍 QUỐC TỊCH &amp; ĐTQG</small>
            <strong class="fh-cp-nat-line">${showNat ? `${renderFlagImg(target.countryCode, target.nat)}<span>${esc(target.nat)}${target.ntInfo && target.ntInfo !== 'ĐTQG ' + target.nat ? ` · ${esc(target.ntInfo)}` : ''}</span>` : '🔒 Mở sau lượt 1'}</strong>
          </div>
          <div class="fh-cp-clue ${showPos ? 'is-open' : ''}">
            <small>📌 VỊ TRÍ</small>
            <strong>${showPos ? esc(target.pos) : '🔒 Mở sau lượt 2'}</strong>
          </div>
          <div class="fh-cp-clue ${showHint ? 'is-open' : ''}">
            <small>💡 DẤU ẤN SỰ NGHIỆP</small>
            <strong>${showHint ? esc(target.hint) : '🔒 Mở sau lượt 3'}</strong>
          </div>
        </div>

        ${cpState.guesses.length ? `
          <div class="fh-cp-history">
            ${cpState.guesses.map((g, i) => `
              <div class="fh-cp-guess-row ${g.ok ? 'ok' : 'bad'}">
                <span class="fh-cp-g-idx">Lượt ${i + 1}</span>
                <strong>${esc(g.text)}</strong>
                <span>${g.ok ? '✅ Chính xác!' : '❌ Chưa đúng'}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${cpState.status === 'playing' ? `
          <div class="fh-cp-input-wrap">
            <div class="fh-cp-ac-box">
              <span class="fh-cp-inp-ico">🔍</span>
              <input type="text" id="fhCpInput" value="${esc(cpState.inputVal)}" placeholder="Nhập tên cầu thủ (VD: Messi, Ronaldo, Son Heung-min, Quang Hải...)" autocomplete="off" />
              <div class="fh-cp-ac-list" id="fhCpAcList" hidden></div>
            </div>
            <button type="button" class="btn-gold btn-sm" id="fhCpSubmitBtn">Đoán ngay</button>
            ${hiddenCount > 0 ? `<button type="button" class="btn-ghost btn-sm" id="fhCpRevealBtn">+ Mở thêm CLB</button>` : ''}
            <button type="button" class="btn-ghost btn-sm" id="fhCpSkipBtn">Đầu hàng</button>
          </div>
        ` : `
          <div class="fh-cp-result ${cpState.status}">
            ${renderPlayerPortraitHtml(target)}
            <div class="fh-cp-res-body">
              <h4>${cpState.status === 'won'
                ? `🎉 XUẤT SẮC! Bạn đoán đúng sau ${cpState.guesses.length} lượt${cpState.creditedWallet && cpState.lastReward ? ` · +${cpState.lastReward} điểm mở pack!` : ''}!`
                : '😅 Hết lượt! Đáp án chính xác là:'}</h4>
              <div class="fh-cp-answer">
                <strong>${esc(target.name)}</strong>
                <span class="fh-cp-nat-inline">${renderFlagImg(target.countryCode, target.nat)} ${esc(target.nat)}</span>
                <span>· ${esc(target.pos)}</span>
              </div>
              ${target.ntInfo ? `<div class="fh-cp-nt-sub">🏳️ ${esc(target.ntInfo)}</div>` : ''}
              <p class="muted" style="margin:4px 0 12px;">${esc(target.hint)}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn-gold btn-sm" id="fhCpNextBtn">▶ Câu tiếp theo (Ngẫu nhiên)</button>
                <button type="button" class="btn-ghost btn-sm" id="fhCpShareBtn">Copy kết quả</button>
              </div>
            </div>
          </div>
        `}
      </div>
    `;
  }

  function bindCareerPath(container, rerender) {
    const target = CAREER_POOL[cpState.targetIdx];

    container.querySelectorAll('[data-cp-mode]').forEach((b) => b.addEventListener('click', () => {
      startCareerRound(b.dataset.cpMode);
      rerender();
    }));

    function submitGuess(rawText) {
      const text = String(rawText || '').trim();
      if (!text || cpState.status !== 'playing') return;
      const ok = matchPlayerGuess(text, target);
      cpState.guesses.push({ text, ok });
      cpState.inputVal = '';
      if (ok) {
        cpState.status = 'won';
        const st = loadCpStats();
        const pts = careerReward(cpState.guesses.length);
        const isFirstDailyToday = cpState.mode === 'daily' && st.dailyRewardDate !== todayKey();
        cpState.lastReward = pts;
        cpState.creditedWallet = false;
        st.played += 1;
        st.won += 1;
        st.streak += 1;
        st.best = Math.max(st.best, st.streak);
        st.score = (st.score || 0) + pts;
        if (cpState.mode === 'daily') st.dailyDone = todayKey();
        saveCpStats(st);
        persistDailyState();
        if (isFirstDailyToday) {
          const showCareerToast = (rewardPts) => {
            try {
              const toast = document.createElement('div');
              toast.className = 'point-toast';
              toast.setAttribute('role', 'status');
              toast.textContent = `🎉 +${rewardPts} điểm mở pack · Đoán cầu thủ (Career Path) lượt ${cpState.guesses.length}/5`;
              (document.querySelector('dialog[open]') || document.body).append(toast);
              setTimeout(() => toast.remove(), 6000);
            } catch (_) {}
          };
          const finishCredit = (rewardPts) => {
            const earned = Number(rewardPts) > 0 ? Number(rewardPts) : pts;
            const st2 = loadCpStats();
            st2.dailyRewardDate = todayKey();
            saveCpStats(st2);
            cpState.creditedWallet = true;
            cpState.lastReward = earned;
            persistDailyState();
            window.dispatchEvent(new Event('wallet-change'));
            showCareerToast(earned);
            rerender();
          };
          const localFallbackCredit = () => {
            if (window.FHWallet?.read && window.FHWallet?.credit) {
              try {
                const w = window.FHWallet.read();
                if (w) {
                  window.FHWallet.credit(w, pts, `Đoán cầu thủ (Career Path) · Lượt ${cpState.guesses.length}/5`);
                  window.FHWallet.store?.(w);
                  finishCredit(pts);
                }
              } catch (_) {}
            }
          };
          if (window.FHGuest?.action) {
            window.FHGuest.action('career', { day: todayKey(), attempt: cpState.guesses.length })
              .then((res) => {
                const earned = Number(res);
                if (earned > 0) finishCredit(earned);
                else {
                  const st2 = loadCpStats();
                  st2.dailyRewardDate = todayKey();
                  saveCpStats(st2);
                  rerender();
                }
              })
              .catch(() => localFallbackCredit());
          } else {
            localFallbackCredit();
          }
        }
      } else if (cpState.guesses.length >= 5) {
        cpState.status = 'lost';
        const st = loadCpStats();
        st.played += 1;
        st.streak = 0;
        if (cpState.mode === 'daily') st.dailyDone = todayKey();
        saveCpStats(st);
        persistDailyState();
      } else {
        cpState.revealed = Math.min(target.clubs.length, cpState.revealed + 1);
        persistDailyState();
      }
      rerender();
    }

    const inp = container.querySelector('#fhCpInput');
    const ac = container.querySelector('#fhCpAcList');
    if (inp && ac) {
      const updateAc = () => {
        const q = norm(inp.value);
        cpState.inputVal = inp.value;
        if (q.length < 1) { ac.hidden = true; return; }
        const matches = CAREER_POOL.filter((pl) => [pl.name, ...(pl.aliases || [])].some((a) => norm(a).includes(q))).slice(0, 7);
        if (!matches.length) { ac.hidden = true; return; }
        ac.innerHTML = matches.map((pl) => `<button type="button" class="fh-cp-ac-item" data-cp-pick="${esc(pl.name)}"><strong>${esc(pl.name)}</strong><small class="fh-cp-nat-inline">${renderFlagImg(pl.countryCode, pl.nat)} ${esc(pl.nat)}</small></button>`).join('');
        ac.hidden = false;
        ac.querySelectorAll('[data-cp-pick]').forEach((item) => item.addEventListener('mousedown', (e) => {
          e.preventDefault();
          const picked = item.dataset.cpPick || '';
          inp.value = picked;
          cpState.inputVal = picked;
          ac.hidden = true;
          inp.focus();
        }));
      };
      inp.addEventListener('input', updateAc);
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
        }
      });
      inp.addEventListener('blur', () => setTimeout(() => { ac.hidden = true; }, 160));
    }

    container.querySelector('#fhCpSubmitBtn')?.addEventListener('click', () => {
      submitGuess(inp ? inp.value : cpState.inputVal);
    });
    const revealNextClub = () => {
      if (cpState.status !== 'playing') return;
      cpState.revealed = Math.min(target.clubs.length, cpState.revealed + 1);
      persistDailyState();
      rerender();
    };
    container.querySelector('#fhCpRevealBtn')?.addEventListener('click', revealNextClub);
    container.querySelector('#fhCpLockedRevealBtn')?.addEventListener('click', revealNextClub);
    container.querySelector('#fhCpSkipBtn')?.addEventListener('click', () => {
      if (cpState.status !== 'playing') return;
      cpState.status = 'lost';
      const st = loadCpStats();
      st.played += 1;
      st.streak = 0;
      if (cpState.mode === 'daily') st.dailyDone = todayKey();
      saveCpStats(st);
      persistDailyState();
      rerender();
    });
    container.querySelector('#fhCpNextBtn')?.addEventListener('click', () => {
      startCareerRound('endless');
      rerender();
    });
    container.querySelector('#fhCpShareBtn')?.addEventListener('click', (e) => {
      const grid = cpState.guesses.map((g) => (g.ok ? '🟩' : '🟥')).join('');
      const msg = `Football Heritage · Career Path (${cpState.mode === 'daily' ? todayKey() : 'Tự do'})\n${grid} (${cpState.status === 'won' ? cpState.guesses.length + '/5' : 'X/5'})\nĐáp án: ${target.name}`;
      navigator.clipboard?.writeText(msg).then(() => { e.target.textContent = 'Đã copy!'; }).catch(() => {});
    });
  }

  window.addEventListener('wallet-change', () => {
    const el = document.getElementById('fhCpWalletPts');
    if (el && window.FHWallet?.read) {
      el.textContent = '💰 ' + (window.FHWallet.read()?.points || 0).toLocaleString('vi-VN');
    }
  });

  window.FHCareerPathGame = {
    render: renderCareerPathHtml,
    bind: bindCareerPath
  };

  // ==========================================================================
  // 4. HỒ SƠ NGƯỜI DÙNG, XP, CẤP BẬC & 12 HUY HIỆU THÀNH TÍCH
  // ==========================================================================
  function getProfileMetrics() {
    const C = window.KitCommunity;
    const closet = C ? C.getCloset() : { owned: [], wishlist: [] };
    const ratings = C && C.getMyRatings ? Object.keys(C.getMyRatings()).length : 0;
    const user = C && C.getUser ? C.getUser() : null;
    const cp = loadCpStats();
    let guesser = { streak: 0, best: 0, solved: 0 };
    try { guesser = JSON.parse(localStorage.getItem('fh_kit_guesser_stats_v1')) || guesser; } catch (_) {}
    let daily = { streak: 0, best: 0, doneCount: 0 };
    try {
      const d = JSON.parse(localStorage.getItem('fh_daily_quiz_v1') || '{}');
      daily = { streak: d.streak || 0, best: d.bestStreak || d.streak || 0, doneCount: d.totalDone || (d.lastDate ? 1 : 0) };
    } catch (_) {}
    const bookmarks = FHBookmarks.getAll();
    const studioCount = window.KitStudio?.getMyDesigns ? window.KitStudio.getMyDesigns().length : 0;

    const xp =
      closet.owned.length * 25 +
      closet.wishlist.length * 5 +
      ratings * 15 +
      guesser.solved * 30 +
      cp.won * 40 +
      daily.streak * 35 +
      bookmarks.length * 10 +
      studioCount * 40;

    const tiers = [
      { min: 0, title: 'Tân Binh Sân Cỏ', icon: '🌱' },
      { min: 150, title: 'Người Hâm Mộ Nhiệt Thành', icon: '⚽' },
      { min: 400, title: 'Nhà Sưu Tầm Áo Đấu', icon: '👕' },
      { min: 800, title: 'Chuyên Gia Chiến Thuật', icon: '🧠' },
      { min: 1500, title: 'Sử Gia Bóng Đá', icon: '📜' },
      { min: 3000, title: 'Huyền Thoại Di Sản', icon: '👑' }
    ];
    let curTier = tiers[0];
    let nextTier = tiers[1];
    for (let i = 0; i < tiers.length; i++) {
      if (xp >= tiers[i].min) {
        curTier = tiers[i];
        nextTier = tiers[i + 1] || null;
      }
    }
    const pct = nextTier ? Math.min(100, Math.round(((xp - curTier.min) / (nextTier.min - curTier.min)) * 100)) : 100;

    const badges = [
      { icon: '👕', name: 'Chiếc Áo Đầu Tiên', desc: 'Thêm ít nhất 1 áo vào Tủ áo sở hữu', ok: closet.owned.length >= 1 },
      { icon: '🏛', name: 'Nhà Sưu Tầm', desc: 'Sở hữu từ 10 mẫu áo đấu trở lên', ok: closet.owned.length >= 10 },
      { icon: '⭐', name: 'Giám Khảo Công Tâm', desc: 'Chấm điểm / xếp Tier ít nhất 5 áo đấu', ok: ratings >= 5 },
      { icon: '🎨', name: 'Nhà Thiết Kế', desc: 'Tạo ít nhất 1 mẫu áo tại Phòng Thiết Kế', ok: studioCount >= 1 },
      { icon: '★', name: 'Người Lưu Giữ Ký Ức', desc: 'Đánh dấu ít nhất 3 mục Yêu thích', ok: bookmarks.length >= 3 },
      { icon: '📚', name: 'Thư Viện Di Sản', desc: 'Đánh dấu từ 10 mục Yêu thích trở lên', ok: bookmarks.length >= 10 },
      { icon: '🔍', name: 'Thám Tử Áo Đấu', desc: 'Giải đúng ít nhất 3 câu Kit Guesser', ok: guesser.solved >= 3 },
      { icon: '🧭', name: 'Thám Tử Sự Nghiệp', desc: 'Đoán đúng cầu thủ đầu tiên ở Career Path', ok: cp.won >= 1 },
      { icon: '🔥', name: 'Chuỗi Bất Bại Career', desc: 'Đạt chuỗi thắng 5 liên tiếp ở Career Path', ok: cp.best >= 5 },
      { icon: '📅', name: 'Chăm Chỉ Mỗi Ngày', desc: 'Đạt Streak 3 ngày Daily Challenge', ok: daily.best >= 3 },
      { icon: '🧠', name: 'Chuyên Gia Di Sản', desc: 'Đạt mốc 800 XP tổng hợp', ok: xp >= 800 },
      { icon: '👑', name: 'Huyền Thoại Sân Cỏ', desc: 'Đạt mốc 3.000 XP tổng hợp', ok: xp >= 3000 }
    ];

    return { user, closet, ratings, cp, guesser, daily, bookmarks, studioCount, xp, curTier, nextTier, pct, badges };
  }

  function renderProfileTabHtml() {
    const m = getProfileMetrics();
    const unlocked = m.badges.filter((b) => b.ok).length;
    const displayName = (m.user && m.user.name) || 'Khách Di Sản';
    return `
      <div class="fh-prof-wrap">
        <div class="fh-prof-hero">
          <div class="fh-prof-avatar">${m.curTier.icon}</div>
          <div class="fh-prof-info">
            <span class="eyebrow">HỒ SƠ DI SẢN &amp; THÀNH TÍCH</span>
            <h3>${esc(displayName)} <span class="fh-prof-rank-pill">${m.curTier.icon} ${esc(m.curTier.title)}</span></h3>
            <div class="fh-prof-xp-row">
              <strong>${m.xp.toLocaleString('vi-VN')} XP</strong>
              <span>${m.nextTier ? `Còn ${(m.nextTier.min - m.xp).toLocaleString('vi-VN')} XP để lên "${esc(m.nextTier.title)}"` : 'Đã đạt cấp bậc tối đa!'}</span>
            </div>
            <div class="fh-prof-bar"><div class="fh-prof-bar-fill" style="width:${m.pct}%"></div></div>
          </div>
          <div class="fh-prof-actions">
            <button type="button" class="btn-gold btn-xs" onclick="window.__kitRouter?.go('quiz');window.__showGame?.('career')">Chơi Career Path</button>
            <button type="button" class="btn-ghost btn-xs" onclick="window.__openBookmarksModal?.()">★ Mục Yêu Thích (${m.bookmarks.length})</button>
          </div>
        </div>

        <div class="fh-prof-kpis">
          <div class="fh-prof-kpi"><small>👕 Áo sở hữu</small><strong>${m.closet.owned.length}</strong></div>
          <div class="fh-prof-kpi"><small>⭐ Đánh giá áo</small><strong>${m.ratings}</strong></div>
          <div class="fh-prof-kpi"><small>🧭 Career Path</small><strong>${m.cp.won} thắng (🔥${m.cp.best})</strong></div>
          <div class="fh-prof-kpi"><small>🔍 Kit Guesser</small><strong>${m.guesser.solved} đúng</strong></div>
          <div class="fh-prof-kpi"><small>📅 Daily Streak</small><strong>🔥 ${m.daily.streak} ngày</strong></div>
          <div class="fh-prof-kpi"><small>★ Bookmarks</small><strong>${m.bookmarks.length} mục</strong></div>
        </div>

        <div class="fh-prof-badges-head">
          <h4>Bộ Huy Hiệu Thành Tích (${unlocked}/${m.badges.length} đã mở khóa)</h4>
        </div>
        <div class="fh-prof-badges-grid">
          ${m.badges.map((b) => `
            <div class="fh-badge-card ${b.ok ? 'is-unlocked' : 'is-locked'}">
              <div class="fh-badge-ico">${b.icon}</div>
              <div>
                <strong>${esc(b.name)}</strong>
                <small>${esc(b.desc)}</small>
              </div>
              <span class="fh-badge-st">${b.ok ? '✓ Đã mở' : '🔒 Chưa mở'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  window.FHProfile = {
    getMetrics: getProfileMetrics,
    renderTabHtml: renderProfileTabHtml
  };

  // ==========================================================================
  // 5. BOOTSTRAP & OBSERVERS
  // ==========================================================================
  function boot() {
    injectHeaderBookmarkBtn();
    scheduleHomeOtdLoad();
    syncInjectedBookmarkButtons();

    const obs = new MutationObserver(() => {
      syncInjectedBookmarkButtons();
    });
    ['classicMatchesApp', 'stadiumsApp', 'view-legends'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el, { childList: true, subtree: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();


// ============================================================================
// TRUNG TÂM MINI-GAME TƯƠNG TÁC FOOTBALL HERITAGE
// 1. Đoán ĐTQG qua Áo Đấu (Kit Guesser — Wordle hàng ngày, làm mờ logo/hãng)
// 2. Xây dựng Đội Hình Trong Mơ (Squad Builder — kéo thả 200+ Huyền thoại + chọn áo + Xuất PNG Watermark)
// 3. Giả lập Nhánh Đấu (Tournament Simulator — World Cup, EURO, Asian Cup, Copa, AFCON + Xuất PNG)
// 4. Trắc nghiệm lịch sử áo đấu (Classic Quiz)
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('gamesHubApp');
  const classicPanel = document.getElementById('classicQuizPanel');
  if (!root) return;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').trim();
  }
  function getCountriesSafe() {
    if (typeof COUNTRIES_DATA !== 'undefined' && Array.isArray(COUNTRIES_DATA)) return COUNTRIES_DATA;
    return Array.isArray(window.COUNTRIES_DATA) ? window.COUNTRIES_DATA : [];
  }
  function getAllKits() {
    const base = window.KitCommunity
      ? window.KitCommunity.getAllKitsSafe()
      : (typeof ALL_KITS !== 'undefined' && Array.isArray(ALL_KITS))
        ? ALL_KITS
        : getCountriesSafe().flatMap((c) => (c.kits || []).map((k) => ({ ...k, countryId: c.id, countryName: c.name, countryFlag: c.flag, confed: c.confed })));
    const extra = [
      ...(Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : []),
      ...(Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
    ];
    const seen = new Set();
    const out = [];
    for (const k of [...base, ...extra]) {
      if (!k || !k.id || seen.has(k.id)) continue;
      seen.add(k.id);
      out.push(k);
    }
    return out;
  }
  function kitPhoto(k) {
    if (!k) return '';
    if (window.__getKitPhoto) return window.__getKitPhoto(k);
    return (window.STUDIO_PHOTOS_MAP && window.STUDIO_PHOTOS_MAP[k.id]) || k.realPhoto || '';
  }

  const VALID_GMODES = new Set(['guesser', 'career', 'squad', 'simulator', 'classic', 'album']);
  const initGSp = new URLSearchParams(location.search);
  const initRawView = initGSp.get('view') || '';
  const initUrlMode = VALID_GMODES.has(initRawView)
    ? initRawView
    : (initRawView === 'quiz' && VALID_GMODES.has(initGSp.get('mode')) ? initGSp.get('mode') : '');
  let activeMode = /[?#&](?:cup|clubCup)=/.test(location.href) ? 'simulator' : (initUrlMode || window.__gameMode || 'guesser');
  window.__gameMode=activeMode;
  window.__showGame=mode=>{
    if(activeMode!==mode){
      activeMode=window.__gameMode=mode;
      window.__kitRouter?.setSubParams('quiz', {}, false);
      renderHub();
    }else if(mode==='simulator')window.CupGame?.route()
  };
  window.__applyQuizUrl = (sp) => {
    const rv = sp.get('view') || '';
    const m = /[?#&](?:cup|clubCup)=/.test(location.href)
      ? 'simulator'
      : (VALID_GMODES.has(rv) ? rv : (VALID_GMODES.has(sp.get('mode')) ? sp.get('mode') : 'guesser'));
    activeMode = window.__gameMode = m;
    renderHub();
  };

  // ==========================================================================
  // 1. KIT GUESSER (WORDLE HÀNG NGÀY + CHẾ ĐỘ VÔ TẬN)
  // ==========================================================================
  const kitDate=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'});
  let TODAY_KEY=kitDate();
  const regions=new Intl.DisplayNames(['vi'],{type:'region'});
  const kitCountries=getCountriesSafe().map(c=>{
    const iso=[...c.flag].map(x=>String.fromCharCode(x.codePointAt(0)-127397)).join('');
    const vi=/^[A-Z]{2}$/.test(iso)?regions.of(iso):'';
    const name=c.name===c.nameEn&&vi?vi:c.name;
    const keys=[name,c.name,vi,c.nameEn,c.id,c.fifaCode,c.federationCode].map(norm).filter(Boolean);
    return {...c,name,keys};
  }).sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  function suggestions(input){
    const q=norm(input);
    return kitCountries.filter(c=>c.keys.some(key=>key.includes(q)))
      .sort((a,b)=>Number(b.keys.some(k=>k.startsWith(q)))-Number(a.keys.some(k=>k.startsWith(q))));
  }
  const LS_GUESSER = 'fh_kit_guesser_stats_v1';

  function loadGuesserStats() {
    try { return JSON.parse(localStorage.getItem(LS_GUESSER)) || { streak: 0, best: 0, solved: 0, dailyDone: '' }; }
    catch (_) { return { streak: 0, best: 0, solved: 0, dailyDone: '' }; }
  }
  function saveGuesserStats(s) {
    try { localStorage.setItem(LS_GUESSER, JSON.stringify(s));window.FHGuest?.save(LS_GUESSER); } catch (_) {}
  }

  const guesserPool = getAllKits().filter((k) => {
    const ph = kitPhoto(k);
    return !k.isClubKit && ph && k.year >= 1916 && ['UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'].includes(k.confed);
  });

  // --- CHẾ ĐỘ ĐOÁN ÁO ĐẤU CÂU LẠC BỘ (CLUB KIT GUESSER — QUỐC TẾ & CLB VIỆT NAM 26/27) ---
  let guesserScope = 'nations'; // 'nations' | 'clubs' | 'world-clubs' | 'vn-clubs'
  const isClubGuesserScope = (sc) => sc === 'clubs' || sc === 'world-clubs' || sc === 'vn-clubs';
  const LS_CLUB_GUESSER = 'fh_club_kit_guesser_stats_v1';
  function loadClubGuesserStats() {
    try { return JSON.parse(localStorage.getItem(LS_CLUB_GUESSER)) || { streak: 0, best: 0, solved: 0 }; }
    catch (_) { return { streak: 0, best: 0, solved: 0 }; }
  }
  function saveClubGuesserStats(s) {
    try { localStorage.setItem(LS_CLUB_GUESSER, JSON.stringify(s)); window.FHGuest?.save(LS_CLUB_GUESSER); } catch (_) {}
  }
  function formatSeasonFromYear(y) {
    const yr = Number(y) || 2026;
    const a = String(yr % 100).padStart(2, '0');
    const b = String((yr + 1) % 100).padStart(2, '0');
    return `${a}/${b}`;
  }
  function parseClubSeasonOrYearInput(val) {
    const raw = String(val || '').trim();
    const mSlash = raw.match(/^(\d{2}|\d{4})\s*[/-]\s*(\d{2}|\d{4})$/);
    if (mSlash) {
      let y1 = parseInt(mSlash[1], 10);
      if (y1 < 100) y1 += y1 >= 50 ? 1900 : 2000;
      return y1;
    }
    const yr = parseInt(raw, 10);
    return Number.isFinite(yr) ? yr : NaN;
  }
  function getClubEntities(scopeOverride) {
    const sc = scopeOverride || guesserScope;
    const rawClubs = sc === 'world-clubs'
      ? (Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS : [])
      : sc === 'vn-clubs'
        ? (Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [])
        : [
            ...(Array.isArray(window.CLUB_KITS_CLUBS) ? window.CLUB_KITS_CLUBS : []),
            ...(Array.isArray(window.VN_CLUB_KITS_CLUBS) ? window.VN_CLUB_KITS_CLUBS : [])
          ];
    const seen = new Set();
    const clubs = rawClubs.filter((c) => {
      const k = c.id || norm(c.name);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    return clubs.map((c) => {
      const keys = [c.name, c.nameEn, c.nickname, c.federationCode, c.fifaCode, c.leagueBadge, c.id.replace(/^(vn-)?club-/, '')]
        .map(norm)
        .filter(Boolean);
      return { ...c, keys };
    }).sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  }
  function clubSuggestions(input) {
    const list = getClubEntities();
    const q = norm(input);
    if (!q) return list;
    return list
      .filter((c) => c.keys.some((key) => key.includes(q)))
      .sort((a, b) => Number(b.keys.some((k) => k.startsWith(q))) - Number(a.keys.some((k) => k.startsWith(q))));
  }
  function getClubGuesserPool(scopeOverride) {
    const sc = scopeOverride || guesserScope;
    const raw = sc === 'world-clubs'
      ? (Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : [])
      : sc === 'vn-clubs'
        ? (Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
        : [
            ...(Array.isArray(window.ALL_CLUB_KITS) ? window.ALL_CLUB_KITS : []),
            ...(Array.isArray(window.ALL_VN_CLUB_KITS) ? window.ALL_VN_CLUB_KITS : [])
          ];
    return raw.filter((k) => Boolean(kitPhoto(k)));
  }
  function pickRandomClubKit(excludeId) {
    const pool = getClubGuesserPool();
    if (!pool.length) return null;
    const filtered = excludeId && pool.length > 1 ? pool.filter((k) => k.id !== excludeId) : pool;
    return filtered[Math.floor(Math.random() * filtered.length)];
  }
  const cgState = {
    target: null,
    guesses: [],
    maxTries: 5,
    status: 'playing',
    hintLevel: 0,
    clubInput: '',
    yearInput: '2025',
    errMsg: '',
    stats: loadClubGuesserStats()
  };
  function startNewClubRound() {
    cgState.target = pickRandomClubKit(cgState.target?.id);
    cgState.guesses = [];
    cgState.status = 'playing';
    cgState.hintLevel = 0;
    cgState.clubInput = '';
    cgState.yearInput = '2025';
    cgState.errMsg = '';
  }
  startNewClubRound();

  function submitClubGuess() {
    if (!cgState.target) cgState.target = pickRandomClubKit();
    if (cgState.status !== 'playing' || !cgState.target) return;
    const cInpEl = root.querySelector('#gmClubInp');
    const yInpEl = root.querySelector('#gmClubYearInp');
    if (cInpEl) cgState.clubInput = cInpEl.value;
    if (yInpEl) cgState.yearInput = yInpEl.value;

    const q = norm(cgState.clubInput);
    const matches = clubSuggestions(q);
    const matchedClub = matches.find((c) => c.keys.includes(q)) || (q.length >= 2 && matches.length === 1 ? matches[0] : null);
    const yr = parseClubSeasonOrYearInput(cgState.yearInput);
    if (!matchedClub) {
      cgState.errMsg = `Không tìm thấy CLB "${cgState.clubInput || ''}". Hãy chọn từ danh sách gợi ý (vd: Real Madrid, Man Utd, Boca Juniors, Buriram United...).`;
      renderHub();
      return;
    }
    if (isNaN(yr) || yr < 1970 || yr > 2026) {
      cgState.errMsg = 'Vui lòng chọn mùa giải hợp lệ (từ 1970/71 đến 26/27).';
      renderHub();
      return;
    }
    cgState.errMsg = '';
    const targetClub = getClubEntities().find((c) => c.id === cgState.target.countryId);
    const clubHit = matchedClub.id === cgState.target.countryId;
    const nearClub = !clubHit && (matchedClub.leagueBadge === targetClub?.leagueBadge || matchedClub.fifaCode === cgState.target.fifaCode || matchedClub.confed === cgState.target.confed);
    const yearDiff = yr - cgState.target.year;

    cgState.guesses.push({
      clubName: matchedClub.name,
      leagueBadge: matchedClub.leagueBadge,
      confed: matchedClub.confed,
      fifaCode: matchedClub.fifaCode,
      year: yr,
      season: formatSeasonFromYear(yr),
      clubHit,
      nearClub,
      yearDiff
    });

    if (clubHit && Math.abs(yearDiff) <= 1) {
      cgState.status = 'won';
      cgState.stats.solved += 1;
      cgState.stats.streak += 1;
      cgState.stats.best = Math.max(cgState.stats.best, cgState.stats.streak);
      saveClubGuesserStats(cgState.stats);
    } else if (cgState.guesses.length >= cgState.maxTries) {
      cgState.status = 'lost';
      cgState.stats.streak = 0;
      saveClubGuesserStats(cgState.stats);
    }
    cgState.clubInput = '';
    renderHub();
  }

  function pickDailyKit() {
    return window.FHGuest ? null : window.GuestRules.pickKit(guesserPool,TODAY_KEY);
  }

  const gState = {
    target: pickDailyKit(),
    guesses: [], // { countryName, countryId, confed, year, countryHit, confedHit, yearDiff }
    maxTries: 5,
    status: 'playing', // 'playing' | 'won' | 'lost'
    hintLevel: 0,
    countryInput: '',
    yearInput: '2026',
    errMsg: '',
    stats: loadGuesserStats()
  };

  const hintCost=3;
  const kitReward=attempt=>Math.max(0,20-5*(attempt-1));
  function resetKitRound(){
    const daily=window.FHGuest ? window.FHGuest.read()?.kitDaily : window.FHWallet.read().kitDaily;
    const resume=daily?.date===TODAY_KEY;
    gState.target=resume?guesserPool.find(t=>t.id===daily.id)||pickDailyKit():pickDailyKit();
    Object.assign(gState,{guesses:[],status:'playing',hintLevel:0,countryInput:'',errMsg:'',reward:0});
    if(resume)Object.assign(gState,{guesses:daily.guesses,status:daily.status,hintLevel:daily.hintLevel,reward:daily.reward});
  }
  resetKitRound();
  function saveKitRound(wallet){
    const {guesses,status,hintLevel,reward}=gState;
    wallet.kitDaily={date:TODAY_KEY,id:gState.target.id,guesses,status,hintLevel,reward};
    window.FHWallet.store(wallet);
  }
  function refreshKitDay(){
    const today=kitDate();
    if(today===TODAY_KEY)return false;
    TODAY_KEY=today;
    window.FHGuest?.action('sync').then(()=>{
      resetKitRound();
      if(activeMode==='guesser')renderHub();
    }).catch(()=>{});
    resetKitRound();
    if(activeMode==='guesser')renderHub();
    return true;
  }
  setInterval(refreshKitDay,30000);
  window.addEventListener('focus',refreshKitDay);
  function kitWallet(){
    if(refreshKitDay())return null;
    const w=window.FHWallet.read();
    const d=w.kitDaily;
    if(d?.date===TODAY_KEY&&
      (d.id!==gState.target?.id||d.status!=='playing'||d.guesses.length!==gState.guesses.length||d.hintLevel!==gState.hintLevel)){
      resetKitRound();renderHub();return null;
    }
    return w;
  }
  let processing=false;
  async function kitAction(type,extra={}){
    if(processing)return false;
    processing=true;
    try{
      await FHGuest.action(type,{day:TODAY_KEY,target:gState.target.id,attempt:gState.guesses.length,hints:gState.hintLevel,...extra});
      return true;
    }catch(e){
      resetKitRound();gState.errMsg=e.message;renderHub();return false;
    }finally{processing=false}
  }
  window.FHGuest?.ready().then(()=>{
    resetKitRound();
    if(activeMode==='guesser')renderHub();
  }).catch(()=>{});
  async function submitGuess() {
    if (gState.status !== 'playing' || !gState.target) return;
    const cInpEl = root.querySelector('#gmCountryInp');
    const yInpEl = root.querySelector('#gmYearInp');
    if (cInpEl) gState.countryInput = cInpEl.value;
    if (yInpEl) gState.yearInput = yInpEl.value;

    const q=norm(gState.countryInput);
    const matches=suggestions(q);
    const matchedCountry=matches.find(c=>c.keys.includes(q))||(q.length>=2&&matches.length===1?matches[0]:null);
    const yr = parseInt(gState.yearInput, 10);
    if (!matchedCountry) {
      gState.errMsg = `Không tìm thấy đội tuyển "${gState.countryInput || ''}". Hãy chọn từ danh sách gợi ý (vd: Argentina, Brazil, Việt Nam, Pháp...).`;
      renderHub();
      return;
    }
    if (isNaN(yr) || yr < 1930 || yr > 2026) {
      gState.errMsg = 'Vui lòng nhập năm hợp lệ từ 1930 đến 2026.';
      renderHub();
      return;
    }
    gState.errMsg = '';

    const countryHit = matchedCountry.id === gState.target.countryId;
    const confedHit = matchedCountry.confed === gState.target.confed;
    const yearDiff = yr - gState.target.year; // > 0 means guess is too new; < 0 means too old

    const wallet=kitWallet();
    if(!wallet)return;
    if(window.FHGuest&&!await kitAction('guess',{country:matchedCountry.id,year:yr}))return;
    gState.guesses.push({
      countryName: matchedCountry.name,
      countryFlag: matchedCountry.flag,
      confed: matchedCountry.confed,
      year: yr,
      countryHit,
      confedHit,
      yearDiff
    });

    if (countryHit && Math.abs(yearDiff) <= 1) {
      gState.status = 'won';
      gState.reward=kitReward(gState.guesses.length);
      if(!window.FHGuest&&gState.reward)window.FHWallet.credit(wallet,gState.reward,`Đoán áo ĐTQG · Đúng lượt ${gState.guesses.length}`);
      gState.stats.solved += 1;
      gState.stats.streak += 1;
      gState.stats.best = Math.max(gState.stats.best, gState.stats.streak);
      gState.stats.dailyDone = TODAY_KEY;
      saveGuesserStats(gState.stats);
    } else if (gState.guesses.length >= gState.maxTries) {
      gState.status = 'lost';
      gState.stats.streak = 0;
      gState.stats.dailyDone = TODAY_KEY;
      saveGuesserStats(gState.stats);
    }
    if(!window.FHGuest)saveKitRound(wallet);
    gState.countryInput = '';
    renderHub();
  }

  function renderClubKitGuesser(scopeTabsHtml) {
    if (!cgState.target) cgState.target = pickRandomClubKit();
    const t = cgState.target;
    if (!t) return `${scopeTabsHtml}${window.fhLoadingHtml ? window.fhLoadingHtml('Đang tải kho áo đấu CLB...') : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang tải kho áo đấu CLB...</div></div>'}`;
    const ph = kitPhoto(t);
    const revealed = cgState.status !== 'playing';
    const clubObj = getClubEntities().find((c) => c.id === t.countryId);
    const targetSeason = t.season || formatSeasonFromYear(t.year);
    const curYr = parseClubSeasonOrYearInput(cgState.yearInput) || 2025;
    const curSeasonLbl = formatSeasonFromYear(curYr);

    return `
      <div class="gm-card">
        ${scopeTabsHtml}
        <div class="gm-head">
          <div>
            <span class="eyebrow">CHẾ ĐỘ VÔ TẬN • ÁO ĐẤU CLB 5 CHÂU LỤC (9X – 26/27)</span>
            <h3>Đoán Câu Lạc Bộ &amp; Mùa Giải Qua Áo Đấu Thực Tế</h3>
            <p class="muted">Logo CLB, hãng áo và nhà tài trợ ngực đã bị <strong>làm mờ</strong>! Bạn có <strong>${cgState.maxTries} lượt đoán</strong> tên CLB và mùa giải (sai số ±1 mùa giải vẫn tính thắng).</p>
          </div>
          <div class="gm-stat-pills">
            <div class="score-pill">🏟️ Kho CLB · <strong>${getClubGuesserPool().length} áo</strong></div>
            <div class="score-pill">🔥 Chuỗi CLB: <strong>${cgState.stats.streak}</strong></div>
            <div class="score-pill">🏆 Kỷ lục: <strong>${cgState.stats.best}</strong></div>
            <div class="score-pill">✅ Đã giải: <strong>${cgState.stats.solved}</strong></div>
          </div>
        </div>

        <div class="gm-sub-bar">
          <strong>♾️ Chế độ luyện tập Áo CLB không giới hạn lượt chơi mỗi ngày</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!revealed ? `<button class="btn-ghost btn-sm" id="gmClubHintBtn" ${cgState.hintLevel >= 2 ? 'disabled' : ''}>Gợi ý (${cgState.hintLevel}/2) · Miễn phí</button>` : ''}
            <button class="btn-gold btn-sm" id="gmNewClubRoundBtn">Ván CLB mới</button>
          </div>
        </div>

        <div class="gm-guesser-grid">
          <div class="gm-kit-stage ${revealed ? 'is-revealed' : ''}">
            <div class="gm-kit-canvas">
              <img loading="lazy" src="${esc(ph)}" alt="Áo đấu CLB bí ẩn" draggable="false" />
              ${!revealed ? `
                <div class="gm-blur-patch crest" title="Logo CLB đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch brand" title="Hãng sản xuất áo đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch center" title="Nhà tài trợ ngực áo đã bị che mờ"></div>
              ` : ''}
            </div>
            <div class="gm-hints-strip">
              ${cgState.hintLevel >= 1 ? `<span class="modal-tag">🌍 Khu vực: <strong>${esc(t.confed)}</strong> · Giải: <strong>${esc(clubObj?.leagueBadge || t.fifaCode)}</strong></span>` : ''}
              ${cgState.hintLevel >= 2 ? `<span class="modal-tag">🏷 Hãng: <strong>${esc(t.brandName)}</strong> · Kiểu: ${esc(t.type)}</span>` : ''}
              ${revealed ? `<span class="modal-tag" style="border-color:var(--gold);color:var(--gold-bright);">🎯 Đáp án: CLB ${esc(t.countryName)} · Mùa ${esc(targetSeason)} (${esc(t.brandName)})</span>` : ''}
            </div>
          </div>

          <div class="gm-guess-panel">
            ${!revealed ? `
              <form id="gmClubGuessForm" class="gm-guess-form">
                <div class="gm-field">
                  <label for="gmClubInp">1. Chọn / Gõ tên Câu lạc bộ</label>
                  <input type="text" id="gmClubInp" role="combobox" aria-autocomplete="list" aria-controls="gmClubOptions" aria-expanded="false" value="${esc(cgState.clubInput).replaceAll('"', '&quot;')}" placeholder="Ví dụ: Real Madrid, Man Utd, Buriram United, Jeonbuk..." autocomplete="off" required />
                  <div id="gmClubOptions" role="listbox" hidden></div>
                </div>
                <div class="gm-field">
                  <label for="gmClubYearInp">2. Đoán Mùa giải: <strong id="gmClubYearVal" class="gold-text">Mùa ${esc(curSeasonLbl)}</strong></label>
                  <div class="gm-year-row">
                    <input type="range" id="gmClubYearRange" min="1988" max="2026" value="${curYr}" />
                    <input type="text" id="gmClubYearInp" value="${esc(curSeasonLbl)}" placeholder="vd: 98/99, 25/26, 26/27" style="width:92px;text-align:center;" required />
                  </div>
                </div>
                <button type="submit" class="btn-gold">Kiểm tra đáp án CLB (Lượt ${cgState.guesses.length + 1}/${cgState.maxTries})</button>
                ${cgState.errMsg ? `<div class="gm-err-msg">⚠️ ${esc(cgState.errMsg)}</div>` : ''}
              </form>` : `
              <div class="gm-result-banner ${cgState.status}">
                <h4>${cgState.status === 'won' ? 'XUẤT SẮC! BẠN ĐÃ ĐOÁN ĐÚNG ÁO CLB!' : 'HẾT LƯỢT! ĐÁP ÁN CHÍNH XÁC LÀ:'}</h4>
                <p><strong>🏟️ CLB ${esc(t.countryName)} — Mùa ${esc(targetSeason)} (${esc(t.type)})</strong> · Hãng ${esc(t.brandName)}</p>
                <p class="muted" style="font-size:.84rem;margin-top:4px;">${esc(t.tournament)}</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                  <button class="btn-ghost btn-sm" data-open-kit="${esc(t.id)}">Xem chi tiết mẫu áo</button>
                  <button class="btn-gold btn-sm" id="gmPlayNextClubBtn">Đoán tiếp áo CLB khác →</button>
                </div>
              </div>`}

            <div class="gm-attempts-list">
              <div class="gm-att-head"><span>Lượt (${cgState.guesses.length}/${cgState.maxTries})</span><span>Câu lạc bộ</span><span>Mùa giải</span></div>
              ${cgState.guesses.map((g, i) => {
                const cCls = g.clubHit ? 'hit' : g.nearClub ? 'near' : 'miss';
                const yCls = Math.abs(g.yearDiff) <= 1 ? 'hit' : Math.abs(g.yearDiff) <= 4 ? 'near' : 'miss';
                const yArrow = g.yearDiff === 0 ? '✓' : g.yearDiff > 0 ? '↓ Xưa hơn' : '↑ Mới hơn';
                return `
                  <div class="gm-att-row">
                    <span class="gm-att-idx">#${i + 1}</span>
                    <span class="gm-cell ${cCls}"><span class="gm-cell-main">🏟️ <span>${esc(g.clubName)}</span></span> <small>(${esc(g.leagueBadge || g.confed)})</small></span>
                    <span class="gm-cell ${yCls}"><strong>${esc(g.season)}</strong> <small>${yArrow}</small></span>
                  </div>`;
              }).join('')}
              ${Array.from({ length: Math.max(0, cgState.maxTries - cgState.guesses.length) }).map((_, i) => `
                <div class="gm-att-row empty"><span class="gm-att-idx">#${cgState.guesses.length + i + 1}</span><span class="gm-cell">—</span><span class="gm-cell">—</span></div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderKitGuesser() {
    const scopeTabsHtml = `
      <div class="gm-scope-switch" id="gmGuesserScopeBar" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <button type="button" class="chip ${guesserScope === 'nations' ? 'active' : ''}" data-gscope="nations">Đoán Áo ĐTQG (Thử thách Ngày)</button>
        <button type="button" class="chip ${guesserScope === 'clubs' ? 'active' : ''}" data-gscope="clubs">Tất Cả CLB (${getClubGuesserPool('clubs').length} áo)</button>
        <button type="button" class="chip ${guesserScope === 'world-clubs' ? 'active' : ''}" data-gscope="world-clubs">CLB Thế Giới (${getClubGuesserPool('world-clubs').length} áo)</button>
        <button type="button" class="chip ${guesserScope === 'vn-clubs' ? 'active' : ''}" data-gscope="vn-clubs">CLB Việt Nam (${getClubGuesserPool('vn-clubs').length} áo)</button>
      </div>`;
    if (isClubGuesserScope(guesserScope)) return renderClubKitGuesser(scopeTabsHtml);
    const t = gState.target;
    if (!t) return window.fhLoadingHtml ? window.fhLoadingHtml('Đang tải kho áo đấu...') : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang tải kho áo đấu...</div></div>';
    const ph = kitPhoto(t);
    const revealed = gState.status !== 'playing';
    const answer=kitCountries.find(c=>c.id===t.countryId)?.name||t.countryName;

    return `
      <div class="gm-card">
        ${scopeTabsHtml}
        <div class="gm-head">
          <div>
            <span class="eyebrow">WORDLE BÓNG ĐÁ • MỖI NGÀY 1 CHIẾC ÁO</span>
            <h3>Đoán Đội Tuyển &amp; Năm Phát Hành Qua Áo Đấu</h3>
            <p class="muted">Logo đội tuyển và logo hãng sản xuất đã bị <strong>làm mờ</strong>! Bạn có <strong>${gState.maxTries} lượt đoán</strong> tên ĐTQG và năm phát hành (sai số ±1 năm vẫn tính thắng).</p>
          </div>
          <div class="gm-stat-pills">
            <div class="score-pill">Ví · <strong id="kitPoints">${window.FHWallet.read().points} điểm</strong></div>
            <div class="score-pill">🔥 Chuỗi: <strong>${gState.stats.streak}</strong></div>
            <div class="score-pill">🏆 Kỷ lục: <strong>${gState.stats.best}</strong></div>
            <div class="score-pill">✅ Đã giải: <strong>${gState.stats.solved}</strong></div>
          </div>
        </div>

        <div class="gm-sub-bar">
          <strong>📅 Thử thách ${TODAY_KEY.slice(8)}/${TODAY_KEY.slice(5,7)} · 1 ván mỗi ngày</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!revealed ? `<button class="btn-ghost btn-sm" id="gmHintBtn" ${gState.hintLevel >= 2 ? 'disabled' : ''}>Gợi ý (${gState.hintLevel}/2) · −3 điểm</button>` : ''}

          </div>
        </div>

        <div class="gm-guesser-grid">
          <div class="gm-kit-stage ${revealed ? 'is-revealed' : ''}">
            <div class="gm-kit-canvas">
              <img loading="lazy" src="${esc(ph)}" alt="Áo đấu bí ẩn" draggable="false" />
              ${!revealed ? `
                <div class="gm-blur-patch crest" title="Logo đội tuyển đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch brand" title="Nhà tài trợ áo đã bị che mờ"><span>?</span></div>
                <div class="gm-blur-patch center" title="Vùng ngực áo đã bị che mờ"></div>
              ` : ''}
            </div>
            <div class="gm-hints-strip">
              ${gState.hintLevel >= 1 ? `<span class="modal-tag">🌍 Châu lục: <strong>${esc(t.confed)}</strong></span>` : ''}
              ${gState.hintLevel >= 2 ? `<span class="modal-tag">🏷 Hãng: <strong>${esc(t.brandName)}</strong> · Kiểu: ${esc(t.type)}</span>` : ''}
              ${revealed ? `<span class="modal-tag" style="border-color:var(--gold);color:var(--gold-bright);">🎯 Đáp án: ${esc(t.countryFlag)} ${esc(answer)} · ${t.year} (${esc(t.brandName)})</span>` : ''}
            </div>
          </div>

          <div class="gm-guess-panel">
            ${!revealed ? `
              <form id="gmGuessForm" class="gm-guess-form">
                <div class="gm-field">
                  <label for="gmCountryInp">1. Chọn / Gõ tên Đội tuyển Quốc gia</label>
                  <input type="text" id="gmCountryInp" role="combobox" aria-autocomplete="list" aria-controls="gmCountryOptions" aria-expanded="false" value="${esc(gState.countryInput).replaceAll('"','&quot;')}" placeholder="Ví dụ: Brazil, Việt Nam, Pháp, Croatia..." autocomplete="off" required />
                  <div id="gmCountryOptions" role="listbox" hidden></div>
                </div>
                <div class="gm-field">
                  <label for="gmYearInp">2. Đoán Năm phát hành: <strong id="gmYearVal" class="gold-text">${esc(gState.yearInput)}</strong></label>
                  <div class="gm-year-row">
                    <input type="range" id="gmYearRange" min="1966" max="2026" value="${esc(gState.yearInput)}" />
                    <input type="number" id="gmYearInp" min="1930" max="2026" value="${esc(gState.yearInput)}" required />
                  </div>
                </div>
                <button type="submit" class="btn-gold">Kiểm tra đáp án (Lượt ${gState.guesses.length + 1}/${gState.maxTries}) · +${kitReward(gState.guesses.length+1)} điểm</button>
                ${gState.errMsg ? `<div class="gm-err-msg">⚠️ ${esc(gState.errMsg)}</div>` : ''}
              </form>` : `
              <div class="gm-result-banner ${gState.status}">
                <h4>${gState.status === 'won' ? 'XUẤT SẮC! BẠN ĐÃ ĐOÁN ĐÚNG!' : 'HẾT LƯỢT! ĐÁP ÁN CHÍNH XÁC LÀ:'}</h4>
                <p>Thưởng <strong>+${gState.reward} điểm</strong> · Gợi ý −${gState.hintLevel*hintCost} điểm</p>
                <p><strong>${esc(t.countryFlag)} ${esc(answer)} — ${t.year} (${esc(t.type)})</strong> · Hãng ${esc(t.brandName)}</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                  <button class="btn-ghost btn-sm" data-open-kit="${esc(t.id)}">Xem chi tiết mẫu áo</button>
                  <span>Quay lại ngày mai để đoán áo mới.</span>
                </div>
              </div>`}

            <div class="gm-attempts-list">
              <div class="gm-att-head"><span>Lượt (${gState.guesses.length}/${gState.maxTries})</span><span>Đội tuyển</span><span>Năm</span></div>
              ${gState.guesses.map((g, i) => {
                const cCls = g.countryHit ? 'hit' : g.confedHit ? 'near' : 'miss';
                const yCls = Math.abs(g.yearDiff) <= 1 ? 'hit' : Math.abs(g.yearDiff) <= 5 ? 'near' : 'miss';
                const yArrow = g.yearDiff === 0 ? '✓' : g.yearDiff > 0 ? '↓ Cũ hơn' : '↑ Mới hơn';
                return `
                  <div class="gm-att-row">
                    <span class="gm-att-idx">#${i + 1}</span>
                    <span class="gm-cell ${cCls}"><span class="gm-cell-main">${esc(g.countryFlag)} <span>${esc(g.countryName)}</span></span> <small>(${esc(g.confed)})</small></span>
                    <span class="gm-cell ${yCls}"><strong>${g.year}</strong> <small>${yArrow}</small></span>
                  </div>`;
              }).join('')}
              ${Array.from({ length: Math.max(0, gState.maxTries - gState.guesses.length) }).map((_, i) => `
                <div class="gm-att-row empty"><span class="gm-att-idx">#${gState.guesses.length + i + 1}</span><span class="gm-cell">—</span><span class="gm-cell">—</span></div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  // ==========================================================================
  // 2. DREAM SQUAD BUILDER (KÉO THẢ 200+ HUYỀN THOẠI + CHỌN ÁO ĐẤU + XUẤT PNG WATERMARK)
  // ==========================================================================
  const FORMATIONS = {
    '4-3-3': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'LB', x: 16, y: 71 }, { role: 'CB', x: 38, y: 74 }, { role: 'CB', x: 62, y: 74 }, { role: 'RB', x: 84, y: 71 },
      { role: 'CM', x: 26, y: 49 }, { role: 'CDM', x: 50, y: 54 }, { role: 'CM', x: 74, y: 49 },
      { role: 'LW', x: 20, y: 24 }, { role: 'ST', x: 50, y: 18 }, { role: 'RW', x: 80, y: 24 }
    ],
    '4-4-2': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'LB', x: 16, y: 72 }, { role: 'CB', x: 38, y: 75 }, { role: 'CB', x: 62, y: 75 }, { role: 'RB', x: 84, y: 72 },
      { role: 'LM', x: 16, y: 48 }, { role: 'CM', x: 39, y: 51 }, { role: 'CM', x: 61, y: 51 }, { role: 'RM', x: 84, y: 48 },
      { role: 'ST', x: 37, y: 21 }, { role: 'ST', x: 63, y: 21 }
    ],
    '3-5-2': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'CB', x: 25, y: 74 }, { role: 'CB', x: 50, y: 76 }, { role: 'CB', x: 75, y: 74 },
      { role: 'LWB', x: 14, y: 50 }, { role: 'CM', x: 34, y: 53 }, { role: 'CAM', x: 50, y: 42 }, { role: 'CM', x: 66, y: 53 }, { role: 'RWB', x: 86, y: 50 },
      { role: 'ST', x: 37, y: 20 }, { role: 'ST', x: 63, y: 20 }
    ],
    '4-2-3-1': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'LB', x: 16, y: 72 }, { role: 'CB', x: 38, y: 75 }, { role: 'CB', x: 62, y: 75 }, { role: 'RB', x: 84, y: 72 },
      { role: 'CDM', x: 37, y: 56 }, { role: 'CDM', x: 63, y: 56 },
      { role: 'LAM', x: 20, y: 36 }, { role: 'CAM', x: 50, y: 37 }, { role: 'RAM', x: 80, y: 36 },
      { role: 'ST', x: 50, y: 17 }
    ],
    '3-4-3': [
      { role: 'GK', x: 50, y: 89 },
      { role: 'CB', x: 25, y: 74 }, { role: 'CB', x: 50, y: 76 }, { role: 'CB', x: 75, y: 74 },
      { role: 'LM', x: 16, y: 49 }, { role: 'CM', x: 39, y: 52 }, { role: 'CM', x: 61, y: 52 }, { role: 'RM', x: 84, y: 49 },
      { role: 'LW', x: 20, y: 23 }, { role: 'ST', x: 50, y: 18 }, { role: 'RW', x: 80, y: 23 }
    ]
  };

  const allPlayers = window.FHPlayers;
  function squadName(p) {
    const preferred = {
      messi: 'Messi', 'cristiano-ronaldo': 'C. Ronaldo', 'ronaldo-r9': 'Ronaldo R9',
      'de-bruyne': 'De Bruyne', 'van-dijk': 'Van Dijk', 'van-der-sar': 'Van der Sar',
      'van-basten': 'Van Basten', 'ruud-van-nistelrooy': 'Van Nistelrooy', 'robin-van-persie': 'Van Persie',
      'carlos-alberto': 'Carlos Alberto', 'nilton-santos': 'Nílton Santos', 'djalma-santos': 'Djalma Santos',
      'roberto-carlos': 'R. Carlos', 'roberto-baggio': 'R. Baggio', 'roberto-rivellino': 'Rivellino',
      'del-piero': 'Del Piero', 'di-stefano': 'Di Stéfano', 'di-maria': 'Di María',
      'bobby-charlton': 'B. Charlton', 'bobby-moore': 'Bobby Moore', 'george-best': 'George Best',
      'gerd-muller': 'Gerd Müller', 'muller-thomas': 'T. Müller', 'luis-suarez-esp': 'Luis Suárez',
      'kenny-dalglish': 'Dalglish', 'gordon-banks': 'Gordon Banks', 'sepp-maier': 'Sepp Maier',
      'walter-zenga': 'W. Zenga', 'jose-luis-chilavert': 'Chilavert', 'fabien-barthez': 'Barthez',
      'thibaut-courtois': 'Courtois', 'alisson-becker': 'Alisson', 'emiliano-martinez': 'Emi Martínez',
      'paul-breitner': 'Breitner', 'daniel-passarella': 'Passarella', 'gaetano-scirea': 'Scirea',
      'ronald-koeman': 'R. Koeman', 'marcel-desailly': 'Desailly', 'lilian-thuram': 'Thuram',
      'john-terry': 'John Terry', 'rio-ferdinand': 'Ferdinand', 'nemanja-vidic': 'Vidić',
      'ashley-cole': 'Ashley Cole', 'dani-alves': 'Dani Alves', 'giorgio-chiellini': 'Chiellini',
      'gerard-pique': 'Piqué', 'johan-neeskens': 'Neeskens', 'falcao-paulo': 'Falcão',
      'frank-rijkaard': 'Rijkaard', 'michael-laudrup': 'M. Laudrup', 'gheorghe-hagi': 'G. Hagi',
      'carlos-valderrama': 'Valderrama', 'jay-jay-okocha': 'Okocha', 'roy-keane': 'Roy Keane',
      'patrick-vieira': 'Vieira', 'claude-makelele': 'Makélélé', 'juan-roman-riquelme': 'Riquelme',
      'wesley-sneijder': 'Sneijder', 'bastian-schweinsteiger': 'Schweinsteiger', 'cesc-fabregas': 'Fàbregas',
      'yaya-toure': 'Yaya Touré', 'franck-ribery': 'Ribéry', 'david-silva': 'David Silva',
      'keisuke-honda': 'K. Honda', 'giuseppe-meazza': 'G. Meazza', 'josef-bican': 'J. Bican',
      'sandor-kocsis': 'S. Kocsis', 'just-fontaine': 'Fontaine', 'gigi-riva': 'Gigi Riva',
      'grzegorz-lato': 'G. Lato', 'mario-kempes': 'M. Kempes', 'ian-rush': 'Ian Rush',
      'gary-lineker': 'Lineker', 'jurgen-klinsmann': 'Klinsmann', 'davor-suker': 'D. Šuker',
      'roger-milla': 'Roger Milla', 'abedi-pele': 'Abedi Pele', 'ali-daei': 'Ali Daei',
      'henrik-larsson': 'H. Larsson', 'filippo-inzaghi': 'F. Inzaghi', 'landon-donovan': 'Donovan',
      'le-cong-vinh': 'Công Vinh', 'antoine-griezmann': 'Griezmann', 'eden-hazard': 'E. Hazard',
      'sadio-mane': 'Sadio Mané', 'son-heung-min': 'Son H.M.', 'park-ji-sung': 'Park Ji-sung',
      'cha-bum-kun': 'Cha Bum-kun', 'oliver-kahn': 'Oliver Kahn', 'dino-zoff': 'Dino Zoff'
    };
    if (preferred[p.id]) return preferred[p.id];
    const words = p.name.split(' ');
    if (p.name.length <= 12 || words.length === 1) return p.name;
    return words[0][0] + '. ' + words.at(-1);
  }
  const playerById = new Map(allPlayers.map((p) => [p.id, p]));
  const kitsListAll = getAllKits();
  const defaultSquadKit = kitsListAll.find((k) => /brazil.*1970|bra.*2026|argentina.*2022/i.test(k.id)) || kitsListAll[0] || null;

  const DREAM_XI_PRESETS = {
    ballondor: {
      label: '🏆 Ballon d\'Or Dream XI',
      name: 'BALLON D\'OR DREAM TEAM MỌI THỜI ĐẠI',
      formation: '3-4-3',
      slots: ['yashin', 'maldini', 'beckenbauer', 'carlos-alberto', 'maradona', 'matthaus', 'xavi', 'pele', 'cristiano-ronaldo', 'ronaldo-r9', 'messi']
    },
    selecao: {
      label: '🇧🇷 Selecao Bất Tử',
      name: 'BRAZIL — SELECAO HUYỀN THOẠI',
      formation: '4-3-3',
      slots: ['alisson-becker', 'nilton-santos', 'roberto-carlos', 'carlos-alberto', 'cafu', 'didi', 'zico', 'ronaldinho', 'garrincha', 'pele', 'ronaldo-r9']
    },
    seriea: {
      label: '🇮🇹 Thánh Địa Serie A',
      name: 'HUYỀN THOẠI SERIE A & CATENACCIO',
      formation: '4-3-3',
      slots: ['buffon', 'maldini', 'baresi', 'nesta', 'cannavaro', 'frank-rijkaard', 'pirlo', 'zidane', 'roberto-baggio', 'van-basten', 'maradona']
    },
    epl: {
      label: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Đế Chế Ngoại Hạng',
      name: 'PREMIER LEAGUE ALL-TIME DREAM XI',
      formation: '4-3-3',
      slots: ['schmeichel', 'ashley-cole', 'john-terry', 'rio-ferdinand', 'nemanja-vidic', 'patrick-vieira', 'roy-keane', 'de-bruyne', 'cristiano-ronaldo', 'henry', 'salah']
    }
  };

  const sqState = {
    teamName: 'DREAM XI — HUYỀN THOẠI THẾ GIỚI',
    formation: '4-3-3',
    slots: ['buffon', 'roberto-carlos', 'maldini', 'beckenbauer', 'cafu', 'iniesta', 'zidane', 'xavi', 'cristiano-ronaldo', 'pele', 'messi']
      .map((id) => (playerById.has(id) ? id : null)),
    selectedSlot: 0,
    playerSearch: '',
    posFilter: 'ALL',
    eraFilter: 'ALL',
    kitId: defaultSquadKit ? defaultSquadKit.id : '',
    kitSearch: '',
    kitCat: 'ALL', // 'ALL' | 'NT' | 'CLUB' | 'VN'
    exporting: false
  };

  function loadImgForCanvas(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function exportSquadPng() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1520;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, 1520);
    bg.addColorStop(0, '#09111f');
    bg.addColorStop(1, '#061912');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 1520);

    // Header band
    ctx.fillStyle = 'rgba(245, 196, 81, 0.12)';
    ctx.fillRect(0, 0, 1200, 170);
    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 26px Oswald, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('FOOTBALL HERITAGE • DREAM SQUAD BUILDER', 48, 56);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px Oswald, sans-serif';
    ctx.fillText((sqState.teamName || 'DREAM XI').slice(0, 34).toUpperCase(), 48, 118);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 22px sans-serif';
    ctx.fillText(`Sơ đồ chiến thuật: ${sqState.formation}  ·  ${sqState.slots.filter(Boolean).length}/11 Huyền thoại`, 48, 152);

    // Selected jersey preview top-right
    const kit = getAllKits().find((k) => k.id === sqState.kitId);
    if (kit) {
      const kImg = await loadImgForCanvas(kitPhoto(kit));
      if (kImg) {
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.strokeStyle = 'rgba(245,196,81,0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(960, 18, 196, 136, 16);
        ctx.fill();
        ctx.stroke();
        const sc = Math.min(120 / kImg.width, 96 / kImg.height);
        const dw = kImg.width * sc, dh = kImg.height * sc;
        ctx.drawImage(kImg, 960 + (196 - dw) / 2, 26 + (96 - dh) / 2, dw, dh);
        ctx.fillStyle = '#ffd978';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${kit.countryName} ${kit.season || kit.year}`, 1058, 144);
        ctx.restore();
      }
    }

    // Tactical Pitch rectangle
    const px = 56, py = 200, pw = 1088, ph = 1210;
    const pGrad = ctx.createLinearGradient(px, py, px, py + ph);
    pGrad.addColorStop(0, '#0f5132');
    pGrad.addColorStop(0.5, '#146c43');
    pGrad.addColorStop(1, '#0d472c');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 26);
    ctx.fill();

    // Grass stripes
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i < 10; i += 2) {
      ctx.fillRect(px, py + i * (ph / 10), pw, ph / 10);
    }

    // Pitch lines
    ctx.strokeStyle = 'rgba(255,255,255,0.38)';
    ctx.lineWidth = 3;
    ctx.strokeRect(px + 20, py + 20, pw - 40, ph - 40);
    ctx.beginPath();
    ctx.moveTo(px + 20, py + ph / 2);
    ctx.lineTo(px + pw - 20, py + ph / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + pw / 2, py + ph / 2, 110, 0, Math.PI * 2);
    ctx.stroke();
    // Penalty boxes
    ctx.strokeRect(px + pw / 2 - 210, py + 20, 420, 150);
    ctx.strokeRect(px + pw / 2 - 210, py + ph - 170, 420, 150);

    // Draw players
    const coords = FORMATIONS[sqState.formation] || FORMATIONS['4-3-3'];
    for (let i = 0; i < coords.length; i++) {
      const c = coords[i];
      const cx = px + (c.x / 100) * pw;
      const cy = py + (c.y / 100) * ph;
      const pid = sqState.slots[i];
      const pl = pid ? playerById.get(pid) : null;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 56, 0, Math.PI * 2);
      ctx.fillStyle = '#0c1526';
      ctx.fill();
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = pl ? '#f5c451' : 'rgba(255,255,255,0.35)';
      ctx.stroke();

      if (pl) {
        const img = await loadImgForCanvas(`assets/people/legends/${pl.id}.webp?v=11`);
        if (img) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, 53, 0, Math.PI * 2);
          ctx.clip();
          const sc = Math.max(106 / img.width, 106 / img.height);
          const dw = img.width * sc, dh = img.height * sc;
          ctx.drawImage(img, cx - dw / 2, cy - dh * 0.35, dw, dh);
          ctx.restore();
        }
        // Shirt number badge
        ctx.fillStyle = '#f5c451';
        ctx.beginPath();
        ctx.arc(cx + 42, cy - 38, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#090d16';
        ctx.font = 'bold 17px Oswald, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`#${pl.shirtNumber || ''}`, cx + 42, cy - 32);

        // Name pill
        ctx.fillStyle = 'rgba(7, 11, 20, 0.88)';
        ctx.beginPath();
        ctx.roundRect(cx - 88, cy + 56, 176, 36, 10);
        ctx.fill();
        ctx.strokeStyle = 'rgba(245,196,81,0.5)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(squadName(pl), cx, cy + 80, 158);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.font = 'bold 20px Oswald, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(c.role, cx, cy + 7);
      }
      ctx.restore();
    }

    // Bottom Watermark Banner
    ctx.fillStyle = 'rgba(7, 11, 20, 0.92)';
    ctx.fillRect(0, 1438, 1200, 82);
    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 26px Oswald, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★  FOOTBALL HERITAGE  •  BÁCH KHOA BÓNG ĐÁ THẾ GIỚI  •  CHIA SẺ ĐỘI HÌNH TRONG MƠ  ★', 600, 1488);

    const a = document.createElement('a');
    a.download = `dream-xi-${sqState.formation}-footballheritage.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  }

  function renderSquadBuilder() {
    const coords = FORMATIONS[sqState.formation] || FORMATIONS['4-3-3'];
    const usedIds = new Set(sqState.slots.filter(Boolean));
    const pq = norm(sqState.playerSearch);
    const availPlayers = allPlayers.filter((p) => {
      if (sqState.posFilter !== 'ALL' && p.pos !== sqState.posFilter) return false;
      if (sqState.eraFilter !== 'ALL' && p.era !== sqState.eraFilter) return false;
      if (pq) {
        const clubStr = (p.clubs || []).map((c) => c.name).join(' ');
        if (!norm(`${p.name} ${p.fullName || ''} ${p.countryVi} #${p.shirtNumber} ${p.nickname || ''} ${clubStr}`).includes(pq)) return false;
      }
      return true;
    });
    const allSquadKits = getAllKits();
    const activeKit = allSquadKits.find((k) => k.id === sqState.kitId);
    const kq = norm(sqState.kitSearch);
    const catPool = sqState.kitCat === 'VN'
      ? allSquadKits.filter((k) => k.isVnClubKit)
      : sqState.kitCat === 'CLUB'
        ? allSquadKits.filter((k) => k.isClubKit && !k.isVnClubKit)
        : sqState.kitCat === 'NT'
          ? allSquadKits.filter((k) => !k.isClubKit)
          : allSquadKits;
    const kitChoices = kq
      ? catPool.filter((k) => norm(`${k.countryName} ${k.season || ''} ${k.year} ${k.brandName} ${k.type} ${k.federationCode || ''}`).includes(kq)).slice(0, 14)
      : sqState.kitCat !== 'ALL'
        ? catPool.slice(0, 14)
        : [
            ...allSquadKits.filter((k) => k.isVnClubKit && (k.season === '26/27' || k.year === 2026) && /^Sân nhà$/i.test(k.type)).slice(0, 5),
            ...allSquadKits.filter((k) => k.isClubKit && !k.isVnClubKit && (k.season === '26/27' || k.year === 2026) && /^Sân nhà$/i.test(k.type)).slice(0, 5),
            ...allSquadKits.filter((k) => !k.isClubKit && (k.year === 2026 || /1970|1986|1998|2002|2018|2022/.test(String(k.year)))).slice(0, 4)
          ];

    return `
      <div class="gm-card">
        <div class="gm-head">
          <div>
            <span class="eyebrow">XÂY DỰNG ĐỘI HÌNH TRONG MƠ • XUẤT ẢNH PNG</span>
            <h3>Dream Squad Builder — ${allPlayers.length} cầu thủ</h3>
            <p class="muted">Kéo thả cầu thủ từ cột bên phải vào sân (hoặc bấm chọn vị trí rồi bấm cầu thủ), chọn mẫu áo thi đấu và xuất file ảnh PNG có watermark <strong>FootballHeritage</strong> để chia sẻ Facebook/TikTok!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-ghost btn-sm" id="sqAutoBtn">Gợi ý Đội hình</button>
            <button class="btn-ghost btn-sm" id="sqSave">Lưu XI</button>
            <button class="btn-ghost btn-sm" id="sqRestore">Tải XI</button>
            <button class="btn-ghost btn-sm" id="sqClearBtn">Xóa sân</button>
            <button class="btn-gold btn-sm" id="sqExportBtn">Xuất Ảnh PNG Chia Sẻ</button>
          </div>
        </div>

        <div class="muted" id="sqMessage" role="status"></div>
        <div class="sq-controls-row">
          <input type="text" id="sqTeamNameInp" class="sq-name-inp" value="${esc(sqState.teamName)}" placeholder="Đặt tên đội hình của bạn..." maxlength="36" />
          <div class="mode-seg" id="sqFormSeg">
            ${Object.keys(FORMATIONS).map((f) => `<button class="seg-btn ${sqState.formation === f ? 'active' : ''}" data-sq-form="${f}">${f}</button>`).join('')}
          </div>
        </div>
        <div class="filter-group" id="sqPresetBar" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;align-items:center;">
          <small class="muted" style="margin-right:4px;">Đội hình mẫu nhanh:</small>
          ${Object.entries(DREAM_XI_PRESETS).map(([k, pr]) =>
            `<button type="button" class="chip sm" data-sq-preset="${k}">${pr.label}</button>`
          ).join('')}
        </div>

        <div class="sq-builder-grid">
          <div class="sq-pitch-col">
            <div class="sq-pitch" id="sqPitch">
              <div class="sq-pitch-line mid"></div>
              <div class="sq-pitch-circle"></div>
              <div class="sq-pitch-box top"></div>
              <div class="sq-pitch-box bot"></div>
              ${activeKit ? `
                <div class="sq-pitch-kit-badge" title="Mẫu áo đấu của đội">
                  <img loading="lazy" src="${esc(kitPhoto(activeKit))}" alt="" />
                  <span>${esc(activeKit.countryName)} ${esc(activeKit.season || activeKit.year)}</span>
                </div>` : ''}
              ${coords.map((c, idx) => {
                const pid = sqState.slots[idx];
                const pl = pid ? playerById.get(pid) : null;
                return `
                  <div class="sq-slot ${sqState.selectedSlot === idx ? 'selected' : ''} ${pl ? 'filled' : ''}"
                       style="left:${c.x}%;top:${c.y}%"
                       draggable="${!!pl}" data-sq-slot="${idx}">
                    <div class="sq-slot-circle">
                      ${pl
                        ? `<img loading="lazy" src="assets/people/legends/${esc(pl.id)}.webp?v=11" alt="${esc(pl.name)}" /><span class="sq-slot-num">#${esc(pl.shirtNumber)}</span>`
                        : `<span class="sq-slot-role">${c.role}</span>`}
                    </div>
                    <div class="sq-slot-name" title="${pl ? esc(pl.name) : ''}">${pl ? esc(squadName(pl)) : `Chọn ${c.role}`}</div>
                    ${pl ? `<button type="button" class="sq-slot-rm" data-sq-rm="${idx}" title="Bỏ cầu thủ">✕</button>` : ''}
                  </div>`;
              }).join('')}
            </div>

            <div class="sq-kit-picker-box">
              <div class="sq-kp-head">
                <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;width:100%;">
                  <strong>👕 Chọn mẫu áo đấu ĐTQG &amp; CLB cho đội hình (${allSquadKits.length.toLocaleString('vi-VN')} mẫu):</strong>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;" id="sqKitCatBar">
                    ${[['ALL', '🔥 Nổi bật'], ['VN', '🇻🇳 CLB Việt Nam'], ['CLUB', '🏟️ CLB Thế giới'], ['NT', '🌐 ĐTQG']].map(([code, lbl]) =>
                      `<button type="button" class="chip sm ${sqState.kitCat === code ? 'active' : ''}" data-sq-kcat="${code}">${lbl}</button>`
                    ).join('')}
                  </div>
                </div>
                <input type="text" id="sqKitSearch" value="${esc(sqState.kitSearch)}" placeholder="Tìm Hà Nội FC 26/27, Ninh Bình 26/27, Real Madrid 26/27, Man Utd 98/99, Việt Nam 2026..." />
              </div>
              <div class="sq-kit-strip">
                ${kitChoices.map((k) => `
                  <button type="button" class="sq-kit-opt ${sqState.kitId === k.id ? 'active' : ''}" data-sq-kit="${esc(k.id)}">
                    <img src="${esc(kitPhoto(k))}" alt="" loading="lazy" />
                    <span>${esc(k.countryName)} <b>${esc(k.season || k.year)}</b></span>
                  </button>`).join('')}
              </div>
            </div>
          </div>

          <div class="sq-roster-col">
            <div class="sq-roster-head">
              <div class="sq-roster-title-line">
                <strong>⭐ Kho ${allPlayers.length} cầu thủ</strong>
                <span class="sq-roster-cnt">${availPlayers.length}/${allPlayers.length}</span>
              </div>
              <small class="muted">Đang chọn vị trí: <b class="gold-text">#${sqState.selectedSlot + 1} (${coords[sqState.selectedSlot]?.role || ''})</b> — kéo thả hoặc bấm để đặt vào sân</small>
            </div>
            <div class="search-box sq-roster-search">
              <span class="search-icon">🔍</span>
              <input type="text" id="sqPlayerSearch" value="${esc(sqState.playerSearch)}" placeholder="Tìm tên, quốc gia, CLB, #10 (Pelé, Rijkaard, Công Vinh...)" autocomplete="off" />
            </div>
            <div class="filter-group sq-pos-filters" id="sqPosFilters">
              ${[['ALL', 'Tất cả'], ['GK', '🧤 GK'], ['DF', '🛡 DF'], ['MF', '⚙ MF'], ['FW', '⚡ FW']].map(([k, l]) =>
                `<button type="button" class="chip sm ${sqState.posFilter === k ? 'active' : ''}" data-sq-pos="${k}">${l}</button>`
              ).join('')}
            </div>
            <div class="filter-group sq-era-filters" id="sqEraFilters" style="margin-top:6px;">
              ${[['ALL', 'Mọi thời đại'], ['1950-1979', '50–79'], ['1980-1999', '80–99'], ['2000-2014', '00–14'], ['2015-2026', '15–26']].map(([k, l]) =>
                `<button type="button" class="chip sm ${sqState.eraFilter === k ? 'active' : ''}" data-sq-era="${k}">${l}</button>`
              ).join('')}
            </div>
            <div class="sq-player-list">
              ${availPlayers.length ? availPlayers.map((p) => {
                const inUse = usedIds.has(p.id);
                return `
                  <div class="sq-player-row ${inUse ? 'used' : ''}" draggable="true" data-sq-pick="${esc(p.id)}">
                    <img src="assets/people/legends/${esc(p.id)}.webp?v=11" alt="${esc(p.name)}" loading="lazy" />
                    <div class="sq-pr-meta">
                      <strong>${esc(p.name)}</strong>
                      <small>${esc(p.countryVi)} · ${esc(p.pos)} · #${esc(p.shirtNumber)}</small>
                    </div>
                    <span class="sq-pr-act">${inUse ? '✓ Đã chọn' : '+ Đặt'}</span>
                  </div>`;
              }).join('') : '<div class="sq-empty-pool muted">Không tìm thấy cầu thủ phù hợp với từ khóa / vị trí này.</div>'}
            </div>
          </div>
        </div>
      </div>`;
  }

  // ==========================================================================
  // 3. TOURNAMENT SIMULATOR (GIẢ LẬP NHÁNH ĐẤU + XUẤT ẢNH PNG)
  // ==========================================================================
  // RENDER & EVENT WIRING
  // ==========================================================================
  function renderHub(resetRosterScroll) {
    if (classicPanel) classicPanel.classList.toggle('hidden', activeMode !== 'classic');
    const savedPoolScroll = resetRosterScroll ? 0 : (root.querySelector('.sq-player-list')?.scrollTop || 0);
    const savedKitStripScroll = root.querySelector('.sq-kit-strip')?.scrollLeft || 0;

    root.innerHTML = `
      <div class="gm-mode-tabs" id="gmModeTabs">
        <button class="seg-btn ${activeMode === 'guesser' ? 'active' : ''}" data-gmode="guesser">Đoán Áo Đấu (ĐTQG &amp; CLB)</button>
        <button class="seg-btn ${activeMode === 'career' ? 'active' : ''}" data-gmode="career">Đoán Cầu Thủ (Career Path)</button>
        <button class="seg-btn ${activeMode === 'squad' ? 'active' : ''}" data-gmode="squad">Đội Hình Trong Mơ</button>
        <button class="seg-btn ${activeMode === 'simulator' ? 'active' : ''}" data-gmode="simulator">Giả Lập Nhánh Đấu</button>
        <button class="seg-btn ${activeMode === 'classic' ? 'active' : ''}" data-gmode="classic">Trắc Nghiệm 4 Đáp Án</button>
        <button class="seg-btn ${activeMode === 'album' ? 'active' : ''}" data-gmode="album">Mở pack & Album</button>
      </div>
      <div id="gmModeBody">
        ${activeMode === 'guesser' ? renderKitGuesser() : activeMode === 'career' ? (window.FHCareerPathGame ? window.FHCareerPathGame.render() : (window.fhLoadingHtml ? window.fhLoadingHtml('Đang nạp dữ liệu Career Path...') : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang nạp dữ liệu Career Path...</div></div>')) : activeMode === 'squad' ? renderSquadBuilder() : activeMode === 'simulator' ? '<div class="cup" id="cup-game"></div>' : ''}
      </div>
    `;

    if (activeMode === 'squad') {
      const nextPool = root.querySelector('.sq-player-list');
      if (nextPool && savedPoolScroll > 0) nextPool.scrollTop = savedPoolScroll;
      const nextStrip = root.querySelector('.sq-kit-strip');
      if (nextStrip && savedKitStripScroll > 0) nextStrip.scrollLeft = savedKitStripScroll;
    }

    root.querySelector('#gmModeTabs')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-gmode]');
      if (!b) return;
      activeMode = window.__gameMode = b.dataset.gmode;
      window.__kitRouter?.setSubParams('quiz', {}, false);
      renderHub();
    });

    // Kit Guesser bindings
    if (activeMode === 'guesser') {
      root.querySelector('#gmGuesserScopeBar')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-gscope]');
        if (!b) return;
        const nextScope = b.dataset.gscope || 'nations';
        const scopeChanged = nextScope !== guesserScope;
        guesserScope = nextScope;
        if (isClubGuesserScope(guesserScope) && (scopeChanged || !cgState.target)) startNewClubRound();
        renderHub();
      });
      if (isClubGuesserScope(guesserScope)) {
        root.querySelector('#gmClubHintBtn')?.addEventListener('click', () => {
          if (cgState.status !== 'playing' || cgState.hintLevel >= 2) return;
          cgState.hintLevel += 1;
          renderHub();
        });
        root.querySelector('#gmNewClubRoundBtn')?.addEventListener('click', () => {
          startNewClubRound();
          renderHub();
        });
        root.querySelector('#gmPlayNextClubBtn')?.addEventListener('click', () => {
          startNewClubRound();
          renderHub();
        });
        const cRange = root.querySelector('#gmClubYearRange');
        const cYrInp = root.querySelector('#gmClubYearInp');
        const cYrVal = root.querySelector('#gmClubYearVal');
        const clubInp = root.querySelector('#gmClubInp');
        if (clubInp) {
          const list = root.querySelector('#gmClubOptions');
          let results = [], cursor = -1;
          const hide = () => {
            list.hidden = true;
            clubInp.setAttribute('aria-expanded', 'false');
            clubInp.removeAttribute('aria-activedescendant');
          };
          const search = () => {
            cgState.clubInput = clubInp.value;
            results = clubSuggestions(clubInp.value);
            cursor = -1;
            list.innerHTML = results.map((c, i) => `<div role="option" id="clubOption${i}" data-choice="${i}">🏟️ ${esc(c.name)} <small>${esc(c.leagueBadge)} · ${esc(c.fifaCode)}</small></div>`).join('') || '<div>Không tìm thấy CLB</div>';
            list.hidden = false;
            list.scrollTop = 0;
            clubInp.setAttribute('aria-expanded', 'true');
            clubInp.removeAttribute('aria-activedescendant');
          };
          const choose = (i) => {
            clubInp.value = cgState.clubInput = results[i].name;
            hide();
          };
          list.onmousedown = (e) => e.preventDefault();
          list.onclick = (e) => {
            const option = e.target.closest('[data-choice]');
            if (option) choose(+option.dataset.choice);
          };
          clubInp.onfocus = clubInp.oninput = clubInp.oncompositionend = search;
          clubInp.onclick = () => { if (list.hidden) search(); };
          clubInp.onblur = hide;
          clubInp.onkeydown = (e) => {
            if (e.isComposing) return;
            if (e.key === 'Escape') return hide();
            if (e.key === 'Enter' && !list.hidden && cursor >= 0) { e.preventDefault(); choose(cursor); return; }
            if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
            e.preventDefault();
            if (list.hidden) search();
            if (!results.length) return;
            list.children[cursor]?.removeAttribute('aria-selected');
            cursor = e.key === 'ArrowDown' ? (cursor + 1) % results.length : cursor <= 0 ? results.length - 1 : cursor - 1;
            const option = list.children[cursor];
            option.setAttribute('aria-selected', 'true');
            clubInp.setAttribute('aria-activedescendant', option.id);
            option.scrollIntoView({ block: 'nearest' });
          };
        }
        if (cRange && cYrInp) {
          cRange.addEventListener('input', (e) => {
            cgState.yearInput = e.target.value;
            const lbl = formatSeasonFromYear(e.target.value);
            cYrInp.value = lbl;
            if (cYrVal) cYrVal.textContent = `Mùa ${lbl}`;
          });
          cYrInp.addEventListener('input', (e) => {
            cgState.yearInput = e.target.value;
            const parsed = parseClubSeasonOrYearInput(e.target.value);
            if (!isNaN(parsed) && parsed >= 1970 && parsed <= 2026) {
              cRange.value = String(parsed);
              if (cYrVal) cYrVal.textContent = `Mùa ${formatSeasonFromYear(parsed)}`;
            }
          });
        }
        root.querySelector('#gmClubGuessForm')?.addEventListener('submit', (e) => { e.preventDefault(); submitClubGuess(); });
      }
      root.querySelector('#gmHintBtn')?.addEventListener('click', async () => {
        if(gState.status!=='playing'||gState.hintLevel>=2)return;
        const wallet=kitWallet();
        if(!wallet)return;
        if(wallet.points<hintCost){
          gState.errMsg='Không đủ điểm. Mỗi gợi ý cần 3 điểm.';
        }else{
          if(window.FHGuest){
            if(await kitAction('hint')){resetKitRound();renderHub()}
            return;
          }
          window.FHWallet.credit(wallet,-hintCost,'Đoán áo ĐTQG · Gợi ý '+(gState.hintLevel+1));
          gState.hintLevel++;
          gState.errMsg='';
          saveKitRound(wallet);
        }
        renderHub();
      });
      const yrRange = root.querySelector('#gmYearRange');
      const yrInp = root.querySelector('#gmYearInp');
      const yrVal = root.querySelector('#gmYearVal');
      const cInp = root.querySelector('#gmCountryInp');
      if(cInp){
        const list=root.querySelector('#gmCountryOptions');
        let results=[],cursor=-1;
        function hide(){
          list.hidden=true;
          cInp.setAttribute('aria-expanded','false');
          cInp.removeAttribute('aria-activedescendant');
        }
        function search(){
          gState.countryInput=cInp.value;
          results=suggestions(cInp.value);cursor=-1;
          list.innerHTML=results.map((c,i)=>`<div role="option" id="kitOption${i}" data-choice="${i}">${esc(c.name)} <small>${esc(c.fifaCode)}</small></div>`).join('')||'<div>Không tìm thấy đội tuyển</div>';
          list.hidden=false;list.scrollTop=0;
          cInp.setAttribute('aria-expanded','true');
          cInp.removeAttribute('aria-activedescendant');
        }
        function choose(i){
          cInp.value=gState.countryInput=results[i].name;
          hide();
        }
        list.onmousedown=e=>e.preventDefault();
        list.onclick=e=>{
          const option=e.target.closest('[data-choice]');
          if(option)choose(+option.dataset.choice);
        };
        cInp.onfocus=cInp.oninput=cInp.oncompositionend=search;
        cInp.onclick=()=>{if(list.hidden)search()};
        cInp.onblur=hide;
        cInp.onkeydown=e=>{
          if(e.isComposing)return;
          if(e.key==='Escape')return hide();
          if(e.key==='Enter'&&!list.hidden&&cursor>=0){e.preventDefault();choose(cursor);return}
          if(!['ArrowUp','ArrowDown'].includes(e.key))return;
          e.preventDefault();
          if(list.hidden)search();
          if(!results.length)return;
          list.children[cursor]?.removeAttribute('aria-selected');
          cursor=e.key==='ArrowDown'?(cursor+1)%results.length:cursor<=0?results.length-1:cursor-1;
          const option=list.children[cursor];
          option.setAttribute('aria-selected','true');
          cInp.setAttribute('aria-activedescendant',option.id);
          option.scrollIntoView({block:'nearest'});
        };
      }
      if (yrRange && yrInp) {
        yrRange.addEventListener('input', (e) => { gState.yearInput = e.target.value; yrInp.value = e.target.value; if (yrVal) yrVal.textContent = e.target.value; });
        yrInp.addEventListener('input', (e) => { gState.yearInput = e.target.value; yrRange.value = e.target.value; if (yrVal) yrVal.textContent = e.target.value; });
      }
      root.querySelector('#gmGuessForm')?.addEventListener('submit', (e) => { e.preventDefault(); submitGuess(); });
      root.querySelector('[data-open-kit]')?.addEventListener('click', (e) => {
        const kId = e.currentTarget.dataset.openKit;
        if (window.__openKitModalById) window.__openKitModalById(kId);
      });
    }

    // Squad Builder bindings
    if (activeMode === 'squad') {
      const message = text => root.querySelector('#sqMessage').textContent=text;
      const canPlace=(pid,i)=>playerById.has(pid)&&(playerById.get(pid).pos==='GK')===(FORMATIONS[sqState.formation][i]?.role==='GK');
      const place=(pid,i)=>{
        if(!canPlace(pid,i)){message('Thủ môn chỉ đổi với thủ môn.');return false}
        const prev=sqState.slots.indexOf(pid);
        if(prev>=0)sqState.slots[prev]=sqState.slots[i];
        sqState.slots[i]=pid;return true;
      };
      const slots=sqState.slots.map(id=>playerById.get(id)).filter(Boolean);
      message('Đã chọn '+slots.length+'/11 · '+new Set(slots.map(p=>p.countryCode)).size+' quốc gia · Kéo để đổi chỗ hoặc bấm hai ô trên sân.');
      root.querySelector('#sqSave').onclick=()=>{localStorage.setItem('fh.dream.xi',JSON.stringify(sqState));window.FHGuest?.save('fh.dream.xi');message('Đã lưu đội hình trên thiết bị.')};
      root.querySelector('#sqRestore').onclick=()=>{
        const saved=JSON.parse(localStorage.getItem('fh.dream.xi')||'null');
        if(!saved||!FORMATIONS[saved.formation]||!saved.slots.every((id,i)=>!id||canPlace(id,i)))return message('Chưa có đội hình đã lưu.');
        Object.assign(sqState,saved);renderHub();
      };
      root.querySelector('#sqTeamNameInp')?.addEventListener('input', (e) => { sqState.teamName = e.target.value; });
      root.querySelector('#sqFormSeg')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-form]');
        if (!b) return;
        sqState.formation = b.dataset.sqForm;
        renderHub();
      });
      root.querySelector('#sqAutoBtn')?.addEventListener('click', () => {
        const byPos = (pos) => allPlayers.filter((p) => p.pos === pos && (sqState.eraFilter === 'ALL' || p.era === sqState.eraFilter));
        const coords = FORMATIONS[sqState.formation] || FORMATIONS['4-3-3'];
        const used = new Set();
        sqState.slots = coords.map((c) => {
          const want = c.role === 'GK' ? 'GK' : /B$/.test(c.role) ? 'DF' : /M$/.test(c.role) ? 'MF' : 'FW';
          let pool = byPos(want).filter((p) => !used.has(p.id));
          if (!pool.length) pool = allPlayers.filter((p) => p.pos === want && !used.has(p.id));
          const pick = pool[Math.floor(Math.random() * pool.length)] || allPlayers.find((p) => !used.has(p.id));
          if (pick) used.add(pick.id);
          return pick ? pick.id : null;
        });
        renderHub();
      });
      root.querySelector('#sqPresetBar')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-preset]');
        if (!b) return;
        const pr = DREAM_XI_PRESETS[b.dataset.sqPreset];
        if (!pr) return;
        sqState.formation = pr.formation;
        sqState.teamName = pr.name;
        sqState.slots = pr.slots.map((id) => (playerById.has(id) ? id : null));
        renderHub();
      });
      root.querySelector('#sqClearBtn')?.addEventListener('click', () => { sqState.slots = Array(11).fill(null); renderHub(); });
      root.querySelector('#sqExportBtn')?.addEventListener('click', () => exportSquadPng());

      const ps = root.querySelector('#sqPlayerSearch');
      if (ps) ps.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        sqState.playerSearch = e.target.value;
        renderHub(true);
        const n = root.querySelector('#sqPlayerSearch');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
      const ks = root.querySelector('#sqKitSearch');
      if (ks) ks.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        sqState.kitSearch = e.target.value;
        renderHub();
        const n = root.querySelector('#sqKitSearch');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
      root.querySelector('#sqPosFilters')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-pos]');
        if (!b) return;
        sqState.posFilter = b.dataset.sqPos;
        renderHub(true);
      });
      root.querySelector('#sqEraFilters')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-era]');
        if (!b) return;
        sqState.eraFilter = b.dataset.sqEra || 'ALL';
        renderHub(true);
      });
      root.querySelector('#sqKitCatBar')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sq-kcat]');
        if (!b) return;
        sqState.kitCat = b.dataset.sqKcat || 'ALL';
        renderHub();
      });
      root.querySelectorAll('[data-sq-kit]').forEach((b) => b.addEventListener('click', () => {
        sqState.kitId = b.dataset.sqKit;
        renderHub();
      }));
      root.querySelectorAll('[data-sq-rm]').forEach((b) => b.addEventListener('click', (e) => {
        e.stopPropagation();
        sqState.slots[Number(b.dataset.sqRm)] = null;
        renderHub();
      }));
      root.querySelectorAll('[data-sq-slot]').forEach((slotEl) => {
        const idx = Number(slotEl.dataset.sqSlot);
        slotEl.addEventListener('dragstart',e=>{if(sqState.slots[idx])e.dataTransfer.setData('text/plain',sqState.slots[idx])});
        slotEl.addEventListener('click', () => {
          const first=sqState.swapFrom;
          if(first!=null&&first!==idx&&sqState.slots[first]){
            sqState.swapFrom=null;
            if(!place(sqState.slots[first],idx))return;
          }else sqState.swapFrom=first===idx?null:idx;
          sqState.selectedSlot=idx;renderHub()
        });
        slotEl.addEventListener('dragover', (e) => { e.preventDefault(); slotEl.classList.add('drag-over'); });
        slotEl.addEventListener('dragleave', () => slotEl.classList.remove('drag-over'));
        slotEl.addEventListener('drop', (e) => {
          e.preventDefault();
          slotEl.classList.remove('drag-over');
          const pid = e.dataTransfer.getData('text/plain');
          if (!pid || !playerById.has(pid)) return;
          if(!place(pid,idx))return;
          sqState.swapFrom=null;
          sqState.selectedSlot = idx;
          renderHub();
        });
      });
      root.querySelectorAll('[data-sq-pick]').forEach((row) => {
        const pid = row.dataset.sqPick;
        row.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/plain', pid); });
        row.addEventListener('click', () => {
          if(!place(pid,sqState.selectedSlot))return;
          sqState.swapFrom=null;
          // Tự động chuyển sang ô trống tiếp theo
          const nextEmpty = sqState.slots.findIndex((x) => !x);
          if (nextEmpty >= 0) sqState.selectedSlot = nextEmpty;
          renderHub();
        });
      });
    }

    // Tournament Simulator bindings
    if(activeMode==='simulator'){
      const panel=root.querySelector('#cup-game');
      if(window.CupGame)window.CupGame.mount(panel);
      else window.loadPanel(panel,'simulationData',()=>window.CupGame.mount(panel));
    }
    if (activeMode === 'career' && window.FHCareerPathGame) {
      window.FHCareerPathGame.bind(root.querySelector('#gmModeBody'), () => renderHub());
    }
    if (activeMode === 'album') {
      root.querySelector('#gmModeBody').innerHTML='<div class="cup" id="fhAlbum"></div>';
      window.Collection.mount(root.querySelector('#fhAlbum'));
    }
  }

  renderHub();
})();
