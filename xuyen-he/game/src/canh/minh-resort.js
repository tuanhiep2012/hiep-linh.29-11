/* 🎬 4.2 Minh "Máy Tính" ở resort (THOAI.md). Bộ cảnh bai_gio: sảnh resort đang xây (cửa sảnh (30, −9.5)), Minh đứng sau quầy.
   Chọn: cả hai câu TT Minh +1. Cờ minh_nhap_doan, biet_anh_goc. Đoàn 9 người. */
export default {
  ten: 'Minh "Máy Tính" ở resort',
  bo: 'bai_gio',
  goc: { sanh: '30,2.2,-1 nhin 30,1.2,-8', quay: '27.6,1.6,-6.4 nhin 30,1.3,-8.6' },
  kich: `
@troi bien
@vai minh 30,-8.6 0
@vai phong 30,-6.2 180
@vai khoa 28.6,-5.6 160
@vai vy 31.6,-5.4 200
@vai dai 32.8,-5 210
@vai khai 27.6,-5 150
@vai hung 29.6,-4.4 180
@vai mai 31.2,-4 190
@vai apao 28.4,-4 170
@cam sanh
@sang 1
@can minh 0.8
> **Minh** *(không ngẩng lên)*: Resort chưa mở cửa đâu ạ. Đặt phòng thì lên mạng…
> **Minh** *(ngẩng lên)*: …Phong?!
> **Minh:** Anh Phong 11D? Bá Vương? Anh làm gì ở đây? Đi xe máy ra à? Từ phố? Anh bị điên à?
@can phong 0.8
> **Phong:** Tao tìm thằng Tùng. Mày là thằng Minh 10A?
@can minh 0.8
> **Minh:** Giờ lên 12 rồi. Hồi lớp 10 anh hạ cả lớp chuyên Toán của em trong ba phút, em vẫn nhớ. *(nhìn ra sau Phong)* Anh Tùng Béo? Anh Khoa Kính! Anh vẫn mặc áo đóng thùng đi biển à? *(thấy Vy)* Vy 10C! Cậu cũng đi à? Cả… *(chỉ Đại)* Anh Đại 12C? Anh tốt nghiệp chưa?
@can vy 0.8
> **Vy:** Lại "Vy 10C". Cả đoàn này không ai chịu nhớ là tớ lên 12 rồi à? *(chỉ Minh)* Cậu cũng lên 12 đấy, Minh 10A.
@can dai 0.8
> **Đại:** Tốt nghiệp rồi. Phong tiễn.
@can khoa 0.8
> **Khoa:** Minh 10A chuyên Toán, mê máy tính hơn mê toán. Hồi đó nó cãi với tớ cả năm ở thư viện: sách hay máy tính.
@can minh 0.8
> **Minh:** Và em thắng. Giờ ai cũng đọc sách trên máy tính.
> **Khoa:** Thế vẫn là đọc sách.
> **Minh:** …Chết thật. Hai năm rồi anh vẫn cãi thắng em kiểu đấy.
@can phong 0.8
> **Phong** *(đưa điện thoại)*: Ảnh này. Nó gửi tao trước khi mất tích.
@cam quay 1
> **Minh:** Ảnh mờ à? Đưa đây. *(gõ phím)* …Chụp bằng điện thoại, rung tay, ban đêm. Chỉ có cái cột mốc thôi.
> **Minh:** Nhưng khoan. Máy ảnh của anh Tùng là loại gì?
> **Phong:** Máy cũ, nó mua từ hồi lớp 11. Nó chụp cái gì cũng bằng máy đó.
> **Minh** *(liếc quanh, mở một thư mục)*: Tuần trước sếp bắt em chép một thẻ nhớ vào máy chủ resort, dặn "cất kỹ". Em không định xem…
> **Minh:** …nhưng em xem rồi. Toàn ảnh ban đêm, trong một cái lều. Người ta đang đóng dấu lên giấy tờ.
@can khoa 0.8
> **Khoa:** Lều công ty ở bãi bồi Bến Đò. Dấu giả. Tùng chụp được.
@can minh 0.8
> **Minh** *(nhìn màn hình rất lâu)*: Resort này của Đất Vàng. *(cởi thẻ tên, đặt lên quầy)* Em nghỉ việc. Từ bây giờ.
@can khai 0.8
> **Khải:** Không đòi lương à?
@can minh 0.8
> **Minh:** Đòi lương thì phải ký giấy. Em vừa học được là đừng ký gì hết.
> **Minh:** Nhưng ảnh chỉ còn trong máy chủ. Thẻ nhớ gốc bị xoá rồi. Phòng máy chủ ở tầng hai, người của Bà Tư Cảng canh suốt ngày đêm. Muốn lấy thì phải lấy cả cái resort này.
▸ Chọn
- **"Thế thì lấy cả cái resort."** TT Minh +1
@can minh 0.8
> **Minh:** …Vâng. Hồi lớp 11 anh cũng nói câu đấy với cả trường.
- **"Mày chắc là muốn đi cùng?"** TT Minh +1
@can minh 0.8
> **Minh:** Em nhát đánh nhau. Nhưng em tắt được camera trong ba giây. Thế là có ích chưa anh?
▸ Hết
@di minh 30,-7.2 1.2
@can minh 0.8
> **Minh** *(nhìn quanh đoàn)*: Mà… sao đông thế này? Tám người? Anh đi tìm một người mà dẫn theo cả lớp à?
@can khai 0.8
> **Khải:** Chín đứa. Tính cả mày.
@co minh_nhap_doan biet_anh_goc
@chu MINH NHẬP ĐOÀN
@cho 2
@chu
@toi 1
`,
};
