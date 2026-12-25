/* 🎬 Đoạn kết 3/5 – Bãi Gió, ảnh "Thuyền ông Năm ra khơi" (THOAI.md – Ảnh kỷ niệm 3). Bộ bai_gio, bãi cát trước thuyền ông Năm (2, 7), người nhìn về bắc.
   Cờ: sua_thuyen (ông Năm đứng trên mũi thuyền), cuu_be_bin, dai_day_boi; qm>=240 cả xóm chài. Liền sang ket-pho. */
import { hang, dan } from './ket-chung.js';
export default {
  ten: 'Chuyến xe cuối hè – Bãi Gió',
  bo: 'bai_gio',
  tiep: 'ket-pho',
  phu: { bin: dan('Thằng Bin', { h: .72, top: '#e0a020', hs: 'buzz' }), tn1: dan('Thanh niên bến', { top: '#3a6a8a', hs: 'buzz', skin: '#a8703a' }), tn2: dan('Thanh niên bến', { top: '#8a3a3a', skin: '#a8703a' }),
    xom1: dan('Người xóm chài', { top: '#5a7a6a', hs: 'bun', skin: '#a8703a' }), xom2: dan('Người xóm chài', { top: '#7a6a4a', skin: '#a8703a' }) },
  goc: { anh: '5.6,1.8,-2.6 nhin 5.6,1.1,3.6 giu', duc: '9.4,1.6,1.6 nhin 8,1.5,3.8', xa: '12,3.4,-3 nhin 5,1,5' },
  kich: `
@troi sang
${hang(5.6, 3.4, 180,
    ['na', 'phong', 'tung', 'khai', 'mai', '?cuu_be_bin bin'],
    ['tn1', 'tn2', 'cout', '?cuu_be_bin thom', 'hung', 'khoa', 'vy', 'minh', 'long'],
    ['apao', 'hai', 'dai', 'trang', 'quan', '?qm>=240 xom1', '?qm>=240 xom2'])}
@vai duc 8.4,3.8 180
?sua_thuyen @vai ongnam 2,6 180
?!sua_thuyen @vai ongnam -0.6,5.6 160
@nhac ket
@cam xa
@sang 1.2
@chu BÃI GIÓ
@cho 1.2
@chu
*(Bến cá làm mới, cầu cảng lát ván. Resort đứng im, cần cẩu đã tháo. Kè đê V vẫn ở đầu đê.)*
> **Na:** Lên phố một chuyến, ăn được đúng một bữa! Thằng Phong hứa bao ăn!
> **Phong:** Hôm đó tao bao cháo Bà Sáu.
> **Na:** Cháo của Bà Sáu thì là Bà Sáu bao!
?!sua_thuyen > **Ông Năm Lưới:** Hè sau sửa nốt.
?!cuu_be_bin > **Cô Út:** Chị Thơm trực trạm, hông ra được.
@cam duc 1
> **Mai:** Cười lên!
> **Trung uý Đức:** Công an không cười trong ảnh.
> **Mai:** Thế đứng gần vào.
@di duc 7.6,3.6 .6
> **Trung uý Đức:** …Thế thôi.
@cam anh 1.2
@anh bien Thuyền ông Năm ra khơi
@sau Sau này: Na dẫn đám trẻ bến học bơi mỗi sáng. Ông Năm ra khơi, về chia cá cho cả xóm. Đức vẫn "Lửa", nhưng biên bản ngắn hơn.
@cho 4
@sau tat
@toi 1
`,
};
