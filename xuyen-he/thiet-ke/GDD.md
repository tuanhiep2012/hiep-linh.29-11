# BÁ VƯƠNG XUYÊN HÈ – Tài liệu thiết kế game (GDD)

> Đi kèm `xuyen-he/KICH_BAN.md` (cốt truyện, cảnh, nhân vật) và `xuyen-he/KE_HOACH.md` (giai đoạn).
> Các con số trong tài liệu này là **giá trị khởi đầu**, sẽ chỉnh khi chơi thử ở GĐ 2.

---

## 1. Tổng quan

| Mục | Nội dung |
|---|---|
| Thể loại | Đánh nhau tay không + phiêu lưu, thế giới mở theo chặng, đồ hoạ 3D low-poly tranh vẽ |
| Góc nhìn | Camera trên cao chếch từ phía nam (như Bá Vương), zoom được |
| Nền tảng | Trình duyệt (artifact web), máy tính và điện thoại |
| Độ dài | ~6–8 giờ chơi cốt truyện, ~10 giờ nếu làm hết phụ |
| Luật cố định | Phong không cầm vũ khí · không tiền · không tàu hoả · thầy cô gần như không can thiệp |

### Vòng lặp chơi
**Trong vùng:** khám phá → nói chuyện / làm việc vặt (tăng Quý mến) → lần manh mối → đánh nhau (nhỏ → lớn → trùm vùng) → đêm cắm trại → rời vùng.
**Giữa vùng:** lái đoàn xe trên quãng đường 3–5 phút → sự cố → trạm dừng chân (tiếp tế, đổi người ngồi sau) → đến vùng mới.

---

## 2. Điều khiển

### Bàn phím (máy tính)
| Phím | Việc |
|---|---|
| WASD / mũi tên | Đi; giữ Shift: chạy |
| J | Đấm (bấm liên tiếp ra combo) |
| K | Đá (giữ: đòn nặng) |
| L | Đỡ (giữ) · L + hướng: né |
| J giữ 0,3 giây gần địch | Túm → hướng + J: đẩy / ném |
| U | Phối hợp (khi thanh Ăn ý đầy) |
| I | Nộ (khi thanh Nộ đầy) |
| E | Nói chuyện / tương tác / nhặt / lên xe |
| Space / Enter / bấm chuột | Tiếp câu thoại (đang thoại hoặc đang chọn: mọi phím khác bị khoá, chọn bằng 1–9) |
| Tab / Esc | Menu: ẩn/hiện túi đồ · Nhật ký · Manh mối · Về menu (trên bản đồ) |
| M | Bản đồ vùng |
| + / − | Zoom camera |
| Esc | Tạm dừng (trong trận) |

**Khi lái xe:** W/S ga – phanh, A/D lái, Space phanh tay (đang thoại: Space tiếp câu, phanh bằng S), E xuống xe / vào trạm, Q đổi người ngồi sau (chỉ ở trạm dừng).

### Cảm ứng (điện thoại)
- **Trái:** cần ảo (kéo xa hơn = chạy).
- **Phải:** 5 nút xếp vòng cung – **Đấm** (giữ = túm), **Đá** (giữ = đòn nặng), **Đỡ/Né** (giữ = đỡ, vuốt = né), **Phối hợp** (sáng khi Ăn ý đầy), **Nộ** (sáng khi đầy).
- Nút **E** hiện tự động cạnh nhân vật khi có thứ tương tác.
- Góc trên phải: Nhật ký, Bản đồ, Tạm dừng.
- Lái xe: cần ảo trái lái, hai nút phải Ga / Phanh.

---

## 3. Nhân vật và chỉ số

### 4 chỉ số
| Chỉ số | Ý nghĩa |
|---|---|
| **Máu** | Lượng sát thương chịu được trước khi gục |
| **Lực** | Sát thương mỗi đòn |
| **Tốc** | Tốc độ chạy và tốc độ ra đòn |
| **Lì** | Giảm sát thương nhận vào, khó bị đánh choáng / ngã |

