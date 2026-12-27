# Bá Vương Xuyên Không – Tài liệu thiết kế game (GDD)

## 1. Tổng quan
Phong xuyên không về thời Trần (1284–1288). Game **hành động + chỉ huy theo thời gian thực**: người chơi điều khiển Phong đánh tay trong trận, đồng thời ra lệnh cho ngũ (rồi cả đô) của mình. Thắng trận nhờ ba thứ cùng lúc: **tay đánh, lệnh đúng lúc, và đúng giờ con nước**. Không thể một mình chém hết; một ngũ biết giữ đội hình thắng mười tên đánh lẻ.

*Đã chốt (người dùng chọn): mô hình ba tầng chi tiết · đánh có nhịp · lệnh + đội hình + khắc chế · sĩ khí và cờ hiệu · con nước và địa hình · sa bàn trước trận · đấu tướng giữa trận. Thêm (tham khảo *Kingdom*): trận lớn nhiều ngày · mũi xuyên chém tướng · tướng có tính cách · cắt cảnh toàn cảnh khi trận đổi chiều · chỉ vài đồng đội cốt truyện có tên. Thêm: cấp Phong + cấp ngũ, thuần thục vũ khí, đồ 5 bậc, bảo khí có truyện (§5).*

## 2. Điều khiển
| Phím | Điện thoại | Việc |
|---|---|---|
| WASD / mũi tên | Cần trái | Đi; giữ Shift: chạy (tốn thể lực) |
| J | Nút Đánh | Đòn nhẹ; bấm liền thành chuỗi theo vũ khí |
| K | Nút Mạnh | Đòn nặng; giữ để tụ lực (phá đỡ, phá khiên) |
| L | Nút Đỡ | Giữ: đỡ (tốn Trụ). Bấm đúng lúc đòn tới: **gạt** – địch mất Trụ, mở đòn phản |
| Space | Vuốt cần | Né / lăn (tốn thể lực, có khoảnh khắc không trúng đòn) |
| Q | Chạm ô vũ khí | Đổi vũ khí thứ hai |
| F | Nút Ném | Ném đồ (đá, dao, lưới, đuốc); giữ để ngắm |
| H | Nút Hô | Hô "Sát Thát!": tốn Khí, vực sĩ khí ngũ quanh mình |
| I | Nút Chiêu (khi Khí đầy) | Chiêu lớn của vũ khí; chặng 4: chiêu ghép |
| E | Nút Dùng | Nhặt đồ, cắm/nhổ cờ, châm lửa, kéo đồng đội dậy, lên ngựa, lên thuyền |
| Giữ O | Giữ nút Lệnh | **Vòng lệnh**: thời gian chậm còn 1/4; chọn ngũ (1–4) rồi chọn lệnh / đội hình |
| Z / X / C / V | Bốn nút nhỏ quanh nút Lệnh | Lệnh nhanh cho ngũ đang chọn: Theo ta · Giữ chỗ · Xông (vào chỗ đang nhìn) · Rút |
| Tab / Esc | Nút ☰ | Menu: sổ công, túi đồ, nhật ký, sa bàn (xem lại kế hoạch) |
| Space / Enter / chạm | Chạm | Tiếp thoại (chọn bằng 1–9) |

## 3. Nhân vật và chỉ số
**Phong**
| Chỉ số | Ý nghĩa | Hồi |
|---|---|---|
| **Máu** | Hết máu: gục; đồng đội kéo dậy được một lần mỗi trận, lần hai thì thua trận | Thuốc, băng bó ở chỗ an toàn |
| **Thể lực** | Vung vũ khí, chạy, né. Cạn: đòn chậm, không né được | Tự hồi khi không vung |
| **Trụ** (độ vững) | Đỡ đòn làm tụt Trụ; cạn thì loạng choạng, mở sơ hở | Tự hồi khi không bị đánh; gạt đúng hồi nhanh |
| **Khí** | Đầy dần khi đánh trúng, gạt đúng, hạ đội trưởng. Dùng cho Hô và Chiêu lớn | Chỉ hồi bằng đánh |
| **Thương** | Đòn nặng, tên trúng làm giảm Máu tối đa tới khi băng bó | Băng bó sau trận hoặc ở trạm cứu thương |

**Giáp** chia ba bậc theo xưởng (`trang-phuc.js`): không giáp · giáp da / vảy đơn · giáp chính quân · giáp tướng. Giáp giảm sát thương theo **kiểu đòn**, nặng thì chậm và tốn thể lực hơn:

| Giáp | Chém | Đâm | Đập | Tên | Tốc độ |
|---|---|---|---|---|---|
| Không giáp | 0 | 0 | 0 | 0 | 100% |
| Da, vảy đơn | −25% | −15% | −10% | −30% | 95% |
| Chính quân | −45% | −30% | −15% | −55% | 90% |
| Tướng | −55% | −40% | −20% | −65% | 85% |

**Vũ khí** mỗi món có: tầm (đúng chiều dài mô hình), tốc vung, kiểu đòn (chém / đâm / đập), sát thương, sức phá Trụ, sức phá khiên. Chuỳ, rìu "đập" nên mạnh với giáp; nỏ xuyên giáp; giáo đâm, chặn kỵ.

