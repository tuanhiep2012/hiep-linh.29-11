// TRƯỜNG LOẠN — Bước 1: đi lại, đánh nhau, 1 đợt địch.
import * as THREE from 'three';

const V3 = THREE.Vector3;
const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const BOUNDS = { x0: -17, x1: 17, z0: -10.5, z1: 9.5 };

// ---------- Renderer (độ phân giải thấp → pixel) ----------
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' });
renderer.setPixelRatio(1);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9cc3e0);
scene.fog = new THREE.Fog(0x9cc3e0, 28, 60);
const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 200);

function resize() {
  const w = innerWidth, h = innerHeight;
  const s = Math.max(2, Math.round(h / 270));
  renderer.setSize(Math.ceil(w / s), Math.ceil(h / s), false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

scene.add(new THREE.HemisphereLight(0xffffff, 0x665544, 1.1));
const sun = new THREE.DirectionalLight(0xfff0dd, 1.8);
sun.position.set(8, 20, 10);
scene.add(sun);

// ---------- Texture pixel tự vẽ ----------
function pixTex(w, h, draw, rep = [1, 1]) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep[0], rep[1]);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const lam = (o) => new THREE.MeshLambertMaterial(typeof o === 'number' ? { color: o } : o);
function box(w, h, d, mat, x = 0, y = 0, z = 0, parent = scene) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof mat === 'number' ? lam(mat) : mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

// ---------- Sân trường ----------
const colliders = []; // {x,z,r}
function buildSchool() {
  const tiles = pixTex(32, 32, (g, w, h) => {
    g.fillStyle = '#a9a39a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) {
      g.fillStyle = Math.random() < .5 ? '#9d978e' : '#b4aea4';
      g.fillRect(Math.random() * w | 0, Math.random() * h | 0, 1, 1);
    }
    g.fillStyle = '#8a857d'; g.fillRect(0, 0, w, 1); g.fillRect(0, 0, 1, h);
  }, [20, 16]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(44, 34), lam({ map: tiles }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, 1);
  scene.add(ground);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), lam(0x5f8a3c));
  grass.rotation.x = -Math.PI / 2; grass.position.y = -0.02;
  scene.add(grass);

  // Toà nhà chính
  const facade = pixTex(64, 16, (g, w, h) => {
    g.fillStyle = '#e8d9a8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c9b98a'; g.fillRect(0, 7, w, 1); g.fillRect(0, 15, w, 1);
    for (let x = 1; x < w; x += 4) for (const y of [2, 10]) {
      g.fillStyle = '#3b5c7a'; g.fillRect(x, y, 2, 3);
      g.fillStyle = '#7fa6c4'; g.fillRect(x, y, 1, 1);
    }
  }, [1, 1]);
  const bmat = [lam(0xd8c896), lam(0xd8c896), lam(0x8a3b2a), lam(0x8a3b2a), lam({ map: facade }), lam(0xd8c896)];
  box(40, 8, 6, bmat, 0, 4, -15);
  box(41, 0.6, 7, 0x8a3b2a, 0, 8.3, -15);
  box(4, 3, 0.3, 0x5a3a22, 0, 1.5, -11.9);           // cửa chính
  box(8, 1, 0.2, 0xb3121b, 0, 6.6, -11.85);          // biển trường
  const sign = pixTex(64, 8, (g) => {
    g.fillStyle = '#b3121b'; g.fillRect(0, 0, 64, 8);
    g.fillStyle = '#ffdf3a'; g.font = 'bold 7px monospace'; g.textBaseline = 'top';
    g.fillText('THPT HAC LONG', 4, 0);
  });
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 0.95), new THREE.MeshBasicMaterial({ map: sign }));
  sm.position.set(0, 6.6, -11.74); scene.add(sm);

  // Tường rào + cổng
  for (const s of [-1, 1]) box(0.6, 1.6, 26, 0xcfc6b8, s * 19.5, 0.8, 0);
  box(15, 1.6, 0.6, 0xcfc6b8, -12, 0.8, 13.5);
  box(15, 1.6, 0.6, 0xcfc6b8, 12, 0.8, 13.5);
  for (const s of [-1, 1]) box(1, 1.9, 1, 0x9d958a, s * 4.5, 0.95, 13.5);

  // Cột cờ
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 8, 6), lam(0xdddddd));
  pole.position.set(-8, 4, -6.5); scene.add(pole);
  box(1.6, 1, 0.05, 0xda251d, -7.15, 7.3, -6.5);
  box(0.35, 0.35, 0.07, 0xffde00, -7.15, 7.3, -6.5);
  box(1.4, 0.4, 1.4, 0x9d958a, -8, 0.2, -6.5);
  colliders.push({ x: -8, z: -6.5, r: 0.9 });

  // Cây
  for (const [x, z] of [[13, -7], [15, 6], [-14.5, 5], [-15, -4]]) {
    box(0.6, 2.4, 0.6, 0x6b4a2b, x, 1.2, z);
    box(2.6, 1.6, 2.6, 0x3f7a2f, x, 3, z);
    box(1.8, 1.2, 1.8, 0x4f9038, x, 4.3, z);
    colliders.push({ x, z, r: 0.7 });
  }
  // Ghế đá
  for (const [x, z] of [[5, -8.5], [-4, 8.5], [9, 3]]) {
    box(2.4, 0.2, 0.7, 0x8f8f8f, x, 0.55, z);
    for (const s of [-1, 1]) box(0.3, 0.45, 0.6, 0x7a7a7a, x + s * 0.9, 0.23, z);
    colliders.push({ x: x - 0.7, z, r: 0.55 }, { x: x + 0.7, z, r: 0.55 });
  }
}
buildSchool();

