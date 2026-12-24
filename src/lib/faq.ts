import { getLocaleDef, t } from '../i18n';
import { upcomingSchedule, type EventRecord, type LocalizedEvent } from './freshness';
import { intlTag } from './localize';
import { formatOpeningHours } from './opening-hours';
import type { BusinessListing } from './osm';

/**
 * Answers that change with the day or with the directory. The guides hold a token such as
 * {{events.today}}, replaced here at every build (nightly), always with the date written in the text.
 */
export interface AnswerSource {
  today: string;
  events: Array<{ event: EventRecord; text: LocalizedEvent }>;
  businesses: Array<{ item: BusinessListing; category: string }>;
  marketStalls: string[];
}

interface Appointment {
  date: string;
  endDate: string;
  line: string;
}

const NEXT_LIMIT = 6;

const LISTS: Record<string, (item: BusinessListing, words: string) => boolean> = {
  cars: (item) => /^Noleggio (auto|con conducente)/.test(item.categoryIt),
  boats: (item) => item.group === 'sea' && !/Porticciolo|Traghetti/.test(item.categoryIt),
  fish: (item, words) => item.group === 'food' && /di pesce|pesce locale|di mare|marinara/i.test(words),
  pizza: (item) => /pizzeria/i.test(item.categoryIt),
  icecream: (item) => /gelateria/i.test(item.categoryIt),
  bars: (item) => item.group === 'bar' && !/gelateria/i.test(item.categoryIt),
  local: (item) => /Prodotti ittici|Panificio/.test(item.categoryIt),
  supermarkets: (item) => /Supermercato/.test(item.categoryIt),
  hotels: (item) => /Hotel/.test(item.categoryIt),
  bnb: (item) => item.group === 'stay' && !/Hotel/.test(item.categoryIt),
};

const EVENT_GROUPS: Record<string, (event: EventRecord) => boolean> = {
  food: (event) => /Enogastronomia|Vino|Birra/.test(event.categoryIt ?? ''),
  summer: (event) => event.startDate.slice(5) >= '06-20' && event.startDate.slice(5) <= '09-20',
};

function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday */
function weekday(isoDate: string): number {
  return (new Date(`${isoDate}T12:00:00Z`).getUTCDay() + 6) % 7;
}

function longDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(intlTag(locale), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T12:00:00Z`));
}

const eventHref = (event: EventRecord, locale: string) =>
  `/${locale}/${getLocaleDef(locale).routes.events}/${event.slug}/`;

/** The same appointment may have its own page and a line in a wider programme: true when they match. */
function sameAppointment(own: EventRecord, date: string, time: string, titleIt: string): boolean {
  const words = titleIt.toLowerCase().match(/\p{L}{5,}/gu) ?? [];
  const ownTitle = own.title.toLowerCase();
  return own.startDate === date && time.startsWith(own.startTime ?? '-') && words.some((word) => ownTitle.includes(word));
}

function collectAppointments(source: AnswerSource, locale: string) {
  const confirmed = source.events.filter(({ event }) => event.dateStatus !== 'tbd');
  const standalone = confirmed.filter(({ event }) => !event.schedule?.length).map(({ event }) => event);
  const dated: Appointment[] = [];
  const recurring: string[] = [];

  for (const { event, text } of confirmed) {
    const href = eventHref(event, locale);
    if (!event.schedule?.length) {
      const day = longDate(event.startDate, locale);
      const when = event.endDate > event.startDate ? `${day} – ${longDate(event.endDate, locale)}` : day;
      const time = [event.startTime, event.endTime].filter(Boolean).join(' – ');
      const about = [event.location, text.cost, text.bookingNote].filter(Boolean).join('. ');
      dated.push({
        date: event.startDate,
        endDate: event.endDate,
        line: `- **${[when, time].filter(Boolean).join(', ')}**: [${text.title}](${href}). ${about}.`,
      });
      continue;
    }
    upcomingSchedule(event.schedule, source.today).forEach(({ item }, index) => {
      const localized = text.schedule[index];
      if (!item.date) {
        recurring.push(`- [${localized.title}](${href}): ${localized.day}, ${item.time}. ${localized.description}`);
      } else if (!standalone.some((own) => sameAppointment(own, item.date!, item.time, item.titleIt))) {
        dated.push({
          date: item.date,
          endDate: item.date,
          line: `- **${longDate(item.date, locale)}, ${item.time}**: [${localized.title}](${href}). ${localized.description}`,
        });
      }
    });
  }
  // Keep the order stable within a day by comparing the time inside the line
  dated.sort((a, b) => a.date.localeCompare(b.date) || timeOf(a).localeCompare(timeOf(b)));
  return { dated, recurring };
}

const timeOf = (appointment: Appointment) => appointment.line.match(/\d{2}:\d{2}/)?.[0] ?? '';

export function resolveAnswer(token: string, locale: string, source: AnswerSource): string | undefined {
  const say = (key: string, values: Record<string, string> = {}) =>
    Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, value), t(locale, key));
  const { today } = source;
  const [kind, name] = token.split(/[.:]/);

  if (token === 'waste.today') {
    const items = t(locale, 'faq.waste.days').split('\n')[weekday(today)];
    return say('faq.waste.today', { date: longDate(today, locale), items });
  }
  if (token === 'market') return source.marketStalls.map((stall) => `- ${stall}`).join('\n');

  if (kind === 'list' && LISTS[name]) {
    return source.businesses
      .filter(({ item }) => LISTS[name](item, `${item.categoryIt} ${item.notesIt ?? ''}`))
      .map(({ item, category }) => {
        const address = item.address?.replace(/,? ?Portoscuso$/, '');
        const hours = name === 'supermarkets' && item.openingHours && formatOpeningHours(item.openingHours, locale).join('; ');
        const facts = [address, hours, item.phone && `\`${item.phone}\``].filter(Boolean).join(', ');
        return `- **${item.name}** (${category})${facts && `: ${facts}`}`;
      })
      .join('\n');
  }

  if (kind === 'event') {
    // Matched without the year, so the next edition is picked up by itself
    const match = source.events.find(({ event }) => event.id.startsWith(name));
    if (!match) return say('faq.event.none');
    const { event, text } = match;
    if (event.dateStatus === 'tbd') return say('faq.event.tbd', { period: text.expectedPeriod ?? '' });
    const end = event.endDate > event.startDate ? ` – ${longDate(event.endDate, locale)}` : '';
    return `**${longDate(event.startDate, locale)}${end}${event.startTime ? `, ${event.startTime}` : ''}**.`;
  }

  if (kind !== 'events') return undefined;

  if (EVENT_GROUPS[name]) {
    const lines = source.events
      .filter(({ event }) => EVENT_GROUPS[name](event))
      .map(({ event, text }) => {
        const period =
          event.dateStatus === 'tbd'
            ? text.expectedPeriod
            : [...new Set([event.startDate, event.endDate])].map((date) => longDate(date, locale)).join(' – ');
        return `- [${text.title}](${eventHref(event, locale)}): ${period}`;
      });
    return lines.length
      ? [say('faq.period.some'), lines.join('\n'), say('faq.period.note')].join('\n\n')
      : say('faq.period.none');
  }

  const { dated, recurring } = collectAppointments(source, locale);
  const date = longDate(today, locale);
  const repeats = recurring.length ? [say('faq.recurring'), recurring.join('\n')] : [];
  const lines = (items: Appointment[]) => items.map((item) => item.line).join('\n');
  const between = (from: string, to: string) => dated.filter((item) => item.date <= to && item.endDate >= from);
  const nextAfter = (day: string) => {
    const next = dated.find((item) => item.date > day);
    return next ? [say('faq.next.one'), next.line] : [];
  };

  if (name === 'today') {
    const found = between(today, today);
    return (
      found.length
        ? [say('faq.today.some', { date }), lines(found), ...repeats]
        : [say('faq.today.none', { date }), ...nextAfter(today), ...repeats]
    ).join('\n\n');
  }
  if (name === 'weekend') {
    const sunday = addDays(today, 6 - weekday(today));
    const saturday = weekday(today) === 6 ? sunday : addDays(sunday, -1);
    const days = [...new Set([saturday, sunday])].map((day) => longDate(day, locale)).join(' – ');
    const found = between(saturday, sunday);
    return (
      found.length
        ? [say('faq.weekend.some', { date: days }), lines(found), ...repeats]
        : [say('faq.weekend.none', { date: days }), ...nextAfter(sunday), ...repeats]
    ).join('\n\n');
  }
  if (name === 'next') {
    const found = dated.slice(0, NEXT_LIMIT);
    return (found.length ? [say('faq.next.some', { date }), lines(found)] : [say('faq.next.none', { date })]).join('\n\n');
  }
  if (name === 'christmas') {
    const festive = dated.filter((item) => item.date.slice(5) >= '12-08' || item.date.slice(5) <= '01-10');
    return festive.length
      ? [say('faq.christmas.some', { date }), lines(festive), ...repeats].join('\n\n')
      : say('faq.christmas.none');
  }
  return undefined;
}

/** Replaces every {{token}} of a guide. An unknown token stops the build instead of reaching the page. */
export function fillAnswers(markdown: string, locale: string, source: () => AnswerSource): string {
  if (!markdown.includes('{{')) return markdown;
  const data = source();
  return markdown.replace(/\{\{([^}]+)\}\}/g, (_, token: string) => {
    const answer = resolveAnswer(token.trim(), locale, data);
    if (!answer) throw new Error(`Guide answer without data: {{${token}}} (${locale})`);
    return answer;
  });
}