Công thức sát thương: `ST = đòn_cơ_bản × Lực/10 × (1 − Lì_đích/(Lì_đích + 40))`, ±10% ngẫu nhiên.

### Chỉ số khởi đầu (cấp 1)
| Nhân vật | Máu | Lực | Tốc | Lì | Nét riêng |
|---|---|---|---|---|---|
| **Phong** | 160 | 12 | 11 | 10 | Toàn diện, luôn mạnh nhất đoàn |
| Khải | 190 | 13 | 7 | 13 | Chậm, nặng |
| Khoa | 110 | 8 | 10 | 7 | Yếu, tài hỗ trợ mạnh |
| Hùng | 180 | 12 | 8 | 12 | Khoẻ |
| Đại | 210 | 9 | 7 | 15 | Chịu đòn |
| Mai | 100 | 6 | 12 | 6 | Flash làm choáng |
| A Páo | 120 | 10 | 13 | 8 | Nhanh, nhảy cao |
| Vy | 110 | 8 | 15 | 7 | Nhanh nhất |
| Long | 200 | 14 | 10 | 13 | Mạnh thứ hai, chỉ sau Phong |
| Hải | 150 | 11 | 10 | 10 | Mạnh gấp rưỡi trên sàn ướt |
| Minh | 100 | 7 | 9 | 7 | Hỗ trợ đột nhập |
| Trang | 110 | 7 | 10 | 8 | Hồi máu |
| Quân | 120 | 9 | 14 | 8 | Lướt nhanh |

Mỗi cấp: Máu +6%, Lực/Tốc/Lì +4% (Phong +5%). Đồng đội lên cấp theo Phong.

### Bậc kẻ địch (so với Phong cùng cấp)
| Bậc | Máu | Lực | Ghi chú |
|---|---|---|---|
| **Lính** | 25% | 40% | Phong và bạn hạ 2–3 đòn; mỗi người có tên lo được 5–10 tên |
| **Lính khá** (áo khác màu) | 45% | 55% | Biết đỡ |
| **Tay chân có tên** (Ba Sẹo, Cường Mập, Bò Tót…) | 200% | 90% | Có thanh máu riêng, 1 chiêu riêng |
| **Trùm vùng** | 500–800% | 100% | 2–3 pha, giáp, chiêu theo pha |

### Lính phe mình (dân, trai làng, sinh viên…)
- Máu 20%, Lực 25% của Phong; không có thanh máu nổi.
- Chỉ **giữ tuyến**: đứng ở điểm được giao (cổng, cầu, đầu hẻm), đánh địch đi qua, không đuổi theo.
- Tối đa **¼ số người trên sân**.

---

## 4. Chiến đấu

### 4.1 Đòn cơ bản
| Đòn | Sát thương cơ bản | Ra đòn | Ghi chú |
|---|---|---|---|
| Đấm 1 – 2 – 3 | 8 – 8 – 14 | nhanh | Đòn 3 đẩy lùi |
| Đá | 12 | vừa | Tầm xa hơn đấm |
| Đá nặng (giữ K) | 24 | chậm | Hất ngã, phá đỡ |
| Đấm + Đá xen kẽ | +20% đòn cuối chuỗi | | Combo 5 đòn tối đa |
| Túm → ném | 18 + va chạm | vừa | Ném trúng địch khác: cả hai ngã |
| Đỡ | giảm 80% sát thương trước mặt | | Đỡ đúng lúc (0,15 giây): phản đòn tự động |
| Né | bất tử 0,25 giây | | Hồi 0,6 giây |

### 4.2 Thanh Nộ
- Đầy khi đánh trúng và khi bị đánh. Bấm Nộ: chiêu nộ hiện tại (đổi trong Nhật ký).
- Chiêu nộ khởi đầu: **Lốc Xoáy** (quay đá vòng tròn). Chiêu tối thượng **Bá Vương Xuyên Hè** mở sau đại chiến khu trọ.

