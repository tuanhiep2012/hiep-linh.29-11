/* Bộ dựng nhân vật low-poly mềm (bản thử). Cùng tham số look với bản voxel (h, w, hs, topT, acc…).
   Hình khối tròn: thân tiện (lathe), tay chân dạng con nhộng có khớp, đầu cầu, mặt có mắt / mũi / tai.
   Chất liệu: da, vải, da thuộc, kim loại, tóc – độ nhám / kim loại khác nhau. Ánh viền (rim) qua uRim dùng chung. */
import * as THREE from 'three';

export const RIM = { value: 0.0 };
const cache = {};
const KIND = {
  skin: { roughness: .62, metalness: 0 },
  cloth: { roughness: .92, metalness: 0 },
  denim: { roughness: .85, metalness: 0 },
  leather: { roughness: .32, metalness: .05 },
  metal: { roughness: .28, metalness: .9 },
  hair: { roughness: .55, metalness: 0 },
  eye: { roughness: .15, metalness: 0 },
  rubber: { roughness: .7, metalness: 0 },
  straw: { roughness: .95, metalness: 0 },
};
export function mat(color, kind = 'cloth') {
  const k = color + kind;
  if (cache[k]) return cache[k];
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(color), ...KIND[kind] });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uRim = RIM;
    sh.fragmentShader = 'uniform float uRim;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += uRim * fr * vec3(1.0, .86, .66) * ${kind === 'metal' || kind === 'leather' ? '1.4' : '0.9'}; }`);
  };
  return (cache[k] = m);
}
const dk = (c, k = .8) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
function mesh(geo, m, p, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; }
const cap = (r, len, seg = 10) => new THREE.CapsuleGeometry(r, len, 4, seg);
const sph = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);

// thân tiện: hồ sơ (bán kính, cao) → lathe, rồi ép dẹt theo chiều sâu
function torsoGeo(H, w, belly, open = 0) {
  const P = [[.001, 0], [.15, 0], [.158, .06], [.152, .18], [.162 + belly * .05, .28], [.185, .4], [.19, .46], [.17, .51], [.11, .545], [.045, .56], [.001, .56]]
    .map(([r, y]) => new THREE.Vector2(r * w, y * H / .56));
  const g = open ? new THREE.LatheGeometry(P, 18, open, Math.PI * 2 - 2 * open) : new THREE.LatheGeometry(P, 18);
  g.scale(1, 1, .64 + belly * .18);
  return g;
}

