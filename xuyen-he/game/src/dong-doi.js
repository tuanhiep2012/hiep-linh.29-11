/* Khung AI đồng đội chung (Khải, Khoa, Mai, Vy…). Mọi đồng đội dùng chung 1 vòng suy nghĩ;
   khác nhau chỉ ở hồ sơ HEROES[key].ai trong data.js:
     vitri: truoc (xông trước) | sau (đứng sau Phong) | xa (giữ 5–6 m) | ngoai (đi vòng ngoài)
     chon:  dong (chỗ đông địch) | gan (gần nhất) | nga (địch đang nằm, đánh đứa đánh mình)
     ne: tỉ lệ né khi bị vung đòn · nhip: [giây giữa 2 đòn, + ngẫu nhiên] · tai: tài riêng (khoá trong TAI)
   Lệnh của Phong (G.lenh, phím O): theo (bám quanh Phong) | xong (xông lên, vùng rộng) | giu (giữ chỗ lúc ra lệnh).
   Đồng đội gục nằm chờ: Vy chạy tới kéo dậy, hoặc Phong giữ E cạnh người gục ~1,5 giây → dậy với 30% máu.
   Thêm tài riêng / chiêu đôi mới: thêm 1 mục vào TAI / COMBO, không sửa vòng lặp. */
import * as THREE from 'three';
import { HEROES } from './data.js';
import { angDiff } from './fighter.js';
import { steerSep, dirTo } from './ai.js';

export const LENH = {
  theo: { n: 'THEO TÔI', r: 8, noi: 'Theo tao!' },
  xong: { n: 'XÔNG LÊN', r: 15, noi: 'Xông lên!' },
  giu: { n: 'GIỮ CHỖ', r: 4, noi: 'Giữ chỗ!' },
};
export const LENH_VONG = ['theo', 'xong', 'giu'];
export const CUU_GIAY = 1.5;   // Phong giữ E bao lâu thì kéo dậy

export function datLenh(G, k) { G.lenh = k; for (const m of G.mates) m.giuAt = { x: m.pos.x, z: m.pos.z }; }

const foesOf = (G) => G.fighters.filter((o) => o.side === 'dich' && o.alive && o.hp > 0);
const tam = (list) => list.reduce((c, o) => (c.x += o.pos.x / list.length, c.z += o.pos.z / list.length, c), { x: 0, z: 0 });

/* ---- đồng đội gục: nằm chờ cứu ---- */
export function keoDay(G, m, by) {
  m.hp = Math.round(m.maxhp * .3); m.guc = false; m.koed = false; m.cuuT = 0; m.cuuBy = null;
  m.set('getup'); m.invul = 1.5;
  G.pop(m, 'ĐỨNG DẬY!', 'ay'); G.stats.cuuDay = (G.stats.cuuDay || 0) + 1; m.dayT = G.time; m.daMau = 0; setTimeout(() => G.say?.(m, 'day', 0), 900);
  if (by && by !== m) by.anyi = Math.min(100, (by.anyi || 0) + 20);
}

