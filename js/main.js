/* Site behaviour: hero canvas, mobile menu, footer year, the "Try a problem"
   picker, the scroll-reveal fallback and the audit intake form.
   ES module, no build step. Content is readable with this file blocked. */

import { initForkHero } from './fork-hero.js';
import { problems } from './data.js';

const reduceMotion = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false;

/* ------------------------------------------------------------ hero canvas -- */

const canvas = document.getElementById('hero-canvas');
if (canvas) initForkHero(canvas, { density: 1, speed: 1 });

/* ----------------------------------------------------------- mobile menu -- */

const menuBtn = document.getElementById('menu-btn');
const menuPanel = document.getElementById('menu-panel');

if (menuBtn && menuPanel) {
  const setOpen = (open) => {
    menuPanel.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.textContent = open ? 'Close' : 'Menu';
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

/* "Get early access" scrolls to the form (plain anchor, works without JS)
   and pre-fills the problem field, but only if the visitor has not typed
   anything there yet. */
const earlyAccess = document.getElementById('early-access');
const problemField = document.getElementById('problem');

if (earlyAccess && problemField) {
  earlyAccess.addEventListener('click', () => {
    if (!problemField.value.trim()) {
      problemField.value = earlyAccess.dataset.prefill || '';
    }
  });
}

/* --------------------------------------------------------- scroll reveal -- */

/* Tells the inline safety net in the page head that this module is running,
   so it leaves the reveals alone. Set before the observer, not after: what
   follows is exactly what the net stands in for. The name is deliberately not
   data-reveal, which is the selector the reveals themselves use. */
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

/* Kept from the previous site. EmailJS IDs are meant to sit in browser code;
   abuse is limited from the EmailJS dashboard (allowed origins, rate limits). */
const EMAILJS_SERVICE_ID = 'service_cbahyub';
const EMAILJS_TEMPLATE_ID = 'template_sebyv9c';
const EMAILJS_PUBLIC_KEY = '1SZ-kimtx32LCUexe';

/* Shown to visitors if the form cannot send. Replace with the real address. */
const EMAIL = '[hello@yourdomain.ca]';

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

  const flag = (field, bad) => {
    if (bad) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  };

  // Either an email address or a phone number with at least 10 digits.
  const contactKind = (value) => {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'email';
    const digits = value.replace(/\D/g, '');
    if (/^[\d\s()+.\-]+$/.test(value) && digits.length >= 10 && digits.length <= 15) return 'phone';
    return '';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending) return;

    const f = form.elements;
    const who = (f.who.value || '').trim();
    const problem = (f.problem.value || '').trim();
    const contact = (f.contact.value || '').trim();
    const kind = contactKind(contact);

    flag(f.who, !who);
    flag(f.problem, !problem);
    flag(f.contact, !kind);

    if (!who || !problem || !contact) {
      say('Please fill in all three fields. A sentence on the problem is plenty.', true);
      return;
    }
    if (!kind) {
      say('Please enter an email address or a 10-digit phone number so we can reply.', true);
      f.contact.focus();
      return;
    }

    // Bots fill the hidden field. Pretend it worked and send nothing.
    if (f.website && f.website.value) {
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

    const message =
      'The problem:\r\n' + problem +
      '\r\n\r\nContact (' + kind + '): ' + contact +
      '\r\nSource: 2 Solutions — start a project form';

    window.emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { name: who, business: who, email: contact, message },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      .then(
        () => {
          form.reset();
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
