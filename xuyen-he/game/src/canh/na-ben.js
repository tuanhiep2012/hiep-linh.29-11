/* 🎬 4.3 Na "Sóng Dữ" và bến cá (THOAI.md). Bộ cảnh bai_gio: bến cá (−6, 4), thuyền gỗ nằm nghiêng, nhóm thanh niên ngồi trên mạn.
   Na thách tay đôi trên bãi cát (trận tay-doi-na). Cờ gap_na. */
export default {
  ten: 'Na "Sóng Dữ" và bến cá',
  bo: 'bai_gio',
  phu: { tnben: { n: 'Thanh niên bến cá', look: { h: 1, w: 1, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2f74a8', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: ['flip'] } } },
  goc: { ben: '-1,2.4,-1 nhin -6,1,6' },
  kich: `
@troi chieu
@vai na -6.4,6 20
@vai tnben -8.6,7.4 40
@vai phong -5.6,2.4 200
@vai vy -4.4,2 210
@vai khai -7,1.6 170
@vai khoa -3.4,1.2 220
@vai hung -6.4,0.8 190
@vai dai -2.4,2.4 230
@vai mai -8.2,1 160
@vai apao -4.8,0.4 200
?minh_nhap_doan @vai minh -1.6,1.2 230
@cam ben
@sang 1
@di na -6,3.8 1
@can na 0.8
> **Na:** Lại thêm bọn thành phố tới "giúp đỡ". Biến.
@can phong 0.8
> **Phong:** Bọn tao tìm một thằng bạn bị Đất Vàng giữ.
@can na 0.8
> **Na:** Ai mà hông có chuyện. Tuần nào cũng có đứa mặc áo đẹp tới đây hỏi han, rồi tuần sau có giấy dời bến.
@can vy 0.8
> **Vy:** Bọn tớ không phải người công ty.
@can na 0.8
> **Na:** Người công ty cũng nói y vậy.
> **Na:** Muốn tao nói thì thắng tao một trận trên bãi cát đã. Rồi sửa thuyền cho ông Năm – thuyền bị bọn dọn bến đập thủng mạn.
@can khai 0.8
> **Khải:** Một trận thôi à? Dễ.
@can na 0.8
> **Na:** Mày thì hông. Tao chọn nó. *(chỉ Phong)*
@co gap_na
@toi 1
`,
};
