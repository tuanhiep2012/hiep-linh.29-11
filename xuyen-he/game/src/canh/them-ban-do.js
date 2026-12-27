/* 🏡 Chi tiết thêm cho bản đồ đi bộ (đồ vật ven nhà, xe dựng, chậu cây, dây phơi, con vật, chim, khói bếp, xe qua lại).
   Mỗi vùng 1 hàm, bộ cảnh gọi khi o.pho; trả về tick. Vật nào nằm trong vùng đi thì khai vật chắn ở src/pho/<khoá>.js (chan / chanHop). */
import * as THREE from 'three';
import { buildProp } from '../render/props.js';
import { songDong } from './song-dong.js';

const MAT = {}; const M = (c, r = .85) => MAT[c + r] ??= new THREE.MeshStandardMaterial({ color: c, roughness: r });
const dat = (scene) => ({
  P: (id, x, z, ry = 0, sc = 1, y = 0) => { const b = buildProp(id); b.g.position.set(x, y, z); b.g.rotation.y = ry; b.g.scale.multiplyScalar(sc); scene.add(b.g); return b.g; },
  box: (w, h, d, c, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m; },
  tru: (r, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, h, 10), M(c)); m.position.set(x, y, z); scene.add(m); return m; },
});
// chậu cây: chậu sành + bụi lá
const chau = (scene, x, z, c = '#4a8a3a', s = 1) => { const { tru } = dat(scene); tru(.2 * s, .32 * s, '#a8643a', x, .16 * s, z); const l = new THREE.Mesh(new THREE.SphereGeometry(.3 * s, 7, 5), M(c)); l.scale.y = .9; l.position.set(x, .5 * s, z); scene.add(l); };
// ghế nhựa đỏ / xanh thấp
const ghe = (scene, x, z, c = '#c8201a', ry = 0) => { const { box } = dat(scene); box(.34, .04, .34, c, x, .26, z, ry); for (const [a, b] of [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]]) box(.04, .26, .04, c, x + a * Math.cos(ry) + b * Math.sin(ry), .13, z - a * Math.sin(ry) + b * Math.cos(ry)); };

// —— Phố khu trọ Bách Khoa (cũng là Phố đêm) ——
export function themKhuTro(scene, o = {}) {
  const { P, box, tru } = dat(scene);
  // xe dựng sát tường trong hẻm
  P('wave', 1.45, 12.5, 0, .9); P('dream', -1.45, 19, Math.PI, .9); P('xedapdien', 1.5, 26.5, 0, .9);
  // chum nước, chậu cây, ghế nhựa trước cửa phòng trọ
  P('chum', -1.5, 8.8, 0, .8); for (const [x, z] of [[1.55, 16], [-1.55, 23.5], [1.55, 30.5], [-1.5, 13.2]]) chau(scene, x, z, '#4a8a3a', .9);
  ghe(scene, 1.5, 21.6, '#c8201a', .3); ghe(scene, 1.45, 22.2, '#2f6eae', -.2);
  // đồng hồ điện + bó dây điện chằng chịt dọc tường
  for (const z of [4, 11, 18, 25, 32]) { box(.12, .18, .08, '#d8d8d0', -1.86, 2.1, z); box(.12, .18, .08, '#d8d8d0', 1.86, 2.3, z + 3.5); }
  for (const [y, c] of [[2.9, '#1a1a1a'], [3.05, '#2a2a2a'], [3.2, '#1a1a1a']]) box(.02, .02, 34, c, -1.7 + y * .1, y, 16);
  // sân bóng: lưới khung thành, bóng, bao tải làm cột góc
  { const b = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), M('#f2ede0', .5)); b.position.set(2.2, .11, 36.6); scene.add(b); }
  for (const [x, z] of [[-6.4, 33.6], [6.4, 33.6]]) box(.3, .4, .3, '#c8b890', x, .2, z);
  // chợ: rổ rau, thúng, xe đẩy ở khoảng trống giữa hai dãy
  for (const [x, z] of [[19.2, 3.3], [23.6, 3.6], [16, 3.5]]) { tru(.25, .14, '#b89858', x, .07, z); const r = new THREE.Mesh(new THREE.SphereGeometry(.2, 6, 4), M(['#5a9a3a', '#e86a2a', '#d8c040'][Math.round(x) % 3])); r.scale.y = .5; r.position.set(x, .16, z); scene.add(r); }
  P('xeday', 21, 6.6, Math.PI / 2, .85);
  return songDong(scene, {
    chim: [[0, 16, 9, 9, 5], [21, 3, 6, 8, 4]],
    bocau: [[21, 5.6, 5], [4.2, 35, 3], [-6, -2.9, 3]],
    meo: [[-1.5, 8.8, 90, .62, '#e8a060'], [1.55, 30.5, 270, .62, '#3a3a3a']],
    cho: [[-1.35, 31.6, 90, '#c8904a'], [28.6, 10.4, 270, '#8a6a4a']],
    phoi: [[-2.1, 14.4, 2.1, 14.4, 2.6], [-2.1, 27.5, 2.1, 27.5, 2.6], [13.4, 10.9, 16.2, 10.9, 1.9]],
    la: [],
  });
}

