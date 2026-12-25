/* 🎬 CS phản diện 3 – "Dọn dẹp" (THOAI.md, sau khi hạ Bà Tư Cảng). Bộ cảnh van_phong: cửa kính z = −3, bàn (0, −0.6).
   Khang đứng nép bên tủ hồ sơ. Kết: Cả Hổ kéo rèm nhìn khu trọ cô Hạnh. */
export default {
  ten: 'Dọn dẹp',
  bo: 'van_phong',
  goc: { sau: '1.8,2.2,1.6 nhin 0,1.7,-2.2', khang: '-0.6,1.9,0.8 nhin -2.6,1.6,-0.4', kinh: '-1.5,2.15,-2.95 nhin 0,1.95,-1.55' },
  kich: `
@troi dem
@vai caho 0,0.2 180
@vai khang -2.6,-0.4 90
@cam sau
@sang 1.6
@chu DỌN DẸP
@cho 1.4
@chu

*(Văn phòng Đất Vàng trên phố, đêm. Ông Cả Hổ ném điện thoại xuống bàn. Luật sư Khang đứng nép bên tủ hồ sơ.)*
@lam caho dap
> **Ông Cả Hổ:** Ba vùng. Ba vùng mất vì một lũ trẻ ranh.
@cam khang 1
> **Luật sư Khang:** Bà Tư bị còng rồi. Ảnh gốc… thằng nhóc máy tính lấy mất.
@quay caho khang
> **Ông Cả Hổ:** Ảnh thì có. Hoá đơn với hồ sơ gốc thì chưa. Chuyển két vào toà nhà mới. Gọi Bò Tót.
> **Ông Cả Hổ:** Đêm thứ ba, phá khu trọ. Xong cái đó, không còn ai làm chứng gì nữa.
> **Luật sư Khang:** Còn thằng nhóc ở Bãi Gió?
> **Ông Cả Hổ:** Cùng đêm đó. Làm cái giấy chuyển lên huyện, cho người ra đón nó khỏi xã.
@di caho 0,-1.55 1.4
@quay caho 0,-3
@cam kinh 1.4
*(Hắn kéo rèm. Dưới đường, khu trọ cô Hạnh còn sáng mấy ô cửa sổ.)*
@cho 1.4
@co cs_don_dep
@toi 1.2
`,
};
