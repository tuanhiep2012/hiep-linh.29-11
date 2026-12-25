/* 🥋 Bảng chiêu dùng chung (căn cứ ở bản đồ + trang "Chiêu" trong Nhật ký): bật/tắt chiêu Phong đã học (L.tat), chọn chiêu đôi ưu tiên cho phím U (L.uuTien).
   Chiêu chưa học / bạn chưa nhập đoàn vẫn hiện, mờ, kèm gợi ý nơi học. */
import { docLuu, ghiLuu, CHIEU, coChieu } from './luu.js';
import { HEROES } from './data.js';
const HOC = { do_ngang: 'Học với Tèo ở bãi bồi (Làng Bến Đò)', thac_do: 'Học với anh Bảo ở thác (Bản Mây)' };
const coBan = (k, L) => k === 'khai' || k === 'khoa' || !!L.co?.[k + '_nhap_doan'];
export function veChieu(cha, mau = '#f2ede0') {
  const L = docLuu(), doi = Object.entries(HEROES).filter(([, h]) => h.combo);
  cha.innerHTML = `<h3 style="margin:10px 0 4px">Chiêu của Phong</h3>${Object.entries(CHIEU).map(([k, c]) => { const co = !!L.co?.[c.co];
      return `<label style="display:block;margin:4px 0;${co ? '' : 'opacity:.45'}"><input type="checkbox" data-ch="${k}" ${coChieu(k, L) ? 'checked' : ''} ${co ? '' : 'disabled'}> <b>${c.ten}</b> – ${co ? c.mo : '<i>chưa học · ' + (HOC[k] || '') + '</i>'}</label>`; }).join('')}
    <h3 style="margin:12px 0 4px">Chiêu đôi (phím U)</h3>
    <label>Ưu tiên: <select id="chUu"><option value="">Người gần nhất</option>${doi.filter(([k]) => coBan(k, L)).map(([k, h]) => `<option value="${k}" ${L.uuTien === k ? 'selected' : ''}>${h.n} – ${h.combo.n}</option>`).join('')}</select></label>
    <div style="margin-top:6px;font-size:13px;line-height:1.5">${doi.map(([k, h]) => `<div style="${coBan(k, L) ? '' : 'opacity:.4'}"><b>${h.combo.n}</b> (${h.n}) – ${coBan(k, L) ? h.combo.d : '<i>khi ' + h.n + ' nhập đoàn</i>'}</div>`).join('')}</div>`;
  cha.style.color = mau;
  for (const c of cha.querySelectorAll('[data-ch]')) c.onchange = () => { const l = docLuu(); l.tat ??= {}; if (c.checked) delete l.tat[c.dataset.ch]; else l.tat[c.dataset.ch] = 1; ghiLuu(l); };
  cha.querySelector('#chUu').onchange = (e) => { const l = docLuu(); if (e.target.value) l.uuTien = e.target.value; else delete l.uuTien; ghiLuu(l); };
}
