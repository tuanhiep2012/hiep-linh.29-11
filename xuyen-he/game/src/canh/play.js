/* Máy chạy cắt cảnh (GDD §12). Kịch bản viết gần giống THOAI.md:
   > **Tên** *(cử chỉ)*: câu        – ô thoại (bấm để tiếp)
   *(…)* hoặc # …                   – ghi chú sân khấu, bỏ qua khi chạy
   @lệnh tham số … [&]               – lệnh; thêm & cuối dòng để chạy song song, không chờ
   Lệnh: xem LENH bên dưới (mỗi lệnh 1 dòng mô tả). */
import * as THREE from 'three';
import { taoRenderer, tuHa } from '../do-hoa.js';
import { buildPaint } from '../render/painted.js';
import { buildProp } from '../render/props.js';
import { coChoNgoi, datGhe } from '../render/ghe-ngoi.js';
import { HEROES } from '../data.js';
import { BO, TROI } from './bo-canh.js';
import { docLuu, ghiLuu as luu } from '../luu.js';

const $ = (id) => document.getElementById(id);
const ease = (t) => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const num = (s) => parseFloat(String(s).replace(/s$/, ''));
const xz = (s) => s.split(',').map(Number);

// dữ liệu nhân vật dùng chung với hồ sơ (chars-data.js không phải module → đọc rồi chạy)
let CHARS = null;
export async function loadChars(base = './src/render/chars-data.js') {
  if (CHARS) return CHARS;
  const t = await (await fetch(base)).text();
  return (CHARS = new Function(t + ';return CHARS;')());
}

