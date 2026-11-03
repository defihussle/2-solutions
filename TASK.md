# Tasks — Duri Developments site

One current phase at a time. Agent: do **Now**, not **Later**.
Move a line to Done when it is actually in the files and previewable.

## Now — v1 brochure

Phase complete. Everything below moved to Done on 2026-09-10 and is previewable
with Live Server. Nothing new starts here until a Later item is promoted.

The one thing left before this site could face the public is the real contact
email — see **Waiting on me**.

## Waiting on me

- [ ] Real contact email (replace `EMAIL` in `js/main.js` — one line)
- [ ] Domain name (if any)

## Later — do not start

These need their own phase and a decision before any code:

- [ ] Deploy (Netlify / Cloudflare Pages / domain DNS)
- [ ] Dark theme on Work + Contact so the whole site matches the hero
- [ ] Payments on or behind this site (separate surface, not v1)
- [ ] Client login / portal
- [ ] CMS or blog
- [ ] Linking this repo to the POS repo (never merge; link by URL only)

## Done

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