### 4.3 Thanh Ăn ý và chiêu đôi
- Mỗi đồng đội có thanh Ăn ý riêng; nút Phối hợp gọi **người gần Phong nhất có thanh đầy**.
- Thanh tăng: Phong đánh trúng khi đồng đội trong bán kính 5 m (+2), đồng đội cứu Phong (+15), thân thiết cao (×1,0 → ×1,5).
- Ra chiêu: **ảnh cắt cảnh 0,5 giây** (khung dừng, 2 khuôn mặt chéo màn hình kiểu truyện tranh, tên chiêu chữ lớn) → hai người tung đòn. Bất tử trong lúc ra chiêu.
- Danh sách chiêu đôi: xem KICH_BAN mục 7.2.

### 4.4 Đòn môi trường
- **Đẩy vào vật:** đòn đẩy (đấm 3, đá nặng, ném) trúng địch gần vật đánh dấu → địch đập vào vật, ×1,5 sát thương, nằm 2 giây. Vật: sông/nước (rơi xuống – loại khỏi trận lính thường), đống rơm, sạp hàng, lưới cá, hàng rào tre, bạt quán.
- **Phá vật đè:** đá vào vật dễ đổ (viền nhấp nháy khi Phong đứng gần): bồ thóc, bao chè, thùng cá, giàn giáo, xe đẩy → đè mọi địch trong vùng rơi 40 sát thương.
- **Địa hình:** bùn ruộng (Tốc −40% cả hai bên), dốc (đánh từ trên xuống +25%), cầu treo rung (đứng giữa cầu 3 giây có thể ngã), cát (Tốc −25%), sàn ướt (né trượt xa hơn, Hải +50%), triều lên (sàn cầu cảng hẹp dần theo thời gian).

### 4.5 AI đồng đội
- Bám quanh Phong (bán kính 3–8 m), chọn địch gần nhất không ai đánh.
- Mỗi người có **tài trong trận** chạy tự động (bảng KICH_BAN 7.2), có thời gian hồi riêng.
- Máu dưới 25%: lùi về sau, Vy/Trang ưu tiên cứu.
- Gục: nằm tới hết trận, **không phạt về sau**.
- Thoại trong trận: tối đa 1 câu mỗi 6 giây cho cả đoàn, ưu tiên sự kiện quan trọng.

### 4.6 Trận đánh
| Kiểu | Thắng khi | Thua khi |
|---|---|---|
| Trận thường / trận lớn | Hạ hết địch (hoặc hết các đợt) | Phong gục |
| Giữ điểm | Hết giờ / hết đợt mà điểm còn | Điểm bị chiếm (thanh điểm cạn) hoặc Phong gục |
| Đột nhập lén | Tới đích không bị phát hiện (bị phát hiện → thành trận đánh) | Phong gục |
| Rượt đuổi | Đuổi kịp / giữ khoảng cách đến mốc | Mất dấu quá 10 giây (riêng rượt xe tải ở núi: luôn mất dấu theo cốt truyện) |
| Tay đôi | Hạ đối thủ | Phong gục |
| Trùm | Hạ trùm qua các pha | Phong gục |

- **Thua:** màn "Đánh lại?" → bắt đầu lại trận từ đầu, không mất gì.
- **Màn ra sân:** đầu mỗi trận lớn và trận trùm, 1,5 giây mỗi người, bấm để bỏ qua (có tuỳ chọn tắt hẳn).
- **Bảng cuối trận:** ai hạ nhiều nhất, ai cứu nhiều nhất, chiêu đôi đẹp nhất; bộ đếm Phong – Khải cộng dồn cả game.

### 4.7 Quy mô và độ đông
- Số địch tính theo: `địch = gốc_trận × (1 + 0,08 × số người có tên trong đoàn)`, giới hạn bởi **nút độ đông**:

| Độ đông | Tối đa trên sân | Mặc định |
|---|---|---|
| Gọn | 50 | Điện thoại yếu (tự hạ khi < 30 khung/giây) |
| Đông | 75 | Điện thoại |
| Đủ | 100 | Máy tính |

