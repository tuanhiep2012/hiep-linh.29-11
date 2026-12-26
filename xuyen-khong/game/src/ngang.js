/* Điện thoại: luôn chơi màn ngang (mọi trang: menu, trận, cảnh, lái xe). Script thường, chạy trước mọi module.
   1) Chạm lần đầu → xin toàn màn hình + khoá ngang (Android được).
   2) Không khoá được (iPhone, khung xem trong app) mà đang cầm dọc → xoay cả trang 90° (class html.xoay),
      và innerWidth/innerHeight trả kích thước đã đổi chiều để renderer, HUD tự đúng. */
(function () {
  if (!matchMedia('(pointer: coarse)').matches) return;
  const de = document.documentElement, dW = Object.getOwnPropertyDescriptor(window, 'innerWidth'), dH = Object.getOwnPropertyDescriptor(window, 'innerHeight');
  const rw = () => (dW && dW.get ? dW.get.call(window) : document.documentElement.clientWidth), rh = () => (dH && dH.get ? dH.get.call(window) : document.documentElement.clientHeight);
  let xoay = false;
  try {
    Object.defineProperty(window, 'innerWidth', { configurable: true, get: () => (xoay ? rh() : rw()) });
    Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => (xoay ? rw() : rh()) });
  } catch (e) { /* trình duyệt không cho đè → vẫn xoay bằng CSS */ }
  window.__xoay = () => xoay;
  function apply() {
    const doc = rh() > rw();
    if (doc !== xoay) { xoay = doc; de.classList.toggle('xoay', xoay); }
    if (xoay && document.body) { const s = document.body.style; s.width = rh() + 'px'; s.height = rw() + 'px'; }
    else if (document.body) { const s = document.body.style; s.width = s.height = ''; }
  }
  let busy = false;
  const fix = () => { if (busy) return; busy = true; requestAnimationFrame(() => { apply(); busy = false; dispatchEvent(new Event('resize')); }); };
  addEventListener('resize', () => { const was = xoay; apply(); if (was !== xoay) fix(); });
  addEventListener('orientationchange', () => setTimeout(fix, 200));
  document.addEventListener('DOMContentLoaded', fix);
  apply();
  // chạm lần đầu: toàn màn hình + khoá ngang
  const xin = () => {
    removeEventListener('pointerdown', xin, true);
    const el = document.documentElement, rq = el.requestFullscreen || el.webkitRequestFullscreen;
    try {
      const p = rq && rq.call(el, { navigationUI: 'hide' });
      Promise.resolve(p).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape')).catch(() => {}).finally(() => setTimeout(fix, 300));
    } catch (e) { /* không cho toàn màn hình → dùng xoay CSS */ }
  };
  addEventListener('pointerdown', xin, true);
})();
