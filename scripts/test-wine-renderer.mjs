import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const canonical = path.join(root, 'data/official-wines.json');
const source = fs.existsSync(canonical)
  ? JSON.parse(fs.readFileSync(canonical, 'utf8'))
  : JSON.parse(fs.readFileSync(path.join(root, 'official-source-raw.json'), 'utf8')).records;
const renderer = new vm.Script(fs.readFileSync(path.join(root, 'concept-1/app.js'), 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const correctedImagePaths = new Map([
  ['745', '../../media/wine-archive/X-0245.webp'],
  ['746', '../../media/wine-archive/PPT-0135.webp'],
  ['747', '../../media/wine-archive/X-0241.webp'],
  ['1203', '../../media/wine-archive/PPT-0467.webp'],
]);

function render(wine, requestedId = wine.id) {
  const detail = { innerHTML: '', closest: () => ({}) };
  const document = {
    currentScript: { src: 'https://vinv-kr.github.io/concept-1/app.js' },
    querySelector: selector => selector === '[data-detail]' ? detail : null,
    body: { matches: () => false },
    addEventListener() {}
  };
  const context = vm.createContext({
    URL, URLSearchParams, document, window: {},
    location: { search: '?id=' + encodeURIComponent(requestedId) },
    matchMedia: () => ({ matches: true, addEventListener() {} }),
    wines: [{ ...wine, image: wine.image || wine.images[0] }],
    officialWineAliases: new Map([['legacy-fixture', String(wine.id)]]),
    legacyWineEntries: new Map(),
  });
  renderer.runInContext(context);
  return detail.innerHTML;
}

for (const wine of source) {
  const html = render(wine);
  assert.ok(html.includes(escape(wine.ko)), `Missing title ${wine.id}`);
  assert.ok(html.includes(escape(wine.en)), `Missing English title ${wine.id}`);
  for (const field of wine.fields) {
    assert.ok(html.includes(escape(field.label)), `Missing field ${wine.id}: ${field.label}`);
    assert.ok(html.includes(escape(field.value)), `Changed value ${wine.id}: ${field.label}`);
  }
  for (const section of wine.sections) {
    if (section.heading) assert.ok(html.includes(escape(section.heading)), `Missing section ${wine.id}`);
    for (const paragraph of section.paragraphs) {
      assert.ok(html.includes(escape(paragraph)), `Missing source paragraph ${wine.id}`);
    }
  }
  assert.ok(!html.includes('Wine Not Found'), `Unresolvable official product ${wine.id}`);
  const correction = correctedImagePaths.get(String(wine.id));
  const imageUrl = new URL(correction || wine.image || wine.images[0], 'https://vinv-kr.github.io/concept-1/assets/');
  assert.ok(html.includes(`src="${imageUrl.href}"`), `Wrong main image URL ${wine.id}`);
  if (correction) assert.ok(fs.existsSync(path.join(root, imageUrl.pathname)), `Missing corrected photograph ${wine.id}`);
  else if (wine.image) assert.equal(imageUrl.pathname, '/' + wine.images[0], `Incorrect image path ${wine.id}`);
}
assert.ok(render(source[0], 'legacy-fixture').includes(escape(source[0].ko)), 'Legacy ID resolution failed');
assert.ok(render(source[0], 'missing-fixture').includes('Wine Not Found'), 'Missing wine handling failed');
console.log(`PASS: rendered all ${source.length} source wines with every field and paragraph; legacy and missing links verified`);
