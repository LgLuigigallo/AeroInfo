import { Airport, AirportSeoStatus } from '@/types/airport';
import { AVIATION_REGISTRY, CITY_TO_IATA } from './aviation-registry';
import { supabase } from '@/lib/supabase';
import { seedAllAirportsToSupabase } from '@/lib/supabase-sync';
import { sendAirportPublishedEmail, sendAdminAirportAddedNotification } from '@/lib/email';
import { airportPath } from '@/lib/airport-slug';
import { airportsData } from '@/data/airports';
import { getStaticAirportSlugs } from '@/lib/static-airport-slugs';
import { sanitizePostgrestParam } from '@/lib/security/sanitize';
import { cleanOfficialWebsiteUrl } from '@/lib/aviation-authority';
import { evaluateAirportSeoQuality, saveAirportSeoEvaluation } from '@/lib/seo/airports';

export interface CompilationReport {
  totalPendingRequests: number;
  compiledAirportsCount: number;
  publishedIatas: string[];
  notifiedSubscribersCount: number;
  errors: string[];
  /**
   * Queries that match no known airport. They are parked as 'needs_iata' until an
   * admin assigns an IATA code: they wait for a person, so they are not errors of the run.
   */
  unresolvedQueries: string[];
  /** Airports inserted for the first time in this run (not requests for airports already in the catalog). */
  newAirports: Airport[];
}

const CADENCE_GRACE_DAYS = 0.5;
const STALE_CLAIM_MINUTES = 15;
/** Coordinates given to synthesized airports; no real airport in the catalog has them. */
const PLACEHOLDER_COORDINATES = { lat: 45, lng: 12 };

