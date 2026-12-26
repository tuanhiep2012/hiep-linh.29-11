// Bot thử cắt cảnh: node test/canh.cjs [khoá] [thư mục ảnh]. Chạy ?canh=<khoá>&auto=1 (nhanh x6, tự qua thoại).
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

async function runCanh({ id, out = null, chon = 0 } = {}) {
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
  const errs = [], t0 = Date.now(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  pg.on('pageerror', (e) => errs.push(e.stack.split('\n').slice(0, 2).join(' | '))); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await pg.goto(`http://localhost:${srv.address().port}/index.html?canh=${id}&auto=1${chon ? `&chon=${chon}` : ""}`);
  let st = null, n = 0, lastTalk = '';
  for (let k = 0; k < 3600; k++) {   // tối đa ~3 phút (cảnh dài)
    await pg.waitForTimeout(50);
    st = await pg.evaluate(() => window.__xh?.canh && { ...window.__xh.canh, talk: document.getElementById('dName')?.textContent, title: document.getElementById('cTitle')?.classList.contains('on') });
    if (errs.length || st?.done) break;
    // ảnh: mỗi người nói đầu tiên + lúc hiện tên game
    if (out && st && st.talk && st.talk !== lastTalk) { lastTalk = st.talk; await pg.waitForTimeout(250); await pg.screenshot({ path: path.join(out, `canh_${id}_${n++}.png`) }); }
    if (out && st?.title && n < 9) { n = 9; await pg.waitForTimeout(300); await pg.screenshot({ path: path.join(out, `canh_${id}_ten.png`) }); }
  }
  const end = await pg.isVisible('#canhEnd');
  const luu = await pg.evaluate(() => localStorage.getItem('xk_luu')).catch(() => null);
  await b.close(); srv.close();
  return { id, luu, done: !!st?.done && end, steps: st ? `${st.i}/${st.n}` : '0/?', errs: [...new Set(errs)], secs: Math.round((Date.now() - t0) / 1000) };
}
module.exports = { runCanh };
if (require.main === module) runCanh({ id: process.argv[2] || "roi-pho", out: process.argv[3] || null, chon: +process.argv[4] || 0 }).then((r) => console.log(JSON.stringify(r)));
