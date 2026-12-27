/* 🎬 1.2 Cổng Bách Khoa (THOAI.md) – nối sau 1.1, xong vào thẳng trận tỉ thí (data.sau). Bộ cảnh cong_bk: đường dọc x ở z ≈ 5, cổng ở z = 0,
   sân trường phía trong (z < 0); bảng chữ A học bổng V (−5.2, 1.6), quầy ô cam xanh Đất Vàng (5.6, 1.6). */
const SV = (top, hair = '#141218', hs = 'short', o = {}) => ({ h: .98, w: .95, skin: '#e0b08a', hair, hs, top, topT: 'tee', pants: '#2a3a5a', shoes: '#f2ede0', acc: [], layer: [], ...o });
export default {
  ten: 'Cổng Bách Khoa',
  bo: 'cong_bk',
  nhac: 'pho',
  sau: { mo: 'canh=truoc-ti-thi', diem: 'ti-thi', ten: 'Sân bóng cuối hẻm', o: 'Giao hữu · Phong – Khải' },
  phu: {
    sv1: { n: 'Anh khoá trên', look: SV('#c8141d', '#141218', 'side', { acc: ['glasses'] }) },
    sv2: { n: 'Tân sinh viên', look: SV('#f2ede0', '#2a1c14', 'long', { pants: '#5a4a3a' }) },
    sv3: { n: 'Tân sinh viên', look: SV('#6f8f5a') },
    dv: { n: 'Cô ở quầy', look: SV('#f08a1a', '#2a1c14', 'bun', { pants: '#1a4a6a', shoes: '#141218', acc: ['cap:#f08a1a'] }) },
  },
  goc: {
    rong: '0,3.2,11 nhin 0,1.6,0', quay: '2.6,1.5,4.6 nhin 5.6,1.2,1.6', bang: '-2.6,1.4,4.4 nhin -5.2,.9,1.6', hai: '3.4,1.6,4.4 nhin 0,1.2,2.2',
  },
  kich: `
@troi sang
@xe wave wave 2.6,4.6 270
@vai phong 1.4,3.6 300
@vai khai 0,.9 0
@vai sv1 -1.6,-1.4 0
@vai sv2 -1,-2.2 180
@vai sv3 -2.2,-2.4 160
@vai dv 5.6,1 0
@cam rong
@sang 1.4
@chu CỔNG BÁCH KHOA
@cho 1.2
@chu
*(Phong dựng xe trước cổng. Sinh viên khoá trên dắt tân sinh viên đi xem trường.)*
@cam bang 1.2
*(Cạnh cổng: bảng chữ A "QUỸ HỌC BỔNG V"…)*
@cam quay 1.2
*(…và một quầy ô dù cam xanh "ĐĂNG KÝ THỜI VỤ HÈ" của Đất Vàng – đúng tờ rơi Tùng cầm.)*
@quay phong khai
@cam hai 1.2
*(Một bóng to chắn ngang cổng.)*
@can khai .8
> **Khải:** Ơ, thằng Bá Vương. Mày cũng đỗ à?
@can phong .8
> **Phong:** Khải bãi sông đây mà. Vai mày còn đau không?
@can khai .8
> **Khải:** Vai tao lành lâu rồi. Cái tự ái thì chưa.
@lam khai khoanh
> **Khải:** Ra sân bóng khu trọ, đấu lại một trận. Giao hữu thôi. Thua thì đừng khóc.
▸ Chọn
- **"Mày muốn thì tao chiều."** TT Khải +1
@lam khai cuoi
> **Khải** *(cười khẩy)*: Vẫn kiệm lời như xưa. Đi!
- **"Tao không đánh nhau nữa."**
> **Khải:** Nói câu đấy mà mặt mày vẫn như đang đếm xem đấm tao chỗ nào trước. Đi!
▸ Hết
@toi 1
@chu BÃI SÔNG · NĂM LỚP 11
*(Tiếng hò hét vọng lại, tiếng sóng. Khải nằm ngửa giữa bãi cát nhìn trời – thua, mà vẫn cười.)*
@cho 1.4
@chu
`,
};
