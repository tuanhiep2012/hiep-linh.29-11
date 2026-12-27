/* Bá Vương Xuyên Hè – bản thử đánh nhau + chiêu đôi. Vòng lặp chính, điều khiển, đợt lính, camera. */
import { mucQ, datQ, dprQ, tuHa } from './do-hoa.js';
import { getAC, amOut, nhac, dungNhac, chuong, nutAm, khiBam } from './am-thanh.js';
import { nutVePho, tui, dungDo, docLuu, coChieu, ghiLuu as ghiLuu2, tuPho } from './luu.js';
import { dialogUI, choiceUI, ghiLuu as ghiChon } from './canh/play.js';
import * as THREE from 'three';
import { HEROES, TIERS, MOVES, linhLook, danLook } from './data.js';
import { NOI, DICH, DUA } from './thoai-tran.js';
import { TRAN, MAC_DINH } from './tran/index.js';
import { Fighter, angDiff } from './fighter.js';
import { combatAPI } from './combat.js';
import { aiEnemy, aiCrowd, aiCho, aiDoiThu, aiXem, dirTo } from './ai.js';
import { aiMate, COMBO, LENH, LENH_VONG, datLenh, keoDay, CUU_GIAY } from './dong-doi.js';
import { makeUI, makeTouch } from './ui.js';
import { buildWorld } from './world.js';

const $ = (id) => document.getElementById(id);
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: mucQ() > 0, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, .1, 120);
const G = { scene, camera, fighters: [], mates: [], time: 0, stats: null, state: 'menu', zoom: 1, q: 1 };
const tranId = new URLSearchParams(location.search).get('tran') || MAC_DINH;
const T = G.tran = (await (TRAN[tranId] || TRAN[MAC_DINH])()).default;
G.world = buildWorld(scene, T);
if (T.moTa) $('moTa').innerHTML = T.moTa;
/* thua đi thua lại (L.thua[trận], ghi khi thua, xoá khi thắng): từ lần 1 hiện mẹo trùm (TIERS.*.meo); từ lần 2 trùm hụt 10% máu mỗi lần thua thêm, tối đa 30% */
const THUA = /[?&]auto=1/.test(location.search) ? 0 : docLuu().thua?.[tranId] || 0, GIAM_TRUM = THUA >= 2 ? Math.min(.3, .1 * (THUA - 1)) : 0;
{ const meo = [...new Set(JSON.stringify(T.dot || T.dots || T).match(/"[a-z]+"/g) || [])].map((k) => TIERS[k.slice(1, -1)]?.meo).filter(Boolean)[0];
  if (THUA && meo) $('moTa').innerHTML += `<div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:#ffcf4a22;border:1px solid #ffcf4a88;text-align:left"><b>💡 Khoa (thua ${THUA} lần):</b> ${meo}${GIAM_TRUM ? `<br><b>Đoàn đã quen cách đánh:</b> trùm còn ${Math.round(100 - GIAM_TRUM * 100)}% máu.` : ''}</div>`; }
combatAPI(G);
const ui = makeUI(G);
Object.assign(G, { pop: ui.pop, banner: ui.banner });

/* ---------- đồ hoạ ---------- */
function setQ(q) {
  G.q = q; datQ(q); renderer.xhQ = q;
  renderer.setPixelRatio(dprQ(q));
  renderer.shadowMap.enabled = q === 2; G.world.sun.castShadow = q === 2;
  scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
  document.querySelectorAll('[data-q]').forEach((b) => b.classList.toggle('on', +b.dataset.q === q));
}
function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
document.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => setQ(+b.dataset.q)));
setQ(mucQ());

/* ---------- âm thanh: tiếng đấm / đá tổng hợp ---------- */
let AC = null;
function sfx(kind, amt = 8) {
  if (!AC) return; const t = AC.currentTime;
  const P = { punch: [160, .08, .5], kick: [90, .12, .6], block: [900, .04, .25], perfect: [1400, .12, .35], wall: [60, .2, .8], land: [70, .15, .6], crash: [45, .5, .9], creak: [300, .25, .2], grab: [220, .05, .2], throw: [180, .1, .3], 'nộ': [120, .5, .5], cut: [500, .3, .4] }[kind] || [200, .06, .3];
  const len = Math.ceil(AC.sampleRate * P[1]), buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) { const k = 1 - i / len; d[i] = (Math.random() * 2 - 1) * k * k * .6 + Math.sin(i / AC.sampleRate * P[0] * 6.28 * (1 + k)) * k * .6; }
  const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf; g.gain.value = P[2] * Math.min(1.3, .6 + amt / 30) * .5; s.connect(g).connect(amOut()); s.start(t);
}
G.sfx = sfx;

/* ---------- lời thoại trong trận: tối đa 1 câu / 6 giây ---------- */
let sayT = -99;
// câu theo tình huống ở src/thoai-tran.js (đoàn: NOI[khoá], địch: DICH[bậc] / DICH[khoá]); bốc ngẫu nhiên, không lặp câu vừa nói; thiếu thì HEROES.lines
const vuaNoi = {};
const boc = (ds, id) => { if (!ds?.length) return null; let i = Math.floor(Math.random() * ds.length); if (ds.length > 1 && i === vuaNoi[id]) i = (i + 1) % ds.length; vuaNoi[id] = i; return ds[i]; };
G.say = (f, key, cd = 6) => {
  if (!f || (G.time < duaKhoa && key !== 'thang')) return;   // đang đùa (DUA): không chen câu khác
  const dich = f.side === 'dich' ? DICH[f.tier] || DICH[f.key] : null, nguon = dich || NOI[f.key];
  const line = boc(nguon?.[key], (f.tier || f.key) + key) || (dich || f.tier ? null : HEROES[f.key]?.lines?.[key]); if (!line) return;
  if (cd && G.time - sayT < Math.max(5, cd)) return; sayT = G.time; ui.sub(f.name, line);
};
const songTa = () => [G.phong, ...G.mates].filter((f) => f && f.hp > 0 && !f.guc);
const motBan = (truPhong) => { const l = songTa().filter((f) => !truPhong || f !== G.phong); return l[Math.floor(Math.random() * l.length)]; };
// đùa giữa hội bạn (DUA) lúc ngớt địch: ≤ 2 địch còn đứng, hoặc Đại vừa được kéo dậy; mỗi cặp 1 lần / trận
let duaT = 0, duaKhoa = 0; const duaXong = new Set();
function duaTick() {
  if (ended || G.state !== 'play' || G.time - sayT < 4 || G.time - duaT < 16) return;
  const ta = new Set(songTa().map((f) => f.key)), conDich = G.fighters.filter((o) => o.side === 'dich' && o.hp > 0 && o.alive).length;
  const dai = G.mates.find((m) => m.key === 'dai'), vuaDay = dai && G.time - (dai.dayT || -99) < 6;
  const d = DUA.find((o, i) => !duaXong.has(i) && ta.has(o[0]) && ta.has(o[2]) && (o[5] ? ta.has(o[5][0]) : 1)
    && (o[4] === 'dayDai' ? vuaDay : o[4] === 'cuoi' ? wave === T.dot.length - 1 && conDich <= 3 : conDich <= 2 && wave >= 0));
  if (!d) return;
  duaXong.add(DUA.indexOf(d)); duaT = G.time; sayT = G.time + 6; duaKhoa = G.time + (d[5] ? 7.6 : 5);
  const ten = (k) => HEROES[k]?.n || k;
  ui.sub(ten(d[0]), d[1]); setTimeout(() => ui.sub(ten(d[2]), d[3]), 2600); if (d[5]) setTimeout(() => ui.sub(ten(d[5][0]), d[5][1]), 5200);
}
G.duaTick = duaTick;
let shakeA = 0; G.shake = (a) => { shakeA = Math.max(shakeA, a); };
// bao xi măng trùm quăng: bay vòng cung 1,2 giây tới chỗ Phong đứng; trúng ai trong 1,15 m thì ngã
const baos = [];
function nemBao(f) {
  const P = G.phong, x = P.pos.x, z = P.pos.z;
  const vong = new THREE.Mesh(new THREE.RingGeometry(.85, 1.15, 28), new THREE.MeshBasicMaterial({ color: '#ff3a2a', transparent: true, opacity: .6, side: THREE.DoubleSide, depthWrite: false }));
  vong.rotation.x = -Math.PI / 2; vong.position.set(x, .03, z); scene.add(vong);
  const bao = new THREE.Mesh(new THREE.BoxGeometry(.6, .32, .42), new THREE.MeshStandardMaterial({ color: '#cfc8bb', roughness: 1 })); scene.add(bao);
  f.faceTo(P); f.set('atk'); f.mk = 'e'; f.move = MOVES.e; f.windT = .2; f.hitSet.clear(); G.pop(f, 'BAO XI MĂNG!', 'big');
  baos.push({ f, vong, bao, x, z, x0: f.pos.x, z0: f.pos.z, t: 0, T: 1.2 });
}
const wobs = []; G.wobble = (o) => wobs.push({ o, t: 0, r: o.rotation.z });

