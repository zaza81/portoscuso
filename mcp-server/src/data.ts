export const LANGUAGES = ['it', 'en', 'de', 'fr'] as const;
export type Language = (typeof LANGUAGES)[number];
type ByLanguage = Partial<Record<string, string>>;

export interface PortalEvent {
  titles: ByLanguage;
  links: ByLanguage;
  category?: string;
  dates: {
    official: boolean;
    expectedPeriod?: string;
    from?: string;
    to?: string;
    startTime?: string;
    endTime?: string;
    timeLabel?: string;
  };
  expiresOn: string;
  place?: string;
  cost?: string;
  summary?: string;
  details?: string[];
  schedule?: Array<{ date?: string; day: string; time: string; title: string; description: string }>;
  tips?: string[];
  booking?: string;
  contact?: string;
  source?: string;
  externalUrl?: string;
}

export interface PortalPage {
  title: string;
  category?: string;
  summary?: string;
  text?: string;
  address?: string;
  updatedAt?: string;
  reviewBy?: string;
  officialUrl?: string;
  links: ByLanguage;
}

export interface Business {
  name: string;
  section: string;
  category: string;
  address?: string;
  phone?: string;
  website?: string;
  openingHours?: string | string[];
  notes?: string;
  stalls?: string[];
  map: string;
}

/** Shape of https://portoscuso.info/bot-data.json (src/pages/bot-data.json.ts in the portal, shared with whatsapp-bot/). */
export interface PortalData {
  generatedAt: string;
  portal: { links: Record<string, ByLanguage> };
  events: PortalEvent[];
  guides: PortalPage[];
  places: PortalPage[];
  businesses: Business[];
}

export function romeDate(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(now);
}

/** The file is rebuilt nightly: drop what has expired since, so a late rebuild never revives a past event. */
export function current(data: PortalData, today: string): PortalData {
  return {
    ...data,
    events: data.events
      .filter((event) => event.expiresOn >= today)
      .map((event) => ({ ...event, schedule: event.schedule?.filter((item) => !item.date || item.date >= today) })),
  };
}

export async function loadData(url: string): Promise<PortalData> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 3600, '300-599': 0 } },
  });
  if (!response.ok) throw new Error(`Portal data answered ${response.status}`);
  const data = (await response.json()) as PortalData;
  for (const list of ['events', 'guides', 'places', 'businesses'] as const) {
    if (!Array.isArray(data[list])) throw new Error('Portal data has an unexpected shape');
  }
  return data;
}
