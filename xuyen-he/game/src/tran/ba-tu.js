/* Trùm vùng 3 – Bà Tư Cảng (THOAI 4.6), 1 trận 3 pha, đổi sân tại chỗ (T.pha), máu cả đoàn giữ nguyên.
   Pha 1 – sảnh resort: còn cận vệ (TIERS.batu.canVe) thì bà chỉ ăn 15% sát thương → hạ cận vệ trước; đá đổ giàn giáo đè địch.
   Pha 2 (≤ 60% máu) – bãi cát sau resort: bà tự đánh, quét chân vòng rộng (quet) – lùi ra sau.
   Pha 3 (≤ 25% máu) – mép hồ bơi cạn: bà lao đẩy người (huc) – né sang bên. Thắng: cờ thang_ba_tu (phòng máy chủ ở cảnh may-chu). */
const doi3 = [[-8, 0], [-9.4, 2.2], [-9.2, -2], [-7.4, -3.2], [-12.4, .6], [-11, 3.6], [-11.6, -3], [-7.2, 4.4], [-13.2, -1.4], [-5.8, 1.6], [-6, -1.6]];
export default {
  ten: 'Resort Đất Vàng',
  phu: 'Trùm vùng – Bà Tư Cảng',
  moTa: 'Ba pha liền, máu giữ nguyên. <b>Pha 1</b> sảnh: <b>cận vệ đỡ đòn</b> cho bà – hạ cận vệ trước, đá đổ <b>giàn giáo</b>. <b>Pha 2</b> bãi cát: bà <b>quét chân</b> – lùi ra sau. <b>Pha 3</b> mép hồ bơi cạn: bà <b>lao đẩy người</b> – né sang bên.',
  san: { w: 32, d: 18, nen: 'betong', troi: 'trua', tuong: 'ton' },
  vat: [['ghe_banh', 12.5, 0, -1.571], ['gian_giao', -4, -7.6], ['gian_giao', 4, -7.6], ['gian_giao', 0, 7.6, 3.1416], ['xi_mang', -13, 7], ['thung_go', 14, -7.4]],
  doi: [['phong', -8, 0], ['khai', -9.4, 2.2], ['hung', -9.2, -2], ['dai', -7.4, -3.2], ['khoa', -12.4, .6]],
  doiCo: [['vy', 'vy_nhap_doan', -11, 3.6], ['mai', 'mai_nhap_doan', -11.6, -3], ['apao', 'apao_nhap_doan', -7.2, 4.4], ['minh', 'minh_nhap_doan', -13.2, -1.4], ['hai', 'hai_nhap_doan', -5.8, 1.6], ['long', 'long_nhap_doan', -6, -1.6]],
  dem: 'khai',
  cong: [[12, 0], [12, -2.4], [12, 2.4], [15, -6], [15, 6], [8, -8.5], [8, 8.5]],
  dot: [
    { batu: 1, canve: 2, baove: 8, line: 'Pha 1/3 · Sảnh resort' },
  ],
  pha: [
    { hp: .6, ai: 'batu', line: 'PHA 2/3 · BÃI CÁT SAU RESORT',
      san: { w: 32, d: 18, nen: 'cat', troi: 'chieu', tuong: 'tre' }, vat: [['rom', -13, 6.6], ['thung_go', -12, -7], ['phuy', 6, 7.8]],
      doi: doi3, trum: [6, 0], cong: [[15, -6], [15, -2], [15, 2], [15, 6], [6, -8.5], [6, 8.5]], linh: { baove: 6 }, tt: { quet: true },
      thoai: [
        ['batu', 'Ba chục năm bà đứng bến này. Bà chưa thua đứa nào.', 'gập quạt, xắn tay áo'],
        { neu: { co: 'hai_nhap_doan' }, ds: [
          ['hai', 'Bà dời bến ông tôi.'],
          ['batu', 'Bà dời bến cho người ta có chỗ tắm biển!'],
          ['hai', 'Chỗ tắm biển của bà vừa cuốn ba đứa trẻ.'],
        ] },
      ] },
    { hp: .25, ai: 'batu', line: 'PHA 3/3 · MÉP HỒ BƠI CẠN',
      san: { w: 30, d: 18, nen: 'betong', troi: 'chieu', tuong: 'ton' }, vat: [['ho_boi', 0, 0], ['thung_go', -12, -7], ['phuy', 12, 7.4], ['xi_mang', 12, -7]],
      doi: doi3.map(([x, z]) => [x - 1, z]), trum: [6, -5], cong: [[14, -6], [14, 0], [14, 6], [0, -8.4], [0, 8.4]], linh: { baove: 6 }, tt: { quet: false, huc: true },
      thoai: [
        ['batu', 'Xuống hồ hết cho bà!'],
        ['dai', 'Hồ không có nước. Ngủ được.', 'nằm luôn'],
      ] },
  ],
  ket: { thang: 'HẠ BÀ TƯ CẢNG!', thua: 'GỤC Ở RESORT…' },
  thoai: {
    truoc: [
      { neu: { co: 'minh_nhap_doan' }, ds: [['minh', 'Ba giây nữa camera tắt. Ba… hai… một. Đi!']] },
      { neu: { co: 'long_nhap_doan' }, ds: [['long', 'Tao đi cổng chính.', 'đi luôn'], ['phong', '…Thôi, đi cổng chính.']] },
      ['batu', 'Mấy đứa nhỏ đi xe máy. Lên núi, xuống biển, giờ tới đây. Tụi bây hông biết mệt hả?', 'quạt xếp phe phẩy'],
      ['phong', 'Bà trả máy ảnh cho bạn cháu.'],
      ['batu', 'Máy ảnh đó là tài sản công ty. Có giấy tờ đàng hoàng.'],
      ['khoa', 'Giấy tờ của bà hay sai chính tả lắm.'],
      ['batu', 'Bắt lỗi chính tả mà đòi thắng kiện. Đánh!', 'cười khẩy'],
    ],
    sau: {
      thang: [
        ['batu', '…Ông Cả Hổ sẽ hông để yên đâu.', 'ngồi bệt bên mép hồ, quạt xếp gãy đôi'],
        ['phong', 'Bọn cháu cũng không để yên.'],
        { co: ['thang_ba_tu'] },
      ],
      thua: [['batu', 'Về phố mà đi học đi mấy đứa.']],
    },
  },
};
