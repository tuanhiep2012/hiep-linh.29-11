/* 5.5b Cùng đêm – Bãi Gió (THOAI.md): người chơi điều khiển đội trưởng Thạch. Đức + 3 bảo vệ V đánh tay không, giữ CỬA phòng tạm giữ (−12, 0).
   Thanh "Cửa" = độ bền của trận giữ 1 điểm; về 0 thì không thua: Đức đóng sầm cửa sắt, ghi cờ tung_tray (Tùng bị trầy). Sân gạch ướt (mưa biển). */
export default {
  ten: 'Cùng đêm – đồn Bãi Gió',
  phu: 'Đội trưởng Thạch giữ cửa phòng tạm giữ',
  moTa: 'Bạn điều khiển <b>đội trưởng Thạch</b> (Tập đoàn V). Đức và đội bảo vệ đánh tay không. <b>Giữ cửa phòng tạm giữ</b> – thanh "Cửa" ở góc màn hình. Sân gạch ướt.',
  san: { w: 30, d: 20, nen: 'betong', troi: 'dem', tuong: 'ton' },
  uot: true,
  dem: 'thach',
  giu: { diem: [[-12, 0, 'Cửa phòng tạm giữ']], ben: 100, r: 3, tru: .9, ten: 'Cửa',
    noi30: [['tung', 'Tao đánh không lại bọn mày. Nhưng tao đứng đây.']],
    khongThua: { co: 'tung_tray', noi: ['Đức', 'Đóng cửa sắt! Thằng béo lùi vào!'] } },
  vat: [['phuy', 2, -7.4], ['thung_go', 6, 6.6], ['xe_dung', 9, -6.4], ['bang', 0, -9.4, 0]],
  doi: [['thach', -7, 0], ['duc', -10.4, 1.2]],
  npc: [['tung', -13.4, 0, 90]],
  cong: [[14, -2], [14, 2], [14, 6], [10, -9.4], [10, 9.4]],
  dot: [
    { aoden: 6, line: 'Đợt 1/3 · người của Đất Vàng tràn qua cổng', vien: [['baovev', 3, -8, -2.4]] },
    { aoden: 6, kha: 2, line: 'Đợt 2/3', noi: ['duc', 'Hồi cấp ba tao còn đánh nhiều hơn thế này!'] },
    { kinhram: 1, aoden: 4, line: 'Đợt cuối · Kính Râm', noi: ['baovev', 'Đội trưởng, cổng sau!'] },
  ],
  moc: [{ ai: 'kinhram', hp: .3, noi: [['kinhram', 'Anh Cả bảo đêm nay xong hết!'], ['thach', 'Đêm nay xong thật. Không phải cho các anh.']] }],
  ket: { thang: 'GIỮ ĐƯỢC CỬA', thua: 'GỤC TRƯỚC CỬA…' },
  thoai: {
    ten: { dich: 'Áo đen', kinhram: 'Kính Râm' },
    truoc: [
      ['thach', 'Tập đoàn V. Ở đây có người chủ tịch dặn đưa về nguyên vẹn.'],
      ['kinhram', 'V? V thì liên quan gì?'],
      ['thach', 'Từ hôm qua thì liên quan.'],
    ],
    sau: {
      thang: [
        ['duc', 'Mấy anh ngồi ghế đá nhà tôi hai ngày nay. Tôi tưởng nhà báo.', 'thở dốc, còng Kính Râm vào chân bàn trực'],
        ['thach', 'Chủ tịch dặn: không vào nếu không có chuyện. Có chuyện thì không để ai mang cậu này đi đâu ngoài công an.'],
        ['duc', 'Thế thì vẫn ở đây. Đồn tôi, người tôi giữ. Ê, thằng béo. Còn sống không?', 'đẩy cửa phòng tạm giữ'],
        ['tung', '…Còn. Ai đấy ạ?', 'vẫn giữ khung cửa'],
        ['thach', 'Người của bố anh Long. Anh Long là bạn của Phong.'],
        ['tung', 'Phong? …Nó đi tới tận đây thật à.', 'ngồi phịch xuống chiếu'],
        ['duc', 'Tới rồi về phố rồi. Giờ đang đánh nhau trên ấy. Sáng mai mà không có giấy tờ gì thì tao cũng hết cách.'],
        ['thach', 'Sáng mai sẽ có. Đội ở lại đến sáng.'],
        { co: ['thach_giu_tung'] },
      ],
    },
  },
};
