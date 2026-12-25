/* 🎬 5.2 Quân "Shipper" (THOAI.md). Bộ cảnh hem_pho, đầu hẻm (0, −2.4). Thoại theo cờ: cuu_quan (Phong cứu ở mở đầu), so_quan (lưu số).
   Quân, Trang nhập đoàn: 13 người, 9 xe. Cờ quan_nhap_doan, loi_mai_ton (lối tắt mái tôn khu trọ). */
export default {
  ten: 'Quân "Shipper"',
  bo: 'hem_pho',
  o: { pho: true, giaiToa: true },
  goc: { hem: '-3.4,1.7,1.2 nhin .6,1.2,-2.6', quan: '1.8,1.5,-.6 nhin .4,1.3,-3.4', doan: '.8,1.7,-4.6 nhin -.4,1.2,0' },
  kich: `
@troi sang
@vai phong -0.4,-0.8 180
@vai trang -1.4,0 170
@vai minh 0.8,0.2 190
@vai khai -1.2,1.2 180
@vai khoa 1.2,1.4 180
@xe quan xemay 2.4,-4.6 270
@vai quan 2.4,-4.6 270
@cam hem
@sang 1
*(Đầu hẻm. Một chiếc xe máy chở thùng giao hàng phanh kít. Cậu shipper áo khoác cam, mũ lưỡi trai cam.)*
@di quan 0.6,-2.6 1.4
@quay quan phong
@cam quan 1
?cuu_quan > **Quân:** Anh! Anh cứu em bữa đó! *(nhảy xuống xe)* Em nghe cô Hạnh bảo anh về rồi, em chạy sang luôn!
?so_quan > **Quân:** Em lưu số anh là "Anh Cứu Bữa Nay" mà anh không gọi em lần nào! Em nhắn anh tin xe tải vàng, anh có đọc không?
?so_quan > **Phong:** Có. Nhờ mày mà bọn tao biết đường.
?so_quan > **Quân:** Thật ạ? *(cười toe)* Thế em được tính là có công rồi!
?!cuu_quan > **Quân:** Anh là đứa đi tìm bạn mà cô Hạnh kể à? Em là Quân, giao hàng khu này. Bữa trước em bị giật hàng ở hẻm chợ, không ai giúp. *(nhún vai)* Thôi. Giờ khu trọ bị giải toả, em cũng ở trọ đây. Em giúp.
> **Quân:** Hẻm nào ở phố này em cũng thuộc. Văn phòng nào, cửa sau ở đâu, bảo vệ đổi ca giờ nào, em biết hết. Giao hàng mà.
> **Quân:** Văn phòng luật sư Khang em giao ba lần. Lần nào cũng phải đi cửa sau, bảo vệ không cho shipper đi cửa trước.
@can minh 0.8
> **Minh:** Cửa sau có camera.
@cam quan 1
> **Quân:** Có. Nhưng có lối mái tôn từ khu trọ sang, đi trên mái thì camera chỉ thấy mèo.
@co quan_nhap_doan loi_mai_ton
@chu QUÂN NHẬP ĐOÀN · 13 NGƯỜI, 9 XE
@cho 1.6
@chu
@cam doan 1
@di trang 2.2,-4.2 1.4
> **Trang** *(ngồi lên sau xe Quân, mở sổ)*: Mười ba. Điểm danh xong.
> **Quân:** Chị ngồi chắc vào! Em chạy nhanh lắm!
> **Trang:** Em chạy nhanh là chị ghi sổ đấy.
@toi 1
`,
};