/* ---- tài riêng: thu(f,G,địch) thử ra tay, trả true nếu làm; lam(f,G,dt) cho việc kéo dài (f.job) ---- */
export const TAI = {
  // Trang: điểm danh – đồng đội quanh mình (5 m) đang dưới 60% máu thì hồi 10%
  // Khánh: vòng sáng – phe mình trong 4,5 m mạnh ×1,25 trong 3 giây (vòng vàng dưới chân)
  vongsang: {
    thu(f, G) {
      const ds = G.fighters.filter((o) => o.side === 'ta' && o.hp > 0 && o.dist(f) < 4.5); for (const o of ds) o.sangT = performance.now() + 3000;
      if (!f.vongM && G.vong) f.vongM = G.vong(f, 4.5); f.taiCd = 2.5; return false;
    },
  },
  // Cường "Bầy Đàn": gọi thêm người – mỗi 30 giây 4 đàn em trường cũ chạy vào (tối đa 16)
  goithem: {
    thu(f, G) {
      f.taiCd = 30; if (!G.themVien) return false; const n = G.fighters.filter((o) => o.key === 'truongcu' && o.hp > 0).length; if (n >= 16) return false;
      for (let k = 0; k < 4; k++) G.themVien('truongcu', f.pos.x + Math.cos(k * 1.6) * 1.4, f.pos.z + Math.sin(k * 1.6) * 1.4);
      G.pop(f, 'GỌI THÊM NGƯỜI!', 'ay'); return false;
    },
  },
  diemdanh: {
    thu(f, G) {
      const ds = [G.phong, ...G.mates].filter((o) => o !== f && o.hp > 0 && !o.guc && o.dist(f) < 5 && o.hp < o.maxhp * .6); if (ds.length < 2) return false;
      for (const o of ds) { o.hp = Math.min(o.maxhp, o.hp + Math.round(o.maxhp * .1)); G.pop(o, '+10%', 'ay'); }
      f.speed = 0; G.pop(f, 'ĐIỂM DANH!', 'big'); f.taiCd = 9; return true;
    },
  },
  // Quân: lách ra sau lưng tên đang đánh đồng đội, đánh nặng vào lưng
  saulung: {
    thu(f, G, en) {
      const e = en.filter((o) => o.up && o.state === 'atk' && o.target && o.target !== f && o.target.side === 'ta' && f.dist(o) < 9)[0]; if (!e) return false;
      const w = e.fwd(); f.pos.set(e.pos.x - w.x * 1, 0, e.pos.z - w.z * 1); f.faceTo(e); f.attack('hk', G);
      G.pop(f, 'SAU LƯNG!', 'big'); f.taiCd = 6; return true;
    },
  },
  // Khải: húc vai vào chỗ có ≥ 3 địch trong 4 m
  huc: {
    thu(f, G, en) {
      const near = en.filter((e) => e.up && f.dist(e) < 4); if (near.length < 3) return false;
      const c = tam(near), a = Math.atan2(c.x - f.pos.x, c.z - f.pos.z);
      f.face = a; f.chargeDir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)); f.chargeHit = new Set();
      f.set('charge'); f.invul = .5; f.taiCd = 7;
      G.pop(f, 'HÚC!', 'big'); G.shake(.15); G.sfx('kick', 20); return true;
    },
  },
  // Mai: đèn flash máy ảnh làm choáng cả nhóm địch trong hình nón 6 m, ±40° (không phải vũ khí)
  flash: {
    thu(f, G, en) {
      const cand = en.filter((e) => e.up && f.dist(e) < 6); if (cand.length < 3) return false;
      let best = null;
      for (const c of cand) {
        const a = f.angTo(c), hit = cand.filter((o) => Math.abs(angDiff(a, f.angTo(o))) < .7);
        if (!best || hit.length > best.hit.length) best = { a, hit };
      }
      if (best.hit.length < 3) return false;
      f.face = best.a; f.speed = 0;
      for (const o of best.hit) { o.set('hit'); o.t = -1.2; o.token = false; o.move = null; G.pop(o, 'CHOÁNG', 'chip'); }
      G.chop?.(f); G.sfx('perfect'); G.pop(f, 'CHỚP!', 'big'); f.taiCd = 8;
      G.stats.chop = (G.stats.chop || 0) + 1; return true;
    },
  },
  // Sơn: tóm địch sát bên, giữ 0,35 giây rồi quật vào sạp gần (≤ 6 m) hoặc vào đám địch đông nhất
  quat: {
    thu(f, G, en) {
      const t = en.filter((e) => e.up && !e.trum && f.dist(e) < 1.25).sort((a, b) => f.dist(a) - f.dist(b))[0];
      if (!t) return false;
      f.faceTo(t); if (!G.tryGrab(f)) return false;
      f.job = { loai: 'quat', w: 0 }; f.taiCd = 4.5; G.pop(f, 'TÓM!', 'big'); return true;
    },
    lam(f, G, dt) {
      if (f.state !== 'grab' || !f.victim) { f.job = null; return false; }
      f.speed = 0; f.job.w += dt; if (f.job.w < .35) return true;
      const sap = G.world.solids.filter((s) => s.sap && !s.sap.do && Math.hypot(s.x - f.pos.x, s.z - f.pos.z) < 6).sort((a, b) => Math.hypot(a.x - f.pos.x, a.z - f.pos.z) - Math.hypot(b.x - f.pos.x, b.z - f.pos.z))[0];
      const dam = foesOf(G).filter((e) => e !== f.victim && e.up && f.dist(e) < 6);
      const d = sap || (dam.length ? tam(dam) : null);
      const dx = d ? d.x - f.pos.x : Math.sin(f.face), dz = d ? d.z - f.pos.z : Math.cos(f.face), l = Math.hypot(dx, dz) || 1;
      G.throwVictim(f, new THREE.Vector3(dx / l, 0, dz / l)); G.pop(f, 'QUẬT!', 'big'); f.job = null; return false;
    },
  },
  // A Páo: nhảy từ chỗ cao (≤ 5 m) xuống đè 1 địch – ngã, mất máu; trùm cũng ngã ngắn
  de: {
    thu(f, G, en) {
      const t = en.filter((e) => e.up && f.dist(e) > 1.8 && f.dist(e) < 5).sort((a, b) => f.dist(a) - f.dist(b))[0]; if (!t) return false;
      const a = Math.atan2(t.pos.x - f.pos.x, t.pos.z - f.pos.z); f.pos.set(t.pos.x - Math.sin(a) * .8, 0, t.pos.z - Math.cos(a) * .8); f.face = a; f.invul = .6;
      t.hp = Math.max(t.trum ? 1 : 0, t.hp - (t.trum ? 18 : 30)); t.set('down'); t.downDur = t.trum ? .8 : 1.6; G.shake(.15); G.sfx('kick', 20);
      G.pop(f, 'NHƯ ĐUỔI DÊ!', 'big'); f.taiCd = 6; G.stats.de = (G.stats.de || 0) + 1; return true;
    },
  },
  // Đại: địch sắp đánh trúng Phong (đang lấy đà, cách Phong < 2,2 m) → lao vào giữa, đỡ thay
  khien: {
    thu(f, G, en) {
      const P = G.phong; if (!P || P.hp <= 0 || f.dist(P) > 6) return false;
      const e = en.find((o) => o.up && o.state === 'atk' && o.atkPhase === 'wind' && o.target === P && o.dist(P) < 2.2); if (!e) return false;
      f.pos.set((P.pos.x + e.pos.x) / 2, 0, (P.pos.z + e.pos.z) / 2); f.faceTo(e); e.target = f;
      f.set('block'); f.invul = .6; f.taiCd = 5; G.pop(f, 'ĐỠ THAY!', 'big'); G.sfx('block'); G.stats.doThay = (G.stats.doThay || 0) + 1; return true;
    },
  },
  // Vy: chạy tới kéo đồng đội gục dậy, đưa người đi chợ bị kẹt ra khỏi trận
  // Long: túm quật cả hàng – ≥ 2 địch trong vòng 2,6 m phía trước ngã 1,4 giây (trùm chỉ choáng)
  trao: {
    thu(f, G, en) {
      const hit = en.filter((e) => e.up && f.dist(e) < 2.6); if (hit.length < 2) return false;
      const c = tam(hit); f.face = Math.atan2(c.x - f.pos.x, c.z - f.pos.z); f.speed = 0; f.invul = .5;
      for (const e of hit) { const k = e.trum ? 14 : 22; e.hp = Math.max(e.trum ? 1 : 0, e.hp - k); G.pop(e, k, 'me'); if (e.trum) { e.set('hit'); e.t = -.5; } else { e.set('down'); e.downDur = 1.4; } }
      G.shake(.2); G.sfx('kick', 20); G.pop(f, 'LONG TRẢO!', 'big'); f.taiCd = 7; G.stats.trao = (G.stats.trao || 0) + 1; return true;
    },
  },
  // Hải: mạnh ×1,5 trên cát ướt / sát mép nước (tính ở main.js, f.uotMul) – không có việc chủ động
  uot: { thu() { return false; } },
  // Minh: đánh dấu trùm / tay chân mạnh nhất trên sân (chữ báo trên đầu), mỗi 10 giây
  danhdau: {
    thu(f, G, en) {
      const t = en.filter((e) => e.trum && e.hp > 0 && !e.danhDau)[0]; if (!t) return false;
      t.danhDau = true; G.pop(t, '◎ TRÙM Ở ĐÂY', 'big'); G.say(f, 'ra', 6); f.taiCd = 10; setTimeout(() => { t.danhDau = false; }, 9000); return true;
    },
  },
  keo: {
    thu(f, G) {
      const ai = [...G.mates.filter((m) => m !== f && m.guc), ...G.fighters.filter((o) => o.role === 'cho' && o.ket && o.alive && o.up)]
        .filter((o) => !o.cuuBy).sort((a, b) => (a.role === 'mate' ? 0 : 8) + f.dist(a) - (b.role === 'mate' ? 0 : 8) - f.dist(b))[0];
      if (!ai || f.dist(ai) > 22) return false;
      ai.cuuBy = f; f.job = { loai: 'keo', t: ai, w: 0 }; f.engaged = null;
      if (ai.role === 'mate') G.say(f, 'cuu', 4);
      return true;
    },
    lam(f, G, dt) {
      const j = f.job, t = j.t, xong = () => { t.cuuBy = null; f.job = null; f.taiCd = 1.2; };
      if (t.role === 'mate' ? !t.guc : !t.ket || !t.alive) { xong(); return false; }
      if (!f.free) { f.speed = 0; return true; }
      const d = f.dist(t);
      if (d > 1) { f.walk(dirTo(f, t.pos.x, t.pos.z), true, dt); j.w = 0; return true; }
      f.speed = 0; f.faceTo(t); j.w += dt; t.cuuT = j.w / (t.role === 'mate' ? 1 : .4) * CUU_GIAY;
      if (t.role === 'mate' && j.w >= 1) { keoDay(G, t, f); xong(); }
      else if (t.role === 'cho' && j.w >= .4) {
        t.ket = false; t.duocCuu = true; t.invul = 3; if (t.state === 'block') t.set('idle');
        G.pop(t, 'CHẠY ĐI!', 'ay'); G.stats.danCuu = (G.stats.danCuu || 0) + 1; f.anyi = Math.min(100, f.anyi + 10); xong();
      }
      return true;
    },
  },
};

