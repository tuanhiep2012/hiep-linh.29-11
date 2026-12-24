/* Học chiêu Thác Đổ với Bảo dưới thác (THOAI 3.3). Bảo đứng thủ (giữ đỡ suốt) – đòn thường không qua được.
   Giữ K từ 0,8 giây (hiện chữ "THẢ!") rồi thả → Thác Đổ: đòn nặng từ trên xuống, phá đỡ + phá giáp. Trúng 3 lần là học được (cờ chieu_thac_do). */
export default {
  ten: 'Tảng đá dưới thác',
  phu: 'Thác Đổ',
  moTa: 'Bảo đứng thủ trên tảng đá. Đòn thường không xuyên thế thủ. <b>Giữ K</b> đến khi hiện chữ <b>"THẢ!"</b> rồi thả: <b>Thác Đổ</b> – đòn nặng từ trên xuống, phá đỡ và phá giáp. Trúng 3 lần là học được.',
  san: { w: 22, d: 14, nen: 'co', troi: 'trua', tuong: 'da' },
  vat: [['da', -8, -4.5], ['da', 8.5, -4], ['thong', -9.5, 4.5], ['thong', 9.5, 5]],
  doi: [['phong', -2.5, 0]],
  doiThu: [['bao', 2.5, 0, 'thu']],
  giaoHuu: true,
  xem: [[-4, -5.8], [0, -6], [4, -5.8]],
  huongDan: [
    { k: 'thacdo', can: 3, khai: 'thu', xong: true, chu: 'THÁC ĐỔ: giữ K đến khi hiện "THẢ!" rồi thả, sát Bảo. Trúng 3 lần.', noi: 'Nước thác không đánh ngang. Nó rơi từ trên xuống, nặng bằng cả ngọn núi.' },
  ],
  dot: [],
  ket: { thang: 'HỌC ĐƯỢC THÁC ĐỔ!', thua: 'CHƯA HỌC ĐƯỢC…' },
  thoai: {
    ten: { xem1: 'Học trò Bảo', xem2: 'Học trò Bảo' },
    sau: {
      thang: [
        ['bao', 'Được. Giờ mày đánh được người đứng thấp hơn mày. Còn người đứng cao hơn thì… tự lo.'],
        { co: ['chieu_thac_do'] },
        { bao: 'HỌC ĐƯỢC THÁC ĐỔ – giữ K rồi thả: phá đỡ, phá giáp' },
        ['bao', 'Tao không đi với mày. Sư phụ già rồi, tao ở lại. Nhưng học trò tao sẽ có mặt khi mày cần.'],
        { co: ['bao_o_lai'] },
      ],
    },
  },
};
