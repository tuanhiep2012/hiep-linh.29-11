/* Xưởng võ: chỉnh từng khớp theo khung thời gian, xem thử, xuất file chiêu src/vo/chieu/<khoá>.js */
import * as THREE from 'three';
import { buildPaint } from '../render/painted.js';
import { HEROES, MOVES, VO_THE } from '../data.js';
import { VO } from './index.js';
import { KHOP, TEN, TRUC, THE_THU, nangCap, datTuThe, layTuThe, guong, soat } from './rig.js';

const $ = (id) => document.getElementById(id), R2D = 180 / Math.PI, clone = (o) => JSON.parse(JSON.stringify(o));
const toast = (t) => { const e = $('toast'); e.textContent = t; e.style.opacity = 1; clearTimeout(toast.h); toast.h = setTimeout(() => (e.style.opacity = 0), 1800); };
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };

/* ---- dữ liệu ---- */
const FILE = clone(VO), drafts = store.get('xk_vo_nhap', {});
const q = new URLSearchParams(location.search);
let khoa = q.get('chieu') || Object.keys(FILE)[0], ch, t = 0, playing = false, sel = 'vaiP', dirty = true;
const GAN = [['p1', 'Đấm 1'], ['p2', 'Đấm 2 (đổi tay)'], ['p3', 'Đấm 3'], ['k', 'Đá'], ['hk', 'Đá mạnh'], ['e', 'Lính đấm'], ['eh', 'Lính đá mạnh'], ['block', 'Đỡ (giữ nút)'], ['dodge', 'Né'], ['hit', 'Trúng đòn'], ['down', 'Ngã'], ['getup', 'Đứng dậy'], ['grab', 'Túm'], ['grabbed', 'Bị túm']];
const ganCua = (k) => GAN.find(([m]) => (MOVES[m] ? MOVES[m].vo : VO_THE[m]) === k)?.[0] || 'p1';
function moChieu(k) {
  khoa = k; ch = clone(drafts[k] || FILE[k] || { ten: 'Chiêu mới', mon: 'Vovinam', moc: { vung: .15, trung: .25, het: .5 }, khung: [{ t: 0, p: {} }, { t: .5, p: {} }] });
  t = 0; dirty = true; dsChieu(); $('ten').value = ch.ten; $('mon').value = ch.mon; $('gan').value = ganCua(k);
  history.replaceState(null, '', '?chieu=' + k);
}
function dsChieu() {
  const ks = [...new Set([...Object.keys(FILE), ...Object.keys(drafts)])];
  $('chieu').innerHTML = ks.map((k) => `<option value="${k}" ${k === khoa ? 'selected' : ''}>${(drafts[k] || FILE[k]).ten}${drafts[k] ? ' ✎' : ''} · ${k}</option>`).join('');
}
const luuNhap = () => { drafts[khoa] = ch; store.set('xk_vo_nhap', drafts); };

