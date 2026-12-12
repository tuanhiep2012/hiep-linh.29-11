/* Low-poly "tranh vẽ": ~5 đầu, đứng chân rộng, vai to, quần áo nhiều lớp.
   Mặt cắt thô (đỉnh xê dịch nhẹ), tô bóng theo 3 bậc (toon), texture 16×16 có viền gấu đậm + vệt kẻ ô pixel.
   Khung khớp giống faceted/lowpoly: { g, body, head, A[{up,lo}], Lg[{th,kn}], top }. */
import * as THREE from 'three';
import { RIM } from './lowpoly.js';

const cache = {};
const hex = (c) => new THREE.Color(c);
const sh = (c, d) => { const k = hex(c); k.offsetHSL(0, d < 0 ? .03 : -.02, d); return '#' + k.getHexString(); };
let GRAD;
function grad() {
  if (GRAD) return GRAD;
  GRAD = new THREE.DataTexture(new Uint8Array([70, 150, 255]), 3, 1, THREE.RedFormat);
  GRAD.magFilter = GRAD.minFilter = THREE.NearestFilter; GRAD.needsUpdate = true; return GRAD;
}
// texture: thân màu gốc, gấu dưới đậm, mép trên sáng, kẻ ô theo loại
function tex(color, kind) {
  const k = color + kind; if (cache['t' + k]) return cache['t' + k];
  const [kd, c2] = kind.split('|');
  const cv = document.createElement('canvas'); cv.width = cv.height = 16; const x = cv.getContext('2d');
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    let d = 0;
    // nếp vải vẽ sẵn: vệt chéo tối + mép sáng (như tranh)
    if (['cloth', 'plaid', 'denim', 'stripe', 'floral'].includes(kd) && j > 1 && j < 12) { const q = (i + j * 2) % 13; if (q === 0) d -= .08; else if (q === 1) d += .04; }
    if (kd === 'stripe' && j < 13 && (j >> 1) % 3 === 0) { x.fillStyle = c2; x.fillRect(i, j, 1, 1); continue; }
    if (kd === 'brocade' && j < 13) { const band = j % 6, zz = Math.abs(((i + (j >> 1)) % 6) - 3); if (band < 2) { x.fillStyle = c2; x.fillRect(i, j, 1, 1); continue; } if (band === 3 && zz === j % 3) { x.fillStyle = '#f0a020'; x.fillRect(i, j, 1, 1); continue; } }
    if (kd === 'floral' && j < 13) { const fi = i % 8, fj = j % 8, ox = (j >> 3) % 2 ? 4 : 0; if (((fi + ox) % 8 === 3 && fj === 3) || ((Math.abs((fi + ox) % 8 - 3) === 1 && fj === 3) || ((fi + ox) % 8 === 3 && Math.abs(fj - 3) === 1))) { x.fillStyle = (fi + ox) % 8 === 3 && fj === 3 ? '#f0e0a0' : c2; x.fillRect(i, j, 1, 1); continue; } }
    if (kind !== 'skin' && kind !== 'metal') { if (j >= 13) d = -.12; else if (j === 0) d += .06; }
    if (kind === 'plaid' && j < 13) d += (j % 6 < 2 ? -.07 : 0) + (i % 6 < 2 ? -.05 : 0) + ((j % 6 < 2) && (i % 6 < 2) ? .02 : 0);
    if (kind === 'cloth' && j >= 9 && j < 11) d += (i % 4 < 2) ? -.06 : .03;       // một dải ô gần gấu
    if (kind === 'denim') d += i % 4 === 0 ? -.05 : 0;
    if (kind === 'hair') d = (i + j * 3) % 7 === 0 ? .07 : (i % 5 === 0 ? -.06 : 0);
    if (kind === 'leather' && j < 3) d += .07;
    x.fillStyle = sh(color, d); x.fillRect(i, j, 1, 1);
  }
  const t = new THREE.CanvasTexture(cv); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (cache['t' + k] = t);
}
function mat(color, kind = 'cloth') {
  const k = color + kind; if (cache[k]) return cache[k];
  const m = new THREE.MeshToonMaterial({ map: tex(color, kind), gradientMap: grad() });
  m.onBeforeCompile = (s) => { s.uniforms.uRim = RIM; s.fragmentShader = 'uniform float uRim;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float fr = step(.62, 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0)); totalEmissiveRadiance += uRim * .55 * fr * vec3(1.0,.8,.55); }'); };
  return (cache[k] = m);
}
// mặt cắt thô: tách đỉnh, xê dịch nhẹ theo hạt giống, pháp tuyến theo mặt
let seed = 1;
function F(geo, j = .006) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, mp = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = p.getX(i).toFixed(3) + ',' + p.getY(i).toFixed(3) + ',' + p.getZ(i).toFixed(3);
    if (!mp.has(key)) { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; mp.set(key, [(r - .5) * j, ((r * 7) % 1 - .5) * j, ((r * 13) % 1 - .5) * j]); }
    const o = mp.get(key); p.setXYZ(i, p.getX(i) + o[0], p.getY(i) + o[1], p.getZ(i) + o[2]);
  }
  g.computeVertexNormals(); return g;
}
const cyl = (rt, rb, h, seg = 6, open = false, ts = 0, tl = Math.PI * 2) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open, ts, tl).rotateY(Math.PI / seg);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
function chunk(w, h, d, top = .85) {
  const g = new THREE.BoxGeometry(w, h, d, 1, 2, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = y > h * .2 ? top : y < -h * .3 ? .88 : 1.05; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * (y > h * .2 ? (top + 1) / 2 : 1)); }
  return g;
}
function add(geo, m, p, x = 0, y = 0, z = 0, j) { const o = new THREE.Mesh(F(geo, j), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; }
const dk = (c, k = .7) => '#' + hex(c).multiplyScalar(k).getHexString();

export function buildPaint(L) {
  seed = 7 + L.skin.length * 31 + L.top.charCodeAt(1);
  const g = new THREE.Group(), h = 1 + (L.h - 1) * 1.8, w = 1 + (L.w - 1) * 1.8;
  const acc = Object.fromEntries(L.acc.map((a) => { const [k, c] = a.split(':'); return [k, c || true]; }));
  const lay = Object.fromEntries((L.layer || []).map((a) => { const [k, c] = a.split(':'); return [k, c || true]; }));
  const belly = acc.belly ? 1 : 0, coatLong = L.topT === 'coat';
  const skin = mat(L.skin, 'skin'), hair = mat(L.hair, 'hair');
  const pat = L.pat ? L.pat.split(':') : [];   // stripe:#c · brocade:#c · floral:#c · print:#c · plaid
  const topM = mat(L.top, pat[0] === 'stripe' || pat[0] === 'brocade' || pat[0] === 'floral' ? pat[0] + '|' + pat[1] : (L.topT === 'shirt' || pat[0] === 'plaid') ? 'plaid' : 'cloth');
  const hairL = mat(sh(L.hair, L.hair === '#141218' ? .14 : .1), 'hair'), hairD = mat(sh(L.hair, -.08), 'hair');
  const jkM = L.jk ? mat(L.jk, hex(L.jk).getHSL({}).l < .15 ? 'leather' : 'cloth') : null;
  const pantsM = mat(L.pants, 'denim'), shoeM = mat(L.shoes, 'leather'), soleM = mat('#ece4d4', 'skin');
  const legLen = .74 * h, torH = .56 * (1 + (h - 1) * .6);
  const body = new THREE.Group(); body.position.y = legLen; g.add(body);
  const zs = .72 + belly * .22;
  // hông + thắt lưng có khoá
  add(cyl(.19 * w, .15 * w, .16, 6).scale(1, 1, zs), pantsM, body, 0, .04);
  const untucked = ['tee', 'tank', 'ao'].includes(L.topT) && !lay.tied;
  if (!untucked) { add(cyl(.2 * w + belly * .03, .195 * w + belly * .03, .055, 6).scale(1, 1, zs + .02), mat('#3a2618', 'leather'), body, 0, .12); add(box(.07, .05, .02), mat('#d8b04a', 'metal'), body, 0, .12, .205 * w * (zs + .02) * .9); }
  // túi quần chéo trước hông
  for (const s of [-1, 1]) add(box(.012, .09, .01).rotateZ(s * .5), mat(dk(L.pants, .55)), body, s * .12 * w, .03, .19 * w * zs * .92);
  // thân hình thoi: hông, eo thon -> ngực rộng nhất -> vai dốc vào cổ to
  const ty0 = (k) => .14 + torH * k;
  const prof = (o = 0) => [[.19 * w + belly * .03, .1], [.205 * w + belly * .06, ty0(.3)], [.265 * w + belly * .02, ty0(.68)], [.245 * w, ty0(.85)], [.17 * w, ty0(.97)], [.1, ty0(1) + .03], [0.001, ty0(1) + .035]]
    .map(([r, y]) => new THREE.Vector2(r ? r + o : 0, y));
  const lathe = (o, open = 0) => new THREE.LatheGeometry(prof(o), 6, open / 2, Math.PI * 2 - open).scale(1, 1, zs + o * 2);
  add(lathe(0), topM, body);
  if (belly) add(new THREE.IcosahedronGeometry(.17 * w, 0).scale(1.2, .9, 1), topM, body, 0, .14 + torH * .32, .08);
  add(cyl(.11, .13, .05, 6), topM, body, 0, .14 + torH + .02); // cổ áo
  if (['tee', 'tank'].includes(L.topT)) add(cyl(.118, .134, .025, 6), mat(L.trim || dk(L.top, .7)), body, 0, .14 + torH + .045); // viền cổ
  if (pat[0] === 'print') { // hình in trên ngực: khung + 2 mảng
    const pz = .265 * w * zs * .87 + .004, py = .14 + torH * .62;
    add(box(.14, .11, .006), mat(pat[1]), body, 0, py, pz, 0); add(box(.1, .03, .008), mat(L.top), body, 0, py + .015, pz + .002, 0); add(box(.03, .03, .008), mat(L.top), body, -.03, py - .03, pz + .002, 0);
  }
  const fzT = (k) => { const P = prof(); for (let i = 1; i < P.length; i++) if (P[i].y >= ty0(k)) { const a = P[i - 1], b = P[i], t = (ty0(k) - a.y) / (b.y - a.y); return (a.x + (b.x - a.x) * t) * zs * .87; } return .1; };
  const dkTop = mat(dk(L.top, .62));
  if (untucked) {
    // gấu áo thả ngoài, xoè nhẹ, viền đậm + nếp gấp hai bên eo
    add(cyl(.205 * w + belly * .06, .222 * w + belly * .06, .075, 6, true).scale(1, 1, zs + .04), topM, body, 0, .13).material = topM.clone();
    body.children[body.children.length - 1].material.side = THREE.DoubleSide;
    for (const s of [-1, 1]) for (const k of [0, 1]) add(box(.012, .08, .01).rotateZ(s * (.35 + k * .25)), dkTop, body, s * (.11 + k * .04) * w, .2 + k * .02, fzT(.18) + .006);
  }
  if (L.topT === 'shirt' || L.topT === 'coat' || L.topT === 'vest') {
    // nẹp áo + 3 cúc + 2 vạt cổ bẻ
    add(box(.03, torH * .9, .008), mat(sh(L.top, -.08)), body, 0, ty0(.48), fzT(.5) + .004);
    for (const k of [.3, .5, .7]) add(box(.018, .018, .01), mat(sh(L.top, .12)), body, 0, ty0(k), fzT(k) + .01, 0);
    for (const s of [-1, 1]) add(box(.07, .06, .015).rotateZ(s * .6), topM, body, s * .045, ty0(.98), .1 + .012).rotation.x = -.5;
  }
  if (L.topT === 'tank') for (const s of [-1, 1]) add(box(.05, torH * .3, .02), topM, body, s * .1 * w, ty0(.9), 0);
  // lớp ngoài: áo khoác / áo vest hở trước, có ve áo; áo dài vạt xuống đùi
  if (jkM) {
    const tl = Math.PI * 2 - 1.0;
    const j = add(lathe(.018, 1.0), jkM, body);
    j.material = j.material.clone(); j.material.side = THREE.DoubleSide;
    for (const s of [-1, 1]) add(box(.07, torH * .45, .025).rotateZ(s * .35), jkM, body, s * .085, .14 + torH * .74, .27 * w * (zs + .03) * .86).rotation.x = -.15;
    for (const s of [-1, 1]) { add(box(.09, .07, .012), mat(dk(L.jk, .7)), body, s * .14 * w, ty0(.22), fzT(.22) + .03); add(box(.1, .018, .016), jkM, body, s * .14 * w, ty0(.29), fzT(.29) + .032); }
    if (L.hoodJk) { add(new THREE.SphereGeometry(.17, 6, 3, 0, Math.PI * 2, 0, 1.7).scale(1.1, .6, .85), jkM, body, 0, ty0(1) + .03, -.15); add(cyl(.15, .17, .06, 6, true), jkM, body, 0, ty0(1) + .01).material.side = THREE.DoubleSide; }
    if (coatLong) for (const s2 of [-1, 1]) add(box(.08, .1, .025).rotateZ(s2 * .25), jkM, body, s2 * .08, ty0(1) + .03, -.02 + .06).rotation.x = .15; // cổ áo dựng
    if (coatLong) { const c = add(cyl(.22 * w + belly * .05, .27 * w, .36, 6, true, .5, tl).scale(1, 1, zs + .05), jkM, body, 0, -.06); c.material = j.material; }
  }
  if (lay.tied) {
    // áo buộc ngang hông, 2 tay áo thắt nút phía trước
    const tm = mat(lay.tied, 'plaid');
    const r = add(cyl(.225 * w, .25 * w, .12, 6, true).scale(1, 1, zs + .06), tm, body, 0, .02); r.material = tm.clone(); r.material.side = THREE.DoubleSide;
    for (const s of [-1, 1]) add(box(.07, .2, .05).rotateZ(s * .5), tm, body, s * .05, -.02, .2 * w * (zs + .06));
    add(box(.09, .07, .07), tm, body, 0, .07, .2 * w * (zs + .06) + .01);
    add(box(.22 * w, .26, .04), tm, body, .02, -.06, -.2 * w * (zs + .06)).rotation.z = .08; // vạt áo sau
  }
  const fz = .27 * w * zs * .88, ty = (k) => .14 + torH * k;
  if (lay.vestover) { const v = add(cyl(.29 * w, .23 * w + belly * .05, torH * .8, 6, true, .35, Math.PI * 2 - .7).scale(1, 1, zs + .06), mat(lay.vestover), body, 0, ty(.55)); v.material = v.material.clone(); v.material.side = THREE.DoubleSide; add(cyl(.295 * w, .295 * w, .04, 6, true, .35, Math.PI * 2 - .7).scale(1, 1, zs + .07), mat('#d8d8d0', 'metal'), body, 0, ty(.45)); }
  if (lay.hood) add(new THREE.SphereGeometry(.16, 6, 3, 0, Math.PI * 2, 0, 1.6).scale(1.1, .55, .8), mat(lay.hood), body, 0, ty(1) + .02, -.16);
  if (lay.sash) { add(cyl(.215 * w, .215 * w, .08, 6).scale(1, 1, zs + .03), mat(lay.sash, 'plaid'), body, 0, .12); add(box(.06, .18, .02), mat(lay.sash, 'plaid'), body, .1 * w, 0, .2 * w * zs); }
  if (lay.pouch) add(box(.12, .12, .07), mat(lay.pouch, 'leather'), body, .2 * w, .03, .07);
  if (lay.backpack) { add(chunk(.3 * w, .36, .14, .9), mat(lay.backpack), body, 0, ty(.5), -.27 * w * zs - .04); for (const sx of [-1, 1]) add(box(.04, torH * .9, .02), mat(dk(lay.backpack, .7)), body, sx * .12 * w, ty(.55), fz + .005); }
  if (lay.sling) { add(box(.03, torH * 1.25, .015).rotateZ(-.62), mat(dk(lay.sling, .7), 'leather'), body, 0, ty(.55), fz + .012); add(box(.22, .2, .06), mat(lay.sling), body, -.22 * w, .02, .06); }
  if (lay.shoulder) add(box(.13, .03, .36).rotateZ(.25), mat(lay.shoulder, 'plaid'), body, .17 * w, ty(1) - .01, 0);
  if (lay.pocketsq) add(box(.05, .035, .01).rotateZ(.2), mat(lay.pocketsq), body, .12 * w, ty(.78), fz + .022);
  if (lay.pen) add(box(.012, .07, .012), mat('#2a3a6a', 'metal'), body, .12 * w, ty(.76), fz + .015);
  if (acc.badge) add(box(.05, .06, .01), mat('#d8b04a', 'metal'), body, -.11 * w, ty(.74), fz + .016);
  // dây đeo chéo (máy ảnh / túi)
  if (acc.cam || acc.bag) {
    add(box(.035, torH * 1.25, .015).rotateZ(.62), mat('#2a2018', 'leather'), body, 0, .14 + torH * .55, fz + .015);
    if (acc.cam) { add(box(.15, .1, .08), mat('#2a2a2a', 'leather'), body, .1, .14 + torH * .25, fz + .02); add(cyl(.035, .035, .05, 6).rotateX(Math.PI / 2), mat('#9aa0a8', 'metal'), body, .1, .14 + torH * .25, fz + .08); }
    if (acc.bag) add(box(.2, .16, .07), mat(acc.bag), body, -.2 * w, .05, .08);
  }
  if (acc.tie) add(box(.055, torH * .5, .02), mat(acc.tie, 'leather'), body, 0, .14 + torH * .63, .27 * w * zs * .86 + .01).rotation.x = -.1;
  if (acc.scarf) { const c = mat(acc.scarf, 'stripe|' + dk(acc.scarf, .6)); add(cyl(.145, .175, .07, 6), c, body, 0, .14 + torH + .0); add(cyl(.13, .16, .06, 6), c, body, 0, .14 + torH + .055).rotation.y = .4; add(box(.075, .22, .03), c, body, .07, .14 + torH * .78, .2).rotation.z = .15; add(box(.07, .16, .03), c, body, .02, .14 + torH * .82, .21).rotation.z = -.2; }
  if (acc.towel) { const c = mat(acc.towel); add(cyl(.14, .17, .06, 6), c, body, 0, .14 + torH + .01); for (const s2 of [-1, 1]) add(box(.08, .2, .03), c, body, s2 * .1, .14 + torH * .8, .2); }
  if (acc.chain) add(new THREE.TorusGeometry(.09, .01, 3, 8).rotateX(Math.PI / 2 - .5), mat('#e8d070', 'metal'), body, 0, .14 + torH * .9, .06);
  if (acc.apron) add(box(.3 * w, .4, .02), mat(acc.apron), body, 0, -.05, .2 * w * zs);

  // đầu: khối vát, hàm vuông, mắt xếch
  const headH = .36;
  const head = new THREE.Group(); head.position.y = .14 + torH + .03; body.add(head);
  if (L.kid) head.scale.setScalar(1.25);
  if (L.old) head.rotation.x = -.2;
  add(cyl(.085, .1, .12, 6), skin, head, 0, .0);
  // đầu: rộng nhất ở gò má, thu gọn dần về cằm (cằm hẹp, hơi nhô trước)
  const hg = new THREE.BoxGeometry(.3, headH, .3, 1, 4, 1), hp = hg.attributes.position;
  const ROW = { 2: [.86, .9, 0], 1: [1, 1, 0], 0: [1, 1, 0], '-1': [.8, .94, .008], '-2': [.48, .74, .022] };
  for (let i = 0; i < hp.count; i++) { const [kx, kz, dz] = ROW[Math.round(hp.getY(i) / (headH / 4))]; hp.setX(i, hp.getX(i) * kx); hp.setZ(i, hp.getZ(i) * kz + dz); }
  add(hg, skin, head, 0, .06 + headH / 2);
  add(box(.05, .08, .06), skin, head, 0, .06 + headH * .42, .155).rotation.x = .3;
  const ey = .06 + headH * .53;
  for (const s of [-1, 1]) {
    add(box(.06, .028, .02).rotateZ(s * -.18), mat('#1a1414', 'skin'), head, s * .068, ey, .148, 0);
    add(box(.075, .02, .025).rotateZ(s * -.3), hair, head, s * .068, ey + .045, .15, 0);
    add(box(.03, .07, .05), skin, head, s * .155, .06 + headH * .45, 0);
  }
  add(box(.06, .014, .02), mat('#6a2a24', 'skin'), head, 0, .06 + headH * .22, .145, 0);
  // tóc: mũ tóc 6 cạnh trùm đầu + nhiều lọn dẹt xếp 2–3 lớp, xen lọn sáng / tối
  const hs = L.hs, ht = .06 + headH, HC = new THREE.Vector3(0, ht - .07, -.01), UP = new THREE.Vector3(0, 1, 0);
  const HM = [hair, hairL, hair, hairD];
  const blunt = (rad, len) => { const g = new THREE.CylinderGeometry(rad * .38, rad, len, 4, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i)) < .001) { p.setX(i, p.getX(i) * 1.12); p.setZ(i, p.getZ(i) * 1.12); } return g.scale(1, 1, .55); };
  // lọn tại góc (θ quanh đầu, 0 = trước; φ từ đỉnh xuống), chĩa theo pháp tuyến + kéo xuống (g) + ra sau (b)
  const tuft = (th, ph, len, rad, g = .3, b = .2, k = 0, R = .2) => {
    if ((acc.cap || acc.helmet || acc.nonla) && ph < 1.2) return new THREE.Object3D();   // đội mũ: bỏ lọn đỉnh
    const d = new THREE.Vector3(Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th));
    const ax = d.clone().add(new THREE.Vector3(0, -g, -b)).normalize();
    const m = new THREE.Mesh(F(blunt(rad, len).translate(0, len / 2, 0)), HM[k % 4]);
    m.quaternion.setFromUnitVectors(UP, ax); m.rotateY(th);
    m.position.copy(HC).addScaledVector(d, R * .78); m.castShadow = true; head.add(m); return m;
  };
  const fringe = (xs, y, len, tilt = 0) => xs.forEach((x, n) => { const m = new THREE.Mesh(F(blunt(.055, len * (n % 2 ? .8 : 1)).rotateX(Math.PI).translate(0, -len / 2, 0)), HM[n % 4]); m.position.set(x, acc.band ? ht - .085 : y + .03, .158); m.rotation.set(.3, 0, -x * 1.6 + tilt); m.scale.y = acc.band ? .5 : .85; head.add(m); });
  if (hs !== 'bald') {
    const thin = hs === 'buzz';
    // mũ tóc tròn: nửa cầu 10 múi, vát nhẹ, dừng trên lông mày ở phía trước
    add(new THREE.SphereGeometry(thin ? .195 : .215, 10, 5, 0, Math.PI * 2, 0, thin ? 1.4 : 1.45).scale(1, thin ? .9 : .95, .88), hair, head, 0, ht - (thin ? .09 : .1), -.012);
    add(new THREE.SphereGeometry(thin ? .195 : .215, 10, 6, Math.PI * 1.05, Math.PI * .9, 0, thin ? 1.8 : 1.95).scale(1, thin ? .9 : .95, .88), hair, head, 0, ht - (thin ? .09 : .1), -.012); // nửa sau trùm thấp xuống gáy, hai bên
    if (thin) add(box(.28, .2, .05), hair, head, 0, ht - .1, -.15);
    else {
      for (let n = 0; n < 9; n++) tuft(Math.PI - 1.7 + n * .425, 1.5, .13, .06, 1.6, .15, n, .205);   // hàng gáy trên
      for (let n = 0; n < 7; n++) tuft(Math.PI - 1.3 + n * .43, 1.75, .11, .055, 2.2, .1, n + 1, .19); // hàng gáy dưới, rủ thẳng
    }
    if (!thin) for (const s of [-1, 1]) { add(box(.03, .11, .16), hair, head, s * .158, ht - .08, -.04); add(blunt(.03, .07).rotateX(Math.PI), hairD, head, s * .17, ht - .18, .02); } // tóc mai nhọn
  }
  if (hs === 'spiky') {
    for (let n = 0; n < 7; n++) tuft(-1.5 + n * .5, .5 + (n % 2) * .12, .14, .07, .2, 1.2, n);           // lớp đỉnh: dựng, ngả sau
    for (let n = 0; n < 8; n++) tuft(-2.5 + n * .72, .85, .12, .065, .5, .5, n + 1);      // lớp giữa: ôm đầu, xoè nhẹ
    for (let n = 0; n < 5; n++) tuft(2.55 + n * .3, 1.25, .14, .05, .8, .3, n + 2);       // lớp gáy: chĩa xuống sau
    fringe([-.12, -.06, 0, .06, .12], ht - .08, .13);
  }
  if (hs === 'short') { for (let n = 0; n < 10; n++) tuft(-2.8 + n * .62, .7 + (n % 2) * .3, .12, .05, .6, .5, n); fringe([-.1, -.03, .04, .11], ht - .07, .08, .15); }
  if (hs === 'side') { for (let n = 0; n < 8; n++) tuft(-1.2 + n * .55, .6 + (n % 2) * .2, .17, .055, .2, .1, n).rotateZ(-.4); add(box(.3, .1, .2).rotateZ(.22), hairL, head, -.03, ht + .03, .06); fringe([-.13, -.08, -.03, .03], ht - .07, .15, .45); }
  if (hs === 'long') { for (let n = 0; n < 9; n++) { const a = Math.PI - 1.4 + n * .35, m = new THREE.Mesh(F(blunt(.07, .42).rotateX(Math.PI)), HM[n % 4]); m.position.set(Math.sin(a) * .16, ht - .3, Math.cos(a) * .15 - .02); m.rotation.y = a; m.rotation.x = -.08; head.add(m); } for (const s of [-1, 1]) { add(box(.05, .36, .12), hair, head, s * .175, ht - .26, .02); add(blunt(.05, .14).rotateX(Math.PI), hairD, head, s * .175, ht - .5, .02); } for (let n = 0; n < 8; n++) tuft(-2.6 + n * .7, .8, .14, .05, .5, .3, n); fringe([-.11, -.05, .02, .09], ht - .08, .13, .2); }
  if (hs === 'pony') { for (let n = 0; n < 3; n++) { const m = new THREE.Mesh(F(blunt(.06 - n * .008, .34).rotateX(Math.PI)), HM[n]); m.position.set(-.03 + n * .03, ht - .2, -.25 - n * .01); m.rotation.set(.55, 0, (n - 1) * .2); head.add(m); } add(new THREE.IcosahedronGeometry(.045, 0), mat('#e8401c'), head, 0, ht - .03, -.21); for (let n = 0; n < 8; n++) tuft(-2.2 + n * .63, .7, .12, .05, .7, .6, n); for (const s of [-1, 1]) { const m = new THREE.Mesh(F(blunt(.04, .2).rotateX(Math.PI)), hairL); m.position.set(s * .14, ht - .17, .13); m.rotation.z = s * -.15; head.add(m); } fringe([-.07, 0, .07], ht - .07, .11, .1); }
  if (hs === 'bun') { add(new THREE.IcosahedronGeometry(.085, 0), hair, head, 0, ht + .1, -.1); for (let n = 0; n < 4; n++) { const m = new THREE.Mesh(F(new THREE.TorusGeometry(.07, .018, 3, 6, 3)), HM[n]); m.position.set(0, ht + .1, -.1); m.rotation.set(n * .8, n, 0); head.add(m); } for (let n = 0; n < 8; n++) tuft(-2.6 + n * .7, .9, .1, .045, .8, .8, n); for (const s of [-1, 1]) { const m = new THREE.Mesh(F(blunt(.035, .16).rotateX(Math.PI)), hairL); m.position.set(s * .13, ht - .15, .14); head.add(m); } }
  if (hs === 'curly') for (let r2 = 0; r2 < 2; r2++) for (let n = 0; n < 10; n++) { const a = n / 10 * 6.28 + r2 * .3, rr = r2 ? .1 : .16; add(new THREE.IcosahedronGeometry(.065 - r2 * .005, 0), HM[(n + r2) % 4], head, Math.cos(a) * rr, ht + .0 + r2 * .07, Math.sin(a) * rr - .01); }
  if (hs === 'buzz') for (let n = 0; n < 6; n++) tuft(-2.6 + n * 1.05, .5, .05, .05, .5, .5, n);
  if (hs === 'bald') { for (const s of [-1, 1]) add(box(.04, .12, .22), hair, head, s * .16, ht - .17, -.04); add(box(.3, .1, .04), hair, head, 0, ht - .2, -.16); }
  const hr = hs === 'bald' ? .175 : hs === 'buzz' ? .2 : .222;  // bán kính để mũ/băng trùm lên tóc
  if (acc.band) { add(cyl(hr - .012, hr - .012, .05, 10).scale(1, 1, .89), mat(acc.band), head, 0, ht - .06, -.012); for (const r of [.5, .9]) add(box(.04, .16, .015).rotateZ(r), mat(acc.band), head, .06 + r * .05, ht - .13, -hr - .01); }
  if (acc.cap) { add(new THREE.SphereGeometry(hr + .01, 10, 4, 0, Math.PI * 2, 0, 1.5).scale(1, .8, .92), mat(acc.cap), head, 0, ht - .06, -.01); add(box(.28, .025, .18), mat(acc.cap), head, 0, ht - .05, hr + .05).rotation.x = -.1; }
  if (acc.helmet) { add(new THREE.SphereGeometry(hr + .03, 7, 3, 0, Math.PI * 2, 0, 1.45).scale(1, .9, 1.06), mat(acc.helmet, 'leather'), head, 0, ht - .1, 0); add(box(.3, .02, .08), mat(acc.helmet, 'leather'), head, 0, ht - .1, hr + .02); }
  if (acc.goggles) { add(cyl(hr - .005, hr - .005, .04, 10).scale(1, 1, .9), mat('#2a2018', 'leather'), head, 0, ht - .02, -.01); for (const s of [-1, 1]) add(cyl(.045, .045, .04, 6).rotateX(Math.PI / 2), mat('#e8a040', 'metal'), head, s * .07, ht - .01, hr); }
  if (acc.nonla) add(new THREE.ConeGeometry(.38, .2, 8), mat('#d8c48a', 'leather'), head, 0, ht + .02, 0);
  if (acc.glasses) for (const s of [-1, 1]) add(new THREE.TorusGeometry(.035, .008, 3, 6), mat('#1a1a1a', 'metal'), head, s * .068, ey, .16, 0);
  if (acc.mustache) add(box(.11, .025, .03), mat(dk(L.hair, .6), 'hair'), head, 0, .06 + headH * .3, .155);
  if (acc.beard) add(chunk(.24, .11, .1, .8), mat(dk(L.hair, .8), 'hair'), head, 0, .1, .12);
  if (acc.scar) add(box(.01, .07, .01), mat('#a0504a', 'skin'), head, .09, ey + .03, .16, 0).rotation.z = .3;

  // tay: bắp tay to, ống tay xắn, nắm tay lớn
  const shY = .14 + torH * .8, shX = .245 * w + .035;
  const sleeveM = L.topT === 'tank' ? skin : (jkM && L.topT !== 'vest') ? jkM : topM;
  const longS = ['shirt', 'jacket', 'coat'].includes(L.topT) || !!jkM && L.topT !== 'vest';
  const r = .08 * (1 + (w - 1) * .7);
  const limb = (pts, seg = 6) => new THREE.LatheGeometry(pts.map(([a, y]) => new THREE.Vector2(a, y)), seg);
  const handM = lay.gloves ? mat(lay.gloves, 'leather') : skin;
  const A = [-1, 1].map((s) => {
    const up = new THREE.Group(); up.position.set(s * shX, shY, 0); body.add(up);
    // vai tròn liền thân (cơ delta) thay quả cầu nhọn
    add(new THREE.SphereGeometry(r * 1.32, 6, 4).scale(1.05, .9, 1), sleeveM, up, -s * .012, .0);
    // bắp tay: phình giữa, thon về khuỷu
    add(limb([[0.001, -.27], [r * .86, -.27], [r * 1.08, -.17], [r * 1.12, -.08], [r * 1.0, 0], [0.001, .02]]), L.topT === 'tank' ? skin : (longS ? sleeveM : skin), up);
    if (!longS && L.topT !== 'tank') { // tay áo ngắn xoè + viền gấu
      const sl = add(new THREE.CylinderGeometry(r * 1.28, r * 1.42, .13, 6, 1, true), sleeveM, up, 0, -.075); sl.material = sl.material.clone(); sl.material.side = THREE.DoubleSide;
      add(cyl(r * 1.43, r * 1.43, .025, 6, true), mat(dk(L.top, .7)), up, 0, -.14).material.side = THREE.DoubleSide;
    }
    const lo = new THREE.Group(); lo.position.y = -.26; up.add(lo);
    add(new THREE.SphereGeometry(r * .9, 6, 3), longS ? sleeveM : skin, lo); // khuỷu
    // cẳng tay to dần về cổ tay
    add(limb([[0.001, -.21], [r * .9, -.21], [r * 1.0, -.12], [r * .92, -.03], [r * .84, 0], [0.001, .01]]), longS ? sleeveM : skin, lo);
    if (longS) { for (const k of [0, 1]) add(box(.012, .05, .01).rotateZ(.6 - k * 1.2), mat(dk(jkM ? L.jk : L.top, .6)), lo, s * .02, .02 - k * .03, -r * .95, 0); }  // nếp khuỷu
    if (lay.patch && s > 0 && longS) add(box(r * 1.3, .07, .012), mat(lay.patch), lo, 0, -.02, -r * .97);
    if (longS) add(cyl(r * 1.04, r * 1.04, .045, 6), mat(dk(jkM ? L.jk : L.top, .75)), lo, 0, -.19);
    if (acc.wrist) add(cyl(r * .98, r * .98, .04, 6), mat(acc.wrist), lo, 0, -.19);
    if (acc.watch && s < 0) { add(cyl(r * .98, r * .98, .035, 6), mat('#5a4028', 'leather'), lo, 0, -.19); add(box(.04, .04, .02), mat('#c9a23a', 'metal'), lo, 0, -.19, r * .95); }
    // nắm đấm: khối tay + hàng đốt ngón + ngón cái
    add(chunk(.115, .12, .11, .85), handM, lo, 0, -.27);
    add(box(.035, .1, .1).translate(0, 0, 0), handM, lo, s * .055, -.3, 0);            // mặt ngón gập (phía ngoài)
    for (const k of [-1, 0, 1]) add(box(.012, .09, .01), mat(dk(lay.gloves || L.skin, .78)), lo, s * .073, -.3, k * .028, 0); // khe ngón
    add(chunk(.04, .07, .045, .8), handM, lo, -s * .01, -.26, .06).rotation.x = .4;    // ngón cái
    return { up, lo };
  });
  // chân: ống quần rộng, xoè gấu, cổ chân bó, giày to đế sáng; đứng dạng chân
  const lr = .1 * (1 + (w - 1) * .6);
  const Lg = [-1, 1].map((s) => {
    const th = new THREE.Group(); th.position.set(s * .1 * w, .03, 0); body.add(th);
    const tw = new THREE.Group(); tw.rotation.z = s * .07; th.add(tw);
    add(cyl(lr * 1.2, lr * .95, legLen * .5, 5), pantsM, tw, 0, -legLen * .25);
    if (!L.shorts) add(box(.01, legLen * .48, .012), mat(sh(L.pants, .1)), tw, s * lr * 1.02, -legLen * .25, 0, 0); // đường chỉ bên
    if (!L.shorts && !L.skirt) { for (const k of [0, 1]) add(box(.05, .01, .01).rotateZ(s * (.3 - k * .6)), mat(dk(L.pants, .6)), tw, 0, -legLen * (.46 - k * .03), lr * .93, 0); // nếp gối
      if (lay.patch && s < 0) { add(box(lr * 1.3, .08, .012).rotateZ(.15), mat(lay.patch), tw, 0, -legLen * .47, lr * .95); for (const k of [-1, 1]) add(box(.006, .08, .014), mat('#f2ede0'), tw, k * lr * .62, -legLen * .47, lr * .96, 0); } }
    const kn = new THREE.Group(); kn.position.y = -legLen * .5; tw.add(kn);
    if (L.shorts) { add(cyl(lr * 1.2, lr * 1.25, legLen * .16, 5), pantsM, tw, 0, -legLen * .42); add(cyl(lr * .75, lr * .65, legLen * .44, 5), skin, kn, 0, -legLen * .22); }
    else if (lay.rolled) { add(cyl(lr * 1.0, lr * 1.1, legLen * .2, 5), pantsM, kn, 0, -legLen * .1); add(cyl(lr * 1.18, lr * 1.18, legLen * .08, 5), mat(sh(L.pants, .12)), kn, 0, -legLen * .22); add(cyl(lr * 1.14, lr * 1.16, legLen * .05, 5), mat(sh(L.pants, .04)), kn, 0, -legLen * .16).rotation.y = .3; add(cyl(lr * .7, lr * .65, legLen * .26, 5), skin, kn, 0, -legLen * .36); }
    else { add(cyl(lr * .95, lr * .9, legLen * .36, 5), pantsM, kn, 0, -legLen * .18); add(cyl(lr * .7, lr * .7, legLen * .1, 5), mat(dk(L.pants, .7)), kn, 0, -legLen * .41); }
    if (lay.kneepad) add(box(lr * 2.1, .09, .05), mat(lay.kneepad, 'leather'), kn, 0, -.02, lr * .9);
    if (lay.boots) add(cyl(lr * 1.05, lr * 1.1, legLen * .3, 6), mat(lay.boots, 'leather'), kn, 0, -legLen * .36);
    if (lay.flip) { add(box(.13, .02, .24).translate(0, 0, .05), mat(L.shoes, 'leather'), kn, 0, -legLen * .5 + .01); add(chunk(.11, .05, .2, .8).translate(0, 0, .05), skin, kn, 0, -legLen * .5 + .04); add(box(.1, .012, .02), mat(L.shoes, 'leather'), kn, 0, -legLen * .5 + .06, .07); }
    else {
      add(chunk(.15, .09, .25, .72).translate(0, .01, .05), shoeM, kn, 0, -legLen * .5 + .045); add(box(.155, .025, .255).translate(0, 0, .05), soleM, kn, 0, -legLen * .5 + .0125);
      add(box(.12, .03, .07), soleM, kn, 0, -legLen * .5 + .035, .145);                                  // mũi giày
      for (const k of [0, 1, 2]) add(box(.07, .012, .014), mat(sh(L.shoes, hex(L.shoes).getHSL({}).l > .5 ? -.25 : .35)), kn, 0, -legLen * .5 + .088 - k * .006, .06 + k * .035, 0).rotation.x = -.5; // dây giày
    }
    return { th, kn };
  });
  if (L.skirt) add(cyl(.2 * w, .3 * w, .38, 7), mat(L.skirt === true ? L.pants : L.skirt), body, 0, -.1);
  return { g, body, head, A, Lg, lean: L.old ? .24 : 0, top: legLen + .14 + torH + .5 * (L.kid ? 1.25 : 1) };
}
