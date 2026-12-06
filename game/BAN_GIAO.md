# Trường Loạn – Ghi chú bàn giao (cập nhật sau bước 3)

## Bối cảnh
- Game đánh nhau học đường, cùng thể loại với Crows / High & Low. Tên, nhân vật và cốt truyện đều là sáng tác riêng, không dùng nội dung của 2 tác phẩm đó.
- Chạy trên web, 3D khối vuông hiển thị pixel kiểu PS1, dùng Three.js (bản 0.187, để sẵn trong `game/lib/`). Chơi được bằng bàn phím và cảm ứng.
- Code nằm trong thư mục `game/` của repo thiệp cưới `hiep-linh.29-11`, trên nhánh **`ccr-cd63f52c-v3hz8r`**. Không đụng vào thiệp hay nhánh `main`.
- Bản chơi thử (artifact riêng tư): https://claude.ai/artifact/HQjQmohNgYPNwUEG6oxF9E
  - slug `84e27616-87c0-4120-95cc-6c9880aeaead`
  - Đăng lại bằng `publish_files` (mặc định chỉ thay các file được liệt kê); gửi kèm `base_version` lấy bằng `get_artifact`.
- Người dùng dùng **gói Pro**, muốn **làm tiết kiệm**: một model làm hết, không dùng model phụ, chia từng bước, ít chụp màn hình. Người dùng muốn **được hỏi kỹ trước khi làm** những thay đổi lớn. Trả lời bằng tiếng Việt.

## File
- `game/index.html`: khung trang, HUD, các màn hình (tiêu đề, chọn đội, bản đồ phe, kết thúc trận), nút cảm ứng.
- `game/style.css`: giao diện. Màn hình cuộn được trên điện thoại; nút VÀO TRẬN ghim ở đáy.
- `game/game.js`: toàn bộ logic, khoảng 1.100 dòng. Có hook `window.__game` để bot kiểm thử.

## Đã làm
1. **Trường 3D (khu sân trường).**
   - 3 dãy nhà 3 tầng có hành lang và lan can, quay mặt vào sân: khối 10 bên trái, khối 11 phía trước, khối 12 bên phải. Mỗi dãy có 3 cửa lớp với vòng màu dưới đất: xanh = đã thu phục, vàng = gây sự được, cam = mở ở bước sau, đỏ = khóa.
   - Chi tiết sân: băng rôn, nhà xe, căng tin, cột bóng rổ, trống trường, cột cờ, cây, ghế đá.
   - Đứng ở cửa lớp bấm J để gây sự. Bấm M hoặc nút PHE để xem bản đồ phe phái.
2. **Trận đánh trong lớp (khu phòng học).**
   - Phòng học có bàn ghế, bục giảng, bảng đen ghi tên lớp, băng rôn và đồ trang trí.
   - Đánh hết đàn em thì đầu gấu ra cùng 2 vệ sĩ. Đầu gấu nổi điên khi còn dưới 50% máu.
   - Thắng thì cả lớp về phe: đầu gấu thành **tướng**, lớp đó cho thêm **4 lính**.
3. **Chiến đấu.**
   - Phong có: combo đấm 3 đòn (J), đá (K), đỡ (giữ L), né (Space), chiêu nộ "Cuồng Phong Cước" (U, đánh lan).
   - Đòn thường **chỉ trúng 1 người**.
   - Có khựng hình khi trúng đòn, rung màn hình, chữ "BỐP!", đếm combo, âm thanh tạo bằng WebAudio.
   - AI: mỗi lần tối đa 3 tên cùng xông vào một mục tiêu, số còn lại đi vòng quanh. Địch nháy vàng trước khi ra đòn.
4. **6 chỉ số:** Máu, Sức đánh, Phòng thủ, Tốc độ, Thể lực, Khí phách.
   - Sát thương = đòn × Sức đánh/10 × 18/(10 + Phòng thủ).
   - Thể lực là thanh vàng: chạy, né, đỡ đều tốn; đỡ khi cạn thì bị "VỠ THẾ".
   - Khí phách: nạp nộ nhanh hơn. Đàn em và lính ít khí phách thì dễ "SỢ!" bỏ chạy khi còn dưới 35% máu.
   - **Lên cấp tự động:** thắng được 60 kinh nghiệm (cộng thêm 20 cho mỗi khối trên khối 10), thua được 20. Mỗi nhân vật tăng chỉ số theo bảng `grow` riêng.
   - **Lính giống nhau hết** (bộ `SOLDIER`), mạnh thêm 4% mỗi cấp của Phong.
