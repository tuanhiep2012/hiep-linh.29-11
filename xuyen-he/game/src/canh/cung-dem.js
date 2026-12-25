/* 🎬 5.5b mở màn – Cùng đêm, trụ sở công an xã Bãi Gió (THOAI.md). Bộ cảnh bai_gio, trụ sở (46, −13.5). Sau cảnh: trận giu-don (điều khiển Thạch). */
const AO = { h: 1.02, w: 1.05, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#141218', topT: 'tee', pants: '#2a2a2e', shoes: '#141218', acc: [], layer: [] };
const BV = { h: 1.04, w: 1.05, skin: '#d9a77c', hair: '#141218', hs: 'buzz', top: '#1f3a6a', topT: 'shirt', pants: '#1f3a6a', shoes: '#141218', acc: ['badge'], layer: [] };
export default {
  ten: 'Cùng đêm – Bãi Gió',
  bo: 'bai_gio',
  phu: { kinhram: { n: 'Kính Râm', look: { ...AO, hs: 'slick', topT: 'jacket', jk: '#141218', acc: ['glasses:#141218', 'chain:#c9a23a'] } }, aoden: { n: 'Gã áo đen', look: AO }, bv1: { n: 'Bảo vệ V', look: BV }, bv2: { n: 'Bảo vệ V', look: BV } },
  goc: { cong: '46,3,-3 nhin 46,1.2,-11', duc: '44.6,1.7,-10.6 nhin 46,1.5,-12.8', thach: '49.4,1.6,-7.6 nhin 48,1.4,-9.4' },
  kich: `
@troi dem
@vai duc 46,-12.8 180
@vai thach 48,-9.4 180
@lam thach ngoi
@vai bv1 49,-9.6 180
@lam bv1 ngoi
@vai bv2 47,-9.6 180
@lam bv2 ngoi
@vai kinhram 46,-4 180
@vai aoden 45,-3.4 180
@nhac cang
@cam cong
@sang 1.2
@chu 23:00 · ĐỒN CÔNG AN XÃ BÃI GIÓ
@cho 1.4
@chu
*(Mưa biển quất ngang. Trên ghế đá trước cổng, bốn người đồng phục xanh lam đậm, ngực áo thêu chữ V trắng nhỏ, ngồi trực từ hai hôm nay. Người ngồi đầu: đội trưởng Thạch.)*
*(Đèn pha. Hai xe bảy chỗ không biển hiệu phanh trước cổng. Mười mấy người áo đen xuống xe.)*
@di kinhram 46,-10.8 2
@cam duc 1
> **Kính Râm:** Công an huyện có lệnh chuyển thằng nhóc trộm máy ảnh lên huyện. Đêm nay.
> **Trung uý Đức** *(mở ra, đọc, ngẩng lên)*: Giấy chuyển của huyện mà đóng dấu lúc mười một giờ đêm. Ai đóng? Tao gọi lên huyện hỏi nhé?
> **Kính Râm:** …Gọi thì gọi.
> **Trung uý Đức:** Đứa nào bước qua cái cửa này là tao còng!
@lam thach dung
@cam thach 1
> **Đội trưởng Thạch** *(vào bộ đàm)*: Báo chủ tịch: người của Đất Vàng tới thật. Đội vào.
@chu BẠN ĐIỀU KHIỂN ĐỘI TRƯỞNG THẠCH · GIỮ CỬA PHÒNG TẠM GIỮ
@cho 2
@chu
@toi 1
`,
};
