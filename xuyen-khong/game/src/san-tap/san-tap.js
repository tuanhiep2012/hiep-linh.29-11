/* Sân tập một ngũ (bản thử cơ chế trận Xuyên Không): điều khiển Phong, vòng lệnh, đội hình, sĩ khí, cờ, con nước.
   Xem thiet-ke/GDD.md §2–4, §8. Dữ liệu bài ở bai.js; lính ở quan.js; ngũ + AI ở ngu.js; cảnh ở the-gioi.js. */
import * as THREE from 'three';
import { renderer, scene, cam, nen, NUOC, BEN, songNuoc, coBay, theoMat, lamThuyen, lamMoc, diaHinh, tm } from './the-gioi.js';
import { QUAN, taoQuan, capNhat, capNhatNgua, nghe, phat, danh, ne, doDon, ho, doiVK, raKhoi, nhanDon, songSot, kc, quayVe, huongToi, DONG_HO, coBayRieng, VKP, chieu, chieuCua, CHIEU, GIA_CHIEU, themKhi } from './quan.js';
import { NGU, VONG, taoNgu, themVao, capNhatNgu, aiLinh, doiSk, songTv, tam, haCo, nhatCo, DOI_HINH, LENH } from './ngu.js';
import { BAI } from './bai.js';
import * as TIEN from './tien.js';
import { datLookPhong, anhVat } from './anh-do.js';
import { DK, DO_KHO, datDoKho, apDoKho, khonCapNhat } from './khon.js';
import { boDo, GIONG, NGUOI_MAU, PHE } from '../trang-phuc.js';
import { getAC, amOut, khiBam } from '../am-thanh.js';

const $ = (id) => document.getElementById(id);
const CHARS = await (async () => { const t = await (await fetch('./src/render/chars-data.js')).text(); return new Function(t + ';return CHARS;')(); })();
const LOOK = Object.fromEntries(CHARS.map((c) => [c.id, c.look]));
datLookPhong(LOOK.phong);

/* ---------- âm thanh tự tạo ---------- */
function am(kieu, k = 1) {
  const AC = getAC(); if (!AC || k < .05) return; const o = AC.createGain(), t = AC.currentTime; o.gain.value = Math.min(1.2, k); o.connect(amOut());
  const tone = (f, d, type = 'square', v = .12, f2) => { const os = AC.createOscillator(), g = AC.createGain(); os.type = type; os.frequency.setValueAtTime(f, t); if (f2) os.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); os.connect(g).connect(o); os.start(t); os.stop(t + d); };
  const noise = (d, f, v = .2, q = 1) => { const b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length); const s = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = q; g.gain.value = v; s.buffer = b; s.connect(fl).connect(g).connect(o); s.start(t); };
  ({ do: () => { tone(820, .12, 'square', .06); noise(.08, 2400, .15); }, gat: () => { tone(1500, .35, 'sine', .14); tone(2250, .3, 'sine', .08); noise(.06, 4000, .2); },
    trung: () => { noise(.12, 500, .35, .8); tone(150, .1, 'sine', .22, 70); },
    trungN: () => { noise(.2, 320, .5, .7); tone(110, .22, 'sine', .4, 45); noise(.05, 2600, .15); },
    ha: () => { tone(80, .4, 'sine', .45, 38); noise(.3, 240, .35, .6); },
    lien: () => tone(660, .08, 'triangle', .07, 990), vung: () => noise(.16, 1200, .1, .6), ne: () => noise(.2, 700, .08, .5), ho: () => { tone(180, .5, 'sawtooth', .1, 140); tone(270, .5, 'sawtooth', .06, 210); },
    trong: () => { tone(90, .35, 'sine', .3, 50); noise(.1, 200, .2); }, ten: () => noise(.08, 3000, .06, 2), co: () => tone(520, .25, 'triangle', .1, 260), thang: () => [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, .3, 'triangle', .1), i * 140)) })[kieu]?.();
}

