/* 3.8 Đêm trên đồi chè – cảnh lắng (THOAI.md). Lửa trại trên đồi (31, −6) bộ cảnh ban_may.
   Mai: cờ mai_to_cau (từ đây Mai – Phong xưng tớ – cậu), TT Mai +2. Chọn thêm 1 người trò chuyện (TT +2): Vy / A Páo (cờ dai_day_boi) / Khải. */
export default {
  ten: 'Đêm trên đồi chè',
  bo: 'ban_may',
  goc: { lua: '34.4,2.2,-2.4 nhin 31,0.6,-6', doi: '30,1.3,-3.4 nhin 31.4,1,-4.8' },
  kich: `
@troi dem
@vai mai 31.4,-4.4 200
@lam mai ngoi
@vai phong 30.2,-4.6 160
@lam phong ngoi
@vai vy 33,-6.6 270
@lam vy ngoi
@vai apao 29.4,-7.4 60
@lam apao ngoi
@vai khai 32.2,-7.8 330
@lam khai ngoi
@vai dai 28.6,-5.6 90
@lam dai ngoi
@nhac buon
@cam lua
@sang 1.4
@cam doi 1
> **Mai:** Sao lại đi xa thế chỉ vì một đứa bạn?
> **Phong:** Vì nếu tao mất tích, nó cũng sẽ đi tìm tao.
> **Mai:** Chắc không?
> **Phong:** Chắc. Nó béo, chạy chậm, đánh không lại ai. Nhưng nó vẫn đi.
@cho 0.8
> **Mai** *(im một lúc)*: …Hồi năm nhất mình cũng có một đứa bạn như thế. Cùng phòng, cùng đi chụp ảnh.
> **Mai:** Hè năm ngoái nó về quê, rồi không liên lạc được nữa. Mình gọi mấy lần, rồi thôi. Mình bảo chắc nó bận.
> **Mai:** Đến giờ mình vẫn không biết là nó bận thật, hay là mình đã không đi tìm.
> **Phong:** …Thế thì đi tìm đi.
> **Mai:** *(cười)* Bạn nói như thể dễ lắm.
> **Phong:** Không dễ. Nhưng đi rồi thì không phải nghĩ nữa.
> **Mai** *(giơ máy ảnh)*: Nhìn đây. *(chụp)* …Tấm này không phải ngố đâu.
> **Mai:** Đằng nào tớ cũng phải về Bách Khoa. Cho tớ đi cùng, tớ chụp hết đường đi. Lúc tìm được bạn cậu, phải có người chụp lại chứ.
> **Phong:** Cậu đi cùng thì Vy sẽ đi nhanh hơn. Nó chở cậu mà.
> **Mai:** Đấy là cậu đồng ý theo kiểu của cậu à?
> **Phong:** Ừ.
@co mai_to_cau
@cam lua 1.2
@chu TRÒ CHUYỆN QUANH LỬA
@cho 1.4
@chu
▸ Chọn
- **"Vy, chưa ngủ à?"** TT Vy +2
@can vy 0.8
> **Vy:** Cậu biết vì sao tớ chạy nhanh không?
> **Phong:** Mày tập à?
> **Vy:** Nhà tớ cách trường bảy cây, không có xe. Ngày nào cũng chạy. Chạy đến lớp mười thì né được cả đòn của cả trường. Trừ cậu.
> **Vy:** Bọn trẻ ở bản đi học còn xa hơn thế. Thế nên tớ lên đây.
> **Phong:** Mai mày cần chạy đi gọi ai thì bảo tao đi cùng.
> **Vy:** Tớ chạy nhanh hơn cậu mà. Cậu cần gì thì gọi tớ mới đúng.
- **"A Páo, ngủ đi."** TT A Páo +2 ⟨cờ: dai_day_boi⟩
@can apao 0.8
> **A Páo:** Anh ơi, biển có sóng thật à? Sóng có to bằng đồi chè không?
> **Phong:** Có hôm to, có hôm nhỏ.
> **A Páo:** Em sẽ nhảy qua sóng. Như nhảy qua bậc ruộng ấy.
@can dai 0.8
> **Đại** *(mắt nhắm)*: Nhảy qua sóng thì phải biết bơi đã. Tao dạy cho.
- **"Khải, mày còn thức à?"** TT Khải +2
@can khai 0.8
> **Khải:** Hôm nay mày hét to nhất từ hồi tao biết mày.
> **Phong:** Tao thấy nó.
> **Khải:** Tao cũng thấy. *(ném que củi vào lửa)* Mặt nó vẫn tròn. Thế là chúng nó vẫn cho nó ăn. Bảng đếm hôm nay: mày hơn tao hai. Tao không cãi.
▸ Hết
@co tt_mai_dem
@cam lua 2
@cho 1
@toi 1.4
`,
};
