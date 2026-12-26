/* Danh sách chiêu võ. Thêm chiêu: tạo src/vo/chieu/<khoá>.js (bằng xưởng võ), thêm 1 dòng ở đây,
   rồi gắn vào đòn trong src/data.js (MOVES.<đòn>.vo = '<khoá>'). */
import { MOVES, VO_THE } from '../data.js';
import damThang from './chieu/dam-thang.js';
import daTong from './chieu/da-tong.js';
import doDon from './chieu/do-don.js';
import damMoc from './chieu/dam-moc.js';
import daLai from './chieu/da-lai.js';
import ne from './chieu/ne.js';
import trungDon from './chieu/trung-don.js';
import nga from './chieu/nga.js';
import day from './chieu/day.js';
import tum from './chieu/tum.js';
import biTum from './chieu/bi-tum.js';

export const VO = { 'dam-thang': damThang, 'da-tong': daTong, 'do-don': doDon,
  'dam-moc': damMoc, 'da-lai': daLai, 'ne': ne, 'trung-don': trungDon, 'nga': nga, 'day': day, 'tum': tum, 'bi-tum': biTum };

// "Thử trong trận" ở xưởng mở trận với ?vo=thu: chiêu đang làm dở (lưu ở máy) thay bản trong file
try {
  if (/[?&]vo=thu/.test(location.search)) {
    Object.assign(VO, JSON.parse(localStorage.getItem('tx_vo') || '{}'));
    for (const [m, k] of Object.entries(JSON.parse(localStorage.getItem('tx_vo_gan') || '{}'))) if (MOVES[m]) MOVES[m].vo = k; else { VO_THE[m] = k; if (m === 'down') VO_THE.out = k; }
  }
} catch { /* không có localStorage */ }
