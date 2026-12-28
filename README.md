# Umrah Ki Tayyari

A mobile-first React checklist in Roman Urdu and Urdu. Preparation progress covers 157 items. Another 31 tasks check hand luggage, the Haram bag and the return trip separately. Items marked N/A are excluded. A completely inapplicable section shows N/A.

![Desktop welcome screen](docs/welcome.png)

## Privacy and storage

The app runs entirely in the browser. It stores only checked and N/A item IDs in localStorage under `umrah.ticks.v2`. Opening the app imports valid selections from the earlier personal checklist and removes the old name and draft. The name for the greeting and any ID card or bag tag fields stay in memory until reload. Printed copies and downloaded PDFs may include these details.

Use the same browser profile and site address to continue. Anyone sharing the browser profile can see the progress. Clearing site data, opening a different domain or using another device will not restore it. Use the print button to keep a PDF. There is no account, organizer dashboard, remote database or sync service.

## Run and publish

Use Node 22.18+ and run `npm ci`, then `npm run dev`. Run `npm run build` to create the static site in `dist/` and `npm run preview` to preview it locally. Vercel reads the settings from vercel.json. No secrets or environment variables are required.

Run `npm run offline` to create Umrah-Ki-Tayyari.html with embedded fonts, illustrations and guidance. Local file storage support varies by browser. The external source links require internet access.

## Travel guidance

Open **Zaroori Hidayaat** below the progress bar or open a relevant checklist category. The guidance links to IATA, airline policies, Saudi MOH, SFDA and Nusuk. Check the latest rules for each flight and transit airport. Carrier examples apply to the named airlines. Review the links in src/Guide.jsx before each travel season.

## Tests

Run `npm test` for bilingual content, progress math and storage migration. After `npm run offline`, use `python tests/personal.py` with Python Playwright and Chromium on PATH for the offline mobile test.
