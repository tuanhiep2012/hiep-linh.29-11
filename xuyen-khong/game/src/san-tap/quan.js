/* Sân tập – một người lính (hoặc Phong): hình (painted + trang phục, gộp gopDa), tư thế theo trạng thái,
   đòn có nhịp (lấy đà · ra đòn · thu), đỡ, gạt, né, choáng (hết Trụ), ra khỏi trận; tính sát thương theo giáp, hướng, khắc chế. */
import * as THREE from 'three';
import { buildPaint } from '../render/painted.js';
import { datTuThe, nangCap } from '../vo/rig.js';
import { gopDa, gopLuoi } from '../render/gop.js';
import { mauTran, macDo, ganVK, bamCan, tocTran, HAI_TAY, lamNgua } from '../trang-phuc.js';
import { scene, nen, diaHinh, BIEN, tm } from './the-gioi.js';

const R = Math.PI / 180;
/* ---------- vũ khí: hồ sơ đánh ----------
   ho: dai (cán dài) · ngan (tay ngắn) · nang (chuỳ, rìu) · ban (cung, nỏ) · tay
   nhe/nang: [lấy đà, ra đòn, thu] (giây) · non: nửa góc vùng trúng (độ) */
export const VKP = {
  giao: { ten: 'Giáo', ho: 'dai', tam: 2.1, kieu: 'dam', sat: 13, tru: 16, nhe: [.26, .1, .3], nang: [.6, .14, .5], satN: 24, truN: 34, non: 28, nonN: 40, chanKy: 1 },
  mac: { ten: 'Mác', ho: 'dai', tam: 2.1, kieu: 'dam', sat: 14, tru: 16, nhe: [.28, .1, .3], nang: [.6, .14, .5], satN: 26, truN: 34, non: 28, nonN: 45, chanKy: 1 },
  daoDai: { ten: 'Đao dài', ho: 'dai', tam: 1.8, kieu: 'chem', sat: 15, tru: 20, nhe: [.34, .12, .36], nang: [.75, .16, .6], satN: 28, truN: 40, non: 60, nonN: 120 },
  gay: { ten: 'Gậy', ho: 'dai', tam: 1.9, kieu: 'dap', sat: 7, tru: 18, nhe: [.24, .1, .26], nang: [.55, .14, .45], satN: 14, truN: 34, non: 50, nonN: 110 },
  khienDai: { ten: 'Khiên dài + giáo', ho: 'dai', tam: 2.0, kieu: 'dam', sat: 11, tru: 14, nhe: [.32, .1, .34], nang: [.7, .14, .55], satN: 20, truN: 30, non: 25, nonN: 35, khien: 1 },
  daoTamKhi: { ten: 'Đao cẩn tam khí', ho: 'ngan', tam: 1.15, kieu: 'chem', sat: 13, tru: 15, nhe: [.19, .1, .21], nang: [.48, .12, .38], satN: 24, truN: 32, non: 60, nonN: 80 },
  guom: { ten: 'Gươm', ho: 'ngan', tam: 1.1, kieu: 'chem', sat: 12, tru: 14, nhe: [.2, .1, .22], nang: [.5, .12, .4], satN: 22, truN: 30, non: 60, nonN: 80 },
  khienDao: { ten: 'Khiên + đao', ho: 'ngan', tam: 1.0, kieu: 'chem', sat: 10, tru: 12, nhe: [.22, .1, .26], nang: [.55, .12, .45], satN: 18, truN: 28, non: 55, nonN: 70, khien: 1 },
  chuy: { ten: 'Chuỳ', ho: 'nang', tam: 1.15, kieu: 'dap', sat: 17, tru: 30, nhe: [.36, .12, .4], nang: [.75, .16, .6], satN: 30, truN: 55, non: 55, nonN: 100, phaKhien: 1 },
  riu: { ten: 'Rìu', ho: 'nang', tam: 1.15, kieu: 'chem', sat: 16, tru: 26, nhe: [.34, .12, .4], nang: [.7, .16, .6], satN: 28, truN: 48, non: 50, nonN: 90, phaKhien: 1 },
  no: { ten: 'Nỏ', ho: 'ban', tam: 16, ban: 'ten', sat: 22, nap: 2.4, xuyenGiap: 1, kieu: 'dam', tru: 10, nhe: [.3, .1, .3], non: 20 },
  cung: { ten: 'Cung', ho: 'ban', tam: 18, ban: 'ten', sat: 11, nap: 1.5, kieu: 'dam', tru: 6, nhe: [.3, .1, .3], non: 20 },
  khong: { ten: 'Tay không', ho: 'tay', tam: .85, kieu: 'dap', sat: 6, tru: 9, nhe: [.18, .08, .2], nang: [.45, .1, .35], satN: 12, truN: 20, non: 50, nonN: 60 },
};
// giáp giảm sát thương theo kiểu đòn (GDD §3): [chém, đâm, đập, tên, tốc độ]
const GIAP = [[0, 0, 0, 0, 1], [.25, .15, .1, .3, .95], [.45, .3, .15, .55, .9], [.55, .4, .2, .65, .85]];
const KI = { chem: 0, dam: 1, dap: 2, ten: 3 };

