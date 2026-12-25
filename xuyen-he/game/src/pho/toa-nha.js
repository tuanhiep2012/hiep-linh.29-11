/* 🚶 Toà nhà đang xây – 2 giờ sáng (THOAI 5.6 → 5.7). Bộ cảnh toa_nha: sân trước z −3…14, lối ván dưới giàn giáo z ≈ −3.6.
   truoc-toa (tự chạy) → tang-3 (trận Bò Tót) → [rượt Khang dọc giàn giáo: data.tron] bat-khang (cảnh) → san-thuong (trận Cả Hổ) → sang-v (cảnh 5.7) → về pho-dem. */
export default {
  ten: 'Toà nhà đang xây – đêm',
  bo: 'toa_nha',
  troi: 'dem',
  phong: [0, 11, 180],
  het: '<b>Trời sáng.</b><br><i>Về khu trọ.</i>',
  dat: [[-20, -3, 20, 13.6], [-12, -4.2, 12, -2.2]],
  chan: [[-14, 6, .9], [14, 2, .9], [-16, 12, .9], [-14, 9, .2], [0, 9, .2], [14, 9, .2]],
  chanHop: [[7.2, 12.4, 12.8, 12.9]],
  tron: { id: 'khang', khi: 'tang-3', diem: 'bat-khang', duong: [[10.6, -3.6], [6, -3.6], [2, -3.4], [-2, -3.8], [-6, -3.6], [-11.2, -3.6]], toc: 3.7, nem: 2.4, bat: .95, ve: [11, 0],
    chu: 'Khang ném thùng sơn – né khỏi vòng đỏ!', thoat: 'Khang lên tới sân thượng! Đuổi lại từ đầu' },
  diem: [
    { id: 'truoc-toa', ten: 'Trước toà nhà', o: '', x: 0, z: 11, mo: 'canh=truoc-toa', tudong: true },
    { id: 'tang-3', ten: 'Tầng 3 – Bò Tót', o: 'cửa cầu thang giữa toà nhà', x: 0, z: -2.2, mo: 'tran=bo-tot' },
    { id: 'bat-khang', ten: 'Bắt luật sư Khang', o: 'cuối giàn giáo phía tây', x: -11.2, z: -3.6, mo: 'canh=bat-khang', anToan: [2, 1.4] },
    { id: 'san-thuong', ten: 'Sân thượng – Ông Cả Hổ', o: 'thang giàn giáo phía tây', x: -10.4, z: -2.2, mo: 'tran=ca-ho' },
    { id: 'sang-v', ten: 'Trời sáng', o: 'trước cổng toà nhà', x: 0, z: 9, mo: 'canh=sang-v', sang: 'pho-dem' },
  ],
  phu: {},
  nguoi: [
    { id: 'dai', x: 1.6, z: -2.4, h: 180, khi: 'truoc-toa', den: 'san-thuong', noi: ['Bọn tao giữ cầu thang. Đánh xong cho tao ngủ.'] },
    { id: 'trang', x: -1.8, z: -2.2, h: 160, khi: 'truoc-toa', den: 'san-thuong', noi: ['Ai giữ tầng nào, chị ghi sổ.'] },
    { id: 'hung', x: 3.4, z: -2, h: 200, khi: 'truoc-toa', den: 'san-thuong', noi: ['Tầng một để tao.'] },
    { id: 'khai', x: -3.6, z: -2.2, h: 170, khi: 'truoc-toa', den: 'tang-3', noi: ['Tao xong dưới này thì lên.'] },
  ],
  qua: [],
  xe: [],
};
