// Bot chơi trọn game trên CÙNG một bản lưu: node test/tron-game.cjs [bản đồ đầu, mặc định khu-tro]
// Đi theo mũi tên tới từng điểm của mạch chính, bấm E; cảnh chạy thật (?auto, chọn câu 1); trận / lái xe chỉ mở thử 6 giây rồi ghi xong
// (cờ + Quý mến ở thoại thắng của trận được cộng như khi thắng thật). Sang bản đồ theo `sang` / `mo: 'pho=…'`. Dừng khi có cờ het_game.
// Báo: điểm kẹt, lỗi trang, điểm tuỳ chọn (neuCo) không mở được vì thiếu cờ. Env: LOG=1 in từng điểm; CHOI=1 đánh thật từng trận (rất lâu).
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const log = (...a) => process.env.LOG && console.error(...a);
(async () => {
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
  const B = `http://localhost:${srv.address().port}/index.html`, t0 = Date.now();
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] }), pg = await b.newPage({ viewport: { width: 960, height: 540 } });
  let errs = []; pg.on('pageerror', (e) => errs.push(e.stack.split('\n').slice(0, 2).join(' | '))); pg.on('console', (m) => m.type() === 'error' && !/404|Failed to load resource/.test(m.text()) && errs.push(m.text()));
  const TRAN = (await import(path.join(ROOT, 'src/tran/index.js'))).TRAN, CANH = (await import(path.join(ROOT, 'src/canh/index.js'))).CANH;
  const L = () => pg.evaluate(() => JSON.parse(localStorage.getItem('tx_luu') || '{}'));
  const setL = (f, a) => pg.evaluate(f, a);
  await pg.goto(B + '?pho=khu-tro&auto=1'); await pg.evaluate(() => localStorage.clear());
  let map = process.argv[2] || 'khu-tro'; const xong = [], ket = [], loi = [], daThay = new Set(); let buoc = 0;
  while (buoc++ < 400) {
    const Lc = await L(); if (Lc.co?.het_game) break;
    errs = []; await pg.goto(`${B}?pho=${map}&auto=1`); await pg.waitForFunction(() => window.__xh?.pho, null, { timeout: 40000 }).catch(() => {}); await pg.evaluate(() => window.__xh?.ghepMM?.());   // người chơi ghép bảng manh mối (thẻ đã có đủ thì ra kết luận)
    const D = (await import(path.join(ROOT, 'src/pho', map + '.js'))).default;
    const nx = await pg.evaluate(() => __xh.pho?.next); if (errs.length) { loi.push([map, 'mở bản đồ', errs[0]]); break; }
    if (!nx) { ket.push([map, 'hết điểm mạch chính nhưng chưa có cờ het_game']); break; }
    const d = D.diem.find((o) => o.id === nx); const key = map + ':' + nx; if (daThay.has(key)) { ket.push([map, nx, 'lặp lại – điểm không được ghi xong']); break; } daThay.add(key);
    // đi tới điểm
    let di = null, cu = null;
    for (let k = 0; k < 1500 && !errs.length; k++) {
      di = await pg.evaluate(() => __xh.pho.di); if (di) break;
      if (d.viec && (await L()).pho?.includes(d.id)) { di = 'viec'; break; }
      if (k % 20 === 0) { const p = await pg.evaluate(() => __xh.pho.pos); if (cu && Math.hypot(p[0] - cu[0], p[1] - cu[1]) < .3) { await pg.evaluate((a) => { __xh.keys.ax = Math.cos(a); __xh.keys.az = Math.sin(a); }, Math.random() * 6.28); await pg.waitForTimeout(900); } cu = p; }
      const g = await pg.evaluate(() => { const t = __xh.toi(), p = __xh.pho.pos; if (t) { const dx = t[0] - p[0], dz = t[1] - p[1], l = Math.hypot(dx, dz) || 1; __xh.keys.ax = dx / l; __xh.keys.az = dz / l; __xh.keys.run = l > 2.5; } return __xh.pho.gan; });
      if (g && (g === 'Vào: ' + d.ten || g === 'Nhận việc: ' + d.ten || g === 'Báo xong: ' + d.ten)) { await pg.evaluate(() => { __xh.keys.ax = __xh.keys.az = 0; __xh.press('KeyE'); }); await pg.waitForTimeout(/^Vào/.test(g) ? 150 : 3000); continue; }
      if (g && g.includes('(giữ E)')) { await pg.evaluate(() => { __xh.keys.ax = __xh.keys.az = 0; __xh.keys.down('KeyE'); }); await pg.waitForTimeout(2600); await pg.evaluate(() => __xh.keys.up('KeyE')); continue; }
      await pg.waitForTimeout(100);
    }
    if (errs.length) { loi.push([map, nx, errs[0]]); break; }
    if (!di) { ket.push([map, nx, JSON.stringify(await pg.evaluate(() => __xh.pho))]); break; }
    const ghi = (id) => setL((id) => { const L = JSON.parse(localStorage.getItem('tx_luu') || '{}'); L.pho = [...new Set([...(L.pho || []), id])]; localStorage.setItem('tx_luu', JSON.stringify(L)); }, id);
    if (di !== 'viec') {
      if (di.startsWith('pho=')) { await ghi(d.id); xong.push(key); log(key, '→', di); map = di.slice(4); continue; }
      const url = `${B}?${di}&auto=1&ve=pho&diem=${d.id}&pho=${d.sang || map}`;
      if (di.startsWith('canh=')) {
        await pg.goto(url); const ok = await pg.waitForFunction(() => document.getElementById('canhEnd') && !document.getElementById('canhEnd').classList.contains('hide'), null, { timeout: 400000 }).then(() => 1).catch(() => 0);
        if (errs.length || !ok) { loi.push([map, nx, errs[0] || 'cảnh không chạy hết']); break; }
        let C = (await CANH[di.slice(5).split('&')[0]]()).default, hong = false;   // chuỗi cảnh liền (data.tiep): ?auto không tự nối nên bot chạy tiếp
        while (C.tiep) { await pg.goto(`${B}?canh=${C.tiep}&auto=1&ve=pho&diem=${d.id}&pho=${d.sang || map}`); const ok2 = await pg.waitForFunction(() => !document.getElementById('canhEnd').classList.contains('hide'), null, { timeout: 400000 }).then(() => 1).catch(() => 0); if (errs.length || !ok2) { loi.push([map, C.tiep, errs[0] || 'cảnh không chạy hết']); hong = true; break; } log('  cảnh tiếp', C.tiep); C = (await CANH[C.tiep]()).default; }
        if (hong) break;
      } else if (di.startsWith('tran=') && process.env.CHOI) {
        await pg.goto(url); await pg.waitForFunction(() => window.__xh?.G, null, { timeout: 40000 }); await pg.evaluate(() => { __xh.G.tuThoai = true; }); await pg.click('#go'); await pg.waitForTimeout(600); await pg.evaluate(() => { __xh.skipIntro(); __xh.god(); });
        const ok = await pg.waitForFunction(() => !document.getElementById('end').classList.contains('hide'), null, { timeout: 900000 }).then(() => 1).catch(() => 0); if (!ok || errs.length) { loi.push([map, nx, errs[0] || 'trận không xong']); break; }
      } else {   // trận / lái xe: mở thử 6 giây, rồi ghi xong + cờ thắng
        await pg.goto(url); await pg.waitForTimeout(6000); if (errs.length) { loi.push([map, nx, errs[0]]); break; }
        const dung = await pg.evaluate((t) => t ? !!window.__xh?.G : !!window.__xh?.duong, di.startsWith('tran='));   // mở đúng chế độ (không lạc về bản đồ)
        if (!dung && /^(tran|duong)=/.test(di)) { loi.push([map, nx, 'mở nhầm chế độ: ' + di]); break; }
        if (di.startsWith('tran=')) { const T = (await TRAN[di.slice(5).split('&')[0]]()).default, it = (T.thoai?.sau?.thang || []).filter((x) => !Array.isArray(x));
          await setL((it) => { const L = JSON.parse(localStorage.getItem('tx_luu') || '{}'); L.co ??= {}; for (const o of it) { for (const c of o.co || []) L.co[c] = 1; if (o.qm) L.qm = (L.qm || 0) + o.qm; } localStorage.setItem('tx_luu', JSON.stringify(L)); }, it); }
        await ghi(d.id);
      }
      if (!(await L()).pho?.includes(d.id)) await ghi(d.id);
    }
    xong.push(key); log(key, di, Math.round((Date.now() - t0) / 1000) + 's');
    if (d.sang) map = d.sang;
  }
  const Lc = await L(), thieu = [];
  for (const id of ['khu-tro', 'ben-do', 'ban-may', 'bai-gio', 'pho-dem', 'van-phong-khang', 'toa-nha']) { const D = (await import(path.join(ROOT, 'src/pho', id + '.js'))).default; for (const d of D.diem) if (d.neuCo && !d.phu && !Lc.co?.[d.neuCo]) thieu.push(`${id}:${d.id} (thiếu cờ ${d.neuCo})`); }
  await b.close(); srv.close();
  console.log(JSON.stringify({ ok: !!Lc.co?.het_game && !ket.length && !loi.length, het: !!Lc.co?.het_game, so: xong.length, ket, loi, boQua: thieu, qm: Lc.qm, co: Object.keys(Lc.co || {}).length, phut: Math.round((Date.now() - t0) / 60000) }));
})();
