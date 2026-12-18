# Bàn giao – mã game Bá Vương Xuyên Hè

## Hiện có (GĐ 2): bản thử đánh nhau + chiêu đôi · cắt cảnh "Rời phố" · lái xe Đường 1
Mở `index.html` qua máy chủ tĩnh (vd. `python3 -m http.server` trong thư mục `xuyen-he/game/`). Không cần cài gì; Three.js r187 nằm trong `lib/`.

| File | Việc |
|---|---|
| `src/boot.js` | điểm vào: `?canh=<khoá>` cắt cảnh, `?duong=<khoá>` lái quãng đường, còn lại vào trận; `&auto=1` cho bot |
| `src/duong/drive.js` | máy chạy quãng đường: dựng đường từ tim đường + đồng lúa, xe Phong (ga/phanh/lái/phanh tay, xăng, độ bền, ra lề), đoàn xe bám hàng dọc, thủng săm → dắt bộ → vá, hết xăng → dắt tới trạm, trò chuyện không chặn tay lái (có lựa chọn 1/2), trạm dừng (minigame nhịp, đổi người ngồi sau Q), HUD đồng hồ kim, thanh tiến độ có mốc |
| `src/duong/*.js` | **mỗi quãng 1 file dữ liệu**: tim đường, đoàn xe, xăng/hao, mốc theo %, thoại; đăng ký ở `src/duong/index.js` |
| `src/main.js` | vòng lặp, điều khiển phím + cảm ứng, đợt lính, camera, chiêu đôi (U), âm thanh tổng hợp, móc `window.__xh` |
| `src/fighter.js` | lớp `Fighter`: mô hình tranh vẽ, trạng thái (idle, atk, hit, down, getup, block, dodge, grab, grabbed, thrown, spin, charge, cheer, out), tư thế nội suy mượt |
| `src/combat.js` | luật đánh GDD §4: công thức sát thương, đỡ / đỡ đẹp phản đòn, combo xen kẽ (đòn 5 +20%), túm–ném–gối, đẩy vào vật (+50% + ngã 2 giây), đá đổ bảng (40 sát thương), Lốc Xoáy, Song Sơn, Ăn ý |
| `src/ai.js` | lính (xếp lượt tối đa 3 đánh Phong, vòng ngoài đi ngang, lính khá biết đỡ, đội trưởng đá nặng), đồng đội (khung chung: bám 3–8 m, chọn địch chưa ai kèm, né, rút khi dưới 25%), dân phe mình (giữ hàng quanh ki-ốt) |
| `src/ui.js` | HUD GDD §13, số sát thương, dấu "!" của Khoa, cắt cảnh chiêu đôi, ra sân, bảng cuối, cần + 5 nút cảm ứng |
| `src/world.js` | dựng sân từ dữ liệu trận; bảng `VAT` các loại vật (phuy, phuy_do, xi_mang, thung_go, cot_dien, kiot, bang) |
| `src/data.js` | chỉ số, ngoại hình, câu thoại (lấy từ `thiet-ke/nhan-vat/chars-data.js`), bậc địch, đòn |
| `src/tran/*.js` | **mỗi trận 1 file dữ liệu**: sân (cỡ, nền, trời, tường), vật `[loại, x, z, quay]`, đội, dân, cổng ra lính, đợt lính, chữ thắng/thua; đăng ký ở `src/tran/index.js` |
| `src/canh/play.js` | máy chạy cắt cảnh: đọc kịch bản, diễn viên + tư thế, xe, camera, trời, hộp thoại, nút Bỏ qua |
| `src/canh/bo-canh.js` | bộ cảnh dựng sẵn (`hem_pho`) + bảng trời (`suong`, `sang`, `chieu`, `dem`) |
| `src/canh/*.js` | **mỗi cảnh 1 file kịch bản**; đăng ký ở `src/canh/index.js` |
| `src/render/painted.js`, `lowpoly.js`, `props.js`, `chars-data.js` | bản sao từ `thiet-ke/nhan-vat/` và `thiet-ke/vat-dung/` – sửa ở đó rồi chép lại |

