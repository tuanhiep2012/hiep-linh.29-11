/* Trận thử: Bãi đất sau chợ. Mẫu cho mọi trận – chỉ sửa dữ liệu, không sửa mã.
   Toạ độ mét: x trái(−)/phải(+), z xa camera(−)/gần(+). Gốc (0,0) giữa sân. */
export default {
  ten: 'Bãi đất sau chợ',
  san: { w: 34, d: 26, nen: 'dat', troi: 'chieu', tuong: 'ton' },   // nen: dat | betong | cat · troi: chieu | trua | dem
  // đồ vật: [loại, x, z, quay(rad)?]. Loại: phuy, phuy_do, xi_mang, cot_dien, thung_go, bang (đá đổ), kiot
  vat: [
    ['kiot', -15, -5], ['kiot', -15, 0], ['kiot', -15, 5],
    ['phuy', 4, -6], ['phuy_do', 4.9, -6.3], ['phuy', -3, 7], ['phuy_do', 9, 5], ['phuy', 9.6, 5.7],
    ['xi_mang', -6, -7], ['cot_dien', 2, 7.5], ['thung_go', 11, -8],
    ['bang', -1, -9.5, 0], ['bang', 6, 1.5, 1.571], ['bang', -8, 4.5, 0],
  ],
  // phe mình: [nhân vật, x, z]. Người đầu là người chơi.
  doi: [['phong', -4, 0], ['khai', -5, 2.2], ['khoa', -6.2, -1.6]],
  dem: 'khai',                        // đếm số hạ Phong – ai (bảng góc phải)
  dan: [[-12.4, -6], [-12.4, -2], [-12.4, 2], [-12.4, 6]],   // dân phố giữ hàng
  cong: [[15.5, -4], [15.5, 0], [15.5, 4], [12, -11.5], [12, 11.5]],   // cổng ra lính
  dot: [
    { linh: 6, line: 'Đợt 1/3' },
    { linh: 6, kha: 2, line: 'Đợt 2/3' },
    { linh: 4, kha: 1, truong: 1, line: 'Đợt cuối' },
  ],
  ket: { thang: 'GIỮ ĐƯỢC BÃI!', thua: 'GỤC RỒI…' },
};
