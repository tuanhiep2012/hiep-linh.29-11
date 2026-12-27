/* Sân tập – tiến độ của Phong: cấp, điểm cộng, nết, thuần thục, đồ 5 bậc (độ bền), bảng rơi cố định, vật phẩm, ô nhanh,
   lò rèn, chợ, sổ bảo khí. Thiết kế: thiet-ke/GDD.md §5–6, bảo khí: KICH_BAN.md 8.1c. Lưu localStorage `xk_sttien`. */
import { nghe, songSot, VKP } from './quan.js';

const KHOA = 'xk_sttien';
export const BAC = [
  { ten: 'Thường', mau: '#9a7a55', k: 1, ben: 40 },
  { ten: 'Tốt', mau: '#6f9a7c', k: 1.12, ben: 60 },
  { ten: 'Quân khí', mau: '#6c86b8', k: 1.25, ben: 80 },
  { ten: 'Danh khí', mau: '#d0523a', k: 1.38, ben: 100 },
  { ten: 'Bảo khí', mau: '#e0b84a', k: 1.5, ben: 100 },
];
const NHOM_VK = { giao: 'canDai', mac: 'canDai', daoDai: 'canDai', gay: 'canDai', kich: 'canDai', guom: 'tayNgan', khienDao: 'tayNgan', chuy: 'nang', riu: 'nang', no: 'ban', cung: 'ban', khong: 'tayKhong' };
export const NHOM = { canDai: 'Cán dài', tayNgan: 'Tay ngắn', nang: 'Nặng', ban: 'Bắn', tayKhong: 'Tay không' };
const THAY = { canDai: 'Phạm Ngũ Lão (đạt Bài 1)', tayNgan: 'Dã Tượng (đạt Bài 2)', ban: 'Lụa (đạt Bài 3)', nang: 'Đá (đạt Bài 4)', tayKhong: 'đòn Xuyên Hè – tự luyện' };
const THUAN_MOC = [0, 30, 90, 200, 400], THUAN_TEN = ['Vụng', 'Quen', 'Thạo', 'Tinh', 'Bậc thầy'], THUAN_K = [1, 1.05, 1.1, 1.15, 1.2];
const NET = {
  5: [['matTinh', 'Mắt tinh', 'Cửa sổ gạt rộng thêm 0,05 giây'], ['daDay', 'Da dày', 'Đòn thường trúng người −10%']],
  10: [['chanVung', 'Chân vững', 'Kỵ phi qua không quật ngã được'], ['chayDai', 'Chạy dai', 'Chạy và vung tốn thể lực −25%']],
  15: [['hoVang', 'Hô vang', 'Hô xa thêm 4 m, chỉ tốn 30 Khí'], ['tayNhanh', 'Tay nhanh', 'Đổi vũ khí xong, đòn đầu không tốn thể lực']],
};
const NET_NHAN = { luoiMong: 'Lưỡi mỏng: phá Trụ +20%', satThat: 'Hô "Sát Thát!" xong, đòn kế tiếp chắc chắn phá Trụ' };

/* đồ: vũ khí theo `vk` của quan.js, giáp theo bậc giáp, vật phẩm, vật liệu */
export const DO = {
  giao: { ten: 'Giáo', loai: 'vk', vk: 'giao' }, mac: { ten: 'Mác', loai: 'vk', vk: 'mac' }, daoDai: { ten: 'Đao dài', loai: 'vk', vk: 'daoDai' },
  guom: { ten: 'Gươm', loai: 'vk', vk: 'guom' }, khienDao: { ten: 'Khiên + đao', loai: 'vk', vk: 'khienDao' }, chuy: { ten: 'Chuỳ', loai: 'vk', vk: 'chuy' },
  aoVai: { ten: 'Áo vải dày', loai: 'giap', giap: 0 }, giapDa: { ten: 'Giáp da', loai: 'giap', giap: 1, mac: 'da' },
  giapVay: { ten: 'Giáp vảy kho triều', loai: 'giap', giap: 2, mac: 'chinhQuan', canChuc: true },
  daoSatThat: { ten: 'Đao Sát Thát', loai: 'vk', vk: 'guom', bk: true },
};
export const VP = {
  caoLa: { ten: 'Cao lá', mo: 'Hồi 30 Máu trong 10 giây', gia: 5 },
  comNam: { ten: 'Cơm nắm', mo: 'Đầy Thể lực ngay', gia: 4 },
  ruou: { ten: 'Rượu làng', mo: 'Cả ngũ +10 sĩ khí', gia: 8 },
};
export const VL = { sat: { ten: 'Sắt', gia: 6 }, da: { ten: 'Da cá đuối' }, lim: { ten: 'Gỗ lim già' }, sung: { ten: 'Sừng trâu' } };

