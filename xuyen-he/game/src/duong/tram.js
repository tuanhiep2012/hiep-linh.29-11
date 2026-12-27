/* 🏮 Trạm dọc đường (mốc loai: 'tram'): mỗi trạm một kiểu riêng, dựng trong khung cục bộ (+z hướng ra đường, x dọc đường), đặt ở lề trái (lat −8).
   kieu: quan_la (quán lá bà cụ đầu cầu – Đường 1) · sua_xe (tiệm chân đèo – Đường 2) · cay_xang (cây xăng ven biển – Đường 3) · com_bui (quán cơm bụi 24 giờ – Đường 4).
   Trả về: ba (Actor chủ quán), ghe [{ p: Vector3, yaw, pose }] chỗ đoàn ngồi khi dừng, cam { p, l } góc máy cận, tick(dt, t), xong() (sau việc vặt: vd. quạt hết kêu).
   Người phụ quanh trạm (xe ôm, nông dân, thợ phụ, bác tài…) khai ở PHU_TRAM, drive.js nạp vào danh sách nhân vật. */
import * as THREE from 'three';

const M = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const box = (w, h, d, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m.isMaterial ? m : M(m)); o.position.set(x, y, z); p.add(o); return o; };
const cyl = (r, h, m, x, y, z, p, r2 = r, n = 10) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, n), m.isMaterial ? m : M(m)); o.position.set(x, y, z); p.add(o); return o; };
const cau = (r, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), m.isMaterial ? m : M(m)); o.position.set(x, y, z); p.add(o); return o; };
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); const pick = (a) => a[Math.floor(rnd() * a.length)];
function soc(c1, c2, n = 8, w = 64, doc = false) {   // vân sọc (mái lá, vách tre, bạt)
  const c = document.createElement('canvas'); c.width = c.height = w; const x = c.getContext('2d');
  for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? c1 : c2; if (doc) x.fillRect(i * w / n, 0, w / n, w); else x.fillRect(0, i * w / n, w, w / n); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function chu(dong, w, h, nen, mau, phat = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = nen; x.fillRect(0, 0, w, h); x.fillStyle = mau; x.textAlign = 'center'; x.textBaseline = 'middle';
  let co = h / dong.length * .6; x.font = `900 ${co}px sans-serif`; const r = Math.max(...dong.map((d) => x.measureText(d).width)); if (r > w * .9) { co *= w * .9 / r; x.font = `900 ${co}px sans-serif`; }
  dong.forEach((d, i) => x.fillText(d, w / 2, h * (i + .5) / dong.length)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return phat ? new THREE.MeshBasicMaterial({ map: t }) : new THREE.MeshStandardMaterial({ map: t, roughness: .8 });
}
const L = (o) => ({ h: 1, w: 1, skin: '#c98f5a', hair: '#2a1c14', hs: 'short', top: '#6f8f5a', topT: 'tee', pants: '#3a3a40', shoes: '#5a5048', acc: [], layer: [], ...o });
export const PHU_TRAM = {
  xeom: { n: 'Chú xe ôm', look: L({ h: 1.02, w: 1.06, skin: '#b07a48', top: '#2f6e9e', topT: 'shirt', acc: ['cap:#2a4a7a', 'watch'] }) },
  nongdan: { n: 'Bác nông dân', look: L({ h: .96, skin: '#a8703f', top: '#8a9a6a', topT: 'shirt', pants: '#2a2a2e', acc: ['nonla', 'towel:#e8e0c8'] }) },
  thophu: { n: 'Thợ phụ', look: L({ h: .98, skin: '#b07a48', hair: '#141218', hs: 'buzz', top: '#3a4a5a', topT: 'tank', acc: ['apron:#4a3a2a'], pants: '#2a3a5a' }) },
  khachxang: { n: 'Khách đổ xăng', look: L({ h: 1, top: '#c8141d', topT: 'shirt', acc: ['cap:#c8141d'] }) },
  bactai: { n: 'Bác tài xe tải', look: L({ h: 1.04, w: 1.18, skin: '#a8703f', hair: '#3a3a3a', top: '#5a6a7a', topT: 'shirt', pants: '#2a2a2e', acc: ['belly', 'towel:#e8e0c8'] }) },
};
const KIEU_TEN = [[/quán nước|bà cụ/i, 'quan_la'], [/sửa xe/i, 'sua_xe'], [/cây xăng/i, 'cay_xang'], [/cơm/i, 'com_bui']];

export function dungTram(m, { scene, place, s, Actor, byId, actors, buildProp }) {
  seed = 11; const g = new THREE.Group(); place(g, s, -8, false).rotation.y -= Math.PI / 2; g.updateMatrixWorld();   // +z cục bộ hướng ra mặt đường
  const kieu = m.kieu || KIEU_TEN.find(([r]) => r.test(m.ten))?.[1] || 'quan_la';
  const dong = [], ghe = [], ve = (x, y, z) => g.localToWorld(new THREE.Vector3(x, y, z));
  const nguoi = (id, x, z, yaw, pose = 'dung') => { const a = new Actor(id, byId[id], scene); const p = ve(x, 0, z); a.root.position.copy(p); a.root.rotation.y = g.rotation.y + yaw; a.pose = pose; actors.push(a); return a; };
  const ngoiXe = (loai, id, x, z, yaw) => { let b; try { b = buildProp(loai); } catch { b = buildProp('wave'); } const xg = b.g; xg.position.set(x, 0, z); xg.rotation.y = yaw; g.add(xg);
    if (id) { const a = new Actor(id, byId[id], scene); xg.add(a.root); a.root.position.set(0, .2, -.26); a.pose = 'lai'; actors.push(a); } return xg; };
  const ngoi = (x, z, yaw, cao = .42) => ghe.push({ x, z, yaw, cao });
  const gheDau = (x, z, mau = '#2f6e9e', h = .4) => { box(.34, .03, .34, mau, x, h, z, g); for (const [a, b] of [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]]) box(.04, h, .04, mau, x + a, h / 2, z + b, g); };   // h: cao mặt ghế
  const choVang = (x, z, yaw) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = yaw; g.add(c); const lm = M('#c8902a');
    box(.55, .2, .24, lm, 0, .26, 0, c); box(.2, .2, .2, lm, .34, .36, 0, c); box(.1, .08, .1, lm, .48, .32, 0, c); for (const [a, b] of [[-.2, -.08], [-.2, .08], [.2, -.08], [.2, .08]]) box(.06, .18, .06, lm, a, .08, b, c); for (const zz of [-.07, .07]) box(.04, .08, .03, M('#8a5a1a'), .32, .49, zz, c);
    const d = new THREE.Group(); d.position.set(-.28, .32, 0); c.add(d); box(.24, .05, .05, lm, -.12, 0, 0, d); dong.push((dt, t) => { d.rotation.y = Math.sin(t * 6) * .7; d.rotation.z = .4; }); };
  const khoi = (x, y, z, n = 5, mau = '#ffffff') => { const ks = []; for (let k = 0; k < n; k++) { const o = new THREE.Mesh(new THREE.SphereGeometry(.08, 6, 4), new THREE.MeshBasicMaterial({ color: mau, transparent: true, opacity: .25, depthWrite: false })); g.add(o); ks.push(o); }
    dong.push((dt, t) => ks.forEach((o, k) => { const p = (t * .32 + k / n) % 1; o.position.set(x + Math.sin(t + k) * .05 * p, y + p * 1.3, z + p * .15); o.scale.setScalar(.6 + p * 2.4); o.material.opacity = .3 * (1 - p); })); };
  const cay = (x, z, h = 3.2, r = 1.7, mau = '#4a7a34') => { cyl(.3, h, '#5a4030', x, h / 2, z, g, .4, 8); for (let k = 0; k < 5; k++) { const l = cau(r * (1 - k * .12), pick([mau, '#5a8a3a', '#3e6e2a']), x + (rnd() - .5) * 1.2, h + k * .45 - .2, z + (rnd() - .5) * 1.2, g); l.scale.y = .45; } };
  const xeDap = (x, z, yaw, mau = '#2f6e9e') => { const xd = new THREE.Group(); xd.position.set(x, 0, z); xd.rotation.y = yaw; g.add(xd);
    for (const xx of [-.45, .45]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.3, .025, 5, 16), M('#1a1a1e')); w.position.set(xx, .32, 0); xd.add(w); }
    box(.9, .035, .035, mau, 0, .5, 0, xd); box(.5, .035, .035, mau, -.18, .45, 0, xd).rotation.z = 1.1; box(.5, .035, .035, mau, .22, .48, 0, xd).rotation.z = -1.1; box(.2, .04, .08, '#1a1a1e', -.25, .72, 0, xd); box(.04, .04, .4, '#8a8a90', .4, .78, 0, xd); };
  const bien = (dong1, w, h, x, y, z, nen, mau, phat) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), chu(dong1, Math.round(w * 110), Math.round(h * 110), nen, mau, phat)); o.position.set(x, y, z); g.add(o); return o; };
  let baXZ = [-1.5, 2.4, Math.PI], quat = null, cam = [[2.4, 2.4, 6.4], [.2, .9, .6]];

  if (kieu === 'quan_la') {   // quán lá ven đê dưới gốc bàng: phản gỗ, ấm vối, ngô luộc bốc khói, quạt cây kêu cạch cạch, chó vàng, xe ôm chờ khách
    cay(-5.6, -.6, 3.4, 1.9);
    const tre = '#b8a060'; for (const [x, z, h] of [[-2.6, -1.6, 2.5], [2.6, -1.6, 2.5], [-2.6, 2.4, 2], [2.6, 2.4, 2]]) cyl(.07, h, tre, x, h / 2, z, g);
    const mai = box(6, .14, 4.7, new THREE.MeshStandardMaterial({ map: soc('#b89a58', '#a8884a', 12), roughness: 1 }), 0, 2.28, .4, g); mai.rotation.x = -.12;
    box(6.1, .22, .1, '#8a7038', 0, 1.98, 2.78, g);   // tua mái lá
    box(5.2, 2.3, .06, new THREE.MeshStandardMaterial({ map: soc('#c8b078', '#a89058', 10, 64, true), roughness: 1 }), 0, 1.15, -1.62, g);   // vách tre
    box(.06, 1.2, 3.6, new THREE.MeshStandardMaterial({ map: soc('#c8b078', '#a89058', 10, 64, true), roughness: 1 }), -2.62, .6, .4, g);
    box(2.3, .1, 1.3, '#7a5232', -1.1, .45, -.6, g); for (const [a, b] of [[-2.1, -1.1], [-.1, -1.1], [-2.1, -.1], [-.1, -.1]]) box(.08, .45, .08, '#4a3020', a, .22, b, g);   // phản gỗ
    box(2.2, .03, 1.2, new THREE.MeshStandardMaterial({ map: soc('#d8c088', '#c8a868', 14) }), -1.1, .51, -.6, g);   // chiếu
    cyl(.15, .22, '#6a3a1a', -.6, .64, -.8, g, .17); box(.18, .03, .03, '#6a3a1a', -.42, .68, -.8, g).rotation.z = .5; cyl(.04, .04, '#6a3a1a', -.6, .77, -.8, g);   // ấm vối
    for (let k = 0; k < 4; k++) cyl(.04, .06, '#f2ede0', -1 + k * .14, .56, -.45, g, .03);
    cyl(.24, .14, '#c8a058', -1.7, .6, -.7, g, .2); for (let k = 0; k < 5; k++) { const b = cyl(.04, .2, '#f0c840', -1.8 + (k % 3) * .09, .72, -.75 + Math.floor(k / 3) * .1, g); b.rotation.z = 1.3; }   // rổ ngô luộc
    box(1.1, .06, .6, '#8a6a4a', 1.3, .36, 1.3, g); for (const [a, b] of [[.8, 1.05], [1.8, 1.05], [.8, 1.55], [1.8, 1.55]]) box(.05, .36, .05, '#5a4030', a, .18, b, g);   // bàn thấp
    for (const [x, z, c] of [[.5, 1.3, '#2f6e9e'], [2.1, 1.3, '#c8141d'], [1.3, .7, '#2f6e9e'], [1.3, 1.95, '#c8141d']]) gheDau(x, z, c);
    for (let k = 0; k < 3; k++) cyl(.035, .08, '#c8a86a', 1.1 + k * .2, .43, 1.3, g, .03);   // chén nước vối trên bàn
    cyl(.22, .4, '#3a3a40', -2, .2, .9, g, .18); cyl(.2, .26, '#9a9aa0', -2, .53, .9, g); khoi(-2, .7, .9, 6);   // bếp than + nồi ngô
    const chum = cau(.4, '#7a4a2a', 2.2, .4, -1, g); chum.scale.y = 1.1; cyl(.22, .06, '#5a3a1a', 2.2, .82, -1, g);   // chum nước
    box(.9, .55, .4, new THREE.MeshStandardMaterial({ color: '#cfe4ee', transparent: true, opacity: .45, roughness: .1 }), .6, .85, -1.3, g); box(.92, .5, .42, '#7a5232', .6, .28, -1.3, g);   // tủ kính
    for (let k = 0; k < 8; k++) box(.12, .1, .08, pick(['#c8141d', '#ffcf3a', '#2f6e9e', '#6f8f5a', '#f08a1a']), .28 + (k % 4) * .2, .66 + Math.floor(k / 4) * .16, -1.3, g);
    for (let k = 0; k < 3; k++) cyl(.07, .2, pick(['#c8382a', '#e8c03a', '#5a9a3a']), .35 + k * .25, 1.23, -1.3, g);   // lọ kẹo
    const nai = new THREE.Group(); nai.position.set(.2, 1.9, 2); g.add(nai); cyl(.01, .3, '#5a5048', 0, .15, 0, nai); for (let k = 0; k < 7; k++) { const q = cyl(.04, .22, '#e8d040', Math.cos(k) * .08, -.1 - (k % 3) * .06, Math.sin(k) * .08, nai); q.rotation.z = .3; }
    dong.push((dt, t) => { nai.rotation.z = Math.sin(t * 1.1) * .06; });
    const non = new THREE.Mesh(new THREE.ConeGeometry(.28, .2, 12), M('#e8d8a0')); non.position.set(2.65, 1.5, 2.3); non.rotation.x = 1.3; g.add(non);
    // quạt cây kêu cạch cạch: cánh quay giật, đầu rung – xong việc vặt thì chạy êm
    { const q = new THREE.Group(); q.position.set(-.1, 0, -.2); g.add(q); cyl(.18, .04, '#e8e4d8', 0, .02, 0, q); cyl(.025, 1, '#e8e4d8', 0, .52, 0, q);
      const dau = new THREE.Group(); dau.position.y = 1.06; q.add(dau); cyl(.07, .14, '#e8e4d8', 0, 0, -.04, dau).rotation.x = Math.PI / 2;
      const canh = new THREE.Group(); canh.position.z = .06; dau.add(canh); for (let k = 0; k < 3; k++) { const pv = new THREE.Group(); pv.rotation.z = k * 2.094; canh.add(pv); box(.06, .2, .01, '#6ab0d8', 0, .1, 0, pv); }
      const luoi = new THREE.Mesh(new THREE.TorusGeometry(.23, .008, 4, 20), M('#e8e4d8')); luoi.position.z = .07; dau.add(luoi); dau.rotation.y = 1.2;
      quat = { hong: true }; dong.push((dt, t) => { canh.rotation.z += dt * (quat.hong ? (Math.sin(t * 9) > 0 ? 4 : 22) : 18); dau.rotation.x = quat.hong ? Math.sin(t * 40) * .03 : 0; dau.rotation.y = 1.2 + (quat.hong ? 0 : Math.sin(t * .5) * .5); }); }
    bien([m.bien || 'NƯỚC VỐI · NGÔ LUỘC'], 2.6, .45, .8, 1.78, 2.86, '#e8dcb0', '#7a2a10');
    choVang(3.4, .6, 2.6); xeDap(-3.6, 2.1, .3, '#c8141d');
    ngoiXe('xemay', 'xeom', 4.8, 3.4, -.4);   // chú xe ôm ngồi trên xe chờ khách
    const nd = nguoi('nongdan', -14, 4.6, Math.PI / 2); nd.walk = 1; let ndX = -14;   // bác nông dân vác cuốc đi dọc lề
    dong.push((dt) => { ndX += dt * .8; if (ndX > 14) ndX = -14; nd.root.position.copy(ve(ndX, 0, 4.6)); });
    ngoi(.5, 1.3, Math.PI / 2); ngoi(2.1, 1.3, -Math.PI / 2); ngoi(1.3, 1.95, Math.PI); ngoi(1.3, .7, 0); ngoi(-1.6, -.3, 0, .5); ngoi(-.6, -.3, 0, .5); ngoi(-1.1, .15, 0, .5);
    baXZ = [-.9, -.95, 0]; cam = [[3.6, 2.3, 5.6], [.4, .8, .5]];
  }

  if (kieu === 'sua_xe') {   // tiệm sửa xe chân đèo: mái tôn, lốp chồng, bình hơi đỏ, xe đang sửa, đống củi, ấm chè, thợ phụ ngồi xổm vá săm
    for (const [x, z] of [[-2.8, -1.8], [2.8, -1.8], [-2.8, 2.2], [2.8, 2.2]]) box(.1, 2.5, .1, '#6a6a70', x, 1.25, z, g);
    const ton = box(6.2, .06, 4.6, new THREE.MeshStandardMaterial({ map: soc('#8aa0a8', '#6a8088', 16, 64, true), roughness: .5, metalness: .4 }), 0, 2.5, .2, g); ton.rotation.x = -.1;
    box(5.6, 2.4, .08, '#7a7a80', 0, 1.2, -1.85, g);   // vách tôn sau
    for (let k = 0; k < 6; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.32, .12, 6, 14), M('#1a1a1e')); l.rotation.x = Math.PI / 2; l.position.set(-2.2, .12 + k * .24, -1.1); g.add(l); }
    for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.3, .1, 6, 14), M('#1a1a1e')); l.position.set(-1.6 + k * .1, .4, -1.6); l.rotation.y = .2; g.add(l); }
    cyl(.22, .7, '#c8141d', 2.2, .45, -1.2, g); box(.4, .25, .3, '#2a2a2e', 2.2, .12, -1.2, g); const day = new THREE.Mesh(new THREE.TorusGeometry(.3, .02, 4, 12), M('#1a1a1e')); day.position.set(2.2, .9, -.9); g.add(day);   // máy nén hơi
    box(1.6, .08, .7, '#5a4a3a', .4, .8, -1.45, g); for (const x of [-.3, 1.1]) box(.06, .8, .6, '#4a3a2a', x, .4, -1.45, g);   // bàn đồ nghề
    for (let k = 0; k < 6; k++) box(.18, .03, .05, pick(['#c8141d', '#8a8a90', '#ffcf3a']), -.2 + k * .22, .86, -1.4, g);
    for (let k = 0; k < 3; k++) cyl(.18, .5, pick(['#2f6e9e', '#c8141d', '#2a6a3a']), 2.6 - k * .45, .25, 1.4, g);   // thùng dầu nhớt
    ngoiXe('cub', null, .4, .8, .3); const tp = nguoi('thophu', 1.1, .6, -1.6, 'ngoi'); tp.root.position.y = -.14; gheDau(1.18, .62, '#2f6e9e', .26);   // xe đang sửa + thợ phụ ngồi xổm
    for (let k = 0; k < 14; k++) { const c = cyl(.08, 1, pick(['#8a6a3a', '#7a5a2a', '#9a7a4a']), -3.6 + (k % 5) * .17, .1 + Math.floor(k / 5) * .17, 1.4, g); c.rotation.x = Math.PI / 2; }   // củi chất
    box(.4, .02, .4, '#2a2a2e', -3.2, .45, -.3, g); cyl(.2, .45, '#5a4a3a', -3.2, .22, -.3, g); cyl(.12, .18, '#c8c8c8', -3.3, .55, -.3, g); for (let k = 0; k < 3; k++) cyl(.035, .06, '#f2ede0', -3.05 + k * .1, .49, -.15, g, .03);   // ấm chè trên ghế
    for (const [x, z] of [[-2.6, .5], [-2.4, -.9], [-3.6, -.9]]) gheDau(x, z, pick(['#c8141d', '#2f6e9e']));
    bien([m.bien || 'SỬA XE'], 3.4, .5, 0, 2.15, 2.25, '#ffcf3a', '#2a2a2e');
    khoi(-3.9, .2, -1.6, 4, '#c8c8c8');   // khói đốt rác sau tiệm
    for (const [x, z] of [[-6, -1], [5.8, -.4]]) cay(x, z, 3.6, 1.6, '#3e6e2a');
    const ga = new THREE.Group(); ga.position.set(3.6, 0, .4); g.add(ga); box(.22, .16, .14, '#c86a2a', 0, .2, 0, ga); const dg = new THREE.Group(); dg.position.set(.1, .26, 0); ga.add(dg); box(.08, .1, .08, '#c86a2a', .03, .04, 0, dg); box(.03, .05, .02, '#c8141d', .03, .1, 0, dg);
    dong.push((dt, t) => { const k = Math.max(0, Math.sin(t * 3)); dg.rotation.z = -k; ga.rotation.y += Math.sin(t * .3) * dt * .5; });
    ngoi(-2.6, .5, Math.PI / 2); ngoi(-2.4, -.9, 0); ngoi(-3.6, -.9, 0); ngoi(-2.9, 1, Math.PI, .3); ngoi(3, -.5, -Math.PI / 2, .3); ngoi(-1.2, 1.4, Math.PI, 0);
    baXZ = [.3, -.9, 0]; cam = [[3.8, 2.4, 5.4], [-.6, .8, .2]];
  }

  if (kieu === 'cay_xang') {   // cây xăng ven biển: mái che lớn, hai trụ bơm, ki-ốt kính, két nước ngọt chồng, phi lao + dừa, khách đổ xăng chờ
    for (const x of [-3.2, 3.2]) box(.3, 3.6, .3, '#f2ede0', x, 1.8, 2.2, g);
    box(8, .5, 4, '#f2ede0', 0, 3.8, 2.2, g); box(8.05, .2, 4.05, '#c8141d', 0, 3.6, 2.2, g);
    const den = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.4), new THREE.MeshBasicMaterial({ color: '#fffaf0' })); den.rotation.x = Math.PI / 2; den.position.set(0, 3.54, 2.2); g.add(den);
    for (const [x, mau] of [[-1.4, '#c8382a'], [1.4, '#2f6e9e']]) { let tb; try { tb = buildProp('trubom', { mau }).g; } catch { tb = new THREE.Group(); box(.6, 1.6, .4, mau, 0, .8, 0, tb); } tb.position.set(x, 0, 2.2); g.add(tb); }
    box(3.2, 2.6, 2.4, '#e8e4d8', -.6, 1.3, -1.4, g); box(2.6, 1.4, .05, new THREE.MeshStandardMaterial({ color: '#9ac0d0', roughness: .1, metalness: .3 }), -.6, 1.4, -.17, g);   // ki-ốt kính
    for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) box(.45, .3, .35, pick(['#c8141d', '#2a6a3a', '#ffcf3a']), 2 + j * .5, .15 + k * .31, -1, g);   // két nước ngọt
    box(.7, 1.6, .6, '#e8ece8', -2.6, .8, -.6, g); box(.6, 1.2, .02, new THREE.MeshStandardMaterial({ color: '#c8e4f0', emissive: '#7ab0c8', emissiveIntensity: .4 }), -2.6, .9, -.29, g);   // tủ lạnh nước
    for (let k = 0; k < 3; k++) gheDau(-3.4 + k * .5, .6, '#c8141d');
    for (const [x, z] of [[-6.4, -1.4], [-7.6, .4], [6.2, -1.2]]) { const h = 5 + rnd() * 1.5; cyl(.12, h, '#6a5030', x, h / 2, z, g, .16, 6); for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(.9 - k * .15, 1.1, 7), M('#3e6a3a')); l.position.set(x, h - .3 - k * .7, z); g.add(l); } }   // phi lao
    { const x = 5, z = .8, dua = new THREE.Group(); dua.position.set(x, 0, z); g.add(dua); for (let k = 0; k < 8; k++) { const o = cyl(.13 - k * .008, .6, '#8a6a4a', Math.sin(k * .3) * .15 * k / 4, .3 + k * .58, 0, dua); o.rotation.z = -.06; }
      for (let k = 0; k < 7; k++) { const la = box(1.6, .03, .3, '#4a8a3a', 0, 4.6, 0, dua); la.geometry.translate(.8, 0, 0); la.rotation.set(0, k * .9, -.5); } dong.push((dt, t) => { dua.rotation.z = Math.sin(t * .7) * .02; }); }   // cây dừa
    bien([m.bien || 'XĂNG DẦU'], 4, .45, 0, 3.8, 4.21, '#c8141d', '#ffffff', true);
    ngoiXe('xemay', 'khachxang', 3.4, 2.6, Math.PI / 2);   // khách đổ xăng chờ ở trụ bơm
    const co = new THREE.Group(); co.position.set(3.6, 0, -2.6); g.add(co); cyl(.04, 5, '#c8c8c8', 0, 2.5, 0, co); const la = box(1, .6, .02, '#c8141d', .5, 4.6, 0, co); dong.push((dt, t) => { la.rotation.y = Math.sin(t * 2.2) * .25; la.scale.x = 1 + Math.sin(t * 4) * .05; });   // cờ bay gió biển
    ngoi(-3.4, .6, 0); ngoi(-2.9, .6, 0); ngoi(-2.4, .6, 0);   // ngồi trước ki-ốt nhìn ra biển ngoi(-1.6, .8, .5, 0); ngoi(.4, .9, -.4, 0); ngoi(2, .4, -.9, 0); ngoi(-.8, 1.4, 2.6, 0);
    baXZ = [-.6, .2, 0]; cam = [[-7, 3, 4.2], [-2.2, .9, .5]];
  }

  if (kieu === 'com_bui') {   // quán cơm bụi 24 giờ: bạt xanh, đèn tuýp + biển đèn, bàn inox dài + ghế nhựa đỏ, tủ kính khay thức ăn, nồi cơm to bốc hơi, bình trà đá, xe tải đỗ, bác tài ngồi ăn
    for (const [x, z] of [[-3.6, -1.6], [3.6, -1.6], [-3.6, 3], [3.6, 3]]) box(.08, 2.5, .08, '#8a8a90', x, 1.25, z, g);
    const bat = box(7.6, .05, 5, new THREE.MeshStandardMaterial({ map: soc('#2f6e9e', '#2a5e8a', 10, 64, true), roughness: .9 }), 0, 2.5, .7, g); bat.rotation.x = -.08;
    box(7, 2.4, .08, '#d8d0c0', 0, 1.2, -1.65, g);
    for (const x of [-2, 0, 2]) { box(1.2, .05, .06, new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fffae8', emissiveIntensity: 1.4 }), x, 2.35, .8, g); const l = new THREE.PointLight('#fff4e0', 3, 7, 1.4); l.position.set(x, 2.2, .8); g.add(l); }
    const bd = bien([m.bien || 'CƠM BỤI 24 GIỜ'], 3.6, .55, 0, 2.15, 3.05, '#c8141d', '#ffe8a0', true); dong.push((dt, t) => { bd.material.color.setScalar(.85 + Math.sin(t * 3) * .15); });
    for (const z of [.4, 1.9]) { box(3.4, .05, .8, new THREE.MeshStandardMaterial({ color: '#c8ccd0', metalness: .6, roughness: .3 }), .6, .72, z, g); for (const x of [-.9, 2.1]) box(.05, .72, .7, '#a8acb0', x, .36, z, g);
      for (let k = 0; k < 4; k++) for (const s2 of [-1, 1]) gheDau(-.6 + k * .8, z + s2 * .62, '#c8141d');
      for (let k = 0; k < 3; k++) { cyl(.1, .05, '#f2ede0', -.3 + k * 1, .77, z, g, .07); cyl(.035, .16, '#d8c070', .1 + k * 1, .82, z + .2, g, .03); } }   // bát cơm, cốc trà đá
    box(2.2, .9, .7, '#a8acb0', -2.4, .45, -1.1, g); box(2.2, .5, .7, new THREE.MeshStandardMaterial({ color: '#d8ecf4', transparent: true, opacity: .4, roughness: .1 }), -2.4, 1.15, -1.1, g);   // tủ kính thức ăn
    for (let k = 0; k < 6; k++) box(.3, .06, .22, pick(['#c86a2a', '#5a9a3a', '#e8c03a', '#a83a2a', '#f2ede0', '#8a5a3a']), -3.2 + (k % 3) * .55 + .25, .95 + Math.floor(k / 3) * .22, -1.1, g);
    cyl(.3, .45, '#c8ccd0', 1.6, 1.15, -1.3, g); box(.9, .9, .6, '#7a5232', 1.6, .45, -1.3, g); khoi(1.6, 1.42, -1.3, 5);   // nồi cơm to
    cyl(.18, .5, '#2f6e9e', 2.8, 1.15, -1.3, g); cyl(.04, .1, '#e8e4d8', 2.8, .95, -1.05, g);   // bình trà đá
    { let xt; try { xt = buildProp('xetai').g; } catch { xt = new THREE.Group(); box(2.2, 2.6, 6, '#c9a23a', 0, 1.3, 0, xt); } xt.position.set(7.4, 0, 2.6); g.add(xt); }   // xe tải đỗ
    nguoi('bactai', 2.2, 1.28, Math.PI, 'ngoi').root.position.y = 0;
    choVang(-4.2, 1.4, 1.2);
    ngoi(-.6, -.22, 0); ngoi(.2, -.22, 0); ngoi(1, -.22, 0); ngoi(-.6, 1.02, Math.PI); ngoi(.2, 1.02, Math.PI); ngoi(1, 1.02, Math.PI); ngoi(1.8, 1.02, Math.PI);
    ngoi(-.6, 1.28, 0); ngoi(.2, 1.28, 0); ngoi(1, 1.28, 0); ngoi(-.6, 2.52, Math.PI); ngoi(.2, 2.52, Math.PI); ngoi(1, 2.52, Math.PI);
    baXZ = [-2.4, -.4, 0]; cam = [[4.4, 2.6, 6], [.2, .9, 1]];
  }

  const ba = nguoi(m.ba, baXZ[0], baXZ[1], baXZ[2]);
  return {
    kieu, ba,
    ghe: ghe.map((o) => ({ p: ve(o.x, 0, o.z), y: o.cao ? o.cao - .42 : 0, yaw: g.rotation.y + o.yaw, pose: o.cao ? 'ngoi' : 'dung' })),   // cao 0 = đứng; tư thế ngồi hạ hông .5
    cam: { p: ve(...cam[0]), l: ve(...cam[1]) },
    tick: (dt, t) => { for (const f of dong) f(dt, t); },
    xong: () => { if (quat) quat.hong = false; },
  };
}
