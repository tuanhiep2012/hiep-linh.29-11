#!/usr/bin/env node
/* Dựng bản phát hành cho người chơi từ game/: node tools/phat-hanh.js <thư mục đích>
   - Bỏ: test/, BAN_GIAO.md, package.json, xuong.html + src/vo/xuong.js (xưởng võ), tai.html + src/tai.js (thử tải).
   - index.html: bỏ mục "Cho người làm game" (<details id="dev">), đổi tiêu đề trang; ?tran= / ?dev= vẫn chạy (bản đồ mở trận bằng ?tran=).
   In ra danh sách file (đường dẫn tương đối) để đăng artifact. */
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '..', 'game'), DST = path.resolve(process.argv[2] || 'phat-hanh');
const BO = new Set(['test', 'BAN_GIAO.md', 'package.json', 'package-lock.json', 'node_modules', 'xuong.html', 'tai.html', 'src/tai.js', 'src/vo/xuong.js']);
fs.rmSync(DST, { recursive: true, force: true });
const ds = [];
(function chep(rel) {
  for (const e of fs.readdirSync(path.join(SRC, rel), { withFileTypes: true })) {
    const r = rel ? rel + '/' + e.name : e.name; if (BO.has(r) || e.name.startsWith('.')) continue;
    if (e.isDirectory()) { chep(r); continue; }
    fs.mkdirSync(path.join(DST, rel), { recursive: true }); fs.copyFileSync(path.join(SRC, r), path.join(DST, r)); ds.push(r);
  }
})('');
let html = fs.readFileSync(path.join(DST, 'index.html'), 'utf8');
const n0 = html.length;
html = html.replace(/\s*<details id="dev">[\s\S]*?<\/details>/, '').replace(/<title>[^<]*<\/title>/, '<title>Bá Vương Xuyên Hè</title>');
if (html.length === n0) { console.error('Không tìm thấy <details id="dev"> trong index.html'); process.exit(1); }
fs.writeFileSync(path.join(DST, 'index.html'), html);
for (const r of ds) if (r.endsWith('.js') || r.endsWith('.html')) { const t = fs.readFileSync(path.join(DST, r), 'utf8'); if (/xuong\.html|tai\.html/.test(t.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, ''))) console.error('⚠ còn nhắc tới trang đã bỏ: ' + r); }
console.log(ds.join('\n'));
