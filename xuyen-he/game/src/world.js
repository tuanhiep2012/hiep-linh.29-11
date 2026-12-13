/* Sân đấu: bãi đất sau chợ – nền, tường rào, đồ vật để đẩy vào và bảng quảng cáo đá đổ được. */
import * as THREE from 'three';
import { ARENA } from './data.js';

const M = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function box(w, h, d, m, x, y, z, p) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; }

function groundTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#9a8566'; x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 260; i++) { x.fillStyle = ['#8a765a', '#a8936f', '#7e6c52', '#b09c78'][i % 4]; x.fillRect((i * 37) % 64, (i * 23 + (i >> 3) * 7) % 64, 2 + (i % 3), 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 8); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function signTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d');
  x.fillStyle = '#c9a23a'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#141218'; x.fillRect(6, 6, 244, 84);
  x.fillStyle = '#c9a23a'; x.font = 'bold 34px sans-serif'; x.textAlign = 'center'; x.fillText('ĐẤT VÀNG', 128, 46);
  x.font = 'bold 18px sans-serif'; x.fillStyle = '#f2ede0'; x.fillText('SẮP KHỞI CÔNG', 128, 74);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildWorld(scene) {
  const W = ARENA.w / 2, D = ARENA.d / 2;
  const solids = [];      // vật cứng: {x,z,hw,hd} – đẩy vào bị x1.5 sát thương + ngã 2 giây
  const props = [];       // vật đá đổ được
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.w + 30, ARENA.d + 30), new THREE.MeshStandardMaterial({ map: groundTex(), roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // tường rào tôn + gạch quanh bãi
  const brick = M('#8a5a40'), ton = M('#6a7a80', .6), tonD = M('#55636a', .6);
  // tường xa: gạch + tôn; tường gần camera chỉ là bờ gạch thấp để không che người
  box(ARENA.w + 1, 1.6, .4, brick, 0, .8, -(D + .2), scene);
  for (let i = -W; i < W; i += 2) box(1.9, 1.2, .08, (i / 2) % 2 ? ton : tonD, i + 1, 2.2, -(D + .2), scene);
  box(ARENA.w + 1, .45, .4, brick, 0, .22, D + .2, scene);
  for (const s of [-1, 1]) {
    box(.4, 1.6, ARENA.d + 1, brick, s * (W + .2), .8, 0, scene);
  }
  // dãy ki-ốt phe mình (bên trái) – dân đứng giữ ở đây
  const kiot = new THREE.Group(); kiot.position.set(-W + 2, 0, 0); scene.add(kiot);
  const awn = [M('#c8141d'), M('#f2ede0'), M('#2f6e9e')];
  for (let i = 0; i < 3; i++) { box(2.4, 2.4, 2.6, M('#b8a88a'), -.4, 1.2, -5 + i * 5, kiot); box(.2, .1, 2.8, awn[i], .9, 2.6, -5 + i * 5, kiot).scale.set(8, 1, 1); }

  // vật cứng để đẩy địch vào
  const drum = M('#3a5a8a', .5), drumR = M('#8a3a2a', .5), cem = M('#cfc8bb'), wood = M('#8a6a4a');
  const addSolid = (o, hw, hd) => { solids.push({ x: o.position.x, z: o.position.z, hw, hd, o }); return o; };
  const drumAt = (x, z, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 1.1, 10), m); o.position.set(x, .55, z); scene.add(o); addSolid(o, .42, .42); };
  drumAt(4, -6, drum); drumAt(4.9, -6.3, drumR); drumAt(-3, 7, drum); drumAt(9, 5, drumR); drumAt(9.6, 5.7, drum);
  // chồng bao xi măng, cột điện
  addSolid(box(2.2, .9, 1.2, cem, -6, .45, -7, scene), 1.1, .6);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.18, .22, 7, 8), M('#9a968e')); pole.position.set(2, 3.5, 7.5); scene.add(pole); addSolid(pole, .25, .25);
  box(1.6, .1, .1, M('#6a665e'), 2, 6.6, 7.5, scene);
  addSolid(box(1.2, 1, 1.2, wood, 11, .5, -8, scene), .6, .6);

  // bảng quảng cáo Đất Vàng trên giàn – đá vào chân giàn để đổ về phía trước
  const mkSign = (x, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const piv = new THREE.Group(); g.add(piv);
    const leg = M('#5a5048', .5);
    for (const s of [-1, 1]) box(.12, 3.2, .12, leg, s * 1.3, 1.6, 0, piv);
    box(2.9, .1, .1, leg, 0, 1.1, 0, piv);
    const face = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, .08), [M('#141218'), M('#141218'), M('#141218'), M('#141218'), new THREE.MeshStandardMaterial({ map: signTex(), roughness: .7 }), M('#2a2a2e')]);
    face.position.set(0, 2.8, 0); piv.add(face);
    const p = { g, piv, x, z, ry, fallen: 0, t: 0, dir: 1, hit: false };
    props.push(p); return p;
  };
  mkSign(-1, -9.5, 0); mkSign(6, 1.5, Math.PI / 2); mkSign(-8, 4.5, 0);

  // đèn: nắng chiều
  scene.add(new THREE.HemisphereLight('#fff2dc', '#6a5a48', 1.3));
  const sun = new THREE.DirectionalLight('#ffe2b8', 2.2); sun.position.set(-10, 18, 8); scene.add(sun);
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 16, bottom: -16, far: 50 });
  scene.background = new THREE.Color('#e8c89a'); scene.fog = new THREE.Fog('#e8c89a', 30, 60);
  return { solids, props, sun, W, D };
}
