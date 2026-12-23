import { NextRequest, NextResponse } from 'next/server';
import { scraperEngine } from '@/lib/scraper/engine';
import { supabase, getLiveAirports, isSupabaseAdminConfigured } from '@/lib/supabase';
import { airportCompilerEngine, CompilationReport } from '@/lib/compiler/engine';
import { evaluateAirportSeoQuality, saveAirportSeoEvaluation, SITE_URL } from '@/lib/seo/airports';
import { submitToIndexNow } from '@/lib/seo/indexnow';
import { airportPath } from '@/lib/airport-slug';
import { Airport } from '@/types/airport';
import { sendAdminNightlyReportNotification, NightlyReportAirportEntry } from '@/lib/email';

export const maxDuration = 60;

export async function GET(request: NextRequest) {
  // Verify Bearer authorization for Vercel Cron or secret key (fail-closed)
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;
  const { searchParams } = new URL(request.url);
  const targetIata = searchParams.get('iata')?.toUpperCase();

  const isLocalDev = process.env.NODE_ENV === 'development' && !cronSecret;
  if (!isLocalDev) {
    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized: invalid or missing cron secret' }, { status: 401 });
    }
  }

  if (!supabase || !isSupabaseAdminConfigured()) {
    return NextResponse.json({ error: 'Cron persistence requires Supabase configuration and SUPABASE_SERVICE_ROLE_KEY.' }, { status: 503 });
  }

  try {
    // 1. User requests are handled separately and with priority by
    // /api/cron/requests (and right after submission), not by this 3-day run.
    const compileReport: CompilationReport = {
      totalPendingRequests: 0,
      compiledAirportsCount: 0,
      publishedIatas: [],
      notifiedSubscribersCount: 0,
      errors: [],
      unresolvedQueries: [],
      newAirports: [],
      unresolvedQueries: [],
    };

    const urlsForIndexNow = new Set<string>();
    const nightlyAirportEntries: NightlyReportAirportEntry[] = [];

    // 1b. Autonomous Catalog Expansion: add 1 certified airport every 3 days,
    // independently of user requests (the cadence is enforced by the engine).
    console.info('🌱 [CRON_SYNC] Running scheduled catalog expansion (1 certified airport every 3 days)...');
    const autoExpandReport: { expanded: boolean; airport?: Airport; message: string; error?: string } = await airportCompilerEngine.autoExpandCatalog();
    if (autoExpandReport.expanded && autoExpandReport.airport) {
      console.info(`✅ [CRON_SYNC] Auto-expanded catalog with ${autoExpandReport.airport.iata} (${autoExpandReport.airport.name_it})`);
      compileReport.publishedIatas.push(autoExpandReport.airport.iata);
      compileReport.compiledAirportsCount += 1;
      // Collect URLs for IndexNow immediate broadcast
      urlsForIndexNow.add(`${SITE_URL}${airportPath(autoExpandReport.airport, 'it')}`);
      urlsForIndexNow.add(`${SITE_URL}${airportPath(autoExpandReport.airport, 'en')}`);

      // Register in nightly entries
      nightlyAirportEntries.push({
        iata: autoExpandReport.airport.iata,
        name: autoExpandReport.airport.name_it,
        status: 'NEWLY_ADDED',
        seoStatus: autoExpandReport.airport.seoStatus || 'indexable',
      });
    }

    // 2. Fetch full active airport list (from Supabase or local fallback)
    const activeAirports = await getLiveAirports();
    const pendingAirports = activeAirports
      .filter((airport) => airport.seoStatus === 'pending_quality')
      // FIFO avoids starvation when new requests keep arriving.
      .sort((a, b) => (Date.parse(a.createdAt || '') || 0) - (Date.parse(b.createdAt || '') || 0));
    const alreadyEvaluated = activeAirports.filter((airport) => airport.seoStatus !== 'pending_quality');
    const listToSync = targetIata
      ? activeAirports.filter((a) => a.iata.toUpperCase() === targetIata)
      : [...pendingAirports, ...alreadyEvaluated].slice(0, 15); // New records are reviewed first.

    console.info(`🔄 [CRON_SYNC] Running sync for ${listToSync.length} airports (target: ${targetIata || 'BATCH'})...`);
    const syncResults = await scraperEngine.runWeeklySync(listToSync);

    // 3. Persist only facts extracted from an explicit official security rule.
    const persistenceErrors: string[] = [];
    if (supabase) {
      try {
        for (const res of syncResults) {
          try {
          if (res.success && res.policyVerified && res.extractedPolicy) {
            const { data: airportRow, error: airportError } = await supabase.from('airports').select('id').eq('iata_code', res.airportIata).maybeSingle();
            if (airportError) throw airportError;
            if (airportRow?.id) {
              const { data: policyRow, error: policyReadError } = await supabase.from('security_policies').select('id').eq('airport_id', airportRow.id).maybeSingle();
              if (policyReadError) throw policyReadError;
              const policy = res.extractedPolicy;
              const verifiedThisRun = Boolean(policy.lastVerifiedDate);
              const payload = {
                ...(typeof policy.has3DScanners === 'boolean' ? { has_3d_scanners: policy.has3DScanners } : {}),
                ...(typeof policy.liquidsMustBeRemoved === 'boolean' ? { liquids_must_be_removed: policy.liquidsMustBeRemoved } : {}),
                ...(policy.liquidsAllowance_it ? { liquids_allowance_it: policy.liquidsAllowance_it } : {}),
                ...(policy.liquidsAllowance_en ? { liquids_allowance_en: policy.liquidsAllowance_en } : {}),
                ...(typeof policy.liquidsUnverified === 'boolean' ? { liquids_unverified: policy.liquidsUnverified } : {}),
                ...(typeof policy.electronicsInBag === 'boolean' ? { electronics_in_bag: policy.electronicsInBag } : {}),
                ...(typeof policy.electronicsUnverified === 'boolean' ? { electronics_unverified: policy.electronicsUnverified } : {}),
                official_source_url: res.sourceUrl,
                ...(verifiedThisRun ? { source_verified_at: `${policy.lastVerifiedDate}T00:00:00.000Z` } : {}),
              };
              const policyWrite = policyRow?.id
                ? await supabase.from('security_policies').update(payload).eq('id', policyRow.id)
                : await supabase.from('security_policies').insert({ ...payload, airport_id: airportRow.id });
              if (policyWrite.error) throw policyWrite.error;
            }
          }

          if (res.extractedVenues?.length) {
            const { data: airportRow, error: airportError } = await supabase.from('airports').select('id').eq('iata_code', res.airportIata).maybeSingle();
            if (airportError) throw airportError;
            const verifiedVenues = res.extractedVenues.filter((venue) => !venue.isUnverified && venue.terminal && venue.location);
            if (airportRow?.id && verifiedVenues.length) {
              const { data: existingVenues, error: venuesError } = await supabase
                .from('venues').select('id, name').eq('airport_id', airportRow.id);
              if (venuesError) throw venuesError;

              const inserts: Array<{
                airport_id: string;
                name: string;
                category: string;
                terminal: string;
                location: string;
                hours: string | null;
                is_24_hours: boolean;
                is_unverified: boolean;
              }> = [];
              const updateOps: Promise<{ error: unknown }>[] = [];
              const seenNames = new Set<string>();

              for (const venue of verifiedVenues) {
                const normName = venue.name.trim().toLocaleLowerCase();
                if (seenNames.has(normName)) continue;
                seenNames.add(normName);

                const existing = existingVenues?.find((item) => item.name.trim().toLocaleLowerCase() === normName);
                const payload = {
                  airport_id: airportRow.id,
                  name: venue.name,
                  category: venue.category,
                  terminal: venue.terminal,
                  location: venue.location,
                  hours: venue.hours || null,
                  is_24_hours: Boolean(venue.is24Hours),
                  is_unverified: false,
                };

                if (existing) {
                  updateOps.push(Promise.resolve(supabase.from('venues').update(payload).eq('id', existing.id)));
                } else {
                  inserts.push(payload);
                }
              }

              if (inserts.length > 0) {
                const { error: insertError } = await supabase.from('venues').insert(inserts);
                if (insertError) throw insertError;
              }
              if (updateOps.length > 0) {
                const updateResults = await Promise.all(updateOps);
                for (const updateRes of updateResults) {
                  if (updateRes.error) throw updateRes.error;
                }
              }
            }
          }

          // 4. Audit the resulting record. The SEO state is independent of the
          // airport request's email/publication status.
          const originalAirport = activeAirports.find((airport) => airport.iata.toUpperCase() === res.airportIata.toUpperCase());
          if (originalAirport?.seoStatus) {
            const verifiedThisRun = res.success && res.policyVerified && Boolean(res.extractedPolicy?.lastVerifiedDate);
            const refreshedAirport = verifiedThisRun && res.extractedPolicy
              ? {
                  ...originalAirport,
                  securityPolicy: {
                    ...originalAirport.securityPolicy,
                    ...res.extractedPolicy,
                    lastVerifiedDate: res.extractedPolicy.lastVerifiedDate || originalAirport.securityPolicy.lastVerifiedDate,
                  },
                }
              : originalAirport;
            const reasons = evaluateAirportSeoQuality(refreshedAirport);
            const hasPlaceholder = reasons.some((reason) => reason.includes('segnaposto/generici'));
            const status = hasPlaceholder
              ? 'blocked'
              : reasons.length > 0
                ? 'pending_quality'
                : verifiedThisRun || originalAirport.seoStatus === 'indexable'
                  ? 'indexable'
                  : 'pending_quality';
            await saveAirportSeoEvaluation(refreshedAirport, status, reasons);

            // Record in nightly report entries
            // A DEFECT represents genuine content/SEO degradation (reasons.length > 0).
            // Upstream network blocks (WAF 403, transient timeouts) on otherwise 100% compliant records are marked as DISCREPANCY warnings.
            let itemStatus: 'GREEN' | 'DISCREPANCY' | 'DEFECT' = 'GREEN';
            if (reasons.length > 0) {
              itemStatus = 'DEFECT';
            } else if (res.discrepanciesFound && res.discrepanciesFound.length > 0) {
              itemStatus = 'DISCREPANCY';
            } else if (!res.success) {
              itemStatus = 'DISCREPANCY';
            }

            nightlyAirportEntries.push({
              iata: originalAirport.iata,
              name: originalAirport.name_it,
              status: itemStatus,
              seoStatus: status,
              discrepancies: res.discrepanciesFound?.length
                ? res.discrepanciesFound
                : (!res.success ? [res.notes || 'Verifica fonte esterna non disponibile'] : undefined),
              defects: reasons.length > 0 ? reasons : undefined,
            });

            // Collect URLs for IndexNow if newly indexable, updated, or compiled this run
            if (status === 'indexable') {
              const wasNotIndexable = originalAirport.seoStatus !== 'indexable';
              const wasCompiledThisRun = compileReport.publishedIatas.includes(refreshedAirport.iata);
              if (wasNotIndexable || verifiedThisRun || wasCompiledThisRun) {
                urlsForIndexNow.add(`${SITE_URL}${airportPath(refreshedAirport, 'it')}`);
                urlsForIndexNow.add(`${SITE_URL}${airportPath(refreshedAirport, 'en')}`);
              }
            }
          }

          // 5. Keep the operational crawl record for diagnostics.
          const { error: logError } = await supabase.from('sync_logs').insert({
            airport_iata: res.airportIata,
            official_url: res.sourceUrl,
            status: res.success ? 'SUCCESS' : 'FAILED',
            changes_detected: Boolean(res.discrepanciesFound?.length),
            log_details: res
          });
          if (logError) console.warn(`Could not save sync log for ${res.airportIata}:`, logError.message);
          } catch (airportError) {
            console.warn(`Could not persist sync results for ${res.airportIata}:`, airportError);
            persistenceErrors.push(`${res.airportIata}: ${airportError instanceof Error ? airportError.message : 'database write failed'}`);
          }
        }
      } catch (dbErr) {
        console.warn('Sync logs note:', dbErr);
      }
    }

    // 6. IndexNow Notification for search engines (Bing, Copilot, Seznam, Yandex)
    let indexNowReport: {
      submittedCount: number;
      success: boolean;
      statusCode?: number;
      message: string;
    } | null = null;

    if (urlsForIndexNow.size > 0) {
      urlsForIndexNow.add(`${SITE_URL}/`);
      urlsForIndexNow.add(`${SITE_URL}/en`);

      try {
        const urlsList = Array.from(urlsForIndexNow);
        console.info(`📡 [CRON_SYNC] Submitting ${urlsList.length} updated URLs to IndexNow...`);
        const indexNowResult = await submitToIndexNow(urlsList);
        indexNowReport = {
          submittedCount: indexNowResult.submittedCount,
          success: indexNowResult.success,
          statusCode: indexNowResult.statusCode,
          message: indexNowResult.message,
        };
        console.info('✅ [CRON_SYNC] IndexNow submission complete:', indexNowReport);
      } catch (err) {
        console.warn('⚠️ [CRON_SYNC] IndexNow submission warning:', err);
        indexNowReport = {
          submittedCount: 0,
          success: false,
          message: err instanceof Error ? err.message : 'IndexNow submission failed',
        };
      }
    }

    // 7. Send Nightly Summary Email to Admin
    let nightlyEmailSent = false;
    try {
      const emailResult = await sendAdminNightlyReportNotification({
        executionDate: new Date().toISOString(),
        airports: nightlyAirportEntries,
        autoExpandedAirport: autoExpandReport?.expanded && autoExpandReport.airport ? {
          iata: autoExpandReport.airport.iata,
          name: autoExpandReport.airport.name_it
        } : null,
        compiledRequestsCount: compileReport.compiledAirportsCount,
        publishedIatas: compileReport.publishedIatas,
        indexNowCount: indexNowReport?.submittedCount || urlsForIndexNow.size,
        persistenceErrors,
      });
      nightlyEmailSent = emailResult.success;
      console.info('✉️ [CRON_SYNC] Nightly report email sent:', nightlyEmailSent);
    } catch (mailErr) {
      console.warn('⚠️ [CRON_SYNC] Nightly report email warning:', mailErr);
    }

    return NextResponse.json({
      success: persistenceErrors.length === 0,
      executionDate: new Date().toISOString(),
      compileReport,
      autoExpandReport,
      airportsProcessed: syncResults.length,
      indexNowReport,
      nightlyEmailSent,
      syncResults,
      persistenceErrors,
    }, { status: persistenceErrors.length ? 500 : 200 });
  } catch (error: unknown) {
    console.error('Error in cron sync:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Internal sync error' },
      { status: 500 }
    );
  }
}
