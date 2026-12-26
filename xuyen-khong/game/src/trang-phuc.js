/* Trang phục thời Trần + vũ khí, mặc lên nhân vật "tranh vẽ" (painted.js) mà không sửa painted.js.
   - mauTran(look, D): đổi quần áo hiện đại của look thành lớp nền thời Trần (giữ mặt, da, tóc, dáng)
   - macDo(rig, look, D): đắp thêm khăn/mũ, vạt áo, đai, giáp, ủng, chữ Sát Thát, vũ khí lên khung xương
   D (bộ đồ) = { ao, aoNgoai, vat, quan, vay, dai, dau, khan, giap, mauGiap, chan, satThat, vk, vkLung }
   Dùng chung cho Xưởng nhân vật (nhan-vat.html) và về sau cho trận. */
import * as THREE from 'three';
import { KIT } from './render/painted.js';
import { nangCap } from './vo/rig.js';

const { mat, add, box, cyl, dk } = KIT;

/* Bảng màu thời Trần: gốm hoa nâu + sơn son thếp vàng (32 màu) */
export const PALETTE_TRAN = [
  ['Trắng ngà', '#efe6cf'], ['Ngà', '#e2d3ad'], ['Ngà sẫm', '#c8b183'], ['Cát', '#c9ae82'],
  ['Nâu sắt nhạt', '#a0673f'], ['Nâu sắt', '#7a4527'], ['Nâu đất', '#5a3420'], ['Nâu đen', '#3a2417'],
  ['Men ngọc nhạt', '#b9cdb4'], ['Men ngọc', '#8fae95'], ['Ngọc sẫm', '#5e7f69'], ['Rêu nhạt', '#8a9a5c'],
  ['Rêu', '#5b6b3a'], ['Phù sa', '#9c7a52'], ['Tre', '#b9a35c'], ['Gỗ', '#6e4b2e'],
  ['Son tươi', '#cf5a3a'], ['Đỏ son', '#b23a2c'], ['Son sẫm', '#7a2420'], ['Vàng thếp', '#d0a540'],
  ['Vàng đất', '#a88232'], ['Chàm nhạt', '#6c7f9c'], ['Chàm', '#3d4d6e'], ['Chàm sẫm', '#26324a'],
  ['Xám sương', '#b3b5ac'], ['Xám đá', '#7d7f78'], ['Thép', '#8d949a'], ['Đen sơn mài', '#221c19'],
  ['Lông thú', '#8a6a4a'], ['Da sáng', '#e3b48c'], ['Da vừa', '#c98e62'], ['Da sẫm', '#9c6a45'],
];
const C = Object.fromEntries(PALETTE_TRAN.map(([n, c]) => [n, c]));

export const DAU = { tran: 'Đầu trần', bui: 'Búi tóc', khan: 'Khăn quấn', mulong: 'Mũ viền lông (Nguyên)', musat: 'Mũ sắt tròn (Hán)' };
export const GIAP = { khong: 'Không giáp', vay: 'Giáp vảy', da: 'Giáp da' };
export const CHAN = { dat: 'Chân đất', dep: 'Dép cói', ung: 'Ủng' };
export const VK = {
  khong: 'Tay không', gay: 'Gậy tre', giao: 'Giáo', khienDao: 'Khiên + đao ngắn', chuy: 'Chuỳ', riu: 'Rìu',
  guom: 'Gươm', cauLiem: 'Câu liêm', cung: 'Cung', no: 'Nỏ', daoDai: 'Đao dài', khienDai: 'Khiên dài + giáo (Hán)',
};
// vũ khí cầm hai tay: tay trái đặt lên cán khi đứng thế cầm
export const HAI_TAY = new Set(['giao', 'cauLiem', 'daoDai', 'no', 'gay']);

