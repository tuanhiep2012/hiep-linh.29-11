/* 🛣️ Đường 2 – Làng Bến Đò → Bản Mây (THOAI.md Phần 2, BAN_DO.md §6). Chỉ sửa dữ liệu, không sửa mã.
   Cùng cách viết với duong-1.js. Loại mốc mới: day (đẩy ba gác), vuot (xe vượt mặt), mua (mưa + mái lán),
   lo (đường lở – dắt xe sát vách), sau (trò chuyện theo người ngồi sau, đổi ở trạm bằng Q), betong, ruong. */
export default {
  ten: 'Đường 2 – Làng Bến Đò → Bản Mây',
  dich: 'BẢN MÂY',
  canh: 'nui',                                 // đường đèo: vách đá trái, vực phải, thông, sương
  dai: 1600,
  tim: [[0, 0], [0, -160], [40, -330], [-10, -480], [-60, -640], [-20, -800], [45, -950], [10, -1110], [-40, -1260], [-15, -1420], [20, -1600]],
  // Khoa ngồi sau Phong từ đầu (xe Cub của Khoa buộc lên thùng ba gác); ở trạm bấm Q đổi Khoa / Đại / Hùng
  doan: [['phong', 'wave', 'khoa'], ['khai', 'dream'], ['hung', 'bagac', 'dai']],
  ngoi_sau: ['khoa', 'dai', 'hung'],
  ttTen: 'Thân thiết (cả đoàn)',
  xang: 75, hao: .03,
  ten_noi: {},
  phu: {
    chutiem: { n: 'Chú chủ tiệm', look: { h: 1.0, w: 1.1, skin: '#b07a48', hair: '#2a2622', hs: 'short', top: '#6a5a48', topT: 'tee', pants: '#3a3a40', shoes: '#4a4038', acc: ['towel:#e0dcd4'] } },
  },

  moc: [
    { at: .10, loai: 'noi', id: 'quan' },
    { at: .22, loai: 'day', thoai: `
> **Hùng:** Không lên được! Thùng nặng quá!
> **Khải:** Thùng nặng là do thằng Đại.
> **Đại** *(mắt nhắm)*: Tao nặng nhưng tao không xuống.
> **Gợi ý:** Cả đoàn xuống đẩy! Giữ E khi Hùng rồ ga (theo nhịp tiếng máy).`,
      thoai_xong: `
> **Khoa** *(thở dốc)*: Theo tính toán của tớ, đoạn đèo này còn mười bốn con dốc như thế.
> **Khải:** Mày im đi thì tao còn sống được đến con dốc thứ hai.` },
    { at: .30, loai: 'vuot', xe: 'xetai', thoai: `
> **Khải:** Xe vàng vàng. Bà cụ đầu cầu bảo đúng xe như thế.
> **Phong:** Nó đi lên núi, cùng đường với mình.
> **Khoa:** Biển số dính bùn kín. Tớ thề là bùn trát bằng tay.` },
    { at: .40, loai: 'mua', lan: 70, thoai: `
> **Gợi ý:** Mưa to! Đường trơn, phanh yếu. Tấp vào mái lán ven đường phía trước chờ tạnh (E).`,
      thoai_lan: `
> **Khải:** Mẹ Phong bảo mang áo mưa. Ai mang?
> **Phong:** Tao mang. Một cái.
> **Khải:** Một cái cho năm đứa?
> **Phong:** Cho cái máy ảnh của thằng Tùng khi tìm được nó.
> **Khải:** …Thôi, tao ướt cũng được.` },
    { at: .55, loai: 'tram', ten: 'Tiệm sửa xe chân đèo', ba: 'chutiem', bien: 'SỬA XE · VÁ SĂM · NƯỚC CHÈ',
      vao: `
> **Chú chủ tiệm:** Đổ đèo bằng má phanh mòn thế kia là xuống tận suối đấy các cháu ạ.
> **Phong:** Chú cho cháu mượn đồ thay má phanh được không ạ?
> **Chú chủ tiệm:** Mượn thì mượn, tự thay. Thay xong chẻ giúp chú bó củi.
> **Gợi ý:** Việc vặt: chẻ củi – bấm theo nhịp.`,
      viec: { ten: 'Chẻ củi giúp chú', lan: 3 },
      giua: `
> **Chú chủ tiệm:** Được đấy. Đồ nghề trên vách, tự lấy.
> **Gợi ý:** Thay má phanh: chọn đúng phụ tùng rồi bấm theo nhịp.`,
      viec2: { ten: 'Thay má phanh', chon: ['Má phanh', 'Bugi', 'Săm', 'Xích'], dung: 0, lan: 3 },
      sua_phanh: 25,
      xong: `
> **Chú chủ tiệm:** À, có gói đồ xe khách gửi cho "thằng đi xe Wave đỏ". Người gửi là ông Bảy Bến Đò.`,
      qm_can: 60,
      du: `
> **Hùng:** Ông Bảy đấy! *(mở gói)* Bugi, săm, cả gói xôi Bà Sáu gói kèm nữa.
> **Gợi ý:** Nhận Gói phụ tùng Ông Bảy (Bugi ×1, Má phanh ×1, Săm ×1) + Xôi Bà Sáu ×2.`,
      tui_du: { bugi: 1, ma_phanh: 1, sam: 1, xoi: 2 },
      thieu: `
> **Hùng:** Ông Bảy đấy! *(mở gói)* Có mỗi cái bugi… [thử]
> **Gợi ý:** Nhận Bugi ×1. (Quý mến Làng chưa đủ 60 – ông Bảy chưa gửi nhiều.)`,
      tui_thieu: { bugi: 1 },
      sau: `
> **Chú chủ tiệm:** Mà này, mấy cái xe tải vàng sáng nay đổ đầy dầu ở đây, không trả tiền. Bảo "ghi sổ cho công ty". Sổ chú dày lắm rồi.
> **Gợi ý:** Q: đổi người ngồi sau xe Phong (Khoa / Đại / Hùng) · E: lên đường.`,
      xang: `
> **Chú chủ tiệm:** Bình khô rồi kìa. Đổ tạm can này, coi như tiền công chẻ củi. [thử]
> **Gợi ý:** Nhận nửa can xăng. Q: đổi người ngồi sau · E: lên đường.`,
      do: ['Gói đồ Ông Bảy'], them_xang: 50 },
    { at: .65, loai: 'vat', ben: 1, chu: ['ĐẤT VÀNG', 'HOMESTAY SINH THÁI BẢN MÂY', 'Nghỉ dưỡng trên mây', 'Gieo đất vàng – Gặt tương lai'], thoai: `
> **Khải:** Hôm trước là khu sinh thái Bến Đò, giờ là homestay Bản Mây. Đất ở đâu cũng sinh thái được.
> **Khoa:** Đồi chè trong tranh là đồi chè thật đấy. Họ chụp trước, rồi mới hỏi mua.
> **Phong:** Hỏi mua, hay là lấy?
> **Khoa:** …Câu đấy để tớ trả lời sau khi đọc giấy tờ.` },
    { at: .72, loai: 'lo', dai: 40, thoai: `
> **Gợi ý:** Đường lở một nửa! Xuống xe (E), dắt từng xe qua sát vách núi bên trái – đi chậm, không chạm mép.
> **Khoa** *(dắt xe, mặt tái)*: Tớ không nhìn xuống. Tớ không nhìn xuống. Tớ nhìn xuống rồi.
> **Hùng:** Đưa xe đây, tao dắt hộ. Mày đi bám vách.`,
      thoai_xong: `
> **Khoa:** Cảm ơn. Đây là lần đầu tiên tớ thấy cơ bắp có ích hơn sách.` },
    { at: .80, loai: 'sau', theo: {
      khoa: { tt: 1, thoai: `
> **Khoa:** Tớ nói chuyện liên tục nhé. Nói thì tớ quên là bên phải không có gì ngoài mây.
> **Phong:** Mày cứ nói đi.
> **Khoa:** Đèo này dài mười bảy cây. Độ dốc trung bình tám phần trăm. Xác suất trượt bánh khi trời ướt là… thôi, tớ không nói đoạn này nữa.
> **Phong:** Thế mày nói đoạn khác đi.
> **Khoa:** Hồi lớp mười một, cậu đánh Hắc Long Hội, tớ trốn trong thư viện. Tớ vẫn nghĩ là mình hèn.
? Mày ở thư viện thì mới đọc được giấy tờ của bọn này. | Khoa: …Nghe cậu nói thế, tớ thấy đèo bớt cao một chút. | 1
? Giờ mày đang ở đây rồi còn gì. | Khoa: Ừ. Ở đây, trên một con đèo, sau xe một thằng đánh nhau. Mẹ tớ mà biết… | 1` },
      dai: { tt: 1, dat: 'dai_ke_chuyen', thoai: `
> **Đại:** Ê. Hồi ở trường, cả trường bảo tao lưu ban vì lười. Mày cũng nghĩ thế à?
> **Phong:** Anh… mày ngủ gục suốt mà.
> **Đại:** Tao ngủ gục vì đêm nào cũng bốc vác ở chợ đêm. Bố tao mất năm tao lớp mười. Tiền gửi về quê nuôi hai đứa em.
> **Đại:** Hai năm như thế. Giờ em tao lớn rồi, tao mới về chăn vịt cho người ta, nhàn hơn.
> **Phong:** …Sao mày không kể?
> **Đại:** Kể thì bọn mày lại nhìn tao như mày đang nhìn bây giờ. *(ngáp)* Thôi, tao ngủ đây.` },
      hung: { tt: 1, thoai: `
> **Hùng:** Núi to thật. Ở làng tao, cái gò cao nhất bằng nóc nhà.
> **Phong:** Lên đến đỉnh mày còn thấy mây ở dưới chân.
> **Hùng:** Mây ở dưới chân thì đứng lên mây được không?
> **Phong:** Không được đâu.
> **Hùng:** Tao biết. Tao hỏi cho mày nói nhiều thêm một câu thôi. *(cười)*` },
    } },
    { at: .88, loai: 'betong', thoai: `
> **Khải** *(thả tay lái một bên)*: Ơ, êm thế. Lần đầu tiên từ sáng tao thấy mông mình còn sống.
> **Khoa:** Bia ghi "Tập đoàn V tài trợ". Cái V xây cầu Bãi Sậy, có quỹ học bổng ở cổng trường mình ấy.
> **Hùng:** Đường tốt thế này thì xe ba gác của tao leo được cả ngày.
> **Phong:** Một bên làm đường lên bản. Một bên dựng pano đòi lấy đồi chè.
> **Khoa:** Cùng một con đèo, hai cái biển. Tớ nghĩ người trong bản phân biệt được.` },
    // 🎬 CS – Đến Bản Mây (cảnh ngắn ngay trên đường)
    { at: .93, loai: 'ruong', thoai: `
> **Hùng:** …
> **Khải:** Thằng Hùng im lâu nhất từ hôm gặp nó đến giờ.
> **Hùng:** Ruộng xếp thành bậc. Ai nghĩ ra cái này giỏi thật.` },
    { at: .955, loai: 'vuot', xe: 'moto', ai: ['sam', null, null], thoai: `
> **Khải:** Ê! Thằng kia!` },
  ],

  het_xang: `
> **Khải:** Hết xăng giữa đèo à? Dắt đi, tiệm sửa xe chân đèo ngay phía trước. [thử]
> **Gợi ý:** Xuống xe (E), dắt bộ tới tiệm.`,
  het_xang_sau_tram: `
> **Hùng:** Đứng đấy, can xăng ông Bảy buộc trên thùng đây. [thử]`,

  noi: {
    quan: { ten: 'Tin nhắn Quân', co: 'so_quan', dat: 'quan_bao_tin', ai: 'Quân', tt: 0, thoai: `
> **Tin nhắn – Quân:** Anh Cứu Bữa Nay ơi! Em giao hàng qua văn phòng Đất Vàng trên phố, nghe bọn nó bảo "bọn nhóc xe Wave lên núi rồi". Anh cẩn thận nhá!!!
> **Phong** *(gõ)*: Cảm ơn mày. Mày cũng đừng lảng vảng quanh đấy.
> **Tin nhắn – Quân:** Em giao hàng mà anh, chỗ nào chả phải đến 😅` },
  },
};
