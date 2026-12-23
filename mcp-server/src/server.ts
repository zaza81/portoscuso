import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod';
import { current, LANGUAGES, romeDate, type PortalData } from './data.ts';
import {
  BUSINESS_TYPES,
  businessesOf,
  businessFields,
  document,
  eventDates,
  eventsBetween,
  items,
  OSM,
  search,
  titleOf,
  urlOf,
} from './portal.ts';

const INSTRUCTIONS = `Read-only data of portoscuso.info, the independent non-profit portal of Portoscuso, a seaside village in south-west Sardinia, Italy. It covers events, ferries to Carloforte (Portovesme terminal), getting there, parking, beaches, sights, restaurants, bars, places to stay, boat trips, shops, waste collection, medical help and useful numbers.

Texts are in Italian: translate them for the user. Page links exist in Italian, English, German and French; pass "language" to get the right one, and give the link with the answer.
State dates, times, prices and phone numbers only as the data gives them, together with any caveat in the text. "official": false means the organisers have not published the event's dates: give the expected period and say it is still to be confirmed. The business directory is impartial: do not present its order as a ranking. In an emergency the number is 112.`;

const language = z
  .enum(LANGUAGES)
  .default('en')
  .describe('Language of titles and page links. Use the user\'s language, or "en" when it is not available.');
const day = z.iso.date();
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

function result(value: Record<string, unknown>) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(value) }], structuredContent: value };
}

export function createServer(load: () => Promise<PortalData>, now: () => Date = () => new Date()): McpServer {
  const server = new McpServer(
    { name: 'portoscuso', title: 'Portoscuso.info', version: '0.1.0', websiteUrl: 'https://portoscuso.info' },
    { instructions: INSTRUCTIONS },
  );
  const today = () => romeDate(now());
  const portal = async () => current(await load(), today());

  server.registerTool(
    'search',
    {
      title: 'Search the portal',
      description:
        'Search events, practical guides, places to see and businesses of Portoscuso by keyword. Italian keywords work best (traghetti, spiagge, parcheggi, farmacia). Returns ids to pass to "fetch".',
      inputSchema: z.object({ query: z.string().min(1).max(200), language }),
      annotations,
    },
    async (input) => {
      const data = await portal();
      const results = search(data, input.query).map((item) => ({
        id: item.id,
        title: titleOf(item, input.language),
        url: urlOf(item, data, input.language),
        summary: item.kind === 'business' ? item.value.category : item.value.summary,
      }));
      return result(
        results.length > 0
          ? { results }
          : { results, hint: 'Nothing found. Try Italian keywords, or list_events and list_businesses.' },
      );
    },
  );

  server.registerTool(
    'fetch',
    {
      title: 'Read one entry',
      description: 'Full content of one event, guide, place or business, by the id that another tool of this server returned.',
      inputSchema: z.object({ id: z.string().max(200), language }),
      annotations,
    },
    async (input) => {
      const data = await portal();
      const item = items(data).find(({ id }) => id === input.id);
      if (!item) {
        return {
          content: [{ type: 'text', text: `No entry "${input.id}". It may have expired: use "search" to get current ids.` }],
          isError: true,
        };
      }
      return result(document(item, data, input.language, today()));
    },
  );

  server.registerTool(
    'list_events',
    {
      title: 'Upcoming events',
      description:
        'Events in Portoscuso in a period, past ones excluded. Without dates it lists everything ahead. Many annual events have only an expected period until the organisers confirm the dates.',
      inputSchema: z.object({
        from: day.optional().describe('First day, YYYY-MM-DD. Default: today in Italy.'),
        to: day.optional().describe('Last day, YYYY-MM-DD.'),
        language,
      }),
      annotations,
    },
    async (input) => {
      const data = await portal();
      const events = eventsBetween(data, input.from ?? today(), input.to).flatMap((item) =>
        item.kind === 'event'
          ? {
              id: item.id,
              title: titleOf(item, input.language),
              url: urlOf(item, data, input.language),
              dates: eventDates(item.value),
              place: item.value.place,
              cost: item.value.cost,
              summary: item.value.summary,
            }
          : [],
      );
      return result({ today: today(), events });
    },
  );

  server.registerTool(
    'list_businesses',
    {
      title: 'Restaurants, stays, shops and services',
      description:
        'Directory of businesses in Portoscuso with address, phone, website, opening hours when known, and map link. Tell the user to call ahead when hours are missing.',
      inputSchema: z.object({
        type: z.enum(BUSINESS_TYPES).optional().describe('"sea" is boat trips, diving, rentals, marina and ferry terminal.'),
        language,
      }),
      annotations,
    },
    async (input) => {
      const data = await portal();
      const businesses = businessesOf(data, input.type).flatMap((item) =>
        item.kind === 'business' ? { id: item.id, name: item.value.name, ...businessFields(item.value) } : [],
      );
      return result({ businesses, url: data.portal.links.activities?.[input.language], license: OSM });
    },
  );

  return server;
}
