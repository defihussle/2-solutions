# Duri Developments — marketing site

**DO NOT EVER TOUCH ANY OF THE OTHER PROJECTS WHEN WORKING ON DURI DEVELOPMENTS.**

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

Public studio site for **Duri Developments** (GTA — Toronto).
Operational software for GTA trades, field-service, logistics and operations
businesses: automated dispatch, WhatsApp/SMS-to-database AI agents, custom
internal tools, and self-hosted infrastructure the client owns ($0/seat).

It is a static single-page site: HTML, CSS, a little JavaScript.
Preview with `npm run dev` or VS Code Live Server. No build step.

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

Single page, `index.html`, in five sections:

- Sticky glass header, then the hero (`#top`) with the telemetry card
- `#systems` — three-card bento (field automation, internal tools, infrastructure)
- `#blueprints` — two before/after reference architectures, labelled as
  typical figures, not a specific client
- `#roi` — admin-drain calculator (hours x $45 x 52)
- `#book` — 3-field audit intake form sent via EmailJS (IDs in `js/main.js`)

`work.html` and `contact.html` are redirect stubs to `#systems` and `#book`
so old links keep working.

Scripts: `js/globe.js` (ambient particle sphere), `js/engine.js` (hero
telemetry card), `js/roi.js` (calculator), `js/main.js` (nav, reveal, tabs,
form). Design tokens are on `:root` at the top of `css/style.css`.

## Placeholders I must replace

- None. Contact email is duridevelopments@gmail.com (`EMAIL` in `js/main.js`
  and the `data-email` links).
