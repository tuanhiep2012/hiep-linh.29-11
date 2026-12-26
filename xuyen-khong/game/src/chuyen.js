/* 🎞 Chuyển cảnh mượt giữa các chế độ (bản đồ ↔ cảnh ↔ trận ↔ lái xe – mỗi chế độ là một lần tải trang).
   diTo(địa chỉ, tên, phụ): màn tối dần 0,35 giây → cất thẻ tên vào sessionStorage → chuyển trang.
   Trang mới: index.html dựng sẵn màn đen + thẻ tên ngay khi mở (không loé trắng); moMan() sáng dần khi khung hình đầu tiên đã vẽ. */
const K = 'tx_the';
let dang = false;
export function diTo(qs, ten = '', phu = '', { thay = false } = {}) {
  if (dang) return; dang = true;
  const u = qs.startsWith('?') || qs === '' ? qs : '?' + qs;
  try { sessionStorage.setItem(K, JSON.stringify({ ten, phu, t: Date.now() })); } catch { /* chế độ riêng tư */ }
  const o = manChe(); o.style.transition = 'opacity .35s'; requestAnimationFrame(() => { o.style.opacity = 1; });
  setTimeout(() => { if (thay) location.replace(u || location.pathname); else location.search = u; }, 380);
}
export function manChe() {
  let o = document.getElementById('chuyen');
  if (!o) {
    o = document.createElement('div'); o.id = 'chuyen';
    o.style.cssText = 'position:fixed;inset:0;z-index:200;background:#0d0b0a;opacity:0;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f2ede0;font-family:system-ui,sans-serif;text-align:center;padding:20px';
    document.body.appendChild(o);
  }
  return o;
}
// gọi ở đầu trang (index.html): hiện màn đen + thẻ tên của lần chuyển trước, rồi chờ khung hình đầu tiên để sáng dần
export function moMan() {
  let the = null; try { the = JSON.parse(sessionStorage.getItem(K) || 'null'); sessionStorage.removeItem(K); } catch { /* */ }
  if (!the || Date.now() - the.t > 15000) return;
  const o = manChe(); o.style.opacity = 1; o.style.transition = 'none';
  if (the.ten) o.innerHTML = `<div style="font-size:clamp(22px,4.4vw,38px);font-weight:900;letter-spacing:.04em;opacity:0;transform:translateY(8px);transition:all .5s">${the.ten}</div>${the.phu ? `<div style="margin-top:8px;font-size:15px;opacity:0;transition:opacity .5s .15s;color:#d8ccb4;font-style:italic">${the.phu}</div>` : ''}`;
  requestAnimationFrame(() => { for (const c of o.children) { c.style.opacity = c.style.fontStyle ? .85 : 1; c.style.transform = 'none'; } });
  const q = new URLSearchParams(location.search), t0 = performance.now(), toiThieu = the.ten ? 1100 : 350;
  const xem = () => {
    const ve = !!window.__xh || (q.has('canh') && !document.getElementById('canhStart')?.classList.contains('hide'));   // mỗi chế độ gắn window.__xh khi dựng xong
    if ((ve && performance.now() - t0 > toiThieu) || performance.now() - t0 > 9000) { setTimeout(() => { o.style.transition = 'opacity .6s'; o.style.opacity = 0; setTimeout(() => { o.innerHTML = ''; }, 650); }, 250); return; }
    setTimeout(xem, 100);
  };
  xem();
}