/* ---- cảnh ---- */
const cv = $('c'), renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
const scene = new THREE.Scene(); scene.background = new THREE.Color('#2b2a31');
const camera = new THREE.PerspectiveCamera(38, 1, .05, 100);
scene.add(new THREE.HemisphereLight('#fff6e8', '#3a3540', 1.6));
const sun = new THREE.DirectionalLight('#ffffff', 1.6); sun.position.set(3, 6, 4); scene.add(sun);
const grid = new THREE.GridHelper(6, 12, '#55505e', '#3a3742'); scene.add(grid);
// bao cát đứng ở tầm đấm (1,35 m) để ước lượng tầm đòn
const bao = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 1.1, 14), new THREE.MeshStandardMaterial({ color: '#a8743a', transparent: true, opacity: .45 }));
bao.position.set(0, 1.0, 1.35); scene.add(bao);
const ring = new THREE.Mesh(new THREE.RingGeometry(1.33, 1.37, 48, 1, -.6, 1.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#e23a42', transparent: true, opacity: .5 }));
ring.rotation.y = Math.PI / 2; ring.position.y = .01; scene.add(ring);

let rig, root, pivot, markers = [];
const mkMat = new THREE.MeshBasicMaterial({ color: '#ffd24a', depthTest: false, transparent: true, opacity: .85 }), mkSel = new THREE.MeshBasicMaterial({ color: '#e23a42', depthTest: false });
function dungNguoi(k) {
  if (root) scene.remove(root);
  root = new THREE.Group(); pivot = new THREE.Group(); root.add(pivot); scene.add(root);
  rig = buildPaint(HEROES[k].look); nangCap(rig); pivot.add(rig.g);
  markers = KHOP.map(([j]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), mkMat); m.renderOrder = 9; m.userData.j = j; rig.J[j].add(m); return m; });
  const gm = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), mkMat); gm.renderOrder = 9; gm.userData.j = 'goc'; gm.position.y = .02; pivot.add(gm); markers.push(gm);
  dirty = true;
}
// vệt đường đi của 2 nắm đấm + 2 bàn chân qua cả chiêu
const vet = ['coTayP', 'coTayT', 'chanP', 'chanT'].map((j, i) => { const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: ['#ff6a4a', '#ffb04a', '#4ac8ff', '#7a9aff'][i], transparent: true, opacity: .8, depthTest: false })); l.renderOrder = 8; scene.add(l); return { j, l }; });
const tip = new THREE.Vector3();
function veVet() {
  const het = dai(), n = 48;
  for (const v of vet) v.pts = [];
  for (let i = 0; i <= n; i++) {
    datTuThe(rig, layTuThe(ch, het * i / n), pivot); root.updateMatrixWorld(true);
    for (const v of vet) { rig.J[v.j].localToWorld(tip.set(0, v.j.startsWith('coTay') ? -.07 : -.04, v.j.startsWith('chan') ? .08 : 0)); v.pts.push(tip.clone()); }
  }
  for (const v of vet) v.l.geometry.setFromPoints(v.pts);
}

/* ---- camera xoay quanh ---- */
const orb = { th: .75, ph: 1.2, r: 4.2, c: new THREE.Vector3(0, .95, .35) };
const datCam = () => { camera.position.set(orb.c.x + orb.r * Math.sin(orb.ph) * Math.sin(orb.th), orb.c.y + orb.r * Math.cos(orb.ph), orb.c.z + orb.r * Math.sin(orb.ph) * Math.cos(orb.th)); camera.lookAt(orb.c); };
const ray = new THREE.Raycaster(), ptr = new Map(); let pinch0 = 0;
cv.addEventListener('pointerdown', (e) => {
  cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); return; }
  const r = cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
  const h = ray.intersectObjects(markers)[0]; if (h) chonKhop(h.object.userData.j);
});
cv.addEventListener('pointermove', (e) => {
  const p = ptr.get(e.pointerId); if (!p) return;
  if (ptr.size === 2) { ptr.set(e.pointerId, [e.clientX, e.clientY]); const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); orb.r = Math.max(1.5, Math.min(9, orb.r * pinch0 / d)); pinch0 = d; return; }
  orb.th -= (e.clientX - p[0]) * .008; orb.ph = Math.max(.25, Math.min(1.65, orb.ph - (e.clientY - p[1]) * .006)); ptr.set(e.pointerId, [e.clientX, e.clientY]);
});
const up = (e) => ptr.delete(e.pointerId); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', (e) => { e.preventDefault(); orb.r = Math.max(1.5, Math.min(9, orb.r * (1 + Math.sign(e.deltaY) * .1))); }, { passive: false });