/* ---------- tư thế (độ) ---------- */
const T = {
  dai: { the: { hong: [4, -12, 0], nguc: [0, -8, 0], vaiP: [-18, 0, -14], khuyuP: [-62, 0, 0], vaiT: [-62, 0, 18], khuyuT: [-38, 0, 0], duiP: [-12, 0, 0], goiP: [14, 0, 0], duiT: [8, 0, 0], goiT: [6, 0, 0] },
    da: { hong: [0, -28, 0], nguc: [0, -12, 0], vaiP: [0, 0, -14], khuyuP: [-85, 0, 0], vaiT: [-45, 0, 18], khuyuT: [-65, 0, 0], duiP: [-20, 0, 0], goiP: [25, 0, 0], duiT: [12, 0, 0], goc: [0, -.12, 0] },
    ra: { hong: [10, 6, 0], nguc: [10, 0, 0], vaiP: [-78, 0, -8], khuyuP: [-8, 0, 0], vaiT: [-82, 0, 10], khuyuT: [-18, 0, 0], duiP: [-38, 0, 0], goiP: [34, 0, 0], duiT: [22, 0, 0], goc: [0, .28, 0] },
    daN: { hong: [0, -55, 0], nguc: [-5, -20, 0], vaiP: [-55, 0, -55], khuyuP: [-35, 0, 0], vaiT: [-75, 0, 35], khuyuT: [-50, 0, 0], duiP: [-15, 0, 0], goiP: [30, 0, 0], duiT: [15, 0, 0], goiT: [20, 0, 0], goc: [-.06, 0, 0] },
    raN: { hong: [8, 50, 0], nguc: [12, 20, 0], vaiP: [-85, 0, 25], khuyuP: [-10, 0, 0], vaiT: [-70, 0, -10], khuyuT: [-20, 0, 0], duiP: [-40, 0, 0], goiP: [40, 0, 0], duiT: [25, 0, 0], goc: [-.04, .3, 0] },
    do: { hong: [0, -5, 0], vaiP: [-60, 0, -30], khuyuP: [-95, 0, 0], vaiT: [-95, 0, 30], khuyuT: [-70, 0, 0], duiP: [-18, 0, 0], goiP: [22, 0, 0], duiT: [12, 0, 0], goiT: [10, 0, 0] } },
  ngan: { the: { hong: [4, -10, 0], vaiP: [-40, 0, -18], khuyuP: [-60, 0, 0], vaiT: [-62, 0, 26], khuyuT: [-75, 0, 0], duiP: [-12, 0, 0], goiP: [14, 0, 0], duiT: [8, 0, 0], goiT: [6, 0, 0] },
    da: { hong: [0, -28, 0], nguc: [0, -12, 0], vaiP: [-155, 0, -45], khuyuP: [-70, 0, 0], vaiT: [-55, 0, 30], khuyuT: [-80, 0, 0], duiP: [-16, 0, 0], goiP: [20, 0, 0] },
    ra: { hong: [8, 28, 0], nguc: [10, 12, 0], vaiP: [-55, 0, 15], khuyuP: [-10, 0, 0], vaiT: [-45, 0, 30], khuyuT: [-80, 0, 0], duiP: [-36, 0, 0], goiP: [32, 0, 0], duiT: [20, 0, 0], goc: [0, .18, 0] },
    daN: { hong: [-4, -10, 0], nguc: [-15, 0, 0], vaiP: [-175, 0, -10], khuyuP: [-95, 0, 0], vaiT: [-50, 0, 30], khuyuT: [-80, 0, 0], duiP: [-10, 0, 0], goiP: [20, 0, 0] },
    raN: { hong: [14, 0, 0], nguc: [28, 0, 0], vaiP: [-35, 0, 0], khuyuP: [-5, 0, 0], vaiT: [-40, 0, 30], khuyuT: [-70, 0, 0], duiP: [-45, 0, 0], goiP: [45, 0, 0], duiT: [22, 0, 0], goc: [-.06, .22, 0] },
    do: { hong: [0, -5, 0], vaiP: [-55, 0, -25], khuyuP: [-85, 0, 0], vaiT: [-88, 0, 8], khuyuT: [-45, 0, 0], duiP: [-18, 0, 0], goiP: [22, 0, 0], duiT: [12, 0, 0], goiT: [10, 0, 0] } },
  nang: { the: { hong: [4, -10, 0], vaiP: [-30, 0, -14], khuyuP: [-72, 0, 0], vaiT: [-30, 0, 18], khuyuT: [-60, 0, 0], duiP: [-12, 0, 0], goiP: [14, 0, 0], duiT: [8, 0, 0], goiT: [6, 0, 0] },
    da: { hong: [0, -30, 0], nguc: [-8, -10, 0], vaiP: [-165, 0, -30], khuyuP: [-55, 0, 0], vaiT: [-40, 0, 30], khuyuT: [-40, 0, 0], duiP: [-12, 0, 0], goiP: [18, 0, 0] },
    ra: { hong: [10, 22, 0], nguc: [22, 8, 0], vaiP: [-45, 0, 0], khuyuP: [-10, 0, 0], vaiT: [-30, 0, 30], khuyuT: [-50, 0, 0], duiP: [-38, 0, 0], goiP: [36, 0, 0], duiT: [20, 0, 0], goc: [0, .2, 0] },
    daN: { hong: [-6, 0, 0], nguc: [-20, 0, 0], vaiP: [-185, 0, 0], khuyuP: [-45, 0, 0], vaiT: [-170, 0, 10], khuyuT: [-50, 0, 0], duiP: [-8, 0, 0], goiP: [16, 0, 0] },
    raN: { hong: [18, 0, 0], nguc: [36, 0, 0], vaiP: [-25, 0, 0], khuyuP: [-5, 0, 0], vaiT: [-30, 0, 10], khuyuT: [-10, 0, 0], duiP: [-55, 0, 0], goiP: [60, 0, 0], duiT: [25, 0, 0], goiT: [10, 0, 0], goc: [-.14, .22, 0] },
    do: { hong: [0, -5, 0], vaiP: [-70, 0, -30], khuyuP: [-95, 0, 0], vaiT: [-80, 0, 30], khuyuT: [-90, 0, 0], duiP: [-18, 0, 0], goiP: [22, 0, 0], duiT: [12, 0, 0], goiT: [10, 0, 0] } },
  ban: { the: { vaiP: [-20, 0, -10], khuyuP: [-55, 0, 0], vaiT: [-45, 0, 14], khuyuT: [-40, 0, 0], duiP: [-8, 0, 0], goiP: [10, 0, 0] },
    ngam: { hong: [0, -20, 0], vaiP: [-82, 0, -10], khuyuP: [-30, 0, 0], vaiT: [-88, 0, 12], khuyuT: [-15, 0, 0], dau: [0, 15, 0], duiP: [-14, 0, 0], goiP: [16, 0, 0], duiT: [10, 0, 0] },
    ngamCung: { hong: [0, -70, 0], vaiT: [-90, 0, 0], khuyuT: [0, 0, 0], vaiP: [-90, 0, -40], khuyuP: [-130, 0, 0], dau: [0, 60, 0], duiP: [-14, 0, 0], goiP: [16, 0, 0], duiT: [10, 0, 0] },
    do: { vaiP: [-60, 0, -30], khuyuP: [-95, 0, 0], vaiT: [-95, 0, 30], khuyuT: [-70, 0, 0], duiP: [-18, 0, 0], goiP: [22, 0, 0] } },
};
T.tay = { ...T.ngan, the: { hong: [4, -10, 0], vaiP: [-55, 0, -20], khuyuP: [-110, 0, 0], vaiT: [-60, 0, 20], khuyuT: [-110, 0, 0], duiP: [-12, 0, 0], goiP: [14, 0, 0], duiT: [8, 0, 0] } };
const CHUNG = {
  trung: { hong: [-10, 0, 0], nguc: [-22, 0, 0], dau: [-18, 0, 0], vaiP: [-30, 0, -30], vaiT: [-30, 0, 30], khuyuP: [-40, 0, 0], khuyuT: [-40, 0, 0], duiP: [10, 0, 0], goiP: [20, 0, 0], duiT: [-20, 0, 0], goiT: [20, 0, 0], goc: [0, -.15, 0] },
  cho: { hong: [25, 0, 0], nguc: [22, 0, 0], dau: [25, 0, 0], vaiP: [-10, 0, -35], vaiT: [-10, 0, 35], khuyuP: [-20, 0, 0], khuyuT: [-20, 0, 0], duiP: [-60, 0, 0], goiP: [95, 0, 0], duiT: [-5, 0, 0], goiT: [25, 0, 0], goc: [-.28, 0, 0] },
  nga: { hong: [-80, 0, 0], nguc: [-5, 0, 0], vaiP: [-150, 0, -40], vaiT: [-150, 0, 40], khuyuP: [-30, 0, 0], khuyuT: [-30, 0, 0], duiP: [-20, 0, 0], goiP: [30, 0, 0], duiT: [-40, 0, 0], goiT: [60, 0, 0], goc: [-.72, -.3, 0] },
  ra: { hong: [0, 0, 0], nguc: [12, 0, 0], dau: [15, 0, 0], vaiP: [-155, 0, -25], vaiT: [-155, 0, 25], khuyuP: [-30, 0, 0], khuyuT: [-30, 0, 0], duiP: [-90, 0, -20], goiP: [95, 0, 0], duiT: [-90, 0, 20], goiT: [95, 0, 0], goc: [-.52, 0, 0] },
  ne: { hong: [32, 0, 0], nguc: [20, 0, 0], dau: [10, 0, 0], vaiP: [-50, 0, -30], vaiT: [-50, 0, 30], khuyuP: [-80, 0, 0], khuyuT: [-80, 0, 0], duiP: [-75, 0, 0], goiP: [105, 0, 0], duiT: [-25, 0, 0], goiT: [70, 0, 0], goc: [-.38, 0, 0] },
  ho: { hong: [-6, 0, 0], nguc: [-14, 0, 0], dau: [-22, 0, 0], vaiP: [-170, 0, -20], khuyuP: [-10, 0, 0], vaiT: [-30, 0, 40], khuyuT: [-60, 0, 0], duiP: [-20, 0, -10], goiP: [20, 0, 0], duiT: [15, 0, 10] },
  ngua: { hong: [12, 0, 0], vaiP: [-40, 0, -10], khuyuP: [-55, 0, 0], vaiT: [-45, 0, 12], khuyuT: [-60, 0, 0], duiP: [-82, 0, -30], goiP: [88, 0, 0], duiT: [-82, 0, 30], goiT: [88, 0, 0] },
  phi: { hong: [26, 0, 0], nguc: [8, 0, 0], dau: [-20, 0, 0], vaiP: [-80, 0, -10], khuyuP: [-20, 0, 0], vaiT: [-70, 0, 12], khuyuT: [-40, 0, 0], duiP: [-70, 0, -32], goiP: [100, 0, 0], duiT: [-70, 0, 32], goiT: [100, 0, 0] },
};
const KH = ['hong', 'nguc', 'dau', 'vaiP', 'khuyuP', 'coTayP', 'vaiT', 'khuyuT', 'coTayT', 'duiP', 'goiP', 'chanP', 'duiT', 'goiT', 'chanT'];
const Z3 = [0, 0, 0];
function tron(A, B, t) {
  const o = {};
  for (const k of KH) { const a = A[k] || Z3, b = B[k] || Z3; o[k] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  const a = A.goc || Z3, b = B.goc || Z3; o.goc = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  return o;
}
const rad = (P) => { const o = {}; for (const k of KH) o[k] = P[k].map((v) => v * R); o.goc = [P.goc[0], P.goc[1], P.goc[2] * R]; return o; };
const em = (t) => t * t * (3 - 2 * t);

/* ---------- sự kiện ---------- */
const NGHE = {};
export const nghe = (ten, fn) => (NGHE[ten] ||= []).push(fn);
export const phat = (ten, d) => (NGHE[ten] || []).forEach((f) => f(d));
export const QUAN = [];   // mọi người trên sân

/* ---------- cờ hiệu rời (cầm sau lưng, rơi được) ---------- */
export function lamCo(mau) {
  const g = new THREE.Group(), mg = tm('#4a3020');
  const can = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1.6, 5), mg); can.position.y = .8; g.add(can);
  const vai = new THREE.Mesh(new THREE.PlaneGeometry(.42, .32, 6, 1), tm(mau, { side: THREE.DoubleSide })); vai.position.set(-.21, 1.42, 0); vai.rotation.y = Math.PI / 2; g.add(vai);
  const tua = new THREE.Mesh(new THREE.ConeGeometry(.05, .12, 6), tm('#b23a2c')); tua.position.y = 1.62; tua.rotation.x = Math.PI; g.add(tua);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  g.userData.vai = vai; return g;
}
export function coBayRieng(g, t) { const q = g.userData.vai.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) + .21; q.setZ(i, Math.sin(x * 9 - t * 6) * .05 * x * 3); } q.needsUpdate = true; }