// ---------- Âm thanh (tạo bằng code) ----------
let ac = null, noiseBuf = null;
function initAudio() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.25, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ac = null; }
}
function sfx(type) {
  if (!ac) return;
  const t = ac.currentTime;
  const env = (node, v, dur) => {
    const g = ac.createGain();
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    node.connect(g).connect(ac.destination);
  };
  if (type === 'hit' || type === 'heavy') {
    const heavy = type === 'heavy';
    const n = ac.createBufferSource(); n.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = heavy ? 900 : 1800;
    n.connect(f); env(f, heavy ? 0.7 : 0.45, heavy ? 0.2 : 0.1); n.start(t); n.stop(t + 0.25);
    const o = ac.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(heavy ? 130 : 200, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.14);
    env(o, 0.8, 0.16); o.start(t); o.stop(t + 0.18);
  } else if (type === 'block') {
    const o = ac.createOscillator(); o.type = 'square'; o.frequency.value = 880;
    env(o, 0.15, 0.06); o.start(t); o.stop(t + 0.08);
  } else if (type === 'swing') {
    const n = ac.createBufferSource(); n.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2500;
    n.connect(f); env(f, 0.12, 0.08); n.start(t); n.stop(t + 0.1);
  } else if (type === 'special') {
    const o = ac.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(660, t + 0.35);
    env(o, 0.25, 0.4); o.start(t); o.stop(t + 0.42);
  }
}

// ---------- Nhân vật khối vuông ----------
function makeChar(look) {
  const mats = [];
  const M = (c) => { const m = lam(c); mats.push(m); return m; };
  const g = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 0.95; g.add(body);
  const torso = box(0.72, 0.8, 0.42, M(look.shirt), 0, 0.42, 0, body);
  if (look.jacket) {
    for (const s of [-1, 1]) box(0.24, 0.82, 0.44, M(look.jacket), s * 0.25, 0.42, 0, body);
  }
  const head = new THREE.Group(); head.position.y = 0.85; body.add(head);
  box(0.46, 0.46, 0.46, M(look.skin), 0, 0.23, 0, head);
  box(0.5, 0.16, 0.5, M(look.hair), 0, 0.5, -0.02, head);
  box(0.5, 0.3, 0.12, M(look.hair), 0, 0.35, -0.21, head);
  for (const s of [-1, 1]) box(0.07, 0.07, 0.02, M(0x111111), s * 0.11, 0.26, 0.235, head);
  if (look.band) box(0.52, 0.08, 0.52, M(look.band), 0, 0.4, 0, head);
  const limb = (x, y, len, w, col, end, endCol) => {
    const p = new THREE.Group(); p.position.set(x, y, 0); body.add(p);
    box(w, len, w, M(col), 0, -len / 2, 0, p);
    box(w + 0.02, end, w + 0.04, M(endCol), 0, -len - end / 2 + 0.02, end === 0.14 ? 0.05 : 0, p);
    return p;
  };
  const armL = limb(-0.48, 0.78, 0.6, 0.2, look.jacket || look.shirt, 0.16, look.skin);
  const armR = limb(0.48, 0.78, 0.6, 0.2, look.jacket || look.shirt, 0.16, look.skin);
  const legL = limb(-0.18, 0.02, 0.83, 0.26, look.pants, 0.14, 0x1a1a1a);
  const legR = limb(0.18, 0.02, 0.83, 0.26, look.pants, 0.14, 0x1a1a1a);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.55, 10),
    new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.35, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  g.scale.setScalar(look.scale || 1);
  scene.add(g);
  return { g, body, head, armL, armR, legL, legR, mats, shadow, torso };
}

