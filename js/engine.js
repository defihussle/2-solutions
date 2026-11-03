/* Hero telemetry card: replays an example field-automation run, step by step.
 *
 * The HTML already shows the finished run, so with no JavaScript (or reduced
 * motion) the card is complete and readable. With JavaScript, each step goes
 * queued -> active (message types out) -> done, then the run rests and loops.
 *
 * Everything is a pure function of elapsed time (render(ms)), so pausing is
 * just "stop the frame loop" and resuming starts a fresh run. The DOM is only
 * touched when something actually changes, not every frame.
 */

(function () {
  "use strict";

  var root = document.getElementById("engine");
  if (!root) return;

  var reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
  if (reduceMotion) return;

  var steps = root.querySelectorAll("[data-step]");
  var runEl = root.querySelector("[data-run]");
  var totalEl = root.querySelector("[data-total]");
  var bar = root.querySelector("[data-progress]");

  // Badge text while running and once done. The done timestamps are the
  // simulated pipeline times, which is why they add up to about 2 seconds
  // even though the replay is slowed down enough to read.
  var LABELS = [
    { queued: "[ QUEUED ]", active: "[● PARSING]", done: "[✓ PARSED]" },
    { queued: "[ QUEUED ]", active: "[● EXECUTING]", done: "[✓ SYNCED]" },
    { queued: "[ QUEUED ]", active: "[● SENDING]", done: "[✓ COMPLETE]" }
  ];
  var STAMPS = ["t+0.42s", "t+1.37s", "t+2.04s"];
  var TOTAL = "2.04s";

  /* ---------------- timeline ---------------- */

  var LEAD = 600;      // pause after reset before step 1 starts
  var TYPE_MS = 26;    // per character
  var HOLD = 650;      // after typing, before the step flips to done
  var GAP = 280;       // between steps
  var REST = 3800;     // finished run stays on screen this long

  var items = [];
  var t = LEAD;
  for (var i = 0; i < steps.length; i++) {
    var el = steps[i];
    var typed = el.querySelector("[data-typed]");
    var text = typed.textContent;
    var typeEnd = t + text.length * TYPE_MS;
    items.push({
      el: el,
      typed: typed,
      ghost: el.querySelector("[data-ghost]"),
      badge: el.querySelector("[data-badge]"),
      stamp: el.querySelector("[data-t]"),
      text: text,
      start: t,
      done: typeEnd + HOLD,
      state: "",
      shown: -1
    });
    t = typeEnd + HOLD + GAP;
  }
  var RUN_END = t - GAP;
  var CYCLE = RUN_END + REST;

  /* ---------------- rendering ---------------- */

  function setState(item, index, state) {
    if (item.state === state) return;
    item.state = state;
    item.el.classList.remove("is-queued", "is-active", "is-done");
    item.el.classList.add("is-" + state);
    item.badge.textContent = LABELS[index][state];
    item.stamp.textContent = state === "done" ? STAMPS[index] : "";
  }

  function setTyped(item, n) {
    if (item.shown === n) return;
    item.shown = n;
    // The untyped remainder stays in the layout, invisible, so the card
    // never changes height while text types out.
    item.typed.textContent = item.text.slice(0, n);
    item.ghost.textContent = item.text.slice(n);
  }

  var finished = null;
  var lastProgress = -1;

  function render(ms) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var state = ms < it.start ? "queued" : ms < it.done ? "active" : "done";
      var n = ms < it.start ? 0 : Math.min(it.text.length, Math.floor((ms - it.start) / TYPE_MS));
      setState(it, i, state);
      setTyped(it, n);
    }

    var isDone = ms >= RUN_END;
    if (isDone !== finished) {
      finished = isDone;
      totalEl.textContent = isDone ? TOTAL : "—";
    }

    var p = Math.round(Math.min(1, ms / RUN_END) * 1000) / 1000;
    if (p !== lastProgress) {
      lastProgress = p;
      bar.style.transform = "scaleX(" + p + ")";
    }
  }

  function newRunId() {
    var hex = Math.floor(Math.random() * 0xffffff).toString(16).toUpperCase();
    runEl.textContent = "RUN " + ("000000" + hex).slice(-6);
  }

  /* ---------------- loop ---------------- */

  var t0 = 0;
  var rafId = 0;
  var running = false;
  var inView = true;

  function frame(now) {
    if (!running) return;
    if (!t0) t0 = now;
    var ms = now - t0;
    if (ms >= CYCLE) {
      t0 = now;
      ms = 0;
      newRunId();
    }
    render(ms);
    rafId = window.requestAnimationFrame(frame);
  }

  function start() {
    if (running || !inView || document.hidden) return;
    running = true;
    t0 = 0;               // resume with a fresh run rather than mid-sentence
    newRunId();
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) start();
      else stop();
    }, { threshold: 0.15 }).observe(root);
  }

  render(0);
  start();
})();
