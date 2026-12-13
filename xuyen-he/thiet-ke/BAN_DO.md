# Bá Vương Xuyên Hè — Bản đồ từng vùng

> GĐ1 · tài liệu 2. Đi kèm `GDD.md` và `../KICH_BAN.md`.
> Sơ đồ vẽ màu xem ở trang artifact (file `ban-do/index.html`, dữ liệu `ban-do/map-data.js`). Bảng dưới đây sinh từ cùng dữ liệu đó, nên sửa toạ độ thì sửa trong `map-data.js` rồi chạy lại.

## 1. Quy ước chung

| Mục | Quy ước |
|---|---|
| Kích thước vùng | 200 × 150 m. Đi bộ chéo bản đồ ~2–3 phút (đi bộ 1,4 m/s, chạy 4 m/s) |
| Hệ toạ độ | x: tây → đông (0–200), z: bắc → nam (0–150). 1 ô voxel = 0,5 m |
| Cấu trúc | Một bản đồ liền ngoài trời mỗi vùng. Vào nhà / kho / văn phòng = màn chuyển ngắn (≤1 s, che bằng màn đen + tiếng cửa) sang bản đồ trong nhà |
| Trận lớn | Đánh ngay trên bản đồ vùng. Khi trận bắt đầu, dựng "vòng khoá" bán kính 25–40 m (hàng rào lính phe kia, xe chắn, dây phơi…) — không đi ra được tới khi trận xong |
| Biên bản đồ | Biên tự nhiên: sông, khe núi, biển, tường nhà cao. Không có tường vô hình trơ trọi |
| Lối ra | Mỗi vùng 1 lối ra chính nối với quãng đường lái xe. Đi ra lúc chưa xong việc cốt truyện → hỏi "Còn việc chưa làm, vẫn đi?" (trừ khi cốt truyện khoá) |
| Mốc dẫn đường | Mỗi vùng có 1–2 vật cao nhìn từ xa: cổng Bách Khoa + cần cẩu (phố), cây gạo + đình (làng), thác + cầu treo (núi), cầu cảng + cần cẩu resort (biển) |
| Điểm chụp ảnh | 6 điểm/vùng + 1 ảnh ẩn, có khung gợi ý khi đứng đúng chỗ, giờ đẹp riêng (sáng / chiều / đêm). Chụp được từ đầu bằng điện thoại; từ Chặng 2 dùng máy ảnh của Mai, chụp lại được ảnh cũ |
| Thời gian | Bản đồ có 4 trạng thái ánh sáng: sáng · chiều · tối · đêm (theo cốt truyện, GDD §10) |
| Mở theo tiến độ | Khu chưa tới lượt bị chặn bằng thứ có lý do trong truyện (rào, chó canh, bảo vệ, cửa khoá, đường sạt) — không có tường vô hình. Bảng "Khu mở theo tiến độ" ở từng vùng |
| Đi xe trong vùng | Lái Wave được trên đường rộng ≥ 4 m (cột "Xe" = ✓). Rẽ vào hẻm, chợ, ruộng là tự xuống dắt xe. Đang có vòng khoá trận thì không lên xe được |
| Góc bí mật (K) | 3 mỗi vùng: 1 lối tắt, 1 đặc sản hiếm (đổi đồ giá cao ở vùng khác), 1 ảnh ẩn. Không có dấu trên bản đồ nhật ký tới khi tìm thấy; dân làng thỉnh thoảng nói bóng gió |
| Việc nhỏ (V) | 3 mỗi vùng, 1–2 phút, không bắt buộc. Thưởng đồ ăn / đặc sản / Quý mến / XP. Lấp chỗ trống giữa các điểm cốt truyện |

### Loại điểm (ký hiệu trên sơ đồ)

| Ký hiệu | Nghĩa |
|---|---|
| Q | Nhiệm vụ |
| F | Trận |
| B | Trùm |
| I | Vào trong |
| N | Nhân vật |
| S | Trạm / nghỉ |
| P | Chụp ảnh |
| C | Cắt cảnh |
| X | Lối ra |
| K | Góc bí mật |
| V | Việc nhỏ |
| A | Quảng cáo & công trình (Đất Vàng: bị dân xé, bôi sau khi hạ trùm vùng · Tập đoàn V: giữ nguyên). Mô hình: `VAT_DUNG.md`, thoại: `THOAI.md` |

### Vật môi trường dùng trong trận (theo vùng)

| Vùng | Đẩy vào | Phá / đè | Địa hình |
|---|---|---|---|
| Phố | xe máy dựng, thùng rác, quầy hàng | giàn giáo, biển quảng cáo, kệ hàng chợ | cầu thang, mái tôn, hẻm hẹp (đánh 1 hướng) |
| Làng | đống rơm, chuồng gà, xe bò | cột lều, giàn mướp | ruộng bùn (chậm), bờ ruộng hẹp, sông cạn |
| Núi | thúng ngô, sạp chợ phiên | bao chè chồng, cột nhà sàn | dốc (lăn đá), cầu treo (rung), bờ ruộng bậc thang |
| Biển | thuyền thúng, thùng đá cá | giàn giáo resort, lưới phơi | cát lún nhẹ, cầu cảng (rơi xuống nước = ra khỏi trận), triều lên thu hẹp sân |

