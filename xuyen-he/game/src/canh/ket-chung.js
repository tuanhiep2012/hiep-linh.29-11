/* Dùng chung cho đoạn kết "Chuyến xe cuối hè" (ket-lang → ket-ban → ket-bien → ket-pho → nhap-hoc).
   hang(x, z, huong, hàng…): xếp người thành hàng chụp ảnh, hàng đầu ngồi; mỗi hàng là mảng id, phần tử dạng '?cờ id' / '?!cờ id' chỉ đứng khi đúng cờ. Trả về các dòng @vai/@lam. */
export const DOAN = ['phong', 'khai', 'khoa', 'hung', 'dai', 'mai', 'apao', 'vy', 'minh', 'hai', 'long', 'trang', 'quan', 'tung'];
export function hang(x, z, huong, ...hangs) {
  const r = huong * Math.PI / 180, fx = Math.sin(r), fz = Math.cos(r), sx = Math.cos(r), sz = -Math.sin(r), out = [];
  hangs.forEach((h, i) => h.forEach((id, j) => {
    const m = id.match(/^(\?!?[\w>=-]+)\s+(\w+)$/), k = m ? m[2] : id, dk = m ? m[1] + ' ' : '', o = (j - (h.length - 1) / 2) * .72 + (i % 2) * .2, b = -i * .8;
    out.push(`${dk}@vai ${k} ${(x + sx * o + fx * b).toFixed(2)},${(z + sz * o + fz * b).toFixed(2)} ${huong}`);
    if (i === 0) out.push(`${dk}@lam ${k} ngoi`);
  }));
  return out.join('\n');
}
const L0 = { h: 1, w: 1, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#4a6a8a', topT: 'tee', pants: '#2a2a2e', shoes: '#141218', acc: [], layer: [] };
export const dan = (n, o = {}) => ({ n, look: { ...L0, ...o } });
