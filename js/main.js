/* Shared behaviour: mobile nav, footer year, email links, contact form.
   Plain JavaScript. Runs on every page. */

(function () {
  "use strict";

  /* Replace this one line when the real inbox is ready.
     It fills the contact page, the footers, and the form's send button. */
  var EMAIL = "duridevelopments@gmail.com";

  /* ---------- mobile nav ---------- */

  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    function closeMenu() {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close the menu after tapping a link on a phone.
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });

    // Escape closes it, same as any other menu.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    // Widening past the breakpoint hides the toggle button. Reset the state so
    // aria-expanded does not keep reporting an open menu that is not there,
    // and so shrinking back down does not reopen it unexpectedly.
    var wide = window.matchMedia("(min-width: 721px)");
    var onWide = function (e) { if (e.matches) closeMenu(); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* ---------- year in the footer ---------- */

  var year = document.querySelectorAll("[data-year]");
  for (var i = 0; i < year.length; i++) {
    year[i].textContent = String(new Date().getFullYear());
  }

  /* ---------- email placeholders ---------- */

  var slots = document.querySelectorAll("[data-email]");
  for (var j = 0; j < slots.length; j++) {
    var el = slots[j];
    el.textContent = EMAIL;
    if (el.tagName === "A") el.setAttribute("href", "mailto:" + EMAIL);
  }

  /* ---------- contact form -> EmailJS ---------- */

  /* EmailJS IDs. The public key is meant to sit in browser code; abuse is
     limited from the EmailJS dashboard (allowed origins, rate limits). */
  var EMAILJS_SERVICE_ID = "service_cbahyub";
  var EMAILJS_TEMPLATE_ID = "template_sebyv9c";
  var EMAILJS_PUBLIC_KEY = "1SZ-kimtx32LCUexe";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var button = form.querySelector('button[type="submit"]');
  var sending = false;

  function say(text, isError) {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle("is-error", !!isError);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;

    var name = (form.elements.name.value || "").trim();
    var business = (form.elements.business.value || "").trim();
    var email = (form.elements.email.value || "").trim();
    var message = (form.elements.message.value || "").trim();

    if (!name || !email || !message) {
      say("Please fill in your name, email, and a short message.", true);
      return;
    }

    if (!form.elements.email.checkValidity()) {
      say("That email address does not look quite right. Please check it.", true);
      return;
    }

    // The CDN script can be blocked (ad blocker, offline). Say so plainly.
    if (!window.emailjs) {
      say("The form could not load. Please refresh the page and try again.", true);
      return;
    }

    sending = true;
    if (button) button.disabled = true;
    say("Sending…");

    window.emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { name: name, business: business || "-", email: email, message: message },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      .then(
        function () {
          form.reset();
          say("Thanks — your message was sent. We will reply within a couple of business days.");
        },
        function () {
          say("Sorry, your message did not send. Please try again in a moment.", true);
        }
      )
      .then(function () {
        sending = false;
        if (button) button.disabled = false;
      });
  });
})();