/* Bộ đồ mẫu theo phe */
export const PHE = {
  danBinh: { ten: 'Dân binh Trần', ao: C['Chàm'], quan: C['Nâu đất'], dai: C['Rêu'], dau: 'khan', khan: C['Nâu sắt'], giap: 'khong', chan: 'dat', satThat: true, vk: 'giao' },
  tuongTran: { ten: 'Tướng Trần', ao: C['Ngà'], aoNgoai: C['Đỏ son'], vat: true, quan: C['Chàm sẫm'], dai: C['Vàng thếp'], dau: 'bui', giap: 'vay', mauGiap: C['Son sẫm'], chan: 'ung', vk: 'guom', vkLung: 'cung' },
  nguyen: { ten: 'Lính Nguyên', ao: C['Xám đá'], aoNgoai: C['Lông thú'], vat: true, quan: C['Nâu đen'], dai: C['Nâu đất'], dau: 'mulong', giap: 'da', mauGiap: C['Nâu sắt'], chan: 'ung', vk: 'daoDai' },
  kyNguyen: { ten: 'Kỵ binh Nguyên', ao: C['Nâu sắt nhạt'], aoNgoai: C['Lông thú'], vat: true, quan: C['Nâu đen'], dai: C['Nâu đất'], dau: 'mulong', giap: 'da', mauGiap: C['Nâu đất'], chan: 'ung', vk: 'cung', ngua: true },
  han: { ten: 'Lính Hán', ao: C['Chàm nhạt'], quan: C['Chàm sẫm'], dai: C['Đen sơn mài'], dau: 'musat', giap: 'vay', mauGiap: C['Thép'], chan: 'ung', vk: 'khienDai' },
};

/* Người mẫu cho lính (không có trong Xuyên Hè): mặc đồ hè hiện đại, sang thời Trần thì thay đồ */
export const NGUOI_MAU = {
  linh1: { h: 1, w: 1.04, skin: C['Da vừa'], hair: '#141218', hs: 'short', top: '#f2ede0', topT: 'tee', pants: '#1f2a4a', shoes: '#f2ede0', acc: [] },
  linh2: { h: 1.04, w: 1.12, skin: C['Da sẫm'], hair: '#141218', hs: 'buzz', top: '#4f6b8a', topT: 'tee', pants: '#3a3a3a', shoes: '#3a2618', acc: ['mustache'] },
  linh3: { h: 1.06, w: 1.16, skin: C['Da sáng'], hair: '#2a2420', hs: 'short', top: '#9a9a9a', topT: 'tee', pants: '#1f2a4a', shoes: '#3a2618', acc: ['beard'] },
};
export const MAU_LINH = [
  { ten: 'Dân binh Trần', nguoi: 'linh1', phe: 'danBinh' },
  { ten: 'Tướng Trần', nguoi: 'linh3', phe: 'tuongTran' },
  { ten: 'Lính Nguyên', nguoi: 'linh2', phe: 'nguyen' },
  { ten: 'Kỵ binh Nguyên', nguoi: 'linh3', phe: 'kyNguyen' },
  { ten: 'Lính Hán', nguoi: 'linh1', phe: 'han' },
];

