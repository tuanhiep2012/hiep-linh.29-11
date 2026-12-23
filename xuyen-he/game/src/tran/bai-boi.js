/* Trận bãi bồi (THOAI 2.4 Tèo "Đò Ngang" và trai làng bên): đoàn 5 người vs 25. Mở đầu ngay trên sân: Tèo ép anh Lợi ký giấy.
   Tèo đứng xem 2 đợt đầu, đợt cuối bước vào đánh (dot.ra = 'teo'): lì đòn, có đòn quét Đò Ngang 180° – lùi ra sau mà tránh. */
export default {
  ten: 'Bãi bồi',
  phu: 'Tèo "Đò Ngang" và trai làng bên',
  moTa: 'Trai làng bên do <b>Tèo</b> cầm đầu vây nhà anh Lợi ép ký giấy bán đất. Đoàn 5 người đánh 25. Tèo vào trận ở đợt cuối – cú <b>Đò Ngang</b> quét ngang 180°: <b>lùi ra sau</b>, đừng né ngang.',
  san: { w: 34, d: 24, nen: 'cat', troi: 'chieu', tuong: 'tre' },
  vat: [['kiot', -15, -6], ['rom', -12, -9], ['leu', 12, -8.5], ['xi_mang', 7, 8.5], ['phuy', -3, 9.5], ['thung_go', 3, -9.5], ['bang', 14, 4, 1.571]],
  doi: [['phong', -6, 0.5], ['khai', -7.4, 2.4], ['hung', -7.2, -1.6], ['dai', -5.4, -2.8], ['khoa', -9.6, 1]],
  dem: 'khai',
  npc: [['loi', -12.8, -4.6, 90], ['teo', 9.5, 0.5, 270]],
  cong: [[16, -6], [16, -2], [16, 2], [16, 6], [11, -10.5], [11, 10.5]],
  dot: [
    { trai: 10, line: 'Đợt 1/3' },
    { trai: 10, line: 'Đợt 2/3' },
    { trai: 4, ra: 'teo', line: 'Tèo vào trận!' },
  ],
  ket: { thang: 'GIỮ ĐƯỢC BÃI BỒI!', thua: 'GỤC Ở BÃI BỒI…' },
  thoai: {
    truoc: [
      ['teo', 'Ký đi chú. Ký là xong. Công ty trả giá cao.'],
      ['loi', 'Giá cao bằng một phần ba giá chợ mà cao à!'],
      ['phong', 'Thôi đi. Chú ấy đã bảo không ký.'],
      ['teo', 'Người ngoài làng thì biến. Việc này có công ty trả công.', 'quay lại'],
      ['phong', 'Trả công để đi bắt nạt bà con chính làng bên cạnh à?'],
      ['teo', 'Nói nhiều. Xuống bãi bồi!', 'hét'],
      ['dai', 'Bãi bồi xa không? Tao lười đi bộ.', 'ngáp'],
    ],
    sau: {
      thang: [
        ['teo', '…Công ty hứa trả lương. Ba tháng chưa thấy đồng nào. Tao cũng biết là bị lừa.', 'lau máu mũi'],
        ['phong', 'Biết thế thì ở lại giữ làng giùm tao. Bọn nó sẽ còn quay lại đấy.'],
        ['teo', '…'],
        { chon: [
          { noi: 'Làng bên cạnh cũng là làng mày.', qm: 5, sau: [['teo', '…Ừ. Tao sai.', 'nhìn anh Lợi']] },
          { noi: 'Đánh hay đấy. Dạy tao cú quét.', co: ['hoc_do_ngang'], sau: [['teo', 'Dạy thì dạy. Nhưng mày phải đỡ được nó ba lần đã.']] },
        ] },
        ['teo', 'Được. Từ giờ bãi bồi là của bọn tao. Đứa nào áo đen bén mảng tới thì xuống sông.'],
        { bao: 'TÈO Ở LẠI GIỮ LÀNG' },
      ],
    },
  },
};
