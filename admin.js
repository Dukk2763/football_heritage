const $ = (id) => document.getElementById(id);
const num = (n) => Number(n || 0).toLocaleString('vi-VN');
const fmt = (t) => new Date(t).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' });

let data = null;
let activePage = 'overview';

// Tự động trỏ nút "Mở trang Web" sang cổng trang chính (mặc định adminPort - 1)
let publicSiteOrigin = 'http://localhost:8090';
{
  const adminPort = Number(location.port);
  if (adminPort > 1024) {
    publicSiteOrigin = `http://localhost:${adminPort - 1}`;
    if ($('openPublicSite')) $('openPublicSite').href = `${publicSiteOrigin}/`;
  }
}

function el(tag, text = '', cls = '') {
  const node = document.createElement(tag);
  if (text !== '') node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function toast(text, kind = 'success') {
  const item = el('div', text, kind);
  $('toasts').append(item);
  setTimeout(() => item.remove(), kind === 'warn' ? 6000 : 3800);
}

function note(text, warn = false) {
  $('message').textContent = text;
  $('message').className = warn ? 'warn' : '';
}

async function api(url, method = 'GET', payload) {
  const opts = {
    method,
    headers: { 'X-FH-Admin': '1', 'Content-Type': 'application/json' }
  };
  if (payload !== undefined) opts.body = JSON.stringify(payload);
  const res = await fetch(url, opts);
  if(res.status===401)location.replace('/login');
  if (!res.ok) throw Error(String(res.status));
  return res.json();
}

// ============================================================================
$('adminLogout').onclick=()=>$('logoutDialog').showModal();
$('cancelLogout').onclick=()=>$('logoutDialog').close();
$('confirmLogout').onclick=async()=>{
  $('logoutDialog').close();
  $('adminLogout').disabled=true;
  try{await api('/auth/logout','POST',{});location.replace('/login')}
  catch{
    $('adminLogout').disabled=false;
    toast('Chưa đăng xuất được. Vui lòng thử lại.','warn');
  }
};
let lastActivity=0;
function keepSession(event){
  if(!event.isTrusted||Date.now()-lastActivity<60000)return;
  lastActivity=Date.now();
  api('/auth/activity','POST',{}).catch(()=>{});
}
for(const type of ['pointerdown','keydown','wheel'])document.addEventListener(type,keepSession,{passive:true});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
// MULTI-PAGE ROUTER (TÁCH RIÊNG 6 TRANG QUẢN TRỊ ĐỘC LẬP)
// ============================================================================
const PAGE_META = {
  overview: { title: 'Tổng quan & Lưu lượng hệ thống', path: '/overview' },
  database: { title: 'Quản trị Cơ sở dữ liệu PostgreSQL', path: '/database' },
  redis: { title: 'Bộ nhớ đệm Redis & Giám sát TTL', path: '/redis' },
  visitors: { title: 'Khách trực tuyến & Danh bạ người chơi', path: '/visitors' },
  sources: { title: 'Nguồn dữ liệu trực tuyến & Lịch sử đồng bộ', path: '/sources' },
  'photo-requests': { title: 'Duyệt Ảnh Áo Đấu Toàn Hệ Thống', path: '/photo-requests' },
  feedback: { title: 'Hộp thư Báo lỗi & Góp ý người dùng', path: '/feedback' },
  logs: { title: 'Nhật ký hệ thống (App Logs)', path: '/logs' }
};

const HASH_MAP = {
  '#dbManager': 'database',
  '#redisManager': 'redis',
  '#online': 'visitors',
  '#guestDirectory': 'visitors',
  '#data': 'sources',
  '#updates': 'sources',
  '#photoApprovalPanel': 'photo-requests',
  '#inbox': 'feedback',
  '#logs': 'logs'
};

let refreshDbPage = () => {};
let refreshRedisPanel = () => {};
let refreshOnlineNow = () => {};
let refreshGuestsNow = () => {};
let refreshPhotoRequests = async () => {};
let refreshLogsPage = async () => {};

function resolvePageFromLocation() {
  if (HASH_MAP[location.hash]) return HASH_MAP[location.hash];
  const seg = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return PAGE_META[seg] ? seg : 'overview';
}

function switchPage(pageId, pushHistory = true) {
  const target = PAGE_META[pageId] ? pageId : 'overview';
  activePage = target;

  for (const key of Object.keys(PAGE_META)) {
    const pageEl = $('page-' + key);
    if (pageEl) pageEl.hidden = key !== target;
  }
  for (const link of $('sideNav').querySelectorAll('[data-page]')) {
    const on = link.dataset.page === target;
    link.classList.toggle('active', on);
    if (on) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  $('pageTitle').textContent = PAGE_META[target].title;
  document.title = `${PAGE_META[target].title} · FootballHeritage Admin`;

  if (pushHistory && location.pathname !== PAGE_META[target].path) {
    history.pushState({ page: target }, '', PAGE_META[target].path);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (target === 'database') refreshDbPage(true);
  else if (target === 'redis') refreshRedisPanel();
  else if (target === 'visitors') { refreshOnlineNow(); refreshGuestsNow(); }
  else if (target === 'photo-requests') refreshPhotoRequests(false);
  else if (target === 'logs') refreshLogsPage();
  else if (target === 'overview') charts();
}

$('sideNav').addEventListener('click', (e) => {
  const link = e.target.closest('a[data-page]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  switchPage(link.dataset.page, true);
});

document.querySelectorAll('[data-jump]').forEach((node) => {
  node.addEventListener('click', () => switchPage(node.dataset.jump, true));
});

window.addEventListener('popstate', () => {
  switchPage(resolvePageFromLocation(), false);
});

// ============================================================================
// TRANG 1: TỔNG QUAN & BIỂU ĐỒ LƯU LƯỢNG
// ============================================================================
function charts() {
  if (!data) return;
  const n = Number($('range').value);
  const totals = {};
  const series = Array.from({ length: n }, (_, i) => {
    const date = new Date(Date.parse(data.today) - (n - i - 1) * 86400000).toISOString().slice(0, 10);
    let total = 0;
    for (const [view, count] of Object.entries(data.traffic[date] || {})) {
      totals[view] = (totals[view] || 0) + count;
      total += count;
    }
    return { label: date.slice(5).split('-').reverse().join('/'), total };
  });
  const max = Math.max(1, ...series.map((d) => d.total));
  const sum = series.reduce((s, d) => s + d.total, 0);
  const caption = `${series[0].label} – ${series[n - 1].label} · Tổng ${num(sum)} lượt xem`;
  $('caption').textContent = caption;
  $('chart').replaceChildren(...series.map(({ label, total }) => {
    const bar = el('div');
    bar.style.height = (100 * total / max) + '%';
    bar.tabIndex = 0;
    bar.title = `${label} · ${num(total)} lượt xem`;
    bar.setAttribute('aria-label', bar.title);
    bar.onpointerenter = bar.onfocus = () => { $('caption').textContent = bar.title; };
    bar.onpointerleave = bar.onblur = () => { $('caption').textContent = caption; };
    return bar;
  }));
  $('top').replaceChildren(...Object.entries(totals).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([key, value]) => {
    const row = el('div', data.pages[key] || key, 'rank');
    row.append(el('b', num(value)));
    return row;
  }));
  if (!sum) $('top').append(el('p', 'Chưa ghi nhận lượt xem trong khoảng thời gian này.'));
}

// ============================================================================
// TRANG 5 & 6: ĐỒNG BỘ NGUỒN, LỊCH SỬ & HỘP THƯ GÓP Ý
// ============================================================================
const labels = { new: 'Mới', active: 'Đang xử lý', done: 'Đã xử lý', archived: 'Lưu trữ' };
const categories = { ...window.FeedbackTypes, general: 'Góp ý chung', bug: 'Lỗi trang', other: 'Khác' };
const statusSelect = (select) => {
  for (const [key, label] of Object.entries(labels)) select.add(new Option(label, key));
  return select;
};

statusSelect($('filter'));
for (const [key, label] of Object.entries(categories)) $('categoryFilter').add(new Option(label, key));
$('categoryFilter').onchange = renderReports;
$('filter').onchange = renderReports;

let limit = 12;
let busy = false;

function historyRows() {
  if (!data) return;
  const rows = data.history.filter((h) => !$('historyFilter').value || h.id === $('historyFilter').value);
  $('history').replaceChildren(...rows.slice(0, limit).map((h) => {
    const item = el('div', '', 'log');
    const when = el('div', fmt(h.started));
    when.append(el('small', `${h.trigger} · ${num(Math.ceil((h.ended - h.started) / 1000))} giây`));
    item.append(
      when,
      el('b', data.sources.find((s) => s.id === h.id)?.name || h.id),
      el('span', h.status, h.status.includes('thất bại') ? 'warn' : h.status === 'Đã ghi dữ liệu' ? 'state' : '')
    );
    return item;
  }));
  $('more').hidden = rows.length <= limit;
  if (!rows.length) $('history').append(el('p', 'Chưa có phiên cập nhật nào trong nhật ký.'));
}

const detail = $('reportDetail');
statusSelect($('reportStatus'));
if ($('reportClose')) $('reportClose').onclick = () => detail.close();

function isOutsideDialog(e, dlg) {
  const r = dlg.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}
function enableDialogBackdropClose(dlg) {
  if (!dlg || dlg.dataset.backdropBound) return;
  dlg.dataset.backdropBound = '1';
  let downOutside = false;
  dlg.addEventListener('pointerdown', (e) => {
    downOutside = e.target === dlg && isOutsideDialog(e, dlg);
  });
  dlg.addEventListener('click', (e) => {
    if (downOutside && e.target === dlg && isOutsideDialog(e, dlg)) dlg.close();
    downOutside = false;
  });
}
document.querySelectorAll('dialog').forEach(enableDialogBackdropClose);

async function changeReport(r, select) {
  const status = select.value;
  select.disabled = true;
  try {
    await api('/feedback', 'POST', { id: r.id, status });
    const current = data.feedback?.find((item) => item.id === r.id);
    if (current) current.status = status;
    r.status = status;
    renderReports();
    if (detail.open && detail.dataset.id === r.id) $('reportNotice').textContent = 'Đã chuyển sang ' + labels[status];
    else toast('Đã chuyển sang ' + labels[status]);
  } catch {
    select.value = r.status;
    if (detail.open) $('reportNotice').textContent = 'Không lưu được trạng thái';
    else toast('Không lưu được trạng thái', 'warn');
  } finally {
    select.disabled = false;
  }
}

const readKey = 'fh.admin.readFeedback';
let readIds = new Set();
function readLocal() {
  try { readIds = new Set(JSON.parse(localStorage.getItem(readKey) || '[]')); } catch {}
}
readLocal();

function markRead(items) {
  readLocal();
  for (const r of items || []) readIds.add(r.id);
  const allKnown = [...(data?.feedback || []), ...(data?.photoRequests || [])];
  const ids = allKnown.filter((r) => readIds.has(r.id)).map((r) => r.id);
  try { localStorage.setItem(readKey, JSON.stringify(ids)); } catch {}
  renderAlerts();
}

function renderAlerts() {
  const fbEntries = (data?.feedback || []).map((r) => ({ ...r, _alertKind: 'feedback' }));
  const prEntries = (data?.photoRequests || []).map((r) => ({ ...r, _alertKind: 'photo' }));
  const entries = [...prEntries, ...fbEntries].sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));
  const unread = entries.filter((r) => (r._alertKind === 'photo' ? r.status === 'pending' && !readIds.has(r.id) : !readIds.has(r.id)));
  $('unread').textContent = unread.length;
  $('unread').hidden = !unread.length;
  $('bell').setAttribute('aria-label', `Thông báo · ${unread.length} chưa đọc`);
  $('markAll').disabled = !unread.length;
  const shown = [...unread, ...entries.filter((r) => !unread.includes(r))].slice(0, 30);
  $('alertsList').replaceChildren(...shown.map((r) => {
    const item = el('li');
    const isFresh = unread.includes(r);
    const btn = el('button', '', isFresh ? 'fresh' : '');
    btn.type = 'button';
    btn.dataset.status = r.status;
    if (r._alertKind === 'photo') {
      const colLabel = r.collectionType === 'clubs' ? 'BST CLB' : 'BST ĐTQG';
      const stLabel = r.status === 'pending' ? '⏳ Chờ duyệt' : r.status === 'approved' ? '✓ Đã duyệt' : '✕ Từ chối';
      btn.append(
        el('b', `🖼️ Duyệt ảnh · ${colLabel}`),
        el('span', `Đề xuất ảnh toàn user cho «${r.kitTitle}»`),
        el('small', `${fmt(r.createdAt)} · ${stLabel}`)
      );
      btn.onclick = () => {
        markRead([r]);
        toggleAlerts(false);
        switchPage('photo-requests', true);
      };
    } else {
      btn.append(
        el('b', categories[r.category] || r.category),
        el('span', r.message),
        el('small', `${fmt(r.createdAt)} · ${labels[r.status]}`)
      );
      btn.onclick = () => {
        toggleAlerts(false);
        switchPage('feedback', true);
        openReport(r);
      };
    }
    item.append(btn);
    return item;
  }));
  if (!shown.length) $('alertsList').append(el('li', 'Chưa có thông báo mới.'));
}

function toggleAlerts(show) {
  $('alertsPanel').hidden = !show;
  $('bell').setAttribute('aria-expanded', String(show));
}
$('bell').onclick = () => toggleAlerts($('alertsPanel').hidden);
$('markAll').onclick = () => markRead([...(data?.feedback || []), ...(data?.photoRequests || [])]);
$('alertsSeeAll').onclick = (e) => {
  e.preventDefault();
  toggleAlerts(false);
  $('filter').value = '';
  $('categoryFilter').value = '';
  renderReports();
  switchPage('feedback', true);
};
document.addEventListener('click', (e) => { if (!e.target.closest('.alerts')) toggleAlerts(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('alertsPanel').hidden) { toggleAlerts(false); $('bell').focus(); }
});
window.addEventListener('storage', (e) => { if (e.key === readKey) { readLocal(); renderAlerts(); } });

function openReport(r) {
  markRead([r]);
  detail.dataset.id = r.id;
  $('reportMeta').textContent = categories[r.category] || r.category;
  $('reportTime').textContent = fmt(r.createdAt);
  $('reportBody').textContent = r.message;
  $('reportLinks').replaceChildren();
  for (const [name, value] of [['Trang gửi', r.url], ['Nguồn tham khảo', r.source]]) {
    if (!value) continue;
    const dd = el('dd', value);
    if (/^https?:\/\//i.test(value)) {
      const link = el('a', value);
      link.href = value;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      dd.replaceChildren(link);
    }
    $('reportLinks').append(el('dt', name), dd);
  }
  $('reportLinks').append(el('dt', 'Mã phản hồi'), el('dd', r.id, 'reportCode'));
  const select = $('reportStatus');
  select.value = r.status;
  select.onchange = () => changeReport(r, select);
  $('reportNotice').textContent = '';
  detail.showModal();
  detail.scrollTop = 0;
}

function renderReports() {
  if (!data) return;
  renderAlerts();
  const entries = data.feedback || [];
  const freshCount = entries.filter((r) => r.status === 'new').length;
  $('newCount').textContent = num(freshCount);
  const rows = entries.filter(
    (r) => (!$('filter').value || r.status === $('filter').value) && (!$('categoryFilter').value || r.category === $('categoryFilter').value)
  );
  $('reportCount').textContent = rows.length === entries.length ? num(rows.length) : `${num(rows.length)} / ${num(entries.length)}`;
  $('reports').replaceChildren(...rows.map((r) => {
    const card = el('article');
    const open = el('button', '', 'reportOpen');
    open.type = 'button';
    open.setAttribute('aria-haspopup', 'dialog');
    const time = el('time');
    const [hour, date] = fmt(r.createdAt).split(' ');
    time.append(el('b', hour), el('small', date));
    open.append(
      time,
      el('span', categories[r.category] || r.category, 'categoryTag'),
      el('span', r.message, 'reportPreview'),
      el('span', 'Xem →', 'reportMore')
    );
    open.onclick = () => openReport(r);
    const select = statusSelect(el('select'));
    select.setAttribute('aria-label', 'Trạng thái góp ý ' + r.id);
    select.value = r.status;
    select.onchange = () => changeReport(r, select);
    card.append(open, select);
    return card;
  }));
  if (!rows.length) $('reports').append(el('p', data.feedback ? 'Không có phản hồi nào khớp bộ lọc.' : 'Không đọc được hộp thư.'));
}

function fields() {
  for (const [field, mode] of [['minutes', 'interval'], ['time', 'daily']]) {
    $(field + 'Label').hidden = $(field).disabled = $('mode').value !== mode;
  }
}
function editSchedule(s) {
  const rule = s.schedule || {};
  $('scheduleTitle').textContent = 'Đặt lịch · ' + s.name;
  $('rule').dataset.id = s.id;
  $('mode').value = rule.mode || 'off';
  $('minutes').value = rule.mode === 'interval' ? rule.value : 60;
  $('time').value = rule.mode === 'daily' ? rule.value : '06:00';
  fields();
  $('scheduler').showModal();
}
$('mode').onchange = fields;
if ($('cancel')) $('cancel').onclick = () => $('scheduler').close();
if ($('scheduleClose')) $('scheduleClose').onclick = () => $('scheduler').close();
$('rule').onsubmit = async (event) => {
  event.preventDefault();
  const mode = $('mode').value;
  const value = mode === 'interval' ? Number($('minutes').value) : $('time').value;
  $('save').disabled = true;
  try {
    await api('/schedule', 'POST', { id: $('rule').dataset.id, mode, value });
    $('scheduler').close();
    toast('Đã lưu lịch cập nhật tự động');
    await load();
  } catch {
    $('scheduler').close();
    toast('Không thể lưu lịch', 'warn');
  } finally {
    $('save').disabled = false;
  }
};

$('syncAll').onclick = async () => {
  busy = true;
  renderSources();
  $('batch').textContent = 'Đang đồng bộ các nguồn trực tuyến…';
  try {
    const { results, checked, missing } = await api('/sync/all', 'POST');
    const fail = results.filter((r) => r.status.includes('thất bại')).length;
    const saved = results.filter((r) => r.status === 'Đã ghi dữ liệu').length;
    const summary = `${saved} đã ghi · ${results.length - saved - fail} giữ nguyên · ${fail} thất bại`;
    $('batch').textContent = `${summary} · ${checked - missing.length}/${checked} tệp dự phòng có dữ liệu` + (missing.length ? ' · Thiếu ' + missing.join(', ') : '');
    toast(summary, fail || missing.length ? 'warn' : saved ? 'success' : 'info');
  } catch {
    $('batch').textContent = 'Mất kết nối. Vui lòng kiểm tra kết quả trong lịch sử.';
    toast('Không xác nhận được kết quả đồng bộ', 'warn');
  } finally {
    busy = false;
    await load();
    renderSources();
  }
};

$('historyFilter').onchange = () => { limit = 12; historyRows(); };
$('more').onclick = () => { limit += 12; historyRows(); };
$('static').onchange = renderSources;
$('search').oninput = renderSources;

function renderSources() {
  if (!data) return;
  const term = $('search').value.trim().toLowerCase();
  $('syncAll').disabled = busy || data.sources.some((s) => s.status === 'Đang cập nhật');
  $('syncAll').textContent = busy ? 'Đang cập nhật…' : '⚡ Cập nhật tất cả nguồn';
  const rows = data.sources.filter(
    (s) => (s.refresh || term || $('static').checked) && [s.name, s.provider, s.file].join(' ').toLowerCase().includes(term)
  );
  $('sources').replaceChildren(...rows.map((s) => {
    const row = el('div', '', 'source');
    const title = el('b', s.name);
    const meta = el('div', s.provider);
    title.append(el('small', s.file));
    meta.append(el('small', s.mtimeMs ? fmt(s.mtimeMs) : 'Chưa có tệp'));
    const state = el('div', s.size ? 'Sẵn sàng' : 'Thiếu tệp', s.size ? 'state' : 'warn');
    state.append(el('small', s.size ? num(Math.ceil(s.size / 1024)) + ' KB' : ''));
    if (s.status) state.append(el('small', s.status, s.status.includes('thất bại') ? 'warn' : ''));
    row.append(title, meta, state);
    if (s.refresh) {
      const btn = el('button', 'Đồng bộ ngay');
      const rule = s.schedule;
      const edit = el('button', rule?.mode === 'daily' ? 'Hằng ngày · ' + rule.value : rule?.mode === 'interval' ? `Mỗi ${rule.value} phút` : 'Đặt lịch', 'ghostBtn');
      edit.onclick = () => editSchedule(s);
      const controls = el('div', '', 'controls');
      controls.append(edit, btn);
      if (rule?.next) state.append(el('small', 'Tiếp theo · ' + fmt(rule.next)));
      btn.disabled = busy || s.status === 'Đang cập nhật';
      btn.onclick = async () => {
        btn.disabled = true;
        btn.textContent = 'Đang chạy…';
        try {
          const { status } = await api('/sync/' + s.id, 'POST');
          if (status === 'Đã ghi dữ liệu') toast('Cập nhật thành công · ' + s.name);
          else if (status === 'Giữ bản hiện có') toast(s.name + ' · Giữ bản hiện có', 'info');
          else toast('Cập nhật thất bại · ' + s.name, 'warn');
          await load();
        } catch {
          toast('Không thể xác nhận cập nhật ' + s.name, 'warn');
        } finally {
          btn.disabled = false;
          btn.textContent = 'Đồng bộ ngay';
        }
      };
      row.append(controls);
    } else {
      row.append(el('small', 'Tệp JS dự phòng'));
    }
    return row;
  }));
  if (!rows.length) $('sources').append(el('p', 'Không tìm thấy nguồn dữ liệu phù hợp.'));
}

function syncHealthIndicators(dbStatus, redisStatus) {
  if (dbStatus?.enabled && dbStatus?.connected !== false) {
    $('sidePgDot').className = 'dot ok';
    $('sidePgState').textContent = `${dbStatus.totalTables || 17} bảng`;
    $('navPgBadge').textContent = num(dbStatus.totalRows || 0);
    $('pgTotal').textContent = num(dbStatus.totalRows || 0);
    if ($('kpiPgSub')) $('kpiPgSub').textContent = `Đã kết nối · ${dbStatus.totalTables || 17} bảng dữ liệu →`;
  } else {
    $('sidePgDot').className = 'dot warn';
    $('sidePgState').textContent = 'Mất kết nối';
  }

  if (redisStatus?.connected) {
    $('sideRedisDot').className = 'dot ok';
    $('sideRedisState').textContent = `${num(redisStatus.ttlCount ?? redisStatus.keyCount)} TTL`;
    $('navRedisBadge').textContent = num(redisStatus.keyCount || 0);
    $('redisTotal').textContent = num(redisStatus.keyCount || 0);
    if ($('kpiRedisSub')) {
      $('kpiRedisSub').textContent = `Redis ${redisStatus.info?.version || '8.x'} · ${redisStatus.info?.usedMemory || '0B'} (${num(redisStatus.ttlCount || 0)} khóa có TTL) →`;
    }
  }
}

async function load(manual = false) {
  $('reload').disabled = true;
  try {
    const revision = reportRevision;
    const result = await api('/overview');
    if (data && reportRevision !== revision) result.feedback = data.feedback;
    data = result;

    let week = 0;
    let today = 0;
    for (const [date, views] of Object.entries(data.traffic || {})) {
      const count = Object.values(views).reduce((s, n) => s + n, 0);
      if (date === data.today) today = count;
      if (Date.parse(data.today) - Date.parse(date) < 7 * 86400000) week += count;
    }
    $('today').textContent = num(today);
    $('week').textContent = num(week);
    $('ready').textContent = `${data.sources.filter((s) => s.size).length}/${data.sources.length}`;

    syncHealthIndicators(data.dbStatus, data.redisStatus);

    if ($('historyFilter').options.length === 1) {
      for (const s of data.sources.filter((s) => s.refresh)) $('historyFilter').add(new Option(s.name, s.id));
    }
    charts();
    renderSources();
    historyRows();
    renderPhotoRequests();
    renderReports();

    clearTimeout(load.timer);
    if (data.sources.some((s) => s.status === 'Đang cập nhật')) load.timer = setTimeout(() => load(), 5000);
    if (manual) toast('Đã làm mới dữ liệu quản trị', 'info');

    if (data.jobError) note('Không thể lưu lịch hoặc trạng thái góp ý.', true);
    else note(data.storageError ? 'Không thể lưu thống kê cục bộ.' : `Đồng bộ lúc ${fmt(Date.now())} · Giờ Việt Nam`, data.storageError);
  } catch {
    note('Không tải được tổng quan. Hãy kiểm tra máy chủ Admin đang chạy phiên bản mới nhất.', true);
  } finally {
    $('reload').disabled = false;
  }
}

$('range').onchange = charts;
$('reload').onclick = () => {
  load(true);
  refreshDbPage(true);
  refreshRedisPanel();
  refreshOnlineNow();
  refreshGuestsNow();
  refreshPhotoRequests(false);
};

let reportRevision = 0;
let requestId = 0;
let retry;
async function refreshReports(poll = false) {
  const id = ++requestId;
  clearTimeout(retry);
  try {
    const rows = poll ? (await api('/overview')).feedback : await api('/reports');
    if (!Array.isArray(rows) || id !== requestId) return;
    const old = new Map((data?.feedback || []).map((r) => [r.id, r.status]));
    if (!data) {
      await load();
      if (!data) throw Error();
    }
    const fresh = rows.filter((r) => !old.has(r.id));
    data.feedback = rows;
    reportRevision++;
    renderReports();
    if (fresh.length) toast(`${fresh.length} phản hồi mới · ${categories[fresh[0].category] || fresh[0].category}`, 'info');
    if (detail.open) {
      const r = rows.find((x) => x.id === detail.dataset.id);
      if (r && old.get(r.id) !== r.status) {
        $('reportStatus').value = r.status;
        $('reportNotice').textContent = 'Trạng thái hiện tại · ' + labels[r.status];
      }
    }
    $('streamState').textContent = poll ? 'Chu kỳ 3s' : 'Trực tuyến';
    $('sideStreamDot').className = 'dot ok';
  } catch {
    $('streamState').textContent = 'Thử lại…';
    $('sideStreamDot').className = 'dot warn';
    if (!poll) retry = setTimeout(refreshReports, 5000);
  }
}

load().then(() => {
  let fallback;
  function connect() {
    const events = new EventSource('/feedback-stream');
    events.onopen = () => {
      clearInterval(fallback);
      fallback = null;
      refreshReports();
      refreshPhotoRequests(false);
    };
    events.onmessage = (ev) => {
      let msg = null;
      try { msg = JSON.parse(ev.data || '{}'); } catch {}
      if (msg?.type === 'photo-request') {
        refreshPhotoRequests(true);
      } else if (msg?.type === 'photo-reviewed') {
        refreshPhotoRequests(false);
      } else {
        refreshReports();
        refreshPhotoRequests(false);
      }
    };
    events.onerror = () => {
      $('streamState').textContent = 'Kết nối lại…';
      if (!fallback) {
        refreshReports(true);
        refreshPhotoRequests(false);
        fallback = setInterval(() => { refreshReports(true); refreshPhotoRequests(false); }, 4000);
      }
      if (events.readyState === EventSource.CLOSED) setTimeout(connect, 60000);
    };
  }
  connect();
});

// ============================================================================
// DUYỆT ẢNH ÁO ĐẤU ĐỀ XUẤT TOÀN HỆ THỐNG (BST ĐTQG & BST CLB)
// ============================================================================
function resolvePreviewUrl(u) {
  const s = String(u || '').trim();
  if (!s) return '';
  if (/^https?:\/\/|^data:/i.test(s)) return s;
  return '/' + s.replace(/^\/+/, '');
}

function renderPhotoRequests() {
  if (!$('photoReqList')) return;
  const all = Array.isArray(data?.photoRequests) ? data.photoRequests : [];
  const pendingCount = all.filter((r) => r.status === 'pending').length;
  if ($('pendingPhotosBadge')) $('pendingPhotosBadge').textContent = num(pendingCount);
  renderAlerts();

  const colFilter = $('photoReqColFilter')?.value || '';
  const stFilter = $('photoReqStatusFilter')?.value || '';
  const q = ($('photoReqSearch')?.value || '').trim().toLowerCase();

  const rows = all.filter((r) => {
    if (colFilter && r.collectionType !== colFilter) return false;
    if (stFilter && r.status !== stFilter) return false;
    if (q) {
      const hay = `${r.kitTitle} ${r.kitId} ${r.guestCode} ${r.senderShort} ${r.photoUrl}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if ($('photoReqCount')) {
    $('photoReqCount').textContent = rows.length === all.length
      ? `${num(all.length)} (${num(pendingCount)} chờ duyệt)`
      : `${num(rows.length)} / ${num(all.length)}`;
  }

  const list = $('photoReqList');
  list.replaceChildren();
  if (!rows.length) {
    list.append(el('p', all.length ? 'Không có yêu cầu duyệt ảnh nào khớp bộ lọc.' : 'Chưa có yêu cầu đề xuất ảnh toàn hệ thống nào từ người dùng.', 'emptyHint'));
    return;
  }

  for (const r of rows) {
    const card = el('article', '', `photoReqCard status-${r.status}`);
    const head = el('div', '', 'photoReqHead');
    const leftMeta = el('div', '', 'photoReqTitleWrap');
    const colLabel = r.collectionType === 'vn-clubs'
      ? '🇻🇳 BST CLB Việt Nam'
      : r.collectionType === 'clubs'
        ? '🏟️ BST CLB'
        : '🌐 BST ĐTQG';
    const colBadge = el('span', colLabel, 'categoryTag');
    const titleEl = el('strong', r.kitTitle || r.kitId);
    const subEl = el('small', `Mã áo: ${r.kitId} · Người gửi: ${r.guestCode ? 'Khách #' + r.guestCode : 'ID ' + (r.senderShort || 'ẩn danh')} · Lúc ${fmt(r.createdAt)}`);
    leftMeta.append(colBadge, titleEl, subEl);

    const stText = r.status === 'pending' ? '⏳ Đang chờ duyệt' : r.status === 'approved' ? '✓ Đã duyệt (Toàn user)' : '✕ Đã từ chối';
    const stBadge = el('span', stText, `photoStatusPill st-${r.status}`);
    head.append(leftMeta, stBadge);

    const compare = el('div', '', 'photoCompareBox');
    const curBox = el('div', '', 'photoPane');
    curBox.append(el('span', 'Ảnh hiện tại trên hệ thống', 'photoPaneLabel'));
    if (r.currentPhoto) {
      const curImg = el('img');
      curImg.src = resolvePreviewUrl(r.currentPhoto);
      curImg.alt = 'Ảnh hiện tại';
      curImg.loading = 'lazy';
      curBox.append(curImg);
    } else {
      curBox.append(el('div', 'Chưa có ảnh gốc', 'photoEmptySlot'));
    }

    const propBox = el('div', '', 'photoPane proposed');
    propBox.append(el('span', 'Ảnh mới người dùng đề xuất', 'photoPaneLabel'));
    const resolvedPropUrl = resolvePreviewUrl(r.photoUrl);
    const propImg = el('img');
    propImg.src = resolvedPropUrl;
    propImg.alt = 'Ảnh đề xuất';
    propImg.loading = 'lazy';
    const isUploadedFile = /^\/?assets\/real-photos\/user-uploads\//i.test(r.photoUrl || '');
    const linkLabel = isUploadedFile ? `📁 Ảnh tải từ máy user (${String(r.photoUrl).split('/').pop()})` : r.photoUrl;
    const urlLink = el('a', linkLabel, 'photoUrlLink');
    urlLink.href = resolvedPropUrl;
    urlLink.target = '_blank';
    urlLink.rel = 'noopener noreferrer';
    propBox.append(propImg, urlLink);
    compare.append(curBox, propBox);

    const foot = el('div', '', 'photoReqFoot');
    const rejectBtn = el('button', r.status === 'rejected' ? '✕ Đã từ chối' : '✕ Từ chối', 'dangerBtn');
    rejectBtn.type = 'button';
    rejectBtn.disabled = r.status === 'rejected';

    if (r.status === 'rejected') {
      const btnWrap = el('div', '', 'controls');
      btnWrap.append(rejectBtn);
      foot.append(btnWrap);
    } else {
      const noteInput = el('input');
      noteInput.type = 'text';
      noteInput.className = 'photoNoteInput';
      noteInput.placeholder = 'Ghi chú gửi cho user (tùy chọn, vd: Ảnh đẹp chuẩn áo thật / Ảnh dính người)...';
      noteInput.value = r.adminNote || '';

      const btnWrap = el('div', '', 'controls');
      const approveBtn = el('button', r.status === 'approved' ? '✓ Đã duyệt' : '✓ Duyệt & Áp dụng toàn user', 'primaryBtn');
      approveBtn.type = 'button';
      approveBtn.disabled = r.status === 'approved';

      const submitDecision = async (decision) => {
        approveBtn.disabled = true;
        rejectBtn.disabled = true;
        try {
          const res = await api('/photo-requests/review', 'POST', {
            id: r.id,
            status: decision,
            adminNote: noteInput.value.trim()
          });
          if (res?.ok) {
            r.status = decision;
            r.adminNote = noteInput.value.trim();
            r.reviewedAt = Date.now();
            markRead([r]);
            renderPhotoRequests();
            toast(
              decision === 'approved'
                ? `Đã duyệt ảnh «${r.kitTitle}» cho toàn bộ user & gửi thông báo cho người đóng góp`
                : `Đã từ chối đề xuất ảnh «${r.kitTitle}» & gửi thông báo cho người đóng góp`,
              decision === 'approved' ? 'success' : 'info'
            );
          }
        } catch {
          toast('Không thể lưu quyết định xét duyệt ảnh', 'warn');
          renderPhotoRequests();
        }
      };

      approveBtn.onclick = () => submitDecision('approved');
      rejectBtn.onclick = () => submitDecision('rejected');
      btnWrap.append(approveBtn, rejectBtn);
      foot.append(noteInput, btnWrap);
    }

    card.append(head, compare, foot);
    list.append(card);
  }
}

refreshPhotoRequests = async (notifyToast = false) => {
  try {
    const res = await api('/photo-requests');
    if (!res?.ok || !Array.isArray(res.items)) return;
    const prevIds = new Set((data?.photoRequests || []).map((x) => x.id));
    if (!data) await load();
    if (!data) return;
    const freshPending = res.items.filter((x) => x.status === 'pending' && !prevIds.has(x.id));
    data.photoRequests = res.items;
    renderPhotoRequests();
    if (notifyToast && freshPending.length) {
      toast(`🖼️ Có yêu cầu duyệt ảnh toàn hệ thống mới: «${freshPending[0].kitTitle}»`, 'info');
    }
  } catch {}
};

if ($('photoReqColFilter')) $('photoReqColFilter').onchange = renderPhotoRequests;
if ($('photoReqStatusFilter')) $('photoReqStatusFilter').onchange = renderPhotoRequests;
if ($('photoReqSearch')) $('photoReqSearch').oninput = renderPhotoRequests;
if ($('photoReqRefreshBtn')) $('photoReqRefreshBtn').onclick = () => refreshPhotoRequests(false);

// ============================================================================
// TRANG 4: KHÁCH TRỰC TUYẾN & DANH BẠ HỒ SƠ KHÁCH
// ============================================================================
{
  const clock = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', timeStyle: 'medium' });
  let visitors = [];
  let busyOnline = false;

  function showVisitors() {
    const q = $('onlineSearch').value.trim().toLowerCase();
    const list = visitors.filter((row) => [row.id, row.ip, row.page].some((v) => String(v || '').toLowerCase().includes(q)));
    $('onlineCount').textContent = num(visitors.length);
    $('navOnlineBadge').textContent = num(visitors.length);
    $('onlineInfo').textContent = 'Trong 60 giây gần nhất · Cập nhật mỗi 5 giây · Giờ Việt Nam' + (q ? ` · ${num(list.length)} kết quả` : '');
    const body = document.createDocumentFragment();
    for (const row of list) {
      const tr = el('tr');
      for (const value of [row.id, row.ip, row.page, clock.format(row.since), clock.format(row.lastSeen)]) {
        tr.append(el('td', value));
      }
      body.append(tr);
    }
    if (!list.length) {
      const tr = el('tr');
      const td = el('td', q ? 'Không có khách khớp từ khóa.' : 'Hiện chưa có khách đang mở trang.');
      td.colSpan = 5;
      tr.append(td);
      body.append(tr);
    }
    $('onlineRows').replaceChildren(body);
  }

  async function refreshOnline() {
    if (busyOnline || document.hidden) return;
    busyOnline = true;
    try {
      visitors = await api('/online');
      showVisitors();
    } catch {
      visitors = [];
      $('onlineCount').textContent = '—';
      $('onlineInfo').textContent = 'Đang kết nối lại danh sách trực tuyến…';
    } finally {
      busyOnline = false;
    }
  }
  refreshOnlineNow = refreshOnline;
  $('onlineSearch').addEventListener('input', showVisitors);
  document.addEventListener('visibilitychange', refreshOnline);
  setInterval(refreshOnline, 5000);
  refreshOnline();
}

{
  let offset = 0;
  let serial = 0;
  let timer,sessionView=0;
  const panel=$('sessionPanel'),list=$('sessionRows');
  $('closeSessions').onclick=()=>panel.close();
  async function sessions(g){
    const view=++sessionView;
    $('sessionEmail').textContent=g.email;
    list.textContent='Đang tải…';
    if(!panel.open)panel.showModal();
    try{
      const rows=await api('/players/sessions?code='+encodeURIComponent(g.code));
      if(view!==sessionView)return;
      list.textContent=rows.length?rows.length+' phiên đang hoạt động':'Không có phiên đang hoạt động.';
      function revoke(id,title){
        const button=el('button',title,'ghostBtn');
        button.onclick=async()=>{
          if(!confirm(title+' · '+g.email+'?'))return;
          button.disabled=true;
          try{await api('/players/revoke','POST',{code:g.code,id});toast('Đã thu hồi phiên.')}
          catch{toast('Không thể thu hồi. Hãy kiểm tra lại danh sách.','warn')}
          if(panel.open&&sessionView===view)await sessions(g);
        };
        return button;
      }
      for(const row of rows){
        const line=el('div','','sessionItem'),info=el('div');
        info.append(el('strong','Phiên #'+row.id.slice(0,8)),el('small','Hết hạn '+fmt(row.expires)));
        line.append(info,revoke(row.id,'Thu hồi'));
        list.append(line);
      }
      if(rows.length)list.append(revoke('all','Đăng xuất mọi thiết bị'));
    }catch{if(view===sessionView)list.textContent='Không đọc được phiên.'}
  }
  async function mailStatus(){
    try{
      const {user,env}=await api('/players/mail');
      $('mailState').classList.toggle('ready',!!user);
      $('mailState').textContent=user?'Đã cấu hình · '+user:'Chưa cấu hình';
      $('switchSender').hidden=!user||!!env;
      $('cancelSender').hidden=!user;
      if(user)$('otpPanel').open=false;
      $('mailUser').value=user||'';
      $('mailSetup').hidden=!!env||!!user;
    }catch{$('mailState').textContent='Không đọc được cấu hình'}
  }
  mailStatus();
  $('switchSender').onclick=()=>{
    $('switchSender').hidden=true;
    $('mailSetup').hidden=false;
    $('mailUser').value='';$('mailPass').value='';
    $('mailUser').focus();
  };
  $('cancelSender').onclick=()=>{$('mailPass').value='';mailStatus()};
  $('mailSetup').onsubmit=async e=>{
    e.preventDefault();
    const button=e.target.querySelector('button');
    $('cancelSender').disabled=true;button.disabled=true;$('mailState').classList.remove('ready');$('mailState').textContent='Đang kiểm tra Gmail…';
    try{
      await api('/players/mail','POST',{user:$('mailUser').value,password:$('mailPass').value});
      await mailStatus();toast('Đã lưu Gmail gửi mã.');
    }catch{$('mailState').textContent='Chưa lưu. Kiểm tra Gmail, mật khẩu ứng dụng và kết nối SMTP.'}
    finally{$('cancelSender').disabled=false;$('mailPass').value='';button.disabled=false}
  };
  $('guestFilter').onchange=()=>{offset=0;guests()};
  async function guests() {
    const current = ++serial;
    try {
      const { total, guests: rows } = await api('/guests?registered='+$('guestFilter').value+'&offset=' + offset + '&q=' + encodeURIComponent($('guestSearch').value));
      if (current !== serial) return;
      $('guestRows').replaceChildren(...rows.map((g) => {
        const tr = el('tr');
        for (const value of [g.code, fmt(+g.created), fmt(+g.seen), num(+g.points), num(g.packs)]) {
          tr.append(el('td', value));
        }
        const account=el('td',g.nickname||'Khách'),state=el('td'),actions=el('td');
        if(g.email){
          account.append(el('br'),el('small',g.email));
          const toggle=el('button',g.locked?'Mở khóa':'Khóa','ghostBtn');
          toggle.onclick=async()=>{
            if(!confirm(toggle.textContent+' tài khoản '+g.email+'?'))return;
            toggle.disabled=true;
            try{await api('/players/lock','POST',{code:g.code,locked:!g.locked});toast('Đã cập nhật tài khoản.')}
            catch{toast('Không cập nhật được tài khoản.','warn')}
            await guests();
          };
          const show=el('button','Phiên đăng nhập','ghostBtn');
          show.onclick=()=>sessions(g);
          state.append(el('span',g.locked?'Đã khóa':'Hoạt động',g.locked?'accountBadge locked':'accountBadge'));
          toggle.classList.add(g.locked?'unlock':'lock');
          actions.append(show,toggle);
        }
        if(!g.email){state.textContent='—';actions.textContent='—'}
        tr.append(account,state,actions);
        [...tr.cells].forEach((cell,i)=>cell.dataset.label=$('guestDirectory').querySelectorAll('th')[i].textContent);
        return tr;
      }));
      $('guestTotal').textContent = `${num(total)} hồ sơ`;
      $('guestPage').textContent = total ? `Hiển thị ${num(offset + 1)}–${num(offset + rows.length)} / ${num(total)} hồ sơ` : 'Chưa có hồ sơ phù hợp';
      $('guestPrev').disabled = offset === 0;
      $('guestNext').disabled = offset + 25 >= total;
    } catch {
      $('guestPage').textContent = 'Không đọc được hồ sơ khách.';
    }
  }
  refreshGuestsNow = guests;
  $('guestSearch').oninput = () => { clearTimeout(timer); offset = 0; timer = setTimeout(guests, 220); };
  $('guestPrev').onclick = () => { offset = Math.max(0, offset - 25); guests(); };
  $('guestNext').onclick = () => { offset += 25; guests(); };
  setInterval(() => { if (!document.hidden && activePage === 'visitors') guests(); }, 15000);
  guests();
}

// ============================================================================
// TRANG 2: QUẢN LÝ BẢNG POSTGRESQL (17 BẢNG - BỐ CỤC 2 CỘT)
// ============================================================================
{
  let tables = [];
  let activeTableId = 'kits';
  let offset = 0;
  let searchTimer = null;
  let editingId = null;

  const colLabels = {
    id: 'Mã ID', country_name: 'Đội tuyển', fifa_code: 'FIFA', year: 'Năm',
    kit_type: 'Loại áo', brand_name: 'Hãng', title: 'Tiêu đề', name: 'Tên',
    confed: 'Liên đoàn', fifa_rank: 'Hạng FIFA', brand_2026: 'Hãng 2026',
    featured: 'Tiêu biểu', country_code: 'QG', city: 'Thành phố', ground: 'Sân nhà',
    founded: 'Thành lập', league_id: 'Giải đấu', pos: 'Vị trí', era: 'Thời kỳ',
    shirt_number: 'Số áo', ballon_dor: 'QBV', category: 'Nhóm', club_name: 'CLB',
    stadium: 'Sân vận động', player_count: 'Số cầu thủ', updated_at: 'Cập nhật',
    kind: 'Phân loại', team_a: 'Đội A', team_b: 'Đội B', match_count: 'Số trận',
    last_date: 'Trận cuối', opened: 'Mở cửa', capacity: 'Sức chứa', brand: 'Hãng',
    tournament: 'Giải đấu', short_name: 'Tên ngắn', region: 'Khu vực', status: 'Trạng thái',
    tournament_id: 'Mã giải', champ_vi: 'Vô địch', score: 'Tỷ số', runner_vi: 'Á quân',
    host: 'Chủ nhà / Sân', award_type: 'Giải thưởng', player_name: 'Cầu thủ',
    club: 'CLB', metric: 'Thông số', message: 'Nội dung', url: 'Trang',
    created_at: 'Thời gian', sum: 'Tổng sao', cnt: 'Lượt chấm', top_tier: 'Tier',
    user_name: 'Người dùng', visit_date: 'Ngày', view_name: 'Trang xem', views: 'Lượt xem',
    label: 'Tên gói dữ liệu', synced_at: 'Đồng bộ lúc'
  };

  function currentSpec() {
    return tables.find((t) => t.id === activeTableId);
  }

  function pageLimit() {
    return Math.max(10, parseInt($('dbLimitSelect')?.value || '25', 10) || 25);
  }

  function renderChipsAndSelect() {
    const chips = $('dbTableChips');
    const sel = $('dbTableSelect');
    const tableFilter = ($('dbTableFilterInput')?.value || '').trim().toLowerCase();
    chips.replaceChildren();
    sel.replaceChildren();

    const groups = new Map();
    for (const t of tables) {
      if (!groups.has(t.group)) groups.set(t.group, []);
      groups.get(t.group).push(t);
    }

    for (const [grpName, items] of groups) {
      const visibleItems = tableFilter
        ? items.filter((t) => `${t.label} ${t.id}`.toLowerCase().includes(tableFilter))
        : items;

      if (visibleItems.length) {
        chips.append(el('div', grpName, 'dbGroupHeading'));
        for (const t of visibleItems) {
          const chip = el('button', '', 'tableChip' + (t.id === activeTableId ? ' active' : ''));
          chip.type = 'button';
          chip.append(el('span', t.label), el('b', num(t.count)));
          chip.onclick = () => selectTable(t.id);
          chips.append(chip);
        }
      }

      const optgroup = document.createElement('optgroup');
      optgroup.label = grpName;
      for (const t of items) {
        const opt = new Option(`${t.label} (${num(t.count)})`, t.id);
        opt.selected = t.id === activeTableId;
        optgroup.append(opt);
      }
      sel.append(optgroup);
    }

    const totalAll = tables.reduce((s, t) => s + (t.count || 0), 0);
    $('dbTotalBadge').textContent = `${tables.length} bảng · ${num(totalAll)}`;
    $('dbTotalBadge').className = 'pillBadge ok';
    $('navPgBadge').textContent = num(totalAll);
    $('pgTotal').textContent = num(totalAll);
    $('sidePgDot').className = 'dot ok';
    $('sidePgState').textContent = `${tables.length} bảng`;

    const spec = currentSpec();
    if (spec) {
      $('dbActiveTableTitle').textContent = `${spec.label} (${spec.id})`;
      $('dbActiveTableGroup').textContent = `${spec.group} · Tổng ${num(spec.count)} bản ghi trên PostgreSQL`;
    }
  }

  function syncFilterOptions() {
    const spec = currentSpec();
    const fSel = $('dbFilterSelect');
    fSel.replaceChildren();
    if (!spec || !spec.filterColumn || !spec.filterOptions?.length) {
      fSel.hidden = true;
      return;
    }
    fSel.hidden = false;
    fSel.add(new Option(`Tất cả (${colLabels[spec.filterColumn] || spec.filterColumn})`, ''));
    for (const optVal of spec.filterOptions) {
      fSel.add(new Option(optVal, optVal));
    }
  }

  function selectTable(id) {
    activeTableId = id;
    offset = 0;
    $('dbSearchInput').value = '';
    renderChipsAndSelect();
    syncFilterOptions();
    loadRows();
  }

  function formatCellValue(col, val) {
    if (val === null || val === undefined || val === '') return '—';
    if (typeof val === 'boolean') return val ? '✓ Có' : '—';
    if ((col === 'updated_at' || col === 'created_at' || col === 'synced_at') && typeof val === 'string') return fmt(val);
    if (typeof val === 'number' && col !== 'year' && col !== 'opened') return num(val);
    const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
    return str.length > 76 ? str.slice(0, 73) + '…' : str;
  }

  async function loadTables(keepSelection = true) {
    try {
      const res = await api('/db/tables');
      if (!res.ok || !res.tables?.length) {
        $('dbTotalBadge').textContent = 'Chưa kết nối PostgreSQL';
        $('dbTotalBadge').className = 'pillBadge warn';
        $('sidePgDot').className = 'dot warn';
        $('sidePgState').textContent = 'Chưa cấu hình';
        return;
      }
      tables = res.tables;
      if (!keepSelection || !tables.some((t) => t.id === activeTableId)) {
        activeTableId = tables[0].id;
      }
      renderChipsAndSelect();
      if ($('dbFilterSelect').options.length === 0) syncFilterOptions();
      await loadRows();
    } catch {
      $('dbTotalBadge').textContent = 'Mất kết nối PG';
      $('dbTotalBadge').className = 'pillBadge warn';
      $('dbPageInfo').textContent = 'Không kết nối được PostgreSQL. Hãy đảm bảo máy chủ đã khởi động lại.';
      $('sidePgDot').className = 'dot warn';
      $('sidePgState').textContent = 'Lỗi kết nối';
    }
  }
  refreshDbPage = loadTables;

  async function loadRows() {
    const spec = currentSpec();
    if (!spec) return;
    const lim = pageLimit();
    const q = $('dbSearchInput').value.trim();
    const filter = $('dbFilterSelect').hidden ? '' : $('dbFilterSelect').value;
    try {
      const res = await api(`/db/rows?table=${encodeURIComponent(spec.id)}&offset=${offset}&limit=${lim}&q=${encodeURIComponent(q)}&filter=${encodeURIComponent(filter)}`);
      const trHead = el('tr');
      for (const col of res.columns) trHead.append(el('th', colLabels[col] || col));
      trHead.append(el('th', 'Thao tác'));
      $('dbHead').replaceChildren(trHead);

      const frag = document.createDocumentFragment();
      for (const row of res.rows) {
        const tr = el('tr');
        for (const col of res.columns) {
          const td = el('td', formatCellValue(col, row[col]));
          td.title = row[col] == null ? '' : String(row[col]);
          tr.append(td);
        }
        const actionTd = el('td');
        const wrap = el('div', '', 'rowActions');
        const editBtn = el('button', 'Sửa');
        editBtn.type = 'button';
        editBtn.onclick = () => openEditor(row.id);
        const delBtn = el('button', 'Xóa', 'dangerBtn');
        delBtn.type = 'button';
        delBtn.onclick = () => removeRow(row.id);
        wrap.append(editBtn, delBtn);
        actionTd.append(wrap);
        tr.append(actionTd);
        frag.append(tr);
      }
      if (!res.rows.length) {
        const tr = el('tr');
        const td = el('td', q || filter ? 'Không tìm thấy bản ghi nào khớp bộ lọc.' : 'Bảng hiện chưa có bản ghi.');
        td.colSpan = res.columns.length + 1;
        tr.append(td);
        frag.append(tr);
      }
      $('dbRows').replaceChildren(frag);
      const currPage = Math.floor(offset / lim) + 1;
      const totalPages = Math.max(1, Math.ceil(res.total / lim));
      $('dbPageInfo').textContent = res.total
        ? `Trang ${num(currPage)}/${num(totalPages)} · Hiển thị ${num(offset + 1)}–${num(offset + res.rows.length)} / ${num(res.total)} bản ghi`
        : `0 bản ghi (${spec.label})`;
      $('dbPrev').disabled = offset === 0;
      $('dbNext').disabled = offset + lim >= res.total;
    } catch {
      $('dbPageInfo').textContent = 'Lỗi truy vấn bảng ' + spec.label;
    }
  }

  async function openEditor(rowId = null) {
    const spec = currentSpec();
    if (!spec) return;
    editingId = rowId;
    $('recordError').textContent = '';
    $('recordEditorTitle').textContent = (rowId ? 'Chỉnh sửa · ' : 'Thêm mới · ') + spec.label;
    $('recordDeleteBtn').hidden = !rowId;

    let rowData = {};
    if (rowId) {
      try {
        const res = await api(`/db/row?table=${encodeURIComponent(spec.id)}&id=${encodeURIComponent(rowId)}`);
        rowData = res.row || {};
      } catch {
        toast('Không tải được chi tiết bản ghi', 'warn');
        return;
      }
    }

    const container = $('recordFields');
    container.replaceChildren();
    for (const f of spec.fields) {
      const isWide = f.type === 'textarea' || f.type === 'json';
      const lbl = el('label', f.label + (f.required ? ' *' : ''), isWide ? 'fullRow' : '');
      let input;
      const rawVal = rowData[f.key];
      if (f.type === 'select') {
        input = document.createElement('select');
        for (const opt of f.options || []) input.add(new Option(opt || '(Trống)', opt));
        if (rawVal !== undefined && rawVal !== null) input.value = String(rawVal);
      } else if (f.type === 'boolean') {
        input = document.createElement('select');
        input.add(new Option('Không (false)', 'false'));
        input.add(new Option('Có (true)', 'true'));
        input.value = rawVal ? 'true' : 'false';
      } else if (f.type === 'textarea' || f.type === 'json') {
        input = document.createElement('textarea');
        input.rows = f.type === 'json' ? 6 : 3;
        if (f.type === 'json') {
          input.value = rawVal !== undefined && rawVal !== null
            ? JSON.stringify(rawVal, null, 2)
            : (f.key.endsWith('s') || f.key === 'players' || f.key === 'matches' ? '[]' : '{}');
        } else {
          input.value = rawVal ?? '';
        }
      } else {
        input = document.createElement('input');
        input.type = f.type === 'number' ? 'number' : 'text';
        input.value = rawVal ?? (f.type === 'number' ? '2026' : '');
        if (f.key === 'id' && rowId) input.readOnly = true;
      }
      if (f.required) input.required = true;
      input.dataset.fieldKey = f.key;
      input.dataset.fieldType = f.type;
      lbl.append(input);
      container.append(lbl);
    }
    $('recordEditor').showModal();
  }

  async function removeRow(rowId) {
    const spec = currentSpec();
    if (!spec || !rowId) return;
    if (!confirm(`Xóa bản ghi "${rowId}" khỏi bảng "${spec.label}" trên PostgreSQL?`)) return;
    try {
      await api('/db/delete', 'POST', { table: spec.id, id: rowId });
      toast(`Đã xóa "${rowId}" và làm mới cache Redis`);
      if ($('recordEditor').open) $('recordEditor').close();
      await loadTables(true);
      refreshRedisPanel();
    } catch {
      toast('Không thể xóa bản ghi', 'warn');
    }
  }

  $('recordForm').onsubmit = async (e) => {
    e.preventDefault();
    const spec = currentSpec();
    if (!spec) return;
    $('recordError').textContent = '';
    const record = {};
    try {
      for (const input of $('recordFields').querySelectorAll('[data-field-key]')) {
        const key = input.dataset.fieldKey;
        const type = input.dataset.fieldType;
        if (type === 'json') {
          const txt = input.value.trim();
          record[key] = txt ? JSON.parse(txt) : {};
        } else if (type === 'number') {
          record[key] = Number(input.value || 0);
        } else if (type === 'boolean') {
          record[key] = input.value === 'true';
        } else {
          record[key] = input.value;
        }
      }
    } catch (err) {
      $('recordError').textContent = 'Định dạng JSON không hợp lệ: ' + err.message;
      return;
    }

    $('recordSaveBtn').disabled = true;
    try {
      await api('/db/save', 'POST', { table: spec.id, record });
      $('recordEditor').close();
      toast(`Đã lưu "${record.id}" vào PostgreSQL & làm mới Redis`);
      await loadTables(true);
      refreshRedisPanel();
    } catch {
      $('recordError').textContent = 'Không thể lưu bản ghi (hãy kiểm tra các trường bắt buộc).';
    } finally {
      $('recordSaveBtn').disabled = false;
    }
  };

  if ($('recordCloseBtn')) $('recordCloseBtn').onclick = () => $('recordEditor').close();
  if ($('recordCancelBtn')) $('recordCancelBtn').onclick = () => $('recordEditor').close();
  $('recordDeleteBtn').onclick = () => { if (editingId) removeRow(editingId); };
  $('dbCreateBtn').onclick = () => openEditor(null);
  $('dbTableSelect').onchange = (e) => selectTable(e.target.value);
  $('dbTableFilterInput').oninput = renderChipsAndSelect;
  $('dbFilterSelect').onchange = () => { offset = 0; loadRows(); };
  $('dbLimitSelect').onchange = () => { offset = 0; loadRows(); };
  $('dbSearchInput').oninput = () => {
    clearTimeout(searchTimer);
    offset = 0;
    searchTimer = setTimeout(loadRows, 220);
  };
  $('dbPrev').onclick = () => { offset = Math.max(0, offset - pageLimit()); loadRows(); };
  $('dbNext').onclick = () => { offset += pageLimit(); loadRows(); };
  $('dbRefreshBtn').onclick = () => loadTables(true);
  $('dbReseedBtn').onclick = async () => {
    $('dbReseedBtn').disabled = true;
    try {
      const res = await api('/db/reseed', 'POST', { overwrite: false });
      toast(`Đồng bộ hoàn tất (${res.elapsedMs}ms) · Đã nạp ${res.redis?.warmed || 0} cache Redis`);
      await loadTables(true);
      refreshRedisPanel();
    } catch {
      toast('Đồng bộ từ file JS thất bại', 'warn');
    } finally {
      $('dbReseedBtn').disabled = false;
    }
  };

  loadTables(false);
}

// ============================================================================
// TRANG 3: BỘ NHỚ ĐỆM REDIS & GIÁM SÁT TTL ĐẾM NGƯỢC
// ============================================================================
{
  let redisKeys = [];
  let fetchedAt = Date.now();
  let selectedKey = '';
  let searchTimer = null;

  function humanTtl(sec) {
    if (sec === -1) return 'Vĩnh viễn (-1)';
    if (sec <= 0) return 'Đã hết hạn';
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${num(sec)}s (${h}h ${m}p ${s}s)`;
    if (m > 0) return `${num(sec)}s (${m}p ${s}s)`;
    return `${sec} giây`;
  }

  function humanUptime(sec) {
    const s = Number(sec || 0);
    if (s >= 3600) return `Uptime: ${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}p`;
    if (s >= 60) return `Uptime: ${Math.floor(s / 60)} phút`;
    return `Uptime: ${s} giây`;
  }

  function renderRedisTable() {
    const elapsedSec = Math.floor((Date.now() - fetchedAt) / 1000);
    const frag = document.createDocumentFragment();
    for (const item of redisKeys) {
      const liveTtl = item.ttl > 0 ? Math.max(0, item.ttl - elapsedSec) : item.ttl;
      const tr = el('tr');
      const shortText = (str, max) => (str && str.length > max ? str.slice(0, max - 1) + '…' : str || '—');
      const keyTd = el('td', shortText(item.key, 30));
      keyTd.title = item.key;
      const typeTd = el('td', item.type);
      const ttlTd = el('td');
      const badgeCls = liveTtl < 0 ? 'ttlBadge none' : liveTtl < 180 ? 'ttlBadge short' : 'ttlBadge';
      ttlTd.append(el('span', '⏱ ' + humanTtl(liveTtl), badgeCls));
      const sizeTd = el('td', item.size >= 1024 ? (item.size / 1024).toFixed(1) + ' KB' : item.size + ' B');
      const prevTd = el('td', shortText(item.preview, 44));
      prevTd.title = item.preview || '';

      const actTd = el('td');
      const wrap = el('div', '', 'rowActions');
      const viewBtn = el('button', 'Xem JSON');
      viewBtn.type = 'button';
      viewBtn.onclick = () => inspectKey(item.key);
      const extBtn = el('button', '+1h TTL');
      extBtn.type = 'button';
      extBtn.onclick = async () => {
        try {
          await api('/redis/expire', 'POST', { key: item.key, ttl: 3600 });
          toast(`Đã đặt lại TTL = 3600s cho ${item.key}`);
          loadRedis();
        } catch {
          toast('Không gia hạn được TTL', 'warn');
        }
      };
      const delBtn = el('button', 'Xóa', 'dangerBtn');
      delBtn.type = 'button';
      delBtn.onclick = async () => {
        try {
          await api('/redis/delete', 'POST', { key: item.key });
          toast(`Đã xóa key ${item.key}`);
          loadRedis();
        } catch {
          toast('Không xóa được key', 'warn');
        }
      };
      wrap.append(viewBtn, extBtn, delBtn);
      actTd.append(wrap);
      tr.append(keyTd, typeTd, ttlTd, sizeTd, prevTd, actTd);
      frag.append(tr);
    }
    if (!redisKeys.length) {
      const tr = el('tr');
      const td = el('td', 'Chưa có key nào khớp bộ lọc. Nhấn "⚡ Nạp sẵn Cache (TTL 1 giờ)" để khởi tạo ngay bộ đệm có TTL.');
      td.colSpan = 6;
      tr.append(td);
      frag.append(tr);
    }
    $('redisRows').replaceChildren(frag);
  }

  async function loadRedis() {
    const q = $('redisSearchInput').value.trim();
    try {
      const res = await api('/redis/status?q=' + encodeURIComponent(q));
      fetchedAt = Date.now();
      redisKeys = res.keys || [];
      const withTtl = redisKeys.filter((k) => k.ttl > 0).length;

      if (!q) {
        $('redisTotal').textContent = num(redisKeys.length);
        $('navRedisBadge').textContent = num(redisKeys.length);
      }

      if (res.connected) {
        $('sideRedisDot').className = 'dot ok';
        $('sideRedisState').textContent = `${num(withTtl)} TTL`;
        $('redisStateBadge').textContent = 'Đang kết nối';
        $('redisStateBadge').className = 'pillBadge ok';

        $('redisCardState').textContent = `Trực tuyến (v${res.info.version})`;
        $('redisCardVersion').textContent = `${res.info.connectedClients || 1} kết nối · 127.0.0.1:56379`;
        $('redisCardMemory').textContent = `${res.info.usedMemory} / ${res.info.maxMemory}`;
        $('redisCardPolicy').textContent = `Chính sách: ${res.info.policy}`;
        $('redisCardTtlCount').textContent = `${num(withTtl)} / ${num(redisKeys.length)}`;
        $('redisCardTotalKeys').textContent = q ? `Đang lọc theo "${q}"` : 'Tất cả khóa đều có TTL tự động';

        const totalHits = (res.info.redisHits || 0) + (res.metrics?.hits || 0);
        const totalMisses = (res.info.redisMisses || 0) + (res.metrics?.misses || 0);
        $('redisCardHits').textContent = `${num(totalHits)} Hits`;
        $('redisCardUptime').textContent = `${num(totalMisses)} Misses · ${humanUptime(res.info.uptimeSeconds)}`;

        $('redisSummary').textContent = `Đang hiển thị ${num(redisKeys.length)} khóa (${num(withTtl)} khóa đang đếm ngược TTL trực tiếp từng giây).`;
      } else {
        $('sideRedisDot').className = 'dot warn';
        $('sideRedisState').textContent = 'Chưa kết nối';
        $('redisStateBadge').textContent = 'Chưa kết nối Redis';
        $('redisStateBadge').className = 'pillBadge warn';
        $('redisCardState').textContent = 'Chưa kết nối';
      }
      renderRedisTable();
    } catch {
      $('sideRedisDot').className = 'dot warn';
      $('sideRedisState').textContent = 'Lỗi kết nối';
      $('redisStateBadge').textContent = 'Mất kết nối Redis';
      $('redisStateBadge').className = 'pillBadge warn';
      $('redisCardState').textContent = 'Mất kết nối';
    }
  }
  refreshRedisPanel = loadRedis;

  async function inspectKey(key) {
    selectedKey = key;
    try {
      const d = await api('/redis/key?key=' + encodeURIComponent(key));
      $('redisDetailTitle').textContent = d.key;
      $('redisDetailMeta').textContent = `Kiểu: ${d.type} · TTL còn lại: ${humanTtl(d.ttl)} · Dung lượng: ${num(d.size)} bytes` + (d.truncated ? ' (Hiển thị 64 KB đầu)' : '');
      let formatted = d.value || '';
      try { formatted = JSON.stringify(JSON.parse(formatted), null, 2); } catch {}
      $('redisDetailValue').textContent = formatted;
      $('redisDetailDialog').showModal();
    } catch {
      toast('Key đã hết hạn TTL hoặc không còn tồn tại', 'warn');
      loadRedis();
    }
  }

  $('redisPrefixChips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-prefix]');
    if (!btn) return;
    for (const c of $('redisPrefixChips').querySelectorAll('.chipBtn')) c.classList.toggle('active', c === btn);
    $('redisSearchInput').value = btn.dataset.prefix;
    loadRedis();
  });

  if ($('redisDetailClose')) $('redisDetailClose').onclick = () => $('redisDetailDialog').close();
  $('redisDetailExtend').onclick = async () => {
    if (!selectedKey) return;
    await api('/redis/expire', 'POST', { key: selectedKey, ttl: 3600 });
    toast('Đã gia hạn TTL lên 3600 giây (1 giờ)');
    await inspectKey(selectedKey);
    loadRedis();
  };
  $('redisDetailDelete').onclick = async () => {
    if (!selectedKey) return;
    await api('/redis/delete', 'POST', { key: selectedKey });
    $('redisDetailDialog').close();
    toast('Đã xóa key khỏi Redis');
    loadRedis();
  };

  $('redisWarmBtn').onclick = async () => {
    $('redisWarmBtn').disabled = true;
    try {
      const res = await api('/redis/warm', 'POST', { ttl: 3600 });
      toast(`Đã nạp ${res.warmed} khóa cache vào Redis với TTL 1 giờ`);
      await loadRedis();
    } catch {
      toast('Không nạp được cache Redis', 'warn');
    } finally {
      $('redisWarmBtn').disabled = false;
    }
  };

  $('redisNewKeyBtn').onclick = () => $('redisCreateDialog').showModal();
  if ($('redisCreateCancel')) $('redisCreateCancel').onclick = () => $('redisCreateDialog').close();
  if ($('redisCreateClose')) $('redisCreateClose').onclick = () => $('redisCreateDialog').close();
  $('redisCreateForm').onsubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api('/redis/set', 'POST', {
        key: $('redisKeyInput').value.trim(),
        ttl: Number($('redisTtlInput').value) || 3600,
        value: $('redisValInput').value
      });
      $('redisCreateDialog').close();
      toast(`Đã lưu key ${res.key} (TTL: ${res.ttl}s)`);
      loadRedis();
    } catch {
      toast('Không tạo được key Redis', 'warn');
    }
  };

  $('redisFlushBtn').onclick = async () => {
    if (!confirm('Xóa toàn bộ các khóa cache fh:* trong Redis?')) return;
    try {
      const res = await api('/redis/delete', 'POST', { flushAll: true });
      toast(`Đã xóa ${res.removed} khóa cache Redis`);
      loadRedis();
    } catch {
      toast('Không xóa được cache', 'warn');
    }
  };

  $('redisSearchInput').oninput = () => {
    for (const c of $('redisPrefixChips').querySelectorAll('.chipBtn')) {
      c.classList.toggle('active', c.dataset.prefix === $('redisSearchInput').value.trim());
    }
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadRedis, 220);
  };
  $('redisRefreshBtn').onclick = loadRedis;

  setInterval(() => { if (!document.hidden && activePage === 'redis' && redisKeys.length) renderRedisTable(); }, 1000);
  setInterval(() => { if (!document.hidden && (activePage === 'redis' || activePage === 'overview')) loadRedis(); }, 10000);
  loadRedis();
}

