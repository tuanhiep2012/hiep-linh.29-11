# Bá Vương Học Đường (tên cũ: Trường Loạn) – Ghi chú bàn giao (cập nhật sau bước 6)

## Bối cảnh
- Game đánh nhau học đường, cùng thể loại với Crows / High & Low. Tên, nhân vật và cốt truyện đều là sáng tác riêng, không dùng nội dung của 2 tác phẩm đó.
- Chạy trên web, 3D khối vuông hiển thị pixel kiểu PS1, dùng Three.js (bản 0.187, để sẵn trong `game/lib/`). Chơi được bằng bàn phím và cảm ứng.
- Code nằm trong thư mục `game/` của repo thiệp cưới `hiep-linh.29-11`. Bước 1–3 ở nhánh `ccr-cd63f52c-v3hz8r`; bước 4 ở nhánh `ccr-40c5ef99-jeuce8`; bước 5 ở nhánh `ccr-9b45b44b-e9dbqd`; **bước 6 ở nhánh `claude/truong-loan-game-design-3gof6k`** (tách từ nhánh bước 5). Không đụng vào thiệp hay nhánh `main`.
- Bản chơi thử (artifact riêng tư): https://claude.ai/artifact/HQjQmohNgYPNwUEG6oxF9E
  - slug `84e27616-87c0-4120-95cc-6c9880aeaead`
  - Đăng lại bằng `publish_files` (mặc định chỉ thay các file được liệt kê); gửi kèm `base_version` lấy bằng `get_artifact`.
- Người dùng dùng **gói Pro**, muốn **làm tiết kiệm**: một model làm hết, không dùng model phụ, chia từng bước, ít chụp màn hình. Người dùng muốn **được hỏi kỹ trước khi làm** những thay đổi lớn. Trả lời bằng tiếng Việt.

## File
- `game/index.html`: khung trang, HUD, các màn hình (tiêu đề, chọn đội, bản đồ phe, kết thúc trận), nút cảm ứng.
- `game/style.css`: giao diện. Màn hình cuộn được trên điện thoại; nút VÀO TRẬN ghim ở đáy.
- `game/game.js`: toàn bộ logic, khoảng 2.200 dòng. Có hook `window.__game` để bot kiểm thử.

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
5. **Chọn đội:** thẻ nhân vật hiện cấp, kỹ năng, 6 chỉ số và số tim thân thiết. Chọn bao nhiêu tướng cũng được (3 tướng đầu ra sân, còn lại dự bị). Khởi đầu có Tùng Béo và Khoa Kính.
6. **Lính và quân dự bị:**
   - Mang được toàn bộ số lính đã thu phục (4 lính mỗi lớp). Vào trận ra sân 10 lính (`START_FIELD`), hoặc 12 nếu có Cường "Bầy Đàn" đi cùng; còn lại là dự bị.
   - Chọn tướng không giới hạn: 3 tướng đầu (theo thứ tự bấm) ra sân, còn lại là tướng dự bị (thẻ ghi RA SÂN / DỰ BỊ n). Ngoài sân trường chỉ 3 tướng đầu đi theo.
   - Bấm **Q** hoặc nút GỌI: mỗi lần ra 6 lính dự bị (`CALL_SIZE`) kèm 1 tướng dự bị, cách nhau 6 giây.
   - Tổng số người trên sân cùng lúc (cả hai phe) tối đa 80 (`MAX_ON_FIELD`). Đủ chỗ thì quân gọi thêm phải chờ.
   - Phòng học và sân thượng to gấp đôi (sàn 44×30, `HX`, `ZB`). Quân dự bị chạy vào từ cửa bên trái / chòi cầu thang (`DOOR_IN`). Trận càng đông camera càng lùi xa.
   - Số địch tăng theo quy mô quân mình mang vào: tổng đàn em = (5 + số quân × 0.75), trong đó số quân = tướng × 3 + lính + phó tướng × 1.5; số địch trên sân cùng lúc ≈ 5 + 1.1 × quân mình đang đứng (`enemyCap`).
   - Giữa trận (khi còn một nửa đàn em) có **2 phó tướng** địch ra mặt (`spawnLt`), cùng ngón đòn với đầu gấu, không biết sợ. Đầu gấu ra cùng 4 vệ sĩ.
   - **3 hạng nhân vật**, sức mạnh (máu × sức đánh) so với lính ≈ 1 : 4 : 12:
     - Lính / đàn em: `SOLDIER`, `MEMBER` (máu 38, sức đánh 8).
     - Phó tướng: `ltStats` = máu ×2.5, sức đánh ×1.6 so với lính cùng phe (đã điều chỉnh theo kiểu đánh của lớp).
     - Tướng: chỉ số gốc × `TUONG` (máu ×1.6, sức đánh ×1.25). Đầu gấu địch nhân thêm hệ số khối; tướng phe mình nhân theo cấp (`battleStats`). **Phong cũng ở hạng tướng** (máu ×1.6, sức đánh ×1.25) và vẫn tăng theo cấp.
   - Phe mình: mỗi lớp thu phục (kể cả Long) cho **2 phó tướng** (`ltPool`), tự đi theo, không cần chọn. Vào trận ra 2 phó tướng, mỗi lần gọi (Q) ra thêm 2 (`LT_CALL`) cùng 6 lính và 1 tướng.
   - Nhìn ra hạng: thanh máu trên đầu dài theo hạng (lính 0.7, phó tướng 1.1, tướng 1.6); tướng và phó tướng có nhãn tên (chữ HTML trong `#tags`): tướng ta vàng, tướng địch đỏ cam, phó tướng chữ nhỏ.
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

11. **Khối 12 (bước 4):**
    - 12A1 Khánh "Lớp Trưởng" (`command`): ra mặt ngay từ đầu, núp sau khi còn ≥2 đàn em. Vòng sáng bán kính 5: lính trong vòng +30% sức đánh (`buff`). Mỗi 8 giây hô "DỒN NÓ!": 3 giây cả đám lao vào Phong. Hạ Khánh là thắng, đàn em bỏ chạy.
    - 12A3 Sơn "Núi" (`grapple`, to 1.4): đòn `b_grab` tóm-quật, không đỡ được, chỉ né được. Giáp cứng (`armor`): đòn nhẹ không làm khựng, chỉ đòn nặng (đá, đấm thứ 3, chiêu nộ) mới làm khựng.
    - 12A6 Đại "Lưu Ban" (`vet`): đỡ 45%, đỡ xong phản đòn ngay (`counter`, `b_counter`). Ném phấn (`chalk`, `b_chalk`) mỗi 6–9 giây, trúng Phong thì trắng màn hình ~1 giây. Càng ít máu ra đòn càng nhanh.
    - Thu phục rồi thì các tướng này giữ nguyên cơ chế khi đi cùng phe mình.
12. **Trùm Long "Hắc Long" (`LONG`, id `HL`, grade 13):** cửa đen "SÂN THƯỢNG" ở góc phải dãy khối 11, mở khi đủ 9 lớp. Cảnh riêng `ROOF` (sàn bê tông, lan can, bồn nước, chòi cầu thang, cờ Hắc Long, trời chiều).
    - Giai đoạn 1: Long + Hắc Long Hội (áo đen). Long dùng đấm/đá/quật, đỡ + phản đòn, ném phấn.
    - Dưới 50% máu: thoại, đuổi hết mọi người, **tay đôi**; Long bật giáp cứng; Phong được hồi lên 70% máu và đầy nộ.
    - Thắng lần đầu: thoại, màn "THỐNG NHẤT HẮC LONG" có tổng kết (cấp, số trận thắng/thua, combo cao nhất, danh sách tướng). Long gia nhập làm tướng.
13. **Hội thoại:** hộp thoại ở đáy, chữ hiện dần, J/Enter/Space/chạm để sang câu, nút BỎ QUA (Esc). Game dừng khi đang thoại. Có thoại mở đầu (lần đầu chơi), trước trận đầu gấu và khi thu phục (chỉ lần đầu), câu nhắc lên sân thượng, giữa trận Long. Dữ liệu: `pre`/`post` trong `CLASSES`, `LONG.mid`, `STORY`.
14. **Nhạc nền 8-bit** (`MUSIC`): 3 bài `hub`, `battle`, `boss`, phát bằng bộ hẹn giờ WebAudio. Nút ♪ trên HUD, phím N, dòng "Nhạc nền" ở màn tiêu đề; lưu ở localStorage `truongloan_music`.
15. **Đấu tập lại:** lớp đã thu phục (và Long) vẫn vào đánh lại được để lấy kinh nghiệm, không có thoại.
16. Lưu tiến độ thêm: `seen` (đã xem thoại nào), `wins`, `losses`, `best`, `bond`, `talked`, `day`, `ambushDay`, `weak`. `READY_GRADE = 13`.
17. **Tướng đi lại trong trường** (`HANG`, `CHAT`, `spawnRoamers`, `stepRoamers`):
    - Tướng phe mình không nằm trong 3 tướng đi theo thì tự đi dạo giữa 2–3 nơi quen theo tính cách (Tuấn sút bóng ở cột bóng rổ, Cường và Tùng ở căng tin, Bảo/Sơn tập võ, Vy nhảy, Đại sau nhà xe…). Lại gần thì hiện tên.
    - Bấm J (hoặc chạm dòng nhắc) khi đứng gần tướng (cả tướng đang đi theo): menu NÓI CHUYỆN / RỦ ĐI CÙNG hoặc CHO ĐI DẠO / ĐẤU TẬP (`npcMenu`). Rủ đi cùng = đưa lên đầu `save.team`.
    - **Thân thiết** 5 tim (`save.bond`): +1 khi nói chuyện (1 lần mỗi "ngày", ngày tăng sau mỗi trận, `save.day`), khi thắng đấu tập, khi cùng thắng trận. 3 tim: nói chuyện lần sau mở đoạn quá khứ (`CHAT[id].past`). 5 tim: +15% máu và sức đánh (`battleStats`).
    - **Đầu gấu chưa thu phục** (lớp đang mở) đi dạo kèm 2 đàn em, buông câu khích khi lại gần. Bấm J: NÓI CHUYỆN hoặc GÂY SỰ (vào trận lớp đó).
    - **Đánh lén**: đứng gần đầu gấu địch (<5) khoảng 1,5 giây là có thể bị đánh lén, tối đa 1 lần giữa 2 trận (`save.ambushDay`). Trận ngay tại sân (`startHubFight('ambush')`, `hubFight = true`): đầu gấu + 6 đàn em vs Phong + 3 tướng đi theo, có đám đông đứng xem. Thắng: +40 kinh nghiệm, trận chính lớp đó bớt 30% đàn em (`save.weak`). Thua: không mất gì.
    - **Đấu tập** tại sân (`startHubFight('spar')`): Phong tay đôi với tướng đó. Thắng +30 kinh nghiệm cho cả hai và +1 tim, thua +10.

18. **Màn ra mặt của đầu gấu** (`bossIntro`, `endIntro`, `#intro`): mỗi khi đầu gấu xuất hiện (cả Khánh/Long ra mặt từ đầu trận), game dừng ~1,7 giây (`mode = 'intro'`), dải màu chéo màn hình mang màu lớp, tên to và biệt hiệu (`epi` trong `CLASSES`/`LONG`). Xong mới vào thoại `pre` (chỉ lần đầu).
19. **Thoại giữa trận** (`BARK`, `Fighter.say`): bong bóng chữ trên đầu ~2,2 giây, tối đa 3 cái (`bubN`), không dừng game. Có khi: tướng ta/đầu gấu ra đòn nặng, sắp gục (<30% máu), quân dự bị vừa gọi vào, và ngẫu nhiên mỗi 2–3 giây (`battle.barkT` trong `stepDuels`).
20. **Tay đôi giữa trận lớn:**
    - Phong đứng gần (<4) đầu gấu hoặc phó tướng địch, bấm **T** / nút THÁCH (`duelFoe`, `startDuel`): vòng vàng bán kính 4,5, hai người bị giữ trong vòng, những người khác lùi ra hò hét (`cheer`, bong bóng `cheer0/1`), địch thôi ra quân, không gọi được dự bị, người ngoài không đánh trúng được người trong vòng (lọc ở `doHits`). Mỗi trận 2 lần; không thách được Long và trong trận ngoài sân.
    - Thắng phó tướng: đàn em trong bán kính 10 "SỢ!" bỏ chạy 2,5 giây. Thắng đầu gấu: thắng trận như thường. Thua = máu Phong tụt còn nửa so với lúc thách (không chết trong tay đôi), trận tiếp tục.
    - Tướng ta tự tay đôi với phó tướng địch (`battle.mini`, `duelWith`): mỗi 8–12 giây xét, vòng xanh nhỏ đi theo hai người, xung quanh vẫn đánh, tối đa 15 giây.
21. **Phản bội và phục kích:**
    - Vừa xong khối 11 (bấm VỀ SÂN TRƯỜNG, chưa thắng lớp khối 12 nào, `save.seen.betray`): thoại `BETRAY.hub`, 11A8 bị bỏ khỏi `save.won` (mất Cường, 4 lính, 2 phó tướng), `save.betray = 1`, khối 12 khoá. Cửa 11A8 vòng hồng. Trận đánh lại (`battle.traitor`): đàn em ×1,3, 35% là quân khối 12 trợ chiến, Cường ×1,2; thoại `BETRAY.pre/post`. Thắng thì Cường quay về, xoá `save.betray`.
    - Long phục kích ở nhà xe (x 12–19, z 15–19) khi đã thu phục ≥6 lớp và chưa thắng Long, 1 lần (`save.seen.longAmb`): thoại `LONG_AMB.pre`, `startHubFight('long')` — 10 Hắc Long Hội + 2 hộ pháp vây Phong và 3 tướng đi theo, Long đứng xem (`battle.watcher`, buông câu `LONG_AMB.watch`). Hạ hết là thắng: thoại `LONG_AMB.post`, +100 kinh nghiệm. Thua không mất gì.

22. **Bảng xếp hạng đầu gấu** (`RANK_ORDER`, `rankList`, `phongRank`, `openRank`, màn `#rank`): 10 đầu gấu xếp cố định từ mạnh nhất (Long, Đại, Sơn, Khánh, Hùng, Cường, Bảo, Tuấn, Minh, Vy). Phong đứng ngay trên đầu gấu mạnh nhất mình đã thu phục, chưa thắng ai thì đứng cuối (hạng 11). 11A8 phản bội thì Phong tụt hạng lại. Xem ở bảng tin gỗ ngoài sân (x 4,5, z 11, cạnh chỗ xuất phát, lại gần bấm J) hoặc nút XẾP HẠNG trong bản đồ phe. Leo hạng thì màn kết thúc trận báo "Phong leo lên hạng n toàn trường!".

23. **Chống kẹt trước khi boss ra** (`battle.stallT`): hết hàng đợi đàn em mà còn ≤3 tên và 10 giây không hạ được ai (trốn sau bàn ghế, ngoài màn hình) thì chúng bỏ chạy hẳn và đầu gấu ra luôn. Lỗi thật người dùng gặp ("đánh xong lớp đầu không thấy boss", HUD "ĐÀN EM: -1"): khi tổng đàn em ít hơn số được đứng trên sân (thường do bị bớt 30% sau khi thắng đánh lén), `startBattle` trừ `queue` xuống âm nên điều kiện `queue === 0` không bao giờ đúng. Đã sửa: không trừ quá 0, và điều kiện gọi boss dùng `queue <= 0`.

24. **Danh tiếng** (`save.fame`, `TITLES`, `titleOf`, `fameChange`): danh hiệu Ma mới → Kẻ gây sự (40) → Hung thần khối 10 (120) → Cơn bão Hắc Long (250) → Kẻ đứng đầu Hắc Long (450) → Huyền thoại cả phố (700). Hiện ở HUD ngoài sân (`#fameTxt`) và dòng của Phong trong bảng xếp hạng. Cộng/trừ: thu phục lớp +30 (+10 mỗi khối trên 10; Long +100), đánh lại +5, thua −10, giữ luật cả trận +5, thắng tay đôi +10 (phó tướng) / +20 (đầu gấu), thua tay đôi −5, thắng đánh lén +15, phá vòng vây Long +40, nhiệm vụ +15, thách đấu +20 / thua −5. Trong trận cộng dồn vào `battle.fameD`, tính khi kết thúc.
    - **Kẻ thách đấu ở cổng** (`RIVALS`, `save.rival`, `rivalCls`): từ 40 danh tiếng, mỗi "ngày" 50% có học sinh trường khác (Bến Sông, Kỹ Thuật, Thiết Lĩnh, Cầu Sắt) đứng ở cổng (z 18,3). Bấm J: thoại rồi `startHubFight('rival')`, tay đôi với đầu gấu hạng tướng, mạnh theo danh tiếng.
25. **Luật ngầm** (`STORY.rules` nói ở trận đầu, `save.seen.rules`):
    - Phong đánh kẻ đang bỏ chạy (`fleeT > 0`): chữ "HÈN!", −8 danh tiếng mỗi tên (`battle.shame`), tướng đi cùng chê.
    - Địch chơi bẩn: ném phấn trúng phe mình, đánh lén, Hắc Long Hội vây, đàn em nhảy vào tay đôi (50% mỗi lần thách, sau 4–8 giây, chữ "CHƠI BẨN!") → `fury()`: "PHẪN NỘ", phe mình +20% sức đánh 8 giây (`battle.furyT`).
26. **Nhiệm vụ riêng của 12 tướng** (`QUEST`, `canQuest`): thân 3 tim và đã nghe chuyện quá khứ thì menu tướng có "GIÚP ĐỠ ❗" (dòng nhắc cũng báo "có chuyện nhờ"). Thoại `ask` → `startHubFight('quest')` tại `QUEST[id].at`: Phong + tướng đó vs 6 tên + 1 đầu sỏ (hạng phó tướng). Hạ hết: thoại `done`, `save.quest[id]`, +1 tim, +40 kinh nghiệm. Mở **chiêu riêng** (`sig`, ATK `sig_aoe/sig_smash/sig_rush/sig_kick/sig_grab`): tướng tự dùng khi ở gần địch, 11–14 giây một lần, hiện tên chiêu.
27. **Thua thật một lần trước Long** (`LONG.lose`, `battle.scripted`, `save.seen.roofLoss`): lần đầu lên sân thượng, ở giai đoạn tay đôi khi Long còn <25% máu thì Long tung "HẮC LONG PHÁ THIÊN", Phong gục, thoại rồi thua (màn "GỤC NGÃ…"). Hùng, Tuấn, Khánh bỏ phe (`save.left`, hàm `active`: mất tướng, lính, phó tướng của họ), cửa sân thượng khoá. Về sân có thoại `STORY.afterLoss`. Họ vẫn đi dạo (nhãn xám); NÓI CHUYỆN (`LEFT[id].talk`) rồi thắng ĐẤU TẬP (GỌI VỀ) để họ quay lại. Đủ cả thì mở lại sân thượng, đánh như thường.

28. **Bước 6 – Độ khó trận lớp** (`HARD = 1.2`, `hardOn()`): trong trận lớp (không phải trận ngoài sân) đàn em, phó tướng địch, đầu gấu ×1,2 máu/sức đánh/phòng thủ; đàn em ra đòn nhanh hơn (cd 0,85–1,7); tối đa 4 tên cùng xông vào 1 người (trước là 3).
29. **Căn cứ lớp (mục 5)** (`TRAIN`, `TRAIN_COST`, `trainNeed`, `tl`, `teamBonus`, `enterBase`, `stepBase`, `trainMenu`, `startTrain`, `endTrain`, `mode = 'base'`): cửa lớp đã thu phục → menu VÀO CĂN CỨ / ĐẤU TẬP LẠI. Căn cứ dùng cảnh phòng học: tướng đứng bục, 4 lính, bao cát. Lại gần tướng bấm J → LUYỆN: trả quỹ 40/80/120/160/200 rồi đánh bao cát 20 giây đạt `30 + 6×cấp` điểm (đòn nặng 2 điểm); trượt hoàn nửa tiền. 5 cấp mỗi lớp, cộng dồn: 10A1 +10% kinh nghiệm, 10A4 +5% thể lực, 10A7 +3% tốc độ +2% né (Phong, chữ "TRƯỢT!"), 11A2 +3% sức đánh, 11A5 +3% phòng thủ, 11A8 +2 lính, 12A1 +1 lính ra sân, 12A3 +4% máu, 12A6 +8% đòn thường phá thế. Lớp mất/bỏ phe thì tạm mất hiệu lực. Ra bằng cửa trái (`DOOR_IN`).
30. **Quỹ phe (mục 9)** (`save.fund`, `FUND_IN`, `collectFund`, `BUILD`, `ITEM`, màn `#fund`, nút QUỸ PHE trong bản đồ phe): sau mỗi trận lớn mỗi lớp nộp 10/15/20 (khối 10/11/12), Long 30; thắng +20, thua nộp nửa. Trận ngoài sân không thu quỹ. Xây: Căng tin 150 (mua 🧋 trà sữa 20 = đầu trận đầy nộ, 🥖 bánh mì 20 = tự hồi 40% khi Phong < 25%; tối đa 3 mỗi loại, `save.items`), Thư viện 200 (`WEAK`: chọn đội hiện điểm yếu lớp chưa thu phục, đầu gấu −10% phòng thủ), Phòng truyền thống 250 (danh tiếng dương +10%, chưa có đồ 3D).
31. **Bảo vệ lãnh địa (mục 2)** (`save.raid`, `save.lost`, `raidTick`, `occCls`, `finishDefense`): sau mỗi trận lớn, có ≥2 lớp (không tính lớp vừa đánh) thì 30% một lớp bị lớp chưa thu phục (hết thì trường khác) đánh: cửa nháy đỏ, bản đồ phe báo. Vào cửa → GIỮ LỚP: tướng lớp đó + 4 lính luôn có mặt, địch là đàn em + "Đầu sỏ …" (máu ×1,1 kiểu đánh lớp tấn công), không phó tướng. Thắng +40 quỹ, +10 danh tiếng. Mỗi trận lớn khác (hoặc thua trận giữ) tính 1 lần bỏ mặc; 2 lần → mất lớp (`save.lost[id]`, `active()` loại ra, vòng hồng) → GIÀNH LẠI (đầu sỏ hạng tướng); cấp luyện vẫn giữ.
32. **Lòng trung thành (mục 1)** (`save.loyal`, `loyalOf`, `LOYAL`, `loyalTier`, `loyalMul`, `addLoyal`, `save.touch`/`touchCls`, `save.visit`, `afterMain`): mỗi lớp 0–100, mới thu phục 60, giành lại về 30, Long luôn 100. Tăng: vào căn cứ +5 (1 lần/ngày), luyện đạt +5, thắng trận có tướng lớp ra sân +4, nói chuyện +3 (1 lần/ngày), nhiệm vụ riêng +10, giữ lớp thắng +15. Giảm sau mỗi trận lớn: lớp không được ghé/nói chuyện/luyện và tướng không ra sân −2, thua −3 cả phe, có "HÈN!" −2 cả phe, đang bị đánh mà bỏ mặc −5. Tác dụng: ≥80 nộp quỹ ×1,5; <40 nộp ×0,5 và bị chọn làm mục tiêu tấn công gấp 3; <20 bị "lôi kéo", bỏ mặc 1 trận là mất lớp. Hiện thanh màu trong bản đồ phe, màn quỹ phe, menu cửa căn cứ; kết thúc trận báo lớp vừa tụt xuống dao động.
33. **Lính và phó tướng bị thương (mục 11)** (`save.hurt [{n,left}]`, `save.hurtLt [{id,left}]`, `hurtN`, `battle.sDown`, `battle.ltDown`, ghi ở `onDeath`; `Fighter.sold`, `Fighter.ltId`): trong trận lớn (kể cả giữ/giành lại lớp), lính và phó tướng phe mình bị hạ: thắng thì một nửa, thua thì tất cả phải nằm phòng y tế 2 trận lớn (mỗi loại tối đa một nửa số đang có). `soldierPool`/`ltPool` trừ số đang nằm. Phòng y tế (`BUILD.clinic`, 150 quỹ): chỉ nằm 1 trận, nút CHỮA trong màn quỹ phe (5 quỹ mỗi người, chữa hết). Màn chọn đội ghi số đang nằm.
34. **Kiếm quỹ phe** (người dùng chọn qua trắc nghiệm; thu thêm ~20–40% so với quỹ lớp nộp):
    - **Học sinh thường** (`STUDENTS` 8 em, `STU_SPOTS`, `spawnStudents`, `stepStudents`, `stuMenu`, `stuPrompt`, `save.stu = {prot, scared, bully, job, escort, forceDay}`): áo trắng, đi lại trên sân, nhãn xanh nhạt; ❗ = có việc nhờ.
    - **Bảo kê**: sau mỗi trận lớn (`stuTick` trong `afterMain`) 40% một em bị đàn em lớp chưa thu phục/trường khác chặn (3 tên đứng quanh, nhãn đỏ). J → `startHubFight('bully')`: Phong + 3 tướng đi theo vs 3–5 tên. Thắng: em vào danh sách bảo kê (tối đa 8, `PROT_MAX`), nộp 3 quỹ/trận lớn (`PROT_FEE`). Em đã được bảo kê bị bắt nạt mà qua 1 trận lớn không cứu → rời danh sách, −5 danh tiếng. ÉP NỘP (em chưa bảo kê, 1 lần/ngày): +15 quỹ, −8 danh tiếng, cả phe −3 trung thành, tướng đi cùng chê, em đó sợ mãi (`scared`).
    - **Việc vặt** (35%/trận lớn, 1 việc một lúc, `JOB_TXT`): tìm đồ (món phát sáng `jobMesh` trên sân, nhặt rồi trả, +15 quỹ +3 danh tiếng), đưa thư cho 1 tướng (nút ĐƯA THƯ trong menu tướng, +10 +2), đuổi đám phá nhà xe (vào vùng nhà xe → `startHubFight('bike')` 4 tên, +20 +3).
    - **Hộ tống** (25%/trận lớn): em đi theo Phong, đi qua z > 5 thì bị phục kích (`startHubFight('escort')`, 5 tên, em là `civ` team 0 không đánh, tự chạy tránh `stepCiv`, nửa số địch nhắm vào em). Em bị hạ → thất bại, −3 danh tiếng; thắng +25 quỹ, +5 danh tiếng.
    - **Cược thách đấu**: menu trước trận với kẻ ở cổng: không cược / 20 / 50 / 100 (`pendingBet`, `battle.bet`); thắng nhận gấp đôi, thua mất cược.
    - **Đấu tập bán vé**: thắng +min(30, 5 + combo cao nhất) quỹ, thua +5.
    - **Chiến lợi phẩm** (`coins`, `dropCoin`, `stepCoins`): mọi trận trừ đấu tập và luyện bao cát; đàn em 25% rơi xu +2, phó tướng/đầu gấu luôn rơi +10; đi qua để nhặt, hết trận mất.
35. **Đợt A – Lớp 11A9 của Phong** (`HOME`, cửa đỏ góc trái dãy khối 11 tại x −15, z −20,2; `enterHome`, `homeDecor`, `clearHomeDecor`, `stations`/`EXIT_ST` dùng chung với căn cứ lớp, `mode = 'base'`, `baseCls = HOME`). Trong lớp có 4 chỗ (vòng vàng): Bảng phân công (`postsMenu`, `pickPost`), Bàn quỹ (`openFund`), Góc luyện kỹ năng (`openSkills`, dùng chung khung `#fund`, tiêu đề `#fundH`), Nâng cấp lớp (`homeUpMenu`, `HOME_UP` 100/200/300 quỹ, `save.homeLv`: cấp 1 cờ phe + mở Giữ nhà, cấp 2 tủ cúp + bàn họp + mở Y sĩ, cấp 3 thảm đỏ + sofa + 1 điểm kỹ năng + tướng giữ chức +10% máu/sức đánh). Tướng giữ chức đứng trong lớp có nhãn.
36. **Chức vụ** (`POSTS`, `save.posts`, `postOf`, `postKeyOf`; mỗi chức 1 tướng, tướng giữ chức VẪN ra trận): Quân sư +15% kinh nghiệm trận lớn; Tiên phong luôn đứng đầu đội hình (đưa lên đầu `save.team` khi mở chọn đội) +15% sức đánh; Thủ quỹ +20% quỹ (không tính thưởng giữ lớp); Giữ nhà: lớp bị đánh mỗi trận 50% tự đẩy lùi (trong `raidTick`); Y sĩ: số lính/phó tướng bị thương ×0,5.
37. **Cây kỹ năng của Phong** (`SKILLS`, `save.skills`, `skillPts = cấp − 1 (+1 nếu lớp cấp 3)`, `skillFree`, `pAtk` sửa đòn của Phong, `doRage`, `RAGES`, `save.rageMove`): 3 nhánh × 4 nút, học theo thứ tự. Quyền: +15% đấm, combo 4 đòn (`p.cN`, p1-p2-p1-p3), đòn cuối +30%, chiêu nộ Bách Quyền (`sig_rush` × 8, bất tử 1,4 giây). Cước: +15% đá, đá nhanh 25%, đá hất ngã, chiêu nộ Phi Cước (ATK `fly`: `pierce` trúng nhiều người, `dash` lao xa). Thủ: đỡ −40% thể lực, né 10 thể lực, phản đòn khi đỡ, chiêu nộ Thiết Bích (6 giây giáp cứng, hồi 25%, đánh +20%, `ironT`). Chọn chiêu nộ đang dùng trong màn kỹ năng; tẩy điểm 50 quỹ. Thắng trận lớn mà Phong lên cấp thì màn kết thúc nhắc vào lớp 11A9.
38. Sửa: thu phục một lớp thì đám của lớp đó thôi đánh lớp mình, trả lại lớp đang chiếm (trung thành 40), thôi bắt nạt học sinh.
39. **Gói phe phái đợt P1** (người dùng chọn: 6 khu có chặn đường, nhịp "vừa"):
    - **Khu trên sân** (`ZONES` = [tên, x, z, lợi ích, bán kính, chủ mặc định], `save.zones`, `initZones`, `zoneAt`, `zoneOwn`, `zonesOf`, `spawnZones` vẽ vòng màu chủ + gốc đa 3D + lính canh có nhãn, `zoneBlock`): Căng tin (11A8, +10 quỹ/trận lớn), Sân bóng (10A4, +10% thể lực cả phe), Nhà xe (12A6, gọi dự bị 4 giây), Sân sau (12A3, thắng tay đôi danh tiếng ×2), Cổng trường (11A2, đấu kẻ thách đấu +15 quỹ), Gốc đa (10A7, mỗi ngày J ở gốc đa → `save.rageNext` trận lớn sau đầy nộ). Đi vào khu địch: lính canh chặn → NỘP 10 QUỸ (qua cả ngày, `save.zonePaid`) / ĐÁNH CHIẾM (`startHubFight('zone')`: 4 lính canh + 1 phó tướng; thắng → khu về phe, lớp chủ −5% sức mạnh, +25 kinh nghiệm) / QUAY LẠI. Thu phục lớp thì lấy luôn khu của lớp đó (`takeClassZones`).
    - **Sức mạnh địch** (`save.power`, `strengthMul` = 1 + power + 5% × (số khu − 1), giới hạn 0,85–1,45; `hardMul` nhân vào đàn em/phó tướng/đầu gấu trận lớp): mỗi trận lớn, lớp chưa thu phục (trừ lớp vừa đánh) +2,5%, tối đa +30%.
    - **Địch đánh nhau / liên minh** (`factionTick` trong `afterMain`): 25% hai lớp chưa thu phục đánh nhau, lớp thắng nhận lớp thua làm chư hầu (`save.vassal`, mỗi lớp tối đa 2 chư hầu) và lấy khu; 15% hai lớp liên minh 3 trận (`save.ally`). Đánh lớp có chư hầu/đồng minh: đầu gấu của chúng ra trợ chiến cùng lúc với đầu gấu chính (`helpersOf`, `spawnHelper`, hạng phó tướng nhưng chỉ số ×0,85 đầu gấu) và 30% đàn em là quân đồng minh. Thu phục lớp chủ thì chư hầu được tự do. Bản đồ phe hiện sức mạnh, số khu, chư hầu, liên minh; dòng trên cùng liệt kê khu phe mình.

