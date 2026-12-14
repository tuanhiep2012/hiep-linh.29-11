/* Điểm vào: ?canh=<khoá> chạy cắt cảnh, ?duong=<khoá> lái quãng đường, còn lại vào bản thử đánh nhau. ?auto=1: bot chạy nhanh, tự qua thoại. */
const q = new URLSearchParams(location.search), canh = q.get('canh'), duong = q.get('duong'), auto = q.has('auto');
const $ = (id) => document.getElementById(id);
if (canh) {
  $('menu').classList.add('hide');
  const { CANH } = await import('./canh/index.js'), { playScene, setAudio } = await import('./canh/play.js');
  const data = (await (CANH[canh] || CANH['roi-pho'])()).default;
  const go = async () => {
    $('canhStart').classList.add('hide'); $('canhUI').classList.remove('hide');
    if (!auto) try { setAudio(new (window.AudioContext || window.webkitAudioContext)()); } catch { /* không tiếng */ }
    await playScene(data, { auto });
    $('canhEnd').classList.remove('hide');
  };
  $('cName').textContent = data.ten;
  $('canhReplay').onclick = () => location.reload();
  $('canhMenu').onclick = () => { location.search = ''; };
  if (auto) go(); else { $('canhStart').classList.remove('hide'); $('canhGo').onclick = go; }
} else if (duong) {
  $('menu').classList.add('hide');
  const { DUONG } = await import('./duong/index.js'), { playRoad } = await import('./duong/drive.js');
  const data = (await (DUONG[duong] || DUONG['duong-1'])()).default;
  $('canhUI').classList.remove('hide'); $('fade').style.opacity = 0; $('skip').classList.add('hide');
  await playRoad(data, { auto });
} else {
  await import('./main.js');
}
