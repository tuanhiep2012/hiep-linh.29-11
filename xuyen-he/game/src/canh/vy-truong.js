/* 3.3 Vy ở điểm trường – lũ trẻ chạy lạc (THOAI.md, phần đầu). Điểm trường (17, −9), sân z −6.7…−1.8 (bộ cảnh ban_may).
   Hướng 0° = nhìn +z (ra đường), 180° = nhìn vào lớp. Sau cảnh: việc vặt tìm 6 đứa trẻ trên đồi phía đông. */
export default {
  ten: 'Vy ở điểm trường',
  bo: 'ban_may',
  goc: {
    san: '17,3.6,4.5 nhin 17,1.4,-6',
    lop: '11.5,2.6,-1.5 nhin 17.5,1.4,-5',
  },
  kich: `
@troi nui
@vai vy 17.4,-4.8 20
@vai phong 15,-0.6 160
@vai khai 13.8,-0.2 150
@vai khoa 16.2,0.2 180
@vai dai 13,0.8 140
@vai bao 17.6,0.6 200
@cam san
@sang 1

*(Điểm trường giữa bản: nhà gạch hai phòng, mái tôn đỏ, mấy tấm pin mặt trời trên mái. Một cô gái áo xanh tình nguyện đứng giữa sân, hét to.)*
@can vy 0.8
> **Vy:** Ai thấy bọn trẻ đâu không? Sáu đứa! Bọn áo rằn ri vào bản, chúng nó sợ, chạy lên đồi hết rồi!
@can phong 0.8
> **Phong:** Bọn tao giúp tìm.
@quay vy phong
@can vy 0.8
> **Vy** *(quay phắt lại)*: …Phong? Phong 11D?! Cậu làm gì ở đây?
@can phong 0.8
> **Phong:** Vy 10C.
@can vy 0.8
> **Vy:** Giờ hết lớp 11 rồi nhé, đừng gọi 10C nữa. *(nhìn cả đoàn)* Anh Khoa Kính, anh Đại 12C, anh Bảo… Cả trường mình lên núi à?
@can dai 0.8
> **Đại:** Tao ra trường rồi. Không tính.
@cam lop 1
@can vy 0.8
> **Vy:** Thôi, chuyện cũ để sau! Chia nhau ra! Đứa nào thấy trẻ thì gọi to, đừng đuổi, chúng nó chạy tiếp đấy!
@chu TÌM 6 ĐỨA TRẺ – đến gần thì đi chậm
@cho 2
@chu
@cho 1
@toi 1.2
`,
};
