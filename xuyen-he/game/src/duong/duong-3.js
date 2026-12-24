/* 🛣️ Đường 3 – Bản Mây → Bãi Gió (THOAI.md Phần 3, BAN_DO.md §6). Chỉ sửa dữ liệu, không sửa mã.
   Cùng cách viết với duong-2.js. Mới: bien (phần quãng hết đèo, ra đồng cát ven biển – biển bên phải),
   loại mốc phanh (đổ đèo nóng phanh – tấp vào máng nước, giữ E dội nước), het_cat (hết xăng giữa đường cát –
   Vy chạy đi gọi, cả đoàn đẩy xe), gio (gió biển thổi ngang – lái ngược chiều gió); tram có bom (trụ bơm) + xang_day;
   sau có them (câu thêm khi có cờ). */
export default {
  ten: 'Đường 3 – Bản Mây → Bãi Gió',
  dich: 'BÃI GIÓ',
  canh: 'nui',
  bien: .34,                                   // 0–34%: đổ đèo; sau đó đồng cát, phi lao, ruộng muối, biển bên phải
  dai: 1700,
  tim: [[0, 0], [-30, -150], [25, -300], [-20, -450], [20, -590], [0, -740], [10, -900], [-10, -1060], [5, -1220], [-15, -1380], [0, -1540], [10, -1700]],
  // Phong đi một mình từ đầu; ở trạm bấm Q chọn Mai / A Páo / Vy ngồi sau (người kia lái xe thay)
  doan: [['phong', 'wave'], ['khai', 'dream'], ['khoa', 'cub'], ['hung', 'bagac', 'dai'], ['vy', 'xedapdien', 'mai'], ['apao', 'xeso']],
  ngoi_sau: ['mai', 'apao', 'vy'],
  ttTen: 'Thân thiết (cả đoàn)',
  xang: 55, hao: .03,
  ten_noi: {},
  phu: {
    chuxang: { n: 'Ông chủ cây xăng', look: { h: .98, w: 1.15, skin: '#a8703f', hair: '#3a3430', hs: 'short', top: '#e8e0c8', topT: 'tee', pants: '#3f5a6e', shoes: '#4a4038', acc: ['helmet:#6a7a4a', 'towel:#2f6e9e'] } },
  },

  moc: [
    { at: .12, loai: 'phanh', mang: 70, thoai: `
> **Gợi ý:** Phanh nóng! Tấp vào máng nước ven đèo, dội nước lên bánh sau (giữ E). Đừng dội lúc đang chạy.`,
      thoai_xong: `
> **Hùng** *(dội nước, khói xèo xèo)*: Ông Bảy bảo đổ đèo thì về số thấp, đừng bóp phanh suốt. Mày bóp suốt.
> **Phong:** Tao bóp vì đằng trước là vực.
> **Hùng:** Thế thì về số thấp rồi bóp. Bóp ít thôi.
> **A Páo:** Xe số của bố em không bao giờ nóng. Vì bố em không bao giờ bóp phanh.
> **Khoa:** …Câu đấy không làm tớ yên tâm chút nào.`,
      thoai_chay: `
> **Hùng:** Mày chạy qua cả máng nước à? Má phanh cháy rồi, ngửi mùi là biết. [thử]` },
    { at: .30, loai: 'vat', ben: 1, chu: ['ĐẤT VÀNG', 'RESORT BÃI GIÓ', 'Biển riêng cho người sành – Đang mở bán', 'Gieo đất vàng – Gặt tương lai'], thoai: `
> **Khải:** Sinh thái Bến Đò. Homestay Bản Mây. Giờ là resort Bãi Gió. Chúng nó đi trước mình đúng một bước.
> **Khoa:** "Biển riêng". Biển mà riêng được thì tớ cũng muốn xem giấy tờ.
> **Mai** *(chụp)*: Tấm này đặt tên "Bộ sưu tập thứ ba".
> **Vy:** Trong tranh không có cái thuyền nào. Biển gì mà không có thuyền.
> **Phong:** Vì người có thuyền chưa chịu đi.` },
    { at: .45, loai: 'het_cat', cho: 40, xang: 40, thoai: `
> **Khải:** Tao bảo mày đổ đầy ở chân đèo.
> **Phong:** Mày bảo lúc tao đã đi qua cây xăng.
> **Vy** *(đã buộc lại dây giày)*: Cây xăng còn khoảng ba cây nữa. Các cậu đẩy xe đi, tớ chạy trước gọi người mang can ra.
> **Mai:** Vy chạy thật đấy. Mình ngồi sau xe Vy cả tuần, giờ mới thấy chân Vy dùng để làm gì.
> **Gợi ý:** Vy chạy đi gọi. Cả đoàn đẩy xe trên cát (W) – cát lún, đi chậm. Vy quay lại với Can xăng ×2.`,
      thoai_xong: `
> **Vy** *(quay lại, không thở dốc)*: Ông chủ cây xăng bảo vào hẳn trong ấy, ông có việc nhờ.
> **Đại** *(nằm trên thùng ba gác)*: Tao không đẩy. Tao làm vật nặng cho bánh bám cát.` },
    { at: .58, loai: 'tram', ten: 'Cây xăng ven biển', ba: 'chuxang', bien: 'XĂNG DẦU · NƯỚC NGỌT', bom: true,
      vao: `
> **Ông chủ cây xăng:** Tụi con ở núi xuống hả? Nhìn mặt đứa nào cũng đen như than. Vô đây.
> **Ông chủ cây xăng:** Chú hông cho xăng không đâu nghen. Mà cái gói gì thơm vậy?
> **A Páo:** Chè Bản Mây đấy ạ! Mế cháu hái!
> **Ông chủ cây xăng:** Trời đất, chè núi thiệt. Ở đây uống chè dở lắm. Một gói chè, chú đổ đầy một xe. Khuân giùm chú chồng két nước vô kho thì đổ thêm xe nữa.
> **Gợi ý:** Việc vặt: khuân 6 két nước – bấm theo nhịp.`,
      viec: { ten: 'Khuân két nước vô kho', lan: 4 },
      xong: `
> **Gợi ý:** Đặc sản đổi được nhiều ở vùng khác: 1 gói chè = đầy bình 1 xe.
> **Tin nhắn – Bà Sáu** *(cháu Bà Sáu gõ hộ)*: Bà Sáu bảo: người đi chợ huyện kể tối qua thấy xe tải vàng của công ty chở mấy đứa thanh niên ra phía biển. Mấy đứa cẩn thận. Bà để phần xôi.
> **Khoa:** Xe tải vàng, ra biển. Đúng đường với cái phiếu xuất hàng ghi "Bãi Gió".
> **Phong:** Đi thôi.
> **Ông chủ cây xăng:** Ra Bãi Gió hả? Ra đó thì đừng đi đường ven resort, tụi bảo vệ chặn hỏi giấy tờ. Đi đường đê, qua cái kè mới.`,
      xang_day: 100,
      xang: `
> **Ông chủ cây xăng:** Đổ rồi đó, đầy bình. Đi đi.`,
      do: ['Đầy bình xăng (đổi 1 gói chè)'], tui: { che: -1 }, them_xang: 100 },
    { at: .75, loai: 'gio', dai: 170, luc: 2.4, thoai: `
> **Gợi ý:** Gió ngang! Xe bị đẩy về một bên – giữ tay lái ngược chiều gió (chữ 💨 góc phải nhấp nháy). Xe nhẹ bị đẩy mạnh hơn.
> **Mai** *(ôm chặt Vy)*: Vy ơi xe đạp điện nhẹ lắm! Mình bay mất!
> **Vy:** Ôm chặt vào! Bay thì bay cả hai!`,
      thoai_xong: `
> **Hùng:** Xe ba gác thì không sợ gió. Nặng nhất đoàn có cái lợi.
> **Đại** *(trong thùng)*: Nhờ tao đấy.` },
    { at: .82, loai: 'sau', theo: {
      mai: { tt: 1, thoai: `
> **Mai:** Cậu có hỏi vì sao tớ thích chụp ảnh không?
> **Phong:** Giờ tao hỏi.
> **Mai:** Bố tớ đi biển xa mỗi lần nửa năm. Hồi bé, nhà chỉ có ảnh bố. Tớ nhìn ảnh để nhớ mặt.
> **Mai:** Lớn lên tớ nghĩ: người ta đi rồi, ảnh vẫn ở lại. Thế nên tớ chụp hết. Chụp cả những lúc ngố nhất.
> **Phong:** Ảnh tao toàn ngố.
> **Mai:** Ừ. Ảnh cậu ngố nhất đoàn. Nhưng không bức nào cậu đứng một mình.`,
        them: { co: 'mai_to_cau', dat: 'mai_nhan_ban', tt: 1, thoai: `
> **Mai:** À… đêm ở đồi chè xong, tớ nhắn cho đứa bạn năm nhất rồi.
> **Phong:** Nó trả lời không?
> **Mai:** Trả lời rồi. Nhà nó có chuyện, nó không biết nói với ai. Nó bảo cảm ơn vì tớ còn nhắn. *(im)* Hoá ra chỉ cần nhắn thêm một lần.
> **Phong:** Thế là được rồi.` } },
      apao: { tt: 1, thoai: `
> **A Páo:** Anh ơi, biển màu gì? Xanh như trời hay xanh như lá chè?
> **Phong:** Hôm nắng thì xanh như trời. Hôm âm u thì xám.
> **A Páo:** Biển có đáy không?
> **Phong:** Có, nhưng xa lắm.
> **A Páo:** Xa hơn từ bản em xuống chợ không?
> **Phong:** Xa hơn.
> **A Páo** *(im một lúc)*: …Thế thì em không nhảy xuống đâu. Em đứng nhìn thôi.
> **Đại** *(từ thùng ba gác phía sau)*: Có tao dạy bơi thì nhảy được!` },
      vy: { tt: 1, thoai: `
> **Vy:** Cậu định học ngành gì? Đừng bảo "chưa nghĩ". Đỗ Bách Khoa rồi thì phải chọn ngành rồi.
> **Phong:** Cơ khí động lực.
> **Vy:** Là sửa xe à?
> **Phong:** Là làm ra máy. Con Wave của bố tao nổ ba lần mới nổ. Tao muốn biết tại sao.
> **Vy:** Thế mà cả trường tưởng cậu chỉ biết đánh nhau.
> **Phong:** Còn mày?
> **Vy:** Sang năm tớ thi Sư phạm. Rồi về bản dạy. Bọn trẻ ở đấy đọc được chữ rồi, giờ phải học toán để không bị lừa cân chè.
? Mày dạy thì bọn nó chạy nhanh lắm. | Vy: Chạy nhanh để đến lớp đúng giờ! | 1
? Thi xong báo tao. Tao lên chở mày. | Vy: Cậu đi xe Wave lên đèo lần nữa thì tớ chạy bộ cho nhanh. (cười) Nhưng nhớ đấy. | 1` },
    } },
    // 🎬 CS – Đến Bãi Gió: đê kè mới, bia chữ V đầu đê
    { at: .92, loai: 'betong', thoai: `
> **Khoa:** Kè đê mới. Bia đầu đê lại chữ V.
> **Khải:** Chỗ nào có chữ V là chỗ đó có đường đi được. Chỗ nào có pano vàng là chỗ đó có chuyện.` },
  ],

  het_xang: `
> **Khải:** Lại hết xăng? Dắt đi, cây xăng ngay phía trước. [thử]
> **Gợi ý:** Xuống xe (E), dắt bộ tới cây xăng.`,
  het_xang_sau_tram: `
> **Hùng:** Đứng đấy, còn nửa can trên thùng ba gác đây. [thử]`,

  noi: {},
};
