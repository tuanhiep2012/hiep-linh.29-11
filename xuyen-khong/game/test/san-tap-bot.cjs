// Bot chơi thử sân tập: node test/san-tap-bot.cjs [bài 0|1|2|3|4|all] [thư mục ảnh]
// Bài 3, 4: Phong của bot bất tử (thử đường thắng: đủ 4 đợt, nước lên); cân bằng thì người thử.
// Cần server tĩnh ở cổng 8765 trong xuyen-khong/game (python3 -m http.server 8765)
const { chromium } = require('playwright');
const [, , chon = 'all', out = ''] = process.argv;
const BOT = () => {
  const S = window.__st, P = S.PHIM, B = S.BAM, d = (a, b) => Math.hypot(a.root.position.x - b.root.position.x, a.root.position.z - b.root.position.z);
  let tJ = 0, lenh0 = -1, now = 0;
  const di = (x, z, r = .8) => { const p = S.phong.root.position, dx = x - p.x, dz = z - p.z; if (Math.hypot(dx, dz) < r) return true; P.d = dx > .4; P.a = dx < -.4; P.s = dz > .4; P.w = dz < -.4; return false; };
  const nhin = (x, z) => { const p = S.phong.root.position; S.ORB.yaw = Math.atan2(-(x - p.x), -(z - p.z)); };
  window.__botStep = (dt) => {
    now += dt;
    const p = S.phong; if (!p || !S.dang) return;
    for (const k of 'wasdlo') P[k] = false;
    const ds = S.QUAN.filter((u) => u.phe === 'dich' && u.st !== 'ra').sort((a, b) => d(a, p) - d(b, p));
    const bai = S.G.dem.__bai, bu = S.buoc;
    const th = ds.find((u) => u.st === 'vung' && !u.atk.hit && !u.atk.ban && d(u, p) < u.P.tam + 1.2);
    if (th) { if (th.atk.nang) { if (th.stT > th.atk.pha[0] - .22) B.add(' '); } else if (th.stT > (bai === 0 && bu === 0 ? 0 : th.atk.pha[0] - .17)) P.l = true; if (bai === 0 && bu < 3) return; }
    const danh = (v) => { if (!v) return; if (d(v, p) > (v.ky ? 2.4 : 1.8)) di(v.root.position.x, v.root.position.z, .5); else if (now - tJ > .45 && !th) { tJ = now; B.add(v.st === 'cho' ? 'j' : Math.random() < .25 ? 'k' : 'j'); } };
    if (bai === 4) { if (ds[0]) danh(ds[0]); return; }
    if (bai === 0) { if (bu < 3) { const v = ds[0]; if (v && d(v, p) > 2.2) di(v.root.position.x, v.root.position.z, 2); } else danh(ds[0]); return; }
    if (bai === 1) {
      const T = S.ta, c = (() => { let x = 0, z = 0, n = 0; for (const u of T.tv) if (u.st !== 'ra' && u.la !== 1) { x += u.root.position.x; z += u.root.position.z; n++; } return [x / n, z / n]; })();
      if (bu === 0) { if (T.lenh !== 'theo') B.add('z'); di(9, 5); }
      if (bu === 1) { if (T.lenh !== 'giu') B.add('x'); else di(-4, 7); }
      if (bu === 2) { if (T.lenh !== 'theo') B.add('z'); if (T.doiHinh !== 'hangKhien') (P.o = true, B.add('2')); if (!di(c[0], c[1] - 1.5, 3) === false) {} if (ds[0]) { const q = ds[0].root.position; nhin(q.x, q.z); } }
      if (bu === 3) { if (ds[0]) { const q = ds[0].root.position; nhin(q.x, q.z); if (T.lenh !== 'xong' || now - lenh0 > 2.5) { lenh0 = now; B.add('c'); } danh(ds[0]); } }
      if (bu === 4) { const k = ds.find((u) => u.ky); if (k) { if (T.lenh !== 'theo') B.add('z'); if (T.doiHinh !== 'muiGiao') (P.o = true, B.add('3')); const q = k.root.position; S.phong.huong = Math.atan2(q.x - p.root.position.x, q.z - p.root.position.z); di(c[0], c[1], 2.5); } else { if (T.doiHinh !== 'tudo') (P.o = true, B.add('1')); if (ds[0]) { const q = ds[0].root.position; nhin(q.x, q.z); if (T.lenh !== 'xong') B.add('c'); danh(ds[0]); } } }
      if (bu === 5) { if (T.lenh !== 'rut') B.add('v'); else B.add('h'); }
      return;
    }
    if (bai === 3) {
      const T = S.ta, tg = ds.find((u) => u.tuong), q = tg ? tg.root.position : null;
      if (bu === 0) { if (T.lenh !== 'theo') B.add('z'); const v = ds.find((u) => d(u, p) < 2.2); if (v) danh(v); else di(5.5, 8, .8); }
      if (bu === 1 && q) { if (T.doiHinh !== 'muiGiao') (P.o = true, B.add('3')); nhin(q.x, q.z); if (T.lenh !== 'xong' || now - lenh0 > 2.5) { lenh0 = now; B.add('c'); } const v = ds.find((u) => d(u, p) < 1.6 && !u.tuong); if (v) danh(v); else di(q.x + 2, q.z, .5); }
      if (bu === 2) { const v = ds.find((u) => !u.tuong && d(u, p) < 6) || tg; danh(v); }
      if (bu === 3 && tg) { if (!S.VONG.on && !S.G.dem.dauTuong && d(tg, p) < 3) B.add('e'); danh(tg); }
      return;
    }
    if (bai === 2) {
      const T = S.ta, cung = ds.some((u) => u.vk === 'cung'), kyb = ds.some((u) => u.ky);
      const want = kyb ? 'muiGiao' : cung ? 'hangKhien' : 'tudo'; if (T.doiHinh !== want) (P.o = true, B.add(want === 'muiGiao' ? '3' : want === 'hangKhien' ? '2' : '1'));
      if (T.lenh !== 'giu') B.add('x');
      if (p.khi >= 40 && T.sk < 55) B.add('h');
      const gan = ds.filter((u) => Math.hypot(u.root.position.x, u.root.position.z - 1.2) < 7);
      if (gan[0]) danh(gan[0]); else di(0, 2.5, 1);
      if (S.G.dem.__lastCo !== true) for (const n of S.NGU) if (n.co?.roi && n.phe === 'ta') { di(n.co.g.position.x, n.co.g.position.z, .8); B.add('e'); }
    }
  };
};
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 960, height: 600 } });
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message + ' @ ' + (e.stack || '').split('\n')[1]));
  await pg.goto('http://localhost:8765/san-tap.html'); await pg.waitForTimeout(2500);
  await pg.evaluate(BOT);
  const ds = chon === 'all' ? [0, 1, 2, 3, 4] : [+chon];
  for (const i of ds) {
    await pg.evaluate(([i, BT]) => { window.__toc = 3; window.__st.batDau(i); window.__st.G.dem.__bai = i; if (BT) window.__st.phong.batTu = 2; }, [i, i >= 2]);
    const t0 = Date.now(); let r;
    while (Date.now() - t0 < 240000) {
      await pg.waitForTimeout(4000);
      r = await pg.evaluate(() => { const S = window.__st; return { dang: S.dang, buoc: S.buoc, hp: S.phong?.hp | 0, sk: S.ta ? S.ta.sk | 0 : '-', dich: S.QUAN.filter((u) => u.phe === 'dich' && u.st !== 'ra').length, kq: document.getElementById('kqTieuDe').textContent, ly: document.getElementById('kqLoi').textContent.slice(0, 80), t: S.G.thoiGian | 0, ben: S.mucBen | 0 }; });
      if (out) await pg.screenshot({ path: `${out}/bai${i}.png` });
      if (!r.dang) break;
    }
    console.log(`bài ${i + 1}: ${r.dang ? 'HẾT GIỜ' : r.kq} · bước ${r.buoc + 1} · máu ${r.hp} · sĩ khí ${r.sk} · giặc còn ${r.dich} · t=${r.t}s · bến ${r.ben} ${r.dang ? '' : '· ' + r.ly}`);
  }
  console.log(errs.length ? errs.slice(0, 8).join('\n') : 'không lỗi');
  await b.close();
})();
