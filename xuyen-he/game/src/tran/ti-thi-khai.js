/* Trận tỉ thí Khải ở sân bóng khu trọ (KICH_BAN 1.3 – trận hướng dẫn). Tay đôi, giao hữu: thua vẫn đi tiếp.
   doiThu = nhân vật trong HEROES đánh phe địch (AI tay đôi trong src/ai.js: aiDoiThu).
   huongDan = các bước dạy; mỗi bước: k (dam|da|do|ne|nang|that), can (số lần), chu (dòng dạy), khai (cách Khải đánh: dung|danh|thu|that), noi (Khải nói). */
export default {
  ten: 'Sân bóng khu trọ',
  phu: 'Tỉ thí giao hữu',
  moTa: 'Khải "Phù Sa" đòi đấu lại một trận ở sân bóng khu trọ – <b>giao hữu</b>, sinh viên đứng xem. Trận hướng dẫn: đấm, đá, đỡ, né, đòn nặng rồi đánh thật. Thua vẫn đi tiếp.',
  san: { w: 30, d: 20, nen: 'dat', troi: 'chieu', tuong: 'ton' },
  vat: [
    ['khung_thanh', -13.5, 0], ['khung_thanh', 13.5, 0],
    ['phuy', -11, -8.5], ['thung_go', 11.5, -8.4], ['xi_mang', 5, -8.6],
  ],
  doi: [['phong', -3, 0]],
  doiThu: [['khai', 3, 0]],
  giaoHuu: true,
  // sinh viên đứng xem quanh sân, hò reo
  xem: [[-9, -7.6], [-6, -7.8], [-2, -7.6], [2.5, -7.8], [7, -7.6], [-8, 7.8], [-3, 8], [1.5, 7.8], [6, 8], [9.5, 7.6]],
  huongDan: [
    { k: 'dam', can: 3, khai: 'dung', chu: 'ĐẤM: bấm J (nút Đấm). Bấm liền tay = chuỗi 3 đòn. Đấm trúng Khải 3 lần.', noi: 'Đấm đi. Tao đứng yên cho mày đấm.' },
    { k: 'da', can: 2, khai: 'dung', chu: 'ĐÁ: bấm K (nút Đá) – xa hơn đấm. Đá trúng 2 lần.', noi: 'Thế thôi à?' },
    { k: 'do', can: 2, khai: 'danh', chu: 'ĐỠ: giữ L (nút Đỡ/Né) khi Khải vung tay. Đỡ 2 đòn. Đỡ đúng lúc đòn tới = tự phản đòn.', noi: 'Giờ đến lượt tao.' },
    { k: 'ne', can: 2, khai: 'danh', chu: 'NÉ: giữ L rồi bấm hướng (hoặc kéo cần) đúng lúc Khải vung đòn. Né 2 lần.', noi: 'Đứng im đỡ mãi à?' },
    { k: 'nang', can: 1, khai: 'thu', chu: 'ĐÒN NẶNG: giữ K rồi thả – đá nặng phá thế đỡ, quật ngã. Khải đang thủ kín, phá đi!', noi: 'Tao thủ rồi đấy. Phá được không?' },
    { k: 'that', khai: 'that', chu: 'ĐÁNH THẬT! Hạ Khải. Coi chừng cú húc vai (có dấu "!") – né ngang.', noi: 'Hết dạy. Giờ đánh thật!' },
  ],
  dot: [],
  ket: {
    thang: 'THẮNG TRẬN GIAO HỮU!', thua: 'THUA TRẬN GIAO HỮU',
    // câu cuối trận – để dành cho cảnh thoại sau trận (làm khi game đầy đủ hơn), hiện chưa hiện
    loi: { thang: 'Khải (ngồi bệt): "Vẫn lì như hồi đó. Thôi, tao khao trà đá."', thua: 'Khải: "Cái tự ái của tao lành rồi nhé. Đi, tao khao trà đá."' },
  },
};
