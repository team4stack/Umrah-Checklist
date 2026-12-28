# Umrah Ki Tayyari

A mobile-first React checklist in Roman Urdu and Urdu. Preparation progress covers 157 items. Another 31 tasks check hand luggage, the Haram bag and the return trip separately. Items marked N/A are excluded. A completely inapplicable section shows N/A.

The checklist starts with luggage, ihram, clothing and walking shoes. It continues with smaller purchases, bookings and documents, preflight packing, then airport, Haram and return checks. Check passport and vaccination requirements early. Tap N/A for anything you do not need. Tap again to undo.

The order in `src/journey.js` uses existing item IDs. Keep the original positions in `src/catalog.ts` stable so that saved selections continue to match.

![Desktop welcome screen](docs/welcome.png)

## Privacy and storage

The app runs entirely in the browser. It stores checked and N/A item IDs in localStorage under `umrah.ticks.v2` and the last change time under `umrah.updated.v1`. Opening the app imports valid selections from the earlier personal checklist and removes the old name and draft. The name for the greeting and any ID card or bag tag fields stay in memory until reload. Printed copies and downloaded PDFs may include these details.

Use the same browser profile and site address to continue. Anyone sharing the browser profile can see the progress. Clearing site data, opening a different domain or using another device will not restore it. Use the print button to keep a PDF. There is no account, organizer dashboard, remote database or sync service.

## Install and use offline

Open the hosted site online and wait for “Offline bhi tayyar”. The service worker caches the current build, including fonts and illustrations. On Chrome use the install button in the footer. On iOS use Safari → Share → Add to Home Screen. Close all tabs and reopen to pick up a waiting release. Browser storage can be evicted.

“Shopping” shows pending supplies only. Ticking a purchase updates the full checklist. The “Sirf baqi” filter shows unfinished tasks across all categories.

## Run and publish

Use Node 22.18+ and run `npm ci`, then `npm run dev`. Run `npm run build` to create the static site in `dist/` and `npm run preview` to preview it locally. GitHub Pages uses the contents of dist/ at the root of the gh-pages branch, including .nojekyll. Publish a fresh build to that branch after source changes. Vercel reads the settings from vercel.json. No secrets or environment variables are required.

Run `npm run offline` to create Umrah-Ki-Tayyari.html with embedded fonts, illustrations and guidance. Local file storage support varies by browser. The external source links require internet access.

## Travel guidance

Open **Zaroori Hidayaat** below the progress bar or open a relevant checklist category. The guidance links to IATA, airline policies, Saudi MOH, SFDA and Nusuk. Check the latest rules for each flight and transit airport. Carrier examples apply to the named airlines. Review the links in src/Guide.jsx before each travel season.

## Tests

Run `npm test` for bilingual content, progress math and storage migration. After `npm run offline`, use `python tests/personal.py` with Python Playwright and Chromium on PATH for the offline mobile test.

Run `python tests/pwa.py <site-url-with-trailing-slash>` to check the service worker, offline reopen, shopping, filters and the footer in isolated Chromium contexts.