// ---------- Đòn đánh ----------
// start = thời gian vung, active = lúc trúng, rec = hồi chiêu
const ATK = {
  p1: { dmg: 7, start: .07, active: .08, rec: .16, range: 1.45, kb: 2.5, stun: .32, pose: 'jabR', next: true, lunge: 2 },
  p2: { dmg: 7, start: .07, active: .08, rec: .18, range: 1.45, kb: 2.5, stun: .32, pose: 'jabL', next: true, lunge: 2 },
  p3: { dmg: 13, start: .13, active: .1, rec: .32, range: 1.7, kb: 8, stun: .5, pose: 'upper', knock: true, lunge: 4, heavy: true },
  kick: { dmg: 11, start: .15, active: .1, rec: .3, range: 1.9, kb: 6, stun: .45, pose: 'kick', lunge: 3, heavy: true },
  spin: { dmg: 22, start: .12, active: .45, rec: .3, range: 3.2, kb: 11, stun: .8, pose: 'spin', aoe: true, knock: true, heavy: true, unblock: true },
  e_jab: { dmg: 8, start: .42, active: .1, rec: .45, range: 1.45, kb: 3, stun: .35, pose: 'jabR', lunge: 2.5 },
  e_heavy: { dmg: 16, start: .65, active: .12, rec: .6, range: 1.85, kb: 8, stun: .5, pose: 'upper', knock: true, lunge: 4, heavy: true },
};
const POPS = ['BỐP!', 'BỤP!', 'CHÁT!', 'HỰ!'];

const fighters = [];
let freeze = 0, shake = 0, combo = 0, comboT = 0, bestCombo = 0;