## Thêm trận mới (không sửa mã)
1. Chép `src/tran/bai-dat-sau-cho.js` thành file mới, sửa dữ liệu.
2. Thêm 1 dòng vào `src/tran/index.js`.
3. `npm run check -- --no-bot` để soát dữ liệu, rồi `npm run check <khoá>` cho bot đánh thử.

## Viết cắt cảnh (không sửa mã)
Chép thoại từ `THOAI.md` gần nguyên văn, xen lệnh `@`. Dòng `*(…)*` và `#` là ghi chú, bỏ qua khi chạy. Thêm `&` cuối lệnh để chạy song song.
Người nói `> **Tên:**` tự khớp nhân vật theo tên trong `chars-data.js`; `(cười…)` trong ngoặc làm người đứng cười.

| Lệnh | Việc |
|---|---|
| `@troi suong\|sang\|chieu\|dem [giây]` | đổi trời / sương, chuyển mượt |
| `@vai <id> x,z [hướng°]` | đặt nhân vật (id trong chars-data). Hướng 0° = nhìn +z |
| `@xe <tên> <mẫu> x,z [hướng°]` | đặt xe (mẫu trong `props.js`: wave, dream, …) |
| `@len <ai> <xe>` | ngồi lên xe |
| `@lam <ai> dung\|vay\|khoanh\|uong\|ngoi\|lai\|cuoi\|dap` | tư thế |
| `@quay <ai> <ai2\|xe\|hướng°>` · `@di <ai> x,z [giây]` · `@chay <xe> x,z [giây]` | quay, đi, chạy xe |
| `@no <xe> tit\|no` | đề xe: tịt hay nổ (tiếng + khói) |
| `@cam x,y,z nhin <ai\|xe\|x,y,z> [giây]` | camera bay tới, nhìn vào |
| `@cho <giây>` · `@chu <chữ>` · `@toi [giây]` · `@sang [giây]` | chờ, chữ lớn, tối / sáng màn |

Thêm lệnh mới: thêm 1 dòng vào `LENH` trong `play.js`. Thêm bộ cảnh: thêm 1 hàm vào `BO` trong `bo-canh.js`.

## Viết quãng đường (không sửa mã)
Chép `src/duong/duong-1.js`. Mốc `{ at, loai }` theo phần quãng (0–1): `noi` (trò chuyện, id trong `noi`), `vat` (pano, xe chậm lại 6 giây), `cau` (sông + cầu + biển), `thung_sam` (`va`: chỗ vá), `tram` (quán, việc vặt, tiếp tế xăng), `co` (dây cờ). Lựa chọn: dòng `? câu Phong | Tên: câu đáp | TT +1`. Câu thêm cho bản thử đánh `[thử]` (không hiện trong game).

## Thêm đồng đội mới
1. Thêm vào `HEROES` trong `data.js`: `st`, `look`, `lines`, `combo: { id, n, d }`.
2. Nếu có tài riêng: thêm nhánh nhỏ theo `f.key` trong `aiMate` (như Khải nhắm chỗ đông, Khoa đánh lính đã ngã).
3. Chiêu đôi: thêm nhánh `m.combo.id` trong `duo()` ở `main.js`.

## Bot thử
`npm run check` – soát dữ liệu mọi trận + bot đánh từng trận, in 1 dòng/trận. `node test/bot.cjs <khoá> <thư mục ảnh>` – chạy 1 trận có log và ảnh. Bot vào trận, bật bất tử, đánh hết 3 đợt, thử túm–ném, đá đổ bảng, chiêu đôi, Nộ; in trạng thái, ảnh `xh_fight.png`, `xh_cut.png`, `xh_end.png` và lỗi console.

`node test/duong.cjs <khoá> <thư mục ảnh>` – bot lái hết quãng (tự bám đường, xử lý vá xe, trạm, minigame).

