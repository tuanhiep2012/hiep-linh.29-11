/* Khung xương võ: nâng cấp rig của painted.js (không sửa painted.js) + đọc / nội suy chiêu võ.
   Khớp (P = phải, T = trái của nhân vật). Góc trong file chiêu tính bằng ĐỘ, [gập, xoay, nghiêng].
   goc = gốc cả người: [cao (m), tiến (m), ngả (độ)]. */

export const KHOP = [
  ['hong', 'Hông (cả người trên + chân)'], ['nguc', 'Ngực – lưng'], ['dau', 'Đầu – cổ'],
  ['vaiP', 'Vai phải'], ['khuyuP', 'Khuỷu phải'], ['coTayP', 'Cổ tay phải'],
  ['vaiT', 'Vai trái'], ['khuyuT', 'Khuỷu trái'], ['coTayT', 'Cổ tay trái'],
  ['duiP', 'Đùi phải'], ['goiP', 'Gối phải'], ['chanP', 'Cổ chân phải'],
  ['duiT', 'Đùi trái'], ['goiT', 'Gối trái'], ['chanT', 'Cổ chân trái'],
];
export const TEN = Object.fromEntries(KHOP);
// trục được phép xoay (x gập · y xoay · z nghiêng/dang) và giới hạn (độ) – để xưởng không bẻ ngược khớp
export const TRUC = {
  hong: [[-60, 60], [-80, 80], [-40, 40]], nguc: [[-50, 70], [-70, 70], [-40, 40]], dau: [[-45, 50], [-70, 70], [-35, 35]],
  vaiP: [[-200, 70], [-90, 90], [-100, 60]], vaiT: [[-200, 70], [-90, 90], [-60, 100]],
  khuyuP: [[-150, 0], null, null], khuyuT: [[-150, 0], null, null],
  coTayP: [[-70, 70], [-80, 80], [-40, 40]], coTayT: [[-70, 70], [-80, 80], [-40, 40]],
  duiP: [[-130, 60], [-60, 60], [-95, 35]], duiT: [[-130, 60], [-60, 60], [-35, 95]],
  goiP: [[0, 150], null, null], goiT: [[0, 150], null, null],
  chanP: [[-50, 50], null, [-30, 30]], chanT: [[-50, 50], null, [-30, 30]],
};
const D = Math.PI / 180;

/* Tách rig cũ thành khung đầy đủ. Không làm xê dịch lưới nào: chỉ gom lưới vào nhóm mới ở đúng chỗ. */
export function nangCap(r) {
  if (r.J) return r.J;
  const THREE = { Group: r.body.constructor };   // không import three: để node (npm run check) đọc được file này
  const move = (from, to, keep) => { for (const c of [...from.children]) if (!keep(c)) to.add(c); };
  // ngực: mọi thứ của thân cao hơn thắt lưng (vai, đầu, áo) – hông giữ quần, thắt lưng, 2 chân
  const nguc = new THREE.Group(); nguc.name = 'nguc'; r.body.add(nguc);
  const legs = new Set(r.Lg.map((l) => l.th));
  const cy = (c) => { const g = c.geometry; if (!g.boundingBox) g.computeBoundingBox(); return c.position.y + (g.boundingBox.min.y + g.boundingBox.max.y) / 2; };
  move(r.body, nguc, (c) => c === nguc || legs.has(c) || (c.isMesh && cy(c) < .135));
  // cổ tay: nắm đấm (lưới thấp hơn cổ tay)
  const coTay = r.A.map(({ lo }) => {
    let y0 = 0; lo.traverse((c) => { if (c.isMesh) y0 = Math.min(y0, c.position.y); });
    const w = new THREE.Group(), yw = y0 + .1; w.position.y = yw; lo.add(w);
    for (const c of [...lo.children]) if (c !== w && c.isMesh && c.position.y < yw - .005) { c.position.y -= yw; w.add(c); }
    return w;
  });
  // cổ chân: giày (lưới thấp nhất của ống chân dưới)
  const chan = r.Lg.map(({ kn }) => {
    let y0 = 0; kn.traverse((c) => { if (c.isMesh) y0 = Math.min(y0, c.position.y); });
    const a = new THREE.Group(), ya = y0 + .1; a.position.y = ya; kn.add(a);
    for (const c of [...kn.children]) if (c !== a && c.isMesh && c.position.y < ya) { c.position.y -= ya; a.add(c); }
    return a;
  });
  r.J = { hong: r.body, nguc, dau: r.head, vaiP: r.A[0].up, khuyuP: r.A[0].lo, coTayP: coTay[0], vaiT: r.A[1].up, khuyuT: r.A[1].lo, coTayT: coTay[1],
    duiP: r.Lg[0].th, goiP: r.Lg[0].kn, chanP: chan[0], duiT: r.Lg[1].th, goiT: r.Lg[1].kn, chanT: chan[1] };
  return r.J;
}

/* Tư thế = { khớp: [x,y,z] (radian), goc: [cao, tiến, ngả] }. Đặt lên rig. */
export function datTuThe(r, P, pivot, lean = 0) {
  const J = nangCap(r);
  for (const [k] of KHOP) { const v = P[k] || [0, 0, 0]; J[k].rotation.set(v[0] + (k === 'hong' ? lean : 0), v[1], v[2]); }
  const g = P.goc || [0, 0, 0]; if (pivot) { pivot.position.y = g[0]; pivot.position.z = g[1]; pivot.rotation.x = g[2]; }
}

