/* 🎬 Đoạn kết 2/5 – Bản Mây, ảnh "Cầu treo mới" (THOAI.md – Ảnh kỷ niệm 2). Bộ ban_may, cầu treo (48, 0) sau lưng – người đứng x ≈ 36, nhìn về tây.
   Cờ: thang_sam, vac_xin_ban_cao, vy_hua_quay_lai, gap_son; qm>=240 cả bản đứng sau. Liền sang ket-bien. */
import { hang, dan } from './ket-chung.js';
export default {
  ten: 'Chuyến xe cuối hè – Bản Mây',
  bo: 'ban_may',
  tiep: 'ket-bien',
  phu: { tro1: dan('Học trò lớp võ', { top: '#2a2a2e', hs: 'buzz', h: .9 }), tro2: dan('Học trò lớp võ', { top: '#2a2a2e', hs: 'long', h: .9 }), thanhnien: dan('Thanh niên Bản Cao', { top: '#3a5a3a' }),
    xom1: dan('Người bản', { top: '#2a3a6a', hs: 'bun' }), xom2: dan('Người bản', { top: '#6a2a3a' }) },
  goc: { anh: '29.4,1.8,0 nhin 36,1.1,0', cau: '29,3.2,4 nhin 37,1.2,0', vy: '33.6,1.5,2.6 nhin 35.4,1.4,1' },
  kich: `
@troi sang
${hang(36, 0, 270,
    ['bame', 'phong', 'tung', 'apao', 'khai', 'mai'],
    ['ban', 'bao', 'tro1', 'tro2', 'hung', 'khoa', '?vy_hua_quay_lai vy', '?gap_son son', '?vac_xin_ban_cao seo', '?vac_xin_ban_cao thanhnien'],
    ['?!vy_hua_quay_lai vy', 'dai', 'minh', 'hai', 'long', 'trang', 'quan', '?thang_sam sam', '?qm>=240 xom1', '?qm>=240 xom2'])}
@nhac ket
@cam cau
@sang 1.2
@chu BẢN MÂY
@cho 1.2
@chu
*(Cầu treo dựng lại, ván mới, hai đầu cầu quấn thổ cẩm. Đồi chè giữ nguyên. Trường bản mở lớp chữ buổi tối.)*
*(Bà Mế quàng thêm một dải thổ cẩm cho Tùng, không nói.)*
> **A Páo:** Mế bảo anh Tùng béo nên phải quàng dải dài hơn!
?!thang_sam > **Bảo:** Thằng Sấm bảo nó không chụp ảnh. Nó đứng trên đèo kia kìa.
?!vac_xin_ban_cao > **Chị Ban:** Anh Seo lên Bản Cao rồi. Trên ấy giờ mới có người khám.
@cam anh 1.2
@anh ban Cầu treo mới
@cam vy 1
> **Vy:** Sang năm tớ thi Sư phạm. *(nhìn lớp chữ)* Bọn này phải học toán trước khi tớ về. Để không bị lừa cân chè.
@sau Sau này: Sấm mở giải đua đèo "không ai được sai bảo" – cấm người lớn đăng ký. Bảo khai lớp võ ở nhà văn hoá, học trò đông nhất là con gái. A Páo xuống huyện học cấp ba, mỗi tuần viết thư cho Hải.
@cho 4
@sau tat
@toi 1
`,
};
