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

export function buildProp(id) {
  const fn = B[id]; if (!fn) throw new Error('Không có mô hình ' + id);
  const inner = fn(), g = new THREE.Group(); inner.scale.setScalar(S); g.add(inner);
  inner.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  const bb = new THREE.Box3().setFromObject(g), size = bb.getSize(new THREE.Vector3());
  inner.position.y -= bb.min.y;
  return { g, h: size.y, w: Math.max(size.x, size.z), size };
}
export const PROP_IDS = Object.keys(B);
