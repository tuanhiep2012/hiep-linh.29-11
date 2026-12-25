/* 🎬 5.4 – Nghe lén phòng luật sư Khang, chụp bản sao, bị bắt gặp (THOAI.md). Bộ cảnh toa_khang: phòng Khang x 2…10.4, z −7…−1, bàn (7, −4.6). */
export default {
  ten: 'Phòng ông Khang',
  bo: 'toa_khang',
  goc: { cua: '4,1.6,.8 nhin 7,1.2,-4.6', khang: '5.6,1.5,-3 nhin 7.4,1.3,-5.4', ban: '6.2,1.9,-3.4 nhin 7,.8,-4.6', cua2: '7.4,1.6,-3 nhin 5,1.3,-1' },
  kich: `
@troi dem
@vai khang 7.4,-5.4 0
@vai phong 4.6,-0.4 180
@vai minh 5.4,-0.2 180
@vai quan 3.8,-0.2 170
@nhac cang
@cam cua
@sang .8
*(Phòng Khang hé cửa. Ông ta đang nghe điện thoại, lưng quay ra cửa. Giọng đều như đọc văn bản.)*
@quay khang 0
@cam khang 1
> **Luật sư Khang:** …Vâng, anh Cả. Két đã chuyển sang toà nhà mới chiều nay. Ở đây còn bản sao để làm việc.
> **Luật sư Khang:** Thằng nhóc ở Bãi Gió thì yên tâm, hồ sơ trộm cắp đầy đủ. Thằng nhóc không chịu im thì cho nó thành kẻ trộm.
> **Luật sư Khang:** Vâng, đêm phá khu trọ em cho người cầm giấy chuyển lên huyện ra đón nó. Ra khỏi xã là không ai tìm được. Em làm việc theo đúng quy trình.
@can phong .8
> **Phong** *(nghiến răng, Quân giữ vai lại)*: …
@di khang 5,1.4 2.4
@vai khang 30,30 0
*(Khang cúp máy, đi ra hành lang. Phong, Minh, Quân lẻn vào. Tủ hồ sơ khoá. Trên bàn: một chồng bản sao, dấu đỏ "Đất Vàng" và dấu của bốn xã.)*
@di phong 6.6,-3.6 1.4
@di minh 7.4,-3.6 1.4
@di quan 6,-3 1.4
@cam ban 1
@lam minh chup
> **Minh** *(chụp từng tờ)*: Bản sao hợp đồng. Dấu xã giả. Bản quy hoạch "giai đoạn hai" bản đầy đủ – chữ ký ông Cả Hổ.
> **Quân:** Anh ơi, két đâu?
> **Phong:** Chuyển rồi. Sang toà nhà mới.
@vai khang 5,-1.2 180
@quay phong khang
@quay minh khang
@quay quan khang
@cam cua2 .8
*(Đèn hành lang bật. Khang đứng ở cửa, tay cầm cốc trà.)*
> **Luật sư Khang:** Các cậu đang đột nhập vào văn phòng luật sư lúc nửa đêm. Đây là tội.
> **Phong:** Ông làm giấy tờ giả cho bốn xã. Đó cũng là tội.
> **Luật sư Khang:** Cậu có bằng chứng thì đã không phải trèo cửa sổ. *(bấm điện thoại)* Bò Tót. Văn phòng. Ngay.
@co ban_sao_tay
@chu CHẠY! VỀ CỬA SỔ PHÒNG KHO – BÒ TÓT LÊN TỪ CẦU THANG
@cho 1.8
@chu
@toi .6
`,
};
