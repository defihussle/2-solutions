/* Site behaviour: home hero (pause), mobile menu, footer year, the "Try a
   problem" picker, the scroll-reveal fallback and the audit intake form.
   ES module, no build step. Content is readable with this file blocked. */

import { problems } from './data.js';

const reduceMotion = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false;

/* -------------------------------------------------------------- home hero -- */

/* The animated text hero is CSS only. Here: the pause button (the loop runs
   20 seconds and repeats, so people can stop it), and pausing while the hero
   is off screen. Pausing freezes every part together, so the scenes stay in
   step. Under reduced motion the CSS shows the last scene, still, and hides
   the button. */
const khero = document.querySelector('.khero');

if (khero) {
  const pauseBtn = khero.querySelector('.khero__pause');
  let held = false;    // paused with the button
  let offscreen = false;
  const apply = () => {
    khero.classList.toggle('is-paused', held || offscreen);
    khero.classList.toggle('is-held', held);
  };

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      held = !held;
      pauseBtn.setAttribute('aria-label', held ? 'Play the animation' : 'Pause the animation');
      apply();
    });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      offscreen = !entries[0].isIntersecting;
      apply();
    }).observe(khero);
  }
}

/* ----------------------------------------------------------- mobile menu -- */

const menuBtn = document.getElementById('menu-btn');
const menuPanel = document.getElementById('menu-panel');

if (menuBtn && menuPanel) {
  const setOpen = (open) => {
    menuPanel.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    // The button is an icon (two bars that cross into an X, in CSS), so the
    // name screen readers hear is its aria-label.
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  menuBtn.addEventListener('click', () => {
    setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
  });

  menuPanel.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menuBtn.focus();
    }
  });

  // Widening past the breakpoint hides the button; reset so aria-expanded
  // never reports a panel that is not on screen.
  const wide = window.matchMedia('(min-width: 761px)');
  const onWide = (e) => { if (e.matches) setOpen(false); };
  if (wide.addEventListener) wide.addEventListener('change', onWide);
  else if (wide.addListener) wide.addListener(onWide);
}

/* -------------------------------------------------------- sticky header -- */

const header = document.querySelector('.site-header');

if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* -------------------------------------------- nav dot (hover + section) -- */

/* One small blue dot that slides under the hovered link and, otherwise,
   sits under the link for the current page (aria-current, set by the build)
   or, for same-page #links, the section on screen. */
const siteNav = document.querySelector('.site-nav');

if (siteNav) {
  const links = Array.from(siteNav.querySelectorAll('.site-nav__link'));
  const dot = document.createElement('span');
  dot.className = 'nav-dot';
  dot.setAttribute('aria-hidden', 'true');
  siteNav.appendChild(dot);

  let active = links.find((l) => l.getAttribute('aria-current') === 'page') || null;
  let hovered = null;  // link under the pointer / keyboard focus

  const place = (link) => {
    if (!link) { dot.classList.remove('is-on'); return; }
    const nr = siteNav.getBoundingClientRect();
    const lr = link.getBoundingClientRect();
    const x = lr.left - nr.left + lr.width / 2 - 2;
    const y = lr.bottom - nr.top + 6;
    // Appearing from nothing: jump into place, then slide from there on.
    const jump = !dot.classList.contains('is-on');
    dot.classList.toggle('is-jump', jump);
    dot.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    if (jump) void dot.offsetWidth;
    dot.classList.add('is-on');
    dot.classList.remove('is-jump');
  };
  const update = () => place(hovered || active);

  links.forEach((link) => {
    link.addEventListener('mouseenter', () => { hovered = link; update(); });
    link.addEventListener('focus', () => { hovered = link; update(); });
    link.addEventListener('blur', () => { hovered = null; update(); });
  });
  siteNav.addEventListener('mouseleave', () => { hovered = null; update(); });
  window.addEventListener('resize', update);
  // Current page: show the dot from the start, and again once the fonts have
  // loaded (they change the links' widths).
  if (active) {
    update();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    window.addEventListener('load', update, { once: true });
  }

  // Section on screen: whichever section crosses a band just above the middle.
  const byId = {};
  links.forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href.charAt(0) === '#') byId[href.slice(1)] = link;
  });
  const sections = document.querySelectorAll('main section[id]');
  if (sections.length && Object.keys(byId).length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active = byId[entry.target.id] || null;
      });
      update();
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => io.observe(s));
  }
}

