/* Trận vựa cá (THOAI 4.5): đoàn 11 + Na vs ~30 tay chân Sáu Lò. Sàn ướt cả sân (T.uot): Hải mạnh ×1,5 ở mọi chỗ.
   Thùng cá ướp đá (thung_da) như bao xi măng: đẩy trùm vào thì đổ đè. Sáu Lò đứng xem, đợt cuối bước vào (ra).
   Thắng: Na xin lỗi, Cô Út kể Tùng bị đưa lên đồn. Cờ sau_lo_lo_mat, QM +15. */
export default {
  ten: 'Vựa cá',
  phu: 'Sáu Lò và tay chân',
  moTa: 'Sổ vựa cá ghi "Bà T. – dọn bến". Sáu Lò gọi hết tay chân ra. <b>Sàn ướt</b>: Hải mạnh gấp rưỡi khắp sân. Đẩy Sáu Lò vào <b>thùng cá ướp đá</b> cho đổ đè.',
  san: { w: 34, d: 20, nen: 'betong', troi: 'trua', tuong: 'ton' },
  uot: true,
  vat: [['thung_da', -9, -7.6], ['thung_da', -2, 7.8], ['thung_da', 6, -7.8], ['thung_da', 12, 6.8], ['phuy', -14, 7.6], ['thung_go', 15, -8], ['kiot', -15, -7]],
  doi: [['phong', -8, 0], ['khai', -9.4, 2.2], ['hung', -9.2, -2], ['dai', -7.4, -3.2], ['khoa', -12.4, .6], ['na', -6.8, 2.6]],
  doiCo: [['vy', 'vy_nhap_doan', -11, 3.6], ['mai', 'mai_nhap_doan', -11.6, -3], ['apao', 'apao_nhap_doan', -7.2, 4.4], ['minh', 'minh_nhap_doan', -13.2, -1.4], ['hai', 'hai_nhap_doan', -5.8, 1], ['long', 'long_nhap_doan', -6, -1.6]],
  dem: 'khai',
  npc: [['saulo', 12, 0, 270]],
  cong: [[16, -6], [16, -2], [16, 2], [16, 6], [8, -9.5], [8, 9.5], [0, -9.5], [0, 9.5]],
  dot: [
    { donvua: 12, line: 'Đợt 1/3', noi: ['hai', 'Sàn ướt. Chỗ của tôi.'] },
    { donvua: 12, line: 'Đợt 2/3', noi: ['na', 'Chỗ của tao nữa!'] },
    { ra: 'saulo', donvua: 6, line: 'Sáu Lò vào trận!', noi: ['saulo', 'Hai chục năm buôn cá, tụi bây biết gì!'] },
  ],
  ket: { thang: 'SÁU LÒ BỊ TRÓI BẰNG LƯỚI!', thua: 'GỤC TRONG VỰA CÁ…' },
  thoai: {
    ten: { cout: 'Cô Út' },
    truoc: [
      ['khoa', '"Bà T. – dọn bến." Mỗi tuần một lần, từ ba tháng trước. Đúng ngày thuyền đầu tiên bị đập.', 'đọc sổ'],
      { neu: { co: 'minh_nhap_doan' }, ds: [
        ['minh', 'Chữ "dọn" viết sai dấu. Thằng này ghi sổ bằng tay trái à?'],
        ['khoa', '…Cuối cùng cũng có người bắt lỗi chính tả cùng tớ.'],
      ] },
      ['saulo', 'Ủa, sổ đó… sổ đó ai ghi giùm tôi…', 'lùi dần'],
      ['na', 'Hai chục năm ông mua cá của ông Năm. Hai chục năm.'],
      ['saulo', 'Tụi bây đâu! Ra hết đây!', 'hét vào trong vựa'],
    ],
    sau: {
      thang: [
        ['na', '…Xin lỗi. Tao nghi nhầm cả bọn mày.', 'đứng trước ngư dân, rồi quay sang Phong'],
        ['na', 'Tùng – thằng tóc dựng hay chụp ảnh – bị đưa lên đồn hôm qua. Cô Út thấy tận mắt.'],
        ['cout', 'Thằng nhỏ mập mập, cười hiền. Tụi resort dẫn nó tới trụ sở xã, nói nó ăn trộm máy ảnh.'],
        ['phong', 'Nó không ăn trộm.'],
        ['cout', 'Cô biết. Thằng ăn trộm hông có cười kiểu đó.'],
        { co: ['sau_lo_lo_mat'], qm: 15 },
        { bao: 'TÙNG Ở TRỤ SỞ CÔNG AN XÃ' },
      ],
      thua: [['saulo', 'Tôi có biết gì đâu. Tụi nhỏ tự té đó.']],
    },
  },
};
