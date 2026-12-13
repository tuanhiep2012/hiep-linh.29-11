# Bá Vương Xuyên Hè — Hồ sơ nhân vật

> GĐ1 · tài liệu 3. Đi kèm `GDD.md`, `BAN_DO.md`, `../KICH_BAN.md`.
> Kiểu đồ hoạ: **low-poly tranh vẽ** (chốt 12/2026). Mô hình 3D xoay được xem ở trang artifact (`nhan-vat/index.html`). Bảng dưới sinh từ `nhan-vat/chars-data.js` – sửa ở đó rồi chạy lại.

## 1. Quy ước

| Mục | Quy ước |
|---|---|
| Kiểu đồ hoạ | Low-poly tranh vẽ: khoảng 5 đầu, đứng dạng chân, vai rộng, nắm tay và giày to; mặt cắt thô, tô bóng 3 bậc, gấu áo viền đậm, sơ mi kẻ ô pixel; viền sáng ấm khi chiều tối. Bộ dựng: `nhan-vat/painted.js` |
| Bảng màu | 32 màu chung (mục 2). Mọi màu trong hồ sơ lấy từ bảng; đậm/nhạt ở gấu, nếp vải do texture tự sinh. Không thêm màu ngoài bảng |
| Đồ nhận diện | Mỗi người 1–2 lớp áo/đồ riêng (áo buộc hông, ba lô, dép tông, găng…), không vũ khí — nhìn bóng dáng là biết ai |
| Khung người | Cao 1 ≈ 1,75 m. Mỗi người có **hệ số cao (h)** và **hệ số ngang (w)** riêng: thân, vai, bụng giãn theo w; chân, thân dài theo h. Đầu giữ nguyên cỡ để mặt dễ đọc |
| Nhận diện từ xa | Mỗi người trong đoàn có **một màu chủ đạo** và **một dáng** khác nhau: Khải to vai, Đại béo, Vy mảnh cao, A Páo nhỏ, Long cao đen. Không hai người cùng màu áo chủ đạo |
| Từ Bá Vương | Phong giữ khăn đỏ trán; Tùng "Béo" và Khoa "Kính" là bạn 11D; Long "Hắc Long" là trùm trường cũ; ba trùm lớp cũ Bá Vương đã theo phe Phong: Đại "Lưu Ban" (12C), Bảo "Võ Đường" (11B), Vy "Gió" (10C), cameo Sơn "Núi" (12B); Minh "Máy Tính" (lớp chuyên tin); Khải "Phù Sa" là trùm THPT Bãi Bồi. Nhắc tên qua thoại: Hùng "Sẹo" (11A), Cường "Bầy Đàn" (11C), Khánh "Lớp Trưởng" (12A), Tuấn "Sút" (10B) |
| Phong luôn mạnh nhất | Chỉ số đồng đội không ai vượt Phong ở Lực + Máu cùng lúc (Long gần nhất) |
| Không vũ khí | Không ai trong đoàn cầm vũ khí. Đèn flash của Mai, laptop của Minh là đồ nghề, không gây sát thương |
| Mức chi tiết | **A** đầy đủ (đoàn chính + Tùng) · **B** vừa (trùm trẻ ở lại, trùm và tay chân chính) · **C** gọn (dân, công an, tay chân phụ) |
| Áo kiểu | tee áo phông · shirt sơ mi · tank ba lỗ · jacket áo khoác · coat vest · ao áo cánh / áo chàm / bà ba |

## 2. Bảng màu chung (32 màu)

| # | Tên | Mã | # | Tên | Mã |
|---|---|---|---|---|---|
| 1 | Kem | `#f2ede0` | 17 | Đỏ Bá Vương | `#c8141d` |
| 2 | Kaki | `#c9b57a` | 18 | Đỏ sẫm | `#7a2420` |
| 3 | Xám bạc | `#9a9a9a` | 19 | Cam đỏ | `#e8501c` |
| 4 | Tóc bạc | `#e0dcd4` | 20 | Cam | `#f0a020` |
| 5 | Xám nâu | `#5a5048` | 21 | Vàng đồng | `#c9a23a` |
| 6 | Xám đậm | `#3a3a40` | 22 | Xanh lá | `#2f9e4e` |
| 7 | Than | `#2a2a2e` | 23 | Xanh rêu | `#6f8f5a` |
| 8 | Đen | `#141218` | 24 | Xanh lính | `#3a4a2a` |
| 9 | Nâu đen | `#2a1c14` | 25 | Xanh biển | `#2f74a8` |
| 10 | Nâu sẫm | `#3a2a1a` | 26 | Xanh xám | `#4f6b8a` |
| 11 | Nâu da | `#8a6a4a` | 27 | Chàm | `#1f2a4a` |
| 12 | Da sáng | `#f0c9a0` | 28 | Navy | `#2a3a5a` |
| 13 | Da hồng | `#e0b08a` | 29 | Tím nhạt | `#b8a0d8` |
| 14 | Da vừa | `#d9a77c` | 30 | Tím sẫm | `#5a2a6a` |
| 15 | Da bánh mật | `#c98f5a` | 31 | Hồng | `#e87a9a` |
| 16 | Da rám | `#a8703f` | 32 | Tím hồng | `#8a5a7a` |

## 3. Bảng nhận diện nhanh (đoàn chính)

| Nhân vật | Màu chủ đạo | Dáng | Món nhận ra | Đồ nhận diện |
|---|---|---|---|---|
| Phong "Bá Vương" | Kem | cao ×1, ngang ×1 | băng trán, băng cổ tay | undefined (Xanh xám), áo buộc hông (Đỏ Bá Vương) |
| Tùng "Béo" | Xanh rêu | cao ×1.02, ngang ×1.12 | băng cổ tay, máy ảnh | ba lô / gùi (Navy) |
| Khải "Phù Sa" | Nâu da | cao ×1.1, ngang ×1.2 | khăn vắt vai, dây chuyền | găng tay (Than), xắn ống quần |
| Khoa "Kính" | Tóc bạc | cao ×0.96, ngang ×0.88 | kính, túi | undefined (Kaki), ba lô / gùi (Xanh rêu) |
| Hùng "Trâu Cày" | Xanh xám | cao ×1.06, ngang ×1.18 | khăn vắt vai, nón lá | undefined (Kaki), khăn vắt vai (Kaki), dép tông |
| Đại "Lưu Ban" | Vàng đồng | cao ×1.02, ngang ×1.3 | bụng to, nón lá | dép tông, túi đeo hông (Nâu da) |
| Mai  | Xanh biển | cao ×0.94, ngang ×0.9 | máy ảnh, mũ lưỡi trai | túi đeo hông (Kaki) |
| A Páo "Sơn Dương" | Chàm | cao ×0.88, ngang ×0.85 | khăn quàng, túi | thắt lưng vải (Đỏ Bá Vương), ba lô / gùi (Nâu da) |
| Vy "Gió" | Xanh lá | cao ×0.97, ngang ×0.82 | băng trán | ba lô / gùi (Hồng), xắn ống quần |
| Long "Hắc Long" | Đen | cao ×1.12, ngang ×1.02 | sẹo, dây chuyền | undefined, undefined (Đen) |
| Hải "Cá Đuối" | Cam đỏ | cao ×1, ngang ×1 | khăn vắt vai, băng cổ tay | dép tông |
| Minh "Máy Tính" | Navy | cao ×0.98, ngang ×0.92 | kính, thẻ / phù hiệu | ba lô / gùi (Navy) |
| Trang "Lớp Trưởng" | Tím nhạt | cao ×0.96, ngang ×0.92 | kính, đồng hồ | túi tote (Nâu da) |
| Quân "Shipper" | Cam | cao ×0.98, ngang ×0.95 | mũ lưỡi trai, túi | găng tay (Than) |

## 4. Đoàn chính

### Phong "Bá Vương"

**18 tuổi · Phố · nhập đoàn: Từ đầu**  
Nhân vật chính. Vừa tốt nghiệp THPT Hắc Long, đỗ Bách Khoa. Người chơi điều khiển.

**Ngoại hình.** Cao vừa, dáng gọn. Tóc đen dựng. Khăn đỏ buộc trán (dấu hiệu từ Bá Vương). Áo phông trắng đã ngả màu, quần bò sẫm, giày vải trắng lấm bùn dần theo chặng. Băng cổ tay đỏ.  
Khung: cao ×1, ngang ×1 · tóc dựng · áo tee · phụ kiện: băng trán, băng cổ tay · đồ nhận diện: undefined (Xanh xám), áo buộc hông (Đỏ Bá Vương)  
Bảng màu: Da Da hồng · Tóc Đen · Áo Kem · Quần Chàm · Giày Kem · băng trán Đỏ Bá Vương · băng cổ tay Đỏ Bá Vương

**Tính cách.** Ít nói, làm nhiều. Lì, không chịu bỏ bạn. Hài kiểu khô, đáp một câu ngắn là xong. Ghét bắt nạt, ghét người lớn ỷ thế. Không bao giờ cầm vũ khí.

**Cách nói.** Xưng hô: tao – mày với bạn cùng tuổi; cháu – chú/cô/bác/ông/bà; em – anh/chị; con – bố mẹ. Câu ngắn, ít cảm thán. Khi tức thì càng nói ít.  
Câu cửa miệng: "Đánh đúng người." · "Thế thì đi." · "Giờ thì có rồi."

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 160 · Lực 12 · Tốc 11 · Lì 10 | Toàn diện: combo 3 đòn, đá nặng, túm, đỡ/né; nộ Lốc Xoáy; tối thượng Bá Vương Xuyên Hè (mở sau đại chiến). | Chiêu đôi với mọi đồng đội (xem từng người). | Người chơi điều khiển. | Lái Wave của bố – xe chậm nhưng bền, sửa được dọc đường. |

**Thoại trong trận.** Ra sân: "Đánh đúng người thôi." · Cứu Phong / đồng đội: "Tao đây." · Bị gục: "…Chưa xong đâu." · Hạ tay chân có tên: "Một."

**Quan hệ.** Tùng – bạn thân nhất từ lớp 11 · Khải – đối thủ cũ thành bạn, cà khịa bảng đếm · Long – đàn anh cũ, từng đánh bại ở sân thượng · Mai – chị khoá trên, dần thân · Mẹ Phong – sợ con đánh nhau, Phong nói dối "đi chơi"

