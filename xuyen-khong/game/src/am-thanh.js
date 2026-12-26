/* 🔊 Âm thanh chung: một AudioContext, nút tắt/bật (xk_am trong localStorage), nhạc nền tự tổng hợp theo vùng + tiếng bước chân, bấm nút.
   Nhạc do máy tự chơi (không dùng bản nhạc có bản quyền). Muốn thay bằng file nhạc tự do bản quyền (CC0 / CC-BY): đặt nhac/<kiểu>.mp3
   (kiểu: pho, lang, ban, bien, dem, tran, trum, ket) và ghi tên vào nhac/danh-sach.json – có thì phát file, không thì phát nhạc tổng hợp. Ghi tên tác giả ở nhac/NGUON.md. */
let AC = null, OUT = null, nhacDang = null, DS = null;   // DS: các kiểu có file nhạc (nhac/danh-sach.json)
const tat = () => localStorage.getItem('xk_am') === '0';
export function getAC() {
  if (AC) return AC;
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createGain(); OUT.gain.value = tat() ? 0 : 1; OUT.connect(AC.destination); } catch { AC = null; }
  return AC;
}
export const amOut = () => { getAC(); return OUT || AC?.destination; };
export function datTat(v) { localStorage.setItem('xk_am', v ? '0' : '1'); if (OUT) OUT.gain.setTargetAtTime(v ? 0 : 1, AC.currentTime, .05); if (nhacDang?.audio) nhacDang.audio.muted = v; veNut(); }
let nut = null;
function veNut() { if (nut) nut.textContent = tat() ? '🔇' : '🔊'; }
export function nutAm(cha = document.body, css = 'position:fixed;left:10px;bottom:10px;z-index:45') {   // nút tắt/bật tiếng
  nut = document.createElement('button'); nut.style.cssText = css + ';font-size:18px;padding:4px 8px;border-radius:10px;border:0;background:#141218cc;color:#fff;cursor:pointer';
  nut.title = 'Tắt / bật tiếng (M)'; nut.onclick = (e) => { e.stopPropagation(); datTat(!tat()); }; cha.appendChild(nut); veNut();
  addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !e.repeat) datTat(!tat()); });
}
// trình duyệt chỉ cho phát tiếng sau lần bấm đầu: gọi hàm khi có tương tác
export function khiBam(fn) { const go = () => { removeEventListener('pointerdown', go); removeEventListener('keydown', go); getAC(); AC?.resume?.(); fn(); }; addEventListener('pointerdown', go); addEventListener('keydown', go); }