// ============================================================================
// TRANG 7: QUẢN LÝ NHẬT KÝ HỆ THỐNG (APP LOGS)
// ============================================================================
{
  let logPage = 1;
  const logLimit = 50;
  let logTotal = 0;
  let logSearchT = null;

  const lvlStyle = (lvl) =>
    lvl === 'error' ? 'background:rgba(248,113,113,.2);color:#f87171' :
    lvl === 'warn' ? 'background:rgba(251,191,36,.2);color:#fbbf24' :
    'background:rgba(56,189,248,.16);color:#38bdf8';

  async function loadAdminLogs() {
    const body = $('logsTableBody');
    if (!body) return;
    const params = new URLSearchParams({
      page: String(logPage),
      limit: String(logLimit),
      level: $('logLevelFilter')?.value || 'all',
      category: $('logCatFilter')?.value || 'all',
      q: ($('logSearchInput')?.value || '').trim()
    });
    try {
      const res = await api('/logs/data?' + params.toString());
      logTotal = res.total || 0;
      const s = res.summary || {};
      if ($('logsTotalPill')) $('logsTotalPill').textContent = num(s.total);
      if ($('navLogsBadge')) $('navLogsBadge').textContent = num(s.total);
      if ($('logKpiTotal')) $('logKpiTotal').textContent = num(s.total);
      if ($('logKpiErr')) $('logKpiErr').textContent = num(s.errors);
      if ($('logKpiWrn')) $('logKpiWrn').textContent = num(s.warns);
      if ($('logKpiInf')) $('logKpiInf').textContent = num(s.infos);
      if ($('logKpiAuth')) $('logKpiAuth').textContent = num(s.auth_events);
      if ($('logKpiHttp')) $('logKpiHttp').textContent = num(s.http_events);

      body.replaceChildren();
      const items = res.items || [];
      if (!items.length) {
        const tr = el('tr');
        const td = el('td', 'Chưa có bản ghi log nào khớp bộ lọc.');
        td.colSpan = 7;
        td.style.cssText = 'text-align:center;padding:24px;opacity:.7';
        tr.append(td);
        body.append(tr);
      } else {
        for (const r of items) {
          const tr = el('tr');
          const tdTime = el('td');
          tdTime.style.whiteSpace = 'nowrap';
          tdTime.append(el('div', r.created_at ? fmt(r.created_at) : '—'), el('small', '#' + r.id));

          const tdLvl = el('td');
          const badge = el('span', String(r.level || 'info').toUpperCase());
          badge.style.cssText = `display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;${lvlStyle(r.level)}`;
          tdLvl.append(badge);

          const tdCat = el('td', r.category || 'system');
          const tdAct = el('td');
          tdAct.append(el('div', r.action || '—'));
          if (r.path) tdAct.append(el('small', (r.method ? r.method + ' ' : '') + r.path));

          const tdMsg = el('td');
          tdMsg.append(el('div', r.message || '—'));
          if (r.meta && Object.keys(r.meta).length) {
            const det = el('details');
            det.append(el('summary', 'Chi tiết meta'));
            const pre = el('pre', JSON.stringify(r.meta, null, 2));
            pre.style.cssText = 'margin:4px 0 0;padding:6px;background:rgba(0,0,0,.3);border-radius:6px;font-size:11px;max-width:360px;overflow-x:auto';
            det.append(pre);
            tdMsg.append(det);
          }

          const tdActor = el('td');
          tdActor.append(el('div', r.actor || '—'));
          if (r.ip) tdActor.append(el('small', r.ip));

          const tdHttp = el('td');
          const tone = r.status >= 500 ? 'error' : r.status >= 400 ? 'warn' : '';
          if (r.status != null) tdHttp.append(el('span', String(r.status), 'logHttp ' + tone));
          else tdHttp.append('—');
          if (r.duration_ms != null) tdHttp.append(el('small', r.duration_ms + ' ms'));

          tr.append(tdTime, tdLvl, tdCat, tdAct, tdMsg, tdActor, tdHttp);
          body.append(tr);
        }
      }
      const pages = Math.max(1, Math.ceil(logTotal / logLimit));
      if ($('logsPagerInfo')) $('logsPagerInfo').textContent = `Trang ${logPage} / ${pages} · Tổng ${num(logTotal)} log`;
      if ($('logsPrevBtn')) $('logsPrevBtn').disabled = logPage <= 1;
      if ($('logsNextBtn')) $('logsNextBtn').disabled = logPage >= pages;
    } catch {
      toast('Không tải được nhật ký hệ thống', 'warn');
    }
  }

  refreshLogsPage = loadAdminLogs;
  $('logsReloadBtn')?.addEventListener('click', loadAdminLogs);
  $('logLevelFilter')?.addEventListener('change', () => { logPage = 1; loadAdminLogs(); });
  $('logCatFilter')?.addEventListener('change', () => { logPage = 1; loadAdminLogs(); });
  $('logSearchInput')?.addEventListener('input', () => {
    clearTimeout(logSearchT);
    logSearchT = setTimeout(() => { logPage = 1; loadAdminLogs(); }, 250);
  });
  $('logsPrevBtn')?.addEventListener('click', () => { if (logPage > 1) { logPage--; loadAdminLogs(); } });
  $('logsNextBtn')?.addEventListener('click', () => { logPage++; loadAdminLogs(); });
  $('logsPruneBtn')?.addEventListener('click', async () => {
    if (!confirm('Xóa các log cũ, chỉ giữ lại 500 bản ghi mới nhất?')) return;
    try {
      const res = await api('/logs/prune', 'POST', { keep: 500 });
      toast(`Đã dọn ${num(res.deleted)} bản ghi log cũ`);
      logPage = 1;
      loadAdminLogs();
    } catch {
      toast('Không dọn được log cũ', 'warn');
    }
  });
  setInterval(() => { if (!document.hidden && activePage === 'logs') loadAdminLogs(); }, 10000);
  loadAdminLogs();
}

// Khởi động đúng trang theo URL hiện tại (/overview, /database, /redis, /visitors, /sources, /feedback, /logs)
switchPage(resolvePageFromLocation(), false);