/* Đổi tư thế kiểu cũ của fighter (a0, a0l, l0 …) sang khung mới */
export function tuCu(C) {
  return { hong: [C.bx, C.by, 0], vaiP: C.a0, khuyuP: [C.a0l, 0, 0], vaiT: C.a1, khuyuT: [C.a1l, 0, 0],
    duiP: [C.l0, 0, 0], goiP: [C.l0k, 0, 0], duiT: [C.l1, 0, 0], goiT: [C.l1k, 0, 0], goc: [C.py, 0, C.prx] };
}

/* ---- chiêu: { ten, mon, moc:{vung, trung, het}, khung:[{t, kieu, p:{khớp:[độ…], goc:[m, m, độ]}}] } ---- */
// thế thủ chung (độ) – khung thiếu khớp nào thì lấy ở đây
export const THE_THU = { hong: [6, 0, 0], vaiP: [-63, 0, -20], khuyuP: [-80, 0, 0], vaiT: [-74, 0, 14], khuyuT: [-92, 0, 0],
  duiP: [-20, 0, 0], goiP: [20, 0, 0], duiT: [17, 0, 0], goiT: [11, 0, 0], goc: [0, 0, 0] };

const val = (k, key) => (k.p[key] || THE_THU[key] || [0, 0, 0]);
// nội suy Catmull-Rom (mượt) · 'bat' = bật nhanh dần (ra đòn) · 'giu' = đứng yên tới khung sau
function interp(a, b, c, d, f, kieu) {
  if (kieu === 'giu') return b;
  if (kieu === 'bat') f = f * f;
  if (kieu === 'thang') return b + (c - b) * f;
  const f2 = f * f, f3 = f2 * f;
  return .5 * ((2 * b) + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f2 + (-a + 3 * b - 3 * c + d) * f3);
}
/* Lấy tư thế ở thời điểm t (giây của chiêu). Trả về radian. */
export function layTuThe(ch, t) {
  const K = ch.khung, out = {};
  let i = 0; while (i < K.length - 2 && t >= K[i + 1].t) i++;
  const k0 = K[Math.max(0, i - 1)], k1 = K[i], k2 = K[Math.min(K.length - 1, i + 1)], k3 = K[Math.min(K.length - 1, i + 2)];
  const f = k2 === k1 ? 0 : Math.max(0, Math.min(1, (t - k1.t) / (k2.t - k1.t)));
  for (const key of [...KHOP.map((x) => x[0]), 'goc']) {
    const a = val(k0, key), b = val(k1, key), c = val(k2, key), d = val(k3, key), v = [0, 0, 0];
    for (let j = 0; j < 3; j++) v[j] = interp(a[j], b[j], c[j], d[j], f, k1.kieu);
    const lim = TRUC[key]; if (lim) for (let j = 0; j < 3; j++) if (lim[j]) v[j] = Math.max(lim[j][0], Math.min(lim[j][1], v[j])); // không bẻ ngược khớp khi đường cong vọt quá
    out[key] = key === 'goc' ? [v[0], v[1], v[2] * D] : v.map((x) => x * D);
  }
  return out;
}
/* Gương: 'tay' = chỉ đổi tay + thân trên (giữ thế chân), 'het' = đổi cả người */
export function guong(P, kieu = 'het') {
  const o = { ...P }, flip = (v) => v && [v[0], -v[1], -v[2]];
  const pairs = kieu === 'tay' ? [['vaiP', 'vaiT'], ['khuyuP', 'khuyuT'], ['coTayP', 'coTayT']] : [['vaiP', 'vaiT'], ['khuyuP', 'khuyuT'], ['coTayP', 'coTayT'], ['duiP', 'duiT'], ['goiP', 'goiT'], ['chanP', 'chanT']];
  for (const [a, b] of pairs) { o[a] = flip(P[b]); o[b] = flip(P[a]); }
  for (const k of kieu === 'tay' ? ['nguc', 'dau'] : ['hong', 'nguc', 'dau']) o[k] = flip(P[k]);
  if (kieu === 'tay' && P.hong) o.hong = [P.hong[0], -P.hong[1], P.hong[2]];
  return o;
}
/* Đổi thời gian trận -> thời gian chiêu: lấy đà [0,vung] · trúng [vung,trung] · thu [trung,het] */
export function doiGio(ch, t, windT, act, rec) {
  const m = ch.moc;
  if (t < windT) return m.vung * t / Math.max(1e-3, windT);
  if (t < windT + act) return m.vung + (m.trung - m.vung) * (t - windT) / act;
  return Math.min(m.het, m.trung + (m.het - m.trung) * (t - windT - act) / Math.max(1e-3, rec));
}
/* soát lỗi 1 chiêu (dùng cho npm run check và xưởng) */
export function soat(ch) {
  const bad = [];
  if (!ch.moc || !(ch.moc.vung <= ch.moc.trung && ch.moc.trung <= ch.moc.het)) bad.push('mốc phải: vung ≤ trung ≤ het');
  if (!ch.khung?.length) bad.push('chưa có khung');
  ch.khung?.forEach((k, i) => {
    if (i && k.t < ch.khung[i - 1].t) bad.push(`khung ${i + 1}: thời gian lùi`);
    if (k.kieu && !['muot', 'bat', 'giu', 'thang'].includes(k.kieu)) bad.push(`khung ${i + 1}: kiểu "${k.kieu}" lạ`);
    for (const key in k.p) if (key !== 'goc' && !TEN[key]) bad.push(`khung ${i + 1}: không có khớp "${key}"`);
  });
  return bad;
}
