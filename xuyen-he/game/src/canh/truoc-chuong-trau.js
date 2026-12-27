/* 🎬 Trước trận chuồng tạm sau bãi bồi (THOAI 2.3 + nháp D4). Bối cảnh = chuồng tạm cuối bãi bồi trên bản đồ làng (dich): chuồng ở (4.5…7, −3.3…−.7), bàn bài (3.8, .8) + 2 ghế.
   Đoàn đi từ phía lều công ty tới; bọn canh ngồi quanh bàn bài trước chuồng. */
import { linh } from './dung-tran.js';
export default {
  ten: 'Chuồng tạm sau bãi bồi',
  bo: 'lang_ben_do', o: { pho: true }, dich: { x: 20.6, z: 27, xoay: -90 },   // trục x cảnh = hướng ra cuối bãi (z bản đồ)
  nhac: 'lang',
  sau: { mo: 'tran=chuong-trau', ten: 'Chuồng tạm sau bãi bồi', o: 'Lấy trâu về cho Hùng' },
  phu: { c1: linh('Tên canh', 3), c2: linh('Lính', 13), c3: linh('Lính', 27, 'kha'), c4: linh('Lính', 39), c5: linh('Lính', 51), c6: linh('Lính', 63, 'kha') },
  goc: { rong: '-9,3.4,-3.5 nhin 3,1,0', chuong: '1.2,2,1.8 nhin 5.8,1,-2' },
  kich: `
@troi chieu
@vai c1 2.4,-.6 270
@vai c2 4.3,1.6 270
@lam c2 ngoi
@vai c3 4.3,0 270
@lam c3 ngoi
@vai c4 3,-1.9 300
@lam c4 khoanh
@vai c5 5.6,2.6 230
@lam c5 khoanh
@vai c6 6.2,1.2 270
@vai hung -6,.2 90
@vai phong -6.4,1.4 90
@vai khai -7.2,.4 90
@vai khoa -8,-.4 90
@cam rong
@sang .8
@di hung -1.6,.6 1.2 &
@di phong -1,1.9 1.2 &
@di khai -2.4,2.9 1.2 &
@di khoa -3,1.4 1.2
@cam chuong 1
@cho .4
@can hung .6
> **Hùng** *(dừng lại, nắm chặt tay)*: Kia. Con trâu nhà tao. Dây thép nó buộc chảy máu cổ rồi.
@quay c1 hung
@can c1 .6
> **Tên canh** *(đứng dậy)*: Đi đâu đấy? Khu này của công ty.
@can hung .6
> **Hùng:** Trâu nhà tao. Tao dắt về.
@can c1 .6
> **Tên canh:** Nhà mày nợ tiền thuê đất. Trả nợ thì dắt.
@can khoa .6
> **Khoa:** Ruộng nhà Hùng có sổ từ đời cụ. Tớ đọc rồi. Không có hợp đồng thuê nào cả.
@can c1 .6
> **Tên canh:** Thằng kính nói nhiều. Anh em ơi!
@lam c2 thu
@lam c3 thu
@lam c4 thu
@lam c5 thu
@lam c6 thu
@cam rong .8
@can khai .6
> **Khải** *(huých Phong)*: Thằng to xác này đánh được không đấy?
@can hung .6
> **Hùng:** Tao kéo cày thay trâu ba tháng nay rồi.
@can phong .6
> **Phong:** Thế thì đi lấy về.
@lam hung thu
@can hung .5
> **Hùng:** Để tao.
@di khoa -4.4,1.6 .6
@can khoa .6
> **Khoa** *(lùi ra sau)*: Tớ đứng sau. Có đứa nào đánh lén thì tớ hét.
@lam phong thu
@lam khai thu
@cam rong 1
@cho .5
@toi .5
`,
};
