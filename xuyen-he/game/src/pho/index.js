// Bản đồ đi bộ: mỗi khu 1 file, mở bằng index.html?pho=<khoá>
export const PHO = {
  'khu-tro': () => import('./khu-tro.js'),
  'ben-do': () => import('./ben-do.js'),
  'ban-may': () => import('./ban-may.js'),
  'bai-gio': () => import('./bai-gio.js'),
  'pho-dem': () => import('./pho-dem.js'),
  'van-phong-khang': () => import('./van-phong-khang.js'),
  'toa-nha': () => import('./toa-nha.js'),
};
