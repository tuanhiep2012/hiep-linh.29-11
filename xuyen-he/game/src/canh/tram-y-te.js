/* 🎬 Việc phụ "Dòng rút trước resort" – phần cuối ở trạm y tế xã Bãi Gió (THOAI.md). Sau khi kéo được thằng Bin vào bờ
   (việc dong-rut trên bản đồ bai-gio). Bộ cảnh bai_gio: trạm y tế (14, −11.5). Chọn: viết giấy (cờ giay_dong_rut, QM +5) hoặc
   cắm biển (QM +3). Mở trạm y tế: cờ cuu_be_bin, QM +10. */
export default {
  ten: 'Trạm y tế xã Bãi Gió',
  bo: 'bai_gio',
  phu: { bin: { n: 'Thằng Bin', look: { h: .6, w: .8, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#e0b020', topT: 'tee', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: [] } } },
  goc: { tram: '17.6,2,-5 nhin 14,1,-9.6' },
  kich: `
@troi chieu
@vai thom 13.4,-9.2 150
@vai bin 14.4,-9.4 200
@lam bin ngoi
@vai phong 15.6,-7 210
@vai hai 13,-7.2 160
@vai khoa 16.6,-7.8 230
@vai vy 14.4,-6.6 190
@vai hung 12.2,-6.4 150
@cam tram
@sang 1
@can thom 0.8
> **Chị Thơm:** Tụi bây ở đâu tới mà đứa nào cũng bầm mặt vậy?
@can phong 0.8
> **Phong:** Bọn em tìm bạn ạ. Chắc phải đánh thêm vài trận nữa.
@can thom 0.8
> **Chị Thơm:** Vậy thì đánh xong ghé đây. Chị hông hỏi đánh ai. Chị chỉ hỏi chỗ nào đau.
@quay thom hai
> **Chị Thơm** *(với Hải)*: Còn mày, Hải, lần sau bơi ra chỗ đó thì kêu chị trước. Ông Năm mà mất thằng cháu là chị hết dám nhìn mặt ổng.
@can hai 0.8
> **Hải:** Tôi biết rồi, chị.
▸ Chọn
- **"Để bọn em viết giấy giúp chị."** ⟨cờ: giay_dong_rut⟩ QM +5
@can khoa 0.8
> **Khoa** *(đã lấy bút)*: Tớ viết. Ghi rõ ngày, giờ, ba đứa trẻ, chỗ đào cát. Lần này có người đọc.
- **"Chị cắm biển cấm tắm chỗ đó đi ạ."** QM +3
@can thom 0.8
> **Chị Thơm:** Cắm rồi. Bảo vệ resort nhổ, bảo "làm xấu cảnh".
▸ Hết
@co cuu_be_bin qm=10
@chu MỞ TRẠM Y TẾ XÃ BÃI GIÓ
@cho 2
@chu
@toi 1
`,
};