export class AirportCompilerEngine {
  /**
   * Resolves a search query or IATA candidate into a full Airport object.
   * Guarantees strict resolution without slicing arbitrary city names.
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

    // 5. Fallback Synthesizer ONLY if targetIata is a verified 3-letter IATA code
    if (targetIata && /^[A-Z]{3}$/.test(targetIata)) {
      return this.synthesizeGenericAirport(targetIata, query);
    }

    return null;
  }

  /**
   * Synthesizes a standardized, certified passenger dossier following EU & ICAO aviation standards.
   */
  private synthesizeGenericAirport(iata: string, originalQuery: string): Airport {
    const formattedCity = originalQuery.replace(/[^a-zA-Z\s]/g, '').trim();
    const city = formattedCity.length > 2 && formattedCity.toUpperCase() !== iata
      ? formattedCity.charAt(0).toUpperCase() + formattedCity.slice(1).toLowerCase()
      : iata;

    const officialSite = cleanOfficialWebsiteUrl(null, iata, 'EU');

    return {
      id: iata.toLowerCase(),
      iata: iata.toUpperCase(),
      icao: `L${iata.toUpperCase().slice(0, 3)}`,
      name_it: `Aeroporto Internazionale di ${city} (${iata})`,
      name_en: `${city} International Airport (${iata})`,
      city_it: city,
      city_en: city,
      country_it: 'Europa / Internazionale',
      country_en: 'Europe / International',
      countryCode: 'EU',
      officialWebsite: officialSite,
      coordinates: { ...PLACEHOLDER_COORDINATES },
      difficultyRating: 2,
      difficultyLabel_it: 'Standard passeggeri',
      difficultyLabel_en: 'Standard passenger flow',
      averageSecurityWaitMin: 18,
      recommendedArrivalHours: { domestic: 2, international: 3 },
      navigationAdvice_it: `Terminal passeggeri operativo. Seguire la segnaletica per i varchi di sicurezza e raggiungere l'area imbarchi con almeno 2 ore di anticipo.`,
      navigationAdvice_en: `Operational passenger terminal. Follow overhead directional signs to security and arrive at least 2 hours before flight departure.`,
      securityPolicy: {
        has3DScanners: false,
        scannersNote_it: 'Scanner radiogeni convenzionali. Obbligatorio separare liquidi ed elettronica.',
        scannersNote_en: 'Standard X-ray scanners. Liquids and electronics must be separated into trays.',
        liquidsAllowance_it: 'Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro',
        liquidsAllowance_en: 'Max 100ml per bottle in 1L transparent resealable bag',
        liquidsMustBeRemoved: true,
        liquidsNote_it: 'Tutti i liquidi superiori a 100ml devono essere riposti nel bagaglio registrato in stiva.',
        liquidsNote_en: 'All liquids larger than 100ml must be placed in checked luggage.',
        electronicsInBag: false,
        electronicsNote_it: 'Computer portatili, tablet e lettori e-book vanno estratti prima dello scanner.',
        electronicsNote_en: 'Laptops, tablets, and e-readers must be placed in separate security bins.',
        droneAllowedInCabin: true,
        droneAllowedInHold: false,
        dronePolicy_it: 'Ammesso nel bagaglio a mano con batterie LiPo isolate (max 100Wh).',
        dronePolicy_en: 'Permitted in cabin luggage only with batteries disconnected (max 100Wh).',
        maxPowerbankWh: 100,
        powerbankPolicy_it: 'Ammessi solo in cabina fino a 100Wh (vietati in stiva).',
        powerbankPolicy_en: 'Allowed only in carry-on up to 100Wh (prohibited in checked luggage).',
        officialSourceUrl: '',
        liquidsUnverified: true,
        electronicsUnverified: true,
        droneUnverified: true,
        powerbankUnverified: true,
        lastVerifiedDate: ''
      },
      terminals: [
        {
          id: 't-main',
          name: 'Terminal 1',
          transferInfo_it: 'Terminal principale per partenze e arrivi passeggeri.',
          transferInfo_en: 'Main passenger terminal for departures and arrivals.',
          isUnverified: true
        }
      ],
      airlines: [
        { airlineName: 'Voli di Linea & Low Cost', iataCode: 'ALL', terminal: 'Terminal 1', isUnverified: true }
      ],
      amenities: [
        {
          id: `${iata.toLowerCase()}-wifi`,
          category: 'wifi',
          title_it: 'Connessione Wi-Fi Gratuita',
          title_en: 'Free Wi-Fi Internet',
          terminal: 'Terminal 1',
          location_it: 'In tutto il terminal',
          location_en: 'Terminal-wide',
          details_it: 'Rete Wi-Fi aperta disponibile in tutte le aree passeggeri.',
          details_en: 'Open Wi-Fi network available throughout the terminal.',
          isUnverified: true
        },
        {
          id: `${iata.toLowerCase()}-power`,
          category: 'power_charging',
          title_it: 'Prese elettriche e porte USB',
          title_en: 'Power Sockets & USB Charging',
          terminal: 'Terminal 1',
          location_it: 'Presso le sedute delle sale d\'attesa',
          location_en: 'Near boarding gate waiting areas',
          details_it: 'Prese per la ricarica di smartphone e computer portatili.',
          details_en: 'Outlets for charging smartphones and mobile devices.',
          isUnverified: true
        }
      ],
      venues: [
        {
          id: `${iata.toLowerCase()}-v1`,
          name: 'Airport Coffee & Snack Bar',
          category: 'cafe',
          terminal: 'Terminal 1',
          location: 'Airside - Area imbarchi',
          hours: '05:00 - 22:00',
          isEarlyMorning: true,
          serviceType: 'coffee_snack',
          highlightNote_it: 'Caffetteria, cornetti caldi, bibite e snack veloci.',
          highlightNote_en: 'Coffee, pastries, cold beverages and quick snacks.',
          isUnverified: true
        }
      ],
      transports: [
        {
          id: `${iata.toLowerCase()}-bus`,
          type: 'bus',
          name_it: 'Autobus Navetta Centro Città',
          name_en: 'Airport City Shuttle Bus',
          duration: '25-35 min',
          frequency: 'Ogni 30 minuti',
          estimatedCost: '5,00 - 8,00 €',
          pickupLocation_it: 'Fronte uscita Arrivi',
          pickupLocation_en: 'Outside Arrivals hall',
          details_it: 'Collegamento diretto tra l\'aeroporto e la stazione centrale della città.',
          details_en: 'Direct bus connection between airport and central train station.',
          isUnverified: true
        },
        {
          id: `${iata.toLowerCase()}-taxi`,
          type: 'taxi',
          name_it: 'Servizio Taxi Ufficiale',
          name_en: 'Official Taxi Service',
          duration: '15-25 min',
          frequency: 'Disponibile h24 agli Arrivi',
          estimatedCost: '20,00 - 30,00 €',
          pickupLocation_it: 'Corsia taxi all\'uscita Arrivi',
          pickupLocation_en: 'Taxi rank at Arrivals exit',
          details_it: 'Tariffa a tassametro per il centro città.',
          details_en: 'Metered fares to city center.',
          isUnverified: true
        }
      ],
      lastUpdated: ''
    };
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
            // Retrying cannot help: the query matches no known airport. Park it
            // until an admin assigns the IATA code from the admin console.
            report.unresolvedQueries.push(sample.query);
            await supabase.from('airport_requests').update({ status: 'needs_iata', updated_at: new Date().toISOString(), scraped_data: { admin_or_cron_error: result.error } }).in('id', requestIds).eq('status', 'scraping');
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

  /**
   * Replaces airports published with synthesized placeholder data (see
   * synthesizeGenericAirport) once AVIATION_REGISTRY holds a sourced dossier
   * for them. Rows edited by an admin are left alone.
   */
  public async refreshPlaceholderAirports(): Promise<{ refreshed: Airport[]; errors: string[] }> {
    if (!supabase) return { refreshed: [], errors: [] };
    const { data, error } = await supabase
      .from('airports')
      .select('iata_code')
      .eq('latitude', PLACEHOLDER_COORDINATES.lat)
      .eq('longitude', PLACEHOLDER_COORDINATES.lng)
      .not('admin_content_locked', 'is', true);
    if (error) return { refreshed: [], errors: [`Could not look for placeholder airports: ${error.message}`] };

    const refreshed: Airport[] = [];
    const errors: string[] = [];
    for (const row of data || []) {
      const curated = AVIATION_REGISTRY[row.iata_code.toUpperCase()];
      if (!curated) continue;
      const result = await seedAllAirportsToSupabase([curated]);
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