**Mạch riêng.** Đi tìm bạn → học cách dựa vào người khác. Mở đầu định đi một mình; cuối game đứng giữa 13 người và cả bốn vùng. Câu chốt ở đoạn kết: "Hè này đánh đúng người."  
Cảnh riêng: Đêm bờ sông (làng): kể chuyện Tùng, hồi tưởng sân trường · Đêm đồi chè (núi): với Mai · Đêm bãi biển: với Long

### Tùng "Béo"

**18 tuổi · Phố · nhập đoàn: Đoạn kết (người được tìm)**  
Bạn thân của Phong, người mất tích. Từ lớp trưởng phe 11D ở Bá Vương thành bạn thân sau khi thua Phong.

**Ngoại hình.** To ngang (gầy đi rõ sau ba tuần bị giữ – mô hình chặng biển dùng w 1,0). Tóc dựng, cười nhe răng. Áo phông xanh rêu công ty phát, quần kaki xám. Đeo máy ảnh cũ – lúc bị giữ thì không có.  
Khung: cao ×1.02, ngang ×1.12 · tóc dựng · áo tee · phụ kiện: băng cổ tay, máy ảnh · đồ nhận diện: ba lô / gùi (Navy)  
Bảng màu: Da Da vừa · Tóc Đen · Áo Xanh rêu · Quần Xám nâu · Giày Xám đậm · băng cổ tay Đỏ Bá Vương

**Tính cách.** Hiền, thật thà, ham ăn, hay đùa. Đánh nặng tay nhưng chậm, biết mình không phải đối thủ của Phong; không bao giờ bỏ chạy khi bạn cần. Đọc kỹ giấy tờ trước khi ký – lý do cả câu chuyện.

**Cách nói.** Xưng hô: tao – mày. Nói nhanh, hay hỏi lại, đùa chuyện ăn.  
Câu cửa miệng: "Tao đánh không lại bọn nó. Nhưng tao đứng đây." · "Ơ… sao đông thế này?"

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Không vào trận | Không vào trận (bị giữ suốt game). Riêng màn 5.5b đứng giữ khung cửa phòng tạm giữ (tự động). Ở đoạn kết đi cùng đoàn, ngồi sau xe Phong. | — | — | Ngồi sau Phong ở đoạn kết, chụp ảnh từng vùng. |

**Quan hệ.** Phong – bạn thân · Trung uý Đức – người giữ rồi thả, chở lên phố · Cả Hổ – kẻ đổ oan

**Mạch riêng.** Xuất hiện qua manh mối (ảnh cột mốc, nắp ống kính, áo ở kho chè), hồi tưởng, gặp 10 phút ở đồn (4.7), được giải oan (5.7b). Nhận học bổng đầu tiên của quỹ Tập đoàn V, vào Bách Khoa.  
Cảnh riêng: —

### Khải "Phù Sa"

**18 tuổi · Phố (THPT Bãi Bồi cũ) · nhập đoàn: Mở đầu (1.4)**  
Trùm THPT Bãi Bồi thời Bá Vương, thua Phong ở đại chiến bãi sông. Cũng đỗ Bách Khoa.

**Ngoại hình.** To, cao, vai rộng nhất đoàn trẻ. Tóc húi cua. Da rám nắng. Áo ba lỗ màu phù sa (màu trường cũ), quần kaki, khăn vắt vai. Dây chuyền bạc.  
Khung: cao ×1.1, ngang ×1.2 · tóc cua · áo tank · phụ kiện: khăn vắt vai, dây chuyền · đồ nhận diện: găng tay (Than), xắn ống quần  
Bảng màu: Da Da bánh mật · Tóc Đen · Áo Nâu da · Quần Xám đậm · Giày Than · khăn vắt vai Tóc bạc

**Tính cách.** Ồn ào, hiếu thắng, sĩ diện nhưng thẳng tính. Thua là nhận. Coi Phong là đối thủ suốt đời và bạn tốt nhất (không bao giờ nói ra).

**Cách nói.** Xưng hô: tao – mày; gọi Phong là "thằng Bá Vương". Nói to, khoe, cà khịa; cuối câu hay cười khẩy.  
Câu cửa miệng: "Đếm đi, hôm nay tao hạ nhiều hơn." · "Đi một mình thì mày ngu." · "Về đúng lúc."

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 190 · Lực 13 · Tốc 7 · Lì 13 | Húc vai mở đường, phá hàng đỡ của lính khá. | Song Sơn – hai người cùng húc, hất văng cả hàng. | Lao lên đầu, nhắm chỗ đông nhất. | Con Dream "nổ phát ăn ngay"; chở đồ nặng. |

**Thoại trong trận.** Ra sân: "Đếm đi, hôm nay tao hạ nhiều hơn." · Cứu Phong / đồng đội: "Nằm xuống, thằng Bá Vương!" · Bị gục: "Tao… chỉ trượt chân thôi…" · Hạ tay chân có tên: "Cộng một vào bảng!"

**Quan hệ.** Phong – bảng đếm ai hạ nhiều hơn (bộ đếm riêng cả game) · Đại – hai đứa to xác, thi ăn · Long – nể nhưng không chịu nhận

**Mạch riêng.** Từ "đi theo để chứng minh tao hơn mày" thành người giữ lưng Phong. Cuối game tổng kết bảng đếm: chênh đúng 1 – Khải đòi đánh lại.  
Cảnh riêng: Đường 1: kể chuyện bỏ ăn hai ngày sau trận bãi sông · Đêm bờ sông: chen ngang cảnh cảm động "Mai tao vẫn hạ nhiều hơn mày"

### Khoa "Kính"

**18 tuổi · Làng Bến Đò (quê ngoại) · nhập đoàn: Chặng 1 (2.1)**  
Bạn cùng lớp 11D ở Bá Vương, về quê ngoại nghỉ hè. Người đọc giấy tờ của đoàn.

**Ngoại hình.** Thấp, gầy. Tóc rẽ ngôi. Kính cận gọng đen. Sơ mi kẻ mờ cài kín cổ (kể cả giữa nắng), quần âu, dép quai hậu. Túi đeo chéo đựng sách.  
Khung: cao ×0.96, ngang ×0.88 · tóc rẽ ngôi · áo shirt · phụ kiện: kính, túi · đồ nhận diện: undefined (Kaki), ba lô / gùi (Xanh rêu)  
Bảng màu: Da Da hồng · Tóc Nâu sẫm · Áo Tóc bạc · Quần Xanh xám · Giày Xám nâu · túi Xanh lính

**Tính cách.** Mọt sách, cẩn thận, hay lo, nói thẳng sự thật khó nghe. Sợ độ cao. Mê bắt lỗi chính tả – lý do phát hiện giấy tờ giả.

**Cách nói.** Xưng hô: tớ – cậu với Phong (giữ từ Bá Vương), tao – mày khi bực. Câu chính xác, hay đính chính, thì thầm bình luận.  
Câu cửa miệng: "Giấy tờ của bọn này sai lỗi chính tả." · "Hiểu rồi." · "Sau lưng mày kìa!"

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 110 · Lực 8 · Tốc 10 · Lì 7 | Hiện dấu "!" trên đầu địch sắp đánh lén Phong. | Kính Lúp – 3 đòn kế tiếp của Phong chí mạng. | Đứng sau Phong 3–4 m, né là chính, đánh lính đã ngã. | Đọc bản đồ: hiện đường ngắn nhất ở quãng đường. |

**Thoại trong trận.** Ra sân: "Tớ đứng sau. Nhưng tớ thấy hết." · Cứu Phong / đồng đội: "Sau lưng mày kìa!" · Bị gục: "Kính… kính tao đâu…" · Hạ tay chân có tên: "Đúng như tớ tính."

**Quan hệ.** Phong – bạn cũ, cố vấn · Minh – hai bộ óc, hay cãi chuyện máy tính vs sách · Hùng – kèm Hùng đọc chữ trên xe

**Mạch riêng.** Từ người đứng ngoài thành người tìm ra mấu chốt (tờ ủy quyền trống ở 2.6). Ở núi vượt sợ độ cao để qua cầu treo.  
Cảnh riêng: Đường 2: sợ độ cao, Hùng cõng qua đoạn sạt · Đêm bờ sông: giải thích "đừng ký gì hết"

### Hùng "Trâu Cày"

**18 tuổi · Làng Bến Đò · nhập đoàn: Chặng 1 (2.3)**  
Trai làng khoẻ nhất xã, kéo cày thay trâu. Thợ sửa xe của đoàn (học Ông Bảy).

**Ngoại hình.** Vạm vỡ, tay to. Da cháy nắng. Tóc ngắn. Áo cánh xanh bạc màu xắn tay, quần lửng, chân đất hoặc dép tổ ong. Khăn vắt vai, nón lá đeo lưng.  
Khung: cao ×1.06, ngang ×1.18 · tóc ngắn · áo ao · quần đùi · phụ kiện: khăn vắt vai, nón lá · đồ nhận diện: undefined (Kaki), khăn vắt vai (Kaki), dép tông  
Bảng màu: Da Da bánh mật · Tóc Đen · Áo Xanh xám · Quần Than · Giày Xám nâu · khăn vắt vai Kaki

**Tính cách.** Chân chất, ít chữ, khoẻ và tốt bụng. Chưa ra khỏi làng bao giờ nên cái gì cũng lạ. Thích sửa máy.

**Cách nói.** Xưng hô: tao – mày, gọi Phong là "ông" khi trêu. Giọng quê, chậm, chắc.  
Câu cửa miệng: "Tao chưa ra khỏi làng bao giờ." · "Tao… nằm tí thôi…" · "Để tao."

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 180 · Lực 12 · Tốc 8 · Lì 12 | Kéo đổ vật nặng, đẩy lùi cả nhóm. | Kéo Cày – túm địch ném về phía Phong, Phong đá bay. | Giữ cạnh Phong, ưu tiên vật môi trường gần nhất. | Xe ba gác (+12 ô túi đồ, chở Đại); sửa xe nhanh gấp đôi. |

**Thoại trong trận.** Ra sân: "Cày xong ruộng rồi, giờ cày bọn này." · Cứu Phong / đồng đội: "Để tao!" · Bị gục: "Tao… nằm tí thôi…" · Hạ tay chân có tên: "Nhẹ như bao thóc."

**Quan hệ.** Đại – bạn từ bé, chở Đại trên ba gác · Ông Bảy – thầy sửa xe · Khoa – học chữ