`node test/canh.cjs <khoá> <thư mục ảnh>` – chạy 1 cảnh nhanh x6, chụp mỗi người nói + lúc hiện chữ.

`window.__xh`: `start()`, `skipIntro()`, `snap()`, `keys.down(code)` / `keys.up(code)`, `fill()` (đầy Nộ + Ăn ý), `god()`.

## Chưa làm (các bản thử sau)
Nóng máy, mưa, đường lở; lưu game; hồi tưởng (lọc vàng), ảnh mặt chụp từ mô hình cho hộp thoại, đo 200 người trên điện thoại, đồng đội Mai / Vy.

## Chiêu võ + xưởng võ
- `src/vo/rig.js`: `nangCap(rig)` tách rig painted thành 15 khớp (hông, ngực, đầu, vai/khuỷu/cổ tay ×2, đùi/gối/cổ chân ×2) mà không xê dịch lưới; `layTuThe(chiêu, t)` nội suy Catmull-Rom (kiểu nối: mượt / bật / thẳng / giữ), kẹp theo giới hạn khớp `TRUC`; `doiGio` co giãn chiêu theo wind/act/rec của đòn; `guong` đổi tay.
- File chiêu `src/vo/chieu/<khoá>.js`: `{ ten, mon, giu?, moc:{vung,trung,het}, khung:[{ t, kieu?, p:{ khớp:[gập,xoay,nghiêng] độ, goc:[cao m, tiến m, ngả độ] } }] }`. Khớp bỏ trống = thế thủ `THE_THU`.
- Gắn: `MOVES.p1.vo = 'dam-thang'` (+ `guong:'tay'`), tư thế không phải đòn: `VO_THE.block`. Đòn không có `vo` dùng tư thế cũ trong `fighter.js`.
- `xuong.html` (+ `src/vo/xuong.js`): chọn khớp, thanh trượt, dòng thời gian, mốc, vệt đường đi nắm đấm/bàn chân, bao cát ở tầm 1,35 m. Lưu nháp ở localStorage `xh_vo_nhap`; "Thử trong trận" ghi `xh_vo` + `xh_vo_gan` rồi mở `index.html?vo=thu`. "Chép mã" xuất đúng định dạng file chiêu.

## Hiệu năng: thử tải + gộp lưới
- `src/render/gop.js`: `gopDa(rig.g, THREE)` gộp cả người thành 1–2 SkinnedMesh (ảnh chung ghép từ các ô 16×16, mỗi đỉnh bám nhóm cha, các Group làm xương) → ~2 lệnh vẽ/người, nhìn như cũ. **Đã dùng trong `Fighter`** (gọi sau `nangCap`). Không dùng cho Actor cắt cảnh (đồ cầm tay bật/tắt sẽ bị gộp mất). `gopLuoi` (gộp theo khớp + chất liệu) giữ lại để so.
- `src/hieu-nang.js`: `DoKhung` đo khung/giây mỗi giây; dưới ngưỡng (30) 2 giây liền thì hạ bậc trần người 100 → 75 → 50 (quy mô đã giảm: trận lớn nhất tối đa 100).
- `tai.html` + `src/tai.js`: sân tối đa 100 lính, 4 cách vẽ (`?che=tho|gop|da|lod`, `?n=50|75|100`, `?tu=0` tắt tự hạ). `lod` = 60 người gần camera gộp cả người + người xa là khối hộp vẽ instancing (4 lệnh vẽ cho tất cả).
- `node test/tai.cjs [che]`: bảng đo (Chromium phần mềm, không GPU → khung/giây chỉ so tương đối; lệnh vẽ, tam giác là số thật).

| 200 người (đo trước khi giảm quy mô; 100 người ≈ một nửa) | lệnh vẽ | tam giác |
|---|---|---|
| thô | ~8.000 | 180k |
| gộp theo khớp | ~5.300 | 220k |
| gộp cả người | ~400 | 250–330k |
| gộp cả người + xa vẽ gộp | ~130 | ~110k |
