import localesConfig from './locales.json';
import itMessages from './it.json';
import enMessages from './en.json';
import deMessages from './de.json';
import frMessages from './fr.json';
import siteConfig from '../data/site.json';

export type SectionKey = 'events' | 'activities' | 'guide' | 'info' | 'about' | 'submitEvent';

export interface LocaleDefinition {
  code: string;
  label: string;
  nativeName: string;
  routes: Record<SectionKey, string>;
}

const dictionaries: Record<string, Record<string, string>> = {
  it: itMessages,
  en: enMessages,
  de: deMessages,
  fr: frMessages,
};

export const LOCALES: LocaleDefinition[] = localesConfig.locales as LocaleDefinition[];
export const DEFAULT_LOCALE: string = localesConfig.defaultLocale;

export function getLocaleDef(code: string): LocaleDefinition {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export function t(locale: string, key: string): string {
  const dict = dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
  // A gap in a translation reads better in English than in Italian for foreign visitors.
  const text =
    dict[key] ?? (locale === DEFAULT_LOCALE ? undefined : dictionaries.en[key]) ?? dictionaries[DEFAULT_LOCALE][key] ?? key;
  return text.replace('{email}', siteConfig.contactEmail);
}

/** Adds the subfolder the site is published in, if any (Astro `base`), to an internal path. */
export function withBase(path: string): string {
  return path.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + path : path;
}

export function homePath(locale: string): string {
  return withBase(`/${locale}/`);
}

export function sectionPath(locale: string, section: SectionKey): string {
  const def = getLocaleDef(locale);
  return withBase(`/${def.code}/${def.routes[section]}/`);
}

export function resolveSectionKey(locale: string, slug: string): SectionKey | null {
  const def = getLocaleDef(locale);
  for (const [key, value] of Object.entries(def.routes)) {
    if (value === slug) return key as SectionKey;
  }
  return null;
}

export function switchLocalePath(
  targetLocale: string,
  currentSection: SectionKey | 'home' | 'none',
  itemSlug?: string,
): string {
  const def = getLocaleDef(targetLocale);
  if (currentSection === 'home' || currentSection === 'none') return homePath(def.code);
  const base = sectionPath(targetLocale, currentSection);
  return itemSlug ? `${base}${itemSlug}/` : base;
}
