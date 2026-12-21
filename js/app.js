/* ============================================================
   Umut Dündar portfolio — pages and interactions
   ============================================================ */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const touch = matchMedia('(pointer:coarse)').matches;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const toastEl = $('#toast');
let toastT;
const toast = (t) => { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2200); };

/* ---------------- content ---------------- */
const BDC25 = 'https://www.biodesignchallenge.org/politecnico-di-milano-2025';
const BDC26 = 'https://www.biodesignchallenge.org/politecnico-di-milano-2026';
const PROJECTS = [
  { t: 'Flow Kitchen', d: 'Mobile cooking unit with its own ventilation', tag: 'Braun · 2026', img: 'fk-shot-3', cat: 'product', href: '#flow-kitchen', go: 'Open case', wide: true },
  { t: 'Root Rebirth', d: 'A root-grown study of how life and death intertwine', tag: '2026', img: 'c-root', cat: 'bio', c: 'root' },
  { t: 'atm-ospher', d: 'Secure bus stop unit', tag: '2025', img: 'x/atm-hero', cat: 'product', c: 'atm' },
  { t: 'Cat-society', d: 'Open-source cat shelter and colony monitoring', tag: '2025', img: 'x/cat-hero', cat: 'product', c: 'cat' },
  { t: 'Legu-blocks', d: 'Compostable toy blocks cooked from legume waste and eggshells', tag: '2025', img: 'x/legu-slabs', cat: 'material', c: 'legu' },
  { t: 'Valkyrie', d: 'A 3D-printed breast prosthesis shaped to each body', tag: 'With SolidWorld · 2025', img: 'x/valk-end', cat: 'product', c: 'valkyrie' },
];
const CATS = [['all', 'All'], ['product', 'Product'], ['bio', 'Biodesign'], ['material', 'Material']];
const SAMPLES = [
  ['geo-pores', 'porous cross-section'], ['geo-red', 'red clay bar'], ['geo-black', 'basalt-black bar'],
  ['geo-matrix', 'colour matrix'], ['geo-mortar', 'mortar and grain'],
];
const EDU = [['2024 –', 'Politecnico di Milano', 'MSc Integrated Product Design'], ['2017 – 23', 'Middle East Technical University, Ankara', 'BSc Industrial Design']];
const EXP = [['Now', 'B&Y srl', 'Material and design specialist'], ['✱', 'OTTAN', 'Material designer'], ['✱', 'Loopac', 'Design intern'], ['✱', 'Armin Asansör', 'Design intern']];
const ACH = [
  ['2026', 'Biodesign Challenge', `<a href="#case-manta" data-case="manta">MantaFlow Filter →</a>`],
  ['2025', 'Biodesign Challenge finalist', `<a href="#case-radicula" data-case="radicula">Radicula →</a>`],
  ['2020', 'Taiwan International Student Design Competition', 'Finalist'],
  ['Cert.', 'Materials Science: 10 Things Every Engineer Should Know', 'Coursera'],
  ['Cert.', 'Anatolian Archaeology seminar', 'Educator certificate'],
];
const KIT = [['By hand', ['Material tinkering', 'Pottery & ceramics', 'Biomaterials', 'Model making']], ['Digital making', ['Computational design', 'Additive manufacturing']],
  ['CAD', ['Rhino', 'Fusion 360']], ['Render', ['Blender', 'KeyShot']], ['Graphic', ['Adobe Suite', 'Affinity Suite', 'Figma']]];
