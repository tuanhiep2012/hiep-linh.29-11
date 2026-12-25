/* Lưu game (tạm, localStorage 'xh_luu'): { co: {cờ:1}, qm, tt: {tên: số}, pho: [điểm đã xong], viec, tui: {đồ: số} }.
   Trận / cảnh / đường mở từ bản đồ phố mang ?ve=pho&diem=<id>: xong thì gọi xongDiem() và hiện nút "Về phố". */
export function docLuu() { try { return JSON.parse(localStorage.getItem('xh_luu')) || {}; } catch { return {}; } }
export function ghiLuu(L) { try { localStorage.setItem('xh_luu', JSON.stringify(L)); } catch { /* không lưu được */ } }
const Q = new URLSearchParams(globalThis.location?.search || '');
export const tuPho = Q.get('ve') === 'pho' ? Q.get('diem') : null;
export function xongDiem(id = tuPho) { if (!id) return; const L = docLuu(); L.pho ??= []; if (!L.pho.includes(id)) L.pho.push(id); ghiLuu(L); }
// gắn nút "Về phố ▶" vào bảng cuối (trận, cảnh, đường) khi mở từ bản đồ phố
export function nutVePho(panel, xong = true) {
  if (!tuPho || !panel) return; if (xong) xongDiem();
  let b = panel.querySelector('.vePho'); if (!b) { b = document.createElement('button'); b.className = 'big vePho'; panel.appendChild(b); }
  const ve = { 'khu-tro': 'Về phố', 'ben-do': 'Về làng', 'ban-may': 'Vào Bản Mây', 'bai-gio': 'Vào Bãi Gió' }[Q.get('pho') || 'khu-tro'] || 'Về bản đồ'; b.textContent = xong ? ve + ' ▶' : ve + ' (chưa xong)'; b.onclick = () => { location.search = 'pho=' + (Q.get('pho') || 'khu-tro') + '&tu=' + tuPho; };
}

/* ---------- túi đồ: xh_luu.tui = { khoá: số } ; danh mục đồ ở DO ---------- */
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
  bugi: { ten: 'Bugi', icon: '🔩', mo: 'Bugi mới – chú chủ tiệm sửa xe đã lắp vào con Wave. Đạp một phát là nổ.' },
};
export const tui = () => docLuu().tui || {};
export function themDo(L, ds) { L.tui ??= {}; for (const [k, v] of Object.entries(ds || {})) L.tui[k] = Math.max(0, (L.tui[k] || 0) + v); }
export function dungDo(k) { const L = docLuu(); if (!(L.tui?.[k] > 0)) return false; L.tui[k]--; ghiLuu(L); return true; }
