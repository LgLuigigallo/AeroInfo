import assert from 'node:assert';
import { readFileSync } from 'node:fs';

console.log('💧 VERIFYING DRINKING WATER POINTS...');

const water = readFileSync('src/data/water-points.ts', 'utf8');
const table = water.slice(water.indexOf('const WATER_INFO:'));
const researched = new Set([...table.matchAll(/^ {2}([A-Z]{3}): (?:exact|without|unknown)\(/gm)].map((m) => m[1]));

const catalogue = new Set(
  ['src/data/airports.ts', 'src/lib/compiler/aviation-registry.ts'].flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/\biata: ['"]([A-Z]{3})['"]/g)].map((m) => m[1])
  )
);
assert(catalogue.size > 80, 'the airport catalogue could not be read');

const missing = [...catalogue].filter((iata) => !researched.has(iata)).sort();
assert.deepStrictEqual(
  missing,
  [],
  `Research where the fountains are and add an entry to src/data/water-points.ts for: ${missing.join(', ')}`
);

// Each entry: "exact" needs at least one point, and every entry but `unknown()` needs an https source.
const entries = table.split(/^ {2}(?=[A-Z]{3}: )/m).slice(1);
for (const entry of entries) {
  const iata = entry.slice(0, 3);
  if (entry.startsWith(`${iata}: exact(`)) {
    assert(/\b(airside|landside|arrivals)\(/.test(entry), `${iata}: "exact" needs at least one point`);
  }
  if (entry.startsWith(`${iata}: unknown()`)) continue;
  assert(/community\('[a-z0-9-]+'\)|'https:\/\//.test(entry), `${iata}: a source is required`);
}

// The generic fountain text of the airport record must not reach the page.
assert(
  readFileSync('src/components/tabs/AmenitiesTab.tsx', 'utf8').includes("item.category !== 'water_refill'"),
  'AmenitiesTab must leave fountains to WaterPointsCard'
);
assert(
  !readFileSync('src/components/tabs/TerminalMapTab.tsx', 'utf8').includes("am.category === 'water_refill'"),
  'TerminalMapTab must not invent coordinates for fountains'
);

console.log(`✅ ${researched.size} airports have a researched drinking water entry.`);