*Quy mô đã giảm (12/2026): trận đông nhất – đại chiến khu trọ – tối đa 100 người trên sân; trọng tâm là Phong và nhóm bạn.*

- Quá giới hạn: địch xếp hàng chờ ngoài sân, vào dần theo đợt.

---

## 5. Phát triển sức mạnh

- **Kinh nghiệm:** lính 5, lính khá 10, tay chân có tên 80, trùm 300, nhiệm vụ chính 150, phụ 40–80.
- **Cấp:** `XP cần = 100 × cấp^1,5`. Dự kiến: hết làng ~cấp 5, hết núi ~9, hết biển ~13, cuối game ~17.
- **Chiêu học theo vùng** (2 chiêu/vùng, học qua nhiệm vụ hoặc thân thiết):

| Vùng | Chiêu | Người dạy | Tác dụng |
|---|---|---|---|
| Làng | Kéo Lê | Hùng | Túm kéo địch đi 3 m, quét ngã người trên đường |
| Làng | Đò Ngang | Tèo | Quét ngang 180°, đẩy lùi |
| Núi | Thác Đổ | Bảo | Đòn nặng từ trên xuống, phá giáp |
| Núi | Bật Dốc | A Páo | Né xa 4 m, đáp xuống gây choáng |
| Biển | Sóng Vỗ | Hải | Đẩy lùi cả nhóm trước mặt |
| Biển | Trảo Thủ | Long | Túm quật, ném xa gấp đôi |
| Phố | Bá Vương Xuyên Hè | – | Chiêu nộ tối thượng |

- Chiêu học được gắn vào ô **Đá nặng**, **Túm** hoặc **Nộ** (đổi trong Nhật ký).

---

## 6. Quý mến (thay cho tiền)

- Mỗi vùng 1 thanh **Quý mến 0–100**.
- Tăng: việc vặt (+5–10), nhiệm vụ phụ (+10–20), giữ điểm thành công (+15), cứu dân trong trận (+1 mỗi người).
- Giảm: đánh trúng dân trong trận (−2), bỏ dở nhiệm vụ đã nhận (−5). Không bao giờ dưới 0.
- **Mở khoá theo mốc:**

| Mốc | Mở |
|---|---|
| 20 | Chỗ ngủ, vài người trong vùng chịu đổi đồ |
| 40 | Tin tức (manh mối phụ), chỗ sửa xe, tỷ lệ đổi đồ tốt hơn |
| 60 | Tiếp tế gửi theo trên đường (phụ tùng, đồ ăn), mở người đổi món hiếm |
| 80 | Viện binh ở trận cuối đủ người |
| 100 | Ảnh đoạn kết của vùng đầy đủ + cảnh thêm |

- **Viện binh trận cuối:** số người của đợt = `Quý mến/100 × tối đa đợt` (tối thiểu: trùm trẻ tự đến một mình).

### 6.1 Túi đồ của đoàn
Một túi chung cho cả đoàn, xem ở trang **Túi đồ** trong Nhật ký. Có giới hạn theo xe: mỗi xe chở thêm 6 ô (xe ba gác của Hùng +12, mô tô của Long +4).

| Nhóm | Ví dụ | Dùng để |
|---|---|---|
| **Đồ ăn** | Xôi Bà Sáu, bánh chưng, cơm lam, cá khô, bánh căn, cháo | Hồi máu ngoài trận (cả đoàn), mang vào trận tối đa 3 món (bấm hồi máu Phong) |
| **Xăng dự trữ** | Can xăng 1 lít | Đổ khi hết xăng giữa đường |
| **Phụ tùng** | Bugi, săm, xích, má phanh, bộ đồ nghề | Sửa xe, sửa thuyền ông Năm |
| **Đặc sản đổi chác** | Gạo, chè Bản Mây, thổ cẩm, mật ong rừng, nước mắm, cá khô | Đổi lấy thứ khác ở vùng khác |

