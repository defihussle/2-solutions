/* Shared behaviour: mobile nav, footer year, email links, contact form.
   Plain JavaScript. Runs on every page. */

(function () {
  "use strict";

  /* Replace this one line when the real inbox is ready.
     It fills the contact page, the footers, and the form's send button. */
  var EMAIL = "REPLACE_WITH_YOUR_EMAIL@example.com";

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

  /* ---------- contact form -> mail client ---------- */

  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = (form.elements.name.value || "").trim();
    var from = (form.elements.email.value || "").trim();
    var business = (form.elements.business.value || "").trim();
    var message = (form.elements.message.value || "").trim();

    if (!name || !from || !message) {
      if (status) status.textContent = "Please fill in your name, email, and a short message.";
      return;
    }

    var subject = "Project enquiry from " + name;
    var body =
      "Name: " + name + "\r\n" +
      "Email: " + from + "\r\n" +
      "Business: " + (business || "-") + "\r\n\r\n" +
      message + "\r\n";

    var url =
      "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    // Windows caps how long a mailto: link it will hand to a mail client. Past
    // roughly 1900 characters the body gets silently truncated, or nothing
    // opens at all - so say so rather than let it fail quietly.
    if (url.length > 1900) {
      if (status) {
        status.textContent =
          "That message is a little long to hand to your mail app. Please " +
          "email " + EMAIL + " directly, or shorten it a bit.";
      }
      return;
    }

    window.location.href = url;

    if (status) {
      status.textContent =
        "Opening your mail app with the message ready to send. " +
        "If nothing opens, email " + EMAIL + " directly.";
    }
  });
})();
