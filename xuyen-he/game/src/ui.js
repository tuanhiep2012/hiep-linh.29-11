/* Giao diện: HUD (GDD §13), số sát thương, dấu "!" của Khoa, cắt cảnh chiêu đôi, ra sân, bảng cuối, nút cảm ứng. */
import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const v = new THREE.Vector3();

export function makeUI(G) {
  const fx = $('fx'), marks = new Map(), cuus = new Map();
  const ui = {
    proj(f, dy) { v.set(f.pos.x, (f.rig.top || 1.7) + dy, f.pos.z).project(G.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight, v.z < 1]; },
    pop(f, text, cls = '') {
      const [x, y, ok] = ui.proj(f, .2); if (!ok) return;
      const d = document.createElement('div'); d.className = 'pop ' + cls; d.textContent = text;
      d.style.left = x + (Math.random() - .5) * 30 + 'px'; d.style.top = y + 'px'; fx.appendChild(d); setTimeout(() => d.remove(), 720);
    },
    marks(list) { // dấu "!" trên đầu địch sắp đánh lén Phong
      for (const [f, el] of marks) if (!list.includes(f)) { el.remove(); marks.delete(f); }
      for (const f of list) {
        let el = marks.get(f); if (!el) { el = document.createElement('div'); el.className = 'mark'; el.textContent = '!'; fx.appendChild(el); marks.set(f, el); }
        const [x, y] = ui.proj(f, .45); el.style.left = x + 'px'; el.style.top = y + 'px';
      }
    },
    banner(t, color = '#f2ede0') { const b = $('banner'); b.textContent = t; b.style.color = color; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); },
    sub(who, line) { const s = $('sub'); s.innerHTML = `<b>${who}:</b> ${line}`; s.classList.add('on'); clearTimeout(ui._st); ui._st = setTimeout(() => s.classList.remove('on'), 2600); },
    cut(a, b, mv, who) {
      $('cutA').textContent = a.name[0]; $('cutA').style.background = a.color;
      $('cutB').textContent = b.name[0]; $('cutB').style.background = b.color;
      $('cutMv').textContent = mv; $('cutWho').textContent = who;
      const c = $('cut'); c.classList.add('hide'); void c.offsetWidth; c.classList.remove('hide');
      setTimeout(() => c.classList.add('hide'), 650);
    },
    intro(cards, done) {
      const el = $('intro'); el.classList.remove('hide'); let i = 0, timer;
      const show = () => {
        if (i >= cards.length) { finish(); return; }
        const c = cards[i++]; $('inNm').textContent = c.n.toUpperCase(); $('inNk').textContent = c.nick; $('inLn').textContent = '“' + c.line + '”';
        const card = el.querySelector('.card'); card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
        c.focus?.(); timer = setTimeout(show, 1500);
      };
      const finish = () => { clearTimeout(timer); el.classList.add('hide'); removeEventListener('keydown', finish); removeEventListener('pointerdown', finish); ui.introSkip = null; done(); };
      ui.introSkip = finish;
      setTimeout(() => { addEventListener('keydown', finish, { once: true }); addEventListener('pointerdown', finish, { once: true }); }, 300);
      show();
    },
    buildMates(mates) {
      const R = mates.find((m) => m.key === G.tran.dem); $('count').classList.toggle('hide', !R); if (R) $('cKn').textContent = R.name;
      $('tName').textContent = G.tran.ten;
      $('mates').innerHTML = mates.map((m) => `<div class="mate" id="m_${m.key}"><div class="ring"><div class="face" style="background:${m.color}">${m.name[0]}</div></div><div class="bars"><div class="nm">${m.name.toUpperCase()}<span class="key">U</span></div><div class="bar hp"><b></b></div></div></div>`).join('');
      $('meFace').style.background = G.phong.color;
    },
    hud() {
      const P = G.phong;
      $('meHp').style.transform = `scaleX(${Math.max(0, P.hp / P.maxhp)})`;
      $('meNo').style.transform = `scaleX(${P.no / 100})`; $('meNo').parentNode.classList.toggle('full', P.no >= 100);
      for (const m of G.mates) {
        const el = $('m_' + m.key); if (!el) continue;
        const r = el.querySelector('.ring'); r.style.setProperty('--p', m.combo ? m.anyi : 0); r.classList.toggle('full', m.anyi >= 100 && m.hp > 0);
        el.querySelector('.bar b').style.transform = `scaleX(${Math.max(0, m.hp / m.maxhp)})`; el.classList.toggle('out', m.hp <= 0);
      }
      $('cP').textContent = G.stats.kos[G.phong.key] || 0; $('cK').textContent = G.stats.kos[G.tran.dem] || 0;
      const boss = G.fighters.find((f) => (f.tier === 'truong' || f.doiThu) && f.alive);
      $('boss').classList.toggle('hide', !boss); if (boss) $('boss').firstChild.textContent = boss.doiThu ? boss.name.toUpperCase() : 'ĐỘI TRƯỞNG'; if (boss) $('bossHp').style.transform = `scaleX(${Math.max(0, boss.hp / boss.maxhp)})`;
      ui.mini();
    },
    mini() {
      const c = $('mini'), x = c.getContext('2d'), W = c.width, H = c.height, A = G.world;
      x.clearRect(0, 0, W, H); const sx = W / (A.W * 2), sz = H / (A.D * 2);
      x.fillStyle = '#6a5a48'; for (const s of A.solids) x.fillRect((s.x - s.hw + A.W) * sx, (s.z - s.hd + A.D) * sz, Math.max(2, s.hw * 2 * sx), Math.max(2, s.hd * 2 * sz));
      x.fillStyle = '#c9a23a'; for (const s of A.props) if (!s.fallen) x.fillRect((s.x + A.W) * sx - 3, (s.z + A.D) * sz - 1, 6, 3);
      for (const f of G.fighters) {
        if (!f.alive) continue;
        x.fillStyle = f.role === 'player' ? '#fff' : f.side === 'dan' ? '#f2ede0' : f.side === 'ta' ? (f.role === 'crowd' ? '#6fbf6a' : '#3ad1e8') : f.tier === 'truong' ? '#ff6a2a' : '#c8141d';
        const r = f.role === 'player' ? 4 : 2.5; x.beginPath(); x.arc((f.pos.x + A.W) * sx, (f.pos.z + A.D) * sz, r, 0, 7); x.fill();
      }
    },
    hd(b, dem = 0, that = false) {   // bảng hướng dẫn (trận dạy)
      const el = $('hd'); el.classList.toggle('hide', !b); if (!b) return;
      $('hdT').textContent = b.chu; $('hdN').textContent = b.can ? `${dem}/${b.can}` : ''; $('hdBo').classList.toggle('hide', that);
      el.classList.toggle('that', that); if (that) setTimeout(() => el.classList.add('hide'), 5000);
    },
    lenh() { const el = $('lenh'), L = { theo: 'THEO TÔI', xong: 'XÔNG LÊN', giu: 'GIỮ CHỖ' }[G.lenh]; el.classList.toggle('hide', !G.mates.length); el.textContent = `Lệnh: ${L} · O`; },
    cuu(list, gan, giay) { // người gục: nhắc kéo dậy + thanh tiến độ
      for (const [f, el] of cuus) if (!list.includes(f)) { el.remove(); cuus.delete(f); }
      for (const f of list) {
        let el = cuus.get(f); if (!el) { el = document.createElement('div'); el.className = 'cuu'; el.innerHTML = '<span></span><i><b></b></i>'; fx.appendChild(el); cuus.set(f, el); }
        el.firstChild.textContent = f.cuuBy ? `${f.cuuBy.name} đang kéo…` : f === gan ? `Giữ E: kéo ${f.name} dậy` : `${f.name} gục`;
        el.querySelector('b').style.transform = `scaleX(${Math.min(1, (f.cuuT || 0) / giay)})`;
        const [x, y] = ui.proj(f, -.6); el.style.left = x + 'px'; el.style.top = y + 'px';
      }
    },
    end(win, rows, line, ket, anh = [], may = null) {
      const M = $('endMay'); M.classList.toggle('hide', !may);
      if (may) M.innerHTML = `<b>Máy bạn</b> · FPS trung bình <b>${may.tb}</b> · thấp nhất <b>${may.min}</b> · đông nhất <b>${may.dong}</b> người · đồ hoạ ${may.muc} (×${may.dpr}) · ~${may.calls} lệnh vẽ · màn ${may.man}${may.gpu ? ' · ' + may.gpu : ''}<br><i>Chụp màn hình phần này gửi để chốt số người tối đa cho điện thoại.</i>`;
      const A = $('endAnh'); A.classList.toggle('hide', !anh.length);
      A.innerHTML = anh.length ? `<h4>Nhật ký của Mai · ${G.tran.ten}</h4><div class="ps">${anh.map((u, i) => `<figure><img src="${u}" alt="Ảnh ${i + 1}"><figcaption>Khoảnh khắc ${i + 1}</figcaption></figure>`).join('')}</div>` : '';
      $('endT').textContent = win ? ket.thang : ket.thua; $('endL').textContent = line; $('endL').classList.toggle('hide', !line);
      $('endTb').innerHTML = rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('');
      $('end').classList.remove('hide'); $('hud').classList.add('hide');
    },
  };
  return ui;
}

