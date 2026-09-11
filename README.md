# Duri Developments — marketing site

Static brochure site. Three pages, no build step.

There are two ways to preview it. They do the same thing — pick whichever you
prefer.

## Option A — `npm run dev`

In the VS Code terminal (`Ctrl+`` ` `` to open it), type:

```
npm run dev
```

Your browser opens at `http://127.0.0.1:3000/` and reloads whenever you save.
Press `Ctrl+C` in the terminal to stop it.

You do **not** need to run `npm install` first — there are no packages to
download. If port 3000 is busy it quietly steps to 3001, 3002 and so on, and
tells you which one it landed on. To stop it opening a browser tab by itself,
use `npm run dev:no-open`.

This does not build or generate anything. The `.html`, `.css` and `.js` files
in this folder are already the finished files — the server just hands them to
the browser and refreshes the tab for you. It is a local convenience only and
is never part of what gets published.

## Option B — VS Code + Live Server

1. Open VS Code.
2. `File` -> `Open Folder...` -> pick this folder:

   ```
   C:\Users\omera\AI Project\duridevelopments
   ```

3. Install Live Server once: click the Extensions icon in the left bar,
   search `Live Server`, install the one by **Ritwick Dey**.
4. In the Explorer on the left, **right-click `index.html`** ->
   **Open with Live Server**.
5. Your browser opens at `http://127.0.0.1:5500/index.html`.

Live Server reloads the page every time you save a file.
To stop it, click `Port: 5500` in the blue bar at the bottom of VS Code.

No Live Server? Double-clicking `index.html` also works — everything on the
site is plain HTML, CSS and JavaScript.

## Files

```
index.html      Home - black hero, particle globe, studio story
work.html       Narcos Tacos POS case study
contact.html    Mailto contact form
css/style.css   All styling for all three pages
js/globe.js     The particle globe (homepage only)
js/main.js      Mobile nav, footer year, email links, contact form
favicon.svg     Dot-globe icon for the browser tab
package.json    Just the `npm run dev` shortcut - no dependencies
scripts/        The local preview server behind `npm run dev` (dev only,
                never published with the site)
README.md       This file
CLAUDE.md       Rules for the AI agent - read first
TASK.md         What to do next
```

The header and footer are the same markup on all three pages. If you change
one, change it in all three.

## Before this goes live

The email address lives in **one place only**. Open `js/main.js` and change
this line near the top:

```js
var EMAIL = "REPLACE_WITH_YOUR_EMAIL@example.com";
```

Save it, and the contact page, both footer links, and the form all update
together. Nothing in the HTML needs editing.

To confirm none are left, press `Ctrl+Shift+F` in VS Code and search:

```
REPLACE_WITH_YOUR_EMAIL@example.com
```

## Not in this version

No accounts, no database, no backend, no payments, no deploy config.
Those are listed under **Later** in `TASK.md` and need their own phase.