/* ---------- dựng người ---------- */
function hero(key, role, x, z) {
  const H = HEROES[key];
  const f = new Fighter({ key, name: H.n, side: 'ta', role, st: H.st, look: H.look, color: H.face, combo: H.combo });
  f.pos.set(x, 0, z); f.face = Math.PI / 2; scene.add(f.root); G.fighters.push(f); return f;
}
let rngS = 1; const rnd = () => ((rngS = (rngS * 16807) % 2147483647) / 2147483647);
function enemy(tier, x, z) {
  const T = TIERS[tier], P = HEROES.phong.st;
  const f = new Fighter({ tier, name: T.n, trum: !!T.heavy, tt: T, side: 'dich', role: 'enemy', look: linhLook(tier, rnd), wind: T.wind, st: [Math.round(P[0] * T.hp * (T.heavy ? 1 - GIAM_TRUM : 1)), P[1] * T.luc, T.toc, T.li] });
  f.blockP = T.block; f.pos.set(x, 0, z); f.face = -Math.PI / 2; scene.add(f.root); G.fighters.push(f); return f;
}
function crowd(i, x, z) {
  const T = TIERS.dan, P = HEROES.phong.st;
  const f = new Fighter({ name: 'Dân phố', side: 'ta', role: 'crowd', look: danLook(i), wind: T.wind, st: [Math.round(P[0] * T.hp), P[1] * T.luc, T.toc, T.li] });
  f.home = { x, z }; f.pos.set(x, 0, z); f.face = Math.PI / 2; scene.add(f.root); G.fighters.push(f); return f;
}

// người đi chợ chạy qua sân (T.cho: { moi: giây giữa 2 người, cung: tối đa cùng lúc, tong, duong: [[[x,z],…],…] })
let choT = 0, choN = 0;
function nguoiCho() {
  const C = T.cho, du = C.duong[choN % C.duong.length], Ti = TIERS.cho, P = HEROES.phong.st;
  const f = new Fighter({ tier: 'cho', name: Ti.n, side: 'dan', role: 'cho', look: danLook(choN + 1), wind: Ti.wind, st: [Math.round(P[0] * Ti.hp), P[1] * Ti.luc, Ti.toc, Ti.li] });
  f.duong = du.slice(1); f.wi = 0; f.pos.set(du[0][0], 0, du[0][1]); scene.add(f.root); G.fighters.push(f); choN++;
}
// đèn flash máy ảnh (tài của Mai, chiêu Khoảnh Khắc)
const flash = new THREE.PointLight('#ffffff', 0, 12); scene.add(flash); let flashT = 0;
G.chop = (f) => { flash.position.set(f.pos.x, 1.6, f.pos.z); flashT = .25; };

// đối thủ tay đôi (nhân vật trong HEROES đánh phe địch) và người đứng xem
function doiThu(key, x, z, cach = 'that') {
  const H = HEROES[key];
  const f = new Fighter({ key, name: H.n, side: 'dich', role: 'enemy', st: H.st, look: H.look, color: H.face, wind: .45 });
  f.doiThu = true; f.cach = cach; f.lucGoc = f.luc; f.pos.set(x, 0, z); f.face = -Math.PI / 2; scene.add(f.root); G.fighters.push(f); return f;
}
function npc(key, x, z, deg = 0) {   // nhân vật đứng trong trận, không đánh (vd. Quân nép tường)
  const H = HEROES[key], f = new Fighter({ key, name: H.n, side: 'dan', role: 'xem', look: H.look, color: H.face, st: [60, 1, 8, 5] });
  f.nep = !TIERS[key]; f.pos.set(x, 0, z);   // người sẽ vào trận (Tèo, Cường Mập) thì đứng khoanh tay xem, không nép f.face = deg * Math.PI / 180; scene.add(f.root); G.fighters.push(f); return f;
}
// thùng hàng bị giật (T.giatHang): tên đầu tiên của đợt 1 ôm thùng chạy về T.giatHang.thoat
const thungMat = new THREE.MeshStandardMaterial({ color: '#b8864a', roughness: .8 });
function omThung(f) {
  f.omHang = true; f.thoat = T.giatHang.thoat;
  const b = f.thung = new THREE.Mesh(new THREE.BoxGeometry(.42, .32, .34), thungMat); b.position.set(0, .95, .32); f.root.add(b);
}
G.giuHang = (f) => {
  f.omHang = false; G.stats.hang = 'giu'; const b = f.thung; if (b) { f.root.remove(b); b.position.set(f.pos.x, .16, f.pos.z); scene.add(b); G.thungRoi = b; }
  G.pop(f, 'GIỮ ĐƯỢC HÀNG!', 'ay'); G.sfx('perfect');
};
G.matHang = () => { G.stats.hang = 'mat'; ui.banner('MẤT HÀNG – NÓ CHẠY THOÁT!', '#ff6a5a'); };

function nguoiXem(i, x, z) {
  const f = new Fighter({ name: 'Sinh viên', side: 'dan', role: 'xem', look: danLook(i), st: [30, 1, 6, 4] });
  f.pos.set(x, 0, z); f.face = z > 0 ? Math.PI : 0; f.aiT = Math.random() * 2; scene.add(f.root); G.fighters.push(f); return f;
}
// hướng dẫn từng bước (T.huongDan): G.hdSu(k) khi người chơi làm đúng việc của bước
function hdBuoc(i) {
  const H = G.hd; H.buoc = i; H.dem = 0; const b = T.huongDan[i], that = b.k === 'that';
  for (const f of G.fighters) if (f.doiThu) { f.cach = b.khai; f.luc = that ? f.lucGoc : f.lucGoc * .35; f.hpSan = that ? 0 : f.maxhp * .5; if (f.state === 'block' && b.khai !== 'thu') f.set('idle'); }
  G.phong.hpSan = that ? 0 : 1;
  if (b.noi) ui.sub(T.doiThu?.[0] ? HEROES[T.doiThu[0][0]].n : '', b.noi);
  ui.hd(b, 0, that);
}
G.hdSu = (k) => {
  const H = G.hd; if (!H || G.state !== 'play') return; const b = T.huongDan[H.buoc]; if (b.k !== k || !b.can) return;
  H.dem++; ui.hd(b, H.dem);
  if (H.dem >= b.can && b.xong) { G.pop(G.phong, 'ĐƯỢC!', 'ay'); G.hdXong = true; for (const f of G.fighters) if (f.doiThu) f.cach = 'dung'; return; }   // bước cuối có xong: true → thắng luôn (trận học chiêu)
  if (H.dem >= b.can) { G.pop(G.phong, 'ĐƯỢC!', 'ay'); setTimeout(() => G.hd === H && H.buoc < T.huongDan.length - 1 && hdBuoc(H.buoc + 1), 700); }
};
G.hdBo = () => { if (G.hd) hdBuoc(T.huongDan.length - 1); };

/* ---------- trận ---------- */
let wave = -1, waveT = 0, endT = 0, ended = false;
/* ---------- trận giữ (đại chiến): T.gio = giây phải giữ (T.gioCo: { cờ: ±giây }); hết giờ = thắng. Đợt kế tới khi còn ≤ T.dotCon địch hoặc đợt đã quá dot.giay giây;
   hết đợt mà còn giờ thì cứ ra T.lap. T.giu = { diem: [[x, z, tên]…], ben, r, tru }: địch đứng trong vòng r của 1 điểm đông hơn phe mình → trừ độ bền; về 0 = thua.
   T.tran = trần số người cùng lúc trên sân (người dư xếp hàng, ra dần khi có người gục). Đợt có vien: [[khoá, số | [[qm, số]…], x, z]] = viện binh giữ chỗ (không vào thanh đồng đội). */