/* ---------- diễn viên ---------- */
export const POSE = {
  dung: { a0: [-.1, 0, -.12], a1: [-.1, 0, .12], a0l: -.2, a1l: -.2, l0: 0, l1: 0, l0k: 0, l1k: 0, bx: 0 },
  vay: { a0: [-.1, 0, -.12], a0l: -.2, a1: [-.4, 0, 2.6], a1l: -.6, l0: 0, l1: 0, l0k: 0, l1k: 0, bx: 0, wave: 1 },
  khoanh: { a0: [-.5, 0, .5], a1: [-.5, 0, -.5], a0l: -1.9, a1l: -1.9, l0: 0, l1: 0, l0k: 0, l1k: 0, bx: -.05 },
  uong: { a0: [-.1, 0, -.12], a0l: -.2, a1: [-.9, 0, .3], a1l: -2.2, l0: 0, l1: 0, l0k: 0, l1k: 0, bx: 0 },
  ngoi: { a0: [-.4, 0, -.1], a1: [-.9, 0, .3], a0l: -1.3, a1l: -2.2, l0: -1.5, l1: -1.4, l0k: 1.5, l1k: 1.5, bx: .1, py: -.5 },
  lai: { a0: [-1.15, 0, -.2], a1: [-1.15, 0, .2], a0l: -.35, a1l: -.35, l0: -1.35, l1: -1.35, l0k: 1.6, l1k: 1.6, bx: .32 },
  cuoi: { a0: [-.1, 0, -.12], a1: [-.1, 0, .12], a0l: -.2, a1l: -.2, l0: 0, l1: 0, l0k: 0, l1k: 0, bx: -.12, laugh: 1 },
  dat: { a0: [-1.0, 0, .15], a1: [-1.0, 0, -.15], a0l: -.5, a1l: -.5, l0: 0, l1: 0, l0k: 0, l1k: 0, bx: .2, keepArms: 1 },
  chup: { a0: [-1.3, 0, .35], a1: [-1.3, 0, -.35], a0l: -1.6, a1l: -1.6, l0: 0, l1: 0, l0k: 0, l1k: 0, bx: 0 },   // giơ máy ảnh trước mặt
  cay: { a0: [-1.45, 0, -.15], a1: [-1.25, 0, .25], a0l: -.35, a1l: -.6, l0: -.4, l1: -.15, l0k: .7, l1k: .35, bx: .95, py: -.22 },   // cúi gặt / cấy lúa
  thu: { a0: [-1.25, 0, -.3], a1: [-1.1, 0, .3], a0l: -1.95, a1l: -1.8, l0: -.25, l1: .2, l0k: .35, l1k: .25, bx: .1, py: -.06, keepArms: 1 },   // thủ thế trước khi đánh (cảnh trước trận)
  dap: { a0: [-1.15, 0, -.2], a1: [-1.15, 0, .2], a0l: -.35, a1l: -.35, l0: -1.35, l1: -.2, l0k: 1.6, l1k: .2, bx: .32, kick: 1 },
};
// việc tay chân (bản đồ đi bộ: nguoi.viec; cảnh: @viec <ai> <việc>) – chồng lên tư thế đang có, đứng yên và không nói mới làm
const sn = Math.sin, s01 = (x) => (sn(x) + 1) / 2;
export const VIEC = {
  quet: (P, t) => Object.assign(P, { a0: [-.75, 0, .3 + sn(t * 2.6) * .35], a1: [-.6, 0, -.15 + sn(t * 2.6) * .35], a0l: -.5, a1l: -.3, bx: .32 }),   // quét sân
  cuoc: (P, t) => { const k = Math.max(0, sn(t * 2.2)); Object.assign(P, { a0: [-.5 - k * 1.9, 0, .2], a1: [-.4 - k * 1.9, 0, -.2], a0l: -.5, a1l: -.3, bx: .4 - k * .3, l0: -.3, l0k: .3 }); },   // cuốc đất
  quat: (P, t) => Object.assign(P, { a1: [-.95, 0, .35 + sn(t * 7) * .25], a1l: -1.5 + sn(t * 7) * .3 }),   // phẩy quạt nan
  phoi: (P, t) => { const k = s01(t * 1.4); Object.assign(P, { a1: [-.3 - k * 2.3, 0, .1], a1l: -.3, a0: [-.3 - (1 - k) * 1.6, 0, -.1], a0l: -.6 }); },   // phơi đồ lên dây
  sua: (P, t) => Object.assign(P, { py: -.42, l0: -1.7, l1: -1.5, l0k: 2.4, l1k: 2.2, bx: .35, a1: [-1.1, 0, .2], a1l: -.5 + sn(t * 6) * .4, a0: [-.9, 0, -.2], a0l: -.6 }),   // ngồi xổm sửa xe / vá lưới
  rai: (P, t) => { const k = Math.max(0, sn(t * 2)); Object.assign(P, { a0: [-.9, 0, -.25], a0l: -1.4, a1: [-.5 - k * .8, 0, .3 + k * .4], a1l: -.3 }); },   // rải thóc cho gà
  nhay: (P, t) => Object.assign(P, { py: Math.abs(sn(t * 6)) * .14, a0: [-.3, 0, -.4 - Math.abs(sn(t * 6)) * .6], a1: [-.3, 0, .4 + Math.abs(sn(t * 6)) * .6], l0: -.2, l1: -.2, l0k: .4, l1k: .4 }),   // trẻ con nhảy dây / chơi
  go: (P, t) => Object.assign(P, { a1: [-1.2 + sn(t * 6) * .45, 0, .2], a1l: -1.1, a0: [-.9, 0, -.2], a0l: -.8, bx: .25 }),   // gõ, đóng đinh
  tuoi: (P, t) => Object.assign(P, { a1: [-.85, 0, .25], a1l: -.3 + sn(t * 1.2) * .15, bx: .12 }),   // tưới rau
  xep: (P, t) => Object.assign(P, { a0: [-.9, 0, .2 + sn(t * 1.7) * .2], a1: [-.9, 0, -.2 - sn(t * 1.7 + 1) * .2], a0l: -.6, a1l: -.6, bx: .5 }),   // cúi xếp đồ, nhặt rau
  doc: (P) => Object.assign(P, { a0: [-1.05, 0, -.35], a1: [-1.05, 0, .35], a0l: -1.1, a1l: -1.1 }),   // cầm báo đọc
  cau: (P, t) => Object.assign(P, { a0: [-1.1, 0, -.15], a1: [-1.15 + sn(t * .9) * .05, 0, .15], a0l: -.3, a1l: -.3 }),   // cầm cần câu
};
// đồ cầm tay phải cho việc (gắn vào cẳng tay, ngay bàn tay)
const DO_VIEC = { quet: 'choi', cuoc: 'cuoc', quat: 'quat', phoi: 'ao', sua: 'cole', go: 'bua', tuoi: 'binh', doc: 'bao', cau: 'can' };
function doCam(loai) {
  const g = new THREE.Group(), M = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: .85 }), b = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); g.add(m); return m; };
  if (loai === 'choi') { b(.03, 1.1, .03, '#a8844a', 0, -.25, 0); b(.22, .3, .06, '#c8a858', 0, -.9, 0).rotation.x = .2; g.rotation.x = -.9; }
  else if (loai === 'cuoc') { b(.035, .95, .035, '#8a6a3a', 0, .1, 0); b(.05, .08, .22, '#5a5a60', 0, .58, .09); g.rotation.x = -1.3; }
  else if (loai === 'quat') { b(.02, .12, .02, '#8a6a3a', 0, -.05, 0); const q = new THREE.Mesh(new THREE.CircleGeometry(.13, 10, 0, Math.PI), M('#d8c08a')); q.position.y = -.12; q.rotation.z = Math.PI; g.add(q); g.rotation.x = -1.4; }
  else if (loai === 'ao') { b(.32, .36, .02, ['#c84a3a', '#3a6aa8', '#e8e0c8'][Math.floor(Math.random() * 3)], 0, -.2, .05); }
  else if (loai === 'cole') { b(.025, .2, .025, '#8a8a90', 0, -.06, 0); g.rotation.x = -1.4; }
  else if (loai === 'bua') { b(.03, .3, .03, '#8a6a3a', 0, -.05, 0); b(.1, .05, .05, '#4a4a50', 0, -.2, 0); g.rotation.x = -1.4; }
  else if (loai === 'binh') { b(.16, .18, .12, '#3a8a5a', 0, -.12, 0); b(.03, .03, .2, '#3a8a5a', 0, -.1, .14); }
  else if (loai === 'bao') { b(.4, .28, .01, '#e8e4d8', -.16, -.02, .02).rotation.y = .2; g.rotation.x = -1.2; }
  else if (loai === 'can') { b(.02, 2.2, .02, '#a8844a', 0, -.1, 0); g.rotation.x = -.6; }
  return g;
}
export class Actor {
  constructor(id, C, scene) {
    this.id = id; this.c = C; this.name = C.n; this.root = new THREE.Group(); scene.add(this.root);
    this.rig = buildPaint(C.look); this.root.add(this.rig.g);
    this.color = HEROES[id]?.face || C.look.top; this.pose = 'dung'; this.cur = {}; this.t = Math.random() * 6; this.walk = 0;
    this.nhin = null; this.noi = 0; this.hy = 0; this.hx0 = this.rig.head?.rotation.x || 0;   // nhìn: Actor|Vector3 – quay đầu về đó; noi: giây cử chỉ khi nói
  }
  headPos() { return (this.rig.head || this.root).getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, .12, 0)); }
  lamViec(v) {   // giao việc: đổi đồ cầm tay theo việc
    this.viec = v; this.lech ??= Math.random() * 6; if (this.doTay) { this.doTay.parent?.remove(this.doTay); this.doTay = null; }
    const l = DO_VIEC[v], lo = this.rig.A?.[1]?.lo; if (l && lo) { this.doTay = doCam(l); this.doTay.position.y = -.27; lo.add(this.doTay); }
  }
  update(dt) {
    this.t += dt; const P = { ...POSE[this.pose] }, r = this.rig;
    if (this.walk > .05) { const w = Math.sin(this.t * 9); if (!P.keepArms) Object.assign(P, { a0: [w * .7, 0, -.12], a1: [-w * .7, 0, .12], a0l: -.5, a1l: -.5 }); Object.assign(P, { l0: -w * .8, l1: w * .8, l0k: Math.max(0, w) * 1, l1k: Math.max(0, -w) * 1, bx: P.keepArms ? .2 : .08 }); }
    if (this.viec && VIEC[this.viec] && this.walk <= .05 && !(this.noi > 0)) VIEC[this.viec](P, this.t + this.lech);
    if (P.wave) P.a1 = [-.4, 0, 2.5 + Math.sin(this.t * 10) * .35];
    if (P.laugh) P.bx = -.12 + Math.abs(Math.sin(this.t * 12)) * .08;
    if (P.kick) P.l1 = -.2 + Math.max(0, Math.sin(this.t * 14)) * -.9;
    // nói: gật nhẹ + đưa tay (đứng: tay phải; ngồi: tay trái, tay kia đang cầm cốc)
    if (this.noi > 0) { this.noi -= dt; const s = Math.sin(this.t * 7) * .12;
      if (this.pose === 'dung' && !this.walk) Object.assign(P, { a1: [-.75, 0, .3 + s], a1l: -1.1 + s });
      else if (this.pose === 'ngoi') Object.assign(P, { a0: [-.85, 0, -.25 + s], a0l: -1.1 + s }); }
    const k = 1 - Math.exp(-dt * 10), C = this.cur;
    for (const key in P) { const v = P[key]; if (Array.isArray(v)) { C[key] ??= v.slice(); for (let i = 0; i < 3; i++) C[key][i] += (v[i] - C[key][i]) * k; } else if (typeof v === 'number') { C[key] ??= v; C[key] += (v - C[key]) * k; } }
    r.A[0].up.rotation.set(...C.a0); r.A[0].lo.rotation.x = C.a0l; r.A[1].up.rotation.set(...C.a1); r.A[1].lo.rotation.x = C.a1l;
    r.Lg[0].th.rotation.x = C.l0; r.Lg[0].kn.rotation.x = C.l0k; r.Lg[1].th.rotation.x = C.l1; r.Lg[1].kn.rotation.x = C.l1k;
    if (r.head) {   // quay đầu về người đang nói / người nghe (giới hạn ±65°), gật khi nói
      let want = 0; const o = this.nhin?.root ? this.nhin.headPos() : this.nhin;
      if (o) { const me = this.root.getWorldPosition(new THREE.Vector3()), yaw = this.root.getWorldQuaternion(new THREE.Quaternion()); const d = new THREE.Vector3(o.x - me.x, 0, o.z - me.z).applyQuaternion(yaw.invert()); want = Math.max(-1.13, Math.min(1.13, Math.atan2(d.x, d.z))); }
      this.hy += (want - this.hy) * (1 - Math.exp(-dt * 6)); r.head.rotation.y = this.hy;
      r.head.rotation.x = this.hx0 + (this.noi > 0 ? Math.sin(this.t * 6) * .07 : 0);
    }
    r.body.rotation.x = C.bx + (r.lean || 0); r.g.position.y = (C.py || 0) + (this.pose === 'dung' && !this.walk ? Math.sin(this.t * 1.6) * .006 : 0);
  }
}

