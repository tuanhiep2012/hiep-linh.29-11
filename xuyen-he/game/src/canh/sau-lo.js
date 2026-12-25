/* 🎬 4.5 Sáu Lò lộ mặt – mở đầu (THOAI.md). Bộ cảnh bai_gio: vựa cá Sáu Lò, cửa (−37, −8.6), sân xi măng ướt.
   Ngư dân vây Na; Sáu Lò đứng sau đám đông. Sau cảnh: điều tra (hỏi 3 người, xem sổ) là việc vặt trên bản đồ Bãi Gió. */
const ND = (top) => ({ h: 1, w: 1.05, skin: '#a8703f', hair: '#141218', hs: 'short', top, topT: 'tee', pants: '#3a3a40', shoes: '#3a3a40', acc: [], layer: ['rolled', 'flip'] });
export default {
  ten: 'Sáu Lò lộ mặt',
  bo: 'bai_gio',
  phu: { nd1: { n: 'Ngư dân', look: ND('#6f8f5a') }, nd2: { n: 'Ngư dân 2', look: { ...ND('#c8a848'), hs: 'buzz', acc: ['nonla'] } } },
  goc: { rong: '-37,3.4,1.4 nhin -37,1.2,-8', na: '-38.8,1.65,-3.6 nhin -36.6,1.3,-6.8', sau: '-39.4,1.7,-3.8 nhin -37,1.4,-9.4' },
  kich: `
@troi bien
@vai na -37.2,-6.6 180
@vai nd1 -38.4,-5.4 140
@vai nd2 -35.4,-6.2 250
@vai saulo -37,-9.2 180
@vai phong -37,-3 180
@vai khai -38.2,-2.6 170
@vai khoa -35.8,-2.6 190
@vai minh -34.8,-3.2 200
@vai hai -39.2,-3.4 160
@nhac cang
@cam rong
@sang 1.2
@chu SÁNG HÔM SAU · VỰA CÁ
@cho 1.4
@chu

*(Sáng hôm sau. Trước vựa cá, ngư dân vây quanh Na.)*
@cam na 1.2
> **Ngư dân:** Con Na! Tụi dọn bến biết giờ nào thuyền ông Năm nằm bờ, biết cả chỗ cất lưới. Ai nói cho tụi nó?
> **Ngư dân 2:** Tuần trước tao thấy mày đứng nói chuyện với người resort!
@lam na dap
> **Na:** Tao đứng chửi tụi nó! Chửi mà cũng tính là nói chuyện hả?
@cam sau 1.2
@lam saulo khoanh
> **Sáu Lò** *(đứng sau đám đông)*: Tôi có biết gì đâu. Mà con Na đó, hồi giờ tính khí thất thường…
@can phong 0.8
> **Phong:** Cho bọn cháu hỏi thêm mấy người đã ạ.
@chu ĐIỀU TRA · HỎI 3 NGƯỜI, XEM 1 CUỐN SỔ
@cho 2
@chu
@co dieu_tra_sau_lo
@toi 1
`,
};
