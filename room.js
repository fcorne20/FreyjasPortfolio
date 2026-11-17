// Freyja's room — animations. Needs the markup from index.html.
// 0) Is the room on screen? The animation loops below skip their work while it is scrolled away.
window.__roomOn = true;
(() => { const sc = document.querySelector('.scene'); if (sc && 'IntersectionObserver' in window) new IntersectionObserver(es => { window.__roomOn = es[0].isIntersecting; }).observe(sc); })();
// One shared clock for every animation in the room (lava, record, steam, hand, candle, and the logo in the header).
// They all draw together on the same frames, about 30 a second (20 on a laptop that can't keep up), and the
// browser is left alone in between: a requestAnimationFrame loop that asks for every frame makes the browser
// update the room's layers 60 times a second, even when nothing was drawn.
window.__roomRAF = (() => {
  let q = [], pending = false, lastRun = 0, ms = 1000 / 30, n = 0, slow = 0;
  const run = now => {
    if (lastRun && window.__roomOn && !document.hidden) { n++; if (now - lastRun > ms * 1.6) slow++;   // frames that came late
      if (n >= 60) { if (slow > 20 && ms < 50) ms = 50; n = slow = 0; } }
    lastRun = now; pending = false; const c = q; q = []; c.forEach(f => f(now)); };
  return cb => { q.push(cb); if (pending) return; pending = true;
    // while the room is scrolled away the loops only need to notice when it comes back
    const wait = window.__roomOn ? Math.max(0, lastRun + ms - performance.now() - 8) : 250;
    setTimeout(() => requestAnimationFrame(run), wait); };
})();

