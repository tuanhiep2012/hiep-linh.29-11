# BÁ VƯƠNG XUYÊN HÈ – Kế hoạch dự án

**Cách làm đã chốt**
- Nền: **viết mới sạch** bằng Three.js, chia nhiều file (ES modules), không dùng lại `game/game.js`. Có thể tham khảo lối đánh, đồ hoạ voxel và bot test của Bá Vương.
- Phát hành: **artifact web** như Bá Vương. Mỗi giai đoạn đăng một bản chơi thử lên link riêng của Xuyên Hè.
- Chia giai đoạn **theo chặng chơi được**. Hết mỗi giai đoạn: bot test → bản chơi thử → báo cáo → **bạn duyệt** → mới sang giai đoạn sau.
- Âm thanh: **tự tạo bằng code** (WebAudio), mỗi vùng một giai điệu.
- Theo dõi tiến độ: **trang tiến độ (artifact)**, cập nhật mỗi lần giao.
- Luật game giữ nguyên: Phong không cầm vũ khí · không tiền · không tàu hoả · thầy cô gần như không can thiệp.

---

## GĐ 0 – Kịch bản *(xong)*
- [x] Ý tưởng, nhân vật, 4 vùng, phản diện, công an, đường đi, cắt cảnh.
- [x] Gameplay và quy mô trận.
- [x] Rà soát logic (18 điểm).
- Sản phẩm: `xuyen-he/KICH_BAN.md`.

## GĐ 1 – Thiết kế (tài liệu, chưa code) *(xong, đã duyệt)*
- [x] **GDD** *(xong)* – `xuyen-he/thiet-ke/GDD.md`: điều khiển (bàn phím + cảm ứng), chỉ số Phong/đồng đội/địch, thanh Ăn ý, chiêu đôi, đòn môi trường, cấp và chiêu học, Quý mến, xe (xăng, độ hỏng, phụ tùng), bảng manh mối, nhật ký ảnh, giao diện HUD và menu, lưu game, nút chất lượng đồ hoạ / độ đông.
- [x] **Bản đồ từng vùng** – `thiet-ke/BAN_DO.md`: sơ đồ mặt bằng Phố, Làng, Núi, Biển + 4 quãng đường; khu mở theo tiến độ, đi xe trong vùng, góc bí mật, việc nhỏ, độ cao núi; vị trí nhiệm vụ, trận, trạm dừng, cắt cảnh; kích thước (mét) để dựng voxel.
- [x] **Phong cách đồ hoạ** – chốt **low-poly tranh vẽ** sau trang thử 6 kiểu; bảng màu chung 32 màu; đồ nhận diện cho 43 người (GDD §16).
- [x] **Hồ sơ nhân vật** (55 người, mô hình low-poly tranh vẽ 3D) – `thiet-ke/NHAN_VAT.md`: ngoại hình (màu áo theo bảng 32 màu, tóc, phụ kiện, đồ nhận diện), tính cách, chỉ số, tài trong trận, chiêu đôi, câu ra sân, câu thoại trong trận; phản diện và công an.
- [x] **Bộ vật dụng** (73 mô hình low-poly tranh vẽ 3D) – `thiet-ke/VAT_DUNG.md` + trang xem `thiet-ke/vat-dung/`: 10 xe của đoàn (Wave, Dream, Cub, ba gác, xe đạp điện, xe số, mô tô, xe ga, thuyền ông Năm, xe tải Đất Vàng), vật trong trận (đẩy vào / đá đổ), đồ trong túi (đồ ăn, phụ tùng, đặc sản, bằng chứng), 12 quảng cáo – công trình Đất Vàng / Tập đoàn V (có trạng thái bị dân xé, bôi sau khi hạ trùm), bày trí cảnh 4 vùng (có trạm y tế).
- [x] **Kịch bản thoại đầy đủ** *(4 phần: Mở đầu + Đường 1 + Làng Bến Đò; Đường 2 + Bản Mây; Đường 3 + Bãi Gió; Đường 4 + Phố + đoạn kết)* – `thiet-ke/THOAI.md`: toàn bộ thoại nhiệm vụ chính/phụ, dân, trò chuyện trên xe, đêm cắm trại, cắt cảnh.
- **Đã duyệt** – sang GĐ 2.