/* ---------- cảm giác đòn: khựng hình, rung máy, chậm hình, vệt chém, liên hoàn ---------- */
const DON = { khung: 0, rung: 0, cham: 0, lien: 0, lienT: 0 };
const khung = (t) => { DON.khung = Math.max(DON.khung, t); };
const rung = (a) => { DON.rung = Math.max(DON.rung, a); };
const cham = (t) => { DON.cham = Math.max(DON.cham, t); };
const rungMay = (ms) => { try { navigator.vibrate?.(ms); } catch { /* */ } };
const gan = (u) => (phong ? Math.max(0, 1 - Math.hypot(u.root.position.x - phong.root.position.x, u.root.position.z - phong.root.position.z) / 22) : 1);
const VET = [], VET_G = new THREE.RingGeometry(.75, 1.2, 24, 1, -1.2, 2.4);
function vet(u, nang) {
  const m = new THREE.Mesh(VET_G, new THREE.MeshBasicMaterial({ color: nang ? '#ffcf7a' : '#fff4dc', transparent: true, opacity: .75, side: THREE.DoubleSide, depthWrite: false, depthTest: false }));
  m.renderOrder = 5;
  const s = (u.P.tam || 1.2) * (nang ? 1.15 : .9);
  m.position.copy(u.root.position); m.position.y += nang ? 1.1 : 1.35; m.rotation.set(-Math.PI / 2 + (nang ? .25 : -.35), 0, u.huong - Math.PI / 2, 'YXZ');
  m.scale.setScalar(s * .7); scene.add(m); VET.push({ m, t: 0, s });
}
const VONG_G2 = new THREE.RingGeometry(.85, 1, 32);
function vongDat(x, z, r) {
  const m = new THREE.Mesh(VONG_G2, new THREE.MeshBasicMaterial({ color: '#f2dcae', transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, nen(x, z) + .06, z); scene.add(m); VET.push({ m, t: 0, s: r, dat: true });
  tia(new THREE.Vector3(x, nen(x, z) + .2, z), '#c8a878', 16);
}
function lienHoan(tang) {
  if (!tang) { DON.lien = 0; $('lienHoan').classList.remove('hien'); return; }
  DON.lien++; DON.lienT = 1.8;
  if (DON.lien >= 2) { const e = $('lienHoan'); e.innerHTML = `<b>${DON.lien}</b> liên hoàn`; e.classList.remove('nay'); void e.offsetWidth; e.classList.add('hien', 'nay'); }
  if (DON.lien >= 3 && phong) { themKhi(phong, 2); if (DON.lien % 5 === 0) am('lien'); }
}

/* ---------- hiệu ứng: tia lửa, chữ nổi ---------- */
const TIA = [], TIA_G = new THREE.BoxGeometry(.04, .04, .04);
function tia(p, mau = '#ffd060', n = 10) {
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(TIA_G, new THREE.MeshBasicMaterial({ color: mau })); m.position.copy(p); scene.add(m); TIA.push({ m, v: new THREE.Vector3((Math.random() - .5) * 5, Math.random() * 4, (Math.random() - .5) * 5), t: 0 }); }
}
const _sp = new THREE.Vector3();
function chu(p, txt, mau = '#fff', to = 18) {
  const d = document.createElement('div'); d.className = 'noi'; d.textContent = txt; d.style.color = mau; d.style.fontSize = to + 'px'; $('chuNoi').append(d);
  CHU.push({ d, p: p.clone().add(new THREE.Vector3(0, 2.2, 0)), t: 0 });
}
const CHU = [];
const ngucU = (u) => u.root.position.clone().add(new THREE.Vector3(0, 1.3, 0));

/* ---------- đạn: tên, đá ném ---------- */
const DAN = [], TEN_G = new THREE.CylinderGeometry(.012, .012, .7, 4).rotateX(Math.PI / 2), DA_G = new THREE.IcosahedronGeometry(.07, 0);
function phong_(att, tx, ty, tz, loai) {
  const p = att.root.position.clone().add(new THREE.Vector3(0, 1.45, 0)), d = Math.hypot(tx - p.x, tz - p.z), sp = loai === 'da' ? 16 : 24, tt = Math.max(.15, d / sp);
  const sai = loai === 'da' ? .3 : (1 - att.skill) * 1.2;
  const v = new THREE.Vector3((tx - p.x) / tt + (Math.random() - .5) * sai, (ty - p.y + 4.9 * tt * tt) / tt, (tz - p.z) / tt + (Math.random() - .5) * sai);
  const m = new THREE.Mesh(loai === 'da' ? DA_G : TEN_G, tm(loai === 'da' ? '#7d7f78' : '#3a2417')); m.position.copy(p); scene.add(m);
  DAN.push({ m, p, v, att, loai, t: 0 }); if (loai !== 'da') am('ten');
}
nghe('ban', (u) => { const v = u.mucTieu; if (!v) return; const lead = .25; phong_(u, v.root.position.x + v.vt.x * lead, nen(v.root.position.x, v.root.position.z) + 1.1, v.root.position.z + v.vt.z * lead, 'ten'); });
function capNhatDan(dt) {
  for (let i = DAN.length - 1; i >= 0; i--) {
    const b = DAN[i]; b.t += dt; b.v.y -= 9.8 * dt; b.p.addScaledVector(b.v, dt); b.m.position.copy(b.p);
    if (b.loai !== 'da') b.m.lookAt(_sp.copy(b.p).add(b.v)); else b.m.rotation.x += dt * 10;
    let het = b.t > 4 || b.p.y < nen(b.p.x, b.p.z) || b.p.y < NUOC.y;
    if (!het) for (const u of QUAN) {
      if (u.phe === b.att.phe || !songSot(u) || u.st === 'nga') continue;
      const dx = b.p.x - u.root.position.x, dz = b.p.z - u.root.position.z, y = b.p.y - u.root.position.y;
      if (Math.hypot(dx, dz) < (u.ky ? .7 : .42) && y > .2 && y < (u.ky ? 3 : 1.95)) {
        if (b.loai === 'da') { const r = nhanDon(b.att, u, { sat: 4, tru: 22, kieu: 'dap' }); if (r === 'trung' && u.st === 'trung') u.atk = null; }
        else nhanDon(b.att, u, { ten: true, sat: b.att.P.sat, tru: b.att.P.tru, xuyenGiap: !!b.att.P.xuyenGiap });
        het = true; break;
      }
    }
    if (!het && b.loai === 'da') for (const n of NGU) if (n.phe !== b.att.phe && n.co && !n.co.roi && n.co.nguoi) {   // ném trúng cờ
      n.co.g.localToWorld(_sp.set(0, 1.4, 0)); if (_sp.distanceTo(b.p) < .4) { haCo(n); chu(_sp, 'Hạ cờ!', '#ffd060'); het = true; break; }
    }
    if (!het && b.loai === 'da' && CO_CHE && !CO_CHE.userData.do && Math.hypot(b.p.x - CO_CHE.position.x, b.p.z - CO_CHE.position.z) < .45 && b.p.y < CO_CHE.position.y + 4.3) { chemCo(10, b.att); het = true; }
    if (het) { scene.remove(b.m); DAN.splice(i, 1); }
  }
}

/* ---------- loại lính ---------- */
const MAU_DAN = [['#3d4d6e', '#5a3420'], ['#7a4527', '#3a2417'], ['#9c7a52', '#5a3420'], ['#5e7f69', '#3a2417'], ['#6c7f9c', '#5a3420'], ['#a0673f', '#26324a']];
let soLinh = 0;
const LOAI = {
  phong: () => { const t = TIEN.loaiPhong(); return { look: LOOK.phong, D: boDo('danBinh', { ...GIONG[0].do, vk: t.vk, ...(t.giapMac ? { giap: t.giapMac, mauGiap: '#5a3420' } : {}) }), vk2: t.vk2, giap: t.giap, hp: t.hp, tru: t.tru, la: 1, ten: 'Phong' }; },
  da: () => ({ look: LOOK.khai, D: boDo('danBinh', GIONG[1].do), hp: 90, tru: 75, skill: .55, la: 2, ten: 'Đá' }),
  dan: (vk) => { const i = soLinh++ % 6, ng = ['linh1', 'linh2', 'linh3'][i % 3]; return { look: { ...NGUOI_MAU[ng], hs: ['short', 'buzz', 'spiky'][i % 3] }, D: boDo('danBinh', { vk, ao: MAU_DAN[i][0], khan: MAU_DAN[i][1] }), hp: 65, tru: 50, skill: .4 }; },
  giacDao: () => ({ look: NGUOI_MAU.linh2, D: boDo('nguyen', { vk: 'daoDai' }), giap: 1, hp: 50, tru: 45, skill: .35 }),
  giacGuom: () => ({ look: NGUOI_MAU.linh1, D: boDo('nguyen', { vk: 'guom', aoNgoai: '#7a4527' }), giap: 1, hp: 45, tru: 40, skill: .35 }),
  giacCung: () => ({ look: NGUOI_MAU.linh3, D: boDo('nguyen', { vk: 'cung', aoNgoai: undefined, vat: false }), giap: 0, hp: 35, tru: 30, skill: .5 }),
  hanKhien: () => ({ look: NGUOI_MAU.linh1, D: boDo('han'), giap: 1, hp: 48, tru: 55, skill: .32 }),
  ky: () => ({ look: NGUOI_MAU.linh3, D: boDo('kyNguyen', { vk: 'giao' }), giap: 1, hp: 60, tru: 50, skill: .4, ky: 'nguyen' }),
  cq: (vk) => { const i = soLinh++ % 3; return { look: NGUOI_MAU[['linh1', 'linh2', 'linh3'][i]], D: boDo('chinhQuan', { vk }), giap: 1, hp: 85, tru: 65, skill: .45 }; },
  tuongGiac: () => ({ look: { ...NGUOI_MAU.linh2, hs: 'buzz' }, D: boDo('nguyen', { vk: 'daoDai', dau: 'tru', giap: 'tuong', mauGiap: '#3a2417', choang: '#5a3420', aoNgoai: '#7a4527' }), giap: 2, hp: 200, tru: 130, skill: .72, la: 2, ten: 'Vạn hộ', tuong: true }),
  canVe: () => ({ look: NGUOI_MAU.linh1, D: boDo('nguyen', { vk: 'guom', dau: 'tru', giap: 'vay', mauGiap: '#4a4a4a' }), giap: 2, hp: 60, tru: 60, skill: .5 }),
  kyTa: () => ({ look: NGUOI_MAU.linh3, D: boDo('kyTran', { vk: 'mac', choang: undefined }), giap: 2, hp: 80, tru: 70, skill: .5, ky: 'tran' }),
  doiTruong: () => ({ look: NGUOI_MAU.linh3, D: boDo('nguyen', { vk: 'chuy', giap: 'vay', mauGiap: '#3a2417' }), giap: 2, hp: 120, tru: 90, skill: .65, la: 2, ten: 'Đội trưởng' }),
};

/* ---------- trạng thái trò chơi ---------- */
let banhGhim = false, phong = null, ta = null, baiI = -1, bai = null, buocI = 0, dang = false, xong = false, banhMo = false, daNem = 10, lanGuc = 0;
const moc = lamMoc('#d0a540'), moc2 = lamMoc('#b23a2c');
const THUYEN = [];
let benBat = false, mucBen = 0, CO_CHE = null;
const TOAN = { t: 0, p: new THREE.Vector3() };
$('toanCanh').addEventListener('pointerdown', () => { TOAN.t = Math.min(TOAN.t, .2); });
function lamCoChe() {   // cờ tiết chế của tướng giặc: cột cao, lá cờ lớn, tua
  const g = new THREE.Group(), go = tm('#3a2417');
  const can = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, 4.2, 6), go); can.position.y = 2.1; g.add(can);
  const de = new THREE.Mesh(new THREE.CylinderGeometry(.35, .45, .3, 8), tm('#5a3420')); de.position.y = .15; g.add(de);
  const vai = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0, 10, 2), tm('#2a2a33', { side: THREE.DoubleSide })); vai.position.set(-.72, 3.5, 0); vai.rotation.y = Math.PI / 2; g.add(vai);
  const vien = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .12), tm('#c9a13a', { side: THREE.DoubleSide })); vien.position.set(-.75, 2.95, 0); vien.rotation.y = Math.PI / 2; g.add(vien);
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.08, .35, 6), tm('#b23a2c')); t.position.set(0, 4.05 - i * .02, 0); t.rotation.x = Math.PI; t.position.y = 4.3; g.add(t); }
  const mui = new THREE.Mesh(new THREE.ConeGeometry(.07, .3, 6), tm('#c9a13a')); mui.position.y = 4.45; g.add(mui);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  g.userData.vai = vai; g.userData.vaiCoChe = true; return g;
}
function chemCo(d, att) {
  const c = CO_CHE; if (!c || c.userData.do) return;
  c.userData.hp -= d; tia(c.position.clone().add(new THREE.Vector3(0, 1.4, 0)), '#ffe0a0', 8); am('do');
  if (c.userData.hp <= 0) { c.userData.do = true; c.userData.doT = 0; chu(c.position, 'CỜ ĐỔ!', '#ffd060', 30); phat('co-che-do', { att }); }
}
const G = {
  dem: {}, moc, moc2, thoiGian: 0,
  get phong() { return phong; }, get ta() { return ta; },
  dich: () => QUAN.filter((u) => u.phe === 'dich'),
  nuoc: (y) => { NUOC.y = y; },
  bo: () => { let z = -9; while (z < 6 && nen(0, z) < NUOC.y + .05) z += .1; return z; },   // mép nước
  taoPhong(x, z) {
    phong = taoQuan({ ...LOAI.phong(), phe: 'ta' }); phong.root.position.set(x, 0, z); phong.huong = Math.PI; phong.khi = 30;
    TIEN.apDung(phong); TIEN.batDau({ get phong() { return phong; }, get ta() { return ta; }, chu, am, doiSk });
  },
  taoNguTa(x, z) {
    ta = taoNgu({ ten: 'Ngũ của Phong', phe: 'ta', mau: '#b23a2c', sk: 60 }); themVao(ta, phong);
    const ds = [LOAI.da(), LOAI.dan('khienDao'), LOAI.dan('khienDao'), LOAI.dan('khienDao'), LOAI.dan('giao'), LOAI.dan('giao'), LOAI.dan('no')];
    ds.forEach((o, i) => { const u = taoQuan({ ...o, phe: 'ta' }); u.root.position.set(x + (i % 4 - 1.5) * 1.1, 0, z + Math.floor(i / 4) * 1.1); u.huong = Math.PI; themVao(ta, u, i === 1); });
    ta.lenh = 'theo';
  },
  taoDich(loai, x, z, n, cam = false) {
    const o = LOAI[loai](), u = taoQuan({ ...o, phe: 'dich' }); u.root.position.set(x, 0, z); u.huong = 0; if (o.tuong) u.tuong = true; u.loai = loai; apDoKho(u);
    if (n) themVao(n, u, cam && !!n.co); return u;
  },
  nguDich({ ten, lenh = 'xong', x = 0, z = 0, huong = 0, doiHinh = 'tudo', dich, co = true }) {
    const n = taoNgu({ ten, phe: 'dich', mau: '#3a2417', lenh, doiHinh, sk: 55, co });
    n.neo.set(x, 0, z); n.huong = huong; if (dich) n.dich.set(dich[0], 0, dich[1]); else n.dich.set(x, 0, z + 6);
    if (lenh === 'xong' && !dich) n.dich.copy(ta ? tam(ta) : new THREE.Vector3(0, 0, 4));
    return n;
  },
  thuyen(x, hoa) { const g = lamThuyen(); const z = G.bo() - 1.6; g.position.set(x, NUOC.y, z - 12); scene.add(g); THUYEN.push({ g, x, z, hoa, t: 0, da: false }); am('trong'); },
  batBen() { benBat = true; mucBen = 0; },
  nguTa({ ten, x, z, huong = Math.PI, doiHinh = 'tudo', lenh = 'giu', loai, mau = '#7a4527', co = true }) {   // ngũ ta do máy cầm (hàng ta, kỵ ta)
    const n = taoNgu({ ten, phe: 'ta', mau, lenh, doiHinh, sk: 60, co }); n.neo.set(x, 0, z); n.huong = huong;
    loai.forEach((l, i) => { const [k, vk] = l.split(':'), o = vk ? LOAI[k](vk) : LOAI[k](); const u = taoQuan({ ...o, phe: 'ta' }); u.root.position.set(x + (i % 4 - 1.5) * .9, 0, z + (Math.floor(i / 4) - .5) * 1.1); u.huong = huong; themVao(n, u, i === 0 && co); });
    return n;
  },
  coChe(x, z, hp = 80) { CO_CHE = lamCoChe(); CO_CHE.position.set(x, nen(x, z), z); scene.add(CO_CHE); CO_CHE.userData.hp = hp; CO_CHE.userData.hpMax = hp; return CO_CHE; },
  get coDo() { return !!CO_CHE?.userData.do; },
  toanCanh(p, chuTo, cau) {   // cắt cảnh toàn cảnh 2–3 giây (GDD §8.9)
    TOAN.t = 2.8; TOAN.p.copy(p); document.body.classList.add('tc'); $('tcChu').textContent = chuTo; $('tcCau').innerHTML = cau || ''; $('toanCanh').classList.add('hien'); am('trong');
  },
  get dauTuong() { return VONG.on; },
  veBuoc(i) { buocI = i - 1; sangBuoc(); }, get buoc() { return buocI; }, kheT: 0,
  khe: 0,
  get doKho() { return DK.p; },
  banner(to, nho = '') { const b = $('dotBan'); b.innerHTML = `<b>${to}</b>${nho ? `<span>${nho}</span>` : ''}`; b.classList.remove('hien'); void b.offsetWidth; b.classList.add('hien'); am('trong'); },
  noi(s) { $('noi').innerHTML = s; $('noi').classList.remove('hien'); void $('noi').offsetWidth; $('noi').classList.add('hien'); },
  thua(ly) { ketThuc(false, ly); }, thang() { ketThuc(true); },
};

