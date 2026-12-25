/* 🎬 CS – Về lại phố (THOAI.md, cuối Đường 4). Bộ cảnh hem_pho đêm, o.giaiToa: máy xúc đầu hẻm (5.2, −5.4), giấy GIẢI TOẢ kín tường hẻm.
   Đoàn tám xe rẽ vào hẻm khu trọ lúc nửa đêm. Cờ ve_pho. */
export default {
  ten: 'Về lại phố',
  bo: 'hem_pho',
  o: { giaiToa: true },
  goc: { duong: '-10,2.4,-9.6 nhin 0,1.2,-5', hem: '0,1.8,-6.6 nhin 0,1.4,2', mayxuc: '1.6,1.6,-4 nhin 5,1.4,-6', doan: '2.6,1.6,-1.2 nhin -.4,1.3,-4.4' },
  kich: `
@troi dem
@xe phong wave -1,-5.6 0
@xe long moto 1.2,-6.4 0
@xe khai dream -1.2,-7.6 0
@vai phong -1,-4.6 180
@vai long 1.2,-5.4 200
@vai khai -2,-6.2 160
@vai apao -0.2,-6.8 180
@vai hai 1.4,-7.4 190
@vai vy -2.4,-7.6 170
@vai mai 0.4,-8 180
@cam duong
@sang 1.6
@chu NỬA ĐÊM · PHỐ BÁCH KHOA
@cho 1.6
@chu

*(Ánh đèn phố từ xa, cầu vượt, những toà nhà sáng cửa sổ. Đoàn tám xe chạy qua cổng Bách Khoa lúc nửa đêm. Rẽ vào hẻm khu trọ.)*
@cam mayxuc 1.4
*(Đầu hẻm: một chiếc máy xúc đậu sẵn, gầu hạ sát đất. Giấy "GIẢI TOẢ" dán kín tường, chồng lên nhau ba bốn lớp. Phong tắt máy.)*
@cam doan 1.2
> **Khải:** Về đúng lúc.
@lam apao chup
> **A Páo** *(ngửa cổ nhìn toà nhà cao)*: Anh ơi… nhà ở đây cao hơn cây ở bản em.
> **Hải:** Không thấy biển.
> **Vy:** Không thấy núi.
@lam mai chup
> **Mai:** Thấy khu trọ. *(giơ máy ảnh, rồi hạ xuống)* …Tấm này để mai chụp. Lúc nó còn nguyên.
@co ve_pho
@toi 1.2
`,
};
