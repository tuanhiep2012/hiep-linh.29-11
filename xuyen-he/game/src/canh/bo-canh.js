/* Bộ cảnh dựng sẵn cho cắt cảnh. Mỗi bộ: (scene) → { sun, hemi }. Thêm bộ mới = thêm 1 hàm vào BO.
   hem_pho: hẻm khu trọ Bách Khoa chạy dọc trục z (z −3,5 → 30), mở ra đường lớn chạy dọc trục x ở z = −7. */
import * as THREE from 'three';
import { buildProp } from '../render/props.js';
import { trangTriLang } from './lang-que.js';
import { buildWorld } from '../world.js';
import { themKhuTro, themLang, themBanMay, themBaiGio } from './them-ban-do.js';

const M = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const box = (w, h, d, m, x, y, z, p, ry = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.y = ry; p.add(o); return o; };
let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (a) => a[Math.floor(rnd() * a.length)];

const TUONG = ['#e8dcc0', '#d8c8a0', '#e0b8a0', '#b8c8b0', '#c8d0d8', '#f0e0b0', '#d8b8b8', '#e8e0d0'];
function texWin() {
  const c = document.createElement('canvas'); c.width = 32; c.height = 32; const x = c.getContext('2d');
  x.fillStyle = '#3a4a58'; x.fillRect(0, 0, 32, 32); x.fillStyle = '#5a7088'; x.fillRect(2, 2, 13, 28); x.fillRect(17, 2, 13, 28);
  x.fillStyle = '#f2ede0'; x.fillRect(0, 0, 32, 2); x.fillRect(15, 0, 2, 32);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texShutter() {
  const c = document.createElement('canvas'); c.width = 32; c.height = 32; const x = c.getContext('2d');
  x.fillStyle = '#8a8e92'; x.fillRect(0, 0, 32, 32); x.fillStyle = '#6a6e72'; for (let i = 0; i < 32; i += 3) x.fillRect(0, i, 32, 1);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texRoad() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#4a4a50'; x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 300; i++) { x.fillStyle = ['#525258', '#44444a', '#5a5a60'][i % 3]; x.fillRect((i * 37) % 64, (i * 29 + (i >> 2)) % 64, 2, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}

// nhà ống: mặt tiền quay về hướng `face` (vector x,z), rộng w, sâu d, n tầng
function nhaOng(p, x, z, w, d, n, face, mats) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.atan2(face[0], face[1]); p.add(g);
  const tuong = M(pick(TUONG)), H = 3.1, dk = M('#6a5a48');
  box(w, n * H, d, tuong, 0, n * H / 2, 0, g);
  const f = d / 2 + .01;
  box(w * .86, 2.4, .05, mats.shutter, 0, 1.2, f, g);                                      // cửa cuốn tầng trệt
  if (rnd() < .6) { const aw = box(w * .9, .08, 1.2, M(pick(['#c8141d', '#2f6e9e', '#6f8f5a', '#e8901c'])), 0, 2.7, f + .55, g); aw.rotation.x = .18; } // mái che
  if (rnd() < .5) { const bien = box(w * .7, .6, .06, M(pick(['#f2ede0', '#ffcf4a', '#c8141d'])), 0, 2.95, f + .04, g); bien.userData.sign = 1; }
  for (let k = 1; k < n; k++) {
    box(w * .5, 1.5, .05, mats.win, 0, k * H + 1.5, f, g);                                  // cửa sổ
    box(w, .12, .9, dk, 0, k * H + .1, f + .45, g);                                         // ban công
    for (let i = -2; i <= 2; i++) box(.04, .8, .04, mats.rail, i * w / 5, k * H + .55, f + .88, g);
    box(w, .05, .05, mats.rail, 0, k * H + .95, f + .88, g);
    if (rnd() < .35) box(.7, .45, .3, M('#e0dcd4'), w * .3, k * H + 2.6, f + .16, g);        // cục nóng điều hoà
    if (rnd() < .3) for (let i = 0; i < 3; i++) box(.3, .5, .02, M(pick(['#c8141d', '#4f6b8a', '#f2ede0', '#e87a9a'])), -w * .3 + i * .35, k * H + .65, f + .8, g); // quần áo phơi
  }
  box(w + .1, .25, d + .1, dk, 0, n * H + .12, 0, g);                                        // mái
  if (rnd() < .5) box(.9, .9, .9, M('#9a9ea2', .4), -w * .25, n * H + .7, -d * .2, g);       // bồn nước inox
  return g;
}

// phần thêm cho bản đồ đi bộ: chợ, hẻm sau chợ, sân bóng khu trọ, tiệm sửa xe đầu ngõ, bảng tin, xe để trong hẻm
function dungPho(scene, mats, nha) {
  { // trạm y tế phường: nhà ống sơn trắng phía bắc đường lớn (x −13.2, mặt z ≈ −12), biển xanh chữ thập đỏ, hàng ghế chờ inox
    box(4.1, 6.4, .06, M('#f4f2ec'), -13.2, 3.2, -11.92, scene);
    const b = box(3.4, .6, .06, new THREE.MeshBasicMaterial({ map: texChu('✚ TRẠM Y TẾ PHƯỜNG', 384, 68, '#fff', '#2a6a9a') }), -13.2, 3.1, -11.86, scene); b.userData.sign = 1;
    box(1.4, 2.1, .05, M('#9ab8c8', .3), -13.2, 1.05, -11.86, scene);
    box(2.4, .06, .5, M('#c8ccd4', .3), -15.4, .45, -11.4, scene); for (const x of [-16.4, -14.4]) box(.06, .45, .45, M('#a8acb4'), x, .22, -11.4, scene);
  }
  const P = (id, x, z, ry = 0, sc = 1) => { const b = buildProp(id); b.g.position.set(x, 0, z); b.g.rotation.y = ry; b.g.scale.multiplyScalar(sc); scene.add(b.g); return b.g; };
  const san = (w, d, c, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, .006, z); scene.add(m); return m; };
  // chợ: nền gạch, 2 dãy sạp có mái bạt
  san(18, 11, '#a89a84', 21.2, 3); san(19.5, 3, '#8a867e', 22, 10);
  const BAT = ['#c8141d', '#2f6e9e', '#e8901c', '#6f8f5a', '#e8c040'];
  for (const zr of [1.4, 5.6]) for (let x = 14.4; x < 29; x += 3.3) {
    if (zr > 3 && Math.abs(x - 21) < .1) continue;   // chừa lối từ chợ vào hẻm sau chợ
    P('sap', x, zr, 0); const mai = box(2.5, .06, 1.7, M(BAT[Math.floor(rnd() * 5)], .6), x, 2.1, zr, scene); mai.rotation.x = zr < 3 ? -.12 : .12;
    for (const sx of [-1.15, 1.15]) box(.06, 2.1, .06, M('#5a4a3a'), x + sx, 1.05, zr + (zr < 3 ? .75 : -.75), scene);
    for (let i = 0; i < 3; i++) box(.4, .22, .3, M(['#e8c040', '#6f8f5a', '#c87a3a', '#f2ede0', '#c8141d'][Math.floor(rnd() * 5)], .7), x - .6 + i * .6, .9, zr, scene);
  }
  P('xoi', 15.2, 3.4, Math.PI / 2);
  // hẻm sau chợ: tường thấp, thùng rác, dây phơi, xe dựng
  for (const [x0, x1] of [[12.6, 19.6], [22.6, 30]]) box(x1 - x0, 1.2, .2, M('#b8b0a0'), (x0 + x1) / 2, .6, 8.4, scene);   // tường thấp, chừa lối vào hẻm ở x 19.6–22.6
  for (const x of [17, 24.5]) P('thungrac', x, 11, 0);
  P('xemay', 20.5, 11, Math.PI / 2); P('xeday', 26.5, 8.9, 0);
  for (let i = 0; i < 6; i++) box(.3, .5, .02, M(['#c8141d', '#4f6b8a', '#f2ede0', '#e87a9a'][i % 4]), 18.5 + i * .5, 2.2, 10, scene);
  box(4, .02, .02, M('#141218'), 19.8, 2.48, 10, scene);
  // sân bóng khu trọ cuối hẻm: cỏ, vạch, rào lưới, khung thành
  san(14, 9.5, '#6f8f4a', 0, 37.8); san(.1, 9, '#f2ede0', 0, 37.8).position.y = .01;
  const luoi = new THREE.MeshStandardMaterial({ color: '#3a4a3a', transparent: true, opacity: .35, side: THREE.DoubleSide });
  for (const [w, x, z, ry] of [[14, 0, 42.5, 0], [9.5, -7, 37.8, Math.PI / 2], [9.5, 7, 37.8, Math.PI / 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.6), luoi); m.position.set(x, 1.3, z); m.rotation.y = ry; scene.add(m); }
  for (let x = -7; x <= 7; x += 2) box(.06, 2.6, .06, M('#3a3a40'), x, 1.3, 42.5, scene);
  for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 6.2, 0, 37.8); g.rotation.y = sx * Math.PI / 2; scene.add(g); box(.08, 1.2, .08, M('#f2ede0'), -1, .6, 0, g); box(.08, 1.2, .08, M('#f2ede0'), 1, .6, 0, g); box(2.08, .08, .08, M('#f2ede0'), 0, 1.2, 0, g); }
  for (let i = 0; i < 3; i++) nha.push(nhaOng(scene, -4 + i * 4.2, 47, 4.2, 8, 2 + Math.floor(rnd() * 2), [0, -1], mats));
  // tiệm sửa xe đầu ngõ (vỉa hè trái): tủ kính, lốp, biển
  const ti = new THREE.Group(); ti.position.set(-4.2, 0, -1.7); ti.rotation.y = -Math.PI / 2; scene.add(ti);   // tủ kính quay ra đầu hẻm (+x)
  box(1.3, 1, .5, M('#6a5a48'), 0, .5, 0, ti); box(1.2, .5, .02, M('#9ac0d0', .2), 0, .78, -.26, ti);
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.28, .08, 6, 12), M('#1a1a1e')); t.position.set(.9 + i * .05, .3 + i * .17, .1); t.rotation.y = 1.2; ti.add(t); }
  const bien = box(1.4, .4, .05, M('#ffcf4a'), 0, 1.9, .2, ti); box(.05, 1.9, .05, M('#3a3a40'), -.6, .95, .2, ti); bien.userData.sign = 1;
  // bảng tin khu trọ: bảng đứng trong hẻm
  const bt = new THREE.Group(); bt.position.set(.8, 1.45, 5.4); scene.add(bt);   // bảng tin đứng, quay mặt ra đầu hẻm (+z… phía máy quay)
  box(2.3, 1.0, .06, M('#7a5232'), 0, 0, 0, bt); box(2.15, .85, .02, M('#c8a878'), 0, 0, .04, bt);
  for (const x of [-1.05, 1.05]) box(.07, 1.45, .07, M('#5a4a3a'), x, -.72, 0, bt);
  box(2.4, .12, .2, M('#6a4a2a'), 0, .56, .04, bt);
  // giấy trên bảng do việc 'bang-tin' của bản đồ phố vẽ (giải toả → thông báo)
  // xe của Phong và Khải để trong hẻm
  P('wave', 1.15, 8.2, Math.PI); P('dream', 1.15, 9.6, Math.PI);
}


