/* Sân tập – ngũ: thành viên, lệnh, đội hình (chỗ đứng), sĩ khí, cờ hiệu; AI lính hai bên và kỵ binh xông. */
import { khonCan, khonBan, daBan } from './khon.js';
import * as THREE from 'three';
import { QUAN, nghe, phat, songSot, kc, quayVe, danh, ne, doDon, huongToi, quatNga, xuongNgua, choang, lamCo } from './quan.js';
import { scene, nen } from './the-gioi.js';

export const NGU = [];
/* vòng đấu tướng (GDD §8.5): khi on, mọi người trừ hai người đấu đứng thành vòng xem, không đánh */
export const VONG = { on: false, a: null, b: null, c: new THREE.Vector3(), r: 5.5 };
export const DOI_HINH = { tudo: 'Tự do', hangKhien: 'Hàng khiên', muiGiao: 'Mũi giáo', tan: 'Tản ra', vong: 'Vòng tròn', hangBan: 'Hàng bắn' };
export const LENH = { theo: 'Theo ta', giu: 'Giữ chỗ', xong: 'Xông', rut: 'Rút' };

export function taoNgu({ ten, phe, mau = '#b23a2c', lenh = 'theo', doiHinh = 'tudo', sk = 60, co = true }) {
  const n = { ten, phe, mau, lenh, doiHinh, sk, skGoc: sk, tv: [], neo: new THREE.Vector3(), huong: 0, dich: new THREE.Vector3(), trongHang: 0, co: null, chay: false, tocTien: 1.2, chuSo: null };
  if (co) n.co = { g: lamCo(mau), nguoi: null, roi: false };
  NGU.push(n); return n;
}
export function themVao(n, u, cam = false) {
  n.tv.push(u); u.ngu = n;
  if (cam && n.co) ganCo(n, u);
}
function ganCo(n, u) { n.co.nguoi = u; n.co.roi = false; u.J.nguc.add(n.co.g); n.co.g.position.set(0, .05, -.24); n.co.g.rotation.set(-.08, 0, 0); n.co.g.scale.setScalar(1.15); }
export function haCo(n) {
  if (!n.co || n.co.roi) return;
  const g = n.co.g, u = n.co.nguoi, p = u ? u.root.position : n.neo;
  if (u) u.J.nguc.remove(g);
  g.position.set(p.x + .4, nen(p.x + .4, p.z), p.z); g.rotation.set(0, Math.random() * 6, .5); g.scale.setScalar(1.15); scene.add(g);
  n.co.roi = true; n.co.nguoi = null; doiSk(n, -15); phat('co-do', n);
}
export function nhatCo(n, ai) {
  if (!n.co?.roi) return false;
  scene.remove(n.co.g);
  if (ai.phe === n.phe) { const u = n.tv.filter(songSot).sort((a, b) => kc(a, ai) - kc(b, ai))[0]; if (u) { ganCo(n, u); doiSk(n, 10); phat('dung-co', n); } }
  else { n.co.cuop = true; n.co.roi = false; doiSk(n, -30); phat('cuop-co', { n, ai }); }
  return true;
}
export function doiSk(n, d) { n.sk = Math.max(0, Math.min(100, n.sk + d)); }
export const songTv = (n) => n.tv.filter(songSot);
export function tam(n) { const l = songTv(n); const c = new THREE.Vector3(); l.forEach((u) => c.add(u.root.position)); return l.length ? c.divideScalar(l.length) : c.copy(n.neo); }

/* sĩ khí theo sự kiện */
nghe('ra', ({ u, att }) => {
  const n = u.ngu; if (!n) return;
  doiSk(n, u.la === 2 ? -20 : -8);
  if (n.co?.nguoi === u) haCo(n);
  for (const m of NGU) if (m.phe !== n.phe && m.tv.some((v) => songSot(v) && kc(v, u) < 10)) doiSk(m, u.la === 2 ? 15 : 3);
});
nghe('trung', ({ def, sau }) => { if (sau && def.ngu) doiSk(def.ngu, -1); });
nghe('choang', (u) => { if (u.ngu && u.la === 2) doiSk(u.ngu, -6); });

