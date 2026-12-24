/* Danh sách cắt cảnh. Thêm cảnh: tạo file trong thư mục này rồi thêm 1 dòng. Mở bằng index.html?canh=<khoá>. */
export const CANH = {
  'roi-pho': () => import('./roi-pho.js'),
  'tra-da': () => import('./tra-da.js'),
  'den-lang': () => import('./den-lang.js'),
  'gap-khoa': () => import('./gap-khoa.js'),
  'ba-sau': () => import('./ba-sau.js'),
  'hung-cay': () => import('./hung-cay.js'),
  'ong-bay': () => import('./ong-bay.js'),
  'bo-song': () => import('./bo-song.js'),
  'cam-trai': () => import('./cam-trai.js'),
  'cuoc-goi': () => import('./cuoc-goi.js'),
  'roi-lang': () => import('./roi-lang.js'),
  'gap-mai': () => import('./gap-mai.js'),
  'bao-thac': () => import('./bao-thac.js'),
  'vy-truong': () => import('./vy-truong.js'),
  'vy-lop': () => import('./vy-lop.js'),
};
