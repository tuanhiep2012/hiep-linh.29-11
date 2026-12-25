/* 🎬 Đoạn kết 4/5 – Phố Bách Khoa, ảnh "Trọ Bá Vương" (THOAI.md – Ảnh kỷ niệm 4) + "Sau này" từng đồng đội + Bảng đếm tổng kết.
   Bộ hem_pho, sân khu trọ (0, 39.6), đêm. Cờ: giup_chi_nga, tuan_ve_phe, gap_son, và cờ thêm dòng "sau này" (hung_muon_xem_bien, dai_ke_chuyen, mai_nhan_ban, vy_hua_quay_lai, long_goi_bo, so_quan, phong_cam_on_khai).
   Bảng đếm: xh_luu.dem = { phong, khai } cộng dồn sau mỗi trận thắng; {dem_chenh} = chênh lệch; ?dem_phong / ?dem_khai / ?dem_hoa. Liền sang nhap-hoc. */
import { hang, dan } from './ket-chung.js';
export default {
  ten: 'Chuyến xe cuối hè – Phố Bách Khoa',
  bo: 'hem_pho',
  o: { pho: true },
  tiep: 'nhap-hoc',
  phu: { sv1: dan('Sinh viên khu trọ', { top: '#5a5a9a', topT: 'shirt' }), sv2: dan('Sinh viên khu trọ', { top: '#9a6a3a', hs: 'long' }), cho1: dan('Người chợ đêm', { top: '#6a4a2a', hs: 'bun' }) },
  goc: { anh: '0,1.8,33.4 nhin 0,1.1,39.8', khai: '-1.6,1.3,37.4 nhin -.6,1.1,39.2', xa: '-5,3.6,32 nhin 0,1.2,40' },
  kich: `
@troi dem
${hang(0, 38.6, 180,
    ['phong', 'khai', 'tung', 'mai', 'cohanh'],
    ['trang', 'sv1', 'sv2', 'quan', 'toan', 'khoa', 'hung', 'dai', '?giup_chi_nga nga', '?giup_chi_nga bachin'],
    ['apao', 'vy', 'minh', 'hai', 'long', '?tuan_ve_phe tuan', '?tuan_ve_phe cho1', '?gap_son cuongbd', '?gap_son khanh'])}
@nhac ket
@cam xa
@sang 1.2
@chu PHỐ BÁCH KHOA
@cho 1.2
@chu
*(Khu trọ không bị phá. Tấm bạt xanh vẫn phủ biển toà nhà. Chợ đêm lên đèn như cũ.)*
@can cohanh 1
> **Cô Hạnh:** Chụp xong vào uống trà. Hướng dương cô mời. Từ giờ đến hết năm học cô mời.
@cam anh 1.2
@anh pho Trọ Bá Vương
@sau Sau này: Trang lên năm tư, vẫn điểm danh khu trọ mỗi tối thứ hai. Quân mở "Giao Hàng Bá Vương" – ba đứa giao, đường tắt nào cũng thuộc. Tuấn giữ chợ đêm, sạp nào cũng có chỗ. Cô Hạnh vẫn mời hướng dương.
@cho 4
@can khai .8
?!phong_cam_on_khai @sau Khải "Phù Sa" – Vào Bách Khoa cùng Phong. Vẫn giữ bảng đếm trong điện thoại, cập nhật mỗi lần cả đoàn chơi bóng.
?phong_cam_on_khai @sau Khải "Phù Sa" – Vào Bách Khoa cùng Phong. Vẫn giữ bảng đếm trong điện thoại, cập nhật mỗi lần cả đoàn chơi bóng. Không bao giờ để Phong nói lại câu cảm ơn.
@cho 3
@can khoa .8
@sau Khoa Kính – Vào Luật cùng trường với Khánh. Đọc kỹ mọi tờ giấy, kể cả tờ rơi.
@cho 3
@can hung .8
?!hung_muon_xem_bien @sau Hùng "Trâu Cày" – Về làng, mở tiệm sửa xe cạnh ông Bảy. Biển hiệu: "Sửa cái gì quay mà tuột".
?hung_muon_xem_bien @sau Hùng "Trâu Cày" – Về làng, mở tiệm sửa xe cạnh ông Bảy. Biển hiệu: "Sửa cái gì quay mà tuột". Mỗi năm đi biển một lần.
@cho 3
@can dai .8
?!dai_ke_chuyen @sau Đại "Lưu Ban" – Ban ngày chăn vịt, tối học nghề ở huyện. Hai em đi học đủ năm. Ngủ trong lớp ít hơn trước. Hơi ít hơn.
?dai_ke_chuyen @sau Đại "Lưu Ban" – Ban ngày chăn vịt, tối học nghề ở huyện. Hai em đi học đủ năm. Kể cho hai em nghe chuyện bốn vùng, kể đến đâu ngủ đến đấy.
@cho 3
@can mai .8
?!mai_nhan_ban @sau Mai – Mở triển lãm ảnh nhỏ ở trường: "Tám bánh xe và một đám ngố".
?mai_nhan_ban @sau Mai – Mở triển lãm ảnh nhỏ ở trường: "Tám bánh xe và một đám ngố". Đứa bạn năm nhất đến xem, đứng lâu nhất ở tấm "Mười một đứa dưới một cái mái".
@cho 3
@can apao .8
@sau A Páo "Sơn Dương" – Xuống huyện học cấp ba. Mỗi tuần viết thư cho Hải.
@cho 3
@can vy .8
?!vy_hua_quay_lai @sau Vy "Gió" – Thi Sư phạm. Chạy bộ lên bản dạy toán mỗi hè.
?vy_hua_quay_lai @sau Vy "Gió" – Thi Sư phạm. Chạy bộ lên bản dạy toán mỗi hè. Giữ đúng lời hứa.
@cho 3
@can minh .8
@sau Minh "Máy Tính" – Học nốt lớp 12, năm sau thi Công nghệ thông tin. Máy cũ để ở khu trọ, ai cần thì dùng.
@cho 3
@can hai .8
@sau Hải "Cá Đuối" – Về bến. Lên phố đúng hai lần mỗi năm – để ăn cháo Bà Sáu ở khu trọ, và để nhìn hồ mà không bơi.
@cho 3
@can long .8
?!long_goi_bo @sau Hắc Long – Về học tiếp. Mở một quỹ nhỏ cho bà con bốn vùng – không bia, không tên. Mô tô vẫn đen.
?long_goi_bo @sau Hắc Long – Về học tiếp. Mở một quỹ nhỏ cho bà con bốn vùng – không bia, không tên. Mô tô vẫn đen. Mỗi Chủ nhật về ăn cơm với bố.
@cho 3
@can trang .8
@sau Trang "Lớp Trưởng" – Năm tư. Vẫn điểm danh.
@cho 3
@can quan .8
?!so_quan @sau Quân "Shipper" – "Giao Hàng Bá Vương". Nhanh nhất phố.
?so_quan @sau Quân "Shipper" – "Giao Hàng Bá Vương". Nhanh nhất phố. Vẫn lưu số Phong là "Anh Cứu Bữa Nay".
@cho 3
@can tung .8
@sau Tùng "Béo" – Nhận Quỹ học bổng V – người đầu tiên của bốn vùng. Vào Bách Khoa. Máy ảnh vẫn là cái mua hồi lớp mười một.
@cho 3.4
@sau tat
@lam khai dung
@cam khai 1
@chu BẢNG ĐẾM · PHONG {dem_phong} – KHẢI {dem_khai}
?dem_phong > **Khải:** Mày hơn tao… *(nheo mắt)* …{dem_chenh} đứa. {dem_chenh} đứa cả mùa hè.
?dem_phong > **Phong:** Thế là tao thắng mỗi {dem_chenh} đứa mà cả trường gọi tao là Bá Vương.
?dem_phong > **Khải:** Câu đấy của tao! *(cười)* Hè sau đếm lại từ không.
?dem_khai > **Khải** *(đứng phắt dậy)*: Tao hơn! Tao hơn mày! Mai! Chụp! Chụp đi!
?dem_khai > **Mai:** Tấm này đặt tên "Khải thắng một lần".
?dem_khai > **Phong:** Mày thắng thật.
?dem_khai > **Khải:** …Mày nhường à?
?dem_khai > **Phong:** Không nhường.
?dem_khai > **Khải:** Biết. *(cười)* Thế mới sướng.
?dem_hoa > **Khải:** Hoà. *(nhìn màn hình rất lâu)* Cả mùa hè, hoà.
?dem_hoa > **Phong:** Thế thì không ai là Bá Vương.
?dem_hoa > **Khải:** Có. Hai đứa. *(cất điện thoại)* Thôi. Không đếm nữa. …Hè sau đếm.
@chu
@toi 1.2
`,
};
