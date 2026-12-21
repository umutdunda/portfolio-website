/* ============================================================
   Flow Kitchen — the app, live inside a phone.
   Rebuilt from the app screens in the project booklet, so it
   stays sharp at any size and can be tried, not just looked at.
   ============================================================ */
(function () {
  const screen = document.getElementById('appScreen');
  if (!screen) return;
  const $ = (s, r = screen) => r.querySelector(s);
  const $$ = (s, r = screen) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ICON = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    appl: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    sess: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c3 0 5 2 5 5"/>',
    store: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    stove: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="9" cy="12" r="2.4"/><circle cx="15" cy="12" r="2.4"/>',
    oven: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="6" y="9" width="9" height="7" rx="1"/><path d="M18 9v1M18 12v1"/>',
    coffee: '<path d="M8 3v3M12 3v3M16 3v3"/><path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M17 11h2a2 2 0 0 1 0 4h-2"/>',
    micro: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="6" y="8" width="9" height="8" rx="1"/><path d="M18 9v6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="M15 5l-7 7 7 7"/>', check: '<path d="M5 12l5 5 9-10"/>', arrow: '<path d="M9 5l7 7-7 7"/>',
  };
  const ico = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  const S = {
    tab: 'home',
    appl: [
      { n: 'Electric stove', i: 'stove', s: 'free' },
      { n: 'Toaster oven', i: 'oven', s: 'use', u: 'Maria K.', t: '14:30' },
      { n: 'Coffee machine', i: 'coffee', s: 'free' },
      { n: 'Microwave', i: 'micro', s: 'res', u: 'Alex T.', t: '16:00' },
    ],
    sess: [
      { t: 'Sunday dinner', w: 'Tomorrow, 18:00', m: 'Italian pasta night', p: ['You', 'Maria K.', 'Alex T.', 'Sam L.'] },
      { t: 'Weekend brunch', w: 'Saturday, 10:00', m: 'Pancakes and coffee', p: ['You', 'Maria K.', 'Chris P.'] },
    ],
    store: [
      ['Vegetables', [['Tomatoes', .82], ['Onions', .14], ['Bell peppers', .7], ['Carrots', .45]]],
      ['Staples', [['Olive oil', .76], ['Rice', .12], ['Pasta', .5], ['Flour', .72]]],
      ['Dairy and eggs', [['Milk', .4], ['Butter', .18], ['Eggs', .8], ['Cheese', .52]]],
    ],
    asked: new Set(), fresh: -1, day: 13,
  };
  const STATE = { free: ['Available', 'g'], use: ['In use', 'o'], res: ['Reserved', 'k'] };
  const level = (v) => v < .25 ? ['Low', 'o'] : v < .6 ? ['Medium', 'm'] : ['Good', 'g'];

  const TABS = [
    ['home', 'Home', 'Everything at a glance: how often the kitchen brought people together this week, the next booked evening and which appliances are free right now.'],
    ['appl', 'Appliances', 'Every appliance on the unit reports its state: free, in use or reserved, and until when. Tap a free one to reserve it for tonight.'],
    ['sess', 'Sessions', 'Book the shared kitchen for an evening, say what you will cook and invite the neighbours. Tap Create session and try it.'],
    ['store', 'Storage', 'The unit knows what is on board. Low items go on the refill list and the serviced apartment can top them up. Tap a low item to ask for it.'],
  ];

  /* ---------- screens ---------- */
  const free = () => S.appl.filter(a => a.s === 'free').length;
  const home = () => `
    <h4 class="a-h" role="heading" aria-level="3">Your Flow Kitchen</h4><p class="a-sub">Shared cooking workspace for service apartments</p>
    <div class="a-stats"><div><small>This week</small><b>Cooked together ${S.sess.length + 1} times</b></div><div><small>Average wait</small><b>12 minutes</b></div></div>
    <h5 class="a-h5">Next session</h5>
    <button class="a-dark" data-go="sess"><b>${esc(S.sess[0].t)}</b><span>${esc(S.sess[0].w)}</span><em>${S.sess[0].p.length} people attending</em><i>View details ${ico('arrow')}</i></button>
    <h5 class="a-h5">Workspace</h5>
    <button class="a-dark" data-go="appl"><b>Available now</b><span>${free()} of ${S.appl.length} appliances are free</span><i>View appliances ${ico('arrow')}</i></button>
    <div class="a-tiles">${S.appl.map(a => `<span class="t-${STATE[a.s][1]}">${ico(a.i)}<small>${a.n}</small></span>`).join('')}</div>
    <h5 class="a-h5">Quick access</h5>
    <div class="a-quick"><button data-go="sess">Schedule ${ico('arrow')}</button><button data-go="store">Inventory ${ico('arrow')}</button><button data-go="store">Refill list ${ico('arrow')}</button></div>`;
  const appl = () => `
    <h4 class="a-h" role="heading" aria-level="3">Appliances</h4><p class="a-sub">Braun appliances on the shared unit</p>
    ${S.appl.map((a, i) => `<button class="a-card c-${STATE[a.s][1]}${a.u === 'You' ? ' mine' : ''}" data-ap="${i}" ${a.s === 'use' || (a.s === 'res' && a.u !== 'You') ? 'aria-disabled="true"' : ''}>
      <span class="a-ic">${ico(a.i)}</span><span class="a-nm"><b>${a.n}</b><em>${STATE[a.s][0]}${a.u === 'You' ? ' by you' : ''}</em></span>
      ${a.u ? `<span class="a-who"><small>${a.s === 'use' ? 'Used by' : 'Booked by'}</small><b>${a.u}</b><small>until</small><b>${a.t}</b></span>` : `<span class="a-act">Reserve</span>`}</button>`).join('')}
    <div class="a-key"><small>Status</small><span class="k-g">Available</span><span class="k-o">In use</span><span class="k-k">Reserved</span></div>`;
  const sess = () => `
    <h4 class="a-h" role="heading" aria-level="3">Sessions</h4><p class="a-sub">January 2026</p>
    <div class="a-week">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => `<button data-day="${12 + i}" aria-pressed="${12 + i === S.day}"><small>${d}</small><b>${12 + i}</b></button>`).join('')}</div>
    <button class="a-cta" data-create>${ico('plus')} Create session</button>
    <h5 class="a-h5">Upcoming</h5>
    ${S.sess.map((s, i) => `<article class="a-sess${i === S.fresh ? ' fresh' : ''}"><b>${esc(s.t)}</b><span>${esc(s.w)}</span><em>${esc(s.m)}</em><small>Attendees (${s.p.length})</small><div>${s.p.map(p => `<i>${p}</i>`).join('')}</div></article>`).join('')}`;
  const store = () => `
    <h4 class="a-h" role="heading" aria-level="3">Storage</h4><p class="a-sub">Shared food on the unit</p>
    ${S.store.map(([g, items], gi) => `<h5 class="a-h5">${g}</h5>${items.map(([n, v], ii) => { const [l, c] = level(v), k = gi + '-' + ii, asked = S.asked.has(k);
      return `<button class="a-item l-${c}${asked ? ' asked' : ''}" data-it="${k}" ${c === 'g' ? 'aria-disabled="true"' : ''}><span><b>${n}</b><small>${asked ? 'Refill asked' : l}</small></span><i style="--v:${v}"></i></button>`; }).join('')}`).join('')}
    <button class="a-cta" data-refill>Refill list · ${S.store.flatMap(x => x[1]).filter(x => x[1] < .25).length} low</button>`;
  const create = () => `
    <button class="a-back" data-back>${ico('back')} Sessions</button>
    <h4 class="a-h" role="heading" aria-level="3">Create session</h4>
    <label class="a-f"><small>Session title</small><input id="aTitle" maxlength="28" placeholder="e.g. Sunday dinner, Weekend brunch"></label>
    <label class="a-f"><small>Meal or menu</small><input id="aMeal" maxlength="32" placeholder="e.g. Italian pasta night"></label>
    <div class="a-f"><small>Day</small><div class="a-week sm">${[12, 13, 14, 15, 16, 17, 18].map(d => `<button data-day="${d}" aria-pressed="${d === S.day}"><b>${d}</b></button>`).join('')}</div></div>
    <div class="a-f"><small>Appliances needed</small>${['Coffee machine', 'Induction cooktop', 'Compact oven', 'Food processor'].map((a, i) => `<label class="a-chk"><input type="checkbox"${i === 1 ? ' checked' : ''}><span>${a}</span></label>`).join('')}</div>
    <button class="a-cta orange" data-make>Create session</button>`;
  const PANE = { home, appl, sess, store, create };

  /* ---------- the frame ---------- */
  screen.innerHTML = `<div class="a-status"><b>9:41</b><span class="island"></span><span class="sig"><i></i><i></i><i></i><i></i></span></div>
    <header class="a-top"><b class="a-logo">BRAUN</b><span>${ico('bell')}${ico('user')}</span></header>
    <div class="a-body" id="aBody"></div>
    <nav class="a-nav">${TABS.map(([k, l]) => `<button data-tab="${k}">${ico(k)}<small>${l}</small></button>`).join('')}</nav>
    <div class="a-toast" id="aToast" role="status"></div>`;
  const body = $('#aBody'), toastEl = $('#aToast');
  let tt;
  const toast = (t) => { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 1800); };

  const tabs = document.getElementById('appTabs'), read = document.getElementById('appRead');
  tabs.innerHTML = TABS.map(([k, l], i) => `<button role="tab" data-tab="${k}" aria-selected="false"><b>0${i + 1}</b>${l}</button>`).join('');

  const ORDER = ['home', 'appl', 'sess', 'store', 'create'];
  const draw = (keepScroll) => { const y = body.scrollTop; body.innerHTML = `<div class="a-pane">${PANE[S.tab]()}</div>`; if (keepScroll) body.scrollTop = y; };
  const go = (t) => {
    if (t === S.tab) { body.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); return; }
    const dir = ORDER.indexOf(t) > ORDER.indexOf(S.tab) ? 1 : -1;
    S.tab = t; draw(); body.scrollTop = 0;
    if (!calm) $('.a-pane', body).animate([{ transform: `translateX(${dir * 26}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
    const nt = t === 'create' ? 'sess' : t;
    $$('.a-nav button').forEach(b => b.setAttribute('aria-current', b.dataset.tab === nt));
    [...tabs.children].forEach(b => b.setAttribute('aria-selected', b.dataset.tab === nt));
    const T = TABS.find(x => x[0] === nt);
    read.innerHTML = `<b>${T[1]}</b>${T[2]}`;
  };

  screen.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab],[data-go]'); if (t) return go(t.dataset.tab || t.dataset.go);
    const ap = e.target.closest('[data-ap]');
    if (ap) {
      const a = S.appl[+ap.dataset.ap];
      if (a.s === 'free') { Object.assign(a, { s: 'res', u: 'You', t: '19:30' }); toast(`${a.n} is yours until 19:30`); }
      else if (a.u === 'You') { Object.assign(a, { s: 'free', u: null, t: null }); toast(`${a.n} is free again`); }
      else toast(a.s === 'use' ? `${a.u} is using it until ${a.t}` : `Reserved by ${a.u}`);
      return draw(true);
    }
    const it = e.target.closest('[data-it]');
    if (it) {
      const [gi, ii] = it.dataset.it.split('-').map(Number), item = S.store[gi][1][ii];
      if (item[1] >= .6) return toast(`${item[0]}: plenty left`);
      if (S.asked.has(it.dataset.it)) return toast('Already on its way');
      S.asked.add(it.dataset.it); toast(`Refill asked: ${item[0]}`); draw(true);
      setTimeout(() => { item[1] = .9; S.asked.delete(it.dataset.it); if (S.tab === 'store') draw(true); }, calm ? 0 : 1600);
      return;
    }
    if (e.target.closest('[data-refill]')) { const low = S.store.flatMap(x => x[1]).filter(x => x[1] < .25); return toast(low.length ? 'Low: ' + low.map(x => x[0]).join(', ') : 'Nothing is low'); }
    const day = e.target.closest('[data-day]');
    if (day) { S.day = +day.dataset.day; $$('[data-day]').forEach(b => b.setAttribute('aria-pressed', b === day)); return; }
    if (e.target.closest('[data-create]')) return go('create');
    if (e.target.closest('[data-back]')) return go('sess');
    if (e.target.closest('[data-make]')) {
      const t = $('#aTitle').value.trim() || 'Game night', m = $('#aMeal').value.trim() || 'Snacks and a board game';
      const wd = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][S.day - 12];
      S.sess.push({ t, w: `${wd} ${S.day} Jan, 19:00`, m, p: ['You'] }); S.fresh = S.sess.length - 1;
      go('sess'); toast('Session created. Invites sent.');
      requestAnimationFrame(() => { const f = $('.a-sess.fresh'); f && body.scrollTo({ top: f.offsetTop - 80, behavior: calm ? 'auto' : 'smooth' }); });
    }
  });
  tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); b && go(b.dataset.tab); });
  tabs.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = TABS.findIndex(x => x[0] === (S.tab === 'create' ? 'sess' : S.tab)), n = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4;
    go(TABS[n][0]); tabs.children[n].focus();
  });
  S.tab = ''; go('home');

  // the phone leans toward the pointer, a little
  const dev = document.getElementById('device');
  if (!calm && matchMedia('(hover:hover)').matches) {
    dev.addEventListener('pointermove', (e) => { const r = dev.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; dev.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg'); dev.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg'); });
    dev.addEventListener('pointerleave', () => { dev.style.setProperty('--rx', '0deg'); dev.style.setProperty('--ry', '0deg'); });
  }
})();
