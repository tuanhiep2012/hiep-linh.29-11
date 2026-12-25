/* 🎬 CS – Rời Bản Mây (THOAI.md). Sáng ở chân cầu treo (48, 0) bộ cảnh ban_may. Già Lù tiễn, Bà Mế dặn A Páo, chị Ban nhắc gặp Đức.
   Có cờ thang_sam: Sấm chạy kèm, hẹn đua lại. Cờ roi_ban_may. Đoàn: + Mai, Vy, A Páo – 8 người. */
export default {
  ten: 'Rời Bản Mây',
  bo: 'ban_may',
  goc: { cau: '40,2.6,5 nhin 46,1.2,0', mai: '38.4,1.6,-1 nhin 36,1.4,0.4' },
  kich: `
@troi sang
@vai gialu 45.4,1.6 250
@vai bame 43.6,2.6 220
@vai ban 44.6,-1.8 290
@vai phong 41.6,0.6 80
@vai apao 42.4,1.8 50
@vai mai 36.4,0.6 270
@vai vy 37.4,-0.4 270
@vai khai 40.4,-0.8 80
@vai khoa 39.8,1.6 80
@nhac buon
@cam cau
@sang 1
@can gialu 0.8
> **Già Lù** *(lau tấm bia chữ V ở chân cột cầu)*: Đi đi. Cầu còn đây, lúc nào về cũng qua được.
@can bame 0.8
> **Bà Mế** *(với A Páo)*: Ăn cơm đúng bữa. Đừng trèo cao.
@do che 3
@can apao 0.8
> **A Páo:** Biển thì không có chỗ cao đâu mế!
@can ban 0.8
> **Chị Ban:** Ra biển thì nhớ: gặp thằng Đức, nói chị Ban gửi.
?thang_sam @vai sam 38,-2.6 80
?thang_sam > **Sấm:** Lần sau lên, đua lại!
@cam mai 1
> **Mai:** Tấm này đặt tên "Đi rồi".
@co roi_ban_may
@chu HẾT CHẶNG 2 · BẢN MÂY
@cho 2.2
@chu
@toi 1.4
`,
};