**Lính và đầu ngũ** dùng cùng bộ chỉ số nhưng gọn: Máu, Trụ, loại (khiên / giáo / nỏ / cung / mai phục / kỵ), bậc giáp, **sĩ khí của ngũ** (chung cả ngũ, xem 8.1).

## 4. Chiến đấu – đánh có nhịp
- **Đòn có báo hiệu:** trước mỗi đòn địch có tư thế lấy đà rõ ràng. Lóe **vàng** = gạt được; lóe **đỏ** = đòn không đỡ được (quét, húc khiên, đập chuỳ), phải né. Lính thường báo chậm, trùm báo nhanh và hay đánh nhử.
- **Gạt và phản:** gạt đúng làm địch mất nhiều Trụ; Trụ địch cạn thì mở **đòn kết** (hạ nhanh) hoặc **bắt sống** (đánh sống dao, cán giáo – có công ghi sổ).
- **Bị vây không bị đánh dồn:** địch xếp lượt, cùng lúc chỉ 2–3 tên ra đòn với Phong (người khác dàn vòng, chờ, hoặc bắn). Giữ nhịp đánh mà vẫn thấy trận đông.
- **Đánh trúng theo vũ khí:** mỗi vũ khí có một đoạn thẳng từ chuôi tới mũi; giữa hai khung hình đoạn đó quét qua ai thì trúng người đó. Giáo đâm trúng người thứ hai nếu đủ dài; đao dài quét trúng cả vòng; vung trúng khiên thì bật lại.
- **Đánh sườn, đánh sau:** gấp rưỡi sát thương và không bị gạt. Áp dụng cho cả lính hai bên, nên đội hình và hướng đứng rất quan trọng.
- **Một mình không thắng được trận:** địch đông dần theo thời gian, chỉ ngừng khi sĩ khí phe địch về không (xem 8.1). Phong đánh giỏi đến đâu cũng phải dùng ngũ.
- **Đòn tay không Xuyên Hè** giữ nguyên (đấm, đá, túm, quật) cho lúc rơi vũ khí và cho chiêu ghép *Bảy Trăm Năm*.
- **Ngựa** (chặng 3, Chương Dương): khi cưỡi, J/K đâm và chém theo hướng phi; tốc độ ngựa cộng vào sát thương; giáo, câu liêm, dây vấp làm ngựa ngã.
- **Trên thuyền:** mạn thuyền tròng trành làm tụt Trụ hai bên; xô địch rơi xuống sông là hạ ngay.

### 4.1 Chuỗi đòn, kết đòn, chiêu, phản đòn (bản thử ở sân tập)
| | Cách bấm | Hiệu quả |
|---|---|---|
| Chuỗi 3 nhịp | Đánh ×3 (bấm sớm được nhớ, nối ngay) | Nhịp 1 chém xuôi · nhịp 2 chém ngược, nhanh hơn · nhịp 3 dồn sức, lướt tới (sát ×1,35, phá Trụ ×1,7) |
| Kết đòn | Đánh mạnh ngay sau nhịp 1 / 2 / 3 | Sau 1: xoay một vòng quét quanh mình, quật ngã lính giáp nhẹ · Sau 2: hất, phá Trụ ×2,4 · Sau 3: nện vùng 1,9 m, quật ngã. Tên theo họ vũ khí (cán dài: Quét ngang / Hất cán / Đâm xuyên; tay ngắn: Xoay chém / Hất khiên / Bổ dọc; nặng: Quật vòng / Thúc cán / Nện; tay không: Quét chân / Húc vai / Quật ngã) |
| Chiêu (R, 50 Khí) | Mỗi nhóm vũ khí một chiêu | Giáo/mác: **Xông đâm** (lao 5 m xuyên hàng) · Đao dài/gậy: **Phong ba quét** (xoay hai vòng) · Gươm/khiên đao: **Liên trảm** (5 nhát một tên, nhát cuối choáng) · Chuỳ/rìu: **Nện đất** (cả vòng 3 m ngã) · Tay không: **Quật hổ** · Nỏ/cung: **Tên liên châu** (3 phát 3 tên) |
| Phản đòn | Gạt thành công rồi bấm Đánh trong 0,55 giây | Đòn chắc trúng kẻ vừa bị gạt, không đỡ được, phá Trụ ×3 |
- Kết đòn, chiêu, phản đòn tính là đòn nặng: không đỡ hay gạt được, chỉ né. Khí: +3 mỗi đòn trúng, +2 thêm từ đòn liên hoàn thứ 3.
- Lính thường không có kết đòn; đội trưởng và tướng có.