// điều khiển cảm ứng: cần trái + 5 nút cung phải → giả phím
export function makeTouch(keys, onPause) {
  document.body.classList.add('touch'); $('touch').classList.remove('hide');
  const st = $('stick'), kn = $('knob'); let id = null, cx = 0, cy = 0;
  const setDir = (dx, dy) => {
    const l = Math.hypot(dx, dy), m = Math.min(l, 50), nx = l ? dx / l : 0, ny = l ? dy / l : 0;
    kn.style.left = 45 + nx * m + 'px'; kn.style.top = 45 + ny * m + 'px';
    keys.ax = l > 12 ? nx : 0; keys.az = l > 12 ? ny : 0; keys.run = l > 46;
  };
  st.addEventListener('pointerdown', (e) => { id = e.pointerId; const r = st.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; st.setPointerCapture(id); (window.__xoay?.() ? setDir(e.clientY - cy, cx - e.clientX) : setDir(e.clientX - cx, e.clientY - cy)); });
  st.addEventListener('pointermove', (e) => { if (e.pointerId === id) (window.__xoay?.() ? setDir(e.clientY - cy, cx - e.clientX) : setDir(e.clientX - cx, e.clientY - cy)); });
  const up = (e) => { if (e.pointerId === id) { id = null; setDir(0, 0); } };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  for (const b of document.querySelectorAll('#btns button')) {
    const k = b.dataset.k;
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.classList.add('dn'); keys.down(k); });
    const rel = () => { b.classList.remove('dn'); keys.up(k); };
    b.addEventListener('pointerup', rel); b.addEventListener('pointercancel', rel); b.addEventListener('pointerleave', rel);
  }
  $('tPause').addEventListener('pointerdown', onPause);
}