/* ---- khung ---- */
const dai = () => Math.max(ch.moc.het, ch.khung[ch.khung.length - 1].t);
const khungTai = (tt) => ch.khung.find((k) => Math.abs(k.t - tt) < .004);
const doNow = () => { const P = layTuThe(ch, t), o = {}; for (const k in P) o[k] = k === 'goc' ? [+P.goc[0].toFixed(3), +P.goc[1].toFixed(3), Math.round(P.goc[2] * R2D)] : P[k].map((x) => Math.round(x * R2D)); return o; };
function layKhung() { // khung ở vạch, chưa có thì tạo (chép tư thế đang thấy)
  let k = khungTai(t); if (k) return k;
  const i = ch.khung.findIndex((x) => x.t > t), prev = ch.khung[(i < 0 ? ch.khung.length : i) - 1];
  k = { t: +t.toFixed(3), kieu: prev?.kieu, p: doNow() }; if (!k.kieu) delete k.kieu;
  ch.khung.splice(i < 0 ? ch.khung.length : i, 0, k); return k;
}
const sua = () => { dirty = true; luuNhap(); dsChieu(); };

/* ---- bảng khớp ---- */
$('joints').innerHTML = [...KHOP, ['goc', 'Trọng tâm (cả người)']].map(([j, n]) => `<button data-j="${j}">${n.replace(' (cả người trên + chân)', '').replace(' (cả người)', '')}</button>`).join('');
$('joints').onclick = (e) => { const j = e.target.dataset?.j; if (j) chonKhop(j); };
const TRUC_N = ['Gập', 'Xoay', 'Nghiêng'], GOC_N = [['Cao', -.6, .4, .01, 'm'], ['Tiến', -.6, .9, .01, 'm'], ['Ngả', -90, 90, 1, '°']];
function chonKhop(j) {
  sel = j; $('jName').textContent = '· ' + (j === 'goc' ? 'Trọng tâm' : TEN[j]);
  document.querySelectorAll('#joints button').forEach((b) => b.classList.toggle('on', b.dataset.j === j));
  markers.forEach((m) => (m.material = m.userData.j === j ? mkSel : mkMat));
  $('sliders').innerHTML = [0, 1, 2].map((a) => {
    const [n, lo, hi, st] = j === 'goc' ? GOC_N[a] : [TRUC_N[a], ...(TRUC[j][a] || [0, 0]), 1], off = j !== 'goc' && !TRUC[j][a];
    return `<div class="sl ${off ? 'off' : ''}"><span>${n}</span><input type="range" min="${lo}" max="${hi}" step="${st}" data-a="${a}"><input type="number" step="${st}" data-a="${a}"></div>`;
  }).join('');
  $('sliders').querySelectorAll('input').forEach((inp) => (inp.oninput = () => { const k = layKhung(), a = +inp.dataset.a, cur = doNow()[sel]; k.p[sel] = (k.p[sel] || cur).slice(); k.p[sel][a] = +inp.value; sua(); dongBo(); }));
  dongBo();
}
function dongBo() { // đưa giá trị đang thấy lên thanh trượt
  const v = doNow()[sel]; $('sliders').querySelectorAll('input').forEach((inp) => { if (document.activeElement !== inp) inp.value = v[+inp.dataset.a]; });
  const k = ch.khung.filter((x) => x.t <= t + .004).pop(); $('kKieu').value = k?.kieu || 'muot';
}
$('jReset').onclick = () => { const k = layKhung(); if (sel === 'goc') k.p.goc = [0, 0, 0]; else k.p[sel] = (THE_THU[sel] || [0, 0, 0]).slice(); sua(); dongBo(); };
$('kGuong').onclick = () => { const k = layKhung(); k.p = guong({ ...doNow(), ...k.p }, 'het'); sua(); dongBo(); toast('Đã đổi trái ↔ phải'); };
$('kChep').onclick = () => { const i = ch.khung.indexOf(layKhung()); if (i > 0) { ch.khung[i].p = clone({ ...doNowAt(ch.khung[i - 1].t) }); sua(); dongBo(); } };
const doNowAt = (tt) => { const s = t; t = tt; const o = doNow(); t = s; return o; };
$('kThem').onclick = () => { layKhung(); sua(); toast('Thêm khung ở ' + t.toFixed(2) + ' s'); };
$('kXoa').onclick = () => { const k = khungTai(t); if (!k) return toast('Đưa vạch tới đúng hình thoi để xoá'); if (ch.khung.length <= 2) return toast('Cần ít nhất 2 khung'); ch.khung.splice(ch.khung.indexOf(k), 1); sua(); };
$('kKieu').onchange = () => { const k = ch.khung.filter((x) => x.t <= t + .004).pop(); if (!k) return; if ($('kKieu').value === 'muot') delete k.kieu; else k.kieu = $('kKieu').value; sua(); };
const datMoc = (m) => { ch.moc[m] = +t.toFixed(3); if (ch.moc.vung > ch.moc.trung) ch.moc[m === 'vung' ? 'trung' : 'vung'] = ch.moc[m]; if (ch.moc.trung > ch.moc.het) ch.moc[m === 'het' ? 'trung' : 'het'] = ch.moc[m]; if (ch.moc.vung > ch.moc.trung) ch.moc.vung = ch.moc.trung; sua(); };
$('mVung').onclick = () => datMoc('vung'); $('mTrung').onclick = () => datMoc('trung'); $('mHet').onclick = () => datMoc('het');
$('ten').oninput = () => { ch.ten = $('ten').value; sua(); }; $('mon').onchange = () => { ch.mon = $('mon').value; sua(); };

