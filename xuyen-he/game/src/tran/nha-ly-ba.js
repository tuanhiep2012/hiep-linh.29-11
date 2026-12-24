/* 3.5 Nhà Lý Bạ (THOAI): nhà gạch mới bên kia đồi, 2 tên canh đánh bài ở sân + 2 tên trong nhà chạy ra.
   A Páo dẫn lối tắt, nhảy từ mỏm đá xuống đè một tên (tài 'de'). Trận nhỏ 4 tên. */
export default {
  ten: 'Nhà Lý Bạ',
  phu: 'A Páo dẫn lối tắt',
  moTa: 'Nhà gạch mới của Lý Bạ bên kia đồi, cửa khoá. Hai tên canh ngồi đánh bài ở sân. <b>A Páo</b> nhảy xuống trước – hạ <b>4 tên</b> rồi vào nhà tìm sổ đỏ.',
  san: { w: 24, d: 16, nen: 'betong', troi: 'chieu', tuong: 'da' },
  vat: [['thung_go', 2, 3], ['thung_go', 3.2, 3], ['xe_dung', 7, -4.5, 0], ['da', -9, -5.5], ['thong', -10, 5.6], ['phuy', 9.4, 5.6]],
  doi: [['phong', -7, 0], ['apao', -2, -4.5], ['khai', -8.2, 1.8], ['khoa', -9.4, -.6]],
  doiCo: [['vy', 'vy_nhap_doan', -8.8, -2], ['mai', 'mai_nhap_doan', -10, 1]],
  dem: 'khai',
  cong: [[3, 2], [4, -1], [10, -2], [10, 2]],
  dot: [{ linh: 2, kha: 2, line: 'Hai tên canh + hai tên trong nhà' }],
  ket: { thang: 'VÀO NHÀ LÝ BẠ!', thua: 'GỤC Ở SÂN…' },
  thoai: {
    ten: { dich: 'Tên canh' },
    truoc: [['apao', 'Em nhảy trước nhé!'], ['dich', 'Đứa nào?!', 'đánh rơi bài']],
    sau: {
      thang: [
        ['khoa', '"Sổ + giấy đã ký: chuyển kho chè. – H.S."', 'đọc tờ giấy dán trên cửa tủ sắt'],
        ['khoa', 'H.S. Hắc Sa. Họ gom hết về kho chè.'],
        ['apao', 'Kho chè ở bên kia cầu treo. Người của nó canh cầu, không ai qua được đâu.'],
      ],
    },
  },
};
