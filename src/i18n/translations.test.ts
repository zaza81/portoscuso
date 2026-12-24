import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import events from '../data/events-sample.json';
import localActivities from '../data/local-activities.json';
import details from '../data/business-details.json';
import corrections from '../data/business-corrections.json';
import osm from '../data/generated/osm-businesses.json';
import businessTranslations from '../data/translations/businesses.json';
import eventTranslations from '../data/translations/events.json';
import { LOCALES } from './index';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const keysOf = (code: string) => Object.keys(JSON.parse(read(`./${code}.json`))).sort();
const contentDir = (kind: string, code: string) => new URL(`../content/${kind}/${code}/`, import.meta.url);

describe('translations are complete (INV-8)', () => {
  const pivot = keysOf('it');

  for (const { code, routes } of LOCALES) {
    it(`${code}: every interface text exists`, () => {
      expect(keysOf(code)).toEqual(pivot);
    });

    for (const kind of ['places', 'guides']) {
      it(`${code}: every Italian page in ${kind} has a translation`, () => {
        const italian = readdirSync(contentDir(kind, 'it')).map((f) => f.replace('.md', '')).sort();
        const covered = readdirSync(contentDir(kind, code)).map((file) => {
          const slug = file.replace('.md', '');
          if (code === 'it') return slug;
          return read(`../content/${kind}/${code}/${file}`).match(/^translationSlug: "(.*)"$/m)?.[1] ?? slug;
        });
        expect(covered.sort()).toEqual(italian);
      });
    }

    it(`${code}: offline pages listed in the service worker exist`, () => {
      const paths = [...read('../../public/sw.js').matchAll(new RegExp(`'/${code}/${routes.info}/([^/']+)/'`, 'g'))];
      expect(paths.length).toBeGreaterThan(0);
      for (const [, slug] of paths) {
        expect(existsSync(new URL(`${slug}.md`, contentDir('guides', code))), slug).toBe(true);
      }
    });
  }

  for (const [code, overlay] of Object.entries(eventTranslations)) {
    it(`${code}: every event is translated, programme included`, () => {
      for (const event of events.filter((e) => e.titleEn)) {
        const entry = (overlay as Record<string, { title?: string; schedule?: unknown[] }>)[event.id];
        expect(entry?.title, event.id).toBeTruthy();
        expect(entry.schedule?.length ?? 0, event.id).toBe(event.schedule?.length ?? 0);
      }
    });
  }

  for (const [code, overlay] of Object.entries(businessTranslations)) {
    it(`${code}: every business category and note is translated`, () => {
      const { categories, notes } = overlay as { categories: Record<string, string>; notes: Record<string, string> };
      const hidden = corrections.items as Record<string, { closed?: boolean }>;
      const items = ([...osm.items, ...localActivities] as Array<{ osmId: number; categoryIt: string; notesIt?: string }>).filter(
        (item) => !hidden[String(item.osmId)]?.closed,
      );
      for (const item of items) {
        expect(categories[item.categoryIt], item.categoryIt).toBeTruthy();
        const extra = (details as Record<string, unknown>)[String(item.osmId)] as { notesIt?: string } | undefined;
        expect(item.notesIt ?? extra?.notesIt, `description of ${item.osmId}`).toBeTruthy();
        expect(notes[String(item.osmId)], String(item.osmId)).toBeTruthy();
      }
    });
  }
});
