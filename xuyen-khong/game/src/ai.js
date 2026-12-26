/* AI: lính (xếp lượt, tối đa 3 đứa đánh Phong cùng lúc), đồng đội (bám 3–8 m quanh Phong), dân phe mình (giữ hàng). */
import * as THREE from 'three';
import { angDiff } from './fighter.js';

const v = new THREE.Vector3();
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
export const dirTo = (a, x, z) => { const dx = x - a.pos.x, dz = z - a.pos.z, l = Math.hypot(dx, dz) || 1; return v.set(dx / l, 0, dz / l); };

export function steerSep(f, G, out) { // tách nhau để không chồng người
  for (const o of G.fighters) {
    if (o === f || !o.up) continue; const dx = f.pos.x - o.pos.x, dz = f.pos.z - o.pos.z, d = Math.hypot(dx, dz);
    if (d < .75 && d > 1e-3) { f.pos.x += dx / d * (.75 - d) * .5; f.pos.z += dz / d * (.75 - d) * .5; }
  }
  return out;
}

export function aiEnemy(f, G, dt) {
  steerSep(f, G);
  if (f.omHang) { aiOmHang(f, G, dt); return; }
  if (!f.free) { f.speed = 0; return; }
  // trùm biết lao thân (TIERS.*.huc, vd. Cường Mập): gồng 0,7 giây có chữ báo, rồi lao thẳng – né sang bên
  if (f.tt?.huc) {
    const P = f.target?.hp > 0 ? f.target : G.phong; f.hucCd = (f.hucCd ?? 5) - dt;
    if (f.hucBao > 0) { f.hucBao -= dt; f.speed = 0; f.faceTo(P); if (f.hucBao <= 0) { const a = f.face; f.chargeDir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)); f.chargeHit = new Set(); f.set('charge'); G.sfx('kick', 20); } return; }
    const d = f.dist(P); if (f.hucCd <= 0 && d > 2.5 && d < 7) { f.hucBao = .7; f.hucCd = 5 + Math.random() * 2; f.faceTo(P); G.pop(f, 'LAO THÂN!', 'big'); return; }
  }
  f.aiT -= dt;
  // chọn mục tiêu: phần lớn nhắm Phong, vài đứa đánh bạn / dân
  if (!f.target || !f.target.alive || f.target.hp <= 0 || f.aiT < -4) {
    const heroes = G.fighters.filter((o) => o.side === 'ta' && o.hp > 0);
    const r = Math.random();
    f.target = r < .62 || f.trum ? G.phong : r < .85 ? pickOne(heroes.filter((o) => o.role === 'mate')) : heroes.filter((o) => o.role === 'crowd').sort((a, b) => f.dist(a) - f.dist(b))[0];
    if (!f.target || f.target.hp <= 0) f.target = G.phong;
    f.aiT = 1 + Math.random();
  }
  const t = f.target, d = f.dist(t);
  // Đò Ngang (Tèo): quét ngang 180°, có tiếng hô báo trước
  if (f.tt?.quet) { f.quetCd = (f.quetCd ?? 2.5) - dt; if (f.quetCd <= 0 && d < 2.2 && t.up) { f.faceTo(t); f.attack('quet', G); G.pop(f, 'ĐÒ NGANG!', 'big'); f.quetCd = 4 + Math.random() * 2; return; } }
  // lính khá / đội trưởng đỡ khi bị đánh
  if (f.state === 'block') { if (f.t > .6) f.set('idle'); f.faceTo(t); f.speed = 0; return; }
  const threat = G.fighters.find((o) => o.side === 'ta' && o.state === 'atk' && o.atkPhase === 'wind' && o.dist(f) < 2 && Math.abs(angDiff(o.face, o.angTo(f))) < .8);
  if (threat && Math.random() < f.blockP * dt * 8) { f.faceTo(threat); f.set('block'); return; }
  // xếp lượt đánh
  const slots = t.role === 'player' ? 3 : 2;
  const attackers = G.fighters.filter((o) => o.side === 'dich' && o.target === t && o.token && o.alive && o !== f).length;
  if (!f.token && attackers < slots && d < 5) f.token = true;
  if (f.token && (d > 6 || !t.up && t.role !== 'crowd')) f.token = false;
  if (f.token) {
    if (d > 1.15) { f.walk(dirTo(f, t.pos.x, t.pos.z), d > 4, dt); }
    else {
      f.speed = 0; f.faceTo(t);
      if (f.aiT <= 0 && t.up) {
        f.attack(f.trum && Math.random() < .4 ? 'eh' : 'e', G);
        f.aiT = f.trum ? 1.1 + Math.random() * .6 : .9 + Math.random() * .9;
        if (!f.trum && Math.random() < .5) f.token = false; // nhường lượt
      }
    }
  } else {
    // vòng ngoài 3–4 m, đi ngang
    f.orb ??= Math.random() * 6.28; f.orb += dt * (f.uid % 2 ? .35 : -.35);
    const R = 3.4 + (f.uid % 3) * .4, gx = t.pos.x + Math.sin(f.orb) * R, gz = t.pos.z + Math.cos(f.orb) * R;
    if (Math.hypot(gx - f.pos.x, gz - f.pos.z) > .4) f.walk(dirTo(f, gx, gz), false, dt * .7); else f.speed = 0;
    f.faceTo(t);
  }
}

