import assert from 'node:assert';
import { readFileSync } from 'node:fs';

console.log('🧪 VERIFYING AUTONOMOUS CATALOG EXPANSION & SEO INTEGRITY...');

// 1. Verify engine.ts exports autoExpandCatalog
const engineFile = readFileSync('src/lib/compiler/engine.ts', 'utf8');
assert(
  engineFile.includes('public async autoExpandCatalog'),
  'engine.ts must implement autoExpandCatalog method'
);
assert(
  engineFile.includes('evaluateAirportSeoQuality(compiledAirport)'),
  'autoExpandCatalog must audit SEO quality'
);
assert(
  engineFile.includes('saveAirportSeoEvaluation(compiledAirport, targetStatus, seoReasons)'),
  'autoExpandCatalog must persist SEO evaluation to Supabase'
);

// 2. Verify cron sync route invokes autoExpandCatalog on every run, independently of user requests
const cronSyncFile = readFileSync('src/app/api/cron/sync/route.ts', 'utf8');
assert(
  cronSyncFile.includes('= await airportCompilerEngine.autoExpandCatalog()'),
  'cron sync route must invoke autoExpandCatalog'
);
assert(
  !cronSyncFile.includes('compileReport.compiledAirportsCount === 0'),
  'auto-expansion must not depend on user requests being empty'
);
assert(
  engineFile.includes('findLatestAutoExpandedAirport') && engineFile.includes("from('airport_requests')") && engineFile.includes('CADENCE_GRACE_DAYS'),
  '3-day cadence must count only auto-expanded airports, with a grace window for cron timing'
);
assert(
  cronSyncFile.includes('urlsForIndexNow.add(`${SITE_URL}${airportPath(autoExpandReport.airport, \'it\')}`)'),
  'cron sync route must immediately queue Italian URL for IndexNow'
);
assert(
  cronSyncFile.includes('urlsForIndexNow.add(`${SITE_URL}${airportPath(autoExpandReport.airport, \'en\')}`)'),
  'cron sync route must immediately queue English URL for IndexNow'
);
assert(
  cronSyncFile.includes('autoExpandReport,'),
  'cron sync route must return autoExpandReport in response payload'
);

// 3. Verify that candidate IATAs are present in STATIC_SEO_APPROVED_IATAS
const seoAirportsFile = readFileSync('src/lib/seo/airports.ts', 'utf8');
const expectedIatas = [
  'VCE', 'CTA', 'PMO', 'FLR', 'TRN', 'VRN', 'CAG', 'LPA', 'TFS', 'IST', 'BRU', 'SIN',
  'OPO', 'SVQ', 'VLC', 'AGP', 'ALC', 'MAN', 'EDI', 'BHX', 'NCE', 'LYS', 'MRS', 'GVA',
  'BSL', 'HAM', 'DUS', 'OSL', 'BGO', 'DOH', 'BDS', 'TSF',
  'STN', 'AYT', 'TIA', 'LTN', 'SUF', 'MLA', 'CRL', 'BRS', 'AHO', 'TRS', 'GOA', 'ZTH'
];
for (const iata of expectedIatas) {
  assert(
    seoAirportsFile.includes(`'${iata}'`),
    `STATIC_SEO_APPROVED_IATAS in airports.ts must contain ${iata}`
  );
}

// 4. Verify authority domains whitelist in evaluateAirportSeoQuality
assert(
  seoAirportsFile.includes('aena.es') &&
  seoAirportsFile.includes('enac.gov.it') &&
  seoAirportsFile.includes('aeroportidipuglia.it') &&
  seoAirportsFile.includes('avinor.no') &&
  seoAirportsFile.includes('dohahamadairport.com'),
  'evaluateAirportSeoQuality must include official authority domains'
);

