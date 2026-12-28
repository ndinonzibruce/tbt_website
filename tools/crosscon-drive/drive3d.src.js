/* CrossCon27 guide: "Take the drive", a 3D version of the trip.
   Source file. Build it into crosscon27/drive3d.js (see README.md here).
   The words come from the unlocked guide in the page, so nothing private lives in this file. */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const V = THREE.Vector3, GAP = 140, START = 60;
const lerp = (a, b, f) => a + (b - a) * f, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// progress, zenith, horizon, sunlight, light strength, ambient strength
const DAY = [
  [0, 0x070b1c, 0x1c2340, 0x8fa4d8, .35, .55], [.07, 0x142044, 0xb0563a, 0xff9a5c, .9, .6], [.15, 0x3a6a9c, 0xf2b98a, 0xffd2a0, 1.9, .9],
  [.32, 0x3f82bd, 0xc3dbe6, 0xfff4e0, 2.5, 1.25], [.66, 0x3c79b0, 0xc9d8dc, 0xfff0d6, 2.4, 1.2], [.82, 0x35568c, 0xf0b070, 0xffb868, 2.1, .95],
  [.93, 0x35437e, 0xee8a4c, 0xffa050, 1.8, .95], [1, 0x272a60, 0xe8683e, 0xff8a48, 1.7, 1]
].map((d) => [d[0], new THREE.Color(d[1]), new THREE.Color(d[2]), new THREE.Color(d[3]), d[4], d[5]]);

function paint(geo, color) {
  const c = new THREE.Color(color), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  geo.setAttribute("color", new THREE.BufferAttribute(a, 3)); geo.deleteAttribute("uv"); return geo.index ? geo.toNonIndexed() : geo;
}
const box = (w, h, d, x, y, z, c, ry) => { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g.translate(x, y, z); return paint(g, c); };
const cyl = (r1, r2, h, x, y, z, c, n = 8) => { const g = new THREE.CylinderGeometry(r1, r2, h, n); g.translate(x, y, z); return paint(g, c); };
const merge = (list) => mergeGeometries(list);
const MAT = () => new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const glow = (c) => new THREE.MeshBasicMaterial({ color: c, fog: true });

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function fit(g, text, maxW, size, weight = 800) { do { g.font = `${weight} ${size}px Montserrat, sans-serif`; size -= 2; } while (g.measureText(text).width > maxW && size > 14); return size; }
function wrap(g, text, maxW) { const out = []; let line = ""; text.split(" ").forEach((w) => { const t = line ? line + " " + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }); out.push(line); return out; }