**Mạch riêng.** Lần đầu xa làng → thấy biển, thấy phố. Cuối game về làng, mở tiệm sửa xe cạnh nhà Ông Bảy.  
Cảnh riêng: Đêm bờ sông: hỏi Phong về Tùng · Đường 4: sửa xích xe Minh dưới mưa

### Đại "Lưu Ban"

**20 tuổi · Làng Bến Đò · nhập đoàn: Chặng 1 (2.3)**  
Trùm lớp 12C cũ ở THPT Hắc Long (Bá Vương), ngồi lớp 12 ba năm, bị Phong "tiễn tốt nghiệp". Quê Bến Đò, lên phố ở nhờ đi học; lưu ban vì đêm bốc vác chợ đêm gửi tiền nuôi hai em. Ra trường về làng chăn vịt thuê. Cái khiên thịt của đoàn.

**Ngoại hình.** To béo nhất đoàn, bụng phệ. Tóc xoăn rối. Áo phông vàng chật, quần đùi, dép lê. Nón lá rách vành.  
Khung: cao ×1.02, ngang ×1.3 · tóc xoăn · áo tee · quần đùi · phụ kiện: bụng to, nón lá · đồ nhận diện: dép tông, túi đeo hông (Nâu da)  
Bảng màu: Da Da bánh mật · Tóc Đen · Áo Vàng đồng · Quần Xám đậm · Giày Nâu da

**Tính cách.** Lười, ham ngủ, ham ăn, nhưng khi đánh thì lì nhất. Hài nhất đoàn. Không ngại bị chê học dốt.

**Cách nói.** Xưng hô: tao – mày. Lè nhè, nói trống không, đùa đúng lúc căng thẳng.  
Câu cửa miệng: "Đánh xong cho tao ngủ." · "Có đánh nhau à? Tao đi!" · "Bơi thi không?"

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 210 · Lực 9 · Tốc 7 · Lì 15 | Chịu đòn: kéo địch đánh mình thay Phong. | Ôm Lưu Ban – ôm cứng trùm 3 giây cho Phong đánh. | Chen vào giữa Phong và nhóm địch đông nhất. | Ngồi thùng ba gác; lùa vịt / gia súc chặn đường. |

**Thoại trong trận.** Ra sân: "Đánh xong cho tao ngủ." · Cứu Phong / đồng đội: "Đánh tao này, đánh nó làm gì!" · Bị gục: "Thôi… ngủ luôn đây…" · Hạ tay chân có tên: "Ai bảo đứng gần tao."

**Quan hệ.** Phong – trùm cũ bị Phong hạ, đi theo từ Bá Vương · Khoa – bạn cùng trường cũ, hay xin chép bài · Hùng – bạn từ bé · Khải – thi ăn · A Páo – dạy A Páo bơi (dở)

**Mạch riêng.** Đứa bị coi là vô dụng → người đứng mũi chịu sào ở mọi trận giữ điểm. Đoạn kết đi thi lại lần ba, đỗ.  
Cảnh riêng: Đêm bờ sông: ngủ gật · Đến biển: rủ bơi thi

### Mai

**20 tuổi · Phố (sinh viên Bách Khoa) · nhập đoàn: Chặng 2 (3.2)**  
Sinh viên năm hai Bách Khoa, đi tình nguyện chụp ảnh tư liệu ở Bản Mây. Người giữ nhật ký ảnh.

**Ngoại hình.** Nhỏ người. Tóc buộc đuôi ngựa, mũ lưỡi trai đỏ cam. Áo phông xanh in "Bách Khoa", sơ mi kem khoác ngoài, quần dài túi hộp, giày vải trắng. Máy ảnh đeo cổ không bao giờ rời.  
Khung: cao ×0.94, ngang ×0.9 · tóc đuôi ngựa · áo tee · phụ kiện: máy ảnh, mũ lưỡi trai · đồ nhận diện: túi đeo hông (Kaki)  
Bảng màu: Da Da sáng · Tóc Nâu đen · Áo Xanh biển · Khoác Tóc bạc · Quần Navy · Giày Kem · mũ lưỡi trai Cam đỏ

**Tính cách.** Nhanh mồm, tinh nghịch, thích đặt tên ảnh. Bên trong nhạy cảm, từng mất liên lạc một người bạn năm nhất. Hiểu đoàn hơn ai hết qua ống kính.

**Cách nói.** Xưng hô: mình – bạn với Phong lúc đầu, sau thành "tớ – cậu"; gọi cả đoàn là "các bạn". Hỏi vặn, đặt tên ảnh dí dỏm, lúc lắng nói chậm hẳn.  
Câu cửa miệng: "Đứng yên! … Rồi, đẹp." · "Tấm này đặt tên gì?" · "…Ảnh đẹp mà."

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 100 · Lực 6 · Tốc 12 · Lì 6 | Đèn flash làm choáng nhóm địch trước mặt (không phải vũ khí). | Khoảnh Khắc – chậm thời gian 3 giây, tự chụp ảnh vào nhật ký. | Giữ khoảng cách 5–6 m, chọn góc có nhiều địch để flash, chạy khi bị áp sát. | Ngồi sau xe Vy; đặt tên mọi ảnh, chụp lại ảnh mờ. |

**Thoại trong trận.** Ra sân: "Cười lên nào – à thôi, đánh đi." · Cứu Phong / đồng đội: "Nhắm mắt lại!" · Bị gục: "Máy ảnh… đừng vỡ…" · Hạ tay chân có tên: "Tấm này đặt tên "Gục"."

**Quan hệ.** Phong – dần thân, nhiều cảnh nhất cùng Long · Vy – đi chung xe, thân như chị em · Long – ảnh của Mai dẫn Long tới (4.4)

**Mạch riêng.** Người ngoài cuộc thành người kể lại chuyến đi. Ảnh "Tám bánh xe và một đám ngố" là mắt xích đưa Long tới. Cảnh cuối chỉnh máy hẹn giờ, chạy vào đứng cạnh Phong.  
Cảnh riêng: Đêm đồi chè: đứa bạn năm nhất, xin đi cùng · Đường 3: vì sao thích chụp ảnh · Đủ ảnh một vùng: cảnh thêm

### A Páo "Sơn Dương"

**16 tuổi · Bản Mây · nhập đoàn: Chặng 2 (3.5)**  
Cháu Bà Mế, nhỏ tuổi nhất đoàn. Leo trèo như sơn dương. Dẫn đường núi.

**Ngoại hình.** Nhỏ, nhanh nhẹn. Tóc ngắn. Áo chàm thêu viền đỏ, quần chàm, giày vải. Túi thổ cẩm Bà Mế dệt, khăn đỏ quấn cổ.  
Khung: cao ×0.88, ngang ×0.85 · tóc ngắn · áo ao · phụ kiện: khăn quàng, túi · đồ nhận diện: thắt lưng vải (Đỏ Bá Vương), ba lô / gùi (Nâu da)  
Bảng màu: Da Da bánh mật · Tóc Đen · Áo Chàm · Quần Chàm · Giày Xám đậm · khăn quàng Đỏ Bá Vương · túi Cam đỏ

**Tính cách.** Hồn nhiên, tò mò, hăng hái. Gọi ai cũng "anh/chị". Ước mơ duy nhất: được thấy biển.

**Cách nói.** Xưng hô: em – anh/chị. Câu ngắn, hào hứng, lơ lớ giọng bản.  
Câu cửa miệng: "Em chưa thấy biển bao giờ." · "…To thế này à." · "Lối này nhanh hơn!"

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 120 · Lực 10 · Tốc 13 · Lì 8 | Leo lên chỗ cao, nhảy xuống đè địch. | Song Phi Dốc – hai người bật nhảy đá từ trên cao. | Tìm chỗ cao gần nhất (thùng, bậc, mái), nhảy xuống nhóm địch. | Lối tắt núi; xe số cũ. |

**Thoại trong trận.** Ra sân: "Em nhảy trước nhé!" · Cứu Phong / đồng đội: "Anh ơi trên này!" · Bị gục: "Dốc trơn quá…" · Hạ tay chân có tên: "Như đuổi dê!"

**Quan hệ.** Bà Mế – bà · Đại – học bơi · Hải – dạy A Páo chèo thúng

**Mạch riêng.** Thấy biển lần đầu (4.1) – một trong những khoảnh khắc lắng nhất game. Cuối game về bản, dẫn khách lên đèo.  
Cảnh riêng: Đường 3: tưởng tượng biển · Đêm bãi biển: ngủ ngoài cát, không chịu vào lều

### Vy "Gió"

**17 tuổi · Phố (THPT Hắc Long) · nhập đoàn: Chặng 2 (3.3)**  
Trùm lớp 10C cũ ở THPT Hắc Long (Bá Vương), né đòn giỏi nhất trường, từng thua Phong. Vừa hết lớp 11, đi mùa hè xanh với Đoàn trường, dạy chữ trẻ bản. Chạy nhanh nhất đoàn.

**Ngoại hình.** Mảnh, chân dài. Tóc búi cao. Áo xanh mùa hè xanh, quần thể thao, giày chạy đỏ. Băng trán xanh.  
Khung: cao ×0.97, ngang ×0.82 · tóc búi · áo tee · phụ kiện: băng trán · đồ nhận diện: ba lô / gùi (Hồng), xắn ống quần  
Bảng màu: Da Da sáng · Tóc Đen · Áo Xanh lá · Quần Than · Giày Cam đỏ · băng trán Xanh lá

**Tính cách.** Năng động, thẳng tính, thích lo cho người khác. Không chịu ngồi yên. Hay hỏi chuyện tương lai.

**Cách nói.** Xưng hô: tớ – cậu. Nói nhanh như chạy, giọng cô giáo khi ra lệnh.  
Câu cửa miệng: "Đi với các ông cho vui." · "Tớ chạy đi gọi!" · "Cậu định học ngành gì?"

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 110 · Lực 8 · Tốc 15 · Lì 7 | Chạy kéo đồng đội bị gục và dân ra khỏi trận. | Gió Lốc – cả đoàn tăng tốc 8 giây. | Chạy vòng ngoài, ưu tiên cứu người gục / dân kẹt. | Xe đạp điện chở Mai; chạy bộ đi gọi giúp khi hết xăng. |

**Thoại trong trận.** Ra sân: "Ai gục thì gọi tớ!" · Cứu Phong / đồng đội: "Tớ kéo cậu ra!" · Bị gục: "Chân… chuột rút…" · Hạ tay chân có tên: "Nhanh hơn gió!"

