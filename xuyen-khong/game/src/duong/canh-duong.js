/* Bối cảnh dày dọc quãng đường (dùng chung mọi quãng; drive.js gọi dungCanh sau khi dựng đường + mốc).
   Mọi món lấy từ Bộ vật dụng (src/render/props.js, nhóm 'ven' – sửa ở thiet-ke/vat-dung/ rồi chép sang):
   mỗi món dựng 1 lần, gộp lưới theo chất liệu rồi thành InstancedMesh (nghìn bản, vài lệnh vẽ / món).
   Kiểu vùng theo D.canh: mặc định = đồng bằng (xóm nhà ống, nhà ngói, tre, chuối, cau, ruộng có bờ, trâu, cò, người đội nón, đèn đường, dây điện),
   'nui' = đèo (vách đá nhiều tầng, thác, hộ lan, biển cua, nhà sàn, nương ngô, người gùi, mây lưng chừng).
   Chung: cỏ, bụi, cây, đá, núi xa nhiều lớp, mây trôi, chim, khói bếp, bụi sau xe, nắng đổi màu theo quãng.
   Tránh chỗ có mốc (trạm, lán, cầu, ruộng bậc thang, đường lở, pano, cổng). Trả về upd(dt, k (0–1), vịTríXe, tốcĐộ, khoáTrời). */
import * as THREE from 'three';
import { buildProp } from '../render/props.js';

const KEEP = ['position', 'normal', 'uv'];
function gop(meshes, root) {
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const parts = meshes.map((m) => (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)));
  const n = parts.reduce((a, g) => a + g.attributes.position.count, 0), out = new THREE.BufferGeometry();
  for (const k of KEEP) { const sz = k === 'uv' ? 2 : 3, arr = new Float32Array(n * sz); let o = 0; for (const g of parts) { const a = g.attributes[k], c = g.attributes.position.count; if (a) arr.set(a.array.subarray(0, c * sz), o); o += c * sz; } out.setAttribute(k, new THREE.BufferAttribute(arr, sz)); }
  return out;
}

