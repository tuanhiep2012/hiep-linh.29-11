#!/usr/bin/env node
/* 🧰 Tạo dự án game mới từ động cơ Bá Vương Xuyên Hè.
   node khung/tao.js <thư-mục> --ten "Bá Vương Thời Xưa" --ma tx [--phu "Phong xuyên không về thời xưa"]

   Làm gì:
   1. Chép xuyen-he/game → <thư-mục>/game (Xuyên Hè KHÔNG bị động vào; sửa động cơ ở Xuyên Hè rồi tạo lại / chép tay sang).
   2. Bỏ nội dung riêng của Xuyên Hè, giữ chuỗi mẫu chạy được: cảnh nha-phong → cảnh cong-bk → trận ti-thi-khai → bản đồ khu-tro → đường duong-1.
      Bản đồ mẫu được lọc: điểm / người trỏ tới nội dung đã bỏ thì bỏ theo. Mọi chiêu võ (src/vo) giữ nguyên.
   3. Đổi tên game, đổi tiền tố bộ nhớ trình duyệt xh_ → <ma>_ (các game chạy chung địa chỉ không đè bản lưu của nhau).
   4. Chép khuôn tài liệu khung/mau-tai-lieu/* → <thư-mục>/ (KE_HOACH, KICH_BAN, GDD, THOAI, tiến độ), điền tên game.
   5. Chạy npm run check -- --no-bot để chắc dự án mới sạch lỗi ngay từ đầu. */
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');

const goc = path.resolve(__dirname, '..'), NGUON = path.join(goc, 'xuyen-he/game'), MAU = path.join(__dirname, 'mau-tai-lieu');
const arg = process.argv.slice(2), lay = (k, d) => { const i = arg.indexOf('--' + k); return i >= 0 ? arg[i + 1] : d; };
const dich = arg[0] && !arg[0].startsWith('--') ? path.resolve(arg[0]) : null, TEN = lay('ten'), MA = lay('ma'), PHU = lay('phu', '');
if (!dich || !TEN || !MA || !/^[a-z]{2,4}$/.test(MA)) {
  console.log('Cách dùng: node khung/tao.js <thư-mục> --ten "Tên game" --ma <2–4 chữ thường> [--phu "một câu tóm tắt"]'); process.exit(1);
}
if (fs.existsSync(dich) && fs.readdirSync(dich).length) { console.log('✗ Thư mục đã có file: ' + dich); process.exit(1); }

/* nội dung giữ lại làm mẫu */
const GIU = {
  tran: ['ti-thi-khai'],
  canh: ['nha-phong', 'cong-bk'],
  pho: ['khu-tro'],
  duong: ['duong-1'],
};
const DONG_CO = { canh: ['play.js', 'bo-canh.js', 'index.js'], pho: ['walk.js', 'index.js'], duong: ['drive.js', 'canh-duong.js', 'tram.js', 'index.js'], tran: ['index.js'] };
const coThat = (loai, k) => GIU[loai]?.includes(k);

/* 1. chép (bỏ ảnh thử trong test/, node_modules) */
const G = path.join(dich, 'game');
fs.cpSync(NGUON, G, { recursive: true, filter: (p) => !/node_modules|[\\/]test[\\/][^\\/]+\.png$/.test(p) });

