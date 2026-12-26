/* 🚶 Phố Bách Khoa – Chặng 4 phần đầu (THOAI 5.1 → 5.3). Cùng bộ cảnh hem_pho với khu-tro (o.giaiToa: máy xúc, giấy GIẢI TOẢ).
   ve-pho (tự chạy) → ve-tro (Trang) → boc-giay (việc 6 tờ) → quan → tuan (chọn) → [cho-dem nếu danh_tuan]; phụ: don-hang (nếu hen_tuan).
   Đồng hồ 3 ngày: điểm có buoi = số buổi trôi khi xong. Căn cứ: sân khu trọ (lưu, đổi chiêu). */
const SV = (o) => ({ h: .97, w: .92, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#e0dcd4', topT: 'tee', pants: '#2a3a5a', shoes: '#f2ede0', acc: [], layer: [], ...o });
const giay = (x, z, sd) => ({ x: x - sd * .5, z, ten: 'Bóc giấy, dán thông báo', giu: 1.2, ve: { loai: 'giay', p: [x, 1.4, z], ry: -sd * Math.PI / 2 } });
export default {
  ten: 'Phố Bách Khoa – đêm về',
  bo: 'hem_pho',
  o: { giaiToa: true },
  oKhi: { 'sang-v': { giaiToa: false } },   // sau 5.7: máy xúc bị kéo đi, giấy giải toả bóc hết
  troi: 'hoanghon',
  anh: ['ket-pho', 1.2, 36],   // chơi tự do: điểm "Chụp lại ảnh vùng" (cảnh, x, z)
  tiem: { x: -6, z: -1.6, h: 0, ai: 'Ông chủ tiệm sửa xe đầu ngõ', noi: 'Đêm rồi vẫn mở. Đi đâu mà vội thế?' },
  tram: [{ ten: 'Trạm y tế phường', x: -11, z: -10.1, ai: 'Chị Nga', noi: 'Lại đánh nhau à? Ngồi xuống chị băng.' }],   // trạm y tế: bấm E nhận băng gạc
  phong: [0.4, -2.6, 0],
  het: '<b>— HẾT —</b><br><i>Hè này đánh đúng người. Chơi tự do: đi lại bốn vùng, làm nốt việc nhỏ.</i>',
  dat: [
    [-30, -10.4, 32, -2.3], [-8, -2.6, -2.0, -0.95], [-1.85, -2.4, 1.85, 33.4], [-6.8, 33.2, 6.8, 42.2],
    [12.8, -2.4, 29.8, 8.1], [19.8, 7.6, 22.4, 9.2], [12.8, 8.7, 31.2, 11.3],
  ],
  chan: [[-0.6, 0.5, .75], [-0.6, 3.0, .75], [-1.85, -0.45, .45], [-4.2, -1.95, .45], [-4.2, -1.45, .45], [1.15, 8.9, .9],
    ...[1.4, 5.6].flatMap((z) => [14.4, 17.7, 21, 24.3, 27.6].filter((x) => z < 3 || x !== 21).map((x) => [x, z, 1.05])), [17, 11, .4], [24.5, 11, .4], [20.5, 11, .8], [26.5, 8.9, .6],
    [5.2, -5.4, 2.2]],   // máy xúc đầu hẻm
  chanHop: [[-0.35, 5.33, 1.95, 5.47]],
  canCu: [{ x: 3.6, z: 40.8, ten: 'Sân khu trọ cô Hạnh', khi: 've-tro' }],
  diem: [
    { id: 've-pho', ten: 'Về lại phố', o: '', x: 0.4, z: -2.6, mo: 'canh=ve-pho', tudong: true },
    { id: 've-tro', ten: 'Về khu trọ cô Hạnh', o: 'sân khu trọ cuối hẻm', x: 0, z: 34.4, mo: 'canh=ve-tro', buoi: 1 },
    { id: 'boc-giay', ten: 'Bóc giấy giải toả', o: 'tường hẻm khu trọ', x: 0, z: 31, viec: {
      ten: 'Bóc 6 tờ giải toả, dán thông báo khu trọ',
      truoc: [['Trang', 'Bóc hết. Dán đè lên: "KHU TRỌ KHÔNG KÝ – Mọi người cùng giữ". Giữ lại một tờ có bản đồ cho chị.'], ['Khải', 'Dán thẳng vào. Lệch là Trang ghi sổ.']],
      cho: [giay(-2.02, 2.4, -1), giay(2.02, 6.2, 1), giay(-2.02, 11.4, -1), giay(2.02, 16.6, 1), giay(-2.02, 21.8, -1), giay(2.02, 27, 1)],
      sau: [['Trang', 'Sáu tờ. Tờ này có bản quy hoạch – chị giữ. Ô cam to thế này, chắc có cả hẻm bên kia.'], ['Cô Hạnh', 'Dán thế này thì sáng mai cả phố đọc.']],
      co: ['boc_giay', 'giu_quy_hoach'], qm: 5, goi: 'Dán lại 6 thông báo · Trang giữ bản quy hoạch',
    } },
    { id: 'quan', ten: 'Quân "Shipper"', o: 'đầu hẻm', x: 0.4, z: -1.6, mo: 'canh=quan' },
    { id: 'tuan', ten: 'Tuấn "Chợ Đêm"', o: 'cuối chợ đêm (phía đông)', x: 25.6, z: 3.2, mo: 'canh=tuan', buoi: 1 },
    { id: 'cho-dem', ten: 'Trận chợ đêm', o: 'giữa chợ đêm', x: 21, z: 3.4, mo: 'tran=cho-dem', neuCo: 'danh_tuan' },
    { id: 'dot-nhap', ten: 'Đột nhập văn phòng Khang', o: 'mái tôn khu trọ (đầu hẻm, trèo lên)', x: 1.2, z: 30.6, mo: 'pho=van-phong-khang', buoi: 1 },
    { id: 'chu-toan', ten: 'Chú Toàn', o: 'quán trà đá cô Hạnh', x: 0.6, z: 1.6, mo: 'canh=chu-toan', neuCo: 'ban_sao_khang' },
    { id: 'goi-vien-binh', ten: 'Gọi viện binh', o: 'sân khu trọ', x: 0, z: 36, mo: 'canh=goi-vien-binh', buoi: 1 },
    { id: 'dai-chien', ten: 'Đại chiến khu trọ', o: 'sân khu trọ', x: 0, z: 37.4, mo: 'tran=dai-chien', buoi: 1 },
    { id: 'cung-dem', ten: 'Cùng đêm – Bãi Gió', o: 'sân khu trọ', x: 0, z: 36, mo: 'canh=cung-dem' },
    { id: 'giu-don', ten: 'Đội trưởng Thạch giữ cửa', o: 'sân khu trọ', x: 0, z: 36, mo: 'tran=giu-don' },
    { id: 'tin-bo', ten: 'Tin nhắn của bố Long', o: 'sân khu trọ', x: 0, z: 36, mo: 'canh=tin-bo', noiNhanh: [['Tin nhắn – Bố → Long', 'Bạn của con ở Bãi Gió an toàn. Người của Đất Vàng đến lúc 11 giờ, đội Thạch giữ được.'], ['Phong', '(đọc hai lần) …Bọn nó định đưa thằng Tùng đi thật.'], ['Long', 'Tao nhờ một câu, ông già tao cử cả một đội. Lên toà nhà thôi.']] },
    { id: 'toa-nha', ten: 'Lên toà nhà đang xây', o: 'đầu hẻm (đường lớn)', x: 0.4, z: -2.6, mo: 'pho=toa-nha' },
    { id: 'gap-lai-tung', ten: 'Gặp lại Tùng', o: 'đầu hẻm khu trọ', x: 0.4, z: -1.6, mo: 'canh=gap-lai-tung', buoi: 1 },
    { id: 'bat-xanh', ten: 'Bạt xanh', o: 'sân khu trọ', x: 0, z: 36, mo: 'canh=bat-xanh' },
    { id: 'chuyen-xe', ten: 'Chuyến xe cuối hè', o: 'đầu hẻm – cả đoàn lên xe', x: 0.4, z: -2.6, mo: 'canh=ket-lang' },   // chuỗi cảnh liền: ket-lang → ket-ban → ket-bien → ket-pho → nhap-hoc
    { id: 'don-hang', ten: 'Phụ Tuấn dọn hàng', o: 'cuối chợ đêm', x: 26, z: 4, phu: 1, neuCo: 'hen_tuan', khongCo: 'tuan_ve_phe', viec: {
      ten: 'Phụ dọn chợ một buổi',
      truoc: [['Tuấn', 'Quay lại thật à? Thế thì khuân giùm anh mấy thùng hàng. Đứng xem không thì đừng quay lại.']],
      cho: [
        { x: 16, z: 3.4, ten: 'Khuân thùng hàng', giu: 1.6, ve: { loai: 'bao', p: [16, 0, 2.6], ry: 0, den: [27.4, .1, 6.6] } },
        { x: 23, z: -1.4, ten: 'Gấp ô che sạp', giu: 1.4, ve: { p: [23, .05, -1.8], ry: 0, s: [.8, .8] } },
        { x: 18.6, z: 9.8, ten: 'Đổ rác hẻm sau', giu: 1.2, ve: { p: [18.6, .05, 10.4], ry: 0, s: [.7, .7] } },
      ],
      sau: [['Tuấn', 'Làm được việc. Giờ nói – khu trọ thì liên quan gì đến chợ?'], ['Trang', 'Cùng một ô màu cam. Giai đoạn hai. Sau khu trọ.'], ['Tuấn', '…Tối hôm đó chợ đêm đóng cửa – người của tao ra đường.', 'gập sổ']],
      co: ['tuan_ve_phe'], qm: 5, goi: 'Tuấn về phe · viện binh đợt 4',
    } },
  ],
  phu: {
    sv1: { n: 'Sinh viên khu trọ', look: SV({ acc: ['glasses'] }) },
    sv2: { n: 'Sinh viên năm hai', look: SV({ hs: 'short', top: '#6f8f5a', skin: '#c98f5a' }) },
    nguoicho: { n: 'Chị bán quần áo', look: SV({ hs: 'bun', top: '#e87a9a', topT: 'ao' }) },
    xoi: { n: 'Bà bán xôi', look: { h: .9, w: 1.05, skin: '#c98f5a', hair: '#3a3a3a', hs: 'bun', top: '#8a5a8a', topT: 'shirt', pants: '#2a2a2e', shoes: '#5a5048', acc: ['nonla'], layer: [], old: 1 } },
  },
  nguoi: [
    { id: 'cohanh', x: -1.25, z: -0.45, h: 60, khi: 've-tro', noi: ['Cô không ký. Ai hỏi thì bảo cô không ký.', 'Ăn gì chưa? Cô còn nồi cháo.'], sau: { 'boc-giay': ['Dán thế này thì sáng mai cả phố đọc.'], 'sang-v': ['Đứa nào gỡ băng rôn thì gấp gọn lại! Vải tốt, cô may rèm!'] } },
    { id: 'trang', x: 1.6, z: 38.6, h: 200, khi: 've-tro', den: 'quan',  noi: ['Bảy giờ họp. Ai đến muộn ghi sổ.', 'Mười bốn đứa. Giờ là hai mươi lăm.'] },
    { id: 'khai', x: -1.2, z: 36, h: 30, khi: 've-tro', noi: ['Về phố rồi. Tao vẫn đếm đấy.'] },
    { id: 'sv1', x: -4.8, z: 40.4, h: 90, khi: 've-tro', noi: ['Anh là Bá Vương thật à? Em tưởng chuyện bịa.', 'Phòng em còn cái quạt, ai nóng thì sang.'] },
    { id: 'sv2', x: 1.2, z: 18, h: 270, khi: 'boc-giay', noi: ['Sáng nay em đọc thông báo rồi. Em không về quê nữa.'] },
    { id: 'xoi', x: 15.2, z: 2.6, h: 0, noi: ['Áo đen lại dán giấy. Mà sáng nay giấy của khu trọ đè lên rồi.', 'Thằng Tùng hay mua xôi ở đây. Lâu lắm không thấy.'],
      doi: [{ can: { ca_kho: 1 }, ra: { xoi: 1 }, lan: 2, noi: 'Cá khô biển à? Bà đổi gói xôi. Ăn cho chắc bụng.' }] },
    { id: 'nguoicho', x: 18, z: -1.2, h: 180, noi: ['Anh Tuấn ngồi cuối chợ. Đừng có làm ồn ở sạp chị.'], sau: { 'tuan': ['Anh Tuấn bảo tối đó đóng chợ. Hai chục năm chưa đóng hôm nào.'] } },
    { id: 'tung', x: 1.4, z: 1.2, h: 200, khi: 'gap-lai-tung', noi: ['Mày nợ… à không, tao nợ cả đám này một bữa.', 'Wave của bố mày vẫn nổ ba phát mới nổ à?', 'Cô Hạnh bảo tao ở phòng số 3. Phòng của mày ở cạnh.'] },
    { id: 'khoa', x: -1.2, z: 4.4, h: 90, khi: 'gap-lai-tung', noi: ['Tùng. Tờ rơi cậu cầm hôm đầu hè – tớ đọc kỹ rồi. Lần sau cậu đọc kỹ cùng tớ.', 'Lần sau đọc kỹ rồi chạy nhanh hơn.'] },
    { id: 'mai', x: 1.4, z: 7.6, h: 270, khi: 'gap-lai-tung', noi: ['Tấm của Tùng – nét rồi. Tớ có cả ảnh ngố nhất của Phong.'] },
    { id: 'quan', x: -1.2, z: 10, h: 90, khi: 'sang-v', noi: ['Máy xúc đi rồi! Em giao hàng ba năm, chưa thấy cái xe nào đi nhanh thế!'] },
    { id: 'tuan', x: 27, z: 3, h: 270, ngoi: 1, khi: 'tuan', noi: ['Chợ này ai đánh thắng thì nói.', 'Sổ chỗ ngồi của chợ là anh ghi. Không phải Đất Vàng.'] },
  ],
  qua: [[[-20, -2.9], [10, -2.9]], [[0, -2], [0, 30]], [[14, 3.5], [28, 3.5], [28, -1.5], [14, -1.5]], [[13, 9.8], [30, 9.8]]],
  xe: [['wave', -5.2], ['dream', -8.6], ['xemay', -5.4]],
};
