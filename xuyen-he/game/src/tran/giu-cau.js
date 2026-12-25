/* 3.6 Giữ cầu treo (trận đêm, THOAI): giữ đầu cầu tây qua 4 đợt, địch dồn qua cầu từ bờ đông (cổng ở mép phải).
   Đợt 2: có cờ vac_xin_ban_cao → 3 thanh niên Bản Cao vào đội. Đợt 4: có cờ thang_sam → Sấm vào đội; không thì đợt 4 đông hơn ~30%.
   Đội: Phong, Khải, Khoa, Hùng, Đại + Vy/Mai/A Páo nếu đã nhập đoàn (cờ). Quy mô ~45 (bảng 7.5). */
export default {
  ten: 'Giữ cầu treo',
  phu: 'Đêm ở Bản Mây · đầu cầu tây',
  moTa: 'Bọn Hắc Sa định <b>cắt cầu treo</b> trong đêm. Giữ <b>đầu cầu tây</b> qua 4 đợt đến sáng, Già Lù gõ mõ. Địch dồn qua cầu từ bờ đông – chặn chúng ngay đầu cầu. Đánh tên đứng trên cầu dạt vào <b>dây cáp</b> thì nó mất thăng bằng, ngã lâu.',
  san: { w: 34, d: 18, nen: 'co', troi: 'dem', tuong: 'da', moDong: true },
  vat: [['cau', 5, 0], ['vuc', 11.2, 5.2], ['vuc', 11.2, -5.2], ['da', 2, -6.4], ['da', 1.5, 6.6, 1], ['thong', -12, -6.5], ['thong', -14.5, 6], ['thong', -4, -7.4], ['thung_go', -9, 4.6]],
  doi: [['phong', -2, 0], ['khai', -3.4, 2.2], ['hung', -3, -2.2], ['dai', -1.4, -3.6], ['khoa', -9.6, .6]],
  doiCo: [['vy', 'vy_nhap_doan', -6, 3], ['mai', 'mai_nhap_doan', -6.4, -2.6], ['apao', 'apao_nhap_doan', -4.6, 4.2]],
  dem: 'khai',
  cong: [[16.5, 0], [16.5, -.9], [16.5, .9], [16.5, -1.4], [16.5, 1.4]],
  cau: { x0: 5.4, x1: 29, z: 0, r: 1.45 },   // mặt cầu: đánh địch dạt vào dây cáp → VÀO CÁP! (ngã 2,4 giây)
  dot: [
    { linh: 8, line: 'Đợt 1/4 · tay chân Hắc Sa', noi: ['dich', 'Cầu này đêm nay xuống suối!'] },
    { chon: [
      { co: 'vac_xin_ban_cao', linh: 6, kha: 3, line: 'Đợt 2/4 · thanh niên Bản Cao xuống giữ cầu', vao: [['tnbc', -12, -2], ['tnbc', -12, 0], ['tnbc', -12, 2]], noi: ['tnbc', 'Anh Seo bảo đoàn này lên cứu bọn trẻ. Cầu này bọn em giữ cùng.'] },
      { linh: 6, kha: 3, line: 'Đợt 2/4', noi: ['gialu', 'Còn đứng thì còn cầu!'] },
    ] },
    { linh: 6, kha: 3, line: 'Đợt 3/4', noi: ['mai', 'Nhắm mắt lại!'] },
    { chon: [
      { co: 'thang_sam', linh: 6, kha: 3, truong: 1, line: 'Đợt cuối · đoàn Sấm tới!', vao: [['sam', -14, 0]], noi: ['sam', 'Bọn tao ghét bị người lớn sai bảo! Đèo là của bọn tao, cầu cũng thế!'] },
      { linh: 8, kha: 4, truong: 1, line: 'Đợt cuối – đông hơn!', noi: ['khai', 'Đợt cuối rồi! Đếm đi!'] },
    ] },
  ],
  ket: { thang: 'SÁNG RỒI. CẦU CÒN.', thua: 'GỤC Ở ĐẦU CẦU…' },
  thoai: {
    ten: { dich: 'Tay chân Hắc Sa', gialu: 'Già Lù', seo: 'Anh Seo' },
    truoc: [['khoa', 'Tớ đứng ở đầu cầu bên này. Chỉ bên này thôi. Hoàn toàn bên này.', 'nhìn xuống khe'], ['hung', 'Để tao.']],
    sau: {
      thang: [
        ['gialu', 'Sáng rồi. Cầu còn.', 'gõ mõ ba tiếng dài'],
        { neu: { co: 'thang_sam' }, ds: [['sam', 'Bọn tao giữ đèo, chúng mày lo phần còn lại. Xe tải vàng mà xuống đèo, bọn tao biết đầu tiên.']] },
        { neu: { co: 'vac_xin_ban_cao' }, ds: [['seo', 'Ai bị thương ngồi xuống. Không ai ngã đâu, anh biết rồi.', 'đến với hộp cứu thương']] },
        { qm: 20, co: ['giu_cau'] },
        { bao: 'MỞ ĐỒI CHÈ + KHO CHÈ (bờ đông)' },
      ],
    },
  },
};
