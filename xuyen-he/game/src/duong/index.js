/* Danh sách quãng đường. Thêm quãng: tạo file trong thư mục này rồi thêm 1 dòng. Mở bằng index.html?duong=<khoá>. */
export const DUONG = {
  'duong-1': () => import('./duong-1.js'),
  'duong-2': () => import('./duong-2.js'),
  'dua-deo': () => import('./dua-deo.js'),
  'ruot-xe': () => import('./ruot-xe.js'),
  'duong-3': () => import('./duong-3.js'),
  'duong-4': () => import('./duong-4.js'),
};