/* --------------------------------------------------- favicon flow (tab) -- */

/* On load, play a short version of the logo's flow in the tab icon for ~3s
   by redrawing a 32x32 canvas, then put the static icon back. Browsers that
   ignore favicon changes simply keep showing the static icon. */
const playFavicon = () => {
  if (reduceMotion) return;
  const icons = Array.from(document.querySelectorAll('link[rel~="icon"]'));
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const ctx = c.getContext && c.getContext('2d');
  if (!icons.length || !ctx || !window.Path2D) return;

  const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const col = dark
    ? { s: '#F3F1EC', a: '#5B8CFF', b: '#FF8A3D' }
    : { s: '#0A0A0B', a: '#2F5BD8', b: '#D9601A' };
  const saved = icons.map((l) => [l, l.getAttribute('href'), l.getAttribute('type')]);
  const stem = new Path2D('M3 16h10');
  const top = new Path2D('M13 16c6 0 7-9 16-9');
  const bot = new Path2D('M13 16c6 0 7 9 16 9');

  // Point at progress t (0..1) along stem + branch; the stem is ~37% of it.
  const S = 0.37;
  const cubic = (p0, p1, p2, p3, u) => {
    const k = 1 - u;
    return k * k * k * p0 + 3 * k * k * u * p1 + 3 * k * u * u * p2 + u * u * u * p3;
  };
  const at = (t, lower) => {
    if (t < S) return [3 + 10 * (t / S), 16];
    const u = (t - S) / (1 - S), y = lower ? 25 : 7;
    return [cubic(13, 19, 20, 29, u), cubic(16, 16, y, y, u)];
  };

  const DURATION = 3000, LOOP = 1200;
  const start = performance.now();
  let last = 0;

  const restore = () => saved.forEach(([l, href, type]) => {
    l.setAttribute('href', href);
    if (type) l.setAttribute('type', type); else l.removeAttribute('type');
  });

  const frame = (now) => {
    const t0 = now - start;
    if (t0 >= DURATION) { restore(); return; }
    if (now - last >= 80) {
      last = now;
      ctx.clearRect(0, 0, 32, 32);
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = col.s; ctx.stroke(stem);
      ctx.strokeStyle = col.a; ctx.stroke(top);
      ctx.strokeStyle = col.b; ctx.stroke(bot);
      ctx.globalAlpha = 1;
      for (let i = 0; i < 3; i++) {
        for (let lower = 0; lower < 2; lower++) {
          const t = (t0 / LOOP + i / 3 + lower / 6) % 1;
          const p = at(t, lower);
          ctx.fillStyle = t < S ? col.s : (lower ? col.b : col.a);
          ctx.beginPath(); ctx.arc(p[0], p[1], 2.3, 0, Math.PI * 2); ctx.fill();
        }
      }
      let url;
      try { url = c.toDataURL('image/png'); } catch (e) { restore(); return; }
      icons.forEach((l) => { l.setAttribute('type', 'image/png'); l.setAttribute('href', url); });
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};

if (document.readyState === 'complete') playFavicon();
else window.addEventListener('load', playFavicon, { once: true });

/* ------------------------------------------------------------ footer year -- */

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

/* -------------------------------------------------------- problem picker -- */

const picker = document.getElementById('problem-picker');
const solGrid = document.getElementById('solution-cards');

if (picker && solGrid) {
  const slots = {
    aTitle: solGrid.querySelector('[data-slot="a-title"]'),
    aBody: solGrid.querySelector('[data-slot="a-body"]'),
    bTitle: solGrid.querySelector('[data-slot="b-title"]'),
    bBody: solGrid.querySelector('[data-slot="b-body"]')
  };

  const show = (index) => {
    const entry = problems[index];
    if (!entry) return;

    picker.querySelectorAll('.pill').forEach((pill, i) => {
      pill.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });

    slots.aTitle.textContent = entry.a.title;
    slots.aBody.textContent = entry.a.body;
    slots.bTitle.textContent = entry.b.title;
    slots.bBody.textContent = entry.b.body;

    if (reduceMotion) return;
    // Restart the fade-up on the two cards.
    solGrid.classList.remove('is-swapping');
    void solGrid.offsetWidth;
    solGrid.classList.add('is-swapping');
  };

  picker.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    show(Number(pill.dataset.index));
  });
}

/* ---------------------------------------------------- early access link -- */

/* "Get early access" (About page) links to /contact/?topic=early-access.
   There, pre-fill the message, but only if the visitor hasn't typed one, and
   tag the email so it's clear where it came from. */
