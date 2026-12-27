// Bot thử bản đồ đi bộ: node test/pho.cjs [khoá]. Với mỗi điểm: đặt tiến độ = các điểm trước đã xong, tự đi (theo mũi tên) tới điểm, bấm E → phải ra đúng lệnh mở.
// Thêm: nói chuyện với 1 người, thử đâm vào tường không xuyên qua.
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

async function runPho({ id = 'khu-tro' } = {}) {
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
  const errs = [], t0 = Date.now(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 960, height: 540 } });
  pg.on('pageerror', (e) => errs.push(e.stack.split('\n').slice(0, 2).join(' | '))); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  const U = `http://localhost:${srv.address().port}/index.html?pho=${id}&auto=1`;
  const D = (await import(path.join(ROOT, 'src/pho', id + '.js'))).default, res = [];
  for (let i = 0; i < D.diem.length && !errs.length; i++) {
    if (process.env.SO && res.filter((r) => D.diem.some((d) => d.id === r[0])).length >= +process.env.SO) break;   // SO=<n>: chỉ thử n điểm
    if (process.env.TU && i < D.diem.findIndex((d) => d.id === process.env.TU)) continue;   // TU=<điểm>: thử từ điểm đó
    if (D.diem[i].phu && !process.env.PHU) continue;
    if (D.diem[i].phu && D.diem[i].truoc && !D.diem.slice(0, i).some((d) => d.id === D.diem[i].truoc)) continue;
    if (D.diem[i].khongCo && D.diem.some((d) => d.neuCo === D.diem[i].khongCo)) continue;   // biến thể 'chưa có cờ' – bot gieo sẵn mọi cờ neuCo   // điểm phụ: ngoài mạch chính (PHU=1: thử cả điểm phụ)
    await pg.goto(U); await pg.evaluate((xong) => localStorage.setItem('xh_luu', JSON.stringify({ pho: xong[0], co: xong[1], qm: 999 })), [D.diem.slice(0, i).map((d) => d.id), Object.fromEntries(D.diem.filter((d) => d.neuCo).map((d) => [d.neuCo, 1]))]);   // bật cờ của điểm tuỳ chọn để thử luôn
    await pg.goto(U); await pg.waitForFunction(() => window.__xh?.pho, null, { timeout: 30000 });
    let ok = false, cu = null;
    if (D.diem[i].phu) { const d = D.diem[i]; for (const [ox, oz] of [[.8, 0], [-.8, 0], [0, .8], [0, -.8]]) if (D.dat.some(([a, b, c, e]) => d.x + ox > a && d.x + ox < c && d.z + oz > b && d.z + oz < e)) { await pg.evaluate(([x, z]) => __xh.tele(x, z), [d.x + ox, d.z + oz]); break; } }   // điểm phụ: mũi tên chỉ mạch chính nên dịch tới cạnh điểm
    for (let k = 0; k < 1500 && !errs.length; k++) {   // ≤ ~150 s mỗi điểm
      if (D.diem[i].tudong && await pg.evaluate(() => __xh.pho.di)) break;   // điểm tự mở
      if (!(D.diem[i].phu && !D.diem[i].viec) && k % 20 === 0) { const p = await pg.evaluate(() => __xh.pho.pos); if (cu && Math.hypot(p[0] - cu[0], p[1] - cu[1]) < .3) {   // kẹt 2 s (góc bàn ghế) → lùi chéo 1 s rồi đi tiếp
        await pg.evaluate((a) => { __xh.keys.ax = Math.cos(a); __xh.keys.az = Math.sin(a); }, Math.random() * 6.28); await pg.waitForTimeout(1000); } cu = p; }
      const s = await pg.evaluate((phu) => { const t = phu ? null : __xh.toi(), p = __xh.pho.pos; if (t) { const dx = t[0] - p[0], dz = t[1] - p[1], l = Math.hypot(dx, dz) || 1; __xh.keys.ax = dx / l; __xh.keys.az = dz / l; __xh.keys.run = l > 2.5; } return { gan: __xh.pho.gan, pos: p }; }, !!(D.diem[i].phu && !D.diem[i].viec));
      if (s.gan && s.gan === 'Vào: ' + D.diem[i].ten) { await pg.evaluate(() => { __xh.keys.ax = __xh.keys.az = 0; __xh.press('KeyE'); }); await pg.waitForTimeout(100); break; }
      if (s.gan && /^(Nhận việc|Báo xong): /.test(s.gan)) { await pg.evaluate(() => { __xh.keys.ax = __xh.keys.az = 0; __xh.press('KeyE'); }); await pg.waitForTimeout(3000); if (await pg.evaluate(() => __xh.pho.di)) break; continue; }
      if (s.gan && s.gan.startsWith('📌 Cần kết luận')) { await pg.evaluate(() => __xh.ghepMM()); await pg.waitForTimeout(500); continue; }   // điểm chặn bởi bảng manh mối: bot ghép đúng rồi đi tiếp
      if (s.gan && s.gan.includes('(giữ E)')) { await pg.evaluate(() => { __xh.keys.ax = __xh.keys.az = 0; __xh.keys.down('KeyE'); }); await pg.waitForTimeout(2600); await pg.evaluate(() => __xh.keys.up('KeyE')); continue; }
      if (process.env.LOG > 1 && k % 50 === 0) console.error(k, JSON.stringify(s));
      if (process.env.ANH && k === 150) await pg.screenshot({ path: process.env.ANH + '/' + D.diem[i].id + '.png' });
      await pg.waitForTimeout(100);
    }
    const di = await pg.evaluate(() => __xh.pho.di); ok = di === (D.diem[i].viec ? 'viec:' + D.diem[i].id : D.diem[i].noiNhanh ? 'noi:' + D.diem[i].id : D.diem[i].mo); res.push([D.diem[i].id, ok]); if (process.env.LOG) console.error(D.diem[i].id, ok, di, Math.round((Date.now() - t0) / 1000) + 's'); if (D.diem[i].viec?.vit) { await pg.waitForFunction(() => __xh.pho.vit != null, null, { timeout: 90000 }).catch(() => {}); const v = await pg.evaluate(() => __xh.pho.vit); res.push([`  lùa vịt xong (vào chuồng ${v})`, v != null]); } if (process.env.DBG) console.error(D.diem[i].id, ok, Math.round((Date.now() - t0) / 1000)); if (!ok) res.push(['  kẹt ở', JSON.stringify(await pg.evaluate(() => __xh.pho))]);
    if (i === 0 && D.nguoi.some((o) => !o.khi && !o.ngoi)) {   // nói chuyện với người gần nhất + đâm tường (bản đồ không có người thì bỏ)
      const n = D.nguoi.find((o) => !o.khi && !o.ngoi); await pg.evaluate(([x, z]) => __xh.tele(x, z), [n.x + .9, n.z]); await pg.waitForTimeout(300);
      await pg.evaluate(() => __xh.press('KeyE')); await pg.waitForTimeout(1500); for (let c = 0; c < 3; c++) { await pg.mouse.click(480, 500); await pg.waitForTimeout(300); }
      res.push(['nói chuyện', (await pg.evaluate(() => __xh.pho.noi)) > 0]);
      const [tx, tz, ax, az] = D.thuTuong || [0, 15, 1, 0];   // đứng ở (tx, tz), đi theo (ax, az) 2,5 s – phải còn trong vùng đi được
      await pg.evaluate(([tx, tz, ax, az]) => { __xh.tele(tx, tz); __xh.keys.ax = ax; __xh.keys.az = az; }, [tx, tz, ax, az]); await pg.waitForTimeout(2500);
      const q = await pg.evaluate(() => __xh.pho.pos); res.push(['không xuyên tường', D.dat.some(([a, b, c, d]) => q[0] > a - .05 && q[0] < c + .05 && q[1] > b - .05 && q[1] < d + .05)]); await pg.evaluate(() => { __xh.keys.ax = __xh.keys.az = 0; });
    }
  }
  await b.close(); srv.close();
  return { id, res, ok: !errs.length && res.every((r) => r[1]), errs: [...new Set(errs)], secs: Math.round((Date.now() - t0) / 1000) };
}
module.exports = { runPho };
if (require.main === module) runPho({ id: process.argv[2] }).then((r) => console.log(JSON.stringify(r)));
