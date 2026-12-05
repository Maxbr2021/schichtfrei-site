# Agent handover

Purpose: shared progress tracker between agent sessions for schichtfrei.com (static GitHub Pages site for the Schichtfrei app; the app itself lives in the `Schichtfrei` repo).

## Current state
- Product page `index.html` with live App Store link (id 6837805236), smart app banner, Open Graph image, JSON-LD `MobileApplication`.
- Sections: hero (two phones, floating chips), pain line, 3 steps, 5 feature rows (Gemeinsam, Scan, Umfragen, Börse, Schnell eintragen), extras grid, privacy (dark), audience tags, FAQ, final CTA.
- Phone images are rendered from `design/store/screenshots.html` in the app repo with headless Chrome (phone only, scale 2, transparent background), saved as WebP.
- Nunito self-hosted; no third-party requests.
- Android not live yet (Play URL 404); the page says "Android folgt".

## Open todos
- [ ] Swap the self-made App Store button for Apple's official badge (Apple marketing guidelines).
- [ ] Add a Google Play button when the Android app is live.
- [ ] Fill `StoreLinks.appStoreID = "6837805236"` in the iOS app so the rating row shows.

## Session log

### 2026-12-05 — branch `redesign/product-page`
- Goal: put the live App Store link on the site and turn the start page into a real product page.
- Changed: `index.html` (new page), `style.css` (new home styles, legal page styles kept), `img/` (6 phone screens, `og.jpg`), `fonts/` (Nunito woff2 + OFL), `README.md`, this file.
- Checks: rendered at 1280, 800 and 390 px wide and in dark mode with headless Chrome; HTML parses; legal pages share the stylesheet unchanged.
- Open: official App Store badge, Play button later.
