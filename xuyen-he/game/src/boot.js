/* Điểm vào: ?canh=<khoá> chạy cắt cảnh, còn lại vào bản thử đánh nhau. ?auto=1: bot chạy nhanh, tự qua thoại. */
const q = new URLSearchParams(location.search), canh = q.get('canh'), auto = q.has('auto');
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
} else {
  await import('./main.js');
}