/* sổ bảo khí (KICH_BAN 8.1c) – ở sân tập chỉ có Đao Sát Thát (thưởng đạt Bài 4 lần đầu) */
export const BAO_KHI = [
  { id: 'daoSatThat', ten: 'Đao Sát Thát', nhom: 'tayNgan', cach: 'Chặng 1: đưa thư cho mẹ một hương binh tử trận · Sân tập: thưởng đạt Bài 4',
    truyen: ['Người lính Vạn Kiếp thích hai chữ "Sát Thát" trước tiên cả làng.', 'Anh ngã ở bến khi giữ thuyền cho dân xuống.', 'Mẹ anh không nhận tiền tuất, chỉ đưa thanh đao: "Nó chưa chém đủ."'] },
  { id: 'chuyPhaCau', ten: 'Chuỳ Phá Cầu', nhom: 'nang', cach: 'Chặng 1 · trùm Thiết Lặc' },
  { id: 'cauLiem', ten: 'Câu liêm Đò Ngang', nhom: 'canDai', cach: 'Chặng 2 · Lụa trao' },
  { id: 'noNhuNguyet', ten: 'Nỏ Như Nguyệt', nhom: 'ban', cach: 'Chặng 2 · hộp gỗ sau vách chùa' },
  { id: 'khienMay', ten: 'Khiên Mây Thiên Trường', nhom: 'tayNgan', cach: 'Chặng 2 · làng đan mây' },
  { id: 'giapThienMac', ten: 'Giáp Thiên Mạc', nhom: 'giap', cach: 'Chặng 2 · người lính cuối cùng của đội chặn hậu' },
  { id: 'guomHamTu', ten: 'Gươm Hàm Tử', nhom: 'tayNgan', cach: 'Chặng 3 · trận Hàm Tử' },
  { id: 'muDong', ten: 'Mũ Đồng Đình Làng', nhom: 'giap', cach: 'Chặng 3 · Lòng dân Vạn Kiếp' },
  { id: 'aoChamVa', ten: 'Áo Chàm Vá', nhom: 'giap', cach: 'Chặng 3 · bà cụ ở Thăng Long' },
  { id: 'daoXoay', ten: 'Đao Xoáy', nhom: 'canDai', cach: 'Chặng 3 · trùm Mãnh Cát' },
  { id: 'giaoCocLim', ten: 'Giáo Cọc Lim', nhom: 'canDai', cach: 'Chặng 4 · chuyến cọc' },
  { id: 'dayRai', ten: 'Dây quấn tay của Rái', nhom: 'tayKhong', cach: 'Chặng 4 · sau Vân Đồn' },
];

/* bảng rơi cố định: mỗi `moi` lần hạ loại đó thì rơi món / vật liệu */
const BANG_ROI = {
  giacDao: { dong: 3, moi: 3, do: ['daoDai', 0] }, giacGuom: { dong: 3, moi: 3, do: ['guom', 0] },
  giacCung: { dong: 2, moi: 2, vl: ['sat', 1] }, hanKhien: { dong: 4, moi: 2, vl: ['sat', 1] },
  ky: { dong: 6, moi: 1, vl: ['da', 1] }, doiTruong: { dong: 10, moi: 1, do: ['chuy', 1], vl: ['sat', 2], vp: ['caoLa', 1] },
  canVe: { dong: 6, moi: 2, do: ['giapVay', 2] }, tuongGiac: { dong: 30, moi: 1, do: ['daoDai', 3, 'luoiMong'], vl: ['lim', 1] },
};
const THUONG_BAI = [['guom', 1, 'Gươm (Tốt)'], ['khienDao', 1, 'Khiên + đao (Tốt)'], ['giapDa', 1, 'Giáp da (Tốt)'], ['daoSatThat', 4, 'Đao Sát Thát (Bảo khí)'], ['daoDai', 2, 'Đao dài (Quân khí)']];
const MO_THAY = ['canDai', 'tayNgan', 'ban', 'nang'];

