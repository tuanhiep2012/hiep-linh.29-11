/* Low-poly góc cạnh (mặt phẳng, khối to, đầu lớn) – 2 biến thể:
   tex=false: màu trơn, đổ bóng phẳng từng mặt (kiểu tượng đất sét).
   tex=true : phủ texture pixel 16×16 (vải ca rô, bò, tóc sợi, da có má hồng), lọc Nearest – kiểu "low-poly pixel".
   Cùng tham số look với voxel / low-poly mềm, cùng khung khớp (body, head, A[up,lo], Lg[th,kn]). */
import * as THREE from 'three';
import { RIM } from './lowpoly.js';

const cache = {};
const hex = (c) => new THREE.Color(c);
function pixTex(color, kind) {
  const k = color + kind; if (cache['t' + k]) return cache['t' + k];
  const cv = document.createElement('canvas'); cv.width = cv.height = 16; const x = cv.getContext('2d');
  const base = hex(color), hsl = {}; base.getHSL(hsl);
  const sh = (d) => { const c = base.clone(); c.offsetHSL(0, 0, d); return '#' + c.getHexString(); };
  let seed = color.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7);
  const rnd = () => ((seed = (seed * 1103515245 + 12345) | 0) >>> 16 & 255) / 255;
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    let d = (rnd() - .5) * .05;
    if (kind === 'cloth') d += ((i >> 2) + (j >> 2)) % 2 ? .035 : -.02;           // ca rô mờ
    if (kind === 'denim') d += i % 3 === 0 ? -.05 : (j % 4 === 0 ? .03 : 0);       // sợi dọc
    if (kind === 'hair') d += (i + (j >> 1)) % 4 === 0 ? .08 : (i % 4 === 2 ? -.06 : 0); // lọn tóc
    if (kind === 'leather') d += j < 3 ? .08 : (i + j) % 7 === 0 ? .06 : 0;         // ánh bóng
    if (kind === 'skin') d *= .4;
    x.fillStyle = sh(d); x.fillRect(i, j, 1, 1);
  }
  const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  return (cache['t' + k] = t);
}
function mat(color, kind, tex) {
  const k = color + kind + tex; if (cache[k]) return cache[k];
  const m = new THREE.MeshStandardMaterial({ color: tex ? 0xffffff : hex(color), map: tex ? pixTex(color, kind) : null, flatShading: true, roughness: kind === 'leather' ? .4 : kind === 'metal' ? .3 : .9, metalness: kind === 'metal' ? .8 : 0 });
  m.onBeforeCompile = (s) => { s.uniforms.uRim = RIM; s.fragmentShader = 'uniform float uRim;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0); totalEmissiveRadiance += uRim * fr * vec3(1.0,.86,.66); }'); };
  return (cache[k] = m);
}
const dk = (c, k = .75) => '#' + hex(c).multiplyScalar(k).getHexString();
function add(geo, m, p, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; }
const cyl = (rt, rb, h, seg = 6) => new THREE.CylinderGeometry(rt, rb, h, seg).rotateY(Math.PI / seg);
// khối hộp có vát (8 đỉnh xê dịch) – dùng cho đầu, bàn tay, giày
function chunk(w, h, d, taper = .85, seed = 0) {
  const g = new THREE.BoxGeometry(w, h, d, 1, 2, 1).toNonIndexed(), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); const k = y > h * .2 ? taper : y < -h * .3 ? .9 : 1.04; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * (y > h * .2 ? (taper + 1) / 2 : 1)); }
  g.computeVertexNormals(); return g;
}