/* ---------- sự kiện → hiệu ứng, đếm ---------- */
nghe('do', ({ att, def }) => { am('do', gan(def)); if (def === phong || att === phong) { khung(.04); rung(.04); } tia(ngucU(def), '#ffe0a0', 6); if (def === phong) G.dem.do = (G.dem.do || 0) + 1; });
nghe('gat', ({ att, def }) => { am('gat', gan(def)); if (def === phong) { khung(.13); rung(.1); cham(.35); rungMay(40); } tia(ngucU(def), '#fff6c0', 18); chu(def.root.position, 'GẠT!', '#ffe07a', 22); if (def === phong) G.dem.gat = (G.dem.gat || 0) + 1; });
nghe('ne-trung', (u) => { if (u === phong) { G.dem.neDo = (G.dem.neDo || 0) + 1; chu(u.root.position, 'Né!', '#bfe8ff'); } });
nghe('ne', () => am('ne'));
nghe('trung', ({ att, def, dmg, sau, nang, ten }) => {
  am(nang ? 'trungN' : 'trung', gan(def)); tia(ngucU(def), nang ? '#ffb070' : '#c0392b', nang ? 12 : 5);
  if (att === phong) { themKhi(phong, 3); khung(nang ? .1 : .05); rung(nang ? .14 : .05); rungMay(nang ? 35 : 15); lienHoan(true); }
  if (def === phong) { khung(.07); rung(nang ? .22 : .12); rungMay(60); lienHoan(false); }
  if (sau) chu(def.root.position, 'Sau lưng!', '#ffb070', 14); if (def === phong) $('dau').style.opacity = .55; });