// 1) Lava lamp wax
(() => {
  const W = 204, H = 337;
  const GLASS = [[149, 16], [146, 16], [141, 13], [133, 11], [122, 11], [121, 12], [104, 12], [99, 14], [88, 14], [87, 15], [79, 13], [70, 13], [66, 15], [61, 15], [57, 17], [55, 24], [51, 31], [48, 40], [47, 55], [39, 75], [39, 91], [38, 92], [36, 114], [31, 131], [25, 169], [20, 182], [17, 194], [17, 200], [15, 204], [14, 214], [10, 227], [9, 240], [5, 253], [4, 267], [2, 274], [2, 295], [6, 310], [13, 318], [25, 321], [32, 321], [37, 323], [52, 323], [57, 325], [138, 326], [139, 325], [163, 325], [164, 324], [186, 323], [191, 321], [198, 311], [202, 295], [202, 267], [196, 242], [196, 237], [194, 231], [194, 225], [189, 199], [176, 147], [176, 138], [174, 132], [172, 113], [168, 101], [168, 93], [167, 92], [165, 75], [158, 53], [158, 46], [152, 24], [152, 20]];                         // glass outline in canvas pixels
  const cv = document.getElementById('lava'), ctx = cv.getContext('2d');

  // ---- glass mask, inner edges per row ----
  const mc = document.createElement('canvas'); mc.width = W; mc.height = H;
  const m2 = mc.getContext('2d'); m2.beginPath();
  GLASS.forEach(([x, y], i) => i ? m2.lineTo(x, y) : m2.moveTo(x, y)); m2.closePath(); m2.fill();
  const md = m2.getImageData(0, 0, W, H).data;
  const left = new Float32Array(H), right = new Float32Array(H), edge = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    let l = -1, r = -1;
    for (let x = 0; x < W; x++) if (md[(y * W + x) * 4 + 3] > 127) { if (l < 0) l = x; r = x; }
    left[y] = l < 0 ? W / 2 : l; right[y] = r < 0 ? W / 2 : r;
  }
  const INSET = 4, TOPCUT = 20;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const d = Math.min(x - left[y], right[y] - x, y - TOPCUT, H - 4 - y);   // TOPCUT: glass hidden under the cap
    edge[y * W + x] = Math.max(0, Math.min(1, (d - INSET) / 2)) * (md[(y * W + x) * 4 + 3] / 255);
  }
  const yc = y => Math.max(0, Math.min(H - 1, y | 0));
  const midX = y => (left[yc(y)] + right[yc(y)]) / 2, halfW = y => (right[yc(y)] - left[yc(y)]) / 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = t => t * t * (3 - 2 * t);

  

  const BOT = H - 30, TOP = TOPCUT + 34;
  // resting wax: a pool on the heater and a little cooled wax under the cap
  const pool = [
    { u: .38, y: H - 12, r: 30, sx: 1.6, sy: .7, ph: 0 },
    { u: .66, y: H - 10, r: 27, sx: 1.5, sy: .7, ph: 2.1 },
    { u: .50, y: TOPCUT + 9, r: 13, sx: 1.8, sy: .6, ph: 1.3 },
  ];

  // Travelling blobs: each one keeps rising and sinking in smooth, slow cycles (as before), but every
  // cycle gets its own size, speed, height and path, so the lamp never repeats. Changes happen while the
  // blob is melted into the pool, so nothing ever pops.
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263 + 1442695041) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const N = 5;
  const cycleOf = (j, k) => {
    const r1 = hash(j, k * 7 + 1), r2 = hash(j, k * 7 + 2), r3 = hash(j, k * 7 + 3), r4 = hash(j, k * 7 + 4), r5 = hash(j, k * 7 + 5);
    return {
      r: 15 + 17 * r1 * r1,                    // mostly small-medium, sometimes big
      T: 24 + 18 * r2,                          // 24-42 s per round trip
      reach: r3 < .75 ? 0 : .35 + .4 * r4,      // most go all the way up, some turn back part-way
      u: .25 + .5 * r5,                         // where it leaves the pool
      rest: .10 + .08 * r4, linger: .06 + .1 * r3,
    };
  };
  // start times of each cycle (cached)
  const starts = Array.from({ length: N }, (_, j) => [-(j / N) * 33 - hash(j, 999) * 4]);   // spread out, not bunched
  function cycleAt(j, t) {
    const s = starts[j];
    while (s[s.length - 1] + cycleOf(j, s.length - 1).T <= t) s.push(s[s.length - 1] + cycleOf(j, s.length - 1).T);
    let k = s.length - 1; while (k > 0 && s[k] > t) k--;
    return [k, (t - s[k]) / cycleOf(j, k).T];
  }
  function travel(j, t) {
    const [k, p] = cycleAt(j, t), c = cycleOf(j, k), prev = cycleOf(j, Math.max(0, k - 1));
    const rise = (1 - c.rest - c.linger) * .5, top0 = c.rest + rise, top1 = top0 + c.linger;
    let h, v;
    if (p < c.rest) { h = 0; v = 0; }
    else if (p < top0) { const q = (p - c.rest) / rise; h = ease(q); v = 6 * q * (1 - q); }
    else if (p < top1) { h = 1; v = 0; }
    else { const q = (p - top1) / (1 - top1); h = 1 - ease(q); v = 6 * q * (1 - q); }
    const top = TOP + (BOT - TOP) * c.reach, y = BOT + (top - BOT) * h;
    // while resting in the pool, ease from the previous cycle's size/position to this one's
    const m = ease(clamp(p / c.rest, 0, 1));
    const R = prev.r + (c.r - prev.r) * m, U = prev.u + (c.u - prev.u) * m;
    const r = R * (1 - .25 * h);                                       // cools and shrinks a little near the top
    const x0 = left[yc(BOT)] + (right[yc(BOT)] - left[yc(BOT)]) * U;
    const room = Math.max(0, halfW(y) - r * .7);
    const x = clamp(x0 + (midX(y) - x0) * h * .6 + Math.sin(t * (.18 + .05 * j) + j * 2.3) * halfW(y) * .3,
                    midX(y) - room, midX(y) + room);
    const sy = 1 + .35 * v, sx = 1 / Math.sqrt(sy);                    // stretch while moving
    return { x, y, r, sx, sy };
  }

  // The wax is computed per pixel, so it is rendered at the size the lamp is actually shown (x device pixels),
  // not at the 204 x 337 picture size: on a laptop that is ~7x fewer pixels to work out every frame.
  // Geometry stays in picture pixels; GX/GY map each canvas pixel to its picture-pixel position.
  let CW = W, CH = H, img, px, GX, GY, EDGE_S, IDX;
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    const k = r.width ? Math.min(1, Math.max(.25, r.width * d * 1.15 / W)) : 1;     // a little headroom for sharpness
    const cw = Math.max(8, Math.round(W * k)), ch = Math.max(8, Math.round(H * k));
    if (cw === CW && ch === CH && img) return false;
    CW = cv.width = cw; CH = cv.height = ch;
    img = ctx.createImageData(CW, CH); px = img.data;
    GX = new Float32Array(CW); GY = new Float32Array(CH);
    for (let x = 0; x < CW; x++) GX[x] = (x + .5) * W / CW - .5;
    for (let y = 0; y < CH; y++) GY[y] = (y + .5) * H / CH - .5;
    EDGE_S = new Float32Array(CW * CH); const inside = [];
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const e = edge[Math.min(H - 1, Math.round(GY[y])) * W + Math.min(W - 1, Math.round(GX[x]))];
      EDGE_S[y * CW + x] = e; if (e > 0) inside.push(y * CW + x);
    }
    IDX = Uint32Array.from(inside);          // only the pixels inside the glass are worked out
    return true;
  }
  size();
  // lava colours: click the lamp to cycle; the change blends smoothly over ~0.8 s
  // colours taken from the illustration itself (edge = a darker shade of the same colour)
  const P = (name, r, g, b) => ({ name, core: [r, g, b], edge: [r * .68 | 0, g * .68 | 0, b * .68 | 0] });
  const PALETTES = [                   // each click jumps to a clearly different colour
    { name: 'red', core: [206, 22, 36], edge: [150, 12, 24] },   // the lamp's own painted wax
    P('blue', 38, 120, 210),       // the day sky, brighter
    P('yellow', 246, 190, 40),     // the sun and the sunflower
    P('green', 46, 150, 84),       // plants and the window frame
    P('pink', 228, 82, 150),       // a warm pink
    P('purple', 112, 64, 190),     // dusk
  ];
  let pal = 0, from = PALETTES[0], to = PALETTES[0], mixT0 = -1;
  const CORE = PALETTES[0].core.slice(), EDGE = PALETTES[0].edge.slice();
  function mixColours(now) {
    const q = mixT0 < 0 ? 1 : Math.min(1, (now - mixT0) / 800), e = q * q * (3 - 2 * q);
    for (let c = 0; c < 3; c++) { CORE[c] = from.core[c] + (to.core[c] - from.core[c]) * e; EDGE[c] = from.edge[c] + (to.edge[c] - from.edge[c]) * e; }
  }
  const lampBtn = document.getElementById('lamp-hit');
  if (lampBtn) lampBtn.addEventListener('click', () => {
    mixColours(performance.now()); from = { core: CORE.slice(), edge: EDGE.slice() };
    pal = (pal + 1) % PALETTES.length; to = PALETTES[pal]; mixT0 = performance.now();
    lampBtn.setAttribute('aria-label', 'Change the lava colour (now ' + to.name + ')');
    if (window.__lavaPause && window.__lavaLast != null) frame(window.__lavaLast);   // redraw at once even when paused
  });
  function frame(t) {
    mixColours(performance.now()); window.__lavaLast = t;
    const P = pool.map(p => {
      const y = p.y + Math.sin(t * .4 + p.ph) * 1.5;
      return { x: left[yc(y)] + (right[yc(y)] - left[yc(y)]) * p.u + Math.sin(t * .3 + p.ph) * 3, y, r: p.r, sx: p.sx, sy: p.sy };
    });
    for (let j = 0; j < N; j++) P.push(travel(j, t));
    const nb = P.length, BX = new Float32Array(nb), BY = new Float32Array(nb), BIX = new Float32Array(nb), BIY = new Float32Array(nb), BR = new Float32Array(nb);
    for (let j = 0; j < nb; j++) { BX[j] = P[j].x; BY[j] = P[j].y; BIX[j] = 1 / P[j].sx; BIY[j] = 1 / P[j].sy; BR[j] = P[j].r * P[j].r; }
    for (let n = 0; n < IDX.length; n++) {
      const i = IDX[n], x = GX[i % CW], y = GY[(i / CW) | 0], e = EDGE_S[i];
      let f = 0;
      for (let j = 0; j < nb; j++) {
        const dx = (x - BX[j]) * BIX[j], dy = (y - BY[j]) * BIY[j];
        f += BR[j] / (dx * dx + dy * dy + 1);
      }
      const a = clamp((f - .92) / .16, 0, 1) * e;                      // anti-aliased surface at f = 1
      const k = clamp((f - 1) / .9, 0, 1);                             // darker rim -> bright core
      px[i * 4]     = EDGE[0] + (CORE[0] - EDGE[0]) * k;
      px[i * 4 + 1] = EDGE[1] + (CORE[1] - EDGE[1]) * k;
      px[i * 4 + 2] = EDGE[2] + (CORE[2] - EDGE[2]) * k;
      px[i * 4 + 3] = a * 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const START = 60;                                              // begin mid-flow
  const T0 = performance.now() - START * 1000;
  let visible = true;
  new IntersectionObserver(es => visible = es[0].isIntersecting).observe(cv);
  new ResizeObserver(() => { if (size() && (reduce || window.__lavaPause)) frame(window.__lavaLast != null ? window.__lavaLast : START); }).observe(cv);
  function loop(now) {
    if (visible && window.__roomOn && !window.__lavaPause) frame((now - T0) / 1000);
    window.__roomRAF(loop);
  }
  window.__lavaFrame = s => { window.__lavaPause = true; frame(s); };   // for testing: freezes the live loop
  if (reduce) frame(START); else window.__roomRAF(loop);
})();

