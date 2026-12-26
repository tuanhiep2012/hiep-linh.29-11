/* Xưởng nhân vật: ghép từ mẫu có sẵn, chỉnh từng phần đồ thời Trần, thử vũ khí / tư thế / chiêu,
   đổi thời bằng nước loang, chụp ảnh, lưu trên máy (xk_nv) và xuất mã. Cảnh: bến sông có cọc, nước lên xuống. */
import * as THREE from 'three';
import { buildPaint } from './render/painted.js';
import { datTuThe, layTuThe, THE_THU } from './vo/rig.js';
import { VO } from './vo/index.js';
import { PALETTE_TRAN, PHE, DAU, GIAP, CHAN, VK, HAI_TAY, GIONG, MAU_LINH, NGUOI_MAU, KIEU_NGUA, boDo, mauTran, macDo, lamNgua, bamCan, tocTran } from './trang-phuc.js';

const $ = (id) => document.getElementById(id);
const D2R = Math.PI / 180;
const toast = (s) => { const t = $('toast'); t.textContent = s; t.style.opacity = 1; clearTimeout(toast.h); toast.h = setTimeout(() => (t.style.opacity = 0), 1600); };

/* ---------- dữ liệu nhân vật Xuyên Hè ---------- */
const CHARS = await (async () => { const t = await (await fetch('./src/render/chars-data.js')).text(); return new Function(t + ';return CHARS;')(); })();
const BY_ID = Object.fromEntries(CHARS.map((c) => [c.id, c]));

/* ---------- renderer, camera ---------- */
const cv = $('c'), renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.shadowMap.enabled = true; renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .1, 200);
const hemi = new THREE.HemisphereLight('#fff', '#888', 1.2), sun = new THREE.DirectionalLight('#fff', 1.6);
sun.position.set(-6, 10, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 40 });
scene.add(hemi, sun);
function resize() { const r = $('view').getBoundingClientRect(); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / Math.max(1, r.height); cam.updateProjectionMatrix(); }
addEventListener('resize', resize);

/* ---------- cảnh bến sông ---------- */
const GRAD = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat); GRAD.magFilter = GRAD.minFilter = THREE.NearestFilter; GRAD.needsUpdate = true;
const SC = [];   // vật liệu cảnh: màu theo 2 thời
const sm = (tran, nay, o = {}) => { const m = new THREE.MeshToonMaterial({ color: tran, gradientMap: GRAD, ...o }); SC.push({ m, tran, nay }); return m; };
const mesh = (g, m, x = 0, y = 0, z = 0, p = scene) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
const DOCK_Y = .45, NOI = new THREE.Vector3(0, DOCK_Y, 2.6);