## GĐ 2 – Nền móng + 3 bản thử lõi
- [x] Khung dự án *(bản đầu: trận = file dữ liệu `src/tran/`, cảnh = file kịch bản `src/canh/`, `npm run check` soát + bot; `index.html`, `src/main.js` vòng lặp + điều khiển, `src/render` (mô hình tranh vẽ dùng chung với hồ sơ), `src/world.js`, `src/combat.js`, `src/ai.js`, `src/ui.js`, `src/data.js`, `test/bot.cjs`, móc `window.__xh` cho bot, bàn giao `BAN_GIAO.md`; xe, cắt cảnh, lưu game thêm ở các bản thử sau)* – dự kiến đủ: `xuyen-he/game/` – `index.html`, `src/core` (vòng lặp, input, lưu game), `src/render` (renderer, đồ hoạ 3 mức, hậu kỳ), `src/world` (dựng cảnh low-poly, va chạm), `src/combat`, `src/ai`, `src/vehicle`, `src/cutscene`, `src/ui`, `src/audio`, `src/data` (nhân vật, thoại, trận), `test/` (bot).
- [x] **Bản thử đánh nhau + chiêu đôi** *(xong, chờ chơi thử – Phong + Khải + Khoa + 4 dân phố vs 20 lính 3 đợt; chiêu đôi Song Sơn và Kính Lúp; bot đánh hết 3 đợt không lỗi)*: sân trống, Phong + 2 bạn vs 20 lính; thanh Ăn ý, ảnh cắt cảnh chiêu đôi, đòn môi trường (đẩy vào vật, phá đè), lính phe mình yếu chỉ giữ tuyến.
- [x] **Bản thử lái xe + đoàn xe** (chờ chơi thử, `?duong=duong-1`): quãng đường ngắn; lái Wave, đoàn bám theo, thủng săm, hết xăng, trạm dừng, trò chuyện trên xe.
- [x] **Bản thử cắt cảnh camera động** *(xong, chờ xem thử – "Rời phố": kịch bản viết gần như THOAI.md + lệnh `@`, camera bay, đề xe tịt/nổ, sương tan, chữ tên game; bot chạy hết 53 bước không lỗi)*: dựng cảnh "Rời phố" bằng công cụ cắt cảnh (camera bay, nhân vật diễn, hộp thoại, bỏ qua).
- [x] **Khung xương võ + xưởng võ** (thêm theo yêu cầu, chờ chơi thử): 15 khớp, chiêu là file dữ liệu, xưởng `xuong.html` để tự thiết kế; 11 chiêu: đấm thẳng, đấm móc (quyền Anh), đá tống, đá lái (Vovinam), đỡ, né, trúng đòn, ngã, đứng dậy, túm, bị túm – mọi đòn và tư thế đánh nhau đều đã dùng chiêu võ (trừ bị ném, xoay, lao, ăn mừng).
- [x] **Đo FPS trong trận** (chờ ảnh chụp từ điện thoại): góc HUD hiện FPS, bảng cuối trận có mục "Máy bạn" (FPS trung bình / thấp nhất, đông nhất, đồ hoạ, lệnh vẽ, GPU). Trận chợ phiên thêm Sơn "Núi" (khách, giữ khu sạp, tóm và quật) và sạp chợ đổ được (đếm ở bảng cuối).
- [x] **Khung AI đồng đội chung** (chờ chơi thử, `?tran=cho-phien`): mọi bạn dùng chung 1 vòng suy nghĩ, khác nhau ở hồ sơ; thêm Mai (đèn flash, Khoảnh Khắc chụp ảnh nhật ký) và Vy (kéo bạn gục, đưa dân kẹt ra, Gió Lốc); 3 lệnh nhanh (O); gục nằm chờ cứu (Vy hoặc Phong giữ E); trận chợ phiên Bản Mây 4 người vs 25 lính 3 đợt, người đi chợ chạy qua sân.
- [ ] **Đo rủi ro sớm:** (1) ✅ *xong phần đo trên máy chủ (`tai.html`): gộp cả người còn ~2 lệnh vẽ/người, đã áp cho mọi nhân vật trong trận. **Quy mô đã giảm: trận lớn nhất tối đa 100 người** (100 người ≈ 200 lệnh vẽ); tự hạ trần 100→75→50 khi < 30 khung/giây (`src/hieu-nang.js`). Còn chờ đo trên điện thoại thật.* (2) AI đồng đội viết **một bộ khung chung** (bám Phong, chọn mục tiêu, né, cứu) + mỗi người chỉ thêm 1 tài và 1 chiêu đôi dạng dữ liệu, để 12 người không thành 12 hệ thống riêng; bản thử dùng 3 người khác kiểu (Khải, Mai, Vy).
- **Duyệt:** chơi thử 3 bản trên máy tính và điện thoại; chốt cảm giác đánh, lái, cắt cảnh, và số người tối đa trên sân cho điện thoại.

