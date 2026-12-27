/* 🎬 Trước trận "Hàng của Quân" – hẻm sau chợ (THOAI 1.4 nhiệm vụ phụ + nháp D2). Bối cảnh = hẻm sau chợ trên bản đồ khu trọ, toạ độ bản đồ; sân trận cũ: (hẻm 36×9, xe dựng hai bên).
   Phong (−8,0), Khải (−9.5,1.6); ba tên giật hàng ở x 3…5; Quân nép sau xe (−3,2.6). */
import { linh } from './dung-tran.js';
export default {
  ten: 'Hẻm sau chợ',
  bo: 'hem_pho', o: { pho: true }, dich: {},
  nhac: 'pho',
  sau: { mo: 'tran=cuu-quan', ten: 'Hẻm sau chợ', o: 'Đừng để tên ôm thùng chạy thoát' },
  phu: { giat1: linh('Tên giật hàng', 11, 'giat'), giat2: linh('Tên thứ hai', 23, 'giat'), giat3: linh('Tên giật hàng', 37, 'giat') },
  goc: { rong: '19.6,3.2,11 nhin 27,1,10', hem: '30.4,2.2,10.8 nhin 24,1,10' },
  kich: `
@troi chieu
@vai giat1 27.6,9.6 270
@vai giat2 29.2,10.6 270
@vai giat3 28.6,9.3 270
@vai quan 25.4,10.1 90
@vai phong 21,7.2 0
@vai khai 20.4,6.6 0
@cam hem
@sang .8
@quay quan giat1
@can quan .6
> **Quân:** Ê ê, hàng của khách! Trả em! Em đền không nổi đâu!
@can giat1 .6
> **Tên giật hàng:** Đền không nổi thì về quê đi!
@di quan 25.7,9.25 .6
@di phong 22.6,10 1.4 &
@di khai 21.6,10.6 1.4
@quay phong giat1 &
@quay khai giat1
@lam khai khoanh
@cam rong .8
> **Khải** *(đứng đầu hẻm, khoanh tay)*: Ba thằng to xác bắt nạt một thằng đi giao hàng. Đẹp mặt nhỉ.
@can phong .6
> **Phong:** Trả hàng cho nó đi.
@quay giat1 phong
@can giat1 .6
> **Tên giật hàng:** Mày là ai?
@lam khai dung
@can khai .6
> **Khải:** Mày không cần biết. Mày chỉ cần biết là nằm xuống.
@can giat2 .6
> **Tên thứ hai** *(ôm thùng lùi lại)*: Đại ca, nó có hai đứa thôi.
@lam giat1 thu
> **Tên giật hàng:** Hai đứa thì sao! Đánh!
@can quan .6
> **Quân** *(nép sau xe)*: Anh ơi, cái thùng to! Thùng to là nồi cơm điện của khách!
@lam phong thu
@lam khai thu
@cam rong 1
@cho .6
@toi .5
`,
};
