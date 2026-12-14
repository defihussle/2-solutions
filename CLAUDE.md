# 2 Solutions — studio site

**DO NOT EVER TOUCH ANY OF THE OTHER PROJECTS WHEN WORKING ON THIS SITE.**

Read this file first, every session. Then open `TASK.md`.
Do not read or edit any other project on this machine.

## Isolation

This folder is its own project.

- Workspace root must be this folder only (`duridevelopments`).
- Do not open a parent folder that also contains `posproject` or any other app.
- Never read, edit, or copy from any sibling folder under `AI Project`
  (every folder there other than `duridevelopments`) or anywhere else on
  this machine.
- Do not copy code, env files, Clover secrets, or POS screens from other repos.
- Do not create files outside this folder.
- If git is used, the repo starts and stays in this folder.

Other work (client POS systems, Clover apps, experiments) is a different codebase.
Do not merge the codebases.

Name a client, restaurant, or live client URL only once the owner has
approved it. Approved so far (Dec 12 2026): **Tacos De Princesa**
(tacosprincesa.ca), project 01; and for the planned "Brands we've worked
with" logo strip, **Narcos Tacos** (narcostacos.ca) and **Sultan's Grill**
(sultansgrill.ca). Describe any other past work only in general terms
("counter tools for restaurants in the GTA").

## What this project is

Public studio site for **2 Solutions** (GTA — Toronto). A one-person studio
that sells **websites first**, for restaurants, small businesses and community
organizations, and connects them to the business's POS and other systems
right down to the code. Custom software (staff tools, portals, dashboards,
automations) is the secondary offer. Care plans (hosting, backups, fixes,
small improvements, month to month) are the recurring one. A new revenue
product is teased on the site ("In the works") but never named.

"2 Solutions" means **two solutions that work together**, both delivered:

- **Solution 1 · On your website:** what customers see. Always blue (`--a`).
- **Solution 2 · Behind the scenes:** the system behind it that does the
  work. Always orange (`--b`).

There is no "pick one" and no "Chosen" badge. Blue and orange mean
Solution 1 and Solution 2. They are never used as general accents.
Don't name client types beyond restaurants, small businesses and organizations.

The site exists mainly to show projects, driven from `js/data.js`. Project 01
is real (Tacos De Princesa): facts only, taken from the live site and its
code, with a silent order video (`video` field) and real screenshots. It has
no client quote yet, so `result` is null and its page leaves that section
out. Project 02 is still a placeholder in `[square brackets]`.

It is a static site: HTML, CSS, a little JavaScript, deployed on Cloudflare
Pages. Preview with `npm run dev`. The only generator is
`npm run build:work`, which writes the project pages from `js/data.js`; its
output is committed. Visitors never run a build.

**After any change to `css/style.css` or `js/*.js`, run `npm run build:work`
before committing.** It stamps `?v=<fingerprint>` on the stylesheet and
`main.js` links in every page, so phones fetch the new files instead of an old
cached copy. `_headers` also makes Cloudflare re-check `/css/*` and `/js/*`
on every visit.

## What this project is not (v1)

Do not add any of these until `TASK.md` has an explicit approved phase for them:

- Login, signup, auth, user accounts
- Database, API server, serverless backend
- SaaS plans, subscription billing UI
- Payment processing on this marketing site
- Admin dashboards
- Fake case studies, fake metrics, fake testimonials

Clover: the studio name is the Clover developer account name.
You may say Clover hardware can sit beside a custom POS.
Do not claim reseller / partner status. Do not import Clover SDK code here in v1.

## How we work with the agent

1. Read `CLAUDE.md` and `TASK.md` before changing files.
2. Do only the current task in `TASK.md`. Check it off when done.
3. If a request would mix this site with the POS project, stop and say so.
4. If a request would add payments, accounts, or a backend, do not implement
   it in v1. Add a row under **Later** in `TASK.md` and wait.
5. Leave a short recap: what changed, how to preview, what is still blocked
   on human input (email, domain).
6. I am a beginner on Windows. Instructions must be short and copy-pasteable.

## Future (do not build now)

This site may later collect payment or host product surfaces.
When that happens it will be a **new phase**, likely a separate app folder
or a clearly named subdirectory with its own config — not bolted onto
`index.html`. Secrets never go in git. v1 stays a brochure.

## Pages

`index.html`, one page, in this order:

- Sticky header: transparent at the top, dark glass + a blue/orange "data
  stream" along its bottom once scrolled; a blue dot marks the hovered link or
  the section on screen; Contact is the ivory pill with a flowing border
  (`.flow-ring` + `<span class="flow-ring__ring">`). The fork logo (header and
  footer) is animated in CSS, static under reduced motion. Then the hero
  (`#top`) with the fork canvas
- Ticker band of what we build
- `#services` — 01 What we build: three website cards (restaurant, small
  business, organization) plus the custom software strip
- `#why` — 02 Why 2 Solutions: the POS ↔ website sync diagram and the
  "typical website vs ours" comparison table (care plan lives here)
- `#work` — 03 Selected work: two project cards (right one staggered down), from `js/data.js`.
  A card whose `video.card` has a `screen` box shows a drawn phone in a dark
  studio scene, playing only that part of the video, with two glass callouts
  (`video.card.callouts`). CSS: `.desk` / `.device` / `.callout` (not `.phone`,
  which is the project page's screenshot frame). `js/main.js` tints the status
  bar and the glow behind the phone from the video. The card is 4:5 up to 1220px
- `#approach` — 04 How we work: the "Try a problem" picker, the fork connector,
  the two solution cards and the three steps
- `#soon` — 05 In the works: the unnamed-product teaser; "Get early access"
  pre-fills the form's problem field (only if it is empty)
- `#contact` — 06 Start your website: heading, the decorative fork, and the
  intake form sent via EmailJS (IDs in `js/main.js`): name, business
  (optional), email, phone (optional), "What do you need?" checkbox chips and
  "Tell us about it". One EmailJS template variable per field (see below).

Favicon: `favicon.svg` is transparent and switches colours with
`prefers-color-scheme`; `assets/favicon-32.png` uses mid-tones that read on
light and dark tabs (source: `assets/icon-source.html?s=32&favicon=1`);
`js/main.js` plays a ~3s flow in the tab icon on load.

`work/project-01/` and `work/project-02/` are generated project pages. Do not
hand-edit them: edit `js/data.js` and run `npm run build:work`.

`work.html` and `contact.html` are redirect stubs to `/#work` and `/#contact`
so old links keep working.

Scripts: `js/fork-hero.js` (hero canvas), `js/data.js` (all project and
"Try a problem" content), `js/main.js` (nav, picker, reveal, form).
Design tokens are on `:root` at the top of `css/style.css`.

## Placeholders I must replace

Everything in `[square brackets]` is deliberate and waiting on the owner:

- Project content and screenshots (`js/data.js`, then `npm run build:work`)
- ~~Contact email~~ done: `solutiondevelopments2@gmail.com` (`EMAIL` in
  `js/main.js`, shown only if the form cannot send)
- ~~Domain~~ done: `https://2solutiondevelopments.ca` (canonical, Open Graph
  and Twitter URLs in `index.html` and `scripts/build-work.mjs`, the redirect
  stubs, `robots.txt` and `sitemap.xml`)

EmailJS (in `js/main.js`): service `service_xhe4k7m`, template
`template_sebyv9c`, public key `1SZ-kimtx32LCUexe`. The template variables are
name, business, email, phone, services, message, source, page_url and
submitted_at (Toronto time). Don't use the old `service_cbahyub`.
