(() => {
  const esc = value => String(value ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  window.renderMatchStats = (stats, empty = 'Thông số chi tiết của trận đấu này đang được cập nhật.') =>
    `
      <div class="mc-section">
        <div class="mc-sec-head"><h3>📊 Thông số kỹ thuật trận đấu</h3></div>
        ${stats && stats.length ? `
          <div class="mc-stats-list">
            ${stats.map((s) => {
              if (s.key === 'passPct' && Math.max(s.homeNum,s.awayNum) <= 1) {
                const home = Math.round(s.homeNum * 1000) / 10;
                const away = Math.round(s.awayNum * 1000) / 10;
                s = {...s, home, away, homeNum:home, awayNum:away};
              }
              const tot = s.homeNum + s.awayNum;
              const hPct = tot > 0 ? Math.round((s.homeNum / tot) * 100) : 0;
              const aPct = tot > 0 ? 100 - hPct : 0;
              return `
                <div class="mc-stat-row">
                  <div class="mc-stat-nums">
                    <strong class="${s.homeNum >= s.awayNum ? 'lead' : ''}">${esc(s.home)}</strong>
                    <span>${esc(s.label)}</span>
                    <strong class="${s.awayNum >= s.homeNum ? 'lead' : ''}">${esc(s.away)}</strong>
                  </div>
                  <div class="mc-stat-bars">
                    <div class="mc-sb-left"><div class="mc-sb-fill home" style="width:${hPct}%"></div></div>
                    <div class="mc-sb-right"><div class="mc-sb-fill away" style="width:${aPct}%"></div></div>
                  </div>
                </div>`;
            }).join('')}
          </div>` : `<p class="muted">${esc(empty)}</p>`}
      </div>`;
})();
