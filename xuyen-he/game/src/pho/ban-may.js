/* 🚶 Bản Mây – bản đồ đi bộ (chặng 2). Toạ độ như bộ cảnh ban_may (src/canh/bo-canh.js):
   đường bê tông dọc x ở z = 0 (chân đèo phía tây x ≈ −44), ruộng bậc thang phía nam (bờ ruộng z ≈ 9.3), nhà sàn phía bắc,
   điểm trường (17, −9), lối lên thác x ≈ −26 tới hồ thác (−26, −23), đồi cỏ phía đông (x 24–40, z −16…14).
   Thứ tự: đua đèo Sấm (thua vẫn đi tiếp; điểm phụ "thách đua lại") → tay đôi Sấm (chỉ khi thắng đua) → gặp Mai → Bảo ở thác → học Thác Đổ
   → Vy ở điểm trường → tìm 6 đứa trẻ trên đồi → về lớp (Vy, Mai nhập đoàn)
   → chợ phiên: Lý Bạ → hỏi 4 người → Sơn + chị Ban → trận chợ phiên → dựng 3 sạp (QM +5) [phụ: anh Seo → khúc cua → Bản Cao (vắc-xin)]
   → Bà Mế + A Páo → nhà Lý Bạ (trận) → A Páo nhập đoàn → Già Lù → đêm giữ cầu treo → qua cầu (chọn đi lén / đánh thẳng) → Hắc Sa (trận)
   → rượt xe tải (lái) → chị Ban trả sổ đỏ → CS "Đổ oan" → đêm đồi chè (Mai) → rời Bản Mây → Đường 3 (sang bản đồ bai-gio). */
