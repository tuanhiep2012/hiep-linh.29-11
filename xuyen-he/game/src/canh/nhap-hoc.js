/* 🎬 Đoạn kết 5/5 – Cảnh cuối: Ngày nhập học (THOAI.md). Bộ cong_truong: cổng (cột x ±5, z 0), bảng Quỹ học bổng V (−7.4, 1.4).
   14 người đứng trước cổng; Long tựa mô tô ngoài khung rồi bước vào. Ảnh "Hè này đánh đúng người". Cờ het_game. Sau HẾT: gợi ý Chơi tự do. */
import { hang, dan } from './ket-chung.js';
export default {
  ten: 'Ngày nhập học',
  bo: 'cong_truong',
  phu: { tan1: dan('Tân sinh viên', { top: '#f0f0f0', topT: 'shirt' }), tan2: dan('Tân sinh viên', { top: '#f0f0f0', topT: 'shirt', hs: 'long' }), ph1: dan('Phụ huynh', { top: '#6a5a4a', hs: 'bun', hair: '#5a5048' }) },
  goc: { cong: '0,2.2,13 nhin 0,2.6,0', bang: '-5.4,1.6,4.2 nhin -7.4,1.8,1.4', anh: '0,1.7,9.6 nhin 0,1.2,2.6', long: '5.4,1.5,6.4 nhin 6.6,1.2,4.4', cuoi: '0,1.7,8.6 nhin 0,1.3,2.6' },
  kich: `
@troi sang
${hang(0, 3.4, 0,
    ['khoa', 'apao', 'mai', 'minh', 'vy'],
    ['quan', 'hai', 'khai', 'phong', 'tung', 'trang'],
    ['hung', 'dai'])}
@vai tan1 -10,8 90
@vai tan2 -9,9 80
@vai ph1 10,8.6 270
@xe mt moto 7,5 300
@vai long 6.6,4.6 300
@nhac vui
@cam cong
@sang 1.4
@chu NGÀY NHẬP HỌC
@cho 1.4
@chu
*(Cổng trường đại học, sáng sớm. Tân sinh viên đông nghịt, phụ huynh chen chúc. Bảng Quỹ học bổng V cạnh cổng dán thêm một tờ danh sách. Không có bia mới. Không có băng rôn.)*
@cam bang 1.2
@cho 1.2
@cam anh 1.2
> **Tùng:** Đứng thế nào?
> **Trang:** Thấp đứng trước, cao đứng sau! Điểm danh!
> **Đại:** Tao cao. Tao ngủ đứng được.
> **Khải:** Phong đứng giữa. Không phải vì mày là Bá Vương. Vì mày đen nhất, đứng rìa thì lệch màu.
*(Mai đặt máy ảnh lên cột cổng, chỉnh hẹn giờ. Mai chạy vào, đứng cạnh Phong. Long đứng ngoài khung ảnh, tựa mô tô, cười.)*
@cam long 1
> **Phong:** Anh Long! Vào đi!
> **Long:** Tao không phải sinh viên trường này.
> **Tùng:** Anh đi bốn vùng với bọn em thì anh là người trong ảnh!
@cho .8
@di long 2.6,2.6 1.4
@quay long 0
@cam cuoi 1
> **Mai:** Tấm này đặt tên gì?
> **Phong:** "Hè này đánh đúng người."
@anh nhap_hoc Hè này đánh đúng người
@co het_game
@chu — HẾT —
@cho 2.4
@chu
@sau Mở Chơi tự do: đi lại bốn vùng, nói chuyện với mọi người, làm nốt việc nhỏ và bí mật. Ảnh nào còn thiếu người thì làm nốt nhiệm vụ phụ rồi quay lại chụp lại.
@cho 4
@sau tat
@toi 1.4
`,
};
