/* Bá Vương Xuyên Hè – dữ liệu bản đồ (thiết kế). Đơn vị: mét. x: tây → đông, z: bắc → nam (camera nhìn từ phía nam lên).
   Vùng: W×H = 200×150. a: vùng (rect) · l: đường (polyline, w = bề rộng) · p: điểm.
   Loại điểm: Q nhiệm vụ · F trận · B trùm · I vào trong (bản đồ trong nhà) · N nhân vật · S trạm/nghỉ · P điểm chụp ảnh · C cắt cảnh · X lối ra */
const MAPS = {
  pho: { n: 'Phố Bách Khoa', w: 200, h: 150, dung: 'Mở đầu + Chặng 4',
    tom: 'Khu phố quanh cổng Bách Khoa. Đại lộ phía bắc, khu trọ cô Hạnh ở giữa với hẻm chính chạy bắc–nam, chợ đêm phía tây, văn phòng Khang và toà nhà Đất Vàng đang xây phía đông nam. Quốc lộ ra khỏi phố ở góc đông bắc.',
    a: [
      { x: 0, z: 0, w: 200, h: 12, c: 'road', n: 'Đại lộ' },
      { x: 80, z: 12, w: 40, h: 18, c: 'plaza', n: 'Cổng Bách Khoa' },
      { x: 130, z: 18, w: 48, h: 36, c: 'field', n: 'Sân bóng khu trọ' },
      { x: 58, z: 40, w: 62, h: 58, c: 'build', n: 'Khu trọ cô Hạnh' },
      { x: 12, z: 38, w: 40, h: 46, c: 'plaza', n: 'Chợ đêm' },
      { x: 148, z: 66, w: 30, h: 18, c: 'build', n: 'Văn phòng luật sư Khang' },
      { x: 136, z: 94, w: 56, h: 48, c: 'site', n: 'Toà nhà Đất Vàng đang xây' },
      { x: 8, z: 104, w: 50, h: 40, c: 'build', n: 'Khu dân cư (nhà Phong)' },
      { x: 66, z: 108, w: 54, h: 36, c: 'build', n: 'Dãy nhà phố' }
    ],
    l: [
      { w: 4, c: 'road', n: 'Hẻm chính', pts: [[90, 12], [90, 100], [90, 145]] },
      { w: 3, c: 'road', n: 'Hẻm ngang', pts: [[52, 62], [130, 62], [148, 75]] },
      { w: 3, c: 'road', n: 'Hẻm sau', pts: [[58, 100], [130, 100], [136, 112]] },
      { w: 4, c: 'road', n: 'Đường nhà Phong', pts: [[33, 104], [33, 90], [90, 90]] },
      { w: 2.5, c: 'road', n: 'Hẻm vòng (Quân)', pts: [[52, 84], [60, 100], [60, 145]] }
    ],
    p: [
      { t: 'C', x: 33, z: 122, n: 'Nhà Phong – mở đầu, xe Wave', k: 'Cảnh 1.1' },
      { t: 'Q', x: 46, z: 112, n: 'Chú Bình hàng xóm – khuân xi măng đổi xăng (hướng dẫn)', k: 'Cảnh 1.1' },
      { t: 'C', x: 100, z: 22, n: 'Cổng Bách Khoa – gặp Khải', k: 'Cảnh 1.2' },
      { t: 'F', x: 154, z: 36, n: 'Tỉ thí Khải (trận hướng dẫn)', k: 'Cảnh 1.3' },
      { t: 'N', x: 94, z: 44, n: 'Quán trà đá cô Hạnh · chú Toàn', k: 'Cảnh 1.4, 5.4b' },
      { t: 'F', x: 62, z: 92, n: 'Hẻm vòng – cứu Quân', k: 'Mở đầu' },
      { t: 'S', x: 120, z: 56, n: 'Trạm y tế phường – chị Nga (hồi máu cả đoàn, 1 lần/ngày)', k: '"Thuốc cho bà Chín"' },
      { t: 'C', x: 90, z: 15, n: 'Máy xúc đầu hẻm', k: 'CS Về lại phố' },
      { t: 'N', x: 76, z: 70, n: 'Sân khu trọ – Trang, căn cứ đoàn', k: 'Cảnh 5.1' },
      { t: 'F', x: 30, z: 60, n: 'Chợ đêm – Tuấn (thuyết phục bằng bản quy hoạch / trận)', k: 'Cảnh 5.3' },
      { t: 'I', x: 162, z: 75, n: 'Văn phòng Khang – đột nhập', k: 'Cảnh 5.4' },
      { t: 'F', x: 90, z: 34, n: 'Đại chiến khu trọ – điểm giữ 1: đầu hẻm bắc', k: 'Cảnh 5.5' },
      { t: 'F', x: 56, z: 62, n: 'Đại chiến – điểm giữ 2: ngã ba chợ', k: 'Cảnh 5.5' },
      { t: 'F', x: 96, z: 100, n: 'Đại chiến – điểm giữ 3: cổng sau', k: 'Cảnh 5.5' },
      { t: 'B', x: 164, z: 118, n: 'Toà nhà – Bò Tót, Khang, Cả Hổ (5 tầng)', k: 'Cảnh 5.6' },
      { t: 'C', x: 110, z: 18, n: 'Ảnh cổng trường – đoạn kết', k: 'Đoạn kết' },
      { t: 'P', x: 104, z: 28, n: 'Cổng trường buổi sáng' },
      { t: 'P', x: 24, z: 46, n: 'Chợ đêm lên đèn' },
      { t: 'P', x: 82, z: 54, n: 'Mái trọ và dây phơi' },
      { t: 'P', x: 170, z: 30, n: 'Sân bóng chiều' },
      { t: 'P', x: 140, z: 96, n: 'Cần cẩu trên nền trời' },
      { t: 'P', x: 44, z: 120, n: 'Ngõ nhà Phong' },
      { t: 'X', x: 198, z: 6, n: 'Quốc lộ → Đường 1 / về từ Đường 4' }
    ] },
  lang: { n: 'Làng Bến Đò', w: 200, h: 150, dung: 'Chặng 1',
    tom: 'Làng đồng bằng. Đường đất vào từ phía tây, lõi làng (đình, quán Bà Sáu, chợ) ở phía bắc, đồng lúa rộng ở giữa và nam, sông chảy dọc phía đông với bãi bồi và lều công ty Đất Vàng. Cột mốc "BẾN ĐÒ" ở bến sông.',
    a: [
      { x: 168, z: 0, w: 32, h: 150, c: 'water', n: 'Sông' },
      { x: 132, z: 58, w: 36, h: 86, c: 'sand', n: 'Bãi bồi' },
      { x: 26, z: 8, w: 100, h: 46, c: 'build', n: 'Lõi làng' },
      { x: 56, z: 16, w: 24, h: 16, c: 'plaza', n: 'Đình làng' },
      { x: 30, z: 36, w: 22, h: 14, c: 'plaza', n: 'Chợ quê' },
      { x: 30, z: 62, w: 98, h: 82, c: 'field', n: 'Đồng lúa' },
      { x: 84, z: 78, w: 30, h: 26, c: 'mud', n: 'Ruộng bùn (Hùng cày)' },
      { x: 124, z: 30, w: 20, h: 18, c: 'build', n: 'Chuồng trâu tạm (Đất Vàng)' },
      { x: 136, z: 18, w: 30, h: 26, c: 'field', n: 'Bờ sông cắm trại' }
    ],
    l: [
      { w: 5, c: 'road', n: 'Đường đất vào làng', pts: [[0, 30], [26, 30], [126, 30], [160, 48]] },
      { w: 3, c: 'road', n: 'Bờ ruộng', pts: [[78, 54], [78, 144]] },
      { w: 3, c: 'road', n: 'Đường ra bãi bồi', pts: [[126, 30], [140, 70], [150, 100]] },
      { w: 2, c: 'road', n: 'Bờ sông (đêm Tùng chạy)', pts: [[166, 140], [166, 48]] }
    ],
    p: [
      { t: 'C', x: 164, z: 50, n: 'Cột mốc "BẾN ĐÒ" (bến đò)', k: 'CS Đến làng' },
      { t: 'N', x: 18, z: 30, n: 'Gốc gạo – Khoa Kính', k: 'Cảnh 2.1' },
      { t: 'S', x: 84, z: 26, n: 'Quán nước chè Bà Sáu', k: 'Cảnh 2.2' },
      { t: 'F', x: 86, z: 34, n: 'Giữ quán qua đêm (3 đợt)', k: 'Cảnh 2.2' },
      { t: 'N', x: 112, z: 14, n: 'Trụ sở xã – anh Lành', k: '"Ai đốt rơm?"' },
      { t: 'Q', x: 50, z: 70, n: '4 đống rơm cháy', k: '"Ai đốt rơm?"' },
      { t: 'S', x: 126, z: 14, n: 'Trạm y tế xã – cô Mận (hồi máu cả đoàn, 1 lần/ngày)', k: '"Cụ Đồ say nắng"' },
      { t: 'Q', x: 76, z: 104, n: 'Bờ ruộng – Cụ Đồ say nắng, cõng về trạm', k: '"Cụ Đồ say nắng"' },
      { t: 'N', x: 34, z: 20, n: 'Nhà Ông Bảy – thợ xe', k: 'Cảnh 2.5' },
      { t: 'N', x: 98, z: 90, n: 'Hùng cày ruộng', k: 'Cảnh 2.3' },
      { t: 'F', x: 134, z: 38, n: 'Chuồng trâu – đột nhập lén', k: 'Cảnh 2.3' },
      { t: 'Q', x: 54, z: 118, n: 'Đồng vịt – Đại (lùa vịt)', k: 'Cảnh 2.3' },
      { t: 'F', x: 146, z: 120, n: 'Bãi bồi – trận với Tèo (5 vs 25)', k: 'Cảnh 2.4' },
      { t: 'B', x: 150, z: 96, n: 'Lều công ty – Cai Lực 2 pha', k: 'Cảnh 2.6' },
      { t: 'S', x: 150, z: 30, n: 'Lửa trại bờ sông', k: 'Cảnh 2.7' },
      { t: 'P', x: 66, z: 22, n: 'Đình làng' },
      { t: 'P', x: 110, z: 130, n: 'Đồng lúa chín' },
      { t: 'P', x: 172, z: 60, n: 'Đò ngang' },
      { t: 'P', x: 40, z: 42, n: 'Chợ quê sáng sớm' },
      { t: 'P', x: 62, z: 112, n: 'Đàn vịt' },
      { t: 'P', x: 140, z: 24, n: 'Hoàng hôn bờ sông' },
      { t: 'X', x: 2, z: 30, n: 'Đường đất ← Đường 1 / → Đường 2' }
    ] },
  nui: { n: 'Bản Mây', w: 200, h: 150, dung: 'Chặng 2',
    tom: 'Bản trên núi, địa hình cao thấp. Đường đèo vào từ góc tây nam (cũng là đường đua), ruộng bậc thang ở nam, bản và chợ phiên ở giữa–bắc, thác ở tây bắc. Một khe sâu chạy dọc phía đông, cầu treo nối sang đồi chè và kho chè Đất Vàng.',
    a: [
      { x: 0, z: 96, w: 46, h: 54, c: 'hill', n: 'Đèo (đường đua)' },
      { x: 18, z: 0, w: 40, h: 32, c: 'hill', n: 'Thác – chỗ Bảo luyện võ' },
      { x: 50, z: 78, w: 92, h: 68, c: 'terrace', n: 'Ruộng bậc thang' },
      { x: 66, z: 14, w: 82, h: 52, c: 'build', n: 'Bản Mây' },
      { x: 92, z: 36, w: 28, h: 20, c: 'plaza', n: 'Chợ phiên' },
      { x: 128, z: 56, w: 18, h: 22, c: 'plaza', n: 'Bãi đầu cầu tây' },
      { x: 162, z: 56, w: 16, h: 22, c: 'plaza', n: 'Bãi đầu cầu đông' },
      { x: 148, z: 0, w: 14, h: 150, c: 'gorge', n: 'Khe sâu' },
      { x: 162, z: 20, w: 38, h: 110, c: 'tea', n: 'Đồi chè' },
      { x: 174, z: 88, w: 22, h: 22, c: 'build', n: 'Kho chè Đất Vàng' }
    ],
    l: [
      { w: 5, c: 'road', n: 'Đường đèo', pts: [[0, 146], [30, 130], [12, 112], [40, 100], [70, 70], [92, 46]] },
      { w: 2, c: 'bridge', n: 'Cầu treo', pts: [[146, 66], [164, 66]] },
      { w: 3, c: 'road', n: 'Lối mòn tắt (A Páo)', pts: [[120, 30], [136, 16], [146, 10]] },
      { w: 4, c: 'road', n: 'Đường xe tải (cổng sau kho)', pts: [[186, 110], [186, 150]] }
    ],
    p: [
      { t: 'F', x: 20, z: 124, n: 'Đua đèo + tay đôi Sấm', k: 'Cảnh 3.1' },
      { t: 'C', x: 62, z: 76, n: 'Ruộng bậc thang tan sương', k: 'CS Đến núi' },
      { t: 'N', x: 86, z: 98, n: 'Mai chụp ảnh trên bờ ruộng', k: 'Cảnh 3.2' },
      { t: 'N', x: 32, z: 14, n: 'Thác – Bảo và sư phụ (dạy Thác Đổ)', k: 'Cảnh 3.3' },
      { t: 'Q', x: 72, z: 50, n: 'Lớp chữ – Vy, tìm trẻ lạc', k: 'Cảnh 3.3' },
      { t: 'F', x: 106, z: 46, n: 'Chợ phiên – lật mặt Lý Bạ (8 vs 35)', k: 'Cảnh 3.4' },
      { t: 'N', x: 74, z: 22, n: 'Trụ sở xã – chị Ban', k: 'Cảnh 3.4' },
      { t: 'S', x: 48, z: 24, n: 'Trạm y tế Bản Mây – anh Seo (hồi máu cả đoàn, 1 lần/ngày)', k: '"Hộp vắc-xin lên Bản Cao"' },
      { t: 'F', x: 24, z: 42, n: 'Khúc cua lưng đồi – tay chân Hắc Sa chặn đường (5 tên)', k: '"Hộp vắc-xin lên Bản Cao"' },
      { t: 'Q', x: 12, z: 56, n: 'Bản Cao – tiêm cho 9 đứa trẻ (thùng đá 40 phút)', k: '"Hộp vắc-xin lên Bản Cao"' },
      { t: 'N', x: 128, z: 24, n: 'Nhà Bà Mế – A Páo', k: 'Cảnh 3.5' },
      { t: 'Q', x: 146, z: 10, n: 'Nhà Lý Bạ (sổ đỏ đã chuyển sang kho chè)', k: 'Cảnh 3.5' },
      { t: 'F', x: 137, z: 66, n: 'Bãi đầu cầu tây – giữ cầu qua đêm (4 đợt, địch dồn qua cầu)', k: 'Cảnh 3.6' },
      { t: 'B', x: 185, z: 99, n: 'Kho chè – Hắc Sa 2 pha', k: 'Cảnh 3.7' },
      { t: 'F', x: 186, z: 140, n: 'Rượt xe tải đổ đèo (ra khỏi bản đồ)', k: 'Cảnh 3.7' },
      { t: 'S', x: 176, z: 40, n: 'Đêm trên đồi chè (Mai)', k: 'Cảnh 3.8' },
      { t: 'P', x: 96, z: 120, n: 'Ruộng bậc thang' },
      { t: 'P', x: 28, z: 6, n: 'Thác nước' },
      { t: 'P', x: 104, z: 40, n: 'Chợ phiên đông người' },
      { t: 'P', x: 155, z: 72, n: 'Cầu treo trong sương' },
      { t: 'P', x: 182, z: 30, n: 'Đồi chè buổi sáng' },
      { t: 'P', x: 8, z: 104, n: 'Khúc cua đèo' },
      { t: 'X', x: 2, z: 146, n: 'Đường đèo ← Đường 2 / → Đường 3' }
    ] },
  bien: { n: 'Bãi Gió', w: 200, h: 150, dung: 'Chặng 3',
    tom: 'Làng chài ven biển. Đường vào từ phía bắc, làng chài và trụ sở xã ở tây bắc, bến cá–chợ hải sản–vựa cá ở tây nam, cầu cảng đâm ra biển. Đê kè chạy ngang giữa làng và bãi cát. Resort Đất Vàng đang xây chiếm phía đông, bãi biển du lịch trước resort.',
    a: [
      { x: 0, z: 118, w: 200, h: 32, c: 'water', n: 'Biển' },
      { x: 0, z: 96, w: 200, h: 22, c: 'sand', n: 'Bãi cát' },
      { x: 38, z: 100, w: 8, h: 46, c: 'pier', n: 'Cầu cảng' },
      { x: 4, z: 14, w: 92, h: 50, c: 'build', n: 'Làng chài' },
      { x: 8, z: 66, w: 72, h: 22, c: 'plaza', n: 'Bến cá – chợ hải sản' },
      { x: 82, z: 70, w: 20, h: 16, c: 'build', n: 'Vựa cá Sáu Lò' },
      { x: 118, z: 14, w: 78, h: 74, c: 'site', n: 'Resort Đất Vàng đang xây' },
      { x: 150, z: 56, w: 22, h: 16, c: 'water', n: 'Hồ bơi chưa có nước' }
    ],
    l: [
      { w: 5, c: 'road', n: 'Đường vào làng', pts: [[100, 0], [100, 40], [60, 40]] },
      { w: 4, c: 'dike', n: 'Đê kè', pts: [[0, 92], [200, 92]] },
      { w: 3, c: 'road', n: 'Đường ra bến', pts: [[60, 40], [40, 66], [42, 100]] }
    ],
    p: [
      { t: 'C', x: 100, z: 104, n: 'Biển hiện ra – A Páo chạy xuống nước', k: 'Cảnh 4.1' },
      { t: 'N', x: 124, z: 22, n: 'Lễ tân resort – Minh', k: 'Cảnh 4.2' },
      { t: 'F', x: 108, z: 108, n: 'Tay đôi Na trên bãi cát', k: 'Cảnh 4.3' },
      { t: 'Q', x: 22, z: 76, n: 'Thuyền ông Năm – sửa thuyền, ra khơi', k: 'Cảnh 4.3' },
      { t: 'N', x: 20, z: 56, n: 'Nhà ông Năm – Hải', k: 'Cảnh 4.3' },
      { t: 'F', x: 42, z: 126, n: 'Cầu cảng lúc triều lên (~80)', k: 'Cảnh 4.4' },
      { t: 'C', x: 60, z: 92, n: 'Long trên đê', k: 'Cảnh 4.4' },
      { t: 'N', x: 112, z: 90, n: 'Quán bánh căn Cô Út', k: 'Cảnh 4.5' },
      { t: 'F', x: 92, z: 78, n: 'Vựa cá – Sáu Lò lộ mặt (11 vs 30)', k: 'Cảnh 4.5' },
      { t: 'I', x: 50, z: 24, n: 'Trụ sở xã – Trung uý Đức, gặp Tùng · màn 5.5b đội Thạch giữ Tùng', k: 'Cảnh 4.5b, 4.7, 5.5b' },
      { t: 'S', x: 34, z: 32, n: 'Trạm y tế xã Bãi Gió – chị Thơm (hồi máu cả đoàn, 1 lần/ngày)', k: '"Dòng rút trước resort"' },
      { t: 'Q', x: 160, z: 126, n: 'Bãi tắm trước resort – dòng rút, Hải cứu thằng Bin', k: '"Dòng rút trước resort"' },
      { t: 'B', x: 160, z: 40, n: 'Resort – Bà Tư Cảng 3 pha', k: 'Cảnh 4.6' },
      { t: 'I', x: 136, z: 30, n: 'Phòng máy chủ (ảnh gốc)', k: 'Cảnh 4.6' },
      { t: 'S', x: 150, z: 106, n: 'Đêm bãi biển (Long)', k: 'Cảnh 4.8' },
      { t: 'P', x: 44, z: 146, n: 'Đầu cầu cảng' },
      { t: 'P', x: 30, z: 80, n: 'Thuyền thúng ở bến' },
      { t: 'P', x: 180, z: 110, n: 'Bình minh trên biển' },
      { t: 'P', x: 140, z: 60, n: 'Giàn giáo resort' },
      { t: 'P', x: 70, z: 92, n: 'Đê kè chiều' },
      { t: 'P', x: 20, z: 70, n: 'Chợ hải sản' },
      { t: 'X', x: 100, z: 2, n: 'Đường vào ← Đường 3 / → Đường 4' }
    ] }
};

