import type { APIRoute } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { LOCALES, switchLocalePath, t, type SectionKey } from '../i18n';
import {
  getActiveEvents,
  getAlternateSlugs,
  getBusinesses,
  getGuideText,
  getGuidesByLocale,
  getLocalizedBusiness,
  getLocalizedEvent,
  getMarketStalls,
  getPlacesByLocale,
} from '../lib/content';
import { formatOpeningHours } from '../lib/opening-hours';
import { googleMapsDirectionsUrl } from '../lib/osm';

/**
 * Data the WhatsApp bot (whatsapp-bot/) answers from, rebuilt with the site every night.
 * Texts are Italian, the bot translates them; titles and links exist in every language.
 */
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('http://localhost:4321');
  const absolute = (path: string) => new URL(path, origin).href;

  const events = getActiveEvents().map((event) => {
    const it = getLocalizedEvent(event, 'it');
    const tbd = event.dateStatus === 'tbd';
    return {
      titles: Object.fromEntries(LOCALES.map(({ code }) => [code, getLocalizedEvent(event, code).title])),
      links: Object.fromEntries(
        LOCALES.map(({ code }) => [code, absolute(switchLocalePath(code, 'events', event.slug))]),
      ),
      category: it.category,
      // Without official dates, startDate and endDate only sort the page: never hand them out as real
      dates: tbd
        ? { official: false, expectedPeriod: it.expectedPeriod }
        : {
            official: true,
            from: event.startDate,
            to: event.endDate,
            startTime: event.startTime,
            endTime: event.endTime,
            timeLabel: event.timeLabel,
          },
      expiresOn: event.endDate,
      place: [event.location, event.address].filter(Boolean).join(', '),
      cost: it.cost,
      summary: it.summary,
      details: it.details,
      schedule: it.schedule,
      tips: it.tips,
      booking: [it.bookingNote, event.bookingEmail].filter(Boolean).join(' '),
      contact: event.organizerContact,
      source: event.sourceEntity,
      externalUrl: event.externalUrl,
    };
  });

  /** Whole page text, so the bot can answer whatever the page answers. */
  const page = async (entry: CollectionEntry<'guides'> | CollectionEntry<'places'>) => ({
    title: entry.data.title,
    category: entry.data.category,
    summary: entry.data.summary,
    text: entry.collection === 'guides' ? getGuideText(entry) : entry.body,
    address: entry.data.address,
    updatedAt: entry.data.updatedAt,
    reviewBy: entry.data.reviewBy,
    officialUrl: entry.data.officialUrl,
    links: Object.fromEntries(
      Object.entries(await getAlternateSlugs(entry)).map(([code, slug]) => [
        code,
        absolute(switchLocalePath(code, entry.collection === 'guides' ? 'info' : 'guide', slug)),
      ]),
    ),
  });
  const guides = await Promise.all((await getGuidesByLocale('it')).map(page));
  const places = await Promise.all((await getPlacesByLocale('it')).map(page));

  const businesses = getBusinesses().items.map((item) => {
    const { category, notes } = getLocalizedBusiness(item, 'it');
    return {
      name: item.name,
      section: t('it', `activities.section.${item.group}`),
      category,
      address: item.address,
      phone: item.phone,
      website: item.website,
      openingHours: item.openingHours && formatOpeningHours(item.openingHours, 'it'),
      notes,
      stalls: getMarketStalls(item, 'it'),
      map: googleMapsDirectionsUrl(item),
    };
  });

  const sections: Array<SectionKey | 'home'> = ['home', 'events', 'activities', 'guide', 'info', 'about', 'submitEvent'];
  const portal = {
    links: Object.fromEntries(
      sections.map((section) => [
        section,
        Object.fromEntries(LOCALES.map(({ code }) => [code, absolute(switchLocalePath(code, section))])),
      ]),
    ),
    about: [
      'about.intro',
      'about.ads.body',
      'about.pwa.body',
      'about.privacy.analytics.body',
      'about.licenses.body',
      'about.contact.body',
    ].map((key) => t('it', key)),
  };

  const data = { generatedAt: new Date().toISOString(), portal, events, guides, places, businesses };
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