const nen = (x, z) => { const t = THREE.MathUtils.smoothstep(z, -12, 5); return -1.9 + t * 2.15 + Math.sin(x * .7) * .06 + Math.cos(z * 1.3 + x) * .05; };
{ // bãi bồi
  const g = new THREE.PlaneGeometry(60, 40, 50, 34).rotateX(-Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, nen(p.getX(i), p.getZ(i)));
  g.computeVertexNormals(); mesh(g, sm('#8c6a45', '#9a8466'), 0, 0, -4).position.z = 0;
}
const nuocG = new THREE.PlaneGeometry(70, 50, 36, 26).rotateX(-Math.PI / 2), nuoc = mesh(nuocG, sm('#5e7f69', '#4f7f8f', { transparent: true, opacity: .82 }), 0, 0, -6);
nuoc.castShadow = false;
const NUOC0 = Float32Array.from(nuocG.attributes.position.array);
// cọc + vạch rêu
const mCoc = sm('#3a2417', '#4a3a2c'), mReu = sm('#5b6b3a', '#5b7a4a'), COC = [];
for (let r = 0; r < 4; r++) for (let i = -5; i <= 5; i++) {
  const x = i * .95 + (r % 2) * .45 + Math.sin(i * 7 + r) * .15, z = -1.6 - r * 1.25, top = .25 + Math.sin(i * 3.1 + r) * .12;
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(Math.sin(i + r) * .12, 0, Math.cos(i * 2 + r) * .1); scene.add(g);
  const bot = nen(x, z) - .2;
  mesh(new THREE.CylinderGeometry(.07, .09, top - bot, 5), mCoc, 0, (top + bot) / 2, 0, g);
  mesh(new THREE.ConeGeometry(.07, .18, 5), mCoc, 0, top + .09, 0, g);
  mesh(new THREE.CylinderGeometry(.095, .095, .16, 5), mReu, 0, -.22, 0, g);
  COC.push(g);
}
// bến gỗ
const mGo = sm('#6e4b2e', '#7d6a55'), mGoSam = sm('#3a2417', '#4f4438');
for (let k = 0; k < 9; k++) mesh(new THREE.BoxGeometry(3.2, .07, .32), k % 2 ? mGo : mGoSam, 0, DOCK_Y - .035, 1.0 + k * .36);
for (const [x, z] of [[-1.45, 1], [1.45, 1], [-1.45, 3.9], [1.45, 3.9], [-1.45, 2.4], [1.45, 2.4]]) mesh(new THREE.CylinderGeometry(.07, .07, 2.2, 5), mGoSam, x, DOCK_Y - 1.1, z);
// núi xa
const mNui = [sm('#5e7f69', '#6f8f9a'), sm('#8fae95', '#93a9b0'), sm('#7d7f78', '#8a9499')];
for (let i = 0; i < 11; i++) { const s = 4 + (i * 37 % 5) * 1.6; mesh(new THREE.ConeGeometry(s, s * 1.3, 6), mNui[i % 3], -30 + i * 6 + Math.sin(i) * 2, s * .5 - 1.5, -32 - (i % 3) * 5).castShadow = false; }
// đồ thời Trần: thuyền, cờ · đồ hiện đại: lan can, biển chỉ dẫn
const TRAN = new THREE.Group(), NAY = new THREE.Group(); scene.add(TRAN, NAY);
const thuyen = new THREE.Group(); thuyen.position.set(3.1, 0, .4); TRAN.add(thuyen);
{ const mT = sm('#5a3420', '#5a3420'), mM = sm('#e2d3ad', '#e2d3ad');
  mesh(new THREE.BoxGeometry(1.0, .32, 2.6), mT, 0, .1, 0, thuyen);
  for (const s of [-1, 1]) mesh(new THREE.ConeGeometry(.5, .9, 4).rotateX(s * Math.PI / 2).scale(1, .35, 1), mT, 0, .12, s * 1.72, thuyen);
  mesh(new THREE.CylinderGeometry(.6, .6, 1.2, 8, 1, true, 0, Math.PI), mM, 0, .3, -.2, thuyen).rotation.set(0, Math.PI / 2, Math.PI / 2);
  const co = new THREE.Group(); co.position.set(-1.3, DOCK_Y, 1.2); TRAN.add(co);
  mesh(new THREE.CylinderGeometry(.03, .03, 2.6, 5), mGoSam, 0, 1.3, 0, co);
  const la = mesh(new THREE.PlaneGeometry(.9, .55, 6, 1), sm('#b23a2c', '#b23a2c', { side: THREE.DoubleSide }), .45, 2.3, 0, co); la.name = 'co';
}
{ const mL = sm('#9a9a9a', '#9a9a9a'), mB = sm('#1f4a8a', '#1f4a8a'), mW = sm('#f2ede0', '#f2ede0');
  for (let k = 0; k < 6; k++) mesh(new THREE.CylinderGeometry(.03, .03, .9, 5), mL, -1.5 + k * .6, DOCK_Y + .45, .95, NAY);
  for (const y of [.55, .88]) mesh(new THREE.BoxGeometry(3.1, .04, .04), mL, 0, DOCK_Y + y, .95, NAY);
  mesh(new THREE.CylinderGeometry(.04, .04, 1.7, 5), mL, -2.1, DOCK_Y + .85, 3.2, NAY);
  mesh(new THREE.BoxGeometry(.9, .55, .04), mB, -2.1, DOCK_Y + 1.6, 3.2, NAY);
  mesh(new THREE.BoxGeometry(.7, .06, .05), mW, -2.1, DOCK_Y + 1.68, 3.23, NAY); mesh(new THREE.BoxGeometry(.5, .05, .05), mW, -2.1, DOCK_Y + 1.52, 3.23, NAY);
}
const NEN = { tran: { bg: '#c9b48c', fog: '#c9b48c', hs: '#efe6cf', hg: '#5a3420', sun: '#ffe2b0' }, nay: { bg: '#a9d4ec', fog: '#b8dcef', hs: '#ffffff', hg: '#6b8a5a', sun: '#ffffff' } };
scene.fog = new THREE.Fog('#c9b48c', 18, 60);

