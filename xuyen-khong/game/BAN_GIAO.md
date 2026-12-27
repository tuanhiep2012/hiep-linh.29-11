# Bàn giao – mã game Bá Vương Xuyên Không

## Hiện có (GĐ 2): bản thử đánh nhau + chiêu đôi · khung AI đồng đội + trận chợ phiên (`?tran=cho-phien`) · trận hướng dẫn tỉ thí Khải (`?tran=ti-thi-khai`) · trận cứu Quân (`?tran=cuu-quan`) · cảnh 1.4 quán trà đá (`?canh=tra-da`) · đo FPS trong trận · cắt cảnh "Rời phố" · lái xe Đường 1
Mở `index.html` qua máy chủ tĩnh (vd. `python3 -m http.server` trong thư mục `xuyen-he/game/`). Không cần cài gì; Three.js r187 nằm trong `lib/`.

| File | Việc |
|---|---|
| `src/boot.js` | điểm vào: `?canh=<khoá>` cắt cảnh, `?duong=<khoá>` lái quãng đường, còn lại vào trận; `&auto=1` cho bot |
| `src/duong/drive.js` | máy chạy quãng đường: dựng đường từ tim đường + đồng lúa, xe Phong (ga/phanh/lái/phanh tay, xăng, độ bền, ra lề), đoàn xe bám hàng dọc, thủng săm → dắt bộ → vá, hết xăng → dắt tới trạm, trò chuyện không chặn tay lái (có lựa chọn 1/2), trạm dừng (minigame nhịp, đổi người ngồi sau Q), HUD đồng hồ kim, thanh tiến độ có mốc |
| `src/duong/canh-duong.js` | bối cảnh dày dọc đường (đồng bằng / đèo theo `canh`), dựng từ mô hình nhóm `ven` của Bộ vật dụng (`props.js`): `kho(id, opt, max)` gộp món theo chất liệu → InstancedMesh; tránh chỗ có mốc; mây, chim, khói bếp, bụi xe, nắng đổi màu theo quãng |
| `src/duong/*.js` | **mỗi quãng 1 file dữ liệu**: tim đường, đoàn xe, xăng/hao, mốc theo %, thoại; đăng ký ở `src/duong/index.js` |
| `src/main.js` | vòng lặp, điều khiển phím + cảm ứng, đợt lính, camera, chiêu đôi (U), âm thanh tổng hợp, móc `window.__xh` |
| `src/fighter.js` | lớp `Fighter`: mô hình tranh vẽ, trạng thái (idle, atk, hit, down, getup, block, dodge, grab, grabbed, thrown, spin, charge, cheer, out), tư thế nội suy mượt |
| `src/combat.js` | luật đánh GDD §4: công thức sát thương, đỡ / đỡ đẹp phản đòn, combo xen kẽ (đòn 5 +20%), túm–ném–gối, đẩy vào vật (+50% + ngã 2 giây), đá đổ bảng (40 sát thương), Lốc Xoáy, Song Sơn, Ăn ý |
| `src/ai.js` | lính (xếp lượt tối đa 3 đánh Phong, vòng ngoài đi ngang, lính khá biết đỡ, đội trưởng đá nặng), dân phe mình (giữ hàng quanh ki-ốt), người đi chợ (`aiCho`: chạy theo đường, địch sát bên thì kẹt ôm đầu) |
| `src/dong-doi.js` | **khung AI đồng đội chung**: 1 vòng suy nghĩ cho mọi bạn, khác nhau ở hồ sơ `HEROES[k].ai`; lệnh của Phong (`LENH`), gục nằm chờ + kéo dậy (`keoDay`), tài riêng (`TAI`: huc, flash, keo), chiêu đôi (`COMBO`: songson, kinhlup, khoanhkhac, gioloc) |
| `src/ui.js` | HUD GDD §13, số sát thương, dấu "!" của Khoa, cắt cảnh chiêu đôi, ra sân, bảng cuối, cần + 5 nút cảm ứng |
| `src/world.js` | dựng sân từ dữ liệu trận; bảng `VAT` các loại vật (phuy, phuy_do, xi_mang, thung_go, cot_dien, kiot, sap – đổ được, khung_thanh, xe_dung, thung_rac, day_phoi – trên cao không va chạm, bang) |
| `src/data.js` | chỉ số, ngoại hình, câu thoại (lấy từ `thiet-ke/nhan-vat/chars-data.js`), bậc địch, đòn |
| `src/tran/*.js` | **mỗi trận 1 file dữ liệu**: sân (cỡ, nền, trời, tường), vật `[loại, x, z, quay]`, đội, dân, cổng ra lính, đợt lính, chữ thắng/thua; đăng ký ở `src/tran/index.js` |
| `src/canh/play.js` | máy chạy cắt cảnh: đọc kịch bản, diễn viên + tư thế, xe, camera, trời, hộp thoại, nút Bỏ qua |
| `src/canh/bo-canh.js` | bộ cảnh dựng sẵn (`hem_pho`) + bảng trời (`suong`, `sang`, `chieu`, `dem`) |
| `src/canh/*.js` | **mỗi cảnh 1 file kịch bản**; đăng ký ở `src/canh/index.js` |
| `src/render/painted.js`, `lowpoly.js`, `props.js`, `chars-data.js` | bản sao từ `thiet-ke/nhan-vat/` và `thiet-ke/vat-dung/` – sửa ở đó rồi chép lại |

## Thêm trận mới (không sửa mã)
Trường thêm (tuỳ chọn) trong file trận: `phu` (dòng phụ dưới tên trận), `moTa` (HTML mô tả ở menu), `cho` (người đi chợ chạy qua sân), `doiThu: [[nhân vật, x, z]]` (nhân vật trong HEROES đánh phe địch, AI tay đôi `aiDoiThu`), `xem: [[x, z]]` (người đứng xem hò reo), `giaoHuu` (thua vẫn đi tiếp), `huongDan` (các bước dạy: `k` dam/da/do/ne/nang/that, `can`, `chu`, `khai` = cách đối thủ đánh dung/danh/thu/that, `noi`), `npc: [[khoá HEROES, x, z, hướng°]]` (người đứng trong trận không đánh, nép tường tới khi hết địch), `giatHang: { thoat: [x, z] }` (tên đầu đợt 1 ôm thùng chạy về lối thoát; hạ kịp = giữ được hàng, bảng cuối có dòng "Hàng của Quân"), `ket.loi: { thang, thua }` (câu cuối trận, để dành – bảng cuối trận không còn hiện thoại; cảnh thoại sau trận làm sau). `dot: []` khi chỉ có đối thủ. Nút "Đổi trận" ở menu xoay vòng mọi trận trong `src/tran/index.js`.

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
| `@cam <tên góc> [giây]` | góc đặt sẵn trong `goc: { tên: 'x,y,z nhin <đích> [giu]' }` của file cảnh; màn dọc tự lùi máy (≤1.8×, dừng trước tường), `giu` = không lùi |
| `@can <ai> [giây]` | máy tự tìm góc cận mặt: thử các hướng trước mặt, tia không xuyên tường/đầu người khác, người ngồi thì hạ máy ngang mặt |
| `@do <khoá> <số> …` | thêm đồ vào túi (khoá trong `DO` của `luu.js`) |
| `@cho <giây>` · `@chu <chữ>` · `@toi [giây]` · `@sang [giây]` | chờ, chữ lớn, tối / sáng màn |
| `@bo <việc> [tham số]` | việc riêng của bộ cảnh: `hem_pho` có `tv tat\|quangcao\|tin`, `giay hien\|an` (giấy giải toả trên cột điện) |

Lựa chọn (giống THOAI.md): dòng `▸ Chọn`, mỗi lựa chọn 1 dòng `- **"câu của Phong"** ⟨cờ: x⟩ QM +2 TT Khải +1`, dưới nó là thoại/lệnh của nhánh, kết bằng `▸ Hết`. Phong tự nói câu đã chọn; cờ/QM/TT lưu ở `localStorage['xk_luu'] = {co, qm, tt}` (`docLuu()` trong play.js); góc trái hiện "Quý mến vùng +2 · … · Ai đó sẽ nhớ điều này…". Bot chọn câu 1, `?chon=2` chọn câu 2 (`node test/canh.cjs <khoá> "" 2`). Bỏ qua cảnh = lấy lựa chọn 1.
Hỏi chuyện lấy tin: viết `▸ Hỏi` thay `▸ Chọn` – Phong hỏi lần lượt được mọi câu (câu đã hỏi gạch khỏi danh sách); **câu cuối là câu chốt**, luôn có, chọn là thôi hỏi. Mọi câu đã hỏi đều ghi cờ / QM; bỏ qua cảnh thì ghi tất cả. Đang dùng: `ba-sau`.

Nhân vật phụ chỉ có trong 1 cảnh (sinh viên, gã áo đen, giọng TV): khai trong file cảnh `phu: { id: { n, look? } }` – không có `look` thì chỉ là giọng. `@quay <ai> x,z` quay về một điểm. Tự động khi thoại: người nói gật nhẹ + đưa tay và quay đầu về người nghe, người trong bán kính 4.5 m quay đầu nhìn người nói; giọng không hình (TV) → mọi người nhìn thẳng. Màn dọc: fov tự mở để ngang ≥ 34°.

Thêm lệnh mới: thêm 1 dòng vào `LENH` trong `play.js`. Thêm bộ cảnh: thêm 1 hàm vào `BO` trong `bo-canh.js`.

## Viết quãng đường (không sửa mã)
Chép `src/duong/duong-1.js`. Mốc `{ at, loai }` theo phần quãng (0–1): `noi` (trò chuyện, id trong `noi`), `vat` (pano, xe chậm lại 6 giây), `cau` (sông + cầu + biển), `thung_sam` (`va`: chỗ vá), `tram` (quán, việc vặt, tiếp tế xăng), `co` (dây cờ). Lựa chọn: dòng `? câu Phong | Tên: câu đáp | TT +1`. Câu thêm cho bản thử đánh `[thử]` (không hiện trong game).

