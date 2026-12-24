export type ActivityGroup = 'bar' | 'food' | 'stay' | 'sea' | 'shop';

export interface BusinessListing {
  osmType: 'node' | 'way';
  osmId: number;
  name: string;
  group: ActivityGroup;
  categoryIt: string;
  categoryEn: string;
  lat: number;
  lon: number;
  address?: string;
  openingHours?: string;
  phone?: string;
  website?: string;
  mapsQuery?: string;
  checkDate?: string;
  notesIt?: string;
  notesEn?: string;
  /** Italian slug of the practical guide that explains more (e.g. ferry times and fares). */
  guide?: string;
}

/**
 * INV-5 — Impartial business directory:
 * Always sort alphabetically by name (Italian locale), never by commercial priority.
 */
export function sortBusinessesImpartially(items: BusinessListing[]): BusinessListing[] {
  return [...items].sort((a, b) =>
    a.name.localeCompare(b.name, 'it', { sensitivity: 'base' }),
  );
}

/** External OSM link for directions without map embeds (INV-4). */
export function osmDirectionsUrl(item: Pick<BusinessListing, 'lat' | 'lon'>): string {
  return `https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lon}#map=18/${item.lat}/${item.lon}`;
}

/** Plain external Google Maps link — zero iframe/tracking (INV-4). */
export function googleMapsDirectionsUrl(
  item: Pick<BusinessListing, 'lat' | 'lon' | 'mapsQuery'>,
): string {
  const query = item.mapsQuery ? encodeURIComponent(item.mapsQuery) : `${item.lat},${item.lon}`;
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

/** A verified correction received by email: `null` removes a wrong value, `closed` hides the listing. */
export type BusinessCorrection = { [K in keyof BusinessListing]?: BusinessListing[K] | null } & { closed?: boolean };

/** Corrections are kept by listing id, apart from the synced file, and win over every other source. */
export function applyCorrections(
  items: BusinessListing[],
  corrections: Record<string, BusinessCorrection>,
): BusinessListing[] {
  return items.flatMap((item) => {
    const { closed, ...fields } = corrections[String(item.osmId)] ?? {};
    if (closed) return [];
    const merged = Object.entries({ ...item, ...fields }).filter(([, value]) => value !== null);
    return [Object.fromEntries(merged) as unknown as BusinessListing];
  });
}
