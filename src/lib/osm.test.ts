import { describe, expect, it } from 'vitest';
import {
  googleMapsDirectionsUrl,
  osmDirectionsUrl,
  osmEditUrl,
  sortBusinessesImpartially,
  type BusinessListing,
} from './osm';

describe('OpenStreetMap impartial directory helpers (INV-5 & INV-7)', () => {
  const listings: BusinessListing[] = [
    {
      osmType: 'node',
      osmId: 2,
      name: 'Sa Musciara',
      group: 'food',
      categoryIt: 'Ristorante',
      categoryEn: 'Restaurant',
      lat: 39.2033,
      lon: 8.3787,
    },
    {
      osmType: 'node',
      osmId: 1,
      name: 'Al Ristorantino',
      group: 'food',
      categoryIt: 'Ristorante',
      categoryEn: 'Restaurant',
      lat: 39.2029,
      lon: 8.382,
    },
    {
      osmType: 'node',
      osmId: 3,
      name: 'La Ghinghetta',
      group: 'food',
      categoryIt: 'Ristorante',
      categoryEn: 'Restaurant',
      lat: 39.2036,
      lon: 8.3771,
    },
  ];

  it('sorts listings alphabetically without featured bias', () => {
    const sorted = sortBusinessesImpartially(listings);
    expect(sorted.map((x) => x.name)).toEqual([
      'Al Ristorantino',
      'La Ghinghetta',
      'Sa Musciara',
    ]);
  });

  it('builds external directions and edit links without third-party embeds', () => {
    expect(osmDirectionsUrl(listings[0])).toContain('https://www.openstreetmap.org/?mlat=39.2033');
    expect(googleMapsDirectionsUrl(listings[0])).toBe(
      'https://www.google.com/maps/search/?api=1&query=39.2033,8.3787',
    );
    expect(googleMapsDirectionsUrl({ ...listings[0], mapsQuery: 'Su Strintu, Portoscuso' })).toBe(
      'https://www.google.com/maps/search/?api=1&query=Su%20Strintu%2C%20Portoscuso',
    );
    expect(osmEditUrl(listings[0])).toBe('https://www.openstreetmap.org/node/2');
  });
});
