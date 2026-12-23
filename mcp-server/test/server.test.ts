import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import labels from '../../src/i18n/it.json';
import type { Business, PortalData, PortalEvent } from '../src/data.ts';
import worker from '../src/index.ts';
import { businessesOf, expectedStart, search, type BusinessType } from '../src/portal.ts';

const event = (slug: string, expiresOn: string, dates: PortalEvent['dates']): PortalEvent => ({
  titles: { it: slug },
  links: { it: `https://portoscuso.info/it/eventi/${slug}/` },
  expiresOn,
  dates,
});
const business = (name: string, section: string, category: string): Business => ({ name, section, category, map: 'https://x' });

const data: PortalData = {
  generatedAt: '',
  portal: { links: { activities: { it: 'https://portoscuso.info/it/attivita/', en: 'https://portoscuso.info/en/activities/' } } },
  events: [
    event('passato', '2020-01-01', { official: true, from: '2020-01-01', to: '2020-01-01' }),
    event('natale', '2099-01-06', { official: true, from: '2098-12-08', to: '2099-01-06' }),
    event('carnevale', '2099-02-28', { official: false, expectedPeriod: 'Febbraio 2099' }),
  ],
  guides: [
    {
      title: 'Traghetti per Carloforte',
      text: 'Adulto 5,00',
      reviewBy: '2020-03-31',
      links: { it: 'https://portoscuso.info/it/informazioni/traghetti/', en: 'https://portoscuso.info/en/information/rules-and-ferries/' },
    },
  ],
  places: [{ title: 'Spiaggia La Caletta', links: { it: 'https://portoscuso.info/it/guida-storia/la-caletta/' } }],
  businesses: [
    business('Crai', labels['activities.section.shop'], 'Supermercato'),
    business('Crai', labels['activities.section.shop'], 'Supermercato'),
    business('Vela', labels['activities.section.sea'], 'Escursioni in Barca a Vela'),
    business('Da Ugo', labels['activities.section.food'], 'Ristorante · Hotel'),
    business('Gelo', labels['activities.section.bar'], 'Gelateria'),
    business('Mare Hotel', labels['activities.section.stay'], 'Hotel'),
  ],
};

afterEach(() => vi.unstubAllGlobals());

/** A real MCP client talking to the Worker; only the portal's data file is simulated. */
async function connect() {
  vi.stubGlobal('fetch', async () => Response.json(data));
  const client = new Client({ name: 'test', version: '1' });
  await client.connect(
    new StreamableHTTPClientTransport(new URL('https://mcp.test/mcp'), {
      fetch: async (url, init) =>
        worker.fetch(new Request(url, init) as Parameters<typeof worker.fetch>[0], { DATA_URL: 'https://data.test' }),
    }),
  );
  return async (name: string, args: Record<string, unknown> = {}) => {
    const answer = await client.callTool({ name, arguments: args });
    return { ...answer, data: answer.structuredContent as any };
  };
}

describe('server', () => {
  it('hides past events and never passes a placeholder date as real', async () => {
    const call = await connect();
    const { data: all } = await call('list_events');
    expect(all.events.map((e: any) => e.id)).toEqual(['event:natale', 'event:carnevale']);
    expect(JSON.stringify(all)).not.toContain('2099-02-28');
    const { data: one } = await call('fetch', { id: 'event:carnevale' });
    expect(one.text).toContain('Febbraio 2099');
    expect(one.text).not.toContain('2099-02-28');
    expect((await call('fetch', { id: 'event:passato' })).isError).toBe(true);
  });
  it('filters by period, also for events without official dates', async () => {
    const call = await connect();
    const january = await call('list_events', { from: '2099-01-02', to: '2099-01-31' });
    expect(january.data.events.map((e: any) => e.id)).toEqual(['event:natale']);
    const february = await call('list_events', { from: '2099-02-01', to: '2099-02-10' });
    expect(february.data.events.map((e: any) => e.id)).toEqual(['event:carnevale']);
  });
  it('finds a guide, opens it in the right language and flags an overdue review', async () => {
    const call = await connect();
    const { data: found } = await call('search', { query: 'ferry' });
    const { data: page } = await call('fetch', { id: found.results[0].id, language: 'en' });
    expect(page.url).toContain('/en/information/');
    expect(page.text).toContain('may be out of date');
  });
  it('credits OpenStreetMap', async () => {
    const call = await connect();
    expect((await call('list_businesses')).data.license).toContain('OpenStreetMap');
  });
});

it('keeps ids unique and matches singular to plural', () => {
  expect(search(data, 'crai').map(({ id }) => id)).toEqual(['business:crai', 'business:crai-2']);
  expect(search(data, 'spiagge')[0].id).toBe('place:la-caletta');
});

it('recognises every section label of the portal', () => {
  const names = (type: BusinessType) => businessesOf(data, type).map((item) => item.id);
  expect(names('restaurants')).toEqual(['business:da-ugo']);
  expect(names('bars')).toEqual(['business:gelo']);
  expect(names('accommodation')).toEqual(['business:da-ugo', 'business:mare-hotel']);
  expect(names('sea')).toEqual(['business:vela']);
  expect(names('shops_services')).toEqual(['business:crai', 'business:crai-2']);
});

it('reads the first month of an expected period', () => {
  expect(expectedStart('Luglio – Agosto 2027')).toBe('2027-07-01');
  expect(expectedStart('Metà maggio 2027 (Pentecoste: 16 maggio)')).toBe('2027-05-01');
  expect(expectedStart('Da definire')).toBeUndefined();
});
