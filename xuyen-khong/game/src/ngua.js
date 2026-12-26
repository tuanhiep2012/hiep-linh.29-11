/* Ngựa low-poly có khớp: thân, cổ, đầu, đuôi, 4 chân hai đốt + móng; yên cương, khăn yên, tua ngực, giáp ngựa.
   lamNgua(kieu, giap) → { g, cho, anim(t, cheDo) }
   - kieu: 'tran' (thon, cao, nâu đỏ) | 'nguyen' (thấp, chắc, lông xù, bờm rậm)
   - cho: nhóm chỗ ngồi trên yên (người cưỡi gắn vào đây, nhún theo ngựa)
   - anim: cheDo 'dung' (thở, vẫy đuôi, gõ móng) | 'phi' (phi nước đại)
   Ngựa quay mặt về +Z, móng chạm y = 0. */
import * as THREE from 'three';
import { KIT } from './render/painted.js';

const { mat, add, box, cyl, dk } = KIT;
const KIEU = {
  tran: { S: 1.42, than: '#7a3a22', bom: '#2a1610', chan: '#3a2016', dai: 1.22, r: .23, cao: .8, co: .66, xu: 0 },
  nguyen: { S: 1.3, than: '#9a845e', bom: '#2e2418', chan: '#4a3a28', dai: 1.08, r: .27, cao: .66, co: .56, xu: 1 },
};
const DONG = '#a88232', SON = '#b23a2c', NGA = '#e2d3ad', NAU = '#5a3420', DEN = '#221c19';

function chan(g, k, m, mc, x, z, truoc) {
  const dui = new THREE.Group(); dui.position.set(x, 0, z); g.add(dui);
  const l1 = k.cao * .5, l2 = k.cao * .5;
  add(cyl(.075, .055, l1, 5), m, dui, 0, -l1 / 2, 0);
  if (!truoc) add(cyl(.1, .07, .22, 5), m, dui, 0, -.02, -.02);   // bắp đùi sau
  const goi = new THREE.Group(); goi.position.y = -l1; dui.add(goi);
  add(cyl(.045, .04, l2, 5), mc, goi, 0, -l2 / 2, 0);
  if (k.xu) add(new THREE.ConeGeometry(.08, .16, 6), mat(dk(k.bom, 1.4), 'hair'), goi, 0, -l2 + .1, 0).rotation.x = Math.PI;   // lông xù cổ chân
  add(cyl(.055, .065, .07, 6), mat(DEN, 'leather'), goi, 0, -l2 + .035, .01);   // móng
  return { dui, goi };
}