const problemField = document.getElementById('problem');
let cameViaEarlyAccess = false; // sent to EmailJS as source: "Early access"

if (problemField && new URLSearchParams(window.location.search).get('topic') === 'early-access') {
  cameViaEarlyAccess = true;
  if (!problemField.value.trim()) {
    problemField.value = 'Early access: let me know when the new product launches.';
  }
}

/* --------------------------------------------------------- scroll reveal -- */

/* Tells the inline safety net in the page head that this module is running,
   so it leaves the reveals alone. Set before the observer, not after: what
   follows is exactly what the net stands in for. The name is deliberately not
   data-reveal, which is the selector the reveals themselves use. */
/* ---------------------------------------------------- project videos -- */
/* Silent loops (js/data.js `video`) autoplay muted. Under reduced motion,
   stop them and show the poster instead. */
/* Phones get the 4:5 cut (picked by the <source media>); match its poster. */
if (window.matchMedia('(max-width: 760px)').matches) {
  document.querySelectorAll('video[data-poster-tall]').forEach((video) => {
    video.poster = video.dataset.posterTall;
  });
}
if (reduceMotion) {
  document.querySelectorAll('video[data-loop-video]').forEach((video) => {
    video.removeAttribute('autoplay');
    video.pause();
    video.load();
  });
} else {
  /* Play each loop while it is on screen and pause it when it is not. iOS
     can refuse autoplay (Low Power Mode, data saver), which used to leave a
     play button over the poster; then the first tap or key press anywhere
     on the page starts every video that is in view. */
  const loops = [...document.querySelectorAll('video[data-loop-video]')];
  const inView = new Set();
  const play = (video) => {
    video.muted = true; /* iOS checks the property, not just the attribute */
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  };
  if (loops.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) { inView.add(target); play(target); }
        else { inView.delete(target); target.pause(); }
      });
    }, { threshold: 0.15 });
    loops.forEach((video) => io.observe(video));
  } else {
    loops.forEach((video) => { inView.add(video); play(video); });
  }
  const kick = () => inView.forEach((video) => { if (video.paused) play(video); });
  ['touchend', 'pointerdown', 'keydown'].forEach((type) =>
    document.addEventListener(type, kick, { passive: true }));
}

/* Phone on a desk (home card): like Safari on a real phone, tint the status
   bar to the colour at the top of the page in the video, so the two meet
   without a seam. Samples one pixel a few times a second while it plays.
   data-sample is the pixel in video coordinates (scripts/build-work.mjs). */
document.querySelectorAll('.device__video[data-sample]').forEach((box) => {
  const video = box.querySelector('video');
  const screen = box.closest('.device__screen');
  const desk = box.closest('.desk');
  const [sx, sy] = box.dataset.sample.split(',').map(Number);
  const [ax, ay, aw, ah] = (box.dataset.screen || '').split(',').map(Number);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 8;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let timer = 0;
  const sample = () => {
    if (video.readyState < 2) return;
    try {
      ctx.drawImage(video, sx, sy, 1, 1, 0, 0, 1, 1);
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      screen.style.setProperty('--screen-top', `rgb(${r} ${g} ${b})`);
      /* the glow behind the phone: the screen's average colour */
      if (desk && aw) {
        ctx.drawImage(video, ax, ay, aw, ah, 0, 0, 8, 8);
        const px = ctx.getImageData(0, 0, 8, 8).data;
        let R = 0, G = 0, B = 0;
        for (let i = 0; i < px.length; i += 4) { R += px[i]; G += px[i + 1]; B += px[i + 2]; }
        const n = px.length / 4;
        desk.style.setProperty('--glow', `rgb(${R / n | 0} ${G / n | 0} ${B / n | 0})`);
      }
    } catch (e) { /* leave it white */ }
  };
  const start = () => { clearInterval(timer); timer = setInterval(sample, 200); };
  video.addEventListener('playing', start);
  video.addEventListener('pause', () => { clearInterval(timer); sample(); });
  video.addEventListener('loadeddata', sample);
  if (!video.paused) start(); /* autoplay may have begun before this ran */
  else sample();
});

document.documentElement.dataset.revealReady = 'true';

/* This runs in every browser. Where CSS scroll-driven animation exists
   (Chrome), the stylesheet drives the reveal and the is-visible class is
   inert; in Safari and Firefox the class is what animates. One code path, so
   the browsers that cannot be tested from here behave like the one that can. */
