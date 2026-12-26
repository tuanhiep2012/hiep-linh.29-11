# Hướng dẫn cho Claude

## Repo
- `index.html`, `img/`, `media/`, các thư mục mã ngắn (`247pd`…): **thiệp cưới – không đụng**.
- `game/`: game 1 **Bá Vương Học Đường** (xong, chỉ đọc khi cần đối chiếu canon).
- `xuyen-he/`: game 2 **Bá Vương Xuyên Hè** – đang làm.
- `xuyen-khong/`: game 3 **Bá Vương Xuyên Không** – Phong xuyên không về thời Trần (1285–1288) từ bãi cọc Bạch Đằng, đánh trận có chỉ huy. GĐ 0 – kịch bản nháp 10 ở `xuyen-khong/KICH_BAN.md`; bước kế: thoại mở đầu + Chặng 1 rồi bản chơi thử. Làm bằng skill `/lam-game`; tài liệu `xuyen-khong/KE_HOACH.md`, động cơ `xuyen-khong/game/` (lưu `xk_`). Luật riêng đã chốt: Phong **được cầm vũ khí**, **có tiền đồng**, chỉ huy toán quân. Nhánh làm việc: `claude/tender-euler-am33yk`.
- `khung/`: **khung làm game mới** của loạt (lệnh `node khung/tao.js <thư-mục> --ten "…" --ma xx`, khuôn tài liệu `khung/mau-tai-lieu/`); quy trình ở skill `/lam-game` (`.claude/skills/lam-game/SKILL.md`). Động cơ gốc vẫn là `xuyen-he/game/`.
- Nhánh làm việc: `claude/truong-loan-game-design-3gof6k`. Không đụng `main`, không tạo PR.

## Cách làm việc (người dùng yêu cầu)
- Trả lời **tiếng Việt**. Tiết kiệm token: không dùng subagent, ít chụp ảnh, đọc file theo đoạn (grep trước, `Read` có offset/limit) – đừng đọc cả `THOAI.md` (~2.800 dòng) hay `chars-data.js`.
- **Luôn hỏi trắc nghiệm (AskUserQuestion) trước việc thiết kế**; sửa lỗi / rà soát thì không cần hỏi.
- Hết mỗi đợt việc: thử (bot) → commit + push → đăng lại artifact liên quan → báo cáo ngắn tiếng Việt.

## Luật game (game 1–2; `xuyen-khong/` có luật riêng ở trên)
- Phong không bao giờ cầm vũ khí. Không có tiền: không mua/bán, dùng đổi đồ hoặc việc vặt. Không có tàu hoả. Thầy cô can thiệp tối thiểu.
- Không dựng lại nhân vật / thương hiệu của game thật, không logo thật. Được giữ tên hãng xe Wave, Dream.
- File GLB Sekiro người dùng gửi chỉ để tham khảo – **không bao giờ** đưa vào repo hay artifact.

## Xuyên Hè – tài liệu (`xuyen-he/`)
| File | Nội dung |
|---|---|
| `KE_HOACH.md` | 8 giai đoạn; GĐ0–1 đã duyệt, GĐ2 chờ duyệt, đã bắt đầu GĐ3 |
| `KICH_BAN.md` | cốt truyện, phần 1–4 |
| `thiet-ke/GDD.md` | điều khiển §2, chỉ số §3, đánh nhau §4, HUD §13, đồ hoạ §16, kiến trúc §17 |
| `thiet-ke/THOAI.md` → `thoai.html` | thoại đầy đủ 4 phần |
| `thiet-ke/nhan-vat/chars-data.js` → `NHAN_VAT.md` | 55 nhân vật: `look`, `fight`, `lines`, `speech` |
| `thiet-ke/vat-dung/props-data.js` → `VAT_DUNG.md` | 109 vật dụng (nhóm `ven` = cảnh ven đường, đường đi dựng cảnh từ đây) |
| `thiet-ke/ban-do/map-data.js` → `BAN_DO.md` | bản đồ 4 vùng + 4 quãng đường |
| `tien-do/index.html` | trang tiến độ (mảng `P`, mỗi việc `[tên, 0/1]`) |

