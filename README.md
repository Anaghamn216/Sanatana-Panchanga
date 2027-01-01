# ಸನಾತನ ಪಂಚಾಂಗ · Sanatana Panchanga

Offline Vedic astrology and panchanga web app in **English and Kannada** — a small static site (HTML + CSS + JavaScript files, no build step) that runs entirely in your browser. No server, no account, no tracking.

**Version 16.1** · Installable (PWA) · Works offline · MIT licensed

## Features
- **Panchanga** — today's vara, tithi, nakshatra, yoga, karana, sunrise/sunset, transits, personal day reading on your birth chart.
- **Jyotisha** — horoscope with North/South charts, grahas, Avakahada, Bhāva Chalita, Vimshottari daśā, Aṣṭakavarga, yogas & doshas, **Predictions** (pick a year → daśā–bhukti, Jupiter/Saturn/Rahu transits, Sāḍe Sāti and a category-wise reading).
- **Purushartha** — Dharma (education, exams & skills, mentors & duties), Artha (career, jobs & business, income & wealth), Kama (relationship, marriage, family) and Moksha (inclination, sadhana, pilgrimage), each with a Timeline, plus **Health & Finance**. Every reading lists the chart factors used, dasha and transit periods, positives, challenges, precautions, practical guidance, optional free remedies and why it appears. Marriage matching stays in the Matching tab. **Print / Save as PDF** prints the whole tab on A4.
- **Settings** — planet display in the Kundali (abbreviations, full names or realistic planet images), widget on/off, and Add to Home Screen (app and widget) with steps for iPhone, Android and computers.
- **Unknown birth time** — leave the time empty or tick "unknown / approximate"; results that need the exact time are hidden with a note.
- **Matching** — 36-guṇa Ashtakoota, Manglik, 7th-house / D9 / Upapada insights, and **private QR matching** (below).
- **Profiles** — save many; the first one is your **default (main) profile** (⌂ to change). It auto-loads and pre-fills Matching.
- **Learn** tab, print/PDF, light/dark themes, many palettes and fonts.

## Private QR matching
1. Mark your profile's gender (Male = groom, Female = bride) and keep it as the default profile.
2. *Matching* tab → **My QR** is generated from the default profile. It carries the full Kundali (9 grahas + Lagna), role, ayanāṁśa and optional name, scrambled. No birth date, time or place is stored. Scrambling is **not encryption**: the source is public, and a decoded chart allows birth details to be estimated.
3. The other person scans it (camera, uploaded image or pasted code). Their default profile is matched against it.
4. They see **only** the score, yogas, doshas, full-Kundali verdicts and precautions — no chart is displayed. Old v14 codes still scan; new codes need v14.2.

## Privacy and the DPDP Act, 2023
All processing happens on the user's device for the user's own purposes. The app is built to follow the principles of India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 (notified 13–14 Nov 2025; notice/consent/rights provisions commence 13–14 May 2027):

| Requirement | How the app handles it |
|---|---|
| Notice (s.5, Rule 3) | First-run notice in English **and** Kannada (an Eighth Schedule language), plus [`privacy.html`](privacy.html): what data, why, where, rights, grievance route, Data Protection Board |
| Consent (s.6) | Explicit "I agree / No thanks" on first launch; declining still lets you calculate but **nothing personal is saved** |
| Withdraw consent (s.6(4)) | Settings → Privacy & data → Withdraw consent (erases saved personal data) — as easy as giving it |
| Access / correction / erasure (s.11–12) | Export my data · edit & re-save profile · Erase all my data |
| Grievance (s.13) | Settings → Contact developer · `Anaghamn621@gmail.com` · resolution within the legal limit (≤ 90 days) |
| Children (s.9) | Notice asks for parent/guardian consent for anyone under 18 |
| Security safeguards | No network use: Content-Security-Policy `connect-src 'none'`, no analytics, no third-party requests; QR stores no birth date, time or place (it does carry the scrambled chart) |

> This is a technical summary, **not legal advice**. If you distribute the app commercially or add any server-side processing, review your obligations as a Data Fiduciary with a qualified lawyer.

## Tests
```bash
node tests/calc.test.js                         # calculations (no dependencies)
npm i playwright && npx playwright install chromium
node tests/flows.test.js                        # flows: EN/KN, light/dark, 360px/desktop, offline install, print
OLD_DIR=/path/to/v15.5-tree node tests/flows.test.js   # also tests updating from v15.5 with saved profiles
```
`pdftotext`/`pdfinfo` (poppler) are used for the print checks; those checks are reported as skipped if missing. Tests need a browser engine only for the flow tests; the app itself never uses the network.

