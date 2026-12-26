/* Điểm vào: ?canh=<khoá> chạy cắt cảnh, ?duong=<khoá> lái quãng đường, ?tran=<khoá> vào trận (kể cả khi có pho= để quay về), ?pho=<khoá> bản đồ đi bộ, còn lại bản thử đánh nhau. ?auto=1: bot chạy nhanh, tự qua thoại. */
const q = new URLSearchParams(location.search), canh = q.get('canh'), duong = q.get('duong'), auto = q.has('auto');
const $ = (id) => document.getElementById(id);
const { nutVePho, tuPho } = await import('./luu.js'), { diTo } = await import('./chuyen.js');
if (q.has('nhatky')) { (await import('./nhat-ky.js')).moNhatKy(); document.getElementById('nkDong').onclick = () => { location.search = ''; }; }
if (canh) {
  $('menu').classList.add('hide');
  const { CANH } = await import('./canh/index.js'), { playScene, setAudio } = await import('./canh/play.js');
  const data = (await (CANH[canh] || CANH['roi-pho'])()).default;
  const go = async () => {
    $('canhStart').classList.add('hide'); $('canhUI').classList.remove('hide');
    if (!auto) { const am = await import('./am-thanh.js'); setAudio(am.getAC()); am.nutAm(); am.khiBam(() => {}); am.nhac(data.nhac || am.NHAC_BO[data.bo] || 'pho', { vol: .6 }); if (data.nen === 'sang') am.tiengSang(); }
    await playScene(data, { auto });
    if (data.tiep && !auto && !q.has('mot')) { const u = new URLSearchParams(location.search); u.set('canh', data.tiep); u.set('lien', '1'); diTo(u.toString(), '', '', { thay: true }); return; }   // chuỗi cảnh liền: data.tiep = khoá cảnh kế
    if (data.sau && !auto && !q.has('mot')) { const u = new URLSearchParams(location.search); u.delete('canh'); u.delete('lien'); for (const [k, v] of new URLSearchParams(data.sau.mo)) u.set(k, v); if (data.sau.diem) u.set('diem', data.sau.diem); diTo(u.toString(), data.sau.ten || '', data.sau.o || '', { thay: true }); return; }   // cảnh nối thẳng vào trận: data.sau = { mo: 'tran=…', diem, ten, o }
    if (tuPho && !auto) { nutVePho($('canhEnd'), true, { ngay: true }); return; }   // mở từ bản đồ: xong là mờ về bản đồ
    $('canhEnd').classList.remove('hide'); nutVePho($('canhEnd'));
  };
  $('cName').textContent = data.ten;
  $('canhReplay').onclick = () => location.reload();
  $('canhMenu').onclick = () => { location.search = ''; };
  if (auto || q.has('lien') || tuPho) go(); else { $('canhStart').classList.remove('hide'); $('canhGo').onclick = go; }
} else if (duong) {
  $('menu').classList.add('hide');
  const { DUONG } = await import('./duong/index.js'), { playRoad } = await import('./duong/drive.js');
  const data = (await (DUONG[duong] || DUONG['duong-1'])()).default;
  $('canhUI').classList.remove('hide'); $('fade').style.opacity = 0; $('skip').classList.add('hide');
  await playRoad(data, { auto });
} else if (q.get('pho') && !q.get('tran')) {   // có tran= thì vào trận (pho= lúc đó chỉ là bản đồ để quay về)
  $('menu').classList.add('hide');
  const { PHO } = await import('./pho/index.js'), { playPho } = await import('./pho/walk.js');
  $('canhUI').classList.remove('hide'); $('fade').style.opacity = 0; $('skip').classList.add('hide');
  const k = PHO[q.get('pho')] ? q.get('pho') : 'khu-tro'; await playPho((await PHO[k]()).default, { auto, khoa: k });
} else {
  await import('./main.js');
}
