/**
 * Résout des URLs Commons pour vignettes véhicules (photos réelles).
 * Exécution : node scripts/resolve-vehicle-photos.mjs
 */
const searches = {
  p208: '2020 Peugeot 208 GT Line Front',
  p208ev: '2020 Peugeot e-208 GT Front',
  p308: 'Peugeot 308 III front',
  p508: '2019 Peugeot 508 GT-Line Front',
  p508sw: '2019 Peugeot 508 SW GT Line Front',
  oastra: 'Opel Astra L front',
  cc3: 'Citroën C3 III Frontansicht',
  cc5x: 'Citroën C5 X front',
  ds3: 'DS 3 Crossback front',
  ds7: 'DS 7 Crossback front',
  ppartner: 'Peugeot Partner 2019 front',
  pexpert: 'Peugeot Expert 2017 front',
  pboxer: 'Peugeot Boxer front',
  cberlingo: 'Citroën Berlingo 2019 front',
  cjumpy: 'Citroën Jumpy 2017 front',
  cjumper: 'Citroën Jumper front',
  ocombo: 'Opel Combo Life front',
  ovivaro: 'Vauxhall Vivaro 2019 front',
  omovano: 'Opel Movano B front',
};

async function searchFile(srsearch) {
  const u = new URL('https://commons.wikimedia.org/w/api.php');
  u.searchParams.set('action', 'query');
  u.searchParams.set('list', 'search');
  u.searchParams.set('srsearch', srsearch);
  u.searchParams.set('srnamespace', '6');
  u.searchParams.set('srlimit', '1');
  u.searchParams.set('format', 'json');
  const j = await (await fetch(u)).json();
  const hit = j.query?.search?.[0];
  return hit?.title || null;
}

async function imageUrl(title) {
  const u = new URL('https://commons.wikimedia.org/w/api.php');
  u.searchParams.set('action', 'query');
  u.searchParams.set('titles', title);
  u.searchParams.set('prop', 'imageinfo');
  u.searchParams.set('iiprop', 'url');
  u.searchParams.set('format', 'json');
  const j = await (await fetch(u)).json();
  const page = Object.values(j.query.pages)[0];
  return page?.imageinfo?.[0]?.url || null;
}

const out = {};
for (const [id, q] of Object.entries(searches)) {
  const title = await searchFile(q);
  if (!title) {
    console.error('Pas de résultat:', id, q);
    out[id] = null;
    continue;
  }
  const url = await imageUrl(title);
  console.log(id, title, '\n ', url);
  out[id] = url;
}
console.log('\n--- JSON ---\n');
console.log(JSON.stringify(out, null, 2));
