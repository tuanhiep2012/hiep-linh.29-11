/* 3.4 Chợ phiên – tổng hợp điều tra, gặp Sơn "Núi" bốc vác cạnh xe tải chè, chị Ban công an xã, lật mặt Lý Bạ (THOAI.md).
   Lựa chọn với chị Ban (QM +3). Cờ gap_son. Sau cảnh: trận chợ phiên. */
export default {
  ten: 'Sơn "Núi" và chị Ban',
  bo: 'ban_may',
  goc: {
    xe: '4.6,2.6,-2.2 nhin 7.4,1.2,-6.4',
    ban: '-1,2.2,-1 nhin -2.6,1.3,-3.4',
    lyba: '0.6,2.2,-4.2 nhin -1.5,1.6,-7.2',
  },
  kich: `
@troi nui
@vai lyba -1.5,-7.2 0
@vai son 7.2,-6.2 220
@vai phong 3.2,-3 120
@vai khoa 2,-2.4 110
@vai khai 2.4,-3.8 100
@vai dai 1.2,-3.4 90
@vai mai 1,-2.2 120
@vai vy 2.2,-1.8 140
@cam xe
@sang 1
@can khoa 0.8
> **Khoa:** Tớ tổng hợp: giấy uỷ quyền đội lốt giấy hỗ trợ, cán bộ không ai biết mặt, lấy luôn sổ đỏ, ai không ký thì có người đến đứng trước nhà.
@can khai 0.8
> **Khải:** Nói ngắn thôi: lừa đảo.
@can khoa 0.8
> **Khoa:** Nói ngắn thì không lập biên bản được.
@cam xe 1
@quay son phong
> **Sơn "Núi":** …Đại ca Phong?!
@can dai 0.8
> **Đại:** Thằng Sơn 12B! Mày làm gì ở cái chợ này?
@can son 0.8
> **Sơn "Núi":** Ra trường không đỗ, tao đi bốc vác thuê. Ở đâu có hàng nặng là có tao. Hè này công ty chè trả công theo bao.
@can phong 0.8
> **Phong:** Công ty chè là Đất Vàng. Mày bốc hàng cho bọn giữ thằng Tùng đấy.
@can son 0.8
> **Sơn "Núi"** *(nhìn bao chè dưới chân)*: …Thằng Tùng béo? *(hạ giọng)* Đêm qua tao bốc chè lên xe tải ở kho, trong thùng có một thằng béo ngồi co ro. Nó xin tao chai nước.
> **Sơn "Núi":** Tao đưa nước rồi. Tao tưởng nó là công nhân ốm.
@can phong 0.8
> **Phong:** Nó có nói gì không?
@can son 0.8
> **Sơn "Núi":** Nó hỏi "đây là đâu". Tao bảo "Bản Mây". Nó cười, bảo "xa nhà thật".
@can khai 0.8
> **Khải:** Vậy là nó còn ở đây. Đêm qua vẫn còn.
@can son 0.8
> **Sơn "Núi"** *(ném cái khăn vắt vai xuống)*: Năm đó tao bảo "Sơn này từ nay làm khiên cho mày". Tao chưa làm được ngày nào. Hôm nay làm.
@co gap_son
@vai ban -4,-1 90
@di ban -2.4,-1.6 1.4
@quay phong ban
@cam ban 1
> **Phong:** Chị ơi. Chị là công an xã ạ?
@can ban 0.8
> **Chị Ban:** Ừ. Chị Ban. Các em ở đâu lên? Bùn từ dưới xuôi bám đầy xe kia kìa.
@can phong 0.8
> **Phong:** Bọn em tìm bạn. Chị xem cái giấy này. Người phát nó tự xưng là cán bộ.
@can ban 0.8
> **Chị Ban** *(đọc)*: Lý Bạ nào? Xã này không có cán bộ nào tên đó. *(nhìn sang)* À. Thằng cò đất mặc áo mượn.
> **Chị Ban:** Chị bắt nó thì bọn bảo kê kéo cả chục người ra. Một mình chị không giữ được chợ.
> **Chị Ban:** Các em giữ chân bọn chúng, đừng để ai bị thương. Chị gọi dân quân, mười phút.
▸ Chọn
- **"Vâng ạ. Bọn em giữ chợ."** QM +3
> **Chị Ban:** Nhớ: giữ, không phải đập phá. Sạp của bà con đấy.
- **"Mười phút thì lâu lắm chị ạ."**
> **Chị Ban:** Đường núi mà em. *(lên xe)* Chín phút!
▸ Hết
@di ban -6,-1 1.2
@di phong -0.6,-5.4 1.4
@cam lyba 1
> **Phong** *(đứng trước bàn)*: Anh là cán bộ xã nào?
@can lyba 0.8
> **Lý Bạ:** Cán… cán bộ huyện! Cậu là ai mà hỏi?
@can phong 0.8
> **Phong:** Chị Ban bảo xã không có ai tên anh. Huyện chắc cũng không có.
@can lyba 0.8
> **Lý Bạ** *(nhảy xuống ghế, hét)*: Anh em đâu! Có đứa phá chợ!
@toi 1
`,
};
