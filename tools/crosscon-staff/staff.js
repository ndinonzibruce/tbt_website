/* The four staff as 3D cartoon characters, for CrossCon27 games. Drawn from the staff photos on about.html.
   makeStaff("bruce" | "olivia" | "caleb" | "ashleigh") returns a THREE.Group facing +z, feet at y = 0, about 3.4 tall.
   Call group.pose(t, { run: 0..1, wave: 0..1 }) each frame to move it. */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mat = (c, r = .85) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const HR = { x: .66, y: .74, z: .64 }; // head half-sizes
const onHead = (x, y, lift = 0) => HR.z * Math.sqrt(Math.max(0, 1 - (x / HR.x) ** 2 - (y / HR.y) ** 2)) + lift;
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const ball = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = mesh(new THREE.SphereGeometry(r, 28, 20), m, x, y, z); o.scale.set(sx, sy, sz); return o; };
// ---------- shoes: sneakers with an N or a swoosh on both sides and the heel, or sheepskin boots ----------
const FOOT = { x: .185, y: .155, z: .31, cy: -.425, cz: .09 }, KM = {}; const kmat = (k, c, r) => { const m = KM[k] = KM[k] || mat(c, r); m.side = THREE.DoubleSide; return m; };
// a painted stripe that follows the curve of the shoe. pts are [along, up, half width]; side is 1, -1 or 0 for the heel
function stripe(pts, side, m) {
  const pos = [], idx = [], c = new THREE.CatmullRomCurve3(pts.map(([a, u, w]) => V(a, u, w)), false, "centripetal"), n = pts.length === 2 ? 8 : 26, at = (a, u) => { if (side) return [side * (FOOT.x * Math.sqrt(Math.max(.02, 1 - (a / FOOT.z) ** 2 - (u / FOOT.y) ** 2)) + .007), u + FOOT.cy, a + FOOT.cz]; return [a, u + FOOT.cy, FOOT.cz - FOOT.z * Math.sqrt(Math.max(.02, 1 - (a / FOOT.x) ** 2 - (u / FOOT.y) ** 2)) - .007]; };
  for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), t = c.getTangent(i / n), l = Math.hypot(t.x, t.y) || 1; for (let j = 0; j < 4; j++) { const k = (j / 3 * 2 - 1) * p.z; pos.push(...at(p.x - t.y / l * k, p.y + t.x / l * k)); if (i < n && j < 3) { const q = i * 4 + j; idx.push(q, q + 1, q + 4, q + 1, q + 5, q + 4); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const o = mesh(g, m); o.castShadow = false; return o;
}
function kicks(kind, shoe) {
  const p = [];
  if (kind === "boot") { const fur = kmat("fur", 0xf3e6d2, 1), sole = kmat("tread", 0xd9c3a0, .9); p.push(ball(1, shoe, 0, -.44, .07, .2, .14, .3), ball(1, sole, 0, -.545, .07, .205, .058, .31), mesh(new THREE.CylinderGeometry(.205, .19, .32, 24), shoe, 0, -.3, 0)); const cuff = mesh(new THREE.TorusGeometry(.185, .055, 10, 24), fur, 0, -.135, 0); cuff.rotation.x = Math.PI / 2; p.push(cuff); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.push(ball(.058, fur, Math.cos(a) * .2, -.13 + (i % 2) * .02, Math.sin(a) * .2)); } p.push(mesh(new THREE.BoxGeometry(.018, .26, .02), sole, 0, -.3, -.198)); return p; }
  p.push(ball(1, shoe, 0, FOOT.cy, FOOT.cz, FOOT.x, FOOT.y, FOOT.z), ball(1, kmat("sole", 0xffffff, .7), 0, -.54, FOOT.cz, FOOT.x * 1.06, .06, FOOT.z * 1.05)); for (const i of [0, 1, 2]) p.push(mesh(new THREE.BoxGeometry(.13, .018, .03), kmat("lace", kind === "n" ? 0xffffff : 0x1a1a1c, .8), 0, -.28 - i * .024, .15 + i * .055));
  if (kind === "n") { const m = kmat("n", 0x17294d, .7); for (const s of [1, -1]) { const w = .085, x = -.01; p.push(stripe([[x + w * s, -.062, .021], [x + w * s, .082, .021]], s, m), stripe([[x + w * s, .075, .024], [x - w * s, -.055, .024]], s, m), stripe([[x - w * s, -.062, .021], [x - w * s, .082, .021]], s, m)); } p.push(stripe([[-.055, -.05, .016], [-.055, .07, .016]], 0, m), stripe([[-.055, .065, .018], [.055, -.045, .018]], 0, m), stripe([[.055, -.05, .016], [.055, .07, .016]], 0, m)); }
  else { const m = kmat("swoosh", 0x111113, .6); for (const s of [1, -1]) p.push(stripe([[.15, .058, .003], [.125, .005, .024], [.075, -.035, .034], [0, -.018, .024], [-.09, .03, .013], [-.19, .088, .002]], s, m)); p.push(stripe([[.08, .05, .002], [.06, .01, .014], [.03, -.01, .02], [-.02, .008, .013], [-.095, .06, .002]], 0, m)); }
  return p;
}
// join the still parts of each joint that share a material, so a phone draws dozens of pieces instead of hundreds
function bake(g) {
  g.children.filter((c) => c.isGroup).forEach(bake); const by = new Map();
  g.children.filter((c) => c.isMesh && !c.material.map && !c.material.transparent).forEach((m) => { by.has(m.material) || by.set(m.material, []); by.get(m.material).push(m); });
  by.forEach((ms, m) => { if (ms.length < 2) return; const gs = ms.map((o) => { o.updateMatrix(); const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrix); Object.keys(q.attributes).forEach((k) => { if (k !== "position" && k !== "normal") q.deleteAttribute(k); }); g.remove(o); return q; }); const o = new THREE.Mesh(mergeGeometries(gs), m); o.castShadow = o.receiveShadow = true; g.add(o); });
}
// a lock of hair (or a strap): a tube along points whose thickness changes, flattened to lie against the body
function lock(pts, w0, w1, m, flat = .5, bulge = 0) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), n = 34, k = 12, pos = [], idx = [];
  for (let i = 0; i <= n; i++) { const t = i / n, p = c.getPoint(t), tan = c.getTangent(t), out = V(p.x, 0, p.z).normalize(), side = V().crossVectors(tan, out).normalize(), nn = V().crossVectors(side, tan).normalize(); const w = (THREE.MathUtils.lerp(w0, w1, t) + bulge * Math.sin(t * Math.PI)) * (t > .86 ? Math.sqrt(Math.max(.02, 1 - ((t - .86) / .14) ** 2)) : 1);
    for (let j = 0; j < k; j++) { const a = j / k * Math.PI * 2; const q = p.clone().addScaledVector(side, Math.cos(a) * w).addScaledVector(nn, Math.sin(a) * w * flat); pos.push(q.x, q.y, q.z); if (i < n) { const A = i * k + j, B = i * k + (j + 1) % k; idx.push(A, B, A + k, B, B + k, A + k); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const o = mesh(g, m); m.side = THREE.DoubleSide; return o;
}
// scalp: a shell over the head whose front edge follows hairline(angle from the front)
function scalp(m, thick, line) {
  const g = new THREE.SphereGeometry(1, 128, 96), p = g.attributes.position; const keep = [];
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.abs(Math.atan2(x, z)), low = line(a); const yy = Math.max(y, low), s = y < low ? .97 : 1 + thick * Math.min(1, (y - low) * 9 + .3); const r = Math.sqrt(Math.max(0, 1 - yy * yy)) / Math.max(1e-4, Math.hypot(x, z)); p.setXYZ(i, x * r * s * HR.x, yy * s * HR.y, z * r * s * HR.z); keep.push(y >= low - .16); }
  const ix = g.index.array, out = []; for (let i = 0; i < ix.length; i += 3) if (keep[ix[i]] && keep[ix[i + 1]] && keep[ix[i + 2]]) out.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(out); g.computeVertexNormals(); m.side = THREE.DoubleSide; return mesh(g, m);
}
// the face is drawn on a canvas and wrapped onto the front of the head
function face(draw) {
  const S = 1024, c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d"); x.translate(S / 2, S / 2); x.scale(S / 1.24, -S / 1.24); x.lineCap = x.lineJoin = "round"; draw(x);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const g = new THREE.PlaneGeometry(1.24, 1.24, 48, 48), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), q = 1 - (X / HR.x) ** 2 - (Y / HR.y) ** 2; if (q > .02) p.setZ(i, HR.z * Math.sqrt(q) + .006); else { const k = .985 / Math.hypot(X / HR.x, Y / HR.y); p.setXYZ(i, X * k, Y * k, HR.z * .17); } }
  g.computeVertexNormals(); const o = mesh(g, new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -1 })); o.castShadow = false; return o;
}
const ell = (x, cx, cy, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); x.fill(); };
const line = (x, w, col, f) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); f(x); x.stroke(); };
function features(x, o) {
  for (const s of [-1, 1]) {
    if (o.blush) { x.save(); x.translate(s * .34, -.12); x.scale(1, .7); const g = x.createRadialGradient(0, 0, 0, 0, 0, .14); g.addColorStop(0, o.blush); g.addColorStop(1, o.blush.replace(/[\d.]+\)$/, "0)")); x.fillStyle = g; x.fillRect(-.14, -.14, .28, .28); x.restore(); }
    const ex = s * .215, eh = o.eyeH || .1; ell(x, ex, .05, .083, eh, "#fffaf2"); x.save(); x.beginPath(); x.ellipse(ex, .05, .083, eh, 0, 0, 7); x.clip(); ell(x, ex - s * .008, .046, .067, .082, o.iris); ell(x, ex - s * .008, .02, .05, .045, o.glow); ell(x, ex - s * .008, .05, .042, .053, "#1c1310"); ell(x, ex + .012, .082, .021, .024, "#fff"); ell(x, ex - .028, .02, .01, .011, "rgba(255,255,255,.85)"); ell(x, ex, .05 + eh * 1.02, .1, eh * .36, o.lid); x.restore();
    line(x, .023, o.lash, (c) => { c.moveTo(ex - .085, .072); c.quadraticCurveTo(ex, .05 + eh * 1.42, ex + .085, .072); }); if (o.lashes) line(x, .017, o.lash, (c) => { c.moveTo(s * .294, .088); c.quadraticCurveTo(s * .32, .1, s * .335, .128); });
    line(x, o.browW, o.brow, (c) => { c.moveTo(s * .115, .232); c.quadraticCurveTo(s * .22, .3 + (o.browUp || 0), s * .33, .222); });
  }
  const w = o.mouthW || .16, y = -.235; // a warm, closed smile
  line(x, .026, o.lip, (c) => { c.moveTo(-w, y); c.quadraticCurveTo(0, y - .15, w, y); }); for (const s of [-1, 1]) line(x, .02, o.lip, (c) => { c.moveTo(s * (w - .012), y + .022); c.quadraticCurveTo(s * (w + .012), y + .004, s * (w + .02), y - .02); });
  line(x, .016, o.crease, (c) => { c.moveTo(-.045, y - .125); c.quadraticCurveTo(0, y - .142, .045, y - .125); });
}
function glasses(col, r, op = 1) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: col, roughness: .35, transparent: op < 1, opacity: op }), lens = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .1, roughness: .05 });
  for (const s of [-1, 1]) { const z = onHead(.215, .05, .085); const t = mesh(new THREE.TorusGeometry(.168, r, 12, 40), m, s * .222, .045, z); t.rotation.y = s * .2; t.scale.y = .95; g.add(t); const l = new THREE.Mesh(new THREE.CircleGeometry(.165, 32), lens); l.position.copy(t.position); l.rotation.y = s * .2; g.add(l);
    const c = new THREE.CatmullRomCurve3([V(s * .385, .08, z - .03), V(s * .6, .08, .32), V(s * .69, .05, -.04)]); g.add(mesh(new THREE.TubeGeometry(c, 14, r * .9, 8), m)); }
  const b = new THREE.CatmullRomCurve3([V(-.065, .06, onHead(0, .05, .1)), V(0, .09, onHead(0, .05, .125)), V(.065, .06, onHead(0, .05, .1))]); g.add(mesh(new THREE.TubeGeometry(b, 10, r, 8), m)); return g;
}
const WHO = {
  bruce: { skin: 0x7a4a2e, top: 0x25406f, legs: 0x4a4f57, shoes: 0xaab0b5, kicks: "n", tall: 1.03, wide: 1.1, sleeve: 1 },
  olivia: { skin: 0xd9a27c, top: 0xf6f3ee, legs: 0xb59a84, shoes: 0xa86f3c, kicks: "boot", tall: .96, wide: .94, sleeve: .36 },
  caleb: { skin: 0xf0c4a8, top: 0x8a5a34, legs: 0x3a4a63, shoes: 0xf7f6f2, kicks: "swoosh", tall: 1.06, wide: 1.02, sleeve: .82 },
  ashleigh: { skin: 0xf3cbb2, top: 0x7c2233, legs: 0x39404d, shoes: 0x5a3a2c, tall: .98, wide: .94, sleeve: 1 }
};
export const STAFF = Object.keys(WHO);
WHO.f1 = { top: 0xd9a02b, legs: 0x2f3a52, shoes: 0xf2efe8, tall: .94, wide: .94, sleeve: 1 }; WHO.f2 = { top: 0xb13a34, legs: 0x3a3f47, shoes: 0xf2efe8, tall: 1.02, wide: 1.04, sleeve: .82 }; WHO.f3 = { top: 0x2f7f86, legs: 0x2f3a52, shoes: 0x6b4a33, tall: .96, wide: .94, sleeve: .36 }; WHO.f4 = { top: 0x58805a, legs: 0x57503f, shoes: 0xf2efe8, tall: 1.04, wide: 1.02, sleeve: 1 };
export const FRIENDS = ["f1", "f2", "f3", "f4"], TONES = [0x7a4a2e, 0x5e3b28, 0xf0c4a8, 0xd9a27c];
export function makeStaff(name, skinTone, hairTone) {
  const o = { ...WHO[name] }; if (o.skin === undefined) o.skin = skinTone; const root = new THREE.Group(), body = new THREE.Group(), skin = mat(o.skin, .7), top = mat(o.top, .95), legs = mat(o.legs, .95), shoe = mat(o.shoes, .8); root.add(body);
  // body
  const tp = [[0, 0], [.4, .01], [.45, .1], [.44, .4], [.47, .72], [.43, .95], [.27, 1.09], [.17, 1.14], [0, 1.15]].map((p) => new THREE.Vector2(p[0], p[1])); const torso = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(tp).getPoints(40), 40), top, 0, .92, 0); torso.scale.set(o.wide, 1, .74); body.add(torso);
  body.add(mesh(new THREE.CylinderGeometry(.155, .17, .3, 20), skin, 0, 2.06, 0));
  const limbs = {}; for (const s of [-1, 1]) {
    const L = new THREE.Group(); L.position.set(s * .2 * o.wide, 1.0, 0); const th = mesh(new THREE.CapsuleGeometry(.165, .3, 6, 16), legs, 0, -.2, 0); L.add(th); const kn = new THREE.Group(); kn.position.y = -.42; kn.add(mesh(new THREE.CapsuleGeometry(.145, .26, 6, 16), legs, 0, -.18, 0)); if (o.kicks) kicks(o.kicks, shoe).forEach((m) => kn.add(m)); else kn.add(ball(.2, shoe, 0, -.47, .08, .82, .56, 1.35)); L.add(kn); body.add(L);
    const A = new THREE.Group(); A.position.set(s * .47 * o.wide, 1.8, 0); const up = mesh(new THREE.CapsuleGeometry(.13, .26, 6, 16), o.sleeve > .4 ? top : skin, 0, -.17, 0); A.add(up); if (o.sleeve <= .4) A.add(mesh(new THREE.CapsuleGeometry(.165, .07, 6, 16), top, 0, -.03, 0)); const el = new THREE.Group(); el.position.y = -.38; const fa = mesh(new THREE.CapsuleGeometry(.112, .22, 6, 16), o.sleeve > .8 ? top : skin, 0, -.13, 0); el.add(fa); if (o.sleeve === .82) { fa.material = skin; el.add(mesh(new THREE.CylinderGeometry(.135, .13, .2, 18), top, 0, -.03, 0)); } el.add(ball(.125, o.sleeve > .8 ? (o.sleeve === .82 ? skin : top) : skin, 0, 0, 0)); el.add(ball(.125, skin, 0, -.36, 0, .9, 1.1, .75)); el.add(ball(.05, skin, -s * .09, -.33, .06)); A.add(el); A.rotation.z = s * .16; body.add(A); limbs[s] = { L, kn, A, el };
  }
  // head
  const H = new THREE.Group(); H.position.y = 2.75; H.scale.setScalar(.95); body.add(H); const hd = ball(1, skin, 0, 0, 0, HR.x, HR.y, HR.z); H.add(hd); H.add(ball(.075, skin, 0, -.06, HR.z + .035, 1.05, .85, .85)); for (const s of [-1, 1]) H.add(ball(.13, skin, s * (HR.x - .005), -.02, -.02, .55, 1, .8));
  const tubeOn = (pts, r, m) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), 30, r, 10), m);

  if (name === "bruce") {
    const hair = mat(0x17120f, 1), beard = "#19120e";
    H.add(face((x) => {
      x.fillStyle = beard; x.beginPath(); x.moveTo(-.62, .06); x.quadraticCurveTo(-.5, -.02, -.44, -.14); x.quadraticCurveTo(-.36, -.2, -.27, -.14); x.quadraticCurveTo(-.12, -.1, 0, -.155); x.quadraticCurveTo(.12, -.1, .27, -.14); x.quadraticCurveTo(.36, -.2, .44, -.14); x.quadraticCurveTo(.5, -.02, .62, .06); x.lineTo(.62, -.62); x.lineTo(-.62, -.62); x.closePath(); x.fill();
      ell(x, 0, -.3, .2, .092, "#7a4a2e"); features(x, { iris: "#4a2a18", glow: "#8a5230", lid: "#6b3f27", lash: "#120c09", brow: "#17100c", browW: .045, lip: "#4a211a", crease: "rgba(0,0,0,0)" });
    }));
    H.add(ball(1, hair, 0, -.5, .2, .4, .3, .36)); for (const s of [-1, 1]) H.add(ball(1, hair, s * .3, -.4, .2, .25, .26, .3)); // full beard under the chin
    H.add(scalp(hair, .05, (a) => a < .75 ? .6 : a < 1.35 ? .6 - (a - .75) * .85 : a < 1.75 ? -.02 : -.5));
    const tw = new THREE.CapsuleGeometry(.05, .085, 3, 7); for (let i = 0; i < 210; i++) { const y = 1 - (i + .5) / 210 * 1.45, a = i * 2.39996, r = Math.sqrt(Math.max(0, 1 - y * y)), fa = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); if (y < (fa < .8 ? .62 : fa < 1.5 ? .26 : -.42)) continue; const n = V(Math.sin(a) * r, y, Math.cos(a) * r), k = mesh(tw, hair, n.x * HR.x * 1.08, n.y * HR.y * 1.08, n.z * HR.z * 1.08); n.x += Math.sin(i * 7.3) * .45; n.z += Math.cos(i * 5.1) * .45; k.quaternion.setFromUnitVectors(V(0, 1, 0), n.normalize()); H.add(k); }
    // quarter-zip
    const stripe = (() => { const c = document.createElement("canvas"); c.width = 128; c.height = 8; const x = c.getContext("2d"); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? "#e9edf4" : "#3b5480"; x.fillRect(i * 8, 0, 8, 8); } const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.x = 2.4; t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: .9 }); })();
    const col = mesh(new THREE.CylinderGeometry(.27, .235, .24, 32, 1, true, .42, Math.PI * 2 - .84), stripe, 0, 2.07, 0); body.add(col); const co = mesh(new THREE.CylinderGeometry(.29, .255, .25, 32, 1, true, .5, Math.PI * 2 - 1), new THREE.MeshStandardMaterial({ color: o.top, side: THREE.DoubleSide, roughness: .95 }), 0, 2.05, -.012); body.add(co);
    body.add(tubeOn([[0, 1.99, .235], [0, 1.85, .315], [0, 1.68, .345], [0, 1.55, .345]], .02, mat(0x14233f))); body.add(mesh(new THREE.BoxGeometry(.055, .12, .03), mat(0xa65a34), 0, 1.76, .36)); body.add(mesh(new THREE.BoxGeometry(.09, .035, .01), mat(0xdfe6f0), .24, 1.6, .325));
  }
  if (name[0] === "f") { // friends met along the way
    const dark = new THREE.Color(o.skin).getHSL({}).l < .22, hair = mat(hairTone, .85), css = (c, k) => "#" + new THREE.Color(o.skin).multiplyScalar(k).getHexString(); H.add(face((x) => features(x, { blush: dark ? "" : "rgba(226,115,98,.5)", iris: "#4a2a18", glow: "#8a5230", lid: css(o.skin, .88), lash: "#17100c", lashes: name === "f1" || name === "f3", brow: "#" + hair.color.clone().multiplyScalar(.8).getHexString(), browW: .036, lip: dark ? "#4a211a" : "#a4564b", crease: "rgba(120,60,45,.35)" })));
    H.add(scalp(hair, .09, (a) => a < .7 ? .58 : a < 1.3 ? .58 - (a - .7) * .8 : a < 1.7 ? .06 : name === "f1" || name === "f3" ? -.5 : -.34)); if (name === "f1") for (const s of [-1, 1]) H.add(ball(.32, hair, s * .5, .62, -.18)); if (name === "f3") { H.add(ball(.17, hair, 0, .42, -.68)); H.add(lock([[0, .45, -.7], [0, .1, -.98], [0, -.4, -.95], [.04, -.8, -.78]], .16, .08, hair, .8, .05)); } if (name === "f4") for (let i = 0; i < 9; i++) { const u = i / 8 - .5; H.add(lock([[u * .9, .5, .5 - Math.abs(u) * .2], [u * .85, .7, .32], [u * .7, .78, 0]], .09, .06, hair, .6)); }
  }
  if (name === "caleb") {
    const hair = mat(0x6a4a30, .9); H.add(face((x) => features(x, { blush: "rgba(235,120,105,.6)", iris: "#48708c", glow: "#86b3c9", lid: "#e2ae92", lash: "#4a3222", brow: "#76553a", browW: .034, lip: "#a4564b", crease: "rgba(150,80,60,.5)" })));
    H.add(scalp(hair, .09, (a) => a < .7 ? .6 - a * .06 : a < 1.25 ? .56 - (a - .7) * .75 : a < 1.7 ? .08 : -.36));
    for (let i = 0; i < 11; i++) { const u = i / 10 - .5, e = 1 - (u * 1.7) ** 2; H.add(lock([[u * .92, .44 + .1 * e, .4 + .1 * e], [u * .9 + .04, .56 + .1 * e, .36 + .08 * e], [u * .78 + .1, .62 + .13 * e, .14], [u * .62 + .1, .62 + .13 * e, -.14]], .07, .05, hair, .55)); }
    body.add((() => { const t = mesh(new THREE.TorusGeometry(.19, .04, 12, 32), mat(0x7a4e2c), 0, 2.02, .005); t.rotation.x = Math.PI / 2 - .1; return t; })()); const hem = mesh(new THREE.TorusGeometry(.43, .035, 10, 40), mat(0x7a4e2c), 0, .97, 0); hem.rotation.x = Math.PI / 2; hem.scale.set(o.wide, .74, 1); body.add(hem);
  }
  if (name === "olivia") {
    const hair = mat(0x211713, .55); H.add(face((x) => features(x, { blush: "rgba(222,110,90,.6)", iris: "#59351d", glow: "#a0663a", lid: "#c78d68", lash: "#1c120e", lashes: 1, brow: "#2a1b14", browW: .032, lip: "#a84a45", crease: "rgba(150,80,55,.4)" })));
    H.add(scalp(hair, .07, (a) => a < .2 ? .7 : a < 1.1 ? .7 - (a - .2) * .66 : a < 1.5 ? .1 - (a - 1.1) * .9 : -.75));
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) H.add(lock([[-.1 + s * .05, .765, .17 - i * .1], [s * (.45 + i * .02), .58, .32 - i * .15], [s * .69, .1, .16 - i * .15], [s * .69, -.5, .12 - i * .15], [s * (.6 - i * .03), -1.02, .2 - i * .17], [s * (.53 - i * .04), -1.32 + i * .04, .24 - i * .19]], .09, .1, hair, .55, .035));
    for (let i = 0; i < 7; i++) { const u = i / 6 - .5; H.add(lock([[u * .5, .6, -.42], [u * 1.05, .1, -.63], [u * 1.1, -.6, -.52], [u * .98, -1.3, -.42]], .13, .12, hair, .5, .03)); }
    H.add(glasses(0x8b8088, .021, .82));
    // overalls over a white tee
    const ov = mat(o.legs, .95), op = [[0, -.02], [.43, 0], [.475, .1], [.465, .4], [.48, .56]].map((p) => new THREE.Vector2(...p)); const ob = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(op).getPoints(24), 40), ov, 0, .92, 0); ob.scale.set(o.wide * 1.02, 1, .765); body.add(ob); const bibG = new THREE.CylinderGeometry(.39, .482, .36, 30, 1, true, -.82, 1.64), bib = mesh(bibG, ov, 0, 1.64, 0); ov.side = THREE.DoubleSide; bib.scale.set(o.wide * 1.02, 1, .79); body.add(bib);
    for (const s of [-1, 1]) body.add(lock([[s * .24, 1.76, .3], [s * .25, 1.92, .235], [s * .245, 2.03, .05], [s * .22, 1.9, -.22], [s * .18, 1.5, -.36]], .05, .05, ov, .35));
    const gold = new THREE.MeshStandardMaterial({ color: 0xd9ab45, roughness: .3, metalness: .5 }); body.add(tubeOn([[-.17, 2.04, .08], [-.12, 1.93, .235], [0, 1.83, .325], [.12, 1.93, .235], [.17, 2.04, .08]], .011, gold)); const pd = mesh(new THREE.CylinderGeometry(.045, .045, .02, 20), gold, 0, 1.79, .35); pd.rotation.x = 1.4; body.add(pd);
  }
  if (name === "ashleigh") {
    const hair = mat(0x8a6440, .65), gold2 = mat(0xc08a4c, .65); H.add(face((x) => features(x, { blush: "rgba(238,125,115,.6)", iris: "#4d7c98", glow: "#8fc0d6", lid: "#e6b59b", lash: "#4b3527", lashes: 1, brow: "#8a6748", browW: .028, lip: "#b2504f", crease: "rgba(170,90,75,.4)" })));
    H.add(scalp(hair, .06, (a) => a < 1.05 ? .76 - a * .6 : a < 1.5 ? .13 - (a - 1.05) * .9 : -.7));
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = .2 - i * .14, w = (k) => Math.sin(k * 2.1 + i * 1.7) * .06; const pts = [[s * .01, .765, .2 - i * .1], [s * .42, .56, .36 - i * .15], [s * .66, .12, z], [s * (.69 + w(1)), -.38, z + .03 + w(2)], [s * (.6 + w(2)), -.78, z + .16 - i * .04], [s * (.68 + w(3)), -1.08, z + .14 - i * .05], [s * (.55 + w(4)), -1.4 + i * .03, z + .2 - i * .06]]; H.add(lock(pts.slice(0, 5), .08, .115, hair, .6, .02)); H.add(lock([pts[3], pts[4], pts[5], pts[6]].map((p) => [p[0] * 1.012, p[1], p[2] + .012]), .1, .07, gold2, .7, .045)); }
    for (let i = 0; i < 6; i++) { const u = i / 5 - .5; H.add(lock([[u * .5, .6, -.42], [u * 1.05, .1, -.63], [u * 1.14, -.6, -.52]], .14, .14, hair, .5)); H.add(lock([[u * 1.12, -.5, -.53], [u * 1.2, -.9, -.43], [u * .98, -1.38, -.47]], .14, .08, gold2, .6, .03)); }
    H.add(glasses(0x2f3a3c, .015));
    const v = new THREE.Shape(); v.moveTo(-.15, .2); v.lineTo(.15, .2); v.lineTo(0, -.12); const vg = new THREE.ShapeGeometry(v, 1), nk = mesh(vg, skin, 0, 1.86, .318); nk.rotation.x = -.42; body.add(nk); for (const s of [-1, 1]) body.add(lock([[s * .2, 2.05, .06], [s * .15, 2, .215], [s * .07, 1.86, .3], [0, 1.72, .352]], .045, .03, top, .5));
    const gold = new THREE.MeshStandardMaterial({ color: 0xd9ab45, roughness: .3, metalness: .5 }); body.add(tubeOn([[-.15, 2.04, .1], [-.08, 1.95, .27], [0, 1.88, .335], [.08, 1.95, .27], [.15, 2.04, .1]], .009, gold)); body.add(mesh(new THREE.BoxGeometry(.018, .085, .015), gold, 0, 1.835, .362)); body.add(mesh(new THREE.BoxGeometry(.055, .018, .015), gold, 0, 1.848, .362)); body.add(ball(.022, mat(0x3a1018), 0, 1.66, .365));
  }
  bake(body); root.scale.setScalar(o.tall); root.name = name;
  root.pose = (t, { run = 0, wave = 0 } = {}) => {
    const w = t * 11; body.position.y = run * Math.abs(Math.sin(w)) * .13 + (1 - run) * Math.sin(t * 2) * .012; body.rotation.x = run * .12; H.rotation.set(-run * .06, (1 - run) * Math.sin(t * .8) * .06, (1 - run) * Math.sin(t * 1.3) * .03);
    for (const s of [-1, 1]) { const l = limbs[s], p = Math.sin(w) * s; l.L.rotation.x = -run * p * .95; l.kn.rotation.x = run * (Math.max(0, -Math.cos(w) * s) * 1.25 + .15); l.A.rotation.x = run * p * .95; l.el.rotation.x = -run * 1.35 - (1 - run) * .15; l.A.rotation.z = s * .16; l.el.rotation.z = 0; if (s === 1 && wave) { l.A.rotation.z = THREE.MathUtils.lerp(.16, 2.1, wave); l.el.rotation.z = wave * (.35 + Math.sin(t * 9) * .3); } }
  }; root.pose(0); return root;
}
