import { getCollection, type CollectionEntry } from 'astro:content';
import rawEvents from '../../data/events-sample.json';
import rawIcalEvents from '../../data/generated/events-ical.json';
import businessCorrections from '../../data/business-corrections.json';
import rawOsm from '../../data/generated/osm-businesses.json';
import rawLocalActivities from '../../data/local-activities.json';
import businessDetails from '../../data/business-details.json';
import marketStalls from '../../data/market-stalls.json';
import eventTranslations from '../../data/translations/events.json';
import businessTranslations from '../../data/translations/businesses.json';
import { LOCALES, sectionPath, t } from '../../i18n';
import { fillAnswers } from '../faq';
import { filterActiveEvents, filterPastEvents, localizeEvent, toRomeIsoDate, type EventRecord, type LocalizedEvent } from '../freshness';
import { localizedField, type Overlay } from '../localize';
import { applyCorrections, sortBusinessesImpartially, type BusinessCorrection, type BusinessListing } from '../osm';

/**
 * AD-7 — Data Loader Seam:
 * Pages consume content exclusively through these functions, never directly from raw files.
 * Merges synced Top Account iCal events (priority) with curated regional/recurring events.
 */
function getAllEvents(): EventRecord[] {
  const icalItems = (rawIcalEvents.items ?? []) as EventRecord[];
  const curatedItems = rawEvents as EventRecord[];
  const seen = new Set<string>();
  const merged: EventRecord[] = [];

  for (const ev of [...icalItems, ...curatedItems]) {
    if (seen.has(ev.slug)) continue;
    seen.add(ev.slug);
    merged.push(ev);
  }
  return merged;
}

export function getActiveEvents(referenceDate?: string): EventRecord[] {
  return filterActiveEvents(getAllEvents(), referenceDate);
}

/** Events already held: their pages stay online, marked as ended, out of the listings. */
export function getPastEvents(referenceDate?: string): EventRecord[] {
  return filterPastEvents(getAllEvents(), referenceDate);
}

const eventOverlays = eventTranslations as unknown as Record<string, Record<string, Overlay>>;
const businessOverlays = businessTranslations as unknown as Record<
  string,
  { categories: Record<string, string>; notes: Record<string, string> }
>;

export function getLocalizedEvent(event: EventRecord, locale: string): LocalizedEvent {
  return localizeEvent(event, locale, eventOverlays[locale]?.[event.id]);
}

/** Categories are translated by label (so freshly synced OSM listings are covered), notes by listing id. */
export function getLocalizedBusiness(item: BusinessListing, locale: string): { category: string; notes?: string } {
  const overlay = businessOverlays[locale];
  return {
    category: localizedField(item, 'category', locale, { category: overlay?.categories[item.categoryIt] }) ?? '',
    notes: localizedField(item, 'notes', locale, { notes: overlay?.notes[String(item.osmId)] }),
  };
}

interface MarketStalls {
  kind: 'bar' | 'fish' | 'produce' | 'meat';
  count: number;
  names: string[];
}

/** Businesses inside a market building, kept apart from the OSM file so a sync never drops them. */
export function getMarketStalls(item: BusinessListing, locale: string): string[] {
  const stalls = (marketStalls as unknown as Record<string, MarketStalls[]>)[String(item.osmId)] ?? [];
  return stalls.map(({ kind, count, names }) => {
    const label = t(locale, `market.${kind}.${count === 1 ? 'one' : 'other'}`).replace('{count}', String(count));
    return names.length ? `${label}: ${names.join(', ')}` : label;
  });
}