nghe('vung-gio', ({ u, m, cx, cz }) => {
  am('vung', gan(u)); if (u.atk && !u.atk.ban && !m?.aoe && (u === phong || gan(u) > .55)) vet(u, u.atk.nang);
  if (m?.aoe) vongDat(cx, cz, m.aoe);
  if (m?.rung && u === phong) { rung(.12 + m.rung * .12); khung(.06 * m.rung); rungMay(40 * m.rung); }
});
nghe('ket', ({ u, ten }) => { if (u === phong || gan(u) > .6) chu(u.root.position, ten, u === phong ? '#ffe7a8' : '#ffb0a0', u === phong ? 19 : 14); });
nghe('chieu', ({ u, ten }) => {
  am('ho', gan(u)); chu(u.root.position, ten.toUpperCase() + '!', u === phong ? '#ff9a3a' : '#ff6a5a', u === phong ? 28 : 18);
  if (u === phong) { cham(.3); rung(.08); tia(ngucU(u), '#ffd060', 20); }
});
nghe('choang', (u) => chu(u.root.position, 'Choáng!', '#ffffff', 16));
nghe('ra', ({ u, att, bat }) => {
  if (bat) { G.dem.bat = (G.dem.bat || 0) + 1; chu(u.root.position, 'Bắt sống · +công', '#ffd060', 18); }
  if (att === phong) {
    themKhi(phong, u.la === 2 ? 30 : 8); am('ha'); khung(.12); rung(.18); rungMay(50);
    const conLai = QUAN.filter((v) => v.phe === 'dich' && songSot(v)).length;
    if (u.la === 2 || u.tuong || conLai === 0) { cham(.9); rung(.3); }
  }
  if (u === phong) phongGuc();
});
nghe('len', (u) => chu(u.root.position, '!', '#ff4a3a', 30));
nghe('ho-lenh', (u) => { am('ho', gan(u)); chu(u.root.position, 'VÂY LẤY NÓ!', '#ff7a5a', 22); });
nghe('mat-dau', (u) => chu(u.root.position, 'Đội trưởng ngã! Bọn chúng hoảng.', '#ffd060', 18));
nghe('chan-ky', ({ u }) => { G.dem.chanKy = (G.dem.chanKy || 0) + 1; chu(u.root.position, 'Chặn kỵ!', '#ffd060', 22); am('gat'); });
nghe('quat', ({ v }) => chu(v.root.position, 'Bị quật!', '#ff8060', 14));
nghe('co-do', (n) => { am('co'); if (n.phe === 'ta') G.noi('Cờ ngũ đổ rồi! Nhặt lên (<kbd>E</kbd>) kẻo anh em hoảng.'); });
nghe('cuop-co', ({ n }) => { am('thang'); chu(phong.root.position, 'Cướp cờ · +công', '#ffd060', 20); });
nghe('vo-tran', (n) => { chu(tam(n), n.phe === 'dich' ? 'Giặc vỡ trận!' : 'Ngũ vỡ!', n.phe === 'dich' ? '#ffd060' : '#ff6040', 24); if (n === ta && dang) G.thua('Ngũ vỡ trận, bỏ chạy cả.'); });
function phongGuc() {
  if (!dang) return;
  if (VONG.on && VONG.a === phong) {   // thua đấu tướng: bị đẩy ra khỏi vòng, không chết
    hetDau('Thua đấu tướng. Phong bị đẩy ra khỏi vòng; sĩ khí ngũ giảm. Còn cách khác: chém đổ cờ tiết chế.');
    if (ta) doiSk(ta, -25);
    setTimeout(() => { if (!dang) return; phong.hp = phong.hpMax * .35; phong.tru = phong.truMax * .6; phong.st = 'tudo'; phong.vong.visible = true; phong.bar.visible = true; }, 1500);
    return;
  }
  lanGuc++;
  if (lanGuc === 1 && ta && songTv(ta).some((u) => u.la === 2)) {   // Đá kéo dậy một lần
    G.noi('Đá: "Dậy! Chưa xong đâu!" (Đá kéo cậu dậy – lần sau thì không ai kéo nữa)');
    setTimeout(() => { if (!dang) return; phong.hp = phong.hpMax * .45; phong.tru = phong.truMax; phong.st = 'tudo'; phong.vong.visible = true; }, 1800);
  } else setTimeout(() => G.thua('Phong gục. Phạm Ngũ Lão: "Đứng dậy, làm lại."'), 1200);
}

