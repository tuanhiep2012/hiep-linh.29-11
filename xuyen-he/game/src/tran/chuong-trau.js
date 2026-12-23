/* Trận chuồng tạm sau bãi bồi (THOAI 2.3 Hùng): sáu tên canh trâu nhà Hùng. Hùng đánh cùng (tài: tóm, kéo lê quật đi).
   Khoa lần đầu vào trận: đứng sau, hiện dấu ! khi có địch đánh lén Phong. Thắng → Hùng dắt trâu ra, lựa chọn, Hùng nhập đoàn. */
export default {
  ten: 'Chuồng tạm sau bãi bồi',
  phu: 'Trâu nhà Hùng',
  moTa: 'Bọn công ty dắt trâu nhà <b>Hùng</b> nhốt vào chuồng tạm sau bãi bồi, sáu tên canh. Đánh cùng Hùng – thằng to như hộ pháp, tóm được là kéo lê quật đi. <b>Khoa</b> đứng sau, thấy địch đánh lén là hiện dấu <b>!</b>.',
  san: { w: 30, d: 20, nen: 'cat', troi: 'chieu', tuong: 'tre' },
  vat: [
    ['chuong', 10.5, -4.5], ['trau', 10.5, -4.5, 1.571], ['rom', -9, -6], ['rom', 6, 6.5], ['phuy', 3, -7.5], ['phuy_do', 3.9, -7.2], ['thung_go', -4, 7],
  ],
  doi: [['phong', -9, 1], ['khai', -10.5, 2.6], ['hung', -10.2, -0.8], ['khoa', -12.5, 1]],
  dem: 'khai',
  cong: [[9, 0.5], [12.5, 1.5], [7, -1.5], [13, -0.5], [8, 3], [11, 3.5]],
  dot: [{ linh: 4, kha: 2, line: 'Sáu thằng canh trâu!' }],
  ket: { thang: 'TRÂU VỀ NHÀ!', thua: 'GỤC Ở BÃI BỒI…' },
  thoai: {
    sau: {
      thang: [
        ['hung', 'Về nhà thôi mày. Gầy rộc đi rồi.', 'dắt trâu ra, vỗ cổ trâu'],
        ['hung', 'Bọn mày đi tìm bạn à? Đi đâu?'],
        ['phong', 'Bọn tao đi theo dấu nó. Đến đâu thì chưa biết.'],
        ['hung', 'Tao chưa ra khỏi làng bao giờ. Cho tao đi theo!'],
        { chon: [
          { noi: 'Mày đi thì ai trông trâu?', tt: { Hùng: 1 }, sau: [['hung', 'Bố tao ở nhà. Mà có trâu rồi, bố tao không cần tao kéo cày nữa.', 'cười']] },
          { noi: 'Đi cùng thì mày phải nghe tao.', sau: [['hung', 'Nghe ông. Trừ chuyện sửa xe, chuyện đấy ông nghe tao.']] },
        ] },
        { qm: 10, co: ['hung_nhap_doan'] },
        { bao: 'HÙNG "TRÂU CÀY" NHẬP ĐOÀN' },
      ],
    },
  },
};
