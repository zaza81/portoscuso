import { describe, expect, it } from 'vitest';
import { CONTACT_EMAIL, mailtoHref } from '../lib/contact';
import { LOCALES, resolveSectionKey, sectionPath, switchLocalePath, t } from './index';

describe('extensible i18n routing (INV-8)', () => {
  it('loads every language from locales.json with distinct localized routes', () => {
    expect(LOCALES.map((l) => l.code)).toEqual(['it', 'en', 'de', 'fr']);
    expect(sectionPath('it', 'events')).toBe('/it/eventi/');
    expect(sectionPath('en', 'events')).toBe('/en/events/');
    expect(sectionPath('it', 'activities')).toBe('/it/attivita/');
    expect(sectionPath('en', 'activities')).toBe('/en/activities/');
    expect(sectionPath('it', 'guide')).toBe('/it/guida-storia/');
    expect(sectionPath('en', 'guide')).toBe('/en/guide-history/');
    expect(sectionPath('it', 'info')).toBe('/it/informazioni/');
    expect(sectionPath('en', 'info')).toBe('/en/information/');
    expect(sectionPath('de', 'info')).toBe('/de/informationen/');
    expect(sectionPath('fr', 'info')).toBe('/fr/informations/');
  });

  it('resolves section keys and switches locale paths cleanly', () => {
    expect(resolveSectionKey('it', 'informazioni')).toBe('info');
    expect(resolveSectionKey('en', 'information')).toBe('info');
    expect(switchLocalePath('en', 'info', 'waste-sorting')).toBe('/en/information/waste-sorting/');
    expect(switchLocalePath('it', 'home')).toBe('/it/');
    expect(switchLocalePath('en', 'none')).toBe('/en/');
    expect(t('en', 'nav.events')).toBe('Events');
    expect(t('it', 'nav.events')).toBe('Eventi');
    expect(t('en', 'nav.primaryLabel')).toBe('Primary navigation');
    expect(t('it', 'nav.primaryLabel')).toBe('Navigazione principale');
  });

  it('gives the public address in the contact text of every language', () => {
    for (const { code } of LOCALES) expect(t(code, 'about.contact.body')).toContain(CONTACT_EMAIL);
    expect(mailtoHref('A & B', 'x: \ny: ')).toBe(`mailto:${CONTACT_EMAIL}?subject=A%20%26%20B&body=x%3A%20%0D%0Ay%3A%20`);
  });
});