// ---------- Làng Bến Đò (chặng 1) ----------
// Toạ độ: đường đất chạy dọc x ở z = 0 (vào từ tây x ≈ −42, ra bến sông ở x ≈ 25). Lõi làng phía bắc (z âm): đình (−12.8, −8.5),
// quán chè Bà Sáu (−5.5, −3.4), tiệm ông Bảy (−24, −5.5), nhà ông ngoại Khoa + kho thóc (−35, −6). Gốc gạo (−32.8, 3.4) nam đường.
// Đồng lúa phía nam (z 2…44), bãi bồi + lều công ty (x 12…26, z 9…34), sông dọc z ở x > 26, cột mốc "BẾN ĐÒ" (24.6, 2.2).
function texLua() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#d8b040'; x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 64; i += 4) { x.fillStyle = i % 8 ? '#c8a030' : '#e8c858'; x.fillRect(0, i, 64, 2); }
  for (let i = 0; i < 160; i++) { x.fillStyle = ['#b89028', '#f0d070', '#a88020'][i % 3]; x.fillRect((i * 37) % 64, (i * 23) % 64, 1, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texChu(chu, w = 128, h = 48, nen = '#e8e4d8', mau = '#c8141d') {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = nen; x.fillRect(0, 0, w, h); x.fillStyle = mau; x.font = `bold ${Math.round(h * .5)}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(chu, w / 2, h / 2 + 1);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// giấy báo trúng tuyển (dọc): tiêu đề, các dòng chữ, dấu đỏ chung chung – không logo thật
function texGiayBao() {
  const w = 256, h = 336, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = '#f6f2e6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a4a8a'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16);
  x.textAlign = 'center'; x.fillStyle = '#2a4a8a'; x.font = 'bold 13px sans-serif'; x.fillText('TRƯỜNG ĐẠI HỌC BÁCH KHOA', w / 2, 34);
  x.fillStyle = '#c8141d'; x.font = '900 24px sans-serif'; x.fillText('GIẤY BÁO', w / 2, 74); x.fillText('TRÚNG TUYỂN', w / 2, 102);
  x.fillStyle = '#1a1a1e'; x.font = '14px sans-serif'; x.textAlign = 'left';
  [['Thí sinh:', 'PHONG'], ['Ngành:', 'Kỹ thuật cơ khí'], ['Điểm xét:', '27,15'], ['Nhập học:', 'tháng 9']].forEach(([a, b], i) => { x.fillStyle = '#5a5a60'; x.fillText(a, 22, 140 + i * 26); x.fillStyle = '#1a1a1e'; x.font = 'bold 14px sans-serif'; x.fillText(b, 100, 140 + i * 26); x.font = '14px sans-serif'; });
  x.fillStyle = '#b8b4a8'; for (let i = 0; i < 4; i++) x.fillRect(22, 252 + i * 12, w - 44 - (i === 3 ? 70 : 0), 3);
  x.strokeStyle = 'rgba(200,20,29,.75)'; x.lineWidth = 4; x.beginPath(); x.arc(190, 290, 26, 0, 7); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(190, 290, 19, 0, 7); x.stroke(); x.fillStyle = 'rgba(200,20,29,.75)'; x.font = 'bold 9px sans-serif'; x.textAlign = 'center'; x.fillText('ĐÃ DUYỆT', 190, 293);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// ảnh tập thể lớp 11D: hai hàng bạn học trước sân trường, cạnh Phong là thằng béo đang ăn (Tùng), dòng chữ kỷ niệm
function texAnhLop() {
  const w = 512, h = 308, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#a8d0e8'); g.addColorStop(.45, '#e8e0c8'); g.addColorStop(1, '#c8b890'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.fillStyle = '#e8c87a'; x.fillRect(0, 60, w, 80); x.fillStyle = '#c8a050'; for (let i = 0; i < 9; i++) x.fillRect(20 + i * 58, 74, 34, 44);   // dãy lớp học + cửa sổ
  x.fillStyle = '#4a7a30'; x.beginPath(); x.arc(30, 62, 40, 0, 7); x.arc(486, 58, 46, 0, 7); x.fill();
  let sd = 7; const r = () => (sd = (sd * 9301 + 49297) % 233280) / 233280, da = ['#f0c8a0', '#e8b890', '#d8a878'], toc = ['#1a1a1e', '#2a2018', '#3a2a1a'];
  const nguoi = (cx, y, s, ao, beo, an) => {   // y: chân
    x.fillStyle = '#2a3a5a'; x.fillRect(cx - 9 * s, y - 26 * s, 18 * s, 26 * s);   // quần
    x.fillStyle = ao; x.fillRect(cx - (beo ? 17 : 12) * s, y - 58 * s, (beo ? 34 : 24) * s, 34 * s);   // áo
    x.fillStyle = da[Math.floor(r() * 3)]; x.beginPath(); x.arc(cx, y - 68 * s, (beo ? 12 : 10) * s, 0, 7); x.fill();
    x.fillStyle = toc[Math.floor(r() * 3)]; x.beginPath(); x.arc(cx, y - 71 * s, (beo ? 12 : 10) * s, Math.PI, 0); x.fill();
    x.fillStyle = '#1a1a1e'; x.fillRect(cx - 4 * s, y - 69 * s, 2 * s, 2 * s); x.fillRect(cx + 2 * s, y - 69 * s, 2 * s, 2 * s);
    if (an) { x.fillStyle = '#e8b030'; x.beginPath(); x.ellipse(cx + 8 * s, y - 62 * s, 7 * s, 4 * s, -.4, 0, 7); x.fill(); x.fillStyle = '#a86a2a'; x.fillRect(cx + 3 * s, y - 60 * s, 9 * s, 3 * s); }   // ổ bánh mì
  };
  for (let i = 0; i < 11; i++) nguoi(36 + i * 44, 200, .95, '#f4f4f0');   // hàng sau
  for (let i = 0; i < 10; i++) { const cx = 58 + i * 44; if (i === 4) { nguoi(cx, 262, 1.05, '#f4f4f0'); continue; } if (i === 5) { nguoi(cx + 4, 262, 1.05, '#f4f4f0', 1, 1); continue; } nguoi(cx, 262, 1.05, i % 3 ? '#f4f4f0' : '#f8f0f4'); }   // hàng trước: Phong (4) + thằng béo đang ăn (5)
  x.fillStyle = '#c8141d'; x.fillRect(0, h - 40, w, 40); x.fillStyle = '#fff4d8'; x.textAlign = 'center'; x.font = '900 24px sans-serif'; x.fillText('LỚP 11D · KỶ NIỆM NĂM HỌC', w / 2, h - 13);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// chữ nhiều dòng, tự thu cỡ chữ cho vừa khung
function texChu2(dong, w, h, nen, mau) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = nen; x.fillRect(0, 0, w, h); x.fillStyle = mau; x.textAlign = 'center'; x.textBaseline = 'middle';
  let co = h / dong.length * .62; x.font = `900 ${co}px sans-serif`; const rong = Math.max(...dong.map((d) => x.measureText(d).width)); if (rong > w * .88) { co *= w * .88 / rong; x.font = `900 ${co}px sans-serif`; }
  dong.forEach((d, i) => x.fillText(d, w / 2, h * (i + .5) / dong.length)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// mái hai mái (lăng trụ tam giác) dài theo x
function mai(p, w, d, h, m, x, y, z) {
  const sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(0, h); sh.lineTo(d / 2, 0); sh.lineTo(-d / 2, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2);
  const o = new THREE.Mesh(g, m); o.rotation.y = Math.PI / 2; o.position.set(x, y, z); p.add(o); return o;
}
// nhà quê một tầng mái ngói, mặt quay +z (về đường)
function nhaLang(p, x, z, w, d, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  box(w, 2.4, d, M(pick(['#e8dcc0', '#d8c8a0', '#e0d0b0', '#c8c0a8'])), 0, 1.2, 0, g);
  box(w * .26, 1.9, .05, M('#6a4a2a'), 0, .95, d / 2 + .01, g);
  for (const sx of [-1, 1]) box(w * .18, .8, .05, M('#3a4a58'), sx * w * .3, 1.4, d / 2 + .01, g);
  mai(g, w + .5, d + .8, 1.3, M(pick(['#a8502e', '#9a4a2a', '#b85a34']), .8), 0, 2.4, 0);
  box(w + .6, .3, 1.6, M('#b8a888'), 0, .15, d / 2 + .8, g);   // hiên
  return g;
}
function tre(p, x, z, n = 7) { for (let i = 0; i < n; i++) { const h = 5 + rnd() * 3, c = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, h, 5), M('#6a8a3a')); c.position.set(x + (rnd() - .5) * 1.2, h / 2, z + (rnd() - .5) * 1.2); c.rotation.z = (rnd() - .5) * .25; p.add(c); const la = new THREE.Mesh(new THREE.SphereGeometry(.9, 6, 4), M('#5a7a30')); la.scale.set(1, 1.6, 1); la.position.set(c.position.x, h - .4, c.position.z); p.add(la); } }

function dungLang(scene, o) {
  const nha = [];
  const P = (id, x, z, ry = 0, sc = 1) => { const b = buildProp(id); b.g.position.set(x, 0, z); b.g.rotation.y = ry; b.g.scale.multiplyScalar(sc); scene.add(b.g); return b.g; };
  const san = (w, d, c, x, z, y = .005) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), c.isMaterial ? c : M(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m; };
  // trụ sở xã (vôi vàng, 5, −7) + trạm y tế xã (vôi xanh, giàn mướp, 11.4, −7) phía bắc đường, sân đất z −9…−1.5
  san(13, 7.4, '#b8a47a', 8, -5.2, .02);
  for (const [x, mau, chu, nen] of [[5, '#e0c870', 'UBND XÃ BẾN ĐÒ', '#c8141d'], [11.4, '#9ac8c0', '✚ TRẠM Y TẾ XÃ', '#2a6a9a']]) {
    const g = new THREE.Group(); g.position.set(x, 0, -8.2); scene.add(g); nha.push(g);
    box(5, 2.6, 3.2, M(mau), 0, 1.3, 0, g); mai(g, 5.8, 4, .9, M('#9a4a2a', .8), 0, 2.6, 0);
    box(.9, 1.8, .05, M('#5a4a3a'), 0, .9, 1.63, g); for (const sx of [-1.6, 1.6]) box(.9, .8, .05, M('#3a4a5a'), sx, 1.4, 1.63, g);
    const b = box(2.4, .42, .05, new THREE.MeshBasicMaterial({ map: texChu(chu, 256, 44, '#fff', nen) }), 0, 2.25, 1.66, g); b.userData.sign = 1;
  }
  { const gm = new THREE.Group(); gm.position.set(11.4, 0, -5.4); scene.add(gm); for (const [x, z] of [[-1.6, -.6], [1.6, -.6], [-1.6, .9], [1.6, .9]]) box(.08, 2, .08, M('#6a5a3a'), x, 1, z, gm); box(3.4, .06, 1.7, M('#4a8a3a', .9), 0, 2, .15, gm); }   // giàn mướp
  box(1.6, .4, .4, M('#a8a8b0'), 4.2, .2, -5.8, scene);   // ghế trước trụ sở
  // nền xa + đồng lúa hai phía + đường đất
  san(400, 400, '#7a8a4a', 0, 0, -.02);
  const lt = texLua(); lt.repeat.set(14, 10);
  const lua = new THREE.MeshStandardMaterial({ map: lt, roughness: 1 });
  san(54, 42, lua, -15, 23.5, .02); san(80, 30, lua, -10, -30, .02);
  for (let x = -40; x <= 12; x += 8.6) box(.35, .12, 42, M('#8a7a4a'), x, .06, 23.5, scene);   // bờ ruộng
  for (let z = 6; z < 44; z += 9) box(54, .12, .35, M('#8a7a4a'), -15, .06, z, scene);
  san(68, 3.4, '#b8946a', -8.5, 0, .03);                         // đường đất vào làng
  for (let i = 0; i < 40; i++) box(.5 + rnd(), .015, .2, M('#a8845a'), -42 + rnd() * 66, .035, (rnd() - .5) * 2.6, scene);   // vết bánh xe
  san(10.4, 4.4, '#a89a84', -12.8, -3.8, .03);                    // sân gạch đình
  san(30, 6, '#a8946e', -24, -4.4, .025);                         // đất trước nhà
  // lõi làng: nhà mái ngói dọc phía bắc đường, tre sau nhà
  for (const x of [-40, -29.5, -20.5, -1.5]) nha.push(nhaLang(scene, x, -10, 4.2, 4));   // (bỏ nhà 3.5 / 8.5 đè lên trụ sở xã + trạm y tế; nhà −19 dời −20.5 khỏi mái đình)
  for (let x = -42; x < 12; x += 5.5) tre(scene, x + rnd() * 2, -15 - rnd() * 2, 5);
  // đình làng: nền cao, cột đỏ, mái hai tầng cong
  const dinh = new THREE.Group(); dinh.position.set(-12.8, 0, -8.5); scene.add(dinh); nha.push(dinh);
  box(9, .5, 5.4, M('#a8a090'), 0, .25, 0, dinh); box(8.4, 2.6, 4.4, M('#c8b48a'), 0, 1.8, -.2, dinh);
  for (let i = -3; i <= 3; i++) box(.22, 2.6, .22, M('#a82a1e'), i * 1.3, 1.8, 2.2, dinh);
  mai(dinh, 9.8, 6.2, 1.5, M('#8a3a22', .8), 0, 3.1, 0); mai(dinh, 5, 3.6, 1.0, M('#8a3a22', .8), 0, 4.4, 0);
  for (const sx of [-1, 1]) { const dau = box(.5, .5, .3, M('#c8a040'), sx * 4.9, 3.3, 3.1, dinh); dau.rotation.z = sx * -.5; }
  box(2.6, .55, .06, M('#5a1a12'), 0, 3.0, 2.35, dinh);
  // quán chè Bà Sáu: mái lá trên 4 cột tre, chõng tre, ấm tích, mẹt xôi
  const q = new THREE.Group(); q.position.set(-5.5, 0, -3.4); scene.add(q);
  for (const [x, z] of [[-1.5, -1.1], [1.5, -1.1], [-1.5, 1.1], [1.5, 1.1]]) box(.1, 2.3, .1, M('#a88a4a'), x, 1.15, z, q);
  const ml = box(3.6, .12, 2.8, M('#b89a58', 1), 0, 2.35, 0, q); ml.rotation.x = -.1;
  box(1.8, .45, .9, M('#c8a868', .9), -.3, .225, .3, q);                         // chõng tre
  for (let i = 0; i < 7; i++) box(1.8, .03, .08, M('#a88848'), -.3, .46, -.08 + i * .12, q);
  const am = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), M('#5a4a3a', .4)); am.scale.y = 1.15; am.position.set(-.8, .6, .3); q.add(am);
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.04, .035, .07, 8), M('#e8e0d0', .3)); c.position.set(-.5 + i * .14, .5, .5); q.add(c); }
  const met = new THREE.Mesh(new THREE.CylinderGeometry(.32, .3, .05, 14), M('#b8945a')); met.position.set(.2, .49, .25); q.add(met);
  for (let i = 0; i < 5; i++) box(.12, .06, .1, M('#f0e0a0'), .1 + (i % 3) * .12, .54, .15 + Math.floor(i / 3) * .15, q);
  box(1.6, .35, .3, M('#a88848'), -.3, .175, 1.25, q);                         // ghế băng
  P('chum', 1.2, -2.2, 0);
  // tiệm ông Bảy cuối xóm: mái tôn, lốp chồng
  const ti = new THREE.Group(); ti.position.set(-24, 0, -6); scene.add(ti);
  for (const [x, z] of [[-1.8, 1.2], [1.8, 1.2]]) box(.1, 2.4, .1, M('#5a5a5e'), x, 1.2, z, ti);
  const tn = box(4, .06, 3, M('#8a9098', .5), 0, 2.4, 0, ti); tn.rotation.x = -.08; box(4, 2.4, .2, M('#c8c0a8'), 0, 1.2, -1.4, ti);
  for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.3, .09, 6, 12), M('#1a1a1e')); t.rotation.x = Math.PI / 2; t.position.set(1.3, .1 + i * .18, .3); ti.add(t); }
  const bb = box(1.6, .45, .05, new THREE.MeshBasicMaterial({ map: texChu('SỬA XE', 128, 36, '#ffcf4a', '#3a2a1a') }), 0, 2.15, 1.25, ti); bb.userData.sign = 1;
  // nhà ông ngoại Khoa: sân, kho thóc, đống rơm
  nha.push(nhaLang(scene, -35, -9.6, 5, 4));
  const kho = new THREE.Group(); kho.position.set(-38.6, 0, -5.8); scene.add(kho);
  box(2.4, 2, 2.2, M('#b8a078'), 0, 1, 0, kho); mai(kho, 2.8, 2.8, .8, M('#9a4a2a'), 0, 2, 0); box(.9, 1.5, .05, M('#4a3a2a'), 1.21, .75, 0, kho).rotation.y = Math.PI / 2;
  P('rom', -31.6, -6, 0, .9);
  // gốc gạo: thân to, tán hoa đỏ
  const gao = new THREE.Group(); gao.position.set(-32.8, 0, 3.6); gao.userData.tan = 1; scene.add(gao); nha.push(gao);   // tán che máy quay bản đồ đi bộ thì tự ẩn
  const than = new THREE.Mesh(new THREE.CylinderGeometry(.45, .75, 6, 8), M('#6a5a48')); than.position.y = 3; gao.add(than);
  for (const [x, y, z, r] of [[0, 6.6, 0, 2.4], [1.6, 5.8, .6, 1.6], [-1.5, 6, -.4, 1.7], [.3, 7.6, -.8, 1.4]]) { const t = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), M(rnd() < .5 ? '#c8301e' : '#a82a1e', .9)); t.position.set(x, y, z); gao.add(t); }
  for (const sx of [-1, 1]) { const ca = box(.25, .25, 1.6, M('#6a5a48'), sx * .9, 4.4, 0, gao); ca.rotation.z = sx * .7; }
  san(6.4, 4.6, '#8a8a4a', -32.8, 3.8, .04);                        // bãi cỏ quanh gốc gạo
  box(.6, .26, .45, M('#7a6a58'), -31.6, .13, 2.3, scene);            // rễ nổi – chỗ Khoa ngồi
  for (let i = 0; i < 18; i++) box(.12, .01, .12, M('#c8301e'), -34.6 + rnd() * 3.6, .05, 2 + rnd() * 3.4, scene);   // hoa rụng
  // ruộng bùn Hùng kéo cày (−6.4, 20) + bờ ruộng đi từ đường xuống
  san(1.6, 15.6, '#a8946e', -6.4, 9.6, .036); san(10, 6, '#5a4a30', -6.4, 20.2, .036);
  const bun = san(9.6, 5.6, new THREE.MeshStandardMaterial({ color: '#6a5a3a', roughness: .3, metalness: .05 }), -6.4, 20.2, .04);
  const cay = new THREE.Group(); cay.position.set(-6.4, 0, 21.6); scene.add(cay);
  box(.08, .08, 1.6, M('#6a4a2a'), 0, .5, -.4, cay).rotation.x = -.5; box(.5, .1, .1, M('#6a4a2a'), 0, .9, -1.1, cay); box(.12, .3, .4, M('#5a5a5e', .4), 0, .12, .3, cay);
  // ruộng vừa gặt (rạ) cho Đại chăn vịt + chuồng tre (mở phía đông): x −28…−12, z 6…16; chuồng x −27.5…−24.5, z 12…15
  san(1.5, 4.6, '#a8946e', -20.8, 3.9, .036); san(16, 10, '#a8a060', -20, 11, .036);
  for (let i = 0; i < 90; i++) box(.06, .18, .06, M('#c8b870'), -27.6 + rnd() * 15.4, .09, 6.3 + rnd() * 9.4, scene);   // gốc rạ
  { const tr = M('#a88a4a');
    for (const [x0, z0, x1, z1] of [[-27.5, 12, -24.5, 12], [-27.5, 15, -24.5, 15], [-27.5, 12, -27.5, 15]]) {
      const l = Math.hypot(x1 - x0, z1 - z0), n = Math.round(l / .4);
      for (let i = 0; i <= n; i++) box(.07, .8, .07, tr, x0 + (x1 - x0) * i / n, .4, z0 + (z1 - z0) * i / n, scene);
      const t = box(x1 === x0 ? .05 : l, .05, z1 === z0 ? .05 : l, tr, (x0 + x1) / 2, .6, (z0 + z1) / 2, scene); t.position.y = .6;
    } }

  san(15, 25, '#d8c8a0', 19, 21.5, .03); san(3, 8, '#b8946a', 11.2, 5.5, .032);   // lối đất ra bãi
  P('bat', 17.5, 19, 0); P('bat', 22, 23.5, .3);
  // băng rôn công ty: chữ đúng chiều cả hai mặt (nhìn từ bến lẫn từ đường đều đọc được)
  const bt = texChu('ĐẤT VÀNG · KHU SINH THÁI BẾN ĐÒ', 512, 56, '#2f9e4e', '#ffcf4a');
  for (const [x, z, ry] of [[15.2, 16.5, .3], [24, 27, -.4]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    for (const sx of [-1.3, 1.3]) box(.08, 2.2, .08, M('#5a5a5e'), sx, 1.1, 0, g);
    for (const r of [0, Math.PI]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .42), new THREE.MeshBasicMaterial({ map: bt })); m.position.set(0, 1.9, r ? -.01 : .01); m.rotation.y = r; g.add(m); }
  }
  for (let x = 13; x <= 25; x += 4) { const b = buildProp('bientonDV'); b.g.position.set(x, 0, 4.2); scene.add(b.g); }   // mặt chữ quay +z: máy quay đi bộ luôn đứng phía +z (xoay π trước đây → chỉ thấy mặt sau trống)
  // sông + bến đò + cột mốc
  const song = new THREE.Mesh(new THREE.PlaneGeometry(60, 140), new THREE.MeshStandardMaterial({ color: '#5a8aa0', roughness: .25, metalness: .1 })); song.rotation.x = -Math.PI / 2; song.position.set(56, -.008, 0); scene.add(song);   // phải cao hơn nền cỏ (−0,02) kẻo bị che
  san(1.6, 140, '#a89878', 26.2, 0, .01);
  box(4, .2, 1.6, M('#7a5a3a'), 27.6, .15, 0, scene); for (const x of [26, 29.4]) for (const z of [-.7, .7]) box(.14, .8, .14, M('#5a4a3a'), x, -.2, z, scene);
  P('thuyen', 31, 1.8, Math.PI / 2).position.y = -.3;
  const cm = new THREE.Group(); cm.position.set(24.6, 0, 2.2); scene.add(cm);
  box(.5, 1.1, .3, M('#e8e4d8'), 0, .55, 0, cm); const ch = box(.48, .3, .02, new THREE.MeshBasicMaterial({ map: texChu('BẾN ĐÒ', 96, 40, '#e8e4d8', '#c8141d') }), 0, .85, -.16, cm); ch.rotation.y = Math.PI; { const c2 = ch.clone(); c2.position.z = .16; c2.rotation.y = 0; cm.add(c2); }   // chữ cả hai mặt
  box(.5, .12, .3, M('#c8141d'), 0, 1.16, 0, cm);
  // xe máy dựng trước quán, cột điện thưa dọc đường
  for (const x of [-20, -2, 14]) { const c = buildProp('cotdien'); c.g.position.set(x, 0, -2.4); scene.add(c.g); }
  nha.tick = trangTriLang(scene, { box, M, san, rnd });   // sân vườn, cây, ruộng, bến sông, gà chó mèo (lang-que.js)
  return nha;
}

export const BO = {
  // cảnh trước trận: dựng đúng sân của trận (data.tran) bằng buildWorld – play.js nạp sẵn dữ liệu trận vào o.T. Toạ độ = toạ độ trong trận.
  san_tran(scene, o) {
    const w = buildWorld(scene, o.T); let hemi = null; w.root.traverse((c) => { if (c.isHemisphereLight) hemi = c; });
    return { hemi, sun: w.sun };
  },
  hem_pho(scene, o = {}) {   // o.pho: thêm chợ (x 12–30, z −2…8), hẻm sau chợ (z 8.5–11.5), sân bóng cuối hẻm (z 33–42) cho bản đồ đi bộ
    seed = 3; const nha = [];
    const mats = { win: new THREE.MeshStandardMaterial({ map: texWin(), roughness: .5 }), shutter: new THREE.MeshStandardMaterial({ map: texShutter(), roughness: .6 }), rail: M('#3a3a40', .5) };
    // nền: đường lớn + hẻm bê tông + vỉa hè
    const rt = texRoad(); rt.repeat.set(30, 2);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(160, 7), new THREE.MeshStandardMaterial({ map: rt, roughness: 1 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -7); scene.add(road);
    for (let x = -78; x < 80; x += 4) box(2, .01, .15, M('#f2ede0'), x, .01, -7, scene);
    for (const z of [-3, -11]) box(160, .14, 1.2, M('#b8b0a0'), 0, .07, z + (z < -7 ? -.1 : .1), scene);   // vỉa hè
    const hem = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 34), M('#9a968e')); hem.rotation.x = -Math.PI / 2; hem.position.set(0, .005, 13.5); scene.add(hem);
    const far = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M('#7a7a70')); far.rotation.x = -Math.PI / 2; far.position.y = -.02; scene.add(far);
    // nhà hai bên hẻm (mặt quay vào hẻm) và dọc đường lớn
    for (const s of [-1, 1]) {
      for (let z = -1; z < 31; z += 4.2) { const g = nhaOng(scene, s * 6.1, z + 2.1, 4, 8, 2 + Math.floor(rnd() * 3), [-s, 0], mats); g.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; nha.push(g); }
      for (let x = 10.2; x < 70; x += 4.4) { const n = 2 + Math.floor(rnd() * 3); if (o.pho && s > 0 && x > 12 && x < 30) { nha.push(nhaOng(scene, x, 16.4, 4.2, 8, n, [0, -1], mats)); continue; } nha.push(nhaOng(scene, s * x, 1.8, 4.2, 8, n, [0, -1], mats)); }
    }
    for (let x = -66; x < 70; x += 4.4) nha.push(nhaOng(scene, x, -16, 4.2, 8, 2 + Math.floor(rnd() * 4), [0, 1], mats));
    let song = null; if (o.pho) { dungPho(scene, mats, nha); song = themKhuTro(scene, o); }
    if (o.giaiToa) {   // Chặng 4: máy xúc đậu đầu hẻm, gầu hạ sát đất; giấy GIẢI TOẢ dán kín tường hẻm
      const mx = new THREE.Group(); mx.position.set(5.2, 0, -5.4); mx.rotation.y = -.5; scene.add(mx); const v = M('#e0a020', .6), dk = M('#2a2a2e');
      box(3.2, .7, 2, dk, 0, .35, 0, mx); box(2.6, 1.2, 1.8, v, -.2, 1.3, 0, mx); box(1.2, 1.1, 1.4, M('#3a5a6a', .2), .6, 2.4, -.1, mx);
      const can = box(.3, .3, 3.2, v, 0, 2, -2, mx); can.rotation.x = .5; const can2 = box(.28, .28, 2, v, 0, 1.4, -3.9, mx); can2.rotation.x = -.7; box(1.2, .6, .7, dk, 0, .3, -4.6, mx);
      const t = new THREE.MeshBasicMaterial({ map: texChu('GIẢI TOẢ', 256, 128, '#f2ede0', '#c8141d') });
      for (let i = 0; i < 16; i++) { const sd = i % 2 ? 1 : -1, g = new THREE.Mesh(new THREE.PlaneGeometry(.55, .75), t); g.position.set(sd * 2.02, 1.2 + (i % 3) * .5, -1.5 + Math.floor(i / 2) * 1.6 + rnd() * .4); g.rotation.y = -sd * Math.PI / 2; g.rotation.z = (rnd() - .5) * .3; scene.add(g); }
    }
    // dây điện chằng chịt + cột điện đầu hẻm
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.15, .2, 8, 8), M('#9a968e')); pole.position.set(2.6, 4, -3.4); scene.add(pole);
    const wire = M('#141218');
    for (let i = 0; i < 6; i++) { const w = box(.025, .025, 14, wire, -1.5 + i * .6, 6.6 - i * .15, 4 + i * .3, scene); w.rotation.x = .02 * i; }
    for (let i = 0; i < 4; i++) box(40, .025, .025, wire, 0, 7 - i * .2, -3.4 - i * .05, scene);
    // quán trà đá cô Hạnh ở đầu hẻm (bên trái, tường nhà ở x = −2.1). Bàn kê cách tường ~0.8 m.
    // Ghế (toạ độ thế giới) – bàn 1 (−0.6, 0.5): tây (−1.3, 0.5) · bắc (−0.6, 1.15) · đông (0.1, 0.5) · nam (−0.6, −0.15)
    //                        bàn 2 (−0.6, 3.0): tây (−1.3, 3.0) · bắc (−0.85, 3.65) và (−0.35, 3.65) · đông (0.1, 3.0)
    const ghe = (q, x, z, c) => box(.34, .26, .34, M(c, .4), x, .13, z, q);
    const q = new THREE.Group(); q.position.set(-.6, 0, .5); scene.add(q);
    box(.9, .4, .6, M('#3a5a8a', .5), 0, .2, 0, q);
    for (const [x, z, c] of [[-.7, 0, '#c8141d'], [0, .65, '#2f6e9e'], [.7, 0, '#2f6e9e'], [0, -.65, '#c8141d']]) ghe(q, x, z, c);
    const am = new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, .2, 8), M('#e8901c', .4)); am.position.set(-.2, .5, 0); q.add(am);
    for (let i = 0; i < 3; i++) box(.06, .1, .06, M('#d8c8a0', .2), .1 + i * .12, .45, .1, q);
    const q2 = new THREE.Group(); q2.position.set(-.6, 0, 3); scene.add(q2);
    box(.9, .4, .6, M('#3a5a8a', .5), 0, .2, 0, q2);
    for (const [x, z, c] of [[-.7, 0, '#2f6e9e'], [-.25, .65, '#c8141d'], [.25, .65, '#2f6e9e'], [.7, 0, '#c8141d']]) ghe(q2, x, z, c);
    for (let i = 0; i < 2; i++) box(.06, .1, .06, M('#d8c8a0', .2), -.1 + i * .14, .45, -.05, q2);
    // tủ trà của cô Hạnh sát tường, đầu hẻm: thân gỗ, mặt kính, lọ hướng dương, phích
    const tu = new THREE.Group(); tu.position.set(-1.85, 0, -.45); scene.add(tu);
    box(.42, .85, .7, M('#7a5232', .7), 0, .425, 0, tu); box(.02, .45, .6, M('#9ac0d0', .2), .22, .6, 0, tu);
    for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .16, 8), M(['#e8c040', '#c8141d', '#6f8f5a'][i], .3)); l.position.set(0, .93, -.22 + i * .22); tu.add(l); }
    const phich = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .32, 8), M('#c8141d', .4)); phich.position.set(.25, .16, .45); tu.add(phich);
    // TV cũ treo tường quán, giữa hai bàn (mặt quay ra hẻm, +x); màn hình đổi bằng @bo tv tat|quangcao|tin
    const tvC = document.createElement('canvas'); tvC.width = 128; tvC.height = 80; const tvT = new THREE.CanvasTexture(tvC); tvT.colorSpace = THREE.SRGBColorSpace;
    const man = new THREE.MeshBasicMaterial({ map: tvT });
    const tvG = new THREE.Group(); tvG.position.set(-2.04, 2.3, 1.75); tvG.rotation.y = Math.PI / 2; scene.add(tvG);
    box(1.1, .72, .3, M('#2a2a2e', .5), 0, 0, -.15, tvG); const mh = new THREE.Mesh(new THREE.PlaneGeometry(.94, .58), man); mh.position.z = .01; tvG.add(mh);
    box(.06, .4, .06, M('#3a3a40'), 0, -.5, -.2, tvG);
    const veTV = (m) => {
      const x = tvC.getContext('2d');
      if (m === 'quangcao') {          // đồng lúa vàng + bông lúa trong vòng tròn xanh (logo hư cấu của Đất Vàng)
        x.fillStyle = '#7ab8e0'; x.fillRect(0, 0, 128, 34); x.fillStyle = '#e8c040'; x.fillRect(0, 34, 128, 46);
        for (let i = 0; i < 128; i += 6) { x.fillStyle = '#c8a028'; x.fillRect(i, 40 + (i % 12), 2, 40); }
        x.fillStyle = '#2f9e4e'; x.beginPath(); x.arc(64, 30, 17, 0, 7); x.fill(); x.fillStyle = '#ffcf4a'; for (let k = 0; k < 5; k++) x.fillRect(62 - 6 + k * 3, 20 + Math.abs(k - 2) * 2, 2, 18 - Math.abs(k - 2) * 2);
        x.fillStyle = '#141218'; x.font = 'bold 12px sans-serif'; x.textAlign = 'center'; x.fillText('ĐẤT VÀNG', 64, 74);
      } else if (m === 'tin') {        // bản tin: cây cầu + dải chữ
        x.fillStyle = '#9ac0d8'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#4a7a9a'; x.fillRect(0, 44, 128, 20);
        x.fillStyle = '#e0dcd4'; x.fillRect(8, 38, 112, 5); for (let i = 16; i < 120; i += 20) x.fillRect(i, 43, 4, 21);
        x.fillStyle = '#c8141d'; x.fillRect(0, 64, 128, 16); x.fillStyle = '#fff'; x.font = 'bold 10px sans-serif'; x.textAlign = 'left'; x.fillText('THỜI SỰ · TẬP ĐOÀN V', 4, 76);
      } else { x.fillStyle = '#1a1c1e'; x.fillRect(0, 0, 128, 80); }
      tvT.needsUpdate = true;
    };
    veTV('tat');
    // tờ giấy giải toả dán lên cột điện đầu hẻm: @bo giay hien|an
    const giay = box(.42, .58, .02, M('#f2ede0', .9), 2.6, 1.7, -3.22, scene); giay.visible = false;
    box(.38, .08, .025, M('#c8141d'), 0, .2, 0, giay);
    // sương sớm + đèn
    const hemi = new THREE.HemisphereLight('#dfe6ee', '#6a6458', 1.2); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#ffe2b8', 1.2); sun.position.set(30, 14, -20); scene.add(sun);
    return { hemi, sun, nha, tv: veTV, giay: (m) => { giay.visible = m !== 'an'; }, tick: song ? (dt, t) => song(dt, t) : undefined };
  },
  lang_ben_do(scene, o = {}) {   // làng Bến Đò: chiều nắng vàng, lúa chín (o.pho: dùng cho bản đồ đi bộ – như nhau)
    seed = 11; const nha = dungLang(scene, o);
    const hemi = new THREE.HemisphereLight('#fff0d0', '#7a6a40', 1.2); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#ffd890', 2.2); sun.position.set(-30, 18, 20); scene.add(sun);
    // @bo lua x,z : đốt lửa trại (củi + ngọn lửa + đèn chập chờn) · @bo lua tat
    let lua = null;
    const datLua = (xz) => {
      if (lua) { scene.remove(lua.g); lua = null; } if (!xz || xz === 'tat') return;
      const [x, z] = xz.split(',').map(Number), g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
      for (let i = 0; i < 5; i++) { const c = box(.09, .09, .8, M('#5a3a22'), 0, .08, 0, g); c.rotation.y = i * 1.26; c.rotation.x = .35; }
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; box(.18, .14, .18, M('#7a7a76'), Math.sin(a) * .5, .07, Math.cos(a) * .5, g); }
      const ngon = []; for (const [r, h, c, y] of [[.28, .7, '#ff8a1c', .35], [.16, .5, '#ffd23a', .3]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9 })); m.position.y = y; g.add(m); ngon.push(m); }
      const den = new THREE.PointLight('#ffb070', 3.5, 8, 1.8); den.position.y = 1.1; g.add(den);
      // đồ quanh lửa: nồi ngô luộc trên ba hòn đá, mấy bắp ngô nướng gác viền, bao tải, can nước, săm xe đang vá (của Hùng), bịch tăm hương đuổi muỗi
      { const nd = new THREE.Group(); nd.position.set(.95, 0, .75); g.add(nd);
        for (let i = 0; i < 3; i++) { const a = i * 2.09; box(.14, .16, .14, M('#6a6a66'), Math.sin(a) * .16, .08, Math.cos(a) * .16, nd); }
        const noi = new THREE.Mesh(new THREE.CylinderGeometry(.2, .17, .22, 12), M('#9aa0a4', .4)); noi.position.y = .27; nd.add(noi);
        const nap = new THREE.Mesh(new THREE.CylinderGeometry(.21, .21, .02, 12), M('#b0b4b8', .4)); nap.position.y = .39; nap.rotation.z = .35; nap.position.x = .06; nd.add(nap);
        for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.04, .03, .22, 6), M('#e8c040')); b.position.set(-.04 + i * .08, .44, -.05); b.rotation.z = 1.1 + i * .3; nd.add(b); } }
      for (let i = 0; i < 3; i++) { const a = -.9 + i * .35, b = new THREE.Mesh(new THREE.CylinderGeometry(.04, .03, .22, 6), M(i === 1 ? '#c88a2a' : '#d8a030')); b.position.set(Math.sin(a) * .55, .16, Math.cos(a) * .55); b.rotation.set(Math.PI / 2, a, 0); g.add(b); }
      { const bt = box(.5, .3, .35, M('#c8b080'), -1.7, .15, -.5, g); bt.rotation.y = .4; const can = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .34, 10), M('#2a6aa8', .5)); can.position.set(-1.75, .17, -.05); g.add(can); }
      { const sam = new THREE.Mesh(new THREE.TorusGeometry(.3, .05, 6, 18), M('#1a1a1a', .7)); sam.rotation.x = -Math.PI / 2; sam.position.set(.55, .05, -1.45); g.add(sam);
        box(.12, .05, .08, M('#c8382a'), .3, .03, -1.15, g); box(.1, .1, .1, M('#e8e0d0'), .9, .05, -1.2, g); }   // hộp keo, cục xà phòng thử săm
      { const h = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .05, 10), M('#2a8a4a')); h.position.set(-1.0, .03, -.9); g.add(h); const q = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .25, 4), M('#7a3a1a')); q.position.set(-1.0, .17, -.9); q.rotation.z = .2; g.add(q); }   // hương muỗi
      lua = { g, ngon, den }; const t0 = performance.now();
      const nhay = () => { if (!lua || lua.g !== g) return; requestAnimationFrame(nhay); const t = (performance.now() - t0) / 1000; ngon.forEach((m, k) => { m.scale.set(1, .85 + Math.sin(t * (9 + k * 4)) * .15 + Math.sin(t * 23) * .05, 1); m.rotation.y = t * (2 + k); }); den.intensity = 3.3 + Math.sin(t * 13) * .6 + Math.sin(t * 31) * .3; };
      nhay();
    };
    const song = o.pho ? themLang(scene, o) : null;
    return { hemi, sun, nha, lua: datLua, tick: (dt, t) => { nha.tick(dt, t); song?.(dt, t); } };
  },
  // Bản Mây (chặng 2): đường bê tông dọc x ở z = 0 (chân đèo x ≈ −44, cuối x ≈ 34); ruộng bậc thang phía nam (bờ ruộng x −24…−8, z ≈ 9.3);
  // nhà sàn phía bắc (x −14…10); điểm trường (16, −9); lối lên thác (x ≈ −26) tới hồ thác (−26, −22.5); đồi cỏ phía đông (x 24–44, z −16…14) có suối x ≈ 41, chuồng dê (31, 11); cầu treo x ≈ 47.
  ban_may(scene, o = {}) {
    seed = 23; const nha = [];
    const P = (id, x, z, ry = 0, sc = 1) => { const b = buildProp(id); b.g.position.set(x, 0, z); b.g.rotation.y = ry; b.g.scale.multiplyScalar(sc); scene.add(b.g); return b.g; };
    const san = (w, d, c, x, z, y = .005) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), c.isMaterial ? c : M(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m; };
    san(500, 500, '#5f8a42', 0, 0, -.02);
    san(80, 3.6, '#a29e94', -5, 0, .02);                       // đường bê tông
    for (let x = -42; x < 34; x += 6) box(.12, .5, .12, M('#f2ede0'), x, .25, 2.1, scene);
    // ruộng bậc thang phía nam: hàng đầu là ruộng nước, sau đó các bậc cao dần
    san(70, 5, M('#8ab8c8', .2), -6, 6.4, .03); san(70, .9, '#7a6a48', -6, 9.3, .06);
    for (let b = 0; b < 9; b++) { const h = .5 + b * 1.15, z = 12.5 + b * 4.6; box(72, h, 4.6, M(b % 3 === 1 ? '#7aa84a' : '#86b452'), -6, h / 2, z, scene); if (b % 2 === 0) san(71, 4.2, M('#9ac8d8', .2), -6, z, h + .02); box(72, .25, .35, M('#6a5a3a'), -6, h + .12, z - 2.2, scene); }
    // vách núi phía tây (chân đèo) + núi xa
    for (let z = -40; z <= 40; z += 4) { const h = 10 + Math.abs(Math.sin(z * .3)) * 8; if (Math.abs(z) > 3) box(6, h, 4.2, M('#7a7268'), -49, h / 2, z, scene); }
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28, r = 120 + rnd() * 60, h = 40 + rnd() * 50, c = new THREE.Mesh(new THREE.ConeGeometry(h * .9, h, 6), M(i % 2 ? '#5a7a6a' : '#6a8a78')); c.position.set(Math.cos(a) * r, h / 2 - 3, Math.sin(a) * r); scene.add(c); }
    // chân đèo: cột cây số đầu bản + biển
    { const g = new THREE.Group(); g.position.set(-31, 0, 2.4); scene.add(g); box(.5, .9, .25, M('#f2ede0'), 0, .45, 0, g); const t = box(.5, .25, .26, M('#c8141d'), 0, 1, 0, g); t.scale.z = 1;
      const bien = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .6), new THREE.MeshBasicMaterial({ map: texChu('BẢN MÂY', 256, 64, '#2f6e9e', '#f2ede0') })); bien.position.set(3, 2.2, 0); g.add(bien); box(.1, 2.2, .1, M('#6a6a6a'), 3, 1.1, -.05, g); }
    // nhà sàn phía bắc + đường đất vào
    san(24, 6, '#9a8566', -2, -6, .01);
    for (const [x, z, r] of [[-11, -12, 0], [-3, -13.5, .2], [5, -12, -.15], [-8, -19, .1], [3, -20, 0]]) nha.push(P('nhasan', x, z, r, 1.6));
    for (const [x, z] of [[-15, -8], [9, -8], [-14, -16], [11, -17]]) P('thong', x, z, rnd() * 3, 1.4);
    // điểm trường: nhà gạch 2 phòng, mái tôn đỏ, pin mặt trời, biển xanh
    san(14, 5, '#a8936f', 17, -4.2, .012);
    { const g = new THREE.Group(); g.position.set(17, 0, -9); scene.add(g); nha.push(g);
      box(9, 2.8, 4, M('#e0d8c4'), 0, 1.4, 0, g); for (const x of [-2.2, 2.2]) { box(1, 1.9, .06, M('#2f6e9e'), x, .95, 2.02, g); box(1.2, .8, .06, M('#3a4a58'), x + (x < 0 ? 1.6 : -1.6), 1.6, 2.02, g); }
      const mai2 = box(10, .12, 5.2, M('#c8382a', .6), 0, 3, 0, g); mai2.rotation.x = .1;
      for (const x of [-3, -1, 1]) { const p = box(1.6, .06, 1, M('#20304a', .3), x, 3.22, -.6, g); p.rotation.x = .3; }
      const bien = new THREE.Mesh(new THREE.PlaneGeometry(4.6, .6), new THREE.MeshBasicMaterial({ map: texChu('ĐIỂM TRƯỜNG BẢN MÂY · Quỹ học bổng V', 512, 64, '#2f6e9e', '#f2ede0') })); bien.position.set(0, 2.45, 2.04); g.add(bien);
      box(.08, 4, .08, M('#c8c8c8'), -5.8, 2, 3, g); const co = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), new THREE.MeshBasicMaterial({ color: '#c8141d', side: THREE.DoubleSide })); co.position.set(-5.35, 3.6, 3); g.add(co); }
    // lối lên thác + thác nước + hồ
    san(2.4, 18, '#8a765a', -26, -10, .012);
    for (let x = -36; x <= -16; x += 2.5) { const h = 13 + Math.sin(x) * 3; box(2.6, h, 3, M('#6a6258'), x, h / 2, -27.5 - Math.abs(Math.sin(x * 1.3)), scene); }
    const thac = new THREE.Mesh(new THREE.PlaneGeometry(3, 13), new THREE.MeshBasicMaterial({ color: '#e8f4f8', transparent: true, opacity: .85 })); thac.position.set(-26, 6.5, -25.9); scene.add(thac);
    const ho = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), M('#5a9ab8', .15)); ho.rotation.x = -Math.PI / 2; ho.position.set(-26, .03, -23.2); scene.add(ho);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(1.4, 16), new THREE.MeshBasicMaterial({ color: '#f2f8fa', transparent: true, opacity: .7 })); bot.rotation.x = -Math.PI / 2; bot.position.set(-26, .05, -25); scene.add(bot);
    for (const [x, z, k] of [[-22.6, -21.4, 1], [-30, -22, .8], [-29.2, -19.5, .6]]) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(k, 0), M('#8a8278')); d.position.set(x, k * .5, z); d.scale.y = .6; scene.add(d); }
    // đồi cỏ phía đông: đá, bụi, cây to, suối, chuồng dê
    san(22, 32, '#56803c', 34, -1, .008);
    const suoi = san(2.2, 34, M('#6aa8c8', .15), 41.5, -1, .03);
    for (const [x, z, k] of [[30, -10.6, 1.2], [36.5, -12.5, .9], [27, -14, .7]]) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(k, 0), M('#8a8278')); d.position.set(x, k * .55, z); d.scale.y = .7; scene.add(d); }
    for (const [x, z] of [[28, 4.2], [33, 6], [26, 9.5], [37.5, -7]]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.9, 0), M('#3f6a30')); b.position.set(x, .55, z); b.scale.set(1.3, .8, 1.1); scene.add(b); }
    { const g = new THREE.Group(); g.position.set(36, 0, -3.6); scene.add(g); box(.5, 3.4, .5, M('#5a3a22'), 0, 1.7, 0, g); for (const [y, r] of [[3.8, 2.2], [5, 1.6]]) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), M('#4e7a38')); c.position.y = y; g.add(c); } }
    { const g = new THREE.Group(); g.position.set(31, 0, 11.5); scene.add(g); for (const [x, z] of [[-1.6, -1], [1.6, -1], [-1.6, 1], [1.6, 1]]) box(.12, 1.1, .12, M('#6a4a30'), x, .55, z, g); for (const z of [-1, 1]) box(3.3, .08, .08, M('#6a4a30'), 0, .8, z, g); box(.08, .08, 2.1, M('#6a4a30'), 1.6, .8, 0, g);
      const mai3 = box(3.8, .08, 2.8, M('#8a7a5a'), 0, 1.6, 0, g); mai3.rotation.x = .12; for (const [x, z] of [[-.6, .2], [.5, -.3]]) { box(.7, .45, .3, M('#e8e4d8'), x, .5, z, g); box(.2, .25, .2, M('#e8e4d8'), x + .4, .75, z, g); } }
    P('cautreo', 48, 0, Math.PI / 2, 1.2);
    // đồi chè xa phía đông + kho chè cổng vàng (bên kia cầu treo)
    for (let r = 0; r < 7; r++) for (let k = 0; k < 9; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.9, 6, 4), M('#3f7a3a')); b.position.set(56 + r * 2.4, .4 + r * .6, -14 + k * 3.2); b.scale.set(1, .6, 1.6); scene.add(b); }
    { const g = new THREE.Group(); g.position.set(66, 4.2, 4); scene.add(g); box(6, 3, 4, M('#b8b0a0'), 0, 1.5, 0, g); box(2, 2, .1, M('#e0b020'), 0, 1, 2.05, g); }
    // chợ phiên (bắc đường, x −13…7): dãy sạp, băng rôn Đất Vàng, xe tải chở chè
    for (const [x, id] of [[-11.5, 'thocam'], [-7.5, 'matong'], [-3.5, 'thungngo'], [.5, 'che'], [4.5, 'thocam']]) { P('sap', x, -5, 0); try { P(id, x, -5.6, 0, .8); } catch (e) {} }
    P('bangronDV', -1.5, -8, 0); P('xetai', 8.5, -7.6, Math.PI / 2); P('baoche', 6, -5.2, 0);
    // trạm y tế đầu bản (tây bắc)
    P('tramyte', -20, -8, 0);
    // lửa trại trên đồi cỏ (đêm đồi chè)
    { const g = new THREE.Group(); g.position.set(31, 0, -6); scene.add(g);
      for (let i = 0; i < 4; i++) { const c = box(1, .14, .14, M('#5a3a22'), 0, .1, 0, g); c.rotation.y = i * .8; }
      const lua = new THREE.Mesh(new THREE.ConeGeometry(.32, .8, 6), new THREE.MeshBasicMaterial({ color: '#ffb040' })); lua.position.y = .45; g.add(lua);
      for (const [x, z] of [[-1.6, .4], [1.6, -.2], [.2, 1.7], [-.4, -1.7]]) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(.35, 0), M('#8a8278')); d.position.set(x, .2, z); d.scale.y = .6; g.add(d); } }
    const hemi = new THREE.HemisphereLight('#f4f8ff', '#5a6a48', 1.3); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff4e0', 2.2); sun.position.set(20, 30, 15); scene.add(sun);
    const song = o.pho ? themBanMay(scene, o) : null;
    return { hemi, sun, nha, tick: song || undefined };
  },
  // Bãi Gió (chặng 3): biển ở phía nam (+z). Đường nhựa dọc x ở z = −6, đê kè bê tông z −4.5…−1.5 (bia V ở (−30, −4.2)),
  // bãi cát z −1…12, cát ướt z 12…16, mép nước z ≈ 16. Bến cá x −14…8 (thuyền ông Năm trên con lăn ở (2, 7)), xóm chài bắc đường,
  // resort Đất Vàng đang xây phía đông bắc (sảnh (28, −8)), trạm y tế xã (14, −11), cầu cảng gỗ x = −30 chạy ra biển z 6 → 40.
  bai_gio(scene, o = {}) {
    seed = 41; const nha = [];
    const P = (id, x, z, ry = 0, sc = 1, op) => { const b = buildProp(id, op); b.g.position.set(x, 0, z); b.g.rotation.y = ry; b.g.scale.multiplyScalar(sc); scene.add(b.g); return b.g; };
    const san = (w, d, c, x, z, y = .005) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), c.isMaterial ? c : M(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m; };
    san(500, 500, '#7a8a52', 0, -230, -.02);
    san(500, 32, '#e0cc9c', 0, 6, .004);                          // bãi cát
    san(500, 5, '#b8a274', 0, 14, .008);                          // cát ướt
    const bien = san(600, 300, M('#3f86a8', .15), 0, 166, .02); bien.material.metalness = .1;
    const bot = san(600, 1.2, '#f2f4f0', 0, 16.2, .03); bot.material.transparent = true; bot.material.opacity = .8;
    san(500, 3, '#4a4a50', 0, -6, .012);                          // đường nhựa
    for (let x = -60; x < 60; x += 4) san(1.8, .12, '#e8e4d8', x, -6, .016);
    san(58, 3, '#a8a49c', -14, -3, .014);                         // mặt đê kè
    box(58, .5, .3, M('#9a968e'), -14, .25, -4.6, scene);         // gờ đê phía đường
    for (let x = -42; x < 14; x += 1.4) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(.55 + rnd() * .2, 0), M(pick(['#8a8278', '#7a7268', '#9a9288']))); d.position.set(x + rnd() * .5, .2, -1.1 + rnd() * .4); d.scale.y = .6; scene.add(d); }
    P('biaV', -30, -4.2, 0);
    // phi lao bắc đường, dừa trên bãi
    for (let x = -60; x < 60; x += 3.4) if (!(x > 8 && x < 53) && !(x > -45 && x < -30)) P('philao', x + rnd(), -9.5 - rnd() * 2, rnd() * 6, .9 + rnd() * .3);
    for (const [x, z] of [[-40, 2], [-22, 1], [-17, 3.5], [12, 1.5], [17, 3], [44, 2], [50, 4]]) P('dua', x, z, rnd() * 6, 1 + rnd() * .2);
    // xóm chài bắc đường
    for (const [x, z, r] of [[-14, -14, 0], [-7, -15, .1], [0, -14.5, -.1], [6, -15, .05], [-21, -15, 0]]) nha.push(P('nhangoi', x, z, r, 1));
    // bến cá: thuyền gỗ nằm nghiêng, lưới phơi, thùng cá, thúng
    for (const [x, z, r] of [[-12, 6, .3], [-7.5, 8.5, -.2], [7, 9, .2], [-14, 10, 1.4]]) { const t = P('thuyen', x, z, r, 1); t.rotation.z = .12; }
    { const t = P('thuyen', 2, 7, .15, 1); t.position.y = .35; for (const dz of [-1.2, 0, 1.2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, 2.2, 8), M('#6a4a30')); c.rotation.z = Math.PI / 2; c.position.set(2, .18, 7 + dz); scene.add(c); }
      const lo = new THREE.Mesh(new THREE.CircleGeometry(.4, 10), M('#2a1c14')); lo.position.set(2.95, .9, 7); lo.rotation.y = Math.PI / 2; scene.add(lo); o.loThung = lo; }
    for (const [x, z, r] of [[-4, 1.2, 0], [-10, 1.5, .1]]) P('luoi', x, z, r, 1);
    for (const [x, z] of [[-2, 4], [-1.2, 4.6], [5, 4.2]]) P('thungca', x, z, rnd() * 3, 1);
    for (const [x, z] of [[-9, 11.5], [-5, 12.4], [9.5, 11.8]]) P('thuyenthung', x, z, rnd() * 3, 1);
    P('chongcanh', -16, 4.5, .4, 1);
    // cầu cảng gỗ x = −30, z 6 → 40
    { const g = new THREE.Group(); g.position.set(-30, 0, 0); scene.add(g); const go = M('#8a6a48'), cot = M('#5a4030');
      box(3.4, .2, 34, go, 0, .55, 23, g); for (let z = 6.5; z < 40; z += .8) box(3.4, .02, .05, M('#6a5038'), 0, .66, z, g);
      for (let z = 7; z < 40; z += 3) for (const x of [-1.8, 1.8]) box(.22, 1.8, .22, cot, x, .2, z, g);
      for (const x of [-1.8, 1.8]) box(.1, .1, 34, cot, x, 1.05, 23, g);
      box(4, .3, 2, go, 0, .3, 5.4, g); }
    P('thuyen', -34, 22, 1.5, 1); P('thuyen', -26, 30, 1.6, 1); P('phao', -27.6, 18, 0, 1);
    // resort Đất Vàng đang xây: khối bê tông, giàn giáo, cần cẩu, pano
    { const g = new THREE.Group(); g.position.set(30, 0, -14); scene.add(g); nha.push(g);
      box(18, 7.5, 9, M('#c8c4bc'), 0, 3.75, 0, g); box(16, .3, 9.4, M('#a8a49c'), 0, 3.6, 0, g);
      for (let x = -7; x <= 7; x += 2.6) { box(1.6, 1.4, .06, M('#5a6a78', .3), x, 5.4, 4.53, g); }
      box(4, 3, .08, M('#2a3a48', .2), 0, 1.5, 4.53, g);                                   // cửa kính sảnh
      box(5, .2, 2.2, M('#d8d4cc'), 0, 3, 5.6, g);                                         // mái sảnh
      for (const x of [-2.3, 2.3]) box(.3, 3, .3, M('#e8e4dc'), x, 1.5, 6.5, g);
      const cc = new THREE.Group(); cc.position.set(11, 0, -2); g.add(cc); box(.6, 16, .6, M('#e0b020'), 0, 8, 0, cc); const can = box(14, .5, .5, M('#e0b020'), 3, 16, 0, cc); o.canCau = cc; }
    P('giangiao', 22.5, -12, 0, 1.4); P('giangiao', 38, -12, 0, 1.4);
    P('panoDV', 21, -5.8, 0, 1);
    san(14, 7, '#a8a49c', 30, -6.5, .013);                       // sân resort
    { const h = san(8, 4, M('#5ab8d0', .1), 30, 3, .03); }       // hồ bơi đào trên cát (chỗ dòng rút)
    box(8.6, .25, .3, M('#e8e4dc'), 30, .12, 1, scene); box(8.6, .25, .3, M('#e8e4dc'), 30, .12, 5, scene);
    // vựa cá Sáu Lò (tây bắc, cửa (−37, −8.6)): nhà kho mái tôn, thùng xốp ướp đá, sân xi măng ướt
    san(14, 9, M('#8a9a9e', .25), -37, -12, .013);
    { const g = new THREE.Group(); g.position.set(-37, 0, -15); scene.add(g); nha.push(g);
      box(12, 4, 6, M('#c8c0b0'), 0, 2, 0, g); const m = box(12.8, .12, 7, M('#7a8a90', .5), 0, 4.2, 0, g); m.rotation.x = .08;
      box(4, 3, .08, M('#3a3a40'), 0, 1.5, 3.02, g);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(4.6, .7), new THREE.MeshBasicMaterial({ map: texChu('VỰA CÁ SÁU LÒ', 384, 64, '#2f74a8', '#f2ede0') })); b.position.set(0, 3.5, 3.05); g.add(b); }
    for (const [x, z] of [[-41, -10], [-40, -9.4], [-33, -10.2], [-32.2, -9.6]]) { box(.9, .55, .7, M('#e8f2f6', .4), x, .28, z, scene); }
    // trụ sở công an xã (đông, sau resort; cửa (46, −11.5)): nhà hai tầng vôi vàng, cột cờ
    san(10, 9, '#b8ae98', 46, -12, .013);
    { const g = new THREE.Group(); g.position.set(46, 0, -16); scene.add(g); nha.push(g);
      box(9, 6, 5, M('#e8c868'), 0, 3, 0, g); box(9.4, .2, 5.4, M('#c8a848'), 0, 3, 0, g);
      for (const x of [-3, 0, 3]) { box(1.2, 1.2, .06, M('#3a5a6a', .3), x, 4.5, 2.52, g); }
      box(1.6, 2.2, .06, M('#5a3a22'), 0, 1.1, 2.52, g);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(5, .6), new THREE.MeshBasicMaterial({ map: texChu('CÔNG AN XÃ BÃI GIÓ', 512, 64, '#c8141d', '#f2e080') })); b.position.set(0, 2.7, 2.56); g.add(b);
      box(.1, 7, .1, M('#c8c8c8'), -5.5, 3.5, 4, g); const co = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .8), new THREE.MeshBasicMaterial({ color: '#c8141d', side: THREE.DoubleSide })); co.position.set(-4.9, 6.4, 4); g.add(co); }
    // lửa trại trên bãi (đêm 4.8): @bo lua bat
    const lua = new THREE.Group(); lua.position.set(-22, 0, 8); scene.add(lua);
    for (let i = 0; i < 4; i++) { const c = box(1, .14, .14, M('#5a3a22'), 0, .1, 0, lua); c.rotation.y = i * .8; }
    const ngon = new THREE.Mesh(new THREE.ConeGeometry(.32, .8, 6), new THREE.MeshBasicMaterial({ color: '#ffb040' })); ngon.position.y = .45; ngon.visible = false; lua.add(ngon);
    const den = new THREE.PointLight('#ffa040', 0, 14, 1.6); den.position.y = 1.2; lua.add(den);
    // trạm y tế xã: nhà cấp bốn tường xanh, mái tôn đỏ
    P('tramyte', 14, -11.5, 0, 1);
    // núi xa phía bắc
    for (let i = 0; i < 14; i++) { const r = 70 + rnd() * 40, x = -140 + i * 22, h = 18 + rnd() * 20, c = new THREE.Mesh(new THREE.ConeGeometry(h * 1.2, h, 6), M(i % 2 ? '#6a8a78' : '#7a9a88')); c.position.set(x, h / 2 - 2, -r); scene.add(c); }
    const hemi = new THREE.HemisphereLight('#f4f8ff', '#a89870', 1.35); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff0d8', 2.3); sun.position.set(-20, 30, 25); scene.add(sun);
    const song = o.pho ? themBaiGio(scene, o) : null;
    return { hemi, sun, nha, tick: song || undefined, lo: (a) => { if (o.loThung) o.loThung.visible = a !== 'va'; }, lua: (a) => { const b = a !== 'tat'; ngon.visible = b; den.intensity = b ? 30 : 0; } };   // @bo lua bat|tat   // @bo lo va: vá xong lỗ thủng thuyền ông Năm
  },
  // văn phòng tầng cao trên phố, đêm: cửa kính lớn nhìn ra đèn thành phố, bàn gỗ, ghế da, đèn bàn. Cửa kính ở z = −3, bàn ở (0, −0.6)
  // Đoạn kết – cổng trường đại học ngày nhập học (sáng): đường trước cổng z 4…14, cổng (cột 2 bên x ±5, z 0) + chữ trên xà; sân trường z < 0;
  // bảng "Quỹ học bổng V" cạnh cổng (−7.4, 1.2) có tờ danh sách, dòng đầu "Tùng – Phố Bách Khoa"; hàng cây, xe máy dựng ven đường.
  cong_truong(scene) {
    seed = 7; const nha = [];
    const g0 = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), M('#6a8a4a')); g0.rotation.x = -Math.PI / 2; g0.position.y = -.02; scene.add(g0);
    box(60, .04, 10, M('#6a6a70', .95), 0, .01, 9, scene); box(60, .06, 4, M('#c8c0b0', .95), 0, .02, 2.4, scene); box(14, .05, 30, M('#c8c0b0', .95), 0, .02, -15, scene);
    for (const x of [-5, 5]) box(1, 4.6, 1, M('#e8e0d0'), x, 2.3, 0, scene);
    box(11.4, 1.1, .7, M('#8a2a2a'), 0, 5.1, 0, scene);
    const chu = new THREE.Mesh(new THREE.PlaneGeometry(10.6, .9), new THREE.MeshBasicMaterial({ map: texChu('TRƯỜNG ĐẠI HỌC BÁCH KHOA', 1024, 88, '#f4d27a', '#8a2a2a') })); chu.position.set(0, 5.1, .36); scene.add(chu);
    for (const x of [-26, -14, 14, 26]) { box(16, 3.2, .4, M('#d8d0c0'), x > 0 ? x - 2 : x + 2, 1.6, 0, scene); }   // tường rào
    box(12, 6, 8, M('#d8cfc0'), -8, 3, -20, scene); box(12, 8, 8, M('#cfc6b6'), 8, 4, -22, scene);   // giảng đường
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) box(1.2, 1, .05, M('#6a8ab0'), 8 - 4.8 + j * 2.4, 1.6 + i * 1.8, -17.95, scene);
    // bảng quỹ học bổng
    const bq = new THREE.Group(); bq.position.set(-7.4, 0, 1.4); scene.add(bq);
    box(.12, 2.4, .12, M('#4a4a50'), -1.1, 1.2, 0, bq); box(.12, 2.4, .12, M('#4a4a50'), 1.1, 1.2, 0, bq);
    const tb = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshBasicMaterial({ map: texChu('QUỸ HỌC BỔNG V · 1. Tùng – Phố Bách Khoa', 512, 300, '#1f3a6a', '#f4f0e6') })); tb.position.set(0, 1.9, .08); bq.add(tb);
    for (const x of [-20, -12, 12, 20, 30, -30]) { box(.3, 2.4, .3, M('#6a4a30'), x, 1.2, 4.6, scene); const t = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 6), M('#4a7a3a')); t.position.set(x, 3.4, 4.6); scene.add(t); }
    for (const [x, m] of [[-15, 'wave'], [-13.6, 'dream'], [12.4, 'wave'], [14, 'wave'], [16, 'dream']]) { try { const b = buildProp(m); b.g.position.set(x, 0, 6.6); b.g.rotation.y = Math.PI / 2; scene.add(b.g); } catch (e) { /* */ } }
    const hemi = new THREE.HemisphereLight('#dff0ff', '#6a7a4a', 1.2); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff4dc', 1.5); sun.position.set(10, 16, 12); scene.add(sun);
    return { hemi, sun, nha };
  },
  // Chặng 4 – toà nhà đang xây (đêm): sân trước x −20…20, z −3…14; khung bê tông 5 tầng x −12…12, z −14…−4; giàn giáo + lối ván dọc mặt trước z ≈ −3.6;
  // cổng + biển "ĐẤT VÀNG TOWER" ở z 14; thùng lửa trên sân thượng (ánh cam); cần cẩu. o.bat: biển phủ bạt xanh (sau 5.7).
  toa_nha(scene, o = {}) {
    seed = 13; const nha = [], bt = M('#8e8a82', .95), toi = M('#2a2a30');
    const g0 = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), M('#3a3a3e')); g0.rotation.x = -Math.PI / 2; g0.position.y = -.02; scene.add(g0);
    box(40, .06, 17, M('#7a766e', .95), 0, .01, 5.5, scene);
    for (let f = 0; f < 6; f++) box(24, .3, 10, bt, 0, f * 3.2 + (f ? 0 : -.1), -9, scene);   // sàn các tầng
    for (const x of [-11.6, -6, 0, 6, 11.6]) for (const z of [-13.6, -9, -4.4]) box(.6, 16, .6, bt, x, 8, z, scene);
    const luoi = new THREE.MeshStandardMaterial({ color: '#2e7a4a', transparent: true, opacity: .45, side: THREE.DoubleSide, roughness: 1 });
    const lg = new THREE.Mesh(new THREE.PlaneGeometry(24.6, 12), luoi); lg.position.set(0, 10.2, -3.2); scene.add(lg);
    for (let x = -12; x <= 12; x += 2) { box(.08, 16, .08, M('#c9a23a', .5), x, 8, -3.1, scene); box(.08, 16, .08, M('#c9a23a', .5), x, 8, -4.1, scene); }   // giàn giáo
    for (let y = 1.6; y < 16; y += 1.6) box(24.2, .06, .06, M('#c9a23a', .5), 0, y, -3.1, scene);
    for (let x = -11.5; x <= 11.5; x += 1) box(.95, .05, 1, M('#8a6a4a', .8), x, .06, -3.6, scene);   // lối ván dưới chân giàn giáo
    // cần cẩu
    box(.5, 10, .5, M('#e0a020', .6), 8, 21, -11, scene); box(16, .4, .4, M('#e0a020', .6), 4, 26, -11, scene); box(1.4, 1, 1, M('#3a3a40'), 11.4, 25.4, -11, scene);
    // thùng lửa sân thượng
    const lua = new THREE.PointLight('#ff8a3a', 40, 22, 1.4); lua.position.set(3, 17.4, -9); scene.add(lua);
    const ngon = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.2, 8), new THREE.MeshBasicMaterial({ color: '#ff9a3a' })); ngon.position.set(3, 17.2, -9); scene.add(ngon); box(.8, 1, .8, M('#8a3a2a'), 3, 16.5, -9, scene);
    // cổng + biển quảng cáo
    for (const x of [-4, 4]) box(.4, 3, .4, M('#5a5a60'), x, 1.5, 14, scene);
    const bien = new THREE.Group(); bien.position.set(10, 0, 12.6); scene.add(bien);
    box(.2, 4.4, .2, M('#4a4a50'), -2.6, 2.2, 0, bien); box(.2, 4.4, .2, M('#4a4a50'), 2.6, 2.2, 0, bien);
    const tb = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.4), o.bat ? M('#2a6ab0', .9) : new THREE.MeshBasicMaterial({ map: texChu('ĐẤT VÀNG TOWER', 512, 200, '#c9a23a', '#141218') })); tb.position.set(0, 3.6, .12); tb.rotation.y = Math.PI; bien.add(tb);
    if (!o.bat) { const t2 = new THREE.Mesh(new THREE.PlaneGeometry(6, .6), new THREE.MeshBasicMaterial({ map: texChu('Gieo đất vàng – Gặt tương lai', 512, 64, '#141218', '#c9a23a') })); t2.position.set(0, 2.1, .12); t2.rotation.y = Math.PI; bien.add(t2); }
    for (const [x, z] of [[-14, 6], [14, 2], [-16, 12]]) box(1.6, .8, 1, M('#b8b0a0'), x, .4, z, scene);   // bao xi măng chồng
    for (const x of [-14, 0, 14]) { const l = new THREE.PointLight('#ffd890', 8, 14, 1.6); l.position.set(x, 4, 8); scene.add(l); box(.12, 4, .12, M('#4a4a50'), x, 2, 9, scene); }
    const hemi = new THREE.HemisphereLight('#7a88b8', '#2a2028', .7); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#9ab0e0', .6); sun.position.set(-8, 14, 10); scene.add(sun);
    return { hemi, sun, nha };
  },
  // Chặng 4 – toà văn phòng luật sư Khang, tầng 2 (đêm, không trần để nhìn từ trên). Mái tôn khu trọ ở phía tây (x −15…−8.6),
  // cửa sổ phòng kho (x −8.4, z −4). Hàng phòng bắc: kho · phòng họp · phòng Khang (sáng đèn); hành lang z −1…1.6; hàng nam: kế toán · photo · cầu thang.
  toa_khang(scene) {
    seed = 11; const nha = [], H = 1.2, tuong = M('#5a5a62'), san = M('#4a4038', .7), toi = M('#22222a');
    const ton = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 14), M('#6a7480', .5)); ton.rotation.x = -Math.PI / 2; ton.position.set(-11.8, .01, 0); scene.add(ton);
    for (let z = -6.8; z < 7; z += .5) box(6.4, .04, .08, M('#7a8490', .5), -11.8, .03, z, scene);   // sóng tôn
    box(.15, .5, 14, M('#4a4a50'), -15.05, .25, 0, scene);
    const far = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), toi); far.rotation.x = -Math.PI / 2; far.position.y = -.3; scene.add(far);
    box(18.8, .1, 14, san, 1, -.04, 0, scene);
    const wall = (w, d, x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); box(w, H, d, tuong, 0, H / 2, 0, g); box(w + .02, .08, d + .02, M('#8a8a90'), 0, H, 0, g); scene.add(g); nha.push(g); };
    const ngang = (z, x0, x1, gaps) => { let x = x0; for (const [a, b] of [...gaps, [x1, x1]]) { if (a > x) wall(a - x, .2, (a + x) / 2, z); x = b; } };   // tường dọc trục x, chừa cửa
    const doc = (x, z0, z1, gaps) => { let z = z0; for (const [a, b] of [...gaps, [z1, z1]]) { if (a > z) wall(.2, a - z, x, (a + z) / 2); z = b; } };
    ngang(-7, -8.4, 10.4, []); ngang(7, -8.4, 10.4, []);
    doc(-8.4, -7, 7, [[-4.6, -3.4]]); doc(10.4, -7, 7, []);
    ngang(-1, -8.4, 10.4, [[-6.1, -4.9], [-1.2, 0], [4.4, 5.6]]); ngang(1.6, -8.4, 10.4, [[-4.6, -3.4], [1.9, 3.1], [6.6, 9.4]]);
    doc(-3.2, -7, -1, []); doc(2, -7, -1, []); doc(0, 1.6, 7, []); doc(5, 1.6, 7, []);
    box(.1, .5, 1.2, M('#8ab0d0', .1), -8.4, .95, -4, scene);   // khung cửa sổ kho (mở)
    // kho: kệ hồ sơ · phòng họp: bàn dài · phòng Khang: bàn, đèn bàn, tủ hồ sơ · kế toán: 3 bàn · photo: máy photo · cầu thang: bậc
    for (const x of [-7.4, -5.6, -4.2]) box(1.4, 1.1, .5, M('#6a5a48'), x, .55, -6.5, scene);
    box(3.2, .75, 1.2, M('#5a3a22', .5), -.6, .38, -4, scene);
    box(2.2, .78, 1, M('#5a3a22', .4), 7, .39, -4.6, scene); box(1.2, 1.1, .5, M('#4a3a2e'), 9.6, .55, -6.4, scene); box(.7, .9, .6, M('#141218'), 7, .45, -3.6, scene);
    const den = new THREE.PointLight('#ffcf8a', 18, 9, 1.4); den.position.set(6.4, 1.4, -4.6); scene.add(den); box(.3, .2, .3, M('#ffe2a8'), 6.4, .9, -4.6, scene).material.emissive = new THREE.Color('#ffcf8a');
    for (const x of [-7, -4.6, -2.2]) { box(1.2, .75, .7, M('#7a6a58', .6), x, .38, 5.6, scene); box(.5, .3, .05, M('#1a2a3a', .3), x, .9, 5.5, scene).material.emissive = new THREE.Color('#2a4a6a'); }
    box(1, 1, .8, M('#d8d4c8', .5), 3.6, .5, 5.8, scene);
    for (let i = 0; i < 6; i++) box(1.6, .16 + i * .18, .5, M('#6a6a70'), 8.4, (.16 + i * .18) / 2, 6.6 - i * .5, scene);
    box(.4, 1.1, .4, M('#d8e4f0', .3), -7.6, .55, 1.15, scene); box(.3, .3, .3, M('#5a9ad8', .2), -7.6, 1.25, 1.15, scene);   // cây nước
    for (const x of [-4, 3]) { const l = new THREE.PointLight('#c8d8ff', 6, 7, 1.6); l.position.set(x, 2, .3); scene.add(l); }
    const hemi = new THREE.HemisphereLight('#7a88b8', '#2a2028', .9); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#9ab0e0', .7); sun.position.set(-6, 10, 4); scene.add(sun);
    return { hemi, sun, nha };
  },
  van_phong(scene) {
    seed = 5;
    box(10, .1, 8, M('#3a2e28', .6), 0, -.05, 0, scene); box(10, 3.4, .1, M('#2a2a30'), 0, 1.7, 4, scene);
    for (const sx of [-1, 1]) box(.1, 3.4, 8, M('#2e2e36'), sx * 5, 1.7, 0, scene);
    box(10, .1, 8, M('#22222a'), 0, 3.4, 0, scene);
    // cửa kính + thành phố đêm phía sau
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 384; const x = cv.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#0c1024'); gr.addColorStop(1, '#2a2440'); x.fillStyle = gr; x.fillRect(0, 0, 1024, 384);
    for (let i = 0; i < 46; i++) { const w = 14 + rnd() * 40, h = 60 + rnd() * 240, bx = rnd() * 1024; x.fillStyle = ['#141828', '#1a1e30', '#10141f'][i % 3]; x.fillRect(bx, 384 - h, w, h);
      for (let yy = 384 - h + 6; yy < 380; yy += 9) for (let xx = bx + 3; xx < bx + w - 3; xx += 7) if (rnd() < .3) { x.fillStyle = rnd() < .7 ? '#ffd890' : '#9ad0ff'; x.fillRect(xx, yy, 3, 4); } }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    box(10, 3.3, .05, new THREE.MeshBasicMaterial({ map: tex }), 0, 1.7, -3.4, scene);
    box(10, 3.3, .02, new THREE.MeshStandardMaterial({ color: '#8ab0d0', transparent: true, opacity: .12, roughness: .05, metalness: .5 }), 0, 1.7, -3.05, scene);
    for (let i = -4; i <= 4; i += 2) box(.08, 3.3, .1, M('#1a1a1e'), i, 1.7, -3.05, scene);
    // bàn, ghế, đèn bàn, điện thoại bàn, tủ hồ sơ
    box(2.4, .08, 1.1, M('#5a3a22', .4), 0, .78, -.6, scene); for (const [a, b] of [[-1.1, -1.05], [1.1, -1.05], [-1.1, -.15], [1.1, -.15]]) box(.08, .78, .08, M('#3a2618'), a, .39, b, scene);
    box(.7, .5, .6, M('#141218', .5), 0, .5, .3, scene); box(.7, .9, .12, M('#141218', .5), 0, 1.15, .6, scene);
    const den = new THREE.PointLight('#ffcf8a', 14, 6, 1.5); den.position.set(-.8, 1.3, -.6); scene.add(den);
    box(.1, .4, .1, M('#c9a23a', .3), -.8, 1, -.6, scene); box(.35, .2, .35, M('#ffe2a8'), -.8, 1.25, -.6, scene).material.emissive = new THREE.Color('#ffcf8a');
    box(.8, .02, .5, M('#e8e4d8'), .4, .83, -.5, scene); box(1.2, 2.2, .5, M('#4a3a2e'), 3.8, 1.1, 1.8, scene);
    const hemi = new THREE.HemisphereLight('#6a78a8', '#2a2028', .7); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#9ab0e0', .6); sun.position.set(2, 6, -8); scene.add(sun);
    return { hemi, sun, nha: [] };
  },
  nha_phong(scene) {   // 1.1 nhà Phong buổi sáng: phòng ngủ (x −6…0), bếp (x 0…4), cửa ra sân (x 1.2–2.6, z 2); sân + cổng (z 2…9); sân + nhà 2 tầng chú Bình (x > 6); ngõ ngoài cổng (z 9.5–12.5)
    seed = 21; const san = (w, d, c, x, z, y = .005) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), c.isMaterial ? c : M(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m; };
    const cyl = (r, h, c, x, y, z, p = scene, r2 = r, n = 10) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, n), c.isMaterial ? c : M(c)); o.position.set(x, y, z); p.add(o); return o; };
    const cau = (r, c, x, y, z, p = scene) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), c.isMaterial ? c : M(c)); o.position.set(x, y, z); p.add(o); return o; };
    const dong = [];   // vật chuyển động: (dt, t) => …
    const mats = { win: new THREE.MeshStandardMaterial({ map: texWin(), roughness: .5 }), shutter: new THREE.MeshStandardMaterial({ map: texShutter(), roughness: .6 }), rail: M('#3a3a40', .5) };
    san(400, 400, '#8a8a7e', 0, 0, -.02);
    // nền gạch hoa phòng / bếp (ô caro)
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { cx.fillStyle = (a + b) % 2 ? '#c8a070' : '#e0c090'; cx.fillRect(a * 32, b * 32, 32, 32); }
    cx.strokeStyle = '#8a6a48'; cx.lineWidth = 2; cx.strokeRect(0, 0, 64, 64); const tg0 = new THREE.CanvasTexture(cv); tg0.wrapS = tg0.wrapT = THREE.RepeatWrapping; tg0.repeat.set(10, 5); tg0.colorSpace = THREE.SRGBColorSpace;
    san(10, 5, new THREE.MeshStandardMaterial({ map: tg0, roughness: .7 }), -1, -.5, .01);
    san(14, 7, '#9a968e', -1, 5.5, .01); box(10, .16, .7, M('#b8b0a0'), -1, .08, 2.4, scene);   // sân xi măng + bậc thềm
    const tg = M('#e8dcc0'), tg2 = M('#d8c8a8'), go = M('#7a5232'), goT = M('#4a3020');
    box(10, 2.6, .12, tg, -1, 1.3, -3, scene); box(.12, 2.6, 5, tg, -6, 1.3, -.5, scene); box(.12, 2.6, 5, tg, 4, 1.3, -.5, scene);
    box(10, .5, .13, M('#b8a888'), -1, .25, -2.93, scene);   // chân tường ốp
    box(.12, 2.6, 2.6, tg2, 0, 1.3, -1.7, scene);
    box(7.2, 2.6, .12, tg, -2.4, 1.3, 2, scene); box(1.4, 2.6, .12, tg, 3.3, 1.3, 2, scene); box(1.4, .5, .12, tg, 1.9, 2.35, 2, scene);
    box(7.2, .3, .14, M('#c8b898'), -2.4, .15, 2.07, scene); box(1.4, .3, .14, M('#c8b898'), 3.3, .15, 2.07, scene);   // chân tường ngoài (chừa lối cửa x 1.2–2.6)
    for (const x of [1.2, 2.6]) box(.08, 2.12, .18, M('#5a3a22'), x, 1.06, 2, scene); box(1.48, .08, .18, M('#5a3a22'), 1.9, 2.1, 2, scene);   // khung cửa
    for (const [x, r] of [[1.24, 1.9], [2.56, -1.9]]) { const c = new THREE.Group(); c.position.set(x, 0, 1.94); c.rotation.y = r; scene.add(c); box(.7, 2.02, .05, M('#7a4a2a'), (r > 0 ? .35 : -.35), 1.03, 0, c); for (const y of [.6, 1.5]) box(.5, .5, .06, M('#6a3a1e'), (r > 0 ? .35 : -.35), y, 0, c); }   // hai cánh cửa gỗ mở vào trong
    // cửa sổ: khung + kính sáng + rèm đung đưa + vệt nắng rọi vào
    const kinh = new THREE.MeshStandardMaterial({ color: '#cfe4ee', emissive: '#cfe4ee', emissiveIntensity: .5, roughness: .2 });
    const nang = new THREE.MeshBasicMaterial({ color: '#fff0c0', transparent: true, opacity: .13, depthWrite: false, side: THREE.DoubleSide });
    for (const [x, z, rem] of [[-3.4, 2, '#5a8ab0'], [-.9, 2, '#c87a3a'], [-1.6, -3, '#5a8ab0']]) {
      box(1.1, .9, .14, M('#5a3a22'), x, 1.5, z, scene); box(.95, .78, .16, kinh, x, 1.5, z, scene); box(.04, .78, .17, M('#5a3a22'), x, 1.5, z, scene);
      const vao = z > 0 ? -1 : 1;
      for (const sx of [-1, 1]) { const r = new THREE.Group(); r.position.set(x + sx * .52, 2.02, z + vao * .1); scene.add(r); box(.32, 1.05, .02, M(rem, 1), 0, -.52, 0, r); const ph = rnd() * 6; dong.push((dt, t) => { r.rotation.x = vao * (.04 + Math.sin(t * 1.3 + ph) * .035); r.rotation.z = Math.sin(t * .9 + ph) * .015; }); }
      if (z > 0) { const v = new THREE.Mesh(new THREE.PlaneGeometry(.9, 2.2), nang); v.position.set(x, .9, z - .9); v.rotation.x = -.95; scene.add(v); }
    }
    box(10.2, .1, 5.2, M('#efe6d2'), -1, 2.65, -.5, scene); box(10.8, .22, 5.8, M('#a8502e', .8), -1, 2.82, -.5, scene);
    for (const [x, z] of [[-3, -.5], [2, -1]]) { const l = new THREE.PointLight('#fff0d0', 2.6, 8, 1.4); l.position.set(x, 2.3, z); scene.add(l); box(.5, .04, .1, M('#fffaf0'), x, 2.58, z, scene).material.emissive = new THREE.Color('#fff4e0'); }
    // —— phòng Phong ——
    box(2, .45, 1.1, M('#6a4a30'), -4.8, .22, -1.6, scene); box(2.1, .5, .08, M('#5a3a22'), -4.8, .55, -2.12, scene);
    const chieu = document.createElement('canvas'); chieu.width = 64; chieu.height = 64; const ch = chieu.getContext('2d'); for (let k = 0; k < 16; k++) { ch.fillStyle = k % 2 ? '#d8c088' : '#c8a868'; ch.fillRect(0, k * 4, 64, 4); } ch.fillStyle = '#a8402a'; ch.fillRect(0, 8, 64, 3); ch.fillRect(0, 53, 64, 3);
    const ct = new THREE.CanvasTexture(chieu); ct.colorSpace = THREE.SRGBColorSpace; box(1.9, .04, 1, new THREE.MeshStandardMaterial({ map: ct }), -4.8, .47, -1.6, scene);   // chiếu cói
    box(.55, .12, .35, M('#f2ede0'), -5.5, .55, -1.6, scene); box(.6, .14, .9, M('#5a7aa0'), -4.1, .53, -1.6, scene);   // gối, chăn gấp
    box(1.4, .06, .7, go, -2, .76, -2.5, scene); for (const [a, b] of [[-2.6, -2.8], [-1.4, -2.8], [-2.6, -2.2], [-1.4, -2.2]]) box(.05, .76, .05, goT, a, .38, b, scene);
    box(.45, .42, .45, M('#c8141d', .6), -2, .21, -1.9, scene); box(.45, .5, .05, M('#c8141d', .6), -2, .6, -1.68, scene);   // ghế nhựa đỏ
    const giay = new THREE.Mesh(new THREE.PlaneGeometry(.36, .47), new THREE.MeshStandardMaterial({ map: texGiayBao() })); giay.rotation.x = -Math.PI / 2; giay.rotation.z = .12; giay.position.set(-2.3, .795, -2.5); scene.add(giay);
    const toRoi = new THREE.Mesh(new THREE.PlaneGeometry(.3, .4), new THREE.MeshStandardMaterial({ map: texChu2(['ĐẤT VÀNG', 'TUYỂN', 'THỜI VỤ HÈ'], 96, 128, '#ffcf3a', '#7a2a10') })); toRoi.rotation.x = -Math.PI / 2; toRoi.rotation.z = .3; toRoi.position.set(-1.8, .8, -2.4); scene.add(toRoi);
    box(.08, .02, .16, M('#141218'), -1.5, .8, -2.6, scene);
    cyl(.05, .12, '#2f6e9e', -2.6, .85, -2.7); for (let k = 0; k < 3; k++) box(.01, .16, .01, M(pick(['#c8141d', '#141218', '#2f6e9e'])), -2.62 + k * .02, .95, -2.7, scene);   // cốc bút
    cyl(.09, .04, '#2a2a2e', -1.4, .8, -2.75); const den = cyl(.015, .35, '#2a2a2e', -1.4, .97, -2.75); den.rotation.z = .3; const chao = cyl(.04, .12, '#e8901c', -1.32, 1.14, -2.72, scene, .1); chao.rotation.z = -.9;   // đèn bàn
    for (const [x, n] of [[-1.25, 6], [-.95, 5]]) for (let k = 0; k < n; k++) box(.2, .03, .28, M(pick(['#c8141d', '#2f6e9e', '#f2ede0', '#6f8f5a', '#ffcf4a'])), x, .8 + k * .03, -2.45, scene);   // chồng sách
    const anh = new THREE.Mesh(new THREE.PlaneGeometry(1, .6), new THREE.MeshStandardMaterial({ map: texAnhLop() })); anh.position.set(-3.6, 1.7, -2.93); scene.add(anh); box(1.06, .66, .02, M('#5a3a22'), -3.6, 1.7, -2.95, scene);
    const po = new THREE.Mesh(new THREE.PlaneGeometry(.7, 1), new THREE.MeshStandardMaterial({ map: texChu2(['GIẢI BÓNG', 'ĐÁ HÈ', '★ 11D ★'], 140, 200, '#1a2a4a', '#ffcf4a') })); po.position.set(-5.93, 1.6, -1.6); po.rotation.y = Math.PI / 2; scene.add(po);   // poster
    for (let k = 0; k < 3; k++) { box(.3, .03, 1.2, go, -5.82, 1.1 + k * .42, .2, scene); for (let b = 0; b < 7; b++) { const h = .22 + rnd() * .12; box(.2, h, .07, M(pick(['#c8141d', '#2f6e9e', '#f2ede0', '#6f8f5a', '#ffcf4a', '#7a5232'])), -5.8, 1.12 + k * .42 + h / 2, -.28 + b * .15, scene); } }   // kệ sách
    box(.9, 1.1, .5, M('#8a6a48'), -5.5, .55, .8, scene); box(.8, .02, .02, M('#c9a23a'), -5.5, .8, 1.06, scene); box(.8, .02, .02, M('#c9a23a'), -5.5, .4, 1.06, scene);   // tủ ngăn kéo
    box(.36, .26, .3, M('#3a3a40'), -5.5, 1.24, .8, scene); box(.28, .2, .01, M('#7a9ab0', .2), -5.5, 1.25, .96, scene);   // tivi nhỏ
    for (const [z, c] of [[1.55, '#f2ede0'], [1.8, '#2f6e9e']]) { box(.04, .04, .04, M('#5a3a22'), -5.9, 2, z, scene); box(.04, .6, .32, M(c), -5.88, 1.65, z, scene); }   // áo treo móc
    cyl(.16, .4, '#2a4a3a', -1.2, .2, 1.4, scene, .16); box(.32, .28, .1, M('#2a4a3a'), -1.2, .42, 1.55, scene);   // balo
    // quạt cây (cánh quay, đầu lắc)
    cyl(.18, .04, '#e8e4d8', -.7, .02, -.2); cyl(.025, 1.05, '#e8e4d8', -.7, .54, -.2);
    const dau = new THREE.Group(); dau.position.set(-.7, 1.1, -.2); scene.add(dau); cyl(.07, .14, '#e8e4d8', 0, 0, -.04, dau).rotation.x = Math.PI / 2;
    const canh = new THREE.Group(); canh.position.z = .06; dau.add(canh); for (let k = 0; k < 3; k++) { const c = box(.06, .2, .01, M('#6ab0d8', .4), 0, .1, 0, canh); c.parent.remove(c); const pv = new THREE.Group(); pv.rotation.z = k * 2.094; pv.add(c); canh.add(pv); }
    const luoi = new THREE.Mesh(new THREE.TorusGeometry(.23, .008, 4, 20), M('#e8e4d8')); luoi.position.z = .07; dau.add(luoi);
    dong.push((dt, t) => { canh.rotation.z += dt * 18; dau.rotation.y = -.6 + Math.sin(t * .5) * .7; });
    // —— bếp ——
    box(1.8, .85, .6, M('#b8b0a0'), 2.6, .42, -2.6, scene); box(1.8, .04, .62, M('#8a8a8a', .3), 2.6, .86, -2.6, scene); box(.6, .06, .4, M('#9aa8b0', .3), 2.2, .87, -2.6, scene);
    const ro = cyl(.2, .12, '#c8a058', 1.85, .93, -2.6, scene, .15); ro.material.roughness = 1; for (let k = 0; k < 6; k++) cau(.06, '#5a9a3a', 1.8 + (k % 3) * .06, 1, -2.64 + Math.floor(k / 3) * .08);   // rổ rau
    box(.5, .1, .4, M('#2a2a2e'), 3.1, .9, -2.6, scene); const noi = cyl(.14, .16, '#b8b8c0', 3.1, 1.03, -2.6); noi.material.metalness = .6; cyl(.15, .02, '#9a9aa0', 3.1, 1.12, -2.6);   // bếp ga + nồi
    const khoi = []; for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .25, depthWrite: false })); scene.add(m); khoi.push(m); }
    dong.push((dt, t) => khoi.forEach((m, k) => { const p = (t * .35 + k / 5) % 1; m.position.set(3.1 + Math.sin(t + k) * .04 * p, 1.18 + p * 1.1, -2.6 + p * .12); m.scale.setScalar(.6 + p * 2.2); m.material.opacity = .28 * (1 - p); }));
    box(1.6, .7, .3, M('#a87a4a'), 2.6, 2, -2.82, scene); for (let k = 0; k < 4; k++) cyl(.1, .02, '#f2ede0', 2.1 + k * .32, 2.08, -2.7).rotation.x = Math.PI / 2;   // chạn bát treo
    const chaoTreo = cyl(.18, .04, '#2a2a2e', 3.92, 1.6, -1.9); chaoTreo.rotation.z = Math.PI / 2;   // chảo treo
    box(.7, 1.7, .6, M('#e8ece8', .4), 3.5, .85, -1, scene); const pho = new THREE.Mesh(new THREE.PlaneGeometry(.22, .3), new THREE.MeshStandardMaterial({ map: texGiayBao() })); pho.position.set(3.14, 1.2, -1); pho.rotation.y = -Math.PI / 2; scene.add(pho);
    box(1, .05, .7, go, 1.6, .7, .6, scene); for (const [a, b] of [[1.15, .3], [2.05, .3], [1.15, .9], [2.05, .9]]) box(.05, .7, .05, goT, a, .35, b, scene);   // bàn ăn
    cyl(.07, .35, '#c8141d', 1.3, .9, .5); cyl(.03, .05, '#c9a23a', 1.3, 1.1, .5); cyl(.2, .02, '#c9a23a', 1.8, .74, .65); for (const [a, b] of [[1.75, .6], [1.88, .7]]) cyl(.05, .04, '#f2ede0', a, .77, b);   // phích, mâm, bát
    for (const [x, z] of [[1.2, 1.25], [2.1, -.1]]) { box(.36, .3, .36, M('#2f6e9e', .6), x, .15, z, scene); }   // ghế đẩu nhựa xanh
    box(.6, .05, .3, go, 3.75, 1.75, .8, scene); box(.04, .3, .2, M('#c8141d'), 3.92, 2.05, .8, scene); cyl(.06, .08, '#c9a23a', 3.75, 1.82, .8); for (let k = 0; k < 3; k++) box(.01, .14, .01, M('#c8141d'), 3.73 + k * .02, 1.92, .8, scene);   // bàn thờ nhỏ
    const lich = new THREE.Mesh(new THREE.PlaneGeometry(.4, .55), new THREE.MeshStandardMaterial({ map: texChu2(['THÁNG 6', '15'], 80, 110, '#f2ede0', '#c8141d') })); lich.position.set(3.93, 1.4, -.3); lich.rotation.y = -Math.PI / 2; scene.add(lich);
    // —— sân nhà Phong ——
    box(14, 1.4, .12, M('#c8bca0'), -1, .7, 9, scene); for (const x of [1.3, 3.7]) box(.3, 1.8, .3, M('#a89878'), x, .9, 9, scene); box(2.1, 1.3, .05, M('#3a4a3a', .5), 2.5, .75, 9.02, scene);
    box(.12, 1.4, 7, M('#c8bca0'), -8, .7, 5.5, scene); box(.12, 1.4, 2.4, M('#c8bca0'), 6, .7, 3.2, scene);
    for (const [x, z, c] of [[-7.4, 2.8, '#5a8a3a'], [-7.4, 4, '#6a9a3a'], [-3, 8.4, '#5a8a3a'], [.4, 8.4, '#c84a6a'], [5.4, 8.4, '#e8c03a']]) { cyl(.22, .4, '#a8502e', x, .2, z, scene, .17); cau(.36, c === '#5a8a3a' || c === '#6a9a3a' ? c : '#4a7a30', x, .72, z); if (c.startsWith('#c8') || c.startsWith('#e8')) for (let k = 0; k < 5; k++) cau(.07, c, x + Math.cos(k) * .25, .8 + (k % 2) * .15, z + Math.sin(k) * .25); }
    // giàn mướp (cột tre + giàn + lá + quả)
    for (const [x, z] of [[-7.4, 5.6], [-4.4, 5.6], [-7.4, 8.4], [-4.4, 8.4]]) cyl(.05, 2.2, '#8a7a4a', x, 1.1, z);
    for (let k = 0; k < 6; k++) { box(3.1, .03, .03, M('#8a7a4a'), -5.9, 2.2, 5.6 + k * .56, scene); }
    for (let k = 0; k < 26; k++) { const l = cau(.28 + rnd() * .12, pick(['#4a8a30', '#5a9a3a', '#3e7a2a']), -7.3 + rnd() * 2.8, 2.25 + rnd() * .12, 5.6 + rnd() * 2.8); l.scale.y = .4; }
    for (let k = 0; k < 6; k++) { const q = cyl(.05, .45, '#7aa84a', -7 + rnd() * 2.3, 1.9, 5.9 + rnd() * 2.3); q.rotation.z = (rnd() - .5) * .3; }
    for (let k = 0; k < 4; k++) cau(.05, '#ffd83a', -7 + rnd() * 2.4, 2.32, 5.8 + rnd() * 2.4);   // hoa mướp vàng
    box(1.3, .85, 1, M('#9a9a94'), -7.2, .43, 3.4, scene); san(1.1, .8, new THREE.MeshStandardMaterial({ color: '#6a8aa0', roughness: .1, metalness: .3 }), -7.2, 3.4, .84);   // bể nước
    cyl(.18, .26, '#2f6e9e', -6.3, .13, 3.3, scene, .14);   // xô
    // dây phơi dọc tường trước
    box(4.6, .02, .02, M('#5a5048'), -4.2, 1.95, 3.4, scene); for (const x of [-6.5, -1.9]) cyl(.03, 1.95, '#5a5048', x, .97, 3.4);
    for (const [x, c] of [[-5.8, '#c8382a'], [-5.2, '#f2ede0'], [-4.5, '#2f6e9e'], [-3.8, '#ffcf4a'], [-3.1, '#6f8f5a']]) { const a = new THREE.Group(); a.position.set(x, 1.94, 3.4); scene.add(a); box(.45, .55, .02, M(c, 1), 0, -.28, 0, a); const ph = rnd() * 6; dong.push((dt, t) => { a.rotation.x = Math.sin(t * 1.6 + ph) * .12; }); }
    for (const [x, c] of [[1.55, '#2f6e9e'], [1.8, '#c8141d'], [2.3, '#3a3a40']]) for (const d of [-.06, .06]) box(.08, .03, .22, M(c), x + d, .18, 2.85, scene);   // dép để cửa
    // con mèo nằm trên bậc thềm, vẫy đuôi
    const meo = new THREE.Group(); meo.position.set(-1.6, .16, 2.45); meo.rotation.y = .4; scene.add(meo); const lm = M('#e8a050');
    box(.36, .16, .18, lm, 0, .08, 0, meo); box(.16, .14, .15, lm, .22, .14, 0, meo); for (const z of [-.05, .05]) box(.03, .05, .03, lm, .26, .24, z, meo);
    for (const z of [-.04, .04]) box(.02, .02, .01, M('#2a2a2e'), .305, .16, z, meo);
    const duoi = new THREE.Group(); duoi.position.set(-.18, .1, 0); meo.add(duoi); box(.26, .04, .04, lm, -.13, 0, 0, duoi);
    dong.push((dt, t) => { duoi.rotation.y = Math.sin(t * 2.4) * .6; duoi.rotation.z = .2 + Math.sin(t * 1.2) * .15; });
    // hai con gà mổ thóc cạnh cổng
    for (const [x, z, c] of [[4.4, 8.2, '#c86a2a'], [5, 7.8, '#f2ede0']]) { const ga = new THREE.Group(); ga.position.set(x, 0, z); ga.rotation.y = rnd() * 6; scene.add(ga); box(.22, .16, .14, M(c), 0, .2, 0, ga);
      const dg = new THREE.Group(); dg.position.set(.1, .26, 0); ga.add(dg); box(.08, .1, .08, M(c), .03, .04, 0, dg); box(.04, .03, .03, M('#e8b030'), .09, .03, 0, dg); box(.03, .05, .02, M('#c8141d'), .03, .1, 0, dg);
      for (const zz of [-.04, .04]) box(.015, .12, .015, M('#e8b030'), 0, .06, zz, ga); box(.08, .12, .1, M(c === '#f2ede0' ? '#2a2a2e' : '#3a5a3a'), -.13, .28, 0, ga);
      const ph = rnd() * 6; dong.push((dt, t) => { const m = Math.max(0, Math.sin(t * 3 + ph)); dg.rotation.z = -m * 1.1; dg.position.y = .26 - m * .08; ga.rotation.y += Math.sin(t * .3 + ph) * dt * .4; }); }
    // —— nhà 2 tầng chú Bình ——
    san(10, 9, '#8f8a80', 11, 5, .008); box(.12, 1.4, 7, M('#c8bca0'), 16, .7, 5.5, scene); box(10, 1.4, .12, M('#c8bca0'), 11, .7, 9, scene);
    const tB = M('#f0dca0'), tB2 = M('#e8c888');
    box(6, 3, 5, tB, 11, 1.5, 1.5, scene); box(6, 2.8, 4.4, tB2, 11, 4.4, 1.2, scene); box(6.3, .2, 5.4, M('#9a4a2a', .8), 11, 5.9, 1.3, scene);
    box(3.4, 2.4, .05, mats.shutter, 12, 1.2, 4.03, scene).scale.y = 1; const cuon = box(3.4, 1.2, .06, M('#2a2a2e'), 12, .6, 4.02, scene); cuon.material.color.set('#1a1a1e');   // cửa cuốn kéo lên một nửa, trong tối
    box(1, 2, .05, M('#6a4a2a'), 9.4, 1, 4.03, scene); box(.3, .2, .02, M('#2f6e9e'), 9.4, 2.25, 4.05, scene);   // cửa + biển số nhà
    const so = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), new THREE.MeshBasicMaterial({ map: texChu('14', 60, 40, '#2f6e9e', '#f2ede0') })); so.position.set(9.4, 2.25, 4.07); scene.add(so);
    box(6, .14, 1, M('#b8a888'), 11, 3.05, 4.4, scene); for (let k = 0; k <= 12; k++) box(.04, .8, .04, mats.rail, 8.1 + k * .48, 3.5, 4.86, scene); box(6, .05, .05, mats.rail, 11, 3.9, 4.86, scene);   // ban công
    box(1.6, 1.4, .05, mats.win, 10, 4.5, 3.43, scene); box(1.6, 1.4, .05, mats.win, 12.4, 4.5, 3.43, scene);
    for (let k = 0; k < 30; k++) cau(.14 + rnd() * .1, pick(['#d83a8a', '#e85aa0', '#c82a7a', '#4a8a30']), 8.2 + rnd() * 2.2, 3.4 + rnd() * 1.6 - (rnd() < .4 ? 1 : 0), 4.75 + rnd() * .3);   // giàn hoa giấy rủ xuống
    for (let k = 0; k < 5; k++) { cyl(.16, .3, '#a8502e', 11.6 + k * .5, 3.27, 4.5, scene, .12); cau(.2, '#4a8a30', 11.6 + k * .5, 3.55, 4.5); }   // chậu cây ban công
    const long = new THREE.Group(); long.position.set(13.6, 2.4, 4.6); scene.add(long); cyl(.002, .5, '#5a5048', 0, .55, 0, long);
    const lg = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .4, 10, 1, true), new THREE.MeshStandardMaterial({ color: '#c8a058', wireframe: true })); long.add(lg); cyl(.2, .03, '#8a6a3a', 0, -.2, 0, long); cyl(.02, .06, '#8a6a3a', 0, .23, 0, long, .2);
    const chim = cau(.05, '#ffcf3a', 0, -.1, 0, long); dong.push((dt, t) => { long.rotation.z = Math.sin(t * .8) * .05; chim.position.y = -.1 + Math.abs(Math.sin(t * 5)) * .03 * (Math.sin(t * .7) > .5 ? 1 : 0); });   // lồng chim
    cyl(.4, .06, '#9a9a94', 12.6, .72, 6.8, scene, .4, 14); cyl(.12, .7, '#8a8a84', 12.6, .35, 6.8); for (const [a, b] of [[11.9, 6.8], [13.3, 6.8], [12.6, 7.5]]) cyl(.16, .42, '#9a9a94', a, .21, b, scene, .2, 10);   // bàn ghế đá
    cyl(.12, .1, '#f2ede0', 12.5, .8, 6.75); cyl(.04, .05, '#f2ede0', 12.75, .78, 6.9);   // ấm chén
    const xd = new THREE.Group(); xd.position.set(14.6, 0, 5.4); xd.rotation.y = 1.4; scene.add(xd);   // xe đạp dựng
    for (const x of [-.45, .45]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.3, .025, 5, 16), M('#1a1a1e')); w.position.set(x, .32, 0); xd.add(w); }
    for (const [x, y, l, r] of [[0, .5, .9, 0], [-.18, .45, .5, 1.1], [.22, .48, .5, -1.1]]) { const b = box(l, .035, .035, M('#2f6e9e'), x, y, 0, xd); b.rotation.z = r; }
    box(.2, .04, .08, M('#1a1a1e'), -.25, .72, 0, xd); box(.04, .04, .4, M('#8a8a90'), .4, .78, 0, xd); box(.3, .12, .25, M('#c8a058'), .52, .72, 0, xd);
    const bs = new THREE.Group(); bs.position.set(15.2, 0, 2.2); scene.add(bs); cyl(.3, .3, '#5a6a8a', 0, .15, 0, bs, .24); cyl(.04, .5, '#5a4030', 0, .5, 0, bs); for (let k = 0; k < 4; k++) { const l = cau(.18, '#3e7a2a', Math.cos(k * 1.7) * .2, .7 + k * .1, Math.sin(k * 1.7) * .2, bs); l.scale.y = .5; }   // cây cảnh
    for (let i = 0; i < 4; i++) box(.6, .25, .4, M('#c8c0b0'), 8.2 + (i % 2) * .65, .13 + Math.floor(i / 2) * .26, 6.4, scene);   // bao xi măng
    // —— ngõ ngoài cổng: đường bê tông, nhà ống bên kia, cột điện + dây, xe máy qua lại, người bán hàng rong ——
    san(60, 3.6, '#a8a49c', 2, 11, .007); box(60, .1, .3, M('#8a867e'), 2, .05, 12.9, scene);
    for (let k = 0; k < 7; k++) nhaOng(scene, -16 + k * 5.4 + (k > 2 ? 0 : 0), 15.6, 5, 5, 1 + (k % 3 ? 1 : 0) + (k === 4 ? 1 : 0), [0, -1], mats);
    const cot = [[-6, 9.6], [6.5, 9.6], [18, 9.6]];
    for (const [x, z] of cot) { cyl(.1, 7, '#9a968e', x, 3.5, z, scene, .13); box(1.2, .08, .08, M('#6a665e'), x, 6.4, z, scene); for (const d of [-.4, .4]) cyl(.05, .12, '#e8e4d8', x + d, 6.5, z); }
    for (let i = 0; i < cot.length - 1; i++) for (const [dy, dz] of [[6.5, -.4], [6.5, .4], [6.1, 0], [5.6, .2]]) { const [x1] = cot[i], [x2] = cot[i + 1], n = 10;
      for (let k = 0; k < n; k++) { const a = k / n, b = (k + 1) / n, y1 = dy - Math.sin(a * Math.PI) * .7, y2 = dy - Math.sin(b * Math.PI) * .7, l = Math.hypot((x2 - x1) / n, y2 - y1); const s = box(l, .02, .02, M('#1a1a1e'), x1 + (x2 - x1) * (a + b) / 2, (y1 + y2) / 2, 9.6 + dz, scene); s.rotation.z = Math.atan2(y2 - y1, (x2 - x1) / n); } }
    for (const [x, z] of [[-10, 18.5], [-2, 19], [7, 18.8], [14, 19.2]]) { cyl(.18, 2.6, '#5a4030', x, 1.3, z); cau(1.6, '#4a7a34', x, 3.6, z); }
    const nguoi = (ao, non) => { const g = new THREE.Group(); box(.34, .5, .2, M(ao), 0, 1.05, 0, g); box(.22, .22, .2, M('#d8a070'), 0, 1.44, 0, g); for (const z of [-.08, .08]) box(.1, .8, .1, M('#2a3a5a'), 0, .4, z, g);
      if (non) { const n = new THREE.Mesh(new THREE.ConeGeometry(.3, .22, 12), M('#e8d8a0')); n.position.y = 1.62; g.add(n); } else box(.24, .1, .22, M('#c8141d'), 0, 1.6, 0, g); return g; };
    const xeQua = []; for (const [loai, ao, dir, z, v] of [['xemay', '#2f6e9e', 1, 10.4, 6], ['xemay', '#c8141d', -1, 11.6, 5]]) {
      let b; try { b = buildProp(loai); } catch { b = buildProp('wave'); } const g = new THREE.Group(); g.add(b.g); const ng = nguoi(ao, false); ng.position.set(-.1, .1, 0); ng.children.slice(-3, -1).forEach((c) => { c.rotation.z = 1.2; c.position.set(.15, .55, c.position.z); }); g.add(ng);
      g.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2; g.position.set(dir > 0 ? -30 : 30, 0, z); scene.add(g); xeQua.push({ g, dir, v, cho: 2 + rnd() * 6 }); }
    dong.push((dt) => xeQua.forEach((o) => { if (o.cho > 0) { o.cho -= dt; return; } o.g.position.x += o.dir * o.v * dt; if (Math.abs(o.g.position.x) > 30) { o.g.position.x = -o.dir * 30; o.cho = 6 + rnd() * 10; } }));
    const rong = nguoi('#6a8a5a', true); rong.position.set(-22, 0, 11.4); rong.rotation.y = Math.PI / 2; scene.add(rong);   // bán hàng rong gánh hai thúng
    const don = box(.04, .04, 1.6, M('#8a6a3a'), 0, 1.38, 0, rong); for (const z of [-.75, .75]) { cyl(.002, .6, '#5a5048', 0, 1.08, z, rong); cyl(.25, .22, '#c8a058', 0, .72, z, rong, .2); for (let k = 0; k < 3; k++) cau(.08, pick(['#e8c03a', '#5a9a3a', '#c8382a']), (k - 1) * .1, .86, z, rong); }
    const chan = rong.children.filter((c) => c.geometry?.parameters?.height === .8); dong.push((dt, t) => { rong.position.x += .7 * dt; if (rong.position.x > 24) rong.position.x = -24; don.position.y = 1.38 + Math.sin(t * 7) * .02; chan.forEach((c, k) => { c.rotation.z = Math.sin(t * 7 + k * Math.PI) * .35; }); });
    const hemi = new THREE.HemisphereLight('#fff4e0', '#8a7a68', 1.3); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#ffe2b8', 2.2); sun.position.set(6, 10, 8); sun.castShadow = true; scene.add(sun);
    return { hemi, sun, nha: [], tick: (dt, t) => { for (const f of dong) f(dt, t); } };
  },
  cong_bk(scene) {   // 1.2 cổng trường: đường dọc x ở z = 4; cổng (x −3…3, z = 0) mở vào sân trường (z < 0); bảng chữ A học bổng V (x −5), quầy ô cam xanh Đất Vàng (x 5.5)
    seed = 22; const san = (w, d, c, x, z, y = .005) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), c.isMaterial ? c : M(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m; };
    san(400, 400, '#7a7a70', 0, 0, -.02); const rt = texRoad(); rt.repeat.set(20, 1); san(120, 6, new THREE.MeshStandardMaterial({ map: rt, roughness: 1 }), 0, 5, .006);
    san(120, 2.4, '#b8b0a0', 0, 1.4, .01); san(26, 20, '#a89a84', 0, -10, .008);
    for (const sx of [-1, 1]) { box(1, 4, 1, M('#e8e0d0'), sx * 3.4, 2, 0, scene); box(14, 1.6, .3, M('#d8d0c0'), sx * 10.4, .8, 0, scene); }
    box(7.8, .9, .5, M('#c8141d', .6), 0, 4.3, 0, scene);
    const bien = new THREE.Mesh(new THREE.PlaneGeometry(7.4, .7), new THREE.MeshBasicMaterial({ map: texChu('TRƯỜNG ĐẠI HỌC BÁCH KHOA', 768, 72, '#c8141d', '#ffe8a0') })); bien.position.set(0, 4.3, .27); scene.add(bien);
    // toà nhà trường phía trong + hàng cây
    box(18, 7, 5, M('#e0d4b8'), 0, 3.5, -15, scene); for (let i = -8; i <= 8; i += 1.6) for (let y = 1.4; y < 7; y += 1.8) box(.8, .9, .05, M('#6a88a8', .3), i, y, -12.47, scene);
    for (const x of [-9, -6, 6, 9]) { box(.3, 2.6, .3, M('#5a4030'), x, 1.3, -3, scene); const c = new THREE.Mesh(new THREE.SphereGeometry(1.5, 7, 5), M('#4a7a34')); c.position.set(x, 3.4, -3); scene.add(c); }
    // bảng chữ A "QUỸ HỌC BỔNG V"
    const bA = new THREE.Group(); const mt = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.3), new THREE.MeshStandardMaterial({ map: texChu2(['QUỸ', 'HỌC BỔNG', 'V'], 200, 260, '#1a3a6a', '#f2ede0'), side: THREE.DoubleSide }));
    mt.position.set(0, .75, .2); mt.rotation.x = -.25; bA.add(mt); box(1.05, 1.4, .04, M('#141218'), 0, .72, .16, bA).rotation.x = -.25; bA.position.set(-5.2, 0, 1.6); scene.add(bA);
    // quầy ô dù cam xanh "ĐĂNG KÝ THỜI VỤ HÈ"
    box(1.8, .85, .7, M('#f2ede0'), 5.6, .42, 1.6, scene); const q = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .5), new THREE.MeshBasicMaterial({ map: texChu2(['ĐĂNG KÝ THỜI VỤ HÈ'], 340, 100, '#f08a1a', '#f2ede0') })); q.position.set(5.6, .55, 1.96); scene.add(q);
    box(.06, 2.4, .06, M('#5a5048'), 5.6, 1.2, 1.6, scene); const o = new THREE.Mesh(new THREE.ConeGeometry(1.6, .6, 8, 1, true), new THREE.MeshStandardMaterial({ color: '#f08a1a', side: THREE.DoubleSide })); o.position.set(5.6, 2.5, 1.6); scene.add(o);
    const o2 = new THREE.Mesh(new THREE.ConeGeometry(1.62, .2, 8, 1, true), new THREE.MeshStandardMaterial({ color: '#2f6e9e', side: THREE.DoubleSide })); o2.position.set(5.6, 2.2, 1.6); scene.add(o2);
    for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(1.2, 7, 5), M('#5a8a3a')); c.position.set(-28 + i * 8, 3, 9); scene.add(c); box(.25, 2, .25, M('#5a4030'), -28 + i * 8, 1, 9, scene); }
    const hemi = new THREE.HemisphereLight('#fff4e0', '#8a7a68', 1.35); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#ffe2b8', 2.3); sun.position.set(-6, 10, 8); sun.castShadow = true; scene.add(sun);
    return { hemi, sun, nha: [] };
  },
};

// thời tiết / ánh sáng: chuyển mượt bằng `@troi <tên> <giây>s`
export const TROI = {
  suong: { bg: '#c8ccd0', fog: [6, 42], hemi: 1.1, sun: .9, sunC: '#ffe2b8' },
  sang: { bg: '#f0d8a8', fog: [30, 140], hemi: 1.4, sun: 2.4, sunC: '#ffd890' },
  chieu: { bg: '#e8c89a', fog: [30, 90], hemi: 1.3, sun: 2.2, sunC: '#ffe2b8' },
  dem: { bg: '#1c2238', fog: [12, 60], hemi: .5, sun: .4, sunC: '#ffcf8a' },
  nui: { bg: '#cfdce4', fog: [40, 170], hemi: 1.3, sun: 2.2, sunC: '#fff4e0' },
  bien: { bg: '#cfe4ee', fog: [50, 220], hemi: 1.35, sun: 2.3, sunC: '#fff0d8' },
  hoanghon: { bg: '#e8a878', fog: [30, 140], hemi: 1.0, sun: 1.6, sunC: '#ffb070' },
};
