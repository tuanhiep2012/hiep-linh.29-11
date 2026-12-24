/* 3.4 Nhiệm vụ phụ "Hộp vắc-xin lên Bản Cao" – trạm y tế đầu bản (THOAI.md). Trạm ở (−20, −8), cửa nhìn ra đường.
   Lựa chọn: QM +3 hoặc cờ biet_ban_cao. Cờ nhan_vac_xin → mở điểm "Khúc cua lên Bản Cao". */
export default {
  ten: 'Trạm y tế Bản Mây',
  bo: 'ban_may',
  goc: { tram: '-18,2.6,0.6 nhin -20,1.4,-5.6' },
  kich: `
@troi nui
@vai seo -20.6,-4.8 30
@xe xeseo xemay -21.8,-4.2 90
@vai vy -18.6,-2.4 200
@vai phong -17.4,-2.8 220
@vai khai -16.6,-2 230
@vai khoa -18.2,-1.4 200
@vai dai -16.2,-3.2 240
@cam tram
@sang 1
> **Vy:** Anh Seo! Bọn em đưa bà con bị xước sang đây.
@can seo 0.8
> **Anh Seo:** Ngồi hết vào ghế. Ai chảy máu trước thì vào trước, cái này không có xếp hàng đâu.
@can vy 0.8
> **Vy:** Anh Seo người bản mình đấy. Học y dưới xuôi ba năm, xong là về ngay, không ở lại thành phố.
@can seo 0.8
> **Anh Seo:** Ở lại thì ai khám cho mế? *(cười)* Dưới xuôi nhiều bác sĩ rồi.
@cho 0.6
> **Anh Seo** *(nhìn thùng xốp, nhíu mày)*: Mấy đứa khoẻ chân không? Anh nhờ một việc.
> **Anh Seo:** Bản Cao trên đỉnh đồi có chín đứa trẻ chưa tiêm. Vắc-xin phải giữ lạnh, cả bản chỉ tủ của trạm là lạnh được.
> **Anh Seo:** Đường lên lở từ trận mưa hôm trước, xe máy không lên được. Anh đi bộ thì trạm không còn ai.
@can khoa 0.8
> **Khoa:** Thùng đá giữ lạnh được bao lâu ạ?
@can seo 0.8
> **Anh Seo:** Bốn mươi phút. Quá là hỏng, không có tiêm được đâu.
@can khai 0.8
> **Khải:** Bốn mươi phút leo núi. Được. Tao chạy nhanh hơn thằng Phong.
@can seo 0.8
▸ Chọn
- **"Anh đưa thùng đây, bọn em đi ngay."** QM +3
> **Anh Seo:** Đi lối bờ suối, đừng đi đường lớn. Gần đây có người lạ hay đứng ở khúc cua.
- **"Sao Bản Cao không xuống trạm ạ?"** ⟨cờ: biet_ban_cao⟩
> **Anh Seo:** Bản Cao là mấy nhà không chịu ký giấy cho Lý Bạ. Từ hôm đó có người chặn đường, ai xuống chợ cũng bị hỏi. Mế ở đấy sợ, không dám cho con xuống.
▸ Hết
@co nhan_vac_xin
@chu MANG THÙNG VẮC-XIN LÊN BẢN CAO
@cho 1.6
@chu
@toi 1
`,
};