## GĐ 3 – Mở đầu (Phố) + Đường 1 + Chặng 1 Làng Bến Đò
- [ ] Bản đồ phố mở đầu: nhà Phong, cổng Bách Khoa, sân bóng, quán trà đá, hẻm.
- [x] **Trận tỉ thí Khải (hướng dẫn)** *(chờ chơi thử, `?tran=ti-thi-khai` hoặc nút Đổi trận)*: sân bóng khu trọ, tay đôi giao hữu, sinh viên đứng xem; 6 bước dạy đấm → đá → đỡ → né → đòn nặng → đánh thật (Khải húc vai có báo "!"); thua vẫn đi tiếp.
- [x] **Cứu Quân + cảnh trà đá + nhập đoàn Khải** *(chờ chơi thử)*: trận `?tran=cuu-quan` (hẻm hẹp: xe dựng, thùng rác, dây phơi; 3 tên giật hàng, 1 tên ôm thùng chạy – hạ kịp thì giữ được hàng, Quân nép tường); cảnh 1.4 `?canh=tra-da` (thoại nguyên văn THOAI, TV quảng cáo Đất Vàng + bản tin V, gã áo đen dán giấy giải toả, kết "Khải Phù Sa nhập đoàn"; lựa chọn với chú Toàn).
- [x] **Lựa chọn trong cảnh**: cú pháp `▸ Chọn … ▸ Hết` như THOAI, nút chọn, cờ/QM/TT lưu `xh_luu`; cảnh 1.4 có lựa chọn chú Toàn (toan_tin / toan_cay).
- [x] **Bản đồ phố đi bộ** `?pho=khu-tro`: hẻm khu trọ + quán + chợ + hẻm sau chợ + sân bóng + đường lớn có xe chạy; nói chuyện với 9 người (câu từ THOAI), điểm mở theo cốt truyện tỉ thí → trà đá → cứu Quân → rời phố → Đường 1, lưu tiến độ, quay về phố sau mỗi trận/cảnh; chỗ để sẵn bảng tin + tiệm sửa xe.
- [x] **Bảng tin khu trọ + Chuẩn bị xe (bugi)**: việc vặt ngay trên phố (nhận việc → giữ E bóc 5 tờ giải toả / lau 3 ô kính → báo xong → nhận Bánh mì ×2 / Bugi), bắt buộc trước khi rời phố.
- [x] **Thoại trước/sau trận ngay trên sân** (tỉ thí Khải, Hàng của Quân) + lựa chọn lưu số Quân (cờ `so_quan`).
- [x] **Túi đồ**: dải ô trên phố; bánh mì ăn trong trận (H, hồi 40%); có bugi thì Wave nổ ngay ở cảnh Rời phố.
- [ ] Đường 1 (sự cố, quán nước đầu cầu, trò chuyện Phong – Khải).
- [x] **Làng Bến Đò – phần đầu**: bộ cảnh làng (chiều nắng, lúa chín, đình, quán chè, gốc gạo, bến sông, bãi bồi + lều Đất Vàng); cảnh Đến làng, 2.1 Gặp Khoa (nhập đoàn), 2.2 Quán chè Bà Sáu (lựa chọn); bản đồ đi bộ `?pho=ben-do` (Đường 1 xong tự sang); việc vặt xả bình xăng.
- [x] **Làng Bến Đò – phần giữa**: cảnh Hùng kéo cày + trận chuồng trâu (Hùng nhập đoàn, Khoa vào trận đứng sau hiện dấu !), Đại + mini-game lùa vịt (Đại nhập đoàn, tài đỡ đòn thay Phong), nhiệm vụ phụ Giữ quán qua đêm (Ba Sẹo, Bà Sáu làm chứng với anh Lành khi QM ≥ 60).
- [x] **Làng Bến Đò – phần cuối**: trận bãi bồi 5 vs 25 (Tèo vào trận đợt cuối, đòn quét Đò Ngang), học chiêu Đò Ngang (đỡ 3 cú; học xong đá nặng giữa đám đông = quét 180°), cảnh ông Bảy (đồ nghề, bugi, săm), trận trùm Cai Lực 2 pha (gọi thêm lính, quăng bao xi măng), cảnh bờ sông (nắp ống kính, anh Lành, ảnh sổ chấm công – bằng chứng 1/4, Ba Sẹo trốn).
- [x] **Kết Chặng 1**: 2.7 Đêm cắm trại bờ sông (lửa trại, hồi tưởng lớp 11 ảnh ngả vàng, chọn ngồi cạnh 1 người TT +2), CS phản diện 1 "Một cuộc gọi" (bộ cảnh văn phòng mới), CS Rời Làng Bến Đò (Xôi Bà Sáu ×5 – cả đoàn hồi 25%, Can xăng); trận Cai Lực: đá nặng đẩy hắn vào chồng bao xi măng → bao đổ đè.
- [x] Chặng 1: lưu game (3 ô) + nghỉ ở lửa trại, Đổi chiêu trong Nhật ký (đợt âm thanh – ô lưu).
- [ ] Trận: giữ quán, chuồng trâu, bãi bồi, Cai Lực 2 pha; nhiệm vụ "Ai đốt rơm?".
- [x] Hệ thống: Quý mến, bảng manh mối (📌 nối dây đỏ, kết luận mở đường rời vùng), sửa xe (tiệm đổi đồ + săm / can xăng dự phòng), đêm cắm trại, màn ra sân, chỉ số cuối trận.
- [ ] Cắt cảnh: rời phố, đến làng, nhập đoàn ×4, phản diện 1, hồi tưởng 1 và 3, rời làng.
- [ ] Nhạc phố + làng; lưu game.
- **Duyệt:** chơi trọn từ đầu tới rời làng (~1–1,5 giờ chơi).