export function getBusinesses(): {
  syncedAt: string;
  source: string;
  items: BusinessListing[];
} {
  // OpenStreetMap wins on every fact it has; the curated file only fills the gaps.
  const details = businessDetails as unknown as Record<string, Partial<BusinessListing>>;
  const osmItems = (rawOsm.items as BusinessListing[]).map((item) => ({ ...details[String(item.osmId)], ...item }));
  const localItems = rawLocalActivities as BusinessListing[];
  // An activity added by hand keeps its own card even if OpenStreetMap later gains one with the same name.
  const nameKey = (item: BusinessListing) => item.name.trim().toLowerCase();
  const localNames = new Set(localItems.map(nameKey));
  const merged = applyCorrections(
    [...localItems, ...osmItems.filter((item) => !localNames.has(nameKey(item)))],
    businessCorrections.items as Record<string, BusinessCorrection>,
  );
  return {
    syncedAt: rawOsm.syncedAt,
    source: rawOsm.source,
    items: sortBusinessesImpartially(merged),
  };
}

const CIVIC_MARKET_ID = 2438678617;

/** Markdown of a guide with its live answers (events, businesses, waste of the day) filled in. */
export function getGuideText(entry: CollectionEntry<'guides'>, today: string = toRomeIsoDate()): string {
  const { locale } = entry.data;
  return fillAnswers(entry.body, locale, () => {
    const { items } = getBusinesses();
    const market = items.find((item) => item.osmId === CIVIC_MARKET_ID);
    return {
      today,
      events: getActiveEvents(today).map((event) => ({
        event,
        text: localizeEvent(event, locale, eventOverlays[locale]?.[event.id], today),
      })),
      businesses: items.map((item) => ({ item, category: getLocalizedBusiness(item, locale).category })),
      marketStalls: market ? getMarketStalls(market, locale) : [],
    };
  });
}

export function isBeachPlace(entry: CollectionEntry<'places'>): boolean {
  return entry.data.category === t(entry.data.locale, 'places.category.beaches');
}

export async function getPlacesByLocale(locale: string): Promise<CollectionEntry<'places'>[]> {
  const entries = await getCollection('places', ({ data }) => data.locale === locale);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getGuidesByLocale(locale: string): Promise<CollectionEntry<'guides'>[]> {
  const entries = await getCollection('guides', ({ data }) => data.locale === locale);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/**
 * Slug of the same page in every language. Italian is the pivot: every translated file
 * names the Italian slug in `translationSlug`, so a new language needs no edits elsewhere.
 */
export async function getAlternateSlugs(
  entry: CollectionEntry<'places'> | CollectionEntry<'guides'>,
): Promise<Record<string, string>> {
  const pivotOf = (e: CollectionEntry<'places'> | CollectionEntry<'guides'>) =>
    e.data.locale === 'it' ? leafSlug(e.id) : (e.data.translationSlug ?? leafSlug(e.id));
  const pivot = pivotOf(entry);
  const slugs: Record<string, string> = {};
  for (const loc of LOCALES) {
    const siblings =
      entry.collection === 'places' ? await getPlacesByLocale(loc.code) : await getGuidesByLocale(loc.code);
    const match = siblings.find((e) => pivotOf(e) === pivot);
    if (match) slugs[loc.code] = leafSlug(match.id);
  }
  return slugs;
}

/** Path of a guide in the given language, addressed by its Italian slug. */
export async function guidePath(locale: string, italianSlug: string): Promise<string> {
  const guides = await getGuidesByLocale(locale);
  const match = guides.find((e) => leafSlug(e.id) === italianSlug || e.data.translationSlug === italianSlug);
  return `${sectionPath(locale, 'info')}${match ? `${leafSlug(match.id)}/` : ''}`;
}

/** Address of a place page in any language, found by its Italian file name. */
export async function placePath(locale: string, italianSlug: string): Promise<string> {
  const match = (await getPlacesByLocale(locale)).find((e) => leafSlug(e.id) === italianSlug || e.data.translationSlug === italianSlug);
  return `${sectionPath(locale, 'guide')}${match ? `${leafSlug(match.id)}/` : ''}`;
}

export function leafSlug(entryId: string): string {
  const clean = entryId.replace(/\.md$/, '');
  const parts = clean.split('/');
  return parts[parts.length - 1];
}
