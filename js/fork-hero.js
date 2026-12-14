// fork-hero.js — "One problem. Two solutions." hero animation
// const destroy = initForkHero(canvasEl, { density: 1, speed: 1, labels: { stem, a, b } });
export function initForkHero(canvas, opts = {}) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const density = opts.density ?? 1;
  const speed = opts.speed ?? 1;
  const labels = {
    stem: 'YOUR BUSINESS',
    a: 'SOLUTION 1 · WEBSITE',
    b: 'SOLUTION 2 · SYSTEMS',
    ...(opts.labels || {})
  };
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const C = { s: [243, 241, 236], a: [91, 140, 255], b: [255, 138, 61] };
  const g = { mx: 0, my: 0, tx: 0, ty: 0, boost: 1 };
  let W = 1, H = 1, P = [], T = 0, last = performance.now(), visible = true, raf = 0, alive = true;

  const spawn = (anywhere) => ({
    s: anywhere ? Math.random() : 0,               // progress along the path 0..1
    b: Math.random() < 0.5 ? 0 : 1,                // branch: 0 = A (blue), 1 = B (orange)
    o: Math.random() + Math.random() + Math.random() - 1.5, // perpendicular jitter (~gaussian)
    v: 0.05 + Math.random() * 0.09,                // speed
    r: 0.5 + Math.random() * 1.4,                  // radius
    a: 0.35 + Math.random() * 0.6                  // alpha
  });

  const size = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0A0A0B'; ctx.fillRect(0, 0, W, H);
  };

  const geo = () => {
    const wide = W > 860;
    return {
      wide,
      x0: wide ? W * 0.54 : -10,                              // stem start
      xf: (wide ? W * 0.72 : W * 0.40) + g.mx * W * 0.04,     // fork x
      yc: (wide ? H * 0.50 : H * 0.80) + g.my * H * 0.06,     // fork y
      sp: (wide ? H * 0.27 : H * 0.10) * (1 + g.mx * 0.3),    // branch spread
      x1: W + 30,                                             // branch end (off-canvas)
      fade: wide ? W * 0.10 : W * 0.15,                       // stem fade-in length
      jit: wide ? 7 : 4
    };
  };

  const bz = (G, u, yE) => {
    const m = G.xf + (G.x1 - G.xf) * 0.5, k = 1 - u;
    return [
      k * k * k * G.xf + 3 * k * k * u * m + 3 * k * u * u * m + u * u * u * G.x1,
      k * k * k * G.yc + 3 * k * k * u * G.yc + 3 * k * u * u * yE + u * u * u * yE
    ];
  };
  const mix = (c1, c2, t) => [0, 1, 2].map((i) => Math.round(c1[i] + (c2[i] - c1[i]) * t));

  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
    if (visible || reduce) {
      const want = Math.round((W > 860 ? 520 : 260) * density);
      while (P.length < want) P.push(spawn(true));
      if (P.length > want) P.length = want;
      g.mx += (g.tx - g.mx) * 0.04; g.my += (g.ty - g.my) * 0.04;
      g.boost += (1 - g.boost) * 0.03;
      const G = geo();
      const yA = G.yc - G.sp, yB = G.yc + G.sp;
      const Ls = Math.max(1, G.xf - G.x0);
      const Lb = Math.hypot(G.x1 - G.xf, G.sp) * 1.15;
      const L = Ls + Lb;
      const spd = reduce ? 0 : g.boost * speed;

      // trails
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = reduce ? '#0A0A0B' : 'rgba(10,10,11,0.3)';
      ctx.fillRect(0, 0, W, H);

      // faint guide paths
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(243,241,236,0.035)';
      ctx.beginPath(); ctx.moveTo(G.x0 + G.fade * 0.5, G.yc); ctx.lineTo(G.xf, G.yc); ctx.stroke();
      const m = G.xf + (G.x1 - G.xf) * 0.5;
      ctx.strokeStyle = 'rgba(91,140,255,0.06)';
      ctx.beginPath(); ctx.moveTo(G.xf, G.yc); ctx.bezierCurveTo(m, G.yc, m, yA, G.x1, yA); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,138,61,0.06)';
      ctx.beginPath(); ctx.moveTo(G.xf, G.yc); ctx.bezierCurveTo(m, G.yc, m, yB, G.x1, yB); ctx.stroke();

      // particles
      ctx.globalCompositeOperation = 'lighter';
      for (const p of P) {
        p.s += p.v * spd * dt;
        if (p.s >= 1) Object.assign(p, spawn(false));
        const d = p.s * L;
        let x, y, col, al = p.a;
        if (d < Ls) {
          x = G.x0 + d; y = G.yc + p.o * G.jit;
          col = C.s;
          al *= Math.max(0, Math.min(1, (x - G.x0) / G.fade));
        } else {
          const u = (d - Ls) / Lb;
          const pt = bz(G, u, p.b ? yB : yA);
          x = pt[0]; y = pt[1] + p.o * G.jit * (1 + u * 3.2);
          col = mix(C.s, p.b ? C.b : C.a, Math.min(1, u * 4));
          if (u > 0.85) al *= (1 - u) / 0.15;
        }
        ctx.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + al.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.2832); ctx.fill();
      }

      // pulsing fork node
      ctx.globalCompositeOperation = 'source-over';
      const ph = (T % 2.4) / 2.4;
      ctx.strokeStyle = 'rgba(243,241,236,' + (0.55 * (1 - ph)).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(G.xf, G.yc, 4 + ph * 28, 0, 6.2832); ctx.stroke();
      ctx.fillStyle = '#F3F1EC';
      ctx.beginPath(); ctx.arc(G.xf, G.yc, 3.5, 0, 6.2832); ctx.fill();

      // labels
      ctx.font = '500 ' + (G.wide ? 11 : 10) + 'px Inter, system-ui, sans-serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '1.5px';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#8A8A93';
      ctx.fillText(labels.stem, G.x0 + G.fade + (G.wide ? 4 : 30), G.yc - 18);
      ctx.textAlign = 'right';
      const la = bz(G, 0.8, yA), lb = bz(G, 0.8, yB);
      ctx.fillStyle = '#5B8CFF';
      ctx.fillText(labels.a, W - (G.wide ? 40 : 20), la[1] - 22);
      ctx.fillStyle = '#FF8A3D';
      ctx.fillText(labels.b, W - (G.wide ? 40 : 20), lb[1] + 30);
    }
    if (!reduce && alive) raf = requestAnimationFrame(frame);
  };

  const host = canvas.parentElement || canvas;
  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    g.tx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
    g.ty = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
  };
  const onDown = () => { g.boost = 4; };
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerdown', onDown);

  size();
  const ro = window.ResizeObserver ? new ResizeObserver(() => { size(); if (reduce) frame(performance.now()); }) : null;
  if (ro) ro.observe(canvas);
  const io = window.IntersectionObserver ? new IntersectionObserver((es) => { visible = es[0] ? es[0].isIntersecting : true; }) : null;
  if (io) io.observe(canvas);
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    host.removeEventListener('pointermove', onMove);
    host.removeEventListener('pointerdown', onDown);
  };
}
