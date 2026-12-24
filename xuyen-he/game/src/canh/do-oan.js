/* 🎬 CS phản diện 2 – "Đổ oan" (THOAI.md). Resort Bãi Gió, đêm: phòng kính nhìn ra biển (dùng bộ cảnh van_phong).
   Bà Tư Cảng ngồi trước máy ảnh cũ của Tùng; luật sư Khang gọi video (chỉ có giọng). */
export default {
  ten: 'Đổ oan',
  bo: 'van_phong',
  phu: { khang: { n: 'Luật sư Khang' } },
  goc: { ban: '1.8,1.7,1.6 nhin 0,1,-0.6', kinh: '0,1.6,1.4 nhin 0,1.6,-3.4' },
  kich: `
@troi dem
@vai batu 0,0.3 180
@lam batu ngoi
@cam kinh
@sang 1.4
@chu RESORT BÃI GIÓ · ĐÊM
@cho 1.6
@chu
@cam ban 1
> **Luật sư Khang:** Ảnh chép vào máy chủ rồi chứ? Xoá thẻ nhớ đi.
> **Bà Tư Cảng:** Thằng nhóc không chịu im. Cứ hỏi "máy ảnh của em đâu".
> **Luật sư Khang:** Không chịu im thì cho nó thành kẻ trộm. Máy ảnh này là "tài sản công ty". Viết đơn, mang lên xã.
> **Bà Tư Cảng:** Còn bọn đi xe máy? Hắc Sa vừa bị bắt.
@cho 1
> **Luật sư Khang** *(im một lúc)*: Ông Cả Hổ bảo: đến biển thì cho chúng ướt.
@cam kinh 2
@cho 1
@toi 1.4
`,
};