**Đường 2 (`duong-2.js`) – loại mốc mới:** `day` (đẩy ba gác: giữ E khi Hùng rồ ga, thoai + thoai_xong) · `vuot` (xe vượt mặt bên trái: `xe`, tuỳ chọn `ai:[id…]` người lái) · `mua` (mưa + trời tối + phanh trơn; mái lán cách `lan` m, E tấp vào → `thoai_lan`; bỏ qua 200 m thì tự tạnh, xe −12) · `lo` (đường lở nửa phải dài `dai` m: phải xuống dắt sát vách trái, lệch quá `mep` (mặc định −0.2) là làm lại; `thoai_xong`) · `sau` (`theo: {id: {thoai, tt, dat}}` – trò chuyện theo người ngồi sau xe Phong) · `betong` (từ đây tới đích đường bê tông + bia V) · `ruong` (ruộng bậc thang bên phải, tan sương) · `vat` có `chu:[dòng…]` = pano tự vẽ chữ. Quãng: `canh:'nui'` (vách đá trái, cọc tiêu, thông, núi xa), `ngoi_sau:[id…]` (Q ở trạm xoay vòng người ngồi sau, người cũ về chỗ người mới – cả ghế lái ba gác), `noi.*.co` (chỉ nói khi có cờ), `noi.*.dat` (ghi cờ). Trạm: `viec`/`viec2` (minigame nhịp, `giua` thoại giữa), `sua_phanh`, `qm_can` + `du`/`thieu` + `tui_du`/`tui_thieu` + `sau`, `tui` (thêm túi đồ), `bien` (chữ biển). Hết quãng: cộng TT theo tên + cờ + túi đồ vào `xk_luu`.

## Thêm đồng đội mới (khung AI chung, `src/dong-doi.js`)
1. Thêm vào `HEROES` trong `data.js`: `st`, `look`, `lines`, `combo: { id, n, d }` và hồ sơ `ai`:
   `vitri` truoc | sau | xa (giữ 5–6 m, bị áp sát thì chạy) | ngoai (lượn ra sau lưng địch) · `chon` dong | gan | nga · `ne` (0–1) · `nhip: [giây, +ngẫu nhiên]` · `tai`.
2. Tài riêng mới: thêm 1 mục vào `TAI` – `thu(f, G, địch)` trả `true` nếu ra tay (tự đặt `f.taiCd`); việc kéo dài thì đặt `f.job = { loai }` và viết `lam(f, G, dt)`.
3. Chiêu đôi mới: thêm 1 hàm vào `COMBO` – `id(P, m, G, { aim })`.
4. `npm run check -- --no-bot` báo nếu thiếu hồ sơ `ai`, tài hoặc chiêu đôi.

| Bạn | Hồ sơ | Tài riêng | Chiêu đôi (U) |
|---|---|---|---|
| Khải | trước · chỗ đông | **huc**: ≥ 3 địch trong 4 m → húc vai (7 giây/lần); địch đỡ thì đá nặng phá thế | Song Sơn |
| Khoa | sau · địch nằm | (dấu "!" báo đánh lén, trong `main.js`) | Kính Lúp |
| Mai | xa · gần nhất | **flash**: ≥ 3 địch trong nón 6 m ±40° → choáng 1,2 giây (8 giây/lần) | Khoảnh Khắc: địch chậm còn 30% trong 3 giây, Phong vẫn nhanh; tự chụp 1 tấm → bảng cuối trận như trang nhật ký |
| Sơn (khách, trận chợ phiên) | giữ khu 6 m quanh chỗ đứng (`giu`), không nhận lệnh, không chiêu đôi (`khach`) | **quat**: tóm địch sát bên, 0,35 giây sau quật vào sạp gần hoặc đám địch | – |
| Vy | vòng ngoài · gần nhất | **keo**: chạy tới kéo bạn gục dậy (1 giây), đưa người đi chợ bị kẹt ra | Gió Lốc: cả đoàn đi nhanh ×1,5 trong 8 giây |

**Lệnh (phím O / nút Lệnh, xoay vòng):** Theo tôi (vùng 8 m quanh Phong, mặc định) · Xông lên (15 m) · Giữ chỗ (4 m quanh chỗ đứng lúc ra lệnh).
**Gục:** đồng đội hết máu nằm tại chỗ, không mất hẳn; Vy chạy tới, hoặc Phong giữ E (nút Kéo dậy) cạnh người gục 1,5 giây → dậy với 30% máu.
**Người đi chợ** (`cho` trong file trận: `moi`, `cung`, `tong`, `duong`): phe `dan`, không mất máu; Phong đánh trúng → "ĐỪNG ĐÁNH DÂN!" và tính vào bảng cuối.

## Bot thử
`npm run check` – soát dữ liệu mọi trận + bot đánh từng trận, in 1 dòng/trận. `node test/bot.cjs <khoá> <thư mục ảnh>` – chạy 1 trận có log và ảnh. Bot vào trận, bật bất tử, đánh hết 3 đợt, thử túm–ném, đá đổ bảng, chiêu đôi, Nộ; in trạng thái, ảnh `xk_fight.png`, `xk_cut.png`, `xk_end.png` và lỗi console.

`node test/duong.cjs <khoá> <thư mục ảnh>` – bot lái hết quãng (tự bám đường, xử lý vá xe, trạm, minigame).

`node test/canh.cjs <khoá> <thư mục ảnh>` – chạy 1 cảnh nhanh x6, chụp mỗi người nói + lúc hiện chữ.

`window.__xh`: `start()`, `skipIntro()`, `snap()`, `keys.down(code)` / `keys.up(code)`, `fill()` (đầy Nộ + Ăn ý), `fillOne(k)`, `gucThu(k)` (cho 1 bạn gục), `god()`. Bot còn thử: cho bạn gục rồi chạy tới giữ E, đổi lệnh, chiêu Khoảnh Khắc ra ảnh (nếu có Mai).

## Chưa làm (các bản thử sau)
Nóng máy, mưa, đường lở; lưu game; hồi tưởng (lọc vàng), ảnh mặt chụp từ mô hình cho hộp thoại, đo 100 người trên điện thoại, tài riêng Sơn (tóm và quật), Quý mến khi đánh trúng dân.

## Chiêu võ + xưởng võ
- `src/vo/rig.js`: `nangCap(rig)` tách rig painted thành 15 khớp (hông, ngực, đầu, vai/khuỷu/cổ tay ×2, đùi/gối/cổ chân ×2) mà không xê dịch lưới; `layTuThe(chiêu, t)` nội suy Catmull-Rom (kiểu nối: mượt / bật / thẳng / giữ), kẹp theo giới hạn khớp `TRUC`; `doiGio` co giãn chiêu theo wind/act/rec của đòn; `guong` đổi tay.
- File chiêu `src/vo/chieu/<khoá>.js`: `{ ten, mon, giu?, moc:{vung,trung,het}, khung:[{ t, kieu?, p:{ khớp:[gập,xoay,nghiêng] độ, goc:[cao m, tiến m, ngả độ] } }] }`. Khớp bỏ trống = thế thủ `THE_THU`.
- Gắn: `MOVES.p1.vo = 'dam-thang'` (+ `guong:'tay'`), tư thế không phải đòn: `VO_THE.block`. Đòn không có `vo` dùng tư thế cũ trong `fighter.js`.
- `xuong.html` (+ `src/vo/xuong.js`): chọn khớp, thanh trượt, dòng thời gian, mốc, vệt đường đi nắm đấm/bàn chân, bao cát ở tầm 1,35 m. Lưu nháp ở localStorage `xk_vo_nhap`; "Thử trong trận" ghi `xk_vo` + `xk_vo_gan` rồi mở `index.html?vo=thu`. "Chép mã" xuất đúng định dạng file chiêu.
- `san-tap.html` (+ `src/san-tap/`): **Sân tập một ngũ** – bản thử cơ chế trận (GDD §2–4, §8), viết riêng, chưa nối vào động cơ trận.
  - `the-gioi.js`: bãi tập Vạn Kiếp (bãi dốc xuống sông, dải bùn, bãi cọc, bến, cột đo nước), `NUOC.y` (ròng −1.3 → lớn 0.02), `diaHinh(x,z)` → độ sâu, hệ số tốc độ, chặn lội sâu.
  - `quan.js`: lính = painted + `macDo` gộp `gopDa` (vũ khí để riêng để đổi được); hồ sơ vũ khí `VKP` (tầm, kiểu chém/đâm/đập, nhịp lấy đà·ra đòn·thu); trạng thái tudo/vung/do/ne/trung/cho/nga/ra/ho; `nhanDon` tính giáp, sau lưng ×1,5, hàng khiên, khắc chế, gạt (đỡ trong 0,2 s trước đòn); sự kiện `nghe/phat`.
  - `ngu.js`: ngũ (lệnh theo/giu/xong/rut/tien/xung, 6 đội hình, sĩ khí, cờ rời), `aiLinh` (lượt đánh: tối đa 2 người cùng đánh một người; giữ hàng; bắn), `aiKy` (phi xuyên ngũ, quật ngã; gặp mũi giáo / đỡ thì ngã ngựa).
  - `bai.js`: 4 bài (bài 4 Mũi xuyên: thanh khe hở `G.khe` tăng khi hàng ta giáp hàng giặc / kỵ ta quật / hạ đội trưởng; khe mở 18 s rồi khép, `G.veBuoc(0)`; cận vệ, đấu tướng `VONG` trong ngu.js (E sát tướng), cờ tiết chế `G.coChe` chém/ném đổ; `G.toanCanh(p, chữ, câu)` cắt cảnh toàn cảnh). Trước là 3 bài (dữ liệu: `dung`, `buoc[{loi, vao, kiem|dem, tienDo}]`, `capNhat`).
  - Chuỗi đòn / kết đòn / chiêu / phản (quan.js): `NHIP`, `KET_DON`, `KET_TEN`, `CHIEU` + `chieu(u)` (phím R, `GIA_CHIEU` 50); đòn mang `atk.da/ra` (tư thế), `atk.moc` (nhiều nhát), `atk.m` = {satK, truK, lao, xoay, nhay, quanh, aoe, mot, mot1, nga, ngaCuoi, choangCuoi, theo, xenKe, dayK, ban}; bấm sớm nhớ ở `u.dem` (chỉ Phong); `u.chuoi/chuoiT`, `u.phanT/phanDich`; sự kiện 'ket', 'chieu'.
  - Thuyết minh chỉ số: `TIEN.moTaChiSo(k, phong)` (k = mau/the/tru/khi, số liệu theo điểm cộng và nết); HUD bấm tên chỉ số mở `#csPop` và dừng trận (`xemCS`); trang Nhân vật có mục "Bốn chỉ số". Khí cộng qua `themKhi(u, n)` (quan.js) để mọi nguồn nhân hệ số nạp `u.khiK`.
  - Đao Sát Thát = `LAM_VK.daoTamKhi` (`lamDaoTamKhi` trong trang-phuc.js: lưỡi lưới liền + ống khảm vàng/bạc, vật liệu Phong bóng `DAO_MAT`), hồ sơ `VKP.daoTamKhi` (tay ngắn); nết `tamKhi` trong tien.js (`tamKhi()` đếm theo lần ra đòn, `sangTam()` vệt sáng trên lưỡi, bị trúng thì về 0). Bản lưu cũ `satThat` tự đổi sang `tamKhi`.
  - `anh-do.js`: ảnh vật phẩm chụp từ mô hình 3D (renderer riêng 160 px, đệm theo khoá): `anhVK(vk)` từ `LAM_VK`, `anhGiap(mac)` mặc lên người Phong, `anhVat(k)` mô hình nhỏ cho vật phẩm / vật liệu (`VAT`); `Bup` = Phong 3D xoay được ở trang Trang bị (`mac({vk, lung, giapMac})`); cần `datLookPhong(look)`. quan.js: `dungHinh()` (dựng hình dùng chung với `taoQuan`), `tuTheDung(vk)`.
  - `khon.js`: giặc khôn – `DO_KHO` (dễ/vừa/khó, lưu `xk_dokho`), `apDoKho(u)` khi sinh giặc, `khonCan` (vây, đánh lén 'len', giả đòn `giaDon`, đổi nhịp, phá đỡ, kiểu theo `kieuCua`), `khonBan` (cung chờ lúc bận, chạy giãn), `khonCapNhat` (đội trưởng hô vây 'ho-lenh', Khí tướng); `u.ngoan` = lính tập không khôn. Bài 5 Đấu loạn; `G.banner(to, nho)` băng rôn đợt.
  - Cảm giác đòn (`san-tap.js` khối `DON`): khựng hình `khung()`, rung máy `rung()`, chậm hình `cham()` (gạt, hạ đội trưởng/tướng/tên cuối), vệt chém `vet()`, đếm liên hoàn (từ đòn 3: +2 Khí), rung điện thoại, âm `trungN`/`ha` theo khoảng cách; quan.js: văng lùi `day()` + `u.day`, nháy sáng `u.sang` trên vật liệu gộp `u.daMat`.
  - `tien.js`: tiến độ giữ qua các bài (`xk_sttien`): cấp (trần 8, nới 15), điểm cộng, nết cấp 5/10/15, thuần thục 5 nhóm (qua Thạo cần thầy = đạt bài), đồ 5 bậc `BAC` có độ bền, bảng rơi cố định `BANG_ROI` theo `u.loai`, vật phẩm + 4 ô nhanh, lò rèn (sửa, Thường→Tốt), chợ, nộp kho Quân khí, sổ bảo khí; gắn vào trận qua móc `u.satFn` / `u.giapFn` / `theMax` / `gatCua` / `khiK` / `chanVung` / `mienThe` trong quan.js.
  - `san-tap.js`: điều khiển, camera, vòng lệnh (chậm 1/4), đạn (tên, đá ném trúng cờ), HUD, giữ bến, kết quả (lưu `xk_santap`). `window.__toc` tua nhanh, `window.__botStep` cho bot.
  - Thử: `node test/san-tap-bot.cjs [0|1|2|all] [thư mục ảnh]` (cần server cổng 8765).
