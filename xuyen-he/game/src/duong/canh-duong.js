/* Bối cảnh dày dọc quãng đường (dùng chung cho mọi quãng; drive.js gọi dungCanh sau khi dựng đường + mốc).
   Kiểu vùng theo D.canh: mặc định = đồng bằng (xóm nhà ống, tre, ruộng có bờ, trâu, coTrang, người đi đường, cột điện có dây),
   'nui' = đèo (vách đá nhiều tầng, thác trên vách, nhà sàn bên vực, hộ lan, biển cua, mây lưng chừng).
   Chung: cỏ ven đường, bụi, cây nhiều loại, núi xa nhiều lớp, mây trời trôi, chim bay, khói bếp, bụi sau xe, nắng đổi màu theo quãng.
   Mọi thứ là InstancedMesh (mỗi loại 1 lệnh vẽ). Tránh chỗ có mốc (trạm, lán, cầu, ruộng bậc thang, đường lở, pano).
   Trả về hàm cập nhật upd(dt, k (0–1 quãng), vịTríXe, tốcĐộ, khoáTrời). */
import * as THREE from 'three';

export function dungCanh(scene, { at, yawAt, N, P, NUI, D, sOf, sun, hemi, troi0 }) {
  let seed = 977; const R = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, ...o });
  const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), sc = new THREE.Vector3(), eu = new THREE.Euler(), col = new THREE.Color();

  /* ---- bộ đếm instance: mỗi loại 1 InstancedMesh, tự cắt số lượng ---- */
  const kho = [];
  const loai = (geo, mat, max) => { const m = new THREE.InstancedMesh(geo, mat, max); m.count = 0; m.frustumCulled = false; kho.push(m); scene.add(m); return m; };
  const dat = (m, x, y, z, yaw, sx, sy, sz, c, tilt = 0) => {
    if (m.count >= m.instanceMatrix.count) return -1;
    q.setFromEuler(eu.set(tilt, yaw, 0)); mt.compose(v3.set(x, y, z), q, sc.set(sx, sy, sz)); m.setMatrixAt(m.count, mt);
    if (c) m.setColorAt(m.count, col.set(c)); return m.count++;
  };
  // đặt theo khung đường: s (dọc), lat (+ phải), y; kích thước sx ngang đường, sy cao, sz dọc đường
  const datS = (m, s, lat, y, sx, sy, sz, c, yawThem = 0) => { const p = at(s, lat); return dat(m, p.x, y, p.z, yawAt(s) + yawThem, sx, sy, sz, c); };

  /* ---- tránh đường (lưới băm điểm tim đường) + tránh mốc ---- */
  const LUOI = 12, luoi = new Map();
  for (let i = 0; i <= N; i += 2) { const k = Math.floor(P[i].x / LUOI) + ',' + Math.floor(P[i].z / LUOI); (luoi.get(k) || luoi.set(k, []).get(k)).push(P[i]); }
  const xaDuong = (x, z, r) => { const gx = Math.floor(x / LUOI), gz = Math.floor(z / LUOI), n = Math.ceil(r / LUOI);
    for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) for (const p of luoi.get((gx + a) + ',' + (gz + b)) || []) if ((p.x - x) ** 2 + (p.z - z) ** 2 < r * r) return false; return true; };
  const cam = [];   // [s0, s1, lat0, lat1]
  const camS = (s0, s1, l0 = -1e9, l1 = 1e9) => cam.push([s0, s1, l0, l1]);
  camS(-20, 18, -9, 9);   // chỗ xuất phát
  camS(N - 30, N + 10, -12, 12);   // cổng đích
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
  const ok = (s, lat, r) => { if (s < 0 || s > N || tranh(s, lat)) return false; const p = at(s, lat); return !trongSong(p.x, p.z) && xaDuong(p.x, p.z, r); };

  /* ---- hình dùng chung ---- */
  const G = {
    hop: new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0),          // gốc ở đáy
    hopG: new THREE.BoxGeometry(1, 1, 1),                              // gốc ở tâm
    mai: new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4).translate(0, .5, 0),   // mái chóp 4 mặt, đáy vuông 1×1
    tru: new THREE.CylinderGeometry(.5, .5, 1, 7).translate(0, .5, 0),
    non: new THREE.ConeGeometry(.5, 1, 7).translate(0, .5, 0),
    cau: new THREE.IcosahedronGeometry(.5, 0),
    cau1: new THREE.IcosahedronGeometry(.5, 1),
    tamgiac: new THREE.CylinderGeometry(.5, .5, .06, 3).rotateX(Math.PI / 2),
    mat: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    dung: new THREE.PlaneGeometry(1, 1),
  };
  const mTrang = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .9 });   // màu từng instance
  const mt2 = () => mTrang.clone();

  /* =====================================================================================
     CHUNG: cỏ, bụi, cây, đá
     ===================================================================================== */
  const co = loai(G.non, mt2(), 6000), bui = loai(G.cau, mt2(), 2500), da = loai(G.cau, M('#8a8278', { flatShading: true }), 600);
  const thanC = loai(G.tru, M('#5a3e28'), 2600), tanTron = loai(G.cau, mt2(), 2600), tanThong = loai(G.non, mt2(), 2600);
  const XANH_CO = NUI ? ['#4f7a3a', '#5a8442', '#6a8a48', '#7a9a50'] : ['#7a9a40', '#8aaa48', '#9ab850', '#6e9040', '#a8b858'];
  for (let s = 0; s < N; s += .7) for (const sd of [-1, 1]) {
    const lat = sd * rr(4.9, NUI && sd < 0 ? 6 : 9); if (tranh(s, lat) || !xaDuong(at(s, lat).x, at(s, lat).z, 4.5)) continue;
    const h = rr(.25, .7); datS(co, s + rr(-.3, .3), lat, 0, rr(.25, .5), h, rr(.25, .5), pick(XANH_CO));
  }
  for (let s = 0; s < N; s += 2.2) for (const sd of [-1, 1]) {
    if (NUI && sd < 0 && R() < .6) continue;
    const lat = sd * rr(6, NUI && sd < 0 ? 6.4 : 16); if (!ok(s, lat, 5.2)) continue;
    const k = rr(.7, 1.8); datS(bui, s, lat, k * .3, k * rr(1, 1.5), k * .8, k * rr(1, 1.5), pick(['#3f6a30', '#4a7a36', '#56843c', '#3a5e2c']));
  }
  // cây: tán tròn nhiều màu (đồng bằng) / thông + tán tròn (núi); dày hơn ở xa
  const cay = (s, lat, k, thong) => {
    const p = at(s, lat), h = (thong ? 2.6 : 2.2) * k;
    dat(thanC, p.x, 0, p.z, 0, .32 * k, h, .32 * k);
    if (thong) { for (let t = 0; t < 3; t++) dat(tanThong, p.x, h * .55 + t * 1.25 * k, p.z, R() * 3, (2.8 - t * .7) * k, 2 * k, (2.8 - t * .7) * k, pick(['#2f5a34', '#2a5030', '#36643a'])); }
    else dat(tanTron, p.x, h + 1.1 * k, p.z, R() * 3, rr(2.6, 3.6) * k, rr(2.2, 3) * k, rr(2.6, 3.6) * k, pick(['#4e7a38', '#5a8a3e', '#46702f', '#6a9040', '#3e6a34']));
  };
  for (let s = 0; s < N; s += 2.4) for (const sd of [-1, 1]) {
    if (NUI && sd < 0) continue;   // trái là vách
    for (let t = 0; t < 2; t++) { const lat = sd * (10 + Math.pow(R(), 1.4) * 140); if (!ok(s, lat, 8)) continue; cay(s + rr(-1, 1), lat, rr(.8, 1.6), NUI ? R() < .7 : R() < .08); }
  }
  for (let s = 0; s < N; s += 3) for (const sd of [-1, 1]) { const lat = sd * rr(7, 60); if (NUI && sd < 0) continue; if (R() < .5 || !ok(s, lat, 6)) continue; const k = rr(.4, 1.2), p = at(s, lat); dat(da, p.x, k * .2, p.z, R() * 6, k * rr(1, 1.8), k * .8, k * rr(1, 1.6)); }

  /* =====================================================================================
     NÚI XA nhiều lớp (không sương: màu pha sẵn về phía trời) + mây trời
     ===================================================================================== */
  const troi = new THREE.Color(troi0);
  const lop = (n, l0, l1, h0, h1, c, pha, sides = 7) => {
    const m = loai(new THREE.ConeGeometry(1, 1, sides).translate(0, .5, 0), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), n);
    const c0 = new THREE.Color(c).lerp(troi, pha);
    for (let i = 0; i < n; i++) { const s = R() * N, sd = R() < .5 ? -1 : 1, l = rr(l0, l1), p = at(s, sd * l), h = rr(h0, h1), rad = Math.min(h * rr(1.1, 1.8), l * .55); if (!xaDuong(p.x, p.z, rad + 25)) continue; dat(m, p.x, -2, p.z, R() * 6, rad, h, rad, c0.clone().offsetHSL(0, 0, rr(-.03, .03)).getStyle()); }
  };
  if (NUI) { lop(70, 70, 120, 30, 70, '#3f5e4c', .25); lop(80, 140, 230, 50, 110, '#5a7a74', .5); lop(70, 250, 380, 80, 160, '#7a92a0', .72, 6); }
  else { lop(40, 170, 260, 18, 40, '#5f7e5a', .45); lop(50, 280, 420, 30, 70, '#7a90a0', .7, 6); }
  // mây trời: cụm cầu trắng, trôi theo gió, quấn quanh xe
  const may = loai(G.cau1, new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#c8ccd4', fog: false, transparent: true, opacity: .92 }), 260);
  const cumMay = []; for (let i = 0; i < 26; i++) { const c = { x: rr(-450, 450), z: rr(-450, 450), y: rr(75, 120), b: [] }; for (let j = 0; j < 10; j++) c.b.push([rr(-14, 14), rr(-2, 4), rr(-7, 7), rr(8, 16)]); cumMay.push(c); }
  // mây lưng chừng (núi): tấm mờ nằm ngang dưới tầm núi, bên vực
  const mayThap = NUI ? loai(G.cau1, new THREE.MeshBasicMaterial({ color: '#f2f4f6', transparent: true, opacity: .5, depthWrite: false }), 90) : null;
  if (mayThap) for (let i = 0; i < 90; i++) { const s = R() * N, p = at(s, rr(30, 140)); dat(mayThap, p.x, rr(10, 28), p.z, R() * 6, rr(20, 45), rr(2, 4), rr(10, 22)); }

  /* =====================================================================================
     ĐỒNG BẰNG: xóm nhà ống, quán, tre, chuối, cau, ruộng có bờ, rơm, trâu, coTrang, người, xe đỗ, đèn đường, cột km, dây điện
     ===================================================================================== */
  const tuong = loai(G.hop, mt2(), 900), maiN = loai(G.mai, mt2(), 900), cua = loai(G.hopG, M('#3a2e28'), 900), so = loai(G.hopG, M('#5a7a8a', { roughness: .3, metalness: .2 }), 2400);
  const hien = loai(G.hopG, mt2(), 500), bien = loai(G.hopG, mt2(), 500), bon = loai(G.tru, M('#c8ccd0', { roughness: .25, metalness: .7 }), 400), lan = loai(G.hop, mt2(), 900);
  const khoi = [];   // nguồn khói bếp
  const SON = ['#e8dcc0', '#f0e4b8', '#d8e0c8', '#e8c8a0', '#c8d8e0', '#f2ede0', '#e0c0b0', '#d8d0a8', '#b8d0c0', '#f0d8a0'];
  const MAI = ['#a8452e', '#984030', '#b85a3a', '#7a6a60', '#8a8a88', '#5a6a78'];
  // nhà ống / nhà mái ngói: mặt tiền quay ra đường. edge = khoảng cách mặt tiền tới tim đường
  function nhaOng(s, sd, edge) {
    const W = rr(3.6, 5.2), Dp = rr(7, 12), tang = R() < .55 ? 1 : R() < .7 ? 2 : 3, H = tang * 3.2 + .3, lat = sd * (edge + Dp / 2);
    if (!ok(s, lat, edge - .5) || !ok(s - W / 2, sd * edge, edge - .5) || !ok(s + W / 2, sd * edge, edge - .5)) return false;
    const c = pick(SON); datS(tuong, s, lat, 0, Dp, H, W, c);
    if (tang === 1) datS(maiN, s, lat, H, Dp + .8, rr(1.6, 2.4), W + .6, pick(MAI));
    else { datS(lan, s, lat, H, Dp, .5, W, c); if (R() < .7) datS(bon, s + rr(-1, 1), lat + sd * rr(0, 2), H + .5, .9, 1.4, .9); if (R() < .5) datS(maiN, s, lat + sd * Dp * .25, H + .5, Dp * .5, 1.4, W, pick(MAI)); }
    const mt = sd * (edge - .04);   // mặt tiền
    datS(cua, s, mt, 1.15, .12, 2.3, Math.min(2.6, W * .55));
    for (let t = 1; t < tang; t++) { datS(so, s - W * .22, mt, t * 3.2 + 1.5, .1, 1.1, W * .3); datS(so, s + W * .22, mt, t * 3.2 + 1.5, .1, 1.1, W * .3); datS(lan, s, mt - sd * .5, t * 3.2 + .1, 1, .9, W, '#d8d4c8'); }
    if (R() < .45) { datS(hien, s, mt - sd * .9, 2.7, 1.9, .12, W + .2, pick(['#c8382a', '#2f6e9e', '#2f9e4e', '#e0b020', '#8a3a7a', '#e8501c'])); datS(bien, s, mt - sd * .05, 3, .08, .7, W * .85, pick(['#c8141d', '#2f6e9e', '#f2ede0', '#2f9e4e', '#e0b020'])); }
    if (R() < .35) { const p = at(s + sd * W * .3, lat + sd * Dp * .3); khoi.push({ x: p.x, z: p.z, y: H + (tang === 1 ? 1.5 : .8) }); }
    return W;
  }
  // nhà sàn (núi): 6 cột, sàn cao, mái dốc
  const cot = loai(G.hop, M('#5a3e28'), 1400);
  function nhaSan(s, lat, sd) {
    const W = rr(6, 9), Dp = rr(5, 7); if (!ok(s, lat, 9) || !ok(s - W / 2, lat, 9) || !ok(s + W / 2, lat, 9)) return false;
    for (const a of [-.45, .45]) for (const b of [-.45, 0, .45]) datS(cot, s + b * W, lat + a * Dp, 0, .22, 1.7, .22);
    datS(tuong, s, lat, 1.7, Dp, 2.2, W, pick(['#8a6a4a', '#9a7a52', '#7a5a3e', '#a8865a']));
    datS(maiN, s, lat, 3.9, Dp + 1.6, rr(2.6, 3.4), W + 1.4, pick(['#5a4a38', '#4a4038', '#6a5a44', '#7a7a70']));
    datS(cua, s, lat - sd * (Dp / 2 + .02), 2.7, .1, 1.6, 1.1);
    if (R() < .6) { const p = at(s, lat); khoi.push({ x: p.x, z: p.z, y: 5.6 }); }
    return W;
  }

  if (!NUI) {
    // xóm: đoạn có nhà dày hai bên, giữa các xóm là ruộng + tre
    const xom = []; for (let s = rr(20, 60); s < N - 40; ) { const d = rr(70, 160); xom.push([s, s + d]); s += d + rr(90, 220); }
    const trongXom = (s) => xom.some(([a, b]) => s > a && s < b);
    for (const [a, b] of xom) for (const sd of [-1, 1]) {
      for (let s = a; s < b; ) { const w = nhaOng(s, sd, rr(8.6, 10.5)); s += (w || 3) + rr(.2, 2.6); }
      for (let s = a; s < b; s += rr(6, 14)) { const W2 = rr(5, 8); nhaOng(s, sd, rr(22, 30)) || (W2 && 0); }   // hàng nhà thứ hai
    }
    // tre: bụi nhiều cây mảnh + ngọn rủ; chuối; cau
    const tre = loai(G.tru, M('#7a9a3a'), 3800), ngonTre = loai(G.non, mt2(), 3800);
    const chuoiT = loai(G.tru, M('#8aa04a'), 500), laChuoi = loai(G.hopG, M('#6aa83a', { side: THREE.DoubleSide }), 2500);
    const cauT = loai(G.tru, M('#9a8a6a'), 500), tanCau = loai(G.cau, M('#4e8a34'), 500);
    for (let s = 0; s < N; s += rr(9, 22)) for (const sd of [-1, 1]) {
      const lat = sd * rr(11, 70); if (!ok(s, lat, 10)) continue;
      const n = 6 + Math.floor(R() * 10); for (let i = 0; i < n; i++) { const p = at(s + rr(-2, 2), lat + rr(-2, 2)), h = rr(6, 11), t = rr(-.18, .18); dat(tre, p.x, 0, p.z, R() * 6, .14, h, .14, null, t); dat(ngonTre, p.x + Math.sin(t) * h * .3, h * .7, p.z, R() * 6, rr(1.6, 2.6), rr(2.6, 4), rr(1.6, 2.6), pick(['#6a9a3a', '#7aaa42', '#8ab04a', '#5e8a34'])); }
    }
    for (let s = 0; s < N; s += rr(5, 12)) for (const sd of [-1, 1]) {
      const lat = sd * rr(8, 30); if (!trongXom(s) && R() < .7) continue; if (!ok(s, lat, 7.5)) continue;
      const p = at(s, lat);
      if (R() < .6) { const h = rr(2, 3); dat(chuoiT, p.x, 0, p.z, 0, .3, h, .3); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + R(); dat(laChuoi, p.x + Math.sin(a) * .7, h + .2, p.z + Math.cos(a) * .7, a, .05, .45, 1.8, null, .6); } }
      else { const h = rr(7, 11); dat(cauT, p.x, 0, p.z, 0, .22, h, .22); dat(tanCau, p.x, h + .4, p.z, R() * 6, 2.4, 1.6, 2.4); }
    }
    // ruộng: ô nước + bờ đất, ngoài xóm
    const nuoc = loai(G.mat, M('#8ab0b8', { roughness: .15, metalness: .1 }), 900), bo = loai(G.hop, M('#8a7a52'), 3600), lua = loai(G.mat, mt2(), 900);
    for (let s = 10; s < N; s += 18) for (const sd of [-1, 1]) for (let r = 0; r < 6; r++) {
      if (trongXom(s)) continue; const lat = sd * (13 + r * 15); if (!ok(s, lat, 10) || !ok(s - 8, lat, 9) || !ok(s + 8, lat, 9)) continue;
      const ruongLua = R() < .55;
      datS(ruongLua ? lua : nuoc, s, lat, .03, 14, 1, 17, ruongLua ? pick(['#9ab850', '#a8c058', '#8aaa48', '#c8c060']) : null);
      datS(bo, s - 8.6, lat, 0, 14.6, .28, .6); datS(bo, s, lat + 7.2, 0, .6, .28, 17.4);
    }
    // rơm, trâu, coTrang, người đi đường (thân + đầu + nón lá), xe đỗ trước nhà
    const rom = loai(G.non, M('#d8b860'), 120), trauT = loai(G.hopG, M('#4a4448'), 60), trauD = loai(G.hopG, M('#3a3438'), 60), coTrang = loai(G.cau, M('#f4f2ec'), 160);
    for (let i = 0; i < 120; i++) { const s = R() * N, lat = (R() < .5 ? -1 : 1) * rr(14, 60); if (!ok(s, lat, 10)) continue; datS(rom, s, lat, 0, rr(2, 3), rr(2.4, 3.4), rr(2, 3)); }
    for (let i = 0; i < 60; i++) { const s = R() * N, sd = R() < .5 ? -1 : 1, lat = sd * rr(16, 55); if (!ok(s, lat, 12)) continue; const y = R() * 6, p = at(s, lat); dat(trauT, p.x, 1, p.z, y, .9, .9, 2); dat(trauD, p.x + Math.sin(y) * 1.2, 1.2, p.z + Math.cos(y) * 1.2, y, .5, .5, .7); for (let k = 0; k < 2; k++) dat(coTrang, p.x + rr(-3, 3), .3, p.z + rr(-3, 3), 0, .3, .5, .3); }
    for (let i = 0; i < 100; i++) { const s = R() * N, lat = (R() < .5 ? -1 : 1) * rr(15, 70); if (!ok(s, lat, 10)) continue; datS(coTrang, s, lat, .3, .3, .5, .3); }
    const nguoiT = loai(G.tru, mt2(), 300), nguoiD = loai(G.cau, M('#c98f5a'), 300), non = loai(G.non, M('#e8d8a0'), 300);
    for (let i = 0; i < 300; i++) {
      const s = R() * N, sd = R() < .5 ? -1 : 1, xa = trongXom(s) ? rr(6, 8.2) : R() < .5 ? rr(6, 7.5) : rr(14, 60), lat = sd * xa; if (!ok(s, lat, 5.5)) continue;
      const p = at(s, lat), y = R() * 6; dat(nguoiT, p.x, 0, p.z, y, .42, 1.25, .32, pick(['#2a2a3a', '#5a5048', '#c8382a', '#2f6e9e', '#e0dcd4', '#4a6a3a', '#8a3a7a', '#d8b860']));
      dat(nguoiD, p.x, 1.45, p.z, 0, .32, .34, .32); if (R() < .6) dat(non, p.x, 1.55, p.z, 0, .7, .3, .7);
    }
    // đèn đường trong xóm, cột km, dây điện giữa các cột (cột do drive.js đặt ở lat 5.8 mỗi 45 m từ s = 10)
    const den = loai(G.hop, M('#7a7a80'), 300), bong = loai(G.hopG, new THREE.MeshBasicMaterial({ color: '#fff2c8' }), 300);
    for (const [a, b] of xom) for (let s = a; s < b; s += 22) { const p = at(s, -6.2); dat(den, p.x, 0, p.z, 0, .12, 5.6, .12); const y = yawAt(s); const e = at(s, -5.1); dat(den, (p.x + e.x) / 2, 5.5, (p.z + e.z) / 2, y + Math.PI / 2, .08, .08, 1.3); dat(bong, e.x, 5.4, e.z, y, .3, .14, .5); }
    const km = loai(G.hop, M('#f2ede0'), 60), kmD = loai(G.hop, M('#c8141d'), 60);
    for (let s = 50; s < N; s += 100) { if (tranh(s, -4.6)) continue; datS(km, s, -4.6, 0, .25, .65, .5); datS(kmD, s, -4.6, .65, .26, .28, .51); }
    const day = loai(G.hopG, M('#2a2a2e'), 200), xa = loai(G.hopG, M('#7a7a80'), 60);
    for (let s = 10; s + 45 < N; s += 45) { const a = at(s, 5.8), b = at(s + 45, 5.8); datS(xa, s, 5.8, 6.6, 1.6, .1, .1); for (const o of [-.6, .6]) { const pa = at(s, 5.8 + o), pb = at(s + 45, 5.8 + o), l = Math.hypot(pb.x - pa.x, pb.z - pa.z); dat(day, (pa.x + pb.x) / 2, 6.45, (pa.z + pb.z) / 2, Math.atan2(pb.x - pa.x, pb.z - pa.z), .03, .03, l); } void a; void b; }
    // xe máy đỗ trước nhà (khối đơn giản: thân + 2 bánh)
    const xeT = loai(G.hopG, mt2(), 160), banh = loai(new THREE.CylinderGeometry(.3, .3, .1, 10).rotateZ(Math.PI / 2), M('#1a1a1e'), 320);
    for (const [a, b] of xom) for (let s = a; s < b; s += rr(3, 9)) { const sd = R() < .5 ? -1 : 1, lat = sd * rr(6.4, 8); if (!ok(s, lat, 5.8)) continue; const p = at(s, lat), y = yawAt(s) + Math.PI / 2 + rr(-.3, .3);
      dat(xeT, p.x, .55, p.z, y, .35, .45, 1.3, pick(['#c8141d', '#2f6e9e', '#1a1a1e', '#e0dcd4', '#2a2a3a'])); for (const o of [-.6, .6]) dat(banh, p.x + Math.sin(y) * o, .3, p.z + Math.cos(y) * o, y + Math.PI / 2, 1, 1, 1); }
  }

  /* =====================================================================================
     NÚI: vách đá nhiều tầng + rêu, thác trên vách, hộ lan, biển cua, nhà sàn, ruộng nương
     ===================================================================================== */
  const thacs = [];
  if (NUI) {
    const vach2 = loai(G.hop, M('#6e675e', { flatShading: true }), 600), vach3 = loai(G.hop, M('#5e6a58', { flatShading: true }), 400), reu = loai(G.hop, mt2(), 900);
    for (let s = 0; s < N; s += 6) {
      if (tranh(s, -9)) continue;
      const h2 = 12 + Math.sin(s * .05) * 4 + R() * 4; datS(vach2, s, -11.5, 0, 6, h2, 6.6, null, rr(-.1, .1));
      datS(reu, s + rr(-2, 2), -10.6, h2 - .2, rr(3, 5), .5, rr(3, 6), pick(['#4f7a3a', '#5a8442', '#3f6a30']));
      if (s % 12 < 6) { const h3 = 20 + Math.sin(s * .03) * 8 + R() * 8; datS(vach3, s, -17, 0, 8, h3, 12.5, null, rr(-.1, .1)); datS(reu, s, -16, h3 - .2, 6, .7, 9, pick(['#3f6a30', '#4a7436'])); }
      const h1 = 6 + Math.sin(s * .07) * 2.5 + Math.sin(s * .23) * 1.2; if (R() < .5) datS(reu, s, -7.6, h1 - .1, 3, .35, 5, pick(['#5a8442', '#6a9a4a', '#4f7a3a']));
      if (R() < .35) for (let k = 0; k < 3; k++) datS(bui, s + rr(-2, 2), -6.1 + rr(0, .4), rr(.2, 4), .9, .7, 1.1, pick(['#3f6a30', '#4a7a36']));
    }
    // thác nhỏ trên vách (mặt vách ở lat ≈ −6.1): dải trắng + bọt + vũng
    const thacM = new THREE.MeshBasicMaterial({ color: '#eef6fa', transparent: true, opacity: .85, side: THREE.DoubleSide });
    for (let s = 120; s < N - 60; s += rr(200, 320)) { if (tranh(s, -6)) continue; const p = at(s, -6.05), y = yawAt(s);
      const g = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 7.5), thacM); g.position.set(p.x, 3.75, p.z); g.rotation.y = y + Math.PI / 2; scene.add(g);
      const vung = new THREE.Mesh(new THREE.CircleGeometry(1.6, 16), M('#7ab0c8', { roughness: .1 })); vung.rotation.x = -Math.PI / 2; const pv = at(s, -5.2); vung.position.set(pv.x, .03, pv.z); scene.add(vung);
      thacs.push({ g, t: R() * 6 }); }
    // hộ lan tôn sóng bên phải + biển báo cua
    const rail = loai(G.hopG, M('#c8ccd0', { roughness: .4, metalness: .5 }), Math.ceil(N / 4) + 10), cotR = loai(G.hop, M('#9a9690'), Math.ceil(N / 4) + 10);
    for (let s = 2; s < N; s += 4) { if (tranh(s, 4.6)) continue; datS(rail, s, 4.65, .62, .06, .32, 4.05); datS(cotR, s - 2, 4.7, 0, .12, .62, .12); }
    const cotB = loai(G.hop, M('#8a8a8a'), 120), bienB = loai(G.tamgiac, M('#e8c020'), 120), vienB = loai(G.tamgiac, M('#c8141d'), 120);
    for (let s = 30; s < N - 20; s += 12) { const a = yawAt(s - 10), b = yawAt(s + 10), d = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))); if (d < .45 || tranh(s, 5.4)) continue;
      const p = at(s - 15, 5.4); dat(cotB, p.x, 0, p.z, 0, .08, 2.2, .08); const yy = yawAt(s - 15) + Math.PI; dat(vienB, p.x, 2.4, p.z, yy, .95, .95, 1); dat(bienB, p.x - Math.sin(yy) * .03, 2.4, p.z - Math.cos(yy) * .03, yy, .78, .78, 1); s += 30; }
    // cột km (phải), nhà sàn bên vực, nương ngô (hàng cây thấp)
    const km = loai(G.hop, M('#f2ede0'), 60), kmD = loai(G.hop, M('#2f6e9e'), 60);
    for (let s = 50; s < N; s += 100) { if (tranh(s, 5.6)) continue; datS(km, s, 5.6, 0, .25, .65, .5); datS(kmD, s, 5.6, .65, .26, .28, .51); }
    for (let s = rr(60, 140); s < N - 40; s += rr(110, 220)) { const n = 2 + Math.floor(R() * 4); for (let i = 0; i < n; i++) nhaSan(s + i * rr(9, 14), rr(14, 40), 1); }
    const ngo = loai(G.non, mt2(), 3000);
    for (let s = 20; s < N; s += rr(60, 140)) { const lat0 = rr(12, 50); for (let a = 0; a < 18; a += 1.2) for (let b = 0; b < 12; b += 1.4) { if (!ok(s + a, lat0 + b, 9)) continue; datS(ngo, s + a, lat0 + b, 0, .5, rr(1.4, 2), .5, pick(['#7a9a3a', '#8aaa42', '#9ab04a'])); } }
    // người gùi trên đường núi
    const nguoiT = loai(G.tru, mt2(), 80), nguoiD = loai(G.cau, M('#c98f5a'), 80), gui = loai(G.hop, M('#8a6a3a'), 80);
    for (let i = 0; i < 80; i++) { const s = R() * N, lat = R() < .7 ? rr(5.4, 6.4) : rr(14, 40); if (!ok(s, lat, 5)) continue; const p = at(s, lat), y = yawAt(s) + (R() < .5 ? 0 : Math.PI);
      dat(nguoiT, p.x, 0, p.z, y, .42, 1.2, .32, pick(['#1f2a4a', '#2a2a3a', '#3a2a4a', '#c8382a'])); dat(nguoiD, p.x, 1.4, p.z, 0, .3, .32, .3); dat(gui, p.x - Math.sin(y) * .3, .8, p.z - Math.cos(y) * .3, y, .5, .7, .35); }
  }

  /* ---- chim, khói bếp, bụi sau xe ---- */
  const chim = loai(new THREE.BoxGeometry(.9, .04, .22), M('#2a2a2e'), 60), dan = []; for (let i = 0; i < 30; i++) dan.push({ a: R() * 6, r: rr(6, 18), h: rr(18, 34), f: R() * 6 });
  const khoiM = loai(G.cau1, new THREE.MeshLambertMaterial({ color: '#d8d8d8', transparent: true, opacity: .45, depthWrite: false }), 400), kp = [];
  for (const k of khoi.slice(0, 80)) for (let i = 0; i < 5; i++) kp.push({ k, t: i / 5 });
  const bui2 = loai(G.cau1, new THREE.MeshLambertMaterial({ color: NUI ? '#b8ac94' : '#c8b898', transparent: true, opacity: .22, depthWrite: false }), 40), bp = []; let bi = 0;
  for (let i = 0; i < 40; i++) bp.push({ t: 9, x: 0, z: 0 });
  for (const m of kho) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }

  /* ---- nắng đổi theo quãng ---- */
  const MOC_TROI = NUI
    ? [[0, '#c8d4d8', '#fff0d8', 2.2, 1.4], [.5, '#cfdce2', '#fff8ec', 2.5, 1.5], [1, '#e2d4bc', '#ffd8a0', 2.0, 1.25]]
    : [[0, '#d8e4e8', '#ffe8c0', 2.0, 1.35], [.45, '#cfe0ea', '#fff8ee', 2.6, 1.5], [1, '#f0d8b0', '#ffc888', 2.1, 1.25]];
  const cA = new THREE.Color(), cB = new THREE.Color(), tmp = new THREE.Vector3(); let tMay = 0;

  return function upd(dt, k, pos, v, khoa) {
    tMay += dt;
    // trời
    if (!khoa) {
      let i = 0; while (i < MOC_TROI.length - 2 && k > MOC_TROI[i + 1][0]) i++;
      const [k0, b0, s0, si0, h0] = MOC_TROI[i], [k1, b1, s1, si1, h1] = MOC_TROI[i + 1], f = Math.max(0, Math.min(1, (k - k0) / (k1 - k0)));
      cA.set(b0).lerp(cB.set(b1), f); scene.background.copy(cA); scene.fog.color.copy(cA);
      sun.color.set(s0).lerp(cB.set(s1), f); sun.intensity = si0 + (si1 - si0) * f; hemi.intensity = h0 + (h1 - h0) * f;
      sun.position.set(-40, 60 - k * 28, 20 + k * 30);
    }
    // mây trời trôi, quấn quanh xe
    let n = 0;
    for (const c of cumMay) {
      c.x += dt * 2.2; let dx = c.x - pos.x, dz = c.z - pos.z; if (dx > 450) c.x -= 900; if (dx < -450) c.x += 900; if (dz > 450) c.z -= 900; if (dz < -450) c.z += 900;
      for (const [bx, by, bz, r] of c.b) { mt.compose(tmp.set(c.x + bx, c.y + by, c.z + bz), q.identity(), sc.set(r, r * .55, r * .8)); may.setMatrixAt(n++, mt); }
    }
    may.count = n; may.instanceMatrix.needsUpdate = true;
    // chim: đàn lượn phía trước xe
    for (let i = 0; i < dan.length; i++) { const b = dan[i]; b.a += dt * .25; b.f += dt * 9; const x = pos.x + Math.cos(b.a + i * .2) * (b.r + 30) , z = pos.z - 60 + Math.sin(b.a + i * .2) * b.r;
      for (const s of [-1, 1]) { q.setFromEuler(eu.set(0, -b.a, s * Math.sin(b.f) * .6)); mt.compose(tmp.set(x + s * .4, b.h + Math.sin(b.a * 3 + i) * 2, z), q, sc.set(1, 1, 1)); chim.setMatrixAt(i * 2 + (s > 0), mt); } }
    chim.count = dan.length * 2; chim.instanceMatrix.needsUpdate = true;
    // khói bếp: cụm cầu bay lên, to dần, chỉ vẽ cái gần xe
    n = 0;
    for (const p of kp) { p.t += dt * .18; if (p.t > 1) p.t -= 1; if ((p.k.x - pos.x) ** 2 + (p.k.z - pos.z) ** 2 > 200 * 200) continue;
      const r = .5 + p.t * 2.2; mt.compose(tmp.set(p.k.x + p.t * 2.5, p.k.y + p.t * 7, p.k.z + p.t * 1.2), q.identity(), sc.set(r, r, r)); khoiM.setMatrixAt(n++, mt); }
    khoiM.count = n; khoiM.instanceMatrix.needsUpdate = true;
    // bụi sau bánh xe
    if (v > 4 && pos) { const b = bp[bi = (bi + 1) % bp.length]; if (b.t > .9 || R() < .5) { b.t = 0; b.x = pos.x + rr(-.4, .4); b.z = pos.z + rr(-.4, .4); } }
    n = 0; for (const b of bp) { b.t += dt * 1.4; if (b.t > 1) continue; const r = .15 + b.t * .6; mt.compose(tmp.set(b.x, .1 + b.t * .5, b.z), q.identity(), sc.set(r, r * .7, r)); bui2.setMatrixAt(n++, mt); }
    bui2.count = n; bui2.instanceMatrix.needsUpdate = true;
    // thác: lăn tăn
    for (const t of thacs) { t.t += dt * 6; t.g.material.opacity = .78 + Math.sin(t.t) * .07; }
  };
}
