/* Người đánh nhau: mô hình + tư thế + trạng thái + tính sát thương (GDD §4). */
import * as THREE from 'three';
import { buildPaint } from './render/painted.js';
import { gopDa } from './render/gop.js';
import { MOVES, VO_THE } from './data.js';
import { VO } from './vo/index.js';
import { nangCap, datTuThe, tuCu, layTuThe, guong, doiGio } from './vo/rig.js';

const TAU = Math.PI * 2;
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const blobGeo = new THREE.CircleGeometry(.42, 14).rotateX(-Math.PI / 2);
const blobMat = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .28, depthWrite: false });
const barGeo = new THREE.PlaneGeometry(.8, .07);

let UID = 0;
export class Fighter {
  constructor(o) {
    Object.assign(this, { side: 'dich', role: 'enemy', tier: null, key: null, name: '', wind: .1 }, o);
    this.uid = ++UID;
    const [hp, luc, toc, li] = o.st;
    Object.assign(this, { maxhp: hp, hp, luc, toc, li });
    this.root = new THREE.Group(); this.pivot = new THREE.Group(); this.root.add(this.pivot);
    this.rig = buildPaint(o.look); nangCap(this.rig); gopDa(this.rig.g, THREE); this.pivot.add(this.rig.g);   // gộp cả người: ~2 lệnh vẽ/người
    if (o.scale) this.rig.g.scale.setScalar(o.scale);
    const blob = new THREE.Mesh(blobGeo, blobMat); blob.position.y = .02; this.root.add(blob);
    if (this.side === 'dich') { // thanh máu nhỏ trên đầu
      this.bar = new THREE.Group(); this.bar.position.y = this.rig.top * (o.scale || 1) + .25; this.root.add(this.bar);
      this.bar.add(new THREE.Mesh(barGeo, new THREE.MeshBasicMaterial({ color: '#141218', depthTest: false })));
      this.barF = new THREE.Mesh(barGeo, new THREE.MeshBasicMaterial({ color: o.trum ? '#e8501c' : '#c9a23a', depthTest: false }));
      this.barF.position.z = .001; this.bar.add(this.barF); this.bar.visible = false; this.bar.renderOrder = 5;
    }
    this.face = 0; this.vel = new THREE.Vector3(); this.y = 0; this.vy = 0;
    this.state = 'idle'; this.t = 0; this.mk = null; this.move = null; this.hitSet = new Set();
    this.invul = 0; this.dodgeCd = 0; this.blockT = 0; this.downDur = 1.2; this.phase = Math.random() * 6; this.speed = 0;
    this.chainN = 0; this.chainKind = ''; this.chainAlt = false; this.lastHitT = -9; this.crit = 0;
    this.no = 0; this.anyi = 0; this.kos = 0; this.engaged = null; this.target = null; this.aiT = Math.random(); this.hurtT = -9;
    this.cur = {}; // tư thế hiện tại (để nội suy mượt)
  }
  get pos() { return this.root.position; }
  fwd(v = new THREE.Vector3()) { return v.set(Math.sin(this.face), 0, Math.cos(this.face)); }
  get alive() { return this.state !== 'out'; }
  get up() { return !['down', 'out', 'getup', 'thrown', 'grabbed'].includes(this.state); }
  get free() { return ['idle', 'run', 'block'].includes(this.state); }
  dist(o) { return Math.hypot(o.pos.x - this.pos.x, o.pos.z - this.pos.z); }
  angTo(o) { return Math.atan2(o.pos.x - this.pos.x, o.pos.z - this.pos.z); }
  faceTo(o) { this.face = this.angTo(o); }
  set(state, t = 0) { this.state = state; this.t = t; }
  soHo(G, giay) { this.soHoT = giay; this.set('soho'); this.speed = 0; G.pop?.(this, 'SƠ HỞ!', 'big'); }   // trùm thở dốc sau đòn nặng trượt / cú lao (TIERS.*.soHo giây)

  attack(mk, G) {
    this.mk = mk; this.move = MOVES[mk]; this.hitSet.clear(); this.set('atk');
    this.windT = this.move.wind || this.wind * (mk === 'eh' ? 1.5 : 1);
    G?.onSwing?.(this);
  }
  // khung thời gian của đòn hiện tại
  get atkPhase() { const m = this.move; if (!m) return 'none'; return this.t < this.windT ? 'wind' : this.t < this.windT + m.act ? 'act' : 'rec'; }

