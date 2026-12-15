/* Builds every page of the site from shared pieces. Static site, no build
   step for visitors: this runs on my machine and the HTML it writes is
   committed.

     npm run build          (same as: npm run build:work)

   Reads:
     src/pages/*.html       the body of each page (edit these, not the output)
     js/data.js             projects, brand logos
   Writes:
     index.html, services/, work/, about/, contact/, privacy/, 404.html
     work/<slug>/index.html one page per project (projects with draft: true
                            are left out)
     sitemap.xml

   Every page gets the same head, header, footer and closing call to action,
   and links the stylesheet and script with ?v=<fingerprint>, so phones
   fetch new files after a deploy instead of an old cached copy.

   Placeholders a page body can use:
     {{WORK}}    the project grid (one project: the featured layout)
     {{BRANDS}}  the "Brands we've worked with" logo strip
     {{CTA}}     the closing "Have a problem?" band
     {{ARROW}}   the small arrow icon used in buttons
     {{FORM}}    the contact form (src/partials/form.html); a page that uses
                 it needs emailjs: true in PAGES
*/

import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { projects, brands } = await import(new URL('../js/data.js', import.meta.url));
const live = projects.filter((p) => !p.draft);

const SITE = 'https://2solutiondevelopments.ca';
const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Space+Grotesk:wght@400;500;600;700&amp;display=swap';
const EMAILJS = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4.4.1/dist/email.min.js';

/* Cache-buster: a fingerprint of the stylesheet and scripts. */
const ASSETS = ['css/style.css', 'js/main.js', 'js/data.js', 'js/fork-hero.js'];
const hash = createHash('sha1');
for (const f of ASSETS) hash.update(await readFile(join(ROOT, f)));
const V = hash.digest('hex').slice(0, 10);

/* ------------------------------------------------------------- helpers --- */

const esc = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* The "2" logo (header and footer, Dec 2026): the 2 is one line whose base
   splits into the two branches, blue up (on your website) and orange down
   (behind the scenes). The word beside it is "Solutions". Light runs down the
   2 and out along both branches (CSS, static under reduced motion). */
const MARK2 = (w) => {
  const h = Math.round((w * 36) / 30);
  const two = 'M5 11C5 5.5 9.5 3 14.5 3C20 3 24 6.5 24 11C24 16.5 18 20 5 30';
  const up = 'M5 30C13 30 16 25.5 27 25.5';
  const down = 'M5 30C13 30 16 34 27 34';
  const dots = (delay) => `
          <path class="mark2__dot mark2__dot--s" style="animation-delay:${delay}" pathLength="100" d="${two}"/>
          <path class="mark2__dot mark2__dot--a" style="animation-delay:${delay}" pathLength="100" d="${up}"/>
          <path class="mark2__dot mark2__dot--b" style="animation-delay:${delay}" pathLength="100" d="${down}"/>`;
  return `
      <svg class="brand__mark mark2" width="${w}" height="${h}" viewBox="0 0 30 36" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="mark__base">
          <path d="${two}" stroke="#F3F1EC"/>
          <path d="${up}" stroke="#5B8CFF"/>
          <path d="${down}" stroke="#FF8A3D"/>
        </g>
        <g class="mark__flow">${dots('0s')}${dots('-1.2s')}
        </g>
      </svg>`;
};

const ARROW = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9.5 4l4 4-4 4"/></svg>`;

/* A media box: the real image when there is one, the tinted placeholder when
   there is not. */
const media = (src, alt, label, tint, classes) =>
  src
    ? `<div class="${classes}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`
    : `<div class="${classes} ph" style="--tint:${esc(tint)}"><span class="ph__label">${esc(label)}</span></div>`;

/* A silent looping video (project.video), muted so phones autoplay it. The
   poster shows first, and is all that shows under reduced motion
   (js/main.js pauses it). `tall` is an optional 4:5 cut used on phones
   (≤760px): its sources come first with a media query, and main.js swaps
   in its poster there. */