/* Người thời Trần giống hệt bạn cũ Xuyên Hè (KICH_BAN.md mục 1): tên, id gốc, phe, đồ riêng */
export const GIONG = [
  { ten: 'Phong (thời Trần)', goc: 'phong', phe: 'danBinh', do: { khan: C['Đỏ son'], ao: C['Ngà'], vk: 'giao' } },
  { ten: 'Đá', goc: 'khai', phe: 'danBinh', do: { ao: C['Nâu sắt'], khan: C['Nâu đen'], vk: 'chuy' } },
  { ten: 'Lụa', goc: 'mai', phe: 'danBinh', do: { ao: C['Chàm nhạt'], vay: C['Nâu đen'], dau: 'bui', satThat: false, vk: 'no' } },
  { ten: 'Mực', goc: 'tung', phe: 'danBinh', do: { ao: C['Trắng ngà'], vat: true, quan: C['Chàm'], dau: 'bui', satThat: false, vk: 'khong' } },
  { ten: 'A Sáng', goc: 'apao', phe: 'danBinh', do: { ao: C['Chàm sẫm'], khan: C['Chàm'], dai: C['Son tươi'], vk: 'cung' } },
  { ten: 'Bừa', goc: 'hung', phe: 'danBinh', do: { ao: C['Phù sa'], vk: 'khienDao' } },
  { ten: 'Nồi', goc: 'dai', phe: 'danBinh', do: { ao: C['Nâu sắt nhạt'], vk: 'gay' } },
  { ten: 'Bà Hai Xôi', goc: 'basau', phe: 'danBinh', do: { ao: C['Nâu sắt'], vay: C['Đen sơn mài'], dau: 'khan', khan: C['Đen sơn mài'], satThat: false, vk: 'khong' } },
  { ten: 'Gáo', goc: 'teo', phe: 'danBinh', do: { ao: C['Ngà sẫm'], vk: 'gay' } },
  { ten: 'Thư lại Văn', goc: 'khoa', phe: 'danBinh', do: { ao: C['Men ngọc'], vat: true, quan: C['Chàm sẫm'], dau: 'bui', satThat: false, chan: 'dep', vk: 'khong' } },
  { ten: 'Cuốc', goc: 'quan', phe: 'danBinh', do: { ao: C['Cát'], vk: 'khong' } },
  { ten: 'Dung', goc: 'trang', phe: 'danBinh', do: { ao: C['Men ngọc nhạt'], vay: C['Chàm sẫm'], dau: 'bui', satThat: false, chan: 'dep', vk: 'khong' } },
  { ten: 'Tráng', goc: 'tuan', phe: 'danBinh', do: { ao: C['Vàng đất'], dai: C['Đỏ son'], satThat: false, chan: 'dep', vk: 'guom' } },
  { ten: 'Én', goc: 'vy', phe: 'danBinh', do: { ao: C['Son tươi'], vay: C['Nâu đất'], dau: 'bui', satThat: false, vk: 'khong' } },
  { ten: 'Chớp', goc: 'sam', phe: 'danBinh', do: { ao: C['Đỏ son'], giap: 'da', mauGiap: C['Nâu đất'], chan: 'ung', vk: 'giao', ngua: true } },
  { ten: 'Thầy Chân', goc: 'bao', phe: 'danBinh', do: { ao: C['Ngà sẫm'], vat: true, dau: 'bui', satThat: false, vk: 'guom', vkLung: 'daoDai' } },
  { ten: 'Rái', goc: 'hai', phe: 'danBinh', do: { ao: C['Ngọc sẫm'], vk: 'khienDao' } },
  { ten: 'Sú', goc: 'na', phe: 'danBinh', do: { ao: C['Rêu nhạt'], vay: C['Chàm sẫm'], dau: 'khan', khan: C['Rêu'], satThat: false, vk: 'gay' } },
  { ten: 'Toán', goc: 'minh', phe: 'danBinh', do: { ao: C['Trắng ngà'], dau: 'bui', satThat: false, vk: 'khong' } },
  { ten: 'Bột Nhĩ', goc: 'long', phe: 'nguyen', do: { vk: 'khong' } },
  { ten: 'Thiết Lặc', goc: 'cailuc', phe: 'nguyen', do: { vk: 'chuy' } },
  { ten: 'Lưu Quỳ', goc: 'khang', phe: 'danBinh', do: { ao: C['Vàng đất'], aoNgoai: C['Nâu đen'], vat: true, dau: 'bui', satThat: false, chan: 'dep', vk: 'khong' } },
  { ten: 'Mãnh Cát', goc: 'hacsa', phe: 'nguyen', do: { vk: 'daoDai', giap: 'vay', mauGiap: C['Nâu đen'] } },
  { ten: 'Mụ Cả Lường', goc: 'batu', phe: 'danBinh', do: { ao: C['Nâu đen'], vay: C['Nâu đất'], dau: 'khan', khan: C['Son sẫm'], satThat: false, vk: 'gay' } },
];

export const boDo = (phe, rieng = {}) => ({ ...PHE[phe], ...rieng });
/* tóc dưới mũ: đội mũ thì cắt ngắn (khỏi xuyên mũ), búi thì vuốt ngược */
export const tocTran = (D, hs) => (D.dau === 'mulong' || D.dau === 'musat' ? 'buzz' : D.dau === 'bui' ? 'slick' : hs);