/* ---------- nhập liệu ---------- */
const PHIM = {}, BAM = new Set();
addEventListener('keydown', (e) => { if (e.repeat) return; const k = e.key.toLowerCase(); PHIM[k] = true; BAM.add(k); if ([' ', 'tab'].includes(k)) e.preventDefault(); });
addEventListener('keyup', (e) => { PHIM[e.key.toLowerCase()] = false; });
const CAN = { x: 0, y: 0 };   // cần ảo
{ const j = $('can'), nub = $('nub'); let id = null, c0 = null;
  j.addEventListener('pointerdown', (e) => { id = e.pointerId; j.setPointerCapture(id); const r = j.getBoundingClientRect(); c0 = [r.left + r.width / 2, r.top + r.height / 2]; mv(e); });
  const mv = (e) => { if (e.pointerId !== id) return; let x = (e.clientX - c0[0]) / 50, y = (e.clientY - c0[1]) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } CAN.x = x; CAN.y = y; nub.style.transform = `translate(${x * 40}px,${y * 40}px)`; };
  j.addEventListener('pointermove', mv); const len = () => { id = null; CAN.x = CAN.y = 0; nub.style.transform = ''; }; j.addEventListener('pointerup', len); j.addEventListener('pointercancel', len); }
document.querySelectorAll('[data-k]').forEach((b) => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); PHIM[k] = true; BAM.add(k); b.classList.add('on'); });
  const up = () => { PHIM[k] = false; b.classList.remove('on'); }; b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
});
// camera kéo xoay
const ORB = { yaw: 0, pitch: .5, dist: 7.5 };
{ let d = null; const c = $('c');
  c.addEventListener('pointerdown', (e) => { d = [e.clientX, e.clientY, e.pointerId]; });
  addEventListener('pointermove', (e) => { if (!d || d[2] !== e.pointerId) return; ORB.yaw -= (e.clientX - d[0]) * .006; ORB.pitch = Math.max(.25, Math.min(1.2, ORB.pitch + (e.clientY - d[1]) * .004)); d[0] = e.clientX; d[1] = e.clientY; });
  addEventListener('pointerup', () => { d = null; });
  c.addEventListener('wheel', (e) => { ORB.dist = Math.max(6, Math.min(16, ORB.dist * (1 + Math.sign(e.deltaY) * .08))); e.preventDefault(); }, { passive: false }); }
const camTruoc = () => new THREE.Vector3(-Math.sin(ORB.yaw), 0, -Math.cos(ORB.yaw));

/* ---------- lệnh ngũ ---------- */
function raLenh(l) {
  if (!ta) return;
  const f = camTruoc();
  if (l === 'theo') ta.lenh = 'theo';
  if (l === 'giu') { ta.lenh = 'giu'; const ds = songTv(ta).filter((u) => u !== phong), c = ds.reduce((a, u) => a.add(u.root.position), new THREE.Vector3()).divideScalar(Math.max(1, ds.length)); ta.neo.set(c.x, 0, c.z); ta.huong = Math.atan2(f.x, f.z); }
  if (l === 'xong') { ta.lenh = 'xong'; ta.dich.set(phong.root.position.x + f.x * 8, 0, phong.root.position.z + f.z * 8); }
  if (l === 'rut') ta.lenh = 'rut';
  chu(phong.root.position, LENH[l] + '!', '#bff0d8', 16); hienLenh();
}
function doiHinh(k) {
  if (!ta) return; ta.doiHinh = k;
  if (ta.lenh === 'giu') { const f = camTruoc(); ta.huong = Math.atan2(f.x, f.z); }
  chu(phong.root.position, DOI_HINH[k], '#bff0d8', 16); hienLenh();
}
function hienLenh() { if (!ta) return; $('lenhNow').textContent = `${LENH[ta.lenh] || ta.lenh} · ${DOI_HINH[ta.doiHinh]}`; $('banh').addEventListener('pointerdown', (e) => { if (e.target.id === 'banh' || e.target.classList.contains('vong')) banhGhim = false; });
document.querySelectorAll('#banh [data-dh]').forEach((b) => b.classList.toggle('on', b.dataset.dh === ta.doiHinh)); document.querySelectorAll('#banh [data-l]').forEach((b) => b.classList.toggle('on', b.dataset.l === ta.lenh)); }
document.querySelectorAll('#banh [data-dh]').forEach((b) => b.addEventListener('pointerdown', (e) => { e.stopPropagation(); doiHinh(b.dataset.dh); }));
document.querySelectorAll('#banh [data-l]').forEach((b) => b.addEventListener('pointerdown', (e) => { e.stopPropagation(); raLenh(b.dataset.l); }));

