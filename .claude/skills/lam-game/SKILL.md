---
name: lam-game
description: Làm game mới trong loạt Bá Vương (Phong + bạn bè, Three.js, nội dung = dữ liệu) – tạo dự án từ khung, viết kịch bản / GDD / thoại, thêm trận, cắt cảnh, bản đồ đi bộ, quãng đường, chiêu võ, thử bằng bot, cập nhật artifact. Dùng khi người dùng muốn bắt đầu hoặc làm tiếp một game mới (vd. "Phong xuyên không về thời xưa", "Phong đi quốc tế với tập đoàn V").
---

# Làm game loạt Bá Vương

Trả lời **tiếng Việt**. Tiết kiệm token: không dùng subagent, ít chụp ảnh, đọc file theo đoạn (grep trước, `Read` có offset/limit).

## 0. Luật làm việc (người dùng yêu cầu)
- **Luôn hỏi trắc nghiệm (AskUserQuestion) trước việc thiết kế**: ý tưởng, cơ chế, bố cục, giao diện, đổi luật. Sửa lỗi / rà soát thì làm luôn.
- Hết mỗi đợt việc: thử → commit + push nhánh làm việc → cập nhật artifact liên quan (nói "cập nhật", không nói "đăng") → báo cáo ngắn.
- **Thử gọn**: `npm run check -- --no-bot` (vài giây) + chụp / script riêng đúng chỗ vừa sửa. Bot chạy cả quãng đường (4–8 phút/quãng) hoặc trọn game (~50 phút) chỉ khi cần, chạy nền và báo kết quả sau – người dùng không thích chờ lâu.
- Không tạo PR, không đụng `main`, không đụng file thiệp cưới ở gốc repo.
- Luật loạt game: không dựng lại nhân vật / thương hiệu game thật, không logo thật (được giữ tên xe Wave, Dream). Không nhạc thương mại. File tham khảo người dùng gửi (GLB…) không bao giờ vào repo / artifact. Luật riêng (Phong không cầm vũ khí, không tiền…) – hỏi người dùng game mới có giữ không.

## 1. Tạo dự án
```
node khung/tao.js <thư-mục> --ten "Bá Vương …" --ma <2–4 chữ> --phu "một câu tóm tắt"
```
Chép động cơ từ `xuyen-he/game` (bản gốc – sửa động cơ ở đó), giữ chuỗi mẫu chạy được, đổi tiền tố lưu, chép khuôn tài liệu, tự soát. Sau đó thêm một dòng vào bảng repo trong `CLAUDE.md`.

## 2. Quy trình theo giai đoạn (`KE_HOACH.md`)
GĐ0 kịch bản → GĐ1 thiết kế (GDD, thoại, nhân vật, vật dụng, bản đồ) → GĐ2 nền móng (thay nội dung mẫu, cơ chế riêng) → GĐ3… từng chặng → đánh bóng + phát hành. Mỗi GĐ: người dùng duyệt rồi mới sang.

## 3. Nội dung = dữ liệu (chi tiết: `<dự án>/game/BAN_GIAO.md`)
| Loại | File | Đăng ký | Mở |
|---|---|---|---|
| Trận | `src/tran/<k>.js` (sân, vật, đội, dân, cổng, đợt lính, thoại trước/sau) | `src/tran/index.js` | `?tran=<k>` |
| Cắt cảnh | `src/canh/<k>.js` (`bo`, `goc`, `kich` = thoại THOAI.md + lệnh `@`, `▸ Chọn` / `▸ Hỏi`, `tiep`, `sau`) | `src/canh/index.js` | `?canh=<k>` |
| Bản đồ đi bộ | `src/pho/<k>.js` (`dat` vùng đi – các ô phải chồng ≥ 0,8 m, `chan`/`chanHop`, `diem` theo thứ tự, `nguoi`, `noiNhanh`) | `src/pho/index.js` | `?pho=<k>` |
| Quãng đường | `src/duong/<k>.js` (tim đường, `doan` xe, `moc`: nói / vật / cầu / trạm…) | `src/duong/index.js` | `?duong=<k>` |
| Chiêu võ | `src/vo/chieu/<k>.js` (khung theo thời gian, 15 khớp) – người dùng làm ở `xuong.html` | `src/vo/index.js` | – |
| Nhân vật | `HEROES` (`src/data.js`) + hồ sơ `chars-data.js` (`look`, `fight`, `lines`) | – | – |
Cảnh dựng bằng "bộ cảnh" trong `src/canh/bo-canh.js`; vật ven đường lấy từ bộ vật dụng (`props.js`). Trạm dọc đường: `src/duong/tram.js`.

## 4. Lỗi hay gặp (đã từng dính – soát trước khi giao)
- Mặt nước phải cao hơn nền cỏ (nền −0,02): nước ≥ −0,01.
- Vùng đi hở khe / chỉ chạm góc = tường ẩn → `npm run check` báo.
- Điểm quay về phải có chỗ đứng thoáng (ngoài `chan`) → check báo.
- Dựng nhà / quán theo khung cục bộ: kiểm tra mặt tiền quay ra đường; vách đá, hàng rào dọc đường phải chừa chỗ.
- Bản đồ đi bộ: máy quay luôn đứng phía +z nhìn xuống → mọi biển / chữ phải quay mặt về +z (hoặc in cả hai mặt), kẻo người chơi chỉ thấy mặt sau trống.
- Chữ tiếng Việt: dùng font có dấu chồng (`"Noto Serif"`, sans-serif), không Georgia. Biển chữ dài: hàm tự co chữ.
- Hộp thoại phải ẩn sau mỗi câu (khoá phím dựa vào đó).
- Số người / xe trong đoàn đúng kịch bản từng quãng.

## 5. Artifact
Mỗi game: một bản thử + một bản phát hành (riêng tư tới khi người dùng tự chia sẻ) + tiến độ + tài liệu (thoại, nhân vật, bản đồ) nếu cần. Ghi slug vào `CLAUDE.md`. Republish cần `base_version` mới nhất (`get_artifact`), artifact công khai cần `shared_live:"public"` + `artifact_title`. Không tự đổi quyền chia sẻ.
- Rà cảnh bằng máy trước khi giao: hộp bao từng vật gốc trong scene → vật **lơ lửng** (đáy > 0,08 m), **chìm** (đáy < −0,06), **đè nhau** (giao > 25 %). Hay gặp: nhà đè lên nhà khác, đồ đặt dưới đất trong khi hiên / nền cao 0,3 m, đồ lọt vào trong rào, người ngồi không có ghế (đã có `ghe-ngoi.js` tự đặt).