export function buildLow(L) {
  const g = new THREE.Group(), h = L.h, w = L.w;
  const acc = Object.fromEntries(L.acc.map((a) => { const [k, c] = a.split(':'); return [k, c || true]; }));
  const belly = acc.belly ? 1 : 0;
  const legLen = .8 * h, torH = .6 * (1 + (h - 1) * .6);
  const skin = mat(L.skin, 'skin'), hair = mat(L.hair, 'hair');
  const topKind = L.topT === 'jacket' && L.jk && new THREE.Color(L.jk).getHSL({}).l < .15 ? 'leather' : 'cloth';
  const topM = mat(L.top, 'cloth'), jkM = L.jk ? mat(L.jk, topKind) : topM;
  const pantsM = mat(L.pants, 'denim'), shoeM = mat(L.shoes, 'rubber');

  // hông + thân
  const body = new THREE.Group(); body.position.y = legLen; g.add(body);
  mesh(new THREE.SphereGeometry(.165 * w, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(1, .75, .7 + belly * .15), pantsM, body, 0, .05);
  mesh(new THREE.CylinderGeometry(.165 * w, .165 * w, .07, 18).scale(1, 1, .7 + belly * .15), mat('#2a2018', 'leather'), body, 0, .06); // thắt lưng
  const torso = mesh(torsoGeo(torH, w, belly), topM, body, 0, .07);
  if (L.topT === 'jacket' || L.topT === 'coat' || L.topT === 'vest') {
    const j = mesh(torsoGeo(torH * 1.01, w * 1.06, belly, .32), jkM, body, 0, .06); j.scale.z = 1.06;
    if (L.topT !== 'vest') for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(.045, .2, .02), jkM, body, s * .06 * w, .07 + torH * .72, .118 * (1 + belly * .3)).rotation.z = s * .5; // ve áo
  }
  if (L.topT === 'shirt' || L.topT === 'coat') { for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(.07, .04, .05), topM, body, s * .04, .07 + torH * .97, .07).rotation.z = s * .45; }
  if (L.topT === 'tank') for (const s of [-1, 1]) mesh(sph(.075, 10, 8).scale(1, 1, .9), skin, body, s * .155 * w, .07 + torH * .86, 0);
  // cổ + đầu
  const neckY = .07 + torH;
  mesh(new THREE.CylinderGeometry(.052, .058, .09, 12), skin, body, 0, neckY);
  const head = new THREE.Group(); head.position.y = neckY + .19; head.scale.setScalar(1.18); body.add(head);
  mesh(sph(.125, 24, 18).scale(.96, 1.14, 1.02), skin, head);
  for (const s of [-1, 1]) mesh(sph(.028, 8, 6).scale(.6, 1, .8), skin, head, s * .122, -.005, 0); // tai
  mesh(new THREE.ConeGeometry(.02, .05, 6).rotateX(Math.PI / 2 + .3), skin, head, 0, -.02, .135); // mũi
  for (const s of [-1, 1]) {
    mesh(sph(.024, 12, 8).scale(1.1, 1.05, .32), mat('#f6f2ea', 'eye'), head, s * .047, .022, .118);
    mesh(sph(.017, 10, 8).scale(1, 1.1, .3), mat('#1a120c', 'eye'), head, s * .047, .02, .124);
    mesh(sph(.005, 6, 4), mat('#ffffff', 'eye'), head, s * .047 + .006, .028, .128);
    mesh(new THREE.BoxGeometry(.05, .011, .012), hair, head, s * .047, .058, .118).rotation.z = s * -.12;
  }
  mesh(cap(.008, .036, 6).rotateZ(Math.PI / 2), mat('#8a3a32', 'skin'), head, 0, -.062, .114);
  // tóc
  const hs = L.hs;
  const scalp = (cov, sc = 1.08) => mesh(new THREE.SphereGeometry(.128, 18, 12, 0, Math.PI * 2, 0, cov).scale(sc, 1.16, sc * 1.02), hair, head, 0, .012, -.006);
  if (hs !== 'bald') scalp(hs === 'buzz' ? 1.1 : 1.35, hs === 'buzz' ? 1.03 : 1.09);
  if (hs !== 'bald' && hs !== 'buzz') mesh(new THREE.SphereGeometry(.13, 16, 10, Math.PI * 1.1, Math.PI * .8, .9, 1.3).scale(1.06, 1.1, 1.08), hair, head, 0, 0, -.012); // gáy
  if (hs === 'spiky') for (const [x, z, rx, rz] of [[-.07, .06, .5, .4], [0, .08, .6, 0], [.07, .05, .5, -.4], [-.05, -.04, -.3, .5], [.05, -.05, -.3, -.5], [0, -.02, -.1, 0], [-.09, .0, .1, .7], [.09, .0, .1, -.7]])
    mesh(new THREE.ConeGeometry(.04, .1, 5), hair, head, x, .14, z).rotation.set(rx, 0, rz);
  if (hs === 'side') mesh(sph(.075, 10, 8).scale(1.5, .45, 1.2), hair, head, -.035, .135, .035);
  if (hs === 'short') mesh(sph(.06, 10, 8).scale(1.6, .5, .8), hair, head, 0, .1, .095);
  if (hs === 'curly') for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = i % 2 ? .1 : .07; mesh(sph(.045, 8, 6), hair, head, Math.cos(a) * r, .12 + (i % 3) * .015, Math.sin(a) * r - .01); }
  if (hs === 'long') { mesh(cap(.1, .2, 12).scale(1.15, 1, .45), hair, head, 0, -.12, -.075); for (const s of [-1, 1]) mesh(cap(.035, .16, 8), hair, head, s * .115, -.06, -.01); }
  if (hs === 'pony') { mesh(sph(.04, 10, 8), hair, head, 0, .07, -.13); mesh(cap(.035, .18, 8).rotateX(-.35), hair, head, 0, -.04, -.17); }
  if (hs === 'bun') mesh(sph(.06, 12, 10), hair, head, 0, .15, -.06);
  if (hs === 'bald') for (const s of [-1, 1]) mesh(sph(.06, 10, 8).scale(.5, .9, 1.1), hair, head, s * .11, .01, -.03);
  // phụ kiện đầu
  if (acc.band) mesh(new THREE.TorusGeometry(.13, .016, 6, 24).rotateX(Math.PI / 2).scale(1.05, 1, 1.07), mat(acc.band, 'cloth'), head, 0, .06, -.004);
  if (acc.band) mesh(cap(.012, .08, 5).rotateZ(.9), mat(acc.band, 'cloth'), head, .05, .045, -.14); // đuôi khăn
  if (acc.glasses) for (const s of [-1, 1]) { mesh(new THREE.TorusGeometry(.026, .004, 5, 14), mat('#1a1a1a', 'metal'), head, s * .047, .022, .128); mesh(new THREE.CircleGeometry(.024, 14), Object.assign(mat('#cfe4ee', 'eye').clone(), { transparent: true, opacity: .25 }), head, s * .047, .022, .129); }
  if (acc.cap) { const c = mat(acc.cap, 'cloth'); mesh(new THREE.SphereGeometry(.136, 16, 10, 0, Math.PI * 2, 0, 1.45).scale(1.05, .95, 1.07), c, head, 0, .03, -.005); mesh(new THREE.CylinderGeometry(.1, .1, .012, 16, 1, false, -Math.PI / 2 - 1, 2).scale(1, 1, 1.25), c, head, 0, .07, .06); }
  if (acc.mustache) mesh(cap(.011, .05, 6).rotateZ(Math.PI / 2), mat(dk(L.hair, .6), 'hair'), head, 0, -.045, .125);
  if (acc.beard) mesh(sph(.08, 12, 8).scale(1.2, .9, .8), mat(dk(L.hair, .8), 'hair'), head, 0, -.1, .05);
  if (acc.scar) mesh(new THREE.BoxGeometry(.006, .05, .004), mat('#a0504a', 'skin'), head, .065, .04, .117).rotation.z = .3;
  // phụ kiện thân
  const shY = .07 + torH * .8, shX = .175 * w + .02;
  if (acc.tie) { const t = mat(acc.tie, 'leather'), fz = .19 * w * (.64 + belly * .18); mesh(new THREE.BoxGeometry(.035, .03, .02), t, body, 0, neckY - .045, fz * .8); mesh(new THREE.BoxGeometry(.042, .26, .012).translate(0, -.13, 0), t, body, 0, neckY - .06, fz * .93 + .01).rotation.x = -.22 - belly * .1; }
  if (acc.watch) {} // gắn ở tay
  if (acc.cam) { const strap = mat('#1a1a1a', 'leather'); mesh(new THREE.TorusGeometry(.13, .008, 4, 20, Math.PI).rotateZ(Math.PI), strap, body, 0, neckY - .02, .045).scale.set(1, 1.6, 1);
    const cb = new THREE.Group(); cb.position.set(0, .07 + torH * .5, .14); body.add(cb);
    mesh(new THREE.BoxGeometry(.13, .085, .06), mat('#222222', 'leather'), cb); mesh(new THREE.BoxGeometry(.132, .03, .062), mat('#c8c8c8', 'metal'), cb, 0, .045);
    mesh(new THREE.CylinderGeometry(.03, .032, .05, 16).rotateX(Math.PI / 2), mat('#9a9a9a', 'metal'), cb, 0, 0, .05); mesh(new THREE.CircleGeometry(.022, 16), mat('#1a2a3a', 'eye'), cb, 0, 0, .0755); }
  // tay
  const sleeveM = L.topT === 'tank' ? skin : (L.topT === 'vest' ? topM : jkM);
  const arm = (s) => {
    const up = new THREE.Group(); up.position.set(s * shX, shY, 0); body.add(up);
    const uw = .052 * (1 + (w - 1) * .7);
    mesh(cap(uw, .2), L.topT === 'tee' ? skin : sleeveM, up, 0, -.13);
    if (L.topT === 'tee' || L.topT === 'ao') mesh(cap(uw * 1.12, .08), topM, up, 0, -.07);
    mesh(sph(uw * 1.05, 10, 8), sleeveM === skin && L.topT !== 'tank' ? topM : (L.topT === 'tee' || L.topT === 'ao' ? topM : sleeveM), up);
    const lo = new THREE.Group(); lo.position.y = -.27; up.add(lo);
    const longSleeve = ['shirt', 'jacket', 'coat', 'vest'].includes(L.topT) && L.topT !== 'vest';
    mesh(cap(uw * .88, .18), longSleeve ? sleeveM : skin, lo, 0, -.1);
    if (acc.wrist) mesh(new THREE.CylinderGeometry(uw * 1.02, uw * 1.02, .04, 12), mat(acc.wrist, 'cloth'), lo, 0, -.19);
    if (acc.watch && s < 0) mesh(new THREE.CylinderGeometry(uw * 1.0, uw * 1.0, .03, 12), mat('#c9a23a', 'metal'), lo, 0, -.19);
    const hand = mesh(sph(.045, 12, 10).scale(.85, 1.15, .62), skin, lo, 0, -.27);
    mesh(cap(.014, .03, 5), skin, hand, -s * .03, .01, .02).rotation.z = s * .6; // ngón cái
    return { up, lo };
  };
  const A = [arm(-1), arm(1)];
  // chân
  const leg = (s) => {
    const th = new THREE.Group(); th.position.set(s * .085 * w, 0, 0); body.add(th);
    const lw = .084 * (1 + (w - 1) * .6);
    mesh(cap(lw, legLen * .38), pantsM, th, 0, -legLen * .25);
    const kn = new THREE.Group(); kn.position.y = -legLen * .5; th.add(kn);
    mesh(cap(lw * .82, legLen * .36), L.shorts ? skin : pantsM, kn, 0, -legLen * .22);
    if (L.shorts) mesh(cap(lw * 1.08, legLen * .12), pantsM, th, 0, -legLen * .38);
    const shoe = mesh(cap(.05, .11, 8).rotateX(Math.PI / 2).scale(1.1, .8, 1), shoeM, kn, 0, -legLen * .47, .035);
    mesh(new THREE.BoxGeometry(.105, .018, .2), mat(dk(L.shoes, .7), 'rubber'), shoe, 0, -.035, 0);
    return { th, kn };
  };
  const Lg = [leg(-1), leg(1)];
  if (L.skirt) mesh(new THREE.CylinderGeometry(.17 * w, .24 * w, .4, 16), pantsM, body, 0, -.14);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { g, body, head, A, Lg, top: legLen + neckY + .35 };
}

