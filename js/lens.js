/* ============================================================
   Lens — a tiny WebGL "vintage lens" for one image.
   Depth-of-field around a focus point, bokeh highlights,
   swirl (Helios-style), cat-eye vignetting, soap-bubble rims,
   floating out-of-focus lights, halation, grain and a light leak.
   Usage: const L = new Lens(canvas, img, {mobile})
          L.set({aperture, swirl, cat, bubble}); L.focus(x,y) (0..1)
   ============================================================ */
(function () {
  const VS = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;

  const FS = (N) => `precision highp float;
varying vec2 v;
uniform sampler2D T;
uniform vec2 R,I,F,P;
uniform float AP,RACK,TM,SW,CAT,BUB,ORB;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
/* landscape: cover. portrait (phones): zoom out so the whole logo fits, lift it above the title,
   and mirror the out-of-focus light beyond the image edges */
vec2 cover(vec2 uv){float ra=R.x/R.y,ri=I.x/I.y;
  if(ra>=ri) return (uv-.5)*vec2(1.,ri/ra)+.5;
  float wv=max(ra/ri,.44);
  return (uv-vec2(.5,.6))*vec2(wv,wv*ri/ra)+vec2(.47,.55);}
vec2 mir(vec2 p){return 1.-abs(mod(p,2.)-1.);}
vec3 tx(vec2 uv){vec2 p=cover(uv);float o=max(max(-p.y,p.y-1.),0.);
  return texture2D(T,clamp(mir(p),.001,.999)).rgb*exp(-o*5.);}
void main(){
  vec2 uv=v+P*.012;
  float asp=R.x/R.y;
  vec2 d=(uv-F)*vec2(asp,1.);
  float coc=clamp(smoothstep(.1,.85,length(d))*AP+RACK,0.,1.35);
  float r=coc*.032;
  vec2 c=(uv-.5)*vec2(asp,1.);float rc=length(c);
  vec2 dir=rc>1e-4?c/rc:vec2(0.);vec2 tg=vec2(-dir.y,dir.x);
  vec3 acc=vec3(0.);float w=0.;
  for(int i=0;i<${N};i++){
    float fi=float(i)+.5;float rr=sqrt(fi/${N}.);float a=fi*2.39996323;
    vec2 o=vec2(cos(a),sin(a))*rr;
    if(length(o+dir*rc*CAT*1.4)>1.) continue;           /* cat-eye: mechanical vignetting */
    float ra=dot(o,dir),ta=dot(o,tg);
    o=dir*ra*(1.-SW*min(rc*1.3,.85))+tg*ta;             /* swirl: squash radially */
    vec3 s=tx(uv+o*r*vec2(1./asp,1.));
    float l=dot(s,vec3(.299,.587,.114));
    float ww=1.+pow(l,4.)*14.*min(coc*3.,1.);              /* highlights bloom into discs */
    ww*=mix(1.,.45+1.1*rr*rr,BUB);                         /* soap bubble: bright rim */
    acc+=s*ww;w+=ww;
  }
  vec3 col=acc/max(w,1e-3);

  /* floating out-of-focus lights */
  vec3 orbs=vec3(0.);
  for(int k=0;k<16;k++){
    float fk=float(k);
    float dep=.3+h(vec2(fk,3.1))*.7;
    vec2 pos=vec2(h(vec2(fk,1.7)),h(vec2(fk,9.2)));
    pos+=vec2(sin(TM*.05*(1.+dep)+fk),cos(TM*.04*(1.+dep)+fk*1.7))*.06;
    pos-=P*.05*dep;
    float rad=(.035+.07*h(vec2(fk,4.4)))*(.6+AP*.6);
    vec2 q=(uv-pos)*vec2(asp,1.);
    vec2 qc=(pos-.5)*vec2(asp,1.);
    float m=smoothstep(rad,rad*.86,length(q));
    m*=smoothstep(rad,rad*.86,length(q+normalize(qc+1e-4)*length(qc)*rad*CAT*1.6));
    float rim=mix(1.,.55+.8*smoothstep(rad*.55,rad,length(q)),BUB);
    float rings=1.+.08*sin(length(q)/rad*26.);           /* onion rings */
    vec3 tint=mix(vec3(1.,.45,.16),vec3(1.,.82,.6),h(vec2(fk,7.)));
    if(h(vec2(fk,5.))>.82) tint=vec3(.95,.13,.1);
    orbs+=tint*m*rim*rings*(.1+.14*dep);
  }
  col+=orbs*ORB*(.35+AP*.65)*smoothstep(.06,.4,length(d));  /* keep the focus point clear */

  float l=dot(col,vec3(.299,.587,.114));
  col+=vec3(1.,.28,.12)*pow(l,3.)*.22;                    /* halation */
  float leak=smoothstep(.55,0.,uv.x+.15*sin(TM*.21+uv.y*3.))*(.25+.25*sin(TM*.17));
  col+=vec3(1.,.36,.08)*leak*.55;                          /* light leak */
  col*=1.-.55*pow(length((v-.5)*vec2(1.,.9))*1.25,2.2);   /* vignette */
  col+=(h(v*R+fract(TM)*97.)-.5)*.07;                      /* grain */
  gl_FragColor=vec4(col,1.);
}`;

  class Lens {
    constructor(canvas, img, opt = {}) {
      this.c = canvas;
      this.mobile = !!opt.mobile;
      const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
      if (!gl) throw new Error('no webgl');
      this.gl = gl;
      const N = this.mobile ? 36 : 72;
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS(N)));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      gl.useProgram(pr);
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      this.u = {};
      ['T', 'R', 'I', 'F', 'P', 'AP', 'RACK', 'TM', 'SW', 'CAT', 'BUB', 'ORB'].forEach(n => this.u[n] = gl.getUniformLocation(pr, n));
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform2f(this.u.I, img.naturalWidth, img.naturalHeight);

      // state: current (s) eases toward target (t)
      this.t = { ap: .55, sw: .8, cat: .55, bub: .25, orb: 1, fx: .5, fy: .5, px: 0, py: 0, rack: 0 };
      this.s = { ...this.t };
      this.rack0 = 1.1;
      this.start = performance.now();
      this.running = false;
      this.resize = this.resize.bind(this);
      this.frame = this.frame.bind(this);
      new ResizeObserver(this.resize).observe(canvas);
      this.resize();
    }
    resize() {
      // the image is mostly out of focus, so render below screen resolution and let CSS scale it up
      const dpr = this.mobile ? Math.min(window.devicePixelRatio || 1, 2) * .4 : Math.min(window.devicePixelRatio || 1, 1.25) * .6;
      const w = Math.max(1, Math.round(this.c.clientWidth * dpr)), h = Math.max(1, Math.round(this.c.clientHeight * dpr));
      if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; this.gl.viewport(0, 0, w, h); }
    }
    set(o) { Object.assign(this.t, o); }
    focus(x, y) { this.t.fx = x; this.t.fy = 1 - y; }
    tilt(x, y) { this.t.px = x; this.t.py = -y; }
    rack(v) { this.rack0 = v; this.start = performance.now(); }
    play() { if (!this.running) { this.running = true; this.last = 0; requestAnimationFrame(this.frame); } }
    stop() { this.running = false; }
    frame(now) {
      if (!this.running) return;
      // time-based easing, so slow phones and background tabs settle as fast as 60 fps screens
      const s = this.s, t = this.t, dt = Math.min(.25, (now - (this.last || now)) / 1000);
      this.last = now;
      const k = 1 - Math.pow(.92, dt * 60);
      let moving = 0;
      for (const key in t) if (key !== 'rack') { const d = t[key] - s[key]; s[key] += d * k; moving += Math.abs(d); }
      const p = Math.min(1, (now - this.start) / 2400);
      // when nothing is moving, redraw 25 times a second: enough for the slow shimmer, never below film speed
      if (moving < .002 && p >= 1 && now - (this.drawn || 0) < 38) { requestAnimationFrame(this.frame); return; }
      this.drawn = now;
      s.rack = this.rack0 * Math.pow(1 - p, 3);   // opening rack focus: blurred → sharp in 2.4 s
      const gl = this.gl, u = this.u, tm = (now - this.start) / 1000;
      gl.uniform2f(u.R, this.c.width, this.c.height);
      gl.uniform2f(u.F, s.fx, s.fy);
      gl.uniform2f(u.P, s.px, s.py);
      gl.uniform1f(u.AP, s.ap);
      gl.uniform1f(u.RACK, Math.max(0, s.rack));
      gl.uniform1f(u.TM, tm);
      gl.uniform1f(u.SW, s.sw);
      gl.uniform1f(u.CAT, s.cat);
      gl.uniform1f(u.BUB, s.bub);
      gl.uniform1f(u.ORB, s.orb);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      requestAnimationFrame(this.frame);
    }
  }
  window.Lens = Lens;
})();