### 4.2 Giặc khôn, độ khó, nhịp dồn (bản thử ở sân tập, `game/src/san-tap/khon.js`)
| Độ khó | Giặc | Lượt chém cùng lúc vào Phong | Đòn đau | Khác |
|---|---|---|---|---|
| Dễ | ít lừa, đứng rải quanh chờ lượt | 1 | ×0,75 | đội trưởng không hô, không dùng chiêu |
| Vừa | vây sau lưng, giả đòn, phối hợp | 2 | ×1 | |
| Khó | vây gắt, đánh lén nhiều | 3 | ×1,25 | mỗi đợt thêm 1 tên |
- **Vây:** tên chưa tới lượt chia nhau đứng hai bên và sau lưng. Khi Phong đang bận (vung, đỡ, trúng đòn), tên đứng sau lưng có thể **đánh lén** – trên đầu hiện dấu đỏ "!" để người chơi kịp quay.
- **Nhử, đổi nhịp:** vung giả rồi thu (dụ gạt hụt), đánh thật ngay sau đó; khoảng nghỉ giữa các đòn lúc dồn lúc thưa. Thấy Phong đỡ quá 0,7 giây thì đánh mạnh hoặc đẩy khiên để phá đỡ.
- **Phối hợp:** lính khiên không chiếm lượt – khiên giữ chân trước mặt cho đao chém. Cung chờ lúc Phong bận mới bắn, bị áp sát thì chạy giãn ra. Đội trưởng hô **"Vây lấy nó!"** (ngũ +15 sĩ khí, thêm một lượt chém, đánh lén gấp đôi trong 6 giây); đội trưởng ngã thì ngũ −30 sĩ khí.
- **Kiểu riêng theo loại:** khiên tiến sau khiên, đẩy khiên phá Trụ · đao dồn ép, chuỗi 2 nhịp · gươm nhanh, chuỗi 3 nhịp rồi né lùi · cung giữ cự li · đội trưởng, tướng nạp Khí khi giáp chiến và dùng chiêu theo vũ khí.
- **Nhịp dồn:** giặc tới theo đợt có băng rôn "ĐỢT n", giữa các đợt "NGHỈ LẤY SỨC" (hồi máu, thể lực), đợt cuối có đội trưởng. Bài 5 "Đấu loạn" ở sân tập dạy riêng cách đánh đông.
- Lính đóng giặc ở các bước đầu Bài 1 giữ kiểu đánh dễ đoán để tập đỡ, gạt, né.

## 5. Phát triển sức mạnh – cấp, thuần thục, đồ
*Đã chốt (người dùng chọn): cấp Phong và cả ngũ · vũ khí, giáp 5 bậc theo nguồn gốc · bảo khí có truyện hư cấu gắn sử · lấy đồ bằng mua và rèn, chiến lợi phẩm, thưởng công và nhiệm vụ.*

Ba đường mạnh lên đi song song, mỗi đường trả lời một câu hỏi: **cấp** (Phong khoẻ tới đâu), **thuần thục** (Phong quen món nào), **đồ** (Phong cầm gì, mặc gì). Chức và số ngũ vẫn theo mốc truyện (KICH_BAN 8.2b); sổ công vẫn là thanh thưởng (8.2c).

### 5.1 Cấp của Phong
- **Cấp 1–30**, có **trần theo chặng**: chặng 1 tới cấp 8, chặng 2 tới 15, chặng 3 tới 22, chặng 4 tới 30. Đủ trần thì kinh nghiệm dồn sang sổ công, không phí.
- **Kinh nghiệm** từ:
  - Trận: hạ lính 5, đội trưởng 30, trùm 150; bắt sống ×1,5; thưởng hết trận theo sao (giữ người, giữ dân, giữ cờ).
  - Việc vặt ở làng (kéo bễ, vác thóc, đưa đò): 10–40.
  - Bài ở sân tập: lặp được, mỗi lần sau được ít hơn (100% → 50% → 20%).
- **Mỗi cấp +3 điểm** chia vào: Máu (+6/điểm), Thể lực (+5), Trụ (+5), Khí (nạp nhanh +4%).
- **Mỗi 5 cấp chọn một nết** (1 trong 2), ví dụ:

| Cấp | Chọn một |
|---|---|
| 5 | **Mắt tinh** (cửa sổ gạt +0,05 giây) · **Da dày** (đòn thường −10%) |
| 10 | **Chân vững** (kỵ quật khó ngã) · **Chạy dai** (chạy tốn thể lực −30%) |
| 15 | **Hô vang** (Hô xa thêm 4 m, tốn Khí −10) · **Tay nhanh** (đổi vũ khí tức thì, đòn đầu sau khi đổi nhanh hơn) |
| 20 | **Đọc trận** (thấy khe hở và tướng giặc trên bản đồ nhỏ sớm hơn) · **Lì đòn** (bị choáng ngắn hơn một nửa) |
| 25 | **Một hơi** (đầy Khí thì chiêu ghép mạnh thêm) · **Che bạn** (đứng cạnh đồng đội thì đồng đội −20% sát thương) |

### 5.2 Thuần thục vũ khí
- Mỗi **nhóm vũ khí** (cán dài, tay ngắn, nặng, bắn, tay không – như bảng chiêu ghép ở KICH_BAN 8.1) có 5 bậc: **Vụng → Quen → Thạo → Tinh → Bậc thầy**. Tăng khi đánh trúng, gạt, hạ người bằng món đó.
- **Mở:** Quen = đòn nặng tích lực · Thạo = đường võ thứ hai (**phải có thầy dạy** – qua bậc này là một màn tập với thầy) · Tinh = nhát cuối chiêu ghép mạnh hơn · Bậc thầy = mở dòng truyện cuối của bảo khí cùng nhóm.
- Đổi món nhiều thì mạnh đều; dồn một món thì lên Bậc thầy sớm. Không phạt.

