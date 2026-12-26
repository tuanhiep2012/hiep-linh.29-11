/* Lưu game (tạm, localStorage 'xk_luu'): { co: {cờ:1}, qm, tt: {tên: số}, pho: [điểm đã xong], viec, tui: {đồ: số} }.
   Trận / cảnh / đường mở từ bản đồ phố mang ?ve=pho&diem=<id>: xong thì gọi xongDiem() và hiện nút "Về phố". */
export function docLuu() { try { return JSON.parse(localStorage.getItem('xk_luu')) || {}; } catch { return {}; } }
export function ghiLuu(L) { try { localStorage.setItem('xk_luu', JSON.stringify(L)); } catch { /* không lưu được */ } }
const Q = new URLSearchParams(globalThis.location?.search || '');
export const tuPho = Q.get('ve') === 'pho' ? Q.get('diem') : null;
export function xongDiem(id = tuPho) { if (!id) return; const L = docLuu(); L.pho ??= []; if (!L.pho.includes(id)) L.pho.push(id); if (Q.get('buoi')) troiBuoi(L, +Q.get('buoi'), id); ghiLuu(L); }
/* ---------- đồng hồ 3 ngày (Trung uý Đức giữ hồ sơ): bật bằng cờ dong_ho_3_ngay; trôi theo sự kiện – điểm bản đồ có buoi: n
   thì xong điểm là trôi n buổi (L.buoi). 3 ngày = 9 buổi (sáng · chiều · tối). Không thua vì hết giờ: quá hạn chỉ báo + cờ qua_han. ---------- */
export const BUOI_TONG = 9;
export function dongHo(L = docLuu()) {
  if (!L.co?.dong_ho_3_ngay) return null;
  const da = Math.min(BUOI_TONG, L.buoi || 0), con = BUOI_TONG - da, ngay = Math.min(3, Math.floor(da / 3) + 1), b = ['sáng', 'chiều', 'tối'][da % 3];
  return { da, con, text: con > 0 ? `⏳ Ngày ${ngay}/3 · ${b} — còn ${con} buổi` : '⏳ Quá 3 ngày – hồ sơ đã chuyển lên huyện', gap: con <= 2 };
}
export function troiBuoi(L, n, id) { if (!L.co?.dong_ho_3_ngay || !n) return; L.buoiDa ??= []; if (id && L.buoiDa.includes(id)) return; if (id) L.buoiDa.push(id); L.buoi = (L.buoi || 0) + n; if (L.buoi >= BUOI_TONG) L.co.qua_han = 1; }
export function hienDongHo(cha) {   // ô đồng hồ góc trên (bản đồ, đường); trả về hàm cập nhật
  if (!globalThis.document) return () => {};
  const e = document.createElement('div'); e.style.cssText = 'position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:30;padding:4px 12px;border-radius:14px;background:#141218cc;color:#ffcf4a;font:700 14px system-ui;pointer-events:none;display:none';
  (cha || document.body).appendChild(e);
  const cn = () => { const d = dongHo(); e.style.display = d ? '' : 'none'; if (d) { e.textContent = d.text; e.style.color = d.gap ? '#ff7a5a' : '#ffcf4a'; } }; cn(); return cn;
}

/* ---------- căn cứ (lửa trại, khu trọ): lưu / tải bản lưu, hồi sức, đổi chiêu ---------- */
/* ---------- 3 ô lưu: localStorage 'xk_o1..3' = { tay: { t, L, noi } (lưu tay ở căn cứ), tu: { t, L } (cất khi đổi sang ô khác) }; 'xk_o' = ô đang chơi.
   'xk_luu' luôn là bản đang chơi của ô hiện tại (game tự ghi liên tục). ---------- */
