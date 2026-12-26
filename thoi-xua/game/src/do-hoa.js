/* Mức đồ hoạ dùng chung (trận, bản đồ, cảnh, lái xe): 0 Thấp · 1 Vừa · 2 Cao, nhớ ở localStorage 'tx_q'.
   Điện thoại / máy cảm ứng mặc định Thấp. taoRenderer(canvas) tạo WebGLRenderer đúng mức; tuHa(renderer) theo dõi khung hình:
   dưới 28 khung/giây 3 giây liền thì hạ độ phân giải một nấc (đến 0,5), trên 50 khung lâu thì nâng lại dần (không quá mức đã chọn). */
import * as THREE from 'three';
import { DoKhung } from './hieu-nang.js';
export const cam = () => matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search);
export function mucQ() { const v = localStorage.getItem('tx_q'); return v === null ? (cam() ? 0 : 1) : Math.max(0, Math.min(2, +v)); }
export function datQ(q) { localStorage.setItem('tx_q', q); }
export const dprQ = (q) => { const d = Math.min(devicePixelRatio || 1, 2); return [Math.min(d, 1) * .75, Math.min(d, 1.5), d][q]; };
export function taoRenderer(canvas, opt = {}) {
  const q = mucQ(), r = new THREE.WebGLRenderer({ canvas, antialias: q > 0, powerPreference: 'high-performance', ...opt });
  r.outputColorSpace = THREE.SRGBColorSpace; r.setPixelRatio(dprQ(q)); r.xhQ = q; return r;
}
export function tuHa(renderer, onDoi) {   // gọi mỗi khung: const tick = tuHa(renderer); … tick(now)
  const d = new DoKhung({ nguong: 28, thang: [0], cho: 3 }), tran = () => dprQ(renderer.xhQ ?? mucQ()); let tot = 0;
  return (now) => {
    const k = d.tick(now); if (!k.fps || d.n) return k;   // chỉ xét lúc vừa chốt giây
    const pr = renderer.getPixelRatio();
    if (k.fps < 28 && d.duoi >= 3 && pr > .5) { renderer.setPixelRatio(Math.max(.5, pr * .8)); d.duoi = 0; tot = 0; onDoi?.(renderer.getPixelRatio()); }
    else if (k.fps > 50 && ++tot >= 5 && pr < tran()) { renderer.setPixelRatio(Math.min(tran(), pr * 1.15)); tot = 0; onDoi?.(renderer.getPixelRatio()); }
    return k;
  };
}
