/* 3.7 Đến kho chè (THOAI.md): qua cầu treo, nhìn lên kho chè cổng vàng trên đồi (66, 4) bộ cảnh ban_may.
   Lựa chọn cách vào: đi lén theo A Páo (cờ di_len – trận ít lính hơn) hoặc đánh thẳng cổng chính. Sau cảnh: trận Hắc Sa. */
export default {
  ten: 'Đến kho chè',
  bo: 'ban_may',
  goc: { kho: '50,3.4,6 nhin 64,4.6,3', mai: '53.6,1.8,1.2 nhin 55,1.5,-0.4' },
  kich: `
@troi dem
@vai mai 55,-0.4 70
@vai phong 53.6,0.6 80
@vai khai 52.6,1.6 80
@vai khoa 52.4,-1 80
@vai apao 54.6,1.6 70
@vai dai 51.6,0.2 80
@cam kho
@sang 1
@chu KHO CHÈ ĐẤT VÀNG
@cho 1.6
@chu
@cam mai 1
> **Mai** *(nhìn qua ống kính)*: Đúng cái xe trong ảnh mình chụp.
@can apao 0.8
> **A Páo:** Đèn pha quét sân. Nhưng sau kho có lối dê đi, đèn không chiếu tới.
@can phong 0.8
▸ Chọn
- **"Theo A Páo, vòng ra sau."** ⟨cờ: di_len⟩
@can apao 0.8
> **A Páo:** Đi sát hàng chè, cúi thấp. Như dê ấy!
- **"Đánh thẳng cổng chính."**
@can dai 0.8
> **Đại:** Lạnh. Đánh nhanh còn ngủ.
▸ Hết
@toi 1
`,
};