/* ---------- trạng thái ---------- */
let thoi = 'tran';
const cur = { ten: '', goc: 'phong', L0: null, D: null, hs: 'short', hair: '#141218', skin: '#e0b08a', h: 1, w: 1 };
let tuThe = 'dung', chieu = null, tChieu = 0;
let nv = null;   // { root, off, pivot, rig, L, ngua }

function lookHienTai() {
  if (thoi === 'nay') return { ...cur.L0, h: cur.h, w: cur.w, skin: cur.skin, hair: cur.hair, hs: cur.hs };
  return { ...mauTran(cur.L0, cur.D), h: cur.h, w: cur.w, skin: cur.skin, hair: cur.hair, hs: tocTran(cur.D, cur.hs), ...(cur.D.chan === 'dat' ? { shoes: cur.skin } : {}) };
}
function dungNV(L, D, coDo) {
  const root = new THREE.Group(), off = new THREE.Group(), pivot = new THREE.Group();
  root.add(off); off.add(pivot);
  const rig = buildPaint(L); pivot.add(rig.g);
  if (coDo) macDo(rig, L, D);
  rig.g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return { root, off, pivot, rig, L, D, ngua: null };
}
function dungLai() {
  if (nv) scene.remove(nv.root);
  nv = dungNV(lookHienTai(), cur.D, thoi === 'tran');
  nv.root.position.copy(NOI); nv.root.rotation.y = .35; scene.add(nv.root);
  datNgua();
  const g = BY_ID[cur.goc];
  $('note').innerHTML = `<b>${cur.ten || (g ? g.n : 'Nhân vật mới')}</b>` + (g && cur.ten && cur.ten !== g.n ? ` · giống hệt <b>${g.n}</b> (Xuyên Hè)` : '') + (thoi === 'nay' ? ' · bản hiện đại' : '');
}
const cuoi = () => tuThe === 'ngua' || tuThe === 'phi';
function datNgua() {
  if (nv.ngua) { nv.root.remove(nv.ngua.g); nv.ngua = null; nv.root.add(nv.off); }
  nv.off.position.set(0, 0, 0); nv.off.scale.setScalar(1);
  if (cuoi()) {
    orb.dist = Math.max(orb.dist, 6.2);
    nv.ngua = lamNgua(cur.D.kieuNgua || 'tran', !!cur.D.giapNgua); nv.ngua.g.position.y = -DOCK_Y; nv.root.add(nv.ngua.g);
    nv.ngua.cho.add(nv.off); const k = 1 / nv.ngua.S; nv.off.scale.setScalar(k); nv.off.position.set(0, (-.92 * (1 + (nv.L.h - 1) * 1.8) + .02) * k, -.04 * k);
  }
}

