/* Freyja's portfolio — builds each subpage from data.js. One small surprise per page (marked SURPRISE). */
(() => {
  const S = window.SITE, P = S.person, { $, $$, esc, ph, imgOf, fakeVideo, lightbox, cameFrom, goBackTo, backLink, projectById, jobById, projectCard, param, kindLabel, reduce, rng, hash } = window.UI;
  const app = $('#app'), page = document.body.dataset.page;
  const set = html => { app.innerHTML = html; };
  const back = backLink();   // to wherever you came from (or the room)
  const crumbs = list => `<nav class="breadcrumbs" aria-label="Breadcrumb">${list.map((c, i) => i < list.length - 1
    ? `<a href="${c[1]}">${esc(c[0])}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(c[0])}</span>`).join('')}</nav>`;
  const head = (eyebrow, title, lead, extra = '') => `<header class="page-head wrap">${extra}<div class="eyebrow">${esc(eyebrow)}</div>
    <h1>${title}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</header>`;
  const years = j => `${esc(j.start)}${j.end && j.end !== j.start ? '–' + esc(j.end) : ''}`;
  const tiles = (list, kind, opts = {}) => list.map((w, i) => `<button class="tile" data-i="${i}">
      <div class="frame"><img src="${imgOf(w, kind, w.ratio)}" alt="${esc(w.title)}" loading="lazy" style="aspect-ratio:${w.ratio || 1}">${w.video ? fakeVideo(w.title) : ''}${w.process ? '<span class="has-process">Process</span>' : ''}</div>
      <div class="cap"><b>${esc(w.title)}</b>${opts.cap ? ' · ' + esc(opts.cap(w)) : ''}</div></button>`).join('');
  const bindLightbox = (root, list, kind, cap) => $$('.tile', root).forEach(t => t.addEventListener('click', () =>
    lightbox(list.map(w => ({ src: imgOf(w, kind, w.ratio), title: w.title, caption: cap ? cap(w) : '', video: w.video, videoSrc: w.videoFile, steps: w.process })), +t.dataset.i)));

  // at the bottom of each art page: the other kinds of art, and the way back to all of it
  const artExits = cur => `<p class="chips art-exits"><a class="chip" href="art.html">← All art</a>${[['paintings', 'paintings.html', 'Paintings'], ['digital', 'digital.html', 'Digital art']]
    .filter(x => x[0] !== cur).map(x => `<a class="chip" href="${x[1]}">${x[2]} →</a>`).join('')}</p>`;
  const R = {
    /* ---------- red binder: projects overview ---------- */
    projects() {
      document.title = 'Projects — ' + P.short;
      const f0 = param('filter') || 'all';
      set(`${head('The red binder', 'Projects', 'Interaction design, graphic design, research and games — from an AI writing tool and a co-op game to a bakery\'s identity, café posters and a wildlife network\'s logo. Pick a tab to filter.', back)}
        <div class="wrap"><div class="binder">
          <div class="rings" aria-hidden="true"></div>
          <div class="stack" role="toolbar" aria-label="Filter projects">
            ${S.filters.map((f, i) => `<div class="divider" data-i="${i}" style="--c: ${f.color}; --t: ${f.text || 'var(--ink)'}; --tab-x: ${i}">
              <button class="tab" data-f="${f.id}" aria-pressed="${f.id === f0}"><span class="l">${esc(f.label)}</span><span class="s" aria-hidden="true">${esc(f.short || f.label)}</span></button></div>`).join('')}
            <div class="sheet-content"><div class="grid" id="plist"></div></div>
          </div>
        </div></div>`);
      const sorted = S.projects.filter(x => x.featured).sort((a, b) => a.order - b.order);   // the real projects only; small extras live on their own pages (clothing)
      $('#plist').innerHTML = sorted.map(p => projectCard(p)).join('') + '<p class="empty" hidden><img class="me-sleepy" src="img/me/sleepy.webp" alt="" width="88" height="75">Nothing here yet.</p>';
      const cards = $$('#plist .card');
      const draw = f => { let shown = 0; sorted.forEach((p, i) => { const on = f === 'all' || p.kind === f || p.tags.includes(f); cards[i].hidden = !on; shown += on; });
        $('#plist .empty').hidden = shown > 0; };
      const n = S.filters.length, stack = $('.stack');
      // bring the chosen divider to the front; the others stay in binder order behind it, each peeking out a little higher
      const order = f => { const a = S.filters.findIndex(x => x.id === f);
        $$('.divider').forEach(d => { const i = +d.dataset.i, depth = (i - a + n) % n;
          d.style.setProperty('--depth', depth); d.style.zIndex = n - depth; d.classList.toggle('front', depth === 0); });
        stack.style.setProperty('--front', S.filters[a].color); };
      $$('.stack .tab').forEach(b => b.addEventListener('click', () => {
        $$('.stack .tab').forEach(x => x.setAttribute('aria-pressed', x === b)); order(b.dataset.f); draw(b.dataset.f);
        history.replaceState(null, '', b.dataset.f === 'all' ? 'projects.html' : '?filter=' + b.dataset.f); }));
      order(S.filters.some(x => x.id === f0) ? f0 : 'all');
      draw(f0);
    },

    /* ---------- one project (case study) ---------- */
    project(meta) {
      // meta: a page that borrows the case-study layout without being one of the projects (Behind the portfolio)
      const list = S.projects, p = meta || projectById(param('id')) || list[0]; document.title = p.title + ' — ' + P.short;
      const ordered = [...list.filter(x => x.featured).sort((a, b) => a.order - b.order), ...(p.featured ? [] : [p])];
      const i = Math.max(0, ordered.indexOf(p)), prev = ordered[(i - 1 + ordered.length) % ordered.length], next = ordered[(i + 1) % ordered.length];
      const parent = p.parentJob && jobById(p.parentJob);
      const kind = (p.tags || []).includes('interaction') ? 'ui' : 'art';
      const doors = meta ? [] : [p.tags.includes('games') && ['the arcade', 'games.html'], p.tags.includes('clothing') && ['the clothes rack', 'clothing.html']].filter(Boolean);
      // paragraphs; lines starting with "- " are grouped into a list
      const paras = arr => { let out = '', li = [];
        const flush = () => { if (li.length) { out += `<ul class="cs-list">${li.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; li = []; } };
        (arr || []).forEach(t => { if (t.startsWith('- ')) li.push(t.slice(2)); else { flush(); out += `<p>${esc(t)}</p>`; } }); flush(); return out; };
      // an image slot: the real image when given, otherwise a quiet placeholder that says what belongs there
      // an image slot: a real picture ({src, cap, w, h}) or a quiet placeholder that says what belongs there
      const slot = (seed, label, ratio = 16 / 9, video) => {
        if (label && typeof label === 'object' && label.todo) return `<figure class="slot todo"><div class="slot-img" style="aspect-ratio:${label.ratio || ratio}"><img class="me-sleepy" src="img/me/sleepy.webp" alt="" loading="lazy"><span>To come</span><p>${esc(label.todo)}</p></div></figure>`;
        if (label && typeof label === 'object') {
          // a short muted clip that loops quietly, like a gif
          if (label.video) return `<figure class="slot real clip"><div class="slot-img" style="aspect-ratio:${label.w / label.h}"><video poster="${label.poster || ''}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(label.cap || 'video')}"><source src="${label.video.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${label.video}" type="video/mp4"></video></div>
            ${label.cap ? `<figcaption>${esc(label.cap)}</figcaption>` : ''}</figure>`;
          const r = label.tile ? 1 : label.natural || label.cut ? label.w / label.h : ratio;
          return `<figure class="slot real${label.cut ? ' cutout' : ''}${label.tile ? ' tile' : ''}${label.fill ? ' fill' : ''}${label.natural ? ' nat' : ''}${label.show === 'whole' ? ' whole' : ''}${label.small ? ' small' : ''}"><button class="slot-img" type="button" style="aspect-ratio:${r}" data-src="${label.src}" data-cap="${esc(label.cap || '')}" aria-label="Enlarge: ${esc(label.cap || 'image')}">
            <img src="${label.src}" alt="${esc(label.alt || label.cap || '')}" loading="lazy" width="${label.w}" height="${label.h}"${label.pos ? ` style="object-position:${label.pos}"` : ''}></button>
            ${label.cap ? `<figcaption>${esc(label.cap)}</figcaption>` : ''}</figure>`;
        }
        return `<figure class="slot"><div class="slot-img" style="aspect-ratio:${ratio}"><img src="${ph(p.id + seed, kind, ratio)}" alt="" loading="lazy">${video ? fakeVideo(p.id + seed) : ''}</div>
        ${label ? `<figcaption><span>Image to come</span>${esc(label)}</figcaption>` : ''}</figure>`; };
      const section = (s, n) => `<section class="cs-sec${s.visual && !s.board && !s.compare && !s.messages ? ' has-visual' : ''}${n % 2 ? ' flip' : ''}" ${s.id ? `id="${s.id}"` : ''}><header><span class="cs-n">${String(n + 1).padStart(2, '0')}</span><h3>${esc(s.title)}</h3></header>
        <div class="cs-body">${paras(s.text)}${s.note ? `<aside class="cs-note"><b>${esc(s.note.label)}</b>${esc(s.note.text)}</aside>` : ''}</div>
        ${s.quote ? `<blockquote class="cs-quote">${esc(s.quote)}</blockquote>` : ''}

        ${s.messages ? `<div class="cs-msgs">${s.messages.map((m, k) => `<div class="cs-msg"><small>${esc(m.label || ['No emoji', 'One emoji', 'Two identical', 'Two different'][k] || '')}</small><span>${esc(m.text || m)}</span></div>`).join('')}</div>` : ''}
        ${s.board ? `<div class="cs-board" style="${cols(s.board)}">${s.board.map((b, k) => slot('b' + n + k, b, 4 / 3, k === s.board.length - 1 && p.video)).join('')}</div>` : ''}
        ${s.compare ? `<div class="cs-compare">${s.compare.map((b, k) => slot('c' + n + k, b, 4 / 3)).join('<span class="cs-arrow" aria-hidden="true">→</span>')}</div>` : ''}
        ${s.visual ? slot('v' + n, s.visual, 16 / 9, s.video) : ''}
        ${s.textAfter ? `<div class="cs-body cs-after">${paras(s.textAfter)}</div>` : ''}
        ${s.testimonial ? testi(s.testimonial) : ''}
        ${s.board2 ? (s.board2Pairs   // pictures that belong together two by two: one pair per row, portrait frames
          ? `<div class="cs-board pairs" style="--cols:2">${s.board2.map((b, k) => slot('d' + n + k, b, 3 / 4)).join('')}</div>`
          : `<div class="cs-board" style="${cols(s.board2)}">${s.board2.map((b, k) => slot('d' + n + k, b, 4 / 3)).join('')}</div>`) : ''}
        ${s.textEnd ? `<div class="cs-body cs-after">${paras(s.textEnd)}</div>` : ''}
        ${s.board3 ? `${s.board3Label ? `<p class="cs-mini">${esc(s.board3Label)}</p>` : ''}<div class="cs-masonry">${s.board3.map((b, k) => slot('m' + n + k, b, 4 / 3)).join('')}</div>` : ''}</section>`;
      // even rows: 4 pictures side by side, 6 as two rows of 3
      function cols(a) { const n = a.length; return n === 4 ? '--cols:4' : n === 6 ? '--cols:3' : n === 2 ? '--cols:2' : n === 5 ? '--cols:6' : n === 3 ? '--cols:3' : ''; }   // 5 = three on top, two below
      // a quote from a client: chat bubble for a message, editorial quote for a recommendation
      function testi(t) { return `<figure class="cs-testimonial${t.style === 'letter' ? ' letter' : ''}"><blockquote><p>${esc(t.text)}</p></blockquote><figcaption>— ${esc(t.by)}</figcaption></figure>`; }
      const r = p.result;
      // each case study gets its own picture rhythm, so they don't all read the same
      const L = p.layout || ({ bewrite: 'split', eggventures: 'bleed', trekanten: 'collage', rotatris: 'split', breadbykaerup: 'collage', emojis: 'classic' })[p.id] || 'classic';
      const from = cameFrom(), useFrom = from && from.href && !/^project\.html/.test(from.href) && from.href !== location.pathname.split('/').pop() + location.search;
      const backTo = useFrom ? [from.href, from.label.charAt(0).toUpperCase() + from.label.slice(1)] : meta ? ['index.html', 'The room'] : parent ? ['job.html?id=' + parent.id, parent.place] : ['projects.html', 'Projects'];
      const backBtn = `<a class="cs-back" href="${backTo[0]}"${useFrom ? ' data-back' : ''}${meta || /^index\.html/.test(backTo[0]) ? ' data-room' : ''} aria-label="Back to ${esc(backTo[1])}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>${esc(backTo[1])}</span></a>`;
      const headText = `<div class="eyebrow">${esc(p.type)}${p.year ? ' · ' + p.year : ''}</div><h1>${esc(p.title)}</h1><p class="cs-tagline">${esc(p.tagline || p.summary)}</p>`;
      const hero = L === 'split' ? '' : L === 'bleed' ? `<div class="cs-hero-bleed">${slot('hero', p.heroVisual, 21 / 9, p.video)}</div>`
        : L === 'collage' ? `<div class="cs-hero-collage">${slot('hero', p.heroVisual, 4 / 3, p.video)}<div>${slot('hero2', (p.heroExtra || [])[0] || '', 4 / 3)}${slot('hero3', (p.heroExtra || [])[1] || '', 4 / 3)}</div></div>`
        : slot('hero', p.heroVisual, 2, p.video);
      set(`<article class="case layout-${L}">
        <header class="page-head wrap">${backBtn}
          ${L === 'split' ? `<div class="cs-head-split"><div>${headText}</div>${slot('hero', p.heroVisual, 4 / 3, p.video)}</div>` : headText}</header>
        ${L === 'bleed' ? hero : ''}
        <div class="wrap">${L === 'bleed' ? '' : hero}
          <dl class="overview">${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${p.inShort ? `<section class="cs-short" aria-label="In short"><div class="eyebrow">In short</div><ul>${p.inShort.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('')}</ul></section>`
            : p.contribution ? `<div class="cs-contrib"><div class="eyebrow">My contribution</div><p>${esc(p.contribution)}</p></div>` : ''}
          ${parent ? `<p style="margin-top:22px"><a class="note-card link" href="job.html?id=${parent.id}"><span>Part of my work as <b>${esc(parent.role.toLowerCase())}</b> at <b>${esc(parent.place)}</b></span><span class="arrow">→</span></a></p>` : ''}
          <section class="cs-block"><div class="eyebrow">${esc(p.case.label || 'The case')}</div><h2>${esc(p.case.heading)}</h2><div class="cs-lead">${p.case.me ? `<img class="me-figure" src="${p.case.me}" alt="" width="252" height="320">` : ''}${paras(p.case.text)}</div>${p.case.visual ? `<div class="cs-case-visual">${slot('case', p.case.visual, 4 / 3)}</div>` : ''}</section>
          ${p.sections.length ? `<section class="cs-block"><div class="eyebrow">Process</div>${p.sections.map(section).join('')}</section>` : ''}
          ${r ? `<section class="cs-block cs-result"><div class="eyebrow">${esc(r.label || (p.takeawayLabel === 'Reflection' ? 'The outcome' : 'The result'))}</div><h2>${esc(r.heading)}</h2>
            <div class="cs-result-grid"><div class="cs-lead">${paras(r.text)}</div>${r.stat ? `<div class="cs-stat"><b>${esc(r.stat[0])}</b><span>${esc(r.stat[1])}</span></div>` : ''}</div>
            ${r.visual ? slot('result', r.visual, 16 / 9) : ''}
            ${r.feature ? `<div class="cs-feature">${slot('rf', r.feature[0], 9 / 16)}<div class="cs-feature-side">${r.feature.slice(1).map((b, k) => slot('rf' + k, b, 4 / 3)).join('')}</div></div>` : ''}
            ${r.board ? `<div class="cs-board${r.boardDocs ? ' docs' : ''}" style="margin-top:28px;${cols(r.board)}">${r.board.map((b, k) => slot('r' + k, b, 4 / 3)).join('')}</div>` : ''}
            ${r.board2 ? `${r.board2Label ? `<p class="cs-mini" style="margin-top:36px">${esc(r.board2Label)}</p>` : ''}<div class="cs-board" style="margin-top:12px;--cols:${r.board2.length}">${r.board2.map((b, k) => slot('rr' + k, b, 3 / 4)).join('')}</div>` : ''}
            ${r.textAfter ? `<div class="cs-lead cs-after">${paras(r.textAfter)}</div>` : ''}
            ${r.testimonial ? testi(r.testimonial) : ''}
            ${r.links ? `<p class="chips" style="margin-top:22px">${r.links.map(([t, u]) => `<a class="chip" href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</p>` : ''}</section>` : ''}
          ${p.stance ? `<section class="cs-block cs-stance"><div class="eyebrow">${esc(p.stance.label)}</div><h2>${esc(p.stance.heading)}</h2><div class="cs-stance-body">${paras(p.stance.text)}</div></section>` : ''}
          ${p.closing ? `<section class="cs-closing" aria-label="${esc(p.closing.line)}"><ol class="flow">${p.closing.steps.map((t, k) => `<li style="--k:${k}">${esc(t)}</li>`).join('')}</ol><p>${esc(p.closing.line)}</p></section>` : ''}
          ${p.takeaway && p.takeaway.length ? `<section class="cs-take"><div class="eyebrow">${esc(p.takeawayLabel || 'What I took from it')}</div>${p.takeaway.map(t => `<p>${esc(t)}</p>`).join('')}</section>` : ''}
          ${doors.length ? `<p class="chips" style="margin-top:28px">${doors.map(d => `<a class="chip" href="${d[1]}">Also found by ${d[0]} →</a>`).join('')}</p>` : ''}
          ${meta ? `<p class="chips cs-exits"><a class="chip" href="index.html" data-room>← Back to the room</a><a class="chip" href="projects.html">See the projects →</a><a class="chip" href="about.html">About me →</a></p>` : `<nav class="pn" aria-label="More projects"><a href="project.html?id=${prev.id}"><small>← Previous</small><b>${esc(prev.title)}</b></a>
            <a class="next" href="project.html?id=${next.id}"><span class="walker" aria-hidden="true"></span><small>Next →</small><b>${esc(next.title)}</b></a></nav>`}</div></article>`);
      // real pictures open large; arrows step through every picture on the page
      // clips play only while on screen, and never on their own for people who prefer less motion
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      $$('.slot.clip video').forEach(v => {
        v.muted = true;
        if (still) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; return; }
        new IntersectionObserver(([e]) => { if (e.isIntersecting) { const pr = v.play(); pr && pr.catch(() => { v.controls = true; }); } else v.pause(); }, { threshold: .25 }).observe(v);
      });
      const shots = $$('.slot.real:not(.clip) .slot-img');
      shots.forEach((b, k) => b.addEventListener('click', () => lightbox(shots.map(x => ({ src: x.dataset.src, title: x.dataset.cap, caption: '' })), k)));
      if (location.hash) { const t = document.querySelector(location.hash); t && setTimeout(() => t.scrollIntoView(), 100); }
    },

    /* ---------- green binder: study & work ---------- */
    experience() {
      // a degree's real timeline: study, a year at work, maternity leaves. Hover or tab onto a part to read it
      const mon = s => { const [y, m] = s.split('-').map(Number); return y * 12 + m - 1; };
      const journey = J => { const a = mon(J.from), z = mon(J.to) + 1, pc = v => ((v - a) / (z - a) * 100).toFixed(2) + '%';
        const years = []; for (let y = Math.ceil(a / 12); y * 12 < z; y++) years.push(y);
        return `<figure class="journey"><figcaption>${esc(J.note)}</figcaption><div class="journey-bar">${J.parts.map(s => {
            const tag = s.href ? 'a' : 'span', st = `left:${pc(mon(s.from))};width:${((mon(s.to) + 1 - mon(s.from)) / (z - a) * 100).toFixed(2)}%`;
            return `<${tag} class="jp ${s.kind}" style="${st}" ${s.href ? `href="${s.href}"` : 'tabindex="0"'} aria-label="${esc(s.label)}"><span class="jp-tip">${esc(s.label)}</span>${s.kind === 'mum' ? '<i aria-hidden="true">♥</i>' : ''}</${tag}>`; }).join('')}</div>
          <div class="journey-years" aria-hidden="true">${years.map(y => `<span style="left:${pc(y * 12)}">${y}</span>`).join('')}</div>
          <div class="journey-key" aria-hidden="true"><span class="study">Studying</span><span class="work">Work leave</span><span class="mum">Maternity leave</span></div></figure>`; };
      document.title = 'Study & work — ' + P.short; document.documentElement.style.setProperty('--accent', 'var(--green)');
      set(`${head('The green binder', 'Study &amp; work', 'Where I have studied, worked and taught — newest first.', back)}
        <div class="wrap"><ol class="timeline">${S.experience.map(j => `<li class="${j.kind === 'education' ? 'edu' : ''} reveal">
          <div class="when">${years(j)}</div><div><h3>${esc(j.role)}<span class="kind-badge">${j.kind === 'education' ? 'Study' : 'Work'}</span></h3>
          <div class="place">${esc(j.place)}</div><p>${esc(j.summary)}</p>${j.journey ? journey(j.journey) : ''}
          ${(j.projects || []).length ? `<p class="chips">${j.projects.map(id => projectById(id)).filter(Boolean).map(p => `<a class="chip" href="project.html?id=${p.id}">${esc(p.title)}</a>`).join('')}</p>` : ''}
          ${j.page ? `<a href="job.html?id=${j.id}" style="font-weight:800">Read more →</a>` : ''}</div></li>`).join('')}</ol>
          <p style="margin-top:20px"><a class="btn" href="cv.html">See the full CV</a></p></div>`);
      // SURPRISE: the dots fill in as you scroll past them
      const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { rootMargin: '0px 0px -30% 0px' });
      $$('.timeline > li').forEach(li => io.observe(li));
    },

    job() {
      const j = jobById(param('id')) || S.experience.find(x => x.page); document.title = j.place + ' — ' + P.short;
      document.documentElement.style.setProperty('--accent', 'var(--green)');
      const words = ((S.about || {}).words || []).filter(w => (w.role || '').split(' · ').pop() === j.place);   // recommendations from people I worked with there
      const subs = S.projects.filter(p => p.parentJob === j.id).concat((j.projects || []).map(projectById).filter(p => p && p.parentJob !== j.id));
      set(`<header class="page-head wrap">${crumbs([['Study & work', 'experience.html'], [j.place]])}<div class="eyebrow">${years(j)}</div>
          <h1>${esc(j.role)}</h1><p class="lead">${esc(j.place)} — ${esc(j.summary)}</p></header>
        <div class="wrap">${j.photos ? `<div class="media-row job-photos">${j.photos.map(src => `<button type="button" class="ph"><img src="${src}" alt="" loading="lazy"></button>`).join('')}</div>`
          : `<div class="media-row">${[1, 2, 3].map(k => `<div class="ph"><img src="${ph(j.id + k, k === 2 ? 'photo' : 'art', 4 / 3)}" alt="" loading="lazy"></div>`).join('')}</div>`}
          ${j.made ? `<section class="p-section"><div><h2>Made here</h2></div><div class="job-made">${j.made.map(m => `<a class="job-made-item" href="${m.href}"><img src="${m.img}" alt="" loading="lazy"><span><small>${esc(m.meta)}</small><b>${esc(m.title)}</b><span>${esc(m.text)}</span><em>See it in Digital art →</em></span></a>`).join('')}</div></section>` : ''}
          ${words.length ? `<section class="p-section"><div><h2>In their words</h2></div><div class="words job-words">${words.map(w => `<figure><blockquote><p>“${esc(w.text)}”</p></blockquote>
            <figcaption><b>${esc(w.name)}</b><span>${esc(w.role)}</span>${w.translated ? '<span>Translated from Danish</span>' : ''}
            ${w.pdf ? `<a href="${w.pdf}" target="_blank" rel="noopener">${esc(w.pdfLabel || 'Full recommendation')} <small>(PDF, in Danish)</small> ↗</a>` : ''}
            ${w.original ? `<details><summary>Original wording</summary><p lang="da">“${esc(w.original)}”</p></details>` : ''}</figcaption></figure>`).join('')}</div></section>` : ''}
          ${j.bullets ? `<section class="p-section"><div><h2>What I did</h2></div><div><ul>${j.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div></section>` : ''}
          ${subs.length ? `<section class="p-section"><div><h2>Projects from here</h2></div><div class="grid">${subs.map(p => projectCard(p)).join('')}</div></section>` : ''}
          <p>${cameFrom() && !/^experience\.html/.test(cameFrom().href) ? backLink('btn ghost') + ' ' : ''}<a class="btn ghost" href="experience.html">${cameFrom() && !/^experience\.html/.test(cameFrom().href) ? 'All study &amp; work' : '← All study &amp; work'}</a></p></div>`);
      if (j.photos) $$('.job-photos button', app).forEach((b, i) => b.addEventListener('click', () => lightbox(j.photos.map(src => ({ src, title: j.place, caption: '' })), i)));
    },

    /* ---------- art: the way into everything made by hand ---------- */
    art() {
      document.title = 'Art — ' + P.short; document.body.classList.add('gallery'); document.documentElement.style.setProperty('--accent', 'var(--orange)');
      const A = S.artIndex, n = { paintings: S.art.works.length, digital: S.digital.works.length + Object.keys(S.digital.posters || {}).length };
      set(`${head(A.eyebrow, 'Art', A.intro, back)}
        <div class="wrap"><div class="art-doors">${A.doors.map(d => `<a class="door door-${d.id}" href="${d.href}">
          <div class="door-media" style="${d.bg ? '--door-bg:' + d.bg : ''}">${d.clip
            ? `<video muted loop playsinline preload="none" poster="${d.clip.replace(/\.mp4$/, '.webp')}"><source src="${d.clip.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${d.clip}" type="video/mp4"></video>`
            : `<img src="${d.img}" alt="" loading="lazy">`}</div>
          <div class="door-text"><small>${n[d.id] ? n[d.id] + ' ' + d.unit : esc(d.unit)}</small><h2>${esc(d.title)}</h2><p>${esc(d.text)}</p><span class="door-go" aria-hidden="true">→</span></div></a>`).join('')}</div>
          ${A.lettering ? `<section class="block lettering"><h2>${esc(A.lettering.heading)}</h2><p class="lead">${esc(A.lettering.text)}</p>
            <div class="letter-row">${A.lettering.items.map((it, k) => `<figure><button type="button" class="letter-open" data-k="${k}"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"></button><figcaption>${esc(it.cap)}</figcaption></figure>`).join('')}</div></section>` : ''}
          ${A.also && A.also.length ? `<p class="art-also">Also: ${A.also.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join('<span aria-hidden="true"> · </span>')}</p>` : ''}</div>`);
      if (!reduce && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { const pr = v.play(); pr && pr.then(() => { if (!v.dataset.s) { v.dataset.s = 1; v.currentTime = 12; } }).catch(() => {}); } else v.pause(); }), { threshold: .3 });
        $$('.door video', app).forEach(v => { v.muted = true; io.observe(v); }); }
      if (A.lettering) { const L = A.lettering.items.map(it => ({ src: it.src, title: it.cap, caption: '' }));
        $$('.letter-open', app).forEach(b => b.addEventListener('click', () => lightbox(L, +b.dataset.k))); }
    },

    /* ---------- canvas: the paintings ---------- */
    paintings() {
      document.title = 'Paintings — ' + P.short; document.body.classList.add('gallery'); document.documentElement.style.setProperty('--accent', 'var(--orange)');
      const works = S.art.works;
      // every piece on the wall points back to a painting and to the moment in its process
      const SIZE = { big: [2, 5], tall: [1, 4], p: [1, 3], s: [1, 2], l: [2, 3] };
      const items = (S.art.wall || []).map(([title, file, size = 'p', col, row]) => { const w = works.find(x => x.title === title); if (!w) return null;
        const k = w.process.findIndex(s => s[0].split('/').pop().split('?')[0].replace(/\.(webp|mp4)$/, '') === file);
        return k < 0 ? null : { w, k, src: w.process[k][0], label: w.process[k][1], size, span: SIZE[size] || SIZE.p, col, row }; }).filter(Boolean)
        .sort((a, b) => (a.row || 0) - (b.row || 0) || (a.col || 0) - (b.col || 0));   // reading order, which is also the order on phones
      const piece = (it, i) => { const clip = /\.mp4$/.test(it.src), last = it.k === it.w.process.length - 1;
        const what = clip ? 'Clip' : last ? (it.w.status || 'Finished') : /^Detail|close up/i.test(it.label) ? 'Detail' : 'Process';
        return `<button type="button" class="piece${clip ? ' clip' : ''} is-${it.size}" data-i="${i}" aria-label="${esc(it.w.title + ', ' + it.label)}"
          style="--w:${it.span[0]};--h:${it.span[1]}${it.col ? `;--c:${it.col};--r:${it.row}` : ''}">
          ${clip ? `<video muted loop playsinline preload="none" poster="${it.src.replace(/\.mp4$/, '.webp')}"><source src="${it.src.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${it.src}" type="video/mp4"></video>`
                 : `<img src="${it.src}" alt="" loading="lazy">`}
          <span class="piece-cap"><b>${esc(it.w.title)}</b><small>${esc(what)}${it.w.year ? ' · ' + it.w.year : ''}</small></span></button>`; };
      set(`${head('The canvas', 'Paintings', S.art.intro, back)}
        <div class="wrap"><div class="art-grid-box"><div class="art-grid">${items.map(piece).join('')}</div></div>
          <section class="p-section art-index"><div><h2>The paintings</h2></div><ol class="art-list">${works.map((w, i) => `<li><button type="button" data-w="${i}"><span>${esc(w.title)}</span><small>${[w.year, w.status].filter(Boolean).join(' · ')}</small></button></li>`).join('')}</ol></section>
          ${artExits('paintings')}</div>`);
      // open the painting in the big view, at the moment that was clicked
      const lbList = works.map(w => ({ src: w.img, title: w.title, caption: ' ' + [w.year, w.status, w.medium, w.size].filter(Boolean).join(' · '), steps: w.process }));
      const open = (wi, k) => { lightbox(lbList, wi); if (k != null) requestAnimationFrame(() => { const s = document.querySelector('.lb-steps-row button[data-k="' + k + '"]'); s && s.click(); }); };
      $$('.piece', app).forEach(b => b.addEventListener('click', () => { const it = items[+b.dataset.i]; open(works.indexOf(it.w), it.k); }));
      $$('.art-list button', app).forEach(b => b.addEventListener('click', () => open(+b.dataset.w)));
      // phones: two columns, no stretching. Single-column pieces go in pairs of the same height (the two clips pair up),
      // and a wide piece only comes in when the row above is level
      const packPhone = () => { const g = $('.art-grid', app); if (!g) return; const ps = [...g.querySelectorAll('.piece')];
        if (!matchMedia('(max-width: 700px)').matches) { ps.forEach(e => { e.style.gridColumn = e.style.gridRow = ''; e.hidden = false; }); return; }
        let row = 1, single = null, clip = null; const wide = [];
        const place = (e, col, w, h) => { e.hidden = false; e.style.gridColumn = `${col} / span ${w}`; e.style.gridRow = `${row} / span ${h}`; };
        const flushWide = () => { while (wide.length) { const e = wide.shift(), h = +e.style.getPropertyValue('--h'); place(e, 1, 2, h); row += h; } };
        ps.forEach(e => {
          if (+e.style.getPropertyValue('--w') === 2) { wide.push(e); if (!single && !clip) flushWide(); return; }
          if (e.classList.contains('clip')) { if (clip) { place(clip, 1, 1, 4); place(e, 2, 1, 4); row += 4; clip = null; if (!single) flushWide(); } else clip = e; return; }
          if (single) { place(single, 1, 1, 3); place(e, 2, 1, 3); row += 3; single = null; if (!clip) flushWide(); } else single = e;
        });
        if (single) single.hidden = true;   // an odd one out at the very end is left out on phones rather than leaving a hole
        if (clip) { place(clip, 1, 2, 4); row += 4; }
        flushWide(); };
      packPhone(); addEventListener('resize', packPhone);
      // clips play only while they are on screen
      if (!reduce && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { const pr = v.play(); pr && pr.catch(() => {}); } else v.pause(); }), { threshold: .3 });
        $$('.piece video', app).forEach(v => { v.muted = true; io.observe(v); }); }
    },

    /* ---------- poster: digital art ---------- */
    digital() {
      document.title = 'Digital art — ' + P.short; const daylight = document.documentElement.classList.contains('day'); document.body.classList.add(daylight ? 'daysky' : 'dark');
      set(`<div class="stars" aria-hidden="true"></div><canvas class="star-canvas" aria-hidden="true"></canvas>
        ${head('The poster', 'Digital art', S.digital.intro, back)}
        <div class="wrap"><div class="art-grid-box"><div class="line-grid">${(S.digital.grid || S.digital.works.map((w, i) => [i, 1, 4])).map(([what, w, h, c, r]) => {
          const pos = `--w:${w};--h:${h}${c ? `;--c:${c};--r:${r}` : ''}`;
          if (typeof what === 'string' && what.startsWith('poster:')) { const id = what.slice(7), ps = (S.digital.posters || {})[id]; if (!ps) return '';
            const tag = ps.href ? 'a' : 'button', open = ps.href ? `a href="${ps.href}" data-cursor="See the project"` : 'button type="button"';
            return `<${open} class="piece poster-piece${ps.href ? ' is-link' : ''}${ps.fit === 'contain' ? ' fit-contain' : ''}${ps.imgs.length > 1 ? ' cycles' : ''}" data-poster="${id}" aria-label="${esc(ps.title + (ps.from ? ', from the ' + ps.from + ' project' : ''))}" style="${pos}">
              ${ps.imgs.map((src, k) => `<img src="${src}" alt="" loading="lazy"${k ? '' : ' class="on"'}>`).join('')}
              ${ps.imgs.length > 1 ? `<span class="cw-dots" aria-hidden="true">${ps.imgs.map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</span>` : ''}
              <span class="piece-cap"><b>${esc(ps.title)}</b><small>${ps.from ? esc(ps.from) + ' · See the project →' : ps.imgs.length > 1 ? ps.imgs.length + ' colourways' : 'Poster'}</small></span></${tag}>`; }
          if (typeof what === 'string') return `<div class="line-rest is-${what}" style="${pos}" aria-hidden="true">${what === 'note' ? `<p>${esc(S.digital.note || '')}</p>` : ''}</div>`;
          const wk = S.digital.works[what]; if (!wk) return '';
          return `<button type="button" class="piece line-piece" data-i="${what}" aria-label="${esc(wk.title)}" style="${pos}">
          <video muted playsinline preload="none" poster="${wk.clip.replace(/\.mp4$/, '.webp')}"><source src="${wk.clip.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${wk.clip}" type="video/mp4"></video>
          <span class="piece-cap"><b>${esc(wk.title)}</b><small>One line · ${wk.year}</small></span></button>`; }).join('')}</div></div>${artExits('digital')}</div>`);
      const lbList = S.digital.works.map(w => ({ src: w.clip.replace(/\.mp4$/, '.webp'), videoSrc: w.clip, title: w.title, caption: ` ${w.year} · ${w.medium}` }));
      $$('.line-piece', app).forEach(b => b.addEventListener('click', () => lightbox(lbList, +b.dataset.i)));
      // posters: the big view shows every colourway, starting with the one on screen
      $$('.poster-piece:not(.is-link)', app).forEach(b => b.addEventListener('click', () => { const ps = S.digital.posters[b.dataset.poster], n = ps.imgs.length;
        const k = Math.max(0, [...b.querySelectorAll('img')].findIndex(i => i.classList.contains('on')));
        lightbox(ps.imgs.map((src, j) => ({ src, title: ps.title, caption: ' ' + [ps.year, ps.medium, n > 1 ? `colourway ${j + 1} of ${n}` : ''].filter(Boolean).join(' · ') + (ps.story ? ' — ' + ps.story : '') })), k); }));
      // colourways change slowly, one tile at a time, only while on screen
      if (!reduce) { const cyc = $$('.poster-piece.cycles', app), seen = new Set();
        if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)), { threshold: .4 }); cyc.forEach(c => io.observe(c)); }
        let turn = 0;
        setInterval(() => { const vis = cyc.filter(c => seen.has(c)); if (!vis.length) return; const c = vis[turn++ % vis.length];
          if (c.matches(':hover')) return;
          const imgs = [...c.querySelectorAll('img')], dots = [...c.querySelectorAll('.cw-dots i')], k = imgs.findIndex(i => i.classList.contains('on')), nx = (k + 1) % imgs.length;
          imgs[k].classList.remove('on'); imgs[nx].classList.add('on'); dots.forEach((d, j) => d.classList.toggle('on', j === nx)); }, 2600); }
      // calm: at most two drawings draw themselves at a time. Each plays once and rests on the finished line,
      // then the next one on screen takes its turn. Hovering a drawing plays it straight away.
      if (!reduce && 'IntersectionObserver' in window) {
        const vids = $$('.line-piece video', app), seen = new Set(), playing = new Set(), last = new Map(), MAX = 2;
        const start = v => { v.currentTime = 0; const pr = v.play(); pr && pr.catch(() => {}); playing.add(v); };
        const stop = v => { v.pause(); playing.delete(v); };
        const next = () => { const free = [...seen].filter(v => !playing.has(v)).sort((a, b) => (last.get(a) || 0) - (last.get(b) || 0));
          while (playing.size < MAX && free.length) start(free.shift()); };
        vids.forEach(v => { v.muted = true;
          v.addEventListener('ended', () => { playing.delete(v); last.set(v, Date.now()); setTimeout(next, 1800); });
          v.closest('.line-piece').addEventListener('pointerenter', e => { if (e.pointerType === 'touch' || playing.has(v)) return;
            if (playing.size >= MAX) { const oldest = [...playing][0]; stop(oldest); last.set(oldest, Date.now()); } start(v); }); });
        const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) seen.add(e.target); else { seen.delete(e.target); if (playing.has(e.target)) stop(e.target); } }); next(); }, { threshold: .5 });
        vids.forEach(v => io.observe(v));
      }
      // SURPRISE: a shooting star now and then, like the one outside the window
      const cv = $('.star-canvas'), c = cv.getContext('2d'); if (reduce || daylight) return;
      const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
      let star = null, dirty = false;
      const go = t => { if (dirty) { c.clearRect(0, 0, cv.width, cv.height); dirty = false; }   // the canvas covers the whole window: only touch it while a star flies
        if (document.hidden) { requestAnimationFrame(go); return; }
        if (!star && Math.random() < .004) { star = { x: Math.random() * cv.width * .6 + cv.width * .3, y: Math.random() * cv.height * .3, t0: t }; window.gemFound && gemFound('stars'); }
        if (star) { const q = (t - star.t0) / 900; if (q > 1) star = null; else {
          const x = star.x - q * 380, y = star.y + q * 180, g = c.createLinearGradient(x, y, x + 120, y - 57);
          g.addColorStop(0, `rgba(255,248,225,${Math.sin(q * Math.PI)})`); g.addColorStop(1, 'rgba(255,248,225,0)');
          c.strokeStyle = g; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120, y - 57); c.stroke(); dirty = true; } }
        requestAnimationFrame(go); };
      requestAnimationFrame(go);
    },

    /* ---------- notebook: page-turning scrapbook ---------- */
    sketchbook() {
      document.title = 'Notebook — ' + P.short;
      const pages = S.sketchbook;
      const item = (it, pi) => {
        if (it.type === 'title') return `<p class="nb-title">${esc(it.text)}</p>`;
        if (it.type === 'note') return `<p class="nb-note">${esc(it.text)}</p>`;
        if (it.type === 'poem') return `<p class="nb-poem">${esc(it.text)}</p>`;
        if (it.type === 'drawing') return `<figure class="nb-drawing"><img src="${it.img || ph(it.seed || pi, 'sketch', 4 / 3)}" alt="${esc(it.label)}"><figcaption>${esc(it.label)}</figcaption></figure>`;
        if (it.type === 'polaroid') return `<figure class="polaroid"><img src="${it.img || ph(it.seed || pi, 'photo', 1)}" alt="${esc(it.label)}"><figcaption>${esc(it.label)}</figcaption></figure>`;
        return '';
      };
      // SURPRISE: a coffee ring on one page and a tiny doodle that draws itself in the margin of another
      const extra = pi => pi === 4 ? '<span class="coffee-ring" aria-hidden="true"></span>' : pi === 6
        ? `<svg class="doodle" viewBox="0 0 120 80" aria-hidden="true"><path d="M10 60 C20 20 40 20 46 50 S70 70 78 36 C82 20 100 18 110 34" fill="none" stroke="#c23a2b" stroke-width="3" stroke-linecap="round"/><circle cx="110" cy="34" r="4" fill="#c23a2b"/></svg>` : '';
      const pageHtml = (pi, side) => pi < 0 || pi >= pages.length ? `<div class="page ${side} blank"></div>`
        : `<div class="page ${side}" data-p="${pi}">${pages[pi].items.map(it => item(it, pi)).join('')}${extra(pi)}<span class="pno hand">${pi + 1}</span></div>`;
      set(`${head('The notebook', 'Drawings, poems &amp; half-ideas', 'A scrapbook of unfinished things. Turn the pages — click the corners, use the arrows or swipe.', back)}
        <div class="wrap"><p style="text-align:right"><button class="chip" id="nb-all" aria-pressed="false">View all pages</button></p>
          <div class="book-wrap"><div class="book" id="book"></div></div>
          <div class="book-ctrl"><button id="nb-prev" aria-label="Previous pages">←</button><span class="count" id="nb-count"></span><button id="nb-next" aria-label="Next pages">→</button></div>
          <div class="book-grid">${pages.map((_, pi) => pageHtml(pi, 'right')).join('')}</div></div>`);
      const book = $('#book'), mobile = matchMedia('(max-width: 760px)');
      let s = 0;   // index of the left page of the open spread (-1 = cover: only page 0 on the right)
      s = -1;
      const render = () => {
        if (mobile.matches) { book.innerHTML = pages.map((_, pi) => pageHtml(pi, 'right')).join(''); return; }
        book.innerHTML = pageHtml(s, 'left') + pageHtml(s + 1, 'right')
          + (s + 2 < pages.length ? '<button class="corner next" aria-label="Turn page"></button>' : '')
          + (s >= 0 ? '<button class="corner prev" aria-label="Turn back"></button>' : '');
        $('#nb-count').textContent = s < 0 ? 'cover' : `${s + 1}–${Math.min(s + 2, pages.length)}`;
        $('#nb-prev').disabled = s < 0; $('#nb-next').disabled = s + 2 >= pages.length;
        $('.corner.next', book)?.addEventListener('click', () => turn(1)); $('.corner.prev', book)?.addEventListener('click', () => turn(-1));
        if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { window.gemFound && gemFound('notebook'); io.disconnect(); } }), { threshold: .9 });
          $$('.coffee-ring, .doodle', book).forEach(x => io.observe(x)); }
      };
      let busy = false;
      const turn = d => {
        if (busy || (d > 0 && s + 2 >= pages.length) || (d < 0 && s < 0)) return;
        if (reduce) { s += 2 * d; render(); return; }
        busy = true; const leaf = document.createElement('div'); leaf.className = 'leaf' + (d < 0 ? ' back-turn' : '');
        leaf.innerHTML = d > 0 ? pageHtml(s + 1, 'front') + pageHtml(s + 2, 'back') : pageHtml(s, 'front') + pageHtml(s - 1, 'back');
        // under the leaf: the pages that will be revealed
        if (d > 0) $('.page.right', book).outerHTML = pageHtml(s + 3, 'right'); else $('.page.left', book).outerHTML = pageHtml(s - 2, 'left');
        book.append(leaf); requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add('turned')));
        leaf.addEventListener('transitionend', () => { s += 2 * d; busy = false; render(); }, { once: true });
      };
      $('#nb-prev').onclick = () => turn(-1); $('#nb-next').onclick = () => turn(1);
      addEventListener('keydown', e => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
      let x0 = null; book.addEventListener('pointerdown', e => { x0 = e.clientX; });
      book.addEventListener('pointerup', e => { if (x0 != null && Math.abs(e.clientX - x0) > 60) turn(e.clientX < x0 ? 1 : -1); x0 = null; });
      $('#nb-all').onclick = e => { const on = document.body.classList.toggle('nb-all'); e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'Back to the book' : 'View all pages'; };
      mobile.addEventListener('change', render); render();
    },

    /* ---------- arcade: the two game projects ---------- */
    games() {
      document.title = 'Games — ' + P.short; document.body.classList.add('arcade');
      const games = S.projects.filter(p => p.tags.includes('games'));
      set(`<div class="wrap" style="padding-top:clamp(28px,5vw,64px)">${crumbs([['Projects', 'projects.html'], ['Games']])}
        <div class="cabinet">
          <h1>SELECT YOUR GAME</h1>
          <div class="carts">${games.map((p, i) => `<a class="cart" href="project.html?id=${p.id}"><div class="p1">PLAYER ${i + 1}</div>
            <div class="label">${p.cardVideo ? `<video class="card-clip" poster="${p.img}" muted loop playsinline preload="none" aria-hidden="true"><source src="${p.cardVideo.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${p.cardVideo}" type="video/mp4"></video>` : `<img src="${imgOf(p, 'art', 4 / 3)}" alt="">`}</div><h2>${esc(p.title.toUpperCase())}</h2><p>${esc(p.summary)}</p></a>`).join('')}</div>
          <p class="pixel blink" style="text-align:center;margin-top:44px;color:#ffd36b;font-size:13px"><button id="coin" class="pixel" style="all:unset;cursor:pointer" aria-expanded="false" aria-controls="tt-section">INSERT COIN</button></p>
          <section class="tt-section" id="tt-section" aria-labelledby="tt-h" hidden><h1 id="tt-h">PLAY A ROUND</h1>
            <p class="tt-intro">The game that started <a href="project.html?id=rotatris">Rotatris</a> — here you rotate with a key instead of a giant controller.</p>
            <div class="tt" id="tetris"></div></section></div>
          <p style="margin-top:24px">${back} <a class="chip" href="projects.html">All projects</a></p></div>`);
      // SURPRISE: the Konami code (↑↑↓↓←→←→ B A) makes the cabinet glow in rainbow colours
      // SURPRISE: the game hides behind INSERT COIN. A coin switches the screen on; later coins take you back to it
      let on = false;
      $('#coin').onclick = () => { const sec = $('#tt-section');
        if (on) { sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); return; }
        { on = true; sec.hidden = false; sec.classList.add('power-on'); $('#coin').setAttribute('aria-expanded', 'true');
          if (window.Tetris) window.Tetris.mount($('#tetris'));
          setTimeout(() => sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), reduce ? 0 : 120); } };
      const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; let k = 0;
      addEventListener('keydown', e => { k = e.key === code[k] ? k + 1 : (e.key === code[0] ? 1 : 0);
        if (k === code.length) { k = 0; $('.cabinet').classList.add('rainbow'); } });
    },

    /* ---------- clothes rack ---------- */
    clothing() {
      document.title = 'Clothing — ' + P.short;
      const C = S.clothing, fig = (it, si, k) => `<figure><button type="button" class="costume-open" data-s="${si}" data-k="${k}" aria-label="${esc(it.cap)}">${it.clip
          ? `<video muted loop playsinline preload="none" poster="${it.src}"><source src="${it.clip.replace(/\.mp4(\?|$)/, '.webm$1')}" type="video/webm"><source src="${it.clip}" type="video/mp4"></video>`
          : `<img src="${it.src}" alt="${esc(it.cap)}" loading="lazy">`}</button><figcaption>${esc(it.cap)}</figcaption></figure>`;
      set(`${head('The clothes rack', 'Clothing &amp; textiles', C.intro, back)}
        <div class="wrap">${C.sections.map((sec, si) => { let k = 0;
          return `<section class="cloth-sec" id="${sec.id}"><h2>${esc(sec.heading)}</h2><p class="lead">${esc(sec.text)}</p>
            ${sec.groups.map(g => `${g.title ? `<h3 class="cloth-sub">${esc(g.title)}${g.year ? ` <small>${g.year}</small>` : ''}</h3>${g.text ? `<p>${esc(g.text)}</p>` : ''}` : ''}
              <div class="costume-grid">${g.items.map(it => fig(it, si, k++)).join('')}</div>
              ${g.link ? `<p><a class="note-card link" href="${g.link[1]}" style="display:inline-flex"><span><b>${esc(g.link[0])}</b></span><span class="arrow">→</span></a></p>` : ''}`).join('')}
            ${sec.link ? `<p><a class="note-card link" href="${sec.link[1]}" style="display:inline-flex"><span><b>${esc(sec.link[0])}</b></span><span class="arrow">→</span></a></p>` : ''}</section>`; }).join('')}</div>`);
      // everything opens large, one section at a time; the films play while on screen
      const lists = C.sections.map(sec => sec.groups.flatMap(g => g.items).map(it => ({ src: it.src, videoSrc: it.clip, title: it.cap, caption: '' })));
      $$('.costume-open', app).forEach(b => b.addEventListener('click', () => lightbox(lists[+b.dataset.s], +b.dataset.k)));
      const vids = $$('.costume-open video', app); vids.forEach(v => v.muted = true);
      if (!reduce && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const pr = e.target.play(); pr && pr.catch(() => {}); } else e.target.pause(); }), { threshold: .4 });
        vids.forEach(v => io.observe(v)); }
    },

    /* ---------- camera ---------- */
    photo() {
      document.title = 'Photo & video — ' + P.short;
      const work = S.experience.filter(j => j.tags.includes('photo'));
      set(`${head('The camera', 'Photo &amp; video', S.photo.intro, back)}
        <div class="wrap"><div class="masonry">${tiles(S.photo.photos, 'photo')}</div>
          <section class="p-section"><div><h2>Photo, video &amp; social media at work</h2></div><div>
            ${work.map(j => `<h3>${esc(j.role)} — ${esc(j.place)}</h3><p>${esc(j.summary)}</p>${j.bullets ? `<ul>${j.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
              ${j.page ? `<p><a href="job.html?id=${j.id}" style="font-weight:800">More about this job →</a></p>` : ''}`).join('')}
            <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${S.photo.social.map((s, i) => `<div class="phone-frame" style="padding:8px;border-radius:26px;width:100%">
              <div class="screen" style="min-height:0;border-radius:20px;position:relative"><img src="${ph('social' + i, 'photo', 9 / 16)}" alt="" style="aspect-ratio:9/16;object-fit:cover">${fakeVideo('s' + i)}</div>
              <p style="color:#fff;margin:8px 4px 2px;font-size:14px"><b>${esc(s.title)}</b><br>${esc(s.note)}</p></div>`).join('')}</div></div></section></div>
        <div class="flash" aria-hidden="true"></div>`);
      bindLightbox(app, S.photo.photos, 'photo');
      // SURPRISE: a camera-flash every time a photo is opened
      document.addEventListener('lightbox:open', () => { window.gemFound && gemFound('camera'); if (!reduce) $('.flash').animate([{ opacity: .9 }, { opacity: 0 }], { duration: 450, easing: 'ease-out' }); });
    },

    /* ---------- business card: CV ---------- */
    cv() {
      document.title = 'CV — ' + P.short;
      const work = S.experience.filter(j => j.kind === 'work'), edu = S.experience.filter(j => j.kind === 'education');
      set(`<header class="page-head wrap no-print">${back}<div class="eyebrow" style="margin-top:28px">The business card</div><h1>CV</h1>
          <p class="chips"><a class="btn" ${P.cvPdf ? `href="${esc(P.cvPdf)}" download` : 'aria-disabled="true"'}>Download CV (PDF)${P.cvPdf ? '' : ' — soon'}</a>
          <a class="btn ghost" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn ghost" href="mailto:${esc(P.email)}">Email me</a>
          <button class="btn ghost" onclick="print()">Print</button></p></header>
        <div class="wrap"><article class="cv flip-in"><div class="cv-grid">
          <aside><h1 style="font-size:40px">${esc(P.name)}</h1><p class="hand" style="font-size:24px;margin-top:-6px">${esc(P.titles.join(' · '))}</p>
            <p>${esc(P.intro)}</p><p><b>Contact</b><br><a href="mailto:${esc(P.email)}">${esc(P.email)}</a><br>${esc(P.location)}</p>
            ${Object.entries(S.skills).map(([k, v]) => `<h2>${esc(k)}</h2><p class="chips">${v.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</p>`).join('')}</aside>
          <div><h2>Experience</h2>${work.map(j => `<div class="item"><b>${esc(j.place)} — ${esc(j.role)}</b><small>${years(j)}</small><p style="margin:4px 0 0">${esc(j.cv || j.summary)}</p></div>`).join('')}
            <h2>Education</h2>${edu.map(j => `<div class="item"><b>${esc(j.role)}, ${esc(j.place)}</b><small>${years(j)}</small><p style="margin:4px 0 0">${esc(j.cv || j.summary)}</p></div>`).join('')}
            ${(S.recognition || []).length ? `<h2>Recognition</h2>${S.recognition.map(([t, d, u]) => `<div class="item"><b>${u ? `<a href="${u}">${esc(t)}</a>` : esc(t)}</b><p style="margin:4px 0 0">${esc(d)}</p></div>`).join('')}` : ''}
            <h2>Selected projects</h2>${S.projects.filter(p => p.featured && !p.placeholder).sort((a, b) => a.order - b.order).map(p => { const out = (p.inShort || []).find(x => x[0] === 'Outcome');
              return `<div class="item"><b><a href="project.html?id=${p.id}">${esc(p.title)}</a></b><small>${p.year} · ${esc(p.type)}</small>${out ? `<p style="margin:4px 0 0">${esc(out[1])}</p>` : ''}</div>`; }).join('')}
          </div></div></article></div>`);
    },

    /* ---------- phone: contact ---------- */
    contact() {
      document.title = 'Contact — ' + P.short;
      set(`${head('The phone', 'Say hi', 'Questions, projects, collaborations or just a nice word — I read everything.', back)}
        <div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:48px;align-items:start">
          <div class="phone-frame"><div class="screen"><div class="phone-top"><span class="avatar me-face"><img src="img/me/neutral.webp" alt="Freyja" width="40" height="40"></span><div><b>${esc(P.short)}</b><br><small style="color:var(--ink-soft)">usually answers within a couple of days</small></div></div>
            <div class="chat" id="chat" aria-live="polite"><div class="bubble them">Hi! Write me a message here, or use one of the links.</div></div>
            <form class="form" id="cform"><label for="cn">Your name</label><input id="cn" name="name" required autocomplete="name">
              <label for="ce">Your email</label><input id="ce" name="email" type="email" required autocomplete="email">
              <label for="cm">Message</label><textarea id="cm" name="message" required></textarea><button class="btn" type="submit">Send</button></form></div></div>
          <div><h2>Or find me here</h2><p class="chips" style="flex-direction:column;align-items:flex-start;gap:14px">
            <a class="btn ghost" href="mailto:${esc(P.email)}">✉ ${esc(P.email)}</a><a class="btn ghost" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a class="btn ghost" href="${esc(P.instagram)}" target="_blank" rel="noopener">Instagram ↗</a><a class="btn ghost" href="cv.html">My CV →</a></p></div></div>`);
      $('.bubble.them').textContent = 'Hi! Write me a message here, or use one of the links.';
      // SURPRISE: her face reacts. A wink when you're about to send, a kiss once it's sent
      const face = $('.me-face img'), FACE = n => 'img/me/' + n + '.webp', send = $('#cform button[type=submit]'); let kissT;
      ['smile-wink', 'kiss'].forEach(n => { new Image().src = FACE(n); });
      const look = n => { if (!kissT) face.src = FACE(n); };
      send.addEventListener('pointerenter', () => look('smile-wink')); send.addEventListener('focus', () => look('smile-wink'));
      send.addEventListener('pointerleave', () => look('neutral')); send.addEventListener('blur', () => look('neutral'));
      // Sends through the visitor's own mail app (no server needed). Swap for a form service later if wanted.
      $('#cform').addEventListener('submit', e => { e.preventDefault(); const f = new FormData(e.target), chat = $('#chat');
        const me = document.createElement('div'); me.className = 'bubble me'; me.textContent = f.get('message'); chat.append(me);
        // SURPRISE: Freyja "types" a reply
        face.src = FACE('kiss'); clearTimeout(kissT); kissT = setTimeout(() => { kissT = 0; face.src = FACE('neutral'); }, 3200);
        const t = document.createElement('div'); t.className = 'bubble them typing'; t.innerHTML = '<span></span><span></span><span></span>'; chat.append(t);
        setTimeout(() => { t.classList.remove('typing'); t.textContent = `Thanks ${f.get('name').split(' ')[0]}! Your mail app opens now — just press send there.`;
          location.href = `mailto:${P.email}?subject=${encodeURIComponent('Hello from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\n— ' + f.get('name') + ' (' + f.get('email') + ')')}`; }, 1400);
        e.target.reset(); });
    },

    /* ---------- Freyja: about ---------- */
    about() {
      document.title = 'About — ' + P.short;
      const A = S.about, para = arr => arr.map(t => `<p>${esc(t)}</p>`).join('');
      const cols = [['#f2c46b', 'var(--ink)'], ['#3a5fa0', '#fffaf0'], ['#e07a3a', '#fffaf0'], ['#efdcb6', 'var(--ink)'], ['#2f6b4f', '#fffaf0'], ['#c23a2b', '#fffaf0']];   // room colours: moon, shirt, sky, desk, window frame, binder
      // the wall: real pieces where I have them, honest labelled gaps where I don't (yet)
      const tilt = i => [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1, 3, -3][i % 11];
      const pin = (w, i) => typeof w === 'string'
        ? `<li class="pin todo" style="--r:${tilt(i)}deg"><img class="me-sleepy" src="img/me/sleepy.webp" alt="" loading="lazy"><span>To come</span><p>${esc(w)}</p></li>`
        : `<li class="pin" style="--r:${tilt(i)}deg">${w.href ? `<a href="${w.href}">` : `<button type="button" class="pin-open" data-src="${w.src}">`}<img src="${w.src}" alt="${esc(w.cap)}" loading="lazy" width="${w.w}" height="${w.h}">${w.clip ? '<span class="pin-play" aria-hidden="true">▶</span>' : ''}${w.href ? '</a>' : '</button>'}<p>${esc(w.cap)}</p></li>`;
      const q = A.people.quote;
      set(`<section class="page-head wrap">${back}<div class="about-hero" style="margin-top:28px">
            ${A.portrait ? `<figure class="portrait real-portrait"><img src="${A.portrait.src}" alt="Freyja" width="900" height="1200"><figcaption>${esc(A.portrait.cap)}</figcaption></figure>`
              : `<figure class="portrait todo-portrait"><div><img class="me-sleepy" src="img/me/sleepy.webp" alt="" style="width:46%"><span>To come</span><p>A photo of me</p></div><figcaption>that's me (soon)</figcaption></figure>`}
            <div><div class="eyebrow">About me</div><h1>Hi, I'm <span class="scribble">Freyja</span>.</h1><p class="motto">${esc(A.hello)}</p></div></div></section>
        <div class="wrap about">
          ${A.now ? `<aside class="about-now"><div class="eyebrow">${esc(A.now.heading)}</div><dl>${A.now.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
            <p class="chips">${A.now.links.map(([t, u], k) => `<a class="${k ? 'btn ghost' : 'btn'}" href="${u}">${esc(t)}</a>`).join('')}</p></aside>` : ''}
          <section class="block people"><div class="people-grid"><div><h2>${esc(A.people.heading)}</h2><div class="about-text">${para(A.people.text)}</div></div>
            <figure class="side-quote"><blockquote><p>“${esc(q.text)}”</p></blockquote><figcaption><b>${esc(q.name)}</b><span>${esc(q.role)}</span><span>Translated from Danish</span>
              <details><summary>Original wording</summary><p lang="da">“${esc(q.original)}”</p></details></figcaption></figure></div></section>
          <section class="block made" id="made">
            <h2>${esc(A.made.heading)}</h2><div class="about-text">${para(A.made.before)}</div>
            <ul class="about-wall" aria-label="Some of the things I've made">${A.made.wall.map(pin).join('')}</ul>
            <div class="about-text">${para(A.made.after)}</div></section>
          <section class="block mum"><div class="mum-card${A.mum.clip ? ' has-clip' : ''}"><div><h2>${esc(A.mum.heading)}</h2><div class="about-text">${para(A.mum.text)}</div></div>
            ${A.mum.clip ? `<figure class="mum-clip"><video muted loop playsinline autoplay preload="metadata" poster="${A.mum.clip.poster}"><source src="${A.mum.clip.src.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${A.mum.clip.src}" type="video/mp4"></video><figcaption>${esc(A.mum.clip.cap)}</figcaption></figure>` : ''}</div></section>
          <aside class="tools-note"><h2>${esc(A.tools.heading)}</h2><p>${esc(A.tools.text)}</p><a href="${A.tools.link[1]}">${esc(A.tools.link[0])} <span aria-hidden="true">→</span></a></aside>
          <section class="block"><h2>A few things that describe me</h2>
            <ul class="traits">${A.traits.map(([t, d], i) => `<li style="--bg:${cols[i % cols.length][0]};--fg:${cols[i % cols.length][1]}"><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul></section>
          <section class="block words" aria-labelledby="words-h"><div class="eyebrow" id="words-h">A few words from people I've worked with</div>
            <div class="words-grid">${A.words.map(w => `<figure><blockquote><p>“${esc(w.text)}”</p></blockquote>
              <figcaption><b>${esc(w.name)}</b><span>${esc(w.role)}</span>${w.translated ? '<span>Translated from Danish</span>' : ''}
              ${w.href ? `<a href="${w.href}">See the project →</a>` : ''}${w.pdf ? `<a href="${w.pdf}" target="_blank" rel="noopener">${esc(w.pdfLabel || 'Full recommendation')} <small>(PDF, in Danish)</small> ↗</a>` : ''}
              ${w.original ? `<details><summary>Original wording</summary><p lang="da">“${esc(w.original)}”</p></details>` : ''}</figcaption></figure>`).join('')}</div></section></div>`);
      // pieces on the wall without a page of their own open large; the lettering opens as a little series
      const wallBig = A.made.wall.filter(w => typeof w !== 'string' && !w.href).map(w => ({ src: w.src, videoSrc: w.clip, title: w.cap, caption: '' }));
      $$('.pin-open', app).forEach(b => b.addEventListener('click', () => lightbox(wallBig, Math.max(0, wallBig.findIndex(x => x.src === b.dataset.src)))));
      const mv = $('.mum-clip video'); if (mv) { mv.muted = true; if (reduce) { mv.removeAttribute('autoplay'); mv.pause(); } }
    },

    /* the old spoilers address now leads to the spoilers inside Behind the portfolio */
    gems() { location.replace('behind.html#spoilers'); },

    /* ---------- behind the portfolio: the case-study layout, but not one of the projects ---------- */
    behind() { R.project(S.behind);
      // SPOILERS: where the hidden gems are, at the end of the story. Each answer stays covered until asked for
      const G = S.gems, ex = $('.cs-exits', app); if (!G || !ex) return; let n = 0;
      ex.insertAdjacentHTML('beforebegin', `<section class="cs-block gems" id="spoilers"><div class="eyebrow">Spoilers</div><h2>The hidden gems</h2><p>${esc(G.intro)}</p>
        ${G.groups.map(g => `<h3 class="gems-sub">${esc(g.title)}</h3><div class="gem-grid">${g.items.map(it => { n++;
          return `<article class="gem${(window.gemsFound ? gemsFound() : []).includes(it.id) ? ' found' : ''}"><small>Gem ${n}${(window.gemsFound ? gemsFound() : []).includes(it.id) ? ' · found it ✓' : ''}</small><h3>${esc(it.title)}</h3><p class="gem-hint">${esc(it.hint)}</p>
            <button type="button" class="gem-show" aria-expanded="false">Show me</button>
            <div class="gem-how" hidden><p>${esc(it.how)}</p>${it.href ? `<a href="${it.href}"${it.href === 'index.html' ? ' data-room' : ''}>Go and try it →</a>` : ''}</div></article>`; }).join('')}</div>`).join('')}
        <p style="margin-top:24px"><button type="button" class="chip" id="gems-all">Show all the answers</button></p></section>`);
      const open = (b, on) => { b.setAttribute('aria-expanded', on); b.nextElementSibling.hidden = !on; b.textContent = on ? 'Hide it again' : 'Show me'; b.closest('.gem').classList.toggle('open', on); };
      $$('.gem-show', app).forEach(b => b.addEventListener('click', () => open(b, b.getAttribute('aria-expanded') !== 'true')));
      $('#gems-all').addEventListener('click', e => { const all = $$('.gem-show', app), on = all.some(b => b.getAttribute('aria-expanded') !== 'true');
        all.forEach(b => open(b, on)); e.target.textContent = on ? 'Cover them up again' : 'Show all the answers'; });
      if (location.hash === '#spoilers') setTimeout(() => $('#spoilers').scrollIntoView(), 60);
    }
  };
  (R[page] || (() => {}))();
})();
