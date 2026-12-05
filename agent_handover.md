# Agent handover

Purpose: shared progress tracker between agent sessions for schichtfrei.com (static GitHub Pages site for the Schichtfrei app; the app itself lives in the `Schichtfrei` repo).

## Current state
- Product page `index.html` with live App Store link (id 6837805236), smart app banner, Open Graph image, JSON-LD `MobileApplication`.
- Scroll motion in `motion.js` + "motion" block in `style.css` (off with reduced motion).
- Sections: hero (two phones, floating chips), pain line, 3 steps, 5 feature rows (Gemeinsam, Scan, Umfragen, Börse, Schnell eintragen), extras grid, privacy (dark), audience tags, FAQ, final CTA.
- Phone images are rendered from `design/store/screenshots.html` in the app repo with headless Chrome (phone only, scale 2, transparent background), saved as WebP.
- Nunito self-hosted; no third-party requests.
- SEO: keyword set in title/description/h1/h2, `FAQPage` JSON-LD mirrors the visible FAQ, `robots.txt` + `sitemap.xml`.
- Android not live yet (Play URL 404); the page says "Android folgt".

## Open todos
- [ ] Swap the self-made App Store button for Apple's official badge (Apple marketing guidelines).
- [ ] Add a Google Play button when the Android app is live.
- [ ] Add schichtfrei.com to Google Search Console and submit `sitemap.xml`.
- [ ] Fill `StoreLinks.appStoreID = "6837805236"` in the iOS app so the rating row shows.

## Session log

### 2026-12-05 — branch `redesign/product-page` (copy and SEO)
- Goal: natural German copy, SEO keywords (geteilter Schichtkalender, Schichtplan teilen, Dienstplan, Schichtplaner, Gruppenkalender, Schichtdienst).
- Changed `index.html`: title, meta description, Open Graph and JSON-LD texts; h1 now starts with "Der geteilte Schichtkalender"; hero lead rewritten (no more "Dienstpläne übereinander"); intro head for the features section; "Für alle im Schichtdienst" replaces "nine to five"; smaller wording fixes; 2 new FAQ entries (Schichtplan teilen, allein als Schichtkalender) and a `FAQPage` JSON-LD built from the visible FAQ (keep both in sync). New `robots.txt` and `sitemap.xml`.
- Checks: JSON-LD parses, HTML parses, rendered desktop and 390 px.
- Open: submit the sitemap in Google Search Console once the page is live.

### 2026-12-05 — branch `redesign/product-page` (scroll motion)
- Goal: scroll motion on the start page.
- Changed: `motion.js` (replaces the inline script): reveal on enter, scroll values `--sp` (page), `--hp` (hero), `--p` (each `[data-par]` element) as CSS custom properties, updated in one `requestAnimationFrame` per scroll. `style.css` "motion" block: hero entrance (copy rises, phones swing in, chips pop, highlighter draws), hero parallax while scrolling away, pain text fills line by line, feature/privacy phones drift up and straighten, staggered copy and ticks, highlighter draw on every h2, icon/number/tag pops, progress bar under the nav. Parallax uses the `translate`/`rotate`/`scale` properties so it composes with the entrance `transform`.
- Off with `prefers-reduced-motion`; without JS all content shows.
- Checks: scrolled screenshots at 8 positions via Chrome DevTools Protocol (headless Chrome, 1280 × 820); 26 of 27 reveals fired by the FAQ (the last one is the final CTA below).

### 2026-12-05 — branch `redesign/product-page`
- Goal: put the live App Store link on the site and turn the start page into a real product page.
- Changed: `index.html` (new page), `style.css` (new home styles, legal page styles kept), `img/` (6 phone screens, `og.jpg`), `fonts/` (Nunito woff2 + OFL), `README.md`, this file.
- Checks: rendered at 1280, 800 and 390 px wide and in dark mode with headless Chrome; HTML parses; legal pages share the stylesheet unchanged.
- Open: official App Store badge, Play button later.
