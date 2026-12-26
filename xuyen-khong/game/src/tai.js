/* Thử tải: tai.html?n=100&che=lod|gop|tho&tu=1
   tho = mọi người đủ chi tiết, chưa gộp · gop = gộp lưới theo khớp · da = gộp cả người thành 1–2 khối có khung xương
   lod = 60 người gần camera đủ chi tiết (gộp cả người) + người xa vẽ gộp 1 lần (instancing) · tu = tự hạ trần khi < 30 khung/giây */
import * as THREE from 'three';
import { buildPaint } from './render/painted.js';
import { linhLook } from './data.js';
import { nangCap, datTuThe, layTuThe } from './vo/rig.js';
import { VO } from './vo/index.js';
import { gopLuoi, gopDa } from './render/gop.js';
import { DoKhung } from './hieu-nang.js';

const q = new URLSearchParams(location.search), MAX = 100, K = 60;   // quy mô đã giảm: trận lớn nhất tối đa 100 người
let N = Math.min(MAX, +q.get('n') || 100); const CHE = q.get('che') || 'lod', TU = q.get('tu') !== '0';
const $ = (id) => document.getElementById(id);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---- cảnh ---- */
const cv = $('c'), renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
const scene = new THREE.Scene(); scene.background = new THREE.Color('#c9b48a'); scene.fog = new THREE.Fog('#c9b48a', 28, 60);
const camera = new THREE.PerspectiveCamera(42, 1, .1, 120);
scene.add(new THREE.HemisphereLight('#fff4e0', '#6a5a40', 1.5));
const sun = new THREE.DirectionalLight('#fff', 1.4); sun.position.set(6, 12, 8); scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshLambertMaterial({ color: '#a88a5a' })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1 + rnd() * 2, .8 + rnd(), 1 + rnd() * 2), new THREE.MeshLambertMaterial({ color: ['#6a4a2a', '#4a5a6a', '#8a3a2a'][i % 3] })); const a = rnd() * 6.28, r = 14 + rnd() * 10; b.position.set(Math.cos(a) * r, .45, Math.sin(a) * r); scene.add(b); }
const phong = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 1.75, 10), new THREE.MeshLambertMaterial({ color: '#c8141d' })); phong.position.y = .88; scene.add(phong);

/* ---- người ---- */
const A = [];
for (let i = 0; i < MAX; i++) {
  const look = linhLook(i % 23 === 0 ? 'truong' : i % 3 ? 'linh' : 'kha', rnd), a = rnd() * 6.28, r = 8 + rnd() * 16;
  A.push({ i, look, x: Math.cos(a) * r, z: Math.sin(a) * r, vx: 0, vz: 0, face: 0, ph: rnd() * 6, d0: 1.4 + (i % 9) * .55, dam: 0, rig: null, root: null,
    col: [new THREE.Color(look.jk || look.top), new THREE.Color(look.skin), new THREE.Color(look.pants)], h: look.h || 1 });
}
function taoRig(look, gop) {
  const root = new THREE.Group(), pivot = new THREE.Group(); root.add(pivot);
  const rig = buildPaint(look); nangCap(rig); pivot.add(rig.g);
  if (gop === 'da') gopDa(rig.g, THREE); else if (gop) gopLuoi(rig.g, THREE);
  scene.add(root); return { root, pivot, rig };
}
// tho / gop: mỗi người 1 rig; lod: bể K rig, gán cho K người gần nhất
const pool = [];
if (CHE === 'lod') for (let k = 0; k < K; k++) pool.push(taoRig(A[k].look, 'da'));
else for (let i = 0; i < MAX; i++) A[i].full = taoRig(A[i].look, CHE === 'gop' ? true : CHE === 'da' ? 'da' : false);

