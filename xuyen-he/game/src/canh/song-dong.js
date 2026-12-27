/* 🐦 Cảnh sống cho bản đồ đi bộ: chim bay vòng, bồ câu mổ thóc, gà, chó nằm vẫy đuôi, mèo ngồi ve vẩy đuôi, bướm, khói bếp,
   dây phơi đung đưa, lá rụng, xe máy / xe đạp chạy qua theo lộ trình. Trang trí – không chắn đường (vật chắn khai trong src/pho/<khoá>.js nếu cần).
   songDong(scene, { chim, bocau, ga, cho, meo, buom, khoi, phoi, la, xe }) → tick(dt, t) – gọi trong tick của bộ cảnh. */
import * as THREE from 'three';
import { buildProp } from '../render/props.js';

const MAT = {}; const M = (c, r = .85) => MAT[c + r] ??= new THREE.MeshStandardMaterial({ color: c, roughness: r });
const box = (w, h, d, c, x, y, z, cha) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), c.isMaterial ? c : M(c)); m.position.set(x, y, z); cha.add(m); return m; };
const cau = (r, c, sx, sy, sz, x, y, z, cha) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), M(c)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); cha.add(m); return m; };
let hat = 7; const rnd = () => ((hat = (hat * 16807) % 2147483647) / 2147483647);

