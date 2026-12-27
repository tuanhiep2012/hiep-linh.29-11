/* 🎬 1.1 Nhà Phong, sáng đầu hè (THOAI.md) – cảnh mở đầu game. Bộ cảnh nha_phong: phòng (x −6…0), bếp (x 0…4), sân (z 2…9), sân chú Bình (x > 6).
   Chọn với mẹ: me_biet / me_khong_biet. Chú Bình cho can xăng (đổi bằng khuân bao – không có tiền). Ảnh đầu tiên: con Wave. Nối tiếp: 1.2 cổng Bách Khoa. */
export default {
  ten: 'Sáng đầu hè',
  bo: 'nha_phong',
  nhac: 'pho',
  nen: 'sang',   // tiếng nền buổi sáng: chim, gà, xe qua ngõ (am-thanh.js tiengSang)
  tiep: 'cong-bk',
  phu: { tin: { n: 'Tin nhắn – Tùng (23:47, 9 ngày trước)' }, tongdai: { n: 'Tổng đài' }, goiy: { n: 'Gợi ý' } },   // chỉ là giọng (không có look)
  goc: {
    phong: '-1,1.7,1.4 nhin -2,.9,-2.4', ban: '-.4,1.6,-1.9 nhin -2.1,.9,-2.4', anh: '-2.2,1.6,-1.4 nhin -3.6,1.55,-2.9', ngan: '-4.4,1.6,1.8 nhin -5.3,.8,.6',
    bep: '1.8,1.6,1.4 nhin 1.8,1.1,-2.1', san: '-3,2.2,8 nhin .6,.8,5', binh: '4.6,1.8,8.4 nhin 8.4,1,5.8', wave: '1.2,1.3,7.6 nhin -.2,.7,5.6', ra: '-.6,2.2,3.2 nhin 2.5,.6,10', toan: '3,6.2,11.6 nhin -1.5,.8,4.5',
  },
  kich: `
@troi sang
@vai phong -1.5,-1.95 180
@vai mephong 2.3,-2 180
@vai binh 8.8,5.8 300
@xe wave wave 0,5.4 90
@cam phong
@sang 1.6
@chu SÁNG ĐẦU HÈ
@cho 1.4
@chu
*(Phòng Phong. Giấy báo đỗ Bách Khoa trên bàn, cạnh tờ rơi vàng "ĐẤT VÀNG TUYỂN THỜI VỤ HÈ – BAO ĂN Ở". Điện thoại sáng: tin nhắn cuối của Tùng.)*
@cam ban 1
> **Tin nhắn – Tùng (23:47, 9 ngày trước):** *[ảnh mờ: cột mốc ven sông, trời tối]* Đừng ký gì hết.
> **Phong** *(bấm gọi)*: …
> **Tổng đài:** Thuê bao quý khách vừa gọi hiện không liên lạc được…
@can phong .8
> **Phong:** Chín ngày rồi vẫn thuê bao. Nó đi làm thời vụ gì mà mất hút luôn thế…
@cam ban 1
> **Phong:** Bách Khoa. Mẹ dán tờ photo lên tủ lạnh rồi.
> **Phong** *(cầm tờ rơi vàng)*: Tùng cầm một tờ y hệt. Bảo "làm hè kiếm tiền mua ống kính mới".
@di phong -1.7,-1.35 .35
@di phong -3.2,-1.4 .6
@di phong -3.5,-2.1 .35
@quay phong 180
@cam anh 1
> **Phong:** Thằng béo đứng cạnh tao vẫn là nó. Ảnh nào cũng đang ăn.
@di phong -3.4,-.75 .5
@di phong -4.8,.6 .7
@quay phong 270
@cam ngan 1
> **Phong** *(mở ngăn kéo: đôi găng tay cũ)*: Hết đánh nhau rồi. *(đóng ngăn kéo)* Chắc thế.
@di phong -.6,.9 1.1
@di phong .55,.2 .5
@di phong 1.2,-2.1 .7
@quay phong mephong
@cam bep 1
> **Mẹ Phong** *(đang rửa rau, không quay lại)*: Đỗ rồi thì hè này nghỉ cho đàng hoàng, đừng có đánh nhau nữa đấy!
> **Phong:** Con chỉ đi… chơi thôi mẹ.
> **Mẹ Phong:** Đi đâu?
▸ Chọn
- **"Đi tìm thằng Tùng."** ⟨cờ: me_biet⟩
@quay mephong phong
> **Mẹ Phong** *(quay lại)*: Thằng Tùng béo á? …Bố mẹ nó gọi cho mẹ hôm qua. Tìm được thì bảo nó gọi về nhà ngay. Cầm theo cái áo mưa.
- **"Đi chơi với bạn mấy hôm."** ⟨cờ: me_khong_biet⟩
> **Mẹ Phong:** Mấy hôm là mấy hôm? Mang áo mưa đi. Tối nhớ gọi về.
▸ Hết
@quay mephong phong
> **Mẹ Phong:** Con Wave của bố để ngoài sân. Xăng hết rồi đấy, tự lo.
> **Mẹ Phong:** Đừng có để mẹ phải lên đồn công an đón đấy nhá.
@di phong 2.7,-.4 .7
@di phong 2.3,1.3 .6
@di phong 1.9,2.8 .6
@di phong 1.6,4.9 .8
@cam toan 1.6
@cho 1.2
@cam san 1.2
*(Kim xăng chạm đáy. Bên kia rào, chú Bình hàng xóm đang vật lộn với chồng bao xi măng.)*
@quay binh phong
@cam binh 1
> **Chú Bình:** Phong đấy à? Đỗ Bách Khoa rồi hả, giỏi quá! Đỡ chú mấy bao này vào sân cái, lưng chú sắp gãy rồi.
@quay phong binh
> **Phong:** Vâng, chú để đấy cháu khuân cho.
@di phong 7.6,6 1
@toi .6
*(Bốn bao xi măng vào sân. Chú Bình chống lưng đứng nhìn.)*
@cho .4
@sang .6
> **Chú Bình:** Ơ, khoẻ ghê. Thôi, chú có can xăng thừa đây, đổ vào mà đi. Chú không lấy tiền đâu, lấy tiền thì chú thành người xấu à.
@do can_xang 1
> **Phong:** Cháu cảm ơn chú.
> **Gợi ý:** Không có tiền trong game. Muốn có gì thì **giúp người khác** hoặc **đổi đồ**.
@di phong -1.2,6.6 1.2
@quay phong wave
@cam wave 1
> **Gợi ý:** Gặp biểu tượng 📷 trên bản đồ thì bấm **E** để chụp bằng điện thoại. Ảnh nằm trong Nhật ký.
@anh wave Con Wave của bố
> **Phong:** Ảnh đầu tiên. Thằng Tùng mà thấy thì chê bố cục ngay.
@len phong wave
@cam san 1
@no wave tit
> **Phong** *(đạp nổ lần 1)*: …
@no wave tit
> **Phong** *(lần 2)*: …
@no wave no
> **Phong** *(lần 3, xe nổ)*: Lần nào cũng phải đạp ba phát mới nổ.
@cam ra 1
@chay wave 2.5,7 1
@chay wave 2.5,14 1.6
@toi 1
`,
};