class Fighter {
  constructor(o) {
    Object.assign(this, { team: o.team, hp: o.hp, maxHp: o.hp, speed: o.speed, ai: o.ai, kind: o.kind || '' });
    this.p = makeChar(o.look);
    this.g = this.p.g;
    this.pos = this.g.position;
    this.pos.set(o.x, 0, o.z);
    this.vel = new V3();
    this.face = o.face || 0;
    this.state = 'idle'; this.t = 0; this.anim = Math.random() * 10;
    this.radius = 0.45 * (o.look.scale || 1);
    this.flash = 0; this.inv = 0; this.dodgeCd = 0; this.atkCd = rand(.5, 1.5);
    this.rage = 0; this.hitSet = new Set(); this.dead = false; this.gone = 0;
    this.strafe = Math.random() < .5 ? 1 : -1;
    if (this.team === 1) this.makeBar();
    fighters.push(this);
  }
  makeBar() {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(1, .12), new THREE.MeshBasicMaterial({ color: 0x220000 }));
    const fg = new THREE.Mesh(new THREE.PlaneGeometry(1, .12), new THREE.MeshBasicMaterial({ color: 0xff3a2a }));
    fg.position.z = .01;
    this.bar = new THREE.Group(); this.bar.add(bg, fg); this.barFg = fg;
    scene.add(this.bar);
  }
  get alive() { return !this.dead; }
  get busy() { return !['idle', 'walk', 'block'].includes(this.state); }
  fwd() { return new V3(Math.sin(this.face), 0, Math.cos(this.face)); }
  faceTo(v) { this.face = Math.atan2(v.x, v.z); }
  faceToward(other) { this.faceTo(other.pos.clone().sub(this.pos)); }
  turnToward(v, dt, rate = 14) {
    const a = Math.atan2(v.x, v.z);
    let d = a - this.face;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.face += d * Math.min(1, rate * dt);
  }
  startAttack(name) {
    this.state = 'attack'; this.atkName = name; this.atk = ATK[name]; this.t = 0;
    this.hitSet.clear(); this.swung = false;
    if (name === 'spin') { this.inv = .6; sfx('special'); }
  }
  set(state) { this.state = state; this.t = 0; }

  takeHit(a, from) {
    if (this.dead || this.inv > 0 || this.state === 'down') return false;
    const toFrom = from.pos.clone().sub(this.pos).normalize();
    const facing = this.fwd().dot(toFrom) > 0.2;
    const at = this.pos.clone(); at.y = 1.7 * (this.g.scale.x);
    if (this.state === 'block' && facing && !a.unblock) {
      this.hp -= Math.ceil(a.dmg * .15);
      this.vel.copy(toFrom).multiplyScalar(-a.kb * .5);
      sfx('block'); popup(at, 'ĐỠ!', 'blk');
      freeze = Math.max(freeze, .03);
      if (this.hp <= 0) this.hp = 1;
      return true;
    }
    this.hp -= a.dmg;
    this.flash = .14;
    this.vel.copy(toFrom).multiplyScalar(-a.kb);
    this.faceTo(toFrom);
    if (this.hp <= 0 || a.knock) { this.hp = Math.max(0, this.hp); this.set('down'); }
    else { this.set('hit'); this.stun = a.stun; }
    freeze = Math.max(freeze, a.heavy ? .09 : .055);
    shake = Math.max(shake, a.heavy ? .35 : .15);
    sfx(a.heavy ? 'heavy' : 'hit');
    if (from === player) {
      combo++; comboT = 1.6; bestCombo = Math.max(bestCombo, combo);
      if (from.atkName !== 'spin') from.rage = Math.min(100, from.rage + a.dmg * 1.1);
      popup(at, a.heavy ? (a.knock ? 'RẦM!' : 'BỐP!') : POPS[Math.random() * POPS.length | 0], a.heavy ? 'big' : '');
    } else {
      popup(at, '-' + a.dmg, 'dmg');
      this.rage = Math.min(100, this.rage + a.dmg * .6);
    }
    return true;
  }

  doHits() {
    const a = this.atk, f = this.fwd();
    for (const o of fighters) {
      if (o.team === this.team || o.dead || this.hitSet.has(o)) continue;
      const d = o.pos.clone().sub(this.pos); d.y = 0;
      const dist = d.length();
      if (dist > a.range * this.g.scale.x + o.radius) continue;
      if (!a.aoe && dist > 0.01 && f.dot(d.normalize()) < 0.35) continue;
      if (o.takeHit(a, this)) this.hitSet.add(o);
    }
  }

  update(dt) {
    this.t += dt; this.anim += dt;
    this.flash -= dt; this.inv -= dt; this.dodgeCd -= dt; this.atkCd -= dt;
    const decay = Math.exp(-9 * dt);
    switch (this.state) {
      case 'attack': {
        const a = this.atk;
        if (this.t < a.start) this.vel.copy(this.fwd()).multiplyScalar(a.lunge || 0);
        else this.vel.multiplyScalar(decay);
        if (this.t >= a.start && !this.swung) { this.swung = true; sfx('swing'); }
        if (this.t >= a.start && this.t <= a.start + a.active) {
          if (a.aoe) this.hitSet.clear(), this.spinTick = (this.spinTick || 0) + dt;
          if (!a.aoe || this.spinTick > .14) { this.spinTick = 0; this.doHits(); }
          if (a.aoe) this.face += dt * 22;
        }
        if (this.t >= a.start + a.active + a.rec) this.set('idle');
        break;
      }
      case 'hit':
        this.vel.multiplyScalar(decay);
        if (this.t >= this.stun) this.set('idle');
        break;
      case 'down':
        this.vel.multiplyScalar(Math.exp(-5 * dt));
        if (this.hp <= 0) { if (!this.dead) { this.dead = true; onDeath(this); } }
        else if (this.t > 1.3) { this.set('getup'); this.inv = .5; }
        break;
      case 'getup':
        if (this.t > .35) this.set('idle');
        break;
      case 'dodge':
        this.vel.multiplyScalar(Math.exp(-6 * dt));
        if (this.t > .32) this.set('idle');
        break;
      case 'block':
        this.vel.multiplyScalar(decay);
        break;
    }
    this.pos.addScaledVector(this.vel, dt);
    // va chạm
    for (const c of colliders) {
      const dx = this.pos.x - c.x, dz = this.pos.z - c.z, d = Math.hypot(dx, dz), m = c.r + this.radius;
      if (d < m && d > 1e-4) { this.pos.x = c.x + dx / d * m; this.pos.z = c.z + dz / d * m; }
    }
    this.pos.x = clamp(this.pos.x, BOUNDS.x0, BOUNDS.x1);
    this.pos.z = clamp(this.pos.z, BOUNDS.z0, BOUNDS.z1);
    this.pose(dt);
  }

  pose(dt) {
    const P = this.p, s = this.state, t = this.t;
    // mục tiêu góc: [armL.x, armR.x, legL.x, legR.x, body.x, armL.z, armR.z, bodyY]
    let aL = -0.9, aR = -0.7, lL = 0, lR = 0, bx = 0.08, zL = 0.15, zR = -0.15, by = 0.95, rate = 18;
    const bob = Math.sin(this.anim * 4) * 0.03;
    if (s === 'walk') {
      const sp = this.vel.length(), k = Math.sin(this.anim * (6 + sp * 1.4)) * Math.min(1, sp / 4) * 0.8;
      lL = k; lR = -k; aL = -0.8 - k * .4; aR = -0.6 + k * .4; bx = 0.08 + sp * 0.015;
    } else if (s === 'block') {
      aL = aR = -2.3; zL = 0.55; zR = -0.55; bx = 0.15;
    } else if (s === 'attack') {
      const a = this.atk, wind = t < a.start, act = t < a.start + a.active + .06;
      rate = 40;
      switch (a.pose) {
        case 'jabR': aR = wind ? 0.5 : act ? -1.6 : -0.9; bx = act && !wind ? 0.25 : 0.1; break;
        case 'jabL': aL = wind ? 0.5 : act ? -1.6 : -0.9; bx = act && !wind ? 0.25 : 0.1; break;
        case 'upper': aR = wind ? 0.9 : act ? -2.8 : -1.2; bx = wind ? -0.1 : 0.3; lL = wind ? 0.3 : -0.3; break;
        case 'kick': lR = wind ? 0.5 : act ? -1.5 : -0.4; bx = wind ? 0 : -0.25; aL = -1.2; aR = -0.3; break;
        case 'spin': zL = 1.5; zR = -1.5; aL = aR = 0; lL = .3; lR = -.3; break;
      }
    } else if (s === 'hit') {
      bx = -0.35; aL = aR = 0.3; rate = 30;
    } else if (s === 'down') {
      bx = -1.5; by = 0.3; aL = aR = -2.8; lL = lR = 0.1; rate = 12;
    } else if (s === 'getup') {
      bx = -0.4; by = 0.7;
    } else if (s === 'dodge') {
      bx = 0.6; by = 0.6; lL = -1; lR = 0.6; aL = aR = 0.6; rate = 30;
    } else {
      bx += bob;
    }
    const k = 1 - Math.exp(-rate * dt);
    const L = (o, key, v) => { o[key] += (v - o[key]) * k; };
    L(P.armL.rotation, 'x', aL); L(P.armR.rotation, 'x', aR);
    L(P.armL.rotation, 'z', zL); L(P.armR.rotation, 'z', zR);
    L(P.legL.rotation, 'x', lL); L(P.legR.rotation, 'x', lR);
    L(P.body.rotation, 'x', bx); L(P.body.position, 'y', by);
    this.g.rotation.y = this.face;
    P.shadow.position.set(this.pos.x, 0.02, this.pos.z);
    P.shadow.visible = !this.dead || this.gone < 1;
    // màu nháy: đỏ khi trúng đòn, vàng khi địch chuẩn bị đánh (để người chơi đỡ/né)
    let er = 0, eg = 0, eb = 0;
    if (this.flash > 0) { er = 0.9; eg = 0.1; eb = 0.1; }
    else if (this.team === 1 && s === 'attack' && t < this.atk.start) { const w = 0.5 + 0.5 * Math.sin(t * 40); er = .6 * w; eg = .45 * w; }
    else if (this.inv > 0 && this === player && s !== 'attack') { er = eg = eb = 0.25; }
    for (const m of P.mats) m.emissive.setRGB(er, eg, eb);
    if (this.bar) {
      this.bar.visible = !this.dead;
      this.bar.position.set(this.pos.x, 2.35 * this.g.scale.x, this.pos.z);
      this.bar.quaternion.copy(camera.quaternion);
      const r = Math.max(0, this.hp / this.maxHp);
      this.barFg.scale.x = Math.max(0.001, r); this.barFg.position.x = (r - 1) / 2;
    }
  }

  remove() {
    scene.remove(this.g, this.p.shadow);
    if (this.bar) scene.remove(this.bar);
  }
}