export function open(opts) {
  const { sections, towns, van: startVan, calm, at, onClose } = opts;
  let mode = opts.game ? "game" : "tour";
  seed = 7;
  const N = sections.length, END = START + (N - 1) * GAP + 40, HUB = END + 250;
  const boardS = sections.map((_, i) => START + 40 + i * GAP - 40 + 40);
  const RIV = (boardS[N - 2] + boardS[N - 1]) / 2 + 4, RW = 34;
  // where each mile of the trip sits on the road
  const ANCH = [[0, 20], [565, RIV - 120], [580, RIV], [582, boardS[N - 1] + 26]];
  const at3 = (x, a, b) => { let i = 0; while (i < ANCH.length - 2 && x > ANCH[i + 1][a]) i++; const p = ANCH[i], q = ANCH[i + 1]; return lerp(p[b], q[b], (x - p[a]) / (q[a] - p[a])); };
  const mile2s = (m) => at3(m, 0, 1), s2mile = (s) => clamp(at3(s, 1, 0), 0, 582);
  const env = (s) => 1 - smooth(RIV - 260, RIV - 60, s);
  const cx = (s) => (24 * Math.sin(s / 190) + 11 * Math.sin(s / 83 + 1)) * env(s) * smooth(-40, 160, s);
  const hilly = (s) => lerp(1, .12, smooth(END * .3, END * .5, s));
  const cy = (s) => (5 * Math.sin(s / 118) + 3 * Math.sin(s / 61)) * hilly(s) * env(s) + 5 * Math.exp(-Math.pow((s - RIV) / 70, 2));
  const P = (s, d = 0, y = 0, out = new V()) => { const t = (cx(s + 1) - cx(s - 1)) / 2; return out.set(cx(s) + d, cy(s) + y, -s + d * t * .9); };
  const head = (s) => -Math.atan2(cx(s + 1.5) - cx(s - 1.5), 3), pitch = (s) => Math.atan2(cy(s + 2) - cy(s - 2), 4);
  const bump = (x, z) => Math.sin(x * .031 + 1) * Math.cos(z * .023) + .5 * Math.sin(x * .07 + z * .05);
  const ground = (s, d) => {
    let y = cy(s) - .25 + bump(d, s) * 9 * hilly(s) * smooth(24, 110, Math.abs(d)) - smooth(9, 14, Math.abs(d)) * .3;
    const r = 1 - smooth(RW * .75, RW * 1.35, Math.abs(s - RIV)); return lerp(y, -9, r);
  };

  // ---------- page ----------
  const ui = document.createElement("div"); ui.className = "d3"; ui.tabIndex = -1; ui.setAttribute("role", "dialog"); ui.setAttribute("aria-modal", "true"); ui.setAttribute("aria-label", "The drive to St. Louis in 3D");
  ui.innerHTML = `<canvas class="d3-view" aria-hidden="true"></canvas>
    <div class="d3-top"><button type="button" class="d3-btn d3-exit">Back to the guide</button><button type="button" class="d3-btn d3-sound"></button><p class="d3-odo"><b>0</b> of 582 miles<span></span></p></div>
    <div class="d3-pop" aria-live="polite" hidden><button type="button" aria-label="Close">Close</button><h2></h2><p></p></div>
    <div class="d3-score" hidden><p class="d3-pts"><b>0</b> points<span></span></p><p class="d3-word" aria-label="Letters collected"></p></div>
    <div class="d3-ask" aria-live="polite" hidden><h2></h2><div><p></p><p></p></div></div>
    <p class="d3-toast" aria-live="polite" hidden></p>
    <p class="d3-hint"></p>
    <div class="d3-steer" hidden><button type="button" class="d3-btn" data-steer="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>Left</button><button type="button" class="d3-btn d3-gear"></button><button type="button" class="d3-btn" data-steer="1">Right<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button></div>
    <div class="d3-end" role="group" aria-labelledby="d3endh" hidden><h2 id="d3endh" tabindex="-1">You made it to St. Louis</h2><p class="d3-big"><b></b> points</p><p class="d3-best"></p><ul></ul><button type="button" class="d3-btn d3-again">Drive again</button><button type="button" class="d3-btn d3-look">Look around instead</button></div>
    <div class="d3-low"><button type="button" class="d3-btn d3-read"></button><div class="d3-row"><button type="button" class="d3-btn d3-gas">Hold to drive</button><button type="button" class="d3-btn d3-next">Next billboard</button></div></div>
    <div class="d3-panel" hidden><div class="d3-ph"><h2 tabindex="-1"></h2><button type="button" class="d3-btn">Back to the road</button></div><div class="guide d3-body"></div></div>`;
  const q = (s) => ui.querySelector(s), canvas = q("canvas");
  let gl;
  try { gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); } catch (e) { return null; }
  document.body.appendChild(ui); const prevOver = document.body.style.overflow; document.body.style.overflow = "hidden";
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.08;
  let ratio = Math.min(devicePixelRatio || 1, 1.75);

  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xffffff, 60, 520);
  const cam = new THREE.PerspectiveCamera(55, 1, .3, 2600);
  const sun = new THREE.DirectionalLight(0xffffff, 2), hemi = new THREE.HemisphereLight(0xffffff, 0x4a4030, 1); scene.add(sun, sun.target, hemi);

  // sky
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunD: { value: new V(0, .1, -1) }, night: { value: 1 }, show: { value: 0 } }, sunFrom = new V(0, 1, 0);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform vec3 top,hor,sunC,sunD;uniform float night,show;varying vec3 d;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5);}
      void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.55,y),.7));
      float s=max(dot(n,normalize(sunD)),0.);c+=sunC*(pow(s,900.)*2.+pow(s,14.)*.28)*show;
      vec3 g=floor(n*170.);float st=step(.9965,h(g))*smoothstep(.04,.3,n.y);c+=vec3(.85,.88,1.)*st*night;
      gl_FragColor=vec4(c,1.);#include <tonemapping_fragment>
      #include <colorspace_fragment>}`.replace("gl_FragColor=vec4(c,1.);#", "gl_FragColor=vec4(c,1.);\n#") }));
  sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);

  // ribbons that follow the road
  function ribbon(d1, d2, y, s0, s1, step, mat, uv) {
    const pos = [], idx = [], u = []; let i = 0;
    for (let s = s0; s <= s1; s += step, i++) { const a = P(s, d1, y), b = P(s, d2, y); pos.push(a.x, a.y, a.z, b.x, b.y, b.z); u.push(0, s / uv, 1, s / uv); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; scene.add(m); return m;
  }
  const roadTex = canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = "#3a3b3e"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { g.fillStyle = `rgba(${Math.random() > .5 ? "255,255,255" : "0,0,0"},.05)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 3); }
    [38, 90, 166, 218].forEach((x) => { g.fillStyle = "rgba(0,0,0,.13)"; g.fillRect(x - 9, 0, 18, h); });
    g.fillStyle = "#f2c230"; g.fillRect(9, 0, 4, h);
    g.fillStyle = "#e9e6de"; g.fillRect(w - 13, 0, 4, h); [67, 128, 189].forEach((x) => g.fillRect(x - 2, 0, 4, h * .3));
  });
  roadTex.wrapT = THREE.RepeatWrapping; roadTex.anisotropy = 8;
  ribbon(-8.6, 8.6, 0, -80, HUB + 60, 5, new THREE.MeshLambertMaterial({ map: roadTex }), 13);

  // winter fields
  (function () {
    const D = [-420, -260, -170, -110, -70, -44, -28, -17, -10, 10, 17, 28, 44, 70, 110, 170, 260, 420], pos = [], col = [], c = new THREE.Color();
    const F = [0x8a7a4e, 0xa08c58, 0x6d6a3e, 0x7b5f42, 0x99a08a, 0xb3a06c].map((x) => new THREE.Color(x)), verge = new THREE.Color(0x7c7f4c), city = new THREE.Color(0x55575a), bed = new THREE.Color(0x4b4437);
    const pt = (s, d) => { const p = P(s, d); p.y = ground(s, d); return p; };
    for (let s = -100; s < HUB + 520; s += 14) for (let j = 0; j < D.length - 1; j++) {
      const a = pt(s, D[j]), b = pt(s, D[j + 1]), e = pt(s + 14, D[j]), f = pt(s + 14, D[j + 1]);
      const k = Math.abs(Math.sin(Math.floor(s / 70) * 12.9 + Math.floor((D[j] + 500) / 90) * 78.2) * 43758) % 1;
      c.copy(Math.abs(D[j] + D[j + 1]) / 2 < 20 ? verge : F[Math.floor(k * F.length)]); c.offsetHSL(0, 0, (rnd() - .5) * .035);
      if (s > RIV + 40) c.lerp(city, .8); if (Math.abs(s - RIV) < RW * 1.3) c.lerp(bed, .8);
      [a, b, e, b, f, e].forEach((v) => { pos.push(v.x, v.y, v.z); col.push(c.r, c.g, c.b); });
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.frustumCulled = false; scene.add(m);
  })();

  const put = (geo, mat, s, d, y = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat); P(s, d, 0, m.position); m.position.y = ground(s, d) + y; m.rotation.y = head(s) + ry; scene.add(m); return m; };
  const clearOfBoards = (s, d) => boardS.every((b, i) => Math.abs(s - b) > 34 || Math.sign(d) !== sideOf(i) || Math.abs(d) > 44);
  const sideOf = (i) => (i % 2 ? -1 : 1);
  function scatter(geo, count, place) {
    const m = new THREE.InstancedMesh(geo, MAT(), count), o = new THREE.Object3D(); let n = 0;
    for (let i = 0; i < count * 4 && n < count; i++) { const r = place(i); if (!r || Math.abs(r[0] - RIV) < RW * 1.6 || !clearOfBoards(r[0], r[1])) continue; P(r[0], r[1], 0, o.position); o.position.y = ground(r[0], r[1]) - .2; o.rotation.y = r[3] === undefined ? rnd() * 6.3 : r[3]; o.scale.setScalar(r[2]); o.updateMatrix(); m.setMatrixAt(n++, o.matrix); }
    m.count = n; m.frustumCulled = false; scene.add(m); return m;
  }
  const far = (a, b) => (rnd() > .5 ? 1 : -1) * lerp(a, b, Math.pow(rnd(), 1.6));

  // trees: bare ones and pines, thick in Ohio, thin in Illinois
  const limb = (x, y, z, rx, rz, l, r) => { const g = new THREE.CylinderGeometry(r * .35, r, l, 5); g.translate(0, l / 2, 0); g.rotateX(rx); g.rotateZ(rz); g.translate(x, y, z); return paint(g, 0x5b4a3c); };
  const bare = [limb(0, 0, 0, 0, 0, 6, .32)]; for (let i = 0; i < 9; i++) { const a = i * 2.4; bare.push(limb(0, 2.4 + i * .36, 0, Math.sin(a) * .85, Math.cos(a) * .85, 3.4 - i * .18, .13)); }
  const pine = [cyl(.25, .35, 1.6, 0, .8, 0, 0x4e3d2e, 6)]; [[2.5, 3.6, 2.8], [2, 3.2, 4.9], [1.3, 2.8, 6.9]].forEach((p, i) => { const g = new THREE.ConeGeometry(p[0], p[1], 7); g.translate(0, p[2], 0); pine.push(paint(g, [0x24402f, 0x2b4a35, 0x33553c][i])); });
  const dens = () => { const s = Math.pow(rnd(), 1.5) * (RIV - 60); return s; };
  scatter(merge(bare), 520, () => [dens(), far(17, 150), lerp(.8, 1.7, rnd())]);
  scatter(merge(pine), 420, () => [dens(), far(19, 170), lerp(.7, 1.6, rnd())]);
  scatter(merge([cyl(.05, .05, 1.1, 0, .55, 0, 0xd8d5cc, 5), box(.16, .22, .05, 0, 1.05, 0, 0xffc400)]), 240, (i) => [i * 24, (i % 2 ? 1 : -1) * 9.7, 1, 0]);
  // farms
  const barn = [box(12, 6, 16, 0, 3, 0, 0x8c2f24), box(4, 4.4, .2, 0, 2.2, 8.05, 0xe8e2d4), cyl(2.3, 2.3, 13, 10, 6.5, -2, 0xb9bcc0, 12)];
  { const r = new THREE.CylinderGeometry(7.4, 7.4, 16.6, 3, 1); r.rotateX(Math.PI / 2); r.rotateZ(Math.PI); r.scale(1, .62, 1); r.translate(0, 8, 0); barn.push(paint(r, 0x4a4b50)); const s = new THREE.SphereGeometry(2.35, 12, 6, 0, 6.3, 0, 1.6); s.translate(10, 13, -2); barn.push(paint(s, 0xd8dadd)); }
  scatter(merge(barn), 34, () => [lerp(200, RIV - 160, rnd()), far(62, 190), lerp(.9, 1.3, rnd())]);
  // turbines on the Illinois plain
  const blades = []; { const tg = cyl(.7, 1.4, 58, 0, 29, 0, 0xf0f0ee, 8), bg = []; for (let i = 0; i < 3; i++) { const b = new THREE.BoxGeometry(1.5, 27, .3); b.translate(0, 14, 0); b.rotateZ(i * 2.094); bg.push(paint(b, 0xf4f4f2)); } const bl = merge(bg);
    for (let i = 0; i < 11; i++) { const s = lerp(mile2s(425), mile2s(550), i / 10), d = (i % 2 ? 1 : -1) * lerp(110, 230, rnd()), t = put(tg, MAT(), s, d); const b = new THREE.Mesh(bl, t.material); b.position.set(0, 58, 1.8); b.rotation.z = rnd() * 6; t.add(b); blades.push(b); } }

  // city blocks
  const winTex = canvasTex(64, 128, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) if (Math.random() > .5) { g.fillStyle = Math.random() > .3 ? "#ffcf87" : "#cfe4ff"; g.fillRect(x, y, 4, 4); } });
  winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping;
  const cityMats = [0x6f7b88, 0x8b7768, 0x59636e, 0x9a9486].map((c) => new THREE.MeshLambertMaterial({ color: c, emissive: 0xffffff, emissiveMap: winTex, emissiveIntensity: .1 }));
  function tower(s, d, w, h) { const g = new THREE.BoxGeometry(w, h, w * .9), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 9, uv.getY(i) * h / 18); g.translate(0, h / 2 - 3, 0); return put(g, cityMats[Math.floor(rnd() * 4)], s, d, 0, (rnd() - .5) * .2); }
  function skyline(s, side, n, big) { for (let i = 0; i < n; i++) { const f = Math.abs(i / n - .5) * 2; tower(s + (rnd() - .5) * 170, side * lerp(130, 215, rnd()), lerp(12, 22, rnd()), lerp(big, 16, f) * lerp(.7, 1.1, rnd())); } }
  skyline(mile2s(170), -1, 20, 96); skyline(mile2s(335), 1, 20, 100);
  for (let i = 0; i < 64; i++) { const s = lerp(RIV + 70, HUB + 380, rnd()), d = far(54, 210); if (!clearOfBoards(s, d) || (Math.abs(s - HUB) < 40 && Math.abs(d) < 110)) continue; tower(s, d, lerp(13, 24, rnd()), lerp(18, 74, rnd()) * (Math.abs(d) < 80 ? .55 : 1)); }

  // Old North Church
  { const g = [box(13, 8, 22, 0, 4, 0, 0xf0ece2), box(5, 15, 5, 0, 7.5, 12, 0xf5f1e8), box(2.4, 4.6, .2, 0, 2.3, 14.55, 0x5e3524)]; const r = new THREE.CylinderGeometry(8.2, 8.2, 23, 3, 1); r.rotateX(Math.PI / 2); r.rotateZ(Math.PI); r.scale(1, .6, 1); r.translate(0, 10.4, -.3); g.push(paint(r, 0x3b3f46)); const c = new THREE.ConeGeometry(3.6, 13, 4); c.rotateY(.785); c.translate(0, 21.5, 12); g.push(paint(c, 0x3b3f46)); g.push(box(.3, 3.4, .3, 0, 29.4, 12, 0xd4b072), box(1.7, .3, .3, 0, 29.9, 12, 0xd4b072));
    const m = put(merge(g), MAT(), 40, -34, 0, 1.15); for (let i = 0; i < 4; i++) for (const x of [-6.56, 6.56]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 4), glow(0xffcf87)); w.position.set(x, 4, -7 + i * 4.4); w.rotation.y = x > 0 ? 1.571 : -1.571; m.add(w); } }

  function label(text, w, h, bg, fg, sub) { return canvasTex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = fg; g.lineWidth = 7; g.strokeRect(12, 12, W - 24, H - 24); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; fit(g, text, W - 70, sub ? H * .4 : H * .5); g.fillText(text, W / 2, sub ? H * .4 : H * .53); if (sub) { g.font = `700 ${H * .2}px Montserrat, sans-serif`; g.fillText(sub, W / 2, H * .75); } }); }
  const plate = (tex, w, h, basic) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshLambertMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .35 }));

  // Buc-ee's: a very big store, a very long canopy
  { const s = mile2s(230) + 12, g = [box(28, 8, 62, 34, 4, 0, 0xcdb48a), box(29.5, 2, 63.5, 34, 9, 0, 0x9c2a22), box(13, 1, 66, 6, 6.6, 0, 0xf2ede0), box(13.4, .5, 66.4, 6, 7.3, 0, 0x9c2a22), box(44, .15, 84, 16, .1, 0, 0x55565a)]; for (let i = 0; i < 9; i++) g.push(box(.6, 6.4, .6, 6, 3.2, -30 + i * 7.5, 0xe8e2d4), box(1.1, 1.8, .8, 6, .9, -27 + i * 7.5, 0xf2c230));
    const m = put(merge(g), MAT(), s, 20, .2); const p = put(cyl(.7, .9, 24, 0, 12, 0, 0xd8d5cc), MAT(), s - 52, 16); const disc = new THREE.Mesh(new THREE.CircleGeometry(6, 32), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: canvasTex(256, 256, (c, W) => { c.fillStyle = "#ffc400"; c.fillRect(0, 0, W, W); c.fillStyle = "#7c1f18"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "800 50px Montserrat, sans-serif"; c.fillText("BUC-EE\u2019S", 128, 112); c.font = "700 24px Montserrat, sans-serif"; c.fillText("30 TO 40 MIN", 128, 160); }) })); disc.position.set(0, 27, .4); p.add(disc); }
  // the brick strip at Indianapolis
  { const t = canvasTex(256, 64, (g, w, h) => { g.fillStyle = "#6b4a3e"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 16; x++) { g.fillStyle = `hsl(10,38%,${30 + Math.random() * 14}%)`; g.fillRect(x * 16 + (y % 2) * 8 + 1, y * 8 + 1, 14, 6); } }); const s = mile2s(335) + 6; ribbon(-8.6, 8.6, .03, s, s + 5, 2.5, new THREE.MeshLambertMaterial({ map: t }), 5); }
  // the Central time gantry
  { const s = mile2s(420) + 4, m = put(merge([cyl(.35, .35, 11, -11.5, 5.5, 0, 0x9aa0a6), cyl(.35, .35, 11, 11.5, 5.5, 0, 0x9aa0a6), box(23, .7, .7, 0, 10.6, 0, 0x9aa0a6)]), MAT(), s, 0); const p = plate(label("Central time", 15, 4.6, "#0f5c3b", "#f5f2ea", "Set your watch back 1 hour"), 15, 4.6); p.position.set(0, 9.4, .5); m.add(p); }
  // the cross at Effingham: 198 feet tall, 113 feet wide
  { const m = put(merge([box(4.4, 60, 4.4, 0, 30, 0, 0xf4f2ec), box(34, 4.4, 4.4, 0, 43, 0, 0xf4f2ec), cyl(12, 13, 1.2, 0, .6, 0, 0xb9b2a4, 24)]), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x3a3832 }), mile2s(480) + 60, 52); m.scale.setScalar(1.12); }
  // the catsup bottle at Collinsville
  { const pr = [[0, 0], [5, 0], [5.4, 1], [5.4, 12], [4.6, 16], [2, 21], [1.7, 27], [2.2, 27], [2.2, 30], [0, 30]].map((p) => new THREE.Vector2(p[0], p[1])); const b = new THREE.LatheGeometry(pr, 20); b.translate(0, 24, 0); const g = [paint(b, 0xa8261c), cyl(2.3, 2.3, 3.4, 0, 52.6, 0, 0xf2ede0, 16), cyl(5.5, 5.5, 6, 0, 31, 0, 0xf2ede0, 20)]; for (let i = 0; i < 6; i++) { const a = i * 1.047; g.push(cyl(.3, .35, 25, Math.cos(a) * 4.8, 12, Math.sin(a) * 4.8, 0xd8dadd, 6)); } put(merge(g), MAT(), mile2s(565) - 26, -46); }

  // Mississippi River and the bridge
  const water = new THREE.Mesh(new THREE.PlaneGeometry(1000, RW * 2.3), new THREE.MeshPhongMaterial({ color: 0x2f4a5c, shininess: 90, specular: 0xffc890 })); water.rotation.x = -Math.PI / 2; water.position.set(0, -4.2, -RIV); scene.add(water);
  { const rail = new THREE.MeshLambertMaterial({ color: 0xc9c5ba, side: THREE.DoubleSide }), PZ = [-20, 20]; ribbon(-10.8, 10.8, -.3, RIV - 58, RIV + 58, 4, new THREE.MeshLambertMaterial({ color: 0x8d9296 }), 9); for (const x of [-9.6, 9.4]) { ribbon(x, x + .25, .95, RIV - 58, RIV + 58, 4, rail, 9); for (let z = -56; z <= 56; z += 4) { const m = new THREE.Mesh(new THREE.BoxGeometry(.18, 1.1, .18), rail); P(RIV + z, x + .1, .4, m.position); scene.add(m); } } const g = []; for (const z of PZ) for (const x of [-10.4, 10.4]) g.push(box(1.6, 40, 1.8, x, 12, z, 0xd9d6cc)); for (const z of PZ) g.push(box(22, 1.4, 1.4, 0, 28, z, 0xd9d6cc)); for (const x of [-10.4, 10.4]) for (const z of PZ) for (let i = 1; i < 8; i++) for (const k of [-1, 1]) { const len = Math.hypot(i * 2.6, 30 - i * .4), c = new THREE.CylinderGeometry(.09, .09, len, 4); c.rotateX(k * Math.atan2(i * 2.6, 30)); c.translate(x, 15.4, z - k * i * 1.3); g.push(paint(c, 0xe6e3da)); } const m = new THREE.Mesh(merge(g), MAT()); m.position.set(0, cy(RIV), -RIV); scene.add(m); }

  // the Gateway Arch: as wide as it is tall
  const arch = (function () { const H = 170, pts = []; for (let i = 0; i <= 60; i++) { const x = i / 30 - 1; pts.push(new V(x * H / 2, H * (1 - (Math.cosh(x * 2.25) - 1) / (Math.cosh(2.25) - 1)), 0)); } const pos = [], n = pts.length;
    const ring = pts.map((p, i) => { const t = new V().subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize(), nn = new V(-t.y, t.x, 0), w = lerp(3, 8.6, 1 - p.y / H); return [p.clone().addScaledVector(nn, -w * .6), p.clone().addScaledVector(nn, w * .5).add(new V(0, 0, w * .6)), p.clone().addScaledVector(nn, w * .5).add(new V(0, 0, -w * .6))]; });
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < 3; k++) { const a = ring[i][k], b = ring[i][(k + 1) % 3], c = ring[i + 1][k], d = ring[i + 1][(k + 1) % 3]; [a, c, b, b, c, d].forEach((v) => pos.push(v.x, v.y, v.z)); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshPhongMaterial({ color: 0xc9ced4, specular: 0xffd9a8, shininess: 60, emissive: 0x4a3a30, side: THREE.DoubleSide, fog: false, transparent: true })); m.position.set(cx(HUB), cy(HUB) - 1, -HUB); scene.add(m); return m; })();

  // town signs and section billboards
  towns.forEach((t) => { t.s = mile2s(t.m); if (t.m >= 582) t.s = boardS[N - 1] + 24; const m = put(merge([cyl(.12, .12, 5, -1.9, 2.5, 0, 0x9aa0a6), cyl(.12, .12, 5, 1.9, 2.5, 0, 0x9aa0a6)]), MAT(), t.s + 4, 11.6, 0, -.12); const p = plate(label(t.name, 6.4, 2.5, "#0f5c3b", "#f5f2ea", "Mile " + t.m), 6.4, 2.5); p.position.set(0, 4.7, .16); m.add(p); });
  const KIND = { green: ["#14161a", "#ffc400"], brown: ["#0f6b66", "#f5f2ea"], blue: ["#f5f2ea", "#14161a"], yellow: ["#ffc400", "#1c1600"] };
  const boards = sections.map((sec, i) => {
    const side = sideOf(i), g = [box(17.4, 8.9, .7, 0, 9.4, -.4, 0x2a2c30), box(18, .35, 2.2, 0, 4.75, .7, 0x3a3f47)]; for (const x of [-5.6, 5.6]) g.push(cyl(.42, .5, 5.4, x, 2.4, -.5, 0x4a4f57)); for (const x of [-5.5, 0, 5.5]) g.push(box(.12, .12, 1.7, x, 4.5, 1.6, 0x3a3f47), box(1, .3, .5, x, 4.75, 2.5, 0xf5f2ea));
    const m = put(merge(g), MAT(), boardS[i], side * 20, 0, -side * .5), c = KIND[sec.kind] || KIND.green;
    const draw = (img) => canvasTex(768, 384, (x, W, H) => { x.fillStyle = c[0]; x.fillRect(0, 0, W, H); x.fillStyle = c[1]; x.textBaseline = "alphabetic"; x.font = "800 150px Montserrat, sans-serif"; const n = sec.n || "\u2605"; x.fillText(n, 34, 160); const nw = x.measureText(n).width; if (img) { const t = document.createElement("canvas"); t.width = t.height = 120; const u = t.getContext("2d"); u.drawImage(img, 0, 0, 120, 120); u.globalCompositeOperation = "source-in"; u.fillStyle = c[1]; u.fillRect(0, 0, 120, 120); x.drawImage(t, 60 + nw, 48); } let sz = 62, ls; do { x.font = `800 ${sz}px Montserrat, sans-serif`; ls = wrap(x, sec.title.toUpperCase(), W - 68); sz -= 4; } while ((ls.length > 2 || ls.some((l) => x.measureText(l).width > W - 60)) && sz > 26); ls.forEach((l, k) => x.fillText(l, 36, 250 + k * (sz + 12))); });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(16.6, 8.3), new THREE.MeshBasicMaterial({ color: 0xffffff })); face.position.set(0, 9.4, 0); face.userData.i = i; m.add(face);
    return { m, face, s: boardS[i], side, load() { if (this.on) return; this.on = true; face.material.map = draw(); face.material.needsUpdate = true; const im = new Image(); im.onload = () => { const o = face.material.map; face.material.map = draw(im); o.dispose(); }; im.src = sec.icon; } };
  });

  // vans and traffic
  const shadowTex = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, "rgba(0,0,0,.6)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const wheelG = new THREE.CylinderGeometry(.42, .42, .3, 14); wheelG.rotateZ(Math.PI / 2);
  function makeVan(color, name, lit) {
    const v = new THREE.Group(), body = new THREE.Group(), sh = new THREE.Shape(); // side view, nose toward +x
    sh.moveTo(-2.9, .45); sh.lineTo(2.75, .45); sh.quadraticCurveTo(3, .5, 3, .8); sh.lineTo(2.95, 1.2); sh.quadraticCurveTo(2.85, 1.42, 2.3, 1.5); sh.lineTo(1.5, 2.32); sh.quadraticCurveTo(1.35, 2.45, 1.05, 2.46); sh.lineTo(-2.7, 2.46); sh.quadraticCurveTo(-2.95, 2.45, -2.95, 2.2); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: 1.8, bevelEnabled: true, bevelSize: .09, bevelThickness: .12, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -.9); g.rotateY(Math.PI / 2);
    body.add(new THREE.Mesh(g, new THREE.MeshPhongMaterial({ color, shininess: 70, specular: 0x666666 })));
    const glass = new THREE.MeshPhongMaterial({ color: 0x141a20, shininess: 120, specular: 0x9ab0c0 }), pane = (w, h, x, y, z, ry, rx = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass); p.position.set(x, y, z); p.rotation.order = "YXZ"; p.rotation.set(rx, ry, 0); body.add(p); };
    pane(1.62, .74, 0, 1.92, 3.06, 0); for (const x of [-1.03, 1.03]) { const r = x > 0 ? 1.571 : -1.571; [-.85, .3, 1.45, 2.4].forEach((z, k) => pane(k > 2 ? .7 : 1.02, .66, x, 1.94, z - (k > 2 ? .1 : 0), r)); } pane(1.66, 1.06, 0, 1.94, -1.98, Math.PI, .0);
    const tail = new THREE.Mesh(new THREE.PlaneGeometry(.2, .62), glow(0xff3020)); [-.88, .88].forEach((x) => { const t = tail.clone(); t.position.set(x, 1.12, 3.065); body.add(t); });
    if (name) { const p = plate(label(name, 1.3, .36, "#ffc400", "#1c1600"), 1.3, .36, true); p.position.set(0, .98, 3.07); body.add(p); }
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(6, 17), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: canvasTex(64, 128, (c) => { const r = c.createLinearGradient(0, 128, 0, 0); r.addColorStop(0, "rgba(255,226,170,.75)"); r.addColorStop(1, "rgba(255,226,170,0)"); c.fillStyle = r; c.beginPath(); c.moveTo(22, 128); c.lineTo(42, 128); c.lineTo(64, 0); c.lineTo(0, 0); c.fill(); }) })); beam.rotation.x = -Math.PI / 2; beam.position.set(0, .09, -11.6); v.add(beam); v.beam = beam;
    const sd = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 8), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); sd.rotation.x = -Math.PI / 2; sd.position.y = .05; v.add(sd);
    v.wheels = []; for (const x of [-.92, .92]) for (const z of [-1.85, 1.85]) { const w = new THREE.Mesh(wheelG, new THREE.MeshLambertMaterial({ color: 0x15161a })); w.position.set(x, .42, z); v.add(w); v.wheels.push(w); const h = new THREE.Mesh(new THREE.BoxGeometry(.32, .34, .1), new THREE.MeshLambertMaterial({ color: 0xb8bcc2 })); w.add(h); }
    v.add(body); v.body = body; scene.add(v); return v;
  }
  const NAMES = ["Bruce", "Caleb", "Stone", "Jason"], PAINTS = { Bruce: 0xf3f1ea, Caleb: 0x84cfc6, Stone: 0x9ba3ad, Jason: 0xb8443a };
  const me = NAMES.includes(startVan) ? startVan : "Bruce", order = [me].concat(NAMES.filter((n) => n !== me));
  const vans = order.map((n) => makeVan(PAINTS[n], n));
  const LX = [-6.25, -2.1, 2.1, 6.25], OFFS = [[0, 0], [21, 2.1], [39, 6.25], [60, 2.1]];
  // traffic: everyone is heading west with us, a little slower
  const lampR = glow(0xff3020), PAINT = [0x3b5f8a, 0xd8d5cc, 0x7a2f2a, 0x4d6b55, 0xc99a3a, 0x3d4147];
  const carG = PAINT.map((c) => merge([box(1.95, .7, 4.5, 0, .8, 0, c), box(1.65, .62, 2.3, 0, 1.44, .3, 0x1d2329), box(1.5, .08, 1.9, 0, 1.78, .3, c), box(2, .3, .3, 0, .5, 2.2, 0x2a2c30), box(.3, .7, .75, -.9, .4, 1.4, 0x111214), box(.3, .7, .75, .9, .4, 1.4, 0x111214), box(.3, .7, .75, -.9, .4, -1.4, 0x111214), box(.3, .7, .75, .9, .4, -1.4, 0x111214)]));
  const truckG = [0xe9e6de, 0xb9c4c9].map((c) => merge([box(2.6, 3.2, 11, 0, 2.5, 2, c), box(2.4, 2.6, 2.6, 0, 1.8, -5.4, 0x8c2f24), box(2.5, .3, .3, 0, .8, 7.4, 0x2a2c30), box(2.3, .8, 1.8, 0, .5, 5.6, 0x15161a), box(2.3, .8, 1.8, 0, .5, -5, 0x15161a)]));
  function makeCar(big, i) { const m = new THREE.Mesh(big ? truckG[i % 2] : carG[i % PAINT.length], MAT()); for (const x of [-.72, .72]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(.36, .18), lampR); l.position.set(x * (big ? 1.4 : 1), big ? 1.1 : .92, big ? 7.56 : 2.27); m.add(l); } const sd = new THREE.Mesh(new THREE.PlaneGeometry(big ? 4.4 : 3.4, big ? 16 : 6.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); sd.rotation.x = -Math.PI / 2; sd.position.set(0, .04, big ? .8 : 0); m.add(sd); m.visible = false; scene.add(m); return m; }
  const pool = { car: Array.from({ length: 14 }, (_, i) => makeCar(false, i)), truck: Array.from({ length: 7 }, (_, i) => makeCar(true, i)) };
  const drift = Array.from({ length: 8 }, (_, i) => ({ m: i % 4 === 3 ? pool.truck[i >> 2] : pool.car[i], o: i * 108 + 50, lane: i % 2, d: LX[i % 2], v: i % 4 === 3 ? 13 : 17 }));
  const placeCar = (m, x, d, yaw = 0) => { P(x, d, .02, m.position); m.rotation.set(pitch(x), head(x) + yaw, 0, "YXZ"); };

  // ---------- the game ----------
  const LETTERS = "CROSSCON".split(""), QUIZ = [ // answers all come from the trip guide's own town facts
    [110, "Which movie used the old Mansfield prison?", "Shawshank Redemption", "The Green Mile", 0],
    [170, "Which holiday was Columbus chosen on?", "Christmas", "Valentine\u2019s Day", 1],
    [265, "What did Indiana\u2019s House vote to change in 1897?", "The number pi", "The alphabet", 0],
    [335, "What does the Indy 500 winner drink?", "Root beer", "Milk", 1],
    [420, "Illinois is next. Which way does your watch go?", "Back 1 hour", "Ahead 1 hour", 0],
    [515, "Who served as a state legislator in Vandalia?", "Ulysses S. Grant", "Abraham Lincoln", 1]];
  const gates = QUIZ.map((g) => { const at = mile2s(g[0]) - 34, m = put(merge([cyl(.35, .4, 11.5, -10.4, 5.7, 0, 0x9aa0a6), cyl(.35, .4, 11.5, 10.4, 5.7, 0, 0x9aa0a6), box(21, .6, .6, 0, 11.2, 0, 0x9aa0a6)]), MAT(), at, 0); m.position.y = cy(at);
    const face = (t, st) => label(t, 8, 3, ["#0f5c3b", "#0f5c3b", "#4a2a2a"][st], ["#f5f2ea", "#ffc400", "#b9aba6"][st]); const ps = [0, 1].map((k) => { const p = plate(face(g[2 + k], 0), 8, 3); p.position.set(k ? 4.4 : -4.4, 9.1, .5); m.add(p); return p; });
    return { s: at, q: g[1], a: [g[2], g[3]], ok: g[4], m, paint(done) { ps.forEach((p, k) => { const o = p.material.map; p.material.map = p.material.emissiveMap = face(g[2 + k], done ? (k === g[4] ? 1 : 2) : 0); p.material.needsUpdate = true; o.dispose(); }); this.painted = done; } }; });
  const cupG = merge([cyl(.52, .4, 1.25, 0, .62, 0, 0xf5f2ea, 14), cyl(.525, .46, .5, 0, .66, 0, 0x8a5a34, 14), cyl(.57, .57, .16, 0, 1.3, 0, 0xffc400, 14)]), cupM = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x3a3020 });
  const cups = [], tiles = [], rows = []; let G = null;
  function pickAt(x, lane, n) { const c = new THREE.Mesh(cupG, cupM); c.scale.setScalar(1.15); c.visible = false; scene.add(c); cups.push({ m: c, s: x, lane, got: false, n }); }
  const nearGate = (x, a, b) => gates.some((g) => x > g.s - a && x < g.s + b);
  { let ln = 2, k = 0; for (let x = 95; x < RIV + 20; x += 13) { if (k++ % 9 > 5) { if (k % 9 === 8) ln = clamp(ln + (rnd() > .5 ? 1 : -1) * (rnd() > .7 ? 2 : 1), 0, 3); continue; } if (!nearGate(x, 60, 14)) pickAt(x, ln, k); }
    LETTERS.forEach((ch, i) => { let x = lerp(210, RIV - 90, i / 7); while (nearGate(x, 45, 20)) x += 12; const t = canvasTex(128, 128, (g) => { g.fillStyle = "#ffc400"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "#1c1600"; g.lineWidth = 7; g.strokeRect(9, 9, 110, 110); g.fillStyle = "#1c1600"; g.font = "800 92px Montserrat, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(ch, 64, 71); }); const m = new THREE.Mesh(new THREE.BoxGeometry(2, 2, .3), new THREE.MeshBasicMaterial({ map: t })); m.visible = false; scene.add(m); tiles.push({ m, s: x, lane: Math.floor(rnd() * 4), got: false, i }); cups.forEach((c) => { if (Math.abs(c.s - x) < 9) c.got = c.off = true; }); }); }
  let audio = null, sound = false; try { sound = localStorage.getItem("cc27-drive-sound") === "1"; } catch (e) {}
  const beep = (f, len = .09, type = "triangle", v = .12, to) => { if (!sound) return; try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len); } catch (e) {} };

  // ---------- driving ----------
  const LAST = boardS[N - 1] + 58;
  let s = 0, goal = boardS[0] - 23, vel = 0, gas = false, auto = null, parked = 0, look = 0, raf = 0, last = 0, reading = null, dead = false, t0 = performance.now(), shown = {}, popT = 0, near = 0, slow = 0, lookSide = 1;
  if (calm) s = goal; if (at !== undefined) { s = goal = boardS[clamp(at, 0, N - 1)] - 23; }
  const camP = new V(), camL = new V(), tmp = new V(), tmp2 = new V(), colA = new THREE.Color(); let fresh = true;
  let still2 = null; // set only when shooting the hero pictures: still(fov, vertical shift, sideways shift)
  let lane = 3, vd = LX[3], shake = 0, toastT = 0, askT = 0;
  function steer(k) { if (reading !== null || (G && G.over)) return; const n = clamp(lane + k, 0, 3); if (n !== lane) { lane = n; beep(260, .06, "sine", .05); } hint.classList.add("is-gone"); }
  const toast = (t, now, bad) => { const e = q(".d3-toast"); e.hidden = true; void e.offsetWidth; e.textContent = t; e.classList.toggle("is-bad", !!bad); e.hidden = false; toastT = now + 1500; };
  const drawWord = () => { q(".d3-word").innerHTML = LETTERS.map((c, i) => `<span${G.word[i] ? ' class="on"' : ""}>${c}</span>`).join(""); };
  function setMode(m) {
    mode = m; const g = m === "game"; ui.classList.toggle("is-game", g); q(".d3-exit").textContent = g ? "Quit" : "Back to the guide"; [".d3-score", ".d3-steer"].forEach((x) => { q(x).hidden = !g; }); [".d3-odo", ".d3-low"].forEach((x) => { q(x).hidden = g; }); q(".d3-end").hidden = q(".d3-ask").hidden = q(".d3-toast").hidden = pop.hidden = true; popT = 0;
    hint.textContent = g ? "Swipe sideways to change lanes, up to go faster. Grab the coffee and the letters. Don\u2019t hit anybody." : "Swipe up to drive, sideways to change lanes. Tap a billboard to read it."; hint.classList.remove("is-gone");
    auto = null; gas = false; vel = 0; parked = 0; lane = g ? 2 : 3; vd = LX[lane]; fresh = true; [...pool.car, ...pool.truck].forEach((c) => { c.visible = false; }); vans.forEach((v, i) => { v.visible = !g || !i; });
    cups.forEach((c) => { c.got = !!c.off; c.m.visible = false; }); tiles.forEach((c) => { c.got = false; c.m.visible = false; }); gates.forEach((x) => { x.done = false; x.m.visible = g; if (x.painted) x.paint(false); });
    if (g) { s = goal = 0; G = { pts: 0, mult: 1, run: 0, cups: 0, bumps: 0, right: 0, word: LETTERS.map(() => 0), flow: 0, safe: 0, v: 0, gear: 1, over: false }; rows.length = 0; let last2 = -1; for (let x = 130, k = 0; x < RIV * .82; x += lerp(52, 40, x / RIV), k++) { const a = Math.floor(Math.random() * 4); let b = Math.random() < lerp(.25, .75, x / RIV) ? Math.floor(Math.random() * 4) : a; rows.push({ x, lane: a, big: Math.random() < .28, k: k * 2 }); if (b !== a) rows.push({ x: x + (Math.random() - .5) * 8, lane: b, big: false, k: k * 2 + 1 }); } drawWord(); drawPts(); drawGear(); ui.focus({ preventScroll: true }); }
    else { G = null; goal = Math.max(goal, boardS[0] - 23); }
  }
  function drawPts() { q(".d3-pts b").textContent = G.pts.toLocaleString("en-US"); q(".d3-pts span").textContent = G.mult > 1 ? "x" + G.mult + " streak" : ""; }
  const GEAR = [0, 1, 1.4, 1.8], BONUS = [0, 1, 1.5, 2]; // three speeds: faster driving makes every pickup worth more
  const drawGear = () => { const b = q(".d3-gear"); b.dataset.gear = G.gear; b.innerHTML = `<i aria-hidden="true">${[1, 2, 3].map((k) => `<u${k <= G.gear ? ' class="on"' : ""}></u>`).join("")}</i>${["", "Go faster", "Go faster", "Slow down"][G.gear]}`; b.setAttribute("aria-label", "Speed " + G.gear + " of 3. " + ["", "Go faster", "Go faster", "Slow down"][G.gear]); };
  function gear(k) { if (!G || G.over || reading !== null) return; const n = clamp(k, 1, 3); if (n === G.gear) return; const up = n > G.gear; G.gear = n; drawGear(); toast(["", "Speed 1", "Speed 2: points x1.5", "Speed 3: points x2"][n], last); beep(up ? 300 : 380, .22, "sawtooth", .06, up ? 520 : 220); hint.classList.add("is-gone"); }
  const add = (n) => { G.pts += n * G.mult * BONUS[G.gear]; if (++G.run % 12 === 0 && G.mult < 4) { G.mult++; return true; } };
  function crash(now, car) {
    G.bumps++; G.mult = 1; G.run = 0; G.gear = 1; drawGear(); G.v = 12; G.safe = now + 1700; shake = calm ? 0 : 1; car.out = car.lane >= 2 ? 11.6 : -11.6; drawPts(); toast("Bump! Streak lost", now, true); beep(150, .3, "sawtooth", .12, 60); try { navigator.vibrate && navigator.vibrate(120); } catch (e) {}
  }
  function play(now, dt, t) {
    const zone = gates.find((g) => !g.done && s > g.s - Math.max(120, G.v * 2.7) && s < g.s + 4), stop = LAST - 34;
    const top = lerp(40, 60, s / LAST) * GEAR[G.gear]; G.v = G.over ? Math.max(0, Math.min(G.v, (stop - s) * .9)) : lerp(G.v, top, 1 - Math.exp(-dt * (G.safe > now ? 1.1 : 1.8))); s = goal = Math.min(stop, s + G.v * dt); vel = G.v;
    G.flow += (zone ? Math.max(16, G.v) : 16) * dt; // traffic holds its distance while you answer
    let nc = 0, nt = 0; [...pool.car, ...pool.truck].forEach((c) => { c.visible = false; });
    rows.forEach((c) => { const x = c.x + G.flow; if (x < s - 30 || x > s + 430 || x > HUB - 20) return; const list = c.big ? pool.truck : pool.car, m = list[(c.big ? nt++ : nc++)]; if (!m) return; if (c.d === undefined) c.d = LX[c.lane]; if (c.out) c.d = lerp(c.d, c.out, 1 - Math.exp(-dt * 6)); if (!c.big) m.geometry = carG[c.k % PAINT.length]; m.visible = !(x < s - (c.big ? 0 : 4) && Math.abs(c.d - vd * .8) < 3.1); placeCar(m, x, c.d, c.out ? (c.out - c.d) * -.03 : 0);
      if (!c.out && !zone && !G.over && now > G.safe && Math.abs(c.d - vd) < 2.15 && x - s < (c.big ? 10.4 : 5.1) && x - s > (c.big ? -8.6 : -5.1)) crash(now, c); });
    const spin = calm ? 0 : t * 2.4;
    cups.forEach((c) => { const v = !c.got && c.s > s - 10 && c.s < s + 260; c.m.visible = v; if (!v) return; P(c.s, LX[c.lane], .5 + (calm ? 0 : Math.sin(t * 3 + c.n) * .15), c.m.position); c.m.rotation.y = spin; if (!G.over && Math.abs(c.s - s) < 3.2 && Math.abs(LX[c.lane] - vd) < 1.9) { c.got = true; c.m.visible = false; G.cups++; if (add(10)) toast("x" + G.mult + " streak", now); drawPts(); beep(520 + (G.run % 12) * 45); } });
    tiles.forEach((c) => { const v = !c.got && c.s > s - 10 && c.s < s + 300; c.m.visible = v; if (!v) return; P(c.s, LX[c.lane], 1.7, c.m.position); c.m.rotation.y = head(c.s) + (calm ? 0 : Math.sin(t * 2) * .5); if (!G.over && Math.abs(c.s - s) < 3.4 && Math.abs(LX[c.lane] - vd) < 2) { c.got = true; c.m.visible = false; G.word[c.i] = 1; add(50); drawWord(); const all = G.word.every(Boolean); if (all) G.pts += 300; drawPts(); toast(all ? "CROSSCON! +300" : LETTERS[c.i] + "!", now); beep(660, .25, "triangle", .14, 1320); } });
    const ask = q(".d3-ask");
    if (zone && zone !== G.ask) { G.ask = zone; ask.className = "d3-ask"; q(".d3-ask h2").textContent = zone.q; ask.querySelectorAll("p").forEach((p, k) => { p.textContent = zone.a[k]; p.className = ""; }); ask.hidden = false; askT = 0; }
    if (zone && !askT) ask.querySelectorAll("p").forEach((p, k) => p.classList.toggle("is-on", (lane > 1) === !!k));
    gates.forEach((g) => { if (g.done || s < g.s) return; g.done = true; const yes = (vd > 0) === !!g.ok; g.paint(true); if (yes) { G.right++; G.pts += 100; } drawPts(); ask.classList.add(yes ? "is-yes" : "is-no"); q(".d3-ask h2").textContent = yes ? "Yes! +100" : "It\u2019s " + g.a[g.ok]; ask.querySelectorAll("p").forEach((p, k) => { p.className = k === g.ok ? "is-ok" : "is-off"; }); askT = now + 2000; beep(yes ? 780 : 240, .28, yes ? "triangle" : "square", .1, yes ? 1170 : 180); });
    if (askT && now > askT) { ask.hidden = true; askT = 0; } if (toastT && now > toastT) { q(".d3-toast").hidden = true; toastT = 0; } if (s > 150) hint.classList.add("is-gone");
    if (!G.over && s > boardS[N - 1] + 6) { G.over = true; G.t = now + 1900; } if (G.over && G.t && now > G.t) { G.t = 0; finish(); }
  }
  function finish() {
    let best = 0; try { best = +localStorage.getItem("cc27-drive-best") || 0; if (G.pts > best) localStorage.setItem("cc27-drive-best", G.pts); } catch (e) {}
    const n = G.word.filter(Boolean).length; q(".d3-big b").textContent = G.pts.toLocaleString("en-US"); q(".d3-best").textContent = G.pts > best ? (best ? "New best. Your old one was " + best.toLocaleString("en-US") + "." : "That\u2019s your score to beat.") : "Your best is " + best.toLocaleString("en-US") + ".";
    q(".d3-end ul").innerHTML = [["Coffees", G.cups], ["CROSSCON letters", n + " of 8"], ["Questions right", G.right + " of " + gates.length], ["Bumps", G.bumps || "None"]].map((x) => `<li>${x[0]}<b>${x[1]}</b></li>`).join(""); q(".d3-end").hidden = false; q(".d3-steer").hidden = q(".d3-score").hidden = true; q("#d3endh").focus({ preventScroll: true }); beep(523, .5, "triangle", .12, 1046);
  }
  const odo = q(".d3-odo b"), where = q(".d3-odo span"), pop = q(".d3-pop"), read = q(".d3-read"), hint = q(".d3-hint");
  const setGoal = (x) => { if (mode === "tour") setGoal2(x); }, setGoal2 = (x) => { goal = clamp(x, 0, LAST); auto = null; hint.classList.add("is-gone"); };

  function light(p) {
    let i = 0; while (i < DAY.length - 2 && p > DAY[i + 1][0]) i++; const a = DAY[i], b = DAY[i + 1], f = clamp((p - a[0]) / (b[0] - a[0]), 0, 1);
    skyU.top.value.lerpColors(a[1], b[1], f); skyU.hor.value.lerpColors(a[2], b[2], f); skyU.sunC.value.lerpColors(a[3], b[3], f); sun.color.copy(skyU.sunC.value); sun.intensity = lerp(a[4], b[4], f); hemi.intensity = lerp(a[5], b[5], f) * 1.25; hemi.color.lerpColors(skyU.top.value, skyU.hor.value, .6).lerp(colA.set(0xffffff), .35);
    // the sun comes up behind us and goes down ahead, beside the Arch, as it will on the day
    const night = clamp(1 - p / .13, 0, 1), dusk = Math.max(night, smooth(.8, 1, p)); skyU.night.value = night;
    skyU.sunD.value.set(-.2, lerp(.75, .07, smooth(.6, .97, p)), -.8).normalize(); skyU.show.value = smooth(.62, .8, p);
    sunFrom.set(-.55, lerp(.35, .9, smooth(.1, .4, p)) - smooth(.7, 1, p) * .45, .6).normalize();
    scene.fog.color.copy(skyU.hor.value); scene.fog.near = lerp(110, 45, night); scene.fog.far = lerp(620, 430, night);
    cityMats.forEach((m) => { m.emissiveIntensity = lerp(.05, .9, dusk); }); vans.forEach((v) => { v.beam.material.opacity = Math.max(night, dusk * .35); v.beam.visible = dusk > .05; }); arch.material.opacity = smooth(.5, .72, p); arch.visible = p > .5; arch.material.emissiveIntensity = lerp(.7, 1.5, dusk);
  }
  function placeVan(v, x, d, t, k, turn = 0) {
    P(x, d, .02, v.position); v.rotation.set(pitch(x), head(x) - turn * .045, 0, "YXZ"); const bob = calm ? 0 : Math.min(1, Math.abs(vel) / 20); v.body.position.y = Math.sin(t * 9 + k * 2) * .022 * bob; v.body.rotation.z = (head(x + 5) - head(x - 5)) * .35 * bob + (calm ? 0 : turn * .022); v.wheels.forEach((w) => { w.rotation.x = -x / .42; });
  }
  function frame(now) {
    if (dead) return; raf = requestAnimationFrame(frame); if (reading !== null || document.hidden) { last = now; return; }
    const raw = now - last, dt = Math.min(.05, raw / 1000 || .016), t = (now - t0) / 1000; last = now;
    const was = s; let turn = LX[lane] - vd; vd += turn * (1 - Math.exp(-dt * (mode === "game" ? 11 : 5)));
    if (raw > 34) { if (++slow > 45 && ratio > .8) { ratio *= .8; slow = 0; resize(); } } else slow = Math.max(0, slow - 1);
    if (gas) { goal = clamp(goal + 46 * dt, 0, LAST); auto = null; }
    if (mode === "game") play(now, dt, t);
    else if (auto !== null) { const d = auto - s, want = Math.sign(d) * Math.min(Math.abs(d) * 1.7, 85); vel = lerp(vel, want, 1 - Math.exp(-dt * 3)); s += vel * dt; if (Math.abs(auto - s) < .15) { s = goal = auto; auto = null; } }
    else { s += (goal - s) * (1 - Math.exp(-dt * 4.5)); vel = (s - was) / dt; }
    const p = clamp(s / LAST, 0, 1); light(p);
    vans.forEach((v, i) => placeVan(v, s + OFFS[i][0] + (i ? Math.sin(t * .4 + i * 2) * 1.6 : 0), i ? OFFS[i][1] : vd, t, i, i ? 0 : turn));
    if (mode === "tour") drift.forEach((c) => { if (!calm) c.o += c.v * dt; let x = ((c.o - s + 160) % 864 + 864) % 864 - 160; const f = Math.abs(x) < 34 || (x > -34 && x < 0); if (f && c.lane === lane) c.lane = lane ? lane - 1 : 1; else if (!f && c.lane > 1) c.lane = 1; c.d = lerp(c.d, LX[c.lane], 1 - Math.exp(-dt * 3)); x += s; placeCar(c.m, x, c.d); c.m.visible = x < HUB - 20 && x > -60 && !(parked > .15 && x < s + 60); });
    if (!calm) blades.forEach((b, i) => { b.rotation.z += dt * (.7 + i % 3 * .1); });

    near = 0; boards.forEach((b, i) => { if (Math.abs(b.s - s - 23) < Math.abs(boards[near].s - s - 23)) near = i; b.m.visible = Math.abs(b.s - s) < 620; if (Math.abs(b.s - s) < 430) b.load(); });
    const B = boards[near], ahead = B.s - s, still = mode === "tour" && Math.abs(vel) < 5; parked = lerp(parked, still && ahead > 8 && ahead < 48 ? 1 : 0, 1 - Math.exp(-dt * 2.4));
    const tall = cam.aspect < .8, end = smooth(boardS[N - 1] - 4, LAST, s);
    // chase camera; it swings over to a billboard when you stop at one
    P(s - lerp(tall ? 13.5 : 12, 9, parked), lerp(mode === "game" ? vd * .8 : vd - .9, 1.6, parked) - (end * Math.max(0, vd) * .6), lerp(mode === "game" ? 6.2 : 5, 4.7, parked), tmp); P(s + 26, mode === "game" ? vd * .62 : vd * .4, lerp(2.4, G && G.over ? (tall ? 14 : 30) : 26, G && G.over ? smooth(0, 1, (s - boardS[N - 1] - 6) / 14) : end), tmp2);
    B.face.getWorldPosition(camL); lookSide = B.side; tmp2.lerp(camL.setY(camL.y - (tall ? 1.6 : 2.2)), parked * (tall ? .93 : .74)); const e = fresh ? 1 : 1 - Math.exp(-dt * 7); if (!fresh) tmp.y += calm ? 0 : Math.sin(t * 1.7) * .03; camP.copy(tmp); look = fresh ? 1 : e; cam.position.copy(camP); if (fresh) cam.userData.l = tmp2.clone(); else cam.userData.l.lerp(tmp2, e); cam.lookAt(cam.userData.l); if (shake > .01) { cam.rotation.z += Math.sin(t * 60) * .018 * shake; shake *= Math.exp(-dt * 6); } fresh = false;
    cam.fov = (tall ? 66 : 52) + (calm ? 0 : clamp(Math.abs(vel) / 85, 0, 1) * 13); if (still2) { cam.fov = still2.fov; cam.setViewOffset(ui.clientWidth, ui.clientHeight, ui.clientWidth * still2.x, ui.clientHeight * still2.off, ui.clientWidth, ui.clientHeight); boards.forEach((b) => { b.m.visible = false; }); drift.forEach((c) => { c.m.visible = false; }); } cam.updateProjectionMatrix();
    sky.position.copy(cam.position); sun.target.position.copy(cam.position); sun.position.copy(cam.position).addScaledVector(sunFrom, 100); water.material.specular.copy(sun.color);

    const mile = Math.round(s2mile(s + 6)); odo.textContent = mile; let tn = null; towns.forEach((x) => { if (x.s <= s + 14) tn = x; }); where.textContent = tn ? tn.name : ""; 
    read.textContent = "Read " + (sections[near].n === "\u2605" || !/\d/.test(sections[near].n) ? "" : sections[near].n + ": ") + sections[near].title; read.classList.toggle("is-near", ahead > 4 && ahead < 60);
    if (mode === "tour" && tn && !shown[tn.m] && s + 14 - tn.s < 30 && vel > -1) { shown[tn.m] = 1; if (tn.fact) { q(".d3-pop h2").textContent = tn.name + ", mile " + tn.m; q(".d3-pop p").textContent = tn.fact; pop.hidden = false; popT = now + 9500; } } if (popT && now > popT) { pop.hidden = true; popT = 0; }
    gl.render(scene, cam);
  }
  function resize() { const w = ui.clientWidth || innerWidth, h = ui.clientHeight || innerHeight; gl.setPixelRatio(ratio); gl.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, 0, h * (w < h ? .06 : .12), w, h); }

  // ---------- controls ----------
  const go = (i) => { if (mode !== "tour") return; const x = boardS[clamp(i, 0, N - 1)] - 23; hint.classList.add("is-gone"); if (calm) { s = goal = x; fresh = true; vel = 0; } else auto = x; };
  const jump = (i, d = -23) => { s = goal = boardS[i] + d; auto = null; vel = 0; fresh = true; parked = d === -23 ? 1 : 0; };
  let ph = null; // the panel borrows the real section from the guide, so quizzes and notes keep working, then puts it back
  function openPanel(i) {
    const sec = sections[i], b = sec.body; if (!b || reading !== null) return; reading = i; gas = false; const cs = getComputedStyle(b); ["--accent", "--sign", "--sign-d", "--on-sign"].forEach((k) => q(".d3-body").style.setProperty(k, cs.getPropertyValue(k))); ph = document.createElement("div"); ph.style.height = b.offsetHeight + "px"; b.style.transform = ""; b.parentNode.insertBefore(ph, b); q(".d3-body").appendChild(b); q(".d3-panel h2").textContent = sec.title; q(".d3-panel").hidden = false; q(".d3-body").scrollTop = 0; q(".d3-panel h2").focus({ preventScroll: true });
  }
  function closePanel() { if (reading === null) return; ph.parentNode.replaceChild(sections[reading].body, ph); q(".d3-panel").hidden = true; reading = null; read.focus({ preventScroll: true }); }
  function close() { if (dead) return; closePanel(); dead = true; cancelAnimationFrame(raf); off.forEach((f) => f()); if (audio) audio.close(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach((m) => { ["map", "emissiveMap"].forEach((k) => m[k] && m[k].dispose()); m.dispose(); }); }); gl.dispose(); gl.forceContextLoss(); ui.remove(); document.body.style.overflow = prevOver; onClose && onClose(near); }
  const off = [], on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); off.push(() => el.removeEventListener(ev, fn, o)); };
  on(canvas, "wheel", (e) => { e.preventDefault(); setGoal(goal + clamp(e.deltaY * (e.deltaMode ? 16 : 1), -160, 160) * .13); }, { passive: false });
  let drag = null; const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
  on(canvas, "pointerdown", (e) => { drag = { y: e.clientY, x: e.clientX, y0: e.clientY, x0: e.clientX, t: performance.now(), v: 0 }; canvas.setPointerCapture(e.pointerId); });
  on(canvas, "pointermove", (e) => { if (!drag) return; const dy = drag.y - e.clientY; drag.v = lerp(drag.v, dy, .5); drag.y = e.clientY; const sx = e.clientX - drag.x0, sy = e.clientY - drag.y0; if (Math.abs(sx) > 34 && Math.abs(sx) > Math.abs(sy) * 1.2) { steer(Math.sign(sx)); drag.x0 = e.clientX; drag.y0 = e.clientY; drag.side = true; } else if (mode === "game") { if (Math.abs(sy) > 44) { gear(G.gear - Math.sign(sy)); drag.x0 = e.clientX; drag.y0 = e.clientY; } } else if (!drag.side && Math.abs(sy) > 7) setGoal(goal + dy * .26); });
  on(canvas, "pointerup", (e) => { if (!drag) return; const d = drag; drag = null; if (d.side || mode === "game") return; if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 9) { if (performance.now() - d.t < 700) setGoal(goal + d.v * 2.2); return; }
    const r = canvas.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m2, cam); const hit = ray.intersectObjects(boards.filter((b) => b.m.visible).map((b) => b.face))[0]; if (hit && hit.distance < 260) { const i = hit.object.userData.i; if (hit.distance < 60) openPanel(i); else go(i); } });
  on(canvas, "pointercancel", () => { drag = null; });
  const gb = q(".d3-gas"), press = (e) => { if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return; e.preventDefault(); if (!gas) goal = Math.max(goal, s); gas = true; gb.classList.add("is-down"); hint.classList.add("is-gone"); }, lift = () => { gas = false; gb.classList.remove("is-down"); };
  on(gb, "pointerdown", press); on(gb, "keydown", press); on(gb, "keyup", lift); on(gb, "contextmenu", (e) => e.preventDefault()); ["pointerup", "pointercancel", "blur"].forEach((n) => on(window, n, lift));
  on(q(".d3-next"), "click", () => { const cur = auto !== null ? auto : s; let i = boardS.findIndex((b) => b - 23 > cur + 3); if (i < 0) setGoal(LAST); else go(i); });
  on(read, "click", () => openPanel(near)); on(q(".d3-ph button"), "click", closePanel); on(q(".d3-pop button"), "click", () => { pop.hidden = true; popT = 0; });
  on(q(".d3-exit"), "click", () => opts.back ? opts.back() : close()); on(window, "resize", resize);
  // "See section 12" inside an open billboard opens that billboard instead
  on(q(".d3-body"), "click", (e) => { const a = e.target.closest('a[href^="#s"]'); if (!a) return; const i = sections.findIndex((x) => "#" + x.id === a.getAttribute("href")); if (i < 0) return; e.preventDefault(); e.stopPropagation(); closePanel(); jump(i); openPanel(i); }, true);
  on(document, "keydown", (e) => { const ns = document.querySelector(".notes-sheet"); if (ns && !ns.hidden) return; if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); reading !== null ? closePanel() : (opts.back ? opts.back() : close()); return; }
    if (e.key === "Tab") { const f = [...(reading !== null ? q(".d3-panel") : ui).querySelectorAll("button,a[href],input,textarea,select,summary")].filter((x) => x.offsetParent); if (!f.length) return; const a = document.activeElement, i = f.indexOf(a); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); } return; }
    if (reading === null && /^(ArrowLeft|ArrowRight|a|d)$/.test(e.key) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); if (!e.repeat) steer(/Left|a/.test(e.key) && e.key !== "ArrowRight" ? -1 : 1); return; }
    if (reading === null && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); if (mode === "game") { if (!e.repeat) gear(G.gear + (e.key === "ArrowUp" ? 1 : -1)); return; } setGoal(goal + (e.key === "ArrowUp" ? 9 : -9)); } }, true);
  on(canvas, "webglcontextlost", (e) => { e.preventDefault(); if (!dead) (opts.back || close)(); });
  ui.querySelectorAll("[data-steer]").forEach((b) => { on(b, "pointerdown", (e) => { e.preventDefault(); steer(+b.dataset.steer); }); on(b, "click", (e) => { if (!e.detail) steer(+b.dataset.steer); }); on(b, "contextmenu", (e) => e.preventDefault()); });
  const gr = q(".d3-gear"), shift = () => gear(G.gear === 3 ? 1 : G.gear + 1); on(gr, "pointerdown", (e) => { e.preventDefault(); shift(); }); on(gr, "click", (e) => { if (!e.detail) shift(); }); on(gr, "contextmenu", (e) => e.preventDefault());
  on(q(".d3-again"), "click", () => setMode("game")); on(q(".d3-look"), "click", () => { setMode("tour"); s = goal = boardS[0] - 23; q(".d3-next").focus({ preventScroll: true }); });
  const sb = q(".d3-sound"), drawS = () => { sb.textContent = sound ? "Sound on" : "Sound off"; sb.setAttribute("aria-pressed", sound); }; drawS(); on(sb, "click", () => { sound = !sound; try { localStorage.setItem("cc27-drive-sound", sound ? 1 : 0); } catch (e) {} drawS(); beep(660, .15); });
  setMode(mode); resize(); if (mode === "tour") q(".d3-exit").focus({ preventScroll: true }); last = performance.now(); raf = requestAnimationFrame(frame);
  return { close, closePanel, isReading: () => reading !== null, go, jump, jumpMile: (m, d = 0) => { s = goal = mile2s(m) + d; fresh = true; parked = 0; }, steer, still: (fov, off, x = 0) => { still2 = { fov, off, x }; }, warp: (x) => { s = goal = x; G.flow = x * .35; fresh = true; }, game: () => G && ({ ...G, ask: undefined, lane, s, rows: rows.map((c) => ({ x: c.x + G.flow, lane: c.lane, big: c.big, out: !!c.out })).filter((c) => c.x > s - 10 && c.x < s + 120) , cups: G.cups, next: cups.filter((c) => !c.got && c.s > s && c.s < s + 60).map((c) => [c.s, c.lane]), tiles: tiles.filter((c) => !c.got && c.s > s && c.s < s + 90).map((c) => [c.s, c.lane]), gate: (gates.find((g) => !g.done && g.s > s && g.s < s + 110) || {}).ok }), info: () => ({ s, near, lane, calls: gl.info.render.calls, tris: gl.info.render.triangles, ratio }) };
}
