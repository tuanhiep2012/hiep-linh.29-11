/* 🎬 5.3 Tuấn "Chợ Đêm" (THOAI.md). Bộ cảnh hem_pho (o.pho: chợ x 12–30, z −2…8) đêm. Tuấn ngồi ghế đẩu cuối chợ (27, 3).
   Chọn: đưa bản quy hoạch (tuan_ve_phe, TT +2, QM +10) · đánh một trận (danh_tuan → trận cho-dem) · để sau (hen_tuan → việc phụ dọn hàng). */
export default {
  ten: 'Tuấn "Chợ Đêm"',
  bo: 'hem_pho',
  o: { pho: true, giaiToa: true },
  goc: { cho: '16,2.4,3 nhin 26,1.2,3', tuan: '24.6,1.4,4.4 nhin 27,1.1,3', doan: '27.4,1.6,2 nhin 23.6,1.3,3.4' },
  kich: `
@troi dem
@vai tuan 27,3 270
@lam tuan ngoi
@vai phong 24.4,3 90
@vai quan 23.6,4 80
@vai trang 23.4,2 100
@vai khoa 22.6,3.2 90
@vai khai 22.4,1.4 80
@cam cho
@sang 1.4
@chu CHỢ ĐÊM
@cho 1.2
@chu

*(Hẻm chợ đêm lên đèn: sạp quần áo, nồi lẩu, loa kéo. Cuối hẻm, một gã trẻ sơ mi tím hoa văn mở hai cúc, dây chuyền vàng, tóc vuốt ngược, ngồi trên ghế đẩu, trước mặt là cuốn sổ ghi chỗ ngồi của các sạp.)*
@can quan 0.8
> **Quân** *(thì thầm)*: Anh Tuấn. Cả chợ này nghe anh ấy. Đất Vàng hứa cho anh ấy làm "quản lý chợ mới" ở toà nhà đang xây.
@cam tuan 1
> **Tuấn:** Đoàn của thằng đánh nhau xuyên bốn vùng đấy à? *(không ngẩng lên)* Chú em ra phố làm gì? Ở đây không có ruộng, không có chè.
@cam doan 1
> **Phong:** Có khu trọ. Bọn em giữ khu trọ.
> **Tuấn:** Khu trọ thì liên quan gì đến chợ anh?
▸ Chọn
- **"Chị Trang, đưa bản quy hoạch."** ⟨cờ: tuan_ve_phe⟩ QM +10 TT Tuấn +2
@di trang 25.6,2.6 1
@lam trang dat
*(Trang trải tờ giấy lên mặt sổ. Khoa chỉ ngón tay.)*
> **Khoa:** Đây là khu trọ. Đây là hẻm chợ. Cùng một ô màu cam: "khu thương mại – giải phóng mặt bằng giai đoạn hai".
@cam tuan 1.2
> **Tuấn** *(nhìn rất lâu)*: …Bọn nó định phá luôn chợ của tao?
> **Trang:** Giai đoạn hai. Sau khu trọ.
> **Tuấn** *(gập sổ)*: Được. Tối hôm đó chợ đêm đóng cửa – người của tao ra đường.
- **"Anh không tin thì đánh với em một trận."** ⟨cờ: danh_tuan⟩
@lam tuan dung
> **Tuấn:** Được. Chợ này ai đánh thắng thì nói.
- **"Thôi, để em quay lại sau."** ⟨cờ: hen_tuan⟩
> **Tuấn:** Quay lại thì phụ dọn hàng một buổi. Đứng xem không thì đừng quay lại.
▸ Hết
@co gap_tuan
@toi 1
`,
};
