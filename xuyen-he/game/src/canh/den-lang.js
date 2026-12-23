/* 🎬 CS – Đến Làng Bến Đò (THOAI.md, cuối Đường 1). Bộ cảnh lang_ben_do: đường đất dọc x ở z = 0, bến sông ở x ≈ 25,
   bãi bồi + lều Đất Vàng ở x 12–26, z 9–34. Hướng: 90° = nhìn +x (về phía sông). */
export default {
  ten: 'Đến Làng Bến Đò',
  bo: 'lang_ben_do',
  goc: {
    vao: '-24,3.2,6.5 nhin -16,0.8,0',
    ben: '19.5,2.6,4.2 nhin 24.4,1,1.6',
    bai: '12,7,-1 nhin 19,1,20',
  },
  kich: `
@troi chieu
@xe wave wave -22,0.5 90
@xe dream dream -24,-0.6 90
@vai phong 0,0
@vai khai 0,0
@len phong wave
@len khai dream
@cam vao
@sang 1.2
@chu LÀNG BẾN ĐÒ

*(Đường đất vào làng, lúa vàng hai bên. Ra tới bến sông: cột mốc "BẾN ĐÒ". Phong dừng xe, giơ điện thoại so.)*
@chay wave 21.4,0.6 6 &
@chay dream 19.8,-0.7 6.3 &
@cam theo wave -6,3.4,5 1 &
@cho 1.6
@chu
@cho 4.8
@cam ben 1.2
@quay phong 24.6,2.2
> **Phong:** …Đúng cái cột trong ảnh.
@can khai 0.8
> **Khải:** Vậy là nó đứng đúng chỗ này. Chín ngày trước.

*(Camera lia ra xa: mấy tấm bạt xanh "ĐẤT VÀNG" dựng ngoài bãi bồi, biển tôn "ĐẤT DỰ ÁN – CẤM XÂM PHẠM" cắm dọc bờ ruộng.)*
@cam bai 2.6
@cho 0.8
> **Khải:** Còn kia là ai thì khỏi đoán.
@cho 0.6
@toi 1.2
`,
};
