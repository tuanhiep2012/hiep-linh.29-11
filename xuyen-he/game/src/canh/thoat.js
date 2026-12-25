/* 🎬 5.4 – Thoát qua mái tôn, Bò Tót chặn giữa hẻm, kẹt vai ở khe hẹp; về khu trọ đọc bản sao (THOAI.md). Bộ cảnh hem_pho đêm (hẻm z −3.5…30). Cờ ban_sao_khang. */
export default {
  ten: 'Khe hẹp',
  bo: 'hem_pho',
  o: { pho: true, giaiToa: true },
  goc: { hem: '0,1.8,22 nhin 0,1.2,14', khe: '1.4,1.5,15.4 nhin -1,1.3,13.6', san: '-2.4,1.7,40 nhin 0,1.2,36' },
  kich: `
@troi dem
@vai botot 0,13 0
@vai phong 0,19 180
@vai quan 0.8,19.6 180
@vai minh -0.6,20.2 180
@cam hem
@sang .6
*(Giữa hẻm, một gã to như cánh cửa, cổ to hơn đầu, chặn ngang.)*
> **Bò Tót:** Qua được tao đã!
@di quan -1.5,15.2 .8
@di phong -1.5,15.6 .9
@di minh -1.5,16.2 1
> **Quân:** Không qua! Rẽ trái! *(kéo Phong rẽ vào khe hẹp giữa hai nhà – Bò Tót kẹt vai)*
@di botot -1.2,14 1
@cam khe .8
> **Bò Tót** *(gầm)*: Mày chạy được đêm nay thôi!
> **Minh** *(thở hồng hộc)*: Em… em ghét chạy.
> **Quân:** Em giao hàng ba năm, ngày nào cũng chạy thế này!
@toi .8
@vai botot 30,30 0
@vai phong 0,36 0
@vai minh 0.8,36.4 340
@vai quan -0.8,36.4 20
@vai khoa 0,38.4 180
@vai long 1.6,38 220
@vai trang -1.6,38 160
@cam san
@sang .8
*(Về tới khu trọ.)*
> **Khoa** *(đọc bản sao dưới đèn)*: Đủ để biết chúng làm gì. Chưa đủ để bắt. Bản sao thì ai cũng bảo là giả được.
> **Phong:** Mai tao mang đi hỏi một người.
@quay phong long
> **Phong** *(quay sang Long)*: Khang bảo đêm phá khu trọ, chúng nó cho người cầm giấy giả ra Bãi Gió đón thằng Tùng đi.
> **Long** *(bấm điện thoại, gõ, gửi)*: Đội của ông già tao ngồi trước đồn Bãi Gió từ sáng nay. Giờ ông ấy biết thêm giờ chúng nó đến.
> **Phong:** Có đủ người không anh?
> **Long:** Ông già tao không bao giờ cử thiếu người.
@co ban_sao_khang
@chu BẰNG CHỨNG: 3/4 + BẢN SAO
@cho 1.6
@chu
@toi 1
`,
};