function dieuKhien(dt) {
  const u = phong; if (!u || !songSot(u)) { BAM.clear(); return; }
  // bánh lệnh
  if (BAM.has('lenh')) banhGhim = !banhGhim;
  const mo = !!ta && (!!PHIM.o || banhGhim);
  if (mo !== banhMo) { banhMo = mo; $('banh').classList.toggle('mo', mo); document.body.classList.toggle('banhMo', mo); }
  const DHK = ['tudo', 'hangKhien', 'muiGiao', 'tan', 'vong', 'hangBan'];
  for (let i = 1; i <= 6; i++) if (BAM.has(String(i))) { if (banhMo || i > 4) doiHinh(DHK[i - 1]); else TIEN.dungNhanh(i - 1); }   // 1–4: ô nhanh khi không mở vòng lệnh
  for (const [k, l] of [['z', 'theo'], ['x', 'giu'], ['c', 'xong'], ['v', 'rut']]) if (BAM.has(k)) raLenh(l);
  // đi
  let ix = (PHIM.d || PHIM.arrowright ? 1 : 0) - (PHIM.a || PHIM.arrowleft ? 1 : 0) + CAN.x, iz = (PHIM.s || PHIM.arrowdown ? 1 : 0) - (PHIM.w || PHIM.arrowup ? 1 : 0) + CAN.y;
  const l = Math.hypot(ix, iz); if (l > 1) { ix /= l; iz /= l; }
  const s = Math.sin(ORB.yaw), c = Math.cos(ORB.yaw), dx = ix * c + iz * s, dz = -ix * s + iz * c;
  const chay = PHIM.shift && u.the > 5 && u.st === 'tudo', v = chay ? 6.2 : 4.2;
  u.vt.set(dx * v, 0, dz * v); if (chay && l > .2) u.the -= 9 * dt * (u.theK || 1);
  // đối thủ gần nhất phía trước
  const gan = QUAN.filter((v) => v.phe !== u.phe && songSot(v)).map((v) => ({ v, d: kc(u, v) })).sort((a, b) => a.d - b.d);
  const khoa = gan.find(({ v, d }) => d < 4.5 && (d < 2.2 || (() => { const f = huongToi(u), x = v.root.position.x - u.root.position.x, z = v.root.position.z - u.root.position.z; return (f.x * x + f.z * z) / d > .2; })()))?.v;
  u.mucTieu = khoa || null;
  if (u.st === 'do' && khoa) quayVe(u, khoa.root.position.x, khoa.root.position.z, .3);
  else if (l > .15 && (u.st === 'tudo' || u.st === 'do')) quayVe(u, u.root.position.x + dx, u.root.position.z + dz, .3);
  // đánh / bắt sống
  if (BAM.has('j')) {
    const cho = gan.find(({ v, d }) => v.st === 'cho' && d < 1.9)?.v;
    if (cho && u.st === 'tudo') { quayVe(u, cho.root.position.x, cho.root.position.z); raKhoi(cho, u, true); themKhi(u, 15); }
    else { if (khoa) quayVe(u, khoa.root.position.x, khoa.root.position.z); danh(u, false); }
  }
  if (BAM.has('k')) { if (khoa) quayVe(u, khoa.root.position.x, khoa.root.position.z); danh(u, true); }
  doDon(u, !!PHIM.l);
  if (BAM.has(' ')) ne(u, dx, dz);
  if (BAM.has('r')) { if (khoa) quayVe(u, khoa.root.position.x, khoa.root.position.z); if (!chieu(u) && chieuCua(u.vk) && u.khi < GIA_CHIEU) chu(u.root.position, `Cần ${GIA_CHIEU} Khí`, '#c8b183', 14); }
  if (BAM.has('q') && u.vk2 && u.st === 'tudo') { doiVK(u); TIEN.doiTay(u); hienVk(); }
  if (BAM.has('f') && daNem > 0 && u.st === 'tudo') {
    const t = gan.find(({ v, d }) => d < 18 && (() => { const f = huongToi(u), x = v.root.position.x - u.root.position.x, z = v.root.position.z - u.root.position.z; return (f.x * x + f.z * z) / d > .6; })())?.v;
    const f = huongToi(u), tx = t ? t.root.position.x : u.root.position.x + f.x * 10, tz = t ? t.root.position.z : u.root.position.z + f.z * 10;
    // ném vào cờ nếu kẻ đó cầm cờ
    const ty = t ? (t.ngu?.co?.nguoi === t ? t.root.position.y + 1.9 : t.root.position.y + 1.1) : nen(tx, tz) + 1;
    phong_(u, tx, ty, tz, 'da'); daNem--; hienVk();
  }
  const giaHo = u.hoVang ? 30 : 40;
  if (BAM.has('h') && u.khi >= giaHo && ho(u)) {
    u.khi -= giaHo; u.sauHo = true; am('ho'); chu(u.root.position, 'SÁT THÁT!', '#ff6a3a', 30); G.dem.ho = (G.dem.ho || 0) + 1;
    const xa = u.hoVang ? 4 : 0;
    for (const n of NGU) if (songTv(n).some((v) => kc(v, u) < (n.phe === u.phe ? 10 : 8) + xa)) doiSk(n, n.phe === u.phe ? 25 : -10);
  }
  if (BAM.has('e') && !VONG.on) {   // thách đấu tướng
    const t = QUAN.find((v) => v.tuong && v.phe !== u.phe && songSot(v) && kc(v, u) < 3.4);
    if (t) batDauDau(u, t);
  }
  if (BAM.has('e')) for (const n of NGU) if (n.co?.roi && Math.hypot(n.co.g.position.x - u.root.position.x, n.co.g.position.z - u.root.position.z) < 2) { nhatCo(n, u); break; }
  BAM.clear();
}

/* ---------- đấu tướng (GDD §8.5) ---------- */
function batDauDau(a, b) {
  VONG.on = true; VONG.a = a; VONG.b = b; VONG.c.set((a.root.position.x + b.root.position.x) / 2, 0, (a.root.position.z + b.root.position.z) / 2);
  if (b.ngu) b.ngu.lenh = 'dau';
  $('vongDau').style.display = ''; G.dem.dauTuong = 1;
  G.noi(`<b>${b.ten}</b> nhận lời thách! Hai bên lùi lại thành vòng. Đừng chạy ra khỏi vòng.`); am('ho');
}
function hetDau(ly) {
  if (!VONG.on) return; VONG.on = false; $('vongDau').style.display = 'none';
  if (VONG.b?.ngu && songSot(VONG.b)) VONG.b.ngu.lenh = 'giu';
  if (ly) G.noi(ly);
}
nghe('trung', ({ att, def }) => { if (!VONG.on) return; if (att === VONG.a && def === VONG.b && ta) { doiSk(ta, 2); chu(def.root.position, 'Hô!', '#ffd060', 14); } if (att === VONG.b && def === VONG.a && ta) doiSk(ta, -1); });
nghe('ra', ({ u }) => {
  if (u.tuong) { G.dem.tuongRa = 1; hetDau(); for (const n of NGU) if (n.phe === u.phe) doiSk(n, -100); }
});
nghe('co-che-do', () => { for (const n of NGU) if (n.phe === 'dich') doiSk(n, -100); });