export function dungCanh(scene, { at, yawAt, N, P, NUI, D, sOf, sun, hemi, troi0 }) {
  let seed = 977; const R = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), sc = new THREE.Vector3(), eu = new THREE.Euler();
  const troi = new THREE.Color(troi0);
  const sB = D.bien != null ? sOf(D.bien) : N + 1, NN = Math.min(N, sB), nuiS = (s) => NUI && s < sB, bienS = (s) => s >= sB - 10;   // D.bien: hết đèo, ra biển (biển bên phải từ lat 42)

  /* ---- kho món: buildProp → gộp theo chất liệu → InstancedMesh ---- */
  const tatCa = [], nuiXa = [];
  function kho(id, opt, max, cfg = {}) {
    const { g, size } = buildProp(id, opt); g.updateMatrixWorld(true);
    const theoMat = new Map(); g.traverse((o) => { if (o.isMesh && o.visible) (theoMat.get(o.material) || theoMat.set(o.material, []).get(o.material)).push(o); });
    const ims = [];
    for (const [m0, arr] of theoMat) {
      let m = m0;
      if (cfg.phang) m = new THREE.MeshBasicMaterial({ color: cfg.phang, fog: false });
      else if (cfg.khongSuong || cfg.mo) { m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; if (cfg.khongSuong) m.fog = false; if (cfg.mo) { m.transparent = true; m.opacity = cfg.mo; m.depthWrite = false; } }
      const im = new THREE.InstancedMesh(gop(arr, g), m, max); im.count = 0; im.frustumCulled = false; scene.add(im); ims.push(im);
    }
    const K = { size, n: 0, ims,
      dat(x, y, z, yaw, k = 1, ky = k, kz = k) { if (K.n >= max) return false; q.setFromEuler(eu.set(0, yaw, 0)); mt.compose(v3.set(x, y, z), q, sc.set(k, ky, kz)); for (const im of ims) { im.setMatrixAt(K.n, mt); im.count = K.n + 1; } K.n++; return true; },
      dong(i, m) { for (const im of ims) im.setMatrixAt(i, m); },
      dem(n) { for (const im of ims) { im.count = n; im.instanceMatrix.needsUpdate = true; } } };
    tatCa.push(K); return K;
  }
  const bien = (id, opts, max, cfg) => opts.map((o) => kho(id, o, Math.ceil(max / opts.length), cfg));   // nhiều biến thể, mỗi biến thể 1 kho
  // mặt trước món (+z) quay về tim đường
  const huong = (s, lat) => { const p = at(s, lat), r = at(s, 0); return Math.atan2(r.x - p.x, r.z - p.z); };
  const datS = (K, s, lat, k = 1, yaw = null, y = 0) => { const p = at(s, lat); return K.dat(p.x, y, p.z, yaw == null ? huong(s, lat) : yaw, k); };

  /* ---- tránh đường (lưới băm tim đường) + tránh mốc ---- */
  const LUOI = 12, luoi = new Map();
  for (let i = 0; i <= N; i += 2) { const k = Math.floor(P[i].x / LUOI) + ',' + Math.floor(P[i].z / LUOI); (luoi.get(k) || luoi.set(k, []).get(k)).push(P[i]); }
  const xaDuong = (x, z, r) => { const gx = Math.floor(x / LUOI), gz = Math.floor(z / LUOI), n = Math.ceil(r / LUOI);
    for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) for (const p of luoi.get((gx + a) + ',' + (gz + b)) || []) if ((p.x - x) ** 2 + (p.z - z) ** 2 < r * r) return false; return true; };
  const cam = [], camS = (s0, s1, l0 = -1e9, l1 = 1e9) => cam.push([s0, s1, l0, l1]);
  camS(-20, 18, -9, 9); camS(N - 30, N + 10, -12, 12);
  const songs = [];
  for (const m of D.moc || []) {
    const s = sOf(m.at);
    if (m.loai === 'tram') camS(s - 16, s + 16, -24, 7);
    if (m.loai === 'mua') { const l = s + (m.lan || 70); camS(l - 9, l + 9, 3, 14); }
    if (m.loai === 'thung_sam') { const v = sOf(m.va); camS(v - 8, v + 8, 3, 10); }
    if (m.loai === 'vat') camS(s + 18, s + 32, m.ben * 9 - 6, m.ben * 9 + 6);
    if (m.loai === 'co') camS(s + 4, s + 90, -7, 7);
    if (m.loai === 'betong') camS(s, s + 12, 3, 10);
    if (m.loai === 'ruong') camS(s - 26, N + 10, 6, 1e9);
    if (m.loai === 'lo') camS(s + 24, s + 34 + (m.dai || 40), 0, 7);
    if (m.loai === 'cau') { const c = at(s + 20), y = yawAt(s + 20); songs.push({ c, t: new THREE.Vector2(Math.sin(y), Math.cos(y)) }); camS(s + 2, s + 38, -9, 9); }
  }
  const trongSong = (x, z) => songs.some(({ c, t }) => Math.abs((x - c.x) * t.x + (z - c.z) * t.y) < 15);
  const tranh = (s, lat) => cam.some(([a, b, l0, l1]) => s > a && s < b && lat > l0 && lat < l1);
  const ok = (s, lat, r) => { if (s < 0 || s > N || tranh(s, lat) || (bienS(s) && lat > 38)) return false; const p = at(s, lat); return !trongSong(p.x, p.z) && xaDuong(p.x, p.z, r); };

  /* =========== CHUNG: cỏ, bụi, cây, đá =========== */
  const co = bien('coven', (NUI ? ['#4f7a3a', '#6a8a48'] : ['#8aaa48', '#a8b858']).map((mau) => ({ mau })), 6000);
  const bui = bien('buicay', ['#3f6a30', '#56843c'].map((mau) => ({ mau })), 2400);
  const da = kho('tangda', {}, 500);
  for (let s = 0; s < N; s += .8) for (const sd of [-1, 1]) {
    const lat = sd * rr(4.9, nuiS(s) && sd < 0 ? 6 : 9), p = at(s, lat); if (tranh(s, lat) || !xaDuong(p.x, p.z, 4.5)) continue;
    pick(co).dat(p.x, 0, p.z, R() * 6, rr(.8, 1.5));
  }
  for (let s = 0; s < N; s += 2.2) for (const sd of [-1, 1]) {
    if (nuiS(s) && sd < 0 && R() < .6) continue;
    const lat = sd * rr(6, nuiS(s) && sd < 0 ? 6.4 : 16); if (!ok(s, lat, 5.2)) continue; datS(pick(bui), s, lat, rr(.7, 1.6), R() * 6);
  }
  for (let s = 0; s < N; s += 3) for (const sd of [-1, 1]) { if (nuiS(s) && sd < 0) continue; const lat = sd * rr(7, 60); if (R() < .5 || !ok(s, lat, 6)) continue; datS(da, s, lat, rr(.6, 1.8), R() * 6); }
  const cayT = bien('caytron', ['#4e7a38', '#5a8a3e', '#6a9040'].map((mau) => ({ mau })), 2600), thong = kho('thong', {}, NUI ? 2600 : 200);
  for (let s = 0; s < N; s += 2.4) for (const sd of [-1, 1]) {
    if (nuiS(s) && sd < 0) continue;   // trái là vách
    if (bienS(s)) continue;            // đoạn biển trồng phi lao, dừa riêng
    for (let t = 0; t < 2; t++) { const lat = sd * (10 + Math.pow(R(), 1.4) * 140); if (!ok(s, lat, 8)) continue; const k = rr(.8, 1.5);
      datS(NUI ? (R() < .7 ? thong : pick(cayT)) : (R() < .06 ? thong : pick(cayT)), s + rr(-1, 1), lat, NUI ? k * 1.3 : k, R() * 6); }
  }

  /* =========== NÚI XA nhiều lớp (màu pha sẵn về phía trời, không sương) + mây =========== */
  const lop = (n, l0, l1, h0, h1, c, pha) => {
    const K = kho('nuixa', {}, n, { phang: new THREE.Color(c).lerp(troi, pha) }), h8 = K.size.y; nuiXa.push(K);
    for (let i = 0; i < n; i++) { const s = R() * N, sd = R() < .5 ? -1 : 1, l = rr(l0, l1), p = at(s, sd * l), k = rr(h0, h1) / h8, rad = K.size.x / 2 * k * 1.3; if (rad > l * .6 || (s > sB - 40 && sd > 0) || !xaDuong(p.x, p.z, rad + 25)) continue; K.dat(p.x, -2, p.z, R() * 6, k * 1.3, k, k * 1.3); }
  };
  if (NUI) { lop(70, 70, 120, 30, 70, '#3f5e4c', .25); lop(80, 140, 230, 50, 110, '#5a7a74', .5); lop(70, 250, 380, 80, 160, '#7a92a0', .72); }
  else { lop(40, 170, 260, 18, 40, '#5f7e5a', .45); lop(50, 280, 420, 30, 70, '#7a90a0', .7); }
  const may = kho('cummay', {}, 30, { khongSuong: true });
  const cumMay = []; for (let i = 0; i < 30; i++) cumMay.push({ x: rr(-450, 450), z: rr(-450, 450), y: rr(75, 120), k: rr(3, 6), yaw: R() * 6 });
  if (NUI) { const mt2 = kho('cummay', {}, 70, { mo: .5 }); for (let i = 0; i < 70; i++) { const s = R() * NN, p = at(s, rr(30, 140)); mt2.dat(p.x, rr(8, 24), p.z, R() * 6, rr(4, 8), rr(1, 1.6), rr(3, 6)); } }

  /* =========== ĐỒNG BẰNG =========== */
  const khoi = [];   // nguồn khói bếp
  const SON = ['#e8dcc0', '#f0e4b8', '#d8e0c8', '#e8c8a0', '#c8d8e0', '#e0c0b0'], MAI = ['#a8452e', '#b85a3a', '#7a6a60'], HIEN = ['#c8382a', '#2f6e9e', '#2f9e4e', '#e0b020'];
  if (!NUI) {
    const nha = [];   // biến thể nhà ống: tầng × sơn
    for (let t = 1; t <= 3; t++) for (let i = 0; i < 2; i++) nha.push(kho('nhaong', { tang: t, mau: SON[(t * 2 + i) % SON.length], mai: MAI[i % 3], hienMau: HIEN[(i + t) % 4], bien: HIEN[(i + t + 1) % 4], hien: (i + t) % 3 !== 0 }, 140));
    const ngoi = bien('nhangoi', [{ mau: '#e8d098' }, { mau: '#d8c8a8', mai: '#8a5a40' }], 150), quan = kho('quannuoc', {}, 40);
    const xom = []; for (let s = rr(20, 60); s < N - 40; ) { const d = rr(70, 160); xom.push([s, s + d]); s += d + rr(90, 220); }
    const trongXom = (s) => xom.some(([a, b]) => s > a && s < b);
    for (const [a, b] of xom) for (const sd of [-1, 1]) {
      for (let s = a; s < b; ) {
        const K = R() < .1 ? quan : pick(nha), W = K.size.x, Dp = K.size.z, edge = rr(8.6, 10.5), lat = sd * (edge + Dp / 2);
        if (ok(s, lat, edge - .5) && ok(s - W / 2, sd * edge, edge - .5) && ok(s + W / 2, sd * edge, edge - .5)) { datS(K, s, lat); if (K !== quan && R() < .35) { const p = at(s, lat + sd * Dp * .3); khoi.push({ x: p.x, z: p.z, y: K.size.y }); } s += W + rr(.2, 2.4); }
        else s += 3;
      }
      for (let s = a; s < b; s += rr(9, 16)) { const K = pick(ngoi), lat = sd * rr(24, 32); if (ok(s, lat, 18)) { datS(K, s, lat); if (R() < .4) { const p = at(s, lat); khoi.push({ x: p.x, z: p.z, y: K.size.y }); } } }
    }
    const tre = kho('cayTre', {}, 700), chuoi = kho('chuoi', {}, 500), cau = kho('caycau', {}, 400);
    for (let s = 0; s < N; s += rr(8, 18)) for (const sd of [-1, 1]) { const lat = sd * rr(11, 70); if (!ok(s, lat, 10)) continue; for (let i = 0; i < 3; i++) datS(tre, s + rr(-2.5, 2.5), lat + rr(-2.5, 2.5), rr(1.1, 1.6), R() * 6); }
    for (let s = 0; s < N; s += rr(4, 10)) for (const sd of [-1, 1]) { const lat = sd * rr(8, 30); if (!trongXom(s) && R() < .7) continue; if (!ok(s, lat, 7.5)) continue; datS(R() < .6 ? chuoi : cau, s, lat, rr(.9, 1.2), R() * 6); }
    // ruộng: ô có bờ ghép thành cánh đồng ngoài xóm
    const ruong = [kho('oruong', { mau: '#9ab850' }, 500), kho('oruong', { nuoc: true }, 400)], RW = ruong[0].size.x * 1.4, RL = ruong[0].size.z * 1.4;
    for (let s = 10; s < N; s += RL) for (const sd of [-1, 1]) for (let r = 0; r < 6; r++) {
      if (trongXom(s)) continue; const lat = sd * (12 + RW / 2 + r * RW); if (!ok(s, lat, 10) || !ok(s - RL / 2, lat, 9) || !ok(s + RL / 2, lat, 9)) continue;
      datS(R() < .45 ? ruong[1] : ruong[0], s, lat, 1.4, yawAt(s), .01);
    }
    const rom = kho('rom', {}, 120), trau = kho('trau', {}, 60), coT = kho('cotrang', {}, 260);
    for (let i = 0; i < 120; i++) { const s = R() * N, lat = (R() < .5 ? -1 : 1) * rr(14, 60); if (ok(s, lat, 10)) datS(rom, s, lat, rr(1.2, 1.7), R() * 6); }
    for (let i = 0; i < 60; i++) { const s = R() * N, lat = (R() < .5 ? -1 : 1) * rr(16, 55); if (!ok(s, lat, 12)) continue; datS(trau, s, lat, 1, R() * 6); for (let k = 0; k < 2; k++) datS(coT, s + rr(-3, 3), lat + rr(-3, 3), 1.2, R() * 6); }
    for (let i = 0; i < 140; i++) { const s = R() * N, lat = (R() < .5 ? -1 : 1) * rr(15, 70); if (ok(s, lat, 10)) datS(coT, s, lat, 1.2, R() * 6); }
    const nguoi = bien('nguoinon', ['#2f6e9e', '#c8382a', '#e0dcd4'].map((ao) => ({ ao })), 300);
    for (let i = 0; i < 300; i++) { const s = R() * N, sd = R() < .5 ? -1 : 1, lat = sd * (trongXom(s) ? rr(6, 8.2) : R() < .5 ? rr(6, 7.5) : rr(14, 60)); if (ok(s, lat, 5.5)) datS(pick(nguoi), s, lat, 1, R() * 6); }
    const den = kho('denduong', {}, 200), km = kho('cotkm', {}, 40), xe = kho('xemay', {}, 160);
    for (const [a, b] of xom) for (let s = a; s < b; s += 22) if (!tranh(s, -6.4)) datS(den, s, -6.4);
    for (let s = 50; s < N; s += 100) if (!tranh(s, -4.6)) datS(km, s, -4.6);
    for (const [a, b] of xom) for (let s = a; s < b; s += rr(3, 9)) { const sd = R() < .5 ? -1 : 1, lat = sd * rr(6.4, 8); if (ok(s, lat, 5.8)) datS(xe, s, lat, 1, yawAt(s) + Math.PI / 2 + rr(-.3, .3)); }
    // dây điện giữa các cột (cột do drive.js đặt ở lat 5.8, mỗi 45 m từ s = 10)
    const day = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#2a2a2e' }), 200); day.count = 0; day.frustumCulled = false; scene.add(day);
    for (let s = 10; s + 45 < N && day.count < 200; s += 45) for (const o of [-.6, .6]) { const pa = at(s, 5.8 + o), pb = at(s + 45, 5.8 + o), l = Math.hypot(pb.x - pa.x, pb.z - pa.z);
      q.setFromEuler(eu.set(0, Math.atan2(pb.x - pa.x, pb.z - pa.z), 0)); mt.compose(v3.set((pa.x + pb.x) / 2, 6.45, (pa.z + pb.z) / 2), q, sc.set(.03, .03, l)); day.setMatrixAt(day.count++, mt); }
  }

  /* =========== NÚI =========== */
  if (NUI) {
    const vach = kho('vachda', {}, 700), V = vach.size;
    for (let s = 0; s < NN; s += V.z * .55) {
      if ([-.6, 0, .6].some((k) => tranh(s + k * V.z * 1.9, -9))) continue;   // khối vách dài: xét cả hai đầu, kẻo trùm sang trạm / mốc
      datS(vach, s, -6.6 - V.x * .9, rr(1.3, 1.9), yawAt(s) + rr(-.3, .3));
      if (R() < .6) datS(vach, s + rr(-3, 3), -17 - R() * 4, rr(2.2, 3.2), yawAt(s) + rr(-.5, .5));
      if (R() < .35) datS(pick(bui), s, -6.2, rr(.6, 1), R() * 6, rr(.5, 4));
    }
    const thac = kho('thacvach', {}, 12);
    for (let s = 120; s < NN - 60; s += rr(200, 320)) if (!tranh(s, -6)) datS(thac, s, -6.4, 1);
    const hl = kho('holan', {}, Math.ceil(N / 5) + 10), L = hl.size.z;
    for (let s = 2; s < NN; s += L) if (!tranh(s, 4.6)) datS(hl, s, 4.65, 1, yawAt(s));
    const cuaP = kho('biencua', {}, 60), cuaT = kho('biencua', { trai: true }, 60);
    for (let s = 30; s < NN - 20; s += 12) { const a = yawAt(s - 10), b = yawAt(s + 10), d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); if (Math.abs(d) < .45 || tranh(s - 15, 5.4)) continue;
      datS(d > 0 ? cuaT : cuaP, s - 15, 5.4, 1, yawAt(s - 15) + Math.PI); s += 30; }
    const km = kho('cotkm', { dau: '#2f6e9e' }, 40);
    for (let s = 50; s < NN; s += 100) if (!tranh(s, 5.6)) datS(km, s, 5.6);
    const san = bien('nhasanto', [{}, { mau: '#9a7a52', mai: '#4a4038' }], 120);
    for (let s = rr(60, 140); s < NN - 40; s += rr(110, 220)) { const n = 2 + Math.floor(R() * 4); for (let i = 0; i < n; i++) { const ss = s + i * rr(11, 16), lat = rr(14, 40), K = pick(san); if (!ok(ss, lat, 10)) continue; datS(K, ss, lat); if (R() < .6) { const p = at(ss, lat); khoi.push({ x: p.x, z: p.z, y: K.size.y * .9 }); } } }
    const ngo = kho('nuongngo', {}, 900), NG = ngo.size.x * 1.2;
    for (let s = 20; s < NN; s += rr(60, 140)) { const lat0 = rr(12, 50); for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) if (ok(s + a * NG, lat0 + b * NG, 9)) datS(ngo, s + a * NG, lat0 + b * NG, 1.2, yawAt(s)); }
    const gui = bien('nguoigui', [{}, { ao: '#3a2a4a' }], 90);
    for (let i = 0; i < 90; i++) { const s = R() * NN, lat = R() < .7 ? rr(5.4, 6.4) : rr(14, 40); if (ok(s, lat, 5)) datS(pick(gui), s, lat, 1, yawAt(s) + (R() < .5 ? 0 : Math.PI)); }
  }
  /* =========== BIỂN (D.bien → đích): đồi cát, phi lao chắn gió, ruộng muối bên trái; bãi cát, dừa, thuyền thúng, lưới, chòi canh bên phải; thuyền ngoài khơi =========== */
  if (D.bien != null) {
    const pl = kho('philao', {}, 1600), dua = kho('dua', {}, 300), cat = kho('doicat', {}, 400), muoi = kho('ruongmuoi', {}, 400), MW = muoi.size.x * 1.3, ML = muoi.size.z * 1.3;
    for (let s = sB; s < N; s += 4.5) { for (const lat of [-11, -14]) if (ok(s, lat, 9)) datS(pl, s + rr(-1, 1), lat + rr(-1, 1), rr(.9, 1.3), R() * 6); if (R() < .3 && ok(s, 12, 9)) datS(pl, s + rr(-1, 1), rr(11, 14), rr(.9, 1.3), R() * 6); }
    for (let s = sB; s < N; s += 3) { const lat = rr(-90, -20); if (R() < .45 && ok(s, lat, 12)) datS(pl, s, lat, rr(.8, 1.3), R() * 6); }
    for (let s = sB; s < N; s += 7) { const lat = rr(20, 37); if (ok(s, lat, 14)) datS(dua, s, lat, rr(1, 1.4), R() * 6); }
    for (let s = sB; s < N; s += 6) for (const sd of [-1, 1]) { const lat = sd > 0 ? rr(17, 30) : rr(-70, -20); if (R() < (sd > 0 ? .25 : .6) && ok(s, lat, 14)) datS(cat, s, lat, rr(.7, 1.4), R() * 6); }
    for (let s = sB + 30; s < N; s += rr(120, 200)) { const n = 4 + Math.floor(R() * 4); for (let a = 0; a < n; a++) for (let b = 0; b < 4; b++) { const ss = s + a * ML, lat = -20 - MW / 2 - b * MW; if (ok(ss, lat, 16)) datS(muoi, ss, lat, 1.3, yawAt(ss), .01); } }
    const thung = kho('thuyenthung', {}, 80), luoi = kho('luoi', {}, 60), choi = kho('chongcanh', {}, 12), thuyen = kho('thuyen', {}, 60), nguoi = bien('nguoinon', [{ ao: '#e0dcd4' }, { ao: '#2f6e9e' }], 80);
    for (let s = sB + 20; s < N; s += rr(12, 30)) { if (ok(s, 34, 20)) datS(thung, s, rr(33, 38), 1.2, R() * 6); if (R() < .5 && ok(s + 5, 28, 18)) datS(luoi, s + 5, rr(24, 30), 1, yawAt(s)); if (R() < .4 && ok(s, 30, 18)) datS(pick(nguoi), s + 2, rr(26, 36), 1, R() * 6); }
    for (let s = sB + 60; s < N; s += rr(150, 260)) if (ok(s, 30, 20)) datS(choi, s, 32, 1.2);
    for (let i = 0; i < 60; i++) { const s = sB + R() * (N - sB), p = at(s, rr(70, 320)); thuyen.dat(p.x, .1, p.z, R() * 6, rr(1.4, 2.2)); }
    for (let s = sB; s < N; s += rr(20, 50)) { const lat = rr(-40, -8); if (ok(s, lat, 7)) datS(pick(nguoi), s, lat, 1, R() * 6); }
    // xóm chài gần đích (nhà 1 tầng mái ngói, quay ra đường)
    const nha = [kho('nhaong', { tang: 1, mau: '#e0e8e8', mai: '#3f6e8a', hien: false }, 40), kho('nhaong', { tang: 1, mau: '#f0e4b8', mai: '#a8452e', hienMau: '#2f6e9e' }, 40), kho('nhangoi', { mau: '#e8e0c8', mai: '#8a5a40' }, 30)];
    for (let s = N - 170; s < N - 35; ) { const K = pick(nha), lat = -(9 + K.size.z / 2); if (ok(s, lat, 8.5)) { datS(K, s, lat); if (R() < .4) { const p = at(s, lat); khoi.push({ x: p.x, z: p.z, y: K.size.y }); } s += K.size.x + rr(.5, 3); } else s += 3; }
    const km = kho('cotkm', {}, 30); for (let s = Math.ceil(sB / 100) * 100 + 50; s < N; s += 100) if (!tranh(s, -4.6)) datS(km, s, -4.6);
  }
  for (const K of tatCa) for (const im of K.ims) im.instanceMatrix.needsUpdate = true;
  /* ---- chia ô: món đứng yên → mỗi ô 100 m một InstancedMesh có khung bao riêng; máy bỏ qua ô ngoài tầm nhìn (frustum) và ô xa quá sương (o.visible ở upd).
     Trước đây cả quãng (hàng nghìn món, ~1,7 triệu tam giác) bị vẽ mỗi khung. Không chia: mây (động) và núi xa (luôn ở xa). ---- */
  const O = 100, oDuong = [], khongChia = new Set([may, ...nuiXa]);
  for (const K of tatCa) {
    if (khongChia.has(K) || K.n < 8) continue;
    const moi = [], thua = (scene.userData.fogK || 1) < 1 && K.n >= 40;   // đồ hoạ Thấp: món dày (≥ 40 bản) bớt một nửa
    for (const im of K.ims) {
      const nhom = new Map(), m4 = new THREE.Matrix4(), p3 = new THREE.Vector3();
      for (let i = 0; i < im.count; i++) { if (thua && i % 2) continue; im.getMatrixAt(i, m4); p3.setFromMatrixPosition(m4); const k = Math.floor(p3.x / O) + ',' + Math.floor(p3.z / O); (nhom.get(k) || nhom.set(k, []).get(k)).push(m4.clone()); }
      for (const [k, ds] of nhom) {
        const c = new THREE.InstancedMesh(im.geometry, im.material, ds.length); ds.forEach((m, i) => c.setMatrixAt(i, m)); c.instanceMatrix.needsUpdate = true;
        c.computeBoundingSphere(); c.frustumCulled = true; c.renderOrder = im.renderOrder; scene.add(c); moi.push(c);
        const [gx, gz] = k.split(',').map(Number); oDuong.push({ c, x: (gx + .5) * O, z: (gz + .5) * O });
      }
      scene.remove(im);
    }
    K.ims = moi;
  }

  /* ---- động: chim, khói bếp, bụi sau xe ---- */
  const chim = kho('chim', {}, 30), dan = []; for (let i = 0; i < 30; i++) dan.push({ a: R() * 6, r: rr(6, 18), h: rr(18, 34), f: R() * 6 });
  const khoiK = kho('khoibep', {}, 400, { mo: .5 }), kp = []; for (const k of khoi.slice(0, 80)) for (let i = 0; i < 5; i++) kp.push({ k, t: i / 5 });
  const buiK = kho('khoibep', {}, 40, { mo: .22 }), bp = []; let bi = 0; for (let i = 0; i < 40; i++) bp.push({ t: 9, x: 0, z: 0 });

  /* ---- nắng đổi theo quãng ---- */
  const MOC_TROI = D.troi ? D.troi   // D.troi = [[k, nền, nắng, độ nắng, độ trời]…] tự đặt (vd. Đường 4: trưa → chiều → nửa đêm)
    : D.bien != null
    ? [[0, '#c8d4d8', '#fff0d8', 2.2, 1.4], [D.bien, '#cfdce2', '#fff8ec', 2.5, 1.5], [1, '#bfe2f2', '#fff4dc', 2.7, 1.55]]
    : NUI
    ? [[0, '#c8d4d8', '#fff0d8', 2.2, 1.4], [.5, '#cfdce2', '#fff8ec', 2.5, 1.5], [1, '#e2d4bc', '#ffd8a0', 2.0, 1.25]]
    : [[0, '#d8e4e8', '#ffe8c0', 2.0, 1.35], [.45, '#cfe0ea', '#fff8ee', 2.6, 1.5], [1, '#f0d8b0', '#ffc888', 2.1, 1.25]];
  const cA = new THREE.Color(), cB = new THREE.Color(), tmp = new THREE.Vector3();

  let oT = 0;
  return function upd(dt, k, pos, v, khoa) {
    if ((oT -= dt) <= 0) { oT = .25; const xa = (scene.fog?.far || 400) * .9 + O * .5; for (const o of oDuong) o.c.visible = (o.x - pos.x) ** 2 + (o.z - pos.z) ** 2 < xa * xa; }   // ô xa quá sương: không vẽ
    if (!khoa) {
      let i = 0; while (i < MOC_TROI.length - 2 && k > MOC_TROI[i + 1][0]) i++;
      const [k0, b0, s0, si0, h0] = MOC_TROI[i], [k1, b1, s1, si1, h1] = MOC_TROI[i + 1], f = Math.max(0, Math.min(1, (k - k0) / (k1 - k0)));
      cA.set(b0).lerp(cB.set(b1), f); scene.background.copy(cA); scene.fog.color.copy(cA);
      sun.color.set(s0).lerp(cB.set(s1), f); sun.intensity = si0 + (si1 - si0) * f; hemi.intensity = h0 + (h1 - h0) * f;
      sun.position.set(-40, 60 - k * 28, 20 + k * 30);
      if (D.bien != null) { const f2 = Math.max(0, Math.min(1, (k - D.bien) * 12)); const fk = scene.userData.fogK || 1; scene.fog.near = (40 + f2 * 40) * fk; scene.fog.far = (220 + f2 * 180) * fk; }
    }
    // mây trôi, quấn quanh xe
    cumMay.forEach((c, i) => { c.x += dt * 2.2; const dx = c.x - pos.x, dz = c.z - pos.z; if (dx > 450) c.x -= 900; if (dx < -450) c.x += 900; if (dz > 450) c.z -= 900; if (dz < -450) c.z += 900;
      q.setFromEuler(eu.set(0, c.yaw, 0)); mt.compose(tmp.set(c.x, c.y, c.z), q, sc.set(c.k, c.k * .8, c.k)); may.dong(i, mt); });
    may.dem(cumMay.length);
    // chim lượn trước xe, nhấp nhô
    dan.forEach((b, i) => { b.a += dt * .25; b.f += dt * 9; q.setFromEuler(eu.set(0, -b.a, 0));
      mt.compose(tmp.set(pos.x + Math.cos(b.a + i * .2) * (b.r + 30), b.h + Math.sin(b.a * 3 + i) * 2 + Math.sin(b.f) * .15, pos.z - 60 + Math.sin(b.a + i * .2) * b.r), q, sc.set(3, 3 * (.6 + Math.abs(Math.sin(b.f)) * .6), 3)); chim.dong(i, mt); });
    chim.dem(dan.length);
    // khói bếp gần xe: bay lên, to dần
    let n = 0;
    for (const p of kp) { p.t += dt * .18; if (p.t > 1) p.t -= 1; if ((p.k.x - pos.x) ** 2 + (p.k.z - pos.z) ** 2 > 200 * 200) continue;
      const r = 1 + p.t * 3.5; mt.compose(tmp.set(p.k.x + p.t * 2.5, p.k.y + p.t * 7, p.k.z + p.t * 1.2), q.identity(), sc.set(r, r, r)); khoiK.dong(n++, mt); }
    khoiK.dem(n);
    // bụi sau bánh xe
    if (v > 4) { const b = bp[bi = (bi + 1) % bp.length]; if (b.t > .9 || R() < .5) { b.t = 0; b.x = pos.x + rr(-.4, .4); b.z = pos.z + rr(-.4, .4); } }
    n = 0; for (const b of bp) { b.t += dt * 1.4; if (b.t > 1) continue; const r = .3 + b.t * 1.2; mt.compose(tmp.set(b.x, b.t * .4, b.z), q.identity(), sc.set(r, r * .6, r)); buiK.dong(n++, mt); }
    buiK.dem(n);
  };
}
