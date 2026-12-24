/* 🚶 Bãi Gió – bản đồ đi bộ (chặng 3). Toạ độ như bộ cảnh bai_gio (src/canh/bo-canh.js): biển phía nam (+z),
   đường nhựa z = −6, đê kè z −4.5…−1.5 (bia V (−30, −4.2)), bãi cát tới mép nước z ≈ 15, bến cá x −14…8 (thuyền ông Năm (2, 7)),
   resort đang xây (sảnh (30, −9)), trạm y tế xã (14, −11.5), cầu cảng x = −30 ra biển.
   Thứ tự: đến biển → đê kè (ông già vá lưới) → Minh ở resort (nhập đoàn) → Na ở bến → tay đôi Na trên cát → vá thuyền ông Năm
   → ra khơi (Hải nhập đoàn) → trận cầu cảng lúc triều lên (Long nhập đoàn).
   Việc phụ (sau tay đôi Na): Dòng rút trước resort (kéo thằng Bin vào bờ) → trạm y tế xã (chị Thơm). */
const BIEN = (o) => ({ h: 1.0, w: 1.0, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2f74a8', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: ['flip'], ...o });
export default {
  ten: 'Bãi Gió',
  bo: 'bai_gio',
  troi: 'bien',
  phong: [-40, -6, 90],
  thuTuong: [0, 13, 0, 1],   // bot: đi thẳng xuống biển phải bị chặn ở mép nước
  het: '<b>Hết phần đầu Chặng 3 – Bãi Gió</b><br><i>Long đã nhập đoàn. Ngày hội cá, chợ đêm, lấy ảnh gốc ở resort: đợt sau. Đi dạo tuỳ thích</i>',
  dat: [
    [-46, -7.5, 46, -4.5],       // đường nhựa
    [-44, -4.5, 46, 15],         // đê kè + bãi cát tới mép nước
    [-31.6, 6, -28.4, 30],       // cầu cảng gỗ
    [-18, -13, 8, -7.5],         // lối vào xóm chài
    [22, -10.2, 38, -4.5],       // sân resort
    [11, -10, 17, -7.5],         // sân trạm y tế
  ],
  chan: [
    [-12, 6, 1.7], [-7.5, 8.5, 1.7], [7, 9, 1.7], [-14, 10, 1.7], [2, 7, 1.6],   // thuyền trên bãi
    [-4, 1.2, 1], [-10, 1.5, 1],                                                 // giàn phơi lưới
    [-40, 2, .5], [-22, 1, .5], [-17, 3.5, .5], [12, 1.5, .5], [17, 3, .5], [44, 2, .5],   // dừa
    [-30, -4.2, .7], [-16, 4.5, .8],                                             // bia V, chòi canh
    [-2, 4, .5], [-1.2, 4.6, .5], [5, 4.2, .5],                                  // thùng cá
  ],
  chanHop: [[25.6, .8, 34.4, 5.2]],   // hồ bơi resort đào trên cát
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
    trebien: { n: 'Đứa trẻ trên bãi', look: BIEN({ h: .6, w: .8, top: '#e0b020', topT: 'tee' }) },
  },
  nguoi: [
    { id: 'giavaluoi', x: -28, z: -2.6, h: 250, ngoi: 1, noi: ['Đừng đứng sát mép, sóng chiều hay đánh lên.', 'Lưới rách thì vá. Bến rách thì khó vá lắm.'] },
    { id: 'minh', x: 30, z: -8.6, h: 0, den: 'minh-resort', noi: ['Resort chưa mở cửa đâu ạ. Đặt phòng thì lên mạng…'] },
    { id: 'na', x: -6.4, z: 5.4, h: 20, sau: { 'tay-doi-na': ['Giúp ông Năm đi. Tao nói rồi.', 'Cát ướt chặt hơn. Giờ mày biết rồi đó.'], 'cau-cang': ['Anh em của Long ở lại giữ bến với tao. Tụi bây đi đi.'] }, noi: ['Biến.', 'Tao chọn đứa đầu đinh kia.'] },
    { id: 'tnben', x: -8.4, z: 6.8, h: 40, ngoi: 1, noi: ['Chị Na đánh trên cát chưa thua ai.', 'Thuyền ông Năm là thuyền to nhất bến đó.'] },
    { id: 'ongnam', x: 1, z: 4.6, h: 60, ngoi: 1, noi: ['Thuyền này ông không bán.', '(Ông Năm rít thuốc lào, nhìn lỗ thủng.)'], sau: { 'ra-khoi': ['Sáng nào lặng sóng thì ra đây, ông cho đi kéo lưới.', 'Thằng Hải đi theo tụi bây thì nhớ về.'] } },
    { id: 'hai', x: 4.4, z: 8.4, h: 270, khi: 'va-thuyen', den: 'ra-khoi', noi: ['Tôi chào anh.', 'Gió đổi rồi.'] },
    { id: 'thom', x: 13, z: -8.6, h: 180, khi: 'dong-rut', noi: ['Ngồi yên, nước muối rát chút xíu thôi.', 'Bão về thì trạm đóng ván, ai đau thì gõ cửa sau.'], sau: { 'cau-cang': ['Cả bến nằm kín trạm. Mà đứa nào cũng cười, lạ thiệt.'] } },
    { id: 'chiban', x: -3, z: -8.4, h: 180, noi: ['Cá khô một nắng đây! …Không có tiền à? Đổi chè trên núi cũng được.', 'Resort xây xong là bến này dời đi chỗ khác. Dời đi đâu thì hông ai nói.'] },
    { id: 'trebien', x: -20, z: 11, h: 180, noi: ['Anh ơi, đừng tắm trước resort! Ở đó có xoáy!', 'Anh có biết bơi không?'] },
    { id: 'khai', x: -38, z: -3.4, h: 120, den: 'den-bien', noi: ['Tao đi biển ba lần rồi. Lần này thấy nó to hơn. Chắc tại đi xe máy.'] },
    { id: 'vy', x: -34, z: 9, h: 180, khi: 'den-bien', den: 'minh-resort', noi: ['Nước mặn thật. Tớ tưởng người ta nói đùa.'] },
    { id: 'khoa', x: -36.4, z: -1.8, h: 180, khi: 'den-bien', den: 'minh-resort', noi: ['Tớ không xuống. Biển cũng là một loại độ cao, nhưng nằm ngang.'] },
    { id: 'mai', x: -31, z: 10.6, h: 200, khi: 'den-bien', den: 'minh-resort', noi: ['Đứng yên! Lần này không ai ngố. …Thôi, Đại ngố.'] },
    { id: 'apao', x: -35, z: 14, h: 180, khi: 'den-bien', den: 'ra-khoi', noi: ['…To thế này à.', 'Anh Hải dạy em chèo thúng nhé?'] },
  ],
  qua: [[[-26, -2.6], [10, -2.6]], [[-20, -10], [6, -10]], [[12, 12.6], [40, 12.6]]],
  xe: [['xemay', -6.8, 1], ['xemay', -5.2, -1]],
  xeX: [-46, 46],
  xeV: 6,
};
