# 2 Solutions — studio site

Static site. No build step for visitors: the `.html`, `.css` and `.js` files in
this folder are the finished files.

## Preview it

In the VS Code terminal (`` Ctrl+` `` to open it), type:

```
npm run dev
```

Your browser opens at `http://127.0.0.1:3000/` and reloads whenever you save.
Press `Ctrl+C` in the terminal to stop it.

You do **not** need to run `npm install` first — there are no packages to
download. If port 3000 is busy it quietly steps to 3001, 3002 and so on, and
tells you which one it landed on. `npm run dev:no-open` skips opening a tab.

**Use the server, not a double-click.** The page loads its JavaScript as ES
modules and links assets from the site root (`/css/style.css`), and the pages
live in folders (`/services/`, `/work/tacos-de-princesa/`). Opening `index.html` straight from
Explorer (a `file://` address) will not load any of that. VS Code Live Server
also works — right-click `index.html` → **Open with Live Server** — but
`npm run dev` is the one that matches how Cloudflare Pages serves the site.

## Editing pages

Every page is built from two places:

- **`src/pages/*.html`**: the body of each page (Home, Services, Work, About,
  Contact, Privacy, 404). Edit the words here.
- **`js/data.js`**: the projects, the brand logos and the "Try a problem"
  cards.

Then run:

```
npm run build
```

That rewrites every page (`index.html`, `services/`, `work/`, `about/`,
`contact/`, `privacy/`, `404.html`, one `work/<slug>/` per project) and
`sitemap.xml`. Commit what it writes. Don't edit those output files by hand:
the next build overwrites them. (`npm run build:work` does the same thing.)

A project with `draft: true` in `js/data.js` is left off the site. Any image
field left empty renders a tinted placeholder panel instead. To add a real
screenshot, drop the file in `assets/work/` and point the matching field at
it.

The three "Try a problem" cards on Services come from `js/data.js` (the
`problems` array) and are swapped in the browser — no rebuild needed.

## Files

```
src/pages/             Page bodies — edit these
js/data.js             Projects, brand logos, "Try a problem" content
index.html             Home (generated)
services/ work/ about/ contact/ privacy/ 404.html
                       The other pages (generated)
work/<slug>/           One page per project (generated)
_redirects             Old addresses forwarded to the new pages
_headers               Cache and search-engine headers for Cloudflare
css/style.css          All styling; tokens live on :root at the top
js/main.js             Hero pause, menu, nav dot, problem picker, videos,
                       reveal, form
js/fork-hero.js        Old hero canvas (no longer loaded)
favicon.svg            The fork mark
site.webmanifest       Icons and theme colour
assets/                Favicons, the share image, brand logos (brands/) and
                       project media (work/)
robots.txt, sitemap.xml
scripts/dev-server.js  The local preview server (dev only)
scripts/build-work.mjs The site builder (npm run build)
package.json           Shortcuts only — no dependencies
README.md              This file
CLAUDE.md              Rules for the AI agent — read first
TASK.md                What to do next
```

## Regenerating the icons and share image

`assets/icon-source.html` and `assets/og-image.html` are the sources for
`assets/favicon-32.png`, `assets/apple-touch-icon.png` and
`assets/og-image.png`. To redo one, open it with `npm run dev` running
(`/assets/og-image.html`, or `/assets/icon-source.html?s=180`), size the browser
window to match, and screenshot it. They are not linked from the site.

## Still to fill in

Project 02 in `js/data.js` is a placeholder (`draft: true`, so it is hidden). The domain (`https://2solutiondevelopments.ca`) and the
contact email are filled in. The list is also in `TASK.md`.

## Not in this version

No accounts, no database, no backend, no payments. The contact form posts
through EmailJS from the browser; there is no server here.
