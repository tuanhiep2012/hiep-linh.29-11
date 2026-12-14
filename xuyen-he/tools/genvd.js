const { PROP_GROUPS, PROPS } = require(process.argv[2]);
const T = { day: 'Đẩy vào', do: 'Đá đổ' };
let o = `# Bộ vật dụng – Bá Vương Xuyên Hè\n\n> GĐ1. Mô hình 3D low-poly tranh vẽ, cùng kiểu với nhân vật (tô bóng 3 bậc, texture vẽ tay, bảng 32 màu trong \`NHAN_VAT.md\` §2).\n> Xem và xoay mô hình ở trang **Bộ vật dụng** (\`thiet-ke/vat-dung/index.html\`). Dữ liệu: \`vat-dung/props-data.js\`; hàm dựng: \`vat-dung/props.js\` (dùng chung bộ chất liệu trong \`nhan-vat/painted.js\`).\n\n## Quy ước\n\n| Mục | Quy ước |\n|---|---|\n| Kích thước | Dựng theo mét; 1 m = 1,28 đơn vị cảnh (Phong cao 1,68 m) |\n| Chất liệu | Vải, da/nhựa bóng, kim loại, gỗ (thớ), rơm/mây tre (đan), sơn trơn |\n| Xe | Không logo hãng thật; nhận ra chủ qua màu và đồ buộc kèm |\n| Vật trong trận | Viền nhấp nháy khi Phong đứng gần (GDD §4.4). **Đẩy vào**: ×1,5 sát thương, địch nằm 2 giây. **Đá đổ**: đè địch trong vùng, 40 sát thương |\n| Đồ trong túi | Mô hình nhỏ đúng cỡ thật, phóng to khi xem ở trang Túi đồ |\n\n`;
for (const g of PROP_GROUPS) {
  const it = PROPS.filter((p) => p.g === g.id);
  o += `## ${g.n} (${it.length})\n\n${g.d}\n\n| Món | Của ai / ở đâu |${g.id === 'tran' ? ' Kiểu |' : ''} Dùng làm gì | Tạo hình |${g.id === 'qc' ? ' Sau khi hạ trùm |' : ''}\n|---|---|${g.id === 'tran' ? '---|' : ''}---|---|${g.id === 'qc' ? '---|' : ''}\n`;
  for (const p of it) o += `| **${p.n}** | ${p.o} |${g.id === 'tran' ? ` ${T[p.t]} |` : ''} ${p.u} | ${p.d} |${g.id === 'qc' ? ` ${p.hu || 'Giữ nguyên'} |` : ''}\n`;
  o += '\n';
}
process.stdout.write(o);