/* ---------- vòng dưới chân + thanh máu ---------- */
const VONG_G = new THREE.RingGeometry(.42, .52, 20).rotateX(-Math.PI / 2);
const BAR_G = new THREE.PlaneGeometry(.6, .06);

/* ---------- tạo lính ---------- */
let soId = 0;
/* dựng hình một người (dùng cho trận và cho túi đồ: ảnh giáp, Phong 3D ở trang Trang bị) */
export function dungHinh({ look, D, vk2 = null, lung = null }) {
  const L = { ...mauTran(look, D), hs: tocTran(D, look.hs), ...(D.chan === 'dat' ? { shoes: look.skin } : {}) };
  const rig = buildPaint(L), J = nangCap(rig);
  macDo(rig, L, { ...D, vk: 'khong', coLung: undefined });
  const vkTay = {};
  for (const k of [D.vk, vk2].filter(Boolean)) { const gs = ganVK(rig, L, k, 'tay'); gs.forEach((g) => g.traverse((o) => { if (o.isMesh) o.renderOrder = 1; })); vkTay[k] = gs; }
  const vkLung = lung ? ganVK(rig, L, lung, 'lung') : [];
  vkLung.forEach((g) => g.traverse((o) => { if (o.isMesh) o.renderOrder = 1; }));
  gopDa(rig.g, THREE);
  for (const g of [...Object.values(vkTay).flat(), ...vkLung]) { g.traverse((o) => { if (o.isMesh) o.renderOrder = 0; }); gopLuoi(g, THREE); }
  rig.vkTay = HAI_TAY.has(D.vk) ? vkTay[D.vk]?.[0] : null;
  return { L, rig, J, vkTay };
}
/* tư thế đứng thủ theo vũ khí (radian), cho hình ngoài trận */
export const tuTheDung = (vk) => rad(tron((T[VKP[vk]?.ho] || T.ngan).the, (T[VKP[vk]?.ho] || T.ngan).the, 0));
export function taoQuan({ look, D, phe, ten = '', vk2 = null, giap = 0, skill = .4, hp = 60, tru = 50, ky = null, la = 0 }) {
  const L = { ...mauTran(look, D), hs: tocTran(D, look.hs), ...(D.chan === 'dat' ? { shoes: look.skin } : {}) };
  const rig = buildPaint(L), J = nangCap(rig);
  macDo(rig, L, { ...D, vk: 'khong', coLung: undefined });
  const vkTay = {};
  for (const k of [D.vk, vk2].filter(Boolean)) {
    const gs = ganVK(rig, L, k, 'tay');
    gs.forEach((g) => g.traverse((o) => { if (o.isMesh) o.renderOrder = 1; }));
    vkTay[k] = gs;
  }
  gopDa(rig.g, THREE);
  for (const gs of Object.values(vkTay)) gs.forEach((g) => { g.traverse((o) => { if (o.isMesh) o.renderOrder = 0; }); gopLuoi(g, THREE); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); });
  rig.g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const root = new THREE.Group(), off = new THREE.Group(), pivot = new THREE.Group(); root.add(off); off.add(pivot); pivot.add(rig.g); scene.add(root);
  const vong = new THREE.Mesh(VONG_G, new THREE.MeshBasicMaterial({ color: phe === 'ta' ? '#5ec4a0' : '#d0523a', transparent: true, opacity: .55, depthWrite: false })); vong.position.y = .04; root.add(vong);
  const bar = new THREE.Group(), bn = new THREE.Mesh(BAR_G, new THREE.MeshBasicMaterial({ color: '#221c19', depthTest: false, transparent: true, opacity: .7 })), bf = new THREE.Mesh(BAR_G, new THREE.MeshBasicMaterial({ color: phe === 'ta' ? '#5ec4a0' : '#e0553a', depthTest: false }));
  bn.renderOrder = bf.renderOrder = 10; bf.position.z = .001; bar.add(bn, bf); bar.position.y = 2.15; bar.visible = false; scene.add(bar);
  const u = {
    id: ++soId, ten, phe, la, root, off, pivot, rig, J, L, D, vkTay, vk: D.vk, vk2, P: VKP[D.vk] || VKP.khong, giap, skill,
    hp, hpMax: hp, the: 100, tru, truMax: tru, khi: 0, huong: 0, vt: new THREE.Vector3(), st: 'tudo', stT: 0, atk: null, doT0: -9,
    iframe: 0, napT: 0, chamT: 9, dangDi: 0, buocT: 0, mucTieu: null, ngu: null, bar, bf, vong, ky: null, sauHit: 9, ngam: null,
  };
  for (const [k, gs] of Object.entries(vkTay)) gs.forEach((g) => (g.visible = k === u.vk));
  rig.vkTay = HAI_TAY.has(u.vk) ? vkTay[u.vk]?.[0] : null;
  if (ky) lenNgua(u, ky);
  QUAN.push(u);
  u.day = [0, 0]; u.sang = 0; u.daMat = [];   // văng lùi, nháy sáng khi trúng (san-tap.js)
  rig.g.traverse((o) => { if (o.isSkinnedMesh && o.material.customProgramCacheKey?.().startsWith?.('gopDa')) u.daMat.push(o.material); });
  return u;
}
export function doiVK(u) {
  if (!u.vk2 || u.st !== 'tudo') return;
  [u.vk, u.vk2] = [u.vk2, u.vk]; u.P = VKP[u.vk];
  for (const [k, gs] of Object.entries(u.vkTay)) gs.forEach((g) => (g.visible = k === u.vk));
  u.rig.vkTay = HAI_TAY.has(u.vk) ? u.vkTay[u.vk][0] : null;
}
export function lenNgua(u, kieu) {
  const ng = lamNgua(kieu, kieu === 'tran'); u.root.add(ng.g); ng.cho.add(u.off);
  const k = 1 / ng.S; u.off.scale.setScalar(k); u.off.position.set(0, (-.92 * (1 + (u.L.h - 1) * 1.8) + .02) * k, -.04 * k); u.ky = { ng, k, xung: null };
}
export function xuongNgua(u) {
  if (!u.ky) return; const ng = u.ky.ng; u.root.remove(ng.g); u.root.add(u.off); u.off.scale.setScalar(1); u.off.position.set(0, 0, 0); u.ky = null;
  // ngựa chạy đi
  const w = ng.g; w.position.copy(u.root.position); w.rotation.y = u.huong + Math.PI; scene.add(w); NGUA_CHAY.push({ ng, t: 0 });
}
const NGUA_CHAY = [];

