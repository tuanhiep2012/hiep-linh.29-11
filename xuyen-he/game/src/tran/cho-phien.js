/* Trận chợ phiên Bản Mây (KICH_BAN 3.4, THOAI "Trận chợ phiên"): Lý Bạ bị lật mặt, hô bọn bảo kê.
   Đoàn 4 người (Phong, Khải, Mai, Vy) đánh ~25 lính trong 3 đợt; người đi chợ chạy ngang sân –
   đánh trúng dân bị nhắc, Vy tự kéo dân kẹt ra ngoài. Sạp hàng làm vật cản.
   Toạ độ mét: x trái(−)/phải(+), z xa camera(−)/gần(+). */
export default {
  ten: 'Chợ phiên Bản Mây',
  moTa: 'Phong, Khải, Mai, Vy (và Sơn "Núi" giữ dãy sạp) giữ chợ phiên Bản Mây trước <b>25 lính Đất Vàng</b> (3 đợt). Người đi chợ chạy ngang sân – đừng đánh trúng họ. Ném địch vào sạp thì sạp đổ đè. Bấm O đổi lệnh cho đồng đội, ai gục thì lại gần giữ E kéo dậy (Vy cũng tự kéo).',
  san: { w: 36, d: 26, nen: 'dat', troi: 'trua', tuong: 'ton' },
  vat: [
    ['sap', -9, -7], ['sap', -4.5, -7], ['sap', 1, -7], ['sap', 6, -7],
    ['sap', -9, 7], ['sap', -4.5, 7], ['sap', 6.5, 7], ['sap', 10.5, 7],
    ['sap', 12, -1, 1.571],
    ['kiot', -16, -8], ['kiot', -16, 8],
    ['thung_go', -6.5, -4.6], ['thung_go', 4.5, 4.8], ['phuy', 9, -9.5], ['phuy_do', 9.8, -9],
    ['bang', 0, -10.5, 0],
  ],
  doi: [['phong', -8, 0], ['khai', -9, 2.2], ['mai', -11, -1.8], ['vy', -10.4, 1], ['son', 1, 5]],   // Sơn "Núi": khách, giữ khu sạp dưới
  dem: 'khai',
  // người đi chợ: cứ "moi" giây ra 1 người, tối đa "cung" người cùng lúc, cả trận "tong" người; đi theo 1 trong các đường
  cho: {
    moi: 3.5, cung: 4, tong: 12,
    duong: [
      [[-2, -12], [-1, -3], [-2, 3], [-1, 12.6]],
      [[4, 12.6], [3.5, 3], [4, -3], [3, -12.6]],
      [[-17.5, -3], [-6, -3.5], [8, -3.5], [17.5, -4.5]],
      [[17.5, 3], [6, 3.6], [-6, 3.4], [-17.5, 4]],
    ],
  },
  cong: [[17, -2], [17, 2], [17, 5.5], [14, -12], [-1.5, -12.3], [14, 12]],
  dot: [
    { linh: 8, line: 'Đợt 1/3 · bảo kê chợ' },
    { linh: 6, kha: 3, line: 'Đợt 2/3' },
    { linh: 5, kha: 2, truong: 1, line: 'Đợt cuối · Lý Bạ gọi thêm người' },
  ],
  ket: { thang: 'GIỮ ĐƯỢC CHỢ!', thua: 'GỤC GIỮA CHỢ…' },
  thoai: {
    ten: { dich: 'Bảo kê chợ', ban: 'Chị Ban', lyba: 'Lý Bạ' },
    truoc: [
      ['khai', 'Đếm đi, hôm nay tao hạ nhiều hơn.'],
      ['mai', 'Cười lên nào – à thôi, đánh đi.'],
      ['vy', 'Ai gục thì gọi tớ! Bà con lùi ra sau tớ!'],
      ['son', 'Đứa nào lại gần sạp, tao quật!'],
    ],
    sau: {
      thang: [
        ['ban', 'Tám phút. Sạp đổ ba cái. Thôi, chấp nhận được.', 'nhìn quanh'],
        ['ban', 'Áo này của ai? Trả người ta đi.', 'còng tay Lý Bạ'],
        ['lyba', 'Các người không biết tôi làm cho ai đâu! Anh Hắc Sa mà biết…'],
        ['ban', 'Biết thì bảo anh ấy xuống xã mà nói chuyện với chị.'],
        { qm: 15, co: ['ly_ba_bi_bat'] },
        ['son', 'Tao ở lại chợ. Bốc vác cho bà con thì không lấy công. Bọn Đất Vàng thì tao không bốc nữa.', 'vác bao chè lên vai'],
        ['son', 'Mà này đại ca. Thằng Khánh lớp trưởng giờ học luật rồi đấy. Thằng Cường Bầy Đàn mở quán trà sữa. Có việc gì to thì gọi, cả trường cũ vẫn nghe mày.'],
        ['phong', 'Ừ. Nhớ rồi.'],
        ['ban', 'Ai bị xước thì sang trạm y tế đầu bản. Có pin mặt trời V lắp, đêm vẫn sáng đèn, tủ thuốc vẫn lạnh.'],
        ['vy', 'Để tớ đưa bà con sang. Trạm y tế với điểm trường là hai chỗ tớ chạy qua lại nhiều nhất.'],
      ],
    },
  },
};
