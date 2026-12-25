/* 5.6 Tầng 3 – Bò Tót (THOAI.md). Phong + Long tay đôi với Bò Tót giữa sàn bê tông trơ cột.
   Bò Tót lao thân thẳng: né sang bên để hắn đâm vào cột bê tông (TIERS.botot.cot) → choáng 3 giây. Bao xi măng đổ được. */
export default {
  ten: 'Tầng 3 – Bò Tót',
  phu: 'Toà nhà đang xây',
  moTa: 'Bò Tót <b>húc thẳng</b> – né sang bên để hắn đâm vào cột (choáng 3 giây). Bao xi măng đổ được. Song Long phá giáp.',
  san: { w: 24, d: 16, nen: 'betong', troi: 'dem', tuong: 'ton' },
  dem: 'long',
  vat: [
    ['cot_be_tong', -4, -3.4], ['cot_be_tong', 4, -3.4], ['cot_be_tong', -4, 3.4], ['cot_be_tong', 4, 3.4], ['cot_be_tong', 0, 0],
    ['xi_mang', -9.6, -6], ['xi_mang', 9.4, 6], ['xi_mang', 9.6, -5.6], ['gian_giao', 0, -7.4],
  ],
  doi: [['phong', -8, 0], ['long', -8.6, 1.8]],
  cong: [[9, 0]],
  dot: [{ botot: 1, line: 'Tầng 3 · Bò Tót' }],
  moc: [{ ai: 'botot', hp: .5, noi: [['botot', 'Anh Cả nuôi tao mười năm! Tao giữ tầng này!'], ['phong', 'Mười năm. Mày giữ được cái gì?']] }],
  ket: { thang: 'QUA TẦNG 3', thua: 'GỤC Ở TẦNG 3…' },
  thoai: {
    ten: { botot: 'Bò Tót' },
    truoc: [
      ['botot', 'Qua được tao đã!'],
      ['long', 'Tao qua mày ở hẻm khu trọ rồi. Mày kẹt vai.'],
      ['botot', 'Lần này không có khe!', 'gầm'],
    ],
    sau: {
      thang: [
        ['botot', '…Tầng này… tao giữ…', 'đâm vào cột, ngồi phịch xuống'],
        ['long', 'Ngồi đấy mà giữ.'],
        { co: ['ha_bo_tot'] },
      ],
    },
  },
};