- `nhan-vat.html` (+ `src/xuong-nv.js`): **Xưởng nhân vật** thời Trần. Ghép từ 55 nhân vật Xuyên Hè / 24 người giống hệt / lính mẫu, chỉnh áo, áo ngoài, vạt, quần, váy, đai, đầu, giáp, chân, Sát Thát, tóc, da, dáng, vũ khí tay + lưng; thử Đứng / Thế thủ / Chạy / Cưỡi ngựa / chiêu ở `VO`; đổi thời bằng nước loang (2 bảng màu); chụp chân dung / toàn thân / nhóm; lưu `xk_nv`, xuất mã `NHAN_VAT_TRAN`. Cảnh bến sông: cọc có vạch rêu, nước lên xuống, thuyền mắc cạn khi nước ròng.
- `src/ngua.js`: ngựa có khớp (Trần / Nguyên), yên cương, khăn yên, giáp ngựa; `lamNgua(kieu, giap)` → `{ g, cho, anim(t, "dung"|"phi"), S }` – người cưỡi gắn vào `cho`, chia lại tỉ lệ `1/S`.
- `src/trang-phuc.js`: bảng màu `PALETTE_TRAN` (gốm hoa nâu + sơn son, 32 màu), bộ đồ `PHE`, người giống `GIONG`, `mauTran(look, D)` (đổi đồ hè thành áo cánh, giữ mặt), `macDo(rig, look, D)` (khăn/mũ, vạt, đai, giáp vảy, ủng, chữ Sát Thát, vũ khí), `ganVK` (gắn vào `coTayP` / `coTayT` / lưng), `bamCan(rig)` (vũ khí hai tay xoay cho cán đi qua nắm tay trái – gọi sau mỗi lần đặt tư thế), `lamNgua()`. Không sửa painted.js.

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

## Đo máy trong trận
Góc phải trên (dưới bản đồ nhỏ) hiện FPS từng giây (xanh ≥ 50, vàng 30–50, đỏ < 30). Cuối trận, mục "Máy bạn": FPS trung bình / thấp nhất (bỏ giây đầu), số người đông nhất trên sân, mức đồ hoạ và tỉ lệ điểm ảnh, số lệnh vẽ trung bình, cỡ màn, tên GPU. Người chơi chụp màn hình mục này gửi về để chốt quy mô cho điện thoại. `snap().may` trả cùng số liệu cho bot.

## Điện thoại: màn ngang
`src/ngang.js` (script thường, nạp đầu `index.html`): máy cảm ứng chạm lần đầu → xin toàn màn hình + khoá ngang; không khoá được mà cầm dọc → class `html.xoay` xoay cả trang 90°, `innerWidth/innerHeight` trả số đã đổi chiều, cần điều khiển đổi trục theo `window.__xoay()`. CSS trong chế độ xoay dùng % thay vw/vh (cuối `style.css`).

## Bản đồ đi bộ (phố, làng…) – `?pho=<khoá>`
- Dữ liệu: `src/pho/<khoá>.js`, đăng ký ở `src/pho/index.js`; động cơ `src/pho/walk.js` (dùng lại bộ cảnh `bo-canh.js` với `{ pho: true }`, diễn viên `Actor`, hộp thoại `dialogUI` của cắt cảnh).
- Trường: `dat` (vùng đi được: hình chữ nhật [x0,z0,x1,z1], vùng chạm nhau = có lối; mũi tên chỉ đường tự tìm lối qua các vùng), `chan` (vật chắn tròn [x,z,r]), `chanHop` (vật chắn chữ nhật [x0,z0,x1,z1]), `diem` (điểm theo thứ tự: `{id, ten, o, x, z, mo:'tran=…'|'canh=…'|'duong=…'}` hoặc việc vặt `viec: {ten, truoc:[[người, câu, cử chỉ?]], cho:[{x, z, ten, giu: giây, ve:{loai:'giay'|'kinh', p:[x,y,z], ry, s}}], sau, do:[đồ], goi}` – nhận ở điểm → giữ E ở từng chỗ (vòng xanh) → quay lại báo xong → nhận đồ; lưu `xk_luu.viec`, đồ vào `xk_luu.do`), `vat` (chỗ xem, tạm "sắp có"), `phu` (người riêng của bản đồ), `nguoi` (`{id, x, z, h, noi:[câu], sau:{điểm:[câu]}, den:'điểm' (chỉ có trước), khi:'điểm' (chỉ có sau), ngoi}`), `qua` (đường đi của người qua lại), `xe` (xe máy chạy đường lớn [loại, làn z]).
- Điểm tiếp theo: vòng vàng + cột sáng; điểm đã xong: vòng mờ (vào lại được). E / nút "Nói Vào": nói chuyện (mỗi lần 1 câu, lần lượt) hoặc vào điểm.
- Tiến độ: `src/luu.js` – `xk_luu.pho`. Trận/cảnh/đường mở từ phố mang `?ve=pho&diem=<id>`; xong (trận: thắng hoặc giao hữu) thì ghi điểm và hiện nút "Về phố ▶" (quay về đứng cạnh điểm vừa xong, `&tu=<id>`).
- Nhà nằm giữa máy và Phong tự ẩn. Bot: `node test/pho.cjs [khoá]` (đi theo mũi tên tới từng điểm, nói chuyện, thử tường); `npm run check` có chạy.

## Thoại trong trận (`T.thoai`)
`thoai: { truoc: [dòng…], sau: { thang, thua, matHang } }` trong file trận. Dòng = `[ai, câu, cử chỉ?]`; `ai` là khoá HEROES có trong trận (phong, khai, quan…), `xem1`/`xem2` (người xem thứ 1/2), `dich` (tên ôm hàng / tên địch đầu). `{ chon: [{ noi, co, qm, tt, sau }] }` = lựa chọn (Phong tự nói câu đã chọn, lưu `xk_luu`); `{ co: [...] }` = chỉ ghi cờ.
`truoc` chạy sau thẻ giới thiệu, khi địch đã đứng sẵn; `sau.thang` chạy sau khi hạ hết (thêm `matHang` lên đầu nếu để mất hàng); `sau.thua` chạy sau khi Phong gục. Máy cận người nói, người nói quay về Phong. `check.cjs` soát `ai` có trong trận; bot đặt `__xh.G.tuThoai = true` để tự qua thoại.

## Túi đồ (`xk_luu.tui`)
Danh mục ở `DO` trong `src/luu.js` (`{ten, icon, mo}`); `themDo(L, {khoá: số})`, `dungDo(khoá)`. Việc vặt trên phố trả đồ bằng `viec.do: { banh_mi: 2 }` (check.cjs soát khoá có trong `DO`).
- Phố: dải ô góc phải (`#phoTui`), bấm ô xem mô tả, phím I mở/đóng.
- Trận: phím H / nút 🥖 (`#bAn`, chỉ hiện khi có bánh) – đứng ăn 1 giây, hồi 40% máu; bị đánh trúng thì bỏ dở, không mất bánh.
- Cảnh: dòng kịch bản bắt đầu `?khoá ` chỉ chạy khi có đồ / cờ đó, `?!khoá ` khi không có (vd. `?!bugi @no wave tit` ở roi-pho).

