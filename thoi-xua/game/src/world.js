/* Dựng sân đấu từ dữ liệu trận (src/tran/*.js): nền, tường, trời, đồ vật.
   Thêm loại vật mới: thêm 1 hàm vào VAT (trả về khối va chạm hoặc bảng đổ). */
import * as THREE from 'three';

const M = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function box(w, h, d, m, x, y, z, p) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; }

const NEN = { dat: ['#9a8566', '#8a765a', '#a8936f', '#7e6c52', '#b09c78'], betong: ['#9a968e', '#8e8a82', '#a6a29a', '#85817a', '#aeaaa2'], cat: ['#d8c49a', '#cdb88c', '#e0cda6', '#c4ae80', '#e6d4ae'], co: ['#5f8a42', '#56803c', '#6a9448', '#4f7836', '#719a50'] };
const TROI = {
  chieu: { bg: '#e8c89a', hemi: ['#fff2dc', '#6a5a48', 1.3], sun: ['#ffe2b8', 2.2] },
  trua: { bg: '#bcd8e8', hemi: ['#ffffff', '#7a6a58', 1.5], sun: ['#fff8ee', 2.6] },
  dem: { bg: '#1c2238', hemi: ['#7a88b8', '#2a2430', .8], sun: ['#ffcf8a', 1.2] },
};
function groundTex(c5) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.fillStyle = c5[0]; x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 260; i++) { x.fillStyle = c5[1 + (i % 4)]; x.fillRect((i * 37) % 64, (i * 23 + (i >> 3) * 7) % 64, 2 + (i % 3), 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 8); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function signTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d');
  x.fillStyle = '#c9a23a'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#141218'; x.fillRect(6, 6, 244, 84);
  x.fillStyle = '#c9a23a'; x.font = 'bold 34px sans-serif'; x.textAlign = 'center'; x.fillText('ĐẤT VÀNG', 128, 46);
  x.font = 'bold 18px sans-serif'; x.fillStyle = '#f2ede0'; x.fillText('SẮP KHỞI CÔNG', 128, 74);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

let kiotN = 0;
// mỗi loại: (scene, x, z, quay) → { hw, hd, o } (vật cứng) hoặc { bang } (đá đổ)
const VAT = {
  phuy: (s, x, z) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 1.1, 10), M('#3a5a8a', .5)); o.position.set(x, .55, z); s.add(o); return { o, hw: .42, hd: .42 }; },
  phuy_do: (s, x, z) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 1.1, 10), M('#8a3a2a', .5)); o.position.set(x, .55, z); s.add(o); return { o, hw: .42, hd: .42 }; },
  xi_mang: (s, x, z) => ({ o: box(2.2, .9, 1.2, M('#cfc8bb'), x, .45, z, s), hw: 1.1, hd: .6 , xm: true}),
  thung_go: (s, x, z) => ({ o: box(1.2, 1, 1.2, M('#8a6a4a'), x, .5, z, s), hw: .6, hd: .6 }),
  cot_be_tong: (s, x, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(.7, 3.2, .7), M('#9a968e', .95)); o.position.set(x, 1.6, z); o.castShadow = true; s.add(o); const r = new THREE.Mesh(new THREE.BoxGeometry(.06, 3.2, .06), M('#6a4a3a')); r.position.set(x + .3, 1.6, z + .36); s.add(r); return { o, hw: .35, hd: .35 }; },
  cot_dien: (s, x, z) => {
    const o = new THREE.Mesh(new THREE.CylinderGeometry(.18, .22, 7, 8), M('#9a968e')); o.position.set(x, 3.5, z); s.add(o);
    box(1.6, .1, .1, M('#6a665e'), x, 6.6, z, s); return { o, hw: .25, hd: .25 };
  },
  kiot: (s, x, z) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g);
    box(2.4, 2.4, 2.6, M('#b8a88a'), -.4, 1.2, 0, g); box(1.6, .1, 2.8, M(['#c8141d', '#f2ede0', '#2f6e9e'][kiotN++ % 3]), .9, 2.6, 0, g);
    return { o: g, hw: 1.2, hd: 1.3, x: x - .4 };
  },
  // sạp chợ phiên: bàn gỗ bày hàng + mái bạt trên 4 cột (quay 90° nếu ry ≠ 0); đập người vào thì sập mái, hàng văng (combat.sapDo)
  sap: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const n = kiotN++;
    box(2.2, .8, 1.1, M('#8a6a4a'), 0, .4, 0, g);
    const mau = [['#6f8f5a', '#2f9e4e'], ['#c9a23a', '#e8501c'], ['#e87a9a', '#c8141d']][n % 3], hang = [];
    for (let i = 0; i < 4; i++) hang.push(box(.4, .22, .4, M(mau[i % 2]), -.75 + i * .5, .91, (i % 2 ? .18 : -.18), g));
    const mai = new THREE.Group(); mai.position.set(-1.05, 0, 0); g.add(mai); const cot = M('#5a5048');   // xoay quanh chân cột trái
    for (const [cx, cz] of [[-1.05, -.6], [1.05, -.6], [-1.05, .6], [1.05, .6]]) box(.07, 2, .07, cot, cx + 1.05, 1, cz, mai);
    box(2.6, .06, 1.6, M(['#2f74a8', '#c8141d', '#2f9e4e'][n % 3]), 1.05, 2.02, 0, mai);
    const q = Math.abs(Math.sin(ry)) > .5;
    return { o: g, hw: q ? .6 : 1.15, hd: q ? 1.15 : .6, x, sap: { mai, hang, do: 0, t: 0 } };
  },
  // khung thành sân bóng (cột trắng + xà ngang + lưới mờ phía sau); ry = 0: miệng khung nhìn theo trục x
  khung_thanh: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const tr = M('#f2ede0', .5);
    for (const k of [-1, 1]) box(.12, 2.2, .12, tr, 0, 1.1, k * 1.8, g);
    box(.12, .12, 3.72, tr, 0, 2.2, 0, g);
    const luoi = new THREE.MeshStandardMaterial({ color: '#e0dcd4', transparent: true, opacity: .25, roughness: 1 });
    box(.04, 2.2, 3.6, luoi, Math.sign(x || 1) * .9, 1.1, 0, g); box(.9, .04, 3.6, luoi, Math.sign(x || 1) * .45, 2.2, 0, g);
    const q = Math.abs(Math.sin(ry)) > .5;
    return { o: g, hw: q ? 1.9 : .25, hd: q ? .25 : 1.9 };
  },
  // xe máy dựng trong hẻm (vật cản, đẩy người vào được)
  xe_dung: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const n = kiotN++;
    const den = M('#141218'), than = M(['#c8141d', '#2f74a8', '#e0dcd4', '#141218'][n % 4], .4);
    for (const k of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .1, 12), den); b.rotation.z = Math.PI / 2; b.rotation.y = Math.PI / 2; b.position.set(0, .3, k * .62); g.add(b); }
    box(.3, .35, 1.1, than, 0, .55, 0, g); box(.32, .14, .6, den, 0, .8, -.15, g); box(.5, .06, .06, M('#9a9ea2', .3), 0, 1, .55, g);
    const q = Math.abs(Math.sin(ry)) > .5;
    return { o: g, hw: q ? .7 : .25, hd: q ? .25 : .7 };
  },
  // thùng rác nhựa xanh có bánh
  thung_rac: (s, x, z) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g);
    box(.7, .95, .7, M('#2f7a4a', .5), 0, .48, 0, g); box(.76, .08, .76, M('#24603a', .5), 0, .98, 0, g);
    return { o: g, hw: .38, hd: .38 };
  },
  // dây phơi quần áo vắt ngang hẻm (trên cao, không va chạm); ry = 0: dây chạy theo trục z
  day_phoi: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g);
    box(.02, .02, 6, M('#3a3a40'), 0, 2.9, 0, g);
    const C = ['#c8141d', '#4f6b8a', '#f2ede0', '#e87a9a', '#6f8f5a', '#ffcf4a'];
    for (let i = 0; i < 7; i++) box(.04, .5 + (i % 3) * .12, .45, M(C[(i + kiotN) % C.length]), 0, 2.6 - (i % 3) * .06, -2.4 + i * .8, g);
    kiotN++; return { o: g, hw: 0, hd: 0, khong: true };
  },
  // bảng quảng cáo Đất Vàng trên giàn – đá vào chân để đổ về phía trước
  bang: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g);
    const piv = new THREE.Group(); g.add(piv); const leg = M('#5a5048', .5);
    for (const k of [-1, 1]) box(.12, 3.2, .12, leg, k * 1.3, 1.6, 0, piv);
    box(2.9, .1, .1, leg, 0, 1.1, 0, piv);
    const dk = M('#141218'), face = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, .08), [dk, dk, dk, dk, new THREE.MeshStandardMaterial({ map: signTex(), roughness: .7 }), M('#2a2a2e')]);
    face.position.set(0, 2.8, 0); piv.add(face);
    return { bang: { g, piv, x, z, ry, fallen: 0, t: 0, dir: 1 } };
  },
};
// làng Bến Đò: chuồng tạm của công ty (rào tre + mái tôn), con trâu, chõng tre quán chè, đống rơm
Object.assign(VAT, {
  chuong: (s, x, z) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g); const tre = M('#a88a4a');
    for (let i = -2; i <= 2; i++) { box(.1, 1.4, .1, tre, i * 1.2, .7, -1.8, g); box(.1, 1.4, .1, tre, i * 1.2, .7, 1.8, g); }
    for (const zz of [-1.8, 1.8]) for (const y of [.5, 1.1]) box(4.9, .07, .07, tre, 0, y, zz, g);
    for (const y of [.5, 1.1]) box(.07, .07, 3.6, tre, 2.4, y, 0, g);
    box(5.2, .06, 4, M('#7a8a90', .5), 0, 2.2, 0, g); for (const [cx, cz] of [[-2.5, -1.9], [2.5, -1.9], [-2.5, 1.9], [2.5, 1.9]]) box(.1, 2.2, .1, M('#5a5a5e'), cx, 1.1, cz, g);
    return { o: g, hw: 2.5, hd: 1.9 };
  },
  trau: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const da = M('#4a4a50');
    box(.7, .65, 1.5, da, 0, .85, 0, g); box(.45, .42, .55, da, 0, 1.0, .95, g);
    for (const sx of [-1, 1]) { box(.14, .55, .14, da, sx * .25, .28, .55, g); box(.14, .55, .14, da, sx * .25, .28, -.55, g); const sung = box(.5, .07, .07, M('#d8d0c0'), sx * .32, 1.28, .95, g); sung.rotation.z = sx * -.4; }
    return { o: g, hw: .5, hd: .9 };
  },
  chong: (s, x, z) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g);
    box(1.9, .45, .95, M('#c8a868'), 0, .225, 0, g); for (let i = 0; i < 7; i++) box(1.9, .03, .08, M('#a88848'), 0, .46, -.38 + i * .12, g);
    const am = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), M('#5a4a3a', .4)); am.position.set(-.5, .6, 0); g.add(am);
    for (const [cx, cz] of [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]]) box(.1, 2.3, .1, M('#a88a4a'), cx, 1.15, cz, g);
    box(3.8, .12, 2.9, M('#b89a58', 1), 0, 2.35, 0, g);
    return { o: g, hw: .95, hd: .5 };
  },
  // lều bạt xanh công ty (mái chữ A), mở phía +x
  leu: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const bat = M('#2f74a8', .9);
    for (const sz of [-1, 1]) { const m = box(3.2, .06, 1.9, bat, 0, 1.05, sz * .78, g); m.rotation.x = sz * .95; }
    box(.08, 1.9, 3.3, M('#255d88'), -1.6, .95, 0, g); box(3.3, .06, .06, M('#5a5a5e'), 0, 1.82, 0, g);
    return { o: g, hw: Math.abs(Math.sin(ry)) > .5 ? 1.4 : 1.7, hd: Math.abs(Math.sin(ry)) > .5 ? 1.7 : 1.4 };
  },
  da: (s, x, z, ry = 0) => {   // tảng đá núi
    const o = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), M('#8a8278')); o.position.set(x, .55, z); o.scale.set(1.3, .75, 1.05); o.rotation.y = ry; s.add(o);
    return { o, hw: 1.15, hd: .95 };
  },
  thong: (s, x, z) => {   // cây thông
    const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g); box(.25, 1.6, .25, M('#5a3a22'), 0, .8, 0, g);
    for (const [r, h, y] of [[1.3, 1.8, 1.9], [1, 1.5, 2.9], [.65, 1.2, 3.8]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), M('#2f5a34')); c.position.y = y; g.add(c); }
    return { o: g, hw: .35, hd: .35 };
  },
  bao_che: (s, x, z, ry = 0) => {   // chồng bao chè trong kho (như bao xi măng: trùm bị đẩy vào thì đổ đè)
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const m = M('#b8a878'), m2 = M('#a89868');
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3 - i; k++) box(.95, .5, 1.1, (i + k) % 2 ? m : m2, (k - (2 - i) / 2) * 1, .25 + i * .5, 0, g);
    return { o: g, hw: 1.5, hd: .6, xm: true };
  },
  gia_che: (s, x, z, ry = 0) => {   // giá chè cao 3 tầng
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const w = M('#6a4a30');
    for (const a of [-1.4, 1.4]) for (const b of [-.4, .4]) box(.1, 3.2, .1, w, a, 1.6, b, g);
    for (const y of [.6, 1.6, 2.6]) { box(3, .08, 1, w, 0, y, 0, g); for (let k = -1; k <= 1; k++) box(.8, .35, .6, M('#b8a878'), k * .95, y + .22, 0, g); }
    return { o: g, hw: Math.abs(Math.sin(ry)) > .5 ? .5 : 1.5, hd: Math.abs(Math.sin(ry)) > .5 ? 1.5 : .5 };
  },
  cau: (s, x, z) => {   // mặt cầu treo chạy từ x sang mép đông sân (không chắn – đi lên được), cột + dây cáp hai bên
    const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g); const L = 24, go = M('#7a5a3a'), cap = M('#3a3a40', .4);
    for (let i = 0; i < L / .5; i++) box(.4, .06, 2.6, i % 4 === 1 ? M('#6a4a30') : go, .25 + i * .5, .04, 0, g);
    for (const sz of [-1.45, 1.45]) { box(.3, 2.4, .3, M('#5a3a22'), 0, 1.2, sz, g); box(L, .05, .05, cap, L / 2, 1.05, sz, g); box(L, .04, .04, cap, L / 2, .55, sz, g);
      for (let i = 1; i < L; i += 1.5) box(.03, .5, .03, cap, i, .8, sz, g); }
    const k = new THREE.Mesh(new THREE.PlaneGeometry(L, 2.6), M('#10161c')); k.rotation.x = -Math.PI / 2; k.position.set(L / 2, .01, 0); g.add(k);   // khe sâu ngay dưới mặt cầu
    return { o: g, khong: true };
  },
  vuc: (s, x, z, ry = 0, w = 12, d = 7.6) => {   // vực sâu (khe dưới cầu treo), chắn w×d quanh (x, z); mặt tối kéo dài thêm 12 m ra ngoài mép đông sân
    const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g);
    const k = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: '#0a0e14' })); k.rotation.x = -Math.PI / 2; k.position.set(6, .015, 0); k.scale.x = 2; g.add(k);
    for (let i = -w / 2; i < w * 1.5; i += 1.2) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.45, 0), M('#6a6258')); r.position.set(i + .6, .1, (z > 0 ? -1 : 1) * (d / 2 - .5)); r.scale.y = .5; g.add(r); }
    const suong = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: '#9aa8b8', transparent: true, opacity: .12, depthWrite: false })); suong.rotation.x = -Math.PI / 2; suong.position.set(6, .05, 0); suong.scale.x = 2; g.add(suong);
    return { o: g, hw: w / 2, hd: d / 2 };
  },
  rom: (s, x, z) => {
    const o = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.8, 10), M('#d8b860')); o.position.set(x, .9, z); s.add(o);
    return { o, hw: .9, hd: .9 };
  },
});
// Bãi Gió: thùng cá ướp đá (đẩy trùm vào thì đổ đè), giàn giáo (đá đổ đè địch như bảng), hồ bơi cạn (chỉ để nhìn), ghế bành
Object.assign(VAT, {
  thung_da: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const xa = M('#2f74a8', .5), tr = M('#e8f2f6', .3);
    for (let i = 0; i < 2; i++) for (let k = 0; k < 2 - i; k++) { box(1, .6, .8, xa, (k - (1 - i) / 2) * 1.05, .3 + i * .6, 0, g); box(.9, .08, .7, tr, (k - (1 - i) / 2) * 1.05, .62 + i * .6, 0, g); }
    return { o: g, hw: 1.1, hd: .45, xm: true };
  },
  gian_giao: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g);
    const piv = new THREE.Group(); g.add(piv); const ong = M('#8a8a90', .4), van = M('#a8804a');
    for (const k of [-1.4, 0, 1.4]) box(.08, 3.6, .08, ong, k, 1.8, 0, piv);
    for (const y of [1.2, 2.4, 3.5]) { box(2.9, .07, .07, ong, 0, y, 0, piv); box(2.9, .06, .45, van, 0, y + .05, .2, piv); }
    const c = box(3.2, .06, .06, ong, 0, 1.8, 0, piv); c.rotation.z = .9;
    return { bang: { g, piv, x, z, ry, fallen: 0, t: 0, dir: 1 } };
  },
  ho_boi: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g);
    const day = new THREE.Mesh(new THREE.PlaneGeometry(7, 4), M('#7aa8b8', .6)); day.rotation.x = -Math.PI / 2; day.position.y = .02; g.add(day);
    for (const [w, d, xx, zz] of [[7.4, .2, 0, -2.1], [7.4, .2, 0, 2.1], [.2, 4.4, -3.6, 0], [.2, 4.4, 3.6, 0]]) box(w, .18, d, M('#e8e4dc'), xx, .09, zz, g);
    return { khong: true };
  },
  ghe_banh: (s, x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); const d = M('#7a2420', .6);
    box(1.2, .45, 1, d, 0, .25, 0, g); box(1.2, .8, .2, d, 0, .8, -.42, g); for (const k of [-1, 1]) box(.2, .65, 1, d, k * .55, .45, 0, g);
    return { o: g, hw: .7, hd: .6 };
  },
});
export const LOAI_VAT = Object.keys(VAT);

