/* 🎬 4.8 Đêm bãi biển – cảnh lắng, Long (THOAI.md). Bộ cảnh bai_gio đêm: lửa trại (−22, 8) (@bo lua bat), bia V ở đầu đê (−30, −4.2).
   ?khai_nghi_long: "Thằng Khải đoán đúng." Chọn với Long (TT Long +2), rồi chọn thêm 1 người quanh lửa (TT +2).
   Cờ long_ke_chuyen, lua_trai (mở lưu ở lửa trại – chưa làm). Hồi máu cả đoàn: nói ở cuối. */
export default {
  ten: 'Đêm bãi biển',
  bo: 'bai_gio',
  goc: { lua: '-22,3.2,13.6 nhin -22,.6,8', long: '-27.4,1.3,5.6 nhin -29.4,1.1,3.6', bia: '-27.8,1.4,4.6 nhin -30,1.6,-4.2', ngoi: '-24.6,1.2,9.6 nhin -22,.8,8' },
  kich: `
@troi dem
@bo lua bat
@vai khai -20.6,8.6 250
@lam khai ngoi
@vai hung -21,6.8 300
@lam hung ngoi
@vai dai -23.4,9.4 120
@lam dai ngoi
@vai vy -22.6,6.6 20
@lam vy ngoi
@vai mai -21.4,9.6 200
@lam mai ngoi
@vai khoa -23.8,7.4 70
@lam khoa ngoi
@vai minh -20.4,7.4 280
@lam minh ngoi
@vai hai -24.6,8.6 100
@lam hai ngoi
@vai apao -22,10.4 180
@lam apao ngoi
@vai long -29.4,3.6 200
@lam long khoanh
@vai phong -23,5 200
@cam lua
@sang 1.6
@chu ĐÊM BÃI BIỂN
@cho 1.4
@chu

*(Lửa trại trên bãi cát. Cả đoàn ngủ quanh lửa, A Páo không chịu vào lều, nằm ngửa nhìn sao. Long ngồi xa hơn, nhìn về phía đầu đê – tấm bia chữ V sáng mờ dưới đèn đường.)*
@di phong -28.6,4.6 2
@lam phong ngoi
@cam long 1.2
> **Phong** *(ngồi xuống cạnh)*: Anh không ngủ à?
> **Long:** Ngủ ngoài trời ba tháng rồi. Quen.
@cam bia 1.2
> **Long:** Cái kè kia. Mày đọc bia chưa?
> **Phong:** Tập đoàn V.
> **Long:** Ông già tao làm đấy.
> **Phong:** …
@cam long 1.2
> **Long:** Tao là thằng bỏ nhà trên TV.
?khai_nghi_long > **Long:** Thằng Khải đoán đúng.
> **Long:** Ba tháng trước tao cãi nhau với ông già, ông bảo tao chỉ biết phá. Tao đi luôn.
> **Long:** Đi qua cầu Bãi Sậy, qua đường lên Bản Mây, giờ đến cái kè này. Chỗ nào cũng có bia của ông ấy. Tao đi để không phải nhìn thấy ông, mà đi đến đâu cũng thấy.
> **Long:** Giấy tờ của bọn Đất Vàng có dấu một "đối tác" từng xin hợp tác với Tập đoàn V. Ông già tao từ chối, nhưng không biết chúng làm những trò này.
> **Phong:** Anh định làm gì?
@lam long cuoi
> **Long:** Mày cứ đánh. Phần giấy tờ để ông già tao lo. *(cười nửa miệng)* Lần đầu tao định nhờ ông ấy một việc tử tế.
▸ Chọn
- **"Anh gọi cho bố anh đi."** ⟨cờ: long_se_goi_bo⟩ TT Long +2
> **Long:** Chưa. Khi nào có cái để nói thì gọi.
- **"Sáng mai em kể cho cả đoàn nhé?"** TT Long +2
> **Long:** Kể đi. Đằng nào thằng Khải cũng kể trước mày.
▸ Hết
@co long_ke_chuyen
@di phong -24,6.6 2
@lam phong ngoi
@cam ngoi 1.2
@chu TRÒ CHUYỆN QUANH LỬA · CHỌN 1 NGƯỜI
@cho 1.2
@chu
▸ Chọn
- **"Hải, ngủ chưa?"** TT Hải +2
> **Hải:** Anh. Lên phố… người có đông không?
> **Phong:** Đông. Đi đâu cũng chen.
> **Hải:** Tôi chưa ở chỗ nào không thấy biển.
> **Phong:** Lên phố thì mày nhìn bọn tao. Bọn tao ồn như sóng.
@lam hai cuoi
> **Hải** *(cười, lần đầu)*: …Ừ. Ồn thật.
- **"Minh, sao chưa ngủ?"** TT Minh +2
> **Minh:** Em nghỉ việc rồi, hè này không có lương. Mẹ em mà biết…
> **Phong:** Mày làm thêm để làm gì?
> **Minh:** Mua máy tính mới. Máy cũ chạy chậm như anh Đại.
> **Đại** *(mắt nhắm)*: Tao nghe thấy.
> **Minh:** Thôi kệ. Máy cũ vẫn lấy được ảnh gốc. Thế là nó xứng đáng chạy thêm một năm nữa.
- **"Páo, nhìn gì đấy?"** TT Páo +2
> **A Páo:** Anh ơi, sao trên biển nhiều hơn sao trên núi.
> **Phong:** Vì ở đây không có gì che.
> **A Páo:** Em sẽ kể cho mế. Mế chưa thấy biển, nhưng mế thấy sao rồi. Em bảo mế: sao ở biển cũng là sao ở núi, chỉ nhiều hơn.
▸ Hết
@co lua_trai
@chu LỬA TRẠI · CẢ ĐOÀN HỒI SỨC
@cho 1.8
@chu
@toi 1.2
`,
};
