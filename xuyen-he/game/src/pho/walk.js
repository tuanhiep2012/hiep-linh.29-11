/* 🚶 Bản đồ đi bộ (phố, làng…): Phong đi lại, E nói chuyện / vào điểm, điểm mở theo cốt truyện.
   Dữ liệu: src/pho/<khoá>.js (dat, chan, diem, vat, phu, nguoi, qua, xe). Máy quay giống trận đánh (trên cao chéo sau lưng).
   Nhà che giữa máy và Phong tự ẩn. Tiến độ: xh_luu.pho (src/luu.js). */
import * as THREE from 'three';
import { taoRenderer, tuHa } from '../do-hoa.js';
import { Actor, loadChars, dialogUI } from '../canh/play.js';
import { diTo } from '../chuyen.js';
import { BO, TROI } from '../canh/bo-canh.js';
import { buildProp } from '../render/props.js';
import { danLook } from '../data.js';
import { makeTouch } from '../ui.js';
import { docLuu, ghiLuu, DO, themDo, troiBuoi, hienDongHo, luuBan, docBan, oDang } from '../luu.js';
import { veChieu } from '../chieu-ui.js';
import { MANH, theCo, coKet, ghepHet, moBangManhMoi } from '../manh-moi.js';
import { DIEM_CHUP, VUNG_CHUP, chupCuaVung } from '../diem-chup.js';
import { HEROES } from '../data.js';
import { moNhatKy } from '../nhat-ky.js';
import { coChoNgoi, datGhe } from '../render/ghe-ngoi.js';
import { nhac, NHAC_BO, khiBam, nutAm, buoc, getAC, amOut } from '../am-thanh.js';

const $ = (id) => document.getElementById(id);
const el = (tag, id, css, parent = document.body) => { const e = document.createElement(tag); if (id) e.id = id; if (css) e.style.cssText = css; parent.appendChild(e); return e; };