/* Lớp nền: quần áo hiện đại → áo cánh, quần vải; giữ da, tóc, dáng, râu, sẹo */
export function mauTran(L, D) {
  const giu = (L.acc || []).filter((a) => /^(beard|mustache|scar|belly)/.test(a));
  return {
    h: L.h, w: L.w, skin: L.skin, hair: L.hair, hs: L.hs, kid: L.kid, old: L.old,
    top: D.ao, topT: 'ao', jk: D.aoNgoai || undefined, pants: D.quan || C['Nâu đất'],
    skirt: D.vay ? D.vay : undefined, shoes: D.chan === 'dat' ? L.skin : D.chan === 'ung' ? C['Nâu đen'] : C['Tre'],
    acc: giu, layer: D.chan === 'dat' && !D.vay ? ['rolled'] : [],
  };
}

/* ---------- vật liệu riêng ---------- */
const tCache = {};
function vayTex(color) {   // vảy giáp: hàng vảy so le, mép dưới đậm
  if (tCache[color]) return tCache[color];
  const cv = document.createElement('canvas'); cv.width = cv.height = 16; const x = cv.getContext('2d');
  const k = new THREE.Color(color);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    const row = j >> 2, ox = row % 2 ? 2 : 0, u = (i + ox) % 4, v = j % 4;
    let d = v === 3 ? -.18 : v === 0 ? .1 : 0; if (u === 0) d -= .1;
    const c = k.clone(); c.offsetHSL(0, 0, d); x.fillStyle = '#' + c.getHexString(); x.fillRect(i, j, 1, 1);
  }
  const t = new THREE.CanvasTexture(cv); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2);
  return (tCache[color] = t);
}
function matVay(color) { const m = mat(color, 'leather').clone(); m.map = vayTex(color); return m; }
const doubleSide = (o) => { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; return o; };

/* kích thước thân giống painted.js */
function dang(L) {
  const h = 1 + (L.h - 1) * 1.8, w = (1 + (L.w - 1) * 1.8) * .88;
  return { h, w, torH: .64 * (1 + (h - 1) * .6), zs: .72 + ((L.acc || []).includes('belly') ? .22 : 0), legLen: .92 * h };
}