let gioCon = 0, dotT = 0, hang = [], hangT = 0, ben = 0, giuM = [], gioEl = null;
function thangTran() {
  if (T.lua && G.ket > 50) ghiChon({ co: [T.lua.co || 'ket_chay_nhieu'], qm: 0, tt: {} });
  ended = true; $('boss')?.classList.add('hide'); ui.banner(T.ket.thang, '#ffcf4a'); for (const f of G.fighters) if (f.side === 'ta' && f.hp > 0) f.set('cheer'); setTimeout(() => G.say(motBan(G.mates.some((m) => m.hp > 0)), 'thang', 0), 900);
  for (const f of G.fighters) if (f.side === 'dich' && f.hp > 0) { f.hp = 0; f.set('down'); }
  setTimeout(async () => { const ls = [...(G.stats.hang === 'mat' ? T.thoai?.sau?.matHang || [] : []), ...(T.thoai?.sau?.thang || [])]; await tuHop(ls); await thoai(ls); finish(true); }, 1800);
}
function datGiu() {
  for (const m of giuM) scene.remove(m); giuM = [];
  if (T.gio) { const co = docLuu().co || {}, g = +new URLSearchParams(location.search).get('gio'); gioCon = (g || T.gio) + Object.entries(T.gioCo || {}).reduce((a, [c, d]) => a + (co[c] ? d : 0), 0); }
  ben = T.giu?.ben || 0; dotT = 0; hang = []; G.ket = 0; G.ketDung = false; G.mocDa = new Set();
  if (!gioEl && (T.gio || T.giu || T.lua)) { gioEl = document.createElement('div'); gioEl.id = 'tGio'; gioEl.style.cssText = 'position:fixed;top:10px;right:12px;z-index:30;background:rgba(10,12,20,.72);color:#f2ede0;padding:6px 12px;border-radius:10px;font:600 15px system-ui;pointer-events:none'; document.body.appendChild(gioEl); }
  for (const [x, z] of T.giu?.diem || []) { const m = new THREE.Mesh(new THREE.RingGeometry((T.giu.r || 3) - .18, T.giu.r || 3, 40), new THREE.MeshBasicMaterial({ color: '#7ad8ff', transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, .04, z); scene.add(m); giuM.push(m); }
}
function soVien(n) { if (!Array.isArray(n)) return n; const qm = docLuu().qm || 0; return (n.find(([q]) => qm >= q) || n.at(-1))[1]; }
function tickGiu(dt) {
  if (T.gio && !ended) { gioCon -= dt; if (gioCon <= 0) { gioCon = 0; thangTran(); } }
  if (T.giu && !ended) {
    const R = T.giu.r || 3; let mat = 0;
    T.giu.diem.forEach(([x, z], i) => {
      const n = (s) => G.fighters.filter((f) => f.side === s && f.hp > 0 && f.state !== 'down' && f.role !== 'xem' && Math.hypot(f.pos.x - x, f.pos.z - z) < R).length, d = n('dich'), t = n('ta'), thua = d > 0 && t === 0;   // điểm bị chiếm: có địch mà không còn ai phe mình trong vòng
      if (thua) { ben -= dt * (T.giu.tru || .5) * Math.min(d, 3); mat++; } giuM[i]?.material.color.set(thua ? '#ff5a4a' : d ? '#ffcf4a' : '#7ad8ff');
    });
    if (T.giu.noi30 && ben < 30 && !G.mocDa.has('ben30')) { G.mocDa.add('ben30'); T.giu.noi30.forEach(([a, c], k) => setTimeout(() => ui.sub(T.thoai?.ten?.[a] || HEROES[a]?.n || a, c), k * 2600)); }
    if (ben <= 0) { ben = 0; if (T.giu.khongThua) { const k = T.giu.khongThua; ghiChon({ co: [k.co], qm: 0, tt: {} }); if (k.noi) ui.sub(...k.noi); G.stats.vo = 1; thangTran(); } else G.lose(); }
    G.stats.ben = Math.round(ben);
  }
  if (T.lua && !ended && !G.ketDung) {   // thanh Két: trùm (bậc T.lua.ai) đứng trong vòng r quanh thùng lửa → két cháy dần
    const b = G.fighters.find((f) => f.tier === T.lua.ai && f.hp > 0); if (b && Math.hypot(b.pos.x - T.lua.x, b.pos.z - T.lua.z) < (T.lua.r || 3)) G.ket = Math.min(100, G.ket + dt * (T.lua.toc || 4));
    if (G.ket > 50 && !G.mocDa.has('ket50')) { G.mocDa.add('ket50'); if (T.lua.noi) ui.sub(...T.lua.noi); }
    G.stats.ket = Math.round(G.ket);
  }
  for (const [i, m] of (T.moc || []).entries()) {   // mốc máu: { ai: bậc, hp: .5, noi: [[ai, câu]…] } – thoại chạy nền khi trùm còn ≤ hp
    if (G.mocDa.has(i)) continue; const b = G.fighters.find((f) => f.tier === m.ai && f.side === 'dich'); if (!b || b.hp > b.maxhp * m.hp) continue;
    G.mocDa.add(i); m.noi.forEach(([a, c], k) => setTimeout(() => ui.sub(T.thoai?.ten?.[a] || HEROES[a]?.n || a, c), k * 2600));
  }
  if (gioEl) { const m = Math.floor(gioCon / 60), sg = String(Math.floor(gioCon % 60)).padStart(2, '0'); gioEl.innerHTML = (T.gio ? `⏱ ${T.giuChu || 'Giữ tới khi có người đến'}: <b>${m}:${sg}</b>` : '') + (T.lua ? `🔥 Két cháy <b style="color:${G.ket > 50 ? '#ff6a5a' : '#ffcf4a'}">${Math.round(G.ket)}%</b>${G.ketDung ? ' (Long giữ)' : ''} ` : '') + (T.giu ? ` · ${T.giu.ten ? '🚪 ' + T.giu.ten : '🏠 Độ bền'} <b style="color:${ben < 30 ? '#ff6a5a' : '#ffcf4a'}">${Math.round(ben)}</b>` : ''); }
  if (hang.length && (hangT -= dt) <= 0) { hangT = .3; const song = G.fighters.filter((f) => f.hp > 0 && f.state !== 'out').length; if (song < T.tran) { const [t, x, z] = hang.shift(); enemy(t, x, z).invul = .8; } }
}

function reset() {
  for (const f of G.fighters) scene.remove(f.root);
  G.fighters = []; G.time = 0; rngS = 7; wave = -1; waveT = 0; endT = 0; ended = false; sayT = -99;
  G.stats = { kos: {}, maxCombo: 0, combos: 0, t0: 0 };
  G.ketThuc = null; G.slowDich = 0; G.gioT = 0; G.anh = []; G.chupAnh = false; choT = 2; choN = 0;
  if (G.phaI) { T.uot = PHA0.uot; doiSan(PHA0); T.cong = PHA0.cong; } G.phaI = 0; G.phaDang = false;   // đánh lại trận nhiều pha: về sân đầu
  G.trieuT = 0; G.world.xMax = undefined;
  for (const s of G.world.props) { s.fallen = 0; s.piv.rotation.x = 0; }
  for (const s of G.world.solids) if (s.sap) { const S = s.sap; S.do = 0; S.mai.rotation.z = 0; S.mai.position.y = 0; for (const h of S.hang) if (h.userData.p0) { h.position.copy(h.userData.p0); h.rotation.x = h.userData.r0; } }
  const [p0, ...ds] = T.doi;
  G.phong = hero(p0[0], 'player', p0[1], p0[2]);
  G.mates = ds.map(([k, x, z]) => hero(k, 'mate', x, z));
  { const co = docLuu().co || {}; for (const [k, c, x, z] of T.doiCo || []) if (co[c]) G.mates.push(hero(k, 'mate', x, z)); }   // T.doiCo: [khoá, cờ, x, z] – bạn đã nhập đoàn (có cờ) thì vào đội
  (T.dan || []).forEach(([x, z], i) => crowd(i, x, z));
  (T.doiThu || []).forEach(([k, x, z, c]) => doiThu(k, x, z, c));
  (T.xem || []).forEach(([x, z], i) => nguoiXem(i + 2, x, z));
  (T.npc || []).forEach(([k, x, z, deg]) => npc(k, x, z, deg));
  if (G.thungRoi) { scene.remove(G.thungRoi); G.thungRoi = null; }
  G.hd = null; $('tWave').textContent = T.phu || '';
  ui.buildMates(G.mates); datLenh(G, 'theo'); ui.lenh(); datGiu();
}
/* ---------- trận nhiều pha (T.pha): trùm còn ≤ hp phần máu → dừng, đổi sân tại chỗ (giữ máu cả đoàn), đổi cách đánh, thêm lính
   T.pha = [{ hp: .6, ai: <bậc trùm>, line, san, vat, doi: [[x, z]…], trum: [x, z], cong, linh: { bậc: số }, tt: { quet, huc… }, thoai: [...] }] */
const PHA0 = { san: T.san, vat: T.vat, cong: T.cong, uot: !!T.uot };
function doiSan(o) {
  const sh = G.world.sun.castShadow; scene.remove(G.world.root);
  G.world = buildWorld(scene, { ...T, san: o.san || T.san, vat: o.vat || T.vat }); G.world.sun.castShadow = sh;
}
async function chuyenPha(p, b) {
  G.phaI = (G.phaI || 0) + 1; G.phaDang = true; b.invul = 99;
  await thoai([{ bao: p.line }]);
  if (p.uot) T.uot = true; if (p.ketDung) G.ketDung = true;
  doiSan(p); if (p.cong) T.cong = p.cong;
  const ta = [G.phong, ...G.mates];
  ta.forEach((f, i) => { const [x, z] = p.doi[i % p.doi.length]; f.pos.set(x + (i >= p.doi.length ? .8 : 0), 0, z); f.vel?.set(0, 0, 0); if (f.hp > 0 && f.state !== 'down') f.set('idle'); });
  G.fighters.filter((f) => f.side === 'dich' && f !== b && f.hp > 0).forEach((f, i) => { const [x, z] = T.cong[i % T.cong.length]; f.pos.set(x, 0, z); });
  for (const f of G.fighters) if (f.role === 'xem' || f.side === 'dan') f.pos.set(f.pos.x, 0, f.pos.z);
  b.pos.set(...(p.trum ? [p.trum[0], 0, p.trum[1]] : [T.cong[0][0], 0, T.cong[0][1]])); b.tt = { ...b.tt, ...(p.tt || {}) }; b.hp = Math.max(b.hp, 1); b.set('idle'); b.root.visible = true;
  Object.entries(p.linh || {}).flatMap(([t, n]) => Array(n).fill(t)).forEach((t, k) => { const [x, z] = T.cong[k % T.cong.length]; enemy(t, x - Math.sign(x) * Math.floor(k / T.cong.length) * .9, z).invul = .8; });
  await thoai(p.thoai);
  for (const [k, x, z] of p.vao || []) { const m = hero(k, 'mate', x, z); m.invul = 1; G.mates.push(m); ui.buildMates(G.mates); ui.pop(m, HEROES[k].lines.ra, 'big'); }
  b.invul = 1; G.phaDang = false;
}
function spawnWave(i) {
  wave = i; let w = T.dot[i];
  // đợt theo cờ: { chon: [{ co: 'thang_sam', …đợt }, { …đợt mặc định }] } – lấy cái đầu tiên đủ cờ
  if (w.chon) { const co = docLuu().co || {}; w = w.chon.find((o) => !o.co || co[o.co]) || w.chon.at(-1); }
  // viện binh giữa trận: vao: [[khoá, x, z]] vào đội ta; noi: [khoá/tên, câu]
  for (const [k, x, z] of w.vao || []) { const m = hero(k, 'mate', x, z); m.invul = 1; G.mates.push(m); ui.buildMates(G.mates); ui.pop(m, HEROES[k].lines.ra, 'big'); }
  { const co = docLuu().co || {}; for (const [c, o] of Object.entries(w.themCo || {})) if (co[c]) { w = { ...w, ...Object.fromEntries(Object.entries(o).map(([k, v]) => [k, TIERS[k] ? (w[k] || 0) + v : v])) }; } }   // themCo: { cờ: { bậc: thêm số, noi } }
  for (const [k, n, x, z, c] of w.vien || []) for (let j = 0, N = c && !docLuu().co?.[c] ? 0 : soVien(n); j < N; j++) { const a = j * 2.4, r = j ? .9 + j * .25 : 0, m = hero(k, 'mate', x + Math.cos(a) * r, z + Math.sin(a) * r); m.invul = 1; m.vien = true; if (!j) ui.pop(m, HEROES[k].lines.ra, 'big'); }
  dotT = 0;
  if (w.noi) ui.sub(T.thoai?.ten?.[w.noi[0]] || HEROES[w.noi[0]]?.n || w.noi[0], w.noi[1]);
  if (w.hoi) for (const f of [G.phong, ...G.mates]) if (f.hp > 0) f.hp = Math.min(f.maxhp, f.hp + f.maxhp * w.hoi);   // hồi máu cả đoàn khi đợt vào (vd. Long tới)
  if (w.thoai) setTimeout(() => thoai(w.thoai), 400);   // thoại giữa trận (dừng đánh, cận người nói)
  // dot.ra = khoá nhân vật đang đứng xem (T.npc) bước vào đánh: bỏ người đứng, sinh địch cùng bậc ở chỗ đó (vd. Tèo đợt cuối)
  if (w.ra) { const n = G.fighters.find((f) => f.key === w.ra && f.role === 'xem'); if (n) { scene.remove(n.root); G.fighters.splice(G.fighters.indexOf(n), 1); enemy(w.ra, n.pos.x, n.pos.z).invul = .8; } }
  const list = Object.keys(w).filter((t) => TIERS[t] && t !== 'co').flatMap((t) => Array(w[t]).fill(t));
  list.forEach((t, k) => {
    const [gx, gz] = T.cong[k % T.cong.length], r = Math.floor(k / T.cong.length);   // lần lượt qua các cổng, xếp lùi dần
    const ex = gx - Math.sign(gx) * r * .9, ez = gz + (r % 2 ? .8 : -.8) * Math.min(r, 1);
    if (T.tran && G.fighters.filter((o) => o.hp > 0 && o.state !== 'out').length >= T.tran) { hang.push([t, ex, ez]); return; }
    const f = enemy(t, ex, ez); f.invul = .8;
    if (T.giatHang && i === 0 && k === 0) omThung(f);
  });
  $('tWave').textContent = w.line; ui.banner(w.line.toUpperCase(), '#ffcf4a');
  // câu nói khi đợt vào: trùm ra sân → trùm nói, rồi một bạn đáp; đợt sau → một bạn nói "đợt mới"; đợt đầu → một tên lính hô
  const trum = G.fighters.find((f) => f.side === 'dich' && f.trum && f.hp > 0 && !f.daNoiRa);
  if (trum) { trum.daNoiRa = 1; setTimeout(() => G.say(trum, 'ra', 0), 700); setTimeout(() => G.say(motBan(), 'trum', 0), 3200); }
  else if (i > 0) setTimeout(() => G.say(motBan(), 'dot', 0), 900);
  else setTimeout(() => G.say(G.fighters.find((f) => f.side === 'dich' && f.hp > 0 && !f.doiThu), 'ra', 4), 2600);
}
G.themVien = (k, x, z) => { const m = hero(k, 'mate', x, z); m.vien = true; m.invul = 1; return m; };
G.vong = (f, r) => { const m = new THREE.Mesh(new THREE.RingGeometry(r - .12, r, 40), new THREE.MeshBasicMaterial({ color: '#ffe08a', transparent: true, opacity: .4, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .05; f.root.add(m); return m; };
G.crowdAt = (e) => G.fighters.filter((o) => o.side === 'dich' && o.alive && o.dist(e) < 3).length;
G.lose = () => { if (ended) return; ended = true; if (!/[?&]auto=1/.test(location.search)) { const L = docLuu(); L.thua ??= {}; L.thua[tranId] = (L.thua[tranId] || 0) + 1; ghiLuu2(L); } G.say(G.phong, 'guc', 0); setTimeout(async () => { await thoai(T.thoai?.sau?.thua); finish(false); }, 1600); };

/* ---------- thoại trong trận: T.thoai = { truoc, sau: { thang, thua, matHang } }, mỗi dòng [ai, câu, cử chỉ?]
   ai = khoá HEROES (phong, khai, quan…), 'xem1'/'xem2' (người xem thứ 1/2), 'dich' (tên địch đầu / ôm hàng).
   Dòng { chon: [{ noi, co, qm, tt, sau: [dòng…] }] } = lựa chọn (Phong tự nói câu đã chọn); { co: [...] } = ghi cờ.
   Máy quay cận người nói, hộp thoại giống cắt cảnh; bot (G.tuThoai hoặc ?auto) tự qua thoại, chọn câu 1. */
const TEN_AI = { xem1: 'Sinh viên 1', xem2: 'Sinh viên 2', dich: 'Tên giật hàng' };
let dlgUI = null, chUI = null;
function aiNoi(ai) {
  if (/^xem\d$/.test(ai)) return G.fighters.filter((f) => f.role === 'xem' && !f.key)[+ai.slice(3) - 1];
  if (ai === 'dich') return G.fighters.find((f) => f.side === 'dich' && f.omHang) || G.fighters.find((f) => f.side === 'dich' && TIERS[f.tier]?.look) || G.fighters.find((f) => f.side === 'dich' && f.hp > 0) || G.fighters.find((f) => f.side === 'dich');
  return G.fighters.find((f) => f.key === ai) || G.fighters.find((f) => f.tier === ai);   // khoá bậc địch có tên (vd. cailuc)
}
async function noiDong([ai, line, cu]) {
  const f = aiNoi(ai), P = G.phong, nghe = G.nguoiTruoc && G.nguoiTruoc !== f && G.nguoiTruoc.root.visible ? G.nguoiTruoc : f !== P ? P : null;
  camFocus.f = f || P; camFocus.g = nghe && nghe !== camFocus.f && (f || P).dist(nghe) < 7 ? nghe : null;
  if (f && nghe && f.up && f.state !== 'ngoi') f.face = f.angTo(nghe); if (f && nghe && nghe.up && nghe.hp > 0 && nghe.state !== 'ngoi') nghe.face = nghe.angTo(f);
  if (f) { for (const h of G.hop || []) if (h !== f && h !== nghe && h.up && h.state !== 'ngoi') h.face = h.angTo(f); f.dangNoi = true; if (f !== G.nguoiTruoc && G.nguoiTruoc) G.nguoiTruoc.dangNoi = false; G.nguoiTruoc = f; }
  await dlgUI.say({ name: T.thoai?.ten?.[ai] || HEROES[ai]?.n || TIERS[ai]?.n || TEN_AI[ai] || ai, line, cu }, HEROES[ai]?.face || '#7a5232');
}
async function chayThoai(ls) {
  for (const it of ls || []) {
    if (Array.isArray(it)) { await noiDong(it); continue; }
    if (it.neu) { const L = docLuu(); if ((L.qm || 0) >= (it.neu.qm || 0) && (!it.neu.co || L.co?.[it.neu.co])) await chayThoai(it.ds); continue; }   // { neu: { qm: 60 }, ds: [...] }
    if (it.bao) { ui.banner(it.bao, '#ffcf4a'); await new Promise((r) => setTimeout(r, G.tuThoai ? 300 : 1600)); continue; }   // chữ lớn (vd. "HÙNG NHẬP ĐOÀN")
    if (it.truSap) { const n = G.stats?.sapDo || 0; if (n) { ghiChon({ co: [], qm: -n * it.truSap, tt: {} }); ui.banner(`ĐỔ ${n} SẠP · QUÝ MẾN −${n * it.truSap}`, '#ff9a7a'); } continue; }   // { truSap: 1 } – mỗi sạp đổ trừ QM
    if ((it.co || it.qm || it.tt) && !it.chon) { ghiChon({ co: it.co || [], qm: it.qm || 0, tt: it.tt || {} }); continue; }
    if (it.chon) {
      const k = await chUI.ask(it.chon.map((o) => o.noi)), o = it.chon[Math.max(0, k)];
      await noiDong(['phong', o.noi]); ghiChon({ co: o.co || [], qm: o.qm || 0, tt: o.tt || {} }); await chayThoai(o.sau);
    }
  }
}
/* sau trận thắng: người có câu thoại + đồng đội còn đứng đi lại đứng thành vòng quanh người nói chính; địch thua có thoại thì ngồi bệt dậy nói (state 'ngoi') */
function aiTrong(ls, out = new Set()) { for (const it of ls || []) { if (Array.isArray(it)) out.add(it[0]); else { aiTrong(it.ds, out); aiTrong(it.sau, out); for (const o of it.chon || []) { aiTrong(o.sau, out); out.add('phong'); } } } return out; }
async function tuHop(ls) {
  const P = G.phong; if (!ls?.length || !P) return;
  const noi = [...aiTrong(ls)].map(aiNoi).filter(Boolean), hop = new Set([...noi, ...(P.hp > 0 ? [P] : []), ...G.mates.filter((m) => m.hp > 0)]);
  for (const f of hop) if (f.side === 'dich' && !f.up || f.state === 'out') { f.root.visible = true; f.fade = 0; f.set('ngoi'); f.hp = Math.max(f.hp, 1); if (f !== P) f.face = f.angTo(P); }   // người thua: ngồi dậy
  const tam = noi.find((f) => f.state === 'ngoi') || P, ds = [...hop].filter((f) => f !== tam && f.state !== 'ngoi');
  // xếp vòng cung phía sau tâm (xa máy quay) để thấy mặt; tâm đứng yên
  ds.sort((a, b) => (a === P ? -1 : b === P ? 1 : 0));
  const sau = ds.filter((f) => !(tam !== P && f === P));   // tâm là người thua ngồi: Phong đứng ngang bên trái (máy quay thấy cả hai), còn lại vòng phía sau
  if (tam !== P && ds.includes(P)) { P.hopX = tam.pos.x - 1.6; P.hopZ = tam.pos.z + .2; }
  sau.forEach((f, i) => { const n = sau.length, a = n === 1 ? -Math.PI * .28 : -Math.PI * (.12 + .76 * i / (n - 1)), r = f === P ? 1.5 : 1.8 + (i % 2) * .35;
    const W = (T.san?.w || 30) / 2 - 1, D = (T.san?.d || 20) / 2 - 1; f.hopX = Math.max(-W, Math.min(W, tam.pos.x + Math.cos(a) * r)); f.hopZ = Math.max(-D, Math.min(D, tam.pos.z + Math.sin(a) * r)); });
  G.hop = [...hop];
  const t0 = performance.now(); while (performance.now() - t0 < (G.tuThoai ? 300 : 2600) && ds.some((f) => Math.hypot(f.pos.x - f.hopX, f.pos.z - f.hopZ) > .35)) await new Promise((r) => setTimeout(r, 50));
  G.hopTam = tam; if (tam.up && tam.state !== 'ngoi' && ds[0]) tam.face = tam.angTo(ds[0]);
}
async function thoai(ls) {
  if (!ls?.length) return;
  const auto = G.tuThoai || new URLSearchParams(location.search).has('auto');
  dlgUI ??= dialogUI(auto); chUI ??= choiceUI(auto);
  const cu = G.state; G.state = 'thoai'; G.thoaiDang = true;
  const cui = $('canhUI'); cui.classList.remove('hide'); cui.classList.add('trongTran');
  await chayThoai(ls);
  dlgUI.hide(); cui.classList.add('hide'); cui.classList.remove('trongTran'); camFocus.f = camFocus.g = null; G.thoaiDang = false;
  if (G.nguoiTruoc) G.nguoiTruoc.dangNoi = false; G.nguoiTruoc = null;
  if (G.state === 'thoai') G.state = cu;
}
function finish(win) {
  G.state = 'end'; const S = G.stats, t = G.time - S.t0; G.ketThuc = { thang: !!win, giay: Math.round(t) }; dungNhac(.6); chuong(win);
  if (win && !/[?&]auto=1/.test(location.search)) { const L = docLuu(); if (L.thua?.[tranId]) delete L.thua[tranId]; L.dem ??= { phong: 0, khai: 0 }; L.dem.phong += S.kos.phong || 0; L.dem.khai += S.kos.khai || 0; ghiLuu2(L); }   // bảng đếm Phong – Khải cả game (đoạn kết đọc)
  ui.end(win, [...[G.phong, ...G.mates].map((f) => [f.name + ' hạ', S.kos[f.key] || 0]), ...(T.dan?.length ? [['Dân phố hạ', S.kos.khac || 0]] : []), ['Combo dài nhất', S.maxCombo], ['Chiêu đôi đã dùng', S.combos], ...(G.mates.length > 1 || S.cuuDay ? [['Đồng đội được kéo dậy', S.cuuDay || 0]] : []), ...(T.cho ? [['Người đi chợ được đưa ra', S.danCuu || 0], ['Lỡ tay trúng dân', S.danVa || 0]] : []), ...(G.world.solids.some((o) => o.sap) ? [['Sạp đổ', S.sapDo || 0]] : []), ...(T.giatHang ? [['Hàng của Quân', S.hang === 'mat' ? 'Mất' : 'Giữ được']] : []), ['Thời gian', Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')]], '', T.ket, G.anh, mayBang());
  nutVePho($('end'), win || !!T.giaoHuu);
}

/* ---------- điều khiển ---------- */
const held = new Set(), downAt = {};
const keys = {
  ax: 0, az: 0, run: false,
  down(k) { if (held.has(k)) return; held.add(k); downAt[k] = G.time; onKey(k, true); },
  up(k) { if (!held.has(k)) return; held.delete(k); onKey(k, false); },
};
addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.code === 'Escape') { togglePause(); return; }
  if (e.key === '+' || e.key === '=') G.zoom = Math.max(.6, G.zoom - .1);
  if (e.key === '-' || e.key === '_') G.zoom = Math.min(1.5, G.zoom + .1);
  if (!e.repeat) keys.down(e.code);
});
addEventListener('keyup', (e) => keys.up(e.code));
addEventListener('blur', () => { for (const k of [...held]) keys.up(k); });
addEventListener('wheel', (e) => { G.zoom = Math.max(.6, Math.min(1.5, G.zoom + Math.sign(e.deltaY) * .08)); }, { passive: true });

const inDir = new THREE.Vector3();
function readDir() {
  let x = keys.ax, z = keys.az;
  if (held.has('KeyA') || held.has('ArrowLeft')) x -= 1; if (held.has('KeyD') || held.has('ArrowRight')) x += 1;
  if (held.has('KeyW') || held.has('ArrowUp')) z -= 1; if (held.has('KeyS') || held.has('ArrowDown')) z += 1;
  const l = Math.hypot(x, z); return inDir.set(l ? x / l : 0, 0, l ? z / l : 0);
}
// tự ngắm nhẹ: quay về địch gần trong 2,2 m theo hướng bấm
function aim(P) {
  const d = readDir(), a = d.lengthSq() ? Math.atan2(d.x, d.z) : P.face;
  const t = G.fighters.filter((o) => o.side === 'dich' && o.up && P.dist(o) < 2.4 && Math.abs(angDiff(a, P.angTo(o))) < 1.3).sort((x, y) => P.dist(x) - P.dist(y))[0];
  P.face = t ? P.angTo(t) : a;
}
let pIdx = 0, pLast = -9, grabTried = false;
function onKey(k, dn) {
  if (G.state !== 'play') return;
  const P = G.phong; if (P.hp <= 0) return;
  if (k === 'KeyJ' && dn) {
    grabTried = false;
    if (P.state === 'grab') { const d = readDir(); G.throwVictim(P, d.lengthSq() ? d.clone() : null); G.stats.throws = (G.stats.throws || 0) + 1; return; }
    const next = ['p1', 'p2', 'p3'][G.time - pLast < .55 ? pIdx % 3 : (pIdx = 0)];
    if (P.free) { aim(P); P.attack(next, G); pIdx++; } else if (P.state === 'atk') P.queued = 'J';
  }
  if (k === 'KeyK') {
    if (dn && P.state === 'grab') { G.knee(P); return; }
    if (!dn && downAt.KeyK != null && !P.kFired) { const giu = G.time - downAt.KeyK; kick(P, giu >= .3, coThacDo && giu >= .8); }
    if (dn) P.kFired = false;
  }
  if (k === 'KeyL') {
    if (dn) { const d = readDir(); if (d.lengthSq() && P.dodgeCd <= 0 && (P.free)) dodge(P, d); else if (P.free) { P.set('block'); P.blockT = 0; } }
    else if (P.state === 'block') P.set('idle');
  }
  if (k === 'KeyU' && dn) duo();
  if (k === 'KeyI' && dn) G.rage(P);
  if (k === 'KeyH' && dn) anBanh(P);
  if (k === 'KeyO' && dn && G.mates.length) { const n = LENH_VONG[(LENH_VONG.indexOf(G.lenh) + 1) % LENH_VONG.length]; datLenh(G, n); ui.lenh(); ui.pop(P, LENH[n].noi, 'big'); }
  // L đang giữ + bấm hướng mới = né
  if (dn && ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k) && P.state === 'block' && P.dodgeCd <= 0) dodge(P, readDir().clone());
}
const hocQuet = coChieu('do_ngang');
// Thác Đổ (cờ chieu_thac_do, hoặc trận học có bước k: 'thacdo'): giữ K từ 0,8 giây rồi thả → đòn nặng từ trên xuống
const coThacDo = coChieu('thac_do') || !!T.huongDan?.some((b) => b.k === 'thacdo');
function kick(P, heavy, thac = false) {
  P.kFired = true;
  // đã học Đò Ngang (cờ chieu_do_ngang): đá nặng khi có ≥ 2 địch quanh mình 2,4 m → quét ngang 180°
  const quet = heavy && hocQuet && G.fighters.filter((o) => o.side === 'dich' && o.up && o.dist(P) < 2.4).length >= 2;
  if (thac && P.free) { aim(P); P.attack('thacdo', G); ui.pop(P, 'THÁC ĐỔ!', 'big'); G.stats.thacdo = (G.stats.thacdo || 0) + 1; pLast = G.time; return; }
  if (P.free) { aim(P); P.attack(quet ? 'quet' : heavy ? 'hk' : 'k', G); if (quet) { P.windT = .2; ui.pop(P, 'ĐÒ NGANG!', 'big'); G.stats.quet = (G.stats.quet || 0) + 1; } pLast = G.time; } else if (P.state === 'atk') P.queued = heavy ? 'KH' : 'K';
}
function dodge(f, d) {
  if (f.role === 'player' && G.fighters.some((o) => o.doiThu && (o.state === 'atk' && o.atkPhase !== 'rec' || o.hucBao > 0 || o.state === 'charge') && o.dist(f) < 3.5)) G.hdSu('ne'); f.dodgeDir = d.clone ? d.clone() : d; f.set('dodge'); f.invul = .25; f.dodgeCd = .6; f.face = Math.atan2(d.x, d.z); }

/* ---------- bánh mì trong túi (xh_luu.tui.banh_mi): phím H / nút 🥖 – đứng ăn 1 giây, hồi 40% máu ---------- */
// xôi Bà Sáu (tui.xoi): cùng phím H khi hết bánh mì – chia cả đoàn (trừ bạn đang gục), mỗi người hồi 25%
// băng gạc (tui.bang_gac, nhận ở trạm y tế): cả đoàn +40%, kéo dậy người đang gục – ưu tiên khi có bạn gục
const monAn = () => (tui().bang_gac > 0 && G.mates.some((m) => m.guc) ? 'bang_gac' : tui().banh_mi > 0 ? 'banh_mi' : tui().xoi > 0 ? 'xoi' : tui().bang_gac > 0 ? 'bang_gac' : null);
function veBanh() {
  const T = tui(), b = T.banh_mi || 0, x = T.xoi || 0, bg = T.bang_gac || 0; let e = $('anBanh');
  if (!e) { e = document.createElement('div'); e.id = 'anBanh'; $('me').appendChild(e); }
  e.textContent = b || x || bg ? [b && `🥖 ×${b}`, x && `🍙 ×${x}`, bg && `🩹 ×${bg}`].filter(Boolean).join(' ') + ' · H: ăn / băng' : ''; const n = $('bAn'); if (n) { n.classList.toggle('hide', !(b || x || bg)); n.textContent = b ? '🥖' : x ? '🍙' : '🩹'; }
}
function anBanh(P) {
  if (G.state !== 'play' || P.hp <= 0 || P.anT > 0 || !P.free) return;
  const mon = monAn(); if (!mon) return;
  if (mon === 'banh_mi' ? P.hp >= P.maxhp : [P, ...G.mates].every((m) => m.hp >= m.maxhp && !m.guc)) { ui.banner('CÒN NO, ĐỂ DÀNH', '#f2ede0'); return; }
  P.set('idle'); P.anT = 1; P.anMon = mon; ui.banner(mon === 'xoi' ? '🍙 CHIA XÔI BÀ SÁU…' : mon === 'bang_gac' ? '🩹 BĂNG BÓ CẢ ĐOÀN…' : '🥖 ĂN BÁNH MÌ…', '#ffcf4a');
}
function playerTick(P, dt) {
  if (P.hp <= 0) return;
  if (P.anT > 0) {   // đang ăn bánh mì: đứng yên; bị đánh trúng thì bỏ dở (không mất bánh)
    if (!P.free) { P.anT = 0; ui.banner('BỊ CẮT NGANG BỮA ĂN!', '#ff6a5a'); return; }
    P.vel?.set?.(0, 0, 0); if ((P.anT -= dt) > 0) return;
    if (P.anMon === 'xoi' && dungDo('xoi')) { for (const m of [P, ...G.mates.filter((o) => !o.guc)]) m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .25); ui.banner('🍙 CẢ ĐOÀN +25% MÁU', '#6fbf6a'); G.stats.anXoi = (G.stats.anXoi || 0) + 1; }
    else if (P.anMon === 'bang_gac' && dungDo('bang_gac')) { for (const m of G.mates) if (m.guc) keoDay(G, m, P); for (const m of [P, ...G.mates]) m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .4); ui.banner('🩹 CẢ ĐOÀN +40% MÁU', '#6fbf6a'); G.stats.bang = (G.stats.bang || 0) + 1; }
    else if (P.anMon === 'banh_mi' && dungDo('banh_mi')) { P.hp = Math.min(P.maxhp, P.hp + P.maxhp * .4); ui.banner('🥖 +40% MÁU', '#6fbf6a'); G.stats.anBanh = (G.stats.anBanh || 0) + 1; }
    veBanh(); return;
  }
  const d = readDir(), run = held.has('ShiftLeft') || held.has('ShiftRight') || keys.run;
  if (P.state === 'atk') { pLast = G.time; if (P.queued && P.atkPhase === 'rec') { const q = P.queued; P.queued = null; P.set('idle'); if (q === 'J') { aim(P); P.attack(['p1', 'p2', 'p3'][pIdx++ % 3], G); } else { aim(P); P.attack(q === 'KH' ? 'hk' : 'k', G); } } }
  // giữ J 0,3 giây sát địch = túm
  if (held.has('KeyJ') && !grabTried && G.time - downAt.KeyJ >= .3 && (P.free || (P.state === 'atk' && P.atkPhase === 'rec'))) { grabTried = true; if (P.state === 'atk') P.set('idle'); G.tryGrab(P); }
  // giữ K quá 0,45 giây: tự tung đá nặng
  if (held.has('KeyK') && !P.kFired && G.time - downAt.KeyK >= (coThacDo ? 1.4 : .45)) kick(P, true, coThacDo);
  if (coThacDo && held.has('KeyK') && !P.kFired && G.time - downAt.KeyK >= .8 && !P.thacBao) { P.thacBao = true; ui.pop(P, 'THẢ!', 'chip'); }
  if (!held.has('KeyK')) P.thacBao = false;
  // giữ E cạnh đồng đội gục: kéo dậy
  const gm = G.mates.filter((m) => m.guc && P.dist(m) < 1.5).sort((a, b) => P.dist(a) - P.dist(b))[0];
  G.cuuGan = gm || null;
  if (gm && held.has('KeyE')) {   // bị đánh thì chỉ tạm dừng, buông E mới mất tiến độ
    if (!P.free) return;
    P.speed = 0; P.faceTo(gm); if (!gm.cuuBy) gm.cuuT = (gm.cuuT || 0) + dt;
    if (gm.cuuT >= CUU_GIAY && !gm.cuuBy) keoDay(G, gm, P);
    return;
  } else if (gm && !gm.cuuBy) gm.cuuT = 0;
  if (P.grabHold) P.grabHold = Math.max(0, P.grabHold - dt) || 0;
  if (['idle', 'run', 'block'].includes(P.state) && d.lengthSq()) P.walk(d, run, dt); else P.speed = 0;
}

/* ---------- chiêu đôi (U) ---------- */
let slowT = 0, slowDo = null;
function duo() {
  const P = G.phong; if (!P.free && P.state !== 'atk') return;
  const uu = docLuu().uuTien, m = G.mates.filter((o) => o.combo && o.hp > 0 && o.anyi >= 100 && o.up).sort((a, b) => (a.key === uu ? -99 : 0) + a.dist(P) - (b.key === uu ? -99 : 0) - b.dist(P))[0];   // chiêu đôi ưu tiên (đặt ở căn cứ)
  if (!m) { ui.pop(P, 'Ăn ý chưa đầy', 'chip'); return; }
  m.anyi = 0; G.stats.combos++; P.set('idle'); P.move = null;
  if (!m.free) { m.set('idle'); m.move = null; }
  ui.cut(P, m, m.combo.n, `Phong + ${m.name} · ${m.combo.d}`); sfx('cut'); setTimeout(() => G.say(m, 'combo', 0), 300); P.invul = m.invul = 1.2;
  slowT = .6; slowDo = () => COMBO[m.combo.id](P, m, G, { aim });
}

/* ---------- camera ---------- */
const camT = new THREE.Vector3(), _ct = new THREE.Vector3(), camFocus = { f: null, g: null };
function camTick(dt) {
  const f = camFocus.f || G.phong; if (!f) return; const g = camFocus.g;
  const tx = g ? (f.pos.x + g.pos.x) / 2 : f.pos.x, tz = g ? (f.pos.z + g.pos.z) / 2 : f.pos.z, kc = g ? f.dist(g) : 0;
  camT.lerp(_ct.set(tx, 0, tz), 1 - Math.exp(-dt * (camFocus.f ? 4 : 8)));
  const z = G.zoom * (camFocus.f ? Math.min(.85, .52 + kc * .06) : 1);
  camera.position.set(camT.x + (camFocus.f ? 3 * z : 0), 8 * z, camT.z + 8.6 * z);
  if (shakeA > 0) { camera.position.x += (Math.random() - .5) * shakeA; camera.position.y += (Math.random() - .5) * shakeA; shakeA = Math.max(0, shakeA - dt * 1.2); }
  camera.lookAt(camT.x, .9, camT.z - .6);
}

/* ---------- vòng lặp ---------- */
let last = performance.now(), fpsN = 0, fpsT = 0; G.fps = 0; const doKhung = tuHa(renderer);
// đo máy người chơi trong trận: FPS từng giây (thời gian thật, không bị kẹp dt), đông nhất, lệnh vẽ → bảng cuối trận
const MUC = ['Thấp', 'Vừa', 'Cao'];
let may = null;
function mayMoi() { may = { n: 0, t0: 0, min: Infinity, tong: 0, giay: 0, dong: 0, calls: 0, ve: 0 }; }
function mayDo(now) {
  if (G.state !== 'play' || !may) return;
  if (!may.t0) { may.t0 = now; return; }
  may.n++; may.calls += renderer.info.render.calls; may.ve++;
  if (now - may.t0 < 1000) return;
  const fps = may.n * 1000 / (now - may.t0); may.n = 0; may.t0 = now;
  may.giay++; may.tong += fps; if (may.giay > 1) may.min = Math.min(may.min, fps);   // bỏ giây đầu (đang nạp)
  may.dong = Math.max(may.dong, G.fighters.filter((f) => f.alive && f.root.visible).length);
  $('fpsBox').textContent = Math.round(fps) + ' fps';
  $('fpsBox').className = fps < 30 ? 'xau' : fps < 50 ? 'vua' : '';
}
function gpuTen() {
  try { const gl = renderer.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); return x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; } catch { return ''; }
}
function mayBang() {
  if (!may || !may.giay) return null;
  return { tb: Math.round(may.tong / may.giay), min: Math.round(may.min === Infinity ? may.tong / may.giay : may.min), dong: may.dong, muc: MUC[G.q], dpr: +renderer.getPixelRatio().toFixed(2), calls: Math.round(may.calls / Math.max(1, may.ve)), gpu: gpuTen(), man: `${innerWidth}×${innerHeight}` };
}
function loop(now) {
  requestAnimationFrame(loop);
  if (!/[?&]auto=1/.test(location.search) && G.state === 'play') doKhung(now);
  let dt = Math.min(.05, (now - last) / 1000); last = now;
  fpsN++; fpsT += dt; if (fpsT > 1) { G.fps = fpsN / fpsT; fpsN = 0; fpsT = 0; }
  document.body.classList.toggle('dang-choi', G.state === 'play');   // nút cảm ứng chỉ hiện khi đang đánh, không đè menu
  if (G.state === 'pause') { renderer.render(scene, camera); return; }
  if (slowT > 0) { slowT -= dt; dt *= .04; if (slowT <= 0 && slowDo) { slowDo(); slowDo = null; } }
  step(dt);
  renderer.render(scene, camera); mayDo(now);
  if (G.chupAnh) { G.chupAnh = false; chup(); }
}
// chụp 1 tấm (chiêu Khoảnh Khắc) – thu nhỏ, hiện ở bảng cuối trận như trang nhật ký
const anhC = document.createElement('canvas');
function chup() {
  const w = 360, h = Math.round(w * canvas.height / canvas.width); anhC.width = w; anhC.height = h;
  try { anhC.getContext('2d').drawImage(canvas, 0, 0, w, h); G.anh.push(anhC.toDataURL('image/jpeg', .72)); if (!/[?&]auto=1/.test(location.search)) { const L = docLuu(); L.anhKK = [{ hinh: G.anh[G.anh.length - 1], tran: T.ten, t: Date.now() }, ...(L.anhKK || [])].slice(0, 12); ghiLuu2(L); } /* lưu vào Nhật ký (12 tấm mới nhất) */ } catch { /* trình duyệt chặn */ }
}
function step(dt) {
  if (G.state === 'play' || G.state === 'end' || G.state === 'intro' || G.state === 'thoai') {
    G.time += dt;
    if (G.state === 'play') { playerTick(G.phong, dt); duaTick(); }
    if (G.slowDich > 0) G.slowDich -= dt;
    if (T.thung && !/[?&]auto=1/.test(location.search)) thungTick(dt);
    if (G.gioT > 0 && (G.gioT -= dt) <= 0) for (const f of G.fighters) f.tocMul = 1;
    if (flashT > 0) { flashT -= dt; flash.intensity = Math.max(0, flashT / .25) * 60; } else flash.intensity = 0;
    document.body.classList.toggle('cham', G.slowDich > 0);
    if (G.state === 'play' && T.cho && !ended && (choT -= dt) <= 0) {
      choT = T.cho.moi; if (choN < T.cho.tong && G.fighters.filter((f) => f.role === 'cho' && f.alive).length < T.cho.cung) nguoiCho();
    }
    // bãi cát (T.cat = { cham, uot }): cát khô (x < uot) làm chậm, cát ướt sát mép nước thì không; HEROES.*.cat = quen cát (Na)
    // triều lên (T.trieu = { toi, giay }): mép nước tiến từ tường đông vào tới x = toi trong 'giay' giây đánh; Hải (tài 'uot') mạnh ×1,5 sát nước
    if (T.pha && G.state === 'play' && !G.phaDang) {   // trận nhiều pha: giữ trùm sống tới mốc máu của pha kế
      const p = T.pha[G.phaI || 0], b = p && G.fighters.find((f) => f.tier === p.ai && f.side === 'dich' && !f.xong);
      if (b) { const thr = Math.floor(b.maxhp * p.hp); b.hpSan = thr; if (b.hp <= thr) { b.hp = thr; b.koed = false; b.fade = 0; chuyenPha(p, b); } }
      else if (!p) for (const f of G.fighters) if (f.tier === T.pha[0].ai) f.hpSan = 0;
    }
    if (T.trieu && G.state === 'play') { G.trieuT = (G.trieuT || 0) + dt; const W = G.world.W, f = Math.min(1, G.trieuT / T.trieu.giay); G.world.xMax = W - (W - T.trieu.toi) * f; const N = G.world.nuoc; if (N) { N.sea.position.x = G.world.xMax + 30; N.bot.position.x = G.world.xMax; } }
    if (T.cat || T.trieu || T.uot) for (const f of G.fighters) {
      const H = HEROES[f.key], uot = T.uot || (T.cat && f.pos.x >= T.cat.uot) || (T.trieu && f.pos.x > (G.world.xMax ?? G.world.W) - 4);
      f.catMul = T.cat && !uot && !H?.cat ? T.cat.cham : 1; f.uotMul = H?.ai?.tai === 'uot' && uot ? 1.5 : 1;
    }
    for (const f of G.fighters) {
      const fdt = f.side === 'dich' && G.slowDich > 0 ? dt * .3 : dt;   // Khoảnh Khắc: địch chậm, phe mình vẫn nhanh
      if (T.lua?.lui && G.state === 'play' && f.alive && f.tier === T.lua.ai && !G.ketDung && !G.phaDang) {
        f.luiCd = (f.luiCd ?? T.lua.lui) - fdt;
        if (f.luiCd <= 0 && f.free) { f.luiT = 2.4; f.luiCd = T.lua.lui; G.pop(f, 'LÙI VỀ THÙNG LỬA!', 'big'); }
        if (f.luiT > 0) { f.luiT -= fdt; if (Math.hypot(f.pos.x - T.lua.x, f.pos.z - T.lua.z) > 1.6 && f.free) { f.walk(dirTo(f, T.lua.x, T.lua.z), true, fdt); f.update(fdt, G); continue; } }
      }
      if (G.state === 'play' && f.alive) { if (f.role === 'enemy') (f.doiThu ? aiDoiThu : aiEnemy)(f, G, fdt); else if (f.role === 'xem') aiXem(f, G, fdt); else if (f.role === 'mate') aiMate(f, G, fdt); else if (f.role === 'crowd') aiCrowd(f, G, fdt); else if (f.role === 'cho') aiCho(f, G, fdt); }
      if (f.hopX != null && (G.state !== 'play' || ended)) { const dx = f.hopX - f.pos.x, dz = f.hopZ - f.pos.z, l = Math.hypot(dx, dz); if (l > .3 && f.free) f.walk({ x: dx / l, z: dz / l }, l > 2.5, fdt); else if (l <= .3) { f.speed = 0; f.hopX = null; if (G.hopTam && f !== G.hopTam && !G.thoaiDang) f.face = f.angTo(G.hopTam); } }
      f.update(fdt, G);
      if (f.state === 'out' && f.side === 'dich' && !G.hop?.includes(f)) { f.fade = (f.fade || 0) + dt; if (f.fade > 1.5) f.root.visible = false; }
    }
    for (let i = G.fighters.length - 1; i >= 0; i--) if (G.fighters[i].xong) { scene.remove(G.fighters[i].root); G.fighters.splice(i, 1); }
    G.tickProps(dt);
    for (let i = wobs.length - 1; i >= 0; i--) { const w = wobs[i]; w.t += dt; w.o.rotation.z = w.r + Math.sin(w.t * 40) * .08 * (1 - w.t / .35); if (w.t > .35) { w.o.rotation.z = w.r; wobs.splice(i, 1); } }
    if (G.state === 'play') {
      // trùm có pha 2 (TIERS.*.pha2): còn ≤ 50% máu → hô, gọi thêm lính, cứ vài giây quăng bao xi măng vào chỗ Phong đứng (vòng đỏ báo trước)
      for (const f of G.fighters) {
        const p2 = f.tt?.pha2; if (!p2 || f.hp <= 0) continue;
        if (!f.pha2 && f.hp <= f.maxhp * .5) {
          f.pha2 = true; f.baoT = 2.2; ui.sub(f.name, p2.noi); ui.banner('PHA 2', '#ff6a5a');
          for (let k = 0; k < p2.linh; k++) { const [gx, gz] = T.cong[k % T.cong.length]; enemy('linh', gx, gz).invul = .8; }
          if (T.pha2Noi) setTimeout(() => ui.sub(...T.pha2Noi), 2800);
        }
        if (f.pha2 && f.up && (f.baoT -= dt) <= 0) { f.baoT = p2.bao; nemBao(f); }
      }
      for (let i = baos.length - 1; i >= 0; i--) {
        const b = baos[i]; b.t += dt; const k = Math.min(1, b.t / b.T);
        b.bao.position.set(b.x0 + (b.x - b.x0) * k, 1.6 + Math.sin(k * Math.PI) * 3 - k * 1.4, b.z0 + (b.z - b.z0) * k); b.bao.rotation.x += dt * 6;
        b.vong.material.opacity = .35 + .4 * Math.abs(Math.sin(b.t * 8));
        if (k >= 1 && !b.roi) {
          b.roi = true; scene.remove(b.vong); b.bao.position.y = .2; b.bao.rotation.set(0, b.bao.rotation.y, 0); G.shake(.2); G.sfx('kick', 30);
          for (const t of G.fighters) if (t.side === 'ta' && t.up && Math.hypot(t.pos.x - b.x, t.pos.z - b.z) < 1.15) { const dx = t.pos.x - b.x, dz = t.pos.z - b.z, l = Math.hypot(dx, dz) || 1; G.hit(b.f, t, MOVES.eh, { x: dx / l, y: 0, z: dz / l }, { base: 20, push: 2, down: true, unblockable: true }); }
          G.stats.bao = (G.stats.bao || 0) + 1;
        }
        if (b.t > b.T + 6) { scene.remove(b.bao); baos.splice(i, 1); }
      }
      // dấu "!" (tài riêng của Khoa): địch đang vung đòn sau lưng Phong
      const kh = G.mates.find((m) => m.key === 'khoa' && m.hp > 0), P = G.phong;
      ui.marks(kh ? G.fighters.filter((e) => e.side === 'dich' && e.state === 'atk' && e.atkPhase === 'wind' && e.target === P && e.dist(P) < 2.5 && Math.abs(angDiff(P.face, P.angTo(e))) > 1.9) : []);
      // đợt lính
      const left = G.fighters.filter((f) => f.side === 'dich' && f.hp > 0).length;
      tickGiu(dt);
      if (T.gio && !ended) {
        dotT += dt; const w = T.dot[wave];
        if (wave < T.dot.length - 1 ? (left + hang.length <= (T.dotCon ?? 4) || dotT > (w?.giay || 45)) && dotT > 3 : T.lap && left + hang.length < (T.lap.con ?? 3) && dotT > 3) { if (wave < T.dot.length - 1) spawnWave(wave + 1); else { const l = T.lap; T.dot.push(l); spawnWave(T.dot.length - 1); T.dot.pop(); wave = T.dot.length - 1; } }
      } else if ((left === 0 || G.hdXong) && !ended) {
        waveT += dt;
        if (waveT > 1.6) { waveT = 0; if (wave < T.dot.length - 1) spawnWave(wave + 1); else thangTran(); }
      }
      ui.hud(); ui.cuu(G.mates.filter((m) => m.guc), G.cuuGan, CUU_GIAY);
    }
    camTick(dt);
  } else { // menu: quay chậm quanh bãi
    G.time += dt; const a = G.time * .12; camera.position.set(Math.sin(a) * 18, 10, Math.cos(a) * 18); camera.lookAt(0, 0, 0);
  }
}

/* ---------- thùng hàng cần giữ (T.thung = { x, z, khoa, tru, giay, ten }): phút còn lại lưu ở xh_luu[khoa]; địch đang ra đòn sát thùng → trừ `tru` phút ---------- */
let thungT = 0, thungCd = 0, thungEl = null, thungCon;
function thungTick(dt) {
  const H = T.thung; if (thungCon === undefined) thungCon = docLuu()[H.khoa] ?? null; if (thungCon === null) return;   // chưa nhận thùng (mở trận thẳng) thì thôi
  thungCon = Math.max(0, thungCon - dt / H.giay); thungCd -= dt;
  if (thungCd <= 0) for (const f of G.fighters) if (f.side === 'dich' && f.up && f.state === 'atk' && f.atkPhase === 'act' && Math.hypot(f.pos.x - H.x, f.pos.z - H.z) < 1.2) { thungCon = Math.max(0, thungCon - H.tru); thungCd = 3; G.pop({ pos: { x: H.x, z: H.z }, rig: { top: 1.2 } }, `${H.ten} BỊ ĐÁ! −${H.tru} PHÚT`, 'big'); G.sfx('wall'); G.stats.thungBiDa = (G.stats.thungBiDa || 0) + 1; break; }
  if (!thungEl) { thungEl = document.createElement('div'); thungEl.style.cssText = 'position:fixed;top:54px;left:50%;transform:translateX(-50%);z-index:20;padding:3px 12px;border-radius:12px;background:#141218cc;color:#9fd8ff;font:700 14px system-ui;pointer-events:none'; document.body.appendChild(thungEl); }
  thungEl.textContent = `🧊 ${H.ten}: còn ${Math.ceil(thungCon)} phút lạnh`;
  if ((thungT += dt) > 1) { thungT = 0; const L = docLuu(); L[H.khoa] = thungCon; ghiLuu2(L); }
}
/* ---------- vào trận / dừng ---------- */
function start() {
  if (!AC) AC = getAC(); nhac(T.nhac || (T.pha || T.lua || T.dot?.some((d) => Object.keys(d).some((k) => TIERS[k]?.trum || ['caho', 'botot', 'kinhram'].includes(k))) ? 'trum' : 'tran'));
  ['menu', 'end', 'pause'].forEach((id) => $(id).classList.add('hide'));
  reset(); mayMoi(); veBanh();
  if (!/[?&]auto=1/.test(location.search)) { const Ln = docLuu(); if (Ln.nghi) { delete Ln.nghi; ghiLuu2(Ln); G.phong.no = Math.max(G.phong.no, 40); setTimeout(() => ui.banner('🔥 ĐÃ NGHỈ Ở CĂN CỨ · +40 NỘ', '#ffcf4a'), 1800); } }   // nghỉ ở căn cứ (walk.js) G.state = 'intro'; camT.copy(G.phong.pos);
  ui.intro([G.phong, ...G.mates, ...G.fighters.filter((f) => f.doiThu)].map((f) => { const H = HEROES[f.key]; return { n: H.n, nick: H.nick ? `"${H.nick}"` : '', line: H.lines.ra, focus: () => { camFocus.f = f; } }; }), async () => { camFocus.f = null; $('hud').classList.remove('hide'); if (T.dot.length) spawnWave(0); await thoai(T.thoai?.truoc); G.state = 'play'; G.stats.t0 = G.time; if (T.huongDan) { G.hd = {}; hdBuoc(0); } else ui.hd(null); });
}
function togglePause() {
  if (G.state === 'play') { G.state = 'pause'; $('pause').classList.remove('hide'); }
  else if (G.state === 'pause') { G.state = 'play'; $('pause').classList.add('hide'); }
}
$('go').addEventListener('click', start);
$('hdBo').addEventListener('click', () => G.hdBo());
if ($('toTran')) { const ks = Object.keys(TRAN), i = Math.max(0, ks.indexOf(tranId)); $('toTran').textContent = `🔁 Đổi trận (đang: ${T.ten} · ${i + 1}/${ks.length})`; $('toTran').onclick = () => { location.search = 'tran=' + ks[(i + 1) % ks.length]; }; }
$('again').addEventListener('click', start);
$('restart2').addEventListener('click', start);
$('resume').addEventListener('click', togglePause);
if (matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)) makeTouch(keys, togglePause);
// mở từ bản đồ: vào trận luôn, không qua bảng VÀO TRẬN (trừ khi vừa thua – để đọc mẹo của Khoa); âm thanh bật ở lần bấm đầu tiên
if (tuPho && !/[?&]auto=1/.test(location.search) && !THUA) { $('menu').classList.add('hide'); start(); khiBam(() => {}); }
requestAnimationFrame(loop);
if (!/[?&](canh|pho|duong|nhatky)=/.test(location.search)) nutAm();

