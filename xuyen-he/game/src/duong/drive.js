/* Máy chạy quãng đường (GDD §7): lái Wave, đoàn xe bám hàng dọc, xăng / độ bền, thủng săm + vá, hết xăng + dắt bộ,
   trò chuyện trên xe, trạm dừng đổi người ngồi sau. Dữ liệu quãng: src/duong/<khoá>.js. */
import { nutVePho } from '../luu.js';
import * as THREE from 'three';
import { buildProp } from '../render/props.js';
import { Actor, loadChars } from '../canh/play.js';
import { HEROES } from '../data.js';

const $ = (id) => document.getElementById(id);
const el = (tag, css, html = '', parent = document.body) => { const e = document.createElement(tag); if (css) e.style.cssText = css; e.innerHTML = html; parent.appendChild(e); return e; };
const M = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const box = (w, h, d, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ---------- đọc thoại kiểu THOAI.md ---------- */
function parse(txt, names) {
  const out = [];
  for (let s of (txt || '').split('\n')) {
    s = s.trim().replace(/\s*\[thử\]/g, ''); if (!s) continue;
    if (s.startsWith('?')) { const [p, a, tt] = s.slice(1).split('|').map((x) => x.trim()); const [who, ...r] = a.split(':'); (out.at(-1)?.opt ? out.at(-1) : out[out.push({ opt: [] }) - 1]).opt.push({ p, who: who.trim(), id: names[who.trim()], line: r.join(':').trim(), tt: tt ? +tt.replace(/\D/g, '') : 0 }); continue; }
    const m = s.match(/^>\s*\*\*(.+?)\*\*\s*(?:\*\((.*?)\)\*)?\s*:?\s*(.*)$/); if (!m) continue;
    const who = m[1].replace(/:$/, '').trim();
    if (who === 'Gợi ý') out.push({ hint: m[3] }); else out.push({ who, id: names[who], cu: m[2], line: m[3].replace(/\*\((.*?)\)\*/g, '($1)') });
  }
  return out;
}

/* ---------- nền: ruộng lúa, đường nhựa ---------- */
function texField() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  for (let i = 0; i < 64; i += 4) { x.fillStyle = (i / 4) % 2 ? '#7ea04a' : '#8fb052'; x.fillRect(0, i, 64, 4); }
  for (let i = 0; i < 200; i++) { x.fillStyle = ['#6e9040', '#a8c060', '#c8c070'][i % 3]; x.fillRect((i * 37) % 64, (i * 13) % 64, 1, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(120, 120); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texRoad() {
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  x.fillStyle = '#55555b'; x.fillRect(0, 0, 32, 32); for (let i = 0; i < 90; i++) { x.fillStyle = ['#5d5d63', '#4c4c52'][i % 2]; x.fillRect((i * 11) % 32, (i * 7) % 32, 2, 1); }
  x.fillStyle = '#e8e4d8'; x.fillRect(0, 0, 1, 32); x.fillRect(31, 0, 1, 32);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function signTex(lines, bg = '#f2ede0', fg = '#c8141d', w = 256, h = 96) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = 'center'; x.font = `bold ${Math.floor(h / (lines.length + .8))}px sans-serif`;
  lines.forEach((l, i) => x.fillText(l, w / 2, h * (i + 1) / (lines.length + .4)));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function playRoad(D, { auto = false } = {}) {
  const canvas = $('c'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, .1, 600);
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  addEventListener('resize', resize); resize();
  scene.background = new THREE.Color('#cfe0e8'); scene.fog = new THREE.Fog('#cfe0e8', 60, 320);
  scene.add(new THREE.HemisphereLight('#fff6e0', '#6a7a48', 1.4));
  const sun = new THREE.DirectionalLight('#ffe8c0', 2.2); sun.position.set(-40, 60, 20); scene.add(sun);

  const chars = await loadChars(), byId = Object.fromEntries(chars.map((c) => [c.id, c]));
  for (const [k, v] of Object.entries(D.phu || {})) byId[k] = { id: k, ...v };
  const names = Object.fromEntries(Object.values(byId).map((c) => [c.n, c.id])); Object.assign(names, D.ten_noi || {});

  /* ---- tim đường: mẫu mỗi mét ---- */
  const curve = new THREE.CatmullRomCurve3(D.tim.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const L = curve.getLength(), N = Math.ceil(L), P = curve.getSpacedPoints(N);
  const T = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)]; return new THREE.Vector3(b.x - a.x, 0, b.z - a.z).normalize(); });
  const Nr = T.map((t) => new THREE.Vector3(-t.z, 0, t.x));   // pháp tuyến phải
  // nội suy giữa 2 điểm mẫu để xe đi mượt (không nhảy từng mét)
  const seg = (s) => { s = Math.max(0, Math.min(N, s)); const i = Math.min(N - 1, Math.floor(s)); return [i, s - i]; };
  const at = (s, lat = 0) => { const [i, f] = seg(s); return P[i].clone().lerp(P[i + 1], f).addScaledVector(Nr[i].clone().lerp(Nr[i + 1], f), lat); };
  const yawAt = (s) => { const [i, f] = seg(s); const t = T[i].clone().lerp(T[i + 1], f); return Math.atan2(t.x, t.z); };
  const nearest = (pos, hint) => { hint = Math.round(hint); let best = hint, bd = 1e9; for (let i = Math.max(0, hint - 40); i <= Math.min(N, hint + 40); i++) { const d = (P[i].x - pos.x) ** 2 + (P[i].z - pos.z) ** 2; if (d < bd) { bd = d; best = i; } }
    // chiếu lên đoạn kề để lấy s lẻ
    const i = Math.min(N - 1, best), dx = P[i + 1].x - P[i].x, dz = P[i + 1].z - P[i].z, l2 = dx * dx + dz * dz || 1;
    let f = ((pos.x - P[i].x) * dx + (pos.z - P[i].z) * dz) / l2;
    if (f < 0 && i > 0) { const j = i - 1, ex = P[i].x - P[j].x, ez = P[i].z - P[j].z; return j + Math.max(0, Math.min(1, ((pos.x - P[j].x) * ex + (pos.z - P[j].z) * ez) / (ex * ex + ez * ez || 1))); }
    return i + Math.max(0, Math.min(1, f)); };
  const latOf = (pos, s) => { const c = at(s), [i, f] = seg(s), n = Nr[i].clone().lerp(Nr[i + 1], f); return (pos.x - c.x) * n.x + (pos.z - c.z) * n.z; };
  const sOf = (k) => k * L;

  /* ---- cảnh ---- */
  const field = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ map: texField(), roughness: 1 })); field.rotation.x = -Math.PI / 2; scene.add(field);
  const strip = (w, y, mat, vRep) => {
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) { for (const sd of [-1, 1]) { const p = P[i].clone().addScaledVector(Nr[i], sd * w / 2); pos.push(p.x, y, p.z); uv.push(sd < 0 ? 0 : 1, i / vRep); } if (i) { const a = (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); scene.add(m); return m;
  };
  strip(10, .02, M('#a89070'));
  strip(7, .04, new THREE.MeshStandardMaterial({ map: texRoad(), roughness: .95 }), 7);
  const dash = new THREE.InstancedMesh(new THREE.BoxGeometry(.15, .02, 3), M('#f2ede0'), Math.ceil(N / 8)); let di = 0;
  for (let s = 4; s < N; s += 8) { const p = at(s), m = new THREE.Matrix4().makeRotationY(yawAt(s)).setPosition(p.x, .05, p.z); dash.setMatrixAt(di++, m); } dash.count = di; scene.add(dash);
  // cây + cột điện, tránh đường (kể cả đoạn cong)
  const farRoad = (x, z, min) => { for (let i = 0; i <= N; i += 6) if ((P[i].x - x) ** 2 + (P[i].z - z) ** 2 < min * min) return false; return true; };
  const tops = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.8, 0), M('#4e7a38'), 900), trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.15, .22, 2.4, 5), M('#6a4a30'), 900); let ti = 0;
  for (let s = 0; s < N && ti < 900; s += 7) for (const sd of [-1, 1]) {
    if (rnd() < .35) continue; const off = sd * (9 + rnd() * 60), p = at(s, off); if (!farRoad(p.x, p.z, 8)) continue;
    const k = .8 + rnd() * .7, m = new THREE.Matrix4().compose(new THREE.Vector3(p.x, 1.2 * k, p.z), new THREE.Quaternion(), new THREE.Vector3(k, k, k)); trunks.setMatrixAt(ti, m);
    m.compose(new THREE.Vector3(p.x, 3.2 * k, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd() * 3, 0)), new THREE.Vector3(k, k * 1.2, k)); tops.setMatrixAt(ti++, m);
  }
  tops.count = trunks.count = ti; scene.add(tops, trunks);
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.12, .16, 7, 6), M('#9a968e'), Math.ceil(N / 45)); let pi = 0;
  for (let s = 10; s < N; s += 45) { const p = at(s, 5.8); poles.setMatrixAt(pi++, new THREE.Matrix4().setPosition(p.x, 3.5, p.z)); } poles.count = pi; scene.add(poles);

  const place = (g, s, lat, faceBack = true) => { const p = at(s, lat); g.position.set(p.x, 0, p.z); g.rotation.y = yawAt(s) + (faceBack ? Math.PI : 0); scene.add(g); return g; };
  const actors = [];
  const actor = (id, s, lat, rot = Math.PI) => { const a = new Actor(id, byId[id], scene); const p = at(s, lat); a.root.position.set(p.x, 0, p.z); a.root.rotation.y = yawAt(s) + rot; actors.push(a); return a; };
  let tramS = null, vaS = null, ba = null, chuva = null;
  for (const m of D.moc) {
    const s = sOf(m.at);
    if (m.loai === 'vat') place(buildProp(m.vat).g, s + 25, m.ben * 9);
    if (m.loai === 'co') for (let k = 0; k < 6; k++) for (const sd of [-1, 1]) place(buildProp(m.vat).g, s + 10 + k * 12, sd * 5.2, false).rotation.y += Math.PI / 2;
    if (m.loai === 'cau') {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(26, 400), M('#5a8aa0', .3)); r.rotation.x = -Math.PI / 2; const p = at(s + 20); r.position.set(p.x, .03, p.z); r.rotation.z = -yawAt(s + 20) + Math.PI / 2; scene.add(r);
      for (const sd of [-1, 1]) for (let k = 0; k < 13; k++) { const q = at(s + 8 + k * 2, sd * 3.7); box(.15, .9, .15, M('#d8d4c8'), q.x, .45, q.z, scene); }
      for (const sd of [-1, 1]) { const g = new THREE.Group(); box(.12, .12, 26, M('#d8d4c8'), 0, .9, 0, g); place(g, s + 20, sd * 3.7, false); }
      place(buildProp(m.vat).g, s + 2, 6.5);
    }
    if (m.loai === 'thung_sam') {
      vaS = sOf(m.va); const g = new THREE.Group(); box(.08, 1.4, .08, M('#6a4a30'), 0, .7, 0, g);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), new THREE.MeshBasicMaterial({ map: signTex(['VÁ XE'], '#f2ede0', '#c8141d', 128, 48) })); sg.position.set(0, 1.3, .05); g.add(sg);
      place(g, vaS - 2, 5); chuva = actor('chuva', vaS + 1, 6); box(.4, .45, .4, M('#2f6e9e', .4), at(vaS + 2.5, 5.6).x, .22, at(vaS + 2.5, 5.6).z, scene);
    }
    if (m.loai === 'tram') {
      tramS = s; const g = new THREE.Group();
      box(5, 2.6, 4, M('#c8b890'), 0, 1.3, -1.2, g); const roof = box(6, .15, 5.4, M('#8a3a2a'), 0, 2.8, -.6, g); roof.rotation.x = -.12;
      box(1.4, .55, .8, M('#8a6a4a'), -1, .28, 1.6, g); for (const x of [-1.9, -.1]) box(.35, .3, .35, M('#2f6e9e', .4), x, .15, 1.6, g);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(3, .7), new THREE.MeshBasicMaterial({ map: signTex(['NƯỚC VỐI · NGÔ LUỘC'], '#f2ede0', '#2a2a2e', 320, 70) })); sg.position.set(0, 2.2, .82); g.add(sg);
      place(g, s, -8, false).rotation.y += Math.PI / 2;
      ba = actor(m.ba, s - 1.5, -5.6, -Math.PI / 2);
    }
  }
  // cổng làng ở đích
  { const g = new THREE.Group(); for (const sd of [-1, 1]) box(.6, 4.5, .6, M('#c8b890'), sd * 5, 2.25, 0, g); box(11, .8, .7, M('#8a3a2a'), 0, 4.6, 0, g);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, .7), new THREE.MeshBasicMaterial({ map: signTex([D.dich], '#8a3a2a', '#ffcf4a', 384, 48) })); sg.position.set(0, 4.6, .36); g.add(sg); place(g, N - 15, 0, true); }

  /* ---- đoàn xe ---- */
  const crew = D.doan.map(([drv, xe, sau], i) => {
    const b = buildProp(xe), g = b.g; scene.add(g);
    const ride = new Actor(drv, byId[drv], scene); g.add(ride.root); ride.pose = 'lai'; actors.push(ride);
    const isBagac = xe === 'bagac'; ride.root.position.set(0, .2, isBagac ? .82 : -.26);
    let back = null; if (sau) { back = new Actor(sau, byId[sau], scene); g.add(back.root); back.pose = isBagac ? 'ngoi' : 'lai'; back.root.position.set(0, isBagac ? .72 : .18, isBagac ? -.8 : -.76); actors.push(back); }
    const s0 = 12 - i * 8, lat = i ? (i % 2 ? 1.2 : -1.2) : 0;
    const p = at(s0, lat); g.position.set(p.x, 0, p.z); g.rotation.y = yawAt(s0);
    return { g, ride, back, xe, s: s0, lat, v: 0, isBagac, sau };
  });
  const me = crew[0];
  Object.assign(me, { yaw: yawAt(me.s), fuel: D.xang, dur: 100, flat: false, st: 'lai', steer: 0, slowT: 0, pillion: null });

  /* ---- HUD ---- */
  const hud = el('div', 'position:fixed;inset:0;pointer-events:none;font-family:inherit');
  const gauges = el('canvas', 'position:absolute;left:12px;top:12px;width:200px;height:110px', '', hud); gauges.width = 400; gauges.height = 220;
  const who = el('div', 'position:absolute;left:14px;top:126px;font-weight:800;font-size:13px;text-shadow:0 2px 0 #000a', '', hud);
  const prog = el('div', 'position:absolute;left:50%;top:14px;transform:translateX(-50%);width:min(520px,52vw);height:10px;background:#141218aa;border:2px solid #141218;border-radius:6px', '', hud);
  const dot = el('div', 'position:absolute;top:-6px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#c8141d;border:2px solid #f2ede0', '', prog);
  el('div', 'position:absolute;right:-4px;top:14px;font-size:11px;font-weight:900;color:#ffcf4a;white-space:nowrap;transform:translateX(50%)', '🏁 ' + D.dich, prog);
  const ICON = { vat: '📢', thung_sam: '🔧', cau: '🌉', tram: '☕', co: '🚩' };
  for (const m of D.moc) if (ICON[m.loai]) el('div', `position:absolute;left:${m.at * 100}%;top:12px;font-size:13px;transform:translateX(-50%)`, ICON[m.loai], prog);
  const note = el('div', 'position:absolute;left:50%;top:52px;transform:translateX(-50%) rotate(-1deg);max-width:min(520px,80vw);background:#ffe680;color:#141218;font-weight:700;font-size:14px;padding:6px 12px;border-radius:2px;box-shadow:0 3px 0 #0005;display:none', '', hud);
  const choice = el('div', 'position:absolute;left:50%;bottom:130px;transform:translateX(-50%);display:none;flex-direction:column;gap:6px;pointer-events:auto', '', hud);
  const mg = el('div', 'position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);width:min(420px,90vw);background:#1f1a15f2;border:3px solid #c9a23a;border-radius:10px;padding:16px;text-align:center;display:none;pointer-events:auto', '', document.body);
  const toastEl = el('div', 'position:absolute;left:50%;top:38%;transform:translateX(-50%);font-size:22px;font-weight:900;color:#ffcf4a;text-shadow:0 3px 0 #141218;opacity:0;transition:opacity .3s', '', hud);
  const toast = (t) => { toastEl.textContent = t; toastEl.style.opacity = 1; clearTimeout(toast.t); toast.t = setTimeout(() => { toastEl.style.opacity = 0; }, 1800); };
  const hint = (t) => { note.style.display = t ? 'block' : 'none'; note.textContent = t ? '📌 ' + t : ''; };
  function drawGauges() {
    const x = gauges.getContext('2d'); x.clearRect(0, 0, 400, 220);
    const dial = (cx, val, lab, col) => {
      x.save(); x.translate(cx, 105); x.fillStyle = '#f2ede0'; x.strokeStyle = '#141218'; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 88, 0, 7); x.fill(); x.stroke();
      x.lineWidth = 4; for (let i = 0; i <= 10; i++) { const a = Math.PI * (.8 + i * .14); x.beginPath(); x.moveTo(Math.cos(a) * 74, Math.sin(a) * 74); x.lineTo(Math.cos(a) * (i % 5 ? 66 : 58), Math.sin(a) * (i % 5 ? 66 : 58)); x.stroke(); }
      x.strokeStyle = '#c8141d'; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 80, Math.PI * .8, Math.PI * .94); x.stroke();
      const a = Math.PI * (.8 + val / 100 * 1.4); x.strokeStyle = col; x.lineWidth = 7; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 62, Math.sin(a) * 62); x.stroke();
      x.fillStyle = '#141218'; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); x.font = 'bold 24px sans-serif'; x.textAlign = 'center'; x.fillText(lab, 0, 48); x.restore();
    };
    dial(100, me.fuel, 'XĂNG', '#c8141d'); dial(300, me.dur, 'XE', '#2f6e9e');
  }

  /* ---- thoại không chặn tay lái ---- */
  const dlg = $('dlg'); let talking = false, skipLine = null;
  async function say(txt, { block = false } = {}) {
    while (talking) await wait(.2);
    talking = true; const items = parse(txt, names);
    for (const it of items) {
      if (it.hint) { hint(it.hint); continue; }
      if (it.opt) { await choose(it.opt); continue; }
      const c = byId[it.id]; dlg.classList.remove('hide');
      $('dFace').textContent = it.who[0]; $('dFace').style.background = HEROES[it.id]?.face || c?.look.top || '#5a5048';
      $('dName').textContent = it.who; $('dCu').textContent = it.cu ? `(${it.cu})` : ''; $('dText').textContent = it.line;
      await wait(1.6 + it.line.length * .045, () => skipLine);
      skipLine = null;
    }
    dlg.classList.add('hide'); talking = false;
  }
  function choose(opts) {
    return new Promise((res) => {
      choice.innerHTML = ''; choice.style.display = 'flex'; let done = false;
      const pickK = async (k) => { if (done) return; done = true; choice.style.display = 'none'; removeEventListener('keydown', kd); const o = opts[k]; stats.tt += o.tt;
        dlg.classList.remove('hide'); $('dFace').textContent = 'P'; $('dFace').style.background = HEROES.phong.face; $('dName').textContent = 'Phong'; $('dCu').textContent = ''; $('dText').textContent = o.p; await wait(1.4 + o.p.length * .04);
        $('dFace').textContent = o.who[0]; $('dFace').style.background = HEROES[o.id]?.face || '#5a5048'; $('dName').textContent = o.who; $('dText').textContent = o.line.replace(/\*\((.*?)\)\*/g, '($1)'); await wait(1.6 + o.line.length * .045);
        if (o.tt) toast(`Thân thiết ${o.who} +${o.tt}`); res(); };
      opts.forEach((o, k) => { const b = el('button', 'text-align:left;font-size:15px;background:#141218dd', `<b style="color:#ffcf4a">${k + 1}</b> “${o.p}”`, choice); b.onclick = () => pickK(k); });
      const kd = (e) => { const k = +e.key - 1; if (k >= 0 && k < opts.length) pickK(k); }; addEventListener('keydown', kd);
      choose.pick = pickK; wait(8).then(() => pickK(0));
    });
  }

  /* ---- minigame bấm theo nhịp (sửa xe, sửa quạt) ---- */
  const MG = { on: false };
  function nhip({ ten, chon = null, dung = 0, lan = 3 }) {
    return new Promise((res) => {
      Object.assign(MG, { on: true, step: chon ? 'chon' : 'nhip', hit: 0, lan, x: 0, dir: 1, z0: .35, zw: .22 });
      mg.style.display = 'block';
      const render = () => {
        if (MG.step === 'chon') { mg.innerHTML = `<h3 style="margin:0 0 8px;color:#ffcf4a">${ten}</h3><p style="margin:4px 0 10px">Chọn đúng phụ tùng:</p>` + chon.map((c, k) => `<button data-k="${k}" style="margin:3px">${k + 1}. ${c}</button>`).join(''); mg.querySelectorAll('button').forEach((b) => { b.onclick = () => pick(+b.dataset.k); }); }
        else mg.innerHTML = `<h3 style="margin:0 0 8px;color:#ffcf4a">${ten}</h3><p style="margin:4px 0 10px">Bấm <b>Space / J / chạm</b> khi kim vào ô xanh · ${MG.hit}/${lan}</p><div id="mgBar" style="position:relative;height:26px;background:#3a3128;border:2px solid #f2ede0;border-radius:4px"><div id="mgZ" style="position:absolute;top:0;bottom:0;background:#6fbf6a"></div><div id="mgN" style="position:absolute;top:-6px;bottom:-6px;width:4px;background:#ffcf4a"></div></div>`;
      };
      const pick = (k) => { if (k === dung) { MG.step = 'nhip'; render(); } else { toast('Không phải cái này'); } };
      MG.pick = pick;
      MG.press = () => { if (MG.step !== 'nhip') return; if (MG.x >= MG.z0 && MG.x <= MG.z0 + MG.zw) { MG.hit++; MG.z0 = .1 + rnd() * .6; MG.zw = Math.max(.14, MG.zw - .03); if (MG.hit >= lan) { MG.on = false; mg.style.display = 'none'; toast('Xong!'); removeEventListener('keydown', kd); res(); return; } render(); } else { mg.style.transform = 'translate(-48%,-50%)'; setTimeout(() => { mg.style.transform = 'translate(-50%,-50%)'; }, 90); } };
      const kd = (e) => { if (['Space', 'KeyJ', 'Enter'].includes(e.code)) { e.preventDefault(); MG.press(); } else { const k = +e.key - 1; if (MG.step === 'chon' && k >= 0) pick(k); } };
      addEventListener('keydown', kd); mg.onpointerdown = (e) => { if (e.target.tagName !== 'BUTTON') MG.press(); };
      render();
    });
  }

  /* ---- điều khiển ---- */
  const held = new Set(); const keys = { ax: 0, az: 0, run: false, down: (k) => { held.add(k); onKey(k); }, up: (k) => held.delete(k) };
  addEventListener('keydown', (e) => { if (e.repeat) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); keys.down(e.code); if (e.key === '+' || e.key === '=') zoom = Math.max(.6, zoom - .1); if (e.key === '-') zoom = Math.min(1.6, zoom + .1); });
  addEventListener('keyup', (e) => keys.up(e.code));
  // góc camera để so sánh: C xoay vòng
  const CAMS = ['Sau lưng, hơi cao', 'Cao xa kiểu điện ảnh', 'Bên hông (song song)'];
  let camMode = +(new URLSearchParams(location.search).get('cam') || 0) % CAMS.length;
  const camLab = el('div', 'position:fixed;left:10px;bottom:10px;z-index:30;font:12px system-ui;color:#fff;background:#0008;padding:4px 8px;border-radius:6px;cursor:pointer', '🎥 ' + CAMS[camMode] + ' · C đổi góc'); camLab.onclick = () => onKey('KeyC');
  let zoom = 1, prompt = null;   // prompt: { k, t, fn } – việc đang chờ bấm phím
  const ask = (k, t, fn) => { prompt = { k, t, fn }; hint(t); };
  function onKey(k) {
    if (k === 'KeyJ' || k === 'Enter') skipLine = true;
    if (prompt && k === prompt.k) { const p = prompt; prompt = null; p.fn(); return; }
    if (k === 'KeyE' && me.st === 'lai' && me.v < 1 && (me.flat || me.fuel <= 0)) dismount();
    else if (k === 'KeyE' && me.st === 'dat' && me.fuel > 0 && !busy) mount();
    if (k === 'KeyQ' && me.st === 'tram') swapPillion();
    if (k === 'KeyC') { camMode = (camMode + 1) % CAMS.length; camLab.textContent = '🎥 ' + CAMS[camMode] + ' · C đổi góc'; }
  }
  if (matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)) {
    const { makeTouch } = await import('../ui.js');
    const lab = [['KeyE', 'Xuống<br>Vào'], ['Space', 'Phanh<br>tay'], ['KeyQ', 'Đổi<br>người'], ['KeyJ', 'Tiếp'], ['Digit1', '1']];
    document.querySelectorAll('#btns button').forEach((b, i) => { b.dataset.k = lab[i][0]; b.innerHTML = lab[i][1]; });
    keys.down = (k) => { held.add(k); if (k === 'Digit1') choose.pick?.(0); else onKey(k); };
    makeTouch(keys, () => {});
  }
  const ga = () => held.has('KeyW') || held.has('ArrowUp') || keys.az < -.3;
  const phanh = () => held.has('KeyS') || held.has('ArrowDown') || keys.az > .3;
  const lai = () => (held.has('KeyA') || held.has('ArrowLeft') ? 1 : 0) - (held.has('KeyD') || held.has('ArrowRight') ? 1 : 0) - keys.ax;

  /* ---- trạng thái ---- */
  const stats = { t0: 0, tt: 0, do: [], van: 0 };
  let busy = false, gameT = 0, speed = auto ? 3 : 1, done = false;
  const waits = [];
  function wait(sec, until) { return new Promise((res) => waits.push({ t: gameT + sec, res, until })); }
  function dismount() { me.st = 'dat'; me.ride.pose = 'dat'; me.g.remove(me.ride.root); scene.add(me.ride.root); if (me.back) { me.g.remove(me.back.root); scene.add(me.back.root); me.back.pose = 'dung'; } hint(me.flat ? 'Dắt bộ (W) tới chỗ vá xe phía trước.' : 'Dắt bộ (W) tới quán đầu cầu.'); }
  function mount() { me.st = 'lai'; scene.remove(me.ride.root); me.g.add(me.ride.root); me.ride.root.position.set(0, .2, -.26); me.ride.root.rotation.set(0, 0, 0); me.ride.pose = 'lai'; me.ride.walk = 0;
    if (me.back) { scene.remove(me.back.root); me.g.add(me.back.root); me.back.root.position.set(0, .18, -.76); me.back.root.rotation.set(0, 0, 0); me.back.pose = 'lai'; me.back.walk = 0; } hint(''); }
  function swapPillion() {
    const bg = crew.find((c) => c.isBagac); if (!bg) return;
    if (!me.back && bg.back) { me.back = bg.back; bg.back = null; toast(`${me.back.name} ngồi sau Phong`); }
    else if (me.back && bg) { bg.back = me.back; me.back = null; toast(`${bg.back.name} về ba gác`); }
    else return;
    for (const c of [me, bg]) if (c.back) { c.back.root.removeFromParent(); c.g.add(c.back.root); c.back.root.rotation.set(0, 0, 0); c.back.root.position.set(0, c.isBagac ? .72 : .18, c.isBagac ? -.8 : -.76); c.back.pose = c.isBagac ? 'ngoi' : 'dung'; }
    who.innerHTML = me.back ? `Ngồi sau: <span style="color:#ffcf4a">${me.back.name}</span>` : 'Ngồi sau: —';
  }
  who.innerHTML = 'Ngồi sau: —';

  /* ---- mốc ---- */
  const fired = new Set(); let tramDone = false, sanXang = false, hetXang = false;
  async function trigger(m) {
    if (m.loai === 'noi') { const n = D.noi[m.id]; await say(n.thoai); stats.tt += n.tt; toast(`Trò chuyện "${n.ten}" · Thân thiết Khải +${n.tt}`); return; }
    if (m.loai === 'vat') { me.slowT = 6; say(m.thoai); return; }
    if (m.loai === 'cau' || m.loai === 'co') { say(m.thoai); return; }
    if (m.loai === 'thung_sam') { me.flat = true; say(m.thoai); return; }
  }
  async function doVa(m) {
    busy = true; if (me.st === 'lai') dismount(); hint(''); await say(m.thoai_va);
    await nhip({ ten: 'Vá săm', chon: ['Săm', 'Bugi', 'Xích', 'Má phanh'], dung: 0 });
    me.flat = false; me.dur = Math.min(100, me.dur + 10); stats.van++;
    await say(m.thoai_xong); busy = false; ask('KeyE', 'Lên xe (E) đi tiếp.', mount);
  }
  async function doTram(m) {
    busy = true; me.st = 'tram'; me.v = 0; hint('');
    if (me.ride.root.parent === me.g) { me.g.remove(me.ride.root); scene.add(me.ride.root); }
    const p = at(tramS, -4.4); me.ride.root.position.set(p.x, 0, p.z); me.ride.root.rotation.y = yawAt(tramS) - Math.PI / 2; me.ride.pose = 'dung'; me.ride.walk = 0;
    await say(m.vao); await nhip({ ten: 'Sửa quạt cho bà', lan: 3 }); await say(m.xong);
    stats.do.push(...m.do); toast('Nhận: ' + m.do[0]);
    if (me.fuel < 25) { await say(m.xang); me.fuel = Math.min(100, me.fuel + m.them_xang); } else hint('Q: đổi người ngồi sau · E: lên đường.');
    tramDone = true; busy = false;
    ask('KeyE', 'Q: đổi người ngồi sau · E: lên đường.', () => { mount(); me.st = 'lai'; });
  }

  /* ---- vòng lặp ---- */
  const cam = { p: new THREE.Vector3(), l: new THREE.Vector3() }; let last = performance.now();
  const fw = new THREE.Vector3();
  function physics(dt) {
    const inDat = me.st === 'dat';
    if (me.st === 'tram') { me.v = 0; return; }
    const lat = latOf(me.g.position, me.s), off = Math.abs(lat) > 3.7;
    let vmax = inDat ? 2.8 : 13.5 * (me.dur < 30 ? .8 : 1) * (me.flat ? .3 : 1) * (off ? .45 : 1) * (me.slowT > 0 ? .65 : 1);
    if (!inDat && me.fuel <= 0) vmax = 0;
    if (busy) vmax = 0;
    me.slowT -= dt;
    let a = ga() && vmax > 0 ? (inDat ? 6 : 3.4) * Math.max(0, 1 - me.v / vmax) : -.7;
    if (phanh()) a = -8; if (held.has('Space')) a = -12; if (me.v > vmax) a = Math.min(a, -5);
    me.v = Math.max(0, me.v + a * dt);
    me.steer += (lai() - me.steer) * Math.min(1, dt * 8);
    me.yaw += me.steer * (inDat ? 1.4 : 1.25) * Math.min(1, me.v / 3 + (inDat ? .6 : 0)) * dt;
    if (me.flat && !inDat) me.yaw += Math.sin(gameT * 13) * .12 * dt * me.v;
    fw.set(Math.sin(me.yaw), 0, Math.cos(me.yaw)); me.g.position.addScaledVector(fw, me.v * dt);
    // không cho ra xa đường quá 30 m
    if (Math.abs(lat) > 30) { const c = at(me.s); me.g.position.lerp(c, .02); }
    me.s = nearest(me.g.position, me.s);
    if (!inDat) { me.fuel = Math.max(0, me.fuel - D.hao * me.v * dt * (me.back ? 1.15 : 1)); if (off) me.dur = Math.max(0, me.dur - me.v * dt * .06); }
    me.g.rotation.set(0, me.yaw, -me.steer * Math.min(1, me.v / 13) * .32 + (off ? Math.sin(gameT * 30) * .02 : 0));
    if (inDat) { me.ride.root.position.copy(me.g.position).addScaledVector(new THREE.Vector3(-fw.z, 0, fw.x), -.7); me.ride.root.rotation.y = me.yaw; me.ride.walk = me.v > .2 ? 1 : 0;
      if (me.back) { me.back.root.position.copy(me.g.position).addScaledVector(new THREE.Vector3(-fw.z, 0, fw.x), .8).addScaledVector(fw, -.6); me.back.root.rotation.y = me.yaw; me.back.walk = me.v > .2 ? 1 : 0; } }
  }
  function convoy(dt) {
    crew.forEach((c, i) => {
      if (!i) return;
      const chat = talking && c.ride.id === 'khai' && me.st === 'lai' && me.v > 3;
      const tgt = chat ? me.s - 1.5 : me.s - 8 * i, wantLat = chat ? Math.max(-2.6, Math.min(2.6, latOf(me.g.position, me.s) + 2)) : (i % 2 ? 1.2 : -1.2);
      const want = Math.max(0, Math.min(15, (me.st === 'lai' ? me.v : 0) + (tgt - c.s) * .8));
      c.v += Math.sign(want - c.v) * Math.min(Math.abs(want - c.v), 5 * dt); c.s = Math.min(c.s + c.v * dt, chat ? me.s + 2 : me.s - 3.5 - (i - 1) * 2);
      c.lat += (wantLat - c.lat) * Math.min(1, dt * 1.5);
      const p = at(c.s, c.lat); c.g.position.set(p.x, 0, p.z); c.g.rotation.set(0, yawAt(c.s) + (wantLat - c.lat) * -.15, 0);
    });
  }
  function events() {
    const k = me.s / N;
    for (const m of D.moc) {
      const key = m.at; if (fired.has(key) || k < m.at) continue;
      if (m.loai === 'tram' || (m.loai === 'noi' && talking)) continue;
      fired.add(key); trigger(m);
    }
    // vá xe
    const mv = D.moc.find((m) => m.loai === 'thung_sam');
    if (mv && me.flat && !busy && (me.st === 'dat' || me.v < 4) && Math.abs(me.s - vaS) < 9 && !prompt) ask('KeyE', 'E: nhờ chú vá xe.', () => doVa(mv));
    // trạm
    const mt = D.moc.find((m) => m.loai === 'tram');
    if (mt && !tramDone && !busy && me.s > tramS - 60 && me.s < tramS - 45 && !fired.has('baotram')) { fired.add('baotram'); hint(`${mt.ten} phía trước – dừng nghỉ (E khi tới nơi).`); me.slowT = 5; }
    if (mt && !tramDone && !busy && Math.abs(me.s - tramS) < 14 && !prompt) ask('KeyE', `E: vào ${mt.ten}.`, () => doTram(mt));
    if (prompt && prompt.t.includes('vào') && Math.abs(me.s - tramS) > 18) { prompt = null; hint(''); }
    // hết xăng
    if (me.fuel <= 0 && me.st === 'lai' && !hetXang) { hetXang = true; if (tramDone || me.s > tramS + 20) { sanXang = true; say(D.het_xang_sau_tram).then(() => { me.fuel = 25; hetXang = false; }); } else say(D.het_xang); }
    if (!tramDone && tramS && me.s > tramS + 20 && me.fuel <= 0 && !sanXang) { sanXang = true; say(D.het_xang_sau_tram).then(() => { me.fuel = 25; me.st === 'dat' && mount(); }); }
    if (k > .985 && !done) finish();
  }
  function finish() {
    done = true; me.st = 'tram'; hint('');
    const t = gameT - stats.t0; $('banner').textContent = D.dich; $('banner').style.color = '#ffcf4a'; $('banner').classList.add('on');
    setTimeout(() => {
      $('endT').textContent = 'ĐẾN ' + D.dich; $('endL').textContent = 'Hết quãng đường thử.';
      $('endTb').innerHTML = [['Thời gian', Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')], ['Xăng còn', Math.round(me.fuel)], ['Độ bền xe', Math.round(me.dur)], ['Thân thiết Khải', '+' + stats.tt], ['Đồ nhận', stats.do.join(', ') || '—']].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('');
      $('again').textContent = 'Lái lại'; $('again').onclick = () => location.reload(); $('end').classList.remove('hide'); hud.style.display = 'none'; nutVePho($('end'));
    }, 1800);
  }

  window.__xh = { duong: { me, crew, MG, get prompt() { return prompt; }, get talking() { return talking; }, keys, N, tramS, vaS, at, yawAt, choose, get done() { return done; }, stats, get t() { return gameT; } } };
  const tick = (now) => {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000) * speed; last = now; gameT += dt;
    for (let i = waits.length - 1; i >= 0; i--) { const w = waits[i]; if (gameT >= w.t || w.until?.()) { waits.splice(i, 1); w.res(); } }
    if (MG.on && MG.step === 'nhip') { MG.x += MG.dir * dt * .9; if (MG.x > 1 || MG.x < 0) { MG.dir *= -1; MG.x = Math.max(0, Math.min(1, MG.x)); } const n = $('mgN'), z = $('mgZ'); if (n) { n.style.left = MG.x * 100 + '%'; z.style.left = MG.z0 * 100 + '%'; z.style.width = MG.zw * 100 + '%'; } }
    physics(dt); convoy(dt); if (!done) events();
    for (const a of actors) a.update(dt);
    for (const c of crew) c.ride.pose = c === me ? me.ride.pose : (c.v < .3 ? 'lai' : 'lai');
    // camera: 0 sau lưng hơi cao · 1 cao xa điện ảnh · 2 bên hông song song
    const fy = me.st === 'tram' ? yawAt(tramS) - Math.PI / 2 : me.yaw; fw.set(Math.sin(fy), 0, Math.cos(fy));
    const base = me.st === 'tram' ? at(tramS, -2.5) : me.g.position, up = (h) => new THREE.Vector3(0, h, 0);
    let wantP, wantL;
    if (me.st === 'tram' || camMode === 0) {
      wantP = base.clone().addScaledVector(fw, -(me.st === 'tram' ? -6 : 6.5) * zoom).add(up(3.1 * zoom)); wantL = base.clone().addScaledVector(fw, me.st === 'tram' ? 0 : 6).add(up(1));
    } else {
      // tâm đoàn xe, đi theo hướng đường (không theo tay lái) cho êm
      const sc = (me.s + crew[crew.length - 1].s) / 2, ry = yawAt(sc), rf = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), rn = new THREE.Vector3(-rf.z, 0, rf.x);
      const mid = at(sc).lerp(me.g.position, .35);
      if (camMode === 1) { const tail = at(crew[crew.length - 1].s); wantP = tail.addScaledVector(rf, -12 * zoom).addScaledVector(rn, 5).add(up(10 * zoom)); wantL = at(sc).lerp(me.g.position, .6).add(up(-1.5)); }
      else { wantP = mid.clone().addScaledVector(rn, -15 * zoom).addScaledVector(rf, -1).add(up(2.4 * zoom)); wantL = mid.clone().add(up(-.3)); }
    }
    if (!cam.init) { cam.p.copy(wantP); cam.l.copy(wantL); cam.init = 1; }
    cam.p.lerp(wantP, 1 - Math.exp(-dt * 3.5)); cam.l.lerp(wantL, 1 - Math.exp(-dt * 6));
    camera.position.copy(cam.p); camera.lookAt(cam.l);
    dot.style.left = Math.min(100, me.s / N * 100) + '%'; drawGauges();
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
  hint('W ga · S phanh · A/D lái · Space phanh tay · E xuống xe / vào trạm');
  setTimeout(() => hint(''), 5000);
}