const ENV = [
  ['Extremely small, often part of the bedroom', 'Little or no ventilation', 'Personal routines'],
  ['A shared space you book', 'Cooking as a social activity', 'Flexible layouts', 'Space owned for an evening'],
];
const DIAMOND = [
  'Small flats with poor ventilation: smoke and smell have nowhere to go.',
  'Shared kitchens are booked per event, so the kitchen has to move with the people.',
  'Tools and food travel between private rooms and the shared kitchen.',
  'Private kitchens are tiny and often built into the bedroom.',
];
const FEATS = [
  { t: 'Ventilation', s: 'rises when you cook', img: 'fk-d-vent', x: 41, y: 34, p: 'Extraction is built into the cart and runs only when needed. The oil shield rises automatically behind the hob.' },
  { t: 'Air filter', s: 'oil + carbon', img: 'fk-d-filter', x: 38, y: 62, p: 'A washable oil filter catches grease and an active carbon filter takes the smell before the air leaves the unit.' },
  { t: 'Power', s: 'plug rail', img: 'fk-d-power', x: 56, y: 30, p: 'A cable winder and a modular plug rail bring power to every appliance on board.' },
  { t: 'Storage', s: 'modular drawers', img: 'fk-d-storage', x: 63, y: 68, p: 'Drawers and trays click onto rails and can be rearranged for each owner.' },
];
/* [name, x%, y%] measured on img/fk-exploded.webp, matched to the labelled slide */
const PARTS = [['PC splash panel', 20.6, 12.9], ['LED light', 18.8, 4.1], ['Oil filter', 37.5, 19.3], ['SMPS power supply', 29.5, 41], ['Driver motor', 34.9, 48.3], ['Centrifugal fan motor', 61.8, 58.8], ['Air duct', 57.1, 77.2], ['Activated carbon filter', 11.3, 79.4], ['Cable winder', 40, 85.8]];
const COLORS = [['Darkroom', '#070606', 'ground'], ['Tray', '#110e0d', 'raised surfaces'], ['Paper', '#f1ebe3', 'text'], ['Smoke', '#9a918a', 'secondary text'],
  ['Ember', '#f0221b', '✱, lines, active'], ['Tungsten', '#ff8a2b', 'numbers, warm light'], ['Halation', '#ffd2a1', 'glow, hints'], ['Glass', '#bfe2ff', 'the mark, cool light']];
const TOOLCARDS = [
  ['hand', 'Hand', '1', 'The default. Over a link it closes in, over the cover it pulls focus, over a sample it becomes a raking light.'],
  ['loupe', 'Loupe', '2', 'Magnifies any picture on the site, 2.4×. Pictures marked for detail get it even with the hand.'],
  ['pick', 'Colour', '3', 'Reads the colour under it, from photos too. Click to copy the hex and keep it in the belt.'],
  ['measure', 'Caliper', '4', 'Hover to read the size of anything. Drag to measure a distance and an angle.'],
  ['torch', 'Torch', '5', 'Turns the lights off. Only what you point at is lit.'],
];

/* ---------------- reveal: rack focus on scroll ---------------- */
const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
const watch = (root) => $$('.rf,.sec,.horizon,.parts', root).forEach(el => io.observe(el));