/* ---------- chỗ đứng theo đội hình (toạ độ ngũ: x phải, z trước) ---------- */
const UU = { hangKhien: (u) => (u.P.khien ? 0 : u.P.ho === 'dai' ? 1 : u.P.ho === 'ban' ? 3 : 2), muiGiao: (u) => (u.P.ho === 'dai' ? 0 : u.P.khien ? 1 : u.P.ho === 'ban' ? 3 : 2), hangBan: (u) => (u.P.ho === 'ban' ? 0 : 1) };
function choDung(dh, i, n) {
  switch (dh) {
    case 'hangKhien': { const hang = Math.min(n, 5), r = i < hang ? 0 : 1, j = r ? i - hang : i, m = r ? n - hang : hang; return [(j - (m - 1) / 2) * 1.05 + (r ? .5 : 0), -r * 1.1]; }
    case 'muiGiao': { if (i === 0) return [0, .8]; const k = Math.ceil(i / 2), s = i % 2 ? -1 : 1; return [s * k * .85, .8 - k * .95]; }
    case 'tan': return [((i % 3) - 1) * 2.4, -Math.floor(i / 3) * 2.4 - 1];
    case 'vong': { const a = i / n * Math.PI * 2; return [Math.sin(a) * 2.2, Math.cos(a) * 2.2]; }
    case 'hangBan': return [(i - (n - 1) / 2) * 1.4, 0];
    default: return [i % 2 ? .95 : -.95, -1.5 - Math.floor(i / 2) * 1.1];
  }
}
export function capNhatChoDung(n, phong) {
  if ((n.lenh === 'theo' || n.lenh === 'rut') && phong) {
    const f = huongToi(phong), truoc = ['hangKhien', 'muiGiao', 'hangBan'].includes(n.doiHinh) ? 1.8 : 0;
    n.neo.set(phong.root.position.x + f.x * truoc, 0, phong.root.position.z + f.z * truoc); n.huong = phong.huong;
  }
  if (n.lenh === 'xong') n.neo.copy(n.dich);
  const ds = songTv(n).filter((u) => u.la !== 1);
  const uu = UU[n.doiHinh]; if (uu) ds.sort((a, b) => uu(a) - uu(b) || a.id - b.id); else ds.sort((a, b) => a.id - b.id);
  const s = Math.sin(n.huong), c = Math.cos(n.huong); let trong = 0;
  ds.forEach((u, i) => {
    const [x, z] = choDung(n.doiHinh, i, ds.length);
    u.cho = u.cho || new THREE.Vector3();
    u.cho.set(n.neo.x + x * c + z * s, 0, n.neo.z - x * s + z * c);
    if (Math.hypot(u.root.position.x - u.cho.x, u.root.position.z - u.cho.z) < 1.3) trong++;
  });
  n.trongHang = ds.length ? trong / ds.length : 0;
}

