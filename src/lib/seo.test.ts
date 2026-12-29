import { describe, expect, it } from 'vitest';
import { DESCRIPTION_LIMIT, metaDescription, pageTitle, TITLE_LIMIT } from './seo';

describe('pageTitle', () => {
  it('names the town once', () => {
    expect(pageTitle('Eventi a Portoscuso')).toBe('Eventi a Portoscuso');
    expect(pageTitle('Capo Altano')).toBe('Capo Altano — Portoscuso');
  });

  it('adds the year of an event unless the name has it', () => {
    expect(pageTitle('Sagra del Granchio', '2027')).toBe('Sagra del Granchio 2027 — Portoscuso');
    expect(pageTitle('Portoscuso in Festa — Natale 2026', '2026')).toBe('Portoscuso in Festa — Natale 2026');
  });

  it('drops the note in brackets when the title is too long', () => {
    const title = pageTitle("Feast of Saint Anthony of the Tuna Fishery (Sant'Antoni de Tonnaria)", '2027');
    expect(title).toBe('Feast of Saint Anthony of the Tuna Fishery 2027 — Portoscuso');
    expect(title.length).toBeLessThanOrEqual(TITLE_LIMIT);
  });
});

describe('pageTitle, names in several parts', () => {
  it('drops the last part rather than the town', () => {
    expect(pageTitle('Spiaggia di Porto Paglietto (Portopaleddu) & Itinerari')).toBe(
      'Spiaggia di Porto Paglietto (Portopaleddu) — Portoscuso',
    );
    expect(pageTitle("Mare e Miniere : stages et concerts de musique traditionnelle", '2027')).toBe('Mare e Miniere 2027 — Portoscuso');
  });
});

describe('metaDescription', () => {
  it('keeps a text that fits', () => {
    expect(metaDescription('Breve.')).toBe('Breve.');
  });

  it('stops at a complete phrase, never inside brackets', () => {
    const phrase = `${'parola '.repeat(14)}fine`;
    expect(metaDescription(`${phrase}, ${'altro '.repeat(20)}`)).toBe(`${phrase}.`);
    expect(metaDescription(`${phrase}, con nota (uno, due ${'altro '.repeat(20)})`)).toBe(`${phrase}.`);
  });

  it('stops at a word when there is no phrase to end on', () => {
    const text = metaDescription('parola '.repeat(40));
    expect(text.endsWith('parola…')).toBe(true);
    expect(text.length).toBeLessThanOrEqual(DESCRIPTION_LIMIT);
  });
});
