/* Bộ cảnh dựng sẵn cho cắt cảnh. Mỗi bộ: (scene) → { sun, hemi }. Thêm bộ mới = thêm 1 hàm vào BO.
   hem_pho: hẻm khu trọ Bách Khoa chạy dọc trục z (z −3,5 → 30), mở ra đường lớn chạy dọc trục x ở z = −7. */
import * as THREE from 'three';
import { buildProp } from '../render/props.js';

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

export const BO = {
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
    if (o.pho) dungPho(scene, mats, nha);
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
    return { hemi, sun, nha, tv: veTV, giay: (m) => { giay.visible = m !== 'an'; } };
  },
};

// thời tiết / ánh sáng: chuyển mượt bằng `@troi <tên> <giây>s`
export const TROI = {
  suong: { bg: '#c8ccd0', fog: [6, 42], hemi: 1.1, sun: .9, sunC: '#ffe2b8' },
  sang: { bg: '#f0d8a8', fog: [30, 140], hemi: 1.4, sun: 2.4, sunC: '#ffd890' },
  chieu: { bg: '#e8c89a', fog: [30, 90], hemi: 1.3, sun: 2.2, sunC: '#ffe2b8' },
  dem: { bg: '#1c2238', fog: [12, 60], hemi: .5, sun: .4, sunC: '#ffcf8a' },
};
