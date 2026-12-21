/* ============================================================
   Umut Dündar — the glass mark
   The logo as three slabs of crystal glass in front of the warm,
   out-of-focus light of the portfolio cover. Drag to turn it,
   tap a slab to press it, move to steer the light across the glass.
   ============================================================ */
import * as THREE from 'three';
import { SVGLoader } from './vendor/jsm/loaders/SVGLoader.js';

const touch = matchMedia('(pointer:coarse)').matches;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const DPR = Math.min(devicePixelRatio || 1, touch ? 1.5 : 1.75);
const V3 = THREE.Vector3;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 557.1 724.5"><path d="M75.03 10.14C93.58 10.14 108.62 25.18 108.62 43.74L108.62 371.80C108.58 387.28 107.60 400.99 104.91 428.19C104.91 428.19 102.26 448.26 97.75 468.07C94.52 482.18 82.67 507.97 62.55 541.90C45.10 571.31 0.00 559.03 0.00 524.83L0.00 43.74C0.00 25.18 15.04 10.14 33.60 10.14L75.03 10.14Z"/><path d="M338.89 39.26L338.89 685.20C338.89 703.74 323.88 718.76 305.33 718.76L90.54 718.76C60.98 718.76 46.02 683.53 66.28 662.00C118.25 606.69 153.48 536.65 171.42 458.47C174.40 445.40 176.81 432.11 178.58 418.59C181.04 400.13 182.30 381.31 182.30 362.21L182.30 39.26C182.30 20.71 197.36 5.65 215.90 5.65L305.33 5.65C323.88 5.65 338.89 20.71 338.89 39.26Z"/><path d="M557.05 362.23C557.05 534.23 509.82 678.27 446.38 715.82C431.81 724.45 413.57 713.09 413.57 695.87L413.57 28.58C413.57 11.36 431.81 0.00 446.38 8.63C509.82 46.18 557.05 190.23 557.05 362.23Z"/></svg>`;

