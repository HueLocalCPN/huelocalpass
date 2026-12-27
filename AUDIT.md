# HueLocal: audit and first refinement pass
Architecture: static GitHub Pages; index.html (inline CSS/JS, Tailwind CDN), translations.js, huelocal-{fx,pages,entitlements}.js, huelocal-fx.css; separate index-night.html, languages.html, qr-scan.html.

Visual issues: green/yellow differ from the logo; navy top bar; centred hero in pill/card frames; background image, orbs, petals, intro, tilt, scroll reveals.
Risks: ~226 KB single HTML file; Tailwind play CDN; hero video on a third-party host; index-night.html duplicates much of index.html.

Changed: index.html, translations.js (VI/EN hero), huelocal-fx.js (intro off), huelocal-refine.css (new).
Not yet done: redesign of sections A-G, navigation, typography across the page, night/language/QR pages, other 8 languages' hero text, image optimisation, removal of dead effect code (only hidden/disabled).
Tested (headless Chromium, locally compiled Tailwind, external requests blocked): no horizontal overflow at 360-1920; hero QR button opens qr-scan.html.
Not tested: camera scanning, passport, membership, maps/GPS, AI companion, modals, forms, mobile menu, language switching.

## Green Tourism pass
Changed: index.html (Green section), translations.js (VI/EN hg* keys), huelocal-refine.css. Tour selector, booking buttons and CTA kept.
Tested in headless Chromium with locally compiled Tailwind, external requests blocked: no horizontal overflow at 360-1920; tour tab 2 switches.
Not tested: booking form, passport, QR/camera, GPS, maps, AI companion, CMS, referral, membership, language switching.
Not done: other homepage sections, night/QR/language pages, hg* text in the other 8 languages (they show Vietnamese).
To verify: "300-year" craft village and emissions wording in the existing tour text; doivongcanh.jfif appears not to match its file name.
