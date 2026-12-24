/* Tay đôi với Na "Sóng Dữ" trên bãi cát (THOAI 4.3). Bãi cát khô (x < 6) làm Phong chậm còn 55% – Na quen cát, không bị.
   Cát ướt sát mép nước (x ≥ 6, phía đông) chặt hơn: Phong lấy lại tốc độ. Thắng: cờ thang_na (Na chỉ đường, mở việc vá thuyền ông Năm). */
export default {
  ten: 'Bãi cát bến cá',
  phu: 'Tay đôi – Na "Sóng Dữ"',
  moTa: 'Na thách đấu trên bãi cát. <b>Cát khô lún chân</b>: Phong chậm hẳn, Na thì không. Kéo trận ra <b>chỗ cát ướt sát mép nước</b> (phía đông, màu sẫm) để lấy lại tốc độ.',
  san: { w: 26, d: 16, nen: 'cat', troi: 'chieu', tuong: 'tre', moDong: true },
  cat: { cham: .55, uot: 6 },
  vat: [['thung_go', -10, -6], ['rom', -11, 5.6], ['phuy', -7, 6.4]],
  doi: [['phong', -4, 0]],
  doiThu: [['na', 2, 0, 'that']],
  giaoHuu: true,
  xem: [[-8, -6.4], [-4, -6.6], [0, -6.4], [3, -6.6], [-6, 6.6], [-2, 6.8]],
  dot: [],
  ket: { thang: 'NA CHỊU NÓI!', thua: 'NGÃ TRÊN CÁT…' },
  thoai: {
    ten: { xem1: 'Thanh niên bến cá', xem2: 'Thanh niên bến cá' },
    truoc: [
      ['na', 'Đứng trên cát mà như đứng trên ruộng hả?'],
      ['phong', 'Tao vừa đi qua ruộng, núi, giờ là cát. Cứ đánh đi.'],
    ],
    sau: {
      thang: [
        ['na', 'Được. Mày đánh như người không có chỗ về. Ngồi đi.', 'ngồi bệt, cười khẩy'],
        ['na', 'Tuần trước có xe tải vàng chở thằng nào đó vô resort ban đêm. Tao hông thấy mặt. Mà muốn biết thêm thì giúp ông Năm trước. Ông Năm mất thuyền là cả bến mất một nửa.'],
        { co: ['thang_na'] },
      ],
      thua: [['na', 'Thấy chưa. Cát ở đây hông chiều người lạ. Tập rồi quay lại.']],
    },
  },
};