export function songDong(scene, o = {}) {
  const f = [], G = (x, y, z, h = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = h; scene.add(g); return g; };
  // chim: [x, z, bán kính, độ cao, số con] – bay vòng, vỗ cánh
  for (const [x, z, r = 6, h = 7, n = 4] of o.chim || []) for (let i = 0; i < n; i++) {
    const g = G(x, h, z), c0 = box(.22, .03, .1, '#2a2420', -.12, 0, 0, g), c1 = box(.22, .03, .1, '#2a2420', .12, 0, 0, g); box(.07, .06, .2, '#3a3028', 0, 0, 0, g);
    const ph = rnd() * 6, w = .25 + rnd() * .15, rr = r * (.7 + rnd() * .5), hh = h + rnd() * 2;
    f.push((dt, t) => { const a = ph + t * w; g.position.set(x + Math.cos(a) * rr, hh + Math.sin(t * .7 + ph) * .5, z + Math.sin(a) * rr); g.rotation.y = -a; const v = Math.sin(t * 14 + ph) * .7; c0.rotation.z = v; c1.rotation.z = -v; });
  }
  // bồ câu / chim sẻ dưới đất: [x, z, số con, màu] – mổ, nhảy lò cò quanh chỗ
  const muon = (ds, mau0, cao) => { for (const [x, z, n = 3, mau = mau0] of ds) for (let i = 0; i < n; i++) {
    const g = G(x + (rnd() - .5) * 1.6, 0, z + (rnd() - .5) * 1.6, rnd() * 6); cau(.1 * cao, mau, .8, .8, 1.2, 0, .12 * cao, 0, g); const d = G(0, 0, 0); g.add(d); d.position.set(0, .2 * cao, .09 * cao); cau(.055 * cao, mau, 1, 1, 1, 0, 0, 0, d); box(.025 * cao, .02 * cao, .05 * cao, '#e8a020', 0, -.01, .05 * cao, d);
    if (cao > 1.2) box(.02 * cao, .05 * cao, .05 * cao, '#c8201a', 0, .05 * cao, .01, d);
    const x0 = g.position.x, z0 = g.position.z, ph = rnd() * 9; let hop = 0, tx = x0, tz = z0;
    f.push((dt, t) => { d.rotation.x = Math.max(0, Math.sin(t * 5 + ph)) * 1.1; hop -= dt; if (hop < 0) { hop = 1.5 + rnd() * 3; tx = x0 + (rnd() - .5) * 1.4; tz = z0 + (rnd() - .5) * 1.4; g.rotation.y = Math.atan2(tx - g.position.x, tz - g.position.z); }
      const dx = tx - g.position.x, dz = tz - g.position.z, l = Math.hypot(dx, dz); if (l > .02) { g.position.x += dx / l * Math.min(l, dt * .6); g.position.z += dz / l * Math.min(l, dt * .6); g.position.y = Math.abs(Math.sin(t * 16)) * .03; } else g.position.y = 0; });
  } };
  muon(o.bocau || [], '#8a8a98', 1); muon(o.ga || [], '#a0522d', 1.7);
  // chó nằm: [x, z, hướng°, màu] – vẫy đuôi, ngẩng đầu
  for (const [x, z, h = 0, c = '#c8904a'] of o.cho || []) { const g = G(x, 0, z, h * Math.PI / 180); cau(.16, c, 1, .8, 1.9, 0, .13, 0, g); const d = G(0, 0, 0); g.add(d); d.position.set(0, .2, .3); cau(.11, c, 1, .95, 1.1, 0, 0, 0, d); cau(.055, '#f2e6d0', 1, .8, 1.4, 0, -.03, .11, d);
    for (const sx of [-.07, .07]) { const t = new THREE.Mesh(new THREE.ConeGeometry(.04, .1, 4), M('#8a5a2a')); t.position.set(sx, .1, -.01); d.add(t); }
    const du = G(0, 0, 0); g.add(du); du.position.set(0, .18, -.3); box(.04, .04, .22, c, 0, 0, -.1, du); const ph = rnd() * 9;
    f.push((dt, t) => { du.rotation.y = Math.sin(t * 7 + ph) * .6; d.rotation.y = Math.sin(t * .3 + ph) * .5; d.rotation.x = Math.sin(t * .5 + ph) > .6 ? -.25 : 0; }); }
  // mèo ngồi: [x, z, hướng°, độ cao chỗ ngồi, màu]
  for (const [x, z, h = 0, y = 0, c = '#3a3a3a'] of o.meo || []) { const g = G(x, y, z, h * Math.PI / 180); cau(.11, c, 1, 1.3, 1.1, 0, .13, 0, g); const d = G(0, 0, 0); g.add(d); d.position.set(0, .3, .05); cau(.08, c, 1, .9, 1, 0, 0, 0, d);
    for (const sx of [-.045, .045]) { const t = new THREE.Mesh(new THREE.ConeGeometry(.03, .07, 4), M(c)); t.position.set(sx, .08, 0); d.add(t); }
    const du = G(0, 0, 0); g.add(du); du.position.set(0, .04, -.12); box(.03, .03, .24, c, 0, 0, -.11, du); const ph = rnd() * 9;
    f.push((dt, t) => { du.rotation.y = .6 + Math.sin(t * 1.6 + ph) * .4; d.rotation.y = Math.sin(t * .4 + ph) * .6; }); }
  // bướm: [x, z, số con]
  for (const [x, z, n = 2] of o.buom || []) for (let i = 0; i < n; i++) { const g = G(x, .8, z), c = ['#f2d040', '#f2ede0', '#e86a3a'][i % 3], w0 = box(.08, .005, .07, c, -.04, 0, 0, g), w1 = box(.08, .005, .07, c, .04, 0, 0, g), ph = rnd() * 9;
    f.push((dt, t) => { g.position.set(x + Math.sin(t * .5 + ph) * 1.2, .6 + Math.sin(t * 1.3 + ph) * .3, z + Math.cos(t * .37 + ph) * 1.2); const v = Math.sin(t * 20 + ph) * 1.1; w0.rotation.z = v; w1.rotation.z = -v; g.rotation.y = t * .5 + ph; }); }
  // khói bếp: [x, y, z] – cụm khói xám bốc lên, tan dần
  for (const [x, y, z] of o.khoi || []) { const p = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.22, 6, 5), new THREE.MeshStandardMaterial({ color: '#d8d4cc', transparent: true, opacity: .5, depthWrite: false })); scene.add(m); p.push({ m, k: i / 6 }); }
    f.push((dt) => { for (const q of p) { q.k = (q.k + dt * .18) % 1; q.m.position.set(x + Math.sin(q.k * 5) * .3 + q.k * .8, y + q.k * 3.2, z + q.k * .3); q.m.scale.setScalar(.6 + q.k * 2.4); q.m.material.opacity = .5 * (1 - q.k); } }); }
  // dây phơi: [x0, z0, x1, z1, cao] – dây + 5–7 món đồ đung đưa
  for (const [x0, z0, x1, z1, y = 1.8] of o.phoi || []) { const L = Math.hypot(x1 - x0, z1 - z0), g = G((x0 + x1) / 2, y, (z0 + z1) / 2, Math.atan2(x1 - x0, z1 - z0) - Math.PI / 2);
    box(L, .015, .015, '#d8d8d8', 0, 0, 0, g); for (const s of [-1, 1]) box(.06, y, .06, '#7a6a4a', s * L / 2, -y / 2, 0, g);
    const n = Math.max(3, Math.floor(L / .55)); for (let i = 0; i < n; i++) { const q = G(-L / 2 + (i + .5) * L / n, 0, 0); g.add(q); const c = ['#c84a3a', '#3a6aa8', '#e8e0c8', '#e8b030', '#5a8a4a', '#f2ede0'][(((i * 7 + Math.floor(x0)) % 6) + 6) % 6];
      if (i % 3 === 2) box(.26, .5, .01, c, 0, -.27, 0, q); else { box(.36, .32, .01, c, 0, -.2, 0, q); box(.12, .14, .01, c, -.2, -.12, 0, q); box(.12, .14, .01, c, .2, -.12, 0, q); }
      const ph = rnd() * 9; f.push((dt, t) => { q.rotation.x = Math.sin(t * 1.8 + ph) * .18 + .08; }); } }
  // lá rụng: [x, z, cao tán] – vài chiếc lá lượn xuống, lặp lại
  for (const [x, z, h = 4] of o.la || []) for (let i = 0; i < 3; i++) { const m = box(.08, .005, .05, ['#c8a030', '#8aa040', '#b86a2a'][i], x, h, z, scene); let k = rnd(); const ph = rnd() * 9;
    f.push((dt) => { k += dt * .12; if (k > 1) k = 0; m.position.set(x + Math.sin(k * 9 + ph) * .7, h * (1 - k), z + Math.cos(k * 7 + ph) * .5); m.rotation.set(k * 12, k * 5, 0); }); }
  // xe chạy qua: { duong: [[x,z]…], loai: 'cub'|'wave'|'dream'|'xedapdien'|'bagac'…, toc, mau, nghi } – đi hết đường thì ẩn, chờ `nghi` giây rồi chạy lại từ đầu
  for (const x of o.xe || []) { const b = buildProp(x.loai || 'cub'); const g = G(0, 0, 0); g.add(b.g); const ng = G(0, 0, 0); g.add(ng);   // người lái: thân + đầu + mũ bảo hiểm
    box(.36, .5, .24, x.mau || '#3a6aa8', 0, 1.05, -.12, ng); cau(.12, '#d8a880', 1, 1.1, 1, 0, 1.45, -.1, ng); cau(.14, x.mu || '#e8e0d0', 1, .8, 1.05, 0, 1.52, -.12, ng); box(.12, .4, .14, '#2a2a34', -.14, .7, .1, ng); box(.12, .4, .14, '#2a2a34', .14, .7, .1, ng);
    const d = x.duong, Ls = d.slice(1).map((p, i) => Math.hypot(p[0] - d[i][0], p[1] - d[i][1])), T = Ls.reduce((a, b2) => a + b2, 0); let s = (x.lech || 0) * T, cho = 0;
    f.push((dt) => { if (cho > 0) { cho -= dt; g.visible = false; return; } s += dt * (x.toc || 6); if (s > T) { s = 0; cho = x.nghi ?? 4; return; } g.visible = true;
      let r = s, i = 0; while (i < Ls.length - 1 && r > Ls[i]) { r -= Ls[i]; i++; } const a = d[i], b2 = d[i + 1], k = r / Ls[i]; g.position.set(a[0] + (b2[0] - a[0]) * k, 0, a[1] + (b2[1] - a[1]) * k); g.rotation.y = Math.atan2(b2[0] - a[0], b2[1] - a[1]); }); }
  return (dt, t) => { for (const fn of f) fn(dt, t); };
}