export const O_SO = 3;
const ls = globalThis.localStorage;
export const oDang = () => Math.min(O_SO, Math.max(1, +(ls?.getItem('xk_o') || 1)));
export function docO(i) { try { return JSON.parse(ls.getItem('xk_o' + i)) || null; } catch { return null; } }
function ghiO(i, v) { try { ls.setItem('xk_o' + i, JSON.stringify(v)); } catch { /* đầy bộ nhớ */ } }
try { if (ls && !ls.getItem('xk_o1') && ls.getItem('xk_luu_ban')) ghiO(1, { tay: JSON.parse(ls.getItem('xk_luu_ban')) }); } catch { /* bản lưu cũ hỏng */ }   // bản lưu 1 ô cũ → ô 1
export function luuBan(noi = '') { const o = docO(oDang()) || {}; o.tay = { t: Date.now(), L: docLuu(), noi }; ghiO(oDang(), o); }
export function docBan() { return docO(oDang())?.tay || null; }
export function chonO(i) {   // đổi sang ô i: cất bản đang chơi vào ô cũ, nạp bản mới nhất của ô i (trống thì chơi mới)
  const cu = oDang(); if (i !== cu) { const o = docO(cu) || {}; o.tu = { t: Date.now(), L: docLuu() }; ghiO(cu, o); }
  ls.setItem('xk_o', i); const n = docO(i); if (i === cu) return docLuu();
  const L = n?.tu && (!n.tay || n.tu.t >= n.tay.t) ? n.tu.L : n?.tay?.L || {}; ghiLuu(L); return L;
}
export function xoaO(i) { ls.removeItem('xk_o' + i); if (i === oDang()) ghiLuu({}); }
const VUNG = { 'khu-tro': 'Phố khu trọ', 'ben-do': 'Làng Bến Đò', 'ban-may': 'Bản Mây', 'bai-gio': 'Bãi Gió', 'pho-dem': 'Phố đêm' };
export function tomTat(i) {   // tóm tắt một ô cho menu
  const o = docO(i), dang = i === oDang(), L = dang ? docLuu() : (o?.tu && (!o.tay || o.tu.t >= o.tay.t) ? o.tu.L : o?.tay?.L);
  if (!L || !Object.keys(L).length) return null;
  return { vung: VUNG[L.ban] || 'Phố khu trọ', ban: L.ban || 'khu-tro', diem: (L.pho || []).length, qm: L.qm || 0, het: !!L.co?.het_game, anh: Object.keys(L.anh || {}).length, tay: o?.tay?.t || 0, noi: o?.tay?.noi || '' };
}
// chiêu của Phong đã học (cờ) – tắt/bật ở căn cứ: L.tat = { do_ngang: 1 }; chiêu đôi ưu tiên: L.uuTien = khoá đồng đội
export const CHIEU = { do_ngang: { ten: 'Đò Ngang', co: 'chieu_do_ngang', mo: 'Đòn nặng khi ≥ 2 địch quanh mình: quét ngang.' }, thac_do: { ten: 'Thác Đổ', co: 'chieu_thac_do', mo: 'Giữ K 0,8 giây rồi thả: đòn nặng phá đỡ.' } };
export const coChieu = (k, L = docLuu()) => !!L.co?.[CHIEU[k].co] && !L.tat?.[k];
// gắn nút "Về phố ▶" vào bảng cuối (trận, cảnh, đường) khi mở từ bản đồ phố
export const TEN_BAN = { 'khu-tro': 'Phố · khu trọ Bách Khoa', 'ben-do': 'Làng Bến Đò', 'ban-may': 'Bản Mây', 'bai-gio': 'Bãi Gió', 'pho-dem': 'Phố · đêm trước trận cuối', 'van-phong-khang': 'Văn phòng Đất Vàng' };
// xong trận / cảnh / đường mở từ bản đồ: tự mờ dần về bản đồ (nút vẫn hiện để bấm về ngay). xong = false (thua): chỉ hiện nút, không tự về.
// ngay: không chờ (cảnh); giây: chờ bao lâu trước khi tự về (bảng kết trận)
export function nutVePho(panel, xong = true, { ngay = false, giay = 3 } = {}) {
  if (!tuPho || !panel) return; if (xong) xongDiem();
  const ban = Q.get('pho') || 'khu-tro', ve = { 'khu-tro': 'Về phố', 'ben-do': 'Về làng', 'ban-may': 'Vào Bản Mây', 'bai-gio': 'Vào Bãi Gió', 'pho-dem': 'Về khu trọ' }[ban] || 'Về bản đồ';
  const di = () => import('./chuyen.js').then((m) => m.diTo('pho=' + ban + '&tu=' + tuPho, TEN_BAN[ban] || '', ''));
  const tuDong = xong && !Q.has('auto');
  if (tuDong && ngay) { di(); return; }
  let b = panel.querySelector('.vePho'); if (!b) { b = document.createElement('button'); b.className = 'big vePho'; panel.appendChild(b); }
  b.textContent = xong ? ve + ' ▶' : ve + ' (chưa xong)'; b.onclick = di;
  if (tuDong) { let n = giay; b.textContent = `${ve} ▶ (${n})`; const t = setInterval(() => { if (--n <= 0) { clearInterval(t); di(); } else b.textContent = `${ve} ▶ (${n})`; }, 1000); }
}

