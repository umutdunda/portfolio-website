/* ============================================================
   The vintage light behind every page.
   Soft warm and green light leaks on the background, under the content,
   so text and pictures stay sharp. They move only when you scroll or
   move the pointer, and only with transforms (cheap for the GPU).
   ============================================================ */
(function () {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const bg = document.createElement('div');
  bg.className = 'film-bg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="lk a"></i><i class="lk b"></i><i class="lk c"></i><i class="lk glow"></i>';
  document.body.prepend(bg);
  if (calm) return;
  const [a, b, c, g] = bg.children;
  let mx = .5, my = .4, x = .5, y = .4, sc = scrollY, s = scrollY, run = false;
  const kick = () => { if (!run) { run = true; requestAnimationFrame(step); } };
  function step() {
    x += (mx - x) * .06; y += (my - y) * .06; s += (sc - s) * .08;
    const k = s / innerHeight, W = innerWidth, H = innerHeight;
    a.style.transform = `translate3d(${(-Math.sin(k * .7) * .12 * W).toFixed(1)}px,${(Math.sin(k * .5) * .18 * H).toFixed(1)}px,0)`;
    b.style.transform = `translate3d(${(Math.sin(k * .6 + 1) * .1 * W).toFixed(1)}px,${(-Math.cos(k * .4) * .12 * H).toFixed(1)}px,0)`;
    c.style.transform = `translate3d(${(((k * .22) % 1.6 - .3) * W).toFixed(1)}px,0,0) skewX(-8deg)`;
    g.style.transform = `translate3d(${((x - .5) * W).toFixed(1)}px,${((y - .5) * H).toFixed(1)}px,0)`;
    if (Math.abs(sc - s) > .5 || Math.abs(mx - x) > .002 || Math.abs(my - y) > .002) requestAnimationFrame(step); else run = false;
  }
  addEventListener('scroll', () => { sc = scrollY; kick(); }, { passive: true });
  if (fine) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; kick(); }, { passive: true });
  kick();
})();
