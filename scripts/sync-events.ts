import fs from 'node:fs';
import path from 'node:path';
import { filterActiveEvents, filterPastEvents, toRomeIsoDate, type EventRecord } from '../src/lib/freshness.ts';
import { parseIcalFeed } from '../src/lib/ical.ts';

interface EntityConfig {
  id: string;
  name: string;
  tier: string;
  phone?: string;
  icalUrl?: string;
  status: string;
}

const ROOT = process.cwd();
const ENTITIES_PATH = path.join(ROOT, 'src/data/entities.json');
const OUT_PATH = path.join(ROOT, 'src/data/generated/events-ical.json');

async function main() {
  const { entities } = JSON.parse(fs.readFileSync(ENTITIES_PATH, 'utf8')) as {
    entities: EntityConfig[];
  };
  const configured = entities.filter((e) => Boolean(e.icalUrl && e.icalUrl.startsWith('http')));

  if (configured.length === 0) {
    console.log('No Top Account iCal feed URLs configured yet in src/data/entities.json — keeping existing snapshot.');
    return;
  }

  const today = toRomeIsoDate();
  const collected: EventRecord[] = [];
  let succeeded = 0;

  for (const entity of configured) {
    try {
      const res = await fetch(entity.icalUrl!, {
        headers: { 'User-Agent': 'PortoscusoPortal/0.1 (non-profit civic sync)' },
      });
      if (!res.ok) {
        console.warn(`[sync-events] ${entity.name}: HTTP ${res.status} — skipped.`);
        continue;
      }
      const ics = await res.text();
      const parsed = parseIcalFeed(ics, entity.name, entity.phone);
      const active = filterActiveEvents(parsed, today);
      collected.push(...active);
      succeeded += 1;
      console.log(`[sync-events] ${entity.name}: ${active.length} active events imported.`);
    } catch (err) {
      console.warn(
        `[sync-events] ${entity.name}: fetch failed (${err instanceof Error ? err.message : String(err)}).`,
      );
    }
  }

  // AD-2 last-known-good protection: if every configured feed failed, preserve existing file
  if (succeeded === 0) {
    throw new Error('All configured Top Account iCal feeds failed — preserving last-known-good snapshot.');
  }

  // Events already published keep their page after their date
  const previous = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8')) as { items?: EventRecord[] };
  const past = filterPastEvents(previous.items ?? [], today);

  const snapshot = {
    syncedAt: new Date().toISOString(),
    referenceDateRome: today,
    feedsSucceeded: succeeded,
    feedsConfigured: configured.length,
    items: [...filterActiveEvents(collected, today), ...past],
  };

  fs.writeFileSync(OUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(`[sync-events] Wrote ${snapshot.items.length} active events to ${OUT_PATH}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
