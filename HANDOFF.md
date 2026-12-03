# Handoff: apps

Shared notes for every AI that works here (Claude Code, Codex, Antigravity, Developer Tools). Read this first. After every change, rewrite **Now** and add a **Log** entry at the top. No keys, tokens, passwords or personal data.

## Now

- **State:** How-to guides for 8 Android apps (`guides/<slug>/guide.md` + `shots/`, format in `GUIDE-FORMAT.md`) and the website built from them in `docs/` by the Developer Tools dashboard (Guides screen). Git repo on `main` with `origin` set; published once (2026-11-10 23:02, `fd0dcb3`). Pages workflow uploads `docs/` only.
  - AppLock pictures (2026-11-10 23:10): `03-permissions.png`, `05-accessibility-disclosure.png`, `06-lock-apps.png` and `07-intruder-photos.png` were one identical capture of the Unit Converter app (taken 22:48 while that app was on the emulator) and went live with the 23:02 publish. Fixed locally: 03 is the real Permissions picture again, and 05–07 are real AppLock screens captured 23:50 from a current debug build (`io.github.varian1.applock`, versionCode 6) on emulator m3test; `docs/` is rebuilt. Not committed or pushed, so the live site still shows the wrong pictures.
  - About those three pictures: `06-lock-apps.png` has "t" typed in the search field (it keeps an old `com.applock` test install out of the list; the rows are the developer's own apps). `07-intruder-photos.png` shows three plain silhouette sample pictures drawn for the guide, not camera photos (the emulator's front camera only gives the Android test pattern), and its captions are package IDs because the app shows those for these entries today. 05–07 are 720×1600; 01–04 are 720×1280.
  - That rebuild also carries site changes still being worked on in Developer Tools (QR code, share links); look at the Publish… file list before confirming.
- **Privacy policies moved here (2026-12-02):** the 16 policy pages from `varian1.github.io` now live in `privacy/<slug>.html` (guide slugs; plus `battery-monitor`, `photo-metadata-viewer`, `ruler-measurement-tools`, `photo-image-toolkit-terms`), and Build copies them to `docs/privacy/` → `https://kitvarastudio.github.io/privacy/<slug>.html`. All guide Privacy links (every language) point there. TapLock's policy moved here too on 2026-12-03 as `privacy/taplock.html` (the live, committed text from `~/dev/LockAppOnlyWeb`; that repo's uncommitted edits wait on a TapLock release and go into `privacy/taplock.html` then). The old site's pages are turned into redirects locally in `~/dev/LOCKAPP ONLY PRIVACY POLICY/varian1.github.io` (not pushed; push only after this site is published). `config.json` and `app-ads.txt` stay on the old site (apps and AdMob read them there). Each app repo's `site/privacy.html` "keep in sync" copy now syncs with `privacy/` here.
- **Next:** Developer: Publish… from the dashboard to correct the live AppLock page; set the support email in `site.json` (Guides → Site details). Fill the 18 "Needs screenshot" slots (Steady and Text Toolkit have no pictures yet; AppLock has none left). The emulator now has a debug `io.github.varian1.applock` install set up with the standard test PIN (it needs Metro from "AppLock Without Dashboad" to start); use it to retake `04-settings.png`.
- **Not verified:** Guide claims the writers could not confirm: QR and Unit Converter Premium purchase (not active in current builds); Photo Toolkit background removal on a real Android phone; AppLock intruder photo / fake crash / disguise; TapLock interstitial timing; Steady and Text Toolkit ads (ad units blank / ads off). Pictures to retake: AppLock `04-settings.png`, TapLock `02-setup.png` (older builds), TapLock shots show a test-ad banner, QR `03-link.png` shows a real shortener domain.

## Log

Older entries are in `HANDOFF-archive.md`, newest first. Read it only when you need that history.

<!-- Newest first. Each entry looks like this (without the leading spaces):
    ### YYYY-MM-DD HH:MM · <tool> · <model> · <short title>
    - **Changed:** what and why
    - **Files:** paths
    - **Checked:** commands run and their results, or "not run"
    - **Next:** what the next AI should do
-->

