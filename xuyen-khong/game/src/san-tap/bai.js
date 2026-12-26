/* Sân tập – ba bài của Phạm Ngũ Lão ở bãi tập Vạn Kiếp.
   Mỗi bài: dung(G) dựng sân; buoc[] lần lượt { loi, vao(G), kiem(G, dt) → true khi xong }; capNhat(G, dt) chạy suốt bài.
   G (từ san-tap.js): phong, ta (ngũ ta), dem (đếm sự kiện), taoTa, taoDich, nguDich, moc, moc2, nuoc(y), noi(câu), thua(lý do), thang(), ... */
import { NUOC, BEN } from './the-gioi.js';
import { songSot, kc } from './quan.js';
import { songTv, tam } from './ngu.js';

const conDich = (G) => G.dich().filter(songSot).length;
const gan = (u, x, z, r) => Math.hypot(u.root.position.x - x, u.root.position.z - z) < r;

export const BAI = [
  {
    ten: 'Bài 1 · Đánh tay', mo: 'Đỡ, gạt, né, phá Trụ và bắt sống. Một mình Phong với lính đóng giặc.',
    dung(G) { G.nuoc(-1.1); G.taoPhong(0, 6); },
    buoc: [
      { loi: 'Lính đóng giặc sẽ chém thường: vòng dưới chân hắn lóe <b>vàng</b>. Giữ <kbd>L</kbd> để đỡ. Đỡ đủ 3 đòn.', dem: ['do', 3],
        vao(G) { const g = G.taoDich('giacDao', 0, 2, null); g.batTu = 2; g.epNang = 0; g.skill = .2; g.satK = .3; G.dem.do = 0; } },
      { loi: 'Đỡ mãi thì hết Trụ. Bấm <kbd>L</kbd> <b>đúng lúc</b> lưỡi đao tới (vòng vàng vừa tắt) để <b>gạt</b>: giặc mất Trụ, cậu được Khí. Gạt 2 lần.', dem: ['gat', 2],
        vao(G) { G.dem.gat = 0; } },
      { loi: 'Vòng <b style="color:#ff5a3a">đỏ</b> là đòn nặng, đỡ không nổi. Bấm <kbd>Space</kbd> để né (hướng tuỳ <kbd>WASD</kbd>). Né 2 đòn đỏ.', dem: ['neDo', 2],
        vao(G) { G.dem.neDo = 0; G.dich().forEach((g) => (g.epNang = 1)); } },
      { loi: 'Giờ đánh thật: <kbd>J</kbd> đánh, <kbd>K</kbd> đánh mạnh, gạt để phá Trụ. Khi vòng hắn <b>trắng</b> (choáng), bấm <kbd>J</kbd> sát người để <b>bắt sống</b>.',
        vao(G) { G.dich().forEach((g) => { g.batTu = 0; g.epNang = .25; g.skill = .35; g.hp = g.hpMax; g.satK = .7; }); G.dem.bat = 0; },
        kiem: (G) => conDich(G) === 0,
        xong: (G) => G.noi(G.dem.bat ? 'Bắt sống được là có công. Giặc thật khai ra tin cho ta.' : 'Hạ được rồi. Lần sau thử bắt sống: tù binh khai tin, Mực ghi công.') },
      { loi: 'Ba tên cùng lên. Đừng hoảng: mỗi lúc chỉ hai tên dám chém, tên kia đứng vòng ngoài chờ lượt. Lùi, gạt, đánh từng tên.',
        vao(G) { for (const x of [-3, 0, 3]) { const g = G.taoDich(x ? 'giacDao' : 'giacGuom', x, 0, null); g.skill = .35; } },
        kiem: (G) => conDich(G) === 0 },
    ],
    het: 'Tay đã quen đao. Mai tập với cả ngũ.',
  },
  {
    ten: 'Bài 2 · Lệnh và đội hình', mo: 'Dẫn ngũ của mình: theo, giữ chỗ, hàng khiên chặn tên, xông, mũi giáo chặn kỵ, rút và hô.',
    dung(G) { G.nuoc(-1.0); G.taoPhong(0, 9); G.taoNguTa(0, 10.5); },
    buoc: [
      { loi: 'Đây là ngũ của cậu: Đá cầm chuỳ, ba khiên, hai giáo, một nỏ. Bấm <kbd>Z</kbd> (<b>Theo ta</b>) rồi dẫn cả ngũ tới <b>cờ vàng</b>.',
        vao(G) { G.moc.dat(9, 5); },
        kiem: (G) => gan(G.phong, 9, 5, 2.2) && songTv(G.ta).filter((u) => gan(u, 9, 5, 5.5)).length >= 6 && G.ta.lenh === 'theo' },
      { loi: 'Bấm <kbd>X</kbd> (<b>Giữ chỗ</b>): ngũ đứng lại giữ ở đây. Cậu tự đi sang <b>cờ đỏ</b>, ngũ không được đi theo.',
        vao(G) { G.moc.an(); G.moc2.dat(-4, 7); },
        kiem: (G) => G.ta.lenh === 'giu' && gan(G.phong, -4, 7, 2.2) && songTv(G.ta).every((u) => u.la === 1 || !u.cho || gan(u, u.cho.x, u.cho.z, 2.2)) },
      { loi: 'Cung thủ giặc bắn từ ngoài bãi! Về với ngũ, bấm <kbd>Z</kbd>, rồi <b>giữ <kbd>O</kbd></b> mở vòng lệnh (thời gian chậm lại) và chọn <b>Hàng khiên</b> (phím <kbd>2</kbd>). Đứng hàng đủ 8 giây.',
        vao(G) { G.moc2.an(); const n = G.nguDich({ ten: 'Cung thủ', lenh: 'giu', x: -2, z: -4.5, huong: 0 }); for (let i = 0; i < 3; i++) G.taoDich('giacCung', -4 + i * 2, -4.5, n); G.dem.khien = 0; },
        kiem: (G, dt) => { if (G.ta.doiHinh === 'hangKhien' && G.ta.trongHang > .6) G.dem.khien += dt; return G.dem.khien > 8; },
        tienDo: (G) => `${Math.min(8, G.dem.khien | 0)}/8 giây` },
      { loi: 'Tên cắm hết vào khiên. Giờ quay mặt về phía cung thủ, bấm <kbd>C</kbd> (<b>Xông</b>): ngũ đánh vào chỗ cậu đang nhìn. Đi cùng ngũ!',
        kiem: (G) => conDich(G) === 0 },
      { loi: 'Kỵ binh! Ngựa phi xuyên hàng sẽ quật ngã người. Mở vòng lệnh, chọn <b>Mũi giáo</b> (phím <kbd>3</kbd>) và quay mặt về phía ngựa. Giáo chặn được kỵ.',
        vao(G) { const n = G.nguDich({ ten: 'Kỵ binh', lenh: 'xung', x: -14, z: 12, co: false }); G.taoDich('ky', -14, 11, n); G.taoDich('ky', -14, 13, n); G.dem.chanKy = 0; },
        kiem: (G) => conDich(G) === 0, tienDo: (G) => `chặn được ${G.dem.chanKy} ngựa` },
      { loi: 'Tốt. Bấm <kbd>V</kbd> (<b>Rút</b>) cho ngũ về cạnh cậu, rồi bấm <kbd>H</kbd> hô <b>"Sát Thát!"</b> (tốn Khí) cho cả ngũ hăng lên.',
        vao(G) { G.dem.ho = 0; G.phong.khi = Math.max(G.phong.khi, 60); },
        kiem: (G) => G.dem.ho > 0 && G.ta.lenh === 'rut' },
    ],
    het: 'Ngũ biết nghe lệnh rồi. Ra trận thật, nhớ: giữ hàng thì sống.',
  },
  {
    ten: 'Bài 3 · Trận giả giữ bến', mo: 'Giữ bến tới khi nước lên ngập bãi. Giặc đổ bộ bốn đợt: lính đao, hàng khiên, cung + kỵ, đội trưởng.',
    dung(G) {
      G.nuoc(NUOC.RONG); G.taoPhong(0, 3.5); G.taoNguTa(0, 4.5); G.ta.lenh = 'giu'; G.ta.neo.set(0, 0, 1.8); G.ta.huong = Math.PI;
      G.batBen(); G.dem.dot = 0; G.dem.lanGuc = 0; G.thoiGian = 0;
    },
    buoc: [
      { loi: 'Nước đang ròng, giặc sẽ đổ bộ lên bãi. Giữ <b>bến</b> tới khi nước lên chạm vạch rêu ở cột đo (bên phải HUD). Giặc đứng trong bến mà không có ta là mất bến.',
        kiem: (G) => NUOC.y >= NUOC.LON - .02 || (G.dem.dot >= 4 && conDich(G) === 0),
        tienDo: (G) => `đợt ${G.dem.dot}/4` },
    ],
    capNhat(G, dt) {
      G.thoiGian += dt;
      G.nuoc(Math.min(NUOC.LON, NUOC.RONG + (NUOC.LON - NUOC.RONG) * G.thoiGian / 170));
      const t = G.thoiGian, D = G.dem;
      const lenThuyen = (x, loai, ten, opt = {}) => {
        const n = G.nguDich({ ten, lenh: opt.lenh || 'xong', dich: [BEN.x, BEN.z], doiHinh: opt.doiHinh, x, z: G.bo() - 1.5, huong: 0 });
        G.thuyen(x, () => loai.forEach((l, i) => G.taoDich(l, x + (i % 3 - 1) * 1.1, G.bo() - 1 - Math.floor(i / 3) * .9, n, i === 0)));
        return n;
      };
      if (D.dot === 0 && t > 3) { D.dot = 1; lenThuyen(-6, ['giacDao', 'giacGuom', 'giacDao', 'giacGuom'], 'Đợt 1'); G.noi('Thuyền giặc cập bãi trái! Giữ hàng, đừng đuổi xa.'); }
      if (D.dot === 1 && t > 40) { D.dot = 2; lenThuyen(6, ['hanKhien', 'hanKhien', 'hanKhien', 'hanKhien'], 'Hàng khiên', { lenh: 'tien', doiHinh: 'hangKhien' }); G.noi('Lính Hán xếp hàng khiên tiến lên. Đánh chính diện khó: cho Đá cầm chuỳ đập, hoặc vòng ra sau lưng chúng.'); }
      if (D.dot === 2 && t > 78) {
        D.dot = 3;
        const n = G.nguDich({ ten: 'Cung thủ', lenh: 'giu', x: 0, z: G.bo() - .5, huong: 0 }); G.thuyen(0, () => { for (let i = 0; i < 3; i++) G.taoDich('giacCung', -2 + i * 2, G.bo() - .6, n, i === 1); });
        const k = G.nguDich({ ten: 'Kỵ binh', lenh: 'xung', x: -15, z: 10, co: false }); G.taoDich('ky', -15, 9, k); G.taoDich('ky', -15, 11, k);
        G.noi('Cung thủ bắn từ mép nước, kỵ binh vòng bên trái! Hàng khiên chặn tên, mũi giáo chặn ngựa.');
      }
      if (D.dot === 3 && t > 112) { D.dot = 4; lenThuyen(-3, ['doiTruong', 'giacDao', 'giacGuom', 'giacDao'], 'Đội trưởng'); G.noi('Đội trưởng cầm chuỳ lên bờ. Hạ được hắn, cả bọn sẽ run.'); }
    },
    het: 'Nước lên ngập bãi, thuyền giặc không vào được nữa. Bến còn trong tay ta.',
  },
];
