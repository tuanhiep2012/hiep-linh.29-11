/* 🎬 Trước trận lều công ty – Cai Lực (THOAI 2.6 + nháp D7). Bối cảnh = bãi bồi trên bản đồ làng (dich): lều công ty, bao xi măng, chuồng tạm phía sau bọn lính.
   Ba Sẹo + lính chặn trước lều; Cai Lực ở trong lều (không lộ mặt – ra sân ở đợt 2 với thoại cũ). */
import { linh } from './dung-tran.js';
export default {
  ten: 'Lều công ty ngoài bãi bồi',
  bo: 'lang_ben_do', o: { pho: true }, dich: { x: 19, z: 25.5, xoay: 90 },   // diễn ngay trên bãi bồi của bản đồ làng: đoàn đi từ phía chuồng tạm (cảnh x âm) tới, lều công ty sau lưng bọn lính ở (6.5, −1.5)
  nhac: 'lang',
  sau: { mo: 'tran=cai-luc', ten: 'Lều công ty', o: 'Trùm vùng · Cai Lực' },
  phu: { l1: linh('Lính', 9), l2: linh('Lính', 21, 'kha'), l3: linh('Lính', 33), l4: linh('Lính', 45, 'kha'), l5: linh('Lính', 57) },
  goc: { rong: '-9.5,3.4,-4.5 nhin 2,1,0', leu: '-2,2.2,2.6 nhin 6.5,1.4,-1.5', xm: '-.8,1.6,-4.6 nhin 2.5,.5,-2.8' },
  kich: `
@troi dem
@vai baseo 3.6,0 270
@vai l1 4,-3.2 270
@vai l2 3.4,1.6 270
@vai l3 5,-.2 270
@vai l4 5.4,2.6 270
@vai l5 4.6,-4.6 270
@vai phong -4,-.8 90
@vai khai -5,-2.4 90
@vai hung -4.6,1.8 90
@vai dai -3.4,-2.6 90
@vai khoa -6.6,-.8 90
@cam rong
@sang .8
@can baseo .6
> **Ba Sẹo:** Lại là bọn mày!
?ba_seo_bi_goi > **Ba Sẹo:** Bọn mày làm tao phải lên xã ngồi cả buổi! Hôm nay tao trả!
@quay hung 2.5,-2.8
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
@di phong -1.8,-.4 .8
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