// heads: tỉ lệ cao/đầu – 3 (chibi), 4 (vừa), 5.5 (cân đối). Cao/thấp, gầy/to theo hồ sơ được phóng đại ×1.8 cho dễ phân biệt.
const RATIO = { 3: { hs: 1.6, leg: .36, tor: .42, arm: .8 }, 4: { hs: 1.35, leg: .5, tor: .5, arm: 1 }, 5.5: { hs: 1.02, leg: .8, tor: .6, arm: 1.3 } };
export function buildFacet(L, tex = false, heads = 4) {
  const R = RATIO[heads] || RATIO[4];
  const g = new THREE.Group(), h = 1 + (L.h - 1) * 1.8, w = 1 + (L.w - 1) * 1.8;
  const acc = Object.fromEntries(L.acc.map((a) => { const [k, c] = a.split(':'); return [k, c || true]; }));
  const belly = acc.belly ? 1 : 0;
  const M = (c, k = 'cloth') => mat(c, k, tex);
  const skin = M(L.skin, 'skin'), hair = M(L.hair, 'hair');
  const darkJk = L.jk && hex(L.jk).getHSL({}).l < .15;
  const topM = M(L.top), jkM = L.jk ? M(L.jk, darkJk ? 'leather' : 'cloth') : topM, pantsM = M(L.pants, 'denim'), shoeM = M(L.shoes, 'leather');
  // tỉ lệ theo R (số đầu)
  const legLen = R.leg * h, torH = R.tor * (1 + (h - 1) * .6);
  const body = new THREE.Group(); body.position.y = legLen; g.add(body);
  add(cyl(.17 * w, .15 * w, .14).scale(1, 1, .72 + belly * .15), pantsM, body, 0, .04);
  add(cyl(.175 * w, .175 * w, .05).scale(1, 1, .74 + belly * .15), M('#2a2018', 'leather'), body, 0, .11);
  const torso = add(cyl(.22 * w, .17 * w + belly * .04, torH, 6).scale(1, 1, .7 + belly * .2), topM, body, 0, .11 + torH / 2);
  if (belly) add(new THREE.IcosahedronGeometry(.15 * w, 0).scale(1.2, .9, 1), topM, body, 0, .11 + torH * .35, .07);
  if (['jacket', 'coat', 'vest'].includes(L.topT)) {
    const jg = new THREE.CylinderGeometry(.232 * w, .182 * w + belly * .04, torH * 1.01, 6, 1, true, .55, Math.PI * 2 - 1.1).scale(1, 1, .74 + belly * .2);
    const j = add(jg, jkM, body, 0, .11 + torH / 2); j.material = j.material.clone(); j.material.side = THREE.DoubleSide;
  }
  if (L.topT === 'tank') for (const s of [-1, 1]) add(new THREE.IcosahedronGeometry(.07, 0), skin, body, s * .17 * w, .11 + torH * .88, 0);
  if (acc.tie) { const fz = .22 * w * (.7 + belly * .2) * .87 + .012; add(new THREE.BoxGeometry(.05, .2, .02), M(acc.tie, 'leather'), body, 0, .11 + torH * .66, fz).rotation.x = -.12; }
  if (acc.cam) { const fz = .2 * w * .7 + .03; add(new THREE.BoxGeometry(.14, .09, .07), M('#2a2a2a', 'leather'), body, 0, .11 + torH * .5, fz); add(cyl(.035, .035, .05, 8).rotateX(Math.PI / 2), mat('#9a9a9a', 'metal', false), body, 0, .11 + torH * .5, fz + .05); }
  if (acc.scarf) add(cyl(.15, .17, .07, 6), M(acc.scarf), body, 0, .11 + torH, 0);
  if (acc.chain) add(new THREE.TorusGeometry(.08, .008, 3, 8).rotateX(Math.PI / 2 - .5), mat('#e8d070', 'metal', false), body, 0, .11 + torH * .9, .05);
  // đầu to
  const headH = .42;
  const head = new THREE.Group(); head.position.y = .11 + torH + .02; head.scale.setScalar(R.hs); body.add(head);
  add(cyl(.06, .07, .08, 6), skin, head, 0, .02);
  const hg = add(chunk(.34, headH, .34, .9), skin, head, 0, .06 + headH / 2);
  add(chunk(.24, .12, .3, .9).translate(0, 0, .02), skin, head, 0, .1, .01); // hàm
  add(new THREE.BoxGeometry(.06, .1, .06).translate(0, 0, 0), skin, head, 0, .06 + headH * .42, .18).rotation.x = .25; // mũi
  add(new THREE.BoxGeometry(.24, .04, .05), skin, head, 0, .06 + headH * .62, .165); // gờ mày
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(.055, .05, .02), mat('#1a1212', 'skin', false), head, s * .075, .06 + headH * .52, .17);
    add(new THREE.BoxGeometry(.018, .018, .01), mat('#ffffff', 'skin', false), head, s * .075 + .012, .06 + headH * .54, .181);
    add(new THREE.BoxGeometry(.07, .018, .02), hair, head, s * .075, .06 + headH * .65, .18).rotation.z = s * -.15;
    add(new THREE.BoxGeometry(.03, .07, .05), skin, head, s * .175, .06 + headH * .45, 0); // tai
  }
  add(new THREE.BoxGeometry(.07, .015, .02), mat('#7a2a28', 'skin', false), head, 0, .06 + headH * .22, .165);
  // tóc khối
  const hs = L.hs, ht = .06 + headH;
  if (hs !== 'bald') add(new THREE.SphereGeometry(.215, 6, 3, 0, Math.PI * 2, 0, hs === 'buzz' ? 1.0 : 1.25).scale(1, .9, 1.02), hair, head, 0, ht - .14, -.01);
  if (hs !== 'bald' && hs !== 'buzz') add(new THREE.BoxGeometry(.36, .26, .1), hair, head, 0, ht - .16, -.15); // gáy
  if (hs === 'spiky') for (const [x, z, rx, rz] of [[-.11, .06, .5, .5], [0, .08, .6, 0], [.11, .05, .5, -.5], [-.07, -.08, -.4, .4], [.07, -.08, -.4, -.4], [0, -.03, -.1, 0]]) add(new THREE.ConeGeometry(.07, .16, 4), hair, head, x, ht + .02, z).rotation.set(rx, 0, rz);
  if (hs === 'side') add(new THREE.BoxGeometry(.24, .07, .2).rotateZ(.25), hair, head, -.06, ht - .03, .08);
  if (hs === 'short') add(new THREE.BoxGeometry(.3, .06, .1), hair, head, 0, ht - .05, .14);
  if (hs === 'long') add(new THREE.BoxGeometry(.38, .42, .1), hair, head, 0, ht - .3, -.15);
  if (hs === 'pony') { add(new THREE.ConeGeometry(.06, .3, 5).rotateX(Math.PI), hair, head, 0, ht - .2, -.24).rotation.x = .5; add(new THREE.IcosahedronGeometry(.045, 0), M('#e8401c'), head, 0, ht - .06, -.2); }
  if (hs === 'bun') add(new THREE.IcosahedronGeometry(.08, 0), hair, head, 0, ht + .04, -.06);
  if (hs === 'curly') for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; add(new THREE.IcosahedronGeometry(.07, 0), hair, head, Math.cos(a) * .13, ht - .02, Math.sin(a) * .13); }
  if (hs === 'bald') for (const s of [-1, 1]) add(new THREE.BoxGeometry(.04, .12, .22), hair, head, s * .17, ht - .2, -.03);
  if (acc.band) { add(cyl(.205, .205, .05, 6).scale(1, 1, 1.02), M(acc.band), head, 0, ht - .1, 0); add(new THREE.BoxGeometry(.04, .12, .02).rotateZ(.5), M(acc.band), head, .08, ht - .16, -.2); }
  if (acc.cap) { add(new THREE.SphereGeometry(.22, 6, 3, 0, Math.PI * 2, 0, 1.3).scale(1, .85, 1.03), M(acc.cap), head, 0, ht - .11, 0); add(new THREE.BoxGeometry(.3, .025, .18), M(acc.cap), head, 0, ht - .1, .2); }
  if (acc.glasses) for (const s of [-1, 1]) add(new THREE.TorusGeometry(.04, .008, 3, 6).rotateZ(Math.PI / 6), mat('#1a1a1a', 'metal', false), head, s * .075, .06 + headH * .52, .18);
  if (acc.mustache) add(new THREE.BoxGeometry(.12, .025, .03), M(dk(L.hair, .6), 'hair'), head, 0, .06 + headH * .3, .175);
  if (acc.beard) add(chunk(.26, .12, .1, .8), M(dk(L.hair, .8), 'hair'), head, 0, .1, .14);
  if (acc.scar) add(new THREE.BoxGeometry(.01, .07, .01), mat('#a0504a', 'skin', false), head, .1, .06 + headH * .62, .182).rotation.z = .3;
  // tay
  const shY = .11 + torH * .86, shX = .22 * w + .045;
  const sleeveM = L.topT === 'tank' ? skin : ['jacket', 'coat'].includes(L.topT) ? jkM : topM;
  const longS = ['shirt', 'jacket', 'coat'].includes(L.topT);
  const arm = (s) => {
    const up = new THREE.Group(); up.position.set(s * shX, shY, 0); body.add(up);
    const r = .065 * (1 + (w - 1) * .7);
    add(new THREE.IcosahedronGeometry(r * 1.15, 0), sleeveM, up);
    const a1 = .2 * R.arm, a2 = .18 * R.arm;
    add(cyl(r, r * .9, a1, 5), L.topT === 'tank' ? skin : sleeveM, up, 0, -a1 / 2);
    const lo = new THREE.Group(); lo.position.y = -a1; up.add(lo);
    add(cyl(r * .9, r * .8, a2, 5), longS ? sleeveM : skin, lo, 0, -a2 / 2);
    if (acc.wrist) add(cyl(r * .95, r * .95, .035, 5), M(acc.wrist), lo, 0, -a2 + .01);
    if (acc.watch && s < 0) add(cyl(r * .95, r * .95, .03, 6), mat('#c9a23a', 'metal', false), lo, 0, -a2 + .01);
    add(chunk(.1, .11, .08, .8), skin, lo, 0, -a2 - .06);
    return { up, lo };
  };
  const A = [arm(-1), arm(1)];
  const leg = (s) => {
    const th = new THREE.Group(); th.position.set(s * .09 * w, .02, 0); body.add(th);
    const r = .085 * (1 + (w - 1) * .6);
    add(cyl(r, r * .9, legLen * .5, 5), pantsM, th, 0, -legLen * .25);
    const kn = new THREE.Group(); kn.position.y = -legLen * .5; th.add(kn);
    add(cyl(r * .9, r * .78, legLen * .44, 5), L.shorts ? skin : pantsM, kn, 0, -legLen * .22);
    if (L.shorts) add(cyl(r * 1.08, r * 1.0, legLen * .2, 5), pantsM, th, 0, -legLen * .38);
    add(chunk(.13, .09, .22, .75).translate(0, 0, .04), shoeM, kn, 0, -legLen * .5 + .02);
    return { th, kn };
  };
  const Lg = [leg(-1), leg(1)];
  if (L.skirt) add(cyl(.18 * w, .26 * w, .36, 7), pantsM, body, 0, -.1);
  return { g, body, head, A, Lg, top: legLen + .11 + torH + .5 * R.hs };
}
