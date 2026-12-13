# Етно Македонија

Bilingual (MK / EN) culture site for the Macedonian diaspora: interviews, recipes, church calendar,
dictionary, kids' corner, events, parishes. One Node.js app serves the website and its API.

## Stack

| Part      | What                                                                 |
| --------- | -------------------------------------------------------------------- |
| Frontend  | Plain HTML, CSS and JavaScript modules, built with [Vite](https://vite.dev) |
| Backend   | Node.js 22+ with [Hono](https://hono.dev)                             |
| Database  | SQLite (built into Node, no extra service to run)                     |
| Email     | Any SMTP mailbox (Hostinger email works) through nodemailer           |

## Run it on your computer

```bash
npm install
cp .env.example .env        # then set ADMIN_PASSWORD at least
npm run dev                 # site on http://localhost:5173, API on :3000
```

Emails are printed in the terminal until you fill in the SMTP settings.

## Project layout

```
web/                    the website
  index.html            page shell (header, footer, newsletter)
  src/main.js           start-up: menus, search, language switch
  src/router.js         picks the page for each address (/ora, /en/ora)
  src/lib/paths.js      page addresses; old #addresses are moved to the new form
  src/views/            one file per section (recipes, calendar, events, kids...)
  src/data/             all the content: texts, recipes, feasts, parishes, events
  src/styles/           CSS, one file per section
  public/               images, audio, dictionary data, robots.txt
scripts/prerender.mjs   runs after the build: one ready-made HTML file per page and language, plus sitemap.xml
server/
  index.js              starts the server, serves the built site
  routes/api.js         /api/... (newsletter, contact, events, reports)
  routes/admin.js       /admin editors' panel
  db.js                 SQLite tables
scripts/build-dict.mjs  builds the dictionary files
```

**Editing content:** almost all text lives in `web/src/data/`. Change it, push, and redeploy.

## API

| Method | Path                         | Does                                              |
| ------ | ---------------------------- | ------------------------------------------------- |
| POST   | `/api/subscribe`             | newsletter sign-up, sends a confirmation email    |
| GET    | `/api/subscribe/confirm`     | link from that email                              |
| GET    | `/api/unsubscribe`           | unsubscribe link                                  |
| POST   | `/api/contact`               | contact form                                      |
| POST   | `/api/report`                | "report an error" in the dictionary               |
| GET    | `/api/events`                | published events                                  |
| POST   | `/api/events`                | suggest an event (waits for approval in /admin)   |
| GET    | `/api/events/:id.ics`        | one event for Apple / Outlook calendars           |
| GET    | `/api/calendar.ics`          | subscribe to all events                           |

Forms are rate-limited and have a hidden spam trap.

## Admin panel

Go to `/admin` and log in with `ADMIN_PASSWORD`. There you can approve or reject suggested events,
read contact messages, handle dictionary reports and download the newsletter list as CSV.

## Dictionary

`npm run build` creates the dictionary from words already on the site (about 90). For the full
dictionary, download the Macedonian file from [kaikki.org](https://kaikki.org/dictionary/Macedonian/)
(Wiktionary data, CC BY-SA) and run:

```bash
node scripts/build-dict.mjs path/to/kaikki.org-dictionary-Macedonian.jsonl
```

## Deploy on Hostinger

Hostinger runs Node.js apps on **Business** and **Cloud** web hosting plans (and on any VPS).
On a Premium or Single plan there is no Node.js; you would need to upgrade.

1. **hPanel → Websites → Add website → Node.js Apps → Import Git repository.**
   Connect GitHub and pick `FilipStefanovski1/etnomacedonia`, branch `main`.
2. Build settings:
   - Node version: **22** or newer
   - Install: `npm install`
   - Build: `npm run build`
   - Start / entry file: `server/index.js` (or start command `npm start`)
3. **Environment variables** (same names as `.env.example`):
   `NODE_ENV=production`, `SITE_URL=https://etnomacedonia.com`, `ADMIN_PASSWORD`, `SESSION_SECRET`,
   `DATA_DIR` (a folder outside the app folder, so redeploys keep the database),
   and the `SMTP_*` / `MAIL_FROM` / `NOTIFY_EMAIL` values from your Hostinger mailbox.
4. Point the domain **etnomacedonia.com** at the app and turn on SSL. Then change
   `etnomacedonia.vercel.app` back to `etnomacedonia.com` in `web/index.html`, `web/public/robots.txt`
   and `scripts/prerender.mjs` (they point at the Vercel address until the domain moves).
5. Every push to `main` can redeploy automatically (turn on auto-deploy in the app settings).

## Getting found on Google

Every page has its own address in both languages (`/recept-kachamak`, `/en/recept-kachamak`). The build
writes a ready-made HTML file for each one with its own title, description, preview tags, language
links, menu and text, so Google can read it without running the site's code. `sitemap.xml` lists them all
and is regenerated on every build.
After it is live:

1. Open [Google Search Console](https://search.google.com/search-console), add `etnomacedonia.com`
   (Domain property) and verify it with the DNS record Google gives you (add it in hPanel → DNS).
2. Submit `https://etnomacedonia.com/sitemap.xml`.
3. Do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters) (it can import from Google).

Old `#` links (`/#recept-kachamak`) still work: they are moved to the page's own address on arrival.
A new page only needs adding to the site's data; the next build gives it its own file and sitemap entry.