// 2) Record player: spinning record + tonearm
(() => {
  const D = {"x": 4170, "y": 2266, "w": 640, "h": 112, "cx": 239, "cy": 75, "rx": 230, "ry": 25, "lcx": 238.0, "lcy": 75.0, "lrx": 87.0, "lry": 11.0, "px": 595, "py": 52};
  let S = 2;                                   // canvas pixels per source pixel: set from the size the record is shown at (see fit)
  const cv = document.getElementById('rec'), ctx = cv.getContext('2d');
  const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
  const off = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const A = off(cv.width, cv.height), a = A.getContext('2d'), B = off(cv.width, cv.height), b = B.getContext('2d');
  // The record is only ~120 px wide on a laptop, so drawing it at 1280 px every frame was ~25x the work needed.
  function fit() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    const w = r.width ? Math.min(1280, Math.max(160, Math.round(r.width * d * 1.25))) : 1280;   // headroom for the hover zoom
    if (w === cv.width) return false;
    S = w / D.w; cv.width = A.width = B.width = w; cv.height = A.height = B.height = Math.round(D.h * S); return true;
  }
  fit();
  const RPM = 33.33, k = D.ry / D.rx;
  // fixed groove rings with small irregular sheen patches: they ride round with the record
  let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const rings = Array.from({ length: 14 }, () => ({ r: 100 + rnd() * 125, a0: rnd() * 6.28, len: .5 + rnd() * 1.6,
                                                    w: 1.2 + rnd() * 2.2, al: .10 + rnd() * .16 }));
  function draw(t, vinylMask, labelMask) {
    const ang = t * RPM / 60 * 2 * Math.PI;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(PATCH, 0, 0, cv.width, cv.height);          // what lies under the tonearm
    // vinyl: sheen patches on the grooves
    a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'source-over'; a.clearRect(0, 0, A.width, A.height);
    a.setTransform(S, 0, 0, S * k, S * D.cx, S * D.cy); a.rotate(ang);
    for (const g of rings) {
      a.beginPath(); a.arc(0, 0, g.r, g.a0, g.a0 + g.len);
      a.strokeStyle = `rgba(200, 205, 220, ${g.al})`; a.lineWidth = g.w / k * .35 + g.w; a.lineCap = 'round'; a.stroke();
    }
    a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'destination-in'; a.drawImage(vinylMask, 0, 0, A.width, A.height);
    // label: printed marks that turn with the record
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, B.width, B.height);
    b.setTransform(S, 0, 0, S * (D.lry / D.lrx), S * D.lcx, S * D.lcy); b.rotate(ang);
    b.strokeStyle = 'rgba(140, 35, 18, .62)'; b.lineCap = 'round';
    b.lineWidth = 14; b.beginPath(); b.arc(0, 0, 58, -.5, .9); b.stroke();
    b.lineWidth = 11; b.beginPath(); b.arc(0, 0, 58, 2.4, 3.1); b.stroke();
    b.lineWidth = 9; b.beginPath(); b.arc(0, 0, 40, 3.6, 4.6); b.stroke();
    b.fillStyle = 'rgba(150, 40, 20, .6)'; b.beginPath(); b.arc(72, 0, 8, 0, 6.3); b.fill();
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'destination-in'; b.drawImage(labelMask, 0, 0, B.width, B.height);
    ctx.drawImage(A, 0, 0); ctx.drawImage(B, 0, 0);
    // tonearm: rides the record's slight warp (once per turn) plus a tiny flutter, pivoting at its base
    const bob = Math.sin(ang + .6) * 3.2 + Math.sin(ang * 2 + 1.3) * 1.1 + Math.sin(t * 23) * .35;   // px at the stylus
    const tilt = bob / (D.px - 322);                                                                 // stylus is ~273 px from the pivot
    ctx.save(); ctx.translate(S * D.px, S * D.py); ctx.rotate(-tilt); ctx.translate(-S * D.px, -S * D.py);
    ctx.drawImage(ARM, 0, 0, cv.width, cv.height); ctx.restore();
  }
  let PATCH, ARM;
  const isDay = () => document.documentElement.classList.contains('day');
  const armSrc = n => isDay() ? `anim/day/${n}.webp` : `anim/${n}.webp`;
  Promise.all([load('anim/rp_mask_vinyl.png'), load('anim/rp_mask_label.png'), load(armSrc('arm_patch')), load(armSrc('arm'))]).then(([vm, lm, pa, ar]) => { PATCH = pa; ARM = ar;
    document.addEventListener('roomday', () => Promise.all([load(armSrc('arm_patch')), load(armSrc('arm'))]).then(([p2, a2]) => { PATCH = p2; ARM = a2; if (window.__recPause || matchMedia('(prefers-reduced-motion: reduce)').matches) draw(0, vm, lm); }));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = true;
    new IntersectionObserver(es => visible = es[0].isIntersecting).observe(cv);
    window.__recFrame = s => { window.__recPause = true; draw(s, vm, lm); };
    new ResizeObserver(() => { if (fit() && (reduce || window.__recPause)) draw(0, vm, lm); }).observe(cv);
    if (reduce) { draw(0, vm, lm); return; }
    const loop = now => { if (visible && window.__roomOn && !window.__recPause) draw(now / 1000, vm, lm); window.__roomRAF(loop); };
    window.__roomRAF(loop);
  });
})();