## 2. Phố Bách Khoa (Mở đầu + Chặng 4)

Khu phố quanh cổng Bách Khoa. Đại lộ phía bắc, khu trọ cô Hạnh ở giữa với hẻm chính chạy bắc–nam, chợ đêm phía tây, văn phòng Khang và toà nhà Đất Vàng đang xây phía đông nam. Quốc lộ ra khỏi phố ở góc đông bắc.

### Khu vực

| Khu | x | z | Rộng × sâu (m) |
|---|---|---|---|
| Đại lộ | 0 | 0 | 200 × 12 |
| Cổng Bách Khoa | 80 | 12 | 40 × 18 |
| Sân bóng khu trọ | 130 | 18 | 48 × 36 |
| Khu trọ cô Hạnh | 58 | 40 | 62 × 58 |
| Chợ đêm | 12 | 38 | 40 × 46 |
| Văn phòng luật sư Khang | 148 | 66 | 30 × 18 |
| Toà nhà Đất Vàng đang xây | 136 | 94 | 56 × 48 |
| Khu dân cư (nhà Phong) | 8 | 104 | 50 × 40 |
| Dãy nhà phố | 66 | 108 | 54 × 36 |

### Đường chính

| Đường | Rộng (m) | Xe | Đi qua |
|---|---|---|---|
| Hẻm chính | 4 | ✓ | (90,12) → (90,100) → (90,145) |
| Hẻm ngang | 3 |  | (52,62) → (130,62) → (148,75) |
| Hẻm sau | 3 |  | (58,100) → (130,100) → (136,112) |
| Đường nhà Phong | 4 | ✓ | (33,104) → (33,90) → (90,90) |
| Hẻm vòng (Quân) | 2.5 |  | (52,84) → (60,100) → (60,145) |

### Khu mở theo tiến độ

| Khu | Chặn bằng | Mở sau |
|---|---|---|
| Lối ra quốc lộ | Khải chặn xe: "Đánh với tao đã" | Cảnh 1.3–1.4 (Khải nhập đoàn) |
| Chợ đêm | Sạp đóng, ban ngày vắng | Chặng 4, buổi tối (cảnh 5.3) |
| Văn phòng Khang | Cửa khoá + bảo vệ | Cảnh 5.4 |
| Toà nhà Đất Vàng | Rào tôn + lính gác | Cảnh 5.6 (sau đại chiến) |

### Điểm

