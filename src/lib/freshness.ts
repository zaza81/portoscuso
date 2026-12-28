import { intlTag, localizedField, type Overlay } from './localize.ts';

export type FreshnessState = 'fresh' | 'review_due' | 'stale';
export type EventDateStatus = 'confirmed' | 'tbd';

export interface EventScheduleItem {
  date?: string;                // YYYY-MM-DD for one-off appointments: hidden once past, exported to .ics
  dayIt: string;
  dayEn: string;
  time: string;
  titleIt: string;
  titleEn: string;
  descriptionIt: string;
  descriptionEn: string;
}

export interface EventAttachment {
  labelIt: string;
  labelEn: string;
  url: string;
  format: string;
  size?: string;
}

/** Short clip from the organizer, hosted on this site without its audio track (music rights). */
export interface EventVideo {
  url: string;
  poster: string;
  width: number;
  height: number;
  credit: string;
  sourceUrl: string;
}

export interface EventRecord {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  categoryIt?: string;
  categoryEn?: string;
  dateStatus?: EventDateStatus; // 'confirmed' (default) | 'tbd' (recurring multi-year event awaiting official dates)
  expectedPeriodIt?: string;    // e.g. "Maggio 2027" when dateStatus === 'tbd'
  expectedPeriodEn?: string;    // e.g. "May 2027" when dateStatus === 'tbd'
  recurringNoteIt?: string;     // e.g. "Tradizione annuale · oltre 10 edizioni"
  recurringNoteEn?: string;
  startDate: string;            // YYYY-MM-DD (used for sorting & confirmed range)
  endDate: string;              // YYYY-MM-DD (mandatory per INV-1 automatic expiration)
  startTime?: string;           // HH:mm
  endTime?: string;             // HH:mm
  timeLabel?: string;
  location: string;
  address?: string;
  lat?: number;
  lon?: number;
  imageKey?: string;
  posterKey?: string;           // Only used when poster matches the current edition (never show stale-date posters for TBC editions)
  video?: EventVideo;
  sourceEntity: string;
  organizerContact?: string;
  bookingEmail?: string;
  bookingNoteIt?: string;
  bookingNoteEn?: string;
  costIt?: string;
  costEn?: string;
  summaryIt: string;
  summaryEn?: string;
  detailsIt?: string[];
  detailsEn?: string[];
  schedule?: EventScheduleItem[];
  visitorTipsIt?: string[];
  visitorTipsEn?: string[];
  attachments?: EventAttachment[];
  externalUrl?: string;
  externalLabel?: string;
  externalLabelEn?: string;
  recurring?: boolean;
}

