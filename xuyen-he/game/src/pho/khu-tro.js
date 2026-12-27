/* 🚶 Phố khu trọ Bách Khoa – bản đồ đi bộ (phần 1). Thoại lấy từ THOAI.md (🗨 Lặp, câu trong cảnh).
   Toạ độ như bộ cảnh hem_pho: hẻm dọc z (đầu hẻm z ≈ −3, sân bóng z 33–42), đường lớn dọc x ở z = −7, chợ x 12–30 phía bắc đường.
   diem: điểm vào trận/cảnh (mo) hoặc việc vặt ngay trên phố (viec: nhận → giữ E ở các chỗ → quay lại báo xong → nhận đồ), mở lần lượt theo thứ tự (lưu ở xh_luu.pho). nguoi: den = chỉ có trước khi xong điểm đó, khi = chỉ có sau khi xong. */
export default {
  ten: 'Phố khu trọ Bách Khoa',
  bo: 'hem_pho',
  troi: 'chieu',
  canCu: [{ x: -5.6, z: 34.2, ten: 'Ghế đá sân bóng', khi: 'tra-da' }],   // căn cứ: lưu game, nghỉ (40 nộ trận sau), đổi chiêu
  tiem: { nguoi: 'tiem', ai: 'Ông chủ tiệm sửa xe đầu ngõ', khi: 'bugi', noi: 'Xe Wave đời đó chăm là đi khắp nước. Đổi đồ thì chú nhận.' },   // tiệm sửa xe (walk.js): đổi món ăn lấy xăng / săm / can xăng
  tram: [{ ten: 'Trạm y tế phường', x: -11, z: -10.1, ai: 'Chị Nga', noi: 'Có trầy xước gì thì cứ ghé, chị băng cho.', khi: 'ba-chin' }],   // trạm y tế: bấm E nhận băng gạc
  phong: [0.4, -1.6, 0],
  // vùng đi được (hình chữ nhật x0, z0, x1, z1)
  dat: [
    [-30, -10.4, 32, -2.3],     // đường lớn + vỉa hè
    [-8, -2.6, -2.0, -0.95],    // vỉa hè trái đầu hẻm (tiệm sửa xe)
    [-1.85, -2.4, 1.85, 33.4],  // hẻm khu trọ
    [-6.8, 33.2, 6.8, 42.2],    // sân bóng
    [12.8, -2.4, 29.8, 8.1],     // chợ (tường thấp ở z 8.4)
    [19.8, 7.6, 22.4, 9.2],     // lối vào hẻm sau chợ
    [12.8, 8.7, 31.2, 11.3],     // hẻm sau chợ
  ],
  // vật chắn tròn [x, z, bán kính]
  chan: [[-0.6, 0.5, .75], [-0.6, 3.0, .75], [-1.85, -0.45, .45], [-4.2, -1.95, .45], [-4.2, -1.45, .45], [1.15, 8.9, .9],
    ...[1.4, 5.6].flatMap((z) => [14.4, 17.7, 21, 24.3, 27.6].filter((x) => z < 3 || x !== 21).map((x) => [x, z, 1.05])), [17, 11, .4], [24.5, 11, .4], [20.5, 11, .8], [26.5, 8.9, .6],
    [-1.5, 8.8, .4], [1.55, 16, .3], [-1.55, 23.5, .3], [1.55, 30.5, .3], [-1.5, 13.2, .3], [-6.4, 33.6, .25], [6.4, 33.6, .25]],   // chum, chậu cây, bao tải góc sân
  chanHop: [[-0.35, 5.33, 1.95, 5.47],
    [1.1, 11.6, 1.85, 13.4], [-1.85, 18.1, -1.1, 19.9], [1.15, 25.7, 1.85, 27.3], [1.2, 21.3, 1.85, 22.5], [20.2, 6.1, 21.8, 7.1]],   // xe dựng trong hẻm, ghế nhựa, xe đẩy ở chợ   // vật chắn chữ nhật: bảng tin đứng
  diem: [
    { id: 'ti-thi', ten: 'Tỉ thí với Khải', o: 'sân bóng cuối hẻm', x: 0, z: 37, mo: 'canh=truoc-ti-thi' },
    { id: 'tra-da', ten: 'Quán trà đá cô Hạnh', o: 'đầu hẻm', x: 0.6, z: 1.7, mo: 'canh=tra-da' },
    { id: 'bang-tin', ten: 'Giúp cô Hạnh: bảng tin khu trọ', o: 'cô Hạnh ở quán', x: 0.9, z: -0.8, viec: {
      ten: 'Bóc tờ giải toả, dán thông báo khu trọ',
      truoc: [['Cô Hạnh', 'Hai đứa giúp cô một tay. Bảng tin khu trọ bị chúng nó dán chồng lên hết, sinh viên không đọc được giờ đóng cổng nữa.']],
      cho: [-0.1, 0.35, 0.8, 1.25, 1.7].map((x, i) => ({ x, z: 6.15, ten: 'Bóc giấy giải toả, dán thông báo', giu: 1.1, ve: { loai: 'giay', p: [x, i % 2 ? 1.3 : 1.62, 5.45], ry: 0 } })),
      sau: [['Cô Hạnh', 'Đây, cầm lấy. Ăn đường. Tìm được bạn thì đưa nó về đây, cô cho ở trọ… miễn là khu trọ còn.', 'đưa túi bánh mì']],
      do: { banh_mi: 2 }, goi: 'Nhận Bánh mì ×2 (đồ ăn – hồi máu ngoài trận)',
    } },
    { id: 'bugi', ten: 'Chuẩn bị xe: thay bugi', o: 'tiệm sửa xe đầu ngõ', x: -5.0, z: -2.95, viec: {
      ten: 'Lau tủ kính cho tiệm sửa xe',
      truoc: [['Khải', 'Con Wave của mày nổ ba phát mới nổ, đi ngoại thành nó chết giữa đường là tao không đẩy đâu.'],
        ['Ông chủ tiệm sửa xe đầu ngõ', 'Bugi đen sì rồi. Cháu lau giúp chú cái tủ kính, chú thay cho cái bugi mới.'],
        ['Phong', 'Vâng, chú đưa giẻ đây cháu lau.']],
      cho: [-2.1, -1.7, -1.3].map((z) => ({ x: -3.1, z, ten: 'Lau kính tủ', giu: 1.6, ve: { loai: 'kinh', p: [-3.92, .78, z], ry: Math.PI / 2, s: [.38, .46] } })),
      sau: [['Ông chủ tiệm sửa xe đầu ngõ', 'Bugi mới rồi đấy. Lần này đạp một phát là nổ.', 'lắp bugi vào con Wave']], do: { bugi: 1 }, goi: 'Nhận Bugi – chú chủ tiệm thay luôn vào con Wave',
    } },
    // nhiệm vụ phụ (phu) – "Thuốc cho bà Chín": trạm y tế phường (bắc đường lớn) → dãy trọ cũ trong hẻm (tầng 4) → về trạm
    { id: 'thuoc-ba-chin', ten: 'Chị Nga ở trạm y tế phường', o: 'trạm y tế phường (bắc đường lớn)', x: -13.2, z: -10, mo: 'canh=chi-nga', phu: 1, truoc: 'tra-da' },
    { id: 'ba-chin', ten: 'Mang thuốc lên tầng 4 cho bà Chín', o: 'dãy trọ cũ trong hẻm', x: -1.5, z: 22, mo: 'canh=ba-chin', phu: 1, truoc: 'thuoc-ba-chin' },
    { id: 'cuu-quan', ten: 'Tiếng hét trong hẻm sau chợ', o: 'hẻm sau chợ', x: 29.5, z: 9.9, mo: 'canh=truoc-cuu-quan' },
    { id: 'roi-pho', ten: 'Lên xe rời phố', o: 'chỗ để xe trong hẻm', x: 0, z: 8.9, mo: 'canh=roi-pho' },
    { id: 'duong-1', ten: 'Đường 1: Phố → Làng Bến Đò', o: 'chỗ để xe trong hẻm', x: 0, z: 8.9, mo: 'duong=duong-1', tudong: 1, sang: 'ben-do' },
  ],
  phu: {
    sv1: { n: 'Sinh viên 1', look: { h: .97, w: .92, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#e0dcd4', topT: 'tee', pat: 'print:#2f74a8', pants: '#2a3a5a', shoes: '#f2ede0', acc: ['glasses'], layer: [] } },
    sv2: { n: 'Sinh viên 2', look: { h: 1.0, w: 1.0, skin: '#c98f5a', hair: '#2a1c14', hs: 'short', top: '#6f8f5a', topT: 'tee', pants: '#3a3a40', shoes: '#5a5048', acc: [], layer: ['flip'] } },
    xoi: { n: 'Bà bán xôi', look: { h: .9, w: 1.05, skin: '#c98f5a', hair: '#3a3a3a', hs: 'bun', top: '#8a5a8a', topT: 'shirt', pants: '#2a2a2e', shoes: '#5a5048', acc: ['nonla'], layer: [], old: 1 } },
    xeom: { n: 'Bác xe ôm', look: { h: 1.0, w: 1.08, skin: '#a8703f', hair: '#2a2a2e', hs: 'buzz', top: '#4f6b8a', topT: 'shirt', pants: '#3a3a40', shoes: '#5a5048', acc: ['helmet:#2f6e9e'], layer: ['rolled'] } },
    be: { n: 'Cậu bé', look: { h: .62, w: .9, skin: '#e0b08a', hair: '#141218', hs: 'short', top: '#e8901c', topT: 'tee', pants: '#2f6e9e', shoes: '#f2ede0', acc: [], layer: ['flip'], kid: 1 } },
    tiem: { n: 'Ông chủ tiệm sửa xe đầu ngõ', look: { h: .98, w: 1.12, skin: '#a8703f', hair: '#3a3a3a', hs: 'bald', top: '#5a5a50', topT: 'tank', pants: '#2a3a5a', shoes: '#141218', acc: [], layer: [] } },
  },
  nguoi: [
    { id: 'nga', x: -14.4, z: -10.6, h: 160, noi: ['Có trầy xước gì thì cứ ghé, chị băng cho.', 'Trạm có mỗi chị thôi.'] },
    { id: 'cohanh', x: -1.25, z: -0.45, h: 60, noi: ['Hai đứa ngồi đi. Trà đá hai cốc, hướng dương cô mời.', 'Lại cái quảng cáo này. Ngày chiếu chục lần, cô thuộc cả bài nhạc rồi.'], sau: { 'tra-da': ['Đi sớm về sớm nhá!', 'Tìm được bạn thì đưa nó về đây, cô cho ở trọ… miễn là khu trọ còn.'] } },
    { id: 'toan', x: -1.3, z: 3.0, h: 90, ngoi: 1, noi: ['Công ty này mới nổi được hai năm nay thôi. Trước đấy chẳng ai nghe tên.'], sau: { 'tra-da': ['Có chuyện gì thì báo công an xã ở đấy, đừng tự làm liều.'] } },
    { id: 'khai', x: 0, z: 39.5, h: 180, den: 'ti-thi', noi: ['Ra sân bóng khu trọ, đấu lại một trận. Giao hữu thôi. Thua thì đừng khóc.', 'Vai tao lành lâu rồi. Cái tự ái thì chưa.'] },
    { id: 'khai', x: -0.6, z: 1.15, h: 180, khi: 'ti-thi', den: 'tra-da', ngoi: 1, noi: ['Ngồi đi. Trà đá cô Hạnh ngon nhất phường.'] },
    { id: 'khai', x: 2.0, z: 9.2, h: 270, khi: 'tra-da', noi: ['Đi một mình thì mày ngu. Tao đi.', 'Con Dream của tao còn chạy tốt hơn con Wave của mày.'] },
    { id: 'sv1', x: -5.6, z: 36, h: 90, den: 'ti-thi', noi: ['Ê ê, có đánh nhau kìa!'] },
    { id: 'sv2', x: -5.6, z: 38.5, h: 90, den: 'ti-thi', noi: ['Giao hữu, giao hữu! Đứa nào thắng tao mời… à tao hết tiền rồi.'] },
    { id: 'sv1', x: -1.3, z: 6.8, h: 90, khi: 'ti-thi', noi: ['Khu trọ cô Hạnh rẻ nhất phường đấy, phá thì bọn em ra gầm cầu ở.', 'Đất Vàng ấy ạ? Phòng cháu có hai đứa đăng ký rồi.'] },
    { id: 'xoi', viec: 'xep', x: 15.2, z: 2.6, h: 0, noi: ['Áo đen dán giấy suốt. Hỏi ai ký thì không ai biết.'] },
    { id: 'xeom', x: -2.8, z: -2.9, h: 160, noi: ['Bến Đò à? Cứ quốc lộ đi thẳng, thấy đồng lúa thì rẽ theo sông.'] },
    { id: 'be', viec: 'nhay', x: 3.4, z: 34.5, h: 200, noi: ['Anh là Bá Vương thật à? Anh trai em bảo hồi đó anh đánh cả trường Hắc Long.'] },
    { id: 'tiem', viec: 'sua', x: -5.0, z: -1.6, h: 90, noi: ['Bugi đen sì rồi. Cháu lau giúp chú cái tủ kính, chú thay cho cái bugi mới.'], sau: { bugi: ['Bugi mới rồi đấy. Lần này đạp một phát là nổ.'] } },
    // dân đang làm việc (viec: VIEC trong canh/play.js; di: đi vòng qua các điểm)
    { id: 'baquet', ten: 'Bà quét hẻm', dan: 3, viec: 'quet', x: .7, z: 15, h: 0, di: [[.7, 15], [.7, 21], [-.6, 24], [-.6, 17]], toc: .35, nghi: 5, noi: ['Lá ở đâu ra mà lắm thế, cả hẻm có cái cây nào đâu.', 'Đi đứng cẩn thận, bà vừa quét xong.'] },
    { id: 'phoido', ten: 'Chị phòng 12', dan: 6, viec: 'phoi', x: -1.0, z: 28, h: 180, noi: ['Nắng thế này phơi hai tiếng là khô.', 'Đừng chạy qua dây phơi nhé em, áo trắng đấy.'] },
    { id: 'tuoicay', ten: 'Chú phòng 3', dan: 1, viec: 'tuoi', x: .9, z: 16.1, h: 90, noi: ['Cây trong hẻm mà không tưới là chết héo trong ba ngày.'] },
    { id: 'banrau', ten: 'Cô bán rau', dan: 4, viec: 'xep', x: 17.7, z: -.4, h: 0, noi: ['Rau sáng nay mới hái ở ngoại thành lên đấy.'] },
    { id: 'banca', ten: 'Bác hàng cá', dan: 2, viec: 'quat', ngoi: 1, x: 27.6, z: -.4, h: 0, noi: ['Nóng quá, quạt không kịp.', 'Cá này sáng nay còn bơi.'] },
    { id: 'chobe', ten: 'Bé đá cầu', look: { h: .58, w: .9, skin: '#d8a070', hair: '#2a1c14', hs: 'pony', top: '#e85a8a', topT: 'tee', pants: '#3a3a40', shoes: '#f2ede0', acc: [], layer: [], kid: 1 }, viec: 'nhay', x: -3.6, z: 39.6, h: 120, noi: ['Anh đá cầu với em không?'] },
  ],
  // người qua lại: đi theo các đường vòng; xe máy chạy 2 làn đường lớn
  qua: [
    [[-20, -2.9], [10, -2.9]],
    [[0, -2], [0, 30]],
    [[14, 3.5], [28, 3.5], [28, -1.5], [14, -1.5]],
    [[13, 9.8], [30, 9.8]],
    [[-1.2, 20], [1.2, 30], [-1.2, 14]],
  ],
  xe: [['wave', -5.2], ['dream', -8.6], ['xemay', -5.4], ['wave', -8.8]],
};