/* ---- vòng suy nghĩ chung ---- */
export function aiMate(f, G, dt) {
  steerSep(f, G);
  if (f.hp <= 0) return;
  f.taiCd = (f.taiCd ?? 3) - dt;
  if (f.job && TAI[f.job.loai]?.lam(f, G, dt)) return;      // việc đang làm dở
  if (!f.free) { f.speed = 0; return; }
  const A = HEROES[f.key]?.ai || {}, P = G.phong, L = LENH[G.lenh] || LENH.theo, low = f.hp < f.maxhp * .25;
  f.aiT -= dt;
  const enemies = foesOf(G);
  // né khi bị vung đòn
  const swing = enemies.find((o) => o.state === 'atk' && o.atkPhase === 'wind' && o.target === f && o.dist(f) < 1.8);
  if (swing && f.dodgeCd <= 0 && Math.random() < (A.ne ?? .35)) {
    const a = f.angTo(swing) + Math.PI + (Math.random() < .5 ? 1 : -1) * .9; f.dodgeDir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
    f.set('dodge'); f.invul = .25; f.dodgeCd = .6; return;
  }
  // tài riêng
  const tai = TAI[A.tai]; if (tai && f.taiCd <= 0 && tai.thu(f, G, enemies)) return;
  const side = (f.uid % 2 ? 1 : -1) * 1.5;
  const behind = (k = 3.5) => { const fw = P.fwd(); return [P.pos.x - fw.x * k - fw.z * side, P.pos.z - fw.z * k + fw.x * side]; };
  if (low) { const [x, z] = behind(); if (Math.hypot(x - f.pos.x, z - f.pos.z) > .6) f.walk(dirTo(f, x, z), true, dt); else f.speed = 0; return; }
  // vùng theo lệnh
  f.nha ??= { x: f.pos.x, z: f.pos.z };
  const goc = A.giu ? f.nha : G.lenh === 'giu' && f.giuAt ? f.giuAt : P.pos, R = A.giu || L.r;   // khách giữ khu của mình
  if (Math.hypot(goc.x - f.pos.x, goc.z - f.pos.z) > R + 1) { f.walk(dirTo(f, goc.x, goc.z), true, dt); f.engaged = null; return; }
  const inR = (e) => Math.hypot(e.pos.x - goc.x, e.pos.z - goc.z) < R + (G.lenh === 'giu' || A.giu ? 1.5 : 1);
  // chọn địch: chưa ai kèm, trong vùng
  if (!f.engaged || !f.engaged.alive || f.engaged.hp <= 0 || !inR(f.engaged)) {
    const others = G.mates.filter((m) => m !== f).map((m) => m.engaged);
    let pool = enemies.filter(inR);
    if (A.chon === 'nga') { const dn = pool.filter((e) => e.state === 'down'); pool = dn.length ? dn : pool.filter((e) => e.target === f || f.dist(e) < 2); }
    const diem = (e) => f.dist(e) - (A.chon === 'dong' ? G.crowdAt(e) * 1.5 : 0) - (A.chon === 'manh' ? e.maxhp / 25 + (e.trum ? 8 : 0) : 0);   // manh: Long tự tìm địch mạnh nhất
    f.engaged = pool.filter((e) => !others.includes(e)).sort((a, b) => diem(a) - diem(b))[0] || (A.vitri === 'sau' ? null : pool[0]) || null;
  }
  const e = f.engaged;
  if (!e) {
    const [x, z] = A.vitri === 'sau' || A.vitri === 'xa' ? behind(A.vitri === 'xa' ? 4.5 : 3.5) : [goc.x + Math.sin(f.uid) * 3, goc.z + Math.cos(f.uid) * 3];
    if (Math.hypot(x - f.pos.x, z - f.pos.z) > .8) f.walk(dirTo(f, x, z), false, dt); else { f.speed = 0; f.faceTo(P); }
    return;
  }
  const d = f.dist(e);
  if (A.vitri === 'xa') {   // giữ 5–6 m; bị áp sát thì chạy, dồn sát quá thì đánh trả
    const near = enemies.filter((o) => o.up && f.dist(o) < 2.2);
    if (near.length) {
      const n0 = near.sort((a, b) => f.dist(a) - f.dist(b))[0];
      if (f.dist(n0) < 1.2 && f.aiT <= 0 && Math.random() < .5) { f.faceTo(n0); f.attack('p1', G); f.aiT = A.nhip[0] + Math.random() * A.nhip[1]; return; }
      const c = tam(near); f.walk(dirTo(f, 2 * f.pos.x - c.x, 2 * f.pos.z - c.z), true, dt); return;
    }
    if (d < 4.5) f.walk(dirTo(f, 2 * f.pos.x - e.pos.x, 2 * f.pos.z - e.pos.z), false, dt);
    else if (d > 6.5) f.walk(dirTo(f, e.pos.x, e.pos.z), false, dt);
    else { f.speed = 0; f.faceTo(e); }
    return;
  }
  if (d > 1.2) {
    // vòng ngoài: lượn ra sau lưng địch rồi mới vào
    if (A.vitri === 'ngoai' && d > 2.5) { const dx = e.pos.x - P.pos.x, dz = e.pos.z - P.pos.z, l = Math.hypot(dx, dz) || 1; f.walk(dirTo(f, e.pos.x + dx / l * 1.2, e.pos.z + dz / l * 1.2), true, dt); }
    else f.walk(dirTo(f, e.pos.x, e.pos.z), d > 3, dt);
    return;
  }
  f.speed = 0; f.faceTo(e);
  if (f.aiT > 0) return;
  f.cIdx = ((f.cIdx || 0) + 1) % 4;
  if (A.tai === 'huc' && e.state === 'block') f.attack('hk', G);                         // húc vai phá đỡ
  else if (A.chon === 'nga') { f.groundHit = true; f.attack(e.state === 'down' ? 'k' : 'p1', G); }
  else f.attack(['p1', 'p2', 'k', 'p3'][f.cIdx], G);
  const [n0, n1] = A.nhip || [.45, .3]; f.aiT = n0 + Math.random() * n1;
}