**Quan hệ.** Phong – đàn anh cùng trường, từng thua Phong; hỏi chuyện ngành học vì năm sau đến lượt mình thi · Mai – chị em chung xe · Trang – hai "lớp trưởng" cãi nhau ở phố

**Mạch riêng.** Người tình nguyện dọn đường cho người khác. Cuối game quay lại bản dạy tiếp lớp chữ.  
Cảnh riêng: Đường 3: hỏi Phong học ngành gì · Đường 3: chạy đi gọi giúp khi hết xăng

### Long "Hắc Long"

**19 tuổi · Phố · nhập đoàn: Chặng 3 (4.4)**  
Trùm trường cũ THPT Hắc Long, bị Phong hạ ở sân thượng. Con trai Chủ tịch Tập đoàn V, bỏ nhà đi ba tháng.

**Ngoại hình.** Cao nhất đoàn trẻ, kiểu công tử nổi loạn. Tóc undercut: hai bên và gáy cạo sát, phần trên dài vuốt ngược, trán lộ. Sơ mi đỏ rượu bỏ ngoài quần, áo khoác da đen vắt một bên vai. Quần âu đen, giày da đen. Dây chuyền, nhẫn, đồng hồ bạc. Sẹo mờ trên lông mày. Mũ bảo hiểm fullface móc ở mô tô đen.  
Khung: cao ×1.12, ngang ×1.02 · tóc undefined · áo shirt · phụ kiện: sẹo, dây chuyền, , đồng hồ · đồ nhận diện: undefined, undefined (Đen)  
Bảng màu: Da Da hồng · Tóc Đen · Áo Đỏ sẫm · Quần Đen · Giày Đen · dây chuyền Tóc bạc · undefined Tóc bạc · đồng hồ Tóc bạc

**Tính cách.** Lạnh, kiêu, ít nói, nhưng trọng nghĩa. Ngại thừa nhận mình quan tâm ("Ngại ra mặt"). Mâu thuẫn với bố.

**Cách nói.** Xưng hô: tao – mày với Phong (đàn anh); "bố" với bố, "ông già tao" khi kể. Trầm, ngắn, mỉa nhẹ; cười nửa miệng.  
Câu cửa miệng: "Đánh nhau xa nhà mà không rủ đàn anh à?" · "Tránh ra." · "Lần này đánh đúng người."

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 200 · Lực 14 · Tốc 10 · Lì 13 | Long Trảo: túm quật cả hàng. | Song Long – hai cú đấm đôi phá giáp trùm. | Tự tìm địch mạnh nhất (tay chân có tên / trùm). | Mô tô (+4 ô túi), đi đầu đoàn; hay chạy quá rồi lạc (Đường 4). |

**Thoại trong trận.** Ra sân: "Tránh ra." · Cứu Phong / đồng đội: "Đứng sau tao." · Bị gục: "…Lâu rồi mới ngã." · Hạ tay chân có tên: "Hắc Long vẫn là Hắc Long."

**Quan hệ.** Phong – từng thua, nay đứng ngang · Bố Long – ba tháng không nói chuyện, gọi lại ở Đường 4 · Mai – theo ảnh của Mai tìm tới

**Mạch riêng.** Đứa con phá phách → nhờ bố "một việc tử tế" → bố nhận sai, Long tự lập quỹ cho bốn vùng. Đoạn kết đứng ngoài khung ảnh, tựa mô tô cười.  
Cảnh riêng: Đêm bãi biển: "đối tác" của Tập đoàn V · Đường 4: gọi điện cho bố

### Hải "Cá Đuối"

**17 tuổi · Bãi Gió · nhập đoàn: Chặng 3 (4.3)**  
Cháu ông Năm Lưới, lớn lên trên thuyền. Bơi lặn giỏi nhất vùng.

**Ngoại hình.** Dáng thể thao, da đen cháy nắng biển, tóc ngắn bạc nắng ở ngọn. Áo ba lỗ cam đỏ (dễ thấy giữa biển), quần đùi, dép tông. Vòng tay dây thừng vàng.  
Khung: cao ×1, ngang ×1 · tóc ngắn · áo tank · quần đùi · phụ kiện: khăn vắt vai, băng cổ tay · đồ nhận diện: dép tông  
Bảng màu: Da Da rám · Tóc Nâu đen · Áo Cam đỏ · Quần Navy · Giày Xám đậm · khăn vắt vai Tóc bạc · băng cổ tay Vàng đồng

**Tính cách.** Ít nói, trầm, thương ông. Sợ phố đông. Giận thì im, rồi đánh.

**Cách nói.** Xưng hô: tôi – anh (lịch sự, giọng biển). Giọng miền biển, câu cụt.  
Câu cửa miệng: "Tôi đi với các anh tới tận ông trùm." · "Gió đổi rồi."

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 150 · Lực 11 · Tốc 10 · Lì 10 | Mạnh gấp rưỡi trên sàn ướt / nước nông. | Đuôi Cá Đuối – quét chân vòng tròn rộng. | Ưu tiên kéo địch về chỗ ướt; giữ mép nước / cầu cảng. | Đường biển; ngồi sau xe Minh. |

**Thoại trong trận.** Ra sân: "Sóng lên rồi." · Cứu Phong / đồng đội: "Anh lùi lại, để tôi." · Bị gục: "Không phải nước… khó đứng…" · Hạ tay chân có tên: "Xuống biển mà tỉnh."

**Quan hệ.** Ông Năm – ông nội · Na – bạn cùng bến, hay cãi · A Páo – dạy chèo thúng

**Mạch riêng.** Rời biển lần đầu, sợ phố. Ở đại chiến khu trọ đứng giữ cổng sau – trận trên cạn đầu tiên. Về bến làm thuyền mới với ông.  
Cảnh riêng: Đường 4: sợ lên phố · Ra khơi với ông Năm

### Minh "Máy Tính"

**17 tuổi · Phố (làm thêm ở Bãi Gió) · nhập đoàn: Chặng 3 (4.2)**  
Đàn em THPT Hắc Long – trùm lớp 10A chuyên Toán năm xưa (mê máy tính hơn mê toán), từng bị Phong hạ cả lớp. Hè này lên lớp 12, làm thêm lễ tân resort Đất Vàng.

**Ngoại hình.** Gầy, hơi gù vì ngồi máy. Tóc rẽ ngôi gọn. Kính gọng mảnh. Sơ mi trắng + ghi lê xanh đồng phục resort (bỏ thẻ nhân viên ở 4.2), quần âu, giày da. Ba lô laptop.  
Khung: cao ×0.98, ngang ×0.92 · tóc rẽ ngôi · áo vest · phụ kiện: kính, thẻ / phù hiệu, túi · đồ nhận diện: ba lô / gùi (Navy)  
Bảng màu: Da Da sáng · Tóc Đen · Áo Kem · Khoác Navy · Quần Than · Giày Đen · túi Than

**Tính cách.** Nhanh trí, nói nhanh, khoái thể hiện. Nhát đánh nhau nhưng liều khi cần. Bỏ việc ngay khi biết sự thật.

**Cách nói.** Xưng hô: em – anh/chị với cả đoàn; tớ – cậu với Vy (cùng khoá). Nói như đọc dữ liệu, chêm từ máy tính.  
Câu cửa miệng: "Ảnh mờ à? Đưa đây." · "Em nghỉ việc. Từ bây giờ." · "Ba giây nữa camera tắt."

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 100 · Lực 7 · Tốc 9 · Lì 7 | Đột nhập: tắt camera, mở cửa; trong trận đánh dấu trùm trên bản đồ. | Mất Điện – tắt đèn khu vực, địch đánh nhầm nhau. | Đứng xa, né, chỉ đánh địch đang ngã. | Xe ga chở Hải; mở khoá / tắt camera ở cảnh đột nhập. |

**Thoại trong trận.** Ra sân: "Ba giây nữa camera tắt." · Cứu Phong / đồng đội: "Trùm ở hướng ba giờ!" · Bị gục: "Lỗi hệ thống…" · Hạ tay chân có tên: "Xoá khỏi bộ nhớ."

**Quan hệ.** Phong – đàn anh từng hạ cả lớp 10A · Vy – cùng khoá (10C cũ) · Khoa – cãi nhau sách vs máy · Hải – chở Hải · Long – sợ Long từ thời đi học

**Mạch riêng.** Lấy được ảnh gốc (4.6) – mảnh bằng chứng quyết định. Đột nhập văn phòng Khang (5.4).  
Cảnh riêng: Đường 4: kể kế hoạch lập trình app cho chợ đêm

### Trang "Lớp Trưởng"

**21 tuổi · Phố (khu trọ cô Hạnh) · nhập đoàn: Chặng 4 (5.1)**  
Sinh viên năm ba ở khu trọ cô Hạnh, người gom sinh viên giữ khu trọ.

**Ngoại hình.** Tóc dài thẳng, kính gọng tròn. Sơ mi tím nhạt sơ vin, quần âu xanh than, giày búp bê. Đồng hồ đeo tay. Cầm sổ danh sách.  
Khung: cao ×0.96, ngang ×0.92 · tóc dài · áo shirt · phụ kiện: kính, đồng hồ · đồ nhận diện: túi tote (Nâu da)  
Bảng màu: Da Da sáng · Tóc Đen · Áo Tím nhạt · Quần Chàm · Giày Than

**Tính cách.** Nghiêm, có tổ chức, quen ra lệnh. Lúc đầu sợ (không ai dám đứng ra), sau thành chỉ huy hậu phương.

**Cách nói.** Xưng hô: chị – các em. Rõ ràng, liệt kê, ra lệnh.  
Câu cửa miệng: "Còn bọn em. Nhưng không ai dám đứng ra." · "Điểm danh!" · "Từng ấy người đi xa thế… vì một khu trọ không phải của họ?"

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 110 · Lực 7 · Tốc 10 · Lì 8 | Gom sinh viên khu trọ thành tuyến giữ. | Điểm Danh – hồi máu đồng đội quanh Phong. | Đứng sau tuyến lính phụ, chỉ giữ điểm. | Ngồi sau xe Quân. |

**Thoại trong trận.** Ra sân: "Điểm danh! Không ai được vắng." · Cứu Phong / đồng đội: "Lùi về tuyến, chị lo!" · Bị gục: "Chị… vẫn đứng được…" · Hạ tay chân có tên: "Ghi tên vào sổ."

