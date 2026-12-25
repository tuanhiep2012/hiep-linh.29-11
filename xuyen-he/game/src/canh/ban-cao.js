/* 3.4 Nhiệm vụ phụ – lên tới Bản Cao (THOAI.md). Dùng góc nhà sàn phía bắc bộ cảnh ban_may, trời sương.
   Đồng hồ thùng đá 40 phút (L.vx, cờ vx_kip nếu tới kịp – đặt ở walk.js). Kịp: cờ vac_xin_ban_cao (ở 3.6 ba thanh niên Bản Cao xuống giữ cầu cùng đoàn), QM +10; mở trạm y tế. */
const BAN = (o) => ({ h: 1.0, w: 1.0, skin: '#c98f5a', hair: '#141218', hs: 'bun', top: '#2a2a3a', topT: 'ao', pants: '#2a2a3a', shoes: '#5a5048', acc: ['towel:#c8382a'], layer: [], ...o });
export default {
  ten: 'Bản Cao',
  bo: 'ban_may',
  phu: { meban: { n: 'Mế ở Bản Cao', look: BAN({}) }, be: { n: 'Đứa nhỏ', look: BAN({ h: .5, w: .8, hs: 'short', acc: [] }) } },
  goc: { ban: '-6,2.6,-12 nhin -8,1.3,-16.6' },
  kich: `
@troi suong
@vai meban -8,-16.4 0
@vai be -8.6,-16.6 20
@vai vy -7.2,-13.4 190
@vai phong -6.2,-13.2 200
@vai khai -5.4,-13.8 220
@vai dai -8.8,-13 160
@cam ban
@sang 1
@chu BẢN CAO
@cho 1.4
@chu
> **Vy** *(nói tiếng bản, rồi dịch)*: Tớ bảo mế là anh Seo gửi thuốc. Mế hỏi các cậu có phải người công ty không.
@can phong 0.8
> **Phong:** Không ạ. Bọn cháu là bạn của Vy, dưới xuôi lên tìm bạn.
@can meban 0.8
> **Mế ở Bản Cao:** …Người công ty không có xách thuốc lên. Người công ty xách giấy lên.
@vai seo -3,-11 230
@di seo -6.8,-14.6 1.6
@can seo 0.8
?vx_kip > **Anh Seo** *(thở dốc)*: Kịp. Còn {vx_phut} phút lạnh.
?vx_kip > **Anh Seo:** Từ giờ đứa nào trong đoàn bị đánh thì về trạm anh. Không mất gì. Mất một cái là phải kể anh nghe đánh ai.
?vx_kip @co vac_xin_ban_cao qm=10
?!vx_kip > **Anh Seo** *(mở thùng, im lặng)*: …Hỏng rồi. Không sao. Tuần sau anh xin đợt khác. Cảm ơn mấy đứa đã lên.
?!vx_kip @co vac_xin_hong qm=3
@chu MỞ TRẠM Y TẾ BẢN MÂY
@cho 1.8
@chu
@toi 1
`,
};
