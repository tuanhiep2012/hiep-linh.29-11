/* 🚶 Bản Mây – bản đồ đi bộ (chặng 2). Toạ độ như bộ cảnh ban_may (src/canh/bo-canh.js):
   đường bê tông dọc x ở z = 0 (chân đèo phía tây x ≈ −44), ruộng bậc thang phía nam (bờ ruộng z ≈ 9.3), nhà sàn phía bắc,
   điểm trường (17, −9), lối lên thác x ≈ −26 tới hồ thác (−26, −23), đồi cỏ phía đông (x 24–40, z −16…14).
   Thứ tự: đua đèo Sấm (thua vẫn đi tiếp; điểm phụ "thách đua lại") → tay đôi Sấm (chỉ khi thắng đua) → gặp Mai → Bảo ở thác → học Thác Đổ
   → Vy ở điểm trường → tìm 6 đứa trẻ trên đồi → về lớp (Vy, Mai nhập đoàn). Phần sau (chợ phiên, A Páo, cầu treo, kho chè): đợt sau. */
const BAN = (o) => ({ h: 1.0, w: 1.0, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#2a2a3a', topT: 'ao', pants: '#2a2a2e', shoes: '#5a5048', acc: [], layer: [], ...o });
export default {
  ten: 'Bản Mây',
  bo: 'ban_may',
  troi: 'nui',
  phong: [-41, 0.4, 90],
  thuTuong: [0, 0, 0, 1],   // bot: đi thẳng xuống ruộng bậc thang phải bị chặn ở mép đường
  het: '<b>Hết phần đầu Chặng 2 – Bản Mây</b><br><i>Chợ phiên, A Páo, cầu treo, kho chè: đợt sau. Đi dạo tuỳ thích</i>',
  dat: [
    [-44, -1.8, 34, 1.8],        // đường bê tông
    [-17, 1.8, -15, 9.8],        // lối xuống ruộng bậc thang
    [-24, 8.8, -8, 9.8],         // bờ ruộng
    [-14, -9, 10, -1.8],         // đường đất vào nhà sàn
    [10, -6.7, 24, -1.8],        // sân điểm trường
    [-27.2, -19, -24.8, -1.8],   // lối lên thác
    [-31, -20.2, -21.5, -17.5],  // bờ hồ thác
    [24, -16, 40.3, 14],         // đồi cỏ phía đông
  ],
  chan: [
    [30, -10.6, 1.3], [36.5, -12.5, 1], [27, -14, .8],          // đá trên đồi
    [28, 4.2, 1.1], [33, 6, 1.1], [26, 9.5, 1.1], [37.5, -7, 1.1], // bụi
    [36, -3.6, .5],                                              // cây to
    [-22.6, -21.4, 1.1], [-29.2, -19.5, .7],                     // đá bên hồ thác
    [-31, 2.4, .35],                                             // cột cây số
  ],
  chanHop: [[29.3, 10.4, 32.7, 12.6]],   // chuồng dê
  diem: [
    { id: 'dua-deo', ten: 'Đua đèo với Sấm', o: 'khúc cua chân đèo', x: -36, z: 0.8, mo: 'duong=dua-deo' },
    { id: 'tay-doi-sam', ten: 'Tay đôi với Sấm', o: 'Sấm ở chân đèo', x: -37.4, z: -1, mo: 'tran=tay-doi-sam', neuCo: 'thang_dua_sam' },
    { id: 'thach-dua', ten: 'Thách đua lại Sấm', o: 'chân đèo', x: -39.6, z: -1, mo: 'duong=dua-deo', phu: 1, neuCo: 'thua_sam', khongCo: 'thang_dua_sam' },
    { id: 'gap-mai', ten: 'Cô gái đeo máy ảnh', o: 'bờ ruộng bậc thang', x: -16, z: 8.6, mo: 'canh=gap-mai' },
    { id: 'bao-thac', ten: 'Người đứng tấn dưới thác', o: 'lối lên thác (phía bắc)', x: -26, z: -17, mo: 'canh=bao-thac' },
    { id: 'thac-do', ten: 'Học chiêu Thác Đổ', o: 'Bảo ở hồ thác', x: -24.4, z: -19, mo: 'tran=thac-do' },
    { id: 'vy-truong', ten: 'Điểm trường Bản Mây', o: 'điểm trường (phía bắc, cuối đường)', x: 17, z: -3.4, mo: 'canh=vy-truong' },
    { id: 'tim-tre', ten: 'Tìm 6 đứa trẻ trên đồi', o: 'Vy ở sân điểm trường', x: 19, z: -3.2, viec: {
      ten: 'Tìm 6 đứa trẻ chạy lạc trên đồi',
      truoc: [['Vy', 'Chia nhau ra! Đứa nào thấy trẻ thì gọi to, đừng đuổi, chúng nó chạy tiếp đấy!'],
        ['Phong', 'Đi chậm thôi. Đồi phía đông.']],
      cho: [
        { x: 29.6, z: -12.9, ten: 'Sau tảng đá', giu: 1.5, noi: '"Anh không phải người áo rằn ri à?"', ve: { loai: 'tre', p: [30.2, 0, -12.2], ry: 3.1, ao: '#c8141d', den: [12.6, 0, -5.6] } },
        { x: 36, z: -2.3, ten: 'Trên cây', giu: 2, noi: '"Em không xuống đâu. … Thôi được, anh đỡ em."', ve: { loai: 'tre', p: [36, 2.3, -3.2], ry: 0, ao: '#2f74a8', toc: 'bun', den: [13.4, 0, -5.6] } },
        { x: 33, z: 7.6, ten: 'Trong bụi', giu: 1.5, noi: '"Em đang chơi trốn tìm mà."', ve: { loai: 'tre', p: [33.3, 0, 6.6], ry: 3.1, ao: '#e0b020', den: [14.2, 0, -5.6] } },
        { x: 39.4, z: 8, ten: 'Bên suối', giu: 1.5, noi: '"Cô Vy có mắng không anh?"', ve: { loai: 'tre', p: [40.2, 0, 8.4], ry: -1.57, ao: '#2f9e4e', den: [15, 0, -5.6] } },
        { x: 31, z: 9.8, ten: 'Trong chuồng dê', giu: 1.5, noi: '"Dê nhà em ở đây, em phải trông."', ve: { loai: 'tre', p: [31, 0, 11.3], ry: 3.1, ao: '#a8502e', toc: 'bun', den: [15.8, 0, -5.6] } },
        { x: 26.4, z: 11.8, ten: 'Đứa thứ sáu', giu: 1.5, noi: 'Mai: "Đứng yên! … Rồi. Tấm này đặt tên \'Đứa thứ sáu\'."', ve: { loai: 'tre', p: [26.2, 0, 12.8], ry: 3.1, ao: '#e8501c', den: [16.6, 0, -5.6] } },
      ],
      sau: [['Vy', 'Một, hai… sáu. Đủ rồi.', 'đếm'], ['Vy', 'Cảm ơn các cậu.', 'thở ra']],
      goi: 'Tìm đủ 6 đứa trẻ',
    } },
    { id: 'vy-lop', ten: 'Về lớp', o: 'cửa lớp điểm trường', x: 15.4, z: -5.4, mo: 'canh=vy-lop' },
  ],
  dung: [
    ...[[-39, -3.2], [-37.6, -3.4], [-36.2, -3.2], [-34.8, -3.4]].map(([x, z]) => ({ loai: 'moto', x, z, h: 200 })),
    { loai: 'wave', x: -42.4, z: 1.3, h: 90 }, { loai: 'dream', x: -42.6, z: -.4, h: 90 }, { loai: 'bagac', x: -43.4, z: 3.2, h: 90 },
  ],
  phu: {
    suphu: { n: 'Sư phụ Bảo', look: BAN({ skin: '#b07a48', hair: '#e8e4d8', hs: 'bald', top: '#f2ede0', old: 1 }) },
    danban: { n: 'Bác người bản', look: BAN({ top: '#2a2a3a', acc: ['towel:#4f6b8a'] }) },
    chiban: { n: 'Chị người bản', look: BAN({ hs: 'bun', top: '#3a2a4a', pants: '#2a2a3a', acc: ['towel:#c8382a'] }) },
    tre1: { n: 'Đứa trẻ lớp chữ', look: BAN({ h: .62, w: .8, top: '#c8141d', topT: 'tee' }) },
  },
  nguoi: [
    { id: 'sam', x: -38.2, z: -2.4, h: 70, noi: ['Đua không? Không thì tránh đường.'], sau: { 'tay-doi-sam': ['Xe mày lại kêu kìa. Thay bugi đi.', 'Đèo hôm nay trơn, chạy chậm thôi.'] } },
    { id: 'khai', x: -40.6, z: 1.6, h: 120, noi: ['Đua thì đua. Thua thì vẫn vào bản được mà.'], den: 'gap-mai' },
    { id: 'mai', x: -18.4, z: 9.2, h: 180, khi: 'gap-mai', den: 'vy-lop', noi: ['Đứng yên! … Thôi, mất khoảnh khắc rồi.', 'Tấm này đặt tên gì nhỉ? "Năm đứa và một con vịt"? À không, không có vịt.'] },
    { id: 'bao', x: -26, z: -21, h: 0, noi: ['Người lạ đi lên thác phải đi nhẹ. Đá trơn.'], sau: { 'thac-do': ['Thế thủ mà chỉ đứng yên thì sớm muộn cũng thủng.'] } },
    { id: 'suphu', x: -22.6, z: -20.2, h: 200, ngoi: 1, noi: ['…', '(Sư phụ cười, chỉ tay về thác.)'] },
    { id: 'vy', x: 18.4, z: -5.2, h: 180, khi: 'vy-truong', den: 'vy-lop', noi: ['Ai gục thì gọi tớ!', 'Sáu đứa! Chạy lên đồi phía đông hết rồi!'] },
    { id: 'danban', x: -6, z: -3, h: 180, noi: ['Người dưới xuôi lên à? Ăn cơm chưa?', 'Đừng ra kho chè, bọn áo rằn ri không cho ai lại gần đâu.', 'Đường bê tông lên bản V làm đấy, trước đi chợ mất nửa ngày.'] },
    { id: 'chiban', x: 4, z: -4.2, h: 200, noi: ['Cái giấy hỗ trợ ấy, nhà tôi chưa ký. Chưa ký thì đêm có người đứng trước cửa.', 'Con tôi học điểm trường V xây, giờ đọc được cả giấy tờ.'] },
    { id: 'tre1', x: 21.6, z: -5.6, h: 200, khi: 'vy-lop', noi: ['Cô Vy đi thật à? Cô có về không?', 'Anh Phong ơi, anh dữ nhưng hiền!', 'Anh có kẹo không?'] },
  ],
  qua: [[[-30, 0.7], [30, 0.7]], [[-12, -4], [8, -4]]],
  xe: [['xemay', -1.0, -1]],
  xeX: [-40, 32],
  xeV: 3,
};