/* ---------- tư thế ---------- */
const deg = (P) => Object.fromEntries(Object.entries(P).map(([k, v]) => [k, k === 'goc' ? [v[0], v[1], v[2] * D2R] : v.map((x) => x * D2R)]));
const CAM_2TAY = { hong: [4, -12, 0], nguc: [0, -8, 0], vaiP: [-18, 0, -14], khuyuP: [-62, 0, 0], vaiT: [-62, 0, 18], khuyuT: [-38, 0, 0], duiP: [-10, 0, 0], goiP: [10, 0, 0], duiT: [10, 0, 0] };
const NGUA_PHI = { hong: [28, 0, 0], nguc: [8, 0, 0], dau: [-20, 0, 0], vaiP: [-55, 0, -10], khuyuP: [-50, 0, 0], vaiT: [-50, 0, 12], khuyuT: [-55, 0, 0], duiP: [-70, 0, -32], goiP: [100, 0, 0], duiT: [-70, 0, 32], goiT: [100, 0, 0] };
const NGUA = { hong: [12, 0, 0], vaiP: [-40, 0, -10], khuyuP: [-55, 0, 0], vaiT: [-45, 0, 12], khuyuT: [-60, 0, 0], duiP: [-82, 0, -30], goiP: [88, 0, 0], duiT: [-82, 0, 30], goiT: [88, 0, 0] };
function tuTheLuc(t) {
  if (tuThe === 'chieu' && chieu) { const ch = VO[chieu]; return layTuThe(ch, t % ch.moc.het); }
  if (tuThe === 'the') return deg(THE_THU);
  if (tuThe === 'ngua') return deg(NGUA);
  if (tuThe === 'phi') return deg(NGUA_PHI);
  if (tuThe === 'chay') {
    const s = Math.sin(t * 9), c = Math.abs(Math.cos(t * 9));
    return deg({ hong: [10, 0, 0], vaiP: [-s * 42 - 8, 0, -8], khuyuP: [-60, 0, 0], vaiT: [s * 42 - 8, 0, 8], khuyuT: [-60, 0, 0],
      duiP: [s * 38 - 6, 0, 0], goiP: [Math.max(0, -s) * 70 + 8, 0, 0], duiT: [-s * 38 - 6, 0, 0], goiT: [Math.max(0, s) * 70 + 8, 0, 0], goc: [c * .05, 0, 0] });
  }
  if (thoi === 'tran' && HAI_TAY.has(cur.D.vk)) return deg(CAM_2TAY);
  return deg({ vaiP: [-4, 0, -6], vaiT: [-4, 0, 6], khuyuP: [-10, 0, 0], khuyuT: [-10, 0, 0] });
}

/* ---------- camera xoay quanh ---------- */
const orb = { yaw: .5, pitch: .16, dist: 4.6, ty: 1.45 };
function datCam() {
  const t = new THREE.Vector3(NOI.x, NOI.y + orb.ty, NOI.z);
  cam.position.set(t.x + Math.sin(orb.yaw) * Math.cos(orb.pitch) * orb.dist, t.y + Math.sin(orb.pitch) * orb.dist, t.z + Math.cos(orb.yaw) * Math.cos(orb.pitch) * orb.dist);
  cam.lookAt(t);
}
{ const P = new Map(); let d0 = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); });
  cv.addEventListener('pointerup', (e) => P.delete(e.pointerId)); cv.addEventListener('pointercancel', (e) => P.delete(e.pointerId));
  cv.addEventListener('pointermove', (e) => {
    if (!P.has(e.pointerId)) return; const [x, y] = P.get(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]);
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) orb.dist = THREE.MathUtils.clamp(orb.dist * d0 / d, 1.2, 12); d0 = d; return; }
    d0 = 0; orb.yaw -= (e.clientX - x) * .008; orb.pitch = THREE.MathUtils.clamp(orb.pitch + (e.clientY - y) * .005, -.2, 1.2);
  });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); orb.dist = THREE.MathUtils.clamp(orb.dist * (1 + Math.sign(e.deltaY) * .1), 1.2, 12); }, { passive: false });
}

/* ---------- đổi thời ---------- */
function apThoi() {
  for (const s of SC) s.m.color.set(s[thoi]);
  const n = NEN[thoi]; scene.background = new THREE.Color(n.bg); scene.fog.color.set(n.fog);
  hemi.color.set(n.hs); hemi.groundColor.set(n.hg); sun.color.set(n.sun);
  TRAN.visible = thoi === 'tran'; NAY.visible = thoi === 'nay';
  $('thoi').textContent = thoi === 'tran' ? '🌊 Thời Trần' : '🌊 Hiện đại';
  $('kTran').style.display = thoi === 'tran' ? '' : 'none'; $('kNay').style.display = thoi === 'tran' ? 'none' : '';
  dungLai();
}
$('thoi').onclick = () => {
  const l = $('loang'); l.classList.remove('chay'); void l.offsetWidth; l.classList.add('chay');
  setTimeout(() => { thoi = thoi === 'tran' ? 'nay' : 'tran'; apThoi(); }, 480);
};