export function lamNgua(kieu = 'tran', giap = false) {
  const k = KIEU[kieu] || KIEU.tran, g = new THREE.Group();
  const m = mat(k.than, 'hair'), mb = mat(k.bom, 'hair'), mc = mat(k.chan, 'hair');
  // thân: bụng, ngực, mông
  const than = new THREE.Group(); than.position.y = k.cao + k.r * .9; g.add(than);
  add(cyl(k.r, k.r * .95, k.dai * .72, 7).rotateX(Math.PI / 2).scale(.92, 1, 1), m, than, 0, 0, 0);
  add(new THREE.IcosahedronGeometry(k.r * 1.08, 1).scale(.95, 1.05, 1), m, than, 0, .03, k.dai * .36);
  add(new THREE.IcosahedronGeometry(k.r * 1.1, 1).scale(1, 1, 1.05), m, than, 0, .04, -k.dai * .36);
  // cổ + đầu
  const co = new THREE.Group(); co.position.set(0, k.r * .5, k.dai * .42); co.rotation.x = .62; than.add(co);
  add(cyl(.09, .16, k.co, 6).scale(.85, 1, 1.15), m, co, 0, k.co / 2, 0);
  add(box(k.xu ? .09 : .05, k.co * 1.02, k.xu ? .1 : .06), mb, co, 0, k.co / 2 + .03, -.11);   // bờm
  const dau = new THREE.Group(); dau.position.y = k.co; dau.rotation.x = 1.55; co.add(dau);
  add(cyl(.06, .1, .46, 6).scale(.85, 1, 1.1), m, dau, 0, .2, .02);
  add(box(.13, .1, .1), mc, dau, 0, .42, .03);   // mõm
  for (const s of [-1, 1]) {
    add(new THREE.ConeGeometry(.03, .1, 4), m, dau, s * .05, -.02, -.07).rotation.x = -.5;   // tai
    add(box(.025, .03, .03), mat(DEN), dau, s * .075, .12, -.02);   // mắt
  }
  add(box(.06, .1, .05), mb, dau, 0, .02, -.09);   // bờm trán
  // dây cương đầu: dải mũi, dải má, hàm thiếc
  const md = mat(NAU, 'leather'), mdong = mat(DONG, 'metal');
  add(cyl(.11, .11, .03, 6, true).scale(.85, 1, 1.15), md, dau, 0, .34, .02).material.side = THREE.DoubleSide;
  for (const s of [-1, 1]) { add(box(.015, .3, .025), md, dau, s * .085, .2, .03); add(cyl(.02, .02, .02, 6).rotateZ(Math.PI / 2), mdong, dau, s * .07, .42, .07); }
  add(new THREE.ConeGeometry(.04, .1, 6), mat(SON, 'hair'), dau, 0, -.04, -.1);   // tua đầu
  // đuôi
  const duoi = new THREE.Group(); duoi.position.set(0, .12, -k.dai * .48); duoi.rotation.x = .3; than.add(duoi);
  add(cyl(.04, .07, .16, 5), mb, duoi, 0, -.06, 0);
  add(new THREE.ConeGeometry(k.xu ? .12 : .09, k.xu ? .62 : .55, 6), mb, duoi, 0, -.42, 0).rotation.x = Math.PI;
  // chân
  const x = k.r * .55, zt = k.dai * .36, zs = -k.dai * .34, y0 = -k.r * .6;
  const C = [chan(than, k, m, mc, -x, zt, 1), chan(than, k, m, mc, x, zt, 1), chan(than, k, m, mc, -x, zs, 0), chan(than, k, m, mc, x, zs, 0)];
  for (const c of C) c.dui.position.y = y0;
  // khăn yên (viền hoa văn gốm), yên, bàn đạp, dây ngực + tua đỏ, dây đuôi
  const lung = k.r;
  add(box(k.r * 2.06, .03, .52), mat(kieu === 'tran' ? '#26324a' : '#5a3420'), than, 0, k.r * .93, -.02);
  for (const s of [-1, 1]) {
    add(box(.02, .3, .52), mat(kieu === 'tran' ? '#26324a' : '#5a3420'), than, s * k.r * .98, -.05, -.02);
    add(box(.024, .05, .54), mat(NGA), than, s * k.r * 1.0, -.2, -.02);   // viền
    for (let i = -2; i <= 2; i++) add(box(.026, .028, .028).rotateX(.78), mat('#7a4527'), than, s * k.r * 1.01, -.2, -.02 + i * .1);   // hoa văn gốm
  }
  const my = mat('#5a3420', 'leather');
  add(box(.32, .07, .44), my, than, 0, lung + .02, -.02);
  add(box(.26, .14, .06), my, than, 0, lung + .07, .2);    // đầu yên
  add(box(.3, .16, .06), my, than, 0, lung + .08, -.24);   // đuôi yên
  add(box(.2, .02, .07), mdong, than, 0, lung + .15, .2);
  for (const s of [-1, 1]) {
    add(box(.015, .5, .03), md, than, s * (k.r + .04), lung - .22, .02);
    add(new THREE.TorusGeometry(.04, .01, 3, 6), mdong, than, s * (k.r + .04), lung - .5, .02).rotation.y = Math.PI / 2;
  }
  add(cyl(k.r * 1.06, k.r * 1.06, .04, 8, true, -1.9, 3.8).scale(1, 1.05, 1), md, than, 0, 0, k.dai * .38).material.side = THREE.DoubleSide;
  for (let i = -2; i <= 2; i++) add(new THREE.ConeGeometry(.03, .11, 5), mat(SON, 'hair'), than, i * .06, -k.r * .7 - .03, k.dai * .36 + k.r * .7 - Math.abs(i) * .02).rotation.x = Math.PI;
  // dây cương: từ hàm thiếc về đầu yên
  const cuong = add(cyl(.008, .008, 1, 3), md, g, 0, 0, 0);
  // giáp ngựa: tấm che mặt đồng, giáp ngực vảy
  if (giap) {
    const mg = mat(kieu === 'tran' ? '#7a2420' : '#5a3420', 'leather');
    add(box(.12, .32, .03), mat(DONG, 'metal'), dau, 0, .2, -.085);
    add(new THREE.ConeGeometry(.02, .1, 4), mat(DONG, 'metal'), dau, 0, .05, -.11).rotation.x = -.4;
    const n = add(cyl(k.r * 1.0, k.r * 1.1, .3, 8, true, -1.3, 2.6).scale(1, 1, 1), mg, than, 0, -.05, k.dai * .38);
    n.rotation.x = .2; n.material = n.material.clone(); n.material.side = THREE.DoubleSide;
    for (let i = 0; i < 2; i++) add(cyl(k.r * 1.03 + i * .06, k.r * 1.03 + i * .06, .025, 8, true, -1.3, 2.6), mat(DONG, 'metal'), than, 0, .09 - i * .28, k.dai * .38 + i * .03).material.side = THREE.DoubleSide;
    add(cyl(.09, .09, .02, 8).rotateX(Math.PI / 2), mat(DONG, 'metal'), than, 0, -.05, k.dai * .38 + k.r * 1.05 + .03);
  }
  // chỗ ngồi
  const cho = new THREE.Group(); cho.position.set(0, lung + .06, -.02); than.add(cho);

  const _a = new THREE.Vector3(), _b = new THREE.Vector3();
  const y0than = than.position.y;
  function anim(t, cheDo = 'dung') {
    if (cheDo === 'phi') {
      const p = t * 8.5, s = (o) => Math.sin(p + o);
      const pha = [0, .45, 3.0, 3.5];
      C.forEach((c, i) => {
        const truoc = i < 2, q = s(pha[i]);
        c.dui.rotation.x = truoc ? -q * .75 + .1 : -q * .7 - .05;
        c.goi.rotation.x = truoc ? Math.max(0, q) * 1.3 : -Math.max(0, -q) * 1.1;
      });
      than.position.y = y0than + Math.abs(Math.sin(p)) * .08 - .02;
      than.rotation.x = Math.sin(p + .8) * .07;
      co.rotation.x = .95 + Math.sin(p + 1.4) * .12; duoi.rotation.x = .9 + Math.sin(p) * .15;
    } else {
      C.forEach((c, i) => { c.dui.rotation.x = 0; c.goi.rotation.x = 0; });
      const go = (t % 5) < .4 ? Math.sin((t % 5) / .4 * Math.PI) : 0;   // gõ móng trước
      C[1].dui.rotation.x = -go * .5; C[1].goi.rotation.x = go * .9;
      than.position.y = y0than + Math.sin(t * 1.6) * .008; than.rotation.x = 0;
      co.rotation.x = .62 + Math.sin(t * .7) * .05; duoi.rotation.x = .3; duoi.rotation.z = Math.sin(t * 1.3) * .25;
    }
    g.updateMatrixWorld(true);
    dau.localToWorld(_a.set(0, .42, .1)); cho.localToWorld(_b.set(0, .12, .22));
    g.worldToLocal(_a); g.worldToLocal(_b);   // toạ độ trong g (trước khi nhân S)
    cuong.position.copy(_a).add(_b).multiplyScalar(.5); cuong.scale.y = _a.distanceTo(_b);
    cuong.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), _b.sub(_a).normalize());
  }
  anim(0);
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  g.scale.setScalar(k.S);   // người cưỡi gắn vào cho phải chia lại k.S
  return { g, cho, anim, S: k.S };
}