**Quan hệ.** Cô Hạnh – chủ trọ, như mẹ · Vy – cãi chuyện ai là lớp trưởng · Phong – ngồi bậc thềm gọi viện binh

**Mạch riêng.** Không dám đứng ra → đứng giữa sân khu trọ. Đoạn kết treo bảng "Trọ Bá Vương" cùng cô Hạnh.  
Cảnh riêng: Gọi viện binh (bậc thềm khu trọ)

### Quân "Shipper"

**19 tuổi · Phố · nhập đoàn: Chặng 4 (5.2)**  
Shipper giao hàng, được Phong cứu ở hẻm lúc mở đầu. Thuộc mọi hẻm phố.

**Ngoại hình.** Dáng gọn. Áo khoác giao hàng cam, mũ lưỡi trai cùng màu, quần bò đen, thùng hàng sau lưng (khi xuống xe đeo túi).  
Khung: cao ×0.98, ngang ×0.95 · tóc ngắn · áo jacket · phụ kiện: mũ lưỡi trai, túi · đồ nhận diện: găng tay (Than)  
Bảng màu: Da Da vừa · Tóc Đen · Áo Cam · Khoác Cam · Quần Than · Giày Xám đậm · mũ lưỡi trai Cam · túi Cam

**Tính cách.** Nhanh nhảu, biết ơn, lắm chuyện đường phố. Đi đâu cũng tính đường tắt.

**Cách nói.** Xưng hô: em – anh. Nói nhanh, chêm địa chỉ, giọng phố.  
Câu cửa miệng: "Anh cứu em bữa đó." · "Hẻm nào ở phố này em cũng thuộc." · "Giao hàng nhanh!"

**Chiến đấu.**

| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |
|---|---|---|---|---|
| Máu 120 · Lực 9 · Tốc 14 · Lì 8 | Dẫn viện binh vào sau lưng địch. | Giao Hàng Nhanh – đưa Phong lướt ra sau lưng trùm. | Lách sau lưng địch, đánh tên đang đánh đồng đội. | Xe giao hàng chở Trang; mở đường vòng trên bản đồ phố. |

**Thoại trong trận.** Ra sân: "Giao hàng tận nơi!" · Cứu Phong / đồng đội: "Em ra sau lưng nó!" · Bị gục: "Hỏng xe rồi…" · Hạ tay chân có tên: "Đơn này xong."

**Quan hệ.** Phong – mang ơn · Tuấn – quen từ chợ đêm · Trang – chở Trang

**Mạch riêng.** Từ người được cứu ở mở đầu thành người dẫn đường ở chặng cuối – món nợ được trả.  
Cảnh riêng: —

## 5. Trùm trẻ ở lại

### Tèo "Đò Ngang"

**19 tuổi · Làng bên Bến Đò · Ở lại (viện binh đợt 1)** — Cầm đầu trai làng bên, bị Đất Vàng thuê dọa dân rồi quỵt lương.

- **Ngoại hình:** Chắc người, tóc dựng, băng trán nâu đỏ, áo ba lỗ đỏ gạch, quần đùi, dép. (Khung: cao ×1.03, ngang ×1.05 · tóc dựng · áo tank · quần đùi · phụ kiện: băng trán · đồ nhận diện: undefined (Nâu da), áo buộc hông (Xanh xám), dép tông)
- **Bảng màu:** Da Da bánh mật · Tóc Đen · Áo Đỏ sẫm · Quần Than · Giày Xám nâu · băng trán Đỏ sẫm
- **Tính cách / cách nói:** Nóng, sĩ, nhưng biết nhận sai. Giữ lời. Xưng tao – mày. Cộc, hét. — "Xuống bãi bồi!" · "Bãi bồi để bọn tao lo."
- **Chiến đấu:** Máu 170 · Lực 12 · Tốc 10 · Lì 10. Trận 2.4: tay đôi giữa trận lớn, chiêu Đò Ngang (quét 180°). Dạy Phong chiêu Đò Ngang. AI: Viện binh: dẫn trai làng giữ cánh trái.
- **Mạch:** Đối thủ → người giữ làng → viện binh đợt 1.

### Sấm "Đèo"

**19 tuổi · Bản Mây · Ở lại (viện binh đợt 2, nếu thắng)** — Thủ lĩnh đám xe độ trên đèo. Ghét bị người lớn sai bảo.

- **Ngoại hình:** Tóc nhuộm cam dựng, kính bảo hộ trên trán, áo khoác đỏ đen kiểu đua xe. (Khung: cao ×1, ngang ×0.95 · tóc dựng · áo jacket · phụ kiện: kính bảo hộ · đồ nhận diện: găng tay (Đen), băng gối (Đen))
- **Bảng màu:** Da Da bánh mật · Tóc Cam đỏ · Áo Đen · Khoác Đỏ Bá Vương · Quần Đen · Giày Đen
- **Tính cách / cách nói:** Ngông, mê tốc độ, sòng phẳng. Xưng tao – mày. Rú ga trước khi nói. — "Đèo này của bọn tao." · "Lần sau lên, đua lại!"
- **Chiến đấu:** Máu 160 · Lực 11 · Tốc 13 · Lì 9. Đua đèo (lái xe) rồi tay đôi; đòn nhanh, đá xoay. AI: Viện binh: đoàn đua chạy vòng sau lưng địch.
- **Mạch:** Thua đua + tay đôi → giúp giữ cầu treo → viện binh. Không thắng thì không xuất hiện.

### Bảo "Võ Đường"

**18 tuổi · Phố (THPT Hắc Long) · hè lên Bản Mây · Ở lại (học trò lên viện binh)** — Trùm lớp 11B cũ ở THPT Hắc Long (Bá Vương), thế thủ bất bại cho tới khi thua Phong. Cùng khoá Phong. Hè lên Bản Mây luyện võ với sư phụ ở thác. Dạy cả đoàn chiêu Thác Đổ.

- **Ngoại hình:** Tóc búi tó, áo võ trắng, quần đen, đai đen quấn trán. (Khung: cao ×1.02, ngang ×1 · tóc búi · áo ao · phụ kiện: băng trán · đồ nhận diện: thắt lưng vải (Đỏ Bá Vương))
- **Bảng màu:** Da Da bánh mật · Tóc Đen · Áo Kem · Quần Đen · Giày Đen · băng trán Đen
- **Tính cách / cách nói:** Điềm tĩnh, ít lời, trọng thầy. Vẫn nhớ trận thua Phong như một bài học. Xưng tao – mày. Chậm, như dạy. — "Học trò tao sẽ có mặt khi mày cần." · "Thế thủ của tao thủng một lần rồi."
- **Chiến đấu:** Không vào trận. Không đánh với Phong; dạy Thác Đổ (đòn nặng từ trên xuống). AI: Học trò Bảo: lính phụ giữ tuyến ở đợt 2.
- **Mạch:** Người thầy ở lại. Đoạn kết khai lớp võ.

### Na "Sóng Dữ"

**18 tuổi · Bãi Gió · Ở lại (viện binh đợt 3)** — Đầu nhóm thanh niên bến cá. Bị ngư dân nghi bán bến (thủ phạm thật là Sáu Lò).

- **Ngoại hình:** Da nắng, tóc đuôi ngựa buộc cao, áo ba lỗ đỏ, quần lửng, khăn xanh quấn cổ tay và cổ. (Khung: cao ×0.98, ngang ×0.95 · tóc đuôi ngựa · áo tank · phụ kiện: khăn quàng, băng cổ tay · đồ nhận diện: xắn ống quần, dép tông)
- **Bảng màu:** Da Da rám · Tóc Đen · Áo Cam đỏ · Quần Navy · Giày Xám đậm · khăn quàng Xanh biển · băng cổ tay Xanh biển
- **Tính cách / cách nói:** Dữ, nghi người lạ, nhận lỗi dứt khoát. Xưng tao – mày. Giọng biển, dằn. — "Muốn tao nói thì thắng tao một trận trên bãi cát đã." · "Bọn tao đi xe khách 8 tiếng. Đánh xong thì bao ăn đấy nhé."
- **Chiến đấu:** Máu 150 · Lực 11 · Tốc 13 · Lì 9. Tay đôi trên cát (cát lún chậm Phong, Na không bị). AI: Viện binh: giữ chỗ ướt cùng Hải.
- **Mạch:** Thách đấu → xin lỗi → giữ bến → viện binh. Đoạn kết dạy trẻ bến học bơi.

### Tuấn "Chợ Đêm"

**22 tuổi · Phố · Ở lại (viện binh đợt 4, tuỳ chọn)** — Trùm hẻm chợ đêm, được Đất Vàng hứa làm "quản lý chợ mới".

- **Ngoại hình:** Sơ mi tím hoa văn mở hai cúc, dây chuyền vàng, đồng hồ to, tóc vuốt ngược. (Khung: cao ×1.04, ngang ×1.1 · tóc rẽ ngôi · áo shirt · phụ kiện: dây chuyền, đồng hồ · đồ nhận diện: túi đeo hông (Đen))
- **Bảng màu:** Da Da vừa · Tóc Đen · Áo Tím sẫm · Quần Đen · Giày Nâu da
- **Tính cách / cách nói:** Khôn, thực dụng, giữ chợ như giữ nhà. Xưng anh – chú em. Mặc cả, chậm rãi. — "Bọn nó định phá luôn chợ của tao?" · "Ok."
- **Chiến đấu:** Máu 170 · Lực 12 · Tốc 10 · Lì 11. Nếu không thuyết phục được: trận chợ đêm 12 vs 50 rồi tay đôi. AI: Viện binh: người chợ đêm chặn hẻm ngang.
- **Mạch:** Thuyết phục hoặc đánh → viện binh.

## 6. Phản diện

### Ông Cả Hổ

**55 tuổi · Phố · Trùm cuối (5.6)** — Chủ Công ty Đất Vàng. Đứng sau toàn bộ đường dây cưỡng ép đất bốn vùng.

