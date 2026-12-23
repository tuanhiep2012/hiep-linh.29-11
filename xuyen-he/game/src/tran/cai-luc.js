/* Trận trùm Chặng 1: Cai Lực ở lều công ty ngoài bãi bồi (THOAI 2.6). Đợt 1: Ba Sẹo + 10 tên chặn ngoài lều. Đợt 2: Cai Lực.
   Cai Lực còn ≤ 50% máu → pha 2 (TIERS.cailuc.pha2): gọi thêm 4 tên, cứ 5 giây quăng bao xi măng vào chỗ Phong đứng (vòng đỏ báo trước – chạy ra). */
export default {
  ten: 'Lều công ty – bãi bồi',
  phu: 'Trùm vùng: Cai Lực',
  moTa: 'Ba lều bạt xanh của công ty. <b>Ba Sẹo</b> và mười tên chặn ngoài, rồi <b>Cai Lực</b> – cai công trường hai mươi năm, đấm nặng. Còn nửa máu hắn gọi thêm người và <b>quăng bao xi măng</b>: thấy vòng đỏ dưới chân thì chạy ra. Mẹo: <b>đá nặng</b> đẩy hắn vào <b>chồng bao xi măng</b> – bao đổ đè, hắn nằm 3 giây.',
  san: { w: 34, d: 24, nen: 'cat', troi: 'chieu', tuong: 'tre' },
  vat: [
    ['leu', 11, -7], ['leu', 13, 0, 1.571], ['leu', 11, 7], ['xi_mang', 5, -9.5], ['xi_mang', 5, 9.5], ['xi_mang', -4, -9.6],
    ['thung_go', 8.5, -3.5], ['phuy', -10, 9.5], ['phuy_do', -9.1, 9.8], ['cot_dien', -6, -10],
  ],
  doi: [['phong', -9, 0.5], ['khai', -10.4, 2.4], ['hung', -10.2, -1.6], ['dai', -8.4, -2.8], ['khoa', -12.6, 1]],
  dem: 'khai',
  cong: [[15.5, -4], [15.5, 4], [9, -3], [9, 3], [15, -10], [15, 10]],
  dot: [
    { baseo: 1, linh: 6, kha: 4, line: 'Ba Sẹo chặn cửa lều!' },
    { cailuc: 1, line: 'Cai Lực!' },
  ],
  pha2Noi: ['Hùng', 'Để tao kéo đổ cái giàn kia!'],
  ket: { thang: 'HẠ CAI LỰC!', thua: 'GỤC TRƯỚC LỀU…' },
  thoai: {
    ten: { dich: 'Ba Sẹo', cailuc: 'Cai Lực' },
    truoc: [
      ['dich', 'Lại là bọn mày!'],
      { neu: { co: 'ba_seo_bi_goi' }, ds: [['dich', 'Bọn mày làm tao phải lên xã ngồi cả buổi! Hôm nay tao trả!']] },
      ['khai', 'Đếm đi.'],
    ],
    sau: {
      thang: [
        ['cailuc', 'Bỏ tao ra, thằng trâu!', 'bị Hùng ghì xuống đất'],
        ['hung', 'Trâu thì mày dắt rồi. Giờ đến lượt người.'],
        ['khoa', 'Sổ chấm công. Có tên Tùng. Ngày đến, ngày làm… dòng cuối: "chuyển lên Bản Mây – kho chè".', 'lục bàn giấy'],
        ['khoa', 'Còn đây. Hợp đồng thời vụ của Tùng. Có kẹp một tờ "giấy uỷ quyền". Trống. Chưa ký.'],
        ['khoa', 'Hiểu rồi. Nó không ký cái này. Thế nên "đừng ký gì hết".', 'giơ tờ giấy trống'],
        ['khai', 'Ký thì sao?'],
        ['khoa', 'Ký là uỷ quyền cho công ty đứng tên đất của mình. Người làm thời vụ thì không có đất… nhưng bố mẹ họ có. Đọc kỹ thì thấy dòng "và tài sản của gia đình". Chữ to bằng con kiến.'],
        ['phong', '…Thằng Tùng đọc hết từng chữ.'],
        ['khoa', 'Nó là đứa duy nhất lớp mình đọc điều khoản sử dụng trước khi bấm đồng ý.'],
        ['cailuc', 'Bọn mày tưởng thắng tao là xong à? Ông Cả Hổ có người ở khắp nơi.', 'cười khẩy'],
        ['cailuc', 'Bọn mày đuổi tới đâu, thằng nhóc kia bị chuyển đi tới đó.'],
        ['khai', 'Thế thì bọn tao đi khắp nơi mà đánh.'],
        ['phong', 'Ông Cả Hổ là ai?'],
        ['cailuc', 'Hỏi nữa là tao… á! Người mà chúng mày không đụng nổi!', 'Hùng ấn xuống'],
        { qm: 10, co: ['ha_cai_luc', 'manh_moi_ban_may'] },
        { bao: 'MANH MỐI: TÙNG BỊ CHUYỂN LÊN BẢN MÂY – KHO CHÈ' },
      ],
    },
  },
};
