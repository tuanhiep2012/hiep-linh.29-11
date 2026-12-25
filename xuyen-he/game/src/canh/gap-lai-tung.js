/* 🎬 5.7b + 5.8 – Chiều tối, đầu hẻm khu trọ: Đức, Thạch đưa Tùng về (THOAI.md). Bộ cảnh hem_pho (đầu hẻm z −3…2, quán trà đá).
   Thoại theo cờ: tung_o_tram, tung_tray, me_biet. Cờ tung_ve (đoàn 14 người). "Người cũ nhận ra Tùng" = nói chuyện trên bản đồ pho-dem. */
const BV = { h: 1.04, w: 1.05, skin: '#d9a77c', hair: '#141218', hs: 'buzz', top: '#1f3a6a', topT: 'shirt', pants: '#1f3a6a', shoes: '#141218', acc: ['badge'], layer: [] };
export default {
  ten: 'Gặp lại Tùng',
  bo: 'hem_pho',
  o: { pho: true },
  phu: { bv1: { n: 'Bảo vệ V', look: BV }, bv2: { n: 'Bảo vệ V', look: BV } },
  goc: { xe: '-3.6,1.8,1.6 nhin 1.6,1.2,-4.6', duc: '-1,1.6,-1.6 nhin 1.4,1.5,-4', tung: '-1.2,1.5,-.6 nhin .8,1.4,-3.4', hem: '0,2.6,6 nhin 0,1.2,-2' },
  kich: `
@troi chieu
@xe xe1 xetai 3.4,-5.6 270
@vai bv1 1.2,-4.6 0
@vai bv2 3.8,-4 0
@vai duc 2,-3.8 0
@vai thach 2.8,-4.6 330
@vai phong -0.2,-1 180
@vai long 0.8,-0.6 190
@vai khai -1,-0.2 170
@vai toan -1.3,1.2 90
@vai khoa 0.6,0.8 180
@vai mai -0.6,1.4 180
@vai dai -1.2,3 160
@lam dai ngoi
@nhac vui
@cam xe
@sang 1.2
@chu CHIỀU TỐI · ĐẦU HẺM KHU TRỌ
@cho 1.2
@chu
*(Xe xanh lam đậm đỗ đầu hẻm, bụi đường bám đầy, cửa xe in chữ V trắng nhỏ. Trung uý Đức bước xuống từ ghế phụ, vẫn quân phục.)*
@cam duc 1
> **Trung uý Đức:** Chạy tám tiếng. Xe này êm hơn xe xã. *(vươn vai)* Tin nhắn chú Toàn tới máy tao lúc đồng hồ còn đúng ba tiếng. Chúng mày làm tao toát mồ hôi.
> **Đội trưởng Thạch** *(với Long)*: Anh Long. Chủ tịch dặn đưa tận tay.
> **Long:** Gọi tôi là Long. …Cảm ơn anh. Đêm qua.
> **Đội trưởng Thạch:** Việc của đội.
> **Phong:** Anh không định bắt bọn em vì đánh nhau à?
> **Trung uý Đức:** Đánh đúng người thì tao ghi là "hỗ trợ bắt giữ". Lần sau đánh nhẹ tay thôi, viết biên bản mỏi tay lắm.
> **Chú Toàn** *(bưng cốc trà đá ra)*: Thằng Đức "Lửa" đấy à? Nghe tiếng lâu rồi.
> **Trung uý Đức:** Chú Toàn. Cháu nghe bảo chú "không cho ai canh cửa sau". *(nhận cốc trà)* Cháu học được.
@vai tung 3.4,-4.4 0
@di tung 0.6,-2.6 1.6
@quay tung phong
@cam tung 1
*(Một thằng béo bước xuống, gầy đi một vòng, áo công nhân đã gỡ hết logo. Máy ảnh đeo cổ – nắp ống kính đậy ngay ngắn.)*
> **Tùng** *(nheo mắt vì nắng chiều)*: Ơ… sao đông thế này?
@cam hem 1
*(Hẻm khu trọ chật người. Không ai nói gì. Rồi Khải bước ra trước.)*
> **Khải:** Mày nợ cả đám này một bữa.
> **Tùng:** Tao còn chưa có việc làm thêm!
> **Phong:** Thế thì hè sau trả.
@cam tung 1
> **Tùng** *(nhìn Phong, rất lâu)*: …Mày đi xe Wave của bố mày đi bốn vùng thật à.
> **Phong:** Ừ.
> **Tùng:** Nó nổ mấy phát mới nổ?
> **Phong:** Ba.
> **Tùng** *(cười nhe răng, mắt đỏ)*: Vẫn ba.
@di tung 0.2,-1.6 .6
> **Tùng:** Đêm qua bọn nó đến đón tao. Cầm giấy giả. Anh Đức không cho, rồi mấy anh áo xanh này nhảy vào. Tao đứng giữ cửa. Không đánh được ai, nhưng tao đứng.
> **Phong:** Thế là đủ.
?tung_o_tram > **Tùng:** À, ở Bến Đò có cô y sĩ cho tao thuốc đau đầu, không hỏi gì. Lúc nào về đấy, mày cảm ơn cô ấy hộ tao.
?tung_o_tram > **Phong:** Cô Mận. Tao gặp rồi. Cô bảo mày đêm không ngủ được.
?tung_o_tram > **Tùng:** Giờ ngủ được rồi.
?tung_tray > **Tùng** *(giơ cánh tay băng)*: Cửa nó đè tao. Không sao. Béo thì đỡ được.
?me_biet > **Phong:** Gọi về nhà đi. Bố mẹ mày gọi cho mẹ tao từ đầu hè.
?me_biet > **Tùng** *(rút điện thoại của Phong, bấm số, giọng run)*: Mẹ ơi… con đây. Con ăn rồi.
@co tung_ve
@chu TÙNG VỀ KHU TRỌ · ĐOÀN 14 NGƯỜI
@cho 2
@chu
@toi 1
`,
};
