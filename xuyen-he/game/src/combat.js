/* Luật đánh: trúng đòn, đỡ / đỡ đẹp, combo xen kẽ, túm ném, đẩy vào vật, đá đổ bảng, Nộ, Ăn ý (GDD §4). */
import { MOVES } from './data.js';
import { angDiff } from './fighter.js';

export const dmgCalc = (base, atk, def, mult = 1) => Math.max(1, Math.round(base * atk.luc / 10 * (1 - def.li / (def.li + 40)) * (0.9 + Math.random() * 0.2) * mult * (atk.uotMul || 1) * (atk.sangT > performance.now() ? 1.25 : 1) * (def.state === 'soho' ? 1.5 : 1)));   // trùm đang sơ hở (thở dốc sau đòn trượt): ăn đòn ×1,5
// phe 'dan' (người đi chợ) không phải đối thủ; đòn của Phong / địch vẫn quệt trúng họ (xem resolveHits)
const foes = (G, f, dan) => G.fighters.filter((o) => o.alive && o.side !== f.side && (dan || o.side !== 'dan'));

export function combatAPI(G) {
  Object.assign(G, {
    resolveHits(a) {
      const m = a.move, f = a.fwd();
      for (const t of foes(G, a, a.role === 'player' || a.side === 'dich')) {
        if (a.hitSet.has(t) || t.invul > 0 || t.state === 'thrown' || t.state === 'grabbed') continue;
        if (!t.up && !(a.groundHit && t.state === 'down' && t.hp > 0)) continue;
        const d = a.dist(t); if (d > m.range + .25) continue;
        if (Math.abs(angDiff(a.face, a.angTo(t))) > m.arc / 2 + (d < .6 ? 1 : 0)) continue;
        a.hitSet.add(t); G.hit(a, t, m, f);
      }
      if (a.role === 'player' && m.kind === 'k') G.kickProps(a);
    },

    hit(a, t, m, dir, opt = {}) {
      // người đi chợ: không mất máu, ngã rồi kẹt lại; Phong đánh trúng thì bị nhắc
      if (t.side === 'dan') {
        t.vel.copy(dir).multiplyScalar(1.5); t.set('down'); t.downDur = 1; t.ket = true; t.ketT = 0; t.duocCuu = false; a.hitSet?.add(t);
        if (a.role === 'player') { G.pop(t, 'ĐỪNG ĐÁNH DÂN!', 'big'); G.stats.danVa = (G.stats.danVa || 0) + 1; } else G.pop(t, 'Á!', 'chip');
        return;
      }
      // đỡ
      if (t.state === 'block' && Math.abs(angDiff(t.face, t.angTo(a))) < 1.4 && !opt.unblockable) {
        if (t.role === 'player' && a.doiThu && !m.guardBreak) G.hdSu?.('do');
        if (t.role === 'player' && a.cach === 'xoay' && a.xoayN === 3) { a.xoayN = 0; a.set('down'); a.downDur = 1.8; G.pop(a, 'MẤT THĂNG BẰNG!', 'big'); G.hdSu?.('xoay3'); G.stats.xoay3 = (G.stats.xoay3 || 0) + 1; }
        if (m.guardBreak) { G.pop(t, 'PHÁ THẾ', 'big'); }
        else if (t.blockT < .15 && t.role !== 'crowd') { // đỡ đẹp → phản đòn tự động
          G.pop(t, 'ĐỠ ĐẸP!', 'big'); a.set('hit'); a.vel.copy(dir).multiplyScalar(2);
          const c = dmgCalc(14, t, a); a.hp -= c; G.pop(a, c); G.afterDamage(t, a, c, MOVES.p3);
          t.set('atk'); t.mk = 'p3'; t.move = MOVES.p3; t.windT = 0; t.t = .05; t.hitSet.clear(); t.hitSet.add(a);
          G.sfx('perfect'); return;
        } else { const c = Math.max(1, Math.round(dmgCalc(m.dmg, a, t) * .2)); t.hp -= c; t.vel.copy(dir).multiplyScalar(1.2); G.pop(t, c, 'chip'); G.sfx('block'); G.afterDamage(a, t, c, m, true); return; }
      }
      let mult = opt.mult || 1;
      // combo xen kẽ đấm + đá: đòn thứ 5 +20%
      if (G.time - a.lastHitT > 1.1) { a.chainN = 0; a.chainAlt = false; a.chainKind = ''; }
      a.chainN++; if (a.chainKind && a.chainKind !== m.kind) a.chainAlt = true; a.chainKind = m.kind; a.lastHitT = G.time;
      if (a.role === 'player') G.stats.maxCombo = Math.max(G.stats.maxCombo, a.chainN);
      if (a.chainN >= 5 && a.chainAlt) { mult *= 1.2; G.pop(a, 'COMBO 5!', 'big'); a.chainN = 0; a.chainAlt = false; }
      if (a.crit > 0 && a.role === 'player') { mult *= 2; a.crit--; G.pop(t, 'CHÍ MẠNG', 'crit'); }
      const c = dmgCalc(opt.base ?? m.dmg, a, t, mult);
      t.hp -= c; t.lastBy = a; t.hurtT = G.time;
      if (t.hpSan && t.hp < t.hpSan) t.hp = t.hpSan;   // trận hướng dẫn: chưa cho gục
      if (t.role === 'player') { t.vay = (t.vay || []).filter((x) => G.time - x < 1.5); t.vay.push(G.time); if (t.vay.length >= 4 && t.hp > 0) { t.vay = []; t.invul = .7; G.pop(t, 'THOÁT VÂY', 'chip'); } }   // bị đánh hội đồng: 4 đòn / 1,5 s → miễn đòn 0,7 s
      if (t.tt?.canVe && G.fighters.some((o) => o.tier === t.tt.canVe && o.hp > 0)) { t.hp += Math.round(c * .85); if (G.time - (t.canVeT || -9) > 1.2) { t.canVeT = G.time; G.pop(t, 'CẬN VỆ ĐỠ!', 'chip'); } }   // trùm có cận vệ (TIERS.*.canVe): còn cận vệ thì chỉ ăn 15% sát thương
      if (a.role === 'player' && t.doiThu) { if (a.mk === 'thacdo') G.hdSu?.('thacdo'); G.hdSu?.(m.guardBreak ? 'nang' : m.kind === 'k' ? 'da' : 'dam'); }
      G.pop(t, c, mult > 1.5 ? 'crit' : a.role === 'player' ? 'me' : '');
      const armor = t.trum && !m.hard && !m.down;
      const push = (opt.push ?? m.push) * (t.trum ? .35 : 1);
      t.vel.copy(dir).multiplyScalar(push); t.kbBase = c; t.kbBy = a;
      if (t.state === 'atk' && !armor) t.move = null;
      if (t.state === 'grab') { if (t.victim) t.victim.set('hit'); t.victim = null; }
      if (t.hp <= 0) { t.hp = 0; t.set('down'); t.downDur = t.side === 'dich' ? 1.6 : t.role === 'mate' ? Infinity : 99; if (t.role === 'mate') t.guc = true; G.ko(a, t); }
      else if (G.tran?.cau && t.side === 'dich' && !t.trum && a.side === 'ta' && (() => { const C = G.tran.cau; return t.pos.x > C.x0 && t.pos.x < C.x1 && Math.abs(t.pos.z - C.z) < C.r && (Math.abs(t.pos.z - C.z) > C.r - .75 || Math.abs(dir.z) > .55); })()) {
        // trận cầu treo (T.cau = { x0, x1, z, r }): địch trên mặt cầu bị đánh dạt vào dây cáp → mất thăng bằng, ngã lâu
        t.set('down'); t.downDur = 2.4; t.hp = Math.max(1, t.hp - 6); t.vel.z += Math.sign(t.pos.z - G.tran.cau.z || dir.z || 1) * 2; G.pop(t, 'VÀO CÁP!', 'big'); G.stats.cap = (G.stats.cap || 0) + 1;
      }
      else if (m.down || opt.down) { t.set('down'); t.downDur = opt.downDur || 1.2; }
      else if (!armor || t.state !== 'atk') { if (!armor) t.set('hit'); }
      G.sfx(m.kind === 'k' ? 'kick' : 'punch', c);
      G.shake(m.hard || m.down ? .18 : .07);
      G.afterDamage(a, t, c, m);
    },

    afterDamage(a, t, c, m, blocked) {
      if (a.role === 'player') a.no = Math.min(100, a.no + c * .45);
      if (t.role === 'player') t.no = Math.min(100, t.no + c * .6);
      // Ăn ý: Phong đánh trúng khi bạn ở gần 5 m → +2; bạn cứu Phong → +15
      if (a.role === 'player' && !blocked) for (const mt of G.mates) if (mt.hp > 0 && mt.dist(a) < 5) mt.anyi = Math.min(100, mt.anyi + 2);
      if (a.role === 'mate' && t.target === G.phong && (t.state === 'atk' || t.dist(G.phong) < 2.2) && G.time - (a.rescueT || -9) > 2) {
        a.rescueT = G.time; a.anyi = Math.min(100, a.anyi + 15); G.pop(a, '+ĂN Ý', 'ay'); G.say(a, 'cuu');
      }
      if (t.role === 'player' && t.hp > 0 && t.hp < t.maxhp * .3) G.say(t, 'mau', 12);
      if (t.role === 'mate' && t.hp > 0 && t.hp < t.maxhp * .3 && !t.daMau) { t.daMau = 1; G.say(t, 'mau', 8); }
      if (t.side === 'dich' && t.trum && t.hp > 0 && t.hp < t.maxhp * .35 && !t.daMau) { t.daMau = 1; G.say(t, 'mau', 0); }
    },

    ko(a, t) {
      if (t.koed) return; t.koed = true;
      if (t.omHang) G.giuHang?.(t);
      if (t.side === 'dich') {
        a.kos++; if (a.role === 'player' || a.role === 'mate') G.say(a, 'ha', 7);
        if (Math.random() < .3) { const o = G.fighters.find((x) => x.side === 'dich' && x.hp > 0 && x !== t && x.dist(t) < 6); if (o) G.say(o, o.trum ? 'ra' : 'thayGuc', 9); }
        G.stats.kos[a.key || 'khac'] = (G.stats.kos[a.key || 'khac'] || 0) + 1;
      } else if (t.role === 'mate') { G.say(t, 'guc', 0); }
      else if (t.role === 'player') G.lose();
    },

    // va vào vật cứng / tường
    collideSolids(f) {
      const A = G.world, sp = Math.hypot(f.vel.x, f.vel.z);
      for (const s of A.solids) {
        const dx = f.pos.x - s.x, dz = f.pos.z - s.z, ox = s.hw + .3 - Math.abs(dx), oz = s.hd + .3 - Math.abs(dz);
        if (ox > 0 && oz > 0) {
          if (ox < oz) f.pos.x += Math.sign(dx) * ox; else f.pos.z += Math.sign(dz) * oz;
          if ((sp > 2.6 || (s.xm && f.trum && sp > 1.1)) && f.kbBy && (f.state === 'hit' || f.state === 'down' || f.state === 'thrown')) G.splat(f, s);   // trùm nặng: đẩy nhẹ vào chồng bao cũng đổ
        }
      }
      const lim = (v, m) => Math.max(-m, Math.min(m, v)), x0 = f.pos.x, z0 = f.pos.z;
      f.pos.x = Math.min(lim(f.pos.x, A.W - .5), (A.xMax ?? A.W) - .5); f.pos.z = lim(f.pos.z, A.D - .5);
      if ((x0 !== f.pos.x || z0 !== f.pos.z) && sp > 2.6 && f.kbBy && f.state !== 'out') G.splat(f, null);
    },
    // đẩy vào vật: x1.5 sát thương (thêm 50% đòn vừa ăn) + ngã 2 giây
    splat(f, s) {
      const a = f.kbBy; f.kbBy = null; f.vel.set(0, 0, 0);
      const c = Math.max(1, Math.round((f.kbBase || 8) * .5)); if (f.hp > 0) { f.hp -= c; G.pop(f, c + ' VA!', 'crit'); }
      if (f.hp <= 0) { f.hp = 0; f.set('down'); f.downDur = 1.6; if (f.state !== 'out') G.ko(a, f); }
      else { f.set('down'); f.downDur = 2; }
      if (s?.xm && f.trum && !s.xmDo && f.hp > 0) {   // chồng bao xi măng đổ đè trùm: mất thêm 12% máu, nằm 3 giây
        s.xmDo = 1; const d = Math.round(f.maxhp * .12); f.hp = Math.max(1, f.hp - d); G.pop(f, d + ' BAO ĐÈ!', 'crit'); f.downDur = 3;
        if (s.o) { s.o.scale.y = .45; s.o.position.y *= .45; s.o.rotation.z = .25; } G.stats.baoDe = (G.stats.baoDe || 0) + 1; G.sfx('crash');
      } else if (s?.sap && !s.sap.do) G.sapDo(s, a); else if (s?.o) G.wobble(s.o);
      G.sfx('wall'); G.shake(.25);
    },
    // sạp chợ đổ: mái sập nghiêng, hàng văng ra; người đứng sát bị đè ngã
    sapDo(s, a) {
      const S = s.sap; S.do = 1; S.t = 0; G.stats.sapDo = (G.stats.sapDo || 0) + 1;
      for (const h of S.hang) h.userData.p0 ??= h.position.clone(), h.userData.r0 ??= h.rotation.x;
      for (const h of S.hang) h.userData.v = [(Math.random() - .5) * 3, 2 + Math.random() * 2, (Math.random() - .5) * 3];
      G.pop({ pos: { x: s.x, z: s.z }, rig: { top: 1.6 } }, 'SẠP ĐỔ!', 'big'); G.sfx('crash'); G.shake(.3);
      for (const o of G.fighters) if (o.side === 'dich' && o.up && Math.hypot(o.pos.x - s.x, o.pos.z - s.z) < 1.8) { o.set('down'); o.downDur = 1.6; o.kbBy = null; if (a) o.lastBy = a; }
    },

    // túm + ném
    tryGrab(p) {
      const t = foes(G, p).filter((o) => o.up && !o.trum && o.state !== 'block' && p.dist(o) < 1.3 && Math.abs(angDiff(p.face, p.angTo(o))) < 1).sort((x, y) => p.dist(x) - p.dist(y))[0];
      if (!t) return false;
      p.set('grab'); p.victim = t; t.set('grabbed'); t.grabber = p; t.move = null; G.sfx('grab'); return true;
    },
    throwVictim(p, dir) {
      const t = p.victim; if (!t) return; p.victim = null; p.set('atk'); p.mk = 'p3'; p.move = { ...MOVES.p3, dmg: 0, range: 0 }; p.windT = 0; p.t = .1; p.hitSet.clear();
      if (dir) p.face = Math.atan2(dir.x, dir.z);
      const f = p.fwd(); t.set('thrown'); t.vel.copy(f).multiplyScalar(9.5); t.vy = 5.5; t.y = .3; t.thrower = p; t.kbBy = p; t.kbBase = 12;
      G.sfx('throw');
    },
    knee(p) { const t = p.victim; if (!t) return; const c = dmgCalc(8, p, t); t.hp -= c; G.pop(t, c, 'me'); G.afterDamage(p, t, c, MOVES.k); G.sfx('punch'); p.grabHold = .2; if (t.hp <= 0) { t.hp = 0; p.victim = null; p.set('idle'); t.set('down'); t.downDur = 1.6; G.ko(p, t); } },
    thrownCollide(t) {
      for (const o of G.fighters) {
        if (o === t || o === t.thrower || !o.up || o.side !== t.side || t.dist(o) > .8) continue;
        const c = dmgCalc(10, t.thrower, o); o.hp -= c; G.pop(o, c, 'me'); o.vel.copy(t.vel).multiplyScalar(.5); o.set('down'); o.downDur = 1.4; o.lastBy = t.thrower;
        if (o.hp <= 0) { o.hp = 0; G.ko(t.thrower, o); }
        G.sfx('wall'); G.land(t, 1); return;
      }
    },
    land(t, mult) {
      if (t.state !== 'thrown') return;
      t.y = 0; const a = t.thrower, c = dmgCalc(18, a, t, mult); t.hp -= c; G.pop(t, c, 'me'); G.afterDamage(a, t, c, MOVES.p3);
      t.set('down'); t.downDur = 1.4; t.vel.multiplyScalar(.3); G.shake(.2); G.sfx('land');
      if (t.hp <= 0) { t.hp = 0; G.ko(a, t); }
    },

    // đá đổ bảng quảng cáo: 40 sát thương trong vùng đổ
    kickProps(p) {
      for (const s of G.world.props) {
        if (s.fallen) continue;
        const dx = s.x - p.pos.x, dz = s.z - p.pos.z; if (Math.hypot(dx, dz) > 2.1) continue;
        const nx = Math.sin(s.ry), nz = Math.cos(s.ry); // pháp tuyến mặt bảng
        s.dir = (dx * nx + dz * nz) > 0 ? 1 : -1; s.fallen = 1; s.t = 0; s.by = p; G.sfx('creak'); G.pop(p, 'ĐỔ!', 'big');
      }
    },
    tickProps(dt) {
      for (const s of G.world.solids) {
        const S = s.sap; if (!S || S.do !== 1) continue;
        S.t += dt; const k = Math.min(1, (S.t / .5) ** 2); S.mai.rotation.z = -k * .55; S.mai.position.y = -k * .15;
        for (const h of S.hang) { const v = h.userData.v; h.position.x += v[0] * dt; h.position.z += v[2] * dt; h.position.y = Math.max(.11, h.position.y + v[1] * dt); v[1] -= 12 * dt; h.rotation.x += dt * 6; }
        if (S.t > .9) S.do = 2;
      }
      for (const s of G.world.props) {
        if (s.fallen !== 1) continue;
        s.t += dt; const k = Math.min(1, (s.t / .55) ** 2); s.piv.rotation.x = s.dir * k * Math.PI / 2 * .97;
        if (k >= 1) {
          s.fallen = 2; G.shake(.35); G.sfx('crash');
          const nx = Math.sin(s.ry) * s.dir, nz = Math.cos(s.ry) * s.dir, tx = nz, tz = -nx;
          for (const o of G.fighters) {
            if (!o.alive || o.side !== 'dich' || o.state === 'out') continue;
            const rx = o.pos.x - s.x, rz = o.pos.z - s.z, along = rx * nx + rz * nz, lat = rx * tx + rz * tz;
            if (along > .2 && along < 3.8 && Math.abs(lat) < 1.8) {
              o.hp -= 40; G.pop(o, '40', 'crit'); o.set('down'); o.downDur = 2; o.vel.set(0, 0, 0);
              if (o.hp <= 0) { o.hp = 0; G.ko(s.by, o); }
            }
          }
        }
      }
    },

    // Nộ: Lốc Xoáy
    rage(p) { if (p.no < 100 || !p.free) return false; p.no = 0; p.set('spin'); p.invul = 1.3; p.spinAcc = 0; G.banner('LỐC XOÁY', '#c8141d'); G.sfx('nộ'); return true; },
    spinTick(p, dt) {
      p.spinAcc += dt; if (p.spinAcc < .25) return; p.spinAcc = 0; const last = p.t > .95;
      for (const t of foes(G, p)) { if (!t.up || p.dist(t) > 2.7) continue; const d = { x: t.pos.x - p.pos.x, z: t.pos.z - p.pos.z }, l = Math.hypot(d.x, d.z) || 1; G.hit(p, t, MOVES.p1, { x: d.x / l, z: d.z / l, y: 0 }, { base: 14, push: 2.5, down: last, unblockable: true }); }
    },
    // Song Phi Dốc: đáp xuống – mọi địch trong 2,2 m ngã, không đỡ được (người đáp sau đánh trúng ai chưa bị trúng)
    bayDap(f) {
      G.shake(.35); G.sfx('crash');
      for (const t of foes(G, f)) { if (!t.up || f.dist(t) > 2.2) continue; const d = { x: t.pos.x - f.pos.x, z: t.pos.z - f.pos.z }, l = Math.hypot(d.x, d.z) || 1;
        G.hit(f, t, MOVES.hk, { x: d.x / l, z: d.z / l, y: 0 }, { base: t.trum ? 16 : 24, push: 5, down: true, unblockable: true }); }
      if (f.songPhi) { G.stats.songPhi = (G.stats.songPhi || 0) + 1; f.songPhi = false; }
    },
    // Song Sơn: húc đôi
    chargeTick(f) {
      // lao thân đâm vào cột / vật cứng (TIERS.*.cot): ngã choáng 3 giây
      if (f.tt?.cot && f.t > .08) for (const o of G.world.solids) if (!o.sap && Math.abs(f.pos.x - o.x) < o.hw + .45 && Math.abs(f.pos.z - o.z) < o.hd + .45) { f.vel.set(0, 0, 0); f.downDur = 3; f.set('down'); G.pop(f, 'ĐÂM CỘT! CHOÁNG', 'big'); G.shake(.3); G.sfx('kick', 30); G.stats.damCot = (G.stats.damCot || 0) + 1; if (o.o) G.wobble?.(o.o); return; }
      for (const t of foes(G, f)) {
        if (!t.up || f.dist(t) > 1.35 || (f.chargeHit ||= new Set()).has(t)) continue;
        f.chargeHit.add(t); G.hit(f, t, MOVES.hk, f.chargeDir, { base: 28, push: 7, down: true, unblockable: true });
      }
    },
  });
}