/* ---------------- iris page transition ---------------- */
const hole = $('#irisHole'), edge = $('#irisEdge');
function irisPts(r, rot) {
  const cx = innerWidth / 2, cy = innerHeight / 2;
  return Array.from({ length: 6 }, (_, i) => { const a = rot + i * Math.PI / 3; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
}
function iris(from, to, ms, done) {
  const big = Math.hypot(innerWidth, innerHeight) * .62, t0 = performance.now();
  const step = (now) => {
    const k = clamp((now - t0) / ms, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const v = from + (to - from) * e, pts = irisPts(v * big, (1 - v) * 1.4);
    hole.setAttribute('points', pts); edge.setAttribute('points', pts);
    if (k < 1) requestAnimationFrame(step); else done && done();
  };
  requestAnimationFrame(step);
}
const irisOpen = () => { hole.setAttribute('points', irisPts(9999, 0)); edge.setAttribute('points', ''); };
irisOpen();

/* ---------------- router ---------------- */
const VIEWS = ['home', 'about', 'contact', 'flow-kitchen', 'design-language'];
const inits = {}, onShow = {}, onHide = {};
let current = null;
function show(name, anchor) {
  $$('.view').forEach(v => v.classList.toggle('on', v.dataset.view === name));
  const navKey = name === 'about' ? '#about' : name === 'contact' ? '#contact' : '#work';
  $$('.links a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === navKey ? 'page' : 'false'));
  const TITLES = { home: 'Material and design specialist', about: 'About', contact: 'Contact', 'flow-kitchen': 'Flow Kitchen', 'design-language': 'Design language' };
  document.title = name === 'home' ? 'Umut Dündar — ' + TITLES.home : `${TITLES[name]} — Umut Dündar`;
  const root = $(`.view[data-view="${name}"]`);
  Object.keys(onHide).forEach(k => k !== name && onHide[k]());
  current = name;
  if (!root.dataset.ready) { root.dataset.ready = 1; inits[name] && inits[name](root); }
  watch(root);
  onShow[name] && onShow[name](root);
  if (anchor) requestAnimationFrame(() => anchor.scrollIntoView()); else scrollTo(0, 0);
}
function route() {
  const h = location.hash.slice(1);
  const anchor = h && !VIEWS.includes(h) ? document.getElementById(h) : null;
  const name = anchor ? anchor.closest('.view').dataset.view : VIEWS.includes(h) ? h : 'home';
  setMenu(false);
  if (current === null || calm) { show(name, anchor); return; }
  if (name === current) { (anchor || document.body).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); return; }
  iris(1, 0, 380, () => { show(name, anchor); setTimeout(() => iris(0, 1, 620, irisOpen), 60); });
}
addEventListener('hashchange', route);
/* top bar: once you scroll, it folds into the logo; the logo then opens the links beside it */
const nav = $('.nav'), brand = $('.brand'), links = $('#links'), phone = matchMedia('(max-width:760px)');
function fly() {
  const b = brand.offsetLeft;
  links.style.setProperty('--dx0', (b - links.offsetLeft) + 'px');
  links.style.setProperty('--dx', (b + 56 - links.offsetLeft) + 'px');
}
function peek(o) { nav.classList.toggle('peek', o); brand.setAttribute('aria-expanded', o); }
function navState() {
  const c = scrollY > 120;
  if (c !== nav.classList.contains('compact')) {
    nav.classList.toggle('compact', c);
    brand.setAttribute('aria-label', c ? 'Menu' : 'Umut Dündar, home');
    if (c) brand.setAttribute('aria-expanded', 'false'); else { peek(false); brand.removeAttribute('aria-expanded'); }
  }
  nav.classList.toggle('solid', scrollY > 60 && !c);
}
brand.addEventListener('click', (e) => {
  if (!nav.classList.contains('compact')) return;
  e.preventDefault();
  if (phone.matches) $('#menuBtn').click(); else peek(!nav.classList.contains('peek'));
});
links.addEventListener('click', (e) => { if (e.target.closest('a')) peek(false); });
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.nav')) peek(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('peek')) { peek(false); brand.focus(); } });
addEventListener('resize', fly);
document.fonts && document.fonts.ready.then(fly);
fly(); navState();
addEventListener('scroll', navState, { passive: true });
/* option rows that run off a phone screen fade at the edge, until you reach the end */
(function segFade() {
  let q = 0;
  const check = () => { q = 0; document.querySelectorAll('.seg').forEach(s => { const over = s.scrollWidth > s.clientWidth + 2; s.classList.toggle('scrolls', over); s.classList.toggle('at-end', over && s.scrollLeft + s.clientWidth >= s.scrollWidth - 4); }); };
  const later = () => { if (!q) q = requestAnimationFrame(check); };
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', later);
  document.addEventListener('scroll', (e) => { if (e.target.classList && e.target.classList.contains('seg')) later(); }, true);
  later();
})();
function setMenu(o) {
  document.body.classList.toggle('menu-open', o);
  const b = $('#menuBtn'); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
}
$('#menuBtn').addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); $('#menuBtn').focus(); } });
phone.addEventListener('change', () => setMenu(false));
document.addEventListener('click', (e) => { if (e.defaultPrevented) return; const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });

/* ============================================================
   HOME
   ============================================================ */