export const songSot = (u) => u.st !== 'ra';
export const huongToi = (u) => new THREE.Vector3(Math.sin(u.huong), 0, Math.cos(u.huong));
export const kc = (a, b) => Math.hypot(a.root.position.x - b.root.position.x, a.root.position.z - b.root.position.z);
export function quayVe(u, x, z, max = 99) {
  const want = Math.atan2(x - u.root.position.x, z - u.root.position.z);
  let d = want - u.huong; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
  u.huong += Math.max(-max, Math.min(max, d));
}
/* cộng Khí: mọi nguồn đều nhân hệ số nạp (điểm cộng Khí +4%/điểm) */
export function themKhi(u, n) { u.khi = Math.min(100, u.khi + n * (u.khiK || 1)); }
export function datTT(u, st) { u.st = st; u.stT = 0; }

/* ---------- hành động ---------- */
export function danh(u, nang = false) {
  if (u.st === 'vung' && u.atk && !u.atk.ban && u.la === 1) { u.dem = nang ? 'nang' : 'nhe'; return false; }   // bấm sớm: nhớ để nối chuỗi
  if (u.st !== 'tudo' && u.st !== 'do') return false;
  if (u.P.ho === 'ban') return ban(u);
  const cost = u.mienThe ? 0 : (nang ? 22 : 10) * (u.theK || 1); if (u.the < cost * .5) return false;
  u.mienThe = false;
  u.the -= cost; const P = u.P, H = T[P.ho] || T.ngan, nh = P.nhe, ng = P.nang;
  let a;
  if (!nang && u.phanT > 0 && songSot(u.phanDich) && kc(u, u.phanDich) < P.tam + 1.5) {   // phản đòn sau khi gạt
    const v = u.phanDich; quayVe(u, v.root.position.x, v.root.position.z);
    a = { nang: true, pha: [.12, .08, .28], da: H.da, ra: H.raN, m: { mot1: v, satK: 1.5, truK: 3 }, ten: 'Phản!' };
    u.phanT = 0;
  } else if (u.chuoiT > 0 && u.la !== 3) {
    const n = u.chuoi;
    if (nang && (u.la === 1 || u.la === 2 || u.tuong)) a = KET_DON[n](P, H);
    else if (!nang) a = NHIP[(n + 1) % 3](P, H);
  }
  a ??= nang ? { nang: true, pha: ng, da: H.daN, ra: H.raN } : NHIP[0](P, H);
  u.atk = { hit: false, dich: u.mucTieu, mi: 0, daTrung: new Set(), ...a };
  u.chuoiT = 0; datTT(u, 'vung'); phat('lay-da', u);
  if (a.ten) phat('ket', { u, ten: a.ten });
  return true;
}

