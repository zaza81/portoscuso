import { describe, expect, it } from 'vitest';
import {
  buildEventIcs,
  computeFreshness,
  filterActiveEvents,
  filterPastEvents,
  localizeEvent,
  splitEventsByStatus,
  type EventRecord,
} from './freshness';

describe('freshness engine (INV-1 & INV-6)', () => {
  const sample: EventRecord[] = [
    {
      id: 'past-1',
      slug: 'evento-passato',
      title: 'Evento passato',
      dateStatus: 'confirmed',
      startDate: '2026-05-01',
      endDate: '2026-05-03',
      location: 'Piazza Santa Maria d’Itria',
      sourceEntity: 'Pro Loco Portoscuso',
      summaryIt: 'Concluso.',
    },
    {
      id: 'today-1',
      slug: 'programma-natalizio',
      title: 'Programma Natalizio',
      dateStatus: 'confirmed',
      startDate: '2026-12-08',
      endDate: '2027-01-06',
      startTime: '16:00',
      endTime: '19:30',
      location: 'Sala Corpus · Museo del Mare',
      sourceEntity: 'Pro Loco Portoscuso',
      summaryIt: 'Rassegna natalizia.',
    },
    {
      id: 'tbd-2027',
      slug: 'mare-e-miniere-2027',
      title: 'Mare e Miniere',
      dateStatus: 'tbd',
      expectedPeriodIt: 'Giugno 2027',
      startDate: '2027-06-01',
      endDate: '2027-06-30',
      location: 'Tonnara Su Pranu',
      sourceEntity: 'SardegnaTurismo',
      summaryIt: 'Rassegna ricorrente.',
    },
  ];

  it('excludes expired events strictly before referenceDate (INV-1)', () => {
    const active = filterActiveEvents(sample, '2026-12-08');
    expect(active.map((e) => e.id)).toEqual(['today-1', 'tbd-2027']);
  });

  it('keeps past events apart, latest first, without never-confirmed editions', () => {
    const older = { ...sample[0], id: 'past-0', startDate: '2026-04-01', endDate: '2026-04-01' };
    const past = filterPastEvents([older, ...sample], '2027-08-01');
    expect(past.map((e) => e.id)).toEqual(['today-1', 'past-1', 'past-0']);
  });

  it('splits confirmed events from recurring TBC editions cleanly', () => {
    const active = filterActiveEvents(sample, '2026-12-08');
    const { confirmed, recurringTbd } = splitEventsByStatus(active);
    expect(confirmed.map((e) => e.id)).toEqual(['today-1']);
    expect(recurringTbd.map((e) => e.id)).toEqual(['tbd-2027']);
  });

  it('flags overdue guides as stale and upcoming deadlines as review_due', () => {
    expect(computeFreshness('2026-12-07', '2026-12-08')).toBe('stale');
    expect(computeFreshness('2026-12-20', '2026-12-08')).toBe('review_due');
    expect(computeFreshness('2027-03-31', '2026-12-08')).toBe('fresh');
  });

  it('generates a valid RFC 5545 .ics calendar payload with Europe/Rome time', () => {
    const event = { ...sample[1], endDate: '2026-12-08', title: 'Musica, mare' };
    const ics = buildEventIcs(event, localizeEvent(event, 'it'));
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('DTSTART;TZID=Europe/Rome:20261208T160000');
    expect(ics).toContain('DTEND;TZID=Europe/Rome:20261208T193000');
    expect(ics).toContain('SUMMARY:Musica\\, mare');
  });

  it('exports multi-day events as all-day with an exclusive end date', () => {
    const ics = buildEventIcs(sample[1], localizeEvent(sample[1], 'it'));
    expect(ics).toContain('DTSTART;VALUE=DATE:20261208');
    expect(ics).toContain('DTEND;VALUE=DATE:20270107');
  });

  it('hides past appointments of a programme and exports one entry for each remaining one', () => {
    const item = { dayIt: 'g', dayEn: 'd', titleIt: 'Tombola', titleEn: 'Bingo', descriptionIt: 'x', descriptionEn: 'x' };
    const event: EventRecord = {
      ...sample[1],
      schedule: [
        { ...item, date: '2026-12-08', time: '16:00' },
        { ...item, date: '2026-12-27', time: '16:00' },
        { ...item, time: '17:00 – 19:30' },
      ],
    };
    const german = localizeEvent(event, 'de', { schedule: [{}, { title: 'Weihnachtstombola' }] }, '2026-12-23');
    expect(german.schedule.map((s) => s.title)).toEqual(['Weihnachtstombola', 'Bingo']);
    expect(german.pastSchedule.map((s) => s.date)).toEqual(['2026-12-08']);
    const ics = buildEventIcs(event, german);
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1);
    expect(ics).toContain('DTSTART;TZID=Europe/Rome:20261227T160000');
  });
});