40. **Gói phe phái đợt P2** (người dùng chọn: đình chiến + cống nạp; nội gián kiểu manh mối + tố giác; thuyết phục = danh tiếng + 2 việc; Long vẫn phải đánh trên sân thượng). Mở từ đầu gấu địch đi dạo trên sân → nút NGOẠI GIAO / THU PHỤC (`diploMenu`).
    - **Thu phục không qua trận lớn** (`canRecruit`: lớp đang mở, chưa thu phục, không phải Long, không dính 11A8 phản bội; `joinClass` = đẩy vào `save.won` + `conquerFx` dùng chung với `finishBattle` (thôi đánh/trả lớp/lấy khu/xoá đình chiến, cống nạp); vẫn tính vào 9 lớp, mở khối sau). Tay đôi ăn thua (`startHubFight('duel1')`, 1 lần mỗi lớp, `save.recruit[id].duel`): thắng → trung thành 70, thua → lớp đó +5% sức mạnh. Thuyết phục: việc 1 `press` (dẹp 6 tên trường ngoài ép lớp), việc 2 `aid` (đánh cùng đầu gấu lớp đó với một đầu gấu trường ngoài + 3 đàn em), xong 2 việc và đủ danh tiếng `PERSUADE_FAME` 80/180/320 theo khối → trung thành 85. Mua chuộc `BRIBE` 150/250/400 quỹ → trung thành 35.
    - **Ngoại giao**: Đình chiến 3 trận (30 quỹ, `save.truce`): lớp đó không đánh lén, không cướp lớp phe mình (`raidTick`), không liên minh, qua khu của lớp đó không mất phí; tan liên minh đang có. Gây sự khi đang đình chiến (`attackCls`, cả cửa lớp lẫn menu đầu gấu) → hỏi lại, phá thì danh tiếng −15, cả phe −3 trung thành. Ép cống nạp (cần danh tiếng như thuyết phục, `save.tribute`): lớp đó nộp 15 quỹ mỗi trận lớn nhưng +5% sức mạnh. Bản đồ phe hiện 🕊/💰.
    - **Nội gián Hắc Long Hội** (`diploTick` gọi cuối `factionTick`; `save.mole` {cls, n, clues, got, stuDay, px, pz, tried}, `save.moleDone` – chỉ 1 lần mỗi lần chơi): khi có ≥4 lớp, 35% mỗi trận lớn Long cài nội gián vào 1 lớp. 4 trận để gom 3 manh mối (`moleClue`): hỏi học sinh (nút HỎI VỀ NỘI GIÁN, 50% mỗi ngày → khối), nói chuyện với tướng lớp khác (50% → loại trừ 2 lớp), nhặt mảnh giấy trắng trên sân (`moleMesh` → số cuối tên lớp). Tố giác ở Bản đồ phe (nút TỐ GIÁC 🕵, `accuseMenu`): đúng → đánh 4 người Hắc Long + phó tướng nội gián (`startHubFight('mole')`), thắng danh tiếng +20, lớp đó +10 trung thành; thua → nội gián trốn, lớp −10. Tố sai → lớp bị nghi −20 trung thành. Hết hạn → trận lớn kế tiếp, sau 9 giây 1/3 lính phe mình trở mặt (`moleTurn`, `battle.moleT`), lớp đó còn 15 trung thành.

41. **Ghép commit d9a794d từ nhánh ccr-9b45b44b-e9dbqd** (mục 27–28 bên đó, ghép theo nội dung):
    - **Bỏ đoạn thua Long theo kịch bản** ("HẮC LONG PHÁ THIÊN", `battle.scripted`). Tải bản lưu thì `save.left = []` (tướng bỏ phe được trả lại). `LONG.lose`, `LEFT`, `STORY.afterLoss`, menu tướng bỏ phe còn trong code nhưng không chạy tới.
    - **Sĩ khí** (chỉ trận lớn, `battle.mor = [ta, địch]`, `morale(team, d)`, thanh `#mor` giữa trên HUD): tự hồi 0,8/giây; hạ đàn em/lính −2,5, phó tướng/tướng −15, thắng tay đôi địch −20, thua ta −15, chiêu nộ Phong địch −6, bị tạt sườn ta −10, phẫn nộ ta +10, viện binh ta +25. Lính (không phải tướng/đầu gấu/Phong) ≥80 sức đánh ×1,1, <30 ×0,85. Về 0 thì tan vỡ rồi đặt 45: địch – đàn em chạy 4 giây (`routed`, đánh không bị HÈN), đàn em chờ −20%; ta – lính chạy 2 giây.
    - **Mở trận xung phong** (`battle.openT` 2,8 giây đứng yên hô `BARK.open0/open1`, rồi "XÔNG LÊN!!!", `chargeT` chạy ×1,6 trong 1,6 giây).
    - **Sự kiện giữa trận**: tạt sườn `flank()` (50% trận, không áp dụng trận giữ lớp, chung kết luôn có; khi đàn em chờ ≤60%, 5 tên vào từ cửa sau); viện binh 1 lần khi sĩ khí ta <35 (4 lính); quay chậm `slowT` khi hạ phó tướng/tướng/đầu gấu; bàn ghế đổ (`ARENA.desks`, `knockDesk`, `resetDesks` khi bắt đầu trận).
    - **Trận chung kết giữa sân** (`FINAL`, `FINAL_DOOR`, `finalRing`, `save.final`): đủ 9 lớp mà chưa thắng chung kết thì sân thượng khoá, giữa sân có vòng đỏ (0; 1,5) với 6 tên Hắc Long Hội; J để chọn đội. Đánh ngay trên sân (khung x −15..15, z −9..13, quân dự bị vào từ cổng: `DOOR_IN` tạm đổi (0; 12,5), `enterHub` trả lại), đàn em ×1,5, Thiết Lĩnh tạt sườn 10 tên + "Đội trưởng Thiết Lĩnh", hết đàn em thì Hổ "Tả Hộ Pháp" ra. Thắng → `save.final = 1` (không vào `save.won`, không có trung thành/khu), mở sân thượng. `STORY.roof` và câu nhắc màn tiêu đề đã đổi.

42. **Đợt B1 – sân trường sống động** (người dùng chọn, gộp gói "trường hay hơn" vào đợt B):
    - **Công trình 3D** (`FAC` = [x, z, rộng, hướng cửa, màu, biển], `buildFac` gọi cuối `buildHub` – khối hằng số này đặt TRƯỚC `buildHub()` vì chạy lúc dựng sân; `updateFac`, `facFront`, `facMenu`): dãy phía nam sát tường: Căng tin (−12; 19,4, nằm trong khu căng tin nên khu đó của địch thì phải nộp/chiếm mới vào), Y tế (−6,9), Thư viện (8); phía bắc trước dãy khối 11: Phòng truyền thống (−4,6; −17,3), Võ đường (5; −17,3). Chưa xây thì là đất trống rào ván, đến gần J → XÂY (vẫn xây được ở QUỸ PHE). Đã xây: căng tin mua trà sữa/bánh mì, y tế chữa ngay, thư viện mở bảng điểm yếu các đầu gấu chưa thu phục (`listPanel`, dùng khung `#fund`), phòng truyền thống mở tủ cúp (lớp đã thu phục, chung kết, sân thượng, thành tích).
    - **Võ đường** (`dojoMenu`, `save.dojoDay/dojoWins/dojoSP`): mỗi ngày (giữa 2 trận lớn) 1 buổi: đánh hình nộm 20 giây ngay trước cửa (`startHubFight('dojo')`, dùng chung `battle.train` với `T.at`/`T.dojo`, `endDojo`; cần 30 + 2 × cấp Phong điểm; đạt +40 KN, không đạt +15) hoặc đấu tập với một tướng (`battle.dojo`, thắng +20 KN thêm cho cả hai). Mỗi 3 buổi đạt → +1 điểm kỹ năng (`dojoWin`, tối đa 5, cộng vào `skillPts`).
    - **Trường đổi theo tiến độ** (`updateDecor`, `banTex`, `GRAF`; mỗi cửa lớp có `d.ban`, `d.graf`): lớp phe mình treo băng rôn đỏ "PHE PHONG" trước tầng 2 + graffiti "PHONG" cạnh cửa; lớp bị chiếm treo băng rôn màu kẻ chiếm.
    - **Học sinh sinh hoạt** (`spawnLife`, `stepLife`, `lifeAfter`, `lifeG`, `lifeProps`): đá cầu (7; 3, quả cầu bay vòng), nhảy dây (−9; −4, dây quay, người giữa bật lên), đánh cờ ở ghế đá (4; −6), hàng rong ngoài cổng (Fighter `free` = không bị giới hạn sân), xếp hàng căng tin (người đầu hàng mua xong ra cuối), nhóm tán gẫu cạnh bảng xếp hạng. Phong đến gần 3,5 → một người bàn tán (`gossip`: trận gần nhất `save.lastFight`, danh tiếng, số lớp, cướp lớp, liên minh, chung kết, ép tiền học sinh). Mỗi trận ngoài sân (trừ đấu tập/võ đường/nhiệm vụ) có 6 học sinh hoảng hốt chạy tán loạn (`scatterCivs`, `stepScatter`).

43. **Đợt B2 – mở rộng bản đồ + đồng phục phe**:
    - **Hành lang tầng 2** (`FLOOR_H`, `UP_RECTS`, `STAIRS`, `levelStep`, `onStairs`, `clampRects`; dựng trong `buildB2` – đặt TRƯỚC `buildHub()`): 2 cầu thang ngoài sân cạnh dãy khối 10 (x −19) và khối 12 (x 19), z 3→6.6, chiếu nghỉ nối vào hành lang; góc nối 2 hành lang bên với hành lang khối 11 nên đi vòng cả chữ U được. Lớp giữa mỗi dãy (10A4, 11A5, 12A3) chuyển lên tầng 2 (`d.up`, cửa/vòng/vị trí nâng `FLOOR_H`, 2 lính gác đứng trên hành lang `upStay`). `f.fl` = đang ở tầng 2; chỉ Phong + tướng đi cùng (team 0) leo được, NPC khác coi cầu thang là vật cản; tướng đi cùng tự theo lên/xuống khi Phong đổi tầng. `separate()` bỏ qua cặp lệch độ cao; camera nhìn theo độ cao; khu chiếm (`zoneAt`) chỉ tính ở tầng trệt. Vùng đi được của sân giờ là nhiều hình chữ nhật `HUB.bounds.rects` (`HUB_RECTS`), trận trên sân vẫn dùng khung chữ nhật cũ.
    - **Phố trước cổng**: đường nhựa + vỉa hè ngoài cổng (đi qua cổng giữa), tường nam có va chạm. `SHOPS`: **Quán chè cô Ba** (x −9) – ngồi trà đá 2 quỹ, 1 lần/ngày (`save.shop.tea`): 3 tướng đi cùng +1 tim + tin đồn (`teaRumor`: nếu đang có nội gián thì cho manh mối 'stu', không thì lớp mạnh nhất, điểm yếu một đầu gấu, liên minh, hẻm sau trường…); mua nước mía 25 quỹ (= trà sữa, vào trận đầy nộ). **Net 24H** (x 8) – 1 lần/ngày (`save.shop.net`): đăng bài khoe chiến tích 5 quỹ (`lastFight` thắng → +6 danh tiếng, chưa thắng → −2) hoặc chơi game với tướng đi đầu 10 quỹ (+1 tim). Chỗ này để dành cho đàn anh Bão (đợt C). Trà sữa/bánh mì giờ dùng được kể cả chưa xây căng tin.
    - **Hẻm sau trường** (sau dãy khối 12, x 29–33.4, đi qua lối sau nhà xe): `stepAlley` – lần đầu mỗi ngày bước vào hẻm, nếu danh tiếng ≥ 40 thì 45% bị bọn trường ngoài phục (`startHubFight('alley')`: tâm x 31.2, khung hẹp dọc hẻm, không vòng/không đám đông; Phong + 1 tướng đi đầu vs 5 đàn em chặn 2 đầu + 1 phó tướng, mạnh theo danh tiếng). Thắng +25 KN (Phong + tướng), +15 quỹ; thua mất tối đa 10 quỹ. Mỗi ngày 1 túi đồ vàng (`spawnAlley`, `lootMesh`, `save.lootDay`): ví 10–25 quỹ, bánh mì hoặc lon tăng lực (+1 trà sữa). KHÔNG có vũ khí vì vũ khí đang tắt (`WEAPONS_ON = false`).
    - **Đồng phục phe** (`save.uni` {jacket, band, emblem}, `uniLook`, `embTex`, `uniMenu`, `uniPick`; tủ ở 11A9 tại (12; 3.5)): áo khoác 6 màu (30 quỹ), khăn 6 màu (20), phù hiệu sau lưng 40 quỹ: Rồng (0), Ngọn lửa (danh tiếng 80), Hổ (180), Đầu lâu (320), Vương miện (500). `makeChar` thấy `look.band === BAND` là người phe mình → mặc đồng phục: Phong + lính phe (`factionLook` có `faction: true`) đổi áo khoác; mọi tướng, phó tướng đồng minh đeo khăn + phù hiệu. Băng rôn trước lớp, vòng khu phe mình, cờ trong 11A9 theo màu khăn (`uniBand()`).
    - Sửa: người nhảy dây không còn bay dần lên trời (`lifeAfter` gán độ cao thay vì cộng dồn).

44. **Hành lang rộng + lớp nhỏ, đánh tràn ra hành lang, chiến trường nhiều nơi** (user chọn: hành lang 4m; lớp nhỏ + hành lang; địch vào nhiều hướng + giữa trận đổi chỗ + đánh ở chỗ khác; căn cứ dùng chung):
    - **Ngoài sân**: hành lang tầng 2 các dãy rộng 4m (sàn local z 3..7, lan can 6.95, cột 6.85 có va chạm dưới đất); tầng 3 chỉ còn gờ 1.5m để camera nhìn thấy tầng 2. `UP_RECTS` theo bề rộng mới. Cầu thang dời ra sân, chạy dọc trục x (`STAIRS` có `lo/hi`, `stairAt`, `stairT`): trái x −14.2→−18.1, phải đối xứng, z 7.6..8.9; lan can tầng 2 chừa lối lên. Đứng dưới gầm hành lang không leo ngược lên đỉnh thang được (chỉ bước lên từ chân thang). Cây góc sân dời vào (±16), phòng truyền thống + võ đường dời z −16.2. Camera lệch vào trong khi Phong ở hành lang bên.
    - **Phòng trận mới** (`buildArena`): lớp học 26×13 (`HX` 13, `ZB` −13), tường trước thấp ở z = `AWZ` 0 có 2 cửa (`ADOORS` x ±7), hành lang rộng ~4m phía trước dài x ±`CX` 27, lan can, cửa lớp bên khoá. `ARENA.bounds.rects` = lớp + hành lang + 2 khe cửa. AI đi vòng qua cửa (`via(f, p)` dùng trong `controlAI` và `follow`). `slotOff` trong trận ở lớp xếp lính thành hàng ngang dọc hành lang. Tối đa 60 người cùng lúc trong lớp (`fieldCap()`; ngoài sân vẫn 80).
    - **Toạ độ trận** (`bp(x, z)` đổi toạ độ kiểu cũ sang chiến trường đang dùng, `eSpot(side)`): quân ta bắt đầu ở hành lang, địch trong lớp; quân dự bị của ta vào từ đầu hành lang trái (`DOOR_IN` = [−26, 2.4]); 35% đàn em địch kéo tới từ đầu hành lang phải; tạt sườn = "ĐỊCH TRÀN VÀO TỪ ĐẦU HÀNH LANG". Tay đôi đặt vòng trong lớp hoặc giữa hành lang.
    - **Giữa trận đổi chỗ** (`bossRetreat`, `bossRally`, `f.runTo`): đầu gấu xuống dưới 50% máu (lúc nổi điên) bỏ chạy ra đầu hành lang xa Phong (hoặc vào cuối lớp nếu đang ở hành lang; ở trận ngoài sân thì sang góc bên kia), tới nơi gọi thêm tối đa 4 đàn em + sĩ khí địch +10. Không áp dụng: Long, chung kết, giữ lớp, trận nhỏ ngoài sân.
    - **Đánh ở chỗ khác ngoài lớp** (`PLACE`, `bPlace`): 10A7 kéo ra NHÀ XE (8; 11), 11A2 ra CĂNG TIN (−8; 11), 12A3 ra SÂN THỂ DỤC (0; −8) — trận chính diễn ra ngay trên sân (như chung kết: `hubFight`, khung 26×14), 30% đàn em vào từ hai bên.
    - Căn cứ + lớp 11A9 dùng lớp nhỏ: ra/vào ở cửa trái (`ADOOR` [−7; 1.6]), tủ đồng phục ở tường phải (10.8; −1.6), đồ nâng cấp lớp dời vào trong.

45. **Kiến trúc trường + lớp học mới** (user chọn: cầu thang cả 2 kiểu; nối dãy + tầng 3 dùng được; khu thể thao riêng ngoài sân; lớp kín bàn, hành lang có lớp bên cạnh, hành lang nằm BÊN TRÁI lớp):
    - **Tầng**: `f.fl` 0 trệt / 1 tầng 2 / 2 tầng 3. Sàn + lan can mỗi tầng gom trong `HUB.lv[1|2]`; `fadeFloors()` làm mờ tầng nằm trên Phong (nhìn thấy cửa lớp tầng dưới), mái nhà thể chất mờ khi Phong đứng trong đó (`HUB.gymRoof`).
    - **Cầu thang**: bỏ 2 cầu thang nhỏ cũ. `STAIRS` (chung khuôn: chữ nhật + `ax` + `h(p)`) chỉ còn **cầu thang lớn trước khối 11** (x −3..3, z −11 → −18.7, 2 vế + chiếu nghỉ, tay vịn), lên thẳng hành lang tầng 2 trước 11A5 (lan can tầng 2 khối 11 chừa lối). **Lồng cầu thang** `WELLS` ở 2 góc nối dãy và cuối dãy khối 10, 12: khung kính dọc 3 tầng, cửa "CẦU THANG" mỗi tầng, vòng xanh; đứng vào bấm J → `wellMenu` chọn tầng, cả nhóm theo.
    - **Nối dãy**: khối góc ở 2 góc chữ U (`buildB3`), sàn góc cả tầng 2 và 3. Phòng truyền thống / võ đường dời ra x −10 / 10 (chỗ cũ là cầu thang lớn).
    - **Tầng 3**: hành lang đi được (cùng `UP_RECTS`). **Thư viện** dời lên tầng 3 dãy khối 10 (FAC có phần tử thứ 7 = tầng; `buildFac` dựng cửa thay nhà; chưa xây thì cửa bị đóng ván). **Phòng hội đồng** tầng 3 khối 11 (`COUNCIL`, `councilEar`, `save.councilDay`): mỗi ngày nghe lén 1 lần → điểm yếu một đầu gấu, 35% lớp đó bị kiểm điểm (= `save.weak`, trận chính bớt 30% quân).
    - **Khu thể thao** phía tây (đi qua lối cuối dãy khối 10, `HUB_RECTS` thêm 2 vùng): sân bóng mini có khung thành, vạch, lưới rào, khán đài; **nhà thể chất** mái trên cột, sân cầu lông; bồn cây, biển "KHU THỂ THAO". `PLACE` giờ có [tên, x, z, nửa rộng, nửa sâu]: 12A3 → SÂN BÓNG, 11A5 → NHÀ THỂ CHẤT, 10A7 → nhà xe, 11A2 → căng tin.
    - **Phòng trận** (`buildArena` viết lại): lớp 19×14 (`HX` 9.6, bảng `ZB` −12.6, cuối lớp `ZF` 1.6), **hành lang bên trái** dọc trục z (x −14.6..−10, z −29.5..14, `HLX` −12.3), tường trái lớp thấp có 2 cửa (`ADOORS` = z −9.3 / −1.6), `via()` đổi sang tường x = `AWX`. Lớp kín bàn 4 dãy × 4 hàng (đổ được). Dọc hành lang: cửa + biển các lớp bên cạnh (`setNeighbors`, gọi trong `setBoard`), lớp bên phía cuối nhìn qua vách thấp, bình nước, bảng tin, chậu cây, 2 đầu là cầu thang; dãy nhà đối diện bên kia sân. Quân ta vào từ đầu hành lang gần camera, địch thêm từ đầu xa (35%). Tối đa 50 người trong lớp. Căn cứ/11A9 đổi chỗ các trạm cho khớp bàn ghế.

46. **Phe phái phần 1 – 3 phe, lãnh thổ sống, ngoại giao** (user chọn: 3 phe trộn khối; phe khác được đánh lớp đã thu phục nhưng báo trước; làm phe phái trước đợt C; phần 2 = trùm trường: cống hằng ngày, ra lệnh nhiệm vụ, nổi loạn, hội nghị trùm trường – CHƯA LÀM):
    - `FACS`: **HỘI VÕ** (10A4, 11A5, 12A3, xanh, quan hệ đầu −10), **BĂNG QUẬY** (10A7, 11A2, 11A8, cam, −35), **HỘI THƯỢNG LƯU** (10A1, 12A1, 12A6, tím, 0). `save.fac` = lớp → phe (chỉ tính lớp chưa thu phục); thủ lĩnh = đầu gấu khối cao nhất (`facLeader`); `facStr` = tổng sức mạnh lớp + khu.
    - **Lãnh thổ sống** (`facTick` gọi trong `factionTick`, thay hẳn cơ chế chư hầu/liên minh từng lớp cũ – `save.vassal/ally` bị xoá mỗi ngày): 45%/ngày một phe đánh phe khác (`facWar`): thắng thì chiếm khu (60%) hoặc kéo một lớp sang phe mình; thua thì đẩy lùi; cả hai mệt 2 ngày (−8% sức mạnh, `save.tired`). Phe hết lớp = tan rã. Tin tức lưu `save.news` (8 tin), hiện ở bản đồ phe + màn kết trận.
    - **Ngoại giao** (`save.rel` −100..100, trôi dần về mặc định khi không có hiệp ước; `save.pact[f][k]` = số ngày): tặng quỹ 30 (+12, Thượng Lưu +18); **Không xâm phạm** (cần 0, 5 ngày: họ không đánh lớp mình, mình gây sự = xé ước); **Mượn đường** (cần 10, 10 quỹ: khu của họ không chặn); **Liên minh** (cần 40, 40 quỹ, 4 ngày: mỗi trận lớn thủ lĩnh phe đó vào đánh cùng – `allyHelper`; phe đồng minh +8 khi mình thu phục lớp phe khác); **Ly gián** (40 quỹ: trận tới phe đó chắc chắn đánh phe được chọn; 30% bị lộ −20, Băng Quậy không bao giờ lộ). Xé ước (`breakPact`): phe đó −40, phe khác −15, danh tiếng −10. Thu phục lớp: phe của lớp đó −15 (`facWonFx`). Phe thù địch (≤ −50): đánh lớp nào của họ cũng có một đầu gấu cùng phe trợ chiến (`helpersOf`).
    - **Bị đánh lớp, có báo trước** (`raidTick`): 30%/ngày tạo `save.raidPlan` = tin đồn "lớp X (phe) định đánh lớp Y"; trận lớn sau thành đòn đánh thật (`save.raid` như cũ), trừ khi đã ký không xâm phạm/liên minh hoặc quan hệ ≥ 20 thì phe đó huỷ. Kẻ đánh ưu tiên phe thù địch; 25% là trường ngoài.
    - Giao diện: nút **CÁC PHE** ở bản đồ phe (`facMenu2` → `factionMenu(f)`), mỗi lớp trên bản đồ có dòng ■ tên phe + quan hệ; NGOẠI GIAO trên tướng địch đi dạo có nút sang phe; băng rôn trước cửa lớp địch theo màu + tên phe; vòng khu theo màu phe.
47. **Đánh Long sớm nhờ liên minh + liên minh chống Phong** (user chọn hết phương án khuyên):
    - `finalOpen()` = đủ 9 lớp, HOẶC ≥ 5 lớp của Phong + số lớp của các phe đang ký Liên minh (`allyClsN`) đủ 9 → hiện vòng đỏ trận chung kết giữa sân; thắng chung kết thì `classState(LONG)` = 'open' (không cần đủ khối 12). Cửa sân thượng khoá nhắc "hoặc liên minh cho đủ".
    - `allyHelper(big)`: trận thường vẫn 1 thủ lĩnh đồng minh; trận CHUNG KẾT và LONG: thủ lĩnh MỖI phe đồng minh + 3 đàn em (lính phe mình, băng màu phe) – `battle.allies`. Đoạn tay đôi cuối với Long (`longPhase2`) vẫn chỉ Phong.
    - Thắng chung kết/Long có đồng minh: `save.merit[f]++`, quan hệ +10. Thắng Long lần đầu: phe có công còn sống thành **CHƯ HẦU CÓ CÔNG** (`save.vas[f] = 'merit'`, hiệp ước xoá), lời kết có đoạn giải thích. Chư hầu có công: không tham gia đánh nhau giữa các phe, không đánh lớp Phong (raid huỷ), gây sự với lớp của họ thì hỏi xác nhận "bội ơn" (mất chư hầu, −40, phe khác −15, danh tiếng −15). Cống ít/đòi quyền lợi/nổi loạn = PHẦN 2 (chưa làm).
    - **Liên minh chống Phong** (`antiTick` trong `facTick`, `save.anti = {a, b, d}`): khi Phong ≥ 5 lớp hoặc danh tiếng ≥ 250 (và chưa hạ Long), 35%/ngày hai phe không có hiệp ước với Phong bắt tay 6 ngày. Trong thời gian đó: đánh lớp phe này thì thủ lĩnh phe kia tới trợ chiến (`helpersOf`); bị đánh lớp thì tỉ lệ 50% thay vì 30%, kẻ đánh ưu tiên phe liên minh, đòn đánh lớp có thủ lĩnh phe kia đi cùng (`defHelpers`); hai phe không đánh nhau. Phá: ly gián một phe đánh phe kia, hoặc ký hiệp ước (không xâm phạm/mượn đường/liên minh) với một phe; tự tan khi hết hạn hoặc một phe tan rã. Hiện ở CÁC PHE + trang phe.
    - Raid đang diễn ra mà phe kẻ đánh đã ký không xâm phạm/liên minh hoặc thành chư hầu → rút quân.