**Trạm y tế** (không phải đồ trong túi): Phố – trạm y tế phường (chị Nga), Làng – trạm y tế xã (cô Mận), Núi – trạm y tế Bản Mây (anh Seo), Biển – trạm y tế xã Bãi Gió (chị Thơm). Mỗi trạm mở sau một nhiệm vụ phụ ("Thuốc cho bà Chín", "Cụ Đồ say nắng", "Hộp vắc-xin lên Bản Cao", "Dòng rút trước resort"); hồi máu cả đoàn miễn phí, một lần mỗi ngày. Ngoài trạm thì hồi bằng đồ ăn, lửa trại, chỗ ngủ.
| **Đồ cốt truyện** | Sổ chấm công (ảnh), nắp ống kính, phiếu xe tải… | Không đổi, không mất; hiện ở bảng manh mối |

### 6.2 Đổi đồ (thay cho mua bán)
- Không có tiền. Muốn có thứ gì thì **làm việc vặt để được tặng** hoặc **đổi bằng đồ đang có**.
- **Đặc sản vùng này quý ở vùng khác:** chè Bản Mây đổi được nhiều xăng ở biển; cá khô Bãi Gió được quý ở phố; gạo làng quý trên núi. Người chơi có lý do mang đồ theo suốt hành trình.
- **Mỗi người đổi đồ có danh sách riêng** (ví dụ cây xăng ven biển: nhận chè, cá khô, phụ tùng; đổi ra xăng, can xăng, săm). Tỷ lệ đổi tốt hơn khi Quý mến vùng cao.
- **Quý mến mở người đổi đồ:** Quý mến càng cao, càng nhiều người trong vùng chịu đổi và đổi món hiếm (lốp gai, bình xăng lớn).
- Hội thoại đổi đồ ngắn, có giọng từng người (*Bà Sáu: "Chè trên núi à? Đưa đây, bà cho hẳn ba gói xôi."*).

### 6.3 Áp lực đi đường
- Hết xăng, hết đồ ăn, hết phụ tùng giữa quãng đường là chuyện có thể xảy ra → phải xoay: đẩy xe, Vy chạy đi gọi giúp, đổi đồ với người đi đường.
- Không bao giờ kẹt hẳn: trạm dừng luôn có ít nhất một việc vặt đổi được xăng.

---

## 7. Xe và đường đi

### Xe
| Chỉ số | Ý nghĩa |
|---|---|
| **Xăng** 0–100 | Hao theo quãng đường (núi ×1,6). Hết xăng: dắt bộ (chậm) tới chỗ đổ |
| **Độ bền** 0–100 | Giảm khi va, đi đường xấu. Dưới 30: xe giật cục; 0: chết máy, phải sửa |
| **Phụ tùng** | Bugi, săm, xích, má phanh. Nhặt, được tặng, tiếp tế |

- **Sửa xe:** mini-game ngắn (chọn đúng phụ tùng, bấm theo nhịp), 10–20 giây.
- **Đổ xăng:** không tiền – làm việc vặt ở cây xăng / trạm, hoặc **đổi đồ** (đặc sản, phụ tùng), hoặc dùng can xăng dự trữ trong túi đồ.
- Nâng cấp (do người ở lại tặng): bình xăng lớn (Ông Bảy), lốp gai (Sấm), đèn pha (Long).

### Quãng đường
- Bản đồ đường dài một chiều có rẽ ngắn, lái 3–5 phút. Đoàn xe chạy theo sau Phong (đội hình hàng dọc, có giãn).
- **Sự cố** (2–3 mỗi quãng, đặt sẵn theo kịch bản + 1 ngẫu nhiên): thủng săm, hết xăng, nóng máy / nóng phanh, mưa (đường trơn, tầm nhìn giảm), đường lở (xuống dắt xe), xe đồng đội hỏng.
- **Trạm dừng chân:** nói chuyện, sửa xe, đổ xăng, **đổi đồ**, nhận tiếp tế vào túi đồ, **đổi người ngồi sau** (chọn ai trò chuyện trên xe đoạn tới).
- **Trò chuyện trên xe:** đoạn hội thoại chạy trong lúc lái, tăng thân thiết với người ngồi sau. Mỗi cặp có 1–3 đoạn theo quãng.
- **Không đánh nhau trên đường.**
- **Đua đèo** (Chặng 2): đường đua riêng, đối thủ AI, chạm vạch về trước là thắng.

