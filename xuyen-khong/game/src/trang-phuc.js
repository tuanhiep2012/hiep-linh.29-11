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

export const DAU = { tran: 'Đầu trần', bui: 'Búi tóc', khan: 'Khăn quấn', tru: 'Mũ trụ đồng chóp cao (chính quân)', hoQuan: 'Mũ Hổ Quan (tướng)', mulong: 'Mũ viền lông (Nguyên)', musat: 'Mũ sắt tròn (Hán)' };
export const GIAP = { khong: 'Không giáp', vay: 'Giáp vảy đơn', da: 'Giáp da', chinhQuan: 'Giáp chính quân (vảy sơn, hộ tâm)', tuong: 'Giáp tướng (nhiều lớp, vai thú)' };
export const KIEU_NGUA = { tran: 'Ngựa Trần (thon, nâu đỏ)', nguyen: 'Ngựa Nguyên (thấp, lông xù)' };
export const CHAN = { dat: 'Chân đất', dep: 'Dép cói', ung: 'Ủng' };
export const VK = {
  khong: 'Tay không', gay: 'Gậy tre', giao: 'Giáo', mac: 'Mác (tua, đuôi nheo)', kich: 'Kích', khienDao: 'Khiên + đao ngắn', chuy: 'Chuỳ', riu: 'Rìu',
  guom: 'Gươm', daoTamKhi: 'Đao cẩn tam khí', cauLiem: 'Câu liêm', cung: 'Cung', no: 'Nỏ', daoDai: 'Đao dài', khienDai: 'Khiên dài + giáo (Hán)',
};
// vũ khí cầm hai tay: tay trái đặt lên cán khi đứng thế cầm
export const HAI_TAY = new Set(['giao', 'mac', 'kich', 'cauLiem', 'daoDai', 'no', 'gay']);

