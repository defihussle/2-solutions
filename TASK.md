# Tasks — 2 Solutions site

One current phase at a time. Agent: do **Now**, not **Later**.
Move a line to Done when it is actually in the files and previewable.

## Now — "2 Solutions" rebrand + redesign (branch `redesign/2-solutions`)

Built on 2026-12-10 from the owner's design spec. The work is committed on the
branch `redesign/2-solutions`. It is **not merged and not deployed** — that is
the owner's call.

Before this can go live:

- [ ] Fill in the real projects in `js/data.js`, then `npm run build:work`
- [ ] Add real screenshots (cover, hero, desktop, phone, wide) per project
- [x] Contact email is `solutiondevelopments2@gmail.com` (`EMAIL` in
      `js/main.js`, shown if the form cannot send; the visible link was
      removed when the form became the call to action)
- [x] Domain is `https://2solutiondevelopments.ca` (canonical, Open Graph and
      Twitter URLs, `robots.txt`, `sitemap.xml`, `scripts/build-work.mjs`)
- [x] EmailJS on the new service `service_xhe4k7m` (template
      `template_sebyv9c`), one template variable per form field
- [ ] Review, then merge to `main` yourself

## Waiting on me

- [x] Real contact email (solutiondevelopments2@gmail.com)
- [x] Domain name (2solutiondevelopments.ca)

## Later — do not start

These need their own phase and a decision before any code:

- [ ] Custom domain + DNS on the existing Cloudflare Pages project
- [ ] Payments on or behind this site (separate surface, not v1)
- [ ] Client login / portal
- [ ] CMS or blog
- [ ] Linking this repo to the POS repo (never merge; link by URL only)

## Done

### Multi-page site — 2026-12-14

Owner's decisions: menu Services · Work · About · Contact; no prices on the
site; project 02 hidden until real; About page is studio-only.

- [x] One build (`npm run build`) writes every page from `src/pages/*.html`
      with a shared head, header, footer and closing band; sitemap.xml too
- [x] Home slimmed to the pitch; new Services, Work, About, Contact, Privacy
      and 404 pages
- [x] Project 01 moved to `/work/tacos-de-princesa/`; project 02 `draft`
- [x] Case study made short: leads with what the owners wanted (ordering on
      their own branded site, no third-party app); phone video beside the
      title with no box or Demo label; laptop + phone screenshots at the
      bottom (phone shows the whole screen, logo included); no tech stack
- [x] `_redirects` for every old address; `work.html` / `contact.html` stubs
      removed
- [x] Home: contact form at the bottom; the three steps moved off Home
      (they stay on About)
- [x] Services: Apps (iPhone and Android) as a smaller strip under the four
      offers
- [x] Phones: the menu button is an icon (blue and orange bars, X when open)
- [x] Batch of Dec 14: animated text hero on Home (five scenes, own
      layouts for phone and desktop, pause button, reduced motion = last
      scene); the "2" logo in header and footer (phones: mark alone in a tile
      once scrolled); reloading a page goes to its top; case study heading
      "Orders straight into their POS"
