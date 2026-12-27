/* Sân tập – tiến độ của Phong: cấp, điểm cộng, nết, thuần thục, đồ 5 bậc (độ bền), bảng rơi cố định, vật phẩm, ô nhanh,
   lò rèn, chợ, sổ bảo khí. Thiết kế: thiet-ke/GDD.md §5–6, bảo khí: KICH_BAN.md 8.1c. Lưu localStorage `xk_sttien`. */
import * as THREE from 'three';
import { nghe, songSot, VKP } from './quan.js';
import { anhVK, anhGiap, anhVat, Bup } from './anh-do.js';

const KHOA = 'xk_sttien';
export const BAC = [
  { ten: 'Thường', mau: '#9a7a55', k: 1, ben: 40 },
  { ten: 'Tốt', mau: '#6f9a7c', k: 1.12, ben: 60 },
  { ten: 'Quân khí', mau: '#6c86b8', k: 1.25, ben: 80 },
  { ten: 'Danh khí', mau: '#d0523a', k: 1.38, ben: 100 },
  { ten: 'Bảo khí', mau: '#e0b84a', k: 1.5, ben: 100 },
];
const NHOM_VK = { giao: 'canDai', mac: 'canDai', daoDai: 'canDai', gay: 'canDai', kich: 'canDai', guom: 'tayNgan', daoTamKhi: 'tayNgan', khienDao: 'tayNgan', chuy: 'nang', riu: 'nang', no: 'ban', cung: 'ban', khong: 'tayKhong' };
export const NHOM = { canDai: 'Cán dài', tayNgan: 'Tay ngắn', nang: 'Nặng', ban: 'Bắn', tayKhong: 'Tay không' };
const THAY = { canDai: 'Phạm Ngũ Lão (đạt Bài 1)', tayNgan: 'Dã Tượng (đạt Bài 2)', ban: 'Lụa (đạt Bài 3)', nang: 'Đá (đạt Bài 4)', tayKhong: 'đòn Xuyên Hè – tự luyện' };
const THUAN_MOC = [0, 30, 90, 200, 400], THUAN_TEN = ['Vụng', 'Quen', 'Thạo', 'Tinh', 'Bậc thầy'], THUAN_K = [1, 1.05, 1.1, 1.15, 1.2];
const NET = {
  5: [['matTinh', 'Mắt tinh', 'Cửa sổ gạt rộng thêm 0,05 giây'], ['daDay', 'Da dày', 'Đòn thường trúng người −10%']],
  10: [['chanVung', 'Chân vững', 'Kỵ phi qua không quật ngã được'], ['chayDai', 'Chạy dai', 'Chạy và vung tốn thể lực −25%']],
  15: [['hoVang', 'Hô vang', 'Hô xa thêm 4 m, chỉ tốn 30 Khí'], ['tayNhanh', 'Tay nhanh', 'Đổi vũ khí xong, đòn đầu không tốn thể lực']],
};
const NET_NHAN = { luoiMong: 'Lưỡi mỏng: phá Trụ +20%', tamKhi: 'Tam khí – trúng 3 đòn liền mà không bị đánh lại thì vàng, bạc, đồng trên lưỡi sáng lên; đòn thứ 4 phá Trụ và xuyên giáp' };

