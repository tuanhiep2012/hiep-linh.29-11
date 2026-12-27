/* Máy chạy quãng đường (GDD §7): lái Wave, đoàn xe bám hàng dọc, xăng / độ bền, thủng săm + vá, hết xăng + dắt bộ,
   trò chuyện trên xe, trạm dừng đổi người ngồi sau. Dữ liệu quãng: src/duong/<khoá>.js. */
import { coChoNgoi, datGhe } from '../render/ghe-ngoi.js';
import { nutVePho, docLuu, ghiLuu, themDo, hienDongHo } from '../luu.js';
import * as THREE from 'three';
import { taoRenderer, tuHa } from '../do-hoa.js';
import { buildProp } from '../render/props.js';
import { Actor, loadChars } from '../canh/play.js';
import { HEROES } from '../data.js';
import { dungCanh } from './canh-duong.js';
import { dungTram, PHU_TRAM } from './tram.js';

const $ = (id) => document.getElementById(id);
const el = (tag, css, html = '', parent = document.body) => { const e = document.createElement(tag); if (css) e.style.cssText = css; e.innerHTML = html; parent.appendChild(e); return e; };
const M = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const box = (w, h, d, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ---------- đọc thoại kiểu THOAI.md ---------- */
function parse(txt, names) {
  const out = [];
  for (let s of (txt || '').split('\n')) {
    s = s.trim().replace(/\s*\[thử\]/g, ''); if (!s) continue;
    if (s.startsWith('?')) { const [p, a, tt] = s.slice(1).split('|').map((x) => x.trim()); const [who, ...r] = a.split(':'); (out.at(-1)?.opt ? out.at(-1) : out[out.push({ opt: [] }) - 1]).opt.push({ p, who: who.trim(), id: names[who.trim()], line: r.join(':').trim(), tt: tt ? +tt.replace(/\D/g, '') : 0 }); continue; }
    const m = s.match(/^>\s*\*\*(.+?)\*\*\s*(?:\*\((.*?)\)\*)?\s*:?\s*(.*)$/); if (!m) continue;
    const who = m[1].replace(/:$/, '').trim();
    if (who === 'Gợi ý') out.push({ hint: m[3] }); else out.push({ who, id: names[who], cu: m[2], line: m[3].replace(/\*\((.*?)\)\*/g, '($1)') });
  }
  return out;
}

/* ---------- nền: ruộng lúa, đường nhựa ---------- */
function texField(nui) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  for (let i = 0; i < 64; i += 4) { x.fillStyle = nui ? ((i / 4) % 2 ? '#4f7a3a' : '#5a8a42') : (i / 4) % 2 ? '#7ea04a' : '#8fb052'; x.fillRect(0, i, 64, 4); }
  for (let i = 0; i < 200; i++) { x.fillStyle = nui ? ['#3f6a30', '#6a9a4a', '#7a7a5a'][i % 3] : ['#6e9040', '#a8c060', '#c8c070'][i % 3]; x.fillRect((i * 37) % 64, (i * 13) % 64, 1, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(120, 120); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texRoad() {
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  x.fillStyle = '#55555b'; x.fillRect(0, 0, 32, 32); for (let i = 0; i < 90; i++) { x.fillStyle = ['#5d5d63', '#4c4c52'][i % 2]; x.fillRect((i * 11) % 32, (i * 7) % 32, 2, 1); }
  x.fillStyle = '#e8e4d8'; x.fillRect(0, 0, 1, 32); x.fillRect(31, 0, 1, 32);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function signTex(lines, bg = '#f2ede0', fg = '#c8141d', w = 256, h = 96) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = 'center'; x.font = `bold ${Math.floor(h / (lines.length + .8))}px sans-serif`;
  lines.forEach((l, i) => x.fillText(l, w / 2, h * (i + 1) / (lines.length + .4)));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function playRoad(D, { auto = false } = {}) {
  if (!auto) import('../am-thanh.js').then((am) => { am.nutAm(document.body, 'position:fixed;right:10px;top:64px;z-index:45'); am.khiBam(() => am.nhac(D.nhac || 'lang')); });
  const canvas = $('c'), renderer = taoRenderer(canvas), doKhung = tuHa(renderer);   // mức đồ hoạ chung + tự hạ độ phân giải (src/do-hoa.js)
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, .1, 600);
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  addEventListener('resize', resize); resize();
  const NUI = D.canh === 'nui';   // đường đèo: vách đá bên trái, cọc tiêu bên phải, thông, núi xa, sương
  const troi0 = NUI ? '#c8d4d8' : '#cfe0e8';
  scene.background = new THREE.Color(troi0); scene.fog = new THREE.Fog(troi0, NUI ? 40 : 60, NUI ? 220 : 320); scene.userData.fogK = renderer.xhQ === 0 ? .75 : 1; scene.fog.near *= scene.userData.fogK; scene.fog.far *= scene.userData.fogK;   // đồ hoạ Thấp: sương gần hơn → ít ô cảnh phải vẽ
  const hemi = new THREE.HemisphereLight('#fff6e0', '#6a7a48', 1.4); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffe8c0', 2.2); sun.position.set(-40, 60, 20); scene.add(sun);

  const chars = await loadChars(), byId = Object.fromEntries(chars.map((c) => [c.id, c]));
  for (const [k, v] of Object.entries({ ...PHU_TRAM, ...(D.phu || {}) })) byId[k] = { id: k, ...v };
  const names = Object.fromEntries(Object.values(byId).map((c) => [c.n, c.id])); Object.assign(names, D.ten_noi || {});

  /* ---- tim đường: mẫu mỗi mét ---- */
  const curve = new THREE.CatmullRomCurve3(D.tim.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const L = curve.getLength(), N = Math.ceil(L), P = curve.getSpacedPoints(N);
  const T = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)]; return new THREE.Vector3(b.x - a.x, 0, b.z - a.z).normalize(); });
  const Nr = T.map((t) => new THREE.Vector3(-t.z, 0, t.x));   // pháp tuyến phải
  // nội suy giữa 2 điểm mẫu để xe đi mượt (không nhảy từng mét)
  const seg = (s) => { s = Math.max(0, Math.min(N, s)); const i = Math.min(N - 1, Math.floor(s)); return [i, s - i]; };
  const at = (s, lat = 0) => { const [i, f] = seg(s); return P[i].clone().lerp(P[i + 1], f).addScaledVector(Nr[i].clone().lerp(Nr[i + 1], f), lat); };
  const yawAt = (s) => { const [i, f] = seg(s); const t = T[i].clone().lerp(T[i + 1], f); return Math.atan2(t.x, t.z); };
  const nearest = (pos, hint) => { hint = Math.round(hint); let best = hint, bd = 1e9; for (let i = Math.max(0, hint - 40); i <= Math.min(N, hint + 40); i++) { const d = (P[i].x - pos.x) ** 2 + (P[i].z - pos.z) ** 2; if (d < bd) { bd = d; best = i; } }
    // chiếu lên đoạn kề để lấy s lẻ
    const i = Math.min(N - 1, best), dx = P[i + 1].x - P[i].x, dz = P[i + 1].z - P[i].z, l2 = dx * dx + dz * dz || 1;
    let f = ((pos.x - P[i].x) * dx + (pos.z - P[i].z) * dz) / l2;
    if (f < 0 && i > 0) { const j = i - 1, ex = P[i].x - P[j].x, ez = P[i].z - P[j].z; return j + Math.max(0, Math.min(1, ((pos.x - P[j].x) * ex + (pos.z - P[j].z) * ez) / (ex * ex + ez * ez || 1))); }
    return i + Math.max(0, Math.min(1, f)); };
  const latOf = (pos, s) => { const c = at(s), [i, f] = seg(s), n = Nr[i].clone().lerp(Nr[i + 1], f); return (pos.x - c.x) * n.x + (pos.z - c.z) * n.z; };
  const sOf = (k) => k * L;
  const sB = D.bien != null ? Math.floor(sOf(D.bien)) : N + 1;   // D.bien: hết đèo, ra đồng cát ven biển (biển bên phải)

  /* ---- cảnh ---- */
  const field = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ map: texField(NUI), roughness: 1 })); field.rotation.x = -Math.PI / 2; scene.add(field);
  const strip = (w, y, mat, vRep, i0 = 0, i1 = N, lat0 = 0) => {
    const pos = [], uv = [], idx = [];
    for (let i = i0; i <= i1; i++) { for (const sd of [-1, 1]) { const p = P[i].clone().addScaledVector(Nr[i], lat0 + sd * w / 2); pos.push(p.x, y, p.z); uv.push(sd < 0 ? 0 : 1, i / vRep); } if (i > i0) { const a = (i - 1 - i0) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    if (g.attributes.normal.getY(0) < 0) { for (let k = 0; k < idx.length; k += 3) [idx[k + 1], idx[k + 2]] = [idx[k + 2], idx[k + 1]]; g.setIndex(idx); g.computeVertexNormals(); }   // mặt úp xuống thì lật lại cho thấy từ trên
    const m = new THREE.Mesh(g, mat); scene.add(m); return m;
  };
  strip(10, .02, M('#a89070'));
  strip(7, .04, new THREE.MeshStandardMaterial({ map: texRoad(), roughness: .95 }), 7);
  const dash = new THREE.InstancedMesh(new THREE.BoxGeometry(.15, .02, 3), M('#f2ede0'), Math.ceil(N / 8)); let di = 0;
  for (let s = 4; s < N; s += 8) { const p = at(s), m = new THREE.Matrix4().makeRotationY(yawAt(s)).setPosition(p.x, .05, p.z); dash.setMatrixAt(di++, m); } dash.count = di; scene.add(dash);
  // cây + cột điện, tránh đường (kể cả đoạn cong)
  const farRoad = (x, z, min) => { for (let i = 0; i <= N; i += 6) if ((P[i].x - x) ** 2 + (P[i].z - z) ** 2 < min * min) return false; return true; };
  const tops = new THREE.InstancedMesh(NUI ? new THREE.ConeGeometry(1.5, 3.6, 6) : new THREE.IcosahedronGeometry(1.8, 0), M(NUI ? '#2f5a34' : '#4e7a38'), 900), trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.15, .22, 2.4, 5), M('#6a4a30'), 900); let ti = 0;
  for (let s = 0; s < N && ti < 900; s += 7) for (const sd of [-1, 1]) {
    if (rnd() < .35 || (NUI && sd < 0 && rnd() < .7) || (s > sB - 20 && (sd > 0 || rnd() < .8))) continue; const off = sd * ((NUI && sd < 0 ? 14 : 9) + rnd() * 60), p = at(s, off); if (!farRoad(p.x, p.z, 8)) continue;
    const k = .8 + rnd() * .7, m = new THREE.Matrix4().compose(new THREE.Vector3(p.x, 1.2 * k, p.z), new THREE.Quaternion(), new THREE.Vector3(k, k, k)); trunks.setMatrixAt(ti, m);
    m.compose(new THREE.Vector3(p.x, 3.2 * k, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd() * 3, 0)), new THREE.Vector3(k, k * 1.2, k)); tops.setMatrixAt(ti++, m);
  }
  tops.count = trunks.count = ti; scene.add(tops, trunks);
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.12, .16, 7, 6), M('#9a968e'), Math.ceil(N / 45)); let pi = 0;
  for (let s = 10; s < N; s += 45) { const p = at(s, 5.8); poles.setMatrixAt(pi++, new THREE.Matrix4().setPosition(p.x, 3.5, p.z)); } poles.count = pi; scene.add(poles);

  if (D.bien != null) {
    const i0 = Math.max(0, sB - 30);
    strip(260, .012, M('#e2d2a2'), 1, i0, N);                                                   // cát
    strip(900, .016, new THREE.MeshStandardMaterial({ color: '#3f86a8', roughness: .25, metalness: .1 }), 1, sB + 20, N, 48 + 450);   // biển
    strip(5, .02, M('#f4f2ec'), 1, sB + 20, N, 48);                                             // bọt sóng mép nước
    strip(10, .014, M('#d4c08c'), 1, sB + 20, N, 42);                                           // cát ướt
  }
  if (NUI) {   // vách đá bên trái (mỗi 5 m một khối), cọc tiêu trắng đỏ bên phải, núi xa hai bên
    const nv = Math.ceil(N / 5), vach = new THREE.InstancedMesh(new THREE.BoxGeometry(5.4, 1, 3), M('#7a7268'), nv), mt = new THREE.Matrix4(); let vi = 0;
    const tS = D.moc.filter((m) => m.loai === 'tram').map((m) => sOf(m.at));   // chừa khoảng vách cho trạm dọc đường (tiệm dựng ở lề trái)
    for (let s = 0; s < Math.min(N, sB); s += 5) { if (tS.some((t) => Math.abs(s - t) < 14)) continue; const p = at(s, -7.6), h = 6 + Math.sin(s * .07) * 2.5 + Math.sin(s * .23) * 1.2; mt.compose(new THREE.Vector3(p.x, h / 2, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yawAt(s), 0)), new THREE.Vector3(1, h, 1 + (s % 15) / 15)); vach.setMatrixAt(vi++, mt); }
    vach.count = vi; scene.add(vach);
    const nc = Math.ceil(N / 10), coc = new THREE.InstancedMesh(new THREE.BoxGeometry(.18, .8, .18), M('#f2ede0'), nc), dau = new THREE.InstancedMesh(new THREE.BoxGeometry(.2, .2, .2), M('#c8141d'), nc); let ci = 0;
    for (let s = 5; s < Math.min(N, sB); s += 10) { const p = at(s, 4.3); coc.setMatrixAt(ci, mt.makeTranslation(p.x, .4, p.z)); dau.setMatrixAt(ci++, mt.makeTranslation(p.x, .85, p.z)); }
    coc.count = dau.count = ci; scene.add(coc, dau);
    const nui = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 6), M('#5a7a6a'), 60); let ni = 0;
    for (let s = 0; s < Math.min(N, sB) && ni < 60; s += N / 30) for (const sd of [-1, 1]) { const p = at(s, sd * (110 + rnd() * 120)), h = 40 + rnd() * 50; nui.setMatrixAt(ni++, mt.compose(new THREE.Vector3(p.x, h / 2 - 2, p.z), new THREE.Quaternion(), new THREE.Vector3(h * .9, h, h * .9))); }
    nui.count = ni; scene.add(nui);
  }
  const place = (g, s, lat, faceBack = true) => { const p = at(s, lat); g.position.set(p.x, 0, p.z); g.rotation.y = yawAt(s) + (faceBack ? Math.PI : 0); scene.add(g); return g; };
  const actors = [];
  const actor = (id, s, lat, rot = Math.PI) => { const a = new Actor(id, byId[id], scene); const p = at(s, lat); a.root.position.set(p.x, 0, p.z); a.root.rotation.y = yawAt(s) + rot; actors.push(a); return a; };
  let tramS = null, vaS = null, ba = null, chuva = null, tramO = null;
  for (const m of D.moc) {
    const s = sOf(m.at);
    if (m.loai === 'vat' && !m.chu) place(buildProp(m.vat).g, s + 25, m.ben * 9);
    if (m.loai === 'vat' && m.chu) {   // pano tự vẽ chữ (m.chu = các dòng, m.mau = [nền, chữ])
      const g = new THREE.Group(); for (const x of [-2.2, 2.2]) box(.2, 4, .2, M('#5a5a5e'), x, 2, 0, g);
      const pn = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.6), new THREE.MeshBasicMaterial({ map: signTex(m.chu, ...(m.mau || ['#2f9e4e', '#ffd23a']), 512, 240), side: THREE.DoubleSide })); pn.position.set(0, 4, .12); g.add(pn);
      place(g, s + 25, m.ben * 9);
    }
    if (m.loai === 'betong') {   // từ đây tới đích: đường bê tông mới sáng màu + bia đá "Tập đoàn V tài trợ"
      const i0 = Math.floor(s); strip(7.2, .05, M('#a29e94', .9), 7, i0, N); place(buildProp('biaV').g, s + 6, 6.2);
    }
    if (m.loai === 'ruong') {   // ruộng bậc thang bên phải: các bậc xanh / nước, cao dần ra xa
      const ib = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M('#7ab04a'), 400), iw = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .02, 1), M('#9ac8d8', .2), 400), mt = new THREE.Matrix4(); let n = 0, w = 0;
      for (let q = s - 20; q < N; q += 14) for (let b = 0; b < 12 && n < 400; b++) { const p = at(q, 10 + b * 6), h = .4 + b * 1.6, r = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yawAt(q), 0)); ib.setMatrixAt(n++, mt.compose(new THREE.Vector3(p.x, h / 2, p.z), r, new THREE.Vector3(14.5, h, 6.2))); if (b % 3 === 1 && w < 400) iw.setMatrixAt(w++, mt.compose(new THREE.Vector3(p.x, h + .02, p.z), r, new THREE.Vector3(14, 1, 5.6))); }
      ib.count = n; iw.count = w; scene.add(ib, iw);
    }
    if (m.loai === 'mua') { m.lanS = s + (m.lan || 70); const g = new THREE.Group(); for (const [x, z] of [[-2, -1.5], [2, -1.5], [-2, 1.5], [2, 1.5]]) box(.15, 2.6, .15, M('#6a4a30'), x, 1.3, z, g); const mai = box(5, .1, 4, M('#7a8a90', .5), 0, 2.7, 0, g); mai.rotation.z = .08; place(g, m.lanS, 7.4); }
    if (m.loai === 'lo') {   // đường lở nửa phải: hố tối + đá vụn, cọc đỏ đầu đoạn
      m.s0 = s + 30; m.s1 = m.s0 + (m.dai || 40);
      for (let q = m.s0; q < m.s1; q += 2) { const p = at(q + 1, 2.4), h = new THREE.Mesh(new THREE.BoxGeometry(4.2, .1, 2.2), M('#2a2420')); h.position.set(p.x, .01, p.z); h.rotation.y = yawAt(q); scene.add(h); if (rnd() < .6) { const r = at(q, .3 + rnd() * .6); box(.4, .3, .4, M('#8a8278'), r.x, .15, r.z, scene); } }
      for (const sd of [.6, 2, 3.4]) { const c = at(m.s0 - 3, sd); box(.25, .7, .25, M('#e8501c'), c.x, .35, c.z, scene); }
    }
    if (m.loai === 'co') for (let k = 0; k < 6; k++) for (const sd of [-1, 1]) place(buildProp(m.vat).g, s + 10 + k * 12, sd * 5.2, false).rotation.y += Math.PI / 2;
    if (m.loai === 'cau') {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(26, 400), M('#5a8aa0', .3)); r.rotation.x = -Math.PI / 2; const p = at(s + 20); r.position.set(p.x, .03, p.z); r.rotation.z = -yawAt(s + 20) + Math.PI / 2; scene.add(r);
      for (const sd of [-1, 1]) for (let k = 0; k < 13; k++) { const q = at(s + 8 + k * 2, sd * 3.7); box(.15, .9, .15, M('#d8d4c8'), q.x, .45, q.z, scene); }
      for (const sd of [-1, 1]) { const g = new THREE.Group(); box(.12, .12, 26, M('#d8d4c8'), 0, .9, 0, g); place(g, s + 20, sd * 3.7, false); }
      place(buildProp(m.vat).g, s + 2, 6.5);
    }
    if (m.loai === 'thung_sam') {
      vaS = sOf(m.va); const g = new THREE.Group(); box(.08, 1.4, .08, M('#6a4a30'), 0, .7, 0, g);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), new THREE.MeshBasicMaterial({ map: signTex(['VÁ XE'], '#f2ede0', '#c8141d', 128, 48) })); sg.position.set(0, 1.3, .05); g.add(sg);
      place(g, vaS - 2, 5); chuva = actor('chuva', vaS + 1, 6); box(.4, .45, .4, M('#2f6e9e', .4), at(vaS + 2.5, 5.6).x, .22, at(vaS + 2.5, 5.6).z, scene);
    }
    if (m.loai === 'phanh') { m.mangS = s + (m.mang || 70); place(buildProp('mangnuoc').g, m.mangS, -5.2, false).rotation.y += Math.PI / 2; }
    if (m.loai === 'gio') { m.s0 = s + 6; m.s1 = m.s0 + (m.dai || 160); }
    if (m.loai === 'tram') {   // mỗi trạm một kiểu riêng (src/duong/tram.js): quán lá, tiệm sửa xe, cây xăng, cơm bụi
      tramS = s;   // trụ bơm (m.bom) nằm trong kiểu cay_xang
      tramO = dungTram(m, { scene, place, s, Actor, byId, actors, buildProp }); ba = tramO.ba;
    }
  }
  // cổng làng ở đích
  { const g = new THREE.Group(); for (const sd of [-1, 1]) box(.6, 4.5, .6, M('#c8b890'), sd * 5, 2.25, 0, g); box(11, .8, .7, M('#8a3a2a'), 0, 4.6, 0, g);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, .7), new THREE.MeshBasicMaterial({ map: signTex([D.dich], '#8a3a2a', '#ffcf4a', 384, 48) })); sg.position.set(0, 4.6, .36); g.add(sg); place(g, N - 15, 0, true); }
  // bối cảnh dày: nhà, cây, đồ ven đường, núi xa, mây, chim, khói, nắng đổi màu (src/duong/canh-duong.js)
  const canhUpd = dungCanh(scene, { at, yawAt, N, P, NUI, D, sOf, sun, hemi, troi0 }); let troiRuong = false;

  /* ---- đoàn xe ---- */
  const crew = D.doan.map(([drv, xe, sau], i) => {
    const b = buildProp(xe), g = b.g; scene.add(g);
    const ride = new Actor(drv, byId[drv], scene); g.add(ride.root); ride.pose = 'lai'; actors.push(ride);
    const isBagac = xe === 'bagac'; ride.root.position.set(0, .2, isBagac ? .82 : -.26);
    let back = null; if (sau) { back = new Actor(sau, byId[sau], scene); g.add(back.root); back.pose = isBagac ? 'ngoi' : 'lai'; back.root.position.set(0, isBagac ? .72 : .18, isBagac ? -.8 : -.76); actors.push(back); }
    const s0 = 12 - i * 8, lat = i ? (i % 2 ? 1.2 : -1.2) : 0;
    const p = at(s0, lat); g.position.set(p.x, 0, p.z); g.rotation.y = yawAt(s0);
    return { g, ride, back, xe, s: s0, lat, v: 0, isBagac, sau };
  });
  const me = crew[0];
  /* ---- đua (D.dua): đối thủ chạy theo tốc độ giới hạn ở cua; Phong vào cua quá nhanh mà vẫn ga thì văng ra vách ---- */
  const cong = (s) => { const i = Math.max(6, Math.min(N - 6, Math.round(s))); const a = T[i - 6], b = T[i + 6]; return Math.acos(Math.max(-1, Math.min(1, a.x * b.x + a.z * b.z))); };
  const vlim = (s) => Math.max(6.5, 15 - cong(s) * (D.dua?.cua ?? 22));
  const rivals = (D.dua?.doi || []).map(([id, xe, bonus = 0], k) => {
    const g = buildProp(xe || 'moto').g; scene.add(g); let a = null;
    if (id && byId[id]) { a = new Actor(id, byId[id], scene); g.add(a.root); a.pose = 'lai'; a.root.position.set(0, .2, -.26); actors.push(a); }
    const R = D.dua?.ruot, o = { g, a, id, s: R ? (k ? R.dau - 14 - k * 5 : R.dau) : 10 - k * 2.2, lat: R && !k ? -.6 : [-2.2, 2.2, -1.2, 1.3, -2.6, 2.6][k % 6], v: 0, bonus, name: id ? byId[id]?.n : R && !k ? 'Xe tải' : 'Đàn em' };
    const p = at(o.s, o.lat); g.position.set(p.x, 0, p.z); g.rotation.y = yawAt(o.s); return o;
  });
  // rượt (D.dua.ruot): đối thủ đầu là xe tải – ôm cua chậm hơn (ruot.cham), xa quá ruot.xa thì chạy chậm lại chờ (để người chơi đuổi kịp), sát quá thì rú ga
  const dua = { on: !!D.dua, chay: false, vang: 0, ruot: D.dua?.ruot, thay: false };
  // đồ dự phòng trong túi (xh_luu.tui): săm + bộ đồ nghề = tự thay khi thủng; can xăng = đổ khi cạn. L.xe.xang: tiệm sửa xe đổ thêm cho quãng kế tiếp
  const tuiD = () => { const T = { ...(docLuu().tui || {}) }; for (const [k, v] of Object.entries(stats.tui || {})) T[k] = Math.max(0, (T[k] || 0) + v); return T; };
  const dungTui = (k) => { stats.tui = { ...(stats.tui || {}) }; stats.tui[k] = (stats.tui[k] || 0) - 1; };
  let xangThem = 0; if (!auto) { const Lx = docLuu(); xangThem = Lx.xe?.xang || 0; if (xangThem) { delete Lx.xe.xang; ghiLuu(Lx); } }
  Object.assign(me, { yaw: yawAt(me.s), fuel: Math.min(100, D.xang + xangThem), dur: 100, flat: false, st: 'lai', steer: 0, slowT: 0, pillion: null });

  /* ---- HUD ---- */
  const hud = el('div', 'position:fixed;inset:0;pointer-events:none;font-family:inherit');
  const gauges = el('canvas', 'position:absolute;left:12px;top:12px;width:200px;height:110px', '', hud); gauges.width = 400; gauges.height = 220;
  const who = el('div', 'position:absolute;left:14px;top:126px;font-weight:800;font-size:13px;text-shadow:0 2px 0 #000a', '', hud);
  const prog = el('div', 'position:absolute;left:50%;top:14px;transform:translateX(-50%);width:min(520px,52vw);height:10px;background:#141218aa;border:2px solid #141218;border-radius:6px', '', hud);
  const dot = el('div', 'position:absolute;top:-6px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#c8141d;border:2px solid #f2ede0', '', prog);
  el('div', 'position:absolute;right:-4px;top:14px;font-size:11px;font-weight:900;color:#ffcf4a;white-space:nowrap;transform:translateX(50%)', '🏁 ' + D.dich, prog);
  const ICON = { sua: '🔧', chon: '💬', phanh: '🔥', het_cat: '⛽', gio: '💨', vat: '📢', thung_sam: '🔧', cau: '🌉', tram: '☕', co: '🚩', ruong: '🌾', day: '💪', mua: '🌧️', lo: '⚠️', vuot: '🚚' };
  for (const m of D.moc) if (ICON[m.loai]) el('div', `position:absolute;left:${m.at * 100}%;top:12px;font-size:13px;transform:translateX(-50%)`, ICON[m.loai], prog);
  const note = el('div', 'position:absolute;left:50%;top:52px;transform:translateX(-50%) rotate(-1deg);max-width:min(520px,80vw);background:#ffe680;color:#141218;font-weight:700;font-size:14px;padding:6px 12px;border-radius:2px;box-shadow:0 3px 0 #0005;display:none', '', hud);
  const choice = el('div', 'position:absolute;left:50%;bottom:130px;transform:translateX(-50%);display:none;flex-direction:column;gap:6px;pointer-events:auto', '', hud);
  const mg = el('div', 'position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);width:min(420px,90vw);background:#1f1a15f2;border:3px solid #c9a23a;border-radius:10px;padding:16px;text-align:center;display:none;pointer-events:auto', '', document.body);
  const hang = el('div', 'position:absolute;right:14px;top:40px;font-weight:900;font-size:20px;color:#ffcf4a;text-shadow:0 2px 0 #141218', '', hud);
  const toastEl = el('div', 'position:absolute;left:50%;top:38%;transform:translateX(-50%);font-size:22px;font-weight:900;color:#ffcf4a;text-shadow:0 3px 0 #141218;opacity:0;transition:opacity .3s', '', hud);
  const toast = (t) => { toastEl.textContent = t; toastEl.style.opacity = 1; clearTimeout(toast.t); toast.t = setTimeout(() => { toastEl.style.opacity = 0; }, 1800); };
  note.style.pointerEvents = 'auto'; note.onpointerdown = () => { if (duPhong) { const f = duPhong; duPhong = null; f(); } };   // chạm vào gợi ý = phím R (điện thoại)
  const hint = (t) => { note.style.display = t ? 'block' : 'none'; note.textContent = t ? '📌 ' + t : ''; };
  function drawGauges() {
    const x = gauges.getContext('2d'); x.clearRect(0, 0, 400, 220);
    const dial = (cx, val, lab, col) => {
      x.save(); x.translate(cx, 105); x.fillStyle = '#f2ede0'; x.strokeStyle = '#141218'; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 88, 0, 7); x.fill(); x.stroke();
      x.lineWidth = 4; for (let i = 0; i <= 10; i++) { const a = Math.PI * (.8 + i * .14); x.beginPath(); x.moveTo(Math.cos(a) * 74, Math.sin(a) * 74); x.lineTo(Math.cos(a) * (i % 5 ? 66 : 58), Math.sin(a) * (i % 5 ? 66 : 58)); x.stroke(); }
      x.strokeStyle = '#c8141d'; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 80, Math.PI * .8, Math.PI * .94); x.stroke();
      const a = Math.PI * (.8 + val / 100 * 1.4); x.strokeStyle = col; x.lineWidth = 7; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 62, Math.sin(a) * 62); x.stroke();
      x.fillStyle = '#141218'; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); x.font = 'bold 24px sans-serif'; x.textAlign = 'center'; x.fillText(lab, 0, 48); x.restore();
    };
    dial(100, me.fuel, 'XĂNG', '#c8141d'); dial(300, me.dur, 'XE', '#2f6e9e');
  }

  /* ---- thoại không chặn tay lái ---- */
  const dlg = $('dlg'); let talking = false, skipLine = null; dlg.addEventListener('pointerdown', () => { skipLine = true; });
  async function say(txt, { block = false } = {}) {
    while (talking) await wait(.2);
    talking = true; const items = parse(txt, names);
    for (const it of items) {
      if (it.hint) { hint(it.hint); continue; }
      if (it.opt) { await choose(it.opt); continue; }
      const c = byId[it.id]; dlg.classList.remove('hide');
      $('dFace').textContent = it.who[0]; $('dFace').style.background = HEROES[it.id]?.face || c?.look.top || '#5a5048';
      $('dName').textContent = it.who; $('dCu').textContent = it.cu ? `(${it.cu})` : ''; $('dText').textContent = it.line;
      await wait(1.6 + it.line.length * .045, () => skipLine);
      skipLine = null;
    }
    dlg.classList.add('hide'); talking = false;
  }
  function choose(opts) {
    return new Promise((res) => {
      choice.innerHTML = ''; choice.style.display = 'flex'; let done = false;
      const pickK = async (k) => { if (done) return; done = true; choice.style.display = 'none'; removeEventListener('keydown', kd); const o = opts[k]; if (o.tt) { stats.tt += o.tt; stats.ttAi[o.who] = (stats.ttAi[o.who] || 0) + o.tt; }
        dlg.classList.remove('hide'); $('dFace').textContent = 'P'; $('dFace').style.background = HEROES.phong.face; $('dName').textContent = 'Phong'; $('dCu').textContent = ''; $('dText').textContent = o.p; await wait(1.4 + o.p.length * .04);
        $('dFace').textContent = o.who[0]; $('dFace').style.background = HEROES[o.id]?.face || '#5a5048'; $('dName').textContent = o.who; $('dText').textContent = o.line.replace(/\*\((.*?)\)\*/g, '($1)'); await wait(1.6 + o.line.length * .045);
        if (o.tt) toast(`Thân thiết ${o.who} +${o.tt}`); res(); };
      opts.forEach((o, k) => { const b = el('button', 'text-align:left;font-size:15px;background:#141218dd', `<b style="color:#ffcf4a">${k + 1}</b> “${o.p}”`, choice); b.onclick = () => pickK(k); });
      const kd = (e) => { const k = +e.key - 1; if (k >= 0 && k < opts.length) pickK(k); }; addEventListener('keydown', kd);
      choose.pick = pickK; wait(8).then(() => pickK(0));
    });
  }

  /* ---- minigame bấm theo nhịp (sửa xe, sửa quạt) ---- */
  const MG = { on: false };
  function nhip({ ten, chon = null, dung = 0, lan = 3 }) {
    return new Promise((res) => {
      Object.assign(MG, { on: true, step: chon ? 'chon' : 'nhip', hit: 0, lan, x: 0, dir: 1, z0: .35, zw: .22 });
      mg.style.display = 'block';
      const render = () => {
        if (MG.step === 'chon') { mg.innerHTML = `<h3 style="margin:0 0 8px;color:#ffcf4a">${ten}</h3><p style="margin:4px 0 10px">Chọn đúng phụ tùng:</p>` + chon.map((c, k) => `<button data-k="${k}" style="margin:3px">${k + 1}. ${c}</button>`).join(''); mg.querySelectorAll('button').forEach((b) => { b.onclick = () => pick(+b.dataset.k); }); }
        else mg.innerHTML = `<h3 style="margin:0 0 8px;color:#ffcf4a">${ten}</h3><p style="margin:4px 0 10px">Bấm <b>Space / Enter / chạm</b> khi kim vào ô xanh · ${MG.hit}/${lan}</p><div id="mgBar" style="position:relative;height:26px;background:#3a3128;border:2px solid #f2ede0;border-radius:4px"><div id="mgZ" style="position:absolute;top:0;bottom:0;background:#6fbf6a"></div><div id="mgN" style="position:absolute;top:-6px;bottom:-6px;width:4px;background:#ffcf4a"></div></div>`;
      };
      const pick = (k) => { if (k === dung) { MG.step = 'nhip'; render(); } else { toast('Không phải cái này'); } };
      MG.pick = pick;
      MG.press = () => { if (MG.step !== 'nhip') return; if (MG.x >= MG.z0 && MG.x <= MG.z0 + MG.zw) { MG.hit++; MG.z0 = .1 + rnd() * .6; MG.zw = Math.max(.14, MG.zw - .03); if (MG.hit >= lan) { MG.on = false; mg.style.display = 'none'; toast('Xong!'); removeEventListener('keydown', kd); res(); return; } render(); } else { mg.style.transform = 'translate(-48%,-50%)'; setTimeout(() => { mg.style.transform = 'translate(-50%,-50%)'; }, 90); } };
      const kd = (e) => { if (['Space', 'Enter'].includes(e.code)) { e.preventDefault(); MG.press(); } else { const k = +e.key - 1; if (MG.step === 'chon' && k >= 0) pick(k); } };
      addEventListener('keydown', kd); mg.onpointerdown = (e) => { if (e.target.tagName !== 'BUTTON') MG.press(); };
      render();
    });
  }

  /* ---- điều khiển ---- */
  const held = new Set(); const keys = { ax: 0, az: 0, run: false, down: (k) => { held.add(k); onKey(k); }, up: (k) => held.delete(k) };
  addEventListener('keydown', (e) => { if (e.repeat) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); keys.down(e.code); if (e.key === '+' || e.key === '=') zoom = Math.max(.6, zoom - .1); if (e.key === '-') zoom = Math.min(1.6, zoom + .1); });
  addEventListener('keyup', (e) => keys.up(e.code));
  // góc camera để so sánh: C xoay vòng
  const CAMS = ['Sau lưng, hơi cao', 'Cao xa kiểu điện ảnh', 'Bên hông (song song)'];
  let camMode = +(new URLSearchParams(location.search).get('cam') || 0) % CAMS.length;
  const camLab = el('div', 'position:fixed;left:10px;bottom:10px;z-index:30;font:12px system-ui;color:#fff;background:#0008;padding:4px 8px;border-radius:6px;cursor:pointer', '🎥 ' + CAMS[camMode] + ' · C đổi góc'); camLab.onclick = () => onKey('KeyC');
  let zoom = 1, prompt = null, duPhong = null;   // duPhong: việc phím R (đồ dự phòng), không chặn các gợi ý khác   // prompt: { k, t, fn } – việc đang chờ bấm phím
  const ask = (k, t, fn) => { prompt = { k, t, fn }; hint(t); };
  function onKey(k) {
    if ((k === 'Space' && talking) || k === 'Enter') { skipLine = true; if (k === 'Space') return; }   // tiếp thoại: Space / Enter / bấm hộp thoại (đang thoại thì Space không phanh tay – phanh bằng S)
    if (prompt && k === prompt.k) { const p = prompt; prompt = null; p.fn(); return; }
    if (k === 'KeyR' && duPhong) { const f = duPhong; duPhong = null; f(); return; }
    if (k === 'KeyE' && me.st === 'lai' && me.v < 1 && (me.flat || me.fuel <= 0 || loCan())) dismount();
    else if (k === 'KeyE' && me.st === 'dat' && loM && !loXong) return;   // đang dắt qua đoạn lở: không lên xe giữa chừng
    else if (k === 'KeyE' && me.st === 'dat' && me.fuel > 0 && !busy) mount();
    if (k === 'KeyQ' && me.st === 'tram') swapPillion();
    if (k === 'KeyC') { camMode = (camMode + 1) % CAMS.length; camLab.textContent = '🎥 ' + CAMS[camMode] + (document.body.classList.contains('dang-choi') ? ' · chạm đổi góc' : ' · C đổi góc'); }
  }
  if (matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)) {
    const { makeTouch } = await import('../ui.js');
    document.body.classList.add('dang-choi');   // style.css chỉ hiện #touch khi body có dang-choi
    Object.assign(camLab.style, { bottom: 'auto', top: '64px', left: '50%', transform: 'translateX(-50%)', fontSize: '14px', padding: '6px 12px' }); camLab.textContent = '🎥 ' + CAMS[camMode] + ' · chạm đổi góc';   // cảm ứng: chạm nhãn để đổi góc, khỏi đè cần lái
    const lab = [['KeyE', 'Xuống<br>Vào'], ['Space', 'Phanh<br>tay'], ['KeyQ', 'Đổi<br>người'], ['Enter', 'Tiếp'], ['Digit1', '1']];
    document.querySelectorAll('#btns button').forEach((b, i) => { if (!lab[i]) { b.style.display = 'none'; return; } b.dataset.k = lab[i][0]; b.innerHTML = lab[i][1]; });   // nút thừa của trận (ăn, lệnh…) ẩn đi
    keys.down = (k) => { held.add(k); if (k === 'Digit1') choose.pick?.(0); else onKey(k); };
    makeTouch(keys, () => {});
  }
  const ga = () => held.has('KeyW') || held.has('ArrowUp') || keys.az < -.3;
  const phanh = () => held.has('KeyS') || held.has('ArrowDown') || keys.az > .3;
  const lai = () => (held.has('KeyA') || held.has('ArrowLeft') ? 1 : 0) - (held.has('KeyD') || held.has('ArrowRight') ? 1 : 0) - keys.ax;

  /* ---- trạng thái ---- */
  const stats = { t0: 0, tt: 0, do: [], van: 0, ttAi: {}, co: [] };
  const themTT = (ai, n) => { if (!n) return; stats.tt += n; stats.ttAi[ai] = (stats.ttAi[ai] || 0) + n; toast(`Thân thiết ${ai} +${n}`); };
  let busy = false, gameT = 0, speed = auto ? 3 : 1, done = false;
  const waits = [], movers = [];
  function wait(sec, until) { return new Promise((res) => waits.push({ t: gameT + sec, res, until })); }
  const loCan = () => loM && !loXong && me.s > loM.s0 - 12 && me.s < loM.s1;
  function dismount() { me.st = 'dat'; me.ride.pose = 'dat'; me.g.remove(me.ride.root); scene.add(me.ride.root); if (me.back) { me.g.remove(me.back.root); scene.add(me.back.root); me.back.pose = 'dung'; } hint(me.flat ? 'Dắt bộ (W) tới chỗ vá xe phía trước.' : `Dắt bộ (W) tới ${D.moc.find((m) => m.loai === 'tram')?.ten.toLowerCase() || 'trạm'} phía trước.`); }
  function mount() { me.st = 'lai'; scene.remove(me.ride.root); me.g.add(me.ride.root); me.ride.root.position.set(0, .2, -.26); me.ride.root.rotation.set(0, 0, 0); me.ride.pose = 'lai'; me.ride.walk = 0;
    if (me.back) { scene.remove(me.back.root); me.g.add(me.back.root); me.back.root.position.set(0, .18, -.76); me.back.root.rotation.set(0, 0, 0); me.back.pose = 'lai'; me.back.walk = 0; } hint(''); }
  // D.ngoi_sau = [id…]: Q xoay vòng người ngồi sau xe Phong; người cũ về chỗ của người mới (ngồi thùng / cầm lái ba gác)
  const gan = (c, a, vai) => { a.root.removeFromParent(); c.g.add(a.root); a.root.rotation.set(0, 0, 0); a.walk = 0;
    if (vai === 'ride') { a.root.position.set(0, .2, c.isBagac ? .82 : -.26); a.pose = 'lai'; } else { a.root.position.set(0, c.isBagac ? .72 : .18, c.isBagac ? -.8 : -.76); a.pose = c.isBagac ? 'ngoi' : (c === me ? 'dung' : 'lai'); } };
  function swapPillion() {
    if (D.ngoi_sau) {
      const ds = D.ngoi_sau; let i = ds.indexOf(me.back?.id);
      for (let n = 0; n < ds.length; n++) {
        i = (i + 1) % ds.length; const id = ds[i]; const c = crew.find((x) => x !== me && (x.ride.id === id || x.back?.id === id)); if (!c) continue;
        const vai = c.ride.id === id ? 'ride' : 'back', B = c[vai], A = me.back; if (vai === 'ride' && !A) continue;
        me.back = B; c[vai] = A; gan(me, B, 'back'); if (A) gan(c, A, vai); else c.back = null;
        if (me.st === 'tram') { B.root.visible = true; }
        toast(`${B.name} ngồi sau Phong`); break;
      }
      who.innerHTML = me.back ? `Ngồi sau: <span style="color:#ffcf4a">${me.back.name}</span>` : 'Ngồi sau: —'; return;
    }
    const bg = crew.find((c) => c.isBagac); if (!bg) return;
    if (!me.back && bg.back) { me.back = bg.back; bg.back = null; toast(`${me.back.name} ngồi sau Phong`); }
    else if (me.back && bg) { bg.back = me.back; me.back = null; toast(`${bg.back.name} về ba gác`); }
    else return;
    for (const c of [me, bg]) if (c.back) { c.back.root.removeFromParent(); c.g.add(c.back.root); c.back.root.rotation.set(0, 0, 0); c.back.root.position.set(0, c.isBagac ? .72 : .18, c.isBagac ? -.8 : -.76); c.back.pose = c.isBagac ? 'ngoi' : 'dung'; }
    who.innerHTML = me.back ? `Ngồi sau: <span style="color:#ffcf4a">${me.back.name}</span>` : 'Ngồi sau: —';
  }
  who.innerHTML = me.back ? `Ngồi sau: <span style="color:#ffcf4a">${me.back.name}</span>` : 'Ngồi sau: —';

  hienDongHo();   // đồng hồ 3 ngày (có cờ dong_ho_3_ngay)
  /* ---- mốc ---- */
  const fired = new Set(); let tramDone = false, sanXang = false, hetXang = false;
  async function trigger(m) {
    if ((m.khiChon && stats.chon !== m.khiChon) || (m.truChon && stats.chon === m.truChon)) return;   // mốc chỉ chạy khi (không) chọn người đó ở mốc 'chon'
    if (m.loai === 'loi') { await say(m.thoai); if (m.dat) stats.co.push(m.dat); return; }   // chỉ là thoại (vd. thoại thay thế khi không chọn ai)
    if (m.loai === 'sua') {   // dừng cả đoàn sửa xe: giữ E theo nhịp (MG.goi = chữ hiệu lệnh), xong thì cộng thân thiết m.tt = { tên: số }
      MG.goi = m.goi || 'SIẾT!'; await doDay(m, { ten: m.ten || 'Sửa xe', huong: m.huong, xong: m.xong || 'Sửa xong!' }); MG.goi = null;
      for (const [ai, n] of Object.entries(m.tt || {})) themTT(ai, n); ask('KeyE', 'Đi tiếp (W).', () => {}); setTimeout(() => { if (prompt?.t === 'Đi tiếp (W).') { prompt = null; hint(''); } }, 2500); return; }
    if (m.loai === 'chon') { await chonAi(m); return; }
    if (m.loai === 'noi') { const n = D.noi[m.id]; if (n.co && !docLuu().co?.[n.co]) return; await say(n.thoai); if (n.dat) stats.co.push(n.dat); if (n.tt) { stats.tt += n.tt; stats.ttAi[n.ai || 'Khải'] = (stats.ttAi[n.ai || 'Khải'] || 0) + n.tt; toast(`Trò chuyện "${n.ten}" · Thân thiết ${n.ai || 'Khải'} +${n.tt}`); } return; }
    if (m.loai === 'sau') {   // trò chuyện theo người ngồi sau xe Phong (đổi ở trạm bằng Q)
      const id = me.back?.id || '', o = m.theo[id] || m.theo['']; if (!o) return; await say(o.thoai); if (o.dat) stats.co.push(o.dat); if (o.tt) themTT(byId[id]?.n || id, o.tt);
      if (o.them && docLuu().co?.[o.them.co]) { await say(o.them.thoai); if (o.them.dat) stats.co.push(o.them.dat); if (o.them.tt) themTT(byId[id]?.n || id, o.them.tt); } return; }
    if (m.loai === 'vuot') { for (const [k, id] of (m.ai || [null]).entries()) { const g = buildProp(m.xe || 'xetai').g; scene.add(g); if (id && byId[id]) { const a = new Actor(id, byId[id], scene); g.add(a.root); a.pose = 'lai'; a.root.position.set(0, .2, -.26); actors.push(a); } movers.push({ g, s: me.s - 35 - k * 6, lat: -2.2 + (k % 2) * .9, v: Math.max(me.v, 8) + 10 }); } setTimeout(() => toast('BÍP BÍPPP!'), 900); await wait(2.5); say(m.thoai); return; }
    if (m.loai === 'betong') { say(m.thoai); return; }
    if (m.loai === 'ruong') { troiRuong = true; scene.fog.near = 90 * scene.userData.fogK; scene.fog.far = 600 * scene.userData.fogK; scene.background.set('#d8e8f0'); scene.fog.color.set('#d8e8f0'); me.slowT = 8; await say(m.thoai); return; }
    if (m.loai === 'day') { await doDay(m); return; }
    if (m.loai === 'phanh') { phanhM = m; say(m.thoai); return; }
    if (m.loai === 'het_cat') { await doCat(m); return; }
    if (m.loai === 'gio') { gioM = m; say(m.thoai); return; }
    if (m.loai === 'mua') { muaOn(true); say(m.thoai); return; }
    if (m.loai === 'lo') { loM = m; say(m.thoai); return; }
    if (m.loai === 'vat') { me.slowT = 6; say(m.thoai); return; }
    if (m.loai === 'cau' || m.loai === 'co') { say(m.thoai); return; }
    if (m.loai === 'thung_sam') { me.flat = true; say(m.thoai).then(() => { const T = tuiD(); if (T.sam > 0 && T.do_nghe > 0 && me.flat) { duPhong = thaySam; hint(`R / chạm vào đây: tự thay săm dự phòng (còn ${T.sam} săm) – hoặc dắt tới chỗ vá`); } }); return; }
  }
  /* ---- chọn người chạy cùng (m.ds = [{ id, p: chữ nút, tt, dat, thoai }]): dừng xe, bấm 1–n; người được chọn → stats.chon ---- */
  async function chonAi(m) {
    busy = true; me.v = 0; if (m.thoai) await say(m.thoai);
    const ds = m.ds.filter((o) => !o.co || docLuu().co?.[o.co]);
    const k = await new Promise((res) => {
      choice.innerHTML = ''; choice.style.display = 'flex'; let done = false;
      const pick = (i) => { if (done) return; done = true; choice.style.display = 'none'; removeEventListener('keydown', kd); res(i); };
      el('div', 'font-size:14px;color:#f2ede0;margin-bottom:4px', m.hoi || 'Chọn người chạy cùng', choice);
      ds.forEach((o, i) => { const b = el('button', 'text-align:left;font-size:15px;background:#141218dd', `<b style="color:#ffcf4a">${i + 1}</b> ${o.p}`, choice); b.onclick = () => pick(i); });
      const kd = (e) => { const i = +e.key - 1; if (i >= 0 && i < ds.length) pick(i); }; addEventListener('keydown', kd);
      wait(12).then(() => pick(0));
    });
    const o = ds[k]; stats.chon = o.id; busy = false; await say(o.thoai); if (o.dat) stats.co.push(o.dat); themTT(byId[o.id]?.n || o.id, o.tt);
  }
  /* ---- đẩy ba gác lên dốc: giữ E khi Hùng rồ ga (đèn 🔊), buông thì xe lùi ---- */
  async function doDay(m, o = {}) {
    busy = true; me.v = 0; if (!o.boThoai) await say(m.thoai);
    await new Promise((res) => {
      Object.assign(MG, { on: true, step: 'day', k: 0, gam: false, gt: 0, res }); mg.style.display = 'block';
      mg.innerHTML = `<h3 style="margin:0 0 8px;color:#ffcf4a">${o.ten || 'Đẩy ba gác lên dốc'}</h3><p style="margin:4px 0 10px">${o.huong || 'Giữ <b>E</b> (nút Xuống/Vào) <b>khi Hùng rồ ga 🔊</b>. Buông là xe lùi.'}</p><div id="mgGa" style="font-size:22px;font-weight:900;height:30px"></div><div style="position:relative;height:22px;background:#3a3128;border:2px solid #141218;border-radius:6px;overflow:hidden"><i id="mgDay" style="position:absolute;left:0;top:0;bottom:0;width:0;background:#6fbf6a"></i></div>`;
    });
    mg.style.display = 'none'; MG.on = false; toast(o.xong || 'Lên được dốc!'); await say(m.thoai_xong); busy = false;
  }
  /* ---- đổ đèo nóng phanh: phanh yếu dần tới máng nước; tấp vào (E) dội nước (giữ E theo nhịp xèo); chạy qua máng thì phanh cháy ---- */
  let phanhM = null, gioM = null, catM = null;
  async function doPhanh(m) {
    m.xong = true; me.v = 0; MG.goi = 'XÈO XÈO – DỘI!';
    await doDay({ thoai_xong: m.thoai_xong }, { boThoai: true, ten: 'Dội nước làm mát phanh', huong: 'Giữ <b>E</b> dội nước <b>khi bánh còn xèo khói 🔥</b>. Dội lúc nguội là phí nước.', xong: 'Phanh nguội rồi!' });
    MG.goi = null; me.dur = Math.min(100, me.dur + 5); ask('KeyE', 'Phanh nguội – đi tiếp (W).', () => {}); setTimeout(() => { if (prompt?.t.startsWith('Phanh nguội')) { prompt = null; hint(''); } }, 2500);
  }
  /* ---- hết xăng giữa đường cát: Vy chạy đi gọi, cả đoàn đẩy xe trên cát (W, chậm); Vy quay lại với can xăng ---- */
  async function doCat(m) {
    catM = m; m.t0 = gameT; me.fuel = 0; busy = true; await wait(.6); if (me.st === 'lai') dismount(); await say(m.thoai); busy = false;
    const vyC = crew.find((c) => c.ride.id === 'vy' || c.back?.id === 'vy'), vyA = vyC && (vyC.ride.id === 'vy' ? vyC.ride : vyC.back);
    if (vyA) { vyA.root.visible = false; const r = new Actor('vy', byId.vy, scene); r.pose = 'dung'; r.walk = 1; actors.push(r); m.chay = { a: r, s: me.s + 2, v: 6.5 }; }
    hint('Đẩy xe trên cát (W) – cát lún, đi chậm. Vy đang chạy đi gọi người.');
    await wait(m.cho || 40); m.ve = true;
    if (m.chay) { m.chay.v = -7; m.chay.s = me.s + 60; }
    await wait(m.chay ? 8 : 0, () => m.chay && m.chay.s < me.s + 2.5);
    if (m.chay) { scene.remove(m.chay.a.root); actors.splice(actors.indexOf(m.chay.a), 1); vyA.root.visible = true; m.chay = null; }
    busy = true; me.v = 0; await say(m.thoai_xong); me.fuel = m.xang || 40; stats.tui = { ...(stats.tui || {}) }; toast('Nhận: Can xăng ×2 (đã đổ)'); busy = false; catM = null;
    ask('KeyE', 'Đổ xăng xong – lên xe (E).', mount);
  }
  /* ---- mưa rừng: hạt mưa quanh máy quay, trời tối, đường trơn; tấp vào lán (E) chờ tạnh ---- */
  const muaG = new THREE.BufferGeometry(), muaP = new Float32Array(1800 * 3); for (let i = 0; i < muaP.length; i++) muaP[i] = (rnd() - .5) * 40;
  muaG.setAttribute('position', new THREE.BufferAttribute(muaP, 3));
  const mua = new THREE.Points(muaG, new THREE.PointsMaterial({ color: '#c8d8e8', size: .09, transparent: true, opacity: .7 })); mua.visible = false; scene.add(mua);
  let muaM = null, loM = null, loXong = false;
  function muaOn(on) { mua.visible = on; muaM = on ? D.moc.find((m) => m.loai === 'mua') : null; const c = on ? '#6a7480' : troi0; scene.background.set(c); scene.fog.color.set(c); scene.fog.far = on ? 120 : (NUI ? 220 : 320); hemi.intensity = on ? .8 : 1.4; sun.intensity = on ? .7 : 2.2; }
  async function doLan(m) {
    busy = true; me.v = 0; m.daTru = true; hint(''); await say(m.thoai_lan); muaOn(false); toast('Tạnh mưa'); busy = false; hint('Tạnh rồi – đi tiếp (W).'); setTimeout(() => hint(''), 3000);
  }
  async function thaySam() {   // săm dự phòng + bộ đồ nghề ông Bảy: thay ngay tại chỗ
    if (!me.flat || busy) return; busy = true; me.v = 0; if (me.st === 'lai') dismount(); hint('');
    await nhip({ ten: 'Thay săm', chon: ['Săm', 'Bugi', 'Xích', 'Má phanh'], dung: 0 }); dungTui('sam'); me.flat = false; stats.tuThay = (stats.tuThay || 0) + 1;
    toast('Đã thay săm dự phòng'); busy = false; ask('KeyE', 'Lên xe (E) đi tiếp.', mount);
  }
  async function doVa(m) {
    busy = true; if (me.st === 'lai') dismount(); hint(''); await say(m.thoai_va);
    await nhip({ ten: 'Vá săm', chon: ['Săm', 'Bugi', 'Xích', 'Má phanh'], dung: 0 });
    me.flat = false; duPhong = null; me.dur = Math.min(100, me.dur + 10); stats.van++;
    await say(m.thoai_xong); busy = false; ask('KeyE', 'Lên xe (E) đi tiếp.', mount);
  }
  async function doTram(m) {
    busy = true; me.st = 'tram'; me.v = 0; hint('');
    if (me.ride.root.parent === me.g) { me.g.remove(me.ride.root); scene.add(me.ride.root); }
    const p = at(tramS, -4.4); me.ride.root.position.set(p.x, 0, p.z); me.ride.root.rotation.y = yawAt(tramS) - Math.PI / 2; me.ride.pose = 'dung'; me.ride.walk = 0;
    if (tramO?.ghe.length) {   // cả đoàn xuống xe vào quán ngồi (lái trước, người sau sau); lên đường thì về lại xe
      const ai = [me, ...crew.filter((c) => c !== me)].flatMap((c) => [c.ride, c.back]).filter(Boolean);
      ai.forEach((a, i) => { const gh = tramO.ghe[i]; if (!gh) return; a.root.removeFromParent(); scene.add(a.root); a.root.position.set(gh.p.x, gh.y, gh.p.z); a.root.rotation.set(0, gh.yaw, 0); a.pose = gh.pose; a.walk = 0; a.root.visible = true; });
      ai.forEach((a) => { if (a.pose !== 'ngoi' || !a.root.visible) return; const { x, z } = a.root.position; if (!coChoNgoi(scene, x, z, ai.map((o) => o.root))) { a.root.position.y = 0; datGhe(scene, x, z, a.root.rotation.y, Math.round(x * 5 + z * 3)); } });   // ngồi mà dưới không có ghế → khúc gỗ / đá (render/ghe-ngoi.js)
    }
    await say(m.vao);
    if (m.mam) {   // mâm cơm góp: mỗi món còn trong túi → một câu của người mang món đó (không mất đồ)
      const T = { ...(docLuu().tui || {}) }; for (const [k, v] of Object.entries(stats.tui || {})) T[k] = (T[k] || 0) + v;
      const co = m.mam.filter((x) => !x.mon || T[x.mon] > 0); if (co.length) { hint('Mâm cơm góp: bày những món còn trong túi.'); await say(co.map((x) => x.thoai).join('\n')); }
    }
    await nhip(m.viec || { ten: 'Sửa quạt cho bà', lan: 3 }); tramO?.xong(); if (m.viec2) { await say(m.giua); await nhip(m.viec2); } await say(m.xong);
    if (m.qm_can != null) { const du = (docLuu().qm || 0) >= m.qm_can; await say(du ? m.du : m.thieu); const ds = du ? m.tui_du : m.tui_thieu; stats.tui = { ...(stats.tui || {}) }; for (const [k, v] of Object.entries(ds || {})) stats.tui[k] = (stats.tui[k] || 0) + v; await say(m.sau); }
    if (m.tui) { stats.tui = { ...(stats.tui || {}) }; for (const [k, v] of Object.entries(m.tui)) stats.tui[k] = (stats.tui[k] || 0) + v; }
    if (m.sua_phanh) me.dur = Math.min(100, me.dur + m.sua_phanh);
    if (m.xang_day) { me.fuel = Math.max(me.fuel, m.xang_day); toast('Đổ đầy bình'); }
    stats.do.push(...(m.do || [])); if (m.do?.length) toast('Nhận: ' + m.do[0]);
    if (me.fuel < 25) { await say(m.xang); me.fuel = Math.min(100, me.fuel + m.them_xang); } else hint('Q: đổi người ngồi sau · E: lên đường.');
    tramDone = true; busy = false;
    ask('KeyE', 'Q: đổi người ngồi sau · E: lên đường.', () => {
      for (const c of crew) if (c !== me) for (const vai of ['ride', 'back']) if (c[vai] && c[vai].root.parent === scene) gan(c, c[vai], vai);
      mount(); me.st = 'lai'; });
  }

  /* ---- vòng lặp ---- */
  const cam = { p: new THREE.Vector3(), l: new THREE.Vector3() }; let last = performance.now();
  const fw = new THREE.Vector3();
  function physics(dt) {
    const inDat = me.st === 'dat';
    if (me.st === 'tram') { me.v = 0; return; }
    const lat = latOf(me.g.position, me.s), off = Math.abs(lat) > 3.7;
    let vmax = inDat ? (catM ? 1.7 : 2.8) : (D.dua?.vmax || 13.5) * (me.dur < 30 ? .8 : 1) * (me.flat ? .3 : 1) * (off ? .45 : 1) * (me.slowT > 0 ? .65 : 1);
    if (!inDat && me.fuel <= 0) vmax = 0;
    if (busy) vmax = 0;
    me.slowT -= dt;
    let a = ga() && vmax > 0 ? (inDat ? 6 : 3.4) * Math.max(0, 1 - me.v / vmax) : -.7;
    if (phanh()) a = -8; if (held.has('Space') && !talking) a = -12; if (me.v > vmax) a = Math.min(a, -5);
    if (dua.on && !dua.chay) a = -8;
    if (mua.visible && !inDat && a < -3) a *= .45;   // mưa: phanh ăn kém
    if (phanhM && !phanhM.xong && !inDat && a < -3) a *= .4;   // phanh nóng: bóp không ăn
    me.v = Math.max(0, me.v + a * dt);
    if (dua.on && dua.chay && !inDat && ga() && me.v > vlim(me.s + 4) + 1.2 && dua.vang <= 0) { me.v *= .45; dua.vang = 1.2; me.dur = Math.max(0, me.dur - 4); toast('VĂNG RA VÁCH! Vào cua phải nhả ga'); stats.vang = (stats.vang || 0) + 1; }
    dua.vang -= dt;
    if (loM && !loXong && !inDat && me.s > loM.s0 - 7 && me.s < loM.s1) { me.v = 0; if (me.s > loM.s0 - 5) { const c = at(loM.s0 - 7, latOf(me.g.position, me.s)); me.g.position.set(c.x, 0, c.z); } }   // đường lở: không cho chạy xe qua
    me.steer += (lai() - me.steer) * Math.min(1, dt * (mua.visible && !inDat ? 4 : 8));
    me.yaw += me.steer * (inDat ? 1.4 : 1.25) * Math.min(1, me.v / 3 + (inDat ? .6 : 0)) * dt;
    if (me.flat && !inDat) me.yaw += Math.sin(gameT * 13) * .12 * dt * me.v;
    fw.set(Math.sin(me.yaw), 0, Math.cos(me.yaw)); me.g.position.addScaledVector(fw, me.v * dt);
    if (gioM && !inDat && me.s > gioM.s0 && me.s < gioM.s1) {   // gió biển thổi ngang: đẩy xe về phía phải (biển), từng cơn
      gioM.w = (gioM.luc || 2.4) * (.55 + .45 * Math.sin(gameT * 1.1)) * (.7 + .3 * Math.sin(gameT * 3.7)); const [i] = seg(me.s);
      me.g.position.addScaledVector(Nr[i], gioM.w * dt * Math.min(1, me.v / 4 + .3)); me.yaw -= gioM.w * .02 * dt;
    }
    // không cho ra xa đường quá 30 m
    if (Math.abs(lat) > 30) { const c = at(me.s); me.g.position.lerp(c, .02); }
    me.s = nearest(me.g.position, me.s);
    if (me.fuel <= 0 && !catM && !busy && !duPhong && me.st === 'lai' && tuiD().can_xang > 0) { hint('Cạn xăng! R / chạm vào đây: đổ can xăng dự phòng'); duPhong = () => { if (me.fuel > 0) return; dungTui('can_xang'); me.fuel = 40; toast('Đổ can xăng dự phòng +40'); stats.doCan = (stats.doCan || 0) + 1; hint(''); }; }
    if (!inDat) { me.fuel = Math.max(0, me.fuel - D.hao * me.v * dt * (me.back ? 1.15 : 1)); if (off) me.dur = Math.max(0, me.dur - me.v * dt * .06); }
    me.g.rotation.set(0, me.yaw, -me.steer * Math.min(1, me.v / 13) * .32 + (off ? Math.sin(gameT * 30) * .02 : 0));
    if (inDat) { me.ride.root.position.copy(me.g.position).addScaledVector(new THREE.Vector3(-fw.z, 0, fw.x), -.7); me.ride.root.rotation.y = me.yaw; me.ride.walk = me.v > .2 ? 1 : 0;
      if (me.back) { me.back.root.position.copy(me.g.position).addScaledVector(new THREE.Vector3(-fw.z, 0, fw.x), .8).addScaledVector(fw, -.6); me.back.root.rotation.y = me.yaw; me.back.walk = me.v > .2 ? 1 : 0; } }
  }
  function convoy(dt) {
    crew.forEach((c, i) => {
      if (!i) return;
      const chat = talking && c.ride.id === 'khai' && me.st === 'lai' && me.v > 3;
      const tgt = chat ? me.s - 1.5 : me.s - 8 * i, wantLat = chat ? Math.max(-2.6, Math.min(2.6, latOf(me.g.position, me.s) + 2)) : loM && c.s > loM.s0 - 10 && c.s < loM.s1 + 5 ? -2.2 : (i % 2 ? 1.2 : -1.2);
      const want = Math.max(0, Math.min(15, (me.st === 'lai' ? me.v : 0) + (tgt - c.s) * .8));
      c.v += Math.sign(want - c.v) * Math.min(Math.abs(want - c.v), 5 * dt); c.s = Math.min(c.s + c.v * dt, chat ? me.s + 2 : me.s - 3.5 - (i - 1) * 2);
      c.lat += (wantLat - c.lat) * Math.min(1, dt * 1.5);
      const p = at(c.s, c.lat); c.g.position.set(p.x, 0, p.z); c.g.rotation.set(0, yawAt(c.s) + (wantLat - c.lat) * -.15, 0);
    });
  }
  function events() {
    const k = me.s / N;
    for (const m of D.moc) {
      const key = m.at; if (fired.has(key) || k < m.at) continue;
      if (m.loai === 'tram' || (m.loai === 'noi' && talking)) continue;
      fired.add(key); trigger(m);
    }
    // mưa: tới gần lán thì nhắc tấp vào; đi quá lán 200 m thì tự tạnh (xe mòn thêm)
    if (muaM && !muaM.daTru && !busy && Math.abs(me.s - muaM.lanS) < 12 && !prompt) ask('KeyE', 'E: tấp vào mái lán trú mưa.', () => doLan(muaM));
    if (muaM && !muaM.daTru && me.s > muaM.lanS + 200) { muaM.daTru = true; muaOn(false); me.dur = Math.max(0, me.dur - 12); toast('Ướt sũng – phanh mòn thêm'); }
    if (prompt && prompt.t.includes('mái lán') && muaM && Math.abs(me.s - muaM.lanS) > 16) { prompt = null; hint(''); }
    // đường lở: dừng trước đoạn lở → xuống dắt; dắt mà lệch ra mép phải là làm lại
    if (loM && !loXong) {
      if (me.st === 'lai' && me.s > loM.s0 - 9 && !fired.has('lo-dung')) { fired.add('lo-dung'); hint('Đường lở! Xuống xe (E), dắt sát vách bên TRÁI – đi chậm, không chạm mép.'); }
      if (me.st === 'dat' && me.s > loM.s0 && me.s < loM.s1 && latOf(me.g.position, me.s) > (loM.mep ?? -.2)) { const c = at(loM.s0 - 3, -2.4); me.g.position.set(c.x, 0, c.z); me.yaw = yawAt(loM.s0); me.s = loM.s0 - 3; me.v = 0; toast('Sát mép vực! Làm lại'); stats.loLai = (stats.loLai || 0) + 1; }
      if (me.st === 'dat' && me.s > loM.s1 + 2) { loXong = true; busy = true; say(loM.thoai_xong).then(() => { busy = false; ask('KeyE', 'Qua rồi – lên xe (E).', mount); }); }
    }
    // phanh nóng: tới máng nước thì mời tấp vào; chạy quá 50 m thì phanh cháy
    if (phanhM && !phanhM.xong) {
      if (!busy && Math.abs(me.s - phanhM.mangS) < 14 && !prompt) ask('KeyE', 'E: tấp vào máng nước, dội nước làm mát phanh.', () => doPhanh(phanhM));
      if (prompt?.t.includes('máng nước') && Math.abs(me.s - phanhM.mangS) > 18) { prompt = null; hint(''); }
      if (me.s > phanhM.mangS + 50) { phanhM.xong = true; me.dur = Math.max(0, me.dur - 15); toast('Phanh cháy – mòn thêm'); say(phanhM.thoai_chay || ''); }
    }
    if (gioM && !gioM.het && me.s > gioM.s1) { gioM.het = true; hang.textContent = ''; say(gioM.thoai_xong || ''); }
    if (gioM && !gioM.het && me.s > gioM.s0) hang.textContent = (gioM.w || 0) > 1.8 ? '💨 GIÓ MẠNH →  lái ngược sang trái' : '💨 gió →';
    // vá xe
    const mv = D.moc.find((m) => m.loai === 'thung_sam');
    if (mv && me.flat && !busy && (me.st === 'dat' || me.v < 4) && Math.abs(me.s - vaS) < 9 && !prompt) ask('KeyE', 'E: nhờ chú vá xe.', () => doVa(mv));
    // trạm
    const mt = D.moc.find((m) => m.loai === 'tram');
    if (mt && !tramDone && !busy && me.s > tramS - 60 && me.s < tramS - 45 && !fired.has('baotram')) { fired.add('baotram'); hint(`${mt.ten} phía trước – dừng nghỉ (E khi tới nơi).`); me.slowT = 5; }
    if (mt && !tramDone && !busy && Math.abs(me.s - tramS) < 14 && !prompt) ask('KeyE', `E: vào ${mt.ten}.`, () => doTram(mt));
    if (prompt && prompt.t.includes(mt?.ten) && Math.abs(me.s - tramS) > 18) { prompt = null; hint(''); }
    // hết xăng
    if (me.fuel <= 0 && me.st === 'lai' && !hetXang && !catM) { hetXang = true; if (tramDone || me.s > tramS + 20) { sanXang = true; say(D.het_xang_sau_tram).then(() => { me.fuel = 25; hetXang = false; }); } else say(D.het_xang); }
    if (!tramDone && tramS && me.s > tramS + 20 && me.fuel <= 0 && !sanXang && !catM) { sanXang = true; say(D.het_xang_sau_tram).then(() => { me.fuel = 25; me.st === 'dat' && mount(); }); }
    if (dua.ruot && dua.chay && !done) {
      if (!dua.thay && me.s > N * dua.ruot.lo && dua.gap < dua.ruot.xa) { dua.thay = true; stats.co.push(...(dua.ruot.co || [])); say(dua.ruot.thay); }
      if (me.s >= N * .97 || rivals[0].s >= N * .99) { done = true; ketDua(true); }
    }
    else if (dua.on && dua.chay && !done) { const sam = rivals[0]; if (sam && sam.s >= N * .97 && !dua.thua && me.s < N * .97) { dua.thua = true; toast(`${sam.name} về nhất!`); } if (me.s >= N * .97) { done = true; ketDua(!dua.thua); } }
    else if (k > .985 && !done) finish();
  }
  async function ketDua(thang) {
    busy = true; hint(''); stats.thang = thang;
    if (dua.ruot) { if (!dua.thay) { stats.co.push(...(dua.ruot.co || [])); await say(dua.ruot.thay); } $('banner').textContent = dua.ruot.banner; $('banner').style.color = '#e0dcd4'; $('banner').classList.add('on'); await wait(1.5); $('banner').classList.remove('on'); await say(D.dua.thang); done = false; finish(); return; }
    stats.co.push(thang ? 'thang_dua_sam' : 'thua_sam');
    $('banner').textContent = thang ? 'VỀ NHẤT!' : 'VỀ SAU SẤM'; $('banner').style.color = thang ? '#ffcf4a' : '#e0dcd4'; $('banner').classList.add('on');
    await wait(1.5); $('banner').classList.remove('on'); await say(thang ? D.dua.thang : D.dua.thua); done = false; finish();
  }
  function finish() {
    done = true; if (tramS != null) me.st = 'tram'; else busy = true; hint('');
    { const Lu = docLuu(); Lu.tt ??= {}; Lu.co ??= {}; for (const [k, v] of Object.entries(stats.ttAi)) Lu.tt[k] = (Lu.tt[k] || 0) + v; for (const c of stats.co) Lu.co[c] = 1; if (stats.tui) themDo(Lu, stats.tui); ghiLuu(Lu); }
    const t = gameT - stats.t0; $('banner').textContent = D.dich; $('banner').style.color = '#ffcf4a'; $('banner').classList.add('on');
    setTimeout(() => {
      $('endT').textContent = dua.ruot ? D.dua.ket_ten : dua.on ? (stats.thang ? 'THẮNG ĐUA ĐÈO' : 'THUA ĐUA ĐÈO') : 'ĐẾN ' + D.dich; $('endL').textContent = dua.on ? (stats.thang ? D.dua.ket_thang : D.dua.ket_thua) : 'Hết quãng đường thử.';
      $('endTb').innerHTML = [['Thời gian', Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')], ['Xăng còn', Math.round(me.fuel)], ['Độ bền xe', Math.round(me.dur)], [D.ttTen || 'Thân thiết Khải', '+' + stats.tt], ['Đồ nhận', stats.do.join(', ') || '—']].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('');
      $('again').textContent = 'Lái lại'; $('again').onclick = () => location.reload(); $('end').classList.remove('hide'); hud.style.display = 'none'; nutVePho($('end'));
    }, 1800);
  }

  window.__xh = { duong: { scene, camera, get cat() { return !!catM; }, get duPhong() { return !!duPhong; }, ve: () => renderer.info.render.calls, tele: (k) => { me.s = k * N; const p = at(me.s, 1.5); me.g.position.set(p.x, 0, p.z); me.yaw = yawAt(me.s); }, dua, vlim, rivals, get lo() { return loM && !loXong ? { s0: loM.s0, s1: loM.s1, can: loCan() } : null; }, get mua() { return mua.visible; }, me, crew, MG, get prompt() { return prompt; }, get talking() { return talking; }, keys, N, tramS, vaS, at, yawAt, choose, vaoTram: () => doTram(D.moc.find((m) => m.loai === 'tram')), get tramO() { return tramO; }, get done() { return done; }, stats, get t() { return gameT; } } };
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (!auto) doKhung(now);
    const dt = Math.min(.05, (now - last) / 1000) * speed; last = now; gameT += dt;
    for (let i = waits.length - 1; i >= 0; i--) { const w = waits[i]; if (gameT >= w.t || w.until?.()) { waits.splice(i, 1); w.res(); } }
    if (MG.on && MG.step === 'nhip') { MG.x += MG.dir * dt * .9; if (MG.x > 1 || MG.x < 0) { MG.dir *= -1; MG.x = Math.max(0, Math.min(1, MG.x)); } const n = $('mgN'), z = $('mgZ'); if (n) { n.style.left = MG.x * 100 + '%'; z.style.left = MG.z0 * 100 + '%'; z.style.width = MG.zw * 100 + '%'; } }
    if (MG.on && MG.step === 'day') {   // đẩy ba gác
      MG.gt += dt; MG.gam = (MG.gt % 1.8) < 1; const giu = held.has('KeyE');
      MG.k = Math.max(0, Math.min(1, MG.k + (giu && MG.gam ? .16 : giu ? .02 : -.05) * dt)); const g = $('mgGa'), b = $('mgDay');
      if (g) { g.textContent = MG.gam ? (MG.goi ? '🔥 ' + MG.goi : '🔊 RỒ GA – ĐẨY!') : '…'; g.style.color = MG.gam ? '#ffcf4a' : '#8a8478'; b.style.width = MG.k * 100 + '%'; }
      if (MG.k >= 1) { MG.step = ''; MG.res(); }
    }
    if (mua.visible) { const a = muaG.attributes.position; for (let i = 1; i < muaP.length; i += 3) { muaP[i] -= dt * 22; if (muaP[i] < -4) muaP[i] += 24; } a.needsUpdate = true; mua.position.set(camera.position.x, camera.position.y, camera.position.z); }
    if (catM?.chay) { const c = catM.chay; c.s += c.v * dt; const p = at(c.s, -2.6); c.a.root.position.set(p.x, 0, p.z); c.a.root.rotation.y = yawAt(c.s) + (c.v < 0 ? Math.PI : 0); c.a.walk = 1; c.a.root.visible = c.s < me.s + 90; }
    for (let i = movers.length - 1; i >= 0; i--) { const o = movers[i]; o.s += o.v * dt; const p = at(o.s, o.lat); o.g.position.set(p.x, 0, p.z); o.g.rotation.y = yawAt(o.s); if (o.s > me.s + 160 || o.s > N - 2) { scene.remove(o.g); movers.splice(i, 1); } }
    if (dua.on) {
      for (const o of rivals) { let want = dua.chay && !done ? Math.min(vlim(o.s + 6) - (dua.ruot && o === rivals[0] ? dua.ruot.cham || 0 : 0), D.dua.tran || 14) + o.bonus : 0;
        if (dua.ruot && dua.chay && !done) { const gap = rivals[0].s - me.s; if (o === rivals[0]) want *= gap > dua.ruot.xa * 1.3 ? .7 : gap < 14 ? 1.18 : 1; else want = Math.max(want, rivals[0].v); } o.v += Math.sign(want - o.v) * Math.min(Math.abs(want - o.v), (want > o.v ? 3.2 : 7) * dt); o.s = Math.min(N, o.s + o.v * dt);
        const p = at(o.s, o.lat), q = yawAt(o.s); o.g.position.set(p.x, 0, p.z); o.g.rotation.set(0, q, -Math.min(.35, cong(o.s) * o.v * .04)); }
      const xh = 1 + rivals.filter((o) => o.s > me.s).length; dua.hang = xh;
      if (dua.ruot) { const gap = Math.round(rivals[0].s - me.s); dua.gap = gap; hang.textContent = dua.chay ? `Cách xe tải ${Math.max(0, gap)} m` : ''; hang.style.color = gap > dua.ruot.xa ? '#ff6a5a' : ''; }
      else hang.textContent = dua.chay ? `Hạng ${xh}/${rivals.length + 1}` : '';
    }
    physics(dt); convoy(dt); if (!done) events();
    canhUpd(dt, me.s / N, me.g.position, me.v, mua.visible || troiRuong);
    tramO?.tick(dt, performance.now() / 1000);
    for (const a of actors) a.update(dt);
    for (const c of crew) c.ride.pose = c === me ? me.ride.pose : (c.v < .3 ? 'lai' : 'lai');
    // camera: 0 sau lưng hơi cao · 1 cao xa điện ảnh · 2 bên hông song song
    const fy = me.st === 'tram' ? yawAt(tramS) - Math.PI / 2 : me.yaw; fw.set(Math.sin(fy), 0, Math.cos(fy));
    const base = me.st === 'tram' ? at(tramS, -2.5) : me.g.position, up = (h) => new THREE.Vector3(0, h, 0);
    let wantP, wantL;
    if (me.st === 'tram' && tramO) { wantP = tramO.cam.p.clone(); wantL = tramO.cam.l.clone(); }   // dừng quán: góc máy cận như cắt cảnh
    else if (me.st === 'tram' || camMode === 0) {
      wantP = base.clone().addScaledVector(fw, -(me.st === 'tram' ? -6 : 6.5) * zoom).add(up(3.1 * zoom)); wantL = base.clone().addScaledVector(fw, me.st === 'tram' ? 0 : 6).add(up(1));
    } else {
      // tâm đoàn xe, đi theo hướng đường (không theo tay lái) cho êm
      const sc = (me.s + crew[crew.length - 1].s) / 2, ry = yawAt(sc), rf = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), rn = new THREE.Vector3(-rf.z, 0, rf.x);
      const mid = at(sc).lerp(me.g.position, .35);
      if (camMode === 1) { const tail = at(crew[crew.length - 1].s); wantP = tail.addScaledVector(rf, -12 * zoom).addScaledVector(rn, 5).add(up(10 * zoom)); wantL = at(sc).lerp(me.g.position, .6).add(up(-1.5)); }
      else { wantP = mid.clone().addScaledVector(rn, -15 * zoom).addScaledVector(rf, -1).add(up(2.4 * zoom)); wantL = mid.clone().add(up(-.3)); }
    }
    if (!cam.init) { cam.p.copy(wantP); cam.l.copy(wantL); cam.init = 1; }
    cam.p.lerp(wantP, 1 - Math.exp(-dt * 3.5)); cam.l.lerp(wantL, 1 - Math.exp(-dt * 6));
    camera.position.copy(cam.p); camera.lookAt(cam.l);
    dot.style.left = Math.min(100, me.s / N * 100) + '%'; drawGauges();
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
  if (dua.on) (async () => { await wait(.5); await say(D.dua.mo); for (const t of dua.ruot ? ['ĐUỔI THEO!'] : ['3', '2', '1', 'ĐI!']) { toast(t); await wait(.8); } dua.chay = true; hint(dua.ruot ? `Giữ khoảng cách dưới ${dua.ruot.xa} m. Xe tải ôm cua rộng – bám ở cua trong.` : 'Vào cua nhả ga sớm, ra cua mới tăng tốc. Chạm vách mất tốc.'); setTimeout(() => hint(''), 5000); })();
  else { hint('W ga · S phanh · A/D lái · Space phanh tay · E xuống xe / vào trạm'); setTimeout(() => hint(''), 5000); }
}
