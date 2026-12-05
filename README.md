# schichtfrei.com

Static website for the Schichtfrei app, served by GitHub Pages at https://schichtfrei.com.

- `index.html`: product page (hero, how it works, features with app screens, privacy, FAQ, App Store links)
- `style.css`: styles for all pages (light and dark mode)
- `img/phone-*.webp`: app screens in a phone frame, rendered from `design/store/screenshots.html` in the app repo (phone only, no poster); `img/og.jpg`: social preview (1200 × 630, cut from the store header image)
- `fonts/nunito.woff2`: self-hosted Nunito (Latin subset, variable weight; licence in `fonts/OFL.txt`), so no request goes to Google Fonts
- `datenschutz.html`, `impressum.html`, `nutzungsbedingungen.html`: legal pages; the app links to these
- `CNAME`: custom domain for GitHub Pages

App Store: https://apps.apple.com/de/app/schichtfrei-schichtkalender/id6837805236 (app id 6837805236, also in the `apple-itunes-app` meta tag for Safari's smart banner). Add a Google Play button once the Android app is live.

Edit a page directly on GitHub (pencil icon); the site updates within a minute or two.
