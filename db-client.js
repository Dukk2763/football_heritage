// ============================================================================
// DB CLIENT — KẾT NỐI TRÌNH DUYỆT VỚI POSTGRESQL + REDIS PAGINATED / ON-DEMAND API
// - Tự động thay thế 4 file JS lớn (career-squads.js, nation-h2h-data.js,
//   world-kits-data.js, club-players.js) bằng truy vấn theo trang / theo cặp
// - Giữ nguyên bản JS gốc làm fallback an toàn khi mở offline (file://)
// ============================================================================
(function () {
  'use strict';

  const IS_HTTP = window.location.protocol === 'http:' || window.location.protocol === 'https:';

  // Nếu mở file:// hoặc PostgreSQL live catalog không phản hồi, dùng file JS dự phòng đồng bộ
  if (!window.__FH_PG_CATALOG) {
    const tpl = document.getElementById('worldKitsBackup');
    const src = tpl?.content?.querySelector('script')?.getAttribute('src');
    if (src) {
      document.write(
        '<script src="' + src + '"><\/script>' +
        '<script src="champion-kits-data.js?v=20261216m13"><\/script>'
      );
    }
  } else if (typeof window.__applyChampionKits === 'function') {
    window.__applyChampionKits();
  }

  const inflight = new Map();
  const loadedClubs = new Set();
  const loadedCareerCodes = new Set();
  let clubFallbackPromise = null;

  function fetchJsonOnce(key, url, timeoutMs = 8000) {
    if (inflight.has(key)) return inflight.get(key);
    const p = (async () => {
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
        const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
        if (timer) clearTimeout(timer);
        if (!res.ok) return null;
        const json = await res.json();
        return json && json.ok !== false ? json : null;
      } catch {
        return null;
      } finally {
        inflight.delete(key);
      }
    })();
    inflight.set(key, p);
    return p;
  }

  function applyKitDetail(target, full) {
    if (!target || !full) return target;
    if (full.story) target.story = full.story;
    if (full.material) target.material = full.material;
    if (full.collarLabel) target.collarLabel = full.collarLabel;
    if (full.realPhoto) target.realPhoto = full.realPhoto;
    if (full.customPhoto) target.customPhoto = full.customPhoto;
    target._compact = false;
    const patch = window.__FH_KIT_TEXT_PATCHES && window.__FH_KIT_TEXT_PATCHES[target.id];
    if (patch) Object.assign(target, patch);
    // Đồng bộ cả bản sao trong COUNTRIES_DATA[i].kits
    if (Array.isArray(window.COUNTRIES_DATA) && target.countryId) {
      const country = window.COUNTRIES_DATA.find((c) => c.id === target.countryId);
      const nested = country?.kits?.find((k) => k.id === target.id);
      if (nested && nested !== target) {
        if (full.story) nested.story = full.story;
        if (full.material) nested.material = full.material;
        if (full.collarLabel) nested.collarLabel = full.collarLabel;
        if (patch) Object.assign(nested, patch);
        nested._compact = false;
      }
    }
    return target;
  }

  async function ensureKitFull(kit) {
    if (!IS_HTTP || !kit || !kit._compact) return kit;
    const json = await fetchJsonOnce('kit:' + kit.id, '/api/db/kits/' + encodeURIComponent(kit.id));
    if (json?.item) applyKitDetail(kit, json.item);
    return kit;
  }

  async function hydrateKits(kits, onUpdated) {
    if (!IS_HTTP || !Array.isArray(kits) || !kits.length) return;
    const compact = kits.filter((k) => k && k._compact && k.id);
    if (!compact.length) return;
    const byId = new Map(compact.map((k) => [k.id, k]));
    const ids = [...byId.keys()].slice(0, 80);
    const key = 'kits:' + ids.slice().sort().join(',');
    const json = await fetchJsonOnce(key, '/api/db/kits?ids=' + encodeURIComponent(ids.join(',')));
    if (!json?.items?.length) return;
    let changed = 0;
    for (const full of json.items) {
      const target = byId.get(full.id);
      if (target) {
        applyKitDetail(target, full);
        changed++;
      }
    }
    if (changed > 0 && typeof onUpdated === 'function') onUpdated(json.items);
  }

  async function ensureH2HPair(codeA, codeB) {
    const a = String(codeA || '').trim().toUpperCase();
    const b = String(codeB || '').trim().toUpperCase();
    if (!a || !b || a === b) return window.NATION_H2H || null;
    const pairKey = [a, b].sort().join('|');

    if (window.NATION_H2H && !window.NATION_H2H._partial) return window.NATION_H2H;
    if (window.NATION_H2H?.pairs && Object.prototype.hasOwnProperty.call(window.NATION_H2H.pairs, pairKey)) {
      return window.NATION_H2H;
    }

    if (IS_HTTP) {
      const json = await fetchJsonOnce('h2h:' + pairKey, '/api/db/nation-h2h?pair=' + encodeURIComponent(pairKey));
      if (json && Array.isArray(json.matches)) {
        if (!window.NATION_H2H) {
          window.NATION_H2H = {
            first: json.first || '1872-11-30',
            last: json.last || '2026-11-17',
            total: json.total || 0,
            tournaments: json.tournaments || [],
            pairs: {},
            _partial: true
          };
        } else {
          if (json.tournaments?.length && !window.NATION_H2H.tournaments?.length) {
            window.NATION_H2H.tournaments = json.tournaments;
          }
          if (json.first) window.NATION_H2H.first = json.first;
          if (json.last) window.NATION_H2H.last = json.last;
        }
        window.NATION_H2H.pairs[pairKey] = json.matches;
        return window.NATION_H2H;
      }
    }

    if (typeof window.loadFeature === 'function') {
      try {
        await window.loadFeature('versus');
      } catch {}
    }
    return window.NATION_H2H || null;
  }

  function loadBackupTemplate(templateId) {
    const tpl = document.getElementById(templateId);
    const src = tpl?.content?.querySelector('script')?.getAttribute('src');
    if (!src) return Promise.resolve(false);
    return new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }

  async function ensureClubSquads(clubIds) {
    const list = (Array.isArray(clubIds) ? clubIds : [clubIds])
      .map((x) => String(x || '').trim().replace(/^c/, ''))
      .filter(Boolean);
    if (!list.length) return window.ClubPlayers || {};

    if (window.ClubPlayers && !window.ClubPlayers._partial) return window.ClubPlayers;

    const missing = [...new Set(list)].filter((id) => !loadedClubs.has(id));
    if (!missing.length) return window.ClubPlayers || {};

    if (IS_HTTP) {
      let allOk = true;
      for (let i = 0; i < missing.length; i += 60) {
        const chunk = missing.slice(i, i + 60);
        const key = 'clubs:' + chunk.slice().sort().join(',');
        const json = await fetchJsonOnce(key, '/api/db/club-squads?ids=' + encodeURIComponent(chunk.join(',')));
        if (!json || !json.clubs) {
          allOk = false;
          break;
        }
        if (!window.ClubPlayers) {
          window.ClubPlayers = {};
          Object.defineProperty(window.ClubPlayers, '_partial', { value: true, configurable: true });
        }
        for (const id of chunk) {
          loadedClubs.add(id);
          const item = json.clubs[id];
          if (item?.players?.length) {
            window.ClubPlayers[id] = item.players;
            window.ClubRoster?.clear?.('c' + id);
          }
        }
      }
      if (allOk) return window.ClubPlayers;
    }

    clubFallbackPromise ??= loadBackupTemplate('clubPlayersBackup');
    await clubFallbackPromise;
    window.ClubRoster?.clear?.();
    return window.ClubPlayers || {};
  }

  async function ensureCareerSquads(codes) {
    const list = (Array.isArray(codes) ? codes : [codes])
      .map((x) => String(x || '').trim().toUpperCase())
      .filter(Boolean);

    if (window.CareerSquads && !window.CareerSquads._partial) return true;

    if (IS_HTTP) {
      const targets = list.length ? [...new Set(list)].filter((c) => !loadedCareerCodes.has(c)).slice(0, 20) : ['VIE'];
      if (!targets.length && window.CareerSquads) return true;
      const key = 'career:' + targets.slice().sort().join(',');
      const json = await fetchJsonOnce(key, '/api/db/national-squads?kind=career&codes=' + encodeURIComponent(targets.join(',')));
      if (json && json.squads) {
        if (!window.CareerSquads) {
          window.CareerSquads = {};
          Object.defineProperty(window.CareerSquads, '_partial', { value: true, configurable: true });
        }
        Object.assign(window.CareerSquads, json.squads);
        for (const c of targets) loadedCareerCodes.add(c);
        return true;
      }
    }

    return loadBackupTemplate('careerData').then(() => Boolean(window.CareerSquads));
  }

  async function syncBootstrapData() {
    if (!IS_HTTP) return null;
    const json = await fetchJsonOnce('bootstrap', '/api/db/bootstrap');
    const data = json?.data;
    if (!data) return null;

    if (Array.isArray(window.HERITAGE_BALLS) && Array.isArray(data.balls) && data.balls.length) {
      window.HERITAGE_BALLS.splice(0, window.HERITAGE_BALLS.length, ...data.balls);
    }
    if (Array.isArray(window.HERITAGE_STADIUMS) && Array.isArray(data.stadiums) && data.stadiums.length) {
      window.HERITAGE_STADIUMS.splice(0, window.HERITAGE_STADIUMS.length, ...data.stadiums);
    }
    if (Array.isArray(window.BALLONDOR_HISTORY) && data.awards?.ballondor?.length) {
      window.BALLONDOR_HISTORY.splice(0, window.BALLONDOR_HISTORY.length, ...data.awards.ballondor);
    }
    if (Array.isArray(window.PUSKAS_HISTORY) && data.awards?.puskas?.length) {
      window.PUSKAS_HISTORY.splice(0, window.PUSKAS_HISTORY.length, ...data.awards.puskas);
    }
    if (window.EXTRA_AWARDS_DATA && data.awards) {
      const map = [
        ['GOLDEN_SHOE_DATA', data.awards.golden_shoe],
        ['YASHIN_DATA', data.awards.yashin],
        ['WC_GLOVE_DATA', data.awards.wc_glove],
        ['GOLDEN_BOY_DATA', data.awards.golden_boy]
      ];
      for (const [prop, items] of map) {
        if (Array.isArray(window.EXTRA_AWARDS_DATA[prop]) && Array.isArray(items) && items.length) {
          window.EXTRA_AWARDS_DATA[prop].splice(0, window.EXTRA_AWARDS_DATA[prop].length, ...items);
        }
      }
    }
    if (window.CLUB_FINALS && data.clubFinals) Object.assign(window.CLUB_FINALS, data.clubFinals);
    if (window.MapClubs && data.mapClubs) Object.assign(window.MapClubs, data.mapClubs);
    if (window.ClubCities && data.clubCities) Object.assign(window.ClubCities, data.clubCities);

    window.dispatchEvent(new CustomEvent('fh:db-sync', { detail: data }));
    return data;
  }

  if (IS_HTTP) {
    const scheduleBootstrap = () => {
      const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 900));
      idle(() => { syncBootstrapData(); }, { timeout: 2200 });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', scheduleBootstrap, { once: true });
    } else {
      scheduleBootstrap();
    }
  }

  window.FHDatabase = {
    isHttp: IS_HTTP,
    fetchKits: (params = {}) => fetchJsonOnce('q:kits:' + new URLSearchParams(params).toString(), '/api/db/kits?' + new URLSearchParams(params).toString()),
    fetchNations: (params = {}) => fetchJsonOnce('q:nations:' + new URLSearchParams(params).toString(), '/api/db/nations?' + new URLSearchParams(params).toString()),
    fetchClubs: (params = {}) => fetchJsonOnce('q:clubs:' + new URLSearchParams(params).toString(), '/api/db/clubs?' + new URLSearchParams(params).toString()),
    fetchPlayers: (params = {}) => fetchJsonOnce('q:players:' + new URLSearchParams(params).toString(), '/api/db/players?' + new URLSearchParams(params).toString()),
    ensureKitFull,
    hydrateKits,
    ensureH2HPair,
    ensureClubSquads,
    ensureCareerSquads,
    syncBootstrapData
  };
})();
