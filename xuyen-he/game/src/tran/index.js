/* Danh sách trận. Thêm trận mới: tạo file trong thư mục này rồi thêm 1 dòng. Mở bằng index.html?tran=<khoá>. */
export const TRAN = {
  'bai-dat-sau-cho': () => import('./bai-dat-sau-cho.js'),
  'cho-phien': () => import('./cho-phien.js'),
  'ti-thi-khai': () => import('./ti-thi-khai.js'),
  'cuu-quan': () => import('./cuu-quan.js'),
  'chuong-trau': () => import('./chuong-trau.js'),
  'giu-quan': () => import('./giu-quan.js'),
};
export const MAC_DINH = 'bai-dat-sau-cho';