/* ---------- chuỗi đòn, kết đòn, chiêu Khí (GDD §4) ---------- */
const lat = (P) => ({ ...P, hong: P.hong && [P.hong[0], -P.hong[1], P.hong[2]], nguc: P.nguc && [P.nguc[0], -P.nguc[1], P.nguc[2]], goc: P.goc && [P.goc[0], P.goc[1], P.goc[2]] });
const nhan = (p, k) => p.map((x) => x * k);
// 3 nhịp nhẹ: chém xuôi, chém ngược (xoay thân chiều kia, nhanh hơn), nhịp 3 dồn sức + lướt tới
const NHIP = [
  (P, H) => ({ nang: false, pha: P.nhe, da: H.da, ra: H.ra, nhip: 0 }),
  (P, H) => ({ nang: false, pha: nhan(P.nhe, .88), da: lat(H.da), ra: lat(H.ra), nhip: 1 }),
  (P, H) => ({ nang: false, pha: [P.nhe[0] * 1.3, P.nhe[1], P.nhe[2] * 1.2], da: H.daN, ra: H.raN, nhip: 2, m: { satK: 1.35, truK: 1.7, lao: .8 } }),
];
// kết đòn = bấm nặng ngay sau nhịp 1 / 2 / 3; tên theo họ vũ khí
export const KET_TEN = { dai: ['Quét ngang', 'Hất cán', 'Đâm xuyên'], ngan: ['Xoay chém', 'Hất khiên', 'Bổ dọc'], nang: ['Quật vòng', 'Thúc cán', 'Nện'], tay: ['Quét chân', 'Húc vai', 'Quật ngã'] };
const KET_DON = [
  (P, H) => ({ nang: true, pha: [.28, .3, .42], da: H.da, ra: H.ra, ten: KET_TEN[P.ho]?.[0], m: { xoay: 1, quanh: true, satK: .85, truK: 1.2, nga: 'nhe', dayK: .6 } }),
  (P, H) => ({ nang: true, pha: nhan(P.nang, .85), da: H.daN, ra: H.raN, ten: KET_TEN[P.ho]?.[1], m: { lao: 1.4, satK: .9, truK: 2.4 } }),
  (P, H) => ({ nang: true, pha: [P.nang[0] * .9, .14, .6], da: H.daN, ra: H.raN, ten: KET_TEN[P.ho]?.[2], m: { aoe: 1.9, nga: true, satK: 1.1, truK: 1.8, nhay: .35, rung: 1 } }),
];
// chiêu tiêu Khí (phím R), mỗi nhóm vũ khí một chiêu
export const CHIEU = {
  xong: { ten: 'Xông đâm', vk: ['giao', 'mac', 'khienDai'], mo: 'lao 5 m đâm xuyên cả hàng, quật ngã' },
  quet: { ten: 'Phong ba quét', vk: ['daoDai', 'gay'], mo: 'xoay hai vòng quét quanh mình' },
  tram: { ten: 'Liên trảm', vk: ['guom', 'khienDao', 'daoTamKhi'], mo: 'năm nhát liền vào một tên, nhát cuối làm choáng' },
  nen: { ten: 'Nện đất', vk: ['chuy', 'riu'], mo: 'nhảy lên nện, mọi kẻ quanh 3 m ngã' },
  quat: { ten: 'Quật hổ', vk: ['khong'], mo: 'túm một tên quật xuống đất' },
  tenBa: { ten: 'Tên liên châu', vk: ['no', 'cung'], mo: 'bắn liền ba phát vào ba tên' },
};
export const GIA_CHIEU = 50;
export const chieuCua = (vk) => Object.keys(CHIEU).find((k) => CHIEU[k].vk.includes(vk));
export function chieu(u) {
  const k = chieuCua(u.vk); if (!k || u.khi < GIA_CHIEU || (u.st !== 'tudo' && u.st !== 'do') || u.ky) return false;
  const P = u.P, H = T[P.ho] || T.ngan, f = huongToi(u);
  const truoc = (r, cos) => QUAN.filter((v) => v.phe !== u.phe && songSot(v) && kc(u, v) < r && ((v.root.position.x - u.root.position.x) * f.x + (v.root.position.z - u.root.position.z) * f.z) / (kc(u, v) || 1) > cos).sort((a, b) => kc(u, a) - kc(u, b));
  let a;
  if (k === 'xong') a = { pha: [.2, .45, .35], da: H.daN, ra: H.ra, moc: [.2, .29, .38, .47, .56, .64], m: { lao: 5.5, laoTu: .2, mot: true, tam: 1.2, nonDeg: 75, satK: 1.3, truK: 1.5, nga: true } };
  if (k === 'quet') a = { pha: [.22, .72, .4], da: H.da, ra: H.ra, moc: [.32, .5, .68, .86], m: { xoay: 2, quanh: true, tam: P.tam + .8, satK: .55, truK: .8, ngaCuoi: true, dayK: .15 } };
  if (k === 'tram') { const v = u.mucTieu || truoc(3, .3)[0]; if (v) quayVe(u, v.root.position.x, v.root.position.z); a = { pha: [.12, .72, .35], da: H.da, ra: H.ra, moc: [.12, .27, .42, .57, .74], m: { mot1: v, satK: .55, truK: .6, choangCuoi: true, theo: v, xenKe: true, dayK: .15 } }; }
  if (k === 'nen') a = { pha: [.5, .12, .7], da: H.daN, ra: H.raN, m: { aoe: 3.2, aoeTai: true, nga: true, satK: 1.1, truK: 2, nhay: .7, rung: 2 } };
  if (k === 'quat') { const v = truoc(1.6, -.2)[0]; a = { pha: [.25, .2, .45], da: H.daN, ra: H.raN, m: { mot1: v, satK: 2.2, truK: 3, nga: true, rung: 1 } }; }
  if (k === 'tenBa') { const ds = truoc(18, .5); a = { ban: true, pha: [.15, .6, .3], ban3: ds.length ? ds : [u.mucTieu].filter(Boolean), moc: [.15, .35, .55], m: { ban: true } }; }
  u.khi -= GIA_CHIEU; u.atk = { nang: true, hit: false, dich: u.mucTieu, mi: 0, daTrung: new Set(), chieu: k, ten: CHIEU[k].ten, ...a };
  u.chuoiT = 0; u.iframe = Math.max(u.iframe, .25); datTT(u, 'vung'); phat('chieu', { u, k, ten: CHIEU[k].ten }); return true;
}
/* giặc: vung giả (lấy đà rồi thu, không trúng) – nhử đối thủ gạt hụt */
export function giaDon(u) {
  if (u.st !== 'tudo' && u.st !== 'do') return false;
  const H = T[u.P.ho] || T.ngan; u.atk = { gia: true, nang: false, pha: [.3, 0, .22], moc: [], da: H.da, ra: H.da, hit: false, mi: 0, daTrung: new Set() };
  datTT(u, 'vung'); phat('lay-da', u); return true;
}
/* lính khiên: thúc khiên đẩy lùi, phá Trụ mạnh (khắc người đỡ mãi) */
export function dayKhien(u, v) {
  if ((u.st !== 'tudo' && u.st !== 'do') || !v) return false;
  const H = T[u.P.ho] || T.ngan; u.the -= 12;
  u.atk = { nang: false, pha: [.3, .08, .38], da: H.do || H.da, ra: H.ra, ten: 'Đẩy khiên', hit: false, mi: 0, daTrung: new Set(), dich: v, m: { mot1: v, satK: .25, truK: 2.6, dayK: 1.8 } };
  datTT(u, 'vung'); phat('lay-da', u); phat('ket', { u, ten: 'Đẩy khiên' }); return true;
}
function hetDon(u) {
  const a = u.atk; u.atk = null; u.off.rotation.y = 0;
  if (a && a.nhip !== undefined) { u.chuoi = a.nhip; u.chuoiT = .6; } else u.chuoiT = 0;
  datTT(u, 'tudo'); if (u.P.ho === 'ban' && !a?.chieu) u.napT = u.P.nap;
}
export function ban(u) {
  if (u.napT > 0 || (u.st !== 'tudo' && u.st !== 'do')) return false;
  u.atk = { ban: true, pha: [.55, .05, .35], hit: false, dich: u.mucTieu }; datTT(u, 'vung'); return true;
}
export function ne(u, dx, dz) {
  if (u.st === 'ra' || u.st === 'nga' || u.st === 'cho' || u.the < 12 || u.ky) return false;
  if (u.st === 'vung' && u.atk && u.stT > u.atk.pha[0]) return false;   // đang ra đòn thì không né được
  u.the -= 20; const l = Math.hypot(dx, dz) || 1;
  if (!dx && !dz) { dx = -Math.sin(u.huong); dz = -Math.cos(u.huong); }
  u.neV = [dx / Math.hypot(dx, dz), dz / Math.hypot(dx, dz)]; u.iframe = .3; datTT(u, 'ne'); phat('ne', u); return true;
}
export function doDon(u, giu) {
  if (giu) { if (u.st === 'tudo' && !u.ky) { datTT(u, 'do'); u.doT0 = DONG_HO.t; } }
  else if (u.st === 'do') datTT(u, 'tudo');
}
export function ho(u) { if (u.st !== 'tudo' || u.ky) return false; datTT(u, 'ho'); return true; }
export const DONG_HO = { t: 0 };

