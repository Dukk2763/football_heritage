(() => {
  const fold = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');

  function buildRows(select) {
    return Array.from(select.options, (opt, i) => {
      const label = opt.text;
      return { label, key: fold(label + ' ' + (opt.parentElement?.label || '') + ' ' + (opt.dataset.search || '')), i };
    });
  }

  window.setupCompareSearch = function (select) {
    if (!select || !select.parentElement) return;
    const slot = select.parentElement;
    const kit = select.id.startsWith('compareSelect');
    select.__compareRows = buildRows(select);
    const existing = slot.querySelector('.compare-query');
    if (existing) {
      existing.value = select.__compareRows[select.selectedIndex]?.label || '';
      return;
    }
    const input = document.createElement('input');
    const list = document.createElement('div');
    input.className = 'compare-query';
    input.id = select.id + 'Search';
    input.autocomplete = 'off';
    input.placeholder = kit ? 'Tìm ĐTQG, CLB Thế giới, CLB Việt Nam, mùa 26/27, hãng áo...' :
      select.id.includes('Nation') ? 'Tìm tên, mã đội hoặc # hạng FIFA' : 'Tìm tên hoặc # số áo';
    list.id = select.id + 'Results';
    list.className = 'compare-results';
    list.setAttribute('role', 'listbox');
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-controls', list.id);
    input.setAttribute('aria-autocomplete', 'list');
    slot.querySelector('label').htmlFor = input.id;
    select.hidden = true;
    slot.append(input, list);
    let active;

    function getRows() {
      return select.__compareRows || buildRows(select);
    }

    function close() {
      const rows = getRows();
      list.hidden = true;
      input.value = rows[select.selectedIndex]?.label || '';
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    }
    function highlight(i) {
      list.children[active]?.setAttribute('aria-selected', 'false');
      active = i;
      const item = list.children[i];
      if (!item) return input.removeAttribute('aria-activedescendant');
      item.setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', item.id);
      if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
      else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight)
        list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
    }
    function filter() {
      const rows = getRows();
      const rawQ = fold(input.value.trim()).replace(/#\s+(?=\d)/g, '#');
      const terms = rawQ ? rawQ.split(/\s+/) : [];
      const matches = terms.length
        ? rows.filter(row => terms.every(term => /^#\d+$/.test(term)
          ? row.key.match(/#\d+/g)?.includes(term) : row.key.includes(term)))
        : rows;
      list.replaceChildren();
      for (const row of matches) {
        const item = document.createElement('div');
        item.id = list.id + row.i;
        item.dataset.index = row.i;
        item.setAttribute('role', 'option');
        item.textContent = row.label;
        list.append(item);
      }
      if (!matches.length) list.textContent = 'Không tìm thấy kết quả';
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      list.scrollTop = 0;
      highlight(input.value.trim() ? 0 : Math.max(0, select.selectedIndex));
    }
    function choose(item) {
      if (!item) return;
      select.selectedIndex = Number(item.dataset.index);
      input.blur();
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    input.addEventListener('focus', () => { input.value = ''; filter(); });
    input.addEventListener('input', filter);
    input.addEventListener('blur', close);
    input.addEventListener('keydown', e => {
      if (e.isComposing || !['Escape','Enter','ArrowUp','ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') return input.blur();
      if (e.key === 'Enter') return choose(list.children[active]);
      const count = list.children.length;
      if (count) highlight((active + (e.key === 'ArrowDown' ? 1 : -1) + count) % count);
    });
    list.addEventListener('mousedown', e => e.preventDefault());
    list.addEventListener('click', e => choose(e.target.closest('[role=option]')));
    close();
  };
})();
