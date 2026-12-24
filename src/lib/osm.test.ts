import { describe, expect, it } from 'vitest';
import localActivities from '../data/local-activities.json';
import {
  applyCorrections,
  googleMapsDirectionsUrl,
  sortBusinessesImpartially,
  type BusinessListing,
} from './osm';

describe('activities added by hand', () => {
  it('have a unique negative id and can be found on a map', () => {
    expect(new Set(localActivities.map((x) => x.osmId)).size).toBe(localActivities.length);
    for (const item of localActivities as BusinessListing[]) {
      expect(item.osmId).toBeLessThan(0);
      expect(item.mapsQuery ?? item.lat, item.name).toBeTruthy();
    }
  });
});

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

  it('builds external directions and links without third-party embeds', () => {
    expect(googleMapsDirectionsUrl(listings[0])).toBe(
      'https://www.google.com/maps/search/?api=1&query=39.2033,8.3787',
    );
    expect(googleMapsDirectionsUrl({ ...listings[0], mapsQuery: 'Su Strintu, Portoscuso' })).toBe(
      'https://www.google.com/maps/search/?api=1&query=Su%20Strintu%2C%20Portoscuso',
    );
  });

  it('lets verified corrections win over the synced data, by listing id', () => {
    const [first] = listings;
    const result = applyCorrections([{ ...first, phone: 'old', website: 'https://old.example' }, listings[1]], {
      [first.osmId]: { phone: 'new', website: null },
      [listings[1].osmId]: { closed: true },
    });
    expect(result).toEqual([{ ...first, phone: 'new' }]);
  });
});
