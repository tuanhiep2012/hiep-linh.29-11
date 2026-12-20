/* 🚶 Bản đồ đi bộ (phố, làng…): Phong đi lại, E nói chuyện / vào điểm, điểm mở theo cốt truyện.
   Dữ liệu: src/pho/<khoá>.js (dat, chan, diem, vat, phu, nguoi, qua, xe). Máy quay giống trận đánh (trên cao chéo sau lưng).
   Nhà che giữa máy và Phong tự ẩn. Tiến độ: xh_luu.pho (src/luu.js). */
import * as THREE from 'three';
import { Actor, loadChars, dialogUI } from '../canh/play.js';
import { BO, TROI } from '../canh/bo-canh.js';
import { buildProp } from '../render/props.js';
import { danLook } from '../data.js';
import { makeTouch } from '../ui.js';
import { docLuu, ghiLuu } from '../luu.js';

const $ = (id) => document.getElementById(id);
const el = (tag, id, css, parent = document.body) => { const e = document.createElement(tag); if (id) e.id = id; if (css) e.style.cssText = css; parent.appendChild(e); return e; };

export async function playPho(data, { auto = false, khoa = 'khu-tro' } = {}) {
  document.body.classList.add('pho', 'dang-choi');
  const canvas = $('c'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, .1, 200);
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  addEventListener('resize', resize); resize();
  const set = BO[data.bo](scene, { pho: true }), sky = TROI[data.troi || 'chieu'];
  scene.background = new THREE.Color(sky.bg); scene.fog = new THREE.Fog(sky.bg, sky.fog[0], sky.fog[1]); set.hemi.intensity = sky.hemi; set.sun.intensity = sky.sun; set.sun.color.set(sky.sunC);

  // tiến độ
  const L = docLuu(), xong = new Set(L.pho || []);
  const next = data.diem.find((d) => !xong.has(d.id)) || null;
  const coDiem = (id) => xong.has(id);

  // nhân vật
  const chars = await loadChars(), byId = Object.fromEntries(chars.map((c) => [c.id, c]));
  for (const [id, p] of Object.entries(data.phu || {})) byId[id] = { id, n: p.n, look: p.look };
  const P = new Actor('phong', byId.phong, scene); P.root.position.set(data.phong[0], 0, data.phong[1]); P.root.rotation.y = (data.phong[2] || 0) * Math.PI / 180;
  { const tu = data.diem.find((d) => d.id === new URLSearchParams(location.search).get('tu'));   // vừa xong trận/cảnh → đứng cạnh điểm đó
    if (tu) for (const [ox, oz] of [[0, -1.6], [0, 1.6], [1.6, 0], [-1.6, 0]]) if (data.dat.some(([a, b, c, d]) => tu.x + ox > a && tu.x + ox < c && tu.z + oz > b && tu.z + oz < d)) { P.root.position.set(tu.x + ox, 0, tu.z + oz); break; } }
  const npcs = [];
  for (const n of data.nguoi) {
    if (n.den && coDiem(n.den)) continue; if (n.khi && !coDiem(n.khi)) continue;
    const a = new Actor(n.id, byId[n.id], scene); a.root.position.set(n.x, 0, n.z); a.root.rotation.y = (n.h || 0) * Math.PI / 180; if (n.ngoi) a.pose = 'ngoi';
    let noi = n.noi; for (const [k, v] of Object.entries(n.sau || {})) if (coDiem(k)) noi = v;
    npcs.push({ a, n, noi, k: 0, h0: a.root.rotation.y });
  }
  // người qua lại + xe máy
  const qua = data.qua.map((path, i) => { const a = new Actor('qua' + i, { n: 'Người qua đường', look: danLook(i + 3) }, scene); a.root.position.set(path[0][0], 0, path[0][1]); a.walk = 1; return { a, path, i: 1, dir: 1, v: .9 + (i % 3) * .2 }; });
  const xe = data.xe.map(([loai, z], i) => {
    const b = buildProp(loai); scene.add(b.g); const r = new Actor('xe' + i, { n: 'Người đi xe', look: danLook(i + 7) }, scene); b.g.add(r.root); r.root.position.set(0, .2, -.26); r.pose = 'lai';
    const dir = z > -7 ? 1 : -1; b.g.position.set(-30 + i * 16, 0, z); b.g.rotation.y = dir * Math.PI / 2; return { g: b.g, r, dir, v: 6 + i * .8 };
  });

  // điểm: vòng sáng (điểm tiếp theo), vòng mờ (đã xong, vào lại được), còn lại ẩn
  const diemM = [];
  for (const d of data.diem) {
    const dang = d === next, da = xong.has(d.id); if (!dang && !da) continue;
    if (da && data.diem.some((o) => o !== d && o.x === d.x && o.z === d.z && (o === next || (xong.has(o.id) && data.diem.indexOf(o) > data.diem.indexOf(d))))) continue;   // chung chỗ → chỉ hiện cái mới nhất
    const g = new THREE.Group(); g.position.set(d.x, .03, d.z); scene.add(g);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.75, .95, 32), new THREE.MeshBasicMaterial({ color: dang ? '#ffcf4a' : '#f2ede0', transparent: true, opacity: dang ? .9 : .35, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; g.add(ring);
    if (dang) { const cot = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 6, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#ffcf4a', transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })); cot.position.y = 3; g.add(cot); }
    diemM.push({ d, g, ring, dang });
  }
  // mũi tên chỉ đường dưới chân Phong
  const mui = new THREE.Mesh(new THREE.ConeGeometry(.22, .6, 3), new THREE.MeshBasicMaterial({ color: '#ffcf4a', transparent: true, opacity: .85 })); mui.rotation.x = Math.PI / 2; const muiG = new THREE.Group(); muiG.add(mui); mui.position.z = 1.1; scene.add(muiG);

  // HUD
  const hud = el('div', 'phoHud', '');
  const viec = el('div', 'phoViec', '', hud), goi = el('div', 'phoGoi', '', hud);
  viec.innerHTML = next ? `<b>Việc tiếp</b> ${next.ten}<br><i>${next.o}</i> · <span id="phoM"></span>` : '<b>Xong phần phố</b><br><i>Đi dạo tuỳ thích</i>';
  const menu = el('div', 'phoMenu', ''); menu.className = 'panel hide';
  menu.innerHTML = `<h2>${data.ten}</h2><p class="ln">Đã xong ${xong.size}/${data.diem.length} việc</p><button class="big" id="phoTiep">Đi tiếp</button><button id="phoVe">Về menu</button><button id="phoXoa">Chơi lại phần phố (xoá tiến độ)</button>`;
  const pause = () => menu.classList.toggle('hide');
  $('phoTiep').onclick = pause; $('phoVe').onclick = () => { location.search = ''; };
  $('phoXoa').onclick = () => { const l = docLuu(); delete l.pho; ghiLuu(l); location.reload(); };
  const b7 = document.querySelector('#btns .b7'); if (b7) b7.innerHTML = 'Nói<br>Vào';

  // điều khiển
  const held = new Set(), keys = { ax: 0, az: 0, run: false, down(k) { if (held.has(k)) return; held.add(k); if (k === 'KeyE') act(); }, up(k) { held.delete(k); } };
  addEventListener('keydown', (e) => { if (e.code === 'Escape') return pause(); if (!e.repeat) keys.down(e.code); });
  addEventListener('keyup', (e) => keys.up(e.code)); addEventListener('blur', () => held.clear());
  if (matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)) makeTouch(keys, pause);
  const dir = () => {
    let x = keys.ax, z = keys.az;
    if (held.has('KeyA') || held.has('ArrowLeft')) x -= 1; if (held.has('KeyD') || held.has('ArrowRight')) x += 1;
    if (held.has('KeyW') || held.has('ArrowUp')) z -= 1; if (held.has('KeyS') || held.has('ArrowDown')) z += 1;
    const l = Math.hypot(x, z); return l ? [x / l, z / l] : [0, 0];
  };

  // va chạm: trong vùng đi được, ngoài vật chắn và người đứng
  const vung = (x, z, m = 0) => data.dat.findIndex(([a, b, c, d]) => x > a + m && x < c - m && z > b + m && z < d - m);
  const thoang = (x, z) => vung(x, z) >= 0 && !data.chan.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r + .28) && !npcs.some((o) => Math.hypot(x - o.a.root.position.x, z - o.a.root.position.z) < .55);
  // đường đi giữa các vùng (mũi tên chỉ tới cửa vùng kề trước): cửa = điểm chung của 2 hình chữ nhật chạm nhau
  const cua = (i, j) => { const [a, b, c, d] = data.dat[i], [e, f, g, h] = data.dat[j], x0 = Math.max(a, e), x1 = Math.min(c, g), z0 = Math.max(b, f), z1 = Math.min(d, h); return x0 <= x1 && z0 <= z1 ? [(x0 + x1) / 2, (z0 + z1) / 2] : null; };
  function huong(x, z, tx, tz) {
    const s = vung(x, z, 0), t = vung(tx, tz, 0); if (s < 0 || t < 0 || s === t) return [tx, tz];
    const prev = { [s]: -1 }, q = [s]; while (q.length) { const u = q.shift(); if (u === t) break; data.dat.forEach((_, v) => { if (prev[v] === undefined && cua(u, v)) { prev[v] = u; q.push(v); } }); }
    if (prev[t] === undefined) return [tx, tz]; let v = t; while (prev[v] !== s) v = prev[v];
    // cửa có thể là cả một cạnh chung: lấy điểm trên cạnh đó gần đích nhất (chừa mép)
    const [a, b, c, d] = data.dat[s], [e, f, g, h] = data.dat[v], kep = (t, lo, hi) => { const m = Math.min(.8, (hi - lo) / 2); return Math.min(Math.max(t, lo + m), hi - m); };
    const cx = kep(tx, Math.max(a, e), Math.min(c, g)), cz = kep(tz, Math.max(b, f), Math.min(d, h));
    if (Math.hypot(cx - x, cz - z) < 1) return [(cx + (e + g) / 2) / 2, (cz + (f + h) / 2) / 2];   // tới cửa rồi → hướng vào giữa vùng kế
    return [cx, cz];
  }

  // nói chuyện / vào điểm
  const ui = dialogUI(false); let noiDang = false;
  function gan() {
    const p = P.root.position;
    const d = diemM.find((o) => Math.hypot(p.x - o.d.x, p.z - o.d.z) < 1.2); if (d) return { loai: 'diem', o: d.d, ten: (d.dang ? 'Vào: ' : 'Vào lại: ') + d.d.ten };
    const n = npcs.map((o) => [o, Math.hypot(p.x - o.a.root.position.x, p.z - o.a.root.position.z)]).filter(([, l]) => l < 1.9).sort((a, b) => a[1] - b[1])[0];
    if (n) return { loai: 'nguoi', o: n[0], ten: 'Nói chuyện: ' + n[0].a.name };
    const v = (data.vat || []).find((o) => Math.hypot(p.x - o.x, p.z - o.z) < 1.5); if (v) return { loai: 'vat', o: v, ten: 'Xem: ' + v.ten };
    return null;
  }
  async function act() {
    if (noiDang || !menu.classList.contains('hide')) return; const g = gan(); if (!g) return;
    if (g.loai === 'diem') { st.di = g.o.mo; if (!auto) location.search = `${g.o.mo}&ve=pho&diem=${g.o.id}&pho=${khoa}`; return; }
    noiDang = true; held.clear(); keys.ax = keys.az = 0;
    if (g.loai === 'nguoi') {
      const o = g.o, a = o.a, line = o.noi[o.k++ % o.noi.length];
      a.nhin = P; P.nhin = a; a.noi = 1.6;
      if (a.pose !== 'ngoi') { const q = P.root.position; a.root.rotation.y = Math.atan2(q.x - a.root.position.x, q.z - a.root.position.z); }
      P.root.rotation.y = Math.atan2(a.root.position.x - P.root.position.x, a.root.position.z - P.root.position.z);
      await ui.say({ name: a.name, line }, a.color); a.nhin = P.nhin = null; if (a.pose !== 'ngoi') a.root.rotation.y = o.h0;
    } else { for (const line of g.o.noi) await ui.say({ name: g.o.ai || g.o.ten, line }, '#7a5232'); }
    st.noi++; noiDang = false;
  }

  // ẩn nhà che máy quay: nhà chứa máy, nhà cắt tia máy → Phong, nhà quay mặt về máy nằm phía trước Phong
  const boxes = set.nha.map((g) => { g.updateMatrixWorld(true); return { g, b: new THREE.Box3().setFromObject(g).expandByScalar(-.05), mat: Math.abs(Math.abs(g.rotation.y) - Math.PI) < .01, cz: g.position.z }; });   // mat: nhà quay mặt về phía máy (−z) – nằm giữa máy và Phong thì ẩn
  const ray = new THREE.Ray(), tmp = new THREE.Vector3(), hv = new THREE.Vector3();

  const st = { pos: [0, 0], next: next?.id || null, gan: null, noi: 0, di: null, an: 0 };
  window.__xh = { nha: () => boxes, keys, toi: () => next ? huong(P.root.position.x, P.root.position.z, next.x, next.z) : null, pho: st, tele: (x, z) => P.root.position.set(x, 0, z), press: (k) => { keys.down(k); keys.up(k); }, thoang, gan: () => gan()?.ten || '' };

  const camT = P.root.position.clone();
  let last = performance.now();
  const tick = (now) => {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const p = P.root.position;
    // đi
    const [dx, dz] = noiDang || !menu.classList.contains('hide') ? [0, 0] : dir(), run = held.has('ShiftLeft') || held.has('ShiftRight') || keys.run;
    if (dx || dz) {
      const v = (run ? 5.4 : 3.2) * dt;
      // vướng thì thử lệch hướng dần (±25°…±80°) để trượt quanh bàn ghế, người đứng
      for (const g of [0, .45, -.45, .9, -.9, 1.4, -1.4]) { const c = Math.cos(g), sn = Math.sin(g), ex = p.x + (dx * c - dz * sn) * v, ez = p.z + (dx * sn + dz * c) * v; if (thoang(ex, ez)) { p.set(ex, 0, ez); break; } }
      const want = Math.atan2(dx, dz); let d = want - P.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); P.root.rotation.y += d * Math.min(1, dt * 14);
      P.walk = 1; P.t += dt * (run ? .7 : 0);
    } else P.walk = 0;
    P.update(dt); for (const o of npcs) o.a.update(dt);
    // người qua lại
    for (const o of qua) {
      const [tx, tz] = o.path[o.i], a = o.a, q = a.root.position, l = Math.hypot(tx - q.x, tz - q.z);
      if (l < .1) { if (o.path.length === 2) { o.dir *= -1; o.i += o.dir; } else o.i = (o.i + 1) % o.path.length; continue; }
      const s = Math.min(l, o.v * dt); q.x += (tx - q.x) / l * s; q.z += (tz - q.z) / l * s; a.root.rotation.y = Math.atan2(tx - q.x, tz - q.z); a.update(dt);
    }
    // xe máy: chạy vòng, gần Phong thì bấm còi + đẩy Phong sang bên
    for (const o of xe) {
      o.g.position.x += o.dir * o.v * dt; if (o.g.position.x > 34) o.g.position.x = -32; if (o.g.position.x < -32) o.g.position.x = 34; o.g.position.y = Math.sin(now * .03) * .008; o.r.update(dt);
      const dxp = p.x - o.g.position.x, dzp = p.z - o.g.position.z;
      if (Math.abs(dxp) < 1.1 && Math.abs(dzp) < .7) { const nz = o.g.position.z + Math.sign(dzp || 1) * .72; if (thoang(p.x, nz)) p.z = nz; if (!o.coi || now - o.coi > 1500) { o.coi = now; bao('Bíp bíp!'); } }
    }
    // điểm sáng nhấp nháy
    for (const o of diemM) if (o.dang) { o.ring.scale.setScalar(1 + Math.sin(now * .004) * .06); }
    // mũi tên chỉ đường
    if (next) {
      const [hx, hz] = huong(p.x, p.z, next.x, next.z), l = Math.hypot(next.x - p.x, next.z - p.z);
      muiG.visible = l > 2.5; muiG.position.set(p.x, .05, p.z); muiG.rotation.y = Math.atan2(hx - p.x, hz - p.z);
      const m = $('phoM'); if (m) m.textContent = Math.round(l) + ' m';
    } else muiG.visible = false;
    // gợi ý E
    const g = noiDang ? null : gan(); st.gan = g?.ten || null; goi.textContent = g ? (matchMedia('(pointer:coarse)').matches ? '◉ ' : 'E · ') + g.ten : ''; goi.style.opacity = g ? 1 : 0;
    // máy quay giống trận đánh
    camT.lerp(p, 1 - Math.exp(-dt * 6));
    camera.position.set(camT.x, 7.2, camT.z + 7.8); camera.lookAt(camT.x, .9, camT.z - .4);
    // nhà che giữa máy và Phong → ẩn
    const head = tmp.set(p.x, 1.2, p.z), dist = camera.position.distanceTo(head); ray.origin.copy(camera.position); ray.direction.copy(head).sub(camera.position).normalize();
    let an = 0; for (const o of boxes) { let hit = o.b.containsPoint(camera.position) || (o.mat && o.cz > p.z + 1 && o.b.min.x < p.x + 8 && o.b.max.x > p.x - 8); if (!hit) { const h = ray.intersectBox(o.b, hv); hit = !!h && h.distanceTo(camera.position) < dist; } o.g.visible = !hit; an += hit; }
    st.an = an; st.pos = [+p.x.toFixed(2), +p.z.toFixed(2)];
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
  function bao(t) { const b = $('phoBao') || el('div', 'phoBao', '', hud); b.textContent = t; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
  if (next && !xong.size) bao('WASD / cần trái: đi · E: nói chuyện, vào điểm sáng');
}