## Làng Bến Đò (chặng 1)
- Bộ cảnh `lang_ben_do` (bo-canh.js): đường đất dọc x ở z = 0, lõi làng phía bắc (đình, quán chè Bà Sáu, tiệm ông Bảy, nhà ông ngoại Khoa + kho thóc), gốc gạo (−32.8, 3.6), đồng lúa phía nam, bãi bồi + lều Đất Vàng (x 12–26, z 9–34), sông x > 26, cột mốc "BẾN ĐÒ" (24.6, 2.2).
- Cảnh: `den-lang`, `gap-khoa` (Khoa nhập đoàn), `ba-sau` (lựa chọn 3 câu). Bản đồ đi bộ `?pho=ben-do`.
- Bản đồ đi bộ thêm: điểm `tudong` (vào bản đồ là chạy ngay), `sang: '<khoá phố>'` (xong điểm thì về bản đồ khác: Đường 1 → ben-do), `dung` (xe/đồ dựng theo cờ `khi`/`den`), `het` (chữ khi xong hết điểm), `xe: [[mẫu, z, hướng ±1]]` + `xeX`, `xeV`, `thuTuong` (bot thử tường). Việc vặt có thêm loại `bao` (bao thóc → chỗ xếp `den`) và `xa` (vũng xăng loang).
- **Phần giữa** (điểm `hung-cay` → `chuong-trau` → `lua-vit` → `giu-quan` trong `ben-do.js`):
  - Cảnh `hung-cay` (ruộng bùn −6.4, 20.2); trận `chuong-trau` (cát, bờ tre, chuồng + trâu, 6 lính; Hùng, Khoa trong đội); trận `giu-quan` (đêm, chõng tre, Bà Sáu đứng xem, Ba Sẹo dẫn đợt 1).
  - Nhân vật mới trong `HEROES`: `hung` (tài `quat` – tóm, kéo lê quật), `dai` (tài mới `khien` trong `TAI`: địch sắp đánh trúng Phong → lao vào đỡ thay), `basau` (khách, không đánh).
  - `TIERS.baseo`: tay chân có tên – bậc địch có `look` riêng thì `linhLook` dùng luôn look đó; thoại `dich` ưu tiên địch có tên.
  - Vật mới trong `VAT`: `chuong`, `trau`, `chong`, `rom`. Sân `tuong: 'tre'` = bờ tre thay tường tôn.
- **Thoại trận thêm mục** (trong `truoc` / `sau.*`): `{ neu: { qm, co }, ds: [...] }` chỉ chạy khi đủ QM / có cờ; `{ bao: 'CHỮ LỚN' }`; `{ qm, co, tt }` ghi điểm/cờ không cần lựa chọn; `thoai.ten = { ai: 'Tên hiện' }` đặt tên cho người nói (vd. `dich` → Ba Sẹo, `lanh` → Anh Lành chỉ có giọng).
- **Việc vặt lùa vịt** `viec.vit = { n, giay, vung, chuong, sinh, thieu, bo }` (thay cho `cho`): vịt chạy tránh Phong (hơi xuôi về cửa chuồng), đi thành đàn, vào chuồng chỉ qua cửa phía đông (cạnh x1). Mũi tên chỉ chỗ đứng sau nhóm vịt xa chuồng nhất. Hết giờ hoặc đủ con → báo xong; thiếu con thì `thieu` thay `bo` câu đầu của `sau`. Bot (`auto`) chỉ có 40 giây; `pho.cjs` in số vịt vào chuồng.
- **Phần cuối** (điểm `bai-boi` → `do-ngang` (chỉ khi có cờ `hoc_do_ngang`: điểm có `neuCo`) → `ong-bay` → `cai-luc` → `bo-song`):
  - Trận `bai-boi` (25 địch, bậc `trai` không mặc áo Đất Vàng), Tèo đứng trong `npc` rồi vào trận ở đợt có `ra: 'teo'` (bỏ người đứng, sinh địch bậc `teo` tại chỗ).
  - Đòn `MOVES.quet` (Đò Ngang: 180°, tầm 2,4 m, đỡ được, lùi ra sau mà tránh). Địch có `TIERS.*.quet` tự dùng; đối thủ tay đôi có cách đánh `quet` (học chiêu). Phong có cờ `chieu_do_ngang`: đá nặng khi ≥ 2 địch trong 2,4 m → quét.
  - Trận `do-ngang`: `huongDan` 1 bước có `xong: true` → đủ số lần là thắng (`G.hdXong`).
  - Trận `cai-luc`: `TIERS.cailuc.pha2 = { linh, noi, bao }` – còn ≤ 50% máu: hô, gọi thêm lính, cứ `bao` giây quăng bao xi măng (vòng đỏ 1,2 giây) vào chỗ Phong; `T.pha2Noi = [ai, câu]` câu phụ sau 2,8 giây. Thoại có thể dùng khoá bậc địch làm người nói (`cailuc`).
  - Địch `heavy` (đội trưởng, Ba Sẹo, Tèo, Cai Lực) là `f.trum`: giáp đòn nhẹ, không túm được, thanh máu trùm.
  - Cảnh: lệnh mới `@do <khoá> <số> …` thêm đồ vào túi (ong-bay: `do_nghe`, `bugi`, `sam`; bo-song: `nap_ong_kinh`, `anh_so_cham_cong`).
- **Kết chặng** (điểm `cam-trai` → `cuoc-goi` (tudong) → `roi-lang`): bộ cảnh mới `van_phong` (văn phòng đêm, cửa kính ở z = −3); `lang_ben_do` có `@bo lua x,z` (lửa trại) / `@bo lua tat`. Lệnh cảnh mới `@mau vang|thuong` (ảnh ngả vàng cho hồi tưởng). Lựa chọn trong cảnh viết trong ngoặc `"(ngồi cạnh Khải)"` = hành động, Phong không nói câu đó.
- Túi đồ: `xoi` (Xôi Bà Sáu – phím H khi hết bánh mì, cả đoàn trừ bạn gục hồi 25%), `can_xang`.
- Chồng bao xi măng (`VAT.xi_mang` có `xm`): trùm (`f.trum`) bị đánh văng vào (tốc ≥ 1,1) → bao đổ đè: −12% máu, nằm 3 giây, mỗi chồng 1 lần.


## Bản Mây (chặng 2, phần đầu) – `?pho=ban-may`
- Bộ cảnh `ban_may` (bo-canh.js, trời `nui`): đường bê tông z = 0, ruộng bậc thang phía nam, nhà sàn phía bắc, điểm trường (17, −9), thác (−26, −23), đồi đông (x 24–40) có suối, chuồng dê, cầu treo x ≈ 48, đồi chè + kho chè xa.
- Điểm: `dua-deo` (?duong=dua-deo) → `tay-doi-sam` (neuCo thang_dua_sam) → `gap-mai` → `bao-thac` → `thac-do` (trận học chiêu) → `vy-truong` → `tim-tre` (việc: 6 đứa trẻ, `ve.loai:'tre'`, chạy Shift trong 3,5 m là bé sợ, mất tiến độ) → `vy-lop` (cờ vy_nhap_doan, mai_nhap_doan, QM +10). Điểm phụ `thach-dua` (`phu: 1`, neuCo thua_sam, khongCo thang_dua_sam): luôn mở, đua lại bao lần cũng được.
- Điểm có thêm `khongCo` (ẩn khi có cờ) và `phu` (ngoài mạch chính, luôn hiện vòng mờ khi đủ điều kiện).
- **Đua (`duong` có `dua`)**: `dua.doi: [[id, xe, bonus]…]` (người đầu = đối thủ chính), `cua` (càng lớn cua càng phải chậm), `vmax` (Wave khi đua), `tran` (trần tốc đối thủ), `mo`/`thang`/`thua` (thoại), `ket_thang`/`ket_thua`. Vào cua nhanh hơn giới hạn + 1,2 m/s mà vẫn ga → văng vách (tốc × 0,45, xe −4). Thắng: cờ thang_dua_sam; thua: thua_sam.
- **Đòn mới**: Thác Đổ (`MOVES.thacdo`) – giữ K ≥ 0,8 s (hiện "THẢ!") rồi thả; có khi cờ chieu_thac_do hoặc trận có bước `k:'thacdo'`. Đối thủ `cach:'xoay'` (Sấm): đá xoay 3 nhịp, đỡ nhịp 3 → ngã 1,8 s. `doiThu: [key, x, z, cach]`. Vật mới `da`, `thong`; nền `co`; tường `da`.
- Lệnh cảnh mới `@co <cờ…> [qm=10]`.

## Bản Mây phần sau (chợ phiên → rời bản)
- Điểm tiếp theo trên `ban-may`: `ly-ba` → `dieu-tra` (việc: 4 người, `ve.loai:'hoi'` = người đứng hỏi chuyện) → `son-ban` → `cho-phien` → `dung-sap` (việc: `ve.loai:'sap'`, việc có `qm`, `co`) → `ba-me` → `nha-ly-ba` → `apao-theo` → `gia-lu` → `giu-cau` → `kho-che` → `hac-sa` → `ruot-xe` → `chi-ban-kho` → `do-oan` → `dem-doi-che` → `roi-ban-may`. Phụ: `anh-seo` → `chan-duong` → `ban-cao` (cờ vac_xin_ban_cao).
- **Trận – đội theo cờ**: `doiCo: [[khoá, cờ, x, z]]` – bạn đã nhập đoàn (vy_nhap_doan, mai_nhap_doan, apao_nhap_doan) tự vào đội.
- **Đợt theo cờ / viện binh**: đợt `{ chon: [{ co, …đợt }, { …mặc định }] }`; trong đợt `vao: [[khoá, x, z]]` (vào đội ta giữa trận), `noi: [khoá|tên, câu]`. Check soát bản mặc định.
- Tài mới `de` (A Páo: nhảy đè địch trong 1,8–5 m). Nhân vật mới: `apao`, `tnbc` (thanh niên Bản Cao, khách), trùm `hacsa` (pha 2 quăng bao). Vật mới: `bao_che` (đổ đè trùm), `gia_che`, `cau` (mặt cầu treo, không chắn).
- **Rượt (`dua.ruot`)**: `{ dau, xa, cham, lo, co, thay, banner }` – đối thủ đầu là xe tải (id null, xe 'xetai'), xa quá `xa` thì xe tải chậm chờ; qua `lo` mà đang bám sát thì chạy `thay` + ghi `co`. Kết cục cố định (`thang`, `ket_ten`). Quãng `ruot-xe`.

