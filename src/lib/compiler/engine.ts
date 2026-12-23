import { Airport, AirportSeoStatus } from '@/types/airport';
import { AVIATION_REGISTRY, CITY_TO_IATA } from './aviation-registry';
import { supabase } from '@/lib/supabase';
import { seedAllAirportsToSupabase } from '@/lib/supabase-sync';
import { sendAirportPublishedEmail, sendAdminAirportAddedNotification } from '@/lib/email';
import { airportPath } from '@/lib/airport-slug';
import { airportsData } from '@/data/airports';
import { getStaticAirportSlugs } from '@/lib/static-airport-slugs';
import { sanitizePostgrestParam } from '@/lib/security/sanitize';
import { evaluateAirportSeoQuality, saveAirportSeoEvaluation } from '@/lib/seo/airports';

/**
 * Requests that cannot be published yet: 'needs_iata' waits for an admin to
 * assign a code, 'needs_dossier' has a code but no dossier in AVIATION_REGISTRY.
 * Both go back in the queue by themselves once they resolve to an airport.
 */
export const PARKED_REQUEST_STATUSES = ['needs_iata', 'needs_dossier'] as const;
export type ParkedRequestStatus = (typeof PARKED_REQUEST_STATUSES)[number];

export function parkedStatusFor(iata?: string | null): ParkedRequestStatus {
  return iata && /^[A-Z]{3}$/i.test(iata.trim()) ? 'needs_dossier' : 'needs_iata';
}

export interface CompilationReport {
  totalPendingRequests: number;
  compiledAirportsCount: number;
  publishedIatas: string[];
  notifiedSubscribersCount: number;
  errors: string[];
  /**
   * Queries parked in this run because no sourced dossier matches them. They
   * wait for a person, so they are not errors of the run.
   */
  unresolvedQueries: string[];
  parkedRequests: Array<{ query: string; iata: string | null; status: ParkedRequestStatus }>;
  /** Airports inserted for the first time in this run (not requests for airports already in the catalog). */
  newAirports: Airport[];
}

const CADENCE_GRACE_DAYS = 0.5;
const STALE_CLAIM_MINUTES = 15;
/** Coordinates of airports once published with synthesized data; no real airport in the catalog has them. */
const PLACEHOLDER_COORDINATES = { lat: 45, lng: 12 };

export class AirportCompilerEngine {
  /**
   * Resolves a search query or IATA candidate into a full Airport object.
   * Guarantees strict resolution without slicing arbitrary city names, and
   * only returns airports with a sourced dossier.
   */
  public resolveAirport(query: string, candidateIata?: string | null): Airport | null {
    const cleanQuery = query.trim().toUpperCase();

    // 1. Determine target IATA if explicitly provided or mapped via city alias
    let targetIata: string | null = null;

    if (candidateIata && /^[A-Z]{3}$/.test(candidateIata.toUpperCase())) {
      targetIata = candidateIata.toUpperCase();
    } else if (/^[A-Z]{3}$/.test(cleanQuery)) {
      targetIata = cleanQuery;
    } else if (CITY_TO_IATA[cleanQuery]) {
      targetIata = CITY_TO_IATA[cleanQuery];
    }

    // 2. If target IATA was determined, check static airportsData and AVIATION_REGISTRY
    if (targetIata) {
      const matchInStatic = airportsData.find((a) => a.iata.toUpperCase() === targetIata);
      if (matchInStatic) {
        return matchInStatic;
      }

      if (AVIATION_REGISTRY[targetIata]) {
        return AVIATION_REGISTRY[targetIata];
      }

      // The code is known but has no dossier: a loose name search would return
      // a different airport ("Kos" matches "Nikos Kazantzakis" in Heraklion).
      // Only a three-letter query that is exactly a city name is still a match.
      return [...airportsData, ...Object.values(AVIATION_REGISTRY)].find(
        (a) => targetIata === cleanQuery && [a.city_it, a.city_en].some((city) => city.toUpperCase() === cleanQuery)
      ) || null;
    }

    // 3. Search by exact or partial city/airport name in static airportsData
    if (cleanQuery.length >= 3) {
      const matchByName = airportsData.find((a) => {
        const cityIt = a.city_it.toUpperCase();
        const cityEn = a.city_en.toUpperCase();
        const nameIt = a.name_it.toUpperCase();
        const nameEn = a.name_en.toUpperCase();

        return (
          cityIt === cleanQuery ||
          cityEn === cleanQuery ||
          cityIt.includes(cleanQuery) ||
          cityEn.includes(cleanQuery) ||
          nameIt.includes(cleanQuery) ||
          nameEn.includes(cleanQuery)
        );
      });

      if (matchByName) {
        return matchByName;
      }
    }

    // 4. Search by city/airport name in AVIATION_REGISTRY
    if (cleanQuery.length >= 3) {
      for (const [, ap] of Object.entries(AVIATION_REGISTRY)) {
        const cityIt = ap.city_it.toUpperCase();
        const cityEn = ap.city_en.toUpperCase();
        const nameIt = ap.name_it.toUpperCase();
        const nameEn = ap.name_en.toUpperCase();

        if (
          cityIt === cleanQuery ||
          cityEn === cleanQuery ||
          cityIt.includes(cleanQuery) ||
          cityEn.includes(cleanQuery) ||
          nameIt.includes(cleanQuery) ||
          nameEn.includes(cleanQuery)
        ) {
          return ap;
        }
      }
    }

    // No sourced dossier: never publish made-up data. The request is parked
    // until the airport is added to AVIATION_REGISTRY (see PARKED_REQUEST_STATUSES).
    return null;
  }

