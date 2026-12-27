/* Giặc khôn (GDD §4.2): độ khó, vây sau lưng, nhử – giả đòn – đổi nhịp, phối hợp theo ngũ, kiểu đánh riêng theo loại.
   Chỉ áp cho phe giặc; quân ta giữ AI cũ trong ngu.js. Gọi từ aiLinh (ngu.js) và buocGame (san-tap.js). */
import { QUAN, nghe, phat, songSot, kc, huongToi, quayVe, danh, ne, doDon, chieu, chieuCua, GIA_CHIEU, giaDon, dayKhien, ho } from './quan.js';

export const DO_KHO = {
  de: { ten: 'Dễ', mo: 'giặc đánh lần lượt, ít lừa', khon: .25, sat: .75, luot: 1, skill: -.1, them: 0 },
  vua: { ten: 'Vừa', mo: 'giặc vây, nhử, phối hợp', khon: .6, sat: 1, luot: 2, skill: 0, them: 0 },
  kho: { ten: 'Khó', mo: 'vây gắt, đòn đau, mỗi đợt thêm người', khon: 1, sat: 1.25, luot: 3, skill: .12, them: 1 },
};
let k0 = 'vua'; try { k0 = localStorage.getItem('xk_dokho') || 'vua'; } catch { /* */ }
export const DK = { k: DO_KHO[k0] ? k0 : 'vua', get p() { return DO_KHO[this.k]; } };
export function datDoKho(k) { if (!DO_KHO[k]) return; DK.k = k; try { localStorage.setItem('xk_dokho', k); } catch { /* */ } }

/* giặc mới sinh: đòn đau / tài theo độ khó */
export function apDoKho(u) { u.satK = (u.satK ?? 1) * DK.p.sat; u.skill = Math.max(.1, Math.min(.95, u.skill + DK.p.skill)); u.cdNay = 1; }

export function kieuCua(u) {
  if (u.tuong) return 'tuong'; if (u.la === 2) return 'doiTruong';
  if (u.P.ho === 'ban') return 'cung'; if (u.P.khien) return 'khien'; if (u.vk === 'guom') return 'guom';
  return 'dao';
}
const banRon = (v) => v.st === 'vung' || v.st === 'do' || v.st === 'trung' || v.st === 'cho' || v.st === 'nga' || v.st === 'ho';
function sauLung(v, u) { const f = huongToi(v), dx = u.root.position.x - v.root.position.x, dz = u.root.position.z - v.root.position.z; return (f.x * dx + f.z * dz) / (Math.hypot(dx, dz) || 1) < -.35; }
function dangDanh(v, tru) { let k = 0; for (const w of QUAN) if (w !== tru && w.vaiTro === 'danh' && w.mucTieu === v && songSot(w) && w.P.ho !== 'ban' && !w.P.khien && kc(w, v) < w.P.tam + 1.6) k++; return k; }
function diToi(u, x, z, toc, nx, nz) {
  const dx = x - u.root.position.x, dz = z - u.root.position.z, d = Math.hypot(dx, dz);
  if (d < .25) { u.vt.set(0, 0, 0); } else { const v = toc * Math.min(1, d / .8); u.vt.set(dx / d * v, 0, dz / d * v); }
  quayVe(u, nx ?? x, nz ?? z, .22);
}