/* ---------- chọn mẫu ---------- */
const MAU = [];
{ const s = $('mau'); const grp = (label, items) => { const og = document.createElement('optgroup'); og.label = label; for (const it of items) { const o = document.createElement('option'); o.value = MAU.length; o.textContent = it.ten; og.append(o); MAU.push(it); } s.append(og); };
  grp('Người thời Trần giống hệt bạn cũ', GIONG.map((g) => ({ ten: g.ten + ' ← ' + BY_ID[g.goc].n, nap: () => napMau(g.ten, g.goc, boDo(g.phe, g.do)) })));
  grp('Lính mẫu', MAU_LINH.map((m) => ({ ten: m.ten, nap: () => napMau(m.ten, m.nguoi, boDo(m.phe)) })));
  grp('55 nhân vật Xuyên Hè (thay đồ thời Trần)', CHARS.map((c) => ({ ten: c.n + ' · ' + c.g, nap: () => napMau('', c.id, boDo('danBinh')) })));
  s.onchange = () => { MAU[s.value].nap(); };
}
function napMau(ten, goc, D, kieu = {}) {
  const L0 = BY_ID[goc]?.look || NGUOI_MAU[goc];
  Object.assign(cur, { ten, goc, L0, D: { ...D }, hs: L0.hs, hair: L0.hair, skin: L0.skin, h: L0.h, w: L0.w }, kieu);
  $('ten').value = ten;
  if (D.ngua) tuThe = 'ngua'; else if (cuoi()) tuThe = 'dung';
  veBang(); dungLai(); veTuThe();
}

/* ---------- bảng chỉnh ---------- */
function chips(el, list, get, set) {
  el.innerHTML = '';
  for (const [n, c] of list) { const b = document.createElement('div'); b.className = 'chip' + (get() === c ? ' on' : ''); b.style.background = c; b.title = n; b.onclick = () => { set(c); veBang(); dungLai(); }; el.append(b); }
}
const opt = (sel, obj) => { sel.innerHTML = Object.entries(obj).map(([k, v]) => `<option value="${k}">${v}</option>`).join(''); };
document.querySelectorAll('[data-s]').forEach((s) => { const k = s.dataset.s; opt(s, k === 'dau' ? DAU : k === 'giap' ? GIAP : k === 'chan' ? CHAN : k === 'kieuNgua' ? KIEU_NGUA : VK); s.onchange = () => { cur.D[k] = s.value; veBang(); dungLai(); }; });
document.querySelectorAll('[data-b]').forEach((b) => { b.onchange = () => { cur.D[b.dataset.b] = b.checked; dungLai(); }; });
opt($('hs'), { short: 'Ngắn', spiky: 'Dựng', long: 'Dài', pony: 'Đuôi ngựa', bun: 'Búi', side: 'Rẽ ngôi', curly: 'Xoăn', bald: 'Hói', buzz: 'Cua', slick: 'Vuốt ngược', undercut: 'Cạo hai bên' });
$('hs').onchange = (e) => { cur.hs = e.target.value; dungLai(); };
$('cao').oninput = (e) => { cur.h = +e.target.value; dungLai(); };
$('ngang').oninput = (e) => { cur.w = +e.target.value; dungLai(); };
const bat = (id, k, mac) => { $(id).onchange = (e) => { cur.D[k] = e.target.checked ? (cur.D[k] || mac) : undefined; veBang(); dungLai(); }; };
bat('coAoNgoai', 'aoNgoai', '#b23a2c'); bat('coCoLung', 'coLung', '#b23a2c'); bat('coChoang', 'choang', '#7a2420'); bat('coVay', 'vay', '#3a2417'); bat('coDai', 'dai', '#5b6b3a');
const phe = $('phe');
for (const [k, p] of Object.entries(PHE)) { const b = document.createElement('button'); b.textContent = p.ten; b.onclick = () => { cur.D = { ...PHE[k] }; if (p.ngua) tuThe = 'ngua'; else if (cuoi()) tuThe = 'dung'; veBang(); dungLai(); veTuThe(); }; phe.append(b); }
function veBang() {
  const D = cur.D;
  document.querySelectorAll('[data-k]').forEach((el) => { const k = el.dataset.k; chips(el, PALETTE_TRAN, () => D[k], (c) => { D[k] = c; }); });
  document.querySelectorAll('[data-s]').forEach((s) => { s.value = D[s.dataset.s] || (s.dataset.s === 'vkLung' || s.dataset.s === 'vk' ? 'khong' : s.dataset.s === 'giap' ? 'khong' : s.dataset.s === 'chan' ? 'dat' : 'tran'); });
  $('kieuNgua').value = D.kieuNgua || 'tran';
  document.querySelectorAll('[data-b]').forEach((b) => { b.checked = !!D[b.dataset.b]; });
  $('coAoNgoai').checked = !!D.aoNgoai; $('coCoLung').checked = !!D.coLung; $('coChoang').checked = !!D.choang; $('coVay').checked = !!D.vay; $('coDai').checked = !!D.dai;
  $('hs').value = cur.hs; $('cao').value = cur.h; $('ngang').value = cur.w;
  const goc = cur.L0 || {};
  chips($('tocChips'), [['Đen', '#141218'], ['Nâu đen', '#2a2420'], ['Nâu', '#5a3420'], ['Muối tiêu', '#7d7f78'], ['Bạc', '#c8c4b8'], ['Tóc gốc', goc.hair]], () => cur.hair, (c) => { cur.hair = c; });
  chips($('daChips'), [['Da sáng', '#e3b48c'], ['Da vừa', '#c98e62'], ['Da sẫm', '#9c6a45'], ['Da gốc', goc.skin]], () => cur.skin, (c) => { cur.skin = c; });
}