// ---------- Người chơi ----------
const LOOK_PLAYER = { shirt: 0xf2f2f2, jacket: 0x1b1b24, pants: 0x1b1b24, skin: 0xe8b98f, hair: 0x111111, band: 0xc8141d };
const LOOK_THUG = [
  { shirt: 0xdedede, jacket: 0x3a3a3a, pants: 0x2a2a2a, skin: 0xd9a77c, hair: 0xd9b43a },
  { shirt: 0x7a1f1f, pants: 0x2a2a35, skin: 0xd9a77c, hair: 0x111111 },
  { shirt: 0xdedede, jacket: 0x2d3a5a, pants: 0x2d3a5a, skin: 0xc9976c, hair: 0xa8452a },
];
const LOOK_BIG = { shirt: 0x5b4a2a, jacket: 0x222222, pants: 0x222222, skin: 0xc9976c, hair: 0x111111, scale: 1.28 };

let player;
const keys = {}, pressed = {};
const touch = { mx: 0, mz: 0, block: false, run: false };
addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (!e.repeat) pressed[e.code] = true;
  keys[e.code] = true;
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

function readInput() {
  let mx = touch.mx, mz = touch.mz;
  if (keys.KeyA || keys.ArrowLeft) mx -= 1;
  if (keys.KeyD || keys.ArrowRight) mx += 1;
  if (keys.KeyW || keys.ArrowUp) mz -= 1;
  if (keys.KeyS || keys.ArrowDown) mz += 1;
  const any = (...c) => c.some((k) => pressed[k]);
  const r = {
    mx, mz,
    run: keys.ShiftLeft || keys.ShiftRight || touch.run,
    punch: any('KeyJ', 'KeyZ', 't_punch'), kick: any('KeyK', 'KeyX', 't_kick'),
    dodge: any('Space', 't_dodge'), special: any('KeyU', 'KeyV', 't_special'),
    block: keys.KeyL || keys.KeyC || touch.block,
  };
  for (const k in pressed) delete pressed[k];
  return r;
}

