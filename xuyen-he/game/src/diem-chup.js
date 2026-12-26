/* 📷 Điểm chụp ảnh tự do (GDD §9): mỗi vùng 6 điểm có biểu tượng máy ảnh + 1 góc ẩn (an: 1, không biểu tượng).
   Bản đồ (walk.js) đọc theo khoá bản đồ; Nhật ký đọc theo vùng. Chụp bằng điện thoại thì ảnh mờ; khi Mai đã nhập đoàn (cờ mai_nhap_doan)
   thì máy ảnh của Mai: ảnh nét, Mai đặt tên – chụp lại đè ảnh mờ. Lưu: xh_luu.chup['vùng:id'] = { ten, hinh, net, t }.
   Vùng Phố gồm 2 bản đồ: khu trọ (ban ngày) + phố đêm. Toạ độ đã soát: trong vùng đi được, cách người / điểm khác ≥ 1,7 m. */
export const VUNG_CHUP = {
  pho: { ten: 'Phố Bách Khoa', map: ['khu-tro', 'pho-dem'], mai: 'Phố mình nhìn qua ống kính cũng khác hẳn. Tớ in cho cô Hạnh một tấm nhé.' },
  lang: { ten: 'Làng Bến Đò', map: ['ben-do'], mai: 'Đủ cả làng rồi. Bến đò chiều là tấm tớ thích nhất.' },
  ban: { ten: 'Bản Mây', map: ['ban-may'], mai: 'Sương lên thì ảnh nào cũng như tranh. Vy xem chưa?' },
  bien: { ten: 'Bãi Gió', map: ['bai-gio'], mai: 'Biển mặn, gió to, ảnh vẫn nét. Đủ một mùa hè rồi.' },
};
export const DIEM_CHUP = {
  'khu-tro': [
    { id: 'san-bong', vung: 'pho', ten: 'Sân bóng chiều', x: 1.8, z: 37 },
    { id: 'hem-cho', vung: 'pho', ten: 'Hẻm sau chợ', x: 27.9, z: 10.8 },
    { id: 'day-tro', vung: 'pho', ten: 'Dãy trọ cô Hạnh', x: 0.3, z: 22 },
    { id: 'sua-xe', vung: 'pho', ten: 'Tiệm sửa xe đầu ngõ', x: -6.8, z: -2.9 },
  ],
  'pho-dem': [
    { id: 'cho-dem', vung: 'pho', ten: 'Chợ đêm lên đèn', x: 22.8, z: 3.4 },
    { id: 'tra-da', vung: 'pho', ten: 'Quán trà đá ban đêm', x: 0.6, z: 3.4 },
    { id: 'mai-ton', vung: 'pho', ten: 'Trên mái tôn', x: 1.2, z: 32.4, an: 1 },
  ],
  'ben-do': [
    { id: 'ben-song', vung: 'lang', ten: 'Bến đò chiều', x: 21.6, z: 0.4 },
    { id: 'cay-gao', vung: 'lang', ten: 'Cây gạo đầu làng', x: -32.3, z: 1 },
    { id: 'bai-xa', vung: 'lang', ten: 'Bãi bồi xa', x: 21.4, z: 31.6 },
    { id: 'ruong-bun', vung: 'lang', ten: 'Ruộng bùn', x: -6.4, z: 14.6 },
    { id: 'tru-so', vung: 'lang', ten: 'Trụ sở xã', x: 5.8, z: -3.5 },
    { id: 'bai-boi', vung: 'lang', ten: 'Bãi bồi', x: 16, z: 12.4 },
    { id: 'rom', vung: 'lang', ten: 'Rơm phơi bờ ruộng', x: -15.2, z: 8.6, an: 1 },
  ],
  'ban-may': [
    { id: 'chan-deo', vung: 'ban', ten: 'Chân đèo', x: -34.2, z: 0.8 },
    { id: 'cho-phien', vung: 'ban', ten: 'Chợ phiên', x: 6.4, z: -2.6 },
    { id: 'ho-thac', vung: 'ban', ten: 'Hồ thác', x: -22.8, z: -18.1 },
    { id: 'bac-thang', vung: 'ban', ten: 'Ruộng bậc thang', x: -16, z: 6.8 },
    { id: 'diem-truong', vung: 'ban', ten: 'Điểm trường', x: 20.8, z: -3.2 },
    { id: 'doi-che', vung: 'ban', ten: 'Đồi chè', x: 29, z: -9 },
    { id: 'loi-mon', vung: 'ban', ten: 'Lối mòn A Páo', x: 34.8, z: -15, an: 1 },
  ],
  'bai-gio': [
    { id: 'chan-de', vung: 'bien', ten: 'Chân đê', x: -34.2, z: -2.6 },
    { id: 'thuyen', vung: 'bien', ten: 'Thuyền ông Năm', x: 6.4, z: 10.4 },
    { id: 'bai-tam', vung: 'bien', ten: 'Bãi tắm resort', x: 30.8, z: 9 },
    { id: 'xom-chai', vung: 'bien', ten: 'Xóm chài', x: 15.8, z: -8.4 },
    { id: 'ben-ca', vung: 'bien', ten: 'Bến cá sáng', x: -6.8, z: -3.6 },
    { id: 'don', vung: 'bien', ten: 'Đồn Bãi Gió', x: 44.2, z: -11.2 },
    { id: 'tang-hai', vung: 'bien', ten: 'Từ tầng hai resort', x: 31.8, z: -8.8, an: 1 },
  ],
};
export const chupCuaVung = (v) => Object.values(DIEM_CHUP).flat().filter((d) => d.vung === v);