/* ---------- vũ khí: nhóm có gốc ở chỗ nắm, mũi hướng +Z ---------- */
const THEP = () => mat(C['Thép'], 'metal'), GO = () => mat(C['Gỗ'], 'wood'), DONG = () => mat(C['Vàng đất'], 'metal');
function luoi(len, rong, m) { const g = new THREE.Group(); add(box(.012, rong, len), m, g, 0, 0, len / 2); add(new THREE.ConeGeometry(rong * .6, rong * 1.6, 4).rotateX(Math.PI / 2).scale(.25, 1, 1), m, g, 0, 0, len + rong * .7); return g; }
export const LAM_VK = {
  gay(g) { add(cyl(.026, .026, 2.0, 6), mat(C['Tre'], 'straw'), g, 0, 0, .5).rotation.x = Math.PI / 2; for (const z of [-.3, .2, .7, 1.2]) add(cyl(.03, .03, .025, 6), mat(C['Vàng đất'], 'straw'), g, 0, 0, z).rotation.x = Math.PI / 2; },
  giao(g) { add(cyl(.022, .024, 2.3, 6), GO(), g, 0, 0, .6).rotation.x = Math.PI / 2; const b = luoi(.24, .07, THEP()); b.position.z = 1.74; g.add(b); add(cyl(.05, .02, .1, 6), mat(C['Đỏ son']), g, 0, 0, 1.72).rotation.x = -Math.PI / 2; },
  cauLiem(g) { add(cyl(.022, .024, 2.2, 6), GO(), g, 0, 0, .55).rotation.x = Math.PI / 2; const b = luoi(.2, .06, THEP()); b.position.z = 1.64; g.add(b); add(box(.014, .2, .05).rotateX(-.5), THEP(), g, 0, .1, 1.62); add(box(.014, .05, .1), THEP(), g, 0, .2, 1.56); },
  daoDai(g) { add(cyl(.024, .026, 1.5, 6), GO(), g, 0, 0, .35).rotation.x = Math.PI / 2; add(box(.014, .14, .6), THEP(), g, 0, .03, 1.38); add(box(.014, .08, .14).rotateX(.6), THEP(), g, 0, .08, 1.66); add(cyl(.05, .05, .03, 6), DONG(), g, 0, 0, 1.08).rotation.x = Math.PI / 2; },
  guom(g) { add(cyl(.02, .02, .18, 6), mat(C['Nâu đen'], 'leather'), g, 0, 0, -.02).rotation.x = Math.PI / 2; add(box(.12, .025, .03), DONG(), g, 0, 0, .09); const b = luoi(.66, .045, THEP()); b.position.z = .1; g.add(b); },
  daoNgan(g) { add(cyl(.02, .02, .16, 6), mat(C['Nâu đen'], 'leather'), g, 0, 0, -.02).rotation.x = Math.PI / 2; add(box(.1, .025, .03), DONG(), g, 0, 0, .08); add(box(.014, .08, .45), THEP(), g, 0, .015, .32); },
  chuy(g) { add(cyl(.024, .028, .75, 6), GO(), g, 0, 0, .2).rotation.x = Math.PI / 2; const m = THEP(); add(new THREE.IcosahedronGeometry(.1, 0), m, g, 0, 0, .62); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) add(new THREE.ConeGeometry(.025, .08, 4), m, g, x * .1, y * .1, .62).rotation.z = Math.atan2(-x, y); },
  riu(g) { add(cyl(.024, .028, .8, 6), GO(), g, 0, 0, .22).rotation.x = Math.PI / 2; add(box(.016, .22, .16), THEP(), g, 0, .11, .56); },
  cung(g) { const m = mat(C['Nâu sắt'], 'wood'); const a = add(new THREE.TorusGeometry(.55, .016, 4, 10, Math.PI * .8), m, g, 0, 0, -.05); a.rotation.set(0, Math.PI / 2, Math.PI * .6); add(cyl(.004, .004, 1.04, 3), mat(C['Ngà']), g, 0, 0, -.33); },
  no(g) { add(box(.05, .06, .7), GO(), g, 0, .02, .22); add(box(.9, .03, .04), mat(C['Nâu sắt'], 'wood'), g, 0, .04, .5); add(cyl(.003, .003, .86, 3).rotateZ(Math.PI / 2), mat(C['Ngà']), g, 0, .05, .4); },
  khien(g, dai) { const w = dai ? .5 : .55, h = dai ? 1.15 : .6; const s = add(dai ? box(w, h, .04) : cyl(w / 2, w / 2, .04, 8).rotateX(Math.PI / 2), mat(dai ? C['Chàm sẫm'] : C['Đỏ son'], 'wood'), g, 0, dai ? .1 : 0, 0); s.rotation.x = 0; add(cyl(.06, .06, .05, 6).rotateX(Math.PI / 2), DONG(), g, 0, dai ? .1 : 0, .03); if (!dai) for (let i = 0; i < 6; i++) add(box(.03, .03, .02), mat(C['Vàng thếp'], 'metal'), g, Math.cos(i) * .2, Math.sin(i) * .2, .03); },
  bao(g) { add(cyl(.06, .05, .5, 6), mat(C['Nâu sắt'], 'leather'), g); for (const x of [-.02, .02]) add(cyl(.006, .006, .2, 3), mat(C['Ngà']), g, x, .32, 0); },   // ống tên
};

function vkNhom(fn, ...a) { const g = new THREE.Group(); LAM_VK[fn](g, ...a); return g; }