/* ---------- vòng bài ---------- */
function batDau(i) {
  donSan(); baiI = i; bai = BAI[i]; buocI = -1; G.dem = {}; lanGuc = 0; daNem = 10; xong = false; benBat = false; G.thoiGian = 0;
  $('menu').style.display = 'none'; $('ketqua').style.display = 'none'; $('hud').style.display = '';
  ORB.yaw = bai.yaw ?? 0; bai.dung(G); dang = true; $('tenBai').textContent = bai.ten;
  $('hudNgu').style.display = ta ? '' : 'none'; $('btnLenh').style.display = ta ? '' : 'none'; $('hudBen').style.display = benBat ? '' : 'none'; $('hudKhe').style.display = bai.khe ? '' : 'none';
  sangBuoc(); hienVk(); hienLenh(); am('trong');
}
function sangBuoc() {
  buocI++; const b = bai.buoc[buocI];
  if (!b) return ketThuc(true);
  if (b.dem && !b.kiem) { const [k, n] = b.dem; b.kiem = (G) => (G.dem[k] || 0) >= n; b.tienDo = (G) => `${Math.min(n, G.dem[k] || 0)}/${n}`; }
  b.vao?.(G); $('loi').innerHTML = b.loi; $('buoc').textContent = `Bước ${buocI + 1}/${bai.buoc.length}`;
}
function donSan() {
  for (const u of [...QUAN]) { scene.remove(u.root); scene.remove(u.bar); }
  QUAN.length = 0; NGU.length = 0; for (const b of DAN) scene.remove(b.m); DAN.length = 0; for (const t of THUYEN) scene.remove(t.g); THUYEN.length = 0;
  VONG.on = false; $('vongDau').style.display = 'none'; CO_CHE = null; TOAN.t = 0; $('toanCanh').classList.remove('hien'); G.khe = 0;
  phong = null; ta = null; moc.an(); moc2.an(); $('chuNoi').innerHTML = ''; CHU.length = 0;
  for (const o of [...scene.children]) if (o.userData?.vai) scene.remove(o);   // cờ rơi
}
function ketThuc(thang, ly = '') {
  if (!dang) return; dang = false; xong = true; banhGhim = false; banhMo = false; $('banh').classList.remove('mo'); document.body.classList.remove('banhMo');
  $('ketqua').style.display = 'flex'; $('kqTieuDe').textContent = thang ? 'Đạt' : 'Chưa đạt';
  $('kqLoi').innerHTML = thang ? `<b>Phạm Ngũ Lão:</b> ${bai.het}` : ly;
  const ha = QUAN.filter((u) => u.phe === 'dich' && !songSot(u)).length, mat = QUAN.filter((u) => u.phe === 'ta' && !songSot(u) && u !== phong).length;
  $('kqSo').innerHTML = `Hạ / bắt: <b>${ha}</b> · Bắt sống: <b>${G.dem.bat || 0}</b> · Gạt: <b>${G.dem.gat || 0}</b> · Quân ta ngã: <b>${mat}</b><div class="kqTien">${TIEN.ketBai(baiI, thang)}</div>`;
  $('kqTiep').style.display = thang && baiI < BAI.length - 1 ? '' : 'none';
  if (thang) { am('thang'); try { localStorage.setItem('xk_santap', String(Math.max(+localStorage.getItem('xk_santap') || 0, baiI + 1))); } catch { /* */ } }
}
const moTui = (tab) => { $('tuiNen').style.display = 'flex'; TIEN.veTui($('tui'), tab); };
$('tui').addEventListener('dong', () => { if ($('menu').style.display !== 'none') veMenu(); });
$('kqTui').onclick = () => moTui('nv'); $('moTui').onclick = () => moTui('nv');
let xemCS = false;   // đang đọc thuyết minh chỉ số: dừng trận
function moCS(k) { xemCS = true; $('csPop').innerHTML = TIEN.moTaChiSo(k, phong) + '<button id="csDong">Đã hiểu · chơi tiếp</button>'; $('csPop').style.display = 'block'; $('csDong').onclick = dongCS; }
function dongCS() { xemCS = false; $('csPop').style.display = 'none'; }
document.querySelectorAll('[data-cs]').forEach((e) => e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); ev.preventDefault(); moCS(e.dataset.cs); }));
$('kqLai').onclick = () => batDau(baiI); $('kqTiep').onclick = () => batDau(baiI + 1); $('kqMenu').onclick = () => { donSan(); veMenu(); };
function veMenu() {
  $('moTui').innerHTML = `Túi đồ · Lò rèn <small>Cấp ${TIEN.S.cap} · ${TIEN.S.dong} đồng${TIEN.S.diem || TIEN.S.netCho.length ? ' · có điểm chờ cộng' : ''}</small>`;
  $('doKho').innerHTML = 'Độ khó: ' + Object.entries(DO_KHO).map(([k, d]) => `<button data-dk="${k}" class="${k === DK.k ? 'on' : ''}" title="${d.mo}">${d.ten}</button>`).join('') + `<small>${DK.p.mo}</small>`;
  $('doKho').onclick = (e) => { const b = e.target.closest('[data-dk]'); if (b) { datDoKho(b.dataset.dk); veMenu(); } };
  $('menu').style.display = 'flex'; $('hud').style.display = 'none'; $('ketqua').style.display = 'none'; dang = false;
  let mo = 0; try { mo = +localStorage.getItem('xk_santap') || 0; } catch { /* */ }
  $('dsBai').innerHTML = BAI.map((b, i) => `<button class="the" data-i="${i}"><b>${b.ten}</b><span>${b.mo}</span>${i < mo ? '<em>✓ đã đạt</em>' : ''}</button>`).join('');
  $('dsBai').querySelectorAll('button').forEach((b) => (b.onclick = () => batDau(+b.dataset.i)));
}

/* ---------- HUD ---------- */
const VK_TEN = (k) => VKP[k]?.ten || k;
function hienVk() { if (!phong) return; const c = chieuCua(phong.vk); $('vkNow').textContent = `${VK_TEN(phong.vk)}${phong.vk2 ? ' · Q: ' + VK_TEN(phong.vk2) : ''} · đá: ${daNem}${c ? ' · R: ' + CHIEU[c].ten : ''}`; }
const bar = (id, v) => { $(id).style.width = Math.max(0, Math.min(100, v)) + '%'; };
function veHud() {
  if (!phong) return;
  bar('bMau', phong.hp / phong.hpMax * 100); bar('bThe', phong.the / (phong.theMax || 100) * 100);
  const S = TIEN.S, full = S.cap >= TIEN.tran(); $('capNow').textContent = `Cấp ${S.cap}`; bar('bKn', full ? 100 : S.kn / TIEN.knCan(S.cap) * 100);
  const kh = S.nhanh.map((ma) => ma + ':' + (S.vp[ma] || 0)).join();
  if (kh !== veHud.oh) { veHud.oh = kh; $('oNhanh').innerHTML = S.nhanh.map((ma, i) => `<button data-q="${i}" ${ma && S.vp[ma] ? '' : 'class="het"'}><kbd>${i + 1}</kbd>${ma ? `<img src="${anhVat(ma)}" alt="">` : '–'}<b>${ma ? S.vp[ma] || 0 : ''}</b><small>${ma ? TIEN.VP[ma].ten : ''}</small></button>`).join(''); } bar('bTru', phong.tru / phong.truMax * 100); bar('bKhi', phong.khi);
  $('bKhi').classList.toggle('day', phong.khi >= 40); $('bKhi').classList.toggle('chieu', phong.khi >= GIA_CHIEU);
  if (ta) { bar('bSk', ta.sk); $('skSo').textContent = ta.sk | 0; $('tvNgu').innerHTML = ta.tv.map((u) => `<i class="${songSot(u) ? '' : 'nga'} ${u.la === 1 ? 'p' : u.la === 2 ? 'd' : ''}" title="${u.ten || VK_TEN(u.vk)}"></i>`).join(''); }
  const nd = NGU.filter((n) => n.phe === 'dich' && songTv(n).length);
  $('hudDich').style.display = nd.length ? '' : 'none';
  if (nd.length) { const s = nd.reduce((a, n) => a + n.sk, 0) / nd.length; bar('bSkD', s); $('skDTen').textContent = nd.map((n) => n.ten).join(' · '); }
  // cột nước
  const f = (NUOC.y - NUOC.RONG) / (NUOC.LON - NUOC.RONG); $('nuocMuc').style.height = Math.max(4, Math.min(100, f * 88 + 4)) + '%';
  if (benBat) bar('bBen', mucBen);
  if (bai?.khe) { bar('bKhe', G.khe); $('kheTxt').textContent = G.kheT > 0 ? `Khe mở · ${Math.ceil(G.kheT)} s` : 'Khe hở'; $('bKhe').classList.toggle('mo', G.kheT > 0); }
  const b = bai?.buoc[buocI]; $('tienDo').textContent = b?.tienDo ? b.tienDo(G) : '';
  $('dau').style.opacity = Math.max(0, +$('dau').style.opacity - .02);
}