/* ===== Bổ sung sau rà soát bản đồ =====
   gates: khu khoá theo tiến độ [khu, chặn bằng gì, mở sau]
   lv (núi): độ cao so với chân đèo, mét
   ride: đường đi xe được trong vùng (rộng ≥ 4 m hoặc vùng đường) – rẽ khỏi là tự xuống dắt xe; tắt khi đang có vòng khoá trận
   Điểm mới: K góc bí mật (3/vùng) · V việc nhỏ (đổi đồ / Quý mến) */
const ADD = {
  pho: { gates: [
      ['Lối ra quốc lộ', 'Khải chặn xe: "Đánh với tao đã"', 'Cảnh 1.3–1.4 (Khải nhập đoàn)'],
      ['Chợ đêm', 'Sạp đóng, ban ngày vắng', 'Chặng 4, buổi tối (cảnh 5.3)'],
      ['Văn phòng Khang', 'Cửa khoá + bảo vệ', 'Cảnh 5.4'],
      ['Toà nhà Đất Vàng', 'Rào tôn + lính gác', 'Cảnh 5.6 (sau đại chiến)']],
    p: [
      { t: 'K', x: 126, z: 70, n: 'Bí mật · lối tắt mái tôn khu trọ → sau văn phòng Khang', k: 'Dùng được ở 5.4' },
      { t: 'K', x: 86, z: 14, n: 'Bí mật · ảnh ẩn: nóc cổng trường lúc bình minh (leo cây bàng)' },
      { t: 'K', x: 92, z: 128, n: 'Bí mật · xôi xéo bà Tám (chỉ đêm) – đặc sản hiếm, đổi giá cao ở biển' },
      { t: 'V', x: 24, z: 76, n: 'Việc nhỏ · dọn hàng chợ đêm → đồ ăn, Quý mến Trang' },
      { t: 'V', x: 112, z: 8, n: 'Việc nhỏ · bơm xe cho chú xe ôm → phụ tùng' },
      { t: 'V', x: 146, z: 24, n: 'Việc nhỏ · đá bóng với tụi nhỏ → XP, Quý mến Khải' },
      { t: 'A', x: 84, z: 26, n: 'Quảng cáo · quầy tuyển thời vụ Đất Vàng có ô dù (cổng trường)' },
      { t: 'A', x: 114, z: 30, n: 'Quảng cáo · bảng Quỹ học bổng V (cổng trường)' },
      { t: 'A', x: 100, z: 50, n: 'Quảng cáo · thông báo giải toả + tờ rơi tuyển thời vụ trên cột điện trước quán trà đá' },
      { t: 'A', x: 70, z: 64, n: 'Quảng cáo · băng rôn Đất Vàng cổng khu trọ' },
      { t: 'A', x: 148, z: 104, n: 'Quảng cáo · pano Tập đoàn V cạnh toà nhà Đất Vàng đang xây' },
      { t: 'A', x: 158, z: 110, n: 'Quảng cáo · biển "ĐẤT VÀNG TOWER" cổng toà nhà (phủ bạt xanh sau 5.7)' }] },
  lang: { gates: [
      ['Bãi bồi', 'Dây rào + biển "Công trường", lính gác', 'Cảnh 2.4 (sau khi Hùng, Đại nhập đoàn)'],
      ['Chuồng trâu', 'Chó canh + đèn pha', 'Nhận việc của Hùng (2.3)'],
      ['Lều công ty', 'Lính gác vòng trong', 'Cảnh 2.6'],
      ['Lối ra làng', 'Wave hỏng, Ông Bảy chưa sửa xong', 'Cảnh 2.5 + xong 2.6']],
    p: [
      { t: 'K', x: 126, z: 58, n: 'Bí mật · lối tắt cống dưới đường đất → bãi bồi' },
      { t: 'K', x: 70, z: 9, n: 'Bí mật · mật ong hoa nhãn (vườn sau đình) – đặc sản hiếm' },
      { t: 'K', x: 40, z: 140, n: 'Bí mật · ảnh ẩn: đàn cò trắng lúc bình minh (bò nấp sau bờ ruộng)' },
      { t: 'V', x: 64, z: 98, n: 'Việc nhỏ · thả diều với Đại → ảnh, Quý mến Đại' },
      { t: 'V', x: 104, z: 60, n: 'Việc nhỏ · bắt cá mương → đồ ăn' },
      { t: 'V', x: 40, z: 96, n: 'Việc nhỏ · phơi rơm giúp bà con → gạo nếp (đặc sản)' },
      { t: 'A', x: 10, z: 36, n: 'Quảng cáo · dây cờ đuôi nheo Đất Vàng đường vào làng' },
      { t: 'A', x: 72, z: 30, n: 'Quảng cáo · băng rôn Đất Vàng đầu đình' },
      { t: 'A', x: 48, z: 48, n: 'Quảng cáo · quầy tuyển thời vụ ở chợ làng' },
      { t: 'A', x: 132, z: 108, n: 'Quảng cáo · biển tôn "Đất dự án – cấm xâm phạm" dọc bãi bồi' },
      { t: 'A', x: 128, z: 128, n: 'Quảng cáo · giấy giải toả trên tường nhà anh Lợi' }] },
  nui: { gates: [
      ['Thác', 'Lối mòn sạt', 'Bảo dẫn đường (3.3)'],
      ['Nhà Lý Bạ', 'Người nhà canh cửa', 'Cảnh 3.5 (A Páo dẫn lối tắt)'],
      ['Đồi chè + kho chè', 'Người Lý Bạ canh cầu treo', 'Cảnh 3.6'],
      ['Lối ra', 'Đường đèo sạt sau mưa', 'Rượt xe tải 3.7 – ra luôn bằng đường xe tải']],
    lv: { 'Đèo (đường đua)': '0 → +8 (dốc)', 'Thác – chỗ Bảo luyện võ': '+18 (đáy thác +8)', 'Ruộng bậc thang': '+2 → +11, 6 bậc × 1,5 m', 'Bản Mây': '+10', 'Chợ phiên': '+10', 'Bãi đầu cầu tây': '+10', 'Khe sâu': '−6 (đáy suối; rơi = ra khỏi trận)', 'Bãi đầu cầu đông': '+10', 'Đồi chè': '+10 → +16', 'Kho chè Đất Vàng': '+12' },
    p: [
      { t: 'K', x: 58, z: 28, n: 'Bí mật · hang sau thác thông xuống bản (lối tắt)' },
      { t: 'K', x: 194, z: 24, n: 'Bí mật · cây chè shan tuyết cổ thụ – đặc sản hiếm' },
      { t: 'K', x: 30, z: 106, n: 'Bí mật · ảnh ẩn: biển mây từ mỏm đá đèo lúc 5 giờ sáng' },
      { t: 'V', x: 60, z: 90, n: 'Việc nhỏ · gùi ngô lên bản → ngô (đặc sản)' },
      { t: 'V', x: 176, z: 66, n: 'Việc nhỏ · hái chè cùng chị em → chè, Quý mến Mai' },
      { t: 'V', x: 126, z: 112, n: 'Việc nhỏ · tìm dê lạc → Quý mến A Páo' },
      { t: 'A', x: 100, z: 30, n: 'Quảng cáo · băng rôn "Vùng chè sạch Bản Mây" + bàn giấy Lý Bạ ở chợ phiên' },
      { t: 'A', x: 88, z: 46, n: 'Quảng cáo · dây cờ đuôi nheo Đất Vàng cổng chợ phiên' },
      { t: 'A', x: 170, z: 52, n: 'Quảng cáo · biển tôn "Đất dự án" dọc hàng chè' },
      { t: 'A', x: 178, z: 78, n: 'Quảng cáo · biển tôn quanh kho chè' },
      { t: 'A', x: 66, z: 44, n: 'Tập đoàn V · điểm trường Bản Mây (Quỹ học bổng V tài trợ, pin mặt trời) – lớp chữ của Vy' },
      { t: 'A', x: 56, z: 18, n: 'Tập đoàn V · trạm y tế bản, pin mặt trời V lắp – hồi máu miễn phí mỗi ngày' },
      { t: 'A', x: 142, z: 62, n: 'Tập đoàn V · bia "Cầu treo – Tập đoàn V tài trợ" (V thay cáp 2 năm trước)' },
      { t: 'A', x: 6, z: 138, n: 'Tập đoàn V · bia đầu đường bê tông lên bản' }] },
  bien: { gates: [
      ['Resort – sảnh', 'Bảo vệ cổng', 'Cảnh 4.2 (Minh cho vào)'],
      ['Resort – khu sau + phòng máy', 'Rào + bảo vệ đêm', 'Cảnh 4.6'],
      ['Vựa cá', 'Cửa cuốn đóng', 'Cảnh 4.5'],
      ['Lối ra', 'Chưa đón được Tùng', 'Cảnh 4.7–4.8 (bắt đầu đồng hồ 3 ngày)']],
    p: [
      { t: 'K', x: 176, z: 92, n: 'Bí mật · cống thoát nước bãi cát → sân sau resort (lối tắt 4.6)' },
      { t: 'K', x: 12, z: 30, n: 'Bí mật · chum nước mắm nhĩ của ông Năm – đặc sản hiếm' },
      { t: 'K', x: 194, z: 104, n: 'Bí mật · ảnh ẩn: rùa biển lên đẻ trứng (đêm)' },
      { t: 'V', x: 70, z: 110, n: 'Việc nhỏ · kéo lưới rùng sáng sớm → cá khô (đặc sản)' },
      { t: 'V', x: 56, z: 74, n: 'Việc nhỏ · vá lưới → Quý mến Hải' },
      { t: 'V', x: 130, z: 112, n: 'Việc nhỏ · nhặt rác bãi biển với Na → Quý mến Na' },
      { t: 'A', x: 26, z: 96, n: 'Quảng cáo · băng rôn "Di dời bến cá – Kiến tạo biển xanh" ở cổng bến cá' },
      { t: 'A', x: 130, z: 126, n: 'Quảng cáo · biển tôn "Đất dự án" trên bãi cát trước resort' },
      { t: 'A', x: 50, z: 114, n: 'Quảng cáo · dây cờ đuôi nheo Đất Vàng dọc cầu cảng' },
      { t: 'A', x: 32, z: 64, n: 'Quảng cáo · quầy tuyển "thời vụ resort" đầu chợ hải sản' },
      { t: 'A', x: 82, z: 96, n: 'Tập đoàn V · bia "Kè đê Bãi Gió – Tập đoàn V tài trợ" (đêm 4.8 Long ngồi nhìn)' }] }
};
for (const k in ADD) { const m = MAPS[k], a = ADD[k]; m.gates = a.gates; m.p.push(...a.p);
  if (a.lv) m.a.forEach(r => { if (a.lv[r.n]) r.lv = a.lv[r.n]; });
  m.l.forEach(l => { if (l.w >= 4) l.ride = true; }); }
