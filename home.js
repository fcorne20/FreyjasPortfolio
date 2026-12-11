/* Freyja's portfolio — front page: intro, object labels, zoom-into-object navigation, music, pin-to-wall,
   arcade screen, Freyja's hello and the plain (list) view under the room. */
(() => {
  const S = window.SITE, P = S.person, { $, $$, esc, ph, imgOf, projectCard, reduce } = window.UI;
  const scene = $('.scene'), tag = $('.hover-tag');
  const SW = 5792, SH = 4344;
  const touch = matchMedia('(hover: none)').matches;

  /* ---------- label that follows the cursor over clickable things ---------- */
  let shown = null;
  scene.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const t = scene.classList.contains('drawing') ? null : e.target.closest('[data-label]');
    if (t !== shown) { shown = t; tag.textContent = t ? t.dataset.label : ''; tag.classList.toggle('on', !!t); }
    if (t) tag.style.transform = `translate(${e.clientX - tag.offsetWidth / 2}px, ${e.clientY - tag.offsetHeight / 2}px)`;   // the label sits right on the pointer: it is the cursor
  });
  scene.addEventListener('pointerleave', () => { shown = null; tag.classList.remove('on'); });

  /* ---------- open an object: zoom into it, then go to its page ---------- */
  const centerOf = el => { const r = el.getBoundingClientRect(), s = scene.getBoundingClientRect();
    return [((r.left + r.width / 2 - s.left) / s.width * 100).toFixed(2), ((r.top + r.height / 2 - s.top) / s.height * 100).toFixed(2)]; };
  let armed = null;
  function go(a) {
    sessionStorage.setItem('room-from', a.id);
    window.UI && UI.rememberWhereWeAre(a);   // the room handles its own clicks, so it records itself: the next page's back button then says "Back to the room"
    if (reduce) { location.href = a.href; return; }
    const [x, y] = centerOf(a); scene.style.transformOrigin = `${x}% ${y}%`; scene.classList.add('zooming');
    tag.classList.remove('on'); setTimeout(() => { location.href = a.href; }, 520);
  }
  scene.addEventListener('click', e => {
    const a = e.target.closest('a.hit'); if (!a || scene.classList.contains('drawing')) return;
    e.preventDefault();
    if (touch && armed !== a) {                    // first tap on a touch screen: glow + label, second tap opens
      armed && armed.classList.remove('armed'); armed = a; a.classList.add('armed');
      // the label is pinned to the object (it scrolls with the page) and kept inside the screen
      const r = a.getBoundingClientRect(); tag.textContent = a.dataset.label + ' · tap again'; tag.classList.add('on', 'pinned');
      const w = tag.offsetWidth, x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2));
      tag.style.transform = `translate(${x + scrollX}px, ${r.top + r.height / 2 + scrollY}px)`; return;
    }
    go(a);
  });
  document.addEventListener('click', e => { if (armed && !e.target.closest('a.hit')) { armed.classList.remove('armed'); armed = null; tag.classList.remove('on'); } });
  // coming back from a page: start zoomed in on the object you left from, then zoom out
  const from = sessionStorage.getItem('room-from'), ret = sessionStorage.getItem('room-return');
  sessionStorage.removeItem('room-return');
  if (from && ret && !reduce && $('#' + CSS.escape(from))) {
    const [x, y] = centerOf($('#' + CSS.escape(from)));
    scene.style.transformOrigin = `${x}% ${y}%`; scene.classList.add('zoomed-in'); document.documentElement.classList.remove('returning');
    requestAnimationFrame(() => requestAnimationFrame(() => { scene.classList.add('zoom-out'); scene.classList.remove('zoomed-in'); }));
    setTimeout(() => scene.classList.remove('zoom-out'), 900);
  }
  document.documentElement.classList.remove('returning');
  addEventListener('pageshow', e => { if (e.persisted) scene.classList.remove('zooming'); });

  /* ---------- Freyja says hi (and blinks) on hover ---------- */
  const fh = $('#freyja-hit'), blink = $('#blink');   // her label follows the cursor like every other object's
  const hello = on => { scene.classList.toggle('hover-freyja', on);
    if (on && blink) { blink.style.opacity = 1; setTimeout(() => blink.style.opacity = 0, 140); } };
  fh.addEventListener('pointerenter', () => hello(true)); fh.addEventListener('pointerleave', () => hello(false));
  fh.addEventListener('focus', () => hello(true)); fh.addEventListener('blur', () => hello(false));

  /* ---------- arcade screen: a tiny pixel game plays while hovered (canvas is warped onto the screen in room.css) ---------- */
  const ac = $('#arcade-screen'), ax = ac.getContext('2d'), ah = $('#arcade-hit'), sw = $('#arcade .screen-wrap'), arcBox = $('#arcade');
  const fitScreen = () => sw.style.setProperty('--k', arcBox.clientWidth / 957); fitScreen(); new ResizeObserver(fitScreen).observe(arcBox);
  const INV = ['00100000100', '00010001000', '00111111100', '01101110110', '11111111111', '10111111101', '10100000101', '00011011000'];
  let arcRun = false, t0 = 0;
  function arcade(t) {
    const q = (t - t0) / 1000, W = 320, H = 340; ax.setTransform(2, 0, 0, 2, 0, 0);
    ax.fillStyle = '#172b55'; ax.fillRect(0, 0, W, H);
    const vg = ax.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 230); vg.addColorStop(0, 'rgba(80,120,200,.18)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); ax.fillStyle = vg; ax.fillRect(0, 0, W, H);
    ax.fillStyle = '#f3ead6';
    for (let s = 0; s < 26; s++) { const sx = (s * 97 + 13) % W, sy = ((s * 53) + q * (16 + s % 4 * 10)) % H; ax.globalAlpha = .3 + (s % 3) * .2; ax.fillRect(sx, sy, 2, 2); }
    ax.globalAlpha = 1;
    const px = 5.2, fx = Math.sin(q * 1.3) * 22, fy = 56 + (Math.floor(q * 1.3 / Math.PI) % 4) * 8, frame = Math.floor(q * 3) % 2;
    for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) {
      const ox = 44 + c * 82 + fx, oy = fy + r * 56; ax.fillStyle = r ? '#f2c46b' : '#f3ead6';
      INV.forEach((row, y) => [...row].forEach((b, x) => { if (b === '1' && !(frame && y === 7)) ax.fillRect(ox + x * px, oy + y * px, px, px); }));
    }
    const shipX = W / 2 + Math.sin(q * 2.1) * 96; ax.fillStyle = '#e07a3a'; ax.fillRect(shipX - 15, H - 44, 30, 9); ax.fillRect(shipX - 4, H - 53, 8, 9);
    const by = H - 58 - ((q * 240) % (H - 90)); ax.fillStyle = '#ff6a5a'; ax.fillRect(shipX - 1.5, by, 3, 11);
    ax.fillStyle = '#9fb0d0'; ax.font = '600 13px monospace'; ax.fillText('SCORE ' + String(Math.floor(q * 37) * 10).padStart(5, '0'), 18, 26); ax.fillText('HI 09990', W - 92, 26);
    ax.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < H; y += 3) ax.fillRect(0, y, W, 1);      // scanlines
    if (arcRun) requestAnimationFrame(arcade);
  }
  const arcOn = () => { if (arcRun || reduce) return; arcRun = true; t0 = performance.now(); requestAnimationFrame(arcade); };
  const arcOff = () => { arcRun = false; };
  ah.addEventListener('pointerenter', arcOn); ah.addEventListener('pointerleave', arcOff); ah.addEventListener('focus', arcOn); ah.addEventListener('blur', arcOff);

  /* ---------- record player: pick a record, it plays (music is generated in the browser, so it is copyright-free) ---------- */
  const TRACKS = [
    { name: 'Night window', sub: 'slow & dreamy', col: '#3a5fa0', bpm: 70, wave: 'triangle', crackle: true,
      chords: [[57, 60, 64, 67], [53, 57, 60, 64], [50, 53, 57, 60], [52, 55, 59, 62]], arp: [0, 2, 1, 3, 2, 1, 3, 2] },
    { name: 'Lava lamp', sub: 'warm & wobbly', col: '#c23a2b', bpm: 84, wave: 'sine', crackle: true,
      chords: [[62, 65, 69, 72], [58, 62, 65, 69], [60, 64, 67, 70], [57, 60, 64, 67]], arp: [0, 1, 2, 3, 2, 1, 0, 2] },
    { name: 'Insert coin', sub: '8-bit bounce', col: '#2f6b4f', bpm: 128, wave: 'square', crackle: false,
      chords: [[60, 64, 67, 72], [57, 60, 64, 69], [65, 69, 72, 77], [67, 71, 74, 79]], arp: [0, 1, 2, 3, 2, 1, 2, 3] }
  ];
  const crate = $('#music-crate'), rpHit = $('#rp-hit');
  crate.innerHTML = `<p class="crate-title">Pick a record</p>${TRACKS.map((t, i) => `<button class="sleeve" data-i="${i}" style="--c:${t.col}"><span class="disc"></span><b>${esc(t.name)}</b><small>${esc(t.sub)}</small></button>`).join('')}
    <button class="stop" hidden>Stop the music</button><p class="crate-note">Made in your browser. No copyright, just vibes.</p>`;
  let audio = null;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function play(i) {
    stop(true);
    const C = new (window.AudioContext || window.webkitAudioContext)(), T = TRACKS[i], master = C.createGain(), lp = C.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = T.wave === 'square' ? 2600 : 1800; master.gain.value = 0; master.gain.linearRampToValueAtTime(.16, C.currentTime + 1.2);
    lp.connect(master).connect(C.destination);
    const beat = 60 / T.bpm, note = (m, t, d, type, vol) => { const o = C.createOscillator(), g = C.createGain(); o.type = type; o.frequency.value = hz(m);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.06, d * .3)); g.gain.exponentialRampToValueAtTime(.0008, t + d);
      o.connect(g).connect(lp); o.start(t); o.stop(t + d + .05); };
    let noiseBuf = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); const nd = noiseBuf.getChannelData(0); for (let k = 0; k < nd.length; k++) nd[k] = Math.random() * 2 - 1;
    const hat = t => { const s = C.createBufferSource(), g = C.createGain(), f = C.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000; s.buffer = noiseBuf;
      g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .05); s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + .06); };
    if (T.crackle) { const s = C.createBufferSource(), g = C.createGain(), f = C.createBiquadFilter(); s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1200;
      g.gain.value = .012; s.connect(f).connect(g).connect(master); s.start(); }
    let next = C.currentTime + .1, step = 0;
    const tick = () => { while (next < C.currentTime + .25) {
        const bar = Math.floor(step / 8) % T.chords.length, ch = T.chords[bar], s8 = step % 8;
        if (s8 === 0) { ch.forEach(m => note(m, next, beat * 4, T.wave === 'square' ? 'triangle' : T.wave, .035)); note(ch[0] - 24, next, beat * 2, 'sine', .14); }
        if (s8 === 4) note(ch[0] - 24, next, beat * 1.5, 'sine', .11);
        if (step % 2 === 0 || T.wave === 'square') note(ch[T.arp[s8]] + 12, next, beat * .9, T.wave, T.wave === 'square' ? .035 : .05);
        if (s8 % 2 === 1) hat(next);
        next += beat / 2; step++; } };
    tick(); const timer = setInterval(tick, 60);
    audio = { C, master, timer }; scene.classList.add('music-on'); scene.style.setProperty('--note', T.col);
    $$('.sleeve', crate).forEach((b, k) => b.classList.toggle('playing', k === i)); $('.stop', crate).hidden = false;
  }
  function stop(quick) {
    if (!audio) return; const a = audio; audio = null; clearInterval(a.timer);
    a.master.gain.cancelScheduledValues(a.C.currentTime); a.master.gain.setTargetAtTime(0, a.C.currentTime, quick ? .05 : .3);
    setTimeout(() => a.C.close(), quick ? 200 : 1200);
    scene.classList.remove('music-on'); $$('.sleeve', crate).forEach(b => b.classList.remove('playing')); $('.stop', crate).hidden = true;
  }
  const crateOpen = on => { crate.hidden = !on; rpHit.setAttribute('aria-expanded', on); if (on) $('.sleeve', crate).focus(); };
  rpHit.addEventListener('click', e => { e.stopPropagation(); crateOpen(crate.hidden); });
  crate.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('.sleeve'); if (b) { play(+b.dataset.i); crateOpen(false); }
    if (e.target.closest('.stop')) { stop(); crateOpen(false); } });
  document.addEventListener('click', () => { if (!crate.hidden) crateOpen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !crate.hidden) { crateOpen(false); rpHit.focus(); } });

  /* ---------- pin your drawing: it leaves the room and follows you around the site (site.js) ---------- */
  const paperImg = new Image();   // the pinned copy keeps the paper texture; fetched the first time a marker is picked up
  $$('.pen-hit').forEach(b => b.addEventListener('pointerdown', () => { if (!paperImg.getAttribute('src')) paperImg.src = 'img/paper.jpg?v=1'; scene.classList.add('paper-ready'); }));
  $('#pen-tools').addEventListener('click', e => {
    if (!e.target.dataset || e.target.dataset.act !== 'pin') return;
    const ink = $('#ink'); if (!window.__pen || !window.__pen.strokes.length) { e.target.textContent = 'Draw something first'; setTimeout(() => e.target.textContent = 'Pin it', 1400); return; }
    const w = 360, h = Math.round(w * ink.height / ink.width);
    const render = tex => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h);
      if (tex && paperImg.complete && paperImg.naturalWidth) x.drawImage(paperImg, 0, 0, w, h);
      x.globalCompositeOperation = 'multiply'; x.drawImage(ink, 0, 0, w, h); x.globalCompositeOperation = 'source-over'; return c.toDataURL('image/webp', .85); };
    let url; try { url = render(true); } catch (err) { url = render(false); }   // opened straight from disk the browser won't export the texture: fall back to plain paper
    window.Pins && window.Pins.add(url);
    $('#pen-tools [data-act="clear"]').click(); $('#pen-tools [data-act="down"]').click();
  });

  /* ---------- first visit: everything clickable glows once ---------- */
  let seen = false; try { seen = localStorage.getItem('room-hint'); } catch (e) {}
  if (!seen && !reduce) { let t = setTimeout(() => { scene.classList.add('hint'); setTimeout(() => scene.classList.remove('hint'), 1800);
      try { localStorage.setItem('room-hint', '1'); } catch (e) {} }, 3000);
    scene.addEventListener('pointermove', () => { clearTimeout(t); try { localStorage.setItem('room-hint', '1'); } catch (e) {} }, { once: true }); }

  /* ---------- the plain view under the room ---------- */
  const OC = S.offClock, art = OC.items;
  $('#index').innerHTML = `<div class="stars" aria-hidden="true"></div><div class="wrap">
      <div class="plain-head"><div><div class="eyebrow">Selected work</div><h2>Things I've made</h2></div><a class="btn ghost" href="projects.html">All projects →</a></div>
      <div class="grid">${S.projects.filter(p => p.featured).sort((a, b) => a.order - b.order).slice(0, 6).map(p => projectCard(p)).join('')}</div>
      <div class="plain-about"><img src="${(S.about.portrait || {}).src || ph('portrait', 'photo', .8)}" alt="Portrait of Freyja" loading="lazy">
        <div><div class="eyebrow" style="color:var(--green)">About</div><h2>Hi, I'm Freyja</h2><p class="lead">${esc(P.intro)}</p>
        <p class="chips"><a class="btn" href="about.html">More about me</a><a class="btn ghost" href="cv.html">CV</a><a class="btn ghost" href="contact.html">Say hi</a></p></div></div>
      <div class="plain-head sky-row" style="margin-top:clamp(48px,7vw,96px)"><canvas class="shooting" aria-hidden="true"></canvas><div><div class="eyebrow" style="color:var(--orange)">${esc(OC.eyebrow)}</div><h2>Off the clock</h2></div>
        <div class="chips">${OC.links.map(([t, u]) => `<a class="chip" href="${u}">${esc(t)}</a>`).join('')}</div></div>
      <div class="oc" aria-roledescription="carousel" aria-label="Off the clock"><button type="button" class="oc-arrow prev" aria-label="Previous pieces" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="oc-track">${art.map((w, i) => { const tag = w.href ? 'a' : 'button', at = w.href ? `href="${w.href}"` : `type="button" data-i="${i}"`;
          return `<${tag} class="oc-item" ${at}><span class="oc-frame${w.white ? ' white' : ''}">${w.clip ? `<video muted loop playsinline preload="none" data-poster="${w.img}" aria-label="${esc(w.title)}"><source src="${w.clip.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${w.clip}" type="video/mp4"></video>` : `<img src="${w.img}" alt="${esc(w.title)}" loading="lazy" decoding="async">`}</span><span class="oc-cap">${esc(w.title)}</span></${tag}>`; }).join('')}</div>
        <button type="button" class="oc-arrow next" aria-label="More pieces"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
</div>`;

  /* ---------- Off the clock: a carousel, a few pieces at a time; the arrows move one screenful ---------- */
  { const oc = $('#index .oc'), tr = $('.oc-track', oc), pv = $('.oc-arrow.prev', oc), nx = $('.oc-arrow.next', oc);
    const upd = () => { pv.disabled = tr.scrollLeft < 4; nx.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4; };
    const go = d => tr.scrollBy({ left: d * (tr.clientWidth + parseFloat(getComputedStyle(tr).columnGap || 0)), behavior: reduce ? 'auto' : 'smooth' });
    pv.addEventListener('click', () => go(-1)); nx.addEventListener('click', () => go(1)); tr.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    $$('button.oc-item', tr).forEach(b => b.addEventListener('click', () => { const L = art.filter(w => !w.href), w = art[+b.dataset.i];
      window.UI.lightbox && window.UI.lightbox(L.map(x => ({ src: x.img, title: x.title, caption: '' })), L.indexOf(w)); }));
    // the clips play only while they are on screen
    if ('IntersectionObserver' in window && !reduce) { const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { const q = v.play(); q && q.catch(() => {}); } else v.pause(); }), { threshold: .5 });
      $$('video', tr).forEach(v => io.observe(v)); }
    // their still pictures load only when the carousel comes near (a poster attribute would load them all with the room)
    const setPoster = v => { if (v.dataset.poster) { v.poster = v.dataset.poster; delete v.dataset.poster; } };
    if ('IntersectionObserver' in window) { const near = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { $$('video', tr).forEach(setPoster); near.disconnect(); } }, { rootMargin: '600px' }); near.observe(tr); }
    else $$('video', tr).forEach(setPoster); }

  /* ---------- white → night sky as you scroll down to the work ---------- */
  const plain = $('#index'), stars = $('.stars', plain);
  { let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;     // same sky every visit
    const STAR = '<path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/>', DOT = '<circle cx="12" cy="12" r="12"/>';
    stars.innerHTML = Array.from({ length: 70 }, () => { const sparkle = rnd() < .3, s = sparkle ? 9 + rnd() * 9 : 2 + rnd() * 2.5, edge = rnd() < .6;   // mostly tiny dots, some sparkles
      const x = edge ? (rnd() < .5 ? rnd() * 9 : 91 + rnd() * 8) : 10 + rnd() * 80;
      return `<svg viewBox="0 0 24 24"${sparkle ? '' : ' class="dot"'} style="left:${x}%;top:${rnd() * 99}%;width:${s}px;height:${s}px;opacity:${.6 + rnd() * .4};--t:${4 + rnd() * 5}s;--dl:${-rnd() * 8}s">${sparkle ? STAR : DOT}</svg>`; }).join(''); }
  const roomEl = $('.room');   // night only once the room has (mostly) scrolled away, so the sky never shows around the room on a phone
  const sky = () => document.body.classList.toggle('night', plain.getBoundingClientRect().top < innerHeight * .55 && (!roomEl || roomEl.getBoundingClientRect().bottom < innerHeight * .4));
  /* a shooting star, like the ones in the window, crosses the gap above "Off the clock" as it scrolls into view */
  const row = $('.sky-row', plain), cv = $('.shooting', row), cx = cv.getContext('2d');
  let flying = false;
  function shoot() {
    if (flying || reduce || !document.body.classList.contains('night')) return; flying = true; window.gemFound && window.gemFound('stars');   // only counts when a star really flies
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; cx.setTransform(d, 0, 0, d, 0, 0);
    const W = r.width, H = r.height, x0 = W * .7, y0 = H * .1, x1 = W * .36, y1 = H * .72, dur = 1100, t0 = performance.now();
    const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L;
    (function frame(now) {
      const q = Math.min(1, (now - t0) / dur); cx.clearRect(0, 0, W, H);
      if (q >= 1) { flying = false; return; }
      const e = 1 - Math.pow(1 - q, 2), hx = x0 + dx * L * e, hy = y0 + dy * L * e;
      const tail = Math.min(L * e, 140 * Math.sin(Math.PI * Math.min(1, q * 1.3))), tx = hx - dx * tail, ty = hy - dy * tail, a = Math.sin(Math.PI * q);
      const gr = cx.createLinearGradient(tx, ty, hx, hy); gr.addColorStop(0, 'rgba(255, 245, 220, 0)'); gr.addColorStop(1, `rgba(255, 248, 225, ${.9 * a})`);
      cx.strokeStyle = gr; cx.lineWidth = 2.5; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(hx, hy); cx.stroke();
      const hg = cx.createRadialGradient(hx, hy, 0, hx, hy, 7); hg.addColorStop(0, `rgba(255, 252, 235, ${a})`); hg.addColorStop(1, 'rgba(255, 252, 235, 0)');
      cx.fillStyle = hg; cx.beginPath(); cx.arc(hx, hy, 7, 0, 6.3); cx.fill();
      requestAnimationFrame(frame);
    })(t0);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !document.documentElement.classList.contains('day')) setTimeout(shoot, 250); }), { threshold: 1, rootMargin: '0px 0px -15% 0px' }).observe(row);
  let skyQ = 0; addEventListener('scroll', () => { if (!skyQ) skyQ = requestAnimationFrame(() => { skyQ = 0; sky(); }); }, { passive: true }); addEventListener('load', sky); sky();


  /* ---------- day and night: click the moon and the sun comes up (a hidden gem: no label, the cursor stays small).
     The room's picture and every cutout swap to the day versions, and the rest of the site follows. Kept for this visit ---------- */
  (() => { const mb = $('#moon-hit'); if (!mb) return;
    const html = document.documentElement, bg = $('.scene > img.bg');
    // night versions come from the markup (data-src); the inline script in index.html already loaded the right set once
    const nightBg = { src: bg.dataset.src, srcset: bg.dataset.srcset };
    const dayBg = { src: nightBg.src.replace('Portfolio_4k-2_transparent', 'Portfolio_day_transparent'), srcset: nightBg.srcset.replace(/Portfolio_4k-2_transparent/g, 'Portfolio_day_transparent') };
    const imgs = $$('img[data-src]', scene).filter(i => i !== bg);
    imgs.forEach(i => { i.dataset.night = window.roomSrc(i.dataset.src, false); i.dataset.day = window.roomSrc(i.dataset.src, true); });   // same size choice as the first load
    const apply = on => {
      const b = on ? dayBg : nightBg; if (bg.getAttribute('srcset') !== b.srcset) { bg.setAttribute('srcset', b.srcset); bg.setAttribute('src', b.src); }
      imgs.forEach(i => { const v = on ? i.dataset.day : i.dataset.night; if (i.getAttribute('src') !== v) i.setAttribute('src', v); });
      mb.setAttribute('aria-pressed', on);
    };
    if (html.classList.contains('day')) apply(true);
    // Fetch and decode every picture of the other version BEFORE swapping, then swap them all in the same frame.
    // (Swapping first let each picture pop in on its own as it arrived: on a phone that showed a patchwork of day and night.)
    const ready = src => new Promise(res => { const i = new Image(); i.decoding = 'async';
      if (src.srcset) { i.sizes = bg.getAttribute('sizes'); i.srcset = src.srcset; } i.src = src.src || src;
      (i.decode ? i.decode() : new Promise((ok, no) => { i.onload = ok; i.onerror = no; })).then(res, res); });
    const extras = on => (on ? ['anim/day/haand.webp', 'anim/day/arm.webp', 'anim/day/arm_patch.webp'] : [$('#hand').dataset.src, 'anim/arm.webp', 'anim/arm_patch.webp']);   // drawn by room.js
    let busy = false;
    mb.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if (busy) return; busy = true;
      const on = !html.classList.contains('day'), t0 = performance.now();
      scene.classList.add('daynight');   // a short soft fade over the room while the other pictures load
      const all = [ready(on ? dayBg : nightBg), ...imgs.map(i => ready(on ? i.dataset.day : i.dataset.night)), ...extras(on).map(ready)];
      Promise.race([Promise.all(all), new Promise(r => setTimeout(r, 6000))]).then(() => {
        setTimeout(() => { html.classList.toggle('day', on); apply(on);
          try { sessionStorage.setItem('room-day', on ? '1' : ''); } catch (er) {}
          document.dispatchEvent(new CustomEvent('roomday', { detail: on }));
          setTimeout(() => { scene.classList.remove('daynight'); busy = false; }, 60); }, Math.max(0, 280 - (performance.now() - t0))); }); }); })();
})();
