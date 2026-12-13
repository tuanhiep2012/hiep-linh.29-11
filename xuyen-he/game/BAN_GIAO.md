# Bàn giao – mã game Bá Vương Xuyên Hè

## Hiện có: bản thử đánh nhau + chiêu đôi (GĐ 2)
Mở `index.html` qua máy chủ tĩnh (vd. `python3 -m http.server` trong thư mục `xuyen-he/game/`). Không cần cài gì; Three.js r187 nằm trong `lib/`.

| File | Việc |
|---|---|
| `src/main.js` | vòng lặp, điều khiển phím + cảm ứng, đợt lính, camera, chiêu đôi (U), âm thanh tổng hợp, móc `window.__xh` |
| `src/fighter.js` | lớp `Fighter`: mô hình tranh vẽ, trạng thái (idle, atk, hit, down, getup, block, dodge, grab, grabbed, thrown, spin, charge, cheer, out), tư thế nội suy mượt |
| `src/combat.js` | luật đánh GDD §4: công thức sát thương, đỡ / đỡ đẹp phản đòn, combo xen kẽ (đòn 5 +20%), túm–ném–gối, đẩy vào vật (+50% + ngã 2 giây), đá đổ bảng (40 sát thương), Lốc Xoáy, Song Sơn, Ăn ý |
| `src/ai.js` | lính (xếp lượt tối đa 3 đánh Phong, vòng ngoài đi ngang, lính khá biết đỡ, đội trưởng đá nặng), đồng đội (khung chung: bám 3–8 m, chọn địch chưa ai kèm, né, rút khi dưới 25%), dân phe mình (giữ hàng quanh ki-ốt) |
| `src/ui.js` | HUD GDD §13, số sát thương, dấu "!" của Khoa, cắt cảnh chiêu đôi, ra sân, bảng cuối, cần + 5 nút cảm ứng |
| `src/world.js` | bãi đất sau chợ: tường, ki-ốt, thùng phuy, bao xi măng, cột điện, 3 bảng quảng cáo Đất Vàng đá đổ được |
| `src/data.js` | chỉ số, ngoại hình, câu thoại (lấy từ `thiet-ke/nhan-vat/chars-data.js`), bậc địch, đòn, đợt lính |
| `src/render/painted.js`, `lowpoly.js` | bản sao bộ dựng nhân vật của hồ sơ – sửa ở `thiet-ke/nhan-vat/` rồi chép lại |

## Thêm đồng đội mới
1. Thêm vào `HEROES` trong `data.js`: `st`, `look`, `lines`, `combo: { id, n, d }`.
2. Nếu có tài riêng: thêm nhánh nhỏ theo `f.key` trong `aiMate` (như Khải nhắm chỗ đông, Khoa đánh lính đã ngã).
3. Chiêu đôi: thêm nhánh `m.combo.id` trong `duo()` ở `main.js`.

## Bot thử
`NODE_PATH=$(npm root -g) node test/bot.cjs <thư mục ảnh>` – vào trận, bật bất tử, đánh hết 3 đợt, thử túm–ném, đá đổ bảng, chiêu đôi, Nộ; in trạng thái, ảnh `xh_fight.png`, `xh_cut.png`, `xh_end.png` và lỗi console.

`window.__xh`: `start()`, `skipIntro()`, `snap()`, `keys.down(code)` / `keys.up(code)`, `fill()` (đầy Nộ + Ăn ý), `god()`.

## Chưa làm (các bản thử sau)
Lái xe + đoàn xe, cắt cảnh camera động, lưu game, đo 200 người trên điện thoại, đồng đội Mai / Vy.