### 5.3 Cấp của ngũ
- **Lính không tên** lên cấp nếu sống qua trận: **Tân binh → Quen trận** (1 trận) **→ Lính cứng** (3) **→ Lính già** (6). Mỗi bậc thêm Máu, tay nghề (né, đỡ đúng lúc nhiều hơn), giữ hàng tốt hơn. Lính già có tên gọi tắt do Mực đặt (*"lão Mũi Đỏ"*) và có thể lên làm đầu ngũ khi Phong lên phó đô.
- Lính gục trong trận địch không kéo về được thì mất cả cấp; vì thế giữ người có giá thật, nối với **mũi xuyên** (§8.7) và sổ công "giữ quân".
- **Người có tên** (Đá, Lụa, A Sáng, Chớp…) lên cấp theo cốt truyện và sổ công, mỗi người một **thang tài 3 nấc** (vd Đá: húc khiên → đập cửa thành → giữ hàng không lùi; Lụa: nỏ xuyên → bắn cờ → bắn hai phát). Họ không chết ngoài kịch bản.

### 5.4 Năm bậc đồ
| Bậc | Màu viền | Nguồn | Sức (so Thường) | Độ bền | Đặc điểm |
|---|---|---|---|---|---|
| **Thường** | nâu đất | lò làng, đồ nhặt | ×1,00 | thấp | – |
| **Tốt** | rêu | lò Đá, chợ lớn | ×1,12 | vừa | – |
| **Quân khí** | chàm | kho triều: thưởng công, nhặt từ giặc mặc giáp | ×1,25 | cao | có dấu kho; **giáp quân khí phải có chức mới được mặc** (chính quân trở lên) |
| **Danh khí** | son | thợ giỏi có tên rèn riêng, trùm phụ rơi | ×1,38 | cao | **một nét riêng** (vd *Lưỡi mỏng*: phá Trụ +20% · *Cán dẻo*: cửa sổ gạt rộng hơn · *Khiên dày*: đỡ tên không mất Trụ) |
| **Bảo khí** | vàng thếp | nhiệm vụ, trùm chính, thưởng lớn – **mỗi món chỉ có một chiếc** | ×1,50 | không gãy (vẫn sửa) | một nét riêng + **truyện** (mở dần theo thuần thục) + một hiệu ứng nhỏ gắn truyện. Danh sách ở KICH_BAN 8.1c |

- **Giáp** đi cùng bảng giáp ở §3: Thường = áo vải dày · Tốt = giáp da, vảy đơn · Quân khí = giáp chính quân · Danh khí = giáp chính quân rèn riêng · Bảo khí = giáp có truyện. Hình trong game lấy đúng từ Xưởng nhân vật (`trang-phuc.js`), viền màu theo bậc.
- **Độ bền:** vũ khí mòn khi đỡ đòn và chém vào giáp, giáp mòn khi trúng đòn. Hết bền thì yếu đi một nửa (không mất). Sửa ở lò rèn bằng tiền đồng, hoặc ở đêm trại nếu có Đá.
- **Rèn:** Thường → Tốt ở lò Đá (tiền + sắt). Tốt → Danh khí chỉ thợ có tên làm được (Đá từ chặng 2; một lò ở Thăng Long; thợ rèn trong quân chặng 4), cần **vật liệu hiếm**: gỗ lim già, sừng trâu, da cá đuối bọc chuôi, sắt luyện ba lần. Không rèn ra bảo khí.
- **Không ngẫu nhiên:** mỗi loại giặc có bảng rơi cố định (đội trưởng luôn rơi một món Tốt, lính giáp đôi khi rơi Quân khí). Không rương may rủi, không mua bằng tiền thật.

### 5.5 Vật phẩm
| Món | Dùng | Có ở |
|---|---|---|
| Cao lá | hồi Máu chậm trong 10 giây | chợ, bà lang, nhặt |
| Băng vải | gỡ Thương (lấy lại Máu tối đa) – chỉ ở chỗ an toàn | chợ, trạm cứu thương |
| Cơm nắm, bánh chưng | hồi Thể lực tối đa trong trận | làng, thưởng của dân (Lòng dân) |
| Tên, đá, dao ném | ô đồ ném | lò, chợ, nhặt |
| Bùi nhùi, dầu trẩu | đốt thuyền, cầu phao, kho lương | từ chặng 1 (3.7) |
| Rượu làng | đêm trại: cả ngũ +10 sĩ khí đầu ngày sau | chợ, dân biếu |
| Vật liệu hiếm | rèn Danh khí | trùm, nhiệm vụ phụ, chợ phiên |
| Sổ, thư, tín vật | mở nhiệm vụ phụ, dẫn tới bảo khí | người làng, tù binh |

- **Trong trận** mang: hai vũ khí, một ô đồ ném, **bốn ô nhanh** (phím 1–4 khi không mở vòng lệnh). Túi đồ đầy đủ mở ở làng, đêm trại và sa bàn: thẻ *Vũ khí · Giáp · Vật phẩm · Sổ bảo khí*.
- **Không lấy đồ trong nhà dân** (luật của game): đồ nhặt chỉ từ giặc và trên sân trận.

