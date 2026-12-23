/* 2.6 sau trận Cai Lực: bờ sông – cột mốc "BẾN ĐÒ" (24.6, 2.2) → nắp ống kính; anh Lành đến, chụp sổ chấm công; Ba Sẹo lẻn ra bụi lau.
   Hướng 0° = nhìn +z, 90° = nhìn +x (ra sông). Đồ nhận bằng @do (DO trong luu.js). */
export default {
  ten: 'Bờ sông – cột mốc',
  bo: 'lang_ben_do',
  goc: {
    rong: '20.4,3.2,6.4 nhin 24.6,0.6,2.2',
    moc: '23.2,1.4,3.8 nhin 24.6,0.3,2.4',
    duong: '17,3.4,-3.6 nhin 21,0.9,0.4',
    lau: '22,2.6,7.6 nhin 26,0.6,9',
  },
  kich: `
@troi chieu
@vai phong 23.6,3.4 60
@vai khai 22.2,4.2 70
@vai khoa 21.8,2.8 80
@vai hung 21.2,4.6 70
@vai dai 20.6,3.4 80
@vai baseo 23.6,6.8 180
@cam rong
@sang 1

*(Phong ra bờ sông, đứng đúng chỗ cột mốc trong ảnh. Dấu giày lún trong bùn. Một nắp ống kính rơi trong cỏ.)*
@di phong 24.2,2.9 1.2
@cam moc 1
@lam phong vay
@cho 0.8
@lam phong dung
> **Phong** *(nhặt lên)*: …
@can khai 0.8
> **Khải:** Của thằng Tùng à?
@can phong 0.8
> **Phong:** Nó dán chữ "T" lên nắp, vì sợ lẫn với máy của câu lạc bộ.
@do nap_ong_kinh 1
@chu MANH MỐI: NẮP ỐNG KÍNH
@cho 1.6
@chu
*(Tiếng xe máy. Anh Lành và hai dân quân.)*
@vai lanh 14,-0.4 90
@cam duong 1
@di lanh 20.6,1.4 2
@can lanh 0.8
> **Anh Lành:** Không ai bị nặng chứ? Bà Sáu gọi anh. Bảo "bọn trẻ ra bãi bồi rồi, nhanh lên không chúng nó đánh chết lão Cai".
@can dai 0.8
> **Đại:** Không ai chết đâu anh. Mệt thôi.
@can lanh 0.8
> **Anh Lành** *(xem sổ)*: Sổ chấm công này là chứng cứ. Các em chụp lại mà mang theo, bản gốc anh giữ, anh lập biên bản.
> **Anh Lành:** Còn thằng bạn các em – anh báo lên huyện, nhưng nó bị đưa đi khỏi xã từ hôm đó rồi, anh không với tới được.
@do anh_so_cham_cong 1
@chu BẰNG CHỨNG 1/4: ẢNH SỔ CHẤM CÔNG
@cho 1.8
@chu
*(Trong lúc lộn xộn, Ba Sẹo lẻn ra bờ sông, chạy vào bụi lau.)*
@cam lau 0.8
@di baseo 25.6,10.5 1.4
@vai baseo 40,40
@can dai 0.8
> **Đại:** Ơ. Thằng sẹo đâu rồi?
@can lanh 0.8
> **Anh Lành:** …Chết tiệt.
@cho 0.8
@chu HẾT CHẶNG 1 · LÀNG BẾN ĐÒ
@cho 2.4
@toi 1.4
`,
};