// aiMate (đồng đội): xem src/dong-doi.js

export function aiCrowd(f, G, dt) {
  steerSep(f, G);
  if (f.hp <= 0 || !f.free) { f.speed = 0; return; }
  f.aiT -= dt;
  const e = G.fighters.filter((o) => o.side === 'dich' && o.up && o.hp > 0 && Math.hypot(o.pos.x - f.home.x, o.pos.z - f.home.z) < 3).sort((a, b) => f.dist(a) - f.dist(b))[0];
  if (e) {
    const d = f.dist(e);
    if (d > 1.1) f.walk(dirTo(f, e.pos.x, e.pos.z), false, dt); else { f.speed = 0; f.faceTo(e); if (f.aiT <= 0) { f.attack('e', G); f.aiT = 1.2 + Math.random(); } }
  } else {
    const dh = Math.hypot(f.home.x - f.pos.x, f.home.z - f.pos.z);
    if (dh > .4) f.walk(dirTo(f, f.home.x, f.home.z), false, dt); else { f.speed = 0; f.face += angDiff(f.face, Math.PI / 2) * dt * 3; if (f.aiT < -3 && G.phong.kos > 0) { f.set('cheer'); f.aiT = 2 + Math.random() * 4; } }
  }
}

// người đi chợ chạy qua sân (phe 'dan'): theo đường f.duong ra khỏi sân; địch sát bên thì kẹt lại ôm đầu chờ Vy
export function aiCho(f, G, dt) {
  steerSep(f, G);
  if (!f.free) { f.speed = 0; return; }
  const en = G.fighters.find((o) => o.side === 'dich' && o.up && o.hp > 0 && f.dist(o) < 1.8);
  if (en && !f.duocCuu && !f.ket) { f.ket = true; f.ketT = 0; G.pop(f, 'CỨU!', 'chip'); }
  if (f.ket) {
    f.speed = 0; if (en) f.faceTo(en); if (f.state !== 'block') { f.set('block'); f.blockT = 1; }
    f.ketT = en ? 0 : f.ketT + dt; if (f.ketT > 2.5) { f.ket = false; f.set('idle'); }
    return;
  }
  const [x, z] = f.duong[f.wi];
  if (Math.hypot(x - f.pos.x, z - f.pos.z) < .6) { if (++f.wi >= f.duong.length) { f.xong = true; f.set('out'); f.root.visible = false; } return; }
  f.walk(dirTo(f, x, z), true, dt);
}

