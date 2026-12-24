/* 🎬 4.1 Đê kè – bia Tập đoàn V (THOAI.md). Bộ cảnh bai_gio: ông già vá lưới ngồi trên mặt kè cạnh bia V (−30, −4.2).
   Chỉ đường: hỏi ông Năm Lưới dưới bến, hoặc con Na. Cờ de_ke. */
export default {
  ten: 'Đê kè – bia V',
  bo: 'bai_gio',
  phu: { giavaluoi: { n: 'Ông già vá lưới', look: { h: .95, w: .95, skin: '#a8703f', hair: '#e8e4d8', hs: 'short', top: '#4f6b8a', topT: 'ao', pants: '#2a2a2e', shoes: '#3a3a40', acc: [], layer: ['rolled'], old: 1 } } },
  goc: { bia: '-27,1.6,-1 nhin -30,1,-4' },
  kich: `
@troi bien
@vai giavaluoi -28,-2.6 250
@lam giavaluoi ngoi
@vai phong -31.4,-2.4 80
@vai khoa -32.2,-3.4 30
@vai khai -32.8,-1.8 80
@vai vy -33.6,-2.8 80
@cam bia
@sang 1
@can giavaluoi 0.8
> **Ông già vá lưới:** Tụi bây ở đâu tới? Đừng đứng sát mép, sóng chiều hay đánh lên.
@quay khoa -30,-4.2
@can khoa 0.8
> **Khoa** *(đọc bia)*: Lại V. Cầu Bãi Sậy, đường lên Bản Mây, giờ là kè biển.
@can giavaluoi 0.8
> **Ông già vá lưới:** Năm kia bão, nước tràn vô tới chợ. Năm ngoái người của V tới làm cái kè này. Năm nay bão, làng hông ướt một cái chân.
> **Ông già vá lưới:** Còn bên resort kia thì đào cát làm hồ bơi, sóng giờ đánh vô chỗ khác. Ai làm, ai phá, dân biết hết.
@can phong 0.8
> **Phong:** Ông có thấy xe tải vàng chở mấy thanh niên tới đây không ạ?
@can giavaluoi 0.8
> **Ông già vá lưới:** Thấy thì thấy… mà hỏi ông Năm Lưới dưới bến, ổng biết nhiều hơn. Hoặc con Na. Mà con Na thì dữ lắm nghen.
@co de_ke
@toi 1
`,
};
