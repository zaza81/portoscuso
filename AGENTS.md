# AGENTS.md — Portoscuso Civic & Tourism Portal

Non-profit static web portal for Portoscuso (Sulcis, Sardinia), built with Astro, TypeScript, pure CSS design tokens, and zero runtime backend.

## Commands

- `npm run dev` — start local dev server (`http://localhost:4321`)
- `npm test` — run Vitest unit tests (`freshness`, `ical`, `osm`)
- `npm run build` — run `astro check`, static `astro build`, and `_build-reports/health-report.json`
- `npm run sync:events` — fetch configured Top Account iCal feeds (`src/data/entities.json`) with last-known-good protection
- `npm run sync:osm` — fetch Portoscuso POIs from OpenStreetMap Overpass API with last-known-good protection

## Non-Negotiable Product & Architecture Rules

1. **Section priority order:** `Eventi` → `Attività` → `Guida e Storia` → `Informazioni` (waste sorting lives inside `Informazioni`).
2. **Automatic expiration (`INV-1`):** every `EventRecord` must have `endDate`; never render expired events in active listings. **Owner's request, 2026-12-28:** never delete an event once it is over: its page, pictures and video stay at the same address marked "Evento concluso", in the sitemap and in the separate "Eventi passati" section below the upcoming events (`getPastEvents`), never among those to come. Always route events through `src/lib/content/index.ts`.
3. **Zero server / zero cookies / zero ads (`INV-2`, `INV-4`):** never add a runtime DB, third-party font CDN, ads, affiliate links, or Google Maps iframe. Use plain external links for maps and preserve the non-profit, zero-advertising civic mission. **Only exception (owner's request, 2026-12-23):** Google Analytics 4 in `src/components/Analytics.astro`, off until an id is set in `src/data/site.json` and never loaded before the visitor accepts; keep ad features disabled.
4. **Impartial OSM directory (`INV-5`, `INV-7`):** never add paid/featured flags or commercial sorting to `BusinessListing`; always keep the OpenStreetMap ODbL attribution. **Owner's request, 2026-12-24:** no invitations or links to edit OpenStreetMap; people write to `contactEmail` (`src/data/site.json`). Verified corrections go in `src/data/business-corrections.json`, which wins over the synced data.
5. **Freshness metadata (`INV-6`):** every `PracticalGuide` requires `updatedAt`, `sourceEntity`, and `reviewBy` (`rivedere_entro`) validated by Zod in `src/content/config.ts`.
6. **Extensible i18n (`INV-8`):** add new languages via `src/i18n/locales.json` + dictionary + `src/content/*/<locale>/` without changing layout/routing code. The bare address always opens the Italian home (owner's request, 2026-12-31); `LanguageHint.astro` offers the others there.
7. **Design System (`DESIGN.md`):** follow `_bmad-output/initiative-portale-turistico-portoscuso/ux-system-portale-turistico-portoscuso/DESIGN.md` (*Pietra, Mare e Orizzonte* — warm Portoscuso stone `#F5F1E8`, deep sea `#0F2537`, trachyte `#8F6A48`, editorial serif display, fine SVG icons, zero UI emojis, WCAG 2.1 AA contrast).
8. **One card format (owner's request, 2026-12-23):** every listing uses `src/components/Card.astro` (picture, date or category, title, place, text, details, links). Do not write card markup by hand in pages.
9. **Event pictures (organizer's permission, 2026-12-24):** posters, photos and videos published by [Portoscuso in Festa](https://www.facebook.com/portoscusoinfesta) may be hosted here, with credit and a link to the original post. This does not cover posts it shares from others or pictures signed by someone else. No recognizable children. Videos go in `public/video/` without audio. One listing per event: merge duplicates and redirect the old address in `astro.config.mjs`.

10. **Links and search titles (owner's request, 2026-12-28):** detail pages end with `src/components/RelatedPages.astro` (choices in `src/lib/related.ts`). Titles and descriptions go through `src/lib/seo.ts`: town named once, 65 and 160 characters at most. When a title does not fit, add `seoTitle` to the page's Markdown. The home answers the search "portoscuso" (owner's request, 2026-12-29): keep the name first in its title, description and `h1`, and `src/components/TownIntro.astro` with facts taken from the guides.

## Planning & Specs

Active BMad v7 initiative lives under `_bmad-output/initiative-portale-turistico-portoscuso/` (PRD, `DESIGN.md`, `EXPERIENCE.md`, Architecture Spine, territorial field data, and `tickets/tickets.toml`). These planning folders stay on the owner's computer and are git-ignored; the public repository does not contain them.
