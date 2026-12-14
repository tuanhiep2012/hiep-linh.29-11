// Kiểm tra nhanh: npm run check [khoá trận …] [--no-bot]
// 1) soát dữ liệu từng trận (nhân vật có thật, loại vật có thật, toạ độ trong sân, đợt lính hợp lệ)
// 2) cho bot đánh thử từng trận. In mỗi trận 1 dòng; chỉ in chi tiết khi có lỗi.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), args = process.argv.slice(2), noBot = args.includes('--no-bot');
const imp = (p) => import(require('url').pathToFileURL(path.join(ROOT, p)).href);

(async () => {
  const { TRAN } = await imp('src/tran/index.js'), { HEROES, TIERS } = await imp('src/data.js');
  const LOAI = [...fs.readFileSync(path.join(ROOT, 'src/world.js'), 'utf8').matchAll(/^  (\w+): \(s, x, z/gm)].map((m) => m[1]);
  const ids = args.filter((a) => !a.startsWith('--')); const list = ids.length ? ids : Object.keys(TRAN);
  let fail = 0;
  for (const id of list) {
    const bad = [];
    if (!TRAN[id]) { console.log(`✗ ${id}: không có trong src/tran/index.js`); fail++; continue; }
    const T = (await TRAN[id]()).default, W = T.san.w / 2, D = T.san.d / 2;
    const inSan = (x, z, what) => { if (Math.abs(x) > W - .3 || Math.abs(z) > D - .3) bad.push(`${what} (${x}, ${z}) ra ngoài sân ±${W}×±${D}`); };
    for (const [k, x, z] of T.doi) { if (!HEROES[k]) bad.push(`đội: chưa có nhân vật "${k}" trong data.js`); inSan(x, z, k); }
    if (T.dem && !T.doi.some(([k]) => k === T.dem)) bad.push(`dem: "${T.dem}" không có trong đội`);
    for (const [l, x, z] of T.vat) { if (!LOAI.includes(l)) bad.push(`vật: loại "${l}" chưa có (có: ${LOAI.join(', ')})`); inSan(x, z, l); }
    for (const [x, z] of T.dan || []) inSan(x, z, 'dân');
    for (const [x, z] of T.cong) inSan(x, z, 'cổng');
    T.dot.forEach((w, i) => { for (const k of Object.keys(w)) if (k !== 'line' && !TIERS[k]) bad.push(`đợt ${i + 1}: bậc "${k}" chưa có`); });
    const tong = T.dot.reduce((a, w) => a + (w.linh || 0) + (w.kha || 0) + (w.truong || 0), 0);
    if (bad.length) { console.log(`✗ ${id}: dữ liệu sai\n  - ` + bad.join('\n  - ')); fail++; continue; }
    if (noBot) { console.log(`✓ ${id}: dữ liệu ổn · ${T.dot.length} đợt, ${tong} lính`); continue; }
    const { runBot } = require('./bot.cjs');
    const r = await runBot({ tran: id }), F = r.final, c = r.checks, miss = Object.keys(c).filter((k) => !c[k]);
    const ok = !r.errs.length && F.state === 'end' && F.enemies.alive === 0 && !miss.length;
    console.log(`${ok ? '✓' : '✗'} ${id}: hạ ${F.enemies.total - F.enemies.alive}/${tong} · ${F.time}s trong game · ${r.secs}s chạy · lỗi ${r.errs.length}` + (miss.length ? ` · chưa thử được: ${miss.join(', ')}` : ''));
    if (r.errs.length) console.log('  ' + r.errs.slice(0, 3).join('\n  '));
    if (!ok) fail++;
  }
  process.exit(fail ? 1 : 0);
})();