| Loại | x | z | Điểm | Cảnh |
|---|---|---|---|---|
| Cắt cảnh | 33 | 122 | Nhà Phong – mở đầu, xe Wave | Cảnh 1.1 |
| Nhiệm vụ | 46 | 112 | Chú Bình hàng xóm – khuân xi măng đổi xăng (hướng dẫn) | Cảnh 1.1 |
| Cắt cảnh | 100 | 22 | Cổng Bách Khoa – gặp Khải | Cảnh 1.2 |
| Trận | 154 | 36 | Tỉ thí Khải (trận hướng dẫn) | Cảnh 1.3 |
| Nhân vật | 94 | 44 | Quán trà đá cô Hạnh · chú Toàn | Cảnh 1.4, 5.4b |
| Trận | 62 | 92 | Hẻm vòng – cứu Quân | Mở đầu |
| Trạm / nghỉ | 120 | 56 | Trạm y tế phường – chị Nga (hồi máu cả đoàn, 1 lần/ngày) | "Thuốc cho bà Chín" |
| Cắt cảnh | 90 | 15 | Máy xúc đầu hẻm | CS Về lại phố |
| Nhân vật | 76 | 70 | Sân khu trọ – Trang, căn cứ đoàn | Cảnh 5.1 |
| Trận | 30 | 60 | Chợ đêm – Tuấn (thuyết phục bằng bản quy hoạch / trận) | Cảnh 5.3 |
| Vào trong | 162 | 75 | Văn phòng Khang – đột nhập | Cảnh 5.4 |
| Trận | 90 | 34 | Đại chiến khu trọ – điểm giữ 1: đầu hẻm bắc | Cảnh 5.5 |
| Trận | 56 | 62 | Đại chiến – điểm giữ 2: ngã ba chợ | Cảnh 5.5 |
| Trận | 96 | 100 | Đại chiến – điểm giữ 3: cổng sau | Cảnh 5.5 |
| Trùm | 164 | 118 | Toà nhà – Bò Tót, Khang, Cả Hổ (5 tầng) | Cảnh 5.6 |
| Cắt cảnh | 110 | 18 | Ảnh cổng trường – đoạn kết | Đoạn kết |
| Chụp ảnh | 104 | 28 | Cổng trường buổi sáng |  |
| Chụp ảnh | 24 | 46 | Chợ đêm lên đèn |  |
| Chụp ảnh | 82 | 54 | Mái trọ và dây phơi |  |
| Chụp ảnh | 170 | 30 | Sân bóng chiều |  |
| Chụp ảnh | 140 | 96 | Cần cẩu trên nền trời |  |
| Chụp ảnh | 44 | 120 | Ngõ nhà Phong |  |
| Lối ra | 198 | 6 | Quốc lộ → Đường 1 / về từ Đường 4 |  |
| Góc bí mật | 126 | 70 | Bí mật · lối tắt mái tôn khu trọ → sau văn phòng Khang | Dùng được ở 5.4 |
| Góc bí mật | 86 | 14 | Bí mật · ảnh ẩn: nóc cổng trường lúc bình minh (leo cây bàng) |  |
| Góc bí mật | 92 | 128 | Bí mật · xôi xéo bà Tám (chỉ đêm) – đặc sản hiếm, đổi giá cao ở biển |  |
| Việc nhỏ | 24 | 76 | Việc nhỏ · dọn hàng chợ đêm → đồ ăn, Quý mến Trang |  |
| Việc nhỏ | 112 | 8 | Việc nhỏ · bơm xe cho chú xe ôm → phụ tùng |  |
| Việc nhỏ | 146 | 24 | Việc nhỏ · đá bóng với tụi nhỏ → XP, Quý mến Khải |  |
| Quảng cáo | 84 | 26 | Quảng cáo · quầy tuyển thời vụ Đất Vàng có ô dù (cổng trường) | Cảnh 1.2 |
| Quảng cáo | 114 | 30 | Quảng cáo · bảng Quỹ học bổng V (cổng trường) | Cảnh 1.2 |
| Quảng cáo | 100 | 50 | Quảng cáo · thông báo giải toả + tờ rơi tuyển thời vụ trên cột điện trước quán trà đá | Cảnh 1.4 |
| Quảng cáo | 70 | 64 | Quảng cáo · băng rôn Đất Vàng cổng khu trọ | Cảnh 1.4, 5.1 |
| Quảng cáo | 148 | 104 | Quảng cáo · pano Tập đoàn V cạnh toà nhà Đất Vàng đang xây |  |
| Quảng cáo | 158 | 110 | Quảng cáo · biển "ĐẤT VÀNG TOWER" cổng toà nhà (phủ bạt xanh sau 5.7) |  |

## 3. Làng Bến Đò (Chặng 1)

Làng đồng bằng. Đường đất vào từ phía tây, lõi làng (đình, quán Bà Sáu, chợ) ở phía bắc, đồng lúa rộng ở giữa và nam, sông chảy dọc phía đông với bãi bồi và lều công ty Đất Vàng. Cột mốc "BẾN ĐÒ" ở bến sông.

### Khu vực

| Khu | x | z | Rộng × sâu (m) |
|---|---|---|---|
| Sông | 168 | 0 | 32 × 150 |
| Bãi bồi | 132 | 58 | 36 × 86 |
| Lõi làng | 26 | 8 | 100 × 46 |
| Đình làng | 56 | 16 | 24 × 16 |
| Chợ quê | 30 | 36 | 22 × 14 |
| Đồng lúa | 30 | 62 | 98 × 82 |
| Ruộng bùn (Hùng cày) | 84 | 78 | 30 × 26 |
| Chuồng trâu tạm (Đất Vàng) | 124 | 30 | 20 × 18 |
| Bờ sông cắm trại | 136 | 18 | 30 × 26 |

### Đường chính

| Đường | Rộng (m) | Xe | Đi qua |
|---|---|---|---|
| Đường đất vào làng | 5 | ✓ | (0,30) → (26,30) → (126,30) → (160,48) |
| Bờ ruộng | 3 |  | (78,54) → (78,144) |
| Đường ra bãi bồi | 3 |  | (126,30) → (140,70) → (150,100) |
| Bờ sông (đêm Tùng chạy) | 2 |  | (166,140) → (166,48) |

### Khu mở theo tiến độ

| Khu | Chặn bằng | Mở sau |
|---|---|---|
| Bãi bồi | Dây rào + biển "Công trường", lính gác | Cảnh 2.4 (sau khi Hùng, Đại nhập đoàn) |
| Chuồng trâu | Chó canh + đèn pha | Nhận việc của Hùng (2.3) |
| Lều công ty | Lính gác vòng trong | Cảnh 2.6 |
| Lối ra làng | Wave hỏng, Ông Bảy chưa sửa xong | Cảnh 2.5 + xong 2.6 |

### Điểm

