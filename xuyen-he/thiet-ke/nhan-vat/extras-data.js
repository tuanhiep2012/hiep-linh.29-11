/* Bá Vương Xuyên Hè – vai phụ không tên (lính Đất Vàng, đánh thuê theo vùng, dân 4 vùng, trẻ con, người già).
   Mỗi kiểu là một "khuôn": khung người + bộ đồ cố định + phần ngẫu nhiên (màu trong khoảng cho phép, tóc, phụ kiện).
   makeExtra(kiểu, hạt giống) → look giống hồ sơ chính (cùng bộ dựng painted.js). Màu chỉ lấy từ bảng 32 màu.
   kid: trẻ con (đầu to hơn) · old: người già (lưng còng). */
const EXTRA_GROUPS = [
  { id: 'linh', n: 'Lính Đất Vàng', note: 'Đồng phục vàng đất hoặc đen có in logo, quần than, giày đen. 3 dáng gầy / vừa / to. Đông nhất ở trận lớn; nhìn màu áo là biết phe.', types: [
    { id: 'vang', n: 'Lính áo vàng', body: ['gay', 'vua', 'to'], top: ['#c9a23a'], topT: ['tee'], pat: ['print:#141218'], pants: ['#2a2a2e', '#141218'], shoes: ['#141218'], hs: ['buzz', 'short', 'spiky'], acc: [['cap:#c9a23a', .4], ['chain', .3], ['wrist:#c9a23a', .3], ['scar', .15]], layer: [['gloves:#141218', .35]] },
    { id: 'den', n: 'Lính áo đen', body: ['gay', 'vua', 'to'], top: ['#141218', '#2a2a2e'], topT: ['tee', 'tank'], pat: ['print:#c9a23a'], pants: ['#2a2a2e', '#3a3a40'], shoes: ['#141218'], hs: ['buzz', 'short', 'side'], acc: [['chain', .4], ['helmet:#141218', .25], ['beard', .2]], layer: [['gloves:#141218', .4], ['kneepad:#141218', .2]] },
    { id: 'truong', n: 'Đội trưởng', body: ['to'], top: ['#c9a23a'], topT: ['jacket'], jk: ['#141218'], pants: ['#141218'], shoes: ['#141218'], hs: ['buzz', 'side'], acc: [['chain', 1], ['watch', .7], ['mustache', .4], ['scar', .3]], layer: [['gloves:#141218', .5]] },
  ] },
  { id: 'thue', n: 'Đánh thuê theo vùng', note: 'Mỗi vùng một kiểu đồ để người chơi biết đang ở đâu: phố áo đen dây chuyền, làng áo ba lỗ dép tông, đèo áo khoác xe độ, bến cá ủng và khăn rằn.', types: [
    { id: 'pho', n: 'Đầu gấu phố', body: ['gay', 'vua'], top: ['#141218', '#7a2420', '#2a2a2e'], topT: ['tank', 'tee'], pat: ['', 'print:#f2ede0'], pants: ['#1f2a4a', '#2a2a2e'], shoes: ['#f2ede0', '#141218'], hs: ['spiky', 'side'], hair: ['#141218', '#8a6a4a', '#f0a020'], acc: [['chain', .6], ['wrist:#141218', .4], ['scar', .2]], layer: [['pouch:#141218', .3]] },
    { id: 'lang', n: 'Trai làng bên', body: ['gay', 'vua', 'to'], skin: ['#c98f5a', '#a8703f'], top: ['#7a2420', '#4f6b8a', '#5a5048'], topT: ['tank', 'ao'], pants: ['#2a2a2e', '#3a4a2a'], shorts: .6, shoes: ['#5a5048'], hs: ['spiky', 'short', 'buzz'], acc: [['band:#7a2420', .3], ['towel:#c9b57a', .3]], layer: [['flip', .8], ['tied:#4f6b8a', .2]] },
    { id: 'deo', n: 'Xe độ trên đèo', body: ['gay', 'vua'], top: ['#141218', '#2a2a2e'], topT: ['jacket'], jk: ['#c8141d', '#141218', '#2a3a5a'], pants: ['#141218'], shoes: ['#141218'], hs: ['spiky', 'long'], hair: ['#141218', '#e8501c', '#c9a23a'], acc: [['goggles', .6]], layer: [['gloves:#141218', .8], ['kneepad:#141218', .5]], hoodJk: .3 },
    { id: 'ben', n: 'Đám dọn bến', body: ['vua', 'to'], skin: ['#a8703f', '#c98f5a'], top: ['#2a3a5a', '#3a3a40', '#f2ede0'], topT: ['tank'], pat: ['', 'stripe:#2a3a5a'], pants: ['#2a3a5a', '#3a3a40'], shoes: ['#3a3a40'], hs: ['buzz', 'short'], acc: [['scarf:#2a2a2e', .5], ['cap:#2a3a5a', .3], ['belly', .3]], layer: [['boots:#2f9e4e', .5], ['rolled', .5]] },
  ] },
  { id: 'dan', n: 'Dân 4 vùng', note: 'Dân không đánh, đứng xem, chạy tránh, cổ vũ. Đồ theo vùng: phố áo hoa / áo khoác xe ôm, làng nón lá áo nâu, núi áo chàm thổ cẩm, biển áo sọc quần đùi.', types: [
    { id: 'pho_ban', n: 'Phố – người bán hàng', body: ['vua'], top: ['#e87a9a', '#b8a0d8', '#6f8f5a'], topT: ['ao'], pat: ['floral:#f2ede0'], pants: ['#141218', '#2a2a2e'], shoes: ['#5a5048'], hs: ['bun', 'pony'], acc: [['apron:#f2ede0', .6], ['cap:#e8501c', .2]], layer: [['flip', .6]] },
    { id: 'pho_xeom', n: 'Phố – xe ôm', body: ['gay', 'vua'], top: ['#f2ede0'], topT: ['jacket'], jk: ['#3a4a2a', '#2a3a5a'], pants: ['#3a3a40'], shoes: ['#5a5048'], hs: ['short', 'side'], acc: [['helmet:#2f74a8', .7], ['mustache', .3]], layer: [['flip', .5]] },
    { id: 'lang', n: 'Làng – nông dân', body: ['gay', 'vua'], skin: ['#c98f5a', '#a8703f'], top: ['#8a6a4a', '#4f6b8a', '#f2ede0'], topT: ['ao'], pants: ['#3a3a40', '#141218'], shoes: ['#5a5048'], hs: ['short', 'bun'], acc: [['nonla', .8], ['towel:#c9b57a', .3]], layer: [['rolled', .7], ['flip', .8]] },
    { id: 'nui', n: 'Núi – người bản', body: ['gay', 'vua'], skin: ['#c98f5a', '#a8703f'], top: ['#1f2a4a'], topT: ['ao'], pat: ['brocade:#c8141d', 'brocade:#2f9e4e', ''], pants: ['#1f2a4a'], skirt: .5, shoes: ['#2a2a2e'], hs: ['bun', 'short', 'long'], acc: [['scarf:#c8141d', .4]], layer: [['sash:#c8141d', .6], ['backpack:#8a6a4a', .4]] },
    { id: 'bien', n: 'Biển – ngư dân', body: ['vua', 'to'], skin: ['#a8703f'], top: ['#f2ede0', '#2f74a8'], topT: ['tank', 'ao'], pat: ['stripe:#2f74a8', ''], pants: ['#2a3a5a'], shorts: .7, shoes: ['#3a3a40'], hs: ['short', 'buzz'], acc: [['nonla', .5], ['towel:#e0dcd4', .3]], layer: [['flip', .8]] },
    { id: 'bien_ca', n: 'Biển – người bán cá', body: ['vua'], skin: ['#c98f5a', '#a8703f'], top: ['#e87a9a', '#2f74a8', '#8a5a7a'], topT: ['ao'], pat: ['floral:#f2ede0'], pants: ['#141218'], shoes: ['#2f9e4e'], hs: ['bun'], acc: [['apron:#2a3a5a', .8], ['nonla', .5]], layer: [['boots:#2f9e4e', .7]] },
  ] },
  { id: 'tregia', n: 'Trẻ con và người già', note: 'Trẻ con thấp, đầu to hơn, chạy theo đoàn xem đánh; người già lưng hơi còng, tóc bạc, đi dép tông. Không ai trong nhóm này bị đánh.', types: [
    { id: 'tre', n: 'Trẻ con', kid: true, body: ['tre'], top: ['#e8501c', '#2f9e4e', '#2f74a8', '#f0a020', '#e87a9a'], topT: ['tee'], pat: ['print:#f2ede0', 'stripe:#f2ede0', ''], pants: ['#2a3a5a', '#3a3a40'], shorts: .7, shoes: ['#f2ede0', '#e8501c'], hs: ['short', 'spiky', 'pony'], acc: [['cap:#c8141d', .2]], layer: [['flip', .4], ['backpack:#f0a020', .2]] },
    { id: 'ong', n: 'Ông già', old: true, body: ['gia'], top: ['#f2ede0', '#4f6b8a', '#8a6a4a'], topT: ['ao'], pants: ['#3a3a40', '#141218'], shoes: ['#5a5048'], hs: ['buzz', 'bald', 'short'], hair: ['#e0dcd4', '#9a9a9a'], acc: [['beard', .5], ['mustache', .3], ['nonla', .3], ['glasses', .3]], layer: [['flip', .8]] },
    { id: 'ba', n: 'Bà già', old: true, body: ['gia'], top: ['#8a5a7a', '#5a2a6a', '#1f2a4a'], topT: ['ao'], pat: ['floral:#e0dcd4', ''], pants: ['#141218'], shoes: ['#5a5048'], hs: ['bun'], hair: ['#e0dcd4', '#9a9a9a'], acc: [['nonla', .3], ['scarf:#7a2420', .3]], layer: [['flip', .8]] },
  ] },
];
const EXTRA_BODY = { gay: [1.02, .88], vua: [1, 1.02], to: [1.07, 1.28], tre: [.66, .86], gia: [.88, .95] };
const EXTRA_SKIN = ['#f0c9a0', '#e0b08a', '#d9a77c', '#c98f5a', '#a8703f'];
const EXTRA_HAIR = ['#141218', '#2a1c14', '#141218'];
function makeExtra(type, seed) {
  let s = seed * 2654435761 >>> 0;
  const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length) % a.length];
  const [bh, bw] = EXTRA_BODY[pick(type.body)];
  const L = {
    h: +(bh + (rnd() - .5) * .06).toFixed(2), w: +(bw + (rnd() - .5) * .08).toFixed(2),
    skin: pick(type.skin || EXTRA_SKIN), hair: pick(type.hair || EXTRA_HAIR), hs: pick(type.hs),
    top: pick(type.top), topT: pick(type.topT), pants: pick(type.pants), shoes: pick(type.shoes), acc: [], layer: [],
  };
  if (type.jk) L.jk = pick(type.jk);
  if (type.pat) { const p = pick(type.pat); if (p) L.pat = p; }
  if (type.shorts && rnd() < type.shorts) L.shorts = true;
  if (type.skirt && ['bun', 'long', 'pony'].includes(L.hs) && rnd() < type.skirt) L.skirt = true;
  if (type.hoodJk && rnd() < type.hoodJk) L.hoodJk = true;
  if (type.kid) L.kid = true;
  if (type.old) L.old = true;
  for (const [a, p] of type.acc || []) if (rnd() < p) L.acc.push(a);
  for (const [a, p] of type.layer || []) if (rnd() < p) L.layer.push(a);
  if (L.acc.includes('helmet:#141218') || L.acc.includes('helmet:#2f74a8')) L.acc = L.acc.filter((a) => !a.startsWith('cap') && a !== 'nonla');
  if (L.acc.includes('nonla')) L.acc = L.acc.filter((a) => !a.startsWith('cap'));
  if (L.h > 1.05 && rnd() < .4 && !L.acc.includes('belly')) L.acc.push('belly');
  return L;
}
if (typeof module !== 'undefined') module.exports = { EXTRA_GROUPS, makeExtra };