## Run locally
Just open `index.html` — or serve the folder for the installable/offline version:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy to GitHub Pages
1. Create a repository and push this folder to the `main` branch.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. The workflow `.github/workflows/pages.yml` checks the files (and that no external resource was added) and publishes the site at `https://<your-user>.github.io/<repo>/`.

Open the site once online; afterwards it works fully offline and can be installed (Settings → Contact developer → *Install app*, or the browser's install button).

### Updating
Edit the file for the part you are changing (see the table below), bump `VERSION` in `sw.js` (v16.0.0 for app v16.0) (so phones fetch the new copy) and `APP_VERSION` in `js/shell.js`, add a line to `CHANGELOG.md`, push. If you add or rename a file, add it to `index.html` (script order matters) and to `ASSETS` in `sw.js`.

## Project structure
```
index.html            page markup + the ordered list of scripts
css/styles.css        base styles, themes, layout, components
css/features.css      QR matching, predictions, privacy/consent, polish
css/theme.css         v15 design layer (masthead, tabs, cards, Moon card, splash)
css/widget.css        home-screen widget page
css/v16.css           v16: icons, Purushartha, unknown-time notes, A4 print
js/vendor/            qrcode-generator (MIT), jsQR (Apache-2.0)  — third party, unmodified
js/engine.js          astronomy, panchanga and Ashtakoota maths
js/names.js           planet / sign / nakshatra names (English, Kannada)
js/strings.js         all UI text (English, Kannada)
js/core.js            helpers, theme, tabs, city selects, matching form
js/charts.js          SVG charts, Shodashavarga (D1–D60), Bhava Chalita
js/jyotisha.js        horoscope result, Avakahada, Ashtakavarga, sub-tabs
js/profiles.js        birth form and saved-profile management
js/today.js           today's panchanga, gochara, dasha roadmap
js/matching.js        matching screen
js/shell.js           Learn, language, tab indicator, Settings, demo, version
js/extras.js          gender, reset, gotra helpers
js/match-rules.js     extra match rules, couple-level yogas and doshas
js/learn.js           Learn-tab rules and the yogas card
js/ui-extras.js       matching reset, profile swipe, welcome screen
js/privacy.js         privacy notice, consent, data rights (DPDP Act, 2023)
js/predictions.js     yearly predictions
js/default-profile.js default (main) profile
js/qr-match.js        private QR key, QR draw/scan, private result, QR reset
js/safety.js          input validation, crash guard, print handler
js/panlib.js          shared panchanga helpers (hourly, widget)
js/hourly.js          24-hour timings
js/health.js          Health & Finance (shown inside Purushartha)
js/icons.js           one round inline SVG icon set and planet images
js/home-settings.js   Settings: planet display, widget on/off, add to home screen
js/pu-data.js         Purushartha text and rules data (English, Kannada)
js/purushartha.js     Purushartha tab, readings, timelines and print
js/widget.js          home-screen widget page script
js/init.js            start-up
widget.html           installable widget page
tests/                automated tests (see below)
```
The scripts are plain (non-module) scripts that share one global scope, loaded in the order listed in `index.html` — keep that order. A strict Content-Security-Policy (`script-src 'self'`) blocks inline scripts, so there are no inline event handlers.

## Files
| File | Purpose |
|---|---|
| `index.html`, `css/`, `js/` | The app (see structure above) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline cache and installability |
| `privacy.html` | Standalone privacy notice (EN + ಕನ್ನಡ) |
| `.github/workflows/pages.yml` | Checks (required files, no external requests, no inline scripts, JS syntax, calculation tests) and deploys to GitHub Pages. Included in this release; add it if your repository does not have it |
| `LICENSE` | MIT license for this app |
| `THIRD_PARTY_NOTICES.md`, `licenses/` | Credits and full license texts for qrcode-generator (MIT) and jsQR (Apache-2.0) |

## Accuracy and disclaimer
Planetary positions use compact Keplerian/Meeus-style series (Lahiri / Raman / Sāyana ayanāṁśa). Readings are traditional rule-based guidance for **education and reflection only** — not a prediction or guarantee, and not medical, legal or financial advice. For health consult a doctor; for money a licensed adviser.

## Contact
Developer: **Anaghamn621@gmail.com** — feedback, bug reports, data-protection requests and grievances.

- `manifest-widget.webmanifest` belongs to `widget.html` (home-screen widget page).