Sinh lại tài liệu (`xuyen-he/tools/`):
- `node tools/md2html.js thiet-ke/THOAI.md thiet-ke/thoai.html` (cần `marked@12`: `npm i --no-save marked@12` trong thư mục tạm, chạy kèm `NODE_PATH`)
- `node tools/gennv.js $PWD/thiet-ke/nhan-vat/chars-data.js > thiet-ke/NHAN_VAT.md`
- `genvd.js` cần bản CommonJS của `props-data.js` (chép ra file `.cjs`; file đã có sẵn dòng `module.exports`).

## Xuyên Hè – mã game (`xuyen-he/game/`, xem `BAN_GIAO.md`)
- Three.js r187 trong `lib/`, không build. ES module, `package.json` có `"type":"module"`.
- **Trận = dữ liệu**: mỗi trận 1 file `src/tran/<khoá>.js` (sân, vật, đội, dân, cổng, đợt lính; tuỳ chọn: đối thủ tay đôi, người xem, bước hướng dẫn, người đi chợ – xem BAN_GIAO), đăng ký 1 dòng ở `src/tran/index.js`, mở bằng `index.html?tran=<khoá>`. Thêm trận **không sửa mã**; loại vật mới thêm vào `VAT` trong `src/world.js`; nhân vật mới thêm vào `HEROES` trong `src/data.js`.
- **Kiểm tra: `cd xuyen-he/game && npm run check`** (soát dữ liệu trận + kịch bản cảnh, bot đánh mỗi trận và chạy mỗi cảnh, 1 dòng/mục). `npm run check -- --no-bot` chỉ soát dữ liệu (vài giây). Ảnh để xem: `node test/bot.cjs <khoá> <thư mục ảnh>`.
- **Cắt cảnh = kịch bản**: mỗi cảnh 1 file `src/canh/<khoá>.js`, thoại chép gần nguyên văn từ `THOAI.md` + lệnh `@` (bảng lệnh trong `BAN_GIAO.md`), đăng ký ở `src/canh/index.js`, mở bằng `index.html?canh=<khoá>`.
- **Lái xe = dữ liệu**: mỗi quãng 1 file `src/duong/<khoá>.js` (tim đường, đoàn xe, mốc: nói/vật/cầu/cờ/thủng săm/trạm), đăng ký ở `src/duong/index.js`, mở bằng `index.html?duong=<khoá>`; động cơ ở `src/duong/drive.js`.
- **Chiêu võ = dữ liệu**: mỗi chiêu 1 file `src/vo/chieu/<khoá>.js` (khung theo thời gian, góc bằng độ cho 15 khớp + trọng tâm, 3 mốc lấy đà/trúng/thu), đăng ký ở `src/vo/index.js`, gắn vào đòn bằng `MOVES.<đòn>.vo` trong `data.js`. Người dùng tự làm chiêu ở `xuong.html` (xưởng võ) rồi gửi mã; khung xương ở `src/vo/rig.js` (nâng cấp rig painted, không sửa painted.js).
- **Đồng đội = hồ sơ**: AI chung ở `src/dong-doi.js`; mỗi bạn chỉ có hồ sơ `HEROES.<k>.ai` (vitri/chon/ne/nhip/tai); tài riêng thêm vào `TAI`, chiêu đôi vào `COMBO`. Lệnh O, gục → kéo dậy (E / Vy).
- **Đi bộ = dữ liệu**: mỗi khu 1 file `src/pho/<khoá>.js` (vùng đi, vật chắn, điểm theo thứ tự, người + câu nói), đăng ký `src/pho/index.js`, mở bằng `index.html?pho=<khoá>`; động cơ `src/pho/walk.js`; tiến độ/cờ ở `src/luu.js` (`xh_luu`).
- **Hiệu năng**: nhân vật trận được gộp bằng `gopDa` (`src/render/gop.js`, ~2 lệnh vẽ/người); thử tải ở `tai.html`, đo bằng `node test/tai.cjs`; tự hạ trần người ở `src/hieu-nang.js`. **Quy mô trận: tối đa 100 người (trận cuối)**, các trận khác ít hơn (bảng 7.5 trong KICH_BAN.md).
- **Cảnh đường đi** (`src/duong/canh-duong.js`) dựng bằng mô hình nhóm `ven` của Bộ vật dụng: `kho(id, opt, max)` gộp món thành InstancedMesh; món mới thêm ở `thiet-ke/vat-dung/props.js` + `props-data.js` rồi chép props.js sang.
- `src/render/painted.js`, `lowpoly.js`, `chars-data.js` (từ `thiet-ke/nhan-vat/`), `props.js` (từ `thiet-ke/vat-dung/`) là bản sao – sửa ở gốc rồi chép sang.

