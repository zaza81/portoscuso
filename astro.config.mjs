import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

const siteConfig = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf8'));
const publicUrl = process.env.SITE_URL || siteConfig.url ? new URL(process.env.SITE_URL || siteConfig.url) : null;
// The site may live in a subfolder (GitHub Pages); the local dev server always stays at the root
const base = publicUrl && !process.argv.includes('dev') ? publicUrl.pathname.replace(/\/?$/, '/') : '/';

/** Internal links written in the Markdown guides follow the same subfolder. */
function rehypeBaseLinks() {
  const visit = (node) => {
    if (node.tagName === 'a' && /^\/(?!\/)/.test(node.properties?.href ?? '')) {
      node.properties.href = base + node.properties.href.slice(1);
    }
    node.children?.forEach(visit);
  };
  return visit;
}

const PHONE = /^(?:\+39[\d ]+|800 \d{3} \d{3}|112|116117|1533)$/;

/** Turns phone numbers written as inline code in the guides into tap-to-call links. */
function rehypePhoneLinks() {
  const visit = (node) => {
    if (!node.children || node.tagName === 'a' || node.tagName === 'pre') return;
    node.children = node.children.map((child) => {
      const text = child.tagName === 'code' && child.children?.[0]?.value;
      if (text && PHONE.test(text)) {
        return {
          type: 'element',
          tagName: 'a',
          properties: { href: `tel:${text.replace(/[^\d+]/g, '')}` },
          children: [child],
        };
      }
      visit(child);
      return child;
    });
  };
  return visit;
}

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
    rehypePlugins: [rehypePhoneLinks, rehypeBaseLinks],
  },
});
