/* 2.1 Gặp Khoa Kính (THOAI.md). Gốc gạo nam đường làng (−32.8, 3.6); Wave chết máy giữa đường. Hướng 270° = nhìn −x (vào làng). */
export default {
  ten: 'Gặp Khoa Kính',
  bo: 'lang_ben_do',
  goc: {
    rong: '-27.2,3.4,-4.6 nhin -31.4,0.9,1.4',
    xe: '-28.6,1.5,-2.4 nhin -30.6,0.7,0.4',
    het: '-26,5,-6 nhin -31,1,1.2',
  },
  kich: `
@troi chieu
@xe wave wave -25,0.5 270
@xe dream dream -23.6,-0.5 270
@vai phong 0,0
@vai khai 0,0
@len phong wave
@len khai dream
@vai khoa -31.6,2.15 330
@lam khoa ngoi
@cam rong
@sang 1

*(Wave chết máy giữa đường làng. Dưới gốc gạo, một cậu đeo kính cận ngồi đọc sách.)*
@chay wave -30.6,0.5 2.2 &
@chay dream -29.2,-0.5 2.3
@cam xe 0.8
@lam phong dap
@no wave tit
> **Phong** *(đạp)*: … …
@no wave tit
@can khai 0.8
> **Khải:** Ba phát chưa đủ, giờ đòi bốn.
@lam phong lai
@lam khoa dung
@quay khoa phong
@can khoa 0.8
> **Khoa** *(ngẩng lên, đẩy kính)*: Phong? Khải bãi sông?? Hai ông đi cùng nhau là thế giới sắp tận thế à?
@can phong 0.8
> **Phong:** Khoa đấy à? Mày về quê à?
@can khoa 0.8
> **Khoa:** Tớ về quê ngoại nghỉ hè. Định đọc sách, tránh xa đánh nhau. Kế hoạch hoàn hảo cho tới đúng giây này.
@can phong 0.8
> **Phong:** Thằng Tùng mất tích rồi. Mày có thấy nó qua đây không?
@can khoa 0.8
> **Khoa** *(gập sách)*: …Tùng 11D? Tuần trước có một đám thanh niên lạ ở với "công ty đo đất" ngoài bãi bồi. Tớ không để ý mặt.
> **Khoa:** Nhưng Bà Sáu đầu đình thì biết hết mọi chuyện. Cả chuyện nhà tớ có mấy con gà.
@can khai 0.8
> **Khải:** Thế đi cùng luôn đi, đỡ phải chỉ đường.
@can khoa 0.8
> **Khoa:** Cậu có biết tỉ lệ thương tích khi đi cùng hai người các cậu là bao nhiêu không?
@can phong 0.8
> **Phong:** Tao không biết.
@can khoa 0.8
> **Khoa:** Tớ cũng không biết. Đấy mới là vấn đề.

*(Khoa rút trong sách ra một tờ giấy gấp tư.)*
> **Khoa:** Mà khoan. Hôm qua công ty đó phát cho ông ngoại tớ tờ "thoả thuận nhượng ruộng". Sai năm lỗi chính tả. "Bên nhượng" viết thành "bên nhường". Công ty gì mà làm giấy tờ như học sinh lớp ba.
> **Khoa:** Tớ đi. Giấy tờ của bọn này sai lỗi chính tả, tớ muốn biết còn sai gì nữa.
@cam het 1.4 &
@chu KHOA "KÍNH" NHẬP ĐOÀN
@cho 2
@chu

*(Khoa nhìn con Wave.)*
@quay khoa wave
@cam xe 0.8
> **Khoa:** Bugi mới mà vẫn chết máy thì là do xăng có nước. Cậu đổ xăng ở đâu thế?
@can phong 0.8
> **Phong:** Can xăng chú hàng xóm cho tao.
@can khoa 0.8
> **Khoa:** Can để lâu trong kho thì đọng nước. Hiểu rồi. Xả bình đi rồi đổ xăng mới.
@cho 0.5
@toi 1.2
`,
};
