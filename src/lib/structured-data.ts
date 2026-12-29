import type { EventRecord } from './freshness';
import type { BusinessListing } from './osm';

/** schema.org JSON-LD. Only facts shown on the page go in: no ratings, prices or dates we do not have. */
export type JsonLd = Record<string, unknown>;

const TOWN = {
  '@type': 'PostalAddress',
  addressLocality: 'Portoscuso',
  postalCode: '09010',
  addressRegion: 'SU',
  addressCountry: 'IT',
};

const geo = (lat?: number, lon?: number) =>
  lat === undefined || lon === undefined ? undefined : { '@type': 'GeoCoordinates', latitude: lat, longitude: lon };

const streetOf = (address?: string) => address?.replace(/,?\s*09010 Portoscuso.*$/, '') || undefined;

/** Central European offset on that day, e.g. +01:00 in winter and +02:00 in summer. */
export function romeOffset(date: string): string {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Rome', timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${date}T12:00:00Z`))
    .find((part) => part.type === 'timeZoneName')?.value;
  return name?.replace('GMT', '') || '+01:00';
}

export function websiteJsonLd(args: { name: string; description: string; locale: string; url?: string; image?: string }): JsonLd[] {
  return [
    { '@type': 'WebSite', name: 'Portoscuso', alternateName: args.name, description: args.description, inLanguage: args.locale, url: args.url },
    {
      '@type': 'TouristDestination',
      name: 'Portoscuso',
      description: args.description,
      url: args.url,
      // Same town in the sources search engines already know
      sameAs: ['https://en.wikipedia.org/wiki/Portoscuso', 'https://www.italia.it/it/sardegna/portoscuso'],
      image: args.image,
      geo: geo(39.2043, 8.3796),
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Sardegna' },
    },
  ];
}

/** Official pages of the organizers, checked by hand. Without an entry the address is left out. */
const ORGANIZER_URLS: Record<string, string> = {
  'Pro Loco Portoscuso': 'https://www.facebook.com/prolocoportoscuso',
  'Comune di Portoscuso': 'https://www.comune.portoscuso.ci.it',
};
/** Named in the events as a source of information, not as an organizer. */
const NOT_ORGANIZERS = new Set(['SardegnaTurismo']);

const organizersOf = (sourceEntity: string) =>
  sourceEntity
    .split(' · ')
    .map((name) => ({ Comune: 'Comune di Portoscuso', 'Pro Loco': 'Pro Loco Portoscuso' })[name] ?? name)
    .filter((name) => !NOT_ORGANIZERS.has(name))
    .map((name) => ({ '@type': 'Organization', name, url: ORGANIZER_URLS[name] }));

/** Only when the event plainly says that entry is free: any other cost is not a price we know. */
const hasFreeEntry = (cost?: string) =>
  /^(Ingresso|Accesso)( e (spettacoli|concerti))? (liber|gratuit)[oi](?! o )/.test(cost ?? '');

/** Events without official dates return null: a guessed startDate would mislead searchers. */
export function eventJsonLd(
  event: EventRecord,
  text: { title: string; summary: string },
  urls: { url?: string; image?: string },
): JsonLd | null {
  if (event.dateStatus === 'tbd') return null;
  const singleDay = event.startDate === event.endDate;
  const at = (date: string, time?: string) => (singleDay && time ? `${date}T${time}:00${romeOffset(date)}` : date);
  return {
    '@type': 'Event',
    name: text.title,
    description: text.summary,
    startDate: at(event.startDate, event.startTime),
    endDate: at(event.endDate, event.endTime),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.location,
      address: { ...TOWN, streetAddress: streetOf(event.address) },
      geo: geo(event.lat, event.lon),
    },
    organizer: organizersOf(event.sourceEntity),
    ...(hasFreeEntry(event.costIt)
      ? {
          isAccessibleForFree: true,
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            url: urls.url,
          },
        }
      : {}),
    ...urls,
  };
}

const PLACE_TYPES: Record<string, string> = {
  'spiagge-e-itinerari': 'Beach',
  'la-caletta': 'Beach',
  'is-canneddas': 'Beach',
  'sa-punta-de-saliga': 'Beach',
  'chiesa-santa-maria-ditria': 'CatholicChurch',
  'chiesa-sant-antonio-su-pranu': 'CatholicChurch',
};

