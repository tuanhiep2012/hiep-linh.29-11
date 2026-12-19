/* 🎬 Cảnh 1.4 – Quán trà đá cô Hạnh (THOAI.md phần 1). Thoại chép nguyên văn; ▸ Chọn với chú Toàn ghi cờ toan_tin / toan_cay.
   Bộ cảnh hem_pho: quán ở đầu hẻm bên trái (tường x = −2.1) – bàn 1 (−0.6, 0.5), bàn 2 (−0.6, 3.0), tủ trà (−1.85, −0.45), TV (−2.04, 2.3, 1.75), cột điện (2.6, −3.4).
   Máy: góc rộng đặt sẵn (goc) cho phần lớn thoại; @can <ai> = máy tự tìm góc cận mặt ở câu quan trọng.
   Hướng: 0° = nhìn +z (vào hẻm), 90° = nhìn +x, 270° = nhìn −x. */
export default {
  ten: 'Quán trà đá cô Hạnh',
  bo: 'hem_pho',
  // góc máy đặt sẵn: @cam <tên> [giây]
  goc: {
    rong: '2.0,5.0,-2.8 nhin -0.8,0.5,1.7',      // trên cao chéo 45°: cả quán, hai bàn, tủ, TV
    ban1: '1.2,2.8,-2.0 nhin -0.9,0.6,0.35',      // bàn Phong – Khải + cô Hạnh
    ban2: '1.2,2.6,1.0 nhin -0.7,0.7,3.1',       // bàn chú Toàn – sinh viên
    tv: '0.6,1.9,1.75 nhin -2.04,2.1,1.75 giu',
    cot: '0.2,2.2,-6.2 nhin 2.2,1.3,-2.6',       // nhìn từ lòng đường vào cột điện đầu hẻm
    het: '3.4,3.4,-3.8 nhin -0.8,0.8,1.4',
  },
  // nhân vật phụ chỉ có trong cảnh này; không có look = chỉ là giọng
  phu: {
    sv1: { n: 'Sinh viên 1', look: { h: .97, w: .92, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#e0dcd4', topT: 'tee', pat: 'print:#2f74a8', pants: '#2a3a5a', shoes: '#f2ede0', acc: ['glasses'], layer: [] } },
    sv2: { n: 'Sinh viên 2', look: { h: 1.0, w: 1.0, skin: '#c98f5a', hair: '#2a1c14', hs: 'short', top: '#6f8f5a', topT: 'tee', pants: '#3a3a40', shoes: '#5a5048', acc: [], layer: ['flip'] } },
    aoden: { n: 'Gã áo đen', look: { h: 1.04, w: 1.12, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#141218', topT: 'tee', pat: 'print:#c9a23a', pants: '#2a2a2e', shoes: '#141218', acc: ['chain'], layer: [] } },
    aoden2: { n: 'Gã áo đen 2', look: { h: 1.0, w: 1.0, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2a2a2e', topT: 'tank', pants: '#141218', shoes: '#141218', acc: ['cap:#141218'], layer: [] } },
    tvqc: { n: 'TV – giọng đọc quảng cáo' },
    tvtin: { n: 'TV – phát thanh viên' },
  },
  kich: `
@troi chieu
@vai phong -0.6,1.15 180
@vai khai -1.3,0.5 90
@lam phong ngoi
@lam khai ngoi
@vai toan -1.3,3.0 90
@lam toan ngoi
@vai sv1 -0.35,3.65 180
@vai sv2 -0.85,3.65 180
@lam sv1 ngoi
@lam sv2 ngoi
@vai cohanh -1.25,-0.45 40
@vai aoden 9,-5.5 270
@vai aoden2 10,-6.2 270
@cam rong
@sang 1.2

*(Quán trà đá trước khu trọ. Chú Toàn ngồi bàn bên, cốc trà, tờ báo. Hai sinh viên khu trọ ngồi bàn trong. Trên tường treo một chiếc TV cũ, tiếng rè rè.)*
@cam ban1 1.4
> **Cô Hạnh:** Hai đứa ngồi đi. Trà đá hai cốc, hướng dương cô mời. Tân sinh viên hả?
@cam ban1 1
> **Khải:** Vâng cô. Thằng này mới đánh thua cháu.
@cam ban1 0.8
> **Phong:** …
@cam ban1 0.6
@lam cohanh cuoi
> **Cô Hạnh:** *(cười)* Đứa nào cũng nói thế.
@lam cohanh dung

*(TV chuyển sang quảng cáo: cánh đồng lúa vàng, trẻ con chạy trên bờ ruộng, logo bông lúa vàng trong vòng tròn xanh.)*
@bo tv quangcao
@cam tv 1.2
> **TV – giọng đọc quảng cáo:** Đất Vàng – nông nghiệp sạch, khu sinh thái xanh. Gieo đất vàng – gặt tương lai!
> **TV – giọng đọc quảng cáo:** Hè này Đất Vàng tuyển năm trăm bạn trẻ làm thời vụ. Bao ăn, bao ở, lương trả theo tuần. Ký là đi!
@cam ban1 1
> **Cô Hạnh** *(chép miệng)*: Lại cái quảng cáo này. Ngày chiếu chục lần, cô thuộc cả bài nhạc rồi.
@cam ban2 1
> **Sinh viên 1:** Đất Vàng ấy ạ? Phòng cháu có hai đứa đăng ký rồi cô. Nghe bảo lương tuần trả đủ, lại được ở quê, mát.
@cam ban2 1
> **Chú Toàn** *(gấp tờ báo)*: Công ty này mới nổi được hai năm nay thôi. Trước đấy chẳng ai nghe tên.
> **Chú Toàn:** Hai năm mà mua đất khắp nơi: ruộng ven sông, đồi chè trên núi, cả bãi biển ngoài kia. Tiền ở đâu ra mà nhiều thế thì chú chịu.
@cam ban1 0.8
> **Cô Hạnh:** Mua đất làm "khu sinh thái" mà toàn cho người đi dán giấy giải toả. Sinh thái gì mà đuổi người ta ra đường.
@cam ban1 0.8
> **Khải:** Tờ rơi của họ dán kín cổng Bách Khoa đấy cô ạ. Trường chưa nhập học mà họ đã đứng sẵn ở cổng tuyển người.
@cam ban2 0.8
> **Sinh viên 2:** Thì người ta cần người làm hè, có gì đâu ạ. Bọn cháu cũng cần tiền mà.
@bo tv tat
@cam ban2 0.8
@lam toan uong
> **Chú Toàn:** Ừ, cần thì đi. *(nhấp trà)* Chú chỉ thấy lạ một điều: tuyển người đi làm ruộng mà tờ hợp đồng dài những ba trang.
@lam toan ngoi
@can phong 0.8
> **Phong:** Chú đọc hợp đồng của họ rồi ạ?
@can toan 0.8
> **Chú Toàn:** Có người mang đến nhờ chú xem. Chữ nhỏ như con kiến, chú đọc đến trang hai thì mỏi mắt.

*(Phong kể chuyện Tùng.)*
@can phong 1
> **Phong:** Thằng Tùng, bạn thân tao. Nó đi làm thời vụ hè, đến nay chín ngày rồi không liên lạc được.
> **Phong:** Hôm cuối nó gửi mỗi cái ảnh với dòng "đừng ký gì hết".
@can khai 1
> **Khải** *(im một lúc)*: …Thằng béo hay đeo máy ảnh? Hồi bãi sông nó chụp tao lúc tao nằm. Tao vẫn chưa xoá được cái ảnh đó khỏi đầu.

*(Ba gã áo đen dán giấy "THÔNG BÁO GIẢI TOẢ – ĐẤT VÀNG" lên cột điện. Cô Hạnh ra xé.)*
@cam cot 1.2 &
@di aoden 2.4,-2.6 2.2 &
@di aoden2 3.4,-2.9 2.4
@quay aoden 2.6,-3.4
@bo giay hien
@cho 0.5
@di cohanh 1.9,-2.5 1.6
@quay cohanh aoden
@bo giay an
@quay aoden cohanh
@can aoden 0.8
> **Gã áo đen:** Bà xé bao nhiêu tôi dán bấy nhiêu. Giấy tờ có dấu đàng hoàng.
@cam cot 0.8
> **Cô Hạnh:** Đất Vàng, Đất Vàng… tháng này ba lần rồi.
@can toan 0.8
> **Chú Toàn** *(đặt cốc trà xuống)*: Chú biết. Nhưng giấy của họ có dấu, có chữ ký chủ cũ. Chưa ai chứng minh được là giả thì chú chưa làm gì được.
@can cohanh 0.8
> **Cô Hạnh:** Thế đợi họ phá xong mới chứng minh à chú?
@cam ban2 0.6
> **Chú Toàn:** …

*(Bọn áo đen bỏ đi. Phong nhìn tờ giấy, rồi rút tờ rơi trong túi ra: cùng logo bông lúa vàng.)*
@di aoden 10,-6 2.6 &
@di aoden2 11,-6.4 2.6 &
@di cohanh -1.25,-0.45 2
@quay cohanh phong
@can phong 1
> **Phong:** Khải. Thằng Tùng đi làm thời vụ cho đúng cái công ty này đấy.
@can khai 0.8
> **Khải** *(rút trong ví ra một tờ rơi y hệt)*: …Suýt nữa tao cũng đi làm cho chúng. Bao ăn ở, ký là đi luôn.
@cam ban1 0.6
> **Phong:** Nó nhắn tao "đừng ký gì hết".
@cam ban1 0.6
> **Khải:** Thế mày biết nó đang ở đâu chưa?
@can phong 0.6
> **Phong** *(phóng to ảnh)*: Cái cột trong ảnh là cột mốc đường sông. Trên đó ghi "BẾN ĐÒ".
@cam ban2 0.8
> **Chú Toàn** *(nghiêng sang nhìn)*: Bến Đò… làng ven sông, ngoại thành, đi xe máy nửa ngày. Này, có chuyện gì thì báo công an xã ở đấy, đừng tự làm liều.
@can phong 0.6
▸ Chọn
- **"Vâng ạ. Bọn cháu chỉ đi tìm bạn thôi chú."** ⟨cờ: toan_tin⟩
@cam ban2 0.6
> **Chú Toàn:** Ừ. Tìm bạn thì không ai cấm.
- **"Thế đợi tìm được xác nó mới báo hả chú?"** ⟨cờ: toan_cay⟩
@cam ban1 0.6
@lam cohanh cuoi
> **Cô Hạnh** *(bật cười)*: Đấy, cháu nó nói hộ cô rồi.
@lam cohanh dung
@can toan 0.6
> **Chú Toàn** *(thở dài)*: …Đi cẩn thận.
▸ Hết
@lam khai dung
@can khai 1
> **Khải** *(đứng dậy, phủi quần)*: Đi một mình thì mày ngu. Tao đi. Con Dream của tao còn chạy tốt hơn con Wave của mày.
@lam phong dung
@quay phong khai
@can phong 0.8
> **Phong:** Thế thì hai đứa mình cùng đi.

*(Khải vừa đứng dậy thì TV chuyển sang bản tin thời sự. Cả quán quay lên xem.)*
@bo tv tin
@quay phong -2,1.75
@quay khai -2,1.75
@cam tv 1
> **TV – phát thanh viên:** Sáng nay, Tập đoàn V khánh thành cây cầu thứ mười hai trong năm, nối hai huyện vùng cao vốn chỉ đi lại bằng đò.
> **TV – phát thanh viên:** Cũng trong tuần, Tập đoàn V từ chối lời mời hợp tác của một công ty bất động sản – nông nghiệp. Chủ tịch tập đoàn chỉ nói một câu: "V không làm ăn với người không rõ ràng."
> **TV – phát thanh viên:** Được biết, con trai ông Chủ tịch đã rời nhà từ ba tháng trước. Gia đình từ chối trả lời báo chí.
@cam ban2 0.8
> **Sinh viên 1:** V đấy! Năm nay cháu nộp Quỹ học bổng V. Đỗ là được miễn học phí bốn năm.
@cam ban1 0.8
> **Cô Hạnh:** Cái cầu ở quê cô cũng do V làm đấy. Hai mươi năm chưa nứt một vết. Làm ăn thế mới gọi là làm ăn.
@cam ban2 0.8
> **Chú Toàn:** Ông Chủ tịch V cứng lắm. Không ưng ai là từ chối thẳng, lên cả TV.
@can khai 0.8
> **Khải:** Nhà giàu thế mà con trai lại bỏ nhà đi. Đúng là rảnh.
@can phong 0.8
> **Phong:** Chắc nó có lý do của nó.

@cam het 1.6 &
@chu KHẢI "PHÙ SA" NHẬP ĐOÀN
@cho 2
@toi 1.2
`,
};