let lens = null, heroSeen = true;
inits.home = () => {
  const hero = $('#hero'), canvas = $('#heroCanvas'), img = new Image();
  // the cover, seen through an old swirling lens
  img.onload = () => {
    try {
      lens = new Lens(canvas, img, { mobile: touch });
      lens.set({ ap: .8, sw: .85, cat: .5, bub: .3 });
      if (calm) lens.rack(0);
      if (current === 'home' && heroSeen) lens.play();
      hero.classList.add('ready');
    } catch (err) { canvas.remove(); hero.classList.add('no-gl'); console.warn('lens off:', err.message); }
  };
  img.src = 'img/cover.webp';
  let idleT = 0;
  const aim = (x, y) => { if (!lens) return; const r = canvas.getBoundingClientRect(); const u = (x - r.left) / r.width, v = (y - r.top) / r.height; if (u < 0 || u > 1 || v < 0 || v > 1) return; lens.focus(u, v); lens.tilt(u - .5, v - .5); idleT = performance.now(); };
  hero.addEventListener('pointermove', (e) => aim(e.clientX, e.clientY));
  hero.addEventListener('pointerdown', (e) => {
    aim(e.clientX, e.clientY); $('#hint').style.opacity = 0;
    // a tap flares the lens: it racks out and back into focus
    if (lens && !calm) lens.rack(.7);
  });
  // with nobody steering, the focus wanders slowly on its own
  // checked twice a second, not every frame; the lens eases between targets itself
  setInterval(() => {
    const now = performance.now();
    if (lens && current === 'home' && heroSeen && !document.hidden && now - idleT > 3000 && !calm) { const t = now / 1000; lens.focus(.5 + Math.sin(t * .23) * .22, .45 + Math.sin(t * .31) * .18); }
  }, 500);
  new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting; if (!lens) return; if (heroSeen && current === 'home') lens.play(); else lens.stop(); }).observe(hero);

  // the work, as numbered frames
  const frames = $('#frames');
  const manta = '<div class="manta"><svg viewBox="0 0 100 60" aria-hidden="true"><path d="M50 8c6 0 9 6 12 12 8-2 22-4 38 6-12 2-22 8-30 16-4 4-10 8-12 18-2-6-3-10-8-10s-6 4-8 10c-2-10-8-14-12-18C22 34 12 28 0 26c16-10 30-8 38-6 3-6 6-12 12-12z"/></svg></div>';
  frames.innerHTML = PROJECTS.map((p, i) => {
    const ext = p.href && p.href.startsWith('http');
    return `<a class="frame open${p.wide ? ' wide' : ''}" href="${p.c ? '#case-' + p.c : p.href || '#work'}" data-cat="${p.cat}" ${ext ? 'target="_blank" rel="noopener"' : ''} ${p.lab ? 'data-lab="1"' : ''} ${p.c ? `data-case="${p.c}"` : ''}>
      ${p.manta ? manta : `<img src="img/${p.img}.webp" alt="" loading="lazy"><img class="sharp" src="img/${p.img}.webp" alt="" loading="lazy" aria-hidden="true">`}
      <span class="no">▸ ${String(i + 1).padStart(2, '0')}</span><span class="tag">${p.go || 'Open case'}</span>
      <div class="meta"><small>${p.tag}</small><h3>${p.t}</h3><p>${p.d}</p></div>
    </a>`;
  }).join('');
  // liquid focus: over a blurred frame, three soft drops trail the pointer and show the sharp picture through them
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calm) {
    let on = null, raf = 0, R = 0, RT = 0, tx = 0, ty = 0;
    const d = [{ x: 0, y: 0, k: .32 }, { x: 0, y: 0, k: .16 }, { x: 0, y: 0, k: .08 }];
    const tick = () => {
      if (!on) { raf = 0; return; }
      R += (RT - R) * .14;
      d.forEach((p, i) => { p.x += (tx - p.x) * p.k; p.y += (ty - p.y) * p.k; const s = on.style; s.setProperty(`--x${i + 1}`, p.x.toFixed(1) + 'px'); s.setProperty(`--y${i + 1}`, p.y.toFixed(1) + 'px'); s.setProperty(`--r${i + 1}`, (R * [1, .72, .5][i]).toFixed(1) + 'px'); });
      if (RT === 0 && R < 1) { on.classList.remove('liquid'); on = null; raf = 0; return; }
      raf = requestAnimationFrame(tick);
    };
    frames.addEventListener('pointerover', (e) => {
      const f = e.target.closest('.frame'); if (!f || !f.querySelector('.sharp')) return;
      if (f === on) { RT = Math.max(110, f.getBoundingClientRect().width * .26); if (!raf) raf = requestAnimationFrame(tick); return; }
      if (on) on.classList.remove('liquid');
      const r = f.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top;
      d.forEach(p => { p.x = tx; p.y = ty; }); on = f; R = 0; RT = Math.max(110, r.width * .26);
      f.classList.add('liquid'); if (!raf) raf = requestAnimationFrame(tick);
    });
    frames.addEventListener('pointermove', (e) => { if (!on) return; const r = on.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; });
    frames.addEventListener('pointerout', (e) => { if (on && !on.contains(e.relatedTarget)) RT = 0; });
    // press: the drop floods the whole frame
    frames.addEventListener('pointerdown', () => { if (on) RT = on.getBoundingClientRect().width * 1.4; });
  }
  frames.addEventListener('click', (e) => {
    const f = e.target.closest('.frame'); if (!f) return;
    if (f.dataset.case) { e.preventDefault(); openCase(f.dataset.case); }
  });
  const filters = $('#filters');
  filters.innerHTML = CATS.map(([k, l], i) => `<button class="chip" aria-pressed="${i === 0}" data-k="${k}">${l}</button>`).join('');
  filters.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', filters).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.frame', frames).forEach(f => { const on = b.dataset.k === 'all' || f.dataset.cat === b.dataset.k; f.hidden = !on; });
    frames.classList.toggle('filtered', b.dataset.k !== 'all');
  });

  // material lab (off the page for now; kept for when the thesis data is ready)
  const sw = $('#swatches');
  if (!sw || !$('#rake')) return;
  rake($('#rake'));
  sw.innerHTML = SAMPLES.map(([s, l], i) => `<button aria-pressed="${i === 0}" data-i="${i}" aria-label="Sample ${i + 1}: ${l}"><img src="img/${s}.webp" alt=""></button>`).join('');
  sw.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', sw).forEach(x => x.setAttribute('aria-pressed', x === b));
    const i = +b.dataset.i, [s, l] = SAMPLES[i];
    $$('#rake img').forEach(im => { im.src = `img/${s}.webp`; });
    $('#rakeLabel').textContent = `Sample 0${i + 1} · ${l}`;
  });
};
onShow.home = () => lens && heroSeen && lens.play();
onHide.home = () => lens && lens.stop();

