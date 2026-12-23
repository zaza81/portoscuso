import fs from 'node:fs';
import path from 'node:path';
import { computeFreshness, filterActiveEvents, toRomeIsoDate, type EventRecord } from '../src/lib/freshness.ts';

const root = process.cwd();
const today = toRomeIsoDate();

const rawCurated = JSON.parse(
  fs.readFileSync(path.join(root, 'src/data/events-sample.json'), 'utf8'),
) as EventRecord[];

const icalPath = path.join(root, 'src/data/generated/events-ical.json');
const rawIcal = fs.existsSync(icalPath)
  ? ((JSON.parse(fs.readFileSync(icalPath, 'utf8')) as { items?: EventRecord[] }).items ?? [])
  : [];

const seen = new Set<string>();
const allEvents: EventRecord[] = [];
for (const ev of [...rawIcal, ...rawCurated]) {
  if (seen.has(ev.slug)) continue;
  seen.add(ev.slug);
  allEvents.push(ev);
}

const activeEvents = filterActiveEvents(allEvents, today);

const byEntity: Record<string, number> = {};
for (const ev of activeEvents) {
  byEntity[ev.sourceEntity] = (byEntity[ev.sourceEntity] ?? 0) + 1;
}

const rawOsm = JSON.parse(
  fs.readFileSync(path.join(root, 'src/data/generated/osm-businesses.json'), 'utf8'),
) as { syncedAt: string; items: unknown[] };

function scanFrontmatterDates(dir: string): Array<{ file: string; reviewBy?: string; state: string }> {
  const results: Array<{ file: string; reviewBy?: string; state: string }> = [];
  if (!fs.existsSync(dir)) return results;
  for (const localeDir of fs.readdirSync(dir)) {
    const fullLocale = path.join(dir, localeDir);
    if (!fs.statSync(fullLocale).isDirectory()) continue;
    for (const file of fs.readdirSync(fullLocale)) {
      if (!file.endsWith('.md')) continue;
      const content = fs.readFileSync(path.join(fullLocale, file), 'utf8');
      const match = content.match(/^reviewBy:\s*"([^"]+)"/m);
      const reviewBy = match?.[1];
      results.push({
        file: `${localeDir}/${file}`,
        reviewBy,
        state: computeFreshness(reviewBy, today),
      });
    }
  }
  return results;
}

const guides = scanFrontmatterDates(path.join(root, 'src/content/guides'));
const places = scanFrontmatterDates(path.join(root, 'src/content/places'));
const guidesWithinReview = guides.filter((g) => g.state !== 'stale').length;

const report = {
  generatedAt: new Date().toISOString(),
  referenceDateRome: today,
  okr1_freshness: {
    eventsTotalInSource: allEvents.length,
    eventsFromIcalFeeds: rawIcal.length,
    eventsActivePublished: activeEvents.length,
    eventsExpiredExcluded: allEvents.length - activeEvents.length,
    guidesTotal: guides.length,
    guidesWithinReview,
    guidesFreshnessPct: guides.length > 0 ? Math.round((guidesWithinReview / guides.length) * 100) : 100,
    placesTotal: places.length,
    overdueGuides: guides.filter((g) => g.state === 'stale'),
  },
  okr2_entities: {
    activeEventsBySourceEntity: byEntity,
  },
  osmDirectory: {
    syncedAt: rawOsm.syncedAt,
    listingsCount: rawOsm.items.length,
  },
};

const outDir = path.join(root, '_build-reports');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'health-report.json');
fs.writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(`Health report written to ${outPath}`);
console.log(
  `Active events: ${report.okr1_freshness.eventsActivePublished} (iCal: ${rawIcal.length}, excluded expired: ${report.okr1_freshness.eventsExpiredExcluded}) | Places: ${places.length} | Guides fresh: ${report.okr1_freshness.guidesFreshnessPct}% (${guides.length}) | OSM listings: ${report.osmDirectory.listingsCount}`,
);