/* ---------- túi đồ: xk_luu.tui = { khoá: số } ; danh mục đồ ở DO ---------- */
export const DO = {
  xoi: { ten: 'Xôi Bà Sáu', icon: '🍙', mo: 'Bà Sáu dúi cho. Ăn trong trận (phím H / nút ăn, ăn bánh mì trước): chia cả đoàn, mỗi người hồi 25% máu.' },
  can_xang: { ten: 'Can xăng', icon: '⛽', mo: 'Ông Bảy buộc lên xe ba gác của Hùng. Hết xăng giữa đường thì đổ.' },
  do_nghe: { ten: 'Bộ đồ nghề', icon: '🧰', mo: 'Ông Bảy cho. Cờ lê, tua vít, miếng vá săm – xe hỏng dọc đường tự sửa được.' },
  sam: { ten: 'Săm', icon: '⭕', mo: 'Săm dự phòng của ông Bảy. Thủng săm giữa đường thì thay luôn, khỏi dắt bộ.' },
  nap_ong_kinh: { ten: 'Nắp ống kính', icon: '🔘', mo: 'Rơi trong cỏ ở cột mốc bờ sông. Tùng dán chữ "T" lên nắp vì sợ lẫn với máy của câu lạc bộ.' },
  anh_so_cham_cong: { ten: 'Ảnh sổ chấm công', icon: '📒', mo: 'Bằng chứng 1/4. Sổ chấm công lều Cai Lực, dòng cuối: "chuyển lên Bản Mây – kho chè".' },
  banh_mi: { ten: 'Bánh mì', icon: '🥖', mo: 'Cô Hạnh cho. Ăn trong trận (phím H / nút 🥖): đứng ăn 1 giây, hồi 40% máu.' },
  ma_phanh: { ten: 'Má phanh', icon: '🛞', mo: 'Trong gói phụ tùng ông Bảy gửi lên chân đèo. Phanh mòn thì thay.' },
  che: { ten: 'Chè Bản Mây', icon: '🍵', mo: 'Bà Mế hái, gói lá chuối. Đặc sản núi – xuống biển đổi được nhiều: 1 gói đầy bình 1 xe.' },
  ca_kho: { ten: 'Cá khô ông Năm', icon: '🐟', mo: 'Ông Năm phơi trên giàn tre. Đặc sản biển – đổi đồ dọc đường được giá. Mỗi sáng ra khơi với ông Năm thì có thêm.' },
  banh_can: { ten: 'Bánh căn', icon: '🥞', mo: 'Cô Út đổ lò than, gói cho cả đoàn ăn đường. Đổi đồ được.' },
  gao_ben: { ten: 'Gạo bến', icon: '🍚', mo: 'Ông Năm gửi lên phố. "Gạo bến này nấu cơm thơm lắm."' },
  anh_goc: { ten: 'Ảnh gốc của Tùng', icon: '🖼️', mo: 'Bằng chứng 3/4. Ảnh chụp ban đêm trong lều công ty, có ngày giờ trong máy: 23 giờ 12.' },
  ca_tuoi: { ten: 'Cá tươi', icon: '🐠', mo: 'Bà bán cá ở chợ hải sản đổi cho. "Ăn liền trong ngày nghen, để qua đêm là hông ngon."' },
  thuoc_ba_chin: { ten: 'Thuốc huyết áp', icon: '💊', mo: 'Chị Nga gửi cho bà Chín ở tầng 4 dãy trọ cũ. Mỗi sáng một viên, sau ăn.' },
  bang_gac: { ten: 'Băng gạc', icon: '🩹', mo: 'Nhận ở trạm y tế. Trong trận (phím H): băng bó cả đoàn +40% máu, kéo dậy bạn đang gục.' },
  can_dau: { ten: 'Can dầu xanh', icon: '🛢️', mo: 'Nhặt ở chuồng tạm của công ty. In số lô kho công ty – bằng chứng vụ đốt rơm.' },
  bugi: { ten: 'Bugi', icon: '🔩', mo: 'Bugi mới – chú chủ tiệm sửa xe đã lắp vào con Wave. Đạp một phát là nổ.' },
};
export const tui = () => docLuu().tui || {};
export function themDo(L, ds) { L.tui ??= {}; for (const [k, v] of Object.entries(ds || {})) L.tui[k] = Math.max(0, (L.tui[k] || 0) + v); }
export function dungDo(k) { const L = docLuu(); if (!(L.tui?.[k] > 0)) return false; L.tui[k]--; ghiLuu(L); return true; }