/* ---------- âm thanh: tiếng xe ---------- */
let AC = null;
export const setAudio = (ac) => { AC = ac; };
function engine(kind) {
  if (!AC) return; const t0 = AC.currentTime, dur = kind === 'tit' ? .45 : 1.1;
  const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(); o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 500;
  o.frequency.setValueAtTime(38, t0); o.frequency.linearRampToValueAtTime(kind === 'tit' ? 22 : 70, t0 + dur);
  g.gain.setValueAtTime(.001, t0); g.gain.linearRampToValueAtTime(.25, t0 + .05); g.gain.linearRampToValueAtTime(kind === 'tit' ? .001 : .12, t0 + dur);
  o.connect(f).connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + dur + .05);
}

export async function playScene(data, { auto = false } = {}) {
  const canvas = $('c'), renderer = taoRenderer(canvas), doKhung = tuHa(renderer);   // mức đồ hoạ chung + tự hạ độ phân giải (src/do-hoa.js)
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, .1, 300);
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight;
    camera.fov = Math.min(68, Math.max(40, 2 * Math.atan(Math.tan(17 * Math.PI / 180) / camera.aspect) * 180 / Math.PI)); camera.updateProjectionMatrix(); };   // màn dọc: mở rộng fov để vẫn thấy ngang ≥ 34°
  addEventListener('resize', resize); resize();
  const chars = await loadChars(), byId = Object.fromEntries(chars.map((c) => [c.id, c])), byName = Object.fromEntries(chars.map((c) => [c.n, c.id]));
  // nhân vật phụ chỉ có trong cảnh này (data.phu: { id: { n, look? } }) – người không có look chỉ là giọng (TV, người ngoài khung)
  for (const [id, p] of Object.entries(data.phu || {})) { byId[id] = { id, n: p.n, look: p.look }; byName[p.n] = id; }
  if (data.bo === 'san_tran') data.o = { ...data.o, T: (await import(`../tran/${data.tran}.js`)).default };   // cảnh trước trận: sân = sân trận
  const n0 = scene.children.length;
  const set = BO[data.bo](scene, data.o || {});   // data.o: tuỳ chọn bộ cảnh (vd. { pho: true, giaiToa: true })
  if (data.dich) {   // cảnh diễn tại một chỗ trên bản đồ đi bộ: dich = { x, z, xoay } – gốc toạ độ cảnh đặt ở (x, z) của bộ cảnh, trục cảnh xoay thêm `xoay` độ; dời cả bộ cảnh (trừ đèn) để toạ độ trong kịch giữ nguyên
    const { x = 0, z = 0, xoay = 0 } = data.dich, g = new THREE.Group(), th = -xoay * Math.PI / 180;
    g.rotation.y = th; g.position.set(-(x * Math.cos(th) + z * Math.sin(th)), 0, -(-x * Math.sin(th) + z * Math.cos(th)));
    scene.children.slice(n0).filter((c) => !c.isLight).forEach((c) => g.add(c)); scene.add(g); g.updateMatrixWorld(true);
  }
  scene.fog = new THREE.Fog('#ccc', 10, 60); scene.background = new THREE.Color('#ccc');
  const actors = {}, xe = {}, tw = [], smokes = [];
  const sky = { ...TROI.suong }; let skyFrom = null, skyTo = null, skyT = 0, skyD = 0;
  const applySky = (s) => { scene.background.set(s.bg); scene.fog.color.set(s.bg); [scene.fog.near, scene.fog.far] = s.fog; set.hemi.intensity = s.hemi; set.sun.intensity = s.sun; set.sun.color.set(s.sunC); };
  applySky(sky);
  // camera: vị trí + điểm nhìn, nội suy; hoặc bám theo vật
  const cam = { p: new THREE.Vector3(0, 3, 10), l: new THREE.Vector3(0, 1, 0), follow: null, off: null };
  const target = (s) => { if (actors[s]) return actors[s].root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.4, 0)); if (xe[s]) return xe[s].g.position.clone().add(new THREE.Vector3(0, 1.2, 0)); const [a, b, c] = xz(s); return new THREE.Vector3(a, b, c); };
  const tween = (d, fn, done) => new Promise((res) => { if (d <= 0) { fn(1); done?.(); res(); return; } tw.push({ t: 0, d, fn, res, done }); });
  const ui = dialogUI(auto);

  const LENH = {
    troi: ([n, d = '0']) => { skyFrom = { ...sky }; skyTo = TROI[n]; skyT = 0; skyD = num(d); if (!skyD) { Object.assign(sky, skyTo); applySky(sky); skyTo = null; } return tween(skyD, () => {}); },   // @troi suong|sang|chieu|dem [giây]
    vai: ([id, p, h = '0']) => { const C = byId[id]; if (!C) throw new Error('Không có nhân vật ' + id); const a = actors[id] = new Actor(id, C, scene); const [x, z] = xz(p); a.root.position.set(x, 0, z); a.root.rotation.y = num(h) * Math.PI / 180; },   // @vai <id> x,z [hướng°]
    xe: ([id, loai, p, h = '0']) => { const b = buildProp(loai); scene.add(b.g); const [x, z] = xz(p); b.g.position.set(x, 0, z); b.g.rotation.y = num(h) * Math.PI / 180; xe[id] = { g: b.g, riders: [] }; },   // @xe <tên> <wave|dream|…> x,z [hướng°]
    len: ([ai, x]) => { const a = actors[ai], v = xe[x]; v.g.add(a.root); a.root.position.set(0, .2 - v.riders.length * .02, -.26 - v.riders.length * .5); a.root.rotation.y = 0; a.pose = 'lai'; v.riders.push(a); },   // @len <ai> <xe>
    viec: ([ai, v]) => { actors[ai].lamViec(v === 'thoi' ? null : v); },   // @viec <ai> quet|cuoc|quat|phoi|sua|rai|nhay|go|tuoi|xep|doc|cau|thoi
    lam: ([ai, p]) => { const a = actors[ai]; a.pose = p; if (p === 'ngoi') { const { x, z } = a.root.position; if (!coChoNgoi(scene, x, z, Object.values(actors).map((o) => o.root))) a.ghe = datGhe(scene, x, z, a.root.rotation.y, [...ai].reduce((s, c) => s + c.charCodeAt(0), 0)); } },   // ngồi mà dưới không có gì → tự đặt khúc gỗ / hòn đá (render/ghe-ngoi.js)
    co: (a) => { const qm = +((a.find((x) => /^qm=/.test(x)) || 'qm=0').slice(3)); ghiLuu({ co: a.filter((x) => !/^qm=/.test(x)), qm, tt: {} }); },   // @co <cờ…> [qm=10] – ghi cờ / quý mến ngoài lựa chọn
    bo: ([k, ...a]) => { set[k]?.(...a); },   // @bo <việc> [tham số] – việc riêng của bộ cảnh (vd. @bo tv quangcao, @bo giay hien)   // @lam <ai> dung|vay|khoanh|uong|ngoi|lai|cuoi|dap
    quay: ([ai, to]) => { const a = actors[ai], o = to.includes(',') ? new THREE.Vector3(xz(to)[0], 0, xz(to)[1]) : actors[to]?.root.getWorldPosition(new THREE.Vector3()) || xe[to]?.g.position || null;   // @quay <ai> <ai2|xe|x,z|hướng°>
      const from = a.root.rotation.y, ang = o ? Math.atan2(o.x - a.root.position.x, o.z - a.root.position.z) : num(to) * Math.PI / 180; let d = ang - from; d = Math.atan2(Math.sin(d), Math.cos(d)); return tween(.35, (k) => { a.root.rotation.y = from + d * k; }); },   // @quay <ai> <ai2|xe|hướng°>
    di: ([ai, p, d = '1']) => { const a = actors[ai], s = a.root.position.clone(), [x, z] = xz(p), e = new THREE.Vector3(x, 0, z); a.root.rotation.y = Math.atan2(x - s.x, z - s.z); a.walk = 1; return tween(num(d), (k) => a.root.position.lerpVectors(s, e, k), () => { a.walk = 0; }); },   // @di <ai> x,z [giây]
    chay: ([id, p, d = '2']) => {   // @chay <xe> x,z [giây] – xe chạy tới điểm, tự quay đầu mượt
      const v = xe[id].g, s = v.position.clone(), [x, z] = xz(p), e = new THREE.Vector3(x, 0, z), r0 = v.rotation.y; let r1 = Math.atan2(x - s.x, z - s.z), dr = Math.atan2(Math.sin(r1 - r0), Math.cos(r1 - r0));
      return tween(num(d), (k) => { v.position.lerpVectors(s, e, k * k * (3 - 2 * k) * .3 + k * .7); v.rotation.y = r0 + dr * Math.min(1, k * 3); v.position.y = Math.sin(k * 80) * .01; });
    },
    no: ([id, kieu]) => { const v = xe[id].g; engine(kieu); puff(v, kieu === 'tit' ? 2 : 6); return tween(kieu === 'tit' ? .5 : .9, (k) => { v.rotation.z = Math.sin(k * 60) * (kieu === 'tit' ? .01 : .02) * (1 - k); }); },   // @no <xe> tit|no
    cam: (a) => {   // @cam x,y,z nhin <ai|x,y,z> [giây]  ·  @cam theo <ai|xe> dx,dy,dz [giây]  ·  @cam <góc đặt sẵn trong data.goc> [giây]
      if (data.goc?.[a[0]]) {   // góc đặt sẵn; màn dọc (hẹp ngang) thì lùi máy ra tối đa 1.8×, dừng trước tường
        const [pp, , ll, giu] = data.goc[a[0]].split(/\s+/), d = num(a[1] || 0), l1 = target(ll), v = new THREE.Vector3(...xz(pp)).sub(l1), L = v.length();   // thêm "giu" cuối = không lùi
        const hf = Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect), k = giu ? 1 : Math.min(1.8, Math.max(1, .649 / Math.tan(hf)));
        ray.set(l1, v.clone().normalize()); ray.far = L * k; const h = ray.intersectObjects(scene.children, true).find((x) => x.object.isMesh && vis(x.object) && x.distance > L);
        const p1 = l1.clone().addScaledVector(v, Math.min(k, h ? (h.distance - .3) / L : k));
        cam.follow = null; const p0 = cam.p.clone(), l0 = cam.l.clone(); return tween(d, (t) => { const e = ease(t); cam.p.lerpVectors(p0, p1, e); cam.l.lerpVectors(l0, l1, e); });
      }
      if (a[0] === 'theo') { cam.follow = a[1]; cam.off = new THREE.Vector3(...xz(a[2])); const p0 = cam.p.clone(), d = num(a[3] || 0); return tween(d, (k) => { cam.k = k; cam.p0 = p0; }); }
      cam.follow = null; const p0 = cam.p.clone(), l0 = cam.l.clone(), p1 = new THREE.Vector3(...xz(a[0])), l1 = target(a[2] || '0,1,0');
      return tween(num(a[3] || 0), (k) => { const e = ease(k); cam.p.lerpVectors(p0, p1, e); cam.l.lerpVectors(l0, l1, e); });
    },
    can: ([ai, d = '0.8']) => {   // @can <ai> [giây] – máy tự tìm góc cận mặt: trước mặt, không xuyên tường, không bị đầu người khác che
      const a = actors[ai]; if (!a) throw new Error('Không có nhân vật ' + ai); const p1 = gocCan(a), l1 = a.headPos().add(new THREE.Vector3(0, -.08, 0));
      cam.follow = null; const p0 = cam.p.clone(), l0 = cam.l.clone(); return tween(num(d), (k) => { const e = ease(k); cam.p.lerpVectors(p0, p1, e); cam.l.lerpVectors(l0, l1, e); });
    },
    cho: ([d]) => tween(num(d), () => {}),   // @cho <giây>
    mau: ([m]) => { renderer.domElement.style.filter = m === 'vang' ? 'sepia(.75) saturate(1.2) brightness(1.05)' : ''; },   // @mau vang|thuong : ảnh ngả vàng (hồi tưởng)
    do: (a) => { const L = docLuu(); L.tui ??= {}; for (let i = 0; i < a.length; i += 2) L.tui[a[i]] = Math.max(0, (L.tui[a[i]] || 0) + (+a[i + 1] || 1)); luu(L); },   // @do <khoá> <số> … : thêm đồ vào túi (DO trong luu.js)
    chu: (a) => { const el = $('cTitle'), D = docLuu().dem || {}; el.textContent = a.join(' ').replace('{dem_phong}', D.phong || 0).replace('{dem_khai}', D.khai || 0); el.classList.add('on'); },   // @chu <chữ lớn giữa màn>
    toi: ([d = '1']) => tween(num(d), (k) => { $('fade').style.opacity = k; }),   // @toi [giây] – tối dần
    sang: ([d = '1']) => tween(num(d), (k) => { $('fade').style.opacity = 1 - k; }),   // @sang [giây] – sáng dần
    anh: ([k, ...ten]) => {   // @anh <khoá vùng> <tên ảnh…> – đèn hẹn giờ 3·2·1, "tách" (loé trắng), khung ảnh viền + tên đứng 2,6 giây; lưu vào Nhật ký: xh_luu.anh[khoá] = { ten, nguoi }
      const t = ten.join(' '), L = docLuu(); L.anh ??= {}; L.anh[k] = { ten: t, nguoi: Object.values(actors).filter((a) => a.root.visible).length };
      let el = $('cAnh'); if (!el) { el = document.createElement('div'); el.id = 'cAnh'; el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:40;display:flex;align-items:flex-end;justify-content:center;font:700 22px "Noto Serif","Times New Roman",Times,serif;color:#3a2a1a;transition:opacity .4s;opacity:0'; document.body.appendChild(el); }
      const dem = $('cTitle'); let lo = 0;
      return tween(auto ? .4 : 5.2, (x) => {
        const s = x * (auto ? 13 : 5.2);
        if (s < 3) { dem.textContent = '● ' + (3 - Math.floor(s)); dem.classList.add('on'); }
        else { dem.classList.remove('on'); if (!lo) { lo = 1; try { renderer.render(scene, camera); const cv = document.createElement('canvas'), w = 360, src = renderer.domElement; cv.width = w; cv.height = Math.round(w * src.height / src.width); cv.getContext('2d').drawImage(src, 0, 0, cv.width, cv.height); L.anh[k].hinh = cv.toDataURL('image/jpeg', .72); } catch (e) { /* không chụp được */ } luu(L); el.innerHTML = '<div style="position:absolute;inset:0;background:#fff;transition:opacity .5s" id="cAnhLoe"></div><div style="position:absolute;inset:3vmin;border:2.4vmin solid #f4ecd8;border-bottom-width:10vmin;box-shadow:0 0 0 100vmax #00000055"></div><div style="position:relative;margin-bottom:4vmin">' + t + '</div>'; el.style.opacity = 1; requestAnimationFrame(() => { const f = $('cAnhLoe'); if (f) f.style.opacity = 0; }); } }
        if (x >= 1) el.style.opacity = 0;
      });
    },
    nhac: (a) => {   // @nhac <kiểu> – đổi nhạc nền (buon, vui, cang, pho, lang, ban, bien, dem, tran, trum, ket); @nhac tat – tắt dần; @nhac vung – về nhạc của vùng
      import('../am-thanh.js').then((am) => { if (a[0] === 'tat') am.dungNhac(1.5); else am.nhac(a[0] === 'vung' ? (data.nhac || am.NHAC_BO[data.bo] || 'pho') : a[0], { vol: .6 }); });
    },
    sau: (a) => {   // @sau <chữ…> – dòng "Sau này" (nghiêng, góc dưới trái); @sau tat – ẩn
      let el = $('cSau'); if (!el) { el = document.createElement('div'); el.id = 'cSau'; el.style.cssText = 'position:fixed;left:4vw;right:30vw;bottom:24vh;z-index:39;pointer-events:none;font:italic 500 19px "Noto Serif","Times New Roman",Times,serif;color:#fff6e0;text-shadow:0 2px 6px #000c;transition:opacity .5s;opacity:0'; document.body.appendChild(el); }
      if (a[0] === 'tat') { el.style.opacity = 0; return; } el.textContent = a.join(' '); el.style.opacity = 1;
    },
  };
  // góc cận: thử các hướng quanh mặt (ưu tiên 3/4), tia từ mặt → máy và ngực → máy không vướng gì (trừ chính người đó)
  const ray = new THREE.Raycaster();
  const vis = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const isOf = (o, a) => { for (; o; o = o.parent) if (o === a.root) return true; return false; };
  function thong(from, to, a) {
    const d = to.clone().sub(from), L = d.length(); ray.set(from, d.normalize()); ray.far = L + .25;
    return !ray.intersectObjects(scene.children, true).some((h) => !isOf(h.object, a) && vis(h.object) && h.object.isMesh);
  }
  function gocCan(a) {
    const H = a.headPos(), f = new THREE.Vector3(0, 0, 1).applyQuaternion(a.root.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize();
    const nguc = H.clone().add(new THREE.Vector3(0, -.35, 0));
    for (const d of [1.7, 1.35, 2.2]) for (const th of [25, -25, 45, -45, 0, 65, -65, 90, -90]) {
      const v = f.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), th * Math.PI / 180), p = H.clone().addScaledVector(v, d); p.y += .12;
      const ph = new THREE.Vector3(-v.z, 0, v.x).multiplyScalar(.4);   // 2 bên mặt, để người khác không che nửa khung
      if (a.pose === 'ngoi') p.y -= .14;   // người ngồi: máy ngang mặt, không nhìn xuống vành mũ
      const sat = Object.values(actors).some((o) => o !== a && o.headPos().distanceTo(p) < .75);   // máy không sát đầu người khác
      if (!sat && [H, nguc, H.clone().add(ph), H.clone().sub(ph)].every((q) => thong(q, p, a))) return p;
    }
    return H.clone().addScaledVector(f, 1.5).add(new THREE.Vector3(0, .3, 0));
  }
  function puff(v, n) {
    const back = new THREE.Vector3(.18, .45, -.95).applyMatrix4(v.matrixWorld);
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: '#d8d8d8', transparent: true, opacity: .7 })); m.position.copy(back); scene.add(m); smokes.push({ m, t: -i * .06, v: new THREE.Vector3((Math.random() - .5) * .4, .5, -.4 - Math.random() * .4) }); }
  }

  // phân tích kịch bản. Lựa chọn viết như THOAI.md:  ▸ Chọn / - **"câu của Phong"** ⟨cờ: x⟩ QM +2 TT Khải +1 / (thoại, lệnh của nhánh) / ▸ Hết
  const top = []; let steps = top, chon = null;
  data.kich.split('\n').forEach((raw, i) => {
    let s = raw.trim(); if (!s || s.startsWith('#') || s.startsWith('*(') || s === '---') return;
    // dòng có điều kiện: "?bugi …" chỉ chạy khi có bugi trong túi / cờ bugi; "?!bugi …" khi không có
    const dk = s.match(/^\?(!?)([\w>=-]+)\s+/); let neu = null; if (dk) { neu = { k: dk[2], khong: !!dk[1] }; s = s.slice(dk[0].length); }
    const truocN = steps.length; parse1(s, i); if (neu && steps.length > truocN) steps[steps.length - 1].neu = neu;
  });
  function parse1(s, i) {
    if (/^▸\s*(Chọn|Hỏi)/.test(s)) { if (chon) throw new Error(`dòng ${i + 1}: ▸ Chọn lồng nhau`); chon = { chon: [], line: i + 1, hoi: /Hỏi/.test(s) }; top.push(chon); return; }   // ▸ Hỏi: hỏi lần lượt mọi câu (câu đã hỏi gạch đi; câu cuối là câu chốt – chọn là thôi hỏi)
    if (/^▸\s*Hết/.test(s)) { if (!chon) throw new Error(`dòng ${i + 1}: ▸ Hết thừa`); if (chon.chon.length < 2) throw new Error(`dòng ${chon.line}: cần ít nhất 2 lựa chọn`); chon = null; steps = top; return; }
    if (s.startsWith('- ')) { if (!chon) throw new Error(`dòng ${i + 1}: "- " ngoài ▸ Chọn`); const o = hieuChon(s.slice(2)); chon.chon.push(o); steps = o.steps; return; }
    if (s.startsWith('>')) {
      const m = s.match(/^>\s*\*\*(.+?)\*\*\s*(?:\*\((.*?)\)\*)?\s*:?\s*(.*)$/); if (!m) throw new Error(`dòng ${i + 1}: thoại sai dạng`);
      const name = m[1].replace(/:$/, '').trim(), id = byName[name] || name; const giua = [], line = m[3].replace(/\s*\*\(([^)]*)\)\*\s*/g, (_, x) => { giua.push(x); return ' '; }).trim();   // lời dựng cảnh giữa câu *(…)* → lên dòng chú thích cạnh tên
      steps.push({ talk: { id, name, cu: [m[2], ...giua].filter(Boolean).join(' · ') || undefined, line }, line: i + 1 }); return;
    }
    if (s.startsWith('@')) { let p = s.slice(1).trim(), par = false; if (p.endsWith('&')) { par = true; p = p.slice(0, -1).trim(); } const [c, ...a] = p.match(/"[^"]*"|\S+/g).map((x) => x.replace(/^"|"$/g, '')); if (!LENH[c]) throw new Error(`dòng ${i + 1}: không có lệnh @${c}`); steps.push({ c, a, par, line: i + 1 }); return; }
    throw new Error(`dòng ${i + 1}: không hiểu "${s.slice(0, 30)}"`);
  }
  if (chon) throw new Error(`dòng ${chon.line}: ▸ Chọn thiếu ▸ Hết`);

  // vòng lặp vẽ
  let last = performance.now(), speed = auto ? 6 : 1, stop = false;
  const tick = (now) => {
    if (stop) return; requestAnimationFrame(tick);
    if (!auto) doKhung(now);
    const dt = Math.min(.05, (now - last) / 1000) * speed; last = now;
    set.tick?.(dt, now / 1000, camera);   // bộ cảnh có vật chuyển động (quạt, rèm, mèo, xe qua ngõ…)
    for (let i = tw.length - 1; i >= 0; i--) { const t = tw[i]; t.t += dt; const k = Math.min(1, t.t / t.d); t.fn(k); if (k >= 1) { tw.splice(i, 1); t.done?.(); t.res(); } }
    if (skyTo && skyD) { skyT += dt; const k = Math.min(1, skyT / skyD); const c = new THREE.Color(skyFrom.bg).lerp(new THREE.Color(skyTo.bg), k); Object.assign(sky, { bg: '#' + c.getHexString(), fog: [skyFrom.fog[0] + (skyTo.fog[0] - skyFrom.fog[0]) * k, skyFrom.fog[1] + (skyTo.fog[1] - skyFrom.fog[1]) * k], hemi: skyFrom.hemi + (skyTo.hemi - skyFrom.hemi) * k, sun: skyFrom.sun + (skyTo.sun - skyFrom.sun) * k, sunC: skyTo.sunC }); applySky(sky); if (k >= 1) skyTo = null; }
    for (const a of Object.values(actors)) a.update(dt);
    for (let i = smokes.length - 1; i >= 0; i--) { const s = smokes[i]; s.t += dt; if (s.t < 0) continue; s.m.position.addScaledVector(s.v, dt); s.m.scale.setScalar(1 + s.t * 3); s.m.material.opacity = Math.max(0, .7 - s.t * .7); if (s.t > 1) { scene.remove(s.m); smokes.splice(i, 1); } }
    if (cam.follow) { const tp = target(cam.follow), want = tp.clone().add(cam.off); cam.p.lerp(want, cam.k < 1 ? ease(cam.k) * .2 + .02 : 1 - Math.exp(-dt * 4)); cam.l.lerp(tp, 1 - Math.exp(-dt * 6)); }
    camera.position.copy(cam.p); camera.lookAt(cam.l);
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);

  // ai nói thì gật/đưa tay và nhìn người vừa nói trước đó; người gần đó quay đầu nhìn người nói. Giọng không có hình (TV…) → mọi người nhìn thẳng.
  let truoc = null;
  function noiVoi(a) {
    const all = Object.values(actors);
    if (!a) { for (const o of all) o.nhin = null; return; }
    const pa = a.root.getWorldPosition(new THREE.Vector3()), gan = (o) => o !== a && o.root.getWorldPosition(new THREE.Vector3()).distanceTo(pa) < 4.5;
    for (const o of all) o.nhin = gan(o) ? a : null;
    let nghe = truoc && truoc !== a && gan(truoc) ? truoc : null;
    if (!nghe) nghe = all.filter(gan).sort((x, y) => x.root.position.distanceTo(pa) - y.root.position.distanceTo(pa))[0] || null;
    a.nhin = nghe; a.noi = 1.4; truoc = a;
  }

  // chạy từng bước
  const dem = (L) => L.reduce((n, s) => n + 1 + (s.chon ? (s.hoi ? s.chon.reduce((a, o) => a + 1 + dem(o.steps), 0) : Math.max(...s.chon.map((o) => dem(o.steps)))) : 0), 0);
  const st = { i: 0, n: dem(top), done: false, skipped: false, chon: [] };
  window.__xh = { canh: st, camera, scene, actors };   // móc cho bot / ảnh thử
  $('skip').onclick = () => { st.skipped = true; ui.cancel(); chonUI.cancel(); };
  const chonUI = choiceUI(auto);
  async function run(list) {
    for (const s of list) {
      if (st.skipped) return;
      st.i++;
      if (s.neu && dieuKien(s.neu.k) === s.neu.khong) continue;
      if (s.hoi) {   // hỏi hết: mỗi lượt chọn một câu chưa hỏi, tới khi hết câu
        const con = s.chon.map((_, k) => k), chot = s.chon.length - 1; s.daGhi = 1;   // câu cuối = câu chốt: luôn có, chọn là thôi hỏi
        while (con.length && !st.skipped) {
          const k = await chonUI.ask(con.map((j) => s.chon[j].text)); if (st.skipped && k < 0) break; const j = con.splice(Math.max(0, k), 1)[0], o = s.chon[j]; if (j === chot) con.length = 0;
          st.chon.push(j); ghiLuu(o); o.daGhi = 1;
          const P = actors.phong; if (!/^\(/.test(o.text)) { noiVoi(P); await ui.say({ id: 'phong', name: P?.name || 'Phong', line: o.text }, P?.color || '#c8141d'); }
          await run(o.steps);
        }
        if (st.skipped) for (const o of s.chon) if (!o.daGhi) { ghiLuu(o); o.daGhi = 1; }
        continue;
      }
      if (s.chon) {   // bỏ qua cảnh ở chỗ chọn → lấy lựa chọn 1
        const k = await chonUI.ask(s.chon.map((o) => o.text)); if (st.skipped && k < 0) return; const o = s.chon[Math.max(0, k)];
        st.chon.push(k); s.daGhi = 1; ghiLuu(o);
        const P = actors.phong; if (!/^\(/.test(o.text)) { noiVoi(P); await ui.say({ id: 'phong', name: P?.name || 'Phong', line: o.text }, P?.color || '#c8141d'); }   // lựa chọn viết trong ngoặc = hành động, Phong không nói
        await run(o.steps); continue;
      }
      if (s.talk && /\{vx_phut\}/.test(s.talk.line)) s.talk = { ...s.talk, line: s.talk.line.replace('{vx_phut}', Math.max(0, Math.round(docLuu().vx ?? 12))) };   // phút lạnh còn lại của thùng vắc-xin
      if (s.talk && /\{dem_/.test(s.talk.line)) { const D = docLuu().dem || {}, p = D.phong || 0, k = D.khai || 0; s.talk = { ...s.talk, line: s.talk.line.replace('{dem_phong}', p).replace('{dem_khai}', k).replace('{dem_chenh}', Math.abs(p - k)) }; }
      if (s.talk) { const a = actors[s.talk.id]; noiVoi(a); if (a && s.talk.cu && /cười/.test(s.talk.cu) && a.pose === 'dung') a.pose = 'cuoi'; await ui.say(s.talk, a?.color || '#5a5048'); if (a && a.pose === 'cuoi') a.pose = 'dung'; continue; }
      const p = LENH[s.c](s.a); if (!s.par && p) await p;
    }
  }
  await run(top);
  // bỏ qua cảnh: lựa chọn chưa tới vẫn ghi lựa chọn 1 (cờ không bị thiếu)
  if (st.skipped) { const con = (L) => L.forEach((s) => { if (s.chon && !s.daGhi) { if (s.hoi) for (const o of s.chon) { ghiLuu(o); con(o.steps); } else { ghiLuu(s.chon[0]); con(s.chon[0].steps); } } }); con(top); }
  ui.hide(); st.done = true;
  return { stop: () => { stop = true; } };
}

/* điều kiện dòng ?k: cờ / đồ trong túi; qm>=N (Quý mến tổng); dem_phong · dem_khai · dem_hoa (bảng đếm cả game, đã cộng cú Song Sơn cho cả hai) */
export function dieuKien(k, L = docLuu()) {
  const q = k.match(/^qm>=(\d+)$/); if (q) return (L.qm || 0) >= +q[1];
  if (/^dem_(phong|khai|hoa)$/.test(k)) { const p = L.dem?.phong || 0, kh = L.dem?.khai || 0; return k === 'dem_phong' ? p > kh : k === 'dem_khai' ? kh > p : p === kh; }
  return !!(L.tui?.[k] || L.co?.[k]);
}
/* ---------- lựa chọn: cờ cốt truyện + Quý mến vùng (QM) + thân thiết (TT) lưu ở localStorage 'xh_luu' ---------- */
export function hieuChon(s) {
  const co = [...s.matchAll(/⟨cờ:\s*([\w-]+)\s*⟩/g)].map((m) => m[1]), qm = +(s.match(/QM\s*([+-]\d+)/) || [0, 0])[1];
  const tt = Object.fromEntries([...s.matchAll(/TT\s+(\S+)\s*([+-]\d+)/g)].map((m) => [m[1], +m[2]]));
  const text = s.replace(/⟨[^⟩]*⟩/g, '').replace(/QM\s*[+-]\d+/g, '').replace(/TT\s+\S+\s*[+-]\d+/g, '').replace(/\*\*/g, '').trim().replace(/^"(.*)"$/, '$1').trim();
  return { text, co, qm, tt, steps: [] };
}
export function ghiLuu(o) {
  const L = docLuu(); L.co ??= {}; L.tt ??= {}; L.qm = (L.qm || 0) + o.qm;
  for (const c of o.co) L.co[c] = 1;
  for (const [k, v] of Object.entries(o.tt)) L.tt[k] = (L.tt[k] || 0) + v;
  luu(L);
  const b = []; if (o.qm) b.push(`Quý mến vùng ${o.qm > 0 ? '+' : ''}${o.qm}`); for (const [k, v] of Object.entries(o.tt)) b.push(`Thân thiết ${k} ${v > 0 ? '+' : ''}${v}`);
  if (o.co.length) b.push('Ai đó sẽ nhớ điều này…');
  const el = $('chonBao'); if (el && b.length) { el.textContent = b.join(' · '); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
}
export function choiceUI(auto) {
  const box = $('chon'); let done = null;
  const pick = new URLSearchParams(location.search).get('chon');   // ?chon=2 – bot chọn câu thứ 2
  return {
    ask(opts) {
      if (auto) return Promise.resolve(Math.min(opts.length, +pick || 1) - 1);
      box.innerHTML = ''; box.classList.remove('hide');
      return new Promise((res) => {
        done = (k) => { box.classList.add('hide'); done = null; res(k); };
        opts.forEach((t, k) => { const b = document.createElement('button'); b.innerHTML = `<b>${k + 1}</b> ${t}`; b.onclick = (e) => { e.stopPropagation(); done(k); }; box.appendChild(b); });
        const key = (e) => { const n = +e.key; if (n >= 1 && n <= opts.length && done) { removeEventListener('keydown', key); done(n - 1); } }; addEventListener('keydown', key);
      });
    },
    cancel() { done?.(-1); },
  };
}

/* ---------- hộp thoại: dải dưới + mặt tròn, chữ chạy dần ---------- */
export function dialogUI(auto) {
  const box = $('dlg'); let next = null, full = null;
  // tiếp thoại: Space / Enter / bấm chuột (J bỏ – trùng đấm, nhật ký). Đang thoại hoặc đang chọn: chặn mọi phím khác (đi, đánh, menu) để khỏi bấm nhầm
  const mo = () => !box.classList.contains('hide') || !$('chon')?.classList.contains('hide');
  addEventListener('keydown', (e) => { if (mo() && !['Space', 'Enter', 'Escape'].includes(e.code) && !/^(Digit|Numpad)[1-9]$/.test(e.code)) { e.stopImmediatePropagation(); e.preventDefault(); } else if (mo() && e.code === 'Space') e.preventDefault(); }, true);
  const adv = (e) => { if (e.type === 'keydown' && (!['Space', 'Enter'].includes(e.code) || e.repeat)) return; if (e.target?.id === 'skip') return; if (full) full(); else if (next) next(); };
  addEventListener('keydown', adv); $('dlg').addEventListener('pointerdown', adv); $('c').addEventListener('pointerdown', adv);
  return {
    say({ name, cu, line }, color) {
      box.classList.remove('hide'); $('dFace').textContent = name[0]; $('dFace').style.background = color; $('dName').textContent = name; $('dCu').textContent = cu ? `(${cu})` : '';
      const t = $('dText'); t.textContent = ''; let i = 0;
      return new Promise((res) => {
        const timer = setInterval(() => { i += 2; t.textContent = line.slice(0, i); if (i >= line.length) { clearInterval(timer); full = null; if (auto) setTimeout(() => { box.classList.add('hide'); res(); }, 150); } }, 30);
        full = () => { clearInterval(timer); t.textContent = line; full = null; };
        next = () => { next = null; box.classList.add('hide'); res(); };
        this._cancel = () => { clearInterval(timer); res(); };
      });
    },
    cancel() { this._cancel?.(); },
    hide() { box.classList.add('hide'); },
  };
}
