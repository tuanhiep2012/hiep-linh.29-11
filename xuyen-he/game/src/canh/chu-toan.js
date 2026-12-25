/* 🎬 5.4b Chú Toàn (THOAI.md) – sáng hôm sau đột nhập, quán trà đá cô Hạnh (bộ hem_pho, bàn 2 (−0.6, 3.0)). Thoại theo cờ:
   me_biet / me_khong_biet, toan_tin / toan_cay, giup_chi_nga (→ toan_den_som). Cờ gap_toan. */
export default {
  ten: 'Chú Toàn',
  bo: 'hem_pho',
  o: { giaiToa: true },
  goc: { rong: '2.0,4.4,-1.8 nhin -0.8,0.6,2.4', ban: '1.2,2.6,1.0 nhin -0.7,0.7,3.1', tv: '0.6,1.9,1.75 nhin -2.04,2.1,1.75 giu' },
  phu: { tvtin: { n: 'TV – phát thanh viên' } },
  kich: `
@troi sang
@vai toan -1.3,3.0 90
@lam toan ngoi
@vai phong 0.2,3.0 270
@vai cohanh -1.25,-0.45 40
@cam rong
@bo tv tin
@sang 1
*(Sáng hôm sau đột nhập. Quán trà đá cô Hạnh. Chú Toàn ngồi chỗ quen, cốc trà đá, bao hướng dương. TV trong quán đang chiếu bản tin.)*
@cam ban 1
> **Chú Toàn:** Thằng Phong. Nghe cô Hạnh bảo mày đi xuyên bốn vùng. Bố mẹ mày có biết không?
?me_biet > **Phong:** Biết một nửa ạ. Nửa đi tìm bạn. Nửa đánh nhau thì chưa ạ.
?me_khong_biet > **Phong:** Mẹ cháu tưởng cháu đi chơi mấy hôm ạ.
?me_khong_biet > **Chú Toàn:** Mấy hôm thành ba tuần. *(lắc đầu)* Xong việc thì gọi về mà khai thật.
> **Chú Toàn** *(cười khan)*: Ngồi xuống.
@lam phong ngoi
?toan_tin > **Chú Toàn:** Hôm đầu hè mày bảo "chỉ đi tìm bạn thôi". *(gõ lên chồng bản sao)* Tìm bạn mà mang về cả hồ sơ bốn xã.
?toan_tin > **Phong:** Tìm bạn thì phải đi qua bốn xã ạ.
?toan_tin > **Chú Toàn** *(thở dài, mà cười)*: …Ừ. Chú tin mày lần nữa.
?toan_cay > **Chú Toàn:** Hôm đầu hè mày hỏi chú có phải đợi tìm được xác nó mới báo không. *(gõ ngón tay lên bàn)* Câu đấy chú nhớ cả tháng.
?toan_cay > **Phong:** Cháu xin lỗi chú ạ. Hôm đó cháu nóng.
?toan_cay > **Chú Toàn:** Nóng mà đúng. Chú không đợi nữa.
*(Phong đặt bản sao lên bàn. Chú Toàn lật từng tờ, lâu.)*
@can toan 1
> **Chú Toàn:** Bản sao thì chú chưa làm gì được. Không có bản gốc, luật sư bên kia nói một câu là xong.
> **Chú Toàn:** Nhưng có giấy gì thì giấy – kéo cả trăm người tới đánh dân lúc nửa đêm vẫn là gây rối. Sáng mai họ phá thì đêm nay chúng nó dọn người. Chúng nó làm thế thì chú có mặt.
> **Phong:** Chú đến lúc nào ạ?
> **Chú Toàn:** Lúc chúng mày giữ được tới lúc chú đến.
?giup_chi_nga > **Chú Toàn:** À, cái Nga ở trạm bảo có thằng sinh viên leo bốn tầng mang thuốc cho bà Chín. Là mày hả?
?giup_chi_nga > **Phong:** Vâng ạ.
?giup_chi_nga > **Chú Toàn:** Ừ. *(gật)* Đêm nay chú gọi thêm anh em đội cơ động. Đi sớm hơn một chút.
?giup_chi_nga @co toan_den_som
@co gap_toan
@chu MỤC TIÊU: GIỮ KHU TRỌ ĐÊM NAY CHO TỚI KHI CHÚ TOÀN ĐẾN
@cho 2
@chu
@toi 1
`,
};
