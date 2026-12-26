// Đo độ khó: bot đánh THẬT (không bất tử, không tự đầy nộ) từng trận, 2 trận chạy song song.
// node test/can-bang.cjs [khoá…] → bảng: thắng/thua, máu cả đoàn còn lại %, thời gian. Bot đánh vụng (không đỡ, không né) – coi như người mới chơi.
process.env.THAT = '1';
const { runBot } = require('./bot.cjs');
(async () => {
  const TRAN = (await import('../src/tran/index.js')).TRAN, ds = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(TRAN), kq = [];
  let i = 0; const chay = async () => { while (i < ds.length) { const k = ds[i++]; try { const r = await runBot({ tran: k, out: null }); const f = r.final; kq.push({ k, thang: f.ketThuc?.thang ?? null, giay: f.ketThuc?.giay ?? null, hp: f.hpDoan, dot: f.wave, loi: r.errs?.length || 0 }); } catch (e) { kq.push({ k, loi: String(e).slice(0, 80) }); } console.error(JSON.stringify(kq[kq.length - 1])); } };
  await Promise.all([chay(), chay()]);
  console.log(JSON.stringify(kq.sort((a, b) => ds.indexOf(a.k) - ds.indexOf(b.k))));
})();
