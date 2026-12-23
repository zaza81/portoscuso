import { describe, expect, it } from 'vitest';
import { parseIcalFeed } from './ical';
import { filterActiveEvents } from './freshness';

const SAMPLE_ICS = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Google Inc//Google Calendar 70.9054//EN',
  'BEGIN:VEVENT',
  'UID:sagra-tonno-2027@prolocoportoscuso.it',
  'DTSTART;TZID=Europe/Rome:20270619T193000',
  'DTEND;TZID=Europe/Rome:20270619T233000',
  'SUMMARY:Sagra del Tonno di Portoscuso',
  'LOCATION:Piazza Santa Maria d\\,Itria\\, Portoscuso',
  'DESCRIPTION:Serata dedicata al tonno rosso di corsa.\\nDegustazioni e musica dal',
  '  vivo sul mare.\\nCategoria: Enogastronomia\\nCosto: Degustazione in loco\\nLink: https://www.sardegnaturismo.it',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:mercato-estivo-2027@comune.portoscuso.ci.it',
  'DTSTART;VALUE=DATE:20270701',
  'DTEND;VALUE=DATE:20270703',
  'SUMMARY:Rassegna Artigianato Estivo',
  'LOCATION:Lungomare Cristoforo Colombo',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:old-event-2024@prolocoportoscuso.it',
  'DTSTART;VALUE=DATE:20240810',
  'DTEND;VALUE=DATE:20240811',
  'SUMMARY:Evento Scaduto 2024',
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n');

describe('RFC 5545 iCal parser for Top Accounts (E02)', () => {
  it('parses folded lines, timed events, structured metadata and all-day exclusive DTEND', () => {
    const parsed = parseIcalFeed(SAMPLE_ICS, 'Pro Loco Portoscuso', '+39 0781 509504');
    expect(parsed).toHaveLength(3);

    const sagra = parsed[0];
    expect(sagra.title).toBe('Sagra del Tonno di Portoscuso');
    expect(sagra.startDate).toBe('2027-06-19');
    expect(sagra.endDate).toBe('2027-06-19');
    expect(sagra.startTime).toBe('19:30');
    expect(sagra.endTime).toBe('23:30');
    expect(sagra.categoryIt).toBe('Enogastronomia');
    expect(sagra.costIt).toBe('Degustazione in loco');
    expect(sagra.externalUrl).toBe('https://www.sardegnaturismo.it');
    expect(sagra.detailsIt?.[0]).toContain('Degustazioni e musica dal vivo');

    const rassegna = parsed[1];
    expect(rassegna.startDate).toBe('2027-07-01');
    // RFC 5545 all-day DTEND is exclusive (20270703 -> inclusive end 2027-07-02)
    expect(rassegna.endDate).toBe('2027-07-02');
  });

  it('drops expired iCal events when piped through INV-1 filterActiveEvents', () => {
    const parsed = parseIcalFeed(SAMPLE_ICS, 'Pro Loco Portoscuso');
    const active = filterActiveEvents(parsed, '2026-12-08');
    expect(active.map((e) => e.title)).toEqual([
      'Sagra del Tonno di Portoscuso',
      'Rassegna Artigianato Estivo',
    ]);
  });
});