const targets = document.querySelectorAll('[data-reveal]');

if (reduceMotion || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  targets.forEach((el) => io.observe(el));
}

/* ------------------------------------------------- audit intake -> EmailJS -- */

/* EmailJS IDs are public values meant to sit in browser code; abuse is
   limited from the EmailJS dashboard (allowed origins, rate limits). */
const EMAILJS_SERVICE_ID = 'service_xhe4k7m';
const EMAILJS_TEMPLATE_ID = 'template_sebyv9c';
const EMAILJS_PUBLIC_KEY = '1SZ-kimtx32LCUexe';

/* Shown to visitors if the form cannot send. */
const EMAIL = 'solutiondevelopments2@gmail.com';

const form = document.getElementById('audit-form');

if (form) {
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type="submit"]');
  let sending = false;

  const say = (text, isError) => {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('is-error', !!isError);
  };

  const field = {
    name: document.getElementById('f-name'),
    business: document.getElementById('f-business'),
    email: document.getElementById('f-email'),
    phone: document.getElementById('f-phone'),
    message: document.getElementById('problem'),
    trap: document.getElementById('website')
  };
  const val = (el) => (el && el.value ? el.value.trim() : '');

  // Friendly message under a field (empty string clears it).
  const setError = (el, text) => {
    if (!el) return;
    const err = document.getElementById(el.id + '-err');
    if (err) err.textContent = text;
    if (text) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  };

  // Typing in a flagged field clears its message.
  [field.name, field.email, field.phone, field.message].forEach((el) => {
    if (el) el.addEventListener('input', () => { if (el.getAttribute('aria-invalid')) setError(el, ''); });
  });

  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const isPhone = (v) => {
    const digits = v.replace(/\D/g, '');
    return /^[\d\s()+.\-]+$/.test(v) && digits.length >= 10 && digits.length <= 15;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending) return;

    const name = val(field.name);
    const business = val(field.business);
    const email = val(field.email);
    const phone = val(field.phone);
    const text = val(field.message);
    const needs = Array.from(form.querySelectorAll('input[name="need"]:checked')).map((c) => c.value);

    const errors = [
      [field.name, name ? '' : 'Please add your name.'],
      [field.email, !email ? 'Please add your email so we can reply.'
        : isEmail(email) ? '' : 'That email doesn’t look quite right. Check for typos?'],
      [field.phone, !phone || isPhone(phone) ? '' : 'That number looks incomplete. Leave it blank if you’d rather.'],
      [field.message, text ? '' : 'Tell us a little about it. A sentence or two is plenty.']
    ];
    errors.forEach(([el, msg]) => setError(el, msg));
    const firstBad = errors.find(([, msg]) => msg);
    if (firstBad) {
      say('');
      firstBad[0].focus();
      return;
    }

    // Bots fill the hidden field. Pretend it worked and send nothing.
    if (field.trap && field.trap.value) {
      form.reset();
      say('Thanks — we’ve got it. We’ll reply within a couple of business days.');
      return;
    }

    // The CDN script can be blocked (ad blocker, offline). Say so plainly.
    if (!window.emailjs) {
      say('The form could not load. Please email ' + EMAIL + ' instead.', true);
      return;
    }

    sending = true;
    if (button) button.disabled = true;
    say('Sending…');

    // One template variable per field (names must match the EmailJS template).
    const submittedAt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Toronto',
      month: 'short', day: 'numeric', year: 'numeric',
      hour: 'numeric', minute: '2-digit'
    }).format(new Date());

    const params = {
      name,
      business: business || '—',
      email,
      phone: phone || '—',
      services: needs.length ? needs.join(', ') : 'Not specified',
      message: text,
      source: cameViaEarlyAccess ? 'Early access' : 'Contact form',
      page_url: window.location.href,
      submitted_at: submittedAt
    };
    Object.keys(params).forEach((k) => { params[k] = String(params[k]).trim(); });

    window.emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, { publicKey: EMAILJS_PUBLIC_KEY })
      .then(
        () => {
          form.reset();
          cameViaEarlyAccess = false;
          say('Thanks — we’ve got it. You’ll hear back within a couple of business days.');
        },
        () => {
          say('Sorry, that did not send. Please try again, or email ' + EMAIL + '.', true);
        }
      )
      .then(() => {
        sending = false;
        if (button) button.disabled = false;
      });
  });
}