function nearestEnemy(from, maxD = 4) {
  let best = null, bd = maxD;
  for (const o of fighters) {
    if (o.team === from.team || o.dead) continue;
    const d = o.pos.distanceTo(from.pos);
    if (d < bd) { bd = d; best = o; }
  }
  return best;
}

function controlPlayer(p, dt) {
  const inp = readInput();
  if (inp.punch) p.buf = { k: 'punch', t: .4 };
  else if (inp.kick) p.buf = { k: 'kick', t: .4 };
  else if (inp.dodge) p.buf = { k: 'dodge', t: .25 };
  else if (inp.special) p.buf = { k: 'special', t: .3 };
  if (p.buf && (p.buf.t -= dt) <= 0) p.buf = null;

  const mv = new V3(inp.mx, 0, inp.mz);
  if (mv.lengthSq() > 1) mv.normalize();
  const moving = mv.lengthSq() > 0.02;
  const free = ['idle', 'walk', 'block'].includes(p.state);
  const chainable = p.state === 'attack' && p.atk.next && p.t >= p.atk.start + p.atk.active;

  if (p.buf && (free || chainable)) {
    const k = p.buf.k;
    const aim = () => { const e = nearestEnemy(p, 3.5); if (e) p.faceToward(e); else if (moving) p.faceTo(mv); };
    if (k === 'punch') {
      const next = chainable ? (p.atkName === 'p1' ? 'p2' : 'p3') : 'p1';
      aim(); p.startAttack(next); p.buf = null;
    } else if (k === 'kick') {
      aim(); p.startAttack('kick'); p.buf = null;
    } else if (k === 'dodge' && p.dodgeCd <= 0) {
      const dir = moving ? mv.clone().normalize() : p.fwd().negate();
      p.set('dodge'); p.vel.copy(dir).multiplyScalar(13); p.inv = .35; p.dodgeCd = .55;
      if (moving) p.faceTo(dir);
      p.buf = null;
    } else if (k === 'special' && p.rage >= 100) {
      p.rage = 0; p.startAttack('spin'); p.buf = null;
      shake = .5; banner('CUỒNG PHONG CƯỚC!', 1.2);
    }
  }
  if (['idle', 'walk', 'block'].includes(p.state)) {
    if (inp.block) {
      if (p.state !== 'block') p.set('block');
      p.vel.multiplyScalar(.5);
      const e = nearestEnemy(p, 5); if (e) p.turnToward(e.pos.clone().sub(p.pos), dt, 10);
    } else if (moving) {
      if (p.state !== 'walk') p.set('walk');
      p.vel.copy(mv).multiplyScalar(p.speed * (inp.run ? 1.6 : 1));
      p.turnToward(mv, dt);
    } else {
      if (p.state !== 'idle') p.set('idle');
      p.vel.multiplyScalar(Math.exp(-20 * dt));
    }
  }
}

// ---------- AI địch ----------
function controlEnemy(e, dt, aggressive) {
  if (!['idle', 'walk'].includes(e.state) || !player.alive) {
    if (!player.alive && !e.busy) { e.set('idle'); e.vel.set(0, 0, 0); }
    return;
  }
  const to = player.pos.clone().sub(e.pos); to.y = 0;
  const d = to.length();
  const dir = to.clone().normalize();
  const reach = ATK[e.kind === 'big' ? 'e_heavy' : 'e_jab'].range * e.g.scale.x + player.radius - 0.15;
  let want = new V3();
  if (aggressive) {
    if (d < reach && e.atkCd <= 0) {
      e.faceToward(player);
      e.startAttack(e.kind === 'big' ? 'e_heavy' : 'e_jab');
      e.atkCd = rand(1.0, 2.0) + (e.kind === 'big' ? .6 : 0);
      return;
    }
    if (d > reach * 0.85) want.copy(dir);
  } else {
    // vây quanh, giữ khoảng cách
    const side = new V3(-dir.z, 0, dir.x).multiplyScalar(e.strafe * .6);
    if (d < 3.5) want.copy(dir).negate(); else if (d > 5) want.copy(dir);
    want.add(side);
    if (Math.random() < dt * .3) e.strafe *= -1;
  }
  // tách nhau ra
  for (const o of fighters) {
    if (o === e || o.dead || o.team !== e.team) continue;
    const dd = e.pos.clone().sub(o.pos); dd.y = 0;
    const l = dd.length();
    if (l < 1.3 && l > 1e-3) want.addScaledVector(dd.normalize(), (1.3 - l) * 1.5);
  }
  if (want.lengthSq() > 0.04) {
    if (want.lengthSq() > 1) want.normalize();
    if (e.state !== 'walk') e.set('walk');
    e.vel.copy(want).multiplyScalar(e.speed);
  } else {
    if (e.state !== 'idle') e.set('idle');
    e.vel.multiplyScalar(Math.exp(-15 * dt));
  }
  e.turnToward(to, dt, 8);
}

