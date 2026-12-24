/* 3.3 Về lớp – Vy và Mai nhập đoàn (THOAI.md, phần cuối). Sáu đứa trẻ đứng trước cửa lớp (bộ cảnh ban_may, điểm trường (17, −9)).
   Lựa chọn 2 câu. Cờ vy_nhap_doan, mai_nhap_doan; QM +10. */
export default {
  ten: 'Về lớp',
  bo: 'ban_may',
  phu: { tre: { n: 'Đứa trẻ', look: { h: .62, w: .8, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#c8141d', topT: 'tee', pants: '#2a2a2e', shoes: '#5a5048', acc: [], layer: [] } } },
  goc: {
    san: '17,3.6,4.5 nhin 17,1.4,-6',
    bien: '17,2.6,-1 nhin 17,2.4,-7',
  },
  kich: `
@troi nui
@vai vy 17.4,-4.6 20
@vai mai 19.4,-4 300
@vai tre 13,-5.6 0
@vai phong 15.6,-1.6 160
@vai khai 14.4,-1 150
@vai khoa 16.6,-0.8 180
@vai dai 13.6,0 140
@cam san
@sang 1

@can vy 0.8
> **Vy** *(đếm)*: Một, hai… sáu. Đủ rồi. *(thở ra)* Cảm ơn các cậu.
> **Vy:** Bọn áo rằn ri hỏi nhà nào có sổ đỏ. Bọn trẻ nghe thấy thế thì chạy. Trẻ con ở đây biết sổ đỏ là gì đấy, vì bố mẹ chúng nó lo suốt.
@can khoa 0.8
> **Khoa:** Hắc Sa hỏi sổ đỏ, Lý Bạ phát giấy. Một đứa doạ, một đứa lừa.
@cam bien 1
> **Khoa** *(nhìn biển trên cửa)*: Quỹ học bổng V. Cái bảng ở cổng Bách Khoa cũng tên này.
@can vy 0.8
> **Vy:** Điểm trường này V xây năm ngoái. Trước học dưới mái lá, mưa là nghỉ. Giờ có điện mặt trời, tối tớ còn dạy được cả người lớn.
@can khai 0.8
> **Khải:** Đi đâu cũng gặp V. Mà gặp V thì toàn chuyện tử tế.
@can vy 0.8
> **Vy:** Thế các cậu lên đây làm gì? Đừng bảo là đi du lịch.
@can phong 0.8
> **Phong:** Thằng Tùng mất tích. Bọn tao theo dấu nó lên kho chè, rồi chưa biết. Có khi ra tận biển.
@can vy 0.8
> **Vy:** Anh Tùng béo hay chụp ảnh văn nghệ cho lớp tớ ấy à? *(im một lúc)* Năm đó tớ bảo cậu "đánh trúng được tớ thì nói chuyện tiếp".
> **Vy:** Giờ nói chuyện tiếp nhé: đợt tình nguyện của Đoàn trường xong tuần này rồi. Tớ đi với các ông cho vui. Tớ chạy nhanh lắm, cậu biết rồi đấy.
▸ Chọn
- **"Đi thì đi."** TT Vy +1
@can vy 0.8
> **Vy:** Tớ hỏi cho có thôi, tớ quyết rồi.
- **"Còn lớp chữ thì sao?"** ⟨cờ: vy_hua_quay_lai⟩
@can vy 0.8
> **Vy:** Lớp chữ có bạn khác trong Đoàn trường thay rồi. Mà tìm được anh Tùng xong, tớ quay lại dạy tiếp. Hứa đấy.
▸ Hết
@can mai 0.8
> **Mai:** Vy đi thì mình cũng đi. Xe đạp điện của Vy chở được hai người.
@co vy_nhap_doan mai_nhap_doan qm=10
@chu VY VÀ MAI NHẬP ĐOÀN
@cho 2
@chu
@cam san 1.2
@cho 1
@toi 1.2
`,
};