- **Ngoại hình:** To béo, tóc hoa râm vuốt ngược, ria mép. Vest nâu đậm, cà vạt vàng, đồng hồ vàng. Pha 3 cởi áo vest, xắn tay áo sơ mi. (Khung: cao ×1.08, ngang ×1.25 · tóc rẽ ngôi · áo coat · phụ kiện: cà vạt, đồng hồ, bụng to, ria · đồ nhận diện: khăn cài túi ngực (Đỏ Bá Vương))
- **Bảng màu:** Da Da vừa · Tóc Xám bạc · Áo Kem · Khoác Nâu sẫm · Quần Nâu sẫm · Giày Đen · cà vạt Vàng đồng
- **Tính cách / cách nói:** Bình thản, khinh người, tin tiền và quan hệ mua được mọi thứ. Không bao giờ ra mặt cho tới trận cuối. Xưng tao – mày, gọi đoàn là "lũ trẻ ranh". Chậm, nhỏ giọng, không bao giờ quát (trừ pha 3). — "Mày biết tao quen ai không?" · "Đến biển thì cho chúng ướt."
- **Chiến đấu:** Trùm 800%. Pha 1 một mình, đánh nặng · Pha 2 gọi cận vệ, hồi giáp · Pha 3 mưa, sàn trơn, liều mạng (đòn lao + túm quật). AI: Pha 3 cố chạy tới thùng đốt két – phải chặn.
- **Mạch:** Chỉ xuất hiện qua 3 cắt cảnh phản diện, ra mặt ở sân thượng.

### Cai Lực

**40 tuổi · Làng Bến Đò · Trùm vùng 1 (2.6)** — Cai công trường của Đất Vàng ở làng. Đóng dấu giả – cảnh Tùng chụp được.

- **Ngoại hình:** Chắc nịch, đầu đinh, mũ bảo hộ vàng, sơ mi công trường ngả vàng, ria. (Khung: cao ×1.04, ngang ×1.2 · tóc cua · áo shirt · phụ kiện: mũ bảo hộ / bảo hiểm, ria · đồ nhận diện: áo phản quang (Cam))
- **Bảng màu:** Da Da bánh mật · Tóc Đen · Áo Vàng đồng · Quần Xanh lính · Giày Than · mũ bảo hộ / bảo hiểm Cam
- **Tính cách / cách nói:** Hách dịch, ăn nói chợ búa. Xưng tao – chúng mày. Quát. — "Bọn mày đuổi tới đâu, thằng nhóc kia bị chuyển đi tới đó."
- **Chiến đấu:** Trùm 500%. Pha 1 đánh nặng bằng tay · Pha 2 gọi thêm người, quăng bao xi măng (vật môi trường).
- **Mạch:** Bị Hùng ghì xuống đất, anh Lành đưa về xã.

### Ba Sẹo

**30 tuổi · Làng Bến Đò · Tay chân (2.2, 2.6)** — Tay chân của Cai Lực, đốt rơm dọa dân. Trốn thoát, gọi báo Cả Hổ.

- **Ngoại hình:** Gầy đét, ba vết sẹo trên má, áo đen. (Khung: cao ×1, ngang ×1 · tóc ngắn · áo tee · phụ kiện: sẹo · đồ nhận diện: mũ áo trùm (Than))
- **Bảng màu:** Da Da bánh mật · Tóc Đen · Áo Than · Quần Xám đậm · Giày Than
- **Tính cách / cách nói:** Lươn, hèn, chạy giỏi. Xưng tao – mày; "anh" với Cả Hổ. Thở dốc, lấm lét. — "Cai Lực bị bắt rồi anh ơi…"
- **Chiến đấu:** Tay chân 200%. Chiêu riêng: ném can dầu tạo vũng trơn. AI: Bỏ chạy khi còn 30% máu.
- **Mạch:** Gọi điện (CS phản diện 1), biến mất – tuỳ ý xuất hiện lại ở đại chiến.

### Hắc Sa

**35 tuổi · Bản Mây · Trùm vùng 2 (3.7)** — Trùm bảo kê đèo, canh kho chè giữ Tùng.

- **Ngoại hình:** Cao to, tóc dài buộc thấp, râu quai nón, áo khoác rằn ri. (Khung: cao ×1.1, ngang ×1.15 · tóc dài · áo jacket · phụ kiện: râu, khăn quàng · đồ nhận diện: găng tay (Xanh lính), túi đeo hông (Nâu sẫm))
- **Bảng màu:** Da Da rám · Tóc Đen · Áo Xám đậm · Khoác Xanh lính · Quần Than · Giày Đen · khăn quàng Xanh lính
- **Tính cách / cách nói:** Lạnh, tàn nhẫn. Xưng tao – mày. Ít lời. — "Trên núi này không ai đi đâu mà tao không biết."
- **Chiến đấu:** Trùm 600%. Pha 1 đánh trên sàn kho, đẩy bao chè · Pha 2 nhảy lên giá chè, đạp đổ giá.
- **Mạch:** Chị Ban đưa đi.

### Lý Bạ

Bản Mây — Cò đất mặc áo cán bộ mượn, lừa dân ký giấy ủy quyền.  
Ngoại hình: Áo cán bộ xanh lá sẫm rộng thùng thình, cặp da, thẻ đeo giả. · Bảng màu: Da Da bánh mật · Tóc Than · Áo Xanh lính · Quần Xám nâu · Giày Đen · túi Nâu sẫm  
Câu: "Ký giấy nhận hỗ trợ nào bà con!"

### Bà Tư Cảng

**50 tuổi · Bãi Gió · Trùm vùng 3 (4.6)** — Bà trùm bến cảng, ép ngư dân dời bến làm resort.

- **Ngoại hình:** Đậm người, tóc búi cao, áo lụa đỏ, quần đen, vòng vàng, kính râm. (Khung: cao ×0.98, ngang ×1.2 · tóc búi · áo ao · phụ kiện: dây chuyền, đồng hồ · đồ nhận diện: khăn vắt vai (Vàng đồng))
- **Bảng màu:** Da Da bánh mật · Tóc Đen · Áo Đỏ sẫm · Quần Đen · Giày Vàng đồng
- **Tính cách / cách nói:** Sắc sảo, đanh đá, coi tiền là luật. Xưng bà – chúng mày. Mỉa mai, cười khẩy. — "Còn bọn đi xe máy?"
- **Chiến đấu:** Trùm 650%. Pha 1 cận vệ kép đỡ đòn · Pha 2 tự đánh, quét chân · Pha 3 trên mép hồ bơi cạn, đẩy người xuống. AI: Đứng sau cận vệ, đổi vị trí khi bị áp sát.
- **Mạch:** Đức còng ở resort.

### Cường Mập

Bãi Gió — Dẫn đám "dọn bến" trên cầu cảng.  
Ngoại hình: Béo to, đầu cạo, ba lỗ đen, dây xích vàng. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo Than · Quần Navy · Giày Than  
Câu: "Dọn sạch cầu!"  
Trận: Tay chân 200%. Chiêu riêng: lao thân hất người xuống nước.

### Sáu Lò

Bãi Gió — Chủ vựa cá nhận tiền Đất Vàng, đổ tội cho Na.  
Ngoại hình: Hói, tạp dề cao su xanh, ủng. · Bảng màu: Da Da bánh mật · Tóc Xám nâu · Áo Tóc bạc · Quần Xám đậm · Giày Xanh lính · tạp dề Navy  
Câu: "Tôi có biết gì đâu."  
Trận: Tay chân 200%. Chiêu riêng: hắt nước đá, trơn sàn.

### Luật sư Khang

**42 tuổi · Phố · Tay chân (5.4, 5.6)** — Luật sư của Đất Vàng, làm giấy tờ giả, nghĩ ra trò đổ oan Tùng.

- **Ngoại hình:** Gầy, vest xám than, cà vạt đỏ, kính gọng kim loại, cặp da. (Khung: cao ×1, ngang ×0.9 · tóc rẽ ngôi · áo coat · phụ kiện: kính, cà vạt, túi · đồ nhận diện: bút cài túi)
- **Bảng màu:** Da Da sáng · Tóc Đen · Áo Kem · Khoác Than · Quần Than · Giày Đen · cà vạt Đỏ sẫm · túi Nâu sẫm
- **Tính cách / cách nói:** Lạnh, tính toán, hèn khi bị dồn. Xưng tôi – các cậu. Từ ngữ pháp lý, giọng đều. — "Thằng nhóc không chịu im thì cho nó thành kẻ trộm."
- **Chiến đấu:** Không đánh. Rượt đuổi: ôm két chạy qua hẻm (5.4) và giàn giáo (5.6). AI: Chạy, ném đồ cản đường.
- **Mạch:** Bị bắt cùng Cả Hổ.

### Bò Tót

**30 tuổi · Phố · Tay chân (5.4, 5.6)** — Đầu gấu số một của Cả Hổ, giữ tầng 3 toà nhà.

- **Ngoại hình:** Khổng lồ, đầu cua, râu, ba lỗ đỏ sẫm, băng tay đen. (Khung: cao ×1.15, ngang ×1.35 · tóc cua · áo tank · phụ kiện: râu, băng cổ tay · đồ nhận diện: găng tay (Đen))
- **Bảng màu:** Da Da bánh mật · Tóc Đen · Áo Đỏ sẫm · Quần Than · Giày Đen · băng cổ tay Đen
- **Tính cách / cách nói:** Hung hãn, ngu trung. Xưng tao – mày. Gầm. — "Qua được tao đã!"
- **Chiến đấu:** Tay chân 300% (mini-trùm). Húc lao thẳng (né sang bên để nó đâm vào cột).
- **Mạch:** Gục ở tầng 3.

## 7. Người ở lại & dân

### Bà Sáu

Làng Bến Đò — Bán nước chè đầu đình, biết hết chuyện làng. Nhân chứng vụ đốt rơm.  
Ngoại hình: Bà cụ tóc bạc búi, áo cánh tím than, nón lá. · Bảng màu: Da Da bánh mật · Tóc Tóc bạc · Áo Xám nâu · Quần Đen · Giày Xám nâu  
Câu: "Tìm được thằng bé thì dắt nó về đây ăn xôi."

### Ông Bảy

Làng Bến Đò — Thợ xe già, dạy sửa xe, gửi phụ tùng theo xe khách.  
Ngoại hình: Ông cụ tóc bạc ngắn, râu bạc, tạp dề dính dầu. · Bảng màu: Da Da bánh mật · Tóc Tóc bạc · Áo Xanh xám · Quần Xám đậm · Giày Xám đậm · tạp dề Xám đậm  
Câu: "Xe cũ như người già – chăm thì nó đi cả đời."

### Bà Mế

