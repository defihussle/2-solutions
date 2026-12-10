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

Never name a client, restaurant, or live client URL anywhere in this repo —
site copy, docs, or comments. Describe past work only in general terms
("counter tools for restaurants in the GTA").

## What this project is

Public studio site for **2 Solutions** (GTA — Toronto). A one-person studio
building custom software that runs inside a business: job tracking, scheduling,
quoting, inventory, staff and client portals, dashboards and automations.
Websites are the entry offer; care plans (hosting, backups, fixes, small
improvements, month to month) are the recurring one.

The brand promise is **"One problem. Two solutions."** Every problem gets two
options side by side, and the client picks one:

- **Solution A — set up & connect:** configure ready-made tools. Always blue.
- **Solution B — custom build:** software shaped around how they work.
  Always orange.

Blue and orange mean A and B. They are never used as general accents.

The site exists mainly to show projects. Real projects are not chosen yet, so
every project is a placeholder in `[square brackets]`, driven from `js/data.js`.

It is a static site: HTML, CSS, a little JavaScript, deployed on Cloudflare
Pages. Preview with `npm run dev`. The only generator is
`npm run build:work`, which writes the project pages from `js/data.js`; its
output is committed. Visitors never run a build.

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

- Header over the hero (not sticky), then the hero (`#top`) with the fork canvas
- Ticker band of what we build
- `#work` — 01 Selected work: four project cards, staggered, from `js/data.js`
- `#services` — 02 What we build: four service cards plus the care plan strip
- `#approach` — 03 How we work: the "Try a problem" picker, the fork connector,
  the two solution cards and the three steps
- `#contact` — 04 Start a project: CTA, the decorative fork, and the 3-field
  intake form sent via EmailJS (IDs in `js/main.js`)

`work/project-01/` … `work/project-04/` are generated project pages. Do not
hand-edit them: edit `js/data.js` and run `npm run build:work`.

`work.html` and `contact.html` are redirect stubs to `/#work` and `/#contact`
so old links keep working.

Scripts: `js/fork-hero.js` (hero canvas), `js/data.js` (all project and
"Try a problem" content), `js/main.js` (nav, picker, reveal, form).
Design tokens are on `:root` at the top of `css/style.css`.

## Placeholders I must replace

Everything in `[square brackets]` is deliberate and waiting on the owner:

- Project content and screenshots (`js/data.js`, then `npm run build:work`)
- Contact email `[hello@yourdomain.ca]` (`EMAIL` in `js/main.js`, plus the
  mono link and `mailto:` in `index.html`)
- Domain `[yourdomain.ca]` (canonical and Open Graph URLs in `index.html` and
  `scripts/build-work.mjs`, plus `robots.txt` and `sitemap.xml`)

The EmailJS service, template and public key in `js/main.js` are real and
working; they were carried over from the previous brand.