/* ---------- thử: tư thế, chiêu ---------- */
const TU = { dung: 'Đứng', the: 'Thế thủ', chay: 'Chạy', ngua: 'Cưỡi ngựa', phi: 'Phi ngựa' };
function veTuThe() {
  const el = $('tuThe'); el.innerHTML = '';
  for (const [k, v] of Object.entries(TU)) { const b = document.createElement('button'); b.textContent = v; b.className = tuThe === k ? 'on' : ''; b.onclick = () => { tuThe = k; datNgua(); veTuThe(); }; el.append(b); }
}
$('chieu').innerHTML = Object.entries(VO).map(([k, c]) => `<option value="${k}">${c.ten || k}</option>`).join('');
$('choiChieu').onclick = () => { chieu = $('chieu').value; tuThe = 'chieu'; tChieu = 0; datNgua(); veTuThe(); };

/* ---------- lưu, xuất mã ---------- */
const KHO = 'xk_nv';
const docKho = () => { try { return JSON.parse(localStorage.getItem(KHO) || '[]'); } catch { return []; } };
const ghiKho = (a) => { try { localStorage.setItem(KHO, JSON.stringify(a)); } catch { toast('Máy này không cho lưu'); } };
const banGhi = () => ({ ten: $('ten').value.trim() || cur.ten || (BY_ID[cur.goc]?.n ?? 'Nhân vật'), goc: cur.goc, do: { ...cur.D }, hs: cur.hs, hair: cur.hair, skin: cur.skin, h: cur.h, w: cur.w });
function veDs() {
  const el = $('ds'), a = docKho(); el.innerHTML = a.length ? '' : '<div class="muted">Chưa lưu ai.</div>';
  a.forEach((r, i) => {
    const d = document.createElement('div'); d.className = 'item';
    d.innerHTML = `<input type="checkbox" title="Chọn vào ảnh nhóm"><b>${r.ten}</b><button title="Mở">✎</button><button title="Xoá">✕</button>`;
    const [ck, , mo, xo] = d.children;
    ck.checked = !!r.chon; ck.onchange = () => { const b = docKho(); b[i].chon = ck.checked; if (b.filter((x) => x.chon).length > 5) { ck.checked = b[i].chon = false; toast('Ảnh nhóm tối đa 5 người'); } ghiKho(b); };
    mo.onclick = () => { napMau(r.ten, r.goc, r.do, { hs: r.hs, hair: r.hair, skin: r.skin, h: r.h, w: r.w }); };
    xo.onclick = () => { const b = docKho(); b.splice(i, 1); ghiKho(b); veDs(); };
    el.append(d);
  });
}
$('luu').onclick = () => { const r = banGhi(), a = docKho(), i = a.findIndex((x) => x.ten === r.ten); if (i >= 0) a[i] = { ...r, chon: a[i].chon }; else a.push(r); ghiKho(a); veDs(); toast('Đã lưu: ' + r.ten); };
$('xuat').onclick = () => {
  const a = docKho(), ds = a.length ? a : [banGhi()];
  const ma = '/* Xưởng nhân vật – Bá Vương Xuyên Không. Gửi đoạn này cho Claude để đưa vào game. */\nexport const NHAN_VAT_TRAN = ' + JSON.stringify(ds.map(({ chon, ...r }) => r), null, 1) + ';\n';
  moModal({ ma });
};