/* ---------- AI một người lính ---------- */
const giuHang = (n) => ['hangKhien', 'muiGiao', 'vong', 'hangBan'].includes(n.doiHinh) && (n.lenh === 'giu' || n.lenh === 'theo' || n.lenh === 'tien');
function dangDanh(v) { let k = 0; for (const u of QUAN) if (u.mucTieu === v && songSot(u) && u.P.ho !== 'ban' && kc(u, v) < u.P.tam + 1.2) k++; return k; }
function timDich(u, x, z, r) {
  let best = null, bd = r;
  for (const v of QUAN) if (v.phe !== u.phe && songSot(v)) { const d = Math.hypot(v.root.position.x - x, v.root.position.z - z); if (d < bd) { bd = d; best = v; } }
  return best;
}
function diToi(u, x, z, nhanh = true, nhinX = null, nhinZ = null) {
  const dx = x - u.root.position.x, dz = z - u.root.position.z, d = Math.hypot(dx, dz);
  if (d < .25) { u.vt.set(0, 0, 0); if (nhinX !== null) quayVe(u, nhinX, nhinZ, .15); return d; }
  const v = (u.ky ? 7.5 : nhanh && d > 2.5 ? 4.4 : 2.4) * Math.min(1, d / .8);
  u.vt.set(dx / d * v, 0, dz / d * v);
  if (nhinX !== null && d < 2) quayVe(u, nhinX, nhinZ, .15); else quayVe(u, x, z, u.ky ? .06 : .2);
  return d;
}
export function aiLinh(u, dt, phong) {
  if (u === phong || !songSot(u)) return;
  const n = u.ngu; u.vt.set(0, 0, 0);
  if (VONG.on && u !== VONG.a && u !== VONG.b) {   // đứng xem đấu tướng
    if (!['tudo', 'do'].includes(u.st)) return;
    if (u.st === 'do') doDon(u, false);
    const p = u.root.position, a = Math.atan2(p.x - VONG.c.x, p.z - VONG.c.z), d = Math.hypot(p.x - VONG.c.x, p.z - VONG.c.z), r = Math.max(VONG.r, Math.min(VONG.r + 2.5, d));
    if (d > VONG.r + 2.5) { quayVe(u, VONG.c.x, VONG.c.z, .1); return; }
    diToi(u, VONG.c.x + Math.sin(a) * r, VONG.c.z + Math.cos(a) * r, false, VONG.c.x, VONG.c.z); return;
  }
  if (u.phanUng) { u.phanUng.t -= dt; if (u.phanUng.t <= 0) { const k = u.phanUng.kieu; u.phanUng = null; if (k === 'ne') ne(u, 0, 0); else { doDon(u, true); u.thaDo = .45; } } }
  if (u.thaDo !== undefined) { u.thaDo -= dt; if (u.thaDo <= 0) { doDon(u, false); u.thaDo = undefined; } }
  if (!['tudo', 'do'].includes(u.st)) return;
  if (u.ky) return aiKy(u, dt);
  if (n?.chay) { // vỡ trận: chạy về phía sông (giặc) hoặc về trại (ta)
    const z = u.phe === 'dich' ? -9 : 15; diToi(u, u.root.position.x * 1.2, z); return;
  }
  u.nghiT = (u.nghiT || 0) - dt;
  const p = u.root.position, cho = u.cho || p;
  // chọn đối thủ
  if (u.nghiT <= 0) {
    u.nghiT = .25 + Math.random() * .15;
    let r, cx = p.x, cz = p.z;
    if (!n) r = 30;
    else if (n.lenh === 'rut') r = 0;
    else if (n.lenh === 'xong') { r = 8; cx = n.dich.x; cz = n.dich.z; }
    else if (giuHang(n)) { r = u.P.ho === 'ban' ? u.P.tam : u.P.tam + 1.2; cx = cho.x; cz = cho.z; }
    else if (n.lenh === 'theo' || n.lenh === 'giu') { r = u.P.ho === 'ban' ? u.P.tam : 5; cx = cho.x; cz = cho.z; }
    else r = 30;
    u.mucTieu = r > 0 ? ((n?.lenh === 'xong' || n?.lenh === 'theo') && timDich(u, p.x, p.z, u.P.ho === 'ban' ? u.P.tam : 3.5)) || timDich(u, cx, cz, r + (u.mucTieu ? 1 : 0)) : null;
  }
  const v = u.mucTieu;
  if (v && songSot(v)) {
    const d = kc(u, v);
    if (u.P.ho === 'ban') {   // bắn: đứng chỗ, quay về đích, nạp xong thì bắn
      if (n && n.lenh !== 'xong') diToi(u, cho.x, cho.z, true, v.root.position.x, v.root.position.z); else quayVe(u, v.root.position.x, v.root.position.z, .2);
      const kb = khonBan(u, v, d, dt, n && giuHang(n));
      if (kb.chay) u.vt.set(kb.chay[0], 0, kb.chay[1]);
      else if (d < 3) { const a = Math.atan2(p.x - v.root.position.x, p.z - v.root.position.z); u.vt.set(Math.sin(a) * 2.6, 0, Math.cos(a) * 2.6); }
      quayVe(u, v.root.position.x, v.root.position.z, .3);
      if (u.napT <= 0 && d > 2.5 && d < u.P.tam && kb.ban && danh(u)) daBan(u);
      return;
    }
    const tam = u.P.tam + .15, cho2 = v.la === 1 ? 2 : 2;
    const coLuot = dangDanh(v) < cho2 || (u.mucTieu === v && d < tam + .4);
    const giu = n && giuHang(n);
    if (khonCan(u, v, d, dt, { tam, giu })) return;
    if (giu && Math.hypot(v.root.position.x - cho.x, v.root.position.z - cho.z) > tam + 1.4) { diToi(u, cho.x, cho.z, true, v.root.position.x, v.root.position.z); return; }
    if (d > tam * .9 && coLuot && !giu) diToi(u, v.root.position.x, v.root.position.z);
    else if (!coLuot && !giu) {   // vòng quanh chờ lượt
      const a = Math.atan2(p.x - v.root.position.x, p.z - v.root.position.z) + dt * .6 * (u.id % 2 ? 1 : -1);
      diToi(u, v.root.position.x + Math.sin(a) * 2.9, v.root.position.z + Math.cos(a) * 2.9, false, v.root.position.x, v.root.position.z);
    } else if (giu) diToi(u, cho.x, cho.z, false, v.root.position.x, v.root.position.z);
    quayVe(u, v.root.position.x, v.root.position.z, .25);
    const cd = (u.phe === 'dich' ? 1.1 : 1.3) * (n && n.sk < 30 ? 1.6 : 1) / (.6 + u.skill);
    if (d < tam && coLuot && u.chamT > cd && u.st === 'tudo') {
      u.chamT = 0; danh(u, Math.random() < (u.epNang ?? (u.la === 2 ? .35 : u.phe === 'dich' ? .25 : .12)));
    }
    return;
  }
  // không có đối thủ: về chỗ
  if (n) diToi(u, cho.x, cho.z, true, cho.x + Math.sin(n.huong) * 5, cho.z + Math.cos(n.huong) * 5);
}
// phản ứng khi thấy đối thủ lấy đà
nghe('lay-da', (att) => {
  for (const v of QUAN) {
    if (v.phe === att.phe || !songSot(v) || v.la === 1 || v.ky || v.phanUng) continue;
    if (kc(v, att) > att.P.tam + .8) continue;
    const f = huongToi(att), dx = v.root.position.x - att.root.position.x, dz = v.root.position.z - att.root.position.z;
    if ((f.x * dx + f.z * dz) / Math.hypot(dx, dz) < .5) continue;
    if (att.atk.nang) { if (Math.random() < v.skill * .7) v.phanUng = { t: .1 + Math.random() * .15, kieu: 'ne' }; }
    else if (Math.random() < v.skill) v.phanUng = { t: .05 + Math.random() * .12, kieu: 'do' };
  }
});