## Chặng 3 – Bãi Gió phần đầu (Đường 3 → cầu cảng)
- **Đường 3** (`src/duong/duong-3.js`, `bien: .34` = từ 34% quãng là bờ biển): mốc mới `phanh` (phanh nóng: giữ E dội nước ở máng, `mang`), `het_cat` (hết xăng trên cát: dắt bộ, Vy chạy đi lấy xăng `cho` giây, đổ `xang`), `gio` (gió ngang từ biển: `dai`, `luc`), `tram.bom` (trụ bơm), `tram.xang_day`. Cảnh ven biển trong `canh-duong.js` (phi lao, đụn cát, ruộng muối, thuyền) + 5 món `ven` mới.
- Bộ cảnh `bai_gio` (biển phía +z, đường z = −6, đê kè, bến cá, resort, trạm y tế, cầu cảng x = −30); `@bo lo va` = vá lỗ thủng thuyền ông Năm. Trời mới `bien`, `hoanghon`. Tư thế cảnh mới `@lam <ai> chup`.
- Bản đồ đi bộ `bai-gio`: den-bien → de-ke → minh-resort → na-ben → tay-doi-na → va-thuyen (việc) → ra-khoi → cau-cang; phụ (sau thang_na): dong-rut (việc, `ve.loai:'tre'` = thằng Bin) → tram-y-te. `PHU=1 node test/pho.cjs <khoá>` thử cả điểm phụ; `TU=<điểm>` bắt đầu từ điểm đó, `SO=<n>` chỉ thử n điểm. Việc vặt (`viec`) đặt ở điểm phụ cũng nhận được (mỗi lúc 1 việc).
- **Trận – bãi cát** `cat: { cham, uot }`: cát khô (x < uot) nhân tốc độ `cham`, cát ướt phía đông không; `HEROES.*.cat = true` quen cát (Na). **Triều lên** `trieu: { toi, giay }`: mép nước tiến từ tường đông vào tới x = toi (sân hẹp dần, `G.world.xMax`). Biển vẽ ngoài tường đông khi có `cat`/`trieu` (nên kèm `san.moDong`).
- **Đợt**: `hoi` (hồi % máu cả đoàn khi đợt vào), `thoai` (thoại giữa trận, dừng đánh – như `thoai.truoc`). `npc` có bậc trong TIERS (Tèo, Cường Mập) đứng xem không nép, vào trận bằng `ra`.
- **Trùm lao thân** `TIERS.*.huc` (Cường Mập): gồng 0,7 s chữ "LAO THÂN!" rồi lao thẳng.
- Tài mới: `trao` (Long Trảo – ≥ 2 địch trong 2,6 m ngã), `uot` (Hải ×1,5 sát nước, `f.uotMul`), `danhdau` (Minh đánh dấu trùm). `ai.chon: 'manh'` = tự tìm địch mạnh nhất (Long).
- Nhân vật mới trong HEROES: `minh`, `hai`, `long`, `na` (cat), `anhemlong`, `ongnam`, `cuong` (khách, đứng xem); bậc `cuong`, `donben`. Đồ mới `ca_kho`.
- Cờ: den_bien, de_ke, minh_nhap_doan, biet_anh_goc, gap_na, thang_na, va_thuyen, hai_nhap_doan, sua_thuyen, keo_bin, giay_dong_rut, cuu_be_bin, long_nhap_doan, thang_cau_cang, khai_nghi_long.

## Chặng 3 – Bãi Gió phần sau (Sáu Lò → rời Bãi Gió)
- Bản đồ `bai-gio` nối tiếp sau cau-cang: sau-lo (cảnh) → điều tra (việc 4 chỗ: Cô Út đổ bánh, phơi lưới, hỏi Bin hoặc bé gái bán ốc – 2 biến thể `dieu-tra` / `dieu-tra-2` theo cờ `cuu_be_bin`, Minh mở ngăn kéo sổ) → vua-ca (trận) → duc → ba-tu (trận) → may-chu → don-dep (tự chạy) → gap-tung → dem-bai-bien → roi-bai-gio. Phụ: `ra-khoi-sang` (kéo lưới 3 chỗ → Cá khô ×2).
- Bộ cảnh `bai_gio` thêm: vựa cá Sáu Lò (cửa (−37, −8.6), sân ướt), trụ sở công an xã (cửa (46, −13.5), cột cờ (40.5, −12)), lửa trại (−22, 8) – `@bo lua bat|tat`.
- **Sàn ướt cả sân** `T.uot: true`: lớp nước bóng trên nền, Hải (tài `uot`) ×1,5 ở mọi chỗ.
- **Vật mới**: `thung_da` (thùng cá ướp đá – như bao xi măng, đẩy trùm vào thì đổ đè), `gian_giao` (đá đổ như bảng), `ho_boi` (hồ bơi cạn, chỉ để nhìn), `ghe_banh`.
- **Cận vệ đỡ đòn** `TIERS.*.canVe = '<bậc>'`: còn địch bậc đó sống thì trùm chỉ ăn 15% sát thương (chữ "CẬN VỆ ĐỠ!").
- **Trận nhiều pha** `T.pha = [{ hp, ai, line, san, vat, doi, trum, cong, linh, tt, thoai }]`: trùm (bậc `ai`) bị giữ ở mốc `hp` × máu tối đa; chạm mốc → dừng, chữ `line`, dựng lại sân (`buildWorld` giờ dựng vào 1 nhóm `G.world.root`, bỏ được), xếp đội ta theo `doi`, trùm về `trum`, thêm lính `linh`, đổi cách đánh trùm (`tt`: `quet`, `huc`…), rồi thoại `thoai`. Máu cả đoàn giữ nguyên. Đánh lại thì về sân đầu. Lưu ý: trùm vào thẳng đợt 1 thì ghi bậc trong `dot` (vd. `batu: 1`), không dùng `ra` ở đợt đầu (npc chưa có lúc đợt 1 sinh).
- **Đổi đồ** (không tiền) `nguoi.doi: [{ can: { món: số }, ra: { món: số }, noi, lan, qm }]`: nói chuyện mà đủ đồ thì đổi luôn món đầu tiên đổi được; `lan` = số lần tối đa (đếm ở `xk_luu.doi`). Ở Bãi Gió: ông Năm (chè → cá khô), chị bán cá khô (chè → cá khô), Cô Út (xôi → bánh căn), bà bán cá (chè → cá tươi).
- Nhân vật mới: HEROES `saulo`, `batu` (khách); TIERS `saulo`, `donvua`, `batu` (canVe), `canve`, `baove`. Đồ mới: `banh_can`, `gao_ben`, `anh_goc`, `ca_tuoi`.
- Cờ mới: dieu_tra_sau_lo, tra_so_vua_ca, sau_lo_lo_mat, gap_duc, thang_ba_tu, ha_ba_tu, dong_ho_3_ngay, cs_don_dep, gap_tung, long_ke_chuyen, long_se_goi_bo, lua_trai, roi_bai_gio.
- Chưa làm: đồng hồ 3 ngày trên màn hình, lưu game ở lửa trại, đổi chiêu trong Nhật ký, nhạc biển; chọn đường vào resort (cống thoát nước / cổng chính) – hiện luôn đi cổng chính như Long.

## Đường 4 + Phố phần đầu (Chặng 4: khu trọ → chợ đêm)
- **Đường 4** (`src/duong/duong-4.js`): `troi` = bảng màu trời tự đặt `[[k, nền, nắng, độ nắng, độ trời]…]` (trưa → giông → chiều → nửa đêm). Mốc mới:
  - `sua` – dừng sửa xe: giữ E theo hiệu lệnh `goi` (dùng minigame của `day`), `tt: { tên: số }`.
  - `chon` – chọn người chạy cùng: `ds: [{ id, p, tt, dat, thoai }]`, bấm 1–n; người được chọn ghi vào `stats.chon`.
  - `loi` – chỉ là thoại. Mọi mốc nhận thêm `khiChon` / `truChon` (chỉ chạy khi chọn / không chọn người đó ở mốc `chon`).
  - `tram.mam` – mâm cơm góp: `[{ mon, thoai }]`, món còn trong túi thì nói câu đó (không mất đồ).
- **Đồng hồ 3 ngày** (`luu.js`: `dongHo`, `troiBuoi`, `hienDongHo`): bật bằng cờ `dong_ho_3_ngay` (cảnh may-chu). 9 buổi; điểm bản đồ có `buoi: n` → xong điểm trôi n buổi (truyền `&buoi=` qua URL, `xongDiem` ghi; `L.buoiDa` chống trôi 2 lần). Hiện ở bản đồ đi bộ và đường. Quá 9 buổi chỉ báo + cờ `qua_han` (không thua). Hiện có buoi: duong-4 (2), ve-tro (1), tuan (1).
- **Căn cứ** `data.canCu = [{ x, z, ten, khi }]` trên bản đồ: E mở bảng – lưu game (`xk_luu_ban`), tải bản lưu, bật/tắt chiêu đã học (`L.tat`, `CHIEU` + `coChieu` trong luu.js, main.js dùng cho Đò Ngang / Thác Đổ), chiêu đôi ưu tiên (`L.uuTien`, hàm `duo()` chọn người đó trước). Có ở lửa trại Bãi Gió (khi dem-bai-bien) và sân khu trọ (khi ve-tro).
- **Bộ cảnh** `hem_pho` thêm `o.giaiToa` (máy xúc đầu hẻm (5.2, −5.4), giấy GIẢI TOẢ kín tường hẻm). Cảnh nhận `data.o` (tuỳ chọn bộ cảnh), bản đồ nhận `data.o`.
- Bản đồ `pho-dem`: ve-pho (tự chạy) → ve-tro (Trang nhập đoàn) → boc-giay (6 chỗ, loại `giay`) → quan → tuan (chọn: quy hoạch → `tuan_ve_phe` / đánh → `danh_tuan` → trận `cho-dem` / để sau → `hen_tuan` → phụ `don-hang`).
- Trận `cho-dem`: người đi chợ, sạp đổ; thoại cuối `{ truSap: 1 }` = mỗi sạp đổ trừ 1 QM.
- Nhân vật: HEROES `trang` (tài `diemdanh`, chiêu đôi Điểm Danh), `quan` (tài `saulung`, chiêu đôi Giao Hàng Nhanh), `tuan` (khách); TIERS `tuan`, `nguoicho`.
- Cờ mới: long_goi_bo, minh_ke_hoach, ve_pho, trang_nhap_doan, boc_giay, giu_quy_hoach, quan_nhap_doan, loi_mai_ton, gap_tuan, tuan_ve_phe, danh_tuan, hen_tuan, thang_cho_dem.