export async function playPho(data, { auto = false, khoa = 'khu-tro' } = {}) {
  document.body.classList.add('pho', 'dang-choi');
  const canvas = $('c'), renderer = taoRenderer(canvas), doKhung = tuHa(renderer);   // mức đồ hoạ chung + tự hạ độ phân giải (src/do-hoa.js)
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, .1, 200);
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  addEventListener('resize', resize); resize();
  const L0 = docLuu(), set = BO[data.bo](scene, { pho: true, ...(data.o || {}), ...Object.assign({}, ...Object.entries(data.oKhi || {}).filter(([k]) => (L0.pho || []).includes(k)).map(([, v]) => v)) }), sky = TROI[data.troi || 'chieu'];
  scene.background = new THREE.Color(sky.bg); scene.fog = new THREE.Fog(sky.bg, sky.fog[0], sky.fog[1]); set.hemi.intensity = sky.hemi; set.sun.intensity = sky.sun; set.sun.color.set(sky.sunC);

  // tiến độ
  const L = docLuu(), xong = new Set(L.pho || []);
  if (!auto && L.ban !== khoa) { L.ban = khoa; ghiLuu(L); }   // nhớ vùng đang đi để menu "Chơi tiếp" mở đúng chỗ
  // chơi tự do (sau HẾT – cờ het_game): mạch chính coi như xong hết, còn điểm phụ chưa làm; thêm điểm "Chụp lại ảnh vùng" (data.anh = [cảnh, x, z])
  const TUDO = !!L.co?.het_game;
  if (TUDO) { for (const d of data.diem) if (!d.phu) xong.add(d.id); if (data.anh && !data.diem.some((d) => d.id === 'chup-lai')) data.diem.push({ id: 'chup-lai', phu: 1, ten: 'Chụp lại ảnh vùng', o: 'cả đoàn đứng chờ', x: data.anh[1], z: data.anh[2], mo: `canh=${data.anh[0]}&mot=1` }); }
  { let doi = false; for (const d of data.diem) if (d.buoi && xong.has(d.id) && !(L.buoiDa || []).includes(d.id) && L.co?.dong_ho_3_ngay) { troiBuoi(L, d.buoi, d.id); doi = true; } if (doi) ghiLuu(L); }   // đồng hồ 3 ngày: điểm có buoi vừa xong thì trôi
  const boQua = (d) => (d.neuCo && !L.co?.[d.neuCo]) || (d.khongCo && L.co?.[d.khongCo]) || d.phu;   // điểm tuỳ chọn: chỉ mở khi có cờ (neuCo) / khi chưa có cờ (khongCo); phu = điểm phụ, không nằm trong mạch chính
  const moPhu = (d) => d.phu && !(d.neuCo && !L.co?.[d.neuCo]) && !(d.khongCo && L.co?.[d.khongCo]) && (!d.truoc || xong.has(d.truoc)) && (!d.qm || (L.qm || 0) >= d.qm);   // truoc: cần xong điểm đó trước; qm: cần đủ Quý mến   // điểm tuỳ chọn: chỉ mở khi có cờ (vd. học chiêu Đò Ngang)
  const next = data.diem.find((d) => !xong.has(d.id) && !boQua(d)) || null;
  // 📋 nhiệm vụ phụ = chuỗi điểm phụ nối bằng truoc (gốc = điểm phụ đầu chuỗi). Đang theo: L.theo[khoa] = gốc chuỗi; không có = nhiệm vụ chính.
  // Nhận / xong một bước phụ → tự theo chuỗi đó tới hết rồi về chính; đổi trong menu Tab → Nhiệm vụ, hoặc bấm ô việc.
  const diemId = Object.fromEntries(data.diem.map((d) => [d.id, d]));
  const gocPhu = (d) => { let g = d; while (g.truoc && diemId[g.truoc]?.phu) g = diemId[g.truoc]; return g; };
  const CHUOI = {}; for (const d of data.diem) if (d.phu) (CHUOI[gocPhu(d).id] ??= []).push(d);
  const buocPhu = (k) => CHUOI[k]?.find((d) => !xong.has(d.id)) || null;   // bước chưa xong đầu tiên của chuỗi
  L.theo ??= {};
  { const d = diemId[new URLSearchParams(location.search).get('tu')]; if (d?.phu) { const k = gocPhu(d).id; if (buocPhu(k)) L.theo[khoa] = k; else delete L.theo[khoa]; ghiLuu(L); } }
  let theoK = L.theo[khoa] && buocPhu(L.theo[khoa]) ? L.theo[khoa] : null;
  const dichD = () => { const b = theoK && buocPhu(theoK); return b && moPhu(b) ? b : next; };   // điểm đang theo: bước phụ (nếu mở được) hoặc điểm chính kế tiếp
  const theo = (k) => { theoK = k && buocPhu(k) ? k : null; if (theoK) L.theo[khoa] = theoK; else delete L.theo[khoa]; ghiLuu(L); capNhat(); veTheo(); };
  const coDiem = (id) => xong.has(id);

  // nhân vật
  const chars = await loadChars(), byId = Object.fromEntries(chars.map((c) => [c.id, c]));
  for (const [id, p] of Object.entries(data.phu || {})) byId[id] = { id, n: p.n, look: p.look };
  const P = new Actor('phong', byId.phong, scene); P.root.position.set(data.phong[0], 0, data.phong[1]); P.root.rotation.y = (data.phong[2] || 0) * Math.PI / 180;
  { const tu = data.diem.find((d) => d.id === new URLSearchParams(location.search).get('tu'));   // vừa xong trận/cảnh → đứng cạnh điểm đó
    // về từ điểm vừa xong: đứng cạnh điểm, trong vùng đi và KHÔNG trong vật chắn (trước đây chỉ xét vùng đi → đứng lọt vào chõng quán Bà Sáu, kẹt cứng)
    const choTrong = (x, z) => data.dat.some(([a, b, c, d]) => x > a + .3 && x < c - .3 && z > b + .3 && z < d - .3) && !data.chan.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r + .45) && !(data.chanHop || []).some(([a, b, c, d]) => x > a - .45 && x < c + .45 && z > b - .45 && z < d + .45);
    if (tu) for (const r of [1.6, 2.4, 1, 3.2]) { const o = [[0, -r], [0, r], [r, 0], [-r, 0], [r * .7, -r * .7], [-r * .7, -r * .7], [r * .7, r * .7], [-r * .7, r * .7]].find(([ox, oz]) => choTrong(tu.x + ox, tu.z + oz)); if (o) { P.root.position.set(tu.x + o[0], 0, tu.z + o[1]); break; } } }
  const npcs = [], treA = [];
  // người đi lại (nguoi.di = [[x, z]…]): đi vòng qua các điểm, mỗi điểm dừng `nghi` giây (làm `viec` nếu có); Phong đứng chắn / đang nói chuyện thì đứng lại
  const diLai = (o, dt) => {
    const a = o.a, r = a.root.position; o.i ??= 0; o.cho ??= 0;
    if (a.noi > 0 || a.nhin || Math.hypot(P.root.position.x - r.x, P.root.position.z - r.z) < 1.1) { a.walk = 0; return; }
    if (o.cho > 0) { o.cho -= dt; a.walk = 0; return; }
    const [tx, tz] = o.n.di[o.i], dx = tx - r.x, dz = tz - r.z, d = Math.hypot(dx, dz), v = (o.n.toc || .9) * dt;
    if (d < v) { r.x = tx; r.z = tz; o.i = (o.i + 1) % o.n.di.length; o.cho = o.n.nghi ?? 2.5; a.walk = 0; return; }
    r.x += dx / d * v; r.z += dz / d * v; a.walk = 1; const h = Math.atan2(dx, dz); a.root.rotation.y += Math.atan2(Math.sin(h - a.root.rotation.y), Math.cos(h - a.root.rotation.y)) * Math.min(1, dt * 8); o.h0 = a.root.rotation.y;
  };
  for (const n of data.nguoi) {
    if (n.den && coDiem(n.den)) continue; if (n.khi && !coDiem(n.khi)) continue;
    const a = new Actor(n.id, byId[n.id] || { id: n.id, n: n.ten || 'Dân làng', look: n.look || danLook(n.dan || 0) }, scene); a.root.position.set(n.x, 0, n.z); a.root.rotation.y = (n.h || 0) * Math.PI / 180; if (n.ngoi) a.pose = 'ngoi'; if (n.pose) a.pose = n.pose;   // dân làng: id riêng + ten + look (không cần có trong chars-data)
    let noi = n.noi; for (const [k, v] of Object.entries(n.sau || {})) if (coDiem(k)) noi = v;
    if (n.viec) a.lamViec(n.viec);   // việc tay chân: quét sân, cuốc, quạt, phơi đồ… (VIEC trong canh/play.js)
    npcs.push({ a, n, noi, k: 0, h0: a.root.rotation.y });
  }
  for (const o of npcs) if (o.n.ngoi && o.n.ghe !== 0) { const { x, z } = o.a.root.position; if (!coChoNgoi(scene, x, z, npcs.map((q) => q.a.root))) datGhe(scene, x, z, o.a.root.rotation.y, Math.round(x * 7 + z * 3)); }   // người ngồi mà dưới không có gì → khúc gỗ / hòn đá
  // màn lén (data.len) + rượt (data.duoi): bảo vệ / camera có vùng nhìn hình quạt trên sàn; bị thấy → về chỗ an toàn gần nhất
  const LEN = data.len && (!data.len.khi || coDiem(data.len.khi)) && !(data.len.den && coDiem(data.len.den)) && (!auto || /[?&]len=1/.test(location.search)) ? data.len : null;
  const veAnToan = () => { const d = [...data.diem].reverse().find((o) => xong.has(o.id) && !o.tudong && o.x != null); return d ? [d.x + (d.anToan?.[0] || 0), d.z + (d.anToan?.[1] || 1.4)] : [data.phong[0], data.phong[1]]; };
  const quat = (tam, goc, mau) => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CircleGeometry(tam, 24, -Math.PI / 2 - goc / 2, goc), new THREE.MeshBasicMaterial({ color: mau, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.y = .04; g.add(m); scene.add(g); return { g, m }; };
  const canh = [], cams = [];
  if (LEN) {
    for (const c of LEN.canh || []) { const a = new Actor(c.id, byId[c.id] || { n: c.n || 'Bảo vệ', look: c.look || danLook(5) }, scene); a.root.position.set(c.duong[0][0], 0, c.duong[0][1]); const q = quat(c.tam || 4.5, (c.goc || 70) * Math.PI / 180, '#ffd84a'); canh.push({ c, a, q, i: 1, cho: 0 }); }
    for (const c of LEN.cam || []) { if ((c.boCo && L.co?.[c.boCo]) || (c.tat && coDiem(c.tat))) continue; const q = quat(c.tam || 5, (c.goc || 50) * Math.PI / 180, '#ff7a5a'); q.g.position.set(c.x, 0, c.z);
      const hop = new THREE.Mesh(new THREE.BoxGeometry(.3, .2, .4), new THREE.MeshStandardMaterial({ color: '#2a2a2e' })); hop.position.set(c.x, 2.6, c.z); scene.add(hop); cams.push({ c, q, hop }); }
  }
  const DUOI = data.duoi && coDiem(data.duoi.khi) && !(data.duoi.den && coDiem(data.duoi.den)) && (!auto || /[?&]len=1/.test(location.search)) ? data.duoi : null;
  let duoiA = null, duoiCho = 1.5;
  if (DUOI) { duoiA = new Actor(DUOI.id, byId[DUOI.id] || { n: DUOI.n, look: danLook(2) }, scene); duoiA.root.position.set(DUOI.tu[0], 0, DUOI.tu[1]); duoiA.walk = 1; }
  let lenNghi = 1.5, lenDong = 0;
  // rượt kẻ chạy trốn (data.tron = { id, khi, diem, duong: [[x,z]…], toc, bat, ve, nem: giây, chu }): hắn chạy theo đường, ném đồ (vòng đỏ báo trước, trúng thì chậm);
  // bắt kịp → vào điểm `diem`; hắn tới cuối đường trước → cả hai về chỗ cũ
  const TRON = data.tron && coDiem(data.tron.khi) && !coDiem(data.tron.diem) && (!auto || /[?&]len=1/.test(location.search)) ? data.tron : null;
  // cõng người (diem.cong = { ai, dung }): điểm phụ đang mở có cong → người đó trên lưng Phong tới khi vào điểm; chạy làm thanh "sức" tụt, về 0 thì phải dừng cho uống nước
  const CONG = data.diem.find((d) => d.cong && moPhu(d) && !xong.has(d.id)) || null; let congSuc = 100, congDung = 0, congEl = null;
  let buocT = 0; if (!auto) { nutAm(document.body, 'position:fixed;left:10px;top:84px;z-index:45'); khiBam(() => nhac(data.nhac || NHAC_BO[data.bo] || 'pho')); }
  let congA = null; if (CONG) { congA = new Actor(CONG.cong.ai, byId[CONG.cong.ai], scene); P.root.add(congA.root); congA.root.position.set(0, .42, -.3); congA.pose = 'ngoi';
    congEl = document.createElement('div'); congEl.style.cssText = 'position:fixed;left:50%;top:40px;transform:translateX(-50%);width:200px;height:12px;border-radius:6px;background:#141218cc;z-index:30;overflow:hidden;pointer-events:none'; congEl.innerHTML = '<div style="height:100%;width:100%"></div>'; document.body.appendChild(congEl);
    const t = document.createElement('div'); t.style.cssText = 'position:fixed;left:50%;top:22px;transform:translateX(-50%);color:#fff;font:700 13px system-ui;z-index:30;text-shadow:0 1px 3px #000;pointer-events:none'; t.textContent = '🧓 ' + (byId[CONG.cong.ai]?.n || '') + ' – đi chậm (đừng chạy)'; document.body.appendChild(t); }
  let tronA = null, tronI = 1, tronCho = 1.2, nemT = 2, cham = 0; const nems = [];
  if (TRON) { tronA = new Actor(TRON.id, byId[TRON.id] || { n: TRON.n, look: danLook(4) }, scene); tronA.root.position.set(TRON.duong[0][0], 0, TRON.duong[0][1]); }
  const tronLai = () => { tronA.root.position.set(TRON.duong[0][0], 0, TRON.duong[0][1]); tronI = 1; tronCho = 1.5; P.root.position.set(...[TRON.ve[0], 0, TRON.ve[1]]); for (const n of nems) scene.remove(n.m); nems.length = 0; };
  const nhinThay = (ox, oz, h, tam, goc, p) => { const dx = p.x - ox, dz = p.z - oz, l = Math.hypot(dx, dz); if (l > tam) return false; let d = Math.atan2(dx, dz) - h; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > goc / 2 && l > .9) return false;
    for (let k = .3; k < l; k += .3) if (vung(ox + dx / l * k, oz + dz / l * k) < 0) return false; return true; };   // tường chắn: đường nhìn phải nằm trong vùng đi được
  function biThay(ai) {
    L.lenThay ??= {}; const n = (L.lenThay[khoa] = (L.lenThay[khoa] || 0) + 1); st.thay = n;
    if (LEN.lo && n === LEN.lo && LEN.coLo) { L.co ??= {}; L.co[LEN.coLo] = 1; bao(LEN.baoLo || 'Bị phát hiện sớm!'); } else bao(`${ai} THẤY! (${n}${LEN.lo ? '/' + LEN.lo : ''}) · Về chỗ nấp`);
    ghiLuu(L); lenDong = .9; lenNghi = 2.4; held.clear(); keys.ax = keys.az = 0;
    setTimeout(() => { const [x, z] = veAnToan(); P.root.position.set(x, 0, z); for (const o of canh) { o.a.root.position.set(o.c.duong[0][0], 0, o.c.duong[0][1]); o.i = 1; o.cho = 0; } }, 700);
  }
  // đồ dựng theo cốt truyện: dung: [{ loai, x, z, h, khi, den }] (vd. xe của Phong dựng ở chỗ vừa chết máy)
  for (const o of data.dung || []) { if (o.den && coDiem(o.den)) continue; if (o.khi && !coDiem(o.khi)) continue; const b = buildProp(o.loai); b.g.position.set(o.x, 0, o.z); b.g.rotation.y = (o.h || 0) * Math.PI / 180; scene.add(b.g); }
  // người qua lại + xe máy
  const qua = data.qua.map((q, i) => { const path = q.duong || q, a = new Actor('qua' + i, { n: q.ten || 'Người qua đường', look: q.look || danLook(i + 3) }, scene);   // qua: [điểm…] hoặc { duong, look, ten, v } (vd. trẻ con chạy chơi)
    a.root.position.set(path[0][0], 0, path[0][1]); a.walk = 1; return { a, path, i: 1, dir: 1, v: q.v || .9 + (i % 3) * .2 }; });
  const xe = data.xe.map(([loai, z], i) => {
    const b = buildProp(loai); scene.add(b.g); const r = new Actor('xe' + i, { n: 'Người đi xe', look: danLook(i + 7) }, scene); b.g.add(r.root); r.root.position.set(0, .2, -.26); r.pose = 'lai';
    const hz = data.xe[i][2] ?? (z > -7 ? 1 : -1), [x0, x1] = data.xeX || [-32, 34]; b.g.position.set(x0 + (i * 16) % (x1 - x0), 0, z); b.g.rotation.y = hz * Math.PI / 2; return { g: b.g, r, dir: hz, v: (data.xeV || 6) + i * .8, x0, x1 };
  });

  // điểm: vòng sáng (điểm tiếp theo), vòng mờ (đã xong, vào lại được), còn lại ẩn
  const diemM = [];
  for (const d of data.diem) {
    const dang = d === next, da = xong.has(d.id) || moPhu(d); if (!dang && !da) continue; if (d.viec && (xong.has(d.id) || (!dang && !moPhu(d)))) continue;   // việc vặt xong thì thôi; việc ở điểm phụ (moPhu) hiện tới khi xong
    if (da && data.diem.some((o) => o !== d && o.x === d.x && o.z === d.z && (o === next || (xong.has(o.id) && data.diem.indexOf(o) > data.diem.indexOf(d))))) continue;   // chung chỗ → chỉ hiện cái mới nhất
    const g = new THREE.Group(); g.position.set(d.x, .03, d.z); scene.add(g);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.75, .95, 32), new THREE.MeshBasicMaterial({ color: dang ? '#ffcf4a' : d.phu && !xong.has(d.id) ? '#5ad0ff' : '#f2ede0', transparent: true, opacity: dang ? .9 : d.phu && !xong.has(d.id) ? .75 : .35, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; g.add(ring);
    ring.visible = false; if (false) { const cot = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 6, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#ffcf4a', transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })); cot.position.y = 3; g.add(cot); }
    diemM.push({ d, g, ring, dang });
  }
  // việc vặt (diem.viec): nhận ở điểm → giữ E ở từng chỗ (bóc giấy, lau kính…) → quay lại điểm báo xong → nhận đồ. Lưu ở xh_luu.viec
  L.viec ??= {};
  // việc đang làm: việc ở điểm phụ đã nhận dở > việc của điểm chính kế tiếp > việc ở điểm phụ đang mở (mỗi lúc chỉ 1 việc)
  const phuViec = data.diem.filter((d) => d.viec && moPhu(d) && !xong.has(d.id));
  let vd = phuViec.find((d) => L.viec[d.id]?.nhan) || (dichD()?.viec && !xong.has(dichD().id) ? dichD() : null) || (next?.viec ? next : null) || phuViec[0] || null, vs = vd ? (L.viec[vd.id] ??= { nhan: 0, xong: [] }) : null;
  const cho = [];
  for (const d of data.diem) if (d.viec) d.viec.cho.forEach((c, i) => {
    const da = xong.has(d.id) || (L.viec[d.id]?.xong || []).includes(i), o = { d, c, i, da, k: da ? 1 : 0, ve: veCho(c.ve) };
    o.ve(o.k); if (d === vd || phuViec.includes(d) || d === next) { o.vong = new THREE.Mesh(new THREE.RingGeometry(.28, .38, 24), new THREE.MeshBasicMaterial({ color: '#7ad8ff', transparent: true, opacity: .9, side: THREE.DoubleSide })); o.vong.rotation.x = -Math.PI / 2; o.vong.position.set(c.x, .04, c.z); o.vong.visible = d === vd && !!vs?.nhan && !da; scene.add(o.vong); }
    cho.push(o);
  });
  // lùa vịt (viec.vit): việc chỉ có 1 "chỗ" ảo – điểm đứng sau đàn để lùa; xong khi đủ con hoặc hết giờ
  const vitCho = vd?.viec.vit ? { d: vd, c: { x: vd.x, z: vd.z, ten: 'Lùa vịt' }, vit: true, da: vs.xong.length > 0 } : null;
  let vit = null;
  const conCho = () => vitCho ? (vitCho.da ? [] : [vitCho]) : cho.filter((o) => o.d === vd && !o.da);
  function veCho(v) {   // vật của 1 chỗ; trả hàm vẽ theo tiến độ k (0 → 1); không có ve thì chỉ là chỗ đứng (hỏi chuyện…)
    if (!v) return () => {};
    const g = new THREE.Group(); g.position.set(...v.p); g.rotation.y = v.ry || 0; scene.add(g);
    const MS = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, ...o });
    if (v.loai === 'bao') {   // bao thóc: nhấc dần lên, xong thì hiện ở chỗ xếp (v.den)
      const bao = new THREE.Mesh(new THREE.BoxGeometry(.52, .36, .34), MS('#c8b080')); bao.position.y = .18; g.add(bao);
      const den = new THREE.Mesh(new THREE.BoxGeometry(.52, .36, .34), MS('#c8b080')); den.position.set(...v.den); den.rotation.y = v.ry || 0; scene.add(den);
      return (k) => { bao.visible = k < 1; bao.position.y = .18 + k * .45; bao.rotation.z = k * .3; den.visible = k >= 1; };
    }
    if (v.loai === 'xa') {    // xả bình xăng: vũng xăng lẫn nước loang dần dưới xe
      const vung = new THREE.Mesh(new THREE.CircleGeometry(.55, 16), MS('#8a7a3a', { transparent: true, opacity: .65, roughness: .2, depthWrite: false })); vung.rotation.x = -Math.PI / 2; g.add(vung);
      return (k) => { vung.visible = k > 0; vung.scale.setScalar(.15 + .85 * k); };
    }
    if (v.loai === 'tre') {   // đứa trẻ trốn: ngồi thu lu ở chỗ trốn; dỗ xong thì về đứng ở v.den (trước lớp)
      const a = new Actor('tre' + v.p.join(), { n: 'Đứa trẻ', look: { h: .62, w: .8, skin: '#c98f5a', hair: '#141218', hs: v.toc || 'short', top: v.ao || '#c8141d', topT: 'tee', pants: '#2a2a2e', shoes: '#5a5048', acc: [], layer: [] } }, scene);
      a.root.position.set(...v.p); a.root.rotation.y = v.ry || 0; a.pose = 'ngoi'; treA.push(a);
      return (k) => { if (k >= 1 && v.den) { a.root.position.set(...v.den); a.pose = 'dung'; a.root.rotation.y = Math.PI; } else { a.root.position.set(...v.p); a.pose = k > .5 ? 'dung' : 'ngoi'; } };
    }
    if (v.loai === 'hoi') {   // hỏi chuyện 1 người đứng ở chợ (v.look ghép vào dáng dân bản); xong thì quay mặt lại
      const a = new Actor('hoi' + v.p.join(), { n: v.n || 'Người trong chợ', look: { h: 1, w: 1, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#2a2a3a', topT: 'ao', pants: '#2a2a2e', shoes: '#5a5048', acc: [], layer: [], ...(v.look || {}) } }, scene);
      a.root.position.set(...v.p); a.root.rotation.y = v.ry || 0; treA.push(a);
      return (k) => { a.pose = k > 0 && k < 1 ? 'vay' : 'dung'; };
    }
    if (v.loai === 'sap') {   // sạp đổ: dựng dần dậy
      const m = new THREE.Group(); g.add(m); const go = MS('#8a6a4a');
      const mat = new THREE.Mesh(new THREE.BoxGeometry(1.6, .08, .9), go); mat.position.y = .8; m.add(mat);
      for (const [x, z] of [[-.7, -.35], [.7, -.35], [-.7, .35], [.7, .35]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(.08, .8, .08), go); c.position.set(x, .4, z); m.add(c); }
      const hang = new THREE.Mesh(new THREE.BoxGeometry(1.2, .25, .6), MS('#c8a040')); hang.position.y = .97; m.add(hang);
      return (k) => { m.rotation.z = (1 - k) * 1.45; m.position.y = (1 - k) * .3; hang.visible = k >= 1; };
    }
    if (v.loai === 'giay') {
      const giay = new THREE.Mesh(new THREE.PlaneGeometry(.36, .48), new THREE.MeshStandardMaterial({ color: '#f2ede0', side: THREE.DoubleSide })); g.add(giay);
      const soc = new THREE.Mesh(new THREE.PlaneGeometry(.32, .07), new THREE.MeshBasicMaterial({ color: '#c8141d' })); soc.position.set(0, .16, .004); g.add(soc);
      const chu = []; for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.26 - (i % 2) * .08, .03), new THREE.MeshBasicMaterial({ color: '#3a3a40' })); m.position.set(0, .12 - i * .08, .004); g.add(m); chu.push(m); }
      return (k) => { const da = k >= 1; giay.material.color.set(da ? '#ffe9a8' : '#f2ede0'); soc.material.color.set(da ? '#2f6e9e' : '#c8141d'); g.rotation.x = da ? 0 : -k * .9; g.position.y = v.p[1] - (da ? 0 : k * .05); };
    }
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(...(v.s || [.4, .4])), new THREE.MeshBasicMaterial({ color: '#5a4a32', transparent: true, opacity: .75, depthWrite: false })); g.add(ban);
    return (k) => { ban.material.opacity = .75 * (1 - k); ban.visible = k < 1; };
  }

  // mũi tên chỉ đường dưới chân Phong
  const mui = new THREE.Mesh(new THREE.ConeGeometry(.22, .6, 3), new THREE.MeshBasicMaterial({ color: '#ffcf4a', transparent: true, opacity: .85 })); mui.rotation.x = Math.PI / 2; const muiG = new THREE.Group(); muiG.add(mui); mui.position.z = 1.1; scene.add(muiG);

  // HUD
  const hud = el('div', 'phoHud', '');
  const chams = []; let dauKhoa = '';
  const viec = el('div', 'phoViec', '', hud), goi = el('div', 'phoGoi', '', hud);
  const capNhat = () => {
    const T = dichD(), nhan = (d) => d.phu ? '<b style="color:#5ad0ff">Việc phụ</b>' : '<b>Việc tiếp</b>', doi = Object.keys(CHUOI).some((k) => buocPhu(k) && moPhu(buocPhu(k))) ? ' <span style="opacity:.6;font-size:12px">· 📋 đổi</span>' : '';
    if (!T && !vs?.nhan) { viec.innerHTML = (!next && TUDO ? '<b>Chơi tự do</b><br><i>Làm nốt việc nhỏ, chụp lại ảnh vùng · Tab: Nhật ký</i>' : data.het || '<b>Xong phần phố</b><br><i>Đi dạo tuỳ thích</i>') + doi; return; }
    const n = vd?.viec.cho.length, con = vs ? conCho().length : 0;
    viec.innerHTML = vitCho && vs?.nhan && con ? `<b>Lùa vịt</b> vào chuồng tre: ${vit ? vit.vao : 0}/${vd.viec.vit.n} · <span id="phoVitT">${vit ? Math.ceil(vit.t) : ''}</span> s<br><i>đi vòng ra sau đàn, vịt chạy tránh mình</i> · <span id="phoM"></span>`
      : vs?.nhan ? (con ? `${nhan(vd)} ${vd.viec.ten} (${n - con}/${n})<br><i>giữ E ở chỗ sáng xanh</i> · <span id="phoM"></span>` : `${nhan(vd)} Báo xong: ${vd.ten}<br><i>${vd.o}</i> · <span id="phoM"></span>`)
      : `${nhan(T)} ${T.ten}<br><i>${T.o}</i> · <span id="phoM"></span>${doi}`;
    const kt = theoK && buocPhu(theoK); if (kt && !moPhu(kt) && !vs?.nhan) viec.innerHTML += `<br><span style="color:#5ad0ff;font-size:12px">Việc phụ "${diemId[theoK].ten}" đang chờ: ${kt.qm ? 'cần Quý mến ' + kt.qm : 'làm tiếp mạch chính trước'}</span>`;
    viec.style.borderLeftColor = (vs?.nhan ? vd : T)?.phu ? '#5ad0ff' : '#ffcf4a'; mui.material.color.set(viec.style.borderLeftColor);
    veTheo();
  };
  // 📋 cột sáng xanh ở bước phụ đang theo + dấu "!" xanh trên đầu người giao việc phụ chưa làm (không có người thì trên điểm)
  // 📋 dấu nhiệm vụ trên đầu người giao việc (không có người thì nổi trên điểm): ! vàng = chính, ! xanh = phụ, ? = việc xong, quay lại báo. Không vẽ vòng / cột ở khu vực.
  const texDau = {}, dauTex = (ch, mau) => texDau[ch + mau] ??= (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 96; const x = c.getContext('2d');
    x.font = '900 84px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 12; x.strokeStyle = '#1a120a'; x.strokeText(ch, 32, 52); x.fillStyle = mau; x.fillText(ch, 32, 52);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  function veTheo() {
    const ds = [];
    for (const o of diemM) { const d = o.d; if (TRON && d.id === TRON.diem) continue;
      const dangViec = vs?.nhan && vd === d; if (dangViec && conCho().length) continue;   // đang làm dở: dấu nằm ở chỗ sáng xanh, không trên người
      if (!(o.dang || (d.phu && !xong.has(d.id) && moPhu(d))) && !dangViec) continue;
      ds.push([d, dangViec ? '?' : '!', d.phu ? '#5ad0ff' : '#ffcf4a']); }
    const k = ds.map(([d, c, m]) => d.id + c + m).join(); if (k === dauKhoa) return; dauKhoa = k;
    for (const c of chams) c.removeFromParent(); chams.length = 0;
    for (const [d, ch, mau] of ds) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dauTex(ch, mau), depthTest: false })); sp.scale.set(.42, .63, 1); sp.renderOrder = 9; sp.userData.y0 = 0;
      const ng = npcs.find((o) => o.n.den === d.id || (o.n.id === d.nguoi));
      if (ng) { sp.userData.y0 = ng.a.pose === 'ngoi' ? 1.75 : 2.3; ng.a.root.add(sp); } else { sp.userData.y0 = 2.1; sp.position.set(d.x, 2.1, d.z); scene.add(sp); }
      sp.position.y = sp.userData.y0; chams.push(sp);
    }
  }
  function moNhiemVu() {
    if (document.getElementById('phoNV')) return; noiDang = true; held.clear();
    const o = el('div', 'phoNV', 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:#f4ecd8;color:#2a1e14;padding:14px 16px;border-radius:10px;width:min(460px,92vw);max-height:80vh;overflow:auto;font:14px system-ui;box-shadow:0 8px 30px #0008');
    const dong = () => { o.remove(); noiDang = false; removeEventListener('keydown', kE, true); }, kE = (e) => { if (['Escape', 'Tab'].includes(e.code)) { e.preventDefault(); e.stopImmediatePropagation(); dong(); } };
    const dongNV = (k, ten, buoc, tt, mo) => `<button data-k="${k}" ${mo ? '' : 'disabled'} style="display:block;width:100%;text-align:left;margin:6px 0;padding:8px 10px;border-radius:8px;border:2px solid ${(k === '' ? !theoK : theoK === k) ? (k ? '#2a8ab0' : '#c89a1a') : '#0002'};background:${mo ? '#fffaf0' : '#e8e0cc'};font:14px system-ui;color:#2a1e14;cursor:${mo ? 'pointer' : 'default'};opacity:${mo ? 1 : .55}"><b style="color:${k ? '#2a7aa0' : '#a8780a'}">${k ? 'Phụ' : 'Chính'}</b> ${ten}<br><span style="font-size:12px;opacity:.8">${buoc}</span> <span style="float:right;font-size:12px">${tt}</span></button>`;
    let h = '<b style="font-size:17px">📋 Nhiệm vụ</b><div style="font-size:12px;opacity:.7;margin:2px 0 6px">Bấm một dòng để theo (mũi tên + ô việc chỉ tới đó). Tab / Esc đóng.</div>';
    h += next ? dongNV('', next.ten, next.o, !theoK ? '▶ đang theo' : '', 1) : '<div style="margin:6px 0;opacity:.7">Mạch chính: xong phần này</div>';
    for (const [k, ds] of Object.entries(CHUOI)) {
      const b = buocPhu(k), da = ds.filter((d) => xong.has(d.id)).length, mo = b && moPhu(b), batDau = da > 0 || (L.viec[ds[0].id]?.nhan);
      if (!mo && !batDau) continue;   // chỉ hiện việc phụ đang mở hoặc đã bắt đầu
      h += dongNV(k, diemId[k].ten, b ? `Bước ${da + 1}/${ds.length}: ${b.ten} – ${b.o}` : `Xong cả ${ds.length} bước`, !b ? '✓ xong' : theoK === k ? '▶ đang theo' : mo ? '' : (b.qm ? 'cần QM ' + b.qm : 'chờ mạch chính'), !!mo);
    }
    o.innerHTML = h + '<button id="phoNVd" style="width:100%;margin-top:8px;padding:8px;border:0;border-radius:8px;background:#c8382a;color:#fff;font:700 14px system-ui;cursor:pointer">Đóng</button>';
    for (const b of o.querySelectorAll('[data-k]')) b.onclick = () => { if (vs?.nhan) { bao('Làm xong việc đang dở trước đã'); return; } theo(b.dataset.k || null); dong(); bao(b.dataset.k ? 'Theo việc phụ: ' + diemId[b.dataset.k].ten : 'Theo nhiệm vụ chính'); };
    o.querySelector('#phoNVd').onclick = dong; setTimeout(() => addEventListener('keydown', kE, true), 100);
  }
  viec.style.pointerEvents = 'auto'; viec.style.cursor = 'pointer'; viec.title = 'Bấm để chọn nhiệm vụ theo'; viec.onclick = moNhiemVu;
  capNhat(); veTheo();
  // túi đồ: dải ô góc phải, bấm ô xem tên / mô tả; mở từ menu Tab
  const tuiEl = el('div', 'phoTui', ''), tuiMo = el('div', 'phoTuiMo', '');
  let tuiChon = null;
  function veTui() {
    const T = docLuu().tui || {}, ds = Object.entries(T).filter(([k, v]) => v > 0 && DO[k]);
    tuiEl.innerHTML = '<b>Túi</b>' + (ds.length ? '' : '<i>trống</i>');
    for (const [k, v] of ds) { const b = document.createElement('button'); b.innerHTML = `${DO[k].icon}<span>${v > 1 ? '×' + v : ''}</span>`; b.title = DO[k].ten; b.onclick = (e) => { e.stopPropagation(); tuiChon = tuiChon === k ? null : k; veMo(); }; tuiEl.appendChild(b); }
    st.tui = T; veMo();
  }
  function veMo() { const d = DO[tuiChon]; tuiMo.style.display = d ? '' : 'none'; if (d) tuiMo.innerHTML = `<b>${d.icon} ${d.ten}</b><br>${d.mo}`; }
  const moTui = () => { tuiEl.classList.toggle('dong'); tuiChon = null; veMo(); };   // túi đồ, nhật ký, manh mối: mở từ menu Tab (bỏ phím lẻ I / J / B cho khỏi bấm nhầm)
  /* ---- 📷 điểm chụp tự do (src/diem-chup.js): biểu tượng máy ảnh nổi trên điểm (trừ góc ẩn); E chụp – điện thoại mờ, máy Mai nét ---- */
  const CHUP = DIEM_CHUP[khoa] || [], coMai = () => !!docLuu().co?.mai_nhap_doan, iconChup = [];
  { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'); c.font = '48px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('📷', 32, 36);
    const tex = new THREE.CanvasTexture(cv), mat = new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true });
    for (const o of CHUP) { if (o.an) continue; const sp = new THREE.Sprite(mat); sp.scale.set(.7, .7, .7); sp.position.set(o.x, 2.1, o.z); sp.renderOrder = 9; scene.add(sp); iconChup.push([sp, o]); } }
  const veIconChup = () => { const C = docLuu().chup || {}, m = coMai(); for (const [sp, o] of iconChup) { const a = C[o.vung + ':' + o.id]; sp.visible = !a || (m && !a.net); } };
  veIconChup();
  function chupAnh(o) {
    const net = coMai(), w = 320, h = Math.round(w * innerHeight / innerWidth), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
    const an = iconChup.map(([sp]) => [sp, sp.visible]); for (const [sp] of an) sp.visible = false;   // không chụp dính biểu tượng
    try { renderer.render(scene, camera); if (!net) c.filter = 'blur(1.6px) saturate(.8)'; c.drawImage(renderer.domElement, 0, 0, w, h); } catch { /* trình duyệt chặn */ }
    const L2 = docLuu(); L2.chup ??= {}; L2.chup[o.vung + ':' + o.id] = { ten: o.ten, hinh: cv.toDataURL('image/jpeg', .7), net, t: Date.now() };
    const tong = chupCuaVung(o.vung), du = tong.every((d) => L2.chup[d.vung + ':' + d.id]), moiDu = du && !L2.co?.['chup_du_' + o.vung];
    if (moiDu) { L2.co ??= {}; L2.co['chup_du_' + o.vung] = 1; }
    ghiLuu(L2); veIconChup(); st.chup = (st.chup || 0) + 1;
    const fl = el('div', '', 'position:fixed;inset:0;background:#fff;z-index:60;pointer-events:none;transition:opacity .5s'); requestAnimationFrame(() => { fl.style.opacity = 0; setTimeout(() => fl.remove(), 600); });
    const n = tong.filter((d) => L2.chup[d.vung + ':' + d.id]).length;
    bao(`📷 "${o.ten}"${net ? ' – máy Mai, nét' : ' – điện thoại, hơi mờ'} · ${VUNG_CHUP[o.vung].ten} ${n}/${tong.length}${o.an ? ' · tìm được góc ẩn!' : ''}`);
    if (moiDu) setTimeout(() => bao(net ? `Mai: "${VUNG_CHUP[o.vung].mai}"` : `📷 Đủ ảnh ${VUNG_CHUP[o.vung].ten}! Có máy Mai thì chụp lại cho nét.`), 2600);
  }
  /* ---- 🔧 tiệm sửa xe (data.tiem): đổi món ăn trong túi lấy xăng cho quãng sau / săm / can xăng; phụ thợ 1 lần mỗi tiệm = xăng miễn phí ---- */
  const TIEM = data.tiem || null, AN = ['xoi', 'banh_mi', 'che', 'ca_kho', 'banh_can', 'gao_ben', 'ca_tuoi'];
  if (TIEM && !TIEM.nguoi) { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const c = cv.getContext('2d'); c.fillStyle = '#f2ede0'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#c8141d'; c.font = 'bold 50px system-ui'; c.textAlign = 'center'; c.fillText('SỬA XE', 128, 66);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), side: THREE.DoubleSide })); sg.position.set(TIEM.x, 1.5, TIEM.z); sg.rotation.y = (TIEM.h || 0) * Math.PI / 180; scene.add(sg);
    const lop = new THREE.Mesh(new THREE.TorusGeometry(.3, .1, 6, 14), new THREE.MeshLambertMaterial({ color: '#1a1a1a' })); lop.position.set(TIEM.x + .5, .32, TIEM.z + .3); scene.add(lop);
    const cot = new THREE.Mesh(new THREE.BoxGeometry(.07, 1.3, .07), new THREE.MeshLambertMaterial({ color: '#6a4a30' })); cot.position.set(TIEM.x, .65, TIEM.z - .02); scene.add(cot); }
  const doiTiem = (i) => {   // → câu trả lời; i: 0 xăng chặng sau, 1 săm, 2 can xăng, 3 phụ thợ
    const L2 = docLuu(), T = L2.tui || {}, an = AN.filter((k) => T[k] > 0), tra = (n) => { for (let j = 0; j < n; j++) { const k = AN.find((k2) => (L2.tui[k2] || 0) > 0); L2.tui[k]--; } };
    L2.xe ??= {}; const pt = L2.xe.phu?.[khoa];
    if (i === 3) { if (pt) return 'Hôm nay phụ rồi. Cảm ơn nhé.'; L2.xe.phu = { ...(L2.xe.phu || {}), [khoa]: 1 }; L2.xe.xang = 30; ghiLuu(L2); return 'Lau xích, bơm lốp giỏi đấy. Chú đổ cho bình xăng đầy – chặng sau đi xa thoải mái.'; }
    const can = [1, 2, 1][i], tong = an.reduce((t, k) => t + T[k], 0);
    if (i === 0 && L2.xe.xang) return 'Bình đầy rồi, đổ nữa tràn ra.';
    if (i === 1 && (T.sam || 0) >= 2) return 'Hai cái săm dự phòng là đủ rồi, mang nặng xe.';
    if (i === 2 && (T.can_xang || 0) >= 2) return 'Hai can là đủ. Chở thêm cháy xe đấy.';
    if (tong < can) return `Chú không lấy tiền, nhưng ${can > 1 ? 'hai' : 'một'} món ăn thì phải có. Đi chợ, giúp ai đó rồi quay lại.`;
    tra(can); if (i === 0) L2.xe.xang = 30; else themDo(L2, i === 1 ? { sam: 1 } : { can_xang: 1 }); ghiLuu(L2); veTui(); st.tiem = (st.tiem || 0) + 1;
    return ['Đổ đầy rồi. Chặng sau xe có thêm xăng.', 'Săm mới đây. Có bộ đồ nghề thì thủng giữa đường tự thay được (R).', 'Can xăng đầy. Cạn giữa đường thì đổ (R).'][i];
  };
  function moTiem() {
    noiDang = true; const o = el('div', 'tiemUI', 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:#f4ecd8;color:#2a1e14;padding:16px 18px;border-radius:10px;width:min(440px,92vw);font:15px system-ui;box-shadow:0 8px 30px #000a');
    const ve = (cau) => { const T = docLuu().tui || {}, an = AN.filter((k) => T[k] > 0).map((k) => `${DO[k]?.ten || k} ×${T[k]}`).join(', ') || 'không có món ăn nào';
      o.innerHTML = `<b style="font-size:18px">🔧 ${TIEM.ai}</b><div style="margin:6px 0 10px;font-style:italic">"${cau || TIEM.noi || 'Xe cộ thế nào? Ở đây đổi đồ, không lấy tiền.'}"</div><div style="font-size:13px;margin-bottom:8px">Túi: ${an} · săm ${T.sam || 0} · can xăng ${T.can_xang || 0}${T.do_nghe ? ' · có đồ nghề' : ''}</div>
      ${[['⛽ Đổ đầy bình cho chặng sau', '1 món ăn'], ['🛞 Săm dự phòng', '2 món ăn'], ['🛢️ Can xăng dự phòng', '1 món ăn'], ['🧽 Phụ thợ lau xe', 'việc vặt · 1 lần']].map(([t, g], i) => `<button data-i="${i}" style="display:flex;justify-content:space-between;width:100%;margin:5px 0;padding:9px 12px;border:0;border-radius:8px;background:#2a1e14;color:#fff;font:600 15px system-ui;cursor:pointer"><span>${t}</span><span style="opacity:.7">${g}</span></button>`).join('')}
      <button id="tiemDong" style="width:100%;margin-top:6px;padding:8px;border:0;border-radius:8px;background:#c8382a;color:#fff;font:700 15px system-ui;cursor:pointer">Xong (E)</button>`;
      for (const b of o.querySelectorAll('[data-i]')) b.onclick = () => ve(doiTiem(+b.dataset.i)); o.querySelector('#tiemDong').onclick = dong; };
    const dong = () => { o.remove(); noiDang = false; removeEventListener('keydown', kE); }, kE = (e) => { if (e.code === 'KeyE' || e.code === 'Escape') { e.stopPropagation(); dong(); } };
    ve(); setTimeout(() => addEventListener('keydown', kE), 200);
  }
  /* ---- 📌 bảng manh mối (src/manh-moi.js): nút 📌 hoặc menu Tab; điểm `chan` (rời vùng) cần kết luận; báo khi có thẻ mới ---- */
  let moMM = null; const MM = MANH[khoa], chanMM = (d) => MM && d.id === MM.chan && !xong.has(d.id) && !coKet(khoa) && !TUDO;
  if (MM) {
    const b = el('button', 'phoMM'); b.textContent = '📌'; b.title = 'Bảng manh mối (Tab)';
    b.style.cssText = 'position:fixed;right:58px;top:54px;z-index:25;font-size:20px;padding:4px 8px;border-radius:10px;border:0;background:#141218cc;color:#fff;cursor:pointer';
    const mo = () => { noiDang = true; moBangManhMoi(khoa, () => { noiDang = false; }); };
    b.onclick = mo; moMM = mo;
    const Lm = docLuu(), n = theCo(khoa, Lm).length, da = Lm.mmThay?.[khoa] || 0;
    if (n > da) { Lm.mmThay = { ...(Lm.mmThay || {}), [khoa]: n }; ghiLuu(Lm); setTimeout(() => bao(`📌 Có ${n - da} manh mối mới – Tab → Manh mối / nút 📌 để ghép`), 2500); b.style.boxShadow = '0 0 0 3px #ffcf4a'; }
  }
  { const b = el('button', 'phoNk'); b.textContent = '📔'; b.title = 'Nhật ký (Tab)'; b.style.cssText = 'position:fixed;right:10px;top:54px;z-index:25;font-size:20px;padding:4px 8px;border-radius:10px;border:0;background:#141218cc;color:#fff'; b.onclick = () => moNhatKy(); document.body.appendChild(b); }
  const menu = el('div', 'phoMenu', ''); menu.className = 'panel hide';
  menu.innerHTML = `<h2>${data.ten}</h2><p class="ln">Đã xong ${xong.size}/${data.diem.length} việc</p><button class="big" id="phoTiep">Đi tiếp</button><button id="phoVe">Về menu</button><button id="phoXoa">Chơi lại phần phố (xoá tiến độ)</button>`;
  { const tab = document.createElement('div'); tab.style.cssText = 'display:flex;gap:6px;margin:6px 0 10px'; const nut = (t, f) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'flex:1;padding:8px 4px;font:700 14px system-ui'; b.onclick = () => { menu.classList.add('hide'); f(); }; tab.appendChild(b); };
    nut('📋 Nhiệm vụ', moNhiemVu); nut('🎒 Ẩn / hiện túi', moTui); nut('📔 Nhật ký', moNhatKy); if (moMM) nut('📌 Manh mối', moMM); menu.querySelector('.ln').after(tab); }
  const pause = () => menu.classList.toggle('hide');
  $('phoTiep').onclick = pause; $('phoVe').onclick = () => { location.search = ''; };
  $('phoXoa').onclick = () => { const l = docLuu(); delete l.pho; delete l.viec; delete l.do; delete l.tui; ghiLuu(l); location.reload(); };
  const b7 = document.querySelector('#btns .b7'); if (b7) b7.innerHTML = 'Nói<br>Vào';

  // điều khiển
  const held = new Set(), keys = { ax: 0, az: 0, run: false, down(k) { if (held.has(k)) return; held.add(k); if (k === 'KeyE') act(); }, up(k) { held.delete(k); } };
  addEventListener('keydown', (e) => { if (e.code === 'Escape' || e.code === 'Tab') { e.preventDefault(); if (!e.repeat) pause(); return; } if (!e.repeat) keys.down(e.code); });   // Tab / Esc: menu (túi đồ · nhật ký · manh mối · về menu)
  addEventListener('keyup', (e) => keys.up(e.code)); addEventListener('blur', () => held.clear());
  if (matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)) makeTouch(keys, pause);
  const dir = () => {
    let x = keys.ax, z = keys.az;
    if (held.has('KeyA') || held.has('ArrowLeft')) x -= 1; if (held.has('KeyD') || held.has('ArrowRight')) x += 1;
    if (held.has('KeyW') || held.has('ArrowUp')) z -= 1; if (held.has('KeyS') || held.has('ArrowDown')) z += 1;
    const l = Math.hypot(x, z); return l ? [x / l, z / l] : [0, 0];
  };

  // va chạm: trong vùng đi được, ngoài vật chắn và người đứng
  const vung = (x, z, m = 0) => data.dat.findIndex(([a, b, c, d]) => x > a + m && x < c - m && z > b + m && z < d - m);
  const thoang = (x, z) => vung(x, z) >= 0 && !data.chan.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r + .28) && !(data.chanHop || []).some(([a, b, c, d]) => x > a - .28 && x < c + .28 && z > b - .28 && z < d + .28) && !npcs.some((o) => Math.hypot(x - o.a.root.position.x, z - o.a.root.position.z) < .55);
  // đường đi giữa các vùng (mũi tên chỉ tới cửa vùng kề trước): cửa = điểm chung của 2 hình chữ nhật chạm nhau
  const cua = (i, j) => { const [a, b, c, d] = data.dat[i], [e, f, g, h] = data.dat[j], x0 = Math.max(a, e), x1 = Math.min(c, g), z0 = Math.max(b, f), z1 = Math.min(d, h); return x0 <= x1 && z0 <= z1 ? [(x0 + x1) / 2, (z0 + z1) / 2] : null; };
  function huong(x, z, tx, tz) {
    const s = vung(x, z, 0), t = vung(tx, tz, 0); if (s < 0 || t < 0 || s === t) return [tx, tz];
    const prev = { [s]: -1 }, q = [s]; while (q.length) { const u = q.shift(); if (u === t) break; data.dat.forEach((_, v) => { if (prev[v] === undefined && cua(u, v)) { prev[v] = u; q.push(v); } }); }
    if (prev[t] === undefined) return [tx, tz]; let v = t; while (prev[v] !== s) v = prev[v];
    // cửa có thể là cả một cạnh chung: lấy điểm trên cạnh đó gần đích nhất (chừa mép)
    const [a, b, c, d] = data.dat[s], [e, f, g, h] = data.dat[v], kep = (t, lo, hi) => { const m = Math.min(.8, (hi - lo) / 2); return Math.min(Math.max(t, lo + m), hi - m); };
    const cx = kep(tx, Math.max(a, e), Math.min(c, g)), cz = kep(tz, Math.max(b, f), Math.min(d, h));
    if (Math.hypot(cx - x, cz - z) < 1) return [Math.min(Math.max(tx, e + .4), g - .4), Math.min(Math.max(tz, f + .4), h - .4)];   // tới cửa rồi → hướng về đích, kẹp trong vùng kế (vùng chữ nhật nên đi thẳng được)
    return [cx, cz];
  }

  // đích của mũi tên: chỗ việc vặt gần nhất chưa xong, hoặc điểm tiếp theo
  const dich = () => { const p = P.root.position, c = vs?.nhan ? conCho().sort((a, b) => Math.hypot(p.x - a.c.x, p.z - a.c.z) - Math.hypot(p.x - b.c.x, p.z - b.c.z))[0] : null; return c ? [c.c.x, c.c.z] : vs?.nhan && vd && !xong.has(vd.id) ? [vd.x, vd.z] : dichD() ? [dichD().x, dichD().z] : [p.x, p.z]; };   // xong hết chỗ thì chỉ về điểm báo xong
  // nói chuyện / vào điểm
  const ui = dialogUI(auto); let noiDang = false, giu = null;
  function gan() {
    const p = P.root.position;
    if (vs?.nhan && !vitCho) { const c = conCho().map((o) => [o, Math.hypot(p.x - o.c.x, p.z - o.c.z)]).filter(([, l]) => l < .7).sort((a, b) => a[1] - b[1])[0]; if (c) return { loai: 'cho', o: c[0], ten: c[0].c.ten + ' (giữ E)' }; }
    let d = diemM.filter((o) => !(TRON && o.d.id === TRON.diem) && Math.hypot(p.x - o.d.x, p.z - o.d.z) < 1.2 && !(o.d === vd && vs.nhan && conCho().length)).sort((a, b) => b.dang - a.dang)[0];   // điểm đang mở được ưu tiên hơn điểm cũ ở gần
    const n = npcs.map((o) => [o, Math.hypot(p.x - o.a.root.position.x, p.z - o.a.root.position.z)]).filter(([, l]) => l < 1.9).sort((a, b) => a[1] - b[1])[0];
    if (!d && n?.[0].n.den) { const dd = diemM.find((o) => o.d.id === n[0].n.den && (o.dang || (o.d.phu && !xong.has(o.d.id))) && !(TRON && o.d.id === TRON.diem)); if (dd) d = dd; }   // người giao việc (den = điểm đang mở): bấm E vào người = vào điểm, khỏi phải đứng đúng vòng
    const tm = TIEM && (!TIEM.khi || xong.has(TIEM.khi)) && (TIEM.nguoi ? n && n[0].n.id === TIEM.nguoi : Math.hypot(p.x - TIEM.x, p.z - TIEM.z) < 1.4); if (tm && (!d || (xong.has(d.d.id) && !d.dang && (!n || n[1] < Math.hypot(p.x - d.d.x, p.z - d.d.z))))) return { loai: 'tiem', o: TIEM, ten: '🔧 Sửa xe: ' + TIEM.ai };
    if (d && chanMM(d.d)) return { loai: 'diem', o: d.d, chanMM: 1, ten: '📌 Cần kết luận manh mối: ' + d.d.ten };
    if (d) return { loai: 'diem', o: d.d, ten: d.d.viec ? (vs.nhan ? 'Báo xong: ' : 'Nhận việc: ') + d.d.ten : (d.dang || !xong.has(d.d.id) ? 'Vào: ' : 'Vào lại: ') + d.d.ten };
    const ch = CHUP.find((o) => Math.hypot(p.x - o.x, p.z - o.z) < 1); if (ch) { const cu = docLuu().chup?.[ch.vung + ':' + ch.id]; return { loai: 'chup', o: ch, ten: (cu ? (cu.net || !coMai() ? '📷 Chụp lại: ' : '📷 Chụp nét bằng máy Mai: ') : '📷 Chụp: ') + ch.ten }; }
    if (n) return { loai: 'nguoi', o: n[0], ten: 'Nói chuyện: ' + n[0].a.name };
    const v = (data.vat || []).find((o) => Math.hypot(p.x - o.x, p.z - o.z) < 1.5); if (v) return { loai: 'vat', o: v, ten: 'Xem: ' + v.ten };
    const tr = (data.tram || []).find((o) => (!o.khi || xong.has(o.khi)) && Math.hypot(p.x - o.x, p.z - o.z) < 1.4); if (tr) return { loai: 'tram', o: tr, ten: 'Băng bó: ' + tr.ten };
    const cc = (data.canCu || []).find((o) => (!o.khi || xong.has(o.khi)) && Math.hypot(p.x - o.x, p.z - o.z) < 1.6); if (cc) return { loai: 'cancu', o: cc, ten: 'Căn cứ: ' + cc.ten };
    return null;
  }
  async function act() {
    if (noiDang || !menu.classList.contains('hide')) return; const g = gan(); if (!g) return;
    if (g.loai === 'cho') { giu = g.o; P.pose = 'vay'; return; }
    if (g.loai === 'cancu') { moCanCu(g.o); return; }
    if (g.loai === 'tram') {   // trạm y tế (data.tram): nhận 1 băng gạc; nhận lại sau 3 điểm mới hoặc 10 phút
      const L2 = docLuu(), k = khoa + ':' + g.o.ten, da = L2.tramDa?.[k], n = (L2.pho || []).length;
      if ((L2.tui?.bang_gac || 0) >= 2) { bao('Túi còn 2 cuộn băng gạc rồi'); return; }
      if (da && n - da.n < 3 && Date.now() - da.t < 600000) { bao(`${g.o.ai || 'Y sĩ'}: "Vừa băng rồi mà. Đi đánh thêm đi rồi ghé."`); return; }
      themDo(L2, { bang_gac: 1 }); L2.tramDa ??= {}; L2.tramDa[k] = { n, t: Date.now() }; ghiLuu(L2); veTui(); st.tram = (st.tram || 0) + 1;
      bao(`🩹 ${g.o.ai || 'Y sĩ'}: "${g.o.noi || 'Ngồi xuống, cô băng cho.'}" · +1 Băng gạc (H trong trận)`); return;
    }
    if (g.loai === 'diem' && !g.o.viec && g.o.mo.startsWith('pho=')) {   // điểm sang bản đồ đi bộ khác (vd. đột nhập văn phòng): ghi xong luôn rồi chuyển
      st.di = g.o.mo; if (auto) return; L.pho = [...new Set([...(L.pho || []), g.o.id])]; if (g.o.buoi && L.co?.dong_ho_3_ngay) troiBuoi(L, g.o.buoi, g.o.id); ghiLuu(L); diTo(g.o.mo, g.o.ten); return;
    }
    if (g.loai === 'chup') { chupAnh(g.o); return; }
    if (g.loai === 'tiem') { moTiem(); return; }
    if (g.chanMM) { st.chanMM = 1; bao(`📌 Khoa: "Chưa rõ Tùng bị đưa đi đâu. Ghép manh mối đã." – Tab → Manh mối, hoặc nút 📌`); return; }
    if (g.loai === 'diem' && DH && g.o.id === DH.xong) { const l = docLuu(); l.co ??= {}; if (dhCon !== null) l[DH.khoa] = dhCon; if ((l[DH.khoa] ?? DH.phut) > 0) l.co[DH.kip] = 1; else delete l.co[DH.kip]; ghiLuu(l); }
    if (g.loai === 'diem' && g.o.noiNhanh) {   // thoại nhanh ngay trên bản đồ (không dựng cảnh): noiNhanh [[ai, câu]], co [cờ]
      st.di = 'noi:' + g.o.id; noiDang = true; held.clear(); keys.ax = keys.az = 0;
      const mau = (n) => npcs.find((o) => o.a.name === n)?.a.color || (n === 'Phong' ? P.color : '#7a5232');
      if (!auto) for (const [n, line] of g.o.noiNhanh) await ui.say({ name: n, line }, mau(n));
      L.pho = [...new Set([...(L.pho || []), g.o.id])]; if (g.o.co) { L.co ??= {}; for (const c of g.o.co) L.co[c] = 1; } ghiLuu(L);
      if (!auto) diTo(`pho=${khoa}&tu=${g.o.id}`, '', '', { thay: true }); else noiDang = false; return;
    }
    if (g.loai === 'diem' && !g.o.viec) { st.di = g.o.mo; if (!auto) diTo(`${g.o.mo}&ve=pho&diem=${g.o.id}&pho=${g.o.sang || khoa}${g.o.buoi ? '&buoi=' + g.o.buoi : ''}`, g.o.ten, g.o.o); return; }   // sang: xong thì về bản đồ khác (vd. Đường 1 → làng)
    noiDang = true; held.clear(); keys.ax = keys.az = 0;
    if (g.loai === 'diem' && g.o !== vd) {   // nhận việc khác (điểm phụ ↔ điểm chính) khi chưa nhận việc nào
      if (vs?.nhan || vitCho) { bao('Làm xong việc đang dở trước đã'); noiDang = false; return; }
      vd = g.o; vs = (L.viec[vd.id] ??= { nhan: 0, xong: [] });
    }
    if (g.loai === 'diem') {   // việc vặt: nhận hoặc báo xong
      const V = g.o.viec, mau = (n) => npcs.find((o) => o.a.name === n)?.a.color || (n === 'Phong' ? P.color : '#7a5232');
      const doc = async (ls) => { for (const [n, line, cu] of ls) await ui.say({ name: n, line, cu }, mau(n)); };
      if (!vs.nhan) { await doc(V.truoc); vs.nhan = 1; if (g.o.phu) theoK = gocPhu(g.o).id, L.theo[khoa] = theoK; ghiLuu(L); veTheo?.(); capNhat(); bao('Việc mới: ' + V.ten); cho.forEach((o) => { if (o.vong) o.vong.visible = o.d === vd && !o.da; }); if (vitCho) batVit(); }
      else { await doc(V.vit && (vs.vit ?? 0) < V.vit.n ? [...(V.vit.thieu || []), ...V.sau.slice(V.vit.bo || 0)] : V.sau); themDo(L, V.do); if (V.qm) L.qm = (L.qm || 0) + V.qm; if (V.co) { L.co ??= {}; for (const c of V.co) L.co[c] = 1; } veTui(); L.pho = [...new Set([...(L.pho || []), g.o.id])]; ghiLuu(L); bao(V.goi || 'Xong!'); st.di = 'viec:' + g.o.id;
        if (!auto) setTimeout(() => diTo(`pho=${khoa}&tu=${g.o.id}`, '', '', { thay: true }), 1400); }
      st.noi++; noiDang = false; return;
    }
    if (g.loai === 'nguoi') {
      const o = g.o, a = o.a, line = o.noi[o.k++ % o.noi.length];
      a.nhin = P; P.nhin = a; a.noi = 1.6;
      if (a.pose !== 'ngoi') { const q = P.root.position; a.root.rotation.y = Math.atan2(q.x - a.root.position.x, q.z - a.root.position.z); }
      P.root.rotation.y = Math.atan2(a.root.position.x - P.root.position.x, a.root.position.z - P.root.position.z);
      await ui.say({ name: a.name, line }, a.color);
      // đổi đồ (nguoi.doi: [{ can: { khoá: số }, ra: { khoá: số }, noi, lan, qm }]): có đủ đồ thì đổi luôn món đầu tiên đổi được; lan = số lần tối đa
      for (const d of o.n.doi || []) {
        const L2 = docLuu(), k = o.n.id + ':' + Object.keys(d.ra).join(','), da = L2.doi?.[k] || 0;
        if ((d.lan && da >= d.lan) || (d.qm && (L2.qm || 0) < d.qm) || !Object.entries(d.can).every(([m, n]) => (L2.tui?.[m] || 0) >= n)) continue;
        await ui.say({ name: a.name, line: d.noi }, a.color);
        themDo(L2, Object.fromEntries(Object.entries(d.can).map(([m, n]) => [m, -n]))); themDo(L2, d.ra); L2.doi ??= {}; L2.doi[k] = da + 1; ghiLuu(L2); veTui();
        bao('Đổi: ' + Object.entries(d.can).map(([m, n]) => `−${n} ${DO[m]?.ten || m}`).join(', ') + ' → ' + Object.entries(d.ra).map(([m, n]) => `+${n} ${DO[m]?.ten || m}`).join(', ')); st.doi = (st.doi || 0) + 1; break;
      }
      a.nhin = P.nhin = null; if (a.pose !== 'ngoi') a.root.rotation.y = o.h0;
    } else { for (const line of g.o.noi) await ui.say({ name: g.o.ai || g.o.ten, line }, '#7a5232'); }
    st.noi++; noiDang = false;
  }

  // ẩn nhà che máy quay: nhà chứa máy, nhà cắt tia máy → Phong, nhà quay mặt về máy nằm phía trước Phong
  const boxes = set.nha.map((g) => { g.updateMatrixWorld(true); return { g, b: new THREE.Box3().setFromObject(g).expandByScalar(-.05), mat: Math.abs(Math.abs(g.rotation.y) - Math.PI) < .01, cz: g.position.z }; });   // mat: nhà quay mặt về phía máy (−z) – nằm giữa máy và Phong thì ẩn
  const ray = new THREE.Ray(), tmp = new THREE.Vector3(), hv = new THREE.Vector3();

  const st = { pos: [0, 0], next: next?.id || null, gan: null, noi: 0, di: null, an: 0, cho: 0 };
  // điểm tự mở (tudong): vừa vào bản đồ là chạy luôn (vd. cắt cảnh đến làng)
  // vừa xong điểm ở đúng chỗ điểm kế tiếp (vd. cảnh "Lên xe rời phố" → Đường 1): đi tiếp luôn, khỏi bấm E lần nữa
  const vuaXong = data.diem.find((d) => d.id === new URLSearchParams(location.search).get('tu'));
  if (next && !next.tudong && next.mo && !next.viec && !next.noiNhanh && vuaXong && vuaXong !== next && Math.hypot(vuaXong.x - next.x, vuaXong.z - next.z) < .6) next.tudong = 1;
  if (next?.tudong && next.mo) { st.di = next.mo; if (!auto) setTimeout(() => diTo(`${next.mo}&ve=pho&diem=${next.id}&pho=${next.sang || khoa}${next.buoi ? '&buoi=' + next.buoi : ''}`, next.ten, '', { thay: true }), 400); }
  veTui();
  window.__xh = { camera, scene, get phong() { return P.root.position; }, nha: () => boxes, keys, toi: () => next || vs?.nhan ? huong(P.root.position.x, P.root.position.z, ...dich()) : null, pho: st, tiem: doiTiem, chup: () => { const o = CHUP[0]; if (o) chupAnh(o); }, ghepMM: () => { if (MM) { ghepHet(khoa); st.chanMM = 0; } }, tele: (x, z) => P.root.position.set(x, 0, z), press: (k) => { keys.down(k); keys.up(k); }, thoang, gan: () => gan()?.ten || '' };

  const camT = P.root.position.clone(); let zk = 1;   // zk: máy xích lại gần khi đang nói chuyện
  let last = performance.now(), lech = 1;
  const tick = (now) => {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!auto) doKhung(now);

    const p = P.root.position;
    dhPhu(dt);
    // đi
    const [dx, dz] = noiDang || lenDong > 0 || !menu.classList.contains('hide') ? [0, 0] : dir(), run = held.has('ShiftLeft') || held.has('ShiftRight') || keys.run;
    if (dx || dz) {
      if (CONG) { if (run) congSuc -= 18 * dt; else congSuc = Math.min(100, congSuc + 4 * dt); if (congSuc <= 0) { congSuc = 55; congDung = 2.6; bao(CONG.cong.dung || 'Dừng lại cho người trên lưng uống nước…'); st.congDung = (st.congDung || 0) + 1; } }
      const v = (run ? (CONG ? 4.6 : 5.4) : 3.2) * dt * (cham > 0 ? .45 : 1) * (congDung > 0 ? 0 : 1);
      // vướng thì thử lệch hướng dần (±25°…±80°) để trượt quanh bàn ghế, người đứng
      // nhớ phía đã lệch lần trước để không giật qua lại trước vật dài (bảng tin)
      for (const g of [0, .45 * lech, .9 * lech, 1.4 * lech, 1.62 * lech, -.45 * lech, -.9 * lech, -1.4 * lech, -1.62 * lech]) {
        const c = Math.cos(g), sn = Math.sin(g), ex = p.x + (dx * c - dz * sn) * v, ez = p.z + (dx * sn + dz * c) * v;
        if (thoang(ex, ez)) { p.set(ex, 0, ez); if (g) lech = Math.sign(g); break; }
      }
      const want = Math.atan2(dx, dz); let d = want - P.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); P.root.rotation.y += d * Math.min(1, dt * 14);
      P.walk = 1; P.t += dt * (run ? .7 : 0); if ((buocT -= dt) <= 0) { buocT = run ? .28 : .4; buoc(data.bo === 'bai_gio' ? 'cat' : 'dat'); }
    } else P.walk = 0;
    if (congA) congA.update(dt);
    if (CONG) { congDung -= dt; if (!(dx || dz)) congSuc = Math.min(100, congSuc + 8 * dt); if (congEl) { congEl.firstChild.style.width = Math.max(0, congSuc) + '%'; congEl.firstChild.style.background = congSuc < 30 ? '#e0503a' : '#6ac06a'; } }
    if (TRON && !noiDang) {
      const q = tronA.root.position; cham -= dt;
      if ((tronCho -= dt) <= 0) {
        const [tx, tz] = TRON.duong[tronI], l = Math.hypot(tx - q.x, tz - q.z), xa = Math.hypot(q.x - p.x, q.z - p.z);
        if (l < .15) { if (++tronI >= TRON.duong.length) { bao(TRON.thoat || 'Hắn chạy thoát! Đuổi lại'); st.thoat = (st.thoat || 0) + 1; tronLai(); } }
        else { const sp = Math.min(l, (TRON.toc || 3.8) * (xa > 9 ? .55 : 1) * dt); q.x += (tx - q.x) / l * sp; q.z += (tz - q.z) / l * sp; tronA.root.rotation.y = Math.atan2(tx - q.x, tz - q.z); tronA.walk = 1; tronA.t += dt * .7; }
        if ((nemT -= dt) <= 0 && xa < 10) {   // ném thùng sơn / cốp pha về phía Phong
          nemT = TRON.nem || 2.6; const m = new THREE.Mesh(new THREE.RingGeometry(.75, 1, 24), new THREE.MeshBasicMaterial({ color: '#ff3a2a', transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }));
          m.rotation.x = -Math.PI / 2; m.position.set(p.x, .05, p.z); scene.add(m); nems.push({ m, t: 1.1 }); bao(TRON.chu || 'Né!');
        }
        if (Math.hypot(q.x - p.x, q.z - p.z) < (TRON.bat || .9)) { const d = data.diem.find((o) => o.id === TRON.diem); st.di = d.mo; st.bat = 1; noiDang = true; bao('BẮT ĐƯỢC!'); setTimeout(() => { location.search = `${d.mo}&ve=pho&diem=${d.id}&pho=${d.sang || khoa}`; }, 600); }
      } else tronA.walk = 0;
      tronA.update(dt);
      for (let i = nems.length - 1; i >= 0; i--) { const n = nems[i]; n.t -= dt; n.m.material.opacity = .4 + .4 * Math.abs(Math.sin(n.t * 9));
        if (n.t <= 0) { if (Math.hypot(p.x - n.m.position.x, p.z - n.m.position.z) < 1) { cham = 1.4; bao('Trúng thùng sơn – chậm lại!'); st.trung = (st.trung || 0) + 1; } scene.remove(n.m); nems.splice(i, 1); } }
    }
    if (LEN || DUOI) {
      lenNghi -= dt; if (lenDong > 0) lenDong -= dt;
      for (const o of canh) {   // bảo vệ đi tuần theo đường vòng, dừng ở mỗi góc (c.dung giây) nhìn quanh
        const q = o.a.root.position, [tx, tz] = o.c.duong[o.i], l = Math.hypot(tx - q.x, tz - q.z);
        if (o.cho > 0) { o.cho -= dt; o.a.walk = 0; o.a.root.rotation.y += Math.sin(now * .002) * dt * .8; }
        else if (l < .1) { o.i = (o.i + 1) % o.c.duong.length; o.cho = o.c.dung ?? 1.2; }
        else { const v = Math.min(l, (o.c.toc || 1.3) * dt); q.x += (tx - q.x) / l * v; q.z += (tz - q.z) / l * v; o.a.root.rotation.y = Math.atan2(tx - q.x, tz - q.z); o.a.walk = 1; }
        o.a.update(dt); o.q.g.position.set(q.x, 0, q.z); o.q.g.rotation.y = o.a.root.rotation.y;
        const thay = lenNghi <= 0 && nhinThay(q.x, q.z, o.a.root.rotation.y, o.c.tam || 4.5, (o.c.goc || 70) * Math.PI / 180, p); o.q.m.material.color.set(thay ? '#ff3a2a' : '#ffd84a'); if (thay) biThay(o.a.name.toUpperCase());
      }
      for (const o of cams) {   // camera quét qua lại quanh hướng h (độ) ± quet
        const h = ((o.c.h || 0) + Math.sin(now * .001 * (o.c.toc || .8)) * (o.c.quet || 35)) * Math.PI / 180; o.q.g.rotation.y = h; o.hop.rotation.y = h;
        const thay = lenNghi <= 0 && nhinThay(o.c.x, o.c.z, h, o.c.tam || 5, (o.c.goc || 50) * Math.PI / 180, p); o.q.m.material.color.set(thay ? '#ff3a2a' : '#ff7a5a'); if (thay) biThay('CAMERA');
      }
      if (duoiA) {   // kẻ rượt: đuổi theo Phong qua các cửa vùng; tóm được → về chỗ an toàn, hắn lùi về chỗ xuất phát
        const q = duoiA.root.position;
        if ((duoiCho -= dt) <= 0) { const [hx, hz] = huong(q.x, q.z, p.x, p.z), l = Math.hypot(hx - q.x, hz - q.z) || 1, v = (DUOI.toc || 4.4) * dt; q.x += (hx - q.x) / l * v; q.z += (hz - q.z) / l * v; duoiA.root.rotation.y = Math.atan2(hx - q.x, hz - q.z); duoiA.walk = 1; duoiA.t += dt * .7; }
        else duoiA.walk = 0;
        duoiA.update(dt);
        if (duoiCho <= 0 && Math.hypot(q.x - p.x, q.z - p.z) < .8) { st.bat = (st.bat || 0) + 1; bao((DUOI.bat || 'Bị tóm!') + ' Chạy lại!'); duoiCho = 2; const [x, z] = DUOI.ve || veAnToan(); P.root.position.set(x, 0, z); q.set(DUOI.tu[0], 0, DUOI.tu[1]); }
      }
    }
    for (const o of npcs) if (o.n.di) diLai(o, dt);
    P.update(dt); for (const o of npcs) o.a.update(dt); for (const a of treA) a.update(dt);
    // người qua lại
    for (const o of qua) {
      const [tx, tz] = o.path[o.i], a = o.a, q = a.root.position, l = Math.hypot(tx - q.x, tz - q.z);
      if (l < .1) { if (o.path.length === 2) { o.dir *= -1; o.i += o.dir; } else o.i = (o.i + 1) % o.path.length; continue; }
      const s = Math.min(l, o.v * dt); q.x += (tx - q.x) / l * s; q.z += (tz - q.z) / l * s; a.root.rotation.y = Math.atan2(tx - q.x, tz - q.z); a.update(dt);
    }
    // xe máy: chạy vòng, gần Phong thì bấm còi + đẩy Phong sang bên
    for (const o of xe) {
      o.g.position.x += o.dir * o.v * dt; if (o.g.position.x > o.x1) o.g.position.x = o.x0; if (o.g.position.x < o.x0) o.g.position.x = o.x1; o.g.position.y = Math.sin(now * .03) * .008; o.r.update(dt);
      const dxp = p.x - o.g.position.x, dzp = p.z - o.g.position.z;
      if (Math.abs(dxp) < 1.1 && Math.abs(dzp) < .7) { const nz = o.g.position.z + Math.sign(dzp || 1) * .72; if (thoang(p.x, nz)) p.z = nz; if (!o.coi || now - o.coi > 1500) { o.coi = now; bao('Bíp bíp!'); } }
    }
    // điểm sáng nhấp nháy
    for (const c of chams) c.position.y = c.userData.y0 + Math.sin(now * .004) * .07;   // dấu nhiệm vụ nhấp nhô
    // mũi tên chỉ đường
    if (dichD() || vs?.nhan) {
      const t = dich(), [hx, hz] = huong(p.x, p.z, t[0], t[1]), l = Math.hypot(t[0] - p.x, t[1] - p.z);
      muiG.visible = l > 2.5; muiG.position.set(p.x, .05, p.z); muiG.rotation.y = Math.atan2(hx - p.x, hz - p.z);
      const m = $('phoM'); if (m) m.textContent = Math.round(l) + ' m';
    } else muiG.visible = false;
    set.tick?.(dt, now / 1000, camera);   // bộ cảnh có vật chuyển động (gà, chó, mèo…)
    if (vit) chayVit(dt);
    // giữ E ở chỗ việc vặt
    if (giu) {
      const o = giu, l = Math.hypot(p.x - o.c.x, p.z - o.c.z);
      if (!held.has('KeyE') || l > .9) { if (o.c.ve?.loai === 'giay') o.k = 0; o.ve(o.k); giu = null; P.pose = 'dung'; }
      else { o.k = Math.min(1, o.k + dt / (o.c.giu || 1)); o.ve(o.k); { const q = o.c.ve?.p || [o.c.x, 0, o.c.z - 1]; P.root.rotation.y = Math.atan2(q[0] - p.x, q[2] - p.z); }
        if (o.k >= 1) { o.da = true; o.vong && (o.vong.visible = false); vs.xong.push(o.i); ghiLuu(L); giu = null; P.pose = 'dung'; const con = conCho().length; bao((o.c.noi ? o.c.noi + ' · ' : '') + (con ? `Còn ${con} chỗ` : 'Xong! Quay lại ' + vd.o)); capNhat(); st.cho++; } }
    }
    for (const o of cho) if (o.vong && !o.da) o.vong.scale.setScalar(1 + Math.sin(now * .006) * .1);
    // trẻ trốn (ve.loai 'tre'): chạy (Shift) lại gần trong 3,5 m là bé sợ – mất tiến độ dỗ
    if (vs?.nhan && P.walk && (held.has('ShiftLeft') || held.has('ShiftRight') || keys.run) && (now - (st.soT || 0)) > 2500) for (const o of cho) if (!o.da && o.d === vd && o.c.ve?.loai === 'tre' && Math.hypot(p.x - o.c.x, p.z - o.c.z) < 3.5) { o.k = 0; o.ve(0); st.soT = now; st.so = (st.so || 0) + 1; bao('Bé sợ chạy mất! Đi chậm thôi (thả Shift).'); break; }
    // gợi ý E
    const g = noiDang ? null : gan(); st.gan = g?.ten || null; goi.style.opacity = g ? 1 : 0;
    goi.innerHTML = giu ? `${giu.c.ten} <span class="vach"><i style="width:${Math.round(giu.k * 100)}%"></i></span>` : g ? (matchMedia('(pointer:coarse)').matches ? '◉ ' : 'E · ') + g.ten : '';
    // máy quay giống trận đánh
    camT.lerp(p, 1 - Math.exp(-dt * 6));
    zk += ((noiDang ? .55 : 1) - zk) * (1 - Math.exp(-dt * 3));
    camera.position.set(camT.x, .9 + 6.3 * zk, camT.z + 7.8 * zk); camera.lookAt(camT.x, .9, camT.z - .4 * zk);
    // nhà che giữa máy và Phong → ẩn
    const head = tmp.set(p.x, 1.2, p.z), dist = camera.position.distanceTo(head); ray.origin.copy(camera.position); ray.direction.copy(head).sub(camera.position).normalize();
    let an = 0; for (const o of boxes) { let hit = o.b.containsPoint(camera.position) || (o.mat && o.cz > p.z + 1 && o.b.min.x < p.x + 8 && o.b.max.x > p.x - 8); if (!hit) { const h = ray.intersectBox(o.b, hv); hit = !!h && h.distanceTo(camera.position) < dist; }
      if (!hit && o.g.userData.tan) { const cx = Math.max(o.b.min.x, Math.min(o.b.max.x, p.x)), cz = Math.max(o.b.min.z, Math.min(o.b.max.z, p.z)); hit = Math.abs(cx - p.x) < 3.5 && cz > p.z - 1.5 && cz < camera.position.z + 1; }   // tán cây to (userData.tan) ở chéo trước máy cũng che màn → ẩn
      o.g.visible = !hit; an += hit; }
    st.an = an; st.pos = [+p.x.toFixed(2), +p.z.toFixed(2)];
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
  // ---- lùa vịt ----
  function batVit() {
    const V = vd.viec.vit, [a, b, c, d] = V.vung, N = V.n, MS = (m) => new THREE.MeshStandardMaterial({ color: m, roughness: .8 });
    // 🦆 dáng vịt gộp từ khối cơ bản (màu theo đỉnh) → 4 InstancedMesh: thân (+đuôi, chân), cổ-đầu (gập khi mổ), 2 cánh (vỗ khi hoảng)
    const gop = (ds) => { let P = [], Nn = [], C = []; for (const [g, mau, f] of ds) { f?.(g); const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); const c = new THREE.Color(mau), n = q.attributes.position.count; P.push(...q.attributes.position.array); Nn.push(...q.attributes.normal.array); for (let k = 0; k < n; k++) C.push(c.r, c.g, c.b); }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return G; };
    const S = (r, w = 10, h = 8) => new THREE.SphereGeometry(r, w, h), T = '#f6f2e6', CAM = '#f09a2a';
    const gThan = gop([[S(.15), T, (g) => g.scale(1, .78, 1.35).translate(0, .2, 0)], [new THREE.ConeGeometry(.09, .16, 8), T, (g) => g.rotateX(-2.2).translate(0, .25, -.2)],
      [new THREE.CylinderGeometry(.014, .014, .1, 5), CAM, (g) => g.translate(-.055, .06, .02)], [new THREE.CylinderGeometry(.014, .014, .1, 5), CAM, (g) => g.translate(.055, .06, .02)],
      [new THREE.BoxGeometry(.07, .012, .08), CAM, (g) => g.translate(-.055, .008, .045)], [new THREE.BoxGeometry(.07, .012, .08), CAM, (g) => g.translate(.055, .008, .045)]]);
    const gCo = gop([[new THREE.CylinderGeometry(.038, .05, .17, 7), T, (g) => g.rotateX(.35).translate(0, .08, .02)], [S(.075), T, (g) => g.scale(.9, .95, 1.1).translate(0, .19, .06)],
      [new THREE.BoxGeometry(.075, .022, .1), CAM, (g) => g.translate(0, .175, .15)], [S(.014, 5, 4), '#1a1410', (g) => g.translate(-.055, .21, .09)], [S(.014, 5, 4), '#1a1410', (g) => g.translate(.055, .21, .09)]]);
    const gCanh = (b) => gop([[S(.1), '#e6e0d0', (g) => g.scale(.22, .55, 1.15).translate(b * .02, -.035, -.02)]]);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });
    const than = new THREE.InstancedMesh(gThan, mat, N), dau = new THREE.InstancedMesh(gCo, mat, N), mo = new THREE.InstancedMesh(gCanh(-1), mat, N), canhP = new THREE.InstancedMesh(gCanh(1), mat, N);
    const mauLong = ['#ffffff', '#ffffff', '#ffffff', '#c8a070', '#9a7048', '#ffffff', '#e0c898'];   // vài con lông nâu xen trắng
    for (let i = 0; i < N; i++) { const c = new THREE.Color(mauLong[(i * 5 + 3) % mauLong.length]); than.setColorAt(i, c); dau.setColorAt(i, c.clone().lerp(new THREE.Color('#fff'), .3)); mo.setColorAt(i, c); canhP.setColorAt(i, c); }
    for (const m of [than, dau, mo, canhP]) { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.castShadow = true; m.frustumCulled = false; scene.add(m); }
    const r = (() => { let x = 7; return () => (x = (x * 16807) % 2147483647) / 2147483647; })(), ds = [];
    for (let i = 0; i < N; i++) ds.push({ x: V.sinh[0] + r() * (V.sinh[2] - V.sinh[0]), z: V.sinh[1] + r() * (V.sinh[3] - V.sinh[1]), h: r() * 6.28, vao: false, so: 0, lac: r() * 9, buoc: r() * 6, mo: 0, moT: 1 + r() * 4, vo: 0, kho: 0 });
    vit = { ds, than, dau, mo, canhP, t: auto ? 40 : V.giay, vao: 0, V, o: new THREE.Object3D(), xong: false };
    capNhat(); bao(`Lùa ${N} con vịt vào chuồng tre – ${Math.round(vit.t)} giây!`);
  }
  // 🦆 tiếng cạc cạc tự tổng hợp: sóng răng cưa qua lọc dải, giọng mũi tụt cao độ; bị đuổi thì kêu dồn dập, to hơn; nhỏ dần theo khoảng cách
  let quacT = 1;
  function quac(dt, hoang, ds) {
    quacT -= dt; if (quacT > 0) return; quacT = hoang ? .12 + Math.random() * .35 : 1.6 + Math.random() * 3;
    const ac = getAC(); if (!ac || ac.state !== 'running') return;
    const p = P.root.position, v = ds[(Math.random() * ds.length) | 0], l = Math.hypot(v.x - p.x, v.z - p.z), to = (hoang ? .22 : .1) / (1 + l * .25), t0 = ac.currentTime, f0 = 520 + Math.random() * 160;
    for (let k = 0; k < (hoang && Math.random() < .6 ? 2 : 1); k++) {
      const t = t0 + k * .14, os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain();
      os.type = 'sawtooth'; os.frequency.setValueAtTime(f0, t); os.frequency.exponentialRampToValueAtTime(f0 * .62, t + .11);
      bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 3.5; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + .12);
      os.connect(bp).connect(g).connect(amOut()); os.start(t); os.stop(t + .13);
    }
  }
  function chayVit(dt) {
    const { V, ds, o } = vit, [a, b, c, d] = V.vung, [e, f, g, h] = V.chuong, p = P.root.position, cuaZ = (f + h) / 2;
    const trongC = (x, z, m = 0) => x > e + m && x < g - m && z > f + m && z < h - m;
    if (!vit.xong) vit.t -= dt;
    for (const v of ds) {
      let vx = Math.sin(v.h) * .35, vz = Math.cos(v.h) * .35; v.lac -= dt; if (v.lac < 0) { v.lac = 1 + Math.random() * 2; v.h += (Math.random() - .5) * 2.4; }
      if (!v.vao) {
        const dx = v.x - p.x, dz = v.z - p.z, l = Math.hypot(dx, dz);
        if (l < 3) {   // chạy tránh Phong, hơi xuôi về phía cửa chuồng (vịt hay chạy men theo bờ)
          const cx = g + .6 - v.x, cz = cuaZ - v.z, cl = Math.hypot(cx, cz) || 1, ax = dx / (l || 1) + cx / cl * .4, az = dz / (l || 1) + cz / cl * .4, al = Math.hypot(ax, az) || 1;
          v.so = .6; v.dx = ax / al; v.dz = az / al; v.tocSo = 1.2 + (3 - l) * .9; }
        if (v.so > 0) { v.so -= dt; vx = v.dx * v.tocSo; vz = v.dz * v.tocSo; v.h = Math.atan2(vx, vz); }
        for (const u of ds) if (u !== v && !u.vao && u.so > .3 && v.so <= 0 && Math.hypot(u.x - v.x, u.z - v.z) < 1.2) { v.so = .35; v.dx = u.dx; v.dz = u.dz; v.tocSo = u.tocSo * .8; }   // hoảng theo con bên cạnh
      }
      if (!v.vao) {   // đi thành đàn: kéo nhẹ về giữa các con quanh mình; sát cửa chuồng thì tự chui vào
        let sx = 0, sz = 0, n = 0; for (const u of ds) if (u !== v && !u.vao && Math.abs(u.x - v.x) < 3 && Math.abs(u.z - v.z) < 3) { sx += u.x; sz += u.z; n++; }
        if (n) { vx += (sx / n - v.x) * .25; vz += (sz / n - v.z) * .25; }
        const ex = v.x - (g + .4), ez = v.z - cuaZ; if (Math.hypot(ex, ez) < 1.8 && v.x > g - .3) { vx = -1.3; vz = -ez * 1.2; v.h = Math.atan2(vx, vz); }
      }
      for (const u of ds) { if (u === v || u.vao !== v.vao) continue; const ex = v.x - u.x, ez = v.z - u.z, l2 = ex * ex + ez * ez; if (l2 < .2 && l2 > 1e-6) { const l = Math.sqrt(l2), k = (.45 - l) / .45 * 2.2; vx += ex / l * k; vz += ez / l * k; } }   // giữ khoảng cách ~0,45 m, không chồng lên nhau
      v.toc = Math.hypot(vx, vz);
      let nx = v.x + vx * dt, nz = v.z + vz * dt;
      if (v.vao) { if (!trongC(nx, nz, .2)) { v.h += Math.PI * .7; nx = v.x; nz = v.z; } }
      else {
        nx = Math.min(c - .2, Math.max(a + .2, nx)); nz = Math.min(d - .2, Math.max(b + .2, nz));
        if (trongC(nx, nz, -.15)) {   // vào chuồng chỉ qua cửa phía đông
          if (v.x >= g - .05 && nz > f + .25 && nz < h - .25) { if (trongC(nx, nz, .05)) { v.vao = true; vit.vao++; capNhat(); bao(`${vit.vao}/${V.n}`); } }
          else { nx = v.x; nz = v.z; v.h += 1.6; }
        }
      }
      v.x = nx; v.z = nz;
    }
    let hoang = 0;
    ds.forEach((v, i) => {
      const di = Math.min(1, (v.toc || 0) / 1.2); v.buoc += dt * (4 + (v.toc || 0) * 7); if (v.so > 0) hoang++;
      v.moT -= dt; if (v.moT < 0) { v.moT = 1.5 + Math.random() * 4; if (v.so <= 0) v.mo = .9; } v.mo = Math.max(0, v.mo - dt);   // thỉnh thoảng cúi mổ đất khi không bị đuổi
      v.vo = v.so > 0 ? Math.min(1, v.vo + dt * 6) : Math.max(0, v.vo - dt * 3);   // vỗ cánh khi hoảng
      v.kho = v.vao && (v.toc || 0) < .5 ? Math.min(1, v.kho + dt * 1.5) : Math.max(0, v.kho - dt * 3);   // vào chuồng đứng yên → ngồi xuống
      const lac = Math.sin(v.buoc) * (.05 + di * .18), nhun = Math.abs(Math.sin(v.buoc)) * .025 * di;
      o.position.set(v.x, nhun - v.kho * .07, v.z); o.rotation.set(0, v.h, 0); o.rotateZ(lac); o.rotateX(-di * .12); o.updateMatrix(); vit.than.setMatrixAt(i, o.matrix);
      const ga = Math.sin(v.buoc * 3.2) * .9 * v.vo + .15 * v.vo;
      o.translateY(.25); o.translateX(-.13); o.rotateZ(-ga); o.updateMatrix(); vit.mo.setMatrixAt(i, o.matrix); o.rotateZ(ga); o.translateX(.26); o.rotateZ(ga); o.updateMatrix(); vit.canhP.setMatrixAt(i, o.matrix); o.rotateZ(-ga); o.translateX(-.13); o.translateY(-.25);
      const cui = v.mo > 0 ? Math.sin(v.mo / .9 * Math.PI) * (1.9 + Math.sin(v.mo * 30) * .15) : 0;
      o.translateY(.26); o.translateZ(.14); o.rotateX(cui + di * .25); o.updateMatrix(); vit.dau.setMatrixAt(i, o.matrix);
    });
    quac(dt, hoang, ds);
    for (const m of [vit.than, vit.dau, vit.mo, vit.canhP]) m.instanceMatrix.needsUpdate = true;
    // chỗ nên đứng: sau con vịt xa cửa chuồng nhất; nếu đang đứng phía chuồng thì đi vòng sang bên
    const ngoai = ds.filter((v) => !v.vao);
    if (ngoai.length && !vit.xong) {
      const cx = g + .8, w0 = ngoai.sort((u, v) => Math.hypot(v.x - cx, v.z - cuaZ) - Math.hypot(u.x - cx, u.z - cuaZ))[0];
      const nh = ngoai.filter((u) => Math.hypot(u.x - w0.x, u.z - w0.z) < 3), w = { x: nh.reduce((s, u) => s + u.x, 0) / nh.length, z: nh.reduce((s, u) => s + u.z, 0) / nh.length };   // giữa nhóm xa chuồng nhất
      const ux = w.x - cx, uz = w.z - cuaZ, ul = Math.hypot(ux, uz) || 1;
      let tx = w.x + ux / ul * 2.3, tz = w.z + uz / ul * 2.3;
      if ((p.x - w.x) * -ux + (p.z - w.z) * -uz > 0 && Math.hypot(p.x - w.x, p.z - w.z) < 4.5) { const s = Math.sign((p.x - w.x) * -uz + (p.z - w.z) * ux) || 1; tx = w.x - uz / ul * 3.2 * s; tz = w.z + ux / ul * 3.2 * s; }
      vitCho.c.x = Math.min(c - .4, Math.max(a + .4, tx)); vitCho.c.z = Math.min(d - .4, Math.max(b + .4, tz));
    }
    const tEl = $('phoVitT'); if (tEl) tEl.textContent = Math.max(0, Math.ceil(vit.t));
    if (!vit.xong && (vit.vao >= V.n || vit.t <= 0)) {
      vit.xong = true; vitCho.da = true; vs.xong = [0]; vs.vit = vit.vao; ghiLuu(L); st.vit = vit.vao; st.cho++;
      bao(vit.vao >= V.n ? `Đủ ${V.n} con! Quay lại ${vd.o}` : `Hết giờ – ${vit.vao}/${V.n} con. Quay lại ${vd.o}`); capNhat();
    }
  }
  if (vitCho && vs.nhan && !vitCho.da) batVit();
  /* ---- căn cứ (data.canCu = [{ x, z, ten, khi }]): lưu / tải bản lưu, hồi sức cả đoàn, đổi chiêu của Phong, chiêu đôi ưu tiên ---- */
  const ccEl = el('div', 'phoCanCu', ''); ccEl.className = 'panel hide';
  function moCanCu(o) {
    const L2 = docLuu(), ban = docBan(); L2.nghi = 1; ghiLuu(L2);   // nghỉ ở căn cứ: trận kế tiếp vào với sẵn 40 nộ (main.js)
    ccEl.innerHTML = `<h2>🔥 ${o.ten}</h2><p class="ln">Cả đoàn ngồi nghỉ, ăn, băng bó – trận sau vào đầy máu, sẵn <b>40 nộ</b>. Đang chơi <b>ô lưu ${oDang()}</b>.</p>
      <button class="big" id="ccLuu">Lưu game (ô ${oDang()})</button><button id="ccTai" ${ban ? '' : 'disabled'}>Tải bản lưu${ban ? ' (' + new Date(ban.t).toLocaleString('vi-VN') + (ban.noi ? ' · ' + ban.noi : '') + ')' : ''}</button>
      <div id="ccChieu"></div>
      <p><button class="big" id="ccDong">Đứng dậy</button></p>`;
    veChieu($('ccChieu'), 'inherit');
    ccEl.classList.remove('hide'); noiDang = true; st.canCu = (st.canCu || 0) + 1;
    $('ccLuu').onclick = () => { luuBan(o.ten); bao('Đã lưu game ở ' + o.ten + ' · ô ' + oDang()); ccEl.classList.add('hide'); noiDang = false; };
    $('ccTai').onclick = () => { const b = docBan(); if (b) { ghiLuu(b.L); location.reload(); } };
    $('ccDong').onclick = () => { ccEl.classList.add('hide'); noiDang = false; };
  }
  hienDongHo();
  /* ---- đồng hồ việc phụ (data.dongHoPhu = { co, xong, phut, giay, ten, khoa, kip }): từ lúc có cờ `co` đến khi điểm `xong` được vào; mỗi `giay` giây thật = 1 phút.
     Còn phút khi vào điểm `xong` → cờ `kip`. Lưu số phút còn ở L[khoa] (trận cũng trừ tiếp: T.thung). ---- */
  const DH = data.dongHoPhu; let dhEl = null, dhLuu = 0, dhCon = null;
  function dhPhu(dt) {
    if (!DH || noiDang) return;
    if (dhCon === null) { const L2 = docLuu(); if (!L2.co?.[DH.co] || xong.has(DH.xong)) { if (dhEl) dhEl.style.display = 'none'; return; } dhCon = L2[DH.khoa] ?? DH.phut; }
    dhCon = Math.max(0, dhCon - dt / DH.giay);
    if (!dhEl) { dhEl = el('div', 'phoDhPhu', '', hud); dhEl.style.cssText = 'position:fixed;top:40px;left:50%;transform:translateX(-50%);z-index:30;padding:4px 12px;border-radius:14px;background:#141218cc;font:700 14px system-ui;pointer-events:none'; }
    const con = Math.ceil(dhCon); dhEl.style.display = ''; dhEl.textContent = con > 0 ? `${DH.ten}: còn ${con} phút` : `${DH.ten}: đã hết lạnh`; dhEl.style.color = con > 10 ? '#9fd8ff' : '#ff7a5a';
    if ((dhLuu += dt) > 1) { dhLuu = 0; const l = docLuu(); if (!l.co?.[DH.co] || xong.has(DH.xong)) { dhCon = null; return; } l[DH.khoa] = dhCon; ghiLuu(l); }
  }
  function bao(t) { const b = $('phoBao') || el('div', 'phoBao', '', hud); b.textContent = t; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
  if (next && !xong.size) bao('WASD / cần trái: đi · E: nói chuyện, vào điểm sáng');
}
