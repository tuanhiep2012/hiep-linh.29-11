/* 🎬 Trước trận "Giữ quán qua đêm" – quán chè Bà Sáu (THOAI 2.2 + nháp D3). Sân = sân trận giu-quan (đêm, chõng tre ở (−10,−1.5)).
   Đoàn ngồi quanh chõng; Ba Sẹo + đám lính vào từ phía đông (x ≈ 9…13). */
import { linh } from './dung-tran.js';
export default {
  ten: 'Quán chè lúc nửa đêm',
  bo: 'san_tran', tran: 'giu-quan',
  nhac: 'lang',
  sau: { mo: 'tran=giu-quan', ten: 'Quán chè Bà Sáu (tối)', o: 'Giữ quán qua đêm · 3 đợt' },
  phu: { l1: linh('Lính', 5), l2: linh('Lính', 17), l3: linh('Lính', 29, 'kha'), l4: linh('Lính', 41) },
  goc: { rong: '-14,3.4,6 nhin -2,1,0', cong: '-4,2,4 nhin 8,1,0' },
  kich: `
@troi dem
@vai dai -10,-1.5 90
@lam dai ngoi
@vai phong -8.6,.6 90
@lam phong ngoi
@vai khai -8.6,2.4 120
@lam khai ngoi
@vai hung -7.4,-1.4 270
@lam hung ngoi
@vai khoa -11.6,2.6 120
@lam khoa ngoi
@vai basau -12.4,-1 90
@vai baseo 9,0 270
@vai l1 11,-2 270
@vai l2 11,2 270
@vai l3 13,0 270
@vai l4 12.4,3.4 270
@cam rong
@sang .8
@can dai .6
> **Đại** *(nằm trên chõng)*: Ăn no rồi. Tối nay tao ngủ ở đây luôn.
@di baseo -4.5,-.6 1.4 &
@di l1 -2.6,-2.4 1.4 &
@di l2 -2.4,1.6 1.4 &
@di l3 -1,0 1.4 &
@di l4 -1.2,3 1.4
@cam cong .8
> **Ba Sẹo** *(đạp đổ chõng tre)*: Bà già! Bảo bao lần rồi, đừng có nói linh tinh về công ty!
@can basau .6
> **Bà Sáu:** Tao bán chè chứ tao nói gì!
@can baseo .6
> **Ba Sẹo:** Bán chè mà mồm to thế à? Đập!
@lam phong dung
@quay phong baseo
@can phong .6
> **Phong** *(đứng dậy)*: Mày định đập cái gì?
@quay baseo phong
@can baseo .6
> **Ba Sẹo:** …Thằng nào đây? *(quay ra sau)* Bọn mày đâu! Có thằng ngoài làng!
@lam khoa dung
@can khoa .6
> **Khoa** *(thì thầm)*: Mười đứa. Có hai đứa cầm đèn pin, đứng ngoài sáng. Đánh đứa cầm đèn trước thì bọn kia không nhìn thấy gì.
@lam hung dung
@can hung .6
> **Hùng** *(xắn tay áo)*: Cái chõng đấy ông tao đóng cho bà Sáu đấy.
@lam dai dung
@can dai .6
> **Đại** *(ngồi dậy, thở dài)*: Vừa định ngủ…
@lam khai dung
@can khai .6
> **Khải:** Đếm đi, hôm nay tao hạ nhiều hơn.
@di basau -13.6,-3 .8
@can basau .6
> **Bà Sáu** *(ôm nồi chè lùi vào bếp)*: Đánh thì đánh, đừng có đổ nồi chè của bà!
@lam phong thu
@lam khai thu
@lam hung thu
@lam dai thu
@cam rong 1
@cho .5
@toi .5
`,
};