| Loại | x | z | Điểm | Cảnh |
|---|---|---|---|---|
| Cắt cảnh | 164 | 50 | Cột mốc "BẾN ĐÒ" (bến đò) | CS Đến làng |
| Nhân vật | 18 | 30 | Gốc gạo – Khoa Kính | Cảnh 2.1 |
| Trạm / nghỉ | 84 | 26 | Quán nước chè Bà Sáu | Cảnh 2.2 |
| Trận | 86 | 34 | Giữ quán qua đêm (3 đợt) | Cảnh 2.2 |
| Nhân vật | 112 | 14 | Trụ sở xã – anh Lành | "Ai đốt rơm?" |
| Nhiệm vụ | 50 | 70 | 4 đống rơm cháy | "Ai đốt rơm?" |
| Trạm / nghỉ | 126 | 14 | Trạm y tế xã – cô Mận (hồi máu cả đoàn, 1 lần/ngày) | "Cụ Đồ say nắng" |
| Nhiệm vụ | 76 | 104 | Bờ ruộng – Cụ Đồ say nắng, cõng về trạm | "Cụ Đồ say nắng" |
| Nhân vật | 34 | 20 | Nhà Ông Bảy – thợ xe | Cảnh 2.5 |
| Nhân vật | 98 | 90 | Hùng cày ruộng | Cảnh 2.3 |
| Trận | 134 | 38 | Chuồng trâu – đột nhập lén | Cảnh 2.3 |
| Nhiệm vụ | 54 | 118 | Đồng vịt – Đại (lùa vịt) | Cảnh 2.3 |
| Trận | 146 | 120 | Bãi bồi – trận với Tèo (5 vs 25) | Cảnh 2.4 |
| Trùm | 150 | 96 | Lều công ty – Cai Lực 2 pha | Cảnh 2.6 |
| Trạm / nghỉ | 150 | 30 | Lửa trại bờ sông | Cảnh 2.7 |
| Chụp ảnh | 66 | 22 | Đình làng |  |
| Chụp ảnh | 110 | 130 | Đồng lúa chín |  |
| Chụp ảnh | 172 | 60 | Đò ngang |  |
| Chụp ảnh | 40 | 42 | Chợ quê sáng sớm |  |
| Chụp ảnh | 62 | 112 | Đàn vịt |  |
| Chụp ảnh | 140 | 24 | Hoàng hôn bờ sông |  |
| Lối ra | 2 | 30 | Đường đất ← Đường 1 / → Đường 2 |  |
| Góc bí mật | 126 | 58 | Bí mật · lối tắt cống dưới đường đất → bãi bồi |  |
| Góc bí mật | 70 | 9 | Bí mật · mật ong hoa nhãn (vườn sau đình) – đặc sản hiếm |  |
| Góc bí mật | 40 | 140 | Bí mật · ảnh ẩn: đàn cò trắng lúc bình minh (bò nấp sau bờ ruộng) |  |
| Việc nhỏ | 64 | 98 | Việc nhỏ · thả diều với Đại → ảnh, Quý mến Đại |  |
| Việc nhỏ | 104 | 60 | Việc nhỏ · bắt cá mương → đồ ăn |  |
| Việc nhỏ | 40 | 96 | Việc nhỏ · phơi rơm giúp bà con → gạo nếp (đặc sản) |  |
| Quảng cáo | 10 | 36 | Quảng cáo · dây cờ đuôi nheo Đất Vàng đường vào làng | CS Đến làng |
| Quảng cáo | 72 | 30 | Quảng cáo · băng rôn Đất Vàng đầu đình | Cảnh 2.2 |
| Quảng cáo | 48 | 48 | Quảng cáo · quầy tuyển thời vụ ở chợ làng | Cảnh 2.1 |
| Quảng cáo | 132 | 108 | Quảng cáo · biển tôn "Đất dự án – cấm xâm phạm" dọc bãi bồi | Cảnh 2.4 |
| Quảng cáo | 128 | 128 | Quảng cáo · giấy giải toả trên tường nhà anh Lợi | Cảnh 2.4 |

## 4. Bản Mây (Chặng 2)

Bản trên núi, địa hình cao thấp. Đường đèo vào từ góc tây nam (cũng là đường đua), ruộng bậc thang ở nam, bản và chợ phiên ở giữa–bắc, thác ở tây bắc. Một khe sâu chạy dọc phía đông, cầu treo nối sang đồi chè và kho chè Đất Vàng.

### Khu vực

