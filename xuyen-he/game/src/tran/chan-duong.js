/* Nhiệm vụ phụ "Hộp vắc-xin lên Bản Cao" (THOAI 3.4): khúc cua lưng chừng đồi, 3 tên áo đen chặn đường + 2 tên nữa.
   Trận nhỏ 5 tên. Đoàn: Phong, Khải, Đại (đặt thùng xuống), Vy/Mai nếu đã nhập đoàn. */
export default {
  ten: 'Khúc cua lên Bản Cao',
  phu: 'Hộp vắc-xin – nhiệm vụ phụ',
  moTa: 'Ba tên áo đen ngồi chặn đường lên Bản Cao, xe máy dựng ngang đường. Hạ <b>5 tên</b> rồi mang thùng vắc-xin lên kịp lúc còn lạnh.',
  san: { w: 24, d: 16, nen: 'dat', troi: 'trua', tuong: 'da' },
  vat: [['da', -6, -5.6], ['da', 7, 5.4, 1], ['thong', -9, 5.5], ['thong', 9.5, -5.5], ['xe_dung', 3, -2, 1.571], ['thung_go', -3.4, .2]],
  doi: [['phong', -6, 0], ['khai', -7.2, 1.8], ['dai', -7.6, -1.6], ['hung', -8.8, 0]],
  doiCo: [['vy', 'vy_nhap_doan', -8.6, .6], ['mai', 'mai_nhap_doan', -9, -.8]],
  dem: 'khai',
  cong: [[11, -1.5], [11, 1.5], [8, -6.5], [8, 6.5]],
  thung: { x: -3.4, z: .2, khoa: 'vx', tru: 5, giay: 6, ten: 'THÙNG VẮC-XIN' },   // địch đánh trúng thùng: −5 phút lạnh; trận vẫn trôi 1 phút / 6 giây
  dot: [{ linh: 3, kha: 2, line: 'Bọn chặn đường' }],
  ket: { thang: 'ĐƯỜNG THÔNG!', thua: 'GỤC Ở KHÚC CUA…' },
  thoai: {
    ten: { dich: 'Tên chặn đường' },
    truoc: [
      ['dich', 'Đi đâu đấy? Thùng gì? Mở ra.'],
      ['phong', 'Thuốc cho trẻ con. Tránh ra.'],
      ['dich', 'Lý Bạ bị bắt rồi chứ anh Hắc Sa chưa bị bắt. Bản Cao chưa ký thì chưa ai được lên.'],
      ['dai', 'Lắm lời. Ai cầm hộ tao cái thùng với.', 'đặt thùng xuống'],
    ],
    sau: {
      thang: [
        ['dich', 'Bọn mày nhớ đấy!', 'chạy'],
        ['hung', 'Nhớ rồi. Mặt mày dễ nhớ lắm.'],
        { co: ['qua_chan_duong'] },
      ],
    },
  },
};
