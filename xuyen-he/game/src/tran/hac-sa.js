/* 3.7 Kho chè – trùm vùng Hắc Sa (THOAI). Đợt 1: canh kho (đi lén theo A Páo – cờ di_len – thì ít hơn). Đợt 2: Hắc Sa.
   Hắc Sa còn ≤ 50% máu → pha 2 (TIERS.hacsa.pha2): gọi thêm lính, quăng bao chè vào chỗ Phong đứng. Đẩy hắn vào chồng bao chè thì bao đổ đè.
   Quy mô 8 vs 20 + trùm (bảng 7.6). */
export default {
  ten: 'Kho chè Đất Vàng',
  phu: 'Trùm vùng: Hắc Sa',
  moTa: 'Kho chè gạch xám, cổng sơn vàng. Canh kho rồi <b>Hắc Sa</b> – kẻ biết mọi lối trên núi. Đẩy hắn vào <b>chồng bao chè</b> cho bao đổ đè; còn nửa máu hắn gọi thêm người, quăng bao chè – chạy khỏi vòng đỏ, dùng <b>Thác Đổ</b> (giữ K) phá thế.',
  san: { w: 32, d: 20, nen: 'betong', troi: 'dem', tuong: 'ton' },
  vat: [
    ['bao_che', -4, -7.6], ['bao_che', 4, -7.6], ['bao_che', 10, 7.4], ['bao_che', -8, 7.4],
    ['gia_che', 12, -7.8], ['gia_che', -12, -7.8], ['gia_che', 0, 7.8], ['thung_go', 6, 3], ['phuy', -13.5, 7.8],
  ],
  doi: [['phong', -10, 0], ['khai', -11.4, 2.2], ['hung', -11, -2.2], ['dai', -9.4, -3.6], ['khoa', -14, .4]],
  doiCo: [['vy', 'vy_nhap_doan', -12.6, 3.4], ['mai', 'mai_nhap_doan', -13, -2.8], ['apao', 'apao_nhap_doan', -8.6, 4]],
  dem: 'khai',
  cong: [[15.5, -3], [15.5, 3], [15.5, 0], [9, -9.4], [9, 9.4]],
  dot: [
    { chon: [
      { co: 'di_len', linh: 6, kha: 4, line: 'Đi lén vào sân sau · canh kho' },
      { linh: 10, kha: 6, truong: 1, line: 'Đánh thẳng cổng chính!' },
    ] },
    { hacsa: 1, line: 'Hắc Sa!', noi: ['hacsa', 'Núi này của tao! Chạy đi đâu?'] },
  ],
  pha2Noi: ['A Páo', 'Như đuổi dê!'],
  ket: { thang: 'HẠ HẮC SA!', thua: 'GỤC TRONG KHO CHÈ…' },
  thoai: {
    ten: { dich: 'Canh kho', hacsa: 'Hắc Sa' },
    truoc: [
      ['phong', '…Áo câu lạc bộ ảnh. Nó mặc suốt năm lớp mười hai.', 'cầm chiếc áo xanh treo trên đinh'],
      ['khai', 'Giường còn ấm. Nó vừa ở đây.'],
      ['khoa', 'Phiếu xuất hàng. "Xe 2 – 1 người – chuyển Bãi Gió". Ngày hôm nay.', 'nhặt tờ giấy trên bàn'],
      ['dai', 'Xe đi kìa!', 'ngoài sân, tiếng xe tải nổ máy'],
      ['hacsa', 'Trên núi này không ai đi đâu mà tao không biết. Kể cả bọn mày.', 'bước ra từ sau giá chè'],
      ['hacsa', 'Lý Bạ là thằng ngu. Nhưng thằng ngu thì làm được việc. Còn bọn mày thì làm hỏng việc.'],
      ['phong', 'Người trên xe là bạn tao.'],
      ['hacsa', 'Trên xe là hàng. Hàng thì đi theo phiếu.'],
      ['phong', '…Tránh ra.'],
      { co: ['ao_clb_anh', 'phieu_xuat_hang'] },
    ],
    sau: {
      thang: [
        ['hacsa', 'Đuổi đi. Xe đi được mười phút rồi. Đèo này xe tải chạy nhanh hơn xe máy.', 'nằm giữa đống bao chè'],
        ['khoa', 'Sổ đỏ. Mười một cuốn. Có cuốn của Bà Mế, tên ông A Páo.', 'lục két sắt'],
        ['khoa', 'Còn đây: xấp giấy uỷ quyền, chữ ký giả. Nét chữ ký của mười người mà giống hệt nhau. Ai ký hộ cũng lười đổi nét.'],
        { co: ['ha_hac_sa', 'so_do_ba_me', 'giay_uy_quyen_gia'] },
        { bao: 'SỔ ĐỎ CỦA BÀ MẾ · GIẤY UỶ QUYỀN GIẢ (BẰNG CHỨNG 2/4)' },
        ['phong', 'Lên xe.'],
      ],
    },
  },
};
