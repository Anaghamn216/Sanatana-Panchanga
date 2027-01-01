# Changelog

## v16.1 (wording update)
- Safe-wording pass (English + Kannada), display text only: no calculation, saved data or feature changed. Health and Finance no longer show 0–100 index numbers or bars; dosha shown in words, not percentages; condition names are care topics; "consult a doctor" and "licensed financial adviser" guidance added; Predictions and Learn disclaimers reworded.

## v16.1 — Settings: planet display, widget switch, add to home screen
- Settings → **Planets in the Kundali**: abbreviations (default), full names or realistic planet images (inline SVG, offline). Applies to every chart (D1–D60, Bhāva Chalita), the graha table and the aspect chips; tapping a planet still shows its Dṛṣṭi in every mode. Saved on the device as a preference.
- Settings → **Widgets & home screen**: widget On/Off (the widget page shows a "turned off" note when off), **Add app** and **Add widget** buttons with steps for iPhone, Android and computers. Browsers cannot create native phone widgets; "Add widget" puts the compact widget page on the home screen as its own icon.
- Feature demo now has 14 steps and covers Moon of the day, Purushartha, unknown birth time, planet display, widget switch and Add to Home Screen. What's New keeps v16.1 and v16.0; user guide updated.
- Privacy notice v1.3 lists the new preferences (chart style, planet display, widget on/off). They are not personal data; no re-consent is needed.
- Service worker v16.1.1 caches `js/home-settings.js`.

## v16.0 — Purushartha, unknown birth time, round icons, A4 print
- New **Purushartha / ಪುರುಷಾರ್ಥ** tab (replaces the Health & Finance tab; Health & Finance is kept unchanged inside it). Dharma, Artha, Kama and Moksha, each with four sub-tabs including a Timeline. Readings show chart factors, dasha and transit periods, positives, challenges, precautions, practical guidance, optional free or low-cost remedies and why the reading appears. Marriage matching stays in the Matching tab (a link is provided).
- **Print / Save as PDF** for the whole Purushartha tab: A4, light background, birth details, ayanamsa, date and disclaimer.
- Fix: the birth time is no longer pre-filled with 06:00 (also on Reset). New "unknown / approximate" option; time-dependent results (Lagna, houses, divisional charts, predictions, Purushartha) are hidden with a notice; QR creation is blocked for an unknown-time default profile.
- Fix: a manual UTC offset now shows a daylight-saving reminder.
- Fix: printing with the privacy notice open no longer repeats the notice on every page; pop-ups and toasts are not printed.
- Fix: "Erase all my data" and "Withdraw consent" now also clear the saved widget place.
- Fix: the "Moon of the day" card had pale text on a light background in the light theme (phase name, illumination, moon age, sign, nakshatra and week strip were almost invisible). It is now a night-sky card with light text in every theme and palette.
- One round inline SVG icon set on main tabs, sub-tabs and main buttons; labels kept; 44 px touch targets; icon-only buttons have aria-labels.
- Privacy notice v1.2 (in-app and `privacy.html`, English and Kannada) now mentions the unknown-time choice, the widget place and on-device Purushartha. No new data is collected and nothing is sent anywhere, so users are not asked for consent again.
- Added `tests/` (calculations and end-to-end flows) and the `.github/workflows/pages.yml` deploy workflow runs the calculation tests.
- Service worker v16.0.0 caches the new files (`css/v16.css`, `js/icons.js`, `js/pu-data.js`, `js/purushartha.js`). What's new keeps v16.0 and v15.5.
- Not changed: all calculations. Proposed safe-wording changes for the existing Health & Finance text are waiting for approval (see `WORDING-CHANGES-PROPOSED.md`).

## v15.5.5
- Fix: text, sub-tabs and welcome screen were invisible after switching light/dark or choosing another palette. Every palette now gets a complete colour set in both themes.
- Header, welcome screen, tabs, sub-tabs, inputs, tables and popups verified for contrast in all 12 palettes x light/dark.

