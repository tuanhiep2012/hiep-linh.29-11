/* 🎬 CS phản diện 1 – "Một cuộc gọi" (THOAI.md, sau trận Cai Lực). Bộ cảnh van_phong: cửa kính ở z = −3, bàn ở (0, −0.6).
   Ba Sẹo chỉ có giọng (đầu dây điện thoại, không có hình). Hướng 180° = nhìn ra cửa kính. */
export default {
  ten: 'Một cuộc gọi',
  bo: 'van_phong',
  goc: {
    sau: '1.8,2.2,1.6 nhin 0,1.7,-2.2',
    kinh: '-1.5,2.15,-2.95 nhin 0,1.95,-1.55',
    mat: '0.8,2.05,-2.9 nhin 0,2.0,-1.55',
  },
  kich: `
@troi dem
@vai caho 0,-1.55 180
@cam sau
@sang 1.6
@chu MỘT CUỘC GỌI
@cho 1.4
@chu

*(Văn phòng tầng cao trên phố, đêm. Ông Cả Hổ đứng bên cửa kính, áp điện thoại. Đầu dây: Ba Sẹo thở dốc trong bụi lau.)*
> **Ba Sẹo:** Cai Lực bị bắt rồi anh ơi… một thằng nhóc đi xe Wave, kéo cả đám…
@cam kinh 1.4
> **Ông Cả Hổ:** Bình tĩnh. Chúng nó lấy được gì?
> **Ba Sẹo:** Cái… cái sổ chấm công.
> **Ông Cả Hổ** *(im lặng)*: …Thằng nhóc chụp ảnh vẫn ở kho chè chứ?
> **Ba Sẹo:** Dạ vẫn ở đấy.
@cam mat 1.2
> **Ông Cả Hổ:** Báo Hắc Sa: bọn nhóc mà lên tới núi thì chuyển nó ra biển. Ngay.
> **Ba Sẹo:** Còn em thì sao anh?
> **Ông Cả Hổ:** Mày thì biến khỏi làng.
*(Hắn cúp máy, nhìn tấm ảnh Ba Sẹo vừa gửi: Phong, chụp lén ở bãi bồi.)*
@cam sau 2
> **Ông Cả Hổ** *(rất nhỏ)*: …Bá Vương.
@cho 1
@toi 1.6
`,
};