### 5.6 Cày mà không phá nhịp truyện
- Chỗ cày có chủ đích: **sân tập** (bài lặp, bài thử có sao), **việc vặt** ở làng, **trận lặp** đã đánh (chọn từ sổ của Mực, đổi giờ con nước để khác đi), **nhiệm vụ phụ** dẫn tới bảo khí.
- Trần cấp theo chặng và kinh nghiệm việc lặp giảm dần: người cày nhiều mạnh hơn rõ, nhưng không đi xuyên game được bằng số. Người không cày vẫn qua được, vì trận chính chủ yếu thắng bằng tay đánh và lệnh.

## 6. Kinh tế
- Có **tiền đồng** và **Lòng dân** (KICH_BAN 8.3). Tiền mua đồ Thường/Tốt, vật phẩm, vật liệu, trả tiền rèn và sửa; Lòng dân mở tin tình báo trên sa bàn và quà của dân (cơm nắm, rượu làng, đôi khi một món đồ cũ có truyện).
- **Bán chiến lợi phẩm** đồ giặc ở chợ (giá thấp); đồ Quân khí có dấu kho thì nộp lại kho đổi lấy công, không bán được.
- **Giá theo chặng:** kinh thành sắp trống (4.1) giá lên từng giờ; mùa phản công (chặng 3) đồ rẻ và nhiều.
## 7. Di chuyển giữa vùng (xe / đi bộ / …)
## 8. Hệ thống riêng của game này

### 8.1 Sĩ khí và cờ hiệu
- **Sĩ khí** 0–100, mỗi ngũ một thanh (ta và địch). Phe nào tổng sĩ khí về 0 thì vỡ trận: lính bỏ chạy, quăng vũ khí, có thể bắt tù binh.
- **Tăng:** Phong đứng gần (cộng ít), Phong **hô** (tốn Khí, cộng nhiều trong vòng 10 m), cờ ngũ còn đứng, hạ đội trưởng địch, thắng đấu tướng, cứu đồng đội, cảnh 🎺 trước trận (vào trận với sĩ khí cao).
- **Giảm:** bị đánh sườn / sau, mất đầu ngũ, cờ ngũ đổ, kỵ binh xông vào, lửa cháy gần, thấy ngũ bên cạnh vỡ.
- **Mức:** trên 70 hăng (đánh nhanh hơn, không lùi); 30–70 bình thường; dưới 30 dao động (đánh chậm, tự lùi, không giữ đội hình); 0 vỡ.
- **Cờ hiệu là vật trên sân:** mỗi ngũ có một lính cầm cờ (cờ lưng hoặc cờ cán). Cờ đổ thì nhặt lên được (E). Bắn hạ cờ địch bằng cung, nỏ, đá ném. **Cắm cờ** ở một điểm (bến, đầu cầu, đồi) = chiếm điểm đó. Cướp cờ địch được ghi sổ công.

### 8.2 Lệnh, đội hình, khắc chế
- **Vòng lệnh** (giữ O): thời gian chậm còn 1/4, không dừng hẳn, để nhịp hành động không đứt. Chọn ngũ, rồi chọn lệnh hoặc đội hình. Lệnh nhanh Z/X/C/V không cần mở vòng.
- **Lệnh:** Theo ta · Giữ chỗ · Xông (vào điểm / người Phong đang nhìn) · Rút (về chỗ Phong hoặc điểm tập kết) · Bắn tự do / Bắn tập trung (cung, nỏ) · Mai phục (nằm im tới khi địch vào tầm).
- **Đội hình:**

| Đội hình | Hợp với | Mạnh | Yếu |
|---|---|---|---|
| Hàng khiên | Khiên, giáo | Chặn tên phía trước, giữ cầu, giữ bến | Chậm, sườn hở |
| Mũi giáo | Giáo | Chặn kỵ, đâm xuyên hàng đầu | Bị cung bắn, bị đánh sườn |
| Tản ra | Mọi loại | Ít thương vong vì tên, lửa; chạy nhanh | Dễ bị kỵ xông |
| Vòng tròn | Mọi loại | Không có sườn, giữ người bị thương | Không tiến được |
| Hàng bắn | Cung, nỏ | Bắn loạt mạnh | Bị áp sát là vỡ |

- **Khắc chế** (sát thương ×1,5 khi đúng thế): giáo chặn kỵ · kỵ phá cung, nỏ · cung, nỏ bắn giáo, bộ chậm · khiên chặn tên · mai phục phá hàng khiên từ phía sau · chuỳ, rìu, đao dài phá khiên.
- **Mở dần theo chặng:** chặng 1 một ngũ, lệnh nhanh; chặng 2 thêm đội hình và hai ngũ; chặng 3 ba ngũ, lệnh Mai phục, cưỡi ngựa; chặng 4 cả đô (bốn ngũ), lệnh theo cánh và gọi Cò truyền tin cho ngũ ở xa (lệnh tới chậm vài giây).
- AI ngũ mở rộng từ `dong-doi.js`: mỗi đầu ngũ có hồ sơ (Đá liều, Lụa cẩn thận, A Sáng thích vòng sau), nên cùng một lệnh mỗi ngũ làm hơi khác.

