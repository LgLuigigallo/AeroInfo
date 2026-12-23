import 'server-only';

import { airportCompilerEngine, CompilationReport } from '@/lib/compiler/engine';
import { evaluateAirportSeoQuality, saveAirportSeoEvaluation, SITE_URL } from '@/lib/seo/airports';
import { submitToIndexNow } from '@/lib/seo/indexnow';
import { sendAdminUnresolvedRequestNotification } from '@/lib/email';
import { airportPath } from '@/lib/airport-slug';
import type { AirportSeoStatus } from '@/types/airport';

export interface UserRequestQueueReport {
  compileReport: CompilationReport;
  seo: Array<{ iata: string; status: AirportSeoStatus; reasons: string[] }>;
  indexNow: { submittedCount: number; success: boolean; message: string } | null;
}

/**
 * Publishes airports requested by users, with priority over the scheduled
 * auto-expansion. Runs right after a request is submitted and, as a safety
 * net, from /api/cron/requests. Uses the same insertion flow as
 * auto-expansion: compileAndPublishAirport (Supabase seed, subscriber and
 * admin emails), SEO quality audit, IndexNow broadcast.
 * Requests are claimed atomically, so concurrent runs never publish twice.
 */
export async function processUserRequestQueue(): Promise<UserRequestQueueReport> {
  const compileReport = await airportCompilerEngine.processPendingRequests();

  // Each unresolved request is parked once, so this email goes out once per
  // request, not every hour.
  for (const parked of compileReport.parkedRequests) {
    try {
      await sendAdminUnresolvedRequestNotification(parked.query, parked.status === 'needs_dossier' ? parked.iata : null);
    } catch (err) {
      console.error('Unresolved request email failed:', err);
    }
  }

  // Airports published with placeholder data get their sourced dossier as soon
  // as the registry has one, then go through the same SEO audit as new ones.
  const placeholders = await airportCompilerEngine.refreshPlaceholderAirports();
  compileReport.errors.push(...placeholders.errors);

  const seo: UserRequestQueueReport['seo'] = [];
  const urlsForIndexNow = new Set<string>();
  for (const airport of [...compileReport.newAirports, ...placeholders.refreshed]) {
    try {
      const reasons = evaluateAirportSeoQuality(airport);
      const hasPlaceholder = reasons.some((reason) => reason.includes('segnaposto/generici'));
      const status: AirportSeoStatus = hasPlaceholder ? 'blocked' : reasons.length > 0 ? 'pending_quality' : 'indexable';
      await saveAirportSeoEvaluation(airport, status, reasons);
      seo.push({ iata: airport.iata, status, reasons });
      if (status === 'indexable') {
        urlsForIndexNow.add(`${SITE_URL}${airportPath(airport, 'it')}`);
        urlsForIndexNow.add(`${SITE_URL}${airportPath(airport, 'en')}`);
      }
    } catch (err) {
      compileReport.errors.push(`SEO evaluation failed for ${airport.iata}: ${err instanceof Error ? err.message : 'unknown error'}`);
    }
  }

  let indexNow: UserRequestQueueReport['indexNow'] = null;
  if (urlsForIndexNow.size > 0) {
    try {
      const result = await submitToIndexNow(Array.from(urlsForIndexNow));
      indexNow = { submittedCount: result.submittedCount, success: result.success, message: result.message };
    } catch (err) {
      indexNow = { submittedCount: 0, success: false, message: err instanceof Error ? err.message : 'IndexNow submission failed' };
    }
  }

  return { compileReport, seo, indexNow };
}
