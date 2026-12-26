/* 2.7 Đêm cắm trại bờ sông (cảnh lắng, THOAI.md). Bãi bồi sát sông, lửa trại ở (23, 13) (@bo lua). Hồi tưởng lớp 11 bằng @mau vang (giọng Tùng, không có hình).
   Cuối cảnh: chọn ngồi cạnh 1 người (TT +2). Hướng 0° = nhìn +z, 90° = nhìn +x (ra sông). */
export default {
  ten: 'Đêm cắm trại bờ sông',
  bo: 'lang_ben_do',
  goc: {
    rong: '19.6,3.2,17.4 nhin 23,0.5,13',
    lua: '21.4,1.2,14.6 nhin 23,0.5,13',
    song: '22,1.6,11 nhin 30,0.6,12',
  },
  kich: `
@troi dem
@bo lua 23,13
@xe xe wave 21,10 100
@vai phong 22,13.4 110
@vai khai 23.4,14.4 190
@vai khoa 24.2,13.2 260
@vai hung 23.2,11.8 350
@vai dai 21.8,11.9 40
@lam phong ngoi
@lam khai ngoi
@lam khoa ngoi
@lam hung ngoi
@lam dai ngoi
@cam rong
@sang 1.4

*(Lửa trại bờ sông. Đại đã ngủ. Hùng vá săm. Khoa đọc sổ chấm công trong ảnh. Khải nướng ngô.)*
@can hung 0.8
> **Hùng:** Thằng Tùng là bạn thân mày à?
@can phong 0.8
> **Phong:** Hồi tao mới chuyển vào trường Hắc Long, nó là đứa đầu tiên chặn tao.
> **Phong:** Thua xong, nó thành đứa duy nhất đứng cạnh tao.
@cam lua 1.2
@toi 0.6
@mau vang
@chu LỚP 11 · SÂN SAU
@sang 0.6
*(Hắc Long Hội vây Phong ở sân sau. Một thằng béo tóc dựng chạy tới, đứng cạnh Phong, run run giơ nắm đấm.)*
> **Tùng:** Tao… tao đánh không lại bọn nó. Nhưng thua mày thì mày là người của 11D. Tao đứng đây.
@chu
@toi 0.6
@mau thuong
@sang 0.6
*(Cắt về hiện tại: lửa trại lách tách.)*
@can khai 0.8
> **Khải:** …Nghe cảm động thế. Mai tao vẫn hạ nhiều hơn mày.
@can khoa 0.8
> **Khoa:** Theo bảng đếm thì hôm nay cậu thua ba đứa.
@can khai 0.8
> **Khải:** Bảng đếm có lỗi kỹ thuật.
@can dai 0.8
> **Đại** *(nói mớ)*: …Xôi…
@cam rong 1
▸ Chọn
- **"(ngồi cạnh Khải)"** TT Khải +2
@can khai 0.8
> **Khải:** Này. Lúc thằng Cai bảo "chuyển đi khắp nơi"… mày có nghĩ là nó…
@can phong 0.8
> **Phong:** Tao không nghĩ thế.
@can khai 0.8
> **Khải:** Tao cũng không. Tao chỉ hỏi để nghe mày nói câu đấy thôi.
- **"(ngồi cạnh Khoa)"** TT Khoa +2
@can khoa 0.8
> **Khoa:** Tớ đã tính. Nếu Tùng bị chuyển lên Bản Mây thì chúng ta chậm ít nhất bảy ngày.
@can phong 0.8
> **Phong:** Còn bao lâu nữa nhập học?
@can khoa 0.8
> **Khoa** *(đẩy kính)*: Hai mươi sáu ngày. Đủ. Nếu không ai trong đoàn bị gãy chân.
> **Khoa:** …Và nếu cậu không bắt tớ leo cái gì cao.
- **"(ngồi cạnh Hùng)"** TT Hùng +2 ⟨cờ: hung_muon_xem_bien⟩
@can hung 0.8
> **Hùng:** Ông có biết biển trông thế nào không?
@can phong 0.8
> **Phong:** Tao xem rồi. Hồi lớp 9 trường cho đi tham quan.
@can hung 0.8
> **Hùng:** Có to bằng sông không?
@can phong 0.8
> **Phong:** To hơn nhiều. Nhìn mãi không thấy bờ bên kia.
@cam song 1.2
> **Hùng** *(im lặng, nhìn sông)*: To hơn sông nhà tao à? …Tao muốn xem.
- **"(ngồi cạnh Đại)"** TT Đại +2
@can phong 0.8
> **Phong:** Đại, mày ngủ chưa?
@can dai 0.8
> **Đại** *(mắt nhắm)*: …Ngủ.
@can phong 0.8
> **Phong:** Hôm nay mày đỡ cho tao bốn cú.
@can dai 0.8
> **Đại** *(vẫn nhắm mắt)*: Năm. Đếm cho chuẩn.
▸ Hết
@cam rong 1.4
@cho 1.2
@toi 1.6
`,
};
