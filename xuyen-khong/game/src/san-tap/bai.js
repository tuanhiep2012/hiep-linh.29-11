/* Sân tập – ba bài của Phạm Ngũ Lão ở bãi tập Vạn Kiếp.
   Mỗi bài: dung(G) dựng sân; buoc[] lần lượt { loi, vao(G), kiem(G, dt) → true khi xong }; capNhat(G, dt) chạy suốt bài.
   G (từ san-tap.js): phong, ta (ngũ ta), dem (đếm sự kiện), taoTa, taoDich, nguDich, moc, moc2, nuoc(y), noi(câu), thua(lý do), thang(), ... */
import { NUOC, BEN } from './the-gioi.js';
import { songSot, kc, nghe } from './quan.js';
import { songTv, tam, doiSk } from './ngu.js';

/* bài 4: thanh khe hở tăng theo sự kiện của hàng giặc */
let B4 = null;
nghe('ra', ({ u, att }) => {
  if (!B4 || u.ngu !== B4.hangGiac || B4.G.kheT > 0) return;
  if (u.la === 2) { B4.G.khe += att === B4.G.phong ? 55 : 40; B4.G.noi('Đội trưởng giặc ngã! Hàng giặc lung lay, khe hở mở rộng.'); }
  else B4.G.khe += 9;
});
nghe('quat', ({ v }) => { if (B4 && v.ngu === B4.hangGiac && B4.G.kheT <= 0) B4.G.khe += 9; });

const QUAN_GAN = (G, r) => G.dich().some((u) => u.tuong && songSot(u) && kc(u, G.phong) < r);
const conDich = (G) => G.dich().filter(songSot).length;
const gan = (u, x, z, r) => Math.hypot(u.root.position.x - x, u.root.position.z - z) < r;

