/* Phụ trợ cho cảnh trước trận (bộ cảnh san_tran): người phụ có hình lính/dân lấy từ data.js, cố định theo hạt giống. Không phải cảnh – không đăng ký ở index.js. */
import { linhLook, danLook, HEROES } from '../data.js';
const rng = (s) => () => (s = (s * 9301 + 49297) % 233280) / 233280;
export const linh = (n, hat, tier = 'linh') => ({ n, look: linhLook(tier, rng(hat)) });
export const dan = (n, i) => ({ n, look: danLook(i) });
export const hero = (k) => ({ n: HEROES[k].n, look: HEROES[k].look });
export const SV = (top, hair = '#141218', hs = 'short', o = {}) => ({ h: .98, w: .95, skin: '#e0b08a', hair, hs, top, topT: 'tee', pants: '#2a3a5a', shoes: '#f2ede0', acc: [], layer: [], ...o });
