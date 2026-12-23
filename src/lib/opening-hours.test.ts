import { describe, expect, it } from 'vitest';
import { formatOpeningHours } from './opening-hours';

describe('opening hours', () => {
  it('renders OSM syntax in the visitor language', () => {
    expect(formatOpeningHours('Mo-Sa 12:00-14:00,19:00-22:00; Su off', 'de')).toEqual([
      'Mo–Sa 12:00–14:00, 19:00–22:00',
      'So geschlossen',
    ]);
    expect(formatOpeningHours('Mo-Su 09:00-22:00', 'it')).toEqual(['Lun–Dom 09:00–22:00']);
  });

  it('leaves unknown syntax untouched instead of guessing', () => {
    expect(formatOpeningHours('Apr-Oct: sunrise-sunset', 'en')).toEqual(['Apr-Oct: sunrise-sunset']);
  });
});