/* ---- dòng thời gian ---- */
const tl = $('tlC'), tx = tl.getContext('2d'); let drag = null;
const X0 = 14, tX = (tt) => X0 + tt / (dai() * 1.08) * (tl.width - 2 * X0), Xt = (x) => Math.max(0, Math.min(dai() * 1.08, (x - X0) / (tl.width - 2 * X0) * dai() * 1.08));
function veTL() {
  const W = tl.width = tl.clientWidth * devicePixelRatio, H = tl.height = tl.clientHeight * devicePixelRatio, s = devicePixelRatio, m = ch.moc;
  tx.clearRect(0, 0, W, H);
  const band = (a, b, c) => { tx.fillStyle = c; tx.fillRect(tX(a), 18 * s, tX(b) - tX(a), H - 26 * s); };
  band(0, m.vung, '#c9a23a33'); band(m.vung, m.trung, '#e23a4255'); band(m.trung, m.het, '#8a879422');
  tx.fillStyle = '#9a96a3'; tx.font = `${10 * s}px system-ui`;
  for (let k = 0; k <= dai() * 1.08 + 1e-6; k += .05) { const x = tX(k); tx.fillRect(x, 12 * s, 1, k * 100 % 10 < .5 ? 6 * s : 3 * s); if (Math.round(k * 100) % 10 === 0) tx.fillText(k.toFixed(1), x + 2, 10 * s); }
  for (const [mk, c] of [['vung', '#c9a23a'], ['trung', '#e23a42'], ['het', '#cfcbd6']]) { const x = tX(m[mk]); tx.fillStyle = c; tx.fillRect(x - 1, 14 * s, 2, H - 18 * s); tx.beginPath(); tx.moveTo(x - 5 * s, 14 * s); tx.lineTo(x + 5 * s, 14 * s); tx.lineTo(x, 20 * s); tx.fill(); }
  const ky = H * .62;
  ch.khung.forEach((k, i) => {
    const x = tX(k.t); if (i < ch.khung.length - 1) { tx.strokeStyle = { bat: '#ff7a3a', giu: '#6a6672', thang: '#8ac8ff' }[k.kieu] || '#c9c4d2'; tx.lineWidth = 2 * s; tx.setLineDash(k.kieu === 'giu' ? [4 * s, 4 * s] : []); tx.beginPath(); tx.moveTo(x, ky); tx.lineTo(tX(ch.khung[i + 1].t), ky); tx.stroke(); tx.setLineDash([]); }
    const on = Math.abs(k.t - t) < .004; tx.fillStyle = on ? '#e23a42' : '#f2ede0'; tx.beginPath(); tx.moveTo(x, ky - 8 * s); tx.lineTo(x + 7 * s, ky); tx.lineTo(x, ky + 8 * s); tx.lineTo(x - 7 * s, ky); tx.fill();
  });
  const px = tX(t); tx.fillStyle = '#ff3b3b'; tx.fillRect(px - 1.5 * s, 0, 3 * s, H);
  $('tTxt').textContent = `${t.toFixed(3)} s / ${ch.moc.het.toFixed(2)} s · ${ch.khung.length} khung`;
}
tl.addEventListener('pointerdown', (e) => {
  tl.setPointerCapture(e.pointerId); playing = false; $('play').textContent = '▶';
  const r = tl.getBoundingClientRect(), x = (e.clientX - r.left) * devicePixelRatio, y = (e.clientY - r.top) / r.height, s = devicePixelRatio;
  const k = y > .4 && ch.khung.find((k) => Math.abs(tX(k.t) - x) < 9 * s);
  const mk = y < .3 && ['het', 'trung', 'vung'].find((m) => Math.abs(tX(ch.moc[m]) - x) < 7 * s);
  drag = k ? { k } : mk ? { mk } : { seek: 1 }; if (!k && !mk) t = Xt(x); if (k) t = k.t; dongBo();
});
tl.addEventListener('pointermove', (e) => {
  if (!drag) return; const r = tl.getBoundingClientRect(), x = (e.clientX - r.left) * devicePixelRatio, v = +Xt(x).toFixed(3);
  if (drag.seek) t = v;
  else if (drag.k) { const i = ch.khung.indexOf(drag.k), lo = i ? ch.khung[i - 1].t + .01 : 0, hi = i < ch.khung.length - 1 ? ch.khung[i + 1].t - .01 : 9; if (i) { drag.k.t = Math.max(lo, Math.min(hi, v)); t = drag.k.t; drag.moved = 1; } }
  else if (drag.mk) { const m = ch.moc, lim = { vung: [0, m.trung], trung: [m.vung, m.het], het: [m.trung, 9] }[drag.mk]; m[drag.mk] = Math.max(lim[0], Math.min(lim[1], v)); drag.moved = 1; }
  dongBo(); if (drag.moved) dirty = true;
});
tl.addEventListener('pointerup', () => { if (drag?.moved) sua(); drag = null; });
$('play').onclick = () => { playing = !playing; if (playing && t >= dai() - .001) t = 0; $('play').textContent = playing ? '❚❚' : '▶'; };
addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' && e.target.type !== 'range') return; if (e.code === 'Space') { e.preventDefault(); $('play').click(); } if (e.code === 'ArrowLeft') { t = Math.max(0, t - .01); dongBo(); } if (e.code === 'ArrowRight') { t = Math.min(dai(), t + .01); dongBo(); } });