| Khu | x | z | Rộng × sâu (m) | Độ cao (m) |
|---|---|---|---|---|
| Đèo (đường đua) | 0 | 96 | 46 × 54 | 0 → +8 (dốc) |
| Thác – chỗ Bảo luyện võ | 18 | 0 | 40 × 32 | +18 (đáy thác +8) |
| Ruộng bậc thang | 50 | 78 | 92 × 68 | +2 → +11, 6 bậc × 1,5 m |
| Bản Mây | 66 | 14 | 82 × 52 | +10 |
| Chợ phiên | 92 | 36 | 28 × 20 | +10 |
| Bãi đầu cầu tây | 128 | 56 | 18 × 22 | +10 |
| Bãi đầu cầu đông | 162 | 56 | 16 × 22 | +10 |
| Khe sâu | 148 | 0 | 14 × 150 | −6 (đáy suối; rơi = ra khỏi trận) |
| Đồi chè | 162 | 20 | 38 × 110 | +10 → +16 |
| Kho chè Đất Vàng | 174 | 88 | 22 × 22 | +12 |

### Đường chính

| Đường | Rộng (m) | Xe | Đi qua |
|---|---|---|---|
| Đường đèo | 5 | ✓ | (0,146) → (30,130) → (12,112) → (40,100) → (70,70) → (92,46) |
| Cầu treo | 2 |  | (146,66) → (164,66) |
| Lối mòn tắt (A Páo) | 3 |  | (120,30) → (136,16) → (146,10) |
| Đường xe tải (cổng sau kho) | 4 | ✓ | (186,110) → (186,150) |

### Khu mở theo tiến độ

| Khu | Chặn bằng | Mở sau |
|---|---|---|
| Thác | Lối mòn sạt | Bảo dẫn đường (3.3) |
| Nhà Lý Bạ | Người nhà canh cửa | Cảnh 3.5 (A Páo dẫn lối tắt) |
| Đồi chè + kho chè | Người Lý Bạ canh cầu treo | Cảnh 3.6 |
| Lối ra | Đường đèo sạt sau mưa | Rượt xe tải 3.7 – ra luôn bằng đường xe tải |

### Điểm

| Loại | x | z | Điểm | Cảnh |
|---|---|---|---|---|
| Trận | 20 | 124 | Đua đèo + tay đôi Sấm | Cảnh 3.1 |
| Cắt cảnh | 62 | 76 | Ruộng bậc thang tan sương | CS Đến núi |
| Nhân vật | 86 | 98 | Mai chụp ảnh trên bờ ruộng | Cảnh 3.2 |
| Nhân vật | 32 | 14 | Thác – Bảo và sư phụ (dạy Thác Đổ) | Cảnh 3.3 |
| Nhiệm vụ | 72 | 50 | Lớp chữ – Vy, tìm trẻ lạc | Cảnh 3.3 |
| Trận | 106 | 46 | Chợ phiên – lật mặt Lý Bạ (8 vs 35) | Cảnh 3.4 |
| Nhân vật | 74 | 22 | Trụ sở xã – chị Ban | Cảnh 3.4 |
| Trạm / nghỉ | 48 | 24 | Trạm y tế Bản Mây – anh Seo (hồi máu cả đoàn, 1 lần/ngày) | "Hộp vắc-xin lên Bản Cao" |
| Trận | 24 | 42 | Khúc cua lưng đồi – tay chân Hắc Sa chặn đường (5 tên) | "Hộp vắc-xin lên Bản Cao" |
| Nhiệm vụ | 12 | 56 | Bản Cao – tiêm cho 9 đứa trẻ (thùng đá 40 phút) | "Hộp vắc-xin lên Bản Cao" |
| Nhân vật | 128 | 24 | Nhà Bà Mế – A Páo | Cảnh 3.5 |
| Nhiệm vụ | 146 | 10 | Nhà Lý Bạ (sổ đỏ đã chuyển sang kho chè) | Cảnh 3.5 |
| Trận | 137 | 66 | Bãi đầu cầu tây – giữ cầu qua đêm (4 đợt, địch dồn qua cầu) | Cảnh 3.6 |
| Trùm | 185 | 99 | Kho chè – Hắc Sa 2 pha | Cảnh 3.7 |
| Trận | 186 | 140 | Rượt xe tải đổ đèo (ra khỏi bản đồ) | Cảnh 3.7 |
| Trạm / nghỉ | 176 | 40 | Đêm trên đồi chè (Mai) | Cảnh 3.8 |
| Chụp ảnh | 96 | 120 | Ruộng bậc thang |  |
| Chụp ảnh | 28 | 6 | Thác nước |  |
| Chụp ảnh | 104 | 40 | Chợ phiên đông người |  |
| Chụp ảnh | 155 | 72 | Cầu treo trong sương |  |
| Chụp ảnh | 182 | 30 | Đồi chè buổi sáng |  |
| Chụp ảnh | 8 | 104 | Khúc cua đèo |  |
| Lối ra | 2 | 146 | Đường đèo ← Đường 2 / → Đường 3 |  |
| Góc bí mật | 58 | 28 | Bí mật · hang sau thác thông xuống bản (lối tắt) |  |
| Góc bí mật | 194 | 24 | Bí mật · cây chè shan tuyết cổ thụ – đặc sản hiếm |  |
| Góc bí mật | 30 | 106 | Bí mật · ảnh ẩn: biển mây từ mỏm đá đèo lúc 5 giờ sáng |  |
| Việc nhỏ | 60 | 90 | Việc nhỏ · gùi ngô lên bản → ngô (đặc sản) |  |
| Việc nhỏ | 176 | 66 | Việc nhỏ · hái chè cùng chị em → chè, Quý mến Mai |  |
| Việc nhỏ | 126 | 112 | Việc nhỏ · tìm dê lạc → Quý mến A Páo |  |
| Quảng cáo | 100 | 30 | Quảng cáo · băng rôn "Vùng chè sạch Bản Mây" + bàn giấy Lý Bạ ở chợ phiên | Cảnh 3.4 |
| Quảng cáo | 88 | 46 | Quảng cáo · dây cờ đuôi nheo Đất Vàng cổng chợ phiên | Cảnh 3.4 |
| Quảng cáo | 170 | 52 | Quảng cáo · biển tôn "Đất dự án" dọc hàng chè | Cảnh 3.7 |
| Quảng cáo | 178 | 78 | Quảng cáo · biển tôn quanh kho chè | Cảnh 3.7 |
| Quảng cáo | 66 | 44 | Tập đoàn V · điểm trường Bản Mây (Quỹ học bổng V tài trợ, pin mặt trời) – lớp chữ của Vy | Cảnh 3.3 |
| Quảng cáo | 56 | 18 | Tập đoàn V · trạm y tế bản, pin mặt trời V lắp – hồi máu miễn phí mỗi ngày | Cảnh 3.4 |
| Quảng cáo | 142 | 62 | Tập đoàn V · bia "Cầu treo – Tập đoàn V tài trợ" (V thay cáp 2 năm trước) | Cảnh 3.6 |
| Quảng cáo | 6 | 138 | Tập đoàn V · bia đầu đường bê tông lên bản | Đường 2 |

