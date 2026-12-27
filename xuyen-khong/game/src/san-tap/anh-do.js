/* Ảnh vật phẩm cho túi đồ: chụp từ chính mô hình 3D của game (vũ khí LAM_VK, giáp mặc lên người Phong, vật phẩm / vật liệu dựng nhỏ)
   + Phong 3D xoay được ở trang Trang bị (thử đồ trước khi đeo). Ảnh lưu đệm theo khoá. */
import * as THREE from 'three';
import { LAM_VK, boDo, GIONG } from '../trang-phuc.js';
import { datTuThe } from '../vo/rig.js';
import { bamCan } from '../trang-phuc.js';
import { tm } from './the-gioi.js';
import { dungHinh, tuTheDung } from './quan.js';

let LOOK_PHONG = null;
export const datLookPhong = (l) => { LOOK_PHONG = l; };   // chars-data không phải ES module: san-tap.js đưa vào
const CO = 160;   // cỡ ảnh (px)
let R = null;
const CACHE = new Map();
function rd() {
  if (!R) { R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(CO, CO, false); R.outputColorSpace = THREE.SRGBColorSpace; }
  return R;
}
function anhSang(s) {
  s.add(new THREE.HemisphereLight('#fff4dc', '#4a3426', 1.7));
  const d = new THREE.DirectionalLight('#ffffff', 2.4); d.position.set(2, 3, 4); s.add(d);
  const d2 = new THREE.DirectionalLight('#ffd9a0', .8); d2.position.set(-3, 1, -2); s.add(d2);
}
/* chụp một vật: tự khung theo hộp bao (hoặc khung cho sẵn) */
function chup(obj, khung) {
  const s = new THREE.Scene(); anhSang(s); s.add(obj); obj.updateMatrixWorld(true);
  let c, r;
  if (khung) { c = new THREE.Vector3(...khung.c); r = khung.r; }
  else { const b = new THREE.Box3().setFromObject(obj), z = b.getSize(new THREE.Vector3()); c = b.getCenter(new THREE.Vector3()); r = Math.max(z.x, z.y) / 2 * 1.12; }
  const cam = new THREE.OrthographicCamera(-r, r, r, -r, .01, 50); cam.position.set(c.x, c.y, c.z + 10); cam.lookAt(c);
  const g = rd(); g.setClearColor(0x000000, 0); g.clear(); g.render(s, cam);
  const url = g.domElement.toDataURL('image/png');
  obj.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); } });
  return url;
}

/* ---------- vũ khí ---------- */
function vuKhi(vk) {
  const g = new THREE.Group(), lam = (fn, ...a) => { const w = new THREE.Group(); LAM_VK[fn](w, ...a); return w; };
  if (vk === 'khienDao') { const d = lam('daoNgan'); d.position.set(.12, 0, -.05); const k = lam('khien'); k.rotation.y = Math.PI / 2; k.position.set(-.08, 0, .3); g.add(d, k); }
  else if (vk === 'khienDai') { g.add(lam('giao')); const k = lam('khien', true); k.rotation.y = Math.PI / 2; k.position.set(-.1, 0, .9); g.add(k); }
  else if (LAM_VK[vk]) g.add(lam(vk));
  const o = new THREE.Group(); g.rotation.x = -Math.PI / 2; o.add(g); o.rotation.set(.25, .35, -Math.PI / 4);   // nằm chéo, nghiêng chút cho thấy khối
  return o;
}

/* ---------- người mặc đồ (giáp) ---------- */
function doPhong({ vk = 'khong', lung = null, giapMac = null }) {
  const D = boDo('danBinh', { ...GIONG[0].do, vk, ...(giapMac ? { giap: giapMac, mauGiap: '#5a3420' } : {}) });
  const h = dungHinh({ look: LOOK_PHONG, D, lung });
  datTuThe(h.rig, tuTheDung(vk), null); bamCan(h.rig);
  return h;
}