5. **Chọn đội:** thẻ nhân vật hiện cấp, kỹ năng và 6 chỉ số. Chọn tối đa 3 tướng. Khởi đầu có Tùng Béo và Khoa Kính.
6. **Lính và quân dự bị:**
   - Mang tối đa 16 lính (`MAX_BRING`). Trên sân cùng lúc 6 lính, hoặc 8 nếu có Cường "Bầy Đàn" đi cùng.
   - Bấm **Q** hoặc nút GỌI để gọi thêm tối đa 4 lính dự bị, mỗi 6 giây một lần.
   - Số địch tăng theo quy mô quân mình mang vào.
7. **Khối 10:**
   - 10A1 Minh "Máy Tính": đấm liên hoàn.
   - 10A4 Tuấn "Sút": đá hất ngã.
   - 10A7 Vy "Gió": né 50%.
8. **Khối 11:**
   - 11A2 Hùng "Sẹo": đấm nặng, hất ngã.
   - 11A5 Bảo "Võ Đường": đỡ đòn 60%. Đòn nặng (đá, đòn đấm thứ 3) thì "PHÁ THẾ".
   - 11A8 Cường "Bầy Đàn": rất đông, gọi tiếp viện 2 lần.
   - Mỗi lớp có mẹo đánh riêng (`tip`).
9. **Vũ khí** (ghế, gậy, xô; nhặt, đánh, ném, có độ bền): code đã viết xong nhưng **đang tắt theo yêu cầu** (`WEAPONS_ON = false`).
10. **Lưu tiến độ:** localStorage, khóa `truongloan_v1`, lưu `{won, team, sold, lv}`. Màn hình tiêu đề có nút "Tiếp tục" và "Chơi lại từ đầu".

## Các chỗ chính trong game.js
- `CLASSES`: dữ liệu 9 lớp (id, khối, tên, đầu gấu, màu, style, desc, tip).
- `READY_GRADE = 11`: khối cao nhất đã chơi được.
- `STYLE`: các kiểu đánh `fast`, `kick`, `dodge`, `bat`, `guard`, `swarm`, mỗi kiểu có chỉ số gốc, đòn, kỹ năng, kiểu đàn em.
- `HEROES`: dữ liệu Phong, Tùng, Khoa, và các đầu gấu (sinh từ `CLASSES`).
- `ATK`: bảng thông số đòn đánh.
- `Fighter`: lớp nhân vật (đánh, trúng đòn, tư thế, vũ khí).
- `controlPlayer`, `controlAI` (né, đỡ, sợ, đánh), `assignTargets`.
- `enterHub`, `stepHub`, `openSelect`, `startBattle`, `stepBattle`, `finishBattle`, `callReserves`, `spawnSoldier`.

## Việc còn lại: bước 4 (đã thống nhất)
- **Khối 12** (đang dùng tạm style cũ, cần cơ chế riêng):
  - 12A1 Khánh "Lớp Trưởng": điều binh khiển tướng.
  - 12A3 Sơn "Núi": đô vật, to khỏe, quật ngã.
  - 12A6 Đại "Lưu Ban": lão làng, lưu ban 2 năm.
- **Trùm trường Long "Hắc Long" trên sân thượng:** mở sau khi thu phục đủ 9 lớp. Cần cảnh sân thượng và màn kết thúc "Thống nhất Hắc Long".
- **Hội thoại cốt truyện:** đầu game, trước trận đầu gấu, sau khi thu phục.
- **Nhạc nền retro** tạo bằng code.
- Sau đó: đổi `READY_GRADE` thành 12, cân bằng độ khó, rồi hỏi người dùng có gộp vào `main` để đưa lên GitHub Pages (`.../game/`) không.

## Kiểm thử
- Bot Playwright: dựng server tĩnh phục vụ thư mục `game/`, chạy Chromium với `--use-gl=angle --use-angle=swiftshader`.
- Dùng `__game.doors` và `__game.tryDoor(d)` để vào lớp, đặt sẵn tiến độ bằng localStorage `truongloan_v1`, cho bot bấm J/K/Q để đánh.
- Bot không biết đỡ hay né, nên tỉ lệ thắng của bot thấp hơn người chơi thật.