## 5. Bãi Gió (Chặng 3)

Làng chài ven biển. Đường vào từ phía bắc, làng chài và trụ sở xã ở tây bắc, bến cá–chợ hải sản–vựa cá ở tây nam, cầu cảng đâm ra biển. Đê kè chạy ngang giữa làng và bãi cát. Resort Đất Vàng đang xây chiếm phía đông, bãi biển du lịch trước resort.

### Khu vực

| Khu | x | z | Rộng × sâu (m) |
|---|---|---|---|
| Biển | 0 | 118 | 200 × 32 |
| Bãi cát | 0 | 96 | 200 × 22 |
| Cầu cảng | 38 | 100 | 8 × 46 |
| Làng chài | 4 | 14 | 92 × 50 |
| Bến cá – chợ hải sản | 8 | 66 | 72 × 22 |
| Vựa cá Sáu Lò | 82 | 70 | 20 × 16 |
| Resort Đất Vàng đang xây | 118 | 14 | 78 × 74 |
| Hồ bơi chưa có nước | 150 | 56 | 22 × 16 |

### Đường chính

| Đường | Rộng (m) | Xe | Đi qua |
|---|---|---|---|
| Đường vào làng | 5 | ✓ | (100,0) → (100,40) → (60,40) |
| Đê kè | 4 | ✓ | (0,92) → (200,92) |
| Đường ra bến | 3 |  | (60,40) → (40,66) → (42,100) |

### Khu mở theo tiến độ

| Khu | Chặn bằng | Mở sau |
|---|---|---|
| Resort – sảnh | Bảo vệ cổng | Cảnh 4.2 (Minh cho vào) |
| Resort – khu sau + phòng máy | Rào + bảo vệ đêm | Cảnh 4.6 |
| Vựa cá | Cửa cuốn đóng | Cảnh 4.5 |
| Lối ra | Chưa đón được Tùng | Cảnh 4.7–4.8 (bắt đầu đồng hồ 3 ngày) |

### Điểm