  update(dt, G) {
    this.t += dt; this.invul = Math.max(0, this.invul - dt); this.dodgeCd = Math.max(0, this.dodgeCd - dt);
    const s = this.state;
    if (s === 'block') this.blockT += dt; else this.blockT = 0;
    if (s === 'atk' && !this.move) this.set('idle');
    else if (s === 'atk') {
      const m = this.move, ph = this.atkPhase;
      if (ph === 'act') { this.lunge(dt, m.kind === 'k' ? 1.2 : 2.2, G); G.resolveHits(this); }
      if (this.t >= this.windT + m.act + m.rec) { const truot = this.tt?.soHo && (this.mk === 'hk' || this.mk === 'eh') && !this.hitSet.size; this.set('idle'); this.move = null; if (truot) this.soHo(G, this.tt.soHo); }
    } else if (s === 'hit') { if (this.t > (this.side === 'dich' ? .42 : .32)) this.set('idle'); }
    else if (s === 'down') { if (this.t > this.downDur) { if (this.hp <= 0) this.set('out'); else this.set('getup'); } }
    else if (s === 'getup') { if (this.t > .4) { this.set('idle'); this.invul = .5; } }
    else if (s === 'dodge') { this.vel.copy(this.dodgeDir).multiplyScalar(13 * (1 - this.t / .3)); if (this.t > .25) { this.set('idle'); this.vel.set(0, 0, 0); } }
    else if (s === 'grabbed') { const g = this.grabber; if (!g || g.state !== 'grab') this.set('hit'); else { const f = g.fwd(); this.pos.set(g.pos.x + f.x * .75, 0, g.pos.z + f.z * .75); this.face = g.face + Math.PI; } }
    else if (s === 'grab') { if (this.t > 2 || !this.victim || this.victim.state !== 'grabbed') { if (this.victim?.state === 'grabbed') this.victim.set('hit'); this.victim = null; this.set('idle'); } }
    else if (s === 'thrown') {
      this.vy -= 22 * dt; this.y = Math.max(0, this.y + this.vy * dt);
      G.thrownCollide(this);
      if (this.state === 'thrown' && this.y <= 0 && this.t > .15) G.land(this, 1);
    } else if (s === 'spin') { this.face += dt * 18; G.spinTick(this, dt); if (this.t > 1.2) { this.set('idle'); } }
    else if (s === 'charge') { this.vel.copy(this.chargeDir).multiplyScalar(12); G.chargeTick(this); if (this.t > .55) { this.set('idle'); this.vel.set(0, 0, 0); if (this.tt?.soHo) this.soHo(G, this.tt.soHo * (this.chargeHit?.size ? .6 : 1.2)); } }
    else if (s === 'soho') { if (this.t > this.soHoT) this.set('idle'); }
    else if (s === 'bay') {   // Song Phi Dốc: bay theo đường cong từ bayTu tới bayToi trong 0,6 giây rồi đáp xuống
      const k = Math.min(1, this.t / .6); this.pos.lerpVectors(this.bayTu, this.bayToi, k); this.y = Math.sin(k * Math.PI) * 1.9; this.vel.set(0, 0, 0);
      if (k >= 1) { this.y = 0; this.set('idle'); G.bayDap?.(this); }
    }
    else if (s === 'cheer' && this.t > .8) this.set('idle');

    // đẩy lùi + va vào vật cứng
    if (!['dodge', 'charge', 'grabbed', 'bay'].includes(s)) { const k = Math.exp(-dt * (s === 'thrown' ? .5 : 7)); this.vel.multiplyScalar(k); }
    if (this.vel.lengthSq() > 1e-4 || this.speed) {
      this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
      G.collideSolids(this);
    }
    if (this.bar) { this.bar.visible = this.alive && this.hp < this.maxhp && this.hp > 0; this.barF.scale.x = Math.max(.001, this.hp / this.maxhp); this.barF.position.x = -.4 * (1 - this.barF.scale.x); this.bar.quaternion.copy(G.camera.quaternion); }
    this.root.rotation.y = this.face;
    this.pose(dt);
  }
  lunge(dt, sp, G) { const f = this.fwd(); this.pos.x += f.x * sp * dt; this.pos.z += f.z * sp * dt; }
  // di chuyển chủ động (người chơi / AI)
  walk(dir, run, dt) {
    const sp = (2.2 + this.toc * .18) * (run ? 1.65 : 1) * (this.state === 'block' ? .35 : 1) * (this.tocMul || 1) * (this.catMul || 1);
    this.pos.x += dir.x * sp * dt; this.pos.z += dir.z * sp * dt; this.speed = sp * Math.hypot(dir.x, dir.z);
    if (this.speed > .05 && this.state !== 'block') { const a = Math.atan2(dir.x, dir.z); this.face += angDiff(this.face, a) * Math.min(1, dt * 16); }
  }

