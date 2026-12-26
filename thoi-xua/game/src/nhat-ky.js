/* 📔 Nhật ký ảnh: mở bằng menu Tab / nút 📔 trên bản đồ đi bộ, hoặc ?nhatky=1 từ menu.
   Đọc tx_luu.anh[khoá] = { ten, nguoi, hinh (ảnh thu nhỏ jpeg) } do lệnh cảnh @anh ghi, và cờ trong tx_luu.co để nói ai còn thiếu + cách gọi họ về. */
import { docLuu } from './luu.js';
import { veChieu } from './chieu-ui.js';
import { moBangManhMoi } from './manh-moi.js';
import { VUNG_CHUP, chupCuaVung } from './diem-chup.js';
export const ANH = [
  { k: 'lang', vung: 'Làng Bến Đò', ten: 'Bãi bồi buổi chiều', pho: 'ben-do', thieu: [
    { co: 'cuu_cu_do', ai: 'Cụ Đồ + cô Mận', goi: 'Nhiệm vụ phụ "Cụ Đồ say nắng": cõng cụ về trạm y tế xã (đi chậm).' },
    { qm: 40, ai: 'Chị Hoa', goi: 'Quý mến ≥ 40.' },
    { co: 'hoc_do_ngang', ai: 'Tèo dạy cú quét Đò Ngang', goi: 'Học chiêu Đò Ngang với Tèo ở bãi bồi.' }] },
  { k: 'ban', vung: 'Bản Mây', ten: 'Cầu treo mới', pho: 'ban-may', thieu: [
    { co: 'thang_sam', ai: 'Sấm + đoàn đua', goi: 'Thắng Sấm ở cuộc đua đèo.' },
    { co: 'vac_xin_ban_cao', ai: 'Anh Seo + thanh niên Bản Cao', goi: 'Nhiệm vụ phụ "Hộp vắc-xin lên Bản Cao".' },
    { co: 'vy_hua_quay_lai', ai: 'Vy đứng trước lớp chữ', goi: 'Vy hứa quay lại bản dạy học.' },
    { co: 'gap_son', ai: 'Sơn "Núi"', goi: 'Gặp Sơn ở chợ phiên.' }] },
  { k: 'bien', vung: 'Bãi Gió', ten: 'Thuyền ông Năm ra khơi', pho: 'bai-gio', thieu: [
    { co: 'sua_thuyen', ai: 'Ông Năm trên mũi thuyền', goi: 'Sửa thuyền và ra khơi với ông Năm.' },
    { co: 'cuu_be_bin', ai: 'Chị Thơm + thằng Bin', goi: 'Nhiệm vụ phụ "Dòng rút trước resort".' },
    { co: 'dai_day_boi', ai: 'Đại dạy A Páo bơi', goi: 'Để Đại dạy A Páo bơi.' }] },
  { k: 'pho', vung: 'Phố Bách Khoa', ten: 'Trọ Bá Vương', pho: 'pho-dem', thieu: [
    { co: 'giup_chi_nga', ai: 'Chị Nga + bà Chín', goi: 'Nhiệm vụ phụ "Thuốc cho bà Chín" (trạm y tế phường).' },
    { co: 'tuan_ve_phe', ai: 'Tuấn + người chợ đêm', goi: 'Kéo Tuấn về phe khu trọ.' },
    { co: 'gap_son', ai: 'Cường "Bầy Đàn", Khánh + trường cũ', goi: 'Gặp Sơn ở Bản Mây.' }] },
  { k: 'nhap_hoc', vung: 'Ngày nhập học', ten: 'Hè này đánh đúng người', thieu: [] },
];
export function moNhatKy() {
  let o = document.getElementById('nhatKy'); if (o) { o.remove(); return; }
  const L = docLuu(), A = L.anh || {};
  o = document.createElement('div'); o.id = 'nhatKy';
  o.style.cssText = 'position:fixed;inset:0;z-index:60;background:#2a2018ee;overflow:auto;padding:16px;font:15px "Noto Serif","Times New Roman",Times,serif;color:#3a2a1a';
  const the = ANH.map((a) => {
    const c = A[a.k], thieu = a.thieu.filter((t) => (t.co && !L.co?.[t.co]) || (t.qm && (L.qm || 0) < t.qm));
    const hinh = c?.hinh ? `<img src="${c.hinh}" style="width:100%;display:block;border-radius:2px">` : `<div style="aspect-ratio:16/9;background:#d8ccb4;display:flex;align-items:center;justify-content:center;color:#8a7a60">${c ? 'ảnh đã chụp' : 'chưa chụp'}</div>`;
    return `<div style="background:#f4ecd8;padding:10px 10px 12px;border-radius:4px;box-shadow:0 4px 12px #0008;transform:rotate(${(a.k.length % 3 - 1) * .8}deg)">
      ${hinh}<div style="font-weight:700;margin-top:8px">${c ? '“' + c.ten + '”' : a.ten}</div><div style="font-size:13px;color:#7a6a50">${a.vung}${c ? ' · ' + c.nguoi + ' người trong ảnh' : ''}</div>
      ${thieu.length ? '<div style="font-size:13px;margin-top:6px"><b>Còn thiếu:</b><ul style="margin:4px 0 0 18px;padding:0">' + thieu.map((t) => `<li>${t.ai} – <i>${t.goi}</i></li>`).join('') + '</ul></div>' : (a.thieu.length ? '<div style="font-size:13px;margin-top:6px;color:#3a7a3a"><b>Đủ người.</b></div>' : '')}
      ${c && thieu.length && L.co?.het_game ? '<div style="font-size:12px;color:#7a6a50;margin-top:4px">Làm xong thì vào chơi tự do ở vùng này, bấm "Chụp lại ảnh vùng".</div>' : ''}</div>`;
  }).join('');
  o.innerHTML = `<div style="max-width:980px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;color:#f4ecd8;margin-bottom:14px"><b style="font-size:22px">📔 Nhật ký – Mùa hè</b><button id="nkMM" style="margin-left:auto;margin-right:8px;font:700 15px system-ui;padding:6px 12px;border-radius:8px;border:0;cursor:pointer;background:#5a3a22;color:#fff">📌 Manh mối</button><button id="nkChieu" style="margin-right:10px;font:700 15px system-ui;padding:6px 12px;border-radius:8px;border:0;cursor:pointer;background:#c8382a;color:#fff">🥋 Chiêu</button><button id="nkDong" style="font-size:16px;padding:6px 14px;border-radius:8px;border:0">Đóng ✕</button></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px">${the}</div>
    <div style="color:#f4ecd8;margin:26px 0 6px"><b style="font-size:19px">📷 Ảnh dọc đường</b> <span style="font-size:13px;opacity:.75">– đứng ở chỗ có biểu tượng máy ảnh rồi bấm E · mỗi vùng còn một góc ẩn</span></div>
    ${Object.entries(VUNG_CHUP).map(([v, V]) => { const ds = chupCuaVung(v), C = L.chup || {}, n = ds.filter((d) => C[v + ':' + d.id]).length;
      return `<div style="color:#d8ccb4;margin:12px 0 6px;font-size:15px"><b>${V.ten}</b> · ${n}/${ds.length}</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px">${ds.map((d) => { const a = C[v + ':' + d.id];
        return `<div style="background:#f4ecd8;padding:5px 5px 7px;border-radius:2px;box-shadow:0 2px 6px #0007;font-size:12px">${a ? `<img src="${a.hinh}" style="width:100%;display:block">` : `<div style="aspect-ratio:16/9;background:#d8ccb4;display:flex;align-items:center;justify-content:center;color:#7a6a50">${d.an ? '???' : 'chưa chụp'}</div>`}<div style="margin-top:4px"><b>${a || !d.an ? d.ten : 'Góc ẩn'}</b>${a && !a.net ? ' <span style="color:#a0522d">· mờ</span>' : ''}</div></div>`; }).join('')}</div>`; }).join('')}
    <div style="color:#f4ecd8;margin:26px 0 12px"><b style="font-size:19px">📸 Khoảnh Khắc</b> <span style="font-size:13px;opacity:.75">– ảnh chụp bằng chiêu đôi Khoảnh Khắc trong trận (12 tấm mới nhất)</span></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px">${(L.anhKK || []).map((a) => `<div style="background:#f4ecd8;padding:8px 8px 10px;border-radius:3px;box-shadow:0 3px 10px #0008"><img src="${a.hinh}" style="width:100%;display:block"><div style="font-size:13px;margin-top:6px"><b>${a.tran}</b><br><span style="color:#7a6a50">${new Date(a.t).toLocaleDateString('vi-VN')}</span></div></div>`).join('') || '<div style="color:#d8ccb4;font-style:italic">Chưa có tấm nào – dùng chiêu đôi Khoảnh Khắc (Mai) trong trận.</div>'}</div></div>`;
  document.body.appendChild(o); document.getElementById('nkDong').onclick = () => o.remove();
  // trang Chiêu: bật/tắt chiêu đã học, chiêu đôi ưu tiên (dùng chung với căn cứ)
  const ch = document.createElement('div'); ch.style.cssText = 'display:none;max-width:980px;margin:0 auto 18px;background:#f4ecd8;color:#2a2018;padding:12px 18px;border-radius:4px;box-shadow:0 3px 10px #0008';
  o.firstElementChild.insertBefore(ch, o.firstElementChild.children[1]);
  document.getElementById('nkMM').onclick = () => moBangManhMoi(docLuu().ban);
  document.getElementById('nkChieu').onclick = () => { if (ch.style.display === 'none') { veChieu(ch, '#2a2018'); ch.style.display = ''; } else ch.style.display = 'none'; };
}