// ---------- Đợt địch ----------
let spawnQueue = [], killed = 0, total = 0, winQueued = false;
function spawnEnemy(kind) {
  const fromGate = Math.random() < .6;
  const x = fromGate ? rand(-3, 3) : rand(-1.5, 1.5);
  const z = fromGate ? 9.5 : -10.5;
  const big = kind === 'big';
  new Fighter({
    team: 1, kind, x, z, face: fromGate ? Math.PI : 0,
    hp: big ? 90 : 40, speed: big ? 2.6 : 3.4,
    look: big ? LOOK_BIG : LOOK_THUG[Math.random() * LOOK_THUG.length | 0],
  });
}
function onDeath(f) {
  if (f === player) { setTimeout(() => endGame(false), 1200); return; }
  killed++;
}

// ---------- Hiệu ứng chữ ----------
const popsEl = $('pops');
function popup(pos, text, cls) {
  const v = pos.clone().project(camera);
  if (v.z > 1) return;
  const el = document.createElement('div');
  el.className = 'pop ' + (cls || '');
  el.textContent = text;
  el.style.left = ((v.x + 1) / 2 * innerWidth + rand(-12, 12)) + 'px';
  el.style.top = ((1 - v.y) / 2 * innerHeight) + 'px';
  popsEl.appendChild(el);
  setTimeout(() => el.remove(), 650);
}
let bannerT = 0;
function banner(text, dur = 2) {
  const b = $('banner');
  b.textContent = text; b.classList.add('show'); bannerT = dur;
}

// ---------- Vòng lặp game ----------
let mode = 'title';
function resetGame() {
  for (const f of fighters) f.remove();
  fighters.length = 0;
  popsEl.innerHTML = '';
  combo = 0; comboT = 0; bestCombo = 0; killed = 0; winQueued = false; freeze = 0; shake = 0;
  player = new Fighter({ team: 0, x: 0, z: 2, face: Math.PI, hp: 100, speed: 5, look: LOOK_PLAYER });
  spawnQueue = ['thug', 'thug', 'big', 'thug', 'thug', 'big'];
  total = spawnQueue.length;
  for (let i = 0; i < 3; i++) spawnEnemy(spawnQueue.shift());
}

function endGame(win) {
  if (mode !== 'play') return;
  mode = 'end';
  $('hud').classList.add('hidden');
  $('touch').classList.add('hidden');
  $('end').classList.remove('hidden');
  $('endTitle').textContent = win ? 'THẮNG!' : 'THUA RỒI…';
  $('endText').textContent = win
    ? `Hạ ${killed}/${total} tên · Combo cao nhất: ${bestCombo}. Bước 1 hoàn thành — màn đầy đủ sẽ có trùm Hùng "Sẹo".`
    : `Hạ được ${killed}/${total} tên. Đàn anh vẫn còn đứng đó… Đứng dậy đi Phong!`;
}

function startGame() {
  initAudio(); if (ac && ac.state === 'suspended') ac.resume();
  resetGame();
  mode = 'play';
  $('title').classList.add('hidden'); $('end').classList.add('hidden');
  $('hud').classList.remove('hidden');
  if (isTouch) $('touch').classList.remove('hidden');
  banner('Đàn anh khối 11 chặn đường! Hạ hết bọn chúng!', 2.5);
}
$('startBtn').onclick = startGame;
$('againBtn').onclick = startGame;
addEventListener('keydown', (e) => { if (e.code === 'Enter' && mode !== 'play') startGame(); });