48. **Mở hết lớp, trải ra nhiều khu, làm đẹp khu thể thao, sửa cầu thang trên điện thoại** (user chọn: cả 4 kiểu phân bổ; chi tiết công trình + người sinh hoạt; mở hết kể cả Long):
    - Lỗi điện thoại: chạm dòng nhắc trước đây chỉ xử lý cửa lớp/tướng/cơ sở → nay chạm dòng nhắc = bấm J (`pressed.t_act`, mọi chỗ: lồng cầu thang, quán, phòng hội đồng, gốc đa…); trên cảm ứng chữ "[J]" thành "👆 Chạm:"; vòng lồng cầu thang nhận từ 1.6m.
    - `classState`: mọi lớp 'open' từ đầu; Long 'open' (chỉ khoá khi có anh em bỏ phe), dòng cửa ghi "(CỰC MẠNH!)" khi < 5 lớp. Trận chung kết giữa sân vẫn hiện theo `finalOpen()` nhưng không còn bắt buộc.
    - **Cửa lớp ra khu khác** (`OUT_DOORS`, `buildOutDoors`): 11A5, 12A3 ở **DÃY NHÀ B** (giữa nhà thể chất và sân bóng, cửa quay ra sân bóng); 10A7, 12A6 ở **DÃY NHÀ C** sau hẻm (cửa mở ra hẻm, x 34). Các dãy chính bỏ trống chỗ cửa đó. Danh sách tầng 2 trong menu cầu thang tự lấy theo cửa `up`.
    - **Trận lớp nhiều khu** (`PLACE`): thêm 12A6 → PHỐ TRƯỚC CỔNG (bounds không bị kẹp z ≤ 19), 10A4 → SÂN TRƯỚC KHỐI 10, 12A1 → GỐC ĐA SAU KHỐI 12 (cùng 4 chỗ cũ). Chỉ 10A1, 11A8 còn đánh trong lớp.
    - **Khu chiếm đóng mới** (`ZONES`): Sân bóng lớn (12A3, +2 lính ra sân đầu trận), Nhà thể chất (11A5, +5% máu cả phe), Cuối hẻm (10A7, hết bị phục kích trong hẻm), Đầu phố (12A6, +8 quỹ mỗi trận lớn). Khu "Sân bóng" cũ trong sân đổi tên "Sân đá cầu". `startHubFight` nhận chỗ ở khu thể thao / hẻm / phố (bounds riêng, phố và hẻm không có vòng + đám đông).
    - **Học sinh, sự kiện**: thêm chỗ đứng `STU_SPOTS` ở khu thể thao, phố, hẻm, lối tây (bắt nạt/học sinh xuất hiện cả đó). Nhóm sinh hoạt mới: 6 người đá bóng chuyền bóng chạy chỗ (`bong`), 2 người cầu lông qua lưới (`long`), 2 người chạy bộ quanh sân (`chay`), 4 người cổ vũ trên khán đài nhún nhảy (`covu`, y đặt trong `lifeAfter`).
    - **Làm đẹp**: sân bóng cỏ sọc, đường chạy đỏ, đủ vạch (giữa sân, vòng tròn, vòng cấm, khu 5m50, chấm phạt đền, cờ góc), khung thành có lưới, khán đài thấp 2 màu, khán đài có mái phía tây "SÂN VẬN ĐỘNG HẮC LONG", 3 cột đèn, bảng tỉ số. Nhà thể chất: sàn gỗ, sân cầu lông xanh, tường sau có cửa sổ, cửa lớn hai bên, 2 bảng rổ, ghế dọc tường, mái vòm (nửa trụ + 3 vòm sườn, mờ khi vào trong).
49. **Đầu gấu ngoài sân theo quan hệ phe** (user yêu cầu):
    - `facFriendly(f)`: quan hệ ≥ 15, hoặc đang có Không xâm phạm / Liên minh, hoặc chư hầu có công → đầu gấu phe đó đi dạo không đánh lén (`stepRoamers`), lời khích đổi thành lời chào (`FAC_HI`); lính canh khu của phe đó cho qua không đòi phí (`zoneBlock` bị bỏ qua).
    - Sau trận đánh ngoài sân với một phe (đánh lén 'ambush' hoặc chiếm khu 'zone'), `save.met[f]` = 1 (Phong thắng) / −1 (thua). Lần gặp sau, đầu gấu phe đó đi tới nói chuyện thay vì đánh (`metTalk`, lời theo tính cách phe trong `MET`), quan hệ tăng (Hội Võ +8 nếu Phong thắng; Băng Quậy +4/+1; Thượng Lưu +6/+3), rồi xoá `met`.
50. **Phe phái phần 2 – Phong làm trùm trường** (user chọn hết phương án khuyên + cả 4 việc của hội nghị):
    - Hạ Long lần đầu: phe đồng minh có công → `save.vas[f] = 'merit'`, các phe còn sống khác → `'sub'` (`vasMakeAll`); save cũ đã hạ Long thì `vasTick` tự chuyển lần đầu (`save.vasInit`). Trung thành `save.vl[f]` 0..100 (có công 60, khuất phục 45).
    - **Cống** (`vasTick` trong `factionTick`, chỉ khi đã hạ Long): 8 quỹ × số lớp của phe × mức thuế (`save.tax`: NHẸ 0.6 / VỪA 1 / NẶNG 1.5) × 0.5 nếu có công × 0.5 nếu đang được giảm (`save.relief`) × theo trung thành (≥60 đủ, ≥35 60%, ≥20 30%, <20 không nộp). Trung thành mỗi ngày: thuế nhẹ +2, vừa −1, nặng −4 (có công −6), trôi về 50–70; Phong thua trận lớn −3, thắng +1 (`vasLose`). Nút MỨC CỐNG ở CÁC PHE (`taxMenu`).
    - **Ra lệnh** (`vassalMenu` thay trang phe khi là chư hầu, 1 lệnh/ngày/phe, `save.orderDay`): Canh một lớp 3 ngày (`save.order[f]={k:'guard',id,d}`: đẩy lùi raid đang diễn ra ở lớp đó, raid sắp tới bị huỷ, `raidTick` chặn), Dẹp bắt nạt/trường ngoài (tỉ lệ 35% + 15%/lớp, +10% có công, +10% trung thành ≥60), Đánh cùng trận tới (`orderHelper` → `facSquad`: thủ lĩnh + 3 đàn em). Mỗi lệnh trừ trung thành. Tặng quỹ 30 → +10 trung thành.
    - **Nổi loạn**: trung thành < 20 → tin đồn (`save.rebelPlan`); ngày sau vẫn < 20 → nổi loạn (`vasRebel`: thôi chư hầu, `save.rebel[f]`, quan hệ −40, kéo quân đánh một lớp của Phong qua `save.raid`). Thắng một lớp của phe nổi loạn (`vasRebelWon` trong finishBattle) → phe đó quy phục lại, trung thành 50. Gây sự với lớp chư hầu (có công hay không) hỏi xác nhận "bội ơn".
    - **Hội nghị trùm trường** (`councilStart`, mỗi 5 ngày, `save.councilNext`; lần đầu 2 ngày sau khi hạ Long): bàn đá + vòng vàng cạnh căng tin (`HALL` −16, 11; `HUB.hallRing`). Lần lượt: phe có công (và 40% phe khác) đòi quyền lợi – giảm nửa cống 5 ngày hoặc xin một khu (đồng ý +12, từ chối −10/−14); phân xử tranh chấp khu giữa 2 phe (thắng +10, thua −10, hoặc chia đôi Phong giữ, cả hai +3); chia khu của Phong cho chư hầu (+15); đặt luật 5 ngày (`save.rule`, `RULES`: cấm bắt nạt / thu phí bảo kê / tỉ thí công bằng / tự do – mỗi luật cộng trừ trung thành từng phe, quỹ, danh tiếng).
