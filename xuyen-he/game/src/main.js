/* Bá Vương Xuyên Hè – bản thử đánh nhau + chiêu đôi. Vòng lặp chính, điều khiển, đợt lính, camera. */
import * as THREE from 'three';
import { HEROES, TIERS, WAVES, ARENA, linhLook, danLook } from './data.js';
import { Fighter, angDiff } from './fighter.js';
import { combatAPI } from './combat.js';
import { aiEnemy, aiMate, aiCrowd } from './ai.js';
import { makeUI, makeTouch } from './ui.js';
import { buildWorld } from './world.js';

const $ = (id) => document.getElementById(id);
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, .1, 120);
const G = { scene, camera, fighters: [], mates: [], time: 0, stats: null, state: 'menu', zoom: 1, q: 1 };
G.world = buildWorld(scene);
combatAPI(G);
const ui = makeUI(G);
Object.assign(G, { pop: ui.pop, banner: ui.banner });

/* ---------- đồ hoạ ---------- */
function setQ(q) {
  G.q = q; const dpr = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio([Math.min(dpr, 1) * .75, Math.min(dpr, 1.5), dpr][q]);
  renderer.shadowMap.enabled = q === 2; G.world.sun.castShadow = q === 2;
  scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
  document.querySelectorAll('[data-q]').forEach((b) => b.classList.toggle('on', +b.dataset.q === q));
}
function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
document.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => setQ(+b.dataset.q)));
setQ(matchMedia('(pointer:coarse)').matches ? 0 : 1);

/* ---------- âm thanh: tiếng đấm / đá tổng hợp ---------- */
let AC = null;
function sfx(kind, amt = 8) {
  if (!AC) return; const t = AC.currentTime;
  const P = { punch: [160, .08, .5], kick: [90, .12, .6], block: [900, .04, .25], perfect: [1400, .12, .35], wall: [60, .2, .8], land: [70, .15, .6], crash: [45, .5, .9], creak: [300, .25, .2], grab: [220, .05, .2], throw: [180, .1, .3], 'nộ': [120, .5, .5], cut: [500, .3, .4] }[kind] || [200, .06, .3];
  const len = Math.ceil(AC.sampleRate * P[1]), buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) { const k = 1 - i / len; d[i] = (Math.random() * 2 - 1) * k * k * .6 + Math.sin(i / AC.sampleRate * P[0] * 6.28 * (1 + k)) * k * .6; }
  const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf; g.gain.value = P[2] * Math.min(1.3, .6 + amt / 30) * .5; s.connect(g).connect(AC.destination); s.start(t);
}
G.sfx = sfx;

/* ---------- lời thoại trong trận: tối đa 1 câu / 6 giây ---------- */
let sayT = -99;
G.say = (f, key, cd = 6) => {
  const line = HEROES[f.key]?.lines[key]; if (!line) return;
  if (cd && G.time - sayT < Math.max(6, cd)) return; sayT = G.time; ui.sub(f.name, line);
};
let shakeA = 0; G.shake = (a) => { shakeA = Math.max(shakeA, a); };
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
  const f = new Fighter({ tier, name: T.n, side: 'dich', role: 'enemy', look: linhLook(tier, rnd), wind: T.wind, st: [Math.round(P[0] * T.hp), P[1] * T.luc, T.toc, T.li] });
  f.blockP = T.block; f.pos.set(x, 0, z); f.face = -Math.PI / 2; scene.add(f.root); G.fighters.push(f); return f;
}
function crowd(i, x, z) {
  const T = TIERS.dan, P = HEROES.phong.st;
  const f = new Fighter({ name: 'Dân phố', side: 'ta', role: 'crowd', look: danLook(i), wind: T.wind, st: [Math.round(P[0] * T.hp), P[1] * T.luc, T.toc, T.li] });
  f.home = { x, z }; f.pos.set(x, 0, z); f.face = Math.PI / 2; scene.add(f.root); G.fighters.push(f); return f;
}

