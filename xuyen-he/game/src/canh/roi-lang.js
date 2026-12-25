/* 🎬 CS – Rời Làng Bến Đò (THOAI.md, cuối Chặng 1). Sáng sớm ở bến: người ở lại tiễn, đoàn 4 xe chạy về phía tây qua cánh đồng.
   Nhận Xôi Bà Sáu ×5 + Can xăng ×1 (@do). Hướng 270° = nhìn −x (về phía làng). */
export default {
  ten: 'Rời Làng Bến Đò',
  bo: 'lang_ben_do',
  goc: {
    ben: '13.6,2.6,5.4 nhin 18.4,0.9,0',
    xa: '2,4.2,7 nhin 12,0.8,0',
  },
  kich: `
@troi sang
@xe wave wave 17.2,0.6 270
@xe dream dream 18.8,-0.6 270
@xe bagac bagac 20.6,0.5 270
@xe khoa xedapdien 22,-0.6 270
@vai teo 16,3 230
@vai basau 18.2,-2.2 0
@vai ongbay 19.8,-2.1 350
@vai phong 17.6,1.4 180
@vai khai 19,-1.4 0
@vai hung 20.4,1.5 200
@vai dai 21.6,1.6 200
@vai khoa 22.2,-1.6 330
@nhac buon
@cam ben
@sang 1.4

*(Sáng sớm ở bến đò. Tèo và đám trai làng đứng thành hàng ở bãi bồi. Bà Sáu dúi cho mỗi đứa một gói xôi. Ông Bảy buộc thêm can xăng lên xe ba gác của Hùng.)*
@can teo 0.8
> **Tèo:** Đi đi. Bãi bồi để bọn tao lo.
@can ongbay 0.8
> **Ông Bảy:** Xe kêu là gọi ông.
@can basau 0.8
> **Bà Sáu:** Tìm được thằng bé thì dắt nó về đây ăn xôi.
@quay basau hung
> **Bà Sáu** *(với Hùng)*: Còn mày, ra ngoài kia đừng có để người ta bắt nạt.
@can hung 0.8
> **Hùng:** Cháu to thế này ai bắt nạt được bà.
@can basau 0.8
> **Bà Sáu:** To mà ngố. Bà lo chỗ đấy.
@do xoi 5 can_xang 1
@chu NHẬN XÔI BÀ SÁU ×5 · CAN XĂNG ×1
@cho 1.4
@chu
@len phong wave
@len khai dream
@len hung bagac
@len khoa khoa
@vai dai 40,40
@cam xa 1.4
*(Đoàn 4 xe lăn bánh qua cánh đồng. Đại ngồi thùng ba gác, ngoái lại vẫy đàn vịt.)*
@chay wave -6,0.6 7 &
@chay dream -4.4,-0.6 7.4 &
@chay bagac -2.6,0.5 7.8 &
@chay khoa -1,-0.6 8.2 &
@cho 2.2
> **Đại:** Ba mươi con, ở nhà ngoan nhá!
@chu NGƯỜI Ở LẠI: TÈO · BÀ SÁU · ÔNG BẢY
@cho 3
@chu HẾT CHẶNG 1
@cho 2
@toi 1.4
`,
};