function rake(el) {
  let user = 0;
  const set = (x, y) => { el.style.setProperty('--x', x + '%'); el.style.setProperty('--y', y + '%'); };
  const move = (e) => { const r = el.getBoundingClientRect(); user = performance.now(); set(clamp((e.clientX - r.left) / r.width * 100, 0, 100), clamp((e.clientY - r.top) / r.height * 100, 0, 100)); };
  el.addEventListener('pointermove', move); el.addEventListener('pointerdown', move);
  const idle = (now) => {
    if (el.isConnected && el.offsetParent) {
      // on a phone the bead is the light too
      const B = window.Bead && window.Bead.state, r = el.getBoundingClientRect();
      if (touch && B && (B.held || B.free) && B.x > r.left && B.x < r.right && B.y > r.top && B.y < r.bottom) { user = now; set((B.x - r.left) / r.width * 100, (B.y - r.top) / r.height * 100); }
      else if (now - user > 2500 && !calm) { const t = now / 1000; set(50 + Math.sin(t * .6) * 34, 50 + Math.sin(t * .9) * 26); }
    }
    requestAnimationFrame(idle);
  };
  requestAnimationFrame(idle);
}

/* ============================================================
   ABOUT
   ============================================================ */
const row = ([y, b, s]) => `<div class="tl-row"><span class="y">${y}</span><div><b>${b}</b>${s ? `<span>${s}</span>` : ''}</div></div>`;
function develop(el, wait = 250) {
  el.classList.remove('dev'); void el.offsetWidth;
  clearTimeout(el._dev); el._dev = setTimeout(() => el.classList.add('dev'), calm ? 0 : wait);
}
inits.about = () => {
  // after hours: renders and walks, mixed like a contact sheet
  const R = ['day40', 'day22', 'day13', 'day44', 'day41', 'day14', 'day51', 'day27', 'day36', 'day62', 'day24', 'day45', 'day53', 'day32', 'day59', 'day49', 'day63', 'ee'];
  const play = $('#play');
  play.innerHTML = R.map(k => `<button class="pic" aria-label="Open render"><img src="img/play/r-${k}.webp" alt="A Blender render from @renderdiaries" loading="lazy"></button>`).join('');
  // the renders open like a lens aperture as they come into view
  if (!calm) {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ap-in'); io.unobserve(e.target); } }), { threshold: .2 });
    $$('.pic', play).forEach((p, i) => { p.classList.add('ap'); p.style.setProperty('--ap-d', (i % 4) * .09 + 's'); io.observe(p); });
  }
  play.addEventListener('click', (e) => { const b = e.target.closest('.pic'); if (b) openPic($('img', b).src, $('img', b).alt); });
  $('#edu').innerHTML = EDU.map(row).join('');
  $('#exp').innerHTML = EXP.map(row).join('');
  $('#ach').innerHTML = ACH.map(row).join('');
  $('#kit').innerHTML = KIT.map(([g, items]) => `<div class="kit-group"><h4>${g}</h4><div class="kit">${items.map(i => `<span>${i}</span>`).join('')}</div></div>`).join('');
  const dev = $('#develop');
  dev.addEventListener('click', () => develop(dev));
  dev.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); develop(dev); } });
};
// the portrait develops every time you come to the page, once the iris has opened
onShow.about = () => develop($('#develop'), 900);
inits.contact = () => {
  $('#copyMail').addEventListener('click', async (e) => { const h = e.currentTarget.dataset.h; try { await navigator.clipboard.writeText(h); toast('Copied. Talk soon!'); } catch { toast(h); } });
};

