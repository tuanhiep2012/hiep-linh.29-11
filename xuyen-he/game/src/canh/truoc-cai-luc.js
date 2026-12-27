/* 🎬 Trước trận lều công ty – Cai Lực (THOAI 2.6 + nháp D7). Sân = sân trận cai-luc (ba lều (11,±7), (13,0); bao xi măng).
   Ba Sẹo + lính chặn trước lều; Cai Lực ở trong lều (không lộ mặt – ra sân ở đợt 2 với thoại cũ). */
import { linh } from './dung-tran.js';
export default {
  ten: 'Lều công ty ngoài bãi bồi',
  bo: 'san_tran', tran: 'cai-luc',
  nhac: 'lang',
  sau: { mo: 'tran=cai-luc', ten: 'Lều công ty', o: 'Trùm vùng · Cai Lực' },
  phu: { l1: linh('Lính', 9), l2: linh('Lính', 21, 'kha'), l3: linh('Lính', 33), l4: linh('Lính', 45, 'kha'), l5: linh('Lính', 57) },
  goc: { rong: '-15,3.8,6.5 nhin 2,1,0', leu: '-1,2.4,4 nhin 11,1.2,0', xm: '-1,1.7,-6 nhin 5,.6,-9.5' },
  kich: `
@troi dem
@vai baseo 8,0 270
@vai l1 9,-3 270
@vai l2 9,3 270
@vai l3 10.4,-1.4 270
@vai l4 10.4,1.6 270
@vai l5 11.6,0 270
@vai phong -9,.5 90
@vai khai -10.4,2.4 90
@vai hung -10.2,-1.6 90
@vai dai -8.4,-2.8 90
@vai khoa -12.6,1 90
@cam rong
@sang .8
@can baseo .6
> **Ba Sẹo:** Lại là bọn mày!
?ba_seo_bi_goi > **Ba Sẹo:** Bọn mày làm tao phải lên xã ngồi cả buổi! Hôm nay tao trả!
@quay hung -4,-9.6
@cam xm .8
> **Hùng** *(nhìn đống bao xi măng)*: Xi măng này đổ móng cho cái gì đây?
@can khoa .6
> **Khoa:** Biển dựng ngoài kia ghi "khu nghỉ dưỡng sinh thái". Sinh thái mà đổ xi măng ra tận bờ sông.
@quay hung baseo
@can baseo .6
> **Ba Sẹo:** Biết đọc thì giỏi à? Anh Cai ở trong kia. Đứa nào qua được bọn tao thì vào.
@can dai .6
> **Đại** *(vươn vai)*: Đánh xong đợt này có được ngủ không?
@lam khai thu
@can khai .5
> **Khải:** Đếm đi.
@di phong -6.5,.4 .8
@can phong .6
> **Phong:** Tùng từng ở đây. Tao biết.
@lam baseo thu
@lam l1 thu
@lam l2 thu
@lam phong thu
@lam hung thu
@lam dai thu
@cam leu 1
@cho .5
@toi .5
`,
};
