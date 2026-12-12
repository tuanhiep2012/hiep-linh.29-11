/* Bộ dựng nhân vật voxel (khung Bá Vương + hệ số cao/ngang). Dùng chung cho trang hồ sơ và trang thử đồ hoạ. */
import * as THREE from 'three';
const mats = {};
let mat = (c) => mats[c] ??= new THREE.MeshLambertMaterial({ color: new THREE.Color(c) });
export function setVoxelMaterial(fn) { mat = fn; }
const geo = new THREE.BoxGeometry(1, 1, 1);
function box(w, h, d, c, x, y, z, p) { const m = new THREE.Mesh(geo, mat(c)); m.scale.set(w, h, d); m.position.set(x, y, z); m.castShadow = true; p.add(m); return m; }
const dk = (c, k = .82) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

// Khung người Bá Vương (makeChar) + hệ số cao h, ngang w + kiểu tóc + phụ kiện
export function buildVoxel(L) {
  const g = new THREE.Group(), h = L.h, w = L.w;
  const acc = Object.fromEntries(L.acc.map((a) => { const [k, c] = a.split(':'); return [k, c || true]; }));
  const legLen = .83 * h, bodyH = .8 * (1 + (h - 1) * .6), bw = .72 * w, bd = .42 * (acc.belly ? 1.25 : 1) * (1 + (w - 1) * .5);
  const body = new THREE.Group(); body.position.y = legLen + .12; g.add(body);
  const topC = L.topT === 'vest' || L.topT === 'coat' || L.topT === 'jacket' ? (L.jk || L.top) : L.top;
  // thân
  box(bw, bodyH, bd, L.top, 0, bodyH / 2, 0, body);
  if (acc.belly) box(bw * .8, bodyH * .45, .12, L.top, 0, bodyH * .3, bd / 2 + .04, body);
  if (L.topT === 'jacket' || L.topT === 'coat' || L.topT === 'vest') for (const s of [-1, 1]) box(bw * .34, bodyH + .02, bd + .02, L.jk, s * bw * .34, bodyH / 2, 0, body);
  if (L.topT === 'shirt' || L.topT === 'coat') { box(bw * .7, .07, bd + .02, dk(L.top, .9), 0, bodyH - .03, 0, body); for (const y of [.62, .44, .26]) box(.04, .04, .01, '#dddddd', 0, y * bodyH / .8, bd / 2 + .006, body); }
  if (L.topT === 'ao') box(bw * .14, bodyH * .9, .01, dk(L.top, .75), bw * .18, bodyH * .5, bd / 2 + .006, body);
  if (L.topT === 'tank') for (const s of [-1, 1]) box(.16, .3, bd + .01, L.skin, s * (bw / 2 - .08), bodyH - .15, 0, body);
  box(bw + .02, .08, bd + .02, L.skirt ? L.pants : '#2a2018', 0, .04, 0, body);
  if (L.skirt) box(bw + .1, .55, bd + .12, L.pants, 0, -.26, 0, body);
  // đầu
  const head = new THREE.Group(); head.position.y = bodyH + .05; body.add(head);
  box(.46, .46, .46, L.skin, 0, .23, 0, head);
  for (const s of [-1, 1]) { box(.12, .09, .01, '#f4f0e8', s * .11, .26, .232, head); box(.07, .07, .02, '#111111', s * .11, .26, .236, head); box(.14, .035, .02, L.hair === '#e0e0e0' || L.hair === '#d8d8d8' ? '#9a9a9a' : L.hair, s * .11, .345, .237, head); }
  box(.13, .03, .02, '#6a2422', 0, .1, .236, head);
  const H = L.hair, hs = L.hs;
  if (hs !== 'bald') { box(.5, hs === 'buzz' ? .07 : .16, .5, H, 0, hs === 'buzz' ? .48 : .5, -.02, head); box(.5, hs === 'buzz' ? .2 : .3, .12, H, 0, .35, -.21, head); }
  else { for (const s of [-1, 1]) box(.06, .14, .3, H, s * .24, .3, -.06, head); }
  if (hs === 'spiky') for (const [x, z] of [[-.15, .05], [0, .1], [.15, .03], [-.08, -.12], [.1, -.14]]) box(.1, .14, .1, H, x, .64, z, head);
  if (hs === 'long') { box(.5, .72, .14, H, 0, .04, -.24, head); for (const s of [-1, 1]) box(.06, .5, .3, H, s * .25, .2, -.1, head); }
  if (hs === 'pony') { box(.14, .14, .14, H, 0, .48, -.3, head); box(.12, .42, .12, H, 0, .2, -.34, head); }
  if (hs === 'bun') box(.2, .18, .2, H, 0, .66, -.08, head);
  if (hs === 'side') box(.3, .06, .5, H, -.1, .6, -.02, head);
  if (hs === 'curly') for (const [x, z] of [[-.18, .12], [.18, .12], [-.2, -.12], [.2, -.12], [0, .16], [0, -.18]]) box(.16, .14, .16, H, x, .58, z, head);
  if (hs === 'short') box(.5, .08, .08, H, 0, .44, .22, head);
  // phụ kiện đầu
  if (acc.glasses) { box(.46, .04, .03, '#111111', 0, .3, .25, head); for (const s of [-1, 1]) { box(.17, .12, .02, '#1a1a1a', s * .11, .27, .246, head); box(.13, .08, .01, '#cfe4ee', s * .11, .27, .257, head); box(.05, .05, .012, '#111111', s * .11, .26, .262, head); } }
  if (acc.goggles) { box(.52, .06, .52, '#3a3a3a', 0, .44, 0, head); for (const s of [-1, 1]) box(.15, .1, .03, '#7ad0e0', s * .11, .46, .26, head); }
  if (acc.band) box(.52, .08, .52, acc.band, 0, .42, 0, head);
  if (acc.cap) { box(.52, .14, .52, acc.cap, 0, .54, -.01, head); box(.44, .04, .24, acc.cap, 0, .48, .33, head); }
  if (acc.helmet && L.topT !== 'jacket') { box(.56, .18, .56, acc.helmet, 0, .56, 0, head); box(.6, .04, .6, acc.helmet, 0, .47, 0, head); }
  if (acc.nonla) { const n = new THREE.Mesh(new THREE.ConeGeometry(.42, .26, 12), mat('#e8d49a')); n.castShadow = true; n.position.set(0, .2, -.38); n.rotation.x = -1.2; head.add(n); }
  if (acc.beard) box(.42, .16, .06, H === '#111111' ? '#1a1a1a' : dk(H, .9), 0, .06, .23, head);
  if (acc.mustache) box(.22, .04, .03, '#2a2a2a', 0, .14, .24, head);
  if (acc.scar) box(.03, .14, .01, '#a0504a', .17, .3, .233, head);
  // phụ kiện thân
  if (acc.scarf) { box(bw * .7, .12, bd + .06, acc.scarf, 0, bodyH - .02, 0, body); box(.12, .3, .05, acc.scarf, .12, bodyH - .2, bd / 2 + .03, body); }
  if (acc.towel) { box(.18, .06, bd + .06, acc.towel, -bw * .32, bodyH, 0, body); box(.18, .34, .04, acc.towel, -bw * .32, bodyH - .18, bd / 2 + .03, body); }
  if (acc.tie) { box(.11, .09, .03, acc.tie, 0, bodyH - .06, bd / 2 + .01, body); box(.09, .36, .02, acc.tie, 0, bodyH - .3, bd / 2 + .01, body); }
  if (acc.chain) box(bw * .45, .04, .01, '#d8c060', 0, bodyH - .14, bd / 2 + .006, body);
  if (acc.apron) box(bw * .8, bodyH * .85, .02, acc.apron, 0, bodyH * .42, bd / 2 + .012, body);
  if (acc.badge) box(.1, .08, .01, '#f0d060', -bw * .25, bodyH * .72, bd / 2 + .008, body);
  if (acc.bag) { box(.06, bodyH * 1.1, .02, dk(acc.bag), 0, bodyH * .5, bd / 2 + .02, body).rotation.z = .7; box(.22, .26, .1, acc.bag, bw / 2 + .02, .12, .05, body); }
  if (acc.cam) { box(.06, .3, .02, '#1a1a1a', -.08, bodyH - .15, bd / 2 + .02, body); box(.22, .15, .12, '#222222', 0, bodyH * .5, bd / 2 + .08, body); const l = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .08, 10), mat('#555555')); l.rotation.x = Math.PI / 2; l.position.set(0, bodyH * .5, bd / 2 + .17); body.add(l); }
  if (acc.helmet && L.topT === 'jacket') box(.36, .34, .36, acc.helmet, bw / 2 + .26, .1, .12, body); // mũ cầm tay (Long)
  // tay chân
  const limb = (x, y, len, lw, col, end, endCol, par) => { const p = new THREE.Group(); p.position.set(x, y, 0); par.add(p); box(lw, len, lw, col, 0, -len / 2, 0, p); box(lw + .02, end, lw + .04, endCol, 0, -len - end / 2 + .02, end === .14 ? .05 : 0, p); return p; };
  const sleeve = ['tank'].includes(L.topT) ? L.skin : (L.topT === 'vest' ? L.top : topC);
  const aw = .2 * (1 + (w - 1) * .7), ay = bodyH - .02;
  const armL = limb(-(bw / 2 + aw / 2 + .02), ay, .6 * (1 + (h - 1) * .5), aw, sleeve, .16, L.skin, body);
  const armR = limb(bw / 2 + aw / 2 + .02, ay, .6 * (1 + (h - 1) * .5), aw, sleeve, .16, L.skin, body);
  if (L.topT === 'tee' || L.topT === 'ao') for (const a of [armL, armR]) box(aw + .005, .32, aw + .005, L.topT === 'tee' ? L.top : L.top, 0, -.16, 0, a);
  if (L.topT === 'tee') for (const a of [armL, armR]) a.children[0].material = mat(L.skin);
  if (acc.wrist) for (const a of [armL, armR]) box(aw + .04, .09, aw + .04, acc.wrist, 0, -.5, 0, a);
  if (acc.watch) box(aw + .04, .07, aw + .04, '#c9a23a', 0, -.5, 0, armL);
  const lg = .26 * (1 + (w - 1) * .6), lx = bw * .25;
  const legs = [-1, 1].map((s) => { const p = limb(s * lx, legLen + .12, legLen, lg, L.shorts ? L.skin : L.pants, .14, L.shoes, g); if (L.shorts) box(lg + .02, legLen * .45, lg + .02, L.pants, 0, -legLen * .22, 0, p); return p; });
  return { g, body, head, armL, armR, legs, top: legLen + .12 + bodyH + .75 };
}