/* 2. bỏ nội dung + viết lại danh sách đăng ký */
for (const loai of Object.keys(GIU)) {
  const d = path.join(G, 'src', loai);
  for (const f of fs.readdirSync(d)) if (f.endsWith('.js') && !DONG_CO[loai].includes(f) && !coThat(loai, f.slice(0, -3))) fs.rmSync(path.join(d, f));
  const p = path.join(d, 'index.js'), s = fs.readFileSync(p, 'utf8');
  const dong = s.split('\n').filter((l) => { const m = l.match(/^\s*'([\w-]+)'\s*:\s*\(\)\s*=>\s*import/); return !m || coThat(loai, m[1]); });
  fs.writeFileSync(p, dong.join('\n'));
}
// bản đồ mẫu: bỏ điểm trỏ tới trận / cảnh / đường / bản đồ đã bỏ; bỏ người gắn với điểm đã bỏ
(async () => {
  for (const k of GIU.pho) {
    const p = path.join(G, 'src/pho', k + '.js'), D = (await import(p)).default, dau = fs.readFileSync(p, 'utf8').match(/^\/\*[\s\S]*?\*\//)?.[0] || '';
    const moOk = (mo) => { if (!mo) return true; const m = mo.match(/^(tran|canh|duong|pho)=([\w-]+)/); return !m || coThat(m[1], m[2]); };
    D.diem = D.diem.filter((d) => moOk(d.mo)); const con = new Set(D.diem.map((d) => d.id));
    for (const d of D.diem) { if (d.sang && !coThat('pho', d.sang)) delete d.sang; if (d.truoc && !con.has(d.truoc)) delete d.truoc; }
    D.nguoi = (D.nguoi || []).filter((n) => (!n.den || con.has(n.den)) && (!n.khi || con.has(n.khi)));
    for (const n of D.nguoi) if (n.sau) for (const s of Object.keys(n.sau)) if (!con.has(s)) delete n.sau[s];
    fs.writeFileSync(p, `${dau}\n/* (bản mẫu do khung/tao.js lọc từ Xuyên Hè – thay bằng bản đồ của game mới) */\nexport default ${JSON.stringify(D, null, 1)};\n`);
  }

  /* 3. tên game, tiền tố lưu, link trong menu */
  const duyet = (d, f) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== 'lib') duyet(p, f); } else if (/\.(js|cjs|html|md|json|css)$/.test(e.name)) f(p); } };
  duyet(G, (p) => { const s = fs.readFileSync(p, 'utf8'); const t = s.replace(/\bxh_/g, MA + '_').replace(/Bá Vương Xuyên Hè/g, TEN); if (t !== s) fs.writeFileSync(p, t); });
  { const p = path.join(G, 'index.html'); let s = fs.readFileSync(p, 'utf8');
    s = s.replace(/<button[^>]*location\.search='(tran|canh|duong|pho)=([\w-]+)'[^>]*>.*?<\/button>/g, (b, l, k) => (coThat(l, k) ? b : ''));
    fs.writeFileSync(p, s); }
  { const p = path.join(G, 'package.json'), j = JSON.parse(fs.readFileSync(p, 'utf8')); j.name = path.basename(dich); fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n'); }
  fs.writeFileSync(path.join(G, 'KHUNG.md'), `# ${TEN} – động cơ\n\nTạo ngày ${new Date().toISOString().slice(0, 10)} bằng \`node khung/tao.js\` từ \`xuyen-he/game\`. Tài liệu động cơ đầy đủ: \`BAN_GIAO.md\` (của Xuyên Hè, phần lệnh / dữ liệu vẫn đúng).\nTiền tố lưu: \`${MA}_\`. Nội dung mẫu còn giữ: ${Object.entries(GIU).map(([l, a]) => l + ': ' + a.join(', ')).join(' · ')} – thay dần bằng nội dung của game mới.\nModule còn dữ liệu Xuyên Hè cần đổi khi game mới cần: \`src/data.js\` (HEROES), \`src/luu.js\` (VUNG, TEN_BAN, DO), \`src/manh-moi.js\` (MANH), \`src/diem-chup.js\`, \`src/render/chars-data.js\` (hồ sơ nhân vật).\n`);

  /* 4. khuôn tài liệu */
  if (fs.existsSync(MAU)) {
    const chep = (a, b) => { for (const e of fs.readdirSync(a, { withFileTypes: true })) { const x = path.join(a, e.name), y = path.join(b, e.name); if (e.isDirectory()) { fs.mkdirSync(y, { recursive: true }); chep(x, y); } else fs.writeFileSync(y, fs.readFileSync(x, 'utf8').replace(/\{\{TEN\}\}/g, TEN).replace(/\{\{PHU\}\}/g, PHU).replace(/\{\{MA\}\}/g, MA)); } };
    chep(MAU, dich);
  }

  /* 5. soát */
  console.log(`✓ Đã tạo ${path.relative(goc, dich)}/ – "${TEN}" (lưu: ${MA}_*)`);
  try { const r = execSync('node test/check.cjs --no-bot', { cwd: G, encoding: 'utf8' }); const sai = r.split('\n').filter((l) => l.startsWith('✗')); console.log(sai.length ? r : `✓ Soát dữ liệu: ${r.split('\n').filter((l) => l.startsWith('✓')).length} mục ổn`); }
  catch (e) { console.log('✗ Soát dữ liệu có lỗi:\n' + (e.stdout || e.message)); process.exitCode = 1; }
})();