// 4b. User requests are processed separately and with priority
const requestsCronFile = readFileSync('src/app/api/cron/requests/route.ts', 'utf8');
const requestRouteFile = readFileSync('src/app/api/airports/request/route.ts', 'utf8');
const queueFile = readFileSync('src/lib/compiler/request-queue.ts', 'utf8');
assert(
  !cronSyncFile.includes('processPendingRequests()'),
  'the 3-day sync cron must not process user requests'
);
assert(
  requestsCronFile.includes('processUserRequestQueue()') && queueFile.includes('processPendingRequests()'),
  '/api/cron/requests must process the user request queue'
);
assert(
  requestRouteFile.includes('after(') && requestRouteFile.includes('processUserRequestQueue()'),
  'a new user request must be published right after the response'
);
assert(
  queueFile.includes('evaluateAirportSeoQuality(airport)') && queueFile.includes('submitToIndexNow('),
  'user requests must follow the same SEO audit and IndexNow flow'
);
assert(
  engineFile.includes('report.unresolvedQueries.push(') && engineFile.includes('unresolved: true'),
  'a query that matches no airport must wait for an admin, not fail the hourly run'
);
assert(
  engineFile.includes('STALE_CLAIM_MINUTES'),
  'requests stuck in scraping must be requeued'
);

// 5. Verify 3-day research & insertion cron cadence in vercel.json
const vercelJson = JSON.parse(readFileSync('vercel.json', 'utf8'));
assert(
  vercelJson.crons?.[0]?.schedule === '0 3 */3 * *',
  'vercel.json must schedule cron sync every 3 days (0 3 */3 * *)'
);
assert(
  vercelJson.crons.some((c) => c.path === '/api/cron/requests'),
  'vercel.json must schedule the user request queue (daily on Hobby)'
);
assert(
  vercelJson.crons.every((c) => /^\d+ \d+ /.test(c.schedule)),
  'Vercel Hobby only allows cron jobs that run at most once per day'
);
const hourlyWorkflow = readFileSync('.github/workflows/user-requests-hourly.yml', 'utf8');
assert(
  hourlyWorkflow.includes('/api/cron/requests') && hourlyWorkflow.includes("cron: '17 * * * *'"),
  'GitHub Actions must call the user request queue every hour'
);

// 5b. Unresolvable user requests are parked once, not retried (and failed) every hour
assert(
  engineFile.includes("? 'needs_dossier' : 'needs_iata'") && engineFile.includes('requeueResolvableRequests'),
  'Requests without a sourced dossier must be parked, and requeued once one exists'
);
assert(
  !engineFile.includes('synthesizeGenericAirport') && !engineFile.includes('Airport City Shuttle Bus'),
  'The compiler must never publish synthesized airport data'
);
assert(
  readFileSync('src/lib/compiler/request-queue.ts', 'utf8').includes('sendAdminUnresolvedRequestNotification'),
  'The admin must be emailed when a request needs an IATA code'
);
assert(
  readFileSync('src/app/api/admin/requests/route.ts', 'utf8').includes('PARKED_REQUEST_STATUSES as readonly string[]).includes(data.status)'),
  'Assigning an IATA code must put a parked request back in the queue'
);
assert(
  engineFile.includes('refreshPlaceholderAirports') &&
    engineFile.includes('seedAllAirportsToSupabase([curated], { allowAdminLocked: true })') &&
    readFileSync('src/lib/compiler/request-queue.ts', 'utf8').includes('...placeholders.refreshed'),
  'Airports published with placeholder data must be replaced by their registry dossier and re-audited'
);
assert(
  engineFile.includes('targetIata === cleanQuery && [a.city_it, a.city_en]'),
  'A known IATA code without a dossier must not fall back to a loose name match with another airport'
);
assert(registryFile_check(), 'Zante aliases must map to ZTH');
function registryFile_check() {
  const r = readFileSync('src/lib/compiler/aviation-registry.ts', 'utf8');
  return r.includes("ZANTE: 'ZTH'") && r.includes("ZAKYNTHOS: 'ZTH'") && r.includes('  ZTH: {');
}

// 6. Verify AVIATION_REGISTRY contains the 20 new curated airports
const registryFile = readFileSync('src/lib/compiler/aviation-registry.ts', 'utf8');
const new20Iatas = ['OPO', 'SVQ', 'VLC', 'AGP', 'ALC', 'MAN', 'EDI', 'BHX', 'NCE', 'LYS', 'MRS', 'GVA', 'BSL', 'HAM', 'DUS', 'OSL', 'BGO', 'DOH', 'BDS', 'TSF'];
for (const iata of new20Iatas) {
  assert(
    registryFile.includes(`${iata}:`),
    `AVIATION_REGISTRY must contain definition for ${iata}`
  );
}

console.log('✅ ALL AUTONOMOUS EXPANSION TESTS PASSED SUCCESSFULLY!');