/* ---- xuất ---- */
const so = (n) => String(+n.toFixed(3)).replace(/^(-?)0\./, '$1.');
function maFile() {
  const goc = (k) => THE_THU[k] || [0, 0, 0], line = (k) => {
    const p = Object.entries({ ...k.p }).filter(([j, v]) => j === 'goc' ? v.some((x) => Math.abs(x) > 1e-3) : v.some((x, i) => Math.round(x) !== goc(j)[i]));
    return `    { t: ${so(k.t)}${k.kieu ? `, kieu: '${k.kieu}'` : ''}, p: { ${p.map(([j, v]) => `${j}: [${v.map((x, i) => so(j === 'goc' && i < 2 ? x : Math.round(x))).join(', ')}]`).join(', ')} } },`;
  };
  return `// ${ch.ten} (${ch.mon}) – làm trong xưởng võ: xuong.html?chieu=${khoa}\n// Góc: độ, [gập, xoay, nghiêng]. goc: [cao m, tiến m, ngả độ]. Khớp bỏ trống = thế thủ.\nexport default {\n  ten: '${ch.ten.replace(/'/g, '’')}', mon: '${ch.mon}',${ch.giu ? ' giu: true,' : ''}\n  moc: { vung: ${so(ch.moc.vung)}, trung: ${so(ch.moc.trung)}, het: ${so(ch.moc.het)} },\n  khung: [\n${ch.khung.map(line).join('\n')}\n  ],\n};\n`;
}
$('luu').onclick = () => { luuNhap(); dsChieu(); toast('Đã lưu trên máy này (✎ = bản đang sửa)'); };
$('chep').onclick = async () => { const bad = soat(ch); try { await navigator.clipboard.writeText(maFile()); toast(bad.length ? 'Đã chép · cảnh báo: ' + bad[0] : 'Đã chép mã · gửi cho Claude để đưa vào game'); } catch { prompt('Chép mã này:', maFile()); } };
$('tai').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([maFile()], { type: 'text/javascript' })); a.download = khoa + '.js'; a.click(); };
$('thu').onclick = () => { store.set('xk_vo', { [khoa]: ch }); store.set('xk_vo_gan', { [$('gan').value]: khoa }); location.href = 'index.html?vo=thu'; };
$('moi').onclick = () => {
  const ten = prompt('Tên chiêu mới (vd: Đá lái):'); if (!ten) return;
  const k = ten.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'chieu-moi';
  drafts[k] = { ten, mon: 'Vovinam', moc: { vung: .15, trung: .25, het: .5 }, khung: [{ t: 0, p: {} }, { t: .5, p: {} }] }; store.set('xk_vo_nhap', drafts); moChieu(k);
};
$('chieu').onchange = () => moChieu($('chieu').value);
// gắn vào đòn (cho nút Thử trong trận)
$('thu').insertAdjacentHTML('beforebegin', `<select id="gan" title="Thử chiêu này cho đòn">${GAN.map(([m, n]) => `<option value="${m}">${n}</option>`).join('')}</select>`);
// bỏ bản sửa, về bản trong file
$('luu').insertAdjacentHTML('afterend', '<button id="bo" title="Bỏ bản đang sửa, về bản trong file">↶ Bỏ sửa</button>');
$('bo').onclick = () => { if (!drafts[khoa] || !confirm('Bỏ các chỗ đã sửa của chiêu này?')) return; delete drafts[khoa]; store.set('xk_vo_nhap', drafts); moChieu(FILE[khoa] ? khoa : Object.keys(FILE)[0]); };

