/* A small, complete Tetris for the Games page.
   Mount with  Tetris.mount(element)  — builds its own screen, side panel and touch controls.
   Default keys: ← → move · ↑ rotate · Z rotate back · ↓ soft drop · Space hard drop · P pause · Enter start.
   Keys can be remapped in the CONTROLS box; the mapping and the top-5 scores are kept in the visitor's browser. */
(function () {
  const COLS = 10, ROWS = 20;
  // colours from the room picture: moon, desk, sky, monstera, binder, shirt, rug
  const PIECES = {
    I: { c: '#f2c46b', s: [[0, 1], [1, 1], [2, 1], [3, 1]] },
    O: { c: '#efdcb6', s: [[1, 0], [2, 0], [1, 1], [2, 1]] },
    T: { c: '#e07a3a', s: [[1, 0], [0, 1], [1, 1], [2, 1]] },
    S: { c: '#4f9a72', s: [[1, 0], [2, 0], [0, 1], [1, 1]] },
    Z: { c: '#e0554a', s: [[0, 0], [1, 0], [1, 1], [2, 1]] },
    J: { c: '#6f93d6', s: [[0, 0], [0, 1], [1, 1], [2, 1]] },
    L: { c: '#f1ad93', s: [[2, 0], [0, 1], [1, 1], [2, 1]] }
  };
  const SIZE = { I: 4, O: 4, T: 3, S: 3, Z: 3, J: 3, L: 3 };
  const LINE_SCORE = [0, 100, 300, 500, 800];
  const ACTIONS = [['left', 'MOVE LEFT'], ['right', 'MOVE RIGHT'], ['rot', 'ROTATE'], ['rotb', 'ROTATE BACK'], ['down', 'SOFT DROP'], ['drop', 'HARD DROP'], ['pause', 'PAUSE']];
  const DEFAULT_KEYS = { left: 'ArrowLeft', right: 'ArrowRight', rot: 'ArrowUp', rotb: 'z', down: 'ArrowDown', drop: ' ', pause: 'p' };
  const TWO_STATE = { I: 1, S: 1, Z: 1 };   // these only have two real orientations: rotating toggles between them, so no press ever looks like it did nothing
  const keyName = k => ({ ' ': 'SPACE', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Escape: 'ESC', Enter: 'ENTER', Shift: 'SHIFT', Control: 'CTRL', Alt: 'ALT', Tab: 'TAB' })[k] || (k.length === 1 ? k.toUpperCase() : k.toUpperCase().slice(0, 6));
  const norm = k => k.length === 1 ? k.toLowerCase() : k;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  function mount(root) {
    root.innerHTML = `
      <div class="tt-screen"><canvas class="tt-board" aria-label="Tetris board" role="img"></canvas>
        <div class="tt-overlay"><img class="tt-me" src="img/me/wink-tongue.webp" alt="" hidden><p class="tt-title">TETRIS</p><p class="tt-msg">PRESS START</p><button class="tt-start" type="button">START</button>
</div></div>
      <aside class="tt-side">
        <div class="tt-box"><b>NEXT</b><canvas class="tt-next" width="96" height="64"></canvas></div>
        <div class="tt-box"><b>SCORE</b><span data-v="score">0</span></div>
        <div class="tt-box"><b>LINES</b><span data-v="lines">0</span></div>
        <div class="tt-box"><b>LEVEL</b><span data-v="level">1</span></div>
        <div class="tt-box"><b>HI</b><span data-v="hi">0</span></div>
        <button class="tt-pause" type="button" aria-label="Pause">II</button>
      </aside>
      <aside class="tt-help">
        <div class="tt-box tt-ctrl"><b>CONTROLS</b><p class="tt-hint">Click a key to change it</p><ul class="tt-map"></ul>
          <p class="tt-hint tt-fixed">ENTER start · ESC pause</p>
          <button class="tt-reset" type="button">RESET KEYS</button>
          <ul class="tt-touch"><li><i>◀ ▶</i>MOVE</li><li><i>⟳</i>ROTATE</li><li><i>▼</i>SOFT DROP</li><li><i>⤓</i>HARD DROP</li><li><i>II</i>PAUSE</li></ul></div>
        <div class="tt-box tt-bestbox"><b>BEST SCORES</b><ol class="tt-best"></ol></div>
      </aside>
      <div class="tt-pad" aria-label="Touch controls">
        <button data-k="left" aria-label="Move left">◀</button><button data-k="rot" aria-label="Rotate">⟳</button>
        <button data-k="right" aria-label="Move right">▶</button><button data-k="down" aria-label="Soft drop">▼</button>
        <button data-k="drop" aria-label="Hard drop">⤓</button></div>`;
    const cv = root.querySelector('.tt-board'), ctx = cv.getContext('2d');
    const nv = root.querySelector('.tt-next'), nctx = nv.getContext('2d');
    const me = root.querySelector('.tt-me'), ov = root.querySelector('.tt-overlay'), msg = root.querySelector('.tt-msg'), startBtn = root.querySelector('.tt-start');
    const val = k => root.querySelector(`[data-v="${k}"]`);
    let cell = 24, board, cur, next, bag = [], score, lines, level, state = 'idle', dropAcc = 0, last = 0, lockT = 0, clearing = null;
    // saved keys + top-5 scores (older single high score is carried over)
    let map = Object.assign({}, DEFAULT_KEYS); try { Object.assign(map, JSON.parse(store.get('fk-tetris-keys') || '{}')); } catch (e) {}
    let best = []; try { best = JSON.parse(store.get('fk-tetris-best') || '[]'); } catch (e) {}
    const oldHi = +(store.get('fk-tetris-hi') || 0); if (oldHi && !best.length) best = [{ s: oldHi, l: 0, d: '' }];
    let hi = best.length ? best[0].s : 0; val('hi').textContent = hi;
    let waiting = null;   // action whose key is being remapped
    function renderMap() {
      root.querySelector('.tt-map').innerHTML = ACTIONS.map(([a, label]) => `<li><span>${label}</span><button type="button" data-a="${a}" class="${waiting === a ? 'wait' : /^[←→↑↓]$/.test(keyName(map[a])) ? 'sym' : ''}" aria-label="${label}: ${keyName(map[a])}. Click to change">${waiting === a ? 'PRESS…' : keyName(map[a])}</button></li>`).join('');
    }
    function renderBest() {
      root.querySelector('.tt-best').innerHTML = best.length ? best.map(b => `<li><span>${String(b.s).padStart(6, '0')}</span><small>${b.d || ''}</small></li>`).join('') : '<li class="none">NO SCORES YET</li>';
    }
    function saveScore() {
      if (!score) return false; const d = new Date(); const entry = { s: score, l: lines, d: `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}` };
      best.push(entry); best.sort((a, b) => b.s - a.s); best = best.slice(0, 5); store.set('fk-tetris-best', JSON.stringify(best));
      const top = best[0] === entry; hi = best[0].s; val('hi').textContent = hi; renderBest(); return top;
    }
    renderMap(); renderBest();

    function size() {
      const w = root.querySelector('.tt-screen').clientWidth;
      cell = Math.max(12, Math.floor(w / COLS)); const dpr = devicePixelRatio || 1;
      cv.width = COLS * cell * dpr; cv.height = ROWS * cell * dpr; cv.style.width = COLS * cell + 'px'; cv.style.height = ROWS * cell + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nv.width = 96 * dpr; nv.height = 64 * dpr; nctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
    }
    const take = () => { if (!bag.length) { bag = Object.keys(PIECES); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } } return bag.pop(); };
    const make = t => ({ t, x: 3, y: t === 'I' ? -1 : 0, r: 0, cells: PIECES[t].s.map(p => p.slice()) });
    const rotate = (cells, n, dir) => cells.map(([x, y]) => dir > 0 ? [n - 1 - y, x] : [y, n - 1 - x]);
    const fits = (cells, x, y) => cells.every(([cx, cy]) => { const X = x + cx, Y = y + cy; return X >= 0 && X < COLS && Y < ROWS && (Y < 0 || !board[Y][X]); });

    function reset() {
      board = Array.from({ length: ROWS }, () => Array(COLS).fill(null)); bag = []; score = 0; lines = 0; level = 1;
      next = take(); spawn(); upd();
    }
    function spawn() { cur = make(next); next = take(); lockT = 0; drawNext(); if (!fits(cur.cells, cur.x, cur.y)) over(); }
    function upd() { val('score').textContent = score; val('lines').textContent = lines; val('level').textContent = level; }
    const speed = () => Math.max(60, 800 * Math.pow(0.82, level - 1));

    function move(dx, dy) { if (fits(cur.cells, cur.x + dx, cur.y + dy)) { cur.x += dx; cur.y += dy; if (dx) lockT = 0; return true; } return false; }
    function turn(dir) {
      if (cur.t === 'O') return;
      if (TWO_STATE[cur.t]) dir = cur.r ? -1 : 1;   // I, S, Z: flip between their two orientations
      const r = rotate(cur.cells, SIZE[cur.t], dir);
      // try in place, then nudge sideways, and only lift the piece as a last resort (lifting first made pieces jump)
      const kicks = [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1], [-1, -1], [1, -1]];
      for (const [kx, ky] of kicks) if (fits(r, cur.x + kx, cur.y + ky)) {
        cur.cells = r; cur.x += kx; cur.y += ky; cur.r = (cur.r + (dir > 0 ? 1 : 3)) % 4; if (TWO_STATE[cur.t]) cur.r %= 2; lockT = 0; return; }
    }
    function ghostY() { let y = cur.y; while (fits(cur.cells, cur.x, y + 1)) y++; return y; }
    function hard() { const g = ghostY(); score += 2 * (g - cur.y); cur.y = g; lock(); }
    function lock() {
      cur.cells.forEach(([cx, cy]) => { const Y = cur.y + cy; if (Y >= 0) board[Y][cur.x + cx] = PIECES[cur.t].c; });
      if (cur.cells.some(([, cy]) => cur.y + cy < 0)) return over();
      const full = board.map((r, i) => r.every(Boolean) ? i : -1).filter(i => i >= 0);
      if (full.length) { clearing = { rows: full, t: 0 }; score += LINE_SCORE[full.length] * level; lines += full.length; level = 1 + Math.floor(lines / 10); upd(); }
      else { upd(); spawn(); }
    }
    function finishClear() {
      clearing.rows.forEach(i => { board.splice(i, 1); board.unshift(Array(COLS).fill(null)); }); clearing = null; spawn();
    }
    function over() {
      state = 'over'; const top = saveScore();
      msg.innerHTML = top ? 'NEW HI-SCORE!' : 'GAME OVER'; startBtn.textContent = 'PLAY AGAIN'; me.hidden = false; ov.hidden = false; draw();   // she sticks her tongue out at you
    }
    function start() { reset(); state = 'play'; me.hidden = true; ov.hidden = true; last = performance.now(); dropAcc = 0; root.focus({ preventScroll: true }); requestAnimationFrame(loop); }
    function pause(on) {
      if (state === 'play' && on) { state = 'pause'; msg.textContent = 'PAUSED'; startBtn.textContent = 'RESUME'; ov.hidden = false; }
      else if (state === 'pause' && !on) { state = 'play'; ov.hidden = true; last = performance.now(); root.focus({ preventScroll: true }); requestAnimationFrame(loop); }
    }

    function loop(now) {
      if (state !== 'play') return;
      const dt = Math.min(100, now - last); last = now;
      if (clearing) { clearing.t += dt; if (clearing.t > 260) finishClear(); }
      else {
        dropAcc += dt;
        if (dropAcc >= speed()) { dropAcc = 0; if (!move(0, 1)) { lockT += speed(); } }
        if (!fits(cur.cells, cur.x, cur.y + 1)) { lockT += dt; if (lockT > 450) lock(); }
      }
      draw(); requestAnimationFrame(loop);
    }

    function block(c, x, y, s, col, alpha = 1) {
      c.globalAlpha = alpha; c.fillStyle = col; c.fillRect(x + 1, y + 1, s - 2, s - 2);
      c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x + 1, y + 1, s - 2, Math.max(2, s * .16));
      c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x + 1, y + s - 1 - Math.max(2, s * .14), s - 2, Math.max(2, s * .14)); c.globalAlpha = 1;
    }
    function draw() {
      const W = COLS * cell, H = ROWS * cell; ctx.fillStyle = '#0d1c36'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(159,176,208,.08)'; ctx.lineWidth = 1;
      for (let x = 1; x < COLS; x++) { ctx.beginPath(); ctx.moveTo(x * cell + .5, 0); ctx.lineTo(x * cell + .5, H); ctx.stroke(); }
      for (let y = 1; y < ROWS; y++) { ctx.beginPath(); ctx.moveTo(0, y * cell + .5); ctx.lineTo(W, y * cell + .5); ctx.stroke(); }
      if (!board) return;
      board.forEach((r, y) => r.forEach((col, x) => { if (col) block(ctx, x * cell, y * cell, cell, col); }));
      if (clearing) { const a = Math.min(1, clearing.t / 200); ctx.fillStyle = `rgba(255,243,210,${.85 * (1 - Math.abs(.5 - a) * 2) + .15})`; clearing.rows.forEach(y => ctx.fillRect(0, y * cell, W, cell)); }
      else if (cur && state !== 'idle') {
        const g = ghostY(); cur.cells.forEach(([cx, cy]) => { if (g + cy >= 0) { ctx.strokeStyle = PIECES[cur.t].c; ctx.globalAlpha = .45; ctx.strokeRect((cur.x + cx) * cell + 2.5, (g + cy) * cell + 2.5, cell - 5, cell - 5); ctx.globalAlpha = 1; } });
        cur.cells.forEach(([cx, cy]) => { if (cur.y + cy >= 0) block(ctx, (cur.x + cx) * cell, (cur.y + cy) * cell, cell, PIECES[cur.t].c); });
      }
      // scanlines
      ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);
    }
    function drawNext() {
      nctx.clearRect(0, 0, 96, 64); if (!next) return; const s = 16, p = PIECES[next].s;
      const xs = p.map(q => q[0]), ys = p.map(q => q[1]); const w = (Math.max(...xs) - Math.min(...xs) + 1) * s, h = (Math.max(...ys) - Math.min(...ys) + 1) * s;
      p.forEach(([x, y]) => block(nctx, (96 - w) / 2 + (x - Math.min(...xs)) * s, (64 - h) / 2 + (y - Math.min(...ys)) * s, s, PIECES[next].c));
    }

    // input: only while the game has focus, so the rest of the page scrolls as normal
    const act = k => {
      if (state !== 'play' || clearing) return;
      if (k === 'left') move(-1, 0); else if (k === 'right') move(1, 0);
      else if (k === 'down') { if (move(0, 1)) score += 1, upd(); }
      else if (k === 'rot') turn(1); else if (k === 'rotb') turn(-1); else if (k === 'drop') hard();
      draw();
    };
    const actionFor = k => ACTIONS.map(a => a[0]).find(a => norm(map[a]) === norm(k));
    root.tabIndex = 0;
    root.addEventListener('keydown', e => {
      if (waiting) {   // remapping: the next key becomes this action's key (Esc cancels); a key already in use swaps places
        e.preventDefault(); e.stopPropagation();
        if (e.key !== 'Escape' && !['Tab', 'Enter'].includes(e.key)) { const other = actionFor(e.key); if (other && other !== waiting) map[other] = map[waiting]; map[waiting] = e.key; store.set('fk-tetris-keys', JSON.stringify(map)); }
        waiting = null; renderMap(); return;
      }
      const a = actionFor(e.key);
      if (a === 'pause' || e.key === 'Escape') { if (!e.repeat) { if (state === 'play') pause(true); else if (state === 'pause') pause(false); } e.preventDefault(); return; }
      if (state !== 'play') {   // only Enter (or the button) starts, so slamming Space at game over doesn't restart by accident
        if (e.key === 'Enter') { state === 'pause' ? pause(false) : start(); e.preventDefault(); } else if (a) e.preventDefault(); return; }
      if (a) { e.preventDefault(); e.stopPropagation();   // while the game has focus, game keys never scroll the page
        if (e.repeat && (a === 'rot' || a === 'rotb' || a === 'drop')) return;   // holding a key must not rotate twice or slam the next piece
        act(a); }
    });
    root.querySelector('.tt-map').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      waiting = waiting === b.dataset.a ? null : b.dataset.a; if (waiting) pause(true); renderMap(); root.focus({ preventScroll: true }); });
    root.querySelector('.tt-reset').addEventListener('click', () => { map = Object.assign({}, DEFAULT_KEYS); store.set('fk-tetris-keys', JSON.stringify(map)); waiting = null; renderMap(); });
    startBtn.addEventListener('click', () => state === 'pause' ? pause(false) : start());
    root.querySelector('.tt-pause').addEventListener('click', () => state === 'play' ? pause(true) : pause(false));
    // touch buttons repeat while held
    root.querySelectorAll('.tt-pad button').forEach(b => { let t;
      const go = e => { e.preventDefault(); act(b.dataset.k); if (['left', 'right', 'down'].includes(b.dataset.k)) t = setTimeout(function rep() { act(b.dataset.k); t = setTimeout(rep, 70); }, 220); };
      const stop = () => clearTimeout(t);
      b.addEventListener('pointerdown', go); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, stop)); });
    // pause when the tab is hidden or the game scrolls out of view
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
    new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) pause(true); }), { threshold: .2 }).observe(root);
    addEventListener('resize', size);
    reset(); state = 'idle'; cur = null; size();
    return { start, pause, get state() { return state; } };
  }
  window.Tetris = { mount };
})();