/* ---------- trúng đòn ---------- */
function truocMat(def, att, cos = .2) {
  const f = huongToi(def), dx = att.root.position.x - def.root.position.x, dz = att.root.position.z - def.root.position.z, l = Math.hypot(dx, dz) || 1;
  return (f.x * dx + f.z * dz) / l > cos;
}
export function nhanDon(att, def, { nang = false, ten = false, sat, tru, kieu, xuyenGiap = false, ky = false } = {}) {
  if (!songSot(def) || def.st === 'nga') return 'truot';
  if (def.iframe > 0) { if (def.st === 'ne') phat('ne-trung', def); return 'ne'; }
  const dangCho = def.st === 'cho';
  const P = att?.P || VKP.khong;
  sat ??= nang ? P.satN : P.sat; tru ??= nang ? P.truN : P.tru; kieu ??= ten ? 'ten' : P.kieu;
  const mat = att ? truocMat(def, att) : true, sau = att ? !truocMat(def, att, -.35) : false;
  // đỡ / gạt (chỉ đòn thường, trước mặt)
  if (def.st === 'do' && mat && !nang) {
    if (!ten && att && DONG_HO.t - def.doT0 < (def.gatCua || .2)) {   // gạt
      att.tru -= 38; themKhi(def, 12); def.the = Math.min(def.theMax || 100, def.the + 10);
      day(att, def, 3.5); def.phanT = .55; def.phanDich = att; phat('gat', { att, def }); if (att.tru <= 0) choang(att); else { datTT(att, 'trung'); att.stT = -.25; }
      return 'gat';
    }
    const kh = def.P.khien ? .55 : 1;
    def.tru -= tru * kh * (ten ? .4 : 1); def.the -= 8; if (att && !ten) { day(def, att, 1.2); day(att, def, .6); } phat('do', { att, def });
    if (def.tru <= 0) choang(def);
    return 'do';
  }
  let k = 1;
  if (sau) k *= 1.5;
  if (def.st === 'cho') k *= 1.6;
  const ngu = def.ngu;
  if (ngu?.doiHinh === 'hangKhien' && ngu.trongHang > .55 && mat && !nang && !(att?.P.phaKhien)) k *= def.P.khien ? .3 : ten ? .3 : .7;
  if (ten && ngu?.doiHinh === 'tan') k *= .6;
  if (att?.ngu) k *= att.ngu.sk < 30 ? .75 : att.ngu.sk > 70 ? 1.1 : 1;
  if (att?.P.chanKy && def.ky) k *= 1.5;
  if (att?.satK !== undefined) k *= att.satK;
  if (def.la === 1) k *= .6;   // nhân vật chính chịu đòn tốt hơn (GDD §3)
  const o = { k: 1, truK: 1, kieu, nang, ten };   // móc cho cấp / đồ (tien.js)
  att?.satFn?.(att, def, o); def.giapFn?.(def, att, o); k *= o.k;
  const G = GIAP[def.giap] || GIAP[0]; k *= 1 - G[KI[kieu]] * (xuyenGiap || o.xuyen ? .4 : 1);
  const dmg = sat * k;
  def.hp -= dmg; def.tru -= tru * o.truK * (sau ? 1.4 : 1); def.sauHit = 0;
  if (def.batTu) { def.hp = Math.max(def.hp, 1); def.tru = Math.max(def.tru, def.batTu === 2 ? 1 : -1); }
  if (def.ky && (nang || att?.P.chanKy) && Math.random() < (nang ? .8 : .25)) { xuongNgua(def); choang(def); phat('nga-ngua', def); }
  if (att && !ten) day(def, att, (nang ? 5.5 : sau ? 3 : 1.8) * (att.atk?.m?.dayK ?? 1));
  def.sang = nang ? 1 : .7;
  phat('trung', { att, def, dmg, nang, sau, ten });
  if (def.hp <= 0) { if (att && !ten) day(def, att, nang ? 4 : 2.5); raKhoi(def, att); return 'ha'; }
  if (dangCho) { datTT(def, 'nga'); def.iframe = 1.7; def.tru = def.truMax * .5; phat('quat', { v: def }); }   // bị đánh lúc choáng: ngã, không khoá đòn liên tiếp
  else if (def.tru <= 0) choang(def);
  else if (def.st !== 'vung' || nang || sau || def.P.ho === 'ban') { datTT(def, 'trung'); def.atk = null; }
  return 'trung';
}
/* văng lùi theo hướng kẻ đánh → người bị đánh */
export function day(u, att, luc) {
  if (!att || !u) return; const dx = u.root.position.x - att.root.position.x, dz = u.root.position.z - att.root.position.z, l = Math.hypot(dx, dz) || 1;
  const k = u.ky ? .35 : u.tuong ? .5 : u.la === 1 ? .6 : 1; u.day[0] += dx / l * luc * k; u.day[1] += dz / l * luc * k;
}
export function choang(u) { u.tru = 0; u.atk = null; datTT(u, 'cho'); phat('choang', u); }
export function quatNga(u, att) { if (!songSot(u)) return; u.hp -= 12; u.atk = null; if (u.hp <= 0) return raKhoi(u, att); if (u.chanVung) { datTT(u, 'trung'); return; } datTT(u, 'nga'); }
export function raKhoi(u, att, bat = false) {
  if (u.ky) xuongNgua(u);
  u.hp = 0; u.atk = null; datTT(u, 'ra'); u.vong.visible = false; u.bar.visible = false;
  if (u.rig.vkTay) u.rig.vkTay = null;
  phat('ra', { u, att, bat });
}

