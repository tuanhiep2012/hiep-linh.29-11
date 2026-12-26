/* 🛣️ Đường 1 – Phố → Làng Bến Đò (THOAI.md, BAN_DO.md §6). Chỉ sửa dữ liệu, không sửa mã.
   Thoại viết như THOAI.md: `> **Tên:** câu`. `> **Gợi ý:** …` hiện ở giấy note vàng.
   Lựa chọn: dòng `? câu của Phong | Tên: câu đáp | TT +1` (phần TT tuỳ chọn). Bấm 1/2/3; hết 8 giây tự chọn câu đầu.
   Đánh dấu [thử] = câu mới thêm cho bản thử, chưa có trong THOAI.md. */
export default {
  ten: 'Đường 1 – Phố → Làng Bến Đò',
  dich: 'LÀNG BẾN ĐÒ',
  dai: 1400,                                   // mét (bản thật 3–5 phút lái; bản thử ~2 phút)
  // tim đường: điểm điều khiển [x, z] (m), nối mượt; đường nhựa rộng 7 m, đồng lúa hai bên
  tim: [[0, 0], [0, -180], [35, -380], [15, -560], [-35, -760], [-20, -950], [25, -1150], [20, -1400]],
  // đoàn xe theo thứ tự hàng dọc: [người lái, xe, người ngồi sau]
  doan: [['phong', 'wave'], ['khai', 'dream']],   // KICH_BAN: Đường 1 chỉ 2 người / 2 xe (Khoa, Hùng gặp ở làng)
  xang: 42, hao: .06,                          // xăng ban đầu (0–100), hao mỗi mét lúc chạy – hết sau ~700 m chạy (trước trạm)
  ten_noi: { 'Bà cụ': 'bacu' },                // tên trong thoại → id chars-data khi khác tên hồ sơ
  phu: {                                       // vai phụ chưa có trong chars-data
    chuva: { n: 'Chú vá xe ven đường', look: { h: .98, w: 1.08, skin: '#a8703f', hair: '#3a3a40', hs: 'short', top: '#4f6b8a', topT: 'tee', pants: '#3a3a40', shoes: '#5a5048', acc: ['cap:#c9b57a', 'towel:#e0dcd4'], layer: ['rolled', 'flip'] } },
  },

  // mốc theo phần quãng đường (0–1)
  moc: [
    { at: .03, loai: 'noi', id: 'tc1' },
    { at: .12, loai: 'vat', vat: 'panoDV', ben: 1, cham: 1, thoai: `
> **Khải:** Lại cái bông lúa. Ra khỏi phố rồi mà vẫn thấy nó.
> **Phong:** Mày đọc dòng chữ to kia đi. "Khu sinh thái Bến Đò – sắp khởi công."
> **Khải:** …Bến Đò. Đúng cái chỗ mình đang đến.
> **Phong:** Vậy là họ không chỉ tuyển người ở đó. Họ còn đang lấy đất ở đó.` },
    { at: .42, loai: 'thung_sam', va: .455, thoai: `
> **Phong:** …Thủng săm rồi.
> **Khải** *(phanh lại, quay đầu)*: Ba phát mới nổ, nóng máy, giờ còn thủng săm. Con xe này theo phe Đất Vàng à?
> **Gợi ý:** Xuống xe (E) và dắt bộ tới chỗ vá săm phía trước (biển tay "VÁ XE" ven đường).`,
      thoai_va: `
> **Chú vá xe ven đường:** Đinh to thế này mà cũng cán được. Vá thì vá, cháu xách hộ chú hai xô nước ra ruộng.
> **Phong:** Vâng, chú chỉ chỗ cháu xách.`,
      thoai_xong: `
> **Chú vá xe ven đường:** Đi Bến Đò à? Dạo này xe tải vàng chạy qua đây suốt, bụi mù. Đi cẩn thận nhá.
> **Gợi ý:** Lên xe (E) đi tiếp.` },
    { at: .47, loai: 'noi', id: 'tc2' },
    { at: .52, loai: 'cau', vat: 'congtrinhV', thoai: `
> **Khải:** Cầu này V làm à? Hồi nhỏ tao về quê qua đây còn phải đi đò.` },
    { at: .55, loai: 'tram', ten: 'Quán nước bà cụ đầu cầu', ba: 'bacu',
      vao: `
> **Bà cụ:** Ngồi đi các cháu. Nước vối, ngô luộc đây. Mà cái quạt của bà nó cứ kêu cạch cạch…
> **Gợi ý:** Việc vặt: sửa quạt cho bà – bấm theo nhịp.`,
      xong: `
> **Bà cụ:** Ôi giời, chạy êm ru. Cầm mấy bắp ngô mà ăn đường.
> **Phong:** Bà ơi, bà chỉ giúp cháu đường đi Bến Đò với ạ.
> **Bà cụ:** Bến Đò cứ theo con sông mà đi. Mà sao dạo này lắm thanh niên hỏi đường Bến Đò thế nhỉ… Tuần trước cũng có một xe tải chở mấy đứa trẻ trẻ đi qua đây.
> **Khải:** Xe tải gì hả bà?
> **Bà cụ:** Xe vàng vàng ấy. Bà cũng không để ý.
> **Gợi ý:** Nhận Ngô luộc ×3. Ghi manh mối phụ: "Xe tải vàng chở người làm thời vụ".`,
      xang: `
> **Bà cụ:** Hết xăng à? Bà còn can xăng chạy máy bơm đây, đổ tạm mà đi. [thử]
> **Gợi ý:** Nhận nửa can xăng. Q: đổi người ngồi sau · E: lên đường.`,
      do: ['Ngô luộc ×3', 'Manh mối: Xe tải vàng chở người làm thời vụ'], them_xang: 55 },
    { at: .58, loai: 'noi', id: 'tc3' },
    { at: .68, loai: 'vat', vat: 'panoV', ben: -1, cham: 1, thoai: `
> **Khải:** Lại V. Nãy cái cầu, giờ cái pano. Hôm qua trên TV cũng V.
> **Phong:** Ở cổng Bách Khoa cũng có bảng Quỹ học bổng V. Mày có nộp không?
> **Khải:** Tao suýt nộp. Thấy phải viết bài luận hai trang nên thôi.
> **Phong:** Mày lười thì có.
> **Khải:** Lười cũng là một lý do chính đáng. *(nhìn pano lướt qua)* Hai công ty, một bên xây cầu, một bên dán giấy đuổi người. Mà bên dán giấy lại quảng cáo to hơn.
> **Phong:** Quảng cáo to thì mới che được chữ nhỏ.
> **Khải:** …Câu đấy nghe như thằng Khoa nói.` },
    { at: .85, loai: 'co', vat: 'coDV', thoai: `
> **Khải:** Chưa vào làng mà cờ đã treo như đón khách.
> **Phong:** Không phải đón khách. Là cắm mốc đấy.` },
  ],

  het_xang: `
> **Khải:** Hết xăng thật à? Dắt đi, quán đầu cầu ngay kia rồi. [thử]
> **Gợi ý:** Xuống xe (E), dắt bộ tới quán đầu cầu.`,
  het_xang_sau_tram: `
> **Khải:** Đứng yên đấy, tao san cho ít xăng. Lần sau nhớ đổ đầy. [thử]`,

  // trò chuyện trên xe – Phong & Khải chạy song song (TT Khải +1 mỗi đoạn)
  noi: {
    tc1: { ten: 'Bãi sông', tt: 1, thoai: `
> **Khải:** Này. Hồi bãi sông, mày đếm được hạ bao nhiêu đứa?
> **Phong:** Tao có đếm đâu.
> **Khải:** Tao đếm. Tao hạ mười bốn. Mày hạ tao. Thế là mày thắng mỗi một đứa mà cả trường tao gọi mày là Bá Vương.
> **Phong:** Nhưng đứa tao hạ là đứa nặng nhất.
> **Khải:** …Thằng chó. *(cười)*` },
    tc2: { ten: 'Hai ngày', tt: 1, thoai: `
> **Khải:** Tao kể cái này, mày mà nói với ai là tao đấm.
> **Khải:** Hồi thua mày xong, tao bỏ ăn hai ngày. Mẹ tao tưởng tao thất tình.
> **Phong:** Thế mày có thất tình thật không?
> **Khải:** Có cái đầu mày. Ngày thứ ba tao ăn bốn bát cơm, đi tập lại từ đầu.
? Tập thế mà hôm qua mày vẫn thua à? | Khải: Hôm qua là giao hữu! Không tính! | TT +1
? Cảm ơn mày đã đi cùng tao. | Khải: *(im một lúc)* …Nói câu đấy nữa là tao quay xe về. | TT +1` },
    tc3: { ten: 'Bảng đếm', tt: 1, thoai: `
> **Khải:** Từ giờ lập bảng. Mỗi trận, đứa nào hạ nhiều hơn thì đứa kia rửa bát.
> **Phong:** Đi đường thì lấy đâu ra bát mà rửa.
> **Khải:** Thì gánh hành lý. Chốt nhá. Bảng đếm bắt đầu từ trận sau.
> **Gợi ý:** Mở Bảng đếm Phong – Khải trong Nhật ký.` },
  },
};
