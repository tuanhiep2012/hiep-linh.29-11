/* 🏁 Đua đèo với Sấm "Đèo" (THOAI 3.1): từ khúc cua trước bản lên cột cây số đầu bản. Dùng máy lái xe (drive.js) ở chế độ đua (dua).
   Đối thủ chạy theo tốc độ giới hạn từng khúc cua (dua.cua: càng lớn cua càng phải chậm); bonus = nhanh hơn giới hạn bao nhiêu m/s.
   Phong vào cua nhanh quá giới hạn mà vẫn giữ ga → văng ra vách, mất tốc. Thắng: cờ thang_dua_sam (mở tay đôi). Thua: cờ thua_sam (thách lại ở chân đèo). */
export default {
  ten: 'Đua đèo với Sấm',
  dich: 'CỘT CÂY SỐ ĐẦU BẢN',
  canh: 'nui',
  dai: 760,
  tim: [[0, 0], [0, -70], [35, -130], [38, -190], [-8, -250], [-40, -320], [-2, -390], [42, -440], [30, -520], [-18, -580], [-12, -670], [8, -760]],
  doan: [['phong', 'wave']],
  xang: 100, hao: .01,
  phu: { danem: { n: 'Đàn em Sấm', look: { h: .98, w: .95, skin: '#c98f5a', hair: '#141218', hs: 'spiky', top: '#141218', topT: 'jacket', jk: '#3a3a40', pants: '#141218', shoes: '#141218', acc: ['goggles'], layer: ['gloves:#141218'] } } },
  moc: [],
  dua: {
    cua: 24, vmax: 14.8, tran: 14,   // vmax: tốc tối đa con Wave khi đua · tran: trần tốc đối thủ trên đoạn thẳng
    // [id, xe, bonus m/s]: người đầu tiên là Sấm – về đích trước Phong là Phong thua
    doi: [['sam', 'moto', .5], ['danem', 'moto', -.6], ['danem', 'moto', -1.1], ['danem', 'moto', -.3], ['danem', 'moto', -1.6]],
    mo: `
> **Sấm** *(rú ga)*: Đèo này của bọn tao. Muốn vào bản thì đua một vòng. Thua thì quay đầu.
> **Khải:** Bọn tao đi tìm người, không rảnh đua.
> **Sấm:** Tìm người thì càng phải đua. Trên núi này, chạy chậm là mất dấu.
> **Phong:** Đua đến đâu?
> **Sấm:** Từ đây lên cột cây số đầu bản. Đứa nào chạm vạch trước thì thắng.
> **Hùng:** Con Wave của mày đua với xe độ á?
> **Phong:** Nó vẫn đi tốt mà.
> **Gợi ý:** Vào cua nhả ga sớm, ra cua mới tăng tốc. Chạm vách thì mất tốc.`,
    thang: `
> **Sấm** *(tháo kính)*: …Con xe cà tàng mà vào cua gọn thế. Mày ăn may thôi.
> **Sấm:** Xuống xe. Đua bằng xe thì mày ăn may, đấu tay đôi mới biết thật giả.`,
    thua: `
> **Sấm** *(quay đầu xe)*: Xe mày kêu như ông già ho. Lúc nào muốn đua lại thì ra đây, bọn tao ở đèo cả ngày.
> **Gợi ý:** Có thể thách đua lại ở chân đèo bất cứ lúc nào khi còn ở Bản Mây.`,
    ket_thang: 'Sấm đòi đấu tay đôi – điểm tiếp theo trên bản đồ.',
    ket_thua: 'Vẫn vào bản được. Thách đua lại ở chân đèo khi nào cũng được.',
  },
  het_xang: '', het_xang_sau_tram: '',
  noi: {},
};