/* ---------- trạng thái ---------- */
let uid = 1;
const moi = (ma, bac = 0, net = null) => ({ id: uid++, ma, bac, ben: BAC[bac].ben, net: net || (DO[ma].bk ? 'satThat' : null) });
function macDinh() {
  const a = moi('giao'), b = moi('guom'), c = moi('aoVai');
  return { cap: 1, kn: 0, diem: 0, cs: { mau: 0, the: 0, tru: 0, khi: 0 }, net: {}, netCho: [], thuan: { canDai: 0, tayNgan: 0, nang: 0, ban: 0, tayKhong: 0 }, thay: {},
    do: [a, b, c], deo: { vk1: a.id, vk2: b.id, giap: c.id }, vp: { caoLa: 2, comNam: 1, ruou: 0 }, vl: { sat: 0, da: 0, lim: 0, sung: 0 }, dong: 20,
    nhanh: ['caoLa', 'comNam', 'ruou', null], baiDat: {}, demRoi: {}, noiTran: false, cong: 0, uid: 4 };
}
export let S = macDinh();
export function tai() { try { const t = JSON.parse(localStorage.getItem(KHOA)); if (t && t.cap) { S = { ...macDinh(), ...t }; uid = S.uid || 100; } } catch { /* */ } }
export function luu() { S.uid = uid; try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch { /* */ } }
export function xoa() { S = macDinh(); uid = 4; luu(); }
tai();

export const tran = () => (S.noiTran ? 15 : 8);
export const knCan = (c) => 40 + 30 * c;
const timDo = (id) => S.do.find((d) => d.id === id);
export const tenDo = (d) => `${DO[d.ma].ten}${d.net === 'luoiMong' ? ' · Lưỡi mỏng' : ''}`;
export const bacThuan = (nhom) => { let b = 0; for (let i = 0; i < 5; i++) if (S.thuan[nhom] >= THUAN_MOC[i]) b = i; return b; };

/* ---------- phiên (một lần chơi bài) ---------- */
let ctx = null, phien = null;
export function batDau(c) { ctx = c; phien = { kn: 0, dong: 0, nhan: [], len: 0 }; }
const ghi = (txt) => { if (phien) phien.nhan.push(txt); };

export function themKn(n, noi = true) {
  if (n <= 0) return;
  n = Math.round(n); if (phien) phien.kn += n;
  if (S.cap >= tran()) { S.cong += n; return; }
  S.kn += n;
  while (S.cap < tran() && S.kn >= knCan(S.cap)) {
    S.kn -= knCan(S.cap); S.cap++; S.diem += 3; if (phien) phien.len++;
    if (NET[S.cap] && !S.net[S.cap]) S.netCho.push(S.cap);
    if (noi && ctx) { ctx.chu(ctx.phong.root.position, `LÊN CẤP ${S.cap}!`, '#ffd060', 28); ctx.am('thang'); }
  }
  if (S.cap >= tran()) { S.cong += S.kn; S.kn = 0; }
}
function themThuan(vk, n) {
  const nh = NHOM_VK[vk] || 'tayKhong', truoc = bacThuan(nh);
  S.thuan[nh] = Math.min(S.thay[nh] ? 99999 : THUAN_MOC[2] - 1, S.thuan[nh] + n);
  const sau = bacThuan(nh);
  if (sau > truoc && ctx) ctx.chu(ctx.phong.root.position, `${NHOM[nh]}: ${THUAN_TEN[sau]}`, '#bff0d8', 18);
}

