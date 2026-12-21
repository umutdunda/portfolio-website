/* ============================================================
   The bead — the cursor as a glass tool you can also play with
   A small crystal bead inside focus lines. It has weight: it lags,
   squashes, leaves an old-film afterimage and drops a water ripple
   where you click. It changes with what is under it (data-tool):
     press · links and buttons     lamp · material samples
     loupe · details               turn · the glass mark
   and it carries a tool belt (keys 1–5):
     1 Hand  2 Loupe  3 Colour picker  4 Caliper  5 Torch
   Secret: shake it hard, or hold and flick it, and it falls off.
   ============================================================ */
(() => {
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  // on phones and tablets there is no cursor to replace: the bead stays home
  if (!fine) return;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const root = document.documentElement;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const W = () => innerWidth, H = () => innerHeight;
  const mk = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; };

  /* ---------- parts ---------- */
  const RING = `<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="44" class="r1"/><circle r="36" class="r2"/><path class="tk" d="M0 -50v12M0 38v12M-50 0h12M38 0h12"/><circle r="2.2" class="c"/></svg>`;
  const bead = mk('div', 'bead', `<i class="bd-trail"></i><span class="bd-ring">${RING}</span><i class="bd-glass"><i class="bd-lens"></i><i class="bd-chip"></i></i><span class="bd-label"></span>`);
  bead.setAttribute('aria-hidden', 'true');
  const dot = mk('div', 'bd-dot'); dot.setAttribute('aria-hidden', 'true');
  const trail = mk('canvas', 'afterimage'); trail.setAttribute('aria-hidden', 'true');
  const torch = mk('div', 'torch'); torch.setAttribute('aria-hidden', 'true');
  const cal = mk('div', 'caliper', '<svg><g class="box"></g><g class="run"></g></svg>'); cal.setAttribute('aria-hidden', 'true');
  // while the bead is loose, the pointer keeps the bead's own focus ring (white circle, red ticks)
  const ghost = mk('div', 'bd-ghost', `<span class="bd-ring">${RING}</span>`);
  ghost.setAttribute('aria-hidden', 'true');
  document.body.append(torch, trail, cal, bead, dot, ghost);
  const glass = bead.querySelector('.bd-glass'), lens = bead.querySelector('.bd-lens'), chip = bead.querySelector('.bd-chip'), label = bead.querySelector('.bd-label'), ring = bead.querySelector('.bd-ring');
  root.classList.add(fine ? 'has-bead' : 'has-bead-touch');

  /* ---------- tool belt ---------- */
  const ICON = {
    hand: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/></svg>',
    loupe: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6.5 6.5"/></svg>',
    pick: '<svg viewBox="0 0 24 24"><path d="m14 4 6 6-9.5 9.5H4.5v-6z"/><path d="m12 6 6 6"/></svg>',
    measure: '<svg viewBox="0 0 24 24"><path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',
    torch: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  };
  const TOOLS = [['hand', 'Hand', 'it changes with what is under it'], ['loupe', 'Loupe', 'magnify any picture'], ['pick', 'Colour', 'pick a colour, click to keep it'],
    ['measure', 'Caliper', 'hover to size, drag to measure'], ['torch', 'Torch', 'light your way in the dark']].filter(t => fine || ['hand', 'loupe', 'pick', 'torch'].includes(t[0]));
  const belt = mk('div', 'belt', `
    <button class="belt-btn" aria-expanded="false" aria-label="Cursor tools">${ICON.hand}<span>Hand</span></button>
    <div class="belt-list" role="group" aria-label="Cursor tools">${TOOLS.map(([k, l, d], i) => `<button data-t="${k}" aria-pressed="${k === 'hand'}">${ICON[k]}<span><b>${l}</b><small>${d}</small></span>${fine ? `<kbd>${i + 1}</kbd>` : ''}</button>`).join('')}
      <div class="belt-pal" aria-label="Kept colours"></div></div>`);
  // the belt is no longer shown; the bead changes on its own with what is under it
  const beltBtn = belt.querySelector('.belt-btn'), pal = belt.querySelector('.belt-pal');
  const openBelt = (o) => { belt.classList.toggle('open', o); beltBtn.setAttribute('aria-expanded', o); };
  beltBtn.addEventListener('click', () => openBelt(!belt.classList.contains('open')));
  belt.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { useTool(b.dataset.t); if (!fine) openBelt(false); } });
  document.addEventListener('click', (e) => { if (!belt.contains(e.target) && belt.classList.contains('open') && fine) openBelt(false); });
  addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input,textarea,[contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') { useTool('hand'); openBelt(false); }
  });

  const toastEl = document.getElementById('toast'); let toastT;
  const toast = (t) => { if (!toastEl) return; toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2200); };

  /* ---------- state ---------- */
  const dock = () => ({ x: W() - 44, y: H() - 48 });
  const R0 = fine ? 13 : 20;
  const s = {
    x: fine ? -100 : dock().x, y: fine ? -100 : dock().y, vx: 0, vy: 0, px: -100, py: -100,
    r: R0, rT: R0, ringT: 1, ring: 1, lift: 0, liftT: 0,
    tool: 'hand', mode: 'free', target: null, free: false, held: false, down: false, seen: false, rest: 0,
    color: null, drag: null,
  };
  let hist = [];

  function useTool(t) {
    s.tool = t; bead.dataset.tool = t; root.dataset.cursorTool = t;
    belt.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
    const def = TOOLS.find(x => x[0] === t);
    beltBtn.innerHTML = `${ICON[t]}<span>${def[1]}</span>`;
    torch.classList.toggle('on', t === 'torch');
    cal.classList.toggle('on', t === 'measure'); clearCal();
    s.mode = null; sense(document.elementFromPoint(s.px, s.py));
    if (t !== 'hand' && !sessionStorage.getItem('tip-' + t)) { sessionStorage.setItem('tip-' + t, 1); toast(`${def[1]}: ${def[2]}`); }
  }

  /* ---------- what is under the pointer ---------- */
  const PRESS = 'a,button,[role=button],summary,label,select';
  function sense(target) {
    let m = 'free', t = null;
    if (target && target.closest) {
      if (target.closest('.belt')) m = 'press', t = target.closest('button') || null;
      else if (s.tool === 'loupe') { const im = target.closest('img') || (target.closest('.frame,figure,.rake,.station,.swap,.stage,.explode,.plug') || {}).querySelector?.('img'); if (im) m = 'loupe', t = im; }
      else if (s.tool === 'pick') m = 'pick';
      else if (s.tool === 'measure') m = 'measure';
      else if (s.tool === 'torch') m = 'torch';
      else if (target.closest('input,textarea,[contenteditable]')) m = 'text';
      else { const d = target.closest('[data-tool]'); if (d) m = d.dataset.tool, t = d; else { const p = target.closest(PRESS); if (p) m = 'press', t = p; } }
    }
    if (m === s.mode && t === s.target) return;
    s.mode = m; s.target = t; bead.dataset.mode = m;
    label.textContent = t && t.dataset && t.dataset.toolLabel || '';
    s.rT = m === 'loupe' ? (fine ? 76 : 64) : m === 'turn' ? 20 : m === 'press' ? R0 * .7 : m === 'pick' ? R0 * 1.5 : m === 'measure' ? 5 : m === 'torch' ? R0 * 1.1 : R0;
    s.ringT = m === 'press' ? .62 : m === 'loupe' ? 1.16 : m === 'turn' ? 1.5 : m === 'measure' ? 1.4 : m === 'pick' ? 1.05 : 1;
    s.liftT = m === 'press' ? 1 : m === 'loupe' ? 1.4 : 0;
    root.classList.toggle('bead-text', m === 'text');
    if (m === 'loupe' && t) { const img = t.tagName === 'IMG' ? t : t.querySelector('img'); lens.style.backgroundImage = img ? `url("${img.currentSrc || img.src}")` : 'none'; lens._img = img; }
  }

  /* ---------- colour picker ---------- */
  const cache = new Map();
  function imgCanvas(img) {
    const key = img.currentSrc || img.src; let c = cache.get(key);
    if (c === undefined) {
      try {
        if (!img.complete || !img.naturalWidth) return null;
        const k = Math.min(1, 480 / img.naturalWidth), cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(img.naturalWidth * k)); cv.height = Math.max(1, Math.round(img.naturalHeight * k));
        const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, cv.width, cv.height); x.getImageData(0, 0, 1, 1);
        c = { x, w: cv.width, h: cv.height };
      } catch { c = null; }
      cache.set(key, c);
    }
    return c;
  }
  function colourAt(x, y) {
    const el = document.elementFromPoint(x, y); if (!el) return null;
    const img = el.tagName === 'IMG' ? el : null;
    if (img) {
      const c = imgCanvas(img);
      if (c) {
        const b = img.getBoundingClientRect(), cs = getComputedStyle(img), fit = cs.objectFit;
        const iw = img.naturalWidth, ih = img.naturalHeight;
        let sw = b.width, sh = b.height;
        if (fit === 'cover' || fit === 'contain') { const k = (fit === 'cover' ? Math.max : Math.min)(b.width / iw, b.height / ih); sw = iw * k; sh = ih * k; }
        const [opx, opy] = cs.objectPosition.split(' ').map(v => parseFloat(v) / 100);
        const ox = b.left + (b.width - sw) * (isNaN(opx) ? .5 : opx), oy = b.top + (b.height - sh) * (isNaN(opy) ? .5 : opy);
        const u = (x - ox) / sw, v = (y - oy) / sh;
        if (u >= 0 && u <= 1 && v >= 0 && v <= 1) { const d = c.x.getImageData(Math.min(c.w - 1, u * c.w | 0), Math.min(c.h - 1, v * c.h | 0), 1, 1).data; return [d[0], d[1], d[2]]; }
      }
    }
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
      if (m && (m[3] === undefined || +m[3] > .5)) return [+m[0], +m[1], +m[2]];
    }
    return [7, 6, 6];
  }
  const hex = (c) => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  function keepColour() {
    if (!s.color) return; const h = hex(s.color);
    try { navigator.clipboard.writeText(h).then(() => toast(`Copied ${h}`), () => toast(h)); } catch { toast(h); }
    if (![...pal.children].some(b => b.dataset.h === h)) {
      const b = mk('button'); b.dataset.h = h; b.style.background = h; b.setAttribute('aria-label', `Copy ${h}`); b.title = h;
      b.addEventListener('click', (e) => { e.stopPropagation(); try { navigator.clipboard.writeText(h).then(() => toast(`Copied ${h}`), () => toast(h)); } catch { toast(h); } });
      pal.prepend(b); while (pal.children.length > 6) pal.lastChild.remove();
      belt.classList.add('has-pal');
      beltBtn.animate([{ boxShadow: `0 0 0 0 ${h}` }, { boxShadow: `0 0 0 14px ${h}00` }], { duration: 700 });
    }
  }

  /* ---------- caliper ---------- */
  const calBox = cal.querySelector('.box'), calRun = cal.querySelector('.run');
  const clearCal = () => { calBox.innerHTML = ''; calRun.innerHTML = ''; };
  const dim = (x1, y1, x2, y2, txt, side) => {
    const nx = side === 'top' ? 0 : -1, ny = side === 'top' ? -1 : 0, o = 14;
    const a = [x1 + nx * o, y1 + ny * o], b = [x2 + nx * o, y2 + ny * o];
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    return `<line x1="${x1}" y1="${y1}" x2="${a[0]}" y2="${a[1]}"/><line x1="${x2}" y1="${y2}" x2="${b[0]}" y2="${b[1]}"/>
      <line class="d" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>
      <text x="${mx + nx * 8}" y="${my + ny * 8 + (side === 'top' ? 0 : 4)}" text-anchor="${side === 'top' ? 'middle' : 'end'}">${txt}</text>`;
  };
  function caliperHover(t) {
    if (s.drag) return;
    const el = t && t.closest && t.closest('img,canvas,.frame,.tl-row,.chip,button,a,h1,h2,h3,p,figure,li,.color,.motif,.principles>div');
    if (!el || el.closest('.belt')) { calBox.innerHTML = ''; return; }
    const r = el.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    calBox.innerHTML = `<rect x="${r.left}" y="${r.top}" width="${r.width}" height="${r.height}"/>` +
      dim(r.left, r.top, r.right, r.top, `${w} px`, 'top') + dim(r.left, r.top, r.left, r.bottom, `${h} px`, 'left');
    label.textContent = `${w} × ${h}`;
  }
  function caliperRun(x0, y0, x1, y1) {
    const d = Math.hypot(x1 - x0, y1 - y0), a = Math.round(Math.atan2(y0 - y1, x1 - x0) * 180 / Math.PI);
    calRun.innerHTML = `<line class="d" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/><circle cx="${x0}" cy="${y0}" r="3"/><circle cx="${x1}" cy="${y1}" r="3"/>
      <text x="${(x0 + x1) / 2 + 10}" y="${(y0 + y1) / 2 - 10}">${Math.round(d)} px · ${a}°</text>`;
  }

  /* ---------- desktop: follow the pointer ---------- */
  let shake = [];
  if (fine) {
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const now = performance.now(), dx = e.clientX - s.px;
      s.px = e.clientX; s.py = e.clientY; hist.push([now, s.px, s.py]); hist = hist.filter(h => now - h[0] < 90);
      if (!s.seen) { s.seen = true; s.x = s.px; s.y = s.py; bead.classList.add('live'); dot.classList.add('live'); }
      dot.style.transform = `translate(${s.px}px,${s.py}px)`;
      if (s.free) ghost.style.transform = `translate(${s.px}px,${s.py}px)`;
      torch.style.setProperty('--tx', s.px + 'px'); torch.style.setProperty('--ty', s.py + 'px');
      if (!s.free) sense(e.target);
      if (s.mode === 'measure') { if (s.drag) caliperRun(s.drag[0], s.drag[1], s.px, s.py); else caliperHover(e.target); }
      if (s.mode === 'pick') { s.color = colourAt(s.px, s.py); if (s.color) { chip.style.background = hex(s.color); label.textContent = hex(s.color); } }
      if (s.free) {
        const d = Math.hypot(s.px - s.x, s.py - s.y);
        label.textContent = d < s.r + 60 ? 'click to pick up' : '';
        const v = velocity(), sp = Math.hypot(v[0], v[1]);
        // a slow hand over the bead catches it; only a fast swipe kicks it
        if (d < s.r + 22 && sp < 700) { s.hover = (s.hover || 0) + 1; if (s.hover > 6) { s.hover = 0; pickUp(); } }
        else s.hover = 0;
        if (d < s.r + 6 && sp >= 700) { s.vx += v[0] * .4; s.vy += v[1] * .4 - 160; }   // kick it
      } else if (!calm && !s.held) {
        // shake to drop: fast left-right reversals
        const v = velocity()[0];
        if (Math.abs(v) > 800) { const sg = Math.sign(dx); if (!shake.length || shake[shake.length - 1][1] !== sg) shake.push([now, sg]); }
        shake = shake.filter(z => now - z[0] < 700);
        // a quick shake knocks it off
        if (shake.length >= 4) { shake = []; drop(velocity()[0] * .35, -420); }
      }
    }, { passive: true });
    document.addEventListener('pointerleave', () => { bead.classList.remove('live'); dot.classList.remove('live'); s.seen = false; });
    addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (s.free) {
        if (Math.hypot(e.clientX - s.x, e.clientY - s.y) < s.r + 60) { pickUp(); e.preventDefault(); }
        return;
      }
      s.down = true; bead.classList.add('down');
      if (s.mode !== 'measure') ripple(e.clientX, e.clientY);
      if (s.mode === 'measure') { s.drag = [e.clientX, e.clientY]; calBox.innerHTML = ''; e.preventDefault(); return; }
      if (s.mode === 'pick' && !e.target.closest('.belt')) { keepColour(); e.preventDefault(); return; }
      const plain = (s.mode === 'free' || s.mode === 'torch') && !e.target.closest('a,button,input,canvas,.rake,.ring,.rail,.belt,[data-tool]');
      if (plain) { s.held = true; bead.classList.add('held'); }
    });
    addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'mouse') return;
      s.down = false; bead.classList.remove('down');
      if (s.drag) { s.drag = null; setTimeout(() => { if (!s.drag) calRun.innerHTML = ''; }, 2600); }
      if (s.held) {
        s.held = false; bead.classList.remove('held');
        const v = velocity();
        if (Math.hypot(v[0], v[1]) > 550) drop(v[0] * .8, v[1] * .8);
      }
    });
    // a kept colour should not also follow a link
    addEventListener('click', (e) => { if (s.mode === 'pick' && !e.target.closest('.belt')) { e.preventDefault(); e.stopPropagation(); } }, true);
  } else {
    /* ---------- phones: the bead waits in the corner; drag it with a finger ---------- */
    bead.classList.add('live', 'docked');
    if (!sessionStorage.getItem('beadHint')) setTimeout(() => { label.textContent = 'drag me · flick me'; bead.classList.add('hinting'); setTimeout(() => { bead.classList.remove('hinting'); label.textContent = ''; }, 4200); sessionStorage.setItem('beadHint', 1); }, 2600);
    let pid = null, t0 = 0, moved = false;
    bead.addEventListener('pointerdown', (e) => {
      pid = e.pointerId; bead.setPointerCapture(pid); t0 = performance.now(); moved = false;
      s.free = false; s.held = true; bead.classList.add('held'); bead.classList.remove('docked', 'thrown');
      s.px = e.clientX; s.py = e.clientY; hist = [[t0, s.px, s.py]];
    });
    bead.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pid) return;
      const now = performance.now(); s.px = e.clientX; s.py = e.clientY; hist.push([now, s.px, s.py]); hist = hist.filter(h => now - h[0] < 90);
      if (Math.hypot(s.px - hist[0][1], s.py - hist[0][2]) > 4) moved = true;
      const ax = s.px, ay = s.py - 74;
      torch.style.setProperty('--tx', ax + 'px'); torch.style.setProperty('--ty', ay + 'px');
      bead.style.pointerEvents = 'none'; const under = document.elementFromPoint(ax, ay); bead.style.pointerEvents = '';
      if (s.tool === 'pick') { sense(under); s.color = colourAt(ax, ay); if (s.color) { chip.style.background = hex(s.color); label.textContent = hex(s.color); } }
      else if (s.tool === 'torch') sense(under);
      else { const lp = under && under.closest && (under.closest('[data-tool=loupe]') || (s.tool === 'loupe' && under.closest('img'))); s.mode = null; if (lp) { s.tool === 'loupe' ? sense(under) : (sense(lp)); } else sense(null); }
    });
    const release = (e) => {
      if (e.pointerId !== pid) return; pid = null; s.held = false; bead.classList.remove('held');
      if (s.tool === 'pick' && moved) keepColour();
      sense(null);
      const v = velocity();
      if (Math.hypot(v[0], v[1]) > 650 && s.tool !== 'pick') drop(v[0] * .8, v[1] * .8);
      else if (!moved && performance.now() - t0 < 300) { ripple(s.x, s.y); goHome(); }
      else if (s.tool === 'hand') { s.free = true; s.rest = 0; bead.classList.add('thrown'); }
      else goHome();
    };
    bead.addEventListener('pointerup', release); bead.addEventListener('pointercancel', release);
    // a tap anywhere drops a ripple
    document.addEventListener('click', (e) => { if (!bead.contains(e.target) && !belt.contains(e.target)) ripple(e.clientX, e.clientY); });
    addEventListener('deviceorientation', (e) => { if (e.gamma != null) { s.gx = clamp(e.gamma / 45, -1, 1); s.gy = clamp((e.beta - 30) / 60, -.4, 1); } });
  }
  function velocity() {
    if (hist.length < 2) return [0, 0];
    const a = hist[0], b = hist[hist.length - 1], dt = (b[0] - a[0]) / 1000 || 1;
    return [(b[1] - a[1]) / dt, (b[2] - a[2]) / dt];
  }
  function drop(vx, vy) {
    if (calm) return;
    s.free = true; s.rest = 0; s.vx = clamp(vx, -3600, 3600); s.vy = clamp(vy, -3600, 3600);
    bead.classList.add('thrown'); bead.dataset.mode = 'free'; s.mode = 'free'; s.target = null; s.rT = R0; s.ringT = 1;
    if (fine) { label.textContent = ''; dot.classList.add('alone'); ghost.style.transform = `translate(${s.px}px,${s.py}px)`; ghost.classList.add('on'); }
  }
  function pickUp() { s.free = false; label.textContent = ''; bead.classList.remove('thrown'); dot.classList.remove('alone'); ghost.classList.remove('on'); ripple(s.x, s.y, .6); }
  function goHome() { s.free = false; label.textContent = ''; bead.classList.remove('thrown'); bead.classList.add('docked'); ghost.classList.remove('on'); }

  /* ---------- a click drops a water ripple ---------- */
  function ripple(x, y, k = 1) {
    if (calm) return;
    const d = mk('div', 'drop', '<i class="bulge"></i><i class="ring a"></i><i class="ring b"></i><i class="ring c"></i>');
    d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.setProperty('--k', k);
    document.body.appendChild(d); setTimeout(() => d.remove(), 1500);
  }

  /* ---------- solids the dropped bead bounces off ---------- */
  let solidCache = [], solidT = 0;
  function solids() {
    // measuring the page is costly: refresh the list of surfaces at most ~8 times a second
    const now = performance.now();
    if (now - solidT < 120) return solidCache;
    solidT = now;
    const out = solidCache = [];
    document.querySelectorAll('.view.on h1, .view.on h2, .view.on .frame, .view.on .bdc-card, .view.on [data-solid]').forEach(n => {
      const r = n.getBoundingClientRect();
      if (r.bottom > 0 && r.top < H() && r.width > 0) {
        if (/^H[12]$/.test(n.tagName)) { const range = document.createRange(); range.selectNodeContents(n); const tr = range.getBoundingClientRect(); out.push(tr.width ? tr : r); }
        else out.push(r);
      }
    });
    return out;
  }

  /* ---------- afterimage: old-film ghosts of the bead ---------- */
  const tc = trail.getContext('2d'); let ghosts = [];
  const fitTrail = () => { const d = Math.min(devicePixelRatio || 1, 2); trail.width = W() * d; trail.height = H() * d; tc.setTransform(d, 0, 0, d, 0, 0); };
  fitTrail(); addEventListener('resize', fitTrail);
  let dirty = false;
  function drawTrail(now, speed) {
    if (calm) return;
    if (speed > 60) ghosts.push({ x: s.x, y: s.y, r: s.r, t: now, v: Math.min(1, speed / 2200) });
    ghosts = ghosts.filter(g => now - g.t < 420);
    // nothing to draw and nothing left on the canvas: skip the full-screen clear
    if (!ghosts.length) { if (dirty) { tc.clearRect(0, 0, W(), H()); dirty = false; } return; }
    tc.clearRect(0, 0, W(), H()); dirty = true;
    tc.globalCompositeOperation = 'lighter';
    const flick = .8 + Math.random() * .4;
    ghosts.forEach((g, i) => {
      const age = (now - g.t) / 420, a = (1 - age) * .5 * flick * (.35 + g.v), off = 2 + g.v * 7;
      if (i % 2) return;
      tc.lineWidth = 1.4;
      tc.strokeStyle = `rgba(240,34,27,${a})`; tc.beginPath(); tc.arc(g.x + off, g.y, g.r + 4 + age * 10, 0, 6.283); tc.stroke();
      tc.strokeStyle = `rgba(63,224,197,${a * .7})`; tc.beginPath(); tc.arc(g.x - off, g.y, g.r + 4 + age * 10, 0, 6.283); tc.stroke();
      tc.fillStyle = `rgba(255,190,130,${a * .22})`; tc.beginPath(); tc.arc(g.x, g.y, g.r * (1 - age * .4), 0, 6.283); tc.fill();
    });
    tc.globalCompositeOperation = 'source-over';
  }

  /* ---------- physics ---------- */
  let last = performance.now();
  function tick(now) {
    const dt = Math.min(.033, (now - last) / 1000); last = now;
    s.r += (s.rT - s.r) * (1 - Math.pow(.0004, dt));
    s.ring += (s.ringT - s.ring) * (1 - Math.pow(.001, dt));
    s.lift += (s.liftT - s.lift) * (1 - Math.pow(.002, dt));

    if (s.free) {
      const g = 1700, gx = (s.gx || 0) * 1700, gy = s.gy != null ? g * (.35 + s.gy) : g;
      s.vy += gy * dt; s.vx += gx * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const r = s.r, e = .5, floor = H() - r - 2;
      if (s.x < r) { s.x = r; s.vx = Math.abs(s.vx) * e; }
      if (s.x > W() - r) { s.x = W() - r; s.vx = -Math.abs(s.vx) * e; }
      if (s.y < r) { s.y = r; s.vy = Math.abs(s.vy) * e; }
      if (s.y > floor) { const hard = s.vy > 500; s.y = floor; s.vy = -Math.abs(s.vy) * e; s.vx *= .985; if (Math.abs(s.vy) < 60) s.vy = 0; if (hard) ripple(s.x, s.y + r * .6, .7); }
      solids().forEach(b => {
        const cx = clamp(s.x, b.left, b.right), cy = clamp(s.y, b.top, b.bottom), dx = s.x - cx, dy = s.y - cy, d = Math.hypot(dx, dy);
        if (d < r && d > 0) { const nx = dx / d, ny = dy / d, vn = s.vx * nx + s.vy * ny; s.x = cx + nx * r; s.y = cy + ny * r; if (vn < 0) { s.vx -= (1 + e) * vn * nx; s.vy -= (1 + e) * vn * ny; if (-vn > 500) ripple(s.x - nx * r, s.y - ny * r, .5); } s.vx *= .98; }
        else if (d === 0) { s.y = b.top - r; s.vy = -Math.abs(s.vy) * e; }
      });
      const speed = Math.hypot(s.vx, s.vy);
      if (speed < 30 && s.y >= floor - 1) s.rest += dt; else s.rest = 0;
      if (!fine && s.rest > 2.2) goHome();
    } else {
      let tx, ty, k = 380;
      if (fine) {
        tx = s.px; ty = s.py;
        if (s.held) k = 900;
        if (s.mode === 'press' && s.target) { const b = s.target.getBoundingClientRect(); tx += (b.left + b.width / 2 - tx) * .2; ty += (b.top + b.height / 2 - ty) * .2; }
        if (s.mode === 'loupe' || s.mode === 'text' || s.mode === 'measure' || s.mode === 'pick') k = 2400;
      } else {
        const d = dock();
        if (s.held) { tx = s.px; ty = s.py - (s.mode === 'loupe' || s.mode === 'pick' || s.mode === 'torch' ? 74 : 0); k = 1600; } else { tx = d.x; ty = d.y; k = 140; }
      }
      const c = 2 * Math.sqrt(k) * (s.mode === 'loupe' ? 1 : .55);
      // small substeps keep a stiff spring stable at any frame rate
      const n = Math.ceil(dt / .004), h = dt / n;
      for (let i = 0; i < n; i++) {
        s.vx += (k * (tx - s.x) - c * s.vx) * h; s.vy += (k * (ty - s.y) - c * s.vy) * h;
        s.x += s.vx * h; s.y += s.vy * h;
      }
      if (!isFinite(s.x) || !isFinite(s.y)) { s.x = tx; s.y = ty; s.vx = s.vy = 0; }
    }

    const v = Math.hypot(s.vx, s.vy), a = Math.atan2(s.vy, s.vx), q = Math.min(.25, v / 8000) * (s.mode === 'loupe' ? 0 : 1);
    // at rest: no need to touch the page this frame
    const idle = !s.free && !s.held && !s.down && v < 2 && Math.abs(s.r - s.rT) < .05 && Math.abs(s.ring - s.ringT) < .005 && s.mode !== 'loupe' && s.mode !== 'turn' && !ghosts.length && !dirty;
    if (idle || document.hidden) { requestAnimationFrame(tick); return; }
    const sc = (s.down ? .8 : 1) * (s.held ? 1.15 : 1);
    bead.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`;
    bead.style.setProperty('--r', s.r.toFixed(1) + 'px');
    bead.style.setProperty('--ring', s.ring.toFixed(3));
    bead.style.setProperty('--lift', (s.lift + (s.held ? 1.2 : 0) + (s.free ? .4 : 0)).toFixed(2));
    glass.style.transform = `rotate(${a}rad) scale(${(1 + q) * sc},${(1 - q * .7) * sc}) rotate(${-a}rad)`;
    ring.style.transform = `scale(${(s.ring * (s.r + 14) / 50).toFixed(3)}) rotate(${(now / (s.mode === 'turn' ? 22 : 60)).toFixed(1)}deg)`;
    if (s.mode === 'loupe' && lens._img) {
      const im = lens._img, b = im.getBoundingClientRect(), z = 2.4, cx = fine ? s.px : s.x, cy = fine ? s.py : s.y + 74;
      lens.style.backgroundSize = `${b.width * z}px ${b.height * z}px`;
      lens.style.backgroundPosition = `${(-(cx - b.left) * z + s.r).toFixed(1)}px ${(-(cy - b.top) * z + s.r).toFixed(1)}px`;
    }
    drawTrail(now, v);
    requestAnimationFrame(tick);
  }
  useTool('hand');
  requestAnimationFrame(tick);
  window.Bead = { useTool, ripple, icons: ICON, get state() { return s; } };
})();