---

## 8. Bảng manh mối

- Mỗi manh mối là một thẻ (ảnh + chú thích): vật nhặt, lời khai, ảnh chụp, giấy tờ.
- Kéo thẻ nối với nhau → nối đúng mở **kết luận** (mở đường tới trùm vùng hoặc vùng sau). Nối sai: Khoa nhận xét, không phạt.
- Bằng chứng chính (4 mảnh) có khung vàng; bản gốc do công an xã giữ, thẻ là ảnh chụp/bản sao.

## 9. Nhật ký ảnh

- Mở ngay từ đầu: Phong chụp bằng **điện thoại** (ảnh nhỏ, hơi mờ). Từ Chặng 2 có **máy ảnh của Mai**: ảnh nét, Mai đặt tên; quay lại điểm cũ chụp lại được (đè ảnh mờ).
- Nút chụp hiện khi đứng ở **điểm chụp**: **6 điểm mỗi vùng** (biểu tượng máy ảnh) + **1 ảnh ẩn** (góc bí mật, không có biểu tượng). Vị trí ở `BAN_DO.md`.
- Ảnh = khung hình game tại lúc chụp, lưu kèm tên đặt sẵn (Mai đặt tên).
- Chụp đủ một vùng → cảnh thêm với Mai. Ảnh đoạn kết đẹp/thiếu người theo Quý mến.
- Lưu tối đa 40 ảnh (ảnh thu nhỏ trong ô lưu).

## 10. Thời gian

- Mỗi vùng có **ngày / chiều / tối / đêm**; thời gian **chỉ trôi theo cốt truyện** (xong nhiệm vụ mốc, đêm cắm trại), không trôi theo đồng hồ thật.
- Ánh sáng theo buổi; mưa theo kịch bản (trận cầu treo, đường 4, trận cuối).
- **Đồng hồ 3 ngày** (Chặng 4): hiện góc màn hình, chỉ nhảy ở **3 mốc cốt truyện**, không thể thua vì hết giờ:
  - **Ngày 1** (đoàn về phố lúc nửa đêm → sáng): khu trọ, Quân, chợ đêm (5.1–5.3).
  - **Ngày 2**: đột nhập văn phòng Khang, chú Toàn, gọi viện binh (5.4–5.4b); đêm: đại chiến khu trọ (5.5).
  - **Ngày 3**: rạng sáng lệnh khám + trận toà nhà (5.6); sáng Tập đoàn V (5.7); chiều tối Đức đưa Tùng về (5.7b).
  - Việc phụ không tốn ngày. Chuyển ngày có màn trang nhật ký "Còn 2 ngày" / "Ngày cuối"; trước mốc chuyển ngày, game nhắc "Còn việc chưa làm trong hôm nay?" để người chơi làm việc phụ trước.

## 11. Nhiệm vụ

- **Chính** (vàng) và **phụ** (xanh); trạng thái: chưa nhận / đang làm / xong.
- Thanh mục tiêu trên HUD + mũi tên chỉ đường; bản đồ vùng đánh dấu.
- Nhiệm vụ phụ của một vùng **khoá khi rời vùng** (nhắc trước khi rời: "Còn 2 việc ở làng, vẫn đi?").

## 12. Cắt cảnh

- Dùng **camera động trong game**: kịch bản cắt cảnh viết dạng dữ liệu (danh sách bước: di chuyển nhân vật, quay mặt, hoạt cảnh, camera tới vị trí, thoại, chờ, hiệu ứng).
- Hộp thoại có tên + khuôn mặt nhân vật (ảnh chụp từ mô hình low-poly); bấm để tiếp; nút **Bỏ qua** góc phải.
- Hồi tưởng: lọc màu ngả vàng, viền mờ.
- Ảnh cắt cảnh chiêu đôi và màn ra sân dùng chung bộ công cụ.

