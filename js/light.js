/* ============================================================
   Umut Dündar — the light field
   One fixed WebGL layer behind every page: out-of-focus lights,
   drawn the way an old lens draws them. Nothing here is a picture:
   each light is a disc of defocused light with a soft edge, a brighter
   rim, faint onion rings, a coloured fringe, a swirl toward the frame
   edge and a cat-eye cut. Lights sit at different depths, so they slide
   past at different speeds as you scroll, and the cursor pulls the
   lights near it into focus.
   Usage: Light.init(); Light.set({swirl, cat, bubble, glow})
   ============================================================ */
(function () {
  const touch = matchMedia('(pointer:coarse)').matches;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const N = touch ? 22 : 36;

  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 R;        // canvas size in pixels
uniform float K;       // canvas pixels per css pixel
uniform float S;       // scroll (css px)
uniform float VH;      // viewport height (css px)
uniform vec2 M;        // pointer (css px), far away when none
uniform float T, V;    // time, scroll speed (css px / s)
uniform float SW, CAT, BUB, GLOW, FADE;
float h(float n, float s){ return fract(sin(n * 12.9898 + s * 78.233) * 43758.5453); }
void main(){
  vec2 p = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y) / K;   // css px, y down
  float W = R.x / K;
  vec2 c = vec2(W, VH) * .5;
  float unit = clamp(min(W, VH) / 900., .45, 1.25);
  vec3 acc = vec3(0.);
  for (int i = 0; i < ${N}; i++) {
    float fi = float(i);
    float d = h(fi, 1.);                                   // depth: 0 far, 1 near
    float par = .1 + .62 * d * d;                          // near lights slide faster
    float span = VH * 1.9;
    float y = mod(h(fi, 2.) * span - S * par + T * (4. + 6. * d), span) - VH * .45;
    float sx = h(fi, 3.) - .5;                             // keep the middle column calmer
    float x = W * (.5 + sign(sx) * pow(abs(sx) * 2., .62) * .52) + sin(T * (.05 + .05 * d) + fi * 1.7) * 26.;
    vec2 pos = vec2(x, y);
    float r = mix(7., 86., pow(d, 1.35)) * unit;
    // the cursor is the focus ring: lights near it shrink toward a point
    float f = smoothstep(40., 300. * unit, length(pos - M));
    float r0 = r;
    r = mix(max(2.5, r * .16), r, f);
    vec2 q = p - pos;
    q.y /= 1. + min(abs(V) * .00045 * (.3 + d), .7);       // a little smear when the page moves fast
    if (abs(q.x) > r * 2.6 || abs(q.y) > r * 2.6) continue;
    // swirl: squash each disc along the line to the centre of the frame
    vec2 cc = (pos - c) / VH; float rc = length(cc);
    vec2 dir = rc > 1e-4 ? cc / rc : vec2(1., 0.); vec2 tg = vec2(-dir.y, dir.x);
    float sq = 1. - SW * .45 * min(rc * 1.25, 1.);
    vec2 l = vec2(dot(q, dir) / sq, dot(q, tg));
    float dist = length(l);
    float e = max(1.1, r * .045);
    // longitudinal colour fringe: near lights go magenta at the edge, far ones green
    float s = d > .5 ? 1. : -1.;
    vec3 m = vec3(
      smoothstep(r * (1. + .03 * s), r * (1. + .03 * s) - e, dist),
      smoothstep(r, r - e, dist),
      smoothstep(r * (1. - .03 * s), r * (1. - .03 * s) - e, dist));
    // cat-eye: the lens barrel clips the disc toward the frame edge
    float cut = length(l + vec2(rc * r * CAT * 1.35, 0.));
    m *= smoothstep(r, r - e * 1.5, cut);
    float rr = dist / r;
    float rim = mix(1., .5 + 1.05 * pow(rr, 5.), BUB);     // soap-bubble rim
    float onion = 1. + .022 * sin(rr * 21. + h(fi, 9.) * 6.) * smoothstep(.2, .7, rr); // faint polishing rings
    float dust = 1. - .1 * step(.985, h(floor(l.x * .5) + floor(l.y * .5) * 31., fi));
    float t = h(fi, 4.);
    vec3 col = t < .6 ? vec3(1., .5, .2) : t < .84 ? vec3(1., .78, .55) : t < .95 ? vec3(1., .17, .09) : vec3(.6, .8, 1.);
    float b = (.08 + .26 * pow(h(fi, 5.), 1.6)) * (.85 + .15 * sin(T * (.4 + h(fi, 6.)) + fi));
    b *= clamp(pow(r0 / r, .55), 1., 2.6);                  // a light pulled into focus gets brighter
    b *= .55 + .45 * smoothstep(0., .25, d);               // far lights are dimmer
    acc += col * m * rim * onion * dust * b;
    acc += col * exp(-pow(dist / (r * 1.9), 2.)) * b * .16 * GLOW;   // halation around it
  }
  vec3 o = 1. - exp(-acc * 1.25);                           // highlights roll off like film
  o *= FADE;
  gl_FragColor = vec4(vec3(.027, .024, .024) + o, 1.);
}`;

  const L = {
    s: { sw: .8, cat: .5, bub: .35, glow: 1, fade: 1 }, t: null,
    init(canvas) {
      const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
      if (!gl) return false;
      const sh = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const u = {}; ['R', 'K', 'S', 'VH', 'M', 'T', 'V', 'SW', 'CAT', 'BUB', 'GLOW', 'FADE'].forEach(n => u[n] = gl.getUniformLocation(pr, n));
      this.gl = gl; this.u = u; this.c = canvas; this.t = { ...this.s };
      // out-of-focus light needs no detail, so it is drawn at half resolution and scaled up
      const K = touch ? .42 : .5;
      const fit = () => { const w = Math.round(innerWidth * K), hh = Math.round(innerHeight * K); if (canvas.width !== w || canvas.height !== hh) { canvas.width = w; canvas.height = hh; gl.viewport(0, 0, w, hh); } this.k = w / innerWidth; };
      fit(); addEventListener('resize', fit);
      let mx = -9999, my = -9999, tx = -9999, ty = -9999, sy = scrollY, vel = 0, last = performance.now(), t0 = last;
      addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { tx = e.clientX; ty = e.clientY; } }, { passive: true });
      addEventListener('pointerdown', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
      document.addEventListener('pointerleave', () => { tx = ty = -9999; });
      const frame = (now) => {
        requestAnimationFrame(frame);
        if (document.hidden) { last = now; return; }
        const dt = Math.min(.1, (now - last) / 1000); last = now;
        const k = 1 - Math.pow(.004, dt);
        for (const key in this.t) this.s[key] += (this.t[key] - this.s[key]) * k;
        if (tx < -9000) { mx = tx; my = ty; } else if (mx < -9000) { mx = tx; my = ty; } else { mx += (tx - mx) * (1 - Math.pow(.002, dt)); my += (ty - my) * (1 - Math.pow(.002, dt)); }
        // on a phone the dragged bead is the focus ring
        const B = window.Bead && window.Bead.state;
        if (touch && B && (B.held || B.free)) { mx = B.x; my = B.y; }
        const y = scrollY; vel += ((y - sy) / Math.max(dt, .001) - vel) * .2; sy = y;
        const g = this.gl, uu = this.u;
        g.uniform2f(uu.R, this.c.width, this.c.height); g.uniform1f(uu.K, this.k);
        g.uniform1f(uu.S, y); g.uniform1f(uu.VH, innerHeight);
        g.uniform2f(uu.M, mx, my); g.uniform1f(uu.T, calm ? 0 : (now - t0) / 1000); g.uniform1f(uu.V, calm ? 0 : vel);
        g.uniform1f(uu.SW, this.s.sw); g.uniform1f(uu.CAT, this.s.cat); g.uniform1f(uu.BUB, this.s.bub);
        g.uniform1f(uu.GLOW, this.s.glow); g.uniform1f(uu.FADE, this.s.fade);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      };
      requestAnimationFrame(frame);
      return true;
    },
    set(o) { if (this.t) Object.assign(this.t, o); else Object.assign(this.s, o); },
  };
  window.Light = L;
  const c = document.createElement('canvas'); c.className = 'lightfield'; c.setAttribute('aria-hidden', 'true');
  document.body.prepend(c);
  try { if (!L.init(c)) c.remove(); } catch (err) { console.warn('light field off:', err.message); c.remove(); }
})();