// 3) Coffee steam: soft, foggy puffs that rise, widen, drift and fade
(() => {
  const cv = document.getElementById('steam'); if (!cv) return;
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;   // puffs are described in these 340 x 440 units
  let K = 1;                                                       // canvas pixels per unit, from the size the mug is shown at
  const fit = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    K = r.width ? Math.min(1, Math.max(.2, r.width * d * 1.15 / W)) : 1;
    cv.width = Math.round(W * K); cv.height = Math.round(H * K); };
  fit(); new ResizeObserver(fit).observe(cv);
  const RIM_X = 170, RIM_Y = 412, RIM_W = 120;          // mug opening in canvas pixels
  let seed = 11; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const puffs = []; let next = 0;
  function spawn(t) {
    puffs.push({ t0: t, life: 5 + rnd() * 3, x: RIM_X + (rnd() - .5) * RIM_W * .7, r0: 16 + rnd() * 10,
                 drift: (rnd() - .5) * 40, wob: .6 + rnd() * .8, ph: rnd() * 6.3, rise: 300 + rnd() * 90 });
    next = t + .16 + rnd() * .18;
  }
  function draw(t) {
    while (t >= next) spawn(next || t);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.setTransform(K, 0, 0, K, 0, 0);
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i], q = (t - p.t0) / p.life;
      if (q >= 1) { puffs.splice(i, 1); continue; }
      if (q < 0) continue;
      const e = 1 - (1 - q) * (1 - q);                                  // decelerating rise
      const y = RIM_Y - p.rise * e;
      const x = p.x + p.drift * q + Math.sin(t * p.wob + p.ph) * 14 * q;   // sways more as it rises
      const r = p.r0 + 55 * q;                                           // spreads out
      const a = Math.sin(Math.PI * Math.min(1, q * 1.15)) * .2 * (1 - q * .4);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255, 252, 245, ${a})`);
      g.addColorStop(.55, `rgba(255, 252, 245, ${a * .55})`);
      g.addColorStop(1, 'rgba(255, 252, 245, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r * .8, r, 0, 0, 6.2832); ctx.fill();
    }
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let s = 0; s < 8; s += 1 / 30) draw(s);                       // start with steam already rising
  const T0 = performance.now() / 1000 - 8;
  let visible = true; new IntersectionObserver(es => visible = es[0].isIntersecting).observe(cv);
  window.__steamFrame = s => { window.__steamPause = true; puffs.length = 0; next = 0; for (let u = Math.max(0, s - 8); u < s; u += 1 / 30) draw(u); draw(s); };
  const loop = now => { if (visible && window.__roomOn && !window.__steamPause) draw(now / 1000 - T0); window.__roomRAF(loop); };
  window.__roomRAF(loop);
})();

// 4) Candle flicker, shooting stars, shelf lamp switch
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flame = document.getElementById('flame'), glow = document.getElementById('candle-glow');
  // smooth value noise for a natural flicker
  const n1 = t => Math.sin(t * 2.1) * .5 + Math.sin(t * 3.7 + 1.3) * .3 + Math.sin(t * 7.9 + .4) * .2;
  const n2 = t => Math.sin(t * 5.3 + 2.2) * .6 + Math.sin(t * 11.1) * .4;
  // flicker: slow sway + faster wobble + occasional quick gutters
  const gut = t => { const p = (t * .37) % 1; return p < .06 ? Math.sin(p / .06 * Math.PI) : 0; };
  function candle(t) {
    const f = n1(t * 1.6), g = n2(t * 1.4), sway = n1(t * .55 + 3), d = gut(t);
    const sy = 1 + .10 * f - .12 * d, sx = 1 + .05 * g + .06 * d;
    const rot = 5 * sway + 2.5 * n2(t * 2.2 + 1);                   // degrees, pivoting at the wick
    if (flame) flame.style.transform = `rotate(${rot}deg) skewX(${4 * n1(t * 1.1 + 5)}deg) scale(${sx}, ${sy})`;
    if (flame) flame.style.opacity = (.92 + .08 * g - .15 * d).toFixed(3);
    if (glow) { glow.style.opacity = (.75 + .2 * f + .08 * g - .2 * d).toFixed(3);
                glow.style.transform = `translate(${(1.2 * sway).toFixed(2)}%, 0) scale(${(1 + .05 * f).toFixed(3)})`; }
  }
  // shooting stars
  const sky = document.getElementById('sky'), sc = sky && sky.getContext('2d');
  let star = null, nextStar = 2.5;
  // fixed paths that stay entirely on open sky (never cross the window frame, moon or clouds)
  const PATHS = [[600, 160, 401, 293], [768, 304, 548, 401], [684, 477, 464, 568], [308, 210, 156, 286], [548, 357, 400, 418]];   // [x0, y0, x1, y1] in sky-canvas pixels
  let lastPath = -1;
  function spawnStar(t) {
    let i; do { i = Math.floor(Math.random() * PATHS.length); } while (i === lastPath && PATHS.length > 1);
    lastPath = i; const [x0, y0, x1, y1] = PATHS[i];
    star = { t0: t, dur: .9 + Math.random() * .4, x0, y0, x1, y1 };
    nextStar = t + 7 + Math.random() * 9;                    // every 7-16 s
  }
  let skyDirty = false;
  function drawSky(t) {
    if (!sc) return;
    if (!star && t >= nextStar) spawnStar(t);
    if (skyDirty) { sc.clearRect(0, 0, sky.width, sky.height); skyDirty = false; }   // nothing to wipe between stars
    if (!star) return;
    const q = (t - star.t0) / star.dur;
    if (q >= 1) { star = null; return; }
    skyDirty = true;
    const e = 1 - Math.pow(1 - q, 2);
    const L = Math.hypot(star.x1 - star.x0, star.y1 - star.y0), dx = (star.x1 - star.x0) / L, dy = (star.y1 - star.y0) / L;
    const hx = star.x0 + dx * L * e, hy = star.y0 + dy * L * e;              // head
    const tail = Math.min(L * e, 120 * Math.sin(Math.PI * Math.min(1, q * 1.3)));   // never behind the start point
    const tx = hx - dx * tail, ty = hy - dy * tail;
    const a = Math.sin(Math.PI * q);
    const gr = sc.createLinearGradient(tx, ty, hx, hy);
    gr.addColorStop(0, 'rgba(255, 245, 220, 0)'); gr.addColorStop(1, `rgba(255, 248, 225, ${.9 * a})`);
    sc.strokeStyle = gr; sc.lineWidth = 4; sc.lineCap = 'round';
    sc.beginPath(); sc.moveTo(tx, ty); sc.lineTo(hx, hy); sc.stroke();
    const hg = sc.createRadialGradient(hx, hy, 0, hx, hy, 10);
    hg.addColorStop(0, `rgba(255, 252, 235, ${a})`); hg.addColorStop(1, 'rgba(255, 252, 235, 0)');
    sc.fillStyle = hg; sc.beginPath(); sc.arc(hx, hy, 10, 0, 6.3); sc.fill();
  }
  window.__fxFrame = s => { window.__fxPause = true; candle(s); };
  window.__shootStar = () => { const t = performance.now() / 1000; star = null; nextStar = t; };
  if (!reduce) {
    // the flicker is irregular, so ~30 updates a second (the room's shared clock) look the same as 60
    const loop = now => { const t = now / 1000;
      if (window.__roomOn) {
        if (!window.__fxPause) candle(t);
        if (!document.documentElement.classList.contains('day') || star) drawSky(t);
      }
      window.__roomRAF(loop); };
    window.__roomRAF(loop);
  }
  // shelf lamp: click (or Enter/Space, it is a button) toggles the light
  const btn = document.getElementById('shelf-lamp-hit'), scene = document.querySelector('.scene');
  if (btn) btn.addEventListener('click', () => {
    const on = scene.classList.toggle('lamp-on'); btn.setAttribute('aria-pressed', on);
  });
})();

// 5) Writing hand: drawn on a canvas every frame, so even sub-pixel motion stays perfectly smooth
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.getElementById('hand'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const IW = 1519, IH = 462, M = 40;           // image size and margin (picture pixels) around it in the canvas
  const PX = 110, PY = 235;                    // pivot: the elbow end, hidden behind the binders
  const img = new Image(); const handSrc = () => document.documentElement.classList.contains('day') ? 'anim/day/haand.webp' : cv.dataset.src;
  img.src = handSrc(); document.addEventListener('roomday', () => { sprite = null; img.src = handSrc(); });   // drop the old sprite, so the other version never shows for a frame
  // The 1519 px picture is shrunk once to the size it is drawn at (browser's best scaler), so each frame only
  // turns a small, ready-made sprite instead of resampling the whole picture with high-quality smoothing.
  let sprite = null, spriteK = 0;
  function prepSprite() {
    if (!img.complete || !img.naturalWidth || !window.createImageBitmap) return;
    const k = scale, want = img.src + k;
    createImageBitmap(img, { resizeWidth: Math.max(1, Math.round(IW * k)), resizeHeight: Math.max(1, Math.round(IH * k)), resizeQuality: 'high' })
      .then(b => { if (img.src + scale !== want) return; if (sprite && sprite.close) sprite.close(); sprite = b; spriteK = k; draw(last); }).catch(() => {});
  }
  const TAU = Math.PI * 2, SPEED = 1.15;
  let scale = 1;
  function fit() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr));
    scale = cv.width / (IW + 2 * M);
  }
  // Pen path: an endless, never-repeating stream of "handwriting" generated from a seeded random source:
  // letters (up/down strokes of varying height and width), word gaps with a small pen lift, occasional
  // pauses, and a slow return to the start of the next line. Key points are joined with a smooth
  // cubic (Hermite) curve, so the motion has no corners. u = along the line, v = up/down (picture px).
  let seed = 7; const rnd = (a, b) => a + (b - a) * ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const keys = [{ t: 0, u: -6, v: 0 }];
  let lineV = 0;
  function push(dt, u, v) { const k = keys[keys.length - 1]; keys.push({ t: k.t + dt, u, v }); }
  function writeWord() {
    let { u } = keys[keys.length - 1]; const n = Math.round(rnd(2, 6));
    for (let i = 0; i < n; i++) {
      const tall = rnd(0, 1) < .25, desc = !tall && rnd(0, 1) < .15, h = tall ? rnd(6, 9) : rnd(2.5, 5);
      const pts = Math.round(rnd(2, 4));
      for (let j = 0; j < pts; j++) {
        u += rnd(.25, 1.1);
        const up = j % 2 === 0;
        push(rnd(.14, .3), u + rnd(-.6, .6), lineV + (up ? -h : (desc ? rnd(4, 7) : rnd(0, 1.2))));
      }
    }
    // word gap: lift a little and move on
    push(rnd(.25, .45), u + rnd(1.5, 3), lineV - rnd(3, 5));
    if (rnd(0, 1) < .18) push(rnd(.7, 1.6), keys[keys.length - 1].u + rnd(-.3, .3), lineV - rnd(2, 4));   // thinking pause
  }
  function extend(t) {
    while (keys[keys.length - 1].t < t + 2) {
      if (keys[keys.length - 1].u > 7) {                          // end of line: back to the start, a line lower/higher
        lineV = lineV > 1 ? rnd(-1, 1) : rnd(2.5, 4);
        push(rnd(1, 1.6), rnd(-7, -5), lineV - 4);
      }
      writeWord();
    }
  }
  function hermite(t) {
    extend(t);
    let i = 1; while (keys[i].t < t) i++;
    const k0 = keys[Math.max(0, i - 2)], k1 = keys[i - 1], k2 = keys[i], k3 = keys[Math.min(keys.length - 1, i + 1)];
    const h = k2.t - k1.t, s = (t - k1.t) / h, s2 = s * s, s3 = s2 * s;
    const tan = (a, b, c, p) => (c[p] - a[p]) / Math.max(.01, c.t - a.t) * h * .85;
    const f = p => (2 * s3 - 3 * s2 + 1) * k1[p] + (s3 - 2 * s2 + s) * tan(k0, k1, k2, p)
                 + (-2 * s3 + 3 * s2) * k2[p] + (s3 - s2) * tan(k1, k2, k3, p);
    return [f('u'), f('v')];
  }
  const PEN = 880;                                                     // pivot -> pen tip distance (picture px)
  // The pen tip rests on the iPad screen, whose edge we see as a slanted line. To keep the tip ON the screen
  // (never poking into the iPad or floating away from it), every movement is turned into a slide of the tip
  // along that edge: a small turn around the elbow plus a matching sideways slide of the forearm.
  // Tip relative to the elbow pivot ≈ (882, 145) px; edge direction ≈ (-0.4386, 0.8987).
  //   turn r = a / 981 (radians), slide dx = -0.291 * a   ->  tip moves a px along the edge.
  function pose(s) {
    const t = s * SPEED, [u, v] = hermite(t);
    const a = .55 * (u + 7) + .8 * (v + 9) + 3 * (1 + Math.sin(TAU * t / 9.5));   // >= 0: only downward along the edge
    return [a / 981, -.291 * a];
  }
  function draw(s) {
    if (!img.complete || !img.naturalWidth) return;
    const [r, dx] = pose(Math.max(0, s));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.imageSmoothingEnabled = true;
    const sp = sprite && spriteK === scale;
    ctx.imageSmoothingQuality = sp ? 'low' : 'high';
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.translate(M + PX + dx, M + PY); ctx.rotate(r); ctx.translate(-PX, -PY);
    if (sp) { ctx.scale(1 / scale, 1 / scale); ctx.drawImage(sprite, 0, 0); } else ctx.drawImage(img, 0, 0);
  }
  fit(); addEventListener('resize', () => { fit(); prepSprite(); draw(last); });
  let last = 0;
  window.__handFrame = s => { window.__handPause = true; last = s; draw(s); };
  img.onload = () => { draw(last); prepSprite(); };
  if (reduce) return;
  const loop = now => { if (!window.__handPause && window.__roomOn) draw(last = now / 1000); window.__roomRAF(loop); };
  window.__roomRAF(loop);
})();

// 6) Blink: closed eyes for ~140 ms every 2.5–6.5 s, now and then twice in a row
(() => {
  const el = document.getElementById('blink');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const shut = (ms, then) => { el.style.opacity = 1; setTimeout(() => { el.style.opacity = 0; if (then) setTimeout(then, 170); }, ms); };
  const blink = () => shut(140, Math.random() < .2 ? () => shut(120) : null);
  window.__blink = closed => { window.__blinkPause = true; el.style.opacity = closed ? 1 : 0; };
  const next = () => setTimeout(() => { if (!window.__blinkPause && !document.hidden) blink(); next(); }, 2500 + Math.random() * 4000);
  next();
})();

// 7) Label text: scale the flat text layers to the current size of their object
(() => {
  const fit = () => document.querySelectorAll('.labels').forEach(l => {
    const o = l.parentElement; l.style.setProperty('--k', o.clientWidth / l.offsetWidth);
  });
  // shrink long words so they always fit inside their label (with a small margin)
  const shrink = () => document.querySelectorAll('.label').forEach(el => {
    el.style.setProperty('--s', 1);
    const r = Math.min(1, .92 * el.clientWidth / el.scrollWidth, .92 * el.clientHeight / el.scrollHeight);
    el.style.setProperty('--s', r.toFixed(3));
  });
  fit(); shrink(); (document.fonts ? document.fonts.ready : Promise.resolve()).then(shrink);
  new ResizeObserver(fit).observe(document.querySelector('.scene'));
})();

// 9) Markers: click a marker on the desk to pick it up; a sheet of paper slides up and you draw on it.
//    "Put the marker down", Esc or a click beside the paper puts it back and the paper slides away (the drawing is kept).
//    Strokes are stored in paper units (paper width = 1000), so they stay put when the window is resized.
(() => {
  const scene = document.querySelector('.scene'), ink = document.getElementById('ink'), paper = document.getElementById('paper'), dim = document.getElementById('paper-dim'), cur = document.getElementById('pen-cursor');
  const PENS = window.PENS; if (!scene || !ink || !paper || !PENS) return;
  const SW = 5792, SH = 4344, WIDTH = 6, PW = 1000, ANG = -2, LIFT = 1.12, HOLD = 117;   // stroke width (picture px), pen size when held, turn (deg)
  const ctx = ink.getContext('2d'); const strokes = []; let pen = null, cur_stroke = null, k = 1;
  function fit() {
    const r = scene.getBoundingClientRect(), d = devicePixelRatio || 1; k = r.width / SW;
    ink.width = Math.round(paper.offsetWidth * d); ink.height = Math.round(paper.offsetHeight * d); redraw();
  }
  function seg(c, pts, i) {      // smooth curve through the points (midpoint quadratic)
    if (i === 0) { c.moveTo(pts[0][0], pts[0][1]); return; }
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    c.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
  }
  function stroke(s, from = 0) {
    const d = ink.width / PW; ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.strokeStyle = s.color; ctx.lineWidth = WIDTH; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (s.pts.length === 1) { ctx.fillStyle = s.color; ctx.arc(s.pts[0][0], s.pts[0][1], WIDTH / 2, 0, 6.3); ctx.fill(); return; }
    const a = Math.max(0, from - 1); ctx.moveTo(...(a === 0 ? s.pts[0] : [(s.pts[a - 1][0] + s.pts[a][0]) / 2, (s.pts[a - 1][1] + s.pts[a][1]) / 2]));
    for (let i = Math.max(1, a); i < s.pts.length; i++) seg(ctx, s.pts, i);
    ctx.stroke();
  }
  function redraw() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, ink.width, ink.height); strokes.forEach(s => stroke(s)); }
  // pointer -> paper units (undoing the paper's slight tilt)
  function pos(e) {
    const r = paper.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const a = -ANG * Math.PI / 180, dx = e.clientX - cx, dy = e.clientY - cy, s = PW / paper.offsetWidth;
    return [(dx * Math.cos(a) - dy * Math.sin(a) + paper.offsetWidth / 2) * s, (dx * Math.sin(a) + dy * Math.cos(a) + paper.offsetHeight / 2) * s];
  }
  const onPaper = q => q[0] >= 0 && q[1] >= 0 && q[0] <= PW && q[1] <= PW * paper.offsetHeight / paper.offsetWidth;
  function place(e) {
    if (!pen) return; const p = PENS[pen], r = scene.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top, tx = (p.tip_open[0] - p.x) * k * LIFT, ty = (p.tip_open[1] - p.y) * k * LIFT;
    cur.style.width = p.w * k * LIFT + 'px'; cur.style.transformOrigin = `${tx}px ${ty}px`;
    cur.style.transform = `translate(${x - tx}px, ${y - ty}px) rotate(${HOLD}deg)`;
  }
  // the cap pops off when a marker is picked up, lands on the desk, and goes back on when it is put down
  const capAnim = {};
  function capFrames(name) {
    const p = PENS[name], L = p.w * k, ux = p.ax[0], uy = p.ax[1];
    const at = (s, lift, rot) => `translate(${ux * L * s}px, ${uy * L * s - lift * L}px) rotate(${rot}deg)`;
    return [{ transform: at(0, 0, 0) }, { transform: at(.12, .1, 14), offset: .35 }, { transform: at(.2, .04, 32), offset: .75 },
            { transform: at(.22, 0, 38), offset: .88 }, { transform: at(.21, .006, 36) }];
  }
  function popCap(name) {
    const cap = document.getElementById(`pen-${name}-cap`); if (!cap) return;
    cap.style.display = 'block'; if (capAnim[name]) capAnim[name].cancel();
    capAnim[name] = cap.animate(capFrames(name), { duration: 520, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
  }
  function capBack(name, done) {
    const cap = document.getElementById(`pen-${name}-cap`); if (!cap) { done(); return; }
    if (capAnim[name]) capAnim[name].cancel();
    const fr = capFrames(name); fr.reverse(); fr.forEach(x => delete x.offset);
    capAnim[name] = cap.animate([fr[0], fr[2], fr[4]], { duration: 260, easing: 'ease-in', fill: 'forwards' });
    capAnim[name].onfinish = () => { cap.style.display = 'none'; capAnim[name].cancel(); capAnim[name] = null; done(); };
  }
  function pick(name, e) {
    if (pen && pen !== name) drop();
    pen = name; scene.dataset.pen = name; scene.classList.add('drawing', 'paper-ready');
    clearTimeout(window.__paperT); window.__paperT = setTimeout(() => { if (pen) scene.classList.add('paper-up'); }, 650);   // let the cap pop off first
    cur.src = `anim/pen_${name}_open.webp?v=3`; if (e) place(e); popCap(name);
  }
  function drop() {
    const was = pen; pen = null; cur_stroke = null; clearTimeout(window.__paperT); scene.classList.remove('drawing', 'paper-up');
    if (!was) return;
    scene.dataset.returning = was;
    capBack(was, () => { if (scene.dataset.pen === was) delete scene.dataset.pen; delete scene.dataset.returning; });
  }
  scene.querySelectorAll('.pen-hit').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation(); const n = b.dataset.pen;
    if (pen === n) drop(); else pick(n, e);
  }));
  document.getElementById('pen-tools').addEventListener('click', e => {
    const a = e.target.dataset && e.target.dataset.act; e.stopPropagation();
    if (a === 'down') drop(); if (a === 'clear') { strokes.length = 0; redraw(); }
  });
  document.getElementById('pen-tools').addEventListener('pointerdown', e => e.stopPropagation());
  scene.addEventListener('pointerdown', e => {
    if (!pen || e.button > 0 || e.target.closest('.pen-hit')) return;
    if (e.target.closest('#pen-tools')) return;
    const q = pos(e); if (!onPaper(q)) { if (e.target === dim) drop(); return; }
    e.preventDefault(); scene.setPointerCapture(e.pointerId);
    cur_stroke = { color: PENS[pen].ink, pts: [q] }; strokes.push(cur_stroke); stroke(cur_stroke);
  });
  scene.addEventListener('pointermove', e => {
    if (!pen) return; place(e);
    if (!cur_stroke) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    const n0 = cur_stroke.pts.length;
    for (const ev of evs) { const p = pos(ev), q = cur_stroke.pts[cur_stroke.pts.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 2) cur_stroke.pts.push(p); }
    if (cur_stroke.pts.length > n0) stroke(cur_stroke, n0 - 1);
  });
  const end = () => { cur_stroke = null; };
  scene.addEventListener('pointerup', end); scene.addEventListener('pointercancel', end);
  scene.addEventListener('pointerleave', () => { if (pen && !cur_stroke) cur.style.visibility = 'hidden'; });
  scene.addEventListener('pointerenter', () => { cur.style.visibility = ''; });
  addEventListener('keydown', e => { if (e.key === 'Escape' && pen) drop(); });
  fit(); new ResizeObserver(fit).observe(scene);
  window.__pen = { pick: n => pick(n), drop, strokes };
})();
