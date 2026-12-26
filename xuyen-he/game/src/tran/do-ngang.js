/* Học chiêu Đò Ngang với Tèo (THOAI 2.4, chỉ mở khi có cờ hoc_do_ngang): tay đôi, Tèo quét 3 lần, Phong giữ L đỡ đủ 3 lần là học được.
   Bước hướng dẫn có xong: true → đỡ đủ là thắng luôn. Học xong (cờ chieu_do_ngang): đá nặng khi có ≥ 2 địch quanh mình → quét Đò Ngang. */
export default {
  ten: 'Bãi bồi – học chiêu',
  phu: 'Đò Ngang',
  moTa: 'Tèo đứng quét <b>Đò Ngang</b> ba lần. Giữ <b>L</b> (nút Đỡ) quay mặt về phía Tèo để đỡ đủ 3 cú. Học xong: <b>đá nặng</b> (giữ K rồi thả) khi có từ 2 địch quanh mình sẽ thành cú quét ngang 180°.',
  san: { w: 26, d: 18, nen: 'cat', troi: 'chieu', tuong: 'tre' },
  vat: [['leu', 9, -6.5], ['rom', -9, -6], ['phuy', 8, 6.5]],
  doi: [['phong', -2.5, 0]],
  doiThu: [['teo', 2.5, 0]],
  giaoHuu: true,
  xem: [[-6, -6.6], [-2, -6.8], [3, -6.6], [-4, 6.8], [2, 7]],
  huongDan: [
    { k: 'do', can: 3, khai: 'quet', xong: true, chu: 'ĐỠ ĐÒ NGANG: giữ L (nút Đỡ) quay mặt về phía Tèo khi cậu ấy hô "Đò Ngang!". Đỡ đủ 3 cú.', noi: 'Đứng vững. Tao quét ba lần, mày đỡ được ba lần thì tao dạy.' },
  ],
  dot: [],
  ket: { thang: 'HỌC ĐƯỢC ĐÒ NGANG!', thua: 'CHƯA ĐỠ ĐƯỢC…' },
  thoai: {
    ten: { xem1: 'Trai làng bên', xem2: 'Trai làng bên' },
    sau: {
      thang: [
        ['teo', 'Được. Cú quét không phải ở tay, ở hông. Xoay hông như đẩy mái chèo đò ngang.'],
        { co: ['chieu_do_ngang', 'hoc_do_ngang'] },
        { bao: 'HỌC ĐƯỢC ĐÒ NGANG – đá nặng giữa đám đông' },
      ],
    },
  },
};