## GĐ 4 – Đường 2 + Chặng 2 Bản Mây
- [x] Đường 2 (đèo, đẩy ba gác, xe tải vàng, mưa + mái lán, tiệm sửa xe chân đèo + gói đồ ông Bảy, đường lở dắt xe, trò chuyện theo người ngồi sau, đường bê tông V, CS Đến Bản Mây ngắn) – `?duong=duong-2`.
- [x] Bản đồ Bản Mây phần đầu (`?pho=ban-may`): chân đèo, ruộng bậc thang, nhà sàn, thác, điểm trường, đồi đông; đua đèo + tay đôi Sấm, gặp Mai, Bảo + học Thác Đổ, Vy + tìm 6 đứa trẻ, Vy/Mai nhập đoàn.
- [x] Bản Mây phần sau: chợ phiên (Lý Bạ, hỏi 4 người, Sơn + chị Ban, trận, dựng sạp), phụ: vắc-xin lên Bản Cao (anh Seo, khúc cua); A Páo + Bà Mế + nhà Lý Bạ (A Páo nhập đoàn, tài nhảy đè); giữ cầu treo (đêm, 4 đợt, Bản Cao/Sấm tới theo cờ); kho chè – Hắc Sa 2 pha; rượt xe tải đổ đèo (thấy Tùng); chị Ban trả sổ đỏ; CS Đổ oan; đêm đồi chè; rời Bản Mây.
- [x] Đồng hồ 40 phút thùng vắc-xin, đẩy địch vào cáp cầu, Song Phi Dốc (chiêu đôi A Páo), lưu game ở lửa trại.
- [ ] Đua đèo + tay đôi Sấm; Mai (mở nhật ký ảnh), A Páo, Vy; Bảo dạy chiêu; chị Ban.
- [ ] Trận: chợ phiên, giữ cầu treo qua đêm, kho chè + Hắc Sa, rượt xe tải đổ đèo.
- [ ] Cắt cảnh: đến núi, nhập đoàn ×3, phản diện 2, đêm đồi chè (Mai), rời núi.
- [ ] Nhạc núi.
- **Duyệt:** chơi từ rời làng tới rời núi.

## GĐ 5 – Đường 3 + Chặng 3 Bãi Gió
- [x] Đường 3 (đổ đèo nóng phanh, hết xăng đường cát, cây xăng ven biển).
- [x] Bản đồ Bãi Gió: bến cá, cầu cảng (triều lên), resort đang xây, trạm y tế, vựa cá, trụ sở xã, lửa trại; điều tra Sáu Lò, đổi đồ biển, ra khơi buổi sáng (cá khô).
- [x] Minh, Hải nhập đoàn; tay đôi Na; sửa thuyền và ra khơi với ông Năm.
- [x] Trận: cầu cảng + Long xuất hiện (~65 người), vựa cá Sáu Lò (sàn ướt, thùng đá), resort + Bà Tư Cảng 3 pha (1 trận, đổi sân tại chỗ).
- [x] Trung uý Đức, gặp Tùng; đồng hồ 3 ngày (theo sự kiện, 9 buổi, hiện trên bản đồ và đường).
- [x] Căn cứ (lửa trại, khu trọ): lưu / tải bản lưu, bật tắt chiêu đã học, chọn chiêu đôi ưu tiên.
- [x] Cắt cảnh: đến biển, Long tháo mũ, phản diện 3, hồi tưởng 2 (màn chữ), đêm bãi biển (Long), rời biển.
- [ ] Nhạc biển.
- **Duyệt:** chơi từ rời núi tới rời biển.

