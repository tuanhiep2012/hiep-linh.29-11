/* 3.7 Sau rượt xe tải – chị Ban lên kho, trả sổ đỏ cho Bà Mế (THOAI.md). Đặt ở đầu cầu đông (bộ cảnh ban_may).
   Bằng chứng 2/4: xấp giấy uỷ quyền giả (chụp ảnh). Manh mối: phiếu xuất hàng "chuyển Bãi Gió". QM +20. */
export default {
  ten: 'Chị Ban – trả sổ đỏ',
  bo: 'ban_may',
  goc: { san: '50.4,2.6,5 nhin 54,1.3,0' },
  kich: `
@troi sang
@vai ban 55.4,-0.6 260
@vai phong 53,0.4 90
@vai khoa 52.4,-1.2 70
@vai khai 52.2,1.6 100
@vai mai 51.4,-0.2 80
@vai apao 53.6,2.2 120
@cam san
@sang 1
@can ban 0.8
> **Chị Ban:** Xấp giấy này chị giữ làm chứng cứ, lập biên bản. Các em chụp lại mà mang theo.
@co bang_chung_2 phieu_bai_gio
@chu BẰNG CHỨNG 2/4 · GIẤY UỶ QUYỀN GIẢ
@cho 1.6
@chu
> **Chị Ban:** Sổ đỏ của bà con thì trả ngay tại đây. Nhà nào nhà nấy lên nhận.
@can phong 0.8
> **Phong:** Chị ơi, xe tải đi đâu?
@can ban 0.8
> **Chị Ban** *(xem phiếu xuất hàng)*: Ra biển à? Công an xã ngoài đó là thằng Đức – nóng như lửa nhưng ngay thẳng. Gặp nó thì nói chị Ban gửi.
@vai bame 58,2 250
@di bame 54.4,1.2 2
@quay phong bame
@can bame 0.8
> **Bà Mế** *(lật từng trang, vuốt cái tên)*: …Tên ông nó đây.
> **Bà Mế:** Cái tay này ký rồi. Giờ thì không sao nữa.
@can apao 0.8
> **A Páo:** Mế cảm ơn anh đấy. Mế không nói cảm ơn bao giờ đâu, mế chỉ nấu cơm thôi.
@co tra_so_do qm=20
@toi 1
`,
};
