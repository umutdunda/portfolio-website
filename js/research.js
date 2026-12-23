/* ============================================================
   Flow Kitchen — the research from the project booklet, made touchable
   ============================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fmt = (n) => n.toLocaleString('en-US');
  const press = (group, b) => $$('button', group).forEach(x => x.setAttribute('aria-pressed', x === b));
  // run once when an element first comes into view
  const onSeen = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { fn(); o.disconnect(); } }, { threshold: .25 }).observe(el);
  const countUp = (el, to, suffix = '', ms = 1100) => {
    if (calm) { el.textContent = to + suffix; return; }
    const t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suffix; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  if (!$('#era')) return;

  /* ---------- the kitchen through time ---------- */
  const ERA = [
    'One fixed room, planned to the centimetre so one person can work fast. It became the model for the fitted kitchen.',
    'As cities grow denser and cultures mix, new ways of living appear. The kitchen splits into a tiny private corner and a shared room.',
    'The kitchen stops being a place. It becomes a unit that moves with the people: to the private room on a weekday, to the shared kitchen for an evening together.',
  ];
  const era = $('#era'), eraRead = $('#eraRead');
  const setEra = (i) => { press(era, $$('button', era)[i]); era.style.setProperty('--k', i / 2); eraRead.textContent = ERA[i]; };
  era.addEventListener('click', (e) => { const b = e.target.closest('button'); b && setEra(+b.dataset.i); });
  setEra(2);

  /* ---------- three forces, read as 100 people ---------- */
  const FORCES = [
    { k: 'Cities', stats: [
      { b: 'Today', v: 56, n: '56%', t: 'of the world’s people live in cities today.' },
      { b: '2050', v: 68, n: '68%', t: 'are expected to live in cities by 2050. Housing gets tighter and more expensive.' }] },
    { k: 'Moving', stats: [
      { b: 'Every year', v: 4, n: '3–5%', t: 'of people in big cities move every year for work, study or a change of life.' },
      { b: 'Germany 2023', v: 4, n: '3.2 M', t: 'people moved into or out of Germany in 2023: 1.9 million arrived and 1.3 million left.' }] },
    { k: 'Mixing', stats: [
      { b: 'Germany', v: 27, n: '27%', t: 'of Germany’s 84 million people have a migration background: born abroad, or with a parent who was.' },
      { b: 'Big cities', v: 30, n: '30%+', t: 'of the residents of many cities were born abroad.' }] },
  ];
  const dots = $('#dots'), dotsN = $('#dotsN'), dotsT = $('#dotsT'), forceSeg = $('#forceSeg'), statSeg = $('#statSeg');
  // fill bottom-up, row by row, like counting people in a room
  dots.innerHTML = Array.from({ length: 100 }, () => '<i></i>').join('');
  const dotEls = $$('i', dots).reverse();
  let force = 0;
  const showStat = (j) => {
    const s = FORCES[force].stats[j];
    press(statSeg, $$('button', statSeg)[j]);
    dotEls.forEach((d, i) => { d.classList.toggle('on', i < s.v); d.style.transitionDelay = calm ? '0s' : `${(i % 10) * 12 + Math.floor(i / 10) * 18}ms`; });
    dotsN.textContent = s.n; dotsT.textContent = s.t;
  };
  const showForce = (i) => {
    force = i; press(forceSeg, $$('button', forceSeg)[i]);
    statSeg.innerHTML = FORCES[i].stats.map((s, j) => `<button aria-pressed="${j === 0}" data-j="${j}">${s.b}</button>`).join('');
    showStat(0);
  };
  forceSeg.innerHTML = FORCES.map((f, i) => `<button aria-pressed="${i === 0}" data-i="${i}">${f.k}</button>`).join('');
  forceSeg.addEventListener('click', (e) => { const b = e.target.closest('button'); b && showForce(+b.dataset.i); });
  statSeg.addEventListener('click', (e) => { const b = e.target.closest('button'); b && showStat(+b.dataset.j); });
  showForce(0);
  dotEls.forEach(d => d.classList.remove('on'));
  onSeen(dots, () => showStat(0));

  /* ---------- where international students in Germany come from ---------- */
  const TOTAL = 420000;
  const ORIGIN = [['India', 49008, 'Asia'], ['China', 38687, 'Asia'], ['Türkiye', 18084, 'Middle East'], ['Austria', 15379, 'Europe'], ['Iran', 15159, 'Middle East'],
    ['Syria', 13379, 'Middle East'], ['Russia', 10593, 'Europe'], ['Italy', 10154, 'Europe'], ['Ukraine', 9914, 'Europe'], ['Pakistan', 9873, 'Asia'],
    ['Egypt', 8060, 'Africa'], ['Morocco', 7398, 'Africa'], ['Tunisia', 6852, 'Africa'], ['Cameroon', 6789, 'Africa'], ['France', 6759, 'Europe']];
  const REGIONS = ['Asia', 'Europe', 'Middle East', 'Africa'].map(r => [r, ORIGIN.filter(o => o[2] === r).reduce((a, o) => a + o[1], 0), r, ORIGIN.filter(o => o[2] === r).map(o => o[0]).join(', ')])
    .sort((a, b) => b[1] - a[1]);
  const origin = $('#origin'), originRead = $('#originRead');
  let mode = 'country';
  const drawOrigin = () => {
    const rows = mode === 'country' ? ORIGIN : REGIONS, max = rows[0][1];
    origin.innerHTML = rows.map(([n, v, , sub], i) => `<button class="bar" role="listitem" data-i="${i}" style="--w:${(v / max * 100).toFixed(1)}%;--d:${i * 40}ms"><span class="bn">${n}</span><span class="bt"><i></i></span><span class="bv">${fmt(v)}</span></button>`).join('');
    origin.classList.toggle('regions', mode === 'region');
    if (origin.dataset.seen) requestAnimationFrame(() => origin.classList.add('go'));
  };
  const readOrigin = (i) => {
    const rows = mode === 'country' ? ORIGIN : REGIONS, [n, v, , sub] = rows[i];
    $$('.bar', origin).forEach((b, j) => b.classList.toggle('hi', j === i));
    originRead.innerHTML = `<b>${n}</b> · ${fmt(v)} students · ${(v / TOTAL * 100).toFixed(1)}% of all international students${sub ? ` <span class="mute">(${sub})</span>` : ''}`;
  };
  origin.addEventListener('pointerover', (e) => { const b = e.target.closest('.bar'); b && readOrigin(+b.dataset.i); });
  origin.addEventListener('click', (e) => { const b = e.target.closest('.bar'); b && readOrigin(+b.dataset.i); });
  origin.addEventListener('focusin', (e) => { const b = e.target.closest('.bar'); b && readOrigin(+b.dataset.i); });
  $('#originSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; press($('#originSeg'), b);
    mode = b.dataset.k; origin.classList.remove('go'); drawOrigin(); readOrigin(0);
  });
  drawOrigin();
  onSeen(origin, () => { origin.dataset.seen = 1; origin.classList.add('go'); readOrigin(2); });

  /* ---------- the serviced apartment market ---------- */
  // USD billion; each year is read from the Grand View Research chart in the booklet
  const MARKET = [[2023, 1.62, .98], [2024, 1.70, 1.10], [2025, 1.80, 1.10], [2026, 1.90, 1.15], [2027, 2.00, 1.25], [2028, 2.13, 1.32],
    [2029, 2.28, 1.42], [2030, 2.47, 1.51], [2031, 2.67, 1.63], [2032, 2.88, 1.72], [2033, 3.14, 2.00]];
  const MAX = 5.4, market = $('#market'), marketRead = $('#marketRead');
  market.innerHTML = '<div class="grid" aria-hidden="true">' + [5, 4, 3, 2, 1].map(v => `<span style="bottom:${v / MAX * 100}%">$${v} B</span>`).join('') + '</div>' +
    '<div class="cols">' + MARKET.map(([y, s, l], i) => `<button class="col" data-i="${i}" aria-label="${y}: about ${(s + l).toFixed(1)} billion dollars" style="--s:${(s / MAX * 100).toFixed(2)}%;--l:${(l / MAX * 100).toFixed(2)}%;--d:${i * 50}ms"><span class="seg-l"></span><span class="seg-s"></span><small>${String(y).slice(2)}</small></button>`).join('') + '</div>' +
    '<div class="key"><span class="k-s">Under 30 nights</span><span class="k-l">30 nights and more</span></div>';
  const readYear = (i) => {
    const [y, s, l] = MARKET[i], t = s + l;
    $$('.col', market).forEach((c, j) => c.classList.toggle('hi', j === i));
    const tot = (y === 2024 ? 2.8 : y === 2033 ? 5.14 : t).toFixed(y === 2033 ? 2 : 1);
    marketRead.innerHTML = `<b>${y}</b> · about $${tot} billion · under 30 nights $${s.toFixed(1)} B (${Math.round(s / t * 100)}%) · 30 nights and more $${l.toFixed(1)} B`;
  };
  market.addEventListener('pointerover', (e) => { const c = e.target.closest('.col'); c && readYear(+c.dataset.i); });
  market.addEventListener('click', (e) => { const c = e.target.closest('.col'); c && readYear(+c.dataset.i); });
  market.addEventListener('focusin', (e) => { const c = e.target.closest('.col'); c && readYear(+c.dataset.i); });
  $('#staySeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; press($('#staySeg'), b); market.dataset.show = b.dataset.k; });
  market.dataset.show = 'all';
  onSeen(market, () => { market.classList.add('go'); readYear(1); });
  $$('.facts3 [data-count]').forEach(el => onSeen(el, () => countUp(el, +el.dataset.count, '%')));

  /* ---------- young adults away from home ---------- */
  const RATES = [
    ['s', 48, 'of students regularly eat out'], ['s', 65, 'of students say their eating habits changed since starting university'],
    ['s', 23, 'of students cook a fresh meal every day'], ['s', 24, 'of students in Berlin come from abroad'],
    ['s', 60, 'of international students who graduate in Germany start their career there'],
    ['y', 40, 'of young adults in Germany cook for themselves every day'], ['y', 41, 'of young Germans would rather try new recipes than traditional ones'],
    ['y', 92, 'say eating and drinking together is fundamental'],
    ['t', 36, 'of the serviced apartment market is travellers'], ['t', 48, 'of business travellers say their eating habits suffer on the road'],
  ];
  const rates = $('#rates'), C = 2 * Math.PI * 26;
  rates.innerHTML = RATES.map(([g, v, t]) => `<div class="rate glass" data-g="${g}" data-v="${v}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle r="26" cx="32" cy="32"/><circle class="arc" r="26" cx="32" cy="32" style="stroke-dasharray:0 ${C.toFixed(1)}"/></svg><b>${v}%</b><span>${t}</span></div>`).join('');
  const fill = (el) => { const v = +el.dataset.v; $('.arc', el).style.strokeDasharray = `${(C * v / 100).toFixed(1)} ${C.toFixed(1)}`; countUp($('b', el), v, '%'); };
  onSeen(rates, () => $$('.rate', rates).forEach((el, i) => setTimeout(() => fill(el), calm ? 0 : i * 70)));
  $('#rateSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; press($('#rateSeg'), b);
    $$('.rate', rates).forEach(el => el.classList.toggle('dim', b.dataset.k !== 'all' && el.dataset.g !== b.dataset.k));
  });

  /* ---------- personas ---------- */
  // research personas are not real people: a monogram, no made-up face
  const FACE = { sami: '#e0612e', marco: '#ffd2a1', anna: '#ff8a2b' };
  const face = (f, n) => `<span class="mono" style="--c:${FACE[f]}" aria-hidden="true">${n.split(' ').map(w => w[0]).join('')}</span>`;
  const PEOPLE = [
    { f: 'sami', n: 'Sami Yılmaz', a: 26, r: 'Master’s student, electrical engineering', tags: ['Berlin, Kreuzberg', 'Part-time at a start-up', 'Long stay'],
      d: 'Finishing his master’s in Berlin. Works part-time at a tech start-up and spends his free time with Turkish and international friends.', p: ['Familiar', 'Efficient', 'Simple'], c: ['Warmth', 'Shared experience', 'Easy interaction'] },
    { f: 'marco', n: 'Marco Rossi', a: 34, r: 'Business consultant', tags: ['A month in Berlin', 'Serviced apartment', 'Often travelling'],
      d: 'In Berlin for a month of training. Likes meeting people, but finds it hard to keep healthy routines on the road.', p: ['Healthy', 'Efficient', 'Simple'], c: ['Meaningful talk', 'Shared experience', 'Easy interaction'] },
    { f: 'anna', n: 'Anna Müller', a: 27, r: 'Master’s student, urban design', tags: ['TU Berlin', 'Freelance designer', 'Cooks most days'],
      d: 'Moved to Berlin for her master’s and freelances as a designer. She tries new recipes all the time and often shares meals with friends.', p: ['Adventurous', 'Efficient', 'Simple'], c: ['Fun', 'Shared experience', 'Easy interaction'] },
  ];
  const people = $('#people');
  const needs = (x, k, t) => `<div class="pn" data-k="${k}"><small>${t}</small><ul>${x[k].map((w, i) => `<li${i === 0 ? ' class="key"' : ''}>${w}</li>`).join('')}</ul></div>`;
  people.innerHTML = PEOPLE.map(x => `<article class="person">
    <header class="who">${face(x.f, x.n)}<div><h3>${x.n}</h3><span>${x.a} · ${x.r}</span></div></header>
    <ul class="ptags">${x.tags.map(t => `<li>${t}</li>`).join('')}</ul>
    <p>${x.d}</p>
    <div class="pneeds">${needs(x, 'p', 'Cooking alone')}${needs(x, 'c', 'Cooking together')}</div>
  </article>`).join('');
  people.dataset.k = 'p';
  $('#modeSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; press($('#modeSeg'), b); people.dataset.k = b.dataset.k;
  });

  /* ---------- size: the numbers count up as the rulers draw ---------- */
  const sizeFig = $('#sizeFig');
  if (sizeFig) onSeen(sizeFig, () => { sizeFig.classList.add('go'); $$('#sizes [data-to]').forEach(b => countUp(b, +b.dataset.to, '', 1300)); });

  /* ---------- storage: the drawers pull apart ---------- */
  const dr = $('#drawers');
  if (dr) {
    const im = $('img', dr), cuts = [0, 19, 42.1, 67.6, 100];
    dr.innerHTML = cuts.slice(0, 4).map((a, i) => `<span class="dr" style="--i:${i};clip-path:inset(${a}% 0 ${100 - cuts[i + 1]}% 0)"><img src="${im.getAttribute('src')}" alt="${i ? '' : im.alt}" loading="lazy"></span>`).join('');
    const open = (o) => dr.classList.toggle('open', o);
    dr.addEventListener('pointerenter', () => open(true)); dr.addEventListener('pointerleave', () => open(false));
    dr.addEventListener('click', () => open(!dr.classList.contains('open')));
    dr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(!dr.classList.contains('open')); } });
    onSeen(dr, () => { if (!calm) { open(true); setTimeout(() => dr.matches(':hover') || open(false), 1600); } });
  }

  /* ---------- one room, many evenings ---------- */
  // the same round units roll together and fuse into zones (booklet slides 31-33)
  const plan = $('#plan'), NS = 'http://www.w3.org/2000/svg';
  const COL = { n: '#f1ebe3', s: '#3fe0c5', c: '#ff5a3c', d: '#ffb347' };
  const S = {
    empty:  [[140,125,30,'n'],[85,60,16,'n'],[185,45,14,'n'],[225,80,13,'n'],[205,175,18,'n'],[70,140,13,'n'],[115,200,15,'n'],[225,135,12,'n'],[60,205,11,'n']],
    social: [[140,150,30,'s'],[85,60,15,'n'],[215,52,12,'s'],[215,78,12,'s'],[172,128,21,'s'],[106,132,15,'s'],[122,186,18,'s'],[230,175,11,'n'],[60,205,10,'n']],
    cook:   [[148,150,28,'c'],[90,60,17,'c'],[222,50,11,'s'],[60,128,13,'c'],[128,118,17,'c'],[180,172,15,'c'],[115,172,15,'c'],[168,112,14,'c'],[222,76,11,'s']],
    dine:   [[140,125,20,'d'],[225,50,14,'c'],[60,60,10,'n'],[225,74,13,'c'],[108,125,18,'d'],[172,125,18,'d'],[78,125,15,'d'],[204,125,15,'d'],[60,205,10,'n']],
  };
  const defs = $('#planDefs'), unitsG = $('#planUnits');
  const groups = {};
  Object.entries(COL).forEach(([k, col]) => {
    const glow = k !== 'n';
    defs.insertAdjacentHTML('beforeend', `<filter id="goo-${k}" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/>
      <feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 24 -11" result="g"/>
      <feMorphology in="g" operator="erode" radius="${glow ? 1.7 : 1}" result="e"/>
      <feComposite in="g" in2="e" operator="out" result="ring"/>
      <feFlood flood-color="${col}" flood-opacity="${glow ? 1 : .6}"/><feComposite in2="ring" operator="in" result="line"/>
      <feFlood flood-color="${col}" flood-opacity="${glow ? .1 : 0}"/><feComposite in2="g" operator="in" result="fill"/>
      <feGaussianBlur in="line" stdDeviation="${glow ? 2.6 : 0}" result="glow"/>
      <feMerge><feMergeNode in="fill"/><feMergeNode in="glow"/><feMergeNode in="line"/></feMerge></filter>`);
    const g = document.createElementNS(NS, 'g'); g.setAttribute('filter', `url(#goo-${k})`);
    groups[k] = S.empty.map(() => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('fill', '#fff'); g.append(c); return c; });
    unitsG.append(g);
  });
  // current values per unit: x, y and a radius in each colour group
  const cur = S.empty.map(([x, y, r, k]) => ({ x, y, r: Object.fromEntries(Object.keys(COL).map(c => [c, c === k ? r : 0])) }));
  const paint = () => cur.forEach((u, i) => Object.keys(COL).forEach(k => { const c = groups[k][i]; c.setAttribute('cx', u.x.toFixed(1)); c.setAttribute('cy', u.y.toFixed(1)); c.setAttribute('r', Math.max(0, u.r[k]).toFixed(1)); }));
  paint();
  let anim = 0;
  const go = (name) => {
    plan.dataset.state = name;
    const from = cur.map(u => ({ x: u.x, y: u.y, r: { ...u.r } }));
    const to = S[name].map(([x, y, r, k]) => ({ x, y, r: Object.fromEntries(Object.keys(COL).map(c => [c, c === k ? r : 0])) }));
    const t0 = performance.now(), D = calm ? 0 : 1100, id = ++anim;
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const step = (now) => {
      if (id !== anim) return;
      const p = D ? Math.min(1, (now - t0) / D) : 1, e = ease(p);
      cur.forEach((u, i) => {
        const a = from[i], b = to[i];
        u.x = a.x + (b.x - a.x) * e; u.y = a.y + (b.y - a.y) * e;
        // a unit that changes colour shrinks first, then grows in its new colour
        Object.keys(COL).forEach(k => {
          const grow = b.r[k] > a.r[k], q = grow ? Math.max(0, (e - .35) / .65) : Math.min(1, e / .65);
          u.r[k] = a.r[k] + (b.r[k] - a.r[k]) * (a.r[k] && b.r[k] ? e : q);
        });
      });
      paint();
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  plan.dataset.state = 'empty';
  $('#planSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; press($('#planSeg'), b); go(b.dataset.k); });
})();