## 15.5 — Cosmic Dark Luxury, foldables, widget, kundali-based hours, Health & Finance, unified colours
- Dark mode restyled as a glass dashboard ("Cosmic Dark Luxury"); layout tuned for small phones, Z Flip, Z Fold cover/inner and Apple foldable screens; orientation lock removed.
- Panchanga tab: scrollable 24-hour timings rated good / neutral / avoid (green / amber / red).
- New `widget.html`: installable home-screen widget page (today's Panchanga, Moon, current hour rating, hourly strip).
- Hours under "Today's sky on your birth chart" are rated per profile (hora lord, Moon, lagna, hour's rising sign).
- One colour family for splash, top bar, status bar (theme-color) and manifest; brighter, richer dark mode; What's new keeps only v15.5 and v15.0.
- Health & Finance: condition guide (14 conditions), possible tendencies, daily routine, season care, upcoming money periods. Settings sheet fixed in dark mode; rounded colour tabs.
- Royal Indigo & Antique Gold design system (Sacred Ivory / Royal Midnight tokens); tabs, sub-tabs and switches always visible. Earlier: muted palette, no glow or shine; night view with deep ink background and fine lattice pattern; readable rounded main and sub tabs in both views. What's new v15.5 lists every feature.
- New Health & Finance tab with profile selector, planetary health effects, precautions, Dhanvantari/Ayurveda remedies and a wealth outlook.

## 15.0 design & Panchanga update
- New visual identity (`css/theme.css`): night-sky indigo and parchment themes, gold rules, editorial underline tabs, a colour per Panchanga limb, redesigned splash and masthead. All Settings palettes, fonts and glass mode still work.
- Panchanga: choose **any date (1900–2150) and place**; ‹ › buttons step one day, optional time, Today button. Empty time = current time for today, sunrise for other days. Vara, sunrise/Rahu kala etc. follow the chosen local date.
- New **Moon of the day** card: phase drawn from the real Sun–Moon angle (waxing/waning shadow), illumination %, Moon age, next Full and New Moon, and a 7-day strip of phases (tap a day to jump to it).
- Fix: Panchanga headings no longer say "now" when another date is chosen; "Today & Tomorrow" and the personal card follow the chosen date.
- Settings → What's new now lists v15.0 (Latest) in English and Kannada; app version is v15.0.
- Service worker v15.0.0 caches the new stylesheet.

## 14.2 licensing update — 2026-12-17
- Full license texts for the QR libraries added in `licenses/`; third-party notices corrected, with the QR Code trademark credit.
- License links on the privacy page; license files cached for offline use and checked by the deploy workflow.
- In-app privacy notice version now matches privacy.html (v1.1). Service worker v14.2.1.

## 14.2 — 2026-12-17
- Private QR now carries the full Kundali of the default profile (9 grahas + Lagna), scrambled; the scanner sees results only, plus new "Full Kundali checks" verdicts. Old codes still scan.
- New large app icon in 96–1024 px, maskable 512/1024, Apple touch icon and SVG.
- Demo, feature notes, Learn text and privacy notice updated to match.

## 14.1 structure update
- The app is now a proper multi-file project: `index.html`, `css/` (2 files), `js/` (20 modules in a fixed load order) and `js/vendor/` — see README "Project structure".
- Strict Content-Security-Policy `script-src 'self'`: no inline scripts or inline event handlers anywhere.
- New app icon (Om inside a ring) in all sizes, including maskable and Apple touch icon.
- QR Matching: new Reset button (stops the camera, clears the scan result, pasted code and match forms, then refills from the default profile).
- Service worker v14.1.0 pre-caches every file; GitHub workflow checks every file, rejects inline scripts and syntax-checks the JavaScript.

## 14.0 stability & learning update
- Jyotisha: Charts are permanent at the top; sub-tabs (Grahas, Avakahada, Bhava, Dasha, Ashtakavarga, Yogas, Predictions, All) sit below.
- Learn: added a simple summary and rules for dignity, vargas, Dristi, Bhava Chalita, Jaimini karakas/AL/UL, Avakahada/Ghataka, Ashtakavarga, Predictions and QR matching.
- Security: profile data (storage, import, share link) is validated and clamped; hostile input tested (XSS, prototype pollution, oversize); anti-framing; no-referrer; debug hooks removed from production.
- Stability: crash guard toast, swipe left/right to change tabs, tap-delay removal, reduced-motion support.

## 14.0 final polish
- Settings re-organised: appearance and profile options on top; Privacy & data and Contact developer at the bottom.
- Feature Demo now has 9 steps (added Private QR Matching, Default Profile, Year Predictions, Privacy/Install); User guide updated.
- First-run consent notice no longer shows the developer e-mail (it stays in Settings, Contact developer and privacy.html).
- New Om (ॐ) app icon (vector favicon + PNG, maskable, Apple touch icon).
- No-jitter fixes: Settings keeps its scroll position when an option changes, toast moved to the bottom so it never covers the tabs, stable scrollbar gutter.

## v14.0 — 2026-12-16
- Default (main) profile: first saved profile becomes default; ⌂ to change; auto-loads and pre-fills Matching.
- Private QR matching: QR carries only a coded match key (checksum protected); scanner sees only Ashtakoota score, yogas, doshas and precautions.
- Predictions sub-tab (Jyotisha): pick a year → daśā–bhukti, Jupiter/Saturn/Rahu transits, Sāḍe Sāti and a category-wise reading (career, money, relationship, family/home, health, caution, advice).
- Privacy: first-run notice and consent (English/Kannada), Settings → Privacy & data (export, erase, withdraw consent), developer contact, standalone privacy.html, Content-Security-Policy with `connect-src 'none'`.
- Installable offline web app (PWA): manifest, service worker, icons.
- Fixes: English header/title, sideways scrolling on phones, Learn tab grid on narrow screens, What's new now shows only the latest notes in a dropdown (hidden by default).

## v13.1
- Enhanced print preview, marriage-life / D9 / Upapada insights in matching, precaution advisory.
