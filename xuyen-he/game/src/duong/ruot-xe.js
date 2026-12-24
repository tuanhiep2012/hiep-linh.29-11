/* 🚚 Rượt xe tải đổ đèo (THOAI 3.7): từ kho chè đổ đèo xuống ngã ba đường mỏ. Máy lái xe ở chế độ rượt (dua.ruot).
   Xe tải chở Tùng chạy trước + 5 xe hộ tống; giữ khoảng cách dưới ruot.xa m. Tới quãng ruot.lo mà đang bám sát → bạt phất lên, thấy Tùng (cờ thay_tung).
   Kết cục cố định: xe tải rẽ vào đường mỏ, mất dấu ở ngã ba (đến muộn một bước). Đổ đèo: dài, nhiều cua. */
export default {
  ten: 'Rượt xe tải đổ đèo',
  dich: 'NGÃ BA ĐƯỜNG MỎ',
  canh: 'nui',
  dai: 900,
  tim: [[0, 0], [0, -60], [30, -120], [42, -190], [6, -250], [-36, -310], [-30, -390], [10, -450], [44, -520], [36, -600], [-10, -660], [-30, -740], [-6, -820], [4, -900]],
  doan: [['phong', 'wave']],
  xang: 100, hao: .01,
  phu: { hoto: { n: 'Xe hộ tống', look: { h: 1, w: 1.05, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2a2a2e', topT: 'jacket', jk: '#3a4a2a', pants: '#2a2a2e', shoes: '#141218', acc: [], layer: ['gloves:#141218'] } } },
  moc: [],
  dua: {
    cua: 22, vmax: 15, tran: 14.2,
    ruot: { dau: 70, xa: 50, cham: 1.6, lo: .55, co: ['thay_tung'], banner: 'MẤT DẤU Ở NGÃ BA',
      thay: `
> **Phong:** TÙNG!
> **Khải:** Là nó! Là thằng béo!` },
    doi: [[null, 'xetai', 0], ['hoto', 'moto', 0], ['hoto', 'moto', 0], ['hoto', 'moto', 0], ['hoto', 'moto', 0], ['hoto', 'moto', 0]],
    mo: `
> **Phong:** Lên xe.
> **Gợi ý:** Rượt xe tải! Bám theo trên đường đèo, giữ khoảng cách dưới 50 m. Xe tải ôm cua rộng – vượt ở cua trong.`,
    thang: `
> **Khoa:** Ba ngã rẽ. Không có vết bánh nào rõ cả.
> **Mai** *(khẽ)*: Mình chụp được rồi. *(giơ máy)* Bàn tay ở mép bạt. Nét.
> **Phong:** …Nó còn sống. Thế là đủ.`,
    ket_ten: 'MẤT DẤU XE TẢI',
    ket_thang: 'Nhật ký: ảnh "Bàn tay ở mép bạt" (Mai đặt tên). Quay lại kho chè gặp chị Ban.',
    ket_thua: '',
  },
  het_xang: '', het_xang_sau_tram: '',
  noi: {},
};
