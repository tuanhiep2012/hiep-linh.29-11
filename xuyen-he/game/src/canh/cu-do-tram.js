/* 🎬 "Cụ Đồ say nắng" – trạm y tế xã (11.4, −7), bộ lang_ben_do. Lựa chọn: tung_o_tram. Cờ cuu_cu_do, QM +10. */
export default {
  ten: 'Trạm y tế xã',
  bo: 'lang_ben_do',
  goc: { tram: '9,1.6,-2.6 nhin 11.4,1.2,-5.6' },
  kich: `
@troi chieu
@vai man 11.6,-6 180
@vai cudo 12.6,-5.4 230
@lam cudo ngoi
@vai phong 10.6,-4.2 20
@vai khai 9.8,-3.6 30
@vai khoa 11.6,-3.4 0
@cam tram
@sang .8
*(Trạm y tế xã: nhà cấp bốn quét vôi xanh, sân có giàn mướp, cửa sổ chấn song, biển chữ thập đỏ. Cô Mận – y sĩ – chạy ra.)*
> **Cô Mận:** Giời ạ, cụ lại ra đồng giữa trưa! Đặt cụ lên giường kia, nhẹ thôi.
> **Cô Mận** *(chườm khăn, cho uống oresol)*: May mà các cháu đưa về sớm. Để lâu thì khổ.
@can cudo .8
> **Cụ Đồ** *(tỉnh dần, nheo mắt)*: …Thằng nào cõng tao đấy?
> **Phong:** Cháu ạ. Cháu ở phố về, tìm bạn.
> **Cụ Đồ:** Phố về mà lưng khoẻ ra phết.
@can man .8
> **Cô Mận:** Cả xã có mỗi cô với cái tủ thuốc này. Cháu nào ngã, đứt tay, đánh nhau sứt đầu – cô không hỏi, cô băng.
> **Cô Mận:** Nhưng hỏi thật, mấy đứa định gây chuyện với bọn lều ngoài bãi bồi phải không?
▸ Chọn
- **"Bọn cháu chỉ tìm bạn thôi ạ."** QM +3
  > **Cô Mận:** Ừ, tìm bạn thì đánh ít thôi. Đánh nhiều thì ghé đây.
- **"Nếu cần thì vâng ạ."** ⟨cờ: tung_o_tram⟩
  > **Cô Mận** *(im một lúc)*: Hôm trước có thằng bé làm cho công ty vào đây xin thuốc đau đầu. Tóc dựng, đeo máy ảnh. Nó bảo đêm không ngủ được.
  > **Khải:** Tùng đấy.
▸ Hết
@co cuu_cu_do qm=10
@chu TRẠM Y TẾ XÃ · QUÝ MẾN +10
@cho 1.4
@chu
@toi .8
`,
};
