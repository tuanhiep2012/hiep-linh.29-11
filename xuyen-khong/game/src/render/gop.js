/* Gộp lưới để giảm lệnh vẽ: trong mỗi nhóm (khớp), các lưới con cùng chất liệu gộp thành 1.
   Khớp vẫn xoay được như cũ vì chỉ gộp con TRỰC TIẾP của cùng một nhóm. */
const KEEP = ['position', 'normal', 'uv'];

function mergeInto(meshes, THREE) {
  const parts = meshes.map((m) => {
    m.updateMatrix();
    const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix);
    return g;
  });
  const n = parts.reduce((a, g) => a + g.attributes.position.count, 0), out = new THREE.BufferGeometry();
  for (const k of KEEP) {
    const size = k === 'uv' ? 2 : 3, arr = new Float32Array(n * size); let o = 0;
    for (const g of parts) { const a = g.attributes[k], c = g.attributes.position.count; if (a) arr.set(a.array.subarray(0, c * size), o); o += c * size; }
    out.setAttribute(k, new THREE.BufferAttribute(arr, size));
  }
  out.computeBoundingSphere(); return out;
}

export function gopLuoi(root, THREE) {
  let truoc = 0, sau = 0;
  const groups = []; root.traverse((o) => { if (!o.isMesh) groups.push(o); });
  for (const grp of groups) {
    const byMat = new Map();
    for (const c of grp.children) if (c.isMesh && !c.isSkinnedMesh && c.renderOrder === 0 && c.visible) { const k = c.material.uuid; if (!byMat.has(k)) byMat.set(k, []); byMat.get(k).push(c); }
    for (const list of byMat.values()) {
      truoc += list.length; sau++;
      if (list.length < 2) continue;
      const m = new THREE.Mesh(mergeInto(list, THREE), list[0].material);
      m.castShadow = list.some((x) => x.castShadow); m.receiveShadow = list.some((x) => x.receiveShadow);
      for (const x of list) grp.remove(x);   // không dispose: hình học có thể dùng chung giữa nhiều người
      grp.add(m);
    }
  }
  return { truoc, sau };
}

/* Gộp CẢ NGƯỜI thành 1–2 khối có khung xương (skinning): ghép các ô màu 16×16 vào 1 ảnh chung,
   mỗi đỉnh bám 1 khớp (nhóm cha). Khớp (Group) làm xương luôn nên mọi mã tạo dáng cũ vẫn chạy.
   Lưới không phải toon có ảnh (hiếm) giữ nguyên. Trả về số khối. */
export function gopDa(root, THREE) {
  root.updateMatrixWorld(true);
  const bones = [], idx = new Map(); root.traverse((o) => { if (!o.isMesh) { idx.set(o, bones.length); bones.push(o); } });
  const meshes = []; root.traverse((o) => { if (o.isMesh && o.material?.isMeshToonMaterial && o.material.map?.image && o.renderOrder === 0 && o.visible) meshes.push(o); });
  if (!meshes.length) return 0;
  // ảnh chung
  const tiles = new Map(); for (const m of meshes) if (!tiles.has(m.material.map)) tiles.set(m.material.map, tiles.size);
  const cols = 8, rows = Math.ceil(tiles.size / cols), W = cols * 16, H = rows * 16;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d');
  for (const [t, i] of tiles) cx.drawImage(t.image, (i % cols) * 16, Math.floor(i / cols) * 16, 16, 16);
  const atlas = new THREE.CanvasTexture(cv); atlas.magFilter = atlas.minFilter = THREE.NearestFilter; atlas.generateMipmaps = false; atlas.colorSpace = THREE.SRGBColorSpace;
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), M = new THREE.Matrix4(), out = [];
  for (const side of [THREE.FrontSide, THREE.DoubleSide]) {
    const list = meshes.filter((m) => (m.material.side === THREE.DoubleSide) === (side === THREE.DoubleSide)); if (!list.length) continue;
    const parts = list.map((m) => { const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(M.multiplyMatrices(inv, m.matrixWorld)); return { g, m }; });
    const n = parts.reduce((a, p) => a + p.g.attributes.position.count, 0);
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    let o = 0;
    for (const { g, m } of parts) {
      const c = g.attributes.position.count, ti = tiles.get(m.material.map), tx = (ti % cols) * 16, ty = Math.floor(ti / cols) * 16, b = idx.get(m.parent) ?? 0, U = g.attributes.uv;
      pos.set(g.attributes.position.array.subarray(0, c * 3), o * 3); if (g.attributes.normal) nor.set(g.attributes.normal.array.subarray(0, c * 3), o * 3);
      for (let k = 0; k < c; k++) {
        const u = U ? Math.min(.999, Math.max(0, U.getX(k))) : .5, v = U ? Math.min(.999, Math.max(0, U.getY(k))) : .5;
        uv[(o + k) * 2] = (tx + u * 16) / W; uv[(o + k) * 2 + 1] = 1 - (ty + (1 - v) * 16) / H;
        si[(o + k) * 4] = b; sw[(o + k) * 4] = 1;
      }
      o += c;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); geo.computeBoundingSphere();
    const src = list[0].material, mat = new THREE.MeshToonMaterial({ map: atlas, gradientMap: src.gradientMap, side });
    mat.onBeforeCompile = src.onBeforeCompile; mat.customProgramCacheKey = () => 'gopDa' + side;
    const sk = new THREE.SkinnedMesh(geo, mat); root.add(sk); sk.updateMatrixWorld(true);
    sk.bind(new THREE.Skeleton(bones), sk.matrixWorld);
    sk.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 1.6);   // cố định, đủ rộng cho mọi dáng (khỏi tính lại theo xương)
    out.push(sk);
    for (const m of list) m.parent.remove(m);
  }
  return out.length;
}
