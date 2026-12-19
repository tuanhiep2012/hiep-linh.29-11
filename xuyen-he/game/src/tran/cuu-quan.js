/* Nhiệm vụ phụ "Hàng của Quân" – hẻm sau chợ (KICH_BAN 1, THOAI "Hàng của Quân").
   Ba tên giật túi hàng của Quân; một tên ôm thùng chạy về cuối hẻm – hạ nó trước khi nó thoát thì giữ được hàng.
   Hẻm dài chạy theo trục x: Phong vào từ đầu trái, lối thoát ở cuối phải. */
export default {
  ten: 'Hẻm sau chợ',
  phu: 'Hàng của Quân',
  moTa: 'Ba tên giật túi hàng của cậu shipper <b>Quân</b> trong hẻm sau chợ. Một tên <b>ôm thùng chạy</b> về cuối hẻm – đuổi kịp và hạ nó trước khi nó thoát thì giữ được hàng. Hẻm hẹp: xe dựng, thùng rác là chỗ đẩy địch vào.',
  san: { w: 36, d: 9, nen: 'betong', troi: 'chieu', tuong: 'ton' },
  vat: [
    ['xe_dung', -9, 3.4, 1.571], ['xe_dung', -7.6, 3.5, 1.571], ['thung_rac', -3, -3.6], ['xe_dung', 1, 3.4, 1.571],
    ['thung_rac', 6.5, 3.6], ['xe_dung', 9, -3.4, 1.571], ['xe_dung', 10.4, -3.5, 1.571], ['thung_rac', 13.5, -3.6],
    ['day_phoi', -5, 0], ['day_phoi', 4, 0], ['day_phoi', 12, 0],
  ],
  doi: [['phong', -8, 0], ['khai', -9.5, 1.6]],
  dem: 'khai',
  npc: [['quan', 2.5, -3.4, 0]],                // Quân nép tường (id trong HEROES)
  cong: [[4, -1.2], [5, 1], [3, 1.6]],          // ba tên đứng quanh Quân
  giatHang: { thoat: [17.2, 0] },               // tên đầu tiên ôm thùng chạy về đây
  dot: [{ giat: 3, line: 'Giật hàng!' }],
  ket: { thang: 'XONG! ĐI GIAO HÀNG ĐI.', thua: 'GỤC TRONG HẺM…' },
};