### 8.3 Con nước và địa hình
- **Mực nước là đồng hồ trận.** HUD có một cây cọc nhỏ với vạch rêu; nước lên xuống theo lịch của từng trận. Nhiều trận thắng nhờ **giữ được tới giờ nước** chứ không nhờ hạ hết địch (Bạch Đằng: giữ chân thuyền giặc tới khi nước ròng, cọc lộ).
- **Nước:** sâu thì chỉ bơi (không cầm vũ khí dài, giáp nặng chìm nhanh); nông ngang gối thì chậm 30%; thuyền mắc cạn khi nước rút, nghiêng, lính trên đó mất Trụ.
- **Bùn, bãi cọc:** bùn chậm 40%, kỵ không vào được; cọc làm thuyền thủng, chặn đường.
- **Sương:** tầm nhìn và tầm bắn giảm; khối quân xa mờ đi; hợp để mai phục.
- **Đêm:** địch chỉ thấy Phong ở gần; đuốc làm lộ chỗ; hạ lính canh không gây tiếng (lối đánh của A Sáng).
- **Lửa:** lan theo gió trên thuyền, cầu phao, kho lương; làm sĩ khí gần đó giảm; đẩy địch xuống nước.
- **Mưa** (Như Nguyệt): dây cung, dây nỏ nhão, bắn yếu; đất trơn, né trượt xa hơn.

### 8.4 Sa bàn trước trận
- Mỗi trận lớn mở bằng **sa bàn**: bàn cát low-poly nhìn từ trên, có sông, cọc, quân hai bên bằng thẻ gỗ, và lịch con nước của trận.
- **Chọn:** đường đánh (2–3 lối, có lối chỉ mở khi sổ công đủ – xem KICH_BAN 8.2c), chỗ xuất phát của từng ngũ, đồ mang theo (hai vũ khí + một ô ném), tên, thuốc, khiên dự phòng – mua bằng tiền đồng.
- **Tin tình báo:** tù binh bắt được ban đêm, lời dân (Lòng dân cao) mở thêm thông tin trên sa bàn: chỗ địch giấu kỵ, giờ thuyền địch tới.
- Mực đứng bên sa bàn, ghi chú bằng chữ của cậu ta; Đại vương hoặc tướng giao nhiệm vụ chính, nhiệm vụ phụ (cứu dân, cướp cờ, giữ người).
- **Sau trận:** bảng thương vong, sổ công, chọn thưởng (người, tiền đồng, cờ hiệu, quyền chọn đường). Người chết trong ngũ không quay lại; ngũ được bù bằng người mới.

### 8.5 Đấu tướng giữa trận
- Đến gần tướng hoặc trùm địch thì có thể **thách đấu** (E): quân hai bên lùi lại thành vòng tròn, đứng xem và hò reo theo từng đòn; người ngoài không chen vào.
- Thắng: phe địch mất nhiều sĩ khí, có khi vỡ luôn; Phong học được chiêu của trùm (bảng trùm ở KICH_BAN 8.1). Thua: Phong bị đẩy ra khỏi vòng, không chết, nhưng sĩ khí ta giảm. Chạy ra khỏi vòng giữa chừng cũng mất sĩ khí.
- Trùm có nhiều pha: hết một thanh Trụ thì đổi lối đánh (Thiết Lặc vứt khiên đập chuỳ hai tay; Bột Nhĩ quăng vũ khí, chuyển sang vật).
- Tướng địch cũng có thể thách đầu ngũ của Phong; người chơi chọn đỡ thay hay để đầu ngũ tự đấu.
> **Tham khảo cách đánh trận của manga chiến trận *Kingdom*** (chỉ lấy cơ chế và cách kể; không lấy nhân vật, tên, hình, chiêu). Ba ý được chọn: trận lớn nhiều ngày, mũi xuyên chém tướng, tướng có tính cách; kèm cách kể bằng cắt cảnh toàn cảnh ngắn (§8.9). Đồng đội: chỉ vài người cốt truyện có tên, còn lại là lính bổ sung không tên.

### 8.6 Trận lớn nhiều ngày
- Ba trận lớn kéo dài **hai đến ba ngày** (bảng ở KICH_BAN 8.4b); các trận khác vẫn một ngày.
- **Chiến trường chia ba cánh** (trái · giữa · phải), mỗi cánh có một tướng ta và một tướng giặc. Phong chỉ đứng ở một cánh; hai cánh kia đánh **bằng con số** (khối xa, §14) và đổi theo quyết định của người chơi lẫn tính cách hai tướng (§8.8).
- **Một ngày trận** ≈ 8–12 phút chơi: sáng giáp trận → giữa ngày một biến cố (kỵ đánh sườn, nước đổi, tướng xuất trận) → chiều có lệnh thu quân (trống ba hồi). Không phải hạ hết giặc; mục tiêu là **giữ hoặc đẩy vạch chiến tuyến** của cánh mình và hoàn thành nhiệm vụ ngày.
- **Đêm ở trại** (đi bộ, không đánh, ~3–5 phút):
  - *Chữa thương:* người bị thương nặng nghỉ ngày sau; thuốc mua bằng tiền đồng rút ngắn.
  - *Bổ sung:* ngũ được bù lính không tên (tuỳ Lòng dân và sổ công).
  - *Nghe tin:* tù binh bắt sống ban ngày khai ra một điều (chỗ giấu kỵ, tướng nào ốm, giờ thuyền tới) – hiện thêm trên sa bàn.
  - *Chọn việc cho ngày mai:* một trong 2–3 nhiệm vụ (giữ cánh, làm mũi xuyên §8.7, đi vòng tập hậu, đốt lương ban đêm) – chọn cái này thì cánh khác thiếu người.
  - *Cảnh lắng:* một cuộc nói chuyện bên lửa với một người có tên.
