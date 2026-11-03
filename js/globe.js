/* Particle globe: the ambient layer behind the homepage hero.
 *
 * Plain canvas 2D, no libraries and no build step. It sits behind the hero
 * copy at low opacity (set in CSS), mid-right behind the telemetry card on
 * desktop, and centred behind the headline on a phone, so it never pushes the
 * headline or the buttons down the page.
 *
 * The look: dense points, steel blue across the top half, ice blue across the
 * bottom, with a darker sparser band around the equator so the two halves
 * read as separate. Additive blending makes the crowded rim glow where points
 * pile up, which is what gives it depth rather than looking like scattered dots.
 *
 * Interaction: drag on empty hero space to spin it (with inertia), and on a
 * mouse the sphere leans gently toward the pointer.
 *
 * Performance notes, since this runs every frame at ~5000 points:
 *   - points are generated once, then only rotated and projected per frame
 *   - fillRect beats arc() by a wide margin for 1-2px dots
 *   - colours are quantised into a small number of buckets so the whole frame
 *     is drawn with ~40 fillStyle changes instead of one per point
 */

(function () {
  "use strict";

  var canvas = document.getElementById("globe");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  /* ---------------- tuning ---------------- */

  var CANDIDATES = 6400;   // before the equator band is thinned out
  var TILT = 0.30;         // fixed lean, radians
  var BASE_SPIN = 0.00016; // radians per millisecond
  var SHADE_STEPS = 18;    // colour buckets per hemisphere

  var reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  /* ---------------- the sphere ---------------- */

  // Fibonacci lattice: an even spread with no clumping at the poles.
  var pts = [];
  var golden = Math.PI * (3 - Math.sqrt(5));

  for (var i = 0; i < CANDIDATES; i++) {
    var y = 1 - (i / (CANDIDATES - 1)) * 2;      // +1 top .. -1 bottom
    var ring = Math.sqrt(Math.max(0, 1 - y * y));
    var theta = golden * i;

    // Thin the middle out. Nothing survives right at the equator, and the
    // odds climb back to 1 by about 27 degrees either side of it - wide enough
    // that the gold and white halves read as two separate bands.
    var band = Math.abs(y) / 0.27;
    if (band < 1) {
      var keep = band * band;                    // eased, so the edge is soft
      if (Math.random() > keep) continue;
    }

    pts.push({
      x: Math.cos(theta) * ring,
      y: y,
      z: Math.sin(theta) * ring,
      lat: y,
      // a little per-point variation so the surface is not perfectly even
      jitter: 0.72 + Math.random() * 0.55
    });
  }

  /* ---------------- colour ---------------- */

  // Steel blue above the equator, ice blue below, both fading toward the
  // middle. Built once into a lookup table, then indexed per point per frame.
  function mix(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];
  }

  var STEEL_HI = [125, 211, 252];  // near the top pole (#7DD3FC)
  var STEEL_LO = [12, 104, 160];   // deep steel, fading into the dark band
  var ICE_HI = [219, 234, 254];    // near the bottom pole
  var ICE_LO = [58, 88, 140];      // slate blue, fading into the dark band

  var palette = [];   // [hemisphere][shade] -> "r,g,b"
  for (var hemi = 0; hemi < 2; hemi++) {
    var row = [];
    for (var s = 0; s < SHADE_STEPS; s++) {
      var t = s / (SHADE_STEPS - 1);
      var rgb = hemi === 0 ? mix(STEEL_LO, STEEL_HI, t) : mix(ICE_LO, ICE_HI, t);
      row.push(rgb[0] + "," + rgb[1] + "," + rgb[2]);
    }
    palette.push(row);
  }

  // Assign each point its bucket once - latitude does not change as the
  // sphere spins around its vertical axis, so this never needs recomputing.
  for (var p = 0; p < pts.length; p++) {
    var pt = pts[p];
    var up = pt.lat >= 0;
    var strength = Math.min(1, Math.abs(pt.lat) / 0.85);
    pt.hemi = up ? 0 : 1;
    pt.shade = Math.min(SHADE_STEPS - 1, Math.round(strength * (SHADE_STEPS - 1)));
    // Points near the equator are dimmer as well as sparser.
    pt.dim = 0.25 + 0.75 * Math.min(1, Math.abs(pt.lat) / 0.42);
    // Steel blue carries less luminance than ice blue at the same alpha, so
    // the top half needs a push to hold its own against the bottom.
    pt.dim *= up ? 1.25 : 1.0;
  }

  /* ---------------- atmosphere ---------------- */

  // A handful of faint far-off specks so the frame is not empty black.
  var dust = [];
  for (var d = 0; d < 90; d++) {
    dust.push({
      x: Math.random(),
      y: Math.random(),
      a: 0.04 + Math.random() * 0.10,
      drift: (Math.random() - 0.5) * 0.00001
    });
  }

  /* ---------------- layout ---------------- */

  var w = 0, h = 0, dpr = 1;
  var cx = 0, cy = 0, radius = 0;

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var box = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(box.width));
    h = Math.max(1, Math.round(box.height));

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Perspective pushes the near pole outward, so the drawn sphere reads a
    // little larger than `radius` - about 1.12x. It is a background layer
    // now, so it is allowed to run behind the type; it just must not crop
    // awkwardly against the top of the frame.
    if (w >= 1024) {
      // Desktop: mid-right, behind the telemetry card.
      cx = w * 0.7;
      cy = h * 0.5;
      radius = Math.min(h * 0.4, w * 0.25);
    } else {
      // Phone and tablet: centred behind the pill, headline and subhead.
      cx = w * 0.5;
      radius = Math.min(w * 0.6, 300);
      cy = Math.min(radius + 36, h * 0.5);
    }
  }

  /* ---------------- drawing ---------------- */

  // Lean and extra yaw, eased toward the pointer on a mouse (see below).
  var tilt = TILT, tiltTarget = TILT;
  var yaw = 0, yawTarget = 0;

  // Key light direction: upper left, tipped toward the viewer.
  // (z is negative toward the camera, hence the negative LZ.)
  var LX = -0.46, LY = 0.60, LZ = -0.65;

  // Reused per frame: one bucket of screen positions per colour+alpha pair.
  var ALPHA_STEPS = 7;
  var buckets = [];
  for (var b = 0; b < 2 * SHADE_STEPS * ALPHA_STEPS; b++) buckets.push([]);

  function drawGlow() {
    // Two layers: a very faint wide ambient so the sphere is not cut out of
    // flat black, and a tight halo hugging the silhouette so it reads as lit
    // from behind. Deliberately NOT a centred hotspot - that would wash out
    // the sparse equator band, and the dark middle is the point.
    var ambient = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 1.75);
    ambient.addColorStop(0, "rgba(30,90,140,0.06)");
    ambient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = ambient;
    ctx.fillRect(cx - radius * 1.8, cy - radius * 1.8, radius * 3.6, radius * 3.6);

    var rim = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 1.16);
    rim.addColorStop(0.00, "rgba(56,189,248,0)");
    rim.addColorStop(0.68, "rgba(56,189,248,0.13)");
    rim.addColorStop(0.90, "rgba(96,165,250,0.09)");
    rim.addColorStop(1.00, "rgba(0,0,0,0)");
    ctx.fillStyle = rim;
    ctx.fillRect(cx - radius * 1.2, cy - radius * 1.2, radius * 2.4, radius * 2.4);
  }

  function drawDust(now) {
    ctx.fillStyle = "#cfe8ff";
    for (var i = 0; i < dust.length; i++) {
      var s = dust[i];
      var x = ((s.x + s.drift * now) % 1 + 1) % 1;
      ctx.globalAlpha = s.a;
      ctx.fillRect(x * w, s.y * h, 1, 1);
    }
    ctx.globalAlpha = 1;
  }

  function draw(angle, now) {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);

    drawDust(now);
    drawGlow();

    // Additive from here on: overlapping points build up light, so the dense
    // rim of the sphere glows and the sparse middle stays dark.
    ctx.globalCompositeOperation = "lighter";

    for (var k = 0; k < buckets.length; k++) buckets[k].length = 0;

    var cosA = Math.cos(angle + yaw);
    var sinA = Math.sin(angle + yaw);
    var cosT = Math.cos(tilt);
    var sinT = Math.sin(tilt);

    for (var i = 0; i < pts.length; i++) {
      var pt = pts[i];

      // spin around the vertical axis
      var x = pt.x * cosA - pt.z * sinA;
      var z = pt.x * sinA + pt.z * cosA;

      // fixed lean
      var y = pt.y * cosT - z * sinT;
      z = pt.y * sinT + z * cosT;

      // perspective: nearer points spread wider and read brighter
      var depth = 2.05 / (2.05 + z);
      var sx = cx + x * radius * depth;
      // canvas y grows downward, so subtract: lattice +1 is the TOP of the
      // screen, which is the half that gets the steel blue.
      var sy = cy - y * radius * depth;

      if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;

      // z runs -1 (nearest) .. +1 (furthest)
      var front = (1 - z) / 2;

      // Key light from the upper left, slightly toward the viewer. This is
      // what makes it read as a lit object rather than a flat scatter: the
      // surface facing the light brightens, the far side falls away.
      // Gentle: enough to model the form, not so much that it dims the white
      // hemisphere out of the picture.
      var facing = x * LX + y * LY + z * LZ;
      var lit = facing > 0 ? 0.78 + 0.42 * facing : 0.78 + 0.18 * facing;

      var alpha = (0.13 + front * front * 0.74) * lit * pt.dim * pt.jitter;
      if (alpha <= 0.012) continue;
      if (alpha > 0.92) alpha = 0.92;

      var aStep = Math.min(ALPHA_STEPS - 1, Math.floor(alpha * ALPHA_STEPS));
      var idx = (pt.hemi * SHADE_STEPS + pt.shade) * ALPHA_STEPS + aStep;

      var bucket = buckets[idx];
      bucket.push(sx, sy, depth);
    }

    // One fillStyle change per non-empty bucket instead of one per point.
    for (var bi = 0; bi < buckets.length; bi++) {
      var list = buckets[bi];
      if (!list.length) continue;

      var aStep2 = bi % ALPHA_STEPS;
      var rest = (bi - aStep2) / ALPHA_STEPS;
      var shade = rest % SHADE_STEPS;
      var hemi2 = (rest - shade) / SHADE_STEPS;

      var a = (aStep2 + 0.5) / ALPHA_STEPS;
      ctx.fillStyle = "rgba(" + palette[hemi2][shade] + "," + a.toFixed(3) + ")";

      for (var j = 0; j < list.length; j += 3) {
        var px = list[j];
        var py = list[j + 1];
        var dep = list[j + 2];
        var size = dep > 1.06 ? 2 : 1;
        ctx.fillRect(px, py, size, size);
      }
    }

    ctx.globalCompositeOperation = "source-over";
  }

  /* ---------------- motion, including drag ---------------- */

  var angle = 0;
  var velocity = 0;        // extra spin from a drag, decays back to zero
  var last = 0;
  var running = false;
  var rafId = 0;
  var inView = true;
  var dragging = false;
  var lastPointerX = 0;

  function frame(now) {
    if (!running) return;
    if (!last) last = now;
    var dt = Math.min(now - last, 48);   // clamp after a background-tab pause
    last = now;

    if (!dragging) {
      if (!reduceMotion) angle += BASE_SPIN * dt;
      angle += velocity * dt;
      velocity *= Math.pow(0.94, dt / 16.7);   // frame-rate independent decay
      if (Math.abs(velocity) < 0.0000004) velocity = 0;
    }

    // Ease the lean toward the pointer target.
    var ease = 1 - Math.pow(0.92, dt / 16.7);
    tilt += (tiltTarget - tilt) * ease;
    yaw += (yawTarget - yaw) * ease;

    draw(angle, now);

    // With reduced motion there is no idle spin, so once a throw has settled
    // there is nothing left to animate. Stop until the next drag.
    if (reduceMotion && !dragging && velocity === 0) {
      running = false;
      rafId = 0;
      return;
    }
    rafId = window.requestAnimationFrame(frame);
  }

  function start() {
    if (running || !inView || document.hidden) return;
    running = true;
    last = 0;
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  // The canvas sits behind the hero copy, so listen on the hero itself. A drag
  // only starts on empty space - pressing on text, buttons or the telemetry
  // card behaves normally (select, click, scroll).
  var stage = canvas.parentElement;
  var CONTENT = ".hero__copy > *, .engine, a, button";

  stage.addEventListener("pointerdown", function (e) {
    if (e.button > 0 || (e.target.closest && e.target.closest(CONTENT))) return;
    dragging = true;
    lastPointerX = e.clientX;
    velocity = 0;
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    start();
  });

  stage.addEventListener("pointermove", function (e) {
    if (dragging) {
      var dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;

      var step = dx * 0.005;
      angle += step;
      velocity = step / 16.7;    // carry the throw into the release
      if (!running) draw(angle, performance.now());
      return;
    }

    // Mouse only: lean a little toward the pointer. Touch has no hover.
    if (e.pointerType !== "mouse" || reduceMotion) return;
    var box = stage.getBoundingClientRect();
    var nx = (e.clientX - box.left) / box.width - 0.5;
    var ny = (e.clientY - box.top) / box.height - 0.5;
    tiltTarget = TILT + ny * 0.28;
    yawTarget = nx * 0.4;
  });

  stage.addEventListener("pointerleave", function () {
    tiltTarget = TILT;
    yawTarget = 0;
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (stage.releasePointerCapture && e && e.pointerId !== undefined) {
      try { stage.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    last = 0;
    start();
  }

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("lostpointercapture", endDrag);

  /* ---------------- lifecycle ---------------- */

  layout();
  draw(angle, 0);

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      layout();
      draw(angle, performance.now());
    }, 120);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        inView = entries[i].isIntersecting;
        if (inView) start();
        else stop();
      }
    }, { threshold: 0.01 }).observe(canvas);
  }

  start();
})();
