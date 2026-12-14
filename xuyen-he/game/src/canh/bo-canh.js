/* Bộ cảnh dựng sẵn cho cắt cảnh. Mỗi bộ: (scene) → { sun, hemi }. Thêm bộ mới = thêm 1 hàm vào BO.
   hem_pho: hẻm khu trọ Bách Khoa chạy dọc trục z (z −3,5 → 30), mở ra đường lớn chạy dọc trục x ở z = −7. */
import * as THREE from 'three';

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

export const BO = {
  hem_pho(scene) {
    seed = 3;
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
      for (let z = -1; z < 31; z += 4.2) nhaOng(scene, s * 6.1, z + 2.1, 4, 8, 2 + Math.floor(rnd() * 3), [-s, 0], mats).rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      for (let x = 10.2; x < 70; x += 4.4) nhaOng(scene, s * x, 1.8, 4.2, 8, 2 + Math.floor(rnd() * 3), [0, -1], mats);
    }
    for (let x = -66; x < 70; x += 4.4) nhaOng(scene, x, -16, 4.2, 8, 2 + Math.floor(rnd() * 4), [0, 1], mats);
    // dây điện chằng chịt + cột điện đầu hẻm
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.15, .2, 8, 8), M('#9a968e')); pole.position.set(2.6, 4, -3.4); scene.add(pole);
    const wire = M('#141218');
    for (let i = 0; i < 6; i++) { const w = box(.025, .025, 14, wire, -1.5 + i * .6, 6.6 - i * .15, 4 + i * .3, scene); w.rotation.x = .02 * i; }
    for (let i = 0; i < 4; i++) box(40, .025, .025, wire, 0, 7 - i * .2, -3.4 - i * .05, scene);
    // quán trà đá cô Hạnh ở đầu hẻm (bên trái): bàn thấp, ghế nhựa, ấm, cốc
    const q = new THREE.Group(); q.position.set(-1.4, 0, .6); scene.add(q);
    box(.9, .4, .6, M('#3a5a8a', .5), 0, .2, 0, q);
    for (const [x, z, c] of [[-.8, .5, '#c8141d'], [.8, .5, '#2f6e9e'], [-.8, -.5, '#2f6e9e'], [.75, -.6, '#c8141d']]) box(.34, .26, .34, M(c, .4), x, .13, z, q);
    const am = new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, .2, 8), M('#e8901c', .4)); am.position.set(-.2, .5, 0); q.add(am);
    for (let i = 0; i < 3; i++) box(.06, .1, .06, M('#d8c8a0', .2), .1 + i * .12, .45, .1, q);
    // sương sớm + đèn
    const hemi = new THREE.HemisphereLight('#dfe6ee', '#6a6458', 1.2); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#ffe2b8', 1.2); sun.position.set(30, 14, -20); scene.add(sun);
    return { hemi, sun };
  },
};

// thời tiết / ánh sáng: chuyển mượt bằng `@troi <tên> <giây>s`
export const TROI = {
  suong: { bg: '#c8ccd0', fog: [6, 42], hemi: 1.1, sun: .9, sunC: '#ffe2b8' },
  sang: { bg: '#f0d8a8', fog: [30, 140], hemi: 1.4, sun: 2.4, sunC: '#ffd890' },
  chieu: { bg: '#e8c89a', fog: [30, 90], hemi: 1.3, sun: 2.2, sunC: '#ffe2b8' },
  dem: { bg: '#1c2238', fog: [12, 60], hemi: .5, sun: .4, sunC: '#ffcf8a' },
};
