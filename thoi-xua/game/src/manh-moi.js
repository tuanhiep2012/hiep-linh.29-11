/* 📌 Bảng manh mối (GDD §8): mỗi vùng một bảng ghim. Thẻ hiện khi điểm `khi` của bản đồ đã xong (L.pho).
   Chạm 2 thẻ để nối dây đỏ: cặp có trong `noi` → dây ở lại + Khoa nói; nối sai → Khoa nhận xét, không phạt.
   Nối đủ mọi cặp → kết luận (cờ `ket.co`). Điểm `chan` của bản đồ (rời vùng) chỉ vào được khi có kết luận (walk.js).
   Thẻ `vang: 1` = bằng chứng chính (khung vàng; bản gốc công an giữ, thẻ là ảnh chụp / bản sao). Lưu: L.mm = { vùng: ['a+b', …] }. */
import { docLuu, ghiLuu } from './luu.js';

export const MANH = {
  'khu-tro': {
    ten: 'Phố', chan: 'roi-pho',
    the: [
      { id: 'anh', loai: '📷', ten: 'Ảnh cuối Tùng gửi', mo: 'Chụp ban đêm, rung tay. Chỉ thấy mép nước và một cái cột.', khi: 'tra-da' },
      { id: 'cot', loai: '🔍', ten: 'Phóng to cái cột', mo: 'Cột mốc đường sông. Trên cột ghi "BẾN ĐÒ".', khi: 'tra-da' },
      { id: 'xe', loai: '🛵', ten: 'Xe Wave đã thay bugi', mo: 'Nổ máy ngon. Đi được đường xa.', khi: 'bugi' },
    ],
    noi: [['anh', 'cot', 'Cái cột trong ảnh là cột mốc đường sông – Tùng đứng ở một bến đò.'], ['cot', 'xe', 'Bến Đò là làng ven sông. Đi xe máy, theo quốc lộ rồi rẽ ra sông.']],
    ket: { co: 'kl_ben_do', ten: 'Tùng ở Làng Bến Đò', noi: 'Theo quốc lộ rồi rẽ ra sông. Đi trong ngày là tới.' },
  },
  'ben-do': {
    ten: 'Làng Bến Đò', chan: 'roi-lang',
    the: [
      { id: 'cot', loai: '📍', ten: 'Cột mốc BẾN ĐÒ', mo: 'Đúng cái cột trong ảnh của Tùng, ở bờ sông.', khi: 'den-lang' },
      { id: 'nap', loai: '🔘', ten: 'Nắp ống kính chữ "T"', mo: 'Rơi trong cỏ cạnh cột mốc. Dấu giày lún trong bùn.', khi: 'bo-song', vang: 1 },
      { id: 'so', loai: '📒', ten: 'Sổ chấm công (ảnh chụp)', mo: 'Có tên Tùng. Dòng cuối: "chuyển lên Bản Mây – kho chè". Bản gốc anh Lành giữ.', khi: 'cai-luc', vang: 1 },
      { id: 'goi', loai: '📞', ten: 'Cuộc gọi của Ba Sẹo', mo: 'Ba Sẹo cuống lên vì mất cái sổ chấm công.', khi: 'cuoc-goi' },
    ],
    noi: [['cot', 'nap', 'Tùng đã đứng đúng chỗ này. Nắp ống kính là của nó.'], ['so', 'goi', 'Chúng sợ mất sổ vì sổ ghi chỗ chuyển Tùng đi.']],
    ket: { co: 'kl_ban_may', ten: 'Tùng bị chuyển lên Bản Mây – kho chè', noi: 'Bản Mây. Kho chè. Đi ngay thì vẫn chậm bảy ngày.' },
  },
  'ban-may': {
    ten: 'Bản Mây', chan: 'roi-ban-may',
    the: [
      { id: 'ao', loai: '👕', ten: 'Áo câu lạc bộ ảnh', mo: 'Treo trên đinh trong kho chè. Giường còn ấm.', khi: 'kho-che' },
      { id: 'phieu', loai: '🧾', ten: 'Phiếu xuất hàng', mo: '"Xe 2 – 1 người – chuyển Bãi Gió". Ngày hôm nay.', khi: 'hac-sa' },
      { id: 'xe', loai: '🚚', ten: 'Xe tải đổ đèo', mo: 'Vừa lăn bánh khỏi kho, xuống dốc về phía biển.', khi: 'ruot-xe' },
      { id: 'uyq', loai: '📄', ten: 'Giấy uỷ quyền giả (ảnh chụp)', mo: 'Chữ ký giống hệt nhau trên mười mấy tờ.', khi: 'chi-ban-kho', vang: 1 },
    ],
    noi: [['ao', 'phieu', 'Tùng vừa ở đây – "1 người" trên phiếu là nó.'], ['phieu', 'xe', 'Xe 2 chở Tùng ra biển. Bãi Gió.']],
    ket: { co: 'kl_bai_gio', ten: 'Tùng bị đưa ra Bãi Gió', noi: 'Bãi Gió. Chị Ban bảo công an xã ngoài đó tên Đức.' },
  },
  'bai-gio': {
    ten: 'Bãi Gió', chan: 'roi-bai-gio',
    the: [
      { id: 'don', loai: '📑', ten: 'Đơn tố cáo Tùng', mo: 'Tố Tùng trộm máy ảnh công ty. Muốn huỷ phải có hoá đơn máy ảnh và hồ sơ gốc.', khi: 'may-chu' },
      { id: 'cahO', loai: '🗣️', ten: 'Lời Cả Hổ', mo: '"Chuyển két vào toà nhà mới. Gọi Bò Tót."', khi: 'don-dep' },
      { id: 'balo', loai: '🎒', ten: 'Lời Tùng', mo: 'Ba lô có hoá đơn bị thu. Nằm trong két văn phòng chúng trên phố, cùng hồ sơ gốc.', khi: 'gap-tung' },
      { id: 'anh', loai: '🖼️', ten: 'Ảnh gốc của Tùng', mo: 'Ảnh chụp chúng đóng dấu giả – bản gốc trong thẻ nhớ.', khi: 'gap-tung', vang: 1 },
    ],
    noi: [['don', 'balo', 'Huỷ đơn cần hoá đơn – mà hoá đơn nằm trong két.'], ['balo', 'cahO', 'Két ở văn phòng Đất Vàng trên phố, sắp bị chuyển vào toà nhà.']],
    ket: { co: 'kl_ve_pho', ten: 'Về phố – lấy két hồ sơ gốc', noi: 'Ba ngày. Két ở phố. Đức giữ hồ sơ đến lúc đó.' },
  },
};
const SAI = ['Hai cái này… chưa thấy liên quan. Nhìn lại xem.', 'Không khớp. Tớ không bắt bẻ, nhưng không khớp.', 'Cái đó để dành cho công an. Không chỉ đường tới Tùng.'];
const cap = (a, b) => [a, b].sort().join('+');
export const theCo = (v, L = docLuu()) => (MANH[v]?.the || []).filter((t) => (L.pho || []).includes(t.khi));
export const daNoi = (v, L = docLuu()) => new Set(L.mm?.[v] || []);
export const coKet = (v, L = docLuu()) => !!L.co?.[MANH[v]?.ket.co];
export function noiThe(v, a, b) {   // → { dung, cau, ket }
  const M = MANH[v], L = docLuu(), n = M.noi.find(([x, y]) => cap(x, y) === cap(a, b));
  if (!n) return { dung: false, cau: SAI[(a.length + b.length) % SAI.length] };
  L.mm ??= {}; L.mm[v] = [...new Set([...(L.mm[v] || []), cap(a, b)])];
  const ket = M.noi.every(([x, y]) => L.mm[v].includes(cap(x, y))) && !L.co?.[M.ket.co];
  if (ket) { L.co ??= {}; L.co[M.ket.co] = 1; }
  ghiLuu(L); return { dung: true, cau: n[2], ket: ket ? M.ket : null };
}
export function ghepHet(v) { for (const [a, b] of MANH[v]?.noi || []) noiThe(v, a, b); }   // bot thử: nối hết cặp đúng

