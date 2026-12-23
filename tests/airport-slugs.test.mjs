import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import ts from 'typescript';

console.log('🔗 VERIFYING AIRPORT SLUG CONSISTENCY...');

// Load the TypeScript sources, resolving the "@/" alias to src/.
const nodeRequire = createRequire(import.meta.url);
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file).exports;
  const loaded = { exports: {} };
  cache.set(file, loaded);
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  const requireFrom = (id) => (id.startsWith('@/') ? load(path.join('src', `${id.slice(2)}.ts`)) : nodeRequire(id));
  new Function('require', 'module', 'exports', outputText)(requireFrom, loaded, loaded.exports);
  return loaded.exports;
}

const { airportsData } = load('src/data/airports.ts');
const { makeAirportSlug } = load('src/lib/airport-slug.ts');
const { getStaticAirportSlugs } = load('src/lib/static-airport-slugs.ts');

// The database row may carry a different slug and name: canonical and sitemap
// must still use the slug that src/proxy.ts redirects to.
for (const airport of airportsData) {
  const live = { ...airport, name_it: 'Altro nome', name_en: 'Other name', ...getStaticAirportSlugs(airport.iata) };
  for (const lang of ['it', 'en', 'es']) {
    assert.strictEqual(makeAirportSlug(live, lang), makeAirportSlug(airport, lang), `${airport.iata} (${lang}) has two slugs`);
  }
}

assert.strictEqual(getStaticAirportSlugs('mad').seoSlugIt, 'aeroporto-adolfo-suarez-madrid-barajas-mad');
assert.strictEqual(getStaticAirportSlugs('ZZZ'), null, 'database-only airports keep their stored slug');

assert(
  readFileSync('src/lib/supabase.ts', 'utf8').includes('staticSlugs?.seoSlugIt || row.seo_slug_it'),
  'live airports must prefer the catalog slug over the stored one'
);

console.log('✅ AIRPORT SLUG TESTS PASSED!');
