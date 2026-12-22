// Apply the same rule to cached PostgreSQL catalogs and the static fallback.
(() => {
  const visible = kit => !kit.qualityHidden || !!kit.customPhoto;
  for (const country of COUNTRIES_DATA) {
    country.kits = country.kits.filter(visible);
  }
  ALL_KITS.splice(0, ALL_KITS.length, ...ALL_KITS.filter(visible));
})();
