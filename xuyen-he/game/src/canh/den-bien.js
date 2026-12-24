/* 🎬 4.1 Đến biển (THOAI.md, cảnh lắng). Bộ cảnh bai_gio: đoàn đứng trên bãi cát dưới chân đê kè (x ≈ −36),
   A Páo chạy xuống mép nước (z ≈ 15). Câu theo cờ: hung_muon_xem_bien, dai_day_boi. Cờ den_bien. */
export default {
  ten: 'Đến biển',
  bo: 'bai_gio',
  goc: { rong: '-44,4.5,-2 nhin -34,0.8,12', mep: '-30,1.6,9 nhin -35,1,15', anh: '-38,1.5,10 nhin -34,1.2,13.5' },
  kich: `
@troi bien
@vai apao -36,4 180
@vai hung -33,9 180
@vai dai -31,8 200
@vai khoa -37.6,6 160
@vai khai -34.6,6.6 170
@vai vy -32.4,6.2 190
@vai mai -38.6,9.4 120
@vai phong -35.4,7.4 180
@cam rong
@sang 1.2
@di apao -35,14.6 2.6
@cho 1
@cam mep 1.4
> **A Páo:** …To thế này à.
@di apao -35,14 0.6
@cho 0.4
@di apao -35,15.2 0.8
@can hung 0.8
> **Hùng** *(đứng cạnh, ống quần xắn)*: To hơn sông nhà tao thật. Nhìn mãi không thấy bờ bên kia.
?hung_muon_xem_bien @quay hung phong
?hung_muon_xem_bien > **Hùng:** Ông nói đúng. *(nhìn Phong)* Cảm ơn ông.
@can dai 0.8
> **Đại:** Bơi thi không?
@can khoa 0.8
> **Khoa:** Không ai mang quần bơi.
> **Đại:** Thì bơi quần đùi.
?dai_day_boi @di dai -34,14 1.4
?dai_day_boi > **Đại:** Páo! Lại đây tao dạy bơi. Bài một: nằm ngửa, thả lỏng, đừng hoảng.
?dai_day_boi > **A Páo:** Em hoảng rồi ạ!
@cam anh 1.2
@lam mai chup
> **Mai** *(chụp)*: …Tấm này đặt tên "Lần đầu thấy biển". Không đặt tên vui được. Tấm này đẹp thật.
@co den_bien
@chu BÃI GIÓ
@cho 2
@chu
@toi 1.2
`,
};