/* vùng trúng của một đòn cận chiến: hình quạt theo tầm vũ khí; m = biến thể (chuỗi, kết, chiêu) */
function raDon(u, mi = 0) {
  const a = u.atk, m = a.m || {}, P = u.P, nang = a.nang, cuoi = mi === (a.moc?.length || 1) - 1;
  if (m.ban) { const ds = a.ban3; if (ds?.length) u.mucTieu = ds[mi % ds.length]; phat('ban', u); return; }
  const satG = (nang ? P.satN : P.sat) * (m.satK ?? 1), truG = (nang ? P.truN : P.tru) * (m.truK ?? 1);
  const danhTrung = (v) => {
    const r = nhanDon(u, v, { nang, sat: satG, tru: m.choangCuoi && cuoi ? 999 : truG }); a.daTrung.add(v);
    if (r === 'trung' && songSot(v) && v.st !== 'cho' && !v.tuong && ((m.nga && (m.nga !== 'nhe' || v.giap <= 1)) || (m.ngaCuoi && cuoi))) { datTT(v, 'nga'); v.atk = null; v.iframe = .6; phat('quat', { v }); }
    return r;
  };
  if ('mot1' in m) {   // một mục tiêu đã chọn (phản đòn, liên trảm, quật)
    const v = m.mot1; let trung = 0;
    if (v && songSot(v) && v.st !== 'nga' && kc(u, v) < P.tam + 1.4) { quayVe(u, v.root.position.x, v.root.position.z); danhTrung(v); trung = 1; }
    phat('vung-gio', { u, trung, m }); return;
  }
  const tam = (m.tam ?? P.tam) + .4, non = (m.nonDeg ?? (nang ? P.nonN : P.non)) * R, f = huongToi(u);
  let cx = u.root.position.x, cz = u.root.position.z;
  if (m.aoe && !m.aoeTai) { cx += f.x * P.tam * .8; cz += f.z * P.tam * .8; }
  let trung = 0; const xuyen = m.xuyen ?? (m.aoe || m.quanh || m.mot ? 99 : P.kieu === 'dam' ? (nang ? 2 : 1) : nang ? 4 : 2);
  const ds = QUAN.filter((v) => v.phe !== u.phe && songSot(v) && v.st !== 'nga' && !(m.mot && a.daTrung.has(v)))
    .map((v) => ({ v, d: m.aoe ? Math.hypot(v.root.position.x - cx, v.root.position.z - cz) : kc(u, v) })).filter(({ v, d }) => {
      if (m.aoe) return d < m.aoe;
      if (d > tam + (v.ky ? .5 : 0)) return false;
      if (m.quanh) return true;
      const dx = v.root.position.x - u.root.position.x, dz = v.root.position.z - u.root.position.z;
      return Math.acos(Math.max(-1, Math.min(1, (f.x * dx + f.z * dz) / (d || 1)))) < non + .25 / Math.max(.6, d);
    }).sort((a, b) => a.d - b.d);
  for (const { v } of ds) { if (trung >= xuyen) break; danhTrung(v); trung++; }
  phat('vung-gio', { u, trung, m, cx, cz });
}