/* gắn vũ khí: tay phải (coTayP), tay trái (coTayT) hoặc lưng (nguc). Nắm tay cách cổ tay ~.08 xuống dưới */
export function ganVK(rig, L, key, cho = 'tay') {
  const J = nangCap(rig), d = dang(L), out = [];
  if (!key || key === 'khong') return out;
  const tay = (fn, side = 'P', ...a) => { const g = vkNhom(fn, ...a); g.position.set(0, -.085, .01); J['coTay' + side].add(g); out.push(g); return g; };
  if (cho === 'lung') {
    const fn = key === 'khienDao' ? 'khien' : key === 'khienDai' ? 'giao' : key;
    const g = fn === 'cung' ? vkNhom('bao') : vkNhom(fn);
    const ty = .14 + d.torH * .55, bz = -.27 * d.w * d.zs - .06;
    if (fn === 'cung') { g.position.set(.08, ty, bz); g.rotation.z = -.4; const b = vkNhom('cung'); b.position.set(-.05, ty, bz - .03); b.rotation.set(0, 0, .3); J.nguc.add(b); out.push(b); }
    else { g.position.set(0, ty, bz); g.rotation.set(Math.PI / 2 + .02, 0, .6); if (fn === 'khien') g.rotation.set(0, Math.PI, 0); }
    J.nguc.add(g); out.push(g); return out;
  }
  if (key === 'khienDao') { tay('daoNgan'); const s = tay('khien', 'T'); s.rotation.y = Math.PI / 2; s.position.x = .07; }
  else if (key === 'khienDai') { tay('giao'); const s = tay('khien', 'T', true); s.rotation.y = Math.PI / 2; s.position.x = .07; }
  else if (key === 'cung') { const b = tay('cung', 'T'); b.rotation.x = -Math.PI / 2; }
  else tay(key);
  return out;
}

/* ---------- đắp trang phục ---------- */
export function macDo(rig, L, D) {
  const J = nangCap(rig), d = dang(L), { w, torH, zs } = d, ty = (k) => .14 + torH * k;
  // vạt áo dài phủ đùi (áo trong hoặc áo ngoài)
  if (D.vat && !D.vay) {
    const mv = mat(D.aoNgoai || D.ao);
    doubleSide(add(cyl(.215 * w, .3 * w, .46, 7, true).scale(1, 1, zs + .08), mv, J.hong, 0, -.1));
    add(cyl(.302 * w, .302 * w, .04, 7, true).scale(1, 1, zs + .09), mat(dk(D.aoNgoai || D.ao, .65)), J.hong, 0, -.32).material.side = THREE.DoubleSide;
  }
  // vạt chéo trước ngực (áo cài chéo)
  const fz = .265 * w * zs * .9;
  add(box(.05, torH * .78, .016).rotateZ(-.42), mat(dk(D.aoNgoai || D.ao, .62)), J.nguc, .05 * w, ty(.58), fz + .02);
  // đai vải ngang eo + dải buông
  if (D.dai) {
    add(cyl(.218 * w, .218 * w, .075, 7).scale(1, 1, zs + .05), mat(D.dai), J.hong, 0, .12);
    add(box(.05, .2, .02), mat(D.dai), J.hong, -.09 * w, .0, .22 * w * zs + .01);
  }
  // giáp: vòng thân + hai miếng vai
  if (D.giap && D.giap !== 'khong') {
    const mg = D.giap === 'vay' ? matVay(D.mauGiap || C['Thép']) : mat(D.mauGiap || C['Nâu sắt'], 'leather');
    doubleSide(add(cyl(.29 * w, .25 * w, torH * .62, 7, true).scale(1, 1, zs + .1), mg, J.nguc, 0, ty(.52)));
    add(cyl(.295 * w, .295 * w, .03, 7, true).scale(1, 1, zs + .11), mat(dk(D.mauGiap || C['Thép'], .6), 'metal'), J.nguc, 0, ty(.83)).material.side = THREE.DoubleSide;
    for (const s of ['vaiP', 'vaiT']) {
      const p = add(new THREE.SphereGeometry(.11, 6, 3, 0, Math.PI * 2, 0, 1.4).scale(1.15, .8, 1.05), mg, J[s], 0, .01);
      p.material = mg;
    }
  }
  // đầu
  const H = J.dau;
  if (D.dau === 'bui' || D.dau === 'khan') add(new THREE.IcosahedronGeometry(.075, 0), mat(L.hair, 'hair'), H, 0, .47, -.06);
  if (D.dau === 'bui') add(cyl(.05, .05, .03, 6), mat(C['Đỏ son']), H, 0, .45, -.06);
  if (D.dau === 'khan') {
    const mk = mat(D.khan || C['Nâu sắt']);
    add(cyl(.2, .215, .085, 8), mk, H, 0, .43, -.015);
    add(box(.07, .07, .05), mk, H, 0, .43, -.22);
    add(box(.04, .13, .02).rotateX(.3), mk, H, .02, .35, -.24);
  }
  if (D.dau === 'mulong') {
    add(cyl(.16, .2, .17, 7), mat(D.mauGiap || C['Nâu sắt'], 'leather'), H, 0, .45, -.01);
    add(new THREE.TorusGeometry(.205, .05, 4, 8).rotateX(Math.PI / 2), mat(C['Lông thú'], 'hair'), H, 0, .37, -.01);
    add(new THREE.ConeGeometry(.03, .1, 5), mat(C['Đỏ son']), H, 0, .58, -.01);
  }
  if (D.dau === 'musat') {
    add(new THREE.SphereGeometry(.215, 7, 3, 0, Math.PI * 2, 0, 1.5), mat(C['Thép'], 'metal'), H, 0, .3, -.01);
    add(new THREE.ConeGeometry(.025, .12, 5), mat(C['Thép'], 'metal'), H, 0, .55, -.01);
    doubleSide(add(cyl(.2, .23, .14, 7, true, 1.2, Math.PI * 2 - 2.4), mat(C['Chàm sẫm']), H, 0, .25, -.02));
  }
  // ủng
  if (D.chan === 'ung') for (const s of ['chanP', 'chanT']) add(cyl(.085, .08, .3, 6), mat(C['Nâu đen'], 'leather'), J[s], 0, .1, -.01);
  if (D.chan === 'dep') for (const s of ['chanP', 'chanT']) add(box(.12, .025, .25), mat(C['Tre'], 'straw'), J[s], 0, -.085, .03);
  // chữ Sát Thát trên cẳng tay phải (thấy được khi áo cộc tay)
  if (D.satThat && !D.aoNgoai) {
    const mm = mat(C['Đen sơn mài']);
    add(box(.035, .045, .012), mm, J.khuyuP, -.02, -.1, -.075);
    add(box(.035, .045, .012), mm, J.khuyuP, -.02, -.16, -.072);
  }
  const tay = ganVK(rig, L, D.vk, 'tay');
  rig.vkTay = HAI_TAY.has(D.vk) ? tay[0] : null;
  return [...tay, ...ganVK(rig, L, D.vkLung, 'lung')];
}

