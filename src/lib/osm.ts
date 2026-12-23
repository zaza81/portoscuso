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

/** Direct link to edit/verify the feature on OpenStreetMap (INV-7). */
export function osmEditUrl(item: Pick<BusinessListing, 'osmType' | 'osmId'>): string {
  return `https://www.openstreetmap.org/${item.osmType}/${item.osmId}`;
}