/* ---------- Phong theo tiến độ ---------- */
export function loaiPhong() {   // dùng trước taoQuan
  const v1 = timDo(S.deo.vk1), v2 = timDo(S.deo.vk2), g = timDo(S.deo.giap);
  return { vk: v1 ? DO[v1.ma].vk : 'khong', vk2: v2 ? DO[v2.ma].vk : null, giap: g ? DO[g.ma].giap : 0, giapMac: g ? DO[g.ma].mac : null,
    hp: 100 + S.cs.mau * 6, tru: 70 + S.cs.tru * 5 };
}
export function apDung(u) {   // sau taoQuan
  u.tay = 1; u.theMax = 100 + S.cs.the * 5; u.the = u.theMax; u.khiK = 1 + S.cs.khi * .04;
  u.gatCua = S.net[5] === 'matTinh' ? .25 : .2; u.theK = S.net[10] === 'chayDai' ? .75 : 1; u.chanVung = S.net[10] === 'chanVung';
  u.hoVang = S.net[15] === 'hoVang'; u.tayNhanh = S.net[15] === 'tayNhanh';
  u.satFn = (att, def, o) => {
    const it = vkCam(att); if (!it) return;
    const b = BAC[it.bac]; o.k *= b.k * (it.ben <= 0 ? .5 : 1) * THUAN_K[bacThuan(NHOM_VK[DO[it.ma].vk])];
    if (it.net === 'luoiMong') o.truK *= 1.2;
    if (it.net === 'satThat' && att.sauHo) { o.truK *= 20; att.sauHo = false; ctx?.chu(def.root.position, 'Sát Thát!', '#ffd060', 20); }
    if (def.giap > 0) mon(it, 1);
  };
  u.giapFn = (def, att, o) => {
    const g = timDo(S.deo.giap); if (S.net[5] === 'daDay' && !o.nang && !o.ten) o.k *= .9;
    if (!g) return; if (g.bac >= 3) o.k *= .9; if (g.ben <= 0 && DO[g.ma].giap > 0) o.k *= 1.2; mon(g, 1);
  };
}
const vkCam = (u) => timDo(u.tay === 2 ? S.deo.vk2 : S.deo.vk1);
function mon(it, n) { const sau = Math.max(it.bac === 4 ? 1 : 0, it.ben - n); if (it.ben > 0 && sau === 0 && ctx) ctx.chu(ctx.phong.root.position, `${tenDo(it)} hỏng – về lò rèn sửa`, '#ff8060', 16); it.ben = sau; }
export function doiTay(u) { u.tay = u.tay === 2 ? 1 : 2; if (u.tayNhanh) u.mienThe = true; }

/* ---------- sự kiện trận ---------- */
nghe('ra', ({ u, att, bat }) => {
  if (!ctx || !ctx.phong || u.phe === ctx.phong.phe) return;
  const laPhong = att === ctx.phong;
  themKn((u.tuong ? 150 : u.la === 2 ? 30 : 5) * (bat ? 1.5 : 1) * (laPhong ? 1 : .2));
  if (laPhong) themThuan(ctx.phong.vk, 4);
  const b = BANG_ROI[u.loai]; if (!b) return;
  S.dong += b.dong; if (phien) phien.dong += b.dong;
  const dem = S.demRoi[u.loai] = (S.demRoi[u.loai] || 0) + 1;
  if (dem % b.moi) return;
  const p = u.root.position;
  if (b.do) { const d = moi(b.do[0], b.do[1], b.do[2]); S.do.push(d); ghi(`<b style="color:${BAC[d.bac].mau}">${tenDo(d)} (${BAC[d.bac].ten})</b>`); ctx.chu(p, `+ ${tenDo(d)}`, BAC[d.bac].mau, 16); }
  if (b.vl) { S.vl[b.vl[0]] = (S.vl[b.vl[0]] || 0) + b.vl[1]; ghi(`${VL[b.vl[0]].ten} ×${b.vl[1]}`); }
  if (b.vp) { S.vp[b.vp[0]] = (S.vp[b.vp[0]] || 0) + b.vp[1]; ghi(`${VP[b.vp[0]].ten} ×${b.vp[1]}`); }
});
nghe('trung', ({ att, def }) => { if (ctx && att === ctx.phong && def.phe !== att.phe) themThuan(att.vk, 1); });
nghe('gat', ({ def }) => { if (ctx && def === ctx.phong) themThuan(def.vk, 2); });
nghe('do', ({ def }) => { if (ctx && def === ctx.phong) { const it = vkCam(def); if (it) mon(it, 1); } });

