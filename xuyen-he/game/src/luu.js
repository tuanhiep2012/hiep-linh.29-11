/* Lưu game (tạm, localStorage 'xh_luu'): { co: {cờ:1}, qm, tt: {tên: số}, pho: [điểm đã xong] }.
   Trận / cảnh / đường mở từ bản đồ phố mang ?ve=pho&diem=<id>: xong thì gọi xongDiem() và hiện nút "Về phố". */
export function docLuu() { try { return JSON.parse(localStorage.getItem('xh_luu')) || {}; } catch { return {}; } }
export function ghiLuu(L) { try { localStorage.setItem('xh_luu', JSON.stringify(L)); } catch { /* không lưu được */ } }
const Q = new URLSearchParams(location.search);
export const tuPho = Q.get('ve') === 'pho' ? Q.get('diem') : null;
export function xongDiem(id = tuPho) { if (!id) return; const L = docLuu(); L.pho ??= []; if (!L.pho.includes(id)) L.pho.push(id); ghiLuu(L); }
// gắn nút "Về phố ▶" vào bảng cuối (trận, cảnh, đường) khi mở từ bản đồ phố
export function nutVePho(panel, xong = true) {
  if (!tuPho || !panel) return; if (xong) xongDiem();
  let b = panel.querySelector('.vePho'); if (!b) { b = document.createElement('button'); b.className = 'big vePho'; panel.appendChild(b); }
  b.textContent = xong ? 'Về phố ▶' : 'Về phố (chưa xong)'; b.onclick = () => { location.search = 'pho=' + (Q.get('pho') || 'khu-tro') + '&tu=' + tuPho; };
}
