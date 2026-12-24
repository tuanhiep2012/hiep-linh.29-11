/* Tay đôi với Sấm "Đèo" (THOAI 3.1) – chỉ mở khi thắng đua đèo (cờ thang_dua_sam). Sấm đá xoay ba nhịp liền:
   đỡ (giữ L) đúng nhịp thứ ba thì hắn mất thăng bằng, ngã 1,8 giây. Thắng: cờ thang_sam (Sấm giúp ở cầu treo, viện binh đợt 2). */
export default {
  ten: 'Khúc cua đèo',
  phu: 'Tay đôi – Sấm "Đèo"',
  moTa: 'Đua bằng xe thì "ăn may", Sấm đòi đấu tay đôi. Hắn <b>đá xoay ba nhịp</b> ("XOAY 1 – 2 – XOAY!!!"): giữ <b>L</b> đỡ đúng <b>nhịp thứ ba</b> thì hắn mất thăng bằng – lúc đó đánh dồn.',
  san: { w: 24, d: 16, nen: 'betong', troi: 'trua', tuong: 'da' },
  vat: [['da', -9, -5.5], ['thong', 10, -6], ['thong', -10.5, 5.8], ['xe_dung', 7, 6, 1.571], ['xe_dung', 9, 6.2, 1.571], ['xe_dung', -7.5, 6.4, 1.571]],
  doi: [['phong', -3, 0]],
  doiThu: [['sam', 3, 0, 'xoay']],
  giaoHuu: true,
  xem: [[-5, -6.2], [-1, -6.4], [3, -6.2], [6, -6], [-3, 6.4], [2, 6.6]],
  dot: [],
  ket: { thang: 'SẤM PHỤC!', thua: 'NGÃ Ở KHÚC CUA…' },
  thoai: {
    ten: { xem1: 'Đàn em Sấm', xem2: 'Đàn em Sấm' },
    truoc: [
      ['sam', 'Xuống xe. Đua bằng xe thì mày ăn may, đấu tay đôi mới biết thật giả.', 'tháo kính'],
      ['phong', 'Được.'],
    ],
    sau: {
      thang: [
        ['sam', 'Được. Phục. Bọn tao ghét bị người lớn sai bảo, nhưng thua thì phục.', 'ngồi bệt, cười'],
        ['sam', 'Trên đèo có chuyện gì thì gọi bọn tao. Xe tải vàng chạy lên chạy xuống ngày ba chuyến, bọn tao nhìn mãi rồi.'],
        { co: ['thang_sam'] },
        { bao: 'SẤM "ĐÈO" – sẽ đến giúp ở cầu treo' },
      ],
      thua: [['sam', 'Đấy, ăn may. Lúc nào muốn đấu lại thì ra đây.']],
    },
  },
};