/* ---------- móc cho bot thử (GDD §17) ---------- */
window.__xh = {
  G, keys, start, thang: () => thangTran(),   // thử: thắng ngay (xem thoại sau trận)
  skipIntro() { ui.introSkip?.(); },
  snap() {
    const P = G.phong, en = G.fighters.filter((f) => f.side === 'dich');
    return {
      state: G.state, wave, ketThuc: G.ketThuc || null, hpDoan: Math.round([G.phong, ...G.mates].reduce((a, f) => a + Math.max(0, f.hp), 0) / [G.phong, ...G.mates].reduce((a, f) => a + f.maxhp, 0) * 100), fps: Math.round(G.fps), ...(T.pha || T.lua ? { trum: (() => { const b = G.fighters.find((f) => f.side === 'dich' && f.trum); return { pha: G.phaI || 0, hp: b ? Math.round(b.hp / b.maxhp * 100) : null, ket: Math.round(G.ket || 0), linh: G.fighters.filter((f) => f.side === 'dich' && f.hp > 0).length, cot: G.stats?.damCot || 0 }; })() } : {}), ...(T.gio || T.giu ? { giu: { gio: Math.round(gioCon), ben: Math.round(ben), song: G.fighters.filter((f) => f.hp > 0).length, ta: G.fighters.filter((f) => f.side === 'ta' && f.hp > 0).length, hang: hang.length, thang: ended && gioCon <= 0 } } : {}), may: mayBang(), time: +G.time.toFixed(1),
      phong: P && { hp: Math.round(P.hp), st: P.state, x: +P.pos.x.toFixed(2), z: +P.pos.z.toFixed(2), no: Math.round(P.no), crit: P.crit },
      mates: G.mates.map((m) => ({ k: m.key, hp: Math.round(m.hp), st: m.state, anyi: Math.round(m.anyi), guc: !!m.guc })), lenh: G.lenh,
      hd: G.hd ? { buoc: G.hd.buoc } : null, hang: G.stats?.hang || null, coHang: !!T.giatHang, cuuDay: G.stats?.cuuDay || 0, sapDo: G.stats?.sapDo || 0, coSap: G.world.solids.some((o) => o.sap), chop: G.stats?.chop || 0, danCuu: G.stats?.danCuu || 0, anh: G.anh?.length || 0,
      enemies: { alive: en.filter((f) => f.hp > 0).length, total: en.length }, kos: { ...G.stats?.kos }, combos: G.stats?.combos,
      props: G.world.props.map((s) => s.fallen),
    };
  },
  fill() { G.phong.no = 100; for (const m of G.mates) m.anyi = 100; },
  gucThu(k) { const m = G.mates.find((o) => o.key === k) || G.mates[0]; if (!m) return; m.hp = 0; m.set('down'); m.downDur = Infinity; m.guc = true; G.ko(G.phong, m); },
  hdBuoc: (i) => hdBuoc(i),
  fillOne(k) { const m = G.mates.find((o) => o.key === k); if (m) m.anyi = 100; },
  god(on = true) { G.phong.li = on ? 1e6 : HEROES.phong.st[3]; },
};