/* 4 quãng đường: lái 3–5 phút, vẽ như dải đường. at: vị trí theo % quãng. */
const ROADS = [
  { n: 'Đường 1 · Phố → Làng Bến Đò', d: 'Quốc lộ ra ngoại thành, đồng lúa hai bên', km: 3.2, band: ['city', 'field', 'field', 'river'],
    ev: [[12, 'Quảng cáo', 'Pano Đất Vàng "Khu sinh thái Bến Đò – sắp khởi công"'], [18, 'Sự cố', 'Nắng gắt, xe nóng máy – nghỉ dưới gốc cây'], [42, 'Sự cố', 'Wave thủng săm giữa cánh đồng – dắt bộ'], [52, 'Quảng cáo', 'Biển công trình cầu Bãi Sậy – Tập đoàn V'], [55, 'Trạm', 'Quán nước bà cụ đầu cầu – sửa quạt, hỏi đường'], [68, 'Quảng cáo', 'Pano Tập đoàn V – Phong & Khải nói chuyện'], [70, 'Trò chuyện', 'Phong – Khải: bãi sông, bảng đếm'], [85, 'Quảng cáo', 'Dây cờ Đất Vàng đường vào làng'], [96, 'Đích', 'Cắt cảnh đến làng']] },
  { n: 'Đường 2 · Làng → Bản Mây', d: 'Đường lên núi, đèo dốc, sương mù', km: 4.5, band: ['field', 'hill', 'hill', 'mist'],
    ev: [[10, 'Trò chuyện', 'Tin nhắn Quân (nếu đã lưu số)'], [22, 'Sự cố', 'Xe ba gác của Hùng không leo nổi dốc – cả đoàn đẩy'], [30, 'Sự cố', 'Xe tải vàng Đất Vàng vượt mặt'], [40, 'Sự cố', 'Mưa rừng – trú dưới mái lán'], [55, 'Trạm', 'Tiệm sửa xe chân đèo – má phanh, gói phụ tùng Ông Bảy'], [65, 'Quảng cáo', 'Pano Đất Vàng "Homestay sinh thái Bản Mây"'], [72, 'Sự cố', 'Đường lở – dắt từng xe qua'], [80, 'Trò chuyện', 'Khoa (sợ độ cao) · Đại · Hùng'], [88, 'Quảng cáo', 'Đường bê tông lên bản – bia Tập đoàn V tài trợ'], [96, 'Đích', 'Cắt cảnh đến núi']] },
  { n: 'Đường 3 · Bản Mây → Bãi Gió', d: 'Đổ đèo xuống đồng bằng ven biển', km: 4.0, band: ['hill', 'field', 'sand', 'sea'],
    ev: [[15, 'Sự cố', 'Đổ đèo nóng phanh – dội nước'], [30, 'Quảng cáo', 'Pano Đất Vàng "Resort Bãi Gió – Biển riêng cho người sành"'], [45, 'Sự cố', 'Hết xăng giữa đường cát – Vy chạy gọi giúp'], [58, 'Trạm', 'Cây xăng ven biển – đổi chè lấy xăng, tin Bà Sáu'], [75, 'Sự cố', 'Gió biển thổi ngang'], [82, 'Trò chuyện', 'Mai · A Páo · Vy'], [96, 'Đích', 'Cắt cảnh đến biển']] },
  { n: 'Đường 4 · Bãi Gió → Phố', d: 'Quốc lộ dài, chạy đêm, đồng hồ 3 ngày', km: 5.0, band: ['sea', 'field', 'night', 'city'],
    ev: [[20, 'Sự cố', 'Mưa giông đêm – trú dưới trạm cân'], [38, 'Sự cố', 'Xe ga Minh tuột dây curoa – Hùng sửa'], [52, 'Trạm', 'Quán cơm bụi 24 giờ – mâm cơm góp, gạo ông Năm, đếm 3/4 bằng chứng'], [66, 'Trò chuyện', 'Long gọi bố · Hải · Minh · Khải'], [78, 'Sự cố', 'Long rồ ga lạc đường, quay lại'], [96, 'Đích', 'Cắt cảnh về lại phố']] }
];
/* Bản đồ trong nhà (vào từ điểm I hoặc cảnh trùm) */
const INTERIORS = [
  ['Lều công ty (Làng)', '20×14 m, 1 tầng; bàn giấy tờ, két nhỏ, giường tạm', 'Cai Lực pha 2'],
  ['Kho chè (Núi)', '30×22 m; giá bao chè đổ được, sàn gỗ, cổng sau ra đường xe tải', 'Hắc Sa'],
  ['Trụ sở xã Bãi Gió', '16×12 m; phòng trực, phòng thăm gặp', 'Đức, gặp Tùng'],
  ['Phòng máy chủ resort', '12×10 m; tủ máy, bàn Minh', 'Lấy ảnh gốc'],
  ['Văn phòng Khang (Phố)', '24×16 m, 2 tầng; hành lang camera, phòng hồ sơ', 'Đột nhập lén'],
  ['Toà nhà đang xây (Phố)', '5 tầng giàn giáo + sân thượng 40×30 m', 'Bò Tót (T3) → rượt Khang → Cả Hổ (sân thượng)']
];
if (typeof module !== 'undefined') module.exports = { MAPS, ROADS, INTERIORS };