  /**
   * Compiles an airport, seeds it into Supabase, and notifies all subscribers.
   */
  public async compileAndPublishAirport(
    query: string,
    candidateIata?: string | null,
    specificRequestIds?: string[],
    options?: { origin?: 'user_requests' | 'auto_expansion' | 'admin_manual'; skipAdminNotification?: boolean }
  ): Promise<{ success: boolean; airport?: Airport; isNewAirport?: boolean; error?: string; unresolved?: boolean; notificationsSent?: number; notificationErrors?: string[] }> {
    const airport = this.resolveAirport(query, candidateIata);
    if (!airport) {
      return { success: false, unresolved: true, error: `Could not resolve airport for query: "${query}"` };
    }

    // 1. Seed to Supabase
    let publishedAirport = airport;
    let notificationsSent = 0;
    let isNewAirport = !supabase;
    const notificationErrors: string[] = [];
    if (supabase) {
      const { data: existingAirport, error: existingError } = await supabase
        .from('airports')
        .select('seo_slug_it, seo_slug_en')
        .eq('iata_code', airport.iata)
        .maybeSingle();
      if (existingError) return { success: false, error: `Could not verify whether airport ${airport.iata} already exists.` };
      if (!existingAirport) {
        isNewAirport = true;
        const seedResult = await seedAllAirportsToSupabase([airport]);
        if (!seedResult.success && seedResult.errors.length > 0) {
          console.warn(`Supabase seed warning for ${airport.iata}:`, seedResult.errors);
          return { success: false, error: `Airport ${airport.iata} was not fully saved; request remains pending.` };
        }
      }
      const staticSlugs = getStaticAirportSlugs(airport.iata);
      if (staticSlugs) {
        publishedAirport = { ...airport, ...staticSlugs };
      } else if (existingAirport?.seo_slug_it || existingAirport?.seo_slug_en) {
        publishedAirport = {
          ...airport,
          seoSlugIt: existingAirport.seo_slug_it || undefined,
          seoSlugEn: existingAirport.seo_slug_en || undefined,
        };
      }

      // 2. Find and update all matching requests
      try {
        const cleanIata = sanitizePostgrestParam(airport.iata);
        const cleanCity = sanitizePostgrestParam(airport.city_it);
        const cleanQuery = sanitizePostgrestParam(query);
        
        const matchingRequests: { id: string; requester_email: string | null; query: string; iata_code: string | null }[] = [];

        // If specific request IDs provided, fetch them directly
        if (specificRequestIds && specificRequestIds.length > 0) {
          const { data: idData } = await supabase
            .from('airport_requests')
            .select('id, requester_email, query, iata_code')
            .in('id', specificRequestIds);
          if (idData) {
            matchingRequests.push(...idData);
          }
        }

        // Batch callers claim their full group before compiling. Do not pull
        // fresh, unclaimed subscribers into a run after that claim boundary.
        const { data: orData } = specificRequestIds?.length
          ? { data: null }
          : await supabase
              .from('airport_requests')
              .select('id, requester_email, query, iata_code')
              .in('status', ['pending', 'queued', 'queued_weekly'])
              .or(`iata_code.ilike.${cleanIata},query.ilike.%${cleanIata}%,query.ilike.%${cleanCity}%,query.ilike.%${cleanQuery}%`);

        if (orData) {
          for (const item of orData) {
            if (!matchingRequests.some((r) => r.id === item.id)) {
              matchingRequests.push(item);
            }
          }
        }

        if (matchingRequests.length > 0) {
        for (const req of matchingRequests) {
            // Update request status to published
            const { data: updatedRequest } = await supabase
              .from('airport_requests')
              .update({
                status: 'published',
                iata_code: airport.iata,
                updated_at: new Date().toISOString()
              })
              .eq('id', req.id)
              .in('status', ['scraping', 'pending', 'queued', 'queued_weekly'])
              .select('id')
              .maybeSingle();

            // Send notification email if subscriber email is present
            if (updatedRequest && req.requester_email) {
              const emailResult = await sendAirportPublishedEmail({
                to: req.requester_email,
                airportName: airport.name_it,
                airportIata: airport.iata,
                airportUrl: `https://www.aero-info.eu${airportPath(publishedAirport, 'it')}`
              });
              if (emailResult.success) notificationsSent++;
              else notificationErrors.push(`Notification failed for request ${req.id}.`);
            }
          }
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'unknown error';
        console.warn('Error updating requests or sending notifications:', message);
        notificationErrors.push('Could not update all requests or send all notifications.');
      }
    }

    // 3. Notify Admin of a newly inserted airport unless skipped (e.g. handled by
    // autoExpandCatalog with final status). A request for an airport already in
    // the catalog is not a new airport, so it does not trigger this email.
    if (!options?.skipAdminNotification && isNewAirport) {
      try {
        await sendAdminAirportAddedNotification({
          airport: publishedAirport,
          origin: options?.origin || 'user_requests',
          notifiedSubscribersCount: notificationsSent,
        });
      } catch (adminMailErr) {
        console.warn('Admin notification for published airport failed:', adminMailErr);
      }
    }

    return { success: true, airport, isNewAirport, notificationsSent, notificationErrors };
  }

  /**
   * Autonomous batch processor: compiles and publishes all pending requests in Supabase.
   */
  public async processPendingRequests(): Promise<CompilationReport> {
    const report: CompilationReport = {
      totalPendingRequests: 0,
      compiledAirportsCount: 0,
      publishedIatas: [],
      notifiedSubscribersCount: 0,
      errors: [],
      unresolvedQueries: [],
      parkedRequests: [],
      newAirports: []
    };

    if (!supabase) {
      report.errors.push('Supabase not configured');
      return report;
    }

    try {
      // A run that died mid-compilation (timeout, crash) leaves its requests in
      // 'scraping'. Put them back in the queue so the next run retries them.
      const staleCutoff = new Date(Date.now() - STALE_CLAIM_MINUTES * 60 * 1000).toISOString();
      const { error: staleError } = await supabase
        .from('airport_requests')
        .update({ status: 'queued', updated_at: new Date().toISOString() })
        .eq('status', 'scraping')
        .lt('updated_at', staleCutoff);
      if (staleError) report.errors.push(`Could not requeue stale requests: ${staleError.message}`);

      await this.requeueResolvableRequests(report);

      const { data: pendingRequests, error } = await supabase
        .from('airport_requests')
        .select('*')
        .in('status', ['pending', 'queued', 'queued_weekly']);

      if (error) {
        report.errors.push(`Database query error: ${error.message}`);
        return report;
      }

      if (!pendingRequests || pendingRequests.length === 0) {
        return report;
      }

      report.totalPendingRequests = pendingRequests.length;

      // Group requests by identified IATA / query key
      const grouped = new Map<string, typeof pendingRequests>();
      for (const req of pendingRequests) {
        const cleanQuery = req.query.trim().toUpperCase();
        const mappedIata = CITY_TO_IATA[cleanQuery] || (req.iata_code ? req.iata_code.trim().toUpperCase() : null);
        const key = mappedIata || cleanQuery;
        const list = grouped.get(key) || [];
        list.push(req);
        grouped.set(key, list);
      }

      for (const [key, requests] of grouped.entries()) {
        try {
          // Claim only rows that are still queued. This prevents a cron run and
          // an admin-triggered run from processing the same request twice.
          const requestedIds = requests.map((r) => r.id);
          const { data: claimedRequests, error: claimError } = await supabase
            .from('airport_requests')
            .update({ status: 'scraping', updated_at: new Date().toISOString() })
            .in('id', requestedIds)
            .in('status', ['pending', 'queued', 'queued_weekly'])
            .select('id, query, iata_code');
          if (claimError) {
            report.errors.push(`Could not claim requests for "${key}": ${claimError.message}`);
            continue;
          }
          if (!claimedRequests?.length) continue;
          const sample = claimedRequests[0];
          const requestIds = claimedRequests.map((r) => r.id);
          const result = await this.compileAndPublishAirport(sample.query, sample.iata_code || key, requestIds);

          if (result.success && result.airport) {
            report.compiledAirportsCount++;
            report.publishedIatas.push(result.airport.iata);
            report.notifiedSubscribersCount += result.notificationsSent || 0;
            if (result.isNewAirport) report.newAirports.push(result.airport);
          } else if (result.unresolved) {
            // Retrying cannot help until someone assigns a code or adds the dossier.
            const requestedIata = sample.iata_code || key;
            const status = parkedStatusFor(requestedIata);
            report.unresolvedQueries.push(sample.query);
            report.parkedRequests.push({ query: sample.query, iata: status === 'needs_dossier' ? requestedIata : null, status });
            await supabase.from('airport_requests').update({ status, updated_at: new Date().toISOString(), scraped_data: { admin_or_cron_error: result.error } }).in('id', requestIds).eq('status', 'scraping');
          } else if (result.error) {
            report.errors.push(result.error);
            await supabase.from('airport_requests').update({ status: 'queued', updated_at: new Date().toISOString(), scraped_data: { admin_or_cron_error: result.error } }).in('id', requestIds).eq('status', 'scraping');
          }
        } catch (itemErr: unknown) {
          report.errors.push(`Error compiling "${key}": ${itemErr instanceof Error ? itemErr.message : 'unknown error'}`);
          await supabase.from('airport_requests').update({ status: 'queued', updated_at: new Date().toISOString() }).in('id', requests.map((r) => r.id)).eq('status', 'scraping');
        }
      }
    } catch (err: unknown) {
      report.errors.push(`Fatal batch processing error: ${err instanceof Error ? err.message : 'unknown error'}`);
    }

    return report;
  }

  /** Puts parked requests back in the queue once a dossier or alias resolves them. */
  private async requeueResolvableRequests(report: CompilationReport): Promise<void> {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('airport_requests')
      .select('id, query, iata_code')
      .in('status', [...PARKED_REQUEST_STATUSES]);
    if (error) {
      report.errors.push(`Could not read parked requests: ${error.message}`);
      return;
    }
    const ids = (data || []).filter((row) => this.resolveAirport(row.query, row.iata_code)).map((row) => row.id);
    if (!ids.length) return;
    const { error: requeueError } = await supabase
      .from('airport_requests')
      .update({ status: 'queued', updated_at: new Date().toISOString() })
      .in('id', ids)
      .in('status', [...PARKED_REQUEST_STATUSES]);
    if (requeueError) report.errors.push(`Could not requeue parked requests: ${requeueError.message}`);
  }

  /**
   * Replaces airports published with synthesized placeholder data (from before
   * requests without a dossier were parked) once AVIATION_REGISTRY holds a
   * sourced dossier for them. This includes rows an admin edited: while the
   * coordinates are still the placeholder ones, the rest of the row is made up
   * too. Once replaced, a row no longer matches.
   */
  public async refreshPlaceholderAirports(): Promise<{ refreshed: Airport[]; errors: string[] }> {
    if (!supabase) return { refreshed: [], errors: [] };
    const { data, error } = await supabase
      .from('airports')
      .select('iata_code')
      .eq('latitude', PLACEHOLDER_COORDINATES.lat)
      .eq('longitude', PLACEHOLDER_COORDINATES.lng);
    if (error) return { refreshed: [], errors: [`Could not look for placeholder airports: ${error.message}`] };

    const refreshed: Airport[] = [];
    const errors: string[] = [];
    for (const row of data || []) {
      const curated = AVIATION_REGISTRY[row.iata_code.toUpperCase()];
      if (!curated) continue;
      const result = await seedAllAirportsToSupabase([curated], { allowAdminLocked: true });
      if (result.success) refreshed.push(curated);
      else errors.push(...result.errors);
    }
    return { refreshed, errors };
  }

  /**
   * Latest airport published by auto-expansion: an AVIATION_REGISTRY airport
   * that no user ever requested. Used for the auto-expansion cadence only.
   */
  private async findLatestAutoExpandedAirport(): Promise<{ iata: string; createdAt: number } | null> {
    if (!supabase) return null;

    const userRequestedIatas = new Set<string>();
    const { data: requestRows, error: requestError } = await supabase
      .from('airport_requests')
      .select('query, iata_code');
    if (requestError) throw requestError;
    for (const row of requestRows || []) {
      const fromIata = row.iata_code?.trim().toUpperCase();
      const fromCity = row.query ? CITY_TO_IATA[row.query.trim().toUpperCase()] : undefined;
      const fromQuery = row.query?.trim().toUpperCase();
      if (fromIata) userRequestedIatas.add(fromIata);
      if (fromCity) userRequestedIatas.add(fromCity);
      if (fromQuery && /^[A-Z]{3}$/.test(fromQuery)) userRequestedIatas.add(fromQuery);
    }

    const autoIatas = Object.keys(AVIATION_REGISTRY)
      .map((iata) => iata.toUpperCase())
      .filter((iata) => !userRequestedIatas.has(iata));
    if (autoIatas.length === 0) return null;

    const { data: latest, error } = await supabase
      .from('airports')
      .select('created_at, iata_code')
      .in('iata_code', autoIatas)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    if (!latest?.created_at) return null;

    const createdAt = Date.parse(latest.created_at);
    if (Number.isNaN(createdAt)) return null;
    return { iata: latest.iata_code, createdAt };
  }

  /**
   * Autonomous Catalog Expansion:
   * On every scheduled cron run, independently of user requests,
   * automatically selects the next unseeded, high-quality certified airport
   * from AVIATION_REGISTRY, compiles and seeds it to Supabase, evaluates its SEO
   * quality to ensure it is indexable, and returns the newly published airport.
   * Enforces a 3-day research & insertion cadence unless force is requested.
   */
  public async autoExpandCatalog(options?: {
    minIntervalDays?: number;
    force?: boolean;
  }): Promise<{
    expanded: boolean;
    airport?: Airport;
    message: string;
    error?: string;
  }> {
    if (!supabase) {
      return { expanded: false, message: 'Supabase is not configured' };
    }

    try {
      // 0. Enforce the 3-day research & insertion cadence unless force is requested.
      // Only airports added by auto-expansion count: a user-requested airport
      // must not push back the scheduled one.
      const cadenceDays = options?.minIntervalDays ?? 3;
      if (!options?.force) {
        try {
          const lastAuto = await this.findLatestAutoExpandedAirport();
          if (lastAuto) {
            const daysSinceLast = (Date.now() - lastAuto.createdAt) / (1000 * 60 * 60 * 24);
            // The cron fires at the same hour every 3 days, so the previous
            // insertion is a few seconds/minutes less than 3 days old. Allow a
            // 12-hour grace window so the scheduled run is not skipped.
            if (daysSinceLast < cadenceDays - CADENCE_GRACE_DAYS) {
              return {
                expanded: false,
                message: `Auto-expansion cadence: ${cadenceDays}-day interval active. Last auto-expanded airport (${lastAuto.iata}) was added ${daysSinceLast.toFixed(1)} days ago. Next research & insertion in ${(cadenceDays - daysSinceLast).toFixed(1)} days.`,
              };
            }
          }
        } catch (cadenceErr) {
          console.warn('Could not verify latest auto-expanded airport for cadence check:', cadenceErr);
        }
      }

      // 1. Fetch all existing airport IATA codes from database
      const { data: existingRows, error: fetchError } = await supabase
        .from('airports')
        .select('iata_code');

      if (fetchError) {
        return {
          expanded: false,
          message: 'Failed to fetch existing airports for catalog expansion',
          error: fetchError.message,
        };
      }

      const existingIatas = new Set((existingRows || []).map((r) => r.iata_code.toUpperCase()));

      // 2. Select the first unseeded candidate from AVIATION_REGISTRY
      let candidateAirport: Airport | null = null;
      for (const [iata, candidate] of Object.entries(AVIATION_REGISTRY)) {
        const cleanIata = iata.toUpperCase();
        // Skip general aviation / non-commercial or blocked
        if (cleanIata === 'QUR') continue;
        if (!existingIatas.has(cleanIata)) {
          candidateAirport = candidate;
          break;
        }
      }

      if (!candidateAirport) {
        return {
          expanded: false,
          message: 'All curated airports in AVIATION_REGISTRY are already present in the catalog.',
        };
      }

      console.info(`🌱 [AUTO_EXPAND] Found unseeded candidate: ${candidateAirport.iata} (${candidateAirport.name_it})`);

      // 3. Compile and publish the candidate airport
      const compileResult = await this.compileAndPublishAirport(
        candidateAirport.iata,
        candidateAirport.iata,
        undefined,
        { skipAdminNotification: true }
      );

      if (!compileResult.success || !compileResult.airport) {
        return {
          expanded: false,
          message: `Failed to compile candidate airport ${candidateAirport.iata}`,
          error: compileResult.error,
        };
      }

      // 4. Audit SEO quality & save evaluation as indexable if zero defects
      const compiledAirport = compileResult.airport;
      const seoReasons = evaluateAirportSeoQuality(compiledAirport);
      const isIndexable = seoReasons.length === 0;
      const targetStatus: AirportSeoStatus = isIndexable ? 'indexable' : 'pending_quality';

      await saveAirportSeoEvaluation(compiledAirport, targetStatus, seoReasons);

      const finalAirport: Airport = {
        ...compiledAirport,
        seoStatus: targetStatus,
      };

      console.info(`✅ [AUTO_EXPAND] Successfully published ${finalAirport.iata} with SEO status: ${targetStatus}`);

      // 5. Send classified Admin notification for auto-expanded airport
      try {
        await sendAdminAirportAddedNotification({
          airport: finalAirport,
          origin: 'auto_expansion',
        });
      } catch (adminMailErr) {
        console.warn('Admin notification for auto-expanded airport failed:', adminMailErr);
      }

      return {
        expanded: true,
        airport: finalAirport,
        message: `Successfully expanded catalog with ${finalAirport.iata} (${finalAirport.name_it}). Status: ${targetStatus}`,
      };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown auto-expand error';
      console.error('❌ [AUTO_EXPAND] Exception during catalog expansion:', errorMsg);
      return {
        expanded: false,
        message: 'Exception occurred during catalog expansion',
        error: errorMsg,
      };
    }
  }
}

export const airportCompilerEngine = new AirportCompilerEngine();
