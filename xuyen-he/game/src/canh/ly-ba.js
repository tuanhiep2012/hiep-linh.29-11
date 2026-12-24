/* 3.4 Chợ phiên – Lý Bạ phát "giấy hỗ trợ" (THOAI.md, đầu 3.4). Bộ cảnh ban_may: chợ phía bắc đường (sạp z ≈ −5, băng rôn (−1.5, −8)).
   Sau cảnh: điều tra – hỏi 4 người trong chợ (việc vặt trên bản đồ). */
export default {
  ten: 'Chợ phiên',
  bo: 'ban_may',
  goc: {
    rong: '-1.5,4.5,4 nhin -1.5,1.2,-6',
    loa: '0.5,2.4,-4.6 nhin -1.5,2,-7.4',
  },
  kich: `
@troi nui
@vai lyba -1.5,-7.2 0
@vai phong -2.4,-2.6 180
@vai khoa -1,-2.8 190
@vai khai -3.6,-2.2 170
@vai mai -4.6,-2.8 160
@vai vy 0.4,-2.4 200
@cam rong
@sang 1
@chu CHỢ PHIÊN BẢN MÂY
@cho 1.6
@chu
@cam loa 1
> **Lý Bạ:** Ký giấy nhận hỗ trợ nào bà con! Ký là có giống chè mới, có phân bón, công ty bao tiêu hết!
> **Lý Bạ:** Ai chưa ký thì ký nhanh, hết suất là không có đâu!
@di khoa -0.6,-4 1
@can khoa 0.8
> **Khoa** *(cầm một tờ trên bàn)*: …Tờ này không phải "giấy nhận hỗ trợ". Dòng đầu ghi "Giấy uỷ quyền".
> **Khoa:** Chữ "uỷ quyền" in nhỏ hơn chữ "hỗ trợ" ba cỡ. Cố tình đấy.
@can phong 0.8
> **Phong:** Hỏi bà con xem đã. Ai ký rồi, ai chưa.
@co dieu_tra_cho
@chu HỎI 4 NGƯỜI TRONG CHỢ
@cho 1.6
@chu
@toi 1
`,
};