Bản Mây — Thợ dệt thổ cẩm, bà A Páo. Bị Lý Bạ lừa mất sổ đỏ.  
Ngoại hình: Váy chàm, khăn đội đầu thêu đỏ. · Bảng màu: Da Da bánh mật · Tóc Than · Áo Chàm · Quần Chàm · Giày Than · khăn quàng Đỏ Bá Vương  
Câu: (quàng dải thổ cẩm cho Phong, không nói)

### Sơn "Núi"

Phố (THPT Hắc Long) · hè bốc vác ở Bản Mây — Trùm lớp 12B cũ ở Bá Vương, từng quật ngã thầy thể dục, thua Phong rồi "làm khiên" cho Phong. Ra trường đi bốc vác thuê. Cameo ở chợ phiên (3.4): đứng về phe Phong, kể thấy Tùng trên xe tải.  
Ngoại hình: To như hộ pháp, đầu húi cua, áo ba lỗ nâu xám, khăn vắt vai cam, vai đeo đòn gánh trống. · Bảng màu: Da Da rám · Tóc Đen · Áo Xám nâu · Quần Xám đậm · Giày Than · khăn quàng Cam đỏ  
Câu: "Núi này… à, núi kia thì không đổ được. Tao thì đổ một lần rồi." · "Đại ca Phong!"

### Khánh "Lớp Trưởng"

Phố (THPT Hắc Long, cựu trùm 12A) — Lớp trưởng 12A ngày xưa ở Bá Vương – "một lời cả lớp nghe". Giờ học Luật năm hai. Viện binh đợt 5 ở đại chiến khu trọ (có cờ gap_son); đọc lệnh khám cùng chú Toàn ở 5.7. Trùng biệt danh với Trang – hai "lớp trưởng" chia nhau chỉ huy.  
Ngoại hình: Sơ mi trắng sơ vin, quần âu xanh than, kính gọng mảnh, cặp tài liệu kẹp nách, tóc rẽ ngôi. · Bảng màu: Da Da hồng · Tóc Đen · Áo Kem · Quần ? · Giày Nâu đen · kính Than · túi ?  
Câu: "Tao đi để đọc giấy. Chúng mày đi để đánh." · "Vào vòng sáng! Đứng thành hàng!" · "Đúng quy trình."

### Cường "Bầy Đàn"

Phố (THPT Hắc Long, cựu trùm 11C) — Thủ lĩnh 11C ngày xưa – bốn chục đứa sau lưng. Giờ mở quán trà sữa, đám cũ vẫn ngồi uống ở đó. Viện binh đợt 5 (có cờ gap_son): gọi thêm người giữa trận. Không phải Cường Mập ở Bãi Gió.  
Ngoại hình: Áo phông vàng ô liu, tạp dề tím quán trà sữa, mũ lưỡi trai ô liu, tóc dựng, dép lê. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo ? · Quần Than · Giày Kem · tạp dề ? · mũ lưỡi trai ?  
Câu: "Bầy Đàn ra đường!" · "Cường nào? Cường này không biết bơi nên không ra biển!"

### Già Lù

Bản Mây — Ông già gác cầu treo, gõ mõ tiễn khách.  
Ngoại hình: Ông già râu tóc bạc dài, áo chàm, gậy gỗ (không dùng đánh). · Bảng màu: Da Da rám · Tóc Tóc bạc · Áo Chàm · Quần Chàm · Giày Xám đậm  
Câu: "Cầu mất thì bản thành đảo."

### Sư phụ (thầy Bảo)

Bản Mây — Thầy võ già ở thác.  
Ngoại hình: Đầu hói, râu dài, áo võ. · Bảng màu: Da Da bánh mật · Tóc Kem · Áo Kem · Quần Đen · Giày Đen  
Câu: (cười, chỉ tay về thác)

### Ông Năm Lưới

Bãi Gió — Ngư dân già, ông nội Hải. Gửi gạo, cá khô cho trận cuối.  
Ngoại hình: Da đen bóng, râu bạc, áo bà ba bạc màu, quần lửng, nón lá. · Bảng màu: Da Da rám · Tóc Tóc bạc · Áo Tóc bạc · Quần Navy · Giày Xám đậm  
Câu: "Bến này ông đánh cá từ hồi tụi bây chưa đẻ."

### Cô Út

Bãi Gió — Bán bánh căn, nhân chứng thấy Tùng bị đưa lên đồn.  
Ngoại hình: Áo bà ba hồng, tạp dề trắng. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo Hồng · Quần Đen · Giày Tóc bạc · tạp dề Kem  
Câu: "Ăn đi rồi đánh, đói thì thua."

### Cô Hạnh

Phố — Chủ khu trọ và quán trà đá. Nhà sắp bị giải toả.  
Ngoại hình: Áo hoa xanh, tạp dề, búi tóc kẹp càng cua. · Bảng màu: Da Da hồng · Tóc Nâu đen · Áo Xanh rêu · Quần Than · Giày Xám nâu · tạp dề Vàng đồng  
Câu: "Thế đợi họ phá xong mới chứng minh à chú?"

### Mẹ Phong

Phố — Chỉ xuất hiện ở mở đầu và gọi điện vài lần.  
Ngoại hình: Áo sơ mi tím nhạt, tạp dề bếp. · Bảng màu: Da Da hồng · Tóc Đen · Áo Tím hồng · Quần Than · Giày Xám đậm · tạp dề Tóc bạc  
Câu: "Đỗ rồi thì hè này nghỉ cho đàng hoàng, đừng có đánh nhau nữa đấy!"

### Bố Long

Phố — Chủ tịch Tập đoàn V. Sau cuộc gọi của Long (Đường 4) cử đội bảo vệ của đội trưởng Thạch ra Bãi Gió canh Tùng. Xử lý pháp lý ở 5.7, cho đội Thạch đón Tùng về phố, mở rộng Quỹ học bổng V.  
Ngoại hình: Tóc hoa râm, vest xanh đen, cà vạt xanh, dáng thẳng như Long. · Bảng màu: Da Da hồng · Tóc Xám bạc · Áo Kem · Khoác Đen · Quần Đen · Giày Đen · cà vạt Navy  
Câu: "Bố sai khi chỉ nhìn con là đứa phá phách."

### Đội trưởng Thạch

Phố (Tập đoàn V) — Đội trưởng bảo vệ Tập đoàn V. Bố Long cử ra Bãi Gió canh Tùng từ hôm Long gọi điện (Đường 4). Màn chơi ngắn 5.5b: người chơi điều khiển Thạch giữ cửa phòng tạm giữ cùng Đức. 5.7b đưa Tùng và Đức về phố.  
Ngoại hình: Đồng phục xanh lam đậm, ngực thêu chữ V trắng nhỏ, đầu đinh, tai đeo bộ đàm, găng tay đen. Đánh tay không: khoá tay, quật ngã. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo ? · Quần ? · Giày Đen  
Câu: "Tập đoàn V. Ở đây có người chủ tịch dặn đưa về nguyên vẹn." · "Đêm nay xong thật. Không phải cho các anh." · "Việc của đội."

### Chị Nga

Phố — Y sĩ trạm y tế phường, trực một mình. Nhờ đoàn mang thuốc cho bà Chín ("Thuốc cho bà Chín"), mở Trạm y tế phường – hồi máu cả đoàn mỗi ngày một lần.  
Ngoại hình: Trẻ, tóc buộc đuôi ngựa, blouse trắng, ống nghe quàng cổ, khẩu trang kéo xuống cằm, giày trắng. · Bảng màu: Da Da sáng · Tóc Đen · Áo Kem · Khoác Kem · Quần Xanh xám · Giày Kem  
Câu: "Đánh nhau thì đừng, nhưng chị biết là kiểu gì các em cũng đánh."

### Cô Mận

Làng Bến Đò — Y sĩ trạm y tế xã, cả xã có mỗi cô với cái tủ thuốc. Mở Trạm y tế xã sau "Cụ Đồ say nắng"; từng gặp Tùng vào xin thuốc đau đầu.  
Ngoại hình: Trung niên, người tròn, búi tóc, blouse trắng khoác ngoài áo cánh hoa, dép, túi thuốc đỏ bên hông. · Bảng màu: Da Da vừa · Tóc Nâu đen · Áo Kem · Khoác Kem · Quần Xám đậm · Giày Xám nâu  
Câu: "Cô không hỏi, cô băng."

### Bà Chín

Phố — Bà cụ ở tầng 4 dãy trọ cũ ba mươi năm, huyết áp cao, không xuống được thang bộ. Tầng dưới đã bị dán giấy giải toả.  
Ngoại hình: Bà cụ nhỏ người, tóc bạc búi, áo cánh tím hoa nhỏ. · Bảng màu: Da Da hồng · Tóc Tóc bạc · Áo Tím nhạt · Quần Đen · Giày Xám nâu  
Câu: "Bà ở đây ba mươi năm rồi. Giờ chúng nó bảo đi, bà biết đi đâu?"

### Cụ Đồ

Làng Bến Đò — Cụ già làng, nhà bị đốt rơm. Say nắng ngoài đồng, được Phong cõng về trạm. Nhân chứng thấy can dầu xanh.  
Ngoại hình: Ông cụ gầy, đầu hói, râu bạc dài, kính lão, áo cánh trắng, quần nâu, nón lá. · Bảng màu: Da Da bánh mật · Tóc Kem · Áo Kem · Quần Nâu da · Giày Xám nâu  
Câu: "Mắt cụ kém chứ chưa mù."

### Bà cụ đầu cầu

Đường 1 (cầu Bãi Sậy) — Bán nước vối, ngô luộc ở quán đầu cầu. Nấu nước cho thợ V làm cầu nửa năm; không bán vườn cho Đất Vàng. Kể thấy xe tải vàng chở thanh niên đi Bến Đò.  
Ngoại hình: Bà cụ áo nâu, nón lá, khăn vắt vai, ngồi cạnh nồi ngô. · Bảng màu: Da Da bánh mật · Tóc Tóc bạc · Áo Nâu da · Quần Đen · Giày Xám nâu  
Câu: "Từ ngày có cầu bà mới mở được quán đấy."

### Chú Bình

Phố (hàng xóm nhà Phong) — Hàng xóm, khuân xi măng ở cảnh 1.1 (hướng dẫn), cho Phong can xăng thừa.  
Ngoại hình: Trung niên bụng phệ, áo ba lỗ trắng dính bụi xi măng, khăn mặt vắt cổ, quần lính. · Bảng màu: Da Da vừa · Tóc Xám đậm · Áo Kem · Quần Xanh lính · Giày Xám nâu · khăn vắt vai Xanh xám  
Câu: "Chú không lấy tiền đâu, lấy tiền thì chú thành người xấu à."

