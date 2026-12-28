# Umrah Ki Tayyari

A mobile-first React checklist in Roman Urdu and Urdu. The preparation percentage covers 157 items. A separate 31 tasks verify hand luggage, the Haram bag and the return trip. Items marked N/A are excluded. A completely inapplicable section shows N/A.

![Desktop welcome screen](docs/welcome.png)

## Choose a build

| Build | Storage | Organizer and recovery |
| --- | --- | --- |
| Personal · Vercel or static hosting | One checklist per browser profile and origin | No admin or private links |
| Group · Cloudflare Worker with D1 | Private database and a device cache | Password-protected /admin and private resume links |

The name field remembers unfinished input in local storage. Starting a checklist replaces that draft with the saved checklist. Both versions restore the name and progress in the same browser. Deleting the checklist clears its local copy. Group mode sends the name to the organizer when the user starts. Inform participants before distributing the group link.

The two builds are independent. No Supabase account is needed. Personal progress does not migrate automatically to the group site.

### Personal checklist

Use Node 22.18+ and run `npm ci`, then `npm run build:personal`. Serve the `personal/` directory at the site root. Vercel reads the build command and output directory from vercel.json. No environment variables are required. Run `npm run offline` for a standalone Umrah-Ki-Tayyari.html with embedded fonts and illustrations. Local file storage varies across browsers. Keep a PDF backup before clearing browser data, changing devices or moving the file.

### Group checklist on your computer

Run `npm ci` and `npm run dev`. This builds React and starts a local Cloudflare Worker with local D1. Use the address printed by Wrangler. The setup script generates a local administrator password once in the ignored .dev.vars file. Use it at /admin. Rebuild with `npm run build` after frontend changes. Local records stay on this machine.

### Publish the group version when ready

1. Use a Cloudflare account with Workers and D1 enabled. Review plan quotas before deployment. Run `npx wrangler login` and `npx wrangler d1 create umrah-checklist`.
2. Replace the all-zero database_id in wrangler.jsonc with the returned database ID. Keep binding DB. Confirm the target is the new database.
3. Run `npx wrangler d1 migrations apply DB --remote`, then `npm run build`.
4. Create a new random password of at least 24 characters in a password manager. Run `npx wrangler secret put ADMIN_PASSWORD` and enter it at the hidden prompt. Allow creation of the Worker if prompted. Never put the password in Git, a VITE variable or a chat. Run `npx wrangler deploy`.
5. Verify the printed HTTPS URL and its /admin page before sharing. Check one test record from a second browser, verify the list update and remove the record. Share only the root URL. Do not distribute a personal resume link or publish the dist directory without its Worker.
6. Sign in at /admin to search, sort, view individual sections, export filtered CSV or confirm deletion. The visible dashboard checks for changes every five seconds. The organizer session expires in eight hours. Log out on shared devices. Rotating ADMIN_PASSWORD invalidates existing cookies.

## Data and access

The Worker is the only database interface. A random 256-bit private token grants access to one checklist. Only its SHA-256 digest is stored in D1. The token travels in a URL fragment that the app clears, then in same-origin POST bodies. Anyone with the link or browser profile can access the checklist. Guard both. A lost token cannot be recovered by name. No passport, medical details or luggage tag fields are requested by the API. The organizer sees item states, including the medical section. Treat exports as private. Delete records after the trip when no longer needed.

The Worker stores short-lived hashed IP rate-limit buckets. Expired buckets are purged on subsequent requests. Login uses a server secret and a signed, secure, HTTP-only cookie. No public registration or browser database key exists. Saves merge changed item IDs. When offline, changes queue locally and retry upon reconnection while the page is open or after reopening online. The most recent server write wins for concurrent edits to one item.

## Checks

- `npm test` checks item counts, translations, progress math and spreadsheet escaping.
- `npm run offline` then `python tests/personal.py` tests the single-file build using an intercepted document request with networking disabled.
- Run `npm run dev` on localhost port 8787, then `python tests/browser.py` in another terminal for the group flow. Use a clean local database. The browser tests use Python Playwright, PyMuPDF and Chromium on PATH. The test identities are deleted after a successful run.