/* ---------- vòng lặp ---------- */
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 68 : 50; ORB.dist = w < h ? 9.5 : 7.5; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
let t0 = performance.now(), tt = 0;
function buocGame(dt) {
  if (!dang) return;
  DONG_HO.t += dt;
    window.__botStep?.(dt); TIEN.capNhat(dt);   // bot thử (test/san-tap-bot.cjs)
    dieuKhien(dt);
    khonCapNhat(dt, phong, NGU);
    for (const n of NGU) capNhatNgu(n, dt, phong);
    for (const u of QUAN) aiLinh(u, dt, phong);
    for (const u of QUAN) capNhat(u, dt, tt, cam);
    capNhatNgua(dt); capNhatDan(dt);
    // giặc vỡ trận chạy ra sông thì biến mất
    for (const u of QUAN) if (u.phe === 'dich' && u.ngu?.chay && songSot(u) && (u.root.position.z < G.bo() - 1 || u.root.position.z < -8.5)) { raKhoi(u, null); u.root.visible = false; }
    // thuyền cập bờ rồi thả quân
    for (const t of THUYEN) { t.t += dt; const z = Math.min(t.z, t.z - 12 + t.t * 5); t.g.position.set(t.x, NUOC.y, z); if (!t.da && z >= t.z) { t.da = true; t.hoa(); } }
    // giữ bến
    if (benBat) {
      const r = 3.4, dich = QUAN.some((u) => u.phe === 'dich' && songSot(u) && Math.hypot(u.root.position.x - BEN.x, u.root.position.z - BEN.z) < r);
      const minh = QUAN.some((u) => u.phe === 'ta' && songSot(u) && Math.hypot(u.root.position.x - BEN.x, u.root.position.z - BEN.z) < r);
      mucBen = Math.max(0, Math.min(100, mucBen + (dich && !minh ? 9 : minh ? -15 : -3) * dt));
      if (mucBen >= 100) G.thua('Giặc chiếm được bến.');
    }
    if (CO_CHE && phong && !CO_CHE.userData.do && phong.st === 'vung' && phong.atk?.hit && !phong.atk.daCo) {
      const c = CO_CHE.position, d = Math.hypot(c.x - phong.root.position.x, c.z - phong.root.position.z), f = huongToi(phong);
      if (d < phong.P.tam + .7 && ((c.x - phong.root.position.x) * f.x + (c.z - phong.root.position.z) * f.z) / Math.max(d, .01) > .3) { phong.atk.daCo = true; chemCo(phong.atk.nang ? phong.P.satN : phong.P.sat, phong); }
    }
    if (CO_CHE?.userData.do && CO_CHE.userData.doT < 1) { CO_CHE.userData.doT += dt; CO_CHE.rotation.z = -(Math.min(1, CO_CHE.userData.doT) ** 2) * 1.45; }
    if (VONG.on && phong && Math.hypot(phong.root.position.x - VONG.c.x, phong.root.position.z - VONG.c.z) > VONG.r + 1.2) { hetDau('Phong bỏ chạy khỏi vòng đấu. Cả ngũ mất mặt.'); if (ta) doiSk(ta, -20); }
    bai.capNhat?.(G, dt);
    const b = bai.buoc[buocI];
    if (dang && b?.kiem(G, dt)) { b.xong?.(G); sangBuoc(); }
}
function loop(now) {
  const thuc = Math.min(.05, (now - t0) / 1000); t0 = now;
  if (TOAN.t > 0) { TOAN.t -= thuc; if (TOAN.t <= 0) { $('toanCanh').classList.remove('hien'); document.body.classList.remove('tc'); } }
  DON.khung -= thuc; DON.cham -= thuc; DON.rung *= Math.exp(-9 * thuc); DON.lienT -= thuc; if (DON.lien && DON.lienT <= 0) lienHoan(false);
  const kDon = DON.khung > 0 ? .03 : DON.cham > 0 ? .3 : 1;
  const dt = dang && !xemCS ? (banhMo ? thuc * .25 : TOAN.t > 0 ? thuc * .3 : thuc * kDon) : 0; tt += thuc;
  for (let i = VET.length - 1; i >= 0; i--) { const v = VET[i]; v.t += thuc; const k = v.t / (v.dat ? .45 : .22); v.m.scale.setScalar(v.dat ? v.s * (.3 + k * .8) : v.s * (.7 + k * .45)); v.m.material.opacity = .75 * (1 - k); if (k >= 1) { scene.remove(v.m); v.m.material.dispose(); VET.splice(i, 1); } }
  for (let k = 0; k < (window.__toc || 1); k++) buocGame(dt);
  for (let i = TIA.length - 1; i >= 0; i--) { const s = TIA[i]; s.t += thuc; s.v.y -= 12 * thuc; s.m.position.addScaledVector(s.v, thuc); s.m.scale.setScalar(Math.max(.01, 1 - s.t * 2)); if (s.t > .5) { scene.remove(s.m); TIA.splice(i, 1); } }
  for (let i = CHU.length - 1; i >= 0; i--) {
    const c = CHU[i]; c.t += thuc; _sp.copy(c.p); _sp.y += c.t * .8; _sp.project(cam);
    c.d.style.transform = `translate(${(_sp.x * .5 + .5) * innerWidth}px,${(-_sp.y * .5 + .5) * innerHeight}px) translate(-50%,-50%)`; c.d.style.opacity = Math.min(1, 2 - c.t * 1.6);
    if (c.t > 1.25 || _sp.z > 1) { c.d.remove(); CHU.splice(i, 1); }
  }
  for (const n of NGU) if (n.co) coBayRieng(n.co.g, tt);
  if (CO_CHE && !CO_CHE.userData.do) coBayRieng(CO_CHE, tt * .7);
  songNuoc(tt); coBay(tt);
  // camera
  const p = phong ? phong.root.position : new THREE.Vector3(0, 0, 6);
  const tgt = new THREE.Vector3(p.x, (phong ? p.y : 0) + 1.2, p.z);
  cam.position.set(tgt.x + Math.sin(ORB.yaw) * Math.cos(ORB.pitch) * ORB.dist, tgt.y + Math.sin(ORB.pitch) * ORB.dist, tgt.z + Math.cos(ORB.yaw) * Math.cos(ORB.pitch) * ORB.dist);
  if (TOAN.t > 0) {   // máy kéo lên cao nhìn cả trận
    const k = Math.min(1, (2.8 - TOAN.t) / .6, TOAN.t / .4), q = TOAN.p;
    const hi = new THREE.Vector3(q.x + Math.sin(ORB.yaw + .5) * 13, q.y + 17, q.z + Math.cos(ORB.yaw + .5) * 13);
    cam.position.lerp(hi, k); tgt.lerp(new THREE.Vector3(q.x, q.y + .5, q.z), k);
  }
  if (DON.rung > .005) { const a = DON.rung; cam.position.x += (Math.random() - .5) * a; cam.position.y += (Math.random() - .5) * a; tgt.x += (Math.random() - .5) * a * .5; }
  cam.lookAt(tgt); theoMat(p);
  veHud();
  renderer.render(scene, cam); requestAnimationFrame(loop);
}
$('oNhanh').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-q]'); if (b && dang) { e.preventDefault(); TIEN.dungNhanh(+b.dataset.q); } });
veMenu(); requestAnimationFrame(loop);
khiBam(() => {});
window.__st = { DK, DON, VET, TIEN, VONG, G, batDau, get buoc() { return buocI; }, get mucBen() { return mucBen; }, QUAN, NGU, PHIM, BAM, ORB, get phong() { return phong; }, get ta() { return ta; }, raLenh, doiHinh, get dang() { return dang; } };
