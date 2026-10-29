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

  /* ---------- the logo: a little lava lamp in the shape of Freyja's logo. Blobs of lava drift up and down;
     hover, focus or tap and the lava gathers into her name ---------- */
  const LOGO = {"inner": "M95.36,29.9l-.4,2.95c-.24,1.82-1.78,5.6-2.84,7.23-.69,1.07-1.4,2.07-2.32,2.94l-1.13,1.07c-1.64,1.56-4.54,2.88-6.78,3.49l-2.14.58c-1.69.46-3.34.92-4.89,1.75-1.65.87-3.13,1.9-4.55,3.11l-1.93,1.65c-2.07,1.77-4.56,2.91-7.28,3.29l-1.24.1h-.96s-1.73-.19-1.73-.19c-2.24-.49-4.25-1.5-6.07-2.9l-1.04-.8-2.47-1.77c-1.52-.98-3.11-1.69-4.87-2.13-3.46-.86-6.02-.53-9.37.59l-3.11,1.2c-2.6,1-4.79,1.87-7.72,1.92l-1.26.02-.75-.06c-4.18-.34-8.22-2.39-11.08-5.47-2.18-2.35-3.67-5.14-4.55-8.22-.48-1.69-.59-3.38-.4-5.14.22-2,1.06-4.16,1.15-6.05.04-.86.05-1.7,0-2.56-.14-2.3-1.07-4.3-1.27-6.73-.07-.87.02-1.72.12-2.61.13-1.16.44-2.25.93-3.3.79-1.69,1.79-3.21,3.12-4.54,1.64-1.63,4.27-3.22,6.53-3.9,3.67-1.29,8.04-1.23,11.76-.17,3.04.86,4.43,1.52,7.12,3.09l2.07,1.21c1.15.67,2.31,1.22,3.56,1.69,1.49.56,2.97.87,4.55.99,1.93.15,4.11-.19,5.94-.83,1.37-.49,2.65-1.05,3.89-1.8l4.18-2.52c1.58-.95,3.22-1.56,5.06-1.88,2.51-.44,5.1.15,7.29,1.47l3.14,2.04c2.33,1.52,5.09,2.12,7.85,2.37,2.81.25,5.52,1.07,7.81,2.77,3.89,2.89,5.78,7.93,6.05,12.67v3.38Z", "ring": "M99.67,26.99l-.06-1.58c-.25-2.86-.97-5.63-2.16-8.24-1.04-2.29-2.49-4.28-4.34-5.95-3.11-2.81-6.57-4.14-10.73-4.52-1.53-.14-3.01-.26-4.45-.81-1.33-.51-2.51-1.19-3.67-2.02-1.47-1.06-2.97-1.96-4.7-2.53-1.16-.38-2.3-.69-3.52-.7l-2.3-.02c-2.29.23-4.46.89-6.49,1.96l-2.45,1.42-2.23,1.42c-1.34.85-2.75,1.47-4.28,1.92-2.28.67-4.63.65-6.88-.18-1.64-.61-3.12-1.41-4.63-2.3-1.68-.99-3.33-1.9-5.13-2.68C28.79.95,25.78.21,22.68.05c-2.6-.13-4.73,0-7.27.62C8.66,2.31,2.88,7.04.77,13.76c-.81,2.57-1.05,5.82-.4,8.44l.61,2.47c.51,2.1.56,4.12-.02,6.19l-.57,2.58c-.57,3.11-.34,6.2.62,9.21.87,2.74,2.19,5.24,3.98,7.48l1.27,1.45c1.56,1.78,3.49,3.13,5.56,4.28,4.12,2.3,8.86,3.08,13.52,2.31,2.02-.33,3.9-.91,5.8-1.64,1.38-.53,2.66-1.11,4.07-1.54,1.38-.42,2.76-.72,4.2-.64,1.97.11,3.83.68,5.51,1.69,1.25.75,2.33,1.62,3.5,2.48,1.48,1.09,2.98,2.05,4.68,2.75,1.59.66,3.22,1.07,4.94,1.24h2.32c2.79-.18,5.4-1.05,7.81-2.45,1.36-.79,2.56-1.72,3.76-2.73l1.99-1.67c1.52-1.16,3.21-2.05,5.03-2.68l2.6-.74c1.72-.49,3.34-.94,4.94-1.66,2.07-.94,3.91-2.15,5.59-3.69,5.33-4.91,7.88-12.78,7.59-19.9ZM95.36,29.9l-.4,2.95c-.24,1.82-1.78,5.6-2.84,7.23-.69,1.07-1.4,2.07-2.32,2.94l-1.13,1.07c-1.64,1.56-4.54,2.88-6.78,3.49l-2.14.58c-1.69.46-3.34.92-4.89,1.75-1.65.87-3.13,1.9-4.55,3.11l-1.93,1.65c-2.07,1.77-4.56,2.91-7.28,3.29l-1.24.1h-.96s-1.73-.19-1.73-.19c-2.24-.49-4.25-1.5-6.07-2.9l-1.04-.8-2.47-1.77c-1.52-.98-3.11-1.69-4.87-2.13-3.46-.86-6.02-.53-9.37.59l-3.11,1.2c-2.6,1-4.79,1.87-7.72,1.92l-1.26.02-.75-.06c-4.18-.34-8.22-2.39-11.08-5.47-2.18-2.35-3.67-5.14-4.55-8.22-.48-1.69-.59-3.38-.4-5.14.22-2,1.06-4.16,1.15-6.05.04-.86.05-1.7,0-2.56-.14-2.3-1.07-4.3-1.27-6.73-.07-.87.02-1.72.12-2.61.13-1.16.44-2.25.93-3.3.79-1.69,1.79-3.21,3.12-4.54,1.64-1.63,4.27-3.22,6.53-3.9,3.67-1.29,8.04-1.23,11.76-.17,3.04.86,4.43,1.52,7.12,3.09l2.07,1.21c1.15.67,2.31,1.22,3.56,1.69,1.49.56,2.97.87,4.55.99,1.93.15,4.11-.19,5.94-.83,1.37-.49,2.65-1.05,3.89-1.8l4.18-2.52c1.58-.95,3.22-1.56,5.06-1.88,2.51-.44,5.1.15,7.29,1.47l3.14,2.04c2.33,1.52,5.09,2.12,7.85,2.37,2.81.25,5.52,1.07,7.81,2.77,3.89,2.89,5.78,7.93,6.05,12.67v3.38Z", "letters": ["M17.91,23.52c-.3-.25-.41-.57-.56-1.02-.09-.28-.45-1.37.04-2.58.13-.33.43-1.07,1.15-1.49.88-.52,1.91-.26,2.76-.03,3.72,1,4.09,1.42,5.74,1.74,1.3.25,3.38.63,5.39-.39.67-.34,2-1.01,2.41-2.5.36-1.32-.13-2.86-1.12-3.62-.92-.71-1.84-.42-3.99-.32-2.88.13-6.16-.17-10.26-.54-.37-.03-1.31.01-2.54.19-.45.06-.94.33-1.34.51-2.87,1.32-3.65,4.5-3.14,7.49l.59,3.47.18,1.11c.37,2.24.16,4.59-.41,6.79-.36,1.42-.72,2.78-.87,4.24v1.39c0,.13-.1,2.4,1.77,3.71,1.78,1.25,3.76.53,4.03.42.8-.31,1.29-.78,1.77-1.27.55-.55,2.23-2.23,2.41-4.25.31-3.42-3.73-6.79-3.12-7.5.27-.31.67-.43.67-.43.17-.05.36-.07.57-.05l1.73.17c1.53.05,2.8-.88,3.24-2.28.15-.47.17-.94.07-1.37-.03-.12-.21-.86-.78-1.31-.4-.32-.91-.42-3.42-.15-1.8.19-2.45.34-2.98-.11Z", "M39.03,25.08c.08-.8-.04-1.67-.5-2.35-.62-.92-1.64-1.52-2.75-1.48-1.95.07-3.82,2-4.57,3.67l-.72,1.61c-.18.41-.29.95-.65,1.05-.28.07.12-1.95.36-2.79.17-.6-.1-1.05-.64-1.28-.19-.08-.36-.1-.47-.11-.36-.03-1.4-.11-2.03.39-.51.4-.56,1.03-.67,2.07-.09.88-.24,2.23-.47,3.98-.17,1.07-.34,2.13-.5,3.2-.62,2.45-.46,4.38-.26,5.54.35,2.05,1.02,2.65,1.27,2.9.66.65,1.7.93,2.61.81,1.07-.15,1.94-.67,2.61-1.49.9-1.09,1.2-2.53,1.01-3.95-.24-1.84-1.12-3.33-1.29-4.61-.17-1.24.39-2.38,1.26-3.22.54-.52,1.17-.79,1.93-.63.92.19,1.79,0,2.59-.47,1.07-.62,1.77-1.6,1.91-2.85Z", "M48.86,37.47c1.06-.88,1.55-1.93,1.7-2.31.29-.7.35-1.24.36-1.38.05-.54.14-1.52-.44-2.22-.51-.6-1.27-.7-1.71-.75-1.45-.18-2.7.51-3.52.97-1.43.81-1.71,1.46-2.31,1.34-.45-.09-1.02-.59-1.46-2.55.69.16,1.88.33,3.31.06.74-.14,1.98-.4,3.15-1.39.46-.39,1.99-1.69,2.04-3.77.03-1.41-.62-2.67-1.59-3.64-.98-.98-2.21-1.52-3.61-1.66-2.01-.2-3.97.71-5.31,2.19-.23.25-.23.45-.07.73.87,1.57.31,3.87-1.24,4.9-.95.63-1.36.61-1.38,2.5v1.1c.05.98.29,1.89.65,2.81.16.42.36.81.6,1.18.91,1.4,2.15,2.11,2.59,2.35,2.01,1.1,3.93.94,4.53.88.83-.08,2.34-.22,3.72-1.35ZM44.61,24.22c.68.15,1.2.7,1.13,1.4-.11,1.22-2.14,1.8-3.55,1.43-.02-1.25,1.4-3.05,2.42-2.83Z", "M50.03,22.85c.73,1.03,1.23,2.13,1.51,3.4.22,1.04.55,2.02,1.06,2.93.13.23,1.43,2.3,3.63,2.39.93.04,1.67-.28,2.09-.51.05.43.07,1.21-.26,2.07-.18.47-.69,1.82-1.71,2.05-1.05.24-1.61-.93-2.8-.71-.85.16-1.35.91-1.52,1.17-.88,1.32-.65,3.29.4,4.48.72.82,1.65,1.07,2.06,1.18,1.31.35,2.39.02,2.97-.16,1.74-.55,2.75-1.73,3.21-2.28.82-.98,1.18-1.9,1.53-2.8.68-1.76.81-3.23.93-4.66.11-1.38.07-2.39-.01-4.42-.04-.93-.1-1.96-.25-3.18-.18-1.44-.27-2.17-.57-2.85-.23-.53-1.09-2.45-2.53-2.54-.6-.04-1.21.33-1.61.84-.56.71-.61,1.73-.36,2.6l.3,1.03.35,1.57c.16.69-.28,1.76-.81,1.77-1.3.01-1.98-2.16-2.26-3.55-.29-1.47-.98-2.77-2.25-3.49-1.05-.59-2.31-.25-3.11.68-.5.59-.64,1.43-.5,2.19l.49.81Z", "M68.91,27.11l-.49-3.04c-.21-1.29-.4-2.54-.79-3.77-.24-.77-.74-1.41-1.39-1.77-.93-.52-2.06.85-2.15,1.89-.08.93.02,1.78.2,2.69.51,2.66.9,5.28,1.07,8.01v4.11s-.14,1.41-.14,1.41l-.4,2.64c-.16,1.03-.52,1.99-.98,2.88-.74,1.43-2.36,2.42-3.27,1.52-.19-.27-.5-.65-.98-.97-1.47-.97-3.14-.46-3.3-.41-2.23.72-2.85,3.27-2.9,3.52-.18.8-.19,1.95,0,2.99.09.5.51,2.9,2.26,4.48,2.39,2.15,5.63,2.16,8.16.34,1.5-1.08,2.73-2.54,3.57-4.33.61-1.31,1.11-2.61,1.43-4.04.33-1.44.57-2.85.69-4.33l.18-2.3c.06-1.43.07-2.99,0-4.66-.11-2.55-.41-4.86-.76-6.87Z", "M63.92,17.38c.86.4,1.75.16,2.39-.5.88-.9.91-2.25.02-3.19-.57-.6-1.47-.87-2.29-.63-.71.2-1.2.72-1.46,1.37-.15.37-.16.7-.1,1.08.15.85.64,1.49,1.43,1.86Z", "M84.12,29.54c-1.95-.71-2.74-2.54-3.4-4.44l-.98-2.83c-.69-1.99-2.64-4.13-4.86-4.43-1.12-.15-2.19.05-3.13.64-.46.28-.86.59-1.17,1.02-.82,1.12-1.17,2.55-.71,3.86.24.68.86,1.32,1.6,1.29.87-.04,1.43-.85,1.56-1.65.11-.68.49-1.29,1.22-1.35.43-.04.78.39.86.49.47.57.57,1.57.15,2.24-.54.86-1.46.42-2.82,1.54-.63.52-.96,1.04-1.08,1.24-.1.17-.4.7-.61,1.72-.16.78-.46,2.27.13,3.98.22.63.41,1.21.97,1.76,1.09,1.08,2.59,1.02,2.93,1.01.92-.03,1.57-.4,2.26-.77,1.1-.59,1.84-1.31,2.29-1.82.12.41.34,1.03.77,1.69.33.5.68,1.03,1.36,1.41,1,.57,2.02.41,2.24.38,1-.17,1.89-.79,2.47-1.76.71-1.2.71-2.61-.05-3.79-.47-.72-1.21-1.12-2.01-1.41ZM76.25,31.04c-.49.23-1.19.56-1.74.22-.55-.34-.58-1.11-.59-1.34-.04-.96.6-1.61.73-1.74.54-.52,1.5-.95,1.98-.61.16.11.13.21.44,1.01.37.98.47,1.04.44,1.29-.09.61-.84.96-1.26,1.16Z"]};
  function lavaLogo() {
    return `<span class="lava-box"><canvas width="200" height="126"></canvas>
      <svg class="lava" viewBox="0 0 99.69 62.52" aria-hidden="true" focusable="false"><path class="lava-ring" d="${LOGO.ring}" fill-rule="evenodd"/>
      <g class="lava-crisp">${LOGO.letters.map(d => `<path d="${d}"/>`).join('')}</g></svg></span>`;
  }
  // Wax that lives in the logo, rendered like the lamp in the room: a pool lies along the bottom of the shape and
  // creeps up its sides, blobs warm up, stretch, rise, cool and sink back. On hover the wax flows into the letters.
  function initLava(a) {
    const cv = a.querySelector('canvas'); if (!cv) return;
    const W = cv.width, H = cv.height, S = W / 99.69, ctx = cv.getContext('2d');
    const mk = (draw) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.scale(S, S); draw(g); return g.getImageData(0, 0, W, H).data; };
    const inner = mk(g => { const p = new Path2D(LOGO.inner); g.fill(p); g.lineWidth = 2.4; g.stroke(p); });   // reaches a little under the outline: no seam
    const lett = mk(g => LOGO.letters.forEach(d => g.fill(new Path2D(d))));
    // inside mask, distance to the outline, and per-row / per-column edges of the inside
    const ins = new Float32Array(W * H), dist = new Float32Array(W * H), L = new Float32Array(W * H);
    const left = new Float32Array(H).fill(W / 2), right = new Float32Array(H).fill(W / 2), top = new Float32Array(W).fill(H / 2), bot = new Float32Array(W).fill(H / 2);
    for (let y = 0; y < H; y++) { let l = -1, r = -1; for (let x = 0; x < W; x++) { const v = inner[(y * W + x) * 4 + 3] / 255; ins[y * W + x] = v; if (v > .5) { if (l < 0) l = x; r = x; } } if (l >= 0) { left[y] = l; right[y] = r; } }
    for (let x = 0; x < W; x++) { let t = -1, b2 = -1; for (let y = 0; y < H; y++) if (ins[y * W + x] > .5) { if (t < 0) t = y; b2 = y; } if (t >= 0) { top[x] = t; bot[x] = b2; } }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) dist[y * W + x] = Math.max(0, Math.min(x - left[y], right[y] - x, y - top[x], bot[x] - y));
    // the letters, softened so the wax can grow into them
    for (let i = 0; i < W * H; i++) L[i] = lett[i * 4 + 3] / 255;
    const blur = (src, r) => { const out = new Float32Array(W * H), tmp = new Float32Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let k = -r; k <= r; k++) { const xx = x + k; if (xx >= 0 && xx < W) { s += src[y * W + xx]; n++; } } tmp[y * W + x] = s / n; }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let k = -r; k <= r; k++) { const yy = y + k; if (yy >= 0 && yy < H) { s += tmp[yy * W + x]; n++; } } out[y * W + x] = s / n; }
      return out; };
    const LB = blur(blur(L, 2), 2);
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v)), ease = t => t * t * (3 - 2 * t);
    const hash = (p, q) => { let h = (p * 374761393 + q * 668265263 + 1442695041) >>> 0; h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
    // travelling blobs, each cycle a little different (same idea as the lamp in the room)
    const N = 5, cyc = (jj, k) => { const r1 = hash(jj, k * 7 + 1), r2 = hash(jj, k * 7 + 2), r3 = hash(jj, k * 7 + 3), r4 = hash(jj, k * 7 + 4);
      return { r: 7 + 7 * r1 * r1, T: 16 + 12 * r2, reach: r3 < .7 ? 1 : .45 + .4 * r4, rest: .14 + .08 * r4, linger: .06 + .1 * r3 }; };
    const starts = Array.from({ length: N }, (_, jj) => [-(jj / N) * 22 - hash(jj, 9) * 3]);
    const cycleAt = (jj, t) => { const s = starts[jj]; while (s[s.length - 1] + cyc(jj, s.length - 1).T <= t) s.push(s[s.length - 1] + cyc(jj, s.length - 1).T);
      let k = s.length - 1; while (k > 0 && s[k] > t) k--; return [k, (t - s[k]) / cyc(jj, k).T]; };
    const travel = (jj, t) => { const [k, p] = cycleAt(jj, t), c = cyc(jj, k), pv = cyc(jj, Math.max(0, k - 1));
      const rise = (1 - c.rest - c.linger) * .5, t0 = c.rest + rise, t1 = t0 + c.linger; let h, v;
      if (p < c.rest) { h = 0; v = 0; } else if (p < t0) { const q = (p - c.rest) / rise; h = ease(q); v = 6 * q * (1 - q); }
      else if (p < t1) { h = 1; v = 0; } else { const q = (p - t1) / (1 - t1); h = 1 - ease(q); v = 6 * q * (1 - q); }
      const lane = W * (.17 + .66 * (jj + .5) / N) + Math.sin(t * (.15 + .04 * jj) + jj * 2.3) * W * .05, xi = clamp(lane | 0, 0, W - 1);
      const lo = bot[xi] - 2, hi = top[xi] + 4, y = lo + (hi + (lo - hi) * (1 - c.reach) - lo) * h;
      const m = ease(clamp(p / c.rest, 0, 1)), R = (pv.r + (c.r - pv.r) * m) * (1 - .22 * h);
      const sy = 1 + .45 * v; return { x: lane, y, r: R, sx: 1 / Math.sqrt(sy), sy }; };
    const img = ctx.createImageData(W, H), px = img.data;
    let col = [27, 58, 114];
    const readCol = () => { const m = getComputedStyle(a).getPropertyValue('--lava').trim().match(/^#?([0-9a-f]{6})$/i); if (m) col = [0, 2, 4].map(k => parseInt(m[1].substr(k, 2), 16)); };
    readCol();
    let w = 0, want = 0;                    // w: 0 = free wax, 1 = the name
    const frame = t => {
      w += (want - w) * .12; if (Math.abs(want - w) < .002) w = want;
      const f0 = 1 - w, P = [];
      // the pool along the bottom (and a little cooled wax along the top), breathing slowly
      for (let k = 0; k < 4; k++) { const u = .2 + .2 * k + Math.sin(t * .23 + k * 1.7) * .05, xi = (W * u) | 0;
        P.push({ x: W * u, y: bot[xi] + 3, r: (11 + 3 * Math.sin(t * .4 + k * 2.1)) * f0, sx: 1.9, sy: .75 }); }
      for (let k = 0; k < 2; k++) { const u = .35 + .3 * k + Math.sin(t * .17 + k) * .06, xi = (W * u) | 0;
        P.push({ x: W * u, y: top[xi] - 1, r: (6 + 2 * Math.sin(t * .3 + k * 3)) * f0, sx: 2, sy: .6 }); }
      for (let jj = 0; jj < N; jj++) { const b = travel(jj, t); b.r *= f0; P.push(b); }
      // the sides creep: a thin film along the outline that swells and thins along its length
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x, e = ins[i]; if (e <= 0) { px[i * 4 + 3] = 0; continue; }
        let f = 0;
        for (let k = 0; k < P.length; k++) { const b = P[k]; if (b.r <= .05) continue; const dx = (x - b.x) / b.sx, dy = (y - b.y) / b.sy; f += b.r * b.r / (dx * dx + dy * dy + 1); }
        const film = (.55 + .45 * Math.sin(x * .07 + y * .05 + t * .6) * Math.sin(x * .031 - t * .37)) * f0;
        f += film * 2.2 * Math.exp(-dist[i] / 2.6) + w * 2.1 * LB[i];
        const al = clamp((f - .97) / .07, 0, 1) * e;
        px[i * 4] = col[0]; px[i * 4 + 1] = col[1]; px[i * 4 + 2] = col[2]; px[i * 4 + 3] = al * 255;
      }
      ctx.putImageData(img, 0, 0);
      a.classList.toggle('lava-crisp-on', w > .97);
    };
    const T0 = performance.now() - 40000; let last = 0;
    const loop = now => { if (!document.hidden && now - last > 33) { last = now; frame((now - T0) / 1000); } requestAnimationFrame(loop); };
    if (reduce) frame(40); else requestAnimationFrame(loop);
    const set = on => { want = on ? 1 : 0; a.classList.toggle('lava-name', on); if (reduce) { w = want; frame(40); } };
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
    h.innerHTML = `<div class="wrap"><a class="logo logo-lava" href="index.html" data-room aria-label="${esc(P.short)} — back to the room">${lavaLogo()}</a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Menu"><span></span><span></span><span></span></button>
      <nav class="main-nav" id="main-nav" aria-label="Main">${S.nav.map(n => `<a href="${n.href}"${n.href === navActive ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('')}
      ${page === 'home' ? '<a class="nav-btn list" href="#index">View as list</a>' : ''}</nav></div>`;
    document.body.prepend(h); initLava($('.logo', h));
    const t = $('.menu-toggle', h), nav = $('.main-nav', h);
    t.addEventListener('click', () => { const o = nav.classList.toggle('open'); t.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); t.setAttribute('aria-expanded', false); } });
    addEventListener('scroll', () => h.classList.toggle('scrolled', scrollY > 8), { passive: true });
  }

  /* ---------- footer ---------- */
  function footer() {
    const f = document.createElement('footer'); f.className = 'site-footer';
    f.innerHTML = `<div class="wrap">
      <div><div class="tag" aria-live="polite">${esc(P.taglines[0])}</div><p style="max-width:34ch;color:#fbe6c4">${esc(P.intro)}</p>
        <a class="btn ghost" style="color:#fbe6c4;border-color:#fbe6c4" href="index.html" data-room>← Back to the room</a></div>
      <div><h4>Explore</h4><ul>${S.nav.map(n => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join('')}<li><a href="cv.html">CV</a></li></ul></div>
      <div><h4>Say hi</h4><ul><li><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></li><li><a href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></li>
        <li><a href="${esc(P.instagram)}" target="_blank" rel="noopener">Instagram ↗</a></li><li><a href="contact.html">Contact form</a></li></ul></div>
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
    const label = pg === 'home' ? 'the room' : document.title.split(' — ')[0];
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
    if (it && it.steps && lbStage) { const k = lbStage.k + d; if (k >= 0 && k < it.steps.length) return lbStage.go(k); }
    show(lbI + d, d < 0 ? 'last' : 'first');
  }
  function show(i, at) {
    lbI = (i + lbItems.length) % lbItems.length; const it = lbItems[lbI];
    $('.lb-media', lb).innerHTML = it.videoSrc ? `<video src="${it.videoSrc}" poster="${it.src}" muted loop autoplay playsinline></video>`
      : `<img src="${it.src}" alt="${esc(it.title)}">${it.video ? fakeVideo(it.title) : ''}`;
    lbStage = null;
    $('figcaption', lb).innerHTML = `<b>${esc(it.title)}</b>${esc(it.caption || '')}`;
    // a piece with process pictures: a strip of stages under it, from first sketch to finished
    if (it.steps) {
      const strip = document.createElement('div'); strip.className = 'lb-steps'; strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', 'Process, from sketch to finished');
      strip.innerHTML = `<span class="lb-steps-label">How it was made</span><div class="lb-steps-row">${it.steps.map(([src, label], k) =>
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
      const card = t.closest('.card');
      if (card) return 'card';
      const dark = !!t.closest(DARK) || (document.body.classList.contains('night') && !!t.closest('#index') && !t.closest('.plain-about'));
      const click = t.closest(CLICK), gem = t.closest('.pen-hit, #lamp-hit, #rp-hit, #shelf-lamp-hit, .logo-lava');   // hidden gems (and the logo, so the name isn't covered): the dot stays small
      return (dark ? 'dark ' : '') + (click && !gem ? (t.closest('.hit') ? 'link room' : 'link') : '');
    }
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      if (dot.classList.contains('away')) { dx = x = tx; dy = y = ty; dot.classList.remove('away'); }
      const m = look(e.target), card = m === 'card' ? e.target.closest('.card') : null;
      if (card && card !== last) { const c = card.querySelector('.card-circle');      // new project: take its colour
        if (c) { cur.setAttribute('style', c.getAttribute('style')); if (!on) { x = tx; y = ty; } } }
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
    new MutationObserver(() => document.querySelectorAll('video.card-clip:not([data-watched])').forEach(v => { v.dataset.watched = 1; v.muted = true; vio.observe(v); }))
      .observe(document.documentElement, { childList: true, subtree: true });
  }
  function projectCard(p, extra = '') {
    return `<a class="card" href="project.html?id=${encodeURIComponent(p.id)}${extra}">
      <div class="media">${p.cardVideo ? cardClip(p) : `<img src="${imgOf(p, p.tags.includes('interaction') ? 'ui' : 'art')}" alt="" loading="lazy">`}${p.video ? fakeVideo(p.id) : ''}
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

  window.UI = { $, $$, esc, ph, imgOf, fakeVideo, lightbox, cameFrom, goBackTo, backLink, projectById, jobById, projectCard, param, kindLabel, reduce, hash, rng };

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
})();
