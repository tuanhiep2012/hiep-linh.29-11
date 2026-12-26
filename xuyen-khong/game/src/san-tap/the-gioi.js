/* Sân tập – cảnh bãi tập Vạn Kiếp: bãi cát dốc xuống sông, bùn, bãi cọc, bến gỗ, nước lên xuống theo con nước.
   Toạ độ: sông ở phía −Z, bãi cao dần về +Z. Mặt đất nen(x, z); mực nước NUOC.y (thay đổi theo bài). */
import * as THREE from 'three';

export const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.shadowMap.enabled = true; renderer.outputColorSpace = THREE.SRGBColorSpace;
export const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 220);
scene.background = new THREE.Color('#d8c49a'); scene.fog = new THREE.Fog('#d8c49a', 30, 95);
const hemi = new THREE.HemisphereLight('#fff4dc', '#7a6a50', 1.25), sun = new THREE.DirectionalLight('#ffe2b0', 1.7);
sun.position.set(-10, 18, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
scene.add(hemi, sun, sun.target);
export function theoMat(p) { sun.position.set(p.x - 10, 18, p.z + 8); sun.target.position.set(p.x, 0, p.z); }

const GRAD = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat); GRAD.magFilter = GRAD.minFilter = THREE.NearestFilter; GRAD.needsUpdate = true;
export const tm = (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: GRAD, ...o });
export const mesh = (g, m, x = 0, y = 0, z = 0, p = scene) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };

export const BIEN = { x0: -16, x1: 16, z0: -9.5, z1: 15 };
export const nen = (x, z) => -2 + 2.35 * THREE.MathUtils.smoothstep(z, -12, 3) + Math.sin(x * .6) * .05 + Math.cos(z * 1.1 + x * .3) * .04;
export const laBun = (x, z) => z > -6.2 && z < -3.4;   // dải bùn cố định
export const NUOC = { y: -1.3, RONG: -1.3, LON: 0.02 };   // ròng → lớn
/* độ sâu và hệ số tốc độ tại một điểm */
export function diaHinh(x, z) {
  const d = NUOC.y - nen(x, z);
  let toc = 1; if (d > .2) toc = .7; else if (laBun(x, z)) toc = .6;
  return { sau: d, toc, chan: d > .85 };
}

{ // bãi cát + bùn (màu theo đỉnh)
  const g = new THREE.PlaneGeometry(80, 60, 80, 60).rotateX(-Math.PI / 2), p = g.attributes.position, col = [];
  const cat = new THREE.Color('#c2a372'), bun = new THREE.Color('#6e5536'), day = new THREE.Color('#5a4a34'), co = new THREE.Color('#8a9a5c');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i) + 3; p.setZ(i, z); const y = nen(x, z); p.setY(i, y);
    const c = (laBun(x, z) ? bun : y < -1.2 ? day : z > 9 ? cat.clone().lerp(co, Math.min(1, (z - 9) / 6)) : cat).clone();
    c.offsetHSL(0, 0, Math.sin(x * 3.1 + z * 2.3) * .03); col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  mesh(g, tm('#fff', { vertexColors: true })).castShadow = false;
}
// nước
const nuocG = new THREE.PlaneGeometry(90, 60, 40, 28).rotateX(-Math.PI / 2);
export const matNuoc = mesh(nuocG, tm('#5e7f69', { transparent: true, opacity: .8 }), 0, NUOC.y, -14);
matNuoc.castShadow = false;
const N0 = Float32Array.from(nuocG.attributes.position.array);
export function songNuoc(t) {
  matNuoc.position.y = NUOC.y;
  const p = nuocG.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, N0[i * 3 + 1] + Math.sin(N0[i * 3] * .7 + t * 1.5) * .035 + Math.cos(N0[i * 3 + 2] * .9 + t * 1.1) * .035);
  p.needsUpdate = true;
}
// bãi cọc ngoài sông (lộ khi nước ròng)
const mCoc = tm('#3a2417'), mReu = tm('#5b6b3a');
for (let r = 0; r < 3; r++) for (let i = -14; i <= 14; i++) {
  const x = i * 1.1 + (r % 2) * .55 + Math.sin(i * 7 + r) * .2, z = -9.8 - r * 1.1, bot = nen(x, z) - .3, top = -1.05 + Math.sin(i * 3.1 + r) * .12;
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(-.35 + Math.sin(i + r) * .1, 0, Math.cos(i * 2 + r) * .1); scene.add(g);
  mesh(new THREE.CylinderGeometry(.07, .1, top - bot, 5), mCoc, 0, (top + bot) / 2, 0, g);
  mesh(new THREE.ConeGeometry(.07, .2, 5), mCoc, 0, top + .1, 0, g);
  mesh(new THREE.CylinderGeometry(.105, .105, .14, 5), mReu, 0, NUOC.LON - .05, 0, g);
}
// bến gỗ: sàn trên bãi + cầu tàu ra sông
const mGo = tm('#7a5434'), mGoS = tm('#4a3020');
export const BEN = new THREE.Vector3(0, 0, 1.2);
for (let k = 0; k < 12; k++) mesh(new THREE.BoxGeometry(5, .08, .34), k % 2 ? mGo : mGoS, 0, nen(0, -.8 + k * .36) + .04, -.8 + k * .36).rotation.x = -.05;
for (let k = 0; k < 16; k++) { const z = -1.2 - k * .4; mesh(new THREE.BoxGeometry(1.6, .07, .36), k % 2 ? mGo : mGoS, 0, .25, z); }
for (let k = 0; k < 5; k++) for (const x of [-.75, .75]) { const z = -1.4 - k * 1.5; mesh(new THREE.CylinderGeometry(.07, .07, 2.6, 5), mGoS, x, .25 - 1.3, z); }
// cột đo nước có vạch rêu ở mức nước lớn
{ const g = new THREE.Group(); g.position.set(2.2, 0, -2.2); scene.add(g);
  mesh(new THREE.CylinderGeometry(.09, .11, 3.2, 6), mCoc, 0, -.9, 0, g); mesh(new THREE.CylinderGeometry(.12, .12, .16, 6), mReu, 0, NUOC.LON, 0, g);
  mesh(new THREE.ConeGeometry(.1, .25, 6), mCoc, 0, .82, 0, g); }