## Artifact (đăng bằng `publish_files`, republish cần `base_version` mới nhất – lấy bằng `get_artifact`)
| Artifact | Slug | File |
|---|---|---|
| Bản thử đánh nhau (**public**: `shared_live:"public"`, `artifact_title:"Bá Vương Xuyên Hè — Bản thử đánh nhau"`) | 608470ad-802b-46ec-8ad8-1a9113854076 | toàn bộ `xuyen-he/game/` trừ `test/`, `BAN_GIAO.md`, `package.json` (gồm cả `src/canh/`) |
| Bản thử mới nhất (**public**: `shared_live:"public"`, `artifact_title:"Bá Vương Xuyên Hè — Bản thử (mới nhất)"`; cùng file với bản trên) | 0b8bb90b-2cd9-4b48-a77a-947287973143 | như dòng trên |
| **Bản phát hành** (chỉ cho người chơi; riêng tư tới khi người dùng tự chia sẻ) | 6457a74f-7995-4243-9ebd-8d3ce341e33d | dựng bằng `node xuyen-he/tools/phat-hanh.js <thư mục>` (bỏ test, xưởng võ, thử tải, mục "Cho người làm game"), đăng mọi file nó in ra |
| Tiến độ | 78d0dfb4-713e-493c-a9e6-1fb83814d184 | `index.html` ← `xuyen-he/tien-do/index.html` |
| Thoại | eee06963-a390-417b-8178-679b920316eb | `index.html` ← `thiet-ke/thoai.html` |
| Bản đồ | 476ff579-ff0f-4d1c-971f-ebaa85eda21e | `index.html`, `map-data.js` |
| Hồ sơ nhân vật (**public**: cần `shared_live:"public"`, `artifact_title:"Bá Vương Xuyên Hè — Hồ sơ nhân vật"`) | 67e30a43-0998-4ff3-af47-1b1c6c1a3f6a | `thiet-ke/nhan-vat/` (chars-data, painted, lowpoly, extras-data, voxel, index) + `three.module.js`, `three.core.js` lấy từ `game/lib/` |
| **Xuyên Không** – Kịch bản (riêng tư) | c6a42a99-7e67-4fe1-96f9-67350b281caa | `index.html` ← `xuyen-khong/kich-ban.html` (sinh lại: `NODE_PATH=<thư mục có marked@12>/node_modules node xuyen-khong/tools/kich-ban.cjs xuyen-khong/KICH_BAN.md xuyen-khong/kich-ban.html`) |
| **Xuyên Không** – Thiết kế lối chơi (riêng tư) | 685f7166-ef9c-44d1-8db0-682cb8e555d6 | `index.html` ← `xuyen-khong/thiet-ke/gdd.html` (sinh lại: `NODE_PATH=… node xuyen-khong/tools/gdd.cjs xuyen-khong/thiet-ke/GDD.md xuyen-khong/thiet-ke/gdd.html`) |
| **Xuyên Không** – Xưởng nhân vật (riêng tư, khai báo `downloads`) | 08cab00d-ee44-4d6c-97cd-742ff1a2f9b3 | `index.html` ← `xuyen-khong/game/nhan-vat.html`; `src/xuong-nv.js`, `src/trang-phuc.js`, `src/data.js`, `src/render/{painted,lowpoly,chars-data}.js`, `src/ngua.js`, `src/vo/{rig,index}.js`, `src/vo/chieu/*.js`, `lib/three.{module,core}.js` |
| **Xuyên Không** – Sân tập một ngũ (riêng tư) | 73fe6614-7fee-4533-97db-954973b7902c | `index.html` ← `xuyen-khong/game/san-tap.html`; `src/san-tap/*.js`, `src/render/{painted,lowpoly,gop,chars-data}.js`, `src/vo/rig.js`, `src/trang-phuc.js`, `src/ngua.js`, `src/am-thanh.js`, `lib/three.{module,core}.js`. Thử: `node xuyen-khong/game/test/san-tap-bot.cjs all` (server cổng 8765) |
| Bộ vật dụng | 83fb5c05-0c35-42aa-adf0-af2a15706e9a | `thiet-ke/vat-dung/*` + `chars-data.js`, `painted.js`, `lowpoly.js` + `three.*.js` từ `game/lib/` |