$('nv').innerHTML = Object.entries(HEROES).map(([k, h]) => `<option value="${k}">${h.n}</option>`).join('');
$('nv').onchange = () => dungNguoi($('nv').value);

/* ---- chạy ---- */
dungNguoi('phong'); moChieu(khoa); chonKhop(sel);
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (playing) { t += dt * +$('toc').value; if (t > dai()) { if ($('lap').checked) t = 0; else { t = dai(); playing = false; $('play').textContent = '▶'; } } dongBo(); }
  const w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * renderer.getPixelRatio()) || cv.height !== Math.round(h * renderer.getPixelRatio())) { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  if (dirty) { veVet(); dirty = false; }
  datTuThe(rig, layTuThe(ch, t), pivot); datCam();
  const m = ch.moc, ph = t < m.vung ? ['Lấy đà', '#c9a23a'] : t < m.trung ? ['TRÚNG ĐÒN', '#e23a42'] : t <= m.het ? ['Thu về', '#6a6672'] : ['—', '#444'];
  $('hitTag').textContent = ph[0]; $('hitTag').style.background = ph[1];
  $('note').textContent = `${ch.ten} · ${ch.mon} · vạch ${t.toFixed(2)} s` + (khungTai(t) ? ' · đang ở khung (sửa trực tiếp)' : ' · sửa khớp sẽ tạo khung mới ở đây');
  veTL(); renderer.render(scene, camera); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__xh = { xuong: { get ch() { return ch; }, set t(v) { t = v; }, get t() { return t; }, maFile, chonKhop, orb, rig: () => rig } };