const camPos = new V3(0, 9, 14), camLook = new V3();
function updateCamera(dt) {
  const target = player ? player.pos : new V3();
  const want = new V3(target.x * .85, 8.5, target.z + 10.5);
  camPos.lerp(want, 1 - Math.exp(-5 * dt));
  camLook.lerp(new V3(target.x * .9, 1, target.z), 1 - Math.exp(-6 * dt));
  camera.position.copy(camPos);
  if (shake > 0) camera.position.add(new V3(rand(-1, 1), rand(-1, 1), 0).multiplyScalar(shake * .35));
  camera.lookAt(camLook);
}

function updateHud() {
  $('hpFill').style.width = Math.max(0, player.hp / player.maxHp * 100) + '%';
  $('rageFill').style.width = player.rage + '%';
  $('rageHint').style.visibility = player.rage >= 100 ? 'visible' : 'hidden';
  $('enemyCount').textContent = `ĐỊCH: ${total - killed}`;
  $('combo').innerHTML = combo >= 2 ? `${combo} HIT<small>COMBO!</small>` : '';
}

function step(dt) {
  if (bannerT > 0 && (bannerT -= dt) <= 0) $('banner').classList.remove('show');
  shake = Math.max(0, shake - dt * 1.5);
  if (freeze > 0) { freeze -= dt; return; }   // khựng hình khi trúng đòn
  if (comboT > 0 && (comboT -= dt) <= 0) combo = 0;

  if (player.alive) controlPlayer(player, dt);
  const enemies = fighters.filter((f) => f.team === 1 && !f.dead)
    .sort((a, b) => a.pos.distanceTo(player.pos) - b.pos.distanceTo(player.pos));
  enemies.forEach((e, i) => controlEnemy(e, dt, i < 2));
  for (const f of fighters) f.update(dt);
  // người không đè lên nhau
  for (let i = 0; i < fighters.length; i++) for (let j = i + 1; j < fighters.length; j++) {
    const a = fighters[i], b = fighters[j];
    if (a.dead || b.dead || a.state === 'down' || b.state === 'down') continue;
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz), m = a.radius + b.radius;
    if (d < m && d > 1e-4) {
      const push = (m - d) / 2;
      a.pos.x -= dx / d * push; a.pos.z -= dz / d * push;
      b.pos.x += dx / d * push; b.pos.z += dz / d * push;
    }
  }
  // xác mờ dần rồi biến mất
  for (const f of fighters.slice()) if (f.dead && f !== player) {
    f.gone += dt;
    if (f.gone > 1.5) { f.g.visible = Math.floor(f.gone * 12) % 2 === 0; }
    if (f.gone > 2.3) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
  }
  // gọi thêm quân
  if (spawnQueue.length && enemies.length < 3) spawnEnemy(spawnQueue.shift());
  if (!spawnQueue.length && killed >= total && player.alive && !winQueued) { winQueued = true; setTimeout(() => endGame(true), 900); }
  updateHud();
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (mode === 'play') step(dt);
  else if (player) { for (const f of fighters) f.pose(dt); shake = 0; }
  updateCamera(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// ---------- Điều khiển cảm ứng ----------
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
(function setupTouch() {
  const zone = $('stickZone'), base = $('stickBase'), knob = $('stickKnob');
  let sid = null, cx = 0, cy = 0;
  zone.addEventListener('pointerdown', (e) => {
    sid = e.pointerId; zone.setPointerCapture(sid);
    const r = base.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    move(e);
  });
  const move = (e) => {
    if (e.pointerId !== sid) return;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const l = Math.hypot(dx, dy), R = 55;
    if (l > R) { dx = dx / l * R; dy = dy / l * R; }
    knob.style.transform = `translate(${dx}px,${dy}px)`;
    touch.mx = dx / R; touch.mz = dy / R; touch.run = l > R * 1.3;
  };
  const up = (e) => {
    if (e.pointerId !== sid) return;
    sid = null; touch.mx = touch.mz = 0; touch.run = false; knob.style.transform = '';
  };
  zone.addEventListener('pointermove', move);
  zone.addEventListener('pointerup', up);
  zone.addEventListener('pointercancel', up);
  for (const b of document.querySelectorAll('#btns .b')) {
    const k = b.dataset.k;
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault(); b.classList.add('on');
      if (k === 'block') touch.block = true; else pressed['t_' + k] = true;
    });
    const off = () => { b.classList.remove('on'); if (k === 'block') touch.block = false; };
    b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off);
  }
  document.addEventListener('contextmenu', (e) => e.preventDefault());
})();

// Màn hình tiêu đề: cho người chơi đứng sẵn trên sân
player = new Fighter({ team: 0, x: 0, z: 2, face: 0, hp: 100, speed: 5, look: LOOK_PLAYER });
requestAnimationFrame(frame);
window.__game = { get player() { return player; }, get fighters() { return fighters; }, get mode() { return mode; } };
