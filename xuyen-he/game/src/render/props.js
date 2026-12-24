/* Mô hình vật dụng low-poly tranh vẽ – cùng bộ chất liệu (toon 3 bậc, texture vẽ tay) với nhân vật.
   Dựng theo mét, nhóm ngoài nhân S = 1,28 cho khớp tỉ lệ nhân vật. buildProp(id) -> { g, h } (h: chiều cao, đơn vị cảnh). */
import { KIT } from './painted.js';
const { THREE, mat, add, box, cyl, chunk, dk, sh } = KIT;
export const S = 1.28;
const PI = Math.PI;
const C = { kem: '#f2ede0', kaki: '#c9b57a', bac: '#9a9a9a', tocbac: '#e0dcd4', xamnau: '#5a5048', xamdam: '#3a3a40', than: '#2a2a2e', den: '#141218', nauden: '#2a1c14', nausam: '#3a2a1a', nauda: '#8a6a4a', do: '#c8141d', dosam: '#7a2420', camdo: '#e8501c', cam: '#f0a020', vang: '#c9a23a', la: '#2f9e4e', reu: '#6f8f5a', linh: '#3a4a2a', bien: '#2f74a8', xanhxam: '#4f6b8a', cham: '#1f2a4a', navy: '#2a3a5a', hong: '#e87a9a' };
const M = (c, k) => mat(c, k);
const metal = (c = C.tocbac) => mat(c, 'metal'), plain = (c) => mat(c, 'skin'), wood = (c = C.nauda) => mat(c, 'wood'), straw = (c = C.kaki) => mat(c, 'straw');
const G = (p, x = 0, y = 0, z = 0, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g); return g; };
const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
// thanh nối 2 điểm (ống khung, càng, cột nghiêng)
function rod(p, m, a, b, r = .02, seg = 5) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const o = add(cyl(r, r, L, seg), m, p, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, 0);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o;
}
// bánh xe: lốp + vành + đùm, trục theo X
function wheel(p, r, w, x, y, z, rim = C.bac, spokes = true) {
  const g = G(p, x, y, z);
  add(new THREE.TorusGeometry(r - w * .45, w * .55, 4, 12).rotateY(PI / 2), M(C.den, 'leather'), g, 0, 0, 0, .004);
  add(cyl(r * .62, r * .62, w * .5, 10).rotateZ(PI / 2), metal(rim), g, 0, 0, 0, 0);
  add(cyl(r * .2, r * .2, w * 1.1, 6).rotateZ(PI / 2), metal(C.xamdam), g, 0, 0, 0, 0);
  if (spokes) for (let i = 0; i < 4; i++) add(box(w * .3, r * 1.2, .012), metal(C.tocbac), g, 0, 0, 0, 0).rotation.x = i * PI / 4;
  return g;
}
function lights(p, y, zf, zb, hw = .06) { add(box(hw * 2.2, .07, .05), plain('#fff4c0'), p, 0, y, zf, 0); add(box(.1, .05, .04), plain(C.do), p, 0, y - .1, zb, 0); }

// ---------- xe máy dùng chung ----------
// o: { body, seat, trim, kind: 'so'|'cub'|'ga'|'moto'|'dien', r: bán kính bánh, len, rack, shield }
function bike(o) {
  const g = new THREE.Group(), r = o.r || .3, L = o.len || 1.25, zf = L / 2, zb = -L / 2, bm = M(o.body, 'leather'), seat = M(o.seat || C.den, 'leather'), tr = metal(o.trim || C.tocbac);
  wheel(g, r, o.kind === 'moto' ? .13 : .085, 0, r, zf, o.rim, o.kind !== 'ga');
  wheel(g, r, o.kind === 'moto' ? .16 : .085, 0, r, zb, o.rim, o.kind !== 'ga');
  // càng trước + tay lái
  const hy = r + (o.kind === 'moto' ? .78 : .74), hz = zf - .2;
  for (const s of [-1, 1]) rod(g, tr, [s * .06, r, zf], [s * .06, hy - .05, hz], .022);
  add(box(.64, .03, .03), metal(C.than), g, 0, hy, hz - .04, 0);
  for (const s of [-1, 1]) { add(cyl(.024, .024, .1, 5).rotateZ(PI / 2), M(C.den, 'leather'), g, s * .3, hy, hz - .04, 0); rod(g, metal(C.than), [s * .2, hy, hz - .04], [s * .26, hy + .2, hz - .02], .008); add(box(.07, .04, .015), metal(C.tocbac), g, s * .27, hy + .21, hz - .02, 0); }
  add(chunk(.2, .14, .14, .8), o.kind === 'moto' ? metal(C.den) : bm, g, 0, hy - .02, hz + .06); // mặt nạ đầu
  add(o.kind === 'moto' ? cyl(.08, .08, .05, 8).rotateX(PI / 2) : box(.12, .07, .04), plain('#fff4c0'), g, 0, hy - .06, hz + .14, 0);
  add(new THREE.CylinderGeometry(r + .04, r + .04, .12, 8, 1, true, -PI * .2, PI * .9).rotateZ(PI / 2), o.kind === 'moto' ? metal(C.den) : bm, g, 0, r, zf).material.side = THREE.DoubleSide; // chắn bùn trước
  const sy = r + (o.kind === 'moto' ? .48 : .46);
  if (o.kind === 'ga' || o.kind === 'dien') {
    add(box(.32, .07, L * .5), bm, g, 0, r + .12, 0);                         // sàn để chân
    add(chunk(.34, .5, .12, .7), bm, g, 0, r + .38, zf - .32).rotation.x = -.25;  // yếm
    add(chunk(.36, .32, L * .5, .85), bm, g, 0, sy - .1, zb + L * .28);        // thân sau
  } else {
    add(box(.1, .08, L * .7), metal(C.than), g, 0, r + .22, 0).rotation.x = .1;   // khung xương
    add(chunk(.26, .26, .3, .8), metal(C.xamdam), g, 0, r + .12, -.02);        // lốc máy
    add(cyl(.08, .08, .16, 6).rotateZ(PI / 2), metal(C.bac), g, 0, r + .12, .08, 0);
    if (o.kind !== 'moto') add(chunk(.3, .44, .1, .75), M(o.shield || o.body, 'leather'), g, 0, r + .36, zf - .36).rotation.x = -.3; // yếm
    add(chunk(.3, .24, L * .45, .85), bm, g, 0, sy - .1, zb + L * .26);        // thân sau dưới yên
  }
  if (o.kind === 'moto') { add(chunk(.3, .22, .42, .72), bm, g, 0, sy + .06, .14); add(box(.31, .03, .3), M(o.trim2 || C.dosam), g, 0, sy + .04, .14); add(chunk(.3, .3, .32, .85), metal(C.bac), g, 0, r + .16, -.02); for (const k of [0, 1, 2]) add(box(.32, .02, .26), metal(C.xamdam), g, 0, r + .1 + k * .07, -.02, 0); }
  add(chunk(.27, .11, o.kind === 'moto' ? .5 : .62, .85), seat, g, 0, sy + .04, o.kind === 'moto' ? -.24 : zb + L * .3);    // yên
  add(new THREE.CylinderGeometry(r + .04, r + .04, .14, 8, 1, true, PI * .1, PI * .9).rotateZ(PI / 2), bm, g, 0, r, zb).material.side = THREE.DoubleSide;
  rod(g, metal(C.bac), [.15, r + .08, .05], [.17, r + .2, zb - .02], .045, 6);   // ống xả
  add(box(.1, .05, .04), plain(C.do), g, 0, sy - .04, zb - .14, 0);              // đèn hậu
  if (o.rack) { add(box(.26, .02, .3), metal(C.than), g, 0, sy + .02, zb + .02); for (const s of [-1, 1]) rod(g, metal(C.than), [s * .12, sy, zb + .14], [s * .12, sy - .14, zb + .2], .012); }
  if (o.kind !== 'ga') for (const s of [-1, 1]) add(box(.08, .02, .14), metal(C.than), g, s * .17, r + .06, .1);  // gác chân
  return { g, sy, hy, hz, zb, zf, r };
}

