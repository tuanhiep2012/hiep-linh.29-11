/* 🚶 Bãi Gió – bản đồ đi bộ (chặng 3). Toạ độ như bộ cảnh bai_gio (src/canh/bo-canh.js): biển phía nam (+z),
   đường nhựa z = −6, đê kè z −4.5…−1.5 (bia V (−30, −4.2)), bãi cát tới mép nước z ≈ 15, bến cá x −14…8 (thuyền ông Năm (2, 7)),
   resort đang xây (sảnh (30, −9)), trạm y tế xã (14, −11.5), cầu cảng x = −30 ra biển.
   Thứ tự: đến biển → đê kè (ông già vá lưới) → Minh ở resort (nhập đoàn) → Na ở bến → tay đôi Na trên cát → vá thuyền ông Năm
   → ra khơi (Hải nhập đoàn) → trận cầu cảng lúc triều lên (Long nhập đoàn).
   Việc phụ (sau tay đôi Na): Dòng rút trước resort (kéo thằng Bin vào bờ) → trạm y tế xã (chị Thơm). */
const BIEN = (o) => ({ h: 1.0, w: 1.0, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2f74a8', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: ['flip'], ...o });
// 4.5 điều tra: hỏi 3 người + xem sổ; mỗi người cần 1 việc nhỏ trước khi mở lời. Có cờ cuu_be_bin: hỏi thằng Bin, không thì bé gái bán ốc.
function dieuTra(id, bin) {
  const be = bin ? { n: 'Thằng Bin', look: { h: .6, w: .8, skin: '#a8703f', top: '#e0b020', topT: 'tee', pants: '#2a3a5a', shorts: true } } : { n: 'Bé gái bán ốc', look: { h: .62, w: .8, skin: '#a8703f', hs: 'bun', top: '#e87a9a', topT: 'tee', pants: '#2a3a5a', shorts: true } };
  return { id, ten: 'Điều tra: hỏi 3 người, xem sổ', o: 'quanh bến cá và vựa cá', x: -31.6, z: -8.4, [bin ? 'neuCo' : 'khongCo']: 'cuu_be_bin', viec: {
    ten: 'Điều tra Sáu Lò',
    truoc: [['Khải', 'Hỏi ba người, xem một cuốn sổ. Ai cũng bắt làm giúp cái gì đó trước rồi mới nói.'], ['Minh', 'Cuốn sổ để em. Ngăn kéo khoá kiểu này mở ba giây.']],
    cho: [
      { x: -12, z: -9.4, ten: 'Đổ 12 khuôn bánh căn với Cô Út', giu: 2.4, noi: 'Cô Út: "Đêm tụi dọn bến tới, cô thấy xe của Sáu Lò đậu sau resort."', ve: { loai: 'hoi', n: 'Cô Út', p: [-12, 0, -10.4], ry: 0, look: { h: .92, hs: 'bun', top: '#e87a9a', acc: ['apron:#f2ede0'] } } },
      { x: -4, z: 3.3, ten: 'Phơi lưới cùng Hải', giu: 2, noi: 'Ông Năm: "Chỗ ông cất lưới chỉ ba người biết: ông, thằng Hải, với thằng Sáu."', ve: { p: [-4, .05, 2.4], ry: 0, s: [1.4, .5] } },
      { x: bin ? -18 : -14, z: bin ? 11.6 : -9.6, ten: bin ? 'Hỏi thằng Bin' : 'Nhặt ốc giùm bé gái', giu: bin ? .8 : 1.8, noi: (bin ? 'Bin' : 'Bé') + ': "Ông Sáu cho con cái diều đứng canh coi khi nào thuyền ông Năm lên bờ."', ve: { loai: 'hoi', ...be, p: bin ? [-18, 0, 12.6] : [-14, 0, -10.6], ry: bin ? 3.14 : 0 } },
      { x: -34.8, z: -9.1, ten: 'Minh mở khoá ngăn kéo', giu: 3, noi: 'Sổ vựa cá, cột "chi khác": mỗi tuần một khoản – "Bà T. – dọn bến".', ve: { p: [-34.8, .05, -9.9], ry: 0, s: [.6, .6] } },
    ],
    sau: [['Khoa', '"Bà T. – dọn bến." Mỗi tuần một lần, từ ba tháng trước.', 'đọc sổ'], ['Na', 'Hai chục năm ông mua cá của ông Năm. Hai chục năm.']],
    co: ['tra_so_vua_ca'], goi: 'Đủ chứng cứ: sổ vựa cá ghi "Bà T. – dọn bến"',
  } };
}
export default {
  ten: 'Bãi Gió',
  bo: 'bai_gio',
  troi: 'bien',
  anh: ['ket-bien', 5.6, 1.6],   // chơi tự do: điểm "Chụp lại ảnh vùng" (cảnh, x, z)
  tiem: { x: -3, z: -3.6, h: 0, ai: 'Bác Tư – vá xe bến cá', noi: 'Gió biển ăn xích lắm. Cá khô, bánh căn đổi được.' },
  tram: [{ ten: 'Trạm y tế xã Bãi Gió', x: 11.4, z: -6.6, ai: 'Chị Thơm', noi: 'Ngồi yên, nước muối rát chút xíu thôi.', khi: 'dong-rut' }],   // trạm y tế: bấm E nhận băng gạc
  phong: [-40, -6, 90],
  thuTuong: [0, 13, 0, 1],   // bot: đi thẳng xuống biển phải bị chặn ở mép nước
  het: '<b>Hết Chặng 3 – Bãi Gió</b><br><i>Đoàn 11 người, 8 xe. Ảnh gốc của Tùng đã trong tay, két hồ sơ ở văn phòng Đất Vàng trên phố. Đồng hồ 3 ngày đang chạy. Đi tiếp ở bản đồ Phố Bách Khoa.</i>',
  dat: [
    [-46, -7.5, 46, -4.5],       // đường nhựa
    [-44, -4.5, 46, 15],         // đê kè + bãi cát tới mép nước
    [-31.6, 6, -28.4, 30],       // cầu cảng gỗ
    [-18, -13, 8, -7.5],         // lối vào xóm chài
    [22, -10.2, 38, -4.5],       // sân resort
    [11, -10, 17, -7.5],         // sân trạm y tế
    [-44, -11.6, -30, -7.5],     // sân vựa cá Sáu Lò
    [41.5, -13.2, 50.5, -7.5],   // sân trụ sở công an xã
  ],
  chan: [
    [-12.52, 4.33, .85], [-12.00, 6.00, .85], [-11.48, 7.67, .85], [-7.15, 6.78, .85], [-7.50, 8.50, .85], [-7.85, 10.22, .85], [6.65, 7.28, .85], [7.00, 9.00, .85], [7.35, 10.72, .85], [-15.72, 9.70, .85], [-14.00, 10.00, .85], [-12.28, 10.30, .85], [1.74, 5.27, .85], [2.00, 7.00, .85], [2.26, 8.73, .85],   // thuyền trên bãi: 3 vòng dọc thân (trước đây 1 vòng giữa → đi lọt mũi/đuôi thuyền)
    [-9, 11.5, .75], [-5, 12.4, .75], [9.5, 11.8, .75], [-36, 14.5, .7], [-34.6, 14.4, .7], [-33.2, 14.5, .7],   // thuyền thúng trên bãi
    [-4, 1.2, 1], [-10, 1.5, 1],                                                 // giàn phơi lưới
    [-40, 2, .5], [-22, 1, .5], [-17, 3.5, .5], [12, 1.5, .5], [17, 3, .5], [44, 2, .5],   // dừa
    [-30, -4.2, .7], [-16, 4.5, .8],                                             // bia V, chòi canh
    [-2, 4, .5], [-1.2, 4.6, .5], [5, 4.2, .5],                                  // thùng cá
    [-41, -10, .6], [-40, -9.4, .6], [-33, -10.2, .6], [-32.2, -9.6, .6], [40.5, -12, .3], [-22, 8, .7],   // thùng đá vựa cá, cột cờ, lửa trại
  ],
  chanHop: [[25.6, .8, 34.4, 5.2]],
  canCu: [{ x: -22, z: 9.6, ten: 'Lửa trại trên bãi', khi: 'dem-bai-bien' }],   // hồ bơi resort đào trên cát
  diem: [
    { id: 'den-bien', ten: 'Đến biển', o: 'bãi cát dưới chân đê (phía tây)', x: -36, z: -2.6, mo: 'canh=den-bien' },
    { id: 'de-ke', ten: 'Đê kè – bia V', o: 'ông già vá lưới cạnh bia', x: -29, z: -3, mo: 'canh=de-ke' },
    { id: 'minh-resort', ten: 'Resort đang xây', o: 'sảnh resort (phía đông bắc)', x: 30, z: -6, mo: 'canh=minh-resort' },
    { id: 'na-ben', ten: 'Bến cá', o: 'bến cá giữa bãi', x: -5, z: 3, mo: 'canh=na-ben' },
    { id: 'tay-doi-na', ten: 'Tay đôi với Na', o: 'bãi cát bến cá', x: -4, z: 10.4, mo: 'tran=tay-doi-na' },
    { id: 'va-thuyen', ten: 'Vá thuyền ông Năm', o: 'thuyền xanh trên con lăn', x: 4, z: 5.2, viec: {
      ten: 'Vá thuyền ông Năm',
      truoc: [['Ông Năm Lưới', 'Bến này ông đánh cá từ hồi tụi bây chưa đẻ. Giờ tụi nó đập thuyền ông giữa ban ngày.'],
        ['Hùng', 'Gỗ còn tốt. Cháu có đồ nghề của Ông Bảy. Vá được.', 'ngồi xổm nhìn lỗ thủng'],
        ['Ông Năm Lưới', 'Ông Bảy nào?'],
        ['Hùng', 'Thợ xe Bến Đò ạ. Ông ấy bảo cái gì cũ thì chăm là đi cả đời.'],
        ['Ông Năm Lưới', '…Ông Bảy đó nói đúng. Vá đi.']],
      cho: [
        { x: 5, z: 4, ten: 'Đưa ván', giu: 1.2, ve: { loai: 'bao', p: [5.6, 0, 3.2], ry: 0, den: [3.4, .1, 5.6] } },
        { x: 4, z: 7, ten: 'Vá lỗ thủng', giu: 2.2, noi: 'Hùng: "Giữ ván. Đóng đinh từ mép vào."', ve: { p: [2.98, .9, 7], ry: 1.571, s: [.8, .8] } },
        { x: 4, z: 8.6, ten: 'Trát nhựa', giu: 1.6, ve: { p: [2.99, .6, 8.2], ry: 1.571, s: [1, .5] } },
      ],
      sau: [['Ông Năm Lưới', 'Thằng Hải, cháu nội ông. Nó hông nói nhiều đâu.'], ['Hải', 'Tôi chào anh.']],
      co: ['va_thuyen'], goi: 'Vá xong thuyền ông Năm',
    } },
    { id: 'ra-khoi', ten: 'Ra khơi với ông Năm', o: 'thuyền ông Năm (mép nước)', x: 3, z: 11.6, mo: 'canh=ra-khoi' },
    { id: 'cau-cang', ten: 'Cầu cảng lúc triều lên', o: 'đầu cầu cảng (phía tây)', x: -30, z: 4.6, mo: 'tran=cau-cang' },
    // việc phụ: dòng rút trước resort → trạm y tế xã
    { id: 'dong-rut', ten: 'Dòng rút trước resort', o: 'bãi tắm trước resort (phía đông)', x: 29, z: 9, phu: 1, neuCo: 'thang_na', viec: {
      ten: 'Cứu thằng Bin khỏi dòng rút',
      truoc: [['Đứa trẻ trên bờ', 'Thằng Bin! Thằng Bin bị cuốn ra ngoài rồi!'],
        ['Hải', 'Dòng rút. Đừng ai bơi thẳng vào. Tôi bơi ngang ra.', 'đã cởi áo'],
        ['Phong', 'Vy, chạy gọi trạm y tế!'], ['Vy', 'Đi rồi!']],
      cho: [
        { x: 26.4, z: 13.6, ten: 'Ném phao cho Hải', giu: 1, ve: { p: [26.4, .05, 14.6], ry: 0, s: [.6, .6] } },
        { x: 30, z: 13.8, ten: 'Kéo dây phao', giu: 2.6, noi: 'Hải ra hiệu. Phong và Hùng kéo đều tay, theo nhịp sóng.', ve: { loai: 'tre', p: [31, 0, 19], ry: 3.1, ao: '#e0b020', den: [29.4, 0, 11.4] } },
      ],
      sau: [['Chị Thơm', 'Đặt nó nằm nghiêng! Tránh ra cho nó thở!'],
        ['Chị Thơm', '…Khóc được là sống rồi. Khóc tiếp đi con.', 'sơ cứu, thằng bé ho ra nước, khóc'],
        ['Chị Thơm', 'Chỗ này trước đâu có xoáy. Từ hồi resort đào cát làm hồ bơi, tháng này là đứa thứ ba.'],
        ['Khoa', 'Họ đào cát ở bãi, dòng nước đổi hướng, rút ra ở chỗ trũng. Tớ đọc rồi.'],
        ['Chị Thơm', 'Em đọc rồi thì viết giùm chị cái giấy, chị gửi lên xã. Chị viết ba lần rồi, hông ai đọc.']],
      co: ['keo_bin'], goi: 'Kéo được thằng Bin vào bờ',
    } },
    { id: 'tram-y-te', ten: 'Trạm y tế xã Bãi Gió', o: 'trạm y tế (bắc đường, giữa xóm và resort)', x: 14, z: -8.4, mo: 'canh=tram-y-te', phu: 1, neuCo: 'keo_bin' },
    // ——— phần sau: Sáu Lò, Đức, Bà Tư Cảng, Tùng, đêm lửa trại, rời Bãi Gió ———
    { id: 'sau-lo', ten: 'Ngư dân vây Na', o: 'trước vựa cá Sáu Lò (phía tây, bắc đường)', x: -34.4, z: -9, mo: 'canh=sau-lo' },
    dieuTra('dieu-tra', true), dieuTra('dieu-tra-2', false),
    { id: 'vua-ca', ten: 'Trận vựa cá', o: 'sân vựa cá Sáu Lò', x: -36, z: -9.6, mo: 'tran=vua-ca' },
    { id: 'duc', ten: 'Trụ sở công an xã', o: 'nhà vôi vàng có cột cờ (phía đông, sau resort)', x: 46, z: -10.6, mo: 'canh=duc' },
    { id: 'ba-tu', ten: 'Resort – Bà Tư Cảng', o: 'cổng chính resort', x: 30, z: -6.4, mo: 'tran=ba-tu' },
    { id: 'may-chu', ten: 'Phòng máy chủ', o: 'tầng hai resort', x: 30, z: -8.8, mo: 'canh=may-chu' },
    { id: 'don-dep', ten: 'Dọn dẹp', o: '', x: 30, z: -7.6, mo: 'canh=don-dep', tudong: true },
    { id: 'gap-tung', ten: 'Gặp Tùng – mười phút', o: 'trụ sở công an xã', x: 46, z: -11.2, mo: 'canh=gap-tung' },
    { id: 'dem-bai-bien', ten: 'Đêm lửa trại', o: 'lửa trại trên bãi (giữa bãi, phía tây)', x: -23.6, z: 6.2, mo: 'canh=dem-bai-bien' },
    { id: 'roi-bai-gio', ten: 'Rời Bãi Gió', o: 'xe dựng ở bến cá', x: -8.6, z: -3.6, mo: 'canh=roi-bai-gio' },
    { id: 'duong-4', ten: 'Đường 4: Bãi Gió → Phố', o: 'xe dựng ở bến cá', x: -8.6, z: -3.6, mo: 'duong=duong-4', tudong: 1, sang: 'pho-dem', buoi: 2 },
    // việc phụ: ra khơi buổi sáng với ông Năm → cá khô (sau khi Hải nhập đoàn)
    { id: 'ra-khoi-sang', ten: 'Ra khơi buổi sáng', o: 'thuyền ông Năm (mép nước)', x: 4.6, z: 10.4, phu: 1, neuCo: 'sau_lo_lo_mat', viec: {
      ten: 'Kéo lưới sáng với ông Năm',
      truoc: [['Ông Năm Lưới', 'Sáng nay biển êm. Đứa nào xuống kéo lưới với ông thằng Hải, ông chia cá khô.'], ['Hải', 'Kéo theo nhịp sóng. Đừng giật.']],
      cho: [
        { x: 1.4, z: 12.6, ten: 'Kéo lưới mép trái', giu: 1.8, ve: { p: [1.4, .05, 13.6], ry: 0, s: [1.2, .5] } },
        { x: 4.6, z: 12.8, ten: 'Kéo lưới giữa', giu: 2.2, noi: 'Hải: "Đều tay. Cá nặng thì lưới nặng."', ve: { p: [4.6, .05, 13.8], ry: 0, s: [1.2, .5] } },
        { x: 7.8, z: 12.6, ten: 'Kéo lưới mép phải', giu: 1.8, ve: { p: [7.8, .05, 13.6], ry: 0, s: [1.2, .5] } },
      ],
      sau: [['Ông Năm Lưới', 'Lưới đầy. Phơi hai nắng là thành cá khô. Cầm lấy, ăn đường.']],
      do: { ca_kho: 2 }, goi: 'Nhận Cá khô ×2 (đổi đồ ở chợ)',
    } },
  ],
  dung: [
    ...[[-36, -7], [-34.6, -7.1], [-33.2, -7]].map(([x, z]) => ({ loai: 'thuyenthung', x, z: z + 21.5, h: 0 })),
    { loai: 'wave', x: -42.4, z: -5, h: 90 }, { loai: 'dream', x: -42.6, z: -6.6, h: 90 }, { loai: 'bagac', x: -44, z: -5.4, h: 90 },
    { loai: 'cub', x: -40.8, z: -7.1, h: 90 }, { loai: 'xedapdien', x: -39.4, z: -7.1, h: 90 }, { loai: 'xeso', x: -38, z: -7.1, h: 90 },
    { loai: 'xega', x: -36.6, z: -7.1, h: 90, khi: 'minh-resort' },
    { loai: 'moto', x: -30, z: -7, h: 90, khi: 'cau-cang' },
  ],
  phu: {
    giavaluoi: { n: 'Ông già vá lưới', look: BIEN({ hair: '#e8e4d8', top: '#4f6b8a', topT: 'ao', old: 1 }) },
    tnben: { n: 'Thanh niên bến cá', look: BIEN({}) },
    chiban: { n: 'Chị bán cá khô', look: BIEN({ hs: 'bun', top: '#e87a9a', topT: 'ao', shorts: false, acc: ['nonla'] }) },
    babanca: { n: 'Bà bán cá', look: BIEN({ hs: 'bun', top: '#4f6b8a', topT: 'ao', shorts: false, acc: ['nonla', 'apron:#2a3a5a'], old: 1 }) },
    trebien: { n: 'Đứa trẻ trên bãi', look: BIEN({ h: .6, w: .8, top: '#e0b020', topT: 'tee' }) },
  },
  nguoi: [
    // dân chài đang làm việc
    { id: 'valuoi', ten: 'Chú Hai Lưới', dan: 2, viec: 'sua', x: -4, z: 2.5, h: 180, noi: ['Lưới rách một lỗ, mất nửa mẻ cá. Vá lưới thì phải kiên nhẫn.'] },
    { id: 'phoica', ten: 'Cô Bảy Khô', dan: 4, viec: 'xep', x: 19.6, z: .4, h: 180, noi: ['Nắng gió thế này, cá phơi hai buổi là được.', 'Mực một nắng thì chiều mới lật.'] },
    { id: 'quet-rs', ten: 'Anh lao công resort', dan: 1, viec: 'quet', x: 26, z: -3.6, h: 90, di: [[26, -3.6], [34, -3.6]], toc: .4, nghi: 5, noi: ['Resort chưa mở mà sếp bắt quét cát ngày ba lần.'] },
    { id: 'tre-bai', ten: 'Thằng Cò', look: { h: .58, w: .85, skin: '#a8703f', hair: '#141218', hs: 'buzz', top: '#e8b030', topT: 'tank', pants: '#2f6eae', shoes: '#a8703f', acc: [], layer: [], kid: 1 }, viec: 'nhay', x: -22, z: 9, h: 90, di: [[-22, 9], [-18, 13], [-26, 13]], toc: 1.8, nghi: 2, noi: ['Anh có biết bơi không? Em bơi ra tới phao kia đấy!'] },

    { id: 'giavaluoi', x: -28, z: -2.6, h: 250, ngoi: 1, sau: { 'ba-tu': ['Cái kè đó V làm đó. Bão năm nay làng hông ướt cái chân.', 'Bên kia đào cát, bên này đắp kè. Ai làm ai phá, dân biết hết.'] }, noi: ['Đừng đứng sát mép, sóng chiều hay đánh lên.', 'Lưới rách thì vá. Bến rách thì khó vá lắm.'] },
    { id: 'minh', x: 30, z: -8.6, h: 0, den: 'minh-resort', noi: ['Resort chưa mở cửa đâu ạ. Đặt phòng thì lên mạng…'] },
    { id: 'na', x: -6.4, z: 5.4, h: 20, sau: { 'tay-doi-na': ['Giúp ông Năm đi. Tao nói rồi.', 'Cát ướt chặt hơn. Giờ mày biết rồi đó.'], 'cau-cang': ['Anh em của Long ở lại giữ bến với tao. Tụi bây đi đi.'] }, noi: ['Biến.', 'Tao chọn đứa đầu đinh kia.'] },
    { id: 'tnben', x: -8.4, z: 6.8, h: 40, ngoi: 1, noi: ['Chị Na đánh trên cát chưa thua ai.', 'Thuyền ông Năm là thuyền to nhất bến đó.'] },
    { id: 'ongnam', x: 1, z: 4.6, h: 60, ngoi: 1, noi: ['Thuyền này ông không bán.', '(Ông Năm rít thuốc lào, nhìn lỗ thủng.)'], sau: { 'ra-khoi': ['Sáng nào lặng sóng thì ra đây, ông cho đi kéo lưới.', 'Thằng Hải đi theo tụi bây thì nhớ về.'], 'vua-ca': ['Hai chục năm… Thằng Sáu nó mua cá ông hai chục năm.', 'Dời bến thì cá nó biết đường nào mà về.'] },
      doi: [{ can: { che: 1 }, ra: { ca_kho: 2 }, lan: 2, noi: 'Chè núi hả? Ông lấy cho bà nhà ông. Cầm xâu cá khô này về.' }] },
    { id: 'hai', x: 4.4, z: 8.4, h: 270, khi: 'va-thuyen', den: 'ra-khoi', noi: ['Tôi chào anh.', 'Gió đổi rồi.'] },
    { id: 'thom', x: 13, z: -8.6, h: 180, khi: 'dong-rut', noi: ['Ngồi yên, nước muối rát chút xíu thôi.', 'Bão về thì trạm đóng ván, ai đau thì gõ cửa sau.'], sau: { 'cau-cang': ['Cả bến nằm kín trạm. Mà đứa nào cũng cười, lạ thiệt.'] } },
    { id: 'chiban', x: -3, z: -8.4, h: 180, noi: ['Cá khô một nắng đây! …Không có tiền à? Đổi chè trên núi cũng được.', 'Resort xây xong là bến này dời đi chỗ khác. Dời đi đâu thì hông ai nói.'],
      sau: { 'sau-lo': ['Trời đất, thằng Sáu! Hai chục năm mua cá của ông Năm!', 'Con Na nó dữ chớ nó hông có bán ai.'], 'vua-ca': ['Sổ sách ghi tay trái, thằng nhỏ đeo kính nó đọc ra hết.'], 'ba-tu': ['Resort dừng rồi! Cần cẩu đứng im cả buổi.', 'Về phố đánh cho xong rồi ra đây ăn ghẹ nghen.'] },
      doi: [{ can: { che: 1 }, ra: { ca_kho: 1 }, lan: 3, noi: 'Chè núi thiệt hả? Đổi xâu cá khô một nắng. Ăn đường nghen.' }] },
    { id: 'cout', x: -10.4, z: -10.6, h: 0, khi: 'sau-lo', noi: ['Bánh căn đây! Đổ bằng lò than mới giòn.', 'Cô làm chứng cho. Cô hông sợ.'], sau: { 'vua-ca': ['Thằng nhỏ mập mập, cười hiền. Thằng ăn trộm hông có cười kiểu đó.'] },
      doi: [{ can: { xoi: 1 }, ra: { banh_can: 2 }, lan: 2, noi: 'Xôi gạo Bến Đò hả? Đổ bánh căn bằng gạo này thì giòn phải biết.' }] },
    { id: 'babanca', x: -6.4, z: -9.4, h: 180, khi: 'sau-lo', noi: ['Cá mới lên đó!', 'Bến này hai chục thuyền, giờ còn chín. Đếm là buồn.'],
      doi: [{ can: { che: 1 }, ra: { ca_tuoi: 1 }, lan: 2, noi: 'Cá mới lên đó. Ăn liền trong ngày nghen, để qua đêm là hông ngon.' }] },
    { id: 'saulo', x: -37, z: -10.6, h: 0, khi: 'cau-cang', den: 'vua-ca', noi: ['Mua cá hả? Vựa tui cá tươi nhất bến.', 'Tụi nhỏ đi xe máy… đi đâu mà xa dữ vậy?'] },
    { id: 'duc', x: 47.4, z: -12.6, h: 270, khi: 'vua-ca', den: 'roi-bai-gio', noi: ['Mang chứng cứ về đây, tao nghe.', 'Đánh đúng người. Đánh sai một đứa là tao còng cả mười một.'], sau: { 'may-chu': ['Ba ngày. Tao đếm từng giờ đấy.'], 'gap-tung': ['Thằng bạn mày ăn hết suất cơm rồi. Nó bảo để dành sức về phố.'] } },
    { id: 'trebien', x: -20, z: 11, h: 180, noi: ['Anh ơi, đừng tắm trước resort! Ở đó có xoáy!', 'Anh có biết bơi không?'], sau: { 'cau-cang': ['Anh Hải bơi nhanh hơn cá!', 'Anh Páo ở núi xuống hả? Núi có sóng hông?', 'Chị chụp hình em đi!'] } },
    { id: 'khai', x: -38, z: -3.4, h: 120, den: 'den-bien', noi: ['Tao đi biển ba lần rồi. Lần này thấy nó to hơn. Chắc tại đi xe máy.'] },
    { id: 'vy', x: -34, z: 9, h: 180, khi: 'den-bien', den: 'minh-resort', noi: ['Nước mặn thật. Tớ tưởng người ta nói đùa.'] },
    { id: 'khoa', x: -36.4, z: -1.8, h: 180, khi: 'den-bien', den: 'minh-resort', noi: ['Tớ không xuống. Biển cũng là một loại độ cao, nhưng nằm ngang.'] },
    { id: 'mai', x: -31, z: 10.6, h: 200, khi: 'den-bien', den: 'minh-resort', noi: ['Đứng yên! Lần này không ai ngố. …Thôi, Đại ngố.'] },
    { id: 'apao', x: -35, z: 13.1, h: 180, khi: 'den-bien', den: 'ra-khoi', noi: ['…To thế này à.', 'Anh Hải dạy em chèo thúng nhé?'] },
  ],
  qua: [[[-26, -2.6], [10, -2.6]], [[-20, -10], [6, -10]], [[12, 12.6], [40, 12.6]]],
  xe: [['xemay', -6.8, 1], ['xemay', -5.2, -1]],
  xeX: [-46, 46],
  xeV: 6,
};
