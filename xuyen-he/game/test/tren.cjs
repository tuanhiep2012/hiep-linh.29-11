// node test/tren.cjs <khoá pho> <ra.png> [x0 z0 x1 z1] – ảnh nhìn thẳng từ trên xuống + lưới vùng đi (xanh), vật chắn (đỏ), điểm (vàng)
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
(async () => {
  const [k, out, ...bb] = process.argv.slice(2);
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] }); const pg = await b.newPage({ viewport: { width: 800, height: 600 } });
  const errs = []; pg.on('pageerror', (e) => errs.push(e.stack.split('\n').slice(0, 4).join(' | ')));
  await pg.goto(`http://localhost:${srv.address().port}/index.html?pho=${k}&auto=1`); await pg.waitForFunction(() => window.__xh?.pho, null, { timeout: 60000 }).catch(() => { console.log('ERR', errs); process.exit(1); }); await pg.waitForTimeout(1500);
  const D = (await import(path.join(ROOT, 'src/pho', k + '.js'))).default;
  let [x0, z0, x1, z1] = bb.length ? bb.map(Number) : [Math.min(...D.dat.map((d) => d[0])) - 2, Math.min(...D.dat.map((d) => d[1])) - 2, Math.max(...D.dat.map((d) => d[2])) + 2, Math.max(...D.dat.map((d) => d[3])) + 2];
  const S = Math.min(2400 / (x1 - x0), 2400 / (z1 - z0)), W = Math.round((x1 - x0) * S), H = Math.round((z1 - z0) * S);
  const png = await pg.evaluate(async ([x0, z0, x1, z1, W, H, D]) => {
    const THREE = await import('three'); const sc = __xh.scene; sc.fog = null; sc.traverse((o) => { if (o.userData?.anTren) o.visible = false; });
    const cam = new THREE.OrthographicCamera(x0, x1, -z0, -z1, .1, 200); cam.position.set(0, 100, 0); cam.up.set(0, 0, -1); cam.lookAt(0, 0, 0);
    // trục: nhìn xuống, x sang phải, z xuống dưới
    cam.up.set(0, 0, -1); cam.lookAt(0, 0, 0); cam.left = x0; cam.right = x1; cam.top = -z0; cam.bottom = -z1; cam.updateProjectionMatrix();
    const r = new THREE.WebGLRenderer({ preserveDrawingBuffer: true }); r.setSize(W, H); r.render(sc, cam);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(r.domElement, 0, 0);
    const X = (x) => (x - x0) / (x1 - x0) * W, Z = (z) => (z - z0) / (z1 - z0) * H;
    g.lineWidth = 2; g.strokeStyle = 'rgba(0,255,120,.9)'; for (const [a, b, c2, d] of D.dat) g.strokeRect(X(a), Z(b), X(c2) - X(a), Z(d) - Z(b));
    g.strokeStyle = 'rgba(255,40,40,.95)'; for (const [x, z, rr] of D.chan) { g.beginPath(); g.arc(X(x), Z(z), rr * W / (x1 - x0), 0, 7); g.stroke(); }
    for (const [a, b, c2, d] of D.chanHop || []) g.strokeRect(X(a), Z(b), X(c2) - X(a), Z(d) - Z(b));
    g.fillStyle = '#ffe000'; g.font = 'bold 22px sans-serif'; for (const d of D.diem) if (d.x != null) { g.fillRect(X(d.x) - 5, Z(d.z) - 5, 10, 10); g.fillText(d.id, X(d.x) + 7, Z(d.z) - 4); }
    g.fillStyle = '#00e0ff'; for (const n of D.nguoi) { g.beginPath(); g.arc(X(n.x), Z(n.z), 6, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1; g.fillStyle = '#fff'; g.font = '16px sans-serif';
    for (let x = Math.ceil(x0 / 5) * 5; x < x1; x += 5) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), H); g.stroke(); g.fillText(x, X(x) + 2, 16); }
    for (let z = Math.ceil(z0 / 5) * 5; z < z1; z += 5) { g.beginPath(); g.moveTo(0, Z(z)); g.lineTo(W, Z(z)); g.stroke(); g.fillText(z, 2, Z(z) - 2); }
    return c.toDataURL('image/png');
  }, [x0, z0, x1, z1, W, H, { dat: D.dat, chan: D.chan, chanHop: D.chanHop, diem: D.diem.map((d) => ({ id: d.id, x: d.x, z: d.z })), nguoi: D.nguoi.map((n) => ({ x: n.x, z: n.z })) }]);
  fs.writeFileSync(out, Buffer.from(png.split(',')[1], 'base64')); console.log(k, W, H, errs.slice(0, 3)); await b.close(); srv.close();
})();
