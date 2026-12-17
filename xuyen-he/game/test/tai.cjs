// Đo thử tải: node test/tai.cjs  → bảng khung/giây, lệnh vẽ theo cách vẽ × số người (trình duyệt không GPU: chỉ so tương đối)
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
(async () => {
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] }), out = [], errs = [];
  const only = process.argv[2];
  for (const che of only ? [only] : ['tho', 'gop', 'da', 'lod']) for (const n of [60, 120, 200]) {
    const pg = await b.newPage({ viewport: { width: 960, height: 540 } }); pg.on('pageerror', (e) => errs.push(e.message));
    const t0 = Date.now(); await pg.goto(`http://localhost:${srv.address().port}/tai.html?n=${n}&che=${che}&tu=0`);
    await pg.waitForFunction(() => window.__xh?.tai?.stats.fps > 0, null, { timeout: 120000 }); const dung = ((Date.now() - t0) / 1000).toFixed(1);
    await pg.waitForTimeout(4000); const s = await pg.evaluate(() => __xh.tai.stats);
    out.push(`${che.padEnd(4)} ${String(n).padStart(3)} người · ${String(s.fps).padStart(3)} khung/s · ${String(s.calls).padStart(5)} lệnh vẽ · ${Math.round(s.tris / 1000)}k tam giác · tính toán ${s.cpu} ms · dựng ${dung}s`);
    console.log(out[out.length - 1]); await pg.close();
  }
  if (errs.length) console.log('LỖI:', errs.slice(0, 3));
  await b.close(); srv.close();
})();
