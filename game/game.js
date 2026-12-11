// BÁ VƯƠNG HỌC ĐƯỜNG (tên cũ: Trường Loạn) — Bước 2: trường 3D đi lại tự do, gây sự từng lớp, thu phục, tay sai.
import * as THREE from 'three';

const V3 = THREE.Vector3;
const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = (a) => a[Math.random() * a.length | 0];

// ---------- Dữ liệu trường ----------
// pre: thoại trước khi đánh đầu gấu (lần đầu) · post: thoại khi thu phục. 'b' = đầu gấu của lớp đó
const CLS_ALL = [ // 12 phòng lớp: A, B, C, D mỗi khối. Dãy D đi theo lớp của nhân vật chính (phòng đó không có đầu gấu)
  { id: '10A', epi: 'THIÊN TÀI CHUYÊN TOÁN – ĐẤM NHƯ MÁY TÍNH', grade: 10, name: 'Chuyên Toán', boss: 'Minh "Máy Tính"', color: 0x2d6cdf, hair: 0x111111, style: 'fast', desc: 'Đánh nhanh, combo dài', tip: 'Đấm liên hoàn — giữ L để đỡ rồi phản đòn',
    pre: [['b', 'Xác suất mày thắng: 3,7%. Tao tính rồi.'], ['phong', 'Tính lại đi. Quên cộng nắm đấm của tôi.']],
    post: [['b', 'Sai số… quá lớn. Được, 10A theo mày.'], ['phong', 'Làm kế toán cho phe mình nhé.']] },
  { id: '10B', epi: 'ĐỘI TRƯỞNG ĐỘI BÓNG – CÚ SÚT HẤT NGÃ', grade: 10, name: 'Đội bóng', boss: 'Tuấn "Sút"', color: 0x2fa04a, hair: 0x5a3a1a, style: 'kick', desc: 'Đá mạnh, tầm xa', tip: 'Cú sút hất ngã — bấm Space để né sang bên',
    pre: [['b', 'Sân này là sân nhà tao. Mày chỉ là quả bóng thôi!'], ['phong', 'Quả bóng này biết đá lại đấy.']],
    post: [['b', 'Thẻ đỏ… cho tao. 10B theo mày, đội trưởng.']] },
  { id: '10C', epi: 'CƠN GIÓ DÂN NHẢY – KHÔNG AI CHẠM ĐƯỢC', grade: 10, name: 'Dân nhảy', boss: 'Vy "Gió"', color: 0xd94fa0, hair: 0x2a1a3a, style: 'dodge', desc: 'Né giỏi, khó đánh trúng', female: true, tip: 'Né giỏi — đánh ngay sau khi nó vừa ra đòn',
    pre: [['b', 'Đánh trúng được tớ thì nói chuyện tiếp. Mà chắc không có lần đó đâu~'], ['phong', 'Vậy tôi đánh nhiều lần.']],
    post: [['b', 'Hừ, được rồi! 10C theo cậu. Nhưng nhảy thì vẫn là tớ dẫn đầu.']] },
  { id: '11A', epi: 'KẺ QUẬY NHẤT TRƯỜNG – VẾT SẸO KHÔNG BIẾT SỢ', grade: 11, name: 'Quậy nhất trường', boss: 'Hùng "Sẹo"', color: 0x8a2020, hair: 0xd9b43a, style: 'bat', desc: 'Đấm nặng, hay hất ngã', tip: 'Đòn nặng hất ngã — giữ L để đỡ hoặc Space để né',
    pre: [['b', 'Thấy vết sẹo này không? Thằng làm ra nó giờ đang học lại lớp 1.'], ['phong', 'Bên má kia còn trống đấy.']],
    post: [['b', 'Khá lắm thằng nhóc… Từ giờ 11A đi sau lưng mày.']] },
  { id: '11B', epi: 'TRUYỀN NHÂN VÕ ĐƯỜNG – THẾ THỦ BẤT BẠI', grade: 11, name: 'Võ thuật', boss: 'Bảo "Võ Đường"', color: 0xe0e0e0, hair: 0x111111, style: 'guard', desc: 'Đỡ đòn giỏi', tip: 'Đỡ giỏi — dùng ĐÁ (K) hoặc đòn đấm thứ 3 để phá thế',
    pre: [['b', 'Võ đường dạy tao: không bao giờ ra đòn trước.'], ['phong', 'Tôi thì được dạy: ra đòn trước cho chắc.']],
    post: [['b', 'Thế thủ của tao… thủng rồi. Tao xin bái phục.']] },
  { id: '11C', epi: 'THỦ LĨNH BẦY ĐÀN – BỐN CHỤC ĐỨA SAU LƯNG', grade: 11, name: 'Đánh hội đồng', boss: 'Cường "Bầy Đàn"', color: 0x9a8a2a, hair: 0x111111, style: 'swarm', desc: 'Rất đông, gọi tiếp viện', tip: 'Rất đông, còn gọi thêm người — mang nhiều lính, để dành chiêu nộ',
    pre: [['b', 'Một mình mày? Bọn tao bốn chục đứa!'], ['phong', 'Đông thì xếp hàng. Từng đứa một.']],
    post: [['b', 'Đ-được rồi, cả bầy theo mày! …Mà mày bao trà sữa không?']] },
  { id: '12A', epi: 'LỚP TRƯỞNG MAFIA – MỘT LỜI CẢ LỚP NGHE', grade: 12, name: 'Lớp trưởng mafia', boss: 'Khánh "Lớp Trưởng"', color: 0x3a3a7a, hair: 0x111111, style: 'command', desc: 'Điều binh khiển tướng', tip: 'Khánh đứng sau tăng sức cho đàn em trong vòng sáng — hạ được Khánh là cả lớp tan',
    pre: [['b', 'Sổ đầu bài do tao ghi. Tên mày sẽ nằm ở dòng "vi phạm".'], ['phong', 'Ghi thêm dòng "thua lớp trưởng mới" nữa.'], ['b', 'Cả lớp nghe lệnh: DỒN NÓ!']],
    post: [['b', 'Tao điều binh cả đời… hôm nay mới gặp tướng thật. 12A nghe lệnh mày.']] },
  { id: '12B', epi: 'NGỌN NÚI KHỐI 12 – TỪNG QUẬT NGÃ THẦY THỂ DỤC', grade: 12, name: 'Đô vật', boss: 'Sơn "Núi"', color: 0x8a5a2a, hair: 0x111111, style: 'grapple', desc: 'To khỏe, tóm và quật ngã', scale: 1.4, tip: 'Đòn quật không đỡ được — thấy Sơn nháy vàng thì NÉ (Space). Đòn nhẹ không làm nó khựng, dùng ĐÁ',
    pre: [['b', '(bẻ khớp tay rắc rắc) Tao từng quật ngã cả thầy thể dục.'], ['phong', 'Thầy có né không?'], ['b', '…Không.'], ['phong', 'Thế thì khác rồi.']],
    post: [['b', 'Núi… đổ rồi. Sơn này từ nay làm khiên cho mày.']] },
  { id: '12C', epi: 'LÃO LÀNG LƯU BAN 2 NĂM', grade: 12, name: 'Lão làng', boss: 'Đại "Lưu Ban"', color: 0x555555, hair: 0x777777, style: 'vet', desc: 'Lưu ban 2 năm, phản đòn, chơi bẩn', tip: 'Đỡ xong là phản đòn — dùng ĐÁ (K) phá thế. Né bụi phấn, càng ít máu nó càng nhanh',
    pre: [['b', 'Tao ngồi lớp 12 ba năm rồi. Mấy chiêu của mày, tao chán từ hồi mày học cấp hai.'], ['phong', 'Thế năm nay anh tốt nghiệp nhé. Tôi tiễn.']],
    post: [['b', 'Ha… hậu sinh khả úy. Lão già này theo mày — nhưng nhớ cho chép bài.']] },
  { id: '10D', epi: 'TRÙM QUÁN NÉT – LÌ ĐÒN NHƯ BOSS CUỐI', grade: 10, name: 'Hội quán nét', boss: 'Lâm "Lì"', color: 0x2a7a7a, hair: 0x111111, style: 'brawl', desc: 'Lì đòn, lao vào đấm liên hoàn', tip: 'Đừng đứng đấm tay đôi với nó – né sang bên rồi đá',
    pre: [['b', 'Tao chơi game thâu đêm, ăn đấm thâu ngày. Mày đấm tao không đau đâu.'], ['phong', 'Thế để tôi đấm thêm vài phát cho chắc.']],
    post: [['b', 'Hết máu thật rồi… Game over. 10D theo mày, khỏi chơi lại.']] },
  { id: '11D', epi: 'LỚP CỦA NHÂN VẬT CHÍNH', grade: 11, name: 'Lớp của Phong', boss: 'Phong', color: 0xc8141d, hair: 0x111111, style: 'fast', desc: '', tip: '', pre: [], post: [] },
  { id: '12D', epi: 'CÁO GIÀ CUỐI DÃY – CHƠI XỎ CÓ BÀI BẢN', grade: 12, name: 'Hội chơi xỏ', boss: 'Thịnh "Cáo"', color: 0x6a4a9a, hair: 0x3a2a1a, style: 'trick', desc: 'Né giỏi, hay ném phấn, chơi xỏ', tip: 'Áp sát liên tục, đừng để nó lùi ra ném phấn',
    pre: [['b', 'Đánh nhau mà đánh thẳng mặt thì phí cái đầu. Mày có thấy viên phấn trong tay tao không?'], ['phong', 'Thấy. Nên tôi sẽ không cho anh kịp ném.']],
    post: [['b', 'Cáo già cũng có ngày sập bẫy… 12D theo mày. Tao lo mưu, mày lo đấm.']] },
];
const CLASSES = CLS_ALL.filter((c) => c.id !== '11D'); // các lớp có đầu gấu (trừ phòng của nhân vật chính) – applyYear dựng lại mỗi năm
// Trùm trường trên sân thượng: mở khi thu phục đủ 11 lớp
const LONG = { id: 'HL', grade: 13, name: 'Sân thượng', boss: 'Long "Hắc Long"', color: 0x141414, hair: 0x111111, style: 'long', desc: 'Trùm trường, đủ mọi ngón đòn', scale: 1.2, epi: 'TRÙM TRƯỜNG – BA NĂM GIỮ SÂN THƯỢNG',
  tip: 'Hạ Hắc Long Hội trước. Tay đôi thì né đòn quật, phá thế bằng ĐÁ', bossMul: { hp: 1.25, atk: 1.25 },
  pre: [['b', 'Lên được tới đây cơ à. Mười một lớp… khá đấy, ma mới.'], ['phong', 'Trường này không cần vua. Xuống sân nói chuyện đi.'], ['b', 'Muốn nói chuyện thì nói bằng nắm đấm. Hắc Long Hội — xử nó!']],
  mid: [['b', 'Lũ vô dụng… CÚT HẾT! Tao với mày, tay đôi!'], ['tung', 'Phong! Bọn tao bị đẩy xuống cầu thang rồi!'], ['phong', 'Không sao. Đứng dưới chờ tôi.']],
  post: [['b', '…Ba năm giữ sân thượng, chưa ai làm tao ngã.'], ['phong', 'Giờ có rồi. Xuống sân đi — cả trường đang chờ.'], ['b', 'Hắc Long… từ nay theo mày, Phong.']] };
LONG.lose = [['b', '…Hự. Mày… làm tao chảy máu.'], ['nar', 'Long đứng dậy. Ánh mắt hắn đổi khác hẳn.'], ['b', 'Ba năm trên sân thượng không phải để thua một thằng ma mới!'],
  ['nar', 'Một cú. Chỉ một cú. Phong đổ xuống nền bê tông.'], ['b', 'Về đi. Mười một lớp theo mày vì mày thắng. Giờ mày thua rồi, xem còn ai theo.']];
// Trận chung kết giữa sân trường: đủ 11 lớp thì Hắc Long Hội (+ Thiết Lĩnh) chiếm sân, thắng mới mở sân thượng
const FINAL = { id: 'SÂN TRƯỜNG', grade: 13, name: 'Trận chung kết', boss: 'Hổ "Tả Hộ Pháp"', color: 0x6a1414, hair: 0x5a1010, style: 'long', scale: 1.25,
  desc: 'Cánh tay phải của Long, cầm đầu Hắc Long Hội', epi: 'CÁNH TAY PHẢI CỦA LONG', bossMul: { hp: 1.1, atk: 1.1 },
  tip: 'Hạ phó tướng và đầu sỏ để địch mất sĩ khí — coi chừng bị tạt sườn từ cổng trường',
  pre: [['b', 'Muốn lên sân thượng thì bước qua tao trước đã.'], ['phong', 'Không cần bước qua. Chỉ cần mày tránh đường.']],
  post: [['b', 'Tao… chỉ là tay chân. Long đang chờ mày trên sân thượng.'], ['khoa', 'Cả trường thấy hết rồi, Phong. Giờ chỉ còn một người.'], ['phong', 'Lên thôi.']] };
const FINAL_AT = new V3(0, 0, 1.5), FINAL_DOOR = { cls: FINAL, pos: FINAL_AT, out: new V3(0, 0, 1), face: Math.PI };
const ALL = [...CLASSES, LONG];
const HOME = { id: '11D', home: true, name: 'Lớp của Phong', color: 0xc8141d }; // id đổi theo năm: phòng dãy D đang chứa lứa của nhân vật chính
const D_DOORS = [], GB_FLAG = {};
const orgIs = (k) => !!(save.succ && save.succ.org === k); // xuất thân người kế vị
const heroName = () => (save.succ && save.succ.name) || 'Phong';
const rawName = (n) => String(n || 'Phong').replace(/Phong/g, 'Ph\u200bong'); // tên người cũ: không bị đổi sang tên người kế vị
const pals = () => save.succ || (save.chOn === 1 && !(save.year > 0) && !save.seen.tung) ? [] : ['tung', 'khoa']; // chương 1: Tùng còn là trùm 11D, chưa theo Phong // Tùng, Khoa ra trường cùng Phong
const homeRm = () => ['10D', '11D', '12D'].find((r) => ((save.coh || {})[r] || r) === (save.homeK || '11D')) || '11D';
// danh tiếng → danh hiệu
const TITLES = [[0, 'Ma mới'], [40, 'Kẻ gây sự'], [120, 'Hung thần khối 10'], [250, 'Cơn bão Hắc Long'], [450, 'Kẻ đứng đầu Hắc Long'], [700, 'Huyền thoại cả phố']];
const titleOf = (f = save.fame) => save.heir && save.heir.st >= 4 ? 'Bá vương truyền ngôi' : save.campFin ? 'Bá vương cả quận' : save.river && save.river.wins ? 'Bá chủ bờ sông' : save.camp && campN() ? CAMP_T[campN() - 1] : TITLES.filter((t) => f >= t[0]).pop()[1];
function fameChange(d) {
  if (d > 0 && save.build.hall) d = Math.round(d * 1.1);
  if (d > 0 && orgIs('moi')) d = Math.round(d * 1.5);
  const t0 = titleOf(); save.fame = Math.max(0, save.fame + d); const t1 = titleOf();
  return d ? ` Danh tiếng ${d > 0 ? '+' : ''}${d}.` + (t1 !== t0 ? (d > 0 ? ` Danh hiệu mới: "${t1}"!` : ` Tụt danh hiệu: "${t1}".`) : '') : '';
}
// học sinh trường khác tìm đến cổng trường thách đấu
const RIVALS = { names: ['Lâm "Rắn"', 'Quân "Búa"', 'Toàn "Điên"', 'Hải "Cá Mập"', 'Nam "Lì"', 'Khải "Gai"'],
  schools: [['THPT Bến Sông', 0x2a6a8a], ['THPT Kỹ Thuật', 0x8a6a2a], ['THPT Thiết Lĩnh', 0x5a5a5a], ['Trường nghề Cầu Sắt', 0x6a2a6a]],
  styles: ['fast', 'kick', 'bat', 'guard', 'dodge'],
  lines: ['Nghe đồn mày là "{t}" của Hắc Long. Tao sang kiểm tra.', 'Trường tao cử tao sang. Thắng mày là cả phố biết tên tao.', 'Danh tiếng mày to quá. Để tao bớt cho.'] };
// 3 tướng bỏ phe sau trận thua Long lần đầu: nói chuyện rồi thắng đấu tập để gọi về
const LEFT = {
  '11A': { talk: [['b', 'Tao theo mày vì nghĩ mày không bao giờ ngã. Hoá ra cũng ngã.'], ['phong', 'Ngã thì đứng dậy. Anh có vết sẹo, anh hiểu rõ hơn ai hết.'], ['b', '…Đấu với tao. Thắng thì tao tin mày đứng dậy được thật.']], back: 'Ừ. Mày đứng dậy được. Tao theo mày lần nữa.' },
  '10B': { talk: [['b', 'Long đáng sợ quá… Tao thấy mày nằm đó mà chân run.'], ['phong', 'Tôi cũng sợ. Nhưng đá bóng mà sợ thua thì đừng ra sân.'], ['b', '…Thế thì kiểm tra tao xem. Đấu một trận.']], back: 'Ra sân thôi, đội trưởng. Lần này tao không chạy.' },
  '12A': { talk: [['b', 'Tao tính rồi: theo kẻ thua là tự sát.'], ['phong', 'Anh từng nói dẫn dắt khác điều khiển. Lúc dễ thì ai chả dẫn được.'], ['b', '…Chứng minh đi. Đánh với tao.']], back: 'Tính sai một lần. Ghi vào sổ: lớp trưởng theo mày.' },
};
// bảng xếp hạng đầu gấu: mạnh nhất trước. Phong đứng ngay trên đầu gấu mạnh nhất mình đã hạ
const RANK_ORDER = ['HL', '12C', '12D', '12B', '12A', '11A', '11D', '11C', '11B', '10D', '10B', '10A', '10C'];
function rankList() { const L = RANK_ORDER.filter((id) => ALL.some((c) => c.id === id)), // bỏ phòng lớp của Phong (không có đầu gấu)
    i = L.findIndex((id) => save.won.includes(id)); L.splice(i < 0 ? L.length : i, 0, 'phong'); return L; }
const phongRank = () => rankList().indexOf('phong') + 1;
// 11C phản bội khi vừa xong khối 11 · Long phục kích ở nhà xe
const BETRAY = {
  hub: [['nar', 'Vừa thu phục xong khối 11, sân trường bỗng ồn ào. Cả bầy 11C kéo nhau ra đứng sau lưng… đám khối 12.'],
    ['b', 'Xin lỗi nhé Phong. Khối 12 hứa cho bọn tao ngồi căng tin cả năm. Bên nào đông thì tao theo bên đó.'],
    ['khoa', 'Tớ biết mà… Cường lúc nào cũng theo số đông.'], ['tung', 'Thằng phản phúc! Bao nhiêu trà sữa tao bao nó!'],
    ['b', 'Khối 12 dặn rồi: còn 11C chặn đường thì mày đừng hòng lên tầng trên.'], ['phong', 'Vậy tôi đánh lại 11C. Lần này cho cậu nhớ ai mới là anh em.']],
  pre: [['b', 'Lại là mày… Lần này có anh em khối 12 đứng sau tao!'], ['phong', 'Đứng sau thì vô ích. Đứng cạnh mới là anh em.']],
  post: [['b', 'T-tao sai rồi… Bọn khối 12 chạy hết, chỉ có mày quay lại kéo tao dậy.'], ['phong', 'Lần sau đứng cạnh tôi. Không cần đông, chỉ cần thật.'], ['b', '…Ừ. 11C về lại. Lần này thật lòng.']],
};
const LONG_AMB = {
  pre: [['nar', 'Nhà xe vắng tanh. Tiếng xích xe đạp lách cách sau lưng.'], ['b', 'Mới sáu lớp mà đã đi lại ngông nghênh thế à, ma mới?'], ['phong', '…Long?'],
    ['b', 'Hắc Long Hội, chào hỏi ma mới một chút. Tao chỉ đứng xem.']],
  watch: ['Để xem mày được mấy hiệp.', 'Đánh cũng ra gì đấy.', 'Bọn này chỉ là khởi động thôi.', 'Đừng làm tao thất vọng.', 'Chậm quá.'],
  post: [['b', '(vỗ tay chậm) …Khá. Mười hai đứa mà không quỵ.'], ['b', 'Lên được sân thượng thì tao đích thân tiếp. Đừng để tao chờ lâu.'], ['phong', 'Anh sẽ không phải chờ lâu đâu.']],
};
// thoại giữa trận: bong bóng chữ trên đầu, không dừng game
const BARK = {
  hero: ['Để thằng này cho tao!', 'Phong, lùi lại, tao lo!', 'Đứa nào muốn ăn đòn trước?', 'Anh em, xông lên!', 'Đứng sau lưng tao!'],
  foe: ['Đừng để nó qua!', 'Vây nó lại!', 'Đánh thằng khăn đỏ!', 'Lớp mình không thua được!', 'Gọi thêm người đi!'],
  boss: ['Lũ vô dụng, đánh đi!', 'Mày tới số rồi!', 'Chỉ có thế thôi à?', 'Lại đây!', 'Tao chưa đổ mồ hôi đâu.'],
  low: ['Anh Phong…!', 'Em… không trụ nổi…', 'Đau quá…', 'Cứu em với!', 'Đừng lo cho em!'],
  foeLow: ['Đại ca ơi…!', 'Tha cho em!', 'Rút thôi!', 'Không chơi nữa!', 'Mẹ ơi…'],
  bossLow: ['Chưa… chưa xong đâu!', 'Mày… khá đấy.', 'Tao không thua được!', 'Hự… lại đây!', 'Đừng tưởng thế là xong!'],
  heavy: ['Ăn này!', 'Nằm xuống!', 'Chưa đủ đâu!', 'Ha!', 'Một đứa nữa!'],
  enter: ['Bọn em tới rồi!', 'Có mặt!', 'Anh Phong, bọn em đây!', 'Xin lỗi tới muộn!', 'Đánh ở đâu?'],
  cheer0: ['Anh Phong cố lên!', 'Hạ nó đi!', 'Phong! Phong! Phong!', 'Đập nó!', 'Đừng nương tay!'],
  open0: ['Anh em, đứng vững hàng!', 'Hôm nay đánh cho đã!', 'Theo anh Phong!', 'Không lùi bước nào!'],
  open1: ['Đông thế này thắng chắc!', 'Chờ lệnh đại ca!', 'Lên đi, sợ gì!', 'Đập hết!'],
  cheer1: ['Đại ca, xử nó!', 'Đập nó đi!', 'Đừng để nó thắng!', 'Tay đôi! Tay đôi!', 'Cho nó biết tay!'],
  duel: ['Tay đôi đi! Để thằng này cho tao!', 'Mày với tao, ra đây!', 'Không ai được xen vào!'],
};
const READY_GRADE = 13; // khối đã làm xong nội dung (13 = sân thượng)
const STORY = {
  intro: [['nar', 'Ngày đầu chuyển trường. THPT Hắc Long — nghe tên đã thấy không ổn.'], ['khoa', 'Cậu là học sinh mới vào 11D hả? Tớ là Khoa, cùng lớp. Khuyên thật: chào Tùng trước đã.'],
    ['tung', 'Ê, ma mới! Vào 11D thì phải qua tao. Lớp này tao là trùm.'], ['phong', 'Tôi chỉ tới đi học.'],
    ['tung', 'Đi học thì cúi đầu. Không cúi thì… anh em, dạy nó!'], ['khoa', '(nói nhỏ) Đàn em của Tùng đông nhưng non. Cứ đánh đi, tớ hô cho.']],
  tung: [['tung', 'Được… được rồi! Tao thua. Từ nay 11D nghe mày.'], ['khoa', 'Trường này không do hiệu trưởng quản. Ba hội chia nhau sân trường, trên cùng là Long "Hắc Long" ngồi trên sân thượng.'],
    ['khoa', 'Muốn ngẩng đầu thì phải có phe. Bắt đầu từ hai lớp trung lập: 10C và 12C.'], ['phong', 'Vậy thì đánh. Từ lớp này lên tới sân thượng.'],
    ['tung', 'Tao to xác, Khoa có kính. Bọn tao theo mày.']],
  rules: [['khoa', 'Khoan! Đánh nhau ở trường này có luật ngầm đấy.'], ['khoa', 'Không đánh kẻ đã bỏ chạy. Không xen vào tay đôi. Không chơi bẩn: ném phấn, đánh lén.'],
    ['tung', 'Đứa nào phạm luật thì cả trường khinh. Còn bọn mình mà bị chơi bẩn thì… cứ thế mà nổi điên.'], ['phong', 'Hiểu. Đánh cho đàng hoàng.']],
  afterLoss: [['khoa', 'Phong… Hùng, Tuấn với Khánh bỏ đi rồi, mang theo cả lính.'], ['tung', 'Kệ tụi nó! …Mà không kệ được. Thiếu tụi nó thì không lên nổi sân thượng.'],
    ['phong', 'Tôi thua thật. Nhưng anh em thì tôi sẽ đi gom lại từng người.'], ['khoa', 'Họ vẫn lảng vảng trong sân. Nói chuyện với họ đi.']],
  roof: [['khoa', 'Cả 11 lớp đã về phe mình. Nhưng nhìn kìa — Hắc Long Hội kéo xuống chiếm giữa sân!'], ['tung', 'Còn cả đồng phục Thiết Lĩnh nữa. Long thuê người ngoài à?'],
    ['phong', 'Vậy đánh một trận cho cả trường xem. Tập hợp anh em, tới vòng đỏ giữa sân!']],
};
// 6 chỉ số: Máu, Sức đánh, Phòng thủ, Tốc độ, Thể lực, Khí phách
const STAT_KEYS = ['hp', 'atk', 'def', 'spd', 'sta', 'spi'];
const STAT_NAMES = { hp: 'Máu', atk: 'Sức đánh', def: 'Phòng thủ', spd: 'Tốc độ', sta: 'Thể lực', spi: 'Khí phách' };
const GROW = { hp: 9, atk: .9, def: .8, spd: .3, sta: .7, spi: .7 };
const STYLE = {
  fast: { base: { hp: 130, atk: 10, def: 8, spd: 13, sta: 11, spi: 10 }, atks: ['b_jab'], chain: 2, skill: 'Đấm liên hoàn 3 phát', mem: { atks: ['e_jab'] } },
  kick: { base: { hp: 145, atk: 14, def: 9, spd: 9, sta: 9, spi: 11 }, atks: ['b_kick', 'b_jab'], chain: 0, skill: 'Cú sút hất ngã, tầm xa', mem: { atks: ['e_kick', 'e_jab'] } },
  dodge: { base: { hp: 115, atk: 10, def: 6, spd: 14, sta: 14, spi: 10 }, atks: ['b_jab', 'b_kick'], chain: 0, dodge: .5, skill: 'Né 50% đòn đánh', mem: { atks: ['e_jab'], dodge: .2 } },
  bat: { base: { hp: 160, atk: 13, def: 10, spd: 10, sta: 10, spi: 13 }, atks: ['b_heavy', 'b_kick'], chain: 0, skill: 'Đấm nặng, hất ngã', mem: { atks: ['e_jab', 'e_kick'] } },
  guard: { base: { hp: 150, atk: 11, def: 14, spd: 11, sta: 12, spi: 12 }, atks: ['b_jab', 'b_kick'], chain: 1, block: .6, skill: 'Đỡ 60% đòn thường', mem: { atks: ['e_jab', 'e_kick'], block: .3 } },
  swarm: { base: { hp: 170, atk: 12, def: 9, spd: 10, sta: 10, spi: 14 }, atks: ['b_heavy', 'b_jab'], chain: 0, swarm: true, skill: 'Gọi tiếp viện (+2 lính khi đi cùng)', mem: { atks: ['e_jab'], hp: .75 } },
  command: { base: { hp: 140, atk: 11, def: 12, spd: 12, sta: 12, spi: 15 }, atks: ['b_jab', 'b_kick'], chain: 1, dodge: .25, cmd: true, skill: 'Chỉ huy: lính quanh mình +30% sức đánh', mem: { atks: ['e_jab', 'e_kick'] } },
  grapple: { base: { hp: 210, atk: 15, def: 12, spd: 7, sta: 10, spi: 12 }, atks: ['b_grab', 'b_heavy'], chain: 0, armor: true, skill: 'Tóm và quật, đòn nhẹ không làm khựng', mem: { atks: ['e_jab'], hp: 1.25 } },
  vet: { base: { hp: 150, atk: 13, def: 12, spd: 12, sta: 13, spi: 14 }, atks: ['b_jab', 'b_kick'], chain: 1, block: .45, counter: true, chalk: true, skill: 'Đỡ rồi phản đòn, ném phấn', mem: { atks: ['e_jab', 'e_kick'], block: .2 } },
  brawl: { base: { hp: 175, atk: 14, def: 7, spd: 11, sta: 14, spi: 13 }, atks: ['b_heavy', 'b_jab'], chain: 2, armor: true, skill: 'Lì đòn: lao vào đấm liên hoàn, đòn nhẹ không làm khựng', mem: { atks: ['e_jab'], hp: 1.1 } },
  trick: { base: { hp: 125, atk: 12, def: 8, spd: 13, sta: 12, spi: 12 }, atks: ['b_kick', 'b_jab'], chain: 1, dodge: .3, chalk: true, skill: 'Chơi xỏ: né 30%, ném phấn vào mặt', mem: { atks: ['e_jab', 'e_kick'], dodge: .15 } },
  long: { base: { hp: 190, atk: 15, def: 13, spd: 12, sta: 14, spi: 16 }, atks: ['b_jab', 'b_kick', 'b_grab'], chain: 1, block: .3, counter: true, chalk: true, skill: 'Trùm trường: quật, phản đòn, ném phấn', mem: { atks: ['e_jab', 'e_kick'], dodge: .15, block: .15 } },
};
const MEMBER = { hp: 38, atk: 8, def: 6, spd: 10, sta: 8, spi: 7 };   // đàn em phe địch
const SOLDIER = { hp: 38, atk: 8, def: 6, spd: 10, sta: 8, spi: 9 };  // lính phe mình (giống nhau)
// 3 hạng nhân vật, sức mạnh (máu × sức đánh) so với lính ≈ 1 : 4 : 12
// phó tướng: máu ×2.5, sức đánh ×1.6 so với lính cùng phe · tướng: chỉ số gốc × TUONG (đầu gấu địch nhân thêm hệ số khối)
const TUONG = { hp: 1.6, atk: 1.25 };
const ltStats = (base, ref) => ({ ...base, hp: ref.hp * 2.5 * base.hp / 150, atk: ref.atk * 1.6 * base.atk / 12.5, def: ref.def * 1.4 * base.def / 10 });
const SKINS = [0xe8b98f, 0xd9a77c, 0xc9976c];
const HAIRS = [0x111111, 0x111111, 0x3a2a1a, 0xd9b43a, 0xa8452a];
const BAND = 0xc8141d; // khăn đỏ = người phe mình
function phName() { return (typeof save !== 'undefined' && save && save.pname ? save.pname : 'PHE PHONG').toUpperCase(); } // tên phe Phong (người chơi đặt khi thu phục lớp đầu tiên)
function phNm(cap) { return typeof save !== 'undefined' && save && save.pname ? save.pname : cap ? 'Phe Phong' : 'phe Phong'; }
// Đồng phục: cả THPT Hắc Long mặc sơ mi trắng + áo khoác trường xanh đen; phân biệt bằng phụ kiện (màu = phe, món = lớp)
const UNI_HL = { shirt: 0xf2f2f2, jacket: 0x1e2a44, pants: 0x1b2233 }, HL_ACC = 0xa01818; // Hắc Long Hội: phụ kiện đỏ đen
const ACCS = ['band', 'arm', 'cap', 'scarf', 'tie', 'glasses', 'mask', 'wrist'];
const ACC_NAME = { band: 'băng đô', arm: 'băng tay', cap: 'mũ lưỡi trai', scarf: 'khăn quàng cổ', tie: 'cà vạt', glasses: 'kính râm', mask: 'khẩu trang', wrist: 'băng cổ tay' };
// trường ngoài: [sơ mi, áo khoác (0 = không), quần, màu phụ kiện]
const SCHOOL_UNI = { 'THPT Bến Sông': [0xcfe4f0, 0x2a6a8a, 0x1f3a4a, 0xf0f0f0], 'THPT Kỹ Thuật': [0x9a7a3a, 0, 0x4a3a1a, 0x222222],
  'THPT Thiết Lĩnh': [0x8a8a8a, 0x3a3a3a, 0x262626, 0xd02020], 'Trường nghề Cầu Sắt': [0x6a2a6a, 0x3f1a3f, 0x3f1a3f, 0xffc81a], 'Trung tâm GDTX Quận': [0x5a5a3a, 0x26261e, 0x1e1e1a, 0xb01a1a] };
const accOf = (c) => c === LONG || c === FINAL ? 'scarf' : ACCS[Math.max(0, CLASSES.indexOf(c)) % ACCS.length];
function accColOf(c) { // màu phụ kiện = phe đang giữ lớp đó
  if (c === LONG || c === FINAL) return HL_ACC;
  if (c.home || isWon(c)) return save.uni.band;
  const f = facOf(c.id); return f ? FACS[f].col : c.color;
}
function schoolLook(c, o, boss) {
  const sk = c.school || (c.inv ? c.id : null);
  if (sk && SCHOOL_UNI[sk]) { const [sh, j, p, a] = SCHOOL_UNI[sk]; return { ...o, shirt: sh, jacket: j || (boss ? p : 0), pants: p, acc: boss ? 'scarf' : pick(['band', 'cap', 'wrist', 'arm', 'mask']), accCol: a }; }
  if (!ALL.includes(c) && c !== FINAL) return { ...o, shirt: 0xeeeeee, jacket: c.color, pants: 0x22252e }; // người ngoài trường (Bão, giang hồ…): đồ riêng
  return { ...o, ...UNI_HL, acc: accOf(c), accCol: accColOf(c) };
}
const LOOK_PLAYER = { ...UNI_HL, skin: 0xe8b98f, hair: 0x111111, band: BAND };
const memberLook = (c) => schoolLook(c, { skin: pick(SKINS), hair: pick(HAIRS) }, false);
const bossLook = (c) => schoolLook(c, { skin: SKINS[1], hair: c.hair, scale: c.scale || 1.12, longHair: c.female }, true);
const factionLook = () => ({ ...UNI_HL, skin: pick(SKINS), hair: pick(HAIRS), band: BAND, faction: true });
const HEROES = {
  phong: { name: 'Phong', desc: 'Nhân vật chính', look: LOOK_PLAYER, skill: 'Combo 3 đòn · Cuồng Phong Cước',
    base: { hp: 100, atk: 10, def: 8, spd: 12, sta: 10, spi: 12 }, grow: { hp: 8, atk: 1, def: .8, spd: .3, sta: .8, spi: .8 } },
  tung: { name: 'Tùng Béo', desc: 'Bạn mới quen', atks: ['b_heavy'], skill: 'Đấm nặng, hất ngã',
    look: { ...UNI_HL, skin: 0xd9a77c, hair: 0x111111, scale: 1.18, band: BAND, acc: 'wrist' },
    base: { hp: 125, atk: 12, def: 11, spd: 7, sta: 8, spi: 9 }, grow: { hp: 11, atk: 1.1, def: 1.1, spd: .2, sta: .6, spi: .5 } },
  khoa: { name: 'Khoa Kính', desc: 'Bạn mới quen', atks: ['b_jab'], chain: 1, skill: 'Đấm liên hoàn 2 phát',
    look: { ...UNI_HL, skin: 0xe8b98f, hair: 0x3a2a1a, glasses: true, band: BAND, acc: 'tie' },
    base: { hp: 80, atk: 8, def: 6, spd: 12, sta: 11, spi: 8 }, grow: { hp: 6, atk: .8, def: .5, spd: .4, sta: .9, spi: .6 } },
};
const SKILL_KEYS = ['atks', 'chain', 'dodge', 'block', 'weapon', 'swarm', 'cmd', 'armor', 'counter', 'chalk'];
function buildHero(c) {
  const s = STYLE[c.style], h = HEROES[c.id] = { name: c.boss, desc: `${c.id} · ${c.name}`, look: { ...UNI_HL, skin: SKINS[1], hair: c.hair, scale: c.scale || 1.12, longHair: c.female, acc: accOf(c), band: BAND }, base: s.base, grow: GROW, skill: s.skill };
  for (const k of SKILL_KEYS) h[k] = s[k];
}
for (const c of ALL) buildHero(c);

// ---------- Lưu tiến độ + cấp độ ----------
const SAVE_KEY = 'truongloan_v1';
const freshStu = () => ({ prot: [], scared: [], bully: null, job: null, escort: null, forceDay: -1 });
const freshSave = () => ({ gdx: {}, v75: 1, v98: 1, fac: {}, rel: {}, pact: {}, news: [], tired: {}, sow: null, raidPlan: null, uni: { jacket: 0x1b1b24, band: BAND, emblem: '' }, shop: {}, councilDay: -1, bao: { n: 0, last: -9, met: 0, boss: 0, sp: 0, tipDay: -1 }, met: {}, vl: {}, tax: 1, order: {}, orderDay: {}, rebel: {}, rebelPlan: {}, relief: {}, rule: null, councilNext: -1, vasInit: 0, squads: null, sqAsk: {}, creq: null, dispute: null, party: -1, camp: {}, camp4: 1, amb: {}, busy: {}, inj: {}, grudge: [], foeG: {}, year: 0, y0: 0, heads: {}, coh: {}, cohData: {}, pgrad: 0, homeK: '11D', gb: {}, gwHit: {}, resp: {}, respDay: {}, nem: null, ys: null, succ: null, pkeep: null, gen: 0, campN: {}, alumni: [], grad: [], hk: null, campFin: 0, amity: {}, trainDay: {}, vtea: {}, drillDay: -1, slot: 0, chat: {}, favor: {}, fhelp: null, inv: { plan: null, next: -1, beat: {}, n: 0, seen: -1 }, merit: {}, vas: {}, anti: null, alleyDay: -1, lootDay: -1, final: 0, fame: 0, quest: {}, left: [], rival: null, won: [], team: [], chOn: 1, ch: 0, chD: [], ydOff: 0, chWait: 0, ydRun: -1, sold: 6, lv: {}, seen: {}, wins: 0, losses: 0, best: 0, bond: {}, talked: {}, day: 0, ambushDay: -1, weak: {}, betray: 0, fund: 0, train: {}, build: {}, items: { milk: 0, bread: 0 }, raid: null, lost: {}, loyal: {}, touch: {}, visit: {}, hurt: [], hurtLt: [], stu: freshStu(), posts: {}, homeLv: 0, skills: {}, rageMove: 'spin', zones: {}, zonePaid: {}, power: {}, vassal: {}, ally: null, treeDay: -1, rageNext: 0, recruit: {}, truce: {}, tribute: {}, mole: null, moleDone: 0, dojoDay: -1, dojoWins: 0, dojoSP: 0, lastFight: null });
let save = freshSave(), OLD_SAVE = false;
try {
  let raw = localStorage.getItem(SAVE_KEY); // save cũ dùng tên lớp 10A1/10A4… → đổi sang 10A/10B/10C…
  if (raw && /(^|[^0-9A-Za-z])1[0-2]A[1-9](?![0-9])/.test(raw)) { const RN = {"10A1":"10A","10A4":"10B","10A7":"10C","11A2":"11A","11A5":"11B","11A8":"11C","12A1":"12A","12A3":"12B","12A6":"12C","11A9":"11D","12A9":"12D","10A2":"10D","10A3":"10E","10A5":"10G","11A1":"11E","11A3":"11G","11A6":"11H","12A2":"12E","12A5":"12G"}; raw = raw.replace(/(^|[^0-9A-Za-z])(1[0-2]A[1-9])(?![0-9])/g, (m, a, id) => a + (RN[id] || id)); }
  let s = JSON.parse(raw); if (s && !s.v98) { s = null; OLD_SAVE = true; } // bản 98: phe phái làm lại – chơi lại từ đầu
  if (s && !s.v75) { // bản 75: Cầu Sắt thành trường thứ 4, trùm cuối là GDTX
    const ca = s.camp = s.camp && typeof s.camp === 'object' ? s.camp : {};
    if (+s.campFin) { ca['Trường nghề Cầu Sắt'] = 4; s.campFin = 0; }
  }
  const obj = (v) => (v && typeof v === 'object' ? v : {});
  if (s && Array.isArray(s.won)) save = { ...save, won: s.won.filter((id) => ALL.some((c) => c.id === id)), team: Array.isArray(s.team) ? s.team : [], lv: obj(s.lv), seen: obj(s.seen),
    stageEv: s.stageEv && typeof s.stageEv === 'object' ? s.stageEv : null, hit: s.hit && typeof s.hit === 'object' ? s.hit : null, lg: s.lg && typeof s.lg === 'object' ? s.lg : {}, bc: s.bc && typeof s.bc === 'object' ? s.bc : {}, ldCool: +s.ldCool || 0, tlDeal: s.tlDeal ? 1 : 0, lead: obj(s.lead), hl: obj(s.hl), brawl: s.brawl && typeof s.brawl === 'object' ? s.brawl : null, np: s.np && typeof s.np === 'object' ? s.np : null, heist: s.heist && typeof s.heist === 'object' ? s.heist : null, satW: +s.satW || 0, partyW: +s.partyW || 0, solo: s.solo ? 1 : 0, pname: typeof s.pname === 'string' ? s.pname.slice(0, 20) : null, cap: s.cap && typeof s.cap === 'object' ? s.cap : null, homeRaid: s.homeRaid && typeof s.homeRaid === 'object' ? s.homeRaid : null, sell: s.sell && typeof s.sell === 'object' ? s.sell : null, sneakDay: +s.sneakDay || -1, tailImm: s.tailImm && typeof s.tailImm === 'object' ? s.tailImm : null,
    wins: +s.wins || 0, losses: +s.losses || 0, best: +s.best || 0, bond: obj(s.bond), bondP: obj(s.bondP), creqJob: s.creqJob && typeof s.creqJob === 'object' ? s.creqJob : null, rep: s.rep && typeof s.rep === 'object' ? s.rep : null, chain: s.chain && typeof s.chain === 'object' ? s.chain : null, repSeen: s.repSeen && typeof s.repSeen === 'object' ? s.repSeen : null, talked: obj(s.talked), day: +s.day || 0, ambushDay: s.ambushDay ?? -1, weak: obj(s.weak), betray: +s.betray || 0,
    final: +s.final || 0, fame: +s.fame || 0, quest: obj(s.quest), left: [] /* đã bỏ đoạn thua Long theo kịch bản: tướng bỏ phe được trả lại */, rival: s.rival && typeof s.rival === 'object' ? s.rival : null,
    fund: +s.fund || 0, train: obj(s.train), build: obj(s.build), items: { milk: 0, bread: 0, ...obj(s.items) }, raid: s.raid && typeof s.raid === 'object' ? s.raid : null, lost: obj(s.lost),
    loyal: obj(s.loyal), touch: obj(s.touch), visit: obj(s.visit), hurt: Array.isArray(s.hurt) ? s.hurt : [], hurtLt: Array.isArray(s.hurtLt) ? s.hurtLt : [], stu: { ...freshStu(), ...obj(s.stu) },
    posts: obj(s.posts), homeLv: +s.homeLv || 0, skills: obj(s.skills), rageMove: s.rageMove || 'spin',
    zones: obj(s.zones), zonePaid: obj(s.zonePaid), power: obj(s.power), vassal: obj(s.vassal), ally: s.ally && typeof s.ally === 'object' ? s.ally : null, treeDay: s.treeDay ?? -1, rageNext: +s.rageNext || 0,
    recruit: obj(s.recruit), truce: obj(s.truce), tribute: obj(s.tribute), mole: s.mole && typeof s.mole === 'object' ? s.mole : null, moleDone: +s.moleDone || 0,
    dojoDay: s.dojoDay ?? -1, alumGift: s.alumGift ?? -1, dojoWins: +s.dojoWins || 0, dojoSP: +s.dojoSP || 0, fac: obj(s.fac), rel: obj(s.rel), pact: obj(s.pact), news: Array.isArray(s.news) ? s.news : [], tired: obj(s.tired), sow: s.sow && typeof s.sow === 'object' ? s.sow : null, raidPlan: s.raidPlan && typeof s.raidPlan === 'object' ? s.raidPlan : null, uni: { jacket: 0x1b1b24, band: BAND, emblem: '', ...obj(s.uni) }, shop: obj(s.shop), councilDay: s.councilDay ?? -1, bao: { n: 0, last: -9, met: 0, boss: 0, sp: 0, tipDay: -1, ...obj(s.bao) }, met: obj(s.met), vl: obj(s.vl), tax: s.tax ?? 1, order: obj(s.order), orderDay: obj(s.orderDay), rebel: obj(s.rebel), rebelPlan: obj(s.rebelPlan), relief: obj(s.relief), rule: s.rule && typeof s.rule === 'object' ? s.rule : null, councilNext: s.councilNext ?? -1, vasInit: +s.vasInit || 0, squads: s.squads && typeof s.squads === 'object' ? s.squads : null, sqAsk: obj(s.sqAsk), creq: s.creq && typeof s.creq === 'object' ? s.creq : null, dispute: s.dispute && typeof s.dispute === 'object' ? s.dispute : null, party: s.party ?? -1, camp: s.camp4 ? obj(s.camp) : Object.fromEntries(Object.entries(obj(s.camp)).map(([k, v]) => [k, v >= 3 ? 4 : v])), camp4: 1, amb: obj(s.amb), busy: obj(s.busy), inj: obj(s.inj), grudge: Array.isArray(s.grudge) ? s.grudge : [], foeG: obj(s.foeG), year: +s.year || 0, y0: +s.y0 || 0, heads: obj(s.heads), coh: obj(s.coh), cohData: obj(s.cohData), pgrad: +s.pgrad || 0, homeK: typeof s.homeK === 'string' ? s.homeK : '11D', gb: obj(s.gb), gwHit: obj(s.gwHit), resp: obj(s.resp), respDay: obj(s.respDay), nem: s.nem && typeof s.nem === 'object' ? s.nem : null, ys: s.ys && typeof s.ys === 'object' ? s.ys : null, succ: s.succ && typeof s.succ === 'object' ? s.succ : null, pkeep: s.pkeep || null, gen: +s.gen || 0, campN: obj(s.campN), alumni: Array.isArray(s.alumni) ? s.alumni : [], grad: Array.isArray(s.grad) ? s.grad : [], hk: s.hk && typeof s.hk === 'object' ? s.hk : null, campFin: +s.campFin || 0, amity: obj(s.amity), gdx: obj(s.gdx), army: obj(s.army), v75: 1, trainDay: obj(s.trainDay), vtea: obj(s.vtea), drillDay: s.drillDay ?? -1, slot: +s.slot || 0, chat: obj(s.chat), favor: obj(s.favor), fhelp: s.fhelp && typeof s.fhelp === 'object' ? s.fhelp : null, inv: { plan: null, next: -1, beat: {}, n: 0, seen: -1, ...obj(s.inv) }, merit: obj(s.merit), vas: obj(s.vas), anti: s.anti && typeof s.anti === 'object' ? s.anti : null, alleyDay: s.alleyDay ?? -1, lootDay: s.lootDay ?? -1, lastFight: s.lastFight && typeof s.lastFight === 'object' ? s.lastFight : null };
  if (s && Array.isArray(s.won)) Object.assign(save, { chOn: s.chOn == null ? -1 : +s.chOn, ch: +s.ch || 0, chD: Array.isArray(s.chD) ? s.chD : [], ydOff: +s.ydOff || 0, chWait: +s.chWait || 0, ydRun: s.ydRun ?? -1, chAsk: s.chAsk ?? null, chIn: s.chIn ?? null, chGo: s.chGo ?? null });
  if (s && Array.isArray(s.won)) Object.assign(save, { heir: s.heir && typeof s.heir === 'object' ? s.heir : undefined, gp: s.gp && typeof s.gp === 'object' ? s.gp : undefined, river: s.river && typeof s.river === 'object' ? s.river : undefined }); // bản 122: lưu cả người kế nghiệp / sự kiện chuẩn bị GDTX (trước đây mất khi tải lại) và đại chiến // chương năm học (bản 103)
} catch (e) { /* không có bộ nhớ thì chơi không lưu */ }
if (save.year >= 1 && !save.coh['12D'] && save.homeK === '11D' && !save.succ) Object.assign(save.coh, { '12D': '11D', '11D': '10D', '10D': '12D' }); // save trước khi có dãy D: Phong đang ở 12D
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* bỏ qua */ } }
const isWon = (c) => save.won.includes(c.id);
const active = (c) => isWon(c) && !save.left.includes(c.id) && !save.lost[c.id] && !(save.grad || []).includes(c.id); // tốt nghiệp: thành cựu học sinh // đã thu phục, không bỏ phe, không bị chiếm
const gradeDone = (g) => CLASSES.filter((c) => c.grade === g).every(isWon);
function classState(c) {
  if (isWon(c)) return 'won';
  if (typeof FACS !== 'undefined' && hoiLock(c)) return 'lock';
  if (c === LONG) return save.left.length ? 'lock' : 'open'; // mở hết từ đầu, kể cả sân thượng (chỉ khoá khi có anh em bỏ phe)
  return 'open';
}
// ---------- Đội quân: mỗi tướng (lớp) có đội lính riêng tự chiêu mộ; Phong có cận vệ 11D ----------
// lính = { x: số trận sống sót, h: số trận còn nằm phòng y tế }. ★ từ 3 trận, ★★ từ 8 trận.
const sqStar = (s) => s.x >= 8 ? 2 : s.x >= 3 ? 1 : 0;
const sqCap = (id) => id === 'phong' ? Math.min(12, 6 + save.homeLv + Math.floor(save.fame / 150) + tl('11C')) : Math.min(20, 6 + Math.floor(lvOf(id) * 2 / 3)); // lớp: tối đa 18 lính + 2 phó tướng = 20 người
const sqName = (id) => id === 'phong' ? `Cận vệ ${phongCls()} (Phong)` : id === 'tung' || id === 'khoa' ? `Đội ${HEROES[id].name} (${phongCls()})` : `Đội ${HEROES[id].name} (${id})`;
const phongCls = () => HOME.id;
function sqs() { // tạo đội cho lớp mới theo phe (save cũ: mỗi lớp 4 lính như kho chung trước đây)
  const fresh = !save.squads; if (fresh) save.squads = {};
  const S = save.squads, mk = (n) => Array.from({ length: n }, () => ({ x: 0, h: 0 }));
  if (!S.phong) S.phong = mk(6);
  for (const id of pals()) if (!S[id]) S[id] = mk(4); // bạn cùng lớp 11D của Phong: đội riêng
  for (const c of ALL.filter(active)) if (!S[c.id]) S[c.id] = mk(fresh ? 6 : 4);
  return S;
}
const sqOn = () => ['phong', ...pals(), ...ALL.filter(active).map((c) => c.id)].filter((id) => sqs()[id]);
function sqFollow(id) { // lính sẵn sàng đi theo: tướng lớp từ 1 tim trở lên: đi đủ, 0 tim: ba phần tư
  const r = (sqs()[id] || []).filter((s) => s.h <= 0); if (id === 'phong') return r;
  const L = loyalOf(id), k = L >= 40 ? 1 : L >= 20 ? .75 : .5;
  return r.sort((a, b) => b.x - a.x).slice(0, Math.ceil(r.length * k));
}
function sqAdd(id, n = 1) { const L = sqs()[id]; let k = 0; while (L && k < n && L.length < sqCap(id)) { L.push({ x: 0, h: 0 }); k++; } return k; }
function sqDaily() { // mỗi ngày: tướng tự chiêu mộ theo cấp, tự rèn lính; lớp chán thì có người bỏ đội; cận vệ 11D cứ 2 ngày thêm 1
  const S = sqs(), joined = [], quit = []; let drilled = 0;
  for (const c of [...pals().map((id) => ({ id })), ...ALL.filter(active)]) { const L = S[c.id]; if (!L) continue;
    if (loyalOf(c.id) < 20) { if (L.length > 1) { L.sort((a, b) => a.x - b.x).shift(); quit.push(c.id); } continue; }
    if (sqAdd(c.id, lvOf(c.id) >= 8 ? 2 : 1)) joined.push(c.id);
    const k = 1 + Math.floor(lvOf(c.id) / 5) + Math.floor((save.train[c.id] || 0) / 2); // tướng tự rèn lính yếu nhất
    for (const x of L.filter((q) => q.h <= 0).sort((a, b) => a.x - b.x).slice(0, k)) { const b = sqStar(x); x.x++; if (sqStar(x) > b) drilled++; } }
  if (save.day % 2 === 0 && sqAdd('phong')) joined.push(HOME.id);
  return (joined.length ? ` 🙋 Tướng chiêu mộ thêm lính: ${joined.join(', ')}.` : '') + (drilled ? ` ⭐ Các tướng tự rèn quân: ${drilled} lính lên hạng.` : '') + (quit.length ? ` 🚶 Có người bỏ đội vì chán: ${quit.join(', ')}.` : '');
}
function heroDaily() { // mỗi ngày: tướng tự tập (không vượt cấp Phong), thỉnh thoảng một tướng dẫn đội đi dẹp bọn trường ngoài
  const P = lvOf('phong'), ups = []; let t = '';
  for (const id of roster()) { if (!HEROES[id] || lvOf(id) >= P || !heroFit(id)) continue; const l0 = lvOf(id);
    giveXp(id, 20 + 15 * (P - l0)); if (lvOf(id) > P) save.lv[id] = { lv: P, xp: 0 }; if (lvOf(id) > l0) ups.push(`${HEROES[id].name} ${lvOf(id)}`); }
  if (ups.length) t += ` 💪 Các tướng tự tập, lên cấp: ${ups.join(', ')}.`;
  const S = sqs(), can = [...pals().map((id) => ({ id })), ...ALL.filter(active)].filter((c) => HEROES[c.id] && heroFit(c.id) && S[c.id] && S[c.id].filter((x) => x.h <= 0).length >= 3 && loyalOf(c.id) >= 20);
  if (can.length && Math.random() < .35) {
    const c = pick(can), L = S[c.id].filter((x) => x.h <= 0), stars = L.reduce((a, x) => a + sqStar(x), 0) / L.length, [school] = pick(RIVALS.schools);
    const p = clamp(.45 + .03 * lvOf(c.id) + .1 * stars, .3, .92), nm = HEROES[c.id].name;
    if (Math.random() < p) { giveXp(c.id, 40); for (const x of L) x.x++; addLoyal(c.id, 3); t += ` ⚔ ${nm} tự dẫn đội ${c.id} đi dẹp bọn ${school} chặn đường học sinh: THẮNG – cả đội thêm kinh nghiệm.`; }
    else { giveXp(c.id, 15); const h = L.sort(() => Math.random() - .5).slice(0, 1 + (Math.random() < .5 ? 1 : 0)); for (const x of h) x.h = 2; t += ` ⚔ ${nm} tự dẫn đội ${c.id} đi đánh bọn ${school}: thua, ${h.length} lính nằm y tế 2 ngày.`; }
  }
  return t;
}
function supplyTick() { // đồ ăn không mua: căng tin phát, lớp thân (≥4 tim) biếu
  let t = '';
  if (save.build.canteen && giveItem('bread')) t += ' 🥖 Căng tin phát 1 bánh mì.';
  if (zoneOwn('canteen') && giveItem('bread')) t += ' 🥖 Khu căng tin thêm 1 bánh mì.';
  const L = CLASSES.filter((c) => active(c) && loyalOf(c.id) >= 80);
  if (L.length && Math.random() < .2 * L.length && giveItem('milk')) t += ` 🧋 ${pick(L).id} biếu Phong 1 trà sữa.`;
  return t;
}
function sqAsk(id) { // tướng đi rủ bạn cùng lớp: mỗi ngày 1 lần, tình cảm với tướng càng cao càng dễ
  const ask = save.sqAsk || (save.sqAsk = {});
  if (ask[id] === save.day) return `${HEROES[id].name} hôm nay rủ rồi, mai thử lại.`;
  ask[id] = save.day;
  const p = .3 + .12 * bondOf(id) + (loyalOf(id) >= 80 ? .15 : 0);
  if (Math.random() < p && sqAdd(id)) { persist(); return `${HEROES[id].name} rủ được 1 bạn cùng lớp vào đội!`; }
  persist(); return `${HEROES[id].name} rủ mãi mà bạn ấy chưa chịu. (Thân với ${HEROES[id].name} hơn thì dễ rủ hơn.)`;
}
function sqHeal() { for (const id in sqs()) for (const x of save.squads[id]) x.h = 0; }
const hurtN = () => sqOn().reduce((a, id) => a + save.squads[id].filter((s) => s.h > 0).length, 0);
const soldierPool = () => sqOn().reduce((a, id) => a + save.squads[id].filter((s) => s.h <= 0).length, 0);
function sqMenu(id) {
  const L = sqs()[id], go = sqFollow(id).length, st = [0, 0, 0]; L.forEach((x) => st[sqStar(x)]++);
  menuOpen(sqName(id).toUpperCase(), `${L.length}/${sqCap(id)} lính${sqNamed(id)}${id === 'phong' ? '' : id === 'tung' || id === 'khoa' ? ' (bạn cùng lớp, tối đa 18, cấp tướng càng cao càng nhiều)' : ' + 2 phó tướng (tối đa 18 lính, cấp tướng càng cao càng nhiều)'} (tân binh ${st[0]}, ★ ${st[1]}, ★★ ${st[2]}) · ${go} sẵn sàng theo ra trận` + (id === 'phong' ? '' : ` · tình thân ${hearts(id)} (1 tim trở lên đi đủ, 0 tim đi 3/4)`)
    + `. Tối đa tăng theo ${id === 'phong' ? `cấp lớp ${HOME.id} và danh tiếng (cận vệ cứ 2 ngày thêm 1; Phong tự rèn ở bao cát lớp ${HOME.id})` : 'cấp tướng (mỗi 2 cấp +1); tướng tự chiêu mộ mỗi ngày (cấp 8+ thêm 2) và tự rèn lính'}. Kinh nghiệm 3 lên ★, 8 lên ★★. Tướng rủ bạn mỗi ngày 1 lần.`,
    [...(L.length < sqCap(id) && id !== 'phong' ? [[(save.sqAsk || {})[id] === save.day ? 'Hôm nay đã rủ bạn' : 'RỦ BẠN CÙNG LỚP VÀO ĐỘI', () => { banner(sqAsk(id), 2.2); sqMenu(id); }, (save.sqAsk || {})[id] === save.day]] : []), ['XONG', () => {}, true]]);
}
const roster = () => [...pals(), ...ALL.filter(active).map((c) => c.id)];
const wonCount = () => CLASSES.filter(isWon).length;
const allyClsN = () => typeof FACS === 'undefined' ? 0 : Object.keys(FACS).filter((f) => pactOf(f, 'ally')).reduce((n, f) => n + facCls(f).length, 0); // lớp của các phe đang liên minh
const finalOpen = () => Object.keys(FACS).every((f) => !facAlive(f)) || (wonCount() >= 5 && wonCount() + allyClsN() >= CLASSES.length); // 3 hội khuất phục, hoặc ≥5 lớp + đồng minh đủ
const lvOf = (id) => (save.lv[id] && save.lv[id].lv) || 1;
const xpOf = (id) => (save.lv[id] && save.lv[id].xp) || 0;
const xpNeed = (lv) => 60 + lv * 40;
function giveXp(id, xp) {
  if (id === 'phong' && orgIs('chuyen')) xp = Math.round(xp * 1.15);
  const e = save.lv[id] || (save.lv[id] = { lv: 1, xp: 0 });
  e.xp += xp; let up = false;
  while (e.xp >= xpNeed(e.lv)) { e.xp -= xpNeed(e.lv); e.lv++; up = true; }
  return up;
}
function heroStats(id) {
  const h = HEROES[id], L = lvOf(id) - 1, st = {};
  for (const k of STAT_KEYS) st[k] = h.base[k] + h.grow[k] * L;
  return st;
}
const bondOf = (id) => save.bond[id] || 0;
const hearts = (id) => '♥'.repeat(bondOf(id)) + '♡'.repeat(5 - bondOf(id));
function addBond(id, why) { // +1 tim (tối đa 5)
  if (id === 'phong' || bondOf(id) >= 5) return false;
  save.bond[id] = bondOf(id) + 1;
  if (why !== false) banner(`${HEROES[id].name} ${hearts(id)}` + (bondOf(id) === 3 ? ' – có chuyện muốn kể!' : bondOf(id) === 5 ? ' – mạnh thêm 15%!' : ''), 1.8);
  return true;
}
const capOf = (id) => !!(save.cap && save.cap.id === id);
const heroFit = (id) => !capOf(id) && !((save.inj || {})[id] && save.inj[id].sev === 'heavy') && !(save.creqJob && save.creqJob.by === id && save.creqJob.day === save.day); // nặng: nằm y tế · đang lo việc lớp nhờ: không ra trận hôm đó // nặng: nằm y tế, không ra trận
const battleStats = (id) => { const st = heroStats(id), b = bondOf(id) >= 5 ? 1.15 : 1, o = save.homeLv >= 3 && postKeyOf(id) ? 1.1 : 1; st.hp *= TUONG.hp * b * o * ((save.inj || {})[id] ? .85 : 1); st.atk *= TUONG.atk * b * o * (postOf('tp') === id ? 1.15 : 1); return teamBonus(st, id === 'phong'); }; // mọi tướng, kể cả Phong, vẫn mạnh thêm theo cấp
const heroLook = (id) => { const h = HEROES[id], c = ALL.find((x) => x.id === id); return c && !c.home && !isWon(c) ? { ...h.look, band: undefined, accCol: accColOf(c) } : h.look; }; // chưa theo Phong: phụ kiện màu phe cũ
const heroOpts = (id) => { const h = HEROES[id], o = { sig: save.quest[id] && QUEST[id] ? QUEST[id].sig : null, team: 0, hero: true, heroId: id, name: h.name, look: heroLook(id), st: battleStats(id), weaponDur: 99, cd: [.9, 1.6] }; for (const k of SKILL_KEYS) o[k] = h[k]; return o; };
const scaleSt = (st, m) => { const o = { ...st }; for (const k of ['hp', 'atk', 'def']) o[k] *= m; return o; };
const soldierStats = () => teamBonus(scaleSt(SOLDIER, 1 + (lvOf('phong') - 1) * .04));
const gradeMul = (g) => 1 + (g - 10) * .2;
// ---------- Căn cứ lớp, quỹ phe, lãnh địa ----------
const HARD = 1.2; // độ khó trận trong lớp: đàn em, phó tướng, đầu gấu mạnh thêm 20%, xông vào đông hơn
const hardOn = () => battle && !battle.hub;
const hardMul = () => (hardOn() ? HARD * foeMul(battle.cls) : 1) * (battle.chX || 1); // đánh vượt chương: địch mạnh hơn
const TRAIN = { // bài luyện ở căn cứ từng lớp: [tên, tác dụng mỗi cấp]
  '10A': ['Giải đề tốc độ', '+10% kinh nghiệm sau trận'], '10B': ['Chạy bền quanh sân', '+5% thể lực cả phe'],
  '10C': ['Nhảy né', '+3% tốc độ, +2% né đòn cho Phong'], '11A': ['Đấm bao cát nặng', '+3% sức đánh cả phe'],
  '11B': ['Tấn mã võ đường', '+3% phòng thủ cả phe'], '11C': ['Tuyển quân', '+2 lính'],
  '12A': ['Điểm danh đội hình', '+1 lính ra sân từ đầu trận'], '12B': ['Vác tạ', '+4% máu cả phe'],
  '12C': ['Mẹo lưu ban', '+8% cơ hội đòn thường phá thế đỡ của địch'],
  '10D': ['Tập chịu đòn', '+3% phòng thủ cho Phong'], '12D': ['Bày mưu chơi xỏ', '+2% sức đánh cả phe'] }; // dãy D thêm sau: trước đây thiếu nên vào căn cứ 10D/12D bị lỗi
const TRAIN_COST = [40, 80, 120, 160, 200];
const trainNeed = (lv) => 30 + lv * 6; // điểm bao cát cần đạt trong 20 giây
const tl = (id) => { const c = CLASSES.find((x) => x.id === id); return c && active(c) ? save.train[id] || 0 : 0; };
function teamBonus(st, phong) {
  const o = { ...st };
  o.hp *= 1 + .04 * tl('12B'); o.atk *= 1 + .03 * tl('11A'); o.def *= 1 + .03 * tl('11B'); o.sta *= (1 + .05 * tl('10B')) * (zoneOwn('football') ? 1.1 : 1); if (zoneOwn('gym')) o.hp *= 1.05;
  if (phong) { o.spd *= 1 + .03 * tl('10C'); o.def *= 1 + .03 * tl('10D'); }
  o.atk *= 1 + .02 * tl('12D');
  return o;
}
// ---------- Bỏ chỉ số trung thành: lớp gắn bó theo TIM TÌNH THÂN của tướng lớp đó (0–5 tim) ----------
// loyalOf giữ lại làm thang quy đổi cho các cơ chế cũ: 0 tim = 20, 1 = 36, 2 = 52, 3 = 68, 4 = 84, 5 = 100
// (0–1 tim: lính đi 3/4, dễ bị đánh · 4–5 tim: lớp tự biếu đồ ăn, rủ thêm lính). Không còn mức "sắp bỏ phe".
const loyalOf = (id) => id === 'HL' ? 100 : 20 + 16 * bondOf(id);
const LOYAL = [[84, 'Rất thân', '#3cd65a'], [52, 'Thân', '#9fe06a'], [36, 'Mới quen', '#ffdf3a'], [0, 'Chưa thân', '#ff9a3a']];
const loyalTier = (id) => LOYAL.find((t) => loyalOf(id) >= t[0]);
const loyalTxt = (id) => `Tình thân ${hearts(id)} (${loyalTier(id)[1]})`;
const loyalMul = (id) => loyalOf(id) >= 80 ? 1.5 : loyalOf(id) < 40 ? .5 : 1;
function addLoyal(id, d) { // việc tốt/xấu với lớp dồn dần: đủ 20 điểm thì thêm 1 tim, âm 20 thì mất 1 tim
  if (!HEROES[id] || id === 'phong' || !d) return; const P = save.bondP || (save.bondP = {}); P[id] = (P[id] || 0) + d;
  while (P[id] >= 20) { P[id] -= 20; if (!addBond(id, false)) { P[id] = 0; break; } }
  while (P[id] <= -20) { if (bondOf(id) > 0) { save.bond[id]--; P[id] += 20; } else { P[id] = -20; break; } }
}
const touchCls = (id) => { save.touch[id] = 1; };
// ---------- Thời gian: mỗi ngày 4 buổi, thứ trong tuần ----------
const BUOI = ['ĐẦU GIỜ', 'RA CHƠI', 'CHIỀU', 'TAN HỌC', 'TỐI'], BUOI_CN = ['SÁNG', 'TRƯA', 'CHIỀU', 'CHIỀU MUỘN', 'TỐI'], THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
const SKY_T = [0xa8d4f0, 0x9cc3e0, 0xb4c0d4, 0xe3a06a, 0x1c2236];
const wd = () => save.day % 7, buoi = (i = save.slot || 0) => (wd() === 6 ? BUOI_CN : BUOI)[i], timeTxt = () => `${THU[wd()]}${wd() === 6 ? ' (nghỉ)' : ''} · ${buoi()}${save.hs ? ' (cuối buổi)' : ''} · ${typeof chOn === 'function' && chOn() ? `Ch.${save.ch + 1} · ` : ''}tuần ${yWeek()}/20`;
const closedNow = () => (save.slot || 0) === 4 || wd() === 6 || (wd() === 5 && (save.slot || 0) >= 3) || calOff(); // tối, chiều thứ 7, chủ nhật: trường vắng, lớp đóng cửa – chỉ ra phố
const nextSlot = () => Math.min(4, (save.slot || 0) + (wd() === 5 && save.slot === 1 ? 2 : 1));
const YEAR_LEN = 140, yDay = () => save.day - (save.y0 || 0) + (save.ydOff || 0), yWeek = () => Math.min(20, Math.floor(yDay() / 7) + 1);
let dayNote = '';
function slotStep() { // sang buổi kế (đầu giờ → ra chơi → chiều → tan học → tối); thứ 7 học nửa buổi
  if ((save.slot || 0) >= 4) return; save.slot = nextSlot();
  if (save.slot >= 3) dayNote += tanEvt('🔔 TAN HỌC:');
}
function passSlot(n = 1) { for (let i = 0; i < n; i++) slotStep(); } // việc lớn: tốn n buổi; ngày chỉ hết khi bấm VỀ NHÀ
function passHalf() { if (save.hs) { save.hs = 0; slotStep(); } else save.hs = 1; } // việc vặt (đánh lặt vặt trong sân): nửa buổi
function setTime(slot) { save.slot = slot; save.hs = 0; timeHud(); if (W === HUB) { HUB.sky = SKY_T[slot]; todSet(); } } // cốt truyện tự đặt giờ
function tanEvt(lbl) { // tan học / chiều tối: các trường khác rình đánh úp tướng của Phong ngoài đường
  if (save.tanD === save.day) return ''; save.tanD = save.day; const r = rivalAmb(save.chNag === save.day); return r ? ` ${lbl}${r}` : ''; }
function endDay() { // bấm VỀ NHÀ: ngủ, sang ngày mới, bảng tin đầu ngày
  dayNote += tanEvt('🌆 Chiều qua, lúc anh em tan học:'); save.slot = 0; save.hs = 0; save.day++; dayNote += chCap() + dayTick(); persist();
  const t = takeDay(); enterHub(); mode = 'hub';
  openRep(`BÁO CÁO SÁNG · ${timeTxt().toUpperCase()}`, t.trim());
}
function homeAsk() {
  if (mode !== 'hub') return;
  menuOpen('VỀ NHÀ NGỦ?', `Hôm nay: ${timeTxt()}. Về nhà là hết ngày – sáng mai các tướng tự tập, tuyển quân, thương binh hồi, các trường khác có thể ra tay.`,
    [['🏠 VỀ NHÀ (hết ngày)', () => endDay()], ['Ở LẠI TRƯỜNG', () => {}, true]]);
}
function takeDay() { const t = dayNote; dayNote = ''; return t; }
function dayTick() { // đầu ngày mới: thương binh, phe phái, học sinh, đội quân
  for (const L of [save.hurt, save.hurtLt]) { for (const e of L) e.left -= wd() === 6 ? 2 : 1; L.splice(0, L.length, ...L.filter((e) => e.left > 0)); }
  for (const id in sqs()) for (const x of save.squads[id]) if (x.h > 0) x.h = Math.max(0, x.h - (wd() === 6 ? 2 : 1)); // chủ nhật nghỉ: hồi nhanh
  let t = ` 🌅 SÁNG ${THU[wd()].toUpperCase()}${wd() === 0 ? ' – chào cờ đầu tuần' : wd() === 6 ? ' – nghỉ học, thương binh hồi nhanh' : ''}.`;
  t += sqDaily() + heroDaily() + supplyTick() + stuTick() + factionTick() + fhelpTick() + clsTick() + injTick() + yearTick() + gbTick() + gbDaily() + gdxTick();
  return t;
}
function timeHud() { const b = $('timeBtn'); if (b) b.textContent = `🕒 ${timeTxt()}`; }
function timeMenu() {
  const last = (save.slot || 0) === 4;
  menuOpen(timeTxt().toUpperCase(), `📅 ${yearInfo()} ` + 'Ngày chỉ hết khi Phong bấm 🏠 VỀ NHÀ. Mỗi việc tốn thời gian theo quy mô: nói chuyện, mua đồ không tốn; đánh lặt vặt trong sân nửa buổi; đánh lớp, việc lớn 1 buổi; đánh trường ngoài 2 buổi. Ngày có 5 buổi: đầu giờ → ra chơi → chiều → tan học → tối. Tan học hay có đứa chặn cổng, trường khác rình đánh úp. Tối, chiều thứ 7 và chủ nhật trường vắng: lớp đóng cửa, chỉ ra phố, hẹn đánh, liên hoan.' + (closedNow() ? ' 🌙 Lúc này trường đang vắng.' : ''),
    [['🏠 VỀ NHÀ NGỦ (hết ngày)', () => endDay()],
     ...(last ? [] : [[`${closedNow() ? 'LANG THANG' : 'NGỒI HỌC'} CHO HẾT BUỔI (→ ${buoi(nextSlot())})`, () => { save.hs = 0; passSlot(); persist(); enterHub(); banner(`🕒 ${timeTxt()}`, 1.8); const t = takeDay(); if (t) setTimeout(() => openRep('TIN MỚI', t.trim()), 60); }]]),
     [save.solo ? '👥 DẪN ANH EM ĐI CÙNG (G)' : '🚶 ĐI MỘT MÌNH (G)', () => toggleSolo()], ...(save.won.length ? [['🚩 TÊN & MÀU CỜ PHE', () => pheNameBox(false)]] : []), ...(chOn() ? [['📖 CHƯƠNG & MỤC TIÊU', chView]] : []), ...(chOn() && save.chD[save.ch] ? [save.ch < CH.length - 1 ? [`⏩ SANG CHƯƠNG ${save.ch + 2} · ${CH[save.ch + 1].n} NGAY`, () => chJump(save.ch + 1)] : ['📜 TỔNG KẾT NĂM HỌC NGAY', chYearEnd]] : []), ['📅 LỊCH NĂM HỌC', calView], ['📷 ALBUM KHOẢNH KHẮC', albumView],
     ...((save.grudge || []).length || Object.keys(save.inj || {}).length ? [[`📕 SỔ THÙ & THƯƠNG BINH (${(save.grudge || []).length} thù)`, grudgeMenu]] : []),
     ...(wd() === 6 && myCls().length ? [[save.party === save.day ? '🎉 LIÊN HOAN (góp thêm)' : '🎉 LIÊN HOAN CUỐI TUẦN', partyMenu]] : []), ['THÔI', () => {}, true]]);
}
const SOLD_NAMES = ['Tí "Còi"', 'Tèo "Lì"', 'Bin "Nhanh"', 'Cu "Đen"', 'Bờm', 'Sún', 'Bi "Mập"', 'Tũn', 'Hến', 'Mít', 'Cò "Cao"', 'Lộc "Lùn"', 'Khoai', 'Bắp', 'Cún "Nhảy"', 'Hùng "Nhí"', 'Tâm "Thép"', 'Toản', 'Đạt "Đầu Gỗ"', 'Vũ "Gió"', 'Nghĩa "Chột"', 'Sang "Sẹo"'];
function starSoldier() { // trận lớn thắng: đàn em hạ nhiều địch nhất được nêu tên; 5 lần nổi bật thì lên phó tướng
  let best = null; for (const f of fighters) if (f.sref && f.team === 0 && (f.kills || 0) >= 2 && (!best || f.kills > best.kills)) best = f; if (!best) return '';
  const s = best.sref;
  if (!s.n) { const used = new Set(Object.values(save.squads || {}).flat().map((x) => x.n).filter(Boolean)), L = SOLD_NAMES.filter((n) => !used.has(n)); s.n = L.length ? pick(L) : `${pick(SOLD_NAMES)} ${save.day}`; }
  s.m = (s.m || 0) + 1; s.x += 1;
  let t = ` ⭐ Đàn em nổi bật: ${s.n} (${sqName(best.sq)}) hạ ${best.kills} đứa – lần thứ ${s.m}/5.`;
  if (s.m >= 5 && !s.lt) { s.lt = 1; t += ` 🎖 ${s.n} được thăng PHÓ TƯỚNG${best.sq === 'phong' || !CLASSES.some((c) => c.id === best.sq) ? ' (đội trưởng cận vệ)' : ` của ${best.sq}`}!`; }
  return t;
}
const ltNamed = (id) => Math.min(2, ((save.squads || {})[id] || []).filter((s) => s.lt).length);
const sqNamed = (id) => { const L = ((save.squads || {})[id] || []).filter((s) => s.n); return L.length ? ` · Có tên: ${L.map((s) => `${s.lt ? '🎖' : '⭐'}${s.n}${s.lt ? '' : ` (${s.m || 0}/5)`}${s.h > 0 ? ' – đang nằm y tế' : ''}`).join(', ')}` : ''; };
function afterMain(win) { // sau mỗi trận lớn: lính/phó tướng bị thương, tình thân
  const days = save.build.clinic ? 1 : 2, before = {};
  for (const c of CLASSES.filter(active)) before[c.id] = loyalOf(c.id);
  let t = injAfter(win, false) + (win ? starSoldier() : '');
  const ysm = postOf('ys') ? .5 : 1, downS = battle.downS || []; let sd = 0;
  for (const x of downS) if (Math.random() < (win ? .5 : 1) * ysm) { x.h = days; sd++; } // gục trong trận: có thể nằm y tế, không mất lính
  for (const x of battle.usedS || []) if (!downS.includes(x)) x.x++; // sống sót: thêm kinh nghiệm
  const lp = ltPool(), ld = (battle.ltDown || []).slice(0, Math.min(Math.ceil((battle.ltDown || []).length * (win ? .5 : 1) * ysm), Math.floor(lp.length / 2)));
  for (const id of ld) save.hurtLt.push({ id, left: days });
  for (const x of battle.usedS || []) if (x.x === 3 || x.x === 8) { t += ' ⭐ Có lính lên hạng lão luyện.'; break; }
  if (sd || ld.length) t += ` 🩹 ${[sd && `${sd} lính`, ld.length && `${ld.length} phó tướng`].filter(Boolean).join(' và ')} bị thương, nằm phòng y tế ${days} ngày.`;
  const out = save.team.slice(0, 3);
  for (const c of CLASSES.filter(active)) {
    if (out.includes(c.id)) { if (win) addLoyal(c.id, 4); }
    else if (!save.touch[c.id]) addLoyal(c.id, -2);
    if (!win) addLoyal(c.id, -3);
    if (battle.shame) addLoyal(c.id, -2);
  }
  save.touch = {};
  t += takeDay();
  const drop = CLASSES.filter((c) => active(c) && loyalOf(c.id) < 40 && before[c.id] >= 40).map((c) => c.id);
  if (drop.length) t += ` ⚠ ${drop.join(', ')} bắt đầu dao động – ghé căn cứ, nói chuyện, cho tướng ra trận để giữ lòng.`;
  return t;
}
function giveItem(k) { // thêm 1 trà sữa / bánh mì (tối đa 3 mỗi loại); trả về tên món hoặc ''
  const ks = k ? [k] : ['milk', 'bread'].filter((x) => save.items[x] < 3); if (!ks.length) return '';
  const x = pick(ks); if (save.items[x] >= 3) return ''; save.items[x]++; return x === 'milk' ? 'trà sữa' : 'bánh mì';
}
function collectFund(win) { // trường học không có quỹ: thắng trận đôi khi nhặt được đồ ăn
  if (!win || Math.random() >= (postOf('tq') ? .5 : .25)) return '';
  const n = giveItem(); return n ? ` Anh em mang về 1 ${n}.` : '';
}
function useSlot(msg) { // việc tốn 1 buổi
  passSlot(); persist(); timeHud(); const t = takeDay();
  banner(`${msg} · 🕒 ${timeTxt()}`, 2.6);
  if (t) setTimeout(() => openRep('TIN MỚI', t.trim()), 60);
}
const BUILD = { // [tên, số lớp phe mình cần để góp công dựng, tác dụng] – dựng tốn 1 buổi
  canteen: ['Căng tin', 2, 'Mỗi ngày phát 1 bánh mì (tự hồi 40% máu khi Phong dưới 25%)'],
  library: ['Thư viện', 4, 'Khoa tra điểm yếu: đầu gấu lớp chưa thu phục −10% phòng thủ, màn chọn đội hiện điểm yếu'],
  clinic: ['Phòng y tế', 3, 'Lính và phó tướng bị thương chỉ nằm 1 ngày thay vì 2; ngồi trông 1 buổi là chữa hết'],
  hall: ['Phòng truyền thống', 6, 'Treo cúp và ảnh các lớp: danh tiếng nhận được +10%'] };
const ITEM = { milk: ['🧋 Trà sữa'], bread: ['🥖 Bánh mì'] };
const WEAK = { '10A': 'Minh hụt hơi sau mỗi chuỗi đấm, đỡ hết chuỗi rồi đá', '10B': 'Tuấn đá xong đứng trơ một nhịp', '10C': 'Vy né giỏi nhưng máu mỏng',
  '11A': 'Hùng ra đòn chậm, né rồi đánh vào lưng', '11B': 'Bảo đỡ giỏi nhưng ăn cú đá là vỡ thế', '11C': 'đàn em Cường nhát, đánh mạnh là chạy',
  '12A': 'hạ Khánh là cả lớp tan', '12B': 'Sơn tóm được thì đau, giữ khoảng cách mà né', '12C': 'Đại đỡ xong là phản đòn, dùng đá phá thế', HL: 'Long chỉ chậm lại khi mệt' };
const occName = (R) => R.by ? (facOf(R.by) ? `${R.by} (${FACS[facOf(R.by)].short})` : R.by) : R.school;
function occCls(id, R, reclaim) { // lớp/trường đang đánh (hoặc đang chiếm) lớp phe mình
  const A = CLASSES.find((c) => c.id === R.by), d = CLASSES.find((c) => c.id === id);
  return { id, name: d.name, grade: Math.min(12, Math.max(d.grade, A ? A.grade : 11)), style: A ? A.style : R.style, color: A ? A.color : R.col, hair: 0x111111,
    boss: `Đầu sỏ ${occName(R)}`, epi: reclaim ? `ĐANG CHIẾM LỚP ${id}` : `ĐẾN CƯỚP LỚP ${id}`, tip: reclaim ? `Giành lại ${id} – hạ đầu sỏ ${occName(R)}` : `Giữ ${id}! Hạ đầu sỏ ${occName(R)} là thắng`,
    def: true, reclaim: !!reclaim, defId: id, bossMul: reclaim ? TUONG : { hp: 1.1, atk: 1 } };
}
function raidTick(skip) { // sau mỗi trận lớn: lớp bị đánh mà bỏ mặc 2 trận thì mất; chưa có thì 30% bị đánh
  const R = save.raid;
  if (R) {
    const rf = R.by && facOf(R.by);
    if (rf && (pactOf(rf, 'nap') || pactOf(rf, 'ally') || save.vas[rf])) { save.raid = null; return ` ✓ ${FACS[rf].name} giữ lời hiệp ước, rút quân khỏi ${R.id}.`; }
    if (postOf('gn') && Math.random() < .5) { save.raid = null; return ` 🛡 ${HEROES[postOf('gn')].name} (Giữ nhà) dẫn quân đẩy lùi ${occName(R)} khỏi ${R.id}!`; }
    addLoyal(R.id, -5);
    if (++R.n < (loyalOf(R.id) < 20 ? 1 : 2)) return ` ⚠ ${R.id} vẫn đang bị ${occName(R)} đánh. Bỏ mặc thêm 1 trận nữa là mất lớp!`;
    save.lost[R.id] = R; save.raid = null; save.team = save.team.filter((x) => x !== R.id);
    return ` ⚠ Bỏ mặc quá lâu, ${occName(R)} đã chiếm ${R.id}! Mất tướng, lính và phó tướng lớp đó cho tới khi giành lại.`;
  }
  const own = CLASSES.filter((c) => active(c) && c.id !== skip);
  const P = save.raidPlan;
  if (P) { // kế hoạch đã báo trước từ hôm qua
    save.raidPlan = null; const f = P.by && facOf(P.by);
    if (!own.some((c) => c.id === P.id)) return '';
    const bc = CLASSES.find((c) => c.id === P.by); if (bc && gbDone(bc.grade)) return ` 🚩 Khối ${bc.grade} đã quy phục, ${bc.boss} huỷ kế hoạch đánh ${P.id}.`;
    if (f && (pactOf(f, 'nap') || pactOf(f, 'ally') || save.vas[f] || (relOf(f) >= 20 && !antiOf(f)) || !facAlive(f) || isWon(CLASSES.find((c) => c.id === P.by)))) return ` ✓ ${FACS[f].name} huỷ kế hoạch đánh ${P.id}.`;
    const gd = Object.keys(save.order).find((g) => save.order[g].k === 'guard' && save.order[g].id === P.id && vasOf(g));
    if (gd) return ` 🛡 ${FACS[gd].name} canh ${P.id}, ${occName(P)} không dám tới.`;
    save.raid = { ...P, n: 0 };
    return ` 🔥 Đúng như tin đồn: ${occName(save.raid)}${antiOf(f) ? ` cùng liên quân ${FACS[antiOf(f)].name}` : ''} kéo tới đánh ${P.id}! Về giữ lớp (cửa nháy đỏ), bỏ mặc 2 trận là mất lớp.`;
  }
  if (own.length < 2 || Math.random() >= (save.anti ? .5 : .3)) return '';
  const id = pick(own.flatMap((c) => loyalOf(c.id) < 40 ? [c, c, c] : [c])).id, [school, col] = pick(RIVALS.schools);
  const foes = CLASSES.filter((c) => !isWon(c) && !save.truce[c.id] && classState(c) !== 'soon' && (() => { const f = facOf(c.id); return !f || (!pactOf(f, 'nap') && !pactOf(f, 'ally') && !save.vas[f] && (relOf(f) < 15 || antiOf(f))); })());
  const by = foes.length && Math.random() < .75 ? pick(foes.flatMap((c) => antiOf(facOf(c.id)) ? [c, c, c] : relOf(facOf(c.id)) <= -50 ? [c, c] : [c])).id : null;
  save.raidPlan = { id, by, school, col, style: pick(RIVALS.styles) };
  return ` ⚠ Tin đồn: ${occName(save.raidPlan)} đang chuẩn bị đánh ${id} sau trận lớn tới.` + (by && facOf(by) ? ` Lấy lòng ${FACS[facOf(by)].name} (quan hệ ≥ 20) hoặc ký không xâm phạm để ngăn.` : ' Chuẩn bị về giữ lớp.');
}


// ---------- Renderer (độ phân giải thấp → pixel) ----------
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' });
renderer.setPixelRatio(1);
// bản 125: chất lượng đồ hoạ 0 Thấp / 1 Vừa / 2 Cao (máy cảm ứng mặc định Thấp)
let GQ = (() => { try { const v = localStorage.getItem('bvGfx'); if (v === '0' || v === '1' || v === '2') return +v; } catch (e) {} return matchMedia('(pointer: coarse)').matches ? 0 : 2; })();
renderer.shadowMap.enabled = GQ > 0; renderer.shadowMap.type = THREE.PCFShadowMap;
let gdxTold = false; // đã nghe Kính kể trong lượt này (không lưu: tải lại trang thì được hỏi lại)
const occHot = new Map(), occKey = new Map(); // vật đang che Phong (mái, sàn tầng trên, dãy C): đoạn code riêng của chúng tự làm mờ
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9cc3e0);
scene.fog = new THREE.Fog(0x9cc3e0, 30, 70);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
function resize() {
  const w = innerWidth, h = innerHeight, s = GQ ? Math.max(1.5, h / (GQ > 1 ? 420 : 340)) : Math.max(2, Math.round(h / 270));
  renderer.setSize(Math.ceil(w / s), Math.ceil(h / s), false);
  camera.aspect = w / h; camera.updateProjectionMatrix(); if (typeof gfxSize === 'function') gfxSize();
}
addEventListener('resize', resize);
addEventListener('orientationchange', () => { resize(); setTimeout(resize, 250); setTimeout(resize, 700); });
if (window.visualViewport) visualViewport.addEventListener('resize', resize);
resize();
const hemi = new THREE.HemisphereLight(0xffffff, 0x665544, 1.1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0dd, 1.8);
sun.position.set(8, 20, 10);
scene.add(sun, sun.target);
// không khí trận GDTX: chiều → hoàng hôn → tối dần → đêm mưa trên sân thượng [trời, màu sáng, độ sáng, màu nắng, nắng, sương gần, sương xa]
const MOOD = [[0xd89a6a, 0xffe2c4, 1, 0xffb070, 1.6, 30, 70], [0x7e7468, 0xd8c8b0, .72, 0xd08050, .8, 18, 52], [0x8a6a78, 0xe0c0c8, .8, 0xff8a5a, 1.1, 26, 62], [0x4a4c5e, 0xb8bcd8, .62, 0x9aa4d8, .8, 22, 58], [0x2a3044, 0x9aa8c8, .55, 0xb8c8e8, .95, 20, 60]];
const rain = (() => { const n = 900, p = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const x = rand(-25, 25), y = rand(0, 18), z = rand(-25, 25); p.set([x, y, z, x - .05, y - .6, z], i * 6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xaabbdd, transparent: true, opacity: .45 })); m.visible = false; m.frustumCulled = false; scene.add(m); return m; })();
function moodSet(i) { if (i == null) return todSet(); const M = MOOD[i]; nightL.intensity = 0;
  hemi.color.setHex(M ? M[1] : 0xffffff); hemi.intensity = M ? M[2] : 1.1; sun.color.setHex(M ? M[3] : 0xfff0dd); sun.intensity = M ? M[4] : 1.8;
  scene.fog.near = M ? M[5] : 30; scene.fog.far = M ? M[6] : 70; if (M) { scene.background.setHex(M[0]); scene.fog.color.setHex(M[0]); }
  rain.visible = i === 4; }
// ánh sáng theo buổi: [trời, độ pha vào trời của bản đồ, màu sáng, độ sáng, màu nắng, nắng, sương gần, sương xa, hướng nắng]
const TOD = [[0xa8d4f0, 0, 0xf4f8ff, 1.1, 0xfff4e0, 1.7, 30, 70, [-10, 14, 12]], [0x9cc3e0, 0, 0xffffff, 1.1, 0xfff0dd, 1.8, 30, 70, [8, 20, 10]],
  [0xb4c0d4, .25, 0xfff2e4, 1, 0xffd8a8, 1.7, 30, 70, [12, 14, 6]], [0xe3a06a, .55, 0xffdcc0, .9, 0xff9a50, 1.5, 28, 66, [18, 7, 4]], [0x1c2236, .9, 0x7888b8, .7, 0x9ab0e8, .55, 16, 48, [-6, 18, 8]]];
const nightL = new THREE.PointLight(0xffd8a0, 0, 30, 1); scene.add(nightL); // tối: đèn đường/đèn hành lang quanh chỗ đang đánh
function todSet() { const i = save.slot || 0, T = TOD[i], base = W === HUB ? T[0] : (W.sky || 0x9cc3e0), sky = new THREE.Color(base).lerp(new THREE.Color(T[0]), T[1]);
  scene.background.copy(sky); scene.fog.color.copy(sky); hemi.color.setHex(T[2]); hemi.intensity = T[3]; sun.color.setHex(T[4]); sun.intensity = T[5]; sun.position.set(...T[8]);
  scene.fog.near = T[6]; scene.fog.far = T[7]; nightL.intensity = i === 4 ? 40 : 0; rain.visible = false;
  const nt = i === 4 ? 1 : i === 3 ? .3 : 0; LAMP_M.emissive.setRGB(nt, nt * .85, nt * .55); TUBE_M.emissive.setRGB(nt * .8, nt * .85, nt * .9); for (const L of HUB.lamps) L.intensity = i === 4 ? 14 : 0; sunDir.copy(sun.position).normalize(); gfxWeather(); }
function rainStep(dt) { if (nightL.intensity) nightL.position.set(camLook.x, 5, camLook.z); if (!rain.visible) return; const a = rain.geometry.attributes.position, p = a.array;
  for (let i = 0; i < p.length; i += 6) { p[i + 1] -= dt * 22; p[i + 4] -= dt * 22; if (p[i + 1] < -1) { p[i + 1] += 19; p[i + 4] += 19; } }
  a.needsUpdate = true; rain.position.set(camera.position.x, 0, camera.position.z - 8); }
// ---------- bản 125: đồ hoạ nâng cấp – bóng đổ theo nắng, hậu kỳ (màu, bloom, viền tối), thời tiết, mây, lá bay ----------
var gfxRT = null, gfxQ = null; const sunDir = new V3(8, 20, 10).normalize(), gfxAmb = new THREE.AmbientLight(0xdde6ff, 0); scene.add(gfxAmb); let gfxF = 0;
const GFX_OUT = () => W === HUB || W === OUTW || W === FIELD || W === RIVER || W === ROOF;
const gfxPost = (() => {
  const m = new THREE.ShaderMaterial({ uniforms: { tS: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uNight: { value: 0 }, uBloom: { value: .55 }, uWet: { value: 0 } }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `uniform sampler2D tS; uniform float uNight, uBloom, uWet; varying vec2 vU;
      void main(){ vec3 c = textureLod(tS, vU, 0.).rgb;
        vec3 b = textureLod(tS, vU, 2.).rgb * .45 + textureLod(tS, vU, 3.5).rgb * .35 + textureLod(tS, vU, 5.).rgb * .2;
        c += max(b - vec3(mix(.86, .42, uNight)), 0.) * uBloom * (1. + uNight * 2.);
        c = sqrt(max(c, 0.)); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.14 - uWet * .3);
        c = (c - .5) * 1.06 + .5; c = max(c, 0.); c *= c; c *= mix(vec3(1.03, 1.0, .96), vec3(.9, .97, 1.1), uNight * .7 + uWet * .4);
        vec2 d = vU - .5; c *= 1. - dot(d, d) * (.55 + uNight * .5);
        gl_FragColor = linearToOutputTexel(vec4(max(c, 0.), 1.)); }` });
  const q = new THREE.Mesh(new THREE.BufferGeometry(), m); q.frustumCulled = false;
  q.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  q.geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  const sc = new THREE.Scene(); sc.add(q); return { m, sc, cam: new THREE.Camera() };
})();
function gfxSize() { if (!gfxRT) return; const v = renderer.getDrawingBufferSize(new THREE.Vector2()); gfxRT.setSize(v.x, v.y); }
function gfxRTMake() { if (gfxRT) { gfxRT.dispose(); gfxRT = null; } if (GQ < 1) return;
  gfxRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.NearestFilter });
  gfxPost.m.uniforms.tS.value = gfxRT.texture; gfxSize(); }
// mây trôi: không nhìn thấy (camera luôn chúi xuống), chỉ đổ bóng loang xuống sân
const clouds = (() => { const g = new THREE.Group(), m = new THREE.MeshLambertMaterial({ colorWrite: false, depthWrite: false });
  for (let i = 0; i < 9; i++) { const c = new THREE.Group(); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(rand(4, 9), 1, rand(3, 6)), m); b.position.set(rand(-4, 4), 0, rand(-3, 3)); b.castShadow = true; c.add(b); }
    c.position.set(rand(-40, 40), 24, rand(-40, 40)); g.add(c); }
  g.visible = false; scene.add(g); return g; })();
// lá rụng / bụi bay quanh chỗ đang đứng; vệt nước bắn khi mưa
const leaves = (() => { const n = 70, P = new Float32Array(n * 3), C = new Float32Array(n * 3), cs = [0x6a9a3a, 0x9ab04a, 0xd8a83a, 0xc8602a, 0xe0d8c0];
  for (let i = 0; i < n; i++) { P.set([rand(-22, 22), rand(0, 9), rand(-18, 14)], i * 3); const c = new THREE.Color(pick(cs)); C.set([c.r, c.g, c.b], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  const o = new THREE.Points(g, new THREE.PointsMaterial({ size: .22, vertexColors: true })); o.frustumCulled = false; o.visible = false; scene.add(o); return o; })();
const splash = (() => { const n = 60, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const o = new THREE.Points(g, new THREE.PointsMaterial({ size: .16, color: 0xd8e4ff, transparent: true, opacity: .7 })); o.frustumCulled = false; o.visible = false; scene.add(o); return o; })();
const wetDay = () => save && save.day > 2 && ((save.day * 7919 + (save.year || 0) * 31) % 100) < 18; // ~1/5 số ngày trời mưa
let gfxWet = 0, gfxT = 0, gfxSpT = 0, gfxMT = 0;
function gfxWeather() { // gọi cuối todSet: trời mưa thì tối, xám, có mưa
  gfxWet = W === HUB && wetDay() && (save.slot || 0) < 4 ? 1 : 0;
  if (gfxWet) { hemi.intensity *= .72; sun.intensity *= .35; const g = new THREE.Color(0x7d8794); scene.background.lerp(g, .7); scene.fog.color.copy(scene.background); scene.fog.near *= .8; scene.fog.far *= .85; rain.visible = true; }
}
function gfxMark(root) { // bật nhận/đổ bóng cho cả map (chỉ làm 1 lần mỗi vật)
  root.traverse((o) => { if (!o.isMesh || o.userData.gs) return; o.userData.gs = 1; const m = o.material, mm = Array.isArray(m) ? m[0] : m;
    if (!mm || mm.isMeshBasicMaterial || mm.transparent || o.userData.noSh) return;
    o.receiveShadow = true; const p = o.geometry.parameters, t = o.geometry.type; o.castShadow = t === 'BoxGeometry' ? p.height > .12 || (p.width < 3 && p.depth < 3) : t !== 'PlaneGeometry' && t !== 'CircleGeometry' && t !== 'RingGeometry'; });
}
function gfxApply() { // đổi mức đồ hoạ
  renderer.shadowMap.enabled = GQ > 0; renderer.shadowMap.autoUpdate = true; sun.shadow.autoUpdate = false; sun.castShadow = GQ > 0; const ms = GQ > 1 ? 2048 : 1024;
  if (sun.shadow.mapSize.x !== ms) { sun.shadow.mapSize.set(ms, ms); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  const sc = sun.shadow.camera, e = GQ > 1 ? 26 : 18; sc.left = sc.bottom = -e; sc.right = sc.top = e; sc.near = 1; sc.far = 120; sc.updateProjectionMatrix();
  sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  scene.traverse((o) => { if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true; });
  gfxRTMake(); resize();
}
function gfxStep(dt) {
  gfxT += dt; const out = GFX_OUT(), night = (save.slot || 0) === 4 || (W === ROOF && rain.visible);
  gfxAmb.intensity = GQ > 0 ? hemi.intensity * .42 : 0; sun.shadow.needsUpdate = GQ > 1 || (++gfxF & 1) === 0; // bóng vùng râm đỡ đen; mức Vừa vẽ bóng cách 1 khung
  if (GQ > 0) { const L = camLook; sun.target.position.set(L.x, 0, L.z); sun.position.copy(sun.target.position).addScaledVector(sunDir, 60); sun.target.updateMatrixWorld(); }
  clouds.visible = GQ > 1 && out && !night;
  if (clouds.visible) for (const c of clouds.children) { c.position.x += dt * 1.6; if (c.position.x > camLook.x + 50) c.position.x -= 100; if (c.position.x < camLook.x - 50) c.position.x += 100;
    if (c.position.z > camLook.z + 45) c.position.z -= 90; if (c.position.z < camLook.z - 45) c.position.z += 90; }
  leaves.visible = GQ > 0 && out && !rain.visible && !night;
  if (leaves.visible) { const a = leaves.geometry.attributes.position, p = a.array;
    for (let i = 0; i < p.length; i += 3) { p[i] += dt * (.9 + Math.sin(gfxT * 1.3 + i) * .6); p[i + 1] -= dt * (.45 + (i % 7) * .06); p[i + 2] += Math.sin(gfxT * 2 + i * .7) * dt * .5;
      if (p[i + 1] < 0 || Math.abs(p[i] - camLook.x) > 24 || Math.abs(p[i + 2] - camLook.z) > 18) { p[i] = camLook.x + rand(-24, 20); p[i + 1] = rand(4, 10); p[i + 2] = camLook.z + rand(-16, 12); } }
    a.needsUpdate = true; }
  splash.visible = GQ > 0 && rain.visible;
  if (splash.visible && (gfxSpT -= dt) <= 0) { gfxSpT = .07; const a = splash.geometry.attributes.position, p = a.array; for (let i = 0; i < p.length; i += 3) p.set([camLook.x + rand(-16, 16), .06 + Math.random() * .12, camLook.z + rand(-12, 10)], i); a.needsUpdate = true; }
  if (HUB.sway && W === HUB && GQ > 0) for (const [m, x0, z0, ph, k] of HUB.sway) { const w = Math.sin(gfxT * 1.7 + ph) * k * (gfxWet ? 2.2 : 1); m.position.x = x0 + w; m.position.z = z0 + w * .4; m.rotation.z = -w * .05; }
  if (gfxQ !== W || (gfxMT -= dt) <= 0) { gfxQ = W; gfxMT = 3; if (GQ > 0) gfxMark(W.group); }
  gfxPost.m.uniforms.uNight.value = night ? 1 : (save.slot || 0) === 3 ? .35 : 0; gfxPost.m.uniforms.uWet.value = gfxWet;
}
function gfxRender() {
  if (!gfxRT) { renderer.render(scene, camera); return; }
  renderer.setRenderTarget(gfxRT); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(gfxPost.sc, gfxPost.cam);
}

function pixTex(w, h, draw, rep = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function textTex(text, bg, fg, w = 96, h = 24) {
  return pixTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.font = `bold ${h - 6}px monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 1);
  });
}
const lam = (o) => new THREE.MeshLambertMaterial(typeof o === 'number' ? { color: o } : o);
function box(w, h, d, mat, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof mat === 'number' ? lam(mat) : mat);
  m.position.set(x, y, z); parent.add(m);
  return m;
}
function plane(w, h, tex, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
  m.position.set(x, y, z); parent.add(m);
  return m;
}

// ---------- Hai "thế giới": sân trường và phòng học ----------
const HUB = { group: new THREE.Group(), colliders: [], bounds: { x0: -21, x1: 21, z0: -21, z1: 19.5 }, doors: [] };
const ARENA = { group: new THREE.Group(), colliders: [], bounds: null }; // khung đi được đặt cạnh buildArena
const ROOF = { group: new THREE.Group(), colliders: [], bounds: { x0: -21.4, x1: 21.4, z0: -14.4, z1: 13.6 }, sky: 0xe39a63 };
const OUTW = { group: new THREE.Group(), colliders: [], bounds: { x0: -16, x1: 16, z0: -10, z1: 15 } }; // sân trường ngoài (chiến dịch ra phố), sơn lại theo trường
const FIELD = { group: new THREE.Group(), colliders: [], bounds: { x0: -10, x1: 10, z0: -8, z1: 8 }, desks: [], themes: {} }; // bản đồ trận trong sân (bản 104): 5 map, mỗi map 3 đoạn
const RIVER = { group: new THREE.Group(), colliders: [], bounds: { x0: -50, x1: 50, z0: -23, z1: 24.5 }, sky: 0xb4d0e4, built: false }; // bản 122: bãi đất ven sông – chiến trường rất rộng cho Đại chiến
scene.add(HUB.group, ARENA.group, ROOF.group, OUTW.group, FIELD.group, RIVER.group);
function setWorld(w) {
  W = w;
  for (const o of [HUB, ARENA, ROOF, OUTW, FIELD, RIVER]) o.group.visible = o === w;
  const sky = w.sky || 0x9cc3e0;
  scene.background.setHex(sky); scene.fog.color.setHex(sky); moodSet(null); fogFit();
}
let camOver = false; // bản 122: M / chạm bản đồ nhỏ trong trận – camera xa xem toàn cảnh
const fogFit = () => { const far = W === RIVER || camOver; scene.fog.near = far ? 75 : 30; scene.fog.far = far ? 190 : 70; };
let W = HUB, hubFight = false; // hubFight: đang đánh ngay ngoài sân (đánh lén / đấu tập)
const inFight = () => W !== HUB || hubFight;

// lớp nằm ngoài sân chính: [x, z, hướng quay ry] – cửa đặt ở dãy nhà mới cạnh khu thể thao và sau hẻm
const OUT_DOORS = { '11B': [-58.5, -4.4, 0, 'DÃY NHÀ B'], '12B': [-52.5, -4.4, 0, 'DÃY NHÀ B'], '10C': [34.08, -6.5, -Math.PI / 2, 'DÃY NHÀ C'], '12C': [34.08, 6.5, -Math.PI / 2, 'DÃY NHÀ C'] };
function buildOutDoors(G) {
  for (const id in OUT_DOORS) {
    const c = CLASSES.find((x) => x.id === id), [x, z, ry] = OUT_DOORS[id];
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; G.add(b); b.updateMatrixWorld(true);
    const door = box(2, 2.3, .25, lam(c.color), 0, 1.15, 0, b);
    box(2.4, .2, .5, 0x8a3b2a, 0, 2.45, .2, b); // mái che cửa
    plane(2.4, .5, textTex(c.id, '#222', '#fff', 64, 14), 0, 2.85, .2, b);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1.2, 16), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .8, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(0, .12, 1.8); b.add(ring);
    const pos = new V3(0, 0, 1.8).applyMatrix4(b.matrixWorld);
    const ban = plane(1.3, 1.8, banTex(BAND, phName()), -1.9, 1.3, .08, b), graf = plane(1.6, .9, GRAF, 1.9, 1.2, .08, b);
    graf.material.transparent = true; ban.visible = graf.visible = false;
    HUB.doors.push({ cls: c, pos, ring, door, face: ry, out: new V3(Math.sin(ry), 0, Math.cos(ry)), ban, graf, up: false, outB: true });
  }
}
function paveMat(k, w, d) { // gạch lát khuôn viên: red = gạch tàu sân chính, grey = gạch block lối đi, cement = láng xi măng nhà xe, stone = đá xen cỏ vườn sau
  const T = {
    red: [32, 2, (g) => { g.fillStyle = '#8a4434'; g.fillRect(0, 0, 32, 32); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const c = ['#b4573e', '#a9503a', '#bd6046', '#a24a36'][(i * 3 + j * 5) % 4]; g.fillStyle = c; g.fillRect(i * 8 + 1, j * 8 + 1, 7, 7); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(i * 8 + 1, j * 8 + 1, 7, 1); }
      for (let n = 0; n < 40; n++) { g.fillStyle = Math.random() < .5 ? 'rgba(0,0,0,.08)' : 'rgba(255,220,180,.08)'; g.fillRect(Math.random() * 32 | 0, Math.random() * 32 | 0, 1, 1); } }],
    grey: [16, 1, (g) => { g.fillStyle = '#7d776d'; g.fillRect(0, 0, 16, 16); for (let r = 0; r < 4; r++) for (let c = -1; c < 2; c++) { const x = c * 8 + (r % 2 ? 4 : 0); g.fillStyle = ['#a29b8f', '#9a9387', '#aaa397'][(r + c + 3) % 3]; g.fillRect(x + 1, r * 4 + 1, 7, 3); } }],
    cement: [32, 4, (g) => { g.fillStyle = '#8e8d87'; g.fillRect(0, 0, 32, 32); for (let n = 0; n < 160; n++) { g.fillStyle = Math.random() < .5 ? '#86857f' : '#979690'; g.fillRect(Math.random() * 32 | 0, Math.random() * 32 | 0, 1, 1); } g.fillStyle = '#6f6e69'; g.fillRect(0, 0, 32, 1); g.fillRect(0, 0, 1, 32); g.fillRect(14, 20, 6, 1); }],
    stone: [32, 2, (g) => { g.fillStyle = '#4f7a33'; g.fillRect(0, 0, 32, 32); for (const [x, y, w, h] of [[1, 1, 13, 9], [16, 1, 15, 6], [1, 12, 8, 10], [11, 12, 11, 8], [24, 9, 7, 12], [1, 24, 14, 7], [17, 22, 14, 9]]) { g.fillStyle = ['#9a9488', '#8f8a7e', '#a59f92'][(x + y) % 3]; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(x, y, w, 1); } }],
  }[k];
  const t = pixTex(T[0], T[0], T[2], [w / T[1], d / T[1]]); t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; // đỡ gợn sóng khi nhìn xa
  return lam({ map: t });
}
function buildHub() {
  const G = HUB.group;
  const tiles = pixTex(32, 32, (g, w, h) => {
    g.fillStyle = '#a9a39a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) { g.fillStyle = Math.random() < .5 ? '#9d978e' : '#b4aea4'; g.fillRect(Math.random() * w | 0, Math.random() * h | 0, 1, 1); }
    g.fillStyle = '#8a857d'; g.fillRect(0, 0, w, 1); g.fillRect(0, 0, 1, h);
  }, [23, 22]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(46, 44), paveMat('red', 46, 44)); void tiles;
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -1); G.add(ground);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), lam(0x5f8a3c));
  grass.rotation.x = -Math.PI / 2; grass.position.y = -0.02; G.add(grass);
  const base = new THREE.Mesh(new THREE.PlaneGeometry(119.2, 70.8), paveMat('grey', 119.2, 70.8)); base.rotation.x = -Math.PI / 2; base.position.set(-2.75, -.01, -12.25); G.add(base); // trong tường bao: chỗ nào chưa lát gì thì là gạch xám, không còn đất cỏ

  const facade = pixTex(64, 24, (g, w, h) => { // 3 tầng
    g.fillStyle = '#e8d9a8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c9b98a'; for (const y of [7, 15, 23]) g.fillRect(0, y, w, 1);
    for (const y of [2, 10, 18]) for (let x = 2; x < w - 2; x += 5) {
      if (y === 18 && [13, 32, 51].some((d) => Math.abs(x + 1 - d) < 4)) continue; // chừa chỗ cửa lớp
      g.fillStyle = '#3b5c7a'; g.fillRect(x, y, 3, 3); g.fillStyle = '#7fa6c4'; g.fillRect(x, y, 1, 1);
    }
  });
  const wall = lam(0xd8c896), roof = lam(0x8a3b2a);
  // khối 10 bên trái, khối 11 phía trước, khối 12 bên phải — mặt tiền quay vào sân
  for (const [grade, x, z, ry] of [[10, -25, 0, Math.PI / 2], [11, 0, -25, 0], [12, 25, 0, -Math.PI / 2]]) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; G.add(b);
    box(34, 8, 6, [wall, wall, roof, roof, lam({ map: facade }), wall], 0, 4, 0, b);
    box(35, .6, 7, roof, 0, 8.3, 0, b);
    plane(8, 1.5, textTex('KHỐI ' + grade, '#b3121b', '#ffdf3a', 96, 20), 0, 9.4, 3.2, b); // biển trên mái
    for (const fx of [-6.5, 6.5]) { const fl = plane(2.2, 3, banTex(BAND, phName()), fx, 9.9, 3.25, b); fl.visible = false; (GB_FLAG[grade] = GB_FLAG[grade] || []).push(fl); } // cờ phe khi hạ trùm khối
    for (const s2 of [-1, 1]) box(.2, 1.2, .2, 0x666666, s2 * 3.6, 8.9, 3.1, b);
    for (const y of [8 / 3, 16 / 3]) { // hành lang + lan can tầng 2, 3
      const L = y > 3 ? 2 : 1; // sàn tầng trên mờ đi khi Phong đứng ở tầng dưới (để nhìn thấy cửa lớp)
      HUB.lv[L].push(box(34, .18, 4, 0xcfc2a0, 0, y, 5, b));
      if (grade === 11 && L === 1) for (const [u, v] of [[-17, -3.1], [3.1, 17]]) HUB.lv[L].push(box(v - u, .55, .1, 0xe8e0c8, (u + v) / 2, y + .36, 6.95, b)); // chừa lối cầu thang lớn
      else HUB.lv[L].push(box(34, .55, .1, 0xe8e0c8, 0, y + .36, 6.95, b));
    }
    b.updateMatrixWorld(true);
    for (const px of [-16.5, -5, 5, 16.5]) { box(.3, 8, .3, 0xcfc2a0, px, 4, 6.85, b); const q = new V3(px, 0, 6.85).applyMatrix4(b.matrixWorld); HUB.colliders.push({ x: q.x, z: q.z, r: .35 }); }
    if (grade === 11) plane(18, .5, textTex('TIÊN HỌC LỄ · HẬU HỌC VĂN', '#b3121b', '#ffdf3a', 256, 14), 0, 16 / 3 + .36, 7.01, b);
    b.updateMatrixWorld(true);
    CLS_ALL.filter((c) => c.grade === grade && c.id[2] !== 'D').forEach((c, i) => {
      if (OUT_DOORS[c.id]) return; // lớp này ở dãy nhà ngoài (khu thể thao / hẻm sau)
      const lx = (i - 1) * 10, up = i === 1, h = up ? FLOOR_H : 0; // lớp giữa mỗi dãy chuyển lên tầng 2
      const door = box(2, 2.3, .25, lam(c.color), lx, 1.15 + h, 3.02, b);
      plane(2.4, .5, textTex(c.id, '#222', '#fff', 64, 14), lx, (up ? 16 : 8) / 3 + .36, 7.01, b);
      const ring = new THREE.Mesh(new THREE.RingGeometry(.5, .7, 16),
        new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .8, side: THREE.DoubleSide }));
      if (!up) ring.geometry = new THREE.RingGeometry(.9, 1.2, 16);
      ring.rotation.x = -Math.PI / 2; ring.position.set(lx, h + .12, up ? 4.6 : 4.8); b.add(ring);
      const pos = new V3(lx, h, up ? 4.6 : 4.8).applyMatrix4(b.matrixWorld);
      const ban = plane(1.5, 2, banTex(BAND, phName()), lx, up ? 7.05 : 4.45, 7.06, b), graf = plane(2, 1, GRAF, lx + 2.4, 1.3, 3.06, b);
      graf.material.transparent = true; ban.visible = graf.visible = false;
      HUB.doors.push({ cls: c, pos, ring, door, face: ry, out: new V3(Math.sin(ry), 0, Math.cos(ry)), ban, graf, up });
    });
    { // cửa dãy D ở góc trái mỗi dãy nhà: lớp của nhân vật chính hoặc lớp có đầu gấu (applyYear gán lại)
      const id = grade + 'D', lx = grade === 10 ? 15 : -15, door = box(2, 2.3, .25, lam(0xc8141d), lx, 1.15, 3.02, b);
      const lab = plane(3.4, .55, textTex(id, '#222', '#fff', 112, 16), lx, 2.75, 3.16, b);
      const ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1.2, 16), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .8, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(lx, .12, 4.8); b.add(ring);
      const pos = new V3(lx, 0, 4.8).applyMatrix4(b.matrixWorld);
      const ban = plane(1.5, 2, banTex(BAND, phName()), lx, 4.45, 7.06, b), graf = plane(2, 1, GRAF, lx + 2.4, 1.3, 3.06, b);
      graf.material.transparent = true; ban.visible = graf.visible = false;
      const d = { cls: CLS_ALL.find((c) => c.id === id), pos, ring, door, face: ry, out: new V3(Math.sin(ry), 0, Math.cos(ry)), ban, graf, lab, dRow: id };
      HUB.doors.push(d); D_DOORS.push(d);
    }
  }
  // cửa cầu thang lên sân thượng: góc phải dãy khối 11
  {
    const door = box(2, 2.3, .25, lam(0x222222), 15, 1.15, -21.98, G);
    plane(3, .55, textTex('SÂN THƯỢNG', '#111', '#ff4a3a', 96, 16), 15, 2.75, -21.84, G);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1.2, 16),
      new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: .8, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(15, .04, -20.2); G.add(ring);
    HUB.doors.push({ cls: LONG, pos: new V3(15, 0, -20.2), ring, door, face: 0, out: new V3(0, 0, 1) });
  }
  // cổng + tường phía nam
  box(17, 1.6, .6, 0xcfc6b8, -13, .8, 21, G); box(17, 1.6, .6, 0xcfc6b8, 13, .8, 21, G);
  for (const s of [-1, 1]) box(1, 1.9, 1, 0x9d958a, s * 4.5, .95, 21, G);
  // cột cờ, cây, ghế đá
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, 8, 6), lam(0xdddddd));
  pole.position.set(-6, 4, -12); G.add(pole);
  box(1.6, 1, .05, 0xda251d, -5.15, 7.3, -12, G); box(.35, .35, .07, 0xffde00, -5.15, 7.3, -12, G);
  box(1.4, .4, 1.4, 0x9d958a, -6, .2, -12, G);
  HUB.colliders.push({ x: -6, z: -12, r: .9 });
  for (const [x, z] of [[-16, -15.3], [16, -15.3], [-16, 14.5], [16, 14.5], [8, 8]]) {
    box(.6, 2.4, .6, 0x6b4a2b, x, 1.2, z, G); box(2.6, 1.6, 2.6, 0x3f7a2f, x, 3, z, G); box(1.8, 1.2, 1.8, 0x4f9038, x, 4.3, z, G);
    HUB.colliders.push({ x, z, r: .7 });
  }
  for (const [x, z] of [[-8, 6], [4, -6], [10, 14]]) {
    box(2.4, .2, .7, 0x8f8f8f, x, .55, z, G);
    for (const s of [-1, 1]) box(.3, .45, .6, 0x7a7a7a, x + s * .9, .23, z, G);
    HUB.colliders.push({ x: x - .7, z, r: .55 }, { x: x + .7, z, r: .55 });
  }
  hubDetails(G); buildFac(G); buildB2(G);
}
function hubDetails(G) {
  const C = HUB.colliders;
  // nhà xe + xe đạp
  box(8, .15, 3, 0x6a8a6a, 15.5, 2.4, 18.3, G);
  for (const x of [11.7, 19.3]) for (const z of [17, 19.6]) box(.15, 2.4, .15, 0x555555, x, 1.2, z, G);
  const wheel = new THREE.CylinderGeometry(.3, .3, .06, 10);
  for (let i = 0; i < 6; i++) {
    const x = 12.4 + i * 1.2;
    box(.06, .35, 1.1, [0xc8141d, 0x2d6cdf, 0x222222][i % 3], x, .55, 18.4, G);
    box(.3, .06, .3, 0x111111, x, .78, 18.1, G);
    for (const dz of [-.5, .5]) { const w = new THREE.Mesh(wheel, lam(0x222222)); w.rotation.z = Math.PI / 2; w.position.set(x, .3, 18.4 + dz); G.add(w); }
  }
  for (let x = 12.5; x <= 18.5; x += 2) C.push({ x, z: 18.4, r: 1 });
  // căng tin
  box(6, 2.6, 3, 0xe9e2cf, -12, 1.3, 18.6, G);
  box(6.4, .15, 1.4, 0xc8141d, -12, 2.5, 16.6, G);
  box(5, 1, .4, 0xb07a44, -12, .5, 17, G);
  plane(4, .7, textTex('CĂNG TIN', '#b3121b', '#fff', 96, 18), -12, 2.1, 17.12, G);
  for (const x of [-14, -12, -10]) box(.5, .3, .4, pick([0xffcc33, 0x66bb66, 0xff7744]), x, 1.15, 17, G);
  C.push({ x: -14, z: 17.6, r: 1.4 }, { x: -12, z: 17.6, r: 1.4 }, { x: -10, z: 17.6, r: 1.4 });
  // cột bóng rổ
  box(.2, 3.4, .2, 0x666666, 16, 1.7, -3, G);
  box(.1, 1, 1.4, 0xffffff, 15.85, 3.4, -3, G);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.3, .04, 4, 10), lam(0xff6a00));
  rim.rotation.x = Math.PI / 2; rim.position.set(15.45, 3.05, -3); G.add(rim);
  C.push({ x: 16, z: -3, r: .4 });
  // trống trường
  box(1.2, .9, .9, 0x6b4a2b, 6, .45, -17.5, G);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .8, 12), lam(0xb3121b));
  drum.rotation.z = Math.PI / 2; drum.position.set(6, 1.45, -17.5); G.add(drum);
  C.push({ x: 6, z: -17.5, r: .8 });
  // thùng rác, bồn cây
  for (const [x, z] of [[-9, -17], [9, -17], [-3, 18], [3, 18]]) {
    box(.5, .7, .5, 0x2f8a3a, x, .35, z, G); box(.56, .06, .56, 0x1f5a2a, x, .72, z, G); C.push({ x, z, r: .35 });
  }
  // bảng tin xếp hạng (lại gần bấm J)
  for (const s of [-1, 1]) box(.15, 2.3, .15, 0x6b4a2b, 4.5 + s * 1.4, 1.15, 11, G);
  box(3, 1.6, .12, 0x7a5a3a, 4.5, 1.85, 11, G);
  plane(2.7, .42, textTex('XẾP HẠNG ĐẦU GẤU', '#b3121b', '#fff', 128, 20), 4.5, 2.42, 11.07, G);
  for (let i = 0; i < 6; i++) box(.75, .4, .02, i ? 0xf2eedd : 0xffdf3a, 3.6 + (i % 3) * .9, 1.92 - Math.floor(i / 3) * .52, 11.07, G);
  C.push({ x: 3.6, z: 11, r: .6 }, { x: 5.4, z: 11, r: .6 });
  for (const [x, z] of [[-16, -15.3], [16, -15.3], [-16, 14.5], [16, 14.5], [8, 8]]) { box(2, .3, 2, 0x9d958a, x, .15, z, G); box(1.7, .32, 1.7, 0x4a3a2a, x, .17, z, G); }
}

let boardTex, boardCtx;
// Phòng trận: lớp học (x ±HX, bảng đen z = ZB, cuối lớp z = ZF) + hành lang chạy dọc BÊN TRÁI lớp (x HL0..AWX, z HZ0..HZ1)
// tường trái lớp (x = AWX) thấp, có 2 cửa (ADOORS = toạ độ z); dọc hành lang là các lớp bên cạnh (không vào được)
const HX = 9.6, ZB = -12.6, ZF = 1.6, AWX = -10, HL0 = -14.6, HZ0 = -29.5, HZ1 = 14, HLX = -12.3, ADOORS = [-9.3, -1.6], ADOOR = [-12.3, -1.6];
ARENA.bounds = { x0: HL0 + .3, x1: HX - .3, z0: HZ0 + .4, z1: HZ1 - .4,
  rects: [{ x0: AWX + .4, x1: HX - .3, z0: ZB + .4, z1: ZF - .4 }, { x0: HL0 + .3, x1: AWX - .4, z0: HZ0 + .4, z1: HZ1 - .4 },
    ...ADOORS.map((z) => ({ x0: AWX - .6, x1: AWX + .6, z0: z - 1.15, z1: z + 1.15 }))] };
function via(f, p) { // đường vòng qua cửa lớp khi người và đích ở hai bên tường trái lớp
  if (W !== ARENA) return null;
  const a = f.pos.x < AWX, b = p.x < AWX; if (a === b) return null;
  const dz = ADOORS.reduce((m, z) => Math.abs(f.pos.z - z) + Math.abs(p.z - z) < Math.abs(f.pos.z - m) + Math.abs(p.z - m) ? z : m);
  return Math.abs(f.pos.z - dz) > .8 ? [AWX + (a ? -1.3 : 1.3), dz] : [AWX + (a ? 1.6 : -1.6), dz];
}
const nbTex = []; // biển tên các lớp bên cạnh (đổi theo lớp đang đánh)
function setNeighbors(id) {
  const m = /^(\d+A)(\d+)$/.exec(id || ''), base = m ? m[1] : '11A', n = m ? +m[2] : 5, L = [n + 1, n + 2, n - 1, n - 2].map((k) => k > 0 ? base + k : 'KHO');
  nbTex.forEach(([g, t], i) => { g.fillStyle = '#1d3a6a'; g.fillRect(0, 0, 64, 18); g.fillStyle = '#fff'; g.font = 'bold 13px monospace'; g.textAlign = 'center'; g.fillText(L[i], 32, 14); t.needsUpdate = true; });
}
function buildArena() {
  const G = ARENA.group, C = ARENA.colliders;
  const wood = pixTex(16, 16, (g) => {
    g.fillStyle = '#9a6b3f'; g.fillRect(0, 0, 16, 16);
    g.fillStyle = '#8a5d35'; for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1);
    g.fillStyle = '#7d522e'; g.fillRect(5, 1, 1, 3); g.fillRect(11, 5, 1, 3); g.fillRect(3, 9, 1, 3); g.fillRect(13, 13, 1, 3);
  }, [10, 7]);
  const room = (z0, z1, dim) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(2 * HX, z1 - z0), lam(dim ? 0x7a5a3a : { map: wood })); f.rotation.x = -Math.PI / 2; f.position.set(0, .01, (z0 + z1) / 2); G.add(f); };
  room(ZB, ZF); room(ZF, HZ1, true); // lớp mình + lớp bên cạnh phía cuối (nhìn qua tường thấp)
  const tile = pixTex(16, 16, (g) => { g.fillStyle = '#cfc2a0'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#b8ab8a'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); }, [2.5, 22]);
  const hall = new THREE.Mesh(new THREE.PlaneGeometry(AWX - HL0, HZ1 - HZ0), lam({ map: tile }));
  hall.rotation.x = -Math.PI / 2; hall.position.set((AWX + HL0) / 2, .01, (HZ0 + HZ1) / 2); G.add(hall);
  const out = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), lam(0x5f8a3c));
  out.rotation.x = -Math.PI / 2; out.position.y = -2.7; G.add(out); // sân trường bên dưới
  box(8, 9, 50, 0xd8c896, -40, 1.8, -8, G); box(8.6, .5, 51, 0x8a3b2a, -40, 6.5, -8, G); // dãy nhà đối diện bên kia sân
  for (let z = -30; z < 16; z += 3) for (const y of [0, 3]) box(.1, 1, 1.6, 0x3b5c7a, -35.95, y + .3, z, G);
  const wallC = 0xb9d3b0;
  box(2 * HX + .4, 5.5, .4, wallC, 0, 2.75, ZB, G); // tường bảng đen
  box(.4, 5.5, HZ1 - ZB, wallC, HX, 2.75, (ZB + HZ1) / 2, G); // tường phải
  for (const z of [-9, -4.5, 0]) box(.1, 1.8, 2.4, 0x9fd0ef, HX - .25, 2.8, z, G); // cửa sổ phải
  box(2 * HX, 1.1, .3, 0xe8d9a8, 0, .55, ZF, G); box(2 * HX, .08, .4, 0xc9b98a, 0, 1.12, ZF, G); // vách thấp sang lớp bên
  for (let x = -HX; x <= HX; x += .55) C.push({ x, z: ZF, r: .32 });
  // tường trái (giáp hành lang): thấp ở đoạn lớp mình + lớp bên phía cuối, cao ở đoạn sau bảng đen
  const segs = [ZB, ADOORS[0] - 1.3, ADOORS[0] + 1.3, ADOORS[1] - 1.3, ADOORS[1] + 1.3, HZ1];
  for (let k = 0; k < segs.length; k += 2) {
    const u = segs[k], v = segs[k + 1]; box(.3, 1.1, v - u, 0xe8d9a8, AWX, .55, (u + v) / 2, G); box(.4, .08, v - u, 0xc9b98a, AWX, 1.12, (u + v) / 2, G);
    for (let z = u + .3; z < v; z += .55) C.push({ x: AWX, z, r: .32 });
  }
  for (const dz of ADOORS) { for (const s of [-1, 1]) box(.35, 2.6, .25, 0x6b4a2b, AWX, 1.3, dz + s * 1.3, G); box(.35, .25, 2.85, 0x6b4a2b, AWX, 2.6, dz, G); }
  box(.4, 3.4, HZ0 - ZB, 0xe8d9a8, AWX, 1.7, (ZB + HZ0) / 2 - .2, G); // tường các lớp phía sau bảng đen
  // cửa + biển các lớp bên cạnh
  [[5, 0], [11, 1], [-17, 2], [-25, 3]].forEach(([z, i]) => {
    box(.2, 2.3, 1.8, 0x8a5a3a, AWX - .15, 1.15, z, G);
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 18; const t = new THREE.CanvasTexture(cv); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
    nbTex[i] = [cv.getContext('2d'), t]; const sg = plane(1.3, .38, t, AWX - .8, 2.75, z - 1.1, G); sg.material.side = THREE.DoubleSide; box(1.2, .04, .04, 0x555555, AWX - .6, 2.98, z - 1.1, G);
  });
  setNeighbors('11B');
  const deskStatic = (x, z) => { box(1.4, .1, .8, 0xa0703c, x, .75, z, G); box(.6, .5, .6, 0x7a4a22, x, .25, z + .8, G); };
  for (const x of [-6, -2, 2, 6]) for (const z of [4.5, 7, 9.5]) deskStatic(x, z); // lớp bên cạnh
  // lan can hành lang + đầu hành lang (cầu thang)
  box(.15, .9, HZ1 - HZ0, 0xe8e0c8, HL0 - .1, .45, (HZ0 + HZ1) / 2, G);
  for (let z = HZ0; z <= HZ1; z += 3) box(.18, 1, .18, 0xcfc2a0, HL0 - .1, .5, z, G);
  for (const z of [HZ0, HZ1]) { box(AWX - HL0 + .4, 3.4, .4, 0xcfc2a0, HLX, 1.7, z + (z < 0 ? -.2 : .2), G); box(2.2, 2.3, .1, 0x333333, HLX, 1.15, z + (z < 0 ? .05 : -.05), G);
    const sg = plane(2.4, .45, textTex('CẦU THANG', '#222', '#ffdf3a', 80, 14), HLX, 2.7, z + (z < 0 ? .1 : -.1), G); if (z > 0) sg.rotation.y = Math.PI; }
  for (const [z, k] of [[-5.5, 'nuoc'], [-21, 'tin'], [8, 'cay'], [-14, 'cay']]) { // đồ dọc hành lang
    if (k === 'nuoc') { box(.5, 1, .5, 0x2d6cdf, AWX - .5, .5, z, G); box(.35, .45, .35, 0x9fd0ef, AWX - .5, 1.25, z, G); }
    else if (k === 'tin') { box(.08, 1.2, 2, 0xc49a5a, AWX - .25, 1.9, z, G); for (const dz of [-.5, .4]) box(.04, .5, .6, 0xffffff, AWX - .3, 1.95, z + dz, G); }
    else { box(.5, .6, .5, 0x8a5a3a, HL0 + .45, .3, z, G); box(.7, .6, .7, 0x3f7a2f, HL0 + .45, .9, z, G); }
    C.push({ x: k === 'cay' ? HL0 + .45 : AWX - .5, z, r: .4 });
  }
  // bảng đen lớn
  box(11, 3.2, .1, 0x5a3a22, 0, 2.9, ZB + .22, G);
  const c = document.createElement('canvas'); c.width = 96; c.height = 32;
  boardCtx = c.getContext('2d');
  boardTex = new THREE.CanvasTexture(c); boardTex.magFilter = boardTex.minFilter = THREE.NearestFilter; boardTex.colorSpace = THREE.SRGBColorSpace;
  plane(10.4, 2.9, boardTex, 0, 2.9, ZB + .28, G);
  plane(12, .7, textTex('DẠY TỐT · HỌC TỐT', '#b3121b', '#ffdf3a', 160, 14), 0, 4.95, ZB + .22, G);
  ARENA.desks = [];
  const desk = (x, z) => { // mỗi bộ bàn ghế là một nhóm, bị người văng trúng thì đổ
    const g = new THREE.Group(); g.position.set(x, 0, z); G.add(g);
    box(1.4, .1, .8, 0xb07a44, 0, .75, 0, g);
    for (const [dx, dz] of [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]]) box(.08, .72, .08, 0x666666, dx, .36, dz, g);
    box(.6, .5, .6, 0x8a5a2a, 0, .25, .8, g);
    const col = { x, z: z + .2, r: .75 }; C.push(col); ARENA.desks.push({ g, col, down: false });
  };
  // lớp kín bàn: 4 dãy × 4 hàng, chừa lối đi giữa các dãy
  for (const x of [-6, -2, 2, 6]) for (const z of [-8, -5.8, -3.6, -1.4]) desk(x, z);
  for (const [x, z] of [[-6, -8], [2, -3.6], [6, -1.4]]) box(.5, .4, .25, pick([0x2d6cdf, 0xc8141d, 0x333333]), x + .3, 1, z, G); // cặp sách
  // bục giảng + bàn giáo viên
  box(14, .25, 2.2, 0x7a5232, 0, .12, ZB + 1.3, G);
  box(1.8, .8, .9, 0x6b4a2b, 5, .65, ZB + 1.1, G); box(.7, .9, .6, 0x6b4a2b, 5, .45, ZB + 1.9, G);
  C.push({ x: 5, z: ZB + 1.3, r: 1 }, { x: 4.2, z: ZB + 1.3, r: .7 });
  const clk = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .08, 12), lam(0xffffff));
  clk.rotation.x = Math.PI / 2; clk.position.set(-7.5, 4.2, ZB + .25); G.add(clk);
  box(.04, .3, .02, 0x111111, -7.5, 4.3, ZB + .3, G); box(.22, .04, .02, 0x111111, -7.4, 4.2, ZB + .3, G);
  box(2.4, 1.6, .06, 0xc49a5a, 7.6, 3, ZB + .23, G);
  for (const [dx, dy, col] of [[-.6, .3, 0xffffff], [.2, .35, 0xffee88], [.7, -.3, 0xaaddff], [-.3, -.35, 0xffffff]]) box(.5, .45, .02, col, 7.6 + dx, 3 + dy, ZB + .27, G);
  box(.6, 2.8, 1.6, 0x6b4a2b, HX - .4, 1.4, ZB + 2.2, G); C.push({ x: HX - .4, z: ZB + 2.2, r: .8 }); // tủ lớp
  box(.45, .6, .45, 0x2f8a3a, HX - .5, .3, ZF - .6, G); C.push({ x: HX - .5, z: ZF - .6, r: .4 });
}
function buildRoof() {
  const G = ROOF.group, C = ROOF.colliders;
  const conc = pixTex(16, 16, (g) => {
    g.fillStyle = '#8d8a84'; g.fillRect(0, 0, 16, 16);
    for (let i = 0; i < 40; i++) { g.fillStyle = Math.random() < .5 ? '#7f7c76' : '#9a978f'; g.fillRect(Math.random() * 16 | 0, Math.random() * 16 | 0, 1, 1); }
    g.fillStyle = '#6f6c66'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16);
  }, [22, 15]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), lam({ map: conc }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = -.6; G.add(floor);
  const below = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), lam(0x5f8a3c));
  below.rotation.x = -Math.PI / 2; below.position.y = -12; G.add(below);
  box(44, 12, 30, 0xd8c896, 0, -6.05, -.6, G); // thân toà nhà phía dưới
  // lan can thấp quanh mép
  box(45, 1.1, .4, 0x9a968e, 0, .55, -15.4, G);
  box(45, .5, .4, 0x9a968e, 0, .25, 14.6, G);
  for (const s2 of [-1, 1]) box(.4, 1.1, 30, 0x9a968e, s2 * 22.3, .55, -.6, G);
  // chòi cầu thang (quân phe mình chạy lên từ đây)
  box(3.4, 3.4, 3.4, 0xcfc2a0, -20.2, 1.7, -10.5, G); box(3.8, .2, 3.8, 0x8a3b2a, -20.2, 3.5, -10.5, G);
  box(.1, 2.2, 1.4, 0x333333, -18.45, 1.1, -9.6, G);
  C.push({ x: -20.2, z: -10.5, r: 2.1 });
  // bồn nước inox + giá
  const tank = new THREE.CylinderGeometry(.9, .9, 2.2, 12);
  for (const [x, z] of [[18.5, -12], [20.3, -8.5], [19.5, 9]]) {
    box(1.8, .6, 1.8, 0x555555, x, .3, z, G);
    const t = new THREE.Mesh(tank, lam(0xcfd6dc)); t.rotation.z = Math.PI / 2; t.position.set(x, 1.5, z); G.add(t);
    C.push({ x, z, r: 1.1 });
  }
  // cột ăng-ten, dây phơi, cờ Hắc Long, thùng gỗ
  box(.12, 7, .12, 0x777777, -12, 3.5, -15, G);
  for (const y of [4.5, 5.5, 6.5]) box(1.4 - (y - 4.5) * .35, .06, .06, 0x777777, -12, y, -15, G);
  const HG = ROOF.hlG = new THREE.Group(); G.add(HG); // đồ riêng sân thượng Hắc Long (ẩn khi đánh sân thượng GDTX)
  box(.08, 2.2, .08, 0x666666, 6, 1.1, -14.9, HG); box(.08, 2.2, .08, 0x666666, 12, 1.1, -14.9, HG);
  box(6, .03, .03, 0xdddddd, 9, 2.1, -14.9, HG);
  for (const [x, c] of [[7.2, 0xffffff], [8.6, 0x2d6cdf], [10.2, 0xffffff], [11.2, 0xc8141d]]) box(.7, .8, .03, c, x, 1.65, -14.9, HG);
  plane(9, 2.4, textTex('HẮC LONG', '#111', '#e8231d', 128, 30), -2, 2.6, -15.18, HG);
  const GG = ROOF.gdG = new THREE.Group(); GG.visible = false; G.add(GG); // sân thượng GDTX: sơn xịt, thùng phuy, cột cờ GDTX
  plane(9, 2.4, textTex('GDTX QUẬN', '#2a2a1e', '#d8cc40', 128, 30), -2, 2.6, -15.18, GG);
  for (const [x, z] of [[-6, -13], [7.5, -13.2], [-14, 11.5]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 1.2, 10), lam(0x6a3a22)); m.position.set(x, .6, z); GG.add(m); }
  for (let x = -21; x <= 21; x += 1.4) box(.08, 1, .08, 0x5a4a3a, x, 1.6, -15.4, GG);
  box(.14, 7, .14, 0x555555, 10, 3.5, -13.6, GG); ROOF.gdFlag = box(1.4, .9, .04, 0x8a8a2a, 10.75, 6.4, -13.6, GG);
  ROOF.winG = new THREE.Group(); G.add(ROOF.winG);
  for (const [x, z] of [[-19.5, 8], [-18.3, 9.2], [-19.6, 10.4]]) { box(1.1, 1, 1.1, 0x8a5a2a, x, .5, z, G); C.push({ x, z, r: .8 }); }
  // nhà cao tầng ở xa cho có cảm giác đang ở trên cao
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2, r = 60 + (i % 3) * 9, h = 8 + (i * 7 % 13);
    box(7, h, 7, [0xb8a890, 0x9a9aa8, 0xc8b8a0][i % 3], Math.cos(a) * r, -12 + h / 2, Math.sin(a) * r - 10, G);
  }
}
const OUTM = { wall: lam(0xd8d0c0), trim: lam(0x2a6a8a), sign: new THREE.MeshBasicMaterial({ color: 0xffffff }) };
function buildOut() {
  const G = OUTW.group, C = OUTW.colliders;
  const tile = pixTex(16, 16, (g) => { g.fillStyle = '#a7a39a'; g.fillRect(0, 0, 16, 16); for (let i = 0; i < 30; i++) { g.fillStyle = Math.random() < .5 ? '#9b978e' : '#b3afa5'; g.fillRect(Math.random() * 16 | 0, Math.random() * 16 | 0, 1, 1); } g.fillStyle = '#8f8b83'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); }, [20, 18]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(50, 36), lam({ map: tile })); floor.rotation.x = -Math.PI / 2; floor.position.z = -1; G.add(floor); OUTW.floorMat = floor.material;
  const road = new THREE.Mesh(new THREE.PlaneGeometry(120, 14), lam(0x3a3a3e)); road.rotation.x = -Math.PI / 2; road.position.set(0, -.01, 24); G.add(road);
  for (let x = -56; x < 60; x += 6) box(3, .02, .25, 0xe8e0b0, x, .01, 24, G);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), lam(0x5f8a3c)); grass.rotation.x = -Math.PI / 2; grass.position.y = -.03; G.add(grass);
  // nhà chính phía bắc: tường sơn theo trường, viền màu trường, biển tên
  const hb = box(50, 9, 6, OUTM.wall, 0, 4.5, -20, G);
  box(50.6, .5, 6.6, OUTM.trim, 0, 9.2, -20, G); box(50.2, .35, .3, OUTM.trim, 0, 3.1, -16.9, G);
  for (let x = -22.1; x <= 22.2; x += 3.4) for (const y of [1.8, 5.6]) { if (Math.abs(x) < 2 && y < 3) continue; box(1.8, 1.3, .1, 0x2a3440, x, y, -16.95, G); }
  box(3.2, 2.6, .12, 0x5a3a22, 0, 1.3, -16.95, G);
  plane(12, 1.6, null, 0, 7.6, -16.9, G).material = OUTM.sign;
  // hai dãy bên, tường rào + cổng phía nam
  for (const sx of [-1, 1]) { box(5, 7, 26, OUTM.wall, sx * 27.5, 3.5, -4, G); box(5.4, .4, 26.4, OUTM.trim, sx * 27.5, 7.2, -4, G);
    for (let z = -14; z <= 6; z += 3.4) box(.1, 1.3, 1.8, 0x2a3440, sx * 24.95, 2, z, G); }
  for (const sx of [-1, 1]) { box(21.5, 1.6, .35, OUTM.wall, sx * 14.25, .8, 16.6, G); for (let x = 4; x < 25; x += 1.2) box(.08, 2.4, .08, 0x444444, sx * x, 1.2, 16.6, G);
    box(1, 3.4, 1, OUTM.trim, sx * 3.4, 1.7, 16.6, G); C.push({ x: sx * 3.4, z: 16.6, r: .7 }); }
  // cột cờ, ghế đá, cây
  box(.14, 7, .14, 0x999999, -8, 3.5, -13, G); OUTW.flag = box(1.4, .9, .04, 0xc8141d, -7.3, 6.4, -13, G); C.push({ x: -8, z: -13, r: .35 });
  for (const sx of [-1, 1]) for (let x = 3.95; x < 24.6; x += .9) C.push({ x: sx * x, z: 16.6, r: .55 }); // tường rào chắn người
  buildStages(G);
  for (const [x, z] of [[-14, 3], [14, 3], [-14, -7], [14, -7]]) { box(2, .45, .7, 0x8a8a8a, x, .4, z, G); C.push({ x: x - .6, z, r: .5 }, { x: x + .6, z, r: .5 }); }
  for (const [x, z] of [[-22, 12], [22, 12], [-22, -12], [22, -12]]) { box(.5, 2.4, .5, 0x6a4a2a, x, 1.2, z, G); box(2.6, 2.2, 2.6, 0x2f7a35, x, 3.2, z, G); C.push({ x, z, r: .6 }); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = 70 + (i % 3) * 8, h = 7 + (i * 5 % 11); box(7, h, 7, [0xb8a890, 0x9a9aa8, 0xc8b8a0][i % 3], Math.cos(a) * r, h / 2, Math.sin(a) * r, G); }
}
function buildStages(G) { // mỗi màn một bối cảnh: cổng sắt · sân cờ · hành lang cột · sân bóng
  const S = OUTW.stg = [null], K = OUTW.stgCol = [[]];
  const mk = () => { const g = new THREE.Group(); g.visible = false; G.add(g); S.push(g); K.push([]); return g; };
  // màn 1: hai cánh cổng sắt (đổ được), vòm biển tên, chốt bảo vệ, xe máy đỗ ngoài đường
  let g = mk(); OUTW.gateMat = lam(0x3d4f60); OUTW.gateL = [];
  for (const sx of [-1, 1]) { const L = new THREE.Group(); L.position.set(sx * 3, 0, 16.6); g.add(L); OUTW.gateL.push(L);
    for (let i = 0; i < 6; i++) { box(.1, 2.7, .1, OUTW.gateMat, -sx * (.25 + i * .5), 1.35, 0, L); box(.12, .3, .12, OUTW.gateMat, -sx * (.25 + i * .5), 2.85, 0, L); }
    for (const y of [.35, 1.4, 2.45]) box(3, .14, .1, OUTW.gateMat, -sx * 1.5, y, 0, L); }
  box(7.8, .45, .45, OUTM.trim, 0, 3.6, 16.6, g); plane(6, .8, null, 0, 4.25, 16.62, g).material = OUTM.sign;
  box(2.2, 2.4, 2.2, 0xd8d4c4, -16, 1.2, 14.4, g); box(2.6, .25, 2.6, 0x2a6a8a, -16, 2.5, 14.4, g); box(1.6, .8, .1, 0x7fa6c4, -16, 1.6, 15.52, g); K[1].push({ x: -16, z: 14.4, r: 1.4 });
  for (const [x, z, r, c] of [[-9, 29.5, .3, 0xb8141d], [-7.6, 29.7, -.2, 0x2a2a2a], [8.5, 29.4, .2, 0x2d6cdf], [12, 29.8, -.3, 0xd8d8d8]]) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = Math.PI / 2 + r; g.add(b);
    box(1.6, .45, .4, c, 0, .55, 0, b); box(.45, .45, .2, 0x222222, .72, .25, 0, b); box(.45, .45, .2, 0x222222, -.72, .25, 0, b); box(.12, .55, .6, 0x888888, .65, .95, 0, b); box(.6, .14, .42, 0x111111, -.2, .82, 0, b); }
  // màn 2: bồn hoa, cột bóng rổ
  g = mk();
  for (const sx of [-1, 1]) { box(2.6, .5, 2.6, 0x9a8a7a, sx * 7, .25, 7, g); box(2.2, .35, 2.2, 0x3a7a2a, sx * 7, .6, 7, g);
    for (const [dx, dz, c] of [[-.6, -.5, 0xe84a6a], [.5, .4, 0xffd23a], [.4, -.6, 0xffffff], [-.5, .5, 0xe8823a]]) box(.3, .3, .3, c, sx * 7 + dx, .9, 7 + dz, g);
    K[2].push({ x: sx * 7, z: 7, r: 1.5 });
    box(.18, 3.6, .18, 0x555555, sx * 23.6, 1.8, -1, g); box(.12, 1.1, 1.8, 0xf0f0f0, sx * 23.4, 3.6, -1, g); box(.7, .06, .7, 0xe8732a, sx * 17.9, 3.2, -1, g); K[2].push({ x: sx * 18.6, z: -1, r: .35 }); }
  // màn 3: hành lang cột trước nhà chính + chân cầu thang
  g = mk();
  for (const sx of [-1, 1]) for (let z = -12; z <= 1.5; z += 3.4) { box(.7, 3.4, .7, 0xe0d8c4, sx * 6, 1.7, z, g); box(.9, .25, .9, 0xa89e86, sx * 6, 3.45, z, g); K[3].push({ x: sx * 6, z, r: .5 }); }
  box(12.6, .06, 16, 0x9a9282, 0, .02, -5.3, g);
  for (let i = 0; i < 5; i++) box(7 - i * .3, .32 + i * .32, .7, 0xb8b0a0, 0, (.32 + i * .32) / 2, -13.6 - i * .7, g);
  for (const sx of [-1, 1]) box(.25, 2.4, 3.8, 0x8a8272, sx * 3.7, 1.2, -15.3, g);
  // màn 4: sân bóng – khung thành, vạch vôi
  g = mk();
  const ln = (w, d, x, z) => box(w, .03, d, 0xf4f4f0, x, .025, z, g);
  ln(22.4, .14, 0, -11.2); ln(22.4, .14, 0, 3.2); ln(.14, 14.4, -11.2, -4); ln(.14, 14.4, 11.2, -4); ln(.14, 14.4, 0, -4);
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; box(.5, .03, .14, 0xf4f4f0, Math.cos(a) * 3, .025, -4 + Math.sin(a) * 3, g).rotation.y = -a + Math.PI / 2; }
  for (const sx of [-1, 1]) { box(.15, 2.2, .15, 0xffffff, sx * 11.8, 1.1, -6, g); box(.15, 2.2, .15, 0xffffff, sx * 11.8, 1.1, -2, g); box(.15, .15, 4.15, 0xffffff, sx * 11.8, 2.2, -4, g);
    box(.06, 2.1, 4, 0xdddddd, sx * 12.6, 1.05, -4, g).material.transparent = true; }
  buildGdx(G);
  // cột cờ Hắc Long (dựng lúc trùm cúi đầu) + nhóm đồ cảnh phim / sự kiện
  OUTW.hlPole = new THREE.Group(); OUTW.hlPole.visible = false; G.add(OUTW.hlPole);
  box(.14, 7, .14, 0x333333, -5.5, 3.5, -13, OUTW.hlPole); OUTW.hlFlag = plane(1.8, 1.1, textTex('HẮC LONG', '#111', '#e8231d', 96, 40), -4.55, 1, -12.98, OUTW.hlPole); OUTW.hlFlag.material.side = THREE.DoubleSide;
  OUTW.evG = new THREE.Group(); G.add(OUTW.evG);
}
function buildGdx(G) { // trận GDTX: đồ riêng 4 màn dưới đất (màn 5 là sân thượng)
  const S = OUTW.gdx = [], K = OUTW.gdxCol = [];
  const mk = () => { const g = new THREE.Group(); g.visible = false; G.add(g); S.push(g); K.push([]); return g; };
  const row = (k, x0, x1, z, r = .5) => { for (let x = x0; x <= x1 + .01; x += r * 1.6) K[k].push({ x, z, r }); };
  // màn 1 đường tàu: đống tà vẹt làm tuyến 2, cột tín hiệu, ụ đá, biển cấm
  let g = mk();
  for (const sx of [-1, 1]) { for (let l = 0; l < 3; l++) box(7, .24, .5, l % 2 ? 0x5a4030 : 0x6a4a34, sx * 6.5, .12 + l * .24, -5.8 + (l === 1 ? .1 : 0), g); row(0, sx > 0 ? 3.2 : -9.8, sx > 0 ? 9.8 : -3.2, -5.8, .45); }
  box(.2, 4, .2, 0x444444, -15, 2, -7, g); box(.5, 1.2, .3, 0x222222, -15, 3.8, -7, g); box(.25, .25, .05, 0xff3a2a, -15, 4.1, -6.83, g); box(.25, .25, .05, 0x3aff5a, -15, 3.6, -6.83, g); K[0].push({ x: -15, z: -7, r: .4 });
  for (const [x, z] of [[9.5, 7.5], [-9, 7.8]]) { for (let i = 0; i < 7; i++) box(.7, .5, .6, 0x7a7670, x + Math.cos(i * 1.9) * .7, .25 + (i > 4 ? .45 : 0), z + Math.sin(i * 1.9) * .5, g); K[0].push({ x, z, r: 1.1 }); }
  box(.12, 2.2, .12, 0x555555, 6, 1.1, -7.6, g); plane(2.8, .8, textTex('ĐẤT GDTX – CẤM VÀO', '#c8141d', '#fff', 128, 24), 6, 2.4, -7.55, g);
  // màn 2 gầm cầu: mặt cầu trên cao, trụ bê tông, đèn vàng, rào tôn chắn lối (phá được ở giữa)
  g = mk();
  box(58, 1.2, 8, 0x8a8a86, 0, 8.6, -10, g); box(58, .4, .4, 0x6a6a66, 0, 7.9, -6.1, g);
  for (const sx of [-1, 1]) { box(2.4, 8, 2.4, 0x9a9a96, sx * 10, 4, -10, g); K[1].push({ x: sx * 10, z: -10, r: 1.5 }); }
  for (const [x, z] of [[-5, -8], [5, -8], [0, -12.5]]) { box(.6, .25, .6, new THREE.MeshBasicMaterial({ color: 0xffd060 }), x, 7.85, z, g);
    const m = new THREE.Mesh(new THREE.CircleGeometry(2.4, 18), new THREE.MeshBasicMaterial({ color: 0xffd070, transparent: true, opacity: .16 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .04, z); g.add(m); }
  for (const sx of [-1, 1]) { for (let x = 6.3; x < 24; x += 1.1) box(1.05, 2.4, .12, (x * 10 | 0) % 2 ? 0x8a8e94 : 0x6e747a, sx * x, 1.2, -4, g); row(1, sx > 0 ? 6.3 : -23.8, sx > 0 ? 23.8 : -6.3, -4, .5); }
  OUTW.barL = [];
  for (const sx of [-1, 1]) { const L = new THREE.Group(); L.position.set(sx * 5.7, 0, -4); g.add(L); OUTW.barL.push(L);
    for (let i = 0; i < 12; i++) box(.46, 2.5, .1, i % 2 ? 0x9a9ea4 : 0x7a8088, -sx * (.25 + i * .46), 1.25, 0, L);
    for (const y of [.4, 2.1]) box(5.6, .12, .14, 0x5a5048, -sx * 2.8, y, 0, L); }
  // màn 3 sân trung tâm: xe cháy, thùng phuy đốt lửa, bảng sơn xịt
  g = mk(); OUTW.fires = [];
  box(4, 1, 2, 0x2a2624, -14, .7, -9, g); box(2.2, .8, 1.8, 0x1e1a18, -14.3, 1.6, -9, g); for (const dx of [-1.3, 1.3]) for (const dz of [-1, 1]) box(.6, .6, .2, 0x111111, -14 + dx, .3, -9 + dz, g);
  K[2].push({ x: -15.4, z: -9, r: 1.1 }, { x: -14, z: -9, r: 1.1 }, { x: -12.6, z: -9, r: 1.1 });
  for (const [x, z] of [[15, -3], [-5, 10.5], [6, -13]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 1.1, 10), lam(0x5a3a22)); m.position.set(x, .55, z); g.add(m);
    const f = new THREE.Mesh(new THREE.ConeGeometry(.38, .9, 7), new THREE.MeshBasicMaterial({ color: 0xff8a2a })); f.position.set(x, 1.5, z); g.add(f); OUTW.fires.push(f); K[2].push({ x, z, r: .6 }); }
  for (const [x, t] of [[-24.9, 'GDTX KHÔNG LUẬT'], [24.9, 'ĐỪNG LẠI GẦN']]) { const p = plane(5, 1.2, textTex(t, '#3a3a32', '#d8d040', 128, 24), x, 2.4, -2, g); p.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; }
  // màn 4 hành lang: sơn xịt trên tường lớp
  g = mk();
  for (const [x, z, t] of [[-6.74, -9.5, 'CHÓ ĐIÊN'], [6.74, -4.5, 'GDTX'], [-6.74, 2.5, 'CẤM VÀO']]) { const p = plane(1.8, .7, textTex(t, '#2a2a22', '#e8432a', 96, 24), x, 1.5, z, g); p.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; }
}
const OUT_THEME = { 'THPT Bến Sông': 'bs', 'THPT Kỹ Thuật': 'kt', 'THPT Thiết Lĩnh': 'tl', 'Trường nghề Cầu Sắt': 'cs', 'Trung tâm GDTX Quận': 'gd' };
// ---------- Bản đồ trận trong sân (bản 104): 5 map rộng, mỗi map 3 đoạn liền mạch; quy mô trận mở 1–2–3 đoạn ----------
// mỗi map dựng theo toạ độ riêng rồi đặt khớp vào chỗ khu đó trong sân (code đặt quân cũ vẫn dùng được)
const FLD_SEG = 22; // bề rộng một đoạn
function buildField() {
  const G = FIELD.group;
  const T = (k, name, axis, segs, sky) => { const g = new THREE.Group(); g.visible = false; G.add(g); return FIELD.themes[k] = { k, name, g, axis, segs, col: [], props: [], crowd: [], seams: [null, null], segN: [], sky }; };
  const xSegs = (z0, z1) => [[-33, -11, z0, z1], [-11, 11, z0, z1], [11, 33, z0, z1]];
  const C = (t, x, z, r) => t.col.push({ x, z, r }); // vật cố định
  const P = (t, mk, x, z, r, ry = 0) => { const g = new THREE.Group(); mk(g); g.rotation.y = ry; G.add(g); g.visible = false; t.props.push({ g, lx: x, lz: z, col: { x, z, r }, down: false }); }; // vật đổ được
  const floor = (t, w, d, x, z, c, y = .02) => box(w, .04, d, c, x, y, z, t.g);
  const line = (t, w, d, x, z) => box(w, .05, d, 0xf2f2f2, x, .045, z, t.g);
  const wallN = (t, x0, x1, z, h, c, win) => { box(x1 - x0, h, .6, c, (x0 + x1) / 2, h / 2, z - .3, t.g); if (win) for (let x = x0 + 2; x < x1 - 1; x += 3.2) for (let y = 1.6; y < h - .6; y += 2.2) box(1.4, 1, .1, 0x34506a, x, y, z + .02, t.g); };
  const curbS = (t, x0, x1, z, c = 0x8a8a8a) => box(x1 - x0, .35, .4, c, (x0 + x1) / 2, .17, z + .2, t.g);
  const endW = (t, x, z0, z1, h, c) => box(.6, h, z1 - z0, c, x, h / 2, (z0 + z1) / 2, t.g);
  const crowdN = (t, x0, x1, z, face = 0) => { for (let x = x0 + 1.5; x < x1 - 1; x += 3.1) t.crowd.push([x, z, face]); };
  // ---- đồ vật đổ được ----
  const table = (g) => { box(1.6, .08, .9, 0xc9a56b, 0, .75, 0, g); for (const [a, b] of [[-.7, -.35], [.7, -.35], [-.7, .35], [.7, .35]]) box(.07, .75, .07, 0x6a5038, a, .37, b, g); };
  const chairs = (g) => { for (let i = 0; i < 4; i++) box(.5, .08, .5, [0xd83a3a, 0x3a7ad8, 0xe8c03a][i % 3], 0, .45 + i * .14, 0, g); box(.06, .45, .06, 0x555555, -.2, .22, -.2, g); box(.06, .45, .06, 0x555555, .2, .22, .2, g); };
  const bin = (g) => { box(.7, .9, .7, 0x2a6a3a, 0, .45, 0, g); box(.76, .08, .76, 0x1e4a2a, 0, .92, 0, g); };
  const crate = (g) => { box(1, 1, 1, 0x8a6a3a, 0, .5, 0, g); box(1.04, .12, 1.04, 0x5a4022, 0, .8, 0, g); };
  const bench = (g) => { box(1.8, .12, .5, 0x9a9a92, 0, .45, 0, g); box(.2, .45, .4, 0x7a7a72, -.7, .22, 0, g); box(.2, .45, .4, 0x7a7a72, .7, .22, 0, g); };
  const bike = (g) => { box(1.5, .06, .08, 0x2a5aa0, 0, .7, 0, g); for (const x of [-.6, .6]) box(.06, .6, .6, 0x222222, x, .32, 0, g); box(.4, .06, .2, 0x111111, -.2, .9, 0, g); };
  const moto = (g) => { box(1.7, .5, .45, [0xb02a2a, 0x2a2a2a, 0x2a6ab0][Math.random() * 3 | 0], 0, .55, 0, g); for (const x of [-.65, .65]) box(.1, .55, .55, 0x111111, x, .3, 0, g); box(.6, .14, .36, 0x111111, -.15, .86, 0, g); };
  const cart = (g) => { box(1.4, .7, .8, 0xd8d0b0, 0, .65, 0, g); for (const x of [-.5, .5]) box(.1, .3, .3, 0x222222, x, .15, .42, g); box(1.5, .06, .9, 0x2a7ad0, 0, 1.4, 0, g); box(.05, .7, .05, 0x888888, -.7, 1.05, 0, g); };
  const tire = (g) => { for (let i = 0; i < 3; i++) box(.9, .28, .9, 0x1a1a1a, 0, .14 + i * .28, 0, g); };
  const ball = (g) => { box(.9, .8, .6, 0x6a4a2a, 0, .4, 0, g); for (let i = 0; i < 3; i++) box(.24, .24, .24, 0xe86a1a, -.25 + i * .25, .92, 0, g); };
  // ---- 1. GIỮA SÂN + CỔNG (đặt cố định ở toạ độ sân; các đoạn xếp theo trục z) ----
  { const t = T('yard', 'GIỮA SÂN', 'z', [[-22, 22, -16, 2], [-22, 22, 2, 19.4], [-22, 22, 19.4, 31]], 0x9cc3e0);
    floor(t, 120, 90, 0, 8, 0x7a6a58, 0); floor(t, 44, 35.4, 0, 1.7, 0xb8644a); for (let z = -15; z < 19; z += 2.4) box(44, .045, .06, 0x9a5040, 0, .04, z, t.g);
    floor(t, 44, 11.6, 0, 25.2, 0x3a3a3e); for (let x = -20; x < 22; x += 4) box(2, .05, .18, 0xf2f2f2, x, .05, 25.2, t.g); floor(t, 44, 1.6, 0, 20.4, 0x9a9a92); floor(t, 44, 1.4, 0, 30.3, 0x9a9a92);
    wallN(t, -26, 26, -16, 9, 0xd8c8a0, 1); box(52, .5, 1.6, 0xb8a880, 0, 3.2, -15.2, t.g); box(52, .5, 1.6, 0xb8a880, 0, 6.2, -15.2, t.g);
    endW(t, -22.3, -16, 19.4, 4, 0xd8c8a0); endW(t, 22.3, -16, 19.4, 4, 0xd8c8a0); endW(t, -22.3, 19.4, 31, 1.2, 0x8a8a8a); endW(t, 22.3, 19.4, 31, 1.2, 0x8a8a8a);
    box(.25, 9, .25, 0xdddddd, 0, 4.5, -9, t.g); box(2.4, 1.5, .05, 0xd02020, 1.2, 8, -9, t.g); box(2.6, .5, 2.6, 0x9a9a92, 0, .25, -9, t.g); C(t, 0, -9, 1.5);
    box(1.4, 3.5, 1.4, 0x5a3a22, -15, 1.75, -9, t.g); box(6, 3, 6, 0x2f7a35, -15, 5, -9, t.g); box(4.4, .6, 4.4, 0x8a8a7a, -15, .3, -9, t.g); C(t, -15, -9, 2.4);
    box(1.4, 3.5, 1.4, 0x5a3a22, 15, 1.75, -9, t.g); box(6, 3, 6, 0x2f7a35, 15, 5, -9, t.g); box(4.4, .6, 4.4, 0x8a8a7a, 15, .3, -9, t.g); C(t, 15, -9, 2.4);
    box(1.2, 1, 1.2, 0x8a2a1a, 8, 1, -13, t.g); C(t, 8, -13, .9);
    for (const x of [-7, 7]) P(t, bench, x, -3.5, .8); for (const x of [-17, 17]) P(t, bench, x, 8, .8, Math.PI / 2); P(t, bin, -10, 14, .5); P(t, bin, 10, 14, .5);
    for (const x of [-15, -10, 10, 15]) P(t, bench, x, 1, .8);
    // cổng + hàng rào giữa sân và đường (cổng mở ở giữa)
    for (const s of [-1, 1]) { box(1, 3.4, 1, 0x8a8a8a, s * 4.6, 1.7, 19.4, t.g); C(t, s * 4.6, 19.4, .7); box(17.6, 1.4, .3, 0x6a6a6a, s * 13.4, .7, 19.4, t.g); for (let x = 5.6; x < 22; x += 1) C(t, s * x, 19.4, .5); }
    box(10.2, .6, 1, 0x7a2020, 0, 3.6, 19.4, t.g); plane(8, .6, textTex('THPT HẮC LONG', '#7a2020', '#ffdf3a', 128, 20), 0, 3.6, 19.95, t.g);
    for (const x of [-18, -6, 6, 18]) P(t, moto, x, 28.6, .9);
    crowdN(t, -21, 21, -15.2); crowdN(t, -21, -6, 18.6, Math.PI); crowdN(t, 6, 21, 18.6, Math.PI);
    t.mkSeam = [(g) => { for (let x = -21; x < 22; x += 1.6) box(.5, .45 + (x * 7 % 3) * .14, .5, [0xd83a3a, 0x3a7ad8][(x + 21) / 1.6 & 1], x, .3, 2, g); box(44, .1, .1, 0xffdf3a, 0, .9, 2, g); },
      (g) => { for (const s of [-1, 1]) box(4.2, 2.6, .2, 0x4a4a4a, s * 2.2, 1.3, 19.4, g); }]; }
  // ---- 2. PHỐ TRƯỚC CỔNG (đường hai làn, vỉa hè, quán nước) ----
  { const t = T('street', 'PHỐ TRƯỚC CỔNG', 'x', xSegs(-6, 6), 0x9cc3e0);
    floor(t, 140, 80, 0, 0, 0x6a6a62, 0); floor(t, 66, 7, 0, 0, 0x3a3a3e); for (let x = -32; x < 33; x += 4) box(2, .05, .18, 0xf2f2f2, x, .05, 0, t.g); floor(t, 66, 2.6, 0, -4.8, 0x9a9a92); floor(t, 66, 2.6, 0, 4.8, 0x9a9a92);
    wallN(t, -40, 40, -6.3, 2.4, 0xd8c8a0); for (let x = -38; x < 40; x += 2.5) box(.12, 1.2, .12, 0x333333, x, 3, -6.5, t.g); box(9, 3.6, .8, 0x7a2020, 0, 1.8, -6.7, t.g); plane(7, .6, textTex('THPT HẮC LONG', '#7a2020', '#ffdf3a', 128, 20), 0, 3, -6.25, t.g);
    endW(t, -33.3, -6, 6, 3, 0x9a8a70); endW(t, 33.3, -6, 6, 3, 0x9a8a70); curbS(t, -33, 33, 6);
    // quán nước (đoạn trái), trước cổng (giữa), ngã tư xe máy (phải)
    box(8, .1, 3, 0x2a7ad0, -24, 2.4, 4.6, t.g); for (const x of [-27.8, -20.2]) { box(.1, 2.4, .1, 0x888888, x, 1.2, 5.8, t.g); C(t, x, 5.8, .3); }
    for (const [x, z] of [[-27, 3.6], [-24, 4.4], [-21, 3.4], [-29, -3.6], [-19, -4.4]]) P(t, chairs, x, z, .5);
    P(t, cart, -14, 4.6, .9); P(t, cart, 15, -4.6, .9); for (const x of [18, 20.2, 22.4, 24.6, 27, 29.4]) P(t, moto, x, 4.4, .9, Math.PI / 2 * .2);
    box(.2, 4.5, .2, 0x555555, 13, 2.25, -5.2, t.g); box(.6, 1.5, .4, 0x222222, 13, 3.8, -5, t.g); C(t, 13, -5.2, .4);
    crowdN(t, -32, 32, -5.4); t.mkSeam = [(g) => { box(.6, 1, 12, 0xe8501a, 0, .5, 0, g); for (let z = -5; z <= 5; z += 2.5) box(.2, 1.4, .2, 0xffffff, 0, .7, z, g); }, (g) => { box(3, 1.4, 1.4, 0x7a6a4a, 0, .9, -2, g); box(3, 1.4, 1.4, 0x5a6a7a, 0, .9, 2.4, g); box(.6, 1, 12, 0xe8501a, -1.8, .5, 0, g); }]; }
  // ---- 3. CĂNG TIN + SÂN SAU + NHÀ ĐA NĂNG ----
  { const t = T('canteen', 'CĂNG TIN', 'x', xSegs(-8, 8), 0xc8c0b0);
    floor(t, 140, 80, 0, 0, 0x7a7262, 0); floor(t, 22, 16, -22, 0, 0x8a8070); floor(t, 22, 16, 0, 0, 0xd8d0c0); for (let x = -10; x < 11; x += 2) box(.05, .05, 16, 0xb8b0a0, x, .045, 0, t.g); floor(t, 22, 16, 22, 0, 0xb08050);
    wallN(t, -36, 36, -8, 5, 0xe0d4b8, 1); endW(t, -33.3, -8, 8, 3.5, 0xe0d4b8); endW(t, 33.3, -8, 8, 3.5, 0xe0d4b8); curbS(t, -33, 33, 8, 0xa09080);
    // sân sau: cây, ghế đá, thùng rác, xe rác
    for (const x of [-29, -15]) { box(1, 3, 1, 0x5a3a22, x, 1.5, -5.5, t.g); box(4.4, 2.6, 4.4, 0x2f7a35, x, 4, -5.5, t.g); C(t, x, -5.5, 1); }
    for (const [x, z] of [[-26, 1], [-18, 3], [-22, -2]]) P(t, bench, x, z, .8); P(t, bin, -31, 5, .5); P(t, bin, -13, 5, .5); P(t, crate, -24, 6, .75);
    // căng tin: quầy dài phía bắc, bếp, dãy bàn (lối giữa ≥ 2,4 m)
    box(16, 1.1, 1.2, 0xb04a2a, 0, .55, -6.4, t.g); box(16.2, .1, 1.4, 0xe0e0e0, 0, 1.12, -6.4, t.g); for (let x = -7.5; x <= 7.6; x += 1.5) C(t, x, -6.4, .75);
    plane(6, 1, textTex('CĂNG TIN', '#b04a2a', '#fff', 128, 24), 0, 3.6, -7.65, t.g); for (const x of [-4, 0, 4]) box(1.4, .6, .8, 0x9a9a9a, x, 1.45, -6.6, t.g);
    for (const x of [-7, -2.5, 2.5, 7]) for (const z of [-1.5, 3.2]) P(t, table, x, z, .9);
    // nhà đa năng: sân khấu thấp phía bắc, ghế xếp
    box(14, .6, 4, 0x6a3a2a, 22, .3, -6, t.g); box(14, 3.4, .2, 0x8a1a2a, 22, 2.3, -7.7, t.g); for (let x = 15.5; x <= 28.6; x += 1.3) C(t, x, -5.6, .8);
    for (const x of [16, 19, 22, 25, 28]) for (const z of [1, 4.5]) P(t, chairs, x, z, .5);
    crowdN(t, -32, -12, -7.2); crowdN(t, 12, 32, -3.2); t.crowd.push([-9.5, 6.8, Math.PI], [9.5, 6.8, Math.PI]);
    t.mkSeam = [(g) => { box(.3, 3, 16, 0x8a8a8a, 0, 1.5, 0, g); for (let z = -7; z < 8; z += .5) box(.32, .06, .1, 0x6a6a6a, .01, 2.8, z, g); }, (g) => { for (let z = -7; z < 8; z += 1.1) { const q = new THREE.Group(); q.position.z = z; g.add(q); chairs(q); } }]; }
  // ---- 4. KHU THỂ THAO: SÂN BÓNG RỔ + SÂN BÓNG + NHÀ THỂ CHẤT ----
  { const t = T('sport', 'KHU THỂ THAO', 'x', xSegs(-8, 8), 0xa8d4f0);
    floor(t, 140, 80, 0, 0, 0x6a8a4a, 0); floor(t, 22, 16, -22, 0, 0xc06a3a); floor(t, 22, 16, 0, 0, 0x4a9a3a); floor(t, 22, 16, 22, 0, 0xc8a070);
    line(t, .12, 16, 0, 0); for (let a = 0; a < 24; a++) { const q = a / 24 * Math.PI * 2; box(.5, .05, .12, 0xf2f2f2, Math.cos(q) * 2.6, .045, Math.sin(q) * 2.6, t.g).rotation.y = -q; } line(t, 22, .12, 0, -7.6); line(t, 22, .12, 0, 7.6); line(t, 22, .12, -22, -7.6); line(t, 22, .12, -22, 7.6);
    for (const s of [-1, 1]) { const x = s * 9.6; box(.15, 2.2, .15, 0xffffff, x, 1.1, -2, t.g); box(.15, 2.2, .15, 0xffffff, x, 1.1, 2, t.g); box(.15, .15, 4.1, 0xffffff, x, 2.2, 0, t.g); C(t, x, -2, .35); C(t, x, 2, .35); }
    for (const s of [-1, 1]) { const x = -22 + s * 9.5; box(.25, 3, .25, 0x555555, x, 1.5, 0, t.g); box(.1, 1.2, 1.8, 0xffffff, x - s * .3, 3.2, 0, t.g); C(t, x, 0, .5); }
    // khán đài phía bắc (bậc dâng ra xa máy quay)
    for (let i = 0; i < 4; i++) box(22, .5, 1.2, [0x8a8a8a, 0x2a6adf, 0x8a8a8a, 0x2a6adf][i], 0, .25 + i * .5, -8.6 - i * 1.2, t.g);
    wallN(t, -36, 36, -13.4, 4, 0x9aa0a8); endW(t, -33.3, -8, 8, 2.2, 0x8a9098); curbS(t, -33, 33, 8, 0x7a8a6a); wallN(t, 11, 36, -8, 6, 0xd8d0c0, 1);
    // nhà thể chất: sàn gỗ, thảm, xà đơn, giá bóng
    for (const [x, z] of [[17, -2], [27, 3]]) box(3, .08, 2, 0x2a5aa0, x, .06, z, t.g); for (const x of [20, 24]) { box(.12, 2.6, .12, 0x888888, x, 1.3, -5.5, t.g); box(.12, 2.6, .12, 0x888888, x + 1.8, 1.3, -5.5, t.g); box(1.9, .08, .08, 0xbbbbbb, x + .9, 2.5, -5.5, t.g); C(t, x, -5.5, .3); C(t, x + 1.8, -5.5, .3); }
    P(t, ball, 30, -5, .7); P(t, ball, 14, 4, .7); P(t, crate, 31, 5, .75); endW(t, 33.3, -8, 8, 4, 0xd8d0c0);
    P(t, bin, -12.5, 6.5, .5); P(t, ball, -31, -6, .7); P(t, tire, -30, 5, .6);
    t.crowd.push(...[-8, -5, -2, 1, 4, 7].map((x) => [x, -7.4, 0])); crowdN(t, -32, -12, -7.4); crowdN(t, 12, 32, -7.4);
    t.mkSeam = [(g) => { for (let z = -7.5; z < 8; z += 1) box(.08, 2.6, .08, 0x5a6a5a, 0, 1.3, z, g); box(.05, 2.4, 16, 0x7a8a7a, 0, 1.3, 0, g); }, (g) => { box(.4, 4, 16, 0xd8d0c0, 0, 2, 0, g); box(.45, 2.6, 3, 0x6a4a2a, 0, 1.3, 0, g); }]; }
  // ---- 5. HẺM SAU + NGÃ RẼ + NHÀ XE ----
  { const t = T('alley', 'HẺM SAU', 'x', xSegs(-7, 7), 0x8a96a6);
    floor(t, 140, 80, 0, 0, 0x4a4a46, 0); floor(t, 44, 14, -11, 0, 0x5a5650); floor(t, 22, 14, 22, 0, 0x7a7a76); for (let x = 12; x < 33; x += 2.4) box(.08, .05, 14, 0xe8e8e8, x, .045, 0, t.g);
    wallN(t, -36, 36, -7, 6, 0x8a7a6a, 1); endW(t, -33.3, -7, 7, 3, 0x7a6a5a); endW(t, 33.3, -7, 7, 3, 0x7a6a5a); box(44, .9, .5, 0x6a5a4a, -11, .45, 7.25, t.g); box(22, .5, .4, 0x8a8a8a, 22, .25, 7.2, t.g);
    for (let x = -31; x < 10; x += 5) plane(2.4, 1, textTex(pick(['QUẬY', 'CẤM VÀO', 'HẮC LONG', 'X', 'BĂNG QUẬY']), '#5a5650', pick(['#e8501a', '#ffdf3a', '#3ad8a0']), 96, 24), x, 1.6, -6.68, t.g);
    // hẻm: thùng rác, ống cống, đống lốp sát hai bên (lối giữa ≥ 3 m)
    for (const [x, z] of [[-30, -5.5], [-24, 5.4], [-19, -5.6], [-12, 5.4], [-6, -5.5], [3, 5.4]]) P(t, bin, x, z, .5);
    for (const [x, z] of [[-27, 5.2], [-15, -5.3], [-2, -5.4], [7, -5]]) P(t, tire, x, z, .6); for (const x of [-21, -9]) { box(1.2, 1.2, 2.2, 0x9a9a9a, x, .6, -5.6, t.g); C(t, x, -5.4, .8); }
    box(1.4, 2.4, 1.4, 0x3a5a3a, 1, 1.2, -5.8, t.g); C(t, 1, -5.6, 1);
    // nhà xe: cột thưa, dãy xe máy/xe đạp
    for (const x of [13, 22, 31]) { box(.4, 3.2, .4, 0x9a9a9a, x, 1.6, -6.4, t.g); C(t, x, -6.4, .4); } box(22, .2, 1.6, 0x5a6a7a, 22, 3.3, -6.2, t.g);
    for (let x = 13.5; x < 31; x += 2.2) P(t, (x * 10 | 0) % 2 ? moto : bike, x, -4.2, .8, Math.PI / 2);
    for (let x = 14.5; x < 31; x += 2.6) P(t, (x * 10 | 0) % 2 ? bike : moto, x, 4.4, .8, Math.PI / 2);
    crowdN(t, -32, -12, -6); crowdN(t, -10, 10, -6.2); t.crowd.push([28, 0, -Math.PI / 2]);
    t.mkSeam = [(g) => { box(1.6, 1.4, 1.6, 0x2a6a3a, 0, .7, -2, g); box(1.4, 1.1, 1.4, 0x8a6a3a, 0, .55, 0, g); box(1.6, 1.4, 1.6, 0x2a6a3a, 0, .7, 2.2, g); box(.2, 2.4, 14, 0x6a6a6a, .8, 1.2, 0, g); }, (g) => { box(.2, 2.8, 14, 0x4a5a6a, 0, 1.4, 0, g); for (let z = -6; z < 7; z += .6) box(.24, 2.6, .06, 0x3a4a5a, .02, 1.4, z, g); }]; }
  for (const k in FIELD.themes) { const t = FIELD.themes[k]; t.seams = t.mkSeam.map((mk, j) => { const g = new THREE.Group(); mk(g); t.g.add(g); if (t.axis === 'x') g.position.set(t.segs[j][1], 0, 0); g.visible = false; return g; }); }
}
// khu trong sân → map + đoạn bắt đầu + chỗ đặt (đoạn bắt đầu khớp vào giữa khu đó trong sân)
const FLD_AT = { '10B': ['sport', 1, -44, 6], '12B': ['sport', 1, -44, 6], '11B': ['sport', 2, -48, -15], '10D': ['alley', 0, 31.1, -2], '11A': ['alley', 2, 48.8, -6], '12D': ['alley', 2, 48.8, -2],
  '10A': ['canteen', 1, 45, -38.6], '11C': ['canteen', 1, 45, -38.6], '12A': ['canteen', 2, -50, -36.8], '12C': ['street', 1, 0, 26.6], '10C': ['canteen', 0, -4, -38.5] };
function fieldFor(at) { // chỗ đánh trong sân → [map, đoạn, x, z]
  if (!at) return null; const x = at.x, z = at.z;
  if (x > 40.8 && z > -29.5) return ['alley', 2, 48.8, clamp(z, -20, 12)];
  if (z < -28.4) return x > 30 ? ['canteen', 1, 45, -38.6] : x < -40 ? ['canteen', 2, -50, -36.8] : ['canteen', 0, clamp(x, -30, 20), -38.5];
  if (x > 27) return ['alley', 0, 31.2, clamp(z, -9, 13)];
  if (x < -29) return z < -6 ? ['sport', 2, -48, -15] : ['sport', 1, clamp(x, -54, -38), clamp(z, -4, 12)];
  if (z > 21) return ['street', 1, clamp(x, -12, 12), 26.6];
  return ['yard', z < 2 ? 0 : z < 19.4 ? 1 : 2, 0, 0];
}
let fieldNow = null;
function fieldPaint(F, scale) { // bật map, mở 1–2–3 đoạn theo quy mô; trả về { cx, cz, place }
  const [k, si, ax, az] = F, t = FIELD.themes[k], n = scale <= 2 ? 1 : scale === 3 ? 2 : 3;
  for (const o in FIELD.themes) FIELD.themes[o].g.visible = o === k;
  for (const o in FIELD.themes) for (const p of FIELD.themes[o].props) p.g.visible = false;
  let i0 = si, i1 = si; while (i1 - i0 + 1 < n) { if (i1 < 2) i1++; else i0--; }
  const S = t.segs[si], scx = (S[0] + S[1]) / 2, scz = (S[2] + S[3]) / 2, ox = k === 'yard' ? 0 : ax - scx, oz = k === 'yard' ? 0 : az - scz;
  t.g.position.set(ox, 0, oz);
  const A = t.segs[i0], Bq = t.segs[i1], x0 = Math.min(A[0], Bq[0]), x1 = Math.max(A[1], Bq[1]), z0 = Math.min(A[2], Bq[2]), z1 = Math.max(A[3], Bq[3]);
  FIELD.bounds = { x0: x0 + ox + .5, x1: x1 + ox - .5, z0: z0 + oz + .6, z1: z1 + oz - .5 };
  t.seams.forEach((g, j) => { g.visible = j === i0 - 1 || j === i1; });
  const inB = (x, z) => x > FIELD.bounds.x0 - 1 && x < FIELD.bounds.x1 + 1 && z > FIELD.bounds.z0 - 1 && z < FIELD.bounds.z1 + 1;
  FIELD.colliders = t.col.map((c) => ({ x: c.x + ox, z: c.z + oz, r: c.r })).filter((c) => inB(c.x, c.z));
  FIELD.desks = [];
  for (const p of t.props) { p.g.visible = true; p.g.position.set(p.lx + ox, 0, p.lz + oz); p.g.rotation.z = 0; p.down = false; p.col.x = p.lx + ox; p.col.z = p.lz + oz; if (inB(p.col.x, p.col.z)) { FIELD.desks.push(p); FIELD.colliders.push(p.col); } }
  FIELD.sky = HUB.sky || t.sky; FIELD.crowd = t.crowd.map(([x, z, f]) => [x + ox, z + oz, f]).filter(([x, z]) => inB(x, z)).slice(0, 14);
  fieldNow = { k, name: t.name, ox, oz, n, segs: [i0, i1] }; occW = null;
  const P = [t.name, scx + ox, scz + oz, (S[1] - S[0]) / 2 - 1.2, (S[3] - S[2]) / 2 - 1.2];
  return { cx: scx + ox, cz: scz + oz, place: P };
}
function fieldCrowd() { // học sinh đứng mép bãi, trên khán đài, hò hét
  for (const [x, z, f] of FIELD.crowd || []) { const o = new Fighter({ team: 2, st: MEMBER, x: x + rand(-.4, .4), z, face: f, look: Math.random() < .5 ? factionLook() : lifeLook() }); if (Math.random() < .25) setTimeout(() => { if (fighters.includes(o)) o.say(pick(['Đánh đi!', 'Ối giời ơi!', 'Phong! Phong!', 'Đập nó!', 'Chạy đi!']), false); }, rand(800, 4000)); }
}
// ---- chuyển cảnh: máy quay bay tới chỗ đánh, tối màn, vào map trận ----
let camFly = null;
function fadeEl() { let el = $('fadeBlk'); if (!el) { el = document.createElement('div'); el.id = 'fadeBlk'; el.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:70;transition:opacity .45s'; document.body.appendChild(el); } return el; }
function fadeFrom() { const el = fadeEl(); el.style.transition = 'none'; el.style.opacity = 1; void el.offsetWidth; el.style.transition = 'opacity .5s'; el.style.opacity = 0; }
function flyTo(at, go) {
  if (camFly || !at) { go(); return; }
  for (const k in pressed) delete pressed[k];
  mode = 'fly'; setHud(null); show('prompt', false); show('npcMenu', false); camFly = { t: 0, p: new V3(at.x, 0, at.z), from: camera.position.clone(), look: camLook.clone(), go };
}
function flyStep(dt) {
  const F = camFly; F.t += dt; const k = Math.min(1, F.t / .5), e = k * k * (3 - 2 * k); // lướt nhanh 0.5 giây, không tối màn
  camera.position.lerpVectors(F.from, new V3(F.p.x, 5.5, F.p.z + 6.5), e); camera.lookAt(F.look.clone().lerp(new V3(F.p.x, 1, F.p.z), e));
  if (F.t >= .5) { camFly = null; F.go(); camPos.copy(camera.position); camLook.set(F.p.x, 1, F.p.z); }
}
function buildThemes() { // mỗi trường một khung cảnh: thùng/pallet đạp vỡ được, vũng nước/dầu trơn, vật cản tạo lối hẹp
  const G = OUTW.group; OUTW.base = OUTW.colliders.slice(); OUTW.themes = {};
  const T = (k, floor, sky) => { const g = new THREE.Group(); g.visible = false; G.add(g); return OUTW.themes[k] = { g, col: [], desks: [], slick: [], floor, sky }; };
  const crate = (t, x, z, c = 0x8a6a3a) => { const g = new THREE.Group(); g.position.set(x, 0, z); t.g.add(g); box(1.1, 1.1, 1.1, c, 0, .55, 0, g); box(1.16, .14, 1.16, 0x5a4022, 0, .85, 0, g); box(.14, 1.12, 1.16, 0x5a4022, 0, .55, 0, g); t.desks.push({ g, col: { x, z, r: .75 }, down: false }); };
  const puddle = (t, x, z, r, c) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .8 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .02, z); t.g.add(m); t.slick.push({ x, z, r }); };
  const solid = (t, w, h, d, c, x, z) => { box(w, h, d, c, x, h / 2, z, t.g); const L = Math.max(w, d), r = Math.min(w, d) / 2 + .1;
    const n = Math.max(1, Math.ceil((L - 2 * r) / (r * 1.4)) + 1);
    for (let j = 0; j < n; j++) { const o = n === 1 ? 0 : -L / 2 + r + (L - 2 * r) * j / (n - 1); t.col.push(w >= d ? { x: x + o, z, r } : { x, z: z + o, r }); } };
  // Bến Sông: bến cá – sông sau cổng, cọc buộc thuyền, thùng cá, vũng nước
  let t = T('bs', 0x9fb0b4, 0x8fc0dc);
  const riv = new THREE.Mesh(new THREE.PlaneGeometry(140, 14), lam(0x2f6f95)); riv.rotation.x = -Math.PI / 2; riv.position.set(0, .01, 38); t.g.add(riv);
  for (let x = -30; x <= 30; x += 2) box(1.8, .2, 3, 0x7a5a3a, x, .12, 31.5, t.g);
  box(5, 1, 1.6, 0x3a6a8a, -8, .3, 39, t.g); box(4, .8, 1.4, 0xa84a2a, 10, .3, 41, t.g);
  for (const [x, z] of [[-14.5, 12], [14.5, 12], [-14.5, -6], [14.5, -6]]) solid(t, .5, 1, .5, 0x5a4a3a, x, z);
  for (const [x, z] of [[-12.5, 10], [-11.3, 10.4], [12.5, -8], [13, -6.8], [-13, -2], [12.5, 4.5]]) crate(t, x, z, 0x6a8a9a);
  for (const [x, z, r] of [[-9, 6, 1.4], [10, -3, 1.6], [-6, -7, 1.2], [5, 11, 1.1]]) puddle(t, x, z, r, 0x5a7a8a);
  box(.2, 1.6, 6, 0x8a8a7a, -15.5, .8, 3, t.g); // lưới cá phơi
  solid(t, 1.6, .7, 4.2, 0x2f5f7f, 16.2, 8); box(1.2, .12, 3.8, 0x8a6a4a, 16.2, .72, 8, t.g); box(.1, .9, .1, 0x5a4a3a, 16.2, 1.1, 9.6, t.g); // thuyền kéo lên bờ
  box(120, .8, .9, 0x8a8a80, 0, .4, 33.6, t.g); for (let x = -40; x <= 40; x += 4) box(.5, 1.1, .5, 0x6a6a62, x, .55, 33.6, t.g); // bờ kè đá
  for (const [x, z] of [[-17, -15], [17.2, 14.6]]) { box(1.6, .5, 1.2, 0x3a5a6a, x, .25, z, t.g); box(1.4, .08, 1, 0x9ac0d0, x, .52, z, t.g); } // thùng nước
  // Kỹ Thuật: xưởng – máy tiện, chồng lốp, pallet, vũng dầu
  t = T('kt', 0x9e9a92, 0xa8b4c0);
  solid(t, 2.6, 2, 2, 0x8a8a2a, -12, -6); box(1, .6, .6, 0x333333, -12, 2.2, -6, t.g); solid(t, 2, 2.2, 2.6, 0x5a6a7a, 12, 2);
  for (const [x, z] of [[11, 10], [-11.5, 7.5]]) { solid(t, 1.2, 1.4, 1.2, 0x1a1a1a, x, z); box(.6, .1, .6, 0x555555, x, 1.45, z, t.g); }
  for (const [x, z] of [[-13, 4], [13, -3.5], [13, 12.5], [-12.5, -9]]) crate(t, x, z, 0xa08050);
  for (const [x, z, r] of [[6, -6, 1.3], [-7, 3, 1.5], [3, 11, 1.1], [-3, -2, 1]]) puddle(t, x, z, r, 0x22222a);
  box(1.6, 9, 1.6, 0x9a4a3a, 18, 4.5, -18, t.g); box(10, .3, .3, 0xd8a020, 0, 8.5, -16.7, t.g);
  for (let z = -15.5; z <= 7; z += 3.75) { const r = box(5.2, .2, 3.9, 0x7a8a96, 27.5, 8.3, z, t.g); r.rotation.x = .45; box(5, 1.5, .1, 0x9fc0d8, 27.5, 8.1, z + 1.75, t.g); } // xưởng mái răng cưa
  box(1, 17, 1, 0xd8a020, -13, 8.5, -27, t.g); box(15, .6, .6, 0xd8a020, -7.5, 16.6, -27, t.g); box(3, 1.2, 1.2, 0x555555, -15.5, 16.4, -27, t.g); box(.05, 5, .05, 0x222222, -2, 13.8, -27, t.g); box(.6, .4, .6, 0xd83a2a, -2, 11.2, -27, t.g); // cần cẩu
  for (const [x, z, c] of [[-16.2, 14.2, 0x2a5a8a], [-15.1, 14.9, 0xb83a2a], [-16.9, 15.3, 0x2a5a8a], [15.8, -14.2, 0xb83a2a], [16.8, -14.8, 0x3a6a3a]]) { // thùng dầu
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 1.2, 12), lam(c)); m.position.set(x, .6, z); t.g.add(m); box(.92, .06, .92, 0x333333, x, 1.21, z, t.g); t.col.push({ x, z, r: .55 }); }
  // Thiết Lĩnh: tường đá thấp chia sân thành lối hẹp, tảng đá, cổng sắt
  t = T('tl', 0x9a9a9a, 0x9aa6b4);
  for (const sx of [-1, 1]) { solid(t, .8, 1.2, 4.6, 0x7a7a72, sx * 9.5, -5.5); solid(t, .8, 1.2, 4, 0x7a7a72, sx * 9.5, 6); }
  for (const [x, z, sz] of [[-13, 12, 1.6], [13, 1, 1.3], [-14, -7, 1.4], [6, -9.5, 1.1]]) solid(t, sz, sz * .8, sz, 0x6a6a64, x, z);
  for (const [x, z] of [[-12.5, 2], [12.5, -2]]) crate(t, x, z, 0x7a6a5a);
  for (const sx of [-1, 1]) { box(.5, 2.6, 26, 0x6e6a62, sx * 24.75, 1.3, -4, t.g); for (let z = -16.4; z < 9; z += 1.3) for (const y of [.5, 1.3, 2.1]) box(.12, .6, 1.1, (z * 7 + y * 3 | 0) % 2 ? 0x7e7a70 : 0x5e5a54, sx * 24.45, y, z + (y === 1.3 ? .6 : 0), t.g); } // tường đá
  for (const [x, z] of [[-16, -15.2], [15.5, -15.6], [16, 14.6]]) for (let i = 0; i < 6; i++) box(.8 - i * .08, .5, .7, 0x6a6a64, x + Math.cos(i * 2.1) * .7, .25 + (i > 3 ? .45 : 0), z + Math.sin(i * 2.1) * .5, t.g); // đống đá
  // Cầu Sắt: đường tàu cắt ngang sân, trụ cầu bê tông, container
  t = T('cs', 0x8f8a80, 0xb49a8a);
  for (const oz of [-.7, .7]) box(80, .12, .15, 0x555555, 0, .08, 1 + oz, t.g); for (let x = -38; x < 40; x += 1.2) box(.35, .06, 2, 0x5a4030, x, .03, 1, t.g);
  for (const sx of [-1, 1]) solid(t, 2, 7, 2, 0x9a9a96, sx * 12, -5); box(30, .8, 3, 0x8a8a86, 0, 7.2, -5, t.g);
  solid(t, 2.4, 2.6, 5.5, 0xa83a2a, 13.5, 9); solid(t, 2.4, 2.6, 5.5, 0x2a5a8a, -13.5, 9);
  for (const [x, c] of [[-16.6, 0x7a3a22], [16.6, 0x4a5a3a]]) { solid(t, 5.6, 2.7, 2.3, c, x, 1); box(5.9, .25, 2.5, 0x3a3a3a, x, 2.85, 1, t.g); // toa tàu bỏ, gỉ sét, không chạy
    for (const dx of [-1.8, 0, 1.8]) { box(1, .7, .06, 0x1a2a30, x + dx, 1.9, 2.18, t.g); box(1, .7, .06, 0x1a2a30, x + dx, 1.9, -.18, t.g); }
    box(.9, 1.6, .06, 0x2a2a2a, x - Math.sign(x) * 2.3, .95, 2.18, t.g); for (const dx of [-2, 2]) box(.5, .5, 2.5, 0x222222, x + dx, .25, 1, t.g); }
  for (const [x, z] of [[-12, 2.5], [12, 2.5], [-7, -9]]) crate(t, x, z);
  for (const [x, z, r] of [[-4, 6, 1.2], [8, -2, 1.1]]) puddle(t, x, z, r, 0x4a4a52);
  // GDTX: bãi phế liệu sau trung tâm – chồng lốp, thùng phuy gỉ, vũng nước bẩn, rào tôn
  t = T('gd', 0x8a8672, 0xa09a88);
  for (const [x, z] of [[-13, 10], [13.5, 8], [-13.5, -8], [12.5, -9]]) { solid(t, 1.3, 1.3, 1.3, 0x1a1a1a, x, z); box(.7, .1, .7, 0x555555, x, 1.35, z, t.g); }
  for (const [x, z] of [[-9, -12], [9.5, -12.5], [16.5, 0], [-16.5, 1]]) { solid(t, .9, 1.3, .9, 0x6a3a22, x, z); box(.95, .08, .95, 0x4a2a1a, x, 1.2, z, t.g); }
  for (const [x, z] of [[-11, 4], [11, 3], [-4, -13], [-15.5, 12.5]]) crate(t, x, z, 0x7a6a4a);
  for (const [x, z, r] of [[-6, 2, 1.5], [7, -5, 1.4], [-2, 10, 1.2], [3, -9, 1.3]]) puddle(t, x, z, r, 0x4a4a3a);
  for (const sx of [-1, 1]) box(.15, 2.2, 12, 0x8a8a8a, sx * 24.2, 1.1, 2, t.g);
  // GDTX nhà chính: hành lang dài – tường lớp học hai bên, cột, cửa lớp, tủ đồ đổ, sàn vừa lau
  t = T('hl', 0xb8b0a0, 0x9aa0a8);
  for (const sx of [-1, 1]) { box(.5, 3.4, 30, 0xcfc6a8, sx * 7, 1.7, -2, t.g); box(.6, .3, 30, 0x4a4a2a, sx * 7, 3.5, -2, t.g);
    for (let z = -14; z <= 12; z += 5.2) { solid(t, .7, 3.4, .7, 0xa89e86, sx * 6.3, z); box(.08, 2.2, 1.3, 0x5a3a22, sx * 6.72, 1.1, z + 2.6, t.g); box(.06, .4, 1.1, 0xeae0c0, sx * 6.7, 2.6, z + 2.6, t.g); } }
  for (const [x, z] of [[-5.3, -8.5], [5.2, -2], [-5.2, 4.5], [5.3, 9.5]]) crate(t, x, z, 0x5a6a7a);
  for (const [x, z, r] of [[-2, -5, 1.1], [2.5, 4, 1.2], [-1, 10, .9]]) puddle(t, x, z, r, 0x9ab0c0);
}
function outPaint(c) { // sơn sân trường ngoài theo trường đang đánh
  const th = OUTW.themes && OUTW.themes[c.theme !== undefined ? c.theme : OUT_THEME[c.school]];
  for (const k in OUTW.themes || {}) OUTW.themes[k].g.visible = OUTW.themes[k] === th;
  for (const d of th ? th.desks : []) { d.g.visible = true; d.down = false; d.g.rotation.z = 0; d.g.position.y = 0; }
  OUTW.colliders = (OUTW.base || []).concat(th ? th.col : [], th ? th.desks.map((d) => d.col) : []);
  OUTW.desks = th ? th.desks : []; OUTW.slick = th ? th.slick.slice() : null; OUTW.sky = th ? th.sky : undefined;
  const st = schStage(c) ? c.step : 0; (OUTW.stg || []).forEach((g, i) => { if (g) g.visible = i === st; });
  if (OUTW.stgCol && st) OUTW.colliders = OUTW.colliders.concat(OUTW.stgCol[st]);
  if (st === 1) { OUTW.gateL.forEach((L) => { L.rotation.set(0, 0, 0); L.position.y = 0; }); for (let x = -2.7; x <= 2.71; x += .9) OUTW.colliders.push({ x, z: 16.6, r: .6, gate: 1 }); }
  if (OUTW.gateMat) OUTW.gateMat.color.setHex(OUT_THEME[c.school] === 'tl' ? 0x1e2126 : 0x3d4f60);
  if (OUTW.evG) for (const o of OUTW.evG.children.slice()) OUTW.evG.remove(o);
  const gs = c.fin && !c.roof && c.gst < 4 ? c.gst : -1; (OUTW.gdx || []).forEach((g, i) => { g.visible = i === gs; });
  if (gs >= 0) OUTW.colliders = OUTW.colliders.concat(OUTW.gdxCol[gs]);
  if (gs === 1) { OUTW.barL.forEach((L) => { L.rotation.set(0, 0, 0); L.position.y = 0; }); for (let x = -5.4; x <= 5.41; x += .9) OUTW.colliders.push({ x, z: -4, r: .6, gate: 1 }); }
  if (OUTW.flag) { OUTW.flag.position.y = 6.4; OUTW.flag.material.color.setHex(c.color); OUTW.hlPole.visible = false; }
  if (OUTW.floorMat) OUTW.floorMat.color.setHex(th ? th.floor : 0xffffff);
  if (W === OUTW) setWorld(OUTW);
  const col = new THREE.Color(c.color);
  OUTM.trim.color.copy(col); OUTM.wall.color.copy(col).lerp(new THREE.Color(0xf0ead8), .72);
  if (OUTM.sign.map) OUTM.sign.map.dispose();
  OUTM.sign.map = textTex(c.school.toUpperCase(), hex(c.color), '#fff', 192, 24); OUTM.sign.needsUpdate = true;
}
function setBoard(text) {
  setNeighbors(text);
  boardCtx.fillStyle = '#1f3b2a'; boardCtx.fillRect(0, 0, 96, 32);
  boardCtx.fillStyle = '#e8f0e0'; boardCtx.font = 'bold 14px monospace'; boardCtx.textAlign = 'center'; boardCtx.textBaseline = 'middle';
  boardCtx.fillText(text, 48, 17);
  boardTex.needsUpdate = true;
}
// [x, z, rộng, hướng cửa (-1: quay về phía bắc, 1: quay về phía nam), màu, biển]
const FAC = { canteen: [51.2, -38, 3, 1, 0xe8a23a, 'QUẦY PHE PHONG', 0, 52.5], clinic: [41.7, 3.2, 2.2, -1, 0x2aa05a, '+ Y TẾ', 0, 40.72], library: [-20.6, 0, 3, 1, 0x3a6ab0, 'THƯ VIỆN', 2], // thư viện ở tầng 3 dãy khối 10
  hall: [-41.8, -37.6, 3.4, 1, 0xb3121b, 'TRUYỀN THỐNG', 0, -40.6], dojo: [-56.8, -15, 4, -1, 0x6a4a2a, 'VÕ ĐƯỜNG', 0, -59.3] }; // [x,z (chỗ đứng), rộng, phía (±x), màu, biển, tầng, x quầy] – quầy/cửa trong toà mới
const FAC_IN = { canteen: 'căng tin', clinic: 'dãy nhà C, cửa ra nhà xe', hall: 'nhà đa năng', dojo: 'nhà thể chất' };
const HALL = new V3(-18, 0, -37.6); // bàn đá họp hội nghị trùm trường (vườn sau)
const FAC_D = 2.6, facG = {}, hex = (c) => '#' + c.toString(16).padStart(6, '0');
const facFront = (k) => { const F = FAC[k]; return F[6] || F[7] ? [F[0], F[1]] : [F[0], F[1] + F[3] * (FAC_D / 2 + 1)]; };
const facName = (k) => k === 'dojo' ? 'Võ đường' : BUILD[k][0];
function buildFac(G) {
  for (const k in FAC) {
    if (FAC[k][6]) { // phòng trên tầng: chỉ là cửa trên hành lang
      const [x, z, , , col, sign, L] = FAC[k], y = L * 8 / 3, on = new THREE.Group(), off = new THREE.Group(); G.add(on, off);
      for (const [g, c, t] of [[on, col, sign], [off, 0x666666, 'ĐANG BỎ TRỐNG']]) {
        const dr = box(.25, 2.3, 2, c, -21.97, y + 1.15, z, g); const sg = plane(2.6, .45, textTex(t, hex(c), '#fff', 96, 16), -21.82, y + 2.55, z, g); sg.rotation.y = Math.PI / 2;
        if (g === off) for (let i = 0; i < 3; i++) box(.1, .14, 2.2, 0x7a5a2a, -21.8, y + .5 + i * .6, z, g);
        const r = new THREE.Mesh(new THREE.RingGeometry(.55, .75, 16), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .7, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.set(x, y + .12, z); g.add(r);
      }
      facG[k] = { on, off }; continue;
    }
    if (FAC[k][7]) { // quầy/cửa bên trong toà mới (căng tin, nhà đa năng, nhà thể chất, dãy C)
      const [x, z, w, sd, col, sign, , bx] = FAC[k], on = new THREE.Group(), off = new THREE.Group(); G.add(on, off); const ry = sd > 0 ? -Math.PI / 2 : Math.PI / 2, fx = bx - sd * .42;
      for (const [g, c, t] of [[on, col, sign], [off, 0x666666, 'BỎ TRỐNG · XÂY ĐƯỢC']]) {
        if (k === 'clinic') { box(.2, 2.3, w, c, bx, 1.15, z, g); box(.06, .5, .16, 0xffffff, bx - sd * .12, 1.7, z, g); box(.06, .16, .5, 0xffffff, bx - sd * .12, 1.7, z, g); }
        else box(.7, 1.05, w, g === on ? 0xf0e6cc : 0x8a8a8a, bx, .53, z, g), box(.78, .08, w + .1, c, bx, 1.08, z, g);
        const sg = plane(Math.max(2.4, w * .9), .5, textTex(t, hex(c), '#fff', 128, 20), fx, 2.6, z, g); sg.rotation.y = ry;
        const r = new THREE.Mesh(new THREE.RingGeometry(.55, .75, 16), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .7, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.set(x, .05, z); g.add(r);
        if (g === off && k !== 'clinic') for (let i = 0; i < 3; i++) box(.2, .3, .3, 0x7a5a2a, bx - sd * .1, 1.25, z - w / 3 + i * w / 3, g);
      }
      if (k === 'dojo') { for (let i = 0; i < 3; i++) box(1.6, .06, 1.6, i % 2 ? 0x2d6cdf : 0xc8141d, bx + sd * -1.2, .03, z - 1.7 + i * 1.7, on); box(.5, 1.4, .5, 0x8a6a3a, bx, .7, z + 2.6, on); box(.7, .5, .7, 0x7a5a2a, bx, 1.3, z + 2.6, on); }
      if (k === 'hall') for (let i = 0; i < 4; i++) box(.22, .4 + (i % 2) * .15, .22, 0xffd23a, bx, 1.3, z - 1.2 + i * .8, on);
      if (k === 'canteen') for (let i = 0; i < 3; i++) box(.3, .14, .3, i % 2 ? 0xffcc33 : 0xf0f0e0, bx, 1.18, z - .9 + i * .9, on);
      if (k !== 'clinic') for (let oz = -w / 2 + .5; oz <= w / 2 - .5 + .01; oz += .9) HUB.colliders.push({ x: bx, z: z + oz, r: .45 });
      facG[k] = { on, off }; continue;
    }
    const [x, z, w, dz, col, sign] = FAC[k], d = FAC_D, fz = dz * (d / 2 + .06);
    const on = new THREE.Group(), off = new THREE.Group(); on.position.set(x, 0, z); off.position.set(x, 0, z); G.add(on, off);
    box(w, 2.6, d, 0xf0e6cc, 0, 1.3, 0, on); box(w + .4, .25, d + .4, col, 0, 2.72, 0, on);
    box(1.2, 1.9, .1, col, 0, .95, dz * (d / 2 + .03), on);
    for (const s of [-1, 1]) box(.9, .7, .08, 0x7fa6c4, s * (w / 2 - .85), 1.5, dz * (d / 2 + .03), on);
    const sg = plane(w * .85, .5, textTex(sign, hex(col), '#fff', 128, 20), 0, 2.25, fz, on); if (dz < 0) sg.rotation.y = Math.PI;
    if (k === 'dojo') { box(.5, 1.4, .5, 0x8a6a3a, 2.9, .7, dz * 1.9, on); box(.7, .5, .7, 0x7a5a2a, 2.9, 1.3, dz * 1.9, on); } // hình nộm trước cửa
    if (k === 'hall') for (let i = 0; i < 3; i++) box(.25, .4, .25, 0xffd23a, -1 + i, 3.05, 0, on); // cúp trên mái
    if (k === 'canteen') { box(1.6, .8, .7, 0xb07a44, -1.6, .4, dz * 1.9, on); box(.3, .3, .3, 0xffffff, -1.6, .95, dz * 1.9, on); }
    box(w, 1.3, d, 0x8a8a8a, 0, .65, 0, off); // chưa xây: bãi đất rào ván
    for (let i = 0; i < 3; i++) box(w + .2, .14, .08, 0x7a5a2a, 0, .3 + i * .4, dz * (d / 2 + .06), off);
    const sg2 = plane(w * .75, .45, textTex('ĐẤT TRỐNG · XÂY ĐƯỢC', '#555', '#ffdf3a', 128, 20), 0, 1.6, fz, off); if (dz < 0) sg2.rotation.y = Math.PI;
    for (let ox = -w / 2 + d / 2; ox <= w / 2 - d / 2 + .01; ox += 1.2) HUB.colliders.push({ x: x + ox, z, r: d / 2 });
    facG[k] = { on, off };
  }
}
function updateFac() { for (const k in facG) { const b = k === 'dojo' || !!save.build[k]; facG[k].on.visible = b; facG[k].off.visible = !b; } }
const texCache = {};
function banTex(col, text) { // băng rôn treo trước lớp
  const key = col + text; if (texCache[key]) return texCache[key];
  return texCache[key] = pixTex(32, 44, (g, w, h) => {
    g.fillStyle = hex(col); g.fillRect(0, 0, w, h - 6); g.beginPath(); g.moveTo(0, h - 6); g.lineTo(w / 2, h); g.lineTo(w, h - 6); g.fill();
    g.fillStyle = '#ffdf3a'; g.fillRect(0, 0, w, 3); g.fillRect(3, 6, w - 6, 1);
    g.font = 'bold 8px monospace'; g.textAlign = 'center'; g.fillStyle = '#fff';
    const ws = text.split(' '); let fs = 8, L = [];
    for (; fs >= 5; fs--) { g.font = `bold ${fs}px monospace`; L = []; for (const x of ws) { const t = L.length ? L[L.length - 1] + ' ' + x : x; if (L.length && g.measureText(t).width <= w - 4) L[L.length - 1] = t; else L.push(x); }
      if (L.length * (fs + 2) <= h - 14 && L.every((t) => g.measureText(t).width <= w - 2)) break; }
    L.forEach((t, i) => g.fillText(t, w / 2, 17 + i * (fs + 2)));
  });
}
const GRAF = pixTex(48, 24, (g, w, h) => { // graffiti phe Phong
  g.clearRect(0, 0, w, h); g.font = 'bold 13px monospace'; g.textAlign = 'center';
  g.fillStyle = '#c8141d'; g.fillText('PHONG', w / 2, 14); g.fillRect(4, 17, w - 8, 2);
  for (const x of [9, 17, 30, 39]) g.fillRect(x, 15, 1, 4 + (x % 5)); // vệt sơn chảy
});
// ---------- Đợt B2: phố trước cổng, hẻm sau trường, hành lang tầng 2 (dựng lúc tạo sân) ----------
const FLOOR_H = 8 / 3;
const UP_RECTS = [{ x0: -21.8, x1: -18.25, z0: -21.8, z1: 16.8 }, { x0: -21.8, x1: 21.8, z0: -21.8, z1: -18.25 }, { x0: 18.25, x1: 21.8, z0: -21.8, z1: 16.8 }];
HUB.lv = { 1: [], 2: [] }; // sàn + lan can từng tầng (để làm mờ)
// cầu thang lớn ngoài sân trước khối 11: chạy theo trục z, có chiếu nghỉ giữa; h(p) = độ cao tại điểm p
const STAIRS = [{ x0: -3, x1: 3, z0: -18.7, z1: -11, ax: 'z', h: (p) => { const d = -11 - p.z; return d < 3 ? d / 3 * FLOOR_H / 2 : d < 4.4 ? FLOOR_H / 2 : clamp(FLOOR_H / 2 + (d - 4.4) / 2.6 * FLOOR_H / 2, 0, FLOOR_H); } }];
// lồng cầu thang trong nhà (2 đầu mỗi dãy): đứng ở vòng tròn rồi chọn tầng
const WELLS = [[-19.5, -20.6, 'Góc khối 10 – 11'], [19.5, -20.6, 'Góc khối 11 – 12'], [-20.6, 15.5, 'Cuối dãy khối 10'], [20.6, 15.5, 'Cuối dãy khối 12']];
const HUB_RECTS = [{ x0: -21, x1: 21, z0: -21, z1: 19.5 }, { x0: -3.8, x1: 3.8, z0: 19, z1: 22.4 }, { x0: -21, x1: 21, z0: 21.7, z1: 31.6 },
  { x0: 20, x1: 33.4, z0: 17.3, z1: 20.5 }, { x0: 22.1, x1: 33.4, z0: 17.3, z1: 22.7 }, { x0: 28.9, x1: 33.4, z0: -16, z1: 22.7 },
  { x0: -33, x1: -20, z0: 17.3, z1: 20.5 }, { x0: -33, x1: -22.1, z0: 17.3, z1: 22.7 }, { x0: -61.8, x1: -30.6, z0: -21.8, z1: 20.4 }]; // lối sang hẻm / khu thể thao rộng ~5m
const COUNCIL = [0, -20.6]; // cửa phòng hội đồng (tầng 3 khối 11)
const SHOPS = { tea: [-9, 33.6, 'QUÁN CHÈ CÔ BA', 0x2a8a5a], net: [8, 33.6, 'NET 24H', 0x2a3a8a] };
const shopFront = (k) => [SHOPS[k][0], 31.2];
const SZ = 5; // phố trước cổng mở rộng thành đường 2 làn + vỉa hè: cả khu phố phía nam lùi thêm SZ mét
function clampRects(p, R) {
  let best = null, bd = 1e9;
  for (const r of R) {
    if (p.x >= r.x0 && p.x <= r.x1 && p.z >= r.z0 && p.z <= r.z1) return;
    const x = clamp(p.x, r.x0, r.x1), z = clamp(p.z, r.z0, r.z1), d = (x - p.x) ** 2 + (z - p.z) ** 2;
    if (d < bd) { bd = d; best = [x, z]; }
  }
  p.x = best[0]; p.z = best[1];
}
const stairAt = (p) => STAIRS.find((s) => p.x > s.x0 && p.x < s.x1 && p.z > s.z0 && p.z < s.z1);
const onStairs = (p) => !!stairAt(p);
function levelStep(f) { // tầng: 0 trệt, 1 tầng 2, 2 tầng 3. Chỉ Phong và tướng đi cùng leo được; người khác coi cầu thang là vật cản
  const p = f.pos, climb = f.isPlayer || f.team === 0, H = FLOOR_H;
  if (f.upStay) { clampRects(p, UP_RECTS); f.fl = f.fl || 1; p.y = f.fl * H; return; }
  let s = !f.fl || f.fl === 1 ? stairAt(p) : null;
  if (s && !f.fl && (!climb || s.h(p) > p.y + .6)) { if (s.ax === 'z') p.x = p.x - s.x0 < s.x1 - p.x ? s.x0 - .01 : s.x1 + .01; else p.z = p.z - s.z0 < s.z1 - p.z ? s.z0 - .01 : s.z1 + .01; s = null; } // chỉ bước lên từ chân thang
  if (!climb) { f.fl = 0; p.y = 0; return; }
  if (f.fl === 1 && s && s.h(p) < H * .85) f.fl = 0; else if (!f.fl && s && s.h(p) > H * .97 && p.y > H * .75) f.fl = 1;
  if (f.fl) { clampRects(p, f.fl === 1 ? [...UP_RECTS, ...STAIRS] : UP_RECTS); s = f.fl === 1 ? stairAt(p) : null; }
  p.y = f.fl ? (s && s.h(p) < H * .97 ? s.h(p) : f.fl * H) : s ? s.h(p) : 0;
}
function fadeFloors() { // tầng nằm trên Phong thì mờ đi
  const L = player ? player.fl || 0 : 0;
  for (const k of [1, 2]) for (const m of HUB.lv[k]) { const o = L < k || occHot.has(m) ? .28 : 1; if (m.material.opacity !== o) { m.material.transparent = o < 1; m.material.opacity = o; m.material.depthWrite = o === 1; m.material.needsUpdate = true; } }
  if (HUB.gymRoof) { const P = player && player.pos, inG = (P && P.x < -36 && P.z < -8.5) || occHot.has(HUB.gymRoof); const o = inG ? .2 : 1; HUB.gymRoof.forEach((m) => { m.material.transparent = o < 1; m.material.opacity = o; m.material.depthWrite = o === 1; m.material.needsUpdate = true; }); }
}
// ---------- Khu phố quanh trường: ngõ chợ → đường liên trường → lối tới 4 trường + đường tàu sang GDTX ----------
const STREET_RECTS = [{ x0: -2.8, x1: 2.8, z0: 26, z1: 33 }, { x0: -34, x1: 34, z0: 32, z1: 44 }, { x0: -2.8, x1: 2.8, z0: 43.5, z1: 54 },
  { x0: -26, x1: -21, z0: 43.5, z1: 49 }, { x0: 21, x1: 26, z0: 43.5, z1: 49 }, { x0: -8, x1: -2.5, z0: 47.5, z1: 52.5 }].map((r) => ({ ...r, z0: r.z0 + SZ, z1: r.z1 + SZ }));
// đầu đường tới từng trường (k: chỉ số CAMP, 'fin': Cầu Sắt) và ngõ nơi phó thủ lĩnh trường đó hay lảng vảng
const ROADS = [{ k: 0, x: -32.2, z: 38, out: [1, 0], nook: [-23.5, 46.5] }, { k: 1, x: 32.2, z: 38, out: [-1, 0], nook: [23.5, 46.5] }, { k: 2, x: 0, z: 52.6, out: [0, -1], nook: [-5.6, 50.2] }, { k: 3, x: -11, z: 42.6, out: [0, -1], nook: [-18, 40] }, { k: 'fin', x: 14, z: 42.6, out: [0, -1] }].map((r) => ({ ...r, z: r.z + SZ, nook: r.nook && [r.nook[0], r.nook[1] + SZ] }));
function buildStreet(G0) {
  HUB_RECTS.push(...STREET_RECTS);
  const G = new THREE.Group(); G.position.z = SZ; G0.add(G); // vẽ theo toạ độ cũ rồi dời cả khối
  const C = { push: (...a) => HUB.colliders.push(...a.map((o) => ({ ...o, z: o.z + SZ }))) }, flat = (w, d, c, x, z, y = .012) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lam(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); G.add(m); return m; };
  flat(7, 8, 0x55524c, 0, 30); flat(72, 13, 0x3a3a40, 0, 38); flat(7, 12, 0x55524c, 0, 49); // ngõ chợ, đường liên trường, ngõ nam
  flat(6, 7, 0x4d4a44, -23.5, 46.5); flat(6, 7, 0x4d4a44, 23.5, 46.5); flat(6.5, 6, 0x4d4a44, -5.3, 50); // ba ngõ hẻm
  for (let x = -32; x < 33; x += 4) if (Math.abs(x) > 3) box(1.8, .02, .15, 0xeeeeee, x, .02, 38, G);
  flat(72, 1.4, 0x9d958a, 0, 32.7, .016); flat(72, 1.4, 0x9d958a, 0, 43.3, .016);
  flat(220, 220, 0x5f8a3c, 0, 60, -.05);
  // dãy nhà phố hai bên đường (nằm ngoài lối đi, không cần va chạm)
  const shopsN = [[-30, 'TẠP HOÁ', 0xc84a2a], [-23, 'PHỞ BÒ', 0xd8a030], [-16, 'SỬA XE', 0x3a6ab0], [16, 'KARAOKE', 0x9a2ab0], [23, 'PHOTO', 0x2a8a8a], [30, 'BI-A', 0x2a7a3a]];
  for (const [x, t, c] of shopsN) { box(6.6, 4 + (x * 7 & 3), 3, [0xe0d4b0, 0xd8c8a8, 0xe8dcc0][x & 1 ? 1 : 0], x, 2 + (x * 7 & 3) / 2, 30.4, G);
    box(6.8, .2, 1.4, c, x, 2.7, 32.1, G); const sg = plane(4.6, .6, textTex(t, hex(c), '#fff', 140, 20), x, 3.2, 31.95, G); sg.rotation.y = Math.PI; }
  const shopsS = [[-30.5, 0xd8c8a8, 5, 7], [-17, 0xe0d4b0, 6, 7], [-11.2, 0xcfc0a0, 4, 6], [7, 0xd8c8a8, 5, 7], [18, 0xe0d4b0, 4, 5], [30.5, 0xcfc0a0, 6, 7]];
  for (const [x, c, h0, w] of shopsS) { const h = 1.4 + h0 * .08; box(w, h, 4, c, x, h / 2, 46.5, G); box(w + .2, .15, 4.2, 0x8a3b2a, x, h + .07, 46.5, G); } // dãy phía nam thấp (ki-ốt, tường rào) để không che Phong
  for (const x of [-14, -8, 8, 28]) { box(.25, 6, .25, 0x6a6a6a, x, 3, 44, G); box(2, .12, .12, 0x6a6a6a, x, 5.6, 44, G); C.push({ x, z: 44, r: .3 }); } // cột điện
  for (const [x, z, c] of [[-26, 33.3, 0xc81a1a], [-25, 33.3, 0x1a3ac8], [10, 33.3, 0x222222], [26, 42.7, 0xc8a01a], [-19, 42.7, 0x1a8a3a]]) { box(.5, .9, 1.6, c, x, .45, z, G); C.push({ x, z, r: .5 }); } // xe máy đỗ
  box(1.6, 1.1, .9, 0xe8e0c8, -9.5, .55, 33.4, G); box(1.8, .1, 1, 0xd83a2a, -9.5, 1.5, 33.4, G); C.push({ x: -9.5, z: 33.4, r: .8 }); // xe bánh mì
  // phía tây: bờ sông, phía đông: xưởng ống khói, phía nam: tường đá, đông nam: đường tàu
  flat(30, 40, 0x3a6a8a, -50, 38, .005); box(1.2, 1, 14, 0x7a5a3a, -35.6, .3, 38, G);
  box(10, 7, 10, 0x8a7a6a, 42, 3.5, 38, G); box(1.6, 14, 1.6, 0x9a4a3a, 44, 7, 35, G);
  box(14, 3, 1.2, 0x8a8a8a, 0, 1.5, 55, G);
  for (const ox of [-.7, .7]) box(.15, .12, 60, 0x555555, 14 + ox, .08, 62, G); for (let z = 33; z < 92; z += 1.2) box(2, .06, .35, 0x5a4030, 14, .03, z, G);
  for (const sx of [-1, 1]) box(.4, 1.4, .4, 0xd8d8d8, 14 + sx * 1.6, .7, 43.9, G); box(3.6, .2, .2, 0xd82a2a, 14, 1.3, 43.9, G); // barie đường tàu
  // biển chỉ đường
  for (const [x, z, t, c, ry] of [[-31, 34.5, '← THPT BẾN SÔNG', '#2a6a8a', 0], [31, 34.5, 'THPT KỸ THUẬT →', '#8a6a2a', 0], [4, 51, '↓ THPT THIẾT LĨNH', '#5a5a5a', 0], [-8.6, 41.5, '↓ CẦU SẮT', '#6a2a6a', 0], [16.6, 41.5, '↓ GDTX QUẬN', '#4a4a2a', 0]]) {
    box(.15, 2.4, .15, 0x777777, x, 1.2, z, G); const m = plane(3.4, .7, textTex(t, c, '#fff', 150, 24), x, 2.3, z + .1, G); m.rotation.y = Math.PI; }
  const st = plane(5, .7, textTex('NGÕ CHỢ', '#3a3a3a', '#ffdf3a', 120, 20), 0, 3.4, 33.2, G); st.rotation.y = Math.PI;
}
function buildB2(G) {
  const C = HUB.colliders;
  HUB.bounds.rects = HUB_RECTS;
  for (let x = -21.5; x <= 21.6; x += .9) if (Math.abs(x) > 4.3) C.push({ x, z: 21, r: .5 }); // tường nam
  // --- phố trước cổng ---
  const fl = (w, d, c, x, z, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lam(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); G.add(m); return m; };
  fl(60, 7.4, 0x3a3a40, 0, 26.3, .01); // lòng đường 2 làn
  for (let x = -27; x < 28; x += 4) box(1.8, .02, .15, 0xeeeeee, x, .02, 26.3, G); // vạch giữa
  for (const z of [22.85, 29.75]) box(60, .02, .1, 0xd8d8d8, 0, .02, z, G); // vạch mép đường
  for (let x = -2.6; x <= 2.6; x += .9) box(.5, .02, 2.4, 0xeeeeee, x, .021, 24, G); // vạch sang đường trước cổng
  fl(60, 1.3, 0x9d958a, 0, 21.95, .015); fl(60, 2, 0x9d958a, 0, 31, .015); // vỉa hè hai bên
  for (const z of [22.6, 30]) box(60, .14, .14, 0x7a756c, 0, .07, z, G); // bó vỉa
  for (const x of [-19, -13, 13, 19]) { box(.16, 4.4, .16, 0x5a5a5a, x, 2.2, 30.4, G); box(1.2, .1, .1, 0x5a5a5a, x, 4.4, 30.1, G); box(.4, .14, .3, 0xffe9a0, x, 4.3, 29.6, G); C.push({ x, z: 30.4, r: .25 }); } // cột đèn
  for (const x of [-16, 16]) { box(1.4, 2.2, .35, 0x2a7a3a, x, 1.6, 30.8, G); box(.12, 1.2, .12, 0x555555, x, .6, 30.8, G); } // biển xanh trạm xe buýt
  for (const k in SHOPS) {
    const [x, z, sign, col] = SHOPS[k];
    box(7, 3, 3, 0xe0d4b0, x, 1.5, z + .9, G); box(7.6, .2, 2, col, x, 2.6, z - 1.2, G); // nhà + mái hiên
    const sg = plane(5, .6, textTex(sign, hex(col), '#ffdf3a', 160, 20), x, 2.95, z - .62, G); sg.rotation.y = Math.PI;
    const tp = plane(6, 1, textTex(sign, hex(col), '#ffdf3a', 160, 24), x, 3.4, z + 2.2, G); tp.rotation.x = -.9; // biển trên mái nhìn từ phía camera
    for (const s of [-1, 1]) box(.12, 2.6, .12, 0x555555, x + s * 3.6, 1.3, z - 2.1, G);
    if (k === 'tea') { box(2.2, .7, 1, 0x8a5a2a, x - 1, .35, z - 1.1, G); for (const s of [-1, 0, 1]) box(.4, .35, .4, 0x2d6cdf, x - 1 + s * .9, .18, z - 2, G); box(.5, .8, .5, 0xcfcfcf, x + 2, .4, z - .6, G); }
    else { box(3, .9, .1, 0x1a1a1a, x, 1.4, z - .58, G); box(2.6, .6, .05, 0x55aaff, x, 1.45, z - .64, G); }
    for (let ox = -3; ox <= 3; ox += 1.5) C.push({ x: x + ox, z: z + .6, r: 1 });
  }
  for (let x = -21; x <= 21; x += 1.4) if (Math.abs(x) > 3.6) C.push({ x, z: 32.9, r: .7 }); // chừa ngõ xuống khu phố
  buildStreet(G);
  // --- hẻm sau dãy khối 12 ---
  const alley = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 39), paveMat('grey', 6.2, 39)); alley.rotation.x = -Math.PI / 2; alley.position.set(31.1, .012, 1.5); G.add(alley);
  const pass = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), paveMat('grey', 14, 6)); pass.rotation.x = -Math.PI / 2; pass.position.set(27.4, .013, 20.2); G.add(pass);
  box(.4, 2.6, 14.9, 0x8a8478, 34.3, 1.3, -10.65, G); box(.4, 2.6, 22.9, 0x8a8478, 34.3, 1.3, 11.85, G); // chừa lối xuyên dãy C
  box(12.7, 1.6, .5, 0xcfc6b8, 27.95, .8, 23.25, G); box(.5, 1.6, 2.3, 0xcfc6b8, 21.6, .8, 22.1, G); // tường góc hẻm – phố (trước bị dính vào chú thích nên vô hình)
  for (let z = -16; z <= 23.3; z += .9) if (z < -3.6 || z > .8) C.push({ x: 34.3, z, r: .4 }); // chừa lối xuyên dãy C
  for (let x = 21.6; x <= 34.4; x += .8) C.push({ x, z: 23.25, r: .5 });
  for (const sx of [-1, 1]) for (let z = 21.2; z <= 23.3; z += .7) C.push({ x: sx * 21.6, z, r: .5 }); // góc tường nam ngăn lối đi với phố
  for (const [z, col] of [[-9, 0x2a6a3a], [2, 0x3a3a8a], [12, 0x2a6a3a]]) { box(1.4, 1.2, 1, col, 33.5, .6, z, G); C.push({ x: 33.5, z, r: .7 }); } // thùng rác
  for (const z of [-4, 7, 15]) box(.6, .4, .6, 0x1a1a1a, 33.6, .2, z, G);
  const gt = pixTex(48, 20, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = 'bold 10px monospace'; g.fillStyle = '#3cd65a'; g.fillText('BẾN SÔNG', 2, 9); g.fillStyle = '#ff7a1a'; g.fillText('X <3 Y', 8, 18); });
  for (const z of [-6, 9]) { const m = plane(3, 1.2, gt, 28.05, 1.5, z, G); m.rotation.y = Math.PI / 2; m.material.transparent = true; }
  buildB3(G);
}
function buildB3(G) { // nối các dãy, lồng cầu thang, cầu thang lớn, tầng 3, khu thể thao
  const C = HUB.colliders, wall = 0xd8c896, roofC = 0x8a3b2a;
  for (const s of [-1, 1]) {
    box(11, 8, 6, wall, s * 22.5, 4, -25, G); box(6, 8, 5, wall, s * 25, 4, -19.5, G); // khối góc nối 2 dãy
    box(12, .6, 7, roofC, s * 22.5, 8.3, -25, G); box(7, .6, 6, roofC, s * 25, 8.3, -19.5, G);
    for (const y of [FLOOR_H, 2 * FLOOR_H]) { const L = y > 3 ? 2 : 1; HUB.lv[L].push(box(4, .18, 5, 0xcfc2a0, s * 20, y, -19.6, G), box(5, .18, 4, 0xcfc2a0, s * 19.6, y, -20, G)); }
  }
  // lồng cầu thang: khung kính dọc 3 tầng + cửa mỗi tầng
  for (const [x, z] of WELLS) {
    const sideWall = Math.abs(z) < 17, fx = sideWall ? Math.sign(x) * 21.97 : x, fz = sideWall ? z : -21.97, ry = sideWall ? -Math.sign(x) * Math.PI / 2 : 0;
    const g = new THREE.Group(); g.position.set(fx, 0, fz); g.rotation.y = ry; G.add(g);
    box(2.6, 8, .12, 0x9fd0ef, 0, 4, .02, g); for (let y = 1; y < 8; y += 1) box(2.6, .08, .16, 0xe8e0c8, 0, y, .04, g);
    for (let L = 0; L < 3; L++) { box(1.6, 2.2, .14, 0x4a3a2a, 0, L * FLOOR_H + 1.1, .1, g);
      const sg = plane(1.8, .35, textTex('CẦU THANG', '#222', '#ffdf3a', 72, 14), 0, L * FLOOR_H + 2.45, .2, g); }
    for (let L = 0; L < 3; L++) { const r = new THREE.Mesh(new THREE.RingGeometry(.55, .75, 16), new THREE.MeshBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: .7, side: THREE.DoubleSide }));
      r.rotation.x = -Math.PI / 2; r.position.set(x, L * FLOOR_H + .12, z); G.add(r); }
  }
  // cầu thang lớn trước khối 11 (2 vế, chiếu nghỉ giữa)
  const S = STAIRS[0], stone = 0xc9bfa6;
  for (let i = 0; i < 5; i++) { const h = (i + 1) / 5 * FLOOR_H / 2; box(6, h, .6, stone, 0, h / 2, -11.3 - i * .6, G); }
  box(6, FLOOR_H / 2, 1.4, stone, 0, FLOOR_H / 4, -14.7, G);
  for (let i = 0; i < 5; i++) { const h = FLOOR_H / 2 + (i + 1) / 5 * FLOOR_H / 2; box(6, h, .52, stone, 0, h / 2, -15.66 - i * .52, G); }
  for (const sx of [S.x0 - .1, S.x1 + .1]) { // tay vịn 2 bên
    for (const [z, y] of [[-11.2, 0], [-14, FLOOR_H / 2], [-15.4, FLOOR_H / 2], [-17.9, FLOOR_H]]) box(.12, 1, .12, 0x8a7a5a, sx, y + .5, z, G);
    box(.1, .08, 3.2, 0x8a7a5a, sx, FLOOR_H / 4 + 1, -12.6, G).rotation.x = Math.atan2(FLOOR_H / 2, 3);
    box(.1, .08, 1.4, 0x8a7a5a, sx, FLOOR_H / 2 + 1, -14.7, G);
    box(.1, .08, 2.8, 0x8a7a5a, sx, FLOOR_H * .75 + 1, -16.65, G).rotation.x = Math.atan2(FLOOR_H / 2, 2.6);
  }
  // phòng chức năng tầng 3: phòng hội đồng (khối 11) – thư viện ở tầng 3 khối 10 (dựng trong buildFac)
  box(2, 2.3, .25, 0x2a2a4a, 0, 2 * FLOOR_H + 1.15, -21.98, G);
  plane(3.4, .5, textTex('PHÒNG HỘI ĐỒNG', '#2a2a4a', '#ffdf3a', 112, 16), 0, 2 * FLOOR_H + 2.55, -21.83, G);
  { const r = new THREE.Mesh(new THREE.RingGeometry(.55, .75, 16), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .7, side: THREE.DoubleSide }));
    r.rotation.x = -Math.PI / 2; r.position.set(COUNCIL[0], 2 * FLOOR_H + .12, COUNCIL[1]); G.add(r); }
  // --- khu thể thao phía tây (đi qua lối cuối dãy khối 10) ---
  const pass = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), paveMat('grey', 14, 6)); pass.rotation.x = -Math.PI / 2; pass.position.set(-26.8, .013, 20.2); G.add(pass);
  box(12, 1.6, .5, 0xcfc6b8, -27.6, .8, 23.25, G); box(.5, 1.6, 2.3, 0xcfc6b8, -21.6, .8, 22.1, G); box(.4, 1.6, 2.6, 0xcfc6b8, -33.6, .8, 22, G);
  for (let x = -33.6; x <= -21.6; x += .8) C.push({ x, z: 23.25, r: .5 });
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(33, 43), paveMat('grey', 33, 43)); pad.rotation.x = -Math.PI / 2; pad.position.set(-46.5, .011, -1); G.add(pad);
  // sân bóng: cỏ kẻ sọc, vạch đủ, khung thành có lưới
  const turf = pixTex(24, 2, (g) => { for (let i = 0; i < 24; i++) { g.fillStyle = (i >> 1) % 2 ? '#3f8a3a' : '#4a9a44'; g.fillRect(i, 0, 1, 2); } });
  const track = new THREE.Mesh(new THREE.PlaneGeometry(27, 18), lam(0xb0553a)); track.rotation.x = -Math.PI / 2; track.position.set(-44, .012, 6); G.add(track); // đường chạy
  const field = new THREE.Mesh(new THREE.PlaneGeometry(24, 15), lam({ map: turf })); field.rotation.x = -Math.PI / 2; field.position.set(-44, .014, 6); G.add(field);
  const line = (w, d, x, z) => box(w, .02, d, 0xffffff, x, .03, z, G);
  line(24, .12, -44, -1.5); line(24, .12, -44, 13.5); line(.12, 15, -56, 6); line(.12, 15, -32, 6); line(.12, 15, -44, 6);
  { const cc = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.34, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); cc.rotation.x = -Math.PI / 2; cc.position.set(-44, .032, 6); G.add(cc); }
  box(.3, .02, .3, 0xffffff, -44, .035, 6, G);
  for (const s of [-1, 1]) { const gx = -44 + s * 12; // vòng cấm, khu 5m50, chấm phạt đền
    line(.12, 8, gx - s * 3.6, 6); line(3.6, .12, gx - s * 1.8, 2); line(3.6, .12, gx - s * 1.8, 10);
    line(.12, 4.4, gx - s * 1.4, 6); line(1.4, .12, gx - s * .7, 3.8); line(1.4, .12, gx - s * .7, 8.2);
    box(.2, .02, .2, 0xffffff, gx - s * 2.6, .035, 6, G);
    for (const cz of [-1.5, 13.5]) { box(.06, 1.2, .06, 0xdddddd, gx, .6, cz, G); box(.4, .3, .02, 0xff3a3a, gx + s * -.2, 1.05, cz, G); } // cờ góc
  }
  const netT = pixTex(16, 16, (g) => { g.clearRect(0, 0, 16, 16); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 16; i += 3) { g.fillRect(i, 0, 1, 16); g.fillRect(0, i, 16, 1); } }, [3, 2]);
  const netM = new THREE.MeshBasicMaterial({ map: netT, transparent: true, side: THREE.DoubleSide, depthWrite: false });
  for (const gx of [-56, -32]) { const d = gx < -40 ? -1 : 1; // khung thành + lưới
    for (const gz of [4.2, 7.8]) { box(.15, 2, .15, 0xffffff, gx, 1, gz, G); C.push({ x: gx, z: gz, r: .3 }); }
    box(.15, .15, 3.75, 0xffffff, gx, 2, 6, G);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2), netM); back.position.set(gx + d * 1.2, 1, 6); back.rotation.y = Math.PI / 2; G.add(back);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 3.6), netM); top.rotation.x = -Math.PI / 2; top.position.set(gx + d * .6, 2, 6); G.add(top);
    for (const gz of [4.2, 7.8]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2), netM); sd.position.set(gx + d * .6, 1, gz); G.add(sd); }
  }
  for (let x = -61; x <= -32; x += 3) box(.1, 3, .1, 0x666666, x, 1.5, 14.6, G); box(29, .05, .05, 0x666666, -46.5, 3, 14.6, G); // lưới rào sau sân bóng
  for (let i = 0; i < 3; i++) { box(14, .4, .9, i % 2 ? 0xffdf3a : 0x2d6cdf, -44, .2 + i * .4, 15.6 + i * .9, G); box(14, .4 * (i + 1), .9, 0x8a8478, -44, .2 * (i + 1) - .01, 15.6 + i * .9, G).scale.set(1, .98, .98); } // khán đài thấp
  for (let x = -50.5; x <= -37.5; x += 1.2) C.push({ x, z: 15.7, r: .6 });
  // khán đài có mái phía tây
  for (let i = 0; i < 4; i++) { const h = .45 * (i + 1); box(1, h, 12, 0x8a8478, -57.6 - i, h / 2, 6, G); box(1, .12, 12, i % 2 ? 0xff3a3a : 0xeeeeee, -57.6 - i, h + .06, 6, G); }
  box(.3, 3.4, 12.4, 0xcfc6b8, -61.5, 1.7, 6, G);
  for (const z of [0, 6, 12]) box(.2, 4.6, .2, 0x555555, -57.3, 2.3, z, G);
  const sroof = box(5, .2, 13, 0x2d6cdf, -59.3, 4.7, 6, G); sroof.rotation.z = -.18;
  plane(6, .8, textTex('SÂN VẬN ĐỘNG HẮC LONG', '#2d6cdf', '#fff', 192, 20), -57.25, 4.2, 6, G).rotation.y = Math.PI / 2;
  for (let z = -.5; z <= 12.5; z += .9) C.push({ x: -57.5, z, r: .5 });
  // cột đèn sân + bảng tỉ số
  for (const [x, z] of [[-57, -2.4], [-31.4, -2.4], [-31.4, 14]]) { box(.25, 9, .25, 0x777777, x, 4.5, z, G); box(1.4, .7, .4, 0x333333, x, 9.1, z, G); box(1.2, .5, .1, 0xffffcc, x, 9.1, z + .21, G); C.push({ x, z, r: .35 }); }
  for (const sx of [-42.5, -37.5]) box(.2, 4, .2, 0x555555, sx, 2, -3, G);
  box(5.6, 2, .3, 0x1a1a1a, -40, 4, -3, G);
  plane(5.2, 1.6, pixTex(104, 32, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.font = 'bold 11px monospace'; g.textAlign = 'center'; g.fillStyle = '#ffdf3a'; g.fillText('HẮC LONG   KHÁCH', w / 2, 11); g.fillStyle = '#ff4a3a'; g.font = 'bold 14px monospace'; g.fillText('2  :  1', w / 2, 27); }), -40, 4, -2.84, G);
  C.push({ x: -42.5, z: -3, r: .3 }, { x: -37.5, z: -3, r: .3 });
  // nhà thể chất: sàn gỗ, tường có cửa sổ, mái vòm, mặt tiền tam giác, bảng rổ
  const gx0 = -60, gx1 = -36, gz0 = -21, gz1 = -9;
  const wood = pixTex(32, 32, (g) => { for (let y = 0; y < 32; y += 4) { g.fillStyle = (y / 4) % 2 ? '#c08a52' : '#b47e48'; g.fillRect(0, y, 32, 4); g.fillStyle = '#9a6a3a'; g.fillRect((y * 7) % 32, y, 1, 4); g.fillRect(0, y, 32, 1); } }, [6, 3]);
  const floorG = new THREE.Mesh(new THREE.PlaneGeometry(gx1 - gx0, gz1 - gz0), lam({ map: wood })); floorG.rotation.x = -Math.PI / 2; floorG.position.set((gx0 + gx1) / 2, .016, (gz0 + gz1) / 2); G.add(floorG);
  const court = new THREE.Mesh(new THREE.PlaneGeometry(13.4, 6), lam(0x2a7a5a)); court.rotation.x = -Math.PI / 2; court.position.set(-48, .02, -15); G.add(court);
  line(13.4, .1, -48, -18); line(13.4, .1, -48, -12); line(.1, 6, -54.7, -15); line(.1, 6, -41.3, -15); line(.1, 6, -48, -15); line(.1, 6, -51.5, -15); line(.1, 6, -44.5, -15);
  box(.08, .7, 6.2, 0xeeeeee, -48, 1.2, -15, G); for (const z of [-18.1, -11.9]) box(.1, 1.6, .1, 0x555555, -48, .8, z, G);
  const gwin = pixTex(48, 16, (g, w, h) => { g.fillStyle = '#d8c896'; g.fillRect(0, 0, w, h); for (let x = 2; x < w; x += 6) { g.fillStyle = '#3b5c7a'; g.fillRect(x, 3, 4, 6); g.fillStyle = '#7fa6c4'; g.fillRect(x, 3, 1, 2); } g.fillStyle = '#b8a878'; g.fillRect(0, 13, w, 3); }, [2, 1]);
  box(gx1 - gx0, 6, .3, lam({ map: gwin }), (gx0 + gx1) / 2, 3, gz0, G);
  for (const x of [gx0, gx1]) { box(.3, 1.2, gz1 - gz0, 0xd8c896, x, .6, (gz0 + gz1) / 2, G); box(.3, 1.2, 4, 0x6a4a2a, x, 1.8, -13.5, G); } // tường bên + cửa lớn
  for (const x of [gx0, gx1]) for (let z = gz0; z <= gz1; z += .9) C.push({ x, z, r: .4 });
  for (let x = gx0; x <= gx1; x += .9) C.push({ x, z: gz0, r: .4 });
  for (const x of [gx0, -54, -48, -42, gx1]) { box(.5, 6, .5, 0xcfc2a0, x, 3, gz1, G); C.push({ x, z: gz1, r: .35 }); }
  for (const [x, d] of [[-59.4, 1], [-36.6, -1]]) { box(.2, 3.2, .2, 0x555555, x, 1.6, -15, G); box(.1, 1, 1.6, 0xffffff, x + d * .2, 3.2, -15, G); const hoop = new THREE.Mesh(new THREE.TorusGeometry(.3, .04, 4, 10), lam(0xff6a1a)); hoop.rotation.x = Math.PI / 2; hoop.position.set(x + d * .55, 2.8, -15); G.add(hoop); }
  for (let i = 0; i < 2; i++) box(10, .35, .6, 0x2d6cdf, -48, .18 + i * .35, -20.3 + i * .6, G); // ghế dọc tường trong
  const R2 = [], cx2 = (gx0 + gx1) / 2, cz2 = (gz0 + gz1) / 2, W2 = gx1 - gx0 + 1;
  { const arc = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, W2, 12, 1, true, 0, Math.PI), lam({ color: 0x6a8a9a, side: THREE.DoubleSide })); // mái vòm
    arc.rotation.z = Math.PI / 2; arc.scale.set(1, 1, 1); arc.position.set(cx2, 6, cz2); arc.scale.x = 2.6 / 6.6; G.add(arc); R2.push(arc);
    for (const x of [gx0 + 1, cx2, gx1 - 1]) { const rib = new THREE.Mesh(new THREE.TorusGeometry(6.6, .12, 4, 12, Math.PI), lam(0xcfc2a0)); rib.rotation.y = Math.PI / 2; rib.scale.y = 2.6 / 6.6; rib.position.set(x, 6, cz2); G.add(rib); R2.push(rib); } }
  R2.push(box(W2, .5, .4, 0xcfc2a0, cx2, 6, gz1 + .2, G));
  R2.push(plane(10, 1.2, textTex('NHÀ THỂ CHẤT', '#1d3a6a', '#ffdf3a', 128, 16), -48, 5.4, gz1 + .32, G));
  HUB.gymRoof = R2;
  // dãy nhà B (giữa nhà thể chất và sân bóng): cửa 11B, 12B quay ra sân bóng
  const fb = pixTex(48, 16, (g, w, h) => { g.fillStyle = '#e0cf9a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9b98a'; g.fillRect(0, 7, w, 1); for (const y of [2, 10]) for (let x = 2; x < w; x += 6) { if (y === 10 && (Math.abs(x - 8) < 5 || Math.abs(x - 32) < 5)) continue; g.fillStyle = '#3b5c7a'; g.fillRect(x, y, 3, 3); } });
  box(12.5, 5.4, 4, [lam(0xd8c896), lam(0xd8c896), lam(0x8a3b2a), lam(0x8a3b2a), lam({ map: fb }), lam(0xd8c896)], -55.5, 2.7, -6.5, G);
  box(13.2, .5, 4.8, 0x8a3b2a, -55.5, 5.6, -6.5, G);
  plane(5, .8, textTex('DÃY NHÀ B', '#b3121b', '#ffdf3a', 96, 18), -55.5, 6.3, -4.1, G);
  for (let x = -61.5; x <= -49.2; x += .9) C.push({ x, z: -4.75, r: .4 }, { x, z: -8.2, r: .4 });
  C.push({ x: -49.3, z: -6.5, r: .9 });
  // tường bao khu thể thao
  box(.4, 1.6, 43, 0xcfc6b8, -62.3, .8, -1, G); box(26.9, 1.6, .4, 0xcfc6b8, -49.05, .8, -22.4, G); // chừa lối lên vườn sau / nhà đa năng
  box(28.9, 1.6, .4, 0xcfc6b8, -48.05, .8, 21, G); // tường nam khu thể thao (trước vô hình)
  box(.4, 1.6, 4, 0xcfc6b8, -29.8, .8, -20.5, G);
  for (const z of [-20, -6, 8]) { box(1.4, 1.2, 1.4, 0x9d958a, -31, .6, z, G); box(1.2, 1.4, 1.2, 0x3f7a2f, -31, 1.8, z, G); C.push({ x: -31, z, r: .8 }); } // bồn cây
  plane(4, .7, textTex('KHU THỂ THAO', '#2a8a5a', '#fff', 96, 16), -29.9, 2.2, 18.7, G).rotation.y = -Math.PI / 2;
  // dãy nhà C sau hẻm (cửa 10C, 12C mở ra hẻm)
  const fc = pixTex(64, 24, (g, w, h) => { g.fillStyle = '#cdbf94'; g.fillRect(0, 0, w, h); g.fillStyle = '#a89a72'; for (const y of [7, 15]) g.fillRect(0, y, w, 1); for (const y of [2, 10, 18]) for (let x = 2; x < w - 2; x += 5) { g.fillStyle = '#3b5c7a'; g.fillRect(x, y, 3, 3); } g.fillStyle = '#6a6a6a'; g.fillRect(40, 18, 10, 2); });
  const cM = [lam(0xcdbf94), lam({ map: fc }), lam(0x7a3428), lam(0x7a3428), lam(0xcdbf94), lam(0xcdbf94)];
  box(6, 7.5, 18.6, cM, 37.6, 3.75, 9.7, G); box(6, 7.5, 12.8, cM, 37.6, 3.75, -9.6, G); box(6, 4.3, 3.6, cM, 37.6, 5.35, -1.4, G); // lối xuyên tầng trệt (hẻm → nhà xe → cổng sau)
  { const cf = new THREE.Mesh(new THREE.PlaneGeometry(6, 35), paveMat('cement', 6, 35)); cf.rotation.x = -Math.PI / 2; cf.position.set(37.6, .008, 1.5); G.add(cf); }
  { const ps = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 3.6), paveMat('grey', 8.2, 3.6)); ps.rotation.x = -Math.PI / 2; ps.position.set(37.3, .016, -1.4); G.add(ps);
    const wM = lam(0xb8aa80); cM.push(wM); for (const z of [-3.25, .45]) box(6, 3.2, .15, wM, 37.6, 1.6, z, G); box(6, .12, 3.6, 0x9a8c66, 37.6, 3.15, -1.4, G); box(.5, .12, .9, TUBE_M, 37.6, 3.05, -1.4, G);
    for (const [x, r] of [[34.5, -Math.PI / 2], [40.7, Math.PI / 2]]) { const sg = plane(3.2, .55, textTex(x < 37 ? 'LỐI RA NHÀ XE →' : '← HẺM SAU', '#2a3a5a', '#fff', 96, 16), x, 3.45, -1.4, G); sg.rotation.y = r; } }
  const cR = box(6.8, .5, 35.8, 0x7a3428, 37.6, 7.75, 1.5, G); HUB.cFade = { rect: { x0: 33.6, x1: 41.4, z0: -3.4, z1: .6 }, mats: [...cM, cR.material], o: 1 }; // đứng trong lối xuyên: dãy C mờ đi
  { const sg = plane(5, .8, textTex('DÃY NHÀ C', '#b3121b', '#ffdf3a', 96, 18), 34.55, 5.6, 1.5, G); sg.rotation.y = -Math.PI / 2; }
  buildOutDoors(G);
  // bàn đá họp hội nghị trùm trường (cạnh căng tin)
  box(2.2, .75, 1.3, 0x9d958a, HALL.x, .38, HALL.z, G); for (const [dx, dz] of [[-1.6, 0], [1.6, 0], [0, -1.1], [0, 1.1]]) box(.6, .45, .6, 0x8a8478, HALL.x + dx, .23, HALL.z + dz, G);
  C.push({ x: HALL.x, z: HALL.z, r: 1 });
  HUB.hallRing = new THREE.Mesh(new THREE.RingGeometry(2, 2.3, 32), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false }));
  HUB.hallRing.rotation.x = -Math.PI / 2; HUB.hallRing.position.set(HALL.x, .05, HALL.z); HUB.hallRing.visible = false; G.add(HUB.hallRing);
  buildB4(G); buildHoiFlags(G);
}
// ---------- Mở rộng đợt 1: vườn sau + bể nước, nhà đa năng + sân khấu, căng tin trong nhà + bếp, nhà xe + cổng sau ----------
const LAMP_M = new THREE.MeshLambertMaterial({ color: 0xfff2c0, emissive: 0x000000 }), TUBE_M = new THREE.MeshLambertMaterial({ color: 0xf4f8ff, emissive: 0x000000 });
HUB.lamps = []; HUB.roofs = []; HUB.desks = []; HUB.steam = []; HUB.flames = [];
const AREAS = [ // [tên khu, x0, x1, z0, z1] – khu đầu tiên chứa Phong là khu đang đứng
  ['NHÀ ĐA NĂNG', -60, -40, -46.5, -31.5], ['CĂNG TIN', 37, 53, -46.5, -34.5], ['NHÀ XE · CỔNG SAU', 41, 57, -29, 23.2],
  ['VƯỜN SAU · BỂ NƯỚC', -28, 28.9, -48, -28.4], ['LỐI SAU NHÀ THỂ CHẤT', -62.5, -28, -48, -21.3], ['NHÀ THỂ CHẤT', -60, -36, -21, -9],
  ['KHU THỂ THAO', -62.5, -29, -22.5, 21], ['HẺM SAU', 28.9, 41, -48, 23.2], ['SÂN TRƯỜNG', -22, 22, -22, 20.6], ['PHỐ TRƯỚC CỔNG', -22, 22, 20.6, 26 + SZ + .5],
  ['NGÕ CHỢ', -3, 3, 26 + SZ, 32 + SZ], ['ĐƯỜNG LIÊN TRƯỜNG', -34, 34, 32 + SZ, 44 + SZ], ['NGÕ HẺM', -40, 40, 43.5 + SZ, 60 + SZ]];
function fightArea(box) { // bản 111: khung đánh mở ra cả khu đang đứng (sân trường, khu thể thao, hẻm…); chỉ tường nhà thật chặn
  const cx = (box.x0 + box.x1) / 2, cz = (box.z0 + box.z1) / 2, A = AREAS.find((A) => cx >= A[1] && cx <= A[2] && cz >= A[3] && cz <= A[4]); if (!A) return box;
  const rects = [{ x0: box.x0, x1: box.x1, z0: box.z0, z1: box.z1 }];
  for (const r of HUB_RECTS) { const x0 = Math.max(r.x0, A[1]), x1 = Math.min(r.x1, A[2]), z0 = Math.max(r.z0, A[3]), z1 = Math.min(r.z1, A[4]); if (x1 - x0 > 1.5 && z1 - z0 > 1.5) rects.push({ x0, x1, z0, z1 }); }
  return { x0: Math.min(...rects.map((r) => r.x0)), x1: Math.max(...rects.map((r) => r.x1)), z0: Math.min(...rects.map((r) => r.z0)), z1: Math.max(...rects.map((r) => r.z1)), rects, box };
}
const areaAt = (x, z) => { for (const A of AREAS) if (x >= A[1] && x <= A[2] && z >= A[3] && z <= A[4]) return A[0]; return null; };
function instB(geo, mat, L) { // InstancedMesh: L = [[x, y, z, ry, màu?]]
  const m = new THREE.InstancedMesh(geo, mat, L.length), o = new THREE.Object3D();
  L.forEach((a, i) => { o.position.set(a[0], a[1], a[2]); o.rotation.set(0, a[3] || 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (a[4] != null) m.setColorAt(i, new THREE.Color(a[4])); });
  if (m.instanceColor) m.instanceColor.needsUpdate = true; m.frustumCulled = false; return m;
}
function buildB4(G) {
  const C = HUB.colliders, flat = (w, d, c, x, z, y = .012) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof c === 'number' ? lam(c) : c); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); G.add(m); return m; };
  HUB_RECTS.push({ x0: -61.8, x1: 56, z0: -47, z1: -28.6 }, { x0: -35.6, x1: -30.2, z0: -29, z1: -21.3 }, { x0: 28.9, x1: 33.4, z0: -29, z1: -15.5 },
    { x0: 41, x1: 56, z0: -29, z1: 22.7 }, { x0: 33, x1: 42, z0: 19.4, z1: 22.7 }, { x0: 33.2, x1: 41.4, z0: -3.1, z1: .3 });
  const colLine = (x0, z0, x1, z1, r = .4) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.ceil(L / (r * 1.5))); for (let i = 0; i <= n; i++) C.push({ x: x0 + (x1 - x0) * i / n, z: z0 + (z1 - z0) * i / n, r }); };
  const wall = (x0, z0, x1, z1, h, mat, gap, col = true) => { // tường thẳng theo trục x hoặc z, gap = [a, b] khe cửa theo trục đó
    const ax = Math.abs(x1 - x0) > Math.abs(z1 - z0), a0 = ax ? x0 : z0, a1 = ax ? x1 : z1, out = [];
    for (const [a, b] of gap ? [[a0, gap[0]], [gap[1], a1]] : [[a0, a1]]) { if (b - a < .05) continue;
      const m = ax ? box(b - a, h, .3, mat, (a + b) / 2, h / 2, z0, G) : box(.3, h, b - a, mat, x0, h / 2, (a + b) / 2, G); out.push(m);
      if (col) ax ? colLine(a, z0, b, z0) : colLine(x0, a, x0, b); }
    return out; };
  const lamp = (x, z, light) => { box(.16, 4.2, .16, 0x4a4a4a, x, 2.1, z, G); box(.9, .1, .1, 0x4a4a4a, x + .4, 4.15, z, G); const h = new THREE.Mesh(new THREE.BoxGeometry(.5, .18, .3), LAMP_M); h.position.set(x + .8, 4.05, z); G.add(h);
    C.push({ x, z, r: .25 }); if (light) { const L = new THREE.PointLight(0xffd8a0, 0, 16, 1.4); L.position.set(x + .8, 3.8, z); G.add(L); HUB.lamps.push(L); } };
  const tree = (x, z, k = 'bang', s = 1) => {
    const sw = (m, k2 = .06) => { (HUB.sway || (HUB.sway = [])).push([m, m.position.x, m.position.z, x * .3 + z * .2, k2 * s]); return m; };
    if (k === 'bang') { box(.8 * s, 3.4 * s, .8 * s, 0x5a3a1e, x, 1.7 * s, z, G); for (const [w, y, c] of [[5.6, 3.6, 0x3f7a2f], [4.4, 4.5, 0x4a8a36], [3, 5.3, 0x569a3e]]) sw(box(w * s, .9 * s, w * s, c, x, y * s, z, G), y * .02); }
    else if (k === 'phuong') { box(.6 * s, 3 * s, .6 * s, 0x6a4a2a, x, 1.5 * s, z, G); sw(box(4.2 * s, 1.2 * s, 4.2 * s, 0x4a8a3a, x, 3.4 * s, z, G)); sw(box(3.4 * s, .8 * s, 3.4 * s, 0x5a9a42, x, 4.3 * s, z, G), .09);
      for (let i = 0; i < 9; i++) box(.5 * s, .3 * s, .5 * s, 0xe0402a, x + rand(-1.8, 1.8) * s, (3.9 + rand(0, .9)) * s, z + rand(-1.8, 1.8) * s, G); }
    else { box(.35, 5, .35, 0x8a7a5a, x, 2.5, z, G); for (let i = 0; i < 5; i++) { const l = box(2.4, .1, .5, 0x3f8a3a, x, 5, z, G); l.rotation.y = i * 1.25; l.rotation.z = .25; } }
    C.push({ x, z, r: .6 * s });
  };
  const desk = (g, x, z, r) => { g.position.set(x, 0, z); G.add(g); const col = { x, z, r }; C.push(col); HUB.desks.push({ g, col, down: false, home: [x, z] }); };
  const fade = (rect, ms) => { const L = ms.flat(); for (const m of L) m.material = m.material.clone(); HUB.roofs.push({ rect, ms: L }); };
  // --- tường bao mới: rêu phong phía bắc, phía đông có cổng sau ---
  const moss = lam({ map: pixTex(32, 16, (g, w, h) => { g.fillStyle = '#c9c0a8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = pick(['#6f8a4a', '#5a7a3a', '#8a9a6a', '#a8a088']); g.fillRect(rand(0, w) | 0, (h - rand(0, h) ** 1.4 / 2) | 0, 1 + (Math.random() * 2 | 0), 1); }
    g.fillStyle = '#9a927e'; g.fillRect(0, 0, w, 1); }, [30, 1]) });
  wall(-62.5, -47.6, 57, -47.6, 2.4, moss); wall(-62.3, -47.6, -62.3, -22.4, 1.6, 0xcfc6b8); wall(56.8, -47.6, 56.8, 23.1, 2.4, moss, [-3.5, 2.5]); wall(33, 23.1, 57, 23.1, 1.6, 0xcfc6b8);
  for (const [x, z, t, c] of [[-20, -47.42, 'HẮC LONG', '#c8141d'], [-8.5, -47.42, 'CẤM HÚT THUỐC', '#2a2a2a'], [22, -47.42, 'TÙNG ♥ ???', '#2d6cdf'], [-45, -47.42, 'BÁ VƯƠNG', '#a020a0']]) { const p = plane(4, 1, textTex(t, 'rgba(0,0,0,0)', c, 128, 32), x, 1.2, z, G); p.material.transparent = true; }
  // --- lối sau nhà thể chất + sân trước nhà đa năng (lát gạch) ---
  const pave = lam({ map: pixTex(16, 16, (g) => { g.fillStyle = '#a49c8e'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#8f887a'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); g.fillRect(8, 8, 8, 1); g.fillRect(8, 8, 1, 8); }, [17, 4]) });
  flat(34, 2.7, paveMat('grey', 34, 2.7), -45, -29.9); flat(5.4, 8, paveMat('grey', 5.4, 8), -32.9, -25.2); flat(4.6, 13.6, paveMat('grey', 4.6, 13.6), 31.15, -22.3); flat(15, 51.7, paveMat('cement', 15, 51.7), 48.5, -3.15, .011); flat(9, 3.4, paveMat('grey', 9, 3.4), 37.5, 21); void pave;
  // --- VƯỜN SAU: cỏ, lối mòn, bể nước cũ, bồn hoa, cây bàng/phượng, góc khuất ---
  flat(56.9, 16.2, paveMat('stone', 56.9, 16.2), -.55, -39.4, .011); flat(54.6, 2, paveMat('grey', 54.6, 2), -.7, -29.6, .013);
  for (const [w, d, x, z] of [[50, 1.8, -2, -38.2], [1.8, 7, 8, -34.2], [1.8, 6, -16, -42.2], [10, 1.8, 34, -38.6], [8, 1.8, -32, -36]]) flat(w, d, paveMat('grey', w, d), x, z, .014);
  for (const x of [-21, -10, 10, 21]) { box(1.2, .8, .3, 0x5a3a2a, x, 1.4, -28.02, G); box(.08, 5.2, .08, 0x777777, x + 1, 2.6, -28.02, G); } // cửa sau dãy 11 + ống nước
  for (const [x, y] of [[-16, 2.7], [-4, 2.7], [4, 5.4], [14, 2.7], [-12, 5.4], [18, 5.4]]) box(1, .7, .5, 0xdedede, x, y, -27.85, G); // cục nóng điều hoà
  { const bx = 8, bz = -41.6; for (const [w, d, x, z] of [[6.2, .35, 0, -1.85], [6.2, .35, 0, 1.85], [.35, 3.4, -2.95, 0], [.35, 3.4, 2.95, 0]]) { box(w, 1.1, d, 0x9a968a, bx + x, .55, bz + z, G); box(w + .04, .08, d + .04, 0x5a7a3a, bx + x, 1.12, bz + z, G); }
    const wt = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.4), new THREE.MeshLambertMaterial({ color: 0x3a6a7a, transparent: true, opacity: .85 })); wt.rotation.x = -Math.PI / 2; wt.position.set(bx, .95, bz); G.add(wt); HUB.water = wt;
    box(.2, 1.6, .2, 0x777777, bx - 3.3, .8, bz - 1.5, G); box(.6, .1, .1, 0x777777, bx - 3.05, 1.55, bz - 1.5, G); // vòi nước
    colLine(bx - 3, bz - 1.85, bx + 3, bz - 1.85, .45); colLine(bx - 3, bz + 1.85, bx + 3, bz + 1.85, .45); colLine(bx - 3, bz - 1.8, bx - 3, bz + 1.8, .45); colLine(bx + 3, bz - 1.8, bx + 3, bz + 1.8, .45);
    plane(3, .5, textTex('BỂ NƯỚC – CẤM TẮM', '#2a4a5a', '#fff', 112, 18), bx, 1.6, bz + 1.9, G); }
  for (const [x, z] of [[-6, -33], [-2, -44.2], [18, -33.5], [-22, -33]]) { box(3, .55, 1, 0xa0503a, x, .28, z, G); box(2.8, .1, .8, 0x4a3020, x, .56, z, G); for (let i = 0; i < 6; i++) box(.22, .3, .22, pick([0xe04040, 0xffd040, 0xff80c0, 0xffffff]), x - 1.1 + i * .44, .75, z + rand(-.2, .2), G); colLine(x - 1.3, z, x + 1.3, z, .5); }
  for (const [x, z, ry] of [[-12, -35.8, 0], [2, -35.8, 0], [16, -40.5, Math.PI / 2], [-8, -45, Math.PI]]) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g); box(2.4, .2, .7, 0x8f8f8f, 0, .55, 0, g); for (const s of [-1, 1]) box(.3, .45, .6, 0x7a7a7a, s * .9, .23, 0, g); C.push({ x, z, r: .7 }); }
  for (const [x, z, k, s] of [[-25, -35, 'bang', 1.15], [-14, -46, 'phuong', 1], [-4, -31.5, 'cau'], [14, -46, 'bang', 1], [24, -36, 'phuong', 1.1], [-20, -42, 'bang', .9], [20, -44, 'cau'], [-30, -45, 'phuong', 1], [26, -30.5, 'cau'], [-52, -29.8, 'cau'], [-38, -45, 'bang', 1], [35, -30.5, 'phuong', .9]]) tree(x, z, k, s);
  // góc khuất: ghế nhựa đổ, gạch, lon, xe rùa, đống lá
  { const x = -25.5, z = -44.6; const ch = box(.5, .45, .5, 0x2d6cdf, x, .3, z, G); ch.rotation.z = 1.2; box(.9, .35, .45, 0xa04a30, x + 1.4, .18, z + .6, G); box(.9, .35, .45, 0xa04a30, x + 1.4, .53, z + .6, G);
    for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .2, 6), lam(pick([0xd0d0d0, 0xc04030, 0x30a040]))); l.position.set(x + rand(-1, 1), .1, z + rand(-.8, .8)); l.rotation.z = Math.random() < .5 ? Math.PI / 2 : 0; G.add(l); }
    box(1.2, .4, .7, 0x6a6a6a, x + 3.4, .45, z - .3, G); box(.1, .1, 1, 0x5a3a1e, x + 3.4, .5, z + .5, G); C.push({ x: x + 3.4, z: z - .3, r: .6 });
    for (let i = 0; i < 4; i++) box(rand(.8, 1.4), .12, rand(.6, 1), pick([0x8a6a2a, 0x7a5a20, 0x9a7a30]), 2 + rand(-6, 6), .06, -36 + rand(-3, 3), G); }
  for (const [x, z] of [[-20, -37.2], [-4, -37.2], [12, -37.2], [-36, -33], [33, -36]]) lamp(x, z, true);
  // --- NHÀ ĐA NĂNG + SÂN KHẤU ---
  { const x0 = -60, x1 = -40, z0 = -46.5, z1 = -31.5, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const hw = lam({ map: pixTex(48, 16, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3121b'; g.fillRect(0, h - 2, w, 2); for (let x = 3; x < w - 2; x += 8) { g.fillStyle = '#3b5c7a'; g.fillRect(x, 4, 4, 6); g.fillStyle = '#7fa6c4'; g.fillRect(x, 4, 1, 2); } }, [2, 1]) });
    const wood = lam({ map: pixTex(32, 32, (g) => { for (let y = 0; y < 32; y += 4) { g.fillStyle = (y / 4) % 2 ? '#b8865a' : '#ad7c50'; g.fillRect(0, y, 32, 4); g.fillStyle = '#946a42'; g.fillRect((y * 7) % 32, y, 1, 4); } }, [5, 4]) });
    flat(x1 - x0, z1 - z0, wood, cx, cz, .015);
    wall(x0, z0, x1, z0, 5.2, hw); wall(x0, z0, x0, z1, 5.2, hw); wall(x1, z0, x1, z1, 5.2, hw);
    const sw = wall(x0, z1, x1, z1, 5.2, hw, [-46, -42]); const lint = box(4, 1.6, .3, 0xe8dcc0, -44, 4.4, z1, G);
    const sg = plane(7, 1, textTex('NHÀ ĐA NĂNG', '#b3121b', '#ffdf3a', 160, 22), -50, 4.2, z1 + .17, G); box(4.6, .2, 1.4, 0xb3121b, -44, 3.7, z1 + .6, G); // mái che cửa
    for (const s of [-1, 1]) { box(.3, 3.6, .3, 0xcfc2a0, -44 + s * 2.2, 1.8, z1 + 1.2, G); }
    const rf = []; for (const s of [-1, 1]) { const r = box(x1 - x0 + 1, .3, 8.6, 0x8a3b2a, cx, 6.15, cz + s * 3.9, G); r.rotation.x = s * .42; rf.push(r); }
    rf.push(box(x1 - x0 + 1, .4, .5, 0x6a2a1a, cx, 7.7, cz, G));
    fade({ x0, x1, z0, z1: z1 + .6 }, [rf, sw, lint, sg]);
    // sân khấu, phông đỏ, băng rôn, bục phát biểu, loa, cờ
    box(18, .9, 3.6, 0x6a3a22, -50, .45, -44.5, G); box(18, .08, 3.7, 0x8a4a2a, -50, .92, -44.5, G); colLine(-59, -42.5, -41, -42.5, .45);
    for (let i = 0; i < 3; i++) box(1.4, .3 * (i + 1), .4, 0x7a4a2a, -58, .15 * (i + 1), -42.4 + i * -.4 + 1.2, G);
    const cur = lam({ map: pixTex(32, 8, (g) => { for (let x = 0; x < 32; x++) { g.fillStyle = x % 4 < 2 ? '#a0101a' : '#c8141d'; g.fillRect(x, 0, 1, 8); } }, [4, 1]) });
    box(18, 4.2, .2, cur, -50, 3, -46.25, G); for (const s of [-1, 1]) box(1.6, 4.2, .4, cur, -50 + s * 8.4, 3, -45.9, G); box(18.4, .6, .5, 0xffd23a, -50, 5.1, -46.1, G);
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 24; const ct = new THREE.CanvasTexture(cv); ct.magFilter = THREE.NearestFilter;
    HUB.stageBan = { cv, ct, m: plane(12, 1.15, ct, -50, 4.2, -46.08, G) }; stageText('');
    box(.9, 1.15, .6, 0x7a4a2a, -46, 1.48, -43.3, G); box(.4, .3, .05, 0xffd23a, -46, 1.6, -42.98, G); // bục
    for (const s of [-1, 1]) { box(.9, 1.5, .8, 0x1a1a1a, -50 + s * 8.6, 1.65, -43.4, G); for (const y of [1.3, 2]) { const sp = new THREE.Mesh(new THREE.CircleGeometry(.25, 10), lam(0x444444)); sp.position.set(-50 + s * 8.6, y, -42.99); G.add(sp); } }
    for (const s of [-1, 1]) { box(.08, 3.2, .08, 0xdddddd, -50 + s * 6.6, 2.5, -45.7, G); box(1, .65, .04, s < 0 ? 0xda251d : BAND, -50 + s * 6.6 + .5, 3.7, -45.7, G); }
    // ghế: ngày thường xếp chồng sát tường, ngày lễ bày thành hàng
    const seat = new THREE.BoxGeometry(.5, .08, .5), back = new THREE.BoxGeometry(.5, .5, .06), leg = new THREE.BoxGeometry(.42, .42, .42), cm = lam(0xffffff), dm = lam(0x333333);
    const rows = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 16; c++) if (c !== 7 && c !== 8) rows.push([-57.8 + c * 1.04, 0, -40.2 + r * 1.15, 0, c < 8 ? 0x2d6cdf : 0xc8141d]);
    const gR = new THREE.Group(); G.add(gR); gR.add(instB(seat, cm, rows.map((a) => [a[0], .45, a[2], 0, a[4]])), instB(back, cm, rows.map((a) => [a[0], .72, a[2] + .22, 0, a[4]])), instB(leg, dm, rows.map((a) => [a[0], .21, a[2], 0])));
    const stk = []; for (let i = 0; i < 6; i++) for (let k = 0; k < 7; k++) stk.push([-59.2, .45 + k * .14, -40 + i * 1.3, Math.PI / 2, i % 2 ? 0x2d6cdf : 0xc8141d]);
    const gS = new THREE.Group(); G.add(gS); gS.add(instB(seat, cm, stk), instB(back, cm, stk.map((a) => [a[0] + .22, a[1] + .27, a[2], a[3], a[4]])));
    HUB.hallChairs = { rows: gR, stack: gS }; gR.visible = false;
    for (const z of [-40, -35]) box(.12, .12, 2.4, TUBE_M, -50, 4.9, z, G);
    C.push({ x: -59.2, z: -36.8, r: .6 }, { x: -59.2, z: -39.4, r: .6 }, { x: -59.2, z: -34.2, r: .6 });
  }
  // --- CĂNG TIN TRONG NHÀ + BẾP ---
  { const x0 = 37, x1 = 53, z0 = -46.5, z1 = -34.5, cx = 45, cz = -40.5;
    const tile = lam({ map: pixTex(8, 8, (g) => { g.fillStyle = '#e8ecee'; g.fillRect(0, 0, 8, 8); g.fillStyle = '#5aa0a0'; g.fillRect(0, 0, 4, 4); g.fillRect(4, 4, 4, 4); }, [16, 12]) });
    const cw = lam({ map: pixTex(32, 16, (g, w, h) => { g.fillStyle = '#f0e6cc'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8a23a'; g.fillRect(0, h - 4, w, 4); for (let x = 3; x < w - 3; x += 9) { g.fillStyle = '#3b5c7a'; g.fillRect(x, 3, 5, 5); } }, [2, 1]) });
    flat(x1 - x0, z1 - z0, tile, cx, cz, .016);
    wall(x0, z0, x1, z0, 3.8, cw); wall(x1, z0, x1, z1, 3.8, cw); const ww = wall(x0, z0, x0, z1, 3.8, cw, [-40, -37.4]);
    const sw = wall(x0, z1, x1, z1, 3.8, cw, [41, 44.5]); const lt = [box(3.5, .9, .3, 0xf0e6cc, 42.75, 3.35, z1, G), box(.3, .9, 2.6, 0xf0e6cc, x0, 3.35, -38.7, G)];
    const rf = [box(x1 - x0 + .6, .3, z1 - z0 + .6, 0x6a6a72, cx, 3.95, cz, G)];
    const sg = plane(5, .9, textTex('CĂNG TIN', '#e8a23a', '#fff', 128, 24), 47.5, 3.05, z1 + .17, G); const aw = box(4.4, .15, 1.6, 0xc8141d, 42.75, 2.6, z1 + .8, G);
    fade({ x0, x1, z0, z1: z1 + .6 }, [rf, sw, lt, sg, ww, aw]);
    box(10, 1.05, .8, 0xd0d8dc, 47.5, .53, -42, G); box(10, .1, .9, 0x9aa4a8, 47.5, 1.08, -42, G); colLine(42.6, -42, 52.4, -42, .45);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(4, .5, .6), new THREE.MeshLambertMaterial({ color: 0xbfe0ef, transparent: true, opacity: .4 })); glass.position.set(46, 1.38, -42); G.add(glass);
    for (let i = 0; i < 8; i++) box(.4, .14, .3, pick([0xffcc33, 0xd08040, 0xf0f0e0, 0x80c060, 0xff7744]), 44.4 + i * .5, 1.2, -42, G);
    for (const x of [49.4, 50.6, 51.8]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .5, 10), lam(0x30a0c0)); c.position.set(x, 1.38, -42); G.add(c); } // bình trà đá
    // bếp
    for (const x of [44, 47]) { box(1.6, .9, .8, 0x5a5a62, x, .45, -45.9, G); const pot = new THREE.Mesh(new THREE.CylinderGeometry(.35, .3, .45, 10), lam(0xb0b0b8)); pot.position.set(x, 1.13, -45.9); G.add(pot);
      const fl = new THREE.Mesh(new THREE.BoxGeometry(.5, .06, .5), new THREE.MeshBasicMaterial({ color: 0x4a8aff })); fl.position.set(x, .92, -45.9); G.add(fl); HUB.flames.push(fl);
      for (let k = 0; k < 3; k++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(.35, .35), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .4, depthWrite: false })); st.position.set(x, 1.5 + k * .4, -45.9); G.add(st); HUB.steam.push({ m: st, x, t: k / 3 }); } }
    box(1, 2, .8, 0xf4f4f4, 51.8, 1, -45.9, G); box(.06, .5, .05, 0x888888, 51.4, 1.3, -45.48, G); // tủ lạnh
    box(1.8, 1.8, .45, 0x8a6a4a, 49.6, .9, -46.15, G); for (let i = 0; i < 6; i++) box(.3, .1, .3, 0xffffff, 48.95 + (i % 3) * .65, .7 + (i >> 1 & 1) * .6 + .02, -46, G); // chạn bát
    box(1.6, .9, .7, 0xc8ccd0, 39.4, .45, -45.95, G); box(.08, .5, .08, 0x888888, 39.4, 1.1, -46.2, G); // bồn rửa
    for (const x of [40.8, 41.4]) { const gas = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .7, 10), lam(0xc8141d)); gas.position.set(x, .35, -46); G.add(gas); }
    box(.7, .5, .5, 0xe8e0c0, 42.6, .25, -46, G); box(.7, .5, .5, 0xe8e0c0, 42.6, .75, -46, G); // bao gạo
    C.push({ x: 44, z: -45.9, r: .7 }, { x: 47, z: -45.9, r: .7 }, { x: 51.8, z: -45.9, r: .6 }, { x: 49.6, z: -46, r: .6 }, { x: 39.4, z: -45.9, r: .7 });
    plane(6, 1.2, textTex('THỰC ĐƠN: BÁNH MÌ · XÔI GÀ · MÌ TÔM · TRÀ ĐÁ', '#2a3a2a', '#fff', 256, 22), 47.5, 2.6, -46.32, G);
    for (const x of [41, 45, 49]) box(2.4, .1, .12, TUBE_M, x, 3.75, -40, G);
    // bàn ăn + ghế băng: đổ được khi người văng trúng
    for (const x of [39.8, 44.3, 48.8]) for (const z of [-39.6, -36.4]) { const g = new THREE.Group(); box(2.6, .08, 1.1, 0xd8c8a8, 0, .75, 0, g); for (const s of [-1, 1]) for (const t of [-1, 1]) box(.08, .72, .08, 0x666666, s * 1.15, .36, t * .45, g);
      for (const t of [-1, 1]) box(2.4, .08, .35, 0x8a6a4a, 0, .42, t * .85, g); if (Math.random() < .7) box(.3, .1, .3, pick([0xffcc33, 0xf0f0e0]), rand(-.8, .8), .84, 0, g); desk(g, x, z, 1.05); }
    flat(.8, 1.2, 0x5a3a2a, 37.4, -38.7, .02); }
  // --- NHÀ XE + CỔNG SAU + PHÒNG BẢO VỆ ---
  { const tin = lam({ map: pixTex(16, 4, (g) => { for (let x = 0; x < 16; x++) { g.fillStyle = x % 2 ? '#8a9aa8' : '#a8b4c0'; g.fillRect(x, 0, 1, 4); } }, [10, 1]) });
    const shelter = (x, za, zb, side) => { const r = box(3.6, .1, zb - za, tin, x, 2.75, (za + zb) / 2, G); r.rotation.z = side * .08;
      for (let z = za + .3; z <= zb; z += 4) for (const dx of [-1.6, 1.6]) box(.15, 2.7, .15, 0x555555, x + dx, 1.35, z, G);
      for (let z = za + 1; z < zb; z += 4) box(.1, .08, 1.6, TUBE_M, x, 2.62, z, G); colLine(x - side * 1.1, za, x - side * 1.1, zb, .5); };
    shelter(43.6, -26, 18, 1); shelter(54, -26, -5, -1); shelter(54, 5.6, 18, -1);
    const bikes = [], motos = [];
    const add = (x, z, ry) => (Math.random() < .55 ? motos : bikes).push([x, 0, z, ry, pick([0xc8141d, 0x2d6cdf, 0x222222, 0xe0e0e0, 0x2a8a5a, 0xd0a020])]);
    for (let z = -25.4; z < 17.6; z += 1.05) if (Math.random() < .88) add(43.8, z, 0);
    for (let z = -25.4; z < 17.6; z += 1.05) if ((z < -5.4 || z > 6) && Math.random() < .8) add(53.8, z, Math.PI);
    const BG = (w, h, d) => new THREE.BoxGeometry(w, h, d), WG = (r) => { const g = new THREE.CylinderGeometry(r, r, .08, 10); g.rotateX(Math.PI / 2); return g; }, cm = lam(0xffffff);
    const off = (L, dx, y) => L.map((a) => [a[0] + Math.cos(a[3]) * dx, y, a[2] - Math.sin(a[3]) * dx, a[3], a[4]]);
    G.add(instB(BG(1.3, .42, .38), cm, motos.map((a) => [a[0], .62, a[2], a[3], a[4]])), instB(BG(.6, .1, .32), lam(0x1a1a1a), motos.map((a) => [a[0], .88, a[2], a[3]])),
      instB(WG(.3), lam(0x1a1a1a), [...off(motos, .55, .3), ...off(motos, -.55, .3)].map((a) => [a[0], a[1], a[2], a[3]])), instB(BG(.08, .08, .7), lam(0x888888), off(motos, .6, 1.05).map((a) => [a[0], a[1], a[2], a[3]])),
      instB(BG(1.05, .06, .06), cm, bikes.map((a) => [a[0], .62, a[2], a[3], a[4]])), instB(WG(.32), lam(0x222222), [...off(bikes, .5, .33), ...off(bikes, -.5, .33)].map((a) => [a[0], a[1], a[2], a[3]])),
      instB(BG(.06, .5, .06), cm, bikes.map((a) => [a[0], .5, a[2], a[3], a[4]])), instB(BG(.24, .05, .14), lam(0x111111), off(bikes, -.25, .88)));
    // vài xe máy dựng ngoài lối đi: người văng trúng thì đổ "RẦM"
    for (const [x, z, ry] of [[46.2, -16, 0], [51.4, 9, Math.PI], [46.3, 12.5, 0], [51.2, -20, Math.PI]]) { const g = new THREE.Group(); g.rotation.y = ry; const c = pick([0xc8141d, 0x2d6cdf, 0x222222]);
      box(1.3, .42, .38, c, 0, .62, 0, g); box(.6, .1, .32, 0x1a1a1a, -.1, .88, 0, g); for (const dx of [-.55, .55]) { const w = new THREE.Mesh(WG(.3), lam(0x1a1a1a)); w.position.set(dx, .3, 0); g.add(w); } box(.08, .08, .7, 0x888888, .6, 1.05, 0, g); desk(g, x, z, .75); }
    // cổng sau: cột + cửa song sắt kéo (đóng), biển
    for (const z of [-3.9, 2.9]) { box(.8, 2.8, .8, 0x9d958a, 56.8, 1.4, z, G); C.push({ x: 56.6, z, r: .5 }); }
    for (let z = -3.4; z <= 2.45; z += .3) box(.06, 2.1, .06, 0x3a3a40, 56.75, 1.1, z, G); for (const y of [.15, 1.1, 2.1]) box(.1, .1, 6, 0x3a3a40, 56.75, y, -.5, G); colLine(56.6, -3.5, 56.6, 2.5, .4);
    { const p = plane(3.2, .6, textTex('CỔNG SAU', '#2a2a2a', '#ffdf3a', 96, 18), 56.55, 3.1, -.5, G); p.rotation.y = -Math.PI / 2; }
    { const bx = 54.2, bz = 4.3; box(2, 2.4, 1.8, 0xe8e0c8, bx, 1.2, bz, G); box(2.3, .15, 2.1, 0x2a5a8a, bx, 2.48, bz, G); box(.06, .7, 1.2, 0x7fa6c4, bx - 1.02, 1.5, bz, G);
      const p = plane(1.8, .35, textTex('BẢO VỆ', '#2a5a8a', '#fff', 64, 14), bx - 1.03, 2.1, bz, G); p.rotation.y = -Math.PI / 2; C.push({ x: bx, z: bz, r: 1.2 }); }
    { const p = plane(5, .8, textTex('NHÀ XE HỌC SINH', '#2a5a8a', '#fff', 128, 20), 48.8, 3.4, -27.4, G); box(.15, 3.4, .15, 0x555555, 46.3, 1.7, -27.4, G); box(.15, 3.4, .15, 0x555555, 51.3, 1.7, -27.4, G); }
    for (const [x, z, r] of [[48, -12, 1.1], [50, 4, .9], [47.5, 15, 1.2]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 16), new THREE.MeshBasicMaterial({ color: 0x22262c, transparent: true, opacity: .6 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .02, z); G.add(m); }
    for (const [x, z] of [[48.8, -22], [48.8, -2], [48.8, 16]]) lamp(x, z, true); }
  // --- sân chính & hẻm: chi tiết dày thêm ---
  const poster = (t, bg, fg, x, y, z, ry) => { const p = plane(1.4, .9, textTex(t, bg, fg, 64, 40), x, y, z, G); p.rotation.y = ry; };
  for (const [t, bg, x, z] of [['TUYỂN ĐỘI BÓNG', '#2a8a5a', -21.7, 9], ['CLB VÕ', '#b3121b', -21.7, -9.5], ['THI HSG', '#2d6cdf', 21.7, -9], ['HIẾN MÁU', '#c8141d', 21.7, 10]]) poster(t, bg, '#fff', x, 1.6, z, x < 0 ? Math.PI / 2 : -Math.PI / 2);
  for (const [x, z] of [[-17, 18.4], [17, -19.5], [-19.5, -7], [19.5, 4]]) { box(.5, .5, .5, 0x9a5a3a, x, .25, z, G); box(.7, .8, .7, 0x4a8a3a, x, .9, z, G); C.push({ x, z, r: .45 }); } // chậu cây
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(rand(.3, .8), 10), new THREE.MeshBasicMaterial({ color: 0x6a645a, transparent: true, opacity: .35 })); m.rotation.x = -Math.PI / 2; m.position.set(rand(-19, 19), .015, rand(-19, 18)); G.add(m); } // vết bẩn
  for (const [x, z] of [[-10, 19.2], [10, 19.2], [-19.4, 0], [19.4, -12], [31.2, -2], [31.2, 14]]) lamp(x, z, false);
  for (const [x, z] of [[-2.5, 20.4], [2.5, 20.4]]) { const g = new THREE.Group(); g.rotation.y = 0; box(1.3, .42, .38, pick([0xc8141d, 0x2d6cdf]), 0, .62, 0, g); box(.6, .1, .32, 0x1a1a1a, -.1, .88, 0, g); desk(g, x + 3.5 * Math.sign(x), z - 1.2, .7); }
}
function stageText(t, col = '#ffdf3a') { const S = HUB.stageBan; if (!S) return; const g = S.cv.getContext('2d'); g.fillStyle = '#b3121b'; g.fillRect(0, 0, 256, 24); g.fillStyle = col; g.font = 'bold 15px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t || 'NHÀ ĐA NĂNG THPT HẮC LONG', 128, 13); S.ct.needsUpdate = true; }
function buildHoiFlags(G) { // cột cờ hội trên địa bàn: hội khuất phục thì thay cờ phe Phong
  HUB.hoiFlags = [];
  for (const [f, x, z, ry] of [['vo', -34.2, -9, -Math.PI / 2], ['vo', -33.4, 14.5, -Math.PI / 2], ['quay', 32.9, -14.2, -Math.PI / 2], ['quay', 50, -27.4, 0], ['tren', 39.2, -33.4, 0], ['tren', -47.6, -30.9, 0], ['hl', -4.6, -11, 0], ['hl', 4.6, -11, 0]]) {
    box(.14, 4.2, .14, 0x666666, x, 2.1, z, G); box(.3, .14, .3, 0xffd23a, x, 4.26, z, G); HUB.colliders.push({ x, z, r: .25 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.65), new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, transparent: true }));
    m.position.set(x + Math.cos(ry) * .62, 3.2, z - Math.sin(ry) * .62); m.rotation.y = ry; G.add(m); HUB.hoiFlags.push({ f, m, k: null });
  }
}
const stageToday = () => save.stageEv && save.stageEv.d === save.day ? save.stageEv : null;
function stageSetup() { // ngày có mốc năm: nhà đa năng bày ghế, băng rôn đổi chữ, học sinh ngồi kín
  const E = stageToday(); if (HUB.hallChairs) { HUB.hallChairs.rows.visible = !!E; HUB.hallChairs.stack.visible = !E; } stageText(E ? E.n.toUpperCase() : '');
}
let areaNow = null, areaT = 0;
function hubB4Step(dt) { // mỗi khung hình ở sân: mái/tường trước mờ khi Phong vào trong nhà, tên khu, khói bếp, lửa, nước
  const P = player && player.pos; if (!P) return; const t = performance.now() / 1000;
  for (const R of HUB.roofs) { const r = R.rect, inn = P.x > r.x0 && P.x < r.x1 && P.z > r.z0 && P.z < r.z1, o = inn || occHot.has(R) ? .12 : 1;
    if (R.o !== o) { R.o = o; for (const m of R.ms) { m.material.transparent = o < 1; m.material.opacity = o; m.material.depthWrite = o === 1; m.material.needsUpdate = true; } } }
  if (HUB.cFade) { const F = HUB.cFade, r = F.rect, o = (P.x > r.x0 && P.x < r.x1 && P.z > r.z0 && P.z < r.z1 && !player.fl) || occHot.has(F) ? .15 : 1; if (F.o !== o) { F.o = o; for (const m of F.mats) { m.transparent = o < 1; m.opacity = o; m.depthWrite = o === 1; m.needsUpdate = true; } } }
  for (const s of HUB.steam) { s.t = (s.t + dt * .5) % 1; s.m.position.set(s.x + Math.sin(t * 2 + s.t * 6) * .15, 1.4 + s.t * 1.6, -45.9); s.m.material.opacity = .45 * (1 - s.t); s.m.scale.setScalar(.6 + s.t); s.m.quaternion.copy(camera.quaternion); }
  for (const f of HUB.flames) f.scale.set(1 + Math.sin(t * 20) * .15, 1, 1 + Math.cos(t * 17) * .15);
  if (HUB.water) HUB.water.material.color.setHSL(.53, .35, .32 + Math.sin(t * 1.3) * .03);
  if (mode !== 'hub') { if (areaNow !== null) { areaNow = null; const el = $('areaTag'); if (el) el.classList.remove('on'); } return; } const a = areaAt(P.x, P.z);
  if (a !== areaNow) { areaNow = a; let el = $('areaTag'); if (!el) { el = document.createElement('div'); el.id = 'areaTag'; document.body.appendChild(el); } if (el && a) { el.textContent = '📍 ' + a; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); } }
}
// ---------- Bản đồ lớn (M): toàn trường + phố, tên khu, cửa lớp, tướng, việc chính ----------
function openMap() {
  if (mode !== 'hub') return; mode = 'map'; setHud(null);
  let el = $('bigMap'); if (!el) { el = document.createElement('div'); el.id = 'bigMap'; el.innerHTML = '<canvas width="760" height="560"></canvas><div class="mapH">🗺 BẢN ĐỒ · M / Esc đóng</div>'; document.body.appendChild(el); el.onclick = closeMap; }
  el.classList.add('on'); drawMap(el.querySelector('canvas'));
}
function closeMap() { const el = $('bigMap'); if (el) el.classList.remove('on'); if (mode === 'map') { mode = 'hub'; setHud('hub'); } }
function drawMap(cv) {
  const g = cv.getContext('2d'), W0 = -64, W1 = 59, Z0 = -50, Z1 = 62 + SZ, k = Math.min(cv.width / (W1 - W0), cv.height / (Z1 - Z0)), X = (x) => (x - W0) * k, Z = (z) => (z - Z0) * k;
  g.fillStyle = '#1f2a1a'; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#5a5a52'; for (const r of HUB_RECTS) g.fillRect(X(r.x0), Z(r.z0), (r.x1 - r.x0) * k, (r.z1 - r.z0) * k);
  const B = [[-28, -22, -17, 17, '#c9b98a'], [-17, 17, -28, -22, '#c9b98a'], [22, 28, -17, 17, '#c9b98a'], [-28, -17, -28, -16.5, '#c9b98a'], [17, 28, -28, -16.5, '#c9b98a'], [34.6, 40.6, -16, 19, '#b8aa80'], [-61.5, -49.2, -8.5, -4.5, '#b8aa80'],
    [-60, -36, -21, -9, '#6a8a9a'], [-60, -40, -46.5, -31.5, '#b3121b'], [37, 53, -46.5, -34.5, '#e8a23a'], [42, 45.2, -26, 18, '#8a9aa8'], [52.2, 55.8, -26, -5, '#8a9aa8'], [52.2, 55.8, 5.6, 18, '#8a9aa8'], [5, 11, -43.4, -39.8, '#3a6a7a']];
  for (const [x0, x1, z0, z1, c] of B) { g.fillStyle = c; g.fillRect(X(x0), Z(z0), (x1 - x0) * k, (z1 - z0) * k); }
  g.fillStyle = '#3f8a3a'; g.fillRect(X(-56), Z(-1.5), 24 * k, 15 * k);
  g.font = 'bold 12px sans-serif'; g.textAlign = 'center';
  for (const A of AREAS) { if (A[0] === 'NGÕ HẺM' || A[0] === 'LỐI SAU NHÀ THỂ CHẤT') continue; g.fillStyle = 'rgba(0,0,0,.55)'; const tx = X((A[1] + A[2]) / 2), tz = Z((A[3] + A[4]) / 2); const w = g.measureText(A[0]).width + 6; g.fillRect(tx - w / 2, tz - 8, w, 13); g.fillStyle = '#fff'; g.fillText(A[0], tx, tz + 2); }
  for (const d of HUB.doors) { const st = d.cls.home ? 'home' : classState(d.cls); g.fillStyle = d.cls.home ? '#ff8a8a' : st === 'won' ? '#3cd65a' : st === 'open' ? '#ffdf3a' : '#777'; g.beginPath(); g.arc(X(d.pos.x), Z(d.pos.z), 3.2, 0, 7); g.fill(); }
  for (const f of fighters) if (f.npc && f.heroId) { g.fillStyle = f.npc.foe ? '#ff7a5a' : '#9fffb0'; g.fillRect(X(f.pos.x) - 2, Z(f.pos.z) - 2, 4, 4); }
  const mg = typeof mainGoal === 'function' ? mainGoal() : null; if (mg && mg.at) { g.fillStyle = '#ffdf3a'; g.font = 'bold 16px sans-serif'; g.fillText('★', X(mg.at[0]), Z(mg.at[1]) + 5); }
  if (player) { g.fillStyle = '#fff'; g.beginPath(); g.arc(X(player.pos.x), Z(player.pos.z), 5, 0, 7); g.fill(); g.strokeStyle = '#ff3a2a'; g.lineWidth = 2; g.stroke(); }
  g.textAlign = 'left'; g.font = '12px sans-serif'; g.fillStyle = '#ddd';
  g.fillText('● Phong   ■ tướng (xanh: phe mình, cam: địch)   ● cửa lớp: vàng gây sự được · xanh phe mình · xám khoá', 8, cv.height - 24);
  g.fillText('★ việc chính' + (mg ? ': ' + mg.t : ''), 8, cv.height - 8);
}

buildHub();
buildArena();
buildRoof(); buildOut(); buildThemes(); buildField();
ROOF.group.visible = false; OUTW.group.visible = false;

// ---------- Âm thanh ----------
let ac = null, noiseBuf = null;
function initAudio() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    noiseBuf = ac.createBuffer(1, ac.sampleRate * .25, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ac = null; }
}
function sfx(type) {
  if (!ac) return;
  const t = ac.currentTime;
  const env = (node, v, dur) => { const g = ac.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); node.connect(g).connect(ac.destination); };
  const noise = (kind, freq, v, dur) => { const n = ac.createBufferSource(); n.buffer = noiseBuf; const f = ac.createBiquadFilter(); f.type = kind; f.frequency.value = freq; n.connect(f); env(f, v, dur); n.start(t); n.stop(t + .25); };
  const tone = (wave, f0, f1, v, dur) => { const o = ac.createOscillator(); o.type = wave; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); env(o, v, dur); o.start(t); o.stop(t + dur + .02); };
  if (type === 'hit') { noise('lowpass', 1800, .45, .1); tone('sine', 200, 40, .8, .14); }
  else if (type === 'heavy') { noise('lowpass', 900, .7, .2); tone('sine', 130, 40, .8, .16); }
  else if (type === 'block') tone('square', 880, 860, .15, .06);
  else if (type === 'swing') noise('bandpass', 2500, .12, .08);
  else if (type === 'special') tone('sawtooth', 110, 660, .25, .4);
  else if (type === 'win') tone('square', 330, 660, .15, .3);
}

// ---------- Nhạc nền 8-bit (tạo bằng code) ----------
// Mỗi bài 4 ô nhịp × 16 phách. lead: số nửa cung so với giọng (key), '.' = nghỉ.
// bass: x = nốt gốc của ô nhịp, o = gốc lên 1 quãng 8. drum: k = trống trầm, s = trống lẫy, h = xanh-ban.
const MUSIC = {
  hub: { bpm: 104, key: 72, bkey: 48, roots: [0, 9, 5, 7], lw: 'square', bw: 'triangle', lv: .045,
    lead: '7 . 9 . 7 . 4 . 2 . 4 . . . . .  4 . 7 . 9 . 12 . 9 . 7 . . . . .  9 . 7 . 5 . 4 . 5 . . . 0 . . .  2 . 4 . 7 . 4 . 2 . . . . . . .',
    bass: 'x...x...x...x.o.', drum: 'k...h...s...h..h' },
  battle: { bpm: 152, key: 69, bkey: 45, roots: [0, 8, 3, 10], lw: 'square', bw: 'triangle', lv: .05,
    lead: '12 . 12 15 . 12 . 10 . 12 . . 7 . 8 .  12 . 12 15 . 17 . 15 . 12 . . 15 . 17 .  19 . 17 . 15 . 12 . 15 . 17 . 15 . 12 .  10 . 12 . 10 . 7 . 10 . . . 12 . . .',
    bass: 'x.x.o.x.x.x.o.x.', drum: 'k.h.s.h.k.k.s.hh' },
  boss: { bpm: 132, key: 62, bkey: 38, roots: [0, 1, 0, -2], lw: 'sawtooth', bw: 'sawtooth', lv: .035,
    lead: '12 . . 13 . . 12 . 10 . 8 . 7 . . .  12 . . 13 . . 15 . 13 . 12 . 13 . . .  19 . 17 . 15 . 13 . 12 . 13 . 15 . . .  12 . 10 . 8 . 7 . 8 . 7 . 5 . 7 .',
    bass: 'x.x.xx.x.x.xo.x.', drum: 'k..ks..kk.hks.ss' },
};
for (const t of Object.values(MUSIC)) t.notes = t.lead.trim().split(/\s+/);
let musicOn = localStorage.getItem('truongloan_music') !== '0', musCur = null, musStep = 0, musNext = 0, musGain = null;
function playMusic(name) { if (musCur === name) return; musCur = name; musStep = 0; musNext = 0; }
function setMusic(on) {
  musicOn = on; try { localStorage.setItem('truongloan_music', on ? '1' : '0'); } catch (e) { /* bỏ qua */ }
  if (musGain) musGain.gain.value = on ? 1 : 0;
  const t = on ? '♪ BẬT' : '♪ TẮT'; $('musBtn').textContent = t; $('musTitle').textContent = 'Nhạc nền: ' + (on ? 'BẬT' : 'TẮT');
}
function tickMusic() {
  if (!ac || !musCur || ac.state !== 'running') return;
  if (!musGain) { musGain = ac.createGain(); musGain.gain.value = musicOn ? 1 : 0; musGain.connect(ac.destination); }
  const T = MUSIC[musCur], sp = 60 / T.bpm / 4, mf = (m) => 440 * 2 ** ((m - 69) / 12);
  if (musNext < ac.currentTime) musNext = ac.currentTime + .05;
  while (musNext < ac.currentTime + .15) {
    const t = musNext, i = musStep, root = T.roots[i >> 4];
    const note = (wave, f, v, dur) => {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = wave; o.frequency.value = f;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g).connect(musGain); o.start(t); o.stop(t + dur + .02);
    };
    const hit = (freq, kind, v, dur) => {
      const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = noiseBuf; f.type = kind; f.frequency.value = freq;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      n.connect(f).connect(g).connect(musGain); n.start(t); n.stop(t + dur + .02);
    };
    const ln = T.notes[i];
    if (ln && ln !== '.') note(T.lw, mf(T.key + +ln), T.lv, sp * 1.8);
    const b = T.bass[i % 16];
    if (b !== '.') note(T.bw, mf(T.bkey + root + (b === 'o' ? 12 : 0)), T.lv * 1.6, sp * 1.6);
    const d = T.drum[i % 16];
    if (d === 'k') { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(40, t + .1);
      g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(g).connect(musGain); o.start(t); o.stop(t + .14); }
    else if (d === 's') hit(1800, 'bandpass', .12, .1);
    else if (d === 'h') hit(7000, 'highpass', .04, .03);
    musStep = (i + 1) % 64; musNext += sp;
  }
}
setInterval(tickMusic, 40);

// bụi phấn che mắt (chiêu bẩn của Đại / Long)
let blindT = 0;
function blind() { blindT = 1.1; $('blind').style.opacity = 1; }

// ---------- Nhân vật khối vuông ----------
const uniBand = () => save.uni.band;
const PH_SUG = ['Phong Vân Hội', 'Bá Vương Đường', 'Thiết Huyết 11D', 'Liên Minh Khăn Đỏ', 'Hội Anh Em', 'Cuồng Phong'];
function pheNameBox(first) { // đặt tên + màu cờ phe
  if ($('pheBox')) return; show('npcMenu', false); const pm = mode; mode = 'menu'; setHud(null); let col = save.uni.band;
  const ov = document.createElement('div'); ov.id = 'pheBox';
  ov.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:#1b1b24f2;color:#fff;padding:18px 22px;border:2px solid #ffdf3a;border-radius:10px;z-index:60;font:15px sans-serif;width:330px;text-align:center';
  ov.innerHTML = `<div style="font-weight:bold;color:#ffdf3a;margin-bottom:8px">${first ? '🚩 PHE CỦA PHONG RA ĐỜI' : '🚩 TÊN & MÀU CỜ PHE'}</div>` + (first ? '<div style="font-size:13px;color:#ccc;margin-bottom:8px">Đã có lớp đầu tiên theo Phong. Đặt tên cho phe – tên này treo trên cờ, băng rôn và vang khắp trường.</div>' : '') +
    `<input id="pheName" maxlength="20" value="${(save.pname || PH_SUG[0]).replace(/"/g, '')}" style="font-size:16px;padding:5px;width:230px;margin:4px 0 6px;text-align:center"><div style="font-size:12px">${PH_SUG.map((n) => `<button data-n="${n}" style="margin:2px;padding:3px 6px;font-size:12px;background:#333;color:#fff;border:1px solid #888;border-radius:5px">${n}</button>`).join('')}</div>` +
    `<div style="margin-top:8px">Màu cờ & khăn:</div><div>${UNI_BAND.map(([n, c]) => `<button data-c="${c}" title="${n}" style="width:34px;height:34px;margin:3px;border:3px solid ${c === col ? '#ffdf3a' : '#fff'};border-radius:6px;background:#${c.toString(16).padStart(6, '0')}"></button>`).join('')}</div>` +
    `<canvas id="pheFlag" width="96" height="132" style="width:48px;height:66px;margin:8px auto 0;display:block;image-rendering:pixelated"></canvas><button id="pheOk" style="margin-top:10px;padding:8px 18px;font-weight:bold">${first ? 'DỰNG CỜ' : 'LƯU'}</button>`;
  document.body.appendChild(ov); const inp = ov.querySelector('#pheName');
  const prev = () => { const cv = ov.querySelector('#pheFlag'), t = banTex(col, (inp.value.trim() || 'PHE PHONG').toUpperCase()), g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 96, 132); if (t.image) g.drawImage(t.image, 0, 0, 96, 132); };
  for (const ev of ['keydown', 'keyup']) inp.addEventListener(ev, (e) => { e.stopPropagation(); if (ev === 'keyup') prev(); });
  ov.querySelectorAll('button[data-n]').forEach((b) => b.onclick = () => { inp.value = b.dataset.n; prev(); });
  ov.querySelectorAll('button[data-c]').forEach((b) => b.onclick = () => { col = +b.dataset.c; ov.querySelectorAll('button[data-c]').forEach((x) => x.style.borderColor = +x.dataset.c === col ? '#ffdf3a' : '#fff'); prev(); });
  prev();
  ov.querySelector('#pheOk').onclick = () => { const nm = inp.value.replace(/\s+/g, ' ').trim().slice(0, 20); save.pname = nm || null; save.uni.band = col; save.seen.pname = 1; persist(); ov.remove();
    for (const d of HUB.doors) if (d.ban && (d.cls.home || active(d.cls))) { d.ban.material.map = banTex(d.cls.home ? BAND : uniBand(), phName()); d.ban.material.needsUpdate = true; }
    for (const fl of HUB.hoiFlags || []) fl.k = null; for (const g in GB_FLAG) for (const fl of GB_FLAG[g]) if (fl.visible) { fl.material.map = banTex(uniBand(), phName()); fl.material.needsUpdate = true; }
    rebuildHub(); updateDecor(); mode = 'hub'; setHud('hub'); banner(first ? `🚩 ${phName()} chính thức dựng cờ!` : `🚩 Phe đổi tên: ${phName()}`, 2.6); };
}
function uniLook(look) {
  const U = save.uni; // phe Phong: đồng phục trường, phụ kiện màu khăn phe + phù hiệu sau lưng
  return { ...look, band: undefined, acc: look.acc || 'band', accCol: U.band, emblem: U.emblem };
}
const embCache = {};
function embTex(k, col) { // phù hiệu vẽ pixel sau lưng áo
  const key = k + col; if (embCache[key]) return embCache[key];
  const c = hex(col), W = '#ffffff';
  return embCache[key] = pixTex(16, 16, (g) => {
    g.clearRect(0, 0, 16, 16); g.fillStyle = '#111'; g.fillRect(1, 1, 14, 14); g.fillStyle = c; g.fillRect(2, 2, 12, 12); g.fillStyle = '#111';
    const P = (pts) => { for (const [x, y, w = 1, h = 1] of pts) g.fillRect(x, y, w, h); };
    if (k === 'rong') P([[4, 4, 6, 2], [9, 3, 3, 3], [4, 6, 2, 3], [5, 9, 6, 2], [10, 9, 2, 3], [4, 12, 7, 1]]);
    else if (k === 'lua') { P([[7, 3, 2, 2], [6, 5, 4, 2], [5, 7, 6, 3], [4, 10, 8, 3]]); g.fillStyle = W; g.fillRect(7, 9, 2, 3); }
    else if (k === 'ho') { P([[3, 4, 3, 2], [10, 4, 3, 2], [4, 6, 8, 6]]); g.fillStyle = W; g.fillRect(5, 7, 2, 1); g.fillRect(9, 7, 2, 1); g.fillRect(7, 10, 2, 1); g.fillStyle = c; g.fillRect(6, 9, 1, 2); g.fillRect(9, 9, 1, 2); }
    else if (k === 'lau') { g.fillStyle = W; P([[4, 3, 8, 7], [5, 10, 6, 2]]); g.fillStyle = '#111'; P([[5, 5, 2, 2], [9, 5, 2, 2], [7, 8, 2, 1], [6, 11, 1, 1], [9, 11, 1, 1]]); }
    else { g.fillStyle = '#ffd23a'; P([[3, 6, 10, 6], [3, 3, 2, 3], [7, 2, 2, 4], [11, 3, 2, 3]]); g.fillStyle = '#111'; g.fillRect(7, 8, 2, 2); }
  });
}
function makeChar(look, parent) {
  if (look.band === BAND) look = uniLook(look); // người phe mình: mặc đồng phục phe
  const mats = [];
  const M = (c) => { const m = lam(c); mats.push(m); return m; };
  const g = new THREE.Group();
  const body = new THREE.Group(); body.position.y = .95; g.add(body);
  box(.72, .8, .42, M(look.shirt), 0, .42, 0, body);
  if (look.jacket) for (const s of [-1, 1]) box(.24, .82, .44, M(look.jacket), s * .25, .42, 0, body);
  const head = new THREE.Group(); head.position.y = .85; body.add(head);
  box(.46, .46, .46, M(look.skin), 0, .23, 0, head);
  box(.5, .16, .5, M(look.hair), 0, .5, -.02, head);
  box(.5, .3, .12, M(look.hair), 0, .35, -.21, head);
  if (look.longHair) box(.5, .7, .14, M(look.hair), 0, .05, -.24, head);
  for (const s of [-1, 1]) box(.07, .07, .02, M(0x111111), s * .11, .26, .235, head);
  let mouth = null, brows = null; // bản 125: mặt có lòng trắng, lông mày, miệng đổi theo trạng thái; áo có cổ, thắt lưng
  if (GQ > 0) { for (const s of [-1, 1]) box(.12, .09, .01, M(0xf4f0e8), s * .11, .26, .229, head);
    brows = [-1, 1].map((s) => { const b = box(.14, .035, .02, M(look.hair), s * .11, .345, .236, head); return b; });
    mouth = box(.13, .03, .02, M(0x6a2422), 0, .1, .236, head);
    box(.5, .07, .44, M(look.jacket ? look.shirt : new THREE.Color(look.shirt).multiplyScalar(.88).getHex()), 0, .815, 0, body);
    box(.74, .08, .44, M(0x2a2018), 0, .04, 0, body);
    if (GQ > 1) { for (const y of [.62, .44, .26]) box(.04, .04, .01, M(0xdddddd), 0, y, .216, body); box(.16, .12, .01, M(new THREE.Color(look.shirt).multiplyScalar(.9).getHex()), -.17, .6, .216, body); } }
  if (look.glasses) box(.42, .06, .02, M(0x111111), 0, .29, .245, head);
  if (look.band) box(.52, .08, .52, M(look.band), 0, .4, 0, head);
  const A = look.acc, AC = look.accCol ?? 0xc8141d;
  if (A === 'band') box(.52, .09, .52, M(AC), 0, .4, 0, head);
  else if (A === 'cap') { box(.52, .14, .52, M(AC), 0, .53, -.01, head); box(.44, .04, .24, M(AC), 0, .47, .33, head); }
  else if (A === 'scarf') { box(.5, .13, .48, M(AC), 0, .83, 0, body); box(.13, .32, .05, M(AC), .13, .64, .23, body); }
  else if (A === 'tie') { box(.11, .09, .03, M(AC), 0, .76, .22, body); box(.09, .36, .02, M(AC), 0, .52, .22, body); }
  else if (A === 'glasses') { box(.46, .05, .03, M(AC), 0, .31, .245, head); for (const sx of [-1, 1]) box(.17, .1, .02, M(0x111111), sx * .11, .27, .255, head); }
  else if (A === 'mask') box(.4, .17, .03, M(AC), 0, .12, .24, head);
  if (look.emblem) { const e = plane(.44, .44, embTex(look.emblem, AC), 0, .45, -.235, body); e.rotation.y = Math.PI; e.material.transparent = true; }
  const limb = (x, y, len, w, col, end, endCol) => {
    const p = new THREE.Group(); p.position.set(x, y, 0); body.add(p);
    box(w, len, w, M(col), 0, -len / 2, 0, p);
    box(w + .02, end, w + .04, M(endCol), 0, -len - end / 2 + .02, end === .14 ? .05 : 0, p);
    return p;
  };
  const sleeve = look.jacket || look.shirt;
  const armL = limb(-.48, .78, .6, .2, sleeve, .16, look.skin);
  const armR = limb(.48, .78, .6, .2, sleeve, .16, look.skin);
  if (A === 'arm') box(.25, .12, .25, M(AC), 0, -.17, 0, armL);
  if (A === 'wrist') for (const a of [armL, armR]) box(.24, .09, .24, M(AC), 0, -.5, 0, a);
  const legL = limb(-.18, .02, .83, .26, look.pants, .14, 0x1a1a1a);
  const legR = limb(.18, .02, .83, .26, look.pants, .14, 0x1a1a1a);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(.55, 10),
    new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .35, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  g.scale.setScalar(look.scale || 1);
  if (GQ > 0) { shadow.material.opacity = .2; g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.gs = 1; } }); }
  parent.add(g, shadow); g.userData.noOcc = shadow.userData.noOcc = 1;
  return { g, body, armL, armR, legL, legR, mats, shadow, mouth, brows };
}

// ---------- Đòn đánh ----------
const ATK = {
  p1: { dmg: 7, start: .07, active: .08, rec: .16, range: 1.45, kb: 2.5, stun: .32, pose: 'jabR', next: true, lunge: 2 },
  p2: { dmg: 7, start: .07, active: .08, rec: .18, range: 1.45, kb: 2.5, stun: .32, pose: 'jabL', next: true, lunge: 2 },
  p3: { dmg: 13, start: .13, active: .1, rec: .32, range: 1.7, kb: 8, stun: .5, pose: 'upper', knock: true, lunge: 4, heavy: true },
  kick: { dmg: 11, start: .15, active: .1, rec: .3, range: 1.9, kb: 6, stun: .45, pose: 'kick', lunge: 3, heavy: true },
  storm: { dmg: 20, start: .08, active: .5, rec: .15, range: 4, kb: 14, stun: .9, pose: 'spin', aoe: true, knock: true, heavy: true, unblock: true },
  sweep: { dmg: 12, start: .1, active: .22, rec: .3, range: 2.5, kb: 7, stun: .7, pose: 'spin', aoe: true, knock: true, heavy: true },
  spin: { dmg: 22, start: .12, active: .45, rec: .3, range: 3.2, kb: 11, stun: .8, pose: 'spin', aoe: true, knock: true, heavy: true, unblock: true },
  e_jab: { dmg: 9, start: .34, active: .1, rec: .45, range: 1.45, kb: 3, stun: .35, pose: 'jabR', lunge: 2.5 },
  e_kick: { dmg: 12, start: .4, active: .1, rec: .5, range: 1.9, kb: 5, stun: .4, pose: 'kick', lunge: 2.5 },
  b_jab: { dmg: 10, start: .22, active: .08, rec: .28, range: 1.5, kb: 3, stun: .32, pose: 'jabR', lunge: 2.5 },
  b_kick: { dmg: 17, start: .36, active: .1, rec: .45, range: 2.1, kb: 7, stun: .5, pose: 'kick', knock: true, heavy: true, lunge: 3.5 },
  b_heavy: { dmg: 13, start: .4, active: .1, rec: .45, range: 1.8, kb: 7, stun: .45, pose: 'upper', knock: true, heavy: true, lunge: 3 },
  w_gay: { dmg: 15, start: .16, active: .1, rec: .3, range: 2.1, kb: 6, stun: .5, pose: 'swing', heavy: true, lunge: 3 },
  w_ghe: { dmg: 22, start: .3, active: .12, rec: .45, range: 1.9, kb: 9, stun: .6, pose: 'overhead', knock: true, heavy: true, lunge: 3 },
  w_xo: { dmg: 11, start: .14, active: .1, rec: .3, range: 1.8, kb: 4, stun: .9, pose: 'swing', heavy: true, lunge: 2.5 },
  b_grab: { dmg: 22, start: .55, active: .12, rec: .6, range: 1.5, kb: 9, stun: .8, pose: 'grab', knock: true, heavy: true, unblock: true, lunge: 4, grab: true },
  b_counter: { dmg: 12, start: .08, active: .08, rec: .3, range: 1.7, kb: 6, stun: .5, pose: 'upper', knock: true, heavy: true, lunge: 3 },
  b_chalk: { dmg: 3, start: .45, active: .1, rec: .4, range: 6, kb: 1, stun: .7, pose: 'swing', unblock: true, chalk: true },
  sig_aoe: { dmg: 18, start: .3, active: .35, rec: .4, range: 2.6, kb: 9, stun: .7, pose: 'spin', aoe: true, knock: true, heavy: true, unblock: true },
  sig_smash: { dmg: 30, start: .4, active: .12, rec: .5, range: 2, kb: 11, stun: .9, pose: 'overhead', knock: true, heavy: true, unblock: true, lunge: 4 },
  sig_rush: { dmg: 12, start: .1, active: .08, rec: .12, range: 1.6, kb: 4, stun: .4, pose: 'jabR', lunge: 5 },
  sig_kick: { dmg: 26, start: .3, active: .12, rec: .45, range: 2.6, kb: 12, stun: .8, pose: 'kick', knock: true, heavy: true, lunge: 6 },
  sig_grab: { dmg: 32, start: .45, active: .12, rec: .6, range: 1.7, kb: 10, stun: .9, pose: 'grab', knock: true, heavy: true, unblock: true, lunge: 4, grab: true },
  fly: { dmg: 26, start: .12, active: .35, rec: .35, range: 2, kb: 12, stun: .8, pose: 'kick', knock: true, heavy: true, unblock: true, lunge: 14, pierce: true, dash: true },
  throw: { dmg: 0, start: .08, active: .05, rec: .25, range: 0, kb: 0, stun: 0, pose: 'swing', nohit: true },
};
const POPS = ['BỐP!', 'BỤP!', 'CHÁT!', 'HỰ!'];

// ---------- Vũ khí nhặt được ----------
const WEAPONS = {
  gay: { name: 'Gậy', dur: 6, atk: 'w_gay', throwDmg: 14, brk: 'GÃY GẬY!' },
  ghe: { name: 'Ghế', dur: 3, atk: 'w_ghe', throwDmg: 20, brk: 'VỠ GHẾ!' },
  xo: { name: 'Xô', dur: 3, atk: 'w_xo', throwDmg: 10, brk: 'BẸP XÔ!' },
};
const WEAPONS_ON = false; // tạm tắt vũ khí, chỉ dùng nắm đấm
const CALL_SIZE = 6;       // mỗi lần gọi dự bị: 6 lính + 1 tướng
// độ đông trận (chọn bằng nút 👥): tổng người trên sân, lính ra sân lúc đầu, hệ số quân địch, độ thoáng m²/người
const CROWD = { rat: { n: 'RẤT ĐÔNG', cap: 200, start: 48, q: 1.7, m2: 4.8 }, dong: { n: 'ĐÔNG', cap: 150, start: 26, q: 1.4, m2: 6 }, vua: { n: 'VỪA', cap: 100, start: 18, q: 1.1, m2: 7.5 }, gon: { n: 'GỌN', cap: 50, start: 10, q: .8, m2: 10 } };
let crowdK = (() => { try { const k = localStorage.getItem('bvCrowd'); if (CROWD[k]) return k; } catch (e) {} return matchMedia('(pointer: coarse)').matches ? 'gon' : 'rat'; })(); // bản 115: máy tính mặc định 200 người
const CR = () => CROWD[crowdK];
const MAX_ON_FIELD = 200;
const fieldCap = () => W === ARENA ? Math.round(CR().cap * .75) : CR().cap; // lớp học nhỏ: bớt người cùng lúc   // tổng số người trên sân cùng lúc (cả hai phe)
const items = [], shots = [];
function weaponMesh(type) {
  const g = new THREE.Group();
  if (type === 'gay') box(.09, 1, .09, 0x8a5a2a, 0, 0, 0, g);
  else if (type === 'ghe') {
    box(.5, .06, .5, 0x8a5a2a, 0, 0, 0, g); box(.5, .45, .06, 0x8a5a2a, 0, .24, -.22, g);
    for (const [x, z] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) box(.05, .4, .05, 0x666666, x, -.2, z, g);
  } else {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .17, .38, 8), lam(0x2a7ad9)); g.add(c);
  }
  return g;
}
function placeItem(type, x, z, dur) {
  const m = weaponMesh(type), B = ARENA.bounds;
  m.position.set(clamp(x, B.x0, B.x1), type === 'ghe' ? .42 : .15, clamp(z, B.z0, B.z1));
  m.rotation.set(type === 'gay' ? Math.PI / 2 : 0, Math.random() * 6, 0);
  ARENA.group.add(m);
  items.push({ type, dur: dur ?? WEAPONS[type].dur, mesh: m });
}
function clearItems() { for (const it of [...items, ...shots]) if (it.mesh.parent) it.mesh.parent.remove(it.mesh); items.length = 0; shots.length = 0; }
function spawnItems() {
  if (!WEAPONS_ON) return;
  const types = ['ghe', 'gay', pick(['xo', 'gay', 'ghe'])];
  [[-5, 1.5], [5, 2], [rand(-2, 2), -3]].forEach(([x, z], i) => placeItem(types[i], x + rand(-1, 1), z + rand(-.8, .8)));
}
const nearItem = (p) => items.find((it) => Math.hypot(it.mesh.position.x - p.pos.x, it.mesh.position.z - p.pos.z) < 1.15);
function throwWeapon(p) {
  const w = p.weapon; p.weapon = null; w.mesh.parent.remove(w.mesh);
  const dir = p.fwd();
  w.mesh.position.set(p.pos.x + dir.x * .8, 1.2, p.pos.z + dir.z * .8);
  ARENA.group.add(w.mesh);
  shots.push({ type: w.type, dur: w.dur - 1, mesh: w.mesh, vel: dir.multiplyScalar(14), owner: p, dist: 0 });
  p.startAttack('throw');
}
function stepShots(dt) {
  for (const s of shots.slice()) {
    s.mesh.position.addScaledVector(s.vel, dt); s.mesh.rotation.x += dt * 14; s.dist += 14 * dt;
    let hit = null;
    for (const o of fighters) {
      if (o.team === s.owner.team || o.team === 2 || o.dead) continue;
      if (Math.hypot(o.pos.x - s.mesh.position.x, o.pos.z - s.mesh.position.z) < o.radius + .4) { hit = o; break; }
    }
    const B = W.bounds, mp = s.mesh.position;
    if (!hit && s.dist < 10 && mp.x > B.x0 - .5 && mp.x < B.x1 + .5 && mp.z > B.z0 - .5 && mp.z < B.z1 + .5) continue;
    if (hit) hit.takeHit({ dmg: WEAPONS[s.type].throwDmg, kb: 7, stun: .6, heavy: true, knock: s.type === 'ghe' }, s.owner);
    shots.splice(shots.indexOf(s), 1); s.mesh.parent.remove(s.mesh);
    if (s.dur > 0) placeItem(s.type, mp.x, mp.z, s.dur); else popup(mp.clone(), WEAPONS[s.type].brk, 'big');
  }
}

const fighters = [];
const tagsEl = document.createElement('div'); tagsEl.id = 'tags'; document.body.appendChild(tagsEl);
let bubN = 0, player = null, freeze = 0, shake = 0, combo = 0, comboT = 0, bestCombo = 0, atkSeq = 0;

class Fighter {
  constructor(o) {
    const st = this.st = { ...o.st }, fx = inFight() && !o.isPlayer && !(battle && ['spar', 'dojo', 'tut', 'flash'].includes(battle.hub));
    if (fx && o.team === 0 && o.hero) { st.hp *= 1.6; st.atk *= 1.35; st.def *= 1.15; o = { ...o, look: { ...o.look, scale: (o.look.scale || 1) * 1.1 } }; } // tướng: một người đấu được 3–4 lính
    if (fx && o.team === 1 && (o.boss || o.lt)) { st.hp *= 1.5; st.atk *= 1.2; } // đầu gấu, phó tướng trâu hơn
    this.team = o.team; this.hp = this.maxHp = Math.round(st.hp); this.speed = 2 + st.spd * .25;
    this.atks = o.atks || ['e_jab']; this.chain = o.chain || 0; this.dodgeCh = o.dodge || 0;
    this.cdR = (o.cd || [1, 2]).map((v) => v * 10 / st.spd);
    this.staMax = this.stam = 40 + st.sta * 6; this.hero = !!o.hero; this.blockCh = o.block || 0;
    this.cmd = !!o.cmd; this.armor = !!o.armor; this.counter = !!o.counter; this.chalk = !!o.chalk; this.chalkT = rand(3, 5); this.buff = 1;
    this.heroId = o.heroId; this.boss = !!o.boss; this.poise = !!o.boss; this.name = o.name || ''; this.isPlayer = !!o.isPlayer; this.slot = o.slot || 0;
    this.p = makeChar(o.look, W.group);
    this.g = this.p.g; this.pos = this.g.position; this.pos.set(o.x, 0, o.z);
    this.vel = new V3(); this.face = o.face || 0;
    this.state = 'idle'; this.t = 0; this.anim = Math.random() * 10;
    this.radius = .45 * (o.look.scale || 1);
    this.flash = 0; this.inv = 0; this.dodgeCd = 0; this.atkCd = rand(.5, 1.5); this.chainLeft = 0;
    this.rage = 0; this.hitSet = new Set(); this.dead = false; this.gone = 0;
    this.strafe = Math.random() < .5 ? 1 : -1;
    this.lt = !!o.lt; this.civ = !!o.civ; this.sold = !!o.sold; this.ltId = o.ltId; this.sig = o.sig || null; this.sigT = rand(3, 7);
    if (inFight() && !this.isPlayer && this.team !== 2) { // thanh máu dài theo hạng, tướng và phó tướng có nhãn tên
      const tier = this.boss || this.hero ? 2 : this.lt ? 1 : 0;
      this.makeBar(this.team ? 0xff3a2a : 0x3cd65a, [.7, 1.1, 1.6][tier]);
      if (tier) { this.makeLabel(o.name, tier === 2 ? (this.team ? '#ff7a5a' : '#ffdf3a') : (this.team ? '#ffc2b0' : '#c4f5cf')); if (tier === 1) this.label.classList.add('lt'); }
    }
    if (this.cmd && inFight()) { // vòng sáng chỉ huy
      this.aura = new THREE.Mesh(new THREE.RingGeometry(4.7, 5, 40), new THREE.MeshBasicMaterial({ color: this.team ? 0xff4a3a : 0x3cd65a, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }));
      this.aura.rotation.x = -Math.PI / 2; this.aura.userData.noOcc = 1; W.group.add(this.aura);
    }
    if (fx && o.team === 1 && !o.boss && !o.civ) { this.dodgeCh = Math.min(.5, this.dodgeCh * 1.5 + .05); this.blockCh = Math.min(.5, this.blockCh * 1.5 + .05); } // địch né, đỡ nhiều hơn
    { const T = fx && o.team === 1 && !o.civ && battle && battle.cls && battle.cls.out && !battle.cls.street && OUT_TR[battle.cls.school]; // bản 112: mỗi trường một chất
      if (T) { if (T.dodge) this.dodgeCh = Math.min(.6, this.dodgeCh + T.dodge); if (T.block) this.blockCh = Math.min(.6, this.blockCh + T.block);
        if (T.hp) { this.maxHp = this.hp = Math.round(this.maxHp * T.hp); } if (T.atk) st.atk *= T.atk; if (T.spd) this.speed *= T.spd; } }
    if (fx && ((o.team === 0 && o.hero) || (o.team === 1 && o.lt))) { // hào quang dưới chân tướng ta (vàng) và phó tướng địch (đỏ)
      this.halo = new THREE.Mesh(new THREE.RingGeometry(.62, .8, 28), new THREE.MeshBasicMaterial({ color: o.team ? 0xff4a3a : 0xffdf3a, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false }));
      this.halo.rotation.x = -Math.PI / 2; this.halo.userData.noOcc = 1; W.group.add(this.halo);
    }
    this.weapon = null; if (o.weapon) this.giveWeapon(o.weapon, o.weaponDur, o.forceW);
    fighters.push(this);
  }
  makeBar(color, w = 1) {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(w, .12), new THREE.MeshBasicMaterial({ color: 0x220000 }));
    const fg = new THREE.Mesh(new THREE.PlaneGeometry(w, .12), new THREE.MeshBasicMaterial({ color }));
    fg.position.z = .01;
    this.bar = new THREE.Group(); this.bar.add(bg, fg); this.barFg = fg; this.barW = w;
    this.bar.userData.noOcc = 1; W.group.add(this.bar);
  }
  say(lines, force) { // bong bóng thoại ~2 giây, tối đa 3 cái cùng lúc
    if (this.dead || this.bub || (!force && bubN >= 3)) return;
    const el = document.createElement('div'); el.className = 'bub' + (this.team === 1 ? ' foe' : ''); el.textContent = typeof lines === 'string' ? lines : pick(lines);
    tagsEl.appendChild(el); this.bub = { el, t: 2.2 }; bubN++;
  }
  unsay() { if (this.bub) { this.bub.el.remove(); this.bub = null; bubN--; } }
  makeLabel(text, color) { // nhãn chữ HTML nổi trên đầu (đọc rõ hơn chữ trong cảnh pixel)
    const el = this.label = document.createElement('div'); el.className = 'tag'; el.textContent = text; el.style.color = color;
    tagsEl.appendChild(el);
  }
  giveWeapon(type, dur, force) {
    if (!WEAPONS_ON && !force) return;
    this.dropWeapon(true);
    const m = weaponMesh(type);
    m.position.set(0, type === 'gay' ? -1.05 : -.8, type === 'gay' ? 0 : .15);
    this.p.armR.add(m);
    this.weapon = { type, dur: dur ?? WEAPONS[type].dur, mesh: m };
  }
  dropWeapon(silent) {
    const w = this.weapon; if (!w) return;
    w.mesh.parent.remove(w.mesh); this.weapon = null;
    if (!silent && WEAPONS_ON && W === ARENA) placeItem(w.type, this.pos.x + rand(-.6, .6), this.pos.z + rand(-.6, .6), Math.min(w.dur, WEAPONS[w.type].dur));
  }
  useWeapon() {
    const w = this.weapon; if (!w || --w.dur > 0) return;
    w.mesh.parent.remove(w.mesh); this.weapon = null;
    popup(this.pos.clone().setY(2.3), WEAPONS[w.type].brk, 'big');
  }
  get alive() { return !this.dead; }
  fwd() { return new V3(Math.sin(this.face), 0, Math.cos(this.face)); }
  faceTo(v) { this.face = Math.atan2(v.x, v.z); }
  faceToward(o) { this.faceTo(o.pos.clone().sub(this.pos)); }
  turnToward(v, dt, rate = 14) {
    let d = Math.atan2(v.x, v.z) - this.face;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.face += d * Math.min(1, rate * dt);
  }
  set(s) { this.state = s; this.t = 0; }
  startAttack(name) {
    this.state = 'attack'; this.atkName = name; this.atk = this.isPlayer ? pAtk(name) : ATK[name]; this.t = 0;
    this.atkId = ++atkSeq; this.alt = !this.alt;
    this.hitSet.clear(); this.swung = false;
    if (name === 'spin') { this.inv = .6; sfx('special'); }
  }

  takeHit(a, from) {
    if (this.dead || this.inv > 0 || this.state === 'down') return false;
    if (from) this.lastBy = from;
    const toFrom = from.pos.clone().sub(this.pos).setY(0).normalize();
    const facing = this.fwd().dot(toFrom) > .2;
    const at = this.pos.clone(); at.y = 1.7 * this.g.scale.x;
    const dmg = Math.max(1, Math.round(a.dmg * from.st.atk * (from.buff || 1) / 10 * 18 / (10 + this.st.def)));
    if (this.isPlayer && inFight() && Math.random() < .02 * tl('10C')) { popup(at, 'TRƯỢT!', 'blk'); return false; }
    let guard = this.state === 'block' && facing && !a.unblock;
    if (guard && !this.isPlayer && !a.heavy && from.team === 0 && Math.random() < .08 * tl('12C')) { guard = false; popup(at, 'PHÁ THẾ!', 'big'); }
    if (guard && this.isPlayer) {
      const cost = (6 + dmg) * (save.skills.t1 ? .6 : 1);
      if (this.stam >= cost) this.stam -= cost;
      else { guard = false; this.stam = 0; popup(at, 'VỠ THẾ!', 'big'); }
    }
    if (guard && !this.isPlayer && a.heavy) { guard = false; popup(at, 'PHÁ THẾ!', 'big'); }
    if (guard) {
      this.hp = Math.max(1, this.hp - Math.ceil(dmg * .15));
      this.vel.copy(toFrom).multiplyScalar(-a.kb * .5);
      sfx('block'); popup(at, 'ĐỠ!', 'blk'); freeze = Math.max(freeze, .03); if (this.isPlayer) tutCount('b');
      if (this.isPlayer && save.skills.t3 && from.team !== this.team) { this.faceToward(from); this.startAttack('b_counter'); popup(at, 'PHẢN ĐÒN!', 'big'); }
      else if (this.counter && !this.isPlayer) { this.faceToward(from); this.chainLeft = 0; this.startAttack('b_counter'); popup(at, 'PHẢN ĐÒN!', 'big'); }
      return true;
    }
    if (this.gMax && this.gArm > 0 && from.team !== this.team) { // bản 116: thanh giáp đầu gấu – đánh lặt vặt chỉ mất 30% máu, không khựng; đòn nặng phá giáp ×3
      this.gArm -= dmg * (a.heavy || a.knock || a.unblock ? 3 : 1) * (from.isPlayer || from.hero ? 1.4 : 1); this.hp -= Math.ceil(dmg * .3); this.flash = .08; fxBurst(at.x, at.y - .3, at.z, 0x9fd0ff, 3, 4, .25, .1);
      if (this.gArm <= 0) { this.gArm = 0; this.gRegen = 7; popup(at, 'VỠ GIÁP!', 'big'); shake = Math.max(shake, .5); sfx('heavy'); freeze = Math.max(freeze, .08); fxBurst(at.x, at.y - .3, at.z, 0x9fd0ff, 14, 7, .5, .16);
        if (this.hp > 0) { this.set('hit'); this.stun = 2.4; this.chainLeft = 0; this.vel.set(0, 0, 0); return true; } }
      else if (this.hp > 0) { if (Math.random() < .2) popup(at, 'GIÁP', 'blk'); sfx('block'); return true; }
    }
    this.hp -= dmg; fxBurst(at.x, at.y - .4, at.z, a.heavy ? 0xffc83a : 0xfff2b0, a.heavy ? 7 : 4, a.heavy ? 6 : 4, .22, a.heavy ? .13 : .09); // tia va chạm
    if (from.isPlayer && battle && battle.tut) tutCount(from.atkName === 'kick' ? 'k' : 'p');
    if (this.isPlayer && battle && battle.dodgeT !== undefined) { battle.dodgeHits++; this.hp = Math.max(1, this.hp); }
    if (this.bag && battle && battle.train) battle.train.pts += a.heavy ? 2 : 1;
    if (this.isPlayer && battle && battle.duel) this.hp = Math.max(1, this.hp); // thua tay đôi không chết
    if (battle && battle.td && this === battle.td.L) this.hp = Math.max(1, this.hp);
    this.flash = .14;
    if (!this.isPlayer && !this.lowSaid && this.hp > 0 && this.hp < this.maxHp * .3 && this.team !== 2) { this.lowSaid = true; if (Math.random() < .45) this.say(this.boss ? BARK.bossLow : this.team ? BARK.foeLow : BARK.low); }
    if (a.heavy && !from.isPlayer && Math.random() < (from.boss ? .15 : from.hero ? .25 : 0)) from.say(from.boss ? BARK.boss : BARK.heavy);
    const tough = this.armor && !a.heavy && this.hp > 0; // giáp cứng: đòn nhẹ không làm khựng
    if (!tough) { this.vel.copy(toFrom).multiplyScalar(-a.kb * (this.poise ? .5 : 1)); this.faceTo(toFrom); }
    else if (Math.random() < .3) popup(at, 'CỨNG!', 'blk');
    let knock = a.knock, stun = a.stun;
    if (this.poise && !a.unblock) { knock = false; stun *= .5; }
    if (this.hp <= 0 || (knock && !tough)) { this.hp = Math.max(0, this.hp); this.set('down'); fxDust(this.pos.x, this.pos.z, 9); this.dropWeapon(); if (W.desks) knockDesk(this); }
    else if (!tough) { this.set('hit'); this.stun = stun; this.chainLeft = 0; }
    if (a.grab) { popup(at, 'QUẬT!', 'big'); shake = Math.max(shake, .5); }
    if (a.chalk && this.isPlayer) { blind(); popup(at, 'BỤI PHẤN!', 'big'); }
    if (a.chalk && this.team === 0 && battle && !battle.over) fury(); // chơi bẩn
    if (from.isPlayer && this.fleeT > 0 && battle && !battle.over && !this.shamed && !this.routed) { // đánh kẻ đã bỏ chạy
      this.shamed = true; battle.fameD -= 8; battle.shame++; popup(at, 'HÈN!', 'big');
      const h = pick(fighters.filter((o) => o.team === 0 && o.hero && !o.isPlayer && !o.dead)); if (h) h.say(['Phong! Nó chạy rồi mà…', 'Đánh kẻ bỏ chạy à? Không giống mày.', 'Thôi, tha cho nó đi.'], true);
    }
    if (from.isPlayer || this.isPlayer) { freeze = Math.max(freeze, a.heavy ? .09 : .055); shake = Math.max(shake, a.heavy ? .35 : .15); }
    sfx(a.heavy ? 'heavy' : 'hit');
    if (from.isPlayer) {
      combo++; comboT = 1.6; bestCombo = Math.max(bestCombo, combo);
      if (from.atkName !== 'spin' && from.atkName !== 'storm') from.rage = Math.min(100, from.rage + dmg * 1.1 * from.st.spi / 10);
      popup(at, a.heavy ? (a.knock ? 'RẦM!' : 'BỐP!') : pick(POPS), a.heavy ? 'big' : '');
    } else if (this.isPlayer) {
      popup(at, '-' + dmg, 'dmg');
      this.rage = Math.min(100, this.rage + dmg * .6 * this.st.spi / 10);
    }
    return true;
  }

  doHits() {
    const a = this.atk, f = this.fwd();
    if (a.nohit || (!a.aoe && !a.pierce && this.hitSet.size)) return; // đòn thường chỉ trúng 1 người
    const D = battle && (battle.duel || tdOn());
    let best = null, bd = 1e9;
    for (const o of fighters) {
      if (o.team === this.team || o.team === 2 || o.dead || this.hitSet.has(o)) continue;
      if (D && D.set.has(o) !== D.set.has(this)) continue; // tay đôi: người ngoài không xen vào
      const d = o.pos.clone().sub(this.pos); d.y = 0;
      const dist = d.length();
      if (dist > a.range * this.g.scale.x + o.radius) continue;
      if (!a.aoe && dist > .01 && f.dot(d.normalize()) < .35) continue;
      if (a.aoe || a.pierce) { if (o.takeHit(a, this)) this.hitSet.add(o); }
      else if (dist < bd) { bd = dist; best = o; }
    }
    if (best && best.takeHit(a, this)) { this.hitSet.add(best); if (this.atkName.startsWith('w_')) this.useWeapon(); }
  }

  update(dt) {
    this.t += dt; this.anim += dt;
    this.flash -= dt; this.inv -= dt; this.dodgeCd -= dt; this.atkCd -= dt;
    const decay = Math.exp(-9 * dt);
    switch (this.state) {
      case 'attack': {
        const a = this.atk;
        if (this.t < a.start || (a.dash && this.t < a.start + a.active)) this.vel.copy(this.fwd()).multiplyScalar(a.lunge || 0);
        else this.vel.multiplyScalar(decay);
        if (this.t >= a.start && !this.swung) { this.swung = true; if (inFight()) sfx('swing'); }
        if (this.t >= a.start && this.t <= a.start + a.active) {
          if (a.aoe) { this.hitSet.clear(); this.spinTick = (this.spinTick || 0) + dt; this.face += dt * 22; }
          if (!a.aoe || this.spinTick > .14) { this.spinTick = 0; if (inFight()) this.doHits(); }
        }
        if (this.t >= a.start + a.active + a.rec) {
          if (this.chainLeft > 0) { this.chainLeft--; this.startAttack(this.atkName); }
          else this.set('idle');
        }
        break;
      }
      case 'hit': this.vel.multiplyScalar(decay); if (this.t >= this.stun) this.set('idle'); break;
      case 'down':
        if (this.lie) { this.vel.set(0, 0, 0); this.t = Math.min(this.t, 1); break; } // nằm la liệt (cảnh sau vụ GDTX)
        this.vel.multiplyScalar(Math.exp(-5 * dt));
        if (this.hp <= 0) { if (!this.dead) { this.dead = true; onDeath(this); } }
        else if (this.t > 1.3) { this.set('getup'); this.inv = .5; }
        break;
      case 'getup': if (this.t > .35) this.set('idle'); break;
      case 'dodge': this.vel.multiplyScalar(Math.exp(-6 * dt)); if (this.t > .32) this.set('idle'); break;
      case 'block': this.vel.multiplyScalar(decay); if (!this.isPlayer && this.t > (this.blockT || .6)) this.set('idle'); break;
    }
    const sl = W.slick && W.slick.some((c) => (this.pos.x - c.x) ** 2 + (this.pos.z - c.z) ** 2 < c.r * c.r); // vũng nước/dầu: đi chậm, bị đánh thì trượt xa
    this.pos.addScaledVector(this.vel, dt * (sl ? (this.state === 'hit' || this.state === 'down' ? 1.7 : this.state === 'walk' ? .75 : 1) : 1));
    if (sl && this.state === 'down' && this.t < dt * 1.5 && inFight()) popup(this.pos.clone().setY(1.4), 'TRƯỢT!', '');
    for (const c of W.colliders) {
      const dx = this.pos.x - c.x, dz = this.pos.z - c.z, d = Math.hypot(dx, dz), m = c.r + this.radius;
      if (d < m && d > 1e-4) { this.pos.x = c.x + dx / d * m; this.pos.z = c.z + dz / d * m; }
    }
    const B = W.bounds;
    if (!this.free) {
      if (B.rects) { if (!this.fl) clampRects(this.pos, B.rects); if (W === HUB) levelStep(this); }
      else { this.pos.x = clamp(this.pos.x, B.x0, B.x1); this.pos.z = clamp(this.pos.z, B.z0, B.z1); }
    }
    if (!this.isPlayer && this.state === 'walk' && inFight() && !this.detour) { // đi mà không nhích được (góc quầy, bồn cây…): lách sang ngang
      const v = Math.hypot(this.vel.x, this.vel.z), K = this.skp || (this.skp = { x: this.pos.x, z: this.pos.z, t: 0 });
      if ((this.dnT = (this.dnT || 0) - dt) <= 0) this.dn = 0;
      if (this.skipTT > 0 && (this.skipTT -= dt) <= 0) this.skipT = null;
      if ((K.t += dt) >= .5) { const net = Math.hypot(this.pos.x - K.x, this.pos.z - K.z); this.blk = v > 1 && net < v * .5 * .25 ? (this.blk || 0) + 1 : 0; K.x = this.pos.x; K.z = this.pos.z; K.t = 0; } // đo quãng đi thật mỗi nửa giây
      if (this.blk >= 2) { this.blk = 0; const dx = this.vel.x / v, dz = this.vel.z / v, P = this.pos, r = this.radius + .05, pd = this.pdet;
        const free = (x, z) => (B.rects ? B.rects.some((q) => x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1) : x > B.x0 && x < B.x1 && z > B.z0 && z < B.z1) && !W.colliders.some((c) => Math.hypot(c.x - x, c.z - z) < c.r + r);
        let best = null, bs = -9;
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, ux = Math.cos(a), uz = Math.sin(a), dot = ux * dx + uz * dz; if (dot > .9) continue;
          if (!free(P.x + ux, P.z + uz) || !free(P.x + ux * 2, P.z + uz * 2)) continue;
          const sc = dot + (pd ? (ux * pd[0] + uz * pd[1]) * .6 : 0); if (sc > bs) { bs = sc; best = [ux, uz]; } }
        if (this.dn >= 2 && this.target) { this.skipT = this.target; this.skipTT = 4; this.target = null; } // lách mãi không tới: tạm đổi người khác
        if (best) { this.dn = (this.dn || 0) + 1; this.dnT = 3; this.pdet = best; this.detour = { x: best[0], z: best[1], t: Math.min(2.4, .4 + .5 * this.dn) }; }
        else if (this.target && this.team === 1) this.target = null; } // không lối nào: bỏ mục tiêu, chọn người khác
    }
    this.pose(dt);
  }

  pose(dt) {
    const P = this.p, s = this.state, t = this.t;
    let aL = -.9, aR = -.7, lL = 0, lR = 0, bx = .08, zL = .15, zR = -.15, by = .95, rate = 18;
    const calm = !inFight(); // ngoài sân thì đi đứng bình thường, không thủ thế
    if (calm) { aL = aR = 0; zL = .08; zR = -.08; bx = 0; }
    if (s === 'walk') {
      const sp = this.vel.length(), k = Math.sin(this.anim * (6 + sp * 1.4)) * Math.min(1, sp / 4) * .8;
      lL = k; lR = -k;
      if (calm) { aL = k * .8; aR = -k * .8; } else { aL = -.8 - k * .4; aR = -.6 + k * .4; bx = .08 + sp * .015; }
    } else if (s === 'block') { aL = aR = -2.3; zL = .55; zR = -.55; bx = .15; }
    else if (s === 'attack') {
      const a = this.atk, wind = t < a.start, act = t < a.start + a.active + .06;
      const pz = a.pose === 'jabR' && this.alt ? 'jabL' : a.pose;
      rate = 40;
      if (pz === 'jabR') { aR = wind ? .5 : act ? -1.6 : -.9; bx = act && !wind ? .25 : .1; }
      else if (pz === 'jabL') { aL = wind ? .5 : act ? -1.6 : -.9; bx = act && !wind ? .25 : .1; }
      else if (pz === 'upper') { aR = wind ? .9 : act ? -2.8 : -1.2; bx = wind ? -.1 : .3; lL = wind ? .3 : -.3; }
      else if (pz === 'kick') { lR = wind ? .5 : act ? -1.5 : -.4; bx = wind ? 0 : -.25; aL = -1.2; aR = -.3; }
      else if (pz === 'spin') { zL = 1.5; zR = -1.5; aL = aR = 0; lL = .3; lR = -.3; }
      else if (pz === 'swing') { aR = wind ? 1.2 : act ? -1.7 : -.8; zR = wind ? -.6 : .2; bx = act && !wind ? .3 : -.05; }
      else if (pz === 'grab') { aL = aR = wind ? -1.5 : act ? .5 : -.6; zL = wind ? .3 : .1; zR = -zL; bx = wind ? .15 : act ? .65 : .2; by = act && !wind ? .8 : .95; }
      else if (pz === 'overhead') { aL = aR = wind ? -3 : act ? -1.3 : -1; bx = wind ? -.2 : .35; }
    } else if (s === 'hit') { bx = -.35; aL = aR = .3; rate = 30; }
    else if (s === 'down') { bx = -1.5; by = .3; aL = aR = -2.8; lL = lR = .1; rate = 12; }
    else if (s === 'getup') { bx = -.4; by = .7; }
    else if (s === 'bow') { bx = 1; by = .8; aL = aR = .25; lL = lR = -.5; rate = 6; }
    else if (s === 'dodge') { bx = .6; by = .6; lL = -1; lR = .6; aL = aR = .6; rate = 30; }
    else if (!calm) bx += Math.sin(this.anim * 4) * .03;
    if (this.weapon && (s === 'idle' || s === 'walk') && !calm) { aR = -.5; if (this.weapon.type === 'ghe') aL = aR = -1.4; }
    const k = 1 - Math.exp(-rate * dt);
    const L = (o, key, v) => { o[key] += (v - o[key]) * k; };
    L(P.armL.rotation, 'x', aL); L(P.armR.rotation, 'x', aR);
    L(P.armL.rotation, 'z', zL); L(P.armR.rotation, 'z', zR);
    L(P.legL.rotation, 'x', lL); L(P.legR.rotation, 'x', lR);
    L(P.body.rotation, 'x', bx); L(P.body.position, 'y', by);
    if (P.mouth) { const ms = s === 'hit' || s === 'down' ? 3.4 : s === 'attack' ? 2.4 : s === 'block' ? .6 : 1, ang = !calm && (s === 'attack' || s === 'block' || s === 'walk') ? .32 : s === 'hit' || s === 'down' ? -.3 : 0;
      L(P.mouth.scale, 'y', ms); L(P.brows[0].rotation, 'z', -ang); L(P.brows[1].rotation, 'z', ang);
      P.body.scale.y = s === 'idle' ? 1 + Math.sin(this.anim * 2.6) * .02 : 1; }
    this.g.rotation.y = this.face;
    P.shadow.position.set(this.pos.x, .02, this.pos.z);
    let er = 0, eg = 0, eb = 0;
    if (this.flash > 0) { er = .9; eg = .1; eb = .1; }
    else if (this.team === 1 && s === 'attack' && t < this.atk.start) { const w = .5 + .5 * Math.sin(t * 40); er = .6 * w; eg = .45 * w; }
    else if (this.inv > 0 && this.isPlayer && s !== 'attack') { er = eg = eb = .25; }
    if (er !== this.lastE || eg !== this.lastG) { this.lastE = er; this.lastG = eg; for (const m of P.mats) m.emissive.setRGB(er, eg, eb); }
    if (this.bar) {
      this.bar.visible = !this.dead && mode !== 'cine';
      this.bar.position.set(this.pos.x, 2.35 * this.g.scale.x, this.pos.z);
      this.bar.quaternion.copy(camera.quaternion);
      const r = Math.max(0, this.hp / this.maxHp);
      this.barFg.scale.x = Math.max(.001, r); this.barFg.position.x = (r - 1) * this.barW / 2;
    }
    if (this.label) {
      const v = new V3(this.pos.x, 2.6 * this.g.scale.x, this.pos.z).project(camera);
      const on = !this.dead && v.z < 1 && this.labelOn !== false && mode !== 'cine';
      this.label.style.display = on ? '' : 'none';
      if (on) this.label.style.transform = `translate(${((v.x + 1) / 2 * innerWidth) | 0}px,${((1 - v.y) / 2 * innerHeight) | 0}px) translate(-50%,-100%)`;
    }
    if (this.bub) {
      if ((this.bub.t -= dt) <= 0 || this.dead) this.unsay();
      else {
        const v = new V3(this.pos.x, 2.6 * this.g.scale.x, this.pos.z).project(camera);
        this.bub.el.style.display = v.z < 1 ? '' : 'none';
        this.bub.el.style.transform = `translate(${((v.x + 1) / 2 * innerWidth) | 0}px,${((1 - v.y) / 2 * innerHeight - (this.label ? 16 : 4)) | 0}px) translate(-50%,-100%)`;
      }
    }
    if (this.aura) { this.aura.visible = !this.dead; this.aura.position.set(this.pos.x, .03, this.pos.z); }
    if (this.halo) { this.halo.visible = !this.dead && this.state !== 'down'; this.halo.position.set(this.pos.x, .04 + (this.pos.y || 0), this.pos.z); const k = 1 + Math.sin(this.anim * 3) * .06; this.halo.scale.set(k, k, 1); }
  }

  remove() {
    if (this.label) this.label.remove();
    this.unsay();
    for (const o of [this.g, this.p.shadow, this.bar, this.aura, this.halo]) {
      if (!o) continue;
      if (o.parent) o.parent.remove(o);
      o.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); });
    }
  }
}
const coins = [];
function clearFighters() { clearHomeDecor(); for (const f of fighters) f.remove(); fighters.length = 0; for (const c of coins) if (c.m.parent) c.m.parent.remove(c.m); coins.length = 0; }
function dropCoin(f) {
  const big = f.boss || f.lt; if (!big && Math.random() >= .25) return;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .06, 10), new THREE.MeshBasicMaterial({ color: 0x3ccfff }));
  m.position.set(f.pos.x + rand(-.5, .5), .25, f.pos.z + rand(-.5, .5)); W.group.add(m); coins.push({ m, v: big ? 10 : 2 });
}
function stepCoins(dt) {
  for (const c of coins.slice()) {
    c.m.rotation.z += dt * 4; c.m.rotation.x = 1.2;
    if (player.alive && Math.hypot(c.m.position.x - player.pos.x, c.m.position.z - player.pos.z) < 1.3) {
      player.rage = Math.min(100, player.rage + c.v * 2); popup(c.m.position.clone().setY(1.6), `+${c.v * 2} NỘ`, 'blk'); sfx('block'); c.m.parent.remove(c.m); coins.splice(coins.indexOf(c), 1);
    }
  }
}

// ---------- Nhập liệu ----------
const keys = {}, pressed = {};
const touch = { mx: 0, mz: 0, block: false, run: false };
addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
  if (!e.repeat) { pressed[e.code] = true; onKeyUI(e.code); }
  keys[e.code] = true;
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function readInput() {
  let mx = touch.mx, mz = touch.mz;
  if (keys.KeyA || keys.ArrowLeft) mx -= 1;
  if (keys.KeyD || keys.ArrowRight) mx += 1;
  if (keys.KeyW || keys.ArrowUp) mz -= 1;
  if (keys.KeyS || keys.ArrowDown) mz += 1;
  const any = (...c) => c.some((k) => pressed[k]);
  const r = {
    mx, mz, run: keys.ShiftLeft || keys.ShiftRight || touch.run,
    punch: any('KeyJ', 'KeyZ', 't_punch'), kick: any('KeyK', 'KeyX', 't_kick'),
    dodge: any('Space', 't_dodge'), special: any('KeyU', 'KeyV', 't_special'),
    interact: any('KeyJ', 'KeyE', 'Enter', 't_punch', 't_act'), call: any('KeyQ', 't_call'), duel: any('KeyT', 't_duel'),
    block: keys.KeyL || keys.KeyC || touch.block,
  };
  if (r.punch && battle && battle.hub === 'heir' && battle.heirDuel) { heirCheer(); r.punch = r.kick = false; }
  for (const k in pressed) delete pressed[k];
  return r;
}

function smartFoe(f) { // địch: ưu tiên người đang yếu và Phong, không chạy quá xa
  let best = null, bs = 1e9;
  for (const o of fighters) {
    if (o.team === f.team || o.team === 2 || o.dead || o.state === 'down' || (o.duelWith && o.duelWith !== f) || o === f.skipT) continue;
    const d = o.pos.distanceTo(f.pos), r = o.hp / o.maxHp;
    const sc = d - (r < .4 && d < 9 ? 3 : 0) - (o.isPlayer && d < 10 ? 1.5 : 0) - (o === f.target ? 1 : 0);
    if (sc < bs) { bs = sc; best = o; }
  }
  return best;
}
function nearestFoe(f, maxD = 1e9) {
  let best = null, bd = maxD;
  for (const o of fighters) {
    if (o.team === f.team || o.team === 2 || o.dead || o.state === 'down' || (o.duelWith && o.duelWith !== f)) continue;
    const d = o.pos.distanceTo(f.pos);
    if (d < bd) { bd = d; best = o; }
  }
  return best;
}

function moveFree(p, inp, dt) {
  const mv = new V3(inp.mx, 0, inp.mz);
  if (mv.lengthSq() > 1) mv.normalize();
  if (mv.lengthSq() > .02) {
    if (p.state !== 'walk') p.set('walk');
    p.vel.copy(mv).multiplyScalar(p.speed * (inp.run ? 1.6 : 1));
    p.turnToward(mv, dt);
  } else {
    if (p.state !== 'idle') p.set('idle');
    p.vel.multiplyScalar(Math.exp(-20 * dt));
  }
}

function controlPlayer(p, dt, inp) {
  if (p.sweepCd > 0) p.sweepCd -= dt;
  if (p.ironT > 0 && (p.ironT -= dt) <= 0) { p.armor = false; popup(p.pos.clone().setY(2.4), 'HẾT THIẾT BÍCH', 'blk'); }
  if (inp.run && p.state === 'walk' && p.stam > 0) p.stam = Math.max(0, p.stam - 18 * dt);
  else if (p.state !== 'block') p.stam = Math.min(p.staMax, p.stam + 22 * dt);
  if (p.stam < 1) inp.run = false;
  if (inp.punch) p.buf = { k: 'punch', t: .4 };
  else if (inp.kick) p.buf = { k: 'kick', t: .4 };
  else if (inp.dodge) p.buf = { k: 'dodge', t: .25 };
  else if (inp.special) p.buf = { k: 'special', t: .3 };
  if (p.buf && (p.buf.t -= dt) <= 0) p.buf = null;
  const mv = new V3(inp.mx, 0, inp.mz);
  if (mv.lengthSq() > 1) mv.normalize();
  const moving = mv.lengthSq() > .02;
  const free = ['idle', 'walk', 'block'].includes(p.state);
  const chainable = p.state === 'attack' && p.atk.next && p.t >= p.atk.start + p.atk.active;
  if (p.buf && (free || chainable)) {
    const k = p.buf.k;
    const aim = () => { const e = nearestFoe(p, 3.5); if (e) p.faceToward(e); else if (moving) p.faceTo(mv); };
    if (k === 'punch' && inp.block && free && !p.weapon && throwTry(p)) p.buf = null;
    else if (k === 'punch') {
      const it = !p.weapon && free ? nearItem(p) : null;
      if (it) {
        items.splice(items.indexOf(it), 1); it.mesh.parent.remove(it.mesh);
        p.giveWeapon(it.type, it.dur); popup(p.pos.clone().setY(2.3), 'NHẶT ' + WEAPONS[it.type].name.toUpperCase(), 'blk');
      } else if (p.weapon) { if (free) { aim(); p.startAttack(WEAPONS[p.weapon.type].atk); } else return; }
      else { aim(); p.cN = chainable ? (p.cN || 1) + 1 : 1; const seq = save.skills.q2 ? ['p1', 'p2', 'p1', 'p3'] : ['p1', 'p2', 'p3']; p.startAttack(seq[Math.min(p.cN, seq.length) - 1]); }
      p.buf = null;
    }
    else if (k === 'kick' && inp.block && baoOk(2) && free && (p.sweepCd || 0) <= 0) { p.sweepCd = 3; p.startAttack('sweep'); popup(p.pos.clone().setY(2.4), 'QUÉT CHÂN!', 'big'); p.buf = null; }
    else if (k === 'kick') { aim(); if (p.weapon) throwWeapon(p); else p.startAttack('kick'); p.buf = null; }
    else if (k === 'dodge' && p.dodgeCd <= 0 && p.stam >= (save.skills.t2 ? 10 : 20)) {
      p.stam -= save.skills.t2 ? 10 : 20;
      const dir = moving ? mv.clone().normalize() : p.fwd().negate(), e = baoOk(1) ? nearestFoe(p, 2.6) : null;
      tutCount('d');
      if (e && (moving ? dir.dot(e.pos.clone().sub(p.pos).setY(0).normalize()) > .3 : true)) { // Né Gió: lướt ra sau lưng địch
        const bk = e.pos.clone().addScaledVector(e.fwd(), -1.2); p.pos.x = bk.x; p.pos.z = bk.z; p.faceToward(e); p.set('dodge'); p.vel.set(0, 0, 0); p.inv = .45; p.dodgeCd = .5;
        popup(p.pos.clone().setY(2.4), 'NÉ GIÓ!', 'big'); p.buf = null; return;
      }
      p.set('dodge'); p.vel.copy(dir).multiplyScalar(13); p.inv = .35; p.dodgeCd = save.skills.t2 ? .4 : .55;
      if (moving) p.faceTo(dir);
      p.buf = null;
    } else if (k === 'special' && comboReady()) { p.buf = null; comboFire();
    } else if (k === 'special' && p.rage >= 100) {
      p.rage = 0; p.buf = null; shake = .5; doRage(p); morale(1, -6); tutCount('r');
    }
  }
  if (['idle', 'walk', 'block'].includes(p.state)) {
    if (inp.block) {
      if (p.state !== 'block') p.set('block');
      p.vel.multiplyScalar(.5);
      const e = nearestFoe(p, 5); if (e) p.turnToward(e.pos.clone().sub(p.pos), dt, 10);
    } else moveFree(p, inp, dt);
  }
}

// ---------- AI (địch và tay sai) ----------
const SLOTS = [[-1.5, 1.3], [1.5, 1.3], [0, 2.4]];
const slotOff = (i) => i < 3 ? SLOTS[i] : W === ARENA && mode === 'battle' ? [((i - 3) % 3 - 1) * 1.1, 1.2 + Math.floor((i - 3) / 3) * 1] : [((i - 3) % 4 - 1.5) * 1.3, 3.4 + Math.floor((i - 3) / 4) * 1.1];
function formOff(f) { // chỗ đứng khi rảnh: lính thành cụm vòng cung phía sau–hai bên tướng của đội (cận vệ quanh Phong), xoay theo hướng người dẫn
  const L = f.lead && !f.lead.dead ? f.lead : player;
  if (f.fi == null || (!f.sold && !f.allyS && f.slot < 3)) { const s = slotOff(Math.min(f.slot ?? 0, 2)); return [L.pos.x + s[0] * .8, L.pos.z + s[1] * .8]; } // tướng: ngay cạnh Phong
  const fw = L.fwd(), r = Math.floor(f.fi / 5), k = f.fi % 5, a = Math.atan2(-fw.x, -fw.z) + (k - 2) * .55 * (r % 2 ? 1.15 : 1), rad = (L === player ? 2.2 : 1.6) + r * 1.15;
  return [L.pos.x + Math.sin(a) * rad, L.pos.z + Math.cos(a) * rad];
}
function follow(f, dt) {
  const [gx, gz] = inFight() ? formOff(f) : (() => { const P = f.lead && !f.lead.dead ? f.lead.pos : player.pos, s = slotOff(f.slot); return [P.x + s[0], P.z + s[1]]; })();
  const goal = new V3(gx, 0, gz), wp = via(f, goal);
  if (wp) goal.set(wp[0], 0, wp[1]);
  const to = new V3(goal.x - f.pos.x, 0, goal.z - f.pos.z);
  const d = to.length();
  if (!f.flw && d > (inFight() ? 3 : 1.2)) { f.flw = true; f.flwT = 0; } else if (f.flw && (d < (inFight() ? 1.2 : .6) || (inFight() && (f.flwT += dt) > 2.5 && d < 2.6))) f.flw = false; // tới gần chỗ (hoặc bị chen mãi không vào được) thì thôi // vùng đệm: chỉ đi khi lệch chỗ quá 3 m, tới nơi thì đứng yên
  if (f.flw) {
    if (f.state !== 'walk') f.set('walk');
    f.vel.copy(to.normalize()).multiplyScalar(f.speed * (d > 6 ? 1.8 : 1.15));
    f.turnToward(f.vel, dt);
  } else {
    if (f.state !== 'idle') f.set('idle');
    f.vel.multiplyScalar(Math.exp(-15 * dt));
    f.turnToward(player.fwd(), dt, 4);
  }
}
function assignTargets() {
  const ens = [], al = [];
  for (const f of fighters) {
    if (f.dead || f.team === 2 || f.isPlayer) continue;
    if (f.team === 0) { al.push(f); continue; }
    f.target = inFight() && !f.boss ? smartFoe(f) : nearestFoe(f);
    if (f.target) ens.push(f);
  }
  allyTargets(al);
  ens.sort((a, b) => a.pos.distanceTo(a.target.pos) - b.pos.distanceTo(b.target.pos));
  const cnt = new Map(), guards = ens.filter((e) => !e.boss).length;
  const rush = battle && battle.rushT > 0 && player.alive && player.state !== 'down';
  for (const e of ens) {
    const n = cnt.get(e.target) || 0;
    e.aggr = e.boss ? !(e.cmd && guards >= 2) : n < (hardOn() ? 4 : 3); // lớp trưởng núp sau khi còn đàn em
    if (!e.boss) cnt.set(e.target, n + 1);
    e.flankA = e.boss ? 0 : [0, 1.15, -1.15, 2.3, -2.3, 3.14][n % 6]; // mỗi đứa vây một hướng
    if (rush && !e.boss) { e.target = player; e.aggr = true; } // "DỒN NÓ!"
  }
  const m = battle && battle.mini, D = battle && battle.duel;
  if (m) { m.a.target = m.b; m.b.target = m.a; m.a.aggr = m.b.aggr = true; }
  if (D) for (const f of D.set) if (f.team === 1) { f.target = player; f.aggr = true; }
  const T = tdOn(); if (T) { T.boss.target = T.L; T.L.target = T.boss; T.boss.aggr = T.L.aggr = true; }
  const cv = battle && battle.civ; if (cv && !cv.dead) ens.forEach((e, k) => { if (k % 2 === 0) { e.target = cv; e.aggr = true; } }); // phục kích nhắm cả người được hộ tống
}
// quân mình: chia nhau đánh (không dồn cục), tướng/phó tướng săn đầu sỏ, che cho Phong khi Phong yếu, lính sắp gục thì lùi về sau lưng Phong
function allyTargets(al) {
  const GT = battle && battle.gate && !battle.gate.down ? battle.gate : null;
  const foes = fighters.filter((o) => o.team === 1 && !o.dead && o.state !== 'down' && !o.duelWith && !(GT && o.pos.z < GT.z));
  const cnt = new Map(), low = player.alive && player.hp < player.maxHp * .35;
  const ord = battle && !battle.hub ? battle.order || 'charge' : 'charge', bigs = foes.filter((o) => o.boss || o.lt);
  const cap = (o) => ord === 'boss' && (o.boss || o.lt) ? 9 : o.boss ? 5 : o.lt ? 3 : 2, lead = { phong: player };
  for (const f of fighters) if (f.team === 0 && f.heroId && !f.isPlayer && (!lead[f.heroId] || lead[f.heroId].dead)) lead[f.heroId] = f;
  al.sort((a, b) => (b.hero || b.lt ? 1 : 0) - (a.hero || a.lt ? 1 : 0)); // tướng chọn trước
  const grp = {}; for (const f of al) if (!f.hero && !f.isPlayer && (f.sold || f.allyS || !f.lt)) { const g = f.sq || f.allyS || '_'; f.fi = grp[g] = (grp[g] ?? -1) + 1; } else f.fi = null; // số thứ tự trong đội (đội hình)
  for (const f of al) {
    if (f.benched) { f.aggr = false; f.target = null; continue; }
    f.aggr = true;
    const L = f.sold && f.sq ? lead[f.sq] : null, Ldown = !!L && L !== player && (L.dead || L.state === 'down');
    f.lead = L && !Ldown ? L : null;
    if (Ldown) { if (!f.shaken) { f.shaken = true; popup(f.pos.clone().setY(2.2), 'NAO NÚNG', 'blk'); } f.aggr = false; } // tướng gục: cả đội chùn tay
    else f.shaken = false;
    if (f.sold && !f.fallT && f.hp < f.maxHp * .25 && f.state !== 'down' && player.alive && foes.length) { // lùi lại băng bó
      f.fallT = 5; f.target = null; popup(f.pos.clone().setY(2.2), 'LÙI!', 'blk'); continue;
    }
    if (f.fallT > 0) { f.target = null; continue; }
    const big = f.hero || f.lt, cur = f.target; // tự do khắp sân: không còn vòng bám quanh Phong (GIỮ HÀNG mới bám)
    let best = null, bs = 1e9;
    for (const o of foes) {
      const n = cnt.get(o) || 0; if ((n >= cap(o) && o !== cur) || o === f.skipT) continue;
      const fl = ord === 'flank' && f.sold && f.fi % 2 === 1; // vây sau lưng: lính số lẻ săn bọn đứng xa Phong nhất
      let sc = o.pos.distanceTo(f.pos) + n * 2.2 - (fl ? o.pos.distanceTo(player.pos) * 1.5 : 0);
      if (big && (o.boss || o.lt) && sc < 12) sc -= 5;          // tướng săn phó tướng / đầu gấu
      if (o.target === player) sc -= low ? 5 : 1.2;             // che cho Phong
      if (o === cur) sc -= 1.5;                                 // giữ mục tiêu cũ, khỏi giật qua lại
      if (ord === 'hold' && o.pos.distanceTo(player.pos) > 5.5) continue; // giữ hàng: chỉ đánh địch quanh Phong
      if (ord === 'boss' && bigs.length && (o.boss || o.lt)) sc -= 20;    // dồn đầu gấu / phó tướng
      if (f.lead && f.lead.target === o) sc -= 3;               // đánh cùng mục tiêu với tướng của đội
      if (f.lead && f.lead !== player) sc += o.pos.distanceTo(f.lead.pos) * .6; // bám quanh tướng mình (đội đánh theo tướng)
      if (sc < bs) { bs = sc; best = o; }
    }
    if (!best && GT && f.pos.z > GT.z) best = GT.slot[((f.fi != null ? f.fi + 3 : f.slot || 0) * 3) % GT.slot.length]; // cổng còn đứng: dồn vào xô cổng
    f.target = best; if (best) cnt.set(best, (cnt.get(best) || 0) + 1);
  }
}
function bossRetreat(f) { // giữa trận đổi chỗ: đầu gấu bỏ chạy ra hành lang / sang góc khác, phải đuổi theo
  if (!battle || battle.hub || battle.duel || battle.td || battle.phase === 2 || battle.over || f !== battle.bossF || W === ROOF || battle.cls === FINAL || battle.cls.def) return;
  let to, where;
  if (W === ARENA) { if (f.pos.x > AWX) { to = [HLX, player.pos.z > -8 ? HZ0 + 3 : HZ1 - 3]; where = 'ra hành lang'; } else { to = [0, ZB + 2.5]; where = 'vào trong lớp'; } }
  else if (bPlace) { const s = player.pos.x < bPlace[1] ? 1 : -1; to = [bPlace[1] + s * (bPlace[3] - 2), bPlace[2] - 2]; where = 'sang góc bên kia'; }
  else return;
  f.runTo = to; f.runT = 7; f.say(pick(['Anh em đâu! Theo tao!', 'Ra đây mà đánh!', 'Chưa xong đâu!']), true);
  banner(`${f.name} bỏ chạy ${where}! Đuổi theo!`, 2);
}
function bossRally(f) { // tới nơi: gọi thêm đàn em đứng quanh
  const n = Math.min(4, fieldCap() - onField());
  for (let i = 0; i < n; i++) { spawnMember(); fighters[fighters.length - 1].pos.set(f.pos.x + rand(-2, 2), 0, f.pos.z + rand(-1.2, 1.2)); }
  if (n) { popup(f.pos.clone().setY(2.8), 'GỌI QUÂN!', 'big'); morale(1, 10); }
}
function controlAI(f, dt) {
  f.chalkT -= dt; if (f.sig) f.sigT -= dt; if (f.chargeT > 0) f.chargeT -= dt;
  if (f.boss && !f.enraged && f.hp < f.maxHp * .5) {
    f.enraged = true; f.cdR = f.cdR.map((v) => v * .55); f.speed *= 1.2; f.flash = .3;
    banner(`${f.name} nổi điên!`, 1.6); shake = .35;
    bossRetreat(f);
  }
  if (f.fallT > 0) { f.fallT = Math.max(0, f.fallT - dt); f.hp = Math.min(f.maxHp * .5, f.hp + f.maxHp * .05 * dt); if (!f.fallT && f.hp < f.maxHp * .3) f.fallT = 2; }
  if (!['idle', 'walk'].includes(f.state)) return;
  if (f.runTo) { // đầu gấu rút sang chỗ khác gom quân
    f.runT -= dt;
    const g = { x: f.runTo[0], z: f.runTo[1] }, wp = via(f, g), tx = wp ? wp[0] : g.x, tz = wp ? wp[1] : g.z, v = new V3(tx - f.pos.x, 0, tz - f.pos.z);
    if ((!wp && v.length() < 1.2) || f.runT <= 0) { f.runTo = null; bossRally(f); }
    else { if (f.state !== 'walk') f.set('walk'); v.normalize(); f.vel.copy(v).multiplyScalar(f.speed * 1.5); f.turnToward(v, dt); return; }
  }
  if (f.detour) { // đang lách vòng vật cản
    if ((f.detour.t -= dt) > 0) { if (f.state !== 'walk') f.set('walk'); const d = new V3(f.detour.x, 0, f.detour.z); f.vel.copy(d).multiplyScalar(f.speed); f.turnToward(d, dt); return; }
    f.detour = null;
  }
  const tgt = f.target;
  if (!tgt) {
    if (f.team === 0 && player.alive) follow(f, dt);
    else { if (f.state !== 'idle') f.set('idle'); f.vel.multiplyScalar(Math.exp(-15 * dt)); }
    return;
  }
  if (!f.boss && !f.hero && !f.lt && f.hp < f.maxHp * .35 && !f.fearChk) {
    f.fearChk = true;
    if (Math.random() < clamp((12 - f.st.spi) / 12, 0, .7)) { if (f.team === 1) backOff(f, .8); else { f.fleeT = 1.8; popup(f.pos.clone().setY(2), 'SỢ!', 'blk'); } }
  }
  if (f.backT > 0) { // địch chùn: lùi 1–2 m, vẫn quay mặt về đối thủ, rồi lao vào đánh tiếp
    f.backT -= dt; const away = f.pos.clone().sub(tgt.pos).setY(0).normalize();
    if (f.state !== 'walk') f.set('walk'); f.vel.copy(away).multiplyScalar(f.speed * .6); f.turnToward(away.clone().negate(), dt);
    return;
  }
  if (f.fleeT > 0) {
    f.fleeT -= dt;
    const away = f.pos.clone().sub(tgt.pos).setY(0).normalize();
    if (f.state !== 'walk') f.set('walk');
    f.vel.copy(away).multiplyScalar(f.speed * 1.1); f.turnToward(away, dt);
    return;
  }
  if ((f.dodgeCh || f.blockCh) && f.dodgeCd <= 0) {
    for (const o of fighters) {
      if (o.team === f.team || o.team === 2 || o.dead || o.state !== 'attack' || o.t > o.atk.start || o.atkId === f.seenAtk) continue;
      if (o.pos.distanceTo(f.pos) > o.atk.range + 1.2) continue;
      f.seenAtk = o.atkId;
      if (f.blockCh && !f.weapon && Math.random() < f.blockCh) { f.faceToward(o); f.set('block'); f.blockT = .7; return; }
      if (Math.random() < f.dodgeCh) {
        const away = f.pos.clone().sub(o.pos).setY(0).normalize();
        const dir = new V3(-away.z, 0, away.x).multiplyScalar(Math.random() < .5 ? 1 : -1).addScaledVector(away, .5).normalize();
        f.set('dodge'); f.vel.copy(dir).multiplyScalar(11); f.inv = .3; f.dodgeCd = .8 * 10 / f.st.sta;
        popup(f.pos.clone().setY(2), 'NÉ!', 'blk');
        return;
      }
    }
  }
  const to = tgt.pos.clone().sub(f.pos); to.y = 0;
  const d = to.length(), dir = to.clone().normalize(), wp = via(f, tgt.pos);
  const mdir = wp ? new V3(wp[0] - f.pos.x, 0, wp[1] - f.pos.z).normalize() : dir; // đi vòng qua cửa lớp
  if (f.chalk && f.chalkT <= 0 && d > 2.5 && d < 6 && tgt.state !== 'down') { // ném phấn vào mặt
    f.chalkT = rand(6, 9); f.faceToward(tgt); f.startAttack('b_chalk'); return;
  }
  if (!f.nextAtk || (f.nextAtk.startsWith('w_') && !f.weapon)) f.nextAtk = f.weapon ? WEAPONS[f.weapon.type].atk : pick(f.atks);
  const reach = ATK[f.nextAtk].range * f.g.scale.x + tgt.radius - .15;
  const want = new V3();
  if (f.aggr) {
    if (f.sig && f.sigT <= 0 && d < 2.3 && tgt.state !== 'down') { // chiêu riêng mở sau nhiệm vụ
      f.sigT = rand(11, 14); f.faceToward(tgt); f.startAttack(f.sig.atk); if (f.sig.atk === 'sig_rush') f.chainLeft = 4;
      popup(f.pos.clone().setY(2.9), f.sig.name.toUpperCase() + '!', 'big'); shake = Math.max(shake, .25); return;
    }
    if (d < reach && f.atkCd <= 0) {
      f.faceToward(tgt); f.chainLeft = f.chain; f.startAttack(f.nextAtk); f.nextAtk = null;
      f.atkCd = rand(f.cdR[0], f.cdR[1]) * (f.counter ? .5 + .5 * f.hp / f.maxHp : 1); // lão làng: càng ít máu càng nhanh
      return;
    }
    if (f.team === 1 && f.flankA && !wp && d < 7 && d > reach * .85) { // vòng sang hướng của mình rồi mới áp sát
      const b = dir.clone().negate(), c = Math.cos(f.flankA), sn = Math.sin(f.flankA), gx = tgt.pos.x + (b.x * c - b.z * sn) * reach * .85, gz = tgt.pos.z + (b.x * sn + b.z * c) * reach * .85;
      want.set(gx - f.pos.x, 0, gz - f.pos.z); if (want.lengthSq() > 1e-4) want.normalize(); else want.copy(dir);
    } else if (d > reach * .85 || wp) want.copy(mdir);
  } else {
    want.copy(new V3(-dir.z, 0, dir.x).multiplyScalar(f.strafe * .6));
    const near = f.cmd ? 5.5 : 3.5;
    if (wp) want.copy(mdir); else if (d < near) want.sub(dir); else if (d > near + 1.5) want.add(dir);
    if (Math.random() < dt * .3) f.strafe *= -1;
  }
  for (const o of fighters) {
    if (o === f || o.dead || o.team !== f.team) continue;
    const dd = f.pos.clone().sub(o.pos); dd.y = 0;
    const l = dd.length();
    if (l < 1.3 && l > 1e-3) want.addScaledVector(dd.normalize(), (1.3 - l) * 1.5);
  }
  if (want.lengthSq() > .04) {
    if (want.lengthSq() > 1) want.normalize();
    if (f.state !== 'walk') f.set('walk');
    f.vel.copy(want).multiplyScalar(f.speed * (f.chargeT > 0 ? 1.6 : 1));
  } else {
    if (f.state !== 'idle') f.set('idle');
    f.vel.multiplyScalar(Math.exp(-15 * dt));
  }
  f.turnToward(to, dt, 8);
}
function separate() {
  for (let i = 0; i < fighters.length; i++) for (let j = i + 1; j < fighters.length; j++) {
    const a = fighters[i], b = fighters[j];
    if (a.dead || b.dead || a.state === 'down' || b.state === 'down' || Math.abs(a.pos.y - b.pos.y) > 1.2) continue;
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz), m = a.radius + b.radius;
    if (d < m && d > 1e-4) {
      const push = (m - d) / 2;
      a.pos.x -= dx / d * push; a.pos.z -= dz / d * push;
      b.pos.x += dx / d * push; b.pos.z += dz / d * push;
    }
  }
}

// ---------- Hiệu ứng chữ ----------
const popsEl = $('pops');
function popup(pos, text, cls) {
  const v = pos.clone().project(camera);
  if (v.z > 1) return;
  const el = document.createElement('div');
  el.className = 'pop ' + (cls || '');
  el.textContent = text;
  el.style.left = ((v.x + 1) / 2 * innerWidth + rand(-12, 12)) + 'px';
  el.style.top = ((1 - v.y) / 2 * innerHeight) + 'px';
  popsEl.appendChild(el);
  setTimeout(() => el.remove(), 650);
}
let bannerT = 0;
function banner(text, dur = 2) { const b = $('banner'); b.textContent = text; b.classList.add('show'); bannerT = dur; }

// ---------- Hội thoại ----------
const SPK = { phong: ['Phong', '#ffffff'], tung: ['Tùng Béo', '#d9a26b'], khoa: ['Khoa Kính', '#6fd08f'], nar: ['', '#aaaaaa'] };
let talkQ = null, talkI = 0, talkDone = null, talkPrev = null, talkFull = '', talkShown = 0, talkTimer = 0;
// hex(): xem phần công trình trên sân
function talk(lines, done, cls) {
  if (!lines || !lines.length) { if (done) done(); return; }
  talkQ = lines.map(([who, text]) => {
    let sp = SPK[who];
    if (who === 'b') sp = [cls.boss, hex(cls.color === 0x141414 ? 0xff4a3a : cls.color)];
    else if (!sp && HEROES[who]) { const c = ALL.find((x) => x.id === who); sp = [HEROES[who].name, hex(c ? (c === LONG ? 0xff4a3a : c.color) : 0xffffff)]; }
    return [sp, text];
  });
  talkI = 0; talkDone = done; if (mode !== 'talk') talkPrev = mode; mode = 'talk'; // thoại mở chồng lên thoại khác: giữ chế độ gốc, không kẹt ở 'talk'
  show('talk', true); show('touch', false); showLine();
}
function showLine() {
  const [sp, text] = talkQ[talkI];
  const nm = $('talkName'); nm.textContent = sp[0]; nm.style.color = sp[1]; nm.style.display = sp[0] ? '' : 'none';
  $('talkText').classList.toggle('nar', !sp[0]);
  talkFull = text; talkShown = 0; talkTimer = 0; $('talkText').textContent = '';
}
function stepTalk(dt) {
  if (talkShown >= talkFull.length) return;
  talkTimer += dt;
  const n = Math.min(talkFull.length, Math.floor(talkTimer * 45));
  if (n !== talkShown) { talkShown = n; $('talkText').textContent = talkFull.slice(0, n); }
}
function talkNext(skip) {
  if (mode !== 'talk') return;
  if (!skip && talkShown < talkFull.length) { talkShown = talkFull.length; $('talkText').textContent = talkFull; return; }
  if (!skip && ++talkI < talkQ.length) { showLine(); return; }
  show('talk', false); mode = talkPrev; setHud(mode === 'hub' || mode === 'battle' ? mode : null);
  for (const k in pressed) delete pressed[k];
  const d = talkDone; talkDone = null; if (d) d();
}
$('talk').addEventListener('pointerdown', (e) => { if (e.target.id !== 'talkSkip') talkNext(); });
$('talkSkip').onclick = () => talkNext(true);

// ---------- Chế độ chơi ----------
let mode = 'title', battle = null, nearDoor = null, lastDoor = null;
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const show = (id, on) => $(id).classList.toggle('hidden', !on);
function setHud(m) { if (arguments[0] !== 'hub' && typeof areaNow !== 'undefined') { areaNow = null; const at = document.getElementById('areaTag'); if (at) at.classList.remove('on'); } // tên khu chỉ hiện khi đi lại ở sân
  show('hud', !!m); $('hud').dataset.mode = m || 'hub';
  show('touch', !!m && isTouch);
}
const playerOpts = () => { const o = { ...heroOpts('phong'), isPlayer: true }; if (orgIs('vo')) o.st = { ...o.st, hp: o.st.hp * 1.15 }; return o; };

function enterHub() {
  if (W === FIELD) fadeFrom(); // ra khỏi map trận: mờ ra
  baseCls = null; // về sân trường thì không còn ở căn cứ lớp (tránh closeMenu đưa mode về 'base' giữa sân)
  HUB.sky = SKY_T[save.slot || 0]; setWorld(HUB); if (closedNow() && !save.gdx.scene) setTimeout(() => { if (mode === 'hub') banner(wd() === 6 ? '☀ Chủ nhật – trường nghỉ, lớp đóng cửa. Ra phố, hẹn đánh hoặc liên hoan.' : '🌙 Trường đã vắng – lớp đóng cửa. Ra phố, hẹn đánh, hoặc về nhà ngủ.', 3); }, 400); playMusic('hub'); timeHud();
  hubFight = false; bPlace = null; bFlip = false; HUB.bounds = { ...HUB_BOUNDS }; HUB.colliders = HUB.colliders.filter((c) => !HUB.desks.some((d) => d.col === c)); for (const d of HUB.desks) { d.down = false; d.g.rotation.z = 0; d.g.position.y = 0; HUB.colliders.push(d.col); } stageSetup(); areaNow = null;
  if (hubRing) { if (hubRing.parent) hubRing.parent.remove(hubRing); hubRing.geometry.dispose(); hubRing = null; }
  clearFighters(); clearRings(); popsEl.innerHTML = ''; freeze = shake = 0; show('bossBar', false); show('tutSkip', false);
  const start = hubReturn ? hubReturn.pos : lastDoor ? lastDoor.pos.clone().addScaledVector(lastDoor.out, lastDoor.up ? .3 : 2) : new V3(0, 0, 12);
  const face = hubReturn ? hubReturn.face : lastDoor ? lastDoor.face : Math.PI;
  hubReturn = null; ambushT = 0;
  { const zk = !(start.y > 1) && zoneAt(start); if (zk && save.zones[zk] !== 'phong') { const Z = ZONES[zk], dx = start.x - Z[1], dz = start.z - Z[2], d = Math.hypot(dx, dz) || 1; start.x = Z[1] + dx / d * (Z[4] + 1.2); start.z = Z[2] + (d > .01 ? dz / d : 1) * (Z[4] + 1.2); } } // trả về ngoài mép khu của phe khác
  player = new Fighter({ ...playerOpts(), x: start.x, z: start.z, face });
  const ros = roster();
  save.team = save.team.filter((id) => ros.includes(id));
  if (!save.solo) save.team.slice(0, 3).forEach((id, i) => { if (heroFit(id) && !capOf(id)) new Fighter({ ...heroOpts(id), slot: i, x: start.x + SLOTS[i][0], z: start.z + SLOTS[i][1], face }); });
  sneak = null;
  if (start.y > 1) for (const f of fighters) if (f.team === 0) { f.fl = 1; f.pos.y = FLOOR_H; clampRects(f.pos, UP_RECTS); }
  $('pname').textContent = `PHONG · CẤP ${lvOf('phong')}`;
  $('fameTxt').textContent = `"${titleOf()}" · Danh tiếng ${save.fame}`;
  for (const d of HUB.doors) {
    const st = d.cls.home ? 'won' : classState(d.cls);
    const side = new V3(d.out.z, 0, -d.out.x);
    for (const s of [-1, 1]) {
      const p = d.pos.clone().addScaledVector(side, s * 2.2).addScaledVector(d.out, -.6);
      const g = new Fighter({ team: 2, st: MEMBER, x: p.x, z: p.z, face: d.face, look: st === 'won' ? factionLook() : memberLook(d.cls) });
      if (d.up) { g.upStay = true; g.fl = 1; g.pos.y = FLOOR_H; }
    }
    d.ring.material.color.setHex(d.cls.home ? 0xffffff : save.raid && save.raid.id === d.cls.id ? 0xff2020 : (save.betray && d.cls.id === '11C') || save.lost[d.cls.id] ? 0xff3a9a : { won: 0x3cd65a, open: 0xffdf3a, soon: 0xff8a3a, lock: 0xdd3333 }[st]);
    d.door.material.color.setHex(st === 'lock' || st === 'soon' ? 0x555555 : d.cls === LONG ? 0x8a1010 : d.cls.color);
  }
  initFacs(); spawnRoamers(); updateFac(); updateDecor(); spawnAlley(); alleyIn = inAlley(player.pos); fadeFloors();
  if (finalRing) { HUB.group.remove(finalRing); finalRing.geometry.dispose(); finalRing = null; }
  invHub(); fhelpHub(); outHub(); streetHub(); hkHub(); gdxWreck();
  if (gdxDue()) setTimeout(gdxStart, 600); else if (gdxMeetDue()) setTimeout(gdxMeet, 600); else if (gdxAllyDue()) setTimeout(gdxAllies, 600);
  if (save.gdx.scene === 1) { letterbox(true); setTimeout(() => { if (!cs && save.gdx.scene === 1 && gdxK && !gdxTold) banner('Kính nằm giữa sân – lại gần hỏi chuyện', 3); }, 800); }
  if (finalOpen() && !save.final && !isWon(LONG)) { // Hắc Long Hội đứng giữ giữa sân
    finalRing = new THREE.Mesh(new THREE.RingGeometry(2.6, 3, 40), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: .6, side: THREE.DoubleSide, depthWrite: false }));
    finalRing.rotation.x = -Math.PI / 2; finalRing.position.set(FINAL_AT.x, .05, FINAL_AT.z); HUB.group.add(finalRing);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, x = FINAL_AT.x + Math.cos(a) * 3.8, z = FINAL_AT.z + Math.sin(a) * 3.8;
      new Fighter({ team: 2, st: MEMBER, x, z, face: Math.atan2(x - FINAL_AT.x, z - FINAL_AT.z), look: { ...memberLook(LONG)} }); }
  }
  $('pheCount').textContent = `${wonCount()}/${CLASSES.length} · LÍNH ${soldierPool()}`;
}

// ---------- Tướng đi lại trong trường ----------
// Nơi quen của từng tướng (toạ độ trên sân) + động tác khi dừng lại
const HANG = {
  tung: { at: [[-12, 15.2], [-10, 15], [-3, 15.5], [41.5, -37.2]], act: 'eat' },
  khoa: { at: [[-8, 7.3], [4, -4.8], [-6, 4]], act: 'read' },
  // địa bàn hội: Võ – khu thể thao, Quậy – hẻm sau/nhà xe, Thượng Lưu – căng tin/nhà đa năng; trung lập đi khắp sân
  '10A': { at: [[39.5, -37.6], [46.5, -36.6], [-47, -35]], act: 'read' },
  '10B': { at: [[-44, 6], [-40, 8.5], [-48, 3.5]], act: 'kick' },
  '10C': { at: [[8, 10.2], [0, 4], [-6, -4], [-4, -36]], act: 'dance' },
  '11A': { at: [[31, -6], [31.5, 4], [48.5, -4]], act: 'idle' },
  '11B': { at: [[-50, -12], [-45, -18], [-56.5, -11]], act: 'train' },
  '11C': { at: [[44, -38.2], [41.2, -36.6], [47.2, -36.8]], act: 'eat' },
  '12A': { at: [[-50, -35.5], [-44.5, -37], [42, -35.5]], act: 'idle' },
  '12B': { at: [[-52, -15], [-38, -12], [-44, -1]], act: 'train' },
  '12C': { at: [[15.5, 16.3], [0, 14], [-12, -31], [18, -36]], act: 'idle' },
  '10D': { at: [[48, 10], [49, -12], [31, 10]], act: 'idle' },
  '11D': { at: [[-10, -13], [-14, -16], [-5, -14]], act: 'idle' },
  '12D': { at: [[31, -12], [32, 14], [50.5, 2]], act: 'idle' },
  HL: { at: [[15, -18.8], [0, 0], [-6, -10.4]], act: 'idle' },
};
// foe: khích khi còn là địch · friend: chuyện phiếm · end: sau khi thống nhất · past: chuyện quá khứ (mở ở 3 tim). 'b' = chính tướng đó
const CHAT = {
  tung: { friend: ['Ăn gì chưa? Căng tin hôm nay có bánh mì pate đấy.', 'Đứa nào bắt nạt cậu cứ bảo tớ. Tớ ngồi lên nó.'], end: 'Cả trường nghe cậu rồi. Tớ thì vẫn chỉ muốn ăn thôi.',
    past: [['tung', 'Hồi cấp hai tớ bị gọi là "thùng phi", bị xô ngã giữa sân suốt.'], ['tung', 'Rồi tớ nhận ra: đứng thật vững thì không ai xô nổi nữa.'], ['phong', 'Giờ cậu là bức tường của cả phe đấy.']] },
  khoa: { friend: ['Tớ ghi chép điểm yếu của từng lớp rồi. Muốn xem không?', 'Kính tớ vỡ 3 lần tuần này. Đáng.'], end: 'Theo tính toán của tớ, trường mình chưa bao giờ yên thế này.',
    past: [['khoa', 'Năm ngoái Minh 10A lấy bài kiểm tra của tớ rồi ghi tên nó vào.'], ['khoa', 'Tớ không đánh lại được, nên học cách quan sát: ai mạnh, ai yếu, ai sẽ thắng.'], ['phong', 'Và cậu đặt cược vào tôi.'], ['khoa', 'Ván cược đúng nhất đời tớ.']] },
  '10A': { foe: ['Lại đi lạc à? Xác suất mày qua được lớp tao: thấp lắm.', 'Đứng xa ra, IQ tao tụt mất.'], friend: ['Tao tính lại rồi. Đi với mày, tỉ lệ thắng 96,3%.', 'Sách này dạy đánh nhau bằng vật lý: đòn bẩy, mô-men…'], end: 'Kết quả cuối cùng: mày. Không cần làm tròn.',
    past: [['b', 'Bố tao muốn tao đậu chuyên Toán. Trượt một lần, ông không nói chuyện với tao cả năm.'], ['b', 'Từ đó tao chỉ tin vào con số… và nắm đấm.'], ['phong', 'Thử tin thêm anh em xem. Cái đó không cần tính.']] },
  '10B': { foe: ['Ê quả bóng di động! Lại đây tao sút cho phát.', 'Sân này của tao, biến!'], friend: ['Chiều đá bóng không? Đội mình thiếu thủ môn.', 'Cú sút tao giờ còn mạnh hơn. Muốn đỡ thử không?'], end: 'Giải trường năm nay, phe mình vô địch chắc.',
    past: [['b', 'Tao từng được gọi lên đội trẻ tỉnh. Gãy chân ngay tuần đầu.'], ['b', 'Mất suất, tao về trường đá… người.'], ['phong', 'Chân lành rồi thì đá bóng lại đi. Tôi ra cổ vũ.']] },
  '10C': { foe: ['Theo kịp tớ thì theo đi~ Mà chắc không kịp đâu.'], friend: ['Tớ đang tập bài mới cho văn nghệ. Cậu đứng hàng sau nhé!', 'Né đòn cũng như nhảy thôi, nghe nhịp là được.'], end: 'Cả trường giờ nhảy theo nhịp của cậu rồi đấy.',
    past: [['b', 'Người ta bảo con gái học võ, nhảy hip-hop là "không ra gì".'], ['b', 'Tớ né mấy lời đó như né đòn. Lâu dần thành giỏi né.'], ['phong', 'Giờ cả 10C nhảy theo cậu. Ai dám nói nữa?']] },
  '11A': { foe: ['Muốn thêm vết sẹo không ma mới? Tao tặng.'], friend: ['Có đứa trường bên dòm ngó phe mình. Tao để mắt rồi.', 'Đừng nhìn sẹo tao lâu thế. Ngại.'], end: 'Yên bình quá… tao thấy hơi ngứa tay.',
    past: [['b', 'Vết sẹo này không phải do đánh nhau. Tao đỡ cho em gái khi ông bố say ném chai.'], ['b', 'Từ đó tao không sợ đau. Chỉ sợ không che được cho ai.'], ['phong', 'Giờ anh có cả một phe để che rồi.']] },
  '11B': { foe: ['Võ đường không tiếp kẻ vô lễ. Đi chỗ khác.'], friend: ['Tấn trụ của cậu yếu. Ra đây tao chỉ.', 'Võ không phải để thắng, mà để không thua chính mình.'], end: 'Sư phụ tao mà thấy cảnh này chắc cũng gật đầu.',
    past: [['b', 'Võ đường nhà tao đóng cửa vì không ai học. Bố tao buồn đến đổ bệnh.'], ['b', 'Tao đánh nhau ở trường để người ta biết võ nhà tao vẫn còn.'], ['phong', 'Cuối tuần dẫn cả phe đến võ đường. Học thật.']] },
  '11C': { foe: ['Một mình mày? Tao hú một tiếng là bốn chục đứa ra!'], friend: ['Trà sữa nay tao bao. …Đùa đấy, mày bao.', 'Đông vui mới là đánh nhau, đi một mình buồn chết.'], end: 'Cả trường thành một bầy rồi! Bầy của mày.',
    past: [['b', 'Hồi nhỏ tao không có bạn. Ngồi một mình ở căng tin cả năm.'], ['b', 'Nên tao gom thật nhiều người, đông đến mức không ai bỏ tao lại được.'], ['phong', 'Anh không cần đông nữa. Anh có anh em thật rồi.']] },
  '12A': { foe: ['Tên mày nằm trong sổ đầu bài rồi. Dòng đỏ.'], friend: ['Tao xếp lịch trực nhật cho cả phe rồi. Mày được miễn.', 'Muốn chỉ huy giỏi thì phải biết ai đứng sau lưng mình.'], end: 'Lần đầu tao làm lớp trưởng cả trường mà không cần doạ ai.',
    past: [['b', 'Năm lớp 10 tao làm lớp trưởng thật thà. Bị cả lớp cô lập vì "mách cô".'], ['b', 'Tao học cách điều khiển người khác, để không bị ai điều khiển.'], ['phong', 'Giờ anh dẫn dắt được rồi. Không cần điều khiển nữa.']] },
  '12B': { foe: ['(bẻ cổ rắc rắc) …Mày nhỏ quá.'], friend: ['…Mày ăn ít quá. Cầm hộp cơm này.', 'Tao tập thêm 100 cái hít đất. Vì mày.'], end: '…Yên rồi. Hè này tao về quê phụ mẹ gặt lúa được.',
    past: [['b', 'Nhà tao làm ruộng. Tao vác lúa từ năm 8 tuổi.'], ['b', 'Lên thành phố, tụi nó gọi tao là "trâu". Tao quật hết.'], ['phong', 'Trâu thì sao. Trâu đang kéo cả phe mình đi đấy.']] },
  '12C': { foe: ['Thằng nhóc, về học bài đi. Đừng để giống tao.'], friend: ['Ra đây tao chỉ mẹo né phấn. Kinh nghiệm 3 năm.', 'Năm nay tao thi thật đấy. Mày nhắc tao học nhé.'], end: 'Thống nhất rồi thì… chắc tao phải tốt nghiệp thật thôi.',
    past: [['b', 'Tao lưu ban không phải vì dốt. Năm lớp 12 đầu, bố mất, tao đi làm nuôi em.'], ['b', 'Quay lại thì chẳng còn ai cùng lứa. Tao ở lại… cho bọn nhóc khỏi bị bắt nạt.'], ['phong', 'Năm nay anh tốt nghiệp. Bọn em lo được rồi.']] },
  '10D': { foe: ['Đấm tao đi, tao còn chưa thấy ngứa.'], friend: ['Tối nay ra quán nét không? Tao bao giờ đầu.', 'Ăn đấm nhiều thì lì, lì thì thắng. Đơn giản.'], end: 'Yên rồi thì… chắc tao cai game, ôn thi thôi.',
    past: [['b', 'Hồi bé tao bị bọn lớn chặn đường lấy tiền suốt.'], ['b', 'Đánh không lại thì tao học cách chịu đòn. Chịu mãi thành lì.'], ['phong', 'Giờ không ai chặn đường cậu nữa đâu.']] },
  '11D': { foe: ['Dãy D không phải chỗ cho mày lảng vảng.'], friend: ['Lớp tao đứng sau mày.', 'Cần người cứ gọi.'], end: 'Trường yên rồi.', past: [['b', 'Lớp tao ít khi lên tiếng.'], ['phong', 'Lên tiếng khi cần là đủ.']] },
  '12D': { foe: ['Mày bước thêm bước nữa là dính phấn đấy.'], friend: ['Đánh nhau cũng cần mưu, nhóc ạ.', 'Tao vừa nghĩ ra một cái bẫy hay lắm cho bọn trường ngoài.'], end: 'Hết chuyện để bày mưu rồi. Chán thật.',
    past: [['b', 'Tao nhỏ con nhất lớp từ cấp một. Muốn sống thì phải khôn hơn tụi nó.'], ['b', 'Người ta gọi tao là cáo. Tao coi đó là lời khen.'], ['phong', 'Cáo về phe mình thì phe mình đỡ phải liều.']] },
  HL: { friend: ['Sân thượng vẫn mở, lên hóng gió thì cứ lên.', 'Đừng tưởng tao theo mày là tao hết mạnh.'], end: 'Trường này… cuối cùng cũng có người xứng đáng.',
    past: [['b', 'Ba năm trước trường này loạn hơn bây giờ nhiều. Tao lên sân thượng vì đó là chỗ duy nhất yên.'], ['b', 'Tao làm vua để không ai dám làm loạn. Nhưng làm vua thì cô đơn.'], ['phong', 'Giờ không có vua. Chỉ có anh em.']] },
};
// Nhiệm vụ riêng (mở khi 3 tim + đã nghe chuyện quá khứ): Phong + tướng đó đánh 6 tên + 1 đầu sỏ ngay trong sân. Xong thì mở chiêu riêng
const QUEST = {
  tung: { at: [-11, 12], col: 0x4a4a52, boss: 'Trùm ăn chặn', title: 'Dẹp bọn ăn chặn ở căng tin!', sig: { name: 'Bức Tường Thịt', atk: 'sig_aoe' },
    ask: [['tung', 'Phong… có bọn ăn chặn tiền ăn sáng của mấy đứa lớp 10 ở căng tin.'], ['tung', 'Hồi xưa tớ cũng bị y như thế. Giờ tớ đủ to rồi. Đi cùng tớ nhé?']],
    done: [['tung', 'Từ nay không đứa nào phải nhịn đói nữa.'], ['tung', 'Chúng nó thấy tớ là chạy. Tớ thành bức tường thật rồi!']] },
  khoa: { at: [-6, 4], col: 0x3a4a3a, boss: 'Đầu sỏ xé vở', title: 'Bảo vệ câu lạc bộ học tập!', sig: { name: 'Đọc Vị', atk: 'sig_rush' },
    ask: [['khoa', 'Có nhóm đang xé vở của câu lạc bộ học tập. Tớ… muốn tự đứng ra lần này.'], ['khoa', 'Cậu chỉ cần đứng cạnh thôi. Để tớ thử.']],
    done: [['khoa', 'Tớ đánh trúng rồi! Tớ đọc được đòn của chúng!'], ['phong', 'Quan sát lâu năm cũng thành võ đấy.']] },
  '10A': { at: [4, -4], col: 0x2a6a8a, boss: 'Đại ca Bến Sông', title: 'Mở đường cho Minh đi thi!', sig: { name: 'Phương Trình Liên Hoàn', atk: 'sig_rush' },
    ask: [['b', 'Mai tao đi thi học sinh giỏi. Bọn Bến Sông chặn cổng, bảo tao mà đi thì gãy tay.'], ['b', 'Lần này tao không muốn chỉ tin vào con số. Đi cùng tao.']],
    done: [['b', '…Xác suất tao đi thi được: 100%.'], ['phong', 'Thi xong khao cả phe nhé.']] },
  '10B': { at: [11, -3], col: 0x8a6a2a, boss: 'Đầu sỏ phá sân', title: 'Dọn sân cho buổi tập bóng!', sig: { name: 'Cú Sút Xé Lưới', atk: 'sig_kick' },
    ask: [['b', 'Tao xin vào lại đội bóng trường rồi. Mà có bọn ngày nào cũng ra phá buổi tập.'], ['b', 'Lần này tao không đá người. Tao chỉ… dọn sân. Mày giúp tao?']],
    done: [['b', 'Sân sạch rồi. Chiều nay tao đá bóng thật.'], ['phong', 'Cú sút đó để dành cho khung thành nhé.']] },
  '10C': { at: [0, 4], col: 0x5a3a5a, boss: 'Đại ca khối trên', title: 'Giữ sân khấu văn nghệ!', sig: { name: 'Vũ Điệu Gió Lốc', atk: 'sig_aoe' },
    ask: [['b', 'Bọn khối trên phá sân khấu văn nghệ của 10C, còn bảo con gái nhảy là "không ra gì".'], ['b', 'Tớ né lời đó cả đời rồi. Lần này tớ muốn đáp lại. Đi cùng tớ nhé?']],
    done: [['b', 'Hôm nay tớ không né nữa. Thấy tớ ngầu không~'], ['phong', 'Ngầu. Và đau, theo lời bọn kia.']] },
  '11A': { at: [-11, 10], col: 0x3a2a2a, boss: 'Tay đòi nợ', title: 'Đuổi bọn đòi nợ khỏi trường!', sig: { name: 'Sẹo Đỏ', atk: 'sig_smash' },
    ask: [['b', 'Bọn đòi nợ của ông già tao mò tới trường. Chúng hỏi em gái tao học lớp nào.'], ['b', 'Tao không để em tao dính vào. Không bao giờ.']],
    done: [['b', 'Chúng sẽ không quay lại nữa.'], ['b', '…Cảm ơn mày, Phong. Lần này tao che được cho nó.']] },
  '11B': { at: [-6, -8], col: 0x6a6a6a, boss: 'Võ sư đường bên', title: 'Giữ danh dự võ đường!', sig: { name: 'Trấn Sơn Quyền', atk: 'sig_smash' },
    ask: [['b', 'Môn sinh võ đường bên cạnh sang tận trường, bảo võ nhà tao là võ rởm.'], ['b', 'Tao không đánh để thắng. Nhưng danh dự võ đường thì phải giữ.']],
    done: [['b', 'Bố tao mà biết chắc khỏi bệnh luôn.'], ['phong', 'Mở lại võ đường đi. Tôi đăng ký học đầu tiên.']] },
  '11C': { at: [-9, 12], col: 0x3a3a7a, boss: 'Đại ca khối 12', title: 'Cường tự đứng ra!', sig: { name: 'Bầy Sói Hú', atk: 'sig_aoe' },
    ask: [['b', 'Bọn khối 12 từng dụ tao giờ đòi tao trả "nợ": cả năm trà sữa.'], ['b', 'Trước tao theo số đông. Giờ tao muốn tự đứng ra… nhưng đừng để tao một mình nhé.']],
    done: [['b', 'Tao đứng một mình mà không chạy! …Ừ thì có mày đứng cạnh.'], ['phong', 'Thế mới là anh em.']] },
  '12A': { at: [0, -11], col: 0x4a4a6a, boss: 'Đầu sỏ cô lập', title: 'Đứng về phía kẻ bị cô lập!', sig: { name: 'Hiệu Lệnh Tổng Công', atk: 'sig_rush' },
    ask: [['b', 'Có thằng lớp 10 bị cả đám cô lập vì báo cô chuyện bắt nạt. Y như tao năm đó.'], ['b', 'Hồi đó không ai đứng về phía tao. Lần này tao đứng.']],
    done: [['b', 'Thằng nhóc nói cảm ơn tao. Lần đầu có người cảm ơn lớp trưởng.'], ['phong', 'Lớp trưởng thật rồi đấy.']] },
  '12B': { at: [11, 9], col: 0x4a3a2a, boss: 'Trùm trộm xe', title: 'Bắt bọn trộm xe ở nhà xe!', sig: { name: 'Quật Trâu', atk: 'sig_grab' },
    ask: [['b', '…Có bọn trộm xe ở nhà xe. Lấy xe của mấy đứa ở quê như tao.'], ['b', 'Xe đó bố mẹ nó bán cả lứa lợn mới mua được.']],
    done: [['b', '…Xe về rồi.'], ['b', 'Hè này mày về quê tao. Ăn cơm mới.']] },
  '12C': { at: [11, 9], col: 0x2a2a2a, boss: 'Tay cho vay nặng lãi', title: 'Cắt nợ cho Đại!', sig: { name: 'Lão Làng Phản Kích', atk: 'sig_smash' },
    ask: [['b', 'Hồi đi làm nuôi em, tao vay ít tiền. Giờ bọn cho vay chặn tao ở nhà xe đòi gấp năm.'], ['b', 'Tao định chịu một mình. Nhưng… mày nói đúng, giờ tao có anh em.']],
    done: [['b', 'Gốc tao trả đủ rồi. Còn lãi cắt cổ thì… hết rồi.'], ['phong', 'Giờ yên tâm ôn thi tốt nghiệp nhé, anh.']] },
  HL: { at: [0, 0], col: 0x5a5a5a, boss: 'Đội trưởng Thiết Lĩnh', title: 'Thiết Lĩnh sang khiêu chiến!', sig: { name: 'Hắc Long Phá Thiên', atk: 'sig_aoe' },
    ask: [['b', 'Thiết Lĩnh cử người sang, muốn biết Hắc Long giờ còn là Hắc Long không.'], ['b', 'Lần này tao không đứng một mình trên sân thượng. Đi cùng tao, Phong.']],
    done: [['b', 'Về báo với trường mày: Hắc Long giờ có cả một bầy rồng.'], ['phong', 'Nghe hay đấy. Nhưng tôi vẫn thích chữ "anh em" hơn.']] },
};
const roamers = [];
let nearNpc = null, ambushT = 0, tauntT = 4, hubReturn = null, hubRing = null;
function addRoamer(id, foe) {
  const h = HANG[id], c = ALL.find((x) => x.id === id), sp = pick(h.at);
  const x = sp[0] + rand(-1, 1), z = sp[1] + rand(-1, 1);
  const f = new Fighter({ team: 2, st: MEMBER, x, z, face: rand(0, 6), heroId: id, look: foe ? bossLook(c) : HEROES[id].look });
  f.npc = { id, foe, c, spot: sp, wait: rand(2, 6), actT: rand(1, 3) };
  f.makeLabel(HEROES[id].name, foe ? '#ff7a5a' : '#ffdf3a'); f.labelOn = false;
  if (foe) f.npc.escorts = [-1, 1].map((k) => { const e = new Fighter({ team: 2, st: MEMBER, x: x + k, z: z + 1, look: memberLook(c) }); e.escOff = k; return e; });
  roamers.push(f); return f;
}
function spawnRoamers() {
  roamers.length = 0;
  const near = save.team.slice(0, 3);
  for (const id of roster()) if (!near.includes(id) && HANG[id] && heroFit(id)) addRoamer(id, false);
  for (const c of CLASSES) if (!closedNow() && (classState(c) === 'open' || hoiLock(c))) { const f = addRoamer(c.id, true); // đầu gấu khối khác vẫn ra sân dù chưa đánh được khối đó
    if (gbOther(c) && respOf(c)) { f.npc.resp = 1; f.label.textContent = `${HEROES[c.id].name} · nể Phong`; f.label.style.color = '#8fe08f'; } }
  for (const id of save.left) if (HANG[id]) { const f = addRoamer(id, false); f.npc.left = true; f.label.style.color = '#aaaaaa'; }
  if (save.fame >= 40 && (!save.rival || save.rival.day !== save.day)) { // mỗi "ngày" 50% có kẻ đứng chờ ở cổng
    const [school, col] = pick(RIVALS.schools);
    save.rival = Math.random() < .5 ? { day: save.day, name: pick(RIVALS.names), school, col, style: pick(RIVALS.styles) } : { day: save.day, none: 1 }; persist();
  }
  spawnStudents(); spawnZones(); spawnLife(); spawnBao();
  const R = save.rival;
  if (R && R.day === save.day && !R.none && !R.done && (save.slot || 0) >= 3 && wd() !== 6) { // chỉ chặn cổng lúc tan học / tối
    const f = new Fighter({ team: 2, st: MEMBER, x: rand(-2, 2), z: 18.3, face: Math.PI, look: { ...memberLook({ school: R.school, color: R.col }), hair: 0x111111, scale: 1.08 } });
    f.rivalNpc = R; f.makeLabel(`${R.name} · ${R.school}`, '#ff9a3a');
  }
}
const walkTo = (f, x, z, dt, sp) => {
  const to = new V3(x - f.pos.x, 0, z - f.pos.z), d = to.length();
  if (d > .5) { if (f.state !== 'walk') f.set('walk'); f.vel.copy(to.normalize()).multiplyScalar(sp); f.turnToward(f.vel, dt); return false; }
  if (f.state === 'walk') f.set('idle');
  f.vel.multiplyScalar(Math.exp(-12 * dt));
  return true;
};
// quan hệ tốt (≥ 15, có hiệp ước không xâm phạm/liên minh, hoặc chư hầu có công): đầu gấu phe đó không gây sự ngoài sân
const facFriendly = (f) => !!f && (relOf(f) >= 15 || pactOf(f, 'nap') || pactOf(f, 'ally') || !!save.vas[f]);
const FAC_HI = { vo: ['Chào Phong. Hôm nào ra võ đường tỉ thí cho vui.', 'Hội Võ không đánh người quen.'], quay: ['Ê Phong! Nay không quậy mày đâu, yên tâm~', 'Bạn bè cả mà, hihi.'], tren: ['Chào Phong. Làm ăn với nhau vẫn vui vẻ chứ?', 'Hội Thượng Lưu nhớ mặt bạn bè.'] };
const MET = { // nói chuyện sau trận đánh ngoài sân: [Phong thắng, Phong thua] → [lời đầu gấu, lời Phong, quan hệ +]
  vo: [['Hôm trước mày đánh đẹp. Hội Võ nể kẻ thắng đường đường chính chính.', 'Anh cũng ra đòn chắc tay đấy.', 8], ['Lần trước mày chưa đủ tầm. Về tập thêm đi rồi tỉ thí tiếp.', 'Lần sau sẽ khác.', 3]],
  quay: [['Ê… hôm trước là tao trượt chân thôi nhé! …Mà thôi, coi như hoà, đi uống trà đá không?', 'Trượt chân cả đám à?', 4], ['Hôm trước sướng tay ghê! Muốn thêm không? …Đùa thôi, nay tao bận.', 'Cứ đợi đấy.', 1]],
  tren: [['Đánh nhau tốn kém lắm. Hội Thượng Lưu thích nói chuyện làm ăn hơn — nghĩ lại đi.', 'Nói chuyện thì được.', 6], ['Thấy chưa? Đối đầu bọn tao chẳng được gì. Ngồi xuống nói chuyện có phải hơn không?', 'Để tôi tính.', 3]] };
function metTalk(f, fac) {
  const r = save.met[fac]; delete save.met[fac];
  const [line, reply, d] = MET[fac][r > 0 ? 0 : 1], c = f.npc.c;
  addRel(fac, d); persist();
  f.vel.set(0, 0, 0); f.set('idle'); f.turnToward(player.pos.clone().sub(f.pos), 1, 99);
  talk([['b', line], ['phong', reply], ['nar', `${FACS[fac].name} +${d} quan hệ (${relTxt(relOf(fac))}). Lần này họ chỉ tới nói chuyện, không đánh.`]], () => { if (mode === 'hub') banner('Gặp lại ở sân trường – đã nói chuyện', 1.5); }, c);
}
function stepRoamers(dt) {
  let foeNear = null;
  for (const f of roamers) {
    const n = f.npc, dp = f.pos.distanceTo(player.pos);
    f.labelOn = dp < 8;
    if (f.state === 'attack') continue;
    if (walkTo(f, n.spot[0], n.spot[1], dt, 2.2)) {
      if (n.act === undefined) n.act = HANG[n.id].act;
      if ((n.actT -= dt) <= 0 && dp > 2.5) { // động tác riêng
        n.actT = rand(1.2, 2.6);
        if (n.act === 'kick') f.startAttack('kick');
        else if (n.act === 'train') f.startAttack(pick(['p1', 'p2', 'kick']));
      }
      if (n.act === 'dance' && dp > 2.5) f.face += dt * 5;
      if ((n.wait -= dt) <= 0) { const p = pick(HANG[n.id].at); n.spot = [p[0] + rand(-.8, .8), p[1] + rand(-.8, .8)]; n.wait = rand(6, 12); }
    }
    if (dp < 3) f.turnToward(player.pos.clone().sub(f.pos), dt, 6); // quay ra nhìn Phong
    if (n.escorts) for (const e of n.escorts) {
      const side = new V3(Math.cos(f.face), 0, -Math.sin(f.face)), back = f.fwd().multiplyScalar(-1.2);
      walkTo(e, f.pos.x + side.x * e.escOff * 1.1 + back.x, f.pos.z + side.z * e.escOff * 1.1 + back.z, dt, 2.6);
      if (e.state !== 'walk') e.turnToward(f.fwd(), dt, 4);
    }
    const fm = n.foe && facOf(n.c.id);
    if (fm && save.met[fm] && dp < 9 && mode === 'hub') { n.spot = [player.pos.x, player.pos.z]; if (dp < 2.2) { metTalk(f, fm); return; } } // đánh nhau hôm trước: lần này tới nói chuyện
    if (n.foe && dp < 6 && !gbDone(n.c.grade) && !n.resp) foeNear = f;
  }
  // đầu gấu địch: khích khi lại gần, hiếm khi đánh lén (tối đa 1 lần giữa 2 trận)
  tauntT -= dt;
  const ff = foeNear && facOf(foeNear.npc.c.id), nice = ff && (facFriendly(ff) || save.met[ff]);
  if (foeNear) tip('roam', 'Đầu gấu địch đi dạo chỉ đánh lén khi phe của chúng RA LỆNH phục kích (có tin đồn báo trước). Lại gần bấm J để nói chuyện / ngoại giao.');
  if (foeNear && tauntT <= 0) { tauntT = 12; banner(`${HEROES[foeNear.npc.id].name}: "${nice ? pick(FAC_HI[ff]) : pick(CHAT[foeNear.npc.id].foe)}"`, 2.4); }
  if (foeNear && !nice && hitOn(foeNear.npc.c.id) && foeNear.pos.distanceTo(player.pos) < 5 && save.ambushDay !== save.day && !save.truce[foeNear.npc.c.id]) {
    ambushT += dt;
    if (ambushT > 1.5 && Math.random() < dt * (save.solo ? .8 : .25)) startHubFight('ambush', foeNear.npc.c, foeNear.pos); // đi lẻ thì dễ bị đánh lén, có anh em đi cùng thì chúng ngại
  } else ambushT = 0;
}
const canQuest = (id) => QUEST[id] && !save.quest[id] && bondOf(id) >= 3 && save.seen['past_' + id];
const rivalCls = (R) => ({ school: R.school, id: R.school, name: R.nem ? 'Đối thủ truyền kiếp' : 'Thách đấu', grade: 10 + Math.min(3, save.fame / 250), style: R.style, boss: R.name, color: R.col, hair: 0x111111, tip: '', nem: R.nem, ...(R.mul ? { bossMul: { hp: TUONG.hp * R.mul, atk: TUONG.atk * (1 + (R.mul - 1) / 2) } } : {}) });
function npcMenu(f) {
  if (f.baoNpc) { baoMenu(); return; }
  if (f.stu) { stuMenu(f); return; }
  if (f.rivalNpc) { // kẻ thách đấu ở cổng trường
    const R = f.rivalNpc, c = rivalCls(R), go = (bet) => { pendingBet = bet;
    talk([['b', pick(RIVALS.lines).replace('{t}', titleOf())], ['phong', pick(['Ở đây không ai từ chối lời thách.', 'Vào sân đi.', 'Một chọi một. Không ai xen vào.'])]], () => { R.done = 1; persist(); startHubFight('rival', R, f.pos); }, c); };
    menuOpen(`${R.name} · ${R.school}`, `Kẻ thách đấu từ ${R.school}. Thắng thì cả phố biết tên Phong.`,
      [['ĐẤU', () => go(0)], ['THÔI', () => {}, true]]);
    return;
  }
  if (f.npc && f.npc.left) { // tướng bỏ phe
    const id = f.heroId, c = ALL.find((x) => x.id === id), seen = save.seen['leftTalk_' + id];
    mode = 'menu'; setHud(null);
    $('npcName').textContent = HEROES[id].name;
    $('npcInfo').textContent = 'Đã bỏ phe sau trận thua Long.' + (seen ? ' Thắng một trận đấu tập để gọi về.' : ' Nói chuyện trước đã.');
    const box = $('npcBtns'); box.innerHTML = '';
    const add = (label, fn, ghost) => { const b = document.createElement('button'); b.textContent = label; if (ghost) b.className = 'ghost'; b.onclick = () => { closeMenu(); fn(); }; box.appendChild(b); };
    add('NÓI CHUYỆN', () => { save.seen['leftTalk_' + id] = 1; persist(); talk(LEFT[id].talk, null, c); });
    if (seen) add('ĐẤU TẬP (GỌI VỀ)', () => startHubFight('spar', id, f.pos));
    add('THÔI', () => {}, true);
    show('npcMenu', true); return;
  }
  if (f.npc && f.npc.resp) { respMenu(f); return; }
  const id = f.heroId, foe = f.npc && f.npc.foe, h = HEROES[id], i = save.team.indexOf(id);
  mode = 'menu'; setHud(null);
  $('npcName').textContent = h.name;
  $('npcInfo').textContent = foe ? `Đầu gấu ${id} đang đi dạo cùng đàn em.` :
    `${h.desc} · Cấp ${lvOf(id)} · ${hearts(id)} · ${i >= 0 && i < 3 ? 'Đang đi cùng bạn' : 'Đang đi dạo'}` + (bondOf(id) < 3 ? ' · Thân 3 tim để nghe chuyện riêng' : bondOf(id) < 5 ? ' · 5 tim: mạnh thêm 15%' : ' · Đã mạnh thêm 15%');
  const box = $('npcBtns'); box.innerHTML = '';
  const add = (label, fn, ghost) => { const b = document.createElement('button'); b.textContent = label; if (ghost) b.className = 'ghost'; b.onclick = () => { closeMenu(); fn(); }; box.appendChild(b); };
  add('NÓI CHUYỆN', () => chat(id, foe));
  const J = save.stu.job; if (!foe && J && J.type === 'letter' && J.on && J.to === id) add('ĐƯA THƯ', () => { save.stu.job = null; const fc = fameChange(2); persist(); rebuildHub(); banner(`${HEROES[id].name} nhận thư.${fc}`, 2.5); });
  if (!foe && canQuest(id)) add('GIÚP ĐỠ ❗', () => talk(QUEST[id].ask, () => startHubFight('quest', id, { x: QUEST[id].at[0], z: QUEST[id].at[1] }), ALL.find((x) => x.id === id)));
  if (foe) { const fc = ALL.find((x) => x.id === id); add('NGOẠI GIAO / THU PHỤC', () => diploMenu(fc, f)); add('GÂY SỰ', () => gbOther(fc) ? startHubFight('ambush', fc, f.pos) : attackCls(HUB.doors.find((d) => d.cls.id === id))); }
  else {
    if (i >= 0 && i < 3) add('CHO ĐI DẠO', () => { save.team.splice(i, 1); persist(); rebuildHub(); banner(`${h.name} đi dạo quanh trường`, 1.5); });
    else add('RỦ ĐI CÙNG', () => { save.team = [id, ...save.team.filter((x) => x !== id)]; persist(); rebuildHub(); banner(`${h.name} đi cùng bạn`, 1.5); });
    add('ĐẤU TẬP', () => startHubFight('spar', id, f.pos));
  }
  add('THÔI', () => {}, true);
  show('npcMenu', true);
}
function closeMenu() { if (mode !== 'menu') return; show('npcMenu', false); mode = baseCls ? 'base' : 'hub'; setHud('hub'); }
function rebuildHub() { hubReturn = { pos: player.pos.clone(), face: player.face }; enterHub(); }
function chat(id, foe) {
  const C = CHAT[id], c = ALL.find((x) => x.id === id), who = c ? 'b' : id;
  if (!foe && moleHero(id, c, who)) return;
  if (foe) { talk([[who, pick(C.foe)], ['phong', pick(['Nói nhiều thế. Hẹn ở lớp mày.', 'Cứ chờ đấy.', 'Ừ, lát gặp.'])]], null, c); return; }
  const fresh = save.talked[id] !== save.day;
  let lines;
  if (bondOf(id) >= 3 && !save.seen['past_' + id]) { save.seen['past_' + id] = 1; lines = C.past; }
  else lines = [[who, isWon(LONG) ? C.end : pick(C.friend)]];
  save.talked[id] = save.day;
  talk(lines, () => { if (fresh) { addBond(id); addLoyal(id, 3); } touchCls(id); persist(); }, c);
}
// Trận nhỏ ngay ngoài sân: 'ambush' (đầu gấu địch đánh lén) hoặc 'spar' (Phong đấu tập với tướng phe mình)
const HUB_BOUNDS = { ...HUB.bounds };
// --- Chấn thương tướng & sổ thù ---
const grpName = (g) => g;
const grpGrade = (g) => { const c = ALL.find((x) => x.id === g); if (c) return c.grade; const S = CAMP.find((x) => x.s === g); return S ? S.grade : g === CAMP_FIN.s ? CAMP_FIN.grade : 12; };
function addGrudge(id, grp, name) {
  if (!grp || !HEROES[id]) return '';
  const G = save.grudge || (save.grudge = []), ok = save.day + ((save.inj[id] || {}).left || 0);
  const e = G.find((x) => x.id === id && x.grp === grp); if (e) { e.ok = ok; e.name = name || e.name; return ''; }
  G.push({ id, grp, name: name || grp, ok, pen: 0 }); return ` 📕 ${HEROES[id].name} ghi thù ${name || grp}.`;
}
function injure(id, sev, grp, name) { // nhẹ: −15% máu trận sau · nặng: nằm y tế 2 ngày (có phòng y tế: 1)
  const inj = save.inj || (save.inj = {});
  if (sev === 'heavy') { inj[id] = { sev, left: save.build.clinic ? 1 : 2 }; return ` 🚑 ${HEROES[id].name} bị thương NẶNG, nằm y tế ${inj[id].left} ngày.` + addGrudge(id, grp, name); }
  if (inj[id]) return ''; inj[id] = { sev: 'light', left: 1 }; return ` 🩹 ${HEROES[id].name} bị thương nhẹ (trận sau −15% máu).`;
}
function injAfter(win, hub) { // sau trận: tướng đã đánh hết thương nhẹ; tướng bị hạ có thể bị thương; thắng kẻ trong sổ thù là báo được thù
  let t = ''; const c = battle.cls || {}, grp = c.def || c.home ? null : c.id;
  const fought = new Set(fighters.filter((f) => f.team === 0 && f.heroId).map((f) => f.heroId));
  for (const id of fought) if (save.inj[id] && save.inj[id].sev === 'light') delete save.inj[id];
  for (const d of battle.heroDown || []) { if (!fought.has(d.id) && !HEROES[d.id]) continue; const r = Math.random();
    if (!hub && r < (win ? .15 : .25)) t += injure(d.id, 'heavy', grp, d.by || c.boss); else if (r < (hub ? .4 : .55)) t += injure(d.id, 'light'); }
  if (win && grp) for (const g of (save.grudge || []).filter((x) => x.grp === grp && (battle.preG || []).includes(x))) { const here = (battle.revenge || []).includes(g);
    addLoyal(g.id, here ? 10 : 5); if (here) addBond(g.id, false); t += ` ⚔ ${HEROES[g.id].name} đã báo được thù ${g.name}${here ? ' tận tay – tình thân ↑, thân thêm' : ' – tình thân ↑'}.`; save.grudge.splice(save.grudge.indexOf(g), 1); }
  if (win && CAMP.some((S) => S.s === grp)) save.foeG[grp] = save.day + 7; // địch cũng ghi thù
  return t;
}
function revengeStart(c) { // phẫn nộ: tướng có thù với lớp/trường này mạnh thêm 20%, quân mình hừng hực
  const G = (save.grudge || []).filter((g) => g.grp === c.id); battle.revenge = []; battle.preG = G.slice();
  for (const g of G) { const f = fighters.find((x) => x.team === 0 && x.heroId === g.id && !x.dead); if (!f) continue;
    f.st.atk *= 1.2; battle.revenge.push(g); setTimeout(() => f.say(`${g.name}! Nợ cũ hôm nay trả!`, true), 1800); }
  if (battle.revenge.length) { morale(0, 10); setTimeout(() => banner(`PHẪN NỘ! ${battle.revenge.map((g) => HEROES[g.id].name).join(', ')} báo thù – sức đánh +20%`, 2.4), 1500); }
}
function injTick() { // đầu ngày: thương nặng bớt ngày, thương nhẹ tự khỏi; ôm thù quá lâu thì buồn
  let t = ''; const inj = save.inj || (save.inj = {});
  for (const id in inj) { if (inj[id].sev === 'light') { delete inj[id]; continue; } inj[id].left -= wd() === 6 ? 2 : 1; if (inj[id].left <= 0) { delete inj[id]; if (HEROES[id]) t += ` 💪 ${HEROES[id].name} đã khỏi, ra trận lại được.`; } }
  for (const g of save.grudge || []) if (heroFit(g.id) && save.day > g.ok + 5 && g.pen < 20 && HEROES[g.id]) { g.pen += 5; addLoyal(g.id, -5); t += ` 😠 ${HEROES[g.id].name} vẫn ấm ức vì chưa báo được thù ${g.name} (tình thân ↓).`; }
  return t;
}
function grudgeMenu() {
  const G = save.grudge || [], inj = Object.entries(save.inj || {}).filter(([id]) => HEROES[id]);
  const items = G.map((g) => [`${HEROES[g.id].name} ← ${g.name}${g.name !== g.grp ? ` (${g.grp})` : ''}${heroFit(g.id) ? '' : ' · đang nằm y tế'}${save.day > g.ok + 5 ? ' · đang ấm ức' : ''}`, () => grudgePick(g)]);
  items.push(['THÔI', () => {}, true]);
  menuOpen('📕 SỔ THÙ', `${inj.length ? '🩹 Thương binh: ' + inj.map(([id, x]) => `${HEROES[id].name} (${x.sev === 'heavy' ? `nặng, còn ${x.left} ngày` : 'nhẹ'})`).join(', ') + '. ' : ''}Đánh lớp/trường có kẻ thù trong sổ: tướng bị hại phẫn nộ (+20% sức đánh), thắng là báo được thù. Hoặc giao tướng khác đi báo thù hộ. Khỏi rồi mà quá 5 ngày chưa báo thù thì tướng đó buồn (tình thân giảm dần).`, items);
}
function grudgeOdds(ids, g) { let p = .25 - (grpGrade(g.grp) - 12) * .1;
  for (const id of ids) { const L = sqs()[id].filter((x) => x.h <= 0); p += .025 * lvOf(id) + .01 * L.length + .06 * (L.reduce((a, x) => a + sqStar(x), 0) / L.length); }
  return clamp(p, .15, .9); }
function grudgePick(g) {
  const can = ambCan().filter((id) => id !== g.id).sort((a, b) => lvOf(b) - lvOf(a)), two = can.slice(0, 2), items = [];
  for (const id of can.slice(0, 5)) items.push([`Giao ${HEROES[id].name} + đội ${id} · cơ hội ~${Math.round(grudgeOdds([id], g) * 100)}%`, () => grudgeSend([id], g)]);
  if (two.length === 2) items.push([`Giao 2 tướng: ${two.map((id) => HEROES[id].name).join(' + ')} · ~${Math.round(grudgeOdds(two, g) * 100)}%`, () => grudgeSend(two, g)]);
  if (!can.length) items.push(['(Chưa tướng nào rảnh: cần 3 lính khoẻ, chưa đi việc khác hôm nay)', () => grudgePick(g), true]);
  items.push(['THÔI', () => grudgeMenu(), true]);
  menuOpen(`BÁO THÙ CHO ${HEROES[g.id].name}`, `Kẻ thù: ${g.name} (${g.grp}). Tự báo thù: đánh ${g.grp} với ${HEROES[g.id].name} trong đội. Giao tướng khác đi hộ tốn 1 buổi – thua thì người đi bị thương nhẹ.`, items);
}
function grudgeSend(ids, g) {
  for (const id of ids) (save.busy || (save.busy = {}))[id] = save.day;
  const nm = ids.map((id) => HEROES[id].name).join(' và '); let msg;
  if (Math.random() < grudgeOdds(ids, g)) {
    for (const id of ids) { giveXp(id, 40); addLoyal(id, 3); }
    addLoyal(g.id, 5); save.grudge.splice(save.grudge.indexOf(g), 1);
    const S = CAMP.find((x) => x.s === g.grp), i = S ? [0, 1, 2].find((j) => gOf(S, j) === g.name) : undefined; if (i !== undefined) (save.amb[S.s] || (save.amb[S.s] = {}))[i] = save.day + AMB_D;
    msg = `⚔ ${nm} đi báo thù hộ ${HEROES[g.id].name}: ${g.name} nhận đủ! (${HEROES[g.id].name} tình thân ↑)`;
  } else { for (const id of ids) injure(id, 'light'); msg = `⚔ ${nm} đi báo thù hộ nhưng thua, về bị thương nhẹ.`; }
  useSlot(msg);
}
function nearHelpers(at, skip) { // tướng đang đi lại gần đó + lính của lớp phe mình có căn cứ gần đó: nghe động thì chạy tới giúp
  const out = save.team.slice(0, skip ? 1 : 3), h = [], s = [];
  for (const f of roamers) if (!f.dead && f.npc && !f.npc.foe && !f.npc.left && HEROES[f.npc.id] && heroFit(f.npc.id) && !out.includes(f.npc.id) && Math.hypot(f.pos.x - at.x, f.pos.z - at.z) < 18 && h.length < 2) h.push(f.npc.id);
  const S = sqs();
  for (const d of HUB.doors) { const id = d.cls.id; if (d.cls.home || !S[id] || !active(d.cls) || Math.hypot(d.pos.x - at.x, d.pos.z - at.z) > 20) continue;
    for (const x of S[id].filter((x) => x.h <= 0).slice(0, 2)) if (s.length < 4) s.push({ id, s: x }); }
  return { h, s };
}
function helpStep(dt) { // người tới giúp chạy vào từ mép bãi đánh
  const Q = battle.helpQ; if (!Q || !Q.length || battle.over) return;
  for (const e of Q) e.t -= dt;
  const e = Q.find((x) => x.t <= 0); if (!e) return; Q.splice(Q.indexOf(e), 1);
  const B = W.bounds.box || W.bounds, side = Math.random() < .5 ? B.x0 + .5 : B.x1 - .5, z = (B.z0 + B.z1) / 2 + rand(-2, 2);
  if (e.id) { const f = new Fighter({ ...heroOpts(e.id), slot: 3 + (battle.helpN = (battle.helpN || 0) + 1), x: side, z, face: Math.PI }); f.say(pick(['Anh Phong! Em tới đây!', 'Đụng vào người của Hắc Long à?', 'Nghe động là em chạy sang!']), true);
    banner(`${HEROES[e.id].name} nghe động chạy tới giúp!`, 1.6); (battle.helped || (battle.helped = [])).push(e.id); }
  else { const f = spawnSoldier(6 + (battle.helpN = (battle.helpN || 0) + 1), false, e.q); f.pos.set(side, 0, z); f.say(pick(['Lớp ' + e.q.id + ' đây!', 'Vào!', 'Bảo vệ anh Phong!']), true);
    if (!battle.solHelp) { battle.solHelp = 1; banner(`Lính ${e.q.id} gần đó xông vào giúp!`, 1.6); } }
}
const respOf = (c) => !!(save.resp || {})[c.boss]; // đầu gấu khối khác đã nể Phong (theo người, lên lớp vẫn nhớ)
const RESP_EM = ['Hồi đó {o} dẫn bọn tao đánh khắp trường. Mày giống nó lắm.', '{o} mà thấy mày giờ chắc cười to lắm.']; // đầu gấu đi cùng người cũ
const RESP_TALK = ['Ê Phong. Hôm nay không đánh, ngồi nói chuyện thôi.', 'Tao nể mày thật. Mà đừng tưởng khối tao dễ ăn nhé.', 'Lần trước mày đánh hay đấy. Tao vẫn còn ê ẩm.', 'Đi đâu đấy? Có gì hay kể tao nghe.'];
function respMenu(f) { // trò chuyện với đầu gấu đã nể Phong: mỗi ngày một tin hoặc quà nhỏ
  const c = f.npc.c, d = save.respDay || (save.respDay = {}), fresh = d[c.boss] !== save.day; let extra = '';
  if (fresh) { d[c.boss] = save.day;
    if (Math.random() < .4) { const n = giveItem(); extra = n ? ` (${c.boss} ném cho Phong 1 ${n}.)` : ''; }
    if (!extra) { const g = pick(Object.keys(FACS).filter(facAlive)), b = g && facLeader(g), S = pick(CAMP);
      extra = ' 📰 ' + (b && Math.random() < .6 ? `"${FACS[g].name} giờ do ${b.boss} (${b.id}) cầm đầu, còn ${facCls(g).length} lớp. ${relOf(g) < -10 ? 'Bên đó đang ghét mày lắm.' : 'Bên đó dạo này cũng nể mày.'}"` : `"Nghe nói ${S.s} ${campDone(S) ? 'giờ thân với bên mày' : `có trùm ${S.boss}, đang lăm le sang đây`}."`); } }
  persist(); menuOpen(`${c.boss} · ${c.id} (nể Phong)`, `"${orgIs('em') && Math.random() < .5 ? pick(RESP_EM).replace('{o}', rawName((save.pkeep || {}).name)) : pick(RESP_TALK)}"${extra}${fresh ? '' : ' (Hôm nay nói chuyện rồi.)'}`, [['CHÀO', () => {}, true]]);
}
const ALBUM_KEY = 'truongloan_album';
const albumGet = () => { try { return JSON.parse(localStorage.getItem(ALBUM_KEY)) || []; } catch (e) { return []; } };
function snap(cap) { // chụp khoảnh khắc lớn vào album (tối đa 12 ảnh)
  try { renderer.render(scene, camera); const src = renderer.domElement, c = document.createElement('canvas'); c.width = 320; c.height = Math.round(320 * src.height / src.width) || 180;
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); const A = albumGet(); A.push({ img: c.toDataURL('image/jpeg', .6), cap, y: save.year || 0, d: save.day });
    while (A.length > 12) A.shift(); localStorage.setItem(ALBUM_KEY, JSON.stringify(A)); } catch (e) { /* hết bộ nhớ thì thôi */ }
}
function ovBox(title, html, done) { // khung lớn dùng chung (lưu bút, album, tạo nhân vật)
  mode = 'menu'; setHud(null); const ov = document.createElement('div'); ov.className = 'ovBox';
  ov.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:#1b1b24f4;color:#fff;padding:16px 20px;border:2px solid #ffdf3a;border-radius:10px;z-index:60;font:14px sans-serif;width:min(680px,92vw);max-height:86vh;overflow:auto;text-align:center';
  ov.innerHTML = `<div style="font-weight:bold;color:#ffdf3a;font-size:17px;margin-bottom:10px">${title}</div>${html}<div><button class="ovOk" style="margin-top:12px;padding:8px 20px;font-weight:bold">ĐÓNG</button></div>`;
  document.body.appendChild(ov); ov.querySelector('.ovOk').onclick = () => { ov.remove(); mode = 'menu'; closeMenu(); if (done) done(); }; return ov;
}
const albumHTML = (y) => { const A = albumGet().filter((a) => y === undefined || a.y === y); return A.length ? `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${A.map((a) => `<figure style="margin:0;width:200px"><img src="${a.img}" style="width:200px;border:2px solid #fff;border-radius:4px"><figcaption style="font-size:12px;color:#ddd">${a.cap} · năm ${a.y + 1}, ngày ${a.d}</figcaption></figure>`).join('')}</div>` : '<div style="color:#aaa">Chưa có ảnh nào – thắng trận lớn sẽ tự chụp lại.</div>'; };
function albumView() { ovBox('📷 ALBUM KHOẢNH KHẮC', albumHTML()); }
const LB_HI = ['{p}, năm nay vui nhất từ hồi tao vào trường. Năm sau vẫn đứng cạnh mày.', 'Nhớ hôm mình bị vây giữa sân không? Tao chưa bao giờ sợ, vì có {p}.', 'Cảm ơn {p}. Nhờ mày mà tao biết anh em là gì.'],
  LB_MID = ['{p} đánh hay, nhưng nhớ ăn sáng đầy đủ đấy.', 'Năm nay cũng được. Năm sau phải ra trò hơn.', 'Theo {p} cũng không tệ. Ký tên cho tao đi.'],
  LB_LO = ['Tao theo phe vì mày thắng. Năm sau xem thế nào.', 'Ừ thì… chúc {p} năm sau ít bị đánh lén.', 'Viết gì giờ… thôi, cố lên.'];
function luuBut(Y, st, lines, done) { // lưu bút cuối năm: số liệu năm + mỗi tướng viết một câu + ảnh trong năm
  const html = `<div style="text-align:left;margin-bottom:10px">📊 Thắng ${st.w} · thua ${st.l} · danh tiếng ${st.f >= 0 ? '+' : ''}${st.f} · phe có ${st.c} lớp</div>` +
    `<div style="text-align:left;line-height:1.6;margin-bottom:10px">${lines.map(([n, x]) => `✍ <b>${n}</b>: "${x}"`).join('<br>') || '<i>Chưa ai theo phe để viết lưu bút.</i>'}</div>` + albumHTML(Y - 1);
  ovBox(`📖 LƯU BÚT NĂM HỌC THỨ ${Y}`, html, done);
}
const FIELD_ON = false; // bản 109: đánh ngay trong trường, không dùng map trận riêng (FIELD) nữa
const FLD_NO = ['bao4', 'gdx', 'flash', 'dojo']; // các trận giữ nguyên chỗ cũ
const dojoSpar = (kind, at) => kind === 'spar' && !!at && (([x, z]) => Math.hypot(at.x - x, at.z - z - 4) < 1.5)(facFront('dojo')); // bản 119
function startHubFight(kind, arg, at) { // vào map trận: máy quay bay tới chỗ đánh rồi chuyển cảnh
  if (W === HUB && !FLD_NO.includes(kind) && !dojoSpar(kind, at) && mode !== 'battle' && !camFly && player && !window.__noFly) { flyTo(at || player.pos, () => startHubFight0(kind, arg, at)); return; }
  startHubFight0(kind, arg, at);
}
function startHubFight0(kind, arg, at) {
  lastStart = ['h', kind, arg, at && at.clone ? at.clone() : at];
  const RF = kind === 'bao4' || kind === 'tut'; if (kind === 'bao4') setWorld(ROOF); else if (W !== HUB) setWorld(HUB);
  const NX = kind !== 'alley' && at && at.x > 40.8 && at.z > -29.5, NB = kind !== 'alley' && !NX && at && at.z < -28.4; // nhà xe / vườn sau – nhà đa năng – căng tin
  // bản 121: khu thể thao – trong nhà thể chất (z < -9) thì đấu giữa nhà; ngoài thì cz ≥ 1.5 để địch (lùi tới cz-5) không lọt vào khối dãy nhà B (z -8.5…-4.5)
  const AL = kind === 'alley' || (at && at.x > 27 && !NX && !NB), SP = !NB && at && at.x < -29, ST = !AL && at && at.z > 21; // hẻm / khu thể thao / phố
  let cx = kind === 'bao4' ? 0 : NX ? 48.8 : NB ? clamp(at.x, -53, 46) : AL ? 31.2 : SP ? (at.z < -9 ? clamp(at.x, -53, -43) : clamp(at.x, -54, -38)) : clamp(at.x, -11, 11); let cz = kind === 'bao4' ? 0 : NX ? clamp(at.z, -20, 12) : NB ? (at.x > 36.5 || at.x < -40 ? -38.6 : -38) : AL ? clamp(at.z, -9, 13) : SP ? (at.z < -9 ? -15 : clamp(at.z, 1.5, 13)) : ST ? 26.4 : clamp(at.z, -11, 9);
  hubReturn = { pos: new V3(cx, 0, ST ? cz : cz + 2), face: Math.PI };
  hubFight = true; HUB.bounds = NX ? { x0: 45.4, x1: 52.2, z0: cz - 8, z1: cz + 8 } : NB ? { x0: cx - 7, x1: cx + 7, z0: -46, z1: -30 } : AL ? { x0: 28.2, x1: 34.6, z0: cz - 7, z1: cz + 7 } : ST ? { x0: cx - 8, x1: cx + 8, z0: 22, z1: 31.2 } : { x0: cx - 7, x1: cx + 7, z0: cz - 5.5, z1: cz + 5.5 };
  const DJ = kind === 'dojo' || dojoSpar(kind, at); // đấu tập mở từ võ đường: giữ trong võ đường như tập hình nộm
  if (DJ) { cx = -44; cz = -15; hubReturn = { pos: new V3(-56.8, 0, -12.5), face: Math.PI }; HUB.bounds = { x0: cx - 7, x1: -36.8, z0: -20.2, z1: -9.8 }; } // bản 119: trọn trong nhà thể chất (z -21…-9), không lọt sang dãy nhà B (nửa đông, camera không bị dãy B che)
  const fbox = HUB.bounds; if (W === HUB && !RF && !DJ && !['gdx', 'flash'].includes(kind)) HUB.bounds = fightArea(fbox);
  const FX = FIELD_ON && !DJ && !FLD_NO.includes(kind) && fieldFor(at || new V3(cx, 0, cz));
  if (FX) { setWorld(FIELD); const fx = fieldPaint(FX, hubScale(kind)); if (FX[0] === 'yard') { const B = FIELD.bounds; cx = clamp(cx, B.x0 + 6, B.x1 - 6); cz = clamp(cz, B.z0 + 5, B.z1 - 5); } else { cx = fx.cx; cz = fx.cz; } }
  const helpers = ['ambush', 'alley', 'escort'].includes(kind) && !(save.solo && kind !== 'escort') ? nearHelpers(at || new V3(cx, 0, cz), kind === 'alley' ? 1 : 0) : null;
  clearFighters(); popsEl.innerHTML = ''; show('prompt', false);
  combo = comboT = bestCombo = 0; freeze = shake = 0;
  hubRing = new THREE.Mesh(new THREE.RingGeometry(7.2, 7.6, 48), new THREE.MeshBasicMaterial({ color: kind === 'spar' ? 0xffdf3a : 0xff3a2a, transparent: true, opacity: .45, side: THREE.DoubleSide, depthWrite: false }));
  hubRing.rotation.x = -Math.PI / 2; hubRing.scale.y = .78; hubRing.position.set(cx, .05, cz); W.group.add(hubRing);
  if (AL || ST || RF || NX || NB || FX) hubRing.visible = false;
  if (!RF && !FX && !DJ && !['gdx', 'flash'].includes(kind)) hubCrowd(fbox); // học sinh dạt ra mép đứng xem
  player = new Fighter({ ...playerOpts(), x: cx, z: ST ? cz + 1.5 : cz + 3, face: Math.PI });
  if (FX) fieldCrowd();
  const c = kind === 'favor' ? favCls(arg) : kind === 'bao2' || kind === 'gprep' || kind === 'heir' ? thugCls({ school: 'Trung tâm GDTX Quận', col: 0x4a4a2a, style: 'bat' }) : kind === 'alley' ? thugCls((([school, col]) => ({ school, col, style: pick(RIVALS.styles) }))(pick(RIVALS.schools))) : kind === 'zone' ? CLASSES.find((x) => x.id === save.zones[arg]) : STU_KINDS.includes(kind) ? thugCls(kind === 'bully' ? save.stu.bully : null) : kind === 'spar' || kind === 'quest' ? ALL.find((x) => x.id === arg) : kind === 'rival' ? rivalCls(arg) : kind === 'press' ? thugCls({ school: arg.school, col: arg.col, style: arg.style }) : kind === 'aid' ? rivalCls(arg.R) : kind === 'mole' ? { ...LONG, id: 'HL', boss: 'Kẻ nội gián' } : kind === 'dojo' ? DOJO_CLS : kind === 'gdx' ? GDX_CLS() : arg;
  battle = { cls: kind === 'spar' || kind === 'quest' ? { id: 'TẬP', name: 'Đấu tập', grade: 10, style: c ? c.style : 'fast', boss: HEROES[arg].name, color: c ? c.color : 0xd9a26b, tip: '' } : c,
    questId: kind === 'quest' ? arg : null, zone: kind === 'zone' ? arg : null, stu: STU_KINDS.includes(kind) ? arg : null, bet: kind === 'rival' ? pendingBet : 0, fameD: 0, shame: 0,
    recId: arg && arg.rec ? arg.rec : kind === 'duel1' ? arg.id : null, hub: kind, sparId: kind === 'spar' ? arg : null, queue: 0, q0: 0, lt: true, maxAlive: 0, sw: false, heroRes: [], ltRes: [], heroSlot: 3, ltSlot: 0,
    bossF: null, over: false, calls: 2, reserve: 0, callCd: 0, cmdT: 1e9, rushT: 0, phase: 1, first: false, duels: 2, barkT: 2, miniT: 1e9 };
  if (!['spar', 'dojo', 'quest', 'alley', 'bao2', 'bao4', 'tut', 'gdx', 'flash'].includes(kind)) scatterCivs(cx, cz);
  if (kind === 'dojo') { // võ đường: đánh hình nộm 20 giây
    bag = new Fighter({ team: 1, st: { hp: 9999, atk: 1, def: 10, spd: 10, sta: 10, spi: 10 }, x: cx, z: cz - 2, face: 0, look: BAG_LOOK }); bag.bag = true; bag.poise = true;
    battle.train = { t: 20, pts: 0, need: 30 + 2 * lvOf('phong'), lv: 0, dojo: true, at: [cx, cz - 2] };
    banner(`Đánh hình nộm: ${battle.train.need} điểm trong 20 giây!`, 2);
  } else if (kind === 'tut') { // chương 1: Tùng (trùm 11D) cho đàn em dạy ma mới; Khoa đứng ngoài hô bài
    const k = battle.khoa = new Fighter({ ...heroOpts('khoa'), team: 2, hero: false, x: cx - 5.6, z: cz - 3.2, face: Math.PI / 2 }); k.makeLabel('Khoa · hô bài', '#9fd0ff');
    battle.tm = [0, 1, 2].map((i) => { const m = new Fighter({ team: 1, st: scaleSt(MEMBER, .75), name: `Đàn em 11D`, x: cx - 2.5 + i * 2.5, z: cz - 2.5, face: 0, look: memberLook(c) }); m.st.atk *= .5; return m; });
    battle.tungF = null;
    const ring = new THREE.Mesh(new THREE.RingGeometry(.8, 1.05, 20), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .8, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(cx + 4.5, .06, cz + 1); W.group.add(ring);
    battle.tut = { i: arg && arg.skip ? TUT.length : 0, c: {}, ring, ph: 0 }; show('tutSkip', !(arg && arg.skip));
  } else if (['bao1', 'bao3', 'bao4'].includes(kind)) { // thử thách của Bão
    const mul = { bao1: { hp: 40, atk: .2 }, bao3: { hp: 1.1, atk: .55 }, bao4: { hp: 2.4, atk: 1.25 } }[kind];
    spawnBoss({ ...BAO, grade: kind === 'bao4' ? 13 : 12, bossMul: mul }, cx, cz - 3);
    if (kind === 'bao1') { battle.dodgeT = 30; battle.dodgeHits = 0; }
    banner({ bao1: 'Trụ 30 giây, trúng không quá 5 đòn!', bao3: 'Tay đôi với Bão (nửa sức)!', bao4: 'BÃO "CUỒNG PHONG" – TOÀN LỰC!' }[kind], 2.2); shake = .3;
  } else if (kind === 'gprep') { gprepFight(arg, c, cx, cz);
  } else if (kind === 'heir') { heirFight(arg, c, cx, cz);
  } else if (kind === 'bao2') { // một chọi mười trong hẻm
    const m = STYLE[c.style].mem;
    for (let i = 0; i < 10; i++) new Fighter({ team: 1, x: 29.6 + i % 4 * 1.2, z: cz + (i < 5 ? -3 - i % 2 * 1.5 : 4 + i % 2 * 1.5), st: scaleSt(MEMBER, gradeMul(11)), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1.1, 2.1], look: memberLook(c) });
    banner('Một chọi mười! Không có ai giúp đâu.', 2.2); shake = .4;
  } else if (kind === 'spar') {
    battle.bossF = new Fighter({ ...heroOpts(arg), team: 1, hero: false, boss: true, x: cx, z: cz - 3, face: 0 });
    show('bossBar', true); $('bossName').textContent = `${HEROES[arg].name} · ĐẤU TẬP`;
    banner(`Đấu tập với ${HEROES[arg].name}!`, 2);
  } else if (kind === 'zone') { // đánh lính canh để chiếm khu: cả phe ra quân
    caPhe(cx, cz, 5);
    const m = STYLE[c.style].mem, k = strengthMul(c.id);
    for (let i = 0; i < 8; i++) new Fighter({ team: 1, x: cx + (i - 1.5) * 1.6, z: cz - 2.5 + rand(-1, 1), st: scaleSt(MEMBER, gradeMul(c.grade) * k), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
    spawnLt(c, 0).pos.set(cx, 0, cz - 3.5);
    banner(`Chiếm khu ${ZONES[arg][0]} từ tay ${c.id}!`, 2); shake = .3;
  } else if (STU_KINDS.includes(kind)) { // bắt nạt học sinh / phá nhà xe / phục kích khi hộ tống: thân tín lớp nhà
    thanTin(cx, cz);
    const m = STYLE[c.style].mem, n = kind === 'bully' ? 3 + (Math.random() * 3 | 0) : kind === 'bike' ? 4 : 5;
    for (let i = 0; i < n; i++) new Fighter({ team: 1, x: cx + (i - (n - 1) / 2) * 1.6, z: cz - 2.5 + rand(-1, 1), st: scaleSt(MEMBER, gradeMul(c.grade)), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
    const S = STUDENTS[arg];
    if (kind === 'escort') { const v = battle.civ = new Fighter({ team: 0, civ: true, name: S[0], st: { hp: 70, atk: 1, def: 8, spd: 10, sta: 8, spi: 5 }, x: cx + 1.5, z: cz + 3.5, face: Math.PI, look: stuLook(arg) }); v.makeLabel(S[0], '#9fd0ff'); }
    else if (kind === 'bully') new Fighter({ team: 2, st: MEMBER, x: cx + 6, z: cz + 4, face: -2, look: stuLook(arg) });
    banner({ bully: `Đuổi bọn ${c.id} bắt nạt ${S[0]}!`, bike: `Đám ${c.id} phá nhà xe!`, escort: `Phục kích! Che cho ${S[0]}!` }[kind], 2); shake = .3;
  } else if (kind === 'flash') { // hồi tưởng: người chơi là Kính giữ cổng trước cả trăm quân GDTX – chắc chắn thua
    HUB.bounds = { x0: -11, x1: 11, z0: 8, z1: 26.4 }; hubRing.visible = false; sepia(true); if (gdxG) gdxG.visible = false; // trước vụ đánh: sân còn lành lặn
    player.remove(); fighters.splice(fighters.indexOf(player), 1);
    player = new Fighter({ ...playerOpts(), x: 0, z: 17.5, face: 0, look: heroLook('khoa') });
    for (let i = 0; i < 8; i++) new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab', 'b_kick'], cd: [1.2, 2.1], x: (i - 3.5) * 1.3, z: 18.5 + (i % 2) * .8, face: 0, look: factionLook() });
    const hs = (save.gdx.injId || []).filter((id) => id !== 'khoa' && HEROES[id]).slice(0, 4);
    battle.flash = { t: 0, sp: 0, n: 0, hs: hs.map((id, i) => ({ id, f: new Fighter({ ...heroOpts(id), slot: i, x: (i - 1.5) * 2.4, z: 19.3, face: 0 }) })) }; $('pname').textContent = 'KHOA KÍNH · HỒI TƯỞNG';
    banner('HỒI TƯỞNG – 10 GIỜ SÁNG. GIỮ CỔNG!', 3); shake = .4;
  } else if (kind === 'gdx') { // Phong lao về: tàn quân GDTX còn đang đập phá trong sân
    const m = STYLE.bat.mem;
    for (let i = 0; i < 8; i++) new Fighter({ team: 1, x: cx + (i - 3.5) * 1.4, z: cz - 2.5 + rand(-1.2, 1.2), st: scaleSt(MEMBER, gradeMul(12.5)), atks: m.atks, cd: [1, 2], weapon: Math.random() < .6 ? 'gay' : null, forceW: 1, look: memberLook(c) });
    spawnBoss(c, cx, cz - 4.5); shake = .5;
    gdxWreck(true); const B = gdxBodies(cx, cz, 16, 6.6, 5.2); setTimeout(() => { for (const f of B.slice(0, 3)) if (fighters.includes(f)) f.say(pick(GDX_MOAN), true); }, 900);
    banner('Học sinh nằm la liệt khắp sân… tàn quân GDTX vẫn đang đập phá. ĐUỔI CỔ CHÚNG!', 3);
  } else if (kind === 'hk') { hkTeam(c, cx, cz);
  } else if (kind === 'sneak') { sneakFight(c, cx, cz);
  } else if (kind === 'homedef' || kind === 'sellout') { scaleFight(kind, arg, c, cx, cz);
  } else if (kind === 'rival') {
    spawnBoss(c, cx, cz - 3); banner(`${c.boss} (${c.id}) thách đấu!`, 2);
  } else if (kind === 'quest') { // nhiệm vụ riêng: Phong + tướng đó
    const Q = QUEST[arg], st = scaleSt(MEMBER, 1 + (lvOf('phong') - 1) * .06), lk = () => ({ ...memberLook({ color: Q.col }), shirt: 0x8a8a8a });
    new Fighter({ ...heroOpts(arg), slot: 0, x: cx - 1.5, z: cz + 3.5, face: Math.PI });
    for (let i = 0; i < 6; i++) new Fighter({ team: 1, x: cx + (i - 2.5) * 1.6, z: cz - 2 + rand(-1, 1), st, atks: ['e_jab', 'e_kick'], cd: [1, 2], look: lk() });
    new Fighter({ team: 1, lt: true, name: Q.boss, x: cx, z: cz - 3.5, st: ltStats(STYLE.bat.base, st), atks: ['b_heavy', 'b_jab'], cd: [.9, 1.5], look: { ...lk(), scale: 1.12 } });
    banner(Q.title, 2.2);
  } else if (AL) { // hẻm sau trường: bọn trường ngoài phục, Phong + 1 tướng (đi một mình: chỉ Phong)
    const id = !save.solo && save.team.find((x) => HEROES[x] && heroFit(x)); if (id) new Fighter({ ...heroOpts(id), slot: 0, x: cx - 1, z: cz + 3, face: Math.PI });
    const m = STYLE[c.style].mem, k = 1 + Math.min(.6, save.fame / 800);
    for (let i = 0; i < 5; i++) { const z = i < 3 ? cz - 3 + rand(-1, 1) : cz + 5.5; new Fighter({ team: 1, x: 29.8 + i % 3 * 1.4, z, st: scaleSt(MEMBER, gradeMul(11) * k), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) }); }
    spawnLt(c, 0).pos.set(cx, 0, cz - 4);
    banner(`Phục kích! Bọn ${c.id} chặn hai đầu hẻm`, 2.2); shake = .4;
  } else if (kind === 'favor') { favorFight(arg, c, cx, cz);
  } else if (['duel1', 'press', 'aid', 'mole', ...SOFT_K].includes(kind)) { diploFight(kind, arg, c, cx, cz);
  } else if (kind === 'long') { // Hắc Long Hội vây nhà xe, Long đứng xem
    thanTin(cx, cz);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2;
      new Fighter({ team: 1, x: cx + Math.cos(a) * 5, z: cz + Math.sin(a) * 4, st: scaleSt(MEMBER, gradeMul(12)), atks: STYLE.long.mem.atks, dodge: .15, block: .15, cd: [1, 2], look: { ...memberLook(LONG)} }); }
    for (let i = 0; i < 2; i++) spawnLt(LONG, i).pos.set(cx + (i ? 3 : -3), 0, cz - 3);
    const w = battle.watcher = new Fighter({ team: 2, st: MEMBER, x: cx + 6.5, z: cz - 5, face: -2.4, look: bossLook(LONG) });
    w.makeLabel(LONG.boss, '#ff7a5a'); w.say('Xử nó.', true);
    banner('Hắc Long Hội vây nhà xe!', 2); shake = .4; setTimeout(fury, 2200);
  } else {
    save.ambushDay = save.day; if (kind === 'ambush' || kind === 'alley') save.hit = null; // lệnh phục kích đã thi hành
    if (!save.solo || kind !== 'ambush') save.team.slice(0, 3).forEach((id, i) => { if (HEROES[id] && heroFit(id)) new Fighter({ ...heroOpts(id), slot: i, x: cx + SLOTS[i][0], z: cz + 3 + SLOTS[i][1] * .6, face: Math.PI }); });
    spawnBoss(c, cx, cz - 3.5);
    const m = STYLE[c.style].mem;
    for (let i = 0; i < 6; i++) new Fighter({ team: 1, x: cx + (i - 2.5) * 1.6, z: cz - 2 + rand(-1, 1), st: scaleSt(MEMBER, gradeMul(c.grade) * (m.hp || 1)), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
    banner(`${c.boss} đánh lén!`, 2); shake = .4; setTimeout(fury, 2200);
  }
  if (battle.cls && battle.cls.id && kind !== 'flash') revengeStart(battle.cls);
  if (helpers && (helpers.h.length || helpers.s.length)) battle.helpQ = [...helpers.h.map((id, j) => ({ t: 4 + j * 2.5 + rand(0, 2), id })), ...helpers.s.map((q, j) => ({ t: 6 + j * 1.2 + rand(0, 2), q }))];
  if (kind === 'ambush' && arg && gbOther(arg)) battle.xm = 1;
  streetAllies(kind, cx, cz, AL || ST); // xích mích với đầu gấu khối khác
  if (kind !== 'flash') scaleShow(hubScale(kind));
  mode = 'battle'; setHud('battle'); playMusic('battle');
}
function streetAllies(kind, cx, cz, street) { // đánh nhau ngoài phố với trường ngoài: một trường đồng minh đi ngang nhảy vào giúp
  const c = battle.cls, sch = c && (c.school || (/THPT|Trường|Trung tâm/.test(c.id || '') ? c.id : null)); if (!sch || CLASSES.some((x) => x.id === c.id) || !(street || ['alley', 'favor', 'escort', 'bully', 'bike'].includes(kind))) return;
  const L = CAMP.filter((S) => allied(S) && S.s !== sch); if (!L.length || Math.random() > .6) return;
  const S = L.sort((a, b) => amityOf(b) - amityOf(a))[0], o = { school: S.s, color: S.col, style: S.style };
  battle.allyIn = [S.s];
  setTimeout(() => { if (mode !== 'battle' || battle.over) return;
    const h = new Fighter({ team: 0, lt: true, name: S.boss, slot: 10, x: cx - 6, z: cz + 4, face: Math.PI, st: ltStats(STYLE[S.style].base, soldierStats()), atks: ['b_jab', 'b_kick'], cd: [.9, 1.5], look: { ...bossLook(o), scale: 1.05 } });
    h.makeLabel(`${S.boss} · ${S.s.replace(/^THPT /, '')}`, hex(S.col)); h.say('Phong! Bọn tao tới đây!', true);
    for (let k = 0; k < Math.min(3, allyTroops(S)[0]); k++) allyMember(S, cx - 6 + (k - 1) * 1.2, cz + 5, 18 + k);
    banner(`${S.s} đi ngang – nhảy vào giúp Phong!`, 2); }, 3500);
}
function finishHubFight(win) {
  if (win && battle.allyIn && battle.hub) for (const sn of battle.allyIn) { save.amity[sn] = Math.min(100, (save.amity[sn] ?? 30) + 5); dayNote += ` 🤝 Tình thân với ${sn} +5 (giúp đánh ngoài phố).`; }
  if (battle.hub === 'flash') return flashEnd();
  mode = 'end'; setHud(null); passHalf();
  if (['ambush', 'zone'].includes(battle.hub) && battle.cls && facOf(battle.cls.id)) save.met[facOf(battle.cls.id)] = win ? 1 : -1; // lần gặp tới phe đó sẽ nói chuyện thay vì đánh
  if (win) save.wins++; else save.losses++;
  if (win) for (const id of battle.helped || []) { addBond(id, false); addLoyal(id, 3); }
  const injT = ['spar', 'dojo', 'tut', 'quest', 'bao1', 'bao3', 'bao4'].includes(battle.hub) ? '' : injAfter(win, true);
  save.best = Math.max(save.best, bestCombo);
  const ups = [], up = (id, xp) => { if (HEROES[id] && giveXp(id, xp)) ups.push(`${HEROES[id].name} lên cấp ${lvOf(id)}!`); };
  let title, t, fd = battle.fameD + (win && !battle.shame && battle.hub !== 'spar' ? 5 : 0);
  if (battle.hub === 'gprep') { [title, t, fd] = gprepEnd(win, fd, up); } else
  if (battle.hub === 'heir') { [title, t, fd] = heirEnd(win, fd, up); } else
  if (battle.hub === 'spar') {
    const id = battle.sparId, nm = HEROES[id].name, xp = win ? 30 : 10;
    up('phong', xp); up(id, xp); if (win) addBond(id, false);
    title = win ? 'THẮNG ĐẤU TẬP' : 'THUA ĐẤU TẬP';
    t = (win ? `${nm} gật gù: "Khá lắm!" · ${hearts(id)}` : `${nm} kéo Phong dậy: "Tập thêm đi."`) + ` +${xp} kinh nghiệm cho Phong và ${nm}.`;
    if (win && save.left.includes(id)) {
      save.left = save.left.filter((x) => x !== id); title = 'ANH EM QUAY VỀ';
      t = `${nm}: "${LEFT[id].back}" ` + t + (save.left.length ? ` Còn ${save.left.length} người bỏ phe.` : ' Đủ anh em rồi — sân thượng đang chờ!');
    }
    if (battle.dojo && win) { up('phong', 20); up(id, 20); t += ' Võ đường: +20 kinh nghiệm nữa cho cả hai.' + dojoWin(); }
  } else if (battle.hub === 'quest') {
    const id = battle.questId, nm = HEROES[id].name;
    if (win) { save.quest[id] = 1; addBond(id, false); addLoyal(id, 10); touchCls(id); up('phong', 40); up(id, 40); fd += 15; }
    title = win ? 'XONG VIỆC!' : 'CHƯA XONG VIỆC…';
    t = win ? `${nm} mở chiêu riêng: "${QUEST[id].sig.name}" (tự dùng trong trận). +40 kinh nghiệm cho Phong và ${nm}.` : `${nm}: "Không sao, lần sau mình quay lại." Nói chuyện với ${nm} để thử lại.`;
  } else if (battle.hub === 'zone') {
    const z = battle.zone, Z = ZONES[z], was = save.zones[z];
    title = win ? 'CHIẾM ĐƯỢC KHU!' : 'BỊ ĐẨY KHỎI KHU…';
    if (win) { save.zones[z] = 'phong'; save.power[was] = (save.power[was] || 0) - .05; up('phong', 25); fd += 5; t = `Khu ${Z[0]} giờ là của phe mình: ${Z[3]}. ${was} yếu đi. +25 kinh nghiệm.`; }
    else t = `Lính canh ${was} vẫn giữ khu ${Z[0]}.`;
  } else if (STU_KINDS.includes(battle.hub)) {
    [title, t, fd] = stuFightEnd(win, fd); if (win) up('phong', 20);
  } else if (battle.hub === 'hk') { [title, t, fd] = hkEnd(win, up, fd);
  } else if (battle.hub === 'gdx') {
    let d; [title, t, d] = gdxEnd(win, up); fd += d;
  } else if (battle.hub === 'rival' && battle.cls.nem) {
    let d; [title, t, d] = nemEnd(win, up); fd += d;
  } else if (battle.hub === 'rival') {
    const c = battle.cls;
    if (win) { up('phong', 30); fd += 20; } else fd -= 5;
    title = win ? 'THẮNG THÁCH ĐẤU' : 'THUA THÁCH ĐẤU';
    t = win ? `${c.boss} về kể khắp ${c.id}: Hắc Long có người thật. +30 kinh nghiệm.` : `${c.boss} cười khẩy: "Danh tiếng hão." Tin thua lan ra phố.`;
    if (zoneOwn('gate') && win) { up('phong', 15); t += ' Giữ cổng trường: +15 kinh nghiệm.'; }
  } else if (/^bao\d$/.test(battle.hub)) { let d; [title, t, d] = baoFinish(win, up); fd += d;
  } else if (battle.hub === 'tut') { title = 'TÙNG BÉO CHỊU PHỤC'; save.seen.tut = 1; save.seen.tung = 1; for (const id of ['khoa', 'tung']) if (!save.team.includes(id)) save.team.unshift(id); sqs(); up('phong', 40); t = `Phong thành trùm lớp ${phongCls()}. Tùng và Khoa theo Phong, kéo theo cả đàn em trong lớp. +40 kinh nghiệm.`; fd = 5; show('tutSkip', false); if (battle.tut && battle.tut.ring && battle.tut.ring.parent) battle.tut.ring.parent.remove(battle.tut.ring);
  } else if (battle.hub === 'alley') {
    title = win ? 'THOÁT PHỤC KÍCH!' : 'BỊ TRẤN TRONG HẺM…';
    if (win) { up('phong', 25); save.team.slice(0, 1).forEach((id) => up(id, 25)); fd += 3; const it = giveItem(); t = `Bọn ${battle.cls.id} bỏ chạy${it ? `, đánh rơi 1 ${it}` : ''}. +25 kinh nghiệm.`; }
    else { const k = ['milk', 'bread'].find((x) => save.items[x] > 0); if (k) save.items[k]--; t = `Bọn ${battle.cls.id} lục cặp${k ? ` lấy mất 1 ${k === 'milk' ? 'trà sữa' : 'bánh mì'}` : ''} rồi chuồn. Lần sau đi hẻm nhớ cẩn thận.`; }
  } else if (battle.hub === 'favor') {
    [title, t, fd] = favorEnd(win, fd, up);
  } else if (['duel1', 'press', 'aid', 'mole', ...SOFT_K].includes(battle.hub)) {
    [title, t, fd] = diploEnd(win, fd, up);
  } else if (battle.hub === 'long') {
    if (win) for (const id of ['phong', ...save.team.slice(0, 3)]) up(id, 100);
    fd += win ? 40 : -5;
    title = win ? 'PHÁ VÒNG VÂY!' : 'BỊ HẮC LONG HỘI VÂY…';
    t = win ? 'Long nhìn Phong lâu hơn một chút rồi quay lưng đi. Từ hôm nay, trùm trường đã để mắt tới bạn. +100 kinh nghiệm cho Phong và các tướng đi cùng.' : 'Long quay lưng: "Chưa đủ tầm." Lần sau gặp nhau ở sân thượng.';
  } else {
    const c = battle.cls;
    if (battle.xm) { // xích mích với đầu gấu khối khác: thắng thì được nể, thua mất danh tiếng
      if (win) { for (const id of ['phong', ...save.team.slice(0, 3)]) up(id, 40); (save.resp = save.resp || {})[c.boss] = 1; }
      fd += win ? 15 : -10; title = win ? 'ĐƯỢC NỂ MẶT!' : 'THUA GIỮA SÂN…';
      t = win ? `${c.boss} (${c.id}) lau máu mũi: "Được, tao nể mày." Từ nay gặp ở sân chỉ nói chuyện, không đánh nữa. +40 kinh nghiệm.` : `${c.boss} (${c.id}) thắng giữa sân, cả trường bàn tán.`;
    } else {
    if (win) { for (const id of ['phong', ...save.team.slice(0, 3)]) up(id, 40); save.weak[c.id] = 1; }
    fd += win ? 15 : -5;
    title = win ? 'ĐÁNH BẬT!' : 'BỊ ĐÁNH LÉN…';
    t = win ? `${c.boss} bỏ chạy về lớp! Trận chính ở ${c.id} sẽ bớt 30% đàn em. +40 kinh nghiệm cho Phong và các tướng đi cùng.` : `${c.boss} cười khẩy bỏ đi. Mất mặt chút thôi, không sao.`;
    }
  }
  if (['rival', 'ambush', 'duel1', 'long'].includes(battle.hub)) save.lastFight = { who: battle.cls.boss, win };
  t += takeDay(); persist();
  $('endTitle').textContent = title; $('end').classList.remove('finale');
  t += fameChange(fd);
  const hp = battle.helped && battle.helped.length ? ` 🤝 ${battle.helped.map((id) => HEROES[id].name).join(', ')} nghe động chạy tới giúp${win ? ' – thân thêm, tình thân ↑' : ''}.` : battle.solHelp ? ' 🤝 Lính phe mình gần đó xông vào giúp.' : '';
  $('endText').textContent = t + hp + injT + (ups.length ? ' ' + ups.join(' ') : '');
  show('end', true);
}

function doorPrompt(d) {
  if (d.cls.home) return [`[J] Lớp ${HOME.id} – sở chỉ huy của Phong` + (skillFree() > 0 ? ` · ${skillFree()} điểm kỹ năng` : ''), false];
  const c = d.cls, st = classState(c);
  if (closedNow() && st !== 'won' && !(save.raid && save.raid.id === c.id) && !save.lost[c.id]) return [`🌙 ${c.id} – ${wd() === 6 ? 'chủ nhật nghỉ học' : 'trường đã tan'}, lớp vắng tanh`, true];
  if (c === LONG) {
    if (st === 'won') return ['[J] Lên sân thượng tỉ thí lại với Long', false];
    if (st === 'open') return ['[J] Lên sân thượng – Long "Hắc Long" đang chờ' + (wonCount() < 5 ? ' (CỰC MẠNH!)' : ''), false];
    return [save.left.length ? `🔒 Gom lại anh em trước – còn ${save.left.length} người bỏ phe` : finalOpen() ? '🔒 Hắc Long Hội chiếm giữa sân – thắng trận chung kết ở vòng đỏ trước' : `🔒 Cửa sân thượng khoá – thu phục đủ 11 lớp (${wonCount()}/${CLASSES.length})` + (wonCount() >= 5 ? ` hoặc liên minh cho đủ (đồng minh ${allyClsN()} lớp)` : ''), true];
  }
  if (save.raid && save.raid.id === c.id) return [`🔥 [J] Về giữ ${c.id} – ${occName(save.raid)} đang đánh!`, false];
  if (save.lost[c.id]) return [`⚠ [J] Giành lại ${c.id} – ${occName(save.lost[c.id])} đang chiếm`, false];
  if (st === 'won') return [`✓ ${c.id} – căn cứ phe mình · [J] Vào`, false];
  { const hl = hoiLock(c); if (hl) return [`🔒 ${c.boss} – thủ lĩnh ${FACS[facOf(c.id)].name}: hạ ${hl.map((x) => x.id).join(', ')} trước`, true]; }
  if (st === 'open' && hoiBoss(c)) return [`[J] 👑 Đánh THỦ LĨNH ${FACS[facOf(c.id)].name}: ${c.boss} (${c.id}) – thắng là cả hội khuất phục`, false];
  if (st === 'open') return [`[J] Gây sự với ${c.id} – ${c.name}${hoiTag(c.id) ? ` · ${hoiTag(c.id)}` : ''}`, false];
  if (st === 'soon') return [`🔒 Khối ${c.grade} sẽ mở ở bước sau`, true];
  if (save.betray && c.grade === 12) return ['🔒 Khối 12 khoá – đánh lại 11C phản bội trước', true];
  if (save.betray && c.id === '11C') return ['[J] Đánh lại 11C – Cường phản bội!', false];
  return [`🔒 Hạ hết khối ${c.grade - 1} trước`, true];
}
function stepHub(dt) {
  chHubPoll(dt);
  const inp = cs ? csInput() : readInput();
  moveFree(player, inp, dt);
  for (const f of fighters) if (f.team === 0 && !f.isPlayer) {
    if ((f.fl || 0) !== (player.fl || 0) && !onStairs(player.pos) && f.pos.distanceTo(player.pos) > 2.5) { f.fl = player.fl; f.pos.copy(player.pos); } // theo lên/xuống tầng
    follow(f, dt);
  }
  if (!save.gdx.scene) { stepRoamers(dt); stepStudents(dt); stepLife(dt); } // cảnh sau vụ GDTX: không ai đi lại, không ai gây sự
  if (cs) { csStep(dt); if (cs) show('prompt', false); for (const f of fighters) f.update(dt); separate(); csPost(); return; }
  if (mode !== 'hub') return;
  const P = player.pos;
  if (mode === 'hub' && wonCount() >= 6 && !save.seen.longAmb && !isWon(LONG) && P.x > 12 && P.x < 19 && P.z > 15 && P.z < 19) {
    save.seen.longAmb = 1; persist(); show('prompt', false);
    talk(LONG_AMB.pre, () => startHubFight('long', LONG, P.clone()), LONG); return;
  }
  if (mode !== 'hub') return; // vừa bị đánh lén
  for (const f of fighters) if (f.zoneTag) f.labelOn = f.pos.distanceTo(P) < 10;
  const zn = !player.fl && !save.gdx.scene && !closedNow() && zoneAt(P);
  if (zn && !sneak && !invToday() && save.zones[zn] && save.zones[zn] !== 'phong' && save.zonePaid[zn] !== save.day && !save.truce[save.zones[zn]] && !pactOf(facOf(save.zones[zn]), 'pass') && !facFriendly(facOf(save.zones[zn]))) { zoneBlock(zn); return; }
  for (const f of fighters) f.update(dt);
  separate(); lifeAfter(); hubB4Step(dt);
  nearDoor = null; nearNpc = null; nearRank = player.pos.distanceTo(RANK_AT) < 1.7; nearFinal = !!finalRing && player.pos.distanceTo(FINAL_AT) < 3.2;
  const pulse = .55 + .3 * Math.sin(performance.now() / 250);
  for (const d of HUB.doors) {
    d.ring.material.opacity = save.raid && save.raid.id === d.cls.id ? (Math.sin(performance.now() / 90) > 0 ? 1 : .15) : pulse;
    if (player.pos.distanceTo(d.pos) < 2) nearDoor = d;
  }
  const pr = $('prompt');
  if (!nearDoor) { // tướng đi dạo hoặc tướng đang đi theo ở gần
    let bd = 1.9;
    for (const f of fighters) if ((f.heroId && !f.isPlayer && (f.npc || f.team === 0)) || f.rivalNpc || f.stu || f.baoNpc) { const d = f.pos.distanceTo(player.pos); if (d < bd) { bd = d; nearNpc = f; } }
  }
  const nearTree = !nearDoor && zoneOwn('tree') && Math.hypot(P.x - ZONES.tree[1], P.z - ZONES.tree[2]) < 2.2;
  stepAlley(dt); if (mode !== 'hub') return;
  fadeFloors();
  nearShop = null; if (!nearDoor) for (const k in SHOPS) { const [x, z] = shopFront(k); if (Math.hypot(P.x - x, P.z - z) < 1.9) nearShop = k; }
  nearStage = !nearDoor && !player.fl && !hubFight && !!stageToday() && Math.hypot(P.x + 50, P.z + 41.6) < 2.5;
  nearFac = null; if (!nearDoor) for (const k in FAC) { const [x, z] = facFront(k); if ((FAC[k][6] || 0) === (player.fl || 0) && Math.hypot(P.x - x, P.z - z) < 1.7) nearFac = k; }
  nearWell = null; for (const w of WELLS) if (Math.hypot(P.x - w[0], P.z - w[1]) < 1.6) nearWell = w;
  nearCouncil = player.fl === 2 && Math.hypot(P.x - COUNCIL[0], P.z - COUNCIL[1]) < 1.4;
  const hallOn = councilDue(); HUB.hallRing.visible = hallOn;
  const nearHall = hallOn && !player.fl && Math.hypot(P.x - HALL.x, P.z - HALL.z) < 2.6;
  if (nearDoor && !nearDoor.cls.home) tip('door', 'Cửa lớp: vòng VÀNG = gây sự được, XANH = lớp phe mình (vào căn cứ), đỏ nháy = đang bị đánh. Hạ đầu gấu là cả lớp theo Phong.');
  if (nearWell) tip('well', 'Lồng cầu thang: chọn tầng để lên lớp ở tầng 2, thư viện và phòng hội đồng ở tầng 3.');
  if (nearShop) tip('shop', 'Quán ngoài cổng: mỗi ngày ghé 1 lần – trà đá thêm tình cảm với tướng, net để nổi tiếng.');
  if (nearFac) tip('fac', 'Cơ sở vật chất: các lớp phe mình góp công dựng (cần đủ số lớp, tốn 1 buổi), mỗi cái giúp một việc.');
  const nearInv = !!invRing && !player.fl && Math.hypot(P.x - INV_AT[0], P.z - INV_AT[1]) < 2.6;
  const FH = save.fhelp, nearFh = FH && !player.fl && Math.hypot(P.x - FH.x, P.z - FH.z) < 2.4;
  if (hoiSpotStep(P, inp, pr)) {} else if (nearFh && !nearInv) {
    pr.textContent = `[J] Giúp người ${FACS[FH.f].name} bị ${FH.school} chặn đánh`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) startHubFight('favor', { type: 'school', f: FH.f, help: 1, school: FH.school, col: FH.col, style: FH.style }, new V3(FH.x, 0, FH.z));
  } else if (nearInv) {
    pr.textContent = `[J] GIỮ TRƯỜNG – ${save.inv.plan.school} kéo quân tới cổng!`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) invMenu();
  } else if (hkRing && hkOn() && !player.fl && Math.hypot(P.x - HK_AT[0], P.z - HK_AT[1]) < 2.2) {
    const done = save.hk.day === save.day;
    pr.textContent = done ? 'Hội khoẻ Phù Đổng – hôm nay đấu rồi, mai quay lại' : `[J] HỘI KHOẺ PHÙ ĐỔNG – ${['vòng 1', 'bán kết', 'CHUNG KẾT'][save.hk.r]}`; pr.classList.toggle('lock', done); show('prompt', true);
    if (inp.interact && !done) hkMenu();
  } else if (nemMeet && !player.fl && Math.hypot(P.x - NEM_AT[0], P.z - NEM_AT[1]) < 2.2) {
    pr.textContent = `[J] ${nemMeet.name} (${nemMeet.s}) – đối thủ truyền kiếp, lần ${nemMeet.st + 1}/4`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) nemMenu();
  } else if (gdxH.length && !cs && !player.fl && gdxH.some((h) => Math.hypot(P.x - h.f.pos.x, P.z - h.f.pos.z) < 2)) {
    const h = gdxH.find((h) => Math.hypot(P.x - h.f.pos.x, P.z - h.f.pos.z) < 2);
    pr.textContent = `[J] Cúi xuống hỏi ${HEROES[h.id].name}`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) talk([[h.id, h.line]], null);
  } else if (gdxK && !gdxTold && !player.fl && Math.hypot(P.x - gdxK.pos.x, P.z - gdxK.pos.z) < 2.4) {
    pr.textContent = '[J] Ngồi xuống cạnh Kính'; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) gdxTell();
  } else if (alumMeet && !player.fl && Math.hypot(P.x - alumMeet.at[0], P.z - alumMeet.at[1]) < 2.2) {
    pr.textContent = `[J] Chào ${alumMeet.a.name} – cựu học sinh, gặp ngoài phố`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) alumChat();
  } else if (!player.fl && streetLts.some((L) => Math.hypot(P.x - L.x, P.z - L.z) < 2.4)) {
    const L = streetLts.find((L) => Math.hypot(P.x - L.x, P.z - L.z) < 2.4), S = CAMP[L.k];
    pr.textContent = `[J] Đánh úp ${gOf(S, L.i)} – phó thủ lĩnh ${S.s}`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) ambPick(L.k, L.i, L);
  } else if (!player.fl && roadRings.length && ROADS.some((R) => Math.hypot(P.x - R.x, P.z - R.z) < 2)) {
    const R = ROADS.find((R) => Math.hypot(P.x - R.x, P.z - R.z) < 2);
    pr.textContent = R.k === 'fin' ? '[J] Đường tàu – sang Trung tâm GDTX' : `[J] Đường tới ${CAMP[R.k].s}`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) roadMenu(R);
  } else if (outRing && !player.fl && Math.hypot(P.x - OUT_AT[0], P.z - OUT_AT[1]) < 2) {
    pr.textContent = `[J] RA PHỐ – chinh phạt trường khác (${campN()}/${CAMP.length})`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) campMenu();
  } else if (nearHall) {
    pr.textContent = '[J] HỘI NGHỊ TRÙM TRƯỜNG – thủ lĩnh các phe chư hầu đang chờ'; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) councilStart();
  } else if (nearWell) {
    pr.textContent = `[J] Cầu thang · đang ở ${['tầng trệt', 'tầng 2', 'tầng 3'][player.fl || 0]}`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) wellMenu(nearWell);
  } else if (nearCouncil) {
    const cl = save.councilDay === save.day || closedNow();
    pr.textContent = closedNow() ? 'Phòng hội đồng – thầy cô về hết rồi' : save.councilDay === save.day ? 'Phòng hội đồng – hôm nay đã nghe lén rồi' : '[J] Phòng hội đồng – áp tai nghe lén thầy cô họp'; pr.classList.toggle('lock', cl); show('prompt', true);
    if (inp.interact && !cl) councilEar();
  } else if (nearShop) {
    const done = save.shop[nearShop] === save.day;
    pr.textContent = `[J] ${SHOPS[nearShop][2]}` + (done ? ' – hôm nay ghé rồi' : nearShop === 'tea' ? ' – trà đá, nghe tin đồn' : ' – lên diễn đàn trường'); pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) shopMenu(nearShop);
  } else if (nearStage) {
    const E = stageToday(), done = E.said;
    pr.textContent = done ? `🎤 ${E.n} – Phong đã lên phát biểu rồi` : `[J] 🎤 ${E.n} – lên sân khấu nói vài lời`; pr.classList.toggle('lock', !!done); show('prompt', true);
    if (inp.interact && !done) { E.said = 1; const fc = fameChange(5); for (const c of myCls()) addLoyal(c.id, 2); persist();
      talk([['phong', pick(['Anh em Hắc Long! Năm nay trường mình không ai bắt nạt ai nữa!', 'Cảm ơn thầy cô… và cảm ơn anh em đã đứng sau tôi.', 'Ai muốn yên ổn học hành, cứ đứng cùng phe Phong!'])], ['nar', `Cả nhà đa năng vỗ tay rầm rầm.${fc} Lớp phe mình tình thân +2.`]]); }
  } else if (nearFac && !nearFinal) {
    const b = nearFac === 'dojo' || save.build[nearFac];
    pr.textContent = b ? `[J] ${facName(nearFac)}` + (nearFac === 'dojo' ? (save.dojoDay === save.day ? ' – hôm nay đã tập' : ' – tập 1 buổi hôm nay') : '') : `[J] ${facName(nearFac)} – đất trống, cần ${BUILD[nearFac][1]} lớp góp công dựng`;
    pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) facMenu(nearFac);
  } else if (nearFinal) {
    pr.textContent = '[J] TRẬN CHUNG KẾT – Hắc Long Hội chiếm giữa sân'; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) openSelect(FINAL_DOOR);
  } else if (nearTree) {
    pr.textContent = save.treeDay === save.day ? 'Gốc đa – hôm nay đã ngồi rồi' : '[J] Ngồi gốc đa (trận sau đầy nộ)'; pr.classList.toggle('lock', save.treeDay === save.day); show('prompt', true);
    if (inp.interact && save.treeDay !== save.day) { save.treeDay = save.day; save.rageNext = 1; persist(); banner('Gió gốc đa mát rượi… trận sau vào là đầy nộ!', 2.2); }
  } else if (nearRank && !nearDoor) {
    pr.textContent = `[J] Bảng xếp hạng đầu gấu · Phong hạng ${phongRank()}/${rankList().length}`; pr.classList.remove('lock'); show('prompt', true);
    if (inp.interact) openRank();
  } else if (nearDoor) {
    const [text, lock] = doorPrompt(nearDoor);
    pr.textContent = text; pr.classList.toggle('lock', lock); show('prompt', true);
    if (inp.interact) tryDoor(nearDoor);
  } else if (nearNpc) {
    const foe = nearNpc.npc && nearNpc.npc.foe, id = nearNpc.heroId, R = nearNpc.rivalNpc;
    pr.textContent = nearNpc.baoNpc ? '[J] Bão – đàn anh đã ra trường' + (save.bao.boss ? ' (cố vấn)' : '') : nearNpc.stu ? stuPrompt(nearNpc.stu.i) : R ? `[J] ${R.name} (${R.school}) chờ thách đấu` : `[J] ${HEROES[id].name}` + (foe ? ` (${id})` : nearNpc.npc && nearNpc.npc.left ? ' (đã bỏ phe)' : ` ${hearts(id)}` + (canQuest(id) ? ' · ❗ có chuyện nhờ' : ''));
    pr.classList.toggle('lock', !!foe); show('prompt', true);
    if (inp.interact) npcMenu(nearNpc);
  } else show('prompt', false);
  if (isTouch && pr.textContent.startsWith('[J]')) pr.textContent = '👆 Chạm:' + pr.textContent.slice(3);
  $('hpFill').style.width = '100%';
}
const RANK_AT = new V3(4.5, 0, 12.2);
let nearStage = false, nearRank = false, nearFinal = false, finalRing = null, nearFac = null, nearShop = null, nearWell = null, nearCouncil = false;
function openRank() {
  show('board', false); mode = 'rank'; setHud(null);
  const L = rankList(), list = $('rankList'); list.innerHTML = '';
  $('rankSub').textContent = `Phong đang xếp hạng ${phongRank()}/${L.length} toàn trường — hạ đầu gấu xếp trên để leo hạng`;
  L.forEach((id, i) => {
    const c = ALL.find((x) => x.id === id), el = document.createElement('div');
    const st = c ? (save.betray && id === '11C' ? 'traitor' : classState(c)) : 'me';
    el.className = 'rk ' + st + (i ? '' : ' top');
    const n = document.createElement('b'); n.className = 'n'; n.textContent = '#' + (i + 1);
    const t = document.createElement('div'), nm = document.createElement('b'), sm = document.createElement('small');
    if (c) {
      nm.textContent = `${c.boss} · ${c === LONG ? 'Sân thượng' : c.id}`;
      sm.textContent = `${c.desc} — ` + { won: '✓ Đã thua Phong, giờ là tướng phe mình', open: '⚔ Có thể gây sự', soon: '⏳ Chưa mở', lock: '🔒 Chưa gặp', traitor: '⚠ Phản bội, đang chờ đánh lại' }[st];
    } else { nm.textContent = `Phong "${titleOf()}" · Cấp ${lvOf('phong')}`; sm.textContent = `Danh tiếng ${save.fame} · Thắng ${save.wins} trận · Combo cao nhất ${save.best}` + (i ? '' : ' · TRÙM TRƯỜNG'); }
    t.append(nm, sm); el.append(n, t); list.appendChild(el);
  });
  show('rank', true);
}
function closeRank() { if (mode !== 'rank') return; show('rank', false); mode = 'hub'; setHud('hub'); }
$('rankClose').onclick = closeRank;
$('rankBtn').onclick = () => { if (mode === 'board') openRank(); };
function tryDoor(d) {
  const c = d.cls;
  if (c.home) { lastDoor = d; enterHome(); return; }
  if (closedNow() && classState(c) !== 'won' && !(save.raid && save.raid.id === c.id) && !save.lost[c.id]) { banner(`${c.id} vắng tanh – ${wd() === 6 ? 'chủ nhật' : 'giờ này'} không ai ở lớp.`, 2); return; }
  if (save.raid && save.raid.id === c.id) openSelect(d, occCls(c.id, save.raid));
  else if (save.lost[c.id]) openSelect(d, occCls(c.id, save.lost[c.id], true));
  else if (c !== LONG && classState(c) === 'won') baseDoorMenu(d);
  else if (gbOther(c) && classState(c) === 'open') gwMenu(d);
  else if (['open', 'won'].includes(classState(c))) attackCls(d);
  else banner(doorPrompt(d)[0], 1.6);
}

// --- Chọn tay sai ---
let selSet = [];
function heroCard(id) {
  const h = HEROES[id], st = battleStats(id), b = document.createElement('button');
  b.className = 'card';
  const nm = document.createElement('b'); nm.textContent = `${h.name} · Cấp ${lvOf(id)}`;
  const ds = document.createElement('small'); ds.textContent = `${h.desc} — ${h.skill}` + (id === 'phong' ? '' : ` · ${hearts(id)}`);
  const tb = document.createElement('div'); tb.className = 'stats';
  for (const k of STAT_KEYS) { const r = document.createElement('span'); r.textContent = `${STAT_NAMES[k]} ${Math.round(st[k])}`; tb.appendChild(r); }
  const xp = document.createElement('small'); xp.textContent = `Kinh nghiệm ${xpOf(id)}/${xpNeed(lvOf(id))}`;
  b.append(nm, ds, tb, xp);
  return b;
}
let selCls = null;
function openSelect(d, over) {
  mode = 'select'; lastDoor = d; setHud(null);
  const c = selCls = over || d.cls;
  $('selTitle').textContent = c.out ? (c.fin ? `PHẢN CÔNG – ${c.id}` : c.amb ? `ĐÁNH ÚP ${c.boss} – ${c.id}` : `${c.id} · MÀN ${c.step}/4: ${c.name.toUpperCase()}`) : c.def ? `${c.reclaim ? 'GIÀNH LẠI' : 'GIỮ LỚP'} ${c.id}` : c.inv ? `GIỮ TRƯỜNG TRƯỚC ${c.id}` : c === LONG ? 'LÊN SÂN THƯỢNG' : c === FINAL ? 'TRẬN CHUNG KẾT GIỮA SÂN' : `${isWon(c) ? 'ĐẤU TẬP VỚI' : 'GÂY SỰ VỚI'} ${c.id}`;
  const injN = save.team.filter((id) => HEROES[id] && !heroFit(id)).map((id) => HEROES[id].name), revN = (save.grudge || []).filter((g) => g.grp === c.id && save.team.includes(g.id) && heroFit(g.id)).map((g) => HEROES[g.id].name);
  setTimeout(() => { if (injN.length || revN.length) $('selInfo').textContent += (injN.length ? ` 🚑 ${injN.join(', ')} đang nằm y tế, không ra trận.` : '') + (revN.length ? ` 😡 ${revN.join(', ')} có thù với ${c.id}: PHẪN NỘ +20% sức đánh!` : ''); }, 0);
  $('selInfo').textContent = c.out ? (c.amb ? `Phong chỉ dẫn đội cận vệ của mình (không tướng, không phe, có 1 trường đồng minh đi cùng nếu có) chặn ${c.boss} ngoài đường. Thắng thì hắn nằm nhà ${AMB_D} ngày – đánh ${c.id} lúc đó thì màn "${STEPN[c.amb]}" vắng hắn, ít quân hơn.` : c.duelOnly ? `Tay đôi với trùm ${c.boss}: một chọi một, hết máu mới thua. Đội hình đi cùng chỉ đứng xem.` : `${c.fin ? 'Trận cuối' : c.name} ở ${c.id}. Cầm đầu: ${c.boss}. ${c.tip}. ${c.fin ? 'Các phe chư hầu và trường đồng minh đánh cùng.' : 'Long và các phe trong trường đánh cùng – trường đồng minh không đi chinh phục.'}`) : c.def ? `${c.boss} ${c.reclaim ? 'đang chiếm' : 'kéo quân đến đánh'} ${c.id}. ${c.tip}.` + (c.reclaim ? '' : ` ${HEROES[c.id].name} và 4 lính của lớp sẽ đánh cùng.`)
    : c.inv ? `${c.id} kéo quân tới cổng. Trùm: ${c.boss}. Đợt 1 giữ cổng, đợt 2 lùi về giữa sân. ${invBoss() ? 'Phong' : 'Long'} huy động các phe đánh cùng.`
    : `${c.name} · Đầu gấu: ${c.boss} — ${c.desc}. Mẹo: ${c.tip}.` + foeTxt(c) + (chainOk(c) ? ` ⚔ Đánh liền ${chainN(c)} màn (${chainN(c) === 3 ? 'cầu thang → hành lang → trong lớp' : 'hành lang → trong lớp'}), hết mỗi màn 1 tướng ở lại giữ cửa${save.chain && save.chain.k === c.id ? ` · lần trước đã qua ${save.chain.st} màn, đánh tiếp từ màn ${save.chain.st + 1}` : ''}.` : '') + ((save.build.library || orgIs('chuyen')) && !isWon(c) ? ` 📚 Khoa tra được: ${WEAK[c.id]} (đầu gấu −10% phòng thủ).` : '');
  if (c.out || c.def || c.inv) $('selInfo').textContent += foeTxt(c);
  const tpH = postOf('tp'); if (tpH) save.team = [tpH, ...save.team.filter((x) => x !== tpH)]; // tiên phong luôn ra sân
  const ros = roster().filter((id) => !c.def || c.reclaim || id !== c.defId);
  selSet = save.team.filter((id) => ros.includes(id));
  const list = $('roster'); list.innerHTML = '';
  const cards = {};
  const tag = () => { for (const id in cards) { const i = selSet.indexOf(id); cards[id].classList.toggle('on', i >= 0); cards[id].dataset.tag = i < 0 ? '' : i < 3 ? 'RA SÂN' : `DỰ BỊ ${i - 2}`; } renderSold(); };
  const me = heroCard('phong'); me.classList.add('me'); me.disabled = true; list.appendChild(me);
  for (const id of ros) {
    const b = cards[id] = heroCard(id);
    b.onclick = () => {
      if (selSet.includes(id)) selSet = selSet.filter((x) => x !== id); else selSet.push(id);
      tag();
    };
    list.appendChild(b);
  }
  tag();
  renderSold();
  show('teamSel', true);
}
function renderSold() { // bảng đội quân: cận vệ + đội của từng tướng được chọn
  const S = sqs(), ids = ['phong', ...selSet.filter((id) => S[id])], box = $('solTxt'); box.innerHTML = '';
  for (const id of ids) {
    const L = S[id], go = sqFollow(id).length, hu = L.filter((x) => x.h > 0).length, st = [0, 0, 0]; L.forEach((x) => st[sqStar(x)]++);
    const i = selSet.indexOf(id), pos = id === 'phong' ? 'luôn ra sân' : i < 3 ? 'ra sân' : 'dự bị';
    const row = document.createElement('div'); row.className = 'sqRow';
    const t = document.createElement('span');
    t.textContent = `${sqName(id)} · ${pos}: ${go}/${L.length} lính theo (tối đa ${sqCap(id)})` + (st[1] || st[2] ? ` · ★${st[1]} ★★${st[2]}` : '') + (hu ? ` · 🩹${hu}` : '') + (id !== 'phong' ? ` · ${hearts(id)}` : '');
    row.appendChild(t);
    box.appendChild(row);
  }
  const nl = ltPool().length, hl = save.hurtLt.length, ss = soldierStats();
  const f = document.createElement('div'); f.className = 'sqRow'; f.textContent = `Lính: máu ${Math.round(ss.hp)}, sức đánh ${Math.round(ss.atk)} (★ +15%, ★★ +30%) · Phó tướng: ${nl}${hl ? ` · 🩹${hl}` : ''} · dự bị tự vào thay người gục`; box.appendChild(f);
  show('solMinus', false); show('solPlus', false);
}
$('selGo').onclick = () => { save.team = selSet.slice(); persist(); show('teamSel', false); startBattle(chainFirst(selCls)); };
$('selBack').onclick = () => { show('teamSel', false); mode = 'hub'; setHud('hub'); };

// --- Trận đánh trong lớp ---
function spawnMember() { // hỗn chiến đông: đàn em thường máu ×0,85 (spawnMember chỉnh sau khi tạo)
  const n0 = fighters.length; spawnMember0(); for (let i = n0; i < fighters.length; i++) { const f = fighters[i]; if (f.team === 1 && !f.lt && !f.boss && !f.mWeak) { f.mWeak = 1; f.maxHp = Math.round(f.maxHp * .85); f.hp = Math.min(f.hp, f.maxHp); foeStar(f); } }
}
function foeStar(f) { // bản 114: lính địch có sao theo số tuần đã luyện (thay phần +%/tuần của lính)
  const c = battle.cls, w = ageW(), big = c.out || c === LONG || c === FINAL, r = Math.random();
  const s = battle.forceStar ? battle.forceStar : !c.def && w ? (big && r < clamp((w - 20) * .01, 0, .12) ? 3 : r < clamp((w - 10) * .015, 0, .3) ? 2 : r < Math.min(.65, w * .03) ? 1 : 0) : 0;
  const k = (hardOn() ? foeMul(c, true) / foeMul(c) : 1) * (1 + .15 * s); f.maxHp = Math.round(f.maxHp * k); f.hp = Math.min(f.maxHp, Math.round(f.hp * k)); f.st.atk *= k;
  if (!s) return; f.fstar = s; f.cdR = f.cdR.map((v) => v * (1 - .1 * s)); if (!f.atks.includes('e_kick')) f.atks = [...f.atks, 'e_kick'];
  f.makeLabel('★'.repeat(s), '#ff4a3a'); }
function spawnMember0() {
  const c = battle.cls, m = STYLE[c.style].mem, side = Math.random() < .5 ? -1 : 1;
  if (c.river && battle.rv && battle.rv.cur) { rvMember(side); return; }
  if (c === LONG || c === FINAL) { // Hắc Long Hội: áo đen, khăn đỏ thẫm
    new Fighter({ team: 1, ...xz(eSpot(side)), st: scaleSt(MEMBER, gradeMul(c.grade) * hardMul()), atks: m.atks, dodge: m.dodge, block: m.block, cd: [.85, 1.7],
      look: { ...memberLook(c)} });
    return;
  }
  const hc = battle.helpers && battle.helpers.length && Math.random() < .3 ? pick(battle.helpers) : null;
  if (hc) { const km = STYLE[hc.style].mem; new Fighter({ team: 1, ...xz(eSpot(side)), st: scaleSt(MEMBER, gradeMul(hc.grade) * hardMul()), atks: km.atks, dodge: km.dodge, block: km.block, cd: [.85, 1.7], look: memberLook(hc) }); return; }
  if (battle.traitor && Math.random() < .35) { // quân khối 12 trợ chiến
    const k = pick(CLASSES.filter((x) => x.grade === 12)), km = STYLE[k.style].mem;
    new Fighter({ team: 1, ...xz(eSpot(side)), st: scaleSt(MEMBER, gradeMul(12) * HARD), atks: km.atks, dodge: km.dodge, block: km.block, cd: [.85, 1.7], look: memberLook(k) });
    return;
  }
  new Fighter({ team: 1, ...xz(eSpot(side)), st: scaleSt(MEMBER, gradeMul(c.grade) * (m.hp || 1) * hardMul() * (battle.hoi === 'vo' ? 1.4 : battle.hoi === 'quay' ? .7 : 1)), atks: m.atks, dodge: m.dodge, block: m.block,
    weapon: c.fin ? (!battle.surp && Math.random() < .55 ? 'gay' : null) : Math.random() < (m.weapon || 0) + (c.out && OUT_TR[c.school] && OUT_TR[c.school].wpn || 0) ? 'gay' : null, forceW: !!c.fin, chalk: (!!c.fin && Math.random() < .15) || (!!c.stairs && Math.random() < .45) || (!!battle.gate && !battle.gate.down && Math.random() < .5), cd: [.85, 1.7], look: memberLook(c) });
}
const DOOR_IN = [HLX, HZ1 - 1]; // chỗ quân dự bị chạy vào (đầu hành lang / chòi cầu thang / cổng)
// trận lớp ở chỗ khác ngoài lớp học: [tên, tâm x, tâm z]
const PLACE = { // đánh trên địa bàn của hội: Võ – khu thể thao, Quậy – hẻm sau/nhà xe, Thượng Lưu – căng tin/nhà đa năng
  '10B': ['SÂN BÓNG', -44, 6, 12, 7.5], '11B': ['NHÀ THỂ CHẤT', -48, -15, 11, 5.5], '12B': ['SÂN BÓNG', -44, 6, 12, 7.5],
  '10D': ['HẺM SAU', 31.1, -2, 2.2, 12], '11A': ['NHÀ XE', 48.8, -6, 3.5, 13], '12D': ['NHÀ XE · CỔNG SAU', 48.8, -2, 3.5, 14],
  '10A': ['CĂNG TIN', 45, -38.3, 7.6, 3.6], '11C': ['CĂNG TIN', 45, -38.3, 7.6, 3.6], '12A': ['NHÀ ĐA NĂNG', -50, -36.8, 9.4, 4.8],
  '12C': ['PHỐ TRƯỚC CỔNG', 0, 26.6, 15, 4.4], '10C': ['VƯỜN SAU', -4, -38.5, 13, 8] };
let bPlace = null, bFlip = false, flyOk = 0; // bFlip: địch tới từ phía +z (trường ngoài đánh vào cổng)
const xz = ([x, z]) => ({ x, z });
function bp(x, z) { // toạ độ "kiểu cũ" (quân ta z ≈ 8, địch z ≈ −10, x ±16) → chỗ thật của chiến trường đang dùng
  if (W === ARENA) return z > 3 ? [clamp(HLX + (z - 8) * .25, HL0 + .6, AWX - .6), clamp(-4 + x * .55, HZ0 + 2, HZ1 - 2)] : [clamp(x * .55, -HX + 1, HX - 1), clamp(-10.2 + (z + 10) * .4, ZB + .8, -9.4)];
  if (bPlace) return [bPlace[1] + x * .75 * Math.max(1, bPlace[3] / 16), bPlace[2] + z * .5 * Math.max(1, bPlace[4] / 9) * (bFlip ? -1 : 1)];
  return [x, z];
}
function eSpot(side) { const p = eSpot0(side), B = W.bounds && W.bounds.box; return B ? [clamp(p[0], B.x0 + .5, B.x1 - .5), clamp(p[1], B.z0 + .5, B.z1 - .5)] : p; } // quân mới vẫn ra ở khu đánh chính
function eSpot0(side) { // địch kéo tới: trong lớp, đầu hành lang bên kia, hoặc hai phía bãi đánh
  if (W === RIVER) return [rand(-44, 44), rand(-22.5, -19)]; // bản 122: viện binh địch kéo lên từ bờ sông
  if (W === ARENA && Math.random() < .35) return [HLX + rand(-1.5, 1.5), HZ0 + 1];
  if (battle && battle.cls && battle.cls.inv) return battle.wave === 2 ? bp(side * rand(3, 12), rand(-11, -8)) : [rand(-3.4, 3.4), rand(22.6, 25.6)]; // đợt 1: tràn qua cổng
  if (battle && battle.gate) { const G = battle.gate; if (G.front > 0 && !G.down) { G.front--; return [side * rand(3, 15), rand(G.z + 1.5, G.z + 6)]; } return [side * rand(2, 17), rand(G.back[0], G.back[1])]; } // màn cổng / rào: địch ở phía trong
  const GL = battle && battle.goal;
  if (GL && GL.k === 'line') return GL.i <= 1 ? [side * rand(3, 15), rand(-4, -.5)] : [side * rand(3, 15), rand(-7.6, -6.3)];
  if (GL && GL.k === 'cap' && Math.random() < .55) { const P = pick(GL.pts.filter((p) => !p.own).concat(GL.pts)); return [P.x + rand(-3, 3), P.z + rand(-3, 3)]; }
  if (bPlace && Math.random() < .3) return [bPlace[1] + side * (bPlace[3] - 1), bPlace[2] + rand(-3, 3)];
  return bp(side * rand(7, 16), rand(-11, -8));
}
let sqUsed = [];
function spawnSoldier(i, fromDoor, q) { // q = { id: đội, s: lính trong save } (không có: lính lớp bên cạnh tới tiếp viện)
  const o = slotOff(3 + i), sr = q && q.s, id = q && q.id, star = sr ? sqStar(sr) : 0, cls = id && id !== 'phong' && ALL.find((c) => c.id === id);
  const PL = sr && sr.lt; // đàn em đã lên phó tướng
  const f = new Fighter({ team: 0, sold: true, st: scaleSt(soldierStats(), PL ? 1.8 : 1 + .15 * star), atks: star || PL ? ['b_jab', 'b_kick'] : ['b_jab'], cd: PL ? [.9, 1.5] : [1.3 - star * .15, 2.3 - star * .3], slot: 3 + i, face: Math.PI,
    look: { ...factionLook(), acc: cls ? accOf(cls) : undefined },
    ...(fromDoor ? { x: DOOR_IN[0] + rand(-.8, .8), z: DOOR_IN[1] + rand(-.8, .8) } : xz(bp(o[0], Math.min(11.5, 8 + o[1] * .5)))) });
  f.sq = id || 'phong'; f.sref = sr || null; if (sr) sqUsed.push(sr);
  if (sr && sr.n) f.makeLabel(PL ? `🎖 Phó tướng ${sr.n}` : `${sr.n} ${'★'.repeat(star)}`, PL ? '#ffb43a' : '#ffdf3a');
  else if (star) f.makeLabel('★'.repeat(star), '#ffdf3a');
  return f;
}
function sqPlan(c, fieldMax) { // lính ra sân: cận vệ + đội của 3 tướng ra sân, xen kẽ từng đội; dư và đội tướng dự bị vào hàng dự bị
  const ok = (id) => sqs()[id] && (!c.def || c.reclaim || id !== c.defId);
  const T = c.amb ? [] : teamNow();
  const groups = ['phong', ...T.slice(0, 3).filter(ok)].map((id) => sqFollow(id).map((x) => ({ id, s: x })));
  const flat = []; for (let k = 0; groups.some((g) => g.length > k); k++) for (const g of groups) if (g[k]) flat.push(g[k]);
  const res = flat.slice(fieldMax);
  for (const id of T.slice(3).filter(ok)) res.push(...sqFollow(id).map((x) => ({ id, s: x })));
  return { field: flat.slice(0, fieldMax), res };
}
const onField = () => fighters.filter((f) => !f.dead && f.team !== 2).length;
// phó tướng: ~4 lính, cùng ngón đòn với đầu gấu lớp đó. Phe địch: 2 tên giữa trận. Phe mình: mỗi lớp thu phục cho 2 phó tướng
function spawnLt(c, i, ally, fromDoor) {
  const s = STYLE[c.style];
  const LN = !ally && c.out && !c.street && OUT_LT[c.school], o = { team: ally ? 0 : 1, lt: true, name: c === LONG || c === FINAL ? 'Hộ pháp Hắc Long' : LN ? LN[(battle.ltK = (battle.ltK || 0) + 1) % LN.length] : `Phó tướng ${c.id}`, cd: [.9, 1.5],
    st: ltStats(s.base, ally ? soldierStats() : scaleSt(MEMBER, gradeMul(c.grade) * hardMul())), look: { ...bossLook(c), scale: 1.05, hair: pick(HAIRS), band: ally ? BAND : undefined } };
  for (const k of SKILL_KEYS) if (k !== 'cmd' && k !== 'swarm') o[k] = s[k];
  if (c === LONG) o.armor = false;
  if (ally) { o.ltId = c.id; o.slot = 3 + (i % 12); o.face = Math.PI; [o.x, o.z] = fromDoor ? [DOOR_IN[0] + rand(-.8, .8), DOOR_IN[1] + rand(-.8, .8)] : bp((i % 2 ? 1 : -1) * (3 + i), 10.5); }
  else [o.x, o.z] = bp((i ? 1 : -1) * rand(6, 12), rand(-11, -9));
  const f = new Fighter(o); if (LN && mode === 'battle') ltCard(`⚔ ${o.name}`, `Phó tướng ${c.school}`, hex(c.color || 0xc33)); if (LN) { f.say(pick(['Đứa nào là tướng? Ra đây!', `${c.school.replace(/^THPT /, '')} không dễ qua đâu!`, 'Để tao tiếp tụi nó!', 'Tướng đâu, ra tay đôi!']), true); }
  return f;
}
const ltPool = () => { const h = {}; for (const e of save.hurtLt) h[e.id] = (h[e.id] || 0) + 1; return ALL.filter(active).flatMap((c) => [c.id, c.id].slice((h[c.id] || 0) + ltNamed(c.id))); }; // đàn em lên phó tướng thay chỗ phó tướng không tên (giữ tối đa 20 người)
const LT_CALL = 2; // phó tướng ra sân lúc đầu và mỗi lần gọi
function subStep(dt) { // người mình gục: vài giây sau dự bị cùng loại tự chạy vào (tướng dự bị kéo theo tối đa 3 lính của đội mình)
  const Q = battle.subs; if (!Q || !Q.length || battle.duel) return;
  for (const e of Q) e.t -= dt;
  const e = Q.find((x) => x.t <= 0); if (!e) return;
  Q.splice(Q.indexOf(e), 1);
  if (fieldCap() - onField() <= 0) return;
  const alive = fighters.filter((f) => f.team === 0 && !f.hero && !f.isPlayer && !f.dead).length;
  if (e.k === 'h' && battle.heroRes.length) {
    const h = battle.heroRes.shift(), f = new Fighter({ ...heroOpts(h), slot: battle.heroSlot++, x: DOOR_IN[0], z: DOOR_IN[1], face: Math.PI });
    f.say(BARK.enter, true); banner(`${HEROES[h].name} vào thay!`, 1.4);
    let k = 0; for (let i = battle.resQ.length - 1; i >= 0 && k < 3; i--) if (battle.resQ[i].id === h) { spawnSoldier(alive + k, true, battle.resQ.splice(i, 1)[0]); k++; battle.reserve--; }
  } else if (e.k === 'l' && battle.ltRes.length) { const id = battle.ltRes.shift(); spawnLt(ALL.find((c) => c.id === id), battle.ltSlot++, true, true).say(BARK.enter, true); }
  else if (battle.resQ && battle.resQ.length) { spawnSoldier(alive, true, battle.resQ.shift()); battle.reserve--; if (Math.random() < .4) fighters[fighters.length - 1].say(BARK.enter, true); }
}
// --- Q: hô quân theo tình thế (đổi lệnh vòng tròn) ---
const ORDERS = { charge: ['XÔNG LÊN', 'Cả quân đánh tự do, chia nhau mỗi đứa một tên'], hold: ['GIỮ HÀNG', 'Quân mình chỉ đánh địch quanh Phong, không chạy xa'], boss: ['DỒN ĐẦU GẤU', 'Tướng và lính dồn vào đầu gấu / phó tướng địch'], flank: ['VÂY SAU LƯNG', 'Một nửa lính vòng ra đánh bọn đứng sau cùng'], wing: ['GỌI CÁNH ĐỒNG MINH', 'Một cánh hội đồng minh xông vào trận'] };
function cycleOrder() {
  const K = Object.keys(ORDERS).filter((k) => k !== 'wing' || (battle.wings || []).length); let o = K[(K.indexOf(battle.order || 'charge') + 1) % K.length];
  if (o === 'wing') { callWing(); battle.order = 'charge'; return; }
  battle.order = o;
  banner(`📣 ${ORDERS[o][0]}! ${ORDERS[o][1]}`, 1.8); sfx('heavy');
  const h = pick(fighters.filter((f) => f.team === 0 && !f.isPlayer && !f.dead)); if (h) h.say({ charge: 'Xông lên!', hold: 'Rõ, giữ hàng!', boss: 'Dồn nó!', flank: 'Vòng ra sau!' }[o], true);
}
const HOI_STYLE = { vo: 'HỘI VÕ: ít quân nhưng trâu, không đánh lén – thủ lĩnh sẽ đòi tay đôi', quay: 'BĂNG QUẬY: rất đông nhưng yếu, hay vây sau lưng – đánh mạnh là chúng vỡ trận', tren: 'THƯỢNG LƯU: thủ lĩnh đứng sau chỉ huy, giữa trận gọi côn đồ trường ngoài vào', hl: 'HẮC LONG HỘI: kỷ luật, cận vệ đông' };
function spawnBoss(c, x, z) {
  const bf = spawnBoss0(c, x, z);
  if (battle && battle.hoi === 'vo' && !battle.hub && !battle.vduel && bf) battle.vduel = { t: 2.5, f: bf }; // Hội Võ: thủ lĩnh đòi tay đôi
  return bf;
}
function spawnBoss0(c, x, z) {
  const s = STYLE[c.style], g = gradeMul(c.grade) * (battle && battle.traitor ? 1.2 : 1) * hardMul() * (c === LONG ? .9 + .1 * hoiAliveN() : 1), bm = c.bossMul || TUONG;
  const bst = { ...s.base, hp: s.base.hp * bm.hp * g, atk: s.base.atk * bm.atk * g, def: s.base.def * 1.1 * g * ((save.build.library || orgIs('chuyen')) && battle && battle.first ? .9 : 1) };
  const o = { team: 1, boss: true, name: c.boss, x, z, st: bst, weaponDur: 99, cd: [.7, 1.1], look: bossLook(c) };
  for (const k of SKILL_KEYS) o[k] = s[k];
  if (c === LONG) o.armor = false; // giáp cứng chỉ bật ở giai đoạn tay đôi
  if (c.fin && !c.duelOnly) Object.assign(o, { weapon: 'gay', forceW: 1 }); // tướng GDTX: gậy không gãy (weaponDur 99)
  battle.bossF = new Fighter(o);
  if (battle && !battle.hub && battle.helpers) for (const h of battle.helpers) spawnHelper(h, x, z);
  show('bossBar', true); $('bossName').textContent = `${c.boss} · ${c === LONG ? 'TRÙM TRƯỜNG' : c.id}`;
  return battle.bossF;
}
// ===== ĐÁNH THEO MÀN: trường ngoài (4 màn) và lớp trong trường (2–3 màn) đánh liền; hết mỗi màn 1 tướng (máu thấp nhất) ở lại giữ cửa =====
let chainStay = new Set(), chainAcc = null;
const teamNow = () => save.team.filter((id) => !chainStay.has(id));
const chainN = (c) => c === LONG || c.grade >= 12 ? 3 : 2;
const chainOk = (c) => (CLASSES.includes(c) || c === LONG) && !isWon(c) && !(save.betray && c.id === '11C') && !(c !== LONG && save.lost[c.id]);
function clsStage(c, st) { // màn st (0..n−1) khi đánh lớp c; màn cuối là trận gốc trong lớp
  const n = chainN(c); if (st >= n - 1) return c;
  const who = c === LONG ? 'Hắc Long' : c.id, stair = n === 3 && st === 0, d = HUB.doors.find((d) => d.cls.id === c.id), yard = d && Math.abs(d.pos.x) < 21 && Math.abs(d.pos.z) < 21;
  const nm = stair ? (c === LONG ? 'CHÂN CẦU THANG SÂN THƯỢNG' : `CẦU THANG KHỐI ${c.grade}`) : c === LONG ? 'CỬA LÊN SÂN THƯỢNG' : `HÀNH LANG TRƯỚC ${c.id}`;
  const P = stair ? [nm, 0, -1, 13, 8] : yard ? [nm, clamp(d.pos.x * .6, -10, 10), clamp(d.pos.z * .6, -3, 8), 11, 7] : [nm, 0, 3, 14, 8];
  const boss = stair ? `Chốt chặn ${who}` : `Đàn anh ${who}`, B = boss;
  return { ...c, chainSt: st, chainN: n, place: P, boss, grade: c.grade - .5, bossMul: { hp: TUONG.hp * .55, atk: TUONG.atk * .8 }, epi: nm,
    tip: stair ? 'Đàn em đứng trên bậc ném phấn xuống – áp sát mà đánh, hạ hết thì đứa cầm đầu ra mặt' : 'Hạ đám đàn em giữ lối thì đứa cầm đầu ra mặt – hạ nó để đi tiếp', desc: `Màn ${st + 1}/${n}`, stairs: stair,
    pre: [['b', stair ? `Lên đây làm gì? Cầu thang này ${who} giữ!` : `Muốn gặp ${c.boss} à? Qua được hành lang này đã.`], ['phong', 'Tránh ra, hoặc nằm xuống.']],
    post: [['b', `${B.split(' ')[0]} chịu… nhưng trong kia còn ${c.boss}.`], ['phong', 'Tôi vào đây.']] };
}
function chainFirst(c) { // bấm XUẤT QUÂN: bắt đầu chuỗi màn mới (giữ tiến độ lần trước nếu đã thua giữa chừng)
  chainStay.clear(); chainAcc = null;
  if (!chainOk(c)) return c;
  const st = save.chain && save.chain.k === c.id ? save.chain.st : 0; return clsStage(c, st);
}
function chainWin() {
  const c = battle.cls, sch = !!c.out, S = sch ? CAMP[c.outK] : null, done = sch ? c.step : c.chainSt + 1, n = sch ? 4 : c.chainN;
  if (sch) save.camp[S.s] = c.step; else save.chain = { k: c.id, st: c.chainSt + 1 };
  const A = chainAcc && chainAcc.k === c.id ? chainAcc : (chainAcc = { k: c.id, stay: [], downS: [], usedS: [], ltDown: [], heroDown: [], fd: 0 });
  for (const k of ['downS', 'usedS', 'ltDown', 'heroDown']) A[k].push(...(battle[k] || []));
  A.fd += (battle.fameD || 0) + (sch ? 10 + c.step * 10 : 5);
  A.php = Math.min(1, Math.max(0, player.hp / player.maxHp) + .3);
  save.wins++; persist();
  battle.over = true; show('bossBar', false); clearRings(); battle.duel = null;
  const on = fighters.filter((f) => f.team === 0 && f.hero && f.heroId && !f.isPlayer && !f.dead && HEROES[f.heroId] && !chainStay.has(f.heroId)).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
  const pf = on[0] || null, id = pf ? pf.heroId : teamNow().find((x) => HEROES[x] && heroFit(x));
  if (id) { chainStay.add(id); A.stay.push(id); }
  const nx = sch ? outCls(c.outK, c.step + 1) : clsStage(CLASSES.find((x) => x.id === c.id) || LONG, c.chainSt + 1);
  if (!id) nx.noGuard = 1;
  const nxN = nx.duelOnly ? `TAY ĐÔI TRÙM ${S.s.toUpperCase()}` : sch || nx.chainSt != null ? nx.place[0] : nx === LONG ? 'SÂN THƯỢNG' : `TRONG LỚP ${nx.id}`;
  const go = () => { mode = 'cine'; letterbox(true); cineCard([`<small>MÀN ${done + 1}/${n}</small>`, nxN, id ? `${HEROES[id].name} ở lại giữ cửa – quân tiếp viện không lọt qua được.` : 'Không còn ai giữ cửa – coi chừng địch tràn vào từ phía sau!'], 1700, null,
    () => { letterbox(false); startBattle(nx); }); };
  const ltc = (f) => sch && battle.bossF ? ltDownCine(f) : f();
  if (!id) { setTimeout(() => { if (mode === 'battle') ltc(go); }, 900); return; }
  if (pf) { pf.say('Phong! Đi đi – cửa này để tao!', true); pf.faceToward(player); }
  const L = [[id, `Phong! Đi trước đi. ${sch ? `Quân ${S.s} còn kéo tới` : `Đàn em ${c === LONG || c.id === 'HL' ? 'Hắc Long' : c.id} còn lố nhố`} – tao với anh em giữ cửa này, không đứa nào đuổi theo được.`], ['phong', nx.duelOnly ? 'Giao cho ông. Tôi đi gặp trùm.' : 'Giao cho ông. Xong việc gặp lại.'],
    ['nar', `${HEROES[id].name} cùng đội lính dàn hàng chắn lối. ${heroName()} dẫn những người còn lại tiến vào ${nxN.toLowerCase()}. (Hồi sức: ${Math.round(A.php * 100)}% máu)`]];
  setTimeout(() => { if (mode === 'battle') ltc(() => talk(L, go, sch ? schCls(S) : c)); }, 900);
}
function chainEnd(win) { // trận cuối chuỗi kết thúc (hoặc thua giữa chừng): gộp thương binh/kinh nghiệm các màn trước, thưởng người giữ cửa
  const A = chainAcc, c = battle.cls; chainStay.clear(); chainAcc = null;
  if (win && save.chain && save.chain.k === c.id) save.chain = null;
  if (!A || A.k !== c.id) return;
  battle.downS = [...A.downS, ...(battle.downS || [])]; battle.ltDown = [...A.ltDown, ...(battle.ltDown || [])]; battle.heroDown = [...A.heroDown, ...(battle.heroDown || [])];
  if (battle.usedS) battle.usedS.push(...A.usedS); battle.fameD = (battle.fameD || 0) + A.fd;
  if (A.stay.length) { if (win) for (const id of A.stay) { giveXp(id, 30); addBond(id, false); }
    dayNote += ` 🛡 Giữ cửa: ${A.stay.map((id) => HEROES[id].name).join(', ')}${win ? ' – mỗi người +30 kinh nghiệm, +1 tim' : ' rút về cùng Phong'}.`; }
}
function stageGoal(c) { // mục tiêu riêng từng màn trường ngoài / cầu thang lớp
  const G = battle.goal = null, at = (t, f) => setTimeout(function w() { if (mode === 'cine' && battle && battle.cls === c) return setTimeout(w, 600); if (mode === 'battle' && battle && battle.cls === c && !battle.over) f(); }, t);
  if (c.out && !c.fin && !c.amb && !c.street && c.step === 1) { battle.goal = { k: 'gate', t: 120 };
    battle.gate = { hp: 150, max: 150, q: 4, z: 16.6, down: false, L: OUTW.gateL, hw: 3.7, back: [9.6, 14.6], nm: 'CỔNG', cam: [[6.5, 1.1, 21.5], [5, 1.6, 23]], look: [[0, 1.4, 16.6], [0, .8, 15.2]], slot: [-2.7, -1.8, -.9, 0, .9, 1.8, 2.7].map((x) => ({ pos: new V3(x, 0, 17.35), radius: .3, state: 'idle', dead: false, team: 1, gateSlot: 1 })) };
    at(1200, () => banner('MÀN CỔNG: cả đội xô đổ cổng sắt (đánh vào cánh cổng) rồi hạ kẻ giữ cổng – quá 120 giây là quân tiếp viện kéo tới!', 3.4)); }
  else if (c.out && !c.fin && !c.amb && !c.street && c.step === 2) { battle.goal = { k: 'wave', n: 3, i: 1, per: Math.ceil(battle.queue / 3), sp: 0, pause: 0 }; at(3800, () => banner('MÀN SÂN: địch kéo ra 3 đợt – đứng vững qua từng đợt!', 3)); }
  else if (c.out && !c.fin && !c.amb && !c.street && c.step === 3) {
    battle.lt = true; battle.goal = { k: 'stair', g: [0, 1].map((i) => { const f = spawnLt(c, i); f.pos.set(...(([x, z]) => [x, 0, z])(bp(i ? 4 : -4, -9))); return f; }) };
    at(3800, () => banner(`MÀN NHÀ CHÍNH: 2 cận vệ chặn cầu thang – hạ cả hai thì ${c.boss} mới ra mặt!`, 3)); }
  else if (c.fin && !c.duelOnly) gdxGoal(c, at);
  else if (c.stairs) at(3800, () => banner('CẦU THANG: đàn em đứng trên bậc ném phấn xuống – áp sát mà đánh!', 3));
}
function tierQ(c) { // tổng số địch cả trận theo bậc: màn phụ lớp 15–20 · trong lớp 30–45 · trường ngoài 55/85/65 · GDTX 90–118
  if (c.chainSt != null) return Math.round(15 + (c.grade + .5 - 10) * 2);
  if (c.out && !c.fin && !c.amb && !c.street && !c.duelOnly && c.step) return [0, 55, 85, 65][c.step] + Math.round((c.grade - 11.7) * 8);
  if (c.fin && !c.duelOnly) return 72 + (c.gst || 0) * 6; // dồn dập hơn: ít quân chờ, nhiều mục tiêu
  if (CLASSES.includes(c) && !c.def && !c.inv && !c.gw) return Math.round(30 + (c.grade - 10) * 7.5);
  return null;
}
function startBattle(c) {
  if (chWarnNeed(c)) { chWarn(c, () => startBattle(c)); return; } // đánh vượt chương: cảnh báo trước
  if (W === HUB && mode !== 'battle' && !camFly && !flyOk && player && !window.__noFly && !c.out && (c === FINAL || c.inv || (!c.def && PLACE[c.id]))) { const P = !c.def && PLACE[c.id]; flyTo(P ? new V3(P[1], 0, P[2]) : new V3(0, 0, c.inv ? 20 : 4), () => { flyOk = 1; try { startBattle(c); } finally { flyOk = 0; } }); return; }
  $('weap').textContent = '';
  if (chainAcc && chainAcc.k !== c.id) { chainAcc = null; chainStay.clear(); }
  lastStart = ['b', c];
  setTimeout(() => { if (mode === 'battle') tip('battle', 'Trong trận: Q đổi lệnh hô quân (xông lên / giữ hàng / dồn đầu gấu / vây sau lưng / gọi cánh đồng minh), T thách tay đôi đầu gấu/phó tướng ở gần, hạ đầu gấu là thắng. Người mình gục thì dự bị tự vào thay.'); }, 4500);
  bPlace = c.place || !c.def && PLACE[c.id] || null; bFlip = !!c.inv;
  if (c.river) riverBuild();
  setWorld(c.river ? RIVER : c.out && !c.street ? (c.roof ? ROOF : OUTW) : c === LONG ? ROOF : c === FINAL || bPlace ? HUB : ARENA); playMusic(c === LONG || c === FINAL ? 'boss' : 'battle');
  if (W === ROOF) roofPaint(!!c.fin);
  hubFight = (!c.out || c.street) && (c === FINAL || !!bPlace); if (c.out && !c.street && !c.roof && !c.river) { outPaint(c); OUTW.bounds = { x0: bPlace[1] - bPlace[3], x1: bPlace[1] + bPlace[3], z0: bPlace[2] - bPlace[4], z1: bPlace[2] + bPlace[4] }; show('prompt', false); }
  let FXc = null; if (FIELD_ON && hubFight && !c.out) { const PL = !c.def && FLD_AT[c.id] && !c.inv && c !== FINAL; FXc = PL ? FLD_AT[c.id] : ['yard', c.inv ? 2 : 1, 0, 0]; setWorld(FIELD); const fx = fieldPaint(FXc, bigScale(c)); if (PL) { bPlace = fx.place; hubReturn = { pos: new V3(PLACE[c.id][1], 0, PLACE[c.id][2]), face: Math.PI }; } }
  if (hubFight && !FXc) { HUB.bounds = bPlace ? { x0: bPlace[1] - bPlace[3], x1: bPlace[2] > 20 || c.inv || Math.abs(bPlace[1]) > 24 || bPlace[2] < -26 ? bPlace[1] + bPlace[3] : Math.min(20.5, bPlace[1] + bPlace[3]), z0: bPlace[2] - bPlace[4], z1: bPlace[2] > 20 || c.inv || Math.abs(bPlace[1]) > 24 || bPlace[2] < -26 ? bPlace[2] + bPlace[4] : Math.min(19, bPlace[2] + bPlace[4]) } : { x0: -15, x1: 15, z0: -9, z1: 13 }; show('prompt', false); }
  if (hubFight && !FXc && W === HUB && !HUB.bounds.rects) HUB.bounds = fightArea(HUB.bounds);
  [DOOR_IN[0], DOOR_IN[1]] = c.inv ? [0, 13.2] : c === FINAL ? [0, 12.5] : bPlace ? [bPlace[1] - bPlace[3] + 1, bPlace[2] + bPlace[4] - 1.5] : c === LONG ? [-18.5, -8.5] : [HLX, HZ1 - 1]; // quân dự bị: đầu hành lang, chòi cầu thang, cổng trường
  clearFighters(); popsEl.innerHTML = ''; resetDesks();
  if (FXc) fieldCrowd(); else if (hubFight && W === HUB) { const fb = HUB.bounds.box || HUB.bounds; hubCrowd(fb); }
  if (W === ARENA) setBoard(c.id);
  clearItems(); spawnItems(); clearRings();
  combo = comboT = bestCombo = 0; freeze = shake = 0;
  player = new Fighter({ ...playerOpts(), ...xz(bp(0, 8)), face: Math.PI });
  const TM = c.amb ? [] : teamNow(); // đánh úp: chỉ Phong và đội cận vệ
  TM.slice(0, 3).forEach((id, i) => { if (HEROES[id] && heroFit(id)) new Fighter({ ...heroOpts(id), slot: i, ...xz(bp(SLOTS[i][0], 8 + SLOTS[i][1] * .6)), face: Math.PI }); });
  const extra = (TM.some((id) => HEROES[id] && HEROES[id].swarm) ? 2 : 0) + (gbPerk(10) ? 2 : 0); // khối 10 quy phục: +2 lính
  sqUsed = [];
  const plan = sqPlan(c, CR().start + 4 + tl('12A') + (zoneOwn('pitch') ? 2 : 0)); // ra sân lúc đầu; còn lại là quân dự bị, gọi bằng Q
  const nSold = plan.field.length + plan.res.length + extra, field = plan.field.length + extra;
  plan.field.forEach((q, i) => spawnSoldier(i, false, q));
  for (let i = plan.field.length; i < field; i++) spawnSoldier(i, false);
  if (c.def && !c.reclaim) { // giữ lớp: tướng lớp đó và 4 lính của lớp luôn có mặt
    if (!save.team.slice(0, 3).includes(c.defId)) new Fighter({ ...heroOpts(c.defId), slot: 3, ...xz(bp(4, 9)), face: Math.PI });
    for (let i = 0; i < 4; i++) spawnSoldier(field + i, false, { id: c.defId, s: null });
  }
  const ltRes = c.amb ? [] : ltPool();
  for (let i = 0; i < Math.min(LT_CALL + (gbPerk(11) ? 1 : 0), ltRes.length); i++) { const id = ltRes.shift(); spawnLt(ALL.find((c) => c.id === id), i, true, false); }
  const army = c.amb ? nSold : TM.length * 3 + nSold + ltPool().length * 1.5; // tướng ≈ 3 lính, phó tướng ≈ 1,5 (theo số người địch cần để cân)
  const sw = !!STYLE[c.style].swarm, traitor = c.id === '11C' && !!save.betray, gbF = !c.def && !c.inv && !c.out && !c.amb && isGB(c), sparF = !c.def && !c.inv && !c.out && !c.amb && gbOther(c), gwF = !!c.gw;
  const TQ = tierQ(c), queue = TQ != null ? Math.round(TQ * CR().q * (c.qMul || 1) * (c.noGuard ? 1.25 : 1) * (save.weak[c.id] ? .8 : 1) * (traitor ? 1.3 : 1)) : Math.round((c.qMul || 1) * (c.noGuard ? 1.25 : 1) * (5 + army * .75) * (sw ? 1.4 : 1) * (c === LONG ? .8 : 1) * (save.weak[c.id] ? .7 : 1) * (traitor ? 1.3 : 1) * (c === FINAL ? 1.5 : 1) * (c.inv ? 1.5 : 1) * (c.out ? 1.25 : 1) * (c.amb ? .5 : 1) * (c.fin ? 1.15 * (c.gst === 2 && gdxRole('THPT Bến Sông') ? .88 : 1) : 1) * (c.duelOnly ? 0 : 1) * (gbF ? 1.3 : gwF ? 1.6 * (1 - .1 * gwHits(c.gw)) : sparF ? .6 : !c.def && gbDone(c.grade) ? .75 : 1)); // tổng đàn em (bớt 30% nếu đã đánh bật đầu gấu ngoài sân)
  const grand = c.fin ? (c.duelOnly ? null : c.gst ? 'out' : 'fin') : gwF ? 'gw' : c.out && !c.amb && !c.duelOnly && c.step >= 2 ? 'out' : c.inv ? 'inv' : null; // trận lớn: mở màn hoành tráng
  const qL = c.duelOnly ? queue : Math.round(queue * BATTLE_LEN); // bản 115: trận dài thêm 50%
  battle = { chX: 1 + .25 * chOver(c), cls: c, grand, fw: null, resQ: plan.res, usedS: sqUsed, queue: qL, q0: qL, gb: gbF ? c.grade : 0, spar: sparF, maxAlive: 0, sw, lt: false, heroRes: TM.slice(3).filter((id) => HEROES[id] && heroFit(id) && id !== c.defId), heroSlot: 4, ltRes, ltSlot: LT_CALL,
    helpers: c.def ? defHelpers(c) : gwF ? CLASSES.filter((x) => x.grade === c.gw && x.id !== c.gwBoss && !isWon(x)) : gbF ? gbHelp(c) : helpersOf(c.id), bossF: null, over: false, calls: 0, reserve: nSold - field, callCd: 0, cmdT: 6, rushT: 0, phase: 1, first: c === FINAL ? !save.final : !isWon(c) && !c.def && !c.inv && !sparF, wave: c.inv ? 1 : 0, w1T: 0, traitor, lt: !!c.def, duels: 0, barkT: 3, miniT: 8, fameD: 0, shame: 0, furyT: 0,
    mor: [100, 100], openT: grand ? 5.6 : 2.8, flankOn: !c.def && !c.inv && !c.out && (c === FINAL || Math.random() < .5), flank: false, help: false };
  if (c.noGuard) battle.flankOn = true;
  { const hf = !c.def && !c.inv && !c.out && CLASSES.includes(c) && FACS[facOf(c.id)] ? facOf(c.id) : null; battle.hoi = hf; // lối đánh riêng của hội
    if (hf === 'vo') { battle.queue = battle.q0 = Math.max(3, Math.round(battle.queue * .6)); battle.flankOn = false; }
    if (hf === 'quay') { battle.queue = battle.q0 = Math.round(battle.queue * 1.6); battle.flankOn = true; }
    if (hf === 'tren') battle.hire = { n: 0, at: [.6, .25] };
    if (hf || c === LONG) setTimeout(() => { if (mode === 'battle' && battle && battle.cls === c) banner(HOI_STYLE[hf || 'hl'], 3); }, 3200); }
  if (battle.chX > 1) { battle.queue = battle.q0 = Math.round(battle.queue * (1 + .8 * (battle.chX - 1))); setTimeout(() => { if (mode === 'battle' && battle && battle.cls === c) banner(`⚠ ĐÁNH VƯỢT ${chOver(c)} CHƯƠNG: địch mạnh hơn ${Math.round((battle.chX - 1) * 100)}%, đông hơn ${Math.round((battle.chX - 1) * 80)}%`, 3); }, 1200); }
  battle.scale = bigScale(c); scaleShow(battle.scale);
  if (hoiBoss(c) && !c.def && !c.inv && !c.out) { // trận chốt hạ thủ lĩnh hội: toàn phe ra quân
    const ex = battle.heroRes.splice(0, 2); ex.forEach((id, i) => new Fighter({ ...heroOpts(id), slot: battle.heroSlot++, ...xz(bp(i ? 6 : -6, 9)), face: Math.PI }));
    battle.queue = battle.q0 = Math.round(battle.queue * 1.25); setTimeout(() => { if (mode === 'battle' && battle && battle.cls === c) banner(`🚩 TRẬN CHỐT HẠ ${FACS[facOf(c.id)].name} – TOÀN PHE RA QUÂN!`, 2.6); }, 1200); }
  if (battle.scale >= 4 && !c.amb && !c.duelOnly) { battle.wings = wingList(facOf(c.id)); battle.wingN = 0; if (battle.wings.length) setTimeout(() => { if (mode === 'battle' && battle && battle.cls === c && battle.wings.length) callWing(); }, 2600); }
  stageGoal(c);
  if (chainAcc && chainAcc.k === c.id && chainAcc.php != null) { player.hp = Math.max(1, Math.round(player.maxHp * chainAcc.php)); setTimeout(() => { if (mode === 'battle' && battle && battle.cls === c) popup(player.pos.clone().setY(2.7), `HỒI SỨC · ${Math.round(chainAcc ? chainAcc.php * 100 : 100)}% MÁU`, 'big'); }, 1200); }
  enemyCap();
  mode = 'battle'; setHud('battle'); show('bossBar', false);
  const early = !c.def && !c.inv && !c.out && (c === LONG || STYLE[c.style].cmd); // lớp trưởng và trùm trường ra mặt ngay từ đầu
  if (early) spawnBoss(c, ...bp(0, -10));
  if (c.inv) { invMobilize(); outAllies(); }
  else if (c.out) { if (c.amb) outAllies(1); else if (!c.duelOnly) { invMobilize(); if (c.fin || c.river) outAllies(); } } // chinh phục trường khác: chỉ trường mình; trường đồng minh giúp trận ngoài phố, giữ trường, GDTX
  else { if (!c.def) allyHelper(c === LONG || c === FINAL); orderHelper(); }
  if (c.river) riverStart(c); // bản 122: tướng đợt đầu của liên quân
  battle.surp = !!c.fin && c.gst === 0 && gdxRole('Trường nghề Cầu Sắt'); // Cầu Sắt dẫn lối tắt: đợt đầu chưa kịp cầm gậy
  const n0 = Math.min(battle.maxAlive, battle.queue, battle.goal && battle.goal.k === 'wave' ? battle.goal.per : 1e9, battle.gate ? 12 : 1e9);
  for (let i = 0; i < n0; i++) spawnMember();
  battle.surp = false; if (battle.goal && battle.goal.k === 'wave') battle.goal.sp = n0;
  battle.queue = Math.max(0, battle.queue - n0); if (battle.fw) battle.fw.q = battle.queue;
  if (c.fin) { // việc từng trường trong liên minh: mỗi trường lo một màn
    const RL = [GDX_STAY[c.gst]].filter((sn) => sn && gdxRole(sn));
    if (c.gst === 1 && gdxRole('THPT Kỹ Thuật')) { const dc = new Set((OUTW.desks || []).map((d) => d.col)); for (const d of OUTW.desks || []) d.g.visible = false; OUTW.desks = []; OUTW.slick = null; OUTW.colliders = OUTW.colliders.filter((o) => !dc.has(o)); }
    if (c.gst === 3 && gdxRole('THPT Thiết Lĩnh')) for (const f of fighters) if (f.team === 0 && !f.isPlayer) { f.maxHp = Math.round(f.maxHp * 1.25); f.hp = f.maxHp; }
    RL.forEach((sn, i) => setTimeout(function w() { if (['cine', 'intro', 'talk'].includes(mode) && battle && battle.cls === c) return setTimeout(w, 600); if (mode === 'battle' && battle && battle.cls === c) banner(GDX_ROLE[sn][2], 2.6); }, (c.gst ? 3200 : 6400) + i * 2900));
    if (save.gdx.php) { player.hp = Math.max(1, Math.round(player.maxHp * save.gdx.php)); if (c.gst) setTimeout(() => { if (mode === 'battle' && battle && battle.cls === c) popup(player.pos.clone().setY(2.7), `HỒI SỨC · ${Math.round(save.gdx.php * 100)}% MÁU`, 'big'); }, 1200); }
  }
  if (c.fin && !c.duelOnly && save.gdx.bao) { const [x, z] = bp(0, 11); const f = new Fighter({ team: 0, lt: true, name: BAO.boss, slot: 9, x, z, face: Math.PI, st: ltStats(STYLE.kick.base, scaleSt(soldierStats(), 1.6)), atks: ['b_kick', 'b_jab', 'b_kick'], cd: [.7, 1.1], look: { ...bossLook(BAO), scale: 1.16 } }); f.makeLabel(`${BAO.boss} · đàn anh`, '#9fe0ff'); battle.baoF = f; }
  battle.bread = save.items.bread > 0;
  if (save.rageNext) { save.rageNext = 0; player.rage = 100; popup(player.pos.clone().setY(2.6), 'KHÍ GỐC ĐA! NỘ ĐẦY', 'big'); }
  if (save.items.milk > 0) { save.items.milk--; player.rage = 100; popup(player.pos.clone().setY(2.6), 'TRÀ SỮA! NỘ ĐẦY', 'big'); } // lớp ít đàn em hơn sức chứa sân thì không được trừ xuống âm
  if (c.inv) { for (const i of [0, 1]) { const l = spawnLt(c, i); l.pos.set(i ? 2.5 : -2.5, 0, 24.5); } }
  if (c.inv) banner(`ĐỢT 1 – GIỮ CỔNG! ${c.id} tràn vào từ phố. Hạ hết đợt đầu rồi lùi về giữa sân.`, 3.5);
  else if (c.out) { if (!schStage(c)) banner(c.fin ? (c.duelOnly ? `MÀN 5/5 · SÂN THƯỢNG GDTX – ${c.boss} chờ một chọi một` : `PHẢN CÔNG · ${c.name.toUpperCase()}! ${c.tip}.`) : c.duelOnly ? `${c.boss} chờ ở sân trường ${c.id}` : `${c.name.toUpperCase()} – ${c.id}! ${c.tip}.`, 3.2) }
  else banner(bPlace ? `${c.id} kéo cả lớp ra ${bPlace[0]}! ${c.tip}` : `${c === LONG ? 'SÂN THƯỢNG' : c.id}: ${c.tip}`, 3.5);
  if (save.mole && save.mole.turn) battle.moleT = 9;
  if (early) bossIntro(c);
  if (c.duelOnly) { battle.lt = true; invBossDuel(); }
  else if (!save.seen.rules) { save.seen.rules = 1; persist(); talk(STORY.rules); }
  revengeStart(c);
  if (c.fin) moodSet(c.gst || 0);
  if ((schStage(c) && c.step === 4) || (c.fin && c.duelOnly)) specRing(c);
  if (c.duelOnly) duelTrim();
  const cin = schStage(c) || (c.fin && (c.duelOnly || !c.gst));
  if (cin && mode === 'battle') introCine(c); else if (cin && mode === 'intro') battle.cineAfter = 1;
}
// --- Sĩ khí: mỗi phe 0–100. Cạn thì tan vỡ (địch bỏ chạy, quân ta nao núng) ---
function backOff(f, t) { if (f.backT > 0) return; f.backT = t; popup(f.pos.clone().setY(2), 'LÙI!', 'blk'); } // địch chùn tay: lùi vài bước rồi đánh lại (không còn bỏ chạy)
function morale(team, d) {
  if (!battle || !battle.mor || battle.over) return;
  if (team === 1 && d < 0 && battle.hoi === 'quay') d *= 1.5; // Băng Quậy: đông nhưng dễ vỡ
  const M = battle.mor; M[team] = clamp(M[team] + d, 0, 100);
  if (M[team] > 0) return;
  M[team] = 45;
  if (team === 1) {
    banner('ĐỊCH CHÙN TAY! Đàn em lùi lại thở dốc…', 2); shake = .4;
    for (const f of fighters) if (f.team === 1 && !f.dead && !f.boss && !f.lt) backOff(f, 1.1);
    battle.queue = Math.floor(battle.queue * .8); // một phần bỏ trốn hẳn
  } else {
    banner('QUÂN TA NAO NÚNG!', 1.6);
    for (const f of fighters) if (f.team === 0 && !f.dead && !f.hero && !f.isPlayer && !f.lt) f.fleeT = 2;
  }
}
function flank() { // sự kiện: địch tạt sườn (chung kết: Thiết Lĩnh vào từ cổng trường)
  const fin = battle.cls === FINAL, n = fin ? 10 : 5, [sx, sz] = fin ? [0, 12.5] : W === ARENA ? [HLX, HZ0 + 1.5] : bp(18, 10);
  for (let i = 0; i < n; i++) {
    if (fin) new Fighter({ team: 1, x: sx + rand(-4, 4), z: sz + rand(-.5, .5), st: scaleSt(MEMBER, gradeMul(12)), atks: ['e_jab', 'e_kick'], cd: [1, 2], look: memberLook({ school: 'THPT Thiết Lĩnh', color: 0x5a5a5a }) });
    else { spawnMember(); fighters[fighters.length - 1].pos.set(sx + rand(-1, 1), 0, sz + rand(-1.5, 1.5)); }
  }
  if (fin) new Fighter({ team: 1, lt: true, name: 'Đội trưởng Thiết Lĩnh', x: sx, z: sz, st: ltStats(STYLE.guard.base, scaleSt(MEMBER, gradeMul(12))), atks: ['b_jab', 'b_kick'], block: .4, cd: [.9, 1.5],
    look: { ...memberLook({ school: 'THPT Thiết Lĩnh', color: 0x5a5a5a }), scale: 1.1 } }).say('Thiết Lĩnh tới đây!', true);
  battle.queue = Math.max(0, battle.queue - n);
  banner(fin ? 'THIẾT LĨNH TẠT SƯỜN TỪ CỔNG TRƯỜNG!' : W === ARENA ? 'ĐỊCH TRÀN VÀO TỪ ĐẦU HÀNH LANG!' : 'ĐỊCH TẠT SƯỜN!', 2); shake = .35; morale(0, -10);
}
function knockDesk(f) { // người văng trúng bàn thì bàn đổ
  for (const d of W.desks || []) if (!d.down && Math.hypot(d.g.position.x - f.pos.x, d.g.position.z - f.pos.z) < 1.6) {
    d.down = true; d.g.rotation.z = (f.pos.x < d.g.position.x ? -1 : 1) * 1.45; d.g.position.y = .35;
    const i = W.colliders.indexOf(d.col); if (i >= 0) W.colliders.splice(i, 1);
    popup(f.pos.clone().setY(1.2), 'RẦM!', 'big'); shake = Math.max(shake, .3); sfx('heavy');
    for (const o of fighters) if (o !== f && !o.dead && o.team !== 2 && o.state !== 'down' && !o.boss && o.inv <= 0 && Math.hypot(o.pos.x - d.g.position.x, o.pos.z - d.g.position.z) < 1.9) { // đồ đổ trúng người đứng sát: loạng choạng
      o.hp = Math.max(1, o.hp - 4); o.set('hit'); o.vel.set(o.pos.x - d.g.position.x, 0, o.pos.z - d.g.position.z).normalize().multiplyScalar(4); popup(o.pos.clone().setY(2), 'TRÚNG ĐỒ!', 'blk'); }
    return;
  }
}
function resetDesks() { for (const d of ARENA.desks || []) if (d.down) { d.down = false; d.g.rotation.z = 0; d.g.position.y = 0; ARENA.colliders.push(d.col); } }
function fury() { // địch chơi bẩn: phe mình nổi giận
  if (!battle || battle.over) return;
  battle.furyT = 8; morale(0, 10); banner('PHẪN NỘ! Phe mình +20% sức đánh', 1.6);
  const h = pick(fighters.filter((o) => o.team === 0 && o.hero && !o.isPlayer && !o.dead)); if (h) h.say(['Chơi bẩn à?!', 'Lũ hèn!', 'Anh em, đập chúng nó!'], true);
}
const preL = (c) => battle.traitor ? BETRAY.pre : c.pre, postL = (c) => battle.traitor ? BETRAY.post : c.post;
// màn ra mặt của đầu gấu: dừng hình, khung tên kiểu poster, rồi mới vào thoại
let introT = 0, introPrev = null;
function bossIntro(c) {
  $('introName').textContent = c.boss.toUpperCase();
  $('introSub').textContent = `${c === LONG ? 'SÂN THƯỢNG' : c.id} – ${battle.traitor ? 'KẺ PHẢN BỘI THEO SỐ ĐÔNG' : c.epi}`;
  $('intro').style.setProperty('--c', hex(c === LONG ? 0x8a1010 : c.color));
  show('intro', false); void $('intro').offsetWidth; show('intro', true); // chạy lại hiệu ứng trượt vào
  introPrev = mode; mode = 'intro'; introT = 1.7; sfx('heavy'); shake = .3;
}
function endIntro() {
  show('intro', false); mode = introPrev; for (const k in pressed) delete pressed[k];
  const go = battle.cineAfter ? () => { battle.cineAfter = 0; if (mode === 'battle') introCine(battle.cls); } : null; // tay đôi trùm: thoại xong mới quay cảnh
  if (battle.first) talk(preL(battle.cls), go, battle.cls); else if (go) go();
}
// --- Tay đôi: Phong thách (T) · tướng ta tự tay đôi với phó tướng địch ---
const rings = {};
function setRing(k, r, color) {
  dropRing(k);
  const m = rings[k] = new THREE.Mesh(new THREE.RingGeometry(r - .25, r, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; W.group.add(m); return m;
}
function dropRing(k) { const m = rings[k]; if (!m) return; if (m.parent) m.parent.remove(m); m.geometry.dispose(); m.material.dispose(); rings[k] = null; }
function clearRings() { if (battle && battle.mev && battle.mev.r) endRescue(); dropRing('duel'); dropRing('mini'); }
function duelFoe() {
  if (!battle || battle.hub || battle.over || battle.duel || battle.phase !== 1 || battle.duels >= 2 || !player.alive || player.state === 'down') return null;
  let best = null, bd = 4;
  for (const o of fighters) if (o.team === 1 && !o.dead && o.state !== 'down' && (o.lt || (o.boss && battle.cls !== LONG))) { const d = o.pos.distanceTo(player.pos); if (d < bd) { bd = d; best = o; } }
  return best;
}
function hireWave() { // Thượng Lưu: thủ lĩnh gọi côn đồ trường ngoài vào giữa trận
  const H = battle.hire; H.n++; const [school, col] = pick(RIVALS.schools), k = thugCls({ school, col, style: pick(RIVALS.styles) }), m = STYLE[k.style].mem;
  for (let i = 0; i < 3; i++) { const side = i % 2 ? 1 : -1; new Fighter({ team: 1, ...xz(eSpot(side)), st: scaleSt(MEMBER, gradeMul(battle.cls.grade + .5) * hardMul()), atks: m.atks, dodge: m.dodge, block: m.block, cd: [.85, 1.6], look: memberLook(k) }); }
  banner(`💰 ${battle.cls.id} gọi côn đồ ${school} vào! (đợt ${H.n}/2)`, 2.2); shake = .25;
}
function startDuel(foe) {
  endMini(); battle.duels++;
  const B = W.bounds; let cx = clamp((player.pos.x + foe.pos.x) / 2, B.x0 + 5, B.x1 - 5), cz = clamp((player.pos.z + foe.pos.z) / 2, B.z0 + 5, B.z1 - 5);
  if (B.rects) { const q = { x: (player.pos.x + foe.pos.x) / 2, z: (player.pos.z + foe.pos.z) / 2 }; clampRects(q, B.rects.slice(0, 2)); if (q.x > AWX) { cx = 0; cz = clamp(q.z, -9, -3); } else { cx = HLX; cz = q.z; } } // lối giữa lớp hoặc hành lang
  battle.duel = { foe, cx, cz, r: 4.5, hp0: player.hp, set: new Set([player, foe]), cheat: Math.random() < .5, cheatT: rand(4, 8) };
  setRing('duel', 4.5, 0xffdf3a).position.set(cx, .05, cz);
  player.pos.set(cx, 0, cz + 2); foe.pos.set(cx, 0, cz - 2); player.faceToward(foe); foe.faceToward(player);
  foe.fleeT = 0; foe.set('idle'); player.set('idle');
  banner(`TAY ĐÔI: PHONG vs ${foe.name.toUpperCase()}!`, 1.8); shake = .3; sfx('heavy');
  foe.say(BARK.duel, true);
}
function endDuel(win) {
  const D = battle.duel; if (!D) return;
  battle.duel = null; dropRing('duel');
  if (!win && battle.td && D.foe === battle.td.boss) { battle.over = true; banner(`PHONG THUA TAY ĐÔI – ${battle.cls.id} chiếm cổng!`, 2.2); D.foe.say(BARK.boss, true); gritLose(true); return; }
  battle.fameD += win ? (D.foe.boss ? 20 : 10) * (zoneOwn('back') ? 2 : 1) : -5; morale(win ? 1 : 0, win ? -20 : -15);
  if (win && D.foe.lt) { // hạ phó tướng: đàn em xung quanh run sợ
    banner(`${D.foe.name} gục! Đàn em run sợ!`, 1.8);
    for (const o of fighters) if (o.team === 1 && !o.dead && !o.boss && !o.lt && o.pos.distanceTo(D.foe.pos) < 10) { backOff(o, .9); }
  } else if (!win) { banner('THUA TAY ĐÔI! Trận vẫn tiếp tục…', 1.8); D.foe.say(BARK.boss, true); }
}
function cheer(f, dt) { // đứng ngoài vòng hò hét
  if (!['idle', 'walk'].includes(f.state)) return;
  const D = battle.duel || battle.td, to = new V3(f.pos.x - D.cx, 0, f.pos.z - D.cz), d = to.length();
  if (d < D.r + 1.3) { if (f.state !== 'walk') f.set('walk'); f.vel.copy(to.normalize()).multiplyScalar(f.speed * 1.3); f.turnToward(f.vel, dt); }
  else { if (f.state !== 'idle') f.set('idle'); f.vel.multiplyScalar(Math.exp(-15 * dt)); f.turnToward(to.negate(), dt, 6); }
}
const BATTLE_LEN = 1.5;
// ---- bản 116: tay đôi gọn – mỗi bên 10 người đứng xem; trùm ra sớm, hất vây, thanh giáp; ném địch; bụi/tia; khung giới thiệu tướng ----
function duelTrim() {
  const B = W.bounds, cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2, L = battle.longF;
  const ours = fighters.filter((f) => f.team === 0 && !f.isPlayer && f !== L).sort((a, b) => (b.hero - a.hero) || (b.lt - a.lt));
  ours.slice(10).forEach((f) => { f.remove(); fighters.splice(fighters.indexOf(f), 1); });
  ours.slice(0, 10).forEach((f, i) => { const a = (i + .5) / 10 * Math.PI, x = cx + Math.cos(a) * 8.2, z = cz + Math.sin(a) * 5.4 + (Math.abs(Math.cos(a)) < .3 ? 1.2 : 0);
    f.pos.set(x, 0, z); f.face = Math.atan2(cx - x, cz - z); f.team = 2; f.spec = 1; f.ownSpec = 1; f.vel.set(0, 0, 0); f.set('idle'); battle.spec && battle.spec.push(f); });
  battle.reserve = 0; battle.resQ = []; battle.heroRes = []; battle.ltRes = []; battle.subs = [];
}
const earlyBossOk = () => { const c = battle.cls; return !battle.hub && !c.duelOnly && !c.river && !c.inv && !c.tdEnd && !c.def && c !== LONG && c !== FINAL && battle.q0 >= 12 && !(battle.goal && ['line', 'cap', 'chase', 'bar', 'gate'].includes(battle.goal.k)); };
function bossArmStep(dt) {
  const b = battle.bossF; if (!b || b.dead) return;
  if (b.gMax == null && !battle.cls.duelOnly && !battle.td) { b.gMax = b.gArm = Math.round(b.maxHp * .45); b.gRegen = 0; } // giáp ≈ 45% máu
  if (b.gMax && b.gArm <= 0 && b.gRegen > 0 && (b.gRegen -= dt) <= 0) { b.gArm = b.gMax; popup(b.pos.clone().setY(2.8), 'GIÁP HỒI!', 'blk'); }
  if (b.gMax) { const el = $('armFill') || (() => { const d = document.createElement('div'); d.className = 'bar'; d.style.cssText = 'height:7px;margin-top:3px'; d.innerHTML = '<i id="armFill" style="display:block;height:100%;background:linear-gradient(#bfe4ff,#4a8ad8)"></i>'; $('bossBar').appendChild(d); return $('armFill'); })();
    el.style.width = Math.max(0, b.gArm / b.gMax * 100) + '%'; el.parentNode.style.display = ''; }
  else if ($('armFill')) $('armFill').parentNode.style.display = 'none';
  // hất vây: ≥4 người phe mình quây sát → báo trước 0.6 s rồi hất văng
  if (b.shoveT > 0) { if ((b.shoveT -= dt) <= 0) { b.shoveM && scene.remove(b.shoveM); b.shoveM = null; shake = Math.max(shake, .5); sfx('heavy'); popup(b.pos.clone().setY(2.8), 'HẤT VĂNG!', 'big'); fxDust(b.pos.x, b.pos.z, 18);
      for (const f of fighters.slice()) if (f.team === 0 && !f.dead && f.state !== 'down' && f.pos.distanceTo(b.pos) < 3.4) f.takeHit({ dmg: 9, kb: 11, stun: .9, knock: !f.hero && !f.isPlayer, heavy: true, unblock: true }, b); }
    else if (b.shoveM) b.shoveM.material.opacity = Math.sin(b.shoveT * 30) > 0 ? .6 : .25; return; }
  if ((b.shoveCd = (b.shoveCd || 4) - dt) > 0 || !['idle', 'walk', 'hit'].includes(b.state)) return;
  const n = fighters.filter((f) => f.team === 0 && !f.dead && f.state !== 'down' && f.pos.distanceTo(b.pos) < 2.8).length;
  if (n >= 4) { b.shoveCd = 6; b.shoveT = .6; b.set('idle'); b.stun = 0; b.say(pick(['CÚT RA!', 'Tránh hết ra!', 'Đông thì sao?!']), true); b.shoveM = mkRingAt(b.pos.x, b.pos.z); b.shoveM.scale.setScalar(1.1); }
}
function throwTry(p) { // Phong (tay không) tóm một tên lính ngay trước mặt, quăng vào đám đông
  const e = fighters.filter((f) => f.team === 1 && !f.dead && f.state !== 'down' && !f.boss && !(f.lt && f.hp > f.maxHp * .5) && f.pos.distanceTo(p.pos) < 2.2).sort((a, b) => a.pos.distanceTo(p.pos) - b.pos.distanceTo(p.pos))[0];
  if (!e) return false;
  if ((p.thrCd || 0) > performance.now()) return false; p.thrCd = performance.now() + 1500;
  p.faceToward(e); p.set('idle'); p.startAttack('p3'); const dir = e.pos.clone().sub(p.pos).setY(0).normalize();
  e.takeHit({ dmg: 14, kb: 15, stun: 1, knock: true, heavy: true, unblock: true }, p); e.thrown = { t: .55, hit: new Set([e]) };
  popup(e.pos.clone().setY(2.4), 'QUĂNG!', 'big'); shake = Math.max(shake, .3); sfx('heavy'); return true;
}
function throwStep(dt) {
  for (const e of fighters) { const T = e.thrown; if (!T) continue; T.t -= dt; if (Math.random() < .5) fxDust(e.pos.x, e.pos.z, 2);
    for (const f of fighters) if (f.team === 1 && !f.dead && f.state !== 'down' && !T.hit.has(f) && f.pos.distanceTo(e.pos) < 1.3) { T.hit.add(f); f.takeHit({ dmg: 8, kb: 7, stun: .8, knock: !f.boss, heavy: true, unblock: true }, player); popup(f.pos.clone().setY(2.2), 'NGÃ DÂY CHUYỀN!', 'blk'); }
    if (T.t <= 0) e.thrown = null; }
}
const FXP = [], FX_GEO = new THREE.BoxGeometry(1, 1, 1), FX_MAT = {};
function fxBurst(x, y, z, col, n, spd, life, size) {
  if (FXP.length > 260) return; const mat = FX_MAT[col] ||= new THREE.MeshBasicMaterial({ color: col });
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(FX_GEO, mat); m.position.set(x, y, z); m.scale.setScalar(size); scene.add(m);
    FXP.push({ m, v: new THREE.Vector3(rand(-1, 1), rand(.2, 1.2), rand(-1, 1)).normalize().multiplyScalar(spd * rand(.5, 1)), t: life, t0: life, s: size, g: 9 }); }
}
function fxDust(x, z, n) { if (FXP.length > 260) return; const mat = FX_MAT.dust ||= new THREE.MeshBasicMaterial({ color: 0xc8b89a });
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(FX_GEO, mat), a = rand(0, 6.28); m.position.set(x + Math.cos(a) * .3, .15, z + Math.sin(a) * .3); m.scale.setScalar(rand(.18, .32)); scene.add(m);
    FXP.push({ m, v: new THREE.Vector3(Math.cos(a) * rand(1, 2.5), rand(.3, 1), Math.sin(a) * rand(1, 2.5)), t: .6, t0: .6, s: m.scale.x, g: 1, grow: 1 }); } }
function fxStep(dt) {
  for (let i = FXP.length - 1; i >= 0; i--) { const P = FXP[i]; P.t -= dt; if (P.t <= 0) { scene.remove(P.m); FXP.splice(i, 1); continue; }
    P.v.y -= P.g * dt; P.m.position.addScaledVector(P.v, dt); if (P.m.position.y < .05) { P.m.position.y = .05; P.v.multiplyScalar(.6); }
    const k = P.t / P.t0; P.m.scale.setScalar(P.s * (P.grow ? 1 + (1 - k) * 1.2 : k)); }
}
function ltCard(name, sub, col) { // khung giới thiệu tướng (không dừng trận): trượt vào góc trái 1.6 s
  let el = $('ltCard'); if (!el) { el = document.createElement('div'); el.id = 'ltCard'; el.style.cssText = 'position:fixed;left:0;top:38%;padding:8px 22px 8px 16px;background:linear-gradient(90deg,rgba(0,0,0,.85),rgba(0,0,0,0));color:#fff;font:bold 22px monospace;transform:translateX(-110%);transition:transform .25s;pointer-events:none;z-index:30;border-left:6px solid'; document.body.appendChild(el); }
  el.innerHTML = `${name}<div style="font-size:13px;opacity:.85;font-weight:normal">${sub}</div>`; el.style.borderLeftColor = col; el.style.transform = 'translateX(0)';
  clearTimeout(el._t); el._t = setTimeout(() => { el.style.transform = 'translateX(-110%)'; }, 1600);
}
// ---- bản 115: diễn biến giữa trận (1–2 lần mỗi trận lớn, ngẫu nhiên): tướng địch mới dẫn quân tới · lính mình bị vây cần giải cứu · địch đánh vòng sau lưng ----
function midEvStep(dt) {
  const B = battle, c = B.cls; if (!B || B.over || B.hub || c.duelOnly || c.def || B.duel || B.phase === 2 || B.openT > 0 || B.q0 < 10) return;
  const M = B.mev ||= { n: 0, max: B.q0 >= 30 ? 2 : 1, at: [.72, .4] };
  if (M.r) rescueStep(dt);
  if (M.n >= M.max || M.r || B.queue > B.q0 * M.at[M.n] || (B.gate && !B.gate.down)) return;
  M.n++; const ks = ['gen', 'rescue']; if (!B.flank) ks.push('flank'); const k = pick(ks.filter((x) => x !== M.last)); M.last = k;
  shake = .35; sfx('heavy');
  if (k === 'flank') { B.flank = true; banner('⚠ ĐỊCH ĐÁNH VÒNG SAU LƯNG!', 2.4); const n = 6, sx = player.pos.x, sz = player.pos.z + (bFlip ? -7 : 7), Bd = W.bounds.box || W.bounds;
    for (let i = 0; i < n; i++) { spawnMember(); const f = fighters[fighters.length - 1]; f.pos.set(clamp(sx + rand(-5, 5), Bd.x0 + .6, Bd.x1 - .6), 0, clamp(sz + rand(-1.5, 1.5), Bd.z0 + .6, Bd.z1 - .6)); f.chargeT = 1.5; }
    morale(0, -6); }
  else if (k === 'gen') { const f = spawnLt(c, 1, false); for (let i = 0; i < 4; i++) { spawnMember(); const m = fighters[fighters.length - 1]; m.pos.set(f.pos.x + rand(-2, 2), 0, f.pos.z + rand(-2, 2)); }
    f.maxHp = f.hp = Math.round(f.maxHp * 1.3); f.say('Tụi mày tưởng hết người rồi à?', true); banner(`⚔ ${f.name} dẫn quân tới tiếp viện!`, 2.4); morale(1, 8); }
  else { const S = fighters.filter((f) => f.team === 0 && !f.dead && f.sold && f.state !== 'down').sort((a, b) => b.pos.distanceTo(player.pos) - a.pos.distanceTo(player.pos)).slice(0, 3);
    if (S.length < 2) return; const o = S[0].pos, foes = [];
    for (let i = 0; i < 5; i++) { spawnMember(); const m = fighters[fighters.length - 1], a = i / 5 * Math.PI * 2; m.pos.set(o.x + Math.cos(a) * 2.6, 0, o.z + Math.sin(a) * 2.6); m.target = pick(S); foes.push(m); }
    for (const f of S) { f.pos.set(o.x + rand(-.8, .8), 0, o.z + rand(-.8, .8)); f.maxHp = Math.round(f.maxHp * 1.8); f.hp = f.maxHp; f.blockCh = Math.min(.6, f.blockCh + .3); popup(f.pos.clone().setY(2.4), 'CỨU!', 'big'); } // co cụm chống đỡ chờ cứu
    M.r = { S, foes, t: 30 }; banner(`🆘 ${S.length} lính mình bị vây – tới giải vây trong 30 giây!`, 2.6); }
}
function rescueStep(dt) {
  const R = battle.mev.r; R.t -= dt;
  if (!R.ring) R.ring = mkRingAt(R.S[0].pos.x, R.S[0].pos.z);
  const fl = R.foes.filter((f) => !f.dead), al = R.S.filter((f) => !f.dead);
  if (!fl.length && al.length) { banner(`✅ GIẢI VÂY THÀNH CÔNG! ${al.length} anh em an toàn – sĩ khí tăng`, 2.2); morale(0, 12); morale(1, -8); for (const f of al) f.hypeT = 8; endRescue(); }
  else if (!al.length || R.t <= 0) { banner(!al.length ? '❌ Anh em bị vây đã gục…' : '⌛ Không kịp giải vây – anh em rút chạy', 2); morale(0, -8); endRescue(); }
}
function endRescue() { const R = battle.mev.r; if (R && R.ring && R.ring.parent) R.ring.parent.remove(R.ring); battle.mev.r = null; }
function mkRingAt(x, z) { const m = new THREE.Mesh(new THREE.RingGeometry(2.8, 3.2, 32), new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, .07, z); scene.add(m); return m; }
// ---- bản 115: chiêu phối hợp – Phong đứng gần một tướng mình, thanh phối hợp đầy dần (nhanh hơn khi cùng đánh); đầy thì bấm U/V ----
const COMBO_N = { tung: 'Song Quyền Phá Trận', khoa: 'Kính Vỡ Liên Hoàn', minh: 'Máy Tính Tính Sẵn' };
function comboMate() { return fighters.filter((f) => f.team === 0 && f.hero && !f.isPlayer && !f.dead && f.state !== 'down' && f.pos.distanceTo(player.pos) < 4.5).sort((a, b) => a.pos.distanceTo(player.pos) - b.pos.distanceTo(player.pos))[0]; }
function comboStep(dt) {
  const B = battle; if (B.hub || !player.alive) return; const h = comboMate(), was = (B.cmb || 0) >= 100;
  if (!save.tipThrow && B.openT <= 0 && (B.tipT = (B.tipT || 0) + dt) > 12) { save.tipThrow = 1; banner('💡 Mẹo: giữ ĐỠ (L) + ĐẤM (J) sát một tên lính → QUĂNG nó vào đám đông, ngã dây chuyền!', 3.2); }
  if (h) B.cmb = Math.min(100, (B.cmb || 0) + dt * (['attack'].includes(player.state) || ['attack'].includes(h.state) ? 5 : 2.2));
  if (!was && B.cmb >= 100) { banner('🤝 CHIÊU PHỐI HỢP SẴN SÀNG – đứng gần tướng, bấm U', 2); sfx('special'); }
}
const comboReady = () => battle && !battle.hub && (battle.cmb || 0) >= 100 && !!comboMate();
function comboFire() {
  const h = comboMate(); if (!h) return; battle.cmb = 0;
  const cx = (player.pos.x + h.pos.x) / 2, cz = (player.pos.z + h.pos.z) / 2, nm = COMBO_N[h.heroId] || 'Song Hùng Hợp Kích';
  banner(`🤝 PHONG & ${h.name.toUpperCase()}: ${nm.toUpperCase()}!`, 2); shake = .8; sfx('special'); player.inv = 1; h.inv = 1;
  player.startAttack('spin'); h.say('Cùng lên!', true); if (h.startAttack) h.startAttack(h.atks[0]);
  const hit = { dmg: 26, kb: 9, stun: 1.3, heavy: true, knock: true, unblock: true }, r = 4.8;
  for (const f of fighters.slice()) if (f.team === 1 && !f.dead && f.state !== 'down' && (f.pos.x - cx) ** 2 + (f.pos.z - cz) ** 2 < r * r) f.takeHit(f.boss ? { ...hit, dmg: 14, knock: false } : hit, player);
  const m = mkRingAt(cx, cz); m.material.color.set(0xffd23a); let t = 0; const g = () => { t += .05; m.scale.setScalar(1 + t * 1.5); m.material.opacity = .7 * (1 - t / .6); if (t < .6) setTimeout(g, 30); else scene.remove(m); }; g();
  morale(0, 8); morale(1, -6); hype(h);
}
function hype(h) { // tướng thắng: cả đội của tướng đó đánh mạnh hơn 25% trong 8 giây
  const sq = h.heroId; let n = 0;
  for (const f of fighters) if (f.team === 0 && !f.dead && (f === h || (sq && f.sq === sq))) { f.hypeT = 8; n++; if (f !== h && n < 4) popup(f.pos.clone().setY(2.2), 'HĂNG MÁU!', 'blk'); }
}
function endMini() { const m = battle && battle.mini; if (!m) return; m.a.duelWith = m.b.duelWith = null; battle.mini = null; dropRing('mini'); }
function stepDuels(dt) {
  const D = battle.duel;
  if (D) {
    for (const f of D.set) { const dx = f.pos.x - D.cx, dz = f.pos.z - D.cz, d = Math.hypot(dx, dz), m = D.r - .4; if (d > m) { f.pos.x = D.cx + dx / d * m; f.pos.z = D.cz + dz / d * m; } }
    if (D.cheat && (D.cheatT -= dt) <= 0) { // đàn em địch phạm luật, nhảy vào tay đôi
      D.cheat = false;
      const dc = (o) => Math.hypot(o.pos.x - D.cx, o.pos.z - D.cz);
      const m = fighters.filter((o) => o.team === 1 && !o.dead && !o.boss && !o.lt && !D.set.has(o) && o.state !== 'down').sort((a, b) => dc(a) - dc(b))[0];
      if (m) { D.set.add(m); popup(m.pos.clone().setY(2.4), 'CHƠI BẨN!', 'big'); m.say('Đại ca, em giúp!', true); fury(); }
    }
    if (D.full && player.hp <= 1 && gritUp()) { /* gượng dậy giữa vòng tay đôi */ } else if (D.full ? player.hp <= 1 : player.hp <= D.hp0 / 2) endDuel(false); // tay đôi trùm–trùm: hết máu mới thua
  }
  const m = battle.mini;
  if (m) {
    rings.mini.position.set((m.a.pos.x + m.b.pos.x) / 2, .05, (m.a.pos.z + m.b.pos.z) / 2);
    const aw = m.b.dead, bw = m.a.dead || m.a.state === 'down';
    if (aw || bw || (m.t += dt) > 18) { // tay đôi tướng: thắng thua kéo theo sĩ khí cả trận
      if (aw) { m.a.say('Còn đứa nào nữa không?', true); banner(`${m.a.name} HẠ ${m.b.name}! Quân ta hăng máu!`, 2); morale(1, -15); morale(0, 10); hype(m.a); }
      else if (bw) { m.b.say(pick(['Tướng của chúng mày chỉ có thế?', 'Đứa tiếp theo!', 'Nằm đó mà xem!']), true); banner(`${m.a.name} GỤC trước ${m.b.name}! Địch lên tinh thần`, 2); morale(0, -15); morale(1, 10); }
      endMini(); }
  } else if (!D && !battle.hub && (battle.miniT -= dt) <= 0) {
    battle.miniT = rand(6, 9);
    const b = pick(fighters.filter((f) => f.team === 1 && f.lt && !f.dead && f.state !== 'down' && !f.duelWith)); // phó tướng địch đi tìm tướng ta
    const a = b && fighters.filter((f) => f.team === 0 && f.hero && !f.isPlayer && !f.dead && f.state !== 'down' && !f.duelWith && f.pos.distanceTo(b.pos) < 14).sort((x, y) => x.pos.distanceTo(b.pos) - y.pos.distanceTo(b.pos))[0];
    if (a && Math.random() < .8) {
      battle.mini = { a, b, t: 0 }; a.duelWith = b; b.duelWith = a; setRing('mini', 2.4, 0xffdf3a);
      b.say(pick([`${a.name}! Ra đây tay đôi!`, `Nghe nói mày là tướng của ${heroName()}? Thử xem.`, `${a.name}, hôm nay tao đòi nợ.`]), true);
      setTimeout(() => { if (battle && battle.mini && battle.mini.a === a) a.say(BARK.duel, true); }, 900);
      banner(`⚔ ${b.name} thách ${a.name} tay đôi!`, 1.8); slowT = Math.max(slowT, .5);
    }
  }
  if ((battle.barkT -= dt) <= 0) { // thoại ngẫu nhiên giữa trận
    battle.barkT = rand(1.8, 3.2);
    const live = (fn) => pick(fighters.filter((f) => !f.dead && !f.isPlayer && f.team !== 2 && f.state !== 'down' && fn(f)));
    let f;
    if (D) { f = live((o) => !D.set.has(o)); if (f) f.say(f.team ? BARK.cheer1 : BARK.cheer0); }
    else if (battle.watcher && Math.random() < .35) battle.watcher.say(LONG_AMB.watch);
    else if (Math.random() < .5) { f = live((o) => o.team === 0 && o.hero); if (f) f.say(BARK.hero); }
    else { f = live((o) => o.team === 1 && !o.lt); if (f) f.say(f.boss ? BARK.boss : BARK.foe); }
  }
}
function enemyCap() { // phe địch đông tương xứng với quân mình, tổng cả sân không quá MAX_ON_FIELD
  const ours = fighters.filter((f) => f.team === 0 && !f.dead).length;
  const B = W.bounds, area = B && B.x1 != null ? (B.x1 - B.x0) * (B.z1 - B.z0) : 0; // giữ độ thoáng ~8 m²/người
  const c = battle.cls, ratio = c.fin ? 2 : c.out && !c.amb && !c.street ? 1 : c.chainSt != null || (CLASSES.includes(c) && !c.def && !c.inv && !c.gw) ? 1 : 1.1; // bản 111: trận lớp ngang quân (cộng 4 → địch nhỉnh hơn chút) // tuỳ trận: lớp nhỏ ta đông hơn, trường ngoài ngang, GDTX gấp đôi
  battle.maxAlive = Math.min(fieldCap() - ours, Math.round(4 + ours * ratio) + (battle.sw ? 4 : 0), area && W !== ARENA ? Math.max(8, Math.floor(area / CR().m2) - ours, Math.floor(area / CR().m2 * .5)) : 999); // chỗ chật: địch vẫn được nửa chỗ
}
function longPhase2() { // Long đuổi hết, chỉ còn tay đôi
  const bf = battle.bossF;
  endMini(); battle.duel = null; clearRings();
  for (const f of fighters.slice()) if (f !== bf && !f.isPlayer) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
  battle.phase = 2; battle.queue = 0; battle.reserve = 0; battle.heroRes = []; battle.ltRes = [];
  bf.armor = true; bf.pos.set(0, 0, -3); bf.set('idle'); bf.vel.set(0, 0, 0);
  player.pos.set(0, 0, 3); player.set('idle'); player.hp = Math.max(player.hp, Math.round(player.maxHp * .7)); player.rage = 100;
  shake = .6; banner('TAY ĐÔI!', 2);
}
function onDeath(f) {
  if (!battle || battle.over || mode !== 'battle') return;
  if (f.isPlayer) { if (!gritUp()) gritLose(); return; } // lì lợm: gục lần đầu thì gượng dậy
  if (f.team === 1 && battle.hub !== 'spar' && !battle.train) dropCoin(f);
  if (f.civ) { battle.over = true; banner(`${f.name} bị hạ!`, 2); setTimeout(() => finishBattle(false), 1300); return; }
  if (battle.duel && battle.duel.foe === f) endDuel(true);
  if (!f.isPlayer && f.team !== 2 && !f.civ) { morale(f.team, f.boss ? 0 : f.hero || f.lt ? -15 : -2.5); if (f.hero || f.lt || f.boss) slowT = .7; } // hạ người có tên: quay chậm
  if (f.team === 1) battle.stallT = 0; // vừa hạ được một tên
  if (f.team === 1 && (f.lt || f.boss) && f.lastBy && f.lastBy.hero && !f.lastBy.isPlayer && f.lastBy.team === 0 && !(battle.mini && battle.mini.b === f)) hype(f.lastBy);
  if (f.team === 1 && !f.boss && battle && battle.goal && battle.goal.k === 'line') battle.goal.kills++;
  if (f.team === 1 && f.lastBy && f.lastBy.sref) f.lastBy.kills = (f.lastBy.kills || 0) + 1; // đếm đàn em hạ địch
  if (f.team === 0 && f.hero && f.heroId && HEROES[f.heroId]) (battle.heroDown ||= []).push({ id: f.heroId, by: f.lastBy && f.lastBy.name ? f.lastBy.name : null });
  if (f.allyS && battle.allyRes && battle.allyRes[f.allyS] > 0 && !f.lt) { battle.allyRes[f.allyS]--; (battle.allySub ||= []).push({ s: f.allyS, t: 3 }); }
  else if (f.team === 0 && !battle.hub && !f.isPlayer && !f.allyS) (battle.subs ||= []).push({ k: f.hero ? 'h' : f.ltId ? 'l' : 's', t: (f.hero ? 2.5 : 3) * (zoneOwn('bike') ? .6 : 1) }); // dự bị chạy vào thay
  if (f.team === 0 && !battle.hub) { if (f.sold) { battle.sDown = (battle.sDown || 0) + 1; if (f.sref) (battle.downS ||= []).push(f.sref); } else if (f.ltId) (battle.ltDown ||= []).push(f.ltId); }
  if (f.team === 1 && f.boss) {
    battle.over = true; banner(`${f.name} chịu thua!`, 2); sfx('win');
    if (f.cmd) for (const o of fighters) if (o.team === 1 && !o.dead) backOff(o, 1); // mất chỉ huy: đàn em khựng lại
    const c = battle.cls;
    setTimeout(() => { if (mode === 'battle') { if (battle.tut) talk(STORY.tung, () => finishBattle(true)); else if (battle.first) talk(postL(c), () => finishBattle(true), c); else finishBattle(true); } }, 1800);
  }
}
function finishBattle(win) {
  if (mode !== 'battle') return;
  if (battle.hub) { finishHubFight(win); return; }
  if (win && battle.cls.fin && battle.cls.gst < 4) { gdxStageWin(); return; }
  if (win && battle.cls.fin && battle.cls.duelOnly && !battle.bowed && battle.bossF) { battle.bowed = 1; gdxEndCine(() => finishBattle(true)); return; }
  if (win && schStage(battle.cls) && battle.cls.step === 4 && !battle.bowed && battle.bossF) { battle.bowed = 1; bowCine(() => finishBattle(true)); return; }
  { const c = battle.cls; if (win && (c.chainSt != null || (c.out && !c.fin && !c.amb && !c.street && c.step && c.step < 4))) { chainWin(); return; } if (chainAcc) chainEnd(win); else if (win && save.chain && save.chain.k === c.id) save.chain = null; }
  mode = 'end'; setHud(null); clearRings(); battle.duel = battle.mini = null;
  { const c = battle.cls; if (c.fin) setTime(4); else passSlot(c.out && !c.amb && !c.street ? 2 : 1); } // trường ngoài: cả chuyến 2 buổi · GDTX: đánh tới tối
  const c = battle.cls, first = win && !battle.spar && (c === FINAL ? !save.final : !isWon(c)), rank0 = phongRank();
  if (first && !c.def && !c.inv && !c.out) snap(c === FINAL ? 'Thắng trận chung kết giữa sân' : c === LONG ? 'Hạ Long "Hắc Long"' : c.gw ? `Khối ${homeGr()} thắng khối ${c.gw}` : `Thu phục ${c.id} – ${c.boss}`);
  save.lastFight = { who: c === LONG ? 'Long' : c === FINAL ? 'Hắc Long Hội giữa sân' : c.def ? occName(save.lost[c.defId] || save.raid || { school: 'đám cướp lớp' }) : c.id, win };
  if (c.def) { finishDefense(win); return; }
  if (c.inv) { finishInvasion(win); return; }
  if (c.river) { finishRiver(win); return; }
  if (c.out) { finishOut(win); return; }
  if (first && battle.traitor) save.betray = 0;
  if (win) for (const id of save.team) if (HEROES[id]) addBond(id, false); // cùng thắng trận: +1 tim
  if (first) delete save.weak[c.id];
  if (win) save.wins++; else save.losses++;
  save.best = Math.max(save.best, bestCombo);
  $('endTitle').textContent = win ? (c === FINAL && first ? 'THẮNG TRẬN CHUNG KẾT!' : c === LONG && first ? 'THỐNG NHẤT HẮC LONG' : first ? 'THU PHỤC!' : 'THẮNG!') : 'THUA RỒI…';
  $('end').classList.toggle('finale', c === LONG && first);
  const gain = Math.round((win ? 60 + (c.grade - 10) * 20 : 20) * (1 + .1 * tl('10A')) * (postOf('qs') ? 1.15 : 1)), ups = [], lv0 = lvOf('phong');
  let gwT = '';
  if (first) { if (c === FINAL) save.final = 1; else if (c.gw) gwT = gwWin(c); else save.won.push(c.id); if (c === LONG) calStory('long'); if (c === FINAL) calStory('final'); }
  let meritT = first && !c.def && !c.gw && c !== LONG && c !== FINAL ? vasRebelWon(c) : '';
  if (!c.def) vasLose(win);
  if (win && (c === LONG || c === FINAL) && battle.allies) for (const f of battle.allies) { save.merit[f] = (save.merit[f] || 0) + 1; addRel(f, 10); }
  if (first && c === LONG) { const fs = Object.keys(save.merit).filter((f) => facAlive(f)); for (const f of fs) { save.vas[f] = 'merit'; delete save.pact[f]; }
    if (fs.length) meritT = `\n\n${fs.map((f) => FACS[f].name).join(', ')} góp công hạ Long nên thành CHƯ HẦU CÓ CÔNG: vẫn giữ lớp của mình, nộp cống ít hơn nhưng hay đòi quyền lợi — phật ý là dễ nổi loạn.`;
    const sub = vasMakeAll(); save.vasInit = 1; save.councilNext = save.day + 2;
    if (sub) meritT += `\n\n${sub} cúi đầu làm CHƯ HẦU: nộp cống mỗi ngày, nghe lệnh Phong. Vào CÁC PHE để đặt mức cống và giao việc; mỗi thứ 2 họp hội nghị trùm trường ở bàn đá cạnh căng tin.`; }
  for (const id of ['phong', ...save.team]) if (HEROES[id] && giveXp(id, id !== 'phong' && gbPerk(12) ? Math.round(gain * 1.2) : gain)) ups.push(`${HEROES[id].name} lên cấp ${lvOf(id)}!`);
  persist();
  let t;
  if (c === LONG && first) {
    const names = roster().map((id) => HEROES[id].name.replace(/ ".*"/, '')).join(', ');
    t = `Long "Hắc Long" cúi đầu. Từ hôm nay cả trường chung một phe — phe của Phong.\n\n` +
      `Phong cấp ${lvOf('phong')} · Thắng ${save.wins} trận, thua ${save.losses} · Combo cao nhất ${save.best}\n` +
      `Tướng (${roster().length}): ${names}\nLính: ${soldierPool()}\n\nLong đã gia nhập làm tướng. Bạn vẫn có thể dạo sân trường và đấu tập lại với mọi lớp.` + meritT;
  } else if (win) {
    t = first && c === FINAL ? 'Hắc Long Hội tan tác giữa sân, cả trường đứng xem. Cửa SÂN THƯỢNG đã mở — Long đang chờ.' : first && battle.traitor ? `Cường hối lỗi quay về! 11C lại theo phe bạn, cùng 4 lính và 2 phó tướng.` : first ? `Lớp ${c.id} (${c.name}) đã về phe bạn! ${c.boss} gia nhập làm tướng, cùng đội 2 lính (lớp nể Phong thì bạn bè tự xin theo thêm).` : `Đấu tập với ${c === LONG ? 'Long trên sân thượng' : c.id} xong.`;
    t += ` Combo cao nhất: ${bestCombo}.`;
    if (first && c.grade < 13 && gradeDone(c.grade)) t += c.grade === 12 ? ' Cả khối 12 đã về tay bạn!' : ` Cả khối ${c.grade} đã về tay bạn!`;
  } else t = c === FINAL ? 'Hắc Long Hội giữ được sân. Gom quân, lên cấp rồi tập hợp lại ở vòng đỏ!' : c === LONG ? 'Long đá bạn văng khỏi sân thượng. Lên cấp, gom quân rồi quay lại!' : `Bị ${c.id} đánh bật ra. Rút về sân trường, gom quân rồi quay lại!`;
  if (phongRank() < rank0) t += ` Phong leo lên hạng ${phongRank()} toàn trường!`;
  t += fameChange(battle.fameD + (win ? (first ? (c === LONG ? 100 : 30 + (c.grade - 10) * 10) : 5) + (battle.shame ? 0 : 5) : -10));
  if (first && c !== LONG && c !== FINAL && !c.gw) { save.loyal[c.id] = 60; t += commonFoe(c) + conquerFx(c); }
  t += gwT;
  if (win && battle.spar && gbIn(c.grade)) { save.gwHit = save.gwHit || {}; const k = gwHits(c.grade); save.gwHit[c.grade] = { y: save.year || 0, n: Math.min(3, k + 1) };
    t += k < 3 ? ` 🥊 Gây sự nhỏ thắng: khối ${c.grade} mất mặt, trận khối đấu khối sẽ ít quân hơn (${Math.min(3, k + 1)}/3). ${c.id} vẫn chưa theo phe – phải đánh cả khối.` : ` 🥊 Thắng, nhưng khối ${c.grade} đã yếu hết mức – giờ đánh cả khối thôi.`; }
  if (win && battle.gb) { const g = battle.gb; save.gb[g] = { id: c.id, y: save.year || 0, done: 1 }; updateDecor();
    t += ` 👑 HẠ TRÙM KHỐI ${g}! ${c.boss} về làm tướng, dãy nhà khối ${g} treo cờ phe mình: khối ${g} thôi gây sự, các lớp còn lại trong khối yếu đi (−25% quân, đầu gấu −15%), mỗi ngày nộp 1 lính, và ${{ 10: '+2 lính ra sân mỗi trận', 11: '+1 phó tướng ra sân đầu trận', 12: 'tướng nhận thêm 20% kinh nghiệm' }[g]}.${g === homeGr() ? ' Giờ đã sang được các khối khác.' : ''}`; }
  t += afterMain(win) + collectFund(win); t += raidTick(c.id); persist();
  $('endText').textContent = t + ` +${gain} kinh nghiệm cho Phong và các tướng.` + (ups.length ? ' ' + ups.join(' ') : '') + (lvOf('phong') > lv0 ? ' Phong có điểm kỹ năng mới – vào lớp 11D (góc trái dãy khối 11) để học.' : '');
  show('end', true);
}
$('endBtn').onclick = () => {
  if (ldRun && ldRun.next) { ldRun.next = 0; show('end', false); enterHub(); startHubFight('loidai', CLASSES.find((x) => x.id === ldRun.ids[ldRun.r]), LOIDAI_AT); return; }
  if (battle && battle.train && battle.train.guard) { show('end', false); enterHome(); return; }
  if (battle && battle.train && !battle.train.dojo) { show('end', false); enterBase(baseCls); return; }
  show('end', false); enterHub();
  if (save.raid) banner(`🔥 ${save.raid.id} đang bị ${occName(save.raid)} đánh – về giữ!`, 3); mode = 'hub'; setHud('hub');
  if (save.won.length && !save.seen.pname && mode === 'hub') { setTimeout(() => { if (mode === 'hub' && !save.seen.pname) pheNameBox(true); }, 300); }
  else if (save.left.length && !save.seen.afterLoss) { save.seen.afterLoss = 1; persist(); talk(STORY.afterLoss); }
  else if (finalOpen() && !isWon(LONG) && !save.seen.roof) { save.seen.roof = 1; persist(); talk(STORY.roof); }
  else if (gradeDone(11) && !save.seen.betray) { // vừa xong khối 11: Cường 11C phản bội (chỉ khi chưa đánh khối 12)
    save.seen.betray = 1; persist();
    const c8 = CLASSES.find((c) => c.id === '11C');
    if (!CLASSES.some((c) => c.grade === 12 && isWon(c))) talk(BETRAY.hub, () => {
      save.won = save.won.filter((id) => id !== '11C'); save.team = save.team.filter((id) => id !== '11C'); save.betray = 1; calStory('betray'); persist();
      rebuildHub(); banner('11C phản bội! Khối 12 khoá cho tới khi đánh lại 11C', 3);
    }, c8);
  }
};

function stepBattle(dt) {
  if (hubFight) hubB4Step(dt); // đánh trong căng tin/nhà đa năng: mái vẫn mờ
  shake = Math.max(0, shake - dt * 1.5);
  if (freeze > 0) { freeze -= dt; return; }
  { const V = battle.vduel; if (V && V.t > 0 && (V.t -= dt) <= 0 && !battle.over && !battle.duel && !battle.td && !V.f.dead && player.alive) { V.f.say('Tay đôi! Đứa nào xen vào tao đánh luôn!', true); startDuel(V.f); } }
  if (battle.flash && !battle.over) flashStep(dt);
  if (comboT > 0 && (comboT -= dt) <= 0) combo = 0;
  const inp = readInput();
  if (player.alive) controlPlayer(player, dt, inp);
  if (battle.bread && player.alive && player.hp < player.maxHp * .25) { battle.bread = false; save.items.bread--; player.hp = Math.min(player.maxHp, player.hp + Math.round(player.maxHp * .4)); popup(player.pos.clone().setY(2.6), 'BÁNH MÌ! +40% MÁU', 'big'); }
  const T = battle.train;
  if (T) { T.t -= dt; bag.hp = bag.maxHp; bag.pos.set(T.at ? T.at[0] : 0, 0, T.at ? T.at[1] : -3); bag.vel.set(0, 0, 0); if (!battle.over && (T.t <= 0 || T.pts >= T.need)) { battle.over = true; endTrain(T.pts >= T.need); } }
  if (battle.dodgeT !== undefined && !battle.over) { battle.dodgeT -= dt; $('bossName').textContent = `BÃO · trúng ${battle.dodgeHits}/5 · còn ${Math.ceil(Math.max(0, battle.dodgeT))} giây`;
    if (battle.dodgeHits > 5 || battle.dodgeT <= 0) { const ok = battle.dodgeHits <= 5; battle.over = true; banner(ok ? 'QUA BÀI!' : 'TRÚNG QUÁ NHIỀU!', 1.5); setTimeout(() => { if (mode === 'battle') finishBattle(ok); }, 1200); } }
  if (battle.tut) tutStep(dt);
  if (battle.cls && battle.cls.fin && battle.cls.duelOnly && battle.bossF && !battle.hoP2 && !battle.over && battle.bossF.hp < battle.bossF.maxHp * .66) { // Hổ "Sẹo" giai đoạn 2: rút gậy sắt
    const b = battle.bossF; battle.hoP2 = true; b.giveWeapon('gay', 99, true); b.st.atk *= 1.2; b.speed *= 1.12; b.hp = Math.min(b.maxHp, b.hp + b.maxHp * .08); shake = .8; sfx('heavy');
    banner(`${b.name.toUpperCase()} NỔI ĐIÊN – rút gậy sắt giắt sau lưng!`, 2.6); hoP2Cine(b);
    setTimeout(() => { if (battle && !battle.over && player.alive) player.say(save.gdx.bao ? 'Anh Bão nói đúng – hắn chưa bao giờ đánh sòng phẳng.' : 'Biết ngay mà.', true); }, 1600); }
  if (battle.cls && battle.cls.fin && battle.cls.duelOnly && battle.bossF && battle.hoP2 && !battle.hoP3 && !battle.over && battle.bossF.hp < battle.bossF.maxHp * .33) hoP3();
  for (const f of OUTW.fires || []) { f.scale.y = .8 + Math.random() * .5; f.scale.x = f.scale.z = .9 + Math.random() * .2; }
  if (battle.hub === 'bao4' && battle.bossF && !battle.baoP2 && battle.bossF.hp < battle.bossF.maxHp * .5 && !battle.over) { const b = battle.bossF; battle.baoP2 = true; b.armor = true; b.st.atk *= 1.3; b.speed *= 1.2; shake = .8; banner('BÃO NỔI GIÓ!', 2); b.say('Giờ mới thật sự bắt đầu!', true); }
  battle.callCd -= dt; battle.rushT -= dt;
  if (inp.call && player.alive && !battle.over && !battle.hub) cycleOrder();
  if (!battle.hub && !battle.over) { subStep(dt); allySubStep(dt); }
  if (battle.hub && battle.helpQ) helpStep(dt);
  const df = duelFoe();
  if (inp.duel) { if (df) startDuel(df); else if (!battle.hub && !battle.over) banner(battle.duels >= 2 ? 'Đã thách đủ 2 lần trận này' : 'Lại gần đầu gấu hoặc phó tướng để thách', 1.2); }
  $('duelHint').style.visibility = df ? 'visible' : 'hidden';
  for (const f of fighters) { f.buff = battle.furyT > 0 && f.team === 0 ? 1.2 : 1; if (f.hypeT > 0) { f.hypeT -= dt; f.buff *= 1.25; } } // hypeT: đội có tướng vừa thắng tay đôi
  if (player.ironT > 0) player.buff *= 1.2;
  battle.furyT -= dt;
  if (battle.moleT && !battle.over && (battle.moleT -= dt) <= 0) { battle.moleT = 0; moleTurn(); }
  for (const k of fighters) if (k.cmd && !k.dead) { // chỉ huy: lính trong vòng sáng mạnh hơn
    for (const f of fighters) if (f.team === k.team && f !== k && !f.hero && !f.isPlayer && !f.dead && f.pos.distanceTo(k.pos) < 5) f.buff *= 1.3;
    if (k.team === 1 && k.boss && !battle.over && !battle.duel && (battle.cmdT -= dt) <= 0) {
      battle.cmdT = 8; battle.rushT = 3; banner(`${k.name.split(' ')[0]}: "DỒN NÓ!"`, 1.2); popup(k.pos.clone().setY(2.6), 'DỒN NÓ!', 'big');
    }
  }
  assignTargets();
  if (battle.openT > 0) { // mở trận: hai phe dàn hàng hò hét, rồi cùng xung phong
    if (!battle.opened && battle.grand) { battle.opened = true; grandOpen(); }
    if (battle.grand) grandStep();
    if (!battle.opened) {
      battle.opened = true; banner('HAI PHE DÀN HÀNG…', 1.5);
      for (const t of [0, 1]) { const L = fighters.filter((f) => f.team === t && !f.isPlayer); for (let k = 0; k < 2 && L.length; k++) L.splice(Math.random() * L.length | 0, 1)[0].say(t ? BARK.open1 : BARK.open0, true); }
    }
    battle.openT -= dt;
    for (const f of fighters) if (!f.isPlayer && !f.dead && f.team !== 2 && ['idle', 'walk'].includes(f.state)) {
      if (f.state === 'walk') f.set('idle'); f.vel.multiplyScalar(Math.exp(-10 * dt)); if (f.target) f.turnToward(f.target.pos.clone().sub(f.pos), dt, 6);
    }
    if (battle.openT <= 0) { banner('XÔNG LÊN!!!', 1.4); shake = .45; sfx('heavy'); for (const f of fighters) f.chargeT = 1.6; }
  } else for (const f of fighters) if (!f.isPlayer && !f.dead && f.team !== 2 && !f.bag && !f.civ) { const DS = battle.duel || tdOn(); if (f.benched || (DS && !DS.set.has(f) && !f.climb)) cheer(f, dt); else controlAI(f, dt); }
  if (battle.mor && !battle.over && !battle.help && battle.mor[0] < 35) { // viện binh tới đúng lúc
    battle.help = true;
    const n = Math.min(4, fieldCap() - onField()), al = fighters.filter((f) => f.team === 0 && !f.hero && !f.isPlayer && !f.dead).length;
    for (let i = 0; i < n; i++) spawnSoldier(al + i, true);
    if (n) { fighters[fighters.length - 1].say(BARK.enter, true); banner('Anh em lớp bên cạnh tới tiếp viện!', 2); morale(0, 25); }
  }
  for (const f of fighters) f.update(dt);
  separate();
  stepShots(dt);
  stepDuels(dt); stepTd(dt);
  stepCoins(dt); stepCiv(dt); stepScatter(dt);
  const bf = battle.bossF;
  if (bf && !battle.over && !battle.duel && !battle.td && STYLE[battle.cls.style].swarm && battle.calls < 2 && bf.hp < bf.maxHp * (1 - (battle.calls + 1) / 3)) {
    battle.calls++;
    for (let i = 0; i < 5; i++) spawnMember();
    banner(`${bf.name} gọi thêm người!`, 1.6); shake = .3;
  }
  if (bf && battle.cls === LONG && battle.phase === 1 && !battle.over && bf.hp < bf.maxHp * .5 && player.alive) {
    battle.phase = 1.5; talk(LONG.mid, longPhase2, LONG);
    return;
  }
  for (const f of fighters.slice()) if (f.dead && !f.boss && !f.hero && !f.isPlayer && f.team !== 2) {
    f.gone += dt;
    if (f.gone > 1.5) f.g.visible = Math.floor(f.gone * 12) % 2 === 0;
    if (f.gone > 2.3) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
  }
  const alive = fighters.filter((f) => f.team === 1 && !f.dead).length;
  if (battle.hub === 'heir') heirStep(dt);
  if ((STU_KINDS.includes(battle.hub) || ['zone', 'press', 'mole', 'alley', 'bao2', 'favor', 'hire', 'lgfight', 'npress', 'heist', 'brawl', 'gprep', 'heir', 'homedef', 'sellout'].includes(battle.hub) || (battle.hub === 'sneak' && !battle.bossF)) && !battle.over && alive === 0) { /* bản 123: bị lộ khi đột nhập/cứu người – không trùm, đánh hết là thoát */ battle.over = true; sfx('win'); banner('XONG!', 1.5); setTimeout(() => { if (mode === 'battle') finishBattle(true); }, 1300); }
  if (battle.hub && !battle.over && alive === 0 && !battle.train && !['spar', 'dojo', 'tut', 'flash', 'gdx', 'long', 'quest'].includes(battle.hub)) { // bản 120: chốt an toàn – hết địch quá 8 giây mà trận chưa khép thì tính thắng, không kẹt
    if ((battle.emptyT = (battle.emptyT || 0) + dt) > 8) { battle.over = true; sfx('win'); banner('XONG!', 1.5); setTimeout(() => { if (mode === 'battle') finishBattle(true); }, 1300); }
  } else if (battle.hub) battle.emptyT = 0;
  if ((battle.hub === 'long' || battle.hub === 'quest') && !battle.over && alive === 0) { // phá vòng vây / xong nhiệm vụ
    const q = battle.hub === 'quest', lines = q ? QUEST[battle.questId].done : LONG_AMB.post, cl = q ? ALL.find((x) => x.id === battle.questId) : LONG;
    battle.over = true; sfx('win'); banner(q ? 'XONG VIỆC!' : 'PHÁ VÒNG VÂY!', 2);
    setTimeout(() => { if (mode === 'battle') talk(lines, () => finishBattle(true), cl); }, 1500);
  }
  if (!battle.over && battle.phase !== 2 && !battle.hub && !battle.duel) {
    enemyCap();
    if (battle.flankOn && !battle.flank && battle.q0 >= 8 && battle.queue <= battle.q0 * .6) { battle.flank = true; flank(); }
    midEvStep(dt); comboStep(dt); throwStep(dt); bossArmStep(dt);
    if (battle.hire && battle.hire.n < 2 && battle.queue <= battle.q0 * battle.hire.at[battle.hire.n] && !battle.over) hireWave();
    if (!battle.lt && battle.queue <= battle.q0 / 2) { // giữa trận: 2 phó tướng ra mặt
      battle.lt = true; spawnLt(battle.cls, 0); spawnLt(battle.cls, 1);
      banner(`2 phó tướng ${battle.cls === LONG || battle.cls === FINAL ? 'Hắc Long Hội' : battle.cls.id} xông ra!`, 1.8); shake = .3;
    }
    battle.stallT = battle.queue <= 0 && !battle.bossF ? (battle.stallT || 0) + dt : 0;
    const GL = battle.goal;
    gateStep(dt); cartStep(dt); if (battle.cls.river) riverStep(dt); if (battle.cls.fin) { lineStep(); capStep(dt); chaseStep(); genStep(dt); }
    if (schStage(battle.cls) && battle.cls.step < 4 && !battle.ev && battle.openT <= 0 && !(battle.gate && !battle.gate.down) && battle.queue <= battle.q0 * .6) schoolEv();
    if (GL && GL.k === 'gate' && GL.t > 0 && (GL.t -= dt) <= 0) { battle.queue += 12; battle.q0 += 12; morale(0, -15); banner('HẾT GIỜ! Quân tiếp viện kéo ra cổng!', 2.4); shake = .4; sfx('heavy'); }
    if (GL && GL.k === 'wave' && GL.sp >= GL.per && GL.i < GL.n && battle.queue > 0) { const al = fighters.filter((f) => f.team === 1 && !f.dead).length;
      if (al <= 2) { GL.pause += dt; if (GL.pause > 4) { GL.i++; GL.sp = 0; GL.pause = 0; banner(`ĐỢT ${GL.i}/${GL.n}!`, 2); shake = .3; sfx('heavy'); } } }
    if (battle.wave === 1) { battle.w1T += dt; if (battle.queue <= battle.q0 * .5 && (alive <= 2 || battle.w1T > 80)) invWave2(); }
    if (battle.fw) finWave(dt);
    const gup = !!battle.gate && !battle.gate.down, hold = (gup && alive >= fighters.filter((f) => f.team === 0 && !f.dead).length * .9) || (GL && GL.k === 'wave' && GL.sp >= GL.per && GL.i < GL.n), gk = gup || (GL && GL.k === 'stair' && GL.g.some((f) => !f.dead)) || (GL && GL.k === 'cap' && !GL.all);
    if (!battle.bossF && !gk && !battle.bossEarly && earlyBossOk() && battle.queue <= battle.q0 * .35) { // bản 116: đầu gấu ra sớm kèm cận vệ ★★, lúc trên sân vẫn còn lính
      battle.bossEarly = true; const c = battle.cls; spawnBoss(c, ...bp(0, -10)); battle.forceStar = 2; for (let i = 0; i < 7; i++) spawnMember(); battle.forceStar = 0;
      for (const f of fighters) if (f.team === 1 && f.fstar === 2 && !f.guardOf) { f.guardOf = battle.bossF; f.pos.set(battle.bossF.pos.x + rand(-2.5, 2.5), 0, battle.bossF.pos.z + rand(-2, 2)); }
      bossIntro(c); banner(`${c.boss.toUpperCase()} DẪN CẬN VỆ RA TRẬN!`, 2.2); }
    if (battle.queue > 0 && alive < battle.maxAlive && !hold && !(battle.rv && battle.rv.hold > 0) && !(battle.wave === 1 && battle.queue <= battle.q0 * .5)) { spawnMember(); battle.queue--; if (GL && GL.k === 'wave') GL.sp++; }
    else if (battle.queue <= 0 && !battle.bossF && !gk && (alive === 0 || (alive <= 3 && battle.stallT > 10))) {
      if (alive) { // chống kẹt: vài đàn em trốn mãi không hạ được thì cho bỏ chạy luôn
        for (const f of fighters.slice()) if (f.team === 1 && !f.dead) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
        popup(player.pos.clone().setY(2.6), 'ĐÀN EM BỎ CHẠY!', 'big');
      }
      const c = battle.cls;
      if (c.inv || c.tdEnd) invBossDuel(); // trường ngoài: hết quân thì trùm ra thách trùm trường
      else { spawnBoss(c, ...bp(0, -9.5)); for (let i = 0; i < 4; i++) spawnMember(); bossIntro(c); } // 4 vệ sĩ
    }
  }
  $('hpFill').style.width = Math.max(0, player.hp / player.maxHp * 100) + '%';
  $('rageFill').style.width = player.rage + '%';
  $('staFill').style.width = (player.stam / player.staMax * 100) + '%';
  $('weap').textContent = scaleTag() + (battle.hub ? '' : goalHud() + `📣 ${ORDERS[battle.order || 'charge'][0]} (Q đổi lệnh)` + ((battle.resQ || []).length || battle.heroRes.length || battle.ltRes.length ? ` · Dự bị ${(battle.resQ || []).length} lính · ${battle.ltRes.length} phó tướng · ${battle.heroRes.length} tướng – tự vào thay người gục` : '') + ((battle.wings || []).length ? ` · 🤝 ${battle.wings.length} cánh đồng minh chờ lệnh` : ''));
  show('mor', !!battle.mor);
  if (battle.mor) { $('mor0').style.width = battle.mor[0] + '%'; $('mor1').style.width = battle.mor[1] + '%'; }
  $('rageHint').style.visibility = player.rage >= 100 ? 'visible' : 'hidden';
  if (!battle.hub && battle.cmb) $('weap').textContent += (battle.cmb >= 100 ? ' · 🤝 PHỐI HỢP SẴN SÀNG (U, đứng gần tướng)' : ` · 🤝 Phối hợp ${Math.floor(battle.cmb)}%`);
  { const A = fighters.filter((f) => f.team === 0 && !f.dead && !f.isPlayer), h = A.filter((f) => f.hero).length, l = A.filter((f) => f.lt).length, so = A.length - h - l, hu = A.filter((f) => f.fallT > 0).length; const rv = (battle.reserve || 0) + (battle.ltRes || []).length + (battle.heroRes || []).length;
    $('allyCount').textContent = A.length || battle.reserve ? `QUÂN TA ${A.length + 1}: Phong${h ? ` · ${h} tướng` : ''}${l ? ` · ${l} phó tướng` : ''}${so ? ` · ${so} lính` : ''}${hu ? ` (${hu} đang lùi)` : ''}${rv ? ` · dự bị ${rv}` : ''}` : ''; }
  $('enemyCount').textContent = T ? `BAO CÁT ${T.pts}/${T.need} · ${Math.max(0, Math.ceil(T.t))}s` : battle.hub === 'spar' ? 'ĐẤU TẬP' : battle.phase === 2 ? 'TAY ĐÔI' : `ĐỊCH ${alive}${battle.bossF ? ` (có ${battle.cls === LONG ? 'trùm' : 'đầu gấu'})` : ''}${battle.queue > 0 ? ` +${battle.queue} dự bị` : ''}`; // bản 114: số đang trên sân + dự bị
  $('combo').innerHTML = combo >= 2 ? `${combo} HIT<small>COMBO!</small>` : '';
  if (battle.bossF) $('bossFill').style.width = Math.max(0, battle.bossF.hp / battle.bossF.maxHp * 100) + '%';
}

// --- Giữ lớp / giành lại lớp ---
// ---------- Trường ngoài kéo quân đánh THPT Hắc Long: trùm trường hiện tại huy động các phe ----------
const INV_FAME = 120, INV_AT = [0, 13.4], INV_W1 = ['CỔNG TRƯỜNG', 0, 19.5, 14, 7], INV_W2 = ['GIỮA SÂN', 0, 4, 14, 8];
let invRing = null;
const invToday = () => !!(save.inv.plan && save.inv.plan.day === save.day);
const invLeft = () => RIVALS.schools.filter(([n]) => (save.inv.beat[n] || 0) < 3);
function invTick() { // sau mỗi trận lớn: tin đồn hôm trước, hôm sau kéo tới cổng; bỏ mặc thì mất đồ ăn + tinh thần
  const I = save.inv, P = I.plan;
  if (P && save.day > P.day) { I.plan = null; I.next = save.day + 7 + Math.floor(Math.random() * 4); return invPenalty(P, true); }
  if (P || save.fame < INV_FAME) return '';
  if (I.next < 0) I.next = save.day + 1;
  if (save.day < I.next) return '';
  const S = invLeft(); if (!S.length) return '';
  const [school, col] = pick(S);
  I.plan = { school, col, style: pick(RIVALS.styles), day: save.day + 1 };
  return facNews(`TIN ĐỒN: ${school} đang gom quân, ngày ${save.day + 1} sẽ kéo tới cổng THPT Hắc Long!`);
}
function invPenalty(P, skip) {
  const n = save.items.milk + save.items.bread; save.items.milk = save.items.bread = 0;
  for (const c of CLASSES.filter(active)) addLoyal(c.id, -8);
  for (const f of vasList()) addVl(f, -8);
  return facNews(skip ? `${P.school} kéo tới cổng mà không ai ra giữ: đập phá nhà xe${n ? ', lấy sạch đồ ăn dự trữ' : ''}. Cả phe mất tinh thần (tình thân ↓).`
    : `${P.school} phá được cổng${n ? ', lấy sạch đồ ăn dự trữ' : ''}. Cả phe mất tinh thần (tình thân ↓).`) + (skip ? fameChange(-10) : '');
}
function invHub() { // vào sân hôm bị đánh: vòng đỏ trong cổng, quân trường ngoài đứng ngoài phố
  if (invRing) { HUB.group.remove(invRing); invRing.geometry.dispose(); invRing = null; }
  if (!invToday()) return;
  const P = save.inv.plan;
  invRing = new THREE.Mesh(new THREE.RingGeometry(2, 2.4, 36), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false }));
  invRing.rotation.x = -Math.PI / 2; invRing.position.set(INV_AT[0], .05, INV_AT[1]); HUB.group.add(invRing);
  for (let i = 0; i < 7; i++) new Fighter({ team: 2, st: MEMBER, x: -6 + i * 2, z: 24.6 + (i % 2) * .8, face: Math.PI, look: memberLook({ school: P.school, color: P.col }) });
  if (save.inv.seen !== save.day) { save.inv.seen = save.day; setTimeout(() => { if (mode === 'hub') banner(`⚠ ${P.school} KÉO QUÂN TỚI CỔNG! Ra vòng đỏ để giữ trường.`, 3.5); }, 600); }
}
function invCls(P) {
  return { id: P.school, name: 'Trường ngoài kéo quân', grade: 11 + Math.min(2, save.fame / 300), style: P.style, boss: `Trùm ${P.school.replace(/^(THPT|Trường nghề) /, '')}`,
    color: P.col, hair: 0x111111, tip: '', epi: 'KÉO QUÂN ĐÁNH THPT HẮC LONG', inv: true, school: P.school, place: INV_W1 };
}
const invBoss = () => isWon(LONG); // trùm trường hiện tại: Long, hoặc Phong khi đã hạ Long
function invFacs() {
  return Object.keys(FACS).filter((f) => facAlive(f) && (!invBoss() || pactOf(f, 'ally') || (vasOf(f) && vlOf(f) >= 20) || relOf(f) >= 15));
}
function invMenu() {
  const P = save.inv.plan, fs = invFacs(), names = fs.map((f) => FACS[f].name).join(', ') || 'không phe nào';
  menuOpen(`${P.school.toUpperCase()} KÉO QUÂN TỚI`, (invBoss() ? `Phong là trùm trường: gọi được ${names} (chư hầu trung thành ≥20, đồng minh, phe quan hệ tốt).`
    : `Long ra mặt giữ trường, gọi cả Hắc Long Hội và ${names}.`) + ` Đợt 1 giữ cổng, đợt 2 lùi về giữa sân hạ trùm của chúng. Thắng: danh tiếng, chiến lợi phẩm, cả trường đoàn kết. Bỏ mặc: mất đồ ăn và tinh thần.`,
    [['GIỮ TRƯỜNG!', invStart], ['Để sau', () => {}, true]]);
}
function invStart() {
  const P = save.inv.plan; if (!P) return;
  const go = () => openSelect({ cls: invCls(P), pos: new V3(INV_AT[0], 0, INV_AT[1]), out: new V3(0, 0, -1), face: 0 });
  if (invBoss()) { talk([['phong', `${P.school} dám vác mặt tới cổng à? Báo các phe: ai còn nhận là người THPT Hắc Long thì ra cổng!`]], go); return; }
  talk([['b', 'Phong. Trường ngoài đánh tới cổng thì trong trường không còn phe nào hết.'], ['b', 'Tao gọi cả Hắc Long Hội và mấy phe kia. Hôm nay đứng chung một hàng.'],
    ['phong', 'Hiếm khi tôi với anh đánh cùng một phía.'], ['b', 'Đừng quen. Đánh xong rồi tính tiếp.']], go, LONG);
}
function invMobilize() { // trùm trường hiện tại kéo các phe ra cổng
  const fs = invFacs().slice(0, 3);
  if (!invBoss()) { // Long + 3 tay chân Hắc Long đứng bên Phong
    const [x, z] = bp(5, 9.5), h = battle.longF = new Fighter({ ...heroOpts('HL'), slot: 4, x, z, face: 0 }); h.makeLabel('Long · HẮC LONG', '#c33');
    for (let k = 0; k < 3; k++) { const [mx, mz] = bp(5 + (k - 1) * 1.3, 11);
      new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab', 'b_kick'], cd: [1.2, 2.1], slot: 6 + k, face: 0, x: mx, z: mz, look: { ...memberLook(LONG)} }); }
  }
  fs.forEach((f, i) => facSquad(f, i - 1, invBoss() ? 'Trùm trường gọi' : 'Long gọi'));
  battle.allies = fs.slice();
  let ex = 0;
  if (battle.cls.inv) { // giữ trường: thù chung – hội chưa theo và lớp trung lập cũng ra cổng
    Object.keys(FACS).filter((f) => facAlive(f) && !fs.includes(f)).forEach((f, i) => { facSquad(f, fs.length - 1 + i, 'Thù chung:'); battle.allies.push(f); ex += 4; });
    CLASSES.filter((c) => NEUTRAL.includes(c.id) && !isWon(c) && !facOf(c.id)).forEach((c, i) => { const [x, z] = bp(-14 + i * 28, 9.5);
      const h = new Fighter({ ...heroOpts(c.id), slot: 3, x, z, face: Math.PI }); h.makeLabel(`${c.boss} · TRUNG LẬP`, '#ddd');
      for (let k = 0; k < 2; k++) { const [mx, mz] = bp(-14 + i * 28 + (k ? 1.3 : -1.3), 10.5); new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab'], cd: [1.3, 2.3], slot: 3 + k, face: Math.PI, x: mx, z: mz, look: memberLook(c) }); } ex += 3; });
    if (ex) setTimeout(() => { if (mode === 'battle' && battle) banner('🏫 CẢ TRƯỜNG RA CỔNG – thù trong gác lại, đánh giặc ngoài trước!', 2.6); }, 2800);
  }
  battle.queue += ex; battle.q0 += ex;
  const add = fs.length * 5 + (invBoss() ? 0 : 5); battle.queue += add; battle.q0 += add; // có thêm quân mình thì địch cũng đông hơn
  if (!invBoss()) banner(`Long gọi: Hắc Long Hội${fs.length ? ' + ' + fs.map((f) => FACS[f].short).join(', ') : ''} ra cổng!`, 2.4);
}
function invWave2() { // đợt 2: cổng vỡ, lùi về giữa sân
  battle.wave = 2; bPlace = INV_W2;
  if (W === HUB) HUB.bounds = { x0: -14, x1: 14, z0: -4, z1: 12 }; // map trận giữa sân: giữ nguyên bãi rộng
  [DOOR_IN[0], DOOR_IN[1]] = [0, -3];
  let i = 0;
  for (const f of fighters) if (!f.dead && f.team !== 2) {
    const [x, z] = f.team === 1 ? bp(rand(-9, 9), rand(-11, -8)) : bp(((i++ % 9) - 4) * 1.7, 8 + rand(-1, 2));
    f.pos.set(x, 0, z);
  }
  const extra = Math.round(battle.q0 * .2); battle.queue += extra; // chúng phá cổng, kéo thêm quân
  for (const i2 of [0, 1]) spawnLt(battle.cls, i2);
  morale(0, 15); shake = .45; sfx('heavy');
  banner(`ĐỢT 2 – CỔNG VỠ! ${battle.cls.id} tràn vào giữa sân. Lùi lại, giữ hàng, chờ trùm của chúng ra mặt!`, 3.2);
}
// --- Chiến dịch ra phố: 3 trường (cổng → sân → tay đôi trùm) rồi trận tranh ngôi với Cầu Sắt ---
const CAMP = [
  { s: 'THPT Bến Sông', col: 0x2a6a8a, style: 'dodge', boss: 'Lâm "Rắn"', g1: 'Vũ "Cửa Sông"', g2: 'Đạt "Sóng Dữ"', g3: 'Hưng "Thuyền Trưởng"', grade: 12.2 },
  { s: 'THPT Kỹ Thuật', col: 0x8a6a2a, style: 'kick', boss: 'Quân "Búa"', g1: 'Hòa "Cờ Lê"', g2: 'Tín "Ốc Vít"', g3: 'Sơn "Mỏ Hàn"', grade: 12.6 },
  { s: 'THPT Thiết Lĩnh', col: 0x5a5a5a, style: 'guard', boss: 'Nam "Lì"', g1: 'Bảo "Khiên"', g2: 'Cường "Tường Đá"', g3: 'Kiên "Đá Tảng"', grade: 13 },
  { s: 'Trường nghề Cầu Sắt', col: 0x6a2a6a, style: 'bat', boss: 'Thiết "Đầu Tàu"', g1: 'Tấn "Tà Vẹt"', g2: 'Lực "Đường Ray"', g3: 'Toàn "Bẻ Ghi"', grade: 13.3 },
];
// trùm cuối cả quận: băng Trung tâm GDTX – quân đông gấp đôi, cầm gậy, ném phấn, 4 tướng giỏi kéo tới từng đợt
const CAMP_FIN = { s: 'Trung tâm GDTX Quận', col: 0x4a4a2a, style: 'vet', boss: 'Hổ "Sẹo"', grade: 14,
  gens: [['Đen "Gậy Gộc"', 'bat'], ['Tùng "Ba Khúc"', 'fast'], ['Lộc "Ném Đá"', 'trick'], ['Khánh "Chó Điên"', 'grapple']] };
const FIN_TAUNT = ['GDTX không có luật!', 'Gậy đâu, phang!', 'Tụi mày đông thì tụi tao đông hơn!', 'Đứa nào ngã thì đạp luôn!', 'Lên! Đập hết!'];
// bản 112: chất riêng từng trường (cộng vào lính + phó tướng địch) và phó tướng có tên
const OUT_TR = { 'THPT Bến Sông': { dodge: .14, spd: 1.12 }, 'THPT Kỹ Thuật': { atk: 1.18 }, 'THPT Thiết Lĩnh': { hp: 1.25, block: .12 }, 'Trường nghề Cầu Sắt': { wpn: .35 }, 'Trung tâm GDTX Quận': { atk: 1.06 } };
const OUT_LT = { 'THPT Bến Sông': ['Tú "Lưới Cá"', 'Khải "Mái Chèo"', 'Phát "Cá Mập"', 'Lợi "Mỏ Neo"', 'Sang "Sóng Ngầm"'], 'THPT Kỹ Thuật': ['Định "Tua Vít"', 'Mạnh "Bánh Răng"', 'Hải "Cái Kìm"', 'Duy "Mũi Khoan"', 'Thắng "Đe Sắt"'],
  'THPT Thiết Lĩnh': ['Tâm "Bức Tường"', 'Phúc "Hòn Gạch"', 'Thành "Cột Đá"', 'Vĩnh "Khiên Sắt"', 'Trụ "Mỏ Đá"'], 'Trường nghề Cầu Sắt': ['Trí "Cờ Hiệu"', 'Nghĩa "Toa Xe"', 'Hậu "Còi Tàu"', 'Bình "Đinh Ray"', 'Lâm "Đèn Ga"'],
  'Trung tâm GDTX Quận': ['Sửu "Xích Sắt"', 'Tý "Gạch Ống"', 'Bò "Gậy Tre"', 'Dần "Ống Nước"', 'Thìn "Cơ Bi-a"', 'Mùi "Mũ Bảo Hiểm"'] };
const CAMP_T = ['Cái tên cả phố kiêng', 'Trùm phố huyện', 'Bá chủ ba trường', 'Minh chủ bốn trường'];
const OUT_AT = [7, 24.2];
const campDone = (S) => (save.camp[S.s] || 0) >= 4; // mỗi trường 4 bước: cổng → sân → nhà chính → tay đôi trùm
const gOf = (S, i) => [S.g1, S.g2, S.g3][i]; // 3 phó thủ lĩnh
const STEPN = ['', 'phá cổng', 'chiếm sân', 'chiếm nhà chính', 'tay đôi trùm'];
const AMB_D = 4; // phó thủ lĩnh bị đánh úp: nằm nhà 4 ngày
const ambOn = (S, i) => ((save.amb[S.s] || {})[i] ?? -1) >= save.day;
function campNext(S) { return (save.camp[S.s] || 0) + 1; } // bước tiếp (bỏ qua bước của phó thủ lĩnh đang nằm nhà)
const stepLbl = (S, st) => st >= 4 ? `Tay đôi trùm ${S.boss}` : `${STEPN[st][0].toUpperCase() + STEPN[st].slice(1)} (${gOf(S, st - 1)})`;
const campN = () => CAMP.filter(campDone).length;
const campOpen = () => isWon(LONG);
// trận cuối GDTX: 5 màn theo đường tiến công; xong mỗi màn một trường ở lại chặn, quân mình mỏng dần
const GDX_ST = [['ĐƯỜNG TÀU', 'cs', [0, 0, 23.5, 12]], ['GẦM CẦU – BÃI PHẾ LIỆU', 'gd', [0, -1.5, 23.8, 14.5]], ['SÂN TRUNG TÂM GDTX', '', [0, -1.5, 23.8, 14.5]], ['NHÀ CHÍNH – HÀNH LANG', 'hl', [0, -2, 6.3, 13.5]], ['SÂN THƯỢNG GDTX', 'roof', [0, -.6, 16, 11]]];
const GDX_STAY = ['Trường nghề Cầu Sắt', 'THPT Kỹ Thuật', 'THPT Bến Sông', 'THPT Thiết Lĩnh'];
const GDX_STL = [
  [[['b', 'Qua đường tàu là đất GDTX. Đứa nào bước qua – gãy chân.'], ['phong', 'Tụi tôi đi cả trăm người. Anh định đánh gãy bao nhiêu cái chân?']], [['b', '…Đường tàu để tụi mày qua. Nhưng gầm cầu còn Tùng.'], ['phong', 'Tôi tới đây.']]],
  [[['b', 'Bãi phế liệu này là nhà tao. Sau mỗi cái lốp, mỗi thùng phuy đều có người của tao.'], ['phong', 'Vậy lôi hết ra đây.']], [['b', 'Qua được bãi này… sân trung tâm còn Lộc.'], ['phong', 'Còn ai nữa cứ gọi hết ra.']]],
  [[['b', 'Sân trung tâm. Đứng xa tao ném, lại gần tao chạy. Mày làm gì được?'], ['phong', 'Đuổi.']], [['b', 'Khánh… đang chờ trong nhà chính. Nó điên lắm đấy.'], ['phong', 'Tôi cũng đang điên đây.']]],
  [[['b', 'Hành lang hẹp. Tụi mày đông mấy cũng phải đi từng đứa – từng đứa tao cắn.'], ['phong', 'Thì đi từng đứa.']], [['b', 'Lên… sân thượng đi. Anh Hổ chờ mày trên đó.'], ['phong', 'Biết rồi.']]]];
function finCls(st) {
  const S = CAMP_FIN, [where, theme, pl] = GDX_ST[st], last = st === 4, [gn, gs] = last ? [S.boss, S.style] : S.gens[st];
  const pre = last ? [['b', `Bốn tướng của tao nằm hết dưới kia à? …Được. Lên tới đây thì một chọi một.`], ['phong', 'Hôm đó anh đánh lúc tôi vắng mặt. Hôm nay tôi ở đây – cùng cả quận.'], ['b', `Trên này không có luật. Thua thì đừng trách.`]] : GDX_STL[st][0];
  const post = last ? [['b', '…Tao chưa thấy ai kéo được cả quận đứng chung một phe.'], ['phong', 'Vì tụi tôi đánh có luật. Từ nay vứt gậy đi, đừng bắt nạt học sinh nữa.']] : GDX_STL[st][1];
  return { id: S.s, school: S.s, name: `Màn ${st + 1}/5: ${where.toLowerCase()}`, grade: last ? S.grade : S.grade - .5, style: gs, boss: gn, color: S.col, hair: 0x111111,
    tip: last ? 'Một chọi một trên sân thượng, hết máu mới thua' : `Quân GDTX cầm gậy giữ ${where.toLowerCase()} – hạ hết thì ${gn.split(' ')[0]} ra mặt`, desc: '', epi: last ? 'TRÙM CUỐI CẢ QUẬN' : `TƯỚNG GDTX · ${where}`,
    out: true, outK: 'fin', step: 0, fin: true, gst: st, theme: last ? null : theme, roof: last, place: [where, ...pl], tdEnd: false, duelOnly: last, pre, post };
}
function outCls(k, step) {
  if (k === 'fin') return finCls(save.gdx.st || 0);
  const fin = k === 'fin', S = fin ? CAMP_FIN : CAMP[k];
  const P = fin ? ['SÂN TRUNG TÂM GDTX', 0, -1.5, 23.8, 14.5] : step === 1 ? [`CỔNG ${S.s.toUpperCase()}`, 0, 15, 24.5, 9.6] : step === 2 ? [`SÂN ${S.s.toUpperCase()}`, 0, -1.5, 24.5, 15.5] : step === 3 ? ['NHÀ CHÍNH', 0, -4.5, 19, 10] : ['TRƯỚC NHÀ CHÍNH', 0, -4, 10, 6];
  const away = !fin && step < 4 && ambOn(S, step - 1), boss = fin || step === 4 ? S.boss : away ? `Đàn anh ${S.s.replace(/^THPT /, '')}` : gOf(S, step - 1), B = boss.split(' ')[0];
  const pre = fin ? [['b', `Lại mò sang à? Tuần trước tụi mày nằm la liệt chưa đủ sao? Ở ${S.s} không có luật – gậy, phấn, đánh lén, thắng là được.`], ['phong', 'Hôm đó anh đánh lúc tôi vắng mặt. Hôm nay tôi ở đây – cùng cả quận.'], ['b', `Tướng của tao đâu? ${S.gens.map((g) => g[0].split(' ')[0]).join(', ')} – ra hết đây!`]]
    : step === 1 ? [['b', `Xô đổ được cổng ${S.s} thì sao? Cổng này tao giữ ba năm nay rồi.`], ['phong', 'Ba năm. Hôm nay là hết.']]
    : step === 2 ? [['b', `Qua được cổng thì sao? Sân này anh em tao đứng kín.`], ['phong', 'Đứng kín thì đánh lâu hơn chút thôi.']]
    : step === 3 ? [['b', `Sân mất thì mất. Nhà chính là chỗ của tao – muốn gặp ${S.boss} thì bước qua tao đã.`], ['phong', 'Tôi bước.']]
    : [['b', `Mày phá cổng, chiếm sân trường tao. Giờ một chọi một, không đứa nào xen vào.`], ['phong', 'Đúng ý tôi.']];
  const post = fin ? [['b', '…Tao chưa thấy ai kéo được cả quận đứng chung một phe.'], ['phong', 'Vì tụi tôi đánh có luật. Từ nay vứt gậy đi, đừng bắt nạt học sinh nữa.']]
    : step === 4 ? [['b', `Tao thua. ${S.s} không gây sự với Hắc Long nữa – có chuyện gì gọi, bọn tao sang.`], ['phong', 'Nhớ lời đấy.']]
    : [['b', `${B} chịu… nhưng ${step === 1 ? 'trong sân còn cả trường tao' : step === 2 ? `nhà chính còn ${S.g3}` : `${S.boss} còn chưa ra tay`}.`], ['phong', 'Tôi tới đây.']];
  return { id: S.s, school: S.s, name: fin ? 'Trận cuối: đánh sập GDTX' : ['', 'Phá cổng', 'Chiếm sân', 'Chiếm nhà chính', 'Tay đôi trùm trường'][step], grade: S.grade - (!fin && step < 4 ? .5 : 0), style: S.style, boss, color: S.col, hair: 0x111111,
    tip: fin ? 'Quân GDTX cầm gậy, ném phấn, kéo tới từng đợt kèm tướng giỏi – trùm ra cuối cùng' : step === 4 ? 'Một chọi một, hết máu mới thua' : 'Hạ hết đàn em thì kẻ cầm đầu ra mặt', desc: '', epi: fin ? 'BĂNG ĐẢNG TRÙM CUỐI CẢ QUẬN' : step === 4 ? `TRÙM ${S.s.toUpperCase()}` : ['', 'GIỮ CỔNG', 'GIỮ SÂN', 'GIỮ NHÀ CHÍNH'][step],
    out: true, outK: k, step: fin ? 0 : step, fin, place: P, ...(away ? { qMul: .65, bossMul: { hp: TUONG.hp * .6, atk: TUONG.atk * .8 }, away: gOf(S, step - 1) } : {}), tdEnd: fin, duelOnly: !fin && step === 4, pre, post };
}
function ambCls(k, i) { // Phong dẫn đội cận vệ đánh úp một phó thủ lĩnh ngoài đường
  const S = CAMP[k], g = gOf(S, i), B = g.split(' ')[0];
  return { id: S.s, school: S.s, name: 'Đánh úp', grade: S.grade - 1, style: S.style, boss: g, color: S.col, hair: 0x111111, tip: `Hạ đám đàn em đi cùng thì ${B} phải ra mặt`, desc: '', epi: `PHÓ THỦ LĨNH ${S.s.toUpperCase()}`,
    out: true, street: true, outK: k, step: 0, amb: i + 1, fin: false, place: [`ĐƯỜNG LIÊN TRƯỜNG`, clamp(ROADS[k].nook[0], -24, 24), 38 + SZ, 9.5, 5.2],
    pre: [['b', `Ơ… Phong? Mày chặn đường tao giữa phố à?`], ['phong', `Mày giữ ${STEPN[i + 1].replace(/^\S+ /, '')} cho ${S.boss}. Nằm nhà vài hôm đi.`]],
    post: [['b', `Được… tao về nằm. Nhưng ${S.boss} không để yên đâu.`], ['phong', 'Bảo hắn cứ chờ.']] };
}
const amityOf = (S) => save.amity[S.s] ?? 30;
// ---------- Biến cố GDTX: hạ đủ 4 trường được 1 tuần thì băng GDTX đánh úp cả quận lúc Phong đi vắng ----------
// save.gdx: { at: ngày hạ trường thứ 4, hit: đã bị đánh úp, rec: ngày đàn em hồi sức, sch: các trường đã tự tìm tới }
const GDX_W = 7, GDX_REC = 3, gdxW = () => save.gdxEarly ? 3 : GDX_W; // năm trước chưa dứt GDTX: năm nay chúng tới sớm
const allied = (S) => campDone(S);
const allyN = () => CAMP.filter(allied).length;
const finOpen = () => campN() >= CAMP.length && !!save.gdx.sch;
const finLbl = () => campN() < CAMP.length ? `hạ cả ${CAMP.length} trường trước đã (${campN()}/${CAMP.length})` : !save.gdx.hit ? 'nghe đồn băng đó đang để ý Hắc Long – chưa phải lúc' : `đàn em còn nằm y tế, phải hồi sức tới ngày ${save.gdx.rec}`;
const schCls = (S) => ({ id: S.s, school: S.s, boss: S.boss, color: S.col, style: S.style, hair: 0x111111 });
const GDX_CLS = () => ({ id: CAMP_FIN.s, school: CAMP_FIN.s, name: 'GDTX đánh úp', grade: 12.8, style: 'bat', color: CAMP_FIN.col, hair: 0x111111, boss: CAMP_FIN.gens[0][0], tip: '', fin: true, bossMul: { hp: 1.3, atk: 1 } });
function gdxTick() { // đếm ngày từ lúc hạ đủ 4 trường
  const G = save.gdx; if (save.campFin) return '';
  if (campN() >= CAMP.length && G.at == null && !(chOn() && save.ch < 5)) { G.at = save.day; return ''; } // năm có chương: GDTX chỉ tới khi vào chương 6
  if (G.at != null && !G.hit && save.day >= G.at + gdxW() - 2 && save.day < G.at + gdxW() && !G.hint) { G.hint = 1; return ' 📰 Ngoài phố đồn: bên kia đường tàu, băng GDTX đang tụ tập rất đông, hỏi han nhiều về Hắc Long…'; }
  return '';
}
const gdxDue = () => !save.campFin && save.gdx.at != null && !save.gdx.hit && save.day >= save.gdx.at + gdxW();
const gdxAllyDue = () => !save.campFin && save.gdx.hit && !save.gdx.sch && !save.gdx.scene && save.day >= save.gdx.rec;
function gdxStart() { // Phong đi vắng, GDTX tràn vào trường – đàn em thua áp đảo
  if (mode !== 'hub' || !gdxDue()) return;
  const G = save.gdx; calStory('gdx'); G.hit = 1; G.scene = 1; G.hit_d = save.day; G.rec = save.day + GDX_REC; G.hurt = 0; G.inj = [];
  for (const id in sqs()) for (const x of save.squads[id]) if (Math.random() < .75) { x.h = Math.max(x.h, GDX_REC); G.hurt++; }
  const hs = [...new Set([...pals(), ...ALL.filter(active).map((c) => c.id)])].filter((id) => HEROES[id]);
  const light = hs.filter((id) => id !== 'khoa').sort((a, b) => lvOf(b) - lvOf(a)).slice(0, 3); G.meet = light; G.injId = hs;
  for (const id of hs) { const lt = light.includes(id); (save.inj || (save.inj = {}))[id] = lt ? { sev: 'light', left: 2 } : { sev: 'heavy', left: GDX_REC }; if (!lt) G.inj.push(HEROES[id].name); }
  for (const c of ALL.filter(active)) addLoyal(c.id, -10);
  persist();
  const D = { boss: 'Đàn em (gọi điện)', color: 0x3cd65a };
  talk([['nar', `Sáng nay ${heroName()} theo bố về quê ăn giỗ, tắt chuông điện thoại…`], ['nar', 'Mở máy ra: 23 cuộc gọi nhỡ.'],
    ['b', `Anh ơi! GDTX… tụi nó kéo cả trăm đứa, cầm gậy tràn qua cổng! Anh em không đỡ nổi, nằm hết rồi!`], ['phong', 'Alo? Alo! …Tao về ngay!'], ['nar', 'Đầu dây bên kia chỉ còn tiếng tút tút.']],
    () => gdxCine(), D);
}
function gdxEnd(win, up) { // [title, t, danh tiếng]
  const G = save.gdx; up('phong', 30); snap('Trường tan hoang sau vụ GDTX');
  let t = win ? `Phong đuổi được đám cuối cùng, ${CAMP_FIN.gens[0][0]} bỏ chạy qua đường tàu. ` : `Một mình không cản nổi – đám GDTX cười cợt rút đi. `;
  t += `Nhìn quanh: bàn ghế lật nhào, kính vỡ, tường sơn chữ "GDTX". ${G.hurt} đàn em nằm la liệt, ${G.inj.length ? `${G.inj.slice(0, 5).join(', ')}${G.inj.length > 5 ? ` và ${G.inj.length - 5} tướng nữa` : ''} bị thương nặng` : 'các tướng bầm dập'}. Các lớp mất tinh thần (tình thân ↓).`;
  t += ` Đàn em kể: "${CAMP_FIN.boss} đứng ngoài cổng hô: từ nay cả quận là của GDTX." Nghe nói sáng nay cả ${CAMP.length} trường kia cũng bị đánh tan.`;
  t += ` Phải để anh em hồi sức ${GDX_REC} ngày (tới ngày ${G.rec}) rồi mới tính chuyện phản công.`;
  facNews(`Băng GDTX đánh úp THPT Hắc Long và cả ${CAMP.length} trường trong quận!`);
  return [win ? 'ĐUỔI ĐƯỢC TÀN QUÂN… NHƯNG TRƯỜNG TAN HOANG' : 'TRƯỜNG TAN HOANG…', t, -30];
}
// mỗi trường một việc trong trận cuối: [việc, lời trùm, thông báo trong trận]
const GDX_ROLE = {
  'THPT Bến Sông': ['chặn đường rút', 'Tụi tao rành bờ sông sau bãi phế liệu. Ngày đánh, tụi tao chặn đường rút – đứa nào chạy cũng không thoát.', '🛶 BẾN SÔNG ĐÃ CHẶN ĐƯỜNG RÚT – quân GDTX ít hơn'],
  'THPT Kỹ Thuật': ['phá bẫy', 'Bãi phế liệu đó toàn thùng phuy, lốp xe, dầu nhớt – bẫy cả đấy. Đêm trước tụi tao sang dọn sạch.', '🔧 KỸ THUẬT ĐÃ DỌN BẪY – sân GDTX trống trơn'],
  'THPT Thiết Lĩnh': ['đi đầu', 'Thiết Lĩnh đi đầu. Gậy thì đã sao – tụi tao đứng thành hàng khiên, chịu đòn đợt đầu cho.', '🛡 THIẾT LĨNH ĐI ĐẦU HÀNG KHIÊN – quân mình trâu hơn'],
  'Trường nghề Cầu Sắt': ['dẫn lối tắt', 'Tụi tao ở sát vách GDTX. Có lối qua gầm cầu tụi nó không canh. Đánh úp lúc tụi nó chưa kịp cầm gậy.', '🚂 CẦU SẮT DẪN LỐI TẮT – đợt đầu GDTX chưa kịp cầm gậy'] };
const gdxRole = (sn) => !!save.gdx.roles && save.gdx.roles.includes(sn) && campDone(CAMP.find((x) => x.s === sn) || {});
const GDX_GL = ['Em đi cùng đại ca.', 'Lần này phải trả đủ.', 'Gậy của tụi nó, em bẻ hết.', 'Đàn em em còn nằm viện. Em đánh thay phần tụi nó.', 'Gọi là có mặt.', 'Tụi nó chơi bẩn, mình chơi đẹp mà vẫn thắng.'];
function gdxBosses(k, done) { // trùm các trường (kèm 2 tướng mạnh nhất) lần lượt bước lên sân thượng, ủng hộ kế hoạch, nhận việc
  const Ss = CAMP.filter(allied); if (k === 0) save.gdx.roles = [];
  if (k >= Ss.length) { persist(); return done(); }
  const S = Ss[k], low = Ss.slice().sort((a, b) => amityOf(a) - amityOf(b))[0], hes = Ss.length > 1 && S === low, gs = [gOf(S, 2), gOf(S, 1)];
  const x0 = -7 + k * 4.6, mk = (nm, dx, sc, boss) => { const f = new Fighter({ team: 2, st: MEMBER, x: x0 + dx, z: -7, face: 0, look: boss ? { ...bossLook(schCls(S)), scale: 1.12 } : { ...memberLook(schCls(S)), scale: sc } }); f.makeLabel(nm, hex(S.col)); return f; };
  mk(`${S.boss} · ${S.s.replace(/^THPT /, '')}`, 0, 1.12, true); mk(gs[0], -1.3, 1.05); mk(gs[1], 1.3, 1.05); sfx('heavy');
  SPK.g1 = [gs[0], hex(S.col)]; SPK.g2 = [gs[1], hex(S.col)];
  const R = GDX_ROLE[S.s] || ['đánh cùng', 'Tụi tao đánh cùng.', ''];
  const L = [['nar', k ? `Thêm tiếng bước chân trên cầu thang. ${S.boss} của ${S.s}, theo sau là ${gs[0]} và ${gs[1]}.` : `Cửa sân thượng lại mở. ${S.boss} – trùm ${S.s} – bước lên, theo sau là hai tướng mạnh nhất: ${gs[0]} và ${gs[1]}.`]];
  if (hes) L.push(['b', `Ủng hộ? Mới đây mày còn đạp cổng ${S.s.replace(/^THPT /, '')}, giờ lại rủ tao đi đánh giúp?`], ['phong', 'Chuyện đó là của hai trường. Hôm nay là chuyện cả quận.'], ['b', '…Hừ. Được. Nhưng tao làm vì GDTX đánh đàn em tao, không phải vì mày.']);
  else L.push(['b', [`GDTX cũng đánh ${S.s.replace(/^THPT /, '')} sáng hôm đó. Kế hoạch của mày với anh Bão – tao theo.`, 'Nghe nói mày định phản công. Tính cả tụi tao vào.', `Cả ${S.s.replace(/^THPT /, '')} đang chờ một người dám đứng ra. Mày đứng thì tụi tao theo.`, 'Tụi tao không quen đứng sau ai. Nhưng lần này thì được.'][k % 4]]);
  L.push(['b', R[1]], ['g1', pick(GDX_GL)], ['g2', pick(GDX_GL.filter((x) => x !== L[L.length - 1][1]))], ['phong', `${S.s.replace(/^THPT /, '')} lo việc ${R[0]}. Cảm ơn anh.`]);
  talk(L, () => { save.gdx.roles.push(S.s); gdxBosses(k + 1, done); }, schCls(S));
}
const gdxMeetDue = () => !save.campFin && save.gdx.hit && !save.gdx.met && !save.gdx.scene && save.day >= (save.gdx.hit_d ?? save.day) + 1;
function gdxMeet() { // chiều hôm sau: vài tướng còn đi được lên sân thượng với Phong, cãi nhau; cuối buổi Bão bước lên
  if (mode !== 'hub' || !gdxMeetDue()) return;
  const G = save.gdx, M = (G.meet || []).filter((id) => HEROES[id]);
  while (M.length < 3) { const id = ['tung', ...ALL.filter(active).map((c) => c.id), 'khoa'].find((x) => HEROES[x] && !M.includes(x)); if (!id) break; M.push(id); }
  const [A, Bc, C] = M; mode = 'cine';
  cineCard(['<small>CHIỀU HÔM SAU</small>', 'Sân thượng.', 'Chỉ ' + (M.length + 1) + ' người còn tự leo được cầu thang.'], 2800, () => {
    setTime(2); setWorld(ROOF); clearFighters(); letterbox(true);
    player = new Fighter({ ...playerOpts(), x: 0, z: 3, face: Math.PI });
    M.forEach((id, i) => { const f = new Fighter({ ...heroOpts(id), team: 2, x: (i - 1) * 2.4, z: -.5, face: 0 }); f.makeLabel(`${HEROES[id].name} 🩹`, '#ffd0a0'); });
  }, () => {
    const L = [['nar', 'Gió chiều thổi lồng lộng. Băng trắng trên tay, trên đầu. Không ai nói gì một lúc lâu.']];
    if (A) L.push([A, 'Còn chờ gì nữa? Tối nay kéo sang đường tàu, đốt sạch cái bãi phế liệu đó!']);
    if (Bc) L.push([Bc, 'Đánh gì nữa… Tụi nó cầm gậy, đông gấp ba. Em… em nghĩ hay là thôi. Em không muốn nằm y tế lần nữa.']);
    if (C) L.push([C, `Hôm qua anh ${heroName()} đi đâu? Lúc anh em cần nhất thì anh không có mặt.`]);
    talk(L, () => menuOpen('PHONG NÓI GÌ?', 'Mọi người nhìn Phong chờ.', [
      ['🙇 Nhận lỗi: "Tao sai. Từ giờ không bao giờ để anh em lại một mình."', () => gdxMeetPick(0, M)],
      ['🔥 Hứa trả thù: "Không ai đánh anh em tao mà được yên. Nhưng đánh thì phải thắng – đợi đủ người."', () => gdxMeetPick(1, M)],
      ['🤝 Giữ bình tĩnh: "Ai muốn nghỉ thì nghỉ, không ai trách. Ai ở lại thì cùng tao hồi sức."', () => gdxMeetPick(2, M)]]), null);
  });
}
function gdxMeetPick(k, M) {
  const [A, Bc, C] = M, cid = (id) => id, R = [
    [[C, 'Ừ… câu đó em nhớ đấy.'], [A, 'Anh nói thế thì được.']],
    [[A, 'Thế mới là anh!'], [Bc, '…Đợi đủ người thì em đi.']],
    [[Bc, 'Cảm ơn anh… Em ở lại. Không bỏ anh em được.'], [C, 'Ừ. Bình tĩnh mới thắng được bọn chơi bẩn.']]][k].filter((x) => x[0]);
  const eff = [[C, 10], [A, 4], [Bc, 2]], ef2 = [[A, 10], [C, 3], [Bc, -3]], ef3 = [[Bc, 10], [C, 4], [A, -3]];
  for (const [id, d] of [eff, ef2, ef3][k]) if (id) addLoyal(cid(id), d);
  const met = save.bao && save.bao.met, BL = [['nar', 'Cửa sân thượng kẹt một tiếng. Một người cao lớn bước lên, tay đút túi áo khoác.'],
    ...(met ? [['b', 'Nghe tin rồi. Cả phố biết.']] : [['b', 'Mày là Phong? Tao là Bão. Mười năm trước sân thượng này là của tao.']]),
    ['b', `Hổ "Sẹo"… Năm lớp 12, hắn dẫn cả chục thằng cầm gậy phục tao trong hẻm sau trường. Tao nằm viện ba tháng, rồi bỏ học.`],
    ['b', 'Tao chờ mười năm để có ai đủ sức đánh lại hắn. Nghe kỹ đây.'],
    ['b', `GDTX chỉ đông lúc đầu. Tướng của nó mà gục thì đàn em tan. ${CAMP_FIN.gens[0][0]} to xác nhưng chậm. ${CAMP_FIN.gens[1][0]} nhanh nhưng mỏng. ${CAMP_FIN.gens[2][0]} chỉ biết ném từ xa – áp sát là xong. ${CAMP_FIN.gens[3][0]} điên nhưng không biết đỡ.`],
    ['b', 'Sau bãi phế liệu có lối tắt qua đường tàu, tụi nó không canh. Ngày phản công… tao đi cùng.'], ['phong', 'Cảm ơn anh.'], ['b', 'Đừng cảm ơn. Thắng đi.']];
  setTimeout(() => { if (W === ROOF) { const bf = new Fighter({ team: 2, st: MEMBER, x: 3.6, z: -2.6, face: -.6, look: { ...bossLook(BAO), scale: 1.16 } }); bf.makeLabel(BAO.boss, '#9fe0ff'); } }, 200 + R.length * 50);
  talk([...R, ...BL], () => {
    save.gdx.met = 1; save.gdx.bao = 1; persist(); clearInterval(gdxMoan);
    gdxBosses(0, () => cineCard(['<small>KẾ HOẠCH PHỤC THÙ</small>', `Bão và ${allyN()} trường cùng đánh. Mỗi trường một việc.`], 2400, () => { letterbox(false); hubReturn = null; setTime(3); enterHub(); mode = 'hub'; setHud('hub'); }, () => banner('Hồi sức cho anh em – rồi phản công.', 3)));
  }, BAO);
}
function gdxAllies() { // hồi sức xong: quân 4 trường đứng kín phố trước cổng, các trùm báo đã sẵn sàng, Phong hô xuất quân
  if (mode !== 'hub' || !gdxAllyDue()) return;
  const Ss = CAMP.filter(allied); mode = 'cine';
  cineCard(['<small>NGÀY THỨ BA</small>', 'Sáng sớm. Trước cổng THPT Hắc Long.', 'Phố đông nghịt người.'], 2600, () => {
    setTime(0); hubReturn = { pos: new V3(0, 0, 19.8), face: 0 }; enterHub(); save.gdx.scene = 2; mode = 'cine'; letterbox(true);
    for (const f of fighters.slice()) if (!f.isPlayer) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
    Ss.forEach((S, k) => { const x0 = Ss.length > 1 ? -15 + k * 30 / (Ss.length - 1) : 0, c = schCls(S);
      for (let i = 0; i < 15; i++) new Fighter({ team: 2, st: MEMBER, x: x0 + (i % 3 - 1) * 1.3, z: 24.4 + Math.floor(i / 3) * 1.15, face: Math.PI, look: memberLook(c) });
      const b = new Fighter({ team: 2, st: MEMBER, x: x0, z: 22.6, face: Math.PI, look: { ...bossLook(c), scale: 1.12 } }); b.makeLabel(`${S.boss} · ${S.s.replace(/^THPT /, '')}`, hex(S.col));
      for (const d of [-1.3, 1.3]) { const g = new Fighter({ team: 2, st: MEMBER, x: x0 + d, z: 23.2, face: Math.PI, look: { ...memberLook(c), scale: 1.05 } }); g.makeLabel(gOf(S, d < 0 ? 2 : 1), hex(S.col)); } });
    if (save.gdx.bao) { const f = new Fighter({ team: 2, st: MEMBER, x: 4, z: 20.6, face: Math.PI, look: { ...bossLook(BAO), scale: 1.16 } }); f.makeLabel(BAO.boss, '#9fe0ff'); }
  }, () => {
    const next = (k) => { if (k >= Ss.length) return talk([['nar', `${heroName()} bước ra giữa cổng. Hàng trăm người im lặng chờ.`], ['phong', 'Hôm qua tụi nó đánh lúc mình không có mặt. Hôm nay mình đến tận nơi.'], ['phong', `${Ss.length + 1} trường – một lòng. XUẤT QUÂN!`]], () => {
        save.gdx.sch = 1; save.gdx.scene = 0; persist(); snap('Năm trường xuất quân'); facNews(`Liên minh ${Ss.length + 1} trường kéo quân sang GDTX!`);
        letterbox(false); shake = .6; sfx('heavy'); banner('XUẤT QUÂN!!!', 2.2); mode = 'hub'; setHud('hub');
        const R = ROADS.find((r) => r.k === 'fin'); setTimeout(() => campGo('fin', new V3(R.x, 0, R.z), new V3(R.out[0], 0, R.out[1])), 1200); });
      const S = Ss[k], R = GDX_ROLE[S.s]; talk([['b', R ? `${S.s.replace(/^THPT /, '')} sẵn sàng. Việc ${R[0]} – xong rồi.` : 'Sẵn sàng.']], () => next(k + 1), schCls(S)); };
    next(0);
  });
}
// ---------- Chuyển cảnh: màn đen → Phong về tới cổng, cả trường nằm la liệt, GDTX đã đi; ra chỗ Kính nghe kể ----------
let gdxK = null, gdxMoan = null, gdxH = [];
const GDX_HL = ['Em đứng hàng đầu… đỡ được ba gậy, cây thứ tư thì không.', 'Tụi nó ném phấn vào mắt trước rồi mới đánh. Hèn thật.', 'Khánh "Chó Điên"… nó đạp cả người đã nằm.', 'Em xin lỗi anh… em không giữ được lớp.', 'Đừng lo cho em. Lo cho mấy đứa lớp 10 kìa, tụi nó còn nhỏ.', 'Hổ "Sẹo" không thèm ra tay. Hắn đứng ngoài cổng cười.', 'Bao giờ đánh lại, gọi em. Gãy tay vẫn đi.', 'Lúc đó mà có anh ở đây…'];
function cineEls() {
  if (!document.getElementById('cine')) {
    const st = document.createElement('style');
    st.textContent = '#cine{position:fixed;inset:0;background:#000;z-index:60;opacity:0;pointer-events:none;transition:opacity 1.3s;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#eee;font:700 clamp(18px,3vw,30px)/1.5 system-ui,sans-serif;text-align:center;letter-spacing:1px}#cine.on{opacity:1}#cine p{margin:0;opacity:0;transition:opacity 1.1s}#cine p.on{opacity:1}#cine small{font-size:.55em;color:#999;letter-spacing:3px}'
      + '.lbox{position:fixed;left:0;right:0;height:0;background:#000;z-index:55;pointer-events:none;transition:height .9s}.lbox.t{top:0}.lbox.b{bottom:0}.lbox.on{height:11vh}';
    document.head.appendChild(st);
    const c = document.createElement('div'); c.id = 'cine'; document.body.appendChild(c);
    for (const k of ['t', 'b']) { const d = document.createElement('div'); d.className = 'lbox ' + k; document.body.appendChild(d); }
  }
  return document.getElementById('cine');
}
const letterbox = (on) => { cineEls(); for (const d of document.querySelectorAll('.lbox')) d.classList.toggle('on', on); };
function cineCard(lines, hold, mid, done) { // màn đen + chữ hiện dần; mid() chạy lúc tối hẳn; done() khi sáng lại
  const c = cineEls(); c.innerHTML = lines.map((l, i) => `<p>${l}</p>`).join(''); c.classList.add('on');
  [...c.children].forEach((p, i) => setTimeout(() => p.classList.add('on'), 900 + i * 900));
  setTimeout(() => { if (mid) mid(); }, 1400);
  setTimeout(() => { c.classList.remove('on'); setTimeout(() => { c.innerHTML = ''; if (done) done(); }, 1300); }, 1400 + hold);
}
let cs = null; // cảnh phim đang chạy: { k: 'run' | 'glide' | 'carry', t, cam? }
function mkBike(G, col) { // xe máy GDTX: thân, bánh, người lái cầm gậy
  const g = new THREE.Group(); G.add(g);
  box(1.7, .45, .45, col, 0, .55, 0, g); box(.5, .5, .5, 0x222222, .75, .3, 0, g); box(.5, .5, .5, 0x222222, -.75, .3, 0, g); box(.15, .5, .7, 0x888888, .7, .95, 0, g);
  box(.5, .8, .45, 0x5a5a3a, -.1, 1.25, 0, g); box(.4, .4, .4, 0xd8a070, -.1, 1.85, 0, g); box(.12, .12, 1.3, 0x6a4a2a, -.3, 1.4, .3, g);
  return g;
}
function gdxCine() { // màn đen "MỘT TIẾNG SAU" → Phong chạy từ phố về, xe GDTX rú ga đi ngược chiều → tới cổng camera lướt qua sân
  cineCard(['<small>MỘT TIẾNG SAU</small>', 'Đầu ngõ chợ, cách trường hai trăm mét.'], 2600, () => {
    save.gdx.scene = 1; setTime(1); persist(); hubReturn = { pos: new V3(0, 0, 36.5), face: Math.PI }; enterHub(); mode = 'hub'; setHud('hub'); letterbox(true);
    const G = new THREE.Group(); HUB.group.add(G);
    cs = { k: 'run', t: 0, G, bikes: [0, 1, 2, 3, 4].map((i) => ({ m: mkBike(G, [0x3a3a3a, 0x6a1a1a, 0x2a2a5a][i % 3]), x: -34 - i * 5.5, z: 24.4 + (i % 2) * 3.8 })) };
    for (const b of cs.bikes) b.m.position.set(b.x, 0, b.z);
  }, () => { banner('Tiếng xe máy rú ga phía trước…', 2.2); });
}
function csInput() { // đầu vào giả cho cảnh phim
  const r = readInput(); for (const k in r) if (typeof r[k] === 'boolean') r[k] = false;
  r.mx = 0; r.mz = 0;
  if (cs.k === 'run' && cs.t > 1.2 && !cs.stop) r.mz = -1;
  if (cs.k === 'carry' && cs.walk) { const dx = cs.to[0] - player.pos.x, dz = cs.to[1] - player.pos.z, d = Math.hypot(dx, dz) || 1; r.mx = dx / d * .55; r.mz = dz / d * .55; }
  return r;
}
function csStep(dt) {
  cs.t += dt;
  if (cs.k === 'run') {
    for (const b of cs.bikes) { if (cs.t > 1.6) b.x += dt * 21; b.m.position.set(b.x, 0, b.z); b.m.rotation.z = Math.sin(cs.t * 30) * .03; }
    if (!cs.honk && cs.t > 2.6) { cs.honk = 1; sfx('heavy'); popup(new V3(-6, 2.4, 24.4), 'BRỪMMM!', 'big'); popup(new V3(4, 2.4, 28.2), 'HAHAHA!', 'big'); banner('Đoàn xe GDTX rú ga lướt qua, cười hô hố, gậy vác trên vai…', 2.8); }
    if (player.pos.z < 31.4 && cs.t < 4.2 && !cs.wait) { cs.stop = 1; cs.wait = 1; player.say('…!', true); setTimeout(() => { if (cs) cs.stop = 0; }, 1300); } // khựng lại nhìn đoàn xe
    if (player.pos.z <= 19.6) { HUB.group.remove(cs.G); cs = { k: 'glide', t: 0, cam: player.pos.clone(), path: [[0, 19], [-9, 11], [-4, 2], [9, -2], [8, 8], [1.5, 6]] };
      banner('Không còn ai đứng.', 2.4); }
  } else if (cs.k === 'glide') { // camera lướt chậm qua sân đầy người nằm rồi dừng ở Kính
    const P = cs.path, T = 7.5, u = Math.min(1, cs.t / T) * (P.length - 1), k = Math.min(P.length - 2, Math.floor(u)), f = u - k;
    cs.cam.set(P[k][0] + (P[k + 1][0] - P[k][0]) * f, 0, P[k][1] + (P[k + 1][1] - P[k][1]) * f);
    if (!cs.b1 && cs.t > 2.8) { cs.b1 = 1; banner('Bàn ghế lật nhào. Chữ "GDTX" sơn đỏ khắp sân.', 2.6); }
    if (!cs.b2 && cs.t > 5.6) { cs.b2 = 1; banner('…Kính?', 2); }
    if (cs.t > T + 1.2) { cs = null; banner('Kính nằm giữa sân – lại gần hỏi chuyện', 3); }
  } else if (cs.k === 'carry') {
    if (cs.walk && (Math.hypot(cs.to[0] - player.pos.x, cs.to[1] - player.pos.z) < .8 || cs.t > 6)) { cs.walk = 0; cs.end = cs.t; }
    if (cs.end && cs.t > cs.end + .4 && !cs.fade) { cs.fade = 1;
      cineCard(['Phòng y tế chật kín.', `Cô y tá lắc đầu: "Cả trường này… ai làm ra nông nỗi này?"`], 2600, () => { cs = null; save.gdx.scene = 0; gdxK = null; gdxH = []; setTime(2); enterHub(); mode = 'hub'; setHud('hub'); }, gdxAfter); }
  }
}
function csPost() { // Kính trên lưng Phong
  if (cs && cs.k === 'carry' && gdxK) { const a = player.face || 0; gdxK.pos.set(player.pos.x - Math.sin(a) * .35, 1.05, player.pos.z - Math.cos(a) * .35); gdxK.face = a + Math.PI / 2; }
}
function gdxScene() { // dọn sạch người đứng, rải học sinh nằm khắp trường, Kính nằm giữa sân
  for (const f of fighters.slice()) if (!f.isPlayer) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
  alumMeet = nemMeet = null; streetLts = [];
  for (const [cx, cz, n, rx, rz] of [[0, 3, 26, 13.5, 8.5], [0, 16.5, 7, 4.5, 2], [-15, -4, 5, 3, 5], [15, -4, 5, 3, 5], [0, -7, 5, 8, 1.6]]) gdxBodies(cx, cz, n, rx, rz);
  gdxK = lieDown(1.5, 4.5, heroLook('khoa'), 'Khoa Kính 🤕');
  gdxH = []; const ids = (save.gdx.injId || []).filter((id) => id !== 'khoa' && HEROES[id]).slice(0, 8);
  ids.forEach((id, i) => { const a = i / ids.length * Math.PI * 2 + .4, f = lieDown(1.5 + Math.cos(a) * rand(4, 9), 4 + Math.sin(a) * rand(3, 6), heroLook(id), `${HEROES[id].name} 🤕`); gdxH.push({ f, id, line: GDX_HL[i % GDX_HL.length] }); });
  clearInterval(gdxMoan); gdxMoan = setInterval(() => { if (!save.gdx.scene) return clearInterval(gdxMoan); const L = fighters.filter((f) => f.lie && f !== gdxK); if (L.length && mode === 'hub') pick(L).say(pick(GDX_MOAN), true); }, 2400);
}
function gdxTell() { // Kính kể lại → hồi tưởng (người chơi điều khiển Kính giữ cổng)
  if (!gdxK || cs || gdxTold) return; gdxTold = true; const G = CAMP_FIN.gens;
  talk([['nar', 'Kính nằm nghiêng cạnh bồn cây, một bên kính vỡ nát, áo đồng phục rách toạc.'], ['phong', 'Kính! Mày sao rồi? Nhìn tao này!'],
    ['khoa', `Anh ${heroName()}… về rồi à. Tụi nó… đi lâu rồi.`],
    ['khoa', `Khoảng mười giờ. Tiếng xe máy rú ngoài phố, rồi cả trăm đứa GDTX tràn tới cổng. ${G[0][0]} dẫn đầu, đứa nào cũng cầm gậy…`],
    ['khoa', 'Anh em mình ra chặn cổng…']], () => cineCard(['<small>HỒI TƯỞNG</small>', 'Mười giờ sáng.', 'Cổng trường THPT Hắc Long.'], 2600, () => {
      setTime(0); gdxK = null; gdxH = []; clearInterval(gdxMoan); letterbox(false); startHubFight('flash', null, new V3(0, 0, 17));
    }), { boss: '', color: 0xffffff });
}
function flashStep(dt) { // quân GDTX tràn qua cổng không dứt; quá lâu thì một gậy từ sau lưng
  const F = battle.flash; F.t += dt; F.sp -= dt;
  const alive = fighters.filter((f) => f.team === 1 && !f.dead).length, m = STYLE.bat.mem;
  if (F.sp <= 0 && alive < 12) { F.sp = .5;
    new Fighter({ team: 1, x: rand(-7, 7), z: rand(24.5, 26), st: scaleSt(MEMBER, gradeMul(13.5)), atks: m.atks, cd: [.8, 1.5], weapon: Math.random() < .7 ? 'gay' : null, forceW: 1, chalk: Math.random() < .2, look: memberLook(GDX_CLS()) }); F.n++; }
  for (const h of F.hs) if (!h.down && (h.f.dead || h.f.hp <= 0)) { h.down = 1; banner(`${HEROES[h.id].name} GỤC!`, 1.8); popup(h.f.pos.clone().setY(2.4), 'GỤC!', 'big'); }
  for (const [at, gi] of [[9, 0], [17, 1], [26, 3]]) if (F.t > at && !(F.gs ||= {})[gi]) { F.gs[gi] = 1; const [name, st] = CAMP_FIN.gens[gi], S = STYLE[st], g = gradeMul(14) * 1.3;
    const o = { team: 1, lt: true, name: `${name} · tướng GDTX`, x: gi === 1 ? -5 : gi === 3 ? 5 : 0, z: 25.5, st: { ...S.base, hp: S.base.hp * 5 * g, atk: S.base.atk * 1.4 * g, def: S.base.def * g }, cd: [.7, 1.1], look: { ...bossLook({ school: CAMP_FIN.s, color: CAMP_FIN.col, style: st, hair: 0x111111 }), scale: 1.1 }, weapon: 'gay', weaponDur: 99, forceW: 1 };
    for (const k of SKILL_KEYS) if (k !== 'cmd' && k !== 'weapon') o[k] = S[k];
    const f = new Fighter(o); f.say(['Hắc Long đây à? Dọn!', 'Đứa nào là tướng? Đập tướng trước!', 'Nằm xuống hết!'][gi % 3], true); banner(`${name.toUpperCase()} BƯỚC QUA CỔNG!`, 2.4); shake = .4; }
  if (F.t > 30) for (const h of F.hs) if (!h.f.dead && h.f.hp > 0 && Math.random() < dt * .25) { h.f.hp = 0; h.f.set('down'); popup(h.f.pos.clone().setY(2.4), 'BỐP!', 'big'); } // tướng nào cũng gục
  if (!F.k1 && F.t > 22) { F.k1 = 1; banner('Quân GDTX vẫn tràn vào… không đếm xuể!', 2.4); }
  if (!F.end && F.t > 42 && player.alive && player.state !== 'down') { F.end = 1; // gậy từ sau lưng
    popup(player.pos.clone().setY(2.4), 'BỐP!', 'big'); shake = .7; sfx('heavy'); banner('Một gậy từ phía sau…', 2); player.hp = 0; player.set('down'); }
}
function flashEnd() { // hồi tưởng xong → hiện tại, Kính kể nốt → Phong cõng Kính lên y tế
  mode = 'cine'; sepia(false); const G = CAMP_FIN.gens, B = { boss: CAMP_FIN.boss, color: CAMP_FIN.col };
  cineCard(['<small>HIỆN TẠI</small>'], 1400, () => { setTime(1); hubReturn = { pos: new V3(1.5, 0, 6.4), face: Math.PI }; enterHub(); mode = 'cine'; setHud(null); show('prompt', false); letterbox(true); }, () => { // giữ 'cine' tới lúc thoại: không cho bấm J nói lại với Kính
    mode = 'hub';
    talk([['khoa', `…Em gục ở cổng. Lúc tỉnh lại thì ${G[1][0]} với ${G[3][0]} đang đánh vòng ra sau, đánh cả đứa đã nằm xuống. Không có luật gì hết.`],
      ['khoa', `Xong hết rồi ${CAMP_FIN.boss} mới thong thả bước vào. Hắn đứng đúng chỗ này, nói to cho cả trường nghe:`],
      ['b', `"Bảo thằng ${heroName()}: từ hôm nay cả quận là của GDTX. Bốn trường kia sáng nay cũng nằm y như tụi mày."`],
      ['khoa', 'Em xin lỗi anh… không giữ được trường.'], ['phong', 'Không phải lỗi của mày. Lên lưng tao, đi y tế.'],
      ['nar', `${heroName()} cõng Kính lên lưng, bước qua từng người nằm dưới đất.`]], () => {
        const K = gdxK; if (!K) return gdxAfter(); K.makeLabel('', '#fff'); cs = { k: 'carry', t: 0, walk: 1, to: [0, 17.6] }; // cõng về phía cổng, đi được một đoạn là chuyển cảnh sang phòng y tế
        banner('…Món nợ này, tao đòi.', 3);
      }, B);
  });
}
const sepia = (on) => { renderer.domElement.style.filter = on ? 'sepia(.85) contrast(1.08) brightness(.92)' : ''; };
function gdxAfter() {
  const G = save.gdx; G.scene = 0; gdxK = null; gdxH = []; cs = null; gdxTold = false; clearInterval(gdxMoan); letterbox(false); sepia(false);
  snap('Trường tan hoang sau vụ GDTX'); facNews(`Băng GDTX đánh úp THPT Hắc Long và cả ${CAMP.length} trường trong quận!`);
  const t = `${G.hurt} đàn em nằm y tế ${GDX_REC} ngày, tướng nào cũng bị thương${G.inj.length ? ` – nặng nhất: ${G.inj.slice(0, 5).join(', ')}${G.inj.length > 5 ? ` và ${G.inj.length - 5} người nữa` : ''}` : ''}. Các lớp mất tinh thần (tình thân ↓).` + fameChange(-30)
    + ` Phải để anh em hồi sức tới ngày ${G.rec} rồi mới tính chuyện phản công.`;
  persist(); menuOpen('TRƯỜNG TAN HOANG…', t, [['ĐỨNG DẬY', () => { banner('Lo cho anh em đã. Rồi tính sổ với GDTX.', 2.6); }]]);
}
function lieDown(x, z, look, lbl) { // học sinh bị đánh nằm la liệt dưới đất
  const f = new Fighter({ team: 2, st: MEMBER, x, z, face: rand(0, 6.28), look }); f.lie = 1; f.set('down');
  if (lbl) f.makeLabel(lbl, '#ff9a8a'); return f;
}
const GDX_MOAN = ['Ui da…', 'Anh Phong… tụi nó đông quá…', 'Gậy… tụi nó cầm gậy…', 'Đau quá…', 'Em xin lỗi anh…'];
function gdxBodies(cx, cz, n, rx, rz) { // rải đàn em nằm la liệt quanh sân
  const L = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rand(-.3, .3), r = rand(.45, 1);
    L.push(lieDown(cx + Math.cos(a) * rx * r, cz + Math.sin(a) * rz * r, Math.random() < .7 ? factionLook() : memberLook(pick(CLASSES)), i % 9 === 0 ? '🤕 đàn em' : '')); }
  return L;
}
let gdxG = null;
function gdxWreck(noBodies) { // cảnh trường tan hoang: tới khi thắng trận cuối
  const on = !!save.gdx.hit && !save.campFin;
  if (!gdxG && on) { gdxG = new THREE.Group(); HUB.group.add(gdxG);
    const tag = (x, z, ry, w = 3.2) => { const m = plane(w, w * .32, textTex('GDTX', '#4a4a2a', '#e8e020', 120, 30), x, .03, z, gdxG); m.rotation.x = -Math.PI / 2; m.rotation.z = ry; };
    for (const [x, z, r] of [[-6, 4, .3], [5, -2, -.5], [1, 9, .1], [-9, -4, -.2], [8, 7, .6]]) tag(x, z, r);
    for (const [x, z, r] of [[-4, 0, .9], [3.5, 5, -1.2], [-8, 8, .4], [9, 1, 2], [-2, -6, -.7], [6, -6, 1.4]]) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(0, r, 1.35); gdxG.add(g); box(1.1, .08, .7, 0x9a7a4a, 0, .4, 0, g); box(.08, .8, .08, 0x555555, .5, 0, .3, g); } // bàn ghế lật
    for (let i = 0; i < 26; i++) box(rand(.1, .3), .03, rand(.1, .25), 0xbfe0f0, rand(-11, 11), .02, rand(-8, 12), gdxG); // kính vỡ
    for (let i = 0; i < 8; i++) { const m = box(.9, .06, .1, 0x6a4a2a, rand(-10, 10), .03, rand(-7, 11), gdxG); m.rotation.y = rand(0, 3); } // gậy gãy
  }
  if (gdxG) gdxG.visible = on;
  if (save.gdx.scene === 2) save.gdx.scene = 0; // cảnh tập hợp bị ngắt giữa chừng (tải lại trang)
  if (on && save.gdx.scene === 1 && !noBodies) return gdxScene();
  if (on && !save.gdx.sch && !noBodies) { const B = gdxBodies(0, 3, save.day === save.gdx.hit_d ? 18 : 9, 12, 8); if (B[0]) B[0].say(pick(GDX_MOAN), true); }
}
const allyTroops = (S) => { const a = amityOf(S); return [Math.min(8, 4 + Math.floor(a / 25)), a >= 60 ? 2 : 1]; }; // [đàn em, phó tướng]
function allyMember(S, x, z, slot) {
  const f = new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab', 'b_kick'], cd: [1.2, 2.1], slot, face: Math.PI, x, z, look: memberLook({ school: S.s, color: S.col, style: S.style }) });
  f.allyS = S.s; return f;
}
function outAllies(max) { // trường đồng minh: trùm + phó tướng + đàn em theo tình thân; đàn em gục thì dự bị của trường đó tự vào thay
  battle.allyRes = {}; battle.allyIn = [];
  CAMP.filter(allied).filter((S) => battle.cls.id !== S.s && !(battle.cls.fin && GDX_STAY.indexOf(S.s) >= 0 && GDX_STAY.indexOf(S.s) < battle.cls.gst)).sort((a, b) => amityOf(b) - amityOf(a)).slice(0, battle.cls.fin ? 4 : max || 2).forEach((S, i) => {
    const c = { school: S.s, color: S.col, style: S.style }, sx = [-6, 6, -12, 12][i], [x, z] = bp(sx, 9.5), [m, l] = allyTroops(S);
    battle.allyIn.push(S.s);
    const h = new Fighter({ team: 0, lt: true, name: S.boss, slot: 10 + i, x, z, face: Math.PI, st: ltStats(STYLE[S.style].base, soldierStats()), atks: ['b_jab', 'b_kick'], cd: [.9, 1.5], look: { ...bossLook(c), scale: 1.05 } });
    h.makeLabel(`${S.boss} · ${S.s.replace(/^THPT /, '')}`, hex(S.col));
    for (let k = 0; k < (battle.cls.fin ? 2 : l); k++) { const [lx, lz] = bp(sx + (k ? 2.4 : -2.4), 10); const f = new Fighter({ team: 0, lt: true, name: battle.cls.fin ? gOf(S, 2 - k) : `Phó tướng ${S.s.replace(/^THPT /, '')}`, slot: 40 + i * 2 + k, x: lx, z: lz, face: Math.PI, st: ltStats(STYLE[S.style].base, soldierStats()), atks: ['b_jab', 'b_kick'], cd: [1, 1.7], look: { ...memberLook(c), scale: 1.04 } }); f.allyS = S.s; }
    const on = Math.min(4, m); battle.allyRes[S.s] = m - on;
    for (let k = 0; k < on; k++) { const [mx, mz] = bp(sx + (k - 1.5) * 1.2, 11); allyMember(S, mx, mz, 18 + i * 4 + k); }
  });
}
function allySubStep(dt) { // dự bị trường đồng minh chạy vào thay
  const Q = battle.allySub; if (!Q || !Q.length || battle.duel) return;
  for (const e of Q) e.t -= dt;
  const e = Q.find((x) => x.t <= 0); if (!e || onField() >= fieldCap()) return;
  Q.splice(Q.indexOf(e), 1); const S = CAMP.find((x) => x.s === e.s); if (!S) return;
  const f = allyMember(S, DOOR_IN[0] + rand(-.8, .8), DOOR_IN[1] + rand(-.8, .8), 30); f.say('Bên này!', true);
}
const amityUp = (win) => { let t = ''; if (win && battle.allyIn && battle.allyIn.length) { for (const s of battle.allyIn) save.amity[s] = Math.min(100, (save.amity[s] ?? 30) + 8); t = ` Tình thân với ${battle.allyIn.join(', ')} +8.`; } return t; };
function campMenu() {
  const items = CAMP.map((S, k) => { const d = save.camp[S.s] || 0;
    return d >= 4 ? [`✔ ${S.s} – đồng minh · thân tình ${amityOf(S)} (${allyTroops(S)[0]} đàn em, ${allyTroops(S)[1]} phó tướng)`, () => campMenu(), true] : [`${S.s} · bước ${campNext(S)}/4: ${stepLbl(S, campNext(S))}${campNext(S) > d + 1 ? ' (đã đánh úp, bỏ qua bước trước)' : ''}`, () => campGo(k)]; });
  if (CAMP.some((S) => !campDone(S))) items.push(['🗡 ĐÁNH ÚP PHÓ THỦ LĨNH NGOÀI ĐƯỜNG', () => ambMenu()]);
  if (save.campFin) items.push([`👑 Băng ${CAMP_FIN.s} đã tan`, () => campMenu(), true]);
  else items.push(finOpen() ? [`⚔ TRẬN CUỐI – PHẢN CÔNG ${CAMP_FIN.s} (${CAMP_FIN.boss}) cùng liên minh ${allyN()} trường`, () => campGo('fin')] : [`🔒 Trận cuối với ${CAMP_FIN.s}: ${finLbl()}`, () => campMenu(), true]);
  items.push(['THÔI', () => {}, true]);
  menuOpen('RA PHỐ – CHINH PHẠT CẢ QUẬN', `Hắc Long đã về một mối. Giờ Phong dẫn quân sang trường khác: mỗi trường có 1 trùm + 3 phó thủ lĩnh, đánh liền 4 màn – phá cổng, chiếm sân, chiếm nhà chính (mỗi màn một phó thủ lĩnh giữ), rồi tay đôi trùm. Hết mỗi màn, tướng mệt nhất ở lại giữ cửa chặn tiếp viện, Phong dẫn số còn lại đi tiếp (cả chuyến tốn 1 buổi; thua thì lần sau đánh tiếp từ màn đó). Đánh úp trước phó thủ lĩnh ngoài đường thì màn của hắn vắng hắn, ít quân hơn (${AMB_D} ngày). Chỉ quân trường mình (Long và các phe) đi chinh phục. Hạ trường nào thì trường đó thôi kéo quân sang, và giúp Phong giữ trường, đánh nhau ngoài phố, cứu tướng bị đánh úp, cùng trận cuối GDTX – càng đánh cùng nhiều càng thân, mang càng đông quân (tối đa 8 đàn em + 2 phó tướng, có dự bị tự vào thay). Hạ đủ 3 trường thì kẻ đứng sau tất cả ở ${CAMP_FIN.s} ra mặt. Danh hiệu: ${titleOf()}.`, items);
}
function ambMenu() { // đánh úp phó thủ lĩnh: Phong tự đi (đánh thật) hoặc điều 1–2 tướng (tự đánh, 1 buổi)
  const items = [];
  CAMP.forEach((S, k) => { if (campDone(S)) return; const d = save.camp[S.s] || 0;
    for (let i = d; i < 3; i++) items.push(ambOn(S, i) ? [`✓ ${gOf(S, i)} (${S.s.replace(/^THPT /, '')}) đang nằm nhà`, () => ambMenu(), true] : [`${gOf(S, i)} · ${S.s.replace(/^THPT /, '')} · giữ bước ${STEPN[i + 1]}`, () => ambPick(k, i)]); });
  items.push(['THÔI', () => campMenu(), true]);
  menuOpen('ĐÁNH ÚP NGOÀI ĐƯỜNG', `Chặn phó thủ lĩnh trường khác lúc hắn đi một mình với vài đàn em. Thắng thì hắn nằm nhà ${AMB_D} ngày – đánh trường đó lúc ấy thì màn hắn giữ vắng hắn, ít quân hơn. Coi chừng: các trường kia cũng rình đánh úp tướng của Phong.`, items);
}
const ambCan = () => [...pals().map((id) => ({ id })), ...ALL.filter(active)].filter((c) => HEROES[c.id] && heroFit(c.id) && (save.busy || {})[c.id] !== save.day && sqs()[c.id] && sqs()[c.id].filter((x) => x.h <= 0).length >= 3 && loyalOf(c.id) >= 20).map((c) => c.id);
function ambOdds(ids, S) { let p = .1 - (S.grade - 12) * .1;
  for (const id of ids) { const L = sqs()[id].filter((x) => x.h <= 0); p += .025 * lvOf(id) + .01 * L.length + .06 * (L.reduce((a, x) => a + sqStar(x), 0) / L.length); }
  return clamp(p, .15, .92); }
function ambPick(k, i, L) {
  const S = CAMP[k], g = gOf(S, i), can = ambCan().sort((a, b) => lvOf(b) - lvOf(a)), two = can.slice(0, 2);
  const items = [[`PHONG TỰ ĐI (đội cận vệ ${sqFollow('phong').length} lính, đánh thật)`, () => { const R = ROADS.find((r) => r.k === k); openSelect({ cls: ambCls(k, i), pos: new V3(R.nook[0], 0, R.nook[1]), out: new V3(R.out[0], 0, R.out[1]), face: 0 }); }]];
  for (const id of can.slice(0, 5)) items.push([`Điều ${HEROES[id].name} + đội ${id} (cấp ${lvOf(id)}) · cơ hội ~${Math.round(ambOdds([id], S) * 100)}%`, () => ambSend([id], k, i)]);
  if (two.length === 2) items.push([`Điều 2 tướng: ${two.map((id) => HEROES[id].name).join(' + ')} · cơ hội ~${Math.round(ambOdds(two, S) * 100)}%`, () => ambSend(two, k, i)]);
  if (!can.length) items.push(['(Chưa tướng nào đủ 3 lính khoẻ)', () => ambPick(k, i), true]);
  items.push(['THÔI', () => ambMenu(), true]);
  menuOpen(`ĐÁNH ÚP ${g}`, `${g} – phó thủ lĩnh ${S.s}, giữ bước ${STEPN[i + 1]}. Điều tướng đi thì tốn 1 buổi (mỗi tướng 1 lần/ngày), tướng tự đánh: thắng thì tướng và lính thêm kinh nghiệm, thua thì vài lính nằm y tế 2 ngày.`, items);
}
function ambSend(ids, k, i) {
  const S = CAMP[k], g = gOf(S, i), nm = ids.map((id) => HEROES[id].name).join(' và ');
  for (const id of ids) (save.busy || (save.busy = {}))[id] = save.day; // mỗi tướng đi đánh úp 1 lần/ngày
  let msg;
  if (Math.random() < ambOdds(ids, S)) { (save.amb[S.s] || (save.amb[S.s] = {}))[i] = save.day + AMB_D;
    for (const id of ids) { giveXp(id, 40); addLoyal(id, 3); for (const x of sqs()[id]) if (x.h <= 0) x.x++; }
    save.foeG[S.s] = save.day + 7; msg = `⚔ ${nm} đánh úp ${g} thành công! Hắn nằm nhà ${AMB_D} ngày. (${S.s} ôm thù, coi chừng bị đánh úp lại)`; }
  else { let h = 0; for (const id of ids) { giveXp(id, 15); for (const x of sqs()[id].filter((x) => x.h <= 0).sort(() => Math.random() - .5).slice(0, 1 + (Math.random() < .5 ? 1 : 0))) { x.h = 2; h++; } }
    let it = ''; for (const id of ids) it += Math.random() < .3 ? injure(id, 'light') : '';
    msg = `⚔ ${nm} đánh úp ${g} nhưng hụt – ${h} lính nằm y tế 2 ngày.${it}`; }
  useSlot(msg);
}
function rivalAmb(force) { // các trường chưa hàng cũng rình đánh úp tướng của Phong
  const Ss = CAMP.filter((S) => !campDone(S)), angry = Ss.filter((S) => (save.foeG || {})[S.s] >= save.day); // trường bị Phong hạ gần đây ôm thù, rình đánh úp nhiều hơn
  if (!campOpen() || save.campFin || (!force && Math.random() > (angry.length ? .35 : .2))) return '';
  const can = ambCan(); if (!Ss.length || !can.length) return '';
  const S = angry.length && Math.random() < .7 ? pick(angry) : pick(Ss), d = save.camp[S.s] || 0, free = [0, 1, 2].filter((i) => i >= d && !ambOn(S, i)); if (!free.length) return '';
  const i = pick(free), g = gOf(S, i), id = pick(can), nm = HEROES[id].name, L = sqs()[id].filter((x) => x.h <= 0);
  let p = clamp(.35 + .03 * lvOf(id) + .08 * (L.reduce((a, x) => a + sqStar(x), 0) / L.length) - (S.grade - 12) * .1, .2, .85), help = '', hid = null;
  const grd = (x) => (ALL.find((c) => c.id === x) || {}).grade, mates = can.filter((x) => x !== id && grd(x) === grd(id)); // tướng/lính cùng khối, chung dãy nhà: ở gần nhất
  const AS = CAMP.filter((x) => allied(x) && x !== S);
  if (AS.length && Math.random() < .4) { const A = AS.sort((a, b) => amityOf(b) - amityOf(a))[0]; p = Math.min(.95, p + .2); save.amity[A.s] = Math.min(100, amityOf(A) + 3); help = ` ${A.boss} dẫn đàn em ${A.s} chạy tới cứu (tình thân ${A.s.replace(/^THPT /, '')} +3).`; }
  else if (mates.length && Math.random() < .55) { hid = pick(mates); p = Math.min(.95, p + .15 + .01 * lvOf(hid)); help = ` ${HEROES[hid].name} (${hid}) đi ngang chạy vào giúp.`; }
  else { const sq = ALL.filter((c) => active(c) && c.id !== id && grd(c.id) === grd(id) && sqs()[c.id] && sqs()[c.id].some((x) => x.h <= 0)); if (sq.length && Math.random() < .6) { const c = pick(sq); p = Math.min(.92, p + .1); help = ` Lính ${c.id} gần đó xông vào đỡ.`; } }
  if (Math.random() < p) { (save.amb[S.s] || (save.amb[S.s] = {}))[i] = save.day + AMB_D; giveXp(id, 30); if (hid) { giveXp(hid, 20); addLoyal(hid, 2); addLoyal(id, 2); } return ` 🗡 ${g} (${S.s}) đánh úp ${nm} ngoài đường.${help} Bị đánh trả, ${g} nằm nhà ${AMB_D} ngày!`; }
  const h = L.sort(() => Math.random() - .5).slice(0, help ? 1 : 2); for (const x of h) x.h = 2; addLoyal(id, -3);
  const it = injure(id, help ? 'light' : 'heavy', S.s, g);
  return ` 🗡 ${g} (${S.s}) đánh úp ${nm} ngoài đường${angry.includes(S) ? ' để trả thù' : ''}.${help} Vẫn thua: ${h.length} lính ${id} nằm y tế 2 ngày.${it}`;
}
// ---------- Năm học: 20 tuần, các mốc, cuối năm lên lớp ----------
const MILES = [[0, 'Khai giảng', 'kg'], [37, '20/11 – Ngày Nhà giáo', 'ng'], [63, 'Hội khoẻ Phù Đổng (7 ngày)', 'hk'], [77, 'Học kỳ 2', 'hk2'], [91, 'Nghỉ Tết (3 ngày)', 'tet'], [108, '26/3 – Cắm trại', 'trai'], [126, 'Ngày hội trường', 'hoi'], [139, 'Tổng kết năm học', 'tk']]; // bản 103: lễ đặt theo chương (Hội khoẻ đầu ch.4, học kỳ 2 đầu ch.5, Tết giữa ch.5, ngày hội trước trận cuối)
const NEW_HEADS = ['Quang "Bò Tót"', 'Nhật "Lửa"', 'Phát "Thép"', 'Thắng "Răng Khểnh"', 'Duy "Mắt Diều"', 'Lộc "Đầu Đinh"', 'Tài "Xe Tăng"', 'Vinh "Gấu"', 'Khôi "Sấm"', 'Hậu "Rìu"', 'Trọng "Cột Điện"', 'Lực "Búa Tạ"', 'Đông "Băng"', 'Hiếu "Lốc"', 'Kiệt "Sói"'];
const NEW_SCH = ['Cương "Cá Sấu"', 'Bình "Hổ Mang"', 'Tiến "Lưỡi Cưa"', 'Hào "Mắt Bão"', 'Tú "Mõm"', 'Đức "Gậy Gộc"', 'Kha "Đinh Tán"', 'Lợi "Xích"', 'Hiển "Cò"', 'Phúc "Đá"', 'Toàn "Bánh Xe"', 'Khang "Ván"', 'Mạnh "Lốp"', 'Sang "Ống Bơ"', 'Tâm "Lì Đòn"', 'Chiến "Xà Beng"', 'Hoà "Sắt Vụn"', 'Nghĩa "Bê Tông"', 'Bách "Cầu Vồng"', 'Thịnh "Đầu Máy"'];
const ORIG = {};
const CLS_F = ['epi', 'name', 'boss', 'color', 'hair', 'style', 'desc', 'tip', 'female', 'scale', 'pre', 'post'];
const PROMO = { '11A': '12A', '11B': '12B', '11C': '12C', '11D': '12D', '10A': '11A', '10B': '11B', '10C': '11C', '10D': '11D' }; // lên lớp: cả lớp chuyển lên phòng khối trên
const LOOK0 = { ...LOOK_PLAYER };
function homeApply() { // phòng dãy D của nhân vật chính: bỏ khỏi danh sách lớp có đầu gấu, cửa đổi nhãn
  const hr = homeRm(); HOME.id = hr; HOME.name = `Lớp của ${heroName()}`;
  CLASSES.length = 0; CLASSES.push(...CLS_ALL.filter((c) => c.id !== hr)); ALL.length = 0; ALL.push(...CLASSES, LONG); delete HEROES[hr];
  Object.assign(LOOK_PLAYER, LOOK0, (save.succ && save.succ.look) || {}); HEROES.phong.name = heroName();
  for (const d of D_DOORS) { const h = d.dRow === hr; d.cls = h ? HOME : CLS_ALL.find((c) => c.id === d.dRow);
    d.lab.material.map = textTex(h ? `${hr} · ${heroName().toUpperCase()}` : hr, h ? '#c8141d' : '#222', h ? '#ffdf3a' : '#fff', 112, 16); d.lab.material.needsUpdate = true;
    d.door.material.color.setHex(h ? 0xc8141d : d.cls.color); }
}
function applyYear() { // mỗi phòng lớp đang chứa "lứa" nào (save.coh) → áp tên, kiểu đánh, màu… rồi dựng lại tướng; trường ngoài theo save.campN
  homeApply(); // dựng lại danh sách lớp trước, rồi mới áp lứa (cuối hàm gọi lại để cửa lấy đúng màu)
  if (!ORIG.cls) { ORIG.cls = {}; ORIG.weak = { ...WEAK }; ORIG.quest = { ...QUEST };
    for (const c of CLS_ALL) { ORIG.cls[c.id] = {}; for (const k of CLS_F) ORIG.cls[c.id][k] = c[k]; }
    ORIG.camp = CAMP.map((S) => ({ boss: S.boss, g1: S.g1, g2: S.g2, g3: S.g3, grade: S.grade })); ORIG.fin = { boss: CAMP_FIN.boss, grade: CAMP_FIN.grade }; }
  for (const c of CLASSES) { const key = (save.coh || {})[c.id] || c.id, d = ORIG.cls[key] || (save.cohData || {})[key] || ORIG.cls[c.id];
    for (const k of CLS_F) c[k] = d[k];
    WEAK[c.id] = ORIG.weak[key] || `${c.boss} còn non tay, đánh dồn là rối`;
    if (ORIG.quest[key]) QUEST[c.id] = ORIG.quest[key]; else delete QUEST[c.id];
    buildHero(c); }
  homeApply();
  CAMP.forEach((S, i) => Object.assign(S, ORIG.camp[i], (save.campN || {})[S.s] || {}));
  Object.assign(CAMP_FIN, ORIG.fin, (save.campN || {})[CAMP_FIN.s] || {});
}
const FRESH = [['Lớp chọn Lý', 'fast'], ['Đội bóng rổ', 'kick'], ['Hội game thủ', 'dodge'], ['CLB Rap', 'bat'], ['Đội tuyển vật', 'grapple'], ['Đội võ cổ truyền', 'guard'], ['Hội cầu lông', 'fast'], ['Đội điền kinh', 'kick'], ['Nhóm nhảy hiện đại', 'dodge'], ['Ban cán sự', 'command'], ['Đám đông khối 10', 'swarm'], ['Đội bóng chuyền', 'kick']];
const STYLE_TIP = { fast: 'Đỡ hết chuỗi đấm rồi phản đòn', kick: 'Né cú đá rồi áp sát', dodge: 'Đánh dồn, đừng đuổi theo', bat: 'Coi chừng đòn nặng, đánh nhanh rút nhanh', guard: 'Đòn nặng phá thế thủ', grapple: 'Đừng đứng gần quá lâu', command: 'Hạ đầu gấu trước cho cả lớp rối', swarm: 'Đông nhưng yếu, xoáy nộ dọn đám', vet: 'Đừng ra đòn bừa' };
function freshCoh(slot, used) { // lứa khối 10 mới nhập học
  const [nick, style] = pick(FRESH.filter((f) => !used.has(f[0]))); used.add(nick);
  const L = NEW_HEADS.filter((x) => !used.has(x)), boss = L.length ? pick(L) : `${pick(NEW_HEADS).split(' ')[0]} ${slot}`; used.add(boss);
  const color = pick([0x2d8a8a, 0xc85a2a, 0x6a3ab0, 0x2a8a3a, 0xb0902a, 0x2a4ab0, 0xb02a6a, 0x5a8a2a]), key = `n${save.year}_${slot}`;
  save.cohData[key] = { epi: `TÂN BINH KHỐI 10 – ${nick.toUpperCase()}`, name: nick, boss, color, hair: pick([0x111111, 0x3a2a1a, 0x5a3a1a, 0x8a6a3a]), style, desc: 'Lứa mới nhập học, chưa biết Hắc Long là ai', tip: STYLE_TIP[style] || 'Đánh chắc tay',
    pre: [['b', `Tao là ${boss}, ${nick} ${slot}. Mới vào trường nhưng không cúi đầu trước ai hết.`], ['phong', 'Năm nào khối 10 cũng nói câu đó.']],
    post: [['b', `…Được rồi, ${slot} theo anh. Anh đúng là bá vương thật.`], ['phong', 'Học cho tử tế, đánh cho đàng hoàng.']] };
  return key;
}
function remapIds(M) { // chuyển mọi dữ liệu theo mã lớp sang phòng mới (M[cũ] = mới, null = xoá)
  const mv = (id) => (id in M ? M[id] : id);
  for (const k of ['lv', 'bond', 'loyal', 'squads', 'quest', 'train', 'inj', 'busy', 'sqAsk', 'trainDay', 'talked', 'touch', 'visit', 'weak', 'recruit', 'truce', 'tribute', 'power', 'fac', 'lost', 'chat', 'favor', 'merit', 'creqDay']) {
    const o = save[k]; if (!o || typeof o !== 'object' || Array.isArray(o)) continue; const n = {};
    for (const id in o) { const t = mv(id); if (t) n[t] = o[id]; } save[k] = n; }
  for (const k of ['won', 'team', 'left']) save[k] = (save[k] || []).map(mv).filter(Boolean);
  for (const k of ['zones', 'posts']) for (const z in save[k] || {}) { const t = mv(save[k][z]); if (t) save[k][z] = t; else delete save[k][z]; }
  save.grudge = (save.grudge || []).filter((g) => mv(g.id)).map((g) => ({ ...g, id: mv(g.id), grp: mv(g.grp) || g.grp }));
  save.hurtLt = (save.hurtLt || []).filter((e) => mv(e.id)).map((e) => ({ ...e, id: mv(e.id) }));
  save.raid = null; save.raidPlan = null; save.creq = null; save.dispute = null; save.ally = null; save.sow = null;
}
function yearInfo() {
  const d = yDay(), nx = cal().L.find((m) => m.d >= d && m.st !== 'cancel');
  return `Năm học thứ ${(save.year || 0) + 1} · tuần ${yWeek()}/20 · Phong lớp ${phongCls()}.` + (nx ? ` Sắp tới: ${nx.n}${nx.d > d ? ` (còn ${nx.d - d} ngày)` : ' (hôm nay)'}.` : '') + gbInfo() + ' Mốc năm: ' + MILES.map((m) => `T${Math.floor(m[0] / 7) + 1} ${m[1]}`).join(' · ') + '.';
}
// ---------- Lịch năm học động: mốc cố định đổi nội dung theo cốt truyện, cốt truyện chèn mốc mới, biến lớn làm hoãn / huỷ mốc ----------
const CAL_FIX = ['kg', 'tet', 'hk2', 'tk']; // mốc không dời được
function cal() { // { y, L: [{ d, k, n, st: ok|moved|cancel, from, s, why, len }] }
  if (!save.cal || save.cal.y !== (save.year || 0)) save.cal = { y: save.year || 0, L: MILES.map(([d, n, k]) => ({ d, k, n, st: 'ok', len: k === 'tet' ? 3 : 1 })) };
  return save.cal;
}
const calOff = () => cal().L.some((e) => e.k === 'sua' && e.st !== 'cancel' && yDay() >= e.d && yDay() < e.d + e.len); // trường đóng cửa sửa sau vụ GDTX
function calAdd(k, n, off, len = 1, x = {}) { // cốt truyện chèn mốc mới vào lịch, tránh trùng ngày mốc khác
  const C = cal(); let d = yDay() + off; while (C.L.some((e) => e.st !== 'cancel' && (e.d === d || (e.k === 'sua' && d >= e.d && d < e.d + e.len)))) d++;
  if (d >= YEAR_LEN - 1) return '';
  C.L.push({ d, k, n, st: 'ok', len, story: 1, ...x }); C.L.sort((a, b) => a.d - b.d);
  return ` 📅 Lịch năm thêm: ${n} (tuần ${Math.floor(d / 7) + 1}${off <= 1 ? (off ? ', ngày mai' : ', hôm nay') : `, còn ${d - yDay()} ngày`}).`;
}
function calDelay(within, by, why) { // biến lớn: mốc sắp tới bị hoãn, lùi quá cuối năm thì huỷ
  let t = '';
  for (const e of cal().L) { if (e.st === 'cancel' || e.story || CAL_FIX.includes(e.k) || e.d <= yDay() || e.d > yDay() + within) continue;
    const nd = e.d + by; if (!e.from) e.from = e.d; e.why = why;
    if (nd >= YEAR_LEN - 1) { e.st = 'cancel'; t += ` ✖ ${e.n} bị HUỶ (${why}).`; } else { e.d = nd; e.st = 'moved'; t += ` ⏩ ${e.n} hoãn sang tuần ${Math.floor(nd / 7) + 1} (${why}).`; } }
  cal().L.sort((a, b) => a.d - b.d); return t;
}
function calStory(k, S) { // mốc cốt truyện → lịch năm học đổi
  let t = '';
  if (k === 'long') t = calAdd('co', 'Lễ trao cờ Hắc Long – cả trường', 2);
  if (k === 'final') t = calAdd('tn', 'Ngày thống nhất sân trường', 2);
  if (k === 'betray') t = calDelay(6, 7, '11C phản bội, trường chia rẽ') || ' (Trường chia rẽ vì 11C – chưa có mốc nào sát ngày để hoãn.)';
  if (k === 'sch1' && S) t = calAdd('gh', `Giao hữu liên trường với ${S.s}`, 4, 1, { s: S.s });
  if (k === 'gdx') { t = calAdd('sua', 'Trường đóng cửa sửa cổng (2 ngày)', 1, 2) + calDelay(12, 7, 'GDTX đánh úp, trường tan hoang');
    const z = cal().L.find((e) => e.k === 'sua' && e.d > yDay() - 1); // mốc cốt truyện rơi vào ngày trường đóng cửa thì lùi ra sau
    if (z) for (const e of cal().L) if (e.story && e !== z && e.d >= z.d && e.d < z.d + z.len) { if (!e.from) e.from = e.d; e.d = z.d + z.len; while (cal().L.some((o) => o !== e && o.d === e.d && o.st !== 'cancel')) e.d++; e.st = 'moved'; e.why = 'trường đóng cửa sửa'; t += ` ⏩ ${e.n} lùi sau ngày trường mở cửa lại.`; }
    cal().L.sort((a, b) => a.d - b.d); }
  if (k === 'fin') t = calAdd('dh', 'Đại hội các trường cả quận', 3);
  if (t) { dayNote += t; persist(); }
  return t;
}
const warOn = () => !!(save.gdx && save.gdx.hit && !save.campFin); // đang chiến tranh với GDTX
function calRun(e) { // một mốc tới ngày: nội dung đổi theo tiến độ cốt truyện
  const L = isWon(LONG) || save.final, al = CAMP.filter(campDone), mc = myCls(), d = yDay() - e.d;
  switch (e.k) {
    case 'ng': if (L) { for (const c of mc) addLoyal(c.id, 8); save.fame += 10; giveItem('milk'); return ' 🌸 20/11 – NGÀY NHÀ GIÁO: phe Phong dẫn đầu văn nghệ cả trường, lớp phe mình tình thân ↑↑, danh tiếng +10, Phong được 1 trà sữa.'; }
      for (const c of mc) addLoyal(c.id, 5); giveItem('milk'); return ' 🌸 20/11 – NGÀY NHÀ GIÁO: các lớp làm văn nghệ' + (save.betray === 1 ? ', riêng 11C tẩy chay' : '') + ' – lớp phe mình tình thân ↑, Phong được 1 trà sữa. Hắc Long Hội vẫn ngồi hàng ghế đầu.';
    case 'hk': save.hk = { y: save.year || 0, r: 0, day: -1, out: false, d0: e.d };
      if (al.length) save.fame += 5 * al.length;
      return ` 🏆 HỘI KHOẺ PHÙ ĐỔNG khai mạc${e.st === 'moved' ? ' (đã hoãn)' : ''}, kéo dài 7 ngày! Vòng đấu giữa sân (vòng vàng): mỗi ngày 1 trận, Phong một chọi một với cao thủ các trường. Thua là bị loại.` + (al.length ? ` ${al.map((S) => S.s.replace(/^THPT /, '')).join(', ')} cử người sang cổ vũ Phong (danh tiếng +${5 * al.length}).` : '');
    case 'tet': sqHeal(); save.hurtLt = []; save.inj = {};
      if (d > 0) return ' 🧧 Vẫn đang nghỉ Tết – thương binh khoẻ hẳn.';
      for (let i = 0; i < (save.campFin ? 5 : 3); i++) { giveItem('milk'); giveItem('bread'); } if (!warOn()) for (const c of mc) addLoyal(c.id, 5);
      return warOn() ? ' 🧧 NGHỈ TẾT 3 ngày – nhưng Tết không yên: GDTX vẫn rình ngoài phố, anh em ăn Tết mà không ai dám đi đâu xa. Thương binh khỏi hết, có lì xì đồ ăn.'
        : save.campFin ? ' 🧧 NGHỈ TẾT CỦA BÁ VƯƠNG: trùm các trường mang quà sang chúc Tết, túi đồ ăn đầy ắp, thương binh khỏi hết, các lớp tình thân ↑.' : ' 🧧 NGHỈ TẾT 3 ngày: cả phe về quê ăn Tết, thương binh khỏi hết, lì xì đầy túi đồ ăn, các lớp tình thân ↑.';
    case 'hk2': for (const id of roster()) if (HEROES[id]) giveXp(id, 30); return ' 📚 HỌC KỲ 2 bắt đầu: các tướng ra Tết hăng hái, +30 kinh nghiệm.';
    case 'trai':
      if (warOn()) { e.st = 'cancel'; e.why = 'đang đánh nhau với GDTX'; return ' ✖ 26/3 – CẮM TRẠI BỊ HUỶ: đang có chiến với GDTX, nhà trường không cho học sinh ra ngoài.'; }
      if (save.campFin) { for (const S of CAMP) save.amity[S.s] = Math.min(100, amityOf(S) + 15); save.fame += 25; return ' ⛺ 26/3 – CẮM TRẠI CẢ QUẬN: năm trường dựng trại quanh lều Hắc Long, đốt lửa chung – tình thân mọi trường +15, danh tiếng +25.'; }
      if (al.length) { for (const S of al) save.amity[S.s] = Math.min(100, amityOf(S) + 10); save.fame += 15; return ' ⛺ 26/3 – CẮM TRẠI: Hắc Long dựng trại cạnh các trường bạn, tình thân đồng minh +10, danh tiếng +15.'; }
      save.fame = Math.max(0, save.fame - 5); for (const c of mc) addLoyal(c.id, -2); return ' ⛺ 26/3 – CẮM TRẠI: chưa có trường bạn nào, đêm đầu bị bọn trường ngoài phá trại, đốt lều – danh tiếng −5, các lớp hơi nản.';
    case 'hoi': if (L) { save.fame += 20; return ' 🎪 NGÀY HỘI TRƯỜNG: phe Phong cầm trịch – cả trường kéo nhau xem gian hàng của phe Phong, danh tiếng +20.'; }
      save.fame += 5; return ' 🎪 NGÀY HỘI TRƯỜNG: Hắc Long Hội cầm trịch sân khấu, phe Phong chỉ được góc sân – danh tiếng +5. Hạ Long thì năm sau khác.';
    case 'co': save.fame += 15; for (const c of mc) addLoyal(c.id, 5); giveItem('milk'); return ' 🚩 LỄ TRAO CỜ HẮC LONG: Long trao lá cờ cũ giữa sân trước cả trường – Phong thành bá vương Hắc Long. Danh tiếng +15, lớp phe mình tình thân ↑.';
    case 'tn': save.fame += 20; for (const c of mc) addLoyal(c.id, 5); return ' 🤝 NGÀY THỐNG NHẤT SÂN TRƯỜNG: các khối bắt tay giữa sân, không còn phe nào giành sân với Phong. Danh tiếng +20, tình thân ↑.';
    case 'gh': { const S = CAMP.find((x) => x.s === e.s); if (!S || !campDone(S)) return ''; save.amity[S.s] = Math.min(100, amityOf(S) + 10); save.fame += 10; return ` ⚽ GIAO HỮU LIÊN TRƯỜNG: Hắc Long đá bóng với ${S.s} – không ai đánh ai, tình thân +10, danh tiếng +10.`; }
    case 'sua': sqHeal(); return d ? ' 🔧 Trường vẫn đóng cửa sửa cổng – anh em dưỡng thương.' : ' 🔧 TRƯỜNG ĐÓNG CỬA 2 NGÀY sửa cổng, thay kính sau vụ GDTX – lớp học vắng, anh em dưỡng thương (lính khỏi hết).';
    case 'dh': for (const S of CAMP) save.amity[S.s] = Math.min(100, amityOf(S) + 15); save.fame += 40; for (let i = 0; i < 3; i++) giveItem('milk');
      return ' 👑 ĐẠI HỘI CÁC TRƯỜNG: trùm năm trường ngồi chung một bàn trên sân thượng GDTX, nâng cốc trà đá với Phong. Tình thân mọi trường +15, danh tiếng +40.';
  }
  return '';
}
function yearTick() { // đầu ngày: mốc trong lịch năm học (động)
  const d = yDay(); let t = ''; const stuck = chOn() && save.ydRun === d; save.ydRun = d; // lịch đang chờ chương: không chạy lại mốc
  if (!stuck) for (const e of cal().L) if (e.st !== 'cancel' && !e.ran && d >= e.d && d < e.d + (e.len || 1) && e.k !== 'tk' && e.k !== 'kg') { t += calRun(e); if (e.k === 'ng' || e.k === 'hoi' || (e.k === 'hk' && d === e.d)) { save.stageEv = { d: save.day, n: e.n }; t += ' 🎤 Lễ tổ chức ở NHÀ ĐA NĂNG (góc tây bắc) – Phong có thể lên sân khấu nói vài lời.'; } }
  if (d >= YEAR_LEN) t += yearEnd();
  return t;
}
function yearTitle() { return save.campFin ? 'NĂM BÁ VƯƠNG CẢ QUẬN' : campN() ? 'NĂM RA PHỐ' : isWon(LONG) || save.final ? 'NĂM BÁ VƯƠNG HẮC LONG' : wonCount() ? 'NĂM GÂY DỰNG' : 'NĂM MA MỚI'; }
function calView() { // bảng lịch năm: mốc cố định, mốc cốt truyện chèn vào, mốc hoãn / huỷ, mốc đã qua
  const d = yDay(), rows = cal().L.map((e) => { const past = e.d + (e.len || 1) <= d, now = d >= e.d && d < e.d + (e.len || 1);
    const tag = e.st === 'cancel' ? `<b class="cx">✖ huỷ${e.why ? ' – ' + e.why : ''}</b>` : e.st === 'moved' ? `<b class="mv">⏩ hoãn từ tuần ${Math.floor(e.from / 7) + 1}${e.why ? ' – ' + e.why : ''}</b>` : e.story ? '<b class="nw">⭐ cốt truyện</b>' : '';
    return `<div class="calR${past ? ' past' : ''}${now ? ' now' : ''}${e.st === 'cancel' ? ' cxr' : ''}"><span>T${Math.floor(e.d / 7) + 1}</span><span>${past ? '✓ ' : now ? '▶ ' : ''}${e.n}</span>${tag}</div>`; }).join('');
  menuOpen(`📅 LỊCH NĂM HỌC THỨ ${(save.year || 0) + 1}`, '', [['ĐÓNG', () => timeMenu(), true]]);
  $('npcInfo').innerHTML = `<div class="calV"><div class="calH">Tuần ${yWeek()}/20 · đang là ${yearTitle().toLowerCase()}. Cốt truyện có thể chèn mốc mới, làm hoãn hoặc huỷ mốc.</div>${rows}</div>`;
}
function yearEnd() { // tổng kết: khối 12 và Long tốt nghiệp, lứa mới vào các lớp 12, các trường ngoài có trùm mới
  const Y = (save.year || 0) + 1, used = new Set([...ALL.map((c) => c.boss), ...CAMP.flatMap((S) => [S.boss, S.g1, S.g2, S.g3])]);
  const nm = (P) => { const L = P.filter((x) => !used.has(x)); const n = L.length ? pick(L) : `${pick(P).split(' ')[0]} ${Y + 1}`; used.add(n); return n; };
  const ys = save.ys && save.ys.y === Y - 1 ? save.ys : { w: 0, l: 0, f: 0 }, lbSt = { w: save.wins - ys.w, l: save.losses - ys.l, f: save.fame - ys.f, c: wonCount() };
  const lbUsed = new Set(), lbLines = roster().slice(0, 9).map((id) => { const b = bondOf(id), P = b >= 4 ? LB_HI : b >= 2 ? LB_MID : LB_LO, F = P.filter((x) => !lbUsed.has(x)), x = pick(F.length ? F : P); lbUsed.add(x); return [HEROES[id].name, x.replace('{p}', heroName())]; });
  let lbAfter = null;
  const ttl = yearTitle(), pv = { y: Y, t: ttl, fin: !!save.campFin, war: warOn(), long: !!(isWon(LONG) || save.final), camps: campN() };
  let t = ` 🎓 TỔNG KẾT NĂM HỌC THỨ ${Y}: ${save.wins} trận thắng, danh tiếng ${save.fame}, ${wonCount()} lớp theo phe, ${campN()} trường đồng minh. 🏅 Danh hiệu năm: ${ttl}.`;
  t += pv.fin ? ' Cả hội trường đứng dậy khi gọi tên Phong – bá vương cả quận mà vẫn được lên lớp.' : pv.war ? ' Lễ tổng kết vắng nửa phe: GDTX còn đó, anh em vẫn băng bó.' : pv.camps ? ' Phong đã đưa Hắc Long ra phố – cả quận bắt đầu biết tên.' : pv.long ? ' Phong ngồi hàng ghế đầu, chỗ năm ngoái của Long.' : wonCount() ? ' Phe Phong đã có chỗ đứng, nhưng Hắc Long vẫn là của Long.' : ' Một năm lặng lẽ – chưa ai biết Phong là ai.';
  const grads = [];
  for (const c of CLASSES.filter((c) => c.grade === 12)) { // khối 12 ra trường
    save.alumni.push({ id: c.id, name: c.boss, hair: c.hair, style: c.style, won: isWon(c), look: { ...HEROES[c.id].look } });
    grads.push(c.boss); }
  if (isWon(LONG) && !save.grad.includes('HL')) { save.grad.push('HL'); save.alumni.push({ id: 'HL', won: true, name: LONG.boss, hair: HEROES.HL.look.hair, style: 'long', look: { ...HEROES.HL.look } }); grads.push(LONG.boss); save.team = save.team.filter((x) => x !== 'HL'); }
  const pg = homeRm() === '12D', Y0 = save.year || 0; // nhân vật chính học hết 12D thì ra trường
  const M = { '12A': null, '12B': null, '12C': null, '12D': null, ...PROMO }, coh = { ...save.coh }, nc = {}, fr = pg ? ['10A', '10B', '10C'] : ['10A', '10B', '10C', '10D'];
  for (const c of CLS_ALL) { const t = c.id in M ? M[c.id] : c.id; if (t) nc[t] = coh[c.id] || c.id; }
  for (const id of fr) nc[id] = freshCoh(id, used);
  if (pg) { save.homeK = `h${Y}`; nc['10D'] = save.homeK; }
  remapIds(M); save.coh = nc;
  for (const id of fr) { save.lv[id] = { lv: Math.max(1, lvOf('phong') - 6), xp: 0 }; delete save.fac[id]; }
  const moved = CLASSES.filter((c) => c.grade < 12).map((c) => `${c.boss} ${c.id}→${PROMO[c.id]}`);
  t += ` 🎓 Ra trường: ${grads.join(', ')} – ra trường là xong, không dính dáng gì tới trường cũ nữa (thỉnh thoảng gặp ngoài phố). 📈 Lên lớp: ${moved.join(', ')} (giữ nguyên phe, cấp, đội quân).`;
  const keep = [];
  for (const S of CAMP) { if (campDone(S) && amityOf(S) >= 70) { keep.push(S.s); save.campN[S.s] = { boss: nm(NEW_SCH), g1: S.g1, g2: S.g2, g3: S.g3, grade: S.grade }; continue; }
    save.campN[S.s] = { boss: nm(NEW_SCH), g1: nm(NEW_SCH), g2: nm(NEW_SCH), g3: nm(NEW_SCH), grade: S.grade + .5 }; save.camp[S.s] = 0; save.amb[S.s] = {}; delete save.inv.beat[S.s]; }
  save.campN[CAMP_FIN.s] = { boss: nm(NEW_SCH), grade: CAMP_FIN.grade + .5 }; save.campFin = 0; save.gdx = {};
  t += ` Các trường ngoài thay trùm mới${keep.length ? ` (${keep.join(', ')} vẫn giữ tình đồng minh)` : ''} – chinh phạt lại từ đầu, quân mạnh hơn.`;
  save.year = Y; save.y0 = save.day; save.ydOff = 0; save.chWait = 0; save.hk = null; save.fame += 50; applyYear();
  t += ` 🎒 KHAI GIẢNG NĂM HỌC THỨ ${Y + 1}: khối 10 đón tân binh – ${['10A', '10B', '10C'].map((id) => `${CLASSES.find((c) => c.id === id).boss} (${id})`).join(', ')}. Danh tiếng +50.`;
  save.prevY = pv; save.gdxEarly = pv.war ? 1 : 0; // năm sau nhớ cốt truyện năm trước
  if (pv.fin) { save.fame += 30; for (const S of CAMP) save.amity[S.s] = Math.max(amityOf(S), 50); t += ' 👑 Tiếng bá vương còn đó: tân binh khối 10 kéo nhau tới cửa lớp Phong xin theo (danh tiếng +30); trùm mới các trường dè chừng, không ai dám gây sự trước (tình thân khởi điểm 50).'; }
  if (pv.war) t += ' ⚠ Năm ngoái chưa dứt được GDTX – tàn dư của chúng ôm hận, năm nay sẽ kéo tới sớm hơn.';
  else if (pv.camps && !pv.fin) t += ' 🏙 Các trường ngoài nhớ mặt Phong – trùm mới muốn rửa hận cho trùm cũ.';
  if (!pv.long) t += ' 🐉 Hắc Long vẫn chưa ai hạ được – Long ở lại thêm một năm.';
  if (pg) { const who = [heroName(), ...pals().map((id) => HEROES[id].name)];
    save.alumni.push({ id: 'phong', name: heroName(), won: true, hair: LOOK_PLAYER.hair, style: 'fast', look: { ...LOOK_PLAYER } });
    for (const id of pals()) save.alumni.push({ id, name: HEROES[id].name, won: true, hair: HEROES[id].look.hair, style: 'fast', look: { ...HEROES[id].look } });
    t += ` 🎓🎓 ${who.join(', ').toUpperCase()} TỐT NGHIỆP 12D! Ra trường là hết dính dáng tới trường cũ. Lớp 10D đón một tân binh mới – người kế vị.`; succReset(); applyYear(); lbAfter = gradEnding; }
  else t += ` Phong lên lớp ${phongCls()}.`;
  save.ys = { y: save.year || 0, w: save.wins, l: save.losses, f: save.fame };
  setTimeout(() => luuBut(Y, lbSt, lbLines, lbAfter), 400);
  return t;
}
function succReset() { // nhân vật chính ra trường: học sinh mới vào 10D, phe làm lại từ đầu (giữ thế giới: năm học, các lớp, trường ngoài)
  const o = save, n = freshSave();
  for (const k of ['year', 'y0', 'day', 'slot', 'heads', 'coh', 'cohData', 'campN', 'alumni', 'grad', 'seen', 'final', 'homeK', 'hk', 'news', 'met', 'prevY', 'gdxEarly']) if (k in o) n[k] = o[k];
  n.lv = {}; for (const id in o.lv) if (!['phong', 'tung', 'khoa'].includes(id)) n.lv[id] = o.lv[id];
  n.pkeep = { name: (o.succ && o.succ.name) || 'Phong', lv: o.lv.phong, skills: o.skills, rageMove: o.rageMove, wins: o.wins, fame: o.fame };
  n.lv.phong = { lv: Math.max(1, Math.round(lvOf('phong') * .4)), xp: 0 }; n.team = []; n.succ = { name: 'Tân binh', look: {} }; n.gen = (o.gen || 0) + 1;
  save = n; persist();
}
function gradEnding() { // lễ tốt nghiệp: tổng kết người cũ, chọn tạo người kế vị (hoặc chơi lại từ đầu)
  const k = { ...(save.pkeep || {}) }; k.name = rawName(k.name);
  menuOpen('🎓 LỄ TỐT NGHIỆP – BÁ VƯƠNG HỌC ĐƯỜNG', `${k.name} ra trường với ${k.wins || 0} trận thắng, danh tiếng ${k.fame || 0}. Ra trường rồi thì chuyện trường cũ không còn là của ${k.name} nữa. Năm học mới, một học sinh mới vào lớp 10D – cấp thấp, kỹ năng tự học lại, phe Hắc Long phải gây dựng lại từ đầu.`,
    [['TẠO NGƯỜI KẾ VỊ', succCreate, true], [`CHƠI LẠI TỪ ĐẦU (giữ cấp & kỹ năng ${k.name})`, () => { save = freshSave(); if (k.lv) { save.lv.phong = k.lv; save.skills = k.skills; save.rageMove = k.rageMove; } persist(); applyYear(); enterHub(); }]]);
}
const ORIGINS = { vo: ['Con nhà võ', 'Mở sẵn kỹ năng Vững tấn, máu +15%'], chuyen: ['Dân chuyên', 'Kinh nghiệm +15%, biết điểm yếu đầu gấu ngay từ đầu'], em: ['Đàn em cũ của Ph\u200bong', 'Một đầu gấu khối khác nể sẵn, hay kể chuyện về Ph\u200bong'], moi: ['Ma mới chuyển trường', 'Danh tiếng tăng gấp rưỡi'] };
const ORG_INTRO = { vo: 'Nhà mở võ đường, từ bé đã đứng tấn trước khi biết đọc.', chuyen: 'Đỗ thủ khoa đầu vào, nhìn ai cũng thấy ngay chỗ hở.', em: 'Năm lớp 9 từng xách cặp cho đàn anh {o} – giờ tới lượt mình.', moi: 'Mới chuyển từ tỉnh lên, chưa ai biết tên – nhưng sẽ sớm biết.' };
const SUCC_HAIR = [0x111111, 0x5a3a1a, 0x8a6a3a, 0x3a3a6a], SUCC_SKIN = [0xf0c8a0, 0xe8b98f, 0xc8925f];
function succCreate() { // tạo nhân vật kế vị: đặt tên, chọn tóc, da
  show('npcMenu', false); mode = 'menu'; setHud(null); const L = { hair: SUCC_HAIR[0], skin: SUCC_SKIN[1], org: 'moi' };
  const ov = document.createElement('div'); ov.id = 'succBox';
  ov.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:#1b1b24f2;color:#fff;padding:18px 22px;border:2px solid #ffdf3a;border-radius:10px;z-index:60;font:15px sans-serif;width:320px;text-align:center';
  const sw = (arr, key) => arr.map((c) => `<button data-k="${key}" data-c="${c}" style="width:34px;height:34px;margin:3px;border:2px solid #fff;border-radius:6px;background:#${c.toString(16).padStart(6, '0')}"></button>`).join('');
  ov.innerHTML = `<div style="font-weight:bold;color:#ffdf3a;margin-bottom:10px">HỌC SINH MỚI · LỚP 10D</div><div>Tên:</div><input id="succName" maxlength="14" value="Nam" style="font-size:16px;padding:5px;width:200px;margin:6px 0 10px;text-align:center"><div>Tóc:</div><div>${sw(SUCC_HAIR, 'hair')}</div><div>Da:</div><div>${sw(SUCC_SKIN, 'skin')}</div><div style="margin-top:8px">Xuất thân:</div><div>${Object.entries(ORIGINS).map(([k, [n, d]]) => `<button data-k="org" data-c="${k}" title="${d}" style="margin:3px;padding:5px 8px;border:2px solid ${k === 'moi' ? '#ffdf3a' : '#fff'};border-radius:6px;background:#333;color:#fff;font-size:13px">${n}</button>`).join('')}</div><div id="orgTip" style="font-size:12px;color:#ccc;min-height:16px">${ORIGINS.moi[1]}</div><button id="succOk" style="margin-top:12px;padding:8px 18px;font-weight:bold">VÀO TRƯỜNG</button>`;
  document.body.appendChild(ov); const inp = ov.querySelector('#succName');
  inp.addEventListener('keydown', (e) => e.stopPropagation()); inp.addEventListener('keyup', (e) => e.stopPropagation());
  ov.querySelectorAll('button[data-k]').forEach((b) => b.onclick = () => { L[b.dataset.k] = b.dataset.k === 'org' ? b.dataset.c : +b.dataset.c; if (b.dataset.k === 'org') ov.querySelector('#orgTip').textContent = ORIGINS[b.dataset.c][1]; ov.querySelectorAll(`button[data-k="${b.dataset.k}"]`).forEach((x) => x.style.borderColor = x === b ? '#ffdf3a' : '#fff'); });
  ov.querySelector('#succOk').onclick = () => { const nm = inp.value.trim().slice(0, 14) || 'Nam'; save.succ = { name: nm, look: { hair: L.hair, skin: L.skin }, org: L.org }; const pk = save.pkeep || {};
    if (L.org === 'vo') save.skills.t1 = 1;
    let emB = null; if (L.org === 'em') { emB = pick(CLASSES.filter((c) => c.grade > 10 && !isWon(c))); if (emB) (save.resp = save.resp || {})[emB.boss] = 1; }
    persist(); ov.remove(); applyYear(); mode = 'hub'; enterHub();
    talk([['nar', `${nm} – tân binh lớp 10D, ${ORIGINS[L.org][0][0].toLowerCase() + ORIGINS[L.org][0].slice(1)}. ${ORG_INTRO[L.org].replace('{o}', rawName(pk.name))}`], ['nar', `Đàn anh ${rawName(pk.name)} đã ra trường, chẳng ai còn nhắc tới phe Hắc Long cũ.`],
      ...(emB ? [['nar', `${emB.boss} (${emB.id}) từng đi cùng ${rawName(pk.name)} – gặp ở sân sẽ nể mặt, kể chuyện ngày xưa.`]] : []), ['phong', 'Trường này giờ của ai mạnh hơn. Bắt đầu từ khối 10 thôi.']]); };
}
// đổi tên nhân vật chính trên giao diện khi đã có người kế vị
new MutationObserver((ms) => { if (!save.succ) return; const n = heroName();
  const fx = (t) => { const v = t.nodeValue; if (v && /Phong|PHONG/.test(v)) { const w = v.replace(/Phong(?! Cước)/g, n).replace(/PHONG(?! CƯỚC)/g, n.toUpperCase()); if (w !== v) t.nodeValue = w; } };
  for (const m of ms) { if (m.type === 'characterData') fx(m.target); else for (const a of m.addedNodes) { if (a.nodeType === 3) fx(a); else if (a.nodeType === 1) { const W = document.createTreeWalker(a, 4); let t; while ((t = W.nextNode())) fx(t); } } }
}).observe(document.body, { childList: true, subtree: true, characterData: true });
const HK_AT = [-5, 5];
let hkRing = null;
const hkOn = () => { const h = save.hk, d = yDay(), a = h && h.d0 != null ? h.d0 : 63; return h && h.y === (save.year || 0) && d >= a && d <= a + 6 && !h.out && h.r < 3; };
function hkHub() {
  if (hkRing) { HUB.group.remove(hkRing); hkRing.geometry.dispose(); hkRing = null; }
  if (!hkOn()) return;
  hkRing = new THREE.Mesh(new THREE.RingGeometry(1.6, 2, 36), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .75, side: THREE.DoubleSide, depthWrite: false }));
  hkRing.rotation.x = -Math.PI / 2; hkRing.position.set(HK_AT[0], .05, HK_AT[1]); HUB.group.add(hkRing);
}
function hkCls(r) {
  const Y = save.year || 0, S = r < 2 ? CAMP[(save.day + r) % CAMP.length] : CAMP_FIN;
  return { id: S.s, name: 'Hội khoẻ Phù Đổng', grade: [11.6, 12.3, 13][r] + Y * .4, style: S.style, color: S.col, hair: 0x111111, boss: r < 2 ? gOf(S, (save.day + r) % 3) : S.boss, tip: '', school: S.s };
}
function hkMenu() {
  const r = save.hk.r, c = hkCls(r);
  menuOpen(`HỘI KHOẺ PHÙ ĐỔNG – ${['VÒNG 1', 'BÁN KẾT', 'CHUNG KẾT'][r]}`, `Giải đồng đội chính thức của quận: Phong dẫn 2 đại diện của trường (chọn người giỏi nhất ở mỗi hội) đấu ${c.boss} (${c.id}) và 2 đồng đội, cả trường kéo nhau đi cổ vũ. Thắng đi tiếp, thua là bị loại. Mỗi ngày 1 trận.`,
    [['VÀO SÂN ĐẤU', () => { save.hk.day = save.day; startHubFight('hk', c, new V3(HK_AT[0], 0, HK_AT[1])); }], ['THÔI', () => {}, true]]);
}
function hkEnd(win, up, fd) {
  const h = save.hk, r = h.r, c = battle.cls;
  if (!win) { h.out = true; return ['BỊ LOẠI KHỎI HỘI KHOẺ', `${c.boss} thắng ${['vòng 1', 'bán kết', 'chung kết'][r]}. Năm sau quay lại!`, fd - 5]; }
  h.r++; up('phong', 40 + r * 20);
  if (h.r < 3) return [`THẮNG ${['VÒNG 1', 'BÁN KẾT'][r]}!`, `Hạ ${c.boss}. Ngày mai: ${['bán kết', 'chung kết'][r]}. +${40 + r * 20} kinh nghiệm.`, fd + 15];
  for (let i = 0; i < 3; i++) { giveItem('milk'); giveItem('bread'); } for (const x of myCls()) addLoyal(x.id, 5); for (const f in FACS) if (facAlive(f)) addRel(f, 10); // cả trường nể
  return ['VÔ ĐỊCH HỘI KHOẺ PHÙ ĐỔNG!', `Phong hạ ${c.boss} ở chung kết, cầm cúp vô địch về cho THPT Hắc Long. Cả trường tung hô: các lớp tình thân ↑, các hội chưa theo cũng nể Phong (+10), đồ ăn đầy túi. +80 kinh nghiệm.`, fd + 40];
}
function campGo(k, pos, out) { const S = k === 'fin' ? CAMP_FIN : CAMP[k]; openSelect({ cls: outCls(k, k === 'fin' ? 0 : campNext(S)), pos: pos || new V3(OUT_AT[0], 0, OUT_AT[1]), out: out || new V3(0, 0, -1), face: 0 }); }
function finishOut(win) {
  const c = battle.cls, S = c.fin ? CAMP_FIN : CAMP[c.outK], ups = [];
  if (win && !c.amb && (c.fin || c.step >= 4)) snap(c.fin ? 'Bá vương cả quận' : `Hạ trùm ${S.s}`);
  if (win) { save.wins++; if (!c.amb) for (const h of save.team) if (HEROES[h]) addBond(h, false); } else save.losses++;
  save.best = Math.max(save.best, bestCombo);
  const gain = Math.round((win ? (c.fin ? 200 : c.amb ? 50 : 60 + c.step * 20) : 25) * (1 + .1 * tl('10A')) * (postOf('qs') ? 1.15 : 1));
  for (const h of ['phong', ...save.team]) if (HEROES[h] && giveXp(h, gain)) ups.push(`${HEROES[h].name} lên cấp ${lvOf(h)}!`);
  let title, t, fd = battle.fameD;
  if (c.amb) {
    const i = c.amb - 1;
    if (win) { (save.amb[S.s] || (save.amb[S.s] = {}))[i] = save.day + AMB_D; fd += 8; title = `ĐÁNH ÚP ${c.boss.toUpperCase()}!`;
      t = `${c.boss} nằm nhà ${AMB_D} ngày. Đánh ${S.s} trong lúc đó thì màn "${STEPN[i + 1]}" vắng hắn, ít quân hơn.` + ((save.camp[S.s] || 0) > i ? ' (Bước này đã qua rồi – coi như dằn mặt.)' : ''); }
    else { title = 'ĐÁNH ÚP HỤT…'; t = `${c.boss} chạy thoát về ${S.s}.`; fd -= 3; }
  } else if (!win && c.fin) { save.gdx.php = null; title = `THUA Ở ${GDX_ST[c.gst][0]}…`; t = `${c.boss} còn đứng vững. Liên minh lui về nghỉ – lần sau đánh lại từ màn ${c.gst + 1}/5 (${GDX_ST[c.gst][0].toLowerCase()}), những màn trước đã có người giữ.`; fd -= 5; }
  else if (!win) { title = `THUA Ở ${S.s.toUpperCase()}…`; t = `${c.boss} còn đứng vững. Về nghỉ rồi quay lại đánh lại bước này.`; fd -= 5; }
  else if (c.fin) {
    save.campFin = 1; save.gdx.php = null; save.inv.beat[S.s] = 3; fd += 120; title = 'BÁ VƯƠNG CẢ QUẬN!'; calStory('fin');
    t = `Năm màn – đường tàu, gầm cầu, sân trung tâm, hành lang, sân thượng. ${S.boss} gục trên sân thượng, ${S.gens.length} tướng của hắn nằm la liệt bên dưới – trả đủ món nợ hôm GDTX đánh úp. Băng ${S.s} tan rã, liên minh ${allyN() + 1} trường do Hắc Long cầm đầu giữ yên cả quận. Trường được dọn sạch, sơn lại. Danh hiệu mới: Bá vương cả quận.`;
    t += facNews(`Cả quận truyền tai: Phong của THPT Hắc Long là bá vương!`);
  } else {
    save.camp[S.s] = c.step; fd += 10 + c.step * 10;
    if (c.step < 4) { title = `${STEPN[c.step].toUpperCase()} ${S.s.toUpperCase()}!`; const nx = campNext(S); t = `${c.boss} bỏ chạy. Màn tiếp: ${stepLbl(S, nx)}.`; }
    else {
      save.amity[S.s] = save.amity[S.s] ?? 30; save.inv.beat[S.s] = 3; if (save.inv.plan && save.inv.plan.school === S.s) save.inv.plan = null; title = `${S.s.toUpperCase()} CÚI ĐẦU!`; if (campN() === 1) calStory('sch1', S);
      t = `${S.boss} thua tay đôi. ${S.s} thành đồng minh: thôi kéo quân tới cổng, và trùm của họ sẽ dẫn đàn em giúp Phong giữ trường, đánh ngoài phố và trận cuối GDTX. Danh hiệu mới: ${titleOf()}.`;
      t += campN() >= CAMP.length ? ` Cả ${CAMP.length} trường đã hàng – cả quận tưởng như đã yên…` : '';
      t += facNews(`${S.s} cúi đầu trước THPT Hắc Long!`);
    }
  }
  t += amityUp(win);
  t = afterMain(win) + ' ' + t; t += fameChange(fd); persist();
  $('endTitle').textContent = title; $('end').classList.toggle('finale', !!(win && c.fin));
  $('endText').textContent = t + ` +${gain} kinh nghiệm cho Phong và các tướng.` + (ups.length ? ' ' + ups.join(' ') : '');
  show('end', true);
}
let outRing = null, roadRings = [], streetLts = [], alumMeet = null, nemMeet = null;
// ---------- Đối thủ truyền kiếp: trùm một trường ngoài, gặp ngoài phố 4 lần mỗi năm (tuần 2, 7, 13, 19), mỗi lần mạnh hơn ----------
const NEM_W = [2, 7, 13, 19], NEM_AT = [-20, 39 + SZ];
const NEM_TALK = [
  [['b', 'Mày là {p} của Hắc Long à? Tao là {n}, {s}. Nhớ mặt tao đi.'], ['phong', 'Nhớ rồi. Còn gì nữa không?'], ['b', 'Còn. Thử tay cái đã.']],
  [['b', 'Lại gặp nhau. Mấy tuần nay tao tập gấp đôi chỉ để chờ hôm nay.'], ['phong', 'Tôi thì vẫn ăn ngủ bình thường.'], ['b', 'Thế thì càng dễ.']],
  [['b', 'Cả {s} biết tao với mày có chuyện. Hôm nay phải phân thắng thua cho rõ.'], ['phong', 'Lần nào anh cũng nói câu đó.']],
  [['b', 'Lần cuối trong năm. Thua lần này thì tao… thôi, đánh đã rồi nói.'], ['phong', 'Đánh hết sức đi. Tôi cũng vậy.']]];
function nemGet() { // chọn đối thủ đầu năm (hoặc giữ người cũ nếu năm trước còn nợ)
  const Y = save.year || 0, N = save.nem;
  if (N && N.y === Y) return N;
  if (N && N.carry) { Object.assign(N, { y: Y, st: 0, w: 0, carry: 0, gen: (N.gen || 0) + 1 }); return N; }
  const S = pick(CAMP); save.nem = { y: Y, s: S.s, k: CAMP.indexOf(S), name: S.boss, style: S.style, col: S.col, st: 0, w: 0, gen: 0 }; return save.nem;
}
function nemToday() { const N = nemGet(); return !N.done && N.st < 4 && yWeek() >= NEM_W[N.st] ? N : null; }
function nemMenu() {
  const N = nemMeet, R = { school: N.s, name: N.name, style: N.style || 'fast', col: N.col || 0x444444, nem: true, mul: 1 + .2 * N.st + .3 * (N.gen || 0) }, c = rivalCls(R);
  const L = NEM_TALK[N.st].map(([w, x]) => [w, x.replace('{p}', heroName()).replace('{n}', N.name).replace('{s}', N.s)]);
  talk(L, () => { pendingBet = 0; startHubFight('rival', R, new V3(NEM_AT[0], 0, NEM_AT[1])); }, c);
}
function nemEnd(win, up) { // [title, t, danh tiếng]
  const N = save.nem, st = N.st; N.st++; if (win) N.w++; up('phong', 30 + st * 10);
  if (st < 3) return win ? [`THẮNG ${N.name.toUpperCase()}`, `${N.name} lau máu mũi: "Chưa xong đâu. Lần sau tao sẽ mạnh hơn." (${N.w}/${N.st} lần thắng)`, 15] : [`THUA ${N.name.toUpperCase()}`, `${N.name} cười: "Thế thôi à, Hắc Long?" Tin lan khắp ${N.s}.`, -5];
  if (win) { N.done = 1; save.amity[N.s] = Math.min(100, (save.amity[N.s] || 0) + 20); snap(`Kết thúc ân oán với ${N.name}`);
    return ['KẾT THÚC ÂN OÁN', `${N.name} ngồi bệt xuống đường, rồi bật cười: "Cả năm đuổi theo mày… mệt thật. Thôi, coi như bạn." Từ nay ${N.s} thân với bên mình hơn (+20 thân tình).`, 30]; }
  N.carry = 1; return [`${N.name.toUpperCase()} THẮNG CHUNG CUỘC`, `${N.name}: "Năm sau tao còn tới. Món nợ này mày phải trả." Hắn sẽ quay lại năm sau, mạnh hơn.`, -10];
}
const ALUM_AT = [[-12, 37.5], [10, 39], [-1.5, 48], [20, 35.5]].map(([x, z]) => [x, z + SZ]);
const ALUM_TALK = { won: ['Ê Phong! Giờ tao đi làm thêm rồi, chuyện trường tao không xen nữa đâu.', 'Ra trường mới thấy hồi đó đánh nhau vớ vẩn thật. Mày giữ sức nhé.', 'Gặp mày ngoài đường vui ghê. Trường giờ là việc của tụi mày.'],
  foe: ['Ờ… Phong à. Hồi đó thua mày ấm ức lắm, nhưng giờ tao lo ôn đại học rồi.', 'Đừng nhìn tao kiểu đó, tao ra trường rồi, chả phe phái gì nữa.', 'Thôi, chuyện cũ bỏ qua. Ngoài này ai cũng như ai.'] };
function alumToday() { const A = save.alumni || []; if (!A.length || ((save.day * 7919 + 13) % 100) >= 38) return null; return { a: A[(save.day * 31) % A.length], at: ALUM_AT[save.day % ALUM_AT.length] }; } // thỉnh thoảng gặp cựu HS ngoài phố
function alumChat() { const { a } = alumMeet, w = a.won !== false, gift = save.alumGift !== save.day && w;
  const n = gift ? (save.alumGift = save.day, giveItem()) : ''; persist();
  const S = pick(CAMP), tin = campDone(S) ? `${S.s} vẫn chơi thân với bên mình, trùm ${S.boss} hay ra quán nước đầu ngõ.` : `Nghe đồn ${S.s} giờ trùm là ${S.boss}, phó thủ lĩnh ${[0, 1, 2].map((i) => gOf(S, i)).join(', ')} – ${(save.camp[S.s] || 0) ? 'đang cay vì bị đánh' : 'đang lăm le sang đây'}.`;
  menuOpen(`🎓 ${a.name} · cựu học sinh`, `"${pick(ALUM_TALK[w ? 'won' : 'foe'])}"${n ? ` (${a.name} dúi cho Phong 1 ${n}.)` : ''} 📰 Tin ngoài phố: ${tin}`, [['CHÀO ANH', () => {}, true]]); }
function streetHub() { // đầu đường tới các trường + phó thủ lĩnh lảng vảng trong ngõ (sau khi thống nhất Hắc Long)
  for (const r of roadRings) { HUB.group.remove(r); r.geometry.dispose(); } roadRings = []; streetLts = []; alumMeet = alumToday(); nemMeet = nemToday();
  if (nemMeet) { const f = new Fighter({ team: 2, st: MEMBER, x: NEM_AT[0], z: NEM_AT[1], face: Math.PI / 2, look: { ...bossLook({ school: nemMeet.s, color: nemMeet.col || 0x444444, style: nemMeet.style || 'fast' }), scale: 1.1 } }); f.makeLabel(`${nemMeet.name} · đối thủ`, '#ff5a5a'); }
  if (alumMeet) { const { a, at } = alumMeet, f = new Fighter({ team: 2, st: MEMBER, x: at[0], z: at[1], face: rand(0, 6.28), look: { ...(a.look || LOOK_PLAYER), hair: a.hair, band: 0x555555 } });
    f.makeLabel(`${a.name} · cựu HS`, '#9fd0ff'); }
  if (!campOpen()) return;
  for (const R of ROADS) { const S = R.k === 'fin' ? CAMP_FIN : CAMP[R.k], done = R.k === 'fin' ? save.campFin : campDone(S);
    const m = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.65, 32), new THREE.MeshBasicMaterial({ color: done ? 0x3cd65a : R.k === 'fin' && !finOpen() ? 0x777777 : 0xffdf3a, transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(R.x, .05, R.z); HUB.group.add(m); roadRings.push(m);
    if (R.nook && !done) { const d = save.camp[S.s] || 0, i = [0, 1, 2].find((j) => j >= d && !ambOn(S, j)); if (i === undefined) continue;
      const g = gOf(S, i), f = new Fighter({ team: 2, st: MEMBER, x: R.nook[0], z: R.nook[1], face: Math.atan2(-R.out[0], -R.out[1]), look: { ...bossLook({ school: S.s, color: S.col, style: S.style }), scale: 1.06 } });
      for (const k of [-1, 1]) new Fighter({ team: 2, st: MEMBER, x: R.nook[0] + k * 1.2, z: R.nook[1] + 1, face: f.face, look: memberLook({ school: S.s, color: S.col, style: S.style }) });
      f.makeLabel(`${g} · ${S.s.replace(/^THPT /, '')}`, '#ff7a5a'); streetLts.push({ k: R.k, i, x: R.nook[0], z: R.nook[1], out: R.out }); }
  }
}
function roadMenu(R) {
  const pos = new V3(R.x, 0, R.z), out = new V3(R.out[0], 0, R.out[1]);
  if (R.k === 'fin') { const T = 'ĐƯỜNG TÀU – TRUNG TÂM GDTX'; if (save.campFin) return menuOpen(T, `Băng ${CAMP_FIN.s} đã tan. Cả quận yên ổn.`, [['THÔI', () => {}, true]]);
    return menuOpen(T, `Qua đường tàu là ${CAMP_FIN.s} – băng của ${CAMP_FIN.boss}: quân đông gấp đôi trường thường, cầm gậy gộc, ném phấn, đánh lén, có ${CAMP_FIN.gens.length} tướng đánh giỏi (${CAMP_FIN.gens.map((g) => g[0]).join(', ')}). ${finOpen() ? `Liên minh ${allyN() + 1} trường đã sẵn sàng – phản công!` : `Chưa đánh được: ${finLbl()}.`}`,
      [...(finOpen() ? [[`⚔ TRẬN CUỐI – MÀN ${(save.gdx.st || 0) + 1}/5: ${GDX_ST[save.gdx.st || 0][0]}`, () => campGo('fin', pos, out)]] : []), ['THÔI', () => {}, true]]); }
  const S = CAMP[R.k];
  if (campDone(S)) return menuOpen(`ĐƯỜNG TỚI ${S.s.toUpperCase()}`, `${S.s} là đồng minh · thân tình ${amityOf(S)} (${allyTroops(S)[0]} đàn em, ${allyTroops(S)[1]} phó tướng theo khi đánh lớn).`, [['THÔI', () => {}, true]]);
  const n = campNext(S);
  menuOpen(`ĐƯỜNG TỚI ${S.s.toUpperCase()}`, `Trùm ${S.boss} · phó thủ lĩnh: ${[0, 1, 2].map((i) => gOf(S, i) + (ambOn(S, i) ? ' (đang nằm nhà)' : '')).join(', ')}. Bước tiếp: ${stepLbl(S, n)}.`,
    [[`⚔ TIẾN ĐÁNH – bước ${n}/4`, () => campGo(R.k, pos, out)], ['🗡 Đánh úp phó thủ lĩnh…', () => ambMenu()], ['THÔI', () => {}, true]]);
}
function outHub() { // điểm ra phố ở ngoài cổng
  if (outRing) { HUB.group.remove(outRing); outRing.geometry.dispose(); outRing = null; }
  if (!campOpen() || save.campFin) return;
  outRing = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.75, 32), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false }));
  outRing.rotation.x = -Math.PI / 2; outRing.position.set(OUT_AT[0], .05, OUT_AT[1]); HUB.group.add(outRing);
}
const tdOn = () => battle && battle.td && battle.td.stage === 'long' ? battle.td : null; // Long tay đôi trùm trường ngoài (AI vs AI)
function invBossDuel() { // hết đợt 2: trùm trường ngoài ra mặt, thách trùm trường hiện tại tay đôi
  const c = battle.cls, B = W.bounds, cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2, L = battle.longF;
  spawnBoss(c, cx, cz - 2.5); const boss = battle.bossF;
  battle.td = { cx, cz, r: 4.5, boss, L, set: new Set([boss]), stage: null };
  bossIntro(c);
  if (!invBoss() && L && !L.dead && L.state !== 'down') {
    const T = battle.td; T.stage = 'long'; T.set.add(L); boss.duelWith = L; L.duelWith = boss;
    setRing('duel', T.r, 0xffdf3a).position.set(cx, .05, cz);
    L.pos.set(cx, 0, cz + 2); boss.pos.set(cx, 0, cz - 2); L.hp = Math.max(L.hp, L.maxHp * .6); L.faceToward(boss); boss.faceToward(L);
    boss.say(`Trùm trường Hắc Long đâu? Ra đây một chọi một!`, true); setTimeout(() => { if (battle && battle.td) L.say('Tao đây. Mấy đứa lùi ra.', true); }, 1400);
    banner(`${c.boss.toUpperCase()} THÁCH TRÙM TRƯỜNG! LONG vs ${c.boss.toUpperCase()} – không ai được xen vào`, 3);
  } else tdPhong(c.fin ? `${c.boss}: "Lên được tới đây thì một chọi một. Không đứa nào xen vào!"` : invBoss() ? `${c.boss}: "Nghe nói trùm trường giờ là mày? Ra đây!"` : 'Long đã gục từ trước – Phong phải ra đấu!');
}
function tdPhong(msg) {
  const T = battle.td, boss = T.boss; T.stage = 'phong'; boss.duelWith = null; if (T.L) T.L.duelWith = null;
  player.hp = Math.max(player.hp, player.maxHp * .6); // hít một hơi trước khi vào vòng
  startDuel(boss); battle.duel.full = true; battle.duels--; banner(msg, 2.6);
}
function stepTd(dt) {
  const T = tdOn(); if (!T) return;
  for (const f of T.set) { const dx = f.pos.x - T.cx, dz = f.pos.z - T.cz, d = Math.hypot(dx, dz), m = T.r - .4; if (d > m) { f.pos.x = T.cx + dx / d * m; f.pos.z = T.cz + dz / d * m; } }
  const dx = player.pos.x - T.cx, dz = player.pos.z - T.cz, d = Math.hypot(dx, dz) || 1; // Phong đứng ngoài xem
  if (d < T.r + .8) { player.pos.x = T.cx + dx / d * (T.r + .8); player.pos.z = T.cz + dz / d * (T.r + .8); }
  const L = T.L;
  if (L.hp <= L.maxHp * .2) { // Long gục: Phong vào vòng
    L.benched = true; L.aggr = false; L.target = null; L.say('…Phong. Giao cho mày.', true); dropRing('duel');
    T.boss.hp = Math.min(T.boss.maxHp, T.boss.hp + T.boss.maxHp * .3);
    tdPhong(`LONG GỤC! ${T.boss.name} quay sang Phong – tay đôi tiếp đến khi một bên gục!`);
  }
}
function finishInvasion(win) {
  const c = battle.cls, I = save.inv, ups = [];
  if (win) { save.wins++; for (const h of save.team) if (HEROES[h]) addBond(h, false); } else save.losses++;
  save.best = Math.max(save.best, bestCombo);
  const gain = Math.round((win ? 120 : 30) * (1 + .1 * tl('10A')) * (postOf('qs') ? 1.15 : 1));
  for (const h of ['phong', ...save.team]) if (HEROES[h] && giveXp(h, gain)) ups.push(`${HEROES[h].name} lên cấp ${lvOf(h)}!`);
  const P = I.plan || { school: c.id }; I.plan = null; I.next = save.day + 7 + Math.floor(Math.random() * 4);
  let t;
  if (win) {
    I.beat[c.id] = (I.beat[c.id] || 0) + 1; I.n++;
    save.items.milk = Math.min(3, save.items.milk + 1); save.items.bread = Math.min(3, save.items.bread + 1); sqs().phong.push({ x: 1, h: 0 }, { x: 1, h: 0 });
    const fs = battle.allies || [];
    for (const f of fs) { addRel(f, 12); if (vasOf(f)) addVl(f, 10); }
    for (const cl of CLASSES.filter(active)) addLoyal(cl.id, 6);
    t = `Đánh bật ${c.id} khỏi THPT Hắc Long! Chiến lợi phẩm: 1 trà sữa, 1 bánh mì, 2 đứa bên đó xin theo làm cận vệ Phong (+2 lính).`;
    if (fs.length) t += ` CẢ TRƯỜNG ĐOÀN KẾT: ${fs.map((f) => FACS[f].name).join(', ')} quý Phong hơn (quan hệ +12${fs.some(vasOf) ? ', chư hầu trung thành +10' : ''}).`;
    t += ' Lớp phe mình tình thân ↑.';
    t += amityUp(win);
    if (save.anti) { t += ` Liên minh chống Phong tan rã – vừa đứng chung một chiến tuyến thì ai còn bụng đánh nhau.`; save.anti = null; }
    if (I.beat[c.id] >= 3) t += ` ${c.id} thua 3 lần, từ nay không dám bén mảng tới nữa.`;
    else t += ` (${c.id} đã thua ${I.beat[c.id]}/3 lần.)`;
    t += facNews(`Cả trường THPT Hắc Long đánh bật ${c.id} khỏi cổng!`);
  } else t = invPenalty(P, false);
  const lw = win && battle.td && battle.td.stage === 'long';
  if (lw) { t = `Long hạ trùm ${c.id} trong vòng tay đôi – cả trường bàn tán về Long, Phong chỉ được một nửa tiếng. ` + t; for (const cl of CLASSES.filter(active)) addLoyal(cl.id, -3); t += ' (Có Long ra mặt, lớp phe mình chỉ +3.)'; }
  t = afterMain(win) + ' ' + t;
  t += fameChange(Math.round((battle.fameD + (win ? 25 : -10)) * (lw ? .5 : 1)));
  persist();
  $('endTitle').textContent = win ? 'GIỮ ĐƯỢC TRƯỜNG!' : 'CỔNG TRƯỜNG THẤT THỦ…'; $('end').classList.remove('finale');
  $('endText').textContent = t + ` +${gain} kinh nghiệm cho Phong và các tướng.` + (ups.length ? ' ' + ups.join(' ') : '');
  show('end', true);
}
function finishDefense(win) {
  const c = battle.cls, id = c.defId, ups = [];
  if (win) { save.wins++; for (const h of save.team) if (HEROES[h]) addBond(h, false); } else save.losses++;
  save.best = Math.max(save.best, bestCombo);
  const gain = Math.round((win ? 50 : 20) * (1 + .1 * tl('10A')) * (postOf('qs') ? 1.15 : 1));
  for (const h of ['phong', ...save.team]) if (HEROES[h] && giveXp(h, gain)) ups.push(`${HEROES[h].name} lên cấp ${lvOf(h)}!`);
  let t;
  if (c.reclaim) {
    if (win) { delete save.lost[id]; save.loyal[id] = 30; }
    t = win ? `Giành lại ${id}! ${HEROES[id].name}, đội lính và 2 phó tướng quay về phe bạn.` : `${c.boss} vẫn giữ ${id}. Gom quân rồi quay lại!`;
    t += collectFund(win) + raidTick(id);
  } else {
    if (win) { save.raid = null; addLoyal(id, 15); }
    t = win ? `Giữ được ${id}! ${c.boss} bỏ chạy. Cả lớp ăn mừng.` : `Không giữ nổi ${id}…`;
    t += collectFund(win);
    if (!win) t += raidTick();
  }
  touchCls(id); t = afterMain(win) + ' ' + t;
  t += fameChange(battle.fameD + (win ? 10 : -10));
  persist();
  $('endTitle').textContent = win ? (c.reclaim ? 'GIÀNH LẠI LỚP!' : 'GIỮ ĐƯỢC LỚP!') : 'THUA RỒI…'; $('end').classList.remove('finale');
  $('endText').textContent = t + ` +${gain} kinh nghiệm cho Phong và các tướng.` + (ups.length ? ' ' + ups.join(' ') : '');
  show('end', true);
}
// --- Căn cứ lớp: vào không phải đánh, tướng đứng bục, luyện bao cát ---
let baseCls = null, baseHero = null, bag = null;
const BAG_LOOK = { shirt: 0x8a6a3a, jacket: 0x7a5a2a, pants: 0x6a4a22, skin: 0x9a7a4a, hair: 0x5a3a1a, scale: 1.15 };
function menuOpen(name, info, items) { // dùng chung khung menu tướng
  mode = 'menu'; setHud(null);
  $('npcName').textContent = name; $('npcInfo').textContent = info;
  const box = $('npcBtns'); box.innerHTML = '';
  for (const [label, fn, ghost] of items) { const b = document.createElement('button'); b.textContent = label; if (ghost) b.className = 'ghost'; b.onclick = () => { closeMenu(); fn(); }; box.appendChild(b); }
  show('npcMenu', true);
}
// --- Tình thân lớp thuộc hạ: lớp nhờ việc, phân xử hai lớp, liên hoan cuối tuần, tặng quà ---
const myCls = () => CLASSES.filter((c) => active(c) && HEROES[c.id]);
const CREQ = {
  item: ['Đòi lại đồ bị trường ngoài lấy', 'Bọn {s} giật cặp của bạn lớp em ở cổng sau. Anh đi cùng em lấy lại nhé.'],
  guard: ['Bảo vệ bạn bị trường ngoài chặn', 'Bạn lớp em tan học cứ bị bọn {s} chặn đường. Anh ra mặt một lần cho chúng nó biết.'],
  kem: ['Kèm cặp mấy đứa mới vào lớp', 'Lớp em có mấy đứa mới, chưa biết đỡ đòn là gì. Anh dạy chúng nó vài đường được không?'],
};
const DISPUTES = ['chỗ ngồi ở căng tin', 'giờ đá sân bóng', 'góc cầu thang tầng 2', 'bàn bóng bàn', 'chỗ để xe'];
function clsTick() { // đầu ngày: lớp nhờ việc, hai lớp cãi nhau
  let t = ''; const R = save.creq, D = save.dispute, L = myCls();
  const J = save.creqJob; if (J && J.day < save.day) { save.creqJob = null; t += creqReward(J.id, J.by, J.type, true); }
  if (R && save.day - R.day >= 2) { save.creq = null; addLoyal(R.id, -8); t += ` 😞 ${R.id} buồn vì việc nhờ bị bỏ quên (tình thân giảm).`; }
  else if (!R && L.length && Math.random() < .5) {
    const c = pick(L), type = pick(Object.keys(CREQ)), [s, col] = pick(RIVALS.schools);
    save.creq = { id: c.id, type, s, col, style: pick(RIVALS.styles), day: save.day };
    t += ` 📋 ${c.id} nhờ Phong: ${CREQ[type][0].toLowerCase()} – ghé cửa lớp ${c.id} để tự làm hoặc giao cho một tướng (để quá 2 ngày lớp sẽ buồn).`;
  }
  if (D && save.day - D.day >= 3) { save.dispute = null; addLoyal(D.a, -3); addLoyal(D.b, -3); t += ` ⚖ ${D.a} và ${D.b} cãi nhau mãi không ai phân xử (cả hai −3).`; }
  else if (!D && L.length >= 2 && Math.random() < .35) {
    const a = pick(L), b = pick(L.filter((x) => x !== a));
    save.dispute = { a: a.id, b: b.id, what: pick(DISPUTES), day: save.day };
    t += ` ⚖ ${a.id} và ${b.id} tranh nhau ${save.dispute.what} – ghé cửa một trong hai lớp để phân xử.`;
  }
  if (wd() === 6 && L.length) t += ' 🎉 Chủ nhật: bấm nút giờ để tổ chức liên hoan cho các lớp.';
  return t;
}
// thưởng việc nhờ: kinh nghiệm cho người làm, +1 tim tướng lớp nhờ, lớp gửi thêm 1 lính, danh tiếng
function creqReward(cid, by, type, later) {
  const H = HEROES[by], xp = by === 'phong' ? 20 : 35; giveXp(by, xp); if (by !== 'phong') for (const x of sqs()[by] || []) if (x.h <= 0) x.x++;
  const hb = addBond(cid, false), sol = sqAdd(cid, 1), fm = fameChange(5);
  const who = by === 'phong' ? 'Phong' : H.name, what = CREQ[type][0].toLowerCase();
  return ` ${later ? '📋' : ''} ${who} ${later ? 'đã lo xong' : 'lo xong'} việc ${cid} nhờ (${what}): +${xp} kinh nghiệm cho ${who}${by !== 'phong' ? ' và lính đi cùng' : ''}, ${HEROES[cid] ? HEROES[cid].name : cid} ${hb ? '+1 tim' : 'đã đủ 5 tim'}${sol ? `, ${cid} gửi thêm 1 lính` : ''}.${fm}`;
}
const creqCan = (cid) => [...pals(), ...ALL.filter(active).map((c) => c.id)].filter((id) => HEROES[id] && heroFit(id) && !((save.inj || {})[id]) && (save.busy || {})[id] !== save.day);
function creqStart() {
  const R = save.creq; if (!R) return; const c = CLASSES.find((x) => x.id === R.id);
  if (baseCls) { baseCls = null; enterHub(); mode = 'hub'; setHud('hub'); } // nhận việc trong căn cứ: ra cửa lớp rồi mới đi làm
  const line = CREQ[R.type][1].replace('{s}', R.s);
  talk([[c.id, line]], () => {
    const can = creqCan(c.id);
    menuOpen(`📋 VIỆC ${c.id} NHỜ: ${CREQ[R.type][0].toUpperCase()}`, `Tự đi làm (${R.type === 'kem' ? 'tốn 1 buổi' : 'đánh một trận ngoài sân'}), hoặc giao cho một tướng khoẻ: tướng đó lo trong hôm nay, không ra trận hôm nay, sáng mai báo kết quả (luôn xong việc). Thưởng: kinh nghiệm cho người làm, ${HEROES[c.id].name} +1 tim, ${c.id} gửi thêm 1 lính, danh tiếng.`,
      [['💪 PHONG TỰ ĐI', () => creqSelf(c, R, line)], ...can.slice(0, 8).map((id) => [`👉 Giao ${HEROES[id].name} · cấp ${lvOf(id)} · ${(sqs()[id] || []).filter((x) => x.h <= 0).length} lính`, () => {
        creqGive(c.id, id); }]), ...(can.length ? [] : [['(Không tướng nào rảnh và khoẻ)', () => creqStart(), true]]), ['ĐỂ SAU', () => {}, true]]);
  }, c);
}
function creqSelf(c, R, line) {
  if (R.type === 'kem') {
    talk([['phong', 'Đưa chúng nó ra đây. Đỡ trước, đánh sau.']], () => {
      save.creq = null; const t = creqReward(c.id, 'phong', 'kem'); passSlot(); persist();
      menuOpen('KÈM CẶP XONG', `Mấy đứa mới ${c.id} tập với Phong hết một buổi.` + t + takeDay(), [['ĐI TIẾP', () => enterHub()]]);
    }, c); return;
  }
  talk([['phong', 'Đi.']], () => startHubFight('favor', { type: 'school', cls: c.id, guard: R.type === 'guard', school: R.s, col: R.col, style: R.style }, player.pos.clone()), c);
}
function disputeMenu() {
  const D = save.dispute; if (!D) return;
  const done = (txt) => { save.dispute = null; persist(); menuOpen('PHÂN XỬ XONG', txt, [['ĐI TIẾP', () => {}]]); };
  menuOpen(`⚖ ${D.a} – ${D.b}`, `${D.a} và ${D.b} tranh nhau ${D.what}, cãi tới tai Phong. Xử cho bên nào thì bên đó nể (+8), bên kia hậm hực (−4). Hoặc bắt hai lớp tay đôi phân thắng thua cho phục nhau (+5 cả hai, tốn 1 buổi).`, [
    [`Xử cho ${D.a}`, () => { addLoyal(D.a, 8); addLoyal(D.b, -4); done(`${D.a} được ${D.what} (+8). ${D.b} hậm hực (−4).`); }],
    [`Xử cho ${D.b}`, () => { addLoyal(D.b, 8); addLoyal(D.a, -4); done(`${D.b} được ${D.what} (+8). ${D.a} hậm hực (−4).`); }],
    ['Bắt tay đôi phân thắng thua', () => { addLoyal(D.a, 5); addLoyal(D.b, 5); passSlot(); const w = pick([D.a, D.b]);
      done(`Hai lớp cử người tay đôi trước mặt Phong. ${w} thắng, bên kia bắt tay chịu thua. Cả hai lớp đều phục (+5).` + takeDay()); }],
    ['Để sau', () => {}, true]]);
}
function partyMenu() { // chủ nhật: góp trà sữa/bánh mì liên hoan, mỗi món tình thân ↑ mọi lớp
  const L = myCls(), it = save.items;
  const use = (k, nm) => { it[k]--; save.party = save.day; for (const c of L) addLoyal(c.id, 4); persist(); banner(`🎉 ${nm} cho cả phe – mọi lớp tình thân ↑`, 1.8); partyMenu(); };
  menuOpen('🎉 LIÊN HOAN CUỐI TUẦN', `Chủ nhật, Phong gọi các lớp phe mình (${L.map((c) => c.id).join(', ')}) ra quán liên hoan. Mỗi món góp: mọi lớp tình thân ↑. Đang có ${it.milk} trà sữa, ${it.bread} bánh mì.`, [
    ...(it.milk ? [['Góp 1 trà sữa (+4 mọi lớp)', () => use('milk', 'Trà sữa')]] : []),
    ...(it.bread ? [['Góp 1 bánh mì (+4 mọi lớp)', () => use('bread', 'Bánh mì')]] : []),
    ['XONG', () => {}, true]]);
}
function giftCls(c, k) { save.items[k]--; addLoyal(c.id, 8); persist(); banner(`Tặng ${k === 'milk' ? 'trà sữa' : 'bánh mì'} cho ${c.id} – tình thân ↑`, 1.8); }
function baseDoorMenu(d) {
  const c = d.cls; lastDoor = d;
  const R = save.creq, D = save.dispute, ex = [];
  if (R && R.id === c.id) ex.push([`📋 VIỆC NHỜ: ${CREQ[R.type][0]} (+12)`, creqStart]);
  if (D && (D.a === c.id || D.b === c.id)) ex.push([`⚖ PHÂN XỬ ${D.a} – ${D.b}`, disputeMenu]);
  if (save.items.milk) ex.push(['🎁 Tặng trà sữa (+8)', () => giftCls(c, 'milk')]);
  if (save.items.bread) ex.push(['🎁 Tặng bánh mì (+8)', () => giftCls(c, 'bread')]);
  menuOpen(`${c.id} · ${c.name}`, `Căn cứ phe mình · ${loyalTxt(c.id)} (≥4 tim thỉnh thoảng biếu đồ ăn, 0–1 tim dễ bị đánh). Bài luyện: ${TRAIN[c.id][0]} – cấp ${save.train[c.id] || 0}/5 (mỗi cấp ${TRAIN[c.id][1]}).`,
    [['VÀO CĂN CỨ', () => enterBase(c)], ...ex, [`ĐỘI QUÂN (${sqs()[c.id] ? sqs()[c.id].length : 0}/${sqCap(c.id)})`, () => sqMenu(c.id)], ['ĐẤU TẬP LẠI', () => openSelect(d)], ['THÔI', () => {}, true]]);
}
function enterBase(c) {
  setTimeout(() => tip('base', 'Căn cứ lớp: luyện quân (bao cát), ghé mỗi ngày tình thân với tướng lớp tăng dần. Lớp còn ít tim dễ bị cướp.'), 1500);
  if (save.visit[c.id] !== save.day) { save.visit[c.id] = save.day; addLoyal(c.id, 5); persist(); }
  touchCls(c.id); baseCls = c; battle = null; setWorld(ARENA); playMusic('hub'); setBoard(c.id);
  clearFighters(); clearRings(); clearItems(); popsEl.innerHTML = ''; freeze = shake = 0; show('bossBar', false);
  player = new Fighter({ ...playerOpts(), x: AWX + 1.4, z: ADOORS[1], face: Math.PI / 2 });
  baseHero = new Fighter({ team: 2, st: MEMBER, x: 0, z: ZB + 2.6, face: 0, look: HEROES[c.id].look });
  baseHero.makeLabel(`${HEROES[c.id].name} · ${TRAIN[c.id][0]}`, '#ffdf3a');
  [[-8.6, -11.4], [8.6, -9.6], [HLX, -5], [HLX, 2]].forEach(([x, z]) => new Fighter({ team: 2, st: MEMBER, x, z, face: Math.PI, look: factionLook() }));
  bag = new Fighter({ team: 2, st: MEMBER, x: 0, z: -3, face: 0, look: BAG_LOOK }); bag.makeLabel('Bao cát', '#c9a26b');
  stations = [{ x: 0, z: ZB + 2.6, t: () => `[J] Luyện ${TRAIN[c.id][0]} · cấp ${save.train[c.id] || 0}/5`, fn: trainMenu }, EXIT_ST];
  mode = 'base'; setHud('hub');
  banner(`Căn cứ ${c.id} – lại gần ${HEROES[c.id].name} để luyện`, 2.5);
}
let stations = [];
const EXIT_ST = { x: ADOOR[0], z: ADOOR[1], t: () => '[J] Ra sân trường', fn: () => leaveBase() };
function baseNear() { let b = null, bd = 2.4; for (const s of stations) { const d = Math.hypot(player.pos.x - s.x, player.pos.z - s.z); if (d < bd) { bd = d; b = s; } } return b; }
function baseAct() { const n = baseNear(); if (n) n.fn(); }
function leaveBase() { baseCls = null; enterHub(); mode = 'hub'; setHud('hub'); }
function stepBase(dt) {
  const inp = readInput();
  moveFree(player, inp, dt);
  for (const f of fighters) f.update(dt);
  separate();
  const n = baseNear(), pr = $('prompt');
  if (n) { pr.textContent = n.t(); pr.classList.remove('lock'); show('prompt', true); }
  else show('prompt', false);
  if (inp.interact && n) { baseAct(); return; }
  $('hpFill').style.width = '100%';
  $('fameTxt').textContent = `Căn cứ ${baseCls.id} · ${loyalTxt(baseCls.id)}`;
}
function trainMenu() {
  const c = baseCls, T = TRAIN[c.id], lv = save.train[c.id] || 0, td = (save.trainDay || {})[c.id] === save.day;
  const items = [];
  if (lv < 5 && !td) items.push(['LUYỆN (1 buổi)', startTrain]);
  items.push(['THÔI', () => {}, true]);
  menuOpen(`${HEROES[c.id].name} · ${T[0]}`, `Cấp luyện ${lv}/5 — mỗi cấp: ${T[1]}. ` + (lv >= 5 ? 'Đã luyện tối đa.' :
    td ? 'Hôm nay lớp đã luyện rồi, mai quay lại.' : `Lên cấp ${lv + 1}: luyện 1 buổi, đánh bao cát đạt ${trainNeed(lv)} điểm trong 20 giây (đá, đấm thứ 3 tính 2 điểm). Mỗi ngày luyện 1 lần.`), items);
}
function bagMenu() {
  const done = save.drillDay === save.day, n = sqs().phong.length;
  menuOpen(`BAO CÁT LỚP ${HOME.id}`, `Góc kỹ năng của Phong, và chỗ Phong tự rèn ${n} cận vệ: tập trận giả 20 giây với bao cát – điểm càng cao cận vệ càng nhiều kinh nghiệm (20 điểm +1, 40 điểm +2, 60 điểm +3). Mỗi ngày 1 lần, tốn 1 buổi.`,
    [[`KỸ NĂNG (${skillFree()} điểm)`, openSkills], ...['phong', ...pals()].map((id) => [`${id === 'phong' ? 'CẬN VỆ' : 'ĐỘI ' + HEROES[id].name.toUpperCase()} (${sqs()[id].length}/${sqCap(id)})`, () => sqMenu(id)]), [done ? '✓ Hôm nay đã rèn cận vệ' : 'RÈN CẬN VỆ (1 buổi)', () => { if (!done) guardDrill(); else bagMenu(); }, done], ['THÔI', () => {}, true]]);
}
function guardDrill() {
  save.drillDay = save.day; passSlot(); persist();
  for (const f of fighters.slice()) if (f.team === 2) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
  bag = new Fighter({ team: 1, st: { hp: 9999, atk: 1, def: 10, spd: 10, sta: 10, spi: 10 }, x: 0, z: -3, face: 0, look: BAG_LOOK }); bag.bag = true; bag.poise = true;
  const n = Math.min(6, sqs().phong.length);
  for (let i = 0; i < n; i++) { const g = new Fighter({ team: 2, st: MEMBER, x: (i % 2 ? 1 : -1) * (1.6 + (i >> 1) * 1.1), z: -1.8 - (i >> 1) * .4, face: Math.PI, look: { ...factionLook(), band: uniBand() } }); g.say(i ? '' : 'Anh Phong làm mẫu đi!', true); }
  player.pos.set(0, 0, -1.2); player.face = Math.PI; player.set('idle'); player.stam = player.staMax;
  combo = comboT = bestCombo = 0;
  battle = { hub: 'train', cls: HOME, train: { t: 20, pts: 0, need: 9999, lv: 0, guard: true, at: [0, -3] }, queue: 0, q0: 0, lt: true, maxAlive: 0, sw: false, heroRes: [], ltRes: [], heroSlot: 3, ltSlot: 0,
    bossF: null, over: false, calls: 2, reserve: 0, callCd: 0, cmdT: 1e9, rushT: 0, phase: 1, first: false, duels: 2, barkT: 1e9, miniT: 1e9, fameD: 0, shame: 0, furyT: 0 };
  mode = 'battle'; setHud('battle'); show('prompt', false);
  banner('Tập trận giả: đánh bao cát 20 giây làm mẫu cho cận vệ!', 2.2);
}
function startTrain() {
  const c = baseCls, lv = save.train[c.id] || 0;
  (save.trainDay || (save.trainDay = {}))[c.id] = save.day; passSlot(); persist();
  bag.remove(); fighters.splice(fighters.indexOf(bag), 1);
  bag = new Fighter({ team: 1, st: { hp: 9999, atk: 1, def: 10, spd: 10, sta: 10, spi: 10 }, x: 0, z: -3, face: 0, look: BAG_LOOK });
  bag.bag = true; bag.poise = true;
  player.pos.set(0, 0, -1.2); player.face = Math.PI; player.set('idle'); player.stam = player.staMax;
  combo = comboT = bestCombo = 0;
  battle = { hub: 'train', cls: c, train: { t: 20, pts: 0, need: trainNeed(lv), lv }, queue: 0, q0: 0, lt: true, maxAlive: 0, sw: false, heroRes: [], ltRes: [], heroSlot: 3, ltSlot: 0,
    bossF: null, over: false, calls: 2, reserve: 0, callCd: 0, cmdT: 1e9, rushT: 0, phase: 1, first: false, duels: 2, barkT: 1e9, miniT: 1e9, fameD: 0, shame: 0, furyT: 0 };
  mode = 'battle'; setHud('battle'); show('prompt', false);
  banner(`Đánh bao cát: ${battle.train.need} điểm trong 20 giây!`, 2);
}
function endTrain(ok) {
  if (battle.train.dojo) { endDojo(ok); return; }
  if (battle.train.guard) { const T = battle.train, g = T.pts >= 60 ? 3 : T.pts >= 40 ? 2 : T.pts >= 20 ? 1 : 0; let up = 0;
    for (const x of sqs().phong) { const b = sqStar(x); x.x += g; if (sqStar(x) > b) up++; }
    persist(); sfx('win'); banner('HẾT GIỜ!', 1);
    setTimeout(() => { if (mode !== 'battle') return; mode = 'end'; setHud(null); $('end').classList.remove('finale');
      $('endTitle').textContent = g ? 'CẬN VỆ RÈN XONG!' : 'CẬN VỆ CHƯA HỌC ĐƯỢC GÌ…';
      $('endText').textContent = `${T.pts} điểm. ` + (g ? `Mỗi cận vệ +${g} kinh nghiệm${up ? `, ${up} người lên hạng` : ''}.` : 'Dưới 20 điểm – mai làm mẫu dồn dập hơn.') + takeDay();
      show('end', true); }, 900); return; }
  const c = baseCls, T = battle.train;
  if (ok) { save.train[c.id] = T.lv + 1; addLoyal(c.id, 5); }
  persist(); sfx(ok ? 'win' : 'block');
  banner(ok ? 'ĐẠT!' : 'HẾT GIỜ!', 1);
  setTimeout(() => {
    if (mode !== 'battle') return;
    mode = 'end'; setHud(null); $('end').classList.remove('finale');
    $('endTitle').textContent = ok ? 'LUYỆN XONG!' : 'CHƯA ĐẠT…';
    $('endText').textContent = ok ? `${TRAIN[c.id][0]} lên cấp ${T.lv + 1}/5: ${TRAIN[c.id][1]} (cộng dồn). ${T.pts} điểm.` :
      `Mới được ${T.pts}/${T.need} điểm. Mai luyện lại – đánh dồn dập hơn, dùng đá để được 2 điểm.`;
    show('end', true);
  }, 900);
}
// --- Quỹ phe: xây cơ sở vật chất, mua đồ căng tin ---
function openFund() {
  show('board', false); mode = 'fund'; setHud(null); $('fundH').textContent = 'HẬU CẦN PHE';
  $('fundSub').textContent = `Trường học không có tiền: cơ sở do các lớp phe mình góp công dựng (đủ số lớp, tốn 1 buổi). Đồ ăn: trà sữa ${save.items.milk}/3, bánh mì ${save.items.bread}/3 – có từ chiến lợi phẩm, căng tin, lớp biếu.`;
  const list = $('fundList'); list.innerHTML = '';
  const row = (title, sub, btn, fn, dim) => {
    const el = document.createElement('div'); el.className = 'rk' + (dim ? ' lock' : '');
    const t = document.createElement('div'), nm = document.createElement('b'), sm = document.createElement('small');
    nm.textContent = title; sm.textContent = sub; t.append(nm, document.createElement('br'), sm); el.appendChild(t);
    if (btn) { const b = document.createElement('button'); b.textContent = btn; b.disabled = !fn; if (fn) b.onclick = () => { fn(); persist(); openFund(); }; el.appendChild(b); }
    list.appendChild(el);
  };
  for (const k in BUILD) {
    const [nm, cost, desc] = BUILD[k], has = save.build[k];
    row(`${has ? '✓ ' : ''}${nm}`, desc + (has ? '' : ` · cần ${cost} lớp (đang có ${wonCount()})`), has ? null : 'DỰNG', wonCount() >= cost ? () => { facBuild(k); } : null, !has);
  }
  for (const k in ITEM) row(`${ITEM[k][0]} · đang có ${save.items[k]}/3`, k === 'milk' ? 'Tự uống đầu trận lớn: đầy nộ ngay' : 'Tự ăn khi Phong dưới 25% máu: hồi 40% (1 cái mỗi trận)', null, null);
  const hs = hurtN(), hl = save.hurtLt.length;
  if (hs || hl) row(`🩹 Phòng y tế: ${hs} lính, ${hl} phó tướng đang nằm`, save.build.clinic ? 'Ngồi trông 1 buổi là chữa hết' : 'Dựng phòng y tế để nằm ít hơn và chữa nhanh được', save.build.clinic ? 'TRÔNG 1 BUỔI' : null, save.build.clinic ? () => { sqHeal(); save.hurtLt = []; save.inj = {}; useSlot('Cả phe khoẻ lại'); } : null);
  for (const c of CLASSES.filter(isWon)) {
    const st = save.lost[c.id] ? ' · ⚠ đang bị chiếm' : save.raid && save.raid.id === c.id ? ' · 🔥 đang bị đánh' : '';
    row(`${c.id} · ${TRAIN[c.id][0]} cấp ${save.train[c.id] || 0}/5 · ${loyalTxt(c.id)}`, `Mỗi cấp ${TRAIN[c.id][1]} — vào căn cứ ${c.id} để luyện` + st, null, null, !active(c));
  }
  show('fund', true);
}
function facBuild(k) { save.build[k] = 1; useSlot(`Các lớp góp công dựng xong ${BUILD[k][0]}`); if (typeof updateFac === 'function' && W === HUB) updateFac(); }
function closeFund() { if (mode !== 'fund') return; show('fund', false); mode = baseCls ? 'base' : 'hub'; setHud('hub'); $('fameTxt').textContent = `"${titleOf()}" · Danh tiếng ${save.fame}`; }
$('fundClose').onclick = closeFund;
$('fundBtn').textContent = 'HẬU CẦN';
$('fundBtn').onclick = () => { if (mode === 'board') openFund(); };
$('moleBtn').onclick = () => { if (mode === 'board') accuseMenu(); };

// ---------- Học sinh thường: bảo kê, việc vặt, hộ tống (kiếm quỹ phe) ----------
const STUDENTS = [['Lan', '10D', 1], ['Huy', '10E', 0], ['Mai', '10G', 1], ['Đức', '11E', 0], ['Thảo', '11G', 1], ['Nam', '11H', 0], ['Hà', '12E', 1], ['Bình', '12G', 0]];
const STU_SPOTS = [[-8, 10], [6, 8], [-14, -6], [12, 6], [0, 2], [-4, -12], [8, -10], [14, 12], [-15, 8], [3, -15], [-10, -1], [10, -3], [-40, -3], [-52, 16], [-38, -14], [-6, 24.5], [12, 24.8], [31, 14], [-26, 19]];
const STU_KINDS = ['bully', 'bike', 'escort'];
const PROT_MAX = 8, PROT_FEE = 3;
let pendingBet = 0, jobMesh = null, moleMesh = null;
const stuNpcs = [];
const stuLook = (i) => ({ ...UNI_HL, skin: SKINS[i % 3], hair: STUDENTS[i][2] ? 0x2a1a10 : 0x111111, longHair: !!STUDENTS[i][2], scale: .92 });
function thugCls(B) { // đám gây sự: lớp chưa thu phục hoặc trường khác
  if (!B) { const foes = CLASSES.filter((c) => !isWon(c)), [school, col] = pick(RIVALS.schools); B = foes.length && Math.random() < .5 ? { by: pick(foes).id } : { school, col, style: pick(RIVALS.styles) }; }
  const A = CLASSES.find((c) => c.id === B.by);
  return { id: A ? A.id : B.school, name: 'Gây sự', grade: A ? A.grade : 11, style: A ? A.style : B.style, color: A ? A.color : B.col, hair: 0x111111, boss: 'Đầu trò', tip: '' };
}
const stuName = (i) => `${STUDENTS[i][0]} (${STUDENTS[i][1]})`;
function stuTick() { // sau mỗi trận lớn: phí bảo kê, ai bị bắt nạt, việc vặt, hộ tống
  const S = save.stu; let t = '';
  if (S.bully) {
    S.bully.n++;
    if (S.prot.includes(S.bully.i)) { S.prot = S.prot.filter((x) => x !== S.bully.i); t += ` 😢 ${stuName(S.bully.i)} bị bắt nạt mà phe mình bỏ mặc, thôi không nhờ bảo kê nữa.` + fameChange(-5); S.bully = null; }
    else if (S.bully.n >= 3) S.bully = null;
  }
  if (S.prot.length >= 2) t += ` 🛡 ${S.prot.length} học sinh được phe che chở kể tốt về Phong.` + fameChange(Math.floor(S.prot.length / 2));
  const free = () => STUDENTS.map((_, i) => i).filter((i) => !(S.bully && S.bully.i === i) && !(S.job && S.job.giver === i) && !(S.escort && S.escort.i === i));
  if (!S.bully && !(save.rule && save.rule.k === 'nobully') && Math.random() < .4) {
    const i = pick(free()), foes = CLASSES.filter((c) => !isWon(c)), [school, col] = pick(RIVALS.schools);
    S.bully = { i, n: 0, ...(foes.length && Math.random() < .6 ? { by: pick(foes).id } : { school, col, style: pick(RIVALS.styles) }) };
    t += ` 📢 ${stuName(S.bully.i)} đang bị bắt nạt ngoài sân!`;
  }
  if (!S.job && Math.random() < .35) {
    const L = free().filter((i) => !S.scared.includes(i)), type = pick(['find', 'letter', 'bike']);
    if (L.length) { const to = pick(roster()), sp = pick(STU_SPOTS); S.job = { type, giver: pick(L), on: 0, got: 0, to, x: sp[0] + rand(-2, 2), z: sp[1] + rand(-2, 2), item: pick(['ví', 'đồng hồ', 'thẻ học sinh', 'tai nghe']) }; }
  }
  if (!S.escort && Math.random() < .25) { const L = free().filter((i) => !S.scared.includes(i)); if (L.length) S.escort = { i: pick(L), on: 0 }; }
  return t;
}
const JOB_TXT = (J) => ({ find: `tìm giúp ${J.item} đánh rơi trên sân (+15)`, letter: `đưa thư cho ${HEROES[J.to] ? HEROES[J.to].name : 'Tùng Béo'} (+10)`, bike: 'đuổi đám phá nhà xe (+20)' }[J.type]);
function stuPrompt(i) {
  const S = save.stu, n = STUDENTS[i][0];
  if (S.bully && S.bully.i === i) return `[J] ${n} bị bắt nạt – ra tay!`;
  if (S.escort && S.escort.i === i && !S.escort.on) return `[J] ${n} ❗ nhờ đưa ra cổng`;
  if (S.job && S.job.giver === i) return S.job.type === 'find' && S.job.got ? `[J] Trả ${S.job.item} cho ${n}` : `[J] ${n} ❗ ${S.job.on ? 'đang chờ' : 'có việc nhờ'}`;
  return `[J] ${stuName(i)}` + (S.prot.includes(i) ? ' · được bảo kê' : S.scared.includes(i) ? ' · sợ phe mình' : '');
}
function spawnStudents() {
  stuNpcs.length = 0; const S = save.stu;
  if (jobMesh) { if (jobMesh.parent) jobMesh.parent.remove(jobMesh); jobMesh = null; }
  if (moleMesh) { if (moleMesh.parent) moleMesh.parent.remove(moleMesh); moleMesh = null; }
  if (save.mole && !save.mole.got.paper) { moleMesh = new THREE.Mesh(new THREE.BoxGeometry(.35, .05, .45), new THREE.MeshBasicMaterial({ color: 0xffffff })); moleMesh.position.set(save.mole.px, .2, save.mole.pz); HUB.group.add(moleMesh); }
  if (closedNow()) return; // trường vắng: không còn học sinh trong sân
  STUDENTS.forEach((st, i) => {
    if (S.escort && S.escort.i === i && S.escort.on) S.escort.on = 0; // vào lại sân thì đứng chờ
    const sp = pick(STU_SPOTS), f = new Fighter({ team: 2, st: MEMBER, x: sp[0] + rand(-1, 1), z: sp[1] + rand(-1, 1), face: rand(0, 6), look: stuLook(i) });
    f.stu = { i, spot: sp, wait: rand(3, 8) }; stuNpcs.push(f);
    const bul = S.bully && S.bully.i === i, ask = (S.job && S.job.giver === i) || (S.escort && S.escort.i === i);
    f.makeLabel(bul ? `${st[0]} – Bị bắt nạt!` : ask ? `${st[0]} ❗` : st[0], bul ? '#ff5a4a' : ask ? '#ffdf3a' : '#9fd0ff'); f.labelOn = f.stu.always = !!(bul || ask);
    if (bul) { const c = thugCls(S.bully); f.stu.thugs = [-1, 0, 1].map((k) => new Fighter({ team: 2, st: MEMBER, x: f.pos.x + k * 1.2, z: f.pos.z - 1.3, face: 0, look: memberLook(c) })); }
  });
  const J = S.job;
  if (J && J.type === 'find' && J.on && !J.got) {
    jobMesh = new THREE.Mesh(new THREE.BoxGeometry(.4, .25, .3), new THREE.MeshBasicMaterial({ color: 0xffee55 }));
    jobMesh.position.set(J.x, .2, J.z); HUB.group.add(jobMesh);
  }
}
function stepStudents(dt) {
  const S = save.stu;
  for (const f of stuNpcs) {
    const n = f.stu, dp = f.pos.distanceTo(player.pos);
    f.labelOn = n.always || dp < 6;
    if (n.thugs) { f.vel.set(0, 0, 0); for (const g of n.thugs) g.turnToward(f.pos.clone().sub(g.pos), dt, 4); f.turnToward(n.thugs[1].pos.clone().sub(f.pos), dt, 4); continue; }
    if (S.escort && S.escort.on && S.escort.i === n.i) {
      walkTo(f, player.pos.x + 1.2, player.pos.z + 1.2, dt, 3.6);
      if (player.pos.z > 5 && mode === 'hub') { startHubFight('escort', n.i, player.pos.clone()); return; }
      continue;
    }
    if (walkTo(f, n.spot[0], n.spot[1], dt, 1.8) && (n.wait -= dt) <= 0) { const p = pick(STU_SPOTS); n.spot = [p[0] + rand(-1, 1), p[1] + rand(-1, 1)]; n.wait = rand(5, 10); }
    if (dp < 2.5) f.turnToward(player.pos.clone().sub(f.pos), dt, 6);
  }
  const J = S.job;
  if (jobMesh) { jobMesh.rotation.y += dt * 3; jobMesh.position.y = .25 + Math.sin(performance.now() / 200) * .1;
    if (player.pos.distanceTo(jobMesh.position) < 1.4) { J.got = 1; persist(); HUB.group.remove(jobMesh); jobMesh = null; banner(`Nhặt được ${J.item}! Mang về cho ${STUDENTS[J.giver][0]}`, 2); } }
  if (moleMesh) { moleMesh.rotation.y += dt * 2; moleMesh.position.y = .2 + Math.sin(performance.now() / 250) * .08; if (player.pos.distanceTo(moleMesh.position) < 1.4) moleClue('paper'); }
  if (J && J.type === 'bike' && J.on && mode === 'hub' && player.pos.x > 12 && player.pos.x < 19 && player.pos.z > 15 && player.pos.z < 19) startHubFight('bike', J.giver, player.pos.clone());
}
function stuMenu(f) {
  const i = f.stu.i, S = save.stu, n = STUDENTS[i][0], items = [], cls = { boss: n, color: 0x2d6cdf };
  const prot = S.prot.includes(i), scared = S.scared.includes(i), bul = S.bully && S.bully.i === i, J = S.job;
  if (bul) items.push(['ĐUỔI BỌN BẮT NẠT', () => startHubFight('bully', i, f.pos)]);
  if (S.escort && S.escort.i === i && !S.escort.on) items.push(['ĐƯA RA CỔNG', () => { S.escort.on = 1; persist(); banner(`${n} đi theo bạn – đưa ra cổng trường (phía nam)`, 2.5); }]);
  if (J && J.giver === i) {
    if (!J.on) items.push(['NHẬN VIỆC', () => { J.on = 1; persist(); if (J.type === 'find') rebuildHub(); banner({ find: `Tìm ${J.item} – món phát sáng trên sân`, letter: `Đưa thư cho ${HEROES[J.to].name}`, bike: 'Ra nhà xe (góc phải phía nam) đuổi đám phá phách' }[J.type], 2.5); }]);
    else if (J.type === 'find' && J.got) items.push([`TRẢ ${J.item.toUpperCase()}`, () => { S.job = null; const fc = fameChange(3); persist(); rebuildHub(); banner(`${n}: "Cảm ơn anh!"${fc}`, 2.5); }]);
  }
  const M = save.mole; if (M && !M.got.stu && M.stuDay !== save.day) items.push(['HỎI VỀ NỘI GIÁN 🕵', () => moleStu(i, cls)]);
  items.push(['NÓI CHUYỆN', () => talk([['b', bul ? 'Anh ơi… cứu em với!' : prot ? pick(['Có phe anh, giờ chẳng ai dám động vào em.', 'Tiền bảo kê em nộp đủ rồi nhé!']) : scared ? 'D-dạ… em không có gì nữa đâu…' : pick(['Dạo này trường loạn quá anh ạ.', 'Bọn lớp khác hay chặn đường xin tiền lắm.', 'Ai che chở được bọn em thì bọn em góp tiền ngay.'])]], null, cls)]);
  items.push(['THÔI', () => {}, true]);
  menuOpen(stuName(i), (prot ? 'Được phe mình che chở.' : scared ? 'Sợ phe mình, không dám nhờ vả nữa.' : 'Chưa được che chở – cứu lúc bị bắt nạt thì sẽ xin theo phe.') +
    ` Đang che chở ${S.prot.length}/${PROT_MAX}.` + (J && J.giver === i ? ` Việc nhờ: ${JOB_TXT(J)}.` : '') + (S.escort && S.escort.i === i ? ' Nhờ đưa ra cổng, giữa đường có thể bị phục kích.' : ''), items);
}
function stuFightEnd(win, fd) {
  const k = battle.hub, i = battle.stu, S = save.stu, n = STUDENTS[i][0];
  let title, t = '';
  if (k === 'bully') {
    title = win ? 'ĐUỔI ĐƯỢC BỌN BẮT NẠT' : 'BỊ ĐÁNH BẬT…';
    if (win) { S.bully = null; fd += 2;
      if (!S.prot.includes(i) && !S.scared.includes(i) && S.prot.length < PROT_MAX) { S.prot.push(i); t = `${n}: "Anh cho em theo phe với!" Vào danh sách được che chở (${S.prot.length}/${PROT_MAX}).`; }
      else { const it = giveItem(); t = `${n} cảm ơn rối rít${it ? `, dúi cho 1 ${it}` : ''}.`; } }
    else t = `Bọn ${battle.cls.id} vẫn bám lấy ${n}.`;
  } else if (k === 'bike') {
    title = win ? 'NHÀ XE YÊN ỔN' : 'ĐÁM PHÁ PHÁCH THẮNG…';
    if (win) { S.job = null; fd += 3; t = `${n} và cả trường lấy lại xe.`; } else t = 'Quay lại nhà xe để thử lại.';
  } else {
    title = win ? 'ĐƯA VỀ AN TOÀN' : 'HỘ TỐNG THẤT BẠI';
    S.escort = null;
    if (win) { fd += 5; t = `${n} ra tới cổng an toàn.`; } else { fd -= 3; t = `${n} bị đánh, khóc chạy về nhà.`; }
  }
  return [title, t + (win ? ' +20 kinh nghiệm cho Phong.' : ''), fd];
}
function stepCiv(dt) { // người được hộ tống: chạy tránh kẻ địch gần nhất
  const v = battle.civ; if (!v || v.dead || !['idle', 'walk'].includes(v.state)) return;
  const e = nearestFoe(v, 3.5);
  if (e) { const away = v.pos.clone().sub(e.pos).setY(0).normalize(); if (v.state !== 'walk') v.set('walk'); v.vel.copy(away).multiplyScalar(3); v.turnToward(away, dt); }
  else { v.vel.multiplyScalar(Math.exp(-10 * dt)); if (v.state === 'walk') v.set('idle'); }
}

// ---------- Lớp 11D của Phong: sở chỉ huy (chức vụ, quỹ, kỹ năng, nâng cấp lớp) ----------
const POSTS = { qs: ['Quân sư', '+15% kinh nghiệm cả phe', 0], tp: ['Tiên phong', 'Luôn ra sân đầu trận, +15% sức đánh', 0], tq: ['Hậu cần', 'thắng trận lớn dễ mang đồ ăn về hơn (25% → 50%)', 0],
  gn: ['Giữ nhà', 'Lớp bị đánh: mỗi trận 50% tự đẩy lùi', 1], ys: ['Y sĩ', 'Lính, phó tướng bị thương giảm một nửa', 2] };
const HOME_UP = [[3, 'Sơn lại lớp, treo cờ phe', 'Mở chức Giữ nhà'], [5, 'Tủ cúp và bàn họp', 'Mở chức Y sĩ'], [7, 'Sofa, thảm đỏ', '+1 điểm kỹ năng; tướng giữ chức +10% máu và sức đánh']];
function postOf(k) { const id = save.posts[k]; return id && save.homeLv >= POSTS[k][2] && roster().includes(id) ? id : null; }
const postKeyOf = (id) => Object.keys(POSTS).find((k) => postOf(k) === id);
const SKILLS = {
  q: ['QUYỀN', [['q1', 'Quyền cứng', 'Đấm +15% sát thương'], ['q2', 'Liên hoàn', 'Combo đấm thêm 1 đòn (4 đòn)'], ['q3', 'Trọng quyền', 'Đòn đấm cuối +30% sát thương, khựng lâu hơn'], ['q4', 'Bách Quyền', 'Chiêu nộ mới: lao tới tung 8 cú đấm liên tiếp']]],
  c: ['CƯỚC', [['c1', 'Cước cứng', 'Đá +15% sát thương'], ['c2', 'Khoái cước', 'Đá ra đòn nhanh hơn 25%'], ['c3', 'Đá hất', 'Cú đá hất ngã đối thủ'], ['c4', 'Phi Cước', 'Chiêu nộ mới: cú đá bay xuyên cả đám đông']]],
  t: ['THỦ', [['t1', 'Vững tấn', 'Đỡ tốn ít thể lực hơn 40%'], ['t2', 'Thân pháp', 'Né chỉ tốn 10 thể lực, né liên tục nhanh hơn'], ['t3', 'Phản đòn', 'Đỡ trúng đòn thì tự phản đòn'], ['t4', 'Thiết Bích', 'Chiêu nộ mới: 6 giây giáp cứng, hồi 25% máu, đánh +20%']]] };
const RAGES = { spin: [null, 'Cuồng Phong Cước', 'xoay người đá quét quanh mình'], rush: ['q4', 'Bách Quyền', '8 cú đấm liên tiếp'], fly: ['c4', 'Phi Cước', 'đá bay xuyên đám đông'], wall: ['t4', 'Thiết Bích', 'giáp cứng, hồi máu'], storm: ['@bao', 'Bão Táp', 'xoay 3 vòng cuốn bay mọi thứ (Bão dạy)'] };
const rageOk = (m) => RAGES[m] && (!RAGES[m][0] || (RAGES[m][0] === '@bao' ? baoOk(3) : save.skills[RAGES[m][0]]));
const skillPts = () => lvOf('phong') - 1 + (orgIs('vo') ? 1 : 0) + (save.homeLv >= 3 ? 1 : 0) + (save.dojoSP || 0) + (save.bao.sp || 0);
const skillFree = () => skillPts() - Object.keys(save.skills).length;
function pAtk(n) {
  const a = ATK[n], S = save.skills;
  if (!['p1', 'p2', 'p3', 'kick'].includes(n)) return a;
  const o = { ...a };
  if (n === 'kick') { if (S.c1) o.dmg *= 1.15; if (S.c2) { o.start *= .75; o.rec *= .75; } if (S.c3) o.knock = true; }
  else { if (S.q1) o.dmg *= 1.15; if (n === 'p3' && S.q3) { o.dmg *= 1.3; o.stun *= 1.3; } }
  return o;
}
function doRage(p) {
  const m = rageOk(save.rageMove) ? save.rageMove : 'spin';
  banner(RAGES[m][1].toUpperCase() + '!', 1.2);
  if (m === 'spin') p.startAttack('spin');
  else if (m === 'rush') { const e = nearestFoe(p, 6); if (e) p.faceToward(e); p.inv = 1.4; p.startAttack('sig_rush'); p.chainLeft = 7; sfx('special'); }
  else if (m === 'storm') { p.inv = 1.9; p.chainLeft = 2; p.startAttack('storm'); sfx('special'); shake = .7; }
  else if (m === 'fly') { const e = nearestFoe(p, 9); if (e) p.faceToward(e); p.inv = .6; p.startAttack('fly'); sfx('special'); }
  else { p.ironT = 6; p.armor = true; p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * .25)); p.flash = .3; sfx('special'); popup(p.pos.clone().setY(2.6), 'THIẾT BÍCH!', 'big'); }
}
let homeObjs = [];
function clearHomeDecor() { for (const o of homeObjs) if (o.parent) o.parent.remove(o); homeObjs = []; }
function homeDecor() {
  const G = new THREE.Group(); ARENA.group.add(G); homeObjs.push(G);
  for (const [x, z] of [[7.6, ZB + 2.2], [4, ZB + 3], [0, -3], [-5, ZB + 2.2]]) { // vòng sáng đánh dấu chỗ tương tác
    const r = new THREE.Mesh(new THREE.RingGeometry(.8, 1, 16), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .6, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.set(x, .04, z); G.add(r); }
  box(1.6, 1.2, .1, 0xf0e6c8, 7.6, 1.5, ZB + .3, G); // bảng phân công
  plane(1.5, .3, textTex('PHÂN CÔNG', '#c8141d', '#fff', 64, 12), 7.6, 2.25, ZB + .37, G);
  box(1, 1.4, .8, 0x777777, -5, .7, ZB + 1.1, G); plane(1.2, .3, textTex('NÂNG CẤP', '#333', '#ffdf3a', 64, 12), -5, 1.6, ZB + 1.55, G);
  box(.6, 1.6, .6, 0x7a5a2a, 0, .8, -4.2, G); // bao cát góc kỹ năng
  { const r = new THREE.Mesh(new THREE.RingGeometry(.8, 1, 16), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .6, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.set(8.3, .04, -2.6); G.add(r);
    box(.6, 2, 1.2, 0x4a5a6a, 9.2, 1, -2.6, G); box(.02, .7, .5, uniBand(), 8.89, 1.3, -2.6, G); if (save.uni.emblem) { const e = plane(.5, .5, embTex(save.uni.emblem, uniBand()), 8.87, 1.3, -2.6, G); e.rotation.y = -Math.PI / 2; e.material.transparent = true; }
    plane(1.2, .3, textTex('ĐỒNG PHỤC', '#333', '#ffdf3a', 64, 12), 8.88, 2.25, -2.6, G).rotation.y = -Math.PI / 2; }
  if (save.homeLv >= 1) { plane(6, .9, textTex(`${phName()} · HẮC LONG`, hex(uniBand()), '#ffdf3a', 160, 24), 0, 5.02, ZB + .3, G); for (const x of [-8.6, 8.6]) box(.1, 2.4, 1.4, uniBand(), x, 3, ZB + .3, G); }
  if (save.homeLv >= 2) { box(2.2, 2, .8, 0x5a3a22, -8, 1, ZB + .9, G); for (let i = 0; i < 4; i++) box(.3, .45, .3, 0xffd23a, -8.9 + i * .6, 1.6, ZB + .9, G); box(1.2, .1, 2.4, 0x8a5a2a, 8.4, .8, -5.5, G); }
  if (save.homeLv >= 3) { const c = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), lam(0x9a1018)); c.rotation.x = -Math.PI / 2; c.position.set(0, .02, -5); c.scale.set(.24, 1.6, 1); G.add(c); box(4, .6, 1, 0x7a1018, 0, .3, .5, G); box(4, 1, .3, 0x7a1018, 0, .8, 1.05, G); }
}
function enterHome(keep) {
  setTimeout(() => tip('home', HOME.id + ' là sở chỉ huy: bảng phân công chức vụ, bàn hậu cần, bao cát (kỹ năng + rèn cận vệ), nâng cấp lớp, tủ đồ.'), 1500);
  const kp = keep && player ? player.pos.clone() : null;
  baseCls = HOME; battle = null; setWorld(ARENA); playMusic('hub'); setBoard(HOME.id);
  clearFighters(); clearRings(); clearItems(); popsEl.innerHTML = ''; freeze = shake = 0; show('bossBar', false);
  homeDecor();
  player = new Fighter({ ...playerOpts(), x: kp ? kp.x : AWX + 1.4, z: kp ? kp.z : ADOORS[1], face: Math.PI / 2 });
  const spots = [[-2, -10.6], [2, -10.6], [-8.6, -6], [8.6, -8], [0, .6]]; let i = 0;
  for (const k in POSTS) { const id = postOf(k); if (!id) continue; const [x, z] = spots[i++];
    const f = new Fighter({ team: 2, st: MEMBER, x, z, face: Math.PI, look: HEROES[id].look }); f.makeLabel(`${HEROES[id].name} · ${POSTS[k][0]}`, '#ffdf3a'); }
  stations = [
    { x: 7.6, z: ZB + 2.2, t: () => '[J] Bảng phân công chức vụ', fn: postsMenu },
    { x: 4, z: ZB + 3, t: () => '[J] Bàn hậu cần (cơ sở, đồ ăn, y tế)', fn: openFund },
    { x: 0, z: -3, t: () => `[J] Bao cát: kỹ năng (${skillFree()} điểm) · rèn cận vệ`, fn: bagMenu },
    { x: -5, z: ZB + 2.2, t: () => `[J] Nâng cấp lớp · cấp ${save.homeLv}/3`, fn: homeUpMenu },
    { x: 8.3, z: -2.6, t: () => '[J] Tủ đồng phục phe – áo, khăn, phù hiệu', fn: uniMenu }, EXIT_ST];
  mode = 'base'; setHud('hub');
  if (!kp) banner(`Lớp ${HOME.id} – sở chỉ huy của Phong`, 2);
}
function postsMenu() {
  menuOpen('BẢNG PHÂN CÔNG', 'Mỗi chức một tướng, tướng giữ chức vẫn ra trận được. Chọn chức để giao.',
    [...Object.entries(POSTS).map(([k, P]) => save.homeLv < P[2] ? [`🔒 ${P[0]} (nâng cấp lớp cấp ${P[2]})`, () => banner(`Nâng cấp lớp lên cấp ${P[2]} để mở chức ${P[0]}`, 2)]
      : [`${P[0]}: ${postOf(k) ? HEROES[postOf(k)].name : 'trống'}`, () => pickPost(k)]), ['XONG', () => {}, true]]);
}
function pickPost(k) {
  const P = POSTS[k];
  menuOpen(`${P[0]}`, `${P[1]}. Chọn tướng giữ chức (tướng đang giữ chức khác sẽ chuyển sang chức này).`,
    [...roster().map((id) => [`${HEROES[id].name}${postKeyOf(id) ? ' (' + POSTS[postKeyOf(id)][0] + ')' : ''}`, () => {
      for (const x in save.posts) if (save.posts[x] === id) delete save.posts[x];
      save.posts[k] = id; persist(); enterHome(true); banner(`${HEROES[id].name} giữ chức ${P[0]}`, 1.8); postsMenu(); }]),
    ['BỎ TRỐNG', () => { delete save.posts[k]; persist(); enterHome(true); postsMenu(); }, true], ['THÔI', () => postsMenu(), true]]);
}
function homeUpMenu() {
  const lv = save.homeLv, U = HOME_UP[lv];
  if (!U) { menuOpen(`LỚP ${HOME.id}`, 'Lớp đã nâng cấp tối đa: cờ phe, tủ cúp, bàn họp, sofa, thảm đỏ.', [['ĐÓNG', () => {}, true]]); return; }
  menuOpen(`NÂNG CẤP LỚP · CẤP ${lv + 1}`, `${U[1]}. Mở: ${U[2]}. Cần ${U[0]} lớp phe mình góp tay (đang có ${wonCount()}), làm mất 1 buổi.`,
    [...(wonCount() >= U[0] ? [['NÂNG CẤP (1 buổi)', () => { save.homeLv++; enterHome(true); useSlot(`Lớp ${HOME.id} lên cấp ${save.homeLv}! ${U[2]}`); }]] : [[`🔒 Cần ${U[0]} lớp`, () => {}, true]]), ['THÔI', () => {}, true]]);
}
function openSkills() {
  mode = 'fund'; setHud(null); $('fundH').textContent = 'KỸ NĂNG CỦA PHONG';
  $('fundSub').textContent = `Điểm kỹ năng: ${skillFree()} còn lại / ${skillPts()} (mỗi lần Phong lên cấp được 1 điểm). Học theo thứ tự từng nhánh.`;
  const list = $('fundList'); list.innerHTML = '';
  const row = (title, sub, btn, fn, dim) => {
    const el = document.createElement('div'); el.className = 'rk' + (dim ? ' lock' : '');
    const t = document.createElement('div'), nm = document.createElement('b'), sm = document.createElement('small');
    nm.textContent = title; sm.textContent = sub; t.append(nm, document.createElement('br'), sm); el.appendChild(t);
    if (btn) { const b = document.createElement('button'); b.textContent = btn; b.disabled = !fn; if (fn) b.onclick = () => { fn(); persist(); openSkills(); }; el.appendChild(b); }
    list.appendChild(el);
  };
  for (const k in SKILLS) {
    const [bn, nodes] = SKILLS[k];
    nodes.forEach(([id, nm, desc], i) => {
      const has = save.skills[id], can = !has && (i === 0 || save.skills[nodes[i - 1][0]]) && skillFree() > 0;
      row(`${has ? '✓ ' : ''}${bn} ${i + 1} · ${nm}`, desc, has ? null : 'HỌC', can ? () => { save.skills[id] = 1; banner(`Học được ${nm}!`, 1.5); } : null, !has);
    });
  }
  for (const m in RAGES) {
    const [req, nm, desc] = RAGES[m], ok = rageOk(m), on = save.rageMove === m;
    if (ok) row(`${on ? '★ ' : ''}Chiêu nộ (U): ${nm}`, desc, on ? 'ĐANG DÙNG' : 'DÙNG', on ? null : () => { save.rageMove = m; });
  }
  const n = Object.keys(save.skills).length;
  if (n) row('Tẩy điểm', `Trả lại ${n} điểm để học lại từ đầu – mất 1 buổi`, 'TẨY', true ? () => { passSlot(); save.skills = {}; save.rageMove = 'spin'; } : null);
  show('fund', true);
}

// ---------- Phe phái tự vận động: khu trên sân, sức mạnh, chư hầu, liên minh ----------
// [tên, x, z, lợi ích, bán kính, chủ mặc định]
const ZONES = { pitch: ['Sân bóng lớn', -44, 6, '+2 lính ra sân đầu trận', 3.6, '12B'], gym: ['Nhà thể chất', -48, -15, '+5% máu cả phe', 3.4, '11B'], alley: ['Cuối hẻm', 31.1, -13.5, 'hẻm sau hết bị phục kích', 2.2, '11A'], street: ['Đầu phố', -16, 24.2, 'thắng trận lớn +3 danh tiếng (cả phố biết tên)', 2.3, '12C'],
  canteen: ['Căng tin', 44.6, -38, 'mỗi ngày thêm 1 bánh mì', 3.2, '10A'], football: ['Sân đá cầu', -10, -39, '+10% thể lực cả phe', 3.4, '10B'],
  bike: ['Nhà xe', 48.8, 9, 'dự bị vào thay người nhanh hơn', 3, '10D'], back: ['Sân sau', -31, -40, 'thắng tay đôi danh tiếng ×2', 3.4, '12B'],
  gate: ['Cổng trường', 0, 17.6, 'thắng kẻ thách đấu +15 kinh nghiệm', 3, '11A'], tree: ['Gốc đa', 20, -39.5, 'mỗi ngày ngồi gốc đa: trận sau đầy nộ', 3, '10C'] };
const zoneOwn = (k) => save.zones[k] === 'phong';
const zonesOf = (id) => Object.keys(ZONES).filter((k) => save.zones[k] === id).length;
function initZones() { for (const k in ZONES) if (!save.zones[k]) { const o = ZONES[k][5]; save.zones[k] = CLASSES.some((c) => c.id === o && isWon(c)) ? 'phong' : o; } }
function zoneAt(P) { for (const k in ZONES) { const Z = ZONES[k]; if (Math.hypot(P.x - Z[1], P.z - Z[2]) < Z[4]) return k; } return null; }
// ---------- Phe khối: mỗi khối 10/11/12 có một trùm = đầu gấu mạnh nhất khối (xét lại mỗi đầu tuần). Hội Võ/Băng Quậy/Thượng Lưu là nhóm nhỏ bên trong ----------
const gbIn = () => false; // bản 98: bỏ tầng trùm khối (các hàm gb* còn lại đều trơ)
const gbScore = (c) => strengthMul(c.id) * (1 + .03 * lvOf(c.id)) * (STYLE[c.style].base.hp + STYLE[c.style].base.atk * 5);
function gbCalc(g) { const L = CLASSES.filter((c) => c.grade === g && !isWon(c) && !save.grad.includes(c.id)); return L.length ? L.reduce((a, c) => gbScore(c) > gbScore(a) ? c : a) : null; }
function gbDone(g) { if (!gbIn(g)) return false; const r = (save.gb || {})[g]; return !!(r && r.done && r.y === (save.year || 0)) || CLASSES.filter((c) => c.grade === g).every(isWon); }
function gbBoss(g) { // trùm khối hiện tại (null nếu khối đã bị hạ)
  if (!gbIn(g) || gbDone(g)) return null; save.gb = save.gb || {}; const r = save.gb[g], Y = save.year || 0;
  let c = r && r.y === Y && CLASSES.find((x) => x.id === r.id && !isWon(x));
  if (!c) { c = gbCalc(g); if (c) save.gb[g] = { id: c.id, y: Y, done: 0 }; } return c || null;
}
const gbPerk = (g) => { const f = { 10: 'quay', 11: 'tren', 12: 'vo' }[g]; return !!(f && save.fac && Object.values(save.fac).includes(f) && !facAlive(f)); }; // đặc quyền khi hội khuất phục: Quậy +2 lính, Thượng Lưu +1 phó tướng, Võ +20% kinh nghiệm
const isGB = (c) => !!c && gbIn(c.grade) && gbBoss(c.grade) === c;
const homeGr = () => +HOME.id.slice(0, 2);
const gbLock = (c) => !!c && gbIn(c.grade) && c.grade !== homeGr() && !gbDone(homeGr()) && !isWon(c); // chưa hạ trùm khối mình thì chưa sang khối khác
const gbOther = (c) => !!c && !c.gw && gbIn(c.grade) && c.grade !== homeGr() && !isWon(c); // lớp khối khác: chỉ gây sự nhỏ, muốn thu phục phải khối đấu khối
const gbHomeLock = (c) => !!c && gbIn(c.grade) && c.grade === homeGr() && !isWon(c) && isGB(c) && !CLASSES.some((x) => x.grade === c.grade && x !== c && isWon(x)); // trùm khối mình: thu phục ít nhất 1 lớp cùng khối trước
const gwHits = (g) => { const h = (save.gwHit || {})[g]; return h && h.y === (save.year || 0) ? h.n : 0; };
function gwCls(g) { // trận khối đấu khối giữa sân: cả khối g (mọi đầu gấu + lính), trùm khối ra cuối
  const b = gbBoss(g); if (!b) return null; const k = gwHits(g);
  return { ...b, id: `KHỐI ${g}`, gw: g, gwBoss: b.id, name: `Khối ${g}`, epi: `KHỐI ${homeGr()} ĐẤU KHỐI ${g} – TRÙM ${b.boss.toUpperCase()}`, desc: `Cả khối ${g}: mọi đầu gấu và lính, trùm khối đứng cuối`,
    tip: 'Hạ dần đầu gấu trợ chiến cho khối kia mất sĩ khí, giữ sức cho trùm khối', bossMul: { hp: 1.3 * (1 - .05 * k), atk: 1.15 }, place: ['GIỮA SÂN', 0, 2, 15, 10],
    pre: [['b', `Cả khối ${g} ở đây. Muốn khối tao cúi đầu thì thắng cả khối đi.`], ['phong', 'Đúng ý tôi. Khối đấu khối.']], post: [['b', `…Khối ${g} thua rồi. Từ nay cả khối theo mày.`]] };
}
function gwWin(c) { // thắng khối đấu khối: cả khối về phe
  const g = c.gw, L = CLASSES.filter((x) => x.grade === g && !isWon(x)); let t = '';
  for (const x of L) { save.won.push(x.id); save.loyal[x.id] = 50; delete save.weak[x.id]; t += conquerFx(x); }
  save.gb[g] = { id: c.gwBoss, y: save.year || 0, done: 1 }; updateDecor();
  return ` 🏳 CẢ KHỐI ${g} VỀ PHE MÌNH: ${L.map((x) => `${x.boss} (${x.id})`).join(', ')}. Dãy nhà khối ${g} treo cờ, mỗi ngày nộp 1 lính, và ${{ 10: '+2 lính ra sân mỗi trận', 11: '+1 phó tướng ra sân đầu trận', 12: 'tướng nhận thêm 20% kinh nghiệm' }[g]}.` + t;
}
function gwMenu(d) {
  const c = d.cls, g = c.grade, b = gbBoss(g), n = CLASSES.filter((x) => x.grade === g && !isWon(x)).length, k = gwHits(g);
  menuOpen(`KHỐI ${g} · ${c.id} – ${c.name}`, `Khối ${g} do ${b ? `${b.boss} (${b.id})` : '?'} cầm đầu, ${n} lớp chưa theo phe. Đánh lẻ từng lớp không thu phục được: muốn khối ${g} cúi đầu phải KHỐI ĐẤU KHỐI giữa sân. Gây sự nhỏ với ${c.id}: lấy kinh nghiệm, làm khối ${g} yếu đi trước trận lớn (đã gây sự ${k}/3 lần năm nay, mỗi lần −10% quân khối ${g}).`,
    [[`⚔ KHỐI ${homeGr()} ĐẤU KHỐI ${g}`, () => openSelect(d, gwCls(g))], [`🥊 Gây sự nhỏ với ${c.id}`, () => attackCls(d)], ['THÔI', () => {}, true]]);
}
function gbHelp(c) { const H = [...helpersOf(c.id)]; for (const x of CLASSES) if (x.grade === c.grade && x !== c && !isWon(x) && !save.lost[x.id] && !H.includes(x)) H.push(x); return H.slice(0, 3); }
function gbTick() { // (bỏ) đầu tuần xét lại ghế trùm khối
  return '';
  if (yDay() % 7 !== 0) return ''; let t = ''; save.gb = save.gb || {};
  for (const g of [10, 11, 12]) { if (gbDone(g)) continue; const r = save.gb[g], Y = save.year || 0, n = gbCalc(g); if (!n) continue;
    const old = r && r.y === Y && CLASSES.find((x) => x.id === r.id && !isWon(x));
    if (old !== n) { save.gb[g] = { id: n.id, y: Y, done: 0 }; if (old) t += ` 👑 Khối ${g} đổi trùm: ${n.boss} (${n.id}) mạnh lên, giành ghế của ${old.boss}.`; } }
  return t;
}
function gbDaily() { // khối đã hạ trùm: mỗi ngày nộp 1 lính cho cận vệ
  const G = Object.keys(FACS).filter((f) => Object.values(save.fac).includes(f) && !facAlive(f)); let n = 0; // hội đã khuất phục
  for (const g of G) if (sqAdd('phong') || roster().some((id) => sqs()[id] && sqAdd(id))) n++; // cận vệ đầy thì sang đội tướng còn chỗ
  return n ? ` 🚩 ${G.map((f) => FACS[f].name).join(', ')} nộp ${n} lính cho phe mình.` : '';
  return (n ? ` 🚩 ${G.map((f) => FACS[f].name).join(', ')} nộp ${n} lính cho phe mình.` : '') + tlDemand();
}
function tlDemand() { // Thượng Lưu theo giao kèo: thỉnh thoảng đòi điều kiện, không đáp ứng thì tình thân giảm
  const ids = save.tlDeal ? FACS.tren.cls.filter((id) => save.won.includes(id)) : []; if (!ids.length || Math.random() > .3) return '';
  const k = ['milk', 'bread'].find((x) => save.items[x] > 0);
  if (k) { save.items[k]--; return ` 📜 Thượng Lưu đòi điều kiện theo giao kèo: lấy 1 ${k === 'milk' ? 'trà sữa' : 'bánh mì'} của phe.`; }
  for (const id of ids) addLoyal(id, -5); return ' 📜 Thượng Lưu đòi điều kiện mà phe không có gì đưa – họ cằn nhằn (tình thân ↓).';
}
function gbInfo() { return hoiInfo(); }
function gbInfoOld() { return ' Phe khối: ' + [10, 11, 12].map((g) => { const b = gbBoss(g); return `khối ${g} – ${gbDone(g) ? 'đã về phe mình' : b ? `trùm ${b.boss} (${b.id})` : '?'}`; }).join(' · ') + '.'; }
const ageW = () => Math.floor((save.day || 0) / 7), ageMul = () => Math.min(.25, .01 * ageW()); // bản 113: địch cũng luyện tập – +1%/tuần, tối đa +25%
function strengthMul(id, noAge) { const c = CLASSES.find((x) => x.id === id); if (!c || isWon(c)) return 1; return clamp(1 + (noAge ? 0 : ageMul()) + (save.power[id] || 0) + .05 * (zonesOf(id) - 1) - (save.tired && save.tired[facOf(id)] ? .08 : 0), .8, 1.45); } // gộp: luyện theo tuần + bỏ mặc + khu chiếm, tổng không quá +45%
const foeMul = (c, noAge) => !c || c.def ? 1 : c.out ? (1 + (noAge ? 0 : ageMul())) * (riverNe() && !c.river ? .9 : 1) : strengthMul(c.id, noAge); // noAge: lính (sức luyện thể hiện bằng sao ★) // sức địch theo trận (trường ngoài, GDTX: chỉ phần luyện theo tuần)
const foeTxt = (c) => { const m = foeMul(c), v = Math.round((m - 1) * 100); return v ? ` 💪 Sức địch ${v > 0 ? '+' : ''}${v}%${ageW() && ageMul() > 0 ? ` (đã luyện ${ageW()} tuần)` : ''}.` : ''; };
const pctTxt = (id) => { const v = Math.round((strengthMul(id) - 1) * 100); return v ? `${v > 0 ? '+' : ''}${v}%` : '±0%'; };
function helpersOf(id) { // phe thù địch: một đầu gấu cùng phe; liên minh chống Phong: thủ lĩnh phe kia
  const f = facOf(id); if (!f) return [];
  const H = relOf(f) > -50 ? [] : facCls(f).filter((c) => c.id !== id && classState(c) !== 'soon').slice(0, 1);
  const g = antiOf(f), L = g && facLeader(g); if (L && L.id !== id) H.push(L);
  return H;
}
// ---------- Liên minh chống Phong: Phong quá mạnh thì hai phe bắt tay ----------
const antiOf = (f) => { const A = save.anti; return A && f && (A.a === f || A.b === f) ? (A.a === f ? A.b : A.a) : null; };
const phongStrong = () => wonCount() >= 5 || save.fame >= 250;
function defHelpers(c) { // bị liên quân đánh lớp: thủ lĩnh phe kia kéo tới cùng
  const R = save.raid && save.raid.id === c.defId ? save.raid : save.lost[c.defId], g = R && R.by && antiOf(facOf(R.by)), L = g && facLeader(g);
  return L ? [L] : [];
}
function antiEnd(why) { const A = save.anti; save.anti = null; return A ? facNews(`Liên minh ${FACS[A.a].name} – ${FACS[A.b].name} chống Phong tan vỡ${why ? ': ' + why : ''}.`) : ''; }
function antiTick() {
  const A = save.anti;
  if (A) {
    if (!facAlive(A.a) || !facAlive(A.b) || save.vas[A.a] || save.vas[A.b]) return antiEnd('một phe không còn đứng vững');
    if (--A.d <= 0) return antiEnd('hết hạn, hai phe lại nghi kỵ nhau');
    return '';
  }
  return ''; // bản 98: bỏ liên minh chống Phong
  const fs = Object.keys(FACS).filter((f) => facAlive(f) && !save.vas[f] && !pactOf(f, 'nap') && !pactOf(f, 'ally'));
  if (fs.length < 2 || Math.random() >= .35) return '';
  const a = pick(fs), b = pick(fs.filter((x) => x !== a));
  save.anti = { a, b, d: 6 };
  return facNews(`${FACS[a].name} và ${FACS[b].name} bắt tay chống Phong (6 ngày)! Đánh lớp phe này sẽ gặp cả quân phe kia, hai phe sẽ cùng đánh lớp của Phong. Phá bằng ly gián hoặc ký hiệp ước riêng với một phe.`);
}
// ---------- Lì lợm: Phong gục lần đầu trong trận thì gượng dậy đầy máu; gục lần nữa thì chọn đánh lại hay chịu thua ----------
let lastStart = null;
const gritOff = () => !battle || !!battle.spar || !!battle.train || !!battle.tut || ['flash', 'spar', 'dojo', 'tut', 'train', 'gdx'].includes(battle.hub); // hồi tưởng bắt buộc thua, đấu tập, màn tập
function gritUp() {
  if (gritOff() || battle.grit || battle.over) return false;
  battle.grit = 1; const p = player; p.dead = false; p.hp = p.maxHp; p.set('getup'); p.inv = 2.2; p.rage = Math.max(p.rage, 50);
  for (const f of fighters) if (f.team === 1 && !f.dead && f.pos.distanceTo(p.pos) < 3.2) { const d = f.pos.clone().sub(p.pos).setY(0).normalize().multiplyScalar(7); f.vel.copy(d); if (f.state !== 'down') f.set('hit'), f.stun = .5; }
  slowT = .8; shake = .6; sfx('heavy'); popup(p.pos.clone().setY(2.8), 'LÌ LỢM!', 'big');
  banner(`${heroName().toUpperCase()} GƯỢNG DẬY – LÌ LỢM! Hồi đầy máu (1 lần mỗi trận)`, 2.6); p.say(pick(['Chưa… xong đâu.', 'Tao chưa nằm được đâu!', 'Đứng dậy nào…', 'Chỉ có thế thôi à?']), true);
  return true;
}
function gritLose(now) { // gục lần hai: chọn đánh lại hay chịu thua
  battle.over = true;
  setTimeout(() => { if (mode !== 'battle') return;
    if (gritOff() || !lastStart) return finishBattle(false);
    menuOpen('PHONG GỤC LẦN NỮA…', `Lì lợm đã dùng rồi. Đánh lại từ đầu ${battle.cls && battle.cls.gst !== undefined ? `màn ${battle.cls.gst + 1}/5` : 'trận này'} (không mất buổi), hay chịu thua?`,
      [['🔁 THỬ LẠI', () => gritRetry()], ['CHỊU THUA', () => { mode = 'battle'; finishBattle(false); }, true]]);
  }, now ? 1600 : 1300);
}
function gritRetry() {
  const L = lastStart; clearRings(); show('bossBar', false); show('intro', false); battle.duel = battle.mini = battle.td = null;
  if (hubRing) { if (hubRing.parent) hubRing.parent.remove(hubRing); hubRing.geometry.dispose(); hubRing = null; }
  if (L[0] === 'h') startHubFight(L[1], L[2], L[3] && L[3].clone ? L[3].clone() : L[3]); else startBattle(L[1]);
  banner('ĐÁNH LẠI!', 1.6);
}
// ---------- Trận GDTX: xong một màn thì một trường ở lại chặn, Phong dẫn số còn lại tiến tiếp ----------
function gdxStageWin() {
  const c = battle.cls, st = c.gst, G = save.gdx, sn = GDX_STAY[st], S = CAMP.find((x) => x.s === sn), nx = GDX_ST[st + 1][0];
  G.php = Math.min(1, Math.max(0, player.hp / player.maxHp) + .3); G.st = st + 1; save.wins++; persist(); snap(`GDTX · qua màn ${st + 1}: ${GDX_ST[st][0].toLowerCase()}`);
  battle.over = true; show('bossBar', false); clearRings(); battle.duel = null;
  const go = () => { mode = 'cine'; letterbox(true); cineCard([`<small>MÀN ${st + 2}/5</small>`, nx, st + 1 === 4 ? `${CAMP_FIN.boss} chờ trên sân thượng.` : `Còn ${Math.max(0, allyN() - st - 1) + 1} trường đi tiếp, ${st + 1} trường ở lại chặn phía sau.`], 1700, null,
    () => { letterbox(false); startBattle(outCls('fin')); }); };
  if (!S || !allied(S)) return go();
  const h = fighters.find((f) => f.team === 0 && !f.dead && f.name === S.boss);
  if (h) { h.say('Phong! Đi đi – chỗ này để tụi tao!', true); h.faceToward(player); }
  const short = S.s.replace(/^THPT /, ''), L = [
    ['b', `Phong! Tàn quân GDTX còn kéo tới ${st === 0 ? 'từ hai đầu đường tàu' : st === 1 ? 'từ trong bãi phế liệu' : st === 2 ? 'từ cổng sau' : 'từ cầu thang hai đầu'}. ${short} ở lại chặn – không đứa nào đuổi theo được tụi mày.`],
    ['phong', `Giao cho anh. ${st === 3 ? 'Tôi lên sân thượng.' : 'Gặp lại ở sân thượng!'}`],
    ['nar', `Quân ${S.s} dàn hàng chắn lối. ${heroName()} hít một hơi, dẫn những người còn lại tiến vào ${nx.toLowerCase()}. (Hồi sức: ${Math.round(G.php * 100)}% máu)`]];
  setTimeout(() => { if (mode === 'battle') talk(L, () => stayCine(S, go), schCls(S)); }, 900);
}
function finWave(dt) { // trận cuối GDTX: hết mỗi phần quân thì một tướng dẫn đợt mới tràn vào (cách nhau ≥ 9 giây); trùm ra sau cùng
  const F = battle.fw, G = CAMP_FIN.gens, n = G.length; F.cd = (F.cd || 0) - dt;
  if (F.i >= n || battle.openT > 0 || (F.cd > 0 && battle.queue > 0) || battle.queue > F.q * (1 - (F.i + 1) / (n + 1))) return; F.cd = 9;
  const [name, st] = G[F.i++], s = STYLE[st], g = gradeMul(CAMP_FIN.grade) * hardMul() * (.95 + .05 * F.i) * (save.gdx.bao ? .85 : 1), [x, z] = eSpot(F.i % 2 ? -1 : 1);
  const o = { team: 1, lt: true, name: `${name} · tướng GDTX`, x, z, st: { ...s.base, hp: s.base.hp * TUONG.hp * g, atk: s.base.atk * TUONG.atk * g, def: s.base.def * g }, cd: [.75, 1.2],
    look: { ...bossLook({ school: CAMP_FIN.s, color: CAMP_FIN.col, style: st, hair: 0x111111 }), scale: 1.08 } };
  for (const k of SKILL_KEYS) if (k !== 'cmd' && k !== 'weapon') o[k] = s[k];
  Object.assign(o, { weapon: 'gay', weaponDur: 99, forceW: 1 });
  const f = new Fighter(o); f.say(pick(FIN_TAUNT), true); f.finGen = 1;
  battle.queue += 3;
  banner(`ĐỢT ${F.i + 1}/${n + 1}: ${name.toUpperCase()} DẪN QUÂN GDTX TRÀN VÀO!`, 2.6); shake = .35; sfx('heavy');
}
function crawl(t, sub) { // dòng tên trận chạy ngang màn hình lúc mở màn
  let el = document.getElementById('crawl');
  if (!el) { el = document.createElement('div'); el.id = 'crawl'; document.body.appendChild(el); const st = document.createElement('style');
    st.textContent = '#crawl{position:fixed;left:0;right:0;top:33%;z-index:40;pointer-events:none;text-align:center;font:900 clamp(20px,4.4vw,40px)/1.15 system-ui,sans-serif;color:#ffdf3a;text-shadow:0 3px 0 #7a1010,0 0 18px #000;letter-spacing:2px;padding:0 4vw;opacity:0}#crawl small{display:block;font-size:clamp(12px,1.8vw,17px);color:#fff;letter-spacing:1px;margin-top:8px;font-weight:700}#crawl.go{animation:crawlA 5s ease-out forwards}@keyframes crawlA{0%{opacity:0;transform:translateX(55%) scale(1.25)}14%{opacity:1;transform:translateX(0) scale(1)}82%{opacity:1;transform:translateX(-3%)}100%{opacity:0;transform:translateX(-55%)}}';
    document.head.appendChild(st); }
  el.textContent = t; const s = document.createElement('small'); s.textContent = sub; el.appendChild(s); el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
}
// ===== CẢNH PHIM MÁY QUAY (mục 92): nhiều góc máy, chạy trong lúc trận dừng; Space / chạm để bỏ qua =====
let shot = null;
const ease = (k) => k * k * (3 - 2 * k), _v3 = (a) => a instanceof V3 ? a.clone() : new V3(a[0], a[1], a[2]);
const FIST = { start: 0, active: 99, rec: 0, pose: 'upper', dmg: 0, range: 0 }; // giơ nắm đấm hô
function schStage(c) { return !!(c && c.out && !c.fin && !c.amb && !c.street && c.step); } // 4 màn đánh trường ngoài
function cinePlay(L, done, upd) { // L: [{ d giây, p/l: [đầu, cuối] hoặc hàm(k) → V3, on(), upd(k, dt) }]
  if (shot) shotEnd(true);
  shot = { L, i: 0, t: 0, T: 0, done, upd, prev: mode === 'cine' ? 'battle' : mode }; mode = 'cine'; letterbox(true);
  const b = document.querySelector('.lbox.b'); if (b) b.innerHTML = '<span class="skh">Space / chạm: bỏ qua ▸</span>';
  if (L[0].on) L[0].on();
  if (shot) shotStep(0);
}
function shotStep(dt) {
  const S = shot; S.t += dt; S.T += dt; let H = S.L[S.i];
  while (S.t >= H.d) { S.t -= H.d; if (++S.i >= S.L.length) { shotEnd(false); return; } H = S.L[S.i]; if (H.on) H.on(); if (shot !== S) return; }
  const k = Math.min(1, S.t / H.d);
  if (S.upd) S.upd(dt, S.T); if (H.upd) H.upd(k, dt);
  const f = (x) => typeof x === 'function' ? x(k) : _v3(x[0]).lerp(_v3(x[1] || x[0]), ease(k)), p = f(H.p), l = f(H.l);
  camPos.copy(p); camLook.copy(l); camera.position.copy(p);
  if (shake > 0) { shake = Math.max(0, shake - dt * 1.2); camera.position.add(new V3(rand(-1, 1), rand(-1, 1), 0).multiplyScalar(shake * .22)); }
  camera.lookAt(l);
}
function shotEnd(skip) {
  const S = shot; if (!S) return; shot = null; letterbox(false);
  const b = document.querySelector('.lbox.b'); if (b) b.innerHTML = '';
  if (skip) { const el = document.getElementById('crawl'); if (el) el.classList.remove('go'); }
  if (mode === 'cine') mode = S.prev;
  if (S.done) S.done(skip);
}
addEventListener('pointerdown', () => { if (shot && shot.T > 1) shotEnd(true); });
const animAll = (dt) => { for (const f of fighters) f.anim += dt; };
const fist = (L, line) => L.forEach((f, i) => setTimeout(() => { if (!shot || f.dead) return; f.state = 'attack'; f.atk = FIST; f.t = 0; f.alt = false; if (i < 4) f.say(i ? line : line + '!!', true); }, i * 110));
const unfist = () => { for (const f of fighters) if (f.atk === FIST && f.state === 'attack') { f.set('idle'); f.atk = null; } };
function introCine(c) { // mở màn từng màn trường ngoài
  battle.cined = true; if (c.fin) return c.duelOnly ? hoCine(c) : allianceCine(c);
  const st = c.step; if (st === 1) return roadCine(c); if (st === 4) return duelCine(c);
  const P = player.pos.clone(), en = fighters.filter((f) => f.team === 1 && !f.dead), ez = en.length ? en.reduce((s, f) => s + f.pos.z, 0) / en.length : P.z - 9;
  const B = W.bounds, xs = [B.x0 + 3, B.x1 - 3];
  cinePlay([
    { d: 3, p: [[P.x + 1.5, 2.3, P.z + 3.6], [P.x + .9, 2, P.z + 2.7]], l: [[P.x, 1.6, ez], [P.x, 1.5, ez]], on: () => player.say(st === 2 ? 'Sân rộng thật… đứng kín cả sân.' : 'Nhà chính đây rồi. Cầu thang ở sau hai đứa kia.', true) },
    { d: 4.2, p: [[xs[0], 2.1, ez + 4.6], [xs[1], 2.3, ez + 4.6]], l: [[xs[0] * .6, 1.4, ez], [xs[1] * .6, 1.4, ez]],
      on: () => en.filter((f) => !f.boss).sort(() => Math.random() - .5).slice(0, 3).forEach((f, i) => setTimeout(() => { if (shot) f.say(st === 3 && f.lt ? 'Không đứa nào lên được cầu thang!' : pick(BARK.open1), true); }, 300 + i * 900)) },
    { d: 3.6, p: [[0, 5, ez + 7], [0, 22, P.z + 13]], l: [[0, 1.4, ez], [0, 1, (ez + P.z) / 2]],
      on: () => crawl(c.place[0], `MÀN ${st}/4 · ${c.away ? `${c.away} vắng mặt – ${c.boss} cầm quân` : `cầm đầu: ${c.boss}`}`) }
  ], null, animAll);
}
function roadCine(c) { // đường tới trường: cả đội đi dọc phố, dân phố dạt ra, máy quay từ trong cổng nhìn ra, cần cẩu lên cao
  const S = fighters.filter((f) => f.team === 0 && !f.dead).map((f) => [f, f.pos.x, f.pos.z]), OFF = -24, WALK = 8.4;
  for (const [f, x, z] of S) { f.pos.set(x + OFF, 0, z + 2); f.face = Math.PI / 2; f.set('walk'); }
  const civ = []; for (let i = 0; i < 8; i++) { const f = new Fighter({ team: 2, st: MEMBER, x: rand(-10, 16), z: rand(25, 29.5), face: rand(0, 6), look: memberLook(pick(CLASSES)) }); f.runAt = .6 + i * .2; civ.push(f); }
  const gc = () => { const v = new V3(); for (const [f] of S) v.add(f.pos); return v.multiplyScalar(1 / Math.max(1, S.length)); };
  const fin = () => { for (const [f, x, z] of S) { f.pos.set(x, 0, z); f.face = Math.PI; f.vel.set(0, 0, 0); f.set('idle'); }
    for (const f of civ) { f.remove(); const i = fighters.indexOf(f); if (i >= 0) fighters.splice(i, 1); } };
  cinePlay([
    { d: 4, p: (k) => { const g = gc(); return new V3(g.x + 3 - k * 2, 2.4, g.z + 9); }, l: () => gc().setY(1.3), on: () => player.say('Đi. Cổng trường nó ở cuối phố.', true) },
    { d: 3.5, p: [[2.8, .8, 13.4], [-.5, 1, 13.8]], l: () => gc().setY(1.6),
      on: () => fighters.filter((f) => f.team === 1 && !f.dead).slice(0, 2).forEach((f, i) => setTimeout(() => { if (shot) f.say(i ? 'Lên tường! Chuẩn bị phấn!' : 'Hắc Long tới kìa! Đóng cổng!', true); }, i * 1100)) },
    { d: 4, p: [[0, 3, 30], [0, 19, 37]], l: [[0, 1.6, 20], [0, 1, 12]],
      on: () => { crawl(c.school.toUpperCase(), `MÀN 1/4 · PHÁ CỔNG${c.away ? ` · ${c.away} vắng mặt` : ''}`); setTimeout(() => { if (shot) player.say('Anh em – xô đổ cổng!', true); }, 1500); } }
  ], fin, (dt, T) => {
    animAll(dt); const k = Math.min(1, T / WALK), e = 1 - (1 - k) ** 2, sp = Math.abs(OFF) * 2 * (1 - k) / WALK;
    for (const [f, x, z] of S) { if (k < 1) { f.pos.set(x + OFF * (1 - e), 0, z + 2 * (1 - e)); f.vel.set(sp, 0, 0); if (f.state !== 'walk') f.set('walk'); f.face = Math.PI / 2 + Math.max(0, (k - .8) / .2) * Math.PI / 2; }
      else if (f.state === 'walk') { f.set('idle'); f.vel.set(0, 0, 0); f.face = Math.PI; } }
    for (const f of civ) if (T > f.runAt && f.pos.z < 45) { if (f.state !== 'walk') { f.set('walk'); if (Math.random() < .4) f.say(pick(['Hắc Long kìa! Chạy!', 'Đánh nhau to rồi!', 'Dắt xe vào đi!']), true); }
      const v = new V3(1, 0, .8).normalize(); f.vel.copy(v).multiplyScalar(6.5); f.pos.addScaledVector(v, 6.5 * dt); f.face = Math.atan2(v.x, v.z); }
  });
}
function specRing(c) { // tay đôi: đàn em trường đó đứng vòng quanh xem
  const B = W.bounds, cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2; battle.spec = [];
  for (let i = 0; i < 10; i++) { const a = Math.PI + (i + .5) / 10 * Math.PI, x = cx + Math.cos(a) * 8.2, z = cz + Math.sin(a) * 5.4; // bản 116: 10 người phe địch đứng nửa vòng phía trên
    const f = new Fighter({ team: 2, st: MEMBER, x, z, face: Math.atan2(cx - x, cz - z), look: memberLook(c) }); f.spec = 1; battle.spec.push(f); }
}
function duelCine(c) {
  const T = battle.td, b = battle.bossF; if (!b || !T) return;
  const cx = T.cx, cz = T.cz, mid = () => b.pos.clone().add(player.pos).multiplyScalar(.5).setY(1.3), sp = battle.spec || [];
  const face = (a, o, k) => { const d = o.pos.clone().sub(a.pos).setY(0).normalize(); return a.pos.clone().addScaledVector(d, 2.6 - k * .5).add(new V3(d.z * .6, 1.85 * a.g.scale.x, -d.x * .6)); };
  cinePlay([
    { d: 6.4, p: (k) => { const a = .4 + ease(k) * Math.PI * 1.6; return new V3(cx + Math.sin(a) * 7.6, 2 + k * 2.2, cz + Math.cos(a) * 7.6); }, l: mid,
      on: () => sp.slice(0, 5).forEach((f, i) => setTimeout(() => { if (shot) f.say(pick(['Đánh đi!', 'Trùm ơi, hạ nó!', 'Một chọi một kìa!', 'Hắc Long liều thật…', 'Dạt ra, dạt ra!']), true); }, 300 + i * 1100)) },
    { d: 3.2, p: (k) => face(b, player, k), l: () => b.pos.clone().setY(1.75 * b.g.scale.x),
      on: () => { b.faceToward(player); b.say('Cả trường đang nhìn. Tao không thua mày ở đây được.', true); crawl(`TAY ĐÔI · ${c.boss.toUpperCase()}`, `Trùm ${c.school} – một chọi một, không ai xen vào`); } },
    { d: 2.6, p: (k) => face(player, b, k), l: () => player.pos.clone().setY(1.75), on: () => { player.faceToward(b); player.say('Vậy thì đừng chớp mắt.', true); } }
  ], null, animAll);
}
function ltDownCine(next) { // phó thủ lĩnh gục: quay chậm cận mặt, lồm cồm bò dậy chạy về nhà chính báo tin; quân ta hô HẮC LONG
  const c = battle.cls, b = battle.bossF, S = CAMP[c.outK], st = c.step, at = b.pos.clone();
  const cl = new Fighter({ team: 2, st: MEMBER, x: at.x, z: at.z, face: b.face, look: bossLook(c) }); cl.g.scale.copy(b.g.scale); cl.set('down');
  b.g.visible = false; if (b.p.shadow) b.p.shadow.visible = false; show('bossBar', false);
  const door = new V3(clamp(at.x * .3, -1.2, 1.2), 0, -16.6), P = player.pos.clone();
  const line = st === 1 ? 'Báo vào trong! Hắc Long phá cổng rồi!' : st === 2 ? 'Rút! Rút hết vào nhà chính!' : `Anh ${S.boss.split(' ')[0]}! Chặn không nổi nữa!`;
  const al = fighters.filter((f) => f.team === 0 && !f.dead && !f.isPlayer && f.state !== 'down').sort((a, o) => a.pos.distanceTo(P) - o.pos.distanceTo(P)).slice(0, 8);
  const fin = () => { cl.remove(); const i = fighters.indexOf(cl); if (i >= 0) fighters.splice(i, 1); unfist(); next(); };
  cinePlay([
    { d: 3, p: [[at.x + 3.4, 1.5, at.z + 2.8], [at.x + 2.6, 1.1, at.z + 2.1]], l: [[at.x, .45, at.z], [at.x, .4, at.z]], on: () => { slowT = 0; cl.say('…Khụ. Được rồi… lần này tao chịu.', true); } },
    { d: 3.6, p: (k) => new V3(at.x + 5 - k * 1.5, 2.6, at.z + 5.5), l: () => cl.pos.clone().setY(1.2), on: () => cl.set('getup') },
    { d: 3.2, p: [[P.x + 1, 2.2, P.z + 5.5], [P.x, 3.4, P.z + 8]], l: [[P.x, 1.6, P.z], [P.x, 1.7, P.z]], on: () => { player.faceToward({ pos: door }); fist([player, ...al], 'HẮC LONG'); } }
  ], fin, (dt, T) => {
    animAll(dt);
    if (T > 3.9 && cl.g.visible) { if (cl.state !== 'walk') { cl.set('walk'); cl.say(line, true); }
      const v = door.clone().sub(cl.pos).setY(0), d = v.length(); if (d > .3) { v.normalize(); cl.vel.copy(v).multiplyScalar(6); cl.pos.addScaledVector(v, Math.min(d, 6 * dt)); cl.face = Math.atan2(v.x, v.z); } }
    if (T > 6.6) cl.g.visible = false;
  });
}
function bowCine(done) { // trùm cúi đầu: đàn em bỏ gậy, cờ trường hạ, cờ Hắc Long kéo lên
  const c = battle.cls, b = battle.bossF, S = CAMP[c.outK] || { s: c.school }, at = b.pos.clone();
  let dir = player.pos.clone().sub(at).setY(0); if (dir.length() < .1) dir.set(0, 0, 1); dir.normalize();
  if (player.pos.distanceTo(at) > 5 || player.pos.distanceTo(at) < 2) player.pos.copy(at).addScaledVector(dir, 3.2);
  const cl = new Fighter({ team: 2, st: MEMBER, x: at.x, z: at.z, face: Math.atan2(dir.x, dir.z), look: bossLook(c) }); cl.g.scale.copy(b.g.scale); cl.set('down');
  b.g.visible = false; if (b.p.shadow) b.p.shadow.visible = false; player.faceToward(cl); player.set('idle'); show('bossBar', false);
  const side = new V3(-dir.z, 0, dir.x), sp = (battle.spec || []).filter((f) => fighters.includes(f)), sticks = [], P = player.pos.clone();
  const al = fighters.filter((f) => f.team === 0 && !f.dead && !f.isPlayer && f.state !== 'down').slice(0, 8), fl = OUTW.flag, hp = OUTW.hlPole, hf = OUTW.hlFlag;
  const fin = () => { fl.position.y = 1; hp.visible = true; hf.position.y = 6.3; unfist(); done(); };
  cinePlay([
    { d: 3.6, p: [[at.x + side.x * 3.2 + dir.x * 1.2, 1.1, at.z + side.z * 3.2 + dir.z * 1.2], [at.x + side.x * 2.6 + dir.x * 1.6, 1.3, at.z + side.z * 2.6 + dir.z * 1.6]], l: [[at.x, .9, at.z], [at.x, 1, at.z]],
      on: () => { slowT = 0; cl.set('getup'); setTimeout(() => { if (shot) { cl.set('bow'); cl.say(`${S.s} thua rồi. Từ nay… nghe theo Hắc Long.`, true); } }, 1000); } },
    { d: 3.8, p: [[at.x - 8, 3.2, at.z + 7], [at.x + 8, 3.6, at.z + 7]], l: [[at.x - 2, 1, at.z], [at.x + 2, 1, at.z]],
      on: () => sp.forEach((f, i) => setTimeout(() => { if (!shot) return; const s = box(.09, .09, 1.1, 0x6a4a2a, f.pos.x + Math.sin(f.face) * .5, 1.1, f.pos.z + Math.cos(f.face) * .5, OUTW.evG); s.rotation.y = f.face; sticks.push(s);
        f.set('bow'); if (i % 4 === 0) f.say(pick(['Bỏ gậy xuống…', 'Thôi… chịu rồi.', 'Trùm thua thật rồi…', 'Hắc Long…']), true); }, 200 + i * 160)) },
    { d: 4, p: [[-1.2, 2.6, -2.4], [-1.6, 3.4, -3.4]], l: [[-6.6, 3.8, -13], [-6.2, 4.2, -13]],
      upd: (k) => { fl.position.y = 6.4 - Math.min(1, k * 2) * 5.4; hp.visible = k > .45; hf.position.y = 1 + Math.max(0, (k - .5) * 2) * 5.3; } },
    { d: 3.6, p: [[P.x + .5, 2, P.z + 4], [P.x, 9, P.z + 13]], l: [[P.x, 1.5, P.z], [at.x, 1, at.z]],
      on: () => { fist([player, ...al], 'HẮC LONG'); crawl(`${S.s.toUpperCase()} QUY PHỤC`, 'Cờ Hắc Long tung bay trên sân trường'); } }
  ], fin, (dt) => { animAll(dt); for (const s of sticks) s.position.y = Math.max(.06, s.position.y - dt * 3); });
}
// ----- Màn cổng: cổng sắt có máu, quân ta xô cổng; cổng đổ thì kẻ giữ cổng ra mặt -----
function gateStep(dt) {
  const G = battle.gate; if (!G || G.down || !G.L) return;
  let hit = 0;
  for (const f of fighters) if (f.team === 0 && !f.dead && f.state === 'attack' && f.atk !== FIST && Math.abs(f.pos.x) < G.hw && f.pos.z > G.z && f.pos.z < G.z + 2.6) hit += f.isPlayer ? 3.2 : f.hero ? 1.4 : .7;
  G.hp -= hit * dt; G.hitT = hit ? .15 : Math.max(0, (G.hitT || 0) - dt);
  const r = 1 - Math.max(0, G.hp) / G.max, j = G.hitT > 0 ? Math.sin(performance.now() / 25) * .025 : 0;
  G.L.forEach((L, i) => { L.rotation.x = -r * .14 + j * (i ? 1 : -1); });
  const q = Math.ceil(Math.max(0, G.hp) / G.max * 4);
  if (q < G.q && q > 0) { G.q = q; shake = .3; sfx('heavy'); popup(new V3(0, 3.2, G.z), ['', `${G.nm} SẮP ĐỔ!`, `${G.nm} OẰN RỒI!`, `RẦM! ${G.nm} RUNG`][q], 'big');
    const e = fighters.find((f) => f.team === 1 && !f.dead && !f.boss); if (e) e.say(q === 1 ? 'Không giữ nổi nữa!' : 'Đè cổng lại! Ném phấn!', true); }
  if (G.hp <= 0) gateFall();
}
function gateFall() {
  const G = battle.gate, c = battle.cls, r0 = G.L.map((L) => L.rotation.x), R = (i) => -Math.PI / 2 + (i ? .04 : -.03);
  G.down = true; G.q = 0; OUTW.colliders = OUTW.colliders.filter((o) => !o.gate);
  for (const f of fighters) if (f.target && f.target.gateSlot) f.target = null;
  sfx('heavy'); shake = .5;
  const end = () => { G.L.forEach((L, i) => { L.rotation.x = R(i); L.position.y = .08; });
    if (battle.bossF || battle.over) return;
    spawnBoss(c, ...bp(0, -9.5)); for (let i = 0; i < 4; i++) spawnMember(); bossIntro(c);
    battle.queue = c.fin ? Math.min(battle.queue, 10) : battle.queue; banner(`${G.nm} ĐỔ! ${c.boss.toUpperCase()} – ${c.fin ? 'tướng GDTX' : 'kẻ giữ cổng'} – ra mặt!`, 2.6); morale(0, 20); morale(1, -15);
    for (const f of fighters) if (f.team === 0) f.chargeT = 1.4; };
  cinePlay([{ d: 3, p: G.cam, l: G.look, on: () => player.say('XÔ!!!', true),
    upd: (k) => { const e = Math.min(1, Math.max(0, (k - .12) / .6) ** 2); G.L.forEach((L, i) => { L.rotation.x = r0[i] + (R(i) - r0[i]) * Math.min(1, e * (i ? 1 : 1.2)); });
      if (k > .75 && !G.thud) { G.thud = 1; shake = .7; sfx('heavy'); } } }], end, animAll);
}
// ===== TRẬN GDTX (mục 93): mục tiêu riêng 4 màn dưới đất, chiêu riêng 4 tướng, cảnh phim liên minh / chặn hậu / Hổ "Sẹo" / cả quận quy phục =====
function goalHud() {
  const G = battle.goal, gp = () => Math.ceil(Math.max(0, battle.gate.hp) / battle.gate.max * 100); if (!G) return '';
  if (G.k === 'gate') return (battle.gate && !battle.gate.down ? `🚪 Cổng sắt ${gp()}% · ` : '') + (G.t > 0 ? `⏱ ${Math.ceil(G.t)}s · ` : '⚠ Tiếp viện đã tới · ');
  if (G.k === 'wave') return `🌊 Đợt ${G.i}/${G.n} · `;
  if (G.k === 'stair') return G.g.some((f) => !f.dead) ? `🛡 Cận vệ còn ${G.g.filter((f) => !f.dead).length}/2 · ` : '';
  if (G.k === 'line') return G.i <= 2 ? `🚧 Tuyến ${G.i}/2: hạ ${Math.min(G.kills, G.need)}/${G.need} · ` : '';
  if (G.k === 'bar') return battle.gate && !battle.gate.down ? `🚧 Rào tôn ${gp()}% · ` : '';
  if (G.k === 'cap') { const a = G.pts.find((p) => !p.own && p.p > 0); return G.all ? '' : `🚩 Chiếm điểm ${G.pts.filter((p) => p.own).length}/3${a ? ` · đang chiếm ${Math.round(a.p)}%` : ''} · `; }
  if (G.k === 'chase') return G.done ? '' : `🏃 Đuổi ${battle.cls.boss.split(' ')[0]}: chốt ${G.i}/3 · `;
  return '';
}
function gdxGoal(c, at) {
  const B = c.boss.split(' ')[0], st = c.gst;
  if (st === 0) { battle.goal = { k: 'line', i: 1, need: Math.max(6, Math.round(battle.queue * .26)), kills: 0 };
    at(1500, () => banner('ĐƯỜNG TÀU: GDTX giữ 2 tuyến – đường ray rồi đống tà vẹt. Hạ đủ quân giữ tuyến thì tuyến vỡ; vỡ tuyến 2 thì Đen ra mặt!', 3.4)); }
  else if (st === 1) { battle.goal = { k: 'bar' };
    battle.gate = { hp: 170, max: 170, q: 4, z: -4, down: false, L: OUTW.barL, hw: 5.9, front: 8, back: [-13.5, -6.5], nm: 'RÀO TÔN', cam: [[8, 1.2, 2.5], [6.5, 1.8, 4]], look: [[0, 1.3, -4], [0, .8, -5.5]],
      slot: [-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8].map((x) => ({ pos: new V3(x, 0, -3.25), radius: .3, state: 'idle', dead: false, team: 1, gateSlot: 1 })) };
    at(1500, () => banner('GẦM CẦU: GDTX dựng rào tôn chắn lối – dẹp đám phía trước rồi cả đội xô đổ rào!', 3.2)); }
  else if (st === 2) {
    const pts = [[-12, 4], [12, 4], [0, -10]].map(([x, z]) => { const ring = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.65, 28), new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: .7, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(x, .05, z); OUTW.evG.add(ring); box(.1, 3.2, .1, 0x777777, x, 1.6, z, OUTW.evG);
      return { x, z, p: 0, own: 0, ring, flag: box(.9, .6, .04, 0x4a4a2a, x + .5, .6, z, OUTW.evG) }; });
    battle.goal = { k: 'cap', pts, all: false };
    at(1500, () => banner('SÂN TRUNG TÂM: chiếm 3 điểm cắm cờ – đứng trong vòng lúc không còn địch. Chiếm đủ thì Lộc hết chỗ trốn!', 3.2)); }
  else if (st === 3) { battle.goal = { k: 'chase', i: 0, cp: [-6.5, -11, -14.6], done: false }; spawnBoss(c, 0, -1.5);
    at(900, () => { show('bossBar', true); bossIntro(c); });
    at(2600, () => banner(`HÀNH LANG: ${B} chạy sâu vào trong, mỗi chốt để đàn em chặn – đuổi kịp, dồn nó vào chân tường!`, 3.2)); }
}
function lineStep() {
  const GL = battle.goal, c = battle.cls; if (!GL || GL.k !== 'line' || GL.i > 2) return;
  const alive = fighters.filter((f) => f.team === 1 && !f.dead).length;
  if (GL.kills < GL.need && !(battle.queue <= 0 && alive === 0)) return;
  GL.kills = 0; GL.i++; shake = .4; sfx('heavy'); morale(1, -12); morale(0, 10);
  if (GL.i === 2) { banner('TUYẾN 1 VỠ! GDTX bỏ đường ray, lùi về đống tà vẹt!', 2.4); for (const f of fighters) if (f.team === 1 && !f.dead && !f.boss && f.pos.z > -5.5) f.fleeT = 1.6; }
  else { banner(`TUYẾN 2 VỠ! ${c.boss.toUpperCase()} ra mặt!`, 2.4); battle.queue = Math.min(battle.queue, 6);
    if (!battle.bossF) { spawnBoss(c, ...bp(0, -9.5)); for (let i = 0; i < 4; i++) spawnMember(); bossIntro(c); } }
}
function capStep(dt) {
  const GL = battle.goal; if (!GL || GL.k !== 'cap' || GL.all || battle.openT > 0) return;
  for (const P of GL.pts) { if (P.own) continue; let a = 0, e = 0;
    for (const f of fighters) if (!f.dead && f.team !== 2 && f.state !== 'down' && (f.pos.x - P.x) ** 2 + (f.pos.z - P.z) ** 2 < 7) { if (f.team === 0) a += f.isPlayer ? 2 : 1; else e++; }
    if (a && !e) P.p = Math.min(100, P.p + dt * (6 + 5 * Math.min(a, 5))); else if (e && !a) P.p = Math.max(0, P.p - dt * 10);
    P.ring.material.color.setHSL(P.p / 100 * .33, .9, .5); P.flag.position.y = .6 + P.p / 100 * 2.3;
    if (P.p >= 100) { P.own = 1; P.flag.material.color.setHex(BAND); const n = GL.pts.filter((p) => p.own).length; morale(0, 8); morale(1, -10); sfx('heavy'); shake = .25;
      if (n < 3) banner(`CHIẾM ĐIỂM ${n}/3! Cờ đỏ Hắc Long cắm giữa sân GDTX!`, 2);
      else { GL.all = true; const c = battle.cls; banner(`CHIẾM ĐỦ 3 ĐIỂM! ${c.boss.toUpperCase()} hết chỗ trốn – ra mặt!`, 2.6); battle.queue = Math.min(battle.queue, 8);
        if (!battle.bossF) { spawnBoss(c, ...bp(0, -9.5)); for (let i = 0; i < 4; i++) spawnMember(); bossIntro(c); } } } }
}
function chaseStep() {
  const GL = battle.goal, b = battle.bossF; if (!GL || GL.k !== 'chase' || GL.done || !b || b.dead || battle.openT > 0) return;
  b.inv = Math.max(b.inv, .2); const B = b.name.split(' ')[0];
  if (b.runTo || player.pos.distanceTo(b.pos) > 4.5) return;
  if (GL.i < 3) { b.runTo = [clamp(b.pos.x * .3, -2, 2), GL.cp[GL.i++]]; b.runT = 6; b.say(pick(['Đuổi theo đi! Hahaha!', 'Anh em, chặn nó lại!', 'Bắt được tao đã!']), true); banner(`${B} bỏ chạy sâu vào hành lang – đuổi theo! (chốt ${GL.i}/3)`, 1.6); }
  else { GL.done = true; b.inv = 0; shake = .4; sfx('heavy'); b.say('Hết đường rồi… Được! Lại đây!', true); banner(`${B.toUpperCase()} BỊ DỒN VÀO CHÂN TƯỜNG – hết đường chạy!`, 2.4); morale(0, 12); }
}
// chiêu riêng 4 tướng GDTX – luôn có vạch đỏ báo trước để né
const SK = { sweep: { dmg: 12, kb: 6, stun: .8, heavy: true, knock: true, unblock: true }, ram: { dmg: 14, kb: 8, stun: .9, heavy: true, knock: true, unblock: true }, bottle: { dmg: 8, kb: 2.5, stun: .7, unblock: true } };
function skWind(b, t, pose) { b.state = 'attack'; b.atk = { start: t, active: .05, rec: .3, pose, dmg: 0, range: 0, nohit: true, lunge: 0 }; b.atkName = 'sk'; b.t = 0; b.hitSet.clear(); b.swung = false; b.chainLeft = 0; b.vel.set(0, 0, 0); }
function skTel(x, z, r, t, fire, upd) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: .4, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, .06, z); OUTW.evG.add(m); const T = { m, t, t0: t, fire, upd }; battle.sk.tel.push(T); return T; }
const skHit = (x, z, r, hit, from) => { for (const f of fighters) if (f.team === 0 && !f.dead && f.state !== 'down' && (f.pos.x - x) ** 2 + (f.pos.z - z) ** 2 < r * r) f.takeHit(hit, from); };
function genStep(dt) {
  const c = battle.cls, b = battle.bossF; if (!c.fin || c.duelOnly) return;
  const S = battle.sk ||= { cd: 4, tel: [], n: 0 };
  for (const T of S.tel.slice()) { T.t -= dt; T.m.material.opacity = Math.sin(T.t * 22) > 0 ? .5 : .22; if (T.upd) T.upd(T);
    if (T.t <= 0) { (T.m.parent || OUTW.evG).remove(T.m); if (T.b) OUTW.evG.remove(T.b); S.tel.splice(S.tel.indexOf(T), 1); if (b && !b.dead && !battle.over) T.fire(); } }
  if (S.dash) { const D = S.dash; D.t -= dt; for (const f of fighters) if (f.team === 0 && !f.dead && !D.hit.has(f) && f.pos.distanceTo(b.pos) < 1.4) { D.hit.add(f); f.takeHit(SK.ram, b); } if (D.t <= 0 || b.dead) S.dash = null; }
  if (!b || b.dead || battle.over || battle.duel || (battle.goal && battle.goal.k === 'chase' && !battle.goal.done)) return;
  if ((S.cd -= dt) > 0 || !['idle', 'walk'].includes(b.state) || battle.openT > 0) return;
  const tgt = player.alive && player.pos.distanceTo(b.pos) < 13 ? player : fighters.filter((f) => f.team === 0 && !f.dead && f.state !== 'down' && f.pos.distanceTo(b.pos) < 11).sort((p, q) => (q.hero - p.hero) || p.pos.distanceTo(b.pos) - q.pos.distanceTo(b.pos))[0]; // bản 112: tướng GDTX ra chiêu cả với tướng mình, không chỉ Phong
  if (!tgt) return;
  S.cd = rand(5, 7); b.faceToward(tgt); const k = c.gst;
  if (!S.told) { S.told = 1; banner(`⚠ ${b.name.split(' ')[0]} có chiêu riêng: ${['QUÉT GẬY vòng tròn – thấy vòng đỏ thì chạy ra ngoài', 'LAO HÚC theo đường thẳng – né sang ngang', 'NÉM CHAI theo vòng – rời khỏi vòng đỏ', 'gọi quân VÂY – đánh tan vòng vây trước'][k]}`, 3); }
  if (k === 0) { skWind(b, 1, 'overhead'); b.say('Dạt ra hết!', true);
    skTel(b.pos.x, b.pos.z, 3.2, 1, () => { skHit(b.pos.x, b.pos.z, 3.4, SK.sweep, b); popup(b.pos.clone().setY(2.8), 'QUÉT GẬY!', 'big'); shake = .45; sfx('heavy'); }, (T) => T.m.position.set(b.pos.x, .06, b.pos.z)); }
  else if (k === 1) { const d = tgt.pos.clone().sub(b.pos).setY(0).normalize(); skWind(b, .85, 'jabR'); b.say('Tránh đường!', true);
    const g = new THREE.Group(); g.position.set(b.pos.x, .06, b.pos.z); g.rotation.y = Math.atan2(d.x, d.z); OUTW.evG.add(g);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 10), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: .4, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.z = 5; g.add(m);
    S.tel.push({ m, b: g, t: .85, fire: () => { b.face = Math.atan2(d.x, d.z); b.state = 'attack'; b.atk = { start: 0, active: .5, rec: .35, dash: true, lunge: 20, pose: 'jabR', dmg: 0, range: 0, nohit: true }; b.atkName = 'sk'; b.t = 0; b.chainLeft = 0;
      S.dash = { t: .5, hit: new Set() }; popup(b.pos.clone().setY(2.8), 'LAO HÚC!', 'big'); sfx('heavy'); } }); }
  else if (k === 2) { skWind(b, .5, 'swing'); b.say('Đứng xa tao ném!', true);
    const tg = [tgt, ...fighters.filter((f) => f !== tgt && f.team === 0 && !f.dead && f.pos.distanceTo(b.pos) < 11).slice(0, 2)];
    tg.forEach((f, i) => { const x = f.pos.x, z = f.pos.z, p0 = b.pos.clone(), bo = box(.18, .4, .18, 0x3a8a4a, p0.x, 1.6, p0.z, OUTW.evG);
      const T = skTel(x, z, 1.5, 1.1 + i * .3, () => { skHit(x, z, 1.6, SK.bottle, b); popup(new V3(x, 1.5, z), 'CHOANG!', 'big'); sfx('heavy'); },
        (T) => { const q = 1 - T.t / T.t0; bo.position.set(p0.x + (x - p0.x) * q, 1.6 + Math.sin(q * Math.PI) * 3, p0.z + (z - p0.z) * q); bo.rotation.x += .3; }); T.b = bo; }); }
  else { if (S.n >= 3) { S.cd = 99; return; } S.n++; b.say('VÂY NÓ LẠI!!', true); banner(`${b.name.split(' ')[0]}: "VÂY NÓ LẠI!"`, 1.6); skWind(b, .8, 'overhead');
    const Bd = W.bounds; for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + rand(0, 1), x = clamp(tgt.pos.x + Math.cos(a) * 3.6, Bd.x0 + .8, Bd.x1 - .8), z = clamp(tgt.pos.z + Math.sin(a) * 3.6, Bd.z0 + .8, Bd.z1 - .8);
      skTel(x, z, .7, .9, () => { spawnMember(); const f = fighters[fighters.length - 1]; f.pos.set(x, 0, z); f.chargeT = 1.5; }); } }
}
// ----- cảnh phim GDTX -----
const camFace = (a, o, k) => { const d = o.pos.clone().sub(a.pos).setY(0).normalize(); return a.pos.clone().addScaledVector(d, 2.6 - k * .5).add(new V3(d.z * .6, 1.85 * a.g.scale.x, -d.x * .6)); };
function allianceCine(c) { // mở màn: liên minh tập hợp ở đầu đường tàu, máy quay lướt qua từng phe
  const P = player.pos.clone(), L = CAMP.map((S) => [S, fighters.find((f) => f.team === 0 && !f.dead && f.name === S.boss)]).filter(([, f]) => f), Bo = battle.baoF && !battle.baoF.dead ? battle.baoF : null;
  const LN = { 'THPT Bến Sông': 'Bến Sông có mặt! Đứa nào chạy – tụi tao chặn!', 'THPT Kỹ Thuật': 'Kỹ Thuật đây! Bẫy tụi nó gài, tụi tao tháo hết!', 'THPT Thiết Lĩnh': 'Thiết Lĩnh đi đầu! Khiên lên!', 'Trường nghề Cầu Sắt': 'Cầu Sắt dẫn đường – lối này tụi tao thuộc lòng!' };
  const cu = (f, line) => ({ d: 2.2, p: (k) => f.pos.clone().add(new V3(.5 - k * .3, 1.75 * f.g.scale.x, -2.6 + k * .4)), l: () => f.pos.clone().setY(1.7 * f.g.scale.x), on: () => { f.face = Math.PI; f.say(line, true); } });
  cinePlay([
    { d: 3.2, p: [[-6, 1.3, -6.5], [5, 2, -6]], l: [[-2, 1.4, 6], [2, 1.6, 6]], on: () => { const e = fighters.find((f) => f.team === 1 && !f.dead); if (e) e.say('Cả quận… kéo sang thật à?!', true); } },
    ...L.map(([S, f]) => cu(f, LN[S.s] || 'Có mặt!')),
    ...(Bo ? [cu(Bo, 'Hổ "Sẹo"… mười năm rồi. Hôm nay tao tới đòi.')] : []),
    { d: 3.8, p: [[P.x, 2.2, P.z + 3], [P.x, 17, P.z + 14]], l: [[P.x, 1.6, P.z - 8], [P.x, 1, P.z - 5]],
      on: () => { player.say('NĂM TRƯỜNG MỘT LÒNG – XUẤT PHÁT!', true); fist([...L.map((x) => x[1]), ...(Bo ? [Bo] : []), ...fighters.filter((f) => f.team === 0 && f.sold && !f.dead).slice(0, 6)], 'MỘT LÒNG');
        crawl(`LIÊN MINH ${L.length + 1} TRƯỜNG vs ${CAMP_FIN.s.toUpperCase()}`, '5 màn: đường tàu → gầm cầu → sân trung tâm → hành lang → sân thượng'); } }
  ], unfist, animAll);
}
function stayCine(S, go) { // chuyển màn: trường ở lại dàn hàng chắn lối phía sau, phần còn lại đi tiếp
  const B = W.bounds, nm = [S.boss, gOf(S, 0), gOf(S, 1), gOf(S, 2)];
  const mem = fighters.filter((f) => f.team === 0 && !f.dead && !f.isPlayer && f.state !== 'down' && (f.allyS === S.s || nm.includes(f.name)));
  if (!mem.length) return go();
  const h = mem.find((f) => f.name === S.boss) || mem[0], lz = B.z1 - 2.5, rest = fighters.filter((f) => f.team === 0 && !f.dead && !mem.includes(f) && f.state !== 'down');
  const goal = mem.map((f, i) => new V3(clamp((i - (mem.length - 1) / 2) * 1.5, B.x0 + 1, B.x1 - 1), 0, lz)), st0 = mem.map((f) => f.pos.clone()), short = S.s.replace(/^(THPT |Trường nghề )/, '').toUpperCase();
  cinePlay([
    { d: 3.2, p: [[-3, 1.2, lz - 3.5], [2, 1.4, lz - 3]], l: [[0, 1.4, lz + 8], [0, 1.5, lz + 8]], on: () => h.say('Tụi bây tới đi! Qua được tụi tao đã!', true) },
    { d: 2.8, p: [[0, 2, lz + 7], [0, 2.4, lz + 6]], l: [[0, 1.4, lz], [0, 1.4, lz]], on: () => fist(mem.slice(0, 6), short) },
    { d: 2.8, p: [[0, 6, lz + 2], [0, 13, lz + 6]], l: [[0, 1, lz - 6], [0, 1, B.z0]], on: () => player.say('Đi! Đừng để công anh em ở lại!', true) }
  ], () => { unfist(); go(); }, (dt, T) => { animAll(dt); const k = Math.min(1, T / 2.6);
    mem.forEach((f, i) => { if (f.atk === FIST && f.state === 'attack') return; f.pos.lerpVectors(st0[i], goal[i], ease(k));
      if (k < 1) { if (f.state !== 'walk') f.set('walk'); f.vel.set(0, 0, 3); f.face = Math.atan2(goal[i].x - st0[i].x, goal[i].z - st0[i].z); } else { if (f.state === 'walk') f.set('idle'); f.vel.set(0, 0, 0); f.face = 0; } });
    if (T > 6) for (const f of rest) { f.pos.z -= dt * 3.5; if (f.state !== 'walk') f.set('walk'); f.vel.set(0, 0, -3.5); f.face = Math.PI; } });
}
function hoCine(c) { // sân thượng: Hổ "Sẹo" ra mặt dưới mưa
  const T = battle.td, b = battle.bossF; if (!b || !T) return;
  const mid = () => b.pos.clone().add(player.pos).multiplyScalar(.5).setY(1.3), sp = battle.spec || [];
  cinePlay([
    { d: 3.4, p: [[-19, .7, -7.5], [-16.5, 1.3, -6]], l: () => b.pos.clone().setY(1.6), on: () => player.say('Lên tới nơi rồi.', true) },
    { d: 3.6, p: (k) => camFace(b, player, k), l: () => b.pos.clone().setY(1.75 * b.g.scale.x),
      on: () => { b.faceToward(player); b.say('Bốn tướng của tao nằm hết dưới kia… Được. Mưa này hợp để kết thúc.', true); crawl(`TRÙM CUỐI · ${c.boss.toUpperCase()}`, 'Sân thượng GDTX – một chọi một dưới mưa'); } },
    { d: 4.4, p: (k) => { const a = .4 + ease(k) * Math.PI * 1.4; return new V3(T.cx + Math.sin(a) * 7.5, 2 + k * 2.5, T.cz + Math.cos(a) * 7.5); }, l: mid,
      on: () => sp.slice(0, 4).forEach((f, i) => setTimeout(() => { if (shot) f.say(pick(['Anh Hổ! Anh Hổ!', 'Đập nó đi anh!', 'Nó dám lên tận đây…', 'Không ai xen vào!']), true); }, 300 + i * 900)) },
    { d: 2.4, p: (k) => camFace(player, b, k), l: () => player.pos.clone().setY(1.75), on: () => { player.faceToward(b); player.say('Hôm nay kết thúc thật.', true); } }
  ], null, animAll);
}
function hoP2Cine(b) { // nổi điên: rút gậy sắt, quay chậm cận mặt
  const d = player.pos.clone().sub(b.pos).setY(0).normalize(), sd = new V3(-d.z, 0, d.x), mid = () => b.pos.clone().add(player.pos).multiplyScalar(.5).setY(1.3);
  skWind(b, 2.4, 'overhead');
  cinePlay([{ d: 2.6, p: (k) => b.pos.clone().addScaledVector(d, 2.2 - k * .4).addScaledVector(sd, .8).setY(.9 + k * .3), l: () => b.pos.clone().setY(1.9), on: () => b.say('Mày tưởng tao đánh tay không thật à?!', true) },
    { d: 1.8, p: (k) => mid().addScaledVector(sd, 6 - k).setY(2), l: mid }], null, animAll);
}
function hoP3() { // còn 1/3 máu: hô đàn em trèo lên sân thượng; có anh Bão thì Bão chặn đám đó
  const b = battle.bossF, n = save.gdx.bao ? 6 : 4, cl = []; battle.hoP3 = true; shake = .5; sfx('heavy');
  banner(`${b.name.toUpperCase()}: "ANH EM ĐÂU! LÊN HẾT ĐÂY!" – đàn em trèo lên sân thượng!`, 2.8); b.say('ANH EM ĐÂU! LÊN HẾT ĐÂY!', true);
  for (let i = 0; i < n; i++) { spawnMember(); const f = fighters[fighters.length - 1]; f.pos.set(-9 + i * 18 / Math.max(1, n - 1) + rand(-.5, .5), -2.2, -14.4); f.climb = 1; f.face = 0; cl.push(f); }
  let bao = null;
  if (save.gdx.bao) { bao = new Fighter({ team: 0, lt: true, name: BAO.boss, slot: 9, x: -18.2, z: -8.6, face: Math.PI / 2, st: ltStats(STYLE.kick.base, scaleSt(soldierStats(), 1.6)), atks: ['b_kick', 'b_jab', 'b_kick'], cd: [.7, 1.1], look: { ...bossLook(BAO), scale: 1.16 } });
    bao.makeLabel(`${BAO.boss} · đàn anh`, '#9fe0ff'); bao.climb = 1; battle.baoF = bao; }
  const P = player.pos.clone();
  cinePlay([
    { d: 2.6, p: [[-2, 2.4, -8.5], [1.5, 2.8, -9.5]], l: [[0, -.5, -14.5], [0, .8, -14]], on: () => cl[0] && cl[0].say('Lên! Lên! Cứu anh Hổ!', true), upd: (k) => { for (const f of cl) f.pos.y = -2.2 + Math.min(1, k * 1.5) * 2.2; } },
    ...(bao ? [{ d: 2.8, p: [[-13, 1.8, -4], [-13.5, 2.2, -5]], l: () => bao.pos.clone().setY(1.6), on: () => bao.say('Một chọi một mà gọi người à? Đám này để tao!', true),
      upd: (k, dt) => { const v = new V3(-12, 0, -9).sub(bao.pos).setY(0); if (v.length() > .3) { v.normalize(); bao.pos.addScaledVector(v, 4 * dt); bao.face = Math.atan2(v.x, v.z); bao.vel.copy(v).multiplyScalar(4); if (bao.state !== 'walk') bao.set('walk'); } } }] : []),
    { d: 2, p: [[P.x + 1.2, 1.9, P.z + 2.4], [P.x + .9, 1.8, P.z + 2]], l: [[P.x, 1.7, P.z], [P.x, 1.7, P.z]], on: () => player.say(bao ? 'Cảm ơn anh Bão!' : 'Gọi bao nhiêu cũng được.', true) }
  ], () => { for (const f of cl) { f.pos.y = 0; f.chargeT = 1.5; } if (bao) { bao.set('idle'); bao.vel.set(0, 0, 0); } }, animAll);
}
function roofPaint(fin) { if (!ROOF.hlG) return; ROOF.hlG.visible = !fin; ROOF.gdG.visible = fin; ROOF.gdFlag.position.y = 6.4; for (const o of ROOF.winG.children.slice()) ROOF.winG.remove(o); }
function gdxEndCine(done) { // cả quận quy phục: Hổ quỳ, đàn em bỏ gậy, cờ GDTX hạ, cờ liên minh kéo lên, Phong đứng mép sân thượng nhìn xuống cả quận
  const c = battle.cls, b = battle.bossF, at = b.pos.clone();
  let dir = player.pos.clone().sub(at).setY(0); if (dir.length() < .1) dir.set(0, 0, 1); dir.normalize();
  if (player.pos.distanceTo(at) > 5 || player.pos.distanceTo(at) < 2) player.pos.copy(at).addScaledVector(dir, 3.2);
  const cl = new Fighter({ team: 2, st: MEMBER, x: at.x, z: at.z, face: Math.atan2(dir.x, dir.z), look: bossLook(c) }); cl.g.scale.copy(b.g.scale); cl.set('down');
  b.g.visible = false; if (b.p.shadow) b.p.shadow.visible = false; show('bossBar', false); player.faceToward(cl); player.set('idle');
  const side = new V3(-dir.z, 0, dir.x), sp = fighters.filter((f) => ((f.spec && !f.ownSpec) || (f.team === 1 && f !== b)) && !f.dead), sticks = [];
  const sch = [['HẮC LONG', BAND], ...CAMP.filter(allied).map((S) => [S.s.replace(/^(THPT |Trường nghề )/, '').toUpperCase(), S.col])];
  const pg = new THREE.Group(); pg.visible = false; ROOF.winG.add(pg);
  const flags = sch.map(([t, col], i) => { const x = -1.5 + i * 2.3; box(.12, 6.5, .12, 0x444444, x, 3.25, -14.4, pg); const f = plane(1.8, 1, pixTex(120, 66, (g) => { g.fillStyle = hex(col); g.fillRect(0, 0, 120, 66); g.font = 'bold 30px monospace'; const fs = Math.min(30, 30 * 108 / g.measureText(t).width) | 0; g.font = `bold ${fs}px monospace`; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 60, 34); }), x + .95, 1, -14.38, pg); f.material.side = THREE.DoubleSide; return f; });
  for (const f of fighters) if (f.ownSpec) { f.team = 0; f.spec = 0; }
  const al = fighters.filter((f) => f.team === 0 && !f.dead && !f.isPlayer), goal = new V3(clamp(player.pos.x, -3, 3), 0, 12.6);
  const fin = () => { ROOF.gdFlag.position.y = 1; pg.visible = true; flags.forEach((f) => { f.position.y = 5.9; }); unfist(); done(); };
  cinePlay([
    { d: 3.6, p: [[at.x + side.x * 3.2 + dir.x * 1.2, 1.1, at.z + side.z * 3.2 + dir.z * 1.2], [at.x + side.x * 2.6 + dir.x * 1.6, 1.3, at.z + side.z * 2.6 + dir.z * 1.6]], l: [[at.x, .9, at.z], [at.x, 1, at.z]],
      on: () => { slowT = 0; cl.set('getup'); setTimeout(() => { if (shot) { cl.set('bow'); cl.say('…GDTX thua rồi. Từ nay cả quận nghe theo Hắc Long.', true); } }, 1000); } },
    { d: 3.6, p: [[at.x - 8, 3.2, at.z + 7], [at.x + 8, 3.6, at.z + 7]], l: [[at.x - 2, 1, at.z], [at.x + 2, 1, at.z]],
      on: () => sp.forEach((f, i) => setTimeout(() => { if (!shot) return; const s = box(.09, .09, 1.1, 0x6a4a2a, f.pos.x + Math.sin(f.face) * .5, 1.1, f.pos.z + Math.cos(f.face) * .5, ROOF.winG); s.rotation.y = f.face; sticks.push(s);
        f.set('bow'); if (i % 4 === 0) f.say(pick(['Bỏ gậy xuống…', 'Anh Hổ thua thật rồi…', 'Thôi… hết rồi.', 'Hắc Long…']), true); }, 200 + i * 150)) },
    { d: 4.6, p: [[5, 2.4, 1], [4, 3.2, 0]], l: [[4.6, 4, -14], [4, 4.4, -14]],
      upd: (k) => { ROOF.gdFlag.position.y = 6.4 - Math.min(1, k * 2.2) * 5.4; pg.visible = k > .4; flags.forEach((f, i) => { f.position.y = 1 + clamp((k - .45 - i * .06) * 2.6, 0, 1) * 4.9; }); } },
    { d: 5, p: [[0, 2.2, -3], [0, 9, -6]], l: [[0, 1.6, 10], [0, -6, 48]],
      on: () => { player.say('Từ nay… không ai bắt nạt học sinh nữa.', true); fist(al.slice(0, 6), 'HẮC LONG'); crawl('BÁ VƯƠNG CẢ QUẬN', `Liên minh ${sch.length} trường · cờ Hắc Long trên nóc GDTX`); },
      upd: (k, dt) => { const v = goal.clone().sub(player.pos).setY(0), d = v.length(); if (d > .2) { v.normalize(); player.pos.addScaledVector(v, Math.min(d, 3.2 * dt)); player.face = Math.atan2(v.x, v.z); player.vel.copy(v).multiplyScalar(3.2); if (player.state !== 'walk') player.set('walk'); } else if (player.state === 'walk') { player.set('idle'); player.vel.set(0, 0, 0); player.face = 0; } } }
  ], fin, (dt) => { animAll(dt); for (const s of sticks) s.position.y = Math.max(.06, s.position.y - dt * 3); });
}
// ----- Sự kiện riêng mỗi trường (một lần mỗi màn) -----
const CART_HIT = { dmg: 9, kb: 7, stun: .9, unblock: true, knock: true };
function schoolEv() {
  battle.ev = 1; const c = battle.cls, k = OUT_THEME[c.school], B = W.bounds;
  if (k === 'bs') { banner('NƯỚC SÔNG TRÀN VÀO SÂN! Đất trơn – bị đánh là trượt xa!', 2.6); sfx('heavy');
    for (let i = 0; i < 6; i++) { const x = rand(B.x0 + 2, B.x1 - 2), z = rand(B.z0 + 2, B.z1 - 2), r = rand(1.4, 2.2);
      const m = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: 0x4a7a9a, transparent: true, opacity: .75 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .03, z); OUTW.evG.add(m);
      (OUTW.slick ||= []).push({ x, z, r }); } }
  else if (k === 'kt') { banner('XE ĐẨY HÀNG LAO NGANG SÂN! Thấy vạch đỏ thì tránh ra!', 2.6); cartGo(2); }
  else if (k === 'tl') { banner('ĐỘI KHIÊN THIẾT LĨNH XẾP HÀNG! Đánh vòng sườn hoặc dùng đòn nặng phá thế!', 2.8); sfx('heavy');
    const z = clamp(player.pos.z - 5, B.z0 + 1.5, B.z1 - 1.5);
    for (let i = 0; i < 4; i++) { spawnMember(); const f = fighters[fighters.length - 1]; f.pos.set(clamp(player.pos.x + (i - 1.5) * 1.5, B.x0 + 1, B.x1 - 1), 0, z); f.face = 0;
      f.blockCh = .75; f.maxHp = f.hp = Math.round(f.maxHp * 1.5); box(.12, 1, .8, 0x6a6e74, .42, 1.05, .3, f.g); f.say(i % 2 ? 'GIỮ HÀNG!' : 'KHIÊN LÊN!', true); } }
  else if (k === 'cs') { banner('MAI PHỤC! Quân Cầu Sắt nhảy ra từ toa tàu bỏ!', 2.6); shake = .35; sfx('heavy'); morale(0, -8);
    for (let i = 0; i < 6; i++) { spawnMember(); const f = fighters[fighters.length - 1], sx = i % 2 ? 1 : -1; f.pos.set(clamp(sx * rand(12.4, 14), B.x0 + .8, B.x1 - .8), 0, clamp(rand(-.4, 2.6), B.z0 + .8, B.z1 - .8)); f.chargeT = 2; if (i < 2) f.say('Bất ngờ chưa!', true); } }
}
function cartGo(n) {
  const B = W.bounds, m = new THREE.Group(); OUTW.evG.add(m);
  box(2, .9, 1.4, 0x9a6a2a, 0, .75, 0, m); box(1.9, .5, 1.3, 0x5a7a9a, 0, 1.45, 0, m); box(.1, .9, 1.2, 0x555555, -1.05, 1.2, 0, m);
  for (const dx of [-.7, .7]) for (const dz of [-.6, .6]) box(.3, .3, .12, 0x222222, dx, .2, dz, m);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(B.x1 - B.x0 + 4, 1.8), new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: .35 })); w.rotation.x = -Math.PI / 2; OUTW.evG.add(w);
  battle.cart = { n, m, w, dir: 1, t: 0, z: 0, hit: new Set() }; cartAim();
}
function cartAim() { const K = battle.cart, B = W.bounds; K.z = clamp(player.pos.z + rand(-1.5, 1.5), B.z0 + 1, B.z1 - 1); K.t = -1.6; K.hit.clear(); K.w.position.set((B.x0 + B.x1) / 2, .04, K.z); K.w.visible = true; K.m.position.set(-K.dir * 60, 0, K.z); }
function cartStep(dt) {
  const K = battle.cart; if (!K) return; const B = W.bounds; K.t += dt;
  if (K.t < 0) { K.w.material.opacity = Math.sin(K.t * 18) > 0 ? .45 : .15; return; }
  K.w.visible = false;
  const x = (K.dir > 0 ? B.x0 - 3 : B.x1 + 3) + K.dir * K.t * 12; K.m.position.set(x, 0, K.z); K.m.rotation.y = K.dir > 0 ? 0 : Math.PI;
  for (const f of fighters) if (!f.dead && f.team !== 2 && !K.hit.has(f) && Math.abs(f.pos.x - x) < 1.3 && Math.abs(f.pos.z - K.z) < 1.1) { K.hit.add(f);
    f.takeHit(CART_HIT, { pos: new V3(x - K.dir * 2, 0, f.pos.z), st: { atk: 10 }, buff: 1, team: -1, isPlayer: false, name: 'Xe đẩy hàng', atkName: 'cart', say() {} }); }
  if (K.t * 12 > B.x1 - B.x0 + 6) { if (--K.n > 0) { K.dir *= -1; cartAim(); banner('XE ĐẨY QUAY ĐẦU LAO LẠI!', 1.4); } else { K.m.visible = false; battle.cart = null; } }
}
function grandOpen() { // mở màn trận lớn: tên trận chạy ngang, hai phe dàn hàng, tướng hai bên hô khẩu hiệu, rồi cùng xung phong
  const c = battle.cls, G = battle.grand, foe = () => { const L = fighters.filter((f) => f.team === 1 && !f.dead); return L.find((f) => f.boss) || L.find((f) => f.lt) || pick(L); };
  const mine = () => { const L = fighters.filter((f) => f.team === 0 && !f.dead && !f.isPlayer); return battle.baoF && !battle.baoF.dead ? battle.baoF : L.find((f) => f.allyS && f.lt && !/^Phó/.test(f.name || '')) || L.find((f) => f.hero) || pick(L); };
  const T = G === 'fin' ? [`⚔ PHẢN CÔNG · LIÊN MINH ${allyN() + 1} TRƯỜNG vs ${CAMP_FIN.s.toUpperCase()} ⚔`, '5 màn: đường tàu → gầm cầu → sân trung tâm → hành lang → sân thượng'] 
    : G === 'gw' ? [`⚔ ĐẠI CHIẾN KHỐI ${homeGr()} vs KHỐI ${c.gw} ⚔`, 'Cả khối kéo ra giữa sân trường']
    : G === 'inv' ? [`⚔ ${c.id.toUpperCase()} KÉO QUÂN ĐÁNH VÀO CỔNG ⚔`, 'Giữ cổng trường Hắc Long']
    : [`⚔ ${c.name.toUpperCase()} · ${c.school.toUpperCase()} ⚔`, c.tip];
  if (!battle.cined) crawl(T[0], T[1]); banner('HAI PHE DÀN HÀNG – CHỜ HIỆU LỆNH…', 2); sfx('heavy');
  const say = (fn, txt) => () => { const f = fn(); if (f) { f.say(txt, true); popup(f.pos.clone().setY(2.7), txt, 'big'); } };
  const e1 = G === 'fin' ? 'GDTX! KHÔNG LUẬT LỆ GÌ HẾT!' : G === 'gw' ? `KHỐI ${c.gw}! GIỮ SÂN!` : 'Không đứa nào được qua!';
  const a1 = G === 'fin' ? (battle.baoF ? 'Mười năm rồi, Hổ "Sẹo". Hôm nay tao trả.' : 'Trả thù cho anh em! Năm trường một lòng!') : G === 'gw' ? `Khối ${homeGr()} đây!` : 'Hắc Long! Một lòng!';
  const e2 = G === 'fin' ? 'Cầm gậy lên! Phang hết!' : pick(BARK.open1);
  battle.gq = [[.5, say(foe, e1)], [1.9, say(mine, a1)], [3.1, say(foe, e2)], [4.4, () => { player.say('ANH EM! XÔNG LÊN!', true); banner(`${heroName().toUpperCase()}: "ANH EM! XÔNG LÊN!"`, 1.4); }]];
}
function grandStep() { const el = 5.6 - battle.openT; while (battle.gq && battle.gq.length && battle.gq[0][0] <= el) battle.gq.shift()[1](); }
function spawnHelper(h, x, z) {
  const s = STYLE[h.style], g = gradeMul(h.grade) * HARD * .85;
  const o = { team: 1, lt: true, name: `${h.boss} (${h.id})`, x: x + rand(-4, 4), z: z + rand(-1, 1), st: { ...s.base, hp: s.base.hp * TUONG.hp * g, atk: s.base.atk * TUONG.atk * g, def: s.base.def * g }, cd: [.75, 1.2], look: bossLook(h) };
  for (const k of SKILL_KEYS) if (k !== 'cmd') o[k] = s[k];
  new Fighter(o); banner(`${h.boss} (${h.id}) đến trợ chiến!`, 2);
}
function conquerFx(c) { // thu phục lớp nào thì đám của lớp đó thôi đánh/chiếm/bắt nạt
  let t = '';
  if (save.raid && save.raid.by === c.id) { t += ` ${c.id} về phe nên thôi đánh ${save.raid.id}.`; save.raid = null; }
  for (const id in save.lost) if (save.lost[id].by === c.id) { delete save.lost[id]; save.loyal[id] = 40; t += ` ${c.id} trả lại ${id}!`; }
  if (save.stu.bully && save.stu.bully.by === c.id) save.stu.bully = null;
  delete save.truce[c.id]; delete save.tribute[c.id];
  return t + facWonFx(c) + takeClassZones(c.id);
}
function takeClassZones(id) { // thu phục lớp: khu của lớp đó về tay mình, chư hầu được tự do
  let t = ''; const z = Object.keys(ZONES).filter((k) => save.zones[k] === id);
  for (const k of z) save.zones[k] = 'phong';
  if (z.length) t += ` Chiếm luôn khu ${z.map((k) => ZONES[k][0]).join(', ')}.`;
  for (const b in save.vassal) if (save.vassal[b] === id || b === id) delete save.vassal[b];
  if (save.ally && (save.ally.a === id || save.ally.b === id)) save.ally = null;
  delete save.power[id];
  return t;
}
function factionTick() { // sau mỗi trận lớn
  initZones();
  let t = '';
  const foes = CLASSES.filter((c) => !isWon(c) && classState(c) !== 'soon'), cur = battle && battle.cls && battle.cls.id;
  for (const c of foes) if (c.id !== cur) save.power[c.id] = Math.min(.3, (save.power[c.id] || 0) + .025); // bị bỏ qua thì mạnh dần
  if (zoneOwn('street') && battle && !battle.hub && battle.over) t += ' Đầu phố bàn tán:' + fameChange(3);
  return t + facTick() + vasTick() + diploTick() + invTick() + hitTick() + hoiEvTick();
}
// lệnh phục kích: trong trường chỉ bị đánh lén khi một phe đối địch ra lệnh (báo trước bằng tin đồn, hiệu lực 2 ngày)
const hitAny = () => !!(save.hit && FACS[save.hit.f] && save.day - save.hit.d <= 2 && facAlive(save.hit.f) && !facFriendly(save.hit.f));
const hitOn = (id) => hitAny() && facOf(id) === save.hit.f;
function hitTick() {
  if (hitAny()) return ''; save.hit = null;
  if (isWon(LONG)) return ''; // Hắc Long Hội ra lệnh: hội nào còn dưới trướng Long thì phải nghe
  const L = Object.keys(FACS).filter((f) => facAlive(f) && !save.vas[f] && !pactOf(f, 'nap') && !pactOf(f, 'ally') && !(save.tailImm && save.tailImm.f === f && save.day <= save.tailImm.d));
  if (!L.length || Math.random() >= .12 + .1 * hoiAliveN()) return '';
  const f = pick(L.flatMap((f) => relOf(f) <= -50 ? [f, f] : [f]));
  if (relOf(f) >= 15 || (hoiAliveN() === 1 && Math.random() < .5)) return ` 🐉 Long ra lệnh cho ${FACS[f].name} phục kích Phong – nhưng ${facLeader(f).boss} lờ đi.${hoiAliveN() === 1 ? ' Hắc Long Hội giờ chỉ còn trơ trọi, chẳng ai sợ nữa.' : ' Phe đó đang nể Phong.'}`;
  save.hit = { f, d: save.day };
  return ` 🗡 Tin đồn: Long "Hắc Long" ra lệnh cho ${FACS[f].name} PHỤC KÍCH Phong trong trường (2 ngày) – gặp đầu gấu ${FACS[f].short} đi dạo hay vào hẻm sau là bị đánh lén. Lấy lòng phe đó (quan hệ ≥ 15) hoặc ký không xâm phạm để họ lờ lệnh.`;
}
// ---------- Đợt phe phái 1: 3 phe đối thủ, lãnh thổ sống, ngoại giao điểm số ----------
const FACS = {
  vo: { name: 'HỘI VÕ', short: 'HỘI VÕ', col: 0x2d6cdf, cls: ['10B', '11B', '12B'], rel0: -10, terr: 'nhà thể chất · khu thể thao', way: 'Thượng võ: nể người thắng tay đôi, ghét kẻ chơi bẩn' },
  quay: { name: 'BĂNG QUẬY', short: 'BĂNG QUẬY', col: 0xe8501a, cls: ['10D', '11A', '12D'], rel0: -35, terr: 'hẻm sau · nhà xe', way: 'Hỗn loạn: hay gây sự, dễ bị ly gián, dễ trở mặt' },
  tren: { name: 'HỘI THƯỢNG LƯU', short: 'THƯỢNG LƯU', col: 0x8a3ab0, cls: ['10A', '11C', '12A'], rel0: 0, terr: 'căng tin · nhà đa năng', way: 'Tính toán: nể kẻ mạnh, thích quà cáp (tặng đồ ăn được lòng hơn)' },
};
const PACT = { nap: ['Không xâm phạm', 0, 0, 5], pass: ['Mượn đường', 10, 10, 5], ally: ['Liên minh', 40, 40, 4] }; // [tên, điểm cần, giá, số ngày]
const facOf = (id) => save.fac[id] || null;
// Hệ phe bản 98: 3 hội dưới quyền Hắc Long Hội (mỗi hội 1 lớp 10, 1 lớp 11, thủ lĩnh lớp 12) + 2 lớp trung lập. Khối chỉ còn là cấp mạnh/yếu.
const NEUTRAL = ['10C', '12C'];
const hoiAliveN = () => Object.keys(FACS).filter((f) => facAlive(f)).length;
const hoiLock = (c) => { const f = c && !isWon(c) && facOf(c.id); if (!f || !FACS[f]) return null; const o = facCls(f).filter((x) => x !== c); return o.length && facLeader(f) === c ? o : null; }; // thủ lĩnh: hạ hết đàn em/phó trước
const hoiBoss = (c) => { const f = c && !isWon(c) && facOf(c.id); return !!(f && FACS[f] && facCls(f).length === 1 && facCls(f)[0] === c); }; // thủ lĩnh, đàn em đã hạ hết
const hoiTag = (id) => { const f = facOf(id); return f && FACS[f] ? FACS[f].short : NEUTRAL.includes(id) ? 'TRUNG LẬP' : ''; };
function hoiInfo() { return ' Phe: ' + Object.keys(FACS).map((f) => { const L = facLeader(f); return `${FACS[f].name} – ${facAlive(f) ? `thủ lĩnh ${L.boss} (${L.id}), còn ${facCls(f).length} lớp` : 'đã khuất phục'}`; }).join(' · ') + ` · trung lập: ${NEUTRAL.filter((id) => CLASSES.some((c) => c.id === id && !isWon(c))).join(', ') || 'hết'}.`; }
function hoiFall(c) { // hạ lớp cuối của một hội (thủ lĩnh): cả hội khuất phục, không còn nghe lệnh Long
  const f = save.fac[c.id]; if (!f || !FACS[f] || facAlive(f)) return '';
  updateDecor(); const n = hoiAliveN();
  return ` 🏳 ${FACS[f].name} KHUẤT PHỤC: địa bàn ${FACS[f].terr} treo cờ ${phNm()}, mỗi ngày nộp 1 lính. ${n ? `Long còn ${n} hội dưới trướng – Hắc Long Hội yếu đi.` : 'Cả 3 hội đã bỏ Long – Hắc Long Hội chỉ còn cận vệ!'}`;
}
const facCls = (f) => CLASSES.filter((c) => !isWon(c) && facOf(c.id) === f);
const facAlive = (f) => facCls(f).length > 0;
const relOf = (f) => f && FACS[f] ? save.rel[f] ?? FACS[f].rel0 : 0; // lớp không thuộc hội nào: trung lập
const relTxt = (v) => v <= -50 ? 'Thù địch' : v < -10 ? 'Lạnh nhạt' : v < 15 ? 'Trung lập' : v < 40 ? 'Thân thiện' : 'Thân thiết';
const pactOf = (f, k) => (save.pact[f] || {})[k] || 0;
function addRel(f, d) { if (!FACS[f]) return 0; save.rel[f] = clamp(relOf(f) + d, -100, 100); return d; }
function facLeader(f) { const L = facCls(f), O = save.lead && save.lead[f] && L.find((c) => c.id === save.lead[f]); if (O) return O; return L.length ? L.reduce((a, c) => c.grade > a.grade || (c.grade === a.grade && strengthMul(c.id) > strengthMul(a.id)) ? c : a) : null; }
function facStr(f) { return facCls(f).reduce((s, c) => s + strengthMul(c.id) * (1 + (c.grade - 10) * .3), 0) + .3 * Object.keys(ZONES).filter((k) => facOf(save.zones[k]) === f).length; }
function initFacs() {
  for (const f in FACS) for (const id of FACS[f].cls) if (!save.fac[id]) save.fac[id] = f;
}
function facNews(t) { save.news.unshift(`Ngày ${save.day}: ${t}`); save.news = save.news.slice(0, 8); return ` 📢 ${t}`; }
function facWar() { // các phe tự đánh nhau giành khu / lớp
  const alive = Object.keys(FACS).filter((f) => facAlive(f) && !save.vas[f]); if (alive.length < 2) return '';
  let A = pick(alive), B = pick(alive.filter((x) => x !== A && antiOf(A) !== x)), t0 = '';
  if (save.sow && alive.includes(save.sow.a) && alive.includes(save.sow.b)) { A = save.sow.a; B = save.sow.b; if (antiOf(A) === B) t0 = antiEnd('Phong ly gián, hai phe quay ra đánh nhau'); }
  save.sow = null; if (!B) return '';
  const zB = Object.keys(ZONES).filter((k) => facOf(save.zones[k]) === B), cB = facCls(B).filter((c) => classState(c) !== 'won');
  if (!save.brawl && !t0 && Math.random() < 1 / 3) { const zs = Object.keys(ZONES).filter((k) => facOf(save.zones[k]) === B), k = zs.length ? pick(zs) : pick(['pitch', 'gym', 'football', 'back']);
    save.brawl = { a: A, b: B, k, d: save.day }; return facNews(`⚔ ${FACS[A].name} kéo người đánh ${FACS[B].name} ở ${ZONES[k][0]} – Phong tới chen vào được (hết hôm nay).`); }
  return t0 + facWarEnd(A, B);
}
// ===== ĐỢT 3: hội tự vận động – thua liên tiếp thì đảo chính, hỗn chiến, tranh lớp trung lập, sự kiện riêng =====
function hoiWin(f) { (save.hl || (save.hl = {}))[f] = 0; }
function hoiLose(f) { const H = save.hl || (save.hl = {}); H[f] = (H[f] || 0) + 1; return H[f] >= 2 ? hoiCoup(f) : ''; }
function hoiCoup(f) { // hội thua 2 lần liền: lớp mạnh thứ hai lật đổ thủ lĩnh
  save.hl[f] = 0; const L = facLeader(f), o = facCls(f).filter((c) => c !== L); if (!L || !o.length) return '';
  const N = o.reduce((a, c) => c.grade * 10 + strengthMul(c.id) > a.grade * 10 + strengthMul(a.id) ? c : a); (save.lead || (save.lead = {}))[f] = N.id;
  save.power[N.id] = Math.min(.3, (save.power[N.id] || 0) + .1); const d = Math.round(rand(-25, 25)); addRel(f, d);
  return facNews(`ĐẢO CHÍNH trong ${FACS[f].name}: thua liền hai trận, ${N.boss} (${N.id}) lật đổ ${L.boss} (${L.id}) làm thủ lĩnh – mạnh thêm 10%, ${d >= 0 ? 'dễ nói chuyện với Phong hơn' : 'ghét Phong hơn'}.`);
}
function hoiEvTick() { // đầu ngày: hết hạn hỗn chiến / lớp trung lập bị ép, sinh sự kiện mới
  let t = ''; const B = save.brawl;
  if (B && B.d < save.day) { save.brawl = null; if (facAlive(B.a) && facAlive(B.b)) t += facWarEnd(B.a, B.b); }
  const N = save.np, alive = Object.keys(FACS).filter((f) => facAlive(f) && !save.vas[f]);
  if (N && N.d < save.day - 1) { save.np = null; const c = CLASSES.find((x) => x.id === N.id);
    if (c && !isWon(c) && !facOf(c.id)) { const f = N.f2 && Math.random() < .5 ? N.f2 : N.f; if (facAlive(f)) { save.fac[c.id] = f; t += facNews(`Phong bỏ mặc, ${c.boss} (${c.id}) đành theo ${FACS[f].name}.`); } } }
  else if (!N && alive.length) { const free = CLASSES.filter((c) => NEUTRAL.includes(c.id) && !isWon(c) && !facOf(c.id));
    if (free.length && Math.random() < .25) { const c = pick(free), f = pick(alive), f2 = alive.length > 1 && Math.random() < .35 ? pick(alive.filter((g) => g !== f)) : null;
      save.np = { id: c.id, f, f2, d: save.day };
      t += facNews(f2 ? `${FACS[f].name} và ${FACS[f2].name} cùng kéo người ép ${c.id} theo phe – sắp đụng độ ở ${PLACE[c.id][0]}! (2 ngày)` : `${FACS[f].name} kéo người ép ${c.id} theo phe ở ${PLACE[c.id][0]} – Phong đuổi đi thì ${c.boss} nể (2 ngày).`); } }
  if (save.heist && save.heist.d < save.day) save.heist = null;
  const qOk = facAlive('quay') ? relOf('quay') >= -40 && !save.vas.quay : FACS.quay.cls.some((id) => save.won.includes(id));
  if (!save.heist && qOk && wd() < 5 && Math.random() < .2) { save.heist = { d: save.day }; t += ' 🛵 Băng Quậy rủ Phong đi một "phi vụ" – gặp ở nhà xe hôm nay.'; }
  t += scaleEvTick();
  if (wd() === 5 && save.satW !== yWeek()) t += ' 🥋 Thứ 7: LÔI ĐÀI ở nhà thể chất.';
  if (wd() === 4 && save.partyW !== yWeek()) t += ' 🥂 Thứ 6: Thượng Lưu mở tiệc ở nhà đa năng.';
  return t;
}
// ---- bản 117: từ chương RA PHỐ tới trận cuối – việc chuẩn bị cho GDTX trong trường: mỗi buổi 1–2 điểm "!" ở chỗ cụ thể, hết buổi thì hết hạn ----
const GPREP = {
  la: { ic: '🕵', t: (z) => `Người lạ lảng vảng ở ${z} – ra hỏi chuyện`, fight: 1 },
  chot: { ic: '🚧', t: (z) => `Dựng chốt canh ở ${z}`, fight: 1 },
  tap: { ic: '🥋', t: (z) => `Dạy đàn em thế phòng thủ ở ${z}`, fight: 1 },
  tin: { ic: '📣', t: (z) => `Học sinh có tin muốn báo – ở ${z}`, fight: 0 } };
const gprepOn = () => campOpen() && !save.campFin && !closedNow();
function gprepGen() {
  const key = save.day * 10 + (save.slot || 0), G = save.gp; if (G && G.key === key) return G;
  let note = '';
  if (G && G.L.some((e) => !e.done && e.k === 'la')) { save.fame = Math.max(0, save.fame - 3); note = 'Người lạ lần trước đã lẻn đi mất – danh tiếng −3.'; }
  const zs = Object.keys(ZONES).sort(() => Math.random() - .5), n = Math.random() < .5 ? 1 : 2, ks = Object.keys(GPREP).sort(() => Math.random() - .5);
  save.gp = { key, L: zs.slice(0, n).map((z, i) => ({ k: ks[i], z, done: 0 })) };
  if (note) banner(note, 2.4);
  return save.gp;
}
function gprepSpots(L) {
  if (!gprepOn()) return; const G = gprepGen();
  G.L.forEach((e, i) => { if (e.done) return; const Z = ZONES[e.z], D = GPREP[e.k];
    L.push({ x: Z[1] - Z[4] - 1, z: Z[2] + 1, c: 0x8a8a3a, t: `[J] ❗ ${D.ic} ${D.t(Z[0])}`, fn: () => gprepGo(i) }); });
}
function gprepGo(i) {
  const e = save.gp.L[i], Z = ZONES[e.z], at = new V3(Z[1], 0, Z[2]); e.done = 1;
  const P = { la: [['b', '…Tao đứng chờ bạn. Cấm à?'], ['phong', 'Áo mày có mùi dầu máy đường tàu. GDTX cho mày sang đếm người à?'], ['b', 'Đếm xong rồi. Giờ thì đánh!']],
    chot: [['tung', `Đặt anh em canh ở ${Z[0]} – có đứa lạ nào lò dò là biết ngay.`], ['phong', 'Dựng đi. Tao đứng trông buổi đầu.'], ['nar', '…Chưa kịp dựng xong thì bọn GDTX mò tới thử chốt.']],
    tap: [['khoa', 'Bọn GDTX đánh bằng gậy, vây từ hai bên. Đàn em mình phải biết đứng lưng tựa lưng.'], ['phong', 'Tao làm "địch". Đứa nào giữ được thế thì tao nhận vào đội.']],
    tin: null }[e.k];
  if (e.k === 'tin') {
    const T = pick([['Em thấy mấy anh xăm trổ đứng bên kia đường tàu nhìn sang trường mình cả buổi.', 'Ừ. Tụi nó đang đếm xem mình có bao nhiêu người.'],
      ['Anh trai em học GDTX. Nó bảo anh Hổ "Sẹo" đang gom gậy.', 'Gom bao nhiêu thì cũng phải cầm bằng tay. Cảm ơn em.'],
      ['Tối qua có đứa lạ hỏi giờ tan học của trường mình ở quán nước đầu phố.', 'Từ mai tan học đi thành nhóm. Bảo các lớp giùm anh.'],
      ['Mấy anh Cầu Sắt nói GDTX từng đánh sập cả một trường nghề.', 'Trường mình không phải trường nghề.']]);
    talk([['b', T[0]], ['phong', T[1]]], () => { save.fame += 5; giveXp('phong', 15); const k = Math.random() < .5 ? sqAdd('phong', 1) : 0; banner(`📣 Tin về GDTX · danh tiếng +5 · +15 kinh nghiệm${k ? ' · 1 em xin theo cận vệ' : ''}`, 2.6); persist(); }, { boss: 'Học sinh lớp 10', color: 0x6ab0e0 });
    return;
  }
  talk(P, () => startHubFight('gprep', { k: e.k, z: Z[0] }, at), { boss: 'Người lạ', color: 0x8a8a3a });
}
function gprepFight(arg, c, cx, cz) {
  const k = arg.k; battle.gpk = k; battle.gpz = arg.z;
  if (k === 'tap') { // đấu tập: Phong + vài đàn em mới (team 0) vs 'địch giả' là đàn em cũ – nhẹ tay
    for (let i = 0; i < 4; i++) new Fighter({ team: 0, sold: true, st: scaleSt(soldierStats(), .8), atks: ['b_jab'], cd: [1.3, 2.3], x: cx + (i - 1.5) * 1.4, z: cz + 2.5, face: Math.PI, look: factionLook() });
    for (let i = 0; i < 5; i++) new Fighter({ team: 1, x: cx + (i - 2) * 1.6, z: cz - 2.5, st: scaleSt(MEMBER, gradeMul(11)), atks: ['e_jab'], cd: [1.2, 2.2], weapon: Math.random() < .5 ? 'gay' : null, forceW: 1, look: factionLook() });
    banner('ĐẤU TẬP: giữ thế, hạ "quân GDTX giả" cầm gậy!', 2.2); return;
  }
  thanTin(cx, cz); const m = STYLE.bat.mem, st = scaleSt(MEMBER, gradeMul(13) * (1 + ageMul())), n = k === 'chot' ? 6 : 4;
  for (let i = 0; i < n; i++) new Fighter({ team: 1, x: cx + (i - (n - 1) / 2) * 1.6, z: cz - 3 + rand(-1, 1), st, atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], weapon: Math.random() < .5 ? 'gay' : null, forceW: 1, look: memberLook(c) });
  const L = new Fighter({ team: 1, lt: true, name: k === 'la' ? 'Trinh sát GDTX' : 'Đội dò chốt GDTX', x: cx, z: cz - 4.5, st: ltStats(STYLE.bat.base, st), atks: ['b_heavy', 'b_jab'], cd: [.9, 1.5], weapon: 'gay', forceW: 1, look: { ...memberLook(c), scale: 1.08 } });
  L.say(k === 'la' ? 'Về báo anh Hổ: trường này đông nhưng non!' : 'Chốt gì mà mỏng thế!', true); ltCard(`⚔ ${L.name}`, 'Trung tâm GDTX Quận', '#8a8a3a');
  banner(k === 'la' ? 'Bắt trinh sát GDTX!' : `Giữ chốt ${arg.z}!`, 2); shake = .3;
}
function gprepEnd(win, fd, up) {
  const k = battle.gpk;
  if (!win) return [k === 'tap' ? 'BUỔI TẬP CHƯA ỔN' : 'ĐỂ CHÚNG THOÁT…', k === 'tap' ? 'Đàn em chưa giữ được thế. Hôm khác tập lại.' : 'Bọn GDTX chạy về bên kia đường tàu, chắc chắn sẽ kể lại hết.', fd - 3];
  const xp = k === 'tap' ? 35 : 30; up('phong', xp); save.team.slice(0, 1).forEach((id) => up(id, 20));
  const add = (n) => { let g = sqAdd('phong', n); for (const id of save.team) { if (g >= n) break; g += sqAdd(id, n - g); } return g; };
  const nr = add(k === 'tap' ? 2 : 1);
  const msg = { la: 'Trinh sát GDTX khai: "Anh Hổ bảo đợi trường mày đánh xong bốn trường kia đã."', chot: `Chốt ${battle.gpz} đứng vững – bọn dò chốt bỏ chạy.`, tap: 'Đàn em đã biết đứng lưng tựa lưng chống gậy.' }[k];
  return [{ la: 'BẮT ĐƯỢC TRINH SÁT!', chot: 'CHỐT ĐỨNG VỮNG!', tap: 'BUỔI TẬP THÀNH CÔNG!' }[k], `${msg} +${xp} kinh nghiệm.${nr ? ` ${nr} học sinh xem xong xin theo phe mình.` : ''}`, fd + (k === 'la' ? 10 : 6)];
}
// ---- bản 118: sau GDTX – mạch "Người kế nghiệp" (4 màn, điểm "!" vàng, mỗi màn cách 1 ngày) ----
const HEIR_C = [['Bảo "Lì"', '10A', 'brawl', 'Bị đánh ba lần vẫn đứng dậy, không bao giờ bắt nạt ai.'], ['Vy "Gió"', '10C', 'trick', 'Nhanh, né giỏi, nói ít – cả khối 10 nể.'], ['Tín "Còi"', '10B', 'kick', 'Nhỏ con nhưng đá rất đau, hay đứng ra che bạn.']];
const HEIR_AT = [['pitch', 'Sân bóng lớn'], ['bike', 'Nhà xe'], ['gate', 'Cổng trường'], ['back', 'Sân sau']];
const heirOn = () => save.campFin && !(save.year > 0 && !save.heir);
const heirC = () => HEIR_C[(save.heir && save.heir.c) || 0];
function heirSpots(L) {
  if (!save.campFin) return; const H = save.heir ||= { st: 0, d: save.day };
  if (H.st >= 4 || save.day < H.d) return; const [z] = HEIR_AT[H.st], Z = ZONES[z];
  const T = ['Người kế nghiệp – chuyện của năm sau', `${heirC()[0]}: thử thách 1 – dẹp tàn quân GDTX bắt nạt học sinh`, `${heirC()[0]}: thử thách 2 – giữ cổng trước kẻ thách đấu`, `${heirC()[0]}: tay đôi trùm mới của GDTX`][H.st];
  L.push({ x: Z[1] + Z[4] + 1.2, z: Z[2] - 1, c: 0xffd23a, t: `[J] ❗ 👑 ${T}`, fn: heirGo });
}
function heirGo() {
  const H = save.heir, [z] = HEIR_AT[H.st], Z = ZONES[z], at = new V3(Z[1], 0, Z[2]), [nm, cl, , ds] = heirC();
  if (H.st === 0) {
    talk([['khoa', 'GDTX tan rồi. Cả quận gọi mày là bá vương.'], ['tung', 'Nhưng năm sau tụi mình lên 12, rồi ra trường. Ai giữ trường?'], ['phong', 'Tao hứa với Hổ "Sẹo": đánh có luật, không bắt nạt học sinh. Lời hứa đó phải có người giữ tiếp.'], ['khoa', 'Khối 10 có ba đứa được việc. Mày chọn đi.']],
      () => menuOpen('NGƯỜI KẾ NGHIỆP', 'Chọn một em khối 10 để rèn làm trùm trường khóa sau. Em ấy sẽ đánh cùng Phong ở 3 thử thách.', HEIR_C.map(([n, c, , d], i) => [`${n} (${c}) – ${d}`, () => {
        H.c = i; H.st = 1; H.d = save.day + 1; persist(); talk([['b', 'Em… em á? Em chỉ không thích nhìn người ta bị bắt nạt thôi.'], ['phong', 'Thế là đủ. Mai bắt đầu.']], () => banner(`👑 ${n} là người kế nghiệp · thử thách 1 mở từ ngày mai`, 2.6), { boss: n, color: 0xffd23a });
      }])));
    return;
  }
  const P = [null, [['b', 'Anh Phong! Mấy thằng GDTX cũ đang chặn học sinh lớp 10 ở nhà xe đòi tiền!'], ['phong', `${nm.split(' ')[0]}, lần này em đứng trước. Anh đi sau.`]],
    [['nar', 'Một đám lạ mặt từ quận bên kéo tới cổng: "Nghe nói bá vương cả quận ở đây? Ra đây thử tay."'], ['phong', `${nm.split(' ')[0]}. Cổng này của em.`], ['b', 'Vâng!']],
    [['nar', 'GDTX đã có trùm mới. Nó hẹn gặp ở sân sau – không phải gặp Phong.'], ['b', 'Hổ "Sẹo" thua mày. Tao muốn thử xem đứa mày chọn được bao nhiêu.'], ['phong', 'Nó đánh. Tao đứng xem.'], ['phong', '(Bấm J để hô cổ vũ đúng lúc – mỗi lần hô trúng, em ấy hăng thêm.)']]][H.st];
  talk(P, () => startHubFight('heir', { st: H.st }, at), { boss: H.st === 1 ? 'Học sinh lớp 10' : H.st === 2 ? nm : 'Trùm mới GDTX', color: H.st === 3 ? 0x4a4a2a : 0xffd23a });
}
function heirMk(cx, cz) {
  const [nm, cl, sty] = heirC(), S = STYLE[sty];
  const f = new Fighter({ team: 0, lt: true, name: nm, x: cx + 1.2, z: cz + 2.4, face: Math.PI, st: ltStats(S.base, scaleSt(soldierStats(), 1.5 + .1 * save.heir.st)), atks: S.atks, dodge: S.dodge, block: S.block, cd: [.9, 1.5], look: { ...factionLook(), scale: 1 } });
  f.makeLabel(`👑 ${nm}`, '#ffd23a'); battle.heirF = f; return f;
}
function heirFight(arg, c, cx, cz) {
  const st = arg.st, m = STYLE.bat.mem, g = gradeMul(13) * (1 + ageMul()); battle.heirSt = st;
  const H = heirMk(cx, cz);
  if (st === 3) { // tay đôi: em ấy vs trùm mới, Phong đứng ngoài vòng hô
    battle.heirDuel = { t: 3, win: 0, hit: 0 }; player.pos.set(cx, 0, cz + 6.5); player.faceTo(new V3(0, 0, -1));
    H.pos.set(cx, 0, cz + 2); H.maxHp = H.hp = Math.round(H.maxHp * 1.4);
    const b = new Fighter({ team: 1, boss: true, name: 'Mão "Xích"', x: cx, z: cz - 2, st: { ...STYLE.vet.base, hp: STYLE.vet.base.hp * 1.8, atk: STYLE.vet.base.atk * 1.2, def: STYLE.vet.base.def * 1.1 }, atks: STYLE.vet.atks, block: .3, cd: [.8, 1.3], look: { ...memberLook(c), scale: 1.12 } });
    b.makeLabel('Mão "Xích" · trùm mới GDTX', '#ff7a5a'); battle.bossF = b; show('bossBar', true); $('bossName').textContent = 'Mão "Xích" · trùm mới GDTX';
    ltCard('⚔ Mão "Xích"', 'Trùm mới Trung tâm GDTX', '#8a8a3a'); setRing('duel', 4.6, 0xffd23a).position.set(cx, .05, cz);
    player.team = 2; banner(`TAY ĐÔI: ${H.name} vs Mão "Xích" – Phong đứng ngoài, bấm J đúng lúc để hô!`, 3); return;
  }
  thanTin(cx, cz);
  const n = st === 1 ? 6 : 8, st0 = scaleSt(MEMBER, g * (st === 2 ? 1.1 : 1));
  for (let i = 0; i < n; i++) new Fighter({ team: 1, x: cx + (i - (n - 1) / 2) * 1.5, z: cz - 3 + rand(-1, 1), st: st0, atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], weapon: st === 1 && Math.random() < .5 ? 'gay' : null, forceW: 1, look: st === 1 ? memberLook(c) : memberLook({ school: 'Quận bên', color: 0x6a2a2a }) });
  const L = new Fighter({ team: 1, lt: true, name: st === 1 ? 'Đen "Gậy Gộc" (tàn quân)' : 'Kẻ thách đấu quận bên', x: cx, z: cz - 4.5, st: ltStats(STYLE.bat.base, st0), atks: ['b_heavy', 'b_jab'], cd: [.9, 1.5], weapon: st === 1 ? 'gay' : null, forceW: 1, look: { ...memberLook(c), scale: 1.08 } });
  ltCard(`⚔ ${L.name}`, st === 1 ? 'Tàn quân GDTX' : 'Quận bên', '#8a3a3a');
  if (st === 1) { new Fighter({ team: 2, st: MEMBER, x: cx + 5, z: cz + 3, face: -2, look: stuLook(0) }); banner(`Dẹp tàn quân GDTX – để ${H.name} đứng trước!`, 2.2); }
  else banner(`Giữ cổng cùng ${H.name}! Em ấy mà gục là thua.`, 2.2);
  shake = .3;
}
function heirCheer() {
  const D = battle.heirDuel, H = battle.heirF; if (!D || !H || H.dead) return;
  if (D.win > 0) { D.win = 0; D.hit++; H.hypeT = 5; H.hp = Math.min(H.maxHp, H.hp + Math.round(H.maxHp * .15)); popup(player.pos.clone().setY(2.6), pick(['CỐ LÊN!', 'ĐỨNG DẬY!', 'ĐÁNH ĐI!']), 'big'); H.say(pick(['Vâng!', 'Em còn đánh được!', 'Hự!']), true); sfx('special'); }
  else popup(player.pos.clone().setY(2.4), '…', 'blk');
}
function heirStep(dt) {
  const H = battle.heirF; if (!H || battle.over) return;
  const D = battle.heirDuel;
  if (D) { const b = battle.bossF; player.hp = player.maxHp;
    if (D.win > 0 && (D.win -= dt) <= 0) D.win = 0;
    if ((D.t -= dt) <= 0) { D.t = rand(3.5, 5.5); D.win = 1.3; banner('📣 HÔ NGAY! (J)', 1.2); }
    if (b && !b.dead) $('bossFill').style.width = Math.max(0, b.hp / b.maxHp * 100) + '%';
    if (b && b.target !== H) b.target = H; if (H.target !== b) H.target = b;
  }
  if (H.dead || H.hp <= 0) { battle.over = true; sfx('lose'); banner(`${H.name} gục…`, 2); setTimeout(() => { if (mode === 'battle') finishBattle(false); }, 1600); }
}
function heirEnd(win, fd, up) {
  const H = save.heir, [nm] = heirC(), st = battle.heirSt; player.team = 0; dropRing('duel');
  if (!win) { H.d = save.day + 1; return [st === 3 ? `${nm.toUpperCase()} THUA TRẬN NÀY` : 'CHƯA QUA THỬ THÁCH', `${nm} lau máu mũi: "Mai em xin đánh lại." Thử lại từ ngày mai.`, fd - 2]; }
  H.st = st + 1; H.d = save.day + 1; up('phong', 30); save.team.slice(0, 2).forEach((id) => up(id, 30));
  const am = (v) => { for (const S of CAMP) save.amity[S.s] = Math.min(100, amityOf(S) + v); };
  if (st === 1) { am(5); return ['TRÙM TRƯỜNG TỬ TẾ', `Đen "Gậy Gộc" bỏ chạy. Các em lớp 10 đứng sau lưng ${nm} chứ không phải sau lưng Phong. Tình thân năm trường +5. +30 kinh nghiệm.`, fd + 10]; }
  if (st === 2) { am(5); return ['CỔNG VẪN ĐỨNG', `Kẻ thách đấu quận bên rút lui: "Bá vương chưa cần ra tay đã thế này…" Tình thân năm trường +5. +30 kinh nghiệm.`, fd + 12]; }
  am(10); snap(`${nm} – trùm trường khóa sau`); save.fame += 30;
  return ['NGƯỜI KẾ NGHIỆP!', `Mão "Xích" gục trước ${nm}. Phong khoác vai em ấy: "Từ năm sau, trường là của em. Nhớ: đánh có luật." Danh hiệu mới: BÁ VƯƠNG TRUYỀN NGÔI. Ảnh vào album. Tình thân năm trường +10.`, fd + 30];
}
// ---------- bản 122: ĐẠI CHIẾN BÃI SÔNG – bãi đất rất rộng ven sông, liên quân 2–3 trường ngoài, viện binh hai đầu bãi ----------
// save.river: { w: tuần đã xét chiến thư, e: { sch: [chỉ số trường], d: hạn } | null, wins, ne: ngày hết "nể mặt" }
const RIVER_SCH = [
  { s: 'THPT Bãi Bồi', col: 0x8a7a3a, style: 'brawl', boss: 'Khải "Phù Sa"', gens: ['Lục "Bùn Non"', 'Phát "Lở Đất"'], grade: 12.8 },
  { s: 'THPT Ven Đê', col: 0x3a7a5a, style: 'grapple', boss: 'Đông "Kè Đá"', gens: ['Hải "Bao Cát"', 'Lâm "Cống Ngầm"'], grade: 12.9 },
  { s: 'Trường nghề Bến Phà', col: 0x2a4a7a, style: 'bat', boss: 'Sang "Mái Chèo"', gens: ['Thọ "Dây Neo"', 'Mạnh "Phao Sắt"'], grade: 13.1 },
];
const rvS = (i) => { if (i >= CAMP.length) return RIVER_SCH[i - CAMP.length]; const S = CAMP[i]; return { s: S.s, col: S.col, style: S.style, boss: S.boss, gens: [S.g1, S.g2, S.g3], grade: S.grade }; };
const rvCls = (S) => ({ id: S.s, school: S.s, name: S.s, grade: S.grade, style: S.style, boss: S.boss, color: S.col, hair: 0x111111, out: true });
const rvShort = (S) => S.s.replace(/^THPT |^Trường nghề /, '');
const rvNames = (L) => L.map(rvShort).join(' + ');
const riverOn = () => campOpen();
const riverNe = () => !!(save.river && save.river.ne > save.day); // thắng đại chiến: trường ngoài nể mặt 7 ngày
function rvPick() { // trường ngoài chưa hàng đi trước, thiếu thì các trường ven sông bù vào
  const foe = CAMP.map((S, i) => i).filter((i) => (save.camp[CAMP[i].s] || 0) < 4).sort(() => Math.random() - .5);
  const far = RIVER_SCH.map((S, i) => CAMP.length + i).sort(() => Math.random() - .5);
  const n = Math.random() < .5 ? 2 : 3; return [...foe.slice(0, Math.random() < .5 ? 1 : 2), ...far].slice(0, n);
}
function riverGen() {
  const R = save.river ||= { w: 0, e: null, wins: 0, ne: 0 };
  if (R.e && save.day > R.e.d) { R.e = null; save.fame = Math.max(0, save.fame - 5); banner('📜 Bỏ hẹn chiến thư bãi sông – trường ngoài cười nhạo: danh tiếng −5', 3); persist(); }
  const wk = (save.year || 0) * 100 + yWeek();
  if (!R.e && R.w !== wk) { R.w = wk;
    if (Math.random() < .7) { R.e = { sch: rvPick(), d: save.day + 2 }; persist();
      banner(`📜 CHIẾN THƯ: liên quân ${rvNames(R.e.sch.map(rvS))} hẹn Phong ra BÃI SÔNG trong 2 ngày – tới vòng xanh ở cổng trường để xuất quân.`, 4.2); } }
  return R.e;
}
function riverSpots(L) {
  if (!riverOn() || mode !== 'hub') return; const E = riverGen(); if (!E) return; const k = E.d - save.day;
  L.push({ x: 4.2, z: 16.4, c: 0x3ab0ff, t: `[J] ⚔ ĐẠI CHIẾN BÃI SÔNG – liên quân ${rvNames(E.sch.map(rvS))} (${k > 0 ? `còn ${k} ngày` : 'hạn chót hôm nay'})`, fn: riverGo });
}
function riverGo() {
  const E = save.river && save.river.e; if (!E) return; const L = E.sch.map(rvS), M = L.reduce((a, b) => (b.grade > a.grade ? b : a));
  const info = `Bãi đất trống ven sông, rộng gấp mấy sân trường. Liên quân: ${L.map((S) => `${S.s} (tướng ${S.gens[0]})`).join(', ')}. ` +
    `Quân dự bị hai bên chạy vào từ hai đầu bãi: địch từ bờ sông, mình từ phía đê. Hạ hết viện binh địch thì tổng tư lệnh ${M.boss} ra mặt – hạ hắn là thắng. ` +
    `Thắng: danh tiếng + kinh nghiệm lớn, ảnh kỷ niệm, danh hiệu "Bá chủ bờ sông", trường ngoài nể mặt 7 ngày (địch trường ngoài yếu đi 10%). Trong trận: M hoặc chạm bản đồ nhỏ để xem toàn cảnh.`;
  menuOpen('📜 ĐẠI CHIẾN BÃI SÔNG', info, [['XUẤT QUÂN RA BÃI SÔNG', () => { fadeFrom(); startBattle(riverCls()); }], ['ĐỂ SAU', () => {}, true]]);
}
function riverCls() {
  const L = save.river.e.sch.map(rvS), M = L.reduce((a, b) => (b.grade > a.grade ? b : a)), nm = rvNames(L);
  return { id: 'BÃI SÔNG', school: M.s, name: 'Đại chiến bãi sông', grade: Math.min(14, M.grade + .2), style: M.style, boss: M.boss, color: M.col, hair: 0x111111, desc: '',
    tip: 'Viện binh kéo tới từ hai đầu bãi – hết viện binh địch thì tổng tư lệnh ra mặt', epi: `TỔNG TƯ LỆNH LIÊN QUÂN ${nm.toUpperCase()}`,
    out: true, river: true, outK: null, step: 0, fin: false, place: ['BÃI SÔNG', 0, 0, 44, 20], bossMul: { hp: 2, atk: 1.15 }, rvL: L,
    pre: [['b', `Hết viện binh rồi thì tao ra. ${L.length} trường đứng sau lưng tao – tổng tư lệnh không chạy.`], ['phong', 'Bãi sông rộng thế này, đủ chỗ cho cả liên quân nằm.'], ['b', 'Nói hay lắm. Vào!']],
    post: [['b', `…${nm} rút. Từ nay thấy áo Hắc Long là tránh đường.`], ['phong', 'Nhớ lấy. Bãi sông này giờ là của tụi tôi.']] };
}
function riverStart(c) {
  const B = battle; B.rv = { i: 0, n: c.rvL.length * 2, seen: [], cur: null, myW: 0, myT: 24, hold: 0, ph2: 0 }; // bản 124: mỗi trường kéo tới 2 đợt
  DOOR_IN[0] = 0; DOOR_IN[1] = 23.5;
  const ours = () => fighters.filter((f) => f.team === 0 && !f.dead).length, want = Math.round(Math.min(fieldCap() * .46, 92)); let j = 0; // anh em toàn trường kéo ra bãi: phe mình đủ đông cho trận lớn
  while (ours() < want && j < 120) { const f = spawnSoldier(12 + (j % 40), false); f.pos.set(-36 + (j % 24) * 3.1 + rand(-.4, .4), 0, 12 + Math.floor(j / 24) * 1.8 + rand(-.3, .3)); j++; }
  enemyCap(); B.queue = B.q0 = Math.round((ours() + 4) * (1.4 + .6 * c.rvL.length) * (B.chX || 1));
  rvWave(true);
  banner(`🌊 ĐẠI CHIẾN BÃI SÔNG! Liên quân ${rvNames(c.rvL)} – viện binh hai bên kéo tới từ hai đầu bãi.`, 3.6);
  setTimeout(() => { if (mode === 'battle' && battle === B) banner('🗺 M hoặc chạm bản đồ nhỏ: xem toàn cảnh chiến trường', 2.6); }, 4400);
}
function rvWave(first) { // một trường trong liên quân kéo tới: tướng của trường + một đợt đàn em
  const B = battle, R = B.rv, LL = B.cls.rvL, S = LL[R.i % LL.length]; if (!S || R.i >= R.n) return;
  const rd = Math.floor(R.i / LL.length); if (!R.seen.some((x) => x.id === S.s)) R.seen.push(rvCls(S)); R.cur = R.seen.find((x) => x.id === S.s); R.i++;
  const nm = S.gens[rd % S.gens.length], st = STYLE[S.style], x = rand(-30, 30);
  const o = { team: 1, lt: true, name: nm, x, z: rand(-22, -20), cd: [.85, 1.4], st: ltStats(st.base, scaleSt(MEMBER, gradeMul(S.grade) * hardMul() * 1.25)), look: { ...bossLook(R.cur), scale: 1.1 } };
  for (const k of SKILL_KEYS) if (k !== 'cmd' && k !== 'swarm') o[k] = st[k];
  const g = new Fighter(o);
  g.say(pick([`${rvShort(S)} tới đây!`, 'Tướng bên kia đâu? Ra đây!', 'Dồn lên, đừng để chúng thở!']), true);
  ltCard(`⚔ ${nm}`, `Tướng ${S.s}`, hex(S.col));
  if (!first) { let k = 0; while (k < 8 && B.queue > 0 && onField() < fieldCap()) { spawnMember(); B.queue--; k++; }
    banner(`🚩 VIỆN BINH ĐỊCH ${R.i}/${R.n}: ${S.s} ${rd ? 'tung đợt hai – ' + nm + ' dẫn đầu' : 'kéo tới từ bờ sông'}!`, 2.6); shake = .3; sfx('heavy'); }
}
function riverStep(dt) {
  const B = battle, R = B.rv; if (!R || B.over) return;
  DOOR_IN[0] = rand(-28, 28); // dự bị phe mình chạy xuống từ đê, rải khắp chiều ngang bãi
  if (R.i < R.n && !R.hold && B.queue <= B.q0 * (1 - R.i / R.n)) { R.hold = 8; banner(`⏳ Liên quân dàn lại quân bên bờ sông… đợt ${R.i + 1}/${R.n} sắp tới`, 2.4); } // quãng nghỉ: địch thôi ra quân vài giây
  if (R.hold > 0 && (R.hold -= dt) <= 0) { R.hold = 0; rvWave(false); }
  const b = B.bossF; if (b && !b.dead && !R.ph2 && b.hp <= b.maxHp * .5) { R.ph2 = 1; // tổng tư lệnh mất nửa máu: gọi đội cận vệ cuối cùng, giáp hồi đầy
    if (b.gMax) b.gArm = b.gMax; b.say('CẬN VỆ ĐÂU! RA HẾT ĐÂY!', true); B.forceStar = 2; const n0 = fighters.length; for (let k = 0; k < 6; k++) rvMember(pick([-1, 1]));
    for (const f of fighters.slice(n0)) { foeStar(f); f.guardOf = b; f.pos.set(b.pos.x + rand(-4, 4), 0, clamp(b.pos.z - rand(1, 4), -22, 20)); }
    B.forceStar = 0; banner(`🛡 ${b.name || B.cls.boss} GỌI ĐỘI CẬN VỆ CUỐI CÙNG – GIÁP HỒI ĐẦY!`, 2.6); shake = .5; sfx('heavy'); fxDust(b.pos.x, b.pos.z, 20); }
  if (R.myW < 6 && (R.myT -= dt) <= 0) { R.myT = 30; R.myW++; let k = 0; const n = 4 + (R.myW % 2) * 2;
    for (let j = 0; j < n && onField() < fieldCap(); j++) { const f = spawnSoldier(8 + j, true); f.pos.set(rand(-28, 28), 0, rand(22, 24)); k++; }
    if (k) banner(`📣 VIỆN BINH TA: ${k} anh em từ trường chạy ra phía đê!`, 2.2); }
}
function rvMember(side) { // lính địch theo trường đang kéo tới (65%) hoặc các trường đã tới trước
  const R = battle.rv, hc = Math.random() < .65 || R.seen.length < 2 ? R.cur : pick(R.seen), km = STYLE[hc.style].mem;
  new Fighter({ team: 1, ...xz(eSpot(side)), st: scaleSt(MEMBER, gradeMul(hc.grade) * (km.hp || 1) * hardMul() * 1.55), atks: km.atks, dodge: km.dodge, block: Math.min(.6, (km.block || 0) + .1), // bản 124: lính liên quân trâu hơn
    weapon: Math.random() < (km.weapon || 0) ? 'gay' : null, cd: [.85, 1.7], look: memberLook(hc) });
}
function finishRiver(win) {
  const c = battle.cls, R = save.river ||= { w: 0, e: null, wins: 0, ne: 0 }, ups = [], nm = rvNames(c.rvL);
  if (win) { save.wins++; for (const h of save.team) if (HEROES[h]) addBond(h, false); } else save.losses++;
  save.best = Math.max(save.best, bestCombo);
  const gain = Math.round((win ? 160 : 30) * (1 + .1 * tl('10A')) * (postOf('qs') ? 1.15 : 1));
  for (const h of ['phong', ...save.team]) if (HEROES[h] && giveXp(h, gain)) ups.push(`${HEROES[h].name} lên cấp ${lvOf(h)}!`);
  R.e = null; let t, title, fd = battle.fameD;
  if (win) { R.wins = (R.wins || 0) + 1; R.ne = save.day + 7; fd += 40; snap(`Đại chiến bãi sông – hạ ${c.boss}`); title = 'BÁ CHỦ BỜ SÔNG!';
    t = `${c.boss} gục giữa bãi, liên quân ${nm} tan về từng ngả. Danh hiệu: "Bá chủ bờ sông". 7 ngày tới trường ngoài nể mặt: quân địch ở các trận trường ngoài yếu đi 10%.` + facNews(`Đại chiến bãi sông: Phong hạ liên quân ${nm}!`); }
  else { fd -= 10; title = 'THUA Ở BÃI SÔNG…'; t = `Liên quân ${nm} giữ được bãi sông. Tuần sau chúng còn gửi chiến thư – gom quân, lên cấp rồi đánh lại.`; }
  t = afterMain(win) + ' ' + t; t += fameChange(fd); persist();
  $('endTitle').textContent = title; $('end').classList.remove('finale');
  $('endText').textContent = t + ` +${gain} kinh nghiệm cho Phong và các tướng.` + (ups.length ? ' ' + ups.join(' ') : '');
  show('end', true);
}
function miniBig(on) { const cv = $('mini'); if (!cv) return; cv.classList.toggle('big', on); cv.width = on ? 340 : 150; cv.height = on ? 200 : 120; miniT = 0; }
function camOverSet(on) { camOver = !!on; miniBig(camOver); fogFit(); if (on) banner('🗺 TOÀN CẢNH – bấm M / chạm bản đồ lần nữa để quay lại', 1.6); }
function riverBuild() { // dựng một lần, lúc xuất quân lần đầu
  if (RIVER.built) return; RIVER.built = true;
  const G = RIVER.group, C = RIVER.colliders;
  const grass = pixTex(32, 32, (g, w, h) => { g.fillStyle = '#82984c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { g.fillStyle = ['#728a42', '#8fa758', '#9c8b5c', '#7a9147', '#a39466'][i % 5]; g.fillRect((i * 13 + (i >> 3)) % w, (i * 29) % h, 2, 2); } }, [36, 20]);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(150, 80), lam({ map: grass })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 2); G.add(fl);
  const sandT = pixTex(32, 32, (g, w, h) => { g.fillStyle = '#d8c58e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 80; i++) { g.fillStyle = i % 2 ? '#c9b47c' : '#e2d29e'; g.fillRect((i * 11) % w, (i * 23) % h, 2, 1); } }, [40, 3]);
  const bank = new THREE.Mesh(new THREE.PlaneGeometry(150, 8), lam({ map: sandT })); bank.rotation.x = -Math.PI / 2; bank.position.set(0, .01, -25); G.add(bank);
  for (const [x, z, w, d] of [[-30, -6, 14, 9], [24, 9, 12, 7], [4, -14, 10, 5]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lam({ map: sandT })); p.rotation.x = -Math.PI / 2; p.position.set(x, .012, z); G.add(p); } // bãi cát loang
  const water = new THREE.Mesh(new THREE.PlaneGeometry(200, 40), lam({ color: 0x4a7f9a, transparent: true, opacity: .92 })); water.rotation.x = -Math.PI / 2; water.position.set(0, -.15, -49); G.add(water); RIVER.water = water;
  for (let i = 0; i < 14; i++) { const r = box(rand(3, 8), .02, .12, 0xa9cfe0, rand(-70, 70), -.1, rand(-60, -31), G); r.material.transparent = true; r.material.opacity = .6; } // gợn sóng
  box(200, .5, 30, 0x7b6a48, 0, -.4, -46, G); // lòng sông
  // đê phía nam: mái đê + đường trên đê + cột điện
  const dike = box(170, 2.2, 7, 0x8f9a5c, 0, 1.1, 31.5, G); dike.rotation.x = -.12;
  box(170, .14, 3.2, 0x8a8478, 0, 2.25, 32.5, G);
  for (let x = -70; x <= 70; x += 20) { box(.25, 8, .25, 0x6b5a46, x, 4, 34, G); box(2.2, .14, .14, 0x6b5a46, x, 7.6, 34, G); }
  for (let x = -68; x < 70; x += 10) box(10, .04, .04, 0x222222, x + 5, 7.4, 34, G);
  // cờ hai đầu bãi
  const flag = (x, z, col, t) => { box(.16, 6, .16, 0x555555, x, 3, z, G); const f = box(1.8, 1.1, .05, col, x + .95, 5.3, z, G); plane(1.6, .5, textTex(t, '#0000', '#fff', 96, 24), x + .95, 5.3, z + .03, G); C.push({ x, z, r: .3 }); return f; };
  RIVER.myFlag = flag(-3, 23.6, 0xc8141d, 'HẮC LONG'); RIVER.foeFlag = flag(2, -22.6, 0x444444, 'LIÊN QUÂN');
  // ống cống bê tông (2 dưới 1 trên)
  const pipeM = lam(0xa8a49a), pipeIn = lam(0x55524a);
  const pipes = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g);
    for (const [px, py] of [[-1, .9], [1, .9], [0, 2.4]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 2.6, 10, 1, true), pipeM); m.material.side = THREE.DoubleSide; m.rotation.x = Math.PI / 2; m.position.set(px, py, 0); g.add(m);
      const d = new THREE.Mesh(new THREE.CircleGeometry(.62, 10), pipeIn); d.position.set(px, py, 1.31); g.add(d); }
    C.push({ x, z, r: 2.1 }); };
  for (const [x, z, r] of [[-36, -12, .3], [33, 4, -.4], [-14, 15, 1.2], [40, -15, .9], [-44, 10, 0], [12, -18, 1.4]]) pipes(x, z, r);
  // đống cát
  const sandM = lam(0xcdb77a); for (const [x, z, s] of [[-24, 5, 1], [22, -8, 1.2], [-41, -19, .9], [44, 16, 1.1], [8, 17, .8], [-6, -19, .9]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(2.4 * s, 2 * s, 9), sandM); m.position.set(x, s, z); G.add(m); C.push({ x, z, r: 2.1 * s }); }
  // xe bỏ hoang
  const car = (x, z, ry, col) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g);
    box(3.8, 1, 1.8, col, 0, .75, 0, g); box(2, .8, 1.6, 0x5a5048, -.2, 1.6, 0, g); box(1.9, .6, 1.62, 0x2a3a44, -.2, 1.6, 0, g).material.color.setHex(0x30404a);
    for (const [wx, wz] of [[-1.2, .92], [1.2, .92], [-1.2, -.92], [1.2, -.92]]) box(.7, .7, .25, 0x1c1c1c, wx, .35, wz, g);
    const c = Math.cos(ry), s2 = Math.sin(ry); C.push({ x: x + 1.1 * c, z: z - 1.1 * s2, r: 1.1 }, { x: x - 1.1 * c, z: z + 1.1 * s2, r: 1.1 }); };
  car(-20, -15, .5, 0x7a3a2a); car(27, 15, -1.1, 0x4a5a6a); car(46, -5, 1.6, 0x6a6a3a);
  // thuyền mục trên bãi cát, trạm bơm cũ, thùng phuy
  { const g = new THREE.Group(); g.position.set(-8, 0, -23.2); g.rotation.set(0, .3, .12); G.add(g); box(5, .7, 1.8, 0x5a3e26, 0, .35, 0, g); box(5.2, .2, .2, 0x3e2a18, 0, .75, .85, g); box(5.2, .2, .2, 0x3e2a18, 0, .75, -.85, g); C.push({ x: -10, z: -23, r: 1 }, { x: -6, z: -22.6, r: 1 }); }
  { box(6, 3.6, 4.5, 0xb8ad94, -46, 1.8, -17, G); box(6.4, .3, 4.9, 0x7a3428, -46, 3.75, -17, G); box(1.2, 2.2, .1, 0x3a2a1a, -45, 1.1, -14.7, G); plane(3, .6, textTex('TRẠM BƠM', '#7a3428', '#fff', 96, 20), -46, 3, -14.7, G);
    for (let x = -48.6; x <= -43.4; x += 1.3) C.push({ x, z: -17, r: 2.3 }); }
  for (const [x, z] of [[18, -2], [19.1, -1.4], [-30, 18], [36, -19], [-1, 21], [42, 3]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 1.1, 10), lam(0x3a5a7a)); m.position.set(x, .55, z); G.add(m); C.push({ x, z, r: .5 }); }
  // lau sậy ven bờ + vài cây dại
  const reedM = lam(0x9aa05a); for (let i = 0; i < 70; i++) { const x = rand(-72, 72), z = rand(-29, -26.5); if (Math.abs(x) < 50 && z > -27) continue; const h = rand(1, 2.2); box(.08, h, .08, reedM, x, h / 2, z, G); box(.08, h * .8, .08, reedM, x + .2, h * .4, z + .15, G); }
  for (const [x, z] of [[-56, -8], [56, 8], [-58, 14], [57, -14], [-12, 27], [20, 27]]) { box(.5, 3, .5, 0x5a4030, x, 1.5, z, G); box(3, 2.4, 3, 0x4f7a32, x, 4, z, G); box(2, 1.4, 2, 0x5a8a3a, x, 5.6, z, G); }
}
function hoiSpots() { // các điểm sự kiện của hội trên sân (vòng sáng + lời nhắc [J])
  const L = [], B = save.brawl, N = save.np;
  if (B && B.d === save.day && facAlive(B.a) && facAlive(B.b)) { const Z = ZONES[B.k]; L.push({ x: Z[1] + Z[4] + 1.3, z: Z[2], c: 0xff3a2a, t: `[J] ⚔ ${FACS[B.a].short} đang hỗn chiến với ${FACS[B.b].short} – chen vào`, fn: brawlMenu }); }
  if (N) { const P = PLACE[N.id], c = CLASSES.find((x) => x.id === N.id); L.push({ x: P[1], z: P[2] - 2, c: 0xffa02a, t: `[J] ${FACS[N.f].short}${N.f2 ? ' và ' + FACS[N.f2].short : ''} đang ép ${N.id} – đuổi đi`, fn: () => talk([['b', `${c.boss}: Bọn ${FACS[N.f].name} bắt lớp tao chọn phe. Mày đuổi được thì tao nhớ ơn.`], ['phong', 'Đứng sau tao.']], () => startHubFight('npress', c, new V3(P[1], 0, P[2])), c) }); }
  if (save.heist && save.heist.d === save.day) L.push({ x: 47.5, z: 4, c: 0xe8501a, t: '[J] 🛵 Phi vụ của Băng Quậy – nghe chúng nói', fn: heistMenu });
  if (wd() === 5 && save.satW !== yWeek()) L.push({ x: LOIDAI_AT.x, z: LOIDAI_AT.z + 4.6, c: 0x2d6cdf, t: '[J] 🥋 LÔI ĐÀI THỨ 7 – lên đài đấu một trận', fn: satMenu });
  scaleSpots(L); gprepSpots(L); heirSpots(L); riverSpots(L);
  if (wd() === 4 && save.partyW !== yWeek()) L.push({ x: -50, z: -33, c: 0xb06ae0, t: '[J] 🥂 Tiệc Thượng Lưu ở nhà đa năng – ghé vào', fn: tlParty });
  return L;
}
let hoiRings = [];
function hoiSpotStep(P, inp, pr) { // gọi trong stepHub; trả true nếu đang đứng ở điểm sự kiện
  const L = closedNow() || hubFight ? [] : hoiSpots();
  while (hoiRings.length < L.length) { const m = new THREE.Mesh(new THREE.RingGeometry(1.6, 1.9, 32), new THREE.MeshBasicMaterial({ transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; HUB.group.add(m); hoiRings.push(m); }
  hoiRings.forEach((m, i) => { const e = L[i]; m.visible = !!e; if (e) { m.position.set(e.x, .06, e.z); m.material.color.setHex(e.c); m.material.opacity = .45 + .3 * Math.sin(performance.now() / 200); if (m.parent !== HUB.group) HUB.group.add(m); } });
  if (sneakStep(P, pr)) return true;
  if (player.fl) return false;
  const e = L.find((e) => Math.hypot(P.x - e.x, P.z - e.z) < 2); if (!e) return false;
  pr.textContent = e.t; pr.classList.remove('lock'); show('prompt', true); if (inp.interact) e.fn(); return true;
}
function brawlMenu() {
  const B = save.brawl, a = FACS[B.a], b = FACS[B.b], at = new V3(ZONES[B.k][1], 0, ZONES[B.k][2]);
  menuOpen(`HỖN CHIẾN · ${ZONES[B.k][0]}`, `${a.name} (thủ lĩnh ${facLeader(B.a).boss}) đánh ${b.name} (thủ lĩnh ${facLeader(B.b).boss}). Giúp bên nào thì bên đó thắng, được lòng bên đó và bên kia ghét Phong. Đánh cả hai: khó, nhưng khu này về tay Phong và cả hai hội cùng thua.`,
    [[`GIÚP ${a.name}`, () => startHubFight('brawl', { ...facLeader(B.b), side: 'a' }, at)], [`GIÚP ${b.name}`, () => startHubFight('brawl', { ...facLeader(B.a), side: 'b' }, at)],
      ['⚔ ĐÁNH CẢ HAI', () => startHubFight('brawl', { ...facLeader(B.b), side: 'both' }, at)], ['ĐỨNG XEM', () => { save.brawl = null; const t = facWarEnd(B.a, B.b); persist(); banner(t.trim(), 3); }, true]]);
}
function heistMenu() {
  const won = !facAlive('quay'), [school, col] = pick(RIVALS.schools);
  menuOpen('PHI VỤ BĂNG QUẬY', `Băng Quậy: "Kho đồ ăn của ${school} để hớ cửa sau. Đi cùng không? Chia đôi." Nhận: đánh bọn giữ kho, thắng được đồ ăn, Quậy quý Phong hơn – nhưng Hội Võ khinh kẻ chơi bẩn và danh tiếng giảm. Từ chối: Quậy phật lòng.`,
    [['🛵 ĐI', () => { save.heist = null; startHubFight('heist', thugCls({ school, col, style: pick(RIVALS.styles) }), new V3(48.8, 0, 2)); }],
      ['TỪ CHỐI', () => { save.heist = null; if (won) for (const id of FACS.quay.cls) addLoyal(id, -3); else addRel('quay', -8); persist(); banner('Băng Quậy nhổ toẹt: "Đồ con nhà lành." (Quậy phật lòng)', 2.2); }, true]]);
}
function satMenu() {
  const [school, col] = pick(RIVALS.schools), A = { name: pick(RIVALS.names), school, col, style: pick(['tank', 'fast', 'bat'].filter((k) => STYLE[k]).concat(RIVALS.styles)) };
  menuOpen('LÔI ĐÀI THỨ 7', `Mỗi thứ 7 Hội Võ mở lôi đài ở nhà thể chất, ai cũng lên được. Hôm nay: ${A.name} (${school}) giữ đài. Thắng: +40 kinh nghiệm, danh tiếng +10` + (!facAlive('vo') && FACS.vo.cls.some((id) => save.won.includes(id)) ? '; các tướng Hội Võ phe mình tập cùng (+40 kinh nghiệm).' : '.') + ' Mỗi tuần 1 trận.',
    [['🥋 LÊN ĐÀI', () => { save.satW = yWeek(); startHubFight('sat', rivalCls(A), LOIDAI_AT); }], ['THÔI', () => {}, true]]);
}
function tlParty() {
  const alive = facAlive('tren');
  if (alive && relOf('tren') < -30) { save.partyW = yWeek(); persist(); talk([['nar', `Bảo vệ của ${facLeader('tren').boss} chặn ở cửa: "Không có tên trong danh sách." (Thượng Lưu đang ghét Phong – quan hệ dưới −30)`]]); return; }
  save.partyW = yWeek(); const foes = CLASSES.filter((c) => !isWon(c) && c !== LONG && !save.weak[c.id]), c = foes.length ? pick(foes) : null; if (c) save.weak[c.id] = 1;
  const nx = Object.keys(FACS).filter((f) => facAlive(f) && !save.vas[f] && !pactOf(f, 'nap') && !pactOf(f, 'ally')).sort((a, b) => relOf(a) - relOf(b))[0];
  if (alive) addRel('tren', 5); else for (const id of FACS.tren.cls) if (save.won.includes(id)) addLoyal(id, 3);
  persist();
  talk([['nar', alive ? `Nhà đa năng thơm mùi trà sữa. ${facLeader('tren').boss} nâng ly với Phong như với khách quý.` : 'Thượng Lưu mở tiệc mừng Phong – giờ họ là người nhà.'],
    ...(c ? [['nar', `Lỏm được: ${c.boss} (${c.id}) đang đau tay, đàn em chán nản – trận chính ở ${c.id} bớt 30% đàn em.`]] : []),
    ['nar', hitAny() ? `Có đứa say nói lỡ: ${FACS[save.hit.f].name} đang nhận lệnh Long phục kích Phong!` : nx ? `Tin hành lang: nếu Long ra lệnh phục kích, khả năng cao là ${FACS[nx].name} (đang ghét Phong nhất).` : 'Tin hành lang: Long chẳng còn ai để sai bảo nữa.'],
    ['nar', alive ? 'Thượng Lưu quý Phong hơn một chút (+5).' : 'Các lớp Thượng Lưu thân Phong hơn.']]);
}
function facWarEnd(A, B, force) { // force: 'a' | 'b' – Phong đã quyết định thắng thua
  const zB = Object.keys(ZONES).filter((k) => facOf(save.zones[k]) === B), cB = facCls(B).filter((c) => classState(c) !== 'won'), t0 = '';
  const pA = facStr(A) / (facStr(A) + facStr(B) || 1) + (pactOf(A, 'ally') ? .15 : 0) - (pactOf(B, 'ally') ? .15 : 0);
  const win = force ? force === 'a' : Math.random() < pA, W = win ? A : B, L = win ? B : A;
  hoiWin(W); const tl = hoiLose(L); if (tl) return facNews(`${FACS[A].name} đánh ${FACS[B].name}, ${FACS[W].name} thắng.`) + tl;
  for (const f of [A, B]) save.tired[f] = 2; // đánh xong cả hai đều mệt
  const lead = facLeader(W);
  if (zB.length && (Math.random() < .6 || cB.length < 2) && win) {
    const k = pick(zB); save.zones[k] = lead.id;
    return t0 + facNews(`${FACS[A].name} đánh ${FACS[B].name}, chiếm khu ${ZONES[k][0]}.`);
  }
  if (!win) return t0 + facNews(`${FACS[A].name} đánh ${FACS[B].name} nhưng bị đẩy lùi. Cả hai phe đều mệt (yếu đi 2 ngày).`);
  if (cB.length >= 1) {
    const c = pick(cB); save.fac[c.id] = W; for (const k in ZONES) if (save.zones[k] === c.id) save.zones[k] = lead.id;
    let t = t0 + facNews(`${FACS[W].name} đánh bại ${c.id} — ${c.boss} và cả lớp chuyển sang ${FACS[W].name}.`);
    if (!facAlive(L)) t += facNews(`${FACS[L].name} bị xoá sổ khỏi Hắc Long!`);
    return t;
  }
  return t0;
}
function facTick() { // sau mỗi trận lớn
  initFacs(); save.vassal = {}; save.ally = null; // hệ thống phe thay cho chư hầu/liên minh từng lớp
  let t = '';
  for (const f in save.tired) if (--save.tired[f] <= 0) delete save.tired[f];
  for (const f in save.pact) for (const k in save.pact[f]) if (--save.pact[f][k] <= 0) { delete save.pact[f][k]; if (facAlive(f)) { addRel(f, 8); t += ` Hiệp ước ${PACT[k][0]} với ${FACS[f].name} hết hạn – hai bên giữ lời đủ hạn, quan hệ +8.`; } }
  if (save.sow || Math.random() < .45) t += facWar();
  t += antiTick();
  for (const f in FACS) if (facAlive(f) && !pactOf(f, 'nap') && !pactOf(f, 'ally')) { const v = relOf(f), d = v > FACS[f].rel0 ? -2 : v < FACS[f].rel0 ? 2 : 0; if (d) addRel(f, d); } // quan hệ trôi dần về mặc định
  return t;
}
function facWonFx(c) { // thu phục một lớp: phe của nó thù Phong hơn, phe đang đánh nhau với nó thì vui
  const f = facOf(c.id); if (!f) return '';
  addRel(f, -15); let t = ` ${FACS[f].name} mất ${c.id}, thù Phong hơn.`; if (facAlive(f)) t += hoiLose(f);
  for (const g in FACS) if (g !== f && pactOf(g, 'ally')) { addRel(g, 8); t += ` Đồng minh ${FACS[g].name} hài lòng.`; }
  if (!facAlive(f)) t += facNews(`${FACS[f].name} khuất phục Phong.`) + hoiFall(c);
  else if (f === 'tren' && ['10A', '11C'].includes(c.id) && !BC().talk) { BC().talk = 1; t += ` 📜 ${c.boss} khai: "Khánh trả bọn trường ngoài bằng đề thi chép sẵn." (bằng chứng Thượng Lưu ${bcN()}/3)`; }
  return t;
}
function breakPact(f, k) { // phá hiệp ước: mất uy tín với mọi phe
  delete save.pact[f][k]; addRel(f, -40); for (const g in FACS) if (g !== f) addRel(g, -15);
  return facNews(`Phong xé hiệp ước ${PACT[k][0]} với ${FACS[f].name}. Các phe khác hết tin Phong.`) + fameChange(-10);
}
function facMenu2() {
  setTimeout(() => tip('fac2', 'Ba phe tranh lớp, tranh khu mỗi ngày. Quan hệ ≥ 15 thì họ không gây sự ngoài sân; ký hiệp ước, liên minh để có người đánh cùng.'), 300);
  const rows = Object.keys(FACS).map((f) => { const F = FACS[f], L = facLeader(f);
    return [F.name, facAlive(f) ? `Thủ lĩnh ${L.boss} (${L.id}) · ${facCls(f).map((c) => c.id).join(', ')} · ` + (save.vas[f] ? `${save.vas[f] === 'merit' ? 'Chư hầu có công' : 'Chư hầu'} · trung thành ${vlOf(f)}${save.rebelPlan[f] ? ' ⚠' : ''}` : save.rebel[f] ? 'NỔI LOẠN' : `${relTxt(relOf(f))} (${relOf(f)})`) : 'Đã tan rã', () => factionMenu(f)]; });
  menuOpen('CÁC PHE TRONG TRƯỜNG', `Ba phe tranh nhau từng lớp, từng khu mỗi ngày. Điểm quan hệ với Phong từ −100 tới 100.` + (save.anti ? ` ⚔ ${FACS[save.anti.a].name} + ${FACS[save.anti.b].name} đang liên minh chống Phong (${save.anti.d} ngày).` : '') + (save.news.length ? ' Tin mới: ' + save.news[0] : ''),
    [...rows.map(([n, d, fn]) => [`${n} — ${d}`, fn]), ...(isWon(LONG) && vasList().length ? [[`MỨC CỐNG: ${TAX[save.tax][0]}`, taxMenu]] : []), ['ĐÓNG', () => {}, true]]);
}
// ---------- Tăng quan hệ không cần quỹ: trò chuyện, việc nhờ, giúp người, giữ lời, kẻ thù chung ----------
const FAC_FOE = { vo: 'quay', quay: 'tren', tren: 'vo' }; // Hội Võ ghét Băng Quậy chơi bẩn, Băng Quậy ghét Thượng Lưu khinh người, Thượng Lưu ghét Hội Võ cục cằn
function commonFoe(c) { // hạ một lớp của phe g: phe coi g là kẻ thù hả hê
  const g = save.fac[c.id]; if (!g) return '';
  const fs = Object.keys(FAC_FOE).filter((f) => FAC_FOE[f] === g && facAlive(f)); for (const f of fs) addRel(f, 8);
  return fs.length ? ` ${fs.map((f) => FACS[f].name).join(', ')} hả hê vì ${FACS[g].name} mất ${c.id} (quan hệ +8).` : '';
}
// mỗi phe 3 câu chuyện; mỗi câu 3 cách đáp: [câu, điểm]
const FAC_CHAT = {
  vo: [['Mày đánh nhau vì cái gì, Phong?', [['Để được người ta nể, đánh cho đàng hoàng.', 6], ['Vì tiền với khu, thế thôi.', -3], ['Vì anh em mình.', 2]]],
    ['Hôm trước có đứa đánh lén từ sau lưng. Mày nghĩ sao?', [['Hèn. Muốn đánh thì đứng trước mặt.', 6], ['Thắng là được, lén hay không kệ.', -4], ['Tuỳ lúc thôi.', 1]]],
    ['Tập võ mỗi sáng, mày có dậy nổi không?', [['Có, chiều nay tập chung đi.', 5], ['Ngủ còn chưa đủ.', -2], ['Tao tập theo kiểu tao.', 1]]]],
  quay: [['Chán vãi. Có trò gì vui không mày?', [['Chiều nay ra phố quậy một vòng.', 6], ['Đi học đi cho lành.', -4], ['Để tao nghĩ.', 1]]],
    ['Thằng lớp trưởng Thượng Lưu lại vênh mặt với bọn tao.', [['Lần sau tao đứng cạnh mày.', 6], ['Kệ nó, đừng gây chuyện.', -2], ['Nó cũng có lý của nó.', -3]]],
    ['Mày có bao giờ trốn tiết chưa?', [['Trốn suốt, ra quán net.', 5], ['Chưa, trốn làm gì.', -2], ['Thỉnh thoảng.', 2]]]],
  tren: [['Phe mày dạo này làm ăn thế nào?', [['Ổn, có nhiều tin hay muốn chia sẻ.', 6], ['Đánh nhau là chính.', -3], ['Cũng tạm.', 1]]],
    ['Bọn Hội Võ toàn dùng nắm đấm. Mày thấy sao?', [['Đầu óc mới thắng lâu dài.', 6], ['Nắm đấm vẫn nhanh nhất.', -4], ['Mỗi bên một kiểu.', 1]]],
    ['Tao cần người đáng tin. Mày giữ lời được không?', [['Hứa gì tao làm nấy.', 5], ['Tuỳ giá.', -2], ['Thử xem.', 2]]]],
};
function chatStart(f) {
  const L = facLeader(f), Q = FAC_CHAT[f][save.day % 3], opts = Q[1].slice().sort(() => Math.random() - .5);
  (save.chat || (save.chat = {}))[f] = save.day; persist();
  talk([['b', Q[0]]], () => menuOpen(`${L.boss} hỏi`, `"${Q[0]}" — ${FACS[f].way}.`, opts.map(([a, d]) => [a, () => {
    addRel(f, d); persist();
    talk([['phong', a], ['b', d >= 5 ? 'Được. Mày hiểu chuyện đấy.' : d > 0 ? 'Ừ…' : 'Hừ. Mày không hiểu gì cả.']], () => { banner(`Quan hệ với ${FACS[f].name} ${d > 0 ? '+' : ''}${d}`, 1.8); factionMenu(f); }, L);
  }])), L);
}
const FAVOR = { vo: ['Tay đôi thượng võ với thủ lĩnh', 'duel'], quay: ['Cùng đàn em dẹp bọn trường ngoài', 'school'], tren: ['Chặn tai mắt Hắc Long theo dõi phe', 'hl'] };
function favorStart(f) {
  const L = facLeader(f), [nm, type0] = FAVOR[f], type = type0 === 'hl' && isWon(LONG) ? 'school' : type0, [school, col] = pick(RIVALS.schools);
  (save.favor || (save.favor = {}))[f] = save.day; persist();
  const line = { duel: 'Một chọi một, không ai xen vào. Đánh đẹp là tao nể, thắng thua không quan trọng.', school: `Bọn ${school} chặn đường đàn em tao. Mày đi cùng mấy đứa này dẹp chúng nó.`, hl: 'Mấy đứa Hắc Long cứ lảng vảng nghe trộm phe tao. Dọn giúp tao.' }[type];
  talk([['b', line], ['phong', 'Được.']], () => startHubFight('favor', { type, f, school, col, style: pick(RIVALS.styles) }, player.pos.clone()), L);
}
function favCls(A) { return A.type === 'duel' ? facLeader(A.f) : A.type === 'hl' ? { ...LONG, id: 'HL', boss: 'Tai mắt Hắc Long' } : { ...thugCls({ school: A.school, col: A.col, style: A.style }), school: A.school }; }
function favorFight(A, c, cx, cz) {
  battle.fav = A;
  const team = () => thanTin(cx, cz);
  if (A.type === 'duel') { spawnBoss(c, cx, cz - 3); banner(`Tay đôi thượng võ với ${c.boss}!`, 2.2); return; }
  team();
  const L = A.cls ? CLASSES.find((x) => x.id === A.cls) : facLeader(A.f);
  if (L) for (let k = 0; k < 2; k++) new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab'], cd: [1.3, 2.3], slot: 3 + k, face: Math.PI, x: cx - 1 + k * 2, z: cz + 4, look: A.cls ? memberLook(L) : { ...memberLook(L), accCol: FACS[A.f].col } });
  if (A.type === 'hl') {
    const m = STYLE.long.mem, st = scaleSt(MEMBER, gradeMul(11.5));
    for (let i = 0; i < 4; i++) new Fighter({ team: 1, x: cx + (i - 1.5) * 1.8, z: cz - 2 + rand(-1, 1), st, atks: m.atks, dodge: .15, block: .15, cd: [1, 2], look: memberLook(LONG) });
    new Fighter({ team: 1, lt: true, name: 'Tai mắt Hắc Long', x: cx, z: cz - 3.5, st: ltStats(STYLE.long.base, st), atks: ['b_jab', 'b_kick'], cd: [.9, 1.5], look: { ...memberLook(LONG), scale: 1.08 } });
    banner('Dọn bọn Hắc Long nghe trộm!', 2); shake = .3; return;
  }
  const m = STYLE[c.style].mem, g = gradeMul(11);
  for (let i = 0; i < (A.help || A.guard ? 4 : 6); i++) new Fighter({ team: 1, x: cx + (i - 2.5) * 1.6, z: cz - 2.5 + rand(-1, 1), st: scaleSt(MEMBER, g), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
  if (A.cls) { if (!A.guard) spawnLt(c, 0).pos.set(cx, 0, cz - 4); banner(A.guard ? `Ra mặt bảo vệ bạn lớp ${A.cls}!` : `Đòi lại đồ cho ${A.cls} – hạ thằng cầm cặp!`, 2); shake = .3; return; }
  banner(A.help ? `Giúp người ${FACS[A.f].name}: đuổi bọn ${A.school}!` : `Cùng đàn em ${FACS[A.f].name} dẹp bọn ${A.school}!`, 2); shake = .3;
}
function favorEnd(win, fd, up) {
  const A = battle.fav, F = FACS[A.f];
  if (A.cls) { save.creq = null;
    if (win) return ['XONG VIỆC LỚP NHỜ!', `${A.cls} thấy Phong lo cho người của mình thật.` + creqReward(A.cls, 'phong', A.guard ? 'guard' : 'item'), fd];
    addLoyal(A.cls, -4); return ['HỎNG VIỆC…', `${A.cls} hơi thất vọng (tình thân giảm).`, fd - 2]; }
  if (A.help) { save.fhelp = null;
    if (win) { addRel(A.f, 10); up('phong', 20); return ['GIÚP ĐƯỢC NGƯỜI!', `Người của ${F.name} cảm ơn Phong. ${F.name} quan hệ +10. +20 kinh nghiệm.`, fd + 3]; }
    return ['KHÔNG CỨU ĐƯỢC…', `Bọn ${A.school} vẫn đánh người của ${F.name}.`, fd - 2]; }
  if (A.type === 'duel') { const d = win ? 15 : 5; addRel(A.f, d); up('phong', win ? 30 : 10);
    return [win ? 'THẮNG TAY ĐÔI THƯỢNG VÕ' : 'THUA MÀ ĐẸP', `${F.name} nể Phong ${win ? 'ra mặt' : 'vì đánh đến cùng'} (quan hệ +${d}).`, fd + (win ? 6 : 0)]; }
  if (win) { addRel(A.f, 15); up('phong', 25); return ['XONG VIỆC NHỜ!', `${F.name} ghi nhận Phong (quan hệ +15). +25 kinh nghiệm.`, fd + 3]; }
  addRel(A.f, -3); return ['HỎNG VIỆC…', `${F.name} hơi thất vọng (quan hệ −3).`, fd - 2];
}
function fhelpTick() { // thỉnh thoảng người của một phe bị trường ngoài chặn đánh ngoài sân
  const H = save.fhelp;
  if (H && save.day - H.day >= 2) { save.fhelp = null; if (facAlive(H.f)) { addRel(H.f, -3); return ` 📢 ${FACS[H.f].name} để ý thấy chẳng ai giúp người của họ (−3).`; } return ''; }
  if (H || Math.random() > .4) return '';
  const fs = Object.keys(FACS).filter(facAlive); if (!fs.length) return '';
  const f = pick(fs), [school, col] = pick(RIVALS.schools), [x, z] = pick(STU_SPOTS.filter(([x, z]) => Math.abs(x) < 18 && z > -16 && z < 18));
  save.fhelp = { f, school, col, style: pick(RIVALS.styles), x, z, day: save.day };
  return facNews(`Người của ${FACS[f].name} bị ${school} chặn đánh ngoài sân – giúp họ để được nể.`);
}
function fhelpHub() {
  const H = save.fhelp; if (!H || !facAlive(H.f)) return;
  const L = facLeader(H.f), v = new Fighter({ team: 2, st: MEMBER, x: H.x, z: H.z, face: 0, look: { ...memberLook(L), accCol: FACS[H.f].col } }); v.makeLabel(`Người ${FACS[H.f].short}`, hex(FACS[H.f].col));
  for (let i = 0; i < 3; i++) new Fighter({ team: 2, st: MEMBER, x: H.x + (i - 1) * 1.2, z: H.z - 1.4, face: 0, look: memberLook({ school: H.school, color: H.col }) });
}
function factionMenu(f) {
  const F = FACS[f], v = relOf(f), L = facLeader(f), items = [];
  if (!facAlive(f)) { menuOpen(F.name, 'Phe này đã tan rã.', [['QUAY LẠI', facMenu2, true]]); return; }
  if (save.vas[f]) { vassalMenu(f); return; }
  const P = save.pact[f] || {}, zs = Object.keys(ZONES).filter((k) => facOf(save.zones[k]) === f).map((k) => ZONES[k][0]);
  let info = `${F.way}. Thủ lĩnh ${L.boss} (${L.id}). Lớp: ${facCls(f).map((c) => c.id).join(', ')}. Khu: ${zs.join(', ') || 'không'}. Sức mạnh ${facStr(f).toFixed(1)}${save.tired[f] ? ' (đang mệt)' : ''}. Quan hệ: ${relTxt(v)} (${v}).`;
  const has = Object.keys(P).map((k) => `${PACT[k][0]} còn ${P[k]} ngày`); if (has.length) info += ' Hiệp ước: ' + has.join(', ') + '.';
  if (antiOf(f)) info += ` ĐANG LIÊN MINH CHỐNG PHONG với ${FACS[antiOf(f)].name} (còn ${save.anti.d} ngày): ký hiệp ước riêng hoặc ly gián để phá.`;
  if (save.rebel[f]) info += ' ĐANG NỔI LOẠN chống trùm trường: thắng một lớp của phe này để họ quy phục lại.';
  if (v <= -50) info += ' Thù địch: đánh lớp nào của phe này cũng có đầu gấu cùng phe tới trợ chiến.';
  const gift = f === 'tren' ? 18 : 12, chatted = (save.chat || {})[f] === save.day, favDay = (save.favor || {})[f], favOk = favDay == null || save.day - favDay >= 3;
  items.push([chatted ? `💬 Hôm nay đã nói chuyện với ${L.boss}` : `💬 TRÒ CHUYỆN VỚI ${L.boss.toUpperCase()}`, () => { if (!chatted) chatStart(f); else factionMenu(f); }, chatted]);
  items.push([favOk ? `🤝 NHẬN VIỆC NHỜ: ${FAVOR[f][0]}` : `🤝 Việc nhờ: chờ ${3 - (save.day - favDay)} ngày nữa`, () => { if (favOk) favorStart(f); else factionMenu(f); }, !favOk]);
  for (const k of ['milk', 'bread']) if (save.items[k] > 0) items.push([`TẶNG ${ITEM[k][0].toUpperCase()} · +${f === 'tren' ? 12 : 8} quan hệ`, () => { save.items[k]--; addRel(f, f === 'tren' ? 12 : 8); persist(); banner(`${L.boss} nhận ${ITEM[k][0]}, gật gù.`, 1.6); factionMenu(f); }]);
  for (const k in PACT) {
    const [nm, need, cost, days] = PACT[k];
    if (P[k]) items.push([`✓ ${nm.toUpperCase()} (còn ${P[k]} ngày) – XÉ BỎ`, () => menuOpen(`XÉ ${nm.toUpperCase()}?`, `${F.name} −40, các phe khác −15, danh tiếng −10.`, [['XÉ', () => { const t = breakPact(f, k); persist(); banner(t.trim(), 3); factionMenu(f); }], ['THÔI', () => factionMenu(f), true]])]);
    else if (v < need) items.push([`🔒 ${nm.toUpperCase()} (cần quan hệ ${need})`, () => banner(`Quan hệ với ${F.name} phải từ ${need}`, 2)]);
    else items.push([`KÝ ${nm.toUpperCase()} ${days} NGÀY`, () => {
      (save.pact[f] = save.pact[f] || {})[k] = days; addRel(f, 5); if (antiOf(f)) antiEnd(`${F.name} ký hiệp ước riêng với Phong`); persist();
      banner({ nap: `${F.name} hứa không đánh lớp phe mình; Phong cũng không được gây sự với lớp của họ.`, pass: `Đi qua khu của ${F.name} không bị chặn.`, ally: `Liên minh! Mỗi trận lớn có một đầu gấu ${F.name} tới đánh cùng.` }[k], 3); factionMenu(f); }]);
  }
  const others = Object.keys(FACS).filter((g) => g !== f && facAlive(g));
  if (others.length) items.push([`LY GIÁN: KÍCH ${F.name} ĐÁNH PHE KHÁC (1 buổi)`, () => menuOpen('LY GIÁN', `Tung tin cho ${F.name} đánh phe nào? Trận lớn tới chắc chắn có đánh nhau. ${f === 'quay' ? 'Băng Quậy dễ mắc mưu.' : '30% bị lộ: quan hệ −20.'}`,
    [...others.map((g) => [FACS[g].name, () => { passSlot(); save.sow = { a: f, b: g };
      const lo = f !== 'quay' && Math.random() < .3; if (lo) addRel(f, -20); persist(); banner(lo ? `${F.name} phát hiện Phong giật dây! Quan hệ −20 (nhưng vẫn mắc mưu).` : `Tin đồn đã tung ra. ${F.name} sẽ đánh ${FACS[g].name}.`, 3); }]), ['THÔI', () => factionMenu(f), true]])]);
  items.push(['QUAY LẠI', facMenu2, true]);
  menuOpen(`PHE ${F.name}`, info, items);
}
function allyHelper(big) { // liên minh: một đầu gấu phe đồng minh vào trận; trận chung kết / Long: thủ lĩnh mọi phe đồng minh + 3 đàn em
  const fs = Object.keys(FACS).filter((f) => pactOf(f, 'ally') && facAlive(f) && f !== facOf(battle.cls.id)); if (!fs.length) return;
  battle.allies = big ? fs.slice() : [];
  (big ? fs : [pick(fs)]).forEach((f, i) => {
    const c = facLeader(f), [x, z] = bp(-3 + i * 6, 9), F = FACS[f];
    const h = new Fighter({ ...heroOpts(c.id), slot: 3, x, z, face: Math.PI }); h.makeLabel(`${c.boss} · ${F.short}`, hex(F.col));
    if (big) for (let k = 0; k < 3; k++) { const [mx, mz] = bp(-4 + i * 6 + k * 1.2, 10.5);
      new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab'], cd: [1.3, 2.3], slot: 3 + k, face: Math.PI, x: mx, z: mz, look: { ...memberLook(c), accCol: F.col } }); }
    banner(`Đồng minh ${F.name}: ${c.boss}${big ? ' cùng 3 đàn em' : ''} tới đánh cùng!`, 2);
  });
}
// ---------- Phe phái phần 2: Phong làm trùm trường – chư hầu, cống nạp, ra lệnh, nổi loạn, hội nghị ----------
const TAX = [['NHẸ', .6, 2, 1], ['VỪA', 1, -1, 1], ['NẶNG', 1.5, -4, 1.5]]; // [tên, hệ số đồ cống, trung thành/ngày, hệ số tụt với phe có công]
const RULES = { nobully: ['Cấm bắt nạt', 'không còn vụ bắt nạt, danh tiếng +3/ngày, Băng Quậy −2 trung thành/ngày'], fee: ['Thu cống đồ ăn', 'mỗi ngày thêm 1 món đồ ăn, mọi chư hầu −2 trung thành/ngày'],
  fair: ['Tỉ thí công bằng', 'Hội Võ +3 trung thành/ngày, Thượng Lưu −1'], free: ['Tự do', 'Băng Quậy +2 trung thành/ngày, Hội Võ −1'] };
const vasOf = (f) => facAlive(f) && save.vas[f] ? save.vas[f] : null;
const vasList = () => Object.keys(FACS).filter(vasOf);
const vlOf = (f) => save.vl[f] ?? (save.vas[f] === 'merit' ? 60 : 45);
function addVl(f, d) { save.vl[f] = clamp(vlOf(f) + d, 0, 100); return d; }
const vlTxt = (v) => v >= 70 ? 'Một lòng' : v >= 45 ? 'Phục tùng' : v >= 20 ? 'Bất mãn' : 'Sắp nổi loạn';
function tributeOf(f) {
  const v = vlOf(f), n = facCls(f).length;
  return Math.round(8 * n * TAX[save.tax][1] * (save.vas[f] === 'merit' ? .5 : 1) * (save.relief[f] ? .5 : 1) * (v >= 60 ? 1 : v >= 35 ? .6 : v >= 20 ? .3 : 0));
}
function vasMakeAll() { // hạ Long: phe nào còn sống mà chưa có công thì bị khuất phục
  let t = '';
  for (const f in FACS) if (facAlive(f) && !save.vas[f] && !save.rebel[f]) { save.vas[f] = 'sub'; delete save.pact[f]; t += (t ? ', ' : '') + FACS[f].name; }
  if (save.anti) save.anti = null;
  return t;
}
const councilDue = () => isWon(LONG) && vasList().length > 0 && save.day >= save.councilNext && wd() === 0; // họp thứ 2 đầu tuần
function vasTick() { // sau mỗi trận lớn khi Phong đã là trùm trường
  if (!isWon(LONG)) return '';
  if (!save.vasInit) { save.vasInit = 1; const t = vasMakeAll(); if (save.councilNext < 0) save.councilNext = save.day + 2; if (t) return facNews(`${t} cúi đầu làm chư hầu của Phong.`); }
  let t = '', fund = 0;
  const R = save.rule; if (R && --R.d <= 0) { t += ` Luật "${RULES[R.k][0]}" hết hạn.`; save.rule = null; }
  if (save.rule && save.rule.k === 'fee') fund += 20;
  if (save.rule && save.rule.k === 'nobully') t += fameChange(3);
  for (const f in save.relief) if (--save.relief[f] <= 0) delete save.relief[f];
  for (const f of vasList()) {
    const g = tributeOf(f); fund += g;
    const m = save.vas[f] === 'merit', k = save.rule && save.rule.k;
    addVl(f, TAX[save.tax][2] * (m && TAX[save.tax][2] < 0 ? TAX[save.tax][3] : 1) + (vlOf(f) < 50 ? 1 : vlOf(f) > 70 ? -1 : 0)
      + (k === 'nobully' && f === 'quay' ? -2 : 0) + (k === 'fee' ? -2 : 0) + (k === 'fair' ? (f === 'vo' ? 3 : f === 'tren' ? -1 : 0) : 0) + (k === 'free' ? (f === 'quay' ? 2 : f === 'vo' ? -1 : 0) : 0));
    const O = save.order[f]; if (O && O.d !== undefined && --O.d <= 0) { delete save.order[f]; t += ` ${FACS[f].name} canh ${O.id} xong.`; }
    if (vlOf(f) < 20) {
      if (save.rebelPlan[f]) { t += vasRebel(f); continue; }
      save.rebelPlan[f] = 1; t += facNews(`Tin đồn: ${FACS[f].name} bất mãn, sắp nổi loạn! Giảm cống, mời trà đá hoặc nhượng bộ ở hội nghị để giữ (trung thành ≥ 20).`);
    } else if (save.rebelPlan[f]) { delete save.rebelPlan[f]; t += ` ${FACS[f].name} nguôi giận, thôi ý định nổi loạn.`; }
  }
  if (fund >= 20) { const it = giveItem(); if (it) t += ` Chư hầu cống 1 ${it}.`; }
  if (councilDue()) t += ' 🏛 Hội nghị trùm trường đã tới hạn — tới bàn đá cạnh căng tin.';
  return t;
}
function vasRebel(f) { // nổi loạn: thôi chư hầu, kéo quân đánh một lớp của Phong
  delete save.vas[f]; delete save.rebelPlan[f]; delete save.order[f]; save.rebel[f] = 1; addRel(f, -40);
  let t = facNews(`${FACS[f].name} NỔI LOẠN, thôi làm chư hầu! Đánh hạ một lớp của họ để dẹp loạn.`);
  const own = CLASSES.filter(active), L = facLeader(f);
  if (own.length && !save.raid && L) { const id = pick(own).id; save.raid = { id, by: L.id, n: 0, school: '', col: FACS[f].col, style: L.style }; t += ` 🔥 Quân nổi loạn đánh ${id} – về giữ lớp!`; }
  return t;
}
function vasRebelWon(c) { // thắng một lớp của phe nổi loạn: phe đó quy phục lại
  const f = facOf(c.id); if (!f || !save.rebel[f] || !facAlive(f)) { if (f) delete save.rebel[f]; return ''; }
  delete save.rebel[f]; save.vas[f] = 'sub'; save.vl[f] = 50; addRel(f, 20);
  return facNews(`Dẹp loạn xong: ${FACS[f].name} quy phục lại làm chư hầu (trung thành 50).`);
}
function vasLose(win) { if (isWon(LONG)) for (const f of vasList()) addVl(f, win ? 1 : -3); } // trùm trường thua trận: chư hầu coi thường
function vasOrder(f, k) { // ra lệnh
  const F = FACS[f], n = facCls(f).length, m = save.vas[f] === 'merit';
  if (save.orderDay[f] === save.day) { banner(`Hôm nay đã giao việc cho ${F.name} rồi`, 1.8); return; }
  if (k === 'guard') {
    const own = CLASSES.filter(active); if (!own.length) { banner('Phe mình chưa có lớp nào để canh', 1.8); return; }
    menuOpen('GIAO CANH LỚP', `${F.name} cử người canh một lớp của Phong 3 ngày: trường ngoài hay phe khác tới đánh lớp đó sẽ bị chặn. Trung thành −3.`,
      [...own.map((c) => [c.id + (save.raid && save.raid.id === c.id ? ' (đang bị đánh!)' : ''), () => {
        save.order[f] = { k, id: c.id, d: 3 }; save.orderDay[f] = save.day; addVl(f, m ? -5 : -3);
        let t = `${F.name} cử người canh ${c.id} 3 ngày.`;
        if (save.raid && save.raid.id === c.id) { save.raid = null; t += ' Đẩy lùi luôn đám đang đánh lớp đó!'; }
        if (save.raidPlan && save.raidPlan.id === c.id) { save.raidPlan = null; t += ' Kẻ định đánh lớp đó bỏ ý định.'; }
        persist(); banner(t, 3); factionMenu(f); }]), ['THÔI', () => factionMenu(f), true]]);
    return;
  }
  if (k === 'clean') {
    const S = save.stu, tgt = save.raid ? 'raid' : S.bully ? 'bully' : null;
    if (!tgt) { banner('Không có vụ bắt nạt hay đám trường ngoài nào để dẹp', 2); return; }
    const p = clamp(.35 + .15 * n + (m ? .1 : 0) + (vlOf(f) >= 60 ? .1 : 0), .2, .9), ok = Math.random() < p;
    save.orderDay[f] = save.day; addVl(f, ok ? (m ? -5 : -4) : -2);
    let t;
    if (ok && tgt === 'raid') { t = `${F.name} kéo quân đuổi ${occName(save.raid)} khỏi ${save.raid.id}!`; save.raid = null; }
    else if (ok) { t = `${F.name} dẹp vụ bắt nạt ${stuName(S.bully.i)}.` + fameChange(3); S.bully = null; }
    else t = `${F.name} đi dẹp nhưng thất bại (tỉ lệ ${Math.round(p * 100)}%). Phong phải tự ra tay.`;
    persist(); banner(t, 3); factionMenu(f); return;
  }
  if (k === 'fight') { save.order[f] = { k }; save.orderDay[f] = save.day; addVl(f, m ? -4 : -3); persist(); banner(`${F.name}: thủ lĩnh cùng 3 đàn em sẽ vào trận lớn tới của Phong.`, 2.5); factionMenu(f); }
}
function facSquad(f, i, tag) { // thủ lĩnh + 3 đàn em một phe vào trận bên Phong
  const c = facLeader(f), [x, z] = bp(-3 + i * 6, 9), F = FACS[f];
  const h = new Fighter({ ...heroOpts(c.id), slot: 3, x, z, face: Math.PI }); h.makeLabel(`${c.boss} · ${F.short}`, hex(F.col));
  for (let k = 0; k < 3; k++) { const [mx, mz] = bp(-4 + i * 6 + k * 1.2, 10.5);
    new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab'], cd: [1.3, 2.3], slot: 3 + k, face: Math.PI, x: mx, z: mz, look: { ...memberLook(c), accCol: F.col } }); }
  banner(`${tag} ${F.name}: ${c.boss} cùng 3 đàn em tới đánh cùng!`, 2);
}
function orderHelper() {
  const fs = vasList().filter((f) => save.order[f] && save.order[f].k === 'fight' && f !== facOf(battle.cls.id));
  fs.forEach((f, i) => { facSquad(f, i + 1, 'Chư hầu'); delete save.order[f]; });
}
function vassalMenu(f) { // trang phe khi phe đó là chư hầu
  const F = FACS[f], L = facLeader(f), v = vlOf(f), m = save.vas[f] === 'merit', O = save.order[f];
  let info = `${m ? 'CHƯ HẦU CÓ CÔNG' : 'CHƯ HẦU (bị khuất phục)'}. Thủ lĩnh ${L.boss} (${L.id}). Lớp: ${facCls(f).map((c) => c.id).join(', ')}. Trung thành ${v}/100 – ${vlTxt(v)}. Cống đồ ăn: ${tributeOf(f) >= 20 ? 'đều' : tributeOf(f) > 0 ? 'ít' : 'không'} (thuế ${TAX[save.tax][0]}${save.relief[f] ? ', đang được giảm nửa' : ''}).`;
  if (O) info += O.k === 'guard' ? ` Đang canh ${O.id} (còn ${O.d} ngày).` : ' Sẽ vào trận lớn tới cùng Phong.';
  if (save.rebelPlan[f]) info += ' ⚠ ĐANG CÓ TIN ĐỒN NỔI LOẠN!';
  info += ' Trung thành < 20 hai ngày liền là nổi loạn. Thuế nặng, giao việc, Phong thua trận làm tụt; thuế nhẹ, mời trà đá, nhượng bộ ở hội nghị làm tăng.';
  const done = save.orderDay[f] === save.day;
  menuOpen(`PHE ${F.name}`, info, [
    [(save.vtea || {})[f] === save.day ? '✓ Hôm nay đã mời trà đá' : 'MỜI THỦ LĨNH TRÀ ĐÁ (1 buổi) · +8 trung thành', () => { if ((save.vtea || {})[f] === save.day) { vassalMenu(f); return; } (save.vtea || (save.vtea = {}))[f] = save.day; addVl(f, 8); useSlot(`${facLeader(f).boss} uống trà đá với Phong`); }],
    [(done ? '✓ ' : '') + 'LỆNH: CANH MỘT LỚP 3 NGÀY (−3)', () => vasOrder(f, 'guard')],
    [(done ? '✓ ' : '') + 'LỆNH: DẸP BẮT NẠT / TRƯỜNG NGOÀI', () => vasOrder(f, 'clean')],
    [(done ? '✓ ' : '') + 'LỆNH: ĐÁNH CÙNG TRẬN TỚI (−3)', () => vasOrder(f, 'fight')],
    ['QUAY LẠI', facMenu2, true]]);
}
// ---- Hội nghị trùm trường: mỗi 5 ngày ở bàn đá cạnh căng tin ----

function councilStart() {
  const V = vasList(); if (!V.length) return;
  const steps = [];
  for (const f of V) if (save.vas[f] === 'merit' || Math.random() < .4) steps.push(() => councilDemand(f, next)); // đòi quyền lợi
  if (V.length >= 2) steps.push(() => councilDispute(V, next));
  if (Object.keys(ZONES).some((k) => save.zones[k] === 'phong')) steps.push(() => councilZone(V, next));
  steps.push(() => councilRule(next));
  let i = 0;
  function next() { if (i < steps.length) steps[i++](); else { save.councilNext = save.day + 1; persist(); banner('Hội nghị kết thúc. Lần sau: thứ 2 tuần sau.', 2.5); } }
  talk([['nar', `HỘI NGHỊ TRÙM TRƯỜNG. Thủ lĩnh các phe chư hầu ngồi quanh bàn đá cạnh căng tin: ${V.map((f) => `${facLeader(f).boss} (${FACS[f].name}, trung thành ${vlOf(f)})`).join(', ')}.`], ['phong', 'Bắt đầu đi.']], next);
}
function councilDemand(f, next) {
  const F = FACS[f], L = facLeader(f), mine = Object.keys(ZONES).filter((k) => save.zones[k] === 'phong');
  const want = mine.length && Math.random() < .45 ? 'zone' : 'relief', k = want === 'zone' ? pick(mine) : null;
  menuOpen(`${F.name} ĐÒI QUYỀN LỢI`, `${L.boss}: "${want === 'zone' ? `Phe tao góp sức bao nhiêu, xin khu ${ZONES[k][0]} cho anh em.` : 'Cống nặng quá, anh em kêu ca. Giảm nửa cống 5 ngày đi.'}" Đồng ý: trung thành +12. Từ chối: −10${save.vas[f] === 'merit' ? ' (phe có công, tự ái −14)' : ''}.`,
    [['ĐỒNG Ý', () => { addVl(f, 12); if (k) save.zones[k] = L.id; else save.relief[f] = 5; persist(); banner(`${F.name} hài lòng.`, 1.8); setTimeout(next, 300); }],
      ['TỪ CHỐI', () => { addVl(f, save.vas[f] === 'merit' ? -14 : -10); persist(); banner(`${F.name} hậm hực.`, 1.8); setTimeout(next, 300); }, true]]);
}
function councilDispute(V, next) {
  const a = pick(V), B = pick(V.filter((x) => x !== a)), zs = Object.keys(ZONES).filter((k) => [a, B].includes(facOf(save.zones[k])) || save.zones[k] !== 'phong' && !facOf(save.zones[k]));
  const k = zs.length ? pick(zs) : pick(Object.keys(ZONES)), A = FACS[a], Bn = FACS[B];
  const give = (f, g) => { addVl(f, 10); addVl(g, -10); save.zones[k] = facLeader(f).id; persist(); banner(`Khu ${ZONES[k][0]} xử cho ${FACS[f].name}.`, 2); setTimeout(next, 300); };
  menuOpen('PHÂN XỬ TRANH CHẤP', `${A.name} và ${Bn.name} cãi nhau vì khu ${ZONES[k][0]}. Xử cho phe nào thì phe đó +10, phe kia −10. Chia đôi: cả hai +3 nhưng khu về tay Phong giữ.`,
    [[`XỬ CHO ${A.name}`, () => give(a, B)], [`XỬ CHO ${Bn.name}`, () => give(B, a)],
      ['CHIA ĐÔI (PHONG GIỮ)', () => { addVl(a, 3); addVl(B, 3); save.zones[k] = 'phong'; persist(); banner(`Phong giữ khu ${ZONES[k][0]}, hai phe tạm chịu.`, 2); setTimeout(next, 300); }, true]]);
}
function councilZone(V, next) {
  const mine = Object.keys(ZONES).filter((k) => save.zones[k] === 'phong');
  menuOpen('CHIA KHU CHO CHƯ HẦU', 'Thưởng một khu của Phong cho phe chư hầu: phe đó trung thành +15, Phong mất lợi ích của khu.',
    [...V.flatMap((f) => mine.slice(0, 3).map((k) => [`${ZONES[k][0]} → ${FACS[f].name}`, () => { save.zones[k] = facLeader(f).id; addVl(f, 15); persist(); banner(`${FACS[f].name} nhận khu ${ZONES[k][0]}. Trung thành +15.`, 2); setTimeout(next, 300); }])),
      ['KHÔNG CHIA', () => setTimeout(next, 100), true]]);
}
function councilRule(next) {
  menuOpen('ĐẶT LUẬT TRƯỜNG (5 NGÀY)', 'Chọn một luật cho 5 ngày tới.' + (save.rule ? ` Luật hiện tại: ${RULES[save.rule.k][0]} (còn ${save.rule.d} ngày).` : ''),
    [...Object.keys(RULES).map((k) => [`${RULES[k][0].toUpperCase()} – ${RULES[k][1]}`, () => { save.rule = { k, d: 5 }; if (k === 'nobully') save.stu.bully = null; persist(); banner(`Luật mới: ${RULES[k][0]}`, 2); setTimeout(next, 300); }]),
      ['GIỮ NGUYÊN', () => setTimeout(next, 100), true]]);
}
function taxMenu() {
  menuOpen('MỨC CỐNG CHƯ HẦU', `Hiện tại: ${TAX[save.tax][0]}. Cống là đồ ăn (trà sữa, bánh mì). Nhẹ: cống ít, trung thành +2/ngày. Vừa: −1/ngày. Nặng: cống nhiều, −4/ngày (phe có công −6).`,
    [...TAX.map((T, i) => [(save.tax === i ? '✓ ' : '') + T[0], () => { save.tax = i; persist(); facMenu2(); }]), ['QUAY LẠI', facMenu2, true]]);
}
// ---------- Đợt C: đàn anh "Bão" ở quán chè + boss ẩn; màn tập với Khoa; nhắc lần đầu ----------
const BAO = { id: 'BÃO', name: 'Đàn anh', grade: 12, style: 'kick', boss: 'Bão "Cuồng Phong"', color: 0x5a3a1a, hair: 0x2a2a2a, scale: 1.16, tip: '' };
const BAO_AT = [-12.4, 26.3];
const BAO_TALK = {
  meet: [['b', 'Ngồi đi nhóc. Trà đá cô Ba ngon nhất phố này.'], ['phong', 'Anh là ai?'], ['b', 'Bão. Mười năm trước, cái sân thượng mà mày đang nhìn… là của tao.'],
    ['b', 'Long hồi đó còn là thằng đàn em xách cặp cho tao. Muốn biết chuyện thì qua được 3 bài của tao đã.']],
  c: [['Bài 1: NÉ ĐÒN', 'Trụ 30 giây trước tao, không để trúng quá 5 đòn. Đỡ không tính.'], ['Bài 2: MỘT CHỌI MƯỜI', 'Trong hẻm có 10 thằng. Mình mày, tay không.'], ['Bài 3: TAY ĐÔI', 'Đánh với tao. Tao chỉ dùng nửa sức thôi.']],
  win: [
    ['Né Gió', 'Đang né mà lao về phía địch thì lướt thẳng ra sau lưng nó.', 'Hồi đó tao với Long đi đâu cũng có nhau. Nó nhỏ con, né giỏi lắm — chiêu này tao học từ nó đấy.'],
    ['Quét Chân', 'Giữ ĐỠ rồi bấm ĐÁ: quét ngã cả đám quanh mình.', 'Năm lớp 12, tao bị băng GDTX của Hổ "Sẹo" phục trong hẻm này – cả chục thằng cầm gậy. Long chạy đi gọi người… nhưng không quay lại.'],
    ['Bão Táp', 'Chiêu nộ mới (chọn trong bảng kỹ năng): xoay ba vòng cuốn bay mọi thứ. Thêm 2 điểm kỹ năng.', 'Tao bỏ học. Long lên làm trùm, khoá cửa sân thượng, không cho ai nhắc tên tao. Mày hạ được nó thì lên sân thượng gặp tao lúc hoàng hôn.']],
  boss: [['b', 'Long gục rồi à… Vậy là đến lượt tao.'], ['b', 'Đừng nương tay. Tao đợi trận này mười năm rồi.']],
  bossWin: 'Bão ngồi phịch xuống, cười lớn: "Huyền thoại cả phố… giờ là mày." Từ nay Bão ngồi quán chè làm cố vấn — mỗi ngày ghé nghe một lời khuyên.',
};
const baoOk = (n) => (save.bao.n || 0) >= n;
function spawnBao() {
  if (save.fame < 120 && !save.bao.met) return;
  const f = new Fighter({ team: 2, st: MEMBER, x: BAO_AT[0], z: BAO_AT[1], face: 0, look: { ...bossLook(BAO), shirt: 0x333333 } });
  f.baoNpc = true; f.free = true; f.makeLabel(save.bao.boss ? 'Bão · cố vấn' : 'Bão · đàn anh', '#9fe0ff'); f.labelOn = false;
}
function baoMenu() {
  const B = save.bao;
  if (!B.met) { B.met = 1; persist(); talk(BAO_TALK.meet, baoMenu, BAO); return; }
  const items = [], wait = B.last >= 0 && save.day - B.last < 2;
  let info = `Đàn anh đã ra trường, từng là trùm Hắc Long mười năm trước. Đã qua ${B.n || 0}/3 bài.`;
  if ((B.n || 0) < 3) {
    const [nm, d] = BAO_TALK.c[B.n || 0]; info += ` Tiếp theo – ${nm}: ${d}` + (wait ? ` (Bão: "Về nghỉ đã, ${2 - (save.day - B.last)} ngày nữa quay lại.")` : '');
    if (!wait) items.push([`THỬ ${nm.toUpperCase()}`, () => startHubFight('bao' + ((B.n || 0) + 1), B.n === 1 ? null : BAO, B.n === 1 ? new V3(31.1, 0, 2) : new V3(-6, 0, 24.6))]);
  } else if (!B.boss) {
    if (isWon(LONG)) items.push(['LÊN SÂN THƯỢNG LÚC HOÀNG HÔN', () => talk(BAO_TALK.boss, () => startHubFight('bao4', BAO, new V3(0, 0, 0)), BAO)]);
    else info += ' Bão: "Hạ Long đi rồi lên sân thượng gặp tao."';
  } else {
    info += ' Cố vấn của Phong — mỗi ngày một lời khuyên.';
    items.push([B.tipDay === save.day ? '✓ HÔM NAY ĐÃ NGHE KHUYÊN' : 'XIN LỜI KHUYÊN', () => { if (B.tipDay === save.day) return; B.tipDay = save.day; persist(); talk([['b', baoTip()]], null, BAO); }]);
  }
  if (B.n) items.push(['NGHE CHUYỆN NGÀY XƯA', () => talk(BAO_TALK.win.slice(0, B.n).map((w) => ['b', w[2]]), null, BAO)]);
  items.push(['THÔI', () => {}, true]);
  menuOpen('BÃO "CUỒNG PHONG"', info, items);
}
function baoTip() { // lời khuyên của cố vấn: tin thật về phe, chư hầu, điểm yếu lớp
  const foes = CLASSES.filter((c) => !isWon(c) && !save.weak[c.id]);
  const V = typeof vasList === 'function' ? vasList() : [], low = V.filter((f) => vlOf(f) < 35);
  if (low.length) return `${FACS[low[0]].name} đang bất mãn (trung thành ${vlOf(low[0])}). Giảm cống hoặc mời trà đá đi, không là có loạn.`;
  if (save.raidPlan) return `Nghe đâu ${occName(save.raidPlan)} sắp đánh ${save.raidPlan.id}. Giao chư hầu canh lớp đó đi.`;
  if (foes.length) { const c = pick(foes); save.weak[c.id] = 1; persist(); return `${c.boss} (${c.id}) có tật: ${c.weak || 'ra đòn xong hay hở sườn'}. Trận tới với ${c.id} sẽ dễ hơn.`; }
  giveItem('milk'); persist(); return 'Không còn gì để dạy mày nữa. Cầm cốc trà sữa này mà uống.';
}
function baoFinish(win, up) { // kết thúc thử thách / boss ẩn của Bão
  const B = save.bao, k = +battle.hub.slice(3);
  if (k === 4) {
    if (!win) return ['BÃO VẪN LÀ BÃO', 'Bão đỡ Phong dậy: "Chưa đủ. Mai lên tiếp."', -5];
    B.boss = 1; up('phong', 200); if (save.fame < 700) save.fame = 700;
    return ['HUYỀN THOẠI CẢ PHỐ!', BAO_TALK.bossWin + ' Danh hiệu: "Huyền thoại cả phố". +200 kinh nghiệm.', 30];
  }
  if (!win) return ['CHƯA QUA BÀI', { 1: 'Trúng quá nhiều đòn. Bão: "Đỡ hoặc né, đừng đứng làm bao cát."', 2: 'Bão kéo Phong ra khỏi hẻm: "Một chọi mười không phải đánh liều."', 3: 'Bão: "Nửa sức mà mày còn chưa chịu nổi à?"' }[k], -2];
  B.n = k; B.last = save.day; if (k === 3) B.sp = 2; up('phong', 50 * k);
  const [nm, how, story] = BAO_TALK.win[k - 1];
  return [`QUA BÀI ${k}!`, `Học được chiêu ${nm.toUpperCase()}: ${how} +${50 * k} kinh nghiệm.\n\nBão kể: "${story}"`, 8 * k];
}
// màn tập 2 phút với Khoa (chơi mới)
const TUT = [
  ['Đi lại: phím W A S D (điện thoại: cần gạt bên trái). Chạy tới vòng vàng.', 'walk'], ['Đấm: phím J (nút ĐẤM). Đấm trúng đàn em 11D 4 cái.', 'p', 4], ['Đá: phím K (nút ĐÁ). Đá trúng 2 cái.', 'k', 2],
  ['Đỡ: GIỮ phím L (nút ĐỠ). Đỡ 3 đòn của bọn nó.', 'b', 3], ['Né: phím SPACE (nút NÉ). Né 2 lần.', 'd', 2], ['Chiêu nộ: thanh nộ đầy rồi — bấm U (nút NỘ).', 'r', 1]];
const TUT_K = ['Khoa: "Đứng im là ăn đòn! Di chuyển đi!"', 'Khoa: "Đấm đi! J! Đấm thẳng mặt nó!"', 'Khoa: "Đá! K! Đá xa hơn đấm!"', 'Khoa: "Nó xông vào kìa – giữ L mà đỡ!"', 'Khoa: "Né! SPACE! Lách người ra!"', 'Khoa: "Nộ đầy rồi – U! Quét hết tụi nó!"'];
const tungCls = () => ({ id: phongCls(), name: 'Trùm lớp', grade: 10, style: 'guard', boss: 'Tùng Béo', color: 0xc8141d, hair: 0x111111, tip: '' });
function tutOffer() { // chương 1: Tùng và đàn em chặn Phong giữa sân – bắt buộc đánh
  const at = new V3(-11, 0, -11);
  menuOpen('TÙNG BÉO CHẶN ĐƯỜNG', `Tùng – trùm lớp ${phongCls()} – dẫn đàn em ra chặn ma mới giữa sân. Khoa đứng ngoài, nói nhỏ: "Để tớ hô cho cậu cách đánh."`,
    [['👊 ĐÁNH (Khoa hô hướng dẫn)', () => startHubFight('tut', tungCls(), at)], ['👊 ĐÁNH LUÔN (bỏ hướng dẫn)', () => startHubFight('tut', { ...tungCls(), skip: 1 }, at)]]);
}
function tutStep(dt) {
  const T = battle.tut; if (!T || battle.over) return;
  if (player.hp < player.maxHp * (T.ph === 2 ? .2 : .5)) player.hp = Math.round(player.maxHp * (T.ph === 2 ? .2 : .5)); // màn mở đầu: không thua
  const M = battle.tm.filter((m) => !m.dead);
  if (T.i < TUT.length) { // đang học: đàn em không gục, chỉ ra đòn ở bước đỡ / né
    for (const m of M) { m.hp = Math.max(m.hp, m.maxHp * .4); if (!['b', 'd'].includes(TUT[T.i][1])) m.atkCd = Math.max(m.atkCd || 0, 1); }
    const [txt, key, need] = TUT[T.i];
    const done = key === 'walk' ? player.pos.distanceTo(T.ring.position.clone().setY(0)) < 1.3 : (T.c[key] || 0) >= need;
    if (T.shown !== T.i) { T.shown = T.i; banner(`${T.i + 1}/${TUT.length} · ${txt}`, 99); battle.khoa.say(TUT_K[T.i], true); if (key === 'r') player.rage = 100; T.ring.visible = key === 'walk'; }
    if (done) { T.i++; sfx('win'); }
    return;
  }
  if (T.ph === 0) { T.ph = 1; T.ring.visible = false; show('tutSkip', false); banner('Khoa: "Được rồi đấy! Giờ hạ hết đàn em – Tùng sẽ phải ra mặt!"', 3); battle.khoa.say('Hạ hết tụi nó đi!', true); return; }
  if (T.ph === 1 && !M.length) { // hết đàn em: Tùng tự ra tay đôi
    T.ph = 2; const c = battle.cls, b = battle.tungF = new Fighter({ ...heroOpts('tung'), team: 1, hero: false, boss: true, name: 'Tùng Béo', x: player.pos.x, z: player.pos.z - 4, face: 0 });
    b.st = { ...b.st, hp: b.st.hp * 1.6 }; b.maxHp = b.hp = Math.round(b.maxHp * 1.6); b.makeLabel(`Tùng Béo · trùm ${c.id}`, '#ff6a5a'); b.say('Để tao! Ma mới mà láo!', true);
    banner('TÙNG BÉO RA MẶT!', 2); shake = .35; sfx('heavy'); player.hp = player.maxHp; player.rage = Math.max(player.rage, 50);
    setTimeout(() => { if (mode === 'battle' && battle && battle.tungF === b && !b.dead) { startDuel(b); if (battle.duel) battle.duel.full = true; banner('Khoa: "Tay đôi! Không ai được xen vào. Hạ được Tùng là cả lớp theo cậu!"', 3); } }, 1300);
  }
  if (T.ph === 2 && battle.tungF && !battle.tungF.dead && !battle.duel && !battle.over) { startDuel(battle.tungF); if (battle.duel) battle.duel.full = true; }
}
function tutCount(k) { if (battle && battle.tut) battle.tut.c[k] = (battle.tut.c[k] || 0) + 1; }
function tip(k, text) { if (save.seen['t_' + k]) return; save.seen['t_' + k] = 1; persist(); banner('💡 ' + text, 5); }
function zoneBlock(k) {
  setTimeout(() => tip('zone', 'Khu chiếm đóng: lính canh chặn đường. Đánh chiếm thì cả phe được lợi ích của khu đó.'), 400);
  const Z = ZONES[k], o = save.zones[k], c = CLASSES.find((x) => x.id === o), P = player.pos;
  const out = () => { const d = new V3(P.x - Z[1], 0, P.z - Z[2]); if (d.lengthSq() < .01) d.set(0, 0, 1); d.normalize(); P.set(Z[1] + d.x * (Z[4] + 1.2), 0, Z[2] + d.z * (Z[4] + 1.2)); };
  menuOpen(`KHU ${Z[0].toUpperCase()} · ${o}`, `Lính canh ${o} chặn đường: "Khu này của ${c ? c.boss : o}. Muốn qua thì đánh." Chiếm khu này thì phe mình được: ${Z[3]}. Sức mạnh ${o}: ${pctTxt(o)}.`,
    [['ĐÁNH CHIẾM KHU', () => startHubFight('zone', k, new V3(Z[1], 0, Z[2]))], ['QUAY LẠI', out, true]]);
}
let zoneRings = null;
function spawnZones() {
  initZones();
  if (!zoneRings) {
    zoneRings = {};
    const G = HUB.group; // gốc đa
    box(1, 3, 1, 0x5a3a1a, ZONES.tree[1], 1.5, ZONES.tree[2], G); box(4.5, 2.2, 4.5, 0x3f6a2a, ZONES.tree[1], 3.8, ZONES.tree[2], G); box(3, 1.2, 3, 0x4f7a32, ZONES.tree[1], 5.3, ZONES.tree[2], G);
    HUB.colliders.push({ x: ZONES.tree[1], z: ZONES.tree[2], r: .9 });
    for (const k in ZONES) { const Z = ZONES[k], r = new THREE.Mesh(new THREE.RingGeometry(Z[4] - .18, Z[4], 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .4, side: THREE.DoubleSide, depthWrite: false }));
      r.rotation.x = -Math.PI / 2; r.position.set(Z[1], .03, Z[2]); G.add(r); zoneRings[k] = r; }
  }
  for (const k in ZONES) {
    const Z = ZONES[k], o = save.zones[k], c = CLASSES.find((x) => x.id === o);
    zoneRings[k].material.color.setHex(o === 'phong' ? uniBand() : c && facOf(c.id) ? FACS[facOf(c.id)].col : c ? c.color : 0x888888);
    const n = closedNow() ? 0 : o === 'phong' ? 1 : 2; // trường vắng: khu chỉ còn vòng màu
    for (let i = 0; i < n; i++) { const a = i * Math.PI + .6, f = new Fighter({ team: 2, st: MEMBER, x: Z[1] + Math.cos(a) * (Z[4] - .8), z: Z[2] + Math.sin(a) * (Z[4] - .8), face: rand(0, 6), look: o === 'phong' ? factionLook() : memberLook(c) });
      if (!i) { f.makeLabel(`Khu ${Z[0]} · ${o === 'phong' ? 'phe mình' : o}`, o === 'phong' ? '#ff8a8a' : '#ffc2b0'); f.labelOn = false; f.zoneTag = Z; } }
  }
}

// ---------- Ngoại giao, nhiều cách thu phục, nội gián Hắc Long Hội ----------
const PERSUADE_FAME = { 10: 80, 11: 180, 12: 320 }, BRIBE = { 10: 150, 11: 250, 12: 400 }, TRUCE_COST = 30, TRIBUTE = 15;
const canRecruit = (c) => c && c !== LONG && !isWon(c) && !FACS[facOf(c.id)] && classState(c) === 'open' && !(save.betray && (c.grade === 12 || c.id === '11C'));
const recOf = (id) => save.recruit[id] || (save.recruit[id] = {});
function joinClass(c, loyal, how) { // thu phục không qua trận lớn: vẫn tính vào số lớp
  if (!save.won.length && !save.seen.pname) setTimeout(() => { if (mode === 'hub' && !save.seen.pname) pheNameBox(true); }, 1500);
  save.won.push(c.id); delete save.weak[c.id]; save.loyal[c.id] = loyal; touchCls(c.id);
  let t = ` ${how} Lớp ${c.id} (${c.name}) về phe bạn: ${c.boss} gia nhập làm tướng, cùng đội 2 lính. ${loyalTxt(c.id)}.` + conquerFx(c);
  if (gradeDone(c.grade)) t += c.grade === 12 ? ' Cả khối 12 đã về tay bạn!' : ` Cả khối ${c.grade} đã về tay bạn!`;
  return t;
}
function attackCls(d) { // gây sự với lớp đang đình chiến = phá đình chiến
  const id = d.cls.id, f = facOf(id), pk = f && !isWon(d.cls) && ['nap', 'ally'].find((k) => pactOf(f, k));
  if (f && save.vas[f] && !isWon(d.cls)) { menuOpen(save.vas[f] === 'merit' ? `ĐÁNH CHƯ HẦU CÓ CÔNG?` : 'ĐÁNH CHƯ HẦU?', `${FACS[f].name} ${save.vas[f] === 'merit' ? 'từng góp công hạ Long' : 'đang là chư hầu của Phong'}. Gây sự với ${id} là bội ơn: ${FACS[f].name} hết làm chư hầu, quan hệ −40, các phe khác −15, danh tiếng −15.`,
    [['ĐÁNH LUÔN', () => { delete save.vas[f]; addRel(f, -40); for (const g in FACS) if (g !== f) addRel(g, -15); const t = facNews(`Phong trở mặt đánh chư hầu có công ${FACS[f].name}.`) + fameChange(-15); persist(); banner(t.trim(), 3); openSelect(d); }], ['THÔI', () => {}, true]]); return; }
  if (pk) { menuOpen(`XÉ HIỆP ƯỚC VỚI ${FACS[f].name}?`, `${id} thuộc ${FACS[f].name}, đang có hiệp ước ${PACT[pk][0]}. Gây sự là xé hiệp ước: ${FACS[f].name} −40, các phe khác −15, danh tiếng −10.`,
    [['XÉ, ĐÁNH LUÔN', () => { const t = breakPact(f, pk); persist(); banner(t.trim(), 3); openSelect(d); }], ['THÔI', () => {}, true]]); return; }
  if (!save.truce[id]) { openSelect(d); return; }
  menuOpen(`PHÁ ĐÌNH CHIẾN VỚI ${id}?`, `Còn ${save.truce[id]} trận đình chiến. Phá lời hứa: danh tiếng −15, cả phe tình thân ↓.`,
    [['PHÁ, ĐÁNH LUÔN', () => { delete save.truce[id]; const fc = fameChange(-15); for (const c of CLASSES.filter(active)) addLoyal(c.id, -3); persist(); banner(`Phong xé lời đình chiến với ${id}.${fc}`, 2.5); openSelect(d); }], ['THÔI', () => {}, true]]);
}
function diploMenu(c, f) {
  const id = c.id, R = recOf(id), need = PERSUADE_FAME[c.grade] || 999, cost = BRIBE[c.grade] || 999, items = [], lock = (t) => () => banner(t, 2.2);
  let info = `${c.boss} (${id})` + (facOf(id) && !isWon(c) ? ` thuộc ${FACS[facOf(id)].name} (${relTxt(relOf(facOf(id)))})` : '') + ` · Sức mạnh ${pctTxt(id)} · Danh tiếng Phong ${save.fame}.`;
  if (facOf(id) && !isWon(c)) items.push([`NGOẠI GIAO VỚI ${FACS[facOf(id)].name}`, () => factionMenu(facOf(id))]);
  if (canRecruit(c)) {
    if (!R.duel) items.push(['TAY ĐÔI ĂN THUA (1 lần)', () => talk([['b', `Một chọi một, không ai xen vào. Mày thắng thì ${id} theo mày. Thua thì đừng hòng hỏi lại.`], ['phong', 'Chơi.']], () => startHubFight('duel1', c, f.pos), c)]);
    if (!R.press) items.push(['THUYẾT PHỤC – VIỆC 1: ĐUỔI BỌN TRƯỜNG NGOÀI', () => { const [school, col] = pick(RIVALS.schools);
      talk([['b', `Bọn ${school} đang chặn đường ép lớp tao nộp tiền. Mày dẹp được thì tao nghe mày nói.`], ['phong', 'Dẫn đường.']], () => startHubFight('press', { school, col, style: pick(RIVALS.styles), rec: id }, f.pos), c); }]);
    if (!R.aid) items.push(['THUYẾT PHỤC – VIỆC 2: GIÚP ĐÁNH KẺ THÙ', () => { const [school, col] = pick(RIVALS.schools), A = { name: pick(RIVALS.names), school, col, style: pick(RIVALS.styles) };
      talk([['b', `${A.name} bên ${school} hẹn tao ra sân. Nó mang người. Mày đứng cạnh tao chứ?`], ['phong', 'Tao đứng cạnh mày.']], () => startHubFight('aid', { R: A, rec: id }, f.pos), c); }]);
    if (R.press && R.aid) items.push(save.fame >= need ? ['THUYẾT PHỤC CẢ LỚP ✓', () => talk([['phong', `Hai việc xong rồi. Theo tao chứ?`], ['b', `Mày giữ lời, tao cũng thế. ${id} theo mày.`]], () => { const t = joinClass(c, 85, 'Thuyết phục thành công!'); persist(); rebuildHub(); banner(t.trim(), 5); }, c)] : [`🔒 THUYẾT PHỤC (cần ${need} danh tiếng)`, lock(`Cần ${need} danh tiếng để ${c.boss} chịu nghe`)]);
    info += ` Thu phục: tay đôi ${R.duel ? 'đã dùng' : 'được 1 lần (thắng: lớp theo Phong)'} · thuyết phục ${(R.press ? 1 : 0) + (R.aid ? 1 : 0)}/2 việc + ${need} danh tiếng`;
  } else if (c === LONG) info += ' Long chỉ chịu thua trên sân thượng.';
  else if (FACS[facOf(id)] && !isWon(c)) info += softPath(c, items);
  else if (!isWon(c)) info += ' Chưa thu phục được lớp này (mở khối trước).';
  if (save.truce[id]) info += ` Đang đình chiến (còn ${save.truce[id]} trận).`;
  else items.push([`ĐÌNH CHIẾN 3 TRẬN (1 buổi nói chuyện)`, () => { save.truce[id] = 3; if (save.ally && (save.ally.a === id || save.ally.b === id)) save.ally = null; useSlot(`Đình chiến với ${id} 3 trận`); }]);
  if (save.tribute[id]) info += ` Đang cống đồ ăn cho phe mình (ấm ức, mạnh thêm 5%).`;
  else items.push(save.fame >= need ? [`ÉP CỐNG ĐỒ ĂN`, () => { save.tribute[id] = 1; save.power[id] = Math.min(.3, (save.power[id] || 0) + .05); persist(); talk([['b', 'Được… tao nộp. Nhưng tao nhớ mặt mày.']], null, c); }] : [`🔒 ÉP CỐNG NẠP (cần ${need} danh tiếng)`, lock(`Cần ${need} danh tiếng để ép ${id} cống nạp`)]);
  items.push(['THÔI', () => {}, true]);
  menuOpen(`NGOẠI GIAO · ${id}`, info, items);
}
// ===== QUY MÔ TRẬN: 1 MỘT MÌNH · 2 THÂN TÍN · 3 CẢ PHE · 4 LIÊN MINH · 5 CẢ TRƯỜNG (cố định theo tình huống) =====
const SCALE = { 1: ['MỘT MÌNH', '🗡'], 2: ['THÂN TÍN', '✊'], 3: ['CẢ PHE', '🚩'], 4: ['LIÊN MINH', '🤝'], 5: ['CẢ TRƯỜNG', '🏫'] };
const SOLO_K = ['duel1', 'loidai', 'sat', 'rival', 'bao1', 'bao2', 'bao3', 'bao4', 'spar', 'sneak', 'tut'];
function hubScale(kind) {
  if (SOLO_K.includes(kind)) return 1;
  if (kind === 'ambush' || kind === 'alley') return save.solo ? 1 : 2;
  if (kind === 'zone' || kind === 'brawl') return 3;
  if (kind === 'sellout') return 4;
  if (kind === 'hk') return 5;
  return 2;
}
const bigScale = (c) => c.inv || (c.out && !c.amb) || c.fin ? 5 : c === LONG || c === FINAL ? 4 : c.amb ? 2 : 3;
const scaleTag = () => battle && battle.scale ? `${SCALE[battle.scale][1]} ${SCALE[battle.scale][0]} · ` : '';
function scaleShow(n) { battle.scale = n; setTimeout(() => { if (mode === 'battle' && battle && battle.scale === n && player) popup(player.pos.clone().setY(3), `${SCALE[n][1]} ${SCALE[n][0]}`, 'big'); }, 700); }
function toggleSolo(on, quiet) { // ngoài sân: dẫn 3 tướng đi theo hoặc đi một mình
  save.solo = on == null ? (save.solo ? 0 : 1) : on ? 1 : 0; persist();
  if (save.solo) { for (const f of fighters.slice()) if (f.team === 0 && !f.isPlayer && f.heroId && !f.npc) { f.remove(); fighters.splice(fighters.indexOf(f), 1); } }
  else if (W === HUB && player) save.team.slice(0, 3).forEach((id, i) => { if (heroFit(id) && !fighters.some((f) => f.heroId === id && f.team === 0)) { const g = new Fighter({ ...heroOpts(id), slot: i, x: player.pos.x + SLOTS[i][0], z: player.pos.z + SLOTS[i][1], face: player.face }); if (player.fl) { g.fl = player.fl; g.pos.y = player.pos.y; } } });
  if (!quiet) banner(save.solo ? '🚶 ĐI MỘT MÌNH – lén lút được, nhưng bị phục kích thì tự xoay (G để gọi anh em)' : '👥 Anh em đi cùng – bọn phục kích ngại ra tay hơn', 2.6);
}
function thanTin(cx, cz) { // thân tín lớp nhà: Tùng, Khoa + đàn em đội cận vệ của Phong
  ['tung', 'khoa'].forEach((id, i) => { if (HEROES[id] && roster().includes(id) && heroFit(id)) new Fighter({ ...heroOpts(id), slot: i, x: cx + SLOTS[i][0], z: cz + 3 + SLOTS[i][1] * .6, face: Math.PI }); });
  const S = ((save.squads || {}).phong || []).filter((x) => !(x.h > 0)).slice(0, 3);
  (S.length ? S : [null, null]).forEach((sr, k) => { const f = spawnSoldier(k, false, sr ? { id: 'phong', s: sr } : null); f.pos.set(cx + (k - 1) * 1.4, 0, cz + 4.6); });
}
function caPhe(cx, cz, n) { // cả phe: 3 tướng đang chọn + lính các lớp phe mình
  save.team.slice(0, 3).forEach((id, i) => { if (HEROES[id] && heroFit(id)) new Fighter({ ...heroOpts(id), slot: i, x: cx + SLOTS[i][0], z: cz + 3 + SLOTS[i][1] * .6, face: Math.PI }); });
  for (let k = 0; k < n; k++) { const f = spawnSoldier(k, false); f.pos.set(cx + (k - (n - 1) / 2) * 1.3, 0, cz + 4.8 + (k % 2) * .7); }
}
function wingList(excl) { // cánh đồng minh trong trường: hội đã khuất phục theo Phong (mỗi hội 1 cánh)
  return Object.keys(FACS).filter((f) => f !== excl && !facAlive(f) && FACS[f].cls.some((id) => save.won.includes(id)))
    .map((f) => ({ f, lead: CLASSES.filter((c) => FACS[f].cls.includes(c.id) && save.won.includes(c.id)).sort((a, b) => b.grade - a.grade)[0] }));
}
function callWing() {
  const Wg = battle.wings && battle.wings.shift(); if (!Wg) return; const i = battle.wingN = (battle.wingN || 0) + 1, F = FACS[Wg.f], c = Wg.lead, sx = [-9, 9, 0, -14][(i - 1) % 4];
  const [x, z] = bp(sx, 9); const h = new Fighter({ team: 0, lt: true, name: `Cánh ${F.short}`, slot: 50 + i, x, z, face: Math.PI, st: ltStats(STYLE[c.style].base, soldierStats()), atks: ['b_jab', 'b_kick'], cd: [.9, 1.5], look: { ...memberLook(c), scale: 1.08, accCol: F.col } });
  h.makeLabel(`Cánh ${F.short}`, hex(F.col));
  for (let k = 0; k < 5; k++) { const [mx, mz] = bp(sx + (k - 2) * 1.2, 10.5); new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab', 'b_kick'], cd: [1.2, 2.1], slot: 60 + i * 6 + k, face: Math.PI, x: mx, z: mz, look: { ...memberLook(c), accCol: F.col } }); }
  battle.queue += 4; battle.q0 += 4; enemyCap();
  banner(`🤝 Cánh ${F.name} xông vào trận!` + (battle.wings.length ? ` (còn ${battle.wings.length} cánh – Q để gọi)` : ''), 2.2); sfx('heavy');
}
function hkTeam(c, cx, cz) { // hội khoẻ: đồng đội 3 người đại diện cả trường
  const grp = (id) => ['tung', 'khoa'].includes(id) ? 'nha' : Object.keys(FACS).find((f) => FACS[f].cls.includes(id)) || id;
  const pool = roster().filter((id) => HEROES[id] && id !== 'phong' && heroFit(id)).sort((a, b) => lvOf(b) - lvOf(a)), reps = [], used = new Set();
  for (const id of pool) if (reps.length < 2 && !used.has(grp(id))) { reps.push(id); used.add(grp(id)); }
  for (const id of pool) if (reps.length < 2 && !reps.includes(id)) reps.push(id);
  reps.forEach((id, i) => new Fighter({ ...heroOpts(id), slot: i, x: cx + (i ? 1.6 : -1.6), z: cz + 3, face: Math.PI }));
  spawnBoss(c, cx, cz - 3); for (let i = 0; i < 2; i++) spawnLt(c, i).pos.set(cx + (i ? 2 : -2), 0, cz - 2.5);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, x = cx + Math.cos(a) * 10.5, z = cz + Math.sin(a) * 8.4, F = FACS[pick(Object.keys(FACS))];
    new Fighter({ team: 2, st: MEMBER, x, z, face: Math.atan2(cx - x, cz - z), look: { ...memberLook((() => { const id = pick(F.cls); return CLASSES.find((k) => k.id === id) || CLASSES[0]; })()), accCol: F.col } }); }
  battle.hkReps = reps; banner(`HỘI KHOẺ: Phong${reps.length ? ' + ' + reps.map((id) => HEROES[id].name).join(', ') : ''} đấu ${c.boss} và đồng đội!`, 2.4);
}
// --- sự kiện theo quy mô: lớp nhà bị đánh (thân tín), hội bán trường (liên minh), bắt cóc / bám đuôi (một mình) ---
const BASES = { // [cổng vào, đích, lính gác [x, z, hướng]]
  vo: { n: 'phòng dụng cụ nhà thể chất', e: [-44, -11], g: [-56, -18], gs: [[-51.5, -13.5, -2.2], [-55, -12.5, 3], [-52.5, -19.5, -1.2]] },
  quay: { n: 'góc khuất cuối nhà xe', e: [48.8, -2], g: [50.6, -16.5], gs: [[48.4, -9.5, 3.1], [51.2, -12, -2.6], [47.2, -14.5, 1.8]] },
  tren: { n: 'phòng kho nhà đa năng', e: [-45, -33], g: [-57, -40], gs: [[-50.5, -36.5, -1.6], [-54.5, -34, -2.6], [-53, -40.2, -1.1]] } };
const TAIL_PATH = [[-15, 8], [-10, -1], [-4, -12], [3, -15], [8, -10], [10, -3], [12, 6], [14, 12]];
function scaleEvTick() {
  let t = ''; const alive = Object.keys(FACS).filter((f) => facAlive(f) && !save.vas[f]);
  const H = save.homeRaid; // lớp nhà bị đánh mà Phong không về: thân tín tự giữ
  if (H && H.d < save.day) { save.homeRaid = null; const p = Math.min(.85, .45 + .03 * (lvOf('tung') + lvOf('khoa')));
    if (Math.random() < p) { addRel(H.f, -5); t += ` 🏠 Phong vắng, Tùng và Khoa vẫn giữ được lớp ${HOME.id} trước ${FACS[H.f].name}.` + fameChange(5); }
    else { const k = ['bread', 'milk'].find((x) => save.items[x] > 0); if (k) save.items[k]--; t += ` 🏠 ${FACS[H.f].name} phá lớp ${HOME.id} lúc Phong vắng${k ? ', lấy mất đồ ăn' : ''}. Tùng, Khoa bầm dập.` + fameChange(-5); } }
  else if (!H && alive.length && Math.random() < .07) { const f = alive.sort((a, b) => relOf(a) - relOf(b))[0]; if (relOf(f) <= -20) { save.homeRaid = { f, d: save.day }; t += ` 🏠 ${FACS[f].name} kéo tới đánh lớp ${HOME.id} (lớp nhà)! Về giữ trong hôm nay – không về thì Tùng, Khoa tự chống.`; } }
  const C = save.cap; // tướng bị bắt cóc
  if (C && (C.d < save.day - 3 || !facAlive(C.f))) { save.cap = null; t += ` ${HEROES[C.id] ? HEROES[C.id].name : C.id} được ${FACS[C.f].name} thả về, mặt mũi bầm dập.`; }
  else if (!C && alive.length && Math.random() < .06) { const f = alive.sort((a, b) => relOf(a) - relOf(b))[0], ids = roster().filter((id) => HEROES[id] && CLASSES.some((c) => c.id === id) && heroFit(id));
    if (relOf(f) <= -30 && ids.length) { const id = pick(ids); save.cap = { id, f, d: save.day }; t += ` 🕶 ${FACS[f].name} BẮT CÓC ${HEROES[id].name} giấu ở ${BASES[f].n}! Phải lẻn vào một mình mới cứu được (3 ngày).`; } }
  save.tailOff = alive.length && Math.random() < .3 ? { f: pick(alive), d: save.day } : null;
  if (save.tailOff) t += ` 👣 ${facLeader(save.tailOff.f).boss} hôm nay đi dạo sân trường một mình – bám đuôi thì biết được kế hoạch.`;
  const S = save.sell; // hội đã theo Phong bắt tay trường ngoài
  if (S && S.d < save.day - 3) { save.sell = null; const ids = FACS[S.f].cls.filter((id) => save.won.includes(id));
    save.won = save.won.filter((id) => !ids.includes(id)); save.team = save.team.filter((id) => !ids.includes(id)); for (const id of ids) save.fac[id] = S.f; addRel(S.f, -60);
    t += facNews(`${FACS[S.f].name} ly khai theo ${S.school}! ${ids.join(', ')} không còn là người của Phong.`); }
  else if (!S && isWon(LONG) && Math.random() < .06) { const cand = Object.keys(FACS).filter((f) => !facAlive(f) && FACS[f].cls.some((id) => save.won.includes(id)))
      .filter((f) => { const ids = FACS[f].cls.filter((id) => save.won.includes(id)); return ids.reduce((a, id) => a + loyalOf(id), 0) / ids.length < 45; });
    if (cand.length) { const f = pick(cand), [school, col] = pick(RIVALS.schools); save.sell = { f, school, col, style: pick(RIVALS.styles), k: pick(['pitch', 'gym', 'bike', 'canteen', 'back']), d: save.day };
      t += facNews(`⚠ ${FACS[f].name} BÁN TRƯỜNG: bắt tay ${school}, chiếm khu ${ZONES[save.sell.k][0]}! Gọi các hội còn trung thành dẹp phản trong 4 ngày, không thì mất cả hội.`); } }
  return t;
}
function scaleSpots(L) {
  const H = save.homeRaid; if (H && H.d === save.day && facAlive(H.f)) { const D = HUB.doors.find((d) => d.cls.home); if (D) { const x = D.pos.x + D.out.x * (D.up ? 4 : 2.5), z = D.pos.z + D.out.z * (D.up ? 4 : 2.5);
    L.push({ x, z, c: 0xff3a2a, t: `[J] 🏠 ${FACS[H.f].short} đang đánh lớp nhà ${HOME.id} – về giữ cùng thân tín`, fn: () => startHubFight('homedef', facLeader(H.f), new V3(x, 0, z)) }); } }
  const C = save.cap; if (C && !sneak && facAlive(C.f)) { const B = BASES[C.f]; L.push({ x: B.e[0], z: B.e[1], c: 0x3affd0, t: `[J] 🕶 Lẻn vào ${B.n} cứu ${HEROES[C.id].name} (đi một mình)`, fn: () => sneakStart('rescue', { f: C.f, id: C.id }) }); }
  const T = save.tailOff; if (T && T.d === save.day && !sneak && facAlive(T.f)) L.push({ x: TAIL_PATH[0][0] - 3, z: TAIL_PATH[0][1] + 2, c: 0x3affd0, t: `[J] 👣 Bám đuôi ${facLeader(T.f).boss} (đi một mình)`, fn: () => sneakStart('tail', { f: T.f }) });
  const S = save.sell; if (S) { const Z = ZONES[S.k]; L.push({ x: Z[1] + Z[4] + 1.3, z: Z[2], c: 0xff3a2a, t: `[J] ⚔ DẸP PHẢN: ${FACS[S.f].short} + ${S.school} chiếm ${Z[0]}`, fn: () => startHubFight('sellout', thugCls({ school: S.school, col: S.col, style: S.style }), new V3(Z[1], 0, Z[2])) }); }
  if (sneak && sneak.goal) L.push({ x: sneak.goal[0], z: sneak.goal[1], c: 0x3aff6a, t: '', fn: () => {} });
}
function scaleFight(kind, arg, c, cx, cz) {
  const mk = (C, n, g, z0, lk) => { const mm = STYLE[C.style].mem; for (let i = 0; i < n; i++) new Fighter({ team: 1, x: cx + (i - (n - 1) / 2) * 1.4, z: z0 + rand(-1, 1), st: scaleSt(MEMBER, g), atks: mm.atks, dodge: mm.dodge, block: mm.block, cd: [1, 2], look: lk || memberLook(C) }); };
  if (kind === 'homedef') { thanTin(cx, cz); for (let k = 0; k < 2; k++) { const f = spawnSoldier(5 + k, false); f.pos.set(cx + (k ? 2.5 : -2.5), 0, cz + 3.5); f.makeLabel('Bạn cùng lớp', '#ccc'); }
    mk(c, 7, gradeMul(c.grade), cz - 2.5); spawnLt(c, 0).pos.set(cx, 0, cz - 4); battle.homeF = save.homeRaid && save.homeRaid.f; banner(`Giữ lớp nhà ${HOME.id}!`, 2.2); shake = .3; return; }
  const S = save.sell, F = FACS[S.f], lead = CLASSES.find((x) => x.id === FACS[S.f].cls.filter((id) => save.won.includes(id)).sort().pop()) || c; // dẹp phản: cả phe + các hội còn trung thành
  caPhe(cx, cz, 5); battle.wings = wingList(S.f); battle.wingN = 0; const nw = battle.wings.length; while (battle.wings.length) callWingHub(cx, cz);
  mk(lead, 7 + nw * 2, gradeMul(lead.grade), cz - 2.5, { ...memberLook(lead), accCol: F.col }); mk(c, 5 + nw * 2, gradeMul(11.5), cz - 4.5);
  new Fighter({ team: 1, lt: true, name: `Kẻ cầm đầu ${F.short}`, x: cx, z: cz - 5, st: ltStats(STYLE[lead.style].base, scaleSt(MEMBER, gradeMul(12))), atks: ['b_heavy', 'b_jab'], cd: [.9, 1.5], look: { ...memberLook(lead), scale: 1.15 } });
  battle.sellF = S.f; banner(`⚔ DẸP PHẢN: ${F.name} + ${S.school}!`, 2.4); shake = .5;
}
function callWingHub(cx, cz) { const Wg = battle.wings.shift(), F = FACS[Wg.f], c = Wg.lead, i = battle.wingN++;
  for (let k = 0; k < 4; k++) new Fighter({ team: 0, sold: true, st: soldierStats(), atks: ['b_jab', 'b_kick'], cd: [1.2, 2.1], slot: 60 + i * 5 + k, face: Math.PI, x: cx + (i ? 4 : -4) + (k - 1.5) * 1.1, z: cz + 3.5, look: { ...memberLook(c), accCol: F.col } }); }
function scaleEnd(k, win, fd, up) {
  if (k === 'sneak') { const S = battle.snk; if (!win) { if (S && S.k === 'rescue') save.cap.d = Math.min(save.cap.d, save.day - 2);
      return ['BỊ TÓM…', S && S.k === 'rescue' ? 'Phong bị đuổi ra. Người bị bắt sắp bị thả về – nhưng mất mặt.' : 'Phong bị lôi ra đánh hội đồng rồi tống cổ ra ngoài.', fd - 8]; }
    up('phong', 35); return ['THOÁT ĐƯỢC!', 'Bị lộ nhưng Phong một mình đánh bật cả đám. ' + sneakReward(S), fd + 10]; }
  if (k === 'homedef') { save.homeRaid = null; const f = battle.homeF;
    if (!win) return ['MẤT LỚP NHÀ MỘT HÔM…', `${f ? FACS[f].name : 'Bọn chúng'} phá tan lớp. Tùng: "Mai đòi lại."`, fd - 8];
    if (f) addRel(f, -5); for (const id of ['tung', 'khoa']) if (HEROES[id]) up(id, 30); up('phong', 30);
    return ['GIỮ ĐƯỢC LỚP NHÀ!', `Thân tín lớp ${HOME.id} đứng cùng Phong đẩy lùi ${f ? FACS[f].name : 'bọn chúng'}. +30 kinh nghiệm cho Phong, Tùng, Khoa.`, fd + 10]; }
  const S = save.sell, f = battle.sellF, ids = f ? FACS[f].cls.filter((id) => save.won.includes(id)) : [];
  if (!win) { for (const id of ids) addLoyal(id, -10); return ['CHƯA DẸP ĐƯỢC PHẢN…', `${f ? FACS[f].name : ''} và bọn ${S ? S.school : 'trường ngoài'} vẫn giữ khu. Còn ít ngày nữa là mất cả hội.`, fd - 8]; }
  save.sell = null; for (const id of ids) addLoyal(id, 40); up('phong', 80);
  return ['DẸP XONG PHẢN!', `Liên minh các hội trung thành cùng Phong đuổi ${S ? S.school : 'trường ngoài'} khỏi trường. ${f ? FACS[f].name : ''} cúi đầu xin theo lại – tình thân ↑ mạnh. +80 kinh nghiệm.`, fd + 25];
}
// --- nhiệm vụ lén lút (chỉ Phong): đột nhập, cứu người, bám đuôi ---
let sneak = null;
function sneakStart(k, o) {
  if (!save.solo) toggleSolo(true, true);
  const B = BASES[o.f], L = facLeader(o.f) || CLASSES.find((c) => c.id === FACS[o.f].cls[2]), S = sneak = { k, ...o, meter: 0, guards: [], last: performance.now(), lead: null };
  if (k !== 'tail') { S.goal = B.g;
    for (const [x, z, a] of B.gs) { const g = new Fighter({ team: 2, st: MEMBER, x, z, face: a, look: memberLook(L) }); g.sg = { a, sw: rand(.5, .9), ph: rand(0, 6) }; S.guards.push(g); }
    if (k === 'rescue') { const h = S.host = new Fighter({ team: 2, st: MEMBER, x: B.g[0], z: B.g[1], face: 0, look: heroOpts(o.id).look }); h.makeLabel(`${HEROES[o.id].name} (bị trói)`, '#3affd0'); }
    banner(`🕶 Lẻn tới vòng xanh ở ${B.n}. Đừng đứng trước mặt lính gác (anh em đứng chờ ngoài).`, 3.2); }
  else { const [x, z] = TAIL_PATH[0]; S.lead = new Fighter({ team: 2, st: MEMBER, x, z, face: 0, look: bossLook(L) }); S.lead.makeLabel(L.boss, '#ff7a5a'); S.i = 1; S.lookT = rand(4, 6); S.back = 0;
    banner(`👣 Bám theo ${L.boss}: giữ cách 4–12 m, nó quay lại thì đừng để nó nhìn thấy.`, 3.2); }
}
function sneakEnd(clear = true) { const S = sneak; sneak = null; if (!S || !clear) return; for (const f of [...S.guards, S.host, S.lead]) if (f && fighters.includes(f)) { f.remove(); fighters.splice(fighters.indexOf(f), 1); } }
function sneakStep(P, pr) {
  const S = sneak; if (!S || mode !== 'hub') return false;
  const now = performance.now(), dt = Math.min(.1, (now - S.last) / 1000); S.last = now; S.t = (S.t || 0) + dt;
  const view = (g, R, A) => { const dx = P.x - g.pos.x, dz = P.z - g.pos.z, d = Math.hypot(dx, dz); if (d > R) return 0; if (d < 1.7) return 9;
    const df = Math.abs(Math.atan2(Math.sin(Math.atan2(dx, dz) - g.face), Math.cos(Math.atan2(dx, dz) - g.face))); return df < A ? 1.5 - d / R : 0; };
  let seen = 0;
  for (const g of S.guards) { g.face = g.sg.a + Math.sin(S.t * g.sg.sw + g.sg.ph) * 1.1; seen += view(g, 6.5, .8); }
  if (S.lead) { const L = S.lead, tg = TAIL_PATH[S.i];
    if (S.back > 0) { S.back -= dt; L.face = Math.atan2(P.x - L.pos.x, P.z - L.pos.z) * .3 + (L.face) * .7; seen += view(L, 10, .9); if (S.back <= 0) S.lookT = rand(4, 6.5); }
    else { const dx = tg[0] - L.pos.x, dz = tg[1] - L.pos.z, d = Math.hypot(dx, dz); L.face = Math.atan2(dx, dz); L.pos.x += dx / d * Math.min(d, 2.1 * dt); L.pos.z += dz / d * Math.min(d, 2.1 * dt); if (L.state !== 'walk') L.set('walk');
      if (d < .3 && ++S.i >= TAIL_PATH.length) { sneakEnd(); persist(); talk([['nar', `${L.name || 'Thủ lĩnh'} dừng ở góc sân gọi điện: "…tuần này để yên cho thằng Phong, đợi lệnh Long."`], ['nar', sneakReward(S)]]); return true; }
      if ((S.lookT -= dt) <= 0) { S.back = 1.6; L.set('idle'); L.say('…Ai đấy?', true); } if (Math.hypot(P.x - L.pos.x, P.z - L.pos.z) < 2.3) seen = 9; }
    if (Math.hypot(P.x - L.pos.x, P.z - L.pos.z) > 15) { sneakEnd(); banner('👣 Mất dấu rồi…', 2); return false; } }
  S.meter = clamp(S.meter + (seen ? seen * dt * 1.1 : -dt * .3), 0, 1);
  if (S.meter >= 1) { const L = facLeader(S.f) || CLASSES[0], at = P.clone(); sneakEnd(); banner('❗ BỊ LỘ!', 1.4); startHubFight('sneak', { ...L, sk: S.k, sf: S.f, sid: S.id }, at); return true; }
  if (S.goal && Math.hypot(P.x - S.goal[0], P.z - S.goal[1]) < 1.6) { sneakEnd(); persist(); talk([['nar', S.k === 'rescue' ? 'Phong cắt dây trói, hai người lẻn ra bằng lối sau.' : 'Phong lục được xấp giấy ghi chép của hội…'], ['nar', sneakReward(S)]]); return true; }
  pr.textContent = `🕶 ${{ infil: 'Đột nhập', rescue: 'Cứu người', tail: 'Bám đuôi' }[S.k]} · bị để ý ${'▮'.repeat(Math.round(S.meter * 10))}${'▯'.repeat(10 - Math.round(S.meter * 10))}`; pr.classList.toggle('lock', S.meter > .5); show('prompt', true);
  return true;
}
function sneakReward(S) {
  if (!S) return ''; const f = S.f || S.sf, k = S.k || S.sk, L = facLeader(f);
  if (k === 'rescue') { const id = S.id || S.sid; save.cap = null; if (HEROES[id]) { addBond(id, false); addLoyal(id, 10); } return `${HEROES[id] ? HEROES[id].name : 'Người bị bắt'} được cứu! Tình thân ↑.` + fameChange(10); }
  if (k === 'tail') { save.tailOff = null; if (save.hit && save.hit.f === f) save.hit = null; save.tailImm = { f, d: save.day + 3 }; if (L) save.weak[L.id] = 1;
    return `Biết bài của ${FACS[f].name}: 3 ngày tới chúng không phục kích được Phong, trận chính ở ${L ? L.id : 'hội'} bớt 30% đàn em.`; }
  let t = ` Lấy được giấy tờ của ${FACS[f].name}.`;
  if (f === 'tren' && !BC().ear) { BC().ear = 1; t += ` 📜 Sổ ghi tiền Khánh trả người ngoài (bằng chứng Thượng Lưu ${bcN()}/3).`; }
  else if (f === 'quay' && !LG().hit) { LG().hit = 1; t += ` Sổ chia tiền "phí bảo kê" – Thịnh ăn chặn phần Hùng (ly gián ${lgN()}/3).`; }
  else { const cs = facCls(f).filter((c) => !save.weak[c.id]); if (cs.length) { const c = pick(cs); save.weak[c.id] = 1; t += ` Lộ bài tập của ${c.boss}: trận chính ở ${c.id} bớt 30% đàn em.`; } }
  return t + fameChange(5);
}
function sneakFight(c, cx, cz) { // bị lộ: một mình đánh ra
  battle.snk = { k: c.sk, f: c.sf, id: c.sid }; const m = STYLE[c.style].mem, n = c.sk === 'tail' ? 2 : 4;
  for (let i = 0; i < n; i++) new Fighter({ team: 1, x: cx + (i - (n - 1) / 2) * 1.6, z: cz - 2.5 + rand(-1, 1), st: scaleSt(MEMBER, gradeMul(c.grade)), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
  if (c.sk === 'tail') spawnBoss(c, cx, cz - 3.5); else spawnLt(c, 0).pos.set(cx, 0, cz - 3.5);
  banner('BỊ LỘ – một mình đánh ra!', 2); shake = .4;
}
// ===== ĐƯỜNG THU PHỤC RIÊNG TỪNG HỘI (đợt 2) =====
const SOFT_K = ['loidai', 'lgfight', 'coup', 'hire', 'brawl', 'npress', 'heist', 'sat', 'sneak', 'homedef', 'sellout'], LOIDAI_AT = new V3(-48, 0, -15);
let ldRun = null; // lôi đài đang diễn ra: { ids, r, hpf, next }
const LG = () => save.lg || (save.lg = {}), BC = () => save.bc || (save.bc = {});
const lgN = () => ['talk', 'hit', 'gift'].filter((k) => LG()[k]).length, bcN = () => ['ear', 'hire', 'talk'].filter((k) => BC()[k]).length;
function joinHoi(f, loyal, how) { let t = ''; for (const c of facCls(f).filter((x) => !isWon(x)).sort((a, b) => a.grade - b.grade)) { t += joinClass(c, loyal, how); how = ''; } return t; }
function softPath(c, items) { // menu thu phục mềm cho thành viên của một hội
  const f = facOf(c.id), id = c.id, ok = (t, fn) => items.push([t, fn]);
  if (save.sneakDay !== save.day && !closedNow()) ok(`🕶 ĐỘT NHẬP ${BASES[f].n.toUpperCase()} (một mình)`, () => { save.sneakDay = save.day; persist(); sneakStart('infil', { f }); });
  if (f === 'vo') {
    const ids = facCls('vo').filter((x) => !isWon(x)).sort((a, b) => a.grade - b.grade).map((x) => x.id), cd = (save.ldCool || 0) - save.day;
    if (cd > 0) return ` Hội Võ chỉ phục kẻ thắng LÔI ĐÀI. Phong vừa thua – ${cd} ngày nữa mới được thách lại.`;
    ok(`🥋 THÁCH LÔI ĐÀI HỘI VÕ (${ids.length} vòng liền)`, () => talk([['b', `Muốn Hội Võ theo thì lên lôi đài nhà thể chất. Đánh tay đôi ${ids.map((x) => CLASSES.find((k) => k.id === x).boss).join(' → ')}, liền một mạch. Giữa vòng chỉ được thở chút thôi.`], ['phong', 'Lên đài.']],
      () => { ldRun = { ids, r: 0, hpf: 1, next: 0 }; startHubFight('loidai', CLASSES.find((x) => x.id === ids[0]), LOIDAI_AT); }, c));
    return ' Hội Võ trọng võ: thắng LÔI ĐÀI tay đôi liền các vòng (giữa vòng hồi 30% máu) thì cả hội theo. Thua phải chờ 3 ngày.';
  }
  if (f === 'quay') {
    const L = LG(), H = CLASSES.find((x) => x.id === '11A'), T = facLeader('quay'), n = lgN();
    if (!H || isWon(H)) return ' Băng Quậy chỉ còn cách đánh vào lớp.';
    let tx = ` Ly gián Băng Quậy (${n}/3): nói chuyện riêng với Hùng ${L.talk ? '✓' : '✗'} · làm lộ phi vụ bẩn của ${T.boss} ${L.hit ? '✓' : '✗'} · tặng quà cho Hùng ${L.gift ? '✓' : '✗'}.`;
    if (id !== '11A') return tx + ' Tìm Hùng "Sẹo" (11A) ở nhà xe hoặc hẻm.';
    if (!L.talk) ok('🗣 NÓI CHUYỆN RIÊNG VỚI HÙNG', () => talk([['phong', `Anh làm hết việc nặng, ${T.boss} ngồi hưởng. Anh không thấy lạ à?`], ['b', '…Mày nói gì thì nói nhỏ thôi. Thằng Cáo có tai ở khắp nơi.'], ['b', 'Nó bảo tiền phí "bảo kê" nhà xe chia đều. Tao chưa thấy đồng nào.']], () => { L.talk = 1; persist(); banner(`Hùng bắt đầu nghi ${T.boss} (${lgN()}/3)`, 2.2); }, c));
    else if (!L.hit) ok(`🕵 LÀM LỘ PHI VỤ CỦA ${T.boss.toUpperCase()} (đánh phục kích ở hẻm)`, () => talk([['b', `Tối nay đàn em ${T.boss} chặn hẻm sau thu "phí" của học sinh rồi đổ cho tao. Mày bắt quả tang được thì tao tin.`], ['phong', 'Tao ra hẻm.']], () => startHubFight('lgfight', T, new V3(31, 0, 2)), c));
    if (!L.gift) { const k = ['bread', 'milk'].find((x) => save.items[x] > 0);
      ok(k ? `🎁 TẶNG ${k === 'milk' ? 'TRÀ SỮA' : 'BÁNH MÌ'} CHO HÙNG` : '🔒 TẶNG QUÀ (cần bánh mì hoặc trà sữa)', k ? () => { save.items[k]--; L.gift = 1; persist(); talk([['b', 'Hừ… Cáo chưa bao giờ mua cho tao cái gì.']], () => banner(`Hùng thân với Phong hơn (${lgN()}/3)`, 2), c); } : () => banner('Lấy đồ ăn ở căng tin hoặc chiến lợi phẩm.', 2)); }
    if (n >= 3) ok(T.id === '11A' ? '✊ HÙNG ĐƯA BĂNG QUẬY VỀ PHE' : `✊ ĐẢO CHÍNH ${T.boss.toUpperCase()} CÙNG HÙNG`, () => T.id === '11A' ? (persist(), banner(joinHoi('quay', 35, 'Hùng dẫn cả băng sang!').trim(), 3.5), rebuildHub())
      : talk([['b', `Được. Tao với mày ra nhà xe hỏi tội ${T.boss}. Đàn em nó đứa nào theo tao thì theo.`], ['phong', 'Đi.']], () => startHubFight('coup', T, new V3(48.5, 0, -2)), c));
    return tx;
  }
  const B = BC(), K = facLeader('tren'), n = bcN();
  let tx = ` Bằng chứng ép ${K.boss} (${n}/3): nghe lén phòng hội đồng ${B.ear ? '✓' : '✗'} · bắt quả tang côn đồ Khánh thuê ${B.hire ? '✓' : '✗'} · Minh (10A) hoặc Cường (11C) khai ${B.talk ? '✓' : '✗'}.`;
  if (!B.hire) ok('🕵 BẮT QUẢ TANG CÔN ĐỒ KHÁNH THUÊ (cổng sau)', () => { const [school, col] = pick(RIVALS.schools);
    talk([['nar', `Có tin bọn ${school} được ${K.boss} thuê, chiều nay ngồi chờ ở cổng sau.`], ['phong', 'Đến xem ai trả tiền cho chúng.']], () => startHubFight('hire', thugCls({ school, col, style: pick(RIVALS.styles) }), new V3(48.5, 0, -6)), c); });
  if (n >= 3) ok(`📜 ÉP ${K.boss.toUpperCase()} KÝ GIAO KÈO`, () => talk([['phong', 'Phòng hội đồng biết, bọn trường ngoài khai, người của mày cũng khai. Ký đi.'], ['b', '…Được. Thượng Lưu theo mày. Nhưng có điều kiện – nhiều điều kiện.']], () => { save.tlDeal = 1; const t = joinHoi('tren', 40, 'Khánh ký giao kèo!'); persist(); rebuildHub(); banner(t.trim(), 3.5); }, c));
  return tx;
}
function softFight(kind, c, cx, cz, team) {
  if (kind === 'loidai') { const R = ldRun; spawnBoss(c, cx, cz - 3); if (R.r) player.hp = Math.max(1, Math.round(player.maxHp * R.hpf));
    banner(`🥋 LÔI ĐÀI vòng ${R.r + 1}/${R.ids.length}: ${c.boss}!`, 2.2); shake = .3; return; }
  if (kind === 'sat' || kind === 'loidai') hubReturn.pos.set(LOIDAI_AT.x, 0, LOIDAI_AT.z + 5.5); // đấu xong đứng ngoài khu nhà thể chất, không bị chặn
  if (kind === 'sat') { spawnBoss(c, cx, cz - 3); banner(`🥋 LÔI ĐÀI THỨ 7: ${c.boss} giữ đài!`, 2.2); return; }
  const m = STYLE[c.style].mem, mk = (C, n, g, z0) => { const mm = STYLE[C.style].mem; for (let i = 0; i < n; i++) new Fighter({ team: 1, x: cx + (i - (n - 1) / 2) * 1.5, z: z0 + rand(-1, 1), st: scaleSt(MEMBER, g), atks: mm.atks, dodge: mm.dodge, block: mm.block, cd: [1, 2], look: memberLook(C) }); };
  if (kind === 'brawl') { const Bw = save.brawl || { a: 'vo', b: 'quay', k: 'pitch' }, side = c.side, foeF = side === 'b' ? Bw.a : Bw.b, frF = side === 'b' ? Bw.b : Bw.a, cF = facLeader(foeF), cA = facLeader(frF);
    battle.brawl = { ...Bw, side }; caPhe(cx, cz, 5);
    if (side === 'both') { mk(cF, 7, gradeMul(cF.grade), cz - 3); mk(cA, 7, gradeMul(cA.grade), cz - 1); banner(`⚔ Phong đánh cả ${FACS[Bw.a].short} lẫn ${FACS[Bw.b].short}!`, 2.2); }
    else { mk(cF, 11, gradeMul(cF.grade), cz - 2.5); const am = STYLE[cA.style].mem; for (let i = 0; i < 4; i++) new Fighter({ team: 0, sold: true, slot: 6 + i, x: cx + (i - 1) * 1.6, z: cz + 2, face: Math.PI, st: scaleSt(MEMBER, gradeMul(cA.grade)), atks: am.atks, cd: [1.1, 2], look: memberLook(cA) });
      banner(`Cùng ${FACS[frF].short} đánh ${FACS[foeF].short}!`, 2.2); }
    shake = .4; return; }
  if (kind === 'npress') { const N = save.np, A = facLeader(N.f); team(); mk(A, 5, gradeMul(A.grade), cz - 2.5); if (N.f2 && facAlive(N.f2)) { const B2 = facLeader(N.f2); mk(B2, 3, gradeMul(B2.grade), cz - 4.5); }
    banner(`Đuổi ${FACS[N.f].short}${N.f2 ? ' và ' + FACS[N.f2].short : ''} khỏi ${c.id}!`, 2.2); shake = .3; return; }
  if (kind === 'heist') { team(); mk(c, 5, gradeMul(11), cz - 2.5); banner(`Phi vụ: đánh bọn giữ kho ${c.id}!`, 2); shake = .3; return; }
  if (kind === 'coup') { const ally = new Fighter({ ...heroOpts('11A'), slot: 0, x: cx - 1.5, z: cz + 3.5, face: Math.PI }); ally.say(`${c.boss}! Hôm nay tính sổ!`, true);
    spawnBoss(c, cx, cz - 3.5); for (let i = 0; i < 3; i++) new Fighter({ team: 1, x: cx + (i - 1) * 1.8, z: cz - 2, st: scaleSt(MEMBER, gradeMul(c.grade)), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
    banner(`ĐẢO CHÍNH! Phong + Hùng đánh ${c.boss}`, 2.2); shake = .4; return; }
  team(); const g = gradeMul(kind === 'hire' ? 12 : c.grade), n = kind === 'hire' ? 6 : 5;
  for (let i = 0; i < n; i++) new Fighter({ team: 1, x: cx + (i - (n - 1) / 2) * 1.6, z: cz - 2.5 + rand(-1, 1), st: scaleSt(MEMBER, g), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
  if (kind === 'lgfight') new Fighter({ team: 1, lt: true, name: `Đàn em ${c.boss}`, x: cx, z: cz - 3.5, st: ltStats(STYLE[c.style].base, scaleSt(MEMBER, g)), atks: ['b_heavy', 'b_jab'], cd: [.9, 1.5], look: { ...memberLook(c), scale: 1.1 } });
  banner(kind === 'hire' ? `Côn đồ ${c.id} do Khánh thuê!` : `Bắt quả tang đàn em ${c.boss}!`, 2); shake = .3;
}
function softEnd(win, fd, up) {
  const k = battle.hub, c = battle.cls;
  if (['sneak', 'homedef', 'sellout'].includes(k)) return scaleEnd(k, win, fd, up);
  if (k === 'sat') { if (!win) return ['THUA LÔI ĐÀI THỨ 7', `${c.boss} giữ đài. Tuần sau quay lại.`, fd - 3];
    up('phong', 40); let t = `${c.boss} rơi khỏi đài! +40 kinh nghiệm cho Phong.`;
    const vo = !facAlive('vo') ? FACS.vo.cls.filter((id) => save.won.includes(id) && HEROES[id]) : []; for (const id of vo) up(id, 40); if (vo.length) t += ` ${vo.map((id) => HEROES[id].name).join(', ')} tập cùng: +40 kinh nghiệm.`;
    return ['VÔ ĐỊCH THỨ 7!', t, fd + 10]; }
  if (k === 'heist') { if (!win) { addRel('quay', -3); return ['PHI VỤ HỎNG…', 'Bọn giữ kho đông quá, cả đám chạy tán loạn. Băng Quậy càu nhàu.', fd - 5]; }
    const g1 = giveItem('bread'), g2 = giveItem('milk'); if (facAlive('quay')) addRel('quay', 10); else for (const id of FACS.quay.cls) addLoyal(id, 4); if (facAlive('vo')) addRel('vo', -5); up('phong', 25);
    return ['PHI VỤ TRÓT LỌT!', `Ôm về ${[g1, g2].filter(Boolean).join(' và ') || 'chẳng còn chỗ để'}${g1 || g2 ? '' : ' (kho đầy)'}. Băng Quậy khoái Phong ra mặt. Hội Võ khinh trò chơi bẩn (−5). +25 kinh nghiệm.`, fd - 5]; }
  if (k === 'npress') { const N = save.np; save.np = null; if (!N) return ['XONG', '', fd];
    if (!win) { save.fac[c.id] = N.f; return ['MẤT LỚP TRUNG LẬP…', `${c.boss}: "Mày còn không đuổi nổi bọn nó." ${c.id} theo ${FACS[N.f].name}.`, fd - 8]; }
    let t = hoiLose(N.f); if (N.f2) t += hoiLose(N.f2); const R = recOf(c.id); up('phong', 30);
    if (!R.press) { R.press = 1; t = ` ${c.boss} nhớ ơn: tính là xong việc 1 thuyết phục.` + t; } else t = ` ${c.boss} nể Phong.` + t;
    return ['ĐUỔI ĐƯỢC CHÚNG!', `${FACS[N.f].name}${N.f2 ? ' và ' + FACS[N.f2].name : ''} rút khỏi ${PLACE[c.id][0]}.` + t + ' +30 kinh nghiệm.', fd + 10]; }
  if (k === 'brawl') { const Bw = battle.brawl; save.brawl = null; if (!Bw || !facAlive(Bw.a) || !facAlive(Bw.b)) return [win ? 'THẮNG!' : 'THUA…', 'Đám hỗn chiến tan.', fd];
    if (Bw.side === 'both') { if (!win) return ['BỊ CẢ HAI ĐÁNH BẬT…', 'Hai hội tạm bắt tay đuổi Phong rồi lại đánh nhau tiếp.' + facWarEnd(Bw.a, Bw.b), fd - 8];
      save.zones[Bw.k] = 'phong'; addRel(Bw.a, -10); addRel(Bw.b, -10); up('phong', 60); const t = hoiLose(Bw.a) + hoiLose(Bw.b);
      return ['MỘT MÌNH DẸP HAI HỘI!', `Cả ${FACS[Bw.a].name} lẫn ${FACS[Bw.b].name} bỏ chạy. Khu ${ZONES[Bw.k][0]} về tay Phong.` + t + ' +60 kinh nghiệm.', fd + 25]; }
    const fr = Bw.side === 'a' ? Bw.a : Bw.b, fo = Bw.side === 'a' ? Bw.b : Bw.a;
    if (!win) { addRel(fo, -10); return ['THUA HỖN CHIẾN…', `Phong và ${FACS[fr].name} bị đánh bật.` + facWarEnd(Bw.a, Bw.b, Bw.side === 'a' ? 'b' : 'a'), fd - 5]; }
    addRel(fr, 15); addRel(fo, -10); up('phong', 40);
    return ['THẮNG HỖN CHIẾN!', `${FACS[fr].name} nợ Phong một lần (+15), ${FACS[fo].name} ghét Phong (−10).` + facWarEnd(Bw.a, Bw.b, Bw.side) + ' +40 kinh nghiệm.', fd + 10]; }
  if (k === 'loidai') { const R = ldRun;
    if (!win) { ldRun = null; save.ldCool = save.day + 3; return ['THUA LÔI ĐÀI…', `${c.boss}: "Về tập thêm đi." Hội Võ chỉ cho thách lại sau 3 ngày.`, fd - 5]; }
    up('phong', 30);
    if (R.r + 1 < R.ids.length) { R.hpf = Math.min(1, player.hp / player.maxHp + .3); R.r++; R.next = 1; const nx = CLASSES.find((x) => x.id === R.ids[R.r]);
      return [`THẮNG VÒNG ${R.r}/${R.ids.length}!`, `${c.boss} gục trên đài. Thở chút đi – hồi 30% máu (còn ${Math.round(R.hpf * 100)}%). Vòng tiếp: ${nx.boss} (${nx.id}). Bấm để lên đài.`, fd + 5]; }
    ldRun = null; up('phong', 60);
    return ['VÔ ĐỊCH LÔI ĐÀI!', `Cả nhà thể chất đứng dậy vỗ tay. Hội Võ cúi đầu.` + joinHoi('vo', 70, 'Hội Võ giữ lời!') + ' +60 kinh nghiệm cho Phong.', fd + 30]; }
  if (k === 'lgfight') { if (!win) return ['ĐỂ CHÚNG CHẠY MẤT…', `Đàn em ${c.boss} tẩu thoát. Hùng chưa tin hẳn – nói chuyện với Hùng để thử lại.`, fd - 3];
    LG().hit = 1; up('phong', 30); return ['LỘ PHI VỤ BẨN!', `Đàn em khai hết: ${c.boss} thu "phí" rồi đổ cho Hùng. Hùng nghe xong đỏ mặt. Ly gián ${lgN()}/3. +30 kinh nghiệm.`, fd + 10]; }
  if (k === 'hire') { if (!win) return ['CÔN ĐỒ THẮNG…', 'Bọn chúng cười nhạo rồi bỏ đi. Thử lại từ menu của Thượng Lưu.', fd - 5];
    BC().hire = 1; up('phong', 30); return ['BẮT QUẢ TANG!', `Một đứa khai: "Anh Khánh lớp 12A trả bọn em." Bằng chứng Thượng Lưu ${bcN()}/3. +30 kinh nghiệm.`, fd + 10]; }
  if (!win) { LG().hit = 0; return ['ĐẢO CHÍNH THẤT BẠI…', `${c.boss} vẫn giữ băng. Hùng bị nghi – phải làm lộ phi vụ của ${c.boss} lần nữa.`, fd - 10]; }
  up('phong', 60); return ['ĐẢO CHÍNH THÀNH CÔNG!', `${c.boss} mất băng. Hùng đứng ra: "Từ nay theo Phong."` + joinHoi('quay', 35, 'Băng Quậy đổi chủ!') + ' Băng Quậy theo vì hận Thịnh hơn vì nể Phong – trung thành thấp. +60 kinh nghiệm.', fd + 25];
}
function diploFight(kind, arg, c, cx, cz) {
  const team = () => thanTin(cx, cz); // việc vặt / đánh úp: thân tín lớp nhà
  if (kind === 'duel1') { spawnBoss(c, cx, cz - 3); banner(`Tay đôi với ${c.boss}! Thắng là ${c.id} theo phe.`, 2.2); return; }
  if (SOFT_K.includes(kind)) { softFight(kind, c, cx, cz, team); return; }
  if (kind === 'press') {
    team(); const m = STYLE[c.style].mem, g = gradeMul(CLASSES.find((x) => x.id === arg.rec).grade);
    for (let i = 0; i < 6; i++) new Fighter({ team: 1, x: cx + (i - 2.5) * 1.6, z: cz - 2.5 + rand(-1, 1), st: scaleSt(MEMBER, g), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
    banner(`Dẹp bọn ${c.id} ép ${arg.rec}!`, 2); shake = .3; return;
  }
  if (kind === 'aid') {
    const ally = new Fighter({ ...heroOpts(arg.rec), slot: 0, x: cx - 1.5, z: cz + 3.5, face: Math.PI }); ally.say('Đứng sau tao!', true);
    spawnBoss(c, cx, cz - 3.5);
    const m = STYLE[c.style].mem;
    for (let i = 0; i < 3; i++) new Fighter({ team: 1, x: cx + (i - 1) * 1.8, z: cz - 2, st: scaleSt(MEMBER, gradeMul(c.grade)), atks: m.atks, dodge: m.dodge, block: m.block, cd: [1, 2], look: memberLook(c) });
    banner(`Cùng ${HEROES[arg.rec].name} đánh ${c.boss}!`, 2); shake = .3; return;
  }
  team(); // bắt nội gián
  const m = STYLE.long.mem, st = scaleSt(MEMBER, gradeMul(12)), D = CLASSES.find((x) => x.id === arg.rec);
  for (let i = 0; i < 4; i++) new Fighter({ team: 1, x: cx + (i - 1.5) * 1.8, z: cz - 2 + rand(-1, 1), st, atks: m.atks, dodge: .15, block: .15, cd: [1, 2], look: { ...memberLook(LONG)} });
  new Fighter({ team: 1, lt: true, name: `Nội gián (${arg.rec})`, x: cx, z: cz - 3.5, st: ltStats(STYLE.bat.base, st), atks: ['b_heavy', 'b_jab'], cd: [.9, 1.5], look: { ...memberLook(D), scale: 1.1 } });
  banner('Bắt kẻ nội gián!', 2); shake = .4;
}
function diploEnd(win, fd, up) {
  if (SOFT_K.includes(battle.hub)) return softEnd(win, fd, up);
  const k = battle.hub, id = battle.recId, c = CLASSES.find((x) => x.id === id), R = recOf(id);
  if (k === 'duel1') {
    R.duel = 1;
    if (win && canRecruit(c)) { up('phong', 50); fd += 20; return ['THU PHỤC BẰNG TAY ĐÔI!', joinClass(c, 70, `${c.boss} giữ lời.`).trim() + ' +50 kinh nghiệm cho Phong.', fd]; }
    save.power[id] = Math.min(.3, (save.power[id] || 0) + .05);
    return ['THUA TAY ĐÔI…', `${c.boss}: "Về đi." ${id} mạnh thêm 5%. Còn cách đánh vào lớp, thuyết phục hoặc mua chuộc.`, fd - 5];
  }
  if (k === 'press' || k === 'aid') {
    if (!win) return ['CHƯA XONG VIỆC…', `${c.boss} lắc đầu. Nói chuyện lại với ${c.boss} để thử lần nữa.`, fd - 3];
    R[k] = 1; up('phong', 25); addBond(id, false);
    const n = (R.press ? 1 : 0) + (R.aid ? 1 : 0), need = PERSUADE_FAME[c.grade];
    return ['XONG VIỆC!', `${c.boss} gật đầu: "Mày được đấy." Thuyết phục ${n}/2 việc.` + (n === 2 ? (save.fame + fd >= need ? ` Gặp ${c.boss} chọn THUYẾT PHỤC CẢ LỚP.` : ` Cần ${need} danh tiếng để thuyết phục cả lớp.`) : '') + ' +25 kinh nghiệm.', fd + 5];
  }
  // bắt nội gián
  save.mole = null; save.moleDone = 1;
  if (win) { addLoyal(id, 10); up('phong', 40); return ['BẮT ĐƯỢC NỘI GIÁN!', `Kẻ nội gián ở ${id} bị lôi ra trước cả phe. ${id} xấu hổ, thề theo Phong tới cùng (tình thân ↑). Long mất tai mắt. +40 kinh nghiệm.`, fd + 20]; }
  addLoyal(id, -10); return ['NỘI GIÁN TẨU THOÁT…', `Kẻ nội gián chạy về Hắc Long Hội. ${id} tình thân ↓.`, fd - 5];
}
function diploTick() { // sau mỗi trận lớn: đình chiến, cống nạp, nội gián
  let t = '';
  for (const id in save.truce) if (--save.truce[id] <= 0) { delete save.truce[id]; t += ` Đình chiến với ${id} hết hạn.`; }
  const tr = Object.keys(save.tribute).filter((id) => CLASSES.some((c) => c.id === id && !isWon(c)));
  if (tr.length) { const it = giveItem(); if (it) t += ` ${tr.join(', ')} cống 1 ${it}.`; }
  const M = save.mole, act = CLASSES.filter(active);
  if (M) {
    if (!act.some((c) => c.id === M.cls)) { save.mole = null; return t; }
    if (M.turn) return t;
    if (--M.n <= 0) { M.turn = 1; t += ' 🕵 Hết thời gian! Kẻ nội gián sẽ trở mặt ngay trong trận lớn tới.'; }
    else t += ` 🕵 Nội gián: còn ${M.n} trận, có ${M.clues.length}/3 manh mối.`;
  } else if (!save.moleDone && !isWon(LONG) && act.length >= 4 && Math.random() < .35) {
    const sp = pick(STU_SPOTS);
    save.mole = { cls: pick(act).id, n: 4, clues: [], got: {}, stuDay: -1, px: sp[0] + 1.5, pz: sp[1] - 1.5, tried: [] };
    t += ' 🕵 Tin mật: Long đã cài NỘI GIÁN vào một lớp trong phe! Tìm 3 manh mối trong 4 trận (hỏi học sinh, nói chuyện với tướng, nhặt mảnh giấy trên sân) rồi TỐ GIÁC ở Bản đồ phe.';
  }
  return t;
}
function moleClue(src) { // 3 manh mối: khối, loại trừ, số cuối tên lớp
  const M = save.mole; if (!M || M.got[src]) return null;
  const act = CLASSES.filter((c) => active(c) && c.id !== M.cls), g = M.cls.slice(0, 2);
  let txt;
  if (src === 'stu') txt = `kẻ nội gián là người khối ${g}`;
  else if (src === 'hero') { const ex = [...act.filter((c) => c.id.startsWith(g)), ...act.filter((c) => !c.id.startsWith(g))].slice(0, 2).map((c) => c.id); txt = ex.length ? `không phải ${ex.join(', cũng không phải ')}` : 'chỉ có thể là người trong phe'; }
  else txt = `mảnh giấy ký tên: "…A${M.cls.slice(-1)}"`;
  M.got[src] = 1; M.clues.push(txt); persist();
  if (src === 'paper') { if (moleMesh) { HUB.group.remove(moleMesh); moleMesh = null; } banner(`🕵 Nhặt được mảnh giấy của Hắc Long Hội: ${txt}. (${M.clues.length}/3 manh mối)`, 3.5); }
  return txt;
}
function moleStu(i, cls) {
  const M = save.mole; M.stuDay = save.day;
  if (Math.random() < .5) { persist(); talk([['b', pick(['Em không biết gì đâu anh…', 'Hôm nay em chưa thấy gì lạ. Mai anh hỏi lại nhé.'])]], null, cls); return; }
  const g = M.cls.slice(0, 2); moleClue('stu');
  talk([['b', `Hôm qua em thấy một anh khối ${g} lén lên cầu thang sân thượng, nói chuyện với người áo đen của Hắc Long Hội.`], ['phong', `Khối ${g}… (${M.clues.length}/3 manh mối)`]], null, cls);
}
function moleHero(id, c, who) {
  const M = save.mole; if (!M || M.got.hero || id === M.cls || Math.random() < .5) return false;
  const txt = moleClue('hero');
  talk([[who, `Phong, tao nghe phong thanh có đứa trong phe mình đi đêm với Long. Tao để ý mấy hôm rồi… ${txt}.`], ['phong', `Cảm ơn. (${M.clues.length}/3 manh mối)`]], null, c);
  return true;
}
function accuseMenu() {
  const M = save.mole; if (!M) return;
  closeBoard(); const act = CLASSES.filter(active).filter((c) => !M.tried.includes(c.id));
  menuOpen('TỐ GIÁC NỘI GIÁN', `Manh mối (${M.clues.length}/3): ${M.clues.join(' · ') || 'chưa có'}. Còn ${M.turn ? '0 trận – sắp trở mặt!' : M.n + ' trận'}. Tố sai: lớp bị nghi oan tình thân ↓.`,
    [...act.map((c) => [`${c.id} · ${c.boss}`, () => {
      if (c.id === M.cls) talk([['phong', `Phó tướng ${c.id}. Tao biết mày đi đêm với Long.`], ['b', 'Ch… chết tiệt! Anh em, xử nó!']], () => startHubFight('mole', { rec: c.id }, player.pos), c);
      else { M.tried.push(c.id); addLoyal(c.id, -20); persist(); talk([['b', `Mày nghi ${c.id}?! Anh em tao theo mày bao lâu nay…`]], null, c); }
    }]), ['THÔI', () => {}, true]]);
}
function moleTurn() { // hết hạn: một phần ba lính trở mặt giữa trận
  const M = save.mole; if (!M) return;
  const S = fighters.filter((f) => f.team === 0 && f.sold && !f.dead), n = Math.ceil(S.length / 3);
  for (const f of S.slice(0, n)) { f.team = 1; f.sold = false; popup(f.pos.clone().setY(2.2), 'PHẢN!', 'big'); }
  save.bond[M.cls] = 0; save.mole = null; save.moleDone = 1; persist();
  banner(`🕵 NỘI GIÁN ${M.cls} TRỞ MẶT! ${n} lính quay sang đánh phe mình! tình thân với ${M.cls} về 0 tim.`, 3.5); shake = .4;
}

// ---------- Đợt B1: công trình 3D trên sân, võ đường, trường đổi theo tiến độ, học sinh sinh hoạt ----------
function updateDecor() {
  for (const fl of HUB.hoiFlags || []) { const dn = fl.f === 'hl' ? isWon(LONG) : !facAlive(fl.f); const k = dn ? 'p' : fl.f; if (fl.k !== k) { fl.k = k; fl.m.material.map = dn ? banTex(uniBand(), phName()) : fl.f === 'hl' ? banTex(0x141414, 'HẮC LONG') : banTex(FACS[fl.f].col, FACS[fl.f].short); fl.m.material.needsUpdate = true; } }
  for (const g in GB_FLAG) for (const fl of GB_FLAG[g]) { const on = finalOpen(); if (on && !fl.visible) { fl.material.map = banTex(uniBand(), phName()); fl.material.needsUpdate = true; } fl.visible = on; }
  for (const d of HUB.doors) if (d.ban) {
    if (d.cls.home) { d.ban.visible = d.graf.visible = false; continue; }
    const c = d.cls, L = save.lost[c.id];
    if (L) { const A = CLASSES.find((x) => x.id === L.by); d.ban.material.map = banTex(A ? A.color : L.col, occName(L).replace(/^THPT /, '')); }
    else if (active(c)) d.ban.material.map = banTex(uniBand(), phName());
    else if (facOf(c.id) && !isWon(c)) d.ban.material.map = banTex(FACS[facOf(c.id)].col, FACS[facOf(c.id)].short);
    d.ban.material.needsUpdate = true;
    d.ban.visible = !!L || active(c) || (!!facOf(c.id) && !isWon(c)); d.graf.visible = active(c);
  }
}
function facMenu(k) {
  const B = BUILD[k];
  if (k !== 'dojo' && !save.build[k]) {
    menuOpen(`${B[0].toUpperCase()} · CHƯA DỰNG`, `${B[2]}. Cần ${B[1]} lớp phe mình góp công (đang có ${wonCount()}), làm mất 1 buổi.`,
      [wonCount() >= B[1] ? ['DỰNG (1 buổi)', () => facBuild(k)] : [`🔒 Cần ${B[1]} lớp`, () => {}], ['THÔI', () => {}, true]]);
    return;
  }
  if (k === 'canteen') {
    menuOpen('CĂNG TIN', `Mỗi ngày căng tin phát cho phe 1 bánh mì (Phong dưới 25% máu thì tự ăn, hồi 40%). Đang có: trà sữa ${save.items.milk}/3, bánh mì ${save.items.bread}/3.`, [['THÔI', () => {}, true]]);
  } else if (k === 'clinic') {
    const hs = hurtN(), hl = save.hurtLt.length;
    menuOpen('PHÒNG Y TẾ', hs || hl ? `Đang nằm: ${hs} lính, ${hl} phó tướng. Phong ngồi trông 1 buổi là chữa hết.` : 'Không ai nằm phòng y tế. Người bị thương chỉ nằm 1 ngày thay vì 2.',
      [...(hs || hl ? [['TRÔNG 1 BUỔI · CHỮA HẾT', () => { sqHeal(); save.hurtLt = []; save.inj = {}; useSlot('Cả phe khoẻ lại'); }]] : []), ['THÔI', () => {}, true]]);
  } else if (k === 'library') {
    const rows = CLASSES.filter((c) => !isWon(c)).map((c) => [`${c.id} · ${c.boss}`, `Điểm yếu: ${WEAK[c.id]}. Đầu gấu −10% phòng thủ khi đánh lần đầu.`]);
    listPanel('THƯ VIỆN · KHOA TRA ĐIỂM YẾU', rows.length ? 'Khoa lật sổ ghi chép về các đầu gấu chưa thu phục.' : 'Cả trường đã theo phe — Khoa chuyển sang đọc truyện tranh.', [...rows, ['Long "Hắc Long"', `Điểm yếu: ${WEAK.HL}.`]]);
  } else if (k === 'hall') {
    const rows = CLASSES.filter(isWon).map((c) => [`🏆 ${c.id} · ${c.name}`, `${c.boss} · ${save.lost[c.id] ? 'đang bị chiếm' : loyalTxt(c.id)}`]);
    if (save.final) rows.push(['🏆 Trận chung kết giữa sân', 'Hắc Long Hội tan tác trước cả trường']);
    if (isWon(LONG)) rows.push(['👑 Sân thượng', 'Long "Hắc Long" cúi đầu – cả trường chung một phe']);
    listPanel('PHÒNG TRUYỀN THỐNG', `"${titleOf()}" · Danh tiếng ${save.fame} · Thắng ${save.wins}, thua ${save.losses} · Combo cao nhất ${save.best} · Treo cúp: danh tiếng nhận được +10%.`, rows.length ? rows : [['Tủ cúp còn trống', 'Thu phục lớp đầu tiên để treo cúp.']]);
  } else dojoMenu();
}
function listPanel(title, sub, rows) {
  mode = 'fund'; setHud(null); $('fundH').textContent = title; $('fundSub').textContent = sub;
  const list = $('fundList'); list.innerHTML = '';
  for (const [a, b] of rows) { const el = document.createElement('div'); el.className = 'rk'; const t = document.createElement('div'), nm = document.createElement('b'), sm = document.createElement('small'); nm.textContent = a; sm.textContent = b; t.append(nm, document.createElement('br'), sm); el.appendChild(t); list.appendChild(el); }
  show('fund', true);
}
const DOJO_CLS = { id: 'VÕ ĐƯỜNG', name: 'Võ đường', grade: 10, style: 'fast', boss: 'Hình nộm', color: 0x6a4a2a, hair: 0x111111, tip: '' };
function dojoMenu() {
  const done = save.dojoDay === save.day, at = (() => { const [x, z] = facFront('dojo'); return new V3(x, 0, z + 4); })();
  const info = `Mỗi ngày (giữa 2 trận lớn) tập 1 buổi. Tập đạt 3 buổi → +1 điểm kỹ năng (đã nhận ${save.dojoSP}/5). Đã đạt ${save.dojoWins} buổi.` + (done ? ' Hôm nay đã tập rồi — đánh một trận lớn rồi quay lại.' : '');
  if (done) { menuOpen('VÕ ĐƯỜNG', info, [['ĐÓNG', () => {}, true]]); return; }
  menuOpen('VÕ ĐƯỜNG', info, [['TẬP HÌNH NỘM (20 giây)', () => { save.dojoDay = save.day; persist(); startHubFight('dojo', null, at); }],
    ['ĐẤU TẬP VỚI BẠN TẬP', () => menuOpen('CHỌN BẠN TẬP', 'Thắng: thêm kinh nghiệm cho cả hai và tính 1 buổi đạt.', [...roster().filter((id) => HEROES[id]).map((id) => [`${HEROES[id].name} · cấp ${lvOf(id)}`, () => { save.dojoDay = save.day; persist(); startHubFight('spar', id, at); battle.dojo = 1; }]), ['THÔI', () => {}, true]])],
    ['THÔI', () => {}, true]]);
}
function dojoWin() {
  save.dojoWins++;
  if (save.dojoSP >= 5) return ' Đã nhận đủ 5 điểm kỹ năng từ võ đường.';
  if (save.dojoWins % 3 === 0) { save.dojoSP++; return ' Tập đều 3 buổi: +1 điểm kỹ năng! Vào lớp ' + HOME.id + ' để học.'; }
  return ` Thêm ${3 - save.dojoWins % 3} buổi đạt nữa là được 1 điểm kỹ năng.`;
}
function endDojo(ok) {
  const T = battle.train, xp = ok ? 40 : 15, up = giveXp('phong', xp);
  let t = `${T.pts}/${T.need} điểm. +${xp} kinh nghiệm cho Phong.` + (up ? ` Phong lên cấp ${lvOf('phong')}!` : '');
  if (ok) t += dojoWin(); else t += ' Đánh dồn dập hơn, đá được 2 điểm.';
  persist(); sfx(ok ? 'win' : 'block'); banner(ok ? 'ĐẠT!' : 'HẾT GIỜ!', 1);
  setTimeout(() => { if (mode !== 'battle') return; mode = 'end'; setHud(null); $('end').classList.remove('finale'); $('endTitle').textContent = ok ? 'BUỔI TẬP ĐẠT!' : 'CHƯA ĐẠT…'; $('endText').textContent = t; show('end', true); }, 900);
}
// --- Học sinh sinh hoạt trên sân ---
const lifeG = []; let lifeProps = null;
const lifeLook = () => ({ ...UNI_HL, skin: pick(SKINS), hair: pick(HAIRS), longHair: Math.random() < .4, scale: .9 });
function gossip() {
  const L = [], lf = save.lastFight, n = wonCount();
  if (lf) L.push(lf.win ? `Nghe nói Phong vừa hạ ${lf.who}. Ghê thật!` : `Phong vừa thua ${lf.who} đấy, mất mặt ghê.`);
  if (save.fame < 40) L.push('Thằng mới chuyển về ấy à? Vài hôm là cúi đầu thôi.', 'Ma mới mà dám đi gây sự, liều thật.');
  else if (save.fame < 250) L.push(`Giờ người ta gọi Phong là "${titleOf()}" đấy.`, 'Lớp mình có nên theo phe Phong không nhỉ?');
  else L.push('Phong đi qua kìa, đứng nghiêm!', `"${titleOf()}" đấy — đừng nhìn thẳng.`);
  if (n) L.push(`${phNm(1)} có ${n}/${CLASSES.length} lớp rồi.`);
  if (save.raid) L.push(`${occName(save.raid)} đang đánh ${save.raid.id} kìa!`);
  if (save.ally) L.push(`${save.ally.a} với ${save.ally.b} bắt tay nhau chống Phong đấy.`);
  if (finalOpen() && !isWon(LONG)) L.push(save.final ? 'Long đang chờ trên sân thượng…' : 'Hắc Long Hội kéo xuống giữa sân rồi kìa!');
  if (save.stu.scared.length) L.push('Nghe bảo phe Phong cũng ép tiền học sinh… thất vọng ghê.');
  return pick(L);
}
function lifeProp() {
  const G = HUB.group; lifeProps = {};
  lifeProps.cau = box(.16, .16, .16, 0xff3a3a, 0, -5, 0, G);
  lifeProps.ball = box(.32, .32, .32, 0xf4f4f4, -44, .16, 6, G); lifeProps.shut = box(.12, .12, .12, 0xffffff, -48, -5, -15, G);
  const rg = new THREE.Group(); rg.position.set(-9, .95, -4); G.add(rg); box(3.6, .05, .05, 0xffdf3a, 0, -.8, 0, rg); lifeProps.rope = rg;
  const cb = pixTex(8, 8, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#c33' : '#eee'; g.fillRect(i, j, 1, 1); } });
  const m = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .6), lam({ map: cb })); m.position.set(4, .68, -6); G.add(m);
  box(1.6, .9, .9, 0x2d8a4a, -2.5, .75, 23.6, G); box(1.9, .08, 1.2, 0xffdf3a, -2.5, 1.95, 23.6, G); for (const s of [-1, 1]) box(.06, 1.1, .06, 0x555555, -2.5 + s * .85, 1.4, 23.6, G);
}
function spawnLife() {
  if (!lifeProps) lifeProp();
  lifeG.length = 0; if (closedNow()) return;
  const mk = (x, z, face, free) => { const f = new Fighter({ team: 2, st: MEMBER, x, z, face, look: lifeLook() }); f.life = true; f.free = !!free; return f; };
  const fc = (x, z, cx, cz) => Math.atan2(cx - x, cz - z);
  { const cx = 7, cz = 3; lifeG.push({ kind: 'cau', cx, cz, M: [0, 1, 2].map((i) => { const a = i / 3 * Math.PI * 2, x = cx + Math.cos(a) * 1.8, z = cz + Math.sin(a) * 1.8; return mk(x, z, fc(x, z, cx, cz)); }), i: 0, t: 0 }); }
  lifeG.push({ kind: 'day', cx: -9, cz: -4, M: [mk(-10.9, -4, Math.PI / 2), mk(-7.1, -4, -Math.PI / 2), mk(-9, -4, 0)], t: 0 });
  lifeG.push({ kind: 'co', cx: 4, cz: -6, M: [mk(4, -6.9, 0), mk(4, -5.1, Math.PI), mk(5.4, -6.8, -.6), mk(2.7, -5.3, 2.4)], t: rand(2, 5) });
  lifeG.push({ kind: 'rong', cx: -2.5, cz: 22.8, M: [mk(-2.5, 24.4, Math.PI, 1), mk(-3.2, 22.6, 0, 1), mk(-1.7, 22.7, 0, 1)], t: rand(3, 6) });
  lifeG.push({ kind: 'hang', cx: 42.05, cz: -40, M: [0, 1, 2, 3].map((i) => mk(42.05, -41.1 + i * .9, Math.PI)), t: 5 }); // xếp hàng mua ở quầy căng tin
  lifeG.push({ kind: 'gau', cx: 6.9, cz: 9.6, M: [mk(6.3, 9.6, 2.2), mk(7.4, 10.2, -2.4), mk(7, 9, -.4)] });
  // khu thể thao: đá bóng, cầu lông, chạy bộ, cổ vũ trên khán đài
  lifeG.push({ kind: 'bong', cx: -44, cz: 6, M: [[-50, 3], [-48, 9], [-46, 6], [-40, 4], [-38, 8], [-42, 6.5]].map(([x, z], i) => { const f = mk(x, z, i < 3 ? Math.PI / 2 : -Math.PI / 2, 1); f.look2 = i < 3; return f; }), i: 0, j: 1, t: 0, mv: 2 });
  lifeG.push({ kind: 'long', cx: -48, cz: -15, M: [mk(-51.5, -15, Math.PI / 2, 1), mk(-44.5, -15, -Math.PI / 2, 1)], i: 0, t: 0 });
  lifeG.push({ kind: 'chay', cx: -44, cz: 6, M: [mk(-55.4, -.9, 0, 1), mk(-32.6, 12.9, 0, 1)], k: [0, 2] });
  lifeG.push({ kind: 'covu', cx: -44, cz: 16.5, M: [[-48, 16.5, .8], [-45.5, 17.4, 1.2], [-42, 16.5, .8], [-39.5, 17.4, 1.2]].map(([x, z, y]) => { const f = mk(x, z, Math.PI, 1); f.seatY = y; return f; }), t: 2 });
  // sân mở rộng: căng tin, bảo vệ cổng sau, góc khuất vườn sau, nhà xe, nhà đa năng
  const chat = (cx, cz, P, lines) => lifeG.push({ kind: 'chat', cx, cz, M: P.map(([x, z, f]) => mk(x, z, f)), lines, t: rand(2, 6) });
  chat(45, -43.4, [[45, -43.4, 0], [48.5, -43.6, 0]], ['Bánh mì nóng đây!', 'Xếp hàng vào các cháu!', 'Mì tôm trứng hết rồi nhé!', 'Đánh nhau thì ra ngoài kia!']);
  chat(42, -38, [[41.2, -38, Math.PI / 2], [42.7, -38, -Math.PI / 2], [47.2, -38, Math.PI / 2]], ['Xôi gà hôm nay ngon ghê.', 'Ăn nhanh còn vào lớp.', 'Bàn này của lớp tao!', 'Cô ơi thêm trà đá!']);
  chat(52.6, 3.6, [[52.6, 3.6, -Math.PI / 2]], ['Cổng sau chỉ mở giờ tan học thôi nhé!', 'Xe ai dựng lệch thế kia?', 'Đừng có trèo rào!', 'Lại đám nào đánh nhau à…']);
  chat(-23, -42.8, [[-23.8, -42.8, Math.PI / 2], [-22.2, -43.2, -Math.PI / 2], [-23, -41.8, Math.PI]], ['Suỵt, giám thị đi qua kìa.', 'Góc này kín, chả ai thấy.', 'Nghe nói thằng Phong ghê lắm.', 'Trốn tiết thể dục thôi.']);
  chat(48.6, 8, [[48, 8, Math.PI / 2], [49.3, 8.4, -Math.PI / 2]], ['Xe tao ai xì lốp rồi!', 'Chiều nay đi đâu không?', 'Mượn mũ bảo hiểm cái.']);
  const E = stageToday();
  if (E) { // ngày lễ: học sinh ngồi kín ghế
    const K = []; for (let i = 0; i < 12; i++) { const r = i / 6 | 0, c = [1, 3, 5, 10, 12, 14][i % 6]; const f = mk(-57.8 + c * 1.04, -40.2 + (r * 2 + 1) * 1.15, Math.PI); f.seatY = .25; K.push(f); }
    lifeG.push({ kind: 'khan', cx: -50, cz: -37, M: K, t: 2, lines: ['Hay quá!', 'Vỗ tay đi!', 'Bao giờ mới hết nhỉ…', 'Lớp mình diễn tiếp kìa!'] });
  } else chat(-50, -40.6, [[-52, -40.6, Math.PI], [-50, -40.6, Math.PI], [-48, -40.6, Math.PI]], ['Một, hai, ba… xoay!', 'Sai nhịp rồi kìa!', 'Tập lại đoạn điệp khúc!', 'Thứ hai này diễn rồi đấy.']);
  for (const L of lifeG) { L.gT = rand(0, 3); L.home = L.M.map((f) => [f.pos.x, f.pos.z, f.face]); }
}
function stepLife(dt) {
  const P = player.pos, now = performance.now() / 1000;
  const TRK = [[-55.4, -.9], [-32.6, -.9], [-32.6, 12.9], [-55.4, 12.9]];
  for (const L of lifeG) {
    const dp = Math.hypot(P.x - L.cx, P.z - L.cz);
    if (L.kind === 'chay') { L.M.forEach((f, i) => { const [x, z] = TRK[L.k[i]]; if (walkTo(f, x, z, dt, 3.2)) L.k[i] = (L.k[i] + 1) % 4; }); continue; }
    if (L.kind === 'bong') { // chuyền bóng: bóng lăn từ người này sang người kia, cả đám chạy chỗ
      L.t += dt; const a = L.M[L.i], b = L.M[L.j], k = Math.min(1, L.t / 1.1), c = lifeProps.ball.position;
      c.set(a.pos.x + (b.pos.x - a.pos.x) * k, .16 + Math.sin(k * Math.PI) * .5, a.pos.z + (b.pos.z - a.pos.z) * k);
      if (L.t >= 1.1) { L.t = 0; L.i = L.j; do L.j = Math.random() * 6 | 0; while (L.j === L.i); if (b.state !== 'attack') b.startAttack('kick'); }
      if ((L.mv -= dt) <= 0) { L.mv = rand(1.5, 3); for (const h of L.home) { h[0] = clamp(h[0] + rand(-2, 2), -54.5, -33.5); h[1] = clamp(h[1] + rand(-2, 2), -.5, 12.5); } }
      L.M.forEach((f, i) => { if (i === L.i && L.t < .2) f.turnToward(b.pos.clone().sub(f.pos), dt, 8); else if (walkTo(f, L.home[i][0], L.home[i][1], dt, 2.2)) f.turnToward(c.clone().sub(f.pos), dt, 4); });
      if (dp < 6 && Math.random() < dt * .15) pick(L.M).say(pick(['Chuyền đi!', 'Sút!', 'Việt vị rồi!', 'Bóng của tao!', 'Vàooo!']));
      continue;
    }
    L.M.forEach((f, i) => { if (f.state === 'walk' || f.pos.distanceTo(new V3(L.home[i][0], 0, L.home[i][1])) > .4) { if (walkTo(f, L.home[i][0], L.home[i][1], dt, 1.6)) f.face = L.home[i][2]; } else f.vel.set(0, 0, 0); });
    if (dp < 3.5) { if ((L.gT -= dt) <= 0) { L.gT = 9; L.sp = pick(L.M); L.sp.say(gossip(), true); } if (L.sp) L.sp.turnToward(P.clone().sub(L.sp.pos), dt, 4); } else L.sp = null;
    if (L.kind === 'cau') { // cầu bay vòng tròn, người nhận đá lại
      L.t += dt; const a = L.M[L.i], b = L.M[(L.i + 1) % 3], k = Math.min(1, L.t / .9), c = lifeProps.cau.position;
      c.set(a.pos.x + (b.pos.x - a.pos.x) * k, .6 + Math.sin(k * Math.PI) * 2.2, a.pos.z + (b.pos.z - a.pos.z) * k);
      if (L.t >= .9) { L.t = 0; L.i = (L.i + 1) % 3; if (b.state !== 'attack') b.startAttack('kick'); }
    } else if (L.kind === 'long') { // cầu lông qua lưới
      L.t += dt; const a = L.M[L.i], b = L.M[1 - L.i], k = Math.min(1, L.t / 1.3), c = lifeProps.shut.position;
      c.set(a.pos.x + (b.pos.x - a.pos.x) * k, 1.6 + Math.sin(k * Math.PI) * 2.6, a.pos.z + (b.pos.z - a.pos.z) * k);
      if (L.t >= 1.3) { L.t = 0; L.i = 1 - L.i; if (b.state !== 'attack') b.startAttack('p1'); }
    } else if (L.kind === 'covu' && (L.t -= dt) <= 0) { L.t = rand(3, 6); pick(L.M).say(pick(['Hắc Long cố lên!', 'Vào đi!!', 'Trọng tài mù à?', 'Ê ê ê ê!', 'Sút đi chứ!'])); }
    else if (L.kind === 'day') lifeProps.rope.rotation.x = now * 7;
    else if (L.lines && (L.t -= dt) <= 0) { L.t = rand(5, 9); if (dp < 12) pick(L.M).say(pick(L.lines)); }
    else if (L.kind === 'co' && (L.t -= dt) <= 0) { L.t = rand(4, 8); pick(L.M).say(pick(['Chiếu tướng!', 'Đi nước đó à?', 'Đi xe đi!', 'Hoà nhé?', 'Khoan, cho đi lại!'])); }
    else if (L.kind === 'rong' && (L.t -= dt) <= 0) { L.t = rand(6, 10); L.M[0].say(pick(['Bánh tráng trộn đây!', 'Kem que mát lạnh!', 'Xoài lắc đây các em ơi!'])); }
    else if (L.kind === 'hang' && (L.t -= dt) <= 0) { // người đầu hàng mua xong, ra cuối hàng
      L.t = rand(4, 7); const f = L.M.shift(); L.M.push(f); f.say(pick(['Hết bánh mì rồi à?', 'Cho một ly trà đá!', 'Ai chen hàng đấy?']));
      L.home = L.M.map((_, i) => [42.05, -41.1 + i * .9, Math.PI]);
    }
  }
}
function lifeAfter() { // người nhảy dây bật lên, người cổ vũ ngồi khán đài nhún nhảy
  const C = lifeG.find((g) => g.kind === 'covu'), t = performance.now() / 1000;
  if (C) C.M.forEach((f, i) => { f.pos.y = f.seatY + Math.max(0, Math.sin(t * 6 + i * 1.3)) * .25; });
  const K = lifeG.find((g) => g.kind === 'khan'); if (K) K.M.forEach((f) => { f.pos.y = f.seatY; });
  const L = lifeG.find((g) => g.kind === 'day'); if (!L) return;
  L.M[2].g.position.y = Math.max(0, Math.sin(performance.now() / 1000 * 7 + 1.6)) * .45;
}
function hubCrowd(B, n = 12) { // học sinh dạt ra ngay ngoài mép chỗ đánh, đứng xem hò hét (chỉ chỗ đi được, không đè vật cản)
  if (W !== HUB || !B) return;
  const C = HUB.colliders, ok = (x, z) => HUB_RECTS.some((r) => x > r.x0 + .3 && x < r.x1 - .3 && z > r.z0 + .3 && z < r.z1 - .3) && !C.some((c) => c.r != null && Math.hypot(c.x - x, c.z - z) < c.r + .45);
  const w = B.x1 - B.x0, h = B.z1 - B.z0, per = 2 * (w + h), pts = [];
  for (const d of [2.6, 3.8]) { const st = per / 30;
    for (let s = rand(0, st); s < per; s += st) {
      const [x, z] = s < w ? [B.x0 + s, B.z0 - d] : s < w + h ? [B.x1 + d, B.z0 + s - w] : s < 2 * w + h ? [B.x1 - (s - w - h), B.z1 + d] : [B.x0 - d, B.z1 - (s - 2 * w - h)];
      if (ok(x, z) && !pts.some((p) => Math.hypot(p[0] - x, p[1] - z) < 1.1)) pts.push([x, z]); } }
  const cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2;
  for (const [x, z] of pts.sort(() => Math.random() - .5).slice(0, n)) {
    const o = new Fighter({ team: 2, st: MEMBER, x, z, face: Math.atan2(cx - x, cz - z), look: Math.random() < .5 ? factionLook() : lifeLook() });
    if (Math.random() < .3) setTimeout(() => { if (fighters.includes(o)) o.say(pick(['Đánh đi!', 'Ối giời ơi!', 'Phong! Phong!', 'Đập nó!', 'Gọi thầy không?']), false); }, rand(800, 4000));
  }
}
function scatterCivs(cx, cz) { // đánh nhau tới đâu, học sinh chạy tới đó
  for (let i = 0; i < 6; i++) {
    const a = rand(0, Math.PI * 2), f = new Fighter({ team: 2, st: MEMBER, x: cx + Math.cos(a) * rand(1.5, 4), z: cz + Math.sin(a) * rand(1.5, 3.5), face: a, look: lifeLook() });
    f.flee = { x: cx + Math.cos(a) * 20, z: cz + Math.sin(a) * 20, t: rand(1.6, 2.4) }; f.free = true;
    if (i < 2) f.say(['Đánh nhau! Chạy!', 'Á á á!', 'Tránh ra!', 'Mẹ ơi!'], true);
  }
}
function stepScatter(dt) {
  for (const f of fighters.slice()) if (f.flee) {
    walkTo(f, f.flee.x, f.flee.z, dt, 6);
    if ((f.flee.t -= dt) <= 0) { f.remove(); fighters.splice(fighters.indexOf(f), 1); }
  }
}

// --- Đợt B2: quán trước cổng, hẻm sau trường, đồng phục phe ---
function wellMenu(w) { // lồng cầu thang: chọn tầng, cả nhóm đi theo
  const cur = player.fl || 0;
  menuOpen('CẦU THANG', `${w[2]}. Đang ở ${['tầng trệt', 'tầng 2', 'tầng 3'][cur]}.`, [...[0, 1, 2].filter((L) => L !== cur).map((L) => [['XUỐNG TẦNG TRỆT', 'TẦNG 2', 'TẦNG 3'][L] + (L === 2 ? ' (thư viện, phòng hội đồng)' : L === 1 ? ` (lớp ${HUB.doors.filter((d) => d.up).map((d) => d.cls.id).join(', ')})` : ''), () => {
    for (const f of fighters) if (f.isPlayer || (f.team === 0 && !f.dead)) { f.fl = L; f.pos.set(w[0] + (f.isPlayer ? 0 : rand(-.8, .8)), L * FLOOR_H, w[1] + (f.isPlayer ? 0 : rand(-.8, .8))); f.vel.set(0, 0, 0); }
    fadeFloors(); banner(['Tầng trệt', 'Tầng 2', 'Tầng 3'][L], 1.2);
  }]), ['THÔI', () => {}, true]]);
}
function councilEar() { // nghe lén thầy cô họp: điểm yếu một lớp, đôi khi lớp đó bị kiểm điểm nên yếu đi
  save.councilDay = save.day;
  const foes = CLASSES.filter((c) => !isWon(c) && classState(c) !== 'soon');
  if (!foes.length) { persist(); talk([['nar', 'Thầy cô đang bàn chuyện thi học kỳ… chẳng có gì về đám đầu gấu nữa. Cả trường đã là của Phong.']]); return; }
  if (facAlive('tren') && !BC().ear) { BC().ear = 1; persist(); const K = facLeader('tren');
    talk([['nar', `Qua khe cửa phòng hội đồng: "Em ${K.boss} lớp ${K.id} lại xin sửa điểm cho mấy đứa trong nhóm… và có phụ huynh báo con bị người lạ chặn đường ở cổng sau."`], ['nar', `📜 Bằng chứng Thượng Lưu ${bcN()}/3: Khánh mua chuộc và thuê người ngoài.`]]); return; }
  const c = pick(foes), hit = Math.random() < .35 && !save.weak[c.id];
  if (hit) save.weak[c.id] = 1; persist();
  talk([['nar', `Qua khe cửa phòng hội đồng: "Lớp ${c.id} dạo này quậy quá, thầy chủ nhiệm phải để mắt tới ${c.boss}."`], ['nar', `Thầy thể dục chen vào: "Thằng đó tôi biết. ${WEAK[c.id]}."`]].concat(hit ? [['nar', `Tuần này ${c.id} bị kiểm điểm cả lớp — đàn em sợ, trận chính ở ${c.id} sẽ bớt 30% quân.`]] : []));
}
function shopMenu(k) {
  const S = save.shop, done = S[k] === save.day, near = save.team.slice(0, 3).filter((id) => HEROES[id]);
  if (k === 'tea') {
    const items = [];
    if (!done) items.push(['NGỒI UỐNG TRÀ ĐÁ', () => {
      S.tea = save.day; for (const id of near) addBond(id, false);
      const tip = teaRumor(); persist();
      talk([['b', tip], ['phong', near.length ? `(${near.map((id) => HEROES[id].name).join(', ')} +1 tim)` : '…']], null, { boss: 'Cô Ba', color: 0x2a8a5a });
    }]);
    items.push(['THÔI', () => {}, true]);
    menuOpen('QUÁN CHÈ CÔ BA', 'Quán quen của học sinh. Ngồi trà đá với anh em (1 lần/ngày): tướng đi cùng +1 tim, nghe cô Ba kể chuyện trường.' + (done ? ' Hôm nay ngồi rồi.' : ''), items);
  } else {
    const items = [];
    if (!done) {
      items.push(['ĐĂNG BÀI LÊN DIỄN ĐÀN TRƯỜNG', () => {
        S.net = save.day; const lf = save.lastFight, good = lf && lf.win, fc = fameChange(good ? 6 : -2); persist();
        banner(good ? `Bài khoe trận thắng ${lf.who} được cả trường thả tim!${fc}` : `Chưa có chiến tích gì, bị chê "nổ".${fc}`, 3);
      }]);
      if (near.length) items.push([`CHƠI GAME ĐỐI KHÁNG VỚI ${HEROES[near[0]].name.toUpperCase()}`, () => {
        S.net = save.day; addBond(near[0]); persist(); }]);
    }
    items.push(['THÔI', () => {}, true]);
    menuOpen('NET 24H', 'Quán net đối diện cổng. Mỗi ngày 1 lần: đăng bài khoe chiến tích (thắng trận gần nhất thì +6 danh tiếng) hoặc chơi game với tướng đi cùng (+1 tim).' + (done ? ' Hôm nay ngồi net rồi.' : ''), items);
  }
}
function teaRumor() {
  const foes = CLASSES.filter((c) => !isWon(c) && classState(c) !== 'soon');
  const M = save.mole; if (M && !M.got.stu) { const g = M.cls.slice(0, 2); moleClue('stu'); return `Cô nghe tụi nhỏ kháo nhau: có đứa khối ${g} trong phe cháu hay lên sân thượng gặp người áo đen đấy.`; }
  const L = [];
  if (foes.length) { const s = foes.reduce((a, c) => strengthMul(c.id) > strengthMul(a.id) ? c : a); L.push(`Dạo này ${s.id} hung lắm (${pctTxt(s.id)}), cháu cẩn thận.`); const w = pick(foes); L.push(`Thằng ${w.boss} hay ngồi đây khoe võ. Cô thấy: ${WEAK[w.id]}.`); }
  if (save.ally) L.push(`${save.ally.a} với ${save.ally.b} ngồi bàn kia bàn chuyện đánh cháu đấy.`);
  L.push('Hẻm sau dãy khối 12 dạo này hay có bọn trường ngoài phục, đi một mình coi chừng.', 'Trường Bến Sông bên kia sông đang để ý cháu đấy.');
  return pick(L);
}
let lootMesh = null, alleyIn = false;
function spawnAlley() {
  if (lootMesh) { if (lootMesh.parent) lootMesh.parent.remove(lootMesh); lootMesh = null; }
  if (save.lootDay === save.day) return;
  lootMesh = new THREE.Mesh(new THREE.BoxGeometry(.45, .35, .45), new THREE.MeshBasicMaterial({ color: 0xffd23a }));
  lootMesh.position.set(rand(29.5, 32.5), .25, pick([-12, -6, 3, 10])); HUB.group.add(lootMesh);
}
const inAlley = (P) => P.x > 28.7 && P.x < 34 && P.z > -29 && P.z < 22.9; // hẻm sau (không tính nhà xe, căng tin)
function stepAlley(dt) {
  const P = player.pos, inA = inAlley(P) && !player.fl;
  if (inA && !alleyIn && mode === 'hub') {
    if (save.alleyDay !== save.day) {
      save.alleyDay = save.day; persist();
      if (hitAny() && !zoneOwn('alley') && Math.random() < (save.solo ? .9 : .35)) { startHubFight('alley', null, P.clone()); alleyIn = true; return; }
    }
    banner(hitAny() ? `Hẻm sau trường – ${FACS[save.hit.f].name} đang ra lệnh phục kích, coi chừng!` : 'Hẻm sau trường – vắng người', 2);
  }
  alleyIn = inA;
  if (lootMesh) {
    lootMesh.rotation.y += dt * 2; lootMesh.position.y = .25 + Math.sin(performance.now() / 220) * .08;
    if (Math.hypot(P.x - lootMesh.position.x, P.z - lootMesh.position.z) < 1.2) {
      save.lootDay = save.day; HUB.group.remove(lootMesh); lootMesh = null;
      const r = Math.random();
      { const k = r < .5 ? 'bread' : 'milk'; if (save.items[k] < 3) save.items[k]++; banner(k === 'bread' ? 'Nhặt được bánh mì còn nguyên gói (+1)' : 'Nhặt được lon nước tăng lực (+1 trà sữa)', 2.2); }
      persist();
    }
  }
}
const UNI_JACKET = [['Đen', 0x1b1b24], ['Đỏ đô', 0x6a1010], ['Xanh lính', 0x2a4a3a], ['Xanh than', 0x1a2a5a], ['Trắng', 0xe0e0e0], ['Nâu da', 0x6b4a2a]];
const UNI_BAND = [['Đỏ', 0xc8141d], ['Vàng', 0xffc81a], ['Trắng', 0xf0f0f0], ['Đen', 0x1a1a1a], ['Xanh lá', 0x3cd65a], ['Hồng', 0xff5aa0]] // không trùng màu 3 phe (xanh dương, cam, tím);
const EMBLEM = { rong: ['Rồng', 0], lua: ['Ngọn lửa', 80], ho: ['Hổ', 180], lau: ['Đầu lâu', 320], sao: ['Vương miện', 500] };
const UNI_COST = { jacket: 30, band: 20, emblem: 40 };
const nameOf = (L, v) => (L.find((x) => x[1] === v) || ['?'])[0];
function uniMenu() {
  const U = save.uni;
  menuOpen('TỦ ĐỒNG PHỤC PHE', `Khăn ${nameOf(UNI_BAND, U.band)} · phù hiệu ${U.emblem ? EMBLEM[U.emblem][0] : 'chưa có'}. Cả trường mặc chung đồng phục, chỉ khác phụ kiện: màu là màu phe, món là của lớp (Phong và lính đeo băng đô; tướng giữ món của lớp mình). Phù hiệu in sau lưng áo khoác; băng rôn, vòng khu trên sân theo màu khăn.`,
    [['🚩 TÊN & MÀU CỜ PHE', () => pheNameBox(false)], ['MÀU PHỤ KIỆN PHE', () => uniPick('band', UNI_BAND.map(([n, v]) => [n, v]))],
      ['PHÙ HIỆU SAU LƯNG', () => uniPick('emblem', Object.entries(EMBLEM).map(([k, [n, f]]) => [save.fame >= f ? n : `🔒 ${n} (danh tiếng ${f})`, k, save.fame < f]))],
      ['XONG', () => {}, true]]);
}
function uniPick(slot, opts) {
  const cost = UNI_COST[slot];
  menuOpen('CHỌN ' + { jacket: 'MÀU ÁO KHOÁC', band: 'MÀU KHĂN', emblem: 'PHÙ HIỆU' }[slot], 'Đổi thoải mái, cả phe mặc theo.',
    [...opts.map(([n, v, lock]) => [save.uni[slot] === v ? `✓ ${n}` : n, () => {
      if (lock) { banner('Chưa đủ danh tiếng để dùng phù hiệu này', 2); uniPick(slot, opts); return; }
      if (save.uni[slot] === v) { uniMenu(); return; }
      save.uni[slot] = v; persist(); enterHome(true); banner('Cả phe thay đồng phục mới!', 2); uniMenu();
    }]), ['QUAY LẠI', () => uniMenu(), true]]);
}

// --- Bản đồ phe ---
// ---------- QUÂN SỐ: tình hình tướng & lính (sức khoẻ, lính, cấp, tình thân, thù oán, mệt) – chữa nhanh 2 lượt/ngày, động viên 1 tướng/ngày ----------
const ARMY_HEAL = 2;
const CHEER = { hurt: ['Nằm đây sốt ruột lắm anh. Mai em ra trận được rồi.', 'Có anh ghé là em đỡ đau hẳn.', 'Vết này nhằm nhò gì, anh yên tâm.'],
  ok: ['Anh cứ giao việc, em lo hết.', 'Hôm nay anh em khí thế lắm.', 'Có anh đi trước, tụi em chẳng sợ ai.', 'Em sẽ không làm anh thất vọng.'] };
function armyDay() { if (save.army && save.army.d === save.day) return save.army; return save.army = { d: save.day, heal: ARMY_HEAL, cheer: null }; }
function openArmy() {
  if (mode !== 'hub') return;
  let el = document.getElementById('army');
  if (!el) { el = document.createElement('div'); el.id = 'army'; document.body.appendChild(el); const st = document.createElement('style');
    st.textContent = '#army{position:fixed;inset:0;z-index:30;background:rgba(8,10,16,.93);color:#eee;font:14px/1.35 system-ui,sans-serif;display:none;flex-direction:column;padding:14px 18px}#army.on{display:flex}#army h2{margin:0;color:#ffdf3a;font-size:22px;letter-spacing:1px}#army .sub{color:#9fe8ff;margin:4px 0 8px;font-size:13px}#army .msg{min-height:20px;color:#ffdf3a;font-weight:700;margin-bottom:6px}#army .list{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:8px;align-content:start}#army .c{background:#1b1f2a;border:2px solid #333a4a;padding:8px 10px}#army .c.bad{border-color:#a83a2a}#army .c.mid{border-color:#a8862a}#army .n{font-weight:900;font-size:15px}#army .n small{color:#aaa;font-weight:600}#army .xp{height:5px;background:#333;margin:3px 0 5px}#army .xp i{display:block;height:100%;background:#3cd65a}#army .l{font-size:12.5px;color:#ccc}#army .acts{margin-top:6px;display:flex;gap:6px;flex-wrap:wrap}#army button{position:static;width:auto;height:auto;border-radius:0;box-shadow:none;font:700 12px system-ui;padding:4px 9px;background:#2a3a5a;color:#fff;border:1px solid #6a8ac8;cursor:pointer}#army button:disabled{opacity:.35;cursor:default}#army .x{position:absolute !important;right:16px;top:12px;font-size:15px;padding:6px 14px;background:#5a2a2a;border-color:#c86a6a}@media (max-height:500px){#army{font-size:12px;padding:8px 10px}#army h2{font-size:16px}#army .list{grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}}';
    document.head.appendChild(st); }
  mode = 'army'; setHud(null); el.classList.add('on'); armyDraw('');
}
function closeArmy() { const el = document.getElementById('army'); if (el) el.classList.remove('on'); if (mode === 'army') { mode = 'hub'; setHud('hub'); } }
function armyDraw(msg) {
  const el = document.getElementById('army'), A = armyDay(), S = sqs(), inj = save.inj || {};
  const ids = ['phong', ...roster().filter((id) => HEROES[id])];
  const solAll = ids.reduce((a, id) => a + (S[id] || []).length, 0), solHurt = ids.reduce((a, id) => a + (S[id] || []).filter((x) => x.h > 0).length, 0);
  const heavy = ids.filter((id) => inj[id] && inj[id].sev === 'heavy').length, light = ids.filter((id) => inj[id] && inj[id].sev === 'light').length;
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  let h = `<button class="x" data-a="close">✕ ĐÓNG (B)</button><h2>QUÂN SỐ · ngày ${save.day}</h2>`;
  h += `<div class="sub">${ids.length - 1} tướng: ${ids.length - 1 - heavy - light} khoẻ, ${light} thương nhẹ, ${heavy} nằm y tế · Lính ${solAll - solHurt}/${solAll} sẵn sàng (${solHurt} nằm y tế) · Phó tướng nằm y tế: ${save.hurtLt.length} · 💊 Chữa nhanh còn <b>${A.heal}/${ARMY_HEAL}</b> lượt hôm nay · 💬 Động viên: ${A.cheer ? `đã gặp ${esc(HEROES[A.cheer].name)}` : 'còn 1 lượt'}</div>`;
  h += `<div class="msg">${esc(msg || '')}</div><div class="list">`;
  for (const id of ids) {
    const H = HEROES[id], me = id === 'phong', L = S[id] || [], hurt = L.filter((x) => x.h > 0), lt = save.hurtLt.filter((e) => e.id === id), I = me ? null : inj[id];
    const st2 = L.filter((x) => sqStar(x) === 2).length, st1 = L.filter((x) => sqStar(x) === 1).length, lv = lvOf(id), xp = xpOf(id), need = xpNeed(lv);
    const gr = (save.grudge || []).filter((g) => g.id === id), f = me ? null : facOf(id), tired = f && save.tired && save.tired[f];
    h += `<div class="c ${I && I.sev === 'heavy' ? 'bad' : I || hurt.length ? 'mid' : ''}"><div class="n">${esc(me ? heroName() : H.name)} <small>${me ? 'thủ lĩnh' : esc(id)} · cấp ${lv}${me ? '' : ' · ' + hearts(id)}</small></div>`;
    h += `<div class="xp"><i style="width:${Math.min(100, xp / need * 100).toFixed(0)}%"></i></div><div class="l">`;
    if (!me) h += (I ? I.sev === 'heavy' ? `🚑 Thương NẶNG – nằm y tế, còn ${I.left} ngày, không ra trận` : `🩹 Thương nhẹ – trận sau −15% máu` : '💪 Khoẻ, ra trận được') + '<br>';
    h += `👥 ${me ? 'Cận vệ' : 'Lính'}: ${L.length - hurt.length}/${L.length} sẵn sàng (tối đa ${sqCap(id)})${st2 || st1 ? ` · ${st2 ? `${st2} lính ★★` : ''}${st2 && st1 ? ', ' : ''}${st1 ? `${st1} lính ★` : ''}` : ''}`;
    if (hurt.length) h += ` · 🩹 ${hurt.length} nằm y tế (lâu nhất ${Math.max(...hurt.map((x) => x.h))} ngày)`;
    if (lt.length) h += ` · ${lt.length} phó tướng nằm y tế`;
    if (!me && CLASSES.some((c) => c.id === id)) h += `<br>🤝 ${loyalTxt(id)}`;
    h += `<br>⭐ Kinh nghiệm ${xp}/${need}`;
    if (gr.length) h += `<br>📕 Thù: ${gr.map((g) => esc(g.name || g.grp)).join(', ')}`;
    if (tired) h += `<br>😮‍💨 Phe ${esc(FACS[f] ? FACS[f].short || FACS[f].name : f)} đang mệt (−8% sức)`;
    h += '</div><div class="acts">';
    if (I) h += `<button data-a="heal" data-id="${id}" ${A.heal ? '' : 'disabled'}>💊 Chữa tướng</button>`;
    if (hurt.length || lt.length) h += `<button data-a="sol" data-id="${id}" ${A.heal ? '' : 'disabled'}>💊 Chữa lính (${hurt.length + lt.length})</button>`;
    if (!me) h += `<button data-a="cheer" data-id="${id}" ${A.cheer ? 'disabled' : ''}>💬 Động viên</button>`;
    h += '</div></div>';
  }
  el.innerHTML = h + '</div>';
  el.onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; armyAct(b.dataset.a, b.dataset.id); };
}
function armyAct(a, id) {
  if (a === 'close') return closeArmy();
  const A = armyDay(), H = HEROES[id]; let m = '';
  if (a === 'heal' && A.heal > 0 && save.inj[id]) { delete save.inj[id]; A.heal--; m = `💊 ${H.name} được băng bó, khoẻ lại – ra trận được ngay.`; }
  else if (a === 'sol' && A.heal > 0) { for (const x of sqs()[id] || []) x.h = 0; const n = save.hurtLt.length; save.hurtLt = save.hurtLt.filter((e) => e.id !== id); A.heal--; m = `💊 Lính ${id === 'phong' ? 'cận vệ' : `của ${H.name}`} khoẻ lại${n > save.hurtLt.length ? ', phó tướng cũng ra viện' : ''}.`; }
  else if (a === 'cheer' && !A.cheer) { A.cheer = id; const hb = addBond(id, false), hurt = save.inj[id]; addLoyal(id, 3);
    m = `💬 ${H.name}: "${pick(hurt ? CHEER.hurt : CHEER.ok)}" (${hb ? '+1 tim' : 'đã đủ 5 tim'})`; }
  persist(); armyDraw(m);
}
// ===== BÁO CÁO NGÀY + VIỆC HÔM NAY (phím L / nút 📌) =====
const REP_CAT = [['⚔', 'Trận & các phe', /^(⚔|📢|🔥|🛡|✓|⚠|🏴|🕊|🚨)/u, '#ff8a6a'], ['👥', 'Quân số', /^(🙋|🩹|🚑|⭐|🎖|💊|🍞|🥖|🧋|💪|🏋|🎓)/u, '#9fffb0'],
  ['🤝', 'Các lớp', /^(📋|⚖|🎉|😞|💬|🎁|😢|🤝)/u, '#ffb0e0'], ['🕵', 'Tin mật', /^🕵/u, '#c9a0ff']];
const REP_HOT = /⚠|🔥|Hết thời gian|mất lớp|chống Phong|đang bị đánh|chiếm/u;
function repStats() {
  const ids = roster().filter((id) => HEROES[id]), S = sqs(), all = ['phong', ...ids].reduce((a, id) => a.concat(S[id] || []), []);
  return { cls: myCls().length, hero: ids.filter(heroFit).length, heroN: ids.length, sol: all.filter((x) => x.h <= 0).length, solN: all.length, food: save.items.milk + save.items.bread, fame: save.fame };
}
function repTasks() { // việc cần xử lý, tính từ tình hình hiện tại; độ gấp 3 = đỏ
  const T = [], go = (id) => { const d = HUB.doors.find((d) => d.cls.id === id); if (d) tryDoor(d); };
  if (save.raid) T.push({ k: 'raid', u: 3, i: '🔥', t: `${save.raid.id} đang bị ${occName(save.raid)} đánh`, s: `Bỏ mặc ${2 - (save.raid.n || 0)} trận lớn nữa là mất lớp`, a: [['⚔ VỀ GIỮ LỚP', () => go(save.raid.id)]] });
  if (save.inv && save.inv.plan && save.inv.plan.day === save.day) T.push({ k: 'inv', u: 3, i: '🚨', t: `${save.inv.plan.school} kéo quân tới cổng trường`, s: 'Giữ trường hôm nay', a: [['🛡 GIỮ TRƯỜNG', () => invMenu()]] });
  for (const id in save.lost) T.push({ k: 'lost' + id, u: 2, i: '⚠', t: `${id} đang bị ${occName(save.lost[id])} chiếm`, s: 'Giành lại để có lại tướng và lính lớp đó', a: [['⚔ GIÀNH LẠI', () => go(id)]] });
  const R = save.creq;
  if (R && CLASSES.find((c) => c.id === R.id)) { const left = 2 - (save.day - R.day), c = CLASSES.find((x) => x.id === R.id), can = creqCan(R.id);
    T.push({ k: 'creq' + R.id + R.day, u: left <= 0 ? 2 : 1, i: '📋', t: `${R.id} nhờ: ${CREQ[R.type][0].toLowerCase()}`, s: left <= 0 ? 'Hạn chót hôm nay – mai lớp sẽ buồn' : `Còn ${left + 1} ngày`,
      a: [['💪 TỰ ĐI', () => creqSelf(c, R, CREQ[R.type][1].replace('{s}', R.s))], ...can.slice(0, 3).map((id) => [`👉 ${HEROES[id].name}`, () => creqGive(R.id, id), 1]), ...(can.length > 3 ? [['… chọn tướng khác', () => creqStart(), 1]] : [])] }); }
  const J = save.creqJob; if (J && J.day === save.day && HEROES[J.by]) T.push({ k: 'job', u: 0, i: '🕒', t: `${HEROES[J.by].name} đang lo việc ${J.id} nhờ`, s: 'Sáng mai báo kết quả', a: [], wait: 1 });
  const D = save.dispute; if (D) { const left = 3 - (save.day - D.day);
    T.push({ k: 'disp' + D.a + D.b + D.day, u: left <= 0 ? 2 : 1, i: '⚖', t: `${D.a} và ${D.b} tranh nhau ${D.what}`, s: left <= 0 ? 'Hạn chót hôm nay' : `Còn ${left + 1} ngày để phân xử`, a: [['⚖ PHÂN XỬ', () => disputeMenu()]] }); }
  const S = save.stu; if (S && S.bully) { const f = stuNpcs.find((f) => f.stu && f.stu.i === S.bully.i);
    T.push({ k: 'bully' + S.bully.i, u: 1, i: '😢', t: `${stuName(S.bully.i)} đang bị bắt nạt ngoài sân`, s: 'Ra tay để học sinh nể phe mình', a: f ? [['👊 ĐUỔI BỌN BẮT NẠT', () => startHubFight('bully', S.bully.i, f.pos.clone())]] : [] }); }
  const H = save.fhelp; if (H && FACS[H.f] && facAlive(H.f)) T.push({ k: 'fh' + H.day, u: 0, i: '🤜', t: `Người của ${FACS[H.f].name} bị ${H.school} chặn đánh`, s: `Giúp để được phe đó nể · còn ${Math.max(1, 2 - (save.day - H.day))} ngày`,
    a: [['🤜 GIÚP', () => startHubFight('favor', { type: 'school', f: H.f, help: 1, school: H.school, col: H.col, style: H.style }, new V3(H.x, 0, H.z))]] });
  const inj = Object.keys(save.inj || {}).filter((id) => HEROES[id]), hs = Object.values(sqs()).flat().filter((x) => x.h > 0).length;
  if (inj.length || hs) T.push({ k: 'inj', u: 0, i: '🩹', t: `${inj.length ? `${inj.length} tướng bị thương` : ''}${inj.length && hs ? ', ' : ''}${hs ? `${hs} lính nằm y tế` : ''}`, s: `Chữa nhanh còn ${armyDay().heal}/${ARMY_HEAL} lượt hôm nay`, a: [['🩺 QUÂN SỐ', () => openArmy()]] });
  if ((save.grudge || []).length) T.push({ k: 'gr', u: 0, i: '📕', t: `Sổ thù: ${save.grudge.length} mối thù chưa trả`, s: 'Tướng ấm ức lâu sẽ giảm tình thân', a: [['📕 MỞ SỔ THÙ', () => grudgeMenu()]] });
  if (save.mole) T.push({ k: 'mole', u: save.mole.turn || save.mole.clues.length >= 3 ? 2 : 1, i: '🕵', t: `Nội gián: ${save.mole.clues.length}/3 manh mối`, s: save.mole.turn ? 'Sắp trở mặt trong trận lớn tới!' : `Còn ${save.mole.n} trận lớn`, a: save.mole.clues.length >= 3 || save.mole.turn ? [['🕵 TỐ GIÁC', () => accuseMenu()]] : [] });
  if (wd() === 6 && myCls().length && save.party !== save.day) T.push({ k: 'party', u: 0, i: '🎉', t: 'Chủ nhật: liên hoan cho các lớp', s: 'Góp trà sữa/bánh mì, mọi lớp tình thân ↑', a: [['🎉 LIÊN HOAN', () => partyMenu()]] });
  return T.sort((a, b) => b.u - a.u);
}
function creqGive(cid, id) {
  save.creqJob = { id: cid, by: id, type: save.creq.type, day: save.day }; save.creq = null; persist();
  banner(`${HEROES[id].name} nhận việc của ${cid} – sáng mai báo kết quả`, 2.4);
}
let repMsg = '';
function openRep(title, txt) { // title/txt: bản tin mới (đầu ngày); bỏ trống = mở lại bản tin hôm nay
  if (mode !== 'hub') return;
  if (txt != null) { const st = repStats(); save.rep = { day: save.day, title, txt, base: save.rep && save.rep.day < save.day ? save.rep.now : (save.rep || {}).base, now: st }; persist(); }
  let el = document.getElementById('rep');
  if (!el) { el = document.createElement('div'); el.id = 'rep'; document.body.appendChild(el); }
  mode = 'rep'; setHud(null); el.classList.add('on'); repDraw();
}
function closeRep() { const el = document.getElementById('rep'); if (el) el.classList.remove('on'); if (mode === 'rep') { mode = 'hub'; setHud('hub'); } }
function repDraw() {
  const el = document.getElementById('rep'), P = save.rep && save.rep.day === save.day ? save.rep : null, st = repStats(), B = P && P.base;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const dl = (k) => { if (!B || B[k] == null) return ''; const d = st[k] - B[k]; return d ? `<em class="${d > 0 ? 'up' : 'dn'}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}</em>` : ''; };
  const chip = (ic, lb, v, k) => `<div class="chip"><span>${ic}</span><b>${v}</b>${dl(k)}<small>${lb}</small></div>`;
  let items = String(P ? P.txt : '').trim().split(/(?<=[.!?)"”])\s+(?=[←-⯿☀-➿\u{1F000}-\u{1FAFF}])/u).map((s) => s.trim()).filter(Boolean);
  let sub = ''; if (items[0] && /^🌅/u.test(items[0])) sub = items.shift().replace(/^🌅\s*/u, '').replace(/\.$/, '');
  let h = `<button class="x" data-a="close">✕ ĐÓNG (L)</button><h2>${esc(P ? P.title : timeTxt().toUpperCase())}</h2><div class="sub">${esc(sub || timeTxt())} · ngày ${save.day} · ${esc(titleOf())}</div>`;
  h += `<div class="chips">${chip('🏫', 'lớp phe mình', st.cls, 'cls')}${chip('⚔', 'tướng ra trận được', `${st.hero}/${st.heroN}`, 'hero')}${chip('👥', 'lính sẵn sàng', `${st.sol}/${st.solN}`, 'sol')}${chip('🧋', 'đồ ăn', st.food, 'food')}${chip('⭐', 'danh tiếng', st.fame, 'fame')}</div>`;
  h += `<div class="msg">${esc(repMsg)}</div>`; repMsg = '';
  const T = repTasks(), seen = save.repSeen && save.repSeen.day === save.day ? save.repSeen : (save.repSeen = { day: save.day, k: {} });
  for (const t of T) seen.k[t.k] = t.i + ' ' + t.t;
  const done = Object.keys(seen.k).filter((k) => !T.some((t) => t.k === k));
  h += `<div class="cols"><div class="todo"><h3>📌 VIỆC HÔM NAY <small>${T.filter((t) => !t.wait).length} việc · ${done.length} xong</small></h3>`;
  if (!T.length && !done.length) h += '<div class="none">Không có việc gì gấp. Đi dạo, tập luyện hoặc gây sự với lớp khác.</div>';
  T.forEach((t, n) => { h += `<div class="task u${t.u}"><div class="tt"><span class="ic">${t.i}</span><div><b>${esc(t.t)}</b><small>${esc(t.s)}${t.u >= 3 ? ' · <i>GẤP</i>' : t.u === 2 ? ' · <i>sắp quá hạn</i>' : ''}</small></div></div>`;
    if (t.a.length) h += `<div class="acts">${t.a.map((a, j) => `<button data-a="t" data-n="${n}" data-j="${j}" class="${a[2] ? 'g' : ''}">${esc(a[0])}</button>`).join('')}</div>`; h += '</div>'; });
  for (const k of done) h += `<div class="task ok"><div class="tt"><span class="ic">✔</span><div><b>${esc(seen.k[k].replace(/^\S+\s/u, ''))}</b><small>Đã xong</small></div></div></div>`;
  h += '</div><div class="news"><h3>📰 BẢN TIN</h3>';
  if (!items.length) h += '<div class="none">Chưa có tin mới.</div>';
  const grp = REP_CAT.map((c) => [c, []]), other = [null, []];
  for (const s of items) (grp.find(([c]) => c[2].test(s)) || other)[1].push(s);
  for (const [c, L] of [...grp, other]) { if (!L.length) continue;
    h += `<div class="ncard" style="--c:${c ? c[3] : '#9fe8ff'}"><div class="ch">${c ? c[0] + ' ' + c[1] : '📰 Tin khác'} <small>${L.length}</small></div>`;
    h += L.sort((a, b) => REP_HOT.test(b) - REP_HOT.test(a)).map((s) => `<p class="${REP_HOT.test(s) ? 'hot' : ''}">${esc(s)}</p>`).join('') + '</div>'; }
  el.innerHTML = h + '</div></div>';
  el.onclick = (e) => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'close') return closeRep();
    const t = T[+b.dataset.n], a = t && t.a[+b.dataset.j]; if (!a) return;
    if (t.k.startsWith('creq') && a[2] && a[0].startsWith('👉')) { a[1](); repMsg = '✔ ' + a[0].replace(/^👉\s*/u, '') + ' nhận việc – sáng mai báo kết quả.'; repDraw(); return; }
    closeRep(); a[1](); };
}
function openBoard() {
  if (mode !== 'hub') return;
  mode = 'board'; setHud(null);
  initZones(); $('boardSub').textContent = `Khu phe mình: ${Object.keys(ZONES).filter(zoneOwn).map((k) => ZONES[k][0]).join(', ') || 'chưa có'} · Đã thu phục ${wonCount()}/${CLASSES.length} lớp · Đồ ăn 🧋${save.items.milk} 🥖${save.items.bread}`;
  initFacs(); if (save.news.length) $('boardSub').textContent += ' · 📢 ' + save.news[0] + (save.raidPlan ? ` · ⚠ ${occName(save.raidPlan)} định đánh ${save.raidPlan.id}` : '') + (hitAny() ? ` · 🗡 ${FACS[save.hit.f].name} đang ra lệnh phục kích Phong` : '');
  $('moleBtn').style.display = save.mole ? '' : 'none'; if (save.mole) $('boardSub').textContent += ` · 🕵 Nội gián: ${save.mole.clues.length}/3 manh mối, còn ${save.mole.turn ? 0 : save.mole.n} trận`;
  const grid = $('boardGrid'); grid.innerHTML = '';
  for (const g of [...Object.keys(FACS), 'neu']) { // bảng theo hội: Võ, Quậy, Thượng Lưu, trung lập
    const col = document.createElement('div'); col.className = 'col';
    const h = document.createElement('h3'); h.textContent = g === 'neu' ? 'TRUNG LẬP' : FACS[g].name; if (g !== 'neu') h.style.color = hex(FACS[g].col); col.appendChild(h);
    const hs = document.createElement('div'); hs.className = 'hoiS'; hs.textContent = g === 'neu' ? 'Không theo hội nào – ai lôi kéo được thì theo' : `${facAlive(g) ? `Thủ lĩnh ${facLeader(g).boss} · ` : '🏳 Đã khuất phục · '}địa bàn ${FACS[g].terr}`; col.appendChild(hs);
    for (const c of CLASSES.filter((x) => (g === 'neu' ? !FACS[facOf(x.id)] : facOf(x.id) === g)).sort((a, b) => a.grade - b.grade)) {
      const st = classState(c);
      const el = document.createElement('div'); el.className = 'cls ' + st;
      const b = document.createElement('b'); b.textContent = `${c.id} · ${c.name}`;
      const sm = document.createElement('div'); sm.textContent = `${c.boss} — ${c.desc}`;
      if (!isWon(c) && facOf(c.id)) { const F = FACS[facOf(c.id)], tg = document.createElement('div'); tg.textContent = `■ ${F.name} · ${relTxt(relOf(facOf(c.id)))}`; tg.style.color = hex(F.col); tg.style.fontWeight = 'bold'; el.append(tg); }
      if (!isWon(c)) { const A = save.ally, ex = [`Sức mạnh ${pctTxt(c.id)}`, `${zonesOf(c.id)} khu`, save.vassal[c.id] && `chư hầu của ${save.vassal[c.id]}`, Object.keys(save.vassal).filter((b) => save.vassal[b] === c.id).map((b) => `chư hầu: ${b}`)[0], A && (A.a === c.id || A.b === c.id) && `liên minh ${A.a === c.id ? A.b : A.a} (${A.n} trận)`, save.truce[c.id] && `🕊 đình chiến ${save.truce[c.id]} trận`, save.tribute[c.id] && `💰 cống nạp ${TRIBUTE}/trận`].filter(Boolean); sm.append(document.createElement('br'), ex.join(' · ')); }
      if (isWon(c) && !save.lost[c.id]) { const ly = document.createElement('div'); ly.className = 'loy'; ly.style.color = loyalTier(c.id)[2]; ly.innerHTML = `<i style="width:${loyalOf(c.id)}%"></i>`; ly.title = loyalTxt(c.id); sm.append(document.createElement('br'), loyalTxt(c.id)); el.append(ly); }
      const s = document.createElement('span'); s.className = 'st';
      s.textContent = save.raid && save.raid.id === c.id ? `🔥 Đang bị ${occName(save.raid)} đánh – về giữ!` : save.lost[c.id] ? `⚠ ${occName(save.lost[c.id])} đang chiếm – giành lại!` : save.betray && c.id === '11C' ? '⚠ PHẢN BỘI – đánh lại!' : save.betray && c.grade === 12 ? '🔒 Khoá tới khi đánh lại 11C' : { won: '✓ Đã thu phục', open: '⚔ Có thể gây sự', soon: '⏳ Mở ở bước sau', lock: '🔒 Khoá' }[st];
      el.append(b, sm, s); col.appendChild(el);
    }
    grid.appendChild(col);
  }
  const st = classState(LONG), el = document.createElement('div'); el.className = 'cls boss ' + st;
  const b = document.createElement('b'); b.textContent = 'SÂN THƯỢNG · Trùm trường Long "Hắc Long"';
  const sm = document.createElement('div'); sm.textContent = `Cửa cầu thang ở góc phải dãy khối 11. Hắc Long Hội: Long + cận vệ, thu cống ${hoiAliveN()}/3 hội${hoiAliveN() ? ` (Long mạnh thêm ${hoiAliveN() * 10 - 10}%)` : ' – không còn ai nghe lệnh'}. Hạ cả 3 hội thì Hắc Long Hội phải xuống sân đánh trận chung kết.`;
  const sp = document.createElement('span'); sp.className = 'st';
  sp.textContent = { won: '✓ Đã thống nhất Hắc Long', open: '⚔ Đang chờ bạn', lock: '🔒 Khoá' }[st];
  el.append(b, sm, sp); grid.appendChild(el);
  show('board', true);
}
function closeBoard() { if (mode !== 'board') return; show('board', false); mode = 'hub'; setHud('hub'); }
$('pheBtn').onclick = openBoard;
$('armyBtn').onclick = () => openArmy();
$('todoBtn').onclick = () => openRep();
const crowdHud = () => { const b = $('crowdBtn'); if (b) { b.textContent = CR().n; b.title = `Độ đông trận: ${CR().n} (tối đa ${CR().cap} người) – bấm để đổi`; } };
$('crowdBtn').onclick = () => { const K = Object.keys(CROWD); crowdK = K[(K.indexOf(crowdK) + 1) % K.length]; try { localStorage.setItem('bvCrowd', crowdK); } catch (e) {} crowdHud(); banner(`👥 Độ đông trận: ${CR().n} – tối đa ${CR().cap} người${mode === 'battle' ? ' (áp dụng từ trận sau)' : ''}`, 2.2); };
crowdHud();
const GQ_N = ['ĐH THẤP', 'ĐH VỪA', 'ĐH CAO'];
const gfxHud = () => { const b = $('gfxBtn'); if (b) { b.textContent = GQ_N[GQ]; b.title = `Chất lượng đồ hoạ: ${GQ_N[GQ]} – bấm để đổi (Thấp nhẹ máy, Cao có bóng đổ, hậu kỳ, mây)`; } };
if ($('gfxBtn')) $('gfxBtn').onclick = () => { GQ = (GQ + 1) % 3; try { localStorage.setItem('bvGfx', GQ); } catch (e) {} gfxApply(); for (const f of fighters) f.g.traverse((o) => { if (o.isMesh) o.castShadow = GQ > 0; });
  if (GQ > 0) gfxMark(W.group); gfxHud(); banner(`🎨 Đồ hoạ: ${GQ_N[GQ]}${GQ ? ' – nhân vật mới hiện chi tiết mặt' : ''}`, 2.2); };
gfxHud();
$('goalBar').onclick = () => { goalArrowT = 12; goalT = 0; };
$('mini').onclick = () => { if (mode === 'battle' && inFight()) camOverSet(!camOver); }; // bản 122: chạm bản đồ nhỏ = xem toàn cảnh
$('zoomIn').onclick = () => zoomBy(-.1); $('zoomOut').onclick = () => zoomBy(.1);
addEventListener('wheel', (e) => { if (['hub', 'battle', 'base'].includes(mode) && !e.target.closest('#army,#rep,#board,#npcMenu')) zoomBy(e.deltaY > 0 ? .1 : -.1); }, { passive: true });
$('timeBtn').onclick = () => { if (mode === 'hub') timeMenu(); };
$('homeBtn').onclick = () => homeAsk();
$('mapBtn').onclick = () => openMap();
$('boardClose').onclick = closeBoard;
$('facBtn').onclick = () => { closeBoard(); facMenu2(); };
$('prompt').onclick = () => { if (mode === 'base') { baseAct(); return; } if (mode === 'hub') pressed.t_act = true; }; // chạm dòng nhắc = bấm J (mọi chỗ: cầu thang, quán, cửa lớp…)
function onKeyUI(code) {
  if (shot) { if (shot.T > 1 && ['Space', 'Enter', 'Escape', 'KeyJ', 'KeyE', 'KeyZ'].includes(code)) shotEnd(true); return; }
  if (['Equal', 'NumpadAdd', 'Minus', 'NumpadSubtract'].includes(code) && mode !== 'title') { zoomBy(code === 'Equal' || code === 'NumpadAdd' ? -.1 : .1); return; }
  if (code === 'KeyB' && mode === 'hub') { openArmy(); return; }
  if (code === 'KeyG' && mode === 'hub' && !sneak) { toggleSolo(); return; }
  if ((code === 'KeyB' || code === 'Escape') && mode === 'army') { closeArmy(); return; }
  if (code === 'KeyL' && mode === 'hub') { openRep(); return; }
  if ((code === 'KeyL' || code === 'Escape') && mode === 'rep') { closeRep(); return; }
  if (mode === 'talk') { if (['KeyJ', 'KeyE', 'Enter', 'Space', 'KeyZ'].includes(code)) talkNext(); else if (code === 'Escape') talkNext(true); return; }
  if (code === 'KeyN') { initAudio(); setMusic(!musicOn); return; }
  if (code === 'KeyM') { if (mode === 'hub') openMap(); else if (mode === 'map') closeMap(); else if (mode === 'battle' && inFight()) camOverSet(!camOver); }
  else if (code === 'Tab') { if (mode === 'hub') openBoard(); else if (mode === 'board') closeBoard(); }
  else if (code === 'Escape' && mode === 'map') closeMap();
  else if (code === 'Escape') { if (mode === 'fund') closeFund(); else if (mode === 'menu') closeMenu(); else if (mode === 'rank') closeRank(); else if (mode === 'menu') closeMenu(); else if (mode === 'board') closeBoard(); else if (mode === 'select') $('selBack').onclick(); }
  else if (code === 'Enter' && mode === 'title') $('startBtn').onclick();
}

// --- Màn hình tiêu đề ---
applyYear();
if (OLD_SAVE && !save.won.length) $('startBtn').textContent = 'CHƠI LẠI (PHE PHÁI MỚI)';
if (save.won.length) { $('startBtn').textContent = isWon(LONG) ? 'TIẾP TỤC (ĐÃ THỐNG NHẤT)' : `TIẾP TỤC (${wonCount()}/${CLASSES.length} LỚP)`; show('resetBtn', true); }
let resetArm = false;
$('resetBtn').onclick = () => {
  if (!resetArm) { resetArm = true; $('resetBtn').textContent = 'Bấm lần nữa để xoá tiến độ'; return; }
  save = freshSave(); persist(); lastDoor = null; applyYear();
  $('startBtn').textContent = 'VÀO TRƯỜNG'; show('resetBtn', false); enterHub();
};
// ---------- Chương năm học (bản 103): năm 1 chia 6 chương, lịch nhảy theo chương, hạ GDTX là tổng kết năm ----------
// save.ch: chương đang ở (0–5) · save.chD[i]: chương i đã xong · save.ydOff: lịch lệch với ngày thật (lịch đứng chờ khi chương chưa xong)
const CH = [
  { n: 'MA MỚI', w: [1, 1], goal: 'Hạ Tùng Béo – trùm lớp 11D',
    tasks: () => [['Hạ đàn em 11D, tay đôi Tùng Béo', !!save.seen.tung]], done: () => !!save.seen.tung },
  { n: 'GÂY DỰNG', w: [2, 4], goal: 'Thu phục 2 lớp trung lập 10C và 12C',
    tasks: () => NEUTRAL.map((id) => { const f = facOf(id); return [`Thu phục ${id}${f && FACS[f] && !save.won.includes(id) ? ` (đã bị ${FACS[f].short} giành – đánh lại vẫn được)` : ''}`, save.won.includes(id)]; }),
    done: () => CLASSES.filter(isWon).length >= 2, // hội giành mất lớp trung lập thì đánh lại – vẫn là việc chương 2
    open: [['khoa', 'Hai lớp trung lập: 10C và 12C. Không theo hội nào – cũng chẳng theo ai.'], ['tung', 'Lấy được hai lớp đó thì ba hội phải nhìn mình bằng con mắt khác.'], ['phong', 'Đi.']] },
  { n: 'BA HỘI', w: [5, 9], goal: 'Khuất phục Hội Võ, Băng Quậy, Hội Thượng Lưu',
    tasks: () => Object.keys(FACS).map((f) => [`${FACS[f].name}${facAlive(f) ? ` – còn ${facCls(f).length} lớp` : ' – đã khuất phục'}`, !facAlive(f)]), done: () => finalOpen(),
    open: [['khoa', 'Ba hội bắt đầu để ý tới mình rồi: Hội Võ, Băng Quậy, Thượng Lưu.'], ['tung', 'Đánh đàn em lớp 10, 11 trước, thủ lĩnh lớp 12 sau.'], ['phong', 'Hội nào trước cũng được. Hết tháng này sân trường phải đổi chủ.']] },
  { n: 'HẮC LONG', w: [10, 11], goal: 'Hạ Hắc Long Hội giữa sân rồi hạ Long trên sân thượng',
    tasks: () => [['Trận chung kết Hắc Long Hội (giữa sân)', !!save.final || isWon(LONG)], ['Hạ Long trên sân thượng', isWon(LONG)]], done: () => isWon(LONG),
    open: [['khoa', 'Ba hội đã khuất phục. Còn Hắc Long Hội giữa sân và Long trên sân thượng.'], ['tung', 'Hộ pháp của Long đông lắm đấy.'], ['phong', 'Thì lên.']] },
  { n: 'RA PHỐ', w: [12, 17], goal: 'Hạ 4 trường quanh khu phố',
    tasks: () => CAMP.map((S) => [S.s, campDone(S)]), done: () => campN() >= CAMP.length,
    open: [['nar', 'Học kỳ 2. Tin Hắc Long đổi chủ lan ra khắp phố.'], ['khoa', 'Bốn trường quanh đây đang bàn tán: Bến Sông, Kỹ Thuật, Thiết Lĩnh, Cầu Sắt.'], ['tung', 'Tụi nó sẽ không để yên đâu.'], ['phong', 'Vậy mình ra phố trước.']] },
  { n: 'GDTX', w: [18, 20], goal: 'Đánh sập Trung tâm GDTX Quận',
    tasks: () => [['Sống sót qua vụ GDTX đánh úp', !!save.gdx.hit], ['Phục thù: đánh sập GDTX', !!save.campFin]], done: () => !!save.campFin,
    open: [['nar', 'Bốn trường đã quy phục. Bên kia đường tàu còn một nơi chưa ai dám bước qua.'], ['khoa', 'Trung tâm GDTX Quận. Không luật, không ai quản.'], ['phong', 'Để xem chúng định làm gì.']] },
];
const CH_MON = [9, 9, 10, 10, 10, 11, 11, 11, 12, 12, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5]; // tuần → tháng
const chOn = () => save.chOn === 1 && !(save.year > 0);
const chS = (i) => (CH[i].w[0] - 1) * 7, chE = (i) => CH[i].w[1] * 7 - 1; // ngày lịch đầu / cuối chương
const chEff = () => save.ch + (save.chD[save.ch] ? 1 : 0); // xong chương thì việc chương sau không còn là "vượt"
function chMain(c) { // việc chính thuộc chương nào
  if (!c || c.def || c.inv || c.amb || c.street) return -1;
  if (c === LONG || c === FINAL) return 3;
  if (c.fin) return 5;
  if (c.out) return 4;
  if (CLASSES.includes(c)) return NEUTRAL.includes(c.id) ? 1 : FACS[facOf(c.id)] ? 2 : 1;
  return -1;
}
const chOver = (c) => chOn() ? Math.max(0, chMain(c) - chEff()) : 0;
const chWarnNeed = (c) => chOver(c) > 0 && W === HUB && mode !== 'battle' && (c.step == null || c.step <= 1) && !c.gst && save.chOk !== `${c.id}:${save.day}`;
function chWarn(c, go) {
  const o = chOver(c); save.chOk = `${c.id}:${save.day}`;
  menuOpen(`⚠ ĐÁNH VƯỢT ${o} CHƯƠNG`, `Đây là việc của chương ${chMain(c) + 1} · ${CH[chMain(c)].n}, Phong đang ở chương ${save.ch + 1} · ${CH[save.ch].n}. Tùng: "Sớm quá đấy! Bọn đó chưa coi mình ra gì đâu." Đánh bây giờ thì địch mạnh hơn ${25 * o}%, đông hơn ${20 * o}%.`,
    [['VẪN ĐÁNH', go], ['THÔI, ĐỂ SAU', () => { save.chOk = null; }, true]]);
}
function chInit() { // save cũ: tính chương theo tiến độ
  if (save.chOn !== -1) return;
  if (save.year > 0) { save.chOn = 0; persist(); return; }
  save.chOn = 1; if (save.won.length || save.seen.tut) save.seen.tung = 1;
  let i = 0; save.chD = []; while (i < CH.length && CH[i].done()) { save.chD[i] = 1; i++; }
  save.ch = Math.min(i, CH.length - 1); const d = yDay();
  if (d > chE(save.ch) && !save.chD[save.ch]) save.ydOff -= d - chE(save.ch); else if (d < chS(save.ch)) save.ydOff += chS(save.ch) - d;
  persist();
}
function chCheck() { // gọi thường xuyên: chương vừa xong thì hỏi sang chương
  if (!chOn() || save.chD[save.ch] || !CH[save.ch].done()) return;
  save.chD[save.ch] = 1; save.chAsk = save.ch; persist();
}
function chCap() { // sáng ngày mới: tới tuần chương sau thì sang chương; chương chưa xong thì lịch đứng chờ, địch ra tay trước
  if (!chOn()) return ''; chCheck(); let t = '';
  const i = save.ch, d = yDay();
  if (save.chD[i] && i + 1 < CH.length && d >= chS(i + 1)) { save.chGo = i + 1; return ` 📖 Tuần ${CH[i + 1].w[0]}: bắt đầu CHƯƠNG ${i + 2} · ${CH[i + 1].n}.`; }
  if (!save.chD[i] && d > chE(i)) { save.ydOff -= d - chE(i); save.chWait = (save.chWait || 0) + 1; t += ` ⏳ Lịch đứng ở tuần ${CH[i].w[1]} – chương ${i + 1} chưa xong (${CH[i].goal.toLowerCase()}).` + chNag(i); }
  return t;
}
function chNag(i) { // lịch chờ: địch của chương ra tay trước
  if (Math.random() > .55) return '';
  const alive = Object.keys(FACS).filter((f) => facAlive(f)), R = (school, col, style, name) => { save.rival = { day: save.day, name, school, col, style }; };
  if ((i === 1 || i === 2) && alive.length && !save.homeRaid) { const f = pick(alive); save.homeRaid = { f, d: save.day }; return ` 🏠 Thấy Phong chần chừ, ${FACS[f].name} kéo tới đánh lớp ${HOME.id}! Về giữ trong hôm nay – không về thì Tùng, Khoa tự chống.`; }
  if (i === 3 || (i <= 2 && !alive.length)) { R('Hắc Long Hội', 0x141414, 'guard', pick(['Hộ pháp "Đá Tảng"', 'Hộ pháp "Mắt Rắn"', 'Hộ pháp "Xích Sắt"'])); return ' 🐉 Hộ pháp của Long đứng chờ ở cổng lúc tan học – "Sân thượng chờ lâu rồi đấy, ma mới."'; }
  if (i === 4) { save.chNag = save.day; const S = CAMP.find((x) => !campDone(x)); if (S) R(S.s, S.col, S.style, pick(RIVALS.names)); return ` 🗡 ${S ? S.s : 'Các trường ngoài'} thấy Hắc Long im ắng, cho người rình đánh úp tướng của Phong lúc tan học và chặn cổng.`; }
  if (i === 5) { R(CAMP_FIN.s, CAMP_FIN.col, 'bat', pick(['Tàn quân "Gậy"', 'Tàn quân "Sẹo Con"', 'Tàn quân "Phuy"'])); return ' 🚂 Tàn quân GDTX vượt đường tàu sang, đứng chặn cổng trường lúc tan học.'; }
  return '';
}
function chSkipped(from, to) { // tua lịch: mốc lễ bị lướt qua thì vẫn diễn ra, gom vào tóm tắt
  let t = '';
  for (const e of cal().L) if (e.st !== 'cancel' && !e.ran && e.d > from && e.d < to && !['kg', 'tk', 'hk'].includes(e.k)) { e.ran = 1; t += calRun(e); }
  for (const e of cal().L) if (e.k === 'hk' && e.st !== 'cancel' && e.d > from && e.d + 6 < to && !e.ran) { e.ran = 1; e.st = 'cancel'; e.why = 'đã qua khi tua lịch'; t += ' ✖ Hội khoẻ Phù Đổng đã qua – Phong mải việc phe, không dự.'; }
  return t;
}
function chJump(i) { // sang chương mới ngay: lịch tua tới tuần đầu chương i
  const from = yDay(), n = chS(i) - from; let t = '';
  if (n > 0) {
    const wk = Math.max(1, Math.round(n / 7));
    save.day += n; save.slot = 0; save.hs = 0;
    sqHeal(); save.hurt = []; save.hurtLt = []; save.inj = {};
    for (const id of roster()) if (HEROES[id]) giveXp(id, 12 * wk);
    for (let k = 0; k < wk; k++) { giveItem('milk'); giveItem('bread'); }
    t = `⏩ ${n >= 7 ? `${wk} tuần` : `${n} ngày`} trôi qua (tuần ${Math.floor(from / 7) + 1} → tuần ${CH[i].w[0]}). Thương binh khỏi hẳn, lính trong y tế về đội. Các tướng tự tập (+${12 * wk} kinh nghiệm). Đàn em góp đồ ăn (+${wk} trà sữa, +${wk} bánh mì).` + chSkipped(from, chS(i));
  }
  persist(); chEnter(i, t);
}
function chEnter(i, sum) { // vào chương: màn tiêu đề → thoại mở chương → tóm tắt mấy tuần đã tua
  if (!chOn() || i < save.ch || save.chIn === i) return;
  save.ch = i; save.chIn = i; save.chGo = null; save.chAsk = null; save.chWait = 0; save.ydRun = -1;
  if (i === 5 && save.gdx.at == null) save.gdx.at = save.day - (gdxW() - 3); // GDTX đánh úp 3 ngày sau khi vào chương 6
  persist(); timeHud();
  chTitle(i, () => talk(CH[i].open || [], () => { if (sum) ovBox('⏩ NHỮNG NGÀY QUA', `<div style="text-align:left;line-height:1.5">${sum.trim()}</div>`, () => enterHub()); else enterHub(); }));
}
function chTitle(i, done) { // màn đen, chữ lớn
  const w = CH[i].w[0], el = document.createElement('div'); mode = 'menu'; setHud(null);
  el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:80;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:sans-serif;opacity:0;transition:opacity .6s;cursor:pointer;text-align:center';
  el.innerHTML = `<div style="font-size:15px;letter-spacing:4px;color:#aaa">NĂM HỌC THỨ ${(save.year || 0) + 1} · TUẦN ${w} · THÁNG ${CH_MON[w - 1]}</div><div style="font-size:min(9vw,54px);font-weight:900;color:#ffdf3a;margin:10px 0">CHƯƠNG ${i + 1}</div><div style="font-size:min(7vw,38px);font-weight:900;letter-spacing:3px">${CH[i].n}</div><div style="margin-top:18px;font-size:15px;color:#ccc">🎯 ${CH[i].goal}</div>`;
  document.body.appendChild(el); requestAnimationFrame(() => { el.style.opacity = 1; }); sfx('heavy');
  let gone = false; const end = () => { if (gone) return; gone = true; el.style.opacity = 0; setTimeout(() => { el.remove(); mode = 'hub'; setHud('hub'); done && done(); }, 500); };
  el.onclick = end; setTimeout(end, 3200);
}
function chAskOpen() { // xong chương sớm: người chơi chọn sang ngay hay ở lại
  const i = save.chAsk; save.chAsk = null; persist();
  if (i == null || !chOn()) return;
  if (i === CH.length - 1) {
    menuOpen('🏁 GDTX ĐÃ SẬP – NĂM HỌC KHÉP LẠI', `Cả quận đã nghe tên Phong. Còn ${Math.max(0, YEAR_LEN - 1 - yDay())} ngày tới tổng kết. Tổng kết năm học ngay, hay ở lại đi dạo, làm việc phụ cho hết năm?`,
      [['📜 TỔNG KẾT NĂM HỌC NGAY', chYearEnd], ['Ở LẠI TỚI CUỐI NĂM', () => banner('Tổng kết vào tuần 20 – hoặc vào 🕒 chọn TỔNG KẾT NGAY', 3), true]]); return;
  }
  const left = Math.max(0, chS(i + 1) - yDay());
  if (!left) { chEnter(i + 1, ''); return; }
  menuOpen(`✅ XONG CHƯƠNG ${i + 1} · ${CH[i].n}`, `Còn ${left} ngày nữa mới tới tuần ${CH[i + 1].w[0]}. Sang CHƯƠNG ${i + 2} · ${CH[i + 1].n} ngay (lịch tua, anh em hồi sức), hay ở lại cày, làm việc phụ? Ở lại thì chương sau tự mở khi tới tuần ${CH[i + 1].w[0]}.`,
    [['⏩ SANG CHƯƠNG MỚI NGAY', () => chJump(i + 1)], ['Ở LẠI', () => banner(`Chương ${i + 2} tự mở ở tuần ${CH[i + 1].w[0]} – hoặc vào 🕒 chọn SANG CHƯƠNG`, 3), true]]);
}
function chYearEnd() { // tổng kết ngay: tua tới cuối năm
  const n = YEAR_LEN - 1 - yDay(); if (n > 0) save.day += n; endDay();
}
function chView() { // bảng mục tiêu chương
  const rows = CH.map((C, i) => { const cur = i === save.ch, dn = !!save.chD[i];
    const tk = cur || (dn && i === save.ch) ? `<div style="margin:4px 0 0 14px">${C.tasks().map(([n, ok]) => `<div style="color:${ok ? '#7fe07f' : '#fff'}">${ok ? '✔' : '▢'} ${n}</div>`).join('')}</div>` : '';
    return `<div style="padding:6px 8px;margin:4px 0;border-radius:6px;background:${cur ? '#3a3320' : '#ffffff10'};opacity:${i > save.ch ? .55 : 1}"><b style="color:${dn ? '#7fe07f' : cur ? '#ffdf3a' : '#aaa'}">${dn ? '✔' : cur ? '▶' : '·'} CHƯƠNG ${i + 1} · ${C.n}</b> <small style="color:#aaa">tuần ${C.w[0]}${C.w[1] > C.w[0] ? '–' + C.w[1] : ''}</small><div style="font-size:13px;color:#ccc">🎯 ${C.goal}</div>${tk}</div>`; }).join('');
  const i = save.ch, wait = !save.chD[i] && yDay() >= chE(i) ? `<div style="color:#ff9a6a;margin-top:6px">⏳ Lịch đang đứng chờ ở tuần ${CH[i].w[1]} – địch của chương có thể ra tay trước.</div>` : save.chD[i] ? '<div style="color:#7fe07f;margin-top:6px">Chương này đã xong – sang chương mới được rồi.</div>' : `<div style="color:#ccc;margin-top:6px">Còn ${chE(i) - yDay() + 1} ngày của chương này.</div>`;
  ovBox(`📖 CÁC CHƯƠNG NĂM HỌC THỨ ${(save.year || 0) + 1}`, `<div style="text-align:left">${rows}${wait}<div style="color:#999;font-size:12px;margin-top:6px">Đánh việc của chương sau khi chưa tới: địch mạnh hơn 25%, đông hơn 20% mỗi chương vượt.</div></div>`, () => timeMenu());
}
let ch1T = 0;
function chHubPoll(dt) { // trong sân: hỏi sang chương, ép trận Tùng ở chương 1
  if (!chOn() || cs || mode !== 'hub') return;
  if ((ch1T -= dt) > 0) return; ch1T = 1;
  chCheck();
  if (save.chGo != null) { chEnter(save.chGo, ''); return; }
  if (save.chAsk != null) { chAskOpen(); return; }
  if (save.ch === 0 && !save.seen.tung) tutOffer();
}
$('startBtn').onclick = () => {
  initAudio(); if (ac && ac.state === 'suspended') ac.resume();
  show('title', false); mode = 'hub'; setHud('hub'); playMusic('hub');
  for (const k in pressed) delete pressed[k];
  const hint = () => banner(save.won.length ? (finalOpen() && !isWon(LONG) ? (save.final ? 'Sân thượng đang chờ — cửa đen góc dãy khối 11' : 'Hắc Long Hội chiếm giữa sân — tới vòng đỏ để đánh trận chung kết') : 'Tiếp tục thống nhất Hắc Long!') : '3 hội dưới trướng Long: HỘI VÕ (nhà thể chất), BĂNG QUẬY (hẻm sau · nhà xe), THƯỢNG LƯU (căng tin · nhà đa năng). Hạ đàn em rồi tới thủ lĩnh; 10C, 12C trung lập. Tab xem bảng phe.', 3);
  chInit();
  if (!save.seen.intro && !save.won.length) { save.seen.intro = 1; persist(); const go = () => talk(STORY.intro, tutOffer); if (chOn()) { save.chIn = 0; chTitle(0, go); } else go(); } else if (chOn() && save.seen.tung) banner(`📖 Chương ${save.ch + 1} · ${CH[save.ch].n}: ${CH[save.ch].goal}`, 4); else hint();
};
$('tutSkip').onclick = () => { if (battle && battle.tut && mode === 'battle' && !battle.over && battle.tut.i < TUT.length) { battle.tut.i = TUT.length; banner('Bỏ qua hướng dẫn', 1.2); } }; // bỏ hướng dẫn, vẫn phải hạ Tùng
$('musTitle').onclick = () => { initAudio(); setMusic(!musicOn); };
$('musBtn').onclick = () => { initAudio(); if (ac && ac.state === 'suspended') ac.resume(); setMusic(!musicOn); };
setMusic(musicOn);

// ---------- Camera + vòng lặp ----------
const camPos = new V3(0, 9, 22), camLook = new V3(0, 1, 12);
// ---------- Dễ thấy Phong: vòng sáng dưới chân (luôn hiện, xuyên qua người khác) + phóng to/thu nhỏ camera ----------
let camZoom = clamp(+localStorage.getItem('bvZoom') || 1, .6, 1.6);
function zoomBy(d) { camZoom = clamp(Math.round((camZoom + d) * 10) / 10, .6, 1.6); localStorage.setItem('bvZoom', camZoom); popup && player && popup(player.pos.clone().setY(2.6), `ZOOM ${Math.round(100 / camZoom)}%`, 'blk'); }
const meRing = new THREE.Group(); meRing.renderOrder = 5; scene.add(meRing);
{ const mk = (r0, r1, op) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 40), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: op, side: THREE.DoubleSide, depthTest: false, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.renderOrder = 5; meRing.add(m); return m; };
  meRing.userData.o = mk(.72, .94, .95); meRing.userData.g = mk(.3, .72, .25); }
// ---------- Bản đồ nhỏ trong trận + mục tiêu chính kế tiếp ngoài sân ----------
let miniT = 0;
function miniStep(dt) {
  const cv = $('mini'); if (!cv) return;
  const on = mode === 'battle' && inFight() && !(battle && battle.hub === 'dojo'); cv.style.display = on ? '' : 'none'; if (!on || (miniT -= dt) > 0) return; miniT = .12;
  const B = W.bounds && W.bounds.x1 != null ? W.bounds : { x0: -20, x1: 20, z0: -20, z1: 20 }, ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
  const sx = (w - 8) / (B.x1 - B.x0), sz = (h - 8) / (B.z1 - B.z0), k = Math.min(sx, sz), ox = (w - (B.x1 - B.x0) * k) / 2, oz = (h - (B.z1 - B.z0) * k) / 2;
  const X = (x) => ox + (x - B.x0) * k, Z = (z) => oz + (z - B.z0) * k;
  ctx.clearRect(0, 0, w, h); ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(X(B.x0), Z(B.z0), (B.x1 - B.x0) * k, (B.z1 - B.z0) * k);
  if (W === RIVER) { ctx.fillStyle = 'rgba(74,127,154,.8)'; ctx.fillRect(X(B.x0), Z(B.z0) - 3, (B.x1 - B.x0) * k, 3); ctx.fillStyle = 'rgba(143,154,92,.85)'; ctx.fillRect(X(B.x0), Z(B.z1), (B.x1 - B.x0) * k, 3); } // bờ sông (địch tới) · đê (quân mình tới)
  for (const f of fighters) { if (f.dead || f.isPlayer) continue; const big = f.boss || f.lt || f.hero;
    ctx.fillStyle = f.team === 2 ? '#aaa' : f.team === 0 ? (f.hero ? '#9fffb0' : '#3cd65a') : f.boss ? '#ffdf3a' : f.lt ? '#ff9a3a' : '#ff4a3a';
    const r = f.boss ? 3.5 : big ? 2.6 : 1.7; ctx.fillRect(X(f.pos.x) - r, Z(f.pos.z) - r, r * 2, r * 2); }
  if (player && !player.dead) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(player.pos.x), Z(player.pos.z), 3.6, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffdf3a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(player.pos.x), Z(player.pos.z), 6, 0, 7); ctx.stroke(); ctx.lineWidth = 1; }
}
function mainGoal() { // việc chính tiếp theo trong cốt truyện + chỗ cần tới
  const door = (id) => { const d = HUB.doors.find((d) => d.cls.id === id); return d ? [d.pos.x, d.pos.z] : null; };
  if (save.raid) return { t: `🔥 Về giữ ${save.raid.id} – đang bị đánh!`, at: door(save.raid.id) };
  const lost = Object.keys(save.lost || {})[0]; if (lost) return { t: `⚠ Giành lại ${lost}`, at: door(lost) };
  if (!isWon(LONG)) {
    const c = CLASSES.filter((c) => !isWon(c) && classState(c) === 'open').sort((a, b) => a.grade - b.grade)[0];
    if (c) return { t: `🎯 Thu phục ${c.id} – ${c.boss}`, at: door(c.id) };
    if (classState(LONG) === 'open') return { t: '🎯 Lên sân thượng gặp Long "Hắc Long"', at: door('HL') };
    return { t: '🎯 Hạ đàn em các hội để mở khoá thủ lĩnh', at: null };
  }
  if (!save.campFin) {
    const S = CAMP.find((S) => !campDone(S));
    if (S) return { t: `🎯 Ra phố đánh ${S.s} (màn ${campNext(S)}/4)`, at: OUT_AT };
    return finOpen() ? { t: `🎯 Trận cuối: ${CAMP_FIN.s}`, at: OUT_AT } : { t: `🎯 ${finLbl()}`, at: null };
  }
  return { t: '👑 Bá vương cả quận – tự do dạo chơi', at: null };
}
let goalT = 0, goalArrowT = 0, goalCur = null;
const goalArrow = new THREE.Mesh(new THREE.ConeGeometry(.45, 1.3, 3), new THREE.MeshBasicMaterial({ color: 0xffdf3a, transparent: true, opacity: .9, depthTest: false }));
goalArrow.rotation.order = 'YXZ'; goalArrow.renderOrder = 6; goalArrow.visible = false; scene.add(goalArrow);
function goalStep(dt) {
  const bar = $('goalBar'); if (!bar) return;
  const on = mode === 'hub' && W === HUB && !hubFight; bar.style.display = on ? '' : 'none';
  if (!on) { goalArrow.visible = false; return; }
  if ((goalT -= dt) <= 0) { goalT = .5; goalCur = mainGoal(); const G = goalCur, d = G.at ? Math.hypot(G.at[0] - player.pos.x, G.at[1] - player.pos.z) : 0;
    bar.textContent = G.t + (G.at ? ` · ${Math.round(d)} m ${goalArrowT > 0 ? '' : '(bấm để chỉ đường)'}` : ''); if (G.at && d < 3) goalArrowT = 0; }
  goalArrowT -= dt; const G = goalCur;
  goalArrow.visible = goalArrowT > 0 && !!(G && G.at);
  if (goalArrow.visible) { const a = Math.atan2(G.at[0] - player.pos.x, G.at[1] - player.pos.z), b = Math.sin(performance.now() / 160) * .25;
    goalArrow.position.set(player.pos.x + Math.sin(a) * (1.9 + b), (player.pos.y || 0) + .25, player.pos.z + Math.cos(a) * (1.9 + b)); goalArrow.rotation.set(Math.PI / 2, a, 0); }
}
function meStep(t) {
  const P = player, on = !!P && !P.dead && P.g && P.g.visible !== false && !['title', 'end'].includes(mode) && !(cs && cs.k === 'glide') && !shot;
  meRing.visible = on; if (!on) return;
  const k = 1 + Math.sin(t * 5) * .08; meRing.position.set(P.pos.x, (P.pos.y || 0) + .05, P.pos.z); meRing.scale.set(k, 1, k);
  meRing.userData.o.material.opacity = .75 + Math.sin(t * 5) * .2;
}
// ---------- Vật che giữa camera và Phong tự mờ đi (tường, mái, cây, cột…) ----------
const occRay = new THREE.Raycaster(), occOn = new Map(); let occList = null, occW = null, occT = 0, occLT = 0;
function occCollect() { // mái, sàn tầng trên, dãy C có cách mờ riêng: chỉ báo "đang che" (occHot) cho đoạn code đó tự làm mờ
  occKey.clear(); const key = (m, k) => occKey.set(m, k);
  for (const R of HUB.roofs || []) for (const m of R.ms) key(m, R);
  for (const m of HUB.gymRoof || []) key(m, HUB.gymRoof);
  for (const k of [1, 2]) for (const m of (HUB.lv && HUB.lv[k]) || []) key(m, m);
  const cm = new Set(HUB.cFade ? HUB.cFade.mats : []);
  occList = []; const walk = (o) => { if (o.userData.noOcc || o.visible === false) return;
    if (o.isMesh && !o.isInstancedMesh) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      if (!occKey.has(o) && HUB.cFade && ms.some((x) => cm.has(x))) key(o, HUB.cFade);
      if (occKey.has(o) || ms.every((x) => x.opacity > .99)) occList.push(o);
    }
    for (const c of o.children) walk(c); };
  walk(W.group); occW = W; occLT = 4;
}
const occVis = (o) => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
function occFade(m, on) {
  const one = (x) => { const c = x.clone(); c.transparent = true; c.opacity = .22; c.depthWrite = false; return c; };
  if (on) { m.userData.m0 = m.material; m.material = Array.isArray(m.material) ? m.material.map(one) : one(m.material); }
  else if (m.userData.m0) { for (const x of [].concat(m.material)) x.dispose(); m.material = m.userData.m0; m.userData.m0 = null; }
}
function occClear() { for (const m of occOn.keys()) occFade(m, false); occOn.clear(); occHot.clear(); }
function occStep(dt) {
  if (!player || (W !== HUB && W !== OUTW && W !== FIELD && W !== RIVER) || shot || (cs && cs.cam)) { if (occOn.size) occClear(); return; }
  if (occW !== W) { occClear(); occList = null; }
  if ((occT -= dt) > 0) return; occT = .1;
  if (!occList || (occLT -= .1) <= 0) occCollect();
  const hits = new Set(), cp = camera.position;
  for (const [ox, y, oz] of [[0, .9, 0], [0, 1.75, 0], [-3.5, 1.2, 0], [3.5, 1.2, 0], [0, 1.2, -3.5], [0, 1.2, 3], [-3, 1.2, -3], [3, 1.2, -3]]) { const t = player.pos.clone(); t.x += ox; t.y += y; t.z += oz; const dir = t.sub(cp), d = dir.length(); occRay.set(cp, dir.normalize()); occRay.far = Math.max(.1, d - .6);
    for (const h of occRay.intersectObjects(occList, false)) if (occVis(h.object)) hits.add(h.object); }
  for (const [k, t] of occHot) if (t - .1 <= 0) occHot.delete(k); else occHot.set(k, t - .1);
  for (const m of hits) { if (occKey.has(m)) { occHot.set(occKey.get(m), .35); continue; } if (!occOn.has(m)) occFade(m, true); occOn.set(m, .35); }
  for (const [m, t] of occOn) if (!hits.has(m)) { if (t - .1 <= 0) { occFade(m, false); occOn.delete(m); } else occOn.set(m, t - .1); }
}
function updateCamera(dt) {
  meStep(performance.now() / 1000); miniStep(dt); goalStep(dt);
  rainStep(dt);
  if (shot) { shotStep(dt); return; }
  if (camFly) { flyStep(dt); return; }
  const tp = cs && cs.cam ? cs.cam : player.pos;
  if (camOver && mode !== 'battle' && mode !== 'intro' && mode !== 'talk') camOverSet(false);
  const far = !inFight(), ov = camOver && !far ? 2.4 : 1; // ngoài sân: camera cao, xa hơn để thấy các dãy nhà
  const crowd = far ? 0 : Math.min(5, onField() / 12); // trận càng đông camera càng lùi xa
  camPos.lerp(new V3(tp.x, (far ? 15 : 11.5 + crowd) * camZoom * ov + tp.y, tp.z + (far ? 18 : 14 + crowd * 1.2) * camZoom * ov), 1 - Math.exp(-5 * dt)); // góc máy cố định: luôn nhìn thẳng từ phía nam, không xoay theo chỗ đứng
  camLook.lerp(new V3(tp.x, 1 + tp.y * .8, tp.z), 1 - Math.exp(-6 * dt));
  camera.position.copy(camPos);
  if (shake > 0) camera.position.add(new V3(rand(-1, 1), rand(-1, 1), 0).multiplyScalar(shake * .35));
  camera.lookAt(camLook);
  occStep(dt);
}
let last = performance.now();
let slowT = 0;
function frame(now) {
  let dt = Math.min(.05, (now - last) / 1000);
  if (slowT > 0) { slowT -= dt; if (mode === 'battle') dt *= .3; }
  last = now;
  if (bannerT > 0 && (bannerT -= dt) <= 0) $('banner').classList.remove('show');
  if (blindT > 0 && (blindT -= dt) <= .7) $('blind').style.opacity = Math.max(0, blindT / .7);
  if (mode === 'talk') stepTalk(dt);
  if (mode === 'intro' && (introT -= dt) <= 0) endIntro();
  if (mode === 'hub') stepHub(dt);
  else if (mode === 'base') stepBase(dt);
  else if (mode === 'battle') stepBattle(dt);
  else for (const f of fighters) f.pose(dt);
  fxStep(dt); updateCamera(dt); gfxStep(dt);
  gfxRender();
  requestAnimationFrame(frame);
}

// ---------- Cảm ứng ----------
(function setupTouch() {
  const zone = $('stickZone'), base = $('stickBase'), knob = $('stickKnob');
  let sid = null, cx = 0, cy = 0;
  const move = (e) => {
    if (e.pointerId !== sid) return;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const l = Math.hypot(dx, dy), R = 55;
    touch.run = l > R * 1.3;
    if (l > R) { dx = dx / l * R; dy = dy / l * R; }
    knob.style.transform = `translate(${dx}px,${dy}px)`;
    touch.mx = dx / R; touch.mz = dy / R;
  };
  zone.addEventListener('pointerdown', (e) => {
    sid = e.pointerId; zone.setPointerCapture(sid);
    const r = base.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    move(e);
  });
  const up = (e) => { if (e.pointerId !== sid) return; sid = null; touch.mx = touch.mz = 0; touch.run = false; knob.style.transform = ''; };
  zone.addEventListener('pointermove', move);
  zone.addEventListener('pointerup', up);
  zone.addEventListener('pointercancel', up);
  for (const b of document.querySelectorAll('#btns .b')) {
    const k = b.dataset.k;
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.classList.add('on'); if (k === 'block') touch.block = true; else pressed['t_' + k] = true; });
    const off = () => { b.classList.remove('on'); if (k === 'block') touch.block = false; };
    b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off);
  }
  document.addEventListener('contextmenu', (e) => e.preventDefault());
})();

enterHub();
gfxApply();
requestAnimationFrame(frame);
window.__game = { RIVER, riverGo, riverGen, riverCls, camOverSet, get camOver() { return camOver; }, occCls, finishDefense, heirGo, earlyBossOk, throwTry, gprepGo, gprepGen, get gp() { return save.gp; }, FIELD, fieldFor, fieldPaint, get fieldNow() { return fieldNow; }, get camFly() { return camFly; }, CH, chOn, chView, chJump, chEnter, chCap, chCheck, chAskOpen, chOver, chYearEnd, chInit, tutOffer, endDay, get ydRaw() { return yDay(); }, get ldRun() { return ldRun; }, pheNameBox, phName, occStep, get occN() { return occOn.size; }, get occList() { return occList; }, joinClass, get sneak() { return sneak; }, sneakStart, sneakStep, toggleSolo, scaleEvTick, callWing, wingList, cycleOrder, hubScale, hoiEvTick, hoiSpots, hoiCoup, hoiLose, facWar, facWarEnd, brawlMenu, heistMenu, satMenu, tlParty, facLeader, hoiLock, softPath, diploMenu, startHubFight, tlDemand, classState, finalOpen, openBoard, persist, hoiInfo, hitTick, hitAny, hitOn, openMap, closeMap, stageSetup, spawnLife, areaAt, get HUB() { return HUB; }, get hubFight() { return hubFight; },
  get player() { return player; }, get fighters() { return fighters; }, get mode() { return mode; }, get W() { return W; }, ROOF, OUTW, cal, calStory, calView, yearTitle, get yDay() { return yDay(); }, closedNow, setTime, passHalf, get timeTxt() { return timeTxt(); },
  get battle() { return battle; }, renderer, scene, softPath, facLeader, get save() { return save; }, get alumMeet() { return alumMeet; }, alumToday, nemMenu, gdxStart, gdxAllies, gdxDue, gdxTell, gdxMeet, gdxMeetDue, gdxBosses, gdxRole, get gdxK() { return gdxK; }, get cs() { return cs; }, get shot() { return shot; }, shotEnd, flashEnd, campGo, outCls, finOpen, allyN, campMenu, roadMenu, ROADS, CAMP, CAMP_FIN, nemToday, albumView, respMenu, gwMenu, gwCls, openSelect, gbBoss, gbInfo, gbDone, gbTick, gbDaily, updateDecor, doorPrompt, CLASSES, CLS_ALL, HOME, D_DOORS, succCreate, homeRm, startBattle, alumChat, yearEnd, doors: HUB.doors, facMenu2, factionMenu, facTick, antiTick, baoMenu, baoFinish, tutOffer, vasTick, vassalMenu, councilStart, taxMenu, vasOrder, finalOpen, allyClsN, LONG, get classStateL() { return classState(LONG); }, facWar, raidTick2: () => raidTick(), wellMenu, councilEar, fadeFloors, shopMenu, uniMenu, uniPick, stepAlley, levelStep, startHubFight, finishHubFight, enterHub, get lootMesh() { return lootMesh; }, tryDoor, finishBattle, enterBase, enterHome, factionTick, invTick, passSlot, timeMenu, chatStart, endDay, homeAsk, gradEnding, remapIds, yearEnd, yearTick, yearInfo, hkMenu, hkCls, applyYear, sqMenu, get hkRing() { return hkRing; }, injure, injTick, grudgeMenu, grudgePick, grudgeSend, heroFit, nearHelpers, roadMenu, streetHub, get streetLts() { return streetLts; }, ROADS, outPaint, bagMenu, guardDrill, heroDaily, supplyTick, ambMenu, ambPick, ambSend, rivalAmb, campNext, ambCls, campMenu, campGo, outCls, get OUTW() { return OUTW; }, clsTick, creqStart, disputeMenu, partyMenu, baseDoorMenu, invBossDuel, favorStart, fhelpTick, dayTick, invMenu, invStart, invWave2, zoneBlock, openSkills, postsMenu, homeUpMenu, startTrain, openFund, raidTick, stuTick, students: () => stuNpcs, npcMenu2: (f) => npcMenu(f), get baseCls() { return baseCls; }, mainGoal, get goalArrow() { return goalArrow; }, get crowdK() { return crowdK; }, setCrowd: (k) => { crowdK = k; }, chainFirst, clsStage, get chainAcc() { return chainAcc; }, get chainStay() { return chainStay; }, openRep, closeRep, repTasks, creqGive, talkNext, npcMenu, openRank, rankList, startHubFight, rebuildHub, startDuel, duelFoe, diploMenu, accuseMenu, diploTick, moleTurn, openBoard, startBattle, CLASSES, facMenu, lifeG, updateDecor, dojoMenu, FINAL, FINAL_DOOR, openSelect, get desks() { return ARENA.desks; },
};
