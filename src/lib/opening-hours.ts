import { intlTag } from './localize.ts';

const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const DAY_SPEC = /^(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:\s*[-,]\s*(?:Mo|Tu|We|Th|Fr|Sa|Su|PH))*/;

const WORDS: Record<string, { closed: string; holidays: string }> = {
  it: { closed: 'chiuso', holidays: 'Festivi' },
  en: { closed: 'closed', holidays: 'Public holidays' },
  de: { closed: 'geschlossen', holidays: 'Feiertage' },
  fr: { closed: 'fermé', holidays: 'Jours fériés' },
};

function dayName(code: string, locale: string): string {
  if (code === 'PH') return (WORDS[locale] ?? WORDS.en).holidays;
  // 2024-01-01 was a Monday
  const date = new Date(Date.UTC(2024, 0, 1 + DAYS.indexOf(code), 12));
  const name = new Intl.DateTimeFormat(intlTag(locale), { weekday: 'short', timeZone: 'UTC' })
    .format(date)
    .replace('.', '');
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/**
 * Renders the common subset of the OSM opening_hours syntax as readable lines
 * ("Mo-Sa 12:00-14:00; Su off" -> ["Mo–Sa 12:00–14:00", "So geschlossen"]).
 * Anything it does not recognise is returned untouched rather than guessed.
 */
export function formatOpeningHours(raw: string, locale: string): string[] {
  // A comma followed by a day starts a new rule only after a time range.
  const rules = raw
    .replace(/(\d{2}:\d{2}),\s*(?=(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)\b)/g, '$1;')
    .split(';')
    .map((r) => r.trim())
    .filter(Boolean);
  const lines: string[] = [];
  for (const rule of rules) {
    const spec = rule.match(DAY_SPEC)?.[0];
    if (!spec) return [raw];
    const rest = rule.slice(spec.length).trim();
    const days = spec
      .replace(/\s/g, '')
      .replace(/Mo|Tu|We|Th|Fr|Sa|Su|PH/g, (d) => dayName(d, locale))
      .replace(/-/g, '–')
      .replace(/,/g, ', ');
    if (/^(off|closed)$/i.test(rest)) {
      lines.push(`${days} ${(WORDS[locale] ?? WORDS.en).closed}`);
    } else if (/^\d{2}:\d{2}-\d{2}:\d{2}(\s*,\s*\d{2}:\d{2}-\d{2}:\d{2})*$/.test(rest)) {
      lines.push(`${days} ${rest.replace(/-/g, '–').replace(/\s*,\s*/g, ', ')}`);
    } else {
      return [raw];
    }
  }
  return lines;
}
