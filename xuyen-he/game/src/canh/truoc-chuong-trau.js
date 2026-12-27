/* 🎬 Trước trận chuồng tạm sau bãi bồi (THOAI 2.3 + nháp D4). Sân = sân trận chuong-trau (chuồng + trâu ở (10.5,−4.5)).
   Đoàn đến từ phía tây; sáu tên canh ngồi quanh thùng gỗ trước chuồng. */
import { linh } from './dung-tran.js';
export default {
  ten: 'Chuồng tạm sau bãi bồi',
  bo: 'san_tran', tran: 'chuong-trau',
  nhac: 'lang',
  sau: { mo: 'tran=chuong-trau', ten: 'Chuồng tạm sau bãi bồi', o: 'Lấy trâu về cho Hùng' },
  phu: { c1: linh('Tên canh', 3), c2: linh('Lính', 13), c3: linh('Lính', 27, 'kha'), c4: linh('Lính', 39), c5: linh('Lính', 51), c6: linh('Lính', 63, 'kha') },
  goc: { rong: '-14,3.6,7 nhin 4,1,-1', chuong: '4,2.2,2.5 nhin 10.5,1,-4.5' },
  kich: `
@troi chieu
@vai c1 8,.5 270
@vai c2 9.6,1.6 250
@lam c2 ngoi
@vai c3 12.5,1.5 270
@lam c3 ngoi
@vai c4 7,-1.5 300
@lam c4 ngoi
@vai c5 11,3.5 220
@lam c5 ngoi
@vai c6 13,-.5 270
@vai hung -13,-.8 90
@vai phong -13.4,1 90
@vai khai -14.6,2.6 90
@vai khoa -15.6,1 90
@cam rong
@sang .8
@di hung -10.2,-.8 1 &
@di phong -9,1 1 &
@di khai -10.5,2.6 1 &
@di khoa -12.5,1 1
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
@di khoa -14,1.2 .6
@can khoa .6
> **Khoa** *(lùi ra sau)*: Tớ đứng sau. Có đứa nào đánh lén thì tớ hét.
@lam phong thu
@lam khai thu
@cam rong 1
@cho .5
@toi .5
`,
};
