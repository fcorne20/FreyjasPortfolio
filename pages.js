/* Freyja's portfolio — builds each subpage from data.js. One small surprise per page (marked SURPRISE). */
(() => {
  const S = window.SITE, P = S.person, { $, $$, esc, ph, imgOf, fakeVideo, lightbox, cameFrom, goBackTo, backLink, projectById, jobById, projectCard, param, kindLabel, reduce, rng, hash, smallHTML } = window.UI;
  const app = $('#app'), page = document.body.dataset.page;
  const set = html => { app.innerHTML = smallHTML(html); };   // pictures on the page use their small copies (SITE.small)
  const back = backLink();   // to wherever you came from (or the room)
  const crumbs = list => `<nav class="breadcrumbs" aria-label="Breadcrumb">${list.map((c, i) => i < list.length - 1
    ? `<a href="${c[1]}">${esc(c[0])}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(c[0])}</span>`).join('')}</nav>`;
  const head = (eyebrow, title, lead, extra = '') => `<header class="page-head wrap">${extra}<div class="eyebrow">${esc(eyebrow)}</div>
    <h1>${title}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</header>`;
  // ?open=<picture file name, without folder or extension> opens that picture large when the page loads (the notebook links use it)
  const stem = u => (u || '').split('/').pop().split('?')[0].replace(/\.\w+$/, '');
  const deepOpen = (els, go) => { const want = param('open'); if (!want) return;
    const el = els.find(e => [e, ...e.querySelectorAll('img, source')].some(x => stem(x.dataset.src || x.getAttribute('src')) === want)); if (!el) return;
    setTimeout(() => { el.scrollIntoView({ block: 'center' }); go ? go(el) : el.click(); backInBox(); }, 350); };
  const backInBox = () => { const c = cameFrom(), box = $('.lightbox.open'); if (!c || !box || $('.lb-back', box)) return;
    box.insertAdjacentHTML('beforeend', `<a class="lb-back" href="${esc(c.href)}" data-back>← Back to ${esc(c.label)}</a>`);
    new MutationObserver((m, o) => { if (!box.classList.contains('open')) { const a = $('.lb-back', box); a && a.remove(); o.disconnect(); } }).observe(box, { attributes: true, attributeFilter: ['class'] }); };
  const years = j => `${esc(j.start)}${j.end && j.end !== j.start ? '–' + esc(j.end) : ''}`;
  const tiles = (list, kind, opts = {}) => list.map((w, i) => `<button class="tile" data-i="${i}">
      <div class="frame${w.alt ? ' tw' : ''}"><img src="${w.thumb || imgOf(w, kind, w.ratio)}" alt="${esc(w.title)}" loading="lazy" decoding="async" style="aspect-ratio:${w.ratio || 1}">${w.alt ? `<img class="tw-alt" data-src="${w.alt.thumb}" alt="" decoding="async"><span class="tw-badge" title="Also in ${w.alt.label === 'Colour' ? 'colour' : 'black and white'}" aria-hidden="true"></span>` : ''}${w.video ? fakeVideo(w.title) : ''}${w.process ? '<span class="has-process">Process</span>' : ''}${opts.capIn ? capOf(w, opts) : ''}</div>
      ${opts.capIn ? '' : capOf(w, opts)}</button>`).join('');
  const capOf = (w, opts) => `<div class="cap"><b>${esc(w.title)}</b>${opts.cap ? ' · ' + esc(opts.cap(w)) : ''}</div>`;
  const bindLightbox = (root, list, kind, cap) => $$('.tile', root).forEach(t => t.addEventListener('click', () =>
    lightbox(list.map(w => ({ src: imgOf(w, kind, w.ratio), title: w.title, caption: cap ? cap(w) : '', video: w.video, videoSrc: w.videoFile, steps: w.process,
      ...(w.alt ? { steps: [[w.img, w.label], [w.alt.img, w.alt.label]], stepsLabel: 'Colour or black and white', stepsOnly: true } : {}) })), +t.dataset.i)));
  // photos that come in colour and in black and white: hovering a tile shows the other version (fetched on the first hover)
  const twoWay = root => $$('.frame.tw', root).forEach(f => { const alt = $('.tw-alt', f), tile = f.closest('.tile');
    const load = () => { if (alt.dataset.src) { alt.onload = () => f.classList.add('ready'); alt.src = alt.dataset.src; delete alt.dataset.src; } };
    tile.addEventListener('pointerenter', load); tile.addEventListener('focus', load); });

  // at the bottom of each art page: the other kinds of art, and the way back to all of it
  const artExits = cur => `<p class="chips art-exits"><a class="chip" href="art.html">← All art</a>${[['paintings', 'paintings.html', 'Paintings'], ['digital', 'digital.html', 'Digital art']]
    .filter(x => x[0] !== cur).map(x => `<a class="chip" href="${x[1]}">${x[2]} →</a>`).join('')}</p>`;
  const R = {
    /* ---------- red binder: projects overview ---------- */
    projects() {
      document.title = 'Projects | ' + P.short;
      const f0 = param('filter') || 'all';
      set(`${head('The red binder', 'Projects', 'Interaction design, graphic design, research and games: from an AI writing tool and a co-op game to a bakery\'s identity, café posters and a wildlife network\'s logo. Pick a tab to filter.', back)}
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
      const list = S.projects, p = meta || projectById(param('id')) || list[0]; document.title = p.title + ' | ' + P.short;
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
          if (label.video) return `<figure class="slot real clip"><div class="slot-img" style="aspect-ratio:${label.w / label.h}"><video poster="${label.poster || ''}" muted loop playsinline data-auto preload="none" aria-label="${esc(label.cap || 'video')}"><source src="${label.video.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${label.video}" type="video/mp4"></video></div>
            ${label.cap ? `<figcaption>${esc(label.cap)}</figcaption>` : ''}</figure>`;
          const r = label.tile ? 1 : label.natural || label.cut ? label.w / label.h : ratio;
          return `<figure class="slot real${label.cut ? ' cutout' : ''}${label.tile ? ' tile' : ''}${label.fill ? ' fill' : ''}${label.natural ? ' nat' : ''}${label.show === 'whole' ? ' whole' : ''}${label.dark ? ' dark' : ''}${label.small ? ' small' : ''}"><button class="slot-img" type="button" style="aspect-ratio:${r}" data-src="${label.src}" data-cap="${esc(label.cap || '')}" aria-label="Enlarge: ${esc(label.cap || 'image')}">
            <img src="${label.src}" alt="${esc(label.alt || label.cap || '')}" loading="lazy" width="${label.w}" height="${label.h}"${label.pos ? ` style="object-position:${label.pos}"` : ''}></button>
            ${label.cap ? `<figcaption>${esc(label.cap)}</figcaption>` : ''}</figure>`;
        }
        return `<figure class="slot"><div class="slot-img" style="aspect-ratio:${ratio}"><img src="${ph(p.id + seed, kind, ratio)}" alt="" loading="lazy">${video ? fakeVideo(p.id + seed) : ''}</div>
        ${label ? `<figcaption><span>Image to come</span>${esc(label)}</figcaption>` : ''}</figure>`; };
      // results: a real message from each kind (without and with emojis) next to bars for how its reading changed.
      // The scale doubles at each step: the middle line is "no change", left of it less often, right of it more often
      const oddsChart = c => { const lo = Math.log2(.4), hi = Math.log2(16), x = v => ((Math.log2(v) - lo) / (hi - lo) * 100).toFixed(2);
        const say = v => v >= 1.05 ? `${v >= 10 ? Math.round(v) : v.toFixed(1).replace('.0', '')}× as often` : v <= .95 ? (v < .55 ? 'half as often' : 'less often') : 'the same';
        const TL = [[.5, '½×'], [1, 'same'], [2, '2×'], [4, '4×'], [8, '8×'], [16, '16×']];
        return `<figure class="emo-chart"><figcaption><b>${esc(c.title)}</b>${c.sub ? `<span>${esc(c.sub)}</span>` : ''}</figcaption>
          <div class="emo-key">${c.labels.map((l, k) => `<span><i class="k${k}"></i>${esc(l)}</span>`).join('')}</div>
          ${c.rows.map(r => `<div class="emo-row"><div class="emo-left"><h4>${esc(r.name)}</h4>
              <div class="emo-msgs"><span class="emo-b plain" title="Without emojis">${esc(r.without)}</span><span class="emo-b" title="With emojis">${esc(r.with)}</span></div>
              <p class="emo-take">${esc(r.text)}</p></div>
            <div class="emo-bars">${r.values.map(([v, sig], k) => { const a = Math.min(x(v), x(1)), w = Math.abs(x(v) - x(1));
              return `<div class="odds-row"><span class="odds-l">${esc(c.labels[k])}</span><span class="odds-track"><i class="odds-bar k${k}${sig ? '' : ' ns'}" style="left:${a}%;width:${w.toFixed(2)}%"></i><b style="left:${v >= 1 ? x(v) : x(1)}%" class="r">${sig ? say(v) : 'no clear change'}</b></span></div>`; }).join('')}</div></div>`).join('')}
          <div class="emo-row emo-axisrow"><div></div><div class="odds-axis"><span class="odds-l"></span><span class="odds-track">${TL.map(([t, l]) => `<i style="left:${x(t)}%">${l}</i>`).join('')}
            <em class="less" style="left:${x(1)}%">← less often</em><em class="more" style="left:${x(1)}%">more often →</em></span></div></div>
          ${c.note ? `<p class="emo-note">${esc(c.note)}</p>` : ''}${c.after ? `<p class="emo-after">${esc(c.after)}</p>` : ''}</figure>`; };
      const section = (s, n) => `<section class="cs-sec${s.visual && !s.board && !s.compare && !s.messages ? ' has-visual' : ''}${s.progress ? ' wide' : ''}${n % 2 ? ' flip' : ''}" ${s.id ? `id="${s.id}"` : ''}><header><span class="cs-n">${String(n + 1).padStart(2, '0')}</span><h3>${esc(s.title)}</h3></header>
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
        ${s.progress ? `<div class="cs-prog-grid">${s.progress.map((r, j) => `<div class="cs-prog${r.area ? ' ' + r.area : ''}"><h4>${esc(r.title)}</h4>${r.text ? `<p>${esc(r.text)}</p>` : ''}<div class="cs-compare${r.tight || r.max ? ' tight' : ''}"${r.max ? ` style="max-width:${r.max}px"` : ''}>${r.steps.map((b, k) => slot('p' + n + j + k, b, 4 / 3).replace('<figure ', `<figure style="flex:${(b.w / b.h).toFixed(3)} 1 0;--r:${(b.w / b.h).toFixed(3)}" `)).join('<span class="cs-arrow" aria-hidden="true">→</span>')}</div></div>`).join('')}</div>` : ''}
        ${s.board3 ? `${s.board3Label ? `<p class="cs-mini">${esc(s.board3Label)}</p>` : ''}<div class="cs-masonry">${s.board3.map((b, k) => slot('m' + n + k, b, 4 / 3)).join('')}</div>` : ''}</section>`;
      // even rows: 4 pictures side by side, 6 as two rows of 3
      function cols(a) { const n = a.length; return n === 4 ? '--cols:4' : n === 6 ? '--cols:3' : n === 2 ? '--cols:2' : n === 5 ? '--cols:6' : n === 3 ? '--cols:3' : ''; }   // 5 = three on top, two below
      // a quote from a client: chat bubble for a message, editorial quote for a recommendation
      function testi(t) { return `<figure class="cs-testimonial${t.style === 'letter' ? ' letter' : ''}"><blockquote><p>${esc(t.text)}</p></blockquote><figcaption>${esc(t.by)}</figcaption></figure>`; }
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
            ${r.chart ? oddsChart(r.chart) : ''}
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
          ${meta ? `<p class="chips cs-exits">${backLink('chip')}<a class="chip" href="projects.html">See the projects →</a><a class="chip" href="about.html">About me →</a></p>` : `<nav class="pn" aria-label="More projects"><a href="project.html?id=${prev.id}"><small>← Previous</small><b>${esc(prev.title)}</b></a>
            <a class="next" href="project.html?id=${next.id}"><span class="walker" aria-hidden="true"></span><small>Next →</small><b>${esc(next.title)}</b></a></nav>`}</div></article>`);
      // real pictures open large; arrows step through every picture on the page
      // clips play only while on screen, and never on their own for people who prefer less motion
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      // (the clips themselves start and stop at the end of this file)
      const shots = $$('.slot.real:not(.clip) .slot-img');
      shots.forEach((b, k) => b.addEventListener('click', () => lightbox(shots.map(x => ({ src: x.dataset.src, title: x.dataset.cap, caption: '' })), k)));
      deepOpen(shots);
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
      document.title = 'Study & work | ' + P.short; document.documentElement.style.setProperty('--accent', 'var(--green)');
      set(`${head('The green binder', 'Study &amp; work', 'Where I have studied, worked and taught, newest first.', back)}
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
      const j = jobById(param('id')) || S.experience.find(x => x.page); document.title = j.place + ' | ' + P.short;
      document.documentElement.style.setProperty('--accent', 'var(--green)');
      const words = ((S.about || {}).words || []).filter(w => (w.role || '').split(' · ').pop() === j.place);   // recommendations from people I worked with there
      const subs = S.projects.filter(p => p.parentJob === j.id).concat((j.projects || []).map(projectById).filter(p => p && p.parentJob !== j.id));
      set(`<header class="page-head wrap">${crumbs([['Study & work', 'experience.html'], [j.place]])}<div class="eyebrow">${years(j)}</div>
          <h1>${esc(j.role)}</h1><p class="lead">${esc(j.place)}: ${esc(j.summary)}</p></header>
        <div class="wrap">${j.photos ? `<div class="media-row job-photos">${j.photos.map(src => `<button type="button" class="ph"><img src="${src}" alt="" loading="lazy"></button>`).join('')}</div>`
          : ''}   <!-- no photos for this job: no row of pictures (no placeholders) -->
          ${j.made ? `<section class="p-section"><div><h2>Made here</h2></div><div class="job-made">${j.made.map(m => `<a class="job-made-item" href="${m.href}"${/^https?:/.test(m.href) ? ' target="_blank" rel="noopener"' : ''}><img src="${m.img}" alt="" loading="lazy"><span><small>${esc(m.meta)}</small><b>${esc(m.title)}</b><span>${esc(m.text)}</span><em>${esc(m.cta || 'See it in Digital art →')}</em></span></a>`).join('')}</div></section>` : ''}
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
      document.title = 'Art | ' + P.short; document.body.classList.add('gallery'); document.documentElement.style.setProperty('--accent', 'var(--orange)');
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
      document.title = 'Paintings | ' + P.short; document.body.classList.add('gallery'); document.documentElement.style.setProperty('--accent', 'var(--orange)');
      const works = S.art.works;
      // every piece on the wall points back to a painting and to the moment in its process
      const SIZE = { big: [2, 5], tall: [1, 4], p: [1, 3], s: [1, 2], l: [2, 3] };
      const items = (S.art.wall || []).map(([title, file, size = 'p', col, row]) => {
        if (!title) return { blank: file, size, span: SIZE[size] || SIZE.p, col, row };   // a plain breathing tile
        const w = works.find(x => x.title === title); if (!w) return null;
        const k = w.process.findIndex(s => s[0].split('/').pop().split('?')[0].replace(/\.(webp|mp4)$/, '') === file);
        return k < 0 ? null : { w, k, src: w.process[k][0], label: w.process[k][1], size, span: SIZE[size] || SIZE.p, col, row }; }).filter(Boolean)
        .sort((a, b) => (a.row || 0) - (b.row || 0) || (a.col || 0) - (b.col || 0));   // reading order, which is also the order on phones
      const piece = (it, i) => { if (it.blank) return `<div class="wall-rest is-${it.blank}" style="--w:${it.span[0]};--h:${it.span[1]};--c:${it.col};--r:${it.row}" aria-hidden="true">${it.blank === 'note' ? `<p>${esc(S.art.note || '')}</p>` : ''}</div>`;
        const clip = /\.mp4$/.test(it.src), last = it.k === it.w.process.length - 1;
        const what = clip ? 'Clip' : last ? (it.w.status || 'Finished') : /^Detail|close up/i.test(it.label) ? 'Detail' : 'Process';
        return `<button type="button" class="piece${clip ? ' clip' : ''} is-${it.size}" data-i="${i}" aria-label="${esc(it.w.title + ', ' + it.label)}"
          style="--w:${it.span[0]};--h:${it.span[1]}${it.col ? `;--c:${it.col};--r:${it.row}` : ''}">
          ${clip ? `<video muted loop playsinline preload="none" poster="${it.src.replace(/\.mp4$/, '.webp')}"><source src="${it.src.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${it.src}" type="video/mp4"></video>`
                 : `<img src="${it.src}" alt="" loading="lazy">`}
          <span class="piece-cap"><b>${esc(it.w.title)}</b><small>${esc(what)}${it.w.year ? ' · ' + it.w.year : ''}</small></span></button>`; };
      set(`${head('The canvas', 'Paintings', S.art.intro, back)}
        <div class="wrap"><div class="art-grid-box"><div class="art-grid">${items.map(piece).join('')}</div></div>
          ${artExits('paintings')}</div>`);
      // open the painting in the big view, at the moment that was clicked
      const lbList = works.map(w => ({ src: w.img, title: w.title, caption: ' ' + [w.year, w.status, w.medium, w.size].filter(Boolean).join(' · '), steps: w.process }));
      const open = (wi, k) => { lightbox(lbList, wi); if (k != null) requestAnimationFrame(() => { const s = document.querySelector('.lb-steps-row button[data-k="' + k + '"]'); s && s.click(); }); };
      $$('.piece', app).forEach(b => b.addEventListener('click', () => { const it = items[+b.dataset.i]; open(works.indexOf(it.w), it.k); }));
      { const want = param('open'); let wi = -1, k = null;   // a painting's own picture, or one of its steps (a series like Lille blob has more than one finished piece)
        works.some((w, i) => { if (stem(w.img) === want) { wi = i; return true; } const j = w.process.findIndex(s => stem(s[0]) === want); if (j >= 0) { wi = i; k = j; return true; } });
        if (want && wi >= 0) setTimeout(() => { open(wi, k); backInBox(); }, 350); }
      // phones: two columns, no stretching. Single-column pieces go in pairs of the same height (the two clips pair up),
      // and a wide piece only comes in when the row above is level
      const packPhone = () => { const g = $('.art-grid', app); if (!g) return; const ps = [...g.querySelectorAll('.piece, .wall-rest.is-note')];   // the note pairs up like a painting; other plain tiles are left out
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
      document.title = 'Digital art | ' + P.short; const daylight = document.documentElement.classList.contains('day'); document.body.classList.add(daylight ? 'daysky' : 'dark');
      set(`<div class="stars" aria-hidden="true"></div><canvas class="star-canvas" aria-hidden="true"></canvas>
        ${head('The poster', 'Digital art', S.digital.intro, back)}
        <div class="wrap"><div class="art-grid-box"><div class="line-grid">${(S.digital.grid || S.digital.works.map((w, i) => [i, 1, 4])).map(([what, w, h, c, r], n, all) => {
          // place on phones: the position of this tile in gridMobile (counting repeats of the same plain tile in order)
          const mob = S.digital.gridMobile || [], seenBefore = all.slice(0, n).filter(x => x[0] === what).length;
          let o = -1; for (let k = 0, hit = 0; k < mob.length; k++) if (mob[k] === what && hit++ === seenBefore) { o = k; break; }
          const pos = `--w:${w};--h:${h}${c ? `;--c:${c};--r:${r}` : ''};--o:${o < 0 ? 999 : o}`;
          if (typeof what === 'string' && what.startsWith('poster:')) { const id = what.slice(7), ps = (S.digital.posters || {})[id]; if (!ps) return '';
            const tag = ps.href ? 'a' : 'button', open = ps.href ? `a href="${ps.href}" data-cursor="See the project"` : 'button type="button"';
            return `<${open} class="piece poster-piece${ps.href ? ' is-link' : ''}${ps.fit === 'contain' ? ' fit-contain' : ''}${ps.imgs.length > 1 && !ps.still ? ' cycles' : ''}" data-poster="${id}" aria-label="${esc(ps.title + (ps.from ? ', from the ' + ps.from + ' project' : ''))}" style="${pos}">
              ${(ps.still ? ps.imgs.slice(0, 1) : ps.imgs).map((src, k) => `<img src="${src}" alt="" loading="lazy"${k ? '' : ' class="on"'}>`).join('')}
              ${ps.imgs.length > 1 && !ps.still ? `<span class="cw-dots" aria-hidden="true">${ps.imgs.map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</span>` : ''}
              <span class="piece-cap"><b>${esc(ps.title)}</b><small>${ps.from ? esc(ps.from) + ' · See the project →' : ps.still ? esc(ps.medium || '') : ps.imgs.length > 1 ? ps.imgs.length + ' colourways' : 'Poster'}</small></span></${tag}>`; }
          if (typeof what === 'string') return `<div class="line-rest is-${what}" style="${pos}" aria-hidden="true">${what === 'note' ? `<p>${esc(S.digital.note || '')}</p>` : ''}</div>`;
          const wk = S.digital.works[what]; if (!wk) return '';
          return `<button type="button" class="piece line-piece" data-i="${what}" aria-label="${esc(wk.title)}" style="${pos}">
          <video muted playsinline preload="none" poster="${wk.clip.replace(/\.mp4$/, '.webp')}"><source src="${wk.clip.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${wk.clip}" type="video/mp4"></video>
          <span class="piece-cap"><b>${esc(wk.title)}</b><small>One line · ${wk.year}</small></span></button>`; }).join('')}</div></div>${artExits('digital')}</div>`);
      const lbList = S.digital.works.map(w => ({ src: w.clip.replace(/\.mp4$/, '.webp'), videoSrc: w.clip, title: w.title, caption: ` ${w.year} · ${w.medium}` }));
      $$('.line-piece', app).forEach(b => b.addEventListener('click', () => lightbox(lbList, +b.dataset.i)));
      setTimeout(() => deepOpen($$('.poster-piece:not(.is-link), .line-piece', app)), 0);   // after the poster clicks below are wired up
      // posters: the big view shows every colourway, starting with the one on screen
      $$('.poster-piece:not(.is-link)', app).forEach(b => b.addEventListener('click', () => { const ps = S.digital.posters[b.dataset.poster], n = ps.imgs.length;
        const k = Math.max(0, [...b.querySelectorAll('img')].findIndex(i => i.classList.contains('on')));
        lightbox(ps.imgs.map((src, j) => ({ src, title: ps.title, caption: ' ' + (ps.caps ? ps.caps[j] : [ps.year, ps.medium, n > 1 ? `colourway ${j + 1} of ${n}` : ''].filter(Boolean).join(' · ')) + (ps.story ? '. ' + ps.story : ''), link: ps.madeAt ? ['Made at ' + ps.madeAt[0] + ' →', ps.madeAt[1]] : null })), k); }));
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
      // a star every few seconds (at random); nothing runs in between, so the page stays idle
      let star = null;
      const wait = () => setTimeout(() => { if (document.hidden) return wait(); star = null; requestAnimationFrame(go); }, 1500 + -Math.log(1 - Math.random()) * 4000);
      const go = t => { c.clearRect(0, 0, cv.width, cv.height);   // the canvas covers the whole window: only touch it while a star flies
        if (!star) { star = { x: Math.random() * cv.width * .6 + cv.width * .3, y: Math.random() * cv.height * .3, t0: t }; window.gemFound && gemFound('stars'); }
        const q = (t - star.t0) / 900; if (q > 1) { star = null; return wait(); }
        const x = star.x - q * 380, y = star.y + q * 180, g = c.createLinearGradient(x, y, x + 120, y - 57);
        g.addColorStop(0, `rgba(255,248,225,${Math.sin(q * Math.PI)})`); g.addColorStop(1, 'rgba(255,248,225,0)');
        c.strokeStyle = g; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120, y - 57); c.stroke();
        requestAnimationFrame(go); };
      wait();
    },

    /* ---------- notebook: a drawn spiral notebook with real sketches taped in ----------
       Move the prints around, lift the ones taped at the top (a quote is written under each), and turn pages by clicking or
       dragging a page edge: the page folds over along a moving crease. Phones get the pages one under the other. */
    sketchbook() {
      document.title = 'Notebook | ' + P.short;
      const SP = S.sketchbook, W = 520, H = 680, TOP = 40, LX = 20, RX = 550, NHID = SP.reduce((n, s) => n + ['L', 'R'].filter(k => s[k].some(i => i.t === 'flap')).length, 0);
      set(`${head('The notebook', 'Drawings, sketches &amp; half-ideas', 'A scrapbook of sketches and unfinished things, and the finished pieces they turned into.', back)}
        <div class="wrap"><div class="nbk-fit" id="nbkFit"><div class="nbk-stage" id="nbk">
          <div class="nbk-shadow"></div><div class="nbk-cover"></div><div class="nbk-edge L"></div><div class="nbk-edge R"></div>
          <div class="nbk-page L" id="pL"></div><div class="nbk-page R" id="pR"></div>
          <svg class="nbk-rings" viewBox="0 0 60 656" aria-hidden="true"></svg><canvas class="nbk-shade" width="1100" height="760" aria-hidden="true"></canvas>
        </div></div>
        <div class="nbk-pages" id="nbkPages"></div>
        <p class="nbk-count" aria-live="polite"><span id="nbkCount"></span><span id="nbkFound"></span></p>
        <p class="sr-only">Use the left and right arrow keys to turn the pages.</p></div>`);
      const stage = $('#nbk'), fitBox = $('#nbkFit'), mob = matchMedia('(max-width: 760px)');
      // the spiral
      $('.nbk-rings', stage).innerHTML = Array.from({ length: 17 }, (_, i) => { const y = 14 + i * 38.5;
        return `<ellipse cx="30" cy="${y + 4}" rx="27" ry="7" fill="none" stroke="rgba(60,40,20,.25)" stroke-width="5"/>
          <path d="M6 ${y + 4} C6 ${y - 6} 54 ${y - 6} 54 ${y + 4}" fill="none" stroke="#2a2b30" stroke-width="5" stroke-linecap="round"/>
          <path d="M10 ${y} C14 ${y - 4} 26 ${y - 5} 34 ${y - 4}" stroke="rgba(255,255,255,.35)" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <circle cx="6" cy="${y + 5}" r="3.4" fill="#cdbf9f"/><circle cx="54" cy="${y + 5}" r="3.4" fill="#cdbf9f"/>`; }).join('');
      const fit = () => { const k = fitBox.clientWidth / 1100; stage.style.transform = `scale(${k})`; stage.k = k;
        const ps = $('#nbkPages .nbk-pstage'); if (ps) { const kk = $('#nbkPages').clientWidth / W; ps.style.transform = `scale(${kk})`; $('#nbkPages').style.height = (H + 34) * kk + 'px'; } };
      // washi tape with torn ends (the same tear every visit)
      const tape = (t, seed) => { const r = rng(hash('tape' + seed)), j = () => (r() * 6).toFixed(1), z = [0, 1, 2, 3, 4, 5, 6].map(i => i / 6);
        const pts = [...z.map(f => `${j()}px ${f * 100}%`), ...z.slice().reverse().map(f => `calc(100% - ${j()}px) ${f * 100}%`)];
        return `<i class="nbk-tape ${t.c}" style="left:${t.x}px;top:${t.y}px;width:${t.w}px;transform:rotate(${t.r}deg);clip-path:polygon(${pts.join(',')})"></i>`; };
      const item = (it, i, key) => {
        const pos = `left:${it.x}px;top:${it.y}px;width:${it.w}px;--r:${it.r || 0}deg${it.z ? `;z-index:${it.z}` : ''}`;
        if (it.t === 'note') return `<p class="nbk-note" style="${pos}">${esc(it.phone && mob.matches ? it.phone : it.text)}</p>`;
        if (it.t === 'sticky') return `<div class="nbk-sticky" style="${pos}"><p>${esc(it.text)}</p>${it.tape ? tape(it.tape, key + i) : ''}</div>`;   // a note that the notebook is still being filled in
        if (it.t === 'title') return `<p class="nbk-note nbk-title" style="${pos}">${esc(it.text)}</p>`;
        if (it.t === 'link') return `<p class="nbk-note" style="${pos}"><a href="${it.href}">${esc(it.text)}</a></p>`;
        if (it.t === 'pic') return `<div class="nbk-it nbk-pic" data-i="${i}" style="${pos}"><div class="nbk-print"><img src="${it.src}" alt="" loading="lazy" decoding="async"></div>${(it.tapes || []).map((t, k) => tape(t, key + i + k)).join('')}</div>`;
        if (it.t === 'pol') return `<figure class="nbk-it nbk-pic nbk-pol" data-i="${i}" style="${pos}"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy" decoding="async"><figcaption>${esc(it.cap)}</figcaption>${(it.tapes || []).map((t, k) => tape(t, key + i + k)).join('')}</figure>`;
        if (it.t === 'flap') return `<div class="nbk-flapwrap" data-i="${i}" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;transform:rotate(${it.r || 0}deg)">
            <p class="nbk-under">${esc(it.hide)}</p><div class="nbk-lift"></div>
            <button type="button" class="nbk-flap" aria-label="Lift the drawing: something is written underneath" aria-expanded="false"><span class="nbk-print"><img src="${it.src}" alt="" loading="lazy" decoding="async"></span><span class="nbk-back"></span></button>
            ${tape(it.tape, key + i)}</div>`;
        return ''; };
      const pageHTML = (s, side) => SP[s] ? '<div class="nbk-grain"></div>' + SP[s][side].map((it, i) => item(it, i, s + side)).join('') + `<span class="nbk-pno">${s * 2 + (side === 'L' ? 1 : 2)}</span>` : '';
      const p0 = Math.max(0, Math.min(SP.length * 2 - 1, (+param('p') || 1) - 1));   // ?p= is a page number: phones open that page, wider screens its spread
      let cur = Math.floor(p0 / 2), zTop = 25; const found = new Set();
      const count = () => { $('#nbkCount').textContent = mob.matches ? `${pcur + 1} / ${PG.length}` : `${cur + 1} / ${SP.length}`;
        const pg = mob.matches ? pcur : cur * 2;   // keep the open page in the address: back buttons (and the browser's) return to it
        try { history.replaceState(history.state, '', 'sketchbook.html' + (pg ? '?p=' + (pg + 1) : '')); } catch (e) {}
        $('#nbkFound').textContent = found.size ? ` · ${found.size} of ${NHID} hidden notes found` : ''; };
      // ---- move the prints; lift the taped ones ----
      const local = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / stage.k, (e.clientY - r.top) / stage.k]; };
      function bind(page, s, side, k) {
        page.querySelectorAll('.nbk-pic').forEach(el => { const it = SP[s][side][+el.dataset.i];
          el.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.button) return; e.preventDefault(); e.stopPropagation(); el.setPointerCapture(e.pointerId);
            el.classList.add('lift'); const sx = e.clientX, sy = e.clientY, ox = it.x, oy = it.y, kk = k();
            const ew = el.offsetWidth, eh = el.offsetHeight, x0 = side === 'R' ? 44 : 14, x1 = W - ew - (side === 'L' ? 44 : 14);   // stays on its page, clear of the spiral
            const mv = ev => { it.x = Math.max(x0, Math.min(x1, ox + (ev.clientX - sx) / kk)); it.y = Math.max(16, Math.min(H - eh - 16, oy + (ev.clientY - sy) / kk)); el.style.left = it.x + 'px'; el.style.top = it.y + 'px'; };
            const up = () => { el.classList.remove('lift'); it.r = Math.round((Math.random() * 8 - 4) * 10) / 10; el.style.setProperty('--r', it.r + 'deg');   // lands with a slight tilt
              it.z = ++zTop; el.style.zIndex = it.z; el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); };
            el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); }); });
        page.querySelectorAll('.nbk-flapwrap').forEach(el => { const b = $('.nbk-flap', el), key = s + side;
          b.addEventListener('pointerdown', e => e.stopPropagation());
          b.addEventListener('click', () => { const open = el.classList.toggle('open'); b.setAttribute('aria-expanded', open);
            b.setAttribute('aria-label', open ? 'Put the drawing back down' : 'Lift the drawing: something is written underneath');
            if (open) { el.style.zIndex = ++zTop; if (!found.has(key)) { found.add(key); window.gemFound && gemFound('notebook'); count(); } }
            else setTimeout(() => { if (!el.classList.contains('open')) el.style.zIndex = ''; }, 800); }); });
      }
      function render() { $('#pL').innerHTML = pageHTML(cur, 'L'); $('#pR').innerHTML = pageHTML(cur, 'R');
        bind($('#pL'), cur, 'L', () => stage.k); bind($('#pR'), cur, 'R', () => stage.k); count(); warm(cur); }
      // the pictures on the spreads either side are fetched and decoded ahead, so a turning page never waits for them
      const warmed = new Set();
      const warm = s => { const go = () => [s - 1, s + 1].forEach(n => SP[n] && ['L', 'R'].forEach(k => SP[n][k].forEach(it => { if (!it.src || warmed.has(it.src)) return; warmed.add(it.src);
        const im = new Image(); im.src = it.src; im.decode && im.decode().catch(() => {}); })));
        'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 400); };
      // phones: a notepad bound at the top. Swipe a page up (or tap it) and it flips over the spiral; swipe down to bring the last one back
      const PG = SP.flatMap((_, s) => ['L', 'R'].map(side => [s, side])), PH = H + 34;   // every page in order; 34 px for the spiral on top
      let pcur = p0, pbusy = false;
      const sheet = (i, cls) => { const [s, side] = PG[i]; return `<div class="nbk-pp ${cls}" data-i="${i}"><div class="nbk-page nbk-ppf ${side}" data-s="${s}" data-side="${side}">${pageHTML(s, side)}<i class="nbk-ppshade"></i></div><div class="nbk-ppb"></div></div>`; };
      function renderPhone() {
        const box = $('#nbkPages'), k = () => box.clientWidth / W;
        box.innerHTML = `<div class="nbk-pstage"><div class="nbk-pcover"></div><div class="nbk-pedge"></div><div class="nbk-pstack">
          ${PG[pcur + 1] ? sheet(pcur + 1, 'under') : ''}${sheet(pcur, 'front')}</div>
          <svg class="nbk-prings" viewBox="0 0 520 44" aria-hidden="true">${Array.from({ length: 13 }, (_, i) => { const x = 32 + i * 38;
            return `<circle cx="${x}" cy="40" r="3.6" fill="#cdbf9f"/><path d="M${x - 1} 40 C${x - 3} 22 ${x - 2} 8 ${x + 6} 6 C${x + 12} 5 ${x + 13} 12 ${x + 12} 18" fill="none" stroke="#2a2b30" stroke-width="5" stroke-linecap="round"/><path d="M${x + 3} 10 C${x + 6} 8 ${x + 8} 9 ${x + 9} 12" stroke="rgba(255,255,255,.4)" stroke-width="1.4" fill="none" stroke-linecap="round"/>`; }).join('')}</svg></div>`;
        const st = $('.nbk-pstage', box); box.style.height = PH * k() + 'px'; st.style.transform = `scale(${k()})`;
        $$('.nbk-ppf', box).forEach(pg => bind(pg, +pg.dataset.s, pg.dataset.side, () => k()));
        count();
        // swipe (or drag) up to flip the page over the spiral, down to bring the previous one back; a tap turns forward
        const stack = $('.nbk-pstack', st);
        stack.onpointerdown = e => {
          if (pbusy || e.button > 0 || e.target.closest('.nbk-flap, a, .nbk-flapwrap.open')) return;
          const y0 = e.clientY, x0 = e.clientX, t0 = performance.now(), hpx = PH * k(); let mode = null, page = null, ang = 0;
          const mv = ev => { const dy = ev.clientY - y0, dx = ev.clientX - x0;
            if (!mode) { if (Math.abs(dy) < 8) return; if (Math.abs(dx) > Math.abs(dy)) { end(); return; }
              mode = dy < 0 ? 'fwd' : 'back';
              if (mode === 'fwd' && !PG[pcur + 1]) { mode = null; return; }
              if (mode === 'back') { if (!pcur) { mode = null; return; } stack.insertAdjacentHTML('beforeend', sheet(pcur - 1, 'flipper back-in')); page = stack.lastElementChild; bind($('.nbk-ppf', page), PG[pcur - 1][0], PG[pcur - 1][1], () => k()); }
              else page = $('.front', stack);
              page.classList.add('flipping'); }
            ang = mode === 'fwd' ? Math.max(0, Math.min(180, -dy / hpx * 200)) : Math.max(0, Math.min(180, 180 - dy / hpx * 200));
            setAng(page, ang); };
          const end = ev => { stack.removeEventListener('pointermove', mv); stack.removeEventListener('pointerup', end); stack.removeEventListener('pointercancel', end);
            if (!mode) { if (ev && ev.type === 'pointerup' && performance.now() - t0 < 400 && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8 && !ev.target.closest('.nbk-pic, .nbk-flapwrap')) flip(1); return; }
            const fast = performance.now() - t0 < 300;
            if (mode === 'fwd') animAng(page, ang, ang > 70 || fast ? 180 : 0, ang > 70 || fast ? () => { pcur++; renderPhone(); } : () => page.classList.remove('flipping'));
            else animAng(page, ang, ang < 110 || fast ? 0 : 180, ang < 110 || fast ? () => { pcur--; renderPhone(); } : () => page.remove()); };
          stack.addEventListener('pointermove', mv); stack.addEventListener('pointerup', end); stack.addEventListener('pointercancel', end); };
      }
      const setAng = (page, a) => { page.style.transform = `rotateX(${a}deg)`; const sh = $('.nbk-ppshade', page); if (sh) sh.style.opacity = Math.min(.55, Math.sin(a * Math.PI / 180) * .6).toFixed(3);
        page.style.opacity = a > 150 ? Math.max(0, (180 - a) / 30).toFixed(3) : 1; };
      const animAng = (page, from, to, done) => { if (reduce) { done(); return; } pbusy = true; const t0 = performance.now(), ms = 120 + Math.abs(to - from) * 2.4;
        const step = now => { const q = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - q, 3); setAng(page, from + (to - from) * e); if (q < 1) requestAnimationFrame(step); else { pbusy = false; done(); } };
        requestAnimationFrame(step); };
      const flip = dir => { if (pbusy) return; const st = $('#nbkPages .nbk-pstack'); if (!st) return;
        if (dir > 0 && PG[pcur + 1]) { const page = $('.front', st); page.classList.add('flipping'); animAng(page, 0, 180, () => { pcur++; renderPhone(); }); }
        if (dir < 0 && pcur) { st.insertAdjacentHTML('beforeend', sheet(pcur - 1, 'flipper back-in')); const page = st.lastElementChild; page.classList.add('flipping'); setAng(page, 180); animAng(page, 180, 0, () => { pcur--; renderPhone(); }); } };
      // ---- turn the page: the outer part folds over along a crease that follows the pointer ----
      const shade = $('.nbk-shade', stage), sx = shade.getContext('2d');
      const mul = (A, B) => [A[0]*B[0]+A[2]*B[1], A[1]*B[0]+A[3]*B[1], A[0]*B[2]+A[2]*B[3], A[1]*B[2]+A[3]*B[3], A[0]*B[4]+A[2]*B[5]+A[4], A[1]*B[4]+A[3]*B[5]+A[5]];
      const ap = (A, [x, y]) => [A[0]*x + A[2]*y + A[4], A[1]*x + A[3]*y + A[5]];
      const clipHalf = (poly, M, n, keepPos) => { const f = p => ((p[0]-M[0])*n[0] + (p[1]-M[1])*n[1]) * (keepPos ? 1 : -1), out = [];
        for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i+1) % poly.length], fa = f(a), fb = f(b);
          if (fa >= 0) out.push(a); if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t]); } }
        return out; };
      let T = null, peek = null;
      function startTurn(dir) {
        const to = cur + dir; if (!SP[to]) return null;
        const side = dir > 0 ? 'R' : 'L', other = dir > 0 ? 'L' : 'R', page = $('#p' + side);
        const under = document.createElement('div'); under.className = 'nbk-page nbk-under-page ' + side; under.innerHTML = pageHTML(to, side); under.style.zIndex = 0; page.before(under); page.style.zIndex = 1;   // own layers, so nothing on the next page shows through
        const flap = document.createElement('div'); flap.className = 'nbk-page nbk-turning ' + other; flap.innerHTML = pageHTML(to, other); stage.append(flap);
        stage.classList.add('turning');   // the pages get layers of their own while one turns: each frame then only moves and re-clips them
        T = { dir, to, page, under, flap, L2S: dir > 0 ? [1, 0, 0, 1, RX, TOP] : [-1, 0, 0, 1, LX + W, TOP], C2L: dir > 0 ? [-1, 0, 0, 1, W, 0] : [1, 0, 0, 1, 0, 0], C: [W, H], P: [W, H] };
        return T; }
      function setFold([px, py]) {
        const t = T, C = t.C;
        for (const sy of [0, H, C[1]]) { const r = Math.hypot(C[0], C[1] - sy), dd = Math.hypot(px, py - sy); if (dd > r) { px = px * r / dd; py = sy + (py - sy) * r / dd; } }   // the sheet stays on its spine
        t.P = [px, py];
        const d = [C[0] - px, C[1] - py], len = Math.hypot(...d), rect = [[0, 0], [W, 0], [W, H], [0, H]];
        sx.clearRect(0, 0, 1100, 760);
        if (len < .5) { t.page.style.clipPath = ''; t.flap.style.clipPath = 'polygon(0 0,0 0,0 0)'; return; }
        const n = [d[0] / len, d[1] / len], M = [(C[0] + px) / 2, (C[1] + py) / 2];
        const front = clipHalf(rect, M, n, false), folded = clipHalf(rect, M, n, true);
        t.page.style.clipPath = `polygon(${front.map(p => t.dir > 0 ? p : [W - p[0], p[1]]).map(p => `${p[0]}px ${p[1]}px`).join(',')})`;
        const R = [1 - 2*n[0]*n[0], -2*n[0]*n[1], -2*n[0]*n[1], 1 - 2*n[1]*n[1]], Rf = [R[0], R[1], R[2], R[3], M[0] - (R[0]*M[0] + R[2]*M[1]), M[1] - (R[1]*M[0] + R[3]*M[1])];
        t.flap.style.transform = `matrix(${mul(t.L2S, mul(Rf, t.C2L)).map(v => +v.toFixed(5)).join(',')})`;
        t.flap.style.clipPath = `polygon(${folded.map(p => ap(t.C2L, p)).map(p => `${p[0]}px ${p[1]}px`).join(',')})`;
        const flapS = folded.map(p => ap(t.L2S, ap(Rf, p))), foldA = ap(t.L2S, M), nS = [n[0] * (t.dir > 0 ? 1 : -1), n[1]];
        const g = sx.createLinearGradient(foldA[0], foldA[1], foldA[0] - nS[0] * len * .5, foldA[1] - nS[1] * len * .5);
        g.addColorStop(0, 'rgba(60,40,20,.28)'); g.addColorStop(.25, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(60,40,20,.06)');
        sx.beginPath(); flapS.forEach((p, i) => i ? sx.lineTo(...p) : sx.moveTo(...p)); sx.closePath(); sx.fillStyle = g; sx.fill();
        const back = folded.map(p => ap(t.L2S, p)), g2 = sx.createLinearGradient(foldA[0], foldA[1], foldA[0] + nS[0] * 40, foldA[1] + nS[1] * 40);
        g2.addColorStop(0, 'rgba(60,40,20,.32)'); g2.addColorStop(1, 'rgba(60,40,20,0)');
        sx.beginPath(); back.forEach((p, i) => i ? sx.lineTo(...p) : sx.moveTo(...p)); sx.closePath(); sx.fillStyle = g2; sx.fill(); }
      function endTurn(done) { const t = T; T = null; sx.clearRect(0, 0, 1100, 760); stage.classList.remove('turning'); t.under.remove(); t.flap.remove(); t.page.style.clipPath = ''; t.page.style.zIndex = '';
        if (done) { cur = t.to; render(); } }
      function animateTo(target, ms, done) { const from = T.P.slice(), t0 = performance.now();
        if (reduce) { endTurn(done); return; }
        const step = now => { const q = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - q, 3), lift = Math.sin(Math.PI * e) * (done ? 110 : 30);
          setFold([from[0] + (target[0] - from[0]) * e, from[1] + (target[1] - from[1]) * e - lift]);
          if (q < 1) requestAnimationFrame(step); else endTurn(done); };
        requestAnimationFrame(step); }
      const EDGE = 26;
      function edgeAt(e) { const [x, y] = local(e);
        for (const dir of [1, -1]) { if (!SP[cur + dir]) continue;
          const lx = dir > 0 ? x - RX : LX + W - x, ly = y - TOP;
          if (lx < W * .35 || lx > W + 10 || ly < -10 || ly > H + 10) continue;
          if (lx > W - EDGE) return { dir, C: [W, Math.max(0, Math.min(H, ly))] };
          if (ly < EDGE) return { dir, C: [lx, 0] };
          if (ly > H - EDGE) return { dir, C: [lx, H] }; }
        return null; }
      const toLocal = (ev, dir) => { const [x, y] = local(ev); return dir > 0 ? [x - RX, y - TOP] : [LX + W - x, y - TOP]; };
      let peekQ = 0, peekE = null;   // the hover lift is worked out at most once a frame, however fast the mouse reports
      stage.addEventListener('pointermove', e => { if (e.buttons || mob.matches) return; peekE = e; if (!peekQ) peekQ = requestAnimationFrame(() => { peekQ = 0; peekAt(peekE); }); });
      const peekAt = e => {   // near an edge the paper lifts a little, inviting you to grab it
        const h = edgeAt(e); stage.style.cursor = h ? 'grab' : '';
        if (T && !peek) return;
        if (h && (!peek || peek.dir !== h.dir)) { if (peek) endTurn(false); startTurn(h.dir); peek = h; }
        if (!h && peek) { endTurn(false); peek = null; return; }
        if (peek) { T.C = h.C; const p = [h.C[0] - (h.C[0] >= W - 1 ? 22 : 8), h.C[1] + (h.C[1] <= 0 ? 22 : h.C[1] >= H ? -22 : 0)]; setFold(p); } };
      stage.addEventListener('pointerleave', () => { if (peekQ) { cancelAnimationFrame(peekQ); peekQ = 0; } if (peek) { endTurn(false); peek = null; } });
      stage.addEventListener('pointerdown', e => {   // a click turns the page; a drag holds it, and turns it if you let go past halfway
        if (e.button) return; const h = edgeAt(e); if (!h) return;
        if (peek) { endTurn(false); peek = null; } else if (T) return;
        e.preventDefault(); stage.setPointerCapture(e.pointerId); stage.style.cursor = 'grabbing';
        startTurn(h.dir); T.C = h.C;
        const x0 = e.clientX, y0 = e.clientY, t0 = performance.now(); let moved = false;
        const mv = ev => { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 6) moved = true; setFold(toLocal(ev, h.dir)); }; mv(e);
        const up = () => { stage.removeEventListener('pointermove', mv); stage.removeEventListener('pointerup', up); stage.style.cursor = '';
          const click = !moved && performance.now() - t0 < 500, done = click || T.P[0] < T.C[0] * .45;
          animateTo(done ? [-T.C[0], T.C[1]] : T.C.slice(), click ? 650 : done ? 460 : 260, done); };
        stage.addEventListener('pointermove', mv); stage.addEventListener('pointerup', up); });
      const turn = dir => { if (mob.matches) { flip(dir); return; } if (T && peek) { endTurn(false); peek = null; } if (T || !startTurn(dir)) return; setFold([W - 2, H - 2]); animateTo([-W, H], 700, true); };
      addEventListener('keydown', e => { if (e.target.closest && e.target.closest('input, textarea')) return; if (e.key === 'ArrowRight' || (mob.matches && e.key === 'ArrowDown')) turn(1); if (e.key === 'ArrowLeft' || (mob.matches && e.key === 'ArrowUp')) turn(-1); });
      const layout = () => { if (mob.matches) renderPhone(); else { $('#nbkPages').innerHTML = ''; render(); } fit(); };
      mob.addEventListener('change', layout); new ResizeObserver(fit).observe(app); layout();
    },

    /* ---------- arcade: the two game projects ---------- */
    games() {
      document.title = 'Games | ' + P.short; document.body.classList.add('arcade');
      const games = S.projects.filter(p => p.tags.includes('games'));
      set(`<div class="wrap" style="padding-top:clamp(28px,5vw,64px)">${crumbs([['Projects', 'projects.html'], ['Games']])}
        <div class="cabinet">
          <h1>SELECT YOUR GAME</h1>
          <div class="carts">${games.map((p, i) => `<a class="cart" href="project.html?id=${p.id}"><div class="p1">PLAYER ${i + 1}</div>
            <div class="label">${p.cardVideo ? `<video class="card-clip" poster="${p.img}" muted loop playsinline preload="none" aria-hidden="true"><source src="${p.cardVideo.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${p.cardVideo}" type="video/mp4"></video>` : `<img src="${imgOf(p, 'art', 4 / 3)}" alt="">`}</div><h2>${esc(p.title.toUpperCase())}</h2><p>${esc(p.summary)}</p></a>`).join('')}</div>
          <p class="pixel coin-row"><button id="coin" class="pixel" aria-expanded="false" aria-controls="tt-section"><span class="blink">INSERT COIN</span><span class="coin-door" aria-hidden="true"><i class="coin"></i><i class="slot"></i></span></button></p>
          <section class="tt-section" id="tt-section" aria-labelledby="tt-h" hidden><h1 id="tt-h">PLAY A ROUND</h1>
            <p class="tt-intro">The game that started <a href="project.html?id=rotatris">Rotatris</a>, but here you rotate with a key instead of a giant controller.</p>
            <div class="tt" id="tetris"></div></section></div>
          <p style="margin-top:24px">${back} <a class="chip" href="projects.html">All projects</a></p></div>`);
      // SURPRISE: the Konami code (↑↑↓↓←→←→ B A) makes the cabinet glow in rainbow colours
      // SURPRISE: the game hides behind INSERT COIN. A coin switches the screen on; later coins take you back to it
      let on = false;
      // hovering shows a coin over a slot; a click drops the coin in, and then the screen switches on
      const coin = $('#coin'); let dropping = false;
      coin.onclick = () => { if (dropping) return;
        if (reduce) { insert(); return; }
        dropping = true; coin.classList.remove('inserting'); void coin.offsetWidth; coin.classList.add('inserting');
        setTimeout(() => { dropping = false; insert(); }, 560);
        setTimeout(() => coin.classList.remove('inserting'), 1100); };
      const insert = () => { const sec = $('#tt-section');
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
      document.title = 'Clothing | ' + P.short;
      // a gallery per section, like the art walls: tiles open large, the films play while on screen
      const C = S.clothing, tile = (it, si, k) => `<button type="button" class="piece cl-piece${it.size ? ' is-' + it.size : ''}${it.clip ? ' clip' : ''}" data-s="${si}" data-k="${k}" aria-label="${esc(it.cap)}">${it.clip
          ? `<video muted loop playsinline preload="none" poster="${it.src}"><source src="${it.clip.replace(/\.mp4(\?|$)/, '.webm$1')}" type="video/webm"><source src="${it.clip}" type="video/mp4"></video>`
          : `<img src="${it.src}" alt="${esc(it.cap)}" loading="lazy" decoding="async">`}<span class="piece-cap"><b>${esc(it.cap)}</b>${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</span></button>`;
      set(`${head('The clothes rack', 'Clothing &amp; textiles', C.intro, back)}
        <div class="wrap">${C.sections.map((sec, si) => `<section class="cloth-sec" id="${sec.id}"><div class="cloth-head"><h2>${esc(sec.heading)}</h2><p>${esc(sec.text)}</p>
            ${sec.link ? `<a class="chip" href="${sec.link[1]}">${esc(sec.link[0])} →</a>` : ''}</div>
            <div class="cl-box"><div class="cl-grid" style="--cols:${sec.cols || 4}">${sec.items.map((it, k) => tile(it, si, k)).join('')}</div></div></section>`).join('')}</div>`);
      const lists = C.sections.map(sec => sec.items.map(it => ({ src: it.src, videoSrc: it.clip, title: it.cap, caption: it.sub ? ' ' + it.sub : '' })));
      $$('.cl-piece', app).forEach(b => b.addEventListener('click', () => lightbox(lists[+b.dataset.s], +b.dataset.k)));
      deepOpen($$('.cl-piece', app));
      const vids = $$('.cl-piece video', app); vids.forEach(v => v.muted = true);
      if (!reduce && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const pr = e.target.play(); pr && pr.catch(() => {}); } else e.target.pause(); }), { threshold: .4 });
        vids.forEach(v => io.observe(v)); }
    },

    /* ---------- camera ---------- */
    photo() {
      document.title = 'Photography | ' + P.short;
      const work = S.experience.filter(j => j.tags.includes('photo'));
      set(`${head('The camera', 'Photography', S.photo.intro, back)}
        <div class="wrap">${S.photo.photosHeading ? `<h2 class="photo-h">${esc(S.photo.photosHeading)}</h2>` : ''}<div class="masonry clean">${tiles(S.photo.photos, 'photo', { capIn: true })}</div>
          <section class="p-section"><div><h2>Photography &amp; social media at work</h2></div><div>
            ${work.map(j => `<h3>${esc(j.role)}, ${esc(j.place)}</h3><p>${esc(j.summary)}</p>${j.bullets ? `<ul>${j.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
              ${j.page ? `<p><a href="job.html?id=${j.id}" style="font-weight:800">More about this job →</a></p>` : ''}`).join('')}
            </div></section></div>
        <div class="flash" aria-hidden="true"></div>`);
      bindLightbox(app, S.photo.photos, 'photo'); twoWay(app);
      // SURPRISE: a camera-flash every time a photo is opened
      document.addEventListener('lightbox:open', () => { window.gemFound && gemFound('camera'); if (!reduce) $('.flash').animate([{ opacity: .9 }, { opacity: 0 }], { duration: 450, easing: 'ease-out' }); });
    },

    /* ---------- business card: CV ---------- */
    cv() {
      document.title = 'CV | ' + P.short;
      const work = S.experience.filter(j => j.kind === 'work'), edu = S.experience.filter(j => j.kind === 'education' && !j.noCv);
      set(`<header class="page-head wrap no-print">${back}<div class="eyebrow" style="margin-top:28px">The business card</div><h1>CV</h1>
          <p class="chips"><a class="btn" ${P.cvPdf ? `href="${esc(P.cvPdf)}" download` : 'aria-disabled="true"'}>Download CV (PDF)${P.cvPdf ? '' : ' (soon)'}</a>
          <a class="btn ghost" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>${P.email ? `<a class="btn ghost" href="mailto:${esc(P.email)}">Email me</a>` : ''}
          <button class="btn ghost" onclick="print()">Print</button></p></header>
        <div class="wrap"><article class="cv flip-in"><div class="cv-grid">
          <aside><h1 style="font-size:40px">${esc(P.name)}</h1><p class="hand" style="font-size:24px;margin-top:-6px">${esc(P.titles.join(' · '))}</p>
            <p>${esc(P.cvSummary || P.intro)}</p><p><b>Contact</b><br>${P.email ? `<a href="mailto:${esc(P.email)}">${esc(P.email)}</a><br>` : ''}${P.linkedin && /\/in\//.test(P.linkedin) ? `<a href="${esc(P.linkedin)}">${esc(P.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a><br>` : ''}${esc(P.location)}</p>
            ${Object.entries(S.skills).map(([k, v]) => `<h2>${esc(k)}</h2><p class="chips cv-skills">${v.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</p>`).join('')}</aside>
          <div><h2>Experience</h2>${work.map(j => `<div class="item"><b>${esc(j.place)}, ${esc(j.role)}</b><small>${years(j)}</small><p style="margin:4px 0 0">${esc(j.cv || j.summary)}</p></div>`).join('')}
            <h2>Education</h2>${edu.map(j => `<div class="item"><b>${esc(j.role)}, ${esc(j.place)}</b><small>${years(j)}</small><p style="margin:4px 0 0">${esc(j.cv || j.summary)}</p></div>`).join('')}
          </div></div>
          <section class="cv-more"><p class="cv-runhead" aria-hidden="true">${esc(P.name)} · CV, page 2</p>
            ${(S.recognition || []).length ? `<h2>Recognition</h2>${S.recognition.map(([t, d, u]) => `<div class="item"><b>${u ? `<a href="${u}">${esc(t)}</a>` : esc(t)}</b><p style="margin:4px 0 0">${esc(d)}</p></div>`).join('')}` : ''}
            <h2>Selected projects</h2><div class="cv-projects">${S.projects.filter(p => p.featured && !p.placeholder).sort((a, b) => a.order - b.order).map(p => { const out = (p.inShort || []).find(x => x[0] === 'Outcome');
              return `<div class="item"><b><a href="project.html?id=${p.id}">${esc(p.title)}</a></b><small>${p.year} · ${esc(p.type)}</small>${out ? `<p style="margin:4px 0 0">${esc(out[1])}</p>` : ''}</div>`; }).join('')}</div>
          </section></article></div>`);
    },

    /* ---------- phone: contact ---------- */
    contact() {
      document.title = 'Contact | ' + P.short;
      const C = S.contact || {}, now = ((S.about || {}).now || {}).items || [];
      const openTo = (now.find(x => x[0] === 'Open to') || [])[1] || '';
      const icon = {
        mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M4 7.5l8 6 8-6"/></svg>',
        in: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.6v.1M11.5 16.5v-3.4c0-1.6 1-2.6 2.3-2.6s2.2 1 2.2 2.6v3.4M11.5 10.5v6"/></svg>',
        ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.1"/></svg>',
        cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h7.5l4 4v13h-11.5z"/><path d="M13.5 3.5v4.5h4.5M9.5 12.5h5M9.5 16h5"/></svg>',
        pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
        open: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.3 12.3l2.5 2.5 5-5.3"/></svg>' };
      const cvLink = P.cvPdf ? `<a href="${esc(P.cvPdf)}" download>Download my CV (PDF)</a>` : `<a href="cv.html">Read my CV</a>`;
      set(`${head('The phone', 'Say hi', 'Questions, projects, collaborations or just a nice word. I read everything.', back)}
        <div class="wrap"><div class="contact-desk">
          <div class="phone-obj">
            <div class="phone-body">
              <div class="phone-screen">
                <div class="phone-status" aria-hidden="true"><span class="ps-time">9:41</span><span class="ps-cam"></span>
                  <span class="ps-sys"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".6"/><rect x="5" y="5.5" width="3" height="6.5" rx=".6"/><rect x="10" y="3" width="3" height="9" rx=".6"/><rect x="15" y="0" width="3" height="12" rx=".6"/></svg>
                    <svg viewBox="0 0 26 12"><rect x=".75" y=".75" width="21" height="10.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="3" width="13" height="6" rx="1.4"/><rect x="23" y="4" width="2" height="4" rx="1"/></svg></span></div>
                <form class="pm" id="pm" novalidate>
                  <div class="pm-to"><span class="pm-photo"><img src="media/about/avatar.webp" alt="" width="58" height="58"><i class="pm-hearts" aria-hidden="true"></i></span>
                    <div><small>To</small><b>${esc(P.short)}</b></div></div>
                  <fieldset class="pm-about"><legend>What's it about?</legend>
                    ${(C.topics || []).map((t, i, a) => `<label><input type="radio" name="about" value="${i}"${i === Math.max(0, a.findIndex(x => x.default)) ? ' checked' : ''}><span>${esc(t.label)}</span></label>`).join('')}</fieldset>
                  <label class="sr-only" for="pm-msg">Your message</label>
                  <textarea id="pm-msg" placeholder="${esc(((C.topics || []).find(x => x.default) || (C.topics || [])[0] || {}).placeholder || 'Write a message…')}"></textarea>
                  <div class="pm-from"><label class="sr-only" for="pm-name">Your name</label><input id="pm-name" type="text" autocomplete="name" placeholder="Your name">
                    <label class="sr-only" for="pm-mail">Your email</label><input id="pm-mail" type="email" autocomplete="email" inputmode="email" placeholder="Your email"></div>
                  <p class="pm-note" id="pm-note" aria-live="polite"></p>
                  <button type="submit" class="pm-send" id="pm-send">Send <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button>
                </form>
                <div class="home-bar" aria-hidden="true"></div>
              </div>
            </div>
          </div>
          <div class="card-obj">
            <div class="bizcard">
              <div class="bc-name"><b>${esc(P.short)}</b><span>creative human</span></div>
              <ul class="bc-rows">
                ${P.email ? `<li>${icon.mail}<a href="mailto:${esc(P.email)}">${esc(P.email)}</a><button type="button" class="bc-copy" data-copy="${esc(P.email)}">Copy</button></li>` : ''}
                <li>${icon.in}<a href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></li>

                <li>${icon.cv}${cvLink}</li>
                <li>${icon.pin}<span>Based in ${esc(P.location || '')}</span></li>
                ${openTo ? `<li>${icon.open}<span>Open to ${esc(openTo.charAt(0).toLowerCase() + openTo.slice(1))}</span></li>` : ''}
              </ul>
            </div>
          </div>
        </div>
        <p class="contact-coda">${esc(C.coda || '')}</p></div>`);

      // ---- the status bar shows the visitor's own time
      const tm = $('.ps-time'), tick = () => { const d = new Date(); tm.textContent = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
      tick(); setInterval(tick, 20000);

      // ---- copy the email address
      $$('.bc-copy', app).forEach(b => b.addEventListener('click', () => {
        const done = () => { b.textContent = 'Copied!'; b.classList.add('ok'); setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('ok'); }, 1800); };
        (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(done, () => {
          const t = document.createElement('textarea'); t.value = b.dataset.copy; document.body.append(t); t.select();
          try { document.execCommand('copy'); done(); } catch (e) {} t.remove(); }); }));

      // ---- the phone: a short message that opens in the visitor's own mail app, everything filled in
      const form = $('#pm'), msgBox = $('#pm-msg'), nameBox = $('#pm-name'), mailBox = $('#pm-mail'), note = $('#pm-note'), send = $('#pm-send');
      // a real photo of me on the phone (the drawn face is already the logo). SURPRISE (hidden gem): little hearts float up when you are about to send
      const hearts = $('.pm-hearts'); let heartT;
      const love = (n, big) => { if (reduce) return; for (let k = 0; k < n; k++) setTimeout(() => { const h = document.createElement('b'); h.textContent = '\u2665';
          h.style.setProperty('--x', ((Math.random() - .5) * (big ? 90 : 40)).toFixed(0) + 'px'); h.style.setProperty('--s', (big ? 1 : .7) + Math.random() * .5);
          hearts.append(h); setTimeout(() => h.remove(), 1600); }, k * (big ? 90 : 160)); };
      const T = C.topics || [], topic = () => T[+((form.querySelector('input[name=about]:checked') || {}).value || 0)] || {};
      form.addEventListener('change', e => { if (e.target.name !== 'about') return; const t = topic();
        msgBox.placeholder = t.placeholder || 'Write a message…'; });
      form.addEventListener('submit', e => { e.preventDefault();
        const msg = msgBox.value.trim(), name = nameBox.value.trim(), email = mailBox.value.trim();
        if (!msg) { note.textContent = 'Write a few words first.'; msgBox.focus(); return; }
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { note.textContent = 'That email doesn\'t look quite right.'; mailBox.focus(); return; }
        const t = topic(), subject = (t.subject || 'Hello') + (name ? ' from ' + name : '');
        const body = msg + (name || email ? '\n\n' + name + (email ? ' (' + email + ')' : '') : '');
        love(9, true); window.gemFound && gemFound('phone');
        if (P.email) { note.textContent = 'Your mail app opens with everything filled in. Just press send there.';
          location.href = `mailto:${P.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; return; }
        // no email address yet: the message is copied and LinkedIn opens, ready to paste it in a message to me
        window.open(P.linkedin, '_blank', 'noopener');
        const ok = () => { note.textContent = 'Your message is copied. Paste it in a message to me on LinkedIn, which just opened in a new tab.'; };
        (navigator.clipboard ? navigator.clipboard.writeText(subject + '\n\n' + body) : Promise.reject()).then(ok, () => {
          note.textContent = 'LinkedIn just opened in a new tab. Send me your message there.'; }); });
      const hover = on => { clearInterval(heartT); if (on) { love(2); heartT = setInterval(() => love(1), 700); } };
      send.addEventListener('pointerenter', () => hover(true)); send.addEventListener('focus', () => hover(true));
      send.addEventListener('pointerleave', () => hover(false)); send.addEventListener('blur', () => hover(false));
    },

    /* ---------- Freyja: about ---------- */
    about() {
      document.title = 'About | ' + P.short;
      const A = S.about, para = arr => arr.map(t => `<p>${esc(t)}</p>`).join('');
      const cols = [['#f2c46b', 'var(--ink)'], ['#3a5fa0', '#fffaf0'], ['#e07a3a', '#fffaf0'], ['#efdcb6', 'var(--ink)'], ['#2f6b4f', '#fffaf0'], ['#c23a2b', '#fffaf0']];   // room colours: moon, shirt, sky, desk, window frame, binder
      // the wall: real pieces where I have them, honest labelled gaps where I don't (yet)
      const tilt = i => [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1, 3, -3][i % 11];
      const pin = (w, i) => typeof w === 'string'
        ? `<li class="pin todo" style="--r:${tilt(i)}deg"><img class="me-sleepy" src="img/me/sleepy.webp" alt="" loading="lazy"><span>To come</span><p>${esc(w)}</p></li>`
        : w.loop   // a short silent film that plays by itself while it is on screen
          ? `<li class="pin" style="--r:${tilt(i)}deg">${w.href ? `<a class="pin-loop" href="${w.href}">` : '<div class="pin-loop">'}<video muted loop playsinline data-auto preload="none" poster="${w.src}" aria-label="${esc(w.cap)}"><source src="${w.loop.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${w.loop}" type="video/mp4"></video>${w.href ? '</a>' : '</div>'}<p>${esc(w.cap)}</p></li>`
        : `<li class="pin" style="--r:${tilt(i)}deg">${w.href ? `<a href="${w.href}">` : `<button type="button" class="pin-open" data-src="${w.src}">`}<img src="${w.src}" alt="${esc(w.cap)}" loading="lazy" width="${w.w}" height="${w.h}">${w.clip ? '<span class="pin-play" aria-hidden="true">▶</span>' : ''}${w.href ? '</a>' : '</button>'}<p>${esc(w.cap)}</p></li>`;
      const q = A.people.quote;
      set(`<section class="page-head wrap">${back}<div class="about-hero" style="margin-top:28px">
            ${A.portrait ? `<figure class="portrait real-portrait"><img src="${A.portrait.src}" alt="Freyja" width="900" height="1200"><figcaption>${esc(A.portrait.cap)}</figcaption></figure>`
              : `<figure class="portrait todo-portrait"><div><img class="me-sleepy" src="img/me/sleepy.webp" alt="" style="width:46%"><span>To come</span><p>A photo of me</p></div><figcaption>that's me (soon)</figcaption></figure>`}
            <div><div class="eyebrow">About me</div><h1>Hi, I'm <span class="scribble">Freyja</span>.</h1><p class="motto">${esc(A.hello)}</p>${A.intro ? `<div class="about-intro">${para(A.intro)}</div>` : ''}</div></div></section>
        <div class="wrap about">
          ${A.now ? `<aside class="about-now"><div class="eyebrow">${esc(A.now.heading)}</div><dl>${A.now.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
            <p class="chips">${A.now.links.map(([t, u], k) => `<a class="${k ? 'btn ghost' : 'btn'}" href="${u}">${esc(t)}</a>`).join('')}</p></aside>` : ''}
          <section class="block people"><div class="people-grid${q ? '' : ' solo'}"><div><h2>${esc(A.people.heading)}</h2><div class="about-text">${para(A.people.text)}</div></div>
            ${q ? `<figure class="side-quote"><blockquote><p>“${esc(q.text)}”</p></blockquote><figcaption><b>${esc(q.name)}</b><span>${esc(q.role)}</span><span>Translated from Danish</span>
              <details><summary>Original wording</summary><p lang="da">“${esc(q.original)}”</p></details></figcaption></figure>` : ''}</div></section>
          <section class="block made" id="made">
            <h2>${esc(A.made.heading)}</h2>
            <div class="made-text"><div class="about-text made-before">${para(A.made.before)}</div><div class="about-text made-after">${para(A.made.after)}</div></div>
            <ul class="about-wall" aria-label="Some of the things I've made">${A.made.wall.map(pin).join('')}</ul></section>
          <section class="block mum"><div class="mum-card${A.mum.clip ? ' has-clip' : ''}"><div><h2>${esc(A.mum.heading)}</h2><div class="about-text">${para(A.mum.text)}</div></div>
            ${A.mum.clip ? `<figure class="mum-clip"><video muted loop playsinline data-auto preload="none" poster="${A.mum.clip.poster}"><source src="${A.mum.clip.src.replace(/\.mp4$/, '.webm')}" type="video/webm"><source src="${A.mum.clip.src}" type="video/mp4"></video>${A.mum.clip.cap ? `<figcaption>${esc(A.mum.clip.cap)}</figcaption>` : ''}</figure>` : ''}</div></section>
          <aside class="tools-note"><h2>${esc(A.tools.heading)}</h2>${[].concat(A.tools.text).map(t => `<p>${esc(t)}</p>`).join('')}<a href="${A.tools.link[1]}">${esc(A.tools.link[0])} <span aria-hidden="true">→</span></a></aside>
          <section class="block"><h2>A few things about me</h2>
            <ul class="traits">${A.traits.map(([t, d], i) => `<li style="--bg:${cols[i % cols.length][0]};--fg:${cols[i % cols.length][1]}"><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul></section>
          <section class="block words" aria-labelledby="words-h"><div class="eyebrow" id="words-h">A few words from people I've worked with</div>
            <div class="words-grid">${A.words.map(w => `<figure><blockquote><p>“${esc(w.text)}”</p></blockquote>
              <figcaption><b>${esc(w.name)}</b><span>${esc(w.role)}</span>${w.translated ? '<span>Translated from Danish</span>' : ''}
              ${w.href ? `<a href="${w.href}">${esc(w.hrefLabel || 'See the project →')}</a>` : ''}${w.pdf ? `<a href="${w.pdf}" target="_blank" rel="noopener">${esc(w.pdfLabel || 'Full recommendation')} <small>(PDF, in Danish)</small> ↗</a>` : ''}
              ${w.original ? `<details><summary>Original wording</summary><p lang="da">“${esc(w.original)}”</p></details>` : ''}</figcaption></figure>`).join('')}</div></section></div>`);
      // pieces on the wall without a page of their own open large; the lettering opens as a little series
      const wallBig = A.made.wall.filter(w => typeof w !== 'string' && !w.href && !w.loop).map(w => ({ src: w.src, videoSrc: w.clip, title: w.cap, caption: '' }));
      $$('.pin-open', app).forEach(b => b.addEventListener('click', () => lightbox(wallBig, Math.max(0, wallBig.findIndex(x => x.src === b.dataset.src)))));
      
    },

    /* the old spoilers address now leads to the spoilers inside Behind the portfolio */
    gems() { location.replace('behind.html#spoilers'); },

    /* ---------- behind the portfolio: the case-study layout, but not one of the projects ---------- */
    behind() { R.project(S.behind);
      // SPOILERS: where the hidden gems are, at the end of the story. Each answer stays covered until asked for
      const G = S.gems, ex = $('.cs-exits', app); if (!G || !ex) return; let n = 0;
      const got = window.gemsFound ? gemsFound() : [];
      ex.insertAdjacentHTML('beforebegin', `<section class="cs-block gems" id="spoilers"><div class="eyebrow">Hidden gems</div><h2>Little things to find</h2><p>${esc(G.intro)}</p>
        <p class="gems-count">${got.length ? `You have found ${got.length} of ${G.groups.reduce((n, g) => n + g.items.length, 0)}.` : 'You haven\'t found any yet.'}</p>
        ${G.groups.map(g => `<h3 class="gems-sub">${esc(g.title)}</h3><div class="gem-grid">${g.items.map(it => { n++; const f = got.includes(it.id);
          return `<article class="gem${f ? ' found' : ''}"><small>${f ? 'Found ✓' : 'Gem ' + n}</small><h3>${f ? esc(it.title) : '?'}</h3><p class="gem-hint">${esc(it.hint)}</p>
            ${f ? `<div class="gem-why">${[['Why it\'s here', it.idea], ['How it was made', it.made], ['How it looks', it.look]].filter(x => x[1]).map(([h, t]) => `<p><b>${h}</b>${esc(t)}</p>`).join('')}</div>`
              : `<button type="button" class="gem-show" aria-expanded="false">I give up, where is it?</button>
            <div class="gem-how" hidden><p>${esc(it.how)}</p>${it.href ? `<a href="${it.href}"${it.href === 'index.html' ? ' data-room' : ''}>Go and try it →</a>` : ''}</div>`}</article>`; }).join('')}</div>`).join('')}
        ${(G.details || []).length ? `<h3 class="gems-sub">Small details</h3><p class="gem-details-intro">Not gems: you'll run into these anyway.</p><ul class="gem-details">${G.details.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.text)}</li>`).join('')}</ul>` : ''}</section>`);
      const open = (b, on) => { b.setAttribute('aria-expanded', on); b.nextElementSibling.hidden = !on; b.textContent = on ? 'Hide it again' : 'I give up, where is it?'; b.closest('.gem').classList.toggle('open', on); };
      $$('.gem-show', app).forEach(b => b.addEventListener('click', () => open(b, b.getAttribute('aria-expanded') !== 'true')));
      if (location.hash === '#spoilers') setTimeout(() => $('#spoilers').scrollIntoView(), 60);
    }
  };
  (R[page] || (() => {}))();
  // clips on a page (data-auto) load nothing until they come on screen, then play; they pause when scrolled away.
  // (an autoplay attribute would make every clip download as the page opens, even ones far down)
  { const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { const v = e.target;
      if (e.isIntersecting) { const pr = v.play(); pr && pr.catch(() => { v.controls = true; }); } else v.pause(); }), { threshold: .25 });
    $$('video[data-auto]').forEach(v => { v.muted = true; if (still || !io) { v.controls = true; return; } io.observe(v); }); }
})();
