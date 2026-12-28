import type { APIRoute } from 'astro';
import { LOCALES, switchLocalePath, type SectionKey } from '../i18n';
import {
  getActiveEvents,
  getAlternateSlugs,
  getGuidesByLocale,
  getPastEvents,
  getPlacesByLocale,
} from '../lib/content';

interface Page {
  section: SectionKey | 'home';
  slugs?: Record<string, string>;
  lastmod?: string;
}

/** One entry per page and language, each listing its translations (hreflang). */
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('http://localhost:4321');
  const pages: Page[] = [
    { section: 'home' },
    ...(['events', 'activities', 'guide', 'info', 'about', 'submitEvent'] as const).map((section) => ({ section })),
    ...[...getActiveEvents(), ...getPastEvents()].map((event) => ({
      section: 'events' as const,
      slugs: Object.fromEntries(LOCALES.map((loc) => [loc.code, event.slug])),
    })),
  ];
  for (const entry of await getPlacesByLocale('it')) {
    pages.push({ section: 'guide', slugs: await getAlternateSlugs(entry), lastmod: entry.data.updatedAt });
  }
  for (const entry of await getGuidesByLocale('it')) {
    pages.push({ section: 'info', slugs: await getAlternateSlugs(entry), lastmod: entry.data.updatedAt });
  }

  const urls = pages.flatMap(({ section, slugs, lastmod }) => {
    const versions = LOCALES.filter((loc) => !slugs || slugs[loc.code]).map((loc) => ({
      code: loc.code,
      href: new URL(switchLocalePath(loc.code, section, slugs?.[loc.code]), origin).href,
    }));
    const fallback = versions.find((v) => v.code === 'en');
    const links = [...versions, ...(fallback ? [{ code: 'x-default', href: fallback.href }] : [])]
      .map((v) => `<xhtml:link rel="alternate" hreflang="${v.code}" href="${v.href}"/>`)
      .join('');
    return versions.map(
      (v) => `  <url><loc>${v.href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${links}</url>`,
    );
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
