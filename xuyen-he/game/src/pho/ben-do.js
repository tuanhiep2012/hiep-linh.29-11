/* 🚶 Làng Bến Đò – bản đồ đi bộ (chặng 1). Toạ độ như bộ cảnh lang_ben_do (src/canh/bo-canh.js):
   đường đất dọc x ở z = 0 (vào từ tây x ≈ −42, bến sông x ≈ 25), lõi làng phía bắc (z âm), đồng lúa phía nam, bãi bồi x 12–26, z 9–34.
   Thứ tự: cắt cảnh đến làng (tự chạy) → gốc gạo gặp Khoa → việc vặt xả bình xăng → quán chè Bà Sáu. Phần sau (Hùng, Đại, Tèo…) làm tiếp. */
const LANG = (o) => ({ h: 1.0, w: 1.0, skin: '#b8804a', hair: '#2a2a2e', hs: 'short', top: '#6f8f5a', topT: 'shirt', pants: '#3a3a40', shoes: '#5a5048', acc: [], layer: [], ...o });
export default {
  ten: 'Làng Bến Đò',
  bo: 'lang_ben_do',
  troi: 'chieu',
  anh: ['ket-lang', -12.8, -3],   // chơi tự do: điểm "Chụp lại ảnh vùng" (cảnh, x, z)
  canCu: [{ x: 20.6, z: 14, ten: 'Lửa trại bờ sông', khi: 'cam-trai' }],   // căn cứ: lưu game, nghỉ (40 nộ trận sau), đổi chiêu
  tiem: { nguoi: 'ongbay', ai: 'Ông Bảy', khi: 'ong-bay', noi: 'Xe kêu thì mang ra. Gạo, xôi, cá… cái gì ăn được ông nhận hết.' },
  tram: [{ ten: 'Trạm y tế xã', x: 9.4, z: -3.6, ai: 'Cô Mận', noi: 'Lại sứt đầu à? Ngồi xuống.', khi: 'cu-do-tram' }],   // trạm y tế: bấm E nhận băng gạc
  phong: [-39, 0, 90],
  thuTuong: [-10, 0, 0, 1],   // bot: đi thẳng xuống ruộng phải bị chặn ở mép đường
  het: '<b>Hết Chặng 1 – Làng Bến Đò</b><br><i>Đi Đường 2 lên Bản Mây (điểm ở bến đò). Đi dạo tuỳ thích</i>',
  // vùng đi được (x0, z0, x1, z1)
  dat: [
    [-42, -1.7, 25.4, 1.7],      // đường đất
    [25, -0.8, 29.4, 0.8],       // cầu bến đò
    [-41, -6.6, -29.6, -1.5],    // sân nhà ông ngoại Khoa
    [-27, -5.0, -21, -1.5],      // trước tiệm ông Bảy
    [-29.6, -6.2, -18, -1.5],    // nền đất trước dãy nhà: nối sân ông ngoại – tiệm ông Bảy – sân đình (trước đây hở khe thành tường ẩn)
    [-18, -5.9, -2.4, -1.5],     // sân đình + quán chè Bà Sáu
    [-36, 1.5, -29.6, 6],        // bãi cỏ gốc gạo
    [9.8, 1.5, 12.6, 10.6],      // lối đất ra bãi bồi (chồng lên bãi bồi 1,6 m cho dễ đi)
    [11, 9, 26, 34],             // bãi bồi
    [-7.2, 1.5, -5.6, 17.8],     // bờ ruộng xuống ruộng Hùng kéo cày
    [-11.4, 17.2, -1.4, 18.2],   // bờ ngang trước ruộng bùn
    [-21.6, 1.5, -20, 6.4],      // bờ ruộng xuống ruộng gặt
    [-27.8, 6.2, -12.4, 15.8],   // ruộng gặt – Đại chăn vịt (chuồng tre ở góc tây)
    [1.6, -6.4, 14.4, -1.5],     // sân trụ sở xã + trạm y tế xã
  ],
  chan: [
    [19.8,21.15,.12],   // cột đèn lều công ty
    [-35.8, -6.4, .12], [-33.4, -6.4, .12], [-1, -6.2, .12], [1.8, -6.2, .12],   // cột dây phơi
    [-32.8, 3.6, .75], [-31.6, 2.3, .3], [-31.6, -6, 1.2],                 // gốc gạo, rễ, đống rơm
    [-25.8, -4.8, .15], [-22.2, -4.8, .15], [-22.7, -5.7, .45],             // cột + lốp tiệm ông Bảy
    [-7, -4.5, .12], [-4, -4.5, .12], [-7, -2.3, .12], [-4, -2.3, .12], [-4.3, -5.6, .35],   // cột quán, chum
    [-20, -2.4, .2], [-2, -2.4, .2], [14, -2.4, .2],                        // cột điện
    [17.5, 19, 1.4], [22, 23.5, 1.4], [16.44, 16.12, .15], [13.96, 16.88, .15], [25.2, 27.51, .15], [22.8, 26.49, .15],   // lều; 2 cột mỗi băng rôn công ty (giữa đi lọt – trước đây chắn tròn giữa = tường ẩn)
    [-40.2, -3.4, .75], [29, .55, .4], [-15.2, -4.8, .4],                   // giếng nhà ông ngoại, ông câu cá đầu cầu, cô phơi thóc
  ],
  chanHop: [
    [21.25,31.45,23.95,34.15], [6.1,6.1,9.1,8.7], [10.9,13.25,12.3,13.95], [20.1,17.85,21.1,18.55], [22.9,18.35,24.7,18.85], [15.3,22.75,17.1,23.25], [19.4,30.5,20.2,31.1],   // bãi bồi: chuồng tạm, nhà anh Lợi, đò úp, máy phát, bao xi măng, bàn bài[-41.6, -1.95, -40.0, -1.55], [-36.8, -1.95, -33.0, -1.55], [-33.35, -3.75, -30.25, -3.45],   // + dây phơi giữa sân   // rào dâm bụt + trụ cổng nhà ông ngoại (lang-que.js)
    [-39.8, -6.9, -37.4, -4.7], [-6.7, -3.55, -4.9, -2.65], [-6.6, -2.3, -5.0, -2.0], [-17.3, -11.2, -8.3, -5.75],
    [-27.55, 11.9, -24.5, 12.1], [-27.55, 14.9, -24.5, 15.1], [-27.6, 11.9, -27.4, 15.1]],   // rào chuồng vịt (mở phía đông)   // kho thóc, chõng, ghế băng, nền đình
  diem: [
    { id: 'den-lang', ten: 'Đến Làng Bến Đò', o: 'bến sông', x: 23.4, z: 0.4, mo: 'canh=den-lang', tudong: 1 },
    { id: 'gap-khoa', ten: 'Gốc gạo đầu làng', o: 'gốc gạo đầu làng (phía tây)', x: -30.6, z: 0.9, mo: 'canh=gap-khoa' },
    { id: 'xa-xang', ten: 'Sửa con Wave: xả bình xăng', o: 'Khoa ở gốc gạo', x: -31.4, z: -0.6, viec: {
      ten: 'Xả bình xăng, khuân thóc đổi can xăng mới',
      truoc: [['Khoa', 'Nhà ông ngoại tớ ngay sau lưng đây, trong kho có can xăng mới. Cậu khuân giúp tớ ba bao thóc vào kho, tớ đổi can xăng cho.'],
        ['Phong', 'Được. Xả bình trước đã.']],
      cho: [
        { x: -30.6, z: -0.5, ten: 'Xả bình xăng có nước', giu: 2.2, ve: { loai: 'xa', p: [-30.6, .04, 0.3] } },
        ...[[-33.4, -4.4], [-34.4, -4.0], [-35.4, -4.5]].map(([x, z], i) => ({ x, z: z + .65, ten: 'Khuân bao thóc vào kho', giu: 1.3, ve: { loai: 'bao', p: [x, 0, z], den: [-37.2, .18 + i * .36, -5.4] } })),
      ],
      sau: [['Khoa', 'Can xăng đây. Xăng mới, can mới, không có giọt nước nào.', 'đưa can xăng'],
        ['Phong', 'Đổ vào rồi. Đạp thử nhé.'],
        ['Khải', 'Một phát nổ luôn. Có thằng đọc sách đi cùng cũng được việc.']],
      goi: 'Đổ xăng mới – con Wave nổ máy',
    } },
    { id: 'ba-sau', ten: 'Quán nước chè Bà Sáu', o: 'quán chè đầu đình', x: -5.6, z: -1.3, mo: 'canh=ba-sau' },
    { id: 'hung-cay', ten: 'Thằng kéo cày bằng vai', o: 'ruộng bùn phía nam đường', x: -6.4, z: 16.4, mo: 'canh=hung-cay' },
    { id: 'chuong-trau', ten: 'Lấy trâu về cho Hùng', o: 'chuồng tạm sau bãi bồi', x: 19.6, z: 31.6, mo: 'canh=truoc-chuong-trau' },
    { id: 'lua-vit', ten: 'Gã đội nón rách ở ruộng gặt', o: 'Đại ở bờ ruộng gặt', x: -13.4, z: 8.6, viec: {
      ten: 'Lùa vịt cho Đại',
      truoc: [
        ['Đại', 'Ê. Đuổi vịt tao thì đuổi luôn vào chuồng giùm.', 'ngáp'],
        ['Đại', '…Cái khăn đỏ trên trán kia. Thằng Bá Vương?'],
        ['Phong', 'Anh Đại?'],
        ['Đại', 'Anh anh cái gì. Ra trường rồi, mày tao cho nhanh. Năm ngoái mày bảo "năm nay anh tốt nghiệp nhé, tôi tiễn". Mày tiễn thật. Tao ra trường thật.', 'đứng dậy, phủi đít'],
        ['Khoa', 'Anh Đại 12C! Anh ở làng này à?'],
        ['Đại', 'Thằng Kính. Vẫn chưa vỡ kính à? Quê tao đây. Tao với thằng Hùng tắm chung một con mương từ bé.'],
        ['Hùng', 'Thằng Đại học trên phố, Tết mới về. Về là ăn hết xôi nhà tao.'],
        ['Khải', 'Hoá ra là người quen. Tao tưởng có mỗi tao bị thằng này đánh.'],
        ['Đại', 'Cả trường Hắc Long bị nó đánh. Mày xếp hàng sau.'],
        ['Đại', 'Thôi. Bọn mày đuổi được hai thằng kia thì giúp tao lùa vịt nốt. Ba mươi con. Thiếu một con là chủ trừ tiền.'],
      ],
      // đàn vịt trong ruộng gặt; chuồng tre [x0, z0, x1, z1] mở phía đông; sinh = vùng vịt đứng lúc đầu
      vit: { n: 30, giay: 90, vung: [-27.8, 6.2, -12.4, 15.8], chuong: [-27.5, 12, -24.5, 15], sinh: [-21, 7, -14, 14.5],
        thieu: [['Đại', 'Thiếu mấy con rồi. Thôi, tối nó tự mò về. Vịt làng này khôn hơn người.']], bo: 3 },
      cho: [],
      sau: [
        ['Đại', 'Đủ ba mươi. Ba mươi mốt. Ơ, con nào lạ thế này?'],
        ['Hùng', 'Vịt nhà bà Sáu đấy.'],
        ['Đại', 'Thế trả bà. Mà thằng Bá Vương về tận đây làm gì? Có đánh nhau à?'],
        ['Phong', 'Thằng Tùng mất tích. Bọn công ty đất giữ nó.'],
        ['Đại', '…Thằng Tùng béo? Thằng hay cho tao chép bài hồi tao ngồi lớp 12 năm thứ ba ấy à?', 'hết ngáp'],
        ['Đại', 'Nó cho tao chép bài cả năm, không lấy của tao cái gì. Chăn vịt chán bỏ xừ. Tao đi.', 'cắm sào xuống ruộng'],
        ['Khải', 'Có đánh nhau đấy. Nhiều là đằng khác.'],
        ['Đại', 'Thế càng tốt. Đánh xong cho tao ngủ là được.'],
        ['Đại', 'Hồi ở trường, thằng Hùng Sẹo 11A bảo tao là "cái khiên thịt". Giờ nó đi làm bảo vệ siêu thị rồi, còn tao vẫn là khiên. Đời công bằng thật.', 'trèo lên thùng ba gác'],
      ],
      goi: 'Đại "Lưu Ban" nhập đoàn',
    } },
    { id: 'giu-quan', ten: 'Tiếng đổ vỡ ở quán chè', o: 'quán chè Bà Sáu (tối)', x: -5.6, z: -1.3, mo: 'canh=truoc-giu-quan' },
    { id: 'bai-boi', ten: 'Trai làng bên vây nhà anh Lợi', o: 'đầu bãi bồi', x: 11.2, z: 8.6, mo: 'canh=truoc-bai-boi' },
    { id: 'do-ngang', ten: 'Học chiêu Đò Ngang với Tèo', o: 'bãi bồi', x: 14.2, z: 12.4, mo: 'canh=truoc-do-ngang', neuCo: 'hoc_do_ngang' },
    { id: 'nho-teo', ten: 'Nhờ Tèo dạy cú quét', o: 'Tèo ở bãi bồi', x: 14.2, z: 14.4, mo: 'canh=truoc-do-ngang', phu: 1, truoc: 'bai-boi', khongCo: 'hoc_do_ngang' },   // lỡ không xin học sau trận bãi bồi: vẫn học được
    // nhiệm vụ phụ (phu) – "Cụ Đồ say nắng": cõng cụ từ bờ ruộng về trạm y tế xã (đi chậm, chạy thì cụ lả)
    { id: 'cu-do', ten: 'Cụ Đồ say nắng', o: 'bờ ruộng phía nam đường', x: -6.4, z: 7.4, mo: 'canh=cu-do-nang', phu: 1, truoc: 'ba-sau' },
    { id: 'cu-do-tram', ten: 'Cõng Cụ Đồ về trạm y tế xã', o: 'trạm y tế xã (phía bắc đường)', x: 11.4, z: -5.2, mo: 'canh=cu-do-tram', phu: 1, truoc: 'cu-do', cong: { ai: 'cudo', dung: 'Cụ lả đi – dừng lại cho cụ uống nước từng ngụm…' } },
    // nhiệm vụ phụ – "Ai đốt rơm?": anh Lành ở trụ sở xã → hỏi 4 nhà bị cháy + nhặt can dầu (việc vặt) → Bà Sáu làm chứng (Quý mến ≥ 60)
    { id: 'dot-rom', ten: 'Anh Lành – ai đốt rơm?', o: 'trụ sở xã', x: 5, z: -5.4, mo: 'canh=dot-rom-lanh', phu: 1, truoc: 'ba-sau' },
    { id: 'hoi-nha', ten: 'Hỏi bốn nhà bị cháy rơm', o: 'anh Lành ở trụ sở xã', x: 4.2, z: -4.4, phu: 1, truoc: 'dot-rom', viec: {
      ten: 'Hỏi 4 nhà bị cháy rơm, theo vết dầu tìm chứng cứ',
      truoc: [['Anh Lành', 'Bác Tình ở cạnh tiệm ông Bảy, chị Hoa với cụ Đồ ở xóm đình, anh Lợi ở đầu bãi bồi. Hỏi thôi nhé.'], ['Khoa', 'Ai thấy gì thì ghi lại. Tớ có sổ.']],
      cho: [
        { x: -25.4, z: -3.2, ten: 'Hỏi bác Tình', giu: 1.2, noi: 'Bác Tình: "Cháy thì cháy, rơm ấy mà…" – rồi: "Bác nghe tiếng xe máy, đèn tắt, chạy về phía bãi bồi."' },
        { x: -9, z: -2.2, ten: 'Hỏi chị Hoa', giu: 1.2, noi: 'Chị Hoa: "Sáng ra em thấy vết dầu nhớt dọc bờ ruộng. Đừng nói em kể nhá."' },
        { x: -15.6, z: -2.2, ten: 'Hỏi cụ Đồ', giu: 1.2, noi: 'Cụ Đồ: "Cụ nhìn thấy cái can màu xanh. Mắt cụ kém chứ chưa mù."' },
        { x: 11.2, z: 5.4, ten: 'Hỏi anh Lợi', giu: 1.2, noi: 'Anh Lợi: "Đi đi! Hỏi nữa là nhà tôi cháy nốt!" – đóng sầm cửa.' },
        { x: 19.2, z: 30.2, ten: 'Theo vết dầu – nhặt can dầu xanh', giu: 1.6, noi: 'Can dầu xanh, in số lô.' },
      ],
      sau: [['Khoa', 'Can này có in số lô. Số lô của kho công ty. Tớ thề là bọn này chưa bao giờ học cách giấu đồ.'],
        ['Anh Lành', 'Một cái can. Giờ cần một người dám đứng ra làm chứng.'], ['Phong', 'Cháu nghĩ cả làng này, chỉ Bà Sáu là dám.']],
      do: { can_dau: 1 }, goi: 'Có can dầu – tìm người làm chứng',
    } },
    { id: 'ba-sau-chung', ten: 'Bà Sáu làm chứng', o: 'quán chè Bà Sáu', x: -4.4, z: -1.2, mo: 'canh=dot-rom-chung', phu: 1, truoc: 'hoi-nha', qm: 60 },
    { id: 'ong-bay', ten: 'Tiệm sửa xe ông Bảy', o: 'tiệm sửa xe cuối xóm', x: -23.6, z: -2.4, mo: 'canh=ong-bay' },
    { id: 'cai-luc', ten: 'Lều công ty – Cai Lực', o: 'lều công ty giữa bãi bồi', x: 19.8, z: 21.2, mo: 'canh=truoc-cai-luc' },
    { id: 'bo-song', ten: 'Cột mốc bờ sông', o: 'cột mốc BẾN ĐÒ', x: 23.4, z: 1.0, mo: 'canh=bo-song' },
    { id: 'cam-trai', ten: 'Đốt lửa trại bờ sông', o: 'bãi bồi sát sông', x: 22.4, z: 12.2, mo: 'canh=cam-trai' },
    { id: 'cuoc-goi', ten: 'Một cuộc gọi', o: '', x: 22.4, z: 12.2, mo: 'canh=cuoc-goi', tudong: true },
    { id: 'roi-lang', ten: 'Lên xe rời làng', o: 'bến đò', x: 17.4, z: 1.2, mo: 'canh=roi-lang' },
    { id: 'duong-2', ten: 'Đường 2: Làng → Bản Mây', o: 'xe đã nổ máy ở bến đò', x: 15.6, z: 1.0, mo: 'duong=duong-2', tudong: 1, sang: 'ban-may' },
  ],
  // xe của Phong và Khải: ở bến khi vừa tới, ở gốc gạo sau khi chết máy
  dung: [
    { loai: 'wave', x: 21.4, z: 0.6, h: 90, den: 'gap-khoa' }, { loai: 'dream', x: 19.8, z: -0.7, h: 90, den: 'gap-khoa' },
    { loai: 'wave', x: -30.6, z: 0.5, h: 270, khi: 'gap-khoa' }, { loai: 'dream', x: -29.2, z: -0.5, h: 270, khi: 'gap-khoa' },
  ],
  phu: {
    hoa: { n: 'Chị Hoa', look: LANG({ skin: '#c98f5a', hs: 'long', top: '#c8506a', acc: ['nonla'] }) },
    tinh: { n: 'Bác Tình', look: LANG({ skin: '#a8703f', top: '#7a6a5a', old: 1 }) },
    loi: { n: 'Anh Lợi', look: LANG({ skin: '#a8703f', top: '#4a5a3a', hs: 'buzz' }) },
    bacnong: { n: 'Bác nông dân', look: LANG({ skin: '#a8703f', top: '#4f6b8a', acc: ['nonla'], old: 1 }) },
    chicay: { n: 'Chị đi cấy về', look: LANG({ skin: '#c98f5a', hs: 'bun', top: '#c87a3a', pants: '#2a2a2e', acc: ['nonla'] }) },
  },
  nguoi: [
    { id: 'cudo', x: -6.9, z: 8.6, h: 0, ngoi: 1, khi: 'ba-sau', den: 'cu-do', noi: ['…Nóng… nóng quá…'] },
    { id: 'hoa', x: -5.6, z: 9.2, h: 200, khi: 'ba-sau', den: 'cu-do', noi: ['Các em ơi! Cụ Đồ say nắng rồi! Em cõng không nổi!'] },
    { id: 'man', x: 12.6, z: -5.2, h: 180, noi: ['Lại sứt đầu à? Ngồi xuống.', 'Uống nước vào. Nắng thế này mà đánh nhau thì say nắng trước khi thắng.'], sau: { 'cai-luc': ['Cả lều công ty vào đây băng bó. Cô băng hết, rồi gọi anh Lành sang đón.'] } },
    { id: 'cudo', x: -15.6, z: -3.4, h: 180, ngoi: 1, khi: 'cu-do-tram', noi: ['Phố về mà lưng khoẻ ra phết.', 'Mắt cụ kém chứ chưa mù.'] },
    { id: 'lanh', x: 3.6, z: -5.6, h: 160, noi: ['Cả xã có mỗi anh. Ba đêm cháy ba đống rơm.', 'Có người dám nói thì anh làm được.'], sau: { 'ba-sau-chung': ['Có người dám nói, có can dầu. Anh gọi nó lên xã rồi.'] } },
    { id: 'tinh', x: -25.4, z: -4.2, h: 180, khi: 'dot-rom', noi: ['Cháy thì cháy, rơm ấy mà, không sao.'] },
    { id: 'hoa', x: -9, z: -3.4, h: 180, khi: 'cu-do', noi: ['Em không biết gì đâu, em đi ngủ sớm.', 'Cảm ơn các em hôm cõng cụ.'] },
    { id: 'loi', x: 11.2, z: 6.6, h: 180, khi: 'dot-rom', noi: ['Đi đi! Hỏi nữa là nhà tôi cháy nốt!'] },
    { id: 'khai', x: 21.2, z: -1.4, h: 270, khi: 'den-lang', den: 'gap-khoa', noi: ['Còn kia là ai thì khỏi đoán.', 'Vậy là nó đứng đúng chỗ này. Chín ngày trước.'] },
    { id: 'khai', x: -28.6, z: -1.2, h: 250, khi: 'gap-khoa', noi: ['Ba phát chưa đủ, giờ đòi bốn.'], sau: { 'xa-xang': ['Một phát nổ luôn. Có thằng đọc sách đi cùng cũng được việc.'] } },
    { id: 'khoa', x: -31.9, z: -1.1, h: 160, khi: 'gap-khoa', noi: ['Can để lâu trong kho thì đọng nước. Hiểu rồi. Xả bình đi rồi đổ xăng mới.'], sau: { 'xa-xang': ['Nhưng Bà Sáu đầu đình thì biết hết mọi chuyện. Cả chuyện nhà tớ có mấy con gà.'] } },
    { id: 'basau', x: -7.0, z: -3.6, h: 110, sau: { 'hoi-nha': ['Bà già rồi cháu ạ. Bà sợ cháy quán. Để bà nghĩ đã.'], 'ba-sau-chung': ['Bà làm chứng rồi. Bà không sợ nữa.'] }, noi: ['Uống chè không cháu?', 'Ông Bảy thợ xe ở cuối xóm, xe hỏng thì ra đấy.', 'Thằng Hùng nhà bên kéo cày thay trâu đấy, khổ thân nó.'] },
    { id: 'hung', x: -6.4, z: 20.4, h: 180, den: 'hung-cay', noi: ['Bằng vai chứ. Trâu bị bọn công ty dắt đi rồi.'] },
    { id: 'hung', x: -27.6, z: -1.0, h: 120, khi: 'chuong-trau', noi: ['Để tao.', 'Xe kêu lạ, để tao xem.', 'Cái gì đây? À, tao chưa thấy bao giờ.'] },
    { id: 'dai', x: -13.4, z: 9.6, h: 200, ngoi: 1, khi: 'chuong-trau', den: 'lua-vit', noi: ['Ê. Đuổi vịt tao thì đuổi luôn vào chuồng giùm.'] },
    { id: 'dai', x: -26.6, z: 0.9, h: 150, khi: 'lua-vit', noi: ['Tao đói rồi.', 'Cho tao ngủ tí đã.', 'Bơi thi không?'] },
    { id: 'teo', x: 13.2, z: 11.2, h: 200, khi: 'bai-boi', noi: ['Từ giờ bãi bồi là của bọn tao.', 'Đứa nào áo đen bén mảng tới thì xuống sông.'] },
    { id: 'ongbay', viec: 'sua', x: -24, z: -4.4, h: 0, noi: ['Xe kêu thì mang ra.', 'Thằng Hùng vặn ngược ốc lần nữa là ông cho nghỉ việc.'], sau: { 'cai-luc': ['Nghe bảo mấy đứa đánh lão Cai ra trò. Ông mời thay dầu miễn phí.'] } },
    { id: 'bacnong', x: 11.2, z: 3.4, h: 0, noi: ['Biển tôn cắm tận bờ ruộng nhà tôi. Đất của tôi mà tôi phải xin phép bước vào à?'] },
    // dân làng có việc làm (look riêng, không có trong chars-data; ghe: 0 = không tự đặt khúc gỗ)
    { id: 'dan-giat', viec: 'xep', ten: 'Cô Thắm', x: 25.95, z: -2.9, h: 90, ngoi: 1, look: { h: .97, w: 1, skin: '#c98f5a', hair: '#2a2a2e', hs: 'long', top: '#6a8ac8', topT: 'shirt', pants: '#2a2a2e', shoes: '#5a5048', acc: ['nonla'], layer: ['rolled'] },
      noi: ['Nước sông chiều nay trong, giặt sướng tay.', 'Ngày xưa cả xóm ra bến này giặt. Giờ nhà nào cũng máy giặt, còn mỗi cô với cái chậu.', 'Biển tôn kia cắm tới đâu thì cô giặt tới đó.'] },
    { id: 'dan-cau', viec: 'cau', ten: 'Ông Sáng', x: 29, z: .55, h: 90, ngoi: 1, look: { h: .95, w: .95, skin: '#a8703f', hair: '#d8d8d0', hs: 'buzz', top: '#e8e0d0', topT: 'tank', pants: '#3a3a40', shoes: '#5a5048', acc: ['nonla'], layer: ['rolled'] },
      noi: ['Suỵt. Cá đang ăn.', 'Ngồi đây từ trưa được ba con rô. Đủ nồi canh chua.', 'Đò ngang chạy mấy chục năm rồi. Cầu thì người ta hứa mãi.'] },
    { id: 'dan-gat1', viec: 'xep', ten: 'Bác Lụa', x: -2.6, z: 24.2, h: 20, pose: 'cay', look: { h: .96, w: 1, skin: '#a8703f', hair: '#2a2a2e', hs: 'long', top: '#8a5a3a', topT: 'shirt', pants: '#2a2a2e', shoes: '#5a5048', acc: ['nonla'], layer: ['rolled'] }, noi: ['Lúa chín rồi, gặt nhanh kẻo mưa.'] },
    { id: 'dan-gat2', viec: 'xep', ten: 'Chú Tư', x: .8, z: 26.4, h: -30, pose: 'cay', look: { h: 1, w: 1.05, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#4f6b8a', topT: 'shirt', pants: '#3a3a40', shoes: '#5a5048', acc: ['nonla'], layer: ['rolled'] }, noi: ['Năm nay được mùa.'] },
    { id: 'dan-thoc', viec: 'quet', ten: 'Cô Nhài', x: -15.2, z: -4.8, h: 70, pose: 'dat', look: { h: .97, w: 1, skin: '#e0b08a', hair: '#141218', hs: 'long', top: '#d8a040', topT: 'shirt', pants: '#3a3a40', shoes: '#5a5048', acc: ['nonla'], layer: [] },
      noi: ['Nắng thế này phơi hai buổi là thóc khô giòn.', 'Đi đứng cẩn thận, đừng giẫm vào thóc của cô.'] },
    { id: 'dan-che', ten: 'Cụ Bảng', x: -5.8, z: -2.15, h: 180, ngoi: 1, look: { h: .93, w: .95, skin: '#c98f5a', hair: '#e8e8e0', hs: 'short', top: '#c8c0a8', topT: 'shirt', pants: '#3a3a40', shoes: '#5a5048', acc: [], layer: [] },
      noi: ['Chè Bà Sáu đặc thế này, uống một bát là tỉnh cả chiều.', 'Hồi trẻ tôi chèo đò bến này. Giờ chỉ ngồi nhìn.'] },
    { id: 'dan-ga', ten: 'Bà Tám', dan: 3, viec: 'rai', x: -37.4, z: -2.2, h: 200, noi: ['Gà ơi… tục tục tục…', 'Thóc nhà bà phơi được ba nong, gà ăn mất một nong.'] },
    { id: 'dan-cuoc', ten: 'Bác Kha', dan: 2, viec: 'cuoc', x: -17.6, z: 21.6, h: 90, noi: ['Gặt xong phải cày ải ngay, để lâu đất chai.'] },
    { id: 'dan-tre', ten: 'Anh Toàn', dan: 1, viec: 'go', x: -21, z: -5.4, h: 180, noi: ['Đan cái rổ tre mất nửa buổi. Bán thì chẳng được mấy, đổi rau thì được.'] },
    { id: 'dan-ganh', ten: 'Cô Mận', dan: 4, x: -30, z: .9, h: 90, di: [[-30, .9], [-2, .9], [8, -.9], [-34, -.9]], toc: .8, nghi: 3, noi: ['Gánh rau ra bến cho kịp đò chiều.'] },
    { id: 'chicay', x: -14, z: -2.2, h: 180, noi: ['Lúa chín vàng thế này mà công ty bảo sắp san lấp. Gặt kịp không cũng chẳng biết.'] },
  ],
  qua: [[[-40, 0.7], [22, 0.7]], [[-8, -0.6], [-38, -0.6]], [[-16, -3.2], [-4, -3.2]],
    { ten: 'Bé Na', v: 2.2, duong: [[-17, -2.4], [-10.2, -5.2], [-8, -2.6], [-17, -2.4]], look: { h: .62, w: .8, skin: '#e0b08a', hair: '#141218', hs: 'long', top: '#e85a7a', topT: 'tee', pants: '#2a2a2e', shoes: '#c8382a', acc: [], layer: [] } },
    { ten: 'Cu Tí', v: 2.4, duong: [[-16.4, -2.8], [-9.6, -5], [-7.6, -2.2], [-16.4, -2.8]], look: { h: .6, w: .82, skin: '#a8703f', hair: '#141218', hs: 'spiky', top: '#3a8ac8', topT: 'tank', pants: '#2a2a2e', shoes: '#5a5048', acc: [], layer: ['flip'] } }],
  xe: [['xebo', 1.0, 1], ['xedapdien', -1.0, -1]],
  xeX: [-42, 24],
  xeV: 2.2,
};
