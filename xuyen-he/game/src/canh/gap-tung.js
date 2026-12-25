/* 🎬 4.7 Gặp Tùng – cảnh lắng (THOAI.md). Bộ cảnh bai_gio: phòng thăm gặp nhìn từ cửa sổ trụ sở xã (46, −13.5); Đức gác ngoài cửa.
   Có CS hồi tưởng 2 "Đêm bờ sông" (màn tối, chữ). Trả Nắp ống kính (−1). Chọn: TT Tùng +2. Cờ gap_tung. */
export default {
  ten: 'Gặp Tùng',
  bo: 'bai_gio',
  goc: { ban: '47.8,1.5,-11.6 nhin 46,1.1,-12.6', tung: '44.8,1.4,-11.8 nhin 46.4,1.15,-13', phong: '47.4,1.4,-13.8 nhin 45.8,1.2,-11.6' },
  kich: `
@troi bien
@vai tung 46.4,-13 0
@lam tung ngoi
@vai phong 45.8,-11.6 180
@lam phong ngoi
@vai duc 49.4,-12 270
@lam duc khoanh
@cam ban
@sang 1.4
@chu MƯỜI PHÚT
@cho 1.4
@chu

*(Phòng thăm gặp ở trụ sở xã: một chiếc bàn gỗ, hai ghế nhựa, cửa sổ nhìn ra biển. Đức đứng gác ngoài cửa, đồng hồ trên tay. Tùng gầy đi, râu lún phún, vẫn cười nhe răng.)*
@cam tung 1
@lam tung cuoi
> **Tùng:** Mày đi xe máy từ nhà ra đây á? Điên à?
@cam phong 1
> **Phong:** Mày nhắn "đừng ký gì hết" rồi tắt máy. Ai mà không điên.
@cam tung 1
> **Tùng:** Tao thấy chúng đóng dấu giả, chụp được mấy tấm thì bị phát hiện. Chạy ra tới bờ sông thì chỉ kịp nhắn mày một tin.
> **Tùng:** Sau đó chúng giữ tao, chuyển lên núi, rồi ra đây.
@toi 1
@nhac cang
@chu ĐÊM BỜ SÔNG
@cho 1.6
@chu
*(Đêm ở Làng Bến Đò, 9 ngày trước. Tùng ôm máy ảnh chạy dọc bờ sông, đèn pin quét sau lưng. Tới cột mốc "BẾN ĐÒ", Tùng dừng, giơ điện thoại – ảnh mờ, rung. Gõ "Đừng ký gì hết". Gửi.)*
*(Một bàn tay túm vai. Nắp ống kính dán chữ "T" rơi xuống cỏ.)*
@sang 1
@nhac buon
@cam tung 1
> **Tùng:** Ra đây chúng bảo tao trộm máy ảnh của công ty, rồi giao tao cho đồn. Máy của tao. Tao mua từ hồi lớp 11, nhịn ăn sáng ba tháng.
> **Tùng:** Ba lô có hoá đơn bị chúng thu. Giờ nằm trong két văn phòng chúng trên phố. Cùng với hồ sơ gốc.
@cam phong 1
> **Phong:** Thế thì lên phố lấy.
> **Tùng:** …Mày nói như đi chợ ấy.
@lam phong dat
> **Phong** *(đặt nắp ống kính lên bàn)*: Của mày.
@do nap_ong_kinh -1
@cam tung 1.2
> **Tùng** *(nhìn nắp ống kính rất lâu)*: Mày nhặt được ở bờ sông à?
> **Phong:** Ừ. Cạnh dấu giày mày.
> **Tùng** *(cười, mắt đỏ)*: Thế mà tao tưởng mất rồi.
▸ Chọn
- **"Mày gầy đi đấy."** TT Tùng +2
> **Tùng:** Ở đây ăn cơm tập thể, không có xôi. Về phố mày đem cho tao ba gói.
> **Phong:** Bà Sáu để phần xôi cho mày rồi.
> **Tùng:** …Bà vẫn nhớ tao à?
- **"Lần sau đừng đi một mình."** TT Tùng +2
> **Tùng:** Lần sau tao rủ mày. *(nhìn ra cửa)* Mà hình như mày rủ cả trường rồi.
▸ Hết
@cam ban 1
@quay duc tung
> **Trung uý Đức** *(gõ cửa)*: Hết mười phút.
@lam tung dung
> **Tùng** *(đứng dậy)*: Phong. Ba ngày đấy.
> **Phong:** Ba ngày.
@co gap_tung
@chu ẢNH NHẬT KÝ: "MƯỜI PHÚT"
@cho 1.6
@chu
@toi 1
`,
};