/* Tay trái bám cán: xoay vũ khí hai tay (gắn ở tay phải) cho cán đi qua nắm tay trái. Gọi sau mỗi lần đặt tư thế. */
const _v = new THREE.Vector3();
export function bamCan(rig) {
  const g = rig.vkTay; if (!g) return;
  rig.g.updateMatrixWorld(true);
  rig.J.coTayT.localToWorld(_v.set(0, -.085, .01));
  g.lookAt(_v);
}

/* ---------- ngựa low-poly ---------- */
export function lamNgua() {
  const g = new THREE.Group(), m = mat(C['Nâu sắt'], 'hair'), md = mat(C['Nâu đen'], 'hair'), ms = mat(C['Đỏ son']);
  add(box(.5, .5, 1.3), m, g, 0, 1.05, 0);
  add(box(.3, .55, .32).rotateX(-.6), m, g, 0, 1.45, .62);
  add(box(.26, .26, .48).rotateX(.25), m, g, 0, 1.7, .9);
  add(box(.06, .5, .45).rotateX(-.6), md, g, 0, 1.6, .55);
  add(box(.08, .55, .08).rotateX(.5), md, g, 0, .95, -.75);
  for (const [x, z] of [[-.17, .5], [.17, .5], [-.17, -.5], [.17, -.5]]) add(box(.12, .85, .14), m, g, x, .42, z);
  add(box(.54, .08, .5), ms, g, 0, 1.33, -.05);   // yên
  return g;
}
export const LUNG_NGUA = 1.37;