export const BAI = [
  {
    ten: 'Bài 1 · Đánh tay', mo: 'Đỡ, gạt, né, phá Trụ và bắt sống. Một mình Phong với lính đóng giặc.',
    dung(G) { G.nuoc(-1.1); G.taoPhong(0, 6); },
    buoc: [
      { loi: 'Lính đóng giặc sẽ chém thường: vòng dưới chân hắn lóe <b>vàng</b>. Giữ <kbd>L</kbd> để đỡ. Đỡ đủ 3 đòn.', dem: ['do', 3],
        vao(G) { const g = G.taoDich('giacDao', 0, 2, null); g.batTu = 2; g.epNang = 0; g.skill = .2; g.satK = .3; g.ngoan = true; G.dem.do = 0; } },
      { loi: 'Đỡ mãi thì hết Trụ. Bấm <kbd>L</kbd> <b>đúng lúc</b> lưỡi đao tới (vòng vàng vừa tắt) để <b>gạt</b>: giặc mất Trụ, cậu được Khí. Gạt xong bấm <kbd>J</kbd> ngay là <b>phản đòn</b>. Gạt 2 lần.', dem: ['gat', 2],
        vao(G) { G.dem.gat = 0; } },
      { loi: 'Vòng <b style="color:#ff5a3a">đỏ</b> là đòn nặng, đỡ không nổi. Bấm <kbd>Space</kbd> để né (hướng tuỳ <kbd>WASD</kbd>). Né 2 đòn đỏ.', dem: ['neDo', 2],
        vao(G) { G.dem.neDo = 0; G.dich().forEach((g) => (g.epNang = 1)); } },
      { loi: 'Giờ đánh thật: <kbd>J</kbd><kbd>J</kbd><kbd>J</kbd> nối 3 nhịp, chen <kbd>K</kbd> sau nhịp nào ra <b>kết đòn</b> nấy, gạt để phá Trụ. Khi vòng hắn <b>trắng</b> (choáng), bấm <kbd>J</kbd> sát người để <b>bắt sống</b>.',
        vao(G) { G.dich().forEach((g) => { g.batTu = 0; g.epNang = .25; g.skill = .35; g.hp = g.hpMax; g.satK = .7; }); G.dem.bat = 0; },
        kiem: (G) => conDich(G) === 0,
        xong: (G) => G.noi(G.dem.bat ? 'Bắt sống được là có công. Giặc thật khai ra tin cho ta.' : 'Hạ được rồi. Lần sau thử bắt sống: tù binh khai tin, Mực ghi công.') },
      { loi: 'Ba tên cùng lên – giặc thật thì vây: tên chém trước mặt, tên kia vòng ra sau lưng (dấu <b style="color:#ff4a3a">!</b> là sắp đâm lén). Lùi cho cả ba ở trước mặt, gạt, đánh từng tên. Khí đủ 50 thì bấm <kbd>R</kbd> ra <b>chiêu</b>.',
        vao(G) { G.phong.hp = G.phong.hpMax; G.phong.tru = G.phong.truMax; for (const x of [-3, 0, 3]) { const g = G.taoDich(x ? 'giacDao' : 'giacGuom', x, 0, null); g.skill = .35; } },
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
        loai = loai.concat(Array(G.doKho.them).fill('giacDao'));
        G.thuyen(x, () => loai.forEach((l, i) => G.taoDich(l, x + (i % 3 - 1) * 1.1, G.bo() - 1 - Math.floor(i / 3) * .9, n, i === 0)));
        return n;
      };
      if (D.dot === 0 && t > 3) { G.banner('ĐỢT 1', 'Lính đao cập bãi trái'); D.dot = 1; lenThuyen(-6, ['giacDao', 'giacGuom', 'giacDao', 'giacGuom'], 'Đợt 1'); G.noi('Thuyền giặc cập bãi trái! Giữ hàng, đừng đuổi xa.'); }
      if (D.dot === 1 && t > 40) { G.banner('ĐỢT 2', 'Hàng khiên tiến lên'); D.dot = 2; lenThuyen(6, ['hanKhien', 'hanKhien', 'hanKhien', 'hanKhien'], 'Hàng khiên', { lenh: 'tien', doiHinh: 'hangKhien' }); G.noi('Lính Hán xếp hàng khiên tiến lên. Đánh chính diện khó: cho Đá cầm chuỳ đập, hoặc vòng ra sau lưng chúng.'); }
      if (D.dot === 2 && t > 78) {
        D.dot = 3; G.banner('ĐỢT 3', 'Cung thủ và kỵ binh');
        const n = G.nguDich({ ten: 'Cung thủ', lenh: 'giu', x: 0, z: G.bo() - .5, huong: 0 }); G.thuyen(0, () => { for (let i = 0; i < 3; i++) G.taoDich('giacCung', -2 + i * 2, G.bo() - .6, n, i === 1); });
        const k = G.nguDich({ ten: 'Kỵ binh', lenh: 'xung', x: -15, z: 10, co: false }); G.taoDich('ky', -15, 9, k); G.taoDich('ky', -15, 11, k);
        G.noi('Cung thủ bắn từ mép nước, kỵ binh vòng bên trái! Hàng khiên chặn tên, mũi giáo chặn ngựa.');
      }
      if (D.dot === 3 && t > 112) { G.banner('ĐỢT 4', 'Đội trưởng lên bờ'); D.dot = 4; lenThuyen(-3, ['doiTruong', 'giacDao', 'giacGuom', 'giacDao'], 'Đội trưởng'); G.noi('Đội trưởng cầm chuỳ lên bờ. Hạ được hắn, cả bọn sẽ run.'); }
    },
    het: 'Nước lên ngập bãi, thuyền giặc không vào được nữa. Bến còn trong tay ta.',
  },
  {
    ten: 'Bài 4 · Mũi xuyên', mo: 'Hai hàng giáp nhau. Chờ khe hở, dẫn ngũ thành mũi dùi xuyên trận, phá cận vệ rồi đấu tướng hoặc chém đổ cờ tiết chế.',
    khe: true, yaw: Math.PI / 2,
    dung(G) {
      G.nuoc(-1.1); G.taoPhong(9, 8); G.phong.huong = -Math.PI / 2; G.taoNguTa(10.6, 8); G.khe = 0; G.kheT = 0; G.thoiGian = 0;
      const cq = (vk, n) => Array(n).fill('cq:' + vk);
      const hangTa = G.nguTa({ ten: 'Hàng ta', x: 3, z: 8, huong: -Math.PI / 2, doiHinh: 'hangKhien', loai: [...cq('khienDao', 5), ...cq('mac', 3)] });
      hangTa.dich.set(-.6, 0, 8); hangTa.tocTien = .45;
      const hangGiac = G.nguDich({ ten: 'Hàng giặc', lenh: 'giu', x: -1.8, z: 8, huong: Math.PI / 2, doiHinh: 'hangKhien' });
      ['hanKhien', 'hanKhien', 'giacDao', 'hanKhien', 'doiTruong', 'giacGuom', 'giacDao', 'giacGuom'].forEach((l, i) => G.taoDich(l, -2.2 - Math.floor(i / 4), 6.2 + (i % 4) * 1.2, hangGiac, i === 0));
      const canVe = G.nguDich({ ten: 'Cận vệ', lenh: 'giu', x: -9, z: 8, huong: Math.PI / 2, doiHinh: 'vong', co: false });
      for (let i = 0; i < 4; i++) G.taoDich('canVe', -9 + Math.sin(i * 1.57) * 2, 8 + Math.cos(i * 1.57) * 2, canVe);
      const banDoanh = G.nguDich({ ten: 'Bản doanh', lenh: 'giu', x: -9, z: 8, huong: Math.PI / 2, doiHinh: 'hangBan', co: false });
      G.taoDich('tuongGiac', -9, 8, banDoanh);
      G.coChe(-11.4, 8);
      B4 = { G, hangTa, hangGiac, canVe, kyRa: false };
    },
    buoc: [
      { loi: 'Hai hàng đang giáp nhau. Ngũ của cậu là <b>mũi dùi</b>: đứng sau hàng ta, <b>chờ khe hở</b> (thanh trên đầu màn hình). Khe mở nhanh hơn khi hàng ta đè được giặc, khi kỵ ta đánh sườn, và nhất là khi cậu chen vào <b>hạ đội trưởng giặc</b> (cầm chuỳ, đứng hàng sau).',
        vao(G) { G.kheT = 0; B4.hangGiac.doiHinh = 'hangKhien'; },
        kiem: (G) => G.khe >= 100, tienDo: (G) => `khe ${Math.min(100, G.khe | 0)}%` },
      { loi: 'KHE MỞ! Mở vòng lệnh chọn <b>Mũi giáo</b> (<kbd>3</kbd>), quay mặt về <b>cờ đen</b> của tướng giặc rồi <b>Xông</b> (<kbd>C</kbd>). Chạy cùng ngũ, ai rời mũi sẽ bị bỏ lại. Khe chỉ mở ít giây!',
        vao(G) { G.kheT = 18; B4.hangGiac.doiHinh = 'tan'; doiSk(B4.hangGiac, -15); G.toanCanh(tam(B4.hangGiac), 'KHE MỞ!', 'Phạm Ngũ Lão: "Hàng giặc thưa rồi. Mũi giáo, xông thẳng vào cờ!"'); },
        kiem: (G) => !!G.dem.tuongRa || G.coDo || QUAN_GAN(G, 5), xong(G) { G.kheT = 0; }, tienDo: (G) => G.kheT > 0 ? `còn ${Math.ceil(G.kheT)} s` : '' },
      { loi: 'Cận vệ vây quanh tướng. Phá vòng cận vệ, hoặc vòng ra sau <b>chém cờ tiết chế</b> (cột cờ đen; ném đá <kbd>F</kbd> cũng trúng).',
        kiem: (G) => songTv(B4.canVe).length === 0 || G.coDo || !!G.dem.tuongRa, tienDo: () => `cận vệ còn ${songTv(B4.canVe).length}` },
      { loi: 'Đến lúc rồi. Đứng sát tướng bấm <kbd>E</kbd> để <b>thách đấu tay đôi</b> (hai quân lùi thành vòng, không ai chen vào), hoặc <b>chém đổ cờ tiết chế</b>.',
        kiem: (G) => !!G.dem.tuongRa || G.coDo,
        xong(G) {
          const t = G.dich().find((u) => u.tuong);
          if (G.dem.tuongRa) G.toanCanh(t ? t.root.position : tam(B4.hangGiac), 'TƯỚNG GIẶC BỊ HẠ!', G.dem.dauTuong ? 'Mực: "Đấu tướng giữa trận, thắng trước mặt hai quân. Cái này phải chép thật to."' : 'Phạm Ngũ Lão: "Tướng ngã thì cả cánh như rắn mất đầu."');
          else G.toanCanh(G.phong.root.position, 'CỜ TIẾT CHẾ ĐỔ!', 'Phạm Ngũ Lão: "Không thấy cờ, quân giặc không biết nghe ai nữa."');
          G.dem.t4 = 0;
        } },
      { loi: 'Giặc vỡ trận! Để chúng chạy, đừng đuổi xuống bãi bùn. Gom ngũ lại (<kbd>Z</kbd>).',
        kiem: (G, dt) => (G.dem.t4 += dt) > 5 },
    ],
    capNhat(G, dt) {
      G.thoiGian += dt;
      const { hangTa, hangGiac } = B4;
      if (G.thoiGian > 4 && hangTa.lenh === 'giu') hangTa.lenh = 'tien';
      if (G.kheT <= 0 && G.buoc === 0) {
        const giap = songTv(hangTa).some((u) => songTv(hangGiac).some((v) => kc(u, v) < 2.6));
        G.khe += dt * ((giap ? 1.5 : 0) + (hangTa.sk > hangGiac.sk + 10 ? .8 : 0));
        if (!B4.kyRa && G.thoiGian > 28) {
          B4.kyRa = true; const k = G.nguTa({ ten: 'Kỵ ta', x: -3, z: 14.5, huong: Math.PI, loai: ['kyTa', 'kyTa'], co: false }); k.kyMuc = hangGiac;
          G.noi('Kỵ ta phi ra đánh sườn hàng giặc! Hàng giặc phải xoay sang đỡ.');
        }
        if (G.phong.root.position.x < -3.8 && !G.dem.traiLenh) { G.dem.traiLenh = 1; G.noi('Phạm Ngũ Lão: "Chưa có khe mà xông là nộp mạng!" (sổ công ghi: trái lệnh)'); }
      }
      if (G.kheT > 0 && G.buoc === 1) {
        G.kheT -= dt;
        if (G.kheT <= 0) { G.khe = 35; G.noi('Khe khép lại! Mở <b>Vòng tròn</b> (<kbd>5</kbd>) rồi <b>Rút</b> (<kbd>V</kbd>) về sau hàng ta, chờ khe lần nữa.'); G.veBuoc(0); }
      }
      if (hangTa.chay) G.thua('Hàng ta vỡ trước khi mũi xuyên kịp đánh.');
    },
    het: 'Mũi xuyên thành. Nhớ ba điều: chờ khe, xé thẳng, đừng để ai rơi lại sau mũi.',
  },
  {
    ten: 'Bài 5 · Đấu loạn', mo: 'Một mình giữa bốn đợt giặc khôn: vây sau lưng, khiên che cho đao, cung rình lúc cậu bận, đội trưởng hô vây. Nghỉ lấy sức giữa các đợt.',
    dung(G) { G.nuoc(-1.0); G.taoPhong(0, 6); G.dem.dot = 0; G.dem.nghi = 2.5; G.phong.khi = 30; },
    buoc: [
      { loi: 'Phạm Ngũ Lão: "Ra trận không ai đánh lần lượt với cậu. Đứng giữa là bị bọc. Lùi cho cả bọn ở trước mặt, nhìn dấu <b style=\"color:#ff4a3a\">!</b> là có đứa sắp đâm lén."',
        kiem: (G) => G.dem.dot >= 4 && G.dem.nghi < 0 && conDich(G) === 0,
        tienDo: (G) => (G.dem.nghi > 0 && G.dem.dot < 4 ? `nghỉ ${Math.ceil(G.dem.nghi)}s` : `đợt ${G.dem.dot}/4 · còn ${conDich(G)}`) },
    ],
    capNhat(G, dt) {
      const D = G.dem, p = G.phong, them = G.doKho.them;
      if (D.nghi > 0) {   // nghỉ lấy sức giữa hai đợt
        D.nghi -= dt;
        if (songSot(p)) { p.hp = Math.min(p.hpMax, p.hp + p.hpMax * .04 * dt); p.the = Math.min(p.theMax || 100, p.the + 30 * dt); }
        if (D.nghi <= 0 && D.dot < 4) {
          D.dot++; D.nghi = -1;
          const DOT = [
            ['giacDao', 'giacGuom', 'giacDao', 'giacGuom'],
            ['hanKhien', 'hanKhien', 'giacDao', 'giacDao'],
            ['giacCung', 'giacCung', 'giacGuom', 'giacGuom'],
            ['doiTruong', 'giacDao', 'hanKhien', 'giacGuom'],
          ][D.dot - 1].concat(Array(them).fill(D.dot === 3 ? 'giacGuom' : 'giacDao'));
          const CAU = ['Đao, gươm – chúng sẽ chia nhau vòng ra sau lưng.', 'Khiên giữ chân, đao chém sườn. Hạ đao trước, hoặc đánh mạnh phá khiên.', 'Cung chờ lúc cậu bận đỡ mới bắn. Áp sát cung thủ!', 'Đội trưởng hô vây và có chiêu. Hạ hắn, cả bọn hoảng.'];
          const n = G.nguDich({ ten: 'Đợt ' + D.dot, lenh: 'san', x: 0, z: -1, co: D.dot === 4 });
          DOT.forEach((l, i) => { const a = -1.1 + i * (2.2 / Math.max(1, DOT.length - 1)), r = l === 'giacCung' ? 9 : 7; G.taoDich(l, p.root.position.x + Math.sin(a) * r, Math.max(-4, p.root.position.z - Math.cos(a) * r), n, i === 0 && D.dot === 4); });
          G.banner(`ĐỢT ${D.dot}`, CAU[D.dot - 1]);
        }
        return;
      }
      if (conDich(G) === 0 && D.dot > 0) {
        if (D.dot < 4) { D.nghi = 8; G.banner('NGHỈ LẤY SỨC', 'Hồi máu, thể lực. Đợt sau đông hơn.'); }
        else D.nghi = -2;
      }
    },
    het: 'Đánh đông không phải đánh từng đứa. Lưng luôn có đất, mắt luôn đếm người.',
  },
];
