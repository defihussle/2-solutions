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
is real (Tacos De Princesa, `/work/tacos-de-princesa/`): facts only, taken
from the live site and its code, with a silent order video (`video` field)
and real screenshots. It has no client quote yet, so `result` is null and its
page leaves that section out. Project 02 is a placeholder with `draft: true`,
so it is hidden everywhere (no card, no page) until it is real.

A case study is one short page: the title and details beside the phone video
(`video.hero.phone`: just the phone, no box, no Demo label, its edges fading
into the page), then "What they wanted", the two solution cards and four
short features in one section, then still screenshots of the live site
(laptop + phone, each in a tight black frame).

Case studies describe what the client got, never how it's built: no tech
stack, hosting, internal checks, security measures or workflow (owner's call,
Dec 2026). The project page shows "What we did" (`services`), not "Built with".

No prices anywhere on the site (owner's call, Dec 2026): prices are given on
a call. The Services page describes what's included, never what it costs.

It is a static site: HTML, CSS, a little JavaScript, deployed on Cloudflare
Pages. Preview with `npm run dev`. The only generator is `npm run build`
(same as `npm run build:work`), which writes every page; its output is
committed. Visitors never run a build.

**Edit the page bodies in `src/pages/*.html`, never the generated pages
(`index.html`, `services/`, `work/`, `about/`, `contact/`, `privacy/`,
`404.html`). Then run `npm run build`.**

**After any change to `css/style.css` or `js/*.js`, run `npm run build`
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

The site has five pages in the menu (**Services · Work · About** and the
**Contact** pill) plus Home, Privacy, a 404 page and one page per project.
`scripts/build-work.mjs` gives every page the same head, header, footer and
closing "Have a problem?" band (`{{CTA}}`, not on Home or Contact, which
have the form), marks the current page in the
menu (`aria-current`, blue dot), and writes `sitemap.xml`.

| Page | Body (edit this) | Address |
|---|---|---|
| Home | `src/pages/home.html` | `/` |
| Services | `src/pages/services.html` | `/services/` |
| Work | `src/pages/work.html` | `/work/` |
| About | `src/pages/about.html` | `/about/` |
| Contact | `src/pages/contact.html` | `/contact/` |
| Privacy | `src/pages/privacy.html` | `/privacy/` |
| Not found | `src/pages/404.html` | any wrong address |
| Each project | `js/data.js` | `/work/<slug>/` |

Placeholders a page body can use: `{{WORK}}` (the projects: one live
project shows as a featured card beside a write-up, two or more as the
staggered grid), `{{BRANDS}}` (the "Brands we've worked with" logos from
`brands` in `js/data.js`), `{{CTA}}`, `{{ARROW}}`.

- **Home:** animated text hero (see below) → ticker (Websites · POS integrations ·
  Integrations · Custom software · Online ordering) → What we build (three
  website cards + the custom software strip) → brand logos → Things we've
  built (`{{WORK}}`) → the contact form (`{{FORM}}`). The three steps are
  on About only. Each section ends
  with a link to its full page.
- **Services:** the four offers (`#websites`, `#ordering`, `#payments`,
  `#custom-software`), Apps as a smaller strip under them (`#apps`: iPhone
  and Android apps, kept small so it doesn't pull focus from websites), care plans (`#care`, no prices), the POS ↔ website
  sync diagram and "typical website vs ours" table (`#why`), and the "Try a
  problem" picker (`#approach`).
- **Work:** `{{WORK}}`, then the brand logos.
- **About:** the studio (no personal details, owner's call), what the name
  means (the two solution cards), how we work, what you can count on, and
  the "In the works" teaser. Its "Get early access" button links to
  `/contact/?topic=early-access`, which pre-fills the form (only if empty).
- **Contact:** the intake form sent via EmailJS (IDs in `js/main.js`): name,
  business (optional), email, phone (optional), "What do you need?" checkbox
  chips and "Tell us about it". One EmailJS template variable per field (see
  below). The form lives once in `src/partials/form.html` and appears on
  Home and Contact (`{{FORM}}`); only those two pages load the EmailJS script.
- **Privacy:** what the form collects and where it goes. Keep it true if
  analytics, cookies or new services are ever added.

The header: transparent at the top, dark glass + a blue/orange "data
stream" along its bottom once scrolled; a blue dot marks the hovered link or
the current page; Contact is the ivory pill with a flowing border
(`.flow-ring` + `<span class="flow-ring__ring">`). On phones, the menu
button is an icon (no word): two bars in a dark circle with the flowing ring,
blue over a shorter orange like the logo's branches, crossing into an X when
open; its name for screen readers is its aria-label ("Open menu" / "Close
menu"). It opens a panel.

The logo (header and footer, Dec 2026) is the "2" mark followed by the word
"Solutions": the 2 is one line whose base splits into a blue branch (up) and
an orange branch (down). Light runs down the 2 and out along both branches
(CSS, static under reduced motion). On phones, once scrolled, the word tucks
away and the mark sits alone in a dark tile; desktop keeps the word. Built by
`MARK2` in `scripts/build-work.mjs`. The favicon is still the fork.

Home hero (Dec 2026): animated text, no video file and no canvas. Five
4-second scenes on a 20-second loop, each with its own background: built from
the ground up → connects to your POS / Shopify / booking apps / payments →
Solution 1 (blue): Orders. Bookings. Payments. → Solution 2 (orange): Change
it once. Updated everywhere. → Websites that do the work. Markup in
`src/pages/home.html`, CSS under `.khero` in `css/style.css`. Every timed part
uses the same 20s keyframes with its scene's start as its delay (0/4/8/12/16s
plus a small stagger), so keep that rule when you add a line. Desktop: words
left, art right. Phones (760px and under): art on top, words, then progress
bars + pause button + the two buttons, which must stay on the first screen.
Scenes 1-4 are aria-hidden; scene 5 holds the h1. Reduced motion shows scene
5 only, still. `js/main.js` runs the pause button and pauses the loop while
the hero is off screen.

Reloading any page starts at the top of it, even with a #section in the
address (inline script in the shared head, `scripts/build-work.mjs`); back and
forward still return people to where they were.

A project card whose `video.card` has a `screen` box shows a drawn phone in a
dark studio scene, playing only that part of the video, with two glass
callouts (`video.card.callouts`). CSS: `.desk` / `.device` / `.callout` (not
`.phone`, which is the project page's screenshot frame). `js/main.js` tints
the status bar and the glow behind the phone from the video.

Labels (small uppercase text) use Inter: the code-style font (JetBrains
Mono) was removed site-wide in Dec 2026.

Favicon: `favicon.svg` is transparent and switches colours with
`prefers-color-scheme`; `assets/favicon-32.png` uses mid-tones that read on
light and dark tabs (source: `assets/icon-source.html?s=32&favicon=1`);
`js/main.js` plays a ~3s flow in the tab icon on load.

Old addresses forward to the new pages in `_redirects` (`/work.html`,
`/contact.html`, `/work/project-01/` → `/work/tacos-de-princesa/`, and the
removed projects → `/work/`). Add a line there whenever a page moves.

Scripts: `js/data.js` (projects, brands and "Try a problem" content),
`js/main.js` (hero pause, menu, nav dot, picker, videos, reveal, form).
`js/fork-hero.js` is the old hero canvas, no longer loaded since Dec 2026. Design tokens are on `:root` at the top of `css/style.css`.

## Placeholders I must replace

Everything in `[square brackets]` is deliberate and waiting on the owner:

- Project 02 content and screenshots (`js/data.js`: fill it in, remove
  `draft: true`, then `npm run build`)
- ~~Contact email~~ done: `solutiondevelopments2@gmail.com` (`EMAIL` in
  `js/main.js`, shown only if the form cannot send)
- ~~Domain~~ done: `https://2solutiondevelopments.ca` (`SITE` in
  `scripts/build-work.mjs`, which writes the canonical, Open Graph and
  sitemap URLs; `robots.txt`)

EmailJS (in `js/main.js`): service `service_xhe4k7m`, template
`template_sebyv9c`, public key `1SZ-kimtx32LCUexe`. The template variables are
name, business, email, phone, services, message, source, page_url and
submitted_at (Toronto time). Don't use the old `service_cbahyub`.