  /* ---------------- tư thế ---------------- */
  pose(dt) {
    const r = this.rig, P = {}, s = this.state, ph = this.phase += dt * (this.speed > 4.5 ? 11 : 8);
    const base = (o) => Object.assign(P, { a0: [-1.1, 0, -.35], a0l: -1.4, a1: [-1.3, 0, .25], a1l: -1.6, l0: -.35, l0k: .35, l1: .3, l1k: .2, bx: .1, by: 0, py: 0, prx: 0, ...o });
    if (this.role === 'crowd' && s === 'idle' && this.speed < .1) base({ a0: [-.3, 0, -.2], a0l: -1.2, a1: [-.3, 0, .2], a1l: -1.2, l0: 0, l0k: .05, l1: 0, l1k: .05, bx: 0 });
    else base();
    const moving = this.speed > .1 && ['idle', 'run', 'block'].includes(s);
    if (moving) {
      const k = Math.min(1, this.speed / 6), w = Math.sin(ph);
      Object.assign(P, { a0: [w * .9 * k - .3, 0, -.15], a1: [-w * .9 * k - .3, 0, .15], a0l: -1.1, a1l: -1.1, l0: -w * .9 * k, l1: w * .9 * k, l0k: Math.max(0, w) * 1.1 * k + .1, l1k: Math.max(0, -w) * 1.1 * k + .1, bx: .1 + .15 * k, py: Math.abs(Math.cos(ph)) * .05 * k });
    } else if (s === 'idle') { P.py = -.03 + Math.sin(ph * .4) * .012; }
    if (s === 'block') Object.assign(P, { a0: [-2.0, 0, -.55], a1: [-2.0, 0, .55], a0l: -2.2, a1l: -2.2, bx: .22, py: -.06 });
    if (s === 'atk' && this.move) {
      const m = this.move, ph2 = this.atkPhase, lead = this.mk === 'p2' ? 1 : 0;
      if (m.kind === 'p') {
        const A = lead ? 'a1' : 'a0', z = lead ? .3 : -.3;
        if (ph2 === 'wind') Object.assign(P, { [A]: [-.5, 0, z * 2], [A + 'l']: -2.1, by: lead ? .35 : -.35 });
        else Object.assign(P, { [A]: [-1.6, 0, -z * .6], [A + 'l']: -.05, by: lead ? -.45 : .45, bx: .25 });
        if (this.mk === 'p3' && ph2 !== 'wind') Object.assign(P, { a0: [-1.7, 0, .2], a0l: -.1, bx: .35, py: -.05 });
      } else {
        const big = this.mk === 'hk' || this.mk === 'eh';
        if (ph2 === 'wind') Object.assign(P, { l1: -1.0, l1k: 1.8, l0k: .5, bx: -.05, py: -.08, a0: [-.6, 0, -.9], a1: [-.6, 0, .9] });
        else Object.assign(P, { l1: big ? -1.75 : -1.45, l1k: .05, l0: .15, l0k: .3, bx: -.3, a0: [-.4, 0, -1.1], a1: [-.4, 0, 1.1], by: big ? .5 : .2 });
      }
    }
    if (s === 'hit') Object.assign(P, { bx: -.4, a0: [-.6, 0, -.7], a1: [-.6, 0, .7], a0l: -.6, a1l: -.6, py: -.04 });
    if (s === 'down' || s === 'out') Object.assign(P, { prx: -1.5, py: .14, bx: 0, a0: [-2.6, 0, -.6], a1: [-2.4, 0, .7], a0l: -.4, a1l: -.3, l0: -.2, l1: .15, l0k: .3, l1k: .1 });
    if (s === 'getup') Object.assign(P, { prx: -.6 * (1 - this.t / .4), bx: .5, py: -.2 });
    if (s === 'dodge') Object.assign(P, { bx: .55, py: -.25, l0: -.9, l0k: 1.2, l1: .6, l1k: .8 });
    if (s === 'grab') Object.assign(P, { a0: [-1.4, 0, .2], a1: [-1.4, 0, -.2], a0l: -.5, a1l: -.5, bx: .15 });
    if (s === 'grabbed') Object.assign(P, { bx: -.25, a0: [-.2, 0, -.4], a1: [-.2, 0, .4], a0l: -.3, a1l: -.3, py: .08 });
    if (s === 'thrown') Object.assign(P, { prx: -1.2 - this.t * 4, py: this.y + .2 });
    if (s === 'spin') Object.assign(P, { a0: [0, 0, -1.45], a1: [0, 0, 1.45], a0l: -.2, a1l: -.2, l0: -.4, l1: .4, bx: 0 });
    if (s === 'bay') Object.assign(P, { bx: -.3, a0: [-1.2, 0, -.4], a1: [-1.2, 0, .4], a0l: -.6, a1l: -.6, l0: -1.5, l0k: .1, l1: .9, l1k: 1.6 });
    if (s === 'charge') Object.assign(P, { bx: .55, a0: [-.9, 0, -.2], a1: [-.4, 0, .5], a0l: -2.2, a1l: -1.8, l0: -1.0, l0k: .6, l1: .8, l1k: 1.0 });
    if (s === 'cheer') Object.assign(P, { a1: [-2.9, 0, .2], a1l: -.2, bx: -.05 });
    if (s === 'soho') Object.assign(P, { bx: .65, py: -.18, a0: [-.75, 0, -.25], a0l: -.25, a1: [-.75, 0, .25], a1l: -.25, l0: -.35, l0k: .7, l1: .3, l1k: .6, by: Math.sin(this.t * 9) * .05 });   // chống gối thở dốc
    if (s === 'ngoi') Object.assign(P, { py: -.62, bx: .28, prx: 0, l0: -1.45, l0k: .5, l1: -1.3, l1k: .9, a0: [-.5, 0, -.45], a0l: -.6, a1: [-.7, 0, .5], a1l: -.9 });   // thua, ngồi bệt nói chuyện sau trận
    if (this.dangNoi && (s === 'idle' || s === 'ngoi') && !moving) { const g = Math.sin(this.phase * 1.7); P.a1 = [-1.15 + g * .22, 0, .4]; P.a1l = -1.0 + g * .3; P.by = (P.by || 0) + g * .06; }   // cử chỉ tay khi đang nói
    if (this.grabHold) Object.assign(P, { a0: [-1.4, 0, .2], a1: [-1.4, 0, -.2], a0l: -.5, a1l: -.5 });

    // chiêu võ (nếu đòn / tư thế có gắn): thay tư thế cũ
    let T = null; const vk = s === 'atk' && this.move?.vo ? this.move.vo : VO_THE[s], ch = vk && VO[vk];
    if (ch && !this.grabHold) {
      const m = this.move, tc = s === 'atk' ? doiGio(ch, this.t, this.windT, m.act, m.rec) : Math.max(0, Math.min(ch.moc.het, s === 'block' ? this.blockT : this.t));
      T = layTuThe(ch, tc); const gm = s === 'atk' && m.guong; if (gm) T = guong(T, gm);
    }
    if (!T) T = tuCu(P);
    if (moving && T !== null && ch) { const L = tuCu(P); for (const key of ['duiP', 'goiP', 'duiT', 'goiT']) T[key] = L[key]; } // vừa đỡ vừa chạy: chân bước
    const k = 1 - Math.exp(-dt * (s === 'atk' ? 32 : 16)), C = this.cur;
    for (const key in T) {
      const v = T[key]; C[key] ??= v.slice();
      for (let i = 0; i < 3; i++) C[key][i] += ((v[i] || 0) - C[key][i]) * k;
    }
    for (const key in C) if (!(key in T)) for (let i = 0; i < 3; i++) C[key][i] *= 1 - k;   // khớp chiêu không dùng: về 0
    if (s === 'out' || s === 'down') C.goc = T.goc.slice();
    datTuThe(r, C, this.pivot, r.lean || 0);
  }
}