/* ---------- chụp ảnh ---------- */
function chup(camPos, camLook) {
  const pr = renderer.getPixelRatio(); renderer.setPixelRatio(2); resize();
  const p0 = cam.position.clone(), q0 = cam.quaternion.clone();
  cam.position.copy(camPos); cam.lookAt(camLook);
  renderer.render(scene, cam); const url = cv.toDataURL('image/png');
  cam.position.copy(p0); cam.quaternion.copy(q0); renderer.setPixelRatio(pr); resize();
  return url;
}
const truoc = (y, d, x = 0) => { const a = nv.root.rotation.y; return [new THREE.Vector3(NOI.x + x + Math.sin(a) * d, NOI.y + y + .1, NOI.z + Math.cos(a) * d), new THREE.Vector3(NOI.x + x, NOI.y + y, NOI.z)]; };
$('chupMat').onclick = () => { const y = nv.rig.top * .9 + nv.off.position.y; moModal({ anh: chup(...truoc(y, 1.25)), ten: 'chan-dung' }); };
$('chupThan').onclick = () => { const y = (nv.rig.top + nv.off.position.y) * .55; moModal({ anh: chup(...truoc(y, 4.4)), ten: 'toan-than' }); };
$('chupNhom').onclick = () => {
  const ds = docKho().filter((r) => r.chon); if (!ds.length) { toast('Đánh dấu ☑ người trong danh sách đã lưu trước'); return; }
  nv.root.visible = false; const tam = [];
  ds.forEach((r, i) => {
    const L = thoi === 'tran' ? { ...mauTran(BY_ID[r.goc]?.look || NGUOI_MAU[r.goc], r.do), h: r.h, w: r.w, skin: r.skin, hair: r.hair, hs: tocTran(r.do, r.hs), ...(r.do.chan === 'dat' ? { shoes: r.skin } : {}) }
      : { ...(BY_ID[r.goc]?.look || NGUOI_MAU[r.goc]), h: r.h, w: r.w, skin: r.skin, hair: r.hair, hs: r.hs };
    const n = dungNV(L, r.do, thoi === 'tran');
    n.root.position.set(NOI.x + (i - (ds.length - 1) / 2) * .78, NOI.y, NOI.z + (i % 2) * .15); n.root.rotation.y = (i - (ds.length - 1) / 2) * -.08;
    datTuThe(n.rig, thoi === 'tran' && HAI_TAY.has(r.do.vk) ? deg(CAM_2TAY) : deg({ vaiP: [-4, 0, -6], vaiT: [-4, 0, 6] }), n.pivot);
    scene.add(n.root); bamCan(n.rig); tam.push(n);
  });
  const url = chup(new THREE.Vector3(NOI.x, NOI.y + 1.2, NOI.z + 3.2 + ds.length * .55), new THREE.Vector3(NOI.x, NOI.y + .95, NOI.z));
  for (const n of tam) scene.remove(n.root); nv.root.visible = true;
  moModal({ anh: url, ten: 'anh-nhom' });
};
function moModal({ anh, ma, ten }) {
  const m = $('modal'), b = $('mBody'); m.style.display = 'flex';
  if (anh) { b.innerHTML = `<img src="${anh}" alt="ảnh chụp">`; $('mTai').style.display = ''; $('mTai').href = anh; $('mTai').download = (ten || 'nhan-vat') + '.png'; $('mChep').style.display = 'none'; $('mGoi').style.display = ''; }
  else { b.innerHTML = '<textarea readonly></textarea>'; b.firstChild.value = ma; $('mTai').style.display = 'none'; $('mChep').style.display = ''; $('mGoi').style.display = 'none'; }
}
$('mDong').onclick = () => { $('modal').style.display = 'none'; };
// tải ảnh: trong Claude dùng quyền "downloads"; mở trang riêng thì dùng thẻ <a download>
let DL = null; try { window.claude?.use?.('downloads').then((d) => { DL = d; }).catch(() => {}); } catch { /* không có */ }
$('mTai').addEventListener('click', async (e) => {
  if (!DL) return; e.preventDefault();
  const a = $('mTai'), b = await (await fetch(a.href)).blob();
  try { await DL.save({ filename: a.download, data: b }); }
  catch { try { await DL.save({ filename: a.download, data: new Uint8Array(await b.arrayBuffer()) }); } catch { toast('Không tải được: nhấn giữ hoặc chuột phải vào ảnh để lưu'); } }
});
$('mChep').onclick = async () => { const t = $('mBody').querySelector('textarea'); try { await navigator.clipboard.writeText(t.value); toast('Đã chép mã'); } catch { t.select(); document.execCommand('copy'); toast('Đã chép mã'); } };