/* ---------- nhạc nền tổng hợp ---------- */
const N = (n) => 440 * 2 ** ((n - 69) / 12);   // số nốt MIDI → Hz
// mỗi kiểu: nhịp (BPM), âm giai (nốt so với gốc), gốc, vòng hợp âm (bậc), tiếng giai điệu, có trống không, tiếng nền
const KIEU = {
  pho: { bpm: 84, goc: 57, giai: [0, 3, 5, 7, 10], vong: [0, 3, 4, 2], dan: 'phim', trong: 'nhe', nen: 'hiss', vol: .5 },     // phố: lo-fi, piano điện, tiếng rè
  lang: { bpm: 76, goc: 62, giai: [0, 2, 5, 7, 9], vong: [0, 4, 3, 0], dan: 'sao', trong: null, nen: 'de', vol: .5 },          // làng: sáo, ngũ cung, tiếng dế
  ban: { bpm: 92, goc: 64, giai: [0, 2, 4, 7, 9], vong: [0, 2, 3, 0], dan: 'gay', trong: 'trong', nen: 'gio', vol: .5 },       // bản: đàn gảy, trống da
  bien: { bpm: 70, goc: 60, giai: [0, 2, 4, 7, 9], vong: [0, 3, 4, 3], dan: 'pad', trong: null, nen: 'song', vol: .5 },        // biển: nền dài, tiếng sóng
  dem: { bpm: 96, goc: 55, giai: [0, 3, 5, 6, 7, 10], vong: [0, 0, 5, 4], dan: 'phim', trong: 'nhe', nen: 'hiss', vol: .45 },  // đêm phố / toà nhà: căng
  tran: { bpm: 132, goc: 52, giai: [0, 3, 5, 7, 10], vong: [0, 0, 3, 4], dan: 'xe', trong: 'manh', nen: null, vol: .42 },    // trận
  trum: { bpm: 148, goc: 50, giai: [0, 1, 3, 5, 7, 8], vong: [0, 1, 0, 5], dan: 'xe', trong: 'manh', nen: null, vol: .42 },  // trùm
  buon: { bpm: 60, goc: 57, giai: [0, 2, 3, 7, 8], vong: [0, 4, 3, 1], dan: 'pad', trong: null, nen: null, vol: .5 },       // buồn: hồi tưởng, chia tay
  vui: { bpm: 108, goc: 62, giai: [0, 2, 4, 7, 9], vong: [0, 3, 4, 0], dan: 'gay', trong: 'nhe', nen: null, vol: .45 },      // vui: đoàn tụ, đùa
  cang: { bpm: 88, goc: 50, giai: [0, 1, 3, 6, 7], vong: [0, 0, 1, 0], dan: 'pad', trong: 'trong', nen: null, vol: .45 },    // căng: đối đầu, phản diện
  ket: { bpm: 72, goc: 60, giai: [0, 2, 4, 7, 9], vong: [0, 3, 5, 4], dan: 'phim', trong: null, nen: null, vol: .5 },          // đoạn kết
};
export const NHAC_BO = { hem_pho: 'pho', lang_ben_do: 'lang', ban_may: 'ban', bai_gio: 'bien', toa_nha: 'dem', toa_khang: 'dem', van_phong: 'dem', cong_truong: 'ket' };
function not(t, f, d, loai, v, dich) {
  const o = AC.createOscillator(), g = AC.createGain(); let ra = g;
  o.type = { phim: 'triangle', sao: 'sine', gay: 'triangle', pad: 'sine', xe: 'sawtooth', bass: 'triangle' }[loai] || 'sine'; o.frequency.setValueAtTime(f, t);
  if (loai === 'sao') { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 5.2; lg.gain.value = f * .012; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d + .1); }
  if (loai === 'xe') { const fl = AC.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(1800, t); fl.frequency.exponentialRampToValueAtTime(400, t + d); g.connect(fl); ra = fl; }
  const tan = loai === 'gay' || loai === 'phim' ? d * .9 : d, len = loai === 'pad' ? d * .4 : .01;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len); g.gain.exponentialRampToValueAtTime(.0008, t + tan);
  o.connect(g); ra.connect(dich); o.start(t); o.stop(t + d + .05);
}
function on(t, d, v, loc, dich, f0 = 0) {   // tiếng ồn ngắn (trống, hi-hat); f0 > 0 = trống trầm
  if (f0) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(f0 * 2.2, t); o.frequency.exponentialRampToValueAtTime(f0, t + .08); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(dich); o.start(t); o.stop(t + d); return; }
  const len = Math.ceil(AC.sampleRate * d), b = AC.createBuffer(1, len, AC.sampleRate), c = b.getChannelData(0); for (let i = 0; i < len; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = loc; g.gain.value = v; s.connect(f).connect(g).connect(dich); s.start(t);
}
function nenLap(k, dich) {   // tiếng nền: rè, dế, gió, sóng
  const len = AC.sampleRate * 4, b = AC.createBuffer(1, len, AC.sampleRate), c = b.getChannelData(0); let x = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; x = k === 'hiss' ? w : x * .985 + w * .015; c[i] = k === 'hiss' ? w * .05 : x * (k === 'song' ? (1.6 + Math.sin(i / len * 6.28 * 2)) : 1.2); }
  if (k === 'de') for (let i = 0; i < len; i++) c[i] = Math.sin(i / AC.sampleRate * 6.28 * 4200) * (Math.sin(i / AC.sampleRate * 6.28 * 18) > .6 ? .03 : 0) * (Math.floor(i / AC.sampleRate * 1.3) % 2 ? 1 : .2);
  const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; s.loop = true; g.gain.value = { hiss: .25, de: .5, gio: .35, song: .45 }[k]; s.connect(g).connect(dich); s.start(); return s;
}
export function dungNhac(mo = .8) {
  const n = nhacDang; nhacDang = null; if (!n) return;
  if (n.audio) { const a = n.audio, v0 = a.volume, t0 = performance.now(); const h = setInterval(() => { const k = (performance.now() - t0) / (mo * 1000); a.volume = Math.max(0, v0 * (1 - k)); if (k >= 1) { clearInterval(h); a.pause(); } }, 50); return; }
  clearInterval(n.h); n.g.gain.setTargetAtTime(0, AC.currentTime, mo / 3); setTimeout(() => { n.nen?.stop(); n.g.disconnect(); }, mo * 1000 + 300);
}
export async function nhac(kieu, { vol = 1 } = {}) {   // bật nhạc nền (đổi kiểu thì chuyển mượt)
  if (!getAC() || /[?&]auto=1/.test(location.search)) return; if (nhacDang?.kieu === kieu) return; dungNhac();
  const me = { kieu }; nhacDang = me;
  try { DS ??= await fetch('nhac/danh-sach.json').then((r) => r.json()).catch(() => []); if (DS.includes(kieu) && nhacDang === me) { const a = new Audio(`nhac/${kieu}.mp3`); a.loop = true; a.volume = .55 * vol; a.muted = tat(); a.play().catch(() => {}); me.audio = a; return; } } catch { /* không có file */ }
  if (nhacDang !== me) return;
  const K = KIEU[kieu] || KIEU.pho, g = AC.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(K.vol * vol * .5, AC.currentTime, .6); g.connect(OUT); me.g = g;
  if (K.nen) me.nen = nenLap(K.nen, g);
  const nhip = 60 / K.bpm / 2; let buoc = 0, tKe = AC.currentTime + .1, giai = 0;   // nốt móc đơn
  const len = () => {
    while (tKe < AC.currentTime + .4) {
      const o = buoc % 64, hop = K.vong[Math.floor(o / 16)], goc = K.goc + K.giai[hop % K.giai.length] - (hop >= K.giai.length ? 12 : 0);
      if (o % 8 === 0) not(tKe, N(goc - 24), nhip * 7, 'bass', .32, g);                                                   // bass mỗi nửa ô
      if (K.dan === 'pad' && o % 16 === 0) for (const b of [0, 4, 7]) not(tKe, N(goc - 12 + b), nhip * 16, 'pad', .08, g);
      if (K.dan === 'phim' && o % 4 === 2) for (const b of [0, 3, 7]) not(tKe, N(goc - 12 + b + (K.giai.includes(4) ? (b === 3 ? 1 : 0) : 0)), nhip * 3, 'phim', .05, g);
      // giai điệu: đi bước nhỏ trên âm giai, nghỉ ngẫu nhiên, lặp lại câu 2 ô
      const lap = Math.floor(o / 32) === 1 ? (o - 32) : o; const r = Math.sin(lap * 12.9898 + K.goc) * 43758.5453 % 1;
      if ((K.trong === 'manh' ? o % 2 === 0 : o % 2 === 0 || r > .7) && Math.abs(r) > .25) { giai = Math.max(-2, Math.min(7, giai + Math.round(r * 4 - (giai > 3 ? 1 : 0)))); const i = ((giai % K.giai.length) + K.giai.length) % K.giai.length;
        not(tKe, N(K.goc + K.giai[i] + 12 * Math.floor(giai / K.giai.length)), nhip * (K.dan === 'sao' ? 2.6 : 1.6), K.dan === 'pad' ? 'sao' : K.dan, K.dan === 'xe' ? .07 : .12, g); }
      if (K.trong === 'manh') { if (o % 4 === 0) on(tKe, .25, .5, 0, g, 55); if (o % 8 === 4) on(tKe, .12, .25, 1500, g); if (o % 2 === 1) on(tKe, .04, .08, 7000, g); }
      if (K.trong === 'nhe') { if (o % 8 === 0) on(tKe, .2, .3, 0, g, 60); if (o % 8 === 4) on(tKe, .06, .08, 3000, g); if (o % 4 === 2) on(tKe, .03, .05, 8000, g); }
      if (K.trong === 'trong' && (o % 8 === 0 || o % 8 === 3)) on(tKe, .3, .35, 0, g, o % 8 ? 110 : 75);
      buoc++; tKe += nhip;
    }
  };
  len(); me.h = setInterval(len, 120);
}
// tiếng lẻ
export function buoc(mat = 'dat') { if (!AC || tat()) return; on(AC.currentTime, .05, mat === 'go' ? .12 : .08, mat === 'cat' ? 900 : 300, OUT); }
export function bam() { if (!AC) return; not(AC.currentTime, 880, .07, 'phim', .08, OUT); }
export function chuong(vui = true) {   // nhạc ngắn khi thắng / thua trận
  if (!AC) return; const t = AC.currentTime; (vui ? [0, 4, 7, 12] : [7, 3, 0, -5]).forEach((b, i) => not(t + i * .14, N(60 + b), .5, 'phim', .12, OUT));
}
// 🐦 tiếng nền ngõ phố buổi sáng (cảnh mở đầu): chim hót, gà gáy xa, xe máy đi qua, chuông xe đạp – tự tổng hợp, lặp ngẫu nhiên tới khi gọi dừng()
export function tiengSang() {
  if (!getAC()) return () => {};
  let dung = false; const R = (a, b) => a + Math.random() * (b - a), hen = (fn, a, b) => { if (!dung) setTimeout(() => { if (dung) return; if (!tat() && AC.state === 'running') fn(AC.currentTime + .05); hen(fn, a, b); }, R(a, b)); };
  const chim = (t) => { const n = 2 + Math.floor(R(0, 4)), f = R(2600, 3800); for (let i = 0; i < n; i++) { const o = AC.createOscillator(), g = AC.createGain(), s = t + i * R(.09, .16);
    o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(f * R(1.15, 1.5), s + .05); o.frequency.exponentialRampToValueAtTime(f * .9, s + .09);
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.035, s + .01); g.gain.exponentialRampToValueAtTime(.0005, s + .1); o.connect(g).connect(OUT); o.start(s); o.stop(s + .12); } };
  const ga = (t) => { const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(), l = AC.createOscillator(), lg = AC.createGain(); o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 3;
    o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(760, t + .25); o.frequency.setValueAtTime(820, t + .35); o.frequency.linearRampToValueAtTime(900, t + .9); o.frequency.exponentialRampToValueAtTime(480, t + 1.4);
    l.frequency.value = 22; lg.gain.value = 25; l.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.025, t + .08); g.gain.setValueAtTime(.025, t + 1.1); g.gain.exponentialRampToValueAtTime(.0005, t + 1.5);
    o.connect(f).connect(g).connect(OUT); o.start(t); l.start(t); o.stop(t + 1.6); l.stop(t + 1.6); };
  const xe = (t) => { const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(), d = R(3, 4.5); o.type = 'sawtooth'; o.frequency.setValueAtTime(R(46, 60), t); o.frequency.linearRampToValueAtTime(R(62, 78), t + d * .5); o.frequency.linearRampToValueAtTime(R(50, 58), t + d);
    f.type = 'lowpass'; f.frequency.value = 420; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + d * .5); g.gain.linearRampToValueAtTime(0, t + d); o.connect(f).connect(g).connect(OUT); o.start(t); o.stop(t + d + .1); };
  const chuongXe = (t) => { for (const s of [0, .22]) for (const h of [1, 2.76]) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 1850 * h; g.gain.setValueAtTime(.03 / h, t + s); g.gain.exponentialRampToValueAtTime(.0004, t + s + .5); o.connect(g).connect(OUT); o.start(t + s); o.stop(t + s + .55); } };
  hen(chim, 900, 3200); hen(chim, 2500, 6000); hen(ga, 9000, 22000); hen(xe, 7000, 16000); hen(chuongXe, 14000, 30000);
  return () => { dung = true; };
}
