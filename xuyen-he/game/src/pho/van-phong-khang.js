/* 🚶 Đột nhập văn phòng luật sư Khang (THOAI 5.4) – màn LÉN, ban đêm. Bộ cảnh toa_khang (tầng 2, không trần).
   mai-ton (tự chạy) → cay-nuoc (Minh rút phích: camera hành lang tắt) → luc-ho-so (việc: lục 3 chỗ) → phong-khang (cảnh: nghe lén, bị bắt gặp)
   → chay (Bò Tót rượt từ cầu thang về cửa sổ kho) → cảnh thoat → về bản đồ pho-dem.
   Bảo vệ / camera có vùng nhìn hình quạt; bị thấy thì về chỗ nấp, 3 lần → cờ lo_som (Bò Tót tới đại chiến sớm hơn). Có minh_ke_hoach: bớt camera phòng họp. */
export default {
  ten: 'Văn phòng luật sư Khang – đêm',
  bo: 'toa_khang',
  troi: 'dem',
  phong: [-12, 4, 90],
  het: '<b>Đã ra khỏi toà văn phòng.</b><br><i>Về khu trọ.</i>',
  dat: [
    [-15, -7, -8.6, 7], [-8.8, -4.6, -8.2, -3.4],
    [-8.3, -6.9, -3.3, -1.1], [-6.1, -1.3, -4.9, -.8],
    [-3.1, -6.9, 1.9, -1.1], [-1.2, -1.3, 0, -.8],
    [2.1, -6.9, 10.3, -1.1], [4.4, -1.3, 5.6, -.8],
    [-8.3, -.9, 10.3, 1.5],
    [-8.3, 1.7, -.1, 6.9], [-4.6, 1.3, -3.4, 1.9],
    [.1, 1.7, 4.9, 6.9], [1.9, 1.3, 3.1, 1.9],
    [5.1, 1.7, 10.3, 6.9], [6.6, 1.3, 9.4, 1.9],
  ],
  chan: [[-7.6, 1.15, .35]],
  chanHop: [[-8.2, -6.9, -3.4, -6.15], [-2.2, -4.6, 1, -3.4], [5.9, -5.1, 8.1, -4.1], [9.2, -6.9, 10.3, -6.1], [-7.6, 5.2, -1.6, 6.9], [3.1, 5.4, 4.1, 6.2], [7.6, 4.2, 9.2, 6.9]],
  len: {
    den: 'phong-khang', lo: 3, coLo: 'lo_som', baoLo: 'BỊ PHÁT HIỆN 3 LẦN · Bò Tót sẽ đến khu trọ sớm hơn',
    canh: [
      { id: 'baove1', n: 'Bảo vệ toà nhà', look: { h: 1.02, w: 1.08, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#3a4a5a', topT: 'shirt', pants: '#2a2a2e', shoes: '#141218', acc: [], layer: [] },
        duong: [[-5.5, .3], [9, .3]], toc: 1.2, dung: 1.6, tam: 4.2, goc: 70 },
      { id: 'baove2', n: 'Bảo vệ ca đêm', look: { h: .98, w: 1.0, skin: '#a8703f', hair: '#2a2a2e', hs: 'buzz', top: '#3a4a5a', topT: 'shirt', pants: '#2a2a2e', shoes: '#141218', acc: [], layer: [] },
        duong: [[-7.4, 3.2], [-1, 3.2], [-1, 4.6], [-7.4, 4.6]], toc: 1, dung: 1.4, tam: 3.6, goc: 70 },
    ],
    cam: [
      { x: 10.1, z: -.7, h: -90, quet: 25, tam: 6, goc: 46, tat: 'cay-nuoc' },
      { x: 1.7, z: -6.7, h: -45, quet: 30, tam: 4.4, goc: 44, boCo: 'minh_ke_hoach' },
    ],
  },
  duoi: { id: 'botot', khi: 'phong-khang', den: 'chay', tu: [8.4, 4.4], toc: 4.3, bat: 'Bò Tót tóm được cổ áo!', ve: [3.6, -2.4] },
  diem: [
    { id: 'mai-ton', ten: 'Trên mái tôn', o: '', x: -12, z: 4, mo: 'canh=khang-mai', tudong: true },
    { id: 'cay-nuoc', ten: 'Cây nước – đầu ghi camera', o: 'góc tây hành lang, cạnh cửa kho', x: -7.4, z: .3, mo: 'canh=cay-nuoc', noiNhanh: [['Minh', 'Ba giây. …Xong.'], ['Quân', 'Bảo vệ vẫn đi tuần. Đi sau lưng họ, đừng để đèn pin rọi vào.']], co: ['tat_camera'], anToan: [-1.4, -2.4] },
    { id: 'luc-ho-so', ten: 'Lục tìm hồ sơ', o: 'trong phòng kho', x: -6.2, z: -3, anToan: [0, 0], viec: {
      ten: 'Lục 3 phòng tìm bản sao hồ sơ',
      truoc: [['Minh', 'Camera hành lang tắt rồi. Bảo vệ thì vẫn đi. Tránh vùng đèn vàng dưới sàn.'], ['Quân', 'Phòng họp, kế toán, phòng photo. Hồ sơ hay để mấy chỗ đấy.']],
      cho: [
        { x: -.6, z: -2.9, ten: 'Lục bàn phòng họp', giu: 1.4, noi: 'Chỉ có biên bản họp. Không có dấu xã.', ve: { p: [-.6, .8, -3.4], ry: 0, s: [.6, .4] } },
        { x: -4.6, z: 4.7, ten: 'Lục ngăn bàn kế toán', giu: 1.4, noi: 'Sổ chi: "chi phí làm việc với xã" – bốn dòng, bốn xã.', ve: { p: [-4.6, .8, 5.3], ry: 0, s: [.6, .4] } },
        { x: 3.6, z: 4.9, ten: 'Lục khay máy photo', giu: 1.4, noi: 'Giấy kẹt trong máy: bản sao dấu đỏ. Bản chính ở phòng ông Khang.', ve: { p: [3.6, 1.02, 5.6], ry: 0, s: [.5, .35] } },
      ],
      sau: [['Quân', 'Giấy kẹt máy photo có dấu đỏ Đất Vàng. Bản chính trên bàn ông ấy.'], ['Minh', 'Phòng sáng đèn cuối hành lang. Ông ấy đang gọi điện.']],
      co: ['luc_ho_so'], goi: 'Biết chỗ: bàn phòng ông Khang',
    } },
    { id: 'phong-khang', ten: 'Phòng ông Khang', o: 'cửa phòng sáng đèn, cuối hành lang phía bắc', x: 5, z: -.4, mo: 'canh=khang-phong', anToan: [-1.2, .2] },
    { id: 'chay', ten: 'Chạy về cửa sổ kho!', o: 'cửa sổ phòng kho (phía tây)', x: -7.6, z: -4, mo: 'canh=thoat', sang: 'pho-dem' },
  ],
  phu: {},
  nguoi: [],
  qua: [],
  xe: [],
};