## Chặng 4 – văn phòng Khang → đại chiến khu trọ
- **Màn lén** (bản đồ đi bộ, `data.len`): `{ khi, den, lo, coLo, baoLo, canh: [{ id, n, look, duong: [[x,z]…], toc, dung, tam, goc }], cam: [{ x, z, h, quet, toc, tam, goc, tat: <điểm>, boCo: <cờ> }] }`. Vùng nhìn hình quạt trên sàn (vàng = bảo vệ, cam = camera, đỏ = đang thấy); tường chắn tầm nhìn (đường nhìn phải nằm trong `dat`). Bị thấy → về chỗ an toàn (điểm xong gần nhất + `anToan`), đếm `L.lenThay[khoá]`; đủ `lo` lần → cờ `coLo`. Không thua.
- **Rượt** `data.duoi = { id, khi, den, tu, toc, bat, ve }`: kẻ đuổi đi theo cửa vùng tới Phong (Phong chạy 5,4 m/s, Bò Tót 4,3). Tóm → về `ve`.
- Bot (`?auto`) tắt lén/rượt; bật lại bằng `&len=1`.
- Điểm có `mo: 'pho=<bản đồ>'` = sang bản đồ đi bộ khác (ghi xong ngay).
- Bộ cảnh `toa_khang` (tầng 2 văn phòng, tường thấp 1,2 m để nhìn từ trên).
- Bản đồ `van-phong-khang`: mai-ton → cay-nuoc (tắt camera hành lang) → luc-ho-so (việc 3 chỗ) → phong-khang → chay (Bò Tót rượt) → cảnh thoat → `pho-dem`. Cảnh: khang-mai, cay-nuoc, khang-phong, thoat, chu-toan, goi-vien-binh.
- **Trận giữ** (`dai-chien.js`): `gio` (giây; `gioCo: { cờ: ±giây }`; `?gio=` để thử), `giu: { diem: [[x,z,tên]], ben, r, tru }` (vòng xanh/vàng/đỏ; có địch mà không còn ai phe mình trong vòng → trừ độ bền `tru` × tối đa 3 địch mỗi giây), `tran` (trần người cùng lúc, dư thì xếp hàng), `dotCon` + `dot.giay` (đợt kế), `lap` (đợt lặp khi hết đợt mà còn giờ). Đợt: `vien: [[khoá, số | [[qm, số]…], x, z, cờ?]]` viện binh khách giữ chỗ (không vào thanh đồng đội), `themCo: { cờ: { bậc: thêm, noi } }`.
- HEROES mới: sv, trailang, tnben, duadeo, hoctro, nguoichoTa, truongcu, khanh (tài `vongsang`: phe mình 4,5 m ×1,25), cuongbd (tài `goithem`: 4 đàn em / 30 s, tối đa 16). TIERS: botot, aoden.
- Cờ mới: tat_camera, luc_ho_so, ban_sao_tay, ban_sao_khang, lo_som, gap_toan, toan_den_som, goi_vien_binh, thang_dai_chien.

## Chặng 4 – cùng đêm Bãi Gió → toà nhà → gặp lại Tùng
- **Trận Thạch** `giu-don`: người chơi là `thach` (doi[0] không cần là Phong). `giu.ten` (tên thanh, vd. "Cửa"), `giu.noi30` (thoại khi độ bền < 30), `giu.khongThua: { co, noi }` (về 0 = vẫn thắng, ghi cờ – tung_tray).
- **Mốc máu** `T.moc: [{ ai: bậc, hp: .5, noi: [[ai, câu]…] }]` – thoại chạy nền khi trùm còn ≤ hp.
- **Lao thân đâm cột** `TIERS.*.cot` (Bò Tót): lao vào vật cứng → ngã choáng 3 giây (`G.stats.damCot`). Vật mới `cot_be_tong`.
- **Thanh Két** `T.lua = { ai, x, z, r, toc, lui, noi, co }`: trùm đứng trong vòng r quanh thùng lửa thì két cháy (%/giây = toc); cứ `lui` giây trùm lùi về thùng lửa; > 50% lúc thắng → cờ `ket_chay_nhieu`. (`T.ket` vẫn là chữ thắng/thua.)
- **Pha** thêm: `uot` (sàn ướt từ pha này), `ketDung` (két thôi cháy), `vao: [[khoá, x, z]]` (người vào đội giữa trận – Khải pha 3).
- **Rượt kẻ chạy** (bản đồ đi bộ) `data.tron = { id, khi, diem, duong, toc, nem, bat, ve, chu, thoat }`: hắn chạy theo đường (Phong xa > 9 m thì chậm lại), ném đồ (vòng đỏ 1,1 s; trúng thì Phong chậm 1,4 s); bắt kịp → mở điểm `diem`; tới cuối đường → làm lại. Bot tắt (bật bằng `&len=1`).
- `data.oKhi: { điểm: { tuỳ chọn bộ cảnh } }` – đổi bộ cảnh theo điểm đã xong (pho-dem: sau `sang-v` thì hết máy xúc + giấy giải toả). Người trên bản đồ được đổi câu theo điểm ở bản đồ khác.
- Bộ cảnh `toa_nha` (o.bat: biển phủ bạt xanh). Bản đồ `toa-nha`: truoc-toa → tang-3 (trận bo-tot) → rượt Khang → bat-khang → san-thuong (trận ca-ho) → sang-v → pho-dem.
- pho-dem thêm: cung-dem → giu-don → tin-bo → toa-nha → gap-lai-tung → bat-xanh; người nói chuyện sau khi Tùng về (tung, khoa, mai), câu "phố xé bảng" (cô Hạnh, Quân).
- HEROES: thach, duc, baovev, tung; TIERS: kinhram, caho. Cờ: thach_giu_tung, tung_tray, ha_bo_tot, so_tay_khang, ha_ca_ho, ket_chay_nhieu, sang_v, tung_ve.

## Đoạn kết – "Chuyến xe cuối hè"
- pho-dem điểm `chuyen-xe` (sau bat-xanh) mở chuỗi cảnh liền: `ket-lang → ket-ban → ket-bien → ket-pho → nhap-hoc`. Cảnh có `tiep: '<khoá>'` thì xong tự sang cảnh kế (`&lien=1` bỏ màn bấm bắt đầu; bot `?auto` không nối).
- Lệnh cảnh mới: `@anh <khoá> <tên ảnh>` (đèn hẹn giờ 3·2·1, loé, khung ảnh có tên; lưu `xk_luu.anh[khoá] = { ten, nguoi }`), `@sau <chữ>` / `@sau tat` (dòng "Sau này").
- Điều kiện dòng mới: `?qm>=N` (Quý mến tổng; đoạn kết dùng 40 = chị Hoa, 240 = cả xóm đứng sau), `?dem_phong` / `?dem_khai` / `?dem_hoa`. Thoại và `@chu` thay `{dem_phong}`, `{dem_khai}`, `{dem_chenh}`.
- Bảng đếm: mỗi trận thắng (không phải bot) cộng số người Phong / Khải hạ vào `xk_luu.dem`.
- `src/canh/ket-chung.js`: `hang(x, z, hướng, [hàng]…)` xếp người chụp ảnh (hàng đầu ngồi, phần tử `'?cờ id'` chỉ đứng khi đúng cờ), `dan(tên, look)` người phụ.
- Bộ cảnh `cong_truong` (cổng trường, bảng Quỹ học bổng V). Cờ `het_game`.

## Chơi tự do, Nhật ký, nhiệm vụ phụ, bot trọn game
- **Điểm bản đồ** thêm: `truoc: '<điểm>'` (điểm phụ chỉ mở khi xong điểm đó), `qm: N` (cần Quý mến ≥ N), `cong: { ai, dung }` (cõng người: người đó trên lưng Phong tới khi vào điểm; chạy làm thanh sức tụt, về 0 phải dừng 2,6 s). Chỗ việc vặt (`cho`) không cần `ve` (chỉ đứng hỏi chuyện).
- Đang làm việc vặt mà xong hết chỗ thì mũi tên chỉ về điểm báo xong.
- **Chơi tự do**: có cờ `het_game` thì mọi bản đồ coi mạch chính là xong, chỉ còn điểm phụ; bản đồ có `anh: [cảnh, x, z]` thêm điểm "Chụp lại ảnh vùng" (mở cảnh với `&mot=1` = không nối cảnh kế). Menu có nút "Chơi tự do" (hiện khi có het_game) và "Nhật ký ảnh" (`?nhatky=1`).
- **Nhật ký** `src/nhat-ky.js`: menu Tab / nút 📔 trên bản đồ. `@anh` lưu kèm ảnh thu nhỏ jpeg (`xk_luu.anh[k].hinh`). Danh sách ai thiếu + cách gọi về ở mảng `ANH`.
- Nhiệm vụ phụ mới: Làng – `cu-do` → `cu-do-tram` (cõng, cờ cuu_cu_do, tung_o_tram), `dot-rom` → `hoi-nha` (việc vặt 5 chỗ, đồ can_dau) → `ba-sau-chung` (QM ≥ 60, cờ ba_seo_bi_goi); Phố – `thuoc-ba-chin` → `ba-chin` (cờ giup_chi_nga). Làng thêm trụ sở xã + trạm y tế xã, phố thêm trạm y tế phường.
- **Bot trọn game** `node test/tron-game.cjs`: một bản lưu, đi mạch chính từ khu-tro tới HẾT; cảnh chạy thật, trận / lái xe mở thử 6 s rồi ghi xong + cờ thắng (`CHOI=1` đánh thật). Báo điểm kẹt, lỗi, điểm neuCo không mở được vì thiếu cờ.
- `test/pho.cjs PHU=1`: điểm phụ được dịch tới cạnh điểm (mũi tên chỉ mạch chính), bot chỉ bấm đúng điểm đang thử.

