// Sinh trang đọc GDD từ thiet-ke/GDD.md, dùng chung khuôn của kich-ban.cjs (cần marked@12 qua NODE_PATH)
// node tools/gdd.cjs thiet-ke/GDD.md thiet-ke/gdd.html
const fs = require('fs'), cp = require('child_process'), path = require('path');
const [, , vao, ra] = process.argv;
cp.execFileSync(process.execPath, [path.join(__dirname, 'kich-ban.cjs'), vao, ra], { stdio: 'inherit' });
let h = fs.readFileSync(ra, 'utf8');
h = h.replace(/<title>.*?<\/title>/, '<title>Bá Vương Xuyên Không — Thiết kế lối chơi</title>')
  .replace(/<meta name="claude:search" content="[^"]*">/, '<meta name="claude:search" content="Tài liệu thiết kế lối chơi game Bá Vương Xuyên Không: hành động và chỉ huy ngũ quân thời Trần theo thời gian thực. Bảng điều khiển, chỉ số, giáp, đánh có nhịp, sĩ khí, cờ hiệu, đội hình, khắc chế, con nước, sa bàn trước trận, đấu tướng và mô hình ba tầng chi tiết. Giống tài liệu GDD của game chiến thuật hành động.">')
  .replace(/<span class="tag">.*?<\/span>/, '<span class="tag">Thiết kế lối chơi (GDD) · chờ duyệt</span>')
  .replace(/<section class="dv">[\s\S]*?<\/section>/, '');
fs.writeFileSync(ra, h);
