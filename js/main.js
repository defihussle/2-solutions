/* Shared behaviour: header, mobile nav, footer year, email links, scroll
   reveal, card glow, blueprint before/after tabs, and the audit intake form.
   Plain JavaScript, no build step. */

(function () {
  "use strict";

  /* The one place the contact address lives. It fills every [data-email]. */
  var EMAIL = "duridevelopments@gmail.com";

  var reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  /* ---------- header: border once the page scrolls ---------- */

  var header = document.querySelector(".site-header");
  if (header) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- mobile nav ---------- */

  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    var setOpen = function (open) {
      links.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", function () {
      setOpen(!links.classList.contains("is-open"));
    });

    // Close after tapping a link, or tapping anywhere outside the menu.
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (links.classList.contains("is-open") && !e.target.closest(".nav")) setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Widening past the breakpoint hides the toggle. Reset so aria-expanded
    // does not keep reporting a menu that is not on screen.
    var wide = window.matchMedia("(min-width: 860px)");
    var onWide = function (e) { if (e.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* ---------- year in the footer ---------- */

  var year = document.querySelectorAll("[data-year]");
  for (var i = 0; i < year.length; i++) {
    year[i].textContent = String(new Date().getFullYear());
  }

  /* ---------- email links ---------- */

  var slots = document.querySelectorAll("[data-email]");
  for (var j = 0; j < slots.length; j++) {
    var slot = slots[j];
    slot.textContent = EMAIL;
    if (slot.tagName === "A") slot.setAttribute("href", "mailto:" + EMAIL);
  }

  /* ---------- scroll reveal ---------- */

  var reveals = document.querySelectorAll("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    for (var r = 0; r < reveals.length; r++) reveals[r].classList.add("is-in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (!entries[k].isIntersecting) continue;
        entries[k].target.classList.add("is-in");
        io.unobserve(entries[k].target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    for (var r2 = 0; r2 < reveals.length; r2++) io.observe(reveals[r2]);
  }

  /* ---------- card border glow follows the pointer ---------- */

  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    var cards = document.querySelectorAll(".card");
    var trackGlow = function (e) {
      var box = this.getBoundingClientRect();
      this.style.setProperty("--mx", (e.clientX - box.left) + "px");
      this.style.setProperty("--my", (e.clientY - box.top) + "px");
    };
    for (var c = 0; c < cards.length; c++) cards[c].addEventListener("pointermove", trackGlow);
  }

  /* ---------- blueprint before / after tabs ---------- */

  var tablists = document.querySelectorAll("[data-tabs]");
  for (var t = 0; t < tablists.length; t++) setupTabs(tablists[t]);

  function setupTabs(list) {
    var tabs = list.querySelectorAll('[role="tab"]');

    function select(tab, focus) {
      for (var n = 0; n < tabs.length; n++) {
        var on = tabs[n] === tab;
        tabs[n].setAttribute("aria-selected", on ? "true" : "false");
        tabs[n].tabIndex = on ? 0 : -1;
        var panel = document.getElementById(tabs[n].getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      }
      if (focus) tab.focus();
    }

    list.addEventListener("click", function (e) {
      var tab = e.target.closest('[role="tab"]');
      if (tab) select(tab, false);
    });

    // Arrow keys move between tabs, as screen-reader users expect.
    list.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var idx = Array.prototype.indexOf.call(tabs, document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      var next = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      select(tabs[next], true);
    });
  }

  /* ---------- audit intake form -> EmailJS ---------- */

  /* EmailJS IDs. The public key is meant to sit in browser code; abuse is
     limited from the EmailJS dashboard (allowed origins, rate limits). */
  var EMAILJS_SERVICE_ID = "service_cbahyub";
  var EMAILJS_TEMPLATE_ID = "template_sebyv9c";
  var EMAILJS_PUBLIC_KEY = "1SZ-kimtx32LCUexe";

  var form = document.getElementById("audit-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var button = form.querySelector('button[type="submit"]');
  var sending = false;

  function say(text, isError) {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle("is-error", !!isError);
  }

  function flag(field, bad) {
    if (bad) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  // Either an email address or a phone number with at least 10 digits.
  function contactKind(value) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "email";
    var digits = value.replace(/\D/g, "");
    if (/^[\d\s()+.\-]+$/.test(value) && digits.length >= 10 && digits.length <= 15) return "phone";
    return "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;

    var f = form.elements;
    var who = (f.who.value || "").trim();
    var bottleneck = (f.bottleneck.value || "").trim();
    var contact = (f.contact.value || "").trim();
    var kind = contactKind(contact);

    flag(f.who, !who);
    flag(f.bottleneck, !bottleneck);
    flag(f.contact, !kind);

    if (!who || !bottleneck || !contact) {
      say("Please fill in all three fields. A sentence on the bottleneck is plenty.", true);
      return;
    }
    if (!kind) {
      say("Please enter an email address or a 10-digit phone number so we can reply.", true);
      f.contact.focus();
      return;
    }

    // Bots fill the hidden field. Pretend it worked and send nothing.
    if (f.website && f.website.value) {
      form.reset();
      say("Thanks — we've got it. We'll reply within a couple of business days.");
      return;
    }

    // The CDN script can be blocked (ad blocker, offline). Say so plainly.
    if (!window.emailjs) {
      say("The form could not load. Please email " + EMAIL + " instead.", true);
      return;
    }

    sending = true;
    if (button) button.disabled = true;
    say("Sending…");

    var message =
      "Biggest manual bottleneck:\r\n" + bottleneck +
      "\r\n\r\nContact (" + kind + "): " + contact +
      "\r\nSource: 15-min systems audit form";

    window.emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { name: who, business: who, email: contact, message: message },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      .then(
        function () {
          form.reset();
          say("Thanks — your audit request is in. We'll reply within a couple of business days.");
        },
        function () {
          say("Sorry, that did not send. Please try again, or email " + EMAIL + ".", true);
        }
      )
      .then(function () {
        sending = false;
        if (button) button.disabled = false;
      });
  });
})();