### 2026-12-03 20:30 · Developer Tools · Saved the ocrscanner guide (vi)
- **Changed:** Saved the vi translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.vi.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-03 20:28 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/steady/index.html`, `M docs/battery-monitor/index.html`, `M docs/currency-converter/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/steady/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/steady/index.html`, `M docs/fr/currency-converter/index.html`, `M docs/fr/index.html`, `M docs/fr/steady/index.html`, `M docs/hi/currency-converter/index.html`, `M docs/hi/index.html`, `M docs/hi/steady/index.html`, `M docs/id/currency-converter/index.html`, `M docs/id/index.html`, `M docs/id/steady/index.html`, `M docs/index.html`, `M docs/it/currency-converter/index.html`, `M docs/it/index.html`, `M docs/it/steady/index.html`, `M docs/ja/currency-converter/index.html`, `M docs/ja/index.html`, `M docs/ja/steady/index.html`, `M docs/ko/currency-converter/index.html`, `M docs/ko/index.html`, `M docs/ko/steady/index.html`, `M docs/metadata-viewer/index.html`, `M docs/ms/currency-converter/index.html`, `M docs/ms/index.html`, `M docs/ms/steady/index.html`, `M docs/nl/currency-converter/index.html`, `M docs/nl/index.html`, `M docs/nl/ocrscanner/index.html`, `M docs/nl/search.json`, `M docs/nl/steady/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-12-03 20:28 · Developer Tools · Saved the ocrscanner guide (tr)
- **Changed:** Saved the tr translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.tr.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-03 20:45 · Claude Code · claude-opus-5-5 · Steady guide links its privacy policy
- **Changed:** Steady's Privacy section had no policy link and an empty `privacy:` field, though `privacy/steady.html` is live. In all 19 languages the Privacy paragraph now ends with a sentence linking `https://kitvarastudio.github.io/privacy/steady.html`, and the field holds the URL. Rebuilt `docs/` (also picks up the 20:23 ocrscanner nl save).
- **Files:** `guides/steady/guide*.md`, `docs/`.
- **Checked:** every `docs/**/steady/index.html` has the link once. Not published.
- **Next:** Developer: Guides → Publish… (carries this, the Currency Converter link and the 20:20 card pictures).

