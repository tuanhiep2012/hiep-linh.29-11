/* 3.5 Sau nhà Lý Bạ – A Páo xin đi theo (THOAI.md). Lựa chọn: TT A Páo +1 / câu khác. Cờ apao_nhap_doan, QM +10. */
export default {
  ten: 'A Páo xin đi theo',
  bo: 'ban_may',
  goc: { nha: '-5.4,2.4,-12.6 nhin -8,1.2,-17' },
  kich: `
@troi chieu
@vai bame -8.4,-16.6 20
@lam bame ngoi
@vai apao -6.8,-14.6 190
@vai phong -6.4,-13 10
@vai khai -5.2,-13 30
@vai khoa -7.6,-12.8 350
@cam nha
@sang 1
@can apao 0.8
> **A Páo:** Anh cho em đi theo. Em chỉ đường núi cho. Mà… em chưa thấy biển bao giờ. Nghe bảo các anh còn ra biển.
▸ Chọn
- **"Hỏi bà em đã."** TT A Páo +1
@can bame 0.8
> **Bà Mế:** Đi đi. Mang sổ về cho mế. *(quay vào dệt tiếp)*
- **"Đi thì phải theo sát tao."**
@can apao 0.8
> **A Páo:** Em đi trước anh mới đúng chứ, đường núi mà!
▸ Hết
@co apao_nhap_doan qm=10
@chu A PÁO NHẬP ĐOÀN
@cho 2
@chu
@toi 1
`,
};