export function placeJsonLd(
  place: { title: string; summary: string; address?: string; lat?: number; lon?: number },
  italianSlug: string,
  urls: { url?: string; image?: string },
): JsonLd {
  const specific = PLACE_TYPES[italianSlug];
  return {
    '@type': specific ? ['TouristAttraction', specific] : 'TouristAttraction',
    name: place.title,
    description: place.summary,
    address: { ...TOWN, streetAddress: streetOf(place.address) },
    geo: geo(place.lat, place.lon),
    ...urls,
  };
}

export function guideJsonLd(
  guide: { title: string; summary: string; updatedAt: string; sourceEntity: string },
  locale: string,
  urls: { url?: string; image?: string },
): JsonLd {
  return {
    '@type': 'Article',
    headline: guide.title,
    description: guide.summary,
    dateModified: guide.updatedAt,
    inLanguage: locale,
    author: { '@type': 'Organization', name: 'Portoscuso' },
    ...urls,
  };
}

/** Questions and answers of a guide written as "### Question?" followed by the answer, grouped under "## Topic". */
export function faqJsonLd(markdown: string, locale: string, url?: string): JsonLd {
  const plain = (text: string) =>
    text
      .replace(/([.:»”]) \[[^\]]+\]\([^)]*\)\.?\s*$/, '$1') // the closing "read more" link means nothing without its address
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\*\*|`/g, '')
      .replace(/^- (.*?)[.;]?$/gm, '$1;')
      .replace(/;(\n\n|\s*$)/g, '.$1')
      .replace(/\s+/g, ' ')
      .trim();
  return {
    '@type': 'FAQPage',
    inLanguage: locale,
    url,
    mainEntity: markdown
      .replace(/^## .*$/gm, '')
      .split(/^### /m)
      .slice(1)
      .map((block) => {
        const [question, ...answer] = block.split('\n');
        return {
          '@type': 'Question',
          name: plain(question),
          acceptedAnswer: { '@type': 'Answer', text: plain(answer.join('\n')) },
        };
      }),
  };
}

const TYPE_BY_CATEGORY: Array<[RegExp, string]> = [
  [/Traghetti/, 'BoatTerminal'],
  [/Porticciolo/, 'Place'],
  [/Biblioteca/, 'Library'],
  [/Informazioni turistiche/, 'TouristInformationCenter'],
  [/Supermercato/, 'GroceryStore'],
  [/Bancomat/, 'AutomatedTeller'],
  [/Stazione di servizio/, 'GasStation'],
  [/Parafarmacia/, 'HealthAndBeautyBusiness'],
  [/Gelateria/, 'IceCreamShop'],
  [/Noleggio auto/, 'AutoRental'],
];
const TYPE_BY_GROUP: Record<BusinessListing['group'], string> = {
  bar: 'BarOrPub',
  food: 'Restaurant',
  stay: 'LodgingBusiness',
  sea: 'LocalBusiness',
  shop: 'LocalBusiness',
};
const PLACES_WITHOUT_BUSINESS_FIELDS = new Set(['BoatTerminal', 'Place']);

export function businessJsonLd(item: BusinessListing, description?: string): JsonLd {
  const type = TYPE_BY_CATEGORY.find(([pattern]) => pattern.test(item.categoryIt))?.[1] ?? TYPE_BY_GROUP[item.group];
  // schema.org only knows the plain "Mo-Su 08:00-20:30" form of OpenStreetMap hours
  const plainHours = item.openingHours && /^[A-Z][a-z](-[A-Z][a-z])? \d\d:\d\d-\d\d:\d\d$/.test(item.openingHours);
  return {
    '@type': type,
    name: item.name,
    description,
    address: { ...TOWN, streetAddress: item.address },
    geo: geo(item.lat, item.lon),
    telephone: item.phone,
    url: item.website,
    ...(plainHours && !PLACES_WITHOUT_BUSINESS_FIELDS.has(type) ? { openingHours: item.openingHours } : {}),
  };
}

export function itemListJsonLd(name: string, items: JsonLd[]): JsonLd {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
  };
}

/** Breadcrumbs need absolute addresses, so they exist only once the public site URL is set. */
export function breadcrumbJsonLd(crumbs: Array<{ name: string; url?: string }>): JsonLd | null {
  if (crumbs.length < 2 || crumbs.some((c) => !c.url)) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
  };
}

/** Escapes "<" so that no text can close the script tag. */
export function serializeJsonLd(nodes: Array<JsonLd | null | undefined>): string | null {
  const graph = nodes.filter(Boolean);
  return graph.length ? JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') : null;
}
