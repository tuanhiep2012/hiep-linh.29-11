/* Trận chợ đêm (THOAI 5.3): Phong chọn "đánh với em một trận". Đoàn 13 (có Trang, Quân) vs ~25 người chợ của Tuấn.
   Sạp hàng là vật đổ được – mỗi sạp đổ trừ 1 Quý mến ({ truSap: 1 }); người đi chợ chạy ngang sân. Tuấn đứng xem, đợt cuối vào.
   Thắng: Trang trải bản quy hoạch → Tuấn về phe (cờ tuan_ve_phe, QM +5). */
export default {
  ten: 'Chợ đêm',
  phu: 'Tuấn "Chợ Đêm" và người chợ',
  moTa: 'Đánh với <b>Tuấn</b> và ~25 người chợ đêm. <b>Đừng làm đổ sạp</b> – mỗi sạp đổ trừ 1 Quý mến. Người đi chợ chạy ngang – đừng đánh trúng. Quân lách ra sau lưng địch, Trang điểm danh hồi máu.',
  san: { w: 34, d: 22, nen: 'betong', troi: 'dem', tuong: 'ton' },
  dem: 'khai',
  vat: [
    ['sap', -8, -6.4], ['sap', -3.5, -6.4], ['sap', 1, -6.4], ['sap', 5.5, -6.4],
    ['sap', -8, 6.4], ['sap', -3.5, 6.4], ['sap', 5.5, 6.4], ['sap', 10, 6.4],
    ['kiot', -15, -7.5], ['phuy', 12.5, -8.2], ['thung_go', -14, 7.4],
  ],
  doi: [['phong', -9, 0], ['khai', -10.4, 2.2], ['hung', -10.2, -2], ['dai', -8.4, -3.2], ['khoa', -13.4, .6], ['trang', -12.6, -1.6], ['quan', -7.6, 2.8]],
  doiCo: [['vy', 'vy_nhap_doan', -12, 3.6], ['mai', 'mai_nhap_doan', -12.6, -3], ['apao', 'apao_nhap_doan', -8.2, 4.4], ['minh', 'minh_nhap_doan', -14.2, -1.4], ['hai', 'hai_nhap_doan', -6.8, 1], ['long', 'long_nhap_doan', -7, -1.6]],
  npc: [['tuan', 13.6, 0, 270]],
  cho: {
    moi: 4, cung: 3, tong: 10,
    duong: [[[-16.5, -3], [0, -3.4], [16.5, -3.2]], [[16.5, 3], [0, 3.4], [-16.5, 3.2]]],
  },
  cong: [[16, -4], [16, 0], [16, 4], [12, -10.4], [12, 10.4], [0, -10.4], [0, 10.4]],
  dot: [
    { nguoicho: 10, line: 'Đợt 1/3 · người chợ', noi: ['tuan', 'Đừng làm đổ hàng của ai. Đổ thì đền bằng việc.'] },
    { nguoicho: 9, line: 'Đợt 2/3', noi: ['trang', 'Đứa nào gục, lại đây! Điểm danh!'] },
    { ra: 'tuan', nguoicho: 6, line: 'Tuấn vào trận!', noi: ['tuan', 'Chú em đánh như người không sợ mất gì.'] },
  ],
  ket: { thang: 'TUẤN NGỒI LẠI GHẾ ĐẨU', thua: 'GỤC GIỮA CHỢ ĐÊM…' },
  thoai: {
    ten: { dich: 'Người chợ đêm' },
    truoc: [
      ['tuan', 'Được. Chợ này ai đánh thắng thì nói.'],
      ['quan', 'Em biết đường vòng, em ra sau!'],
    ],
    sau: {
      thang: [
        { truSap: 1 },
        ['phong', 'Em sợ mất khu trọ.'],
        ['tuan', 'Được rồi. Giờ nói cho anh nghe – khu trọ thì liên quan gì đến chợ?', 'lau mép, ngồi lại ghế đẩu'],
        ['khoa', 'Đây là khu trọ. Đây là hẻm chợ. Cùng một ô màu cam: "khu thương mại – giải phóng mặt bằng giai đoạn hai".', 'Trang trải bản quy hoạch, Khoa chỉ ngón tay'],
        ['tuan', '…Bọn nó định phá luôn chợ của tao?', 'nhìn rất lâu'],
        ['trang', 'Giai đoạn hai. Sau khu trọ.'],
        ['tuan', 'Tối hôm đó chợ đêm đóng cửa – người của tao ra đường.', 'gập sổ'],
        { co: ['tuan_ve_phe', 'thang_cho_dem'], qm: 5 },
        { bao: 'TUẤN VỀ PHE · VIỆN BINH ĐỢT 4' },
      ],
      thua: [['tuan', 'Về ngủ đi chú em. Mai quay lại phụ dọn hàng.']],
    },
  },
};