const TALL_MQ = '(max-width: 760px)';
const videoMedia = (label, main, classes, tall) => `<div class="${classes} media-video${tall ? ' media-video--tall' : ''}">
          <video autoplay muted loop playsinline preload="metadata" poster="${esc(main.poster)}"${tall ? ` data-poster-tall="${esc(tall.poster)}"` : ''} aria-label="${esc(label)}" data-loop-video>${tall ? `
            <source src="${esc(tall.mp4)}" type="video/mp4" media="${TALL_MQ}">
            <source src="${esc(tall.webm)}" type="video/webm" media="${TALL_MQ}">` : ''}
            <source src="${esc(main.mp4)}" type="video/mp4">
            <source src="${esc(main.webm)}" type="video/webm">
          </video>
        </div>`;

/* Project page: the phone recording on its own, no box and no label, beside
   the title. The video's dark margin fades into the page (CSS mask). */
const phoneVideo = (label, v) => `<div class="proj-phone" data-reveal>
      <video class="proj-phone__video" autoplay muted loop playsinline disablepictureinpicture disableremoteplayback preload="metadata" width="${v.width}" height="${v.height}" poster="${esc(v.poster)}" aria-label="${esc(label)}" data-loop-video>
        <source src="${esc(v.mp4)}" type="video/mp4">
        <source src="${esc(v.webm)}" type="video/webm">
      </video>
    </div>`;

/* The home page card when the video is a phone recording: a phone standing
   on a desk, playing just the screen part of the video. `screen` (js/data.js)
   is the screen's box inside the video frame, in video pixels; the video is
   scaled and shifted so that box fills the phone's screen exactly. The site
   in the video has no status bar, so the phone draws one (9:41, signal,
   battery) above it, under the Dynamic Island. */
const pct = (n) => `${+(n * 100).toFixed(3)}%`;
const STATUS_ICONS = `<svg viewBox="0 0 66 12" fill="currentColor" aria-hidden="true">
              <rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8"/>
              <path d="M30 3.2a10 10 0 0 1 7.6 3.1l1.2-1.3a11.8 11.8 0 0 0-17.6 0l1.2 1.3A10 10 0 0 1 30 3.2Zm0 3.4a6.4 6.4 0 0 1 4.6 1.9l1.2-1.3a8.2 8.2 0 0 0-11.6 0l1.2 1.3A6.4 6.4 0 0 1 30 6.6Zm0 3.3a3 3 0 0 1 2.2.9L30 13.2l-2.2-2.4a3 3 0 0 1 2.2-.9Z"/>
              <rect x="43.5" y=".5" width="20" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".4"/><rect x="45.5" y="2.5" width="14" height="7" rx="1.8"/><path d="M65 4.2v3.6a2 2 0 0 0 0-3.6Z" opacity=".45"/>
            </svg>`;
const phoneMedia = (label, main, classes) => {
  const s = main.screen;
  const vars = [
    `--vw:${pct(s.frameW / s.w)}`, `--vh:${pct(s.frameH / s.h)}`,
    `--vl:${pct(-s.x / s.w)}`, `--vt:${pct(-s.y / s.h)}`
  ].join(';');
  const [c1, c2] = main.callouts || [];
  const callout = (n, text) => text ? `
          <p class="callout callout--${SOLUTIONS[n].cls}">
            <span class="callout__label"><span class="callout__dot" aria-hidden="true"></span>${n === 1 ? 'On your website' : 'Behind the scenes'}</span>
            <span class="callout__text">${esc(text)}</span>
          </p>` : '';
  return `<div class="${classes} media-video desk">
          <span class="desk__light" aria-hidden="true"></span>
          <span class="desk__badge">Demo</span>${c1 || c2 ? `
          <div class="desk__callouts">${callout(1, c1)}${callout(2, c2)}
          </div>` : ''}
          <div class="device">
            <span class="device__btn device__btn--action" aria-hidden="true"></span>
            <span class="device__btn device__btn--up" aria-hidden="true"></span>
            <span class="device__btn device__btn--down" aria-hidden="true"></span>
            <span class="device__btn device__btn--power" aria-hidden="true"></span>
            <div class="device__screen">
              <div class="device__status" aria-hidden="true">
                <span class="device__time">9:41</span>
                <span class="device__island"></span>
                <span class="device__icons">${STATUS_ICONS}</span>
              </div>
              <div class="device__video" style="${vars}" data-sample="${s.x + 40},${s.y + 6}" data-screen="${s.x},${s.y},${s.w},${s.h}">
                <video autoplay muted loop playsinline disablepictureinpicture disableremoteplayback preload="metadata" poster="${esc(main.poster)}" aria-label="${esc(label)}" data-loop-video>
                  <source src="${esc(main.mp4)}" type="video/mp4">
                  <source src="${esc(main.webm)}" type="video/webm">
                </video>
              </div>
            </div>
          </div>
        </div>`;
};