// —— Làng Bến Đò ——
export function themLang(scene, o = {}) {
  const { P, box, tru } = dat(scene);
  // củi chất cạnh bếp sau nhà, chum nước, rổ rá phơi trên rào
  for (const [x, z] of [[-38.2, -8.4], [-27.8, -8.2], [-18.6, -8.2], [.4, -8.2]]) { for (let i = 0; i < 6; i++) { const c = tru(.05, .9, '#8a6a3a', x + (i % 3) * .11, .06 + Math.floor(i / 3) * .1, z); c.rotation.z = Math.PI / 2; } P('chum', x + .8, z + .2, 0, .7); }
  for (const x of [-36, -26.4, -17]) for (let i = 0; i < 3; i++) { const r = tru(.22, .06, '#c8a868', x + i * .5, 1.1, -6.5); r.rotation.x = Math.PI / 2; }
  // bờ ruộng: bù nhìn, nón lá và ấm nước để ở bờ cho người gặt, đống rơm nhỏ
  P('rom', -9.6, 27.8, 0, .7); P('rom', 4.6, 31, .5, .6); box(.5, .3, .3, '#5a7a9a', -1.2, .15, 22.6); tru(.18, .03, '#d8c088', -1.5, .32, 22.6);
  return songDong(scene, {
    chim: [[-10, 26, 12, 8, 6], [30, 12, 8, 6, 4], [-34, 4, 5, 9, 3]],
    khoi: [[-40, 3.8, -11.5], [-20.5, 3.8, -11.5], [-1.5, 3.8, -11.5]],
    phoi: [[-35.8, -6.4, -33.4, -6.4, 1.7], [-1, -6.2, 1.8, -6.2, 1.7]],
    buom: [[-33, 4.6, 3], [5, -3.6, 2], [9, 3, 2], [-13, 6.8, 2]],
    la: [[-32.8, 3.6, 5.5], [-31.8, 4.6, 5]],
    cho: [[-26.2, -5.4, 30, '#3a2a1a']],
    meo: [[-6, -4.4, 160, .45, '#e8e0d0']],
    xe: [{ duong: [[-44, -.9], [27, -.9]], loai: 'cub', toc: 5, mau: '#5a7a4a', nghi: 9 }, { duong: [[27, .9], [-44, .9]], loai: 'xedapdien', toc: 3, mau: '#c8641a', mu: '#c8141d', nghi: 14, lech: .5 }],
  });
}

