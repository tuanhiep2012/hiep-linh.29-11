/* 🎬 Đoạn kết 1/5 – "Chuyến xe cuối hè": Làng Bến Đò, ảnh "Bãi bồi buổi chiều" (THOAI.md – Ảnh kỷ niệm 1). Bộ lang_ben_do, sân đình (−12.8, −3.8).
   Người trong ảnh theo cờ (cuu_cu_do, hoc_do_ngang) và Quý mến (qm>=40 chị Hoa; qm>=240 cả xóm đứng sau). Liền sang ket-ban. */
import { hang, dan } from './ket-chung.js';
export default {
  ten: 'Chuyến xe cuối hè – Làng Bến Đò',
  bo: 'lang_ben_do',
  tiep: 'ket-ban',
  phu: { hoa: dan('Chị Hoa', { hair: '#2a1a10', hs: 'long', top: '#c8506a', topT: 'shirt', skin: '#d9a77c' }), trai1: dan('Trai làng', { top: '#8a6a3a', hs: 'buzz' }), trai2: dan('Trai làng', { top: '#4a7a5a' }),
    xom1: dan('Người làng', { top: '#a89070', hs: 'bun', hair: '#5a5048' }), xom2: dan('Người làng', { top: '#6a7a8a' }), xom3: dan('Người làng', { top: '#9a5a4a', hs: 'long' }) },
  goc: { anh: '-12.8,1.7,4.6 nhin -12.8,1,-2.4', xa: '-4,4,8 nhin -12.8,1,-4', sau: '-10.6,1.6,1.4 nhin -13.2,1.2,-1.6' },
  kich: `
@troi chieu
${hang(-12.8, -1.8, 0,
    ['basau', 'phong', 'tung', 'khai', 'mai'],
    ['teo', 'trai1', 'trai2', 'ongbay', 'hung', 'khoa', 'dai', '?cuu_cu_do cudo', '?cuu_cu_do man', '?qm>=40 hoa'],
    ['apao', 'vy', 'minh', 'hai', 'long', 'trang', 'quan', '?qm>=240 xom1', '?qm>=240 xom2', '?qm>=240 xom3'])}
@nhac ket
@cam xa
@sang 1.4
@chu CHUYẾN XE CUỐI HÈ
@cho 1.6
@chu LÀNG BẾN ĐÒ
@cho 1.2
@chu
*(Ruộng đã trả lại cho dân, cọc Đất Vàng nhổ sạch. Đình làng lợp mái mới. Quán chè Bà Sáu kê thêm hai cái chõng.)*
@can basau 1
> **Bà Sáu:** Thằng béo đây à? *(véo má Tùng)* Gầy thế này! Ngồi xuống, xôi đây. Bà để phần từ hôm đầu hè.
> **Tùng:** Xôi để từ đầu hè ạ?
> **Bà Sáu:** Bà nấu mới! Để phần là để cái ý!
?!cuu_cu_do > **Bà Sáu:** Cụ Đồ ốm, nằm nhà. Cô Mận ở với cụ.
?hoc_do_ngang @lam teo dap
?!hoc_do_ngang @lam teo khoanh
@cam anh 1.2
@anh lang Bãi bồi buổi chiều
@can teo 1
> **Tèo:** Bãi bồi tao giữ. Hè sau lên đây tao dạy cả đoàn đá cầu trên cát.
@cam sau 1
@sau Sau này: Tèo mở bến đò lại, sáng nào cũng chở bọn trẻ đi học chuyến đầu. Quán Bà Sáu đông gấp đôi – người ta đến nghe chuyện "mười một đứa đi xe máy".
@cho 4
@sau tat
@toi 1
`,
};