const B = {
  wave() {
    const b = bike({ body: C.do, seat: C.den, shield: C.do, kind: 'so', rack: true });
    for (const k of [0, 1]) add(box(.27, .015, .02), M(C.camdo, 'leather'), b.g, 0, b.sy + .05, b.zb + .02 + k * .08, 0); // dây chun
    add(box(.06, .08, .01), plain(C.kem), b.g, .1, b.r + .4, b.zf - .3, 0).rotation.x = -.3;   // vết trầy yếm
    add(box(.23, .015, .3), plain(C.nausam), b.g, -.02, b.sy + .1, -.2, 0);   // yên sờn
    return b.g;
  },
  dream() { const b = bike({ body: C.dosam, seat: C.nauden, shield: C.dosam, kind: 'so', len: 1.3, rack: true }); add(box(.22, .12, .05), metal(C.tocbac), b.g, 0, b.hy - .04, b.hz + .15, 0); return b.g; },
  cub() {
    const b = bike({ body: C.xanhxam, seat: C.den, shield: C.kem, kind: 'cub', r: .29 });
    const bk = G(b.g, 0, b.hy - .12, b.hz + .26);    // giỏ sắt + sách
    for (const [x, z, w, d] of [[0, .12, .34, .02], [0, -.12, .34, .02], [-.16, 0, .02, .24], [.16, 0, .02, .24]]) add(box(w, .18, d), metal(C.than), bk, x, 0, z, 0);
    add(box(.2, .05, .15), plain(C.bien), bk, 0, .05, 0); add(box(.18, .04, .14), plain(C.kem), bk, .02, .09, 0);
    return b.g;
  },
  xeso() {
    const b = bike({ body: C.reu, seat: C.den, kind: 'so', rack: true });
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) add(box(.12, .03, .03), M('#a8703f', 'leather'), b.g, s * .04, b.r * .6 + i * .05, b.zb + (s > 0 ? 0 : 1.25), 0); // bùn đỏ bám
    for (let i = 0; i < 5; i++) add(cyl(.03, .03, .55, 5).rotateX(PI / 2), wood(C.nauda), b.g, -.1 + i * .05, b.sy + .1 + (i % 2) * .04, b.zb + .02, 0); // bó củi
    add(box(.3, .02, .02), M(C.do, 'leather'), b.g, 0, b.sy + .15, b.zb + .02, 0);
    return b.g;
  },
  moto() {
    const b = bike({ body: C.den, seat: C.den, kind: 'moto', r: .33, len: 1.45, trim: C.tocbac, trim2: C.dosam });
    const hm = G(b.g, .25, b.sy - .05, -.25); add(new THREE.SphereGeometry(.15, 8, 6), M(C.den, 'leather'), hm); add(box(.18, .06, .05), plain('#3a4a6a'), hm, 0, .0, .12);  // mũ fullface móc hông
    return b.g;
  },
  xega() {
    const b = bike({ body: C.kem, seat: C.nausam, kind: 'ga', r: .24, len: 1.25 });
    for (const s of [-1, 1]) add(cyl(.05, .05, .015, 8).rotateX(PI / 2), metal(C.tocbac), b.g, s * .27, b.hy + .22, b.hz - .02, 0);
    add(box(.04, .06, .02), metal(C.than), b.g, 0, b.r + .5, b.zf - .4, 0);  // móc treo
    return b.g;
  },
  xedapdien() {
    const g = new THREE.Group(), r = .24, fm = M(C.hong, 'leather');
    wheel(g, r, .06, 0, r, .52, C.tocbac); wheel(g, r, .06, 0, r, -.52, C.tocbac);
    rod(g, fm, [0, r, .5], [0, .9, .38], .03); rod(g, fm, [0, .9, .38], [0, r + .1, -.02], .04); rod(g, fm, [0, r + .1, -.02], [0, r, -.5], .03); rod(g, fm, [0, r + .1, -.02], [0, .72, -.2], .035);
    add(chunk(.3, .18, .36, .8), M(C.xamdam, 'leather'), g, 0, r + .1, -.25);  // pin
    add(chunk(.2, .08, .3, .85), M(C.den, 'leather'), g, 0, .78, -.2);         // yên
    add(chunk(.22, .07, .26, .85), M(C.hong, 'leather'), g, 0, .72, -.5);       // đệm yên sau
    add(box(.56, .03, .03), metal(C.than), g, 0, .98, .34, 0);
    add(chunk(.32, .2, .22, 1.1), plain(C.kem), g, 0, .82, .55);                // giỏ nhựa
    for (const z of [.45, .65]) add(box(.33, .02, .02), plain(C.hong), g, 0, .9, z, 0);
    return g;
  },
  bagac() {
    const g = new THREE.Group(), r = .3;
    const b = bike({ body: C.navy, seat: C.den, kind: 'so', len: 1.1 }); b.g.position.z = .9; g.add(b.g);
    for (const s of [-1, 1]) wheel(g, r, .09, s * .62, r, -.75, C.bac);
    add(box(1.4, .06, 1.5), wood(C.nauda), g, 0, r + .22, -.6);                     // sàn thùng
    for (const [x, z, w, d] of [[0, .15, 1.4, .05], [0, -1.35, 1.4, .05], [-.7, -.6, .05, 1.5], [.7, -.6, .05, 1.5]]) add(box(w, .36, d), M(C.la, 'wood'), g, x, r + .42, z);
    for (const x of [-.4, 0, .4]) add(box(.04, .36, .02), wood(C.nauda), g, x, r + .42, -1.38);
    rod(g, metal(C.than), [0, r + .2, .15], [0, r + .25, .6], .04);
    const cn = G(g, .45, r + .38, -1.1); add(box(.26, .32, .16), M(C.do, 'leather'), cn); add(box(.08, .06, .06), plain(C.vang), cn, .07, .19, 0);   // can xăng Ông Bảy
    add(box(.5, .3, .4), straw(C.kaki), g, -.35, r + .4, -.6);   // bao đồ
    return g;
  },
  thuyen() {
    const g = new THREE.Group(), L = 6, W = 1.9, H = .9;
    const prof = []; for (let i = 0; i <= 8; i++) { const t = i / 8, z = -L / 2 + t * L, w = W / 2 * Math.sin(Math.min(1, t * 1.15) * PI * .9 + .25); prof.push([z, Math.max(.12, w)]); }
    // thân thuyền: lofted từ các mặt cắt chữ U
    const v = [], sec = prof.map(([z, w]) => [[-w, H, z], [-w * .8, H * .35, z], [0, 0, z], [w * .8, H * .35, z], [w, H, z]].map(([x, y, zz]) => [x, y + (Math.abs(zz) > L * .3 ? (Math.abs(zz) - L * .3) * .35 : 0), zz]));
    for (let i = 0; i < sec.length - 1; i++) for (let k = 0; k < 4; k++) { const a = sec[i][k], b = sec[i + 1][k], c = sec[i + 1][k + 1], d = sec[i][k + 1]; v.push(...a, ...c, ...b, ...a, ...d, ...c, ...a, ...b, ...c, ...a, ...c, ...d); }
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); hg.setAttribute('uv', new THREE.Float32BufferAttribute(v.filter((_, i) => i % 3 !== 0).map((x) => x * .6), 2));
    add(hg, M(C.bien, 'wood'), g, 0, .1, 0, .02);
    for (let i = 0; i < sec.length - 1; i++) for (const k of [0, 4]) { const a = sec[i][k], c = sec[i + 1][k]; rod(g, M(C.do, 'wood'), [a[0] * 1.02, a[1] + .12, a[2]], [c[0] * 1.02, c[1] + .12, c[2]], .05, 4); }   // viền mạn đỏ
    for (let i = 0; i < sec.length - 1; i++) for (const k of [0, 4]) { const a = sec[i][k], c = sec[i + 1][k]; rod(g, M(C.kem, 'wood'), [a[0] * 1.03, a[1] - .15, a[2]], [c[0] * 1.03, c[1] - .15, c[2]], .025, 4); }   // chỉ trắng
    add(box(W * .85, .04, L * .7), wood(C.nauda), g, 0, H * .7, 0);     // boong
    for (const s of [-1, 1]) { const e = G(g, s * .32, H * .75 + .25, L / 2 - .35); add(box(.02, .16, .26), plain(C.kem), e, s * .005, 0, 0, 0); add(box(.024, .08, .1), plain(C.den), e, s * .007, 0, .03, 0); e.rotation.y = s * .45; }   // mắt thuyền
    add(chunk(1.0, .75, 1.0, .9), wood(C.kem), g, 0, H * .7 + .38, -1.4); add(box(1.15, .06, 1.15), M(C.dosam, 'wood'), g, 0, H * .7 + .78, -1.4);  // cabin
    add(box(.8, .2, .02), plain(C.cham), g, 0, H * .7 + .5, -.89, 0);
    rod(g, wood(C.nausam), [0, H * .7, .6], [0, H * .7 + 2.4, .6], .05); rod(g, wood(C.nausam), [0, H * .7 + 1.9, .6], [0, H * .7 + .6, -.3], .03);
    add(new THREE.IcosahedronGeometry(.45, 0).scale(1.3, .45, 1), straw(C.reu), g, .2, H * .7 + .15, 1.0);    // cuộn lưới
    for (const k of [0, 1, 2]) add(box(.12, .1, .1), plain(C.cam), g, -.1 + k * .17, H * .7 + .22, 1.25, 0);
    add(box(.04, .35, .5), plain(C.den), g, W / 2 - .05, H * .55, .3, 0).rotation.z = .1;   // vết vỡ mạn
    return g;
  },
  xetai() {
    const g = new THREE.Group(), r = .48;
    for (const z of [1.7, -1.1, -2.0]) for (const s of [-1, 1]) wheel(g, r, .28, s * 1.0, r, z, C.xamdam, false);
    add(box(2.2, .3, 5.6), metal(C.than), g, 0, r + .25, -.2);
    add(chunk(2.2, 1.55, 1.6, .92), M(C.cam, 'leather'), g, 0, r + 1.15, 1.75);
    add(box(1.9, .6, .04), plain('#3a4a6a'), g, 0, r + 1.5, 2.56, 0); for (const s of [-1, 1]) add(box(.04, .5, .9), plain('#3a4a6a'), g, s * 1.11, r + 1.5, 1.75, 0);
    add(box(2.0, .3, .05), metal(C.xamdam), g, 0, r + .58, 2.56, 0); for (const s of [-1, 1]) add(box(.28, .16, .04), plain('#fff4c0'), g, s * .78, r + .78, 2.57, 0);
    add(box(2.22, .12, 1.62), M(C.vang, 'leather'), g, 0, r + .7, 1.75);   // vạch vàng
    add(box(.5, .14, .04), plain(C.reu), g, 0, r + .45, 2.6, 0);            // biển số dính bùn
    add(box(2.3, .9, 3.6), M(C.linh, 'cloth'), g, 0, r + .9, -1.2);         // thùng phủ bạt
    add(cyl(1.15, 1.15, 3.6, 8, false, 0, PI).rotateX(PI / 2).rotateZ(PI / 2).scale(1, .4, 1), M(C.linh, 'cloth'), g, 0, r + 1.35, -1.2);
    for (const z of [-2.6, -1.8, -1, -.2]) add(box(2.34, .05, .05), M(C.nauden, 'leather'), g, 0, r + 1.1, z, 0);
    return g;
  },
  // ---------- vật trong trận ----------
  rom() {
    const g = new THREE.Group();
    add(new THREE.CylinderGeometry(1.05, 1.15, 1.0, 9, 2), straw(C.kaki), g, 0, .5, 0, .06);
    add(new THREE.ConeGeometry(1.1, 1.0, 9, 2), straw(C.vang), g, 0, 1.5, 0, .06);
    rod(g, wood(C.nauda), [0, 1.8, 0], [0, 2.3, 0], .04);
    for (let i = 0; i < 9; i++) { const a = i * .7; add(box(.4, .03, .06).rotateY(a), straw(C.vang), g, Math.cos(a) * 1.3, .02, Math.sin(a) * 1.3, 0); }
    return g;
  },
  sap() {
    const g = new THREE.Group();
    add(box(1.8, .08, 1.0), wood(C.nauda), g, 0, .75, 0);
    for (const x of [-.8, .8]) for (const z of [-.42, .42]) rod(g, wood(C.nausam), [x, 0, z], [x, .75, z], .035);
    for (const x of [-.85, .85]) { rod(g, metal(C.than), [x, .75, -.48], [x, 1.9, -.48], .02); rod(g, metal(C.than), [x, .75, .48], [x, 1.7, .6], .02); }
    const bt = add(box(2.0, .03, 1.3), M(C.camdo, 'stripe|' + C.kem), g, 0, 1.8, .06); bt.rotation.x = .16;
    for (const [x, c] of [[-.5, C.la], [0, C.cam], [.5, C.do]]) { add(cyl(.28, .22, .06, 8), straw(C.kaki), g, x, .82, 0); add(new THREE.IcosahedronGeometry(.16, 0).scale(1.3, .5, 1.3), plain(c), g, x, .88, 0); }
    return g;
  },
  luoi() {
    const g = new THREE.Group();
    for (const z of [-1.2, 1.2]) { rod(g, wood(C.kaki), [-.7, 0, z], [0, 1.9, z], .04); rod(g, wood(C.kaki), [.7, 0, z], [0, 1.9, z], .04); }
    rod(g, wood(C.kaki), [0, 1.9, -1.4], [0, 1.9, 1.4], .04);
    for (const s of [-1, 1]) { const n = add(box(.03, 1.75, 2.5), straw(C.reu), g, s * .4, 1.0, 0); n.rotation.z = s * .38; n.material = n.material.clone(); n.material.transparent = false; }
    for (let i = 0; i < 6; i++) add(box(.1, .1, .14), plain(C.cam), g, (i % 2 ? 1 : -1) * .72, .2, -1 + i * .4, 0);
    return g;
  },
  raotre() {
    const g = new THREE.Group();
    for (let i = 0; i < 9; i++) { const o = rod(g, M(C.reu, 'straw'), [-2 + i * .5, 0, 0], [-2 + i * .5 + (i > 6 ? .3 : 0), 1.3 + (i % 3) * .08, 0], .04, 6); }
    for (const y of [.45, 1.0]) rod(g, M(C.kaki, 'straw'), [-2.1, y, .05], [1.6, y - (y > .5 ? .05 : 0), .05], .03);
    for (let i = 0; i < 7; i++) add(box(.08, .08, .1), straw(C.nauda), g, -2 + i * .5, 1.0, .06, 0);
    return g;
  },
  bat() {
    const g = new THREE.Group();
    for (const x of [-1.3, 1.3]) for (const z of [-1.1, 1.1]) rod(g, metal(C.xamdam), [x, 0, z], [x, 2.1 + (z > 0 ? -.2 : 0), z], .03);
    const t = add(box(2.9, .03, 2.5), M(C.bien, 'cloth'), g, 0, 2.02, 0); t.rotation.x = .08;
    for (const s of [-1, 1]) add(box(2.9, .4, .03), M(C.bien, 'cloth'), g, 0, 1.75 + (s > 0 ? -.1 : .1), s * 1.24, 0);
    add(box(1.2, .5, .6), plain('#3a7ab0'), g, 0, .25, 0);   // thùng đá
    return g;
  },
  bothoc() {
    const g = new THREE.Group();
    for (const [x, z] of [[-.4, -.4], [.4, -.4], [-.4, .4], [.4, .4]]) add(box(.25, .15, .25), plain(C.camdo), g, x, .07, z);
    add(new THREE.CylinderGeometry(.75, .62, 1.6, 10, 3, true), straw(C.kaki), g, 0, .95, 0, .03).material.side = THREE.DoubleSide;
    add(new THREE.CylinderGeometry(.74, .74, .1, 10), straw(C.vang), g, 0, 1.6, 0);
    for (const y of [.5, 1.0, 1.5]) add(new THREE.TorusGeometry(.68 + y * .05, .025, 3, 10).rotateX(PI / 2), wood(C.nausam), g, 0, y, 0, 0);
    return g;
  },
  baoche() {
    const g = new THREE.Group();
    add(box(2.0, .15, 1.0), wood(C.nausam), g, 0, .15, 0); for (const x of [-.9, .9]) for (const z of [-.4, .4]) add(box(.1, .15, .1), wood(C.nausam), g, x, .04, z);
    const sack = (x, y, z, ry) => { const o = add(chunk(.9, .42, .55, .85), straw(C.kaki), g, x, y, z); o.rotation.y = ry; add(box(.15, .1, .15), straw(C.nauda), g, x + Math.sin(ry) * .4, y + .1, z, 0); return o; };
    sack(-.48, .45, 0, 0); sack(.48, .45, 0, .05); sack(-.45, .88, 0, -.04); sack(.5, .88, .02, .08); sack(.05, 1.3, .08, .35).rotation.z = .12;
    return g;
  },
  thungca() {
    const g = new THREE.Group();
    for (let k = 0; k < 3; k++) add(box(.9, .45, .6), plain(C.kem), g, k === 2 ? .08 : 0, .23 + k * .46, 0);
    const n = add(box(.92, .06, .62), plain(C.tocbac), g, .25, 1.42, .05); n.rotation.z = .25;
    for (let i = 0; i < 4; i++) add(new THREE.ConeGeometry(.06, .4, 4).rotateZ(PI / 2).scale(1, 1, .4), metal(C.tocbac), g, -.2 + i * .12, 1.42, -.1 + (i % 2) * .15, 0).rotation.y = i * .5;
    for (let i = 0; i < 5; i++) add(new THREE.IcosahedronGeometry(.06, 0), plain('#dfefff'), g, -.3 + i * .14, 1.41, .2, 0);
    return g;
  },
  giangiao() {
    const g = new THREE.Group(), tm = metal(C.bac);
    for (const x of [-1, 1]) for (const z of [-.5, .5]) rod(g, tm, [x, 0, z], [x, 3.6, z], .03);
    for (const y of [1.2, 2.4, 3.6]) { for (const z of [-.5, .5]) rod(g, tm, [-1, y, z], [1, y, z], .025); for (const x of [-1, 1]) rod(g, tm, [x, y, -.5], [x, y, .5], .025); add(box(2.1, .05, 1.0), wood(C.kaki), g, 0, y + .04, 0); }
    for (const y of [0, 1.2, 2.4]) rod(g, tm, [-1, y, .5], [1, y + 1.2, .5], .02);
    const n = add(box(2.1, 2.2, .02), plain(C.la), g, 0, 2.6, .56, 0); n.material = n.material.clone(); n.material.transparent = true; n.material.opacity = .55;
    return g;
  },
  xeday() {
    const g = new THREE.Group();
    for (const s of [-1, 1]) wheel(g, .22, .08, s * .45, .22, 0, C.xamdam, false);
    add(box(1.0, .05, 1.2), wood(C.nauda), g, 0, .45, -.25);
    for (const s of [-1, 1]) rod(g, metal(C.than), [s * .45, .45, -.8], [s * .5, 1.0, -1.2], .025);
    add(box(1.05, .04, .04), metal(C.than), g, 0, 1.0, -1.2, 0);
    add(box(.7, .45, .5), plain(C.kaki), g, -.1, .72, -.1); add(box(.5, .35, .45), plain('#b8945a'), g, .15, 1.12, -.15); add(chunk(.8, .3, .45, .85), straw(C.kem), g, 0, .65, -.55);
    return g;
  },
  thungrac() {
    const g = new THREE.Group();
    add(box(.7, 1.0, .75), M(C.la, 'leather'), g, 0, .58, 0);
    const n = add(box(.75, .07, .8), M(sh(C.la, -.08), 'leather'), g, 0, 1.12, -.12); n.rotation.x = -.35;
    for (const s of [-1, 1]) wheel(g, .08, .05, s * .3, .08, -.32, C.than, false);
    add(new THREE.IcosahedronGeometry(.2, 0), plain(C.den), g, .1, 1.12, .1);
    return g;
  },
  chuongga() {
    const g = new THREE.Group();
    add(box(1.2, .06, .9), straw(C.nauda), g, 0, .03, 0);
    for (let i = 0; i < 7; i++) { rod(g, straw(C.kaki), [-.6 + i * .2, 0, .45], [-.6 + i * .2, .8, .45], .02); rod(g, straw(C.kaki), [-.6 + i * .2, 0, -.45], [-.6 + i * .2, .8, -.45], .02); }
    for (const y of [.3, .6]) for (const z of [-.45, .45]) rod(g, straw(C.kaki), [-.62, y, z], [.62, y, z], .018);
    add(box(.04, .8, .9), straw(C.kaki), g, -.6, .4, 0); add(box(.04, .8, .9), straw(C.kaki), g, .6, .4, 0);
    add(cyl(.95, .95, 1.4, 4, false).rotateZ(PI / 2).scale(1, .35, .8), straw(C.vang), g, 0, .95, 0);
    const ga = G(g, .2, .1, .62); add(chunk(.22, .2, .28, .8), plain(C.kem), ga, 0, .12, 0); add(box(.08, .1, .08), plain(C.kem), ga, 0, .26, .12); add(box(.03, .05, .03), plain(C.do), ga, 0, .33, .12, 0); add(box(.03, .02, .05), plain(C.cam), ga, 0, .27, .18, 0);
    return g;
  },
  // ---------- đồ trong túi (thật cỡ, phóng to khi xem) ----------
  xoi() { const g = new THREE.Group(); add(chunk(.16, .07, .13, .8), M(C.la, 'cloth'), g, 0, .035, 0); add(box(.1, .02, .07), plain(C.vang), g, 0, .075, 0); add(box(.17, .008, .02), straw(C.kaki), g, 0, .07, 0, 0); return g; },
  banhchung() { const g = new THREE.Group(); add(box(.2, .06, .2), M(C.la, 'cloth'), g, 0, .03, 0); for (const r of [0, PI / 2]) add(box(.21, .065, .015).rotateY(r), straw(C.kaki), g, 0, .032, 0, 0); return g; },
  comlam() { const g = new THREE.Group(); add(cyl(.035, .035, .32, 7).rotateZ(PI / 2), M(C.reu, 'wood'), g, 0, .035, 0); add(cyl(.036, .036, .1, 7).rotateZ(PI / 2), plain(C.nausam), g, -.08, .035, 0); add(cyl(.03, .02, .04, 6).rotateZ(PI / 2), M(C.la, 'cloth'), g, .17, .035, 0); return g; },
  cakho() { const g = new THREE.Group(); rod(g, straw(C.kaki), [-.16, .2, 0], [.16, .2, 0], .006); for (const x of [-.1, 0, .1]) { add(new THREE.ConeGeometry(.04, .16, 4).rotateZ(PI).scale(1, 1, .3), M(C.vang, 'leather'), g, x, .11, 0); add(box(.05, .03, .01), M(C.nauda, 'leather'), g, x, .02, 0, 0); } return g; },
  banhcan() { const g = new THREE.Group(); add(box(.2, .03, .2), M('#a8703f', 'wood'), g, 0, .015, 0); for (const [x, z] of [[-.05, -.05], [.05, -.05], [-.05, .05], [.05, .05]]) add(cyl(.035, .04, .02, 7), plain(C.kem), g, x, .04, z); return g; },
  chao() { const g = new THREE.Group(); add(cyl(.14, .12, .15, 9), metal(C.tocbac), g, 0, .075, 0); add(cyl(.15, .15, .02, 9), metal(C.bac), g, 0, .16, 0); add(box(.03, .03, .03), metal(C.den), g, 0, .18, 0); for (const s of [-1, 1]) add(box(.05, .02, .02), metal(C.den), g, s * .16, .12, 0); add(box(.3, .02, .05), M(C.do, 'cloth'), g, 0, .175, 0, 0); return g; },
  canxang() { const g = new THREE.Group(); add(chunk(.16, .2, .09, .9), M(C.do, 'leather'), g, 0, .1, 0); add(box(.1, .03, .02), M(C.do, 'leather'), g, -.02, .225, 0, 0); add(cyl(.02, .02, .04, 6), plain(C.vang), g, .055, .22, 0); return g; },
  bugi() { const g = new THREE.Group(); add(cyl(.01, .01, .03, 6), metal(C.bac), g, 0, .015, 0); add(cyl(.012, .012, .03, 6), metal(C.bac), g, 0, .045, 0); add(cyl(.014, .014, .02, 6), metal(C.tocbac), g, 0, .07, 0); add(cyl(.009, .012, .05, 6), plain(C.kem), g, 0, .105, 0); return g; },
  sam() { const g = new THREE.Group(); add(new THREE.TorusGeometry(.13, .022, 4, 12).rotateX(PI / 2), M(C.den, 'leather'), g, 0, .022, 0); add(cyl(.006, .006, .03, 5), metal(C.tocbac), g, .13, .045, 0); return g; },
  xich() { const g = new THREE.Group(); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; add(box(.03, .012, .012).rotateY(-a), metal(C.xamdam), g, Math.cos(a) * .08, .006 + (i % 2) * .004, Math.sin(a) * .08, 0); } return g; },
  maphanh() { const g = new THREE.Group(); for (const s of [-1, 1]) { add(new THREE.CylinderGeometry(.07, .07, .025, 8, 1, false, 0, PI * .8).rotateY(s > 0 ? 0 : PI), metal(C.bac), g, s * .02, .0125, 0); add(new THREE.CylinderGeometry(.075, .075, .01, 8, 1, false, 0, PI * .8).rotateY(s > 0 ? 0 : PI), M(C.nauda, 'leather'), g, s * .02, .03, 0); } return g; },
  donghe() { const g = new THREE.Group(); add(box(.3, .1, .14), M(C.do, 'leather'), g, 0, .05, 0); add(box(.31, .02, .15), M(C.dosam, 'leather'), g, 0, .105, 0); add(box(.1, .015, .015), metal(C.den), g, 0, .13, 0, 0); for (const s of [-1, 1]) rod(g, metal(C.tocbac), [s * .03, .11, -.04], [s * .12, .12, .05], .008); return g; },
  gao() { const g = new THREE.Group(); add(chunk(.18, .22, .14, .7), straw(C.kem), g, 0, .11, 0); add(box(.08, .03, .08), straw(C.nauda), g, 0, .23, 0); add(new THREE.IcosahedronGeometry(.04, 0), plain('#fffaf0'), g, 0, .25, 0); return g; },
  che() { const g = new THREE.Group(); add(box(.16, .12, .1), straw(C.nauda), g, 0, .06, 0); add(box(.165, .012, .105), straw(C.kaki), g, 0, .1, 0, 0); add(box(.07, .05, .005), plain(C.do), g, 0, .06, .052, 0); return g; },
  thocam() { const g = new THREE.Group(); add(box(.24, .04, .16), M(C.den, 'brocade|' + C.do), g, 0, .02, 0); add(box(.24, .04, .16), M(C.dosam, 'brocade|' + C.cam), g, .01, .06, 0); return g; },
  matong() { const g = new THREE.Group(); add(cyl(.045, .05, .16, 8), plain(C.cam), g, 0, .08, 0); add(cyl(.02, .04, .04, 8), plain(C.cam), g, 0, .18, 0); add(cyl(.02, .02, .03, 6), M(C.la, 'cloth'), g, 0, .215, 0); return g; },
  nuocmam() { const g = new THREE.Group(); add(new THREE.SphereGeometry(.07, 8, 6).scale(1, 1.2, 1), M(C.nauda, 'wood'), g, 0, .08, 0); add(cyl(.025, .03, .06, 6), M(C.nauda, 'wood'), g, 0, .18, 0); add(box(.06, .03, .06), M(C.do, 'cloth'), g, 0, .215, 0); return g; },
  sochamcong() { const g = new THREE.Group(); add(box(.16, .025, .22), M(C.bien, 'leather'), g, 0, .0125, 0); add(box(.15, .02, .21), plain(C.kem), g, .005, .02, 0); add(box(.02, .004, .06), plain(C.do), g, .03, .028, .12, 0); return g; },
  napongkinh() { const g = new THREE.Group(); add(cyl(.04, .04, .012, 10), metal(C.den), g, 0, .006, 0); add(cyl(.03, .03, .014, 10), metal(C.than), g, 0, .008, 0); rod(g, M(C.do, 'cloth'), [.04, .006, 0], [.12, .006, .04], .004); return g; },
  giayuyquyen() { const g = new THREE.Group(); for (let i = 0; i < 4; i++) add(box(.15, .004, .21), plain(C.kem), g, i * .004, .002 + i * .005, -i * .003, 0).rotation.y = i * .04; add(cyl(.02, .02, .004, 8), plain(C.do), g, .03, .024, .05, 0); add(box(.02, .01, .04), metal(C.tocbac), g, -.06, .025, -.08, 0); return g; },
  anhgoc() { const g = new THREE.Group(); add(box(.07, .02, .1), plain('#e8f0f8'), g, 0, .01, 0); add(box(.03, .004, .04), metal(C.than), g, 0, .022, 0, 0); add(box(.035, .006, .01), M(C.vang, 'metal'), g, 0, .023, -.02, 0); return g; },
  phieuxetai() { const g = new THREE.Group(); add(box(.2, .004, .14), plain(C.kem), g, 0, .002, 0); add(box(.2, .004, .14), plain(C.kem), g, .01, .03, -.02, 0).rotation.x = .4; add(cyl(.02, .02, .006, 8), plain(C.do), g, .05, .006, .03, 0); add(box(.1, .006, .01), plain(C.navy), g, -.03, .006, -.02, 0); return g; },
  // ---------- bày trí cảnh ----------
  tradda() {
    const g = new THREE.Group();
    add(box(.7, .04, .5), plain(C.bien), g, 0, .45, 0); for (const x of [-.3, .3]) for (const z of [-.2, .2]) rod(g, plain(C.bien), [x, 0, z], [x, .45, z], .02);
    const ghe = (x, z, c) => { const o = G(g, x, 0, z); add(box(.3, .03, .3), plain(c), o, 0, .3, 0); for (const a of [-.12, .12]) for (const b of [-.12, .12]) rod(o, plain(c), [a, 0, b], [a * 1.1, .3, b * 1.1], .015); return o; };
    ghe(-.6, 0, C.do); ghe(.6, .1, C.bien); ghe(0, -.55, C.do);
    for (const [x, z] of [[-.15, .05], [.1, -.1], [.2, .12]]) { add(cyl(.035, .03, .1, 7), plain('#d8a050'), g, x, .52, z); add(cyl(.036, .036, .02, 7), plain('#f0e8e0'), g, x, .58, z); }
    add(new THREE.SphereGeometry(.07, 7, 5).scale(1, .9, 1), plain(C.kem), g, -.18, .53, -.12); add(cyl(.08, .07, .02, 8), plain(C.kem), g, .1, .48, .14);
    return g;
  },
  cotdien() {
    const g = new THREE.Group();
    add(cyl(.12, .17, 7, 6), plain('#a8a49c'), g, 0, 3.5, 0, .02);
    add(box(1.4, .1, .1), plain('#a8a49c'), g, 0, 6.6, 0);
    for (let i = 0; i < 5; i++) rod(g, plain(C.den), [-.6 + i * .3, 6.55, 0], [-.4 + i * .35, 6.1 - (i % 2) * .2, 1.6], .012, 3);
    add(new THREE.TorusGeometry(.3, .04, 3, 8).rotateX(PI / 2), plain(C.den), g, 0, 5.6, .1, 0);
    add(box(.3, .4, .15), plain(C.xamdam), g, 0, 2.4, .17);
    for (const [y, c] of [[1.6, C.kem], [1.9, C.cam], [1.3, C.hong]]) add(box(.18, .22, .01), plain(c), g, (y - 1.6) * .4, y, .175, 0).rotation.z = (y - 1.6);
    return g;
  },
  bienhieu() {
    const g = new THREE.Group();
    for (const x of [-.8, .8]) rod(g, metal(C.than), [x, 0, 0], [x, 2.4, 0], .03);
    add(box(2.0, .8, .05), plain(C.bien), g, 0, 2.2, 0);
    add(box(1.9, .1, .03), plain(C.kem), g, 0, 2.5, .03, 0); add(box(1.9, .1, .03), plain(C.kem), g, 0, 1.9, .03, 0);
    const wr = G(g, -.55, 2.2, .05); add(box(.08, .42, .02), metal(C.tocbac), wr, 0, 0, 0, 0).rotation.z = .7; add(box(.08, .42, .02), metal(C.tocbac), wr, 0, 0, .005, 0).rotation.z = -.7;   // cờ lê chéo
    for (let i = 0; i < 4; i++) add(box(.16, .26, .02), plain(C.kem), g, -.05 + i * .24, 2.2, .04, 0);   // khối chữ vẽ tay
    add(box(1.6, .05, .05), plain('#fff8e0'), g, 0, 2.65, .06, 0);
    return g;
  },
  xemay() { return bike({ body: [C.xanhxam, C.do, C.den, C.kem][Math.floor(Math.random() * 4)], seat: C.den, kind: 'so', rack: true }).g; },
  cayTre() {
    const g = new THREE.Group();
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r0 = .25 + (i % 3) * .12, x = Math.cos(a) * r0, z = Math.sin(a) * r0, hgt = 5 + (i % 4) * .7, lean = .35 + (i % 3) * .15;
      const tip = [x + Math.cos(a) * lean * 2, hgt, z + Math.sin(a) * lean * 2]; rod(g, M(C.reu, 'straw'), [x, 0, z], tip, .05, 6);
      for (let k = 0; k < 4; k++) { const f = .45 + k * .18; add(new THREE.ConeGeometry(.28, .9, 4).rotateZ(PI / 2 + .5).rotateY(-a + (k % 2 ? .6 : -.6)).scale(1, .5, 1), M(k % 2 ? C.la : C.reu, 'straw'), g, x + (tip[0] - x) * f + Math.cos(a) * .25, hgt * f, z + (tip[2] - z) * f + Math.sin(a) * .25, .05); } }
    return g;
  },
  chum() { const g = new THREE.Group(); add(new THREE.SphereGeometry(.42, 9, 7).scale(1, 1.2, 1), M(C.nauda, 'wood'), g, 0, .5, 0, .02); add(cyl(.26, .3, .12, 9), M(C.nauda, 'wood'), g, 0, 1.0, 0); add(cyl(.32, .32, .05, 9), wood(C.nausam), g, 0, 1.08, 0); add(new THREE.SphereGeometry(.1, 6, 4, 0, PI * 2, 0, PI / 2).rotateX(PI), wood(C.nausam), g, .1, 1.17, 0); rod(g, wood(C.nausam), [.1, 1.12, 0], [.35, 1.15, .1], .015); return g; },
  gieng() {
    const g = new THREE.Group();
    add(new THREE.CylinderGeometry(.8, .85, .8, 10, 1, true), plain(C.camdo), g, 0, .4, 0, .02).material.side = THREE.DoubleSide;
    add(new THREE.TorusGeometry(.82, .1, 4, 10).rotateX(PI / 2), plain('#a8a49c'), g, 0, .82, 0, .01);
    add(cyl(.76, .76, .02, 10), plain('#1a3040'), g, 0, .5, 0);
    for (let i = 0; i < 5; i++) add(box(.25, .15, .06), M(C.reu, 'straw'), g, Math.cos(i * 1.3) * .84, .25 + (i % 2) * .2, Math.sin(i * 1.3) * .84).rotation.y = -i * 1.3;
    for (const s of [-1, 1]) rod(g, M(C.kaki, 'straw'), [s * .85, 0, 0], [s * .6, 2.0, 0], .04);
    rod(g, M(C.kaki, 'straw'), [-.65, 1.95, 0], [.65, 1.95, 0], .035); add(cyl(.08, .08, .1, 6).rotateZ(PI / 2), wood(C.nausam), g, 0, 1.92, 0);
    rod(g, plain(C.kaki), [0, 1.85, 0], [0, 1.1, 0], .008, 3); add(cyl(.12, .1, .18, 7), metal(C.bac), g, 0, 1.0, 0);
    return g;
  },
  xebo() {
    const g = new THREE.Group();
    for (const s of [-1, 1]) { const w = wheel(g, .6, .1, s * .8, .6, 0, C.nauda, true); }
    add(box(1.4, .45, 2.0), wood(C.nauda), g, 0, .9, -.2); add(box(1.3, .05, 1.9), wood(C.nausam), g, 0, 1.12, -.2);
    for (const s of [-1, 1]) rod(g, wood(C.nausam), [s * .35, .8, .8], [s * .25, .75, 2.4], .05);
    add(box(.7, .05, .05), wood(C.nausam), g, 0, .76, 2.3, 0);
    add(chunk(1.0, .4, .7, .8), straw(C.kaki), g, 0, 1.3, -.3);
    return g;
  },
  nhasan() {
    const g = new THREE.Group();
    for (const x of [-1.5, 0, 1.5]) for (const z of [-1, 1]) add(cyl(.12, .14, 1.8, 6), wood(C.nausam), g, x, .9, z);
    add(box(3.4, .12, 2.4), wood(C.nauda), g, 0, 1.85, 0);
    for (const x of [-1.5, 1.5]) for (const z of [-1, 1]) add(cyl(.09, .09, 1.6, 6), wood(C.nausam), g, x, 2.7, z);
    add(box(3.2, 1.4, .06), straw(C.kaki), g, 0, 2.6, -1.0);
    const r1 = add(box(3.9, .1, 1.8), straw(C.vang), g, 0, 3.9, -.55); r1.rotation.x = -.6; const r2 = add(box(3.9, .1, 1.8), straw(C.vang), g, 0, 3.9, .55); r2.rotation.x = .6;
    for (let i = 0; i < 7; i++) add(box(.8, .05, .18), wood(C.nauda), g, 1.0, .2 + i * .25, 1.4 + i * .1, 0);
    for (const s of [-1, 1]) rod(g, wood(C.nausam), [1.0 + s * .42, 0, 1.4], [1.0 + s * .42, 1.85, 2.1], .035);
    const gui = G(g, -1.2, 2.3, 1.05); add(cyl(.2, .14, .45, 7, true), straw(C.nauda), gui).material.side = THREE.DoubleSide;
    return g;
  },
  thong() {
    const g = new THREE.Group();
    add(cyl(.12, .2, 2.4, 6), wood(C.nausam), g, 0, 1.2, 0, .03);
    for (const [y, r, h] of [[1.6, 1.4, 1.6], [2.5, 1.1, 1.5], [3.3, .75, 1.4]]) add(new THREE.ConeGeometry(r, h, 7, 1), M(C.linh, 'straw'), g, 0, y + h / 2, 0, .08);
    return g;
  },
  thungngo() {
    const g = new THREE.Group();
    for (const s of [-1, 1]) { const t = G(g, s * .7, 0, 0); add(new THREE.CylinderGeometry(.35, .28, .35, 8, 1, true), straw(C.nauda), t, 0, .2, 0).material.side = THREE.DoubleSide; add(cyl(.28, .28, .02, 8), straw(C.nauda), t, 0, .03, 0);
      for (let i = 0; i < 6; i++) add(new THREE.CapsuleGeometry(.05, .18, 2, 5).rotateZ(PI / 2).rotateY(i), plain(C.cam), t, Math.cos(i) * .15, .38 + (i % 2) * .05, Math.sin(i) * .15); }
    rod(g, straw(C.kaki), [-1.0, .9, 0], [1.0, .9, 0], .03);
    for (const s of [-1, 1]) for (const z of [-.2, .2]) rod(g, plain(C.kaki), [s * .7, .9, 0], [s * .7, .35, z], .006, 3);
    return g;
  },
  cautreo() {
    const g = new THREE.Group(), L = 6;
    for (const z of [-L / 2, L / 2]) for (const s of [-1, 1]) add(cyl(.1, .12, 1.6, 6), wood(C.nausam), g, s * .7, .8, z);
    for (let i = 0; i < 20; i++) { const z = -L / 2 + .2 + i * (L - .4) / 19, sag = -Math.sin(i / 19 * PI) * .35; add(box(1.3, .05, .2), wood(i % 5 === 3 ? C.nausam : C.nauda), g, 0, .2 + sag, z, .01).rotation.z = (i % 3 - 1) * .03; }
    for (const s of [-1, 1]) for (const y of [.25, 1.2]) for (let i = 0; i < 6; i++) { const z0 = -L / 2 + i * L / 6, z1 = z0 + L / 6, f = (z) => -Math.sin((z + L / 2) / L * PI) * .35; rod(g, plain(C.xamdam), [s * .7, y + f(z0), z0], [s * .7, y + f(z1), z1], .015, 3); }
    return g;
  },
  thuyenthung() {
    const g = new THREE.Group();
    add(new THREE.SphereGeometry(1.0, 12, 5, 0, PI * 2, PI * .55, PI * .45).scale(1, .55, 1), M(C.nausam, 'straw'), g, 0, .55, 0, .02).material.side = THREE.DoubleSide;
    add(new THREE.TorusGeometry(.98, .05, 4, 12).rotateX(PI / 2), wood(C.nauda), g, 0, .5, 0, 0);
    rod(g, wood(C.nauda), [.4, .5, -.6], [1.4, .1, .9], .03); add(box(.18, .03, .4), wood(C.nauda), g, 1.35, .1, .95).rotation.y = .6;
    return g;
  },
  dua() {
    const g = new THREE.Group(); let p = [0, 0, 0];
    for (let i = 0; i < 7; i++) { const q = [i * i * .025, (i + 1) * .8, 0]; rod(g, wood(C.nauda), p, q, .14 - i * .01, 6); add(cyl(.15 - i * .01, .15 - i * .01, .05, 6), wood(C.nausam), g, ...q); p = q; }
    for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2, lf = G(g, p[0], p[1], p[2], -a); add(box(.4, .03, 2.0).translate(0, 0, 1.0), M(C.la, 'straw'), lf, 0, 0, 0, .04).rotation.x = .45 + (i % 2) * .2; }
    for (let i = 0; i < 3; i++) add(new THREE.IcosahedronGeometry(.13, 0), plain(C.reu), g, p[0] + Math.cos(i * 2) * .18, p[1] - .2, Math.sin(i * 2) * .18);
    return g;
  },
  chongcanh() {
    const g = new THREE.Group();
    for (const x of [-.7, .7]) for (const z of [-.7, .7]) rod(g, wood(C.kaki), [x * 1.15, 0, z * 1.15], [x, 2.4, z], .06);
    add(box(1.8, .08, 1.8), wood(C.nauda), g, 0, 2.4, 0);
    for (const [x, z, w, d] of [[0, .88, 1.8, .05], [0, -.88, 1.8, .05], [.88, 0, .05, 1.8]]) add(box(w, .5, d), wood(C.nauda), g, x, 2.7, z);
    for (const x of [-.85, .85]) for (const z of [-.85, .85]) rod(g, wood(C.kaki), [x, 2.4, z], [x, 3.4, z], .04);
    add(new THREE.ConeGeometry(1.6, .9, 4).rotateY(PI / 4), straw(C.vang), g, 0, 3.85, 0, .05);
    for (let i = 0; i < 9; i++) add(box(.6, .04, .08), wood(C.kaki), g, -1.25 + i * .02, .25 * i + .1, -.3, 0).rotation.y = PI / 2;
    for (const z of [-.6, 0]) rod(g, wood(C.kaki), [-1.25, 0, z], [-.95, 2.4, z], .03);
    return g;
  },
  phao() {
    const g = new THREE.Group();
    rod(g, wood(C.nausam), [0, 0, 0], [0, 1.5, 0], .07);
    for (let i = 0; i < 7; i++) { const a = i * .9, y = .6 + (i % 3) * .25; add(i % 2 ? box(.28, .2, .2) : chunk(.24, .3, .18, .8), plain(i % 2 ? C.cam : C.kem), g, Math.cos(a) * .28, y, Math.sin(a) * .28).rotation.y = a; rod(g, plain(C.kaki), [0, 1.4, 0], [Math.cos(a) * .25, y + .15, Math.sin(a) * .25], .008, 3); }
    add(new THREE.TorusGeometry(.25, .05, 4, 10).rotateX(PI / 2), straw(C.kaki), g, 0, .05, .5, 0);
    return g;
  },
};

