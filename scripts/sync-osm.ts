import fs from 'node:fs';
import path from 'node:path';
import type { ActivityGroup, BusinessListing } from '../src/lib/osm.ts';

const BBOX = '39.185,8.365,39.235,8.415';
const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const OUT_FILE = path.join(process.cwd(), 'src/data/generated/osm-businesses.json');
/** Businesses confirmed permanently closed locally while still present in OSM. */
const CLOSED_OSM_IDS = new Set<number>([
  2337672656, // Al Ristorantino (chiuso)
]);

const QUERY = `[out:json][timeout:25];(
  nwr["amenity"~"restaurant|cafe|bar|fast_food|pub|ice_cream|pharmacy|bank|atm|fuel|ferry_terminal|library|marketplace"](${BBOX});
  nwr["tourism"~"hotel|guest_house|apartment|information"](${BBOX});
  nwr["shop"~"supermarket|convenience|bakery|books|florist"](${BBOX});
  nwr["leisure"~"marina"](${BBOX});
);out center tags;`;

interface OverpassElement {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function classify(tags: Record<string, string>): { group: ActivityGroup; it: string; en: string } | null {
  const a = tags.amenity;
  const s = tags.shop;
  const t = tags.tourism;
  const l = tags.leisure;
  if (a === 'bar' || a === 'pub' || a === 'cafe') return { group: 'bar', it: a === 'cafe' ? 'Caffè' : 'Bar', en: a === 'cafe' ? 'Café' : 'Bar' };
  if (a === 'ice_cream') return { group: 'bar', it: 'Gelateria', en: 'Gelato' };
  if (a === 'restaurant' || a === 'fast_food') return { group: 'food', it: a === 'fast_food' ? 'Pizzeria / Fast food' : 'Ristorante', en: a === 'fast_food' ? 'Takeaway / Pizza' : 'Restaurant' };
  if (t === 'hotel' || t === 'guest_house' || t === 'apartment') return { group: 'stay', it: t === 'hotel' ? 'Hotel' : 'B&B / Ospitalità', en: t === 'hotel' ? 'Hotel' : 'B&B / Stay' };
  if (l === 'marina' || a === 'ferry_terminal' || a === 'library' || t === 'information') return { group: 'sea', it: 'Mare, Cultura & Info', en: 'Sea, Culture & Info' };
  if (s || a === 'pharmacy' || a === 'atm' || a === 'bank' || a === 'fuel' || a === 'marketplace') return { group: 'shop', it: 'Negozi & Servizi', en: 'Shops & Services' };
  return null;
}

async function main() {
  const res = await fetch(`${OVERPASS_URL}?data=${encodeURIComponent(QUERY)}`);
  if (!res.ok) {
    throw new Error(`Overpass HTTP ${res.status} — keeping last-known-good snapshot.`);
  }
  const payload = (await res.json()) as { osm3s?: { timestamp_osm_base?: string }; elements?: OverpassElement[] };
  const elements = payload.elements ?? [];
  const items: BusinessListing[] = [];

  for (const el of elements) {
    if (el.type === 'relation' || !el.tags?.name || CLOSED_OSM_IDS.has(el.id)) continue;
    const lat = el.lat ?? el.center?.lat;
    const lon = el.lon ?? el.center?.lon;
    if (lat === undefined || lon === undefined) continue;
    const cls = classify(el.tags);
    if (!cls) continue;
    const street = el.tags['addr:street'];
    const num = el.tags['addr:housenumber'];
    items.push({
      osmType: el.type,
      osmId: el.id,
      name: el.tags.name,
      group: cls.group,
      categoryIt: cls.it,
      categoryEn: cls.en,
      lat,
      lon,
      address: street ? (num ? `${street} ${num}` : street) : undefined,
      openingHours: el.tags.opening_hours,
      phone: el.tags.phone ?? el.tags['contact:phone'],
      website: el.tags.website,
      checkDate: el.tags.check_date,
    });
  }

  // AD-2 last-known-good protection: never overwrite with empty/broken payload
  if (items.length < 5) {
    throw new Error(`Refusing to overwrite snapshot with only ${items.length} items.`);
  }

  const out = {
    syncedAt: payload.osm3s?.timestamp_osm_base ?? new Date().toISOString(),
    source: 'OpenStreetMap Overpass API (ODbL)',
    items,
  };
  fs.writeFileSync(OUT_FILE, `${JSON.stringify(out, null, 2)}\n`, 'utf8');
  console.log(`Synced ${items.length} Portoscuso OSM listings to ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