/* đồ: vũ khí theo `vk` của quan.js, giáp theo bậc giáp, vật phẩm, vật liệu */
export const DO = {
  giao: { ten: 'Giáo', loai: 'vk', vk: 'giao' }, mac: { ten: 'Mác', loai: 'vk', vk: 'mac' }, daoDai: { ten: 'Đao dài', loai: 'vk', vk: 'daoDai' },
  guom: { ten: 'Gươm', loai: 'vk', vk: 'guom' }, khienDao: { ten: 'Khiên + đao', loai: 'vk', vk: 'khienDao' }, chuy: { ten: 'Chuỳ', loai: 'vk', vk: 'chuy' },
  aoVai: { ten: 'Áo vải dày', loai: 'giap', giap: 0 }, giapDa: { ten: 'Giáp da', loai: 'giap', giap: 1, mac: 'da' },
  giapVay: { ten: 'Giáp vảy kho triều', loai: 'giap', giap: 2, mac: 'chinhQuan', canChuc: true },
  daoSatThat: { ten: 'Đao Sát Thát', loai: 'vk', vk: 'daoTamKhi', bk: true },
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
    hinh: 'Đao cẩn tam khí: thân 64 cm một lưỡi, sống dày, khảm vàng – bạc – đồng thành văn mây hình khánh và cánh sen. Phỏng theo Bảo vật quốc gia đào được ở Hoàng thành Thăng Long (thế kỷ XIV); lá chắn tay và chuôi trong game là phục dựng.',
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
const moi = (ma, bac = 0, net = null) => ({ id: uid++, ma, bac, ben: BAC[bac].ben, net: net || (DO[ma].bk ? 'tamKhi' : null) });
function macDinh() {
  const a = moi('giao'), b = moi('guom'), c = moi('aoVai');
  return { cap: 1, kn: 0, diem: 0, cs: { mau: 0, the: 0, tru: 0, khi: 0 }, net: {}, netCho: [], thuan: { canDai: 0, tayNgan: 0, nang: 0, ban: 0, tayKhong: 0 }, thay: {},
    do: [a, b, c], deo: { vk1: a.id, vk2: b.id, giap: c.id }, vp: { caoLa: 2, comNam: 1, ruou: 0 }, vl: { sat: 0, da: 0, lim: 0, sung: 0 }, dong: 20,
    nhanh: ['caoLa', 'comNam', 'ruou', null], baiDat: {}, demRoi: {}, noiTran: false, cong: 0, uid: 4 };
}
export let S = macDinh();
export function tai() { try { const t = JSON.parse(localStorage.getItem(KHOA)); if (t && t.cap) { S = { ...macDinh(), ...t }; uid = S.uid || 100; S.do.forEach((d) => { if (d.net === 'satThat') d.net = 'tamKhi'; }); } } catch { /* */ } }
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
export function batDau(c) { ctx = c; phien = { kn: 0, dong: 0, nhan: [], len: 0, moi: [] }; }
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
    if (it.net === 'tamKhi') tamKhi(att, def, o);
    if (def.giap > 0) mon(it, 1);
  };
  u.giapFn = (def, att, o) => {
    if (def.tamKhi) { def.tamKhi = 0; def.tamPha = null; sangTam(def); }
    const g = timDo(S.deo.giap); if (S.net[5] === 'daDay' && !o.nang && !o.ten) o.k *= .9;
    if (!g) return; if (g.bac >= 3) o.k *= .9; if (g.ben <= 0 && DO[g.ma].giap > 0) o.k *= 1.2; mon(g, 1);
  };
}
/* nết Tam khí: đếm đòn (mỗi lần ra đòn tính một, dù trúng mấy tên) trúng liền mà Phong không bị trúng lại */
function tamKhi(att, def, o) {
  const a = att.atk, bung = () => { o.truK *= 20; o.k *= 1.25; o.xuyen = true; };
  if (a && att.tamPha === a) return bung();
  if (!a || a === att.tamAtk) return;
  att.tamAtk = a;
  if ((att.tamKhi || 0) >= 3) { att.tamPha = a; att.tamKhi = 0; bung(); ctx?.chu(def.root.position, 'TAM KHÍ!', '#ffe08a', 24); ctx?.am?.('lien'); }
  else att.tamKhi = (att.tamKhi || 0) + 1;
  sangTam(att);
}
function sangTam(u) {   // vệt sáng vàng–bạc dọc lưỡi, đậm dần theo số đòn
  if (!u.tamSang) {
    const g = u.vkTay?.daoTamKhi?.[0]; if (!g) return;
    u.tamSang = new THREE.Mesh(new THREE.BoxGeometry(.026, .07, .68), new THREE.MeshBasicMaterial({ color: 0xffe6a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    u.tamSang.position.set(0, -.006, .44); u.tamSang.renderOrder = 6; g.add(u.tamSang);
  }
  const n = u.tamKhi || 0; u.tamSang.material.opacity = [0, .12, .25, .6][n]; u.tamSang.material.color.set(n >= 3 ? 0xfff0b0 : 0xd8d0c0);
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
  if (b.do) { const d = moi(b.do[0], b.do[1], b.do[2]); S.do.push(d); phien?.moi.push(d.id); ghi(`<b style="color:${BAC[d.bac].mau}">${tenDo(d)} (${BAC[d.bac].ten})</b>`); ctx.chu(p, `+ ${tenDo(d)}`, BAC[d.bac].mau, 16); }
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
      const [ma, bac, ten] = THUONG_BAI[i] || THUONG_BAI[0]; const d = moi(ma, bac); S.do.push(d); phien?.moi.push(d.id); ghi(`Thưởng của Phạm Ngũ Lão: <b style="color:${BAC[bac].mau}">${ten}</b>`);
      if (MO_THAY[i] && !S.thay[MO_THAY[i]]) { S.thay[MO_THAY[i]] = true; ghi(`Có thầy dạy nhóm <b>${NHOM[MO_THAY[i]]}</b>: qua được bậc Thạo`); }
    }
  }
  luu();
  const p = phien || { kn: 0, dong: 0, nhan: [], len: 0, moi: [] };
  let anh = ''; try { anh = p.moi.map(timDo).filter(Boolean).map((d) => `<img class="anhKq" src="${anhMon(d)}" style="--m:${BAC[d.bac].mau}" title="${tenDo(d)}">`).join(''); } catch { /* */ }
  return `+${p.kn} kinh nghiệm${p.len ? ` · <b style="color:#ffd060">lên ${p.len} cấp</b>` : ''} · +${p.dong} đồng` + (anh ? `<div class="kqAnh">${anh}</div>` : '') + (p.nhan.length ? `<br>${p.nhan.join(' · ')}` : '') + (S.diem || S.netCho.length ? '<br><b style="color:#ffd060">Có điểm cộng / nết chờ chọn – mở Túi đồ.</b>' : '');
}

/* ---------- thuyết minh bốn chỉ số (HUD bấm vào tên, trang Nhân vật) ---------- */
export const CHI_SO_TEN = { mau: ['Máu', '#c0392b'], the: ['Thể lực', '#d0a540'], tru: ['Trụ', '#8fae95'], khi: ['Khí', '#ff8a3a'] };
export function moTaChiSo(k, u = null) {
  const c = S.cs, nap = 1 + c.khi * .04, [ten, mau] = CHI_SO_TEN[k];
  const ht = (x, max) => (u ? `<b>${Math.round(x)}</b> / ${Math.round(max)}` : `tối đa <b>${Math.round(max)}</b>`);
  const B = {
    mau: [`Sức sống của Phong. Về 0 là gục. Hiện ${ht(u?.hp, 100 + c.mau * 6)} (gốc 100, +6 mỗi điểm cộng: ${c.mau}).`,
      ['<b>Mất khi trúng đòn.</b> Phong chịu 60% so với lính thường; giáp giảm thêm tuỳ kiểu đòn (chém, đâm, đập, tên).', 'Trúng <b>sau lưng ×1,5</b>, trúng <b>lúc đang choáng ×1,6</b>.', '<b>Hồi:</b> cao lá (+30 trong 10 giây, ô nhanh 1–4), nghỉ giữa các đợt.'],
      'Mẹo: lùi cho cả bọn giặc ở trước mặt; dấu đỏ "!" trên đầu là đứa sắp đâm lén sau lưng.'],
    the: [`Sức để ra đòn, né, chạy. Hiện ${ht(u?.the, 100 + c.the * 5)} (gốc 100, +5 mỗi điểm cộng: ${c.the}).`,
      [`<b>Tốn:</b> đòn nhẹ 10 · đòn nặng 22 (phải còn ít nhất nửa số đó) · né 20 (cần còn 12) · chạy 9/giây · đỡ một đòn 8.${S.net[10] === 'chayDai' ? ' <b>Chạy dai:</b> vung và chạy tốn ít hơn 25%.' : ''}`, '<b>Hồi:</b> 22/giây khi đứng hoặc đi thường · 6/giây khi giữ đỡ · 2/giây khi chạy.', 'Gạt thành công <b>+10</b> ngay; cơm nắm làm đầy ngay.'],
      'Mẹo: hết thể lực thì không đánh, không né được – đừng bấm đánh liên tục, đánh xong lùi một nhịp.'],
    tru: [`Thế đứng vững – chỉ số quyết định ai bị choáng trước. Hiện ${ht(u?.tru, 70 + c.tru * 5)} (gốc 70, +5 mỗi điểm cộng: ${c.tru}).`,
      ['<b>Mất khi:</b> đỡ đòn (có khiên chỉ mất 55%), trúng đòn (sau lưng ×1,4), bị đẩy khiên, bị kết đòn "Hất".', '<b>Về 0 → choáng</b> (Phong 1 giây, lính 1,7 giây): đứng im, trúng đòn đau ×1,6, bị đánh thêm thì ngã.', '<b>Hồi</b> 14/giây khi 1,5 giây không trúng đòn.', '<b>Dùng để thắng:</b> phá Trụ giặc bằng gạt (−38), đòn nặng, nhịp 3, kết đòn. Giặc choáng (vòng trắng) → bấm <kbd>J</kbd> sát người để <b>bắt sống</b>, có thêm công.'],
      'Mẹo: đỡ mãi cũng hết Trụ, giặc khôn thấy cậu đỡ lâu sẽ đánh mạnh phá đỡ – gạt đúng lúc lưỡi tới.'],
    khi: [`Năng lượng cho hô và chiêu, từ 0 đến 100, vào trận có sẵn 30.${u ? ` Hiện <b>${Math.round(u.khi)}</b>.` : ''} Nạp <b>×${nap.toFixed(2)}</b> (+4% mỗi điểm cộng: ${c.khi}).`,
      ['<b>Được Khí</b> (trước khi nhân): gạt +12 · mỗi đòn trúng +3 · liên hoàn từ đòn thứ 3 +2 · hạ lính +8 · hạ đội trưởng +30 · bắt sống +15.', `<b><kbd>H</kbd> hô "Sát Thát!"</b> tốn ${S.net[15] === 'hoVang' ? 30 : 40}: ngũ ta quanh ${S.net[15] === 'hoVang' ? 14 : 10} m +25 sĩ khí, giặc quanh ${S.net[15] === 'hoVang' ? 12 : 8} m −10. `, '<b><kbd>R</kbd> chiêu theo vũ khí</b> tốn 50 (giáo: Xông đâm · đao dài: Phong ba quét · gươm: Liên trảm · chuỳ: Nện đất …).', 'Thanh Khí sáng cam khi đủ 40 (hô được), sáng vàng khi đủ 50 (ra chiêu được).'],
      'Mẹo: Khí là phần thưởng cho đánh khéo – gạt và đánh liên hoàn nạp nhanh nhất.'],
  }[k];
  return `<h3><i style="background:${mau}"></i>${ten}</h3><div>${B[0]}</div><ul>${B[1].map((x) => `<li>${x}</li>`).join('')}</ul><div class="meo">${B[2]}</div>`;
}

/* ---------- túi đồ (giao diện) ---------- */
const anhMon = (d) => { const D = DO[d.ma]; return D.loai === 'vk' ? anhVK(D.vk) : anhGiap(D.mac || null); };
let bup = null, chon = null, chonVP = 'caoLa';
const tagDeo = (d) => (d.id === S.deo.vk1 ? 'tay 1' : d.id === S.deo.vk2 ? 'tay 2' : d.id === S.deo.giap ? 'mặc' : '');
const sucVK = (d) => BAC[d.bac].k * (d.ben <= 0 ? .5 : 1) * THUAN_K[bacThuan(NHOM_VK[DO[d.ma].vk] || 'tayKhong')];
function chiTiet(d) {
  const D = DO[d.ma], b = BAC[d.bac], dg = tagDeo(d), net = d.net && NET_NHAN[d.net], bk = BAO_KHI.find((x) => x.id === d.ma);
  let so = '';
  if (D.loai === 'vk') {
    const cu = timDo(S.deo.vk1); const p = cu && cu !== d ? Math.round((sucVK(d) / sucVK(cu) - 1) * 100) : null;
    so = `<div>Sức đòn <b>×${sucVK(d).toFixed(2)}</b> <span class="nho">(bậc ×${b.k}, thuần thục ${NHOM[NHOM_VK[D.vk]] || ''} ×${THUAN_K[bacThuan(NHOM_VK[D.vk] || 'tayKhong')]})</span></div>`
      + (p !== null ? `<div>So với tay 1 (${tenDo(cu)}): <b style="color:${p > 0 ? '#7fd49a' : p < 0 ? '#ff8a70' : '#c8b183'}">${p > 0 ? '+' : ''}${p}%</b></div>` : '')
      + `<div class="nho">${VKP[D.vk]?.ten || ''} · tầm ${VKP[D.vk]?.tam ?? '-'} m · đòn ${({ chem: 'chém', dam: 'đâm', dap: 'đập' })[VKP[D.vk]?.kieu] || ''}</div>`;
  } else so = `<div>Giáp bậc <b>${D.giap}</b> <span class="nho">${['không đỡ đòn', 'giảm chém 25%, đâm 15%, tên 30%', 'giảm chém 45%, đâm 30%, tên 55% · chậm chân'][D.giap] || ''}</span></div>${D.canChuc ? '<div class="nho" style="color:#ff8a70">Cần chức chính quân mới được mặc</div>' : ''}`;
  let nut = D.loai === 'vk' ? `<button data-a="deo" data-o="vk1" data-id="${d.id}" ${dg === 'tay 1' ? 'disabled' : ''}>Cầm tay 1</button><button data-a="deo" data-o="vk2" data-id="${d.id}" ${dg === 'tay 2' ? 'disabled' : ''}>Cầm tay 2</button>`
    : `<button data-a="deo" data-o="giap" data-id="${d.id}" ${dg ? 'disabled' : ''}>Mặc</button>`;
  if (!dg && d.bac === 2) nut += `<button data-a="nop" data-id="${d.id}">Nộp kho (+40 công)</button>`;
  else if (!dg && d.bac < 2) nut += `<button data-a="ban" data-id="${d.id}">Bán (${d.bac ? 6 : 2} đ)</button>`;
  return `<div class="chiTiet" style="--m:${b.mau}"><img src="${anhMon(d)}"><div class="ctThan"><b class="ctTen">${tenDo(d)}</b> <span style="color:${b.mau}">${b.ten}</span> ${dg ? `<em>${dg}</em>` : ''}
    ${so}${net ? `<div style="color:#ffd060">Nết: ${net}</div>` : ''}<div>Độ bền ${benBar(d)} <span class="nho">${d.ben}/${b.ben}${d.ben <= 0 ? ' – hỏng, về lò rèn' : ''}</span></div>
    ${bk?.hinh ? `<div class="nho">${bk.hinh}</div>` : ''}${bk?.truyen ? `<div class="truyen"><p>${bk.truyen[0]}</p></div>` : ''}<div class="nut2">${nut}</div></div></div>`;
}
const bacBox = (d) => `border-left:4px solid ${BAC[d.bac].mau}`;
const benBar = (d) => `<span class="ben"><i style="width:${Math.round(d.ben / BAC[d.bac].ben * 100)}%;background:${d.ben ? BAC[d.bac].mau : '#c0392b'}"></i></span>`;
export function veTui(el, tab = 'nv', thongBao = '') {
  const T = { nv: 'Nhân vật', do: 'Trang bị & kho', vp: 'Vật phẩm & chợ', ren: 'Lò rèn của Đá', bk: 'Sổ bảo khí' };
  let h = `<div class="tuiDau"><b>Túi đồ của Phong</b><span>${S.dong} đồng</span><button data-a="dong">✕</button></div><div class="tuiTab">${Object.entries(T).map(([k, t]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  if (thongBao) h += `<div class="tuiTB">${thongBao}</div>`;
  h += '<div class="tuiThan">';
  if (tab === 'nv') {
    const can = knCan(S.cap), full = S.cap >= tran();
    h += `<div class="the2"><b>Cấp ${S.cap}</b> / trần ${tran()} <label class="nho"><input type="checkbox" data-a="noi" ${S.noiTran ? 'checked' : ''}> nới trần lên 15 (thử nết)</label>
      <div class="thanh2"><i style="width:${full ? 100 : S.kn / can * 100}%"></i></div><span class="nho">${full ? `Đủ trần – kinh nghiệm dồn vào sổ công (${S.cong})` : `${S.kn} / ${can} kinh nghiệm`}</span></div>`;
    h += `<div class="the2 csKhoi"><b>Bốn chỉ số – tác dụng</b> <span class="nho">bấm để mở; trong trận bấm tên chỉ số trên bảng góc trái</span>${Object.entries(CHI_SO_TEN).map(([k, [t, m]]) => `<details><summary><span style="color:${m}">■</span> ${t} <small>${{ mau: 'sống chết', the: 'ra được bao nhiêu đòn', tru: 'ai choáng trước', khi: 'hô và chiêu' }[k]}</small></summary>${moTaChiSo(k)}</details>`).join('')}</div>`;
    h += `<div class="the2"><b>Điểm cộng: ${S.diem}</b>${[['mau', 'Máu', '+6'], ['the', 'Thể lực', '+5'], ['tru', 'Trụ', '+5'], ['khi', 'Khí', 'nạp +4%']].map(([k, t, m]) => `<div class="dong2"><span>${t}</span><b>${S.cs[k]}</b><span class="nho">${m} mỗi điểm</span><button data-a="cong" data-k="${k}" ${S.diem ? '' : 'disabled'}>+</button></div>`).join('')}</div>`;
    h += `<div class="the2"><b>Nết</b> <span class="nho">mỗi 5 cấp chọn một</span>${Object.entries(NET).map(([c, ds]) => `<div class="dong2"><span>Cấp ${c}</span>${S.net[c] ? `<b>${ds.find((d) => d[0] === S.net[c])[1]}</b><span class="nho">${ds.find((d) => d[0] === S.net[c])[2]}</span>` : S.netCho.includes(+c) ? ds.map(([k, t, m]) => `<button data-a="net" data-c="${c}" data-k="${k}" title="${m}">${t}<small>${m}</small></button>`).join('') : `<span class="nho">${S.cap >= c ? '' : 'chưa tới'}</span>`}</div>`).join('')}</div>`;
    h += `<div class="the2"><b>Thuần thục vũ khí</b>${Object.entries(NHOM).map(([k, t]) => { const b = bacThuan(k), lo = THUAN_MOC[b], hi = THUAN_MOC[b + 1]; return `<div class="dong2"><span>${t}</span><b>${THUAN_TEN[b]}</b><div class="thanh2 nho2"><i style="width:${hi ? (S.thuan[k] - lo) / (hi - lo) * 100 : 100}%"></i></div><span class="nho">${b === 1 && S.thuan[k] >= THUAN_MOC[2] - 1 && !S.thay[k] ? `cần thầy: ${THAY[k]}` : `sát thương ×${THUAN_K[b]}`}</span></div>`; }).join('')}</div>`;
    h += `<div class="the2"><button data-a="xoa" class="nguy">Xoá tiến độ, chơi lại từ đầu</button></div>`;
  }
  if (tab === 'do') {
    const v1 = timDo(S.deo.vk1), v2 = timDo(S.deo.vk2), gp = timDo(S.deo.giap);
    if (!timDo(chon)) chon = S.deo.vk1;
    const c = timDo(chon);
    const oDeo = (d, nhan) => `<button class="oDeo ${d && d.id === chon ? 'on' : ''}" data-chon="${d?.id || ''}" style="--m:${d ? BAC[d.bac].mau : '#4a3a2c'}">${d ? `<img src="${anhMon(d)}">` : '<i></i>'}<span>${nhan}</span><b>${d ? tenDo(d) : '–'}</b></button>`;
    const ds = [...S.do].sort((a, b) => (DO[a.ma].loai === DO[b.ma].loai ? b.bac - a.bac : DO[a.ma].loai === 'vk' ? -1 : 1));
    h += `<div class="tbBo"><div class="bupCot"><div id="bupCho"></div><div class="oDeos">${oDeo(v1, 'Tay 1')}${oDeo(v2, 'Tay 2')}${oDeo(gp, 'Giáp')}</div><p class="nho">Kéo hình để xoay · bấm một món để mặc thử. Đổi đồ có hiệu lực từ bài sau.</p></div>
      <div class="khoCot"><div class="luoi">${ds.map((d) => { const dg = tagDeo(d); return `<button class="o ${d.id === chon ? 'on' : ''}" data-chon="${d.id}" style="--m:${BAC[d.bac].mau}" title="${tenDo(d)} · ${BAC[d.bac].ten}"><img src="${anhMon(d)}">${dg ? `<em>${dg}</em>` : ''}<i style="width:${Math.round(d.ben / BAC[d.bac].ben * 100)}%;${d.ben ? '' : 'background:#c0392b'}"></i></button>`; }).join('')}</div>
      ${c ? chiTiet(c) : ''}</div></div>`;
  }
  if (tab === 'vp') {
    const MON = [...Object.keys(VP).map((k) => ['vp', k]), ...Object.keys(VL).map((k) => ['vl', k])];
    if (!MON.some(([, k]) => k === chonVP)) chonVP = 'caoLa';
    const laVP = chonVP in VP, M = laVP ? VP[chonVP] : VL[chonVP], so = laVP ? S.vp[chonVP] || 0 : S.vl[chonVP] || 0;
    h += `<div class="the2"><b>Ô nhanh trong trận</b> <span class="nho">phím 1–4 (khi không mở vòng lệnh) hoặc bấm ô dưới bảng ngũ</span><div class="nhanhHang">${S.nhanh.map((ma, i) => `<div class="oNh"><kbd>${i + 1}</kbd>${ma ? `<img src="${anhVat(ma)}"><b>${VP[ma].ten}</b>` : '<b class="nho">trống</b>'}</div>`).join('')}</div></div>`;
    h += `<div class="khoCot"><div class="luoi">${MON.map(([l, k]) => { const n = l === 'vp' ? S.vp[k] || 0 : S.vl[k] || 0; return `<button class="o ${k === chonVP ? 'on' : ''} ${n ? '' : 'het'}" data-chonvp="${k}" style="--m:${l === 'vp' ? '#6f9a7c' : '#9a7a55'}" title="${(l === 'vp' ? VP : VL)[k].ten}"><img src="${anhVat(k)}"><em>×${n}</em></button>`; }).join('')}</div>
      <div class="chiTiet" style="--m:${laVP ? '#6f9a7c' : '#9a7a55'}"><img src="${anhVat(chonVP)}"><div class="ctThan"><b class="ctTen">${M.ten}</b> <span class="nho">${laVP ? 'vật phẩm' : 'vật liệu rèn'}</span><div>Đang có: <b>×${so}</b></div>
      <div class="nho">${laVP ? M.mo : chonVP === 'sat' ? 'Đá dùng để rèn đồ Thường lên Tốt (2 sắt một lần).' : 'Vật liệu hiếm – để dành rèn Danh khí ở chặng sau. Chỉ nhặt từ giặc, trùm.'}</div>
      <div class="nut2">${M.gia ? `<button data-a="${laVP ? 'mua' : 'muaVL'}" data-k="${chonVP}" ${S.dong >= M.gia ? '' : 'disabled'}>Mua (${M.gia} đ)</button>` : ''}${laVP ? [0, 1, 2, 3].map((i) => `<button data-a="ganNhanh" data-k="${chonVP}" data-i="${i}" ${S.nhanh[i] === chonVP ? 'disabled' : ''}>Ô ${i + 1}</button>`).join('') : ''}</div></div></div></div>`;
  }
  if (tab === 'ren') {
    h += `<p class="nho">Đá: <i>"Sửa thì rẻ. Rèn lên Tốt cần sắt. Danh khí thì phải thợ giỏi, mà tôi chưa đủ tay – đợi qua mùa giặc này."</i> (Danh khí rèn từ chặng 2)</p>`;
    for (const d of S.do.filter((x) => x.bac < 4 || x.ben < BAC[x.bac].ben)) {
      const thieu = BAC[d.bac].ben - d.ben, giaSua = Math.ceil(thieu / 2);
      h += `<div class="mon" style="${bacBox(d)}"><img class="anhNho" src="${anhMon(d)}"><div style="flex:1"><b>${tenDo(d)}</b> <span style="color:${BAC[d.bac].mau}">${BAC[d.bac].ten}</span><br>${benBar(d)} <span class="nho">${d.ben}/${BAC[d.bac].ben}</span></div><div class="nut2">
        <button data-a="sua" data-id="${d.id}" ${thieu && S.dong >= giaSua ? '' : 'disabled'}>Sửa (${giaSua} đ)</button>
        ${d.bac === 0 ? `<button data-a="nang" data-id="${d.id}" ${S.dong >= 20 && S.vl.sat >= 2 ? '' : 'disabled'}>Rèn lên Tốt (20 đ + 2 sắt)</button>` : d.bac === 1 ? '<button disabled>Rèn Danh khí: cần thợ có tên</button>' : ''}</div></div>`;
    }
  }
  if (tab === 'bk') {
    h += `<p class="nho">Mỗi bảo khí chỉ có một chiếc. Truyện mở dần: dòng đầu khi có món, dòng hai khi nhóm vũ khí đạt Tinh, dòng cuối khi Bậc thầy.</p>`;
    for (const b of BAO_KHI) {
      const co = S.do.some((d) => d.ma === b.id), bt = b.nhom in NHOM ? bacThuan(b.nhom) : 0;
      const dk = DO[b.id];
      h += `<div class="mon" style="border-left:4px solid ${co ? BAC[4].mau : '#4a3a2c'}">${co && dk ? `<img class="anhNho vang" src="${anhVK(dk.vk)}">` : '<span class="anhNho bi">?</span>'}<div style="flex:1"><b>${co ? b.ten : '???'}</b> <span class="nho">${b.cach}</span>${co && b.hinh ? `<div class="nho" style="color:#c8b183">${b.hinh}</div>` : ''}${co && b.truyen ? `<div class="truyen">${b.truyen.map((l, i) => (i === 0 || (i === 1 && bt >= 3) || (i === 2 && bt >= 4) ? `<p>${l}</p>` : `<p class="nho">… (mở khi ${NHOM[b.nhom]} đạt ${THUAN_TEN[i + 2]})</p>`)).join('')}</div>` : ''}</div></div>`;
    }
  }
  el.innerHTML = h + '</div>';
  if (tab === 'do') {
    try {
      bup ??= new Bup(); el.querySelector('#bupCho').append(bup.cv);
      const c = timDo(chon), v1 = timDo(S.deo.vk1), v2 = timDo(S.deo.vk2), gp = timDo(S.deo.giap), D = c && DO[c.ma];
      let tay = v1, lung = v2, ao = gp;
      if (D?.loai === 'vk' && c !== v2) { tay = c; lung = v2 === c ? v1 : v2; } else if (D?.loai === 'vk' && c === v2) { tay = v2; lung = v1; }
      if (D?.loai === 'giap') ao = c;
      bup.mac({ vk: tay ? DO[tay.ma].vk : 'khong', lung: lung && lung !== tay ? DO[lung.ma].vk : null, giapMac: ao ? DO[ao.ma].mac || null : null }); bup.batDau();
    } catch (er) { console.warn('bup', er); }
  }
  el.onclick = (e) => {
    const b = e.target.closest('button,input'); if (!b) return;
    if (b.dataset.tab) return veTui(el, b.dataset.tab);
    if (b.dataset.chon !== undefined) { if (+b.dataset.chon) chon = +b.dataset.chon; return veTui(el, 'do'); }
    if (b.dataset.chonvp) { chonVP = b.dataset.chonvp; return veTui(el, 'vp'); }
    const a = b.dataset.a, id = +b.dataset.id, d = timDo(id); let tb = '';
    if (a === 'dong') { el.parentElement.style.display = 'none'; el.dispatchEvent(new Event('dong')); return; }
    if (a === 'noi') { S.noiTran = b.checked; while (S.cap < tran() && S.cong > 0) { const n = Math.min(S.cong, knCan(S.cap)); S.cong -= n; themKn(n, false); if (phien) phien.kn -= n; } }
    if (a === 'cong' && S.diem > 0) { S.cs[b.dataset.k]++; S.diem--; }
    if (a === 'net') { S.net[b.dataset.c] = b.dataset.k; S.netCho = S.netCho.filter((c) => c !== +b.dataset.c); tb = 'Đã chọn nết – có hiệu lực từ bài sau.'; }
    if (a === 'xoa') { if (!confirm('Xoá toàn bộ cấp, đồ và tiền?')) return; xoa(); tb = 'Đã xoá tiến độ.'; }
    if (a === 'deo' && d) { if (DO[d.ma].canChuc) tb = 'Giáp kho triều chỉ chính quân trở lên mới được mặc. Nộp kho để lấy công.'; else { S.deo[b.dataset.o] = id; tb = `${tenDo(d)} → ${b.dataset.o === 'giap' ? 'mặc' : b.dataset.o === 'vk1' ? 'tay 1' : 'tay 2'}.`; } }
    if (a === 'nop' && d) { S.do = S.do.filter((x) => x !== d); themKn(40, false); tb = 'Nộp kho: +40 công (kinh nghiệm).'; }
    if (a === 'ban' && d) { S.do = S.do.filter((x) => x !== d); S.dong += d.bac ? 6 : 2; }
    if (a === 'ganNhanh') { S.nhanh[+b.dataset.i] = b.dataset.k; tb = `${VP[b.dataset.k].ten} → ô ${+b.dataset.i + 1}.`; }
    if (a === 'mua') { const v = VP[b.dataset.k]; if (S.dong >= v.gia) { S.dong -= v.gia; S.vp[b.dataset.k] = (S.vp[b.dataset.k] || 0) + 1; } }
    if (a === 'muaVL') { const v = VL[b.dataset.k]; if (S.dong >= v.gia) { S.dong -= v.gia; S.vl[b.dataset.k]++; } }
    if (a === 'sua' && d) { const g = Math.ceil((BAC[d.bac].ben - d.ben) / 2); if (S.dong >= g) { S.dong -= g; d.ben = BAC[d.bac].ben; tb = `Đá sửa xong ${tenDo(d)}.`; } }
    if (a === 'nang' && d && d.bac === 0 && S.dong >= 20 && S.vl.sat >= 2) { S.dong -= 20; S.vl.sat -= 2; d.bac = 1; d.ben = BAC[1].ben; tb = `Đá rèn lại: ${tenDo(d)} giờ là đồ Tốt.`; }
    luu(); veTui(el, [...el.querySelectorAll('.tuiTab button')].find((x) => x.classList.contains('on'))?.dataset.tab || tab, tb);
  };
  el.onchange = (e) => { const s = e.target; if (s.dataset.a === 'nhanh') { S.nhanh[+s.dataset.i] = s.value || null; luu(); } };
}