/* ---------- the cover's light, as a full-screen backdrop the glass can refract ---------- */
const BG_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, .9999, 1.); }`;
const BG_FS = `
varying vec2 vUv;
uniform sampler2D uSharp, uSoft;
uniform vec2 uRes, uImg, uPtr;
uniform float uTime, uPulse, uPortrait;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 cover(vec2 uv){
  float ra = uRes.x / uRes.y, ri = uImg.x / uImg.y;
  if (ra >= ri) return (uv - .5) * vec2(1., ri / ra) + .5;
  // phones: show more of the image height, mirrored past its edges
  float wv = max(ra / ri, .5);
  return (uv - vec2(.5, .62)) * vec2(wv, wv * ri / ra) + vec2(.5, .55);
}
vec2 mir(vec2 p){ return 1. - abs(mod(p, 2.) - 1.); }
void main(){
  vec2 uv = vUv + uPtr * .018 + vec2(sin(uTime * .07), cos(uTime * .05)) * .006;
  vec2 p = cover(uv);
  vec2 q = clamp(mir(p), .001, .999);
  // the logo baked into the cover is melted away; the glass mark takes its place
  float logo = smoothstep(.1, 0., max(abs(q.x - .465) - .2, abs(q.y - .49) - .45));
  vec3 sharp = vec3(0.);
  for (int i = 0; i < 8; i++) {          // a soft blur keeps it out of focus
    float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / 8.) * .006;
    sharp += texture2D(uSharp, clamp(mir(p + vec2(cos(a), sin(a)) * r), .001, .999)).rgb;
  }
  sharp /= 8.;
  vec3 soft = vec3(0.);
  for (int i = 0; i < 8; i++) {          // the baked-in logo melts into a wide, dark blur
    float a = float(i) * 2.39996 + .7, r = sqrt((float(i) + .5) / 8.) * .07;
    soft += texture2D(uSoft, clamp(q + vec2(cos(a), sin(a)) * r, .001, .999)).rgb;
  }
  soft /= 8.;
  vec3 col = mix(sharp, soft * vec3(.34, .3, .3), logo);
  col *= exp(-max(max(-p.y, p.y - 1.), 0.) * 4.);
  // a light leak breathes in from the left, and flares when a slab is pressed
  float leak = smoothstep(.62, 0., uv.x + .14 * sin(uTime * .21 + uv.y * 3.)) * (.22 + .18 * sin(uTime * .17));
  col += vec3(1., .34, .08) * leak * (.35 + uPulse * 1.4);
  col += vec3(1., .55, .3) * uPulse * .12;
  float l = dot(col, vec3(.299, .587, .114));
  col += vec3(1., .3, .12) * pow(l, 3.) * .25;                 // halation
  col *= 1. - .6 * pow(length((vUv - .5) * vec2(1., .9)) * 1.3, 2.4);   // vignette
  col *= .92 + .08 * h(vec2(floor(uTime * 12.), 3.));         // old-film flicker
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}`;

/* a dark studio with a cool strip light and warm side lights, as in the cover render */
function studio(renderer) {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x040303);
  const panel = (w, h, color, k, pos, look) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...look); env.add(m);
  };
  panel(12, 1.1, 0xbfe2ff, 4.2, [0, .4, 6], [0, 0, 0]);       // the cool band across the glass
  panel(3, 6, 0xff5a1e, 2.4, [-6, 0, 2], [0, 0, 0]);          // warm left
  panel(3, 5, 0xff2d6a, 1.6, [6, 1, 1], [0, 0, 0]);           // pink right
  panel(8, 2, 0xfff1e0, 2.2, [0, 6, 0], [0, 0, 0]);           // soft top
  panel(10, 3, 0x2a3a52, 1, [0, -1, -6], [0, 0, 0]);          // dim back
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(env, .02).texture; pm.dispose();
  return t;
}

function visibleLoop(el, frame) {
  let raf = 0, on = false, active = true, last = performance.now();
  const tick = (now) => { const dt = Math.min(.05, (now - last) / 1000); last = now; frame(dt, now / 1000); raf = requestAnimationFrame(tick); };
  const sync = () => { const want = on && active; if (want && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } if (!want && raf) { cancelAnimationFrame(raf); raf = 0; } };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; sync(); }).observe(el);
  return { play() { active = true; sync(); }, stop() { active = false; sync(); } };
}

export function hero(box, opts = {}) {
  const canvas = box.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(DPR);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 60);
  scene.environment = studio(renderer);

  // backdrop
  const blank = new THREE.DataTexture(new Uint8Array([20, 8, 6, 255]), 1, 1); blank.needsUpdate = true;
  const U = {
    uSharp: { value: blank }, uSoft: { value: blank }, uRes: { value: new THREE.Vector2(1, 1) }, uImg: { value: new THREE.Vector2(16, 9) },
    uPtr: { value: new THREE.Vector2() }, uTime: { value: 0 }, uPulse: { value: 0 }, uPortrait: { value: 0 },
  };
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: BG_VS, fragmentShader: BG_FS, uniforms: U, depthWrite: false, depthTest: false }));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);
  const img = new Image();
  img.onload = () => {
    const tex = (w) => {
      const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * img.naturalHeight / img.naturalWidth);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t;
    };
    U.uSharp.value = tex(touch ? 900 : 1400); U.uSoft.value = tex(32); U.uImg.value.set(img.naturalWidth, img.naturalHeight);
    box.classList.add('ready');
  };
  img.src = opts.cover || 'img/cover.webp';

  // light: a lamp that follows the pointer puts a glint on the glass
  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x2a0d06, .35));
  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(-2, 3, 4); scene.add(key);
  const lamp = new THREE.PointLight(0xffe3c4, 14, 8, 2); lamp.position.set(.5, .4, 1.2); scene.add(lamp);

  // the three slabs
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: .06, transmission: 1, thickness: .55, ior: 1.46,
    dispersion: touch ? 2 : 4.5, iridescence: .5, iridescenceIOR: 1.32, iridescenceThicknessRange: [120, 460],
    clearcoat: 1, clearcoatRoughness: .04, attenuationColor: new THREE.Color(0xa9c6e6), attenuationDistance: .9,
    specularIntensity: 1, envMapIntensity: 1.5,
  });
  const group = new THREE.Group(); scene.add(group);
  const data = new SVGLoader().parse(LOGO);
  const geos = data.paths.map(p => {
    const g = new THREE.ExtrudeGeometry(SVGLoader.createShapes(p), {
      depth: 56, bevelEnabled: true, bevelThickness: 16, bevelSize: 12, bevelSegments: touch ? 5 : 10, curveSegments: touch ? 24 : 48,
    });
    g.rotateX(Math.PI);
    return g;
  });
  const all = new THREE.Box3(); geos.forEach(g => { g.computeBoundingBox(); all.union(g.boundingBox); });
  const mid = all.getCenter(new V3()), S = 1 / 380;
  const bars = geos.map((g) => {
    g.translate(-mid.x, -mid.y, -mid.z); g.scale(S, S, S); g.computeBoundingBox(); g.computeVertexNormals();
    const c = g.boundingBox.getCenter(new V3()); g.translate(-c.x, -c.y, -c.z);
    const m = new THREE.Mesh(g, glass); m.position.copy(c);
    m.userData = { home: c.clone(), z: 0, vz: 0, r: 0, vr: 0 };
    group.add(m); return m;
  });

  // layout: centred and high on wide screens (the name sits below left), above the name on phones
  let layoutY = 0;
  const resize = () => {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; U.uRes.value.set(w, h);
    const t = Math.tan(THREE.MathUtils.degToRad(15));
    let d;
    if (w / h >= 1) { d = 1.9 / (.46 * 2 * t); layoutY = 2 * d * t * .13; group.position.x = 2 * d * t * camera.aspect * (w / h > 1.5 ? .14 : .1); }
    else { d = Math.max(1.9 / (.4 * 2 * t), 1.47 / (.6 * 2 * t * camera.aspect)); layoutY = 2 * d * t * .16; group.position.x = 0; }
    camera.position.set(0, 0, d); group.position.y = layoutY; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(box); resize();

  // pointer
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new V3(0, 0, 1), -1.2), hit = new V3();
  let px = 0, py = 0, lastMove = -9, drag = null, rotY = 0, rotX = 0, vY = 0, vX = 0, pulse = 0;
  const toNdc = (e) => { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
  const aim = () => { ray.setFromCamera(ndc, camera); if (ray.ray.intersectPlane(plane, hit)) lamp.position.copy(hit); };
  box.addEventListener('pointermove', (e) => {
    toNdc(e); px = ndc.x; py = ndc.y; lastMove = performance.now() / 1000; aim();
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 6) { drag.moved = true; box.classList.add('turning'); }
      if (drag.moved) { vY = (e.clientX - drag.lx) * .007; vX = (e.clientY - drag.ly) * .004; rotY += vY; rotX = clamp(rotX + vX, -.7, .7); }
      drag.lx = e.clientX; drag.ly = e.clientY;
    }
  });
  box.addEventListener('pointerdown', (e) => {
    if (e.target !== canvas) return;
    toNdc(e); aim(); drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: false };
    if (!touch) canvas.setPointerCapture(e.pointerId);
  });
  const up = (e) => {
    if (!drag) return;
    if (!drag.moved) { toNdc(e); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(bars, false)[0]; if (h) press(bars.indexOf(h.object)); }
    drag = null; box.classList.remove('turning');
  };
  box.addEventListener('pointerup', up);
  box.addEventListener('pointercancel', () => { drag = null; box.classList.remove('turning'); });

  function press(i) {
    bars.forEach((b, j) => { b.userData.vz -= j === i ? 3.6 : .8; b.userData.vr += (j === i ? 1 : -.3) * (Math.random() > .5 ? 1 : -1) * .9; });
    pulse = 1; opts.onPress && opts.onPress(i);
  }

  const loop = visibleLoop(box, (dt, t) => {
    if (t - lastMove > 3 && !calm) {
      lamp.position.lerp(new V3(Math.sin(t * .45) * 1.1 + group.position.x, Math.sin(t * .31) * .8 + layoutY, 1.2), .03);
      px += (Math.sin(t * .2) * .35 - px) * .01; py += (Math.cos(t * .17) * .2 - py) * .01;
    }
    if (!drag) {
      vY *= .94; vX *= .9; rotY += vY; rotX += vX;
      const tY = px * .38 + (calm ? 0 : Math.sin(t * .23) * .06), tX = -py * .16;
      rotY += (tY - rotY) * (1 - Math.pow(.05, dt)) * .5; rotX += (tX - rotX) * (1 - Math.pow(.05, dt)) * .5;
      rotY = ((rotY + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    }
    group.rotation.set(rotX, rotY, 0);
    bars.forEach(b => {
      const u = b.userData;
      u.vz += (-170 * u.z - 11 * u.vz) * dt; u.z += u.vz * dt;
      u.vr += (-120 * u.r - 9 * u.vr) * dt; u.r += u.vr * dt;
      b.position.z = u.home.z + u.z * .4; b.rotation.y = u.r * .25;
    });
    pulse *= Math.pow(.15, dt);
    U.uTime.value = t; U.uPulse.value = pulse;
    U.uPtr.value.lerp(new THREE.Vector2(-px, -py), .06);
    renderer.render(scene, camera);
  });
  return { press, play: loop.play, stop: loop.stop };
}

window.Scenes = { hero };
dispatchEvent(new Event('scenes-ready'));
