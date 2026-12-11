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
modules and links assets from the site root (`/css/style.css`), and the project
pages live in folders (`/work/project-01/`). Opening `index.html` straight from
Explorer (a `file://` address) will not load any of that. VS Code Live Server
also works — right-click `index.html` → **Open with Live Server** — but
`npm run dev` is the one that matches how Cloudflare Pages serves the site.

## Editing the projects

All four project pages come from one file: **`js/data.js`**. Edit the entries
there (names, years, clients, copy, image paths), then run:

```
npm run build:work
```

That rewrites `work/project-01/index.html` … `work/project-04/index.html` and
the four cards in the Selected work grid on `index.html`. Commit what it writes.

Any image field left empty renders a tinted placeholder panel instead. To add a
real screenshot, drop the file somewhere like `assets/project-01-hero.png` and
point the matching field at `/assets/project-01-hero.png`.

The three "Try a problem" cards in **How we work** also come from `js/data.js`
(the `problems` array) and are swapped in the browser — no rebuild needed.

## Files

```
index.html             The home page: hero, ticker, Work, What we build,
                       How we work, Start a project
work/project-0N/       Generated project pages (do not hand-edit)
work.html              Redirect to /#work (keeps old links working)
contact.html           Redirect to /#contact
css/style.css          All styling; tokens live on :root at the top
js/data.js             Projects + "Try a problem" content — the one file to edit
js/fork-hero.js        The hero canvas: particles forking into A and B
js/main.js             Nav, problem picker, scroll reveal, intake form
favicon.svg            The fork mark
site.webmanifest       Icons and theme colour
assets/                Favicons, the OG share image, and the HTML those are
                       rendered from
robots.txt, sitemap.xml
scripts/dev-server.js  The local preview server (dev only, harmless if published)
scripts/build-work.mjs The project page generator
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

Search the site for `[square brackets]` — every one is a placeholder for
project content. The domain (`https://2solutiondevelopments.ca`) and the
contact email are filled in. The list is also in `TASK.md`.

## Not in this version

No accounts, no database, no backend, no payments. The contact form posts
through EmailJS from the browser; there is no server here.
