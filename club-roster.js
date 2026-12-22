(() => {
  const cache = new Map(),
    roles = { G: 'GK', D: 'DF', M: 'MF', F: 'FW' };
  const label = { GK: 'Thủ môn', DF: 'Hậu vệ', MF: 'Tiền vệ', FW: 'Tiền đạo' };
  let extra;
  function nationalPlayers() {
    if (extra) return extra;
    extra = new Map();
    for (const [code, nt] of Object.entries(window.CUP_NATIONAL || {})) {
      for (const [name, role, pos, , id] of nt.players) {
        const data = window.PlayerBios?.[id];
        if (!data?.[2] || !label[pos]) continue;
        const [, born, club, playerId, height, weight] = data;
        const key = window.ClubPool.norm(club);
        if (!extra.has(key)) extra.set(key, []);
        extra
          .get(key)
          .push({ name, pos, role, playerId, born, height, weight, country: window.CupModel.by[code]?.name });
      }
    }
    return extra;
  }
  function squad(c) {
    if (cache.has(c)) return cache.get(c);
    const team = window.ClubCup.by[c],
      espn = c.slice(1);
    const pool = [],
      names = new Set();
    function add(p) {
      const key = window.ClubPool.norm(p.name) || p.name;
      if (names.has(key)) return;
      names.add(key);
      pool.push({ ...p, c, id: pool.length, role: p.role || p.pos, club: team.name });
    }
    const rows = window.ClubPlayers?.[espn] || [];
    for (const [jersey, name, position, playerId, born, height, weight, country] of rows) {
      const pos = roles[position];
      if (pos) add({ name, jersey, pos, playerId, born, height, weight, country });
    }
    if (pool.length < 16)
      for (const [jersey, name, , pos] of window.TOURNAMENT_SQUADS_DATA?.[espn]?.sq || []) {
        if (label[pos]) add({ jersey, name, pos });
      }
    if (pool.length < 16) {
      for (const player of nationalPlayers().get(window.ClubPool.norm(team.baseName)) || []) add(player);
    }
    // Fill only uncovered roles, keeping placeholder slots distinct from verified players.
    for (const [pos, min] of Object.entries(
      pool.length >= 16 ? { GK: 2, DF: 5, MF: 5, FW: 4 } : { GK: 2, DF: 6, MF: 6, FW: 5 },
    )) {
      for (let i = pool.filter((p) => p.pos === pos).length; i < min; i++)
        add({ pos, name: label[pos] + ' ' + (i + 1) + ' (mô phỏng)', generated: true });
    }
    cache.set(c, pool);
    return pool;
  }
  function profile(c, id) {
    if (!window.ClubCup?.by[c]) return;
    const p = squad(c)[id];
    if (!p) return;
    const team = window.CupModel.teams.find((t) => t.nameEn === p.country);
    return {
      ...p,
      id: null,
      key: 'club-' + c + '-' + id,
      c: team?.code || p.country || '—',
      role: label[p.pos] + (p.jersey ? ' · #' + p.jersey : ''),
      img: p.playerId ? 'https://a.espncdn.com/i/headshots/soccer/players/full/' + p.playerId + '.png' : '',
    };
  }
  function clear(c) {
    if (c) cache.delete(c);
    else cache.clear();
  }
  window.ClubRoster = { squad, profile, clear };
})();