/* cận chiến: trả về true nếu đã điều khiển xong khung này */
export function khonCan(u, v, d, dt, { tam, giu }) {
  if (u.phe !== 'dich' || giu || u.ky || u.ngoan) return false;   // ngoan = lính đóng giặc của bài tập
  const D = DK.p, K = kieuCua(u), n = u.ngu, vp = v.root.position, p = u.root.position;
  u.lenT = (u.lenT || 0) - dt; u.nhuT = (u.nhuT ?? -1) - dt;
  // lượt đánh: khiên giữ chân không tính lượt (khiên chặn trước cho đao chém)
  let luot = v.la === 1 ? D.luot : 3; if (n?.vayT > 0) luot++;
  let coLuot = K === 'khien' || K === 'tuong' || K === 'doiTruong' || (u.vaiTro === 'danh' && d < tam + .8) || dangDanh(v, u) < luot;
  // đánh lén: đứng sau lưng lúc đối thủ đang bận
  if (!coLuot && sauLung(v, u) && banRon(v) && Math.random() < D.khon * dt * (n?.vayT > 0 ? 4 : 2)) { u.lenT = 1.4; if (v.la === 1) phat('len', u); }
  if (u.lenT > 0) coLuot = true;
  u.vaiTro = coLuot ? 'danh' : 'vay';
  if (!coLuot) {   // vây: chia nhau đứng hai bên và sau lưng
    const ws = QUAN.filter((w) => w.vaiTro === 'vay' && w.mucTieu === v && songSot(w)).sort((a, b) => a.id - b.id);
    const i = ws.indexOf(u), m = ws.length, rai = D.khon < .4 ? 2 * Math.PI / Math.max(2, m) : .95;
    const goc = (D.khon < .4 ? v.huong + Math.PI / 2 : v.huong + Math.PI) + (i - (m - 1) / 2) * rai;
    if (u.st === 'do') doDon(u, false);
    diToi(u, vp.x + Math.sin(goc) * 2.8, vp.z + Math.cos(goc) * 2.8, d > 4 ? 4.4 : 2.8, vp.x, vp.z);
    return true;
  }
  // áp sát / giữ cự li
  if (K === 'khien' && D.khon > .3 && d > tam && d < 6 && u.st === 'tudo') doDon(u, true);   // tiến lên sau khiên
  if (d < tam * .95 && u.st === 'do' && K === 'khien' && u.chamT > (u.cdNay || 1) * .6) doDon(u, false);
  if (d > tam * .9) diToi(u, vp.x, vp.z, d > 2.5 ? 4.4 : 2.6, vp.x, vp.z);
  else if (K === 'guom' || K === 'dao') {   // nhích vòng để đổi góc
    const a = Math.atan2(p.x - vp.x, p.z - vp.z) + (u.id % 2 ? 1 : -1) * .5;
    u.vt.set((vp.x + Math.sin(a) * tam * .85 - p.x) * 1.5, 0, (vp.z + Math.cos(a) * tam * .85 - p.z) * 1.5);
  }
  quayVe(u, vp.x, vp.z, .25);
  if (u.st !== 'tudo') return true;
  // nối đòn đã định (chuỗi của AI)
  if (u.noi > 0 && u.chuoiT > 0 && d < tam + .3) { u.noi--; danh(u, u.noi === 0 && K === 'dao' && Math.random() < .5); return true; }
  if (u.noi === 0 && K === 'guom' && u.chuoiT <= 0 && u.sauChuoi) { u.sauChuoi = false; const a = Math.atan2(p.x - vp.x, p.z - vp.z); ne(u, Math.sin(a), Math.cos(a)); return true; }
  // sau cú giả: đánh thật ngay (lệch nhịp)
  if (u.nhuT > -1 && u.nhuT <= 0) { u.nhuT = -1; if (d < tam + .5) { danh(u, Math.random() < .35); u.chamT = 0; } return true; }
  const cdGoc = (1.15 * (n && n.sk < 30 ? 1.6 : 1)) / (.6 + u.skill);
  if (d < tam && u.chamT > u.cdNay) {
    u.chamT = 0; u.cdNay = cdGoc * (1 - D.khon * .45 + Math.random() * D.khon * .9);   // đổi nhịp: lúc dồn lúc thưa
    const r = Math.random(), lau = v.doLau || 0;
    if ((K === 'tuong' || K === 'doiTruong') && D.khon > .3 && u.khi >= GIA_CHIEU && chieuCua(u.vk) && r < .5) { chieu(u); return true; }
    if (lau > .7 && r < D.khon * .8) { if (K === 'khien') dayKhien(u, v); else danh(u, true); return true; }   // thấy đỡ mãi: phá đỡ
    if (K === 'khien' && r < .45) { dayKhien(u, v); return true; }
    if (r < D.khon * (K === 'guom' || K === 'dao' || K === 'doiTruong' ? .3 : .15) && giaDon(u)) { u.nhuT = .32 + Math.random() * .12; return true; }
    if (K === 'guom') { danh(u, false); u.noi = D.khon > .5 ? 2 : 1; u.sauChuoi = true; return true; }
    if (K === 'dao' || K === 'doiTruong' || K === 'tuong') { danh(u, r > .8); u.noi = r > .8 ? 0 : D.khon > .5 ? 1 : 0; return true; }
    danh(u, Math.random() < (u.epNang ?? .25));
  }
  return true;
}

/* cung: đối thủ đang bận mới bắn (hoặc chờ quá lâu); bị áp sát thì chạy giãn ra */
export function khonBan(u, v, d, dt, giu) {
  if (u.phe !== 'dich') return { ban: true };
  const D = DK.p; u.choBan = (u.choBan || 0) + dt;
  let chay = null;
  if (!giu && d < 4.5) { const a = Math.atan2(u.root.position.x - v.root.position.x, u.root.position.z - v.root.position.z); chay = [Math.sin(a) * 3.6, Math.cos(a) * 3.6]; }
  const ban = D.khon < .3 || banRon(v) || u.choBan > 1.6 / D.khon;
  return { ban, chay };
}
export const daBan = (u) => { u.choBan = 0; };

/* mỗi khung: đội trưởng hô vây, Khí của tướng, theo dõi người chơi đỡ lâu */
export function khonCapNhat(dt, phong, NGU) {
  if (phong) phong.doLau = phong.st === 'do' ? (phong.doLau || 0) + dt : 0;
  for (const n of NGU) {
    if (n.phe !== 'dich') continue;
    n.vayT = (n.vayT || 0) - dt;
    const dt0 = n.tv.find((u) => (u.la === 2 || u.tuong) && songSot(u));
    if (!dt0) continue;
    const coDich = dt0.mucTieu && songSot(dt0.mucTieu) && kc(dt0, dt0.mucTieu) < 7;
    if (coDich) dt0.khi = Math.min(100, dt0.khi + (dt0.tuong ? 7 : 4) * DK.p.khon * dt);
    n.hoT = (n.hoT ?? 6 + Math.random() * 4) - dt;
    if (coDich && n.hoT <= 0 && DK.p.khon > .3 && dt0.st === 'tudo' && ho(dt0)) {
      n.hoT = 13 + Math.random() * 5; n.vayT = 6; n.sk = Math.min(100, n.sk + 15); phat('ho-lenh', dt0);
    }
  }
}
nghe('ra', ({ u }) => { if (u.phe === 'dich' && u.la === 2 && u.ngu) { u.ngu.sk = Math.max(0, u.ngu.sk - 30); u.ngu.vayT = 0; phat('mat-dau', u); } });
