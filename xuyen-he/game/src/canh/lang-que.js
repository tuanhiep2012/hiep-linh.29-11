/* 🌾 Trang trí Làng Bến Đò (dùng chung cho cắt cảnh và bản đồ đi bộ): sân vườn nhà dân, cây cối làng quê, đồng ruộng, bến sông,
   gà / chó / mèo có cử động. Gọi từ dungLang() trong bo-canh.js; trả về tick(dt, t) cho con vật.
   Quy ước toạ độ (xem ben-do.js): đường đất z −1.7…1.7; nhà phía bắc mặt tiền z ≈ −8; ruộng phía nam từ z 2.5; sông từ x 26.
   Vật đặt trong vùng đi được thì phải có chan / chanHop tương ứng trong src/pho/ben-do.js. */
import * as THREE from 'three';
import { buildProp } from '../render/props.js';

export function trangTriLang(scene, { box, M, san, rnd }) {
  const P = (id, x, z, ry = 0, sc = 1, y = 0) => { const b = buildProp(id); b.g.position.set(x, y, z); b.g.rotation.y = ry; b.g.scale.multiplyScalar(sc); scene.add(b.g); return b.g; };
  const cyl = (rt, rb, h, c, x, y, z, seg = 8, cha = scene) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), c.isMaterial ? c : M(c)); m.position.set(x, y, z); cha.add(m); return m; };
  const nuoc = new THREE.MeshStandardMaterial({ color: '#4f7480', roughness: .2, metalness: .1 });

  // ---------- sân vườn nhà dân ----------
  // hàng rào dâm bụt: khối lá xanh thẫm điểm hoa đỏ
  const dambut = (x0, z0, x1, z1) => {
    const l = Math.hypot(x1 - x0, z1 - z0), g = new THREE.Group(); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.rotation.y = Math.atan2(x1 - x0, z1 - z0); scene.add(g);
    box(.5, .72, l, M('#2f5a2a', 1), 0, .36, 0, g); box(.4, .14, l - .1, M('#3a6a32', 1), 0, .78, 0, g);
    for (let i = 0; i < l * 3; i++) box(.07, .07, .07, M(rnd() < .7 ? '#d8282a' : '#f0a0a8'), (rnd() < .5 ? -.26 : .26), .3 + rnd() * .5, -l / 2 + rnd() * l, g);
  };
  const cot = (x, z) => { box(.36, 1.3, .36, M('#c8c0b0'), x, .65, z, scene); box(.44, .12, .44, M('#9a4a2a'), x, 1.36, z, scene); };   // trụ cổng gạch quét vôi
  // nhà ông ngoại Khoa (sân x −41…−29.6): rào dâm bụt phía tây + hai đoạn phía đường, cổng trụ gạch, giếng, dây phơi, chuồng gà
  dambut(-41.5, -7.2, -41.5, -1.75); dambut(-41.5, -1.75, -40.45, -1.75); dambut(-36.35, -1.75, -33.2, -1.75);
  cot(-40.2, -1.75); cot(-36.6, -1.75);
  P('gieng', -40.2, -3.4, 0, .6);
  const dayPhoi = (x0, x1, z) => {
    for (const x of [x0, x1]) box(.07, 1.7, .07, M('#8a6a42'), x, .85, z, scene);
    box(x1 - x0, .015, .015, M('#3a3a3a'), (x0 + x1) / 2, 1.62, z, scene);
    const mau = ['#c8382a', '#2a6aa8', '#f2ede0', '#e8b83a', '#4a8a4a', '#d870a0'];
    for (let x = x0 + .35, i = 0; x < x1 - .3; x += .45 + rnd() * .25, i++) { const h = .4 + rnd() * .3, w = .3 + rnd() * .2; const q = box(w, h, .02, M(mau[i % mau.length]), x, 1.6 - h / 2, z, scene); q.rotation.y = (rnd() - .5) * .3; }
  };
  dayPhoi(-33.2, -30.4, -3.6);   // giữa sân (có chanHop trong ben-do.js)
  P('chuongga', -42.9, -3.1, Math.PI / 2, .9);
  P('chum', -27.9, -7.3, 0, .8, .3); P('chum', -18.9, -7.3, 0, .8, .3); P('chum', -2.6, -7.3, 0, .8, .3);   // kê trên hiên (nền cao 0,3)
  // nhà dân phía đông (bãi cỏ x 17…25 trên đường, không đi vào được): nhà + rào tre + rơm + dây phơi + chuồng gà
  P('nhangoi', 21, -10.6, 0, 1);
  for (const [x0, z0, x1, z1] of [[17.4, -2.6, 19.6, -2.6], [21.4, -2.6, 24.8, -2.6], [24.8, -2.6, 24.8, -8], [17.4, -2.6, 17.4, -8]]) {
    const l = Math.hypot(x1 - x0, z1 - z0), n = Math.round(l / .35);
    for (let i = 0; i <= n; i++) box(.06, .9 + (i % 3) * .05, .06, M('#a88a4a'), x0 + (x1 - x0) * i / n, .45, z0 + (z1 - z0) * i / n, scene);
    for (const y of [.35, .7]) box(x1 === x0 ? .04 : l, .04, z1 === z0 ? .04 : l, M('#8a6a3a'), (x0 + x1) / 2, y, (z0 + z1) / 2, scene);
  }
  san(7.2, 5.2, '#a8946e', 21.1, -5.3, .028);   // sân đất
  P('rom', 23.6, -6.4, 0, .8); dayPhoi(18.2, 20.6, -7.4); P('chuongga', 24, -3.8, Math.PI / 2, .8); P('chum', 18.2, -3.6, 0, .8);
  P('khoibep', 22.6, -11.4, 0, 1, 3.4); P('khoibep', -35.6, -11, 0, 1, 3.4);   // khói bếp chiều

  // thóc phơi góc sân đình (cô Nhài cào thóc – người ở ben-do.js) + cào gỗ, bao tải
  san(2.8, 1.9, '#d8b040', -16.2, -4.6, .036); for (let i = 0; i < 9; i++) box(2.6, .012, .05, M('#c8a030'), -16.2, .043, -5.4 + i * .2, scene);
  { const c = box(.04, .04, 1.4, M('#8a6a42'), -14.7, .62, -4.55, scene); c.rotation.set(-.7, 1.2, 0); box(.5, .08, .04, M('#8a6a42'), -14.2, .06, -4.3, scene).rotation.y = 1.2; }
  box(.5, .4, .35, M('#c8b080'), -17.3, .2, -5.3, scene);
  // ---------- cây cối làng quê ----------
  for (const [x, z, r] of [[-42.8, -11.6, .1], [-26.6, -11.2, -.1], [-23.2, -12, .15], [-5.6, -11.8, -.08], [15.8, -10.6, .1], [24.6, -11.2, -.12], [19.2, -8.6, .05]]) P('caycau', x, z, r);
  for (const [x, z, r] of [[-25, -9.2, 0], [-6.4, -9.6, 1], [-4.9, -8.6, 2], [16.4, -8, .5], [24.2, -8.6, 1.2], [-43.1, -6.2, .3], [-26.9, -8.9, 2.2]]) P('chuoi', x, z, r);
  P('caytron', 16.3, -6, 0, 1.25);   // cây đa / bàng già đầu xóm phía bến
  P('caytron', 2.8, -11.6, .5, 1.6); P('caytron', -45.5, 5.5, 0, 1.2); P('cayTre', -45, -3.5, .4, .9); P('cayTre', 26.5, -12, 0, 1);
  for (const [x, z] of [[-43.6, -8], [14.8, -12.4], [25.6, -6.4], [1.4, -7.4]]) P('buicay', x, z, rnd() * 6);
  // cỏ dại + hoa dại dày dọc mép đường phía ruộng (z ≈ 2) và các mép trống phía bắc – gộp thành InstancedMesh
  const coPos = [], hoaPos = [];
  const bo = (x0, x1, z0, z1, n) => { for (let i = 0; i < n; i++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0); coPos.push([x, z]); if (rnd() < .35) hoaPos.push([x + (rnd() - .5) * .4, z + (rnd() - .5) * .3]); } };
  for (const [a, b] of [[-42, -36.4], [-29.2, -21.8], [-19.8, -7.4], [-5.4, 9.6], [12.8, 25.2]]) bo(a, b, 1.85, 2.4, (b - a) * 6);
  bo(-2.3, 1.5, -2.5, -1.85, 20); bo(14.5, 17.2, -2.4, -1.85, 16); bo(19.7, 21.3, -2.4, -1.85, 8);
  { const gc = new THREE.ConeGeometry(.07, .38, 4); gc.translate(0, .19, 0); const co = new THREE.InstancedMesh(gc, M('#6a8a3a', 1), coPos.length * 3), o = new THREE.Object3D(); let k = 0;
    for (const [x, z] of coPos) for (let j = 0; j < 3; j++) { o.position.set(x + (rnd() - .5) * .16, 0, z + (rnd() - .5) * .16); o.rotation.set((rnd() - .5) * .6, rnd() * 6, (rnd() - .5) * .6); o.scale.setScalar(.6 + rnd() * .7); o.updateMatrix(); co.setMatrixAt(k++, o.matrix); }
    scene.add(co);
    const hc = new THREE.IcosahedronGeometry(.05, 0), hoa = new THREE.InstancedMesh(hc, new THREE.MeshStandardMaterial({ roughness: 1 }), hoaPos.length), mau = ['#f2ede0', '#e8c83a', '#c870d0', '#e87a3a'].map((c) => new THREE.Color(c));
    hoaPos.forEach(([x, z], i) => { o.position.set(x, .28 + rnd() * .12, z); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); hoa.setMatrixAt(i, o.matrix); hoa.setColorAt(i, mau[i % 4]); }); scene.add(hoa); }

  // bãi bồi: hàng phi lao chắn gió phía nam, cỏ lún phún trên cát, vài khúc củi trôi dạt sát mép nước
  for (let x = 11.5; x < 26; x += 2.2 + rnd()) P('philao', x, 35.6 + rnd() * 1.4, rnd() * 6, .9 + rnd() * .3);
  { const ps = []; for (let i = 0; i < 70; i++) ps.push([11.5 + rnd() * 14, 9.5 + rnd() * 24]); const gc = new THREE.ConeGeometry(.06, .3, 4); gc.translate(0, .15, 0);
    const co = new THREE.InstancedMesh(gc, M('#8a9a4a', 1), ps.length * 4), o = new THREE.Object3D(); let k = 0;
    for (const [x, z] of ps) for (let j = 0; j < 4; j++) { o.position.set(x + (rnd() - .5) * .3, 0, z + (rnd() - .5) * .3); o.rotation.set((rnd() - .5) * .7, rnd() * 6, (rnd() - .5) * .7); o.scale.setScalar(.6 + rnd() * .6); o.updateMatrix(); co.setMatrixAt(k++, o.matrix); }
    scene.add(co); }
  for (const [x, z, r] of [[25.6, 12.5, .4], [25.4, 21, -.3], [25.7, 29.5, .1]]) { const c = cyl(.12, .16, 1.6, '#8a7a62', x, .12, z, 7); c.rotation.set(Math.PI / 2, 0, r); }

  // ---------- đồng ruộng ----------
  // mương nước dọc đường (z 2.75) – ngắt ở bãi cỏ gốc gạo; tấm ván bắc qua ở hai lối xuống ruộng
  for (const [a, b] of [[-42, -36.4], [-29.2, 9.6]]) { san(b - a, .7, '#6a5a3a', (a + b) / 2, 2.75, .043); san(b - a, .5, nuoc, (a + b) / 2, 2.75, .047); }
  for (const x of [-20.8, -6.4]) { box(1.7, .06, .9, M('#8a6a42'), x, .08, 2.75, scene); for (const s of [-.6, .6]) box(.12, .04, .9, M('#6a4a2a'), x + s, .12, 2.75, scene); }
  // bù nhìn: cọc chữ thập, áo cũ, nón lá, dải nilon
  const bunhin = (x, z, r) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g);
    box(.06, 1.7, .06, M('#8a6a42'), 0, .85, 0, g); box(1.1, .05, .05, M('#8a6a42'), 0, 1.3, 0, g); box(.5, .55, .2, M(['#4a6a8a', '#8a4a3a', '#6a7a4a'][Math.floor(rnd() * 3)]), 0, 1.15, 0, g);
    box(.22, .22, .2, M('#d8c8a0'), 0, 1.6, 0, g); const non = new THREE.Mesh(new THREE.ConeGeometry(.32, .18, 12), M('#e0c890')); non.position.y = 1.78; g.add(non);
    for (const s of [-1, 1]) { const d = box(.04, .4, .01, M('#e8e0d0'), s * .55, 1.1, 0, g); d.rotation.z = s * .2; } };
  bunhin(-1.8, 12.6, .3); bunhin(-34.5, 16.8, -.4); bunhin(4.6, 27, .1); bunhin(-17, 30, .6);
  // lều canh ruộng trên cọc
  { const g = new THREE.Group(); g.position.set(-38.4, 0, 25); scene.add(g);
    for (const [x, z] of [[-.9, -.8], [.9, -.8], [-.9, .8], [.9, .8]]) box(.1, 1.3, .1, M('#7a5a3a'), x, .65, z, g);
    box(2, .08, 1.8, M('#a88a5a'), 0, 1.25, 0, g); for (const s of [-1, 1]) { const m = box(2.2, .06, 1.25, M('#c8b070', 1), 0, 1.75, s * .48, g); m.rotation.x = s * .75; }
    box(.08, 1.3, .08, M('#7a5a3a'), 1.2, .45, .9, g).rotation.z = .5; }
  // máy tuốt lúa + bó lúa cạnh ruộng gặt
  { const g = new THREE.Group(); g.position.set(-10.4, 0, 6.6); g.rotation.y = .3; scene.add(g);
    box(1.4, .7, .9, M('#2a6aa8', .6), 0, .55, 0, g); const tr = cyl(.32, .32, 1.3, '#5a5a5e', 0, .95, 0, 12, g); tr.rotation.z = Math.PI / 2;
    box(.6, .35, .5, M('#c8382a', .6), .55, 1.25, 0, g); for (const [x, z] of [[-.55, -.4], [.55, -.4], [-.55, .4], [.55, .4]]) box(.07, .25, .07, M('#3a3a3a'), x, .12, z, g);
    const ong = cyl(.08, .08, .9, '#8a8a8a', -.9, .7, 0, 6, g); ong.rotation.z = 1.1; }
  for (const [x, z] of [[-11.2, 8], [-9.6, 8.4], [-10.6, 9.1], [-9.2, 5.6]]) { const b = new THREE.Mesh(new THREE.ConeGeometry(.28, .7, 7), M('#d8b860', 1)); b.position.set(x, .35, z); b.rotation.z = (rnd() - .5) * .3; scene.add(b); box(.5, .05, .05, M('#8a6a3a'), x, .32, z, scene); }
  // cọc tre cắm bờ, trâu gặm cỏ ngoài đồng
  for (let i = 0; i < 10; i++) box(.05, .8, .05, M('#a88a4a'), -40 + (i * 9.3) % 50, .4, 6 + ((i * 7) % 5) * 9 + .2, scene);
  P('trau', 2.6, 8.6, 2.2, 1); P('trau', -30.4, 30.5, .6, 1); P('trau', 19.4, -5.6, 1.4, .95);
  // ao cá đầu làng (tây nam): mặt nước, bờ đất, cầu ao bằng ván, bèo
  san(6.6, 5.6, '#6a5a3a', -39.2, 10.4, .044); san(6, 5, nuoc, -39.2, 10.4, .048);
  box(.7, .08, 1.8, M('#8a6a42'), -36.8, .14, 8.4, scene); for (const z of [7.7, 9.1]) box(.08, .3, .08, M('#6a4a2a'), -36.6, .05, z, scene);

  // ---------- bến sông ----------
  // bến giặt: phiến đá phẳng sát nước, ghế nhựa thấp, chậu nhôm, quần áo
  box(1.4, .1, 1.3, M('#8a8a84', .9), 26.2, .05, -2.9, scene);
  box(.3, .28, .3, M('#2a6aa8', .5), 25.95, .14, -2.9, scene);
  cyl(.3, .24, .16, '#b8bcc0', 26.55, .18, -3.25, 14); for (let i = 0; i < 4; i++) box(.28, .06, .22, M(['#c8382a', '#f2ede0', '#2a6aa8', '#e8b83a'][i]), 26.5 + (i % 2) * .08, .28 + i * .04, -3.25, scene);
  cyl(.18, .15, .2, '#e8e0d0', 26.6, .2, -2.5, 10);   // chậu nhựa
  // thuyền buộc cọc
  for (const [x, z, r, cx] of [[30.6, -7.2, Math.PI / 2, 27.4], [29.8, 7.6, Math.PI / 2 + .25, 27.3]]) {
    P('thuyen', x, z, r, .9).position.y = -.3; cyl(.06, .07, 2, '#a88a4a', cx, .6, z + .3);
    const l = x - 1.6 - cx, d = box(l, .02, .02, M('#c8b890'), cx + l / 2, .5, z + .3, scene); d.rotation.z = -.15;
  }
  P('thuyenthung', 25.9, -5.4, 0, 1); P('luoi', 25.6, -9.4, 1.5, 1);   // ngoài rào nhà dân, sát mép sông
  // cần câu của ông câu cá ở đầu cầu bến + xô
  { const c = box(2.6, .02, .02, M('#3a2a1a'), 30.4, 1.05, .55, scene); c.rotation.z = .35; box(.01, 1.5, .01, M('#e8e8e8'), 31.6, .35, .55, scene); cyl(.12, .1, .22, '#4a8a4a', 28.9, .36, .1, 10); }
  // bèo tây trôi ven bờ
  { const g = new THREE.CircleGeometry(.22, 6); g.rotateX(-Math.PI / 2); const n = 90, b = new THREE.InstancedMesh(g, M('#4a7a3a', 1), n), o = new THREE.Object3D(); let k = 0;
    while (k < n) { const x = 26.4 + rnd() * 5, z = -40 + rnd() * 80; if (Math.abs(z) < 2.5 || Math.abs(z + 7.2) < 1.6 || Math.abs(z - 7.6) < 1.6) continue; o.position.set(x, .01, z); o.rotation.y = rnd() * 6; o.scale.setScalar(.6 + rnd()); o.updateMatrix(); b.setMatrixAt(k++, o.matrix); }
    scene.add(b); }
  // cỏ lau ven bờ (bông trắng ngà) – chừa bến đò và bến giặt
  { const lp = []; for (let z = -40; z < 40; z += .35) { if (Math.abs(z) < 1.6 || (z > -3.8 && z < -1.9) || (z > -10.8 && z < -4.4)) continue; for (let j = 0; j < 2; j++) lp.push([25.55 + rnd() * .7, z + (rnd() - .5) * .3]); }
    const th = new THREE.CylinderGeometry(.012, .02, 1.3, 3); th.translate(0, .65, 0); const bg = new THREE.ConeGeometry(.06, .3, 4); bg.translate(0, 1.4, 0);
    const a = new THREE.InstancedMesh(th, M('#8a9a5a', 1), lp.length), b = new THREE.InstancedMesh(bg, M('#e8e0c8', 1), lp.length), o = new THREE.Object3D();
    lp.forEach(([x, z], i) => { o.position.set(x, 0, z); o.rotation.set((rnd() - .5) * .3, rnd() * 6, (rnd() - .5) * .3); o.scale.setScalar(.7 + rnd() * .6); o.updateMatrix(); a.setMatrixAt(i, o.matrix); b.setMatrixAt(i, o.matrix); });
    scene.add(a, b); }

  // ---------- con vật: gà bới sân, chó nằm / đi lững thững, mèo nằm hiên ----------
  // —— bãi bồi: chỗ diễn cảnh trước trận (truoc-*.js dùng thẳng bản đồ làng) ——
  // chuồng tạm công ty nhốt trâu nhà Hùng (21.4…23.8, 31.6…34): cọc tre + nan ngang, trâu buộc dây thép; bàn bài (thùng gỗ) của bọn canh
  { const ch = M('#8a7a4a'); for (const [x, z] of [[21.4, 31.6], [23.8, 31.6], [21.4, 34], [23.8, 34], [22.6, 34], [21.4, 32.8], [23.8, 32.8]]) cyl(.06, .07, 1.5, ch, x, .75, z);
    for (const y of [.5, 1.05]) { box(2.4, .06, .06, ch, 22.6, y, 34, scene); box(.06, .06, 2.4, ch, 21.4, y, 32.8, scene); box(.06, .06, 2.4, ch, 23.8, y, 32.8, scene); box(.9, .06, .06, ch, 23.35, y, 31.6, scene); }
    P('trau', 22.7, 33, 1.2, .95); box(.02, .02, .9, M('#8a8a90'), 22.2, .9, 32.4, scene);
    box(.7, .5, .5, M('#9a7a4a'), 19.8, .25, 30.8, scene); for (let i = 0; i < 6; i++) box(.06, .005, .09, M(i % 2 ? '#f2ede0' : '#c8141d'), 19.6 + i * .08, .505, 30.75 + (i % 3) * .05, scene);   // bàn bài
    box(.4, .32, .4, M('#7a5a3a'), 19, .16, 31.3, scene); box(.4, .32, .4, M('#7a5a3a'), 20.6, .16, 31.3, scene); }
  // nhà anh Lợi đầu bãi (mái rạ thấp, cửa quay ra lối đất)
  { const g = new THREE.Group(); g.position.set(7.6, 0, 7.4); scene.add(g); box(2.8, 1.8, 2.4, M('#c8b890'), 0, .9, 0, g); const m = box(3.3, .14, 2.9, M('#b89a58'), 0, 2.05, 0, g); m.rotation.z = .08;
    box(.8, 1.4, .05, M('#5a3a22'), 1.41, .7, .2, g).rotation.y = Math.PI / 2; box(.6, .5, .05, M('#8ab0c8'), 1.41, 1.15, -.7, g).rotation.y = Math.PI / 2; P('baoche', 9.3, 8.6, .4, .9); }
  // con đò úp trên bãi (Khải ngồi xem học chiêu Đò Ngang)
  { const d = P('thuyen', 11.6, 13.6, Math.PI / 2, .85); d.rotation.z = Math.PI; d.position.y = .42; }
  // lều công ty: máy phát điện, đèn pin treo, bao xi măng chất đống
  box(.9, .6, .6, M('#c8a028'), 20.6, .3, 18.2, scene); box(.3, .3, .3, M('#2a2a2e'), 20.2, .75, 18.2, scene); cyl(.03, .03, 1.6, '#2a2a2e', 20.9, .8, 17.8);
  for (const [x, z, n] of [[23.8, 18.6, 9], [16.2, 23, 6]]) for (let i = 0; i < n; i++) box(.6, .16, .4, M(i % 2 ? '#d8d0c0' : '#c8c0b0'), x + (i % 3) * .62 - .62, .08 + Math.floor(i / 3) * .16, z, scene);
  { const den = new THREE.PointLight('#fff0c0', 1.4, 7, 1.6); den.position.set(19.8, 2.2, 21); scene.add(den); box(.12, .2, .12, new THREE.MeshBasicMaterial({ color: '#fff4d0' }), 19.8, 2.2, 21, scene); cyl(.04, .04, 2.3, '#5a4a3a', 19.8, 1.1, 21.15); }
  const thu = [];
  const ga = (x, z, mau) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const than = new THREE.Mesh(new THREE.SphereGeometry(.12, 7, 6), M(mau)); than.scale.set(.8, .85, 1.15); than.position.y = .2; g.add(than);
    const duoi = new THREE.Mesh(new THREE.ConeGeometry(.07, .16, 5), M(mau === '#f2ede0' ? '#e8e0d0' : '#3a2a1a')); duoi.position.set(0, .3, -.13); duoi.rotation.x = -.8; g.add(duoi);
    const dau = new THREE.Group(); dau.position.set(0, .3, .1); g.add(dau); const d = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 5), M(mau)); d.position.set(0, .03, .04); dau.add(d);
    box(.03, .04, .05, M('#e8a020'), 0, .03, .1, dau); box(.02, .05, .05, M('#c8201a'), 0, .09, .04, dau);
    for (const s of [-.04, .04]) box(.015, .12, .015, M('#e8a020'), s, .06, 0, g);
    thu.push({ g, dau, loai: 'ga', x0: x, z0: z, r: 1.6, t: rnd() * 3, h: rnd() * 6, mo: 0 }); };
  for (const [x, z, c] of [[-38.6, -3.2, '#a0522d'], [-37.8, -2.6, '#f2ede0'], [-38.9, -2.3, '#3a2a1a'], [-37.2, -3.6, '#a0522d'], [21.6, -4.2, '#f2ede0'], [22.4, -4.8, '#a0522d'], [20.8, -5.2, '#c8a060']]) ga(x, z, c);
  const cho = (x, z, h, nam) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = h; scene.add(g); const c = M('#c8904a'), s = M('#8a5a2a'), tr = M('#f2e6d0');
    const sp = (r, m, sx, sy, sz, px, py, pz, cha = g) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), m); o.scale.set(sx, sy, sz); o.position.set(px, py, pz); cha.add(o); return o; };
    const y0 = nam ? .13 : .34; sp(.16, c, 1, .85, 1.9, 0, y0, 0); sp(.1, tr, 1, .7, 1.4, 0, y0 - .07, .1);   // thân + bụng trắng
    const dau = new THREE.Group(); dau.position.set(0, y0 + (nam ? .04 : .12), .3); g.add(dau);
    sp(.12, c, 1, .95, 1.05, 0, 0, 0, dau); sp(.06, tr, 1, .8, 1.5, 0, -.03, .12, dau); sp(.025, M('#1a1410'), 1, 1, 1, 0, -.01, .21, dau);   // đầu, mõm, mũi
    for (const sx of [-.07, .07]) { const t = new THREE.Mesh(new THREE.ConeGeometry(.045, .11, 4), s); t.position.set(sx, .11, -.01); t.rotation.z = -sx * 2; dau.add(t); sp(.016, M('#1a1410'), 1, 1, 1, sx * .8, .03, .1, dau); }
    if (!nam) for (const [sx, sz] of [[-.08, -.2], [.08, -.2], [-.08, .18], [.08, .18]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.035, .03, .28, 6), c); l.position.set(sx, .14, sz); g.add(l); }
    else for (const sx of [-.08, .08]) sp(.04, c, 1, .7, 2.2, sx, .04, .3);   // chân trước duỗi
    const duoi = new THREE.Group(); duoi.position.set(0, y0 + .06, -.28); g.add(duoi); const dd = new THREE.Mesh(new THREE.CylinderGeometry(.025, .015, .26, 5), c); dd.rotation.x = nam ? -1.4 : -.7; dd.position.z = -.1; dd.position.y = nam ? -.04 : .06; duoi.add(dd);
    thu.push({ g, dau, duoi, loai: nam ? 'nam' : 'cho', x0: x, z0: z, r: 3, t: rnd() * 3, h, v: 0 }); };
  cho(-9.6, -2.8, 2.2, true); cho(-1, 0.4, 1.2, false);
  const meo = (x, z, h, y = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = h; scene.add(g); const c = M('#3a3a3a');
    box(.2, .14, .34, c, 0, .08, 0, g); box(.16, .14, .14, c, 0, .12, .2, g); for (const sx of [-.05, .05]) { const t = new THREE.Mesh(new THREE.ConeGeometry(.03, .06, 4), c); t.position.set(sx, .21, .2); g.add(t); }
    const duoi = box(.04, .04, .3, c, .1, .05, -.2, g); duoi.rotation.y = .6; thu.push({ g, duoi, loai: 'meo', t: rnd() * 3 }); };
  meo(-20.2, -7.9, 1.2); meo(-6.2, -3.3, .4, .48);   // nằm hiên nhà · nằm trên chõng quán chè

  return function tick(dt, t) {
    for (const a of thu) {
      a.t -= dt;
      if (a.loai === 'ga') {   // bước vài bước rồi cúi mổ; không ra khỏi vòng r quanh chỗ cũ
        if (a.t < 0) { a.t = .6 + Math.random() * 1.6; if (Math.random() < .55) { a.mo = .5; a.v = 0; } else { a.v = .35 + Math.random() * .3; const ve = Math.hypot(a.g.position.x - a.x0, a.g.position.z - a.z0) > a.r; a.h = ve ? Math.atan2(a.x0 - a.g.position.x, a.z0 - a.g.position.z) : a.h + (Math.random() - .5) * 2.4; } }
        a.mo = Math.max(0, a.mo - dt); a.g.rotation.y = a.h; a.g.position.x += Math.sin(a.h) * (a.v || 0) * dt; a.g.position.z += Math.cos(a.h) * (a.v || 0) * dt;
        a.dau.rotation.x = a.mo > 0 ? Math.sin(a.mo / .5 * Math.PI) * 1.1 : Math.sin(t * 9 + a.x0) * .08 * (a.v ? 1 : 0); a.g.position.y = a.v ? Math.abs(Math.sin(t * 14 + a.z0)) * .02 : 0;
      } else if (a.loai === 'cho') {   // đi lững thững dọc đường rồi đứng ngó
        if (a.t < 0) { a.t = 2 + Math.random() * 3; a.v = Math.random() < .6 ? .6 : 0; const ve = Math.hypot(a.g.position.x - a.x0, a.g.position.z - a.z0) > a.r; a.h = ve ? Math.atan2(a.x0 - a.g.position.x, a.z0 - a.g.position.z) : a.h + (Math.random() - .5) * 2; }
        a.g.rotation.y = a.h; a.g.position.x += Math.sin(a.h) * a.v * dt; a.g.position.z = Math.max(-1.3, Math.min(1.3, a.g.position.z + Math.cos(a.h) * a.v * dt));
        a.duoi.rotation.y = Math.sin(t * 8) * .5; a.dau.rotation.y = a.v ? 0 : Math.sin(t * .7 + a.x0) * .6;
      } else if (a.loai === 'nam') { a.duoi.rotation.y = Math.sin(t * 2.5) * .4; a.dau.rotation.y = Math.sin(t * .4) * .3; }
      else if (a.loai === 'meo') a.duoi.rotation.y = .6 + Math.sin(t * 1.7) * .35;
    }
  };
}
