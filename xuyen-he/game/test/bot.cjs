// Bot thử một trận. Dùng: node test/bot.cjs [khoá trận] [thư mục ảnh]   (gọn hơn: npm run check)
// Vào trận, bật bất tử, đánh hết các đợt, thử túm–ném, đá đổ bảng, chiêu đôi, Nộ; trả kết quả + lỗi console.
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

async function runBot({ tran = '', out = null, verbose = false } = {}) {
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
  const OUT = out;
  const port = srv.address().port, errs = [], t0 = Date.now();
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  if (process.env.CO) await pg.addInitScript((co) => { if (!sessionStorage.__co) { sessionStorage.__co = 1; localStorage.setItem('xh_luu', JSON.stringify({ co: Object.fromEntries(co.split(',').map((c) => [c, 1])), qm: 0, tt: {} })); } }, process.env.CO);   // CO=cờ1,cờ2: chạy trận với các cờ đã có
  if (process.env.SUB) await pg.addInitScript(() => { addEventListener('DOMContentLoaded', () => { const s = document.getElementById('sub'); if (s) new MutationObserver(() => console.log('SUB ' + s.textContent)).observe(s, { childList: true, subtree: true, characterData: true }); }); });   // SUB=1: in câu nói trong trận
  if (process.env.SUB) pg.on('console', (m) => m.text().startsWith('SUB ') && console.error(m.text()));
  pg.on('pageerror', (e) => errs.push(e.stack.split('\n').slice(0, 3).join(' | '))); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await pg.goto(`http://localhost:${port}/index.html${tran ? '?tran=' + tran : ''}${process.env.GIO ? '&gio=' + process.env.GIO : ''}`); await pg.waitForTimeout(800);
  if (process.env.THAT) { await pg.evaluate(() => { const L = JSON.parse(localStorage.getItem('xh_luu') || '{}'); L.tui = { banh_mi: 1, bang_gac: 1 }; localStorage.setItem('xh_luu', JSON.stringify(L)); }); await pg.reload(); await pg.waitForTimeout(800); }   // túi đồ bình thường
  await pg.evaluate(() => { __xh.G.tuThoai = true; }); await pg.click('#go'); await pg.waitForTimeout(600);
  await pg.evaluate(() => __xh.skipIntro()); await pg.waitForTimeout(300);
  const snap = () => pg.evaluate(() => __xh.snap());
  let lastI = 0, didHuongDan = false, didCuu = false, didLenh = false, coMai = false, shot = 0, didCut = false, didThrow = false, didProp = false, didRage = false;
  if (!process.env.THAT) await pg.evaluate(() => __xh.god());
  else await pg.evaluate(() => { window.__THAT = 1; if (!window.__xh.G.__dmg) { const G = __xh.G, o = G.afterDamage; G.__dmg = {}; G.afterDamage = function (a, t, c, ...r) { if (t === G.phong) { const k = (a?.tier || a?.key || '?') + (a?.trum ? '*' : ''); G.__dmg[k] = (G.__dmg[k] || 0) + c; } return o.call(this, a, t, c, ...r); }; } });   // THAT=1: đánh thật (đo độ khó)
  // bot: tiến về địch gần nhất, đấm/đá xen kẽ
  for (let i = 0; i < (process.env.THAT ? 1600 : 900); i++) {
    const s = await snap(); lastI = i; if (s.state === 'end') break;
    if (process.env.DBG && i % 10 === 0) console.error(i, await pg.evaluate(() => { const G = __xh.G, e = G.fighters.find((f) => f.doiThu); return JSON.stringify({ st: G.state, hd: G.hd && [G.hd.buoc, G.hd.dem], P: [G.phong.state, +G.phong.t.toFixed(2)], e: e && [e.state, e.atkPhase, e.cach, +e.dist(G.phong).toFixed(2), +e.aiT.toFixed(2)] }); }));
    const act = await pg.evaluate(({ i, daNem }) => {
      const G = __xh.G, P = G.phong, K = __xh.keys;
      const en = G.fighters.filter((f) => f.side === 'dich' && f.hp > 0 && f.up).sort((a, b) => (b.omHang ? 99 : 0) - (a.omHang ? 99 : 0) + P.dist(a) - P.dist(b));   // đuổi tên ôm hàng trước
      const e = en[0]; K.ax = 0; K.az = 0; if (!e) return 'wait';
      const d = P.dist(e);
      // trận học chiêu (bước đỡ có xong: true): đứng quay mặt, giữ L khi đối thủ đang lấy đà
      const hb = G.hd && G.tran.huongDan[G.hd.buoc]; if (hb && hb.k === 'do' && hb.xong) { P.face = P.angTo(e); if (e.state === 'atk' && e.atkPhase === 'wind' && e.t > e.windT - .3) K.down('KeyL'); else if (P.state === 'block' && P.t > .5) K.up('KeyL'); return 'do'; }
      // học Thác Đổ: sát đối thủ, giữ K ~0,95 giây rồi thả
      if (hb && hb.k === 'thacdo') { if (d > 1.4) { K.ax = (e.pos.x - P.pos.x) / d; K.az = (e.pos.z - P.pos.z) / d; return 'move'; } P.face = P.angTo(e); if (!window.__kH) { if (P.free) { K.down('KeyK'); window.__kH = G.time; } } else if (G.time - window.__kH > .95) { K.up('KeyK'); window.__kH = 0; } return 'thac'; }
      // Sấm đá xoay: đỡ nhịp thứ ba
      if (e.cach === 'xoay' && e.xoayN === 3 && e.state === 'atk' && d < 3) { P.face = P.angTo(e); K.down('KeyL'); return 'do3'; }
      if (e.cach === 'xoay' && P.state === 'block' && e.xoayN !== 3) K.up('KeyL');
      // đi thử tới bảng quảng cáo gần nhất có địch ở gần, đá đổ
      const sign = G.world.props.find((s) => !s.fallen && en.some((o) => Math.hypot(o.pos.x - s.x, o.pos.z - s.z) < 4));
      if (sign && i > 60 && i % 7 === 0 && Math.hypot(P.pos.x - sign.x, P.pos.z - sign.z) < 6) {
        const nx = Math.sin(sign.ry), nz = Math.cos(sign.ry), side = (P.pos.x - sign.x) * nx + (P.pos.z - sign.z) * nz > 0 ? 1 : -1;
        const gx = sign.x + nx * side * 1.2, gz = sign.z + nz * side * 1.2, dd = Math.hypot(gx - P.pos.x, gz - P.pos.z);
        if (dd > .5) { K.ax = (gx - P.pos.x) / dd; K.az = (gz - P.pos.z) / dd; return 'to-sign'; }
        P.face = Math.atan2(sign.x - P.pos.x, sign.z - P.pos.z); K.down('KeyK'); K.up('KeyK'); return 'kick-sign';
      }
      if (window.__THAT && P.free && (P.hp < P.maxhp * .5 || G.mates.some((m) => m.guc)) && !(window.__anT > G.time - 3)) { window.__anT = G.time; K.down('KeyH'); K.up('KeyH'); }   // ăn / băng bó
      // THAT=1 (người chơi trung bình): đỡ khi kẻ nặng / trùm gần đó đang lấy đà
      if (window.__THAT) { const nang = en.find((o) => (o.trum || o.heavy || o.tt?.heavy) && P.dist(o) < 2.6 && o.state === 'atk' && o.atkPhase === 'wind');
        if (nang) { P.face = P.angTo(nang); K.down('KeyL'); return 'do-nang'; } if (P.state === 'block') K.up('KeyL'); }
      if (d > 1.3) { K.ax = (e.pos.x - P.pos.x) / d; K.az = (e.pos.z - P.pos.z) / d; K.run = d > 4; return 'move'; }
      const r = i % 9;
      if ((r === 4 || !daNem) && !e.trum) return 'grab';   // chưa túm được lần nào thì thử dày hơn (trận ít địch)
      if (r % 3 === 2) { K.down('KeyK'); K.up('KeyK'); return 'K'; }
      K.down('KeyJ'); K.up('KeyJ'); return 'J';
    }, { i, daNem: didThrow });
    if (act === 'grab') {
      await pg.evaluate(() => __xh.keys.down('KeyJ'));   // giữ J tới khi túm được (≤ 1,5 s; bị đánh trúng thì chờ hết choáng)
      for (let w = 0; w < 15; w++) { await pg.waitForTimeout(100); if (w >= 6 && await pg.evaluate(() => __xh.G.phong.state === 'grab')) break; } await pg.evaluate(() => __xh.keys.up('KeyJ'));
      const g = await pg.evaluate(() => __xh.G.phong.state);
      if (g === 'grab') { await pg.evaluate(() => { __xh.keys.down('KeyK'); __xh.keys.up('KeyK'); __xh.keys.down('KeyJ'); __xh.keys.up('KeyJ'); }); didThrow = true; }
    }
    if (!process.env.THAT && (i === 120 || i === 400)) { await pg.evaluate(() => __xh.fill()); await pg.evaluate(() => { __xh.keys.down('KeyU'); __xh.keys.up('KeyU'); }); await pg.waitForTimeout(120); if (!shot++ && OUT) await pg.screenshot({ path: path.join(OUT, 'xh_cut.png') }); await pg.waitForTimeout(600); didCut = true; }
    // đồng đội gục → Phong chạy tới giữ E kéo dậy (hoặc Vy kéo trước)
    // trận hướng dẫn: bot tự đấm/đá qua được bước đầu, rồi bỏ qua phần còn lại (đỡ/né cần người)
    if (i === 70 && s.hd && !await pg.evaluate(() => __xh.G.tran.huongDan.at(-1).xong)) { didHuongDan = await pg.evaluate(() => __xh.G.hd.buoc >= 1); await pg.evaluate(() => __xh.G.hdBo()); }
    if (s.hd && !didHuongDan) didHuongDan = await pg.evaluate(() => !!__xh.G.hdXong);
    if (i === 150) {
      await pg.evaluate(() => { __xh.gucThu(__xh.G.mates[0]?.key); __xh.keys.down('KeyO'); __xh.keys.up('KeyO'); });
      didLenh = (await snap()).lenh === 'xong';
      for (let j = 0; j < 160 && !didCuu; j++) {
        didCuu = await pg.evaluate(() => {
          const G = __xh.G, P = G.phong, K = __xh.keys, m = G.mates.find((o) => o.guc);
          if (!m) { K.up('KeyE'); K.ax = K.az = 0; return true; }
          const d = P.dist(m); if (d > 1.1) { K.up('KeyE'); K.ax = (m.pos.x - P.pos.x) / d; K.az = (m.pos.z - P.pos.z) / d; } else { K.ax = K.az = 0; K.down('KeyE'); }
          return false;
        });
        await pg.waitForTimeout(80);
      }
      await pg.evaluate(() => { __xh.keys.up('KeyE'); __xh.keys.down('KeyO'); __xh.keys.up('KeyO'); __xh.keys.down('KeyO'); __xh.keys.up('KeyO'); });
    }
    // chiêu đôi của Mai: Khoảnh Khắc → ảnh nhật ký
    if (i === 300) coMai = await pg.evaluate(() => { const ok = __xh.G.mates.some((m) => m.key === 'mai' && m.hp > 0); if (ok) { __xh.fillOne('mai'); __xh.G.mates.forEach((m) => { if (m.key !== 'mai') m.anyi = 0; }); __xh.keys.down('KeyU'); __xh.keys.up('KeyU'); } return ok; });
    if (i === 200 || i === 500) { await pg.evaluate(() => { __xh.G.phong.no = 100; __xh.keys.down('KeyI'); __xh.keys.up('KeyI'); }); didRage = true; }
    if (i === 250) { // đá đổ bảng: đặt Phong cạnh chân bảng, gom 2 lính vào vùng đổ
      await pg.evaluate(() => { const G = __xh.G, s = G.world.props[0]; if (!s) return; const P = G.phong, nx = Math.sin(s.ry), nz = Math.cos(s.ry);
        P.pos.set(s.x - nx * 1, 0, s.z - nz * 1); P.face = s.ry; P.set('idle');
        G.fighters.filter((f) => f.side === 'dich' && f.hp > 0).slice(0, 2).forEach((f, k) => { f.pos.set(s.x + nx * 2 + (k - .5), 0, s.z + nz * 2); f.set('idle'); });
        __xh.keys.down('KeyK'); __xh.keys.up('KeyK'); });
      await pg.waitForTimeout(1200);
    }
    if (i === 90 && OUT) await pg.screenshot({ path: path.join(OUT, 'xh_fight.png') });
    await pg.waitForTimeout(70);
    if (verbose && i % 60 === 0) console.log(JSON.stringify(await snap()));
  }
  const s = await snap(); didProp = s.props.some((x) => x);
  await pg.waitForTimeout(2500); if (OUT) await pg.screenshot({ path: path.join(OUT, 'xh_end.png') });
  if (process.env.THAT) console.error('TUI', tran, await pg.evaluate(() => JSON.stringify([JSON.parse(localStorage.getItem('xh_luu') || '{}').tui, __xh.G.stats.anBanh || 0, __xh.G.stats.bang || 0])));
  if (process.env.THAT) console.error('DMG', tran, JSON.stringify(await pg.evaluate(() => __xh.G.__dmg)), await pg.evaluate(() => __xh.G.phong.maxhp));
  const F = await snap(), endShown = await pg.isVisible('#end');
  await b.close(); srv.close();
  return { tran: tran || 'mặc định', final: F, checks: { ...(F.mates.length && lastI > 160 ? { didCuu, didLenh, didCut } : {}), ...(F.coHang ? { didHang: !!F.hang } : {}), ...(F.hd ? { didHuongDan } : {}), ...(coMai ? { didAnh: F.anh > 0 } : {}), ...(F.coSap ? { didSap: F.sapDo > 0 } : {}), ...(lastI > 120 ? { didThrow } : {}), didProp: didProp || !F.props.length, ...(lastI > 210 ? { didRage } : {}), endShown }, errs: [...new Set(errs)], secs: Math.round((Date.now() - t0) / 1000) };
}
module.exports = { runBot };
if (require.main === module) runBot({ tran: process.argv[2] || '', out: process.argv[3] || __dirname, verbose: true }).then((r) => console.log(JSON.stringify(r, null, 1)));
