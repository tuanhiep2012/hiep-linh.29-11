/* 🎬 5.1 Về lại khu trọ cô Hạnh (THOAI.md). Bộ cảnh hem_pho đêm (o.pho: sân bóng cuối hẻm z 33–42), giấy giải toả.
   Trang (phòng số 7) nhập đoàn – cờ trang_nhap_doan. Sau cảnh: họp sân sáng hôm sau (việc bóc giấy trên bản đồ). */
const SV = { h: .97, w: .92, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#e0dcd4', topT: 'tee', pants: '#2a3a5a', shoes: '#f2ede0', acc: ['glasses'], layer: [] };
export default {
  ten: 'Về lại khu trọ',
  bo: 'hem_pho',
  o: { pho: true, giaiToa: true },
  phu: { sv1: { n: 'Sinh viên khu trọ', look: SV } },
  goc: { san: '0,3,30 nhin 0,1.1,38', hanh: '1.6,1.5,35.6 nhin -.6,1.1,38.2', trang: '-1.4,1.6,35.4 nhin 2,1.5,38.6', doan: '-2.6,1.7,40 nhin 0,1.2,35.6' },
  kich: `
@troi dem
@vai cohanh -0.6,38.4 180
@lam cohanh ngoi
@vai phong 0,35.6 0
@vai khai -1.2,35 20
@vai khoa 1.2,35 340
@vai hung -2.2,34.2 20
@vai dai 2.4,34 340
@lam dai ngoi
@vai vy -0.6,34 0
@vai mai 0.6,33.8 0
@vai apao -1.8,33.4 10
@vai minh 1.8,33.4 350
@vai hai -0.2,33 0
@vai long 2.8,33 330
@vai sv1 4.6,40.4 220
@cam san
@sang 1.4
@chu KHU TRỌ CÔ HẠNH
@cho 1.4
@chu

*(Sân khu trọ, đèn sân bóng điện. Cô Hạnh ngồi trên bậc cửa, quạt nan, cạnh cái ấm trà nguội. Vài cửa phòng trọ còn sáng.)*
@cam hanh 1
@lam cohanh dung
> **Cô Hạnh:** Phong đấy à? *(đứng dậy)* Ối giời, đi đâu mà đen như cột nhà cháy thế này. Mà… sao đông thế?
> **Phong:** Bạn cháu ạ. Ở làng, ở núi, ở biển.
> **Cô Hạnh:** Tìm được thằng Tùng chưa?
> **Phong:** Tìm được rồi ạ. Chưa đưa về được.
@lam cohanh ngoi
> **Cô Hạnh** *(ngồi xuống lại)*: Sáng ngày kia họ phá. Giấy dán từ tuần trước. Sinh viên về quê hết, còn mỗi mấy đứa. Cô ký thì nhà cô yên… mà cô ký thì mấy đứa ở đây đi đâu.
> **Cô Hạnh:** Cô không ký.
@vai trang 3.6,41 200
@di trang 1.8,38.6 2
*(Một cô gái tóc dài thẳng, kính gọng tròn, sơ mi tím nhạt sơ vin, tay cầm sổ danh sách, bước ra từ phòng số 7.)*
@cam trang 1
> **Trang:** Cô ơi, phòng 3 với phòng 12 cũng về quê rồi ạ. Còn mười bốn đứa. *(nhìn đoàn)* …Đây là ai ạ?
> **Cô Hạnh:** Thằng Phong. Tân sinh viên, cái đứa cô kể đi tìm bạn ấy.
> **Trang:** Chị là Trang, năm ba, Cơ khí. Bên này còn bọn chị. Nhưng không ai dám đứng ra.
> **Trang:** Hôm trước có đứa dán thông báo phản đối lên tường, tối hôm đó bị đánh ở đầu hẻm. Từ đấy không ai dám dán gì.
> **Phong:** Giờ thì có rồi ạ.
@cam doan 1.2
> **Trang** *(nhìn qua cả đoàn – đứa đen, đứa ướt, đứa ngủ gật trên thùng ba gác)*: …Các em là ai mà dám?
> **Khải:** Bọn em là đám vừa hạ ba trùm vùng. Chị hỏi thằng ngủ gật kia, nó nhớ hết.
> **Đại** *(mắt nhắm)*: Ba. Đếm chuẩn.
@cam trang 1
> **Trang** *(mở sổ, gạch gạch)*: Được. Điểm danh! Mười một người mới. Phòng 3 với 12 trống, nằm tạm. Bảy giờ sáng họp ở sân.
@can khoa 0.8
> **Khoa** *(thì thầm)*: Chị ấy giống tớ. Nhưng to tiếng hơn.
@co trang_nhap_doan
@chu TRANG NHẬP ĐOÀN · KHU TRỌ THÀNH CĂN CỨ
@cho 2
@chu
@toi 1
@troi sang
@sang 1
@cam san 1
*(Sáng hôm sau – họp ở sân.)*
> **Trang:** Việc thứ nhất: bóc giấy giải toả, dán lại thông báo của khu trọ. Việc thứ hai: tìm người. Việc thứ ba: không ai đi một mình sau mười giờ tối.
> **Hùng:** Việc thứ hai là tìm ai?
> **Trang:** Ai trong phố còn dám đứng về phía mình. Chị đi gõ cửa ba ngày rồi, được đúng mười bốn đứa.
> **Phong:** Em biết một đứa.
@toi 1
`,
};
