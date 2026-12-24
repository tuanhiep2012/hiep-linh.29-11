/* 3.3 Bảo "Võ Đường" dưới thác (THOAI.md). Hồ thác (−26, −23), lối lên x ≈ −26 (bộ cảnh ban_may). Hướng 0° = nhìn +z (ra lối đi), 180° = nhìn vào thác.
   Lựa chọn 2 câu; sau cảnh là trận học chiêu Thác Đổ (tran thac-do). */
export default {
  ten: 'Bảo dưới thác',
  bo: 'ban_may',
  phu: { suphu: { n: 'Sư phụ', look: { h: .94, w: .95, skin: '#b07a48', hair: '#e8e4d8', hs: 'bald', top: '#f2ede0', topT: 'ao', pants: '#2a2a2e', shoes: '#5a5048', acc: [], layer: [], old: 1 } } },
  goc: {
    thac: '-20.5,3.4,-14.5 nhin -26,1.6,-22',
    rong: '-26,5.5,-9 nhin -26,2.5,-23',
  },
  kich: `
@troi nui
@vai bao -26,-21.4 180
@vai suphu -22.6,-20.2 220
@lam suphu ngoi
@vai phong -25.8,-17 180
@vai khai -24.8,-16.2 190
@vai khoa -26.8,-16 170
@vai dai -25.4,-15 180
@cam rong
@sang 1

*(Lối mòn lên thác. Dưới thác, một thanh niên áo võ trắng đứng tấn. Ông thầy già ngồi trên tảng đá.)*
@cam thac 1.2
@can bao 0.8
> **Bảo** *(không quay lại)*: Người lạ đi lên thác phải đi nhẹ. Đá trơn.
@can khai 0.8
> **Khải:** Ông biết bọn tao đến à?
@can bao 0.8
> **Bảo:** Sấm kể có thằng đeo khăn đỏ trên trán, đi con Wave đạp ba phát mới nổ.
@quay bao phong
> **Bảo:** Cả nước có mỗi một thằng như thế.
@can phong 0.8
> **Phong:** Bảo 11B?
@can bao 0.8
> **Bảo:** Phong. *(chắp tay)* Thế thủ của tao thủng một lần rồi. Lần đó là mày.
@can khoa 0.8
> **Khoa:** Anh Bảo! Hồi đó cậu ấy đá vỡ thế thủ của anh, tớ đứng ngoài ghi chép mất ba trang.
@can bao 0.8
> **Bảo:** Tao biết. Mày đưa tao xem ba trang đó. Tao đọc hai tháng mới hiểu mình thua ở đâu.
@can dai 0.8
> **Đại:** Lại người quen. Thằng Bá Vương đi đến đâu cũng gặp đứa nó từng đánh.
@can bao 0.8
> **Bảo:** Hè nào tao cũng lên đây luyện với sư phụ. Năm nay tao thi xong là lên luôn.
@can phong 0.8
> **Phong:** Bọn tao đi tìm thằng Tùng. Bọn Hắc Sa giữ nó ở kho chè.
@can bao 0.8
> **Bảo:** Hắc Sa có ba mươi đứa. Đánh trên đất bằng thì mày thắng. Đánh trên dốc thì mày ngã.
> **Bảo:** Sư phụ tao dạy một đòn cho người đánh ở chỗ cao. Học không?
▸ Chọn
- **"Học. Cảm ơn mày."** TT Bảo +1
@can bao 0.8
> **Bảo:** Đừng cảm ơn tao. Cảm ơn sư phụ.
@can suphu 0.8
*(Sư phụ cười, chỉ tay về thác.)*
- **"Sao mày giúp bọn tao?"**
@can bao 0.8
> **Bảo:** Năm đó thua mày, tao học được một điều: thế thủ mà chỉ đứng yên thì sớm muộn cũng thủng. Hắc Sa bắt học trò tao đi canh kho. Đứa nào không đi thì nhà nó mất đất. Tao không đứng yên nữa.
▸ Hết
@cam thac 1
> **Bảo:** Nước thác không đánh ngang. Nó rơi từ trên xuống, nặng bằng cả ngọn núi.
@cho 1
@toi 1.2
`,
};
