import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { guideRehypePlugins } from './src/lib/rehype-links.mjs';

const siteConfig = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf8'));
const publicUrl = process.env.SITE_URL || siteConfig.url ? new URL(process.env.SITE_URL || siteConfig.url) : null;
// The site may live in a subfolder (GitHub Pages); the local dev server always stays at the root
const base = publicUrl && !process.argv.includes('dev') ? publicUrl.pathname.replace(/\/?$/, '/') : '/';

export default defineConfig({
  // Public address, used for canonical, hreflang, sitemap, sharing tags and structured data (src/data/site.json)
  site: publicUrl?.origin,
  base,
  output: 'static',
  // The guide to OpenStreetMap was removed on 2026-12-24: its old addresses lead to the activities
  redirects: {
    '/it/informazioni/aggiorna-su-osm/': `${base}it/attivita/`,
    '/en/information/update-on-osm/': `${base}en/activities/`,
    '/de/informationen/openstreetmap-aktualisieren/': `${base}de/erleben/`,
    '/fr/informations/mettre-a-jour-openstreetmap/': `${base}fr/a-faire/`,
    // The Pro Loco Christmas programme was merged into the general one on 2026-12-24.
    // Once that has expired (after 2027-01-09), point these to the events lists.
    '/it/eventi/programma-natalizio-pro-loco/': `${base}it/eventi/portoscuso-in-festa-natale-2026/`,
    '/en/events/programma-natalizio-pro-loco/': `${base}en/events/portoscuso-in-festa-natale-2026/`,
    '/de/veranstaltungen/programma-natalizio-pro-loco/': `${base}de/veranstaltungen/portoscuso-in-festa-natale-2026/`,
    '/fr/evenements/programma-natalizio-pro-loco/': `${base}fr/evenements/portoscuso-in-festa-natale-2026/`,
  },
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // The stylesheet is small: inside the page it saves a request that would delay the first paint
    inlineStylesheets: 'always',
  },
  markdown: {
    rehypePlugins: guideRehypePlugins(base),
  },
});
