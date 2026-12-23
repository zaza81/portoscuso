import type { Business, Language, PortalData, PortalEvent, PortalPage } from './data.ts';

export type Item =
  | { id: string; kind: 'event'; value: PortalEvent }
  | { id: string; kind: 'guide' | 'place'; value: PortalPage }
  | { id: string; kind: 'business'; value: Business };

const OSM = 'Business data © OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright)';

const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();
const words = (text: string) => fold(text).match(/[\p{L}\p{N}]+/gu) ?? [];
/** Drops the ending, so "spiaggia" finds "spiagge" and "ferry" finds "ferries". */
const stem = (word: string) => {
  const short = word.replace(/s$/, '').replace(/[aeiouyh]+$/, '');
  return short.length >= 3 ? short : word;
};
const pageId = (kind: string, links: PortalEvent['links']) => `${kind}:${links.it?.split('/').filter(Boolean).pop()}`;

export function items(data: PortalData): Item[] {
  const seen = new Map<string, number>();
  const unique = (id: string) => {
    const count = (seen.get(id) ?? 0) + 1;
    seen.set(id, count);
    return count === 1 ? id : `${id}-${count}`;
  };
  return [
    ...data.events.map((value) => ({ id: unique(pageId('event', value.links)), kind: 'event' as const, value })),
    ...data.guides.map((value) => ({ id: unique(pageId('guide', value.links)), kind: 'guide' as const, value })),
    ...data.places.map((value) => ({ id: unique(pageId('place', value.links)), kind: 'place' as const, value })),
    ...data.businesses.map((value) => ({
      id: unique(`business:${words(value.name).join('-')}`),
      kind: 'business' as const,
      value,
    })),
  ];
}

const localized = (texts: PortalEvent['links'] | undefined, language: Language) =>
  texts?.[language] ?? texts?.en ?? texts?.it ?? '';

export function titleOf(item: Item, language: Language): string {
  if (item.kind === 'event') return localized(item.value.titles, language);
  return item.kind === 'business' ? item.value.name : item.value.title;
}

/** Businesses have no page of their own: their source page is the directory. */
export function urlOf(item: Item, data: PortalData, language: Language): string {
  return localized(item.kind === 'business' ? data.portal.links.activities : item.value.links, language);
}

function headline(item: Item): string {
  // Page addresses carry the name of the topic in every language, which makes "ferries" or "Strand" work
  if (item.kind === 'event') return [...Object.values(item.value.titles), item.value.category].join(' ');
  if (item.kind === 'business') return [item.value.name, item.value.category].join(' ');
  return [item.value.title, item.value.category, ...Object.values(item.value.links).map((l) => l?.split('/').at(-2))].join(' ');
}

export function search(data: PortalData, query: string, limit = 10): Item[] {
  const stems = [...new Set(words(query).filter((w) => w.length > 2).map(stem))];
  const matches = (haystack: string[], needle: string) => haystack.some((word) => word.startsWith(needle));
  return items(data)
    .map((item) => {
      const head = words(headline(item));
      const body = words(JSON.stringify(item.value));
      const score = stems.reduce((sum, s) => sum + (matches(head, s) ? 4 : matches(body, s) ? 1 : 0), 0);
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}

const MONTHS = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

/** First day of the first month named in "Luglio – Agosto 2027"; undefined when the text names none. */
export function expectedStart(period = ''): string | undefined {
  const text = fold(period);
  const year = text.match(/\b20\d\d\b/)?.[0];
  const month = MONTHS.map((name, i) => ({ i, at: text.indexOf(name) }))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at)[0];
  return year && month ? `${year}-${String(month.i + 1).padStart(2, '0')}-01` : undefined;
}

export function eventsBetween(data: PortalData, from: string, to?: string): Item[] {
  return items(data).filter((item) => {
    if (item.kind !== 'event') return false;
    const { dates, expiresOn } = item.value;
    const start = dates.official ? dates.from : expectedStart(dates.expectedPeriod);
    return (dates.to ?? expiresOn) >= from && (!to || !start || start <= to);
  });
}

export const BUSINESS_TYPES = ['restaurants', 'bars', 'accommodation', 'sea', 'shops_services'] as const;
export type BusinessType = (typeof BUSINESS_TYPES)[number];
/** Tested on "section | category", both Italian (src/i18n/it.json, activities.section.*). */
const TYPE_PATTERNS: Record<BusinessType, RegExp> = {
  restaurants: /^ristoranti|\| .*(ristorante|pizzeria)/i,
  bars: /^bar &|\| .*\b(bar\b|caff|gelateria|pub\b)/i,
  accommodation: /^ospitalit|\| .*(hotel|breakfast)/i,
  sea: /^cosa fare in mare/i,
  shops_services: /^negozi/i,
};

export function businessesOf(data: PortalData, type?: BusinessType): Item[] {
  return items(data).filter(
    (item) =>
      item.kind === 'business' && (!type || TYPE_PATTERNS[type].test(`${item.value.section} | ${item.value.category}`)),
  );
}

export function businessFields({ section, category, address, phone, website, openingHours, notes, stalls, map }: Business) {
  return { section, category, address, phone, website, openingHours, notes, stalls: stalls?.length ? stalls : undefined, map };
}

/** "expiresOn" is only a sorting aid of the site and never leaves the server. */
export function eventDates({ dates }: PortalEvent) {
  return dates.official
    ? dates
    : { official: false, expectedPeriod: dates.expectedPeriod, note: 'Dates not published yet, still to be confirmed.' };
}

function pageText(page: PortalPage, today: string): string {
  return [
    page.reviewBy && page.reviewBy < today
      ? `Warning: this page was due for review by ${page.reviewBy} and may be out of date.`
      : '',
    page.summary,
    page.address && `Address: ${page.address}`,
    page.text,
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function document(item: Item, data: PortalData, language: Language, today: string) {
  let text: string;
  let metadata: Record<string, string> = { kind: item.kind, language_of_text: 'it' };
  if (item.kind === 'event') {
    const { titles, links, expiresOn, dates, source, ...rest } = item.value;
    text = JSON.stringify({ dates: eventDates(item.value), ...rest }, null, 1);
    if (source) metadata.source = source;
  } else if (item.kind === 'business') {
    text = JSON.stringify(businessFields(item.value), null, 1);
    metadata.license = OSM;
  } else {
    text = pageText(item.value, today);
    const { updatedAt, reviewBy, officialUrl } = item.value;
    metadata = { ...metadata, ...(updatedAt && { updatedAt }), ...(reviewBy && { reviewBy }), ...(officialUrl && { officialUrl }) };
  }
  return { id: item.id, title: titleOf(item, language), text, url: urlOf(item, data, language), metadata };
}

export { OSM };
