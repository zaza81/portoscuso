import { describe, expect, it } from 'vitest';
import type { EventRecord } from './freshness';
import { isPartOf, nearest, nextInRing, relatedEvents } from './related';

const event = (slug: string, startDate: string, endDate = startDate, more: Partial<EventRecord> = {}): EventRecord => ({
  id: slug, slug, title: slug, startDate, endDate, location: 'Portoscuso', sourceEntity: 'Comune · Pro Loco', summaryIt: slug, ...more,
});

const programme = event('natale', '2026-12-15', '2027-01-09');
const concert = event('concerto', '2026-12-27');
const spring = event('primavera', '2027-04-01');
const summer = event('estate', '2027-07-01', '2027-08-31', { dateStatus: 'tbd' });

describe('related pages', () => {
  it('starts again from the first item after the last', () => {
    expect(nextInRing(['a', 'b', 'c', 'd'], 2, 2)).toEqual(['d', 'a']);
    expect(nextInRing(['a', 'b', 'c'], -1, 2)).toEqual(['a', 'b']);
  });

  it('sorts by distance and skips what has no position', () => {
    const items = [{ id: 'far', lat: 40, lon: 9 }, { id: 'none' }, { id: 'near', lat: 39.21, lon: 8.38 }];
    expect(nearest(items, { lat: 39.2, lon: 8.38 }, (item) => item, 5).map(({ id }) => id)).toEqual(['near', 'far']);
    expect(nearest(items, {}, (item) => item, 5)).toEqual([]);
  });

  it('recognizes the appointments of a programme, never those with a guessed date', () => {
    expect(isPartOf(concert, programme)).toBe(true);
    expect(isPartOf(programme, concert)).toBe(false);
    expect(isPartOf(event('agosto', '2027-08-01'), summer)).toBe(false);
    expect(isPartOf(event('altro', '2026-12-27', '2026-12-27', { sourceEntity: 'Altri' }), programme)).toBe(false);
  });

  it('suggests the programme first and leaves its own appointments out', () => {
    const active = [programme, spring, summer];
    expect(relatedEvents(concert, active, 3).map(({ slug }) => slug)).toEqual(['natale', 'primavera', 'estate']);
    expect(relatedEvents(programme, [programme, concert, spring], 3).map(({ slug }) => slug)).toEqual(['primavera']);
  });
});