// ---------- quảng cáo & băng rôn: chữ vẽ lên canvas (đủ dấu tiếng Việt) ----------
const GRD = (() => { const t = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const FONT = "'Baloo 2','Be Vietnam Pro',system-ui,sans-serif";
const DV = { cam: '#f0a020', la: '#2f7a3e', ladam: '#1f5a2a', vang: '#ffd23a', kem: '#fff6dc' }, TV = { navy: '#1f3a6a', bien: '#2f74c8', nhat: '#bcd8ff' };
// vẽ: draw(ctx, W, H); u0,u1 = cắt ngang một phần ảnh (băng rôn rách)
function paint(wm, hm, draw, hu, px = 512) {
  const W = px, H = Math.max(48, Math.round(px * hm / wm)), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'); c.textBaseline = 'middle'; c.textAlign = 'center'; draw(c, W, H); if (hu) spray(c, W, H, hu);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const tmat = (t) => new THREE.MeshToonMaterial({ map: t, gradientMap: GRD, side: THREE.DoubleSide });
function txt(c, s, x, y, size, col, maxW, w = 800) {
  let f = size; c.font = `${w} ${f}px ${FONT}`; while (c.measureText(s).width > maxW && f > 8) { f -= 1; c.font = `${w} ${f}px ${FONT}`; }
  c.fillStyle = col; c.fillText(s, x, y);
}
function logoLua(c, x, y, r) {      // bông lúa vàng trong vòng xanh
  c.save(); c.translate(x, y); c.fillStyle = DV.la; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = DV.vang; c.lineWidth = r * .08; c.stroke();
  c.strokeStyle = DV.vang; c.lineWidth = r * .07; c.beginPath(); c.moveTo(-r * .1, r * .7); c.quadraticCurveTo(r * .05, 0, r * .45, -r * .55); c.stroke();
  c.fillStyle = DV.vang; for (let i = 0; i < 6; i++) { const k = i / 6, px = -r * .05 + k * r * .42, py = r * .35 - k * r * .85; for (const s of [-1, 1]) { c.save(); c.translate(px + s * r * .12, py); c.rotate(s * .6 - .5); c.beginPath(); c.ellipse(0, 0, r * .07, r * .15, 0, 0, 7); c.fill(); c.restore(); } }
  c.restore();
}
function logoV(c, x, y, s) {        // chữ V trắng trên ô xanh
  c.fillStyle = TV.bien; c.fillRect(x - s / 2, y - s / 2, s, s); c.fillStyle = '#fff'; c.beginPath();
  c.moveTo(x - s * .36, y - s * .3); c.lineTo(x - s * .16, y - s * .3); c.lineTo(x, y + s * .12); c.lineTo(x + s * .16, y - s * .3); c.lineTo(x + s * .36, y - s * .3); c.lineTo(x + s * .06, y + s * .32); c.lineTo(x - s * .06, y + s * .32); c.closePath(); c.fill();
}
function spray(c, W, H, s) {        // dân bôi sơn: gạch chéo + chữ
  c.save(); c.strokeStyle = '#c8141d'; c.lineCap = 'round'; c.lineWidth = Math.min(W, H) * .07; c.globalAlpha = .9;
  c.beginPath(); c.moveTo(W * .08, H * .15); c.lineTo(W * .92, H * .85); c.moveTo(W * .9, H * .12); c.lineTo(W * .12, H * .88); c.stroke();
  c.translate(W / 2, H / 2); c.rotate(-.12); c.shadowColor = '#c8141d'; c.shadowBlur = 6; txt(c, typeof s === 'string' ? s : 'LỪA ĐẢO', 0, 0, H * .42, '#e8261d', W * .8);
  c.restore();
  c.fillStyle = '#5a504888'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc((i * 73) % W, (i * 41) % H, 3 + (i % 4) * 3, 0, 7); c.fill(); }
}
// tấm có mặt in: nền khung + mặt trước, trả về group (tâm giữa tấm)
function panel(p, w, h, x, y, z, t, frame = C.bac, d = .06, u = [0, 1]) {
  const g = G(p, x, y, z); if (frame) add(box(w + .08, h + .08, d), metal(frame), g, 0, 0, 0, 0);
  const pg = new THREE.PlaneGeometry(w, h), uv = pg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, u[0] + uv.getX(i) * (u[1] - u[0]));
  add(pg, tmat(t), g, 0, 0, d / 2 + .004, 0); return g;
}
const D = {   // các mặt in
  bangron: (c, W, H) => { c.fillStyle = DV.cam; c.fillRect(0, 0, W, H); c.fillStyle = DV.la; c.fillRect(0, 0, W, H * .08); c.fillRect(0, H * .92, W, H * .08); logoLua(c, H * .55, H / 2, H * .34); txt(c, 'ĐẤT VÀNG', W * .56, H * .36, H * .34, DV.ladam, W * .7); txt(c, 'Gieo đất vàng – Gặt tương lai', W * .56, H * .7, H * .2, '#2a1d10', W * .74, 600); },
  panoDV: (c, W, H) => {
    const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#9ad4ff'); sky.addColorStop(.55, '#e8f6ff'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
    c.fillStyle = '#f0c030'; c.beginPath(); c.moveTo(0, H * .62); for (let i = 0; i <= 8; i++) c.lineTo(W * i / 8, H * (.6 + (i % 2) * .03)); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.fillStyle = '#6fbf5a'; c.fillRect(0, H * .82, W, H * .18); c.fillStyle = '#ffffffcc'; c.fillRect(W * .52, H * .44, W * .2, H * .18); c.fillStyle = '#c8501c'; c.beginPath(); c.moveTo(W * .5, H * .45); c.lineTo(W * .62, H * .34); c.lineTo(W * .74, H * .45); c.fill();
    c.fillStyle = DV.la; c.fillRect(0, 0, W, H * .2); logoLua(c, H * .12, H * .1, H * .085); txt(c, 'ĐẤT VÀNG', W * .2, H * .1, H * .12, DV.vang, W * .25); txt(c, 'Nông nghiệp sạch · Khu sinh thái', W * .66, H * .1, H * .075, '#fff', W * .6, 600);
    txt(c, 'KHU SINH THÁI BẾN ĐÒ', W / 2, H * .3, H * .13, DV.ladam, W * .9); txt(c, 'SẮP KHỞI CÔNG', W * .25, H * .48, H * .1, '#c8501c', W * .4);
    c.fillStyle = DV.la; c.fillRect(0, H * .86, W, H * .14); txt(c, 'Gieo đất vàng – Gặt tương lai', W / 2, H * .93, H * .085, '#fff', W * .9, 700);
  },
  toroi: (c, W, H) => { c.fillStyle = DV.vang; c.fillRect(0, 0, W, H); c.fillStyle = DV.la; c.fillRect(0, 0, W, H * .2); logoLua(c, W * .14, H * .1, H * .08); txt(c, 'ĐẤT VÀNG', W * .58, H * .1, H * .1, DV.vang, W * .7); txt(c, 'TUYỂN', W / 2, H * .3, H * .1, '#c8141d', W * .9); txt(c, 'THỜI VỤ HÈ', W / 2, H * .42, H * .12, '#c8141d', W * .9); txt(c, 'BAO ĂN Ở', W / 2, H * .56, H * .09, '#2a1d10', W * .9); txt(c, 'Lương tuần · Đi ngay', W / 2, H * .66, H * .055, '#2a1d10', W * .9, 600); c.fillStyle = '#2a1d10'; c.fillRect(W * .15, H * .74, W * .7, H * .1); txt(c, 'KÝ LÀ ĐI!', W / 2, H * .79, H * .07, DV.vang, W * .65); for (let i = 0; i < 8; i++) { c.save(); c.translate(W * (i + .5) / 8, H * .94); c.rotate(PI / 2); txt(c, '09xx', 0, 0, H * .03, '#2a1d10', H * .1, 600); c.restore(); } },
  bienton: (c, W, H) => { c.fillStyle = '#f2f0ea'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c8141d'; c.lineWidth = H * .05; c.strokeRect(H * .05, H * .05, W - H * .1, H * .9); txt(c, 'ĐẤT DỰ ÁN', W / 2, H * .3, H * .2, '#c8141d', W * .85); txt(c, 'CẤM XÂM PHẠM', W / 2, H * .55, H * .17, '#c8141d', W * .85); txt(c, 'Công ty Đất Vàng', W / 2, H * .78, H * .1, DV.ladam, W * .7, 700); },
  giaitoa: (c, W, H) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a1d10'; txt(c, 'THÔNG BÁO', W / 2, H * .1, H * .07, '#c8141d', W * .8); txt(c, 'GIẢI TOẢ MẶT BẰNG', W / 2, H * .18, H * .06, '#c8141d', W * .86); for (let i = 0; i < 9; i++) c.fillRect(W * .1, H * (.28 + i * .055), W * (i % 3 === 2 ? .5 : .8), H * .012); logoLua(c, W * .22, H * .86, H * .07); c.strokeStyle = '#c8141d'; c.lineWidth = 4; c.beginPath(); c.arc(W * .7, H * .84, H * .08, 0, 7); c.stroke(); txt(c, 'ĐẤT VÀNG', W * .7, H * .84, H * .025, '#c8141d', H * .14); },
  quay: (c, W, H) => { c.fillStyle = DV.la; c.fillRect(0, 0, W, H); logoLua(c, H * .5, H / 2, H * .36); txt(c, 'ĐĂNG KÝ THỜI VỤ HÈ', W * .56, H * .38, H * .26, DV.vang, W * .74); txt(c, 'Bao ăn ở · Ký là đi', W * .56, H * .72, H * .17, '#fff', W * .7, 600); },
  standee: (c, W, H) => { c.fillStyle = DV.cam; c.fillRect(0, 0, W, H); c.fillStyle = DV.la; c.fillRect(0, 0, W, H * .16); logoLua(c, W / 2, H * .08, H * .065); txt(c, 'TUYỂN', W / 2, H * .25, H * .07, '#fff', W * .9); txt(c, '500', W / 2, H * .38, H * .15, DV.ladam, W * .9); txt(c, 'BẠN TRẺ', W / 2, H * .5, H * .07, '#fff', W * .9); c.fillStyle = '#f0c030'; c.fillRect(0, H * .6, W, H * .22); c.fillStyle = '#6fbf5a'; c.fillRect(0, H * .74, W, H * .08); txt(c, 'Gieo đất vàng', W / 2, H * .88, H * .045, '#2a1d10', W * .9, 700); txt(c, 'Gặt tương lai', W / 2, H * .94, H * .045, '#2a1d10', W * .9, 700); },
  co: (c, W, H) => { c.fillStyle = DV.cam; c.fillRect(0, 0, W, H); logoLua(c, W / 2, H * .3, W * .3); },
  co2: (c, W, H) => { c.fillStyle = DV.la; c.fillRect(0, 0, W, H); logoLua(c, W / 2, H * .3, W * .3); },
  panoV: (c, W, H) => {
    const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, TV.navy); g.addColorStop(1, '#2a5290'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#ffffff22'; c.lineWidth = H * .03; c.beginPath(); c.moveTo(W * .35, H * .9); c.quadraticCurveTo(W * .67, H * .3, W, H * .9); c.stroke(); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(W * (.42 + i * .1), H * .9); c.lineTo(W * (.42 + i * .1), H * (.62 - Math.sin((i + .5) / 6 * PI) * .15)); c.stroke(); }
    logoV(c, H * .5, H * .5, H * .62); txt(c, 'TẬP ĐOÀN V', W * .6, H * .32, H * .2, '#fff', W * .6); txt(c, 'Xây cầu nối mọi miền', W * .6, H * .55, H * .12, TV.nhat, W * .6, 600);
    c.fillStyle = '#ffffff'; c.fillRect(0, H * .82, W, H * .18); txt(c, 'Cầu · Đường · Công trình · Quỹ học bổng V', W / 2, H * .91, H * .08, TV.navy, W * .9, 700);
  },
  congtrinh: (c, W, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = TV.bien; c.fillRect(0, 0, W, H * .2); logoV(c, H * .1, H * .1, H * .15); txt(c, 'BIỂN BÁO CÔNG TRÌNH', W * .55, H * .1, H * .1, '#fff', W * .75); txt(c, 'CẦU BÃI SẬY', W / 2, H * .34, H * .14, TV.navy, W * .9);
    const r = [['Chủ đầu tư:', 'TẬP ĐOÀN V'], ['Thi công:', 'Công ty Cầu đường V'], ['Thời gian:', '18 tháng'], ['Ghi chú:', 'Vì an toàn, xin đi chậm']]; r.forEach(([a, b], i) => { c.textAlign = 'left'; txt(c, a, W * .06, H * (.52 + i * .1), H * .06, '#555', W * .3, 600); txt(c, b, W * .36, H * (.52 + i * .1), H * .065, TV.navy, W * .6, 700); c.textAlign = 'center'; });
    c.fillStyle = '#f0a020'; c.fillRect(0, H * .92, W, H * .08); },
  hocbong: (c, W, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = TV.navy; c.fillRect(0, 0, W, H * .3); logoV(c, W / 2, H * .13, W * .3); txt(c, 'TẬP ĐOÀN V', W / 2, H * .26, H * .045, '#fff', W * .8); txt(c, 'QUỸ HỌC BỔNG V', W / 2, H * .38, H * .07, TV.navy, W * .92); txt(c, 'Tiếp sức đến trường', W / 2, H * .46, H * .05, TV.bien, W * .9, 600);
    for (let i = 0; i < 3; i++) { c.fillStyle = TV.nhat; c.beginPath(); c.arc(W * (.25 + i * .25), H * .6, W * .09, 0, 7); c.fill(); c.fillStyle = TV.navy; c.fillRect(W * (.25 + i * .25) - W * .07, H * .64, W * .14, H * .07); }
    txt(c, 'Nhận hồ sơ tân sinh viên', W / 2, H * .79, H * .045, '#2a1d10', W * .9, 600); txt(c, 'Miễn học phí 4 năm', W / 2, H * .86, H * .05, '#c8141d', W * .9); },
  bia: (c, W, H) => { c.fillStyle = '#e8e4da'; c.fillRect(0, 0, W, H); c.strokeStyle = TV.navy; c.lineWidth = H * .03; c.strokeRect(H * .04, H * .04, W - H * .08, H * .92); logoV(c, W / 2, H * .24, H * .26); txt(c, 'ĐƯỜNG LÊN BẢN MÂY', W / 2, H * .5, H * .12, TV.navy, W * .86); txt(c, 'Tập đoàn V tài trợ', W / 2, H * .66, H * .09, '#2a1d10', W * .8, 600); txt(c, 'Xây cầu nối mọi miền', W / 2, H * .8, H * .07, TV.bien, W * .8, 600); },
  truong: (c, W, H) => { c.fillStyle = TV.bien; c.fillRect(0, 0, W, H); logoV(c, H * .5, H / 2, H * .7); c.fillStyle = '#fff'; txt(c, 'ĐIỂM TRƯỜNG BẢN MÂY', W * .56, H * .36, H * .32, '#fff', W * .76); txt(c, 'Quỹ học bổng V tài trợ', W * .56, H * .72, H * .22, TV.nhat, W * .7, 600); },
  tramyte: (c, W, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#1f7a4a'; c.fillRect(0, H * .82, W, H * .18); const x = H * .5, y = H * .42, k = H * .5; c.fillStyle = '#d8201d'; c.fillRect(x - k * .17, y - k / 2, k * .34, k); c.fillRect(x - k / 2, y - k * .17, k, k * .34); txt(c, 'TRẠM Y TẾ', W * .57, H * .3, H * .3, '#1f7a4a', W * .7); txt(c, 'XÃ BẾN ĐÒ', W * .57, H * .62, H * .2, '#2a1d10', W * .7, 700); txt(c, 'Khám chữa bệnh ban đầu', W / 2, H * .91, H * .11, '#fff', W * .9, 600); },
  rao: (c, W, H) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#e8261d'; c.beginPath(); c.moveTo(W * i / 6 - W * .2, H); c.lineTo(W * (i + 1) / 6 - W * .2, H); c.lineTo(W * (i + 1) / 6, 0); c.lineTo(W * i / 6, 0); c.fill(); } },
};
function poles(g, xs, h, m = wood(C.kaki), r = .045) { for (const x of xs) rod(g, m, [x, 0, 0], [x, h, 0], r, 6); }
Object.assign(B, {
  bangronDV(hu) {
    const g = new THREE.Group(), w = 4, h = .8, y = 2.6; poles(g, [-w / 2 - .05, w / 2 + .05], 3.3, straw(C.reu));
    const t = paint(w, h, D.bangron, hu && 'LỪA ĐẢO');
    if (!hu) { panel(g, w, h, 0, y, 0, t, null, 0); for (const s of [-1, 1]) for (const k of [-1, 1]) rod(g, plain(C.kaki), [s * w / 2, y + k * h / 2, 0], [s * (w / 2 + .05), y + k * h / 2 + .05, 0], .008, 3); }
    else { // rách giữa: nửa trái còn treo xệ, nửa phải rủ dọc cột
      const L = panel(g, w / 2, h, -w / 4, y - .05, 0, t, null, 0, [0, .5]); L.rotation.z = -.06;
      const R = G(g, w / 2, y + h / 2, 0); panel(R, w / 2, h, -w / 4, -h / 2, 0, t, null, 0, [.5, 1]); R.rotation.z = 1.4;
    }
    return g;
  },
  panoDV(hu) {
    const g = new THREE.Group(), w = 5, h = 2.4, y = 3.3; for (const x of [-1.5, 1.5]) add(box(.18, y, .18), metal(C.xamdam), g, x, y / 2 - .2, -.12);
    for (const x of [-1.5, 1.5]) rod(g, metal(C.xamdam), [x, 1.2, -.12], [x, 0, -1.1], .04);
    panel(g, w, h, 0, y, 0, paint(w, h, D.panoDV, hu && 'LỪA ĐẢO', 768), C.bac, .12);
    add(box(w, .06, .4), metal(C.xamdam), g, 0, y - h / 2 - .1, .12);
    for (const x of [-1.6, 0, 1.6]) { const l = G(g, x, y + h / 2 + .08, .1); add(box(.3, .08, .12), metal(C.than), l); }
    return g;
  },
  toroiDV(hu) {
    const g = new THREE.Group(); add(cyl(.11, .14, 3.2, 6), plain('#a8a49c'), g, 0, 1.6, 0, .02);
    const t = paint(.42, .6, D.toroi, null, 384);
    if (!hu) { for (const [x, y, r] of [[0, 1.55, .04], [-.04, 1.0, -.07]]) panel(g, .42, .6, x, y, .15, t, null, 0).rotation.z = r; }
    else { panel(g, .42, .16, 0, 1.78, .15, paint(.42, .16, (c, W, H) => { D.toroi(c, W, H * 3.75); }, null, 384), null, 0).rotation.z = .05; for (const [x, z, r] of [[.4, .3, .4], [-.3, .5, 2], [.1, .7, 1]]) { const s = panel(g, .14, .1, x, .01, z, t, null, 0, [.3, .6]); s.rotation.set(-PI / 2, 0, r); } }
    return g;
  },
  bientonDV(hu) {
    const g = new THREE.Group(), t = paint(1.6, .9, D.bienton, hu && 'ĐẤT CỦA DÂN');
    if (!hu) { poles(g, [-.6, .6], 1.6, wood(C.nausam), .04); panel(g, 1.6, .9, 0, 1.2, .06, t, '#b8bcc0', .03); }
    else { rod(g, wood(C.nausam), [-.6, 0, 0], [-.6, .5, 0], .04); rod(g, wood(C.nausam), [.6, 0, 0], [.6, .35, 0], .04); const s = panel(g, 1.6, .9, .1, .12, .8, t, '#b8bcc0', .03); s.rotation.set(-PI / 2 + .15, 0, .2); }
    return g;
  },
  giaitoaDV(hu) {
    const g = new THREE.Group(); add(box(2.2, 1.9, .22), plain('#e8d48a'), g, 0, .95, 0); add(box(2.3, .08, .3), plain('#a8a49c'), g, 0, 1.92, 0);
    const t = paint(.32, .45, D.giaitoa, null, 320);
    if (!hu) for (const [x, y, r] of [[-.55, 1.2, .03], [0, 1.25, -.02], [.5, 1.15, .05]]) panel(g, .32, .45, x, y, .11, t, null, 0).rotation.z = r;
    else { panel(g, 1.1, .4, 0, .75, .11, paint(1.1, .4, (c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = '#e8d48a'; c.fillRect(0, 0, W, H); c.strokeStyle = '#2a2a2e'; c.lineWidth = 5; c.lineCap = 'round'; txt(c, 'KHÔNG KÝ!', W / 2, H / 2, H * .55, '#2a2a2e', W * .9, 800); }, null, 512), null, 0);
      for (const [x, y] of [[-.55, 1.38], [0, 1.43], [.5, 1.33]]) panel(g, .2, .08, x, y, .11, t, null, 0, [.2, .7]).rotation.z = .2 * x; }
    return g;
  },
  quayDV(hu) {
    const g = new THREE.Group(), T = G(g, 0, 0, 0), sk = paint(1.4, .6, D.quay, hu && 'LỪA ĐẢO');
    add(box(1.4, .04, .6), plain(C.kem), T, 0, .75, 0); for (const x of [-.65, .65]) for (const z of [-.25, .25]) rod(T, metal(C.bac), [x, 0, z], [x, .74, z], .015);
    panel(T, 1.4, .6, 0, .44, .3, sk, null, 0); add(box(.3, .02, .22), plain('#fff'), T, -.3, .78, 0); add(box(.12, .02, .03), plain(C.bien), T, .2, .78, .05);
    const U = G(g, .9, 0, -.4); rod(U, metal(C.bac), [0, 0, 0], [0, 2.3, 0], .02); add(new THREE.ConeGeometry(1.2, .45, 8, 1, true), M(DV.cam, 'cloth'), U, 0, 2.35, 0, .02).material.side = THREE.DoubleSide;
    for (let i = 0; i < 4; i++) add(new THREE.ConeGeometry(1.21, .45, 2, 1, true, i * PI / 2, PI / 4), M(DV.la, 'cloth'), U, 0, 2.35, 0, 0).material.side = THREE.DoubleSide;
    for (const x of [-.4, .3]) { const s = G(g, x, 0, -.6); add(cyl(.17, .14, .42, 8), plain(C.do), s, 0, .21, 0); }
    const st = G(g, -1.2, 0, .1); panel(st, .6, 1.6, 0, .85, 0, paint(.6, 1.6, D.standee, hu && 'LỪA ĐẢO', 256), C.xamdam, .03); rod(st, metal(C.xamdam), [0, .5, -.02], [0, 0, -.4], .015);
    if (hu) { T.rotation.z = PI / 2; T.position.set(.75, .3, 0); U.rotation.z = 1.45; U.position.set(1.0, .05, -.4); st.rotation.x = -PI / 2 + .04; st.position.set(-1.3, .03, .9); }
    return g;
  },
  coDV(hu) {
    const g = new THREE.Group(), A = [-2.5, 3.2], Bp = hu ? [1.6, .7] : [2.5, 3.2];
    rod(g, metal(C.bac), [-2.5, 0, 0], [-2.5, 3.2, 0], .03); rod(g, metal(C.bac), [2.5, 0, 0], [Bp[0], Bp[1], 0], .03);
    const tA = paint(.3, .45, D.co, null, 128), tB = paint(.3, .45, D.co2, null, 128), N = 11, P = (f) => [A[0] + (Bp[0] - A[0]) * f, A[1] + (Bp[1] - A[1]) * f - Math.sin(f * PI) * (hu ? .2 : .45)];
    for (let i = 0; i < N; i++) { const a = P(i / N), b = P((i + 1) / N); rod(g, plain(C.kem), [a[0], a[1], 0], [b[0], b[1], 0], .006, 3);
      const f = (i + .5) / N, m = P(f), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([-.15, 0, 0, .15, 0, 0, 0, -.45, 0], 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, .5, 0], 2));
      const o = add(geo, tmat(i % 2 ? tB : tA), g, m[0], m[1], 0, 0); o.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]) * .6 + (hu ? (i % 3 - 1) * .3 : 0); }
    return g;
  },
  panoV() {
    const g = new THREE.Group(), w = 5, h = 2.4, y = 3.3; add(box(.5, y - h / 2, .5), plain('#a8a49c'), g, 0, (y - h / 2) / 2, -.1); add(box(1.4, .2, 1.0), plain('#a8a49c'), g, 0, .1, -.1);
    panel(g, w, h, 0, y, 0, paint(w, h, D.panoV, null, 768), C.tocbac, .14); for (const x of [-1.6, 0, 1.6]) add(box(.3, .08, .12), metal(C.than), g, x, y + h / 2 + .1, .12);
    return g;
  },
  congtrinhV() {
    const g = new THREE.Group(); for (const x of [-1, 1]) add(box(.1, 2.6, .1), metal(TV.bien), g, x, 1.3, 0);
    panel(g, 2.4, 1.6, 0, 1.9, .06, paint(2.4, 1.6, D.congtrinh, null, 512), TV.bien, .04);
    const tr = paint(1.6, .3, D.rao, null, 256); for (const [x, z, r] of [[-1.6, 1.0, .2], [1.4, 1.1, -.15]]) { const b = G(g, x, 0, z, r); for (const s of [-1, 1]) { rod(b, metal(C.bac), [s * .7, 0, -.15], [s * .7, .9, 0], .02); rod(b, metal(C.bac), [s * .7, 0, .15], [s * .7, .9, 0], .02); } panel(b, 1.6, .3, 0, .75, .02, tr, null, 0); }
    for (const x of [-.4, .5]) { const k = G(g, x, 0, 1.4); add(new THREE.ConeGeometry(.15, .55, 8), plain(C.camdo), k, 0, .3, 0, .02); add(cyl(.12, .12, .06, 8), plain('#fff'), k, 0, .32, 0); add(box(.36, .04, .36), plain(C.den), k, 0, .02, 0); }
    return g;
  },
  biaV() {
    const g = new THREE.Group(); add(box(1.0, .3, .5), plain('#a8a49c'), g, 0, .15, 0); add(box(.8, .9, .22), plain('#b8b4ac'), g, 0, .75, 0, .01);
    panel(g, .7, .8, 0, .75, .11, paint(.7, .8, D.bia, null, 320), null, 0);
    return g;
  },
  diemtruongV() {
    const g = new THREE.Group(), W = 7, Dp = 4, Hh = 2.8;
    add(box(W + .4, .25, Dp + .4), plain('#a8a49c'), g, 0, .12, 0);
    add(box(W, Hh, Dp), plain('#f2e6c0'), g, 0, .25 + Hh / 2, 0, .01);
    add(box(W + .02, .5, Dp + .02), plain('#e8d48a'), g, 0, .5, 0);
    for (const s of [-1, 1]) { const r = add(box(W + .6, .1, Dp * .62), M('#c8501c', 'metal'), g, 0, .25 + Hh + .55, s * Dp * .27); r.rotation.x = s * .42; }
    add(box(.1, 1.0, Dp * .5), plain('#f2e6c0'), g, -W / 2, .25 + Hh + .3, 0); add(box(.1, 1.0, Dp * .5), plain('#f2e6c0'), g, W / 2, .25 + Hh + .3, 0);
    for (const x of [-1.6, 1.6]) { add(box(.9, 1.9, .06), wood(C.nauda), g, x, .25 + .95, Dp / 2 + .02); add(box(.05, 1.9, .07), wood(C.nausam), g, x, .25 + .95, Dp / 2 + .03); }
    for (const x of [-3.0, 0, 3.0]) { add(box(.9, .8, .05), plain('#6fa8c8'), g, x === 0 ? 0 : x, 1.75, Dp / 2 + .02); add(box(.95, .06, .08), plain('#fff'), g, x, 1.75, Dp / 2 + .03); }
    panel(g, 3.2, .7, 0, .25 + Hh - .25, Dp / 2 + .05, paint(3.2, .7, D.truong, null, 512), C.tocbac, .04);
    for (let i = 0; i < 3; i++) { const sp = G(g, -2.2 + i * 1.3, .25 + Hh + .62, Dp * .27); sp.rotation.x = .42; add(box(1.1, .04, .7), plain('#1f3a6a'), sp, 0, .08, 0); for (let k = 1; k < 3; k++) add(box(1.1, .045, .015), metal(C.tocbac), sp, 0, .085, -.35 + k * .23); }
    const f = G(g, W / 2 + 1.0, 0, Dp / 2 + .8); rod(f, metal(C.tocbac), [0, 0, 0], [0, 5, 0], .04); add(box(.9, .6, .02), plain(C.do), f, .45, 4.65, 0); add(new THREE.CylinderGeometry(.4, .5, .25, 8), plain('#a8a49c'), f, 0, .12, 0);
    return g;
  },
  tramyte() {
    const g = new THREE.Group(), W = 6, Dp = 3.6, Hh = 2.6, wall = plain('#cfe6d8');
    add(box(W + 1.6, .2, Dp + 1.8), plain('#b8b4ac'), g, 0, .1, .4);
    add(box(W, Hh, Dp), wall, g, 0, .2 + Hh / 2, 0, .01);
    add(box(W + .02, .45, Dp + .02), plain('#9cc8b0'), g, 0, .42, 0);
    for (const s of [-1, 1]) { const r = add(box(W + .7, .12, Dp * .66), M('#a84a2a', 'metal'), g, 0, .2 + Hh + .5, s * Dp * .29); r.rotation.x = s * .4; }
    add(box(.1, .9, Dp * .5), wall, g, -W / 2, .2 + Hh + .25, 0); add(box(.1, .9, Dp * .5), wall, g, W / 2, .2 + Hh + .25, 0);
    add(box(W, .08, 1.2), plain('#9cc8b0'), g, 0, .2 + Hh - .1, Dp / 2 + .6); for (const x of [-W / 2 + .2, W / 2 - .2]) rod(g, plain('#f2f0ea'), [x, .2, Dp / 2 + 1.1], [x, .2 + Hh - .1, Dp / 2 + 1.1], .07);
    add(box(1.0, 2.0, .06), wood(C.nauda), g, 0, .2 + 1.0, Dp / 2 + .02); add(box(.05, 2.0, .07), wood(C.nausam), g, 0, .2 + 1.0, Dp / 2 + .03);
    for (const x of [-2.0, 2.0]) { add(box(1.1, .9, .05), plain('#6fa8c8'), g, x, 1.5, Dp / 2 + .02); for (let k = 0; k < 5; k++) add(box(.03, .9, .06), metal(C.tocbac), g, x - .44 + k * .22, 1.5, Dp / 2 + .04); }
    panel(g, 2.8, .75, 0, .2 + Hh + .3, Dp / 2 + 1.22, paint(2.8, .75, D.tramyte, null, 512), C.tocbac, .04);
    const ghe = G(g, -1.9, 0, Dp / 2 + .75); add(box(1.4, .05, .4), metal('#c8ccd0'), ghe, 0, .62, 0); add(box(1.4, .4, .04), metal('#c8ccd0'), ghe, 0, .85, -.18); for (const x of [-.6, .6]) rod(ghe, metal(C.tocbac), [x, .2, 0], [x, .62, 0], .03);
    const den = G(g, W / 2 - .5, .2 + Hh - .9, Dp / 2 + .05); add(box(.5, .5, .1), plain('#fff'), den, 0, 0, 0); add(box(.12, .36, .02), plain('#d8201d'), den, 0, 0, .06, 0); add(box(.36, .12, .02), plain('#d8201d'), den, 0, 0, .06, 0);
    return g;
  },
  hocbongV() {
    const g = new THREE.Group(), t = paint(.8, 1.5, D.hocbong, null, 320);
    const F1 = G(g, 0, 0, .25); F1.rotation.x = -.16; panel(F1, .8, 1.5, 0, .82, 0, t, C.tocbac, .03);
    const F2 = G(g, 0, 0, -.25, PI); F2.rotation.x = -.16; panel(F2, .8, 1.5, 0, .82, 0, t, C.tocbac, .03);
    return g;
  },
  // ---------- cảnh ven đường (dựng theo mét; đường đi gộp thành instance, xem game/src/duong/canh-duong.js) ----------
  // o (tuỳ chọn) cho biến thể: màu, số tầng… – xưởng xem dùng mặc định
  nhaong(hu, o = {}) {
    const g = new THREE.Group(), T = o.tang || 2, W = o.rong || 4, Dp = 9, H = T * 3.1 + .2, son = o.mau || '#e8dcc0', mai = o.mai || '#a8452e', f = Dp / 2;
    add(box(W, H, Dp), plain(son), g, 0, H / 2, 0, .01);
    add(box(W + .06, .25, Dp + .06), plain(dk(son, .8)), g, 0, .12, 0, 0);                 // chân tường
    add(box(W * .78, 2.5, .08), metal('#8a8e94'), g, 0, 1.25, f + .03, 0);                  // cửa cuốn
    for (let i = 0; i < 6; i++) add(box(W * .78, .03, .02), metal('#6a6e74'), g, 0, .3 + i * .4, f + .08, 0);
    for (let t = 1; t < T; t++) {
      const y = t * 3.1; add(box(W + .1, .14, 1.0), plain('#d8d4c8'), g, 0, y, f + .45, 0);  // ban công
      add(box(W + .1, .7, .05), metal(C.than), g, 0, y + .42, f + .93, 0);
      for (const s of [-1, 1]) add(box(W * .3, 1.3, .06), plain('#6a8a9a'), g, s * W * .22, y + 1.4, f + .02, 0);   // cửa sổ kính
      add(box(.9, 2.1, .06), wood(C.nauda), g, 0, y + 1.15, f + .02, 0);
    }
    if (T === 1) { const r = add(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(PI / 4), plain(mai), g, 0, H + .9, 0, .01); r.scale.set(W + .7, 1.8, Dp + .7); }
    else {
      add(box(W + .1, .5, Dp + .1), plain(son), g, 0, H + .25, 0, 0);                        // tường chắn mái
      add(box(1.6, 2.2, 2.4), plain(son), g, 0, H + 1.1, -f + 1.6, 0);                       // tum cầu thang
      const r = add(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(PI / 4), plain(mai), g, 0, H + 2.6, -f + 1.6, 0); r.scale.set(2, .9, 2.8);
      const bon = G(g, W * .22, H + .5, -f + 4); add(cyl(.42, .42, 1.3, 10).rotateZ(PI / 2), metal('#d8dce0'), bon, 0, .65, 0, 0); for (const s of [-1, 1]) add(box(.08, .5, .6), metal(C.than), bon, s * .45, .25, 0, 0);
    }
    if (o.hien !== false) {
      const hc = o.hienMau || '#c8382a'; const h = add(box(W + .2, .08, 1.8), M(hc, 'stripe|#f2ede0'), g, 0, 2.75, f + .85, 0); h.rotation.x = .18;
      add(box(W * .86, .7, .08), plain(o.bien || '#2f6e9e'), g, 0, 3.05 + (T > 1 ? -.1 : .1), f + .05, 0);
      for (let i = 0; i < 4; i++) add(box(W * .14, .22, .02), plain(C.kem), g, -W * .3 + i * W * .2, 3.05 + (T > 1 ? -.1 : .1), f + .1, 0);
    }
    return g;
  },
  nhangoi(hu, o = {}) {
    const g = new THREE.Group(), W = 7, Dp = 4.6, H = 2.8, son = o.mau || '#e8d098';
    add(box(W, .35, Dp + 1.6), plain('#a8a094'), g, 0, .17, .4, 0);                          // nền + hiên
    add(box(W, H, Dp), plain(son), g, 0, .35 + H / 2, -.4, .01);
    for (let i = 0; i < 4; i++) add(cyl(.12, .12, H, 6), plain(C.kem), g, -W / 2 + .5 + i * (W - 1) / 3, .35 + H / 2, 1.85);
    for (let i = 0; i < 3; i++) add(box(1.0, 2.1, .06), wood(C.nauda), g, -2.2 + i * 2.2, 1.4, Dp / 2 - .38, 0);
    for (const s of [-1, 1]) { const r = add(box(W + .8, .12, 3.7), M(o.mai || '#a8452e', 'straw'), g, 0, .35 + H + .85, s * 1.55 - .0, 0); r.rotation.x = s * .5; }
    add(box(W + .9, .2, .2), plain(dk(o.mai || '#a8452e', .7)), g, 0, .35 + H + 1.75, 0, 0);
    for (const s of [-1, 1]) add(box(.3, .5, .3), plain(dk(o.mai || '#a8452e', .7)), g, s * (W / 2 + .3), .35 + H + 1.9, 0, 0);   // đầu hồi
    return g;
  },
  nhasanto(hu, o = {}) {
    const g = new THREE.Group(), W = 7, Dp = 5, Hs = 1.8, tuong = o.mau || '#8a6a4a';
    for (const x of [-3, -1, 1, 3]) for (const z of [-2, 2]) add(cyl(.14, .16, Hs, 6), wood(C.nausam), g, x, Hs / 2, z);
    add(box(W + .4, .16, Dp + .4), wood(C.nauda), g, 0, Hs + .08, 0);
    add(box(W, 2.1, Dp), wood(tuong), g, 0, Hs + 1.15, 0, .01);
    add(box(1.0, 1.7, .06), wood(C.nausam), g, 0, Hs + 1.0, Dp / 2 + .02, 0);
    for (const s of [-1, 1]) add(box(.9, .6, .06), plain(C.than), g, s * 2.2, Hs + 1.4, Dp / 2 + .02, 0);
    const r = add(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(PI / 4), M(o.mai || '#5a4a38', 'straw'), g, 0, Hs + 2.2 + 1.5, 0, .02); r.scale.set(W + 1.8, 3, Dp + 1.8);
    for (let i = 0; i < 8; i++) add(box(1.0, .06, .2), wood(C.nauda), g, 0, .2 + i * .22, Dp / 2 + .4 + i * .14, 0);   // thang
    for (const s of [-1, 1]) rod(g, wood(C.nausam), [s * .5, 0, Dp / 2 + .4], [s * .5, Hs, Dp / 2 + 1.5], .04);
    return g;
  },
  quannuoc() {
    const g = new THREE.Group();
    for (const x of [-1.6, 1.6]) for (const z of [-1.2, 1.2]) rod(g, metal(C.than), [x, 0, z], [x, 2.3 - (z > 0 ? .2 : 0), z], .03);
    const b = add(box(3.6, .05, 2.8), M('#2f6e9e', 'stripe|#e8e4d8'), g, 0, 2.2, 0, 0); b.rotation.x = .07;
    add(box(1.4, .45, .7), wood(C.nauda), g, 0, .45, 0); for (const [x, z] of [[-1, .6], [1, .6], [-1, -.6], [1, -.6]]) add(cyl(.17, .17, .3, 7), plain('#2f6e9e'), g, x, .15, z);
    add(box(.9, 1.0, .5), metal('#c8d8e0'), g, -1.2, .5, -1, 0); add(box(.9, .05, .5), plain(C.kem), g, -1.2, 1.02, -1, 0);
    add(cyl(.18, .2, .4, 8), plain('#c8382a'), g, .2, .9, 0); for (let i = 0; i < 3; i++) add(cyl(.04, .03, .1, 6), plain('#f0e0a0'), g, -.4 + i * .15, .73, .1);
    return g;
  },
  caytron(hu, o = {}) {
    const g = new THREE.Group(), la = o.mau || '#5a8a3e';
    add(cyl(.14, .22, 2.6, 6), wood(C.nausam), g, 0, 1.3, 0, .03);
    rod(g, wood(C.nausam), [0, 2, 0], [.7, 2.9, .2], .07); rod(g, wood(C.nausam), [0, 2.2, 0], [-.6, 3, -.3], .06);
    for (const [x, y, z, r] of [[0, 3.6, 0, 1.5], [.9, 3.1, .3, 1.0], [-.8, 3.2, -.3, 1.05], [.2, 4.3, -.2, 1.0], [-.2, 3.0, .8, .9]]) add(new THREE.IcosahedronGeometry(r, 0), M(la, 'straw'), g, x, y, z, .06);
    return g;
  },
  chuoi() {
    const g = new THREE.Group(), h = 2.4;
    add(cyl(.13, .18, h, 6), M('#8aa04a', 'straw'), g, 0, h / 2, 0, .02);
    for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2, l = add(box(.06, .5, 1.7), M(i % 2 ? '#6aa83a' : '#7ab842', 'straw'), g, Math.sin(a) * .7, h + .25, Math.cos(a) * .7, .02); l.rotation.set(.75, a, 0, 'YXZ'); }
    add(new THREE.ConeGeometry(.16, .45, 6).rotateX(PI), M('#7a3a5a', 'leather'), g, .2, h - .2, .1, 0);
    for (let i = 0; i < 4; i++) add(box(.18, .3, .1), M('#b8c840', 'straw'), g, .2 + Math.sin(i) * .1, h - .4 - i * .12, -.05, 0);
    return g;
  },
  caycau() {
    const g = new THREE.Group(), h = 7.5;
    rod(g, M('#9a8a6a', 'wood'), [0, 0, 0], [.35, h, 0], .11, 6);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, l = add(box(.05, .3, 1.9), M('#4e8a34', 'straw'), g, .35 + Math.sin(a) * .8, h + .1, Math.cos(a) * .8, .02); l.rotation.set(.9, a, 0, 'YXZ'); }
    for (let i = 0; i < 6; i++) add(new THREE.IcosahedronGeometry(.1, 0), plain('#e0a020'), g, .45 + Math.sin(i) * .15, h - .4, Math.cos(i) * .15, 0);
    return g;
  },
  buicay(hu, o = {}) {
    const g = new THREE.Group(), la = o.mau || '#4a7a36';
    for (const [x, y, z, r] of [[0, .5, 0, .75], [.6, .4, .2, .55], [-.55, .38, -.1, .55], [.1, .4, -.55, .5]]) add(new THREE.IcosahedronGeometry(r, 0), M(la, 'straw'), g, x, y, z, .05);
    return g;
  },
  coven(hu, o = {}) {
    const g = new THREE.Group(), c = o.mau || '#8aaa48';
    for (let i = 0; i < 7; i++) { const a = i * 2.3, r = .12 + (i % 3) * .06, h = .35 + (i % 4) * .12, b = add(new THREE.ConeGeometry(.06, h, 4), M(i % 2 ? c : dk(c, .85), 'straw'), g, Math.cos(a) * r, h / 2, Math.sin(a) * r, .01); b.rotation.z = Math.cos(a) * .3; b.rotation.x = Math.sin(a) * .3; }
    return g;
  },
  tangda() {
    const g = new THREE.Group();
    for (const [x, z, s, h] of [[0, 0, .7, .55], [.75, .3, .45, .35], [-.5, .45, .35, .3]]) { const d = add(new THREE.IcosahedronGeometry(s, 0), plain('#8a8278'), g, x, h * .6, z, .08); d.scale.y = h / s; }
    add(new THREE.IcosahedronGeometry(.3, 0), M('#5a8442', 'straw'), g, .1, .7, -.1, .05).scale.y = .4;
    return g;
  },
  nuongngo() {
    const g = new THREE.Group();
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * .7 - 1.05 + (j % 2) * .15, z = j * .7 - 1.05, h = 1.5 + ((i * 7 + j * 3) % 5) * .1;
      add(cyl(.025, .035, h, 5), M('#8aa040', 'straw'), g, x, h / 2, z, 0);
      for (let k = 0; k < 3; k++) { const l = add(box(.04, .03, .7), M(k % 2 ? '#7a9a3a' : '#9ab04a', 'straw'), g, x, h * (.4 + k * .2), z, 0); l.rotation.set(.5, (i + j + k) * 2.1, 0, 'YXZ'); }
      if ((i + j) % 2) add(cyl(.05, .04, .22, 6), M('#d8c070', 'straw'), g, x + .05, h * .55, z, 0); }
    return g;
  },
  denduong() {
    const g = new THREE.Group();
    add(cyl(.06, .09, 6, 6), metal('#8a8e94'), g, 0, 3, 0, 0);
    rod(g, metal('#8a8e94'), [0, 5.8, 0], [0, 6.1, 1.4], .04);
    add(box(.3, .12, .55), metal('#5a5e64'), g, 0, 6.05, 1.55, 0); add(box(.24, .03, .45), plain('#fff2c8'), g, 0, 5.98, 1.55, 0);
    return g;
  },
  cotkm(hu, o = {}) {
    const g = new THREE.Group();
    add(chunk(.3, .5, .14, .95), plain(C.kem), g, 0, .25, 0, 0);
    const d = add(new THREE.CylinderGeometry(.15, .15, .14, 10, 1, false, 0, PI).rotateZ(PI / 2).rotateY(PI / 2), plain(o.dau || C.do), g, 0, .5, 0, 0); void d;
    add(box(.2, .12, .01), plain(C.than), g, 0, .32, .075, 0);
    return g;
  },
  holan() {
    const g = new THREE.Group(), L = 4;
    for (const z of [-L / 2 + .2, L / 2 - .2]) add(box(.12, .75, .12), metal('#9a9690'), g, 0, .37, z, 0);
    for (const y of [.5, .64]) add(box(.05, .1, L), metal('#c8ccd0'), g, .09, y, 0, 0);
    add(box(.02, .06, .14), plain('#e8c020'), g, .12, .58, 0, 0);
    return g;
  },
  biencua(hu, o = {}) {
    const g = new THREE.Group();
    add(cyl(.04, .04, 2.2, 6), metal('#8a8a8a'), g, 0, 1.1, 0, 0);
    add(new THREE.CylinderGeometry(.55, .55, .04, 3).rotateX(PI / 2), plain(C.do), g, 0, 2.3, .03, 0);
    add(new THREE.CylinderGeometry(.42, .42, .045, 3).rotateX(PI / 2), plain('#e8c020'), g, 0, 2.27, .04, 0);
    const s = o.trai ? -1 : 1, a = add(box(.06, .3, .02), plain(C.than), g, -.03 * s, 2.22, .07, 0); a.rotation.z = .3 * s; add(box(.06, .16, .02), plain(C.than), g, .06 * s, 2.38, .07, 0).rotation.z = -.9 * s;
    return g;
  },
  nguoinon(hu, o = {}) {
    const g = new THREE.Group(), ao = o.ao || '#2f6e9e';
    for (const s of [-1, 1]) add(cyl(.07, .06, .8, 5), plain(o.quan || C.than), g, s * .1, .4, 0);
    add(chunk(.38, .6, .22, .9), M(ao), g, 0, 1.1, 0); for (const s of [-1, 1]) add(cyl(.05, .045, .6, 5), M(ao), g, s * .24, 1.08, 0, .01).rotation.z = s * .15;
    add(new THREE.IcosahedronGeometry(.13, 1), plain('#c98f5a'), g, 0, 1.55, 0, 0);
    add(new THREE.ConeGeometry(.33, .22, 10), straw('#e8d8a0'), g, 0, 1.72, 0, 0);
    return g;
  },
  nguoigui(hu, o = {}) {
    const g = B.nguoinon(hu, { ao: o.ao || '#1f2a4a', quan: '#1f2a4a' }); g.children.at(-1).visible = false; g.remove(g.children.at(-1));
    add(new THREE.IcosahedronGeometry(.13, 0), plain('#2a2a3a'), g, 0, 1.64, 0, 0).scale.y = .5;     // khăn
    const gui = add(cyl(.22, .14, .55, 7), straw(C.nauda), g, 0, 1.15, -.27); gui.rotation.x = -.15;
    add(cyl(.16, .16, .12, 7), M('#7a9a3a', 'straw'), g, 0, 1.45, -.3, 0);
    return g;
  },
  trau() {
    const g = new THREE.Group(), da = '#4a4448';
    add(chunk(.8, .75, 1.7, .92), plain(da), g, 0, 1.0, 0, .02);
    for (const x of [-.25, .25]) for (const z of [-.6, .6]) add(cyl(.09, .07, .7, 5), plain(da), g, x, .35, z);
    const d = G(g, 0, 1.15, 1.0); add(chunk(.38, .38, .55, .85), plain('#3a3438'), d, 0, 0, .1); add(box(.3, .18, .12), plain('#5a5458'), d, 0, -.1, .38, 0);
    for (const s of [-1, 1]) { const h = add(new THREE.TorusGeometry(.28, .04, 4, 8, PI * .8), plain('#d8d0c0'), d, s * .14, .2, 0, 0); h.rotation.set(PI / 2, 0, s > 0 ? -.4 : PI + .4); }
    rod(g, plain(da), [0, 1.2, -.85], [0, .6, -1.0], .03);
    return g;
  },
  cotrang() {
    const g = new THREE.Group(), w = '#f4f2ec';
    add(new THREE.IcosahedronGeometry(.16, 1), plain(w), g, 0, .55, 0, 0).scale.set(.8, .8, 1.4);
    rod(g, plain(w), [0, .6, .15], [0, .9, .2], .035); add(new THREE.IcosahedronGeometry(.06, 0), plain(w), g, 0, .92, .22, 0);
    add(new THREE.ConeGeometry(.02, .16, 4).rotateX(PI / 2), plain('#e0b020'), g, 0, .91, .34, 0);
    for (const s of [-1, 1]) rod(g, plain(C.than), [s * .04, 0, 0], [s * .04, .45, 0], .01);
    return g;
  },
  oruong(hu, o = {}) {
    const g = new THREE.Group(), W = 8, L = 10, nuoc = !!o.nuoc;
    add(box(W, .06, L), nuoc ? metal('#8ab0b8') : M(o.mau || '#9ab850', 'straw'), g, 0, .03, 0, 0);
    if (!nuoc) for (let i = 0; i < 9; i++) for (let j = 0; j < 11; j++) add(new THREE.ConeGeometry(.12, .35, 4), M(o.mau || '#9ab850', 'straw'), g, -W / 2 + .45 + i * .89, .2, -L / 2 + .45 + j * .9, 0);
    for (const [x, z, w, l] of [[0, -L / 2, W + .5, .5], [0, L / 2, W + .5, .5], [-W / 2, 0, .5, L], [W / 2, 0, .5, L]]) add(chunk(w, .3, l, .8), M('#8a7a52', 'straw'), g, x, .15, z, .01);
    return g;
  },
  vachda() {
    const g = new THREE.Group();
    for (const [x, z, w, h, d] of [[0, 0, 3, 5, 4], [.4, 2.8, 2.6, 4, 2.4], [-.2, -2.6, 2.8, 4.4, 2.2], [-1.3, .6, 2.2, 7, 3]]) {
      add(chunk(w, h, d, .9), plain('#7a7268'), g, x, h / 2, z, .12);
      add(chunk(w * .9, .35, d * .9, .8), M('#5a8442', 'straw'), g, x, h + .1, z, .06);
    }
    for (let i = 0; i < 3; i++) add(new THREE.IcosahedronGeometry(.4, 0), M('#4a7a36', 'straw'), g, 1.3, 1 + i * 1.3, -1 + i, .05);
    return g;
  },
  thacvach() {
    const g = new THREE.Group();
    add(chunk(2.4, 7, 1.6, .9), plain('#6e675e'), g, 0, 3.5, -.6, .1);
    add(box(1.0, 6.8, .1), plain('#eef6fa'), g, 0, 3.5, .25, 0); for (let i = 0; i < 6; i++) add(box(.06, 6.6, .02), plain('#c8e0ec'), g, -.4 + i * .16, 3.5, .31, 0);
    add(new THREE.CylinderGeometry(1.3, 1.3, .06, 12), metal('#7ab0c8'), g, 0, .03, 1.1, 0);
    for (let i = 0; i < 5; i++) add(new THREE.IcosahedronGeometry(.2 + (i % 2) * .1, 0), plain('#f4f8fa'), g, -.5 + i * .25, .2, .5 + (i % 2) * .2, .05);
    for (const s of [-1, 1]) add(new THREE.IcosahedronGeometry(.5, 0), plain('#8a8278'), g, s * 1.3, .3, 1.0, .08);
    return g;
  },
  nuixa(hu, o = {}) {
    const g = new THREE.Group(), c = o.mau || '#4f6e58';
    add(new THREE.ConeGeometry(5, 8, 7), plain(c), g, 0, 4, 0, .5);
    add(new THREE.ConeGeometry(3.4, 5.5, 6), plain(dk(c, .9)), g, 4, 2.75, .8, .4);
    add(new THREE.ConeGeometry(3, 4.6, 6), plain(sh(c, .04)), g, -3.8, 2.3, -.5, .4);
    return g;
  },
  cummay() {
    const g = new THREE.Group();
    for (const [x, y, z, r] of [[0, 0, 0, 1.6], [1.6, -.2, .2, 1.2], [-1.5, -.3, -.1, 1.15], [.6, .8, -.2, 1.1], [-.7, .6, .4, 1.0], [2.7, -.4, 0, .8], [-2.6, -.5, .1, .75]]) add(new THREE.IcosahedronGeometry(r, 1), plain('#ffffff'), g, x, y + 1.5, z, .05).scale.y = .7;
    return g;
  },
  chim() {
    const g = new THREE.Group();
    add(new THREE.IcosahedronGeometry(.06, 0), plain(C.than), g, 0, .1, 0, 0).scale.z = 2;
    for (const s of [-1, 1]) { const w = add(box(.32, .015, .1), plain(C.than), g, s * .16, .13, 0, 0); w.rotation.z = s * .35; }
    return g;
  },
  khoibep() {
    const g = new THREE.Group();
    for (const [x, y, z, r] of [[0, .4, 0, .4], [.25, .7, .1, .3], [-.2, .75, -.1, .28]]) add(new THREE.IcosahedronGeometry(r, 1), plain('#d8d8d8'), g, x, y, z, .03);
    return g;
  },
  philao() {
    const g = new THREE.Group(), h = 7;
    rod(g, wood('#6a5040'), [0, 0, 0], [.2, h, .1], .13, 6);
    for (let i = 0; i < 6; i++) { const y = 2.6 + i * .8, r = 1.5 - i * .18; add(new THREE.ConeGeometry(r, 1.3, 6).rotateX(PI), M(i % 2 ? '#3e5e3a' : '#4a6a40', 'straw'), g, .2 * y / h, y + .4, .1 * y / h, .05); }
    return g;
  },
  doicat() {
    const g = new THREE.Group();
    const d = add(new THREE.IcosahedronGeometry(2.4, 1), plain('#e8d8a8'), g, 0, 0, 0, .25); d.scale.set(1.6, .45, 1);
    const d2 = add(new THREE.IcosahedronGeometry(1.6, 1), plain('#e0cf98'), g, 2.2, 0, .6, .2); d2.scale.set(1.4, .4, 1);
    for (let i = 0; i < 6; i++) add(new THREE.ConeGeometry(.08, .5, 4), M('#9a9a58', 'straw'), g, -1.8 + i * .7, .7 + (i % 2) * .2, .3 - (i % 3) * .4, .01);
    return g;
  },
  ruongmuoi() {
    const g = new THREE.Group(), W = 8, L = 6;
    add(box(W, .05, L), metal('#c8d8dc'), g, 0, .03, 0, 0);
    for (const [x, z, w, l] of [[0, -L / 2, W + .4, .4], [0, L / 2, W + .4, .4], [-W / 2, 0, .4, L], [W / 2, 0, .4, L], [0, 0, .3, L]]) add(chunk(w, .25, l, .85), M('#8a7a62', 'straw'), g, x, .12, z, .01);
    for (let i = 0; i < 4; i++) add(new THREE.ConeGeometry(.45, .55, 7), plain('#f8f8f4'), g, -2.8 + i * 1.8, .28, (i % 2 ? 1 : -1) * 1.4, .03);
    rod(g, wood(C.nauda), [3, 0, 2], [3.2, 1.4, 2], .03); add(box(.6, .08, .9), wood(C.nausam), g, 3.2, .1, 2.2, 0);   // cào muối
    return g;
  },
  mangnuoc() {
    const g = new THREE.Group();
    add(box(1.6, .5, .6), plain('#9a9690'), g, 0, .25, 0, .01); add(box(1.4, .04, .45), metal('#7ab0c8'), g, 0, .49, 0, 0);
    rod(g, M(C.reu, 'straw'), [-.6, .55, -.1], [-1.2, 2.2, -1.4], .05, 6);   // ống tre dẫn nước từ vách
    add(box(.05, .45, .05), plain('#cfe8f2'), g, -.55, .75, -.05, 0);
    add(box(.5, .22, .05), plain(C.kem), g, .4, .95, -.3, 0); add(box(.4, .08, .02), plain(C.do), g, .4, .97, -.27, 0);   // biển "NƯỚC MÁT PHANH"
    rod(g, wood(C.nausam), [.4, 0, -.3], [.4, .85, -.3], .02);
    return g;
  },
  trubom(hu, o = {}) {
    const g = new THREE.Group(), c = o.mau || '#c8382a';
    add(box(.8, .2, .6), plain('#a8a094'), g, 0, .1, 0, 0);
    add(chunk(.6, 1.5, .4, .95), plain(c), g, 0, .95, 0, .01); add(box(.4, .3, .02), plain('#e8f0e8'), g, 0, 1.3, .21, 0);
    for (let i = 0; i < 3; i++) add(box(.08, .04, .02), plain(C.than), g, -.1 + i * .1, 1.32, .23, 0);
    rod(g, plain(C.than), [.31, 1.1, .05], [.45, .5, .25], .025); add(box(.08, .2, .08), plain(C.than), g, .31, 1.0, .05, 0);
    add(box(.62, .12, .42), plain('#f2ede0'), g, 0, 1.76, 0, 0);
    return g;
  },
});

export function buildProp(id, opt = {}) {
  const fn = B[id]; if (!fn) throw new Error('Không có mô hình ' + id);
  const inner = fn(!!opt.hu, opt), g = new THREE.Group(); inner.scale.setScalar(S); g.add(inner);
  inner.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  const bb = new THREE.Box3().setFromObject(g), size = bb.getSize(new THREE.Vector3());
  inner.position.y -= bb.min.y;
  return { g, h: size.y, w: Math.max(size.x, size.z), size };
}
export const PROP_IDS = Object.keys(B);