### Anh Seo

Bản Mây — Y sĩ trạm y tế Bản Mây, người bản, học y dưới xuôi ba năm rồi về. Đi xe máy khám tận nhà. Nhờ đoàn mang vắc-xin lên Bản Cao ("Hộp vắc-xin lên Bản Cao"), mở trạm – hồi máu cả đoàn mỗi ngày một lần.  
Ngoại hình: Thanh niên người bản, da nắng, tóc ngắn, blouse trắng khoác ngoài áo chàm viền thổ cẩm, ống nghe, ủng cao su, túi cứu thương đỏ. · Bảng màu: Da Da rám · Tóc Đen · Áo Chàm · Khoác Kem · Quần Chàm · Giày Xám đậm  
Câu: "Ở lại thì ai khám cho mế?" · "Cái này không có xếp hàng đâu."

### Chị Thơm

Bãi Gió — Y sĩ trạm y tế xã Bãi Gió. Sơ cứu thằng Bin bị dòng rút cuốn trước resort ("Dòng rút trước resort"), mở trạm – hồi máu cả đoàn mỗi ngày một lần. Viết đơn ba lần về chỗ resort đào cát, không ai đọc.  
Ngoại hình: Da nắng, tóc búi, blouse trắng, quần xắn tới gối, dép tông, nón lá, ống nghe, túi cứu thương đỏ. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo Kem · Khoác Kem · Quần Navy · Giày Xám nâu  
Câu: "Chị hông hỏi đánh ai. Chị chỉ hỏi chỗ nào đau." · "Khóc được là sống rồi."

## 8. Công an

### Chú Toàn

Phố — Công an khu vực phường. Uống trà đá mỗi sáng. Dẫn người giữ khu trọ cuối đại chiến.  
Ngoại hình: Bụng hơi phệ, quân phục vàng nhạt, mũ kê-pi xanh. · Bảng màu: Da Da vừa · Tóc Xám đậm · Áo Kaki · Quần Xanh lính · Giày Đen · mũ lưỡi trai Xanh lính  
Câu: "Lúc chúng mày giữ được tới lúc chú đến."

### Anh Lành

Làng Bến Đò — Công an xã, người làng, một mình quản cả xã.  
Ngoại hình: Quân phục, dép tổ ong (chạy ruộng), nụ cười hiền. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo Kaki · Quần Xanh lính · Giày Đen · mũ lưỡi trai Xanh lính  
Câu: "Có người dám nói thì anh làm được."

### Chị Ban

Bản Mây — Công an xã người bản, chạy xe máy khắp các bản. Lật mặt Lý Bạ.  
Ngoại hình: Quân phục, tóc buộc gọn, da nắng, ủng cao su. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo Kaki · Quần Xanh lính · Giày Đen · mũ lưỡi trai Xanh lính  
Câu: "Thằng cò đất mặc áo mượn."

### Trung uý Đức "Lửa"

Bãi Gió — ~27 tuổi, nóng tính, hồi cấp 3 là dân đánh nhau. Giữ Tùng, cho đoàn 3 ngày.  
Ngoại hình: Quân phục xắn tay, đầu cua, sẹo cằm, khoanh tay. · Bảng màu: Da Da bánh mật · Tóc Đen · Áo Kaki · Quần Xanh lính · Giày Đen · mũ lưỡi trai Xanh lính  
Câu: "Ba ngày." · "Đánh đúng người thì tao ghi là hỗ trợ bắt giữ."

## 9. Vai phụ không tên

Sinh từ `nhan-vat/extras-data.js`: mỗi **khuôn** giữ bộ đồ cố định để nhận ra phe / vùng, phần còn lại ngẫu nhiên theo hạt giống (dáng gầy / vừa / to, da, tóc, phụ kiện, đồ nhận diện). Màu chỉ lấy từ bảng 32 màu. Xem mẫu ở tab **Vai phụ** của trang hồ sơ.

### Lính Đất Vàng

Đồng phục vàng đất hoặc đen có in logo, quần than, giày đen. 3 dáng gầy / vừa / to. Đông nhất ở trận lớn; nhìn màu áo là biết phe.

| Khuôn | Áo | Quần | Tóc | Phụ kiện có thể có | Đồ nhận diện có thể có |
|---|---|---|---|---|---|
| Lính áo vàng | tee Vàng đồng · print | Than, Đen | cua, ngắn, dựng | mũ lưỡi trai 40%, dây chuyền 30%, băng cổ tay 30%, sẹo 15% | găng tay 35% |
| Lính áo đen | tee/tank Đen, Than · print | Than, Xám đậm | cua, ngắn, rẽ ngôi | dây chuyền 40%, mũ bảo hộ / bảo hiểm 25%, râu 20% | găng tay 40%, băng gối 20% |
| Đội trưởng | jacket Vàng đồng · khoác Đen | Đen | cua, rẽ ngôi | dây chuyền 100%, đồng hồ 70%, ria 40%, sẹo 30% | găng tay 50% |

### Đánh thuê theo vùng

Mỗi vùng một kiểu đồ để người chơi biết đang ở đâu: phố áo đen dây chuyền, làng áo ba lỗ dép tông, đèo áo khoác xe độ, bến cá ủng và khăn rằn.

| Khuôn | Áo | Quần | Tóc | Phụ kiện có thể có | Đồ nhận diện có thể có |
|---|---|---|---|---|---|
| Đầu gấu phố | tank/tee Đen, Đỏ sẫm, Than · print | Chàm, Than | dựng, rẽ ngôi | dây chuyền 60%, băng cổ tay 40%, sẹo 20% | túi đeo hông 30% |
| Trai làng bên | tank/ao Đỏ sẫm, Xanh xám, Xám nâu | Than, Xanh lính (có thể quần đùi) | dựng, ngắn, cua | băng trán 30%, khăn vắt vai 30% | dép tông 80%, áo buộc hông 20% |
| Xe độ trên đèo | jacket Đen, Than · khoác Đỏ Bá Vương, Đen, Navy | Đen | dựng, dài | kính bảo hộ 60% | găng tay 80%, băng gối 50% |
| Đám dọn bến | tank Navy, Xám đậm, Kem · stripe | Navy, Xám đậm | cua, ngắn | khăn quàng 50%, mũ lưỡi trai 30%, bụng to 30% | ủng 50%, xắn ống quần 50% |

### Dân 4 vùng

Dân không đánh, đứng xem, chạy tránh, cổ vũ. Đồ theo vùng: phố áo hoa / áo khoác xe ôm, làng nón lá áo nâu, núi áo chàm thổ cẩm, biển áo sọc quần đùi.

| Khuôn | Áo | Quần | Tóc | Phụ kiện có thể có | Đồ nhận diện có thể có |
|---|---|---|---|---|---|
| Phố – người bán hàng | ao Hồng, Tím nhạt, Xanh rêu · floral | Đen, Than | búi, đuôi ngựa | tạp dề 60%, mũ lưỡi trai 20% | dép tông 60% |
| Phố – xe ôm | jacket Kem · khoác Xanh lính, Navy | Xám đậm | ngắn, rẽ ngôi | mũ bảo hộ / bảo hiểm 70%, ria 30% | dép tông 50% |
| Làng – nông dân | ao Nâu da, Xanh xám, Kem | Xám đậm, Đen | ngắn, búi | nón lá 80%, khăn vắt vai 30% | xắn ống quần 70%, dép tông 80% |
| Núi – người bản | ao Chàm · brocade/brocade | Chàm (có thể váy) | búi, ngắn, dài | khăn quàng 40% | thắt lưng vải 60%, ba lô / gùi 40% |
| Biển – ngư dân | tank/ao Kem, Xanh biển · stripe | Navy (có thể quần đùi) | ngắn, cua | nón lá 50%, khăn vắt vai 30% | dép tông 80% |
| Biển – người bán cá | ao Hồng, Xanh biển, Tím hồng · floral | Đen | búi | tạp dề 80%, nón lá 50% | ủng 70% |

### Trẻ con và người già

Trẻ con thấp, đầu to hơn, chạy theo đoàn xem đánh; người già lưng hơi còng, tóc bạc, đi dép tông. Không ai trong nhóm này bị đánh.

| Khuôn | Áo | Quần | Tóc | Phụ kiện có thể có | Đồ nhận diện có thể có |
|---|---|---|---|---|---|
| Trẻ con (trẻ con) | tee Cam đỏ, Xanh lá, Xanh biển, Cam, Hồng · print/stripe | Navy, Xám đậm (có thể quần đùi) | ngắn, dựng, đuôi ngựa | mũ lưỡi trai 20% | dép tông 40%, ba lô / gùi 20% |
| Ông già (người già, lưng còng) | ao Kem, Xanh xám, Nâu da | Xám đậm, Đen | cua, hói, ngắn | râu 50%, ria 30%, nón lá 30%, kính 30% | dép tông 80% |
| Bà già (người già, lưng còng) | ao Tím hồng, Tím sẫm, Chàm · floral | Đen | búi | nón lá 30%, khăn quàng 30% | dép tông 80% |

## 10. Quý mến từng người trong đoàn

Mỗi người trong đoàn có độ thân riêng (khác Quý mến vùng ở GDD §6), tăng khi đánh cạnh nhau, ra chiêu đôi, chọn ngồi sau xe, nói chuyện đêm cắm trại.

| Mốc | Mở |
|---|---|
| 1 | Câu thoại trong trận riêng với Phong |
| 2 | Chiêu đôi nhanh đầy thanh Ăn ý hơn 15% |
| 3 | Cảnh riêng đêm cắm trại / trên xe |
| 4 | Ảnh riêng trong nhật ký + câu tổng kết ở đoạn kết |

## 11. Ghi chú cho GĐ2

- Bộ dựng `nhan-vat/painted.js` (low-poly tranh vẽ) là bản nháp của `render/charBuilder` trong game: cùng tham số `look` + `layer`. Vật liệu toon 3 bậc, texture 16×16 Nearest, viền sáng qua uniform chung.
- Tay chân không tên dùng chung 3 khung (gầy, vừa, to) × 6 bộ màu áo Đất Vàng (vàng đất, đen) + phụ kiện ngẫu nhiên.
- Mặt: dùng mắt, lông mày, miệng đổi trạng thái của Bá Vương bản 125.
