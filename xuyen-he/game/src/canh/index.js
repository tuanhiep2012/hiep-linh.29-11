/* Danh sách cắt cảnh. Thêm cảnh: tạo file trong thư mục này rồi thêm 1 dòng. Mở bằng index.html?canh=<khoá>. */
export const CANH = {
  'roi-pho': () => import('./roi-pho.js'),
  'tra-da': () => import('./tra-da.js'),
};
