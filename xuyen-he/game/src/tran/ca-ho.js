/* 5.6 Sân thượng – Ông Cả Hổ (THOAI.md), trận cuối 3 pha. Thùng phuy lửa (7, 0) cạnh két sắt (8.6, 1.4).
   Thanh Két (T.lua): Cả Hổ đứng gần thùng lửa thì két cháy dần; cứ ~9 giây hắn lùi về thùng lửa – kéo hắn ra xa.
   Pha 1 một mình, đánh chậm mà nặng · Pha 2 (≤ 60%) 4 cận vệ (còn cận vệ thì hắn chỉ ăn 15% đòn) · Pha 3 (≤ 25%) mưa: sàn trơn, lửa tắt (két dừng), Khải lên. */
export default {
  ten: 'Sân thượng – Ông Cả Hổ',
  phu: 'Trận cuối',
  moTa: 'Cả Hổ đánh <b>chậm mà nặng</b>. Hắn lùi về thùng lửa thì <b>két cháy</b> – kéo hắn ra xa. Pha 2: hạ cận vệ trước. Pha 3: mưa, sàn trơn, Khải lên – Song Sơn.',
  san: { w: 26, d: 18, nen: 'betong', troi: 'dem', tuong: 'ton' },
  dem: 'long',
  vat: [['phuy_do', 7, 0], ['thung_go', 8.6, 1.4], ['gian_giao', -2, -7.6], ['xi_mang', -9.4, 6.2], ['phuy', 10.6, -6.4]],
  doi: [['phong', -7, 0], ['long', -7.6, 1.8]],
  cong: [[9, -5], [9, 5], [-10, -7], [-10, 7]],
  lua: { ai: 'caho', x: 7, z: 0, r: 3, toc: 2.2, lui: 11, noi: ['long', 'Phong! Hắn sát thùng lửa!'] },
  dot: [{ caho: 1, line: 'Sân thượng · Ông Cả Hổ' }],
  ket: { thang: 'MỘT LŨ TRẺ RANH', thua: 'GỤC TRÊN SÂN THƯỢNG…' },
  pha: [
    { hp: .6, ai: 'caho', line: 'PHA 2 · CẬN VỆ', doi: [[-6, 0], [-6.6, 1.8]], trum: [6, 0], linh: { canve: 4 },
      thoai: [['caho', 'Tao gọi một câu là có người. Mày có bao nhiêu người?', 'bấm đồng hồ'], ['phong', 'Ở dưới kia, bốn vùng.']] },
    { hp: .25, ai: 'caho', line: 'PHA 3 · MƯA', uot: true, ketDung: true, doi: [[-5, 0], [3, 4], [-5.6, 1.8]], trum: [4, -1], vao: [['khai', -6, -1.6]], tt: { wind: .42, block: 0, canVe: null },
      thoai: [
        ['caho', 'Không… Thì ném xuống. Không có gì hết!', 'giật phăng áo vest, ôm chồng giấy ra mép sân thượng'],
        ['khai', 'Về đúng lúc.', 'lao ra từ cửa cầu thang, ướt sũng'],
        ['phong', 'Dưới kia xong chưa?'],
        ['khai', 'Thằng Đại nằm chắn cầu thang, không đứa nào qua được. Nó ngủ luôn ở đấy rồi. Bảng đếm đang sát nút. Trùm này tính hai điểm đấy.'],
        ['long', 'Hai đứa mày đánh đi. Tao giữ giấy.', 'lùi lại, đứng chặn trước két'],
        ['caho', 'Mày tưởng mấy tờ giấy làm gì được tao?'],
        ['khai', 'Tờ giấy thì không. Bọn tao thì có.'],
      ] },
  ],
  moc: [{ ai: 'caho', hp: .45, noi: [['caho', 'Bảo vệ bên V… ở Bãi Gió. Thằng bố mày.'], ['long', 'Ông già tôi làm gì cũng to.']] },
    { ai: 'caho', hp: .06, noi: [['khai', 'Cùng nhé?'], ['phong', 'Cùng.']] }],
  thoai: {
    ten: { caho: 'Ông Cả Hổ' },
    truoc: [
      ['caho', 'Ba vùng mất vì một lũ trẻ ranh. Giờ chúng mò tới tận đây.', 'đứng quay lưng, thả từng tờ vào lửa'],
      ['caho', 'Mày là thằng Phong. Thằng béo ở Bãi Gió là bạn mày. Một lũ trẻ ranh. Mày biết tao quen ai không?', 'quay lại, cười nhạt'],
      ['phong', 'Không. Nhưng bạn tao thì tao biết.'],
      ['caho', 'Bạn. Tao làm ăn ba mươi năm. Không có bạn. Chỉ có người nghe tao và người chưa nghe tao.'],
      ['long', 'Ông già tôi chưa bao giờ nghe ông.'],
      ['caho', '…Con thằng V. Thằng bố từ chối tao, thằng con tới đánh tao. Nhà mày rảnh thật.', 'nheo mắt'],
      ['caho', 'Tao học võ trước khi bố mày biết đi.'],
      ['long', 'Ông nói nhiều quá.'],
    ],
    sau: {
      thang: [
        ['caho', '…Một lũ trẻ ranh.', 'nằm ngửa trước két, nhìn mưa'],
        ['long', 'Ừ. Một lũ.'],
        ['khai', 'Cộng một cho tao. Cộng một cho mày. Thế là…', 'ngồi phịch xuống sàn ướt'],
        ['phong', 'Thôi. Đếm sau.'],
        ['khai', 'Đếm sau. Lần đầu tao không muốn đếm.', 'nằm ngửa ra, cười'],
        { qm: 25, co: ['ha_ca_ho'] },
        { bao: 'BẰNG CHỨNG 4/4 · QUÝ MẾN PHỐ +25' },
      ],
    },
  },
};
