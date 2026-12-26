# Bá Vương Xuyên Không – Kế hoạch dự án

> Phong xuyên không về thời xưa – đánh trận

**Cách làm đã chốt** *(sửa khi bắt đầu)*
- Nền: động cơ Xuyên Hè chép bằng `node khung/tao.js` (Three.js, ES module, không build). Nội dung = dữ liệu: trận, cảnh, bản đồ đi bộ, quãng đường, chiêu võ.
- Phát hành: artifact web – một bản thử (công khai khi người dùng muốn) + một bản phát hành riêng tư.
- Chia giai đoạn **theo chặng chơi được**. Hết mỗi giai đoạn: bot test → bản chơi thử → báo cáo ngắn → **người dùng duyệt** → sang giai đoạn sau.
- Âm thanh tự tạo bằng WebAudio (không nhạc thương mại).
- Luật chung của loạt Bá Vương: **không** áp dụng luật cấm vũ khí và cấm tiền ở game này · không dựng lại nhân vật / thương hiệu game thật, không logo thật.
- Luật riêng game này (người dùng chốt): nhà Trần 1285–1288 · Phong đi một mình, bạn đồng hành là người thời Trần · Phong cầm vũ khí đầy đủ · có tiền đồng · đánh trận có chỉ huy toán quân · 4 chặng · hào hùng xen hài, không máu me.

---

## GĐ 0 – Kịch bản
- [x] Ý tưởng một câu, bối cảnh, thời lượng, giọng văn.
- [x] Cốt truyện theo phần / chặng (`KICH_BAN.md`), danh sách nhân vật, trùm mỗi chặng.
- [ ] **Người dùng duyệt.**

## GĐ 0b – Thoại mở đầu + Chặng 1, bản chơi thử sớm *(người dùng chọn)*
- [ ] Thoại đầy đủ mở đầu + Chặng 1 (`thiet-ke/THOAI.md`).
- [ ] Bản thử: bơi cứu bé Nam · trận bến đò (vũ khí) · giữ bến Vạn Kiếp (chỉ huy 1 toán).
- [ ] **Người dùng chơi thử** → rồi mới viết chặng 2–4.

## GĐ 1 – Thiết kế (tài liệu, chưa code)
- [ ] GDD (`thiet-ke/GDD.md`): điều khiển, chỉ số, đánh nhau, hệ thống riêng của game này.
- [ ] Thoại đầy đủ (`thiet-ke/THOAI.md`).
- [ ] Hồ sơ nhân vật (`look`, `fight`, `lines`), vật dụng, bản đồ vùng.
- [ ] **Người dùng duyệt.**

## GĐ 2 – Nền móng + bản thử lõi
- [ ] Thay nội dung mẫu: 1 trận, 1 cảnh, 1 bản đồ, 1 quãng đường của game này; đổi `HEROES`, `chars-data`, tên vùng trong `luu.js`.
- [ ] Cơ chế riêng (nếu có) – thử sớm, đo hiệu năng (`tai.html`).

## GĐ 3… – Từng chặng
- [ ] Chặng 1: bản đồ + trận + cảnh + quãng đường + nhiệm vụ phụ.
- [ ] …

## GĐ cuối – Đánh bóng & phát hành
- [ ] Cân bằng độ khó, quy mô trận, hiệu năng điện thoại, cảm ứng.
- [ ] Bot chơi trọn game, sửa lỗi kẹt.
- [ ] Bản phát hành (`tools/phat-hanh.js` – chép từ xuyen-he/tools nếu cần).

### Đồ hoạ – đã làm sớm
- [x] Xưởng nhân vật (`game/nhan-vat.html`, artifact riêng): khung xương nâng cấp chỗ gắn vũ khí, tay trái bám cán, cưỡi ngựa; đồ ba phe; bảng màu thời Trần; cảnh bến sông có con nước.
- [ ] Đưa trang phục + vũ khí vào trận (fighter dùng `macDo`, `bamCan`).