| Loại | x | z | Điểm | Cảnh |
|---|---|---|---|---|
| Cắt cảnh | 100 | 104 | Biển hiện ra – A Páo chạy xuống nước | Cảnh 4.1 |
| Nhân vật | 124 | 22 | Lễ tân resort – Minh | Cảnh 4.2 |
| Trận | 108 | 108 | Tay đôi Na trên bãi cát | Cảnh 4.3 |
| Nhiệm vụ | 22 | 76 | Thuyền ông Năm – sửa thuyền, ra khơi | Cảnh 4.3 |
| Nhân vật | 20 | 56 | Nhà ông Năm – Hải | Cảnh 4.3 |
| Trận | 42 | 126 | Cầu cảng lúc triều lên (~80) | Cảnh 4.4 |
| Cắt cảnh | 60 | 92 | Long trên đê | Cảnh 4.4 |
| Nhân vật | 112 | 90 | Quán bánh căn Cô Út | Cảnh 4.5 |
| Trận | 92 | 78 | Vựa cá – Sáu Lò lộ mặt (11 vs 30) | Cảnh 4.5 |
| Vào trong | 50 | 24 | Trụ sở xã – Trung uý Đức, gặp Tùng · màn 5.5b đội Thạch giữ Tùng | Cảnh 4.5b, 4.7, 5.5b |
| Trạm / nghỉ | 34 | 32 | Trạm y tế xã Bãi Gió – chị Thơm (hồi máu cả đoàn, 1 lần/ngày) | "Dòng rút trước resort" |
| Nhiệm vụ | 160 | 126 | Bãi tắm trước resort – dòng rút, Hải cứu thằng Bin | "Dòng rút trước resort" |
| Trùm | 160 | 40 | Resort – Bà Tư Cảng 3 pha | Cảnh 4.6 |
| Vào trong | 136 | 30 | Phòng máy chủ (ảnh gốc) | Cảnh 4.6 |
| Trạm / nghỉ | 150 | 106 | Đêm bãi biển (Long) | Cảnh 4.8 |
| Chụp ảnh | 44 | 146 | Đầu cầu cảng |  |
| Chụp ảnh | 30 | 80 | Thuyền thúng ở bến |  |
| Chụp ảnh | 180 | 110 | Bình minh trên biển |  |
| Chụp ảnh | 140 | 60 | Giàn giáo resort |  |
| Chụp ảnh | 70 | 92 | Đê kè chiều |  |
| Chụp ảnh | 20 | 70 | Chợ hải sản |  |
| Lối ra | 100 | 2 | Đường vào ← Đường 3 / → Đường 4 |  |
| Góc bí mật | 176 | 92 | Bí mật · cống thoát nước bãi cát → sân sau resort (lối tắt 4.6) |  |
| Góc bí mật | 12 | 30 | Bí mật · chum nước mắm nhĩ của ông Năm – đặc sản hiếm |  |
| Góc bí mật | 194 | 104 | Bí mật · ảnh ẩn: rùa biển lên đẻ trứng (đêm) |  |
| Việc nhỏ | 70 | 110 | Việc nhỏ · kéo lưới rùng sáng sớm → cá khô (đặc sản) |  |
| Việc nhỏ | 56 | 74 | Việc nhỏ · vá lưới → Quý mến Hải |  |
| Việc nhỏ | 130 | 112 | Việc nhỏ · nhặt rác bãi biển với Na → Quý mến Na |  |
| Quảng cáo | 26 | 96 | Quảng cáo · băng rôn "Di dời bến cá – Kiến tạo biển xanh" ở cổng bến cá | Phần 3 thoại |
| Quảng cáo | 130 | 126 | Quảng cáo · biển tôn "Đất dự án" trên bãi cát trước resort | Phần 3 thoại |
| Quảng cáo | 50 | 114 | Quảng cáo · dây cờ đuôi nheo Đất Vàng dọc cầu cảng | Phần 3 thoại |
| Quảng cáo | 32 | 64 | Quảng cáo · quầy tuyển "thời vụ resort" đầu chợ hải sản | Phần 3 thoại |
| Quảng cáo | 82 | 96 | Tập đoàn V · bia "Kè đê Bãi Gió – Tập đoàn V tài trợ" (đêm 4.8 Long ngồi nhìn) | Phần 3 thoại |

## 6. Bốn quãng đường lái xe

Mỗi quãng là một dải đường dài lái 3–5 phút (cảnh vật đổi dần theo "dải cảnh"), sự kiện đặt theo % quãng. Không có đánh nhau trên đường. Trạm dừng là nơi duy nhất xuống xe đi bộ.

### Đường 1 · Phố → Làng Bến Đò

Quốc lộ ra ngoại thành, đồng lúa hai bên · ~3.2 km trong game · dải cảnh: city → field → field → river

| % | Loại | Sự kiện |
|---|---|---|
| 12 | Quảng cáo | Pano Đất Vàng "Khu sinh thái Bến Đò – sắp khởi công" |
| 18 | Sự cố | Nắng gắt, xe nóng máy – nghỉ dưới gốc cây |
| 42 | Sự cố | Wave thủng săm giữa cánh đồng – dắt bộ |
| 52 | Quảng cáo | Biển công trình cầu Bãi Sậy – Tập đoàn V |
| 55 | Trạm | Quán nước bà cụ đầu cầu – sửa quạt, hỏi đường |
| 68 | Quảng cáo | Pano Tập đoàn V – Phong & Khải nói chuyện |
| 70 | Trò chuyện | Phong – Khải: bãi sông, bảng đếm |
| 85 | Quảng cáo | Dây cờ Đất Vàng đường vào làng |
| 96 | Đích | Cắt cảnh đến làng |

### Đường 2 · Làng → Bản Mây

Đường lên núi, đèo dốc, sương mù · ~4.5 km trong game · dải cảnh: field → hill → hill → mist