/* ---------- cập nhật mỗi khung ---------- */
const _p = new THREE.Vector3();
export function capNhat(u, dt, t, cam) {
  u.stT += dt; u.iframe -= dt; u.napT -= dt; u.sauHit += dt; u.chamT += dt; u.chuoiT -= dt; u.phanT -= dt;
  if (u.st !== 'vung') { u.dem = null; if (u.off.rotation.y) u.off.rotation.y = 0; }
  if (u.st !== 'ra') {
    u.the = Math.min(u.theMax || 100, u.the + (u.st === 'do' ? 6 : u.dangDi > 1.3 ? 2 : 22) * dt);
    if (u.sauHit > 1.5 && u.st !== 'cho') u.tru = Math.min(u.truMax, u.tru + 14 * dt);
  }
  // trạng thái
  switch (u.st) {
    case 'vung': {
      const A = u.atk, [a, b, c] = A.pha, x = u.stT, m = A.m, moc = A.moc || [a];
      while (A.mi < moc.length && x >= moc[A.mi]) { A.hit = true; if (A.ban && !A.m?.ban) phat('ban', u); else raDon(u, A.mi); A.mi++; if (u.atk !== A) break; }
      if (u.atk !== A) break;
      if (m?.theo && songSot(m.theo) && kc(u, m.theo) > 1) { quayVe(u, m.theo.root.position.x, m.theo.root.position.z, 6 * dt); const f = huongToi(u); u.root.position.x += f.x * 3 * dt; u.root.position.z += f.z * 3 * dt; }
      if (m?.lao) { const t0 = m.laoTu ?? a * .5, t1 = a + b; if (x >= t0 && x < t1) { const f = huongToi(u), v = m.lao / (t1 - t0); u.root.position.x += f.x * v * dt; u.root.position.z += f.z * v * dt; } }
      if (u.dem && A.mi >= moc.length && x >= a + b + c * .3) { const d = u.dem; u.dem = null; hetDon(u); danh(u, d === 'nang'); break; }
      if (x >= a + b + c) { hetDon(u); if (u.dem) { const d = u.dem; u.dem = null; danh(u, d === 'nang'); } }
      break;
    }
    case 'trung': if (u.stT > .32) datTT(u, 'tudo'); break;
    case 'cho': if (u.stT > (u.la === 1 ? 1.0 : 1.7)) { u.tru = u.truMax * .6; datTT(u, 'tudo'); } break;
    case 'nga': if (u.stT > 1.4) { datTT(u, 'tudo'); } break;
    case 'ne': { const s = u.stT < .3 ? 8.5 : 2; u.root.position.x += u.neV[0] * s * dt; u.root.position.z += u.neV[1] * s * dt; if (u.stT > .42) datTT(u, 'tudo'); break; }
    case 'ho': if (u.stT > .7) datTT(u, 'tudo'); break;
  }
  // di chuyển (vt do người chơi / AI đặt)
  const dh = diaHinh(u.root.position.x, u.root.position.z);
  const coDi = u.st === 'tudo' || u.st === 'do' || (u.st === 'vung' && u.atk?.ban && u.stT < .1);
  const toc = (u.ky ? 1 : (GIAP[u.giap]?.[4] || 1)) * dh.toc * (u.st === 'do' ? .45 : 1);
  if (coDi) { u.root.position.x += u.vt.x * toc * dt; u.root.position.z += u.vt.z * toc * dt; }
  u.dangDi = coDi ? Math.hypot(u.vt.x, u.vt.z) * toc : 0;
  // văng lùi (tắt dần), nháy sáng
  const p = u.root.position;
  if (u.day[0] || u.day[1]) { p.x += u.day[0] * dt; p.z += u.day[1] * dt; const g = Math.exp(-9 * dt); u.day[0] *= g; u.day[1] *= g; if (Math.abs(u.day[0]) + Math.abs(u.day[1]) < .05) u.day[0] = u.day[1] = 0; }
  if (u.sang > 0) { u.sang = Math.max(0, u.sang - dt * 7); for (const m of u.daMat) m.emissive.setScalar(u.sang * .8); }
  // giữ trong sân, không lội sâu
  p.x = Math.max(BIEN.x0, Math.min(BIEN.x1, p.x)); p.z = Math.max(BIEN.z0, Math.min(BIEN.z1, p.z));
  for (let i = 0; i < 6 && diaHinh(p.x, p.z).chan; i++) p.z += .08;
  // đẩy nhau ra (không chồng lên)
  for (const v of QUAN) if (v !== u && v.st !== 'ra') {
    const dx = p.x - v.root.position.x, dz = p.z - v.root.position.z, d = Math.hypot(dx, dz), r = (u.ky || v.ky) ? 1.1 : .55;
    if (d < r && d > 1e-4) { const k = (r - d) * .5; p.x += dx / d * k; p.z += dz / d * k; }
  }
  p.y = nen(p.x, p.z);
  u.root.rotation.y = u.huong;
  // tư thế
  const P = tuThe(u, t);
  datTuThe(u.rig, rad(P), u.pivot);
  if (!u.ky) u.pivot.position.y -= Math.max(0, dh.sau - .1) * .5;   // lội nước: lún xuống chút
  bamCan(u.rig);
  if (u.ky) u.ky.ng.anim(t, u.dangDi > 2 ? 'phi' : 'dung');
  // vòng chân: báo hiệu đòn
  const vm = u.vong.material;
  if (u.st === 'vung' && !u.atk.hit && u.phe === 'dich') { const r = u.atk.nang; vm.color.set(r ? '#ff2a1a' : '#ffd23a'); vm.opacity = .95; u.vong.scale.setScalar(1.3 + Math.sin(u.stT * 30) * .15); }
  else { vm.color.set(u.phe === 'ta' ? (u.la === 1 ? '#f0d070' : '#5ec4a0') : u.st === 'cho' ? '#ffffff' : '#d0523a'); vm.opacity = u.st === 'cho' ? .9 : .5; u.vong.scale.setScalar(u.st === 'cho' ? 1.2 + Math.sin(t * 12) * .1 : 1); }
  // thanh máu
  if (u.st !== 'ra' && (u.hp < u.hpMax || u.st === 'cho') && u.la !== 1) {
    u.bar.visible = true; u.bar.position.set(p.x, p.y + (u.ky ? 3.2 : 2.15), p.z); u.bar.quaternion.copy(cam.quaternion);
    const f = Math.max(0, u.hp / u.hpMax); u.bf.scale.x = f; u.bf.position.x = -.3 * (1 - f);
  } else u.bar.visible = false;
}
export function capNhatNgua(dt) {
  for (let i = NGUA_CHAY.length - 1; i >= 0; i--) {
    const n = NGUA_CHAY[i]; n.t += dt; const g = n.ng.g, s = 9 * dt;
    g.position.x += Math.sin(g.rotation.y) * s; g.position.z += Math.cos(g.rotation.y) * s; n.ng.anim(n.t * 1.2, 'phi');
    if (n.t > 4) { scene.remove(g); NGUA_CHAY.splice(i, 1); }
  }
}

function tuThe(u, t) {
  if (u.ky) { const P = u.st === 'vung' ? tron(CHUNG.phi, T.dai.ra, em(Math.min(1, u.stT / .25))) : u.dangDi > 2 ? CHUNG.phi : CHUNG.ngua; return tron(P, P, 0); }
  const H = T[u.P.ho] || T.ngan, the = H.the;
  let P;
  switch (u.st) {
    case 'vung': {
      const a = u.atk;
      if (a.ban) { P = u.vk === 'cung' ? H.ngamCung : H.ngam; break; }
      const [w, b, c] = a.pha, x = u.stT, m = a.m || {};
      let da = a.da || (a.nang ? H.daN : H.da), ra = a.ra || (a.nang ? H.raN : H.ra);
      if (m.xenKe && a.mi % 2) { da = lat(da); ra = lat(ra); }
      if (a.moc && a.moc.length > 1 && x >= w && x < w + b) {   // nhiều nhát: vung đi vung lại trong pha ra đòn
        const k = ((x - w) / b) * a.moc.length, f = k - Math.floor(k);
        P = tron(da, ra, em(f < .5 ? f * 2 : 2 - f * 2));
      } else P = x < w ? tron(the, da, em(x / w)) : x < w + b ? tron(da, ra, em((x - w) / b)) : tron(ra, the, em(Math.min(1, (x - w - b) / c)));
      if (m.xoay) u.off.rotation.y = -Math.PI * 2 * m.xoay * em(Math.max(0, Math.min(1, (x - w) / b)));
      if (m.nhay) { const k = Math.min(1, x / (w + b * .3)); P = { ...P, goc: [P.goc ? P.goc[0] : 0, P.goc ? P.goc[1] : 0, P.goc ? P.goc[2] : 0] }; P.goc[0] += Math.sin(k * Math.PI) * m.nhay; }
      break;
    }
    case 'do': P = H.do; break;
    case 'trung': P = tron(CHUNG.trung, the, Math.max(0, u.stT) / .32); break;
    case 'cho': P = CHUNG.cho; break;
    case 'nga': P = u.stT < 1 ? CHUNG.nga : tron(CHUNG.nga, the, (u.stT - 1) / .4); break;
    case 'ra': P = CHUNG.ra; break;
    case 'ne': P = CHUNG.ne; break;
    case 'ho': P = CHUNG.ho; break;
    default: P = the;
  }
  // chân chạy khi di chuyển
  if (u.dangDi > .4 && (u.st === 'tudo' || u.st === 'do')) {
    u.buocT += u.dangDi * .016 * 1.9;
    const s = Math.sin(u.buocT * 6), c = Math.abs(Math.cos(u.buocT * 6)), m = Math.min(1, u.dangDi / 4);
    P = { ...P, hong: [(P.hong?.[0] || 0) + 8 * m, P.hong?.[1] || 0, 0], duiP: [s * 40 * m - 8, 0, 0], goiP: [Math.max(0, -s) * 70 * m + 10, 0, 0], duiT: [-s * 40 * m - 8, 0, 0], goiT: [Math.max(0, s) * 70 * m + 10, 0, 0],
      goc: [c * .05 * m, 0, 0] };
  } else if (u.st === 'tudo') P = { ...P, nguc: [(P.nguc?.[0] || 0) + Math.sin(t * 2 + u.id) * 1.5, P.nguc?.[1] || 0, 0] };
  return tron(P, P, 0);
}
