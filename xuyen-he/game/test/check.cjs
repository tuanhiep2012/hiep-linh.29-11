// Kiểm tra nhanh: npm run check [khoá trận/cảnh …] [--no-bot]
// 1) soát dữ liệu từng trận (nhân vật có thật, loại vật có thật, toạ độ trong sân, đợt lính hợp lệ)
// 2) soát kịch bản cắt cảnh (lệnh có thật, người nói / diễn viên có trong chars-data)
// 3) cho bot đánh thử từng trận, chạy từng cảnh. In mỗi trận 1 dòng; chỉ in chi tiết khi có lỗi.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), args = process.argv.slice(2), noBot = args.includes('--no-bot');
const imp = (p) => import(require('url').pathToFileURL(path.join(ROOT, p)).href);

(async () => {
  const { TRAN } = await imp('src/tran/index.js'), { HEROES, TIERS } = await imp('src/data.js');
  const LOAI = [...fs.readFileSync(path.join(ROOT, 'src/world.js'), 'utf8').matchAll(/^  (\w+): \(s, x, z/gm)].map((m) => m[1]);
  const { CANH } = await imp('src/canh/index.js'), { DUONG: DUONG0 } = await imp('src/duong/index.js'), { PHO: PHO0 } = await imp('src/pho/index.js');
  const ids = args.filter((a) => !a.startsWith('--'));
  const list = ids.length ? ids.filter((i) => TRAN[i] || (!CANH[i] && !DUONG0[i] && !PHO0[i])) : Object.keys(TRAN), canhs = ids.length ? ids.filter((i) => CANH[i]) : Object.keys(CANH);
  let fail = 0;
  for (const id of list) {
    const bad = [];
    if (!TRAN[id]) { console.log(`✗ ${id}: không có trong src/tran/index.js`); fail++; continue; }
    const T = (await TRAN[id]()).default, W = T.san.w / 2, D = T.san.d / 2;
    const inSan = (x, z, what) => { if (Math.abs(x) > W - .3 || Math.abs(z) > D - .3) bad.push(`${what} (${x}, ${z}) ra ngoài sân ±${W}×±${D}`); };
    for (const [k, x, z] of T.doi) { if (!HEROES[k]) bad.push(`đội: chưa có nhân vật "${k}" trong data.js`); inSan(x, z, k); }
    if (T.dem && !T.doi.some(([k]) => k === T.dem)) bad.push(`dem: "${T.dem}" không có trong đội`);
    for (const [l, x, z] of T.vat) { if (!LOAI.includes(l)) bad.push(`vật: loại "${l}" chưa có (có: ${LOAI.join(', ')})`); inSan(x, z, l); }
    for (const [x, z] of T.dan || []) inSan(x, z, 'dân');
    for (const [x, z] of T.cong || []) inSan(x, z, 'cổng');
    for (const [k, x, z] of T.doiThu || []) { if (!HEROES[k]) bad.push(`đối thủ: chưa có nhân vật "${k}"`); inSan(x, z, k); }
    for (const [x, z] of T.xem || []) inSan(x, z, 'người xem');
    for (const [k, x, z] of T.npc || []) { if (!HEROES[k]) bad.push(`npc: chưa có "${k}" trong HEROES`); inSan(x, z, k); }
    if (T.giatHang) inSan(...T.giatHang.thoat.map((v) => v * .98), 'lối thoát');
    if (!T.dot.length && !T.doiThu?.length) bad.push('trận không có đợt lính lẫn đối thủ');
    { const coAi = new Set([...T.doi.map(([k]) => k), ...(T.doiThu || []).map(([k]) => k), ...(T.npc || []).map(([k]) => k), ...(T.xem || []).map((_, i) => 'xem' + (i + 1)), ...(T.dot.length ? ['dich'] : []), ...(T.doiCo || []).map(([k]) => k), ...T.dot.flatMap((w) => [w, ...(w.chon || [])]).flatMap((w) => [...(w.vao || []), ...(w.vien || [])].map(([k]) => k)), ...Object.keys(T.thoai?.ten || {}), ...(T.pha || []).flatMap((p) => (p.vao || []).map(([k]) => k)), ...T.dot.flatMap((w) => Object.keys(w).filter((k) => HEROES[k] && TIERS[k]))]);
      const soat = (ls, o) => { for (const it of ls || []) { if (Array.isArray(it)) { if (!coAi.has(it[0])) bad.push(`thoại ${o}: "${it[0]}" không có trong trận`); } else if (it.chon) it.chon.forEach((c) => soat(c.sau, o)); else if (it.neu) soat(it.ds, o); } };
      soat(T.thoai?.truoc, 'trước'); (T.pha || []).forEach((p, i) => { soat(p.thoai, 'pha ' + (i + 2)); for (const t of [p.ai, ...Object.keys(p.linh || {})]) if (!TIERS[t]) bad.push(`pha ${i + 2}: chưa có bậc "${t}"`); for (const [k] of p.vao || []) if (!HEROES[k]) bad.push(`pha ${i + 2}: vao chưa có "${k}"`); }); for (const [k, ls] of Object.entries(T.thoai?.sau || {})) soat(ls, k); }
    if (T.cho) { if (!TIERS.cho) bad.push('cho: thiếu bậc "cho" trong TIERS'); T.cho.duong.forEach((d, i) => { if (d.length < 2) bad.push(`cho: đường ${i + 1} cần ≥ 2 điểm`); d.forEach(([x, z], j) => j && j < d.length - 1 && inSan(x, z, `đường chợ ${i + 1}`)); }); }
    for (const [k] of T.doi) if (HEROES[k] && T.doi[0][0] !== k && !HEROES[k].ai) bad.push(`đội: "${k}" chưa có hồ sơ ai trong data.js`);
    { const dd = fs.readFileSync(path.join(ROOT, 'src/dong-doi.js'), 'utf8'), CB = [...dd.matchAll(/^  (\w+)\(P, m, G/gm)].map((x) => x[1]), TA = [...dd.matchAll(/^  (\w+): \{\n    thu\(/gm)].map((x) => x[1]);
      for (const [k] of T.doi) { const H = HEROES[k]; if (!H) continue; if (H.combo && !CB.includes(H.combo.id)) bad.push(`đội: chiêu đôi "${H.combo.id}" của ${k} chưa có trong COMBO (dong-doi.js)`); if (H.ai?.tai && !TA.includes(H.ai.tai)) bad.push(`đội: tài "${H.ai.tai}" của ${k} chưa có trong TAI (dong-doi.js)`); } }
    T.dot = T.dot.map((w) => (w.chon ? w.chon.at(-1) : w)).map(({ co, vao, noi, ...w }) => w);   // đợt theo cờ: soát bản mặc định
    T.dot.forEach((w, i) => { for (const k of Object.keys(w)) if (!['line', 'ra', 'noi', 'vao', 'hoi', 'thoai', 'chon', 'giay', 'vien', 'themCo'].includes(k) && !TIERS[k]) bad.push(`đợt ${i + 1}: bậc "${k}" chưa có`); if (w.ra && (!TIERS[w.ra] || !(T.npc || []).some((n) => n[0] === w.ra))) bad.push(`đợt ${i + 1}: ra "${w.ra}" cần bậc trong TIERS và người đứng trong npc`); });
    T.dot.flatMap((w) => [w, ...(w.chon || [])]).forEach((w) => { for (const [k] of w.vien || []) if (!HEROES[k]) bad.push(`viện binh: chưa có "${k}" trong HEROES`); for (const o of Object.values(w.themCo || {})) for (const k of Object.keys(o)) if (k !== 'noi' && !TIERS[k]) bad.push(`themCo: chưa có bậc "${k}"`); });
    const tong = T.dot.reduce((a, w) => a + Object.keys(w).filter((k) => TIERS[k]).reduce((b, k) => b + w[k], 0) + (w.ra ? 1 : 0), 0);
    if (bad.length) { console.log(`✗ ${id}: dữ liệu sai\n  - ` + bad.join('\n  - ')); fail++; continue; }
    if (noBot) { console.log(`✓ ${id}: dữ liệu ổn · ${T.dot.length ? `${T.dot.length} đợt, ${tong} lính` : `tay đôi ${T.doiThu.map((d) => d[0]).join(', ')}`}${T.huongDan ? ` · ${T.huongDan.length} bước dạy` : ''}`); continue; }
    const { runBot } = require('./bot.cjs');
    const r = await runBot({ tran: id }), F = r.final, c = r.checks, miss = Object.keys(c).filter((k) => !c[k]);
    const hocXong = T.huongDan?.at(-1)?.xong;   // trận học chiêu: thắng bằng làm đủ bước, không cần hạ
    const ok = !r.errs.length && F.state === 'end' && (F.enemies.alive === 0 || hocXong) && !miss.length;
    const tongDich = tong + (T.doiThu?.length || 0);
    console.log(`${ok ? '✓' : '✗'} ${id}: hạ ${F.enemies.total - F.enemies.alive}/${tongDich} · ${F.time}s trong game · ${r.secs}s chạy · lỗi ${r.errs.length}` + (miss.length ? ` · chưa thử được: ${miss.join(', ')}` : ''));
    if (r.errs.length) console.log('  ' + r.errs.slice(0, 3).join('\n  '));
    if (!ok) fail++;
  }
  // cắt cảnh
  const play = fs.readFileSync(path.join(ROOT, 'src/canh/play.js'), 'utf8'), LENH = [...play.matchAll(/^    (\w+): \(/gm)].map((m) => m[1]);
  const CH = new Function(fs.readFileSync(path.join(ROOT, 'src/render/chars-data.js'), 'utf8') + ';return CHARS;')();
  const ids2 = new Set(CH.map((c) => c.id)), names = new Set(CH.map((c) => c.n));
  const { BO } = { BO: [...fs.readFileSync(path.join(ROOT, 'src/canh/bo-canh.js'), 'utf8').matchAll(/^  (\w+)\(scene[,)]/gm)].map((m) => m[1]) };
  for (const id of canhs) {
    const C = (await CANH[id]()).default, bad = [];
    const ids3 = new Set([...ids2, ...Object.entries(C.phu || {}).filter(([, p]) => p.look).map(([k]) => k)]), names3 = new Set([...names, ...Object.values(C.phu || {}).map((p) => p.n)]);
    if (!BO.includes(C.bo)) bad.push(`bộ cảnh "${C.bo}" chưa có (có: ${BO.join(', ')})`);
    let mo = 0, nOpt = 0;   // ▸ Chọn … - lựa chọn … ▸ Hết
    C.kich.split('\n').forEach((l, i) => {
      l = l.trim().replace(/^\?!?[\w-]+\s+/, '');   // dòng có điều kiện ?bugi / ?!bugi
      if (/^▸\s*(Chọn|Hỏi)/.test(l)) { if (mo) bad.push(`dòng ${i + 1}: ▸ Chọn lồng nhau`); mo = i + 1; nOpt = 0; return; }
      if (/^▸\s*Hết/.test(l)) { if (!mo) bad.push(`dòng ${i + 1}: ▸ Hết thừa`); else if (nOpt < 2) bad.push(`dòng ${mo}: cần ≥ 2 lựa chọn`); mo = 0; return; }
      if (l.startsWith('- ')) { if (!mo) bad.push(`dòng ${i + 1}: "- " ngoài ▸ Chọn`); nOpt++; return; }
      if (l.startsWith('@')) { const [c, a1, a2] = l.slice(1).replace(/&$/, '').trim().split(/\s+/); if (!LENH.includes(c)) bad.push(`dòng ${i + 1}: không có lệnh @${c}`); if (c === 'vai' && !ids3.has(a1)) bad.push(`dòng ${i + 1}: không có nhân vật "${a1}"`); }
      else if (l.startsWith('>')) { const n = (l.match(/\*\*(.+?)\*\*/) || [])[1]?.replace(/:$/, '').trim(); if (!n || !names3.has(n)) bad.push(`dòng ${i + 1}: người nói "${n}" không có trong chars-data`); }
    });
    if (mo) bad.push(`dòng ${mo}: ▸ Chọn thiếu ▸ Hết`);
    if (bad.length) { console.log(`✗ cảnh ${id}:\n  - ` + bad.join('\n  - ')); fail++; continue; }
    if (noBot) { console.log(`✓ cảnh ${id}: kịch bản ổn`); continue; }
    const r = await require('./canh.cjs').runCanh({ id }), ok = r.done && !r.errs.length;
    console.log(`${ok ? '✓' : '✗'} cảnh ${id}: chạy ${r.steps} bước · ${r.secs}s · lỗi ${r.errs.length}`); if (r.errs.length) console.log('  ' + r.errs.slice(0, 3).join('\n  '));
    if (!ok) fail++;
  }
  // bản đồ đi bộ (src/pho/): điểm mở tới trận/cảnh/đường có thật, người có trong chars-data hoặc phu, mọi thứ đứng trong vùng đi được
  if (!ids.length || ids.some((i) => i.startsWith('pho'))) {
    const { PHO } = await imp('src/pho/index.js'), { DO: DOs } = await imp('src/luu.js'), { DUONG } = await imp('src/duong/index.js');
    const TAT_DIEM = new Set(); for (const id of Object.keys(PHO)) for (const d of (await PHO[id]()).default.diem) TAT_DIEM.add(d.id);   // điểm của mọi bản đồ (người có thể đổi câu theo điểm ở bản đồ khác)
    for (const id of Object.keys(PHO)) {
      const D = (await PHO[id]()).default, bad = [], trong = (x, z) => D.dat.some(([a, b, c, d]) => x >= a && x <= c && z >= b && z <= d);
      const co = { tran: TRAN, canh: CANH, duong: DUONG, pho: PHO }, ids4 = new Set([...ids2, ...Object.keys(D.phu || {})]);
      if (!trong(D.phong[0], D.phong[1])) bad.push('chỗ Phong đứng ngoài vùng đi được');
      for (const d of D.diem) { if (d.viec) { for (const k of Object.keys(d.viec.do || {})) if (!DOs[k]) bad.push(`việc ${d.id}: đồ "${k}" chưa có trong DO (luu.js)`); if (!d.viec.cho?.length && !d.viec.vit) bad.push(`việc ${d.id}: chưa có chỗ làm`); for (const c of d.viec.cho || []) if (!trong(c.x, c.z)) bad.push(`việc ${d.id}: chỗ (${c.x}, ${c.z}) ngoài vùng đi được`); } else { const [k, v] = (d.mo || '').split('='); if (!co[k]?.[v]) bad.push(`điểm ${d.id}: không có ${d.mo}`); } if (!trong(d.x, d.z)) bad.push(`điểm ${d.id}: ngoài vùng đi được`); }
      for (const n of D.nguoi) { if (!ids4.has(n.id) && !n.look && n.dan == null) bad.push(`người "${n.id}" không có`); for (const k of [n.den, n.khi, ...Object.keys(n.sau || {})]) if (k && !D.diem.some((d) => d.id === k) && !TAT_DIEM.has(k)) bad.push(`người ${n.id}: điểm "${k}" không có`); if (!n.noi?.length) bad.push(`người ${n.id}: chưa có câu nói`); }
      { // vùng đi phải liền một khối: hai ô nối nhau khi chồng lên nhau ít nhất 0,8 m (chạm góc / khe hẹp = tường ẩn); điểm, tiệm, trạm phải đứng tới được từ chỗ Phong
        const R = D.dat, cum = R.map((_, i) => i), goc = (i) => (cum[i] === i ? i : (cum[i] = goc(cum[i])));
        const noi = (i, j) => { const [a, b, c, d] = R[i], [e, f, g, h] = R[j], x0 = Math.max(a, e), x1 = Math.min(c, g), z0 = Math.max(b, f), z1 = Math.min(d, h); return x0 <= x1 && z0 <= z1 && Math.max(x1 - x0, z1 - z0) >= .8; };
        for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) if (noi(i, j)) cum[goc(i)] = goc(j);
        const o = (x, z) => { const i = R.findIndex(([a, b, c, d]) => x > a && x < c && z > b && z < d); return i < 0 ? -1 : goc(i); }, st = o(D.phong[0], D.phong[1]);
        const toi = (x, z, r = 1.4) => [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([dx, dz]) => o(x + dx, z + dz) === st);
        for (const d of D.diem) if (!toi(d.x, d.z)) bad.push(`điểm ${d.id} không đi tới được (vùng đi hở khe / chỉ chạm góc)`);
        // về từ điểm (…&tu=id): walk.js đặt Phong cạnh điểm ở chỗ thoáng (vùng đi, ngoài vật chắn) – phải có ít nhất một chỗ như vậy
        const thoang = (x, z) => R.some(([a, b, c, d]) => x > a + .3 && x < c - .3 && z > b + .3 && z < d - .3) && !(D.chan || []).some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r + .45) && !(D.chanHop || []).some(([a, b, c, d]) => x > a - .45 && x < c + .45 && z > b - .45 && z < d + .45);
        for (const d of D.diem) if (d.mo && ![1.6, 2.4, 1, 3.2].some((r) => [[0, -r], [0, r], [r, 0], [-r, 0], [r * .7, -r * .7], [-r * .7, -r * .7], [r * .7, r * .7], [-r * .7, r * .7]].some(([ox, oz]) => thoang(d.x + ox, d.z + oz)))) bad.push(`điểm ${d.id}: quay về không có chỗ đứng thoáng (kẹt vào vật chắn)`);
        for (const t of [...(D.tram || []), ...(D.tiem?.x !== undefined ? [D.tiem] : [])]) if (!toi(t.x, t.z)) bad.push(`${t.ten || 'tiệm'} không đi tới được`);
      }
      if (bad.length) { console.log(`✗ phố ${id}:\n  - ` + bad.join('\n  - ')); fail++; continue; }
      if (noBot) { console.log(`✓ phố ${id}: dữ liệu ổn (${D.diem.length} điểm, ${D.nguoi.length} người)`); continue; }
      const r = await require('./pho.cjs').runPho({ id });
      console.log(`${r.ok ? '✓' : '✗'} phố ${id}: ${r.res.map(([a, b]) => (b === true ? '✓' : b === false ? '✗' : '') + a + (typeof b === 'string' ? ' ' + b : '')).join(' · ')} · ${r.secs}s · lỗi ${r.errs.length}`); if (r.errs.length) console.log('  ' + r.errs.slice(0, 3).join('\n  '));
      if (!r.ok) fail++;
    }
  }
  // chiêu võ (src/vo/chieu/): khớp có thật, khung theo thứ tự, mốc hợp lệ, đòn gắn chiêu có thật
  {
    const { soat } = await imp('src/vo/rig.js'), { MOVES, VO_THE } = await imp('src/data.js');
    const ds = fs.readdirSync(path.join(ROOT, 'src/vo/chieu')).map((f) => f.replace(/\.js$/, '')), dk = fs.readFileSync(path.join(ROOT, 'src/vo/index.js'), 'utf8');
    for (const k of ds) {
      const bad = soat((await imp(`src/vo/chieu/${k}.js`)).default);
      if (!dk.includes(`'${k}'`)) bad.push('chưa đăng ký ở src/vo/index.js');
      console.log(bad.length ? `✗ chiêu ${k}:\n  - ` + bad.join('\n  - ') : `✓ chiêu ${k}: ổn`); if (bad.length) fail++;
    }
    for (const [m, v] of [...Object.entries(MOVES).map(([m, x]) => [m, x.vo]), ...Object.entries(VO_THE)]) if (v && !ds.includes(v)) { console.log(`✗ đòn ${m}: gắn chiêu "${v}" không có`); fail++; }
  }
  // quãng đường lái xe
  const { DUONG } = await imp('src/duong/index.js'), PROPS = [...fs.readFileSync(path.join(ROOT, 'src/render/props.js'), 'utf8').matchAll(/^  (\w+)\(/gm)].map((m) => m[1]);
  const LOAI_MOC = ['noi', 'vat', 'cau', 'co', 'thung_sam', 'tram', 'day', 'vuot', 'mua', 'lo', 'sau', 'betong', 'ruong', 'phanh', 'het_cat', 'gio', 'sua', 'chon', 'loi'];
  for (const id of ids.length ? ids.filter((i) => DUONG[i]) : Object.keys(DUONG)) {
    const D = (await DUONG[id]()).default, bad = [];
    for (const [k, xe, sau] of D.doan) { if (!ids2.has(k)) bad.push(`đoàn: không có nhân vật "${k}"`); if (!PROPS.includes(xe)) bad.push(`đoàn: không có xe "${xe}"`); if (sau && !ids2.has(sau)) bad.push(`đoàn: không có người ngồi sau "${sau}"`); }
    for (const m of D.moc) {
      if (!LOAI_MOC.includes(m.loai)) bad.push(`mốc ${m.at}: loại "${m.loai}" chưa có`);
      if (m.vat && !PROPS.includes(m.vat)) bad.push(`mốc ${m.at}: không có vật "${m.vat}"`);
      if (m.xe && !PROPS.includes(m.xe)) bad.push(`mốc ${m.at}: không có xe "${m.xe}"`);
      if (m.loai === 'sau') for (const k of Object.keys(m.theo || {})) if (k && !ids2.has(k)) bad.push(`mốc ${m.at}: không có nhân vật "${k}"`);
      if (m.loai === 'vat' && !m.vat && !m.chu) bad.push(`mốc ${m.at}: pano cần vat hoặc chu`);
      if (m.loai === 'noi' && !D.noi[m.id]) bad.push(`mốc ${m.at}: không có đoạn nói "${m.id}"`);
      if (m.at <= 0 || m.at >= 1) bad.push(`mốc ${m.at}: phải trong (0, 1)`);
    }
    if (bad.length) { console.log(`✗ đường ${id}:\n  - ` + bad.join('\n  - ')); fail++; continue; }
    if (noBot) { console.log(`✓ đường ${id}: dữ liệu ổn · ${D.moc.length} mốc`); continue; }
    const r = await require('./duong.cjs').runDuong({ id }), ok = r.done && !r.errs.length;
    console.log(`${ok ? '✓' : '✗'} đường ${id}: ${ok ? 'tới đích' : 'chưa tới đích'} · xăng ${r.final?.fuel} · bền ${r.final?.dur} · ${r.secs}s · lỗi ${r.errs.length}`); if (r.errs.length) console.log('  ' + r.errs.slice(0, 3).join('\n  '));
    if (!ok) fail++;
  }
  process.exit(fail ? 1 : 0);
})();