const forkConnector = `
        <svg class="fork-connector" viewBox="0 0 1000 90" preserveAspectRatio="none" fill="none" stroke-width="1.5" aria-hidden="true">
          <path d="M500 0V34" stroke="#F3F1EC" opacity=".4"/>
          <path class="flow" d="M500 34C500 70 250 50 250 90" stroke="#5B8CFF"/>
          <path class="flow" d="M500 34C500 70 750 50 750 90" stroke="#FF8A3D"/>
        </svg>`;

/* Both solutions are delivered together: 1 is what customers see on the
   website (blue), 2 is the system behind it (orange). */
const SOLUTIONS = {
  1: { cls: 'a', label: 'Solution 1 · On your website', chip: 'What customers see' },
  2: { cls: 'b', label: 'Solution 2 · Behind the scenes', chip: 'What saves you time' }
};

const solutionCard = (n, { name, description }) => {
  const s = SOLUTIONS[n];
  return `
        <article class="sol sol--${s.cls}">
          <div class="sol__top"><span class="sol__bar" aria-hidden="true"></span></div>
          <p class="sol__label">${s.label}</p>
          <h3 class="sol__title">${esc(name)}</h3>
          <p class="sol__body">${esc(description)}</p>
          <div class="sol__chips">
            <span class="chip">${s.chip}</span>
          </div>
        </article>`;
};

/* ------------------------------------------------- home page work cards --- */

const workCard = (project) => `
      <a class="pcard" href="/work/${project.slug}/" data-reveal>
        ${project.video
          ? (project.video.card.screen ? phoneMedia : videoMedia)(project.video.label, project.video.card, 'pcard__media')
          : media(
              project.images.cover,
              `${project.name} — ${project.category}`,
              'Project screenshot',
              project.tint,
              'pcard__media'
            )}
        <div class="pcard__foot">
          <div class="pcard__text">
            <p class="pcard__meta"><span class="pcard__n">${esc(project.number)} · </span>${esc(project.category)} · ${esc(project.year)}</p>
            <h3 class="pcard__title">${esc(project.name)}</h3>
            <p class="pcard__summary">${esc(project.summary)}</p>
          </div>
          <span class="arrow-btn" aria-hidden="true">
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13 13 5M6.5 5H13v6.5"/></svg>
          </span>
        </div>
      </a>`;

const workGrid = `
    <div class="work__grid">${live.map(workCard).join('\n')}
    </div>`;

/* The gallery shows once a project has a real screenshot; with none at all,
   a real project leaves it out rather than show empty panels. Placeholder
   projects (name in [brackets]) keep the panels as a guide. */
const hasGallery = (project) =>
  project.name.startsWith('[') ||
  Boolean(project.images.desktop || project.images.phone);

/* ----------------------------------------------------------- page shell --- */

/* Main menu. The Contact pill is separate (it is the call to action). */
const NAV = [
  { key: 'services', href: '/services/', label: 'Services' },
  { key: 'work', href: '/work/', label: 'Work' },
  { key: 'about', href: '/about/', label: 'About' }
];
const current = (key, active) => (key === active ? ' aria-current="page"' : '');

