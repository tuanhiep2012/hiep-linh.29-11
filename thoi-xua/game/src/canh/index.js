/* Danh sách cắt cảnh. Thêm cảnh: tạo file trong thư mục này rồi thêm 1 dòng. Mở bằng index.html?canh=<khoá>. */
export const CANH = {
  'nha-phong': () => import('./nha-phong.js'),   // 1.1 mở đầu game → 1.2 → trận tỉ thí
  'cong-bk': () => import('./cong-bk.js'),
};