/* ---------- ô nhanh ---------- */
let hoiT = 0;
export function dungNhanh(i) {
  const ma = S.nhanh[i], u = ctx?.phong; if (!ma || !u || !songSot(u)) return;
  if (!(S.vp[ma] > 0)) { ctx.chu(u.root.position, `Hết ${VP[ma].ten}`, '#c8b183', 14); return; }
  if (ma === 'ruou' && !ctx.ta) { ctx.chu(u.root.position, 'Không có ngũ để mời', '#c8b183', 14); return; }
  S.vp[ma]--;
  if (ma === 'caoLa') hoiT = 10;
  if (ma === 'comNam') u.the = u.theMax;
  if (ma === 'ruou') ctx.doiSk(ctx.ta, 10);
  ctx.chu(u.root.position, VP[ma].ten, '#bff0d8', 16);
}
export function capNhat(dt) { const u = ctx?.phong; if (hoiT > 0 && u && songSot(u)) { hoiT -= dt; u.hp = Math.min(u.hpMax, u.hp + 3 * dt); } }

/* ---------- hết bài ---------- */
export function ketBai(i, thang) {
  hoiT = 0;
  if (thang) {
    const lan = S.baiDat[i] || 0; S.baiDat[i] = lan + 1;
    themKn([100, 50, 20][Math.min(lan, 2)], false);
    if (!lan) {
      const [ma, bac, ten] = THUONG_BAI[i] || THUONG_BAI[0]; const d = moi(ma, bac); S.do.push(d); ghi(`Thưởng của Phạm Ngũ Lão: <b style="color:${BAC[bac].mau}">${ten}</b>`);
      if (MO_THAY[i] && !S.thay[MO_THAY[i]]) { S.thay[MO_THAY[i]] = true; ghi(`Có thầy dạy nhóm <b>${NHOM[MO_THAY[i]]}</b>: qua được bậc Thạo`); }
    }
  }
  luu();
  const p = phien || { kn: 0, dong: 0, nhan: [], len: 0 };
  return `+${p.kn} kinh nghiệm${p.len ? ` · <b style="color:#ffd060">lên ${p.len} cấp</b>` : ''} · +${p.dong} đồng` + (p.nhan.length ? `<br>${p.nhan.join(' · ')}` : '') + (S.diem || S.netCho.length ? '<br><b style="color:#ffd060">Có điểm cộng / nết chờ chọn – mở Túi đồ.</b>' : '');
}

