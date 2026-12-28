# Umrah Ki Tayyari

A mobile-first React checklist in Roman Urdu and Urdu. Preparation progress covers 157 items. Another 31 tasks check hand luggage, the Haram bag and the return trip separately. Items marked N/A are excluded. A completely inapplicable section shows N/A.

![Desktop welcome screen](docs/welcome.png)

## Privacy and storage

The app runs entirely in the browser. It stores checked and N/A item IDs in localStorage under `umrah.ticks.v2` and the last change time under `umrah.updated.v1`. Opening the app imports valid selections from the earlier personal checklist and removes the old name and draft. The name for the greeting and any ID card or bag tag fields stay in memory until reload. Printed copies and downloaded PDFs may include these details.

Use the same browser profile and site address to continue. Anyone sharing the browser profile can see the progress. Clearing site data, opening a different domain or using another device will not restore it. Use the print button to keep a PDF. There is no account, organizer dashboard, remote database or sync service.

## Install and back up

Open the hosted site online and wait for “Offline bhi tayyar”. The service worker caches the current build, including fonts and illustrations. On Chrome use the install button. On iOS use Safari → Share → Add to Home Screen. Close all tabs and reopen to pick up a waiting release. Browser storage can be evicted.

“Shopping list” shows pending supplies only. Ticking a purchase updates the full checklist. “Backup lein” downloads selections and a timestamp as a private JSON file. Keep it safe. Open “Purana backup kholein” on the welcome page or “Restore karein” on a checklist. Confirm replacement after checking the counts. Restoring records a new local update time. No name or label fields are in the backup.

## Run and publish

Use Node 22.18+ and run `npm ci`, then `npm run dev`. Run `npm run build` to create the static site in `dist/` and `npm run preview` to preview it locally. GitHub Pages uses the contents of dist/ at the root of the gh-pages branch, including .nojekyll. Publish a fresh build to that branch after source changes. Vercel reads the settings from vercel.json. No secrets or environment variables are required.

Run `npm run offline` to create Umrah-Ki-Tayyari.html with embedded fonts, illustrations and guidance. Local file storage support varies by browser. The external source links require internet access.

## Travel guidance

Open **Zaroori Hidayaat** below the progress bar or open a relevant checklist category. The guidance links to IATA, airline policies, Saudi MOH, SFDA and Nusuk. Check the latest rules for each flight and transit airport. Carrier examples apply to the named airlines. Review the links in src/Guide.jsx before each travel season.

## Tests

Run `npm test` for bilingual content, progress math and storage migration. After `npm run offline`, use `python tests/personal.py` with Python Playwright and Chromium on PATH for the offline mobile test.

Run `python tests/pwa.py <site-url-with-trailing-slash>` to check the service worker, offline reopen, shopping, backup and restore in isolated Chromium contexts.