const BAN = (o) => ({ h: 1.0, w: 1.0, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#2a2a3a', topT: 'ao', pants: '#2a2a2e', shoes: '#5a5048', acc: [], layer: [], ...o });
export default {
  ten: 'Bản Mây',
  bo: 'ban_may',
  troi: 'nui',
  anh: ['ket-ban', 35, 0.6],   // chơi tự do: điểm "Chụp lại ảnh vùng" (cảnh, x, z)
  dongHoPhu: { co: 'nhan_vac_xin', xong: 'ban-cao', phut: 40, giay: 6, ten: '🧊 Thùng đá vắc-xin', khoa: 'vx', kip: 'vx_kip' },   // 40 phút (6 giây thật / phút); trận chan-duong trừ tiếp
  canCu: [{ x: 31.8, z: -5.4, ten: 'Lửa trại đồi chè', khi: 'dem-doi-che' }],   // căn cứ: lưu game, nghỉ (40 nộ trận sau), đổi chiêu
  tiem: { x: 2, z: -2.5, h: 0, ai: 'Chú Vàng – sửa xe chợ phiên', noi: 'Lên đèo thì má phanh với xăng là quý nhất.' },
  tram: [{ ten: 'Trạm y tế Bản Mây', x: -17.4, z: -1.2, ai: 'Anh Seo', noi: 'Ngồi xuống. Cái này đau một tí thôi.' }],   // trạm y tế: bấm E nhận băng gạc
  phong: [-41, 0.4, 90],
  thuTuong: [0, 0, 0, 1],   // bot: đi thẳng xuống ruộng bậc thang phải bị chặn ở mép đường
  het: '<b>Hết Chặng 2 – Bản Mây</b><br><i>Đoàn 8 người đã xuống biển. Đi dạo tuỳ thích</i>',
  dat: [
    [-44, -1.8, 34, 1.8],        // đường bê tông
    [-17, 1.8, -15, 9.8],        // lối xuống ruộng bậc thang
    [-24, 8.8, -8, 9.8],         // bờ ruộng
    [-14, -9, 10, -1.8],         // đường đất vào nhà sàn
    [10, -6.7, 24, -1.8],        // sân điểm trường
    [-27.2, -19, -24.8, -1.8],   // lối lên thác
    [-31, -20.2, -21.5, -17.5],  // bờ hồ thác
    [24, -16, 40.3, 14],         // đồi cỏ phía đông
    [34, -1.8, 46.6, 1.8],       // đường ra đầu cầu treo
    [-22.4, -4.6, -14, -1.8],    // sân trạm y tế đầu bản
  ],
  chan: [
    [30, -10.6, 1.3], [36.5, -12.5, 1], [27, -14, .8],          // đá trên đồi
    [28, 4.2, 1.1], [33, 6, 1.1], [26, 9.5, 1.1], [37.5, -7, 1.1], // bụi
    [36, -3.6, .5],                                              // cây to
    [-22.6, -21.4, 1.1], [-29.2, -19.5, .7],                     // đá bên hồ thác
    [-31, 2.4, .35],                                             // cột cây số
    ...[-11.5, -7.5, -3.5, .5, 4.5].map((x) => [x, -5, 1]),     // sạp chợ
    [7.4, -7.6, 1.4], [9.8, -7.6, 1.4], [6, -5.2, .9],           // xe tải chè, bao chè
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
    // ---- 3.4 chợ phiên ----
    { id: 'ly-ba', ten: 'Chợ phiên', o: 'chợ phía bắc đường', x: -1.5, z: -2.4, mo: 'canh=ly-ba' },
    { id: 'dieu-tra', ten: 'Hỏi 4 người trong chợ', o: 'các sạp chợ', x: -5.5, z: -2.6, viec: {
      ten: 'Hỏi 4 người trong chợ',
      truoc: [['Khoa', 'Hỏi từng người. Ai ký rồi, ai chưa, ký cái gì.']],
      cho: [
        { x: -3.5, z: -3.2, ten: 'Chị bán măng', giu: .8, noi: 'Chị bán măng: "Chị ký rồi. Cán bộ bảo ký thì được giống chè. Chị không đọc được chữ to thế kia đâu, chữ bé thì càng không."', ve: { loai: 'hoi', p: [-3.5, 0, -4.1], ry: 0, n: 'Chị bán măng', look: { hs: 'bun', top: '#3a2a4a', acc: ['towel:#c8382a'] } } },
        { x: -7.5, z: -3.2, ten: 'Ông bán mật ong', giu: .8, noi: 'Ông bán mật ong: "Ông không ký. Cán bộ xã thì ông biết hết mặt. Thằng này ông chưa thấy bao giờ."', ve: { loai: 'hoi', p: [-7.5, 0, -4.1], ry: 0, n: 'Ông bán mật ong', look: { hair: '#c8c4bc', top: '#2a2a3a', old: 1 } } },
        { x: -11.5, z: -3.2, ten: 'Cô bán thổ cẩm', giu: .8, noi: 'Cô bán thổ cẩm: "Nó bảo ký xong thì đưa sổ đỏ cho nó mang lên huyện đóng dấu. Bà Mế đưa rồi, đến giờ chưa thấy trả."', ve: { loai: 'hoi', p: [-11.5, 0, -4.1], ry: 0, n: 'Cô bán thổ cẩm', look: { hs: 'long', top: '#1f2a4a', pat: 'brocade:#c8141d' } } },
        { x: 2.4, z: -3, ten: 'Anh thồ ngô', giu: .8, noi: 'Anh thồ ngô: "Hôm trước có người không ký, đêm đó bọn áo rằn ri đến đứng trước nhà. Không đánh, chỉ đứng thôi. Thế là sáng ra ký."', ve: { loai: 'hoi', p: [2.6, 0, -3.9], ry: 0, n: 'Anh thồ ngô', look: { top: '#5a5048', topT: 'tank' } } },
      ],
      sau: [['Khoa', 'Đủ rồi. Tớ tổng hợp được.']],
      goi: 'Hỏi đủ 4 người',
    } },
    { id: 'son-ban', ten: 'Gã bốc vác cạnh xe tải', o: 'xe tải chè (đầu chợ phía đông)', x: 4.6, z: -2.6, mo: 'canh=son-ban' },
    { id: 'cho-phien', ten: 'Trận chợ phiên', o: 'giữa chợ', x: -1.5, z: -3.6, mo: 'tran=cho-phien' },
    { id: 'dung-sap', ten: 'Dựng lại 3 sạp đổ', o: 'quanh chợ', x: 0, z: 1, viec: {
      ten: 'Dựng lại 3 sạp đổ (QM +5)',
      truoc: [['Vy', 'Sạp của bà con đấy. Dựng lại rồi hẵng đi.']],
      cho: [
        { x: -13, z: -2.4, ten: 'Sạp đổ', giu: 1.6, ve: { loai: 'sap', p: [-13.2, 0, -3.6], ry: 0 } },
        { x: -9.5, z: -2.4, ten: 'Sạp đổ', giu: 1.6, ve: { loai: 'sap', p: [-9.5, 0, -3.6], ry: 0 } },
        { x: 6.4, z: -2.4, ten: 'Sạp đổ', giu: 1.6, ve: { loai: 'sap', p: [6.6, 0, -3.4], ry: 0 } },
      ],
      sau: [['Sơn "Núi"', 'Sạp dựng xong. Bà con bảo cảm ơn.']],
      qm: 5, goi: 'Dựng xong 3 sạp · QM +5',
    } },
    // nhiệm vụ phụ: hộp vắc-xin lên Bản Cao
    { id: 'anh-seo', ten: 'Trạm y tế – anh Seo', o: 'trạm y tế đầu bản (tây bắc)', x: -19.4, z: -3.4, mo: 'canh=anh-seo', phu: 1, neuCo: 'ly_ba_bi_bat' },
    { id: 'chan-duong', ten: 'Mang vắc-xin lên Bản Cao', o: 'lối bờ suối, góc đông bắc đồi cỏ', x: 39.2, z: -14.6, mo: 'tran=chan-duong', phu: 1, neuCo: 'nhan_vac_xin' },
    { id: 'ban-cao', ten: 'Tới Bản Cao', o: 'đỉnh lối bờ suối', x: 39.4, z: -11.4, mo: 'canh=ban-cao', phu: 1, neuCo: 'qua_chan_duong' },
    // ---- 3.5 A Páo và Bà Mế ----
    { id: 'ba-me', ten: 'Nhà Bà Mế', o: 'nhà sàn phía bắc (cuối đường đất)', x: -8, z: -8.4, mo: 'canh=ba-me' },
    { id: 'nha-ly-ba', ten: 'Nhà Lý Bạ', o: 'lối mòn tắt qua đồi phía đông (A Páo dẫn)', x: 33, z: -15, mo: 'tran=nha-ly-ba' },
    { id: 'apao-theo', ten: 'A Páo xin đi theo', o: 'nhà Bà Mế', x: -6.4, z: -8.4, mo: 'canh=apao-theo' },
    // ---- 3.6 cầu treo, 3.7 kho chè ----
    { id: 'gia-lu', ten: 'Già Lù gác cầu', o: 'đầu cầu treo (cuối đường phía đông)', x: 42.2, z: 1.1, mo: 'canh=gia-lu' },
    { id: 'giu-cau', ten: 'Đêm giữ cầu treo', o: 'đầu cầu tây', x: 44, z: -1.1, mo: 'tran=giu-cau' },
    { id: 'kho-che', ten: 'Qua cầu – kho chè', o: 'đầu cầu (đi qua cầu)', x: 45.9, z: .9, mo: 'canh=kho-che' },
    { id: 'hac-sa', ten: 'Kho chè – Hắc Sa', o: 'đầu cầu (lên kho)', x: 46.2, z: -.9, mo: 'tran=hac-sa' },
    { id: 'ruot-xe', ten: 'Rượt xe tải đổ đèo', o: 'xe đỗ ở chân đèo (phía tây)', x: -41.4, z: -1.2, mo: 'duong=ruot-xe' },
    { id: 'chi-ban-kho', ten: 'Chị Ban – trả sổ đỏ', o: 'đầu cầu treo', x: 43.8, z: 1.2, mo: 'canh=chi-ban-kho' },
    { id: 'do-oan', ten: '🎬 Trong lúc đó, ở Bãi Gió…', o: 'đầu cầu treo', x: 40.8, z: -1.2, mo: 'canh=do-oan' },
    { id: 'dem-doi-che', ten: 'Đêm trên đồi', o: 'lửa trại trên đồi cỏ', x: 30, z: -3.6, mo: 'canh=dem-doi-che' },
    { id: 'roi-ban-may', ten: 'Rời Bản Mây', o: 'chân cầu treo', x: 42, z: -.6, mo: 'canh=roi-ban-may' },
    { id: 'duong-3', ten: 'Đường 3: Bản Mây → Bãi Gió', o: 'xe đỗ ở chân đèo (phía tây)', x: -42.6, z: 1.6, mo: 'duong=duong-3', tudong: 1, sang: 'bai-gio' },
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
    tnbc: { n: 'Thanh niên Bản Cao', look: BAN({ acc: ['towel:#4f6b8a'] }) },
  },
  nguoi: [
    // dân bản đang làm việc
    { id: 'cay1', ten: 'Chị Dua', dan: 4, pose: 'cay', viec: 'xep', x: -29, z: 6.4, h: 180, noi: ['Cấy xong ruộng này là kịp mùa. Ruộng mà san đi thì lấy gì mà cấy.'] },
    { id: 'cay2', ten: 'Cô Pằng', dan: 6, pose: 'cay', viec: 'xep', x: -8, z: 7.2, h: 160, noi: ['Nước ruộng mát lắm, xuống cấy với cô không?'] },
    { id: 'cay3', ten: 'Anh Chư', dan: 2, pose: 'cay', viec: 'xep', x: 12, z: 6.8, h: 200, noi: ['Trâu nhà tôi khoẻ nhất bản. Cày một buổi hết ba thửa.'] },
    { id: 'det', ten: 'Bà Lử', dan: 3, ngoi: 1, viec: 'go', x: -11, z: -10.5, h: 180, noi: ['Tấm vải này dệt nửa tháng mới xong. Đổi được hai bao gạo.'] },
    { id: 'gia-gao', ten: 'Chị Mỷ', dan: 6, viec: 'cuoc', x: -3.8, z: -9.6, h: 180, noi: ['Giã gạo bằng chày tay mới thơm. Máy xay nhanh nhưng mất mùi.'] },
    { id: 'ganh-cui', ten: 'Ông Lù', dan: 2, x: -40, z: -1, h: 90, di: [[-40, -1], [30, -1], [30, 1], [-40, 1]], toc: .7, nghi: 4, noi: ['Củi trên núi đầy, xuống bản đổi muối.'] },

    { id: 'sam', x: -38.2, z: -2.4, h: 70, noi: ['Đua không? Không thì tránh đường.'], sau: { 'tay-doi-sam': ['Xe mày lại kêu kìa. Thay bugi đi.', 'Đèo hôm nay trơn, chạy chậm thôi.'] } },
    { id: 'khai', x: -40.6, z: 1.6, h: 120, noi: ['Đua thì đua. Thua thì vẫn vào bản được mà.'], den: 'gap-mai' },
    { id: 'mai', x: -18.4, z: 9.2, h: 180, khi: 'gap-mai', den: 'vy-lop', noi: ['Đứng yên! … Thôi, mất khoảnh khắc rồi.', 'Tấm này đặt tên gì nhỉ? "Năm đứa và một con vịt"? À không, không có vịt.'] },
    { id: 'bao', x: -26, z: -21, h: 0, noi: ['Người lạ đi lên thác phải đi nhẹ. Đá trơn.'], sau: { 'thac-do': ['Thế thủ mà chỉ đứng yên thì sớm muộn cũng thủng.'] } },
    { id: 'suphu', x: -22.6, z: -20.2, h: 200, ngoi: 1, noi: ['…', '(Sư phụ cười, chỉ tay về thác.)'] },
    { id: 'vy', x: 18.4, z: -5.2, h: 180, khi: 'vy-truong', den: 'vy-lop', noi: ['Ai gục thì gọi tớ!', 'Sáu đứa! Chạy lên đồi phía đông hết rồi!'] },
    { id: 'danban', x: -6, z: -3, h: 180, noi: ['Người dưới xuôi lên à? Ăn cơm chưa?', 'Đừng ra kho chè, bọn áo rằn ri không cho ai lại gần đâu.', 'Đường bê tông lên bản V làm đấy, trước đi chợ mất nửa ngày.'] },
    { id: 'chiban', x: 4, z: -4.2, h: 200, noi: ['Cái giấy hỗ trợ ấy, nhà tôi chưa ký. Chưa ký thì đêm có người đứng trước cửa.', 'Con tôi học điểm trường V xây, giờ đọc được cả giấy tờ.'] },
    { id: 'lyba', x: -1.5, z: -7.2, h: 0, den: 'cho-phien', noi: ['Ký giấy nhận hỗ trợ nào bà con!', 'Ai chưa ký thì ký nhanh, hết suất là không có đâu!'] },
    { id: 'son', x: 7.2, z: -6, h: 220, khi: 'son-ban', noi: ['Bốc vác cho bà con thì không lấy công.', 'Thằng Cường Bầy Đàn mở quán trà sữa đấy. Có việc to thì gọi.'] },
    { id: 'ban', x: -5, z: 1.2, h: 180, khi: 'cho-phien', den: 'giu-cau', noi: ['Ai bị xước thì sang trạm y tế đầu bản.', 'Lý Bạ khai rồi: giấy ký đều chuyển lên kho chè.'] },
    { id: 'seo', x: -20.4, z: -4.4, h: 20, noi: ['Ngồi xuống. Cái này đau một tí thôi.', 'Tủ thuốc chạy pin mặt trời, mưa ba ngày là anh lo.'], sau: { 'giu-cau': ['Đêm qua anh khâu cho bốn đứa. Đứa nào cũng bảo bị ngã.'] } },
    { id: 'bame', x: -9.2, z: -8.4, h: 160, ngoi: 1, noi: ['…Ăn cơm chưa?'], sau: { 'chi-ban-kho': ['Tên ông nó đây. …Ăn cơm chưa?'] } },
    { id: 'apao', x: -5.6, z: -7.6, h: 200, khi: 'ba-me', noi: ['Dê nhà em đi lối tắt đấy!', 'Anh ơi, biển có sóng to bằng đồi chè không?'] },
    { id: 'gialu', x: 45, z: 1.5, h: 250, ngoi: 1, noi: ['Còn đứng thì còn cầu.', 'Cầu này người của V thay cáp, không lấy của bản đồng nào.'] },
    { id: 'tre1', x: 21.6, z: -5.6, h: 200, khi: 'vy-lop', noi: ['Cô Vy đi thật à? Cô có về không?', 'Anh Phong ơi, anh dữ nhưng hiền!', 'Anh có kẹo không?'] },
  ],
  qua: [[[-30, 0.7], [30, 0.7]], [[-12, -4], [8, -4]]],
  xe: [['xemay', -1.0, -1]],
  xeX: [-40, 32],
  xeV: 3,
};
