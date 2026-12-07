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
- `window.__game` có thêm `finishBattle(win)`, `enterBase(c)`, `stuTick`, `students()`, `npcMenu2(f)`, `enterHome(keep)`, `openSkills`, `postsMenu`, `homeUpMenu`, `startTrain`, `openFund`, `raidTick`, `baseCls`; và `talkNext(skip)` (qua thoại), `npcMenu(fighter)` (mở menu tướng), `startHubFight`, `startDuel`, `duelFoe`, `openRank`, `rankList`, `rebuildHub`, `diploMenu(cls, fighter)`, `accuseMenu`, `diploTick`, `moleTurn`, `openBoard`, `startBattle(cls)`, `CLASSES`, `FINAL`, `FINAL_DOOR`, `openSelect`, `desks`. Trong `page.evaluate` nhớ truyền tham số. · B2: `shopMenu(k)`, `uniMenu`, `uniPick`, `stepAlley`, `levelStep`, `startHubFight`, `finishHubFight`, `enterHub`, `lootMesh`.
- Dùng `__game.doors` và `__game.tryDoor(d)` để vào lớp, đặt sẵn tiến độ bằng localStorage `truongloan_v1`, cho bot bấm J/K/Q để đánh.
- Bot không biết đỡ hay né, nên tỉ lệ thắng của bot thấp hơn người chơi thật.