export function toRomeIsoDate(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const m = parts.find((p) => p.type === 'month')?.value ?? '01';
  const d = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${y}-${m}-${d}`;
}

/**
 * INV-1 — Upcoming listings:
 * Exclude any Event whose endDate is strictly earlier than referenceDate (Europe/Rome).
 * Past events are never deleted: filterPastEvents keeps their pages online.
 */
export function filterActiveEvents(
  events: EventRecord[],
  referenceDate: string = toRomeIsoDate(),
): EventRecord[] {
  return events
    .filter((ev) => Boolean(ev.endDate) && ev.endDate >= referenceDate)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

/** Events already held, latest first. Editions whose dates were never confirmed are left out. */
export function filterPastEvents(
  events: EventRecord[],
  referenceDate: string = toRomeIsoDate(),
): EventRecord[] {
  return events
    .filter((ev) => Boolean(ev.endDate) && ev.endDate < referenceDate && ev.dateStatus !== 'tbd')
    .sort((a, b) => b.endDate.localeCompare(a.endDate) || b.startDate.localeCompare(a.startDate));
}

export function splitEventsByStatus(events: EventRecord[]): {
  confirmed: EventRecord[];
  recurringTbd: EventRecord[];
} {
  const confirmed: EventRecord[] = [];
  const recurringTbd: EventRecord[] = [];
  for (const ev of events) {
    if (ev.dateStatus === 'tbd') recurringTbd.push(ev);
    else confirmed.push(ev);
  }
  return { confirmed, recurringTbd };
}

/**
 * Computes FreshnessStatus for PracticalGuide / Place pages against reviewBy (rivedere_entro).
 */
export function computeFreshness(
  reviewBy: string | undefined,
  referenceDate: string = toRomeIsoDate(),
): FreshnessState {
  if (!reviewBy) return 'fresh';
  const refMs = Date.parse(`${referenceDate}T00:00:00Z`);
  const revMs = Date.parse(`${reviewBy}T00:00:00Z`);
  if (Number.isNaN(refMs) || Number.isNaN(revMs)) return 'review_due';
  if (refMs > revMs) return 'stale';
  const daysLeft = Math.floor((revMs - refMs) / (1000 * 60 * 60 * 24));
  return daysLeft <= 30 ? 'review_due' : 'fresh';
}

export function formatDisplayDate(isoDate: string, locale: string): string {
  const dt = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(dt.getTime())) return isoDate;
  return new Intl.DateTimeFormat(intlTag(locale), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

export function formatDateRange(startDate: string, endDate: string, locale: string): string {
  const start = formatDisplayDate(startDate, locale);
  if (startDate === endDate) return start;
  return `${start} – ${formatDisplayDate(endDate, locale)}`;
}

export interface LocalizedScheduleItem {
  date?: string;
  time: string;
  day: string;
  title: string;
  description: string;
}

/** Event texts resolved for one language, so pages never branch on the locale. */
export interface LocalizedEvent {
  title: string;
  italianOnly: boolean;
  category?: string;
  expectedPeriod?: string;
  recurringNote?: string;
  bookingNote?: string;
  cost?: string;
  summary: string;
  details: string[];
  tips: string[];
  schedule: LocalizedScheduleItem[];
  /** Dated appointments already held, kept apart so lists and calendars only see the next ones. */
  pastSchedule: LocalizedScheduleItem[];
  externalLabel?: string;
}

/** Appointments still to come (same spirit as INV-1, applied inside a multi-day programme). */
export function upcomingSchedule(
  schedule: EventScheduleItem[] = [],
  referenceDate: string = toRomeIsoDate(),
): Array<{ item: EventScheduleItem; index: number }> {
  return schedule
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !item.date || item.date >= referenceDate);
}

export function localizeEvent(
  event: EventRecord,
  locale: string,
  overlay?: Overlay,
  referenceDate?: string,
): LocalizedEvent {
  const text = (base: string) => localizedField(event, base, locale, overlay);
  const list = (base: string) => localizedField<string[]>(event, base, locale, overlay) ?? [];
  const scheduleOverlay = overlay?.schedule as Array<Record<string, unknown>> | undefined;
  const upcoming = upcomingSchedule(event.schedule, referenceDate);
  const upcomingIndexes = new Set(upcoming.map(({ index }) => index));
  const past = (event.schedule ?? [])
    .map((item, index) => ({ item, index }))
    .filter(({ index }) => !upcomingIndexes.has(index));
  const localizeItem = ({ item, index }: { item: EventScheduleItem; index: number }): LocalizedScheduleItem => {
    const part = (base: string) => localizedField(item, base, locale, scheduleOverlay?.[index]) ?? '';
    return {
      date: item.date,
      time: item.time,
      day: part('day'),
      title: part('title'),
      description: part('description'),
    };
  };
  return {
    title: text('title') ?? event.title,
    italianOnly: locale !== 'it' && !event.titleEn && !overlay?.title,
    category: text('category'),
    expectedPeriod: text('expectedPeriod'),
    recurringNote: text('recurringNote'),
    bookingNote: text('bookingNote'),
    cost: text('cost'),
    summary: text('summary') ?? '',
    details: list('details'),
    tips: list('visitorTips'),
    externalLabel: text('externalLabel'),
    schedule: upcoming.map(localizeItem),
    pastSchedule: past.map(localizeItem),
  };
}

function escapeIcs(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/([,;])/g, '\\$1')
    .replace(/\r?\n/g, '\\n');
}

function compactDate(isoDate: string, plusDays = 0): string {
  const dt = new Date(`${isoDate}T00:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + plusDays);
  return dt.toISOString().slice(0, 10).replace(/-/g, '');
}

/**
 * Generates a portable RFC 5545 .ics calendar payload for confirmed events.
 * A programme with dated appointments becomes one entry per appointment instead of a
 * single block spanning weeks. All-day DTEND is exclusive, hence the extra day.
 */
export function buildEventIcs(event: EventRecord, content: LocalizedEvent): string {
  const place = escapeIcs([event.location, event.address].filter(Boolean).join(', '));
  const timed = (date: string, time: string) => `TZID=Europe/Rome:${compactDate(date)}T${time.replace(':', '')}00`;
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');
  const entry = (uid: string, when: string[], title: string, description: string) => [
    'BEGIN:VEVENT',
    `UID:${uid}@portoscuso-portal`,
    `DTSTAMP:${stamp}`,
    ...when,
    `SUMMARY:${escapeIcs(title)}`,
    `LOCATION:${place}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    'END:VEVENT',
  ];

  const dated = content.schedule.filter((s) => s.date);
  const entries = dated.length
    ? dated.flatMap((s) => {
        const [from, to] = s.time.match(/\d{2}:\d{2}/g) ?? [];
        const when = from
          ? [`DTSTART;${timed(s.date!, from)}`, ...(to ? [`DTEND;${timed(s.date!, to)}`] : [])]
          : [`DTSTART;VALUE=DATE:${compactDate(s.date!)}`];
        return entry(`${event.id}-${s.date}`, when, s.title, s.description);
      })
    : entry(
        event.id,
        event.startTime && event.startDate === event.endDate
          ? [
              `DTSTART;${timed(event.startDate, event.startTime)}`,
              ...(event.endTime ? [`DTEND;${timed(event.endDate, event.endTime)}`] : []),
            ]
          : [
              `DTSTART;VALUE=DATE:${compactDate(event.startDate)}`,
              `DTEND;VALUE=DATE:${compactDate(event.endDate, 1)}`,
            ],
        content.title,
        content.summary,
      );

  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Portoscuso Civic Portal//IT', ...entries, 'END:VCALENDAR'].join(
    '\r\n',
  );
}
