/* 🎬 "Thuốc cho bà Chín" – dãy trọ cũ trong hẻm (tầng 4) rồi về trạm y tế phường. Bộ hem_pho. Cờ giup_chi_nga, QM +5. */
export default {
  ten: 'Bà Chín',
  bo: 'hem_pho',
  o: { pho: true },
  goc: { tang: '-.6,1.5,20.6 nhin -2.8,1.2,22.4', tram: '-11,1.6,-8.6 nhin -13.4,1.4,-11.2' },
  kich: `
@troi chieu
@vai bachin -2.8,22.6 110
@lam bachin ngoi
@vai phong -1.4,21.6 280
@cam tang
@sang .8
*(Leo thang bộ dãy trọ cũ. Hành lang dán chồng tờ giải toả. Bà Chín ngồi bên cửa sổ, quạt nan.)*
> **Bà Chín:** Thuốc của cái Nga à? Cái con bé ấy, ngày nào cũng gọi điện hỏi bà ăn chưa.
> **Bà Chín:** Cháu ngồi đây uống cốc nước đã. Leo bốn tầng mặt đỏ như gấc.
> **Phong:** Cháu không sao ạ. Bà uống thuốc sau bữa sáng, chị Nga dặn thế ạ.
@can bachin 1
> **Bà Chín:** Ừ. Bà ở đây ba mươi năm rồi. Giờ chúng nó bảo đi, bà biết đi đâu?
> **Phong:** Bà cứ ở đây ạ. Chưa ai ký thì chưa ai được đuổi bà.
@do thuoc_ba_chin -1
@toi .6
@vai nga -13.4,-11.2 0
@vai phong -12.8,-9.6 200
@vai khai -11.8,-9.4 220
@cam tram
@sang .6
*(Quay lại trạm.)*
> **Chị Nga:** Bà uống chưa? Tốt quá. Cảm ơn hai đứa.
> **Chị Nga:** Từ giờ có trầy xước gì thì cứ ghé, chị băng cho. Đánh nhau thì đừng, nhưng chị biết là kiểu gì các em cũng đánh.
> **Khải:** Chị nói như mẹ em.
> **Chị Nga:** Mẹ em nói đúng đấy.
@co giup_chi_nga qm=5
@chu GIÚP CHỊ NGA · QUÝ MẾN +5
@cho 1.4
@chu
@toi .8
`,
};
