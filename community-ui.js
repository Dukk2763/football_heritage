// ============================================================================
// GIAO DIỆN CỘNG ĐỒNG & TỦ ÁO CÁ NHÂN (COMMUNITY RATING, TIER LIST & KIT CLOSET)
// ============================================================================
(function () {
  'use strict';

  const root = document.getElementById('communityApp');
  if (!root || !window.KitCommunity) return;

  const C = window.KitCommunity;
  const VALID_TABS = new Set(['rankings', 'tierlist', 'studio', 'closet', 'profile']);
  const initSp = new URLSearchParams(location.search);
  const initTab = initSp.get('view') === 'community' && VALID_TABS.has(initSp.get('tab')) ? initSp.get('tab') : 'rankings';
  const state = {
    tab: initTab, // 'rankings' | 'tierlist' | 'studio' | 'closet' | 'profile'
    closetFilter: 'owned', // 'owned' | 'wishlist'
    tierSearch: '',
    selectedTierTarget: 'S'
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().trim();
  }
  function kitPhoto(kit) {
    if (window.__getKitPhoto) return window.__getKitPhoto(kit);
    return (window.STUDIO_PHOTOS_MAP && window.STUDIO_PHOTOS_MAP[kit.id]) || kit.realPhoto || '';
  }

  function renderRankCard(item, idx, isWorst) {
    const k = item.kit;
    const photo = kitPhoto(k);
    const stars = '★'.repeat(Math.round(item.avg)) + '☆'.repeat(5 - Math.round(item.avg));
    return `
      <article class="cm-rank-card ${isWorst ? 'worst' : ''}" data-open-kit="${esc(k.id)}">
        <div class="cm-rank-num">#${idx + 1}</div>
        <div class="cm-rank-thumb">
          ${photo ? `<img src="${esc(photo)}" alt="${esc(k.title)}" loading="lazy" />` : '<span>👕</span>'}
        </div>
        <div class="cm-rank-info">
          <div class="cm-rank-country">${esc(k.countryFlag || '')} ${esc(k.countryName)} · <strong>${esc(k.season || k.year)}</strong> · ${esc(k.brandName || '')}</div>
          <h4>${esc(k.title)}</h4>
          <div class="cm-rank-score">
            <span class="cm-stars">${stars}</span>
            <strong>${item.avg.toFixed(2)}/5</strong>
            <small>(${item.cnt} lượt chấm)</small>
            ${item.tier ? `<span class="cm-tier-pill t-${item.tier}">Tier ${item.tier}</span>` : ''}
          </div>
        </div>
      </article>`;
  }

  function renderRankingsTab() {
    const best = C.getTopBest(10);
    const worst = C.getTopWorst(10);
    return `
      <div class="cm-rankings-grid">
        <div class="cm-board">
          <div class="cm-board-head best">
            <h3>Top 10 Áo Đấu Đẹp Nhất Lịch Sử</h3>
            <p>Tổng hợp điểm chấm 1–5 sao từ cộng đồng FootballHeritage (bấm vào bất kỳ mẫu áo nào để chấm điểm thêm!)</p>
          </div>
          <div class="cm-rank-list">
            ${best.map((it, i) => renderRankCard(it, i, false)).join('')}
          </div>
        </div>

        <div class="cm-board">
          <div class="cm-board-head worst">
            <h3>Top 10 Áo Đấu Gây Tranh Cãi / Xấu Nhất</h3>
            <p>Những thiết kế táo bạo, dị biệt hoặc nhận nhiều đánh giá trái chiều nhất lịch sử các kỳ giải lớn</p>
          </div>
          <div class="cm-rank-list">
            ${worst.map((it, i) => renderRankCard(it, i, true)).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderTierListTab() {
    const buckets = C.getTierBuckets();
    const tiers = [
      { id: 'S', label: 'TIER S', sub: 'Huyền thoại bất tử', cls: 't-S' },
      { id: 'A', label: 'TIER A', sub: 'Kiệt tác kinh điển', cls: 't-A' },
      { id: 'B', label: 'TIER B', sub: 'Đẹp & ấn tượng', cls: 't-B' },
      { id: 'C', label: 'TIER C', sub: 'Gây tranh cãi / Kén mắt', cls: 't-C' }
    ];
    const q = norm(state.tierSearch);
    const allKits = C.getAllKitsSafe();
    const matches = q
      ? allKits.filter((k) => norm(`${k.countryName} ${k.season || ''} ${k.year} ${k.title} ${k.brandName}`).includes(q)).slice(0, 12)
      : [];

    return `
      <div class="cm-tier-adder">
        <div class="cm-tier-adder-top">
          <strong>⚡ Xếp hạng bất kỳ mẫu áo nào vào Tier List của bạn:</strong>
          <div class="cm-tier-pick-row">
            ${['S', 'A', 'B', 'C'].map((t) => `<button class="cm-tier-btn t-${t} ${state.selectedTierTarget === t ? 'active' : ''}" data-tier-target="${t}">Đưa vào Tier ${t}</button>`).join('')}
          </div>
        </div>
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input type="text" id="cmTierSearch" value="${esc(state.tierSearch)}" placeholder="Gõ tên đội tuyển hoặc năm (vd: Brazil 1970, Việt Nam 2026, Croatia 2018, Đức 1990)..." autocomplete="off" />
        </div>
        ${matches.length ? `
          <div class="cm-tier-results">
            ${matches.map((k) => {
              const ph = kitPhoto(k);
              return `
                <button type="button" class="cm-tier-pick-item" data-assign-tier="${esc(k.id)}">
                  ${ph ? `<img loading="lazy" src="${esc(ph)}" alt="" />` : '<span>👕</span>'}
                  <span><strong>${esc(k.countryName)} ${esc(k.season || k.year)}</strong><small>${esc(k.type)} · ${esc(k.brandName)}</small></span>
                  <em class="cm-tier-pill t-${state.selectedTierTarget}">+ Tier ${state.selectedTierTarget}</em>
                </button>`;
            }).join('')}
          </div>` : ''}
      </div>

      <div class="cm-tier-board">
        ${tiers.map((t) => `
          <div class="cm-tier-row">
            <div class="cm-tier-label ${t.cls}">
              <strong>${t.label}</strong>
              <small>${t.sub}</small>
            </div>
            <div class="cm-tier-items">
              ${buckets[t.id].length ? buckets[t.id].slice(0, 24).map((it) => {
                const ph = kitPhoto(it.kit);
                return `
                  <div class="cm-tier-chip" data-open-kit="${esc(it.kit.id)}" title="${esc(it.kit.countryName)} ${esc(it.kit.season || it.kit.year)} — ${it.avg.toFixed(1)}★">
                    ${ph ? `<img src="${esc(ph)}" alt="" loading="lazy" />` : '<span>👕</span>'}
                    <span>${esc(it.kit.countryName)} <b>${esc(it.kit.season || it.kit.year)}</b></span>
                  </div>`;
              }).join('') : '<span class="muted">Chưa có mẫu áo nào ở hạng này.</span>'}
            </div>
          </div>`).join('')}
      </div>`;
  }

  function renderClosetTab() {
    const user = C.getUser();
    const closet = C.getCloset();
    const progress = C.getNationProgress();
    const allKits = C.getAllKitsSafe();
    const byId = new Map(allKits.map((k) => [k.id, k]));

    const activeIds = state.closetFilter === 'owned' ? closet.owned : closet.wishlist;
    const kitsList = activeIds.map((id) => byId.get(id)).filter(Boolean);

    const predictorBadge = typeof window.getMyPredictorBadge === 'function' ? window.getMyPredictorBadge() : null;
    const myCustomKits = window.KitStudio ? window.KitStudio.getMyDesigns() : [];

    return `
      <div class="cm-profile-card">
        <div class="cm-profile-left">
          <div class="cm-avatar">${user ? esc(user.name.charAt(0).toUpperCase()) : 'FH'}</div>
          <div>
            ${user
              ? `<h3>Nhà sưu tầm: <span class="gold-text">${esc(user.name)}</span>${predictorBadge ? ` <span class="cm-pred-badge">${esc(predictorBadge)}</span>` : ''}${user.email ? ` <small class="muted">(${esc(user.email)})</small>` : ''}</h3>
                 <p class="muted">Tủ áo, mẫu áo tự thiết kế, điểm đánh giá và chuỗi Streak Mini-Game của bạn được lưu đồng bộ. Bạn có thể xuất bản sao lưu để mang sang máy khác bất cứ lúc nào.</p>`
              : `<h3>Đăng nhập Tủ Áo Cá Nhân (Kit Closet)${predictorBadge ? ` · <span class="cm-pred-badge">${esc(predictorBadge)}</span>` : ''}</h3>
                 <p class="muted">Tạo hồ sơ nhà sưu tầm (hoặc gắn Email) để lưu danh sách áo <strong>Đã sở hữu</strong>, <strong>Muốn mua</strong>, đồng thời hỗ trợ <strong>sao lưu và khôi phục</strong> sang thiết bị khác.</p>`}
          </div>
        </div>
        <div class="cm-profile-actions">
          ${user
            ? `<button class="btn-ghost btn-sm" id="cmLogoutBtn">Đăng xuất (${esc(user.name)})</button>`
            : `<form id="cmLoginForm" class="cm-login-form">
                 <input type="text" id="cmLoginInput" placeholder="Tên nhà sưu tầm (vd: MinhKits99)..." maxlength="28" required />
                 <input type="email" id="cmEmailInput" placeholder="Email (không bắt buộc)..." maxlength="64" />
                 <button type="submit" class="btn-gold btn-sm">Đăng nhập</button>
               </form>`}
          <div class="cm-backup-row">
            <button type="button" class="btn-ghost btn-xs" id="cmExportJsonBtn" title="Tải xuống toàn bộ Tủ áo, đánh giá & chuỗi Streak">Xuất bản sao lưu</button>
            <label class="btn-ghost btn-xs cm-import-lbl" title="Khôi phục dữ liệu từ bản sao lưu">
              ⬆ Nhập bản sao lưu
              <input type="file" id="cmImportJsonInput" accept="application/json,.json" hidden />
            </label>
          </div>
          <div id="cmBackupMsg" class="cm-backup-msg"></div>
        </div>
      </div>

      <div class="cm-closet-kpis">
        <div class="cm-kpi"><strong>${closet.owned.length}</strong><span>✅ Mẫu áo đã sở hữu</span></div>
        <div class="cm-kpi"><strong>${closet.wishlist.length}</strong><span>❤️ Mẫu áo muốn mua</span></div>
        <div class="cm-kpi"><strong>${progress.filter((p) => p.owned > 0).length}</strong><span>🌍 Đội tuyển đang sưu tầm</span></div>
        <div class="cm-kpi"><strong>${allKits.length}</strong><span>👕 Tổng kho bảo tàng</span></div>
      </div>

      ${progress.length ? `
        <div class="cm-progress-sec">
          <h4>Tiến độ sưu tầm theo từng Đội tuyển Quốc gia</h4>
          <div class="cm-progress-grid">
            ${progress.map((p) => `
              <div class="cm-prog-card">
                <div class="cm-prog-top">
                  <span>${esc(p.flag)} <strong>${esc(p.name)}</strong></span>
                  <span class="gold-text"><strong>${p.owned}/${p.total}</strong> mẫu (${p.pct}%)</span>
                </div>
                <div class="cm-prog-bar"><i style="width:${Math.max(4, p.pct)}%"></i></div>
                ${p.wish > 0 ? `<small class="muted">❤️ Đang muốn mua thêm ${p.wish} mẫu</small>` : ''}
              </div>`).join('')}
          </div>
        </div>` : ''}

      <div class="cm-closet-bar">
        <div class="mode-seg" id="cmClosetSeg">
          <button class="seg-btn ${state.closetFilter === 'owned' ? 'active' : ''}" data-cfilt="owned">Đã sở hữu (${closet.owned.length})</button>
          <button class="seg-btn ${state.closetFilter === 'wishlist' ? 'active' : ''}" data-cfilt="wishlist">Muốn mua (${closet.wishlist.length})</button>
        </div>
      </div>

      ${kitsList.length ? `
        <div class="cm-closet-grid">
          ${kitsList.map((k) => {
            const ph = kitPhoto(k);
            return `
              <article class="cm-closet-item">
                <div class="cm-ci-img" data-open-kit="${esc(k.id)}">
                  ${ph ? `<img src="${esc(ph)}" alt="${esc(k.title)}" loading="lazy" />` : '<span>👕</span>'}
                </div>
                <div class="cm-ci-body">
                  <div class="cm-ci-meta">${esc(k.countryFlag || '')} ${esc(k.countryName)} · ${esc(k.season || k.year)}</div>
                  <strong data-open-kit="${esc(k.id)}">${esc(k.title)}</strong>
                  <div class="cm-ci-btns">
                    <button class="btn-ghost btn-xs" data-toggle-owned="${esc(k.id)}">${C.isOwned(k.id) ? 'Đã có' : '+ Đã có'}</button>
                    <button class="btn-ghost btn-xs" data-toggle-wish="${esc(k.id)}">${C.isWishlisted(k.id) ? 'Đã thích' : '+ Muốn mua'}</button>
                  </div>
                </div>
              </article>`;
          }).join('')}
        </div>` : `
        <div class="empty-state">
          <h3>${state.closetFilter === 'owned' ? 'Tủ áo của bạn chưa có mẫu nào' : 'Danh sách Muốn mua đang trống'}</h3>
          <p class="muted">Hãy mở bất kỳ mẫu áo nào trong <strong>Bộ Sưu Tập</strong> (211 quốc gia) và bấm <strong>Đã sở hữu</strong> hoặc <strong>Muốn mua</strong> để thêm vào tủ áo cá nhân!</p>
        </div>`}

      ${myCustomKits.length && window.KitStudio ? `
        <div class="ks-my-closet-sec" style="margin-top:22px;">
          <div class="ks-showcase-head">
            <h3>Áo Đấu Tự Thiết Kế Trong Tủ Của Bạn (${myCustomKits.length})</h3>
            <button type="button" class="btn-gold btn-xs" data-go-kit-studio="1">Mở Phòng Thiết Kế Áo Đấu →</button>
          </div>
          <div class="ks-my-grid">
            ${myCustomKits.map((m, idx) => `
              <div class="ks-my-card">
                <div class="ks-my-thumb" data-cm-open-my-studio="${idx}">
                  ${window.KitStudio.renderKitSvg(m.config, { side: 'front', showShorts: true, uid: 'cmy' + idx })}
                </div>
                <div class="ks-my-info">
                  <strong>${esc(m.title)}</strong>
                  <small>#${esc(m.config.number)} ${esc(m.config.playerName)}</small>
                </div>
              </div>`).join('')}
          </div>
        </div>` : ''}
    `;
  }

  function renderStudioShowcaseTab() {
    const KS = window.KitStudio;
    if (!KS) return window.fhLoadingHtml
      ? window.fhLoadingHtml('Đang chuẩn bị Phòng Thiết Kế Áo Đấu...')
      : '<div class="fh-loading-state"><div class="fh-load-spinner"><span></span></div><div class="fh-load-title">Đang tải dữ liệu</div><div class="fh-load-sub">Đang chuẩn bị Phòng Thiết Kế Áo Đấu...</div></div>';
    const list = [...KS.getCommunityDesigns()].sort((a, b) => (Number(b.votes) || 0) - (Number(a.votes) || 0));
    return `
      <div class="ks-comm-banner">
        <div>
          <h3>Bảng Bình Chọn Mẫu Áo Thiết Kế Đẹp Nhất Tuần</h3>
          <p class="muted">Tự tay phối màu, chọn cổ áo, họa tiết sọc/caro/vắt chéo, in tên &amp; số áo của riêng bạn và tranh tài cùng cộng đồng nhà sưu tầm.</p>
        </div>
        <button type="button" class="btn-gold btn-sm" data-go-kit-studio="1">Mở Phòng Thiết Kế Áo Đấu →</button>
      </div>
      <div class="ks-showcase-grid">
        ${list.map((item, idx) => {
          const isVoted = KS.hasVoted(item.id);
          const cfg = KS.normalizeConfig(item.config);
          return `
            <article class="ks-comm-card ${idx === 0 ? 'is-top1' : ''}">
              <div class="ks-comm-rank">#${idx + 1}${idx === 0 ? ' · Dẫn đầu tuần' : ''}</div>
              <div class="ks-comm-stage">
                <div class="ks-comm-dual">
                  ${KS.renderKitSvg(cfg, { side: 'front', showShorts: true, uid: 'cmf' + idx })}
                  ${KS.renderKitSvg(cfg, { side: 'back', showShorts: true, uid: 'cmb' + idx })}
                </div>
              </div>
              <div class="ks-comm-body">
                <h4>${esc(item.title)}</h4>
                <div class="ks-comm-meta">Thiết kế bởi <strong>${esc(item.creator_name || 'Nhà sưu tầm')}</strong> · #${esc(cfg.number)} ${esc(cfg.playerName)}</div>
                <div class="ks-comm-actions">
                  <button type="button" class="ks-vote-btn ${isVoted ? 'voted' : ''}" data-cm-ks-vote="${esc(item.id)}">
                    ${isVoted ? 'Đã bình chọn' : 'Bình chọn'} · <strong>${Number(item.votes) || 0}</strong>
                  </button>
                  <button type="button" class="btn-ghost btn-xs" data-cm-ks-remix="${esc(item.id)}">Tùy biến mẫu này</button>
                </div>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  }

  function render() {
    root.innerHTML = `
      <div class="cm-tabs-bar" id="cmTabsBar">
        <button class="seg-btn ${state.tab === 'rankings' ? 'active' : ''}" data-cm-tab="rankings">Top 10 Đẹp / Xấu Nhất</button>
        <button class="seg-btn ${state.tab === 'tierlist' ? 'active' : ''}" data-cm-tab="tierlist">Bảng Tier List S / A / B / C</button>
        <button class="seg-btn ${state.tab === 'studio' ? 'active' : ''}" data-cm-tab="studio">Áo Thiết Kế &amp; Bình Chọn Tuần</button>
        <button class="seg-btn ${state.tab === 'closet' ? 'active' : ''}" data-cm-tab="closet">Tủ Áo Cá Nhân (${C.getCloset().owned.length})</button>
        <button class="seg-btn ${state.tab === 'profile' ? 'active' : ''}" data-cm-tab="profile">Hồ Sơ &amp; Huy Hiệu</button>
      </div>
      <div class="cm-panel">
        ${state.tab === 'rankings'
          ? renderRankingsTab()
          : state.tab === 'tierlist'
            ? renderTierListTab()
            : state.tab === 'studio'
              ? renderStudioShowcaseTab()
              : state.tab === 'profile'
                ? (window.FHProfile ? window.FHProfile.renderTabHtml() : '')
                : renderClosetTab()}
      </div>
    `;

    root.querySelector('#cmTabsBar')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cm-tab]');
      if (!b) return;
      state.tab = b.dataset.cmTab;
      window.__kitRouter?.setSubParams('community', state.tab === 'rankings' ? {} : { tab: state.tab }, false);
      render();
    });

    root.querySelector('#cmClosetSeg')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cfilt]');
      if (!b) return;
      state.closetFilter = b.dataset.cfilt;
      render();
    });

    const loginForm = root.querySelector('#cmLoginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = root.querySelector('#cmLoginInput');
        const emailInp = root.querySelector('#cmEmailInput');
        if (inp && inp.value.trim()) {
          C.login(inp.value.trim(), emailInp ? emailInp.value.trim() : '');
          render();
        }
      });
    }
    root.querySelector('#cmLogoutBtn')?.addEventListener('click', () => { C.logout(); render(); });

    root.querySelector('#cmExportJsonBtn')?.addEventListener('click', () => {
      const json = C.exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `FootballHeritage-Backup-${stamp}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      const msg = root.querySelector('#cmBackupMsg');
      if (msg) msg.textContent = 'Đã xuất bản sao lưu thành công!';
    });

    root.querySelector('#cmImportJsonInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          C.importBackupJson(reader.result);
          render();
          const msg = root.querySelector('#cmBackupMsg');
          if (msg) msg.textContent = 'Đã khôi phục toàn bộ Tủ áo, đánh giá & Streak từ Backup!';
        } catch (err) {
          const msg = root.querySelector('#cmBackupMsg');
          if (msg) msg.textContent = '⚠️ ' + (err.message || 'File Backup không hợp lệ.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    const ts = root.querySelector('#cmTierSearch');
    if (ts) {
      ts.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.tierSearch = e.target.value;
        render();
        const n = root.querySelector('#cmTierSearch');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
    }
  }

  root.addEventListener('click', (e) => {
    const goStudio = e.target.closest('[data-go-kit-studio]');
    if (goStudio) { window.__kitRouter?.go('kit-studio', {}); return; }
    const mySt = e.target.closest('[data-cm-open-my-studio]');
    if (mySt && window.KitStudio) {
      const m = window.KitStudio.getMyDesigns()[Number(mySt.dataset.cmOpenMyStudio)];
      if (m && window.KitStudio.openInStudio) window.KitStudio.openInStudio(m.config, m.title);
      return;
    }
    const kv = e.target.closest('[data-cm-ks-vote]');
    if (kv && window.KitStudio) { window.KitStudio.vote(kv.dataset.cmKsVote); return; }
    const kr = e.target.closest('[data-cm-ks-remix]');
    if (kr && window.KitStudio) {
      const found = window.KitStudio.getCommunityDesigns().find((x) => x.id === kr.dataset.cmKsRemix);
      if (found && window.KitStudio.openInStudio) window.KitStudio.openInStudio(found.config, `${found.title} (Remix)`);
      return;
    }
    const tt = e.target.closest('[data-tier-target]');
    if (tt) { state.selectedTierTarget = tt.dataset.tierTarget; render(); return; }
    const at = e.target.closest('[data-assign-tier]');
    if (at) {
      const starsMap = { S: 5, A: 4, B: 3, C: 2 };
      C.rateKit(at.dataset.assignTier, starsMap[state.selectedTierTarget] || 4, state.selectedTierTarget);
      state.tierSearch = '';
      render();
      return;
    }
    const ownBtn = e.target.closest('[data-toggle-owned]');
    if (ownBtn) { C.toggleOwned(ownBtn.dataset.toggleOwned); render(); return; }
    const wishBtn = e.target.closest('[data-toggle-wish]');
    if (wishBtn) { C.toggleWishlist(wishBtn.dataset.toggleWish); render(); return; }
    const openK = e.target.closest('[data-open-kit]');
    if (openK && window.__openKitModalById) {
      window.__openKitModalById(openK.dataset.openKit);
    }
  });

  window.__applyCommunityUrl = (sp) => {
    const t = sp.get('tab') || 'rankings';
    state.tab = VALID_TABS.has(t) ? t : 'rankings';
    render();
  };

  C.subscribe(() => render());
  window.KitStudio?.subscribe?.(() => { if (state.tab === 'studio' || state.tab === 'closet') render(); });
  window.addEventListener('wallet-change', () => { if (state.tab === 'closet') render(); });
  render();
})();
