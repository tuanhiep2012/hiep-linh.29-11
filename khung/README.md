# 🧰 Khung game loạt Bá Vương

Đóng gói cách làm Bá Vương Xuyên Hè để làm game mới (vd. *Phong xuyên không về thời xưa – đánh trận*, *Phong đi quốc tế với tập đoàn V – hành động*).

| Phần | Ở đâu | Dùng thế nào |
|---|---|---|
| Lệnh tạo dự án | `khung/tao.js` | `node khung/tao.js thoi-xua --ten "Bá Vương Thời Xưa" --ma tx --phu "Phong xuyên không về thời xưa"` |
| Khuôn tài liệu | `khung/mau-tai-lieu/` | tự chép vào dự án mới (KE_HOACH, KICH_BAN, GDD, THOAI, tiến độ) |
| Skill cho Claude | `.claude/skills/lam-game/SKILL.md` | gõ `/lam-game` (hoặc nói "làm game mới…") – Claude làm đúng quy trình, luật, cách thử |
| Động cơ gốc | `xuyen-he/game/` | **bản gốc duy nhất**; sửa / nâng động cơ ở đây, dự án mới lấy bản mới khi tạo (dự án đã tạo thì chép tay file cần) |

Dự án mới nhận: toàn bộ động cơ (đánh nhau, đồng đội, võ, cắt cảnh, đi bộ, lái xe, trạm, lưu 3 ô, âm thanh, hiệu năng, bot test) + chuỗi mẫu chạy được (cảnh nhà → cảnh cổng trường → trận tỉ thí → bản đồ khu trọ → Đường 1) để thay dần. Tiền tố bộ nhớ trình duyệt riêng (`--ma`) nên các game không đè bản lưu của nhau.