/* ---------- giao diện: bảng ghim, thẻ giấy, dây đỏ (SVG) ---------- */
export function moBangManhMoi(vung, onDong) {
  const L0 = docLuu(), ds = Object.keys(MANH).filter((v) => theCo(v, L0).length);
  let v = MANH[vung] && theCo(vung, L0).length ? vung : ds[ds.length - 1] || 'khu-tro', chon = null;
  const o = document.createElement('div'); o.id = 'manhMoi';
  o.style.cssText = 'position:fixed;inset:0;z-index:70;overflow:auto;background:#2a1e14ee;font-family:"Noto Serif","Times New Roman",Times,serif;padding:14px';
  document.body.appendChild(o);
  const ve = () => {
    const M = MANH[v], L = docLuu(), ts = theCo(v, L), noi = daNoi(v, L), xong = coKet(v, L);
    o.innerHTML = `<div style="max-width:980px;margin:0 auto"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:#f4ecd8;margin-bottom:10px">
      <b style="font-size:21px;margin-right:auto">📌 Bảng manh mối</b>${ds.map((k) => `<button data-v="${k}" style="font:700 14px system-ui;padding:6px 10px;border-radius:8px;border:0;cursor:pointer;background:${k === v ? '#c8382a' : '#4a3a2a'};color:#fff">${MANH[k].ten}${coKet(k, L) ? ' ✓' : ''}</button>`).join('')}
      <button id="mmDong" style="font:700 15px system-ui;padding:6px 12px;border-radius:8px;border:0;cursor:pointer;background:#141218;color:#fff">Đóng ✕</button></div>
      <div style="color:#d8ccb4;font-size:14px;margin-bottom:8px">Chạm hai thẻ để nối dây. Nối đúng ${noi.size}/${M.noi.length}.${xong ? '' : ' Đủ dây thì ra kết luận – cần kết luận mới rời được vùng.'}</div>
      <div id="mmBang" style="position:relative;background:#a8784a radial-gradient(#b88a5a 1px,transparent 1px) 0 0/9px 9px;border:10px solid #5a3a22;border-radius:6px;min-height:380px;padding:22px;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:26px">
        <svg id="mmDay" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2"></svg>
        ${ts.map((t, i) => `<div data-t="${t.id}" style="position:relative;z-index:1;cursor:pointer;background:#f4ecd8;color:#2a1e14;padding:12px 12px 14px;border-radius:2px;box-shadow:0 4px 10px #0007;transform:rotate(${[-2, 1.5, -1, 2.2][i % 4]}deg);border:3px solid ${chon === t.id ? '#c8141d' : t.vang ? '#e0b030' : 'transparent'}">
          <div style="position:absolute;top:-8px;left:50%;width:14px;height:14px;border-radius:50%;background:#c8141d;box-shadow:0 2px 3px #0008;transform:translateX(-50%)"></div>
          <div style="font-size:30px">${t.loai}</div><b style="font-size:15px;color:#2a1e14;display:block">${t.ten}</b>${t.vang ? ' <span style="color:#a07810;font-size:12px">★ bằng chứng</span>' : ''}<div style="font-size:13px;margin-top:4px;color:#4a3a2a">${t.mo}</div></div>`).join('')}
        ${ts.length < M.the.length ? `<div style="z-index:1;border:2px dashed #5a3a22;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#3a2614;font-style:italic;min-height:120px">Còn ${M.the.length - ts.length} manh mối chưa tìm thấy…</div>` : ''}
      </div>
      <div id="mmKhoa" style="margin-top:10px;min-height:44px;color:#f4ecd8;font-size:15px"></div>
      ${xong ? `<div style="margin-top:8px;background:#f4ecd8;color:#2a1e14;border:4px solid #e0b030;padding:12px 16px;border-radius:3px"><b style="font-size:17px">🔓 Kết luận: ${M.ket.ten}</b><div style="margin-top:4px"><b>Khoa:</b> ${M.ket.noi}</div></div>` : ''}</div>`;
    // dây đỏ giữa các thẻ đã nối
    const bang = o.querySelector('#mmBang'), svg = o.querySelector('#mmDay'), r0 = bang.getBoundingClientRect();
    const tam = (id) => { const e = o.querySelector(`[data-t="${id}"]`); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left - r0.left + r.width / 2, r.top - r0.top + 6]; };
    svg.innerHTML = [...noi].map((k) => { const [a, b] = k.split('+'), p = tam(a), q = tam(b); return p && q ? `<path d="M${p[0]},${p[1]} Q${(p[0] + q[0]) / 2},${Math.max(p[1], q[1]) + 40} ${q[0]},${q[1]}" stroke="#c8141d" stroke-width="3" fill="none"/>` : ''; }).join('');
    o.querySelector('#mmDong').onclick = () => { o.remove(); onDong?.(); };
    for (const b of o.querySelectorAll('[data-v]')) b.onclick = () => { v = b.dataset.v; chon = null; ve(); };
    for (const e of o.querySelectorAll('[data-t]')) e.onclick = () => {
      const id = e.dataset.t; if (!chon || chon === id) { chon = chon === id ? null : id; ve(); return; }
      const r = noiThe(v, chon, id); chon = null; ve();
      o.querySelector('#mmKhoa').innerHTML = `<b>Khoa:</b> ${r.cau}${r.ket ? ` <b style="color:#ffcf4a">→ KẾT LUẬN MỚI!</b>` : ''}`;
    };
  };
  ve(); addEventListener('resize', ve);
  return o;
}