/* ============================================================
   FLOW KITCHEN
   ============================================================ */
inits['flow-kitchen'] = (root) => {
  const list = $('#envList'), imgs = $$('#envSwap img');
  const env = (k) => { list.innerHTML = ENV[k].map(t => `<li>${t}</li>`).join(''); imgs.forEach((im, i) => im.classList.toggle('off', i !== k)); $$('#envSeg button').forEach((b, i) => b.setAttribute('aria-pressed', i === k)); };
  env(0);
  $('#envSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); b && env(+b.dataset.k); });

  $('#diamond').addEventListener('click', (e) => {
    const b = e.target.closest('.node'); if (!b) return;
    $$('#diamond .node').forEach(n => n.setAttribute('aria-pressed', n === b));
    const read = $('#diamondRead'); read.style.opacity = 0;
    setTimeout(() => { read.textContent = DIAMOND[+b.dataset.i]; read.style.opacity = 1; }, 180);
  });

  const stage = $('#stage'), fl = $('#featList'), det = $('#featDetail');
  stage.insertAdjacentHTML('beforeend', FEATS.map((f, i) => `<button class="hot" style="left:${f.x}%;top:${f.y}%" data-i="${i}" data-l="${f.t}" aria-expanded="false" aria-label="${f.t}"></button>`).join(''));
  fl.innerHTML = FEATS.map((f, i) => `<button data-i="${i}" aria-pressed="false">${f.t}<span>${f.s}</span></button>`).join('');
  const pick = (i, anim = true) => {
    $$('.hot', stage).forEach((h, j) => h.setAttribute('aria-expanded', j === i));
    $$('button', fl).forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    const f = FEATS[i];
    det.innerHTML = `<img src="img/${f.img}.webp" alt="${f.t} detail render" data-tool="loupe"><div><h3>✱${f.t}</h3><p>${f.p}</p></div>`;
    if (anim && !calm) det.animate([{ opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 600, easing: 'cubic-bezier(.2,.7,0,1)' });
  };
  stage.addEventListener('click', (e) => { const h = e.target.closest('.hot'); h && pick(+h.dataset.i); });
  fl.addEventListener('click', (e) => { const b = e.target.closest('button'); b && pick(+b.dataset.i); });
  pick(0, false);

  $('#fanBtn').addEventListener('click', (e) => {
    const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); $('#airbox').classList.toggle('on', on);
    $('span', b).textContent = on ? 'Fan running · turn it off' : 'Turn the fan on';
  });

  $('#parts').innerHTML = xvList(PARTS);
  $('#fkPins').innerHTML = xvPins(PARTS);

  /* modular plug system: four steps, one picture each; the last one is the light-ring toggle */
  const PG = [
    ['Where', 'Round sockets sit where you need power: one at the edge of the worktop, one inside the cabinet.'],
    ['Rail', 'The sockets sit side by side in a rail, so each appliance has its own place to plug in.'],
    ['Inside', 'Cut through, the plug sits flush in its socket housing, with the contacts hidden inside.'],
    ['Light ring', 'A light ring on each plug shows its state at a glance. Try it.']];
  const pgPick = (s) => {
    $$('#pgSeg button').forEach(b => { const on = +b.dataset.s === s; b.setAttribute('aria-selected', on); b.setAttribute('aria-pressed', on); });
    $$('#pgStage figure').forEach(f => f.classList.toggle('on', +f.dataset.s === s));
    $('#pgRead').innerHTML = `<b>${PG[s][0]}</b>${PG[s][1]}`;
    $('#pgCtl').hidden = s !== 3;
    const seg = $('#pgSeg'), tab = $(`button[data-s="${s}"]`, seg);
    const sr = seg.getBoundingClientRect(), tr = tab.getBoundingClientRect();
    seg.scrollLeft += tr.left + tr.width / 2 - sr.left - sr.width / 2;
  };
  $('#pgSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); b && pgPick(+b.dataset.s); });
  pgPick(0);

  $('#plugBtn').addEventListener('click', (e) => {
    const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); $('#plug').classList.toggle('on', on);
    $('#plugState').classList.toggle('on', on);
    $('#plugState span').textContent = on ? 'Green: powered and running' : 'Orange: connected, standing by';
    $('span', b).textContent = on ? 'Switch it off' : 'Plug it in';
  });
  $('#plug').addEventListener('click', () => $('#plugBtn').click());

  const para = $$('#para img');
  const onScroll = () => {
    if (current !== 'flow-kitchen') return;
    para.forEach(im => { const r = im.getBoundingClientRect(), c = r.top + r.height / 2 - innerHeight / 2; im.style.transform = `translateY(${(c * +im.dataset.speed).toFixed(1)}px)`; });
  };
  if (!calm) addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });

  $$('.rail-nav button', root).forEach(b => b.addEventListener('click', () => { const r = $('#' + b.dataset.rail); r.scrollBy({ left: +b.dataset.d * r.clientWidth * .7, behavior: 'smooth' }); }));
  $$('.rail', root).forEach(r => r.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); r.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * r.clientWidth * .7, behavior: 'smooth' }); }
  }));
};
onShow['flow-kitchen'] = () => { const h = $('#fkHero'); h.classList.remove('in'); requestAnimationFrame(() => setTimeout(() => h.classList.add('in'), 80)); fkBar(); };
onHide['flow-kitchen'] = () => { document.body.classList.remove('on-fk'); };
/* Flow Kitchen gets the same top bar as the other project pages */
function fkBar() {
  let bar = $('#fkBar');
  if (!bar) {
    const W = (window.WORK || []).filter(w => !w.lab && !w.bdc), i = Math.max(0, W.findIndex(w => w.k === 'fk')), n = W.length || 1;
    const prev = W[(i + n - 1) % n] || {}, next = W[(i + 1) % n] || {};
    const pad = (x) => String(x).padStart(2, '0');
    bar = document.createElement('div'); bar.id = 'fkBar'; bar.className = 'case-bar fk-bar';
    bar.innerHTML = `<a class="cb-back" href="#work"><span aria-hidden="true">←</span> All work</a>
      <div class="cb-mid"><small>${pad(i + 1)} / ${pad(n)}</small><b>Flow Kitchen</b></div>
      <div class="cb-nav"><button class="cb-go" type="button" data-fk-go="${prev.k}" aria-label="Previous project: ${prev.t}">←</button><button class="cb-go" type="button" data-fk-go="${next.k}" aria-label="Next project: ${next.t}">→</button><a class="case-x" href="#work" aria-label="Close">×</a></div>
      <i class="cb-prog" aria-hidden="true"></i>`;
    $('[data-view="flow-kitchen"]').prepend(bar);
    bar.addEventListener('click', (e) => { const g = e.target.closest('[data-fk-go]'); if (g && window.goWork) window.goWork(g.dataset.fkGo); });
    const upd = () => { if (current !== 'flow-kitchen') return; const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight); bar.style.setProperty('--p', p.toFixed(4)); bar.classList.toggle('scrolled', scrollY > 40); };
    addEventListener('scroll', upd, { passive: true }); bar._upd = upd;
  }
  document.body.classList.add('on-fk'); bar._upd();
}