/* Bộ đồ mẫu theo phe */
export const PHE = {
  danBinh: { ten: 'Dân binh Trần', ao: C['Chàm'], quan: C['Nâu đất'], dai: C['Rêu'], dau: 'khan', khan: C['Nâu sắt'], giap: 'khong', chan: 'dat', satThat: true, vk: 'giao' },
  chinhQuan: { ten: 'Chính quân Trần', ao: C['Ngà'], aoNgoai: C['Đỏ son'], vat: true, quan: C['Chàm sẫm'], dai: C['Vàng đất'], dau: 'tru', giap: 'chinhQuan', mauGiap: C['Son sẫm'], chan: 'ung', vk: 'mac', coLung: C['Đỏ son'] },
  camQuan: { ten: 'Cấm quân (Thiên tử quân)', ao: C['Ngà'], aoNgoai: C['Vàng đất'], vat: true, quan: C['Đen sơn mài'], dai: C['Đỏ son'], dau: 'tru', giap: 'chinhQuan', mauGiap: C['Đen sơn mài'], chan: 'ung', vk: 'kich', thienTu: true, coLung: C['Vàng thếp'] },
  tuongTran: { ten: 'Tướng Trần', ao: C['Ngà'], aoNgoai: C['Đỏ son'], vat: true, quan: C['Chàm sẫm'], dai: C['Vàng thếp'], dau: 'hoQuan', giap: 'tuong', mauGiap: C['Son sẫm'], choang: C['Son sẫm'], chan: 'ung', vk: 'guom', vkLung: 'cung' },
  kyTran: { ten: 'Kỵ tướng Trần', ao: C['Ngà'], aoNgoai: C['Đỏ son'], vat: true, quan: C['Chàm sẫm'], dai: C['Vàng thếp'], dau: 'hoQuan', giap: 'tuong', mauGiap: C['Son sẫm'], choang: C['Đỏ son'], chan: 'ung', vk: 'mac', ngua: true, kieuNgua: 'tran', giapNgua: true },
  nguyen: { ten: 'Lính Nguyên', ao: C['Xám đá'], aoNgoai: C['Lông thú'], vat: true, quan: C['Nâu đen'], dai: C['Nâu đất'], dau: 'mulong', giap: 'da', mauGiap: C['Nâu sắt'], chan: 'ung', vk: 'daoDai' },
  kyNguyen: { ten: 'Kỵ binh Nguyên', ao: C['Nâu sắt nhạt'], aoNgoai: C['Lông thú'], vat: true, quan: C['Nâu đen'], dai: C['Nâu đất'], dau: 'mulong', giap: 'da', mauGiap: C['Nâu đất'], chan: 'ung', vk: 'cung', ngua: true, kieuNgua: 'nguyen' },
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
  { ten: 'Chính quân Trần', nguoi: 'linh2', phe: 'chinhQuan' },
  { ten: 'Cấm quân (Thiên tử quân)', nguoi: 'linh1', phe: 'camQuan' },
  { ten: 'Tướng Trần', nguoi: 'linh3', phe: 'tuongTran' },
  { ten: 'Kỵ tướng Trần', nguoi: 'linh3', phe: 'kyTran' },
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
  { ten: 'Chớp', goc: 'sam', phe: 'danBinh', do: { ao: C['Đỏ son'], giap: 'da', mauGiap: C['Nâu đất'], chan: 'ung', vk: 'giao', ngua: true, kieuNgua: 'tran' } },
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
export const tocTran = (D, hs) => (D.dau === 'mulong' || D.dau === 'musat' || D.dau === 'tru' || D.dau === 'hoQuan' ? 'buzz' : D.dau === 'bui' ? 'slick' : hs);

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
function dongCan(g, z0, z1) {   // đốc đồng ở chuôi + đai quấn chỗ nắm
  add(cyl(.03, .02, .1, 6), mat(C['Vàng đất'], 'metal'), g, 0, 0, z0 - .02).rotation.x = Math.PI / 2;
  for (const z of [-.12, .02, .16, .34, .48]) add(cyl(.028, .028, .025, 6), mat(C['Nâu đen'], 'leather'), g, 0, 0, z).rotation.x = Math.PI / 2;
  add(cyl(.03, .03, .04, 6), mat(C['Vàng đất'], 'metal'), g, 0, 0, z1 - .05).rotation.x = Math.PI / 2;
}
function luoi(len, rong, m) { const g = new THREE.Group(); add(box(.012, rong, len), m, g, 0, 0, len / 2); add(new THREE.ConeGeometry(rong * .6, rong * 1.6, 4).rotateX(Math.PI / 2).scale(.25, 1, 1), m, g, 0, 0, len + rong * .7); return g; }
/* Đao cẩn tam khí (Bảo vật quốc gia, Hoàng thành Thăng Long, thời Trần thế kỷ XIV): thân 64 cm một lưỡi, chuôi lõi 18,5 cm,
   khảm vàng – bạc thành văn mây hình khánh, cánh sen. Lá chắn tay, chuôi, đốc là phục dựng. Gốc ở chỗ nắm, mũi +Z, sống +Y. */
const DAO_MAT = {};
function daoMat() {
  if (DAO_MAT.thep) return DAO_MAT;
  const P = (c, sp, sh, e = 0) => new THREE.MeshPhongMaterial({ color: c, specular: sp, shininess: sh, emissive: e, side: THREE.DoubleSide });
  Object.assign(DAO_MAT, { thep: P(0xc9d3dc, 0xffffff, 90, 0x1a2026), mai: P(0xf4f8fb, 0xffffff, 140, 0x2a3036), song: P(0x9aa6b0, 0xdde6ee, 70, 0x10151a),
    vang: P(0xf0c050, 0xfff0b0, 110, 0x4a3000), bac: P(0xf2f4f6, 0xffffff, 120, 0x303438), dong: P(0xc8744a, 0xffd0b0, 80, 0x301008),
    day: P(0x3a2418, 0x221810, 8), go: P(0x5a3420, 0x332010, 12) });
  return DAO_MAT;
}
function luoiLien(st, cot, m) {   // lưới liền: st[i] = mảng điểm mặt cắt, nối dải cột a→b thành mặt nhẵn
  const pos = [], uv = [];
  for (let i = 0; i < st.length - 1; i++) for (let j = 0; j < cot.length - 1; j++) {
    const A = st[i][cot[j]], B = st[i][cot[j + 1]], Cc = st[i + 1][cot[j + 1]], D = st[i + 1][cot[j]];
    pos.push(...A, ...B, ...Cc, ...A, ...Cc, ...D); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
  }
  const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  ge.computeVertexNormals(); return new THREE.Mesh(ge, m);
}
function lamDaoTamKhi(g) {
  const M = daoMat(), L = .64, z0 = .08, N = 40;
  // sống cong nhẹ lên về mũi; bản rộng thu dần; gần mũi lưỡi vát lên gặp sống (mũi đao)
  const song = (t) => .016 + .022 * t * t, rong = (t) => .05 - .012 * t, muiT = .86;
  const canh = (t) => { const y = song(t) - rong(t); if (t < muiT) return y; const u = (t - muiT) / (1 - muiT); return y + (song(t) - .003 - y) * u ** 1.6; };
  const day = (t) => .0075 * (1 - .55 * t);   // nửa bề dày sống
  const st = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, z = z0 + L * t, ys = song(t), ye = canh(t), h = ys - ye, gd = ye + h * .38, d = day(t) * (t > .97 ? (1 - t) / .03 : 1);
    // mặt cắt: 0 sống phải, 1 gờ phải, 2 lưỡi, 3 gờ trái, 4 sống trái, 5 sống phải (khép)
    st.push([[d, ys, z], [d * .85, gd, z], [0, ye, z], [-d * .85, gd, z], [-d, ys, z], [d, ys, z]]);
  }
  g.add(luoiLien(st, [0, 1], M.thep)); g.add(luoiLien(st, [3, 4], M.thep)); g.add(luoiLien(st, [4, 5], M.song));
  g.add(luoiLien(st, [1, 2, 3], M.mai));   // vạt mài sáng dọc lưỡi
  // văn mây hình khánh: dải vàng uốn liền nét dọc thân, xoắn mây bạc xen kẽ, hai mặt
  const mat3 = (t, f, sx) => { const ys = song(t), h = ys - canh(t); return new THREE.Vector3(sx * (day(t) * (1 - f * .15) + .0009), ys - h * f, z0 + L * t); };
  for (const sx of [-1, 1]) {
    const pv = []; for (let i = 0; i <= 60; i++) { const t = .05 + .7 * i / 60; pv.push(mat3(t, .3 + .09 * Math.sin(i / 60 * Math.PI * 9), sx)); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pv), 120, .0016, 4), M.vang));
    for (let k = 0; k < 5; k++) {   // xoắn mây
      const t0 = .1 + k * .14, f0 = k % 2 ? .45 : .2, xp = [];
      for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 3.2, r = .016 * (1 - i / 28); xp.push(mat3(t0 + Math.cos(a) * r / L * 1.4, f0 + Math.sin(a) * r / (song(t0) - canh(t0)), sx)); }
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(xp), 48, .0012, 4), k % 2 ? M.bac : M.vang));
    }
    for (let k = 0; k < 4; k++) { const a = (k - 1.5) * .45, c = new THREE.Mesh(new THREE.CircleGeometry(.0075, 12, 0, Math.PI).scale(.55, 1, 1), M.bac);   // cánh sen bạc ở gốc
      c.position.copy(mat3(.03, .6, sx)); c.position.x += sx * .0004; c.rotation.set(0, sx * Math.PI / 2, a); g.add(c); }
  }
  // khâu (habaki) đồng thếp vàng ôm gốc lưỡi
  const kh = new THREE.Mesh(new THREE.BoxGeometry(.018, .05, .016), M.vang); kh.position.set(0, -.006, z0 - .002); g.add(kh);
  // lá chắn tay bầu dục, có viền
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .012, 28).rotateX(Math.PI / 2), M.dong); ch.scale.set(.72, 1.05, 1); ch.position.set(0, -.006, z0 - .016); g.add(ch);
  const vi = new THREE.Mesh(new THREE.TorusGeometry(.05, .004, 6, 28), M.vang); vi.scale.set(.72, 1.05, 1); vi.position.copy(ch.position); g.add(vi);
  // chuôi thon, quấn dây chéo
  const ch2 = new THREE.Mesh(new THREE.LatheGeometry([[.017, -.13], [.019, -.09], [.02, -.03], [.019, .02], [.018, z0 - .024]].map(([r, y]) => new THREE.Vector2(r, y)), 10).rotateX(Math.PI / 2), M.go); g.add(ch2);
  for (const ph of [0, Math.PI]) { const q = []; for (let i = 0; i <= 80; i++) { const z = -.125 + (z0 - .03 + .125) * i / 80, a = ph + i / 80 * Math.PI * 14; q.push(new THREE.Vector3(Math.cos(a) * .0205, Math.sin(a) * .0205, z)); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 240, .0032, 4), M.day)); }
  // đốc đồng + núm vàng
  const doc = new THREE.Mesh(new THREE.LatheGeometry([[0, -.165], [.012, -.162], [.022, -.15], [.022, -.135], [.018, -.128]].map(([r, y]) => new THREE.Vector2(r, y)), 14).rotateX(Math.PI / 2), M.dong); g.add(doc);
  const num = new THREE.Mesh(new THREE.SphereGeometry(.01, 10, 8), M.vang); num.position.z = -.168; g.add(num);
  for (const z of [-.126, z0 - .03]) { const v = new THREE.Mesh(new THREE.TorusGeometry(.021, .003, 6, 16), M.vang); v.position.z = z; g.add(v); }
}
export const LAM_VK = {
  gay(g) { add(cyl(.026, .026, 2.0, 6), mat(C['Tre'], 'straw'), g, 0, 0, .5).rotation.x = Math.PI / 2; for (const z of [-.3, .2, .7, 1.2]) add(cyl(.03, .03, .025, 6), mat(C['Vàng đất'], 'straw'), g, 0, 0, z).rotation.x = Math.PI / 2; },
  giao(g) { add(cyl(.022, .024, 2.3, 6), GO(), g, 0, 0, .6).rotation.x = Math.PI / 2; const b = luoi(.26, .07, THEP()); b.position.z = 1.74; g.add(b); add(box(.024, .016, .26), mat(dk(C['Thép'], .7), 'metal'), g, 0, 0, 1.87); add(cyl(.05, .02, .1, 6), mat(C['Đỏ son'], 'hair'), g, 0, 0, 1.72).rotation.x = -Math.PI / 2; dongCan(g, -.5, 1.7); },
  mac(g) {
    add(cyl(.022, .024, 2.3, 6), mat(C['Son sẫm'], 'wood'), g, 0, 0, .6).rotation.x = Math.PI / 2;
    const bl = add(new THREE.ConeGeometry(.09, .5, 4).rotateX(Math.PI / 2).scale(.22, 1, 1), THEP(), g, 0, 0, 2.02); bl.position.z = 2.02;
    add(new THREE.ConeGeometry(.09, .12, 4).rotateX(-Math.PI / 2).scale(.22, 1, 1), THEP(), g, 0, 0, 1.73);
    add(box(.03, .012, .5), mat(dk(C['Thép'], .7), 'metal'), g, 0, 0, 1.98);
    add(new THREE.ConeGeometry(.09, .22, 7), mat(C['Đỏ son'], 'hair'), g, 0, 0, 1.6).rotation.x = -Math.PI / 2;   // tua đỏ
    const co = new THREE.Group(); co.position.set(0, 0, 1.42); g.add(co);   // cờ đuôi nheo
    for (const [y, r] of [[.0, .12], [-.08, -.08]]) add(box(.008, .07, .28).rotateX(r), mat(C['Vàng thếp']), co, 0, .04 + y, -.14);
    dongCan(g, -.5, 1.68);
  },
  kich(g) {
    add(cyl(.022, .024, 2.3, 6), GO(), g, 0, 0, .6).rotation.x = Math.PI / 2; const b = luoi(.28, .07, THEP()); b.position.z = 1.76; g.add(b);
    const tr = add(new THREE.TorusGeometry(.12, .018, 3, 8, Math.PI * .9), THEP(), g, 0, .13, 1.84); tr.rotation.set(0, Math.PI / 2, -Math.PI * .45);   // lưỡi trăng khuyết
    add(box(.014, .1, .04).rotateX(.5), THEP(), g, 0, -.07, 1.82);
    add(cyl(.045, .03, .06, 6), mat(C['Vàng đất'], 'metal'), g, 0, 0, 1.73).rotation.x = Math.PI / 2;
    add(new THREE.ConeGeometry(.06, .14, 6), mat(C['Đỏ son'], 'hair'), g, 0, 0, 1.64).rotation.x = -Math.PI / 2;
    dongCan(g, -.5, 1.7);
  },
  cauLiem(g) { add(cyl(.022, .024, 2.2, 6), GO(), g, 0, 0, .55).rotation.x = Math.PI / 2; const b = luoi(.2, .06, THEP()); b.position.z = 1.64; g.add(b); add(box(.014, .2, .05).rotateX(-.5), THEP(), g, 0, .1, 1.62); add(box(.014, .05, .1), THEP(), g, 0, .2, 1.56); },
  daoDai(g) { add(cyl(.024, .026, 1.5, 6), GO(), g, 0, 0, .35).rotation.x = Math.PI / 2; dongCan(g, -.38, 1.12); add(box(.02, .025, .6), mat(dk(C['Thép'], .7), 'metal'), g, 0, -.04, 1.38); add(new THREE.ConeGeometry(.05, .14, 6), mat(C['Đỏ son'], 'hair'), g, 0, 0, 1.0).rotation.x = -Math.PI / 2; add(box(.014, .14, .6), THEP(), g, 0, .03, 1.38); add(box(.014, .08, .14).rotateX(.6), THEP(), g, 0, .08, 1.66); add(cyl(.05, .05, .03, 6), DONG(), g, 0, 0, 1.08).rotation.x = Math.PI / 2; },
  guom(g) { add(cyl(.02, .02, .18, 6), mat(C['Nâu đen'], 'leather'), g, 0, 0, -.02).rotation.x = Math.PI / 2; for (const z of [-.08, -.02, .04]) add(cyl(.024, .024, .015, 6), mat(C['Vàng đất'], 'metal'), g, 0, 0, z).rotation.x = Math.PI / 2; add(new THREE.IcosahedronGeometry(.032, 0), DONG(), g, 0, 0, -.13); add(box(.14, .03, .035), DONG(), g, 0, 0, .09); add(box(.04, .045, .04), DONG(), g, 0, 0, .1); const b = luoi(.68, .045, THEP()); b.position.z = .11; g.add(b); add(box(.016, .012, .66), mat(dk(C['Thép'], .7), 'metal'), g, 0, 0, .45); },
  daoTamKhi(g) { lamDaoTamKhi(g); },
  vo(g) { add(box(.04, .07, .7), mat(C['Đen sơn mài'], 'leather'), g, 0, 0, .35); for (const z of [.04, .3, .66]) add(box(.05, .08, .04), DONG(), g, 0, 0, z); },
  daoNgan(g) { add(cyl(.02, .02, .16, 6), mat(C['Nâu đen'], 'leather'), g, 0, 0, -.02).rotation.x = Math.PI / 2; add(box(.1, .025, .03), DONG(), g, 0, 0, .08); add(box(.014, .08, .45), THEP(), g, 0, .015, .32); },
  chuy(g) { add(cyl(.024, .028, .75, 6), GO(), g, 0, 0, .2).rotation.x = Math.PI / 2; add(cyl(.032, .032, .05, 6), DONG(), g, 0, 0, .5).rotation.x = Math.PI / 2; add(cyl(.032, .028, .05, 6), DONG(), g, 0, 0, -.15).rotation.x = Math.PI / 2; const m = THEP(); add(new THREE.IcosahedronGeometry(.1, 0), m, g, 0, 0, .62); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) add(new THREE.ConeGeometry(.025, .08, 4), m, g, x * .1, y * .1, .62).rotation.z = Math.atan2(-x, y); },
  riu(g) { add(cyl(.024, .028, .8, 6), GO(), g, 0, 0, .22).rotation.x = Math.PI / 2; add(box(.016, .2, .12), THEP(), g, 0, .09, .56); add(box(.014, .06, .22), THEP(), g, 0, .2, .56); add(cyl(.034, .034, .1, 6), DONG(), g, 0, 0, .56).rotation.x = Math.PI / 2; add(new THREE.ConeGeometry(.02, .08, 4), THEP(), g, 0, -.05, .56).rotation.x = Math.PI; },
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
    if (fn === 'guom' || fn === 'daoTamKhi') { const v = vkNhom('vo'); v.position.set(.17 * d.w, .12, .12); v.rotation.set(2.1, .25, 0); J.hong.add(v); out.push(v); return out; }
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
  if (D.giap === 'chinhQuan' || D.giap === 'tuong') giapTru(J, d, D);
  else if (D.giap && D.giap !== 'khong') {
    const mg = D.giap === 'vay' ? matVay(D.mauGiap || C['Thép']) : mat(D.mauGiap || C['Nâu sắt'], 'leather');
    doubleSide(add(cyl(.29 * w, .25 * w, torH * .62, 7, true).scale(1, 1, zs + .1), mg, J.nguc, 0, ty(.52)));
    add(cyl(.295 * w, .295 * w, .03, 7, true).scale(1, 1, zs + .11), mat(dk(D.mauGiap || C['Thép'], .6), 'metal'), J.nguc, 0, ty(.83)).material.side = THREE.DoubleSide;
    for (const s of ['vaiP', 'vaiT']) {
      const p = add(new THREE.SphereGeometry(.11, 6, 3, 0, Math.PI * 2, 0, 1.4).scale(1.15, .8, 1.05), mg, J[s], 0, .01);
      p.material = mg;
    }
  }
  if (D.choang) {   // áo choàng tướng
    const c = doubleSide(add(box(.56 * w, torH + .78, .018), mat(D.choang), J.nguc, 0, ty(.95) - (torH + .78) / 2 + .04, -.27 * w * zs - .05));
    c.rotation.x = .1; add(box(.6 * w, .06, .06), mat(C['Vàng thếp'], 'metal'), J.nguc, 0, ty(.95), -.26 * w * zs - .02);
  }
  if (D.coLung) {   // cờ hiệu cắm lưng
    const bz = -.27 * w * zs - .09;
    add(cyl(.012, .012, 1.15, 5), mat(C['Gỗ'], 'wood'), J.nguc, 0, ty(.5) + .55, bz);
    add(box(.012, .36, .26), mat(D.coLung), J.nguc, 0, ty(.5) + .9, bz - .14).material.side = THREE.DoubleSide;
    add(box(.014, .36, .03), mat(dk(D.coLung, .6)), J.nguc, 0, ty(.5) + .9, bz - .27);
    add(new THREE.ConeGeometry(.04, .1, 6), mat(C['Đỏ son'], 'hair'), J.nguc, 0, ty(.5) + 1.15, bz).rotation.x = Math.PI;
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
  if (D.dau === 'tru' || D.dau === 'hoQuan') muTru(H, D);
  if (D.thienTu) for (const x of [-.045, 0, .045]) add(box(.03, .03, .01), mat(C['Đen sơn mài']), H, x, .31, .165).rotation.x = -.25;   // chữ Thiên tử quân trên trán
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

/* Giáp chính quân / tướng: thân vảy sơn viền đồng, gương hộ tâm, vai nhiều tầng (tướng: đầu thú), vạt giáp đùi, bọc cẳng tay */
function giapTru(J, d, D) {
  const { w, torH, zs } = d, ty = (k) => .14 + torH * k, tuong = D.giap === 'tuong';
  const mau = D.mauGiap || C['Son sẫm'], mg = matVay(mau), vien = mat(tuong ? C['Vàng thếp'] : C['Vàng đất'], 'metal'), mv = mat(dk(mau, .55), 'leather');
  doubleSide(add(cyl(.3 * w, .26 * w, torH * .66, 8, true).scale(1, 1, zs + .1), mg, J.nguc, 0, ty(.5)));
  for (const [k, r] of [[.84, .305], [.17, .265]]) add(cyl(r * w, r * w, .04, 8, true).scale(1, 1, zs + .12), vien, J.nguc, 0, ty(k)).material.side = THREE.DoubleSide;
  add(cyl(.17 * w, .2 * w, .08, 8, true).scale(1, 1, zs + .02), vien, J.nguc, 0, ty(.9)).material.side = THREE.DoubleSide;   // cổ giáp
  // gương hộ tâm trước + sau
  const fz = .3 * w * (zs + .1) * .95, R = tuong ? .11 : .09;
  for (const s of [1, -1]) {
    const gr = new THREE.Group(); gr.position.set(0, ty(.6), s * (fz + .015)); if (s < 0) gr.rotation.y = Math.PI; J.nguc.add(gr);
    add(cyl(R, R, .02, 10).rotateX(Math.PI / 2), vien, gr);
    add(new THREE.TorusGeometry(R * .78, .008, 3, 10), mat(dk(C['Vàng đất'], .6), 'metal'), gr, 0, 0, .012);
    add(new THREE.IcosahedronGeometry(R * .32, 0).scale(1, 1, .5), mat(C['Vàng thếp'], 'metal'), gr, 0, 0, .015);
  }
  // dây đeo chéo vai
  for (const s of [-1, 1]) add(box(.04, torH * .4, .015), vien, J.nguc, s * .13 * w, ty(.78), fz - .02).rotation.z = s * .3;
  // vai nhiều tầng
  const tang = tuong ? 3 : 2;
  for (const [j, sx] of [['vaiP', -1], ['vaiT', 1]]) {
    for (let i = 0; i < tang; i++) {
      const p = add(new THREE.SphereGeometry(.11 + i * .015, 7, 3, 0, Math.PI * 2, 0, 1.35).scale(1.15, .75, 1.05), mg, J[j], sx * i * .015, .02 - i * .055);
      p.material = mg;
    }
    if (tuong) {   // đầu thú trên vai
      const t = new THREE.Group(); t.position.set(sx * .09, .02, 0); t.rotation.z = sx * -.2; J[j].add(t);
      add(box(.06, .09, .1), vien, t, sx * .02, 0, 0);
      for (const z of [-.025, .025]) add(box(.02, .02, .02), mat(C['Đen sơn mài']), t, sx * .055, .015, z);
      add(box(.02, .03, .06), mat(C['Trắng ngà']), t, sx * .055, -.03, 0);
      for (const z of [-.035, .035]) add(new THREE.ConeGeometry(.015, .04, 4), vien, t, sx * .01, .06, z);
    }
  }
  // bọc cẳng tay
  for (const j of ['khuyuP', 'khuyuT']) { add(cyl(.062, .055, .2, 6), mg, J[j], 0, -.13); add(cyl(.064, .064, .025, 6), vien, J[j], 0, -.04); }
  // vạt giáp che đùi: trước, hai bên, sau
  const len = tuong ? .4 : .3, hz = .23 * w * zs;
  const vat = (x, z, ry, rong) => { const o = doubleSide(add(box(rong, len, .02), mg, J.hong, x, -.04 - len / 2, z)); o.rotation.y = ry; o.rotation.x = z > 0 ? -.08 : z < 0 ? .08 : 0; add(box(rong + .01, .03, .025), vien, J.hong, x, -.04 - len, z).rotation.y = ry; };
  vat(0, hz + .03, 0, .2 * w); vat(0, -hz - .03, 0, .24 * w);
  for (const s of [-1, 1]) { const o = add(box(.02, len * .9, .2), mg, J.hong, s * (.23 * w + .01), -.04 - len * .45, 0); o.rotation.z = s * .1; o.material = mg; }
  add(cyl(.23 * w, .23 * w, .06, 8).scale(1, 1, zs + .06), mv, J.hong, 0, .1);   // đai giáp
  add(new THREE.IcosahedronGeometry(.05, 0).scale(1, 1, .5), vien, J.hong, 0, .1, .23 * w * (zs + .06));   // khoá đai
}

/* Mũ trụ đồng chóp cao (chính quân) và Hổ Quan (tướng): chóp có tua đỏ, che tai, che gáy bằng vảy */
function muTru(H, D) {
  const ho = D.dau === 'hoQuan', md = mat(ho ? C['Vàng thếp'] : C['Vàng đất'], 'metal'), mdd = mat(dk(ho ? C['Vàng thếp'] : C['Vàng đất'], .65), 'metal');
  add(new THREE.SphereGeometry(.205, 8, 4, 0, Math.PI * 2, 0, 1.45), md, H, 0, .31, -.01);
  add(cyl(.21, .215, .05, 8), mdd, H, 0, .33, -.01);
  const gc = add(new THREE.TorusGeometry(.205, .013, 3, 10, Math.PI), mdd, H, 0, .33, -.01); gc.rotation.y = Math.PI / 2;   // sống mũ
  for (const s of [-1, 1]) { const e = add(box(.025, .17, .13), md, H, s * .2, .24, 0); e.rotation.z = s * .1; add(box(.03, .02, .14), mdd, H, s * .205, .16, 0); }   // che tai
  doubleSide(add(cyl(.2, .24, .16, 8, true, 2.1, Math.PI * 2 - 4.2), matVay(D.mauGiap || C['Son sẫm']), H, 0, .22, -.02));   // che gáy
  add(cyl(.018, .03, .14, 6), md, H, 0, .56, -.01);
  add(new THREE.ConeGeometry(.08, .16, 8), mat(C['Đỏ son'], 'hair'), H, 0, .58, -.01).rotation.x = Math.PI;   // tua đỏ
  add(new THREE.ConeGeometry(.018, .14, 5), md, H, 0, .69, -.01);
  if (!ho) { add(box(.22, .04, .03), mdd, H, 0, .36, .19); return; }
  // mặt hổ trên trán
  const f = new THREE.Group(); f.position.set(0, .4, .17); f.rotation.x = -.25; H.add(f);
  add(box(.24, .13, .07), md, f);
  for (const s of [-1, 1]) {
    add(box(.05, .03, .02), mat(C['Trắng ngà']), f, s * .055, .015, .04); add(box(.02, .025, .02), mat(C['Đen sơn mài']), f, s * .055, .015, .05);
    add(box(.07, .018, .02).rotateZ(s * .35), mat(C['Đen sơn mài']), f, s * .06, .05, .04);
    add(new THREE.ConeGeometry(.012, .05, 4), mat(C['Trắng ngà']), f, s * .03, -.08, .03).rotation.x = Math.PI;
    add(new THREE.ConeGeometry(.04, .08, 4), md, f, s * .1, .1, -.02);
  }
  add(box(.04, .03, .03), mat(C['Son sẫm']), f, 0, -.02, .045);
  for (const x of [-.06, 0, .06]) add(box(.02, .012, .14), mat(C['Đen sơn mài']), H, x, .5, .06).rotation.x = -.5;   // vằn
}

/* Tay trái bám cán: xoay vũ khí hai tay (gắn ở tay phải) cho cán đi qua nắm tay trái. Gọi sau mỗi lần đặt tư thế. */
const _v = new THREE.Vector3();
export function bamCan(rig) {
  const g = rig.vkTay; if (!g) return;
  rig.g.updateMatrixWorld(true);
  rig.J.coTayT.localToWorld(_v.set(0, -.085, .01));
  g.lookAt(_v);
}

export { lamNgua } from './ngua.js';
