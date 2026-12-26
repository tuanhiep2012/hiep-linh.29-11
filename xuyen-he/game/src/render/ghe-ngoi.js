/* 🪵 Chỗ ngồi tự đặt: người ở tư thế ngồi mà dưới mông không có gì (không ghế, chõng, bậc…) thì đặt khúc gỗ / hòn đá cao ~0,42 m
   ngay dưới, kèm đôi dép lào cởi ra bên cạnh. Dùng cho cắt cảnh (@lam <ai> ngoi) và người ngồi trên bản đồ đi bộ (nguoi.ngoi). */
import * as THREE from 'three';
const ray = new THREE.Raycaster(), DOWN = new THREE.Vector3(0, -1, 0);
const M = {}; const mat = (c, r = .9) => M[c] ??= new THREE.MeshStandardMaterial({ color: c, roughness: r });

// có vật đỡ dưới (x, z) cao trên 0,18 m? (bỏ qua người: các nhóm có userData.nguoi hoặc nằm trong boQua)
export function coChoNgoi(scene, x, z, boQua = []) {
  scene.updateMatrixWorld(true); const ds = []; scene.traverse((o) => { if (o.isMesh && o.visible) ds.push(o); });
  const bo = new Set(); for (const r of boQua) r.traverse((o) => bo.add(o));
  for (const [dx, dz] of [[0, 0], [.18, 0], [-.18, 0], [0, .18], [0, -.18], [.3, 0], [-.3, 0], [0, -.3]]) {   // dò vài điểm: người đặt hơi lệch ghế vẫn tính là có chỗ
    ray.set(new THREE.Vector3(x + dx, .85, z + dz), DOWN); ray.far = .67;
    if (ray.intersectObjects(ds, false).some((h) => !bo.has(h.object) && !h.object.material?.transparent)) return true;
  }
  return false;
}

// đặt chỗ ngồi; yaw = hướng người nhìn (rad); k = số để chọn kiểu (khúc gỗ / đá), cố định theo người
export function datGhe(scene, x, z, yaw, k = 0) {
  const g = new THREE.Group(); g.position.set(x - Math.sin(yaw) * .06, 0, z - Math.cos(yaw) * .06); g.rotation.y = yaw; g.userData.ghe = 1;
  if ((k >> 1) % 3 !== 1) {   // khúc gỗ trôi dạt nằm ngang, vỏ sẫm, hai đầu sáng màu
    const l = .95 + (k % 4) * .12, go = new THREE.Mesh(new THREE.CylinderGeometry(.2, .22, l, 9), mat(k % 2 ? '#6a4a30' : '#7a5a3a'));
    go.rotation.z = Math.PI / 2; go.rotation.x = (k % 5) * .2; go.position.set((k % 2 ? .12 : -.1), .2, 0); g.add(go);
    for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.CircleGeometry(.19, 9), mat('#c8a878')); d.position.set(go.position.x + s * l / 2 + s * .005, .2, 0); d.rotation.y = s * Math.PI / 2; g.add(d); }
    const nh = new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, .3, 5), mat('#5a3a22')); nh.position.set(go.position.x + .25, .32, .12); nh.rotation.set(.6, 0, .9); g.add(nh);   // mấu cành
  } else {   // hòn đá to, mặt trên bằng
    const da = new THREE.Mesh(new THREE.DodecahedronGeometry(.3, 0), mat('#8a8a84', .95)); da.scale.set(1.1, .7, 1); da.position.y = .17; g.add(da);
    const mat2 = new THREE.Mesh(new THREE.CylinderGeometry(.24, .28, .06, 8), mat('#9a9a92', .95)); mat2.position.y = .37; g.add(mat2);
    const nho = new THREE.Mesh(new THREE.DodecahedronGeometry(.12, 0), mat('#7a7a74', .95)); nho.position.set(.34, .07, -.1); g.add(nho);
  }
  // đôi dép lào cởi ra trước mặt, hơi lệch
  const mau = ['#2a5a9a', '#c8382a', '#2a8a5a', '#e8c040'][k % 4];
  for (const s of [-1, 1]) {
    const dep = new THREE.Group(); dep.position.set(s * .12 + (k % 3) * .05, .012, .55 + (s > 0 ? .06 : 0)); dep.rotation.y = s * .25 + (k % 2) * .4; g.add(dep);
    const de = new THREE.Mesh(new THREE.BoxGeometry(.1, .02, .26), mat('#f2ede0')); dep.add(de);
    const qa = new THREE.Mesh(new THREE.TorusGeometry(.045, .01, 4, 8, Math.PI), mat(mau)); qa.position.set(0, .012, .03); qa.rotation.x = -Math.PI / 2; dep.add(qa);
  }
  scene.add(g); return g;
}