- [x] Change list from the walkthrough: hero "In the works" pill removed,
      new ticker words, "Brands we've worked with" logos (Narcos Tacos, Tacos
      De Princesa, Sultan's), JetBrains Mono replaced with Inter everywhere

### New Tacos De Princesa order video — 2026-12-13

- [x] Replaced the short loop with the full order demo (home page → order
      confirmed, made-up details, Demo badge kept). One master, the end
      fades back into the first frame so it loops with no jump.
- [x] Three cuts in `assets/work/tacos-princesa-order-*`: `card` (16:11,
      home page), `wide` (16:9, project hero), `tall` (4:5, project hero on
      phones ≤760px via `<source media>`; main.js swaps in its poster).
      Posters are the "Order confirmed" frame.
- [x] Stylesheet link bumped to `?v=20261213`.

### Project 01 is Tacos De Princesa — 2026-12-12

Owner approved naming the client. Facts only, from tacosprincesa.ca and its code.

- [x] `js/data.js` project 01: real name, summary, lead, stack, live link,
      problem, both solutions, build and four features; `result: null`
- [x] Silent order loop (`assets/work/tacos-princesa-loop.*`, demo data,
      nothing charged) on the home page card and as the project page hero;
      poster only under reduced motion (`js/main.js`)
- [x] Real screenshots of the live site in the gallery
      (`assets/work/tacos-princesa-*.webp`)
- [x] Generator: `video` support, Result section and caption skipped when
      empty, gallery hidden for a real project with no screenshots, live
      site link opens in a new tab

### Header, logo, favicon + new contact form — 2026-12-10

- [x] Sticky header: transparent at top, dark glass + blur + blue/orange
      data stream once scrolled; blue dot under hovered link / section on screen
- [x] Contact is the nav pill with a flowing blue/orange ring (also the Menu
      button and the full-width Contact row in the mobile menu); the
      "Start your website" nav button is gone
- [x] Animated fork logo in header and footer (CSS dashes on the existing
      paths, 2x on hover, static under reduced motion)
- [x] Transparent `favicon.svg` with light/dark colours, transparent
      mid-tone `favicon-32.png`, ~3s flow in the tab icon on load
- [x] Contact form: name, business, email, phone, "What do you need?" chips,
      "Tell us about it"; inline validation; same EmailJS template variables
- [x] Verified at 390, 1024 and 1440px, reduced motion, light/dark favicon

### Website-first repositioning — 2026-12-10

Owner's spec "make the 2 Solutions site website-first". Design system and
EmailJS config unchanged.

- [x] Positioning: websites for restaurants, small businesses and
      organizations, wired into the POS; custom software secondary
- [x] Brand: Solution 1 · On your website (blue) + Solution 2 · Behind the
      scenes (orange), delivered together; "Chosen" badge and A/B removed
      from home page, project pages, `js/data.js` and the generator
- [x] Home order: hero → ticker → 01 What we build → 02 Why 2 Solutions →
      03 Selected work → 04 How we work → 05 In the works → 06 Start your website
- [x] Hero: "In the works" announcement pill, new H1/lead/buttons/strip,
      canvas `labels` option (YOUR BUSINESS / SOLUTION 1 · WEBSITE /
      SOLUTION 2 · SYSTEMS), 900px min-height on phones
- [x] Sync diagram, comparison table, teaser card with redacted shimmer,
      early-access pre-fill
- [x] New title, description, manifest description
- [x] Verified at 360, 390, 768, 1024 and 1440px: no sideways scroll, table
      and diagram fit on phones, hero labels clear the buttons, reduced motion
      stops pings, dots and shimmer, no console errors

### "2 Solutions" rebrand + redesign — 2026-12-10

The site is rebuilt from the owner's design spec. Rebranded from the old studio
name throughout, restructured around "One problem. Two solutions."

- [x] New design system on `:root` (ink/ivory, blue = Solution A,
      orange = Solution B); Space Grotesk + Inter + JetBrains Mono
- [x] Fork logo mark, favicon, apple-touch icon, OG image, web manifest
- [x] Home page: header → hero → ticker → 01 Selected work →
      02 What we build → 03 How we work → 04 Start a project → footer
- [x] Hero canvas (`js/fork-hero.js`): particles fork into A and B, follow the
      pointer, burst on tap, pause off-screen, still frame on reduced motion
- [x] "Try a problem" picker swaps the two solution cards (mouse, touch, keys)
- [x] Four placeholder project pages generated from `js/data.js`
      by `scripts/build-work.mjs`; "Next project" cycles through them
- [x] Contact form kept and restyled; still EmailJS, still no backend
- [x] Particle globe, workflow engine card and ROI calculator removed
- [x] Verified at 360, 390, 768, 1024, 1280 and 1440px: no sideways scroll,
      mobile menu works, no console errors, reduced motion respected

### Ops-engineering redesign — 2026-11-03

Requested by the owner as its own phase. The whole site is rebuilt as one page.

- [x] Obsidian & steel-blue design system (tokens on `:root`), 36px grid,
      top radial glow, glass cards with a border glow that follows the pointer
- [x] Inter + JetBrains Mono (Google Fonts); editorial serif removed
- [x] Particle globe re-coloured steel blue and moved behind the hero at ~30%
      opacity; drag on empty hero space to spin, leans toward the mouse
- [x] Sticky glass header: pulsing mark, Systems / Blueprints / ROI links,
      "Audit My Ops" CTA, phone menu
- [x] Hero: status pill, gradient headline, two CTAs, trust metrics, and the
      animated "Live Workflow Engine" card (`js/engine.js`)
- [x] `#systems` bento, `#blueprints` before/after tabs, `#roi` calculator,
      `#book` 3-field intake form (EmailJS, honeypot spam trap)
- [x] `work.html` / `contact.html` now redirect to `#systems` / `#book`
- [x] Verified at 375, 390, 430, 768 and 1440px: no sideways scroll,
      headline + both CTAs above the fold on a phone, no console errors

### v1 brochure

- [x] `CLAUDE.md` and `TASK.md` added for Claude Code
- [x] Confirmed this folder is the only workspace root (not shared with posproject)
- [x] Static pages written: `index.html`, `work.html`, `contact.html`
- [x] Homepage first screen: black field, moving particle globe, name above it
- [x] Particle globe (`js/globe.js`) — canvas 2D, no libraries, pauses off-screen
- [x] Work page: general overview, honest claims, no named clients
- [x] Contact: mailto form, placeholder email
- [x] Contact form sends through EmailJS (CDN script, no backend, no accounts);
      no longer opens the visitor's mail app
- [x] Shared header / footer / mobile nav on all three pages
- [x] `README.md` with short Windows + Live Server steps
- [x] Favicon so the browser tab is not blank
- [x] Self-check: globe animates, mobile nav opens/closes, form validates and
      builds the mailto, no console errors, no lorem, no sideways scroll at 390px

### Polish pass — 2026-09-10

All of the above re-verified present on disk and working in a browser, then:

- [x] Globe box stays square at every window size (`max-height` was silently
      overriding `aspect-ratio`, leaving dead canvas either side)
- [x] Scroll link centred explicitly instead of relying on flex static position
- [x] Header height moved to a `--header-h` token so the hero maths cannot drift
- [x] Nav resets when the window widens past the breakpoint (`aria-expanded`
      no longer reports an open menu that is not on screen)
- [x] Escape closes the mobile menu and returns focus to the button
- [x] Globe no longer restarts on tab refocus while scrolled out of view
- [x] Mailto uses CRLF line breaks (better with Windows mail clients) and
      refuses over-long messages instead of failing silently
- [x] Four inline `style="..."` attributes moved into the stylesheet
- [x] Checked the hero wordmark centring: the existing `text-indent: 0.22em`
      is correct. Left unchanged, with a comment explaining the maths so it
      does not get "fixed" into being wrong.
- [x] `npm run dev` preview shortcut (`package.json` + `scripts/dev-server.js`).
      Zero dependencies, no `npm install`, serves the existing files and reloads
      the tab on save. Not a build step - nothing is generated, and it is never
      published with the site.

### Hero rebuild — 2026-09-10

First screen only. Everything below the fold, and both other pages, untouched.

- [x] Hero is now a full-bleed dark stage: canvas fills the frame, type sits on it
- [x] Globe redrawn - denser (about 5,600 points, was 850), gold across the top
      half, white across the bottom, sparse dark band between them
- [x] Soft rim halo behind the sphere instead of a centred hotspot, plus a key
      light from the upper left so it reads as a lit object
- [x] Drag to spin, with inertia; slow continuous rotation otherwise
- [x] Globe sits mid-right on desktop, centred above the type on a phone
- [x] Giant tracked-out all-caps wordmark removed from the hero; it stays only
      as the small nav wordmark
- [x] Serif headline "Software that / fits the floor." lower-left, overlapping
      the globe's dark limb but clear of its core, with one quiet line under it
- [x] Verified: 60fps, no collision with nav or Scroll, no crop at short window
      heights, still 100vh, other pages unaffected

### Correction to an earlier entry

`CLAUDE-AGENT-PROMPT.txt` was listed as Done but no such file exists in this
folder. The line has been dropped rather than left claiming something untrue.