/* ---------- trận ---------- */
let wave = -1, waveT = 0, endT = 0, ended = false;
function reset() {
  for (const f of G.fighters) scene.remove(f.root);
  G.fighters = []; G.time = 0; rngS = 7; wave = -1; waveT = 0; endT = 0; ended = false; sayT = -99;
  G.stats = { kos: {}, maxCombo: 0, combos: 0, t0: 0 };
  for (const s of G.world.props) { s.fallen = 0; s.piv.rotation.x = 0; }
  G.phong = hero('phong', 'player', -4, 0);
  G.mates = [hero('khai', 'mate', -5, 2.2), hero('khoa', 'mate', -6.2, -1.6)];
  const W = ARENA.w / 2; [[-W + 4.6, -6], [-W + 4.6, -2], [-W + 4.6, 2], [-W + 4.6, 6]].forEach(([x, z], i) => crowd(i, x, z));
  ui.buildMates(G.mates);
}
function spawnWave(i) {
  wave = i; const w = WAVES[i], W = ARENA.w / 2, D = ARENA.d / 2;
  const list = [...Array(w.linh).fill('linh'), ...Array(w.kha).fill('kha'), ...Array(w.truong).fill('truong')];
  list.forEach((t, k) => {
    const gate = k % 3; // cổng phải, góc trên, góc dưới
    const [x, z] = gate === 0 ? [W - 1.5 - (k % 2), -4 + (k * 1.7) % 8] : gate === 1 ? [W - 4 - k % 4, -D + 1.5] : [W - 4 - k % 4, D - 1.5];
    const f = enemy(t, x, z); f.invul = .8;
  });
  $('tWave').textContent = w.line; ui.banner(w.line.toUpperCase(), '#ffcf4a');
}
G.crowdAt = (e) => G.fighters.filter((o) => o.side === 'dich' && o.alive && o.dist(e) < 3).length;
G.lose = () => { if (ended) return; ended = true; G.say(G.phong, 'guc', 0); setTimeout(() => finish(false), 1600); };
function finish(win) {
  G.state = 'end'; const S = G.stats, kp = S.kos.phong || 0, kk = S.kos.khai || 0, t = G.time - S.t0;
  const line = win ? (kp >= kk ? `Khải: "Tao… chỉ trượt chân thôi…"  ·  Phong: "Một."` : `Khải: "Đếm đi, hôm nay tao hạ nhiều hơn."`) : `Phong: "${HEROES.phong.lines.guc}"`;
  ui.end(win, [['Phong hạ', kp], ['Khải hạ', kk], ['Khoa hạ', S.kos.khoa || 0], ['Dân phố hạ', S.kos.khac || 0], ['Combo dài nhất', S.maxCombo], ['Chiêu đôi đã dùng', S.combos], ['Thời gian', Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')]], line);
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
    if (!dn && downAt.KeyK != null && !P.kFired) { const heavy = G.time - downAt.KeyK >= .3; kick(P, heavy); }
    if (dn) P.kFired = false;
  }
  if (k === 'KeyL') {
    if (dn) { const d = readDir(); if (d.lengthSq() && P.dodgeCd <= 0 && (P.free)) dodge(P, d); else if (P.free) { P.set('block'); P.blockT = 0; } }
    else if (P.state === 'block') P.set('idle');
  }
  if (k === 'KeyU' && dn) duo();
  if (k === 'KeyI' && dn) G.rage(P);
  // L đang giữ + bấm hướng mới = né
  if (dn && ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k) && P.state === 'block' && P.dodgeCd <= 0) dodge(P, readDir().clone());
}
function kick(P, heavy) {
  P.kFired = true;
  if (P.free) { aim(P); P.attack(heavy ? 'hk' : 'k', G); pLast = G.time; } else if (P.state === 'atk') P.queued = heavy ? 'KH' : 'K';
}
function dodge(f, d) { f.dodgeDir = d.clone ? d.clone() : d; f.set('dodge'); f.invul = .25; f.dodgeCd = .6; f.face = Math.atan2(d.x, d.z); }

function playerTick(P, dt) {
  if (P.hp <= 0) return;
  const d = readDir(), run = held.has('ShiftLeft') || held.has('ShiftRight') || keys.run;
  if (P.state === 'atk') { pLast = G.time; if (P.queued && P.atkPhase === 'rec') { const q = P.queued; P.queued = null; P.set('idle'); if (q === 'J') { aim(P); P.attack(['p1', 'p2', 'p3'][pIdx++ % 3], G); } else { aim(P); P.attack(q === 'KH' ? 'hk' : 'k', G); } } }
  // giữ J 0,3 giây sát địch = túm
  if (held.has('KeyJ') && !grabTried && G.time - downAt.KeyJ >= .3 && (P.free || (P.state === 'atk' && P.atkPhase === 'rec'))) { grabTried = true; if (P.state === 'atk') P.set('idle'); G.tryGrab(P); }
  // giữ K quá 0,45 giây: tự tung đá nặng
  if (held.has('KeyK') && !P.kFired && G.time - downAt.KeyK >= .45) kick(P, true);
  if (P.grabHold) P.grabHold = Math.max(0, P.grabHold - dt) || 0;
  if (['idle', 'run', 'block'].includes(P.state) && d.lengthSq()) P.walk(d, run, dt); else P.speed = 0;
}

/* ---------- chiêu đôi (U) ---------- */
let slowT = 0, slowDo = null;
function duo() {
  const P = G.phong; if (!P.free && P.state !== 'atk') return;
  const m = G.mates.filter((o) => o.hp > 0 && o.anyi >= 100 && o.up).sort((a, b) => a.dist(P) - b.dist(P))[0];
  if (!m) { ui.pop(P, 'Ăn ý chưa đầy', 'chip'); return; }
  m.anyi = 0; G.stats.combos++; P.set('idle'); P.move = null;
  if (!m.free) { m.set('idle'); m.move = null; }
  ui.cut(P, m, m.combo.n, `Phong + ${m.name} · ${m.combo.d}`); sfx('cut'); P.invul = m.invul = 1.2;
  slowT = .6; slowDo = () => {
    if (m.combo.id === 'songson') {
      aim(P); const f = P.fwd(), px = -f.z, pz = f.x;
      m.pos.set(P.pos.x + px * 1.1, 0, P.pos.z + pz * 1.1); m.face = P.face;
      for (const o of [P, m]) { o.chargeDir = f.clone(); o.chargeHit = new Set(); o.set('charge'); o.invul = .8; }
      G.shake(.3);
    } else {
      P.crit = 3; m.set('cheer'); G.pop(P, 'x3 CHÍ MẠNG', 'crit');
      for (const e of G.fighters) if (e.side === 'dich' && e.up && e.dist(P) < 5) { e.set('hit'); e.t = -.5; }   // khựng lại vì bị Khoa chỉ điểm
    }
  };
}

/* ---------- camera ---------- */
const camT = new THREE.Vector3(), camFocus = { f: null };
function camTick(dt) {
  const f = camFocus.f || G.phong; if (!f) return;
  camT.lerp(f.pos, 1 - Math.exp(-dt * (camFocus.f ? 5 : 8)));
  const z = G.zoom * (camFocus.f ? .55 : 1);
  camera.position.set(camT.x + (camFocus.f ? 3 * z : 0), 8 * z, camT.z + 8.6 * z);
  if (shakeA > 0) { camera.position.x += (Math.random() - .5) * shakeA; camera.position.y += (Math.random() - .5) * shakeA; shakeA = Math.max(0, shakeA - dt * 1.2); }
  camera.lookAt(camT.x, .9, camT.z - .6);
}

/* ---------- vòng lặp ---------- */
let last = performance.now(), fpsN = 0, fpsT = 0; G.fps = 0;
function loop(now) {
  requestAnimationFrame(loop);
  let dt = Math.min(.05, (now - last) / 1000); last = now;
  fpsN++; fpsT += dt; if (fpsT > 1) { G.fps = fpsN / fpsT; fpsN = 0; fpsT = 0; }
  if (G.state === 'pause') { renderer.render(scene, camera); return; }
  if (slowT > 0) { slowT -= dt; dt *= .04; if (slowT <= 0 && slowDo) { slowDo(); slowDo = null; } }
  step(dt);
  renderer.render(scene, camera);
}
function step(dt) {
  if (G.state === 'play' || G.state === 'end' || G.state === 'intro') {
    G.time += dt;
    if (G.state === 'play') playerTick(G.phong, dt);
    for (const f of G.fighters) {
      if (G.state === 'play' && f.alive) { if (f.role === 'enemy') aiEnemy(f, G, dt); else if (f.role === 'mate') aiMate(f, G, dt); else if (f.role === 'crowd') aiCrowd(f, G, dt); }
      f.update(dt, G);
      if (f.state === 'out' && f.side === 'dich') { f.fade = (f.fade || 0) + dt; if (f.fade > 1.5) f.root.visible = false; }
    }
    G.tickProps(dt);
    for (let i = wobs.length - 1; i >= 0; i--) { const w = wobs[i]; w.t += dt; w.o.rotation.z = w.r + Math.sin(w.t * 40) * .08 * (1 - w.t / .35); if (w.t > .35) { w.o.rotation.z = w.r; wobs.splice(i, 1); } }
    if (G.state === 'play') {
      // dấu "!" (tài riêng của Khoa): địch đang vung đòn sau lưng Phong
      const kh = G.mates.find((m) => m.key === 'khoa' && m.hp > 0), P = G.phong;
      ui.marks(kh ? G.fighters.filter((e) => e.side === 'dich' && e.state === 'atk' && e.atkPhase === 'wind' && e.target === P && e.dist(P) < 2.5 && Math.abs(angDiff(P.face, P.angTo(e))) > 1.9) : []);
      // đợt lính
      const left = G.fighters.filter((f) => f.side === 'dich' && f.hp > 0).length;
      if (left === 0 && !ended) {
        waveT += dt;
        if (waveT > 1.6) { waveT = 0; if (wave < WAVES.length - 1) spawnWave(wave + 1); else { ended = true; ui.banner('GIỮ ĐƯỢC BÃI!', '#ffcf4a'); for (const f of G.fighters) if (f.side === 'ta' && f.hp > 0) f.set('cheer'); setTimeout(() => finish(true), 1800); } }
      }
      ui.hud();
    }
    camTick(dt);
  } else { // menu: quay chậm quanh bãi
    G.time += dt; const a = G.time * .12; camera.position.set(Math.sin(a) * 18, 10, Math.cos(a) * 18); camera.lookAt(0, 0, 0);
  }
}

/* ---------- vào trận / dừng ---------- */
function start() {
  if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { /* không có tiếng */ }
  ['menu', 'end', 'pause'].forEach((id) => $(id).classList.add('hide'));
  reset(); G.state = 'intro'; camT.copy(G.phong.pos);
  const H = HEROES, P = G.phong, [K, O] = G.mates;
  ui.intro([
    { n: 'Phong', nick: '"Bá Vương"', line: H.phong.lines.ra, focus: () => { camFocus.f = P; } },
    { n: 'Khải', nick: '"Phù Sa"', line: H.khai.lines.ra, focus: () => { camFocus.f = K; } },
    { n: 'Khoa', nick: '"Kính"', line: H.khoa.lines.ra, focus: () => { camFocus.f = O; } },
  ], () => { camFocus.f = null; G.state = 'play'; G.stats.t0 = G.time; $('hud').classList.remove('hide'); spawnWave(0); });
}
function togglePause() {
  if (G.state === 'play') { G.state = 'pause'; $('pause').classList.remove('hide'); }
  else if (G.state === 'pause') { G.state = 'play'; $('pause').classList.add('hide'); }
}
$('go').addEventListener('click', start);
$('again').addEventListener('click', start);
$('restart2').addEventListener('click', start);
$('resume').addEventListener('click', togglePause);
if (matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)) makeTouch(keys, togglePause);
requestAnimationFrame(loop);

/* ---------- móc cho bot thử (GDD §17) ---------- */
window.__xh = {
  G, keys, start,
  skipIntro() { ui.introSkip?.(); },
  snap() {
    const P = G.phong, en = G.fighters.filter((f) => f.side === 'dich');
    return {
      state: G.state, wave, fps: Math.round(G.fps), time: +G.time.toFixed(1),
      phong: P && { hp: Math.round(P.hp), st: P.state, x: +P.pos.x.toFixed(2), z: +P.pos.z.toFixed(2), no: Math.round(P.no), crit: P.crit },
      mates: G.mates.map((m) => ({ k: m.key, hp: Math.round(m.hp), st: m.state, anyi: Math.round(m.anyi) })),
      enemies: { alive: en.filter((f) => f.hp > 0).length, total: en.length }, kos: { ...G.stats?.kos }, combos: G.stats?.combos,
      props: G.world.props.map((s) => s.fallen),
    };
  },
  fill() { G.phong.no = 100; for (const m of G.mates) m.anyi = 100; },
  god(on = true) { G.phong.li = on ? 1e6 : HEROES.phong.st[3]; },
};
