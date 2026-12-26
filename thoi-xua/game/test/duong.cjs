// Bot lái quãng đường: node test/duong.cjs [khoá] [thư mục ảnh]. ?duong=<khoá>&auto=1 (nhanh x3).
// Tự bám tim đường, bấm E khi có việc, giải minigame nhịp, chọn câu 1, đổi người ngồi sau ở trạm.
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

async function runDuong({ id = 'duong-1', out = null } = {}) {
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
  const errs = [], t0 = Date.now(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  pg.on('pageerror', (e) => errs.push(e.stack.split('\n').slice(0, 2).join(' | '))); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await pg.goto(`http://localhost:${srv.address().port}/index.html?duong=${id}&auto=1`);
  await pg.waitForFunction(() => window.__xh?.duong, null, { timeout: 30000 });
  const seen = new Set(), log = []; let shots = 0;
  for (let k = 0; k < 4000; k++) {
    const st = await pg.evaluate(() => {
      const X = __xh.duong, me = X.me, K = X.keys, press = (c) => { K.down(c); K.up(c); };
      const r = { lo: !!X.lo, mua: X.mua, st: me.st, s: Math.round(me.s), N: X.N, fuel: Math.round(me.fuel), flat: me.flat, mg: X.MG.on, prompt: X.prompt?.t, done: X.done, back: me.back?.id, t: Math.round(X.t) };
      if (X.MG.on && X.MG.step === 'day') { if (X.MG.gam) K.down('KeyE'); else K.up('KeyE'); return r; }
      if (X.MG.on) { if (X.MG.step === 'chon') X.MG.pick(0); else if (X.MG.x >= X.MG.z0 + .02 && X.MG.x <= X.MG.z0 + X.MG.zw - .02) X.MG.press(); K.up('KeyW'); return r; }
      if (document.querySelector('#hud ~ div button') && X.choose.pick) {}
      if (X.prompt) { if (me.st === 'tram' && !window.__swapped) { window.__swapped = 1; press('KeyQ'); } press(X.prompt.k); return r; }
      if (me.st === 'lai' && (me.flat || me.fuel <= 0 || X.lo?.can)) { K.up('KeyW'); if (me.v < .5) press('KeyE'); else K.down('KeyS'); return r; }
      K.up('KeyS');
      // lái: ngắm điểm cách 10 m phía trước trên tim đường
      const p = X.at(me.s + 10, X.lo && me.st === 'dat' ? -2.4 : 0), dx = p.x - me.g.position.x, dz = p.z - me.g.position.z, want = Math.atan2(dx, dz);
      let d = want - me.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      K.ax = Math.max(-1, Math.min(1, -d * 3)); if (me.st !== 'tram') K.down('KeyW');
      if (X.dua?.on && me.v > X.vlim(me.s + 4) + .6) K.up('KeyW');   // đua: vào cua thì nhả ga
      return r;
    });
    if (st.prompt && !seen.has(st.prompt)) { seen.add(st.prompt); log.push(`${st.t}s ${Math.round(st.s / st.N * 100)}% ${st.prompt}`); }
    if (st.mg && !seen.has('mg' + st.s)) { seen.add('mg' + st.s); log.push(`${st.t}s ${Math.round(st.s / st.N * 100)}% minigame`); }
    if (out && shots < 4 && (process.env.MOC ? process.env.MOC.split(',').map(Number) : [.1, .43, .56, .7]).some((x, i) => i === shots && st.s / st.N > x)) { await pg.screenshot({ path: path.join(out, `duong_${shots++}.png`) }); }
    if (errs.length || st.done) { log.push(`kết: ${JSON.stringify(st)}`); break; }
    await pg.waitForTimeout(40);
  }
  await pg.waitForTimeout(2500); try { await pg.waitForSelector('#end:not(.hide)', { timeout: 30000 }); } catch {} const end = await pg.isVisible('#end'); if (out) await pg.screenshot({ path: path.join(out, 'duong_end.png') });
  const F = await pg.evaluate(() => ({ hang: __xh.duong.dua?.hang, vang: __xh.duong.stats.vang || 0, thang: __xh.duong.stats.thang, fuel: Math.round(__xh.duong.me.fuel), dur: Math.round(__xh.duong.me.dur), tt: __xh.duong.stats.tt, do: __xh.duong.stats.do.length, van: __xh.duong.stats.van, back: __xh.duong.me.back?.id || null }));
  await b.close(); srv.close();
  return { id, done: end, final: F, log, errs: [...new Set(errs)], secs: Math.round((Date.now() - t0) / 1000) };
}
module.exports = { runDuong };
if (require.main === module) runDuong({ id: process.argv[2] || 'duong-1', out: process.argv[3] || __dirname }).then((r) => console.log(JSON.stringify(r, null, 1)));
