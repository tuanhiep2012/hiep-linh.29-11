/* 🎬 Trước trận tỉ thí sân bóng khu trọ (THOAI 1.3 + nháp thoại trận đã duyệt D1). Sân = sân trận ti-thi-khai (30×20, khung thành ở x ±13.5).
   Phong (−3,0) – Khải (3,0); sinh viên đứng dọc rào lưới z ≈ ±7.7. Xong vào thẳng trận. */
import { SV } from './dung-tran.js';
export default {
  ten: 'Sân bóng cuối hẻm',
  bo: 'san_tran', tran: 'ti-thi-khai',
  nhac: 'pho',
  sau: { mo: 'tran=ti-thi-khai', ten: 'Sân bóng cuối hẻm', o: 'Giao hữu · Phong – Khải' },
  phu: {
    sv1: { n: 'Sinh viên 1', look: SV('#c8141d', '#141218', 'side', { acc: ['glasses'] }) },
    sv2: { n: 'Sinh viên 2', look: SV('#f2ede0', '#2a1c14', 'long') },
    sv3: { n: 'Sinh viên', look: SV('#6f8f5a') }, sv4: { n: 'Sinh viên', look: SV('#2f6e9e', '#3a2a1a', 'spiky') }, sv5: { n: 'Sinh viên', look: SV('#ffcf4a', '#141218', 'pony') },
  },
  goc: { rong: '0,4.2,11 nhin 0,1,0', ra: '-6.5,1.6,3.5 nhin 3,1.1,0', hai: '0,1.5,5.2 nhin 0,1.1,0' },
  kich: `
@troi chieu
@vai phong -6,1.5 90
@vai khai 3,0 270
@vai sv1 -6,-7.6 0
@vai sv2 -2,-7.8 0
@vai sv3 2.5,-7.6 0
@vai sv4 -3,7.8 180
@vai sv5 1.5,7.8 180
@lam khai khoanh
@cam rong
@sang 1
@cho .6
> **Sinh viên 1:** Ê ê, có đánh nhau kìa!
@di phong -3,0 1.2
@quay phong khai
@can khai .8
> **Khải:** Thằng Bá Vương! Đỗ cùng trường mà không thèm chào tao à?
@can phong .6
> **Phong:** Chào.
@lam khai dung
@can khai .6
> **Khải:** Thế thôi? Hai năm tao tập để gặp lại mày, mày chào một chữ?
@can sv2 .6
> **Sinh viên 2:** Giao hữu, giao hữu! Đứa nào thắng tao mời… à tao hết tiền rồi.
@cam hai .8
> **Khải** *(ném khăn cho Phong)*: Một trận. Tao thắng thì mày kể tao nghe sao mặt mày như đưa đám.
@can phong .6
> **Phong** *(trả khăn)*: Tao không quấn. Thua thì tao kể.
@lam khai thu
@can khai .6
> **Khải:** Đếm đi, hôm nay tao hạ nhiều hơn.
@lam sv1 vay
@lam sv4 vay
@cam ra 1
@cho .8
@toi .5
`,
};
