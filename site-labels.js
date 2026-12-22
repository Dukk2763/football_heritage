(() => {
  const names = window.FIFA_VI_OVERRIDE ||= {};
  const vi = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames(['vi'], {type:'region'}) : null;
  for (const t of window.FIFA_INITIAL_DATA.men.teams) {
    const iso = window.FIFA_ISO2?.[t.code];
    const local = iso && /^[A-Z]{2}$/.test(iso) && vi?.of(iso);
    names[t.code] ||= local && local !== iso ? local : t.nameEn;
  }
  Object.assign(names, {UAE:'UAE', ITA:'Ý', ALG:'An-giê-ri', POL:'Ba Lan', SUI:'Thụy Sĩ', AUT:'Áo', GRE:'Hy Lạp', DEN:'Đan Mạch', SWE:'Thụy Điển', NOR:'Na Uy', BEL:'Bỉ', MAR:'Ma Rốc', EGY:'Ai Cập', TUR:'Thổ Nhĩ Kỳ', RSA:'Nam Phi', SGP:'Singapore', MAS:'Malaysia', IND:'Ấn Độ', NZL:'New Zealand'});
  const profiles = new Map();
  for (const source of [window.LEGENDS_DATA,window.BALLONDOR_EXTRA_PROFILES])
    for (const p of source || []) if(p.id && !profiles.has(p.id))profiles.set(p.id,p);
  window.FHPlayers = [...profiles.values()];
  window.fixtureTitle = title => String(title || '')
    .replace(/FIFA World Cup qualification/gi,'Vòng loại World Cup')
    .replace(/UEFA Euro qualification/gi,'Vòng loại EURO')
    .replace(/AFC Asian Cup qualification/gi,'Vòng loại Asian Cup')
    .replace(/African Cup of Nations qualification/gi,'Vòng loại Cúp châu Phi')
    .replace(/CONCACAF Gold Cup qualification/gi,'Vòng loại Gold Cup')
    .replace(/AFF Championship/gi,'Giải vô địch Đông Nam Á')
    .replace(/Friendly|Friendlies/gi,'Giao hữu')
    .replace(/Olympic Games/gi,'Thế vận hội')
    .replace(/([\wÀ-ỹ ]+) qualification\b/gi,'Vòng loại $1');
})();
