import type { EventRecord } from './freshness';

/** Links between pages: every page is reached from others, not only from its listing. */

interface Point {
  lat?: number;
  lon?: number;
}

/** The items after this one, starting again from the first: so each item is linked by as many others. */
export function nextInRing<T>(items: T[], index: number, count: number): T[] {
  const others = [...items.slice(index + 1), ...items.slice(0, Math.max(index, 0))];
  return others.slice(0, count);
}

/** The closest items, straight-line distance. Items (or an origin) without coordinates are left out. */
export function nearest<T>(items: T[], origin: Point, pointOf: (item: T) => Point, count: number): T[] {
  const { lat, lon } = origin;
  if (lat === undefined || lon === undefined) return [];
  const scale = Math.cos((lat * Math.PI) / 180);
  return items
    .flatMap((item) => {
      const point = pointOf(item);
      return point.lat === undefined || point.lon === undefined
        ? []
        : [{ item, distance: Math.hypot(point.lat - lat, (point.lon - lon) * scale) }];
    })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, count)
    .map(({ item }) => item);
}

const organizerOf = (event: EventRecord) => event.sourceEntity.split(' · ')[0];

/** True when `event` is one of the appointments of a longer programme by the same organizer. */
export function isPartOf(event: EventRecord, programme: EventRecord): boolean {
  return (
    event.slug !== programme.slug &&
    event.dateStatus !== 'tbd' &&
    programme.dateStatus !== 'tbd' &&
    programme.startDate < programme.endDate &&
    event.startDate >= programme.startDate &&
    event.endDate <= programme.endDate &&
    organizerOf(event) === organizerOf(programme)
  );
}

/** Next events to suggest: the programme this one belongs to, then those that follow in the calendar. */
export function relatedEvents(event: EventRecord, active: EventRecord[], count: number): EventRecord[] {
  const programme = active.filter((other) => isPartOf(event, other));
  const position = active.findIndex((other) => other.slug === event.slug);
  const following = nextInRing(active, position, active.length).filter(
    (other) => !programme.includes(other) && !isPartOf(other, event),
  );
  return [...programme, ...following].slice(0, count);
}
