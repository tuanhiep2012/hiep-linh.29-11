/* 🛣️ Đường 4 – Bãi Gió → Phố (THOAI.md Phần 4, BAN_DO.md §6). Chỉ sửa dữ liệu.
   20% mưa giông (trú mái trạm cân) · 38% dây curoa xe Minh tuột (mốc sua – Hùng sửa) · 52% quán cơm bụi 24 giờ (tram + mam: mâm cơm góp)
   · 66% chọn người chạy cùng (mốc chon: Long gọi bố / Hải / Minh kế hoạch / Khải bảng đếm) · 78% Long rồ ga lạc đường (+ Long gọi bố rút gọn nếu không chọn Long).
   Trời tự đặt (troi): trưa → giông → chiều vàng → nửa đêm. Đoàn 11 người, 8 xe. */
const LONG_GOI = `
> **Long:** Phong. Lúc ở cầu cảng, mày gọi tao là "anh Long". Hồi trên sân thượng trường mày gọi tao là gì?
> **Phong:** Em không gọi gì. Em đánh.
> **Long** *(cười)*: Ừ. Thằng duy nhất đánh tao mà không cần gọi tên.
> **Long:** Ông già tao cũng thế. Không bao giờ gọi tên tao. Gọi "thằng này". "Thằng này lại phá cái gì." Ba tháng rồi.
> **Phong:** Anh nói với ông ấy câu gì cuối cùng?
> **Long:** "Con không cần bố."
> **Long** *(tấp vào lề, dựng mô tô, nhìn màn hình điện thoại lâu)*: Mày đứng đây. Đừng nghe.
> **Phong:** Em đứng đây. Em không nghe.
> **Long:** Bố. *(im)* …Vâng, con đây.
> **Long:** Con cần bố giúp một việc. Việc tử tế.
> **Long:** …Không phải chuyện nhà mình. Một công ty, Đất Vàng. Cái công ty xin hợp tác với bố năm ngoái ấy. Chúng làm giấy tờ giả ở bốn vùng. Bọn con có biên bản của ba công an xã với ảnh gốc. Thiếu hồ sơ gốc.
> **Long:** Còn một thằng nữa. Bạn của bạn con. Nó chụp được ảnh chúng nó đóng dấu giả, giờ bị vu trộm, đang bị giữ ở xã Bãi Gió. Nó là nhân chứng. Bọn Đất Vàng biết.
> **Long:** …Vâng. Bố cho người ra đấy thì tốt. *(im)* Không, con không cần người đi theo con. Cho người ra chỗ thằng béo.
> **Long:** Không. Con không đánh nhau vì vui. *(im lâu)* …Vâng. Bố chuẩn bị luật sư. Khi nào lấy được hồ sơ gốc, con nhắn bố đến.
> **Phong:** Ông ấy nói gì?
> **Long:** Ông hỏi tao ăn chưa. *(đội mũ)* Ba tháng, câu đầu tiên ông hỏi là ăn chưa.
> **Long:** Câu thứ hai: ông cho người ra Bãi Gió canh thằng Tùng. Đội bảo vệ tập đoàn. *(nhún vai)* Ông làm gì cũng to.
? Thế anh ăn chưa? | Long: Ăn rồi. Cơm mâm góp. (cười thành tiếng) Đi thôi. | 1
? (Đứng im, không nói gì) | Long: …Cảm ơn. Vì không nói gì. | 1`;
export default {
  ten: 'Đường 4 – Bãi Gió → Phố',
  dich: 'PHỐ BÁCH KHOA',
  dai: 1800,
  tim: [[0, 0], [20, -150], [-15, -300], [25, -460], [-10, -620], [15, -780], [-20, -940], [10, -1100], [-5, -1260], [20, -1420], [0, -1580], [5, -1800]],
  doan: [['phong', 'wave'], ['long', 'moto'], ['khai', 'dream'], ['khoa', 'cub'], ['hung', 'bagac', 'dai'], ['vy', 'xedapdien', 'mai'], ['apao', 'xeso'], ['minh', 'xega', 'hai']],
  ngoi_sau: [],
  ttTen: 'Thân thiết (cả đoàn)',
  xang: 80, hao: .025,
  troi: [[0, '#cfdce2', '#fff8ec', 2.5, 1.5], [.16, '#8a96a2', '#e0e4e8', 1.4, 1.1], [.3, '#a8b0b8', '#f0e8d8', 1.8, 1.2], [.48, '#e8c8a0', '#ffb070', 1.9, 1.25],
    [.6, '#5a4a68', '#ff9050', 1, .9], [.72, '#1c2238', '#90a0d0', .45, .6], [1, '#10142a', '#8090c0', .32, .5]],
  ten_noi: {},
  phu: {
    chuquancom: { n: 'Chủ quán cơm', look: { h: 1, w: 1.15, skin: '#c98f5a', hair: '#3a3430', hs: 'short', top: '#e8e0c8', topT: 'tee', pants: '#3a3a40', shoes: '#4a4038', acc: ['apron:#f2ede0'] } },
    bactai: { n: 'Bác tài xe tải', look: { h: 1.02, w: 1.2, skin: '#a8703f', hair: '#5a5048', hs: 'short', top: '#4f6b8a', topT: 'shirt', pants: '#3a3a40', shoes: '#141218', acc: ['cap:#c8141d'] } },
  },
  moc: [
    { at: .20, loai: 'mua', lan: 70, thoai: `
> **Gợi ý:** Mưa giông! Tầm nhìn còn một nửa, đường trơn – chạy chậm, tấp vào mái trạm cân bỏ không phía trước (E).`,
      thoai_lan: `
> **Hùng** *(đẩy ba gác vào dưới mái)*: Thùng xe đầy nước rồi. Đại, mày nổi lên chưa?
> **Đại** *(ướt sũng, vẫn nằm trong thùng)*: Tao đang ngâm. Mát.
> **Khoa** *(lau kính, đeo lên, lại ướt, lại lau)*: Mưa thế này mà ngồi tính đường đi thì mất ba mươi phút. Mất ba mươi phút thì đồng hồ còn…
> **Khải:** Đừng tính nữa. Tính xong tao càng sốt ruột.
> **Hải** *(đứng ngoài mép mái, ngửa mặt hứng mưa)*: Mưa ngọt. Biển không có mưa ngọt thế này.
> **Mai** *(chụp)*: Tấm này đặt tên "Mười một đứa dưới một cái mái".
> **Long** *(ngồi trên mô tô, nhìn mưa)*: Hồi bỏ nhà, đêm đầu tiên tao cũng trú ở một cái trạm cân thế này. Một mình.
> **Vy:** Giờ thì mười một.
> **Long:** …Ừ. Ồn hơn.` },
    { at: .38, loai: 'sua', ten: 'Hùng lắp lại dây curoa', goi: 'SIẾT ỐC!', huong: 'Giữ <b>E</b> cạnh xe Minh <b>khi Hùng hô "SIẾT ỐC!"</b>. Siết lúc chưa khớp là trượt cờ lê.', xong: 'Xe Minh chạy lại rồi!', tt: { 'Hùng': 1, 'Minh': 1 }, thoai: `
> **Minh:** Xe ga không có xích! Xe ga có dây curoa! *(cúi nhìn)* …Dây curoa tuột.
> **Hùng** *(đã cầm cờ lê)*: Xích hay dây cũng thế. Cái gì quay mà tuột thì tao lắp lại.`,
      thoai_xong: `
> **Minh:** Anh học sửa xe ở đâu?
> **Hùng:** Ông Bảy. Ông bảo xe cũ như người già – chăm thì nó đi cả đời.
> **Minh:** Xe em mới mua năm ngoái.
> **Hùng:** Thì chăm từ bây giờ. Đỡ phải già.
> **Hải:** Tôi giữ đèn pin cho.` },
    { at: .52, loai: 'tram', ten: 'Quán cơm bụi 24 giờ', ba: 'chuquancom', bien: 'CƠM BỤI 24 GIỜ', bom: false,
      vao: `
> **Chủ quán cơm:** Mười một đứa? Chú còn đúng một nồi cơm với ít rau. Hết thịt rồi.
> **A Páo:** Chú ơi, chú có lấy chè không ạ? Chè Bản Mây, mế cháu hái!
> **Chủ quán cơm:** Chè núi à? *(ngửi)* …Thơm thật. Thôi được, một gói chè, chú nấu thêm một nồi. Mấy đứa có cá khô thì đưa đây chú rán.
> **Hải** *(mở túi ông Năm gửi)*: Gạo bến với cá khô. Ông Năm bảo lên phố mà đói thì mở ra.
> **Chủ quán cơm:** Gạo này nấu thì khỏi cần thức ăn. Rồi, bày mâm!`,
      mam: [
        { mon: 'xoi', thoai: '> **Khải:** Xôi từ Bến Đò. Cứng như đá rồi. Vẫn ngon.' },
        { mon: 'com_lam', thoai: '> **A Páo:** Mế nướng đấy! Anh Đại đừng ăn ống tre!' },
        { mon: 'banh_can', thoai: '> **Minh:** Cô Út bảo ăn nguội vẫn giòn. Cô nói đúng.' },
        { mon: 'banh_mi', thoai: '> **Phong:** Bánh mì cô Hạnh cho từ hôm đầu. Mang đi một vòng rồi mang về.' },
        { mon: 'mat_ong', thoai: '> **Hùng:** Rưới vào cơm. Đừng hỏi. Ngon.' },
        { mon: 'ca_kho', thoai: '> **Hải:** Ông Năm phơi ba nắng. Ăn từ từ.' },
      ],
      viec: { ten: 'Bày mâm, bưng nồi cơm', lan: 3 },
      xong: `
> **Bác tài xe tải** *(bàn bên ngó sang)*: Đi đâu mà đông thế này?
> **Khải:** Đi đón bạn về ạ.
> **Bác tài xe tải:** Bạn ở đâu?
> **Phong:** Đang ở Bãi Gió ạ. Còn ba ngày nữa thì bạn cháu bị chuyển đi xa hơn.
> **Bác tài xe tải** *(im một lúc)*: …Ăn nhanh lên. Đường lên phố đoạn cầu vượt đang sửa, đi đường gom bên trái nhé.
> **Khoa** *(trải đồ ra mặt bàn)*: Tớ đếm lại nhé. Một: sổ chấm công của Cai Lực – ảnh chụp, bản gốc anh Lành giữ, có biên bản. Thêm biên bản vụ đốt rơm: Bà Sáu làm chứng, can dầu xanh có số lô kho công ty.
> **Khoa:** Hai: xấp giấy uỷ quyền giả của Lý Bạ – ảnh chụp, bản gốc chị Ban giữ, có biên bản.
> **Minh:** Ba: ảnh gốc từ máy chủ resort. Giờ chụp thật, có dấu thời gian. Đức giữ một bản, em giữ một bản.
> **Khoa:** Thiếu cái thứ tư: hồ sơ gốc – giấy tờ có dấu giả. Và hoá đơn máy ảnh của Tùng. Cả hai nằm trong két văn phòng của chúng trên phố.
> **Vy:** Thế là ba trên bốn.
> **Khải:** Ba trên bốn thì vẫn trượt. Ông thầy dạy toán tao bảo thế.
> **Phong:** Thì lấy cái thứ tư.
> **Gợi ý:** Nhật ký – trang Bằng chứng: 3/4. Mục tiêu chặng cuối: két hồ sơ gốc.`,
      xang: `
> **Chủ quán cơm:** Cây xăng ngay cạnh, chú gọi nó đổ giùm cho. Đi đường đêm nhớ bật đèn.`,
      do: ['Mâm cơm góp (đổi 1 gói chè)'], tui: { che: -1 }, them_xang: 100, xang_day: 90 },
    { at: .66, loai: 'chon', hoi: 'Chọn người chạy cùng Phong (Thân thiết +1)', thoai: `
> **Gợi ý:** Đường quốc lộ dài. Chọn một người chạy song song – mỗi người một câu chuyện.`,
      ds: [
        { id: 'long', p: 'Long – mô tô chạy song song', tt: 1, dat: 'long_goi_bo', thoai: LONG_GOI },
        { id: 'hai', p: 'Hải – ngồi sau xe Minh', tt: 1, thoai: `
> **Hải:** Anh. Phố có chỗ nào có nước không?
> **Phong:** Có hồ. Hồ Tây, hồ Gươm. Nhưng không bơi được.
> **Hải:** Nước mà không bơi được.
> **Phong:** Bơi thì công an phường bắt.
> **Hải:** …Thế thì tôi đứng nhìn thôi. Như thằng Páo nhìn biển.
> **Hải:** Ông Năm bảo tôi lên phố một lần cho biết. Biết rồi thì về. Không biết thì cứ nghĩ trên ấy có cái gì hay lắm.
> **Phong:** Thế mày nghĩ trên ấy có gì?
> **Hải:** Có thằng béo đang chờ các anh. Đủ hay rồi.` },
        { id: 'minh', p: 'Minh – "Kế hoạch"', tt: 1, dat: 'minh_ke_hoach', thoai: `
> **Minh:** Văn phòng luật sư Khang em vào rồi. Hồi còn làm cho resort, em mang ổ cứng lên đó hai lần.
> **Phong:** Bên trong thế nào?
> **Minh:** Tầng hai, hai camera hành lang, một camera cửa sau. Camera cùng một đầu ghi, đầu ghi cắm điện ổ chung với cây nước. *(đẩy kính)* Rút cây nước là tắt camera.
> **Phong:** Thế thôi à?
> **Minh:** Ba giây. Ba giây là em đủ. Nhưng phải có người dẫn đường vào cửa sau, em không thuộc hẻm phố.
> **Phong:** Tao biết một đứa thuộc.` },
        { id: 'khai', p: 'Khải – "Bảng đếm"', tt: 1, thoai: `
> **Khải:** Bảng đếm đang thế nào, mày biết không?
> **Phong:** Không. Tao không đếm.
> **Khải:** Tao đếm. *(nhìn thẳng)* Đang sát nút. Một trận nữa là phân thắng thua.
> **Khải:** Hồi bãi sông, mày hạ tao. Từ hôm đó tao đếm. Đếm để có ngày cho mày biết tao không phải đứa đứng sau.
> **Phong:** Mày chưa bao giờ đứng sau.
> **Khải:** Biết. Nhưng tao vẫn muốn thắng cái bảng. *(cười)* Trận cuối mày đừng nhường. Nhường là tao biết.
> **Phong:** Không nhường.
> **Khải:** Chốt.` },
      ] },
    { at: .78, loai: 'loi', thoai: `
> **Gợi ý:** Long rồ ga vượt lên, mất hút ở ngã ba…
> **Long** *(hai phút sau, đèn pha quay ngược lại)*: Đường gom bên trái. Không ai bảo tao.
> **Khoa:** Bác tài xe tải bảo. Cả mâm nghe. Anh ngồi riêng một góc.
> **Long:** …Lần sau tao ngồi cùng mâm.
> **Gợi ý:** Đường gom bên trái – đi đúng thì về sớm.` },
    { at: .82, loai: 'loi', truChon: 'long', dat: 'long_goi_bo', thoai: `
> **Long** *(tấp vào lề, rút điện thoại)*: Mày đứng đây. Đừng nghe.
> **Long:** Bố. …Con cần bố giúp một việc. Việc tử tế. Một công ty, Đất Vàng. Chúng làm giấy tờ giả ở bốn vùng. Còn một thằng bị giữ ở xã Bãi Gió – nó là nhân chứng.
> **Long:** …Vâng. Bố cho người ra chỗ thằng béo. Bố chuẩn bị luật sư.
> **Long** *(cúp máy, đội mũ)*: Ông hỏi tao ăn chưa. Ba tháng, câu đầu tiên ông hỏi là ăn chưa.` },
    // 🎬 CS – Về lại phố: cổng Bách Khoa, bảng Quỹ học bổng V
    { at: .93, loai: 'vat', ben: 1, chu: ['QUỸ HỌC BỔNG V', 'Tiếp sức tân sinh viên', 'Tập đoàn V'], mau: ['#1a3a6a', '#f2ede0'], thoai: `
> **Khải:** Cổng Bách Khoa. Về đúng lúc.
> **A Páo** *(ngửa cổ nhìn toà nhà cao)*: Anh ơi… nhà ở đây cao hơn cây ở bản em.` },
  ],
  het_xang: `
> **Khải:** Lại hết xăng? Dắt đi, cây xăng ngay phía trước. [thử]
> **Gợi ý:** Xuống xe (E), dắt bộ tới cây xăng.`,
  het_xang_sau_tram: `
> **Hùng:** Đứng đấy, còn nửa can trên thùng ba gác đây. [thử]`,
  noi: {},
};