// lều, giá vũ khí, cờ doanh trại phía sau
const mVai = tm('#b9a35c'), mSon = tm('#b23a2c');
for (const [x, z, s] of [[-9, 12, 1], [-5, 13.5, 1.2], [8, 12.5, 1.1]]) {
  const g = new THREE.Group(); g.position.set(x, nen(x, z), z); g.scale.setScalar(s); g.rotation.y = x * .1; scene.add(g);
  mesh(new THREE.ConeGeometry(1.8, 1.8, 4), mVai, 0, .9, 0, g).rotation.y = Math.PI / 4; mesh(new THREE.BoxGeometry(.6, .9, .05), mGoS, 0, .45, 1.25, g);
}
for (const [x, z] of [[4, 9], [-3, 9.5]]) {
  const g = new THREE.Group(); g.position.set(x, nen(x, z), z); scene.add(g);
  mesh(new THREE.BoxGeometry(1.6, .08, .08), mGo, 0, 1.1, 0, g); for (const s of [-.75, .75]) mesh(new THREE.BoxGeometry(.08, 1.2, .08), mGo, s, .6, 0, g);
  for (let i = 0; i < 5; i++) mesh(new THREE.CylinderGeometry(.02, .02, 2, 4), mGoS, -.6 + i * .3, 1, .05, g).rotation.x = .12;
}
export const coTrai = [];
for (const [x, z] of [[-12, 10], [12, 10], [0, 14]]) {
  const h = 4.5; mesh(new THREE.CylinderGeometry(.06, .07, h, 5), mGoS, x, nen(x, z) + h / 2, z);
  const c = mesh(new THREE.PlaneGeometry(1.4, .9, 8, 1), tm('#b23a2c', { side: THREE.DoubleSide }), x + .7, nen(x, z) + h - .5, z); coTrai.push(c);
}
// núi xa
for (let i = 0; i < 14; i++) {
  const a = -1.9 + i * .27, r = 62 + (i % 3) * 8, x = Math.sin(a) * r, z = -Math.cos(a) * r + 8;
  mesh(new THREE.ConeGeometry(8 + (i % 4) * 3, 10 + (i % 5) * 4, 5), tm(['#5e7f69', '#8fae95', '#7d7f78'][i % 3]), x, -2, z).castShadow = false;
}
export function coBay(t) {
  for (const c of coTrai) { const q = c.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) + .7; q.setZ(i, Math.sin(x * 4 - t * 5) * .08 * x); } q.needsUpdate = true; }
}

/* thuyền giặc low-poly */
export function lamThuyen() {
  const g = new THREE.Group(), m = tm('#4a3020'), md = tm('#2e1e14');
  mesh(new THREE.BoxGeometry(1.8, .5, 5.2), m, 0, .1, 0, g);
  mesh(new THREE.ConeGeometry(.9, 1.2, 4).rotateX(Math.PI / 2).rotateZ(Math.PI / 4).scale(1, .55, 1), m, 0, .1, 3.15, g);
  mesh(new THREE.BoxGeometry(1.9, .08, 5.3), md, 0, .38, 0, g);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const o = mesh(new THREE.CylinderGeometry(.025, .025, 2, 4), md, s * 1.2, .2, -1.6 + i * 1.1, g); o.rotation.z = s * 1.1; }
  mesh(new THREE.CylinderGeometry(.05, .05, 3.2, 5), md, 0, 1.9, -.4, g);
  mesh(new THREE.PlaneGeometry(1.6, 1.4), tm('#6b5a44', { side: THREE.DoubleSide }), 0, 2.4, -.35, g).rotation.y = Math.PI / 2;
  return g;
}

/* mốc trên đất: vòng tròn + cờ nhỏ */
export function lamMoc(color = '#d0a540') {
  const g = new THREE.Group();
  const r = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.65, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .7, depthWrite: false })); r.position.y = .06; g.add(r);
  mesh(new THREE.CylinderGeometry(.03, .03, 1.6, 4), mGoS, 0, .8, 0, g);
  mesh(new THREE.PlaneGeometry(.5, .35), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }), .25, 1.45, 0, g);
  g.visible = false; scene.add(g);
  return { g, dat(x, z) { g.position.set(x, nen(x, z), z); g.visible = true; }, an() { g.visible = false; } };
}
