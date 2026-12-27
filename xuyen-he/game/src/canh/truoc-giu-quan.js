/* 🎬 Trước trận "Giữ quán qua đêm" – quán chè Bà Sáu (THOAI 2.2 + nháp D3). Bối cảnh = quán chè Bà Sáu trên bản đồ làng, toạ độ bản đồ (chõng (−5.8, −3.1), ghế băng (−5.8, −2.15)).
   Đoàn ngồi quanh chõng; Ba Sẹo + đám lính theo đường làng vào từ phía đông. */
import { linh } from './dung-tran.js';
export default {
  ten: 'Quán chè lúc nửa đêm',
  bo: 'lang_ben_do', o: { pho: true }, dich: {},
  nhac: 'lang',
  sau: { mo: 'tran=giu-quan', ten: 'Quán chè Bà Sáu (tối)', o: 'Giữ quán qua đêm · 3 đợt' },
  phu: { l1: linh('Lính', 5), l2: linh('Lính', 17), l3: linh('Lính', 29, 'kha'), l4: linh('Lính', 41) },
  goc: { rong: '-11,3.2,3.4 nhin -4,1,-2', cong: '-6.5,2,1.2 nhin 3,1,0' },
  kich: `
@troi dem
@vai dai -6.2,-3.25 0
@lam dai ngoi
@vai phong -5.4,-2.15 180
@lam phong ngoi
@vai khai -6.3,-2.15 180
@lam khai ngoi
@vai hung -5.1,-3.25 0
@lam hung ngoi
@vai khoa -8,-3 90
@lam khoa ngoi
@vai basau -7,-3.9 90
@vai baseo 6,0 270
@vai l1 7.6,-1 270
@vai l2 7.4,1.2 270
@vai l3 9,0 270
@vai l4 8.8,1.4 270
@cam rong
@sang .8
@can dai .6
> **Đại** *(nằm trên chõng)*: Ăn no rồi. Tối nay tao ngủ ở đây luôn.
@di baseo -3.2,-1.2 1.4 &
@di l1 -3,-3 1.4 &
@di l2 -2.6,.6 1.4 &
@di l3 -1.4,-.6 1.4 &
@di l4 -1.6,1.4 1.4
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
@di basau -8.2,-4.8 .8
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
