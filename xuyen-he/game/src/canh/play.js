/* Máy chạy cắt cảnh (GDD §12). Kịch bản viết gần giống THOAI.md:
   > **Tên** *(cử chỉ)*: câu        – ô thoại (bấm để tiếp)
   *(…)* hoặc # …                   – ghi chú sân khấu, bỏ qua khi chạy
   @lệnh tham số … [&]               – lệnh; thêm & cuối dòng để chạy song song, không chờ
   Lệnh: xem LENH bên dưới (mỗi lệnh 1 dòng mô tả). */
import * as THREE from 'three';
import { buildPaint } from '../render/painted.js';
import { buildProp } from '../render/props.js';
import { HEROES } from '../data.js';
import { BO, TROI } from './bo-canh.js';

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
  dap: { a0: [-1.15, 0, -.2], a1: [-1.15, 0, .2], a0l: -.35, a1l: -.35, l0: -1.35, l1: -.2, l0k: 1.6, l1k: .2, bx: .32, kick: 1 },
};
export class Actor {
  constructor(id, C, scene) {
    this.id = id; this.c = C; this.name = C.n; this.root = new THREE.Group(); scene.add(this.root);
    this.rig = buildPaint(C.look); this.root.add(this.rig.g);
    this.color = HEROES[id]?.face || C.look.top; this.pose = 'dung'; this.cur = {}; this.t = Math.random() * 6; this.walk = 0;
  }
  update(dt) {
    this.t += dt; const P = { ...POSE[this.pose] }, r = this.rig;
    if (this.walk > .05) { const w = Math.sin(this.t * 9); if (!P.keepArms) Object.assign(P, { a0: [w * .7, 0, -.12], a1: [-w * .7, 0, .12], a0l: -.5, a1l: -.5 }); Object.assign(P, { l0: -w * .8, l1: w * .8, l0k: Math.max(0, w) * 1, l1k: Math.max(0, -w) * 1, bx: P.keepArms ? .2 : .08 }); }
    if (P.wave) P.a1 = [-.4, 0, 2.5 + Math.sin(this.t * 10) * .35];
    if (P.laugh) P.bx = -.12 + Math.abs(Math.sin(this.t * 12)) * .08;
    if (P.kick) P.l1 = -.2 + Math.max(0, Math.sin(this.t * 14)) * -.9;
    const k = 1 - Math.exp(-dt * 10), C = this.cur;
    for (const key in P) { const v = P[key]; if (Array.isArray(v)) { C[key] ??= v.slice(); for (let i = 0; i < 3; i++) C[key][i] += (v[i] - C[key][i]) * k; } else if (typeof v === 'number') { C[key] ??= v; C[key] += (v - C[key]) * k; } }
    r.A[0].up.rotation.set(...C.a0); r.A[0].lo.rotation.x = C.a0l; r.A[1].up.rotation.set(...C.a1); r.A[1].lo.rotation.x = C.a1l;
    r.Lg[0].th.rotation.x = C.l0; r.Lg[0].kn.rotation.x = C.l0k; r.Lg[1].th.rotation.x = C.l1; r.Lg[1].kn.rotation.x = C.l1k;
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
  const canvas = $('c'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, .1, 300);
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  addEventListener('resize', resize); resize();
  const chars = await loadChars(), byId = Object.fromEntries(chars.map((c) => [c.id, c])), byName = Object.fromEntries(chars.map((c) => [c.n, c.id]));
  // nhân vật phụ chỉ có trong cảnh này (data.phu: { id: { n, look? } }) – người không có look chỉ là giọng (TV, người ngoài khung)
  for (const [id, p] of Object.entries(data.phu || {})) { byId[id] = { id, n: p.n, look: p.look }; byName[p.n] = id; }
  const set = BO[data.bo](scene); scene.fog = new THREE.Fog('#ccc', 10, 60); scene.background = new THREE.Color('#ccc');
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
    lam: ([ai, p]) => { actors[ai].pose = p; },
    bo: ([k, ...a]) => { set[k]?.(...a); },   // @bo <việc> [tham số] – việc riêng của bộ cảnh (vd. @bo tv quangcao, @bo giay hien)   // @lam <ai> dung|vay|khoanh|uong|ngoi|lai|cuoi|dap
    quay: ([ai, to]) => { const a = actors[ai], o = to.includes(',') ? new THREE.Vector3(xz(to)[0], 0, xz(to)[1]) : actors[to]?.root.getWorldPosition(new THREE.Vector3()) || xe[to]?.g.position || null;   // @quay <ai> <ai2|xe|x,z|hướng°>
      const from = a.root.rotation.y, ang = o ? Math.atan2(o.x - a.root.position.x, o.z - a.root.position.z) : num(to) * Math.PI / 180; let d = ang - from; d = Math.atan2(Math.sin(d), Math.cos(d)); return tween(.35, (k) => { a.root.rotation.y = from + d * k; }); },   // @quay <ai> <ai2|xe|hướng°>
    di: ([ai, p, d = '1']) => { const a = actors[ai], s = a.root.position.clone(), [x, z] = xz(p), e = new THREE.Vector3(x, 0, z); a.root.rotation.y = Math.atan2(x - s.x, z - s.z); a.walk = 1; return tween(num(d), (k) => a.root.position.lerpVectors(s, e, k), () => { a.walk = 0; }); },   // @di <ai> x,z [giây]
    chay: ([id, p, d = '2']) => {   // @chay <xe> x,z [giây] – xe chạy tới điểm, tự quay đầu mượt
      const v = xe[id].g, s = v.position.clone(), [x, z] = xz(p), e = new THREE.Vector3(x, 0, z), r0 = v.rotation.y; let r1 = Math.atan2(x - s.x, z - s.z), dr = Math.atan2(Math.sin(r1 - r0), Math.cos(r1 - r0));
      return tween(num(d), (k) => { v.position.lerpVectors(s, e, k * k * (3 - 2 * k) * .3 + k * .7); v.rotation.y = r0 + dr * Math.min(1, k * 3); v.position.y = Math.sin(k * 80) * .01; });
    },
    no: ([id, kieu]) => { const v = xe[id].g; engine(kieu); puff(v, kieu === 'tit' ? 2 : 6); return tween(kieu === 'tit' ? .5 : .9, (k) => { v.rotation.z = Math.sin(k * 60) * (kieu === 'tit' ? .01 : .02) * (1 - k); }); },   // @no <xe> tit|no
    cam: (a) => {   // @cam x,y,z nhin <ai|x,y,z> [giây]  ·  @cam theo <ai|xe> dx,dy,dz [giây]
      if (a[0] === 'theo') { cam.follow = a[1]; cam.off = new THREE.Vector3(...xz(a[2])); const p0 = cam.p.clone(), d = num(a[3] || 0); return tween(d, (k) => { cam.k = k; cam.p0 = p0; }); }
      cam.follow = null; const p0 = cam.p.clone(), l0 = cam.l.clone(), p1 = new THREE.Vector3(...xz(a[0])), l1 = target(a[2] || '0,1,0');
      return tween(num(a[3] || 0), (k) => { const e = ease(k); cam.p.lerpVectors(p0, p1, e); cam.l.lerpVectors(l0, l1, e); });
    },
    cho: ([d]) => tween(num(d), () => {}),   // @cho <giây>
    chu: (a) => { const el = $('cTitle'); el.textContent = a.join(' '); el.classList.add('on'); },   // @chu <chữ lớn giữa màn>
    toi: ([d = '1']) => tween(num(d), (k) => { $('fade').style.opacity = k; }),   // @toi [giây] – tối dần
    sang: ([d = '1']) => tween(num(d), (k) => { $('fade').style.opacity = 1 - k; }),   // @sang [giây] – sáng dần
  };
  function puff(v, n) {
    const back = new THREE.Vector3(.18, .45, -.95).applyMatrix4(v.matrixWorld);
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: '#d8d8d8', transparent: true, opacity: .7 })); m.position.copy(back); scene.add(m); smokes.push({ m, t: -i * .06, v: new THREE.Vector3((Math.random() - .5) * .4, .5, -.4 - Math.random() * .4) }); }
  }

  // phân tích kịch bản
  const steps = [];
  data.kich.split('\n').forEach((raw, i) => {
    const s = raw.trim(); if (!s || s.startsWith('#') || s.startsWith('*(') || s === '---') return;
    if (s.startsWith('>')) {
      const m = s.match(/^>\s*\*\*(.+?)\*\*\s*(?:\*\((.*?)\)\*)?\s*:?\s*(.*)$/); if (!m) throw new Error(`dòng ${i + 1}: thoại sai dạng`);
      const name = m[1].replace(/:$/, '').trim(), id = byName[name] || name; steps.push({ talk: { id, name, cu: m[2], line: m[3].trim() }, line: i + 1 }); return;
    }
    if (s.startsWith('@')) { let p = s.slice(1).trim(), par = false; if (p.endsWith('&')) { par = true; p = p.slice(0, -1).trim(); } const [c, ...a] = p.match(/"[^"]*"|\S+/g).map((x) => x.replace(/^"|"$/g, '')); if (!LENH[c]) throw new Error(`dòng ${i + 1}: không có lệnh @${c}`); steps.push({ c, a, par, line: i + 1 }); return; }
    throw new Error(`dòng ${i + 1}: không hiểu "${s.slice(0, 30)}"`);
  });

  // vòng lặp vẽ
  let last = performance.now(), speed = auto ? 6 : 1, stop = false;
  const tick = (now) => {
    if (stop) return; requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000) * speed; last = now;
    for (let i = tw.length - 1; i >= 0; i--) { const t = tw[i]; t.t += dt; const k = Math.min(1, t.t / t.d); t.fn(k); if (k >= 1) { tw.splice(i, 1); t.done?.(); t.res(); } }
    if (skyTo && skyD) { skyT += dt; const k = Math.min(1, skyT / skyD); const c = new THREE.Color(skyFrom.bg).lerp(new THREE.Color(skyTo.bg), k); Object.assign(sky, { bg: '#' + c.getHexString(), fog: [skyFrom.fog[0] + (skyTo.fog[0] - skyFrom.fog[0]) * k, skyFrom.fog[1] + (skyTo.fog[1] - skyFrom.fog[1]) * k], hemi: skyFrom.hemi + (skyTo.hemi - skyFrom.hemi) * k, sun: skyFrom.sun + (skyTo.sun - skyFrom.sun) * k, sunC: skyTo.sunC }); applySky(sky); if (k >= 1) skyTo = null; }
    for (const a of Object.values(actors)) a.update(dt);
    for (let i = smokes.length - 1; i >= 0; i--) { const s = smokes[i]; s.t += dt; if (s.t < 0) continue; s.m.position.addScaledVector(s.v, dt); s.m.scale.setScalar(1 + s.t * 3); s.m.material.opacity = Math.max(0, .7 - s.t * .7); if (s.t > 1) { scene.remove(s.m); smokes.splice(i, 1); } }
    if (cam.follow) { const tp = target(cam.follow), want = tp.clone().add(cam.off); cam.p.lerp(want, cam.k < 1 ? ease(cam.k) * .2 + .02 : 1 - Math.exp(-dt * 4)); cam.l.lerp(tp, 1 - Math.exp(-dt * 6)); }
    camera.position.copy(cam.p); camera.lookAt(cam.l);
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);

  // chạy từng bước
  const st = { i: 0, n: steps.length, done: false, skipped: false };
  window.__xh = { canh: st };
  $('skip').onclick = () => { st.skipped = true; ui.cancel(); };
  for (const s of steps) {
    if (st.skipped) break;
    st.i++;
    if (s.talk) { const a = actors[s.talk.id]; if (a && s.talk.cu && /cười/.test(s.talk.cu) && a.pose === 'dung') a.pose = 'cuoi'; await ui.say(s.talk, a?.color || '#5a5048'); if (a && a.pose === 'cuoi') a.pose = 'dung'; continue; }
    const p = LENH[s.c](s.a); if (!s.par && p) await p;
  }
  ui.hide(); st.done = true;
  return { stop: () => { stop = true; } };
}

/* ---------- hộp thoại: dải dưới + mặt tròn, chữ chạy dần ---------- */
function dialogUI(auto) {
  const box = $('dlg'); let next = null, full = null;
  const adv = (e) => { if (e.type === 'keydown' && !['Space', 'Enter', 'KeyJ'].includes(e.code)) return; if (e.target?.id === 'skip') return; if (full) full(); else if (next) next(); };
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
