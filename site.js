/* Freyja's portfolio — shared behaviour: header, footer, page transitions, placeholders, lightbox. */
(() => {
  const S = window.SITE, P = S.person;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const page = document.body.dataset.page || '';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- placeholder pictures (drawn in the room's colours until real images arrive) ---------- */
  const PAL = ['#172d4b', '#c23a2b', '#e07a3a', '#2f6b4f', '#f2c46b', '#3a5fa0', '#f3ead6', '#7a3b2e'];
  function rng(seed) { let s = (seed * 9301 + 49297) % 233280 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  // the smaller copy of a picture for walls and grids, when there is one (SITE.small); the full file is for opening it large
  const SMALL = new Set((window.SITE && window.SITE.small) || []);
  const small = src => { if (!src) return src; const f = String(src).split('?')[0]; return SMALL.has(f) ? 'media/sm/' + f.slice(6) : src; };
  const smallHTML = html => html.replace(/(\s(?:src|poster)=")([^"]+)"/g, (m, a, s) => a + small(s) + '"');
  function hash(str) { let h = 7; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
  function ph(seed, kind = 'art', ratio = 4 / 3) {
    const r = rng(typeof seed === 'number' ? seed + 1 : hash(seed)), pick = () => PAL[Math.floor(r() * PAL.length)];
    const W = 800, H = Math.round(W / ratio); let bg = pick(), a = pick(), b = pick(), c = pick();
    while (a === bg) a = pick(); while (b === bg || b === a) b = pick();
    let g = '';
    if (kind === 'photo') {
      const sky = r() > .5 ? ['#f2c46b', '#e07a3a'] : ['#9fb7d8', '#f3ead6'];
      g = `<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${sky[1]}'/><stop offset='1' stop-color='${sky[0]}'/></linearGradient></defs>
        <rect width='${W}' height='${H}' fill='url(#s)'/><circle cx='${W * (.2 + r() * .6)}' cy='${H * (.25 + r() * .2)}' r='${H * .1}' fill='#fff8e6' opacity='.9'/>
        <path d='M0 ${H * .7} Q${W * .3} ${H * (.5 + r() * .15)} ${W * .6} ${H * .68} T${W} ${H * .6} V${H} H0Z' fill='${PAL[3]}' opacity='.85'/>
        <path d='M0 ${H * .82} Q${W * .4} ${H * .72} ${W} ${H * .85} V${H} H0Z' fill='${PAL[0]}' opacity='.8'/>`;
    } else if (kind === 'ui') {
      g = `<rect width='${W}' height='${H}' fill='${bg}'/><rect x='${W * .2}' y='${H * .12}' width='${W * .6}' height='${H * .76}' rx='18' fill='#fbf6ea' stroke='#172d4b' stroke-width='4'/>
        <rect x='${W * .25}' y='${H * .2}' width='${W * .5}' height='${H * .22}' rx='10' fill='${a}'/>
        ${[0, 1, 2].map(i => `<rect x='${W * .25}' y='${H * (.48 + i * .1)}' width='${W * (.5 - i * .12)}' height='${H * .05}' rx='6' fill='#172d4b' opacity='${.75 - i * .2}'/>`).join('')}
        <circle cx='${W * .7}' cy='${H * .78}' r='${H * .05}' fill='${b}'/>`;
    } else if (kind === 'sketch') {
      bg = '#fbf4e3';
      g = `<rect width='${W}' height='${H}' fill='${bg}'/>` + Array.from({ length: 7 }, (_, i) =>
        `<path d='M${W * (.15 + r() * .2)} ${H * (.2 + i * .09)} C${W * .4} ${H * (.1 + r() * .8)} ${W * .6} ${H * (.1 + r() * .8)} ${W * (.6 + r() * .25)} ${H * (.25 + i * .08)}' fill='none' stroke='#2b2b2b' stroke-width='${2 + r() * 3}' stroke-linecap='round' opacity='.75'/>`).join('')
        + `<circle cx='${W * (.3 + r() * .4)}' cy='${H * (.3 + r() * .4)}' r='${H * (.08 + r() * .1)}' fill='none' stroke='#2b2b2b' stroke-width='4'/>`;
    } else {
      g = `<rect width='${W}' height='${H}' fill='${bg}'/><circle cx='${W * (.25 + r() * .5)}' cy='${H * (.25 + r() * .3)}' r='${Math.min(W, H) * (.16 + r() * .14)}' fill='${a}'/>`
        + Array.from({ length: 3 }, (_, i) => `<path d='M0 ${H * (.55 + i * .14)} Q${W * .25} ${H * (.45 + i * .14 + r() * .1)} ${W * .5} ${H * (.55 + i * .14)} T${W} ${H * (.52 + i * .14)} V${H} H0Z' fill='${i % 2 ? b : c}' opacity='${.9 - i * .15}'/>`).join('')
        + Array.from({ length: 6 }, () => `<circle cx='${r() * W}' cy='${r() * H * .5}' r='${3 + r() * 6}' fill='#fbf6ea' opacity='.8'/>`).join('');
    }
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='xMidYMid slice'>${g}
      <path d='M0 0H${W}V${H}H0Z' fill='none' stroke='#000' stroke-opacity='.06' stroke-width='6'/></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  /* image of an item: its real img, else a placeholder */
  const imgOf = (item, kind, ratio) => item.img || ph(item.id || item.title, kind, ratio || item.ratio || 4 / 3);
  const fakeVideo = seed => { const r = rng(hash(seed)); const a = PAL[Math.floor(r() * 6)], b = PAL[Math.floor(r() * 6)];
    return `<div class="fake-video" style="background-image:linear-gradient(135deg, ${a}cc, transparent 60%, ${b}cc)"></div><span class="play-badge" aria-hidden="true"></span>`; };

  /* ---------- header ---------- */
  const SUN = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="9" fill="#f2c46b" stroke="#172d4b" stroke-width="2"/>
    ${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${20 + Math.cos(a) * 13}" y1="${20 + Math.sin(a) * 13}" x2="${20 + Math.cos(a) * 18}" y2="${20 + Math.sin(a) * 18}" stroke="#c23a2b" stroke-width="2.5" stroke-linecap="round"/>`; }).join('')}
    <path d="M16 19.5q1.2 1 2.4 0M21.6 19.5q1.2 1 2.4 0M17.5 23.5q2.5 2 5 0" fill="none" stroke="#172d4b" stroke-width="1.6" stroke-linecap="round"/></svg>`;

  /* ---------- the logo: Freyja's portrait, made of wax. The hair slowly flows like a lava lamp: its edges swell and slip,
     little drops bud off and melt back in. Hover, focus or tap and it settles into the sharp portrait ---------- */
  const LOGO = {"paths": ["M21.66,25.14l-.3,2.07c-.03.19-.42.63-.44.6l.05-1.64c-.34.9-.71,2.12-.44,3.16,1,3.9,3.33,4.62,6.35,6.72.43.3.81.9.65,1.46l-2.1,7.25c-.04.14-.24.39-.37.4-.16.02-.66-.08-.63-.24l.13-.73-1.49.09c-2.17,1.26-5.29,1.01-6.81-1.14-.54-.76-.73-1.01-1.86-.91-.74.07-1.51-1.1-1.84-1.88-.32.89.23,1.9,1.21,2.32-1.45.85-3.05,1.43-4.8,1.14-1.53-.26-2.92-1.32-3.54-2.76-.43-.99-.27-2.02-.15-3.13-.99.87-1.73,1.87-1.32,2.96.15.4.65.8,1.13,1.14-1.17.55-2.37.3-3.26-.44-1.83-1.49-1.2-3.69,0-5.88-2.42-2.27-2.2-4.85-.67-7.69-.17-1.9,1.62-.84,2.2-2.39-1.2-3.88.63-6.62,3.76-8.89l2.94-2.13c-.04-1.91.82-3.23,1.96-4.56.68-.79,1.21-1.76,2.07-2.41,1.06-.81,2.2-1.41,3.46-2C19.86,1.18,25.42-1.27,30.2.67c4.95-2.04,10.32.92,13.14,5.26l1.67,1.69c3.44,3.47,5.34,6.57,2.25,11.01-.31,1.61.58,3.5,1.61,4.72l.87,1.03c.94.93,1.96,1.77,2.73,2.87,1.52,2.16,1.44,4.91-.3,7.05,1.4,1.36,1.87,3.16,1.13,4.82-.73,1.64-2.34,2.87-4.31,2.55.5-.39.98-.83,1.08-1.29.14-.69.04-1.46-.64-1.79.18,1.12.17,2.01-.73,2.61.06,1.74-.97,3.12-2.56,3.74-1.9.74-3.85.52-5.68-.47-2.16,1.59-4.98,1.72-7.32.37l-.31.53c-.08.14-.44.15-.71.12l.47-9.03c.1-1.9-.49-3.53-2.33-4.42l-2.61-1.25c-2.83-1.36-1.83-3.72-3.33-4.69l-.07,1.23c-.06,1.09.14,2.02.69,2.97l.15.27c.05.09-.17.39-.26.34s-.31-.22-.39-.31c-1.8-1.96-.29-3.79-1.71-5-.57,1.59-.51,3.21.14,4.72l-.46,1.13-.14-.91c-.48-1.02-.74-2.06-.6-3.16l.29-2.3-.31.05ZM11.68,13.12c1.84-1.06,2.69-2.76,3.55-4.51-1.87.79-3.41,2.46-3.55,4.51ZM38.18,28.58c1.31-1.75,2.07-3.83,2.09-5.86l-.61.03,1.22-1.56-1.21-.91c-.13,1.15-.8,2.15-1.9,2.04-.34-.03-.97-.56-1.3-.82.62-1.71,2.31-2.35,4.09-2.06-.54-.89-1.39-.44-2.13-.37.44-.62,1.72-.55,2.21-.21.17.12.39.53.53.77.27-.46.69-1.4.74-1.94-.75-1.15-2.24-.16-3.79-.27-.12-1.1.67-1.43,1.5-1.59l.62-.12c-.4.08.63-1.81.12-3.12-.14.81-.11,2.24-1.07,2.5-1.22.14-2.65-.18-3.87-.55,1.54-1.84,1.44-3.36.83-5.35.02,1.96-.71,3.79-2.09,5.1l-2.54-.27,1.66,1.06c.24.15.3.82.11,1-.76.71-1.97-.46-3.95-.91-1.39-.32-3.08.18-4.11,1.1-.81.72-1.46,1.35-2.18,2.19-.46.53-.65,2.77-.17,2.67l.68-.13c-.13.75-.91.8-1.53.66-1.44-.34-1.47-2.8-3.32-2.12-.9.33-1.71,1.94-.99,2.77.6.68,1.22,1.24,1.87,1.92l1.28.23c.52-.43,1.03-.32,1.56.03l1.25.84c1.75-.25,2.01,1.28,2.52,2.93.35,1.13,1.56,1.79,2.6,2.19,1.36.51,2.41,1.24,3.56,2.08,1.25.9,4.45-2.25,5.71-3.94ZM45.17,10.49l.13-.17-.13.17ZM45.46,10.5l-.13.09c.67,1.92,1.14,3.89,1.43,5.96.82-1.5.87-3.27-.14-4.57l-1.16-1.48ZM31.36,10.69c-.75,1.14-1.49,1.96-2.61,3.07l.81.06c.06,0,1.63-1.93,1.8-3.13ZM24.05,15.09c1.11-.13,1.67-.86,2.2-1.62l-2.2,1.62ZM41.93,16.27s.01-.28.01-.42c0-.1-.09-.34-.08-.25-.22.17-.51.37-.43.41l.5.26ZM23.13,16.8c.24-.35,0-.36-.25-.25l-2.03.98c.76-.06,1.52-.31,2.28-.73ZM6.98,22.11c1.31-1.35,2.22-2.87,2.54-4.81-2.69,1.81-5.26,3.57-4.51,6.85l1.97-2.04ZM13.82,20.39l-1.1-.46.52,1.1.58-.64ZM41.24,21.26c.63.09,1.03-.11,1.29-.43l-1.29.43ZM14.3,21.33c0-.09-.07-.16-.16-.16s-.16.07-.16.16.07.16.16.16.16-.07.16-.16ZM17.23,23.22c-1.01.97-1.44-1.29-2.72-1.02,1.6,1.5,3.31,2.95,5.09,4.44.33-.04.48-.8.21-1.05l-2.58-2.37ZM48.83,26.73l2.09,5.7c1.39-2.17.14-4.35-2.09-5.7ZM19.52,28.42c.13-.2.22-.73.05-.84l-.72-.46c-.07.14-.11.7,0,.9.09.17.48.38.68.39ZM2.22,32.32l.92-1.86.56-2.14-1.19,1.16c-.81.8-.79,2.07-.29,2.83ZM25.41,41.47l1.27-4.38-2.62-1.85c-.39,2.17-1.64,3.21-.63,3.84s1.48,1.23,1.99,2.39Z", "M26.98,20.77l-.24-.57c-.05-.12-.27-.08-.48-.05l-.45.05c-.11.01-.01-.31.08-.36l.48-.28c.51-.3-2.02-.48-2.03-2.1l1.6.59-.25-1.14.86.6c1.44-1.16,3.82-1.19,4.84.51-1.27-.67-2.57-1.42-3.84-.51,1.9-.25,3.95.72,4.28,2.7-.84-.62-1.51-1.12-2.21-1.54-.05,1.48-1.02,1.49-1.12,2.48-.43-.42-.96-.58-1.52-.4Z", "M35.96,27.97c-1.09.78-1.26,2.26-3.19,1.56-.69-.25-1.03-.96-1.58-1.6l-.64-.75c1.97.14,2.23-.94,3.97-.38.17.06.74.01.84.17l.6.99ZM34.13,28.12l-1.03-.17c.26.36.76.34,1.03.17Z", "M20.77,23.13c-.29.2-.96-.02-1.24-.39-.31-.39-.18-1.02.14-1.5,0-.09-.41-.42-.56-.34l-.72.39c-.14-.38.11-.92.42-1.02.55-.18,1.06.01,1.37.42.38.49.4.99,0,1.46l.6.98Z", "M36.37,24.61c.16.27-1.19,1.35-1.92.81l1.67-1.23.25.42Z", "M34.68,24.81c-.42.16-.82.21-1.08.07.04-.16.3-.47.42-.41l.66.34Z"]};
  const LV = { w: 53.65, h: 45.77, pad: 4 };
  // a wink and a tongue, borrowed from the other portrait (Aktiv 6) and placed over this face's own eye and mouth
  const WINK = { eye: "M13.4,12.71s-.12.18-.13.21-.1.05-.11.02l-.07-.26-.72-.02.33-.28c-.38-.14-.74-.43-.84-.89l.86.37.07-.26.57.32-.03-.55h.09s.15.45.15.45c.83-.03,1.45.27,2.16.73l-.46-.62c.36.12.58.46.55.82l.26.55c-.37-.07-.58-.15-.89-.37-.45-.32-1.32-.38-1.8-.22Z", mouth: "M17.64,18.73c-.22.32-.52.41-.86.37-.27-.03-.51-.31-.62-.63l-.45-1.3c-.06-.19-.23-.41-.37-.64.3.05.59,0,.89-.1l.86-.3c.14-.05.45.15.52.24l.35-.09c.1-.02.28.22.28.33l.03.51c-.83.05-.04.73-.63,1.6ZM16.87,16.8h-.06s.06,0,.06,0h.11s-.06,0-.06,0h-.06ZM17.06,17.15c.06.3.1.61.07.81-.12-.33-.15-.74-.43-.92-.19-.12-.57-.15-.83-.17l.4,1.29c.09.3.32.77.68.74.61-.06.77-.72.69-1.23-.06-.34-.31-.63-.58-.51Z" };
  const LAVA_ON = false;   // the wax effect is switched off for now: the logo is the plain portrait. Set to true to bring it back
  function lavaLogo() {
    const vb = `${-LV.pad} ${-LV.pad} ${LV.w + 2 * LV.pad} ${LV.h + 2 * LV.pad}`;
    if (!LAVA_ON) return `<span class="lava-box is-still"><svg class="lava" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="lava-crisp">
      ${LOGO.paths.map((d, i) => `<path d="${d}"${i === 1 ? ' class="face-eye"' : i === 2 ? ' class="face-mouth"' : ''}/>`).join('')}
      <g class="face-wink" transform="translate(28.05 18.95) rotate(-4) scale(1.79) translate(-14 -12.35)"><path d="${WINK.eye}"/></g>
      <g class="face-tongue" transform="translate(33.3 28.3) scale(1.79) translate(-16.75 -17.6)"><path d="${WINK.mouth}"/></g></g></svg></span>`;
    return `<span class="lava-box"><canvas width="${(LV.w + 2 * LV.pad) * 4 | 0}" height="${(LV.h + 2 * LV.pad) * 4 | 0}"></canvas>
      <svg class="lava" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="lava-crisp">${LOGO.paths.map(d => `<path d="${d}"/>`).join('')}</g></svg></span>`;
  }
  function initLava(a) {
    const cv = a.querySelector('canvas'); if (!cv) return;
    const W = cv.width, H = cv.height, S = W / (LV.w + 2 * LV.pad), ctx = cv.getContext('2d');
    const mk = draw => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.scale(S, S); g.translate(LV.pad, LV.pad); draw(g); return g.getImageData(0, 0, W, H).data; };
    const full = mk(g => LOGO.paths.forEach(d => g.fill(new Path2D(d))));                          // the portrait as drawn
    const solid = mk(g => LOGO.paths[0].split(/(?=M)/).forEach(d => d.trim() && g.fill(new Path2D(d))));     // its silhouette, no holes
    const A = new Float32Array(W * H), O = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) { A[i] = full[i * 4 + 3] / 255; O[i] = solid[i * 4 + 3] / 255; }
    const blur = (src, r) => { const out = new Float32Array(W * H), tmp = new Float32Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let k = -r; k <= r; k++) { const xx = x + k; if (xx >= 0 && xx < W) { s += src[y * W + xx]; n++; } } tmp[y * W + x] = s / n; }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let k = -r; k <= r; k++) { const yy = y + k; if (yy >= 0 && yy < H) { s += tmp[yy * W + x]; n++; } } out[y * W + x] = s / n; }
      return out; };
    const AB = blur(A, 1), OB = blur(blur(O, 3), 3);
    // where the outline is: a soft band around the silhouette's edge (the face and its details are left alone)
    const band = new Float32Array(W * H); for (let i = 0; i < W * H; i++) { const d = (OB[i] - .5) / .22; band[i] = Math.exp(-d * d); }
    // edge points of the silhouette, for drops that bud off and melt back
    const edgePts = []; for (let y = 2; y < H - 2; y += 3) for (let x = 2; x < W - 2; x += 3) { const i = y * W + x; if (O[i] > .5 && (O[i - 3] < .5 || O[i + 3] < .5 || O[i - 3 * W] < .5 || O[i + 3 * W] < .5)) edgePts.push([x, y]); }
    const cx = W / 2, cy = H / 2;
    const hash = (p, q) => { let h = (p * 374761393 + q * 668265263 + 1442695041) >>> 0; h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
    const ND = 7, T = 7;   // drops, and seconds per bud-and-return
    const drop = (k, t) => { const n = Math.floor((t + k * T / ND) / T), p = ((t + k * T / ND) / T) % 1, pt = edgePts[(hash(k, n) * edgePts.length) | 0] || [cx, cy];
      const nx = pt[0] - cx, ny = pt[1] - cy, l = Math.hypot(nx, ny) || 1, out = Math.sin(Math.PI * p);
      const fall = ny > 0 ? 1.6 : .6;   // drops at the bottom hang lower, like wax
      return { x: pt[0] + nx / l * out * S * 2.6, y: pt[1] + (ny / l * out * 2.6 + out * out * fall * 2) * S, r: (1.1 + 1.3 * hash(k, n + 99)) * S * Math.min(1, out * 1.6) }; };
    const img = ctx.createImageData(W, H), px = img.data;
    let col = [23, 53, 98];
    const m = getComputedStyle(a).getPropertyValue('--lava').trim().match(/^#?([0-9a-f]{6})$/i); if (m) col = [0, 2, 4].map(k => parseInt(m[1].substr(k, 2), 16));
    let w = 0, want = 0;
    const frame = t => {
      w += (want - w) * .2; if (Math.abs(want - w) < .002) w = want;
      const f0 = 1 - w, D = []; for (let k = 0; k < ND; k++) { const d = drop(k, t); d.r *= f0; if (d.r > .05) D.push(d); }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x;
        // the drawing itself, plus a slow flowing swell along the silhouette
        let f = AB[i] * 2 + band[i] * f0 * 1.15 * (Math.sin(x * .045 + t * .55) * Math.sin(y * .05 - t * .4) + .35 * Math.sin((x + y) * .028 + t * .8));
        for (let k = 0; k < D.length; k++) { const d = D[k], dx = x - d.x, dy = y - d.y; f += d.r * d.r / (dx * dx + dy * dy + 1) * 1.2; }
        const al = Math.max(0, Math.min(1, (f - .97) / .07));
        px[i * 4] = col[0]; px[i * 4 + 1] = col[1]; px[i * 4 + 2] = col[2]; px[i * 4 + 3] = al * 255;
      }
      ctx.putImageData(img, 0, 0);
      a.classList.toggle('lava-crisp-on', w > .97);
    };
    const T0 = performance.now(); let last = 0;
    // the edges move slowly, so 20 updates a second look smooth; on the front page it draws on the room's frames
    // and the browser is left alone in between (a loop asking for every frame keeps the whole page busy)
    const next = window.__roomRAF || (cb => setTimeout(() => requestAnimationFrame(cb), 45));
    const loop = now => { if (!document.hidden && now - last > 45) { last = now; frame((now - T0) / 1000 + 20); } next(loop); };
    if (reduce) frame(20); else next(loop);
    const set = on => { want = on ? 1 : 0; a.classList.toggle('lava-name', on); if (reduce) { w = want; frame(20); } };
    a.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') set(true); });
    a.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') set(false); });
    a.addEventListener('focus', () => set(true)); a.addEventListener('blur', () => set(false));
    // on a touch screen the first tap shows the name, a second tap (while it shows) goes to the room
    let timer = 0;
    a.addEventListener('click', e => { if (!matchMedia('(hover: none)').matches || want) return;
      e.preventDefault(); e.stopImmediatePropagation(); set(true); clearTimeout(timer); timer = setTimeout(() => set(false), 2600); }, true);
  }
  function header() {
    const cur = location.pathname.split('/').pop() || 'index.html';
    const navActive = { 'project.html': 'projects.html', 'games.html': 'projects.html', 'job.html': 'experience.html', 'cv.html': 'experience.html',
                        'paintings.html': 'art.html', 'digital.html': 'art.html', 'photo.html': 'art.html', 'sketchbook.html': 'art.html', 'clothing.html': 'projects.html' }[cur] || cur;
    const h = document.createElement('header'); h.className = 'site-header';
    h.innerHTML = `<div class="wrap"><a class="logo logo-lava" href="index.html" data-room aria-label="${esc(P.short)}, back to the room">${lavaLogo()}</a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Menu"><span></span><span></span><span></span></button>
      <nav class="main-nav" id="main-nav" aria-label="Main">${S.nav.map(n => `<a href="${n.href}"${n.href === navActive ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('')}
</nav></div>`;
    document.body.prepend(h); initLava($('.logo', h));
    // the logo winks when you say hi (hover). Say hi three times in a row and she sticks her tongue out: that one is the hidden gem.
    // Touch screens have no hover: a tap makes her wink first, then goes to the room; a second quick tap gets the tongue
    if (!LAVA_ON) { const lg = $('.logo', h); let hits = [], go;
      const cheeky = () => { lg.classList.add('cheeky'); window.gemFound && window.gemFound('logo'); };
      lg.addEventListener('mouseenter', () => { if (matchMedia('(hover: none)').matches) return; const n = performance.now();
        hits = hits.filter(t => n - t < 2500); hits.push(n); if (hits.length >= 3) { hits = []; cheeky(); } });
      lg.addEventListener('mouseleave', () => lg.classList.remove('cheeky'));
      lg.addEventListener('click', e => { if (!matchMedia('(hover: none)').matches || lg.classList.contains('cheeky')) return;
        e.preventDefault(); e.stopImmediatePropagation(); clearTimeout(go);
        if (lg.classList.contains('wink')) cheeky(); else { lg.classList.add('wink'); try { sessionStorage.setItem('room-return', '1'); } catch (er) {} }
        go = setTimeout(() => { location.href = lg.getAttribute('href'); }, lg.classList.contains('cheeky') ? 900 : 550); }, true); }
    const t = $('.menu-toggle', h), nav = $('.main-nav', h);
    t.addEventListener('click', () => { const o = nav.classList.toggle('open'); t.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); t.setAttribute('aria-expanded', false); } });
    addEventListener('scroll', () => h.classList.toggle('scrolled', scrollY > 8), { passive: true });
  }

  /* ---------- footer ---------- */
  function footer() {
    const f = document.createElement('footer'); f.className = 'site-footer';
    f.innerHTML = `<div class="wrap">
      <div><div class="tag" aria-live="polite">${esc(P.taglines[0])}</div>
        <a class="btn ghost" style="color:#fbe6c4;border-color:#fbe6c4" href="index.html" data-room>← Back to the room</a></div>
      <div><h4>Explore</h4><ul>${S.nav.map(n => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join('')}<li><a href="cv.html">CV</a></li></ul></div>
      <div><h4>Say hi</h4><ul>${P.email ? `<li><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></li>` : ''}<li><a href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></li>
        <li><a href="contact.html">Contact form</a></li></ul></div>
      <div class="small"><span>© ${new Date().getFullYear()} ${esc(P.name)}</span><a href="behind.html" style="color:#fbe6c4">How this portfolio was made →</a><span>Drawn, coded &amp; brewed with
        <svg class="footer-cup" viewBox="0 0 40 30" aria-label="coffee"><path d="M6 8h22v10a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z" fill="#f3ead6"/><path d="M28 11h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#f3ead6" stroke-width="2.5"/>
        <path d="M13 2q2 3 0 5M19 2q2 3 0 5" fill="none" stroke="#fbe6c4" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></svg></span></div></div>`;
    document.body.append(f);
    const tag = $('.tag', f); let i = 0;
    if (!reduce) setInterval(() => { i = (i + 1) % P.taglines.length; tag.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 250 })
      .onfinish = () => { tag.textContent = P.taglines[i]; tag.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1 }], { duration: 400 }); }; }, 4200);
  }

  /* ---------- page transitions ---------- */
  function transitions() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      const href = a.getAttribute('href'); if (!href || href.startsWith('#') || href.startsWith('mailto:') || /^https?:/.test(href)) return;
      rememberWhereWeAre(a);
      if (a.hasAttribute('data-room')) sessionStorage.setItem('room-return', '1');
      if (reduce || document.startViewTransition) return;            // browser handles it (or no motion wanted)
      e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => { location.href = href; }, 200);
    });
    addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });
  }

  /* ---------- where did you come from? every back button returns there, at the same scroll position.
     A small trail of pages is kept for this tab: going forward adds the page you leave, arriving back on a page takes it off. ---------- */
  const here = () => location.pathname.split('/').pop() + location.search || 'index.html';
  const readTrail = () => { try { return JSON.parse(sessionStorage.getItem('trail') || '[]'); } catch (e) { return []; } };
  const saveTrail = t => { try { sessionStorage.setItem('trail', JSON.stringify(t.slice(-20))); } catch (e) {} };
  const same = (a, b) => (a || 'index.html').replace(/^$/, 'index.html') === (b || 'index.html').replace(/^$/, 'index.html');
  { const t = readTrail(); while (t.length && same(t[t.length - 1].href, here())) t.pop(); saveTrail(t); }   // back on a page we came from (also with the browser's own back button)
  function rememberWhereWeAre(a) {
    if (a && a.hasAttribute('data-back')) return;                          // a back button walks the trail instead of adding to it
    const pg = document.body.dataset.page;
    const to = a && a.getAttribute('href'); if (to && same(to.replace(/^\.\//, ''), here())) return;
    if (pg === 'project' && to && /^project\.html/.test(to)) return;     // project → project (previous/next) keeps the original way back
    const label = pg === 'home' ? 'the room' : document.title.split(' | ')[0];
    const t = readTrail(); t.push({ href: here(), y: scrollY, label }); saveTrail(t);
  }
  function cameFrom() { const t = readTrail(); const c = t[t.length - 1]; return c && !same(c.href, here()) ? c : null; }
  function goBackTo(c) { try { sessionStorage.setItem('return-to', JSON.stringify(c)); if (/^index\.html|^$/.test(c.href)) sessionStorage.setItem('room-return', '1'); } catch (e) {} }
  // the standard back button for any page: to where you came from, or to the room if you arrived here directly
  function backLink(cls = 'back-room') { const c = cameFrom();
    return c ? `<a class="${cls}" href="${esc(c.href)}" data-back${/^index\.html|^$/.test(c.href) ? ' data-room' : ''}>← Back to ${esc(c.label)}</a>`
             : `<a class="${cls}" href="index.html" data-room>← Back to the room</a>`; }
  document.addEventListener('click', e => { const a = e.target.closest('a[data-back]'); if (a) { const c = cameFrom(); c && goBackTo(c); } }, true);
  addEventListener('load', () => {
    let r = null; try { r = JSON.parse(sessionStorage.getItem('return-to') || 'null'); sessionStorage.removeItem('return-to'); } catch (e) {}
    if (r && same(r.href, here())) requestAnimationFrame(() => scrollTo({ top: r.y, behavior: 'instant' }));
  });

  /* ---------- lightbox ---------- */
  let lb, lbItems = [], lbI = 0, lbLast;
  function lightbox(items, i) {
    lbItems = items; lbI = i; lbLast = document.activeElement;
    if (!lb) {
      lb = document.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = `<figure><div class="lb-media"></div><figcaption></figcaption></figure>
        <button class="lb-close" aria-label="Close">✕</button><button class="lb-prev" aria-label="Previous">←</button><button class="lb-next" aria-label="Next">→</button>`;
      document.body.append(lb);
      $('.lb-close', lb).onclick = close; $('.lb-prev', lb).onclick = () => step(-1); $('.lb-next', lb).onclick = () => step(1);
      lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
      addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
      let x0 = null; lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
    }
    show(i); lb.classList.add('open'); document.documentElement.style.overflow = 'hidden'; $('.lb-close', lb).focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('lightbox:open'));
  }
  // with process stages: the arrows walk sketch → finished first, then move on to the next piece
  let lbStage = null;
  function step(d) {
    const it = lbItems[lbI];
    if (it && it.steps && lbStage && !it.stepsOnly) { const k = lbStage.k + d; if (k >= 0 && k < it.steps.length) return lbStage.go(k); }
    show(lbI + d, d < 0 ? 'last' : 'first');
  }
  function show(i, at) {
    lbI = (i + lbItems.length) % lbItems.length; const it = lbItems[lbI];
    $('.lb-media', lb).innerHTML = it.videoSrc ? `<video src="${it.videoSrc}" poster="${it.src}" muted loop autoplay playsinline></video>`
      : `<img src="${it.src}" alt="${esc(it.title)}">${it.video ? fakeVideo(it.title) : ''}`;
    lbStage = null;
    $('figcaption', lb).innerHTML = `<b>${esc(it.title)}</b>${esc(it.caption || '')}${it.link ? `<a class="lb-link" href="${it.link[1]}">${esc(it.link[0])}</a>` : ''}`;   // link: [text, href], e.g. back to the job a piece was made at
    // a piece with process pictures: a strip of stages under it, from first sketch to finished
    if (it.steps) {
      const strip = document.createElement('div'); strip.className = 'lb-steps'; strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', it.stepsLabel || 'Process, from sketch to finished');
      strip.innerHTML = `<span class="lb-steps-label">${esc(it.stepsLabel || 'How it was made')}</span><div class="lb-steps-row">${it.steps.map(([src, label], k) =>
        `<button type="button" class="${src === it.src || (k === it.steps.length - 1 && !it.steps.some(x => x[0] === it.src)) ? 'on' : ''}${/\.mp4$/.test(src) ? ' is-clip' : ''}" data-k="${k}" aria-label="${esc(label)}"><img src="${src.replace(/\.mp4$/, '.webp')}" alt=""></button>`).join('')}</div><span class="lb-step-name">${esc(it.steps[it.steps.length - 1][1])}</span>`;
      $('figcaption', lb).append(strip);
      const media = $('.lb-media', lb), name = $('.lb-step-name', strip), btns = [...strip.querySelectorAll('button')];
      const go = k => { lbStage.k = k; const src = it.steps[k][0];
        media.innerHTML = /\.mp4$/.test(src)    // a short silent clip among the stills
          ? `<video muted loop autoplay playsinline poster="${src.replace(/\.mp4$/, '.webp')}"><source src="${src.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${src}" type="video/mp4"></video>`
          : `<img src="${src}" alt="${esc(it.title + ': ' + it.steps[k][1])}">`;
        name.textContent = it.steps[k][1]; btns.forEach((b, j) => b.classList.toggle('on', j === k));
        btns[k].scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
      const fin = Math.max(0, it.steps.findIndex(x => x[0] === it.src));
      lbStage = { k: it.steps.some(x => x[0] === it.src) ? fin : it.steps.length - 1, go };
      name.textContent = it.steps[lbStage.k][1];
      if (at === 'first') go(0);
      strip.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); go(+b.dataset.k); } });
    }
    const multi = lbItems.length > 1 || !!it.steps; $('.lb-prev', lb).hidden = $('.lb-next', lb).hidden = !multi;
  }
  function close() { lb.classList.remove('open'); document.documentElement.style.overflow = ''; $('.lb-media', lb).innerHTML = ''; lbLast && lbLast.focus({ preventScroll: true }); }

  /* ---------- helpers for pages ---------- */
  const projectById = id => S.projects.find(p => p.id === id);
  const jobById = id => S.experience.find(j => j.id === id);
  const kindLabel = k => k === 'study' ? 'Study' : 'Work';
  // the hover circle takes the colour of the binder tab the project lives under (its first tag)
  const tabColour = p => { const f = (p.tags || []).map(t => (S.filters || []).find(f => f.id === t)).find(Boolean) || { color: '#1a324e', text: '#fffaf0' };
    return `--cc:${f.color};--ct:${f.text || 'var(--ink)'}`; };
  /* ---------- the mouse is a small round dot. It grows and changes colour over things you can click,
     turns cream on dark backgrounds, and becomes the "Read the case" circle over a project ---------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.documentElement.classList.add('dot-cursor');
    const dot = document.createElement('div'); dot.className = 'cur-dot'; dot.setAttribute('aria-hidden', 'true');
    const cur = document.createElement('div'); cur.className = 'case-cursor'; cur.setAttribute('aria-hidden', 'true'); cur.textContent = 'Read the case';
    let x = -200, y = -200, tx = x, ty = y, dx = x, dy = y, on = false, raf = 0, last = null, mode = '';
    const k = reduce ? 1 : .35, kd = reduce ? 1 : .55;
    const step = () => { x += (tx - x) * k; y += (ty - y) * k; dx += (tx - dx) * kd; dy += (ty - dy) * kd;
      cur.style.translate = `${x}px ${y}px`; dot.style.translate = `${dx}px ${dy}px`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tx - dx) + Math.abs(ty - dy) > .4 ? requestAnimationFrame(step) : 0; };
    const DARK = '.site-footer, .cabinet, .lightbox, .cs-stance, body.arcade main, body.dark main';
    const CLICK = 'a, button, [role="button"], label[for], select, summary, .slot-img, .tile, .trait-card, .jp, .hit';
    function look(t) {
      if (!t || !t.closest) return 'gone';
      if (t.closest('#pen-tools')) return 'link';
      if (t.closest('input, textarea, [contenteditable], .scene.drawing, .tt-board')) return 'gone';   // typing and drawing keep their own pointers
      const card = t.closest('.card, [data-cursor]');
      if (card) return 'card';
      const day = document.documentElement.classList.contains('day');
      const dark = (!!t.closest(DARK) && !(day && t.closest('.site-footer'))) || (!day && document.body.classList.contains('night') && !!t.closest('#index') && !t.closest('.plain-about'));
      if (t.closest('.hit[data-label]') && !t.closest('.scene.drawing')) return 'gone';   // in the room the object's label is the cursor
      const click = t.closest(CLICK), gem = t.closest('.pen-hit, #lamp-hit, #rp-hit, #shelf-lamp-hit, #moon-hit, .logo-lava, #coin');   // hidden gems (and the logo, so the name isn't covered): the dot stays small, and doesn't hide the arcade's coin
      return (dark ? 'dark ' : '') + (click && !gem ? (t.closest('.hit') ? 'link room' : 'link') : '');
    }
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      if (dot.classList.contains('away')) { dx = x = tx; dy = y = ty; dot.classList.remove('away'); }
      const m = look(e.target), card = m === 'card' ? e.target.closest('.card, [data-cursor]') : null;
      if (card && card !== last) { const c = card.querySelector('.card-circle');      // new project: take its colour
        cur.textContent = card.dataset.cursor || 'Read the case';
        if (c) cur.setAttribute('style', c.getAttribute('style')); else cur.removeAttribute('style');
        if (!on) { x = tx; y = ty; } }
      last = card;
      if (!!card !== on) { on = !!card; cur.classList.toggle('on', on); }
      if (m !== mode) { mode = m; dot.className = 'cur-dot ' + m; }
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    addEventListener('pointerdown', () => dot.classList.add('press')); addEventListener('pointerup', () => dot.classList.remove('press'));
    document.addEventListener('pointerleave', () => { on = false; cur.classList.remove('on'); dot.classList.add('away'); mode = 'away'; });
    addEventListener('pagehide', () => { cur.classList.remove('on'); dot.classList.add('away'); });
    document.addEventListener('DOMContentLoaded', () => { dot.classList.add('away'); document.body.append(cur, dot); });
  }
  // a project card can show a short silent loop instead of a photo (it only plays while on screen)
  const cardClip = p => `<video class="card-clip" poster="${p.img}" muted loop playsinline preload="none" aria-hidden="true"><source src="${p.cardVideo.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${p.cardVideo}" type="video/mp4"></video>`;
  if ('IntersectionObserver' in window && !reduce) {
    const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { const pr = v.play(); pr && pr.catch(() => {}); } else v.pause(); }), { threshold: .2 });
    // look for new clips at most once per frame (the page changes a lot of small things, e.g. the cursor label)
    let mq = 0; const watch = () => { mq = 0; document.querySelectorAll('video.card-clip:not([data-watched])').forEach(v => { v.dataset.watched = 1; v.muted = true; vio.observe(v); }); };
    new MutationObserver(() => { if (!mq) mq = requestAnimationFrame(watch); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }
  function projectCard(p, extra = '') {
    return `<a class="card" href="project.html?id=${encodeURIComponent(p.id)}${extra}">
      <div class="media">${p.cardVideo ? cardClip(p) : `<img src="${p.thumb || imgOf(p, p.tags.includes('interaction') ? 'ui' : 'art')}" alt="" loading="lazy" decoding="async" width="720" height="540">`}${p.video ? fakeVideo(p.id) : ''}
        <span class="card-circle" style="${tabColour(p)}" aria-hidden="true">Read the case</span></div>
      <div class="body"><div class="card-year">${p.year ? esc(String(p.year)) : 'Client work'}</div><h3>${esc(p.title)}</h3><p class="card-tag">${esc(p.tagline || '')}</p><div class="meta">${esc(p.type)}</div></div></a>`;
  }
  const param = k => new URLSearchParams(location.search).get(k);

  /* ---------- things rise gently into place as you scroll (not for people who prefer less motion) ---------- */
  const RISE = '.cs-block > .eyebrow, .cs-block > h2, .cs-lead, .cs-sec, .cs-board .slot, .cs-compare, .cs-masonry .slot, .cs-feature, .cs-result-grid, .cs-take, .cs-stance, .cs-closing, .overview, .cs-contrib, ' +
    '.grid .card, .plain-head, .strip, .plain-about, .plain-behind, .block > h2, .about-text, .about-wall .pin, .trait-card, .words figure, .side-quote, .mum-card, .tools-note, .timeline li, .p-section, .tile';
  function rise() {
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(RISE).forEach(el => {
      if (el.closest('.lightbox') || el.getBoundingClientRect().top < innerHeight * .92) return;     // what you already see stays still
      const sib = [...el.parentElement.children].indexOf(el);
      el.classList.add('rise'); el.style.setProperty('--d', (sib % 4) * 70 + 'ms'); io.observe(el);
    });
  }
  addEventListener('DOMContentLoaded', rise);

  window.UI = { $, $$, esc, ph, imgOf, fakeVideo, lightbox, cameFrom, goBackTo, backLink, rememberWhereWeAre, projectById, jobById, projectCard, param, kindLabel, reduce, hash, rng, small, smallHTML };

  /* ---------- drawings pinned from the room: they follow you around the site; drag to move, × to remove ---------- */
  const Pins = (() => {
    const KEY = 'site-pins'; let list = [];
    try { list = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) {}
    const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} };
    const layer = document.createElement('div'); layer.className = 'site-pins'; layer.setAttribute('aria-label', 'Your pinned drawings');
    document.body.append(layer);
    function draw(newId) {
      layer.innerHTML = list.map(p => `<div class="site-pin${p.id === newId ? ' new' : ''}" data-id="${p.id}" style="left:${p.x * 100}vw;top:${p.y * 100}vh;--r:${p.r}deg">
        <img src="${p.src}" alt="Your drawing"><button aria-label="Remove this drawing" title="Remove">×</button></div>`).join('');
    }
    layer.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      const id = b.parentElement.dataset.id; list = list.filter(p => String(p.id) !== id); save(); draw(); });
    layer.addEventListener('pointerdown', e => {
      const el = e.target.closest('.site-pin'); if (!el || e.target.closest('button')) return;
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      const p = list.find(q => String(q.id) === el.dataset.id), r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const move = ev => { p.x = Math.min(.96, Math.max(0, (ev.clientX - dx) / innerWidth)); p.y = Math.min(.94, Math.max(0, (ev.clientY - dy) / innerHeight));
        el.style.left = p.x * 100 + 'vw'; el.style.top = p.y * 100 + 'vh'; };
      const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); save(); };
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', up);
    });
    draw();
    return { add(src) { const n = list.length, p = { id: Date.now(), src, x: .78 - (n % 3) * .07, y: .14 + (n % 3) * .08, r: [-4, 3, -2, 5][n % 4] };
      list.push(p); if (list.length > 6) list.shift(); save(); draw(p.id); } };
  })();
  window.Pins = Pins;

  header(); footer(); transitions();

  /* ---------- hidden gems: finding one shows a small, quiet score (1/12). Remembered in this browser only.
     Right after a find, clicking the score opens a short card about that gem; otherwise it leads to the hints in Behind the portfolio ---------- */
  const GEMS = ((S.gems || {}).groups || []).flatMap(g => g.items.map(i => i.id)).filter(Boolean);
  let found = []; try { found = JSON.parse(localStorage.getItem('gems-found') || '[]').filter(id => GEMS.includes(id)); } catch (e) {}
  let badge = null, quiet, latest = null, card = null;
  const ITEMS = ((S.gems || {}).groups || []).flatMap(g => g.items);
  // a found gem can be read about: why it is there, how it was made and how it looks
  const closeCard = () => { if (card) { card.remove(); card = null; } };
  const openCard = id => { const it = ITEMS.find(i => i.id === id); if (!it) return; closeCard();
    card = document.createElement('div'); card.className = 'gem-card'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Hidden gem: ' + it.title);
    card.innerHTML = `<button type="button" class="gc-x" aria-label="Close">×</button><small>Hidden gem · ${found.length} of ${GEMS.length}</small><h3>${esc(it.title)}</h3>
      ${[['Why it\'s here', it.idea], ['How it was made', it.made], ['How it looks', it.look]].filter(x => x[1]).map(([h, t]) => `<p><b>${h}</b>${esc(t)}</p>`).join('')}
      <a href="behind.html#spoilers">${found.length < GEMS.length ? 'Hints for the others →' : 'All the gems →'}</a>`;
    document.body.append(card); $('.gc-x', card).addEventListener('click', closeCard); $('.gc-x', card).focus(); };
  addEventListener('keydown', e => { if (e.key === 'Escape') closeCard(); });
  const showScore = (fresh) => {
    if (!found.length || !GEMS.length) return;
    if (!badge) { badge = document.createElement('a'); badge.className = 'gem-score'; badge.href = 'behind.html#spoilers';
      badge.addEventListener('click', e => { if (latest) { e.preventDefault(); openCard(latest); latest = null; badge.classList.remove('fresh'); } });
      document.body.append(badge); }
    badge.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3h8l4 5-8 10L2 8z"/><path d="M2 8h16M6 3l4 15 4-15" fill="none"/></svg><span class="gs-new">${fresh ? 'Hidden gem! See why →' : ''}</span><b>${found.length}/${GEMS.length}</b>`;
    badge.setAttribute('aria-label', fresh ? `Hidden gem found (${found.length} of ${GEMS.length}). Read about it` : `Hidden gems found: ${found.length} of ${GEMS.length}`); badge.title = found.length < GEMS.length ? 'There are more to find' : 'You found them all!';
    badge.classList.toggle('all', found.length === GEMS.length);
    if (fresh) { badge.classList.remove('fresh'); void badge.offsetWidth; badge.classList.add('fresh'); clearTimeout(quiet); quiet = setTimeout(() => { badge.classList.remove('fresh'); latest = null; }, 7000); }
  };
  window.gemFound = id => { if (!GEMS.includes(id) || found.includes(id)) return; found.push(id); latest = id;
    try { localStorage.setItem('gems-found', JSON.stringify(found)); } catch (e) {}
    showScore(true); document.dispatchEvent(new CustomEvent('gem:found', { detail: id })); };
  window.gemsFound = () => found.slice();
  showScore(false);
  // the gems that are a click or a hover away
  const CLICKS = [['#moon-hit', 'moon'], ['#lamp-hit', 'lava'], ['#shelf-lamp-hit', 'shelf'], ['#rp-hit', 'record'], ['.pen-hit', 'markers'], ['#coin', 'arcade']];
  document.addEventListener('click', e => { const t = e.target.closest && e.target; if (!t) return;
    for (const [sel, id] of CLICKS) if (t.closest(sel)) gemFound(id); }, true);
  document.addEventListener('mouseover', e => { const t = e.target; if (!t.closest) return;
    if (page === 'contact' && t.closest('#pm-send')) gemFound('phone'); });
})();
