import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import events from '../data/events-sample.json';
import osm from '../data/generated/osm-businesses.json';
import localActivities from '../data/local-activities.json';
import { LOCALES } from '../i18n';
import { fillAnswers, resolveAnswer, type AnswerSource } from './faq';
import { filterActiveEvents, localizeEvent, type EventRecord } from './freshness';
import type { BusinessListing } from './osm';
import { faqJsonLd } from './structured-data';

const source = (today: string, locale = 'it'): AnswerSource => ({
  today,
  events: filterActiveEvents(events as EventRecord[], today).map((event) => ({
    event,
    text: localizeEvent(event, locale, undefined, today),
  })),
  businesses: ([...localActivities, ...osm.items] as BusinessListing[]).map((item) => ({ item, category: item.categoryIt })),
  marketStalls: ['1 bar'],
});
const ask = (token: string, today: string) => resolveAnswer(token, 'it', source(today))!;
const guide = (code: string, pivot: string) => {
  const dir = new URL(`../content/guides/${code}/`, import.meta.url);
  const texts = readdirSync(dir).map((file) => ({ file, text: readFileSync(new URL(file, dir), 'utf8') }));
  return texts.find(({ file, text }) => (code === 'it' ? file === `${pivot}.md` : text.includes(`translationSlug: "${pivot}"`)))!.text;
};

describe('answers that change with the day', () => {
  it('says there is nothing today and names the next appointment', () => {
    const answer = ask('events.today', '2026-12-24');
    expect(answer).toContain('giovedì 24 dicembre 2026');
    expect(answer).toContain('non ci sono appuntamenti');
    expect(answer).toContain('Concerto di Santo Stefano');
  });

  it('lists the day once per appointment, even when it is also in the wider programme', () => {
    const answer = ask('events.today', '2026-12-27');
    expect(answer.match(/^- \*\*/gm)).toHaveLength(4);
    expect(answer.match(/Gemelli Diversi/g)).toHaveLength(1);
    expect(answer.indexOf('Maiorchina')).toBeLessThan(answer.indexOf('Tombolata'));
  });

  it('covers Saturday and Sunday, and on Sunday only Sunday', () => {
    expect(ask('events.weekend', '2026-12-24')).toContain('sabato 26 dicembre 2026 – domenica 27 dicembre 2026');
    const sunday = ask('events.weekend', '2026-12-27');
    expect(sunday).toContain('**domenica 27 dicembre 2026**');
    expect(sunday).not.toContain('Santo Stefano');
  });

  it('never gives a day for events without official dates, and never shows past ones', () => {
    expect(ask('event:sagra-del-tonno', '2026-12-24')).toContain('Giugno 2027');
    expect(ask('events.today', '2027-06-10')).not.toContain('Sagra');
    expect(ask('events.next', '2027-01-10')).toContain('Nessun appuntamento');
    expect(ask('events.christmas', '2027-01-10')).toContain('non è ancora pubblicato');
    expect(ask('event:visita-torre-spagnola', '2027-01-10')).toContain('non è ancora in calendario');
  });

  it('gives the waste of the weekday', () => {
    expect(ask('waste.today', '2026-12-24')).toContain('carta');
    expect(ask('waste.today', '2026-12-27')).toContain('nessun ritiro');
  });

  it('stops on an unknown token', () => {
    expect(() => fillAnswers('{{events.nope}}', 'it', () => source('2026-12-24'))).toThrow();
  });
});

describe('questions page', () => {
  const tokensOf = (text: string) => text.match(/\{\{[^}]+\}\}/g);
  const pivot = guide('it', 'domande-frequenti');

  for (const { code } of LOCALES) {
    it(`${code}: 50 questions, all answered, in every season`, () => {
      const text = guide(code, 'domande-frequenti').split('---\n').slice(2).join('---\n');
      expect(tokensOf(text)).toEqual(tokensOf(pivot));
      for (const day of ['2026-12-24', '2026-12-27', '2027-03-01', '2027-08-15', '2028-02-01']) {
        const faq = faqJsonLd(fillAnswers(text, code, () => source(day, code)), code) as {
          mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
        };
        expect(faq.mainEntity).toHaveLength(50);
        for (const { name, acceptedAnswer } of faq.mainEntity) {
          expect(acceptedAnswer.text.length, name).toBeGreaterThan(30);
          expect(acceptedAnswer.text, name).not.toMatch(/\{|\*\*|##|undefined/);
        }
      }
    });

    it(`${code}: ferry times and fares match the ferry guide`, () => {
      const ferry = guide(code, 'regole-e-collegamenti');
      const text = guide(code, 'domande-frequenti');
      const section = text.split(/^## /m)[3];
      const numbers = section.match(/\b\d{2}:\d{2}\b|\b\d+[.,]\d{2}\b/g)!;
      expect(numbers.length).toBeGreaterThan(8);
      for (const number of numbers) expect(ferry, number).toContain(number);
    });
  }
});