/* ---- người xa: 4 lệnh vẽ cho tất cả (instancing) ---- */
const mat = new THREE.MeshLambertMaterial();
const mk = (geo, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; m.frustumCulled = false; scene.add(m); return m; };
const IT = { than: mk(new THREE.BoxGeometry(.42, .62, .26), MAX), dau: mk(new THREE.BoxGeometry(.24, .26, .25), MAX), tay: mk(new THREE.BoxGeometry(.11, .6, .11).translate(0, -.3, 0), MAX * 2), chan: mk(new THREE.BoxGeometry(.15, .9, .15).translate(0, -.45, 0), MAX * 2) };
for (const m of Object.values(IT)) m.setColorAt(0, new THREE.Color());   // tạo instanceColor
const M0 = new THREE.Matrix4(), M1 = new THREE.Matrix4(), M2 = new THREE.Matrix4(), S = new THREE.Vector3();
function veXa(list) {
  let n = 0;
  for (const a of list) {
    const sw = a.dam ? Math.sin(a.ph * 2) * .3 : Math.sin(a.ph) * .7 * Math.min(1, Math.hypot(a.vx, a.vz) / 3), bob = Math.abs(Math.cos(a.ph)) * .04;
    M0.makeRotationY(a.face).setPosition(a.x, bob, a.z); S.setScalar(a.h); M0.scale(S);
    IT.than.setMatrixAt(n, M1.makeTranslation(0, 1.22, 0).premultiply(M0)); IT.than.setColorAt(n, a.col[0]);
    IT.dau.setMatrixAt(n, M1.makeTranslation(0, 1.68, 0).premultiply(M0)); IT.dau.setColorAt(n, a.col[1]);
    for (const s of [-1, 1]) {
      const j = n * 2 + (s > 0 ? 1 : 0), arm = a.dam && s < 0 ? -1.5 + Math.max(0, Math.sin(a.ph * 2)) * -.1 : s * sw;
      IT.tay.setMatrixAt(j, M1.makeTranslation(s * .27, 1.5, 0).multiply(M2.makeRotationX(arm)).premultiply(M0)); IT.tay.setColorAt(j, a.col[1]);
      IT.chan.setMatrixAt(j, M1.makeTranslation(s * .1, .92, 0).multiply(M2.makeRotationX(-s * sw)).premultiply(M0)); IT.chan.setColorAt(j, a.col[2]);
    }
    n++;
  }
  IT.than.count = IT.dau.count = n; IT.tay.count = IT.chan.count = n * 2;
  for (const m of Object.values(IT)) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
}

/* ---- động tác người đủ chi tiết ---- */
const DAM = VO['dam-thang'];
function poseDi(ph, k) {
  const w = Math.sin(ph);
  return { hong: [.1 + .15 * k, 0, 0], vaiP: [w * .9 * k - .3, 0, -.15], khuyuP: [-1.1, 0, 0], vaiT: [-w * .9 * k - .3, 0, .15], khuyuT: [-1.1, 0, 0],
    duiP: [-w * .9 * k, 0, 0], goiP: [Math.max(0, w) * 1.1 * k + .1, 0, 0], duiT: [w * .9 * k, 0, 0], goiT: [Math.max(0, -w) * 1.1 * k + .1, 0, 0], goc: [Math.abs(Math.cos(ph)) * .05 * k, 0, 0] };
}
function veGan(a, F) {
  F.root.visible = true; F.root.position.set(a.x, 0, a.z); F.root.rotation.y = a.face;
  const P = a.dam ? layTuThe(DAM, (a.ph * .12) % .7 > DAM.moc.het ? DAM.moc.het : (a.ph * .12) % .7) : poseDi(a.ph, Math.min(1, Math.hypot(a.vx, a.vz) / 6));
  datTuThe(F.rig, P, F.pivot);
}