## Âm thanh, trạm y tế, ảnh Khoảnh Khắc, đo độ khó
- **`src/am-thanh.js`** – một AudioContext chung, nút 🔊/🔇 (phím M, lưu `localStorage.xk_am`).
  - `nhac(kieu)` phát nhạc nền **tự tổng hợp** (không có bản quyền) – kiểu `pho, lang, ban, bien, dem, tran, trum, ket`; bộ cảnh → kiểu ở `NHAC_BO`; ghi đè bằng `data.nhac` (phố/cảnh/đường) hoặc `T.nhac` (trận). Trận có trùm tự dùng `trum`.
  - Muốn thay bằng file nhạc tự do bản quyền: thả `nhac/<kiểu>.mp3`, thêm tên vào `nhac/danh-sach.json`, ghi nguồn ở `nhac/NGUON.md`.
  - `buoc()` tiếng bước chân (bản đồ), `chuong(thang)` nhạc ngắn hết trận; tiếng đấm/đá cũ (`sfx` trong main.js) đi qua cùng nút tắt.
- **Trạm y tế** – `data.tram: [{ ten, x, z, ai, noi, khi? }]` trong bản đồ phố (`khi` = điểm phải xong trước). E → +1 **Băng gạc** (`tui.bang_gac`, tối đa 2; nhận lại sau 3 điểm mới hoặc 10 phút).
  - Trong trận phím H: ưu tiên băng gạc khi có bạn gục – kéo dậy hết + cả đoàn +40% máu. Có ở: Bến Đò (cô Mận, sau Cụ Đồ), khu trọ + phố đêm (chị Nga), Bãi Gió (chị Thơm, sau Dòng rút), Bản Mây (anh Seo).
- **Ảnh Khoảnh Khắc** – chiêu đôi Mai chụp → lưu `xk_luu.anhKK` (12 tấm mới nhất) → mục "📸 Khoảnh Khắc" cuối Nhật ký.
- **Đo độ khó** – `node test/can-bang.cjs [khoá…]`: bot đánh thật (`THAT=1`: không bất tử, không tự đầy nộ), 2 trận song song, in thắng/thua, % máu cả đoàn còn lại, số giây. `__xh.snap()` có thêm `ketThuc`, `hpDoan`.

## Ô lưu, căn cứ, chiêu, cơ chế Bản Mây, nhạc cảnh, đồ hoạ điện thoại
- **3 ô lưu** (`src/luu.js`): `xk_o1..3 = { tay: {t, L, noi}, tu: {t, L} }`, `xk_o` = ô đang chơi, `xk_luu` = bản đang chơi.
  - `chonO(i)` cất bản đang chơi vào ô cũ (`tu`), nạp bản mới nhất của ô i (trống thì chơi mới). Còn có `xoaO(i)`, `tomTat(i)`.
  - Menu: nút "💾 Ô LƯU" → Chơi tiếp (mở đúng vùng: `L.ban`, walk.js tự ghi) / Chơi mới / Xoá. Bản lưu 1 ô cũ (`xk_luu_ban`) tự chuyển vào ô 1.
- **Căn cứ** (`data.canCu`): có ở cả 5 vùng – Lửa trại bờ sông (Bến Đò, sau cắm trại), Lửa trại đồi chè (Bản Mây), Ghế đá sân bóng (khu trọ), Lửa trại trên bãi (Bãi Gió), Sân khu trọ (phố đêm).
  - E: lưu tay vào ô đang chơi, tải lại, **nghỉ** (`L.nghi` → trận kế tiếp vào sẵn 40 nộ), bảng chiêu.
- **Bảng chiêu** `src/chieu-ui.js` – `veChieu(el)`: bật/tắt chiêu đã học (`L.tat`), chiêu đôi ưu tiên (`L.uuTien`); chiêu chưa học / bạn chưa nhập đoàn hiện mờ kèm chỗ học. Dùng ở căn cứ và nút "🥋 Chiêu" trong Nhật ký.
- **Đồng hồ việc phụ** (bản đồ): `data.dongHoPhu = { co, xong, phut, giay, ten, khoa, kip }`.
  - Bản Mây: thùng đá vắc-xin 40 phút (6 giây thật / phút) từ cờ `nhan_vac_xin` tới điểm `ban-cao`; còn phút → cờ `vx_kip`.
  - Cảnh `ban-cao` rẽ nhánh `?vx_kip` / `?!vx_kip`, chỗ trống `{vx_phut}`.
- **Thùng hàng trong trận**: `T.thung = { x, z, khoa, tru, giay, ten }` – trận vẫn trôi giờ; địch ra đòn sát thùng thì trừ `tru` phút (hồi 3 giây). Dùng ở `chan-duong`.
- **Dây cáp cầu treo**: `T.cau = { x0, x1, z, r }` – địch (không phải trùm) trên mặt cầu bị phe ta đánh dạt ra mép hoặc đánh ngang → "VÀO CÁP!" ngã 2,4 giây, −6 máu (`G.stats.cap`). Dùng ở `giu-cau`.
- **Song Phi Dốc** (chiêu đôi A Páo, `COMBO.songphi`): hai người bay (trạng thái `bay`, 0,6 giây, cao 1,9 m) tới đám địch đông nhất trong 7 m. Đáp xuống (`G.bayDap`): địch trong 2,2 m ngã, không đỡ được.
- **`@nhac <kiểu>`** trong kịch bản cảnh: đổi nhạc (`buon`, `vui`, `cang` + các kiểu vùng); `@nhac vung` về nhạc vùng; `@nhac tat` tắt dần. Đã gắn vào các cảnh rời vùng, đối đầu, hồi tưởng, đoàn tụ, đoạn kết.
- **Đồ hoạ** `src/do-hoa.js`:
  - Mức chung cho cả 4 chế độ (`xk_q`); máy cảm ứng mặc định Thấp (không khử răng cưa).
  - `tuHa(renderer)`: dưới 28 khung/giây thì hạ độ phân giải (tới 0,5), máy khoẻ thì nâng lại dần.
- **Lái xe**: cảnh ven đường chia ô 100 m (khung bao riêng, bỏ ô ngoài tầm nhìn và ô quá sương).
  - Mức Thấp: sương gần lại 25%, món dày bớt một nửa.
  - Đường 1 (giả lập điện thoại, CPU chậm 4 lần): từ 5 lên 13–19 khung/giây; tam giác mỗi khung từ 1,7 triệu xuống khoảng 0,2 triệu.
- Sửa thêm:
  - Màn lái xe trên điện thoại không hiện cần lái (thiếu `dang-choi`) và bị sập vì thừa nút.
  - Nút 🔊 bị tạo lại mỗi khung trong trận.
  - Nút 📔 trên bản đồ không có chữ.
  - Nhãn góc máy lái xe thành nút chạm.

## Bảng manh mối, điểm chụp ảnh, tiệm sửa xe, màn chính phát hành
- **📌 Bảng manh mối** (`src/manh-moi.js`, GDD §8): `MANH[bản đồ] = { ten, chan, the[], noi[], ket }`.
  - Thẻ hiện khi điểm `khi` xong; `vang: 1` = bằng chứng chính (khung vàng).
  - Chạm 2 thẻ để nối: cặp nằm trong `noi` thì dây đỏ ở lại và Khoa nói câu thứ 3; nối sai thì Khoa nhận xét, không phạt.
  - Đủ dây thì đặt cờ `ket.co` (`kl_ben_do`, `kl_ban_may`, `kl_bai_gio`, `kl_ve_pho`).
  - Điểm `chan` (rời vùng) chỉ vào được khi đã có kết luận; chơi tự do không chặn.
  - Lưu `L.mm`. Mở bằng phím B, nút 📌 trên bản đồ, hoặc nút "📌 Manh mối" trong Nhật ký. Có thẻ mới thì báo khi vào bản đồ.
  - Bot: `__xh.ghepMM()` (tron-game gọi mỗi lần vào bản đồ).
- **📷 Điểm chụp** (`src/diem-chup.js`, GDD §9): `DIEM_CHUP[bản đồ]`, mỗi vùng 6 điểm + 1 góc ẩn (`an: 1`, không biểu tượng). Vùng Phố gồm khu-tro + pho-dem.
  - Bấm E để chụp: lấy khung hình thật 320 px, lưu `L.chup['vùng:id']`.
  - Chưa có cờ `mai_nhap_doan` thì ảnh mờ; có rồi thì nét và chụp lại được.
  - Đủ một vùng: cờ `chup_du_<vùng>` + câu của Mai.
  - Nhật ký có mục "📷 Ảnh dọc đường".
- **🔧 Tiệm sửa xe** (`data.tiem` của bản đồ): `{ nguoi: id }` (gắn vào người có sẵn) hoặc `{ x, z, h, ai, noi, khi }` (dựng biển SỬA XE + lốp).
  - Không có tiền, chỉ đổi món ăn trong túi:
    - 1 món: đổ đầy bình cho quãng sau (`L.xe.xang = 30`, quãng kế tiếp cộng vào xăng đầu);
    - 2 món: săm dự phòng (tối đa 2);
    - 1 món: can xăng (tối đa 2).
  - "Phụ thợ lau xe" mỗi tiệm 1 lần: xăng miễn phí.
  - Lái xe:
    - thủng săm mà túi có săm + bộ đồ nghề thì R (hoặc chạm vào gợi ý) để tự thay;
    - cạn xăng có can thì R đổ +40.
  - Biến `duPhong` tách riêng nên không chặn các gợi ý E khác.
  - Có tiệm ở: khu-tro (ông chủ tiệm, sau bugi), pho-dem, ben-do (ông Bảy, sau `ong-bay`), ban-may (chú Vàng, chợ phiên), bai-gio (bác Tư, bến cá).