---

## 13. Giao diện – phong cách "Nhật ký phượt"

**Chất liệu:** giấy sổ tay kẻ ô màu kem, băng dính, tem vé xe, ảnh dán lệch góc, nét bút bi xanh, dấu mộc đỏ. Chữ tiêu đề nét tay đậm, chữ thường dễ đọc.

### HUD khi đánh (gọn)
- Trên trái: khuôn mặt + thanh Máu, Nộ của Phong.
- Dưới thanh Phong: dải nhỏ các đồng đội đang trên sân (mặt + máu + Ăn ý dạng vòng).
- Trên giữa: tên trận / số đợt; trùm: thanh máu lớn + số pha.
- Trên phải: bản đồ nhỏ, bộ đếm hạ địch (Phong vs Khải).

### HUD khi lái
- Đồng hồ xăng, độ bền xe (dạng kim vẽ tay), mũi tên tới đích, người ngồi sau.

### HUD khi khám phá
- Thanh mục tiêu (giấy note vàng), Quý mến vùng (dải tem), nút tương tác.

### Nhật ký phượt (Tab)
| Trang | Nội dung |
|---|---|
| Đoàn xe | Ảnh dán từng người, chỉ số, thân thiết, tài, chiêu đôi |
| Chiêu | Gắn chiêu học được vào ô |
| Túi đồ | Đồ ăn, xăng dự trữ, phụ tùng, đặc sản; chỗ trống theo số xe |
| Nhiệm vụ | Danh sách chính / phụ theo vùng |
| Manh mối | Bảng ghim ảnh nối dây đỏ |
| Ảnh | Album nhật ký ảnh |
| Bản đồ hành trình | Bản đồ vẽ tay 4 vùng, vết bánh xe đã đi |
| Cài đặt | Âm lượng, đồ hoạ Thấp/Vừa/Cao, độ đông, màn ra sân bật/tắt, cỡ chữ |

---

## 14. Lưu game

- **3 ô lưu**, mỗi ô hiện: ảnh nhật ký gần nhất, vùng, cấp, giờ chơi.
- **Tự lưu** khi: xong nhiệm vụ, thắng trận, tới trạm dừng, bắt đầu đêm cắm trại, đến vùng mới. Biểu tượng bánh xe quay góc màn hình.
- Không lưu giữa trận / giữa cắt cảnh (tải lại → về điểm tự lưu gần nhất trước trận).
- **Xuất / nhập mã lưu:** chuỗi chữ để chuyển máy (nút Sao chép).
- Lưu trong localStorage; có số phiên bản dữ liệu để nâng cấp ô lưu cũ khi game cập nhật.

## 15. Âm thanh

- Tạo bằng code (WebAudio), như Bá Vương.
- **Nhạc theo vùng:** Phố (nhịp nhanh, điện tử nhẹ) · Làng (sáo trúc, nhịp chậm) · Núi (khèn, tiếng gió) · Biển (ghi-ta, sóng) · Đường đi (nhịp đều theo tiếng máy xe) · Trận (trống dồn, tăng theo độ đông) · Trùm (riêng mỗi trùm) · Hồi tưởng (piano đơn).
- **Tiếng động:** đòn đánh theo độ nặng, đỡ, né, ngã, xe (nổ máy, ga, phanh, thủng săm), môi trường (nước, rơm, gỗ đổ), giao diện (lật trang, đóng mộc).

## 16. Đồ hoạ và hiệu năng