// đối thủ tay đôi (trận tỉ thí): f.cach = dung | danh | thu | that (do bước hướng dẫn đặt)
export function aiDoiThu(f, G, dt) {
  const P = G.phong, d = f.dist(P);
  f.aiT -= dt; f.hucCd = (f.hucCd ?? 4) - dt;
  if (f.hucBao > 0) {           // báo trước cú húc: đứng gồng 0,6 giây có dấu "!"
    f.hucBao -= dt; f.speed = 0; f.faceTo(P);
    if (f.hucBao <= 0) { const a = f.face; f.chargeDir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)); f.chargeHit = new Set(); f.set('charge'); G.sfx('kick', 20); }
    return;
  }
  if (!f.free) { f.speed = 0; return; }
  // học chiêu: cach 'quet' = đứng quét Đò Ngang mỗi ~2,4 giây cho Phong tập đỡ
  if (f.cach === 'quet') { f.faceTo(P); if (d > 1.9) { f.walk(dirTo(f, P.pos.x, P.pos.z), false, dt); return; } f.speed = 0; if (f.aiT <= 0 && P.up) { f.attack('quet', G); G.pop(f, 'ĐÒ NGANG!', 'big'); f.aiT = 2.4; } return; }
  // Sấm: đá xoay ba nhịp liền; đỡ được nhịp thứ ba thì hắn mất thăng bằng (xử lý ở combat.js)
  if (f.cach === 'xoay') {
    if (f.xoayN && f.xoayN < 3 && f.free) { f.xoayT -= dt; f.faceTo(P); if (f.xoayT <= 0) { f.xoayN++; f.attack('xoay', G); G.pop(f, f.xoayN === 3 ? 'XOAY!!!' : 'XOAY ' + f.xoayN, f.xoayN === 3 ? 'big' : 'chip'); f.xoayT = .55; } return; }
    if (f.xoayN >= 3 && f.free) { f.xoayN = 0; f.aiT = 1.4 + Math.random() * .8; }
    if (d > 1.5) { f.walk(dirTo(f, P.pos.x, P.pos.z), d > 4, dt); return; }
    f.speed = 0; f.faceTo(P); if (f.aiT > 0 || !P.up) return;
    if (Math.random() < .35) { f.attack('e', G); f.aiT = .9; return; }
    f.xoayN = 1; f.xoayT = .55; f.attack('xoay', G); G.pop(f, 'XOAY 1', 'chip'); return;
  }
  if (f.cach === 'dung') { f.speed = 0; f.faceTo(P); if (f.state === 'block') f.set('idle'); return; }
  if (f.cach === 'thu') { f.speed = 0; f.faceTo(P); if (f.state !== 'block') { f.set('block'); } f.blockT = 1; return; }
  if (f.state === 'block') { if (f.t > .7 || f.cach === 'danh') f.set('idle'); else { f.faceTo(P); return; } }
  const that = f.cach === 'that';
  // đánh thật: đỡ khi Phong vung đòn, húc vai khi đứng cách 3–6 m
  if (that && P.state === 'atk' && P.atkPhase === 'wind' && d < 2 && Math.random() < dt * 5) { f.faceTo(P); f.set('block'); f.blockT = 1; return; }
  if (that && f.hucCd <= 0 && d > 3 && d < 6) { f.hucBao = .6; f.hucCd = 6 + Math.random() * 2; G.pop(f, '!', 'big'); return; }
  if (d > 1.15) { f.walk(dirTo(f, P.pos.x, P.pos.z), d > 4, dt); return; }
  f.speed = 0; f.faceTo(P);
  if (f.aiT > 0 || !P.up) return;
  f.attack(that && Math.random() < .3 ? 'eh' : 'e', G);
  f.aiT = that ? .7 + Math.random() * .6 : 1.6 + Math.random() * .6;
}

// người đứng xem: quay về phía trận, thỉnh thoảng hò reo
export function aiXem(f, G, dt) {
  f.speed = 0; if (!f.free) return;
  if (f.nep && G.fighters.some((o) => o.side === 'dich' && o.hp > 0)) { if (f.state !== 'block') f.set('block'); f.blockT = 1; f.face += angDiff(f.face, f.angTo(G.phong)) * Math.min(1, dt * 3); return; }   // nép tường chờ
  if (f.nep && f.state === 'block') f.set('idle');
  f.face += angDiff(f.face, f.angTo(G.phong)) * Math.min(1, dt * 3);
  f.aiT -= dt; if (f.aiT <= 0) { if (Math.random() < .55) f.set('cheer'); f.aiT = 1.2 + Math.random() * 3; }
}

// tên ôm thùng hàng: chạy về lối thoát (chậm vì ôm thùng); tới nơi là mất hàng
function aiOmHang(f, G, dt) {
  if (!f.free) { f.speed = 0; return; }
  const [x, z] = f.thoat, d = Math.hypot(x - f.pos.x, z - f.pos.z);
  if (d < .7) { f.omHang = false; f.hp = 0; f.koed = true; f.set('out'); f.root.visible = false; G.matHang?.(f); return; }
  f.walk(dirTo(f, x, z), true, dt * .33);
}