/* ---------- túi đồ (giao diện) ---------- */
const bacBox = (d) => `border-left:4px solid ${BAC[d.bac].mau}`;
const benBar = (d) => `<span class="ben"><i style="width:${Math.round(d.ben / BAC[d.bac].ben * 100)}%;background:${d.ben ? BAC[d.bac].mau : '#c0392b'}"></i></span>`;
export function veTui(el, tab = 'nv', thongBao = '') {
  const T = { nv: 'Nhân vật', do: 'Vũ khí & giáp', vp: 'Vật phẩm & chợ', ren: 'Lò rèn của Đá', bk: 'Sổ bảo khí' };
  let h = `<div class="tuiDau"><b>Túi đồ của Phong</b><span>${S.dong} đồng</span><button data-a="dong">✕</button></div><div class="tuiTab">${Object.entries(T).map(([k, t]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  if (thongBao) h += `<div class="tuiTB">${thongBao}</div>`;
  h += '<div class="tuiThan">';
  if (tab === 'nv') {
    const can = knCan(S.cap), full = S.cap >= tran();
    h += `<div class="the2"><b>Cấp ${S.cap}</b> / trần ${tran()} <label class="nho"><input type="checkbox" data-a="noi" ${S.noiTran ? 'checked' : ''}> nới trần lên 15 (thử nết)</label>
      <div class="thanh2"><i style="width:${full ? 100 : S.kn / can * 100}%"></i></div><span class="nho">${full ? `Đủ trần – kinh nghiệm dồn vào sổ công (${S.cong})` : `${S.kn} / ${can} kinh nghiệm`}</span></div>`;
    h += `<div class="the2"><b>Điểm cộng: ${S.diem}</b>${[['mau', 'Máu', '+6'], ['the', 'Thể lực', '+5'], ['tru', 'Trụ', '+5'], ['khi', 'Khí', 'nạp +4%']].map(([k, t, m]) => `<div class="dong2"><span>${t}</span><b>${S.cs[k]}</b><span class="nho">${m} mỗi điểm</span><button data-a="cong" data-k="${k}" ${S.diem ? '' : 'disabled'}>+</button></div>`).join('')}</div>`;
    h += `<div class="the2"><b>Nết</b> <span class="nho">mỗi 5 cấp chọn một</span>${Object.entries(NET).map(([c, ds]) => `<div class="dong2"><span>Cấp ${c}</span>${S.net[c] ? `<b>${ds.find((d) => d[0] === S.net[c])[1]}</b><span class="nho">${ds.find((d) => d[0] === S.net[c])[2]}</span>` : S.netCho.includes(+c) ? ds.map(([k, t, m]) => `<button data-a="net" data-c="${c}" data-k="${k}" title="${m}">${t}<small>${m}</small></button>`).join('') : `<span class="nho">${S.cap >= c ? '' : 'chưa tới'}</span>`}</div>`).join('')}</div>`;
    h += `<div class="the2"><b>Thuần thục vũ khí</b>${Object.entries(NHOM).map(([k, t]) => { const b = bacThuan(k), lo = THUAN_MOC[b], hi = THUAN_MOC[b + 1]; return `<div class="dong2"><span>${t}</span><b>${THUAN_TEN[b]}</b><div class="thanh2 nho2"><i style="width:${hi ? (S.thuan[k] - lo) / (hi - lo) * 100 : 100}%"></i></div><span class="nho">${b === 1 && S.thuan[k] >= THUAN_MOC[2] - 1 && !S.thay[k] ? `cần thầy: ${THAY[k]}` : `sát thương ×${THUAN_K[b]}`}</span></div>`; }).join('')}</div>`;
    h += `<div class="the2"><button data-a="xoa" class="nguy">Xoá tiến độ, chơi lại từ đầu</button></div>`;
  }
  if (tab === 'do') {
    const deo = (d) => (d.id === S.deo.vk1 ? 'tay 1' : d.id === S.deo.vk2 ? 'tay 2' : d.id === S.deo.giap ? 'đang mặc' : '');
    h += `<p class="nho">Đổi đồ có hiệu lực từ bài sau. Viền màu là bậc. Đồ Quân khí có dấu kho: giáp phải có chức chính quân mới được mặc; nộp kho đổi lấy công.</p>`;
    for (const d of [...S.do].sort((a, b) => b.bac - a.bac)) {
      const D = DO[d.ma], dg = deo(d), net = d.net && NET_NHAN[d.net];
      h += `<div class="mon" style="${bacBox(d)}"><div><b>${tenDo(d)}</b> <span style="color:${BAC[d.bac].mau}">${BAC[d.bac].ten}</span> ${dg ? `<em>${dg}</em>` : ''}<br><span class="nho">${D.loai === 'vk' ? `${VKP[D.vk]?.ten || ''} · sức ×${BAC[d.bac].k}` : `giáp bậc ${D.giap}${D.canChuc ? ' · cần chức' : ''}`}${net ? ` · ${net}` : ''}</span> ${benBar(d)}</div><div class="nut2">`;
      if (D.loai === 'vk') h += `<button data-a="deo" data-o="vk1" data-id="${d.id}" ${dg ? 'disabled' : ''}>Tay 1</button><button data-a="deo" data-o="vk2" data-id="${d.id}" ${dg ? 'disabled' : ''}>Tay 2</button>`;
      else h += `<button data-a="deo" data-o="giap" data-id="${d.id}" ${dg ? 'disabled' : ''}>Mặc</button>`;
      if (!dg && d.bac === 2) h += `<button data-a="nop" data-id="${d.id}">Nộp kho (+40 công)</button>`;
      else if (!dg && d.bac < 2) h += `<button data-a="ban" data-id="${d.id}">Bán (${d.bac ? 6 : 2} đ)</button>`;
      h += '</div></div>';
    }
  }
  if (tab === 'vp') {
    h += `<div class="the2"><b>Ô nhanh trong trận</b> <span class="nho">phím 1–4 (khi không mở vòng lệnh) hoặc bấm ô dưới bảng ngũ</span>${S.nhanh.map((ma, i) => `<div class="dong2"><span>Ô ${i + 1}</span><select data-a="nhanh" data-i="${i}"><option value="">– trống –</option>${Object.entries(VP).map(([k, v]) => `<option value="${k}" ${k === ma ? 'selected' : ''}>${v.ten}</option>`).join('')}</select></div>`).join('')}</div>`;
    h += `<div class="the2"><b>Vật phẩm</b>${Object.entries(VP).map(([k, v]) => `<div class="dong2"><span>${v.ten}</span><b>×${S.vp[k] || 0}</b><span class="nho">${v.mo}</span><button data-a="mua" data-k="${k}" ${S.dong >= v.gia ? '' : 'disabled'}>Mua (${v.gia} đ)</button></div>`).join('')}</div>`;
    h += `<div class="the2"><b>Vật liệu</b>${Object.entries(VL).map(([k, v]) => `<div class="dong2"><span>${v.ten}</span><b>×${S.vl[k] || 0}</b>${v.gia ? `<button data-a="muaVL" data-k="${k}" ${S.dong >= v.gia ? '' : 'disabled'}>Mua (${v.gia} đ)</button>` : '<span class="nho">chỉ nhặt từ giặc, trùm</span>'}</div>`).join('')}</div>`;
  }
  if (tab === 'ren') {
    h += `<p class="nho">Đá: <i>"Sửa thì rẻ. Rèn lên Tốt cần sắt. Danh khí thì phải thợ giỏi, mà tôi chưa đủ tay – đợi qua mùa giặc này."</i> (Danh khí rèn từ chặng 2)</p>`;
    for (const d of S.do.filter((x) => x.bac < 4 || x.ben < BAC[x.bac].ben)) {
      const thieu = BAC[d.bac].ben - d.ben, giaSua = Math.ceil(thieu / 2);
      h += `<div class="mon" style="${bacBox(d)}"><div><b>${tenDo(d)}</b> <span style="color:${BAC[d.bac].mau}">${BAC[d.bac].ten}</span><br>${benBar(d)} <span class="nho">${d.ben}/${BAC[d.bac].ben}</span></div><div class="nut2">
        <button data-a="sua" data-id="${d.id}" ${thieu && S.dong >= giaSua ? '' : 'disabled'}>Sửa (${giaSua} đ)</button>
        ${d.bac === 0 ? `<button data-a="nang" data-id="${d.id}" ${S.dong >= 20 && S.vl.sat >= 2 ? '' : 'disabled'}>Rèn lên Tốt (20 đ + 2 sắt)</button>` : d.bac === 1 ? '<button disabled>Rèn Danh khí: cần thợ có tên</button>' : ''}</div></div>`;
    }
  }
  if (tab === 'bk') {
    h += `<p class="nho">Mỗi bảo khí chỉ có một chiếc. Truyện mở dần: dòng đầu khi có món, dòng hai khi nhóm vũ khí đạt Tinh, dòng cuối khi Bậc thầy.</p>`;
    for (const b of BAO_KHI) {
      const co = S.do.some((d) => d.ma === b.id), bt = b.nhom in NHOM ? bacThuan(b.nhom) : 0;
      h += `<div class="mon" style="border-left:4px solid ${co ? BAC[4].mau : '#4a3a2c'}"><div><b>${co ? b.ten : '???'}</b> <span class="nho">${b.cach}</span>${co && b.truyen ? `<div class="truyen">${b.truyen.map((l, i) => (i === 0 || (i === 1 && bt >= 3) || (i === 2 && bt >= 4) ? `<p>${l}</p>` : `<p class="nho">… (mở khi ${NHOM[b.nhom]} đạt ${THUAN_TEN[i + 2]})</p>`)).join('')}</div>` : ''}</div></div>`;
    }
  }
  el.innerHTML = h + '</div>';
  el.onclick = (e) => {
    const b = e.target.closest('button,input'); if (!b) return;
    if (b.dataset.tab) return veTui(el, b.dataset.tab);
    const a = b.dataset.a, id = +b.dataset.id, d = timDo(id); let tb = '';
    if (a === 'dong') { el.parentElement.style.display = 'none'; el.dispatchEvent(new Event('dong')); return; }
    if (a === 'noi') { S.noiTran = b.checked; while (S.cap < tran() && S.cong > 0) { const n = Math.min(S.cong, knCan(S.cap)); S.cong -= n; themKn(n, false); if (phien) phien.kn -= n; } }
    if (a === 'cong' && S.diem > 0) { S.cs[b.dataset.k]++; S.diem--; }
    if (a === 'net') { S.net[b.dataset.c] = b.dataset.k; S.netCho = S.netCho.filter((c) => c !== +b.dataset.c); tb = 'Đã chọn nết – có hiệu lực từ bài sau.'; }
    if (a === 'xoa') { if (!confirm('Xoá toàn bộ cấp, đồ và tiền?')) return; xoa(); tb = 'Đã xoá tiến độ.'; }
    if (a === 'deo' && d) { if (DO[d.ma].canChuc) tb = 'Giáp kho triều chỉ chính quân trở lên mới được mặc. Nộp kho để lấy công.'; else { S.deo[b.dataset.o] = id; tb = `${tenDo(d)} → ${b.dataset.o === 'giap' ? 'mặc' : b.dataset.o === 'vk1' ? 'tay 1' : 'tay 2'}.`; } }
    if (a === 'nop' && d) { S.do = S.do.filter((x) => x !== d); themKn(40, false); tb = 'Nộp kho: +40 công (kinh nghiệm).'; }
    if (a === 'ban' && d) { S.do = S.do.filter((x) => x !== d); S.dong += d.bac ? 6 : 2; }
    if (a === 'mua') { const v = VP[b.dataset.k]; if (S.dong >= v.gia) { S.dong -= v.gia; S.vp[b.dataset.k] = (S.vp[b.dataset.k] || 0) + 1; } }
    if (a === 'muaVL') { const v = VL[b.dataset.k]; if (S.dong >= v.gia) { S.dong -= v.gia; S.vl[b.dataset.k]++; } }
    if (a === 'sua' && d) { const g = Math.ceil((BAC[d.bac].ben - d.ben) / 2); if (S.dong >= g) { S.dong -= g; d.ben = BAC[d.bac].ben; tb = `Đá sửa xong ${tenDo(d)}.`; } }
    if (a === 'nang' && d && d.bac === 0 && S.dong >= 20 && S.vl.sat >= 2) { S.dong -= 20; S.vl.sat -= 2; d.bac = 1; d.ben = BAC[1].ben; tb = `Đá rèn lại: ${tenDo(d)} giờ là đồ Tốt.`; }
    luu(); veTui(el, [...el.querySelectorAll('.tuiTab button')].find((x) => x.classList.contains('on'))?.dataset.tab || tab, tb);
  };
  el.onchange = (e) => { const s = e.target; if (s.dataset.a === 'nhanh') { S.nhanh[+s.dataset.i] = s.value || null; luu(); } };
}