- **Màn chính phát hành** (`index.html`):
  - Không có `?tran=` / `?dev=` thì `body.ph`: hiện Chơi tiếp (tóm tắt ô đang chơi) / Chơi mới (lời dẫn → BẮT ĐẦU vào ô trống đầu tiên), Ô lưu, Nhật ký, Cách chơi (phím cả 4 chế độ), Chơi tự do.
  - Nút thử từng phần gom vào `<details id="dev">` "Cho người làm game".
  - Có `?tran=` thì hiện bảng trận như cũ (VÀO TRẬN).

## Thoại sau trận dàn cảnh, trùm sơ hở, mẹo khi thua, bản phát hành
- **Thoại sau trận** (`tuHop` trong `main.js`): thắng xong, người có câu trong `thoai.sau.thang`, Phong và đồng đội còn đứng đi lại đứng thành vòng.
  - Người thua có câu thoại thì ngồi bệt dậy (`state 'ngoi'`), quay về phía Phong. Phong đứng ngang bên trái, người khác đứng vòng phía sau.
  - Camera lấy khung hai người (`camFocus.g` = người nghe). Ai đứng quanh cũng nhìn người đang nói; người nói khua tay (`f.dangNoi`). Thanh máu trùm ẩn khi thắng.
- **Trùm sơ hở** (`TIERS.*.soHo` giây, đang có ở Bò Tót, Hắc Sa): đòn nặng `eh`/`hk` đánh trượt hoặc lao thân xong thì `state 'soho'`, chữ "SƠ HỞ!", ăn đòn ×1,5 (`dmgCalc`).
- **Thua nhiều** (`L.thua[trận]`, cộng khi thua, xoá khi thắng):
  - Từ lần 1: bảng trước trận hiện mẹo `TIERS.*.meo` (của trùm có trong trận).
  - Từ lần 2: trùm (`heavy`) hụt 10% máu mỗi lần thua thêm, tối đa 30%.
- **Đò Ngang**: lỡ không xin học sau trận bãi bồi thì có điểm phụ `nho-teo`; thắng trận học chiêu đặt cả `hoc_do_ngang`.
- **Bản phát hành**: `node tools/phat-hanh.js <thư mục>` chép `game/` bỏ test / xưởng võ / thử tải / mục dev, in danh sách file để đăng artifact "Bá Vương Xuyên Không".
  - `main.js` phải chịu được khi thiếu nút của mục dev (`$('toTran')` có thể null).
- Thử: `__xh.thang()` thắng ngay để xem thoại sau trận.
- **Sửa lỗi nặng (26/12)**: từ bản đồ vào trận (địa chỉ `?tran=…&pho=<bản đồ về>`), `boot.js` lại mở bản đồ vì xét `pho=` trước, khiến người chơi kẹt ngay trận đầu (Tỉ thí). Lỗi có từ 23/12. Giờ có `tran=` thì luôn vào trận. Bot trọn game kiểm thêm việc trang mở đúng chế độ (trận có `__xh.G`, lái xe có `__xh.duong`).

## Mở đầu game + chuyển cảnh mượt
- **Mở đầu**: ô lưu mới tinh (menu "Chơi mới" hoặc ô trống) → `?canh=nha-phong` (1.1 nhà Phong: điện thoại, đồ trong phòng, mẹ – chọn `me_biet`/`me_khong_biet`, chú Bình đổi can xăng, ảnh đầu tiên `anh.wave`, đạp nổ Wave) → `tiep: 'cong-bk'` (1.2 cổng Bách Khoa, gặp Khải, hồi tưởng bãi sông) → `sau` vào thẳng trận `ti-thi-khai` (diem `ti-thi`) → thắng thì tự về bản đồ khu trọ. Bộ cảnh mới `nha_phong`, `cong_bk` trong `bo-canh.js` (thêm `texChu2`: chữ nhiều dòng, tự thu cỡ).
- **Cảnh nối vào trận**: `sau: { mo: 'tran=…', diem, ten, o }` trong file cảnh (giữ `ve=pho&pho=…` của địa chỉ hiện tại).
- **`src/chuyen.js`**: `diTo(địa chỉ, tên, phụ, {thay})` tối dần 0,35 s → cất thẻ tên (sessionStorage `xk_the`) → chuyển trang; trang mới phủ đen ngay từ đầu (`<script>` đầu `<body>`), `moMan()` hiện thẻ tên rồi sáng dần khi `window.__xh` đã có (chế độ dựng xong). Mọi chỗ chuyển trang từ bản đồ / cảnh / menu dùng `diTo`.
- **Bỏ bảng bấm**: từ bản đồ vào cảnh không còn bảng XEM; vào trận không còn bảng VÀO TRẬN (trừ khi vừa thua trận đó – để đọc mẹo Khoa); âm thanh bật ở lần bấm đầu. Xong cảnh tự mờ về bản đồ; xong trận / đường: nút "Về … ▶ (3)" đếm ngược rồi tự về (`nutVePho(panel, xong, { ngay, giay })`). Thua: chỉ hiện nút.
- **Thoại nhanh trên bản đồ**: điểm có `noiNhanh: [[ai, câu]]` (+ `co: [cờ]`) nói luôn trên bản đồ, không chuyển trang (đang dùng: `cay-nuoc` ở văn phòng Khang, `tin-bo` ở phố đêm; file cảnh vẫn giữ cho `?canh=`). Khi đang nói chuyện (thoại, việc vặt, tiệm, bảng manh mối) máy quay xích lại gần (`zk`).
- Bot trọn game chạy `auto=1` nên vẫn đi đường cũ (bảng VÀO TRẬN, không tự về); kiểm tra mở nhầm chế độ chỉ áp cho điểm `tran=` / `duong=`.
- **Nhà Phong sinh động (bộ cảnh `nha_phong`)**: đồ đạc phòng / bếp / bàn thờ, sân có giàn mướp, bể nước, dây phơi, mèo, gà; nhà 2 tầng chú Bình (hoa giấy, lồng chim, cửa cuốn, bàn ghế đá, xe đạp); ngõ ngoài cổng (nhà ống, cột điện + dây, xe máy qua lại, người gánh hàng rong).
  - Bộ cảnh có vật chuyển động: trả `tick(dt, t)` trong kết quả, `play.js` gọi mỗi khung (quạt quay, rèm, khói nồi, đuôi mèo, gà mổ, xe qua ngõ).
  - Tiếng nền: `nen: 'sang'` trong file cảnh → `am-thanh.js tiengSang()` (chim, gà gáy, xe máy qua, chuông xe đạp – tự tổng hợp).
- **Sửa (26/12)**: font Georgia thiếu dấu tiếng Việt chồng (ố, ầ…) → bảng manh mối, nhật ký, ảnh trong cảnh dùng "Noto Serif", "Times New Roman". Xong điểm ở đúng chỗ điểm kế tiếp (rời phố → Đường 1, rời Bãi Gió → Đường 4, cảnh → trận cùng chỗ) thì tự đi tiếp, khỏi bấm E lại. Điểm tự mở nay giữ `sang` / `buoi` (trước đây Đường 1 tự mở sẽ quay về khu trọ thay vì vào làng).
- **Sửa (26/12, người dùng chơi thử)**: Đường 1 chỉ Phong + Khải (đúng KICH_BAN 2 người / 2 xe, trước đây có cả Khoa, Hùng). Làng Bến Đò: mặt sông nằm dưới nền cỏ nên thuyền trơ trên cỏ → nâng sông lên y −0,008 (nước luôn phải cao hơn nền −0,02). Tường ẩn giữa đống rơm và tiệm ông Bảy (vùng đi hở khe) → thêm ô nối dải đất trước dãy nhà; lối ra bãi bồi chỉ chạm góc 0,6 m → nới chồng 1,6 m.
- `npm run check` nay soát vùng đi liền khối: hai ô `dat` chỉ tính là nối khi chồng ≥ 0,8 m; điểm / tiệm / trạm phải tới được từ chỗ Phong đứng.
- **Trạm dọc đường (26/12)**: `src/duong/tram.js` dựng mỗi trạm một kiểu (tự nhận theo tên, hoặc `kieu:` trong mốc): `quan_la` quán lá bà cụ (phản, ấm vối, nồi ngô bốc khói, quạt cây kêu cạch cạch – sửa xong chạy êm, chó vàng, xe ôm chờ khách, bác nông dân đi qua), `sua_xe` tiệm chân đèo (mái tôn, lốp chồng, máy nén, xe Cub đang sửa + thợ phụ, củi, gà), `cay_xang` (mái che, 2 trụ bơm, ki-ốt, két nước ngọt, phi lao + dừa, cờ bay gió biển, khách đổ xăng), `com_bui` (bạt xanh, đèn tuýp + biển nhấp nháy, bàn inox dài, tủ kính khay thức ăn, nồi cơm bốc hơi, xe tải + bác tài). Dừng trạm: cả đoàn xuống xe ngồi vào chỗ (`ghe`), máy quay cận như cắt cảnh; E lên đường thì về xe như cũ. Người phụ (xe ôm, nông dân, thợ phụ, khách xăng, bác tài) ở `PHU_TRAM`. Vách đá đèo (`drive.js` và `canh-duong.js`) chừa khoảng quanh trạm – trước đây tiệm chân đèo bị lấp trong vách. Thử: `__xh.duong.vaoTram()`.
- **Sửa kẹt sau cảnh Bà Sáu**: quay về bản đồ (`&tu=`) đặt Phong cạnh điểm ở chỗ thoáng – trong vùng đi **và ngoài vật chắn** (`chan`, `chanHop`); trước đây đứng lọt vào chõng tre. `npm run check` soát mọi điểm đều có chỗ đứng như vậy.
- **Phím (26/12, chống bấm nhầm)**: tiếp thoại = **Space / Enter / bấm chuột** ở mọi chế độ (bỏ J – trùng đấm trong trận và nhật ký). Hộp thoại hoặc bảng chọn đang mở → `dialogUI` chặn mọi phím khác (đi, đánh, E, menu), chỉ cho Space, Enter, Esc, số 1–9. Lái xe: đang thoại thì Space là tiếp câu, phanh bằng S. Bản đồ đi bộ: bỏ phím lẻ I / J / B; **Tab hoặc Esc** mở menu có Ẩn/hiện túi · Nhật ký · Manh mối · Về menu (nút 📌 📔 vẫn bấm được).
