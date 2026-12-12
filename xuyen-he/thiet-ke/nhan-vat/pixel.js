/* Bộ vẽ pixel chibi 32×48 bằng code, sinh từ hồ sơ (look). Mỗi nhân vật một tấm sprite:
   hàng = hành động × hướng (xuống, lên, ngang-phải; ngang-trái = lật), cột = khung hình.
   Có viền tối, đổ bóng 2 tông, mắt có ánh, phụ kiện theo hồ sơ. */
export const FW = 32, FH = 48;
export const ACTIONS = { idle: 2, walk: 4, run: 4, jump: 3, punch: 3, kick: 3, hit: 2, down: 2 };
export const DIRS = ['down', 'up', 'side'];
const ORDER = Object.keys(ACTIONS);
export const COLS = Math.max(...Object.values(ACTIONS));

const hex = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const mix = (c, k) => { const [r, g, b] = hex(c); const f = (v) => Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k))); return `#${[f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`; };

function frame(L, dir, act, f) {
  const px = new Map(); // "x,y" -> màu
  const put = (x, y, c) => { if (x >= 0 && x < FW && y >= 0 && y < FH) px.set(x + ',' + y, c); };
  const rect = (x, y, w, h, c, shade = true) => { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) put(x + i, y + j, shade && w > 2 && i === w - 1 ? mix(c, .78) : shade && j === 0 && h > 3 ? mix(c, 1.12) : c); };
  const acc = Object.fromEntries(L.acc.map((a) => { const [k, c] = a.split(':'); return [k, c || true]; }));
  const side = dir === 'side', back = dir === 'up';
  // --- tư thế theo hành động / khung ---
  const ph = f / ACTIONS[act] * Math.PI * 2;
  let bob = 0, legA = 0, legB = 0, armA = 0, armB = 0, lean = 0, lift = 0, tuck = 0, punch = 0, kick = 0, hurt = false, down = false;
  if (act === 'idle') bob = f % 2;
  if (act === 'walk') { const s = [1, 0, -1, 0][f]; legA = s * 2; legB = -s * 2; armA = -s * 2; armB = s * 2; bob = f % 2 ? 0 : 1; }
  if (act === 'run') { const s = [2, 0, -2, 0][f]; legA = s * 2; legB = -s * 2; armA = -s * 2; armB = s * 2; bob = f % 2 ? -1 : 1; lean = 1; }
  if (act === 'jump') { lift = [2, 8, 4][f]; tuck = [0, 3, 1][f]; armA = armB = -3; }
  if (act === 'punch') { punch = [0, 7, 3][f]; lean = [0, 1, 0][f]; }
  if (act === 'kick') { kick = [0, 8, 3][f]; lean = [0, -1, 0][f]; }
  if (act === 'hit') { hurt = true; lean = -1 - f; }
  if (act === 'down') { down = true; }
  // --- kích thước theo hồ sơ ---
  const legLen = Math.round(8 * L.h) - tuck, bw0 = side ? Math.round(9 * Math.min(L.w, 1.25)) : Math.round(12 * L.w), bodyH = Math.round(10 * (1 + (L.h - 1) * .6));
  const cx = 16, feetY = 46 - lift - (down ? -1 : 0);
  let legTop = feetY - legLen, bodyTop = legTop - bodyH + (bob > 0 ? 1 : 0) + (down ? 9 : 0), headTop = bodyTop - 15;
  const ox = side ? lean : 0; // lệch người khi nghiêng
  const bx = cx - (bw0 >> 1) + ox;
  const skin = L.skin, hair = L.hair, top = L.top, jk = L.jk || L.top, pants = L.pants, shoe = L.shoes;
  const longSleeve = ['shirt', 'jacket', 'coat'].includes(L.topT), jacket = ['jacket', 'coat', 'vest'].includes(L.topT);
  // --- chân ---
  const leg = (x, dy, front) => {
    const h = Math.max(4, legLen - Math.abs(dy) * (side ? 0 : .5) - (down ? 4 : 0));
    const top0 = legTop + (side ? 0 : Math.max(0, -dy)) + (down ? 4 : 0);
    const lx = side ? x + dy : x;
    const pc = L.shorts ? skin : pants;
    rect(lx, top0, 4, h - 2, front ? pc : mix(pc, .8));
    if (L.shorts) rect(lx, top0, 4, Math.min(5, h - 2), front ? pants : mix(pants, .8));
    rect(lx - (side ? 0 : 0), top0 + h - 2, side ? 6 : 5, 3, front ? shoe : mix(shoe, .8));
  };
  if (side) {
    if (kick) { leg(cx - 3 + ox, legB, false); rect(cx + ox, legTop + 1, kick + 3, 4, L.shorts ? skin : pants); rect(cx + ox + kick + 2, legTop, 3, 5, shoe); }
    else { leg(cx - 3 + ox, legB, false); leg(cx - 1 + ox, legA, true); }
  } else {
    leg(cx - 5, legA, true); leg(cx + 1, legB, true);
  }
  // --- thân ---
  const belly = acc.belly ? 2 : 0;
  rect(bx, bodyTop, bw0, bodyH, top);
  if (belly) rect(side ? bx + bw0 - 1 : bx - 1, bodyTop + 4, side ? 2 : bw0 + 2, bodyH - 5, top);
  if (L.topT === 'tank' && !back) { rect(bx, bodyTop, 2, 3, skin, false); rect(bx + bw0 - 2, bodyTop, 2, 3, skin, false); }
  if (jacket && !back) { if (side) rect(bx, bodyTop, bw0 - 3, bodyH, jk); else { rect(bx, bodyTop, 4, bodyH, jk); rect(bx + bw0 - 4, bodyTop, 4, bodyH, mix(jk, .85)); } }
  if (jacket && back) rect(bx, bodyTop, bw0, bodyH, jk);
  if ((L.topT === 'shirt' || L.topT === 'coat') && !back && !side) { put(cx - 1, bodyTop, mix(top, .85)); put(cx, bodyTop, mix(top, .85)); put(cx - 2, bodyTop + 1, mix(top, 1.1)); put(cx + 1, bodyTop + 1, mix(top, 1.1)); }
  if (L.topT === 'ao' && !back && !side) for (let j = 1; j < bodyH - 1; j++) put(cx + 1, bodyTop + j, mix(top, .75));
  rect(bx - (belly && !side ? 1 : 0), bodyTop + bodyH - 1, bw0 + (belly && !side ? 2 : 0), 1, '#2a2018', false); // thắt lưng
  if (acc.apron && !back) rect(bx + 2, bodyTop + 3, bw0 - 4, bodyH + 2, acc.apron);
  if (acc.tie && !back && !side) { put(cx, bodyTop, acc.tie); for (let j = 1; j < 7; j++) { put(cx, bodyTop + j, acc.tie); if (j > 1) put(cx - 1, bodyTop + j, mix(acc.tie, .8)); } }
  if (acc.chain && !back && !side) for (let i = -2; i <= 2; i++) put(cx + i, bodyTop + 2 + (Math.abs(i) < 2 ? 1 : 0), '#e8d070');
  if (acc.badge && !back && !side) rect(bx + 2, bodyTop + 3, 2, 2, '#f0d060', false);
  if (acc.scarf) rect(bx + 1, bodyTop - 1, bw0 - 2, 2, acc.scarf);
  if (acc.towel && !back) rect(side ? bx + 1 : bx, bodyTop - 1, 3, side ? 3 : 7, acc.towel);
  if (acc.bag && !side) { for (let j = 0; j < bodyH; j++) put(back ? bx + bw0 - 1 - j * bw0 / bodyH | 0 : bx + (j * bw0 / bodyH | 0), bodyTop + j, mix(acc.bag, .6)); rect(back ? bx - 2 : bx + bw0 - 1, bodyTop + bodyH - 3, 4, 4, acc.bag); }
  if (acc.cam && !back) { for (let j = 0; j < 5; j++) { put(cx - 4 + (side ? 2 : 0), bodyTop + j, '#1a1a1a'); if (!side) put(cx + 3, bodyTop + j, '#1a1a1a'); } rect(cx - 3 + (side ? 3 : 0), bodyTop + 5, 6, 4, '#2a2a2a', false); rect(cx - 3 + (side ? 3 : 0), bodyTop + 5, 6, 1, '#c8c8c8', false); put(cx + (side ? 3 : 0), bodyTop + 7, '#7ab0d8'); put(cx - 1 + (side ? 3 : 0), bodyTop + 7, '#9a9a9a'); }
  // --- tay ---
  const sleeve = L.topT === 'tank' ? skin : jacket ? jk : top;
  const arm = (x, dy, front) => {
    const y = bodyTop + 1 + Math.max(0, dy), h = 8 - Math.abs(dy);
    const s1 = longSleeve || jacket ? h - 2 : 3;
    rect(x, y, 3, s1, front ? sleeve : mix(sleeve, .8));
    if (h - 2 - s1 > 0) rect(x, y + s1, 3, h - 2 - s1, front ? skin : mix(skin, .85));
    if (acc.wrist) rect(x, y + h - 3, 3, 1, acc.wrist, false);
    if (acc.watch && x < cx) rect(x, y + h - 3, 3, 1, '#c9a23a', false);
    rect(x, y + h - 2, 3, 2, front ? skin : mix(skin, .85)); // nắm tay
  };
  if (side) {
    if (punch) { rect(bx + bw0 - 2, bodyTop + 3, punch + 2, 3, sleeve); rect(bx + bw0 + punch, bodyTop + 2, 3, 4, skin); }
    else arm(cx - 2 + ox + Math.round(armA / 2), armA, true);
  } else {
    arm(bx - 3, armA + (act === 'punch' && punch > 3 ? -4 : 0), true); arm(bx + bw0, armB, true);
    if (act === 'punch' && punch > 3 && !back) rect(cx - 2, bodyTop + 3, 4, 4, skin);
  }
  // --- đầu ---
  const hx = cx - 8 + ox, hy = headTop + (down ? 2 : 0);
  for (let j = 0; j < 15; j++) for (let i = 0; i < 16; i++) {
    const corner = (j < 2 || j > 12) && (i < 2 || i > 13) && !((j === 1 || j === 13) && (i === 1 || i === 14));
    if ((j === 0 || j === 14) && (i < 2 || i > 13)) continue;
    if (corner && (j === 0 || j === 14 || i === 0 || i === 15)) continue;
    put(hx + i, hy + j, i > 12 ? mix(skin, .86) : j > 12 ? mix(skin, .9) : skin);
  }
  if (side) { put(hx + 5, hy + 8, mix(skin, .8)); put(hx + 5, hy + 9, mix(skin, .8)); } // tai
  // mặt
  const eye = (x, y) => { if (hurt) { put(x, y, '#1a1212'); put(x + 1, y + 1, '#1a1212'); put(x + 1, y, '#1a1212'); put(x, y + 1, '#1a1212'); return; } rect(x, y, 2, 3, '#1a1212', false); put(x, y, '#ffffff'); put(x + 1, y + 2, mix(skin, .6)); };
  if (!back) {
    if (side) { eye(hx + 11, hy + 8); put(hx + 13, hy + 13, '#8a3a32'); put(hx + 12, hy + 13, '#8a3a32'); rect(hx + 10, hy + 6, 3, 1, mix(hair, .8), false); }
    else {
      eye(hx + 3, hy + 8); eye(hx + 11, hy + 8);
      rect(hx + 2, hy + 6, 4, 1, mix(hair, .85), false); rect(hx + 10, hy + 6, 4, 1, mix(hair, .85), false);
      if (hurt) rect(hx + 6, hy + 12, 4, 1, '#6a2422', false); else { put(hx + 7, hy + 12, '#8a3a32'); put(hx + 8, hy + 12, '#8a3a32'); }
      put(hx + 2, hy + 11, mix(skin, .92)); put(hx + 13, hy + 11, mix(skin, .92)); // má
    }
  }
  if (acc.glasses && !back) { const gx = side ? [hx + 10] : [hx + 2, hx + 10]; for (const x of gx) { rect(x, hy + 7, 4, 1, '#1a1a1a', false); put(x, hy + 8, '#1a1a1a'); put(x + 3, hy + 8, '#1a1a1a'); put(x, hy + 9, '#1a1a1a'); put(x + 3, hy + 9, '#1a1a1a'); rect(x, hy + 10, 4, 1, '#1a1a1a', false); } if (!side) rect(hx + 6, hy + 8, 4, 1, '#1a1a1a', false); }
  if (acc.mustache && !back) rect(side ? hx + 11 : hx + 5, hy + 11, side ? 3 : 6, 1, mix(hair, .55), false);
  if (acc.beard && !back) { rect(side ? hx + 7 : hx + 2, hy + 11, side ? 7 : 12, 3, mix(hair, .7), false); }
  if (acc.scar && !back) { put(hx + 12, hy + 5, '#a0504a'); put(hx + 12, hy + 6, '#a0504a'); put(hx + 13, hy + 7, '#a0504a'); }
  // tóc
  const H = hair, Hd = mix(hair, .7), Hl = mix(hair, 1.25), hs = L.hs;
  const hairRow = (y, x0, x1, c = H) => { for (let x = x0; x <= x1; x++) put(hx + x, hy + y, c); };
  if (hs !== 'bald') {
    hairRow(-1, 3, 12); hairRow(0, 1, 14); hairRow(1, 0, 15); hairRow(2, 0, 15); hairRow(3, 0, 15);
    for (let x = 1; x < 15; x += 3) put(hx + x, hy, Hl);
    if (back) { for (let y = 4; y < (hs === 'long' ? 18 : 12); y++) hairRow(y, 0, 15, y % 3 ? H : Hd); }
    else if (side) { for (let y = 4; y < (hs === 'long' ? 18 : 10); y++) hairRow(y, 0, hs === 'buzz' ? 3 : y < 7 ? 6 : 4, y % 3 ? H : Hd); hairRow(4, 7, 13); if (hs !== 'buzz' && hs !== 'side') put(hx + 13, hy + 5, H); }
    else {
      hairRow(4, 0, 15); put(hx, hy + 5, H); put(hx + 15, hy + 5, H); put(hx, hy + 6, H); put(hx + 15, hy + 6, H);
      if (hs === 'side') { hairRow(5, 0, 9); hairRow(6, 0, 5, Hd); }
      else if (hs === 'spiky' || hs === 'short' || hs === 'curly') { for (let x = 1; x < 15; x += 3) { put(hx + x, hy + 5, H); put(hx + x + 1, hy + 5, H); } }
      else if (hs !== 'buzz') hairRow(5, 1, 14);
      if (hs === 'long') for (let y = 5; y < 18; y++) { put(hx, hy + y, H); put(hx + 1, hy + y, Hd); put(hx + 15, hy + y, H); put(hx + 14, hy + y, Hd); }
    }
    if (hs === 'spiky') for (const [x, h] of [[1, 2], [4, 3], [7, 4], [10, 3], [13, 2]]) for (let k = 1; k <= h; k++) { put(hx + x, hy - k, H); if (k < h) put(hx + x + 1, hy - k, Hd); }
    if (hs === 'curly') for (const x of [0, 3, 6, 9, 12, 15]) { put(hx + x, hy - 2, H); put(hx + x, hy + 7, H); }
    if (hs === 'bun') for (let y = -5; y < -1; y++) for (let x = 5; x < 11; x++) if (!((y === -5 || y === -2) && (x === 5 || x === 10))) put(hx + x, hy + y, y === -5 ? Hl : H);
    if (hs === 'pony') { const px0 = side ? -3 : back ? 6 : 14; for (let y = 2; y < 14; y++) { put(hx + px0, hy + y, H); put(hx + px0 + 1, hy + y, y % 2 ? Hd : H); if (y < 6) put(hx + px0 + 2, hy + y, H); } }
  } else {
    for (let y = 5; y < 10; y++) { put(hx, hy + y, H); if (!side) put(hx + 15, hy + y, H); }
  }
  // mũ, khăn trán
  if (acc.band) { hairRow(4, 0, 15, acc.band); if (!side || true) { put(hx + (side ? -1 : 15), hy + 5, acc.band); put(hx + (side ? -2 : 16), hy + 6, acc.band); } }
  if (acc.cap) { for (let y = -2; y < 4; y++) hairRow(y, y < 0 ? 2 : 0, y < 0 ? 13 : 15, y === -2 ? mix(acc.cap, 1.2) : acc.cap); if (!back) { if (side) hairRow(4, 10, 18, mix(acc.cap, .8)); else hairRow(4, 1, 14, mix(acc.cap, .8)); } }
  if (acc.helmet && L.topT !== 'jacket') { for (let y = -3; y < 5; y++) hairRow(y, y < -1 ? 2 : 0, y < -1 ? 13 : 15, acc.helmet); }
  if (acc.nonla && !side) { for (let i = 0; i < 6; i++) hairRow(-3 + i, 7 - i * 2, 8 + i * 2, i === 5 ? '#c8b070' : '#e8d49a'); }
  if (acc.goggles) { hairRow(1, 0, 15, '#3a3a3a'); if (!back) { rect(hx + 3, hy + 1, 3, 2, '#7ad0e0', false); rect(hx + 10, hy + 1, 3, 2, '#7ad0e0', false); } }
  if (acc.helmet && L.topT === 'jacket' && !back) rect(side ? bx + bw0 + 1 : bx + bw0 + 2, bodyTop + 6, 5, 5, acc.helmet); // mũ cầm tay
  return px;
}

// viền tối quanh hình
function outline(px) {
  const out = new Map(px);
  for (const k of px.keys()) { const [x, y] = k.split(',').map(Number); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = (x + dx) + ',' + (y + dy); if (!px.has(n) && x + dx >= 0 && x + dx < FW && y + dy >= 0 && y + dy < FH) out.set(n, '#1a1220'); } }
  return out;
}

// sinh tấm sprite cho 1 nhân vật: trả về canvas + bảng tra khung
export function makeSheet(L) {
  const rows = ORDER.length * DIRS.length;
  const cv = document.createElement('canvas'); cv.width = COLS * FW; cv.height = rows * FH;
  const ctx = cv.getContext('2d');
  const index = {};
  ORDER.forEach((act, ai) => DIRS.forEach((dir, di) => {
    const row = ai * DIRS.length + di; index[act + '_' + dir] = row;
    for (let f = 0; f < ACTIONS[act]; f++) {
      const px = outline(frame(L, dir, act, f));
      for (const [k, c] of px) { const [x, y] = k.split(',').map(Number); ctx.fillStyle = c; ctx.fillRect(f * FW + x, row * FH + y, 1, 1); }
    }
  }));
  return { canvas: cv, index, rows };
}