/* ---------- kỵ binh: phi xuyên qua ngũ địch, quật ngã người chắn đường; gặp mũi giáo thì ngã ngựa ---------- */
function aiKy(u, dt) {
  const k = u.ky, p = u.root.position;
  if (!k.dich || k.cho > 0) {
    k.cho = (k.cho || 0) - dt; u.vt.set(0, 0, 0);
    if (k.cho > 0) return;
    const nm = u.ngu?.kyMuc && songTv(u.ngu.kyMuc).length ? u.ngu.kyMuc : NGU.find((n) => n.phe !== u.phe && songTv(n).length);
    if (!nm) return;
    const c = tam(nm), dx = c.x - p.x, dz = c.z - p.z, l = Math.hypot(dx, dz) || 1;
    k.dich = new THREE.Vector3(c.x + dx / l * 8, 0, c.z + dz / l * 8); k.dich.x = Math.max(-14, Math.min(14, k.dich.x)); k.dich.z = Math.max(-4, Math.min(13, k.dich.z)); k.trung = new Set();
  }
  const d = diToi(u, k.dich.x, k.dich.z, true);
  if (d < 1.6) { k.dich = null; k.cho = 1.2; return; }
  for (const v of QUAN) {
    if (v.phe === u.phe || !songSot(v) || k.trung.has(v) || v.ky) continue;
    if (kc(u, v) > 1.15) continue;
    k.trung.add(v);
    const vf = huongToi(v), dx = p.x - v.root.position.x, dz = p.z - v.root.position.z, l = Math.hypot(dx, dz) || 1, doi = (vf.x * dx + vf.z * dz) / l > .35;
    const chan = doi && v.P.chanKy && ((v.ngu?.doiHinh === 'muiGiao' && v.ngu.trongHang > .5) || v.st === 'do' || (v.st === 'vung' && v.atk?.nang));
    if (chan) { xuongNgua(u); choang(u); phat('chan-ky', { u, v }); return; }
    quatNga(v, u); if (v.ngu) doiSk(v.ngu, -6); phat('quat', { u, v });
  }
}

/* ---------- cập nhật ngũ ---------- */
export function capNhatNgu(n, dt, phong) {
  if (n.lenh === 'tien' && !n.chay) {   // đội hình tiến chậm về đích
    const dx = n.dich.x - n.neo.x, dz = n.dich.z - n.neo.z, d = Math.hypot(dx, dz);
    if (d > .3 && n.trongHang > .5) { n.neo.x += dx / d * n.tocTien * dt; n.neo.z += dz / d * n.tocTien * dt; }
    n.huong = Math.atan2(dx, dz);
  }
  capNhatChoDung(n, phong);
  if (n.co?.roi) doiSk(n, -1.5 * dt);
  if (phong && n.phe === phong.phe && n.sk < 70 && songTv(n).some((u) => kc(u, phong) < 8)) doiSk(n, 1 * dt);
  if (!n.chay && n.sk <= 0 && songTv(n).length) { n.chay = true; phat('vo-tran', n); }
}