/* ---------- vòng lặp ---------- */
let t0 = performance.now(), mucNuoc = .7;
function loop(now) {
  const dt = Math.min(.05, (now - t0) / 1000), t = now / 1000; t0 = now;
  if ($('tuNuoc').checked) { mucNuoc = .5 + .5 * Math.sin(t * Math.PI * 2 / 28); $('nuoc').value = mucNuoc; } else mucNuoc = +$('nuoc').value;
  const yN = -1.0 + mucNuoc * 1.25; nuoc.position.y = yN;
  const p = nuocG.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, NUOC0[i * 3 + 1] + Math.sin(NUOC0[i * 3] * .8 + t * 1.6) * .03 + Math.cos(NUOC0[i * 3 + 2] * 1.1 + t * 1.2) * .03);
  p.needsUpdate = true;
  const day = nen(thuyen.position.x, thuyen.position.z) + .12, mac = yN < day;
  thuyen.position.y = Math.max(yN, day) + (mac ? 0 : Math.sin(t * 1.3) * .03); thuyen.rotation.z = mac ? .14 : Math.sin(t * .9) * .03;
  const co = scene.getObjectByName('co'); if (co) { const q = co.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) + .45; q.setZ(i, Math.sin(x * 5 - t * 5) * .06 * x); } q.needsUpdate = true; }
  if (nv) { if (tuThe === 'chieu') tChieu += dt; datTuThe(nv.rig, tuTheLuc(tuThe === 'chieu' ? tChieu : t), nv.pivot); bamCan(nv.rig); }
  if (nv?.ngua) nv.ngua.anim(t, tuThe);
  orb.ty = cuoi() ? 1.85 : 1.15; datCam();
  renderer.render(scene, cam); requestAnimationFrame(loop);
}

resize(); veDs(); veTuThe();
napMau(GIONG[0].ten, GIONG[0].goc, boDo(GIONG[0].phe, GIONG[0].do));
apThoi();
requestAnimationFrame(loop);
window.__xnv = { orb, cur, get nv() { return nv; }, setThoi: (k) => { thoi = k; apThoi(); }, MAU };