- **Kiểu đồ hoạ: low-poly tranh vẽ** (chốt sau trang thử 6 kiểu: pixel chibi HD-2D, low-poly góc cạnh, góc cạnh + texture pixel, tranh vẽ, low-poly mềm, voxel cũ).
  - Nhân vật khoảng 5 đầu, đứng dạng chân, vai rộng, nắm tay và giày to; quần áo nhiều lớp, mỗi người 1–2 đồ nhận diện (xem `NHAN_VAT.md`). Không vũ khí.
  - Mặt cắt thô (đỉnh xê dịch nhẹ), vật liệu toon **tô bóng 3 bậc**, texture 16×16 lọc Nearest: gấu áo viền đậm, sơ mi kẻ ô pixel, tóc có lọn. Viền sáng ấm dạng vệt khi chiều tối/đêm.
  - **Bảng màu chung 32 màu** (NHAN_VAT.md mục 2) dùng cho cả nhân vật lẫn cảnh; không thêm màu ngoài bảng.
  - Cảnh cùng kiểu: khối lớn mặt cắt, cùng vật liệu toon và bảng màu; kích thước bản đồ giữ theo `BAN_DO.md` (mét).
  - Bộ dựng mẫu: `nhan-vat/painted.js` (cùng khung khớp body / head / tay 2 đốt / chân 2 đốt để dùng chung hoạt ảnh).
- Mang sang kinh nghiệm nâng đồ hoạ của Bá Vương (bản 125): **3 mức Thấp / Vừa / Cao** (độ phân giải, bóng đổ, hậu kỳ AO + bloom, mây, lá bay); điện thoại mặc định Thấp.
- Mục tiêu: 60 khung hình/giây trên máy tính ở Cao; ≥ 30 trên điện thoại tầm trung ở Thấp, độ đông Gọn.
- Nhân vật có mặt chi tiết (mắt, mày, miệng đổi theo trạng thái) ở Vừa/Cao.
- Gộp khối tĩnh của bản đồ thành ít lưới để giảm lệnh vẽ; vật liệu dùng chung theo màu bảng (tối đa 32 × vài loại vải), lính ở xa gộp thành nhóm vẽ chung.

## 17. Kiến trúc kỹ thuật

```
xuyen-he/game/
  index.html          – vỏ trang, HUD, nút cảm ứng
  style.css
  lib/three.module.js
  src/
    main.js           – khởi động, vòng lặp, chuyển cảnh
    core/             – input (phím, cảm ứng), thời gian, sự kiện, lưu game
    render/           – renderer, camera, ánh sáng, đồ hoạ 3 mức, hậu kỳ
    world/            – dựng bản đồ low-poly từ dữ liệu, va chạm, vật môi trường
    combat/           – đòn, sát thương, Nộ, Ăn ý, chiêu đôi, trùm
    ai/               – đồng đội, lính phe mình, địch theo bậc
    vehicle/          – xe, đoàn xe, sự cố, đua đèo
    cutscene/         – chạy kịch bản cắt cảnh, hộp thoại, màn ra sân
    quest/            – nhiệm vụ, manh mối, Quý mến, túi đồ, đổi đồ, cờ cốt truyện
    ui/               – HUD, Nhật ký phượt, menu
    audio/            – nhạc và tiếng động WebAudio
    data/             – nhân vật, chiêu, trận, thoại, cắt cảnh, bản đồ (thuần dữ liệu)
  test/               – bot Playwright (đánh trận, lái xe, chạy cắt cảnh, chơi trọn chặng)
```

- **Dữ liệu tách khỏi code:** nhân vật, trận, thoại, cắt cảnh, bản đồ là file dữ liệu – thêm nội dung không cần sửa hệ thống.
- **Móc cho bot:** `window.__xh` để bot đọc trạng thái, nhảy tới cảnh / trận, tua nhanh.
- Một file `BAN_GIAO.md` ghi mỗi lần giao như Bá Vương.

---

## 18. Còn để ngỏ (chốt ở GĐ 2 khi chơi thử)
- Thời gian ra đòn chính xác (khung hình) và độ "nặng tay" khi trúng đòn.
- Độ dài mỗi quãng đường (3 hay 5 phút) – xem có chán không.
- Màn ra sân: tự bật lần đầu mỗi trận, lần sau tự bỏ qua?
