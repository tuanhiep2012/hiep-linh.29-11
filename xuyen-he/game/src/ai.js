/* AI: lính (xếp lượt, tối đa 3 đứa đánh Phong cùng lúc), đồng đội (bám 3–8 m quanh Phong), dân phe mình (giữ hàng). */
import * as THREE from 'three';
import { angDiff } from './fighter.js';

const v = new THREE.Vector3();
const dirTo = (a, x, z) => { const dx = x - a.pos.x, dz = z - a.pos.z, l = Math.hypot(dx, dz) || 1; return v.set(dx / l, 0, dz / l); };

function steerSep(f, G, out) { // tách nhau để không chồng người
  for (const o of G.fighters) {
    if (o === f || !o.up) continue; const dx = f.pos.x - o.pos.x, dz = f.pos.z - o.pos.z, d = Math.hypot(dx, dz);
    if (d < .75 && d > 1e-3) { f.pos.x += dx / d * (.75 - d) * .5; f.pos.z += dz / d * (.75 - d) * .5; }
  }
  return out;
}

export function aiEnemy(f, G, dt) {
  steerSep(f, G);
  if (!f.free) { f.speed = 0; return; }
  f.aiT -= dt;
  // chọn mục tiêu: phần lớn nhắm Phong, vài đứa đánh bạn / dân
  if (!f.target || !f.target.alive || f.target.hp <= 0 || f.aiT < -4) {
    const heroes = G.fighters.filter((o) => o.side === 'ta' && o.hp > 0);
    const r = Math.random();
    f.target = r < .62 || f.tier === 'truong' ? G.phong : r < .85 ? heroes.filter((o) => o.role === 'mate')[Math.floor(Math.random() * 2)] : heroes.filter((o) => o.role === 'crowd').sort((a, b) => f.dist(a) - f.dist(b))[0];
    if (!f.target || f.target.hp <= 0) f.target = G.phong;
    f.aiT = 1 + Math.random();
  }
  const t = f.target, d = f.dist(t);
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
        f.attack(f.tier === 'truong' && Math.random() < .4 ? 'eh' : 'e', G);
        f.aiT = f.tier === 'truong' ? 1.1 + Math.random() * .6 : .9 + Math.random() * .9;
        if (f.tier !== 'truong' && Math.random() < .5) f.token = false; // nhường lượt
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

export function aiMate(f, G, dt) {
  steerSep(f, G);
  if (f.hp <= 0) return;
  if (!f.free) { f.speed = 0; return; }
  const P = G.phong, dP = f.dist(P), low = f.hp < f.maxhp * .25;
  f.aiT -= dt;
  const enemies = G.fighters.filter((o) => o.side === 'dich' && o.alive && o.hp > 0);
  // né khi bị vung đòn (Khoa né là chính)
  const swing = enemies.find((o) => o.state === 'atk' && o.atkPhase === 'wind' && o.target === f && o.dist(f) < 1.8);
  if (swing && f.dodgeCd <= 0 && Math.random() < (f.key === 'khoa' ? .9 : .35)) {
    const a = f.angTo(swing) + Math.PI + (Math.random() < .5 ? 1 : -1) * .9; f.dodgeDir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
    f.set('dodge'); f.invul = .25; f.dodgeCd = .6; return;
  }
  const behind = () => { const fw = P.fwd(); return [P.pos.x - fw.x * 3.5 + (f.key === 'khai' ? 1.5 : -1.5), P.pos.z - fw.z * 3.5]; };
  if (low) { const [x, z] = behind(); if (Math.hypot(x - f.pos.x, z - f.pos.z) > .6) f.walk(dirTo(f, x, z), true, dt); else f.speed = 0; return; }
  if (dP > 8) { f.walk(dirTo(f, P.pos.x, P.pos.z), true, dt); f.engaged = null; return; }
  // chọn địch: gần nhất chưa ai kèm, trong vòng 8 m quanh Phong
  if (!f.engaged || !f.engaged.alive || f.engaged.hp <= 0 || f.engaged.dist(P) > 9) {
    const others = G.mates.filter((m) => m !== f).map((m) => m.engaged);
    let pool = enemies.filter((e) => e.dist(P) < 8);
    if (f.key === 'khoa') { const downed = pool.filter((e) => e.state === 'down'); pool = downed.length ? downed : pool.filter((e) => e.target === f || f.dist(e) < 2); }
    else if (f.key === 'khai') pool.sort((a, b) => G.crowdAt(b) - G.crowdAt(a)); // Khải nhắm chỗ đông
    f.engaged = pool.filter((e) => !others.includes(e)).sort((a, b) => f.dist(a) - f.dist(b))[0] || (f.key === 'khoa' ? null : pool[0]);
  }
  const e = f.engaged;
  if (!e) { const [x, z] = f.key === 'khoa' ? behind() : [P.pos.x + Math.sin(f.uid) * 4, P.pos.z + Math.cos(f.uid) * 4]; if (Math.hypot(x - f.pos.x, z - f.pos.z) > .8) f.walk(dirTo(f, x, z), false, dt); else { f.speed = 0; f.faceTo(P); } return; }
  const d = f.dist(e);
  if (d > 1.2) f.walk(dirTo(f, e.pos.x, e.pos.z), d > 3, dt);
  else {
    f.speed = 0; f.faceTo(e);
    if (f.aiT <= 0) {
      f.cIdx = ((f.cIdx || 0) + 1) % 4;
      if (f.key === 'khai' && e.state === 'block') f.attack('hk', G);               // húc vai phá đỡ
      else if (f.key === 'khoa') { f.groundHit = true; f.attack(e.state === 'down' ? 'k' : 'p1', G); }
      else f.attack(['p1', 'p2', 'k', 'p3'][f.cIdx], G);
      f.aiT = f.key === 'khoa' ? .8 : .45 + Math.random() * .3;
    }
  }
}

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
