(() => {
  window.updatePlayerNav = function (modal, labels, index, step, noun = 'Cầu thủ') {
    const panel = modal.querySelector('.modal-panel');
    modal.classList.add('player-profile');
    let bar = panel.querySelector('.player-nav');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'fm-nav-bar player-nav';
      bar.innerHTML = '<button type="button" class="fm-nav-btn" data-step="-1"></button><span class="fm-nav-meta" aria-live="polite"></span><button type="button" class="fm-nav-btn" data-step="1"></button>';
      panel.prepend(bar);
      modal.insertAdjacentHTML('beforeend', `
        <button type="button" class="fifa-side-nav prev" data-step="-1"><span class="fsn-arrow">‹</span><span class="fsn-label"></span></button>
        <button type="button" class="fifa-side-nav next" data-step="1"><span class="fsn-label"></span><span class="fsn-arrow">›</span></button>`);
    }
    const count = labels.length;
    bar.classList.toggle('hidden', count < 2);
    bar.querySelector('.fm-nav-meta').innerHTML = `${noun} <strong>${index+1} / ${count}</strong> · Phím ← →`;
    modal.querySelectorAll('[data-step]').forEach(btn => {
      const delta = Number(btn.dataset.step);
      const label = labels[(index + delta + count) % count];
      const side = btn.querySelector('.fsn-label');
      btn.classList.toggle('hidden', count < 2);
      btn.title = noun + (delta < 0 ? ' trước (←) · ' : ' tiếp theo (→) · ') + label;
      btn.setAttribute('aria-label', btn.title);
      if (side) side.textContent = label;
      else btn.textContent = delta < 0 ? '‹ ' + label : label + ' ›';
      btn.onclick = () => step(delta);
    });
    modal.scrollTop = panel.scrollTop = 0;
  };
})();