export function buildWorld(scene0, T) {
  // mọi thứ của sân nằm trong 1 nhóm (root) – đổi sân giữa trận (T.pha) thì bỏ nhóm cũ, dựng nhóm mới
  const scene = new THREE.Group(); scene0.add(scene);
  const S = T.san, W = S.w / 2, D = S.d / 2;
  const solids = [], props = [];
  kiotN = 0;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(S.w + 30, S.d + 30), new THREE.MeshStandardMaterial({ map: groundTex(NEN[S.nen] || NEN.dat), roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // tường xa: gạch + tôn; tường gần camera chỉ là bờ gạch thấp để không che người
  const brick = M(S.tuong === 'tre' ? '#7a6a48' : S.tuong === 'da' ? '#6a6258' : '#8a5a40'), ton = M('#6a7a80', .6), tonD = M('#55636a', .6);
  if (S.tuong === 'da') {   // núi: vách đá phía xa thay tường gạch
    const dm = M('#7a7268'); for (let x = -W; x <= W; x += 1.6) { const h = 2.5 + Math.abs(Math.sin(x * 1.7)) * 2.5; box(1.7, h, 1.2 + Math.abs(Math.sin(x)) , dm, x, h / 2, -(D + .8), scene); }
  }
  if (S.tuong === 'tre') {   // làng: bờ tre thay tường gạch
    const tr = M('#6a8a3a'); for (let x = -W; x <= W; x += .7) { const h = 3 + Math.sin(x * 7.3) * .8; box(.12, h, .12, tr, x, h / 2, -(D + .4) - Math.abs(Math.sin(x * 3.1)) * .4, scene); }
  }
  box(S.w + 1, 1.6, .4, brick, 0, .8, -(D + .2), scene);
  if (S.tuong === 'ton') for (let i = -W; i < W; i += 2) box(1.9, 1.2, .08, (i / 2) % 2 ? ton : tonD, i + 1, 2.2, -(D + .2), scene);
  box(S.w + 1, .45, .4, brick, 0, .22, D + .2, scene);
  for (const s of [-1, 1]) if (!(s > 0 && S.moDong)) box(.4, 1.6, S.d + 1, brick, s * (W + .2), .8, 0, scene);   // moDong: bỏ tường phía đông (cầu treo đi ra ngoài sân)

  for (const [loai, x, z, ry] of T.vat) {
    const r = VAT[loai](scene, x, z, ry);
    if (r.bang) props.push(r.bang); else if (!r.khong) solids.push({ x: r.x ?? x, z, hw: r.hw, hd: r.hd, o: r.o, sap: r.sap, xm: r.xm });
  }

  // biển phía đông (T.cat / T.trieu): cát ướt sẫm màu sát mép nước, mặt biển ngoài tường đông (sân nên để moDong)
  let nuoc = null;
  if (T.cat || T.trieu) {
    const x0 = T.cat?.uot ?? W - 3, wet = new THREE.Mesh(new THREE.PlaneGeometry(W - x0 + 4, S.d + 30), new THREE.MeshStandardMaterial({ color: '#c2aa7c', roughness: .45, transparent: true, opacity: .8 })); wet.rotation.x = -Math.PI / 2; wet.position.set((x0 + W + 4) / 2, .012, 0); scene.add(wet);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, S.d + 30), new THREE.MeshStandardMaterial({ color: '#3f86a8', roughness: .2, metalness: .1, transparent: true, opacity: .88 })); sea.rotation.x = -Math.PI / 2; sea.position.set(W + 30, .03, 0); scene.add(sea);
    const bot = new THREE.Mesh(new THREE.PlaneGeometry(.8, S.d + 30), M('#f4f2ec')); bot.rotation.x = -Math.PI / 2; bot.position.set(W, .04, 0); scene.add(bot);
    nuoc = { sea, bot };
  }
  const L = TROI[S.troi] || TROI.chieu;
  scene.add(new THREE.HemisphereLight(...L.hemi));
  const sun = new THREE.DirectionalLight(...L.sun); sun.position.set(-10, 18, 8); scene.add(sun);
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 16, bottom: -16, far: 50 });
  scene0.background = new THREE.Color(L.bg); scene0.fog = new THREE.Fog(L.bg, 30, 60);
  if (T.uot) { const u = new THREE.Mesh(new THREE.PlaneGeometry(S.w, S.d), new THREE.MeshStandardMaterial({ color: '#5a7a88', roughness: .15, metalness: .2, transparent: true, opacity: .28, depthWrite: false })); u.rotation.x = -Math.PI / 2; u.position.y = .015; scene.add(u); }   // sàn ướt: lớp nước bóng
  return { root: scene, solids, props, sun, W, D, nuoc };
}
