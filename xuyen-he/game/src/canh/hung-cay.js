/* 2.3 Hùng "Trâu Cày" – kéo cày thay trâu (THOAI.md), phần trước trận chuồng tạm. Ruộng bùn (−6.4, 20.2) phía nam đường làng.
   Hướng 0° = nhìn +z (xuống ruộng), 180° = nhìn về đường. */
export default {
  ten: 'Hùng kéo cày',
  bo: 'lang_ben_do',
  goc: {
    rong: '-1.8,3.6,14 nhin -6.4,0.8,19.6',
    bo: '-9.8,2.2,15.6 nhin -6.6,0.9,18.2',
  },
  kich: `
@troi chieu
@vai hung -6.4,20.6 180
@lam hung dat
@vai phong -6.6,16.2 0
@vai khai -5.6,15.6 10
@vai khoa -7.4,15.4 350
@cam rong
@sang 1

*(Một thanh niên to như hộ pháp đang kéo cày giữa ruộng, mồ hôi nhễ nhại.)*
@di hung -6.4,19.2 2.2
@can khai 0.8
> **Khải:** Thằng kia kéo cày bằng tay à?
@lam hung dung
@can hung 0.8
> **Hùng:** Bằng vai chứ. Trâu bị bọn công ty dắt đi rồi. Bảo nhà tao "nợ tiền thuê đất".
> **Hùng:** Nhà tao làm gì có thuê đất của ai. Ruộng nhà tao từ đời cụ.
@can khoa 0.8
> **Khoa:** Hùng. Tớ Khoa đây, cháu ông giáo.
@can hung 0.8
> **Hùng:** À, thằng kính. Lớn tướng rồi.
@can phong 0.8
> **Phong:** Thế trâu nhà mày giờ ở đâu?
@can hung 0.8
> **Hùng:** Chuồng tạm của công ty, sau bãi bồi. Sáu thằng canh.
@can phong 0.8
> **Phong:** Thế thì đi lấy về.
@di hung -6.4,18 1
@can hung 0.8
> **Hùng** *(bỏ cày xuống)*: …Ông này nói ít mà nghe được đấy.
@cam bo 1.2
@cho 1
@toi 1.2
`,
};