const head = ({ title, description, path, type = 'website', noindex = false }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">${noindex ? `
<meta name="robots" content="noindex">` : `
<link rel="canonical" href="${SITE}${path}">`}
<meta name="theme-color" content="#0A0A0B">

<meta property="og:type" content="${type}">
<meta property="og:site_name" content="2 Solutions">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="2 Solutions — one problem, two solutions.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/assets/og-image.png">

<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/css/style.css?v=${V}">
<script>
/* Reloading a page starts at the top of it, even with a #section in the
   address. Only reloads: back and forward still return to where you were
   (scroll restoration goes back to "auto" once the page has loaded). */
(function () {
  var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  var reload = nav ? nav.type === "reload" : !!(performance.navigation && performance.navigation.type === 1);
  if (!reload) return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  var top = function () { window.scrollTo(0, 0); };
  top();
  addEventListener("DOMContentLoaded", top);
  addEventListener("load", function () {
    top();
    requestAnimationFrame(top);
    setTimeout(function () { if ("scrollRestoration" in history) history.scrollRestoration = "auto"; }, 0);
  });
})();

/* Reveal-on-scroll is CSS-driven and only applies under .js. If js/main.js
   never runs (blocked, old browser, network), un-hide everything so no copy
   is ever stuck invisible. */
document.documentElement.classList.add("js");
addEventListener("load", function () {
  setTimeout(function () {
    /* js/main.js sets data-reveal-ready on <html> as soon as it runs. If it
       is there, the reveals are handled: do nothing. */
    if (document.documentElement.dataset.revealReady) return;
    var hidden = document.querySelectorAll("[data-reveal]");
    for (var i = 0; i < hidden.length; i++) hidden[i].classList.add("is-visible");
  }, 1200);
});
</script>
</head>`;

const header = (active) => `
<header class="site-header">
  <div class="container site-header__row">
    <a class="brand brand--two brand--tile" href="/" aria-label="2 Solutions — home">
      <span class="brand__tile">${MARK2(30)}</span>
      <span class="brand__name" aria-hidden="true">Solutions</span>
    </a>

    <nav class="site-nav" aria-label="Main">${NAV.map((n) => `
      <a class="site-nav__link" href="${n.href}"${current(n.key, active)}>${n.label}</a>`).join('')}
      <a class="btn btn--primary btn--sm flow-ring" href="/contact/"${current('contact', active)}>Contact<span class="flow-ring__ring" aria-hidden="true"></span></a>
    </nav>

    <button class="menu-btn flow-ring" type="button" id="menu-btn" aria-expanded="false" aria-controls="menu-panel" aria-label="Open menu">
      <span class="menu-btn__icon" aria-hidden="true"><span class="menu-btn__bar menu-btn__bar--a"></span><span class="menu-btn__bar menu-btn__bar--b"></span></span>
      <span class="flow-ring__ring" aria-hidden="true"></span>
    </button>
  </div>

  <nav class="menu-panel" id="menu-panel" aria-label="Mobile">
    <ul class="container">
      <li><a href="/"${current('home', active)}>Home</a></li>${NAV.map((n) => `
      <li><a href="${n.href}"${current(n.key, active)}>${n.label}</a></li>`).join('')}
      <li class="menu-panel__cta"><a class="btn btn--primary flow-ring" href="/contact/"${current('contact', active)}>Contact<span class="flow-ring__ring" aria-hidden="true"></span></a></li>
    </ul>
  </nav>

  <span class="site-header__stream" aria-hidden="true"></span>
</header>`;

const footer = () => `
<footer class="site-footer">
  <div class="container site-footer__row">
    <a class="brand brand--sm brand--two" href="/" aria-label="2 Solutions — home">${MARK2(22)}
      <span class="brand__name" aria-hidden="true">Solutions</span>
    </a>
    <span>Websites &amp; software · North America</span>
    <ul class="site-footer__links">${NAV.map((n) => `
      <li><a href="${n.href}">${n.label}</a></li>`).join('')}
      <li><a href="/contact/">Contact</a></li>
      <li><a href="/privacy/">Privacy</a></li>
    </ul>
    <span>&copy; <span data-year>${new Date().getFullYear()}</span> 2 Solutions</span>
  </div>
</footer>`;

const shell = ({ meta, active, body, emailjs = false }) => `${head(meta)}
<body>
<div class="page">

<a class="skip" href="#main">Skip to content</a>
${header(active)}

<main id="main">
${body.trim()}
</main>
${footer()}

</div>${emailjs ? `
<script src="${EMAILJS}" defer></script>` : ''}
<script type="module" src="/js/main.js?v=${V}"></script>
</body>
</html>
`;

/* ---------------------------------------------------- shared page blocks --- */

/* The closing band on every page except Home (its own) and Contact. */
const CTA = `<section class="container foot-cta">
  <div>
    <h2 class="foot-cta__h">Have a problem?</h2>
    <p class="foot-cta__sub">You&rsquo;ll get two solutions that work together.</p>
  </div>
  <a class="btn btn--primary btn--lg" href="/contact/">Start your website ${ARROW}</a>
</section>`;

/* "Brands we've worked with": one row of logos, each linking to the live
   site. Static while there are only a few; light tone, full colour on hover. */
const BRANDS = `<section class="brands" aria-labelledby="brands-h">
  <div class="container brands__row" data-reveal>
    <h2 class="brands__h" id="brands-h">Brands we&rsquo;ve worked with</h2>
    <ul class="brands__list">${brands.map((b) => `
      <li><a class="brands__link" href="${esc(b.url)}" target="_blank" rel="noopener" aria-label="Visit ${esc(b.name)} (opens in a new tab)"><img src="${esc(b.logo)}" alt="${esc(b.name)}" width="${b.width}" height="${b.height}" loading="lazy" decoding="async"></a></li>`).join('')}
    </ul>
  </div>
</section>`;

/* One project: a featured layout, the card beside a short write-up.
   Two or more: the staggered two-column grid of cards. */
const featured = (project) => `
    <div class="feature-work" data-reveal>
      <a class="pcard feature-work__card" href="/work/${project.slug}/" tabindex="-1" aria-hidden="true">
        ${project.video
          ? (project.video.card.screen ? phoneMedia : videoMedia)(project.video.label, project.video.card, 'pcard__media')
          : media(project.images.cover, `${project.name} — ${project.category}`, 'Project screenshot', project.tint, 'pcard__media')}
      </a>
      <div class="feature-work__aside">
        <p class="pcard__meta">${esc(project.category)} · ${esc(project.year)}</p>
        <h3 class="feature-work__title"><a href="/work/${project.slug}/">${esc(project.name)}</a></h3>
        <p class="feature-work__lead">${esc(project.lead)}</p>
        <ul class="feature-work__points">
          <li class="feature-work__point feature-work__point--a"><span class="feature-work__label">On the website</span>${esc(project.solution1.name)}</li>
          <li class="feature-work__point feature-work__point--b"><span class="feature-work__label">Behind the scenes</span>${esc(project.solution2.name)}</li>
        </ul>
        <div class="feature-work__actions">
          <a class="btn btn--primary" href="/work/${project.slug}/">Read the case study ${ARROW}</a>${project.liveUrl ? `
          <a class="btn btn--ghost" href="https://${esc(project.liveUrl)}" target="_blank" rel="noopener">Visit the live site ↗</a>` : ''}
        </div>
      </div>
    </div>`;

const WORK = live.length === 1 ? featured(live[0]) : workGrid;

const FORM = (await readFile(join(ROOT, 'src/partials/form.html'), 'utf8')).replace(/^<!--[\s\S]*?-->\n/, '');

const fill = (html) => html
  .replace(/\{\{FORM\}\}/g, () => FORM)
  .replace(/\{\{WORK\}\}/g, () => WORK)
  .replace(/\{\{BRANDS\}\}/g, () => BRANDS)
  .replace(/\{\{CTA\}\}/g, () => CTA)
  .replace(/\{\{ARROW\}\}/g, () => ARROW);

/* ---------------------------------------------------------- project page -- */

const projectBody = (project, next) => `
  <div class="container proj-top${project.video && project.video.hero.phone ? ' proj-top--phone' : ''}">
    <div class="proj-head">
      <a class="link-mono" href="/work/" data-reveal>← All work</a>
      <p class="proj-head__meta" data-reveal>${esc(project.category)} · ${esc(project.year)}</p>
      <h1 class="proj-head__h">
        <span class="mask reveal-mask"><span>${esc(project.name)}</span></span>
      </h1>
      <p class="proj-head__lead" data-reveal>${esc(project.lead)}</p>

      <dl class="meta-grid meta-grid--3" data-reveal>
        <div><dt>Client</dt><dd>${esc(project.client)}</dd></div>
        ${project.services ? `<div><dt>What we did</dt><dd>${esc(project.services)}</dd></div>` : ''}
        <div><dt>Live site</dt><dd>${
          project.liveUrl
            ? `<a href="https://${esc(project.liveUrl)}" target="_blank" rel="noopener">${esc(project.liveUrl)} ↗</a>`
            : '—'
        }</dd></div>
      </dl>
    </div>
    ${project.video && project.video.hero.phone ? phoneVideo(project.video.label, project.video.hero) : ''}
  </div>
  ${project.video && project.video.hero.phone ? '' : `
  <div class="container" data-reveal>
    ${project.video
      ? videoMedia(project.video.label, project.video.hero, 'media media--hero', project.video.heroTall)
      : media(project.images.hero, `${project.name} — main screen`, 'Hero screenshot', project.tint, 'media media--hero')}
  </div>`}

  <!-- the brief, both solutions and what we built: one short section -->
  <section class="section section--compact">
    <div class="container stack stack--tight">
      <div class="row2" data-reveal>
        <h2 class="label">What they wanted</h2>
        <p class="statement">${esc(project.problem)}</p>
      </div>
      <div data-reveal>${forkConnector}
        <div class="sol-grid">${solutionCard(1, project.solution1)}${solutionCard(2, project.solution2)}
        </div>
      </div>
      <div class="feature-grid feature-grid--4" data-reveal>${project.features
        .map(
          (feature, i) => `
        <article class="feature">
          <h3 class="feature__title">${esc(feature.title)}</h3>
          <p class="feature__body">${esc(feature.description)}</p>
        </article>`
        )
        .join('')}
      </div>
    </div>
  </section>

  ${hasGallery(project) ? `<!-- the live site: still screenshots, laptop and phone -->
  <section class="section section--compact">
    <div class="container stack stack--tight" data-reveal>
      <div class="shots">
        <figure class="shots__desktop">${project.images.desktop
          ? `<img src="${esc(project.images.desktop)}" alt="${esc(project.name)} website on a laptop" loading="lazy" decoding="async">`
          : '<span class="ph__label">Desktop screenshot</span>'}</figure>
        <figure class="shots__phone">${project.images.phone
          ? `<img src="${esc(project.images.phone)}" alt="${esc(project.name)} website on a phone" loading="lazy" decoding="async">`
          : '<span class="ph__label">Phone screenshot</span>'}</figure>
      </div>
      ${project.images.caption ? `<p class="caption">${esc(project.images.caption)}</p>` : ''}
    </div>
  </section>` : ''}

  ${project.result ? `<section class="section section--compact">
    <div class="container row2" data-reveal>
      <h2 class="label">The result</h2>
      <figure class="quote-fig">
        <blockquote class="quote">&ldquo;${esc(project.result.quote)}&rdquo;</blockquote>
        <figcaption class="quote__by">— ${esc(project.result.attribution)}</figcaption>
      </figure>
    </div>
  </section>` : ''}
${next ? `
<a class="next" href="/work/${next.slug}/">
  <div class="container next__row">
    <div>
      <p class="label">Next project</p>
      <p class="next__title">${esc(next.name)}</p>
    </div>
    <span class="next__arrow" aria-hidden="true">
      <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 28h40M36 16l12 12-12 12"/></svg>
    </span>
  </div>
</a>` : ''}
${CTA}`;

/* ----------------------------------------------------------------- pages --- */

const PAGES = [
  {
    src: 'home.html', out: 'index.html', active: 'home', emailjs: true,
    meta: {
      path: '/',
      title: '2 Solutions — Websites for restaurants and local businesses in the GTA',
      description: 'Websites for restaurants, local businesses and organizations, connected to your POS and the systems you already use. Custom software too.'
    }
  },
  {
    src: 'services.html', out: 'services/index.html', active: 'services',
    meta: {
      path: '/services/',
      title: 'Services — Websites, online ordering and POS integration · 2 Solutions',
      description: 'Websites for restaurants and local businesses, connected to your POS, online ordering, booking and payments. Custom software and care plans too.'
    }
  },
  {
    src: 'work.html', out: 'work/index.html', active: 'work',
    meta: {
      path: '/work/',
      title: 'Work — Websites and software we’ve built · 2 Solutions',
      description: 'Websites and software we’ve designed and built for restaurants and local businesses in the Greater Toronto Area.'
    }
  },
  {
    src: 'about.html', out: 'about/index.html', active: 'about',
    meta: {
      path: '/about/',
      title: 'About — 2 Solutions',
      description: 'A small web studio in the Greater Toronto Area. Every problem gets two solutions: what customers see on your website, and the system behind it that does the work.'
    }
  },
  {
    src: 'contact.html', out: 'contact/index.html', active: 'contact', emailjs: true,
    meta: {
      path: '/contact/',
      title: 'Contact — Start your website · 2 Solutions',
      description: 'Tell us about your business. We’ll come back with two solutions: the website, and what it can connect to.'
    }
  },
  {
    src: 'privacy.html', out: 'privacy/index.html', active: '',
    meta: {
      path: '/privacy/',
      title: 'Privacy — 2 Solutions',
      description: 'What the 2 Solutions website collects, why, and how to ask us to delete it.'
    }
  },
  {
    src: '404.html', out: '404.html', active: '', sitemap: false,
    meta: { path: '/404', title: 'Page not found — 2 Solutions', description: 'This page doesn’t exist.', noindex: true }
  }
];

const write = async (rel, html) => {
  const file = join(ROOT, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html, 'utf8');
  console.log('wrote ' + rel);
};

for (const pg of PAGES) {
  const body = fill(await readFile(join(ROOT, 'src/pages', pg.src), 'utf8'));
  await write(pg.out, shell({ meta: pg.meta, active: pg.active, body, emailjs: pg.emailjs }));
}

for (let i = 0; i < live.length; i++) {
  const project = live[i];
  const next = live.length > 1 ? live[(i + 1) % live.length] : null;
  await write(`work/${project.slug}/index.html`, shell({
    meta: {
      path: `/work/${project.slug}/`,
      type: 'article',
      title: `${project.name} — ${project.category} · 2 Solutions`,
      description: project.lead
    },
    active: 'work',
    body: projectBody(project, next)
  }));
}

/* Old generated project folders that no longer match a live project. */
const keep = new Set(['index.html', ...live.map((p) => p.slug)]);
for (const entry of await readdir(join(ROOT, 'work'))) {
  if (!keep.has(entry)) console.warn(`! work/${entry} is not a live project: delete it (git rm -r work/${entry})`);
}

const urls = [
  ...PAGES.filter((p) => p.sitemap !== false).map((p) => [p.meta.path, p.meta.path === '/' ? '1.0' : '0.8']),
  ...live.map((p) => [`/work/${p.slug}/`, '0.7'])
];
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([path, pr]) => `  <url><loc>${SITE}${path}</loc><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);

console.log(`done: ${PAGES.length} pages + ${live.length} project page(s), assets v=${V}`);