/* ============================================================
   DESIGN LANGUAGE
   ============================================================ */
inits['design-language'] = (root) => {
  const cols = $('#colors');
  cols.innerHTML = COLORS.map(([n, h, u]) => `<button class="color" data-h="${h}"><i style="background:${h}"></i><div><b>${n}</b><span>${h} · ${u}</span></div></button>`).join('');
  cols.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.h); toast(`Copied ${b.dataset.h}`); } catch { toast(b.dataset.h); }
  });

  const tc = $('#toolCards');
  const icons = (window.Bead && window.Bead.icons) || {};
  // no bead on touch screens, so no tools to try there
  if (!window.Bead) { const sec = tc.closest('.sec'); if (sec) sec.hidden = true; }
  else tc.innerHTML = TOOLCARDS.filter(([k]) => !touch || k !== 'measure').map(([k, l, n, d]) => `<button class="tool-card" data-t="${k}">${icons[k] || ''}<b>${l}${touch ? '' : ` <kbd>${n}</kbd>`}</b><span>${d}</span><em>Try it</em></button>`).join('');
  tc.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b && window.Bead) { window.Bead.useTool(b.dataset.t); } });

  const rd = $('#rackDemo');
  rd.addEventListener('pointerenter', () => rd.classList.add('focused')); rd.addEventListener('pointerleave', () => rd.classList.remove('focused'));
  rd.addEventListener('click', () => rd.classList.toggle('focused'));

  const g = $('#blades');
  let open = 1, anim = 0;
  const blades = (v, rot) => {
    const R = 44, r = Math.max(.5, v * 40);
    let s = `<defs><radialGradient id="ig"><stop offset="0" stop-color="#ffd2a1"/><stop offset=".6" stop-color="#ff8a2b"/><stop offset="1" stop-color="#f0221b"/></radialGradient></defs>`;
    const pts = Array.from({ length: 6 }, (_, i) => { const a = rot + i * Math.PI / 3; return [r * Math.cos(a), r * Math.sin(a)]; });
    s += `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="url(#ig)"/>`;
    pts.forEach((p, i) => { const a = rot + i * Math.PI / 3 + Math.PI / 2; s += `<line x1="${p[0]}" y1="${p[1]}" x2="${p[0] + R * 1.4 * Math.cos(a)}" y2="${p[1] + R * 1.4 * Math.sin(a)}" stroke="#3a302b" stroke-width="1.2"/>`; });
    g.innerHTML = s;
  };
  blades(1, 0);
  $('#irisDemo').addEventListener('click', () => {
    cancelAnimationFrame(anim);
    const from = open, to = open > .5 ? .12 : 1, t0 = performance.now(); open = to;
    const step = (now) => { const k = clamp((now - t0) / 700, 0, 1), e = 1 - Math.pow(1 - k, 3), v = from + (to - from) * e; blades(v, (1 - v) * 1.2); if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  });

  rake($('#rakeDemo'));
  $$('.demo .hot', root).forEach(h => h.addEventListener('click', () => h.setAttribute('aria-expanded', h.getAttribute('aria-expanded') !== 'true')));
};