51. **Đợt C – đàn anh Bão, màn tập, nhắc lần đầu** (user chọn hết phương án khuyên):
    - **Bão "Cuồng Phong"** (`BAO`, `save.bao = {n, last, met, boss, sp, tipDay}`): từ danh tiếng 120 ngồi trước quán chè Cô Ba (`BAO_AT` −12.4, 26.3; `spawnBao` trong enterHub; `f.baoNpc`). Lần đầu kể mình là trùm Hắc Long 10 năm trước, Long từng là đàn em. `baoMenu`: 3 bài, mỗi bài cách nhau ≥ 2 ngày; nghe lại chuyện ngày xưa.
      - Bài 1 NÉ ĐÒN (`bao1`, ở phố): trụ 30 giây trước Bão, trúng ≤ 5 đòn (đỡ không tính; `battle.dodgeT/dodgeHits`, đếm trong `takeHit`, không chết). Thưởng chiêu **Né Gió**: né khi có địch trong 2.6m và đang lao về phía nó (hoặc đứng yên) → lướt ra sau lưng nó, bất tử .45s.
      - Bài 2 MỘT CHỌI MƯỜI (`bao2`, trong hẻm): một mình hạ 10 đàn em trường nghề Cầu Sắt. Thưởng **Quét Chân**: giữ ĐỠ + bấm ĐÁ → đòn `sweep` quét ngã xung quanh, hồi 3 giây.
      - Bài 3 TAY ĐÔI (`bao3`, ở phố): Bão nửa sức. Thưởng chiêu nộ **Bão Táp** (`RAGES.storm`, điều kiện '@bao' qua `rageOk`; đòn `storm` xoay 3 lần) + 2 điểm kỹ năng (`save.bao.sp` cộng vào `skillPts`).
      - Mỗi bài thắng: kinh nghiệm 50/100/150, một đoạn chuyện Bão – Long (`BAO_TALK.win`).
      - **Boss ẩn** (`bao4`, sau khi hạ Long): tay đôi toàn lực trên sân thượng (setWorld(ROOF), trời hoàng hôn sẵn của ROOF), dưới 50% máu Bão "nổi gió": giáp cứng, đánh +30%, nhanh +20%. Thắng: danh tiếng tối thiểu 700 (danh hiệu "Huyền thoại cả phố"), +200 kinh nghiệm; Bão thành **cố vấn**: mỗi ngày 1 lời khuyên (`baoTip`: chư hầu sắp loạn / ai sắp đánh lớp nào / lộ điểm yếu một lớp chưa thu phục / hết chuyện thì cho 20 quỹ).
    - **Màn tập với Khoa** (`tutOffer` sau lời dẫn lúc chơi mới; hub fight 'tut' trước cửa 11A9): 6 bước làm đúng mới qua – đi tới vòng, đấm trúng 4, đá trúng 2, đỡ 3 đòn (Khoa chỉ ra đòn ở bước đỡ/né), né 2 lần, dùng chiêu nộ (nộ được nạp đầy). `TUT`, `tutStep`, `tutCount`. Nút **BỎ QUA HƯỚNG DẪN** (#tutSkip). Xong: Khoa dặn Q/T/J, +20 kinh nghiệm, `save.seen.tut`.
    - **Nhắc lần đầu** (`tip(k, text)` → `save.seen['t_'+k]`, banner 💡 5 giây): cửa lớp, lồng cầu thang, quán, cơ sở vật chất, căn cứ lớp, 11A9, khu chiếm đóng, CÁC PHE, trận lớn đầu tiên (Q/T), đầu gấu địch đi dạo.

52. **Lối đi rộng hơn + trường ngoài kéo quân đánh trường** (user chốt: tin đồn trước 1 ngày, không mất khu; trận 2 đợt; trùm trường hiện tại huy động; thưởng danh tiếng + quỹ + chiến lợi phẩm):
   - Lối sang hẻm (đông) và khu thể thao (tây) rộng ~5m thay vì 2,3m: `HUB_RECTS` mỗi bên 2 hình chữ nhật (z 17.3..22.7, chừa góc x ±21.6 để không lọt ra phố), tường mới ở z 23.25 + collider, tường nam khu thể thao rút ngắn.
   - `save.inv = {plan, next, beat, n, seen}`. `invTick` (trong `factionTick`): danh tiếng ≥ 120 → tin đồn, hôm sau (`plan.day`) kéo tới; qua ngày mà không đánh → `invPenalty` (−40 quỹ, trung thành lớp và chư hầu −8, danh tiếng −10). Mỗi 7–10 ngày một lần, trường thua 3 lần (`beat`) không tới nữa.
   - Hôm bị đánh: `invHub` vẽ vòng đỏ ở `INV_AT` (0, 13.4) trong cổng + quân trường ngoài đứng ngoài phố, khu chiếm đóng không chặn đường hôm đó. `invMenu` → `invStart` (thoại Long hoặc Phong) → `openSelect` với lớp ảo `invCls` (`inv: true`, `place: INV_W1`).
   - Trận: `c.place` + `bFlip` (địch tới từ phía +z). Đợt 1 ở cổng/phố (`INV_W1`), địch tràn qua cổng (`eSpot`), 2 phó tướng ngay từ đầu. Hết nửa đội hình và còn ≤2 địch (hoặc 80s) → `invWave2`: dịch cả trận về giữa sân (`INV_W2`), thêm 20% quân + 2 phó tướng, rồi trùm ra mặt như thường.
   - `invMobilize`: chưa hạ Long → Long (hero HL) + 3 tay chân Hắc Long + thủ lĩnh và 3 đàn em của mọi phe còn sống; đã hạ Long → Phong gọi chư hầu trung thành ≥20, đồng minh, phe quan hệ ≥15. Có thêm phe thì địch cũng đông hơn (+5 mỗi đội).
   - `finishInvasion`: thắng → +60 quỹ, +1 trà sữa, +1 bánh mì, +2 lính, danh tiếng +25, 120 XP; phe đánh cùng quan hệ +12, chư hầu trung thành +10; lớp phe mình +6; liên minh chống Phong tan rã. Thua → như bỏ mặc (trừ danh tiếng −10 tính riêng).
   - Bot: bot21 (2 nhánh huy động, đợt 1 → đợt 2 → trùm → kết, bỏ mặc), không lỗi trang.

53. **Đồng phục chung, phân biệt bằng phụ kiện** (user chọn: thêm áo khoác trường xanh đen; phe = màu, lớp = món; phe Phong bỏ chọn áo, giữ khăn + phù hiệu; mỗi trường ngoài một bộ):
   - `UNI_HL` (sơ mi trắng, áo khoác 0x1e2a44, quần 0x1b2233) cho mọi người trong trường: Phong, lính, tướng, đầu gấu, Hắc Long, học sinh, người sinh hoạt.
   - Phụ kiện `look.acc` + `look.accCol`, vẽ trong `makeChar`: băng đô, băng tay, mũ lưỡi trai, khăn quàng cổ, cà vạt, kính râm, khẩu trang, băng cổ tay (`ACCS`). Món theo lớp (`accOf` – thứ tự trong CLASSES), Long/Hắc Long khăn quàng. Màu `accColOf`: phe Phong = màu khăn phe, 3 phe = màu phe (lấy lúc sinh ra nên đổi theo lãnh thổ), lớp chưa phe = màu lớp, Hắc Long đỏ đen `HL_ACC`.
   - `heroLook(id)`: tướng chưa theo Phong (thủ lĩnh phe đánh cùng, Long khi chưa bị hạ) mang màu phe cũ. `uniLook` không đổi áo nữa: chỉ phụ kiện màu khăn + phù hiệu sau lưng. Tủ đồng phục bỏ mục áo khoác; màu khăn bỏ xanh dương/cam (trùng màu phe), thêm xanh lá, hồng.
   - `SCHOOL_UNI`: Bến Sông (sơ mi xanh nhạt, áo khoác xanh biển), Kỹ Thuật (sơ mi kaki, không áo khoác), Thiết Lĩnh (xám), Cầu Sắt (tím). Thành viên phụ kiện ngẫu nhiên màu nhấn của trường, trùm/phó tướng khăn quàng. Dùng cho kẻ thách đấu, trường kéo quân, Thiết Lĩnh tạt sườn chung kết.
   - Người ngoài trường (Bão, giang hồ trong nhiệm vụ) vẫn mặc đồ riêng.

54. **Quân mình trong trận: hiện số quân + AI khôn hơn** (user chọn 2 mục):
   - `#allyCount` (dưới số đàn em, góc phải, chữ xanh): "QUÂN TA n: Phong · x tướng · y phó tướng · z lính (k đang lùi) · dự bị r", cập nhật mỗi khung hình trong cả trận lớn và trận ngoài sân.
   - `allyTargets(al)` (gọi trong `assignTargets`): tướng/phó tướng chọn trước; mỗi địch tối đa 2 người đánh (phó tướng 3, đầu gấu 5) nên quân tản ra; điểm = khoảng cách + 2,2 × số người đang đánh nó; tướng/phó tướng ưu tiên phó tướng/đầu gấu địch trong ~12m; ưu tiên địch đang đánh Phong (mạnh hơn khi Phong dưới 35% máu); giữ mục tiêu cũ để khỏi giật qua lại; bỏ qua địch đang nằm.
   - Lính dưới 25% máu lùi về sau lưng Phong (`fallT` 5 giây, hồi 5%/giây tới tối đa 50%), rồi quay lại đánh.

55. **Đội quân riêng: tướng tự chiêu mộ, Phong có cận vệ 11A9** (user chọn: tướng tự chiêu mộ; cận vệ 11A9 + tổng chỉ huy; lính có kinh nghiệm, không mất khi thương nặng; tăng theo trung thành lớp và cấp tướng; lính đánh quanh tướng, tướng gục thì đội nao núng; bảng đội quân ở màn chọn quân):
   - Bỏ kho lính chung (`save.sold`, nút −/+). `save.squads = { phong: [...], [lớp]: [...] }`, mỗi lính `{ x: số trận sống sót, h: số trận còn nằm y tế }`. `sqs()` tạo đội lười: save cũ mỗi lớp 4 lính, cận vệ 4; lớp mới theo phe có đội 2 lính.
   - Tối đa `sqCap`: đội tướng 4 + cấp/3 (tối đa 9); cận vệ 4 + cấp lớp 11A9 + danh tiếng/150 + bài luyện 11A8 (tối đa 10). Chiêu mộ 15 quỹ/lính (`sqRecruit`) ở màn chọn quân (nút +1) hoặc cửa lớp → ĐỘI QUÂN (`sqMenu`). Nuôi quân sau mỗi trận lớn: 5 lính 1 quỹ; hết quỹ → các lớp −3 trung thành.
   - `sqFollow`: trung thành ≥40 đi đủ, 20–39 đi 3/4, <20 đi một nửa (ưu tiên lính lão luyện). Lính sống sót +1 trận: ★ từ 3 trận (+15% chỉ số, thêm đá), ★★ từ 8 (+30%), có nhãn sao trên đầu. Gục trong trận: 50% (thắng) / 100% (thua) nằm y tế, không mất; phòng y tế chữa hết (`sqHeal`).
   - `sqPlan`: ra sân = cận vệ + đội 3 tướng ra sân, xen kẽ từng đội (tối đa 14 + bonus), dư + đội tướng dự bị vào `battle.resQ`, Q gọi lần lượt. Lính đeo món phụ kiện của lớp mình.
   - AI: lính có `f.sq`, `allyTargets` tìm tướng của đội (`lead`), ưu tiên mục tiêu của tướng, bám quanh tướng (follow theo tướng); tướng gục/chết → cả đội `shaken` (chùn lại, chữ NAO NÚNG), tướng dậy thì hết.
   - Trường ngoài thua chạy: +2 hàng binh vào cận vệ Phong.

56. **Bỏ tiền khỏi quân đội, dự bị tự vào, Q thành hô lệnh** (user: trường học không nuôi/chiêu mộ lính bằng tiền; không muốn bấm Q gọi dự bị):
   - Bỏ chiêu mộ bằng quỹ và quỹ nuôi quân. `sqDaily()` (trong `afterMain`, mỗi ngày): lớp trung thành ≥60 có 1 bạn xin vào đội (tới mức tối đa), <20 thì 1 người bỏ đội (tối thiểu còn 1); cận vệ 11A9 cứ ngày chẵn +1. `sqAsk(id)` – cửa lớp → ĐỘI QUÂN → RỦ BẠN CÙNG LỚP: mỗi ngày 1 lần, tỉ lệ 30% + 12%/tim tình cảm (+15% nếu trung thành ≥80). `save.sqAsk`.
   - Bỏ `callReserves`. `onDeath` của người mình (trận lớn) đẩy vào `battle.subs`; `subStep(dt)`: sau 3 giây (tướng 2,5; có khu Nhà xe ×0,6) lính dự bị (`battle.resQ`) / phó tướng / tướng dự bị tự chạy vào từ `DOOR_IN`; tướng dự bị kéo theo tối đa 3 lính đội mình.
   - Q / nút LỆNH (điện thoại): `cycleOrder()` đổi `battle.order` vòng tròn XÔNG LÊN → GIỮ HÀNG → DỒN ĐẦU GẤU. Trong `allyTargets`: giữ hàng = chỉ đánh địch trong 5,5m quanh Phong; dồn đầu gấu = ưu tiên mạnh đầu gấu/phó tướng, mỗi tên tối đa 9 người. Dòng `#weap` hiện lệnh hiện tại + số dự bị.
   - Sửa chữ: mẹo trận, hướng dẫn tập, màn chọn quân, khu Nhà xe ("dự bị vào thay người nhanh hơn").

57. **Thời gian chia buổi + tăng quan hệ không cần quỹ** (user chọn: ngày chia buổi; thứ trong tuần nhưng hạn chế thầy cô can thiệp; việc nhờ theo tính phe, trò chuyện với thủ lĩnh, giúp người của phe, giữ lời & kẻ thù chung):
   - `save.slot` 0–3 (ĐẦU GIỜ, RA CHƠI, CHIỀU, TAN HỌC), thứ = `save.day % 7` (`wd()`, 0 = thứ 2). `passSlot()` thay cho `save.day++` ở `finishBattle` / `finishHubFight`: mỗi trận tốn 1 buổi; thứ 7 học nửa ngày (ra chơi → tan học); hết tan học → ngày mới chạy `dayTick()` (thương binh −1 ngày, chủ nhật −2; `sqDaily`, `stuTick`, `factionTick`, `fhelpTick`). Chữ ngày mới gom vào `dayNote`, lấy ra bằng `takeDay()` trong `afterMain` / cuối `finishHubFight` / menu NGÀY MỚI.
   - Nút `#timeBtn` giữa trên màn sân: "🕒 Thứ 3 · RA CHƠI · ngày 2", bấm → `timeMenu` (ngồi học hết buổi / về nhà ngủ). Trời đổi màu theo buổi (`SKY_T`, chiều tan học màu hoàng hôn). Không thêm luật thầy cô cấm đoán; thứ 2 chỉ là chào cờ + hội nghị trùm trường (giờ họp thứ 2 hằng tuần thay cho mỗi 5 ngày).
   - Phe (CÁC PHE → phe): 💬 TRÒ CHUYỆN mỗi ngày 1 lần (`chatStart`, `FAC_CHAT` 3 câu × 3 cách đáp theo tính phe, +6 … −4); 🤝 VIỆC NHỜ mỗi 3 ngày (`favorStart`, hub fight `favor`: Hội Võ tay đôi thượng võ với thủ lĩnh – thắng +15, thua +5; Băng Quậy cùng 2 đàn em dẹp trường ngoài +15; Thượng Lưu dọn tai mắt Hắc Long +15 (đã hạ Long thì thành dẹp trường ngoài); thua −3); TẶNG TRÀ SỮA / BÁNH MÌ +8.
   - Giúp người của phe: `fhelpTick` (40%/ngày) đặt `save.fhelp` – người của một phe bị trường ngoài chặn ở một chỗ trong sân (`fhelpHub` vẽ người + 3 tên), lại gần [J] → đánh 4 tên, thắng +10; để quá 2 ngày −3.
   - Giữ lời: hiệp ước hết hạn tự nhiên +8. Kẻ thù chung `FAC_FOE` (Hội Võ↔Băng Quậy, Băng Quậy↔Thượng Lưu, Thượng Lưu↔Hội Võ): thu phục lớp của phe g thì phe ghét g +8 (`commonFoe`).

58. **Điện thoại xoay ngang**: `style.css` thêm `@media (max-height:500px)` cuối file — thu nhỏ banner, HUD, nút giờ/phe/nhạc, cần điều khiển (110px), cụm nút (scale .7, né tai thỏ bằng safe-area), menu `.screen` (chữ/nút nhỏ), hộp thoại. `game.js`: gọi lại `resize()` khi `orientationchange` (trễ 250/700ms) và `visualViewport` resize, để xoay dọc↔ngang canvas cập nhật đúng.

59. **Trùm thách trùm + trung thành lớp thuộc hạ**:
   - Trường ngoài: hết đợt 2 (chỉ lính + phó tướng) thì `invBossDuel()` thay cho boss + 4 vệ sĩ. Trùm trường ngoài ra giữa sân thách trùm trường hiện tại trong vòng tay đôi (`battle.td`, `tdOn()`, `stepTd`). Long (`battle.longF`) đấu tự động, mọi người đứng quanh hò hét (`cheer` dùng chung), đòn từ ngoài không trúng (`doHits`). Long xuống 20% máu thì `benched`, trùm kia hồi 30% máu, `tdPhong()` gọi `startDuel` cho Phong. Tay đôi này `battle.duel.full`: Phong hết máu (còn 1) mới thua (`endDuel(false)`) → thua trận. Long thắng: giữ được trường nhưng danh tiếng ×0.5 và lớp phe mình chỉ +3 trung thành. Phong là trùm trường hoặc Long đã gục thì Phong đấu luôn.
   - Trung thành: `clsTick()` (gọi trong `dayTick`).
     - `save.creq`: lớp nhờ việc `CREQ` – đòi đồ / bảo vệ bạn là hub fight `'favor'` với `cls`; kèm cặp thì tốn 1 buổi. Xong +12, để quá 2 ngày −4.
     - `save.dispute` + `disputeMenu`: xử cho một bên +8/−4, hoặc tay đôi +5 cả hai (tốn buổi). Để quá 3 ngày cả hai −3.
     - Chủ nhật `partyMenu` (nút giờ): mỗi trà sữa/bánh mì +4 mọi lớp.
     - Cửa lớp phe mình (`baseDoorMenu`) có việc nhờ, phân xử, tặng quà +8 (`giftCls`).

60. **Chiến dịch ra phố (sau khi hạ Long)**:
   - Vào chiến dịch: vòng vàng ngoài cổng `OUT_AT` (`outHub`) → `campMenu`. `CAMP` gồm 3 trường, mỗi trường 3 bước lưu ở `save.camp[trường]` (0..3); bước nào thua thì đánh lại bước đó.
   - Các bước:
     - Bước 1 phá cổng, bước 2 chiếm sân: trận thường, kẻ cầm đầu là `g1`/`g2`.
     - Bước 3 `duelOnly`: `invBossDuel` gọi ngay, Phong tay đôi tới hết máu, quân mình đứng xem.
     - Hạ đủ 3 trường → `CAMP_FIN` (Cầu Sắt, `tdEnd`): đánh quân rồi tay đôi trùm. Thắng thì `save.campFin = 1`, màn kết finale.
   - Bản đồ: `OUTW` (`buildOut`, sơn lại theo trường bằng `outPaint`). `outCls(k, step)` dựng lớp đối thủ với `place` (bounds lấy từ `bPlace`); kết quả xử lý ở `finishOut`.
   - Hạ một trường: `save.inv.beat[trường] = 3` (thôi kéo tới cổng). `outAllies()` cho trùm trường đó + 2 đàn em đánh cùng (cả khi giữ trường). Danh hiệu: `titleOf` dùng `CAMP_T` / 'Bá vương cả quận'. Ở nhà không có rủi ro.

61. **Bỏ tiền quỹ, tướng tự phát triển, quân đồng minh theo tình thân, rèn quân**
    - Bỏ hẳn quỹ. Các việc trước tốn tiền giờ tốn 1 buổi hoặc cần điều kiện. Xây công trình cần đủ số lớp theo phe (căng tin 2, phòng y tế 3, thư viện 4, hội trường 6). Nâng cấp căn cứ cần 3/5/7 lớp và tốn 1 buổi. Tập lớp miễn phí, mỗi ngày 1 lần. Ly gián, đình chiến, tẩy điểm, chữa ở y tế: tốn 1 buổi. Đồng xu → nộ. Cống nạp/khu vực cho đồ ăn hoặc danh tiếng. Bảng quỹ → "HẬU CẦN PHE".
    - Mỗi ngày (`heroDaily`, `sqDaily`, `supplyTick` trong `dayTick`): tướng dưới cấp Phong tự tăng kinh nghiệm (tối đa bằng cấp Phong). Lớp có trung thành ≥ 20 thì tuyển thêm 1 lính (cấp ≥ 8 tuyển 2); dưới 20 thì mất 1 lính. Sĩ số tối đa của lớp = min(12, 4 + cấp/2). Tướng tự rèn những lính yếu nhất. 35% số ngày có một tướng tự đi đánh: thắng thì +kinh nghiệm, lính lên hạng, +trung thành; thua thì lính bị thương 2 ngày.
    - Rèn cận vệ của Phong: trạm bao cát ở nhà → `bagMenu` → `guardDrill` (20 giây, 20/40/60 điểm → +1/+2/+3 hạng).
    - Đồng minh mang quân theo tình thân (`save.amity`, khởi đầu 30 khi chinh phục, +8 mỗi trận cùng đánh): mỗi trường có min(8, 4 + tình thân/25) lính; tình thân ≥ 60 thì có 2 phó tướng. Trên sân tối đa 4 lính, số còn lại là dự bị và vào thay khi có lính ngã (`allySubStep`).
    - Sửa lỗi: `sqHeal` tự gọi lại chính nó, lặp mãi.

62. **Trường ngoài có 1 trùm + 3 phó thủ lĩnh, đánh úp ngoài đường, lớp tối đa 20 người**
    - `CAMP` có thêm `g3`, đọc qua `gOf(S, i)`. Chinh phạt thành 4 bước: cổng (g1) → sân (g2) → nhà chính (g3) → tay đôi trùm. `save.camp` từ 0 đến 4, `campDone` khi đạt 4. Save cũ (chưa có `camp4`) tự đổi 3 → 4.
    - Đánh úp (`ambMenu` → `ambPick`): Phong tự đi bằng trận thật `ambCls` (`c.amb`, chỉ có Phong và đội cận vệ, không tướng, không phe, quân địch ×0.5); hoặc điều 1–2 tướng, tự đánh trong 1 buổi (`ambSend`, cơ hội tính bằng `ambOdds`). Thắng thì `save.amb[trường][i] = ngày + 4`. Trong thời gian đó `campNext` bỏ qua bước của phó thủ lĩnh ấy.
    - `rivalAmb()` trong `dayTick`: 20% mỗi ngày, một phó thủ lĩnh của trường chưa hàng đánh úp tướng của Phong. Tướng thắng thì phó thủ lĩnh đó nằm nhà; thua thì 2 lính nằm y tế, trung thành −3.
    - `sqCap` của lớp: min(18, 4 + cấp tướng × 2/3) lính, cộng 2 phó tướng cố định, tối đa 20 người.

63. **Thời gian: ngày chỉ hết khi bấm VỀ NHÀ**
    - `passSlot` chỉ đổi buổi (bầu trời) và dừng ở TAN HỌC, không sang ngày mới. Sang ngày bằng `endDay()`, gọi từ nút `#homeBtn` "🏠 VỀ NHÀ" dưới đồng hồ (`homeAsk` hỏi lại trước) hoặc từ `timeMenu`. Sang ngày thì chạy `dayTick` và hiện bảng "NGÀY MỚI".
    - Giữ nguyên thứ trong tuần (thứ 7 nửa ngày, chủ nhật nghỉ, liên hoan), bầu trời đổi màu theo buổi, bảng tin đầu ngày.
    - Mỗi tướng chỉ được điều đi đánh úp 1 lần mỗi ngày (`save.busy`).

64. **Map mới: khu phố quanh trường + mỗi trường ngoài một kiểu, địa hình nhẹ**
    - Khu phố (nằm trong HUB, `buildStreet`, rect `STREET_RECTS`): đi qua ngõ giữa Quán chè và Net ra đường liên trường (z 32–44), có ngõ nam và ba ngõ hẻm. `ROADS` là các đầu đường: Bến Sông ở phía tây (bờ sông), Kỹ Thuật ở phía đông (xưởng), Thiết Lĩnh ở phía nam (tường đá), Cầu Sắt ở đường tàu.
    - `streetHub()` (gọi trong `enterHub`, chỉ khi `campOpen`): đặt vòng ở đầu đường (`roadMenu`: tiến đánh bước tiếp hoặc đánh úp), và đặt phó thủ lĩnh cần đánh tiếp của mỗi trường đứng trong ngõ cùng 2 đàn em (`streetLts`). Lại gần bấm J để đánh úp. Phong tự đi thì đánh ngay trên đường liên trường (`c.street` → trận trong HUB, `hubFight`).
    - Sân trường ngoài: `buildThemes()` dựng 4 khung cảnh trong OUTW; `outPaint(c)` bật khung của trường đang đánh (`OUT_THEME`), đổi màu nền và trời, gộp va chạm.
      - Bến Sông: bến cá, sông sau cổng, vũng nước.
      - Kỹ Thuật: xưởng, máy móc, lốp xe, vũng dầu.
      - Thiết Lĩnh: tường đá thấp chia sân thành lối hẹp, tảng đá.
      - Cầu Sắt: đường tàu, trụ cầu, container.
    - Địa hình: thùng hoặc pallet đổ khi có người văng trúng (`knockDesk` giờ dùng `W.desks` cho cả ARENA lẫn OUTW). Vũng nước/dầu (`W.slick`): đi chậm 25%, bị đánh thì trượt xa ×1.7 (hiện "TRƯỢT!").

65. **Bị đánh úp thì người gần đó tới giúp**
    - Phong bị đánh lén trong sân (`ambush`), bị phục kích ở hẻm (`alley`) hoặc khi hộ tống (`escort`): `nearHelpers(at)` lấy tối đa 2 tướng đang đi lại trong bán kính 18 (`roamers`, không tính tướng đã đi theo) và tối đa 4 lính khoẻ của các lớp phe mình có cửa lớp trong bán kính 20. Họ được xếp vào `battle.helpQ`; `helpStep` cho từng người chạy vào từ mép bãi đánh (tướng sau khoảng 4 giây, lính sau khoảng 6 giây) kèm câu hô. Thắng thì tướng tới giúp được +1 tim và +3 trung thành; bảng kết thúc có dòng 🤝.
    - Tướng bị trường khác đánh úp (`rivalAmb`): 55% có một tướng cùng khối đi ngang vào giúp (cơ hội thắng +15% + cấp/100, cả hai +2 trung thành khi thắng). Nếu không, 60% có lính một lớp cùng khối xông vào đỡ (+10%). Có người giúp mà vẫn thua thì chỉ 1 lính bị thương.

66. **Tướng bị thương nặng/nhẹ, sổ thù và báo thù**
    - `save.inj[id] = { sev: 'light' | 'heavy', left }`, hàm `injure(id, sev, grp, name)`.
      - Nhẹ: −15% máu (`battleStats`); hết sau trận kế tiếp tướng đó đánh, hoặc sang ngày mới.
      - Nặng: nằm y tế 2 ngày (có phòng y tế: 1); `heroFit(id)` = false nên không ra trận, không tự tập, không đi lại trong sân, không được điều đi.
      - Phòng y tế "trông 1 buổi" chữa hết cho cả tướng.
    - Nguồn chấn thương:
      - Tướng bị hạ trong trận (ghi vào `battle.heroDown`, kẻ ra đòn lấy từ `lastBy`): trận lớn có 15% (thua: 25%) bị nặng, còn lại khoảng 40% bị nhẹ; trận ngoài sân chỉ bị nhẹ (40%).
      - Bị trường khác đánh úp mà thua: nặng; có người giúp thì chỉ nhẹ.
      - Điều tướng đi đánh úp mà hụt: 30% bị nhẹ.
    - Sổ thù `save.grudge [{ id, grp, name, ok, pen }]`: ghi khi bị thương nặng (grp là lớp hoặc trường).
      - Đánh grp đó khi tướng ấy có trong đội: `revengeStart` cho tướng +20% sức đánh, quân mình +10 sĩ khí, hiện banner PHẪN NỘ.
      - Thắng thì báo được thù (chỉ tính thù có từ trước trận, `battle.preG`): có mặt tận tay thì +10 trung thành và +1 tim; không có mặt thì +5.
      - Giao tướng khác đi báo thù hộ: `grudgeMenu` → `grudgePick` → `grudgeSend` (1 buổi, mỗi tướng 1 lần/ngày). Nếu kẻ thù là phó thủ lĩnh thì hắn nằm nhà.
      - `injTick`: khỏi rồi mà quá 5 ngày chưa báo thù thì −5 trung thành mỗi ngày, tối đa −20.
    - Địch cũng báo thù: thắng trường ngoài (trận chinh phạt hoặc đánh úp) thì `save.foeG[trường] = ngày + 7`. Khi đó `rivalAmb` tăng tỉ lệ từ 20% lên 35% và ưu tiên trường đang ôm thù.
    - Menu đồng hồ có mục "📕 SỔ THÙ & THƯƠNG BINH". Màn chọn đội báo tướng đang nằm y tế và tướng đang phẫn nộ.

67. **Tùng Béo và Khoa Kính có đội riêng + chế độ năm học 20 tuần**
    - `sqs()` tạo đội `tung` và `khoa` (bạn cùng lớp của Phong). `sqDaily` cho họ tự chiêu mộ và tự rèn quân như tướng các lớp; tối đa theo cấp, ≤ 18. Mở đội ở bao cát lớp 11A9 (`bagMenu`: CẬN VỆ / ĐỘI TÙNG BÉO / ĐỘI KHOA KÍNH). Hai người này cũng được điều đi đánh úp, đi báo thù và tự dẫn đội đi dẹp loạn.
    - Năm học: `YEAR_LEN = 140` ngày (20 tuần), tính từ `save.y0`, năm thứ `save.year`; đồng hồ hiện "tuần n/20", menu đồng hồ có lịch (`yearInfo`). Không có điểm học. Các mốc trong `yearTick` (gọi trong `dayTick`), tính theo số ngày từ đầu năm:
      - 37 – 20/11: các lớp +5 trung thành, Phong được 1 trà sữa.
      - 56 – mở Hội khoẻ Phù Đổng: vòng vàng `HK_AT` giữa sân trong tuần 9, mỗi ngày 1 trận một chọi một (`startHubFight('hk')`), vòng 1 → bán kết → chung kết, thua bị loại (`hkEnd`).
      - 70–72 – Tết: chữa hết thương binh, lì xì đồ ăn, các lớp +5 trung thành.
      - 77 – Học kỳ 2: các tướng +30 kinh nghiệm.
      - 103 – cắm trại: tình thân đồng minh +10, danh tiếng +15.
      - 122 – ngày hội trường: danh tiếng +20.
      - 140 – `yearEnd()`.
    - `yearEnd()`:
      - Tướng khối 12 và Long tốt nghiệp, vào `save.alumni`; Long vào `save.grad` nên `active()` = false nhưng vẫn tính `isWon` (mở chiến dịch).
      - Các lớp 12 đón lứa mới (`save.heads`: tên và tóc mới), ra khỏi `won`, phải thu phục lại; reset cấp, tình cảm, trung thành, đội.
      - Trường ngoài đổi trùm mới (`save.campN`); trường thân tình ≥ 70 vẫn là đồng minh, các trường khác chinh phạt lại từ đầu với cấp độ +0.5; Cầu Sắt đổi trùm.
      - Phong lên 12A9 (`phongCls`), danh tiếng +50.
    - `applyYear()` (gọi khi khởi động và khi xoá tiến độ) áp tên mới lên `CLASSES` / `HEROES` / `CAMP` từ bản gốc `ORIG`.
    - Cựu học sinh: 30% số trận lớn có một người về giúp, chạy vào từ cửa sau 8–14 giây (`alumIn`).

68. **Lên lớp kiểu trường Việt Nam (thay cách "lứa mới vào lớp 12" của mục 67)**
    - Mỗi phòng lớp (mã cửa 10A1…12A6) chứa một "lứa" (`save.coh[phòng] = khoá lứa`). Lứa gốc lấy từ `ORIG.cls`; tân binh lấy từ `save.cohData` (`freshCoh`). `applyYear()` chép tên, kiểu đánh, màu, câu thoại, `WEAK` và `QUEST` của lứa vào phòng rồi `buildHero(c)`.
    - Cuối năm (`yearEnd`):
      - Khối 12 và Long ra trường, thành cựu học sinh; `alumni` lưu cả `look`.
      - Cả lớp lên một khối theo `PROMO`: 10A1→11A2, 10A4→11A5, 10A7→11A8, 11A2→12A1, 11A5→12A3, 11A8→12A6.
      - `remapIds()` chuyển mọi dữ liệu theo mã lớp sang phòng mới: thu phục, đội hình, cấp, tình cảm, trung thành, đội lính, nhiệm vụ, chấn thương, sổ thù, khu vực, chức vụ, phe, lớp bị chiếm…; các sự kiện đang dở (đột kích, nhờ việc, cãi nhau, liên minh) bị huỷ.
      - Khối 10 đón tân binh (tên, biệt danh lớp, kiểu đánh, màu ngẫu nhiên), chưa theo phe, cấp = cấp Phong − 6.
    - Phong: năm 1 học 11A9, năm 2 học 12A9. Hết năm 2 thì Phong, Tùng, Khoa tốt nghiệp (`save.pgrad`), hiện `gradEnding()`: CHƠI TIẾP (Phong là cựu học sinh, vẫn dẫn phe) hoặc CHƠI LẠI (giữ cấp và kỹ năng Phong).

69. **Đổi tên lớp theo kiểu 10A/10B/10C + cựu học sinh không còn dính tới trường (thay một phần mục 67–68)**
    - Mã lớp mới: khối 10 = 10A/10B/10C (lớp bạn khác 10D/10E/10G), khối 11 = 11A/11B/11C (lớp Phong 11D; khác 11E/11G/11H), khối 12 = 12A/12B/12C (lớp Phong năm 2: 12D; khác 12E/12G).
    - Bảng đổi cũ → mới: 10A1→10A, 10A4→10B, 10A7→10C, 11A2→11A, 11A5→11B, 11A8→11C, 12A1→12A, 12A3→12B, 12A6→12C, 11A9→11D, 12A9→12D, 10A2→10D, 10A3→10E, 10A5→10G, 11A1→11E, 11A3→11G, 11A6→11H, 12A2→12E, 12A5→12G. Nhờ vậy `PROMO` là 10A→11A→12A (chữ cái giữ nguyên khi lên lớp).
    - Save cũ: trình tải đổi chuỗi thô trong localStorage theo bảng trên trước khi `JSON.parse` (kể cả khoá kiểu `n0_10A1`).
    - Bỏ hẳn cựu học sinh về giúp trong trận (`alumIn`, `battle.alum`). `alumni` giờ lưu mọi người ra trường kèm `won` (từng theo phe hay không).
    - Gặp ngoài phố: `alumToday()` – khoảng 38% số ngày có một cựu HS đứng ở khu phố (vị trí `ALUM_AT`, chọn theo ngày nên vào ra hub không đổi). Bấm J: `alumChat()` nói chuyện đời thường; người từng theo phe dúi cho 1 đồ ăn, mỗi ngày một lần (`save.alumGift`). Không giúp đánh, không ảnh hưởng gì tới trường.
    - Phong tốt nghiệp 12D: `gradEnding()` giờ cho chọn Ở LẠI LỚP (lưu ban 12D, `pgrad = 0`, giữ nguyên phe) hoặc CHƠI LẠI (lớp 10 mới, giữ cấp & kỹ năng). Bỏ lựa chọn "cựu HS vẫn dẫn phe".

70. **12 lớp A–D, dãy D theo nhân vật chính, người kế vị khi ra trường (thay phần lưu ban của mục 69)**
    - `CLS_ALL` có 12 phòng: 10A–10D, 11A–11D, 12A–12D. `CLASSES` là các lớp có đầu gấu (11 lớp) = `CLS_ALL` trừ phòng của nhân vật chính; `homeApply()` (gọi trong `applyYear`) dựng lại `CLASSES`, `ALL`, `HOME.id`, nhãn và màu cửa dãy D (`D_DOORS`).
    - Phòng của nhân vật chính: phòng dãy D đang chứa lứa `save.homeK` (`homeRm()`). Năm đầu: 10D có đầu gấu Lâm "Lì" (kiểu `brawl`: lì đòn, đấm liên hoàn), 11D là lớp Phong, 12D có Thịnh "Cáo" (kiểu `trick`: né 30%, ném phấn). `PROMO` thêm 10D→11D→12D.
    - Cửa dãy D: khối 10 ở góc giáp khối 11 (đầu kia là lồng cầu thang), khối 11 và 12 ở góc trái. Thêm `HANG`, `CHAT`, `RANK_ORDER` cho 10D/11D/12D. Các chỗ ghi "9 lớp" giờ theo `CLASSES.length`.
    - Ra trường: khi nhân vật chính học xong 12D, `yearEnd` cho nhân vật chính (và Tùng, Khoa nếu còn) vào `alumni`, rồi `succReset()`: giữ thế giới (năm học, lứa các lớp, cấp các lớp, trường ngoài, cựu HS), làm lại phe (không lớp, không đồng minh, không đồ), nhân vật mới vào 10D, cấp ≈ 40% cấp cũ, kỹ năng học lại, không có Tùng/Khoa (`pals()`). `gradEnding()` → `succCreate()`: đặt tên, chọn tóc, da (`save.succ`). Hoặc CHƠI LẠI TỪ ĐẦU (giữ cấp & kỹ năng người cũ, `save.pkeep`).
    - Cựu HS gặp ngoài phố (`alumChat`) giờ kể thêm 1 tin về một trường ngoài (trùm, phó thủ lĩnh, đang thân hay đang thù).
    - Tên nhân vật trên giao diện: chữ "Phong" trong DOM được đổi thành tên người kế vị bằng MutationObserver (trừ "Cuồng Phong Cước"); tên người cũ cố ý viết `rawName()` để không bị đổi. Mã nội bộ vẫn là `'phong'`.
    - Save cũ (năm 2 trở đi, chưa có `homeK`): tự xếp Phong vào 12D, lứa 10D cũ sang 11D.

71. **Phe theo khối – mỗi khối một trùm (Hội Võ / Băng Quậy / Thượng Lưu giữ nguyên làm nhóm nhỏ bên trong)**
    - Trùm khối = đầu gấu chưa theo phe mạnh nhất khối (`gbScore`: sức mạnh lớp × cấp × chỉ số kiểu đánh). Năm đầu: khối 10 Lâm "Lì" (10D), khối 11 Cường "Bầy Đàn" (11C), khối 12 Sơn "Núi" (12B). `save.gb[khối] = { id, y, done }`; mỗi đầu tuần `gbTick()` xét lại, lớp mạnh hơn giành ghế (có tin).
    - Khoá: chưa hạ trùm khối của nhân vật chính (`homeGr()`) thì các lớp khối khác bị khoá (`gbLock` trong `classState`, lời nhắc ở `doorPrompt`). Trùm khối đánh được ngay.
    - Trận trùm khối (`battle.gb`): quân ×1,3, các lớp chưa theo phe cùng khối kéo tới trợ chiến (`gbHelp` → `battle.helpers`, tối đa 3 đầu gấu + lính của họ).
    - Hạ trùm khối (`finishBattle`): trùm thành tướng (thu phục lớp như thường), `done = 1` cho năm đó, và:
      - cờ PHE PHONG trên mái dãy nhà khối đó (`GB_FLAG`, `updateDecor`);
      - khối đó thôi gây sự: đầu gấu đi dạo không khích, không đánh lén; kế hoạch đánh lớp của họ bị huỷ;
      - các lớp còn lại trong khối: quân −25%, đầu gấu −15%;
      - mỗi ngày nộp 1 lính (`gbDaily`, cận vệ đầy thì sang đội tướng);
      - đặc quyền (`gbPerk`): khối 10 +2 lính ra sân mỗi trận, khối 11 +1 phó tướng ra sân đầu trận, khối 12 tướng +20% kinh nghiệm.
    - Sang năm mới (`y` đổi) trùm khối chọn lại từ đầu. `yearInfo` có dòng tóm tắt phe khối (`gbInfo`).

72. **Khối mình: thu phục lớp rồi đánh trùm khối · Khối khác: chỉ KHỐI ĐẤU KHỐI (sửa mục 71)**
    - Khối của nhân vật chính: các lớp đánh lẻ như thường; trùm khối khoá (`gbHomeLock`) tới khi thu phục ít nhất 1 lớp cùng khối. Trận trùm khối giữ như mục 71 (cả khối trợ chiến).
    - Khối khác (sau khi hạ trùm khối mình): bấm cửa lớp → `gwMenu`:
      - ⚔ KHỐI ĐẤU KHỐI: `gwCls(g)` là lớp giả (`id 'KHỐI g'`, `gw`, `gwBoss`) đánh giữa sân (`place` GIỮA SÂN). Mọi đầu gấu còn lại trong khối trợ chiến (`helpers`), quân ×1,6, trùm khối ra cuối. Thắng → `gwWin`: cả khối về phe một lượt + đặc quyền khối.
      - 🥊 Gây sự nhỏ: đánh lớp đó nhưng không thu phục (`battle.spar`, `first = false`, quân ×0,6). Thắng thì `save.gwHit[g]` +1 (tối đa 3/năm): trận khối đấu khối −10% quân và trùm −5% máu mỗi lần.
    - 10D vào Băng Quậy, 12D vào Hội Thượng Lưu; `relOf` chịu được lớp không thuộc hội (trước đó tin đồn đánh lớp có thể lỗi khi người đánh là 10D/12D).

73. **Đầu gấu khối khác vẫn ra sân: xích mích, nể mặt, trò chuyện**
    - `spawnRoamers`: đầu gấu các lớp khối khác vẫn đi dạo ngoài sân kể cả khi khối đó đang khoá (`gbLock`).
    - Xích mích = trận nhỏ 'ambush' có `battle.xm` (với lớp `gbOther`): hoặc họ đánh lén như cũ, hoặc Phong bấm J → GÂY SỰ ngay tại chỗ.
      - Thắng: +40 kinh nghiệm, người đó nể Phong (`save.resp[tên đầu gấu]`, theo người nên lên lớp vẫn nhớ). Lần sau họ đi dạo với nhãn "nể Phong", không khích, không đánh lén.
      - Thua: danh tiếng −10.
    - Đầu gấu đã nể: bấm J → `respMenu`, chỉ trò chuyện. Mỗi ngày một lần có tin (trùm khối khác, trường ngoài) hoặc 40% ném cho 1 đồ ăn (`save.respDay`).
    - Không ảnh hưởng tới trận khối đấu khối.

74. **Lính có tên · Đối thủ truyền kiếp · Lưu bút + album · Xuất thân người kế vị**
    - Lính có tên: `onDeath` đếm số địch mỗi lính hạ (`f.kills`). Trận lớn thắng (`afterMain` → `starSoldier`): lính hạ nhiều nhất (≥2) được đặt tên (`s.n`, `SOLD_NAMES`), cộng lần nổi bật `s.m`. Đủ 5 lần thì lên phó tướng (`s.lt`): ra trận khoẻ gấp 1,8, nhãn "🎖 Phó tướng …". Ở đội lớp thì người này thay một phó tướng không tên (`ltNamed` trong `ltPool`), vẫn tối đa 20 người. Menu đội hiện danh sách người có tên (`sqNamed`). Nằm y tế như lính thường.
    - Đối thủ truyền kiếp (`save.nem`, `nemGet`): đầu năm chọn trùm một trường ngoài. Gặp ngoài phố (`NEM_AT`) ở tuần 2, 7, 13, 19 (`NEM_W`); bấm J → thoại theo lần (`NEM_TALK`) rồi tay đôi 'rival' có `nem` (mỗi lần máu/sức +20%/+10%, năm sau thêm nữa). `nemEnd`: lần cuối thắng thì kết bạn (trường đó +20 thân tình); thua thì `carry` – năm sau hắn quay lại, mạnh hơn.
    - Album: `snap(cap)` chụp màn hình (320px JPEG) khi thắng trận lớn lần đầu (thu phục lớp, trùm khối, khối đấu khối, chung kết, Long, hạ trùm trường ngoài, kết thúc ân oán). Lưu ở localStorage riêng `truongloan_album`, tối đa 12 ảnh. Xem: 🕒 thời gian → 📷 ALBUM (`albumView`).
    - Lưu bút cuối năm (`luuBut`, gọi trong `yearEnd`): số liệu năm (so với `save.ys` đầu năm), mỗi tướng viết một câu theo độ thân (`LB_HI/MID/LO`, không trùng câu), kèm ảnh trong năm. Nếu nhân vật chính tốt nghiệp thì lưu bút hiện trước, đóng lại mới tới lễ tốt nghiệp.
    - Xuất thân người kế vị (`ORIGINS`, chọn trong `succCreate`, `orgIs`):
      - Con nhà võ: có sẵn kỹ năng Vững tấn (không tốn điểm), máu +15%.
      - Dân chuyên: kinh nghiệm +15%, biết điểm yếu đầu gấu như có thư viện.
      - Đàn em cũ của Phong: một đầu gấu khối 11–12 nể sẵn, hay kể chuyện người cũ (`RESP_EM`).
      - Ma mới chuyển trường: danh tiếng tăng gấp rưỡi.

## 75. Trùm cuối GDTX + liên minh + trận lớn hoành tráng
- **Cầu Sắt thành trường thường thứ 4** trong `CAMP` (3 phó thủ lĩnh Tấn/Lực/Toàn, đường riêng `ROADS` k:3 ở x −11, ngõ đánh úp [−18, 40]). Danh hiệu thứ 4: "Minh chủ bốn trường".
- **Trùm cuối `CAMP_FIN` = Trung tâm GDTX Quận** (trùm Hổ "Sẹo", kiểu `vet` – đỡ/phản/ném phấn, cầm gậy không gãy), bên kia đường tàu. Có 4 tướng `CAMP_FIN.gens`, khung cảnh bãi phế liệu `gd`, đồng phục riêng.
- **Liên minh:** hạ xong một trường chỉ là "đã hàng" (thân tình tối thiểu 40). `allyMenu(k)` (bấm trường đã hàng ở menu Ra phố hoặc ở đầu đường):
  - Sang thăm +6 thân tình, hoặc mang 1 trà sữa/bánh mì +12. Mỗi trường 1 lần/ngày (`save.visit`).
  - Thân tình ≥ `ALLY_AM` (60) thì mời được: `allyJoin` ghi `save.alli`, kèm ảnh album và tin.
  - Chỉ trường trong liên minh (`allied`) mới kéo quân đánh cùng (`outAllies`). Trận thường lấy 2 trường, trận cuối lấy tất cả.
  - Mở trận cuối: `finOpen()` = hạ đủ 4 trường + ≥ `FIN_NEED` (3) trường liên minh.
  - Cuối năm, trường bị reset thì mất liên minh.
- **Trận cuối:**
  - Quân ×2,4 so với trận ngoài thường; đàn em GDTX 55% cầm gậy (`forceW` – vũ khí vẫn tắt với người chơi, gậy rơi không để lại), 15% ném phấn.
  - `finWave(dt)`: mỗi phần tư quân bị hạ thì một tướng GDTX (cầm gậy) dẫn đợt mới tràn vào, kèm +3 đàn em, cách nhau ≥ 9 giây. Hết quân thì trùm ra tay đôi (`tdEnd`).
- **Mở màn trận lớn** (`battle.grand`: trận cuối / trận khối / chiếm sân–nhà chính trường ngoài / trường ngoài đánh vào cổng):
  - `openT` 5,6 giây. Dòng tên trận chạy ngang màn hình (`crawl`), rồi `grandOpen`/`grandStep` cho tướng hai bên hô khẩu hiệu theo lịch.
  - Cuối cùng người chơi hô "ANH EM! XÔNG LÊN!".
- **Bản đồ rộng hơn:**
  - Trường ngoài: cổng 17×8, sân 18,5×12, nhà chính 16×9, sân GDTX 18,8×14,5. Trận khối giữa sân 15×10.
  - `bp()` giãn đội hình theo cỡ bãi (chỉ khi bãi rộng hơn 16×9, các bãi cũ không đổi).
- **Save cũ (`v75`):** trường đã hàng coi như đã vào liên minh. Ai đã thắng Cầu Sắt (campFin cũ) thì Cầu Sắt thành trường đã hàng và vào liên minh (thân tình 60), `campFin` về 0 để còn đánh GDTX.

## 76. Bỏ "đi mời liên minh" → biến cố GDTX đánh úp
- Bỏ hẳn ở mục 75: mời liên minh, sang thăm, tặng quà, điều kiện thân tình 60. Trường đã hàng lại là đồng minh như cũ (`allied = campDone`).
- `save.gdx` = { at, hint, hit, rec, hurt, inj, sch }.
  - `gdxTick` (gắn vào dayTick): ghi ngày hạ trường thứ 4. 2 ngày trước biến cố có tin đồn GDTX tụ tập.
  - Đủ `GDX_W` (7) ngày thì `gdxDue()`: vào sân trường là chạy `gdxStart` (gọi từ cuối `enterHub`).
- `gdxStart`:
  - Hậu quả: 75% lính nằm y tế `GDX_REC` (3) ngày, 60% tướng bị thương nặng 3 ngày, các lớp −10 trung thành.
  - Cảnh kể: Phong về quê ăn giỗ, 23 cuộc gọi nhỡ, đàn em gọi cầu cứu.
  - Phong lao về: trận hub `'gdx'` giữa sân với 8 tàn quân GDTX cầm gậy và tướng Đen "Gậy Gộc" (`GDX_CLS`).
  - `gdxEnd`: trường tan hoang, danh tiếng −30 (hiện −25 vì cộng +5 khi thắng), cả 4 trường cũng bị đánh tan, ảnh album.
- `gdxWreck`: chữ "GDTX" sơn dưới sân, bàn ghế lật, kính vỡ, gậy gãy. Hiện từ khi `hit` tới khi thắng trận cuối (`campFin`).
- Hồi sức xong (ngày `rec`): `gdxAllies` cho trùm 4 trường tự kéo tới cổng xin đánh cùng → `sch=1`.
  - `finOpen()` = đủ 4 trường + `sch`. Trận cuối là "phản công", cả 4 trường cùng ra quân.
- Cuối năm `save.gdx = {}`.

## 77. Phong về đúng lúc học sinh nằm la liệt
- `Fighter.lie`: nằm yên ở trạng thái `down` (không đứng dậy, không chết). `lieDown(x, z, look, lbl)` và `gdxBodies(cx, cz, n, rx, rz)` rải đàn em nằm quanh sân, vài người có nhãn "🤕 đàn em" và rên (`GDX_MOAN`).
- Trận `'gdx'`: 16 học sinh nằm la liệt quanh vòng đánh, kèm cảnh đổ nát (`gdxWreck(true)`). Lời dẫn: "cả sân là học sinh nằm la liệt…".
- Các ngày hồi sức (trước khi các trường tìm tới): sân trường còn thương binh nằm, ngày bị đánh 18 người, các ngày sau 9 người.

## 78. Cảnh phim sau vụ GDTX: về trường → hồi tưởng của Kính → cõng Kính lên y tế
- Bỏ trận Phong đánh tàn quân (nhánh `'gdx'` vẫn còn trong code nhưng không dùng nữa). GDTX đã đi hết trước khi Phong về.
- Khung cảnh phim:
  - `cineCard(lines, hold, mid, done)`: màn đen, chữ hiện dần.
  - `letterbox(on)`: dải đen trên dưới.
  - `cs`: cảnh đang chạy, gồm `'run'`, `'glide'`, `'carry'`. `csInput()` thay phím bấm, `csStep()` chạy kịch bản, `csPost()` đặt Kính trên lưng. Camera theo `cs.cam` nếu có.
- Diễn biến:
  1. Điện thoại cầu cứu, rồi màn "MỘT TIẾNG SAU".
  2. Phong tự chạy từ ngõ chợ về. 5 xe máy GDTX (`mkBike`) rú ga chạy ngang qua, Phong khựng lại nhìn.
  3. Tới cổng, camera lướt chậm 7,5 giây qua sân đầy người nằm (`gdxScene`: khoảng 48 người khắp trường) rồi dừng ở Kính.
  4. `gdxTell`: Kính kể dở, rồi màn "HỒI TƯỞNG · Mười giờ sáng".
  5. Trận hub `'flash'`: người chơi điều khiển Kính giữ cổng cùng 8 đàn em, hình ngả màu cũ (`sepia`). Quân GDTX tràn vào không dứt (`flashStep`, luôn khoảng 12 tên), Đen "Gậy Gộc" (máu ×5) bước qua cổng ở giây 9. Tới giây 42 thì "một gậy từ phía sau" cho gục hẳn, nên chắc chắn thua.
  6. `flashEnd`: về hiện tại, Kính kể nốt (lời nhắn của Hổ "Sẹo").
  7. Phong cõng Kính (`cs.k = 'carry'`) tự đi tới phòng y tế (−6,9; 17,6), màn đen "Phòng y tế chật kín…", rồi bảng tổng kết thiệt hại (`gdxAfter`).
- Trong lúc có cảnh (`save.gdx.scene`): không có học sinh đi lại, không có đầu gấu gây sự, không bị chặn đòi khu.

## 79. Vai Bão, tướng thua trong vụ tập kích, buổi họp sân thượng
- **Sửa lỗi từ mục 76:** hàm `allyTroops` bị xoá nhầm, làm lỗi trận ngoài trường có trường đồng minh và trận cuối. Đã đặt lại hàm ngay trên `allyMember`.
- **Bão là nạn nhân cũ của GDTX:**
  - Chuyện ở bài 2: năm lớp 12 Bão bị băng GDTX của Hổ "Sẹo" phục trong hẻm. Trận "một chọi mười" trong hẻm giờ là quân GDTX.
  - Tới buổi họp sân thượng Bão xuất hiện và chỉ điểm yếu 4 tướng GDTX cùng lối tắt qua đường tàu (`save.gdx.bao`).
  - Trận cuối: Bão ra trận cùng phe mình (`battle.baoF`, hô "Mười năm rồi, Hổ Sẹo"), tướng GDTX yếu đi 15%.
- **Tướng nào cũng bị thương** (`G.injId`):
  - 3 tướng cấp cao nhất (trừ Kính) bị nhẹ 2 ngày (`G.meet`), số còn lại nặng 3 ngày.
  - Trong hồi tưởng, tối đa 4 tướng cùng Kính giữ cổng. Thông báo "X GỤC!" từng người. Thêm tướng GDTX vào ở giây 9, 17 và 26; sau giây 30 tướng phe mình lần lượt bị hạ.
  - Lúc Phong về, các tướng nằm trong sân có tên (`gdxH`). Lại gần bấm J nghe mỗi người một câu (`GDX_HL`).
- **Họp sân thượng `gdxMeet`** (ngày sau vụ tập kích, tự chạy khi vào trường, `gdxMeetDue`):
  - Màn đen "CHIỀU HÔM SAU – Sân thượng", khung phim. Các tướng bị nhẹ đứng băng bó (thiếu người thì lấy thêm, Kính sau cùng).
  - Ba ý kiến: đòi đánh ngay, muốn bỏ, trách Phong vắng mặt.
  - Phong chọn nhận lỗi / hứa trả thù / giữ bình tĩnh (`gdxMeetPick`), mỗi cách làm trung thành từng người lên xuống khác nhau.
  - Bão bước lên kể chuyện cũ và đưa kế hoạch → `save.gdx.met`. Sau đó vẫn là các trường tự tìm tới vào ngày `rec`.

## 80. Trùm các trường lên sân thượng, mỗi trường một việc, tập hợp quân trước cổng
- **Họp sân thượng:** tướng cãi nhau → Phong chọn cách nói → Bão bước lên (có hình trên sân thượng) → `gdxBosses(k, done)`.
  - Trùm từng trường đồng minh lần lượt lên, mỗi người kèm 2 tướng mạnh nhất (`gOf(S, 2)`, `gOf(S, 1)`). Ba người đứng thành hàng phía sau.
  - Trùm trường có thân tình thấp nhất ngần ngại, nói mát ("mới đây mày còn đạp cổng…") rồi mới đồng ý. Các trùm khác ủng hộ ngay.
  - Mỗi trùm nhận một việc, lưu vào `save.gdx.roles`. 2 tướng mỗi người nói một câu (dùng tạm speaker `SPK.g1`/`SPK.g2`).
- **`GDX_ROLE` – việc của từng trường** (`gdxRole(tên)` = có trong roles và trường vẫn đã hàng):
  - **Bến Sông chặn đường rút:** quân GDTX ×0,88.
  - **Kỹ Thuật phá bẫy:** sân GDTX không còn thùng/pallet và vũng trơn. `outPaint` giờ bật lại `d.g.visible` cho các trận khác.
  - **Thiết Lĩnh đi đầu hàng khiên:** quân mình (trừ người chơi, ra sân lúc đầu) +25% máu.
  - **Cầu Sắt dẫn lối tắt:** đợt quân GDTX đầu tiên không cầm gậy (`battle.surp`).
  - Trong trận hiện lần lượt thông báo từng việc, sau phần mở màn.
- **Trận cuối:** mỗi trường ra trận với trùm + đúng 2 tướng có tên, thay 2 "Phó tướng" không tên. Tiêu đề màn chọn đội: "PHẢN CÔNG – …".
- **`gdxAllies` (ngày hồi sức xong) thành cảnh tập hợp quân:**
  - Màn đen "NGÀY THỨ BA", rồi phố trước cổng kín quân 4 trường: mỗi trường 9 đàn em + trùm + 2 tướng có tên, có cả Bão.
  - Mỗi trùm báo "việc … xong rồi". Phong hô "XUẤT QUÂN!" → `sch = 1` → mở màn chọn đội trận cuối.
  - `save.gdx.scene = 2` trong lúc diễn, tải lại trang giữa chừng thì tự xoá cờ và cảnh chạy lại.

## 81. Đường trước cổng 2 làn, trận GDTX 5 màn, hồi sinh "lì lợm"
- **Đường trước cổng Hắc Long:**
  - Lòng đường 2 làn rộng 7,4m (z 22,6–30), có vạch giữa, vạch mép, vạch sang đường trước cổng. Vỉa hè hai bên, cột đèn, trạm xe buýt.
  - Dãy quán (chè, net) lùi về z 33,6, `shopFront` z 31,2. Lối đi phía trước cổng trong `HUB_RECTS` tới z 31,6.
  - Cả khu phố phía nam lùi `SZ = 5`: `buildStreet` vẽ vào group con dời z, collider cộng SZ. Cũng cộng SZ cho `STREET_RECTS`, `ROADS`, `NEM_AT`, `ALUM_AT` và chỗ đánh úp.
  - Trận ngoài phố (`startHubFight` có z > 21) và chỗ đánh "12C" lấy hết bề rộng đường. Cảnh Phong chạy về, đoàn xe GDTX và tập hợp quân (15 đàn em mỗi trường) đã chỉnh theo đường mới.
- **Trận GDTX 5 màn** (`finCls(st)`, `GDX_ST`, `GDX_STAY`; tiến độ lưu ở `save.gdx.st`):
  1. Đường tàu (theme `cs`), tướng Đen. Tàu chạy qua mỗi 20–28 giây (`tauStep`, `OUTW.train`), có báo trước 3 giây, ai đứng trên ray cũng bị húc ngã.
  2. Gầm cầu / bãi phế liệu (theme `gd`), tướng Tùng.
  3. Sân trung tâm GDTX, tướng Lộc.
  4. Nhà chính / hành lang (theme mới `hl`), tướng Khánh.
  5. Sân thượng GDTX (world `ROOF`): tay đôi với Hổ "Sẹo". Dưới 50% máu thì Hổ rút gậy sắt, mạnh hơn (`battle.hoP2`).
  - Mỗi màn 1–4: hạ hết quân thì tướng ra mặt, hạ tướng là qua màn → `gdxStageWin`.
    - Trùm trường tương ứng (Cầu Sắt → Kỹ Thuật → Bến Sông → Thiết Lĩnh) ở lại chặn, có lời thoại và màn đen sang màn mới.
    - Trường đó không đi màn sau (lọc trong `outAllies`), nên quân mình mỏng dần.
  - Việc của từng trường (`GDX_ROLE`) giờ chỉ có tác dụng ở màn của trường đó.
  - Máu: sang màn mới Phong được +30% (`save.gdx.php`). Thua thì lần sau đánh lại từ màn đang thua, đầy máu. Quân mỗi màn ×1,15 (trước là ×2,4 cho cả trận).
  - Bỏ `finWave` (tướng kéo tới từng đợt); hàm vẫn còn nhưng không dùng.
- **Lì lợm** (`gritUp`, `gritLose`, `gritRetry`, `lastStart`):
  - Áp dụng mọi trận, kể cả lúc tay đôi hết máu.
  - Phong gục lần đầu: gượng dậy đầy máu, nộ ≥ 50, đẩy lùi kẻ đứng sát.
  - Gục lần hai: menu "THỬ LẠI" (đánh lại đúng trận/màn đó, không mất buổi) hoặc "CHỊU THUA".
  - Không áp dụng: hồi tưởng của Kính (`flash`), đấu tập (`spar`, `battle.spar`), võ đường, màn tập, tập bao cát.

## 82. Bỏ tàu chạy qua, thêm màn hình QUÂN SỐ
- **Bỏ tàu ở màn đường tàu** của trận GDTX: gỡ `tauStep`, `OUTW.train`, `battle.tau`.
- **QUÂN SỐ:** phím B, hoặc nút "🩺 QUÂN SỐ (B)" dưới nút nhạc (chỉ hiện khi đi dạo trường). B hoặc Esc để đóng.
  - Hàm: `openArmy`, `closeArmy`, `armyDraw`, `armyAct`. Overlay `#army` tạo bằng JS, mode `'army'`.
- **Thông tin, mỗi thẻ một người:** Phong (cận vệ) và từng tướng trong `roster()`.
  - Sức khoẻ: khoẻ / thương nhẹ / thương nặng, còn mấy ngày, có ra trận được không.
  - Lính: số sẵn sàng / tổng / tối đa, số lính ★★ và ★, số nằm y tế (lâu nhất mấy ngày), phó tướng nằm y tế.
  - Cấp và thanh kinh nghiệm, tim tình thân, trung thành lớp.
  - Thù oán (sổ thù), và dòng mệt khi phe của tướng đó đang mệt (`save.tired`).
  - Dòng tóm tắt ở đầu: tổng số tướng và lính, số lượt còn lại trong ngày.
- **Hành động:**
  - 💊 **Chữa nhanh**, 2 lượt/ngày, không tốn buổi. Mỗi lượt chữa khỏi 1 tướng, hoặc toàn bộ lính và phó tướng của 1 tướng.
  - 💬 **Động viên**, 1 tướng/ngày (tướng nào cũng được): +1 tim, +3 trung thành lớp, tướng nói 1 câu.
  - Lượt trong ngày lưu ở `save.army = { d, heal, cheer }`, có trong phần nạp save.
  - Phòng y tế vẫn giữ nút "trông 1 buổi chữa hết".

## 83. Dễ thấy Phong: vòng sáng dưới chân + phóng to/thu nhỏ camera
- **Vòng sáng (`meRing`, `meStep`):**
  - Vòng vàng nhấp nháy dưới chân Phong, nằm thẳng trong `scene` nên hiện ở mọi world, cả trong trận lẫn khi đi dạo.
  - `depthTest: false`: người khác hay vật cản đứng đè lên thì vẫn thấy vòng.
  - Ẩn khi: màn tiêu đề, màn kết, cảnh camera lướt, hoặc Phong đã gục.
- **Zoom (`camZoom`, `zoomBy`):**
  - Mức 0,6–1,6, nhân vào độ cao và khoảng lùi của camera trong `updateCamera`. Lưu ở `localStorage.bvZoom`.
  - Điều khiển: phím `+`/`=` phóng to, `-` thu nhỏ; con lăn chuột; nút ＋/－ ở mép trái màn hình (`#zoomBtns`).

## 84. Sửa lag: nút PHE và nhiệm vụ lớp nhờ
- **Nút PHE (đỏ, góc phải trên):** `openBoard` vẫn gọi `fundIncome()`, hàm đã bị xoá khi bỏ quỹ tiền.
  - Lỗi xảy ra sau khi đã đặt `mode = 'board'` nhưng trước khi hiện bảng, nên game kẹt (không hiện gì, không điều khiển được).
  - Sửa: bỏ đoạn "(mỗi trận thắng thu ~…)". Đã rà cả file, không còn lời gọi hàm nào khác bị thiếu.
- **Nhiệm vụ lớp nhờ (`creqStart`, nhận trong căn cứ lớp):**
  - Lỗi cũ: trận diễn ra ngay trong world căn cứ (ARENA) và `baseCls` không bị xoá.
  - Hậu quả: về sân rồi, lần đầu đóng một menu bất kỳ thì `closeMenu` đưa mode về `'base'`. Giữa sân trường chạy `stepBase`: người xung quanh đứng im, cửa và các chỗ tương tác không chạy, cảm giác như lag hoặc kẹt.
  - Sửa:
    - `creqStart` ra khỏi căn cứ (`enterHub`) trước khi giao việc.
    - `enterHub` luôn đặt `baseCls = null`.
    - `startHubFight` tự chuyển sang world HUB nếu đang ở world khác (trừ `bao4` đánh trên sân thượng).

## 85. Sửa lỗi 10D · giao việc lớp nhờ cho tướng · bỏ chỉ số trung thành
- Lỗi 10D: bảng TRAIN thiếu 10D/12D → thêm '10D' Tập chịu đòn (+3% phòng thủ Phong/cấp), '12D' Bày mưu chơi xỏ (+2% sức đánh cả phe/cấp) trong `teamBonus`.
- Bỏ trung thành của lớp: `loyalOf(id)` giờ suy ra từ tim (`20 + 16*bondOf`), `addLoyal(id,d)` dồn điểm vào `save.bondP` (đủ +20 → +1 tim, −20 → −1 tim). Bỏ cơ chế lính bỏ đội/mất lớp khi trung thành thấp. Mọi chữ hiện tim (`loyalTxt`). Trung thành của phe chư hầu (`vlOf`) vẫn giữ.
- Việc lớp nhờ (`creqStart`): menu PHONG TỰ ĐI / Giao <tướng> (`creqCan`) / ĐỂ SAU. Giao tướng → `save.creqJob`, tướng đó không ra trận hôm đó (`heroFit`), sáng hôm sau `clsTick` báo kết quả, luôn thành công.
- Thưởng `creqReward`: kinh nghiệm cho người làm (Phong 20 / tướng 35, lính theo tướng +1), +1 tim tướng lớp nhờ, lớp gửi thêm 1 lính, danh tiếng +5.

## 86. Báo cáo ngày mới + VIỆC HÔM NAY
- `endDay` mở `openRep(title, txt)` thay khung menu (useSlot cũng vậy). Phím L / nút `#todoBtn` mở lại bản tin hôm nay (`save.rep`), mode `'rep'`, đóng bằng L/Esc (`closeRep`).
- Hàng chỉ số `repStats()` (lớp phe mình, tướng ra trận được, lính sẵn sàng, đồ ăn, danh tiếng) kèm ▲▼ so với sáng hôm trước (`save.rep.base`).
- `repTasks()` tính việc từ tình hình: lớp bị đánh/bị chiếm, giặc tới cổng, việc lớp nhờ (tự đi / giao nhanh 3 tướng qua `creqGive` / chọn tướng khác), phân xử, học sinh bị bắt nạt, giúp phe khác, thương binh, sổ thù, nội gián, liên hoan chủ nhật. Sắp theo độ gấp (u3 đỏ nháy, u2 cam). Việc đã thấy trong ngày mà biến mất → hiện ✔ xong (`save.repSeen`).
- Bản tin tách theo emoji đầu câu thành thẻ nhóm `REP_CAT` (Trận & phe / Quân số / Các lớp / Tin mật / Khác), tin nguy hiểm (`REP_HOT`) tô đỏ lên đầu. Đã thêm emoji cho mấy tin thiếu (😞 ⚖ 📢 🛡). Lớp CSS thẻ tin là `.ncard` (tránh trùng `.card` toàn cục).

## 87. Đánh theo màn, tướng ở lại giữ cửa
- Trường ngoài: bấm XUẤT QUÂN là đánh liền các màn còn lại (phá cổng → chiếm sân → nhà chính → tay đôi trùm). `finishBattle` thắng màn chưa cuối → `chainWin()`: lưu `save.camp`, chọn tướng còn trên sân máu thấp nhất ở lại (`chainStay`), thoại + cineCard, `startBattle` màn sau. Cả chuyến chỉ tốn 1 buổi (passSlot ở màn cuối).
- Lớp trong trường (chưa thu phục, `chainOk`): khối 10–11 đánh 2 màn (hành lang → trong lớp), khối 12 và Long 3 màn (cầu thang → hành lang → trong lớp). Màn phụ do `clsStage(c, st)` dựng trên sân HUB (place), trùm màn là "Chốt chặn/Đàn anh <lớp>", ít quân (`qMul`). Tiến độ lưu `save.chain = {k, st}`; thua thì lần sau đánh tiếp từ màn đó. `selGo` gọi `chainFirst(selCls)`.
- `teamNow()` = đội hình trừ người đang giữ cửa (dùng trong `startBattle`, `sqPlan`). Không còn ai để lại → màn sau `noGuard`: +25% quân địch và địch tạt sườn.
- Giữa màn: máu Phong giữ lại +30% (`chainAcc.php`). Thương binh, kinh nghiệm lính, danh tiếng các màn gộp vào trận cuối (`chainEnd`). Thắng cả chuyến thì người giữ cửa +30 kinh nghiệm, +1 tim (ghi vào bản tin qua `dayNote`).
- Đánh úp phó thủ lĩnh: không còn bỏ qua bước; màn đó vắng hắn (`away`, trùm màn là "Đàn anh <trường>", ít quân). `campNext` giờ luôn là màn kế tiếp.

## 88. Chinh phục trường khác chỉ quân trường mình
- `startBattle` trận trường ngoài: chỉ `invMobilize()` (Long + các phe trong trường); `outAllies()` chỉ còn ở trận GDTX (`c.fin`), giữ trường (`c.inv`) và đánh úp phó thủ lĩnh (`outAllies(1)`: 1 trường).
- `streetAllies(kind, cx, cz, street)` cuối `startHubFight`: đánh nhau ngoài phố với trường ngoài (hẻm, phố, việc nhờ, hộ tống, bắt nạt) – 60% một trường đồng minh thân nhất nhảy vào sau 3,5 giây (trùm + tối đa 3 đàn em), thắng thì tình thân +5 (`finishHubFight`).
- `rivalAmb`: 40% trường đồng minh chạy tới cứu tướng bị đánh úp (+20% cơ hội thắng, tình thân +3).
- Tình thân trường đồng minh giờ chỉ tăng ở các trận họ giúp. Đã sửa chữ ở menu Ra phố, màn chọn đội, kết quả hạ trường.

## 89. Quy mô trận, bản đồ, mục tiêu riêng từng màn
- `tierQ(c)`: tổng địch theo bậc – màn phụ lớp (hành lang/cầu thang) 15–20 · trong lớp 30–45 (theo khối) · trường ngoài cổng 55 / sân 85 / nhà chính 65 (+ theo trường) · GDTX 90–118. Trận khác (giữ lớp, giữ trường, khối, Long, chung kết) giữ công thức cũ. Đã bỏ `qMul` của màn phụ (bậc đã tính).
- Quân ta: `START_FIELD` 10 → 16 (đủ lính thì ~26 người trên sân), `fieldCap` lớp học 50 → 64. `enemyCap` thêm giới hạn theo diện tích (~8 m²/người, tối thiểu 8 địch) cho mọi bản đồ trừ lớp học.
- Bản đồ: màn phụ lớp nới ~40% (hành lang 22×14 / 28×16, cầu thang 26×16); trường ngoài cổng 39×11 (hẹp dài), sân 39×31 (rộng nhất), nhà chính 28×16; hẻm 4 → 6,4 m.
- `stageGoal(c)` + `battle.goal`: cổng `gate` (100 giây, quá giờ +12 địch, sĩ khí −15) · sân `wave` (3 đợt, mỗi đợt `per` người, hết đợt nghỉ 4 giây, banner ĐỢT i/3) · nhà chính `stair` (2 phó tướng chặn từ đầu, trùm chỉ ra khi cả hai gục; không có 2 phó tướng giữa trận) · cầu thang lớp: 45% đàn em ném phấn. Dòng lệnh trận hiện ⏱/🌊/🛡.

## 90. Độ đông trận (ĐÔNG / VỪA / GỌN), đội tướng to hơn, tỉ lệ quân tuỳ trận
- `CROWD` + `crowdK` (localStorage `bvCrowd`, máy cảm ứng mặc định GỌN, còn lại VỪA), nút `#crowdBtn` dưới nút zoom bấm để đổi (áp dụng từ trận sau). ĐÔNG: tối đa 150 người, 26 lính ra sân đầu, địch ×1,4, 6 m²/người · VỪA: 100, 18, ×1,1, 7,5 m² · GỌN: 50, 10, ×0,8, 10 m². `fieldCap` lớp học = 75% mức đó. Bỏ hằng `START_FIELD`.
- Tỉ lệ trên sân (`enemyCap`): đánh lớp/màn phụ lớp 0,8 địch mỗi người ta · trường ngoài 1:1 · GDTX 2:1 · trận khác 1,1.
- Hỗn chiến: đàn em thường (không phải phó tướng/trùm) máu ×0,85 – `spawnMember` bọc `spawnMember0`.
- Đội tướng to hơn: `sqCap` tướng 6 + 2/3 cấp (tối đa 20), Phong 6 + … (tối đa 12); đội mới: Phong 6, bạn cùng lớp 4, lớp mới vào phe 4.
- Đo (đủ lính): ĐÔNG ta 36 · địch trên sân 23–68 · GDTX ~128 địch cả màn; VỪA ta 28; GỌN ta 20.

## 91. Lính bám theo lỏng + đội hình cụm, bản đồ nhỏ trong trận, mục tiêu chính
- `formOff(f)`: trong trận, lính rảnh đứng thành vòng cung phía sau–hai bên người dẫn (tướng của đội; cận vệ và đồng minh theo Phong), 5 người một hàng, cách 1,6–2,2 m + 1,15 m mỗi hàng, xoay theo hướng người dẫn. `f.fi` = số thứ tự trong đội (gán ở `allyTargets`). Tướng đứng sát Phong (SLOTS ×0,8). Ngoài trận giữ `slotOff` cũ.
- `follow`: vùng đệm – chỉ đi khi lệch chỗ > 3 m, tới < 1,2 m hoặc bị chen 2,5 giây thì đứng yên (`f.flw`, `f.flwT`).
- `allyTargets`: lính chỉ nhận địch trong 11 m quanh người dẫn (tướng 14 m quanh Phong), trừ lệnh DỒN ĐẦU GẤU. Phong đi xa thì lính bỏ mục tiêu và theo.
- Đo: đứng yên lính cách người dẫn TB 2,5 m, xa nhất ~5 m (trước ~13 m); chỉ 2–3 người còn đi lại.
- `miniStep` vẽ `<canvas id="mini">` (góc phải, dưới số quân) mỗi 0,12 giây: xanh quân ta, đỏ địch, cam phó tướng, vàng trùm, trắng Phong.
- `mainGoal()` + `#goalBar` (dưới nút VỀ NHÀ, ngoài sân): giữ lớp đang bị đánh → giành lại → lớp chưa thu phục khối thấp nhất → Long → trường ngoài kế tiếp → GDTX. Bấm thì mũi tên vàng (`goalArrow`) chỉ hướng 12 giây, hiện số mét.

## 92. Màn đánh trường: cảnh phim máy quay, bối cảnh từng màn, cổng sắt phá được, sự kiện riêng mỗi trường
- Bộ máy cảnh phim `cinePlay(L, done, upd)`: mỗi góc máy `{ d, p, l, on, upd }` (p/l là [đầu, cuối] hoặc hàm(k) → V3, nội suy êm). `shotStep` chạy trong `updateCamera`, `shotEnd(skip)` trả lại mode cũ rồi gọi `done`. Bấm Space/Enter/Esc/J/E hoặc chạm màn hình để bỏ qua (sau 1 giây). Trong lúc quay `mode = 'cine'`: trận đứng yên, chỉ diễn viên được dắt đi; các hẹn giờ trong `stageGoal` chờ cảnh xong. `schStage(c)` = 4 màn đánh trường ngoài.
- 4 loại cảnh: (1) **Đường tới trường** (`roadCine`, màn 1, ~11,5 giây): cả đội đi dọc phố từ x−24, dân phố chạy dạt, góc thấp từ trong cổng nhìn ra, cần cẩu lên cao + chữ chạy tên trường. (2) **Camera lướt** (`introCine`, màn 2–3, ~11 giây): sau lưng Phong → lướt dọc hàng địch (địch hò hét) → lên cao. (3) **Tay đôi** (`duelCine`, màn 4): quay vòng quanh hai người, cận mặt trùm rồi Phong; chạy sau thẻ tên + thoại (`battle.cineAfter`, trong `endIntro`). (4) **Phó thủ lĩnh gục** (`ltDownCine`, trong `chainWin`): cận cảnh nằm gục, bò dậy chạy về nhà chính báo tin, cả đội giơ nắm đấm hô HẮC LONG. (5) **Trùm cúi đầu** (`bowCine`, đầu `finishBattle` màn 4, `battle.bowed`): trùm quỳ cúi đầu, đàn em đứng vòng quanh bỏ gậy cúi theo, cờ trường hạ xuống, cờ HẮC LONG kéo lên cột mới (`OUTW.hlPole`), ~15 giây. Diễn viên là bản sao phe 2 (bản gốc đã gục bị ẩn).
- Bối cảnh từng màn `buildStages` → `OUTW.stg[1..4]` (+ va chạm `OUTW.stgCol`), bật trong `outPaint` theo `c.step`: màn 1 hai cánh cổng sắt + vòm biển tên + chốt bảo vệ + xe máy đỗ ngoài phố; màn 2 bồn hoa, cột bóng rổ; màn 3 hai hàng cột hành lang (x ±6) + bậc cầu thang; màn 4 vạch vôi sân bóng, khung thành; đàn em đứng vòng xem (`specRing`). Tường rào phía nam nay có va chạm.
- Điểm nhấn từng trường (thêm vào `buildThemes`): Bến Sông thuyền kéo lên bờ, bờ kè đá, thùng nước; Kỹ Thuật mái răng cưa trên dãy đông, cần cẩu sau nhà chính, thùng dầu; Thiết Lĩnh ốp tường đá hai bên, đống đá, cổng màu thép sẫm; Cầu Sắt hai toa tàu bỏ gỉ trên đường ray (không có tàu chạy).
- Màn cổng: chỗ đánh đổi thành `[CỔNG …, 0, 16.6, 19.5, 8]` (quân ta ngoài phố, địch trong sân). `battle.gate = { hp 150 }`: quân ta đang ra đòn sát cánh cổng thì trừ máu (Phong 3,2/s, tướng 1,4, lính 0,7). Lính không có địch phía ngoài thì nhận "chỗ xô cổng" (`gate.slot`, mục tiêu giả). Địch trong sân 50% ném phấn qua rào, quân chờ chưa ra (`gup`). `gateFall`: gỡ va chạm cánh cổng, cảnh quay chậm 3 giây cổng đổ, rồi kẻ giữ cổng + 4 vệ sĩ ra mặt. Hẹn giờ 120 giây. Thoại mở màn 1 đổi cho hợp lúc cổng đã đổ.
- Sự kiện riêng (`schoolEv`, một lần mỗi màn 1–3, khi còn ≤ 60% quân chờ): Bến Sông nước tràn thêm 6 vũng trơn; Kỹ Thuật xe đẩy hàng lao ngang sân 2 lượt (vạch đỏ báo trước 1,6 giây, `cartStep`, ai dính bị hất ngã); Thiết Lĩnh 4 đàn em cầm khiên xếp hàng (đỡ 75%, máu ×1,5); Cầu Sắt 6 đứa mai phục nhảy ra từ hai toa tàu.
- Kiểm: bot103 chạy trọn 4 màn từng trường (cảnh phim → cổng đổ → phó thủ lĩnh gục → màn kế → sự kiện → tay đôi → cúi đầu → màn hình kết thúc), không lỗi trang.

## 93. Trận GDTX làm lại: cảnh phim, bối cảnh theo màn, mục tiêu riêng, chiêu tướng, Hổ 3 giai đoạn
- **Không khí theo màn** (`MOOD`, `moodSet`, mưa `rain`/`rainStep`): đường tàu chiều vàng → gầm cầu chạng vạng → sân trung tâm tối, lửa thùng phuy → hành lang đêm → sân thượng đêm mưa.
- **Bối cảnh riêng** (`buildGdx`, bật trong `outPaint` theo `c.gst`): đống tà vẹt có khe, cột tín hiệu (màn 1); mặt cầu, trụ, đèn vàng, tường tôn + 2 cánh rào tôn `OUTW.barL` (màn 2); xe cháy, 3 thùng phuy lửa, sơn xịt (màn 3); sơn xịt hành lang (màn 4). Sân thượng: `ROOF.gdG` (biển GDTX QUẬN, thùng phuy, song sắt, cột cờ), dựng bằng `roofPaint(fin)`.
- **Mục tiêu riêng** (`gdxGoal`, `goalHud`, `lineStep`/`capStep`/`chaseStep`):
  - Màn 1 `line`: phá 2 tuyến chặn, mỗi tuyến hạ đủ số quân rồi mới tới tướng.
  - Màn 2 `bar`: phá rào tôn. Dùng `battle.gate` tổng quát (có `L`, `hw`, `back`, `nm`, `cam`, `look`).
  - Màn 3 `cap`: chiếm 3 điểm; địch đứng trong vòng thì điểm bị giữ hoặc tụt. Đủ 3 điểm thì tướng ra mặt.
  - Màn 4 `chase`: tướng bỏ chạy qua 3 chốt.
- **4 tướng có chiêu, báo trước bằng vòng đỏ** (`SK`, `skWind`, `skTel`, `skHit`, `genStep`):
  - Đen: quét vòng.
  - Tùng: lao húc theo vạch.
  - Lộc: ném 3 chai.
  - Khánh: gọi đàn em vây (tối đa 3 lần).
- **Cảnh phim:**
  - `allianceCine`: liên minh tập hợp, đầu màn 1.
  - `stayCine`: trường ở lại dàn hàng chặn hậu, chạy sau thoại `gdxStageWin`.
  - `hoCine`: Hổ ra mặt dưới mưa.
  - `hoP2Cine`: còn 66% máu, Hổ rút gậy sắt.
  - `hoP3`: còn 33% máu, đàn em trèo lên; có `save.gdx.bao` thì Bão trèo lên chặn.
  - `gdxEndCine`: Hổ quỳ, đàn em bỏ gậy, cờ GDTX hạ, cờ Hắc Long + các trường đồng minh kéo lên, chữ "BÁ VƯƠNG CẢ QUẬN".
- Trong cảnh phim (`mode === 'cine'`) ẩn thanh máu và nhãn tên trên đầu. `startBattle` xoá dòng HUD mục tiêu cũ.
- Kiểm bằng bot: chạy đủ 5 màn (2 tuyến, rào đổ, chiếm 3 điểm, đuổi 3 chốt, Hổ P2/P3, cảnh kết tới màn hình end), không lỗi trang.

## 94. Thời gian theo sự kiện: 5 buổi, tốn theo quy mô, trường vắng ban đêm/cuối tuần, ánh sáng theo giờ
- **5 buổi/ngày:** `BUOI` thêm TỐI; chủ nhật dùng tên riêng `BUOI_CN`. Có thêm nửa buổi `save.hs`, HUD ghi "(cuối buổi)".
  - `slotStep` sang buổi kế, thứ 7 bỏ qua CHIỀU.
  - `passSlot(n)` tốn n buổi; `passHalf()` tốn nửa buổi.
  - `setTime(slot)` cho cốt truyện tự đặt giờ.
- **Tốn theo quy mô:**
  - Nói chuyện, mua đồ: không tốn.
  - Đánh trong sân (`finishHubFight`): nửa buổi.
  - Đánh lớp, việc lớn (`useSlot`): 1 buổi.
  - Đánh trường ngoài (`c.out` không phải amb/street, tính khi kết thúc chuyến): 2 buổi.
  - Trận GDTX: đặt giờ thành TỐI.
- **Trường vắng** (`closedNow()`: buổi TỐI, từ tan học thứ 7, cả chủ nhật):
  - Cửa lớp khoá (`doorPrompt`/`tryDoor`), trừ lớp phe mình, lớp đang bị đánh hoặc bị chiếm.
  - Không sinh học sinh, sinh hoạt sân, đầu gấu địch đi dạo, người giữ khu; không chặn khu.
  - Phòng hội đồng đóng. Vào sân hiện banner nhắc chỉ ra phố.
- **Tan học:**
  - Kẻ chặn cổng (`save.rival`) chỉ đứng ở cổng từ TAN HỌC trở đi, ngày đi học.
  - `rivalAmb` bỏ khỏi `dayTick`. Giờ do `tanEvt` gọi lúc sang TAN HỌC (ghi "🔔 TAN HỌC: …"). Nếu về nhà trước đó thì `endDay` gọi, ghi "Chiều qua, lúc anh em tan học…". Mỗi ngày tối đa 1 lần (`save.tanD`).
- **Cốt truyện tự nhảy giờ** (chuỗi GDTX):
  - Hồi tưởng 10 giờ sáng → ĐẦU GIỜ.
  - "Một tiếng sau" và "Hiện tại" → RA CHƠI.
  - Phòng y tế xong → CHIỀU.
  - "Chiều hôm sau" trên sân thượng → CHIỀU; kế hoạch phục thù xong → TAN HỌC.
  - "Ngày thứ ba, sáng sớm" → ĐẦU GIỜ.
- **Ánh sáng theo giờ** (`TOD`, `todSet`; `moodSet(null)` gọi `todSet`): sân trường và mọi trận đều có màu trời, nắng, sương theo buổi. Trời của bản đồ được pha dần sang màu buổi chiều / tan học / tối. Buổi tối có `nightL`, một đèn điểm đi theo chỗ máy quay nhìn. Trận GDTX vẫn dùng `MOOD` riêng.
- Bot kiểm: nửa buổi ×2 = 1 buổi; đánh lớp +1 buổi; đánh trường ngoài +2 buổi; tối cửa lớp khoá; sân tối không còn học sinh. Không lỗi trang.

## 95. Mốc cốt truyện làm thay đổi năm học: lịch năm động, mốc mới, hoãn/huỷ, tổng kết và năm sau theo cốt truyện
- **Lịch động** `save.cal = { y, L: [{ d, k, n, st: ok|moved|cancel, from, why, len, story }] }`, tạo từ `MILES` (đã thêm key cho từng mốc) bằng `cal()`, mỗi năm học tạo lại. Hàm chính:
  - `calAdd`: chèn mốc mới, tránh trùng ngày và tránh ngày trường đóng cửa.
  - `calDelay`: hoãn mốc sắp tới; lùi quá cuối năm thì huỷ. Không dời được `CAL_FIX` (khai giảng, Tết, học kỳ 2, tổng kết) và mốc cốt truyện.
  - `yearTick` chạy `calRun(e)` cho mốc đúng ngày.
  - `hkOn` đọc ngày bắt đầu Hội khoẻ từ `save.hk.d0`, nên Hội khoẻ bị hoãn vẫn chạy đủ 7 ngày.
- **Cốt truyện → lịch** (`calStory`):
  - Hạ Long: "Lễ trao cờ Hắc Long" sau 2 ngày.
  - Thắng chung kết Hắc Long Hội: "Ngày thống nhất sân trường".
  - 11C phản bội: hoãn các mốc trong 6 ngày tới thêm 7 ngày.
  - Hạ trường ngoài đầu tiên: "Giao hữu liên trường" với trường đó.
  - GDTX đánh úp: trường đóng cửa sửa cổng 2 ngày (`calOff()` được tính vào `closedNow`), hoãn các mốc trong 12 ngày tới; mốc cốt truyện rơi vào ngày đóng cửa thì lùi ra sau.
  - Bá vương cả quận: "Đại hội các trường" (tình thân +15 mọi trường, danh tiếng +40).
- **Mốc năm đổi nội dung theo tiến độ** (`calRun`):
  - 20/11: đã hạ Long thì phe Phong dẫn văn nghệ, thưởng lớn hơn; 11C phản bội thì tẩy chay.
  - Hội khoẻ: các trường đồng minh sang cổ vũ.
  - Tết: đang chiến với GDTX thì "Tết không yên"; là bá vương cả quận thì trùm các trường mang quà sang.
  - Cắm trại: đang chiến thì huỷ; bá vương thì cắm trại cả quận; có đồng minh thì như cũ; chưa có ai thì bị phá trại (danh tiếng −5).
  - Ngày hội trường: chưa hạ Long thì Hắc Long Hội cầm trịch.
- **Tổng kết theo cốt truyện:** `yearTitle()` (Ma mới / Gây dựng / Bá vương Hắc Long / Ra phố / Bá vương cả quận) kèm câu kết riêng. Lưu `save.prevY`.
- **Năm sau phản ứng:**
  - Bá vương cả quận: danh tiếng +30, trùm mới các trường dè chừng (tình thân khởi điểm 50).
  - Chưa dứt GDTX: `save.gdxEarly`, GDTX tới sau 3 ngày thay vì 7 (`gdxW()`).
  - Các trường ngoài muốn rửa hận; Long chưa bị hạ thì ở lại thêm một năm. `succReset` giữ `prevY` và `gdxEarly`.
- **Bảng lịch** `calView()` (nút 🕒 → 📅 LỊCH NĂM HỌC): mốc đã qua ✓, đang diễn ra ▶, ⭐ mốc cốt truyện, ⏩ hoãn từ tuần nào và lý do, ✖ huỷ (gạch ngang). CSS `.calV/.calR` trong style.css. Báo cáo sáng ghi khi lịch đổi.
- Bot kiểm: chèn mốc, hoãn 20/11, trường đóng 2 ngày, lễ trao cờ lùi sau ngày mở cửa, cắm trại cả quận, tổng kết "Năm bá vương cả quận" và phản ứng khai giảng. Không lỗi trang.

## 96. Mở rộng bản đồ – đợt 1: sân trường Hắc Long (~1.5 lần)

- **Khu mới** (dựng trong `buildB4`, trước `buildHub()`): vườn sau + bể nước + góc khuất (dải phía bắc z −47..−28.6), **nhà đa năng** (góc tây bắc, sân khấu, phông đỏ, băng rôn đổi chữ theo mốc năm, ghế: ngày lễ bày hàng / ngày thường xếp chồng), **căng tin trong nhà** + bếp (góc đông bắc, quầy, lửa, khói, 6 bàn ăn đổ được), **nhà xe + cổng sau + chòi bảo vệ** (dải đông x 41..56). Tường bao mới, vùng đi lại thêm vào `HUB_RECTS`.
- **Chi tiết**: đèn đường bật buổi tối (`todSet`), poster, chậu cây, vết bẩn, xe máy/xe đạp (instanced), mái/tường trước **mờ khi Phong vào trong** (cả lúc đánh nhau trong nhà).
- **Đồ đổ được** (`knockDesk`): người đứng gần (bán kính 1.9) mất 4 máu, bị đẩy, hiện "TRÚNG ĐỒ!".
- **Người sinh hoạt** (`spawnLife`, kiểu `chat` có `lines`): cô bếp, học sinh ăn căng tin, bảo vệ cổng sau, nhóm trốn tiết ở góc khuất, học sinh nhà xe, nhóm tập văn nghệ; ngày lễ có khán giả ngồi kín ghế (`khan`).
- **Trận tại chỗ**: `PLACE` 10C → nhà xe, 11A → căng tin, 11C → vườn sau, 10A → nhà đa năng. `startHubFight` có vùng `NX` (nhà xe) và `NB` (dải phía bắc). Bounds của bPlace chỉ kẹp khi trận ở sân lõi. `HANG` thêm chỗ tướng đi dạo ở khu mới. Banner/phục kích "hẻm sau" chỉ tính trong hẻm (`inAlley`).
- **Mốc năm ở nhà đa năng**: ngày 20/11, Ngày hội trường, ngày khai mạc Hội khoẻ → `save.stageEv`; đứng trước sân khấu [J] phát biểu 1 lần/sự kiện: danh tiếng +5, lớp phe mình tình thân +2.
- **Chỉ đường**: phím **M** / nút 🗺 BẢN ĐỒ mở bản đồ lớn (`openMap`/`drawMap`, Esc hoặc M đóng); **Tab** vẫn là bảng phe. Tên khu hiện mờ ở giữa trên khi bước sang khu mới (`#areaTag`, `areaAt`).
- Còn lại theo thứ tự đã chốt: đợt 2 khu phố (chợ cóc, công viên + hồ, bãi phế liệu + bờ sông, quán có nội thất) → đợt 3 phòng mới trong nhà → đợt 4 bản đồ riêng 5 trường ngoài.

## 97. Lát gạch khuôn viên, mai phục theo lệnh phe, lối xuyên dãy C, dời các điểm khỏi sân lõi

- **Gạch lát** (`paveMat(k, w, d)`): `red` gạch tàu cho sân chính, `grey` gạch block cho hẻm, lối đi, khu thể thao, lối vườn, `cement` láng xi măng cho nhà xe và nền dãy C, `stone` đá xen cỏ cho vườn sau. Có thêm một nền gạch xám phủ toàn bộ phần trong tường bao (y −0.01), nên không còn chỗ nào trơ đất cỏ. Sân bóng giữ cỏ. Texture dùng mipmap để nhìn xa không bị gợn.
- **Mai phục chỉ khi phe ra lệnh**: `save.hit = {f, d}` do `hitTick()` sinh sau mỗi trận lớn (nằm trong `factionTick`). Chỉ phe đối địch (quan hệ < −10, không thân, không ký không xâm phạm) mới ra lệnh. Lệnh có hiệu lực 2 ngày, được báo bằng tin đồn và hiện trên bảng phe. Đầu gấu đi dạo chỉ đánh lén nếu `hitOn(id)`; hẻm sau chỉ phục kích khi `hitAny()`. Đánh lén xong thì lệnh hết. Lấy lòng phe đó (≥ 15) hoặc ký hiệp ước thì lệnh tự huỷ.
- **Lối xuyên dãy C**: tầng trệt dãy C có hành lang ở z −3.1..0.3, nối hẻm sau → nhà xe → cổng sau, có biển chỉ đường. Đứng trong lối này thì dãy C mờ đi (`HUB.cFade`). Bỏ bức tường cũ chắn đầu bắc hẻm.
- **Dời điểm vào toà mới** (FAC thêm cột 7 là x của quầy):
  - quầy căng tin phe Phong → trong căng tin (51.2, −38)
  - y tế → cửa dãy C mở ra nhà xe (41.7, 3.2)
  - phòng truyền thống → tường đông nhà đa năng
  - võ đường → góc tây nhà thể chất (có thảm, hình nộm)
  - thư viện tầng 3 giữ nguyên.
- **Dời vùng chiếm**: căng tin → căng tin mới; nhà xe → nhà xe mới; sân đá cầu, sân sau, gốc đa → vườn sau. Bàn đá hội nghị trùm trường (`HALL`) → vườn sau (−18, −37.6). Hàng người mua bánh mì chuyển ra trước quầy căng tin. Cảnh cõng Kính đi y tế chỉ đi một đoạn rồi chuyển cảnh.
- `stageEv` và `hit` giờ được lưu khi tải lại game.

## 98. Phe phái làm lại – đợt 1: cấu trúc mới (3 hội dưới quyền Hắc Long Hội)

**Thiết kế đã chốt** (5 vòng hỏi):
- Hội là phe chính; khối chỉ còn là cấp mạnh/yếu. Bỏ tầng "trùm khối" và trận "khối đấu khối": `gbIn = () => false` nên mọi hàm `gb*` trở nên trơ.
- **3 hội + 2 lớp trung lập** (`FACS`, `NEUTRAL`):
  - HỘI VÕ: 10B, 11B, thủ lĩnh 12B Sơn "Núi"; địa bàn nhà thể chất, khu thể thao
  - BĂNG QUẬY: 10D, 11A, thủ lĩnh 12D Thịnh "Cáo"; địa bàn hẻm sau, nhà xe
  - THƯỢNG LƯU: 10A, 11C, thủ lĩnh 12A Khánh; địa bàn căng tin, nhà đa năng
  - Trung lập: 10C Vy "Gió", 12C Đại "Lưu Ban"
- **Tiến trình tự do**: đánh hội nào trước cũng được. Thủ lĩnh bị khoá cho tới khi hạ hết các lớp khác của hội (`hoiLock`). Hạ thủ lĩnh thì cả hội khuất phục (`hoiFall`): cờ ở địa bàn đổi sang cờ phe Phong, mỗi ngày nộp 1 lính. Đặc quyền cũ của khối chuyển sang hội (`gbPerk`): Quậy +2 lính, Thượng Lưu +1 phó tướng, Võ +20% kinh nghiệm.
- **Hắc Long Hội** (Long + cận vệ) thu cống các hội:
  - Long mạnh thêm 10% cho mỗi hội còn nghe lệnh (`.9 + .1 × hoiAliveN()`).
  - Lệnh phục kích nay do Long ra (`hitTick`). Hội đang nể Phong (quan hệ ≥ 15), hoặc khi chỉ còn 1 hội, có thể lờ lệnh.
  - Trận chung kết mở khi cả 3 hội khuất phục (`finalOpen`).
- **Bỏ liên minh chống Phong.** Giữ chư hầu, ngoại giao, phục kích theo lệnh và cướp lớp.
- **Địa bàn**: chỗ đi dạo `HANG` và chỗ đánh `PLACE` của từng lớp nằm trên địa bàn hội của lớp đó. Có 8 cột cờ (`buildHoiFlags`, `HUB.hoiFlags`, cập nhật trong `updateDecor`): 2 cho mỗi hội và 2 cho Hắc Long ở sân giữa. Vùng chiếm theo địa bàn: Cuối hẻm → 11A, Nhà xe → 10D, Căng tin → 10A.
- **Bảng phe (Tab)** chia cột theo hội: Võ / Quậy / Thượng Lưu / Trung lập, có thủ lĩnh và địa bàn. Ô Long cho biết còn bao nhiêu hội nộp cống. `gbInfo()` → `hoiInfo()`.
- **Bản lưu**: cờ `v98`. Bản lưu cũ bị bỏ qua (chơi lại từ đầu), nút tiêu đề hiện "CHƠI LẠI (PHE PHÁI MỚI)".
- Tên khu (`#areaTag`) ẩn mỗi khi rời chế độ đi lại ở sân (`setHud`).

**Còn lại theo thứ tự đã chốt:**
- **Đợt 2 – lối đánh và đường thu phục riêng:**
  - Lối đánh: Võ ít quân nhưng trâu, không đánh lén, thủ lĩnh thách tay đôi. Quậy rất đông nhưng yếu, hay vây sau lưng, sĩ khí sụp nhanh. Thượng Lưu thuê côn đồ trường ngoài vào giữa trận, thủ lĩnh đứng sau chỉ huy. Hắc Long kỷ luật, có cận vệ.
  - Đường thu phục: Võ – thắng lôi đài 3 vòng tay đôi. Quậy – ly gián để Hùng "Sẹo" đảo chính Thịnh "Cáo". Thượng Lưu – gom 3 bằng chứng rồi ép Khánh ký giao kèo.
- **Đợt 3 – các hội tự vận động và sự kiện riêng:**
  - Vận động: đánh nhau giành địa bàn, lôi kéo lớp trung lập, đảo chính đổi thủ lĩnh.
  - Sự kiện: lôi đài Hội Võ mỗi thứ 7, phi vụ của Băng Quậy, tiệc và giao kèo của Thượng Lưu, nhiệm vụ tranh giành lớp trung lập.
- Sau đó quay lại mở rộng bản đồ đợt 2 (khu phố).

## 99. Phe phái đợt 2 – lối đánh riêng + đường thu phục riêng từng hội
- **Lối đánh** (`startBattle` gán `battle.hoi`, chữ báo `HOI_STYLE` sau 3,2 giây):
  - Hội Võ: ít hơn 40% quân, đàn em +40% máu, không vây sau lưng; thủ lĩnh ra sân 2,5 giây thì đòi tay đôi (`battle.vduel`, xử lý trong `stepBattle`).
  - Băng Quậy: +60% quân, −30% máu, luôn vây sau lưng; sĩ khí địch tụt nhanh gấp 1,5 (`morale`).
  - Thượng Lưu: còn 60% và 25% quân thì gọi 3 côn đồ trường ngoài (`hireWave`, 2 đợt).
  - `spawnBoss` giờ là vỏ bọc của `spawnBoss0` và trả về boss.
- **Thu phục mềm** (`softPath` trong `diploMenu`; thành viên hội không còn tay đôi/thuyết phục chung, `canRecruit` chỉ cho lớp trung lập). Trận mới: `SOFT_K = loidai, lgfight, coup, hire` → `softFight` / `softEnd`.
  - Võ – LÔI ĐÀI nhà thể chất (`LOIDAI_AT`): tay đôi liền các lớp Võ còn lại theo khối; thắng vòng thì `endBtn` vào ngay vòng sau với máu còn lại +30% (`ldRun`). Thắng hết → `joinHoi('vo', 70)`. Thua → `save.ldCool` = 3 ngày.
  - Quậy – ly gián `save.lg {talk, hit, gift}` ở menu Hùng 11A: nói chuyện, đánh đàn em Thịnh ở hẻm (`lgfight`), tặng 1 đồ ăn. Đủ 3 → đảo chính (`coup`, Phong + Hùng đánh Thịnh ở nhà xe) → `joinHoi('quay', 35)`. Thua đảo chính thì mất bước "hit".
  - Thượng Lưu – bằng chứng `save.bc {ear, hire, talk}`: lần nghe lén phòng hội đồng đầu tiên, trận `hire` ở cổng sau, Minh/Cường khai khi 10A/11C bị thu phục (`facWonFx`). Đủ 3 → ép Khánh ký giao kèo → `joinHoi('tren', 40)`, `save.tlDeal` = 1; `tlDemand` (trong `gbDaily`) 30%/ngày lấy 1 đồ ăn, không có thì tình thân −5.
- Cốt truyện sân thượng giờ bật theo `finalOpen()` thay cho `gradeDone(12)`.
- Bot: bot127 (lối đánh, 3 con đường, bản lưu), bot128 (tay đôi Hội Võ); hồi quy bot122, bot126 sạch lỗi.

## 100. Phe phái đợt 3 – các hội tự vận động + sự kiện riêng
- `hoiEvTick` chạy cuối `factionTick` (đầu ngày); điểm sự kiện trên sân lấy từ `hoiSpots()`, vẽ vòng sáng và bắt [J] bằng `hoiSpotStep` (đầu chuỗi lời nhắc trong `stepHub`).
- **Tranh địa bàn:** `facWar` chọn 2 hội; 1/3 số lần thành **hỗn chiến tại chỗ** (`save.brawl {a,b,k,d}`) cạnh khu ZONES của hội bị đánh, hết trong ngày. `brawlMenu`: giúp A / giúp B / đánh cả hai / đứng xem. Kết quả qua `facWarEnd(A, B, force)`; đánh cả hai thắng thì khu về Phong. Bỏ qua thì hôm sau tự phân thắng thua.
- **Đảo chính:** `hoiLose(f)` khi hội thua (Phong thu phục 1 lớp, thua `facWar`, thua hỗn chiến/tranh trung lập); thua 2 lần liền → `hoiCoup`: lớp mạnh nhì làm thủ lĩnh (`save.lead[f]`, `facLeader` ưu tiên), +10% sức, quan hệ với Phong ±25. `hoiLock` khoá theo thủ lĩnh (không còn theo khối).
- **Tranh lớp trung lập:** 25%/ngày một hội (35% có thêm hội thứ hai → đụng độ) ép 10C/12C (`save.np`), 2 ngày. Đuổi được (`npress`) → tính 1 việc thuyết phục của lớp đó; bỏ mặc hoặc thua → lớp vào hội.
- **Sự kiện riêng:** Lôi đài thứ 7 ở nhà thể chất (`satMenu`, kind `sat`, 1 trận/tuần; Hội Võ đã về phe thì tướng Võ +40 kinh nghiệm). Phi vụ Quậy (`heistMenu`, 20%/ngày thường, gặp ở nhà xe; thắng +đồ ăn, Quậy +10, Võ −5, danh tiếng −5; từ chối Quậy −8). Tiệc Thượng Lưu thứ 6 ở nhà đa năng (`tlParty`; quan hệ < −30 bị đuổi; lộ điểm yếu 1 lớp và hội sắp nhận lệnh phục kích, TL +5).
- Đấu ở nhà thể chất xong Phong được trả ra ngoài khu (không bị chặn đánh chiếm khu).
- Lưu: `lead, hl, brawl, np, heist, satW, partyW`. Bot129 kiểm toàn bộ; hồi quy bot122/126/127/128.

## 101. Quy mô trận – 5 cấp cố định theo tình huống
- `SCALE` 1 MỘT MÌNH · 2 THÂN TÍN · 3 CẢ PHE · 4 LIÊN MINH · 5 CẢ TRƯỜNG; `hubScale(kind)` / `bigScale(c)` → `battle.scale`, hiện chữ nổi đầu trận và đầu dòng HUD (`scaleTag`).
  - 1: tay đôi, lôi đài, thách đấu, Bão, đấu tập, bị lộ khi lén lút (`SOLO_K`); bị phục kích lúc **đi một mình**.
  - 2: việc vặt (bắt nạt, nhà xe, hộ tống), thuyết phục/nhờ việc, phi vụ, đánh úp, Hắc Long vây nhà xe, giữ lớp nhà → `thanTin()` = Tùng, Khoa + tối đa 3 lính đội cận vệ Phong.
  - 3: trận lớn vào lớp của hội, chiếm khu (`caPhe()` 3 tướng + 5 lính, địch 8 + phó tướng), hỗn chiến giữa hội (cả phe, địch 11 hoặc 7+7). Trận lớp thủ lĩnh cuối (`hoiBoss`): thêm 2 tướng dự bị ra sân, địch ×1,25.
  - 4: Long / chung kết, dẹp phản → cánh đồng minh `wingList()` (mỗi hội đã khuất phục 1 cánh: phó tướng + 5 lính màu hội), cánh đầu tự vào sau 2,6 giây, còn lại gọi bằng lệnh Q.
  - 5: giữ trường (`invMobilize` thêm hội chưa theo + lớp trung lập: "thù chung"), chinh phạt trường ngoài, Hội khoẻ (`hkTeam`: Phong + 2 đại diện khác hội đấu trùm + 2 phó tướng, 30 người xem; vô địch thì mọi hội +10).
- **Đi một mình** (`save.solo`, phím G hoặc menu giờ): tướng không đi theo ngoài sân; bị phục kích nhiều hơn (đầu gấu 0,8 thay 0,25; hẻm 90% thay 35%) và không ai chạy tới giúp. Lén lút tự bật chế độ này.
- **Lệnh Q** thêm `flank` (lính số lẻ săn địch đứng xa Phong nhất) và `wing` (gọi 1 cánh đồng minh, xong trở về XÔNG LÊN).
- **Lén lút một mình** (`sneak`, `sneakStep` trong `hoiSpotStep`; `BASES` 3 căn cứ hội, `TAIL_PATH`): lính gác quét tầm nhìn (6,5 m, ±46°), thanh "bị để ý" đầy → trận `sneak` một mình.
  - Đột nhập (menu hội, 1 lần/ngày): TL → bằng chứng `bc.ear`, Quậy → `lg.hit`, Võ → điểm yếu 1 lớp.
  - Cứu người: `save.cap` (6%/ngày, hội ghét Phong ≤ −30 bắt 1 tướng lớp, `heroFit` = false), 3 ngày thì tự thả.
  - Bám đuôi: `save.tailOff` 30%/ngày; giữ cách 4–12 m, thủ lĩnh quay lại 1,6 giây; xong → hội đó 3 ngày không phục kích được (`save.tailImm`), điểm yếu thủ lĩnh.
- **Giữ lớp nhà** (`save.homeRaid`, 7%/ngày hội ghét ≤ −20): trận `homedef` thân tín; bỏ mặc thì Tùng, Khoa tự chống (xác suất theo cấp).
- **Bán trường** (`save.sell`, sau khi hạ Long, 6%/ngày, hội đã theo có tình thân TB < 45): trận `sellout` cấp 4; 4 ngày không dẹp → cả hội ly khai (rời `save.won`).
- Bot130; hồi quy 122/126/127/128/129 sạch.

## 102. Camera không bị che + tên phe
- **Vật che tự mờ** (`occStep` gọi cuối `updateCamera`): mỗi 0,1 giây bắn 2 tia (ngực, đầu) từ camera tới Phong trên `W.group` (sân trường và phố); mesh trúng tia được thay tạm bằng bản sao vật liệu mờ 22%, rời khỏi tia 0,35 giây thì trả lại. Danh sách mesh `occCollect()` lấy lại mỗi 4 giây, bỏ qua nhân vật/vòng/thanh máu (`userData.noOcc`), InstancedMesh, các mái/tầng đã có cơ chế mờ riêng (`HUB.roofs`, `HUB.lv`, `HUB.gymRoof`, `HUB.cFade`). ~1200 mesh, ~0,2 ms/lần.
- **Tên + màu cờ phe** (`save.pname`, `pheNameBox(first)`): hiện khi lớp đầu tiên theo Phong (sau trận lớn ở `endBtn`, hoặc `joinClass`); đổi lại trong menu giờ và tủ đồng phục. Tối đa 20 ký tự, 6 tên gợi ý, màu lấy từ `UNI_BAND` (= màu khăn `save.uni.band`), có xem trước cờ. `phName()` thay mọi chữ "PHE PHONG" trên băng rôn/cờ; `banTex` tự xuống dòng và thu nhỏ chữ cho tên dài.
- Bot131.
- Sửa: `enterHub` – chỗ trả Phong về sau trận mà nằm trong khu của phe khác (vd. khu vừa đổi chủ sau hỗn chiến) thì đẩy ra mép khu, khỏi bị chặn đánh chiếm ngay.

## 103. Năm học theo cốt truyện: 6 chương, lịch nhảy theo chương, hạ GDTX là tổng kết năm
- **Chỉ năm 1** (`chOn()` = `save.chOn === 1 && year 0`). Năm 2–3 sẽ có truyện riêng, thiết kế sau; tạm chạy cơ chế cũ.
- **6 chương** (`CH`, mỗi chương có `w` tuần, `goal`, `tasks()`, `done()`, thoại `open`):
  1. MA MỚI (T1): hạ Tùng Béo, trùm 11D.
  2. GÂY DỰNG (T2–4): thắng 2 lớp. Lớp trung lập bị hội giành mất thì đánh lại vẫn tính.
  3. BA HỘI (T5–9): `finalOpen()`.
  4. HẮC LONG (T10–11): chung kết Hắc Long Hội + hạ Long.
  5. RA PHỐ (T12–17): 4 trường.
  6. GDTX (T18–20): `save.campFin`.
- **Lịch:** `yDay()` cộng thêm `save.ydOff`.
  - `chCap()` chạy trong `endDay` trước `dayTick`.
  - Chương chưa xong mà quá tuần cuối: lịch đứng chờ (`ydOff` giảm), `chWait++`, gọi `chNag`.
  - Chương đã xong và tới tuần chương sau: `save.chGo` → `chHubPoll` gọi `chEnter`.
  - `yearTick` không chạy lại mốc khi lịch đứng (`save.ydRun`), bỏ qua mốc có `e.ran`.
- **Xong chương sớm:** `chCheck` đặt `save.chAsk`; `chAskOpen` cho chọn "SANG CHƯƠNG MỚI NGAY" hoặc "Ở LẠI".
  - `chJump` cộng thẳng `save.day`, hồi thương binh, XP 12/tuần cho tướng, đồ ăn theo tuần.
  - Mốc lễ bị lướt qua thì `chSkipped` chạy luôn và gom vào tóm tắt. Hội khoẻ bị lướt hết thì huỷ.
- **Vào chương** (`chEnter`): màn tiêu đề `chTitle` (tuần · tháng `CH_MON`), rồi thoại mở chương, rồi hộp "⏩ NHỮNG NGÀY QUA" nếu vừa tua. `save.chIn` chống vào trùng.
- **Lịch chờ – địch ra tay trước** (`chNag`, 55%/ngày):
  - Chương 2–3: hội còn sống đánh lớp nhà (`homeRaid`).
  - Chương 4: hộ pháp Hắc Long chặn cổng (`save.rival`).
  - Chương 5: trường ngoài chặn cổng + ép đánh úp tướng (`rivalAmb(force)` qua `save.chNag`).
  - Chương 6: tàn quân GDTX chặn cổng.
- **Khoá mềm:** `chMain(c)` cho biết trận thuộc chương nào; `chOver(c)` = số chương vượt (chương hiện tại xong rồi thì việc chương sau không tính là vượt).
  - `startBattle` gọi `chWarn` trước (mỗi trận mỗi ngày một lần).
  - `battle.chX = 1 + .25×vượt`, nhân vào `hardMul()`. Số địch ×(1 + .2×vượt). Có banner trong trận.
- **Lễ đặt theo chương** (`MILES`): 20/11 T6, Hội khoẻ đầu ch.4 (ngày 63), học kỳ 2 đầu ch.5 (77), Tết T14 (91), cắm trại T16 (108), ngày hội trường T19 (126).
- **GDTX:** `gdxTick` không tự đếm khi còn trước chương 6. `chEnter(5)` đặt `gdx.at` để GDTX đánh úp 3 ngày sau khi vào chương.
- **Tổng kết:** hạ GDTX thì hỏi "TỔNG KẾT NĂM HỌC NGAY" (`chYearEnd` tua tới ngày 139 rồi `endDay`) hoặc ở lại tới tuần 20.
- **Chương 1 – Tùng là trùm 11D:**
  - Game mới: `team: []`; `pals()` rỗng tới khi `save.seen.tung`.
  - Bắt đầu: tiêu đề chương 1 → thoại `STORY.intro` mới → `tutOffer` (bắt buộc; có lựa chọn bỏ hướng dẫn). `chHubPoll` mở lại nếu chưa đánh.
  - Kind `tut`: 3 đàn em 11D (máu ×.75, đòn ×.5) + Khoa đứng ngoài (team 2) hô bài (`TUT_K`). Đàn em không gục khi đang học, chỉ ra đòn ở bước đỡ/né.
  - Học xong thì hạ hết đàn em; Tùng ra (`heroOpts('tung')`, team 1, boss, máu ×1.6) và tay đôi `full`. Phong không thể thua.
  - Tùng gục → thoại `STORY.tung` → kết thúc trận: `save.seen.tung`, team = Tùng + Khoa, +40 kinh nghiệm.
  - Nút bỏ hướng dẫn giờ chỉ bỏ các bước học.
- **Giao diện:**
  - HUD giờ ghi "Ch.N".
  - Menu 🕒 có "📖 CHƯƠNG & MỤC TIÊU" (`chView`: tiến độ từng việc, số ngày còn lại, cảnh báo lịch chờ) và "SANG CHƯƠNG … NGAY" / "TỔNG KẾT NĂM HỌC NGAY" khi chương đã xong.
- **Bản lưu cũ:** `chInit` tính chương theo tiến độ và đặt lịch vào đúng khoảng tuần. Bản lưu năm 2 trở đi thì `chOn = 0`.
- **Kiểm thử:**
  - bot132 đi hết luồng: tiêu đề → trận Tùng (học → đàn em → tay đôi) → hỏi sang chương → tua → cảnh báo vượt chương (chX 1.25) → lịch đứng ở tuần 4 (chờ 5 ngày) → xong chương 2 → chương 3 → chương 6 (GDTX hẹn ngày) → tổng kết (năm 2). Không lỗi trang.
  - Các bot cũ (122–131) thêm bước bỏ chương 1 (`chOn = 0`) và vẫn sạch lỗi.

## 104. Map trận riêng cho mọi trận trong sân (chuyển cảnh, 5 map × 3 đoạn)
- **Lý do:** đánh ngay trong sân bị mái nhà thể chất che camera, căng tin chật nên nhân vật kẹt và giật.
- **Thế giới mới `FIELD`:** `group`, `colliders`, `bounds`, `desks`, `themes`. Dựng bằng `buildField()`, gồm 5 map:
  - `yard`: giữa sân + cổng. 3 đoạn theo trục z: sân cờ (gốc đa, cột cờ) / sân giữa / cổng + đường. Đặt cố định ở toạ độ sân, nên trận giữ trường (`c.inv`), chung kết Hắc Long Hội (`FINAL`) và trận khối vẫn dùng toạ độ cũ.
  - `street`: phố trước cổng. Quán nước / trước cổng / dãy xe máy.
  - `canteen`: sân sau / căng tin (quầy, bàn) / nhà đa năng (sân khấu thấp, ghế xếp).
  - `sport`: sân bóng rổ / sân bóng (khán đài phía bắc, khung thành) / nhà thể chất không mái (xà đơn, thảm).
  - `alley`: hẻm (thùng rác, lốp, ống cống) / ngã rẽ / nhà xe (dãy xe đạp, xe máy).
- **Bố cục:** các đoạn rộng 22 m, xếp theo trục x.
  - Đồ cao đặt phía bắc, phía nam (phía máy quay) chỉ có bờ thấp.
  - Lối đi giữa vật cản rộng từ 2,4 m trở lên.
- **Không còn tường vô hình:** `bounds` khít với tường hoặc rào thật.
- **Đồ vật:** bàn, ghế, thùng, xe là `desks` đổ được (dùng `knockDesk`). Vật cố định là collider tròn.
- **Đặt map vào sân:** `fieldPaint(F, scale)` dời map để đoạn bắt đầu khớp đúng giữa khu đó trong sân. Nhờ vậy code đặt quân cũ (cx/cz, `bp`, hẻm x≈30) vẫn dùng được.
  - **Số đoạn mở theo quy mô:** cấp 1–2 mở 1 đoạn, cấp 3 mở 2, cấp 4–5 mở 3.
  - **Đoạn chưa mở:** chặn bằng vật thật (`seams`): chồng ghế, cửa cuốn, rào lưới, cổng sắt, rào chắn công trình, thùng rác.
  - Trả về `{ cx, cz, place }` và tự lọc collider ở phần đang mở.
- **Chọn map:**
  - `fieldFor(at)`: trận lặt vặt theo chỗ đánh.
  - `FLD_AT[id]`: trận lớp ở địa bàn hội (thay toạ độ `PLACE` bằng `place` của map).
- **Phạm vi:**
  - **Không chuyển cảnh** (`FLD_NO`): `bao4` (sân thượng), `gdx`, `flash`, `dojo`. Trận ngoài phố với trường ngoài (`c.street`) và trận trường ngoài cũng giữ nguyên.
  - Trong `startHubFight0`: `setWorld(FIELD)`. Vòng người xem cũ được thay bằng `fieldCrowd()` (tối đa 14 người đứng mép bãi và khán đài, thỉnh thoảng hò hét).
  - Trong `startBattle`: khi `hubFight && !c.out` thì dùng `FXc`. `hubReturn` là chỗ của khu trong sân (cửa ra của khu); `enterHub` đẩy Phong ra mép nếu khu đó là của phe khác.
  - `invWave2` không còn thu hẹp bãi khi đang ở map.
- **Chuyển cảnh:**
  - `flyTo(at, go)`: máy quay bay tới chỗ đánh khoảng 1,05 giây (mode `fly`, xử lý trong `updateCamera` → `flyStep`), tối màn rồi vào trận và mờ ra (`fadeFrom`).
  - Ra trận: `enterHub` mờ ra khi rời `FIELD`.
  - Bot đặt `window.__noFly = 1` để bỏ đoạn bay.
- **Camera:** che khuất tự làm mờ (`occStep`) giờ chạy cả trong `FIELD`. `occCollect` bỏ qua vật đang ẩn (map khác).
- **Kiểm thử:**
  - bot133/134 vào 8 trận lặt vặt ở 5 khu và 7 trận lớp ở địa bàn hội. Mỗi trận đi qua lại để kiểm kẹt.
  - Không ai lọt ra ngoài bãi, khung hình 41–60 fps, không lỗi trang.
  - Các bot cũ đều sạch lỗi.
- **Chưa làm:**
  - Đoạn kế bên chỉ là chỗ rộng thêm, chưa có cơ chế đánh lan riêng.
  - Đồ vật chỉ đổ, chưa đẩy trượt được.
  - Chưa có map riêng cho các trường ngoài (đợt sau).

## 105. Camera cố định góc

- `updateCamera`: camera luôn đặt thẳng phía nam nhân vật (x = tp.x), bỏ các hệ số lệch chéo cũ (`tp.x*.85`, +3 khi x>26, -2 khi x<-29, *.5 trên lầu). Điểm nhìn cũng x = tp.x.
- Chiều cao camera cộng thêm `tp.y` nên lên lầu camera đi theo tầng.
- `flyStep`: điểm đích `(F.p.x, 5.5, F.p.z+6.5)`; vào trận đặt `camPos (player.x, 13, player.z+16)`.
- Bot135: sạch lỗi; ảnh ở sân, nhà xe, khu thể thao, trận sân bóng đều nhìn thẳng.

## 106. Sửa: bảng xếp hạng lặp Phong, tường vô hình, nhà che người

- `rankList()` lọc `RANK_ORDER` theo `ALL`: phòng lớp của Phong (HOME, không có đầu gấu) trước bị hiện thành một dòng "Phong" thứ hai. Lời nhắc [J] dùng `rankList().length`.
- Tường vô hình: 2 chỗ code dựng tường bị dính sau dấu `//` (góc hẻm–phố x 21.6→34.4 z 23.25; tường nam khu thể thao z 21) nên có vật cản mà không có hình. Đã tách ra dòng riêng. Quét lại: chỉ còn hàng vật cản z 32.9 nằm ngoài vùng đi được.
- Làm mờ vật che (`occCollect`/`occStep`/`occFade`):
  - Nhận cả khối nhiều chất liệu (mặt tiền dãy lớp) – trước bị bỏ qua nên Phong đứng sau dãy lớp bị che hẳn.
  - Mái (`HUB.roofs`), mái nhà thể chất, sàn tầng trên (`HUB.lv`), dãy C (`HUB.cFade`) có code mờ riêng: tia dò chỉ ghi vào `occHot` (khai báo đầu file), các đoạn `hubB4Step`/`fadeFloors` đọc `occHot` để mờ.
  - Dò 8 tia: 2 vào Phong + 6 điểm quanh Phong (±3.5 m) để người đứng gần cũng không bị che.
- Lag sau trận "bắt côn đồ Khánh thuê" (cổng sau): bot chạy đúng đường menu Thượng Lưu 2 lần – không rò rỉ (số người, số vật giữ nguyên), không khựng khi về sân, Phong đi lại bình thường. Chưa tái hiện được; sân ở nhà xe nặng hơn map trận nhiều (~1000 lệnh vẽ so với ~100) nên lúc về sân thấy chậm hơn.
- `__game` thêm `renderer, scene, softPath, facLeader` cho bot.

## 107. Sửa: trận không có đầu sỏ đánh xong bị kẹt

- Các trận loại `SOFT_K` chỉ kết thúc khi hạ được `f.boss` (trong `onDeath`). Năm loại `hire` (bắt côn đồ Khánh thuê – cổng sau), `lgfight` (làm lộ phi vụ – hẻm), `npress`, `heist`, `brawl` không sinh đầu sỏ nên hạ hết người vẫn kẹt ở map trận, nhiệm vụ không xong.
- Thêm 5 loại này vào danh sách "hạ hết là thắng" ở vòng lặp trận (cạnh `zone`, `alley`…). Bot149: cả 4 loại thử đều kết thúc, về đúng chỗ ở trường, `save.bc.hire = 1`.
- Mục 106 ghi "lag sau trận hire chưa tái hiện được": thực ra chính là lỗi này (bot cũ gọi thẳng `finishBattle` nên không thấy).

## 108. Quân mình đánh tự do, địch không còn bỏ chạy

Người dùng chọn: quân tự do khắp sân · bỏ 3 kiểu chạy (SỢ! máu thấp, tan vỡ sĩ khí, mất chỉ huy) · thay bằng lùi vài bước rồi đánh lại · mọi trận. Giữ nguyên: đầu gấu nổi điên chạy sang góc gọi quân, GDTX bỏ tuyến (kịch bản).

- `allyTargets`: bỏ vòng bám 11 m (tướng 14 m) quanh Phong/tướng đội. Lính chọn địch khắp sân; vẫn ưu tiên mục tiêu của tướng đội và địch đang đánh Phong. Lệnh GIỮ HÀNG (Q) vẫn chỉ đánh trong 5.5 m quanh Phong.
- `backOff(f, t)` (cạnh `morale`): địch hô "LÙI!", trong `t` giây lùi với 60% tốc độ, mặt vẫn hướng đối thủ (`controlAI`, khối `f.backT`), xong đánh tiếp. Đánh địch đang lùi không bị tính "HÈN!".
  - máu < 35%: `backOff(.8)` (quân mình vẫn có thể "SỢ!" như cũ);
  - sĩ khí địch cạn: banner "ĐỊCH CHÙN TAY!", cả đám `backOff(1.1)`; quân dự bị vẫn giảm 20%;
  - hạ phó tướng trong tay đôi: đàn em quanh đó `backOff(.9)`;
  - hạ đầu sỏ có `cmd`: `backOff(1)` thay vì chạy 99 giây.
- Lính máu < 25% vẫn lùi về sau lưng Phong băng bó (cơ chế cũ, `fallT`).

## 109. Đánh ngay trong trường (bỏ map trận riêng)

Người dùng chọn: dùng luôn sân trường · chỗ hẹp đánh chật thật, chỉ sửa chỗ kẹt · học sinh dạt ra đứng xem · giữ đoạn bay ngắn.

- `FIELD_ON = false` (cạnh `FLD_NO`): `startHubFight0` và `startBattle` không còn `setWorld(FIELD)`; chạy lại nhánh đánh trong HUB cũ (khung `HUB.bounds` theo khu, `PLACE`). Code FIELD (mục 104) giữ nguyên để bật lại nếu cần.
- `hubCrowd(B, n=12)` (cạnh `scatterCivs`): học sinh đứng ngay ngoài mép khung đánh (cách 1.1 m / 2.2 m), chỉ đặt ở chỗ đi được (`HUB_RECTS`) và không đè vật cản; thay vòng 14 người cũ và `fieldCrowd`. Không dùng cho gdx, flash, dojo, sân thượng.
- `flyStep`: lướt 0.5 giây, không tối màn; xong giữ máy quay tại chỗ (`camPos.copy(camera.position)`) cho mượt.
- Chống kẹt chung (`Fighter.update` + `controlAI`): người đang đi trong trận mà quãng đi thật mỗi 0.5 s < 25% tốc độ trong 2 lần liền → thử 8 hướng, chọn hướng trống (1 m và 2 m) gần đích nhất (cộng điểm nếu cùng hướng lần lách trước), lách `0.4 + 0.5×số lần` giây (tối đa 2.4). Không lối nào: địch bỏ mục tiêu.
- `PLACE` căng tin (10A, 11C): tâm z -38.3, nửa sâu 3.6 → mép nam -41.9 sát hàng quầy, bỏ khe hẹp sau quầy hay nhốt người.
- Bot152: 8 khu + 5 trận lớp đều ở HUB, 12 người xem, không kẹt (còn 1 điểm chen đông thoáng qua giữa căng tin). Bot149: các trận nhiệm vụ vẫn xong và về trường.

## 110. Sửa: đứng hình sau "HIỆN TẠI" (đoạn Kính kể chuyện sau vụ GDTX)

- Nguyên nhân: `flashEnd` dựng lại sân rồi đặt `mode = 'hub'` khoảng 3 giây trước khi Kính kể tiếp; Phong đứng cạnh Kính nên hiện lại "[J] Ngồi xuống cạnh Kính". Bấm J → `gdxTell` mở thoại cũ, rồi thoại của `flashEnd` mở chồng → `talk()` lưu `talkPrev = 'talk'` → đóng thoại xong game kẹt ở `mode 'talk'` mà khung thoại đã ẩn.
- Sửa:
  - `talk()`: đang ở `talk` thì giữ `talkPrev` cũ (thoại chồng thoại không còn kẹt).
  - `flashEnd`: giữ `mode 'cine'` (ẩn lời nhắc) tới lúc Kính kể; đặt lại `'hub'` khi bắt đầu thoại.
  - `gdxTold` (biến chạy, không lưu): nghe Kính kể rồi thì không hiện lại lời mời / banner "lại gần hỏi chuyện"; xoá ở `gdxAfter`. Tải lại trang giữa chừng vẫn hỏi lại được.
- Bot160: bấm J liên tục suốt đoạn sau "HIỆN TẠI" → thoại, cõng Kính, phòng y tế, bảng "TRƯỜNG TAN HOANG" đều chạy, không lỗi.

## 111. Khó hơn, tướng nổi bật, khung đánh cả khu

Người dùng chọn: quân số ngang nhau · địch khôn hơn · đầu gấu/phó tướng trâu hơn · tướng mạnh hơn hẳn lính · tướng dẫn đội · tướng địch đối đầu tướng ta · mở khung đánh ra cả khu. (Có chọn "khác" nhưng không ghi nội dung.)

- Quân số: `enemyCap` trận lớp `ratio` .8 → 1 (địch = 4 + quân ta). Chỗ chật: địch luôn được ít nhất nửa chỗ (`area/m2 × .5`).
- `Fighter` constructor (khi `inFight`, trừ spar/dojo/tut/flash; `st` giờ là bản sao):
  - tướng ta (`hero`, không phải Phong): máu ×1.6, sức đánh ×1.35, thủ ×1.15, to ×1.1, vòng sáng vàng dưới chân (`halo`).
  - đầu gấu, phó tướng địch: máu ×1.5, sức đánh ×1.2; phó tướng địch có vòng sáng đỏ.
  - lính địch: né, đỡ ×1.5 + 5% (tối đa 50%).
- Địch khôn: `smartFoe` (trong `assignTargets`) ưu tiên người dưới 40% máu (−3 m) và Phong (−1.5 m); mỗi đứa cùng đánh một người được giao một góc vây `flankA` (0, ±66°, ±132°, 180°) và vòng sang góc đó trước khi áp sát (`controlAI`).
- Tay đôi tướng (`stepDuels`, `battle.mini`): mỗi 6–9 s phó tướng địch đi tìm tướng ta gần nhất trong 14 m (80%), có thoại khiêu khích, quay chậm. Tướng ta thắng → sĩ khí địch −15, ta +10, `hype(tướng)`; thua → ngược lại.
- Tướng dẫn đội: `hype(h)` = tướng và lính cùng đội (`f.sq === heroId`) đánh mạnh hơn 25% trong 8 s (`hypeT`, tính trong vòng `buff`); cũng kích hoạt khi tướng ta hạ đầu gấu/phó tướng ngoài tay đôi. Lính bám tướng đội chặt hơn (điểm khoảng cách ×.6).
- Khung đánh: `fightArea(box)` (cạnh `areaAt`) = `HUB_RECTS` cắt theo khu `AREAS` chứa tâm trận + khung cũ (`bounds.box`). Dùng ở `startHubFight0` (trừ sân thượng, gdx, flash, dojo) và `startBattle` (trận trong sân). Người xem (`hubCrowd`) đứng quanh khung cũ cách 2.6–3.8 m; quân tiếp viện (`eSpot`) và quân giúp (`helpQ`) vẫn ra ở khung cũ.
- Chống kẹt thêm: lách 2 lần vẫn kẹt → tạm bỏ mục tiêu đó 4 s (`skipT`).
- Bot152/161/162: 8 khu + 5 trận lớp không kẹt; quân ta/địch trung bình 16.7/19.1 (10B), 16.8/28.9 (12A, trận thủ lĩnh có cận vệ), 20.5/12.8 (11C – trận "toàn phe ra quân"); có tay đôi tướng và banner thắng/thua.

## 112. Trận trường ngoài & GDTX theo chuẩn 111

Bot đo trước khi sửa: màn PHÁ CỔNG và GẦM CẦU quân ta ~35 / địch ~11 (cổng còn đứng thì địch không ra thêm); GDTX màn 1, 3 địch gấp đôi (giữ nguyên theo ý người chơi).
- **Ngang quân ở màn cổng/rào**: khi cổng/rào tôn chưa đổ, địch vẫn ra thêm (phía trong cổng) tới ~90% quân ta (`hold` trong vòng lặp trận). Sau khi đổ cổng: tỉ lệ 1 như cũ. Đo lại: cổng 35/24.5, gầm cầu 34/23.5.
- **Sân trường ngoài rộng hơn ~25%**: dãy nhà hai bên lùi từ x ±22.5 → ±27.5, sàn 40 → 50, nhà chính 40 → 50, rào cổng, cây, cột bóng rổ, tường đá Thiết Lĩnh, rào tôn GDTX, mái xưởng Kỹ Thuật dời theo. Khung đánh: cổng ±24.5 (z 5.4–24.6), sân ±24.5, nhà chính ±19, GDTX đường tàu ±23.5 × 24, gầm cầu/sân trung tâm ±23.8. Hành lang GDTX và sân thượng giữ nguyên (hẹp là chủ ý).
- **Mỗi trường một chất** (`OUT_TR`, áp trong `Fighter` cho lính + phó tướng địch): Bến Sông né +14% và nhanh hơn 12%; Kỹ Thuật đánh mạnh ×1.18; Thiết Lĩnh máu ×1.25, đỡ +12%; Cầu Sắt thêm 35% cầm gậy; GDTX ×1.06 sức đánh.
- **Phó tướng có tên** (`OUT_LT`): thay "Phó tướng THPT X" bằng tên riêng từng trường (Tú "Lưới Cá", Mạnh "Bánh Răng", Tý "Gạch Ống"…), ra sân hô khiêu khích; vẫn vào thách tay đôi tướng mình như bản 111.
- **Tướng GDTX ra chiêu rõ hơn** (`genStep`): hồi chiêu 7–9.5 s → 5–7 s, nhắm cả tướng/quân mình khi Phong ở xa (trước chỉ nhắm Phong trong 11 m), lần đầu hiện banner giải thích chiêu (quét gậy / lao húc / ném chai / gọi vây).
- Bot: bot164 (đo trước), bot165 (đo sau) không lỗi.

## 113. Sức mạnh địch kiểu "lai"

Người chơi chọn: giữ tỉ lệ lính : phó tướng : tướng ≈ 1 : 4 : 12, lính phe mình giống nhau, thứ bậc khối 10 < 11 < 12 < trường ngoài < GDTX như cũ (`gradeMul`); thêm phần địch tự luyện theo thời gian.
- `ageMul()` = +1% mỗi tuần (`save.day / 7`), tối đa +25%. Áp cho lớp chưa thu phục, trường ngoài và GDTX (lính, phó tướng, tướng).
- `strengthMul(id)` (lớp trong trường) gộp: luyện theo tuần + `save.power` (bỏ mặc) + khu chiếm − mệt; tổng vẫn kẹp tối đa +45%.
- `foeMul(c)` dùng trong `hardMul`: lớp → `strengthMul`; trường ngoài/GDTX → `1 + ageMul()`; trận giữ lớp (`c.def`) → 1.
- Bảng chọn trận hiện "💪 Sức địch +X% (đã luyện N tuần)" (`foeTxt`) cho trận lớp, trường ngoài, GDTX, trận cổng.
- Bot166: máu lính Bến Sông ngày 0 / 70 / 300 = 52 / 57 / 65 (+10%, +25% trần).

## 114. Lính địch có sao ★ theo thời gian, đếm quân địch

- `foeStar(f)` (gọi trong `spawnMember` sau khi tạo lính địch): sao theo số tuần `ageW()`. Tỉ lệ: ★ trở lên `min(65%, 3%×tuần)`, ★★ trở lên `(tuần−10)×1.5%` (tối đa 30%), ★★★ chỉ trường ngoài/GDTX/Hắc Long `(tuần−20)×1%` (tối đa 12%). Trận giữ lớp (`c.def`) không có sao.
- Mỗi sao: máu/sức đánh +15%, hồi đòn nhanh hơn 10%, thêm đòn đá; nhãn ★ đỏ trên đầu.
- Lính địch không còn nhận phần +%/tuần của bản 113 (`foeMul(c, true)` / `strengthMul(id, true)` bỏ `ageMul`), sức luyện thể hiện qua sao. Tướng/phó tướng vẫn +1%/tuần.
- HUD góc phải: "ĐỊCH 30 +83 dự bị" (kèm "(có đầu gấu)") thay "ĐÀN EM: N".
- Quy mô quân giữ nguyên (VỪA 100 người trên sân).
- Bot167: Cầu Sắt tuần 0 / 20 / 40: sao 35/0/0/0 · 13/20/1/0 · 11/12/4/3; 12A tuần 40: 12/3/8/0. Không lỗi.

## 115. 200 người trên sân, trận dài hơn, diễn biến giữa trận, chiêu phối hợp

- `CROWD.rat` "RẤT ĐÔNG": tối đa 200 người trên sân (`MAX_ON_FIELD` 200), ra sân đầu 48, quân dự bị ×1.7, 4.8 m²/người. Máy tính mặc định RẤT ĐÔNG, điện thoại vẫn GỌN; nút độ đông xoay 4 mức. Số người thật trên sân còn phụ thuộc số lính phe mình có (địch ra ngang quân mình).
- `BATTLE_LEN = 1.5`: quân dự bị địch ×1.5 mọi trận (trừ tay đôi trùm) → trận dài thêm ~50%.
- `midEvStep` (diễn biến giữa trận, không có phản bội): trận có ≥10 quân dự bị, 1 sự kiện (≥30 quân: 2) khi dự bị còn 72% / 40%, không trùng loại liền nhau:
  - **gen**: phó tướng địch có tên (máu ×1.3) + 4 lính tới tiếp viện, sĩ khí địch +8;
  - **flank**: 6 lính đánh vòng sau lưng Phong (dùng chung cờ `battle.flank` với sự kiện tạt sườn cũ);
  - **rescue**: 3 lính mình xa Phong nhất bị 5 địch vây (vòng đỏ, lính bị vây máu ×1.8, đỡ +30%); 30 s hạ hết vòng vây → sĩ khí +12, hăng máu; thất bại → sĩ khí −8 (`rescueStep`, `endRescue` dọn trong `clearRings`).
- `comboStep` / `comboFire`: Phong đứng trong 4.5 m với một tướng mình → thanh "🤝 Phối hợp" đầy dần (nhanh hơn khi đang đánh, ~20–45 s). Đầy thì bấm U/V (ưu tiên hơn phẫn nộ): đánh lan 4.8 m quanh hai người (đầu gấu chỉ mất máu, không ngã), sĩ khí +8, tướng đó hăng máu. Tên chiêu theo tướng (`COMBO_N`).
- HUD: dòng lệnh hiện "🤝 Phối hợp N%" / "PHỐI HỢP SẴN SÀNG".
- Bot168/169: Bến Sông màn sân q0 214, đủ 2 sự kiện + chiêu phối hợp; 12A q0 108; giải vây thành công khi hạ vòng vây. Không lỗi.

## 116. Tay đôi gọn, trùm ra sớm + giáp + hất vây, ném địch, bụi/tia, khung giới thiệu tướng

- **Tay đôi trùm (trường ngoài màn 4, sân thượng GDTX)** – `duelTrim()`: phe mình giữ 10 người (tướng trước), chuyển thành người xem (`team 2`, `spec`, `ownSpec`) đứng nửa vòng dưới; dự bị/thay người xoá. `specRing` còn 10 người địch ở nửa vòng trên. Cảnh kết GDTX trả `ownSpec` về team 0 (không bị phát gậy).
- **Đầu gấu ra sớm** (`earlyBossOk`): khi dự bị còn 35% (trận ≥12 quân dự bị, trừ tay đôi, Long, chung kết, trận giữ lớp, phòng thủ cổng, mục tiêu line/cap/chase/bar/gate), trùm ra cùng 7 cận vệ ★★ (`battle.forceStar`). Đặt trước lệnh ra quân trong vòng lặp trận (nếu đặt `else if` sau thì không bao giờ chạy).
- **Thanh giáp đầu gấu** (`gMax/gArm`, `bossArmStep`, chặn trong `takeHit`): giáp ≈ 45% máu (không áp cho tay đôi). Còn giáp: chỉ mất 30% sát thương, không khựng. Đòn nặng/quật/chiêu ×3, Phong và tướng ×1.4. Vỡ giáp: choáng 2.4 s, hồi giáp sau 7 s. Thanh xanh dưới thanh máu trùm (`#armFill`, tạo động).
- **Hất vây**: ≥4 người phe mình trong 2.8 m → vòng đỏ nhấp nháy 0.6 s rồi "HẤT VĂNG!" (lính ngã, tướng bị đẩy), hồi 6 s.
- **Ném địch** (`throwTry`/`throwStep`): giữ ĐỠ (L/C) + ĐẤM (J) sát lính địch (≤2.2 m; phó tướng còn >50% máu và trùm không ném được) → quăng văng, ai trên đường bay ngã ("NGÃ DÂY CHUYỀN!"). Hồi 1.5 s. Phong tay không. Mẹo hiện 1 lần (`save.tipThrow`).
- **Hiệu ứng** (`fxBurst`, `fxDust`, `fxStep` trong `frame`): tia vàng khi đánh trúng (đòn nặng to hơn), tia xanh khi đánh vào giáp, bụi khi ngã/hất/ném. Tối đa 260 hạt, hình hộp dùng chung geometry/material.
- **Khung giới thiệu tướng** (`ltCard`): phó tướng địch có tên vào trận → khung trượt vào góc trái 1.6 s (không dừng trận). Trùm vẫn dùng `bossIntro` cũ.
- `__game` thêm `earlyBossOk`, `throwTry` (cho bot).
- Bot170–172: tay đôi team0 1 · team2 20 (10 mình + 10 địch); trùm ra sớm với cận vệ; ném địch được bằng phím; bot168 lại không lỗi.

## 117. Việc chuẩn bị cho GDTX trong trường (từ chương RA PHỐ)

Người chơi chọn: chủ đề "chuẩn bị cho GDTX", điểm "!" trên bản đồ có hạn, mỗi buổi 1–2 việc, thưởng danh tiếng + kinh nghiệm + đàn em xin theo.
- Bật khi `campOpen()` (đã hạ Long) và chưa `save.campFin`, ngoài giờ trường đóng (`gprepOn`).
- `gprepGen()`: mỗi buổi (`save.day*10 + slot`) sinh 1–2 việc ở các khu `ZONES` khác nhau, lưu `save.gp`. Hết buổi thì hết hạn; bỏ qua "người lạ" thì danh tiếng −3 ở buổi sau.
- `gprepSpots(L)` gắn vào `hoiSpots()` (vòng sáng + "[J] ❗ …").
- 4 loại (`GPREP`):
  - **la** – người lạ lảng vảng: thoại rồi trận `gprep` 4 lính GDTX cầm gậy + "Trinh sát GDTX" (phó tướng) ở chỗ đó; thắng: +30 kinh nghiệm, danh tiếng +10, 1 em xin theo.
  - **chot** – dựng chốt canh: thoại Tùng, bọn GDTX tới thử chốt (6 lính + "Đội dò chốt GDTX"); thắng: +30 kinh nghiệm, 1 em xin theo.
  - **tap** – dạy đàn em phòng thủ: Phong + 4 đàn em mới vs 5 "quân GDTX giả" (đàn em cũ, nửa số cầm gậy); thắng: +35 kinh nghiệm, 2 em xin theo.
  - **tin** – học sinh báo tin: chỉ thoại (4 tin ngẫu nhiên về GDTX), danh tiếng +5, +15 kinh nghiệm, 50% 1 em xin theo.
- Lính địch dùng `gradeMul(13)` × luyện theo tuần. Đàn em xin theo vào cận vệ Phong trước, đầy thì vào đội tướng (`sqAdd`).
- Trận `gprep`: lớp `thugCls` GDTX, `gprepFight` / `gprepEnd`, thêm vào danh sách "hạ hết là thắng".
- Bot173: cả 4 loại chạy xong, về trường, không lỗi.

## 118. Sau GDTX: mạch "Người kế nghiệp" (4 màn)

Người chơi chọn: chủ đề giữ ngôi / trùm trường tử tế / chuẩn bị năm sau, mạch "Người kế nghiệp", mở màn bằng điểm "!" vàng, thưởng danh hiệu + kỷ niệm + tình thân năm trường.
- Bật khi `save.campFin`; tiến độ `save.heir = { st, d, c }`, mỗi màn mở từ ngày hôm sau (`d`). Điểm "!" vàng (`heirSpots`, gắn vào `hoiSpots`) ở Sân bóng lớn → Nhà xe → Cổng trường → Sân sau (`HEIR_AT`).
- **Màn 0** – thoại Khoa/Tùng, `menuOpen` chọn 1 trong 3 em khối 10 (`HEIR_C`: Bảo "Lì" 10A kiểu brawl, Vy "Gió" 10C kiểu trick, Tín "Còi" 10B kiểu kick).
- **Màn 1** – dẹp tàn quân GDTX (Đen "Gậy Gộc") bắt nạt học sinh ở nhà xe: Phong + thân tín + người kế nghiệp (phó tướng phe mình, `heirMk`) vs 6 lính + Đen. Thắng: tình thân 4 trường +5.
- **Màn 2** – giữ cổng trước kẻ thách đấu quận bên (8 lính + thủ lĩnh). Thắng: tình thân +5.
- **Màn 3** – tay đôi: người kế nghiệp vs Mão "Xích" (trùm mới GDTX), Phong đứng ngoài vòng (`player.team = 2`, đòn J/K bị chặn trong `readInput`). Cứ 3.5–5.5 s hiện "📣 HÔ NGAY! (J)" 1.3 s; hô trúng: em ấy hồi 15% máu + hăng máu 5 s (`heirCheer`). Thắng: danh hiệu "Bá vương truyền ngôi" (`titleOf`), ảnh album (`snap`), danh tiếng +30, tình thân +10.
- Người kế nghiệp gục (`heirStep`) = thua; thua thì thử lại ngày hôm sau.
- Trận `heir` dùng `thugCls` GDTX, `heirFight` / `heirEnd`, có trong danh sách "hạ hết là thắng". `heirEnd` trả `player.team = 0`.
- Bot174: đủ 4 màn tới st 4. Bot175 (cân bằng màn 3): hô → thắng sau 31–37 s; không hô → thua sau 27–30 s.

## 119. Sửa lỗi võ đường: đấu tập bị đưa vào nhà bên cạnh

- Lỗi: chỗ đứng trước quầy võ đường là (-56.8, -11), còn Phong xuất hiện ở z = -8. Chỗ đó nằm lọt trong khối **dãy nhà B** (x -61.75…-49.25, z -8.5…-4.5), ngay sát nhà thể chất (z -21…-9).
- Với "Đấu tập với bạn tập", lỗi còn nặng hơn: trận không thuộc `FLD_NO`, nên máy quay bay đi, trận bị chuyển sang bản đồ sân (`fieldFor`) và khung đánh bị `fightArea` mở rộng ra ngoài.
- Cách sửa:
  - Thêm `dojoSpar(kind, at)`: đúng khi trận đấu tập được mở ngay trước quầy võ đường. Đấu tập gọi từ menu tướng thì giữ như cũ.
  - Trong `startHubFight0`, thêm cờ `DJ` = tập hình nộm hoặc `dojoSpar`. Khi `DJ` bật:
    - tâm trận ở (-44, -15), trên sân bóng rổ nửa đông của nhà thể chất, chỗ camera không bị dãy B che;
    - khung đánh x -51…-36.8, z -20.2…-9.8;
    - đánh xong quay về trước quầy;
    - không bay máy quay, không chuyển sang bản đồ sân, không `fightArea`, không có đám đông đứng xem.
- Bot 176–178: tập hình nộm và đấu tập đều đứng ở (-44, -12), đối thủ ở (-44, -18). Ảnh chụp thấy rõ trong nhà thể chất. Không có lỗi.

## 120. Sửa lỗi kẹt sau trận giữ lớp nhà

- **Lỗi:** trận `homedef` ("Giữ lớp nhà": một hội đến đánh lớp của Phong, cửa nháy đỏ) và trận `sellout` ("Dẹp phản") bị kẹt khi hạ hết địch. Trận không bao giờ kết thúc.
  - Nguyên nhân: hai trận này chỉ có phó tướng, không có trùm (`f.boss`), nên không kết thúc kiểu "trùm chịu thua".
  - Hai trận cũng không nằm trong danh sách "hạ hết địch = thắng" (dòng `if ((STU_KINDS.includes(battle.hub) || ['zone', …`).
- **Sửa:**
  - Thêm `'homedef'` và `'sellout'` vào danh sách đó.
  - Thêm chốt an toàn `battle.emptyT`: trận trong sân hết địch quá 8 giây mà chưa khép thì tự tính thắng.
  - Chốt này trừ các trận spar, dojo, tut, flash, gdx, sneak, long, quest và các màn tập, vì chúng có cách kết thúc riêng.
- **Hàm xuất cho bot:** `__game` có thêm `occCls` và `finishDefense`.
- **Bot:**
  - bot 179–181: trận giữ lớp thường (`c.def`) vẫn kết thúc bình thường, chỉ ra trận đấu với đầu sỏ.
  - bot 182: trận `homedef` trước khi sửa thì kẹt hơn 60 giây; sau khi sửa ra màn "GIỮ ĐƯỢC LỚP NHÀ!" khoảng 4 giây rồi về sân. Không có lỗi.

## 121. Sửa lỗi gặp Bảo "Võ Đường" (11B) ngoài sân

- **Lỗi:** gặp Bảo trước cửa 11B (dãy nhà B) rồi chọn "Đấu tập" hoặc "Gây sự", trận bắt đầu ngay chỗ Bảo đứng (z ≈ -2). Đối thủ và địch xuất hiện lùi về phía bắc 3–5 m, nên lọt vào trong khối dãy nhà B (x -61.75…-49.25, z -8.5…-4.5).
- **Sửa:** trong `startHubFight0`, luật chọn vị trí cho khu thể thao (SP) giờ chia hai trường hợp:
  - đứng trong nhà thể chất (`at.z < -9`): đấu giữa nhà, cx trong khoảng -53…-43, cz = -15;
  - đứng ngoài: cz ≥ 1.5, sàn đấu dời ra phía sân bóng nên địch (lùi tới cz-5) không chạm dãy B.
- **Bot 183:** trận lớp 11B vẫn diễn ra đúng trong nhà thể chất.
- **Bot 184:**
  - đấu tập trước cửa 11B: Phong ở (-54, 5), Bảo ở (-54, 4);
  - gây sự: địch đứng ở z 0.7…5.6;
  - đấu tập trong nhà thể chất: cả hai ở z ≈ -11;
  - không còn ai đánh nhau lọt trong dãy B (chỉ còn học sinh trung lập ngồi trong lớp). Không có lỗi.

## 122. Đại chiến bãi sông: chiến trường rất rộng cho trận quy mô lớn

Lựa chọn của người dùng:
- địa điểm: bãi đất trống ven sông;
- dùng cho: sự kiện Đại chiến mới;
- quy mô: giữ tối đa 200 người, đông đều;
- lối chơi: viện binh từ hai đầu bãi, camera xa và bản đồ lớn;
- đối thủ: liên quân trường ngoài;
- lịch: mỗi tuần một chiến thư;
- thắng/thua: hạ tổng tư lệnh là thắng;
- phần thưởng: danh tiếng và kinh nghiệm lớn, ảnh kỷ niệm và danh hiệu, trường ngoài nể mặt.

**Bản đồ `RIVER`** (dựng một lần trong `riverBuild()`, lúc xuất quân lần đầu):
- khung đánh x -50…50, z -23…24.5, rộng khoảng 4 lần sân trường ngoài;
- sông và bãi cát ở phía bắc, nơi địch kéo tới; đê, đường trên đê và cột điện ở phía nam, nơi quân mình chạy xuống;
- chướng ngại có va chạm: 6 cụm ống cống bê tông, 6 đống cát, 3 xe bỏ hoang, thuyền mục, trạm bơm cũ, thùng phuy;
- lau sậy ven bờ, cây dại, cờ hai phe;
- `setWorld` gọi `fogFit()`: ở bãi sông hoặc khi xem toàn cảnh thì sương mù lùi xa (75…190).

**Chiến thư** (`save.river = { w, e, wins, ne }`):
- từ khi mở chương RA PHỐ (`campOpen`), đầu mỗi tuần có 70% nhận chiến thư `riverGen()`;
- liên quân 2–3 trường (`rvPick`): ưu tiên trường ngoài chưa hàng, thiếu thì bù bằng 3 trường mới ven sông trong `RIVER_SCH` (Bãi Bồi, Ven Đê, Bến Phà), mỗi trường có trùm và tướng riêng;
- hẹn trong 2 ngày; bỏ hẹn thì danh tiếng −5;
- vòng xanh ở cổng trường (4.2, 16.4), bấm [J] mở `riverGo()` → "XUẤT QUÂN RA BÃI SÔNG".

**Trận đánh** (`riverCls()`, cờ `c.river` trên nền `c.out`):
- bắt đầu (`riverStart`): "anh em toàn trường" ra bãi cho phe mình đủ khoảng 46% sức chứa sân (tối đa 92 người);
- tổng quân địch = (quân ta + 4) × (0.8 + 0.4 × số trường);
- địch ra từ bờ sông (`eSpot0` khi `W === RIVER`), mặc áo theo trường đang kéo tới (`rvMember`: 65% trường hiện tại, còn lại các trường tới trước);
- viện binh địch (`rvWave`): mỗi trường một đợt, có tướng riêng kèm `ltCard`, banner và thêm 8 đàn em;
- viện binh ta (`riverStep`): 30 giây một đợt, tối đa 4 đợt, mỗi đợt 4–6 người chạy xuống từ đê; quân dự bị cũng chạy vào từ đê (`DOOR_IN` rải theo chiều ngang);
- các trường đồng minh vẫn ra giúp (`outAllies`);
- tổng tư lệnh (trùm của trường mạnh nhất) chỉ ra mặt khi hết viện binh địch: `earlyBossOk` bỏ qua `c.river`; hạ hắn là thắng.

**Camera xa và bản đồ lớn:**
- trong trận bấm M hoặc chạm bản đồ nhỏ để bật/tắt toàn cảnh (`camOverSet`): camera xa gấp 2.4 lần, bản đồ nhỏ phóng to 340×200 (`#mini.big`);
- ở bãi sông, bản đồ nhỏ vẽ thêm vạch bờ sông (xanh) và vạch đê.
- Chế độ này dùng được ở mọi trận, không chỉ bãi sông.

**Kết thúc** (`finishRiver`):
- thắng:
  - +160 kinh nghiệm cho Phong và các tướng, danh tiếng +40;
  - ảnh album;
  - danh hiệu "Bá chủ bờ sông" (`titleOf`, đứng sau "Bá vương cả quận");
  - `ne` = 7 ngày: `foeMul` của các trận trường ngoài ×0.9;
- thua: danh tiếng −10.
- Cả trận tính 2 buổi.

**Sửa lỗi lưu:** `save.heir` (bản 118) và `save.gp` (bản 117) trước đây không được lưu khi tải lại game. Giờ trình tải đọc cả `heir`, `gp` và `river`.

**Bot:**
- bot 185, 3 trường:
  - đầu trận ta 92 / địch 97 trên sân, tổng quân địch 192;
  - 3 đợt viện binh địch, 1 đợt viện binh ta;
  - tổng tư lệnh ra mặt → "BÁ CHỦ BỜ SÔNG!" → về sân;
  - `river.wins` = 1, `ne` = 7.
- bot 186: chiến thư hiện thông báo; vòng xanh ở cổng; menu xuất quân; toàn cảnh và bản đồ lớn hiển thị đúng. Không có lỗi.
- FPS trong headless (render phần mềm) khoảng 17–18 với khoảng 190 người; máy có card đồ hoạ sẽ cao hơn.

## 123. Sửa lỗi kẹt sau khi bị lộ lúc đột nhập căn cứ hội (kho nhà đa năng của Thượng Lưu)

- **Lỗi:** khi đột nhập (`infil`) hoặc cứu người (`rescue`) mà bị lộ, trận `sneak` bắt đầu: Phong đánh một mình 4 đàn em và 1 phó tướng.
  - Trận này không có trùm, lại không nằm trong danh sách "hạ hết địch = thắng", nên đánh hết vẫn treo, không về được.
  - Bản 120 còn loại `sneak` khỏi chốt an toàn 8 giây.
  - Riêng trận bám đuôi bị lộ có trùm (`spawnBoss`) nên vẫn kết thúc bình thường.
- **Sửa:**
  - danh sách thắng thêm `battle.hub === 'sneak' && !battle.bossF`;
  - bỏ `sneak` khỏi danh sách loại trừ của chốt an toàn.
- **Bot 187–192:**
  - việc nhờ "Chặn tai mắt Hắc Long" và việc nhờ đánh trường ngoài, ép lớp 12A ở nhà đa năng, bắt quả tang côn đồ Khánh thuê: đều kết thúc và về sân bình thường;
  - bị lộ trong kho nhà đa năng: trước khi sửa thì treo; sau khi sửa hiện "THOÁT ĐƯỢC!" rồi về sân, đi lại được.
- **Ghi chú cho bot:** đặt `hp = 0` thôi thì địch chưa gục (chỉ kiểm tra ở trạng thái `down`). Phải `f.hp = 0; f.set('down')`.

## 124. Đại chiến bãi sông dài gấp đôi
- Hàng chờ địch `B.queue = (ours + 4) * (1.4 + .6 * số trường)`, số đợt viện binh `n = số trường * 2`, mỗi đợt nghỉ `R.hold = 8` giây có băng rôn.
- Lính địch máu `* 1.55`, đỡ đòn +.1 (tối đa .6). Tổng tư lệnh máu x2 (`bossMul.hp: 2`), còn 50% máu thì pha 2: hồi giáp + 6 cận vệ ★★.
- Mô phỏng sát thương 140/giây: bản cũ 97 giây → bản mới khoảng 190 giây (~x2).

## 125. Nâng đồ hoạ + nút chất lượng
- `GQ` 0 Thấp / 1 Vừa / 2 Cao, lưu `localStorage.bvGfx`; máy cảm ứng mặc định Thấp, máy tính mặc định Cao. Nút `#gfxBtn` dưới nút độ đông (cột zoom bên trái).
- Độ phân giải: Thấp giữ như cũ (h/270), Vừa h/340, Cao h/420.
- Bóng đổ: `sun` đổ bóng PCF, khung bóng đi theo `camLook` (Vừa ±18, map 1024, vẽ bóng cách 1 khung; Cao ±26, 2048). `gfxMark(group)` bật nhận/đổ bóng cho cả map (3 giây quét lại vật mới); nhân vật đổ bóng ngay trong `makeChar`. Đèn `gfxAmb` đỡ vùng râm khỏi đen. Hướng nắng theo buổi (`sunDir` lấy từ `todSet`).
- Hậu kỳ (`gfxRender`): vẽ vào render target HalfFloat có mipmap → shader: bloom rẻ từ mipmap (đêm mạnh hơn), chỉnh màu ở không gian gamma (độ bão hoà, tương phản, ấm ban ngày / lạnh ban đêm, mưa thì xám), viền tối. Thấp thì vẽ thẳng như cũ.
- Nhân vật (Vừa/Cao): lòng trắng mắt, lông mày, miệng; cổ áo, thắt lưng; Cao thêm cúc áo + túi. Miệng há khi đánh/bị đánh, mày nhíu khi đánh/đỡ, thở nhẹ khi đứng. Chỉ nhân vật tạo sau khi đổi mức mới có chi tiết mặt.
- Cảnh vật: tán cây bàng/phượng đung đưa (`HUB.sway`, mưa thì mạnh hơn); lá rụng bay quanh chỗ đứng (`leaves`); mây vô hình chỉ đổ bóng loang trôi trên sân (`clouds`, chỉ Cao, ban ngày, ngoài trời).
- Thời tiết: `wetDay()` ~18% số ngày (từ ngày 3) trời mưa ở sân trường: trời xám, nắng yếu, mưa rơi + vệt nước bắn (`splash`). Gọi trong `gfxWeather()` cuối `todSet`.
- Test (swiftshader, không GPU): sân trường Thấp 13 / Vừa 10 / Cao 6.5 fps; bãi sông 13 / 9 / 7 fps, không lỗi.

## Các chỗ chính trong game.js

- `CLASSES`: dữ liệu 9 lớp (id, khối, tên, đầu gấu, màu, style, desc, tip).
- `READY_GRADE = 11`: khối cao nhất đã chơi được.
- `STYLE`: các kiểu đánh `fast`, `kick`, `dodge`, `bat`, `guard`, `swarm`, mỗi kiểu có chỉ số gốc, đòn, kỹ năng, kiểu đàn em.
- `HEROES`: dữ liệu Phong, Tùng, Khoa, và các đầu gấu (sinh từ `CLASSES`).
- `ATK`: bảng thông số đòn đánh.
- `Fighter`: lớp nhân vật (đánh, trúng đòn, tư thế, vũ khí).
- `controlPlayer`, `controlAI` (né, đỡ, sợ, đánh), `assignTargets`.
- `enterHub`, `stepHub`, `openSelect`, `startBattle`, `stepBattle`, `finishBattle`, `callReserves`, `spawnSoldier`.

## Việc còn lại
- **Gói phe phái** (người dùng chọn, làm TRƯỚC đợt B, C): P1 ĐÃ XONG mục 39, P2 ĐÃ XONG mục 40. Tiếp theo: đợt B rồi đợt C.
- **Gói "trường hay hơn"** (người dùng chọn, GỘP VÀO ĐỢT B, chia 2 phần để test giữa chừng):
  - **B1 ĐÃ XONG (mục 42)**: 4 cơ sở vật chất thành công trình 3D + Phòng tập võ (như đã chốt) · **Trường đổi theo tiến độ**: thu phục lớp nào thì hành lang lớp đó treo cờ/băng rôn đỏ của phe, tường có graffiti; lớp bị chiếm đổi màu địch · **Học sinh sinh hoạt**: 5–6 nhóm (đá cầu, nhảy dây, đánh cờ, hàng rong, xếp hàng căng tin) có động tác thật, đi gần nghe bàn tán theo danh tiếng/trận gần nhất, đánh nhau gần thì chạy tán loạn.
  - **B2 ĐÃ XONG (mục 43)**: hành lang tầng 2 + cầu thang, phố trước cổng (quán chè, net), hẻm sau trường (phục kích, túi đồ), đồng phục & phù hiệu phe. Tiếp theo: đợt C (chờ người dùng).
  - Người dùng KHÔNG chọn: loa phát thanh/bảng tin, góc bí mật, mini-game ngoài đánh nhau, sự kiện theo tuần. Tên game đã đổi thành Bá Vương Học Đường; giữ tên trường THPT Hắc Long; chưa đổi tên hội, trường đối thủ, biệt danh, tên chiêu (người dùng bỏ qua câu đó).
- **3 đợt người dùng chọn trước đó:** A (lớp 11A9 + chức vụ + cây kỹ năng) ĐÃ XONG mục 35–38; B: 4 cơ sở vật chất (căng tin, y tế, thư viện, phòng truyền thống) thành công trình 3D trên sân, đến gần J để dùng, + Phòng tập võ mới (tập với hình nộm/bạn tập lấy điểm kỹ năng hoặc kinh nghiệm, mỗi ngày 1 buổi); C: đàn anh ra trường "Bão" (từ danh tiếng 120 ngồi quán nước ngoài cổng, 3 thử thách, mỗi cái dạy chiêu/điểm kỹ năng, chuyện quá khứ với Long; sau khi thắng Long là boss ẩn tay đôi) + hướng dẫn (màn tập 2 phút do Khoa dẫn trong lớp 11A9 khi chơi mới, rồi nhắc ngắn lần đầu gặp mỗi tính năng, bỏ qua được). Các đề xuất người dùng KHÔNG chọn: mâu thuẫn trong phe, trống trường/giám thị, nhà thi đấu, thời tiết, màn 2, tốt nghiệp, sống sót, vũ khí, cân bằng/độ khó, thành tựu, GitHub Pages (câu nội dung bị bỏ qua).
- Bước 6 đã xong mục 28–34 (mục 34: kiếm quỹ phe — bảo kê, việc vặt, hộ tống, cược, bán vé, xu rơi).
- Mục 28–33 (mục 32–33: trung thành mốc 80/40/20, bị thương 2 trận / y tế 1 trận, phó tướng cũng bị thương, y tế 150, chữa 5/người; người dùng chọn qua câu hỏi trắc nghiệm — người dùng thích được hỏi dạng trắc nghiệm).
- Mục 28–31 (người dùng chọn 5 + 9 + 2, luyện kiểu "trả quỹ + đánh bao cát", đủ 3 cơ sở vật chất, bỏ mặc thì mất lớp, tăng độ khó trận lớp). Chưa cân bằng kỹ giá quỹ/độ khó; bot (không biết đỡ/né) vẫn đạt 30 điểm bao cát.
- Bước 5 đã xong mục 18–27. Bản chơi thử đã cập nhật tới commit "Danh tiếng và kẻ thách đấu ở cổng, luật ngầm, nhiệm vụ riêng 12 tướng…".
- Chưa kiểm chứng: tướng tự tay đôi với phó tướng (ngẫu nhiên, bot chưa gặp), 11 nhiệm vụ riêng ngoài nhiệm vụ của Tuấn, dòng danh hiệu ở HUD trên điện thoại. Chưa cân bằng độ khó cho phần mới.
- Hỏi người dùng có gộp vào `main` để đưa lên GitHub Pages (`.../game/`) không. Vũ khí vẫn tắt (`WEAPONS_ON = false`).

### Ý tưởng ĐANG CHỜ người dùng chọn (phe phái, lớp học, cơ sở vật chất)
ĐÃ LÀM ở bước 6: mục 5, 9, 2, rồi 1 và 11. Còn lại chưa làm. Người dùng chọn xong thì chốt thiết kế chi tiết với họ rồi mới làm.
- **A. Phe phái**
  1. Lòng trung thành từng lớp (0–100): tăng khi ghé thăm, làm nhiệm vụ, thắng cùng tướng lớp đó; giảm khi bỏ mặc, thua, phạm luật. Thấp thì lớp dễ bị trường khác lôi kéo (như vụ Cường).
  2. Bảo vệ lãnh địa: lớp chưa thu phục hoặc trường khác đánh một lớp phe mình (cửa nháy đỏ), Phong về giữ (trận phòng thủ trong lớp, có quân lớp đó). Bỏ mặc quá 2 trận thì mất lớp tạm thời.
  3. Chức vụ cho tướng: quân sư (+kinh nghiệm), tiên phong, giữ nhà (tự đánh trả khi lãnh địa bị tấn công), thủ quỹ.
  4. Mâu thuẫn trong phe: hai tướng cãi nhau, Phong chọn bên hoặc cho đấu tập phân xử; ảnh hưởng tim.
- **B. Lớp học dùng nhiều hơn**
  5. Lớp đã thu phục thành căn cứ: vào không phải đánh, tướng ngồi bục; mỗi lớp luyện một thứ: 10A1 kinh nghiệm, 10A4 thể lực, 10A7 tốc độ/né, 11A2 sức đánh, 11A5 phòng thủ/đỡ, 11A8 tuyển thêm lính, 12A1 thêm lính ra trận từ đầu, 12A3 máu, 12A6 mẹo phá thế.
  6. Giờ học và giờ ra chơi theo tiếng trống trường: ra chơi mới được gây sự; giờ học ngồi trong lớp chơi trò nhỏ (ngủ gật không để thầy bắt, truyền giấy) kiếm điểm học; trốn học nhiều bị gọi lên phòng giám thị.
  7. Đánh nhau trong tiết học: chỉ đánh khi thầy quay lên bảng, bị bắt thì bị phạt.
  8. Lớp đổi băng rôn sang khăn đỏ/cờ phe khi thu phục; nâng cấp thì có bao cát, tủ cúp.
- **C. Cơ sở vật chất**
  9. Quỹ phe: mỗi lớp nộp sau mỗi trận; xây/nâng cấp phòng tập (chỉ số), căng tin (đồ ăn hồi máu, trà sữa tăng sức), phòng y tế (lính bị thương hồi nhanh), thư viện (Khoa tra điểm yếu lớp địch), phòng truyền thống (chiến tích, ảnh, bảng xếp hạng).
  10. Khu mới: nhà thi đấu (giải nội bộ hằng tuần), phòng giám thị + thầy đi tuần, sau dãy nhà vệ sinh (chỗ hẹn tay đôi), vườn trường (tăng tim nhanh).
  11. Lính bị thương: lính bị hạ nằm phòng y tế 1–2 trận.
- **Đề xuất tiếp của Claude:** mục 3 (chức vụ cho tướng, "giữ nhà" nối với lãnh địa), mục 8 (băng rôn/bao cát/tủ cúp trong căn cứ, đồ 3D cho phòng truyền thống). Mục 6, 7, 10 là thay đổi lớn (cảnh và trò chơi nhỏ mới).
- Các đề xuất cũ chưa chọn: thế lực trường khác (màn 2) và phố quanh trường, đàn anh đã ra trường, lễ tốt nghiệp + chơi lại, mưa ở trận quan trọng, ảnh kỷ niệm.

## Kiểm thử
- Bot Playwright: dựng server tĩnh phục vụ thư mục `game/`, chạy Chromium với `--use-gl=angle --use-angle=swiftshader`.
- `window.__game` có thêm `finishBattle(win)`, `enterBase(c)`, `stuTick`, `students()`, `npcMenu2(f)`, `enterHome(keep)`, `openSkills`, `postsMenu`, `homeUpMenu`, `startTrain`, `openFund`, `raidTick`, `baseCls`; và `talkNext(skip)` (qua thoại), `npcMenu(fighter)` (mở menu tướng), `startHubFight`, `startDuel`, `duelFoe`, `openRank`, `rankList`, `rebuildHub`, `diploMenu(cls, fighter)`, `accuseMenu`, `diploTick`, `moleTurn`, `openBoard`, `startBattle(cls)`, `CLASSES`, `FINAL`, `FINAL_DOOR`, `openSelect`, `desks`. Trong `page.evaluate` nhớ truyền tham số. · `facMenu2`, `factionMenu(f)`, `facTick`, `facWar`, `raidTick2()` · `wellMenu(w)`, `councilEar`, `fadeFloors` · B2: `shopMenu(k)`, `uniMenu`, `uniPick`, `stepAlley`, `levelStep`, `startHubFight`, `finishHubFight`, `enterHub`, `lootMesh`.
- Dùng `__game.doors` và `__game.tryDoor(d)` để vào lớp, đặt sẵn tiến độ bằng localStorage `truongloan_v1`, cho bot bấm J/K/Q để đánh.
- Bot không biết đỡ hay né, nên tỉ lệ thắng của bot thấp hơn người chơi thật.