/* ---------- vật phẩm, vật liệu: mô hình nhỏ ---------- */
const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
const VAT = {
  caoLa(g) { add(g, new THREE.CylinderGeometry(.32, .36, .42, 10), tm('#8a5a34')); add(g, new THREE.CylinderGeometry(.34, .34, .06, 10), tm('#5a3420'), 0, .24); const l = add(g, new THREE.ConeGeometry(.3, .5, 5).scale(1, 1, .25), tm('#5e8a3a'), .05, .48, 0); l.rotation.z = -.4; add(g, new THREE.TorusGeometry(.33, .025, 4, 12).rotateX(Math.PI / 2), tm('#c8a060'), 0, .1); },
  comNam(g) { const l = add(g, new THREE.CylinderGeometry(.55, .55, .03, 8), tm('#5e8a3a')); l.scale.z = .7; add(g, new THREE.IcosahedronGeometry(.34, 1).scale(1, .9, .85), tm('#f4efe2'), 0, .3); add(g, new THREE.BoxGeometry(.2, .14, .01), tm('#2a3a24'), 0, .28, .3); },
  ruou(g) { const m = tm('#c9a35c'); add(g, new THREE.SphereGeometry(.34, 10, 8), m); add(g, new THREE.SphereGeometry(.22, 10, 8), m, 0, .44); add(g, new THREE.CylinderGeometry(.06, .07, .16, 6), m, 0, .66); add(g, new THREE.CylinderGeometry(.05, .05, .08, 6), tm('#5a3420'), 0, .78); add(g, new THREE.TorusGeometry(.2, .02, 4, 10).rotateX(Math.PI / 2), tm('#b23a2c'), 0, .26); },
  sat(g) { const m = tm('#5d6266'); add(g, new THREE.BoxGeometry(.7, .16, .3), m, 0, 0, 0); add(g, new THREE.BoxGeometry(.7, .16, .3), m, .1, .17, .02).rotation.y = .3; add(g, new THREE.BoxGeometry(.55, .04, .2), tm('#8a9094'), .1, .27, .02).rotation.y = .3; },
  da(g) { const s = add(g, new THREE.CircleGeometry(.5, 7), tm('#6e7f86', { side: THREE.DoubleSide })); s.scale.set(1, .7, 1); for (let i = 0; i < 9; i++) add(g, new THREE.SphereGeometry(.03, 4, 3), tm('#d8dfe0'), Math.cos(i * 2.4) * .3, Math.sin(i * 2.4) * .2, .02); },
  lim(g) { const c = add(g, new THREE.CylinderGeometry(.24, .26, .9, 9), tm('#6b2f1e')); c.rotation.z = Math.PI / 2; const t = add(g, new THREE.CircleGeometry(.24, 9), tm('#b5643e'), .451, 0, 0); t.rotation.y = Math.PI / 2; add(g, new THREE.TorusGeometry(.13, .012, 3, 10), tm('#7a3a22'), .455, 0, 0).rotation.y = Math.PI / 2; },
  sung(g) { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector3(Math.sin(t * 1.6) * .5, t * .6, 0)); } const cv = new THREE.CatmullRomCurve3(pts); const tb = new THREE.TubeGeometry(cv, 12, .1, 6); const p = tb.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .6; const k = 1 - y * .85; p.setX(i, Math.sin(y * 1.6) * .5 + (p.getX(i) - Math.sin(y * 1.6) * .5) * k); p.setZ(i, p.getZ(i) * k); } add(g, tb, tm('#e8dcc0')); },
};
function vat(k) { const g = new THREE.Group(); VAT[k]?.(g); const o = new THREE.Group(); o.add(g); o.rotation.set(.45, -.5, 0); return o; }

/* ---------- ảnh theo khoá ---------- */
export function anhVK(vk) { const k = 'vk:' + vk; if (!CACHE.has(k)) CACHE.set(k, chup(vuKhi(vk))); return CACHE.get(k); }
export function anhGiap(giapMac) {
  const k = 'giap:' + (giapMac || 'vai'); if (CACHE.has(k)) return CACHE.get(k);
  const h = doPhong({ giapMac }), g = new THREE.Group(); g.add(h.rig.g);
  CACHE.set(k, chup(g, { c: [0, 1.18, 0], r: .52 })); return CACHE.get(k);
}
export function anhVat(k) { const kk = 'vat:' + k; if (!CACHE.has(kk)) CACHE.set(kk, chup(vat(k))); return CACHE.get(kk); }

/* ---------- Phong 3D ở trang Trang bị ---------- */
export class Bup {
  constructor() {
    this.cv = document.createElement('canvas'); this.cv.className = 'bup';
    this.r = new THREE.WebGLRenderer({ canvas: this.cv, antialias: true, alpha: true }); this.r.setPixelRatio(Math.min(2, devicePixelRatio)); this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.s = new THREE.Scene(); anhSang(this.s);
    const de = new THREE.Mesh(new THREE.CylinderGeometry(.62, .7, .08, 24), tm('#5a3420')); de.position.y = -.04; this.s.add(de);
    this.cam = new THREE.PerspectiveCamera(30, 1, .1, 20); this.cam.position.set(0, 1.35, 5.6); this.cam.lookAt(0, .95, 0);
    this.goc = .5; this.quay = 0; this.g = null; this.key = '';
    let keo = null;
    this.cv.addEventListener('pointerdown', (e) => { keo = e.clientX; this.cv.setPointerCapture(e.pointerId); });
    this.cv.addEventListener('pointermove', (e) => { if (keo !== null) { this.goc += (e.clientX - keo) * .012; keo = e.clientX; this.quay = 2; } });
    this.cv.addEventListener('pointerup', () => { keo = null; });
    const loop = () => { if (!this.cv.isConnected) { this.chay = false; return; } this.ve(); requestAnimationFrame(loop); };
    this.batDau = () => { if (!this.chay) { this.chay = true; requestAnimationFrame(loop); } };
  }
  mac(o) {   // o = { vk, lung, giapMac }
    const key = JSON.stringify(o); if (key === this.key) return; this.key = key;
    if (this.g) { this.s.remove(this.g); this.g.traverse((x) => { if (x.isMesh) x.geometry.dispose(); }); }
    const h = doPhong(o); this.g = new THREE.Group(); this.g.add(h.rig.g); this.s.add(this.g);
  }
  ve() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return;
    if (this.cv.width !== Math.round(w * this.r.getPixelRatio())) { this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
    if (this.quay > 0) this.quay -= 1 / 60; else this.goc += .004;
    if (this.g) this.g.rotation.y = this.goc;
    this.r.render(this.s, this.cam);
  }
}
