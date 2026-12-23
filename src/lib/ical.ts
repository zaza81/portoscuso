import type { EventRecord } from './freshness';

interface RawVEvent {
  uid?: string;
  summary?: string;
  dtstart?: string;
  dtend?: string;
  location?: string;
  description?: string;
  url?: string;
}

/**
 * Unfolds RFC 5545 folded lines (CRLF/LF followed by single space or tab).
 */
export function unfoldIcalLines(icsText: string): string[] {
  const normalized = icsText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const rawLines = normalized.split('\n');
  const unfolded: string[] = [];
  for (const line of rawLines) {
    if ((line.startsWith(' ') || line.startsWith('\t')) && unfolded.length > 0) {
      unfolded[unfolded.length - 1] += line.slice(1);
    } else {
      unfolded.push(line);
    }
  }
  return unfolded;
}

function unescapeIcalText(value: string): string {
  return value
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\')
    .trim();
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

/**
 * Parses DTSTART/DTEND into ISO date (YYYY-MM-DD) and optional Europe/Rome HH:mm time.
 * For VALUE=DATE exclusive DTEND (RFC 5545 all-day convention), subtracts 1 day.
 */
function parseIcalDateTime(
  rawValue: string,
  isEndDate: boolean,
): { date: string; time?: string; allDay: boolean } | null {
  const val = rawValue.trim();

  // All-day YYYYMMDD
  const dateOnly = val.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (dateOnly) {
    const [, y, m, d] = dateOnly;
    const dt = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
    if (isEndDate) {
      dt.setUTCDate(dt.getUTCDate() - 1);
    }
    const iso = dt.toISOString().slice(0, 10);
    return { date: iso, allDay: true };
  }

  // Date-time YYYYMMDDTHHMMSS[Z]
  const dtMatch = val.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/);
  if (dtMatch) {
    const [, y, m, d, hh, mm, ss, z] = dtMatch;
    if (z === 'Z') {
      const utc = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), Number(ss)));
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Rome',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(utc);
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00';
      return {
        date: `${get('year')}-${get('month')}-${get('day')}`,
        time: `${get('hour')}:${get('minute')}`,
        allDay: false,
      };
    }
    return {
      date: `${y}-${m}-${d}`,
      time: `${hh}:${mm}`,
      allDay: false,
    };
  }

  return null;
}

/**
 * Extracts optional structured lines from a Google Calendar description
 * (e.g. "Categoria: Musica", "Costo: Ingresso libero", "Link: https://...")
 * so non-technical Pro Loco / Comune volunteers can enrich events effortlessly.
 */
function parseStructuredDescription(rawDesc: string): {
  summaryIt: string;
  detailsIt: string[];
  categoryIt?: string;
  costIt?: string;
  externalUrl?: string;
} {
  const lines = rawDesc
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  let categoryIt: string | undefined;
  let costIt: string | undefined;
  let externalUrl: string | undefined;
  const narrative: string[] = [];

  for (const line of lines) {
    const cat = line.match(/^categoria\s*:\s*(.+)$/i);
    if (cat) {
      categoryIt = cat[1].trim();
      continue;
    }
    const cost = line.match(/^(?:costo|ingresso|accesso)\s*:\s*(.+)$/i);
    if (cost) {
      costIt = cost[1].trim();
      continue;
    }
    const link = line.match(/^(?:link|url|sito)\s*:\s*(https?:\/\/\S+)$/i);
    if (link) {
      externalUrl = link[1].trim();
      continue;
    }
    narrative.push(line);
  }

  const summaryIt = narrative[0] ?? 'Evento pubblicato dal calendario ufficiale dell’ente.';
  const detailsIt = narrative.length > 1 ? narrative.slice(1) : [];
  return { summaryIt, detailsIt, categoryIt, costIt, externalUrl };
}

/**
 * Parses an RFC 5545 iCal feed into normalized EventRecord entries attributed to sourceEntity.
 * Events without a valid start/end date or title are skipped safely.
 */
export function parseIcalFeed(
  icsText: string,
  sourceEntity: string,
  organizerContact?: string,
): EventRecord[] {
  const lines = unfoldIcalLines(icsText);
  const rawEvents: RawVEvent[] = [];
  let current: RawVEvent | null = null;

  for (const line of lines) {
    if (line === 'BEGIN:VEVENT') {
      current = {};
      continue;
    }
    if (line === 'END:VEVENT') {
      if (current) rawEvents.push(current);
      current = null;
      continue;
    }
    if (!current) continue;

    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const keyPart = line.slice(0, colonIdx).toUpperCase();
    const propName = keyPart.split(';')[0];
    const value = line.slice(colonIdx + 1);

    if (propName === 'UID') current.uid = value.trim();
    else if (propName === 'SUMMARY') current.summary = unescapeIcalText(value);
    else if (propName === 'DTSTART') current.dtstart = value.trim();
    else if (propName === 'DTEND') current.dtend = value.trim();
    else if (propName === 'LOCATION') current.location = unescapeIcalText(value);
    else if (propName === 'DESCRIPTION') current.description = unescapeIcalText(value);
    else if (propName === 'URL') current.url = value.trim();
  }

  const events: EventRecord[] = [];
  for (const raw of rawEvents) {
    if (!raw.summary || !raw.dtstart) continue;
    const start = parseIcalDateTime(raw.dtstart, false);
    if (!start) continue;

    // Mandatory endDate per INV-1: if DTEND is omitted in iCal, default to same day (start.date)
    const end = raw.dtend ? parseIcalDateTime(raw.dtend, true) : { date: start.date, time: undefined, allDay: start.allDay };
    if (!end || end.date < start.date) continue;

    const descParsed = parseStructuredDescription(raw.description ?? '');
    const idBase = raw.uid ? slugify(raw.uid) : `${slugify(raw.summary)}-${start.date}`;
    const slug = `${slugify(raw.summary)}-${start.date}`;

    events.push({
      id: `ical-${idBase}`,
      slug,
      title: raw.summary,
      categoryIt: descParsed.categoryIt ?? 'Evento locale',
      categoryEn: 'Local Event',
      startDate: start.date,
      endDate: end.date,
      startTime: start.time,
      endTime: end.time,
      location: raw.location || 'Portoscuso',
      sourceEntity,
      organizerContact,
      costIt: descParsed.costIt,
      summaryIt: descParsed.summaryIt,
      detailsIt: descParsed.detailsIt.length > 0 ? descParsed.detailsIt : undefined,
      externalUrl: raw.url ?? descParsed.externalUrl,
    });
  }

  return events;
}