- **Tích luỹ giữa các ngày:** máu Phong hồi đầy; thương của lính, sĩ khí ngũ (giữ một nửa phần lệch so với 50), vạch chiến tuyến ba cánh, số quân khối xa được **giữ sang ngày sau**. Thua một ngày không thua cả trận: vạch lùi, ngày sau khó hơn.
- **Lưu:** tự lưu đầu mỗi ngày và mỗi đêm (`xk_`).

### 8.7 Mũi xuyên chém tướng
- Nhiệm vụ đặc biệt của ngũ Phong (từ chặng 2 trở đi): làm **mũi dùi** đâm xuyên trận giặc nhắm vào **tướng** hoặc **cờ tiết chế** của một cánh.
- **Cách chơi:**
  1. Chờ thời: hai bên giáp trận, hàng giặc dày. Thanh **"Khe hở"** tăng khi cánh ta đè được giặc, khi kỵ ta đánh sườn, hoặc khi Phong hạ đội trưởng.
  2. Xé hàng: đủ khe thì Phong ra lệnh **Mũi giáo + Xông** đúng hướng tướng giặc. Ngũ chạy thành mũi tên, người hai bên sườn chặn lính giặc ép vào; ai rời mũi thì bị bỏ lại.
  3. Tới cận vệ: tướng giặc có vòng cận vệ (3–6 người giỏi). Phá vòng, rồi **đấu tướng** (§8.5) hoặc **hạ cờ**.
- **Thành:** chém tướng hoặc bắt sống (công lớn nhất sổ công) → cánh giặc ấy mất phần lớn sĩ khí, thường vỡ ngay; cờ giặc đổ thì khối xa của cánh ấy lùi. **Hỏng:** khe khép lại, ngũ bị kẹp giữa hai hàng – phải ra lệnh Vòng tròn rồi Rút; người gục ở trong trận địch không kéo về được.
- **Giá:** đây là chỗ ngũ dễ mất người nhất. Tướng ta (§8.8) có khi cấm xuyên khi khe chưa đủ; xuyên trái lệnh mà thành vẫn được công, nhưng sổ công ghi thêm một lần "trái lệnh".

### 8.8 Tướng có tính cách
Mỗi tướng (cả hai phe) có **một kiểu** và hai đến ba **thói quen** – quyết định cánh của họ đánh ra sao khi người chơi không đứng đó, và là thứ sa bàn bắt người chơi đoán.

| Kiểu | Cách đánh | Điểm mạnh | Điểm yếu (để người chơi lợi dụng) |
|---|---|---|---|
| **Bản năng** | Đọc "hơi trận", đổi hướng đột ngột, tự xuất trận khi thấy khe | Khó đoán, hợp mũi xuyên, quân hăng (+sĩ khí) | Bị nhử được; khi lao lên thì cờ chủ rời chỗ an toàn |
| **Mưu lược** | Bày bẫy, phục binh, rút giả, đánh vào con nước | Cánh khó bị phá, hay có quân ẩn | Kế đã lộ (tù binh khai, sa bàn đoán đúng) thì cứng nhắc, chậm đổi |
| **Giữ vững** | Đóng hàng khiên, không đuổi | Vạch chiến tuyến gần như không lùi | Không bao giờ tự tạo cơ hội; cánh bên cạnh phải gánh |
| **Hung bạo** | Đè bằng số, ép quân yếu lên trước | Đầu ngày rất mạnh | Sĩ khí quân dưới tụt nhanh khi chịu thiệt; dễ vỡ dây chuyền |

- **Gán tạm** (chi tiết ở KICH_BAN 1 và 8.4b): Phạm Ngũ Lão – *giữ vững*, chỉ phát tay khi chắc; Quốc Toản – *bản năng*, hay tự xông; Trần Quang Khải – *mưu lược*; Trần Bình Trọng – *giữ vững* (chặn hậu); Trần Khánh Dư – *bản năng*, liều. Phe giặc: Thiết Lặc – *hung bạo*; Bột Nhĩ – *bản năng* nhưng trọng lời; Mãnh Cát – *giữ vững*; Toa Đô – *hung bạo* (nhắc trong cắt cảnh); Ô Mã Nhi – *bản năng*, kiêu nên dễ bị nhử (Bạch Đằng); Thoát Hoan – *mưu lược* thiên về thận trọng, sẵn đường rút. Tính cách người có thật giữ đúng những gì sử chép, phần thói quen là hư cấu.
- **Trên sa bàn** (§8.4): người chơi đặt "dự đoán" cho tướng giặc mỗi cánh (họ sẽ phục binh ở đâu, lúc nào xuất trận). Đoán đúng: cánh ta bắt đầu với vạch nhích lên, mở thêm lựa chọn ban đêm. Biết kiểu tướng nhờ tù binh, lời dân, hoặc đã gặp ở chặng trước.
- **Tướng ta ra lệnh cho Phong** theo kiểu của mình (tướng mưu lược giao nhiệm vụ cụ thể; tướng bản năng chỉ nói "đi theo ta"). Lời tướng nói qua Cò chạy tin hoặc tiếng trống.