/* ---- mô phỏng ---- */
let T = 0;
function mo(dt, n) {
  const px = Math.sin(T * .15) * 6, pz = Math.cos(T * .15) * 6; phong.position.x = px; phong.position.z = pz;
  for (let i = 0; i < n; i++) {
    const a = A[i], dx = px - a.x, dz = pz - a.z, d = Math.hypot(dx, dz) || 1;
    let ax = 0, az = 0;
    if (d > a.d0 + .3) { ax = dx / d * 3.2; az = dz / d * 3.2; }
    for (let j = 0; j < n; j++) { if (j === i) continue; const b = A[j], ex = a.x - b.x, ez = a.z - b.z, e2 = ex * ex + ez * ez; if (e2 < .64 && e2 > 1e-6) { const e = Math.sqrt(e2); ax += ex / e * (.8 - e) * 6; az += ez / e * (.8 - e) * 6; } }
    a.vx += (ax - a.vx) * Math.min(1, dt * 4); a.vz += (az - a.vz) * Math.min(1, dt * 4);
    a.x += a.vx * dt; a.z += a.vz * dt;
    a.dam = d < a.d0 + .5 ? 1 : 0;
    const sp = Math.hypot(a.vx, a.vz); a.face = a.dam ? Math.atan2(dx, dz) : sp > .3 ? Math.atan2(a.vx, a.vz) : a.face;
    a.ph += dt * (a.dam ? 6 : 8 * Math.min(1, sp / 3 + .2));
  }
}

/* ---- HUD + vòng lặp ---- */
const D = new DoKhung({ nguong: 30, thang: [100, 75, 50] }); D.tu = TU; D.datTran(N <= 50 ? 50 : N <= 75 ? 75 : 100);
const stats = { fps: 0, ms: 0, calls: 0, tris: 0, full: 0, far: 0, n: N, cpu: 0, che: CHE, ha: [] };
let last = performance.now(), cpu = 0, sortT = 0, near = [];
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
  const w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * renderer.getPixelRatio())) { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  const r = D.tick(now); if (r.ha) { N = Math.min(N, D.tran); stats.ha.push(`${Math.round(T)}s: hạ còn ${N}`); }
  const c0 = performance.now(), n = N;
  mo(dt, n);
  const px = phong.position.x, pz = phong.position.z;
  if (CHE === 'lod') {
    if ((sortT -= dt) <= 0) { sortT = .25; const fz = pz + 4; near = A.slice(0, n).sort((a, b) => ((a.x - px) ** 2 + (a.z - fz) ** 2) - ((b.x - px) ** 2 + (b.z - fz) ** 2)); }   // gần camera trước
    const gan = near.slice(0, K), xa = near.slice(K);
    pool.forEach((F, k) => { if (gan[k]) veGan(gan[k], F); else F.root.visible = false; });
    veXa(xa); stats.full = gan.length; stats.far = xa.length;
  } else {
    A.forEach((a, i) => { if (i < n) veGan(a, a.full); else a.full.root.visible = false; }); stats.full = n; stats.far = 0;
  }
  cpu += ((performance.now() - c0) - cpu) * .1;
  camera.position.set(px, 8, pz + 8.6); camera.lookAt(px, .9, pz - .6);
  renderer.render(scene, camera);
  Object.assign(stats, { fps: Math.round(r.fps), ms: +r.ms.toFixed(1), calls: renderer.info.render.calls, tris: renderer.info.render.triangles, n, cpu: +cpu.toFixed(1) });
  $('hud').innerHTML = `<b style="font-size:22px;color:${stats.fps >= 30 ? '#7ad67a' : '#ff6a5a'}">${stats.fps} khung/giây</b> · ${stats.ms} ms/khung<br>`
    + `${n} người (${stats.full} chi tiết + ${stats.far} vẽ gộp) · ${stats.calls} lệnh vẽ · ${(stats.tris / 1000).toFixed(0)}k tam giác · tính toán ${stats.cpu} ms`
    + (stats.ha.length ? `<br><span style="color:#ffcf4a">Tự hạ trần: ${stats.ha.join(' · ')}</span>` : '');
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
for (const b of document.querySelectorAll('[data-n]')) { b.classList.toggle('on', +b.dataset.n === +q.get('n') || (!q.get('n') && b.dataset.n === '100')); b.onclick = () => { q.set('n', b.dataset.n); location.search = q; }; }
for (const b of document.querySelectorAll('[data-che]')) { b.classList.toggle('on', b.dataset.che === CHE); b.onclick = () => { q.set('che', b.dataset.che); location.search = q; }; }
$('tu').checked = TU; $('tu').onchange = () => { q.set('tu', $('tu').checked ? 1 : 0); location.search = q; };
window.__xh = { tai: { stats } };
