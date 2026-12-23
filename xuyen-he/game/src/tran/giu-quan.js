/* Nhiệm vụ phụ "Giữ quán qua đêm" (THOAI 2.2): Ba Sẹo dẫn người tới đạp đổ chõng tre quán Bà Sáu. Ba đợt, Ba Sẹo dẫn đợt đầu.
   Thắng: nếu Quý mến làng ≥ 60 thì Bà Sáu ra xã làm chứng với anh Lành (QM +20, cờ ba_seo_bi_goi). */
export default {
  ten: 'Quán chè Bà Sáu – đêm',
  phu: 'Giữ quán qua đêm',
  moTa: 'Đêm, <b>Ba Sẹo</b> dẫn người tới quán chè <b>Bà Sáu</b> đạp đổ chõng tre vì bà "nói linh tinh về công ty". Giữ quán qua ba đợt – Ba Sẹo dẫn đầu, lì đòn như đội trưởng. Đại "Lưu Ban" lao vào đỡ đòn thay Phong.',
  san: { w: 28, d: 18, nen: 'dat', troi: 'dem', tuong: 'tre' },
  vat: [['chong', -10, -1.5], ['rom', -11.5, 5.5], ['cot_dien', -6, -7], ['phuy', 6, -6.5], ['thung_go', 4, 6.5]],
  doi: [['phong', -6, 0.5], ['khai', -7.2, 2.2], ['hung', -7, -1.4], ['dai', -5.4, -2.4], ['khoa', -9, 3]],
  dem: 'khai',
  npc: [['basau', -11.6, 1.2, 90]],
  cong: [[13, -4], [13, 0], [13, 4], [9, -8], [9, 8]],
  dot: [
    { baseo: 1, linh: 4, line: 'Đợt 1/3' },
    { linh: 5, kha: 2, line: 'Đợt 2/3' },
    { linh: 4, kha: 2, truong: 1, line: 'Đợt cuối' },
  ],
  ket: { thang: 'GIỮ ĐƯỢC QUÁN!', thua: 'QUÁN BỊ ĐẬP…' },
  thoai: {
    ten: { dich: 'Ba Sẹo', lanh: 'Anh Lành' },   // anh Lành nói ở trụ sở xã (giọng, không đứng trong trận)
    truoc: [
      ['dich', 'Bà già! Bảo bao lần rồi, đừng có nói linh tinh về công ty!', 'đạp đổ chõng tre'],
      ['basau', 'Tao bán chè chứ tao nói gì!'],
    ],
    sau: {
      thang: [
        { neu: { qm: 60 }, ds: [
          ['basau', 'Mấy đứa trẻ từ phố về, đánh nhau giữ quán cho bà, còn bà ngồi im thì bà xấu hổ với cả làng.'],
          ['basau', 'Đi. Bà đi làm chứng.'],
          ['lanh', 'Một người làm chứng, một can dầu. Đủ để gọi nó lên xã làm việc.', 'viết biên bản'],
          ['lanh', 'Chưa đủ để giữ người. Nhưng có người dám nói thì anh làm được. Thêm chứng cứ nữa là anh giữ được nó.'],
          { qm: 20, co: ['ba_seo_bi_goi'] },
        ] },
      ],
    },
  },
};