### 8.9 Cắt cảnh toàn cảnh khi trận đổi chiều
- Khi **một cánh vỡ, tướng xuất trận, mũi xuyên thành, con nước đổi, hoặc cờ chủ đổ**: máy kéo lên cao **2–3 giây** nhìn cả chiến trường (khối xa chạy, cờ đổ), thời gian chậm, chữ to kiểu tranh cuộn (vd *"Cánh trái vỡ!"*, *"Nước rút!"*), kèm **một câu bình** của một tướng hoặc Mực ("Hắn bỏ cờ lại sau lưng rồi."). Rồi máy hạ về sau lưng Phong.
- Tối đa một lần mỗi 60 giây để không phá nhịp; có thể bấm bỏ qua. Ngoài cắt cảnh, góc màn hình có **bản đồ nhỏ ba cánh** (vạch chiến tuyến + cờ) và dòng tin ngắn.
- Làm bằng lệnh cảnh có sẵn: thêm `@toan_canh <chữ> <người nói> <câu>` (máy bay lên theo đường cung, gọi khi động cơ trận phát sự kiện `doi_chieu`).
## 9. Nhiệm vụ
## 10. Cắt cảnh
## 11. Giao diện
## 12. Lưu game (localStorage, tiền tố `xk_`, 3 ô lưu)
## 13. Âm thanh (WebAudio tự tạo)
## 14. Đồ hoạ và hiệu năng – mô hình ba tầng chi tiết
| Tầng | Ai | Cách vẽ | Số người | Lệnh vẽ |
|---|---|---|---|---|
| **Gần** | Phong, đầu ngũ, tướng, trùm, ngựa, và lính đang giáp mặt Phong (trong ~8 m) | Khung xương đầy đủ như Xưởng nhân vật (`painted.js` + `macDo`, vũ khí, chiêu ở `vo/`), đánh trúng theo vũ khí | ≤ 16 | ~30/người |
| **Vừa** | Lính trong tầm đánh (8–30 m) | Gộp thân + giáp + vũ khí thành vài khối theo khớp (mở rộng `gopDa` cho phần đắp của `macDo`); 15 khớp vẫn chuyển động; AI đơn giản hơn | 60–100 | 2–3/người |
| **Xa** | Khối quân phía sau, quân trên đồi, thuyền xa | Mỗi loại lính một hình gộp tĩnh, vẽ hàng loạt (InstancedMesh: một lệnh vẽ cho cả khối); bước đi, vung tay, nhấp nhô làm bằng shader, mỗi bản lệch pha; cờ bay | 200–400 | 1/loại |
- **Chuyển tầng:** lính đi lại gần thì đổi từ Xa → Vừa → Gần; đổi ở chỗ khuất hoặc trong sương để không thấy giật. Khối quân xa đánh nhau **bằng con số** (hai khối trừ quân của nhau theo loại, khắc chế, sĩ khí); chỉ khi tới gần mới tách ra thành lính thật.
- **Mục tiêu:** 60 hình/giây máy tầm trung, 30 trên điện thoại; `hieu-nang.js` tự hạ: giảm tầng Vừa trước, rồi thưa khối Xa.
- **Quy mô mới** (KICH_BAN 8.4): giữ trần 100 lính thật (Gần + Vừa) như Xuyên Hè, thêm tới vài trăm quân khối Xa cho các trận lớn.
- Hướng đã chốt: xem `KICH_BAN.md` mục 8.5. Giữ low-poly tranh vẽ của loạt; hai bảng màu (hiện đại: 32 màu Xuyên Hè · thời Trần: gốm hoa nâu + sơn son); chuyển thời bằng nước loang; mặt nước có con nước; điểm gắn vũ khí trên khung xương; quân phục ba bậc ba phe; ánh sáng theo trận; cảnh hô hào kiểu tranh cuộn; HUD hoa văn gốm.
## 15. Kiến trúc (xem `game/BAN_GIAO.md`, `game/KHUNG.md`)
## 16. Còn để ngỏ
- Thứ tự làm thử: ~~sân tập một ngũ (đánh có nhịp, lệnh, đội hình, sĩ khí, cờ, con nước)~~ (đã có `game/san-tap.html`) → khối quân Xa + ba cánh đánh bằng con số → mũi xuyên → sa bàn + tính cách tướng → một trận hai ngày có đêm ở trại → đấu tướng → cắt cảnh toàn cảnh.
- Túi đồ: trang **Trang bị & kho** có Phong 3D xoay được (bấm món để mặc thử), 3 ô tay 1 / tay 2 / giáp, lưới ô có ảnh chụp từ mô hình 3D (viền + nền màu bậc, vạch độ bền) và bảng chi tiết (so sức đòn với tay 1, độ bền, nết, dòng truyện bảo khí). Vật phẩm, vật liệu, lò rèn, sổ bảo khí, ô nhanh trong trận và màn kết quả đều có ảnh.
- Sân tập đã có bản thử §5 (`game/src/san-tap/tien.js`): cấp, nết, thuần thục, đồ 5 bậc, rơi đồ cố định, ô nhanh, lò rèn, sổ bảo khí. Trong sân tập phím 1–4 là ô nhanh, đội hình đổi khi mở vòng lệnh.
- Cân số liệu (giáp, khắc chế, sĩ khí) sau khi chơi thử.