/* ---- chiêu đôi: COMBO[id](Phong, bạn, G, {aim}) chạy sau cảnh cắt ---- */
export const COMBO = {
  songson(P, m, G, h) {
    h.aim(P); const f = P.fwd(), px = -f.z, pz = f.x;
    m.pos.set(P.pos.x + px * 1.1, 0, P.pos.z + pz * 1.1); m.face = P.face;
    for (const o of [P, m]) { o.chargeDir = f.clone(); o.chargeHit = new Set(); o.set('charge'); o.invul = .8; }
    G.shake(.3);
  },
  kinhlup(P, m, G) {
    P.crit = 3; m.set('cheer'); G.pop(P, 'x3 CHÍ MẠNG', 'crit');
    for (const e of G.fighters) if (e.side === 'dich' && e.up && e.dist(P) < 5) { e.set('hit'); e.t = -.5; }   // khựng lại vì bị Khoa chỉ điểm
  },
  khoanhkhac(P, m, G) {   // địch chậm 3 giây, Phong vẫn nhanh; chụp 1 tấm vào nhật ký
    G.slowDich = 3; G.chupAnh = true; m.set('cheer'); G.chop?.(m);
    G.pop(m, 'TÁCH!', 'crit');
  },
  diemdanh(P, m, G) {     // Trang: hồi 30% máu cho đồng đội (và Phong) trong 6 m quanh Phong
    for (const o of [P, ...G.mates]) if (o.hp > 0 && !o.guc && o.dist(P) < 6) { o.hp = Math.min(o.maxhp, o.hp + Math.round(o.maxhp * .3)); G.pop(o, '+30%', 'ay'); }
    m.set('cheer'); G.pop(P, 'ĐIỂM DANH!', 'crit');
  },
  giaohang(P, m, G) {     // Quân: đưa Phong lướt ra sau lưng địch mạnh nhất gần đó, 2 đòn kế tiếp chí mạng
    const e = G.fighters.filter((o) => o.side === 'dich' && o.up && o.dist(P) < 12).sort((a, b) => (b.trum ? 9 : 0) + b.hp / 40 - (a.trum ? 9 : 0) - a.hp / 40)[0];
    if (e) { const f = e.fwd(); P.pos.set(e.pos.x - f.x * 1.1, 0, e.pos.z - f.z * 1.1); P.faceTo(e); e.set('hit'); e.t = -.6; }
    P.crit = Math.max(P.crit || 0, 2); m.set('cheer'); G.pop(P, 'GIAO HÀNG NHANH!', 'crit');
  },
  songphi(P, m, G) {      // A Páo – Song Phi Dốc: hai người bật nhảy, đá từ trên cao xuống giữa đám địch đông nhất trong 7 m
    const en = G.fighters.filter((o) => o.side === 'dich' && o.up && o.dist(P) < 7);
    const e = en.sort((a, b) => en.filter((o) => o.dist(b) < 2.2).length - en.filter((o) => o.dist(a) < 2.2).length)[0];
    const toi = e ? e.pos.clone() : P.pos.clone().addScaledVector(P.fwd(), 3.5);
    for (const [o, l] of [[P, -.5], [m, .5]]) { o.faceTo?.({ pos: toi }); const f = o.fwd(); o.bayTu = o.pos.clone(); o.bayToi = toi.clone().add({ x: -f.z * l - f.x * .6, y: 0, z: f.x * l - f.z * .6 }); o.invul = 1; o.set('bay'); o.songPhi = o === P; }
    G.pop(m, 'SONG PHI DỐC!', 'crit'); G.sfx('nộ');
  },
  gioloc(P, m, G) {       // cả đoàn tăng tốc 8 giây
    G.gioT = 8; for (const o of [P, ...G.mates]) if (o.hp > 0) o.tocMul = 1.5;
    m.set('cheer'); G.pop(P, 'GIÓ LỐC', 'crit');
  },
};