## GĐ 6 – Đường 4 + Chặng 4 Phố Bách Khoa + Đoạn kết
- [x] Đường 4 (mưa giông, sửa dây curoa, quán cơm bụi 24 giờ + mâm cơm góp, chọn người chạy cùng, Long gọi bố).
- [~] Bản đồ phố đầy đủ: khu trọ (căn cứ), chợ đêm, hẻm (`pho-dem`), văn phòng Khang (`van-phong-khang`) (xong); toà nhà đang xây (chưa).
- [x] Trang, Quân nhập đoàn; Tuấn (thuyết phục / đánh / hẹn dọn hàng); chú Toàn (thoại theo cờ, toan_den_som).
- [x] Đột nhập văn phòng Khang (màn lén: bảo vệ + camera có vùng nhìn, lộ 3 lần = lo_som) + Bò Tót rượt; cắt cảnh "Gọi viện binh" (ô theo cờ).
- [x] **Đại chiến khu trọ** tối đa 100 người: giữ 3 điểm + độ bền, đồng hồ tới khi chú Toàn đến, 5 đợt viện binh theo cờ + Quý mến *(chờ chơi thử)*.
- [x] Cùng đêm Bãi Gió: điều khiển Thạch giữ cửa phòng tạm giữ (thanh Cửa, không thua). Toà nhà: Bò Tót (đâm cột choáng) → rượt Khang dọc giàn giáo (né thùng sơn) → Cả Hổ 3 pha (thanh Két, cận vệ, mưa + Khải lên) *(chờ chơi thử)*.
- [x] Tập đoàn V, cha con nhà Long, Đức chở Tùng lên, gặp lại Tùng, CS Bạt xanh; đoạn kết "Chuyến xe cuối hè": 4 ảnh kỷ niệm theo cờ, "Sau này" 13 đồng đội, bảng đếm Phong – Khải, ngày nhập học + HẾT *(chờ chơi thử)*.
- **Duyệt:** chơi trọn game từ đầu tới cuối.

## GĐ 7 – Đánh bóng & phát hành
- [x] Cân bằng độ khó, quy mô trận theo độ đông (tối đa 100); thua là đánh lại (thua 1 lần: mẹo của Khoa; từ lần 2: trùm hụt 10%/lần, tối đa 30%; trùm sơ hở sau đòn nặng trượt).
- [x] Hiệu năng điện thoại (mặc định đồ hoạ Thấp, tự hạ độ phân giải, lái xe chia ô), điều khiển cảm ứng.
- [~] Nhật ký ảnh (phím J / nút 📔 / menu): 4 ảnh vùng + ảnh nhập học, ảnh thu nhỏ thật, ghi ai còn thiếu và cách gọi về *(xong)*; chơi tự do sau HẾT + "Chụp lại ảnh vùng" *(xong)*; nhiệm vụ phụ Cụ Đồ say nắng (cõng), Ai đốt rơm?, Thuốc cho bà Chín *(xong)*; bot chơi trọn game `test/tron-game.cjs` *(xong)*. Còn: nhạc, tiếng động, ảnh chiêu Khoảnh Khắc vào nhật ký.
- [ ] Bot test chơi trọn game, sửa lỗi kẹt.
- [x] Bản phát hành chính thức trên artifact riêng (dựng bằng `tools/phat-hanh.js`; chờ người dùng chơi thử rồi tự chia sẻ).
- [x] Điểm chụp ảnh tự do (GDD §9): 6 điểm 📷 + 1 góc ẩn mỗi vùng, điện thoại mờ / máy Mai nét, mục "Ảnh dọc đường" trong Nhật ký.

---

**Quy trình mỗi lần giao (như Bá Vương):** bot test → ghi `xuyen-he/BAN_GIAO.md` → commit/push → đăng bản chơi thử → cập nhật trang tiến độ → báo cáo tiếng Việt.
