/* 🎬 Trước trận "Hàng của Quân" – hẻm sau chợ (THOAI 1.4 nhiệm vụ phụ + nháp D2). Sân = sân trận cuu-quan (hẻm 36×9, xe dựng hai bên).
   Phong (−8,0), Khải (−9.5,1.6); ba tên giật hàng ở x 3…5; Quân nép sau xe (−3,2.6). */
import { linh } from './dung-tran.js';
export default {
  ten: 'Hẻm sau chợ',
  bo: 'san_tran', tran: 'cuu-quan',
  nhac: 'pho',
  sau: { mo: 'tran=cuu-quan', ten: 'Hẻm sau chợ', o: 'Đừng để tên ôm thùng chạy thoát' },
  phu: { giat1: linh('Tên giật hàng', 11, 'giat'), giat2: linh('Tên thứ hai', 23, 'giat'), giat3: linh('Tên giật hàng', 37, 'giat') },
  goc: { rong: '-13,3.2,6.5 nhin 1,1,0', hem: '8,2.2,5 nhin -4,1,0' },
  kich: `
@troi chieu
@vai giat1 3,-.6 270
@vai giat2 5,1 270
@vai giat3 4,1.6 270
@vai quan -1.5,.4 90
@vai phong -12,0 90
@vai khai -13.5,1.6 90
@cam hem
@sang .8
@quay quan giat1
@can quan .6
> **Quân:** Ê ê, hàng của khách! Trả em! Em đền không nổi đâu!
@can giat1 .6
> **Tên giật hàng:** Đền không nổi thì về quê đi!
@di quan -3,2.6 .6
@di phong -8,0 1.2 &
@di khai -9.5,1.6 1.2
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