// mạ trên ruộng nước: hàng khóm lúa non (InstancedMesh) trong hình chữ nhật x0…x1, z0…z1 ở độ cao y, chừa ô trống `bo` [[x0,z0,x1,z1]…]
function ma(scene, x0, z0, x1, z1, y, bo = [], buoc = .42, mau = '#6aa83a') {
  const g = new THREE.ConeGeometry(.05, .24, 4); g.translate(0, .12, 0); const ds = [];
  for (let x = x0; x <= x1; x += buoc) for (let z = z0; z <= z1; z += buoc * .8) if (!bo.some(([a, b, c, d]) => x > a && x < c && z > b && z < d)) ds.push([x + Math.sin(z * 7) * .06, z + Math.cos(x * 5) * .05]);
  const im = new THREE.InstancedMesh(g, M(mau), ds.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3();
  ds.forEach(([x, z], i) => { e.set(Math.sin(x * 3 + z) * .15, x * z, Math.cos(x + z * 2) * .15); q.setFromEuler(e); const s = .8 + ((x * 13 + z * 7) % 1 + 1) % 1 * .5; sc.set(s, s, s); m.compose(new THREE.Vector3(x, y, z), q, sc); im.setMatrixAt(i, m); });
  scene.add(im); return im;
}

// —— Bản Mây ——
export function themBanMay(scene, o = {}) {
  const { P, box, tru } = dat(scene);
  // mạ trên ruộng nước hàng đầu (z 4…8.8) và các bậc chẵn (z 12.5 + b·4.6, cao .5 + b·1.15) – chừa lối xuống ruộng và chỗ Mai đứng
  ma(scene, -40, 4.3, 28, 8.6, .03, [[-17.4, 3, -14.6, 9.9], [-20, 7.6, -16.6, 9.9]]);
  for (const b of [0, 2, 4]) ma(scene, -40, 12.5 + b * 4.6 - 1.8, 28, 12.5 + b * 4.6 + 1.8, .5 + b * 1.15 + .02, [], .6, b ? '#7ab84a' : '#6aa83a');
  // lối đất xuống ruộng (vùng đi x −17…−15) – trước đây Phong đi trên mặt nước
  box(2.1, .1, 7.4, '#7a6a48', -16, .05, 5.8); for (let z = 2.4; z < 9.4; z += .9) box(2.1, .02, .12, '#6a5a3a', -16, .11, z);
  // trâu dưới ruộng, nón và gùi để trên bờ
  P('trau', 19.6, 6.8, 2.6, .95); P('trau', -33, 6.2, .8, .9);
  for (const [x, c] of [[-22, '#d8c088'], [-11.6, '#d8c088']]) { const n = new THREE.Mesh(new THREE.ConeGeometry(.24, .14, 10), M(c)); n.position.set(x, .13, 9.3); scene.add(n); tru(.16, .32, '#9a7a4a', x + .5, .22, 9.35); }
  // dưới sàn nhà: khung dệt thổ cẩm, củi xếp, cối giã gạo
  for (const [x, z] of [[-11, -11.2], [5, -11.2]]) { box(.9, .7, .05, '#6a4a2a', x, .45, z); box(.8, .4, .02, ['#c8141d', '#2f6eae'][x > 0 ? 1 : 0], x, .5, z + .03); for (let i = 0; i < 5; i++) { const c = tru(.05, 1, '#8a6a3a', x + 1.4 + (i % 3) * .11, .06 + Math.floor(i / 3) * .1, z - .4); c.rotation.z = Math.PI / 2; } }
  tru(.22, .5, '#7a5a3a', -3.8, .25, -10.2);
  return songDong(scene, {
    chim: [[-26, -16, 6, 10, 4], [10, 10, 14, 9, 6], [34, -4, 8, 11, 3]],
    ga: [[-7, -8.2, 4, '#a0522d'], [8.6, -8.4, 3, '#3a2a1a'], [-18, -3.6, 2, '#f2ede0']],
    cho: [[-2.6, -8.4, 200, '#3a2a1a']],
    khoi: [[-11, 5.4, -12], [-3, 5.4, -13.5], [3, 5.4, -20]],
    phoi: [[-8.4, -9.7, -5.4, -9.7, 1.8], [6.6, -9.6, 9.2, -9.6, 1.8]],
    buom: [[-26, -18.6, 3], [30, 2, 2], [-16, 2.6, 2]],
    xe: [{ duong: [[-45, .5], [47, .5]], loai: 'cub', toc: 4.5, mau: '#3a4a6a', mu: '#e8e0d0', nghi: 12 }],
  });
}

// —— Bãi Gió ——
export function themBaiGio(scene, o = {}) {
  const { P, box, tru } = dat(scene);
  // nong phơi cá khô trên giàn tre thấp (dọc đê, z ≈ −.6) + mẹt mực
  for (const x of [-26, -24.4, 18, 19.6, 21.2]) { for (const [dx, dz] of [[-.5, -.4], [.5, -.4], [-.5, .4], [.5, .4]]) box(.05, .5, .05, '#8a6a3a', x + dx, .25, -.6 + dz); tru(.62, .05, '#c8a868', x, .52, -.6);
    for (let i = 0; i < 7; i++) box(.18, .02, .06, '#c8b8a0', x - .3 + (i % 4) * .2, .56, -.8 + Math.floor(i / 4) * .35, (i * .7) % 3); }
  // chậu xốp, sọt cá, can nhựa quanh bến; phao xếp chồng
  for (const [x, z, c] of [[-3, 2.6, '#e8e8e0'], [-2.4, 2.8, '#2f6eae'], [6, 3, '#e8e8e0'], [-19, 1.6, '#c84a1a']]) box(.6, .4, .4, c, x, .2, z, x * .3);
  for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.TorusGeometry(.28, .1, 6, 10), M(i % 2 ? '#e8501a' : '#f2ede0')); f.rotation.x = Math.PI / 2; f.position.set(-28.2, .1 + i * .2, 4.4); scene.add(f); }
  return songDong(scene, {
    chim: [[-10, 24, 12, 7, 6], [20, 22, 9, 8, 4], [-30, 18, 6, 6, 3]],   // hải âu trên biển
    chim2: [],
    bocau: [[-36.4, -8.6, 3, '#e8e8e0']],
    cho: [[-20.6, 2.2, 120, '#c8a070'], [14, -3.4, 300, '#3a2a1a']],
    meo: [[-40.5, -9.4, 90, .62, '#e8a060']],
    khoi: [[-20, 4, -12.5], [-6, 4, -12.5]],
    phoi: [[-37, -12.2, -34, -12.2, 1.6]],
    xe: [{ duong: [[-48, -6.8], [50, -6.8]], loai: 'wave', toc: 6, mau: '#2f6eae', nghi: 8 }, { duong: [[50, -5.2], [-48, -5.2]], loai: 'bagac', toc: 4, mau: '#5a5a50', mu: '#d8c088', nghi: 15, lech: .4 }],
  });
}