### 2026-12-03 20:23 · Developer Tools · Saved the ocrscanner guide (nl)
- **Changed:** Saved the nl translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.nl.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-03 20:35 · Claude Code · claude-opus-5-5 · Currency Converter guide links its privacy policy
- **Changed:** the live guide said "A privacy policy is not published yet" with no link, though `privacy/currency-converter.html` is live since the 2026-12-02 move (the guide was written before it). In all 19 languages that sentence now links `https://kitvarastudio.github.io/privacy/currency-converter.html`, and the empty `privacy:` field holds the URL. Rebuilt `docs/`. (The app's own About link, `varian1.github.io/currency-converter/privacy.html`, also answers 200.)
- **Files:** `guides/currency-converter/guide*.md`, `docs/`.
- **Checked:** every `docs/**/currency-converter/index.html` has the link once; no page in `docs/` says "not published yet". Not published.
- **Next:** Developer: Guides → Publish… (also carries the 20:20 card pictures). Steady's missing link: fixed at 20:45.

### 2026-12-03 20:20 · Claude Code · claude-opus-5-5 · Card pictures for Battery Monitor and Photo Metadata Viewer
- **Changed:** both guides had no `shots/card.png`, so their landing cards had no picture and their pages no share picture (`og.jpg` is made from the card). Imported each app's first framed store screenshot `store/screenshots/phone-01.png` as `card.png` (720×1280, like the other 13). Rebuilt `docs/`.
- **Files:** `guides/{battery-monitor,metadata-viewer}/shots/card.png`, `docs/` (incl. `docs/<slug>/shots/card.{png,webp}`, `og.jpg`).
- **Checked:** `docs/index.html` has 15 card pictures; both guide pages carry `og:image`. The icons (20:11 entry) were in the 20:13 publish.
- **Next:** Developer: Guides → Publish…. Build still warns: battery-monitor is missing step pictures `01-dashboard.png`, `02-history-charts.png`, `03-charging-log.png`; metadata-viewer `01-metadata.png`, `02-clean-copy.png` (raw captures exist in each project's `store/screenshots/raw/`).

### 2026-12-03 20:13 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/ar/taplock/index.html`, `M docs/battery-monitor/index.html`, `M docs/de/index.html`, `M docs/de/taplock/index.html`, `M docs/es/index.html`, `M docs/es/taplock/index.html`, `M docs/fr/index.html`, `M docs/fr/taplock/index.html`, `M docs/hi/index.html`, `M docs/hi/taplock/index.html`, `M docs/id/index.html`, `M docs/id/taplock/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/it/taplock/index.html`, `M docs/ja/index.html`, `M docs/ja/taplock/index.html`, `M docs/ko/index.html`, `M docs/ko/taplock/index.html`, `M docs/metadata-viewer/index.html`, `M docs/ms/index.html`, `M docs/ms/taplock/index.html`, `M docs/nl/index.html`, `M docs/nl/taplock/index.html`, `M docs/privacy/index.html`, `M docs/pt/index.html`, `M docs/pt/taplock/index.html`, `M docs/ru/index.html`, `M docs/ru/taplock/index.html`, `M docs/taplock/index.html`, `M docs/th/index.html`, `M docs/th/taplock/index.html`, `M docs/tl/index.html`, `M docs/tl/taplock/index.html`, `M docs/tr/index.html`, `M docs/tr/taplock/index.html`, `M docs/vi/index.html`, `M docs/vi/taplock/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-12-03 20:11 · Claude Code · claude-opus-5-5 · App icons for Battery Monitor and Photo Metadata Viewer
- **Changed:** both guides had no `shots/` folder, so their landing cards and guide pages showed no icon. Imported each app's 512 px Play icon through the dashboard's Import route (scaled to 192 px): `battery-monitor` from `~/dev/battery-monitor/store/icon/play-icon-512.png`, `metadata-viewer` from `~/dev/metadata-viewer/assets/icon/play-store-512.png`. Rebuilt `docs/`.
- **Files:** `guides/battery-monitor/shots/icon.png`, `guides/metadata-viewer/shots/icon.png`, `docs/`.
- **Checked:** both icons 192×192 PNG; `docs/index.html` now has 15 card icons (all guides); both copied to `docs/<slug>/shots/`.
- **Next:** Developer: Guides → Publish… so the live site shows them. These two guides still have no card picture or screenshots.

### 2026-12-03 20:05 · Claude Code · claude-opus-5-5 · TapLock and Battery Monitor guides link to the new privacy pages
- **Changed:** added `privacy/taplock.html` (TapLock's live policy from `~/dev/LockAppOnlyWeb` HEAD, restyled like the other policy pages); the TapLock guide (19 languages) and the Battery Monitor guide now link to `https://kitvarastudio.github.io/privacy/taplock.html` and `.../battery-monitor.html` instead of varian1.github.io. Rebuilt `docs/` from the dashboard.
- **Files:** `privacy/taplock.html`, `guides/taplock/guide*.md`, `guides/battery-monitor/guide.md`, `docs/`.
- **Checked:** no varian1.github.io privacy link left in `guides/` or `docs/`; `docs/privacy/taplock.html` built and listed on `docs/privacy/index.html`.
- **Next:** Developer: Guides → Publish…; then change TapLock's privacy URL in Play Console (and in the app at its next release).

### 2026-12-03 19:59 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/applock/index.html`, `M docs/apps.json`, `M docs/ar/index.html`, `M docs/battery-monitor/index.html`, `M docs/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/search.json`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/search.json`, `M docs/file-converter/index.html`, `M docs/fr/applock/index.html`, `M docs/fr/currency-converter/index.html`, `M docs/fr/index.html`, `M docs/fr/ocrscanner/index.html`, `M docs/fr/photo-image-toolkit/index.html`, `M docs/fr/qr-barcode-toolkit/index.html`, `M docs/fr/search.json`, `M docs/fr/steady/index.html`, `M docs/fr/taplock/index.html`, `M docs/fr/text-toolkit/index.html`, `M docs/fr/unit-converter/index.html`, `M docs/fr/virtual-button/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/id/ocrscanner/index.html`, `M docs/id/search.json`, `M docs/index.html`, `M docs/internet-speed-test/index.html`, `M docs/it/index.html`, `M docs/it/ocrscanner/index.html`, `M docs/it/search.json`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/metadata-viewer/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/ocrscanner/index.html`, `M docs/photo-image-toolkit/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-12-03 · Claude Code · claude-opus-5-5 · Privacy link in the Photo Metadata Viewer guide
- **Changed:** `guides/metadata-viewer/guide.md`: `privacy:` set to `https://kitvarastudio.github.io/privacy/photo-metadata-viewer.html` and a "Read the full privacy policy" link added to `## Privacy` (same wording as ocrscanner). Found: `privacy/photo-metadata-viewer.html` is older than the app repo copy (`~/dev/metadata-viewer/site/photo-metadata-viewer/privacy.html`): it says "banner and full-screen ads", effective November 29; the app copy says "banner ads", effective December 1. Not synced. Not part of this change: the guide's Premium section still lists saving as Pro-only, but saving became free on 2026-12-02. Also, metadata-viewer is not in `site.json` `apps`.
- **Files:** `guides/metadata-viewer/guide.md`, `HANDOFF.md`
- **Checked:** diff only. Not run: Build, Publish.
- **Next:** sync the policy text from the app repo (keep the kitvara Public URL line); fix the Premium bullets; Build.

### 2026-12-03 08:20 · Claude Code · claude-opus-5-5 · Added Storage Rings privacy policy
- **Changed:** New `privacy/storage-rings.html` for Storage Rings (`~/dev/storage-analyzer`, its `site/storage-rings/privacy.html` is the in-sync copy; the app links to `https://kitvarastudio.github.io/privacy/storage-rings.html`). Contact email: the `site.json` support address (developer chose it 2026-12-03). Not built into `docs/privacy/` and not published.
- **Files:** `privacy/storage-rings.html`, `HANDOFF.md`
- **Checked:** identical to the app repo copy (`cmp`). Not run: Build, Publish.
- **Next:** Developer: Guides → Build → Publish…; check the URL returns 200.

### 2026-12-03 · Claude Code · Opus 5.5 · Added Renewly privacy policy
- **Changed:** New `privacy/renewly.html` for the Renewly app (`~/dev/renewly`, its `site/privacy.html` is the in-sync copy). Not built into `docs/privacy/` (the dashboard's Build does that and the index) and not published. Contact email: the `site.json` support address (developer confirmed 2026-12-03).
- **Files:** `privacy/renewly.html`, `HANDOFF.md`
- **Checked:** identical to the Renewly copy (`cmp`). Not run: Build, Publish.
- **Next:** Developer: Guides → Build → Publish…; check `https://kitvarastudio.github.io/privacy/renewly.html` returns 200.

### 2026-12-02 23:32 · Developer Tools · Saved the ocrscanner guide (it)
- **Changed:** Saved the it translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.it.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 23:10 · Developer Tools · Saved the ocrscanner guide (de)
- **Changed:** Saved the de translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.de.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 22:57 · Developer Tools · Saved the ocrscanner guide (fr)
- **Changed:** Saved the fr translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.fr.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 22:55 · Developer Tools · Saved the ocrscanner guide (pt)
- **Changed:** Saved the pt translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.pt.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 22:55 · Developer Tools · Saved the ocrscanner guide (es)
- **Changed:** Saved the es translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.es.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 22:51 · Developer Tools · Saved the ocrscanner guide (id)
- **Changed:** Saved the id translation of the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.id.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 22:50 · Developer Tools · Saved the ocrscanner guide
- **Changed:** Saved the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 22:47 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/404.html`, `M docs/applock/index.html`, `M docs/apps.json`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/battery-monitor/index.html`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`, `M docs/es/virtual-button/index.html`, `M docs/file-converter/index.html`, `M docs/fr/applock/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-12-02 21:30 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/battery-monitor/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/internet-speed-test/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/metadata-viewer/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/wifi-analyzer/index.html`, `M docs/zh/index.html`, `guides/wifi-analyzer/shots/01-graph.png`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-12-02 20:48 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/404.html`, `M docs/applock/index.html`, `M docs/applock/shots/card.png`, `M docs/applock/shots/card.webp`, `M docs/apps.json`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/assets/site.js`, `M docs/assets/styles.css`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-12-02 20:47 · Developer Tools · Saved the battery-monitor guide
- **Changed:** Saved the guide for battery-monitor from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/battery-monitor/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 20:47 · Developer Tools · Saved the metadata-viewer guide
- **Changed:** Saved the guide for metadata-viewer from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/metadata-viewer/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-12-02 02:31 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/404.html`, `M docs/applock/index.html`, `M docs/apps.json`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/assets/site.js`, `M docs/assets/styles.css`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`, `M docs/es/virtual-button/index.html`, `M docs/file-converter/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-12-02 02:10 · Claude Code · claude-opus-5-5 · Privacy policies moved onto the guides site
- **Changed:** Copied 16 policy pages from varian1.github.io into `privacy/`; replaced the old addresses in all guides (117 files); rebuilt `docs/` (includes the pending WebP rebuild).
- **Files:** `privacy/*.html`, `guides/*/guide*.md`, `docs/` (rebuilt, new `docs/privacy/`), `HANDOFF.md`
- **Checked:** `docs/privacy/` identical to `privacy/`; guide pages link only kitvarastudio.github.io/privacy/ (plus TapLock's old address); `npm run check:guide` all 16 views fine. Not committed or published.
- **Next:** Developer: Publish…, then push the redirects in the old repo, then update each app's privacy URL in Play Console.

### 2026-11-30 00:20 · Claude Code · claude-opus-5-5 · docs/ rebuilt with WebP pictures
- **Changed:** Developer Tools' Build site now writes a `.webp` copy next to each guide picture and card and the pages offer it first (PNG kept as fallback); rebuilt `docs/`.
- **Files:** `docs/` (rebuilt; new `*/shots/*.webp`)
- **Checked:** check:guide all 16 views fine; pictures load as WebP in headless Chromium. Not committed or published.
- **Next:** Developer: Publish… from the Guides screen.

### 2026-11-28 13:29 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-28 13:29 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-28 12:34 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/applock/index.html`, `M docs/apps.json`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/assets/styles.css`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`, `M docs/es/virtual-button/index.html`, `M docs/file-converter/index.html`, `M docs/fr/applock/index.html`, `M docs/fr/currency-converter/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-28 11:05 · Claude Code · claude-opus-5-5 · File Converter card gets its icon and preview
- **Changed:** `guides/file-converter/shots/` was empty, so the landing card had no icon or picture. Added `card.png` (store `phone-01.png` scaled to 720×1280) and `icon.png` (iOS `AppIcon-1024.png` scaled to 192), the same sizes as the other guides; rebuilt `docs/` with the dashboard's Build.
- **Files:** `guides/file-converter/shots/card.png`, `guides/file-converter/shots/icon.png`, `docs/` (rebuilt)
- **Checked:** `docs/index.html` File Converter card links `file-converter/shots/card.png` and `icon.png`; not looked at in a browser. Not committed or published.
- **Next:** Developer: Publish… from the Guides screen to put it live.

### 2026-11-28 09:36 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-28 09:36 · Developer Tools · Published the guides site
- **Changed:** Pushed main to origin after the developer confirmed in the app.
- **Files:** none
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-28 08:49 · Developer Tools · Saved the file-converter guide
- **Changed:** Saved the guide for file-converter from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/file-converter/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 23:14 · Developer Tools · Published the guides site
- **Changed:** Pushed main to origin after the developer confirmed in the app.
- **Files:** none
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 23:08 · Developer Tools · Published the guides site
- **Changed:** Pushed main to origin after the developer confirmed in the app.
- **Files:** none
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 22:48 · Developer Tools · Saved the qr-barcode-toolkit guide
- **Changed:** Saved the guide for QRBarcode and toolkit from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/qr-barcode-toolkit/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 22:45 · Developer Tools · Saved the virtual-button guide
- **Changed:** Saved the guide for virtual-button from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/virtual-button/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:55 · Developer Tools · Saved the currency-converter guide
- **Changed:** Saved the guide for currency-converter from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/currency-converter/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:54 · Developer Tools · Saved the steady guide
- **Changed:** Saved the guide for steady healthy app from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/steady/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:53 · Developer Tools · Saved the applock guide
- **Changed:** Saved the guide for AppLock Without Dashboad from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/applock/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:14 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/applock/index.html`, `M docs/apps.json`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`, `M docs/es/virtual-button/index.html`, `M docs/fr/applock/index.html`, `M docs/fr/currency-converter/index.html`, `M docs/fr/index.html`, `M docs/fr/ocrscanner/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 20:14 · Developer Tools · Saved the text-toolkit guide
- **Changed:** Saved the guide for text-toolkit from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/text-toolkit/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:13 · Developer Tools · Saved the taplock guide
- **Changed:** Saved the guide for LOCKAPPONLY from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/taplock/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:11 · Developer Tools · Saved the photo-image-toolkit guide
- **Changed:** Saved the guide for photo-image-toolkit from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/photo-image-toolkit/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:10 · Developer Tools · Saved the unit-converter guide
- **Changed:** Saved the guide for all-in-one-unit-converter from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/unit-converter/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 20:07 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/internet-speed-test/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`, `docs/internet-speed-test/shots/03-quality-monitor.png`, `guides/internet-speed-test/shots/03-quality-monitor.png`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 20:02 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/internet-speed-test/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`, `docs/internet-speed-test/shots/01-test-result.png`, `docs/internet-speed-test/shots/02-history.png`, `guides/internet-speed-test/shots/01-test-result.png`, `guides/internet-speed-test/shots/02-history.png`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 19:55 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/internet-speed-test/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 19:27 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`, `docs/internet-speed-test/index.html`, `guides/internet-speed-test/guide.md`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 19:27 · Developer Tools · Saved the internet-speed-test guide
- **Changed:** Saved the guide for internet-speed-test from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/internet-speed-test/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 19:26 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/ocrscanner/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`, `M guides/ocrscanner/guide.md`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 19:26 · Developer Tools · Saved the ocrscanner guide
- **Changed:** Saved the guide for OCRScanner from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/ocrscanner/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 19:10 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 19:10 · Developer Tools · Saved the wifi-analyzer guide
- **Changed:** Saved the guide for wifi-analyzer from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/wifi-analyzer/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 19:07 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`, `docs/wifi-analyzer/index.html`, `guides/wifi-analyzer/guide.md`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-25 19:07 · Developer Tools · Saved the wifi-analyzer guide
- **Changed:** Saved the guide for wifi-analyzer from the Developer Tools app (reviewed in the app before saving).
- **Files:** `guides/wifi-analyzer/guide.md`
- **Checked:** not run
- **Next:** Build the site and publish it when the guide and its pictures are right.

### 2026-11-25 18:51 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-22 10:26 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/apps.json`, `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-22 09:08 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/applock/index.html`, `M docs/apps.json`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`, `M docs/es/virtual-button/index.html`, `M docs/fr/applock/index.html`, `M docs/fr/currency-converter/index.html`, `M docs/fr/index.html`, `M docs/fr/ocrscanner/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-22 09:00 · Claude Code · Sonnet 5.5 · Site brand Kitvara + support email
- **Changed:** `site.json`: developer "Our" → "Kitvara", `supportEmail` set to the address the developer typed in chat. `docs/` not rebuilt, nothing committed or pushed.
- **Files:** `M site.json`
- **Checked:** not run (site rebuild is done by the dashboard).
- **Next:** Developer: Guides → Publish… in the dashboard to rebuild `docs/` and push; the live site still shows "Our apps".

### 2026-11-22 08:19 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`, `docs/apps.json`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-21 21:54 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-21 19:45 · Developer Tools · Archived old Log entries
- **Changed:** Moved the 194 oldest Log entries to HANDOFF-archive.md so every AI reads less at the start of a session (HANDOFF.md 83 KB → 9 KB). Nothing was deleted.
- **Files:** `HANDOFF.md`, `HANDOFF-archive.md`
- **Checked:** not run
- **Next:** Continue from **Now**.

### 2026-11-21 19:38 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/ar/index.html`, `M docs/de/index.html`, `M docs/es/index.html`, `M docs/fr/index.html`, `M docs/hi/index.html`, `M docs/id/index.html`, `M docs/index.html`, `M docs/it/index.html`, `M docs/ja/index.html`, `M docs/ko/index.html`, `M docs/ms/index.html`, `M docs/nl/index.html`, `M docs/pt/index.html`, `M docs/ru/index.html`, `M docs/th/index.html`, `M docs/tl/index.html`, `M docs/tr/index.html`, `M docs/vi/index.html`, `M docs/zh/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-21 19:38 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/applock/index.html`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/assets/styles.css`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`, `M docs/es/virtual-button/index.html`, `M docs/fr/applock/index.html`, `M docs/fr/currency-converter/index.html`, `M docs/fr/index.html`, `M docs/fr/ocrscanner/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-21 18:38 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/applock/index.html`, `M docs/ar/applock/index.html`, `M docs/ar/currency-converter/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/ar/steady/index.html`, `M docs/ar/taplock/index.html`, `M docs/ar/text-toolkit/index.html`, `M docs/ar/unit-converter/index.html`, `M docs/ar/virtual-button/index.html`, `M docs/assets/styles.css`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/currency-converter/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/de/steady/index.html`, `M docs/de/taplock/index.html`, `M docs/de/text-toolkit/index.html`, `M docs/de/unit-converter/index.html`, `M docs/de/virtual-button/index.html`, `M docs/es/applock/index.html`, `M docs/es/currency-converter/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/es/steady/index.html`, `M docs/es/taplock/index.html`, `M docs/es/text-toolkit/index.html`, `M docs/es/unit-converter/index.html`, `M docs/es/virtual-button/index.html`, `M docs/fr/applock/index.html`, `M docs/fr/currency-converter/index.html`, `M docs/fr/index.html`, `M docs/fr/ocrscanner/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.

### 2026-11-21 18:22 · Developer Tools · Published the guides site
- **Changed:** Committed and pushed main to origin after the developer confirmed in the app.
- **Files:** `M docs/applock/index.html`, `M docs/ar/index.html`, `M docs/ar/ocrscanner/index.html`, `M docs/ar/photo-image-toolkit/index.html`, `M docs/ar/qr-barcode-toolkit/index.html`, `M docs/assets/styles.css`, `M docs/currency-converter/index.html`, `M docs/de/applock/index.html`, `M docs/de/index.html`, `M docs/de/ocrscanner/index.html`, `M docs/de/photo-image-toolkit/index.html`, `M docs/de/qr-barcode-toolkit/index.html`, `M docs/es/applock/index.html`, `M docs/es/index.html`, `M docs/es/ocrscanner/index.html`, `M docs/es/photo-image-toolkit/index.html`, `M docs/es/qr-barcode-toolkit/index.html`, `M docs/fr/applock/index.html`, `M docs/fr/index.html`, `M docs/fr/ocrscanner/index.html`, `M docs/fr/photo-image-toolkit/index.html`, `M docs/fr/qr-barcode-toolkit/index.html`, `M docs/hi/index.html`, `M docs/hi/ocrscanner/index.html`, `M docs/hi/photo-image-toolkit/index.html`, `M docs/hi/qr-barcode-toolkit/index.html`, `M docs/id/applock/index.html`, `M docs/id/index.html`, `M docs/id/ocrscanner/index.html`, `M docs/id/photo-image-toolkit/index.html`, `M docs/id/qr-barcode-toolkit/index.html`, `M docs/index.html`, `M docs/it/applock/index.html`, `M docs/it/index.html`, `M docs/it/ocrscanner/index.html`, `M docs/it/photo-image-toolkit/index.html`, `M docs/it/qr-barcode-toolkit/index.html`, `M docs/ja/index.html`, `M docs/ja/ocrscanner/index.html`, `M docs/ja/photo-image-toolkit/index.html`
- **Checked:** git push succeeded; use "Check live site" to confirm the page
- **Next:** GitHub Pages rebuilds in a minute or two; check the live site.
