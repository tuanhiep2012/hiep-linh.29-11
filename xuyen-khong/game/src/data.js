/* Bản thử đánh nhau – số liệu lấy theo GDD (§3, §4) và hồ sơ nhân vật (chars-data.js). */

// Chỉ số: [Máu, Lực, Tốc, Lì]
// ai = hồ sơ AI đồng đội (src/dong-doi.js): vitri truoc|sau|xa|ngoai · chon dong|gan|nga · ne = tỉ lệ né · nhip = [giây giữa 2 đòn, ngẫu nhiên thêm] · tai = tài riêng (huc|flash|keo)
export const HEROES = {
  phong: {
    n: 'Phong', nick: 'Bá Vương', st: [160, 12, 11, 10], face: '#c8141d',
    look: { h: 1, w: 1, skin: '#e0b08a', hair: '#141218', hs: 'spiky', top: '#f2ede0', topT: 'tee', pants: '#1f2a4a', shoes: '#f2ede0', acc: ['band:#c8141d', 'wrist:#c8141d'], pat: 'print:#c8141d', layer: ['patch:#4f6b8a', 'tied:#c8141d'] },
    lines: { ra: 'Đánh đúng người thôi.', cuu: 'Tao đây.', guc: '…Chưa xong đâu.', ha: 'Một.' },
  },
  khai: {
    n: 'Khải', nick: 'Phù Sa', st: [190, 13, 7, 13], face: '#8a6a4a',
    look: { h: 1.1, w: 1.2, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#8a6a4a', topT: 'tank', pants: '#3a3a40', shoes: '#2a2a2e', acc: ['towel:#e0dcd4', 'chain'], layer: ['gloves:#2a2a2e', 'rolled'] },
    lines: { ra: 'Đếm đi, hôm nay tao hạ nhiều hơn.', cuu: 'Nằm xuống, thằng Bá Vương!', guc: 'Tao… chỉ trượt chân thôi…', ha: 'Cộng một vào bảng!' },
    combo: { id: 'songson', n: 'SONG SƠN', d: 'Hai người cùng húc, hất văng cả hàng.' },
    ai: { vitri: 'truoc', chon: 'dong', ne: .35, nhip: [.45, .3], tai: 'huc' },
  },
  khoa: {
    n: 'Khoa', nick: 'Kính', st: [110, 8, 10, 7], face: '#4f6b8a',
    look: { h: 0.96, w: 0.88, skin: '#e0b08a', hair: '#3a2a1a', hs: 'side', top: '#e0dcd4', topT: 'shirt', pants: '#4f6b8a', shoes: '#5a5048', acc: ['glasses', 'bag:#3a4a2a'], layer: ['patch:#c9b57a', 'backpack:#6f8f5a'] },
    lines: { ra: 'Tớ đứng sau. Nhưng tớ thấy hết.', cuu: 'Sau lưng mày kìa!', guc: 'Kính… kính tao đâu…', ha: 'Đúng như tớ tính.' },
    combo: { id: 'kinhlup', n: 'KÍNH LÚP', d: '3 đòn kế tiếp của Phong chí mạng.' },
    ai: { vitri: 'sau', chon: 'nga', ne: .9, nhip: [.8, 0] },
  },
  mai: {
    n: 'Mai', nick: '', st: [100, 6, 12, 6], face: '#2f74a8',
    look: { h: .94, w: .9, skin: '#f0c9a0', hair: '#2a1c14', hs: 'pony', top: '#2f74a8', topT: 'tee', jk: '#e0dcd4', pants: '#2a3a5a', shoes: '#f2ede0', acc: ['cam', 'cap:#e8501c'], pat: 'print:#f2ede0', hoodJk: true, layer: ['pouch:#c9b57a'] },
    lines: { ra: 'Cười lên nào – à thôi, đánh đi.', cuu: 'Nhắm mắt lại!', guc: 'Máy ảnh… đừng vỡ…', ha: 'Tấm này đặt tên "Gục".' },
    combo: { id: 'khoanhkhac', n: 'KHOẢNH KHẮC', d: 'Chậm thời gian 3 giây, tự chụp một tấm vào nhật ký.' },
    ai: { vitri: 'xa', chon: 'gan', ne: .6, nhip: [.7, .3], tai: 'flash' },
  },
  vy: {
    n: 'Vy', nick: 'Gió', st: [110, 8, 15, 7], face: '#2f9e4e',
    look: { h: .97, w: .82, skin: '#f0c9a0', hair: '#141218', hs: 'bun', top: '#2f9e4e', topT: 'tee', pants: '#2a2a2e', shoes: '#e8501c', acc: ['band:#2f9e4e'], pat: 'print:#f2ede0', layer: ['backpack:#e87a9a', 'rolled'] },
    lines: { ra: 'Ai gục thì gọi tớ!', cuu: 'Tớ kéo cậu ra!', guc: 'Chân… chuột rút…', ha: 'Nhanh hơn gió!' },
    combo: { id: 'gioloc', n: 'GIÓ LỐC', d: 'Cả đoàn tăng tốc 8 giây.' },
    ai: { vitri: 'ngoai', chon: 'gan', ne: .7, nhip: [.4, .25], tai: 'keo' },
  },
  hung: {
    n: 'Hùng', nick: 'Trâu Cày', st: [180, 12, 8, 12], face: '#4f6b8a',
    look: { h: 1.06, w: 1.18, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#4f6b8a', topT: 'ao', pants: '#2a2a2e', shorts: true, shoes: '#5a5048', acc: ['towel:#c9b57a', 'nonla'], layer: ['patch:#c9b57a', 'shoulder:#c9b57a', 'flip'] },
    lines: { ra: 'Để tao.', cuu: 'Bám vào vai tao!', guc: 'Trâu… còn chưa về…', ha: 'Kéo lê!' },
    // tài: tóm địch sát bên rồi kéo lê quật đi (dùng chung tài 'quat' – kéo đổ vật nặng)
    ai: { vitri: 'truoc', chon: 'gan', ne: .2, nhip: [.6, .3], tai: 'quat' },
  },
  dai: {
    n: 'Đại', nick: 'Lưu Ban', st: [210, 9, 7, 15], face: '#c9a23a',
    look: { h: 1.02, w: 1.3, skin: '#c98f5a', hair: '#141218', hs: 'curly', top: '#c9a23a', topT: 'tee', pants: '#3a3a40', shorts: true, shoes: '#8a6a4a', acc: ['belly', 'nonla'], pat: 'print:#7a2420', layer: ['flip', 'pouch:#8a6a4a'] },
    lines: { ra: 'Đánh xong cho tao ngủ là được.', cuu: 'Đứng dậy, tao đỡ cho!', guc: 'Cho tao… ngủ tí…', ha: 'Khiên thịt đây!' },
    // tài: lao vào đỡ đòn thay Phong khi có địch sắp đánh trúng Phong
    ai: { vitri: 'truoc', chon: 'gan', ne: .1, nhip: [.8, .4], tai: 'khien' },
  },
  quan: {
    n: 'Quân', nick: 'Shipper', st: [120, 9, 14, 8], face: '#f0a020',
    look: { h: .98, w: .95, skin: '#d9a77c', hair: '#141218', hs: 'short', top: '#f0a020', topT: 'jacket', jk: '#f0a020', pants: '#2a2a2e', shoes: '#3a3a40', acc: ['cap:#f0a020', 'bag:#f0a020'], trim: '#141218', layer: ['gloves:#2a2a2e'] },
    lines: { ra: 'Giao hàng tận nơi!', cuu: 'Em ra sau lưng nó!', guc: 'Hỏng xe rồi…', ha: 'Đơn này xong.' },
    combo: { id: 'giaohang', n: 'GIAO HÀNG NHANH', d: 'Đưa Phong lướt ra sau lưng địch mạnh nhất, 2 đòn chí mạng.' },
    ai: { vitri: 'ngoai', chon: 'gan', ne: .8, nhip: [.8, .4], tai: 'saulung' },
  },
  trang: {
    n: 'Trang', nick: 'Lớp Trưởng', st: [110, 7, 10, 8], face: '#b8a0d8',
    look: { h: .96, w: .92, skin: '#f0c9a0', hair: '#141218', hs: 'long', top: '#b8a0d8', topT: 'shirt', pants: '#1f2a4a', shoes: '#2a2a2e', acc: ['glasses', 'watch'], layer: ['sling:#8a6a4a'] },
    lines: { ra: 'Điểm danh!', cuu: 'Đứa nào gục, lại đây!', guc: 'Ghi sổ… tao gục…', ha: 'Gạch tên.' },
    combo: { id: 'diemdanh', n: 'ĐIỂM DANH', d: 'Hồi 30% máu cho cả đoàn quanh Phong.' },
    ai: { vitri: 'sau', chon: 'gan', ne: .7, nhip: [1, .5], tai: 'diemdanh' },
  },
  tuan: { n: 'Tuấn', nick: 'Chợ Đêm', st: [170, 12, 10, 11], face: '#5a2a6a', khach: true,
    look: { h: 1.04, w: 1.1, skin: '#d9a77c', hair: '#141218', hs: 'side', top: '#5a2a6a', topT: 'shirt', pants: '#141218', shoes: '#8a6a4a', acc: ['chain', 'watch'], pat: 'floral:#c9a23a', layer: ['pouch:#141218'] },
    lines: { ra: 'Chợ này ai đánh thắng thì nói.', ha: 'Được!' },
  },
  teo: {
    n: 'Tèo', nick: 'Đò Ngang', st: [170, 11, 10, 11], face: '#2f74a8', quet: true,
    look: { h: 1.04, w: 1.0, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#e0dcd4', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#5a5048', acc: ['band:#2f74a8'], layer: ['rolled', 'flip'] },
    lines: { ra: 'Đứng vững. Tao quét ba lần.', ha: 'Đò Ngang!' },
  },
  sam: {
    n: 'Sấm', nick: 'Đèo', st: [190, 13, 13, 11], face: '#c8141d',
    look: { h: 1.0, w: .95, skin: '#c98f5a', hair: '#e8501c', hs: 'spiky', top: '#141218', topT: 'jacket', jk: '#c8141d', pants: '#141218', shoes: '#141218', acc: ['goggles'], pat: 'print:#c8141d', hoodJk: true, layer: ['gloves:#141218', 'kneepad:#141218'] },
    lines: { ra: 'Đua bằng xe thì mày ăn may.', cuu: 'Đứng lên!', guc: 'Xe tao…', ha: 'Xoay!' },
    ai: { vitri: 'truoc', chon: 'gan', ne: .5, nhip: [.5, .25] },
  },
  bao: {
    n: 'Bảo', nick: 'Võ Đường', st: [200, 12, 10, 14], face: '#f2ede0',
    look: { h: 1.02, w: 1.0, skin: '#c98f5a', hair: '#141218', hs: 'bun', top: '#f2ede0', topT: 'ao', pants: '#141218', shoes: '#141218', acc: ['band:#141218'], layer: ['sash:#c8141d'] },
    lines: { ra: 'Nước thác rơi từ trên xuống.', ha: 'Được.' },
  },
  apao: {
    n: 'A Páo', nick: 'Sơn Dương', st: [110, 8, 15, 7], face: '#c8382a',
    look: { h: .82, w: .8, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#2a2a3a', topT: 'ao', pants: '#2a2a3a', shoes: '#5a5048', acc: ['band:#c8382a'], layer: [] },
    lines: { ra: 'Em nhảy trước nhé!', cuu: 'Anh ơi đứng dậy!', guc: 'Dê ơi…', ha: 'Như đuổi dê!' },
    ai: { vitri: 'ngoai', chon: 'gan', ne: .7, nhip: [.45, .25], tai: 'de' },
    combo: { id: 'songphi', n: 'SONG PHI DỐC', d: 'Cùng A Páo bật nhảy đá từ trên cao xuống giữa đám địch đông nhất: hạ gục cả vòng.' },
  },
  minh: {
    n: 'Minh', nick: 'Máy Tính', st: [100, 7, 9, 7], face: '#2a3a5a',
    look: { h: .98, w: .92, skin: '#f0c9a0', hair: '#141218', hs: 'side', top: '#f2ede0', topT: 'vest', jk: '#2a3a5a', main: '#2a3a5a', pants: '#2a2a2e', shoes: '#141218', acc: ['glasses', 'badge', 'bag:#2a2a2e'], layer: ['backpack:#2a3a5a'] },
    lines: { ra: 'Trùm ở hướng ba giờ!', cuu: 'Anh ơi, khởi động lại đi!', guc: 'Lỗi… hệ thống…', ha: 'Xoá!' },
    ai: { vitri: 'sau', chon: 'nga', ne: .8, nhip: [.9, .4], tai: 'danhdau' },
  },
  hai: {
    n: 'Hải', nick: 'Cá Đuối', st: [150, 11, 10, 10], face: '#e8501c',
    look: { h: 1.0, w: 1.0, skin: '#a8703f', hair: '#2a1c14', hs: 'short', top: '#e8501c', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: ['towel:#e0dcd4', 'wrist:#c9a23a'], pat: 'stripe:#f2ede0', layer: ['flip'] },
    lines: { ra: 'Sóng lên rồi.', cuu: 'Anh, đứng dậy.', guc: 'Gió đổi rồi…', ha: 'Xuống biển mà tỉnh.' },
    ai: { vitri: 'truoc', chon: 'gan', ne: .4, nhip: [.55, .25], tai: 'uot' },
  },
  long: {
    n: 'Long', nick: 'Hắc Long', st: [200, 14, 10, 13], face: '#7a2420',
    look: { h: 1.12, w: 1.02, skin: '#e0b08a', hair: '#141218', hs: 'undercut', top: '#7a2420', topT: 'shirt', main: '#141218', pants: '#141218', shoes: '#141218', acc: ['scar', 'chain:#e0dcd4', 'ring:#e0dcd4', 'watch:#e0dcd4'], pat: 'plain', layer: ['untuck', 'drape:#141218'] },
    lines: { ra: 'Tránh ra.', cuu: 'Đứng lên. Chưa xong đâu.', guc: 'Hừ…', ha: 'Long Trảo!' },
    ai: { vitri: 'truoc', chon: 'manh', ne: .5, nhip: [.45, .2], tai: 'trao' },
  },
  na: {
    n: 'Na', nick: 'Sóng Dữ', st: [150, 11, 13, 9], face: '#2f74a8', cat: true,
    look: { h: .98, w: .95, skin: '#a8703f', hair: '#141218', hs: 'pony', top: '#e8501c', topT: 'tank', pants: '#2a3a5a', shoes: '#3a3a40', acc: ['scarf:#2f74a8', 'wrist:#2f74a8'], pat: 'stripe:#2f74a8', layer: ['rolled', 'flip'] },
    lines: { ra: 'Đứng trên cát mà như đứng trên ruộng hả?', cuu: 'Dậy! Bến chưa mất!', guc: 'Hông được…', ha: 'Sóng!' },
    ai: { vitri: 'truoc', chon: 'gan', ne: .5, nhip: [.5, .25], giu: 6 },
  },
  cuong: { n: 'Cường Mập', st: [200, 10, 7, 12], face: '#2a2a2e', khach: true,
    look: { h: 1.05, w: 1.35, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#2a2a2e', topT: 'tank', pants: '#2a3a5a', shoes: '#2a2a2e', acc: ['belly', 'chain:#c9a23a'], layer: ['flip', 'pouch:#8a6a4a'] },
    lines: { ra: 'Dọn sạch!', ha: 'Dọn!' } },
  saulo: { n: 'Sáu Lò', st: [160, 9, 7, 10], face: '#2a3a5a', khach: true, look: { h: .95, w: 1.1, skin: '#c98f5a', hair: '#5a5048', hs: 'bald', top: '#e0dcd4', topT: 'ao', pants: '#3a3a40', shoes: '#3a4a2a', acc: ['apron:#2a3a5a'], layer: ['rolled', 'boots:#6f8f5a'] },
    lines: { ra: 'Tụi bây đâu! Ra hết đây!', ha: 'Dọn!' } },
  batu: { n: 'Bà Tư Cảng', st: [260, 12, 8, 14], face: '#7a2420', khach: true, look: { h: .98, w: 1.2, skin: '#c98f5a', hair: '#141218', hs: 'bun', top: '#7a2420', topT: 'ao', pants: '#141218', shoes: '#c9a23a', acc: ['chain', 'watch', 'glasses:#141218'], pat: 'floral:#c9a23a', layer: ['shoulder:#c9a23a'] },
    lines: { ra: 'Còn bọn đi xe máy?', ha: 'Đánh!' } },
  ongnam: { n: 'Ông Năm Lưới', st: [60, 1, 6, 5], face: '#e0dcd4', khach: true,
    look: { h: .92, w: .95, skin: '#a8703f', hair: '#e0dcd4', hs: 'short', top: '#e0dcd4', topT: 'ao', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: ['nonla', 'beard'], layer: ['flip'] },
    lines: { ra: 'Thuyền ông không ai được đụng.' } },
  anhemlong: { n: 'Anh em của Long', st: [130, 10, 9, 9], face: '#141218', khach: true,
    look: { h: 1.04, w: 1.05, skin: '#d9a77c', hair: '#141218', hs: 'short', top: '#141218', topT: 'jacket', jk: '#141218', pants: '#2a2a2e', shoes: '#141218', acc: ['chain'], layer: [] },
    lines: { ra: 'Đại ca Long bảo đánh thì đánh.', ha: 'Biến!' },
    ai: { vitri: 'truoc', chon: 'gan', ne: .3, nhip: [.7, .3] } },
  tnbc: { n: 'Thanh niên Bản Cao', st: [120, 9, 9, 8], face: '#2a2a3a', khach: true,
    look: { h: 1, w: 1, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#2a2a3a', topT: 'ao', pants: '#2a2a3a', shoes: '#5a5048', acc: ['towel:#4f6b8a'], layer: [] },
    lines: { ra: 'Cầu này bọn em giữ cùng.', ha: 'Về đi!' },
    ai: { vitri: 'truoc', chon: 'gan', ne: .3, nhip: [.8, .35] } },
  loi: { n: 'Anh Lợi', st: [60, 1, 6, 4], face: '#6f8f5a', khach: true,
    look: { h: 1, w: 1, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#6f8f5a', topT: 'ao', pants: '#3a3a40', shoes: '#5a5048', acc: ['nonla'] },
    lines: { ra: 'Không ký!' } },
  // Chặng 4 – đại chiến khu trọ: viện binh (khách, giữ chỗ quanh nơi vào sân – ai.giu)
  sv: { n: 'Sinh viên khu trọ', st: [90, 6, 9, 6], face: '#e0dcd4', khach: true, look: { h: .97, w: .92, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#e0dcd4', topT: 'tee', pants: '#2a3a5a', shoes: '#f2ede0', acc: ['glasses'], layer: [] },
    lines: { ra: 'Không ai ra!', ha: 'Về đi!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .3, nhip: [.9, .4], giu: 4 } },
  trailang: { n: 'Trai làng Bến Đò', st: [120, 9, 9, 8], face: '#2f74a8', khach: true, look: { h: 1, w: 1, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#e0dcd4', topT: 'tee', pants: '#2a2a2e', shoes: '#3a3a40', acc: [], layer: ['flip'] },
    lines: { ra: 'Làng Bến Đò lên phố!', ha: 'Về bãi bồi mà đánh!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .3, nhip: [.8, .35], giu: 6 } },
  tnben: { n: 'Thanh niên bến cá', st: [125, 10, 9, 8], face: '#2f74a8', khach: true, look: { h: 1, w: 1, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2f74a8', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: ['flip'] },
    lines: { ra: 'Bến cá tới!', ha: 'Sóng!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .35, nhip: [.8, .35], giu: 6 } },
  duadeo: { n: 'Đoàn đua đèo', st: [130, 11, 12, 8], face: '#c8141d', khach: true, look: { h: 1, w: .95, skin: '#c98f5a', hair: '#141218', hs: 'spiky', top: '#141218', topT: 'jacket', jk: '#c8141d', pants: '#141218', shoes: '#141218', acc: [], layer: ['gloves:#141218'] },
    lines: { ra: 'Ngã ba này dốc không bằng đèo!', ha: 'Xoay!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .5, nhip: [.6, .3], giu: 6 } },
  hoctro: { n: 'Học trò võ đường', st: [110, 9, 10, 9], face: '#f2ede0', khach: true, look: { h: .92, w: .9, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#f2ede0', topT: 'ao', pants: '#141218', shoes: '#141218', acc: [], layer: ['sash:#c8141d'] },
    lines: { ra: 'Thế đứng!', ha: 'Được!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .4, nhip: [.7, .3], giu: 5 } },
  nguoichoTa: { n: 'Người chợ đêm', st: [110, 9, 9, 8], face: '#8a5ab8', khach: true, look: { h: 1, w: 1, skin: '#d9a77c', hair: '#141218', hs: 'side', top: '#8a5ab8', topT: 'tee', pants: '#2a2a2e', shoes: '#3a3a40', acc: [], layer: ['flip'] },
    lines: { ra: 'Chợ đóng một tối!', ha: 'Đền bằng việc!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .3, nhip: [.8, .35], giu: 6 } },
  truongcu: { n: 'Đàn em trường cũ', st: [105, 8, 9, 7], face: '#8a5ab8', khach: true, look: { h: 1, w: 1, skin: '#d9a77c', hair: '#141218', hs: 'buzz', top: '#2a2a2e', topT: 'tee', pants: '#2a2a2e', shoes: '#3a3a40', acc: [], layer: ['flip'] },
    lines: { ra: 'Bầy Đàn ra đường!', ha: 'Bá Vương!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .3, nhip: [.8, .35], giu: 6 } },
  khanh: { n: 'Khánh', nick: 'Lớp Trưởng', st: [120, 8, 9, 9], face: '#2a3a5a', khach: true, look: { h: 1, w: .92, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#e0dcd4', topT: 'shirt', pants: '#2a3a5a', shoes: '#141218', acc: ['glasses'], layer: [] },
    lines: { ra: 'Lính phía sau, theo tao! Vào vòng sáng!', ha: 'Đứng thành hàng!' }, ai: { vitri: 'sau', chon: 'gan', ne: .5, nhip: [1, .5], tai: 'vongsang', giu: 5 } },
  cuongbd: { n: 'Cường', nick: 'Bầy Đàn', st: [160, 10, 8, 10], face: '#8a5ab8', khach: true, look: { h: 1.02, w: 1.15, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#8a5ab8', topT: 'tee', pants: '#2a2a2e', shoes: '#f2ede0', acc: ['apron:#e0dcd4'], layer: ['flip'] },
    lines: { ra: 'Bầy Đàn đông nhất phố!', ha: 'Bầy Đàn!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .3, nhip: [.8, .35], tai: 'goithem', giu: 6 } },
  // 5.5b – Bãi Gió cùng đêm: người chơi điều khiển đội trưởng Thạch
  thach: { n: 'Thạch', nick: 'Đội trưởng', st: [190, 12, 10, 12], face: '#1f3a6a',
    look: { h: 1.06, w: 1.1, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#1f3a6a', topT: 'shirt', pants: '#1f3a6a', shoes: '#141218', acc: ['badge', 'watch'], layer: ['gloves:#141218'] },
    lines: { ra: 'Tập đoàn V. Đội vào.', cuu: 'Đứng lên!', guc: 'Giữ cửa…', ha: 'Xong.' } },
  duc: { n: 'Trung uý Đức', nick: 'Lửa', st: [180, 12, 9, 11], face: '#c9b57a', khach: true,
    look: { h: 1.04, w: 1, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#c9b57a', topT: 'shirt', pants: '#3a4a2a', shoes: '#141218', acc: ['cap:#3a4a2a', 'badge', 'scar'], layer: ['gloves:#141218'] },
    lines: { ra: 'Đứa nào bước qua cái cửa này là tao còng!', ha: 'Còng!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .4, nhip: [.6, .3], giu: 4 } },
  baovev: { n: 'Bảo vệ V', st: [150, 10, 10, 11], face: '#1f3a6a', khach: true,
    look: { h: 1.04, w: 1.05, skin: '#d9a77c', hair: '#141218', hs: 'buzz', top: '#1f3a6a', topT: 'shirt', pants: '#1f3a6a', shoes: '#141218', acc: ['badge'], layer: [] },
    lines: { ra: 'Đội vào!', ha: 'Nằm xuống!' }, ai: { vitri: 'truoc', chon: 'gan', ne: .45, nhip: [.6, .3], giu: 5 } },
  tung: { n: 'Tùng', nick: 'Béo', st: [120, 4, 7, 10], face: '#6f8f5a', khach: true,
    look: { h: 1.02, w: 1.12, skin: '#d9a77c', hair: '#141218', hs: 'spiky', top: '#6f8f5a', topT: 'tee', pants: '#5a5048', shoes: '#3a3a40', acc: ['wrist:#c8141d'], pat: 'stripe:#f2ede0', layer: [] },
    lines: { ra: 'Tao đứng đây.' } },
  // người đứng trong trận, không đánh (npc của trận)
  basau: { n: 'Bà Sáu', st: [60, 1, 6, 4], face: '#b8a0d8', khach: true,
    look: { h: .88, w: .95, skin: '#c98f5a', hair: '#e0dcd4', hs: 'bun', top: '#5a5048', topT: 'ao', pants: '#141218', shoes: '#5a5048', acc: ['nonla'], pat: 'floral:#b8a0d8', layer: ['shoulder:#c9b57a', 'flip'] },
    lines: { ra: 'Chè xanh mới hãm!' } },
  // khách trong trận (không vào đoàn): không nhận lệnh O, không có chiêu đôi; giu = bán kính giữ quanh chỗ đứng ban đầu
  son: {
    n: 'Sơn', nick: 'Núi', st: [200, 14, 6, 14], face: '#5a5048', khach: true,
    look: { h: 1.14, w: 1.35, skin: '#a8703f', hair: '#141218', hs: 'buzz', top: '#5a5048', topT: 'tank', pants: '#3a3a40', shoes: '#2a2a2e', acc: ['scarf:#e8501c'] },
    lines: { ra: 'Đứa nào lại gần sạp, tao quật!', cuu: 'Đại ca Phong!', guc: 'Núi này… à, núi kia thì không đổ được. Tao thì đổ một lần rồi.', ha: 'Quật!' },
    ai: { vitri: 'truoc', chon: 'gan', ne: .15, nhip: [.75, .3], tai: 'quat', giu: 6 },
  },
};

// Bậc địch theo % chỉ số Phong (GDD §4): lính 25% máu / 40% lực; lính khá 45/55 biết đỡ; tay chân 200/90.
export const TIERS = {
  linh: { n: 'Lính Đất Vàng', hp: .25, luc: .4, toc: 8, li: 6, block: 0, wind: .42 },
  kha: { n: 'Lính khá', hp: .45, luc: .55, toc: 9, li: 9, block: .45, wind: .36 },
  truong: { n: 'Đội trưởng', hp: 2.0, luc: .9, toc: 8, li: 14, block: .3, wind: .5, heavy: true },
  botot: { n: 'Bò Tót', hp: 3.4, luc: 1.1, toc: 7, li: 16, block: .3, wind: .52, heavy: true, huc: true, cot: true, soHo: 1.1, meo: 'Bò Tót gồng "LAO THÂN!" thì né sang ngang (L + hướng) – lao xong hắn đứng thở dốc: xông vào đánh, ăn đòn gấp rưỡi.', look: { h: 1.15, w: 1.35, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#7a2420', topT: 'tank', pants: '#2a2a2e', shoes: '#141218', acc: ['beard', 'wrist:#141218'], layer: ['gloves:#141218'] } },
  kinhram: { n: 'Kính Râm', hp: 2.2, luc: .9, toc: 8, li: 13, block: .35, wind: .48, heavy: true, look: { h: 1.02, w: 1.05, skin: '#c98f5a', hair: '#141218', hs: 'slick', top: '#141218', topT: 'jacket', jk: '#141218', pants: '#141218', shoes: '#141218', acc: ['glasses:#141218', 'chain:#c9a23a'], layer: [] } },
  caho: { n: 'Ông Cả Hổ', hp: 3.6, luc: 1.75, toc: 6, li: 18, block: .45, wind: .72, heavy: true, canVe: 'canve', look: { h: 1.08, w: 1.25, skin: '#d9a77c', hair: '#9a9a9a', hs: 'side', top: '#f2ede0', topT: 'coat', jk: '#3a2a1a', pants: '#3a2a1a', shoes: '#141218', acc: ['tie:#c9a23a', 'watch', 'belly', 'mustache'], layer: ['pocketsq:#c8141d'] } },
  aoden: { n: 'Áo đen Đất Vàng', hp: .3, luc: .45, toc: 8, li: 7, block: .1, wind: .42 },
  giat: { n: 'Tên giật hàng', hp: .25, luc: .35, toc: 9, li: 6, block: 0, wind: .45 },
  cho: { n: 'Người đi chợ', hp: .2, luc: .1, toc: 9, li: 4, block: 0, wind: .5 },
  dan: { n: 'Dân phố', hp: .2, luc: .25, toc: 6, li: 4, block: 0, wind: .5 },
  // tay chân có tên: look riêng; quet = biết Đò Ngang; pha2 = còn ≤ 50% máu thì gọi thêm lính + quăng bao xi măng
  trai: { n: 'Trai làng bên', hp: .25, luc: .4, toc: 8, li: 6, block: 0, wind: .42 },
  teo: { n: 'Tèo', hp: 2.0, luc: .85, toc: 10, li: 12, block: .4, wind: .42, heavy: true, quet: true,
    look: { h: 1.04, w: 1.0, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#e0dcd4', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#5a5048', acc: ['band:#2f74a8'], layer: ['rolled', 'flip'] } },
  cailuc: { n: 'Cai Lực', hp: 3.4, luc: 1.05, toc: 7, li: 16, block: .3, wind: .52, heavy: true,
    pha2: { linh: 4, noi: 'Chúng mày! Ra hết đây! Mang bao xi măng ra!', bao: 5 },
    look: { h: 1.1, w: 1.15, skin: '#a8703f', hair: '#141218', hs: 'long', top: '#3a3a40', topT: 'tank', pants: '#2a2a2e', shoes: '#141218', acc: ['beard', 'scarf:#3a4a2a'], layer: ['gloves:#3a4a2a', 'pouch:#3a2a1a'] } },
  cuong: { n: 'Cường Mập', hp: 3.2, luc: 1.05, toc: 7, li: 15, block: .25, wind: .52, heavy: true, huc: true,
    look: { h: 1.05, w: 1.35, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#2a2a2e', topT: 'tank', pants: '#2a3a5a', shoes: '#2a2a2e', acc: ['belly', 'chain'], layer: ['flip', 'pouch:#8a6a4a'] } },
  donben: { n: 'Đám dọn bến', hp: .3, luc: .42, toc: 8, li: 7, block: .1, wind: .42 },
  saulo: { n: 'Sáu Lò', hp: 2.6, luc: 1.0, toc: 7, li: 14, block: .3, wind: .5, heavy: true, look: { h: .95, w: 1.1, skin: '#c98f5a', hair: '#5a5048', hs: 'bald', top: '#e0dcd4', topT: 'ao', pants: '#3a3a40', shoes: '#3a4a2a', acc: ['apron:#2a3a5a'], layer: ['rolled', 'boots:#6f8f5a'] } },
  tuan: { n: 'Tuấn "Chợ Đêm"', hp: 2.8, luc: 1.05, toc: 9, li: 14, block: .4, wind: .45, heavy: true,
    look: { h: 1.04, w: 1.1, skin: '#d9a77c', hair: '#141218', hs: 'side', top: '#5a2a6a', topT: 'shirt', pants: '#141218', shoes: '#8a6a4a', acc: ['chain', 'watch'], pat: 'floral:#c9a23a', layer: ['pouch:#141218'] } },
  nguoicho: { n: 'Người chợ đêm', hp: .3, luc: .42, toc: 8, li: 7, block: .12, wind: .42 },
  donvua: { n: 'Tay chân vựa cá', hp: .32, luc: .44, toc: 8, li: 7, block: .1, wind: .42 },
  batu: { n: 'Bà Tư Cảng', hp: 5.2, luc: 1.0, toc: 8, li: 18, block: .3, wind: .48, heavy: true, canVe: 'canve', look: { h: .98, w: 1.2, skin: '#c98f5a', hair: '#141218', hs: 'bun', top: '#7a2420', topT: 'ao', pants: '#141218', shoes: '#c9a23a', acc: ['chain', 'watch', 'glasses:#141218'], pat: 'floral:#c9a23a', layer: ['shoulder:#c9a23a'] } },
  canve: { n: 'Cận vệ', hp: 1.6, luc: .8, toc: 9, li: 14, block: .5, wind: .45, heavy: true,
    look: { h: 1.08, w: 1.15, skin: '#d9a77c', hair: '#141218', hs: 'buzz', top: '#f2ede0', topT: 'shirt', jk: '#141218', pants: '#141218', shoes: '#141218', acc: ['glasses:#141218', 'tie:#141218'], layer: [] } },
  baove: { n: 'Bảo vệ resort', hp: .36, luc: .48, toc: 8, li: 8, block: .15, wind: .44,
    look: { h: 1.02, w: 1.05, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#4a5a7a', topT: 'shirt', pants: '#2a2a3a', shoes: '#141218', acc: ['cap:#2a2a3a', 'badge'], layer: [] } },
  hacsa: { n: 'Hắc Sa', hp: 3.4, luc: 1.0, toc: 8, li: 16, block: .35, wind: .5, heavy: true, soHo: 1.0, meo: 'Hắc Sa vung đá nặng thì lùi ra hoặc né – đá trượt hắn chống gối thở dốc: đánh lúc đó. Vòng đỏ dưới chân là bao chè sắp rơi – chạy ra khỏi vòng.',
    pha2: { linh: 4, noi: 'Núi này của tao! Đứng im!', bao: 4.5 },
    look: { h: 1.1, w: 1.15, skin: '#a8703f', hair: '#141218', hs: 'long', top: '#3a3a40', topT: 'jacket', jk: '#3a4a2a', pants: '#2a2a2e', shoes: '#141218', acc: ['beard', 'scarf:#3a4a2a'], layer: ['gloves:#3a4a2a', 'pouch:#3a2a1a'] } },
  baseo: { n: 'Ba Sẹo', hp: 2.2, luc: .95, toc: 8, li: 14, block: .35, wind: .48, heavy: true,
    look: { h: 1.0, w: 1.05, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#2a2a2e', topT: 'tee', pants: '#3a3a40', shoes: '#2a2a2e', acc: ['scar'], pat: 'print:#5a5048', layer: ['hood:#2a2a2e'] } },
};

const pick = (a, r) => a[Math.floor(r() * a.length)];
// lính áo vàng / áo đen theo extras-data.js
export function linhLook(tier, r) {
  if (TIERS[tier]?.look) return TIERS[tier].look;
  const vang = tier !== 'giat' && tier !== 'trai' && tier !== 'donben' && tier !== 'donvua' && tier !== 'nguoicho' && r() < .55;   // đám dọn bến: áo ba lỗ, không áo Đất Vàng   // tên giật hàng ở phố: không mặc áo Đất Vàng
  if (tier === 'truong') return { h: 1.12, w: 1.3, skin: '#c98f5a', hair: '#141218', hs: 'buzz', top: '#c9a23a', topT: 'jacket', jk: '#141218', pants: '#141218', shoes: '#141218', acc: ['chain', 'watch', 'mustache', 'scar'], layer: ['gloves:#141218'] };
  const body = tier === 'kha' ? pick([[1.04, 1.12], [1.06, 1.2]], r) : pick([[.98, .9], [1, 1], [1.04, 1.14]], r);
  const acc = [];
  if (vang && r() < .4) acc.push('cap:#c9a23a');
  if (r() < .3) acc.push('chain');
  if (!vang && r() < .25) acc.push('beard');
  return {
    h: body[0], w: body[1], skin: pick(['#e0b08a', '#c98f5a', '#a8703f'], r), hair: '#141218', hs: pick(['buzz', 'short', 'spiky', 'side'], r),
    top: vang ? '#c9a23a' : pick(['#141218', '#2a2a2e'], r), topT: vang ? 'tee' : tier === 'donben' || tier === 'donvua' ? 'tank' : pick(['tee', 'tank'], r), pat: vang ? 'print:#141218' : 'print:#c9a23a',
    pants: pick(['#2a2a2e', '#141218', '#3a3a40'], r), shoes: '#141218', acc, layer: tier === 'kha' || r() < .3 ? ['gloves:#141218'] : [],
  };
}
export function danLook(i) {
  const L = [
    { h: 1, w: 1.05, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#4f6b8a', topT: 'tee', pants: '#2a2a2e', shoes: '#5a5048', acc: ['towel:#e0dcd4'], layer: ['flip'] },
    { h: .98, w: 1, skin: '#e0b08a', hair: '#3a2a1a', hs: 'spiky', top: '#7a2420', topT: 'tank', pants: '#1f2a4a', shoes: '#f2ede0', acc: [], layer: [] },
    { h: 1.02, w: 1.1, skin: '#a8703f', hair: '#141218', hs: 'buzz', top: '#6f8f5a', topT: 'shirt', pants: '#3a3a40', shoes: '#5a5048', acc: ['cap:#e8501c'], layer: ['rolled'] },
    { h: .96, w: .95, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#e87a9a', topT: 'tee', pants: '#2a2a2e', shoes: '#141218', acc: [], layer: [] },
  ];
  return L[i % L.length];
}

// Đòn đánh (GDD §4). wind = vung, act = thời gian có hiệu lực, rec = hồi.
// vo = chiêu võ trong src/vo/chieu/ (làm bằng xưởng võ); guong: 'tay' = đổi tay, 'het' = đổi cả người. Không có vo: dùng tư thế cũ.
export const MOVES = {
  p1: { dmg: 8, wind: .09, act: .08, rec: .16, range: 1.35, arc: 1.2, push: .4, kind: 'p', vo: 'dam-thang' },
  p2: { dmg: 8, wind: .09, act: .08, rec: .18, range: 1.35, arc: 1.2, push: .4, kind: 'p', vo: 'dam-thang', guong: 'tay' },
  p3: { dmg: 14, wind: .14, act: .1, rec: .3, range: 1.45, arc: 1.3, push: 3.2, kind: 'p', hard: true, vo: 'dam-moc' },
  k: { dmg: 12, wind: .15, act: .1, rec: .26, range: 1.6, arc: 1.1, push: 1.2, kind: 'k', vo: 'da-tong' },
  hk: { dmg: 24, wind: .28, act: .12, rec: .42, range: 1.75, arc: 1.3, push: 4.5, kind: 'k', down: true, guardBreak: true, hard: true, vo: 'da-lai' },
  e: { dmg: 10, wind: 0, act: .1, rec: .4, range: 1.3, arc: 1.0, push: .8, kind: 'p', vo: 'dam-thang' },   // địch đấm (wind theo bậc)
  thacdo: { dmg: 30, wind: .32, act: .12, rec: .6, range: 1.9, arc: 1.7, push: 5, kind: 'k', down: true, guardBreak: true, hard: true, vo: 'da-lai' },   // Thác Đổ: giữ K ≥ 0,8 giây rồi thả – đòn nặng từ trên xuống, phá giáp + phá đỡ
  xoay: { dmg: 13, wind: .3, act: .12, rec: .3, range: 1.7, arc: 1.6, push: 2.5, kind: 'k', vo: 'da-lai' },   // Sấm đá xoay (3 nhịp liền)
  quet: { dmg: 16, wind: .5, act: .16, rec: .55, range: 2.4, arc: 3.14, push: 4, kind: 'k', down: true, vo: 'da-lai' },   // Đò Ngang: quét ngang 180°, đỡ được, lùi ra sau là tránh
  eh: { dmg: 18, wind: 0, act: .12, rec: .6, range: 1.6, arc: 1.2, push: 3.5, kind: 'k', down: true, guardBreak: true, vo: 'da-lai' },
};
// tư thế (không phải đòn) dùng chiêu võ
export const VO_THE = { block: 'do-don', dodge: 'ne', hit: 'trung-don', down: 'nga', out: 'nga', getup: 'day', grab: 'tum', grabbed: 'bi-tum' };
// Sân, đồ vật, đợt lính: xem src/tran/*.js
