/* 3.2 Gặp Mai ở ruộng bậc thang (THOAI.md). Bờ ruộng z ≈ 9.3, lối xuống x ≈ −16 (bộ cảnh ban_may). Hướng 0° = nhìn +z (ra ruộng), 180° = nhìn về đường.
   Cờ biet_kho_che. Mai chưa nhập đoàn (nhập ở điểm trường cùng Vy). */
export default {
  ten: 'Gặp Mai',
  bo: 'ban_may',
  goc: {
    rong: '-10,3.4,2.6 nhin -17,1,9.2',
    ruong: '-22,4.2,4 nhin -15,1.2,12',
  },
  kich: `
@troi nui
@vai mai -18.6,9.3 70
@vai phong -15.6,7.6 330
@vai khai -14.6,6.8 320
@vai khoa -16.6,6.6 340
@vai hung -15.2,5.6 330
@vai dai -14,5.2 300
@cam ruong
@sang 1

*(Một cô gái đeo máy ảnh đứng trên bờ ruộng, chĩa ống kính về phía đoàn.)*
@can mai 0.8
> **Mai:** Đứng yên! … Rồi, đẹp. Tấm này đặt tên "Tám bánh xe và một đám ngố".
@can phong 0.8
> **Phong:** Bạn chụp người ta mà không xin phép à?
@can mai 0.8
> **Mai:** Thế các bạn đi xe vào bờ ruộng người ta có xin phép không?
@can hung 0.8
> **Hùng** *(nhìn xuống bánh xe ba gác đang lún bùn)*: …Không.
@can khoa 0.8
> **Khoa** *(thì thầm với Phong)*: Áo bạn ấy in "Bách Khoa". Cậu sắp có chị khoá trên rồi đấy.
@can mai 0.8
> **Mai:** Mình nghe thấy đấy nhé. Mình là Mai, năm hai Bách Khoa. Lên đây tình nguyện chụp ảnh tư liệu cho bản.
@can khai 0.8
> **Khải:** Năm hai thì là chị rồi. Chào chị Mai ạ!
@can mai 0.8
> **Mai:** Gọi chị nữa là mình đặt tên ảnh bạn là "Thằng em ngố nhất đoàn".
@can khai 0.8
> **Khải:** …Chào Mai.
@cam rong 1
*(Phong đưa điện thoại: ảnh mờ của Tùng.)*
@di phong -17.2,8.6 1
@quay mai phong
@can phong 0.8
> **Phong:** Bạn đi chụp khắp bản. Có thấy cậu này không? Béo, tóc dựng, đeo máy ảnh.
@can mai 0.8
> **Mai** *(nhìn lâu)*: Không thấy mặt. Nhưng tuần trước mình chụp được cái này.
*(Mai mở máy ảnh: một xe tải phủ bạt đỗ trước nhà kho trên đồi chè, cổng sơn vàng.)*
> **Mai:** Kho chè của Đất Vàng, bên kia cầu treo. Đêm nào cũng có xe ra vào. Mình định chụp gần hơn thì có người ra đuổi.
@can phong 0.8
> **Phong:** Nó ở đó.
@can mai 0.8
> **Mai:** Bạn chắc không?
@can phong 0.8
> **Phong:** Không chắc. Nhưng xe tải vàng ở đâu thì người làm thời vụ ở đó.
@can mai 0.8
> **Mai:** Ảnh của bạn mờ quá. *(cầm điện thoại Phong)* Ảnh mờ thế này thì đi tìm người kiểu gì. Để mình chụp lại cho các bạn.
@co biet_kho_che nhat_ky_mai
@chu NHẬT KÝ ẢNH – máy ảnh của Mai
@cho 2
@chu
@cam ruong 1.2
@cho 1
@toi 1.2
`,
};
