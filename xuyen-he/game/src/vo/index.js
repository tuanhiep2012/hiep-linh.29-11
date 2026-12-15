/* Danh sách chiêu võ. Thêm chiêu: tạo src/vo/chieu/<khoá>.js (bằng xưởng võ), thêm 1 dòng ở đây,
   rồi gắn vào đòn trong src/data.js (MOVES.<đòn>.vo = '<khoá>'). */
import { MOVES, VO_THE } from '../data.js';
import damThang from './chieu/dam-thang.js';
import daTong from './chieu/da-tong.js';
import doDon from './chieu/do-don.js';

export const VO = { 'dam-thang': damThang, 'da-tong': daTong, 'do-don': doDon };

// "Thử trong trận" ở xưởng mở trận với ?vo=thu: chiêu đang làm dở (lưu ở máy) thay bản trong file
try {
  if (/[?&]vo=thu/.test(location.search)) {
    Object.assign(VO, JSON.parse(localStorage.getItem('xh_vo') || '{}'));
    for (const [m, k] of Object.entries(JSON.parse(localStorage.getItem('xh_vo_gan') || '{}'))) if (m === 'block') VO_THE.block = k; else if (MOVES[m]) MOVES[m].vo = k;
  }
} catch { /* không có localStorage */ }
