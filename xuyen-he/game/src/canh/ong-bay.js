/* 2.5 Ông Bảy thợ xe (THOAI.md). Tiệm cuối xóm (bộ lang_ben_do: mái tôn ở (−24, −6), lốp chồng bên phải).
   Hướng 0° = nhìn +z (ra đường). Ông Bảy dạy 3 bước sửa xe, cho đồ nghề + bugi + săm (@do), lựa chọn 2 câu. */
export default {
  ten: 'Ông Bảy thợ xe',
  bo: 'lang_ben_do',
  goc: {
    rong: '-20.6,3.4,0.6 nhin -24,0.7,-4.8',
    xe: '-22.4,1.6,-2.6 nhin -24.2,0.5,-4.6',
  },
  kich: `
@troi chieu
@xe wave wave -24.2,-4.6 90
@vai ongbay -25.4,-4.9 90
@lam ongbay ngoi
@vai phong -23,-3.3 220
@vai hung -22.2,-4.4 260
@vai khai -23.8,-2.6 180
@vai khoa -22.4,-2.8 210
@cam rong
@sang 1

*(Tiệm sửa xe cuối xóm: mái tôn, lốp cũ chồng, radio cũ phát cải lương.)*
@can ongbay 0.8
> **Ông Bảy:** Wave đời này à? Ông sửa con này từ hồi bố cháu còn chưa có râu đấy.
@can phong 0.8
> **Phong:** Xe cháu phải đạp ba lần mới nổ ạ.
@can ongbay 0.8
> **Ông Bảy:** Ba lần là còn khoẻ. Năm lần mới lo.
@can hung 0.8
> **Hùng:** Ông Bảy dạy cháu sửa xe từ bé đấy.
@can ongbay 0.8
> **Ông Bảy:** Dạy mãi mà vẫn vặn ngược ốc.
@cam xe 1
@chu THAY BUGI
> **Ông Bảy:** Tháo ra xem màu. Đen là xăng nhiều, trắng là xăng ít, nâu là khoẻ.
@chu VÁ SĂM
> **Ông Bảy:** Bơm lên, nhúng nước, chỗ nào sủi tăm là chỗ đó thủng. Giống người ấy, đau chỗ nào kêu chỗ đó.
@chu CHỈNH XÍCH
> **Ông Bảy:** Chùng quá thì tuột, căng quá thì đứt. Cái gì cũng vừa vừa thôi.
@chu
@can ongbay 0.8
> **Ông Bảy:** Xe cũ như người già – chăm thì nó đi cả đời.
> **Ông Bảy:** Cầm bộ phụ tùng này. Đi đâu xa thì gọi, ông gửi đồ theo xe khách.
@do do_nghe 1 bugi 1 sam 1
@chu NHẬN BỘ ĐỒ NGHỀ · BUGI ×1 · SĂM ×1
@cho 1.6
@chu
@cam rong 1
▸ Chọn
- **"Cháu cảm ơn ông ạ."** QM +3
@can ongbay 0.8
> **Ông Bảy:** Cảm ơn thì nhớ thay dầu.
- **"Ông có biết lều công ty không ạ?"** ⟨cờ: manh_moi_nui⟩
@can ongbay 0.8
> **Ông Bảy:** Biết. Xe máy bọn nó hỏng toàn mang ra đây. Có đứa lỡ mồm bảo "chuyển hàng lên núi". Hàng gì thì ông không biết.
▸ Hết
@cho 1
@toi 1.2
`,
};