| % | Loại | Sự kiện |
|---|---|---|
| 10 | Trò chuyện | Tin nhắn Quân (nếu đã lưu số) |
| 22 | Sự cố | Xe ba gác của Hùng không leo nổi dốc – cả đoàn đẩy |
| 30 | Sự cố | Xe tải vàng Đất Vàng vượt mặt |
| 40 | Sự cố | Mưa rừng – trú dưới mái lán |
| 55 | Trạm | Tiệm sửa xe chân đèo – má phanh, gói phụ tùng Ông Bảy |
| 65 | Quảng cáo | Pano Đất Vàng "Homestay sinh thái Bản Mây" |
| 72 | Sự cố | Đường lở – dắt từng xe qua |
| 80 | Trò chuyện | Khoa (sợ độ cao) · Đại · Hùng |
| 88 | Quảng cáo | Đường bê tông lên bản – bia Tập đoàn V tài trợ |
| 96 | Đích | Cắt cảnh đến núi |

### Đường 3 · Bản Mây → Bãi Gió

Đổ đèo xuống đồng bằng ven biển · ~4 km trong game · dải cảnh: hill → field → sand → sea

| % | Loại | Sự kiện |
|---|---|---|
| 15 | Sự cố | Đổ đèo nóng phanh – dội nước |
| 30 | Quảng cáo | Pano Đất Vàng "Resort Bãi Gió – Biển riêng cho người sành" |
| 45 | Sự cố | Hết xăng giữa đường cát – Vy chạy gọi giúp |
| 58 | Trạm | Cây xăng ven biển – đổi chè lấy xăng, tin Bà Sáu |
| 75 | Sự cố | Gió biển thổi ngang |
| 82 | Trò chuyện | Mai · A Páo · Vy |
| 96 | Đích | Cắt cảnh đến biển |

### Đường 4 · Bãi Gió → Phố

Quốc lộ dài, chạy đêm, đồng hồ 3 ngày · ~5 km trong game · dải cảnh: sea → field → night → city

| % | Loại | Sự kiện |
|---|---|---|
| 20 | Sự cố | Mưa giông đêm – trú dưới trạm cân |
| 38 | Sự cố | Xe ga Minh tuột dây curoa – Hùng sửa |
| 52 | Trạm | Quán cơm bụi 24 giờ – mâm cơm góp, gạo ông Năm, đếm 3/4 bằng chứng |
| 66 | Trò chuyện | Long gọi bố · Hải · Minh · Khải |
| 78 | Sự cố | Long rồ ga lạc đường, quay lại |
| 96 | Đích | Cắt cảnh về lại phố |

## 7. Bản đồ trong nhà

| Nơi | Kích thước | Dùng cho |
|---|---|---|
| Lều công ty (Làng) | 20×14 m, 1 tầng; bàn giấy tờ, két nhỏ, giường tạm | Cai Lực pha 2 |
| Kho chè (Núi) | 30×22 m; giá bao chè đổ được, sàn gỗ, cổng sau ra đường xe tải | Hắc Sa |
| Trụ sở xã Bãi Gió | 16×12 m; phòng trực, phòng thăm gặp | Đức, gặp Tùng |
| Phòng máy chủ resort | 12×10 m; tủ máy, bàn Minh | Lấy ảnh gốc |
| Văn phòng Khang (Phố) | 24×16 m, 2 tầng; hành lang camera, phòng hồ sơ | Đột nhập lén |
| Toà nhà đang xây (Phố) | 5 tầng giàn giáo + sân thượng 40×30 m | Bò Tót (T3) → rượt Khang → Cả Hổ (sân thượng) |

Toà nhà đang xây (phố) chia tầng: T1 sảnh vật liệu (lính thường) → T2 giàn giáo hẹp (đánh 1 hướng) → T3 sàn trống (Bò Tót) → T4 cầu thang bộ (rượt Khang, không đánh) → sân thượng (Cả Hổ 3 pha, gió mạnh, mép không lan can có rào tạm).

## 8. Ghi chú cho GĐ2–3

- Dữ liệu `map-data.js` dùng thẳng làm nguồn đặt điểm khi dựng bản đồ voxel (x, z → ô voxel ×2).
- Vòng khoá trận: tâm = điểm F/B, bán kính mặc định 30 m; đại chiến khu trọ dùng 3 tâm (3 điểm giữ) nối nhau.
- Núi dựng theo cột "Độ cao": bậc ruộng 1,5 m mỗi bậc; khe sâu là biên tự nhiên, rơi xuống = ra khỏi trận (về lại mép, mất 10% máu).
- Trận giữ cầu treo đánh trên bãi đầu cầu tây (18 × 22 m), cầu chỉ là chỗ địch dồn qua, đủ chỗ cho 8 người.
- Bản đồ phố dùng chung cho mở đầu và chặng 4, khác nhau ở trạng thái: chặng 4 có máy xúc, rào tôn, lính Đất Vàng đứng gác.