route();
}

/* ============================================================
   Film viewer: any [data-film] opens a player over the page.
   Native controls (play, seek, volume, full screen) plus speed.
   ============================================================ */
(() => {
  const dlg = document.createElement('dialog');
  dlg.className = 'film-dlg';
  dlg.innerHTML = `<div class="fd-top"><b class="fd-title"></b>
      <div class="fd-speed" role="group" aria-label="Playback speed">${[0.75, 1, 1.5, 2].map(s => `<button type="button" data-s="${s}" aria-pressed="${s === 1}">${s}×</button>`).join('')}</div>
      <button type="button" class="fd-x" aria-label="Close the film">✕</button></div>
    <video controls playsinline preload="metadata"></video>`;
  document.body.append(dlg);
  const v = dlg.querySelector('video'), title = dlg.querySelector('.fd-title');
  const close = () => { v.pause(); dlg.close(); };
  dlg.addEventListener('close', () => { v.pause(); v.removeAttribute('src'); v.load(); });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('.fd-x')) return close();
    const b = e.target.closest('.fd-speed button'); if (!b) return;
    v.playbackRate = +b.dataset.s;
    dlg.querySelectorAll('.fd-speed button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-film]'); if (!f) return;
    e.preventDefault(); e.stopPropagation();
    title.textContent = f.dataset.title || '';
    v.poster = f.dataset.poster || ''; v.src = f.dataset.film; v.playbackRate = 1;
    dlg.querySelectorAll('.fd-speed button').forEach(x => x.setAttribute('aria-pressed', x.dataset.s === '1'));
    dlg.showModal(); v.play().catch(() => {});
  }, true);
})();