// ---------- hậu kỳ: AO màn hình + bloom + tông màu ----------
export function makePost(renderer) {
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthTexture: new THREE.DepthTexture(2, 2) });
  const mat = new THREE.ShaderMaterial({
    uniforms: { tCol: { value: rt.texture }, tDep: { value: rt.depthTexture }, uRes: { value: new THREE.Vector2() }, uNear: { value: .1 }, uFar: { value: 100 }, uProj: { value: 1 }, uAO: { value: 1 }, uBloom: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `
      uniform sampler2D tCol, tDep; uniform vec2 uRes; uniform float uNear, uFar, uProj, uAO, uBloom; varying vec2 vUv;
      float lin(float d){ float z = d * 2. - 1.; return 2. * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
      void main(){
        vec3 c = texture2D(tCol, vUv).rgb;
        float d0 = texture2D(tDep, vUv).r;
        if (uAO > 0. && d0 < 1.) {
          float z = lin(d0), occ = 0.;
          float rad = .09 * uProj * uRes.y * .5 / z;
          for (int i = 0; i < 16; i++) {
            float a = float(i) * 2.39996 + fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5) * 6.28;
            float r = rad * (float(i) + .5) / 16.;
            vec2 o = vec2(cos(a), sin(a)) * r / uRes;
            float zs = lin(texture2D(tDep, vUv + o).r);
            float dz = z - zs;
            occ += smoothstep(.004, .03, dz) * (1. - smoothstep(.09, .3, dz));
          }
          c *= 1. - uAO * .75 * occ / 16.;
        }
        if (uBloom > 0.) {
          vec3 b = textureLod(tCol, vUv, 3.).rgb * .4 + textureLod(tCol, vUv, 4.5).rgb * .35 + textureLod(tCol, vUv, 6.).rgb * .25;
          c += max(b - .75, 0.) * 1.1 * uBloom;
        }
        vec2 q = vUv - .5; c *= 1. - dot(q, q) * .35;
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    toneMapped: true, depthTest: false, depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), qs = new THREE.Scene(), qc = new THREE.Camera(); qs.add(quad); quad.frustumCulled = false;
  return {
    size(w, h, ss) { rt.setSize(Math.round(w * ss), Math.round(h * ss)); mat.uniforms.uRes.value.set(w * ss, h * ss); },
    render(scene, cam, ao, bloom) {
      Object.assign(mat.uniforms, {}); mat.uniforms.uNear.value = cam.near; mat.uniforms.uFar.value = cam.far; mat.uniforms.uProj.value = cam.projectionMatrix.elements[5];
      mat.uniforms.uAO.value = ao; mat.uniforms.uBloom.value = bloom;
      renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(qs, qc);
    },
  };
}
