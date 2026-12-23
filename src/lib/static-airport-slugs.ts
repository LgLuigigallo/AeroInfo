import { airportsData } from '@/data/airports';
import { makeAirportSlug } from '@/lib/airport-slug';

type AirportSlugs = { seoSlugIt: string; seoSlugEn: string; seoSlugEs: string };

/**
 * Public slugs of an airport in the static catalog, or null for airports that
 * exist only in the database.
 *
 * src/proxy.ts redirects every alias of these airports to the catalog slug, so
 * canonical, hreflang, sitemap and internal links must use the same one. The
 * slugs stored in the database can differ (accents dropped, older names).
 */
export function getStaticAirportSlugs(iata: string): AirportSlugs | null {
  const airport = airportsData.find((item) => item.iata.toUpperCase() === iata.toUpperCase());
  if (!airport) return null;
  return {
    seoSlugIt: makeAirportSlug(airport, 'it'),
    seoSlugEn: makeAirportSlug(airport, 'en'),
    seoSlugEs: makeAirportSlug(airport, 'es'),
  };
}
