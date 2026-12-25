/* 🎬 CS – "Gọi viện binh" (THOAI.md, sau 5.4b). Màn hình chia ô: dựng lần lượt từng ô ở các góc của bộ hem_pho (đêm/ngày chỉ là ánh đèn),
   chữ lớn ghi tên ô. Ô theo cờ: thang_sam (Sấm đi), vac_xin_ban_cao, tuan_ve_phe (ô 4), gap_son (ô 5). Cờ goi_vien_binh. */
const TNB = { h: 1, w: 1, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2f74a8', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: ['flip'] };
const HT = { h: .9, w: .9, skin: '#c98f5a', hair: '#141218', hs: 'short', top: '#f2ede0', topT: 'ao', pants: '#141218', shoes: '#141218', acc: [], layer: ['sash:#c8141d'] };
const BD = { h: 1, w: 1.02, skin: '#d9a77c', hair: '#141218', hs: 'side', top: '#8a5ab8', topT: 'tee', pants: '#2a2a2e', shoes: '#f2ede0', acc: [], layer: ['flip'] };
export default {
  ten: 'Gọi viện binh',
  bo: 'hem_pho',
  o: { pho: true },
  phu: { tnb: { n: 'Thanh niên bến', look: TNB }, hoctro: { n: 'Học trò võ đường', look: HT }, bd1: { n: 'Đàn em trường cũ', look: BD }, bd2: { n: 'Đàn em trường cũ', look: { ...BD, top: '#2a2a2e', hs: 'buzz' } },
    tin: { n: 'Tin nhắn – Tuấn' } },
  goc: { san: '-2.6,1.6,37.4 nhin 0,1,39.6', o1: '1.4,1.8,-1.4 nhin -0.8,1,1.2', o2: '4.4,1.9,35.2 nhin 1,1.1,39', o3: '-12,1.9,-4.2 nhin -16,1.3,-8', o4: '24,2,1.4 nhin 27,1.1,3', o5: '16,2.2,-.6 nhin 20.6,1.2,3' },
  kich: `
@troi sang
@vai phong -0.4,39.6 180
@vai trang 0.4,39.6 180
@lam phong ngoi
@lam trang ngoi
@cam san
@sang 1
*(Trưa cùng ngày, sân khu trọ. Phong và Trang ngồi bậc thềm, điện thoại đặt giữa. Màn hình chia ô, lần lượt sáng lên.)*
@toi .4
@vai basau -0.6,1.6 90
@vai teo 0.4,3.0 270
@cam o1
@chu Ô 1 · LÀNG BẾN ĐÒ
@sang .4
> **Bà Sáu** *(nghe máy ở quán chè)*: Thằng Phong à? Bà nghe rồi. *(quay ra, hét)* Tèo ơi!
@lam teo dung
> **Tèo:** Bà khỏi gọi, cháu nghe từ đầu. Bọn trai làng bên ngồi chật cái chõng rồi.
> **Bà Sáu:** Mang nồi cháo đi! Lên đấy đánh xong thì đói!
@chu
@toi .4
@vai basau 60,60 0
@vai teo 61,60 0
@vai phong 62,60 0
@vai trang 63,60 0
?thang_sam @vai sam 1.4,38.6 200
@vai bao -1.2,40 160
@vai hoctro -3,37.4 20
@cam o2
@chu Ô 2 · BẢN MÂY
@sang .4
?thang_sam > **Sấm** *(vứt cờ lê)*: Đường đèo tao chạy sáu tiếng. Bọn tao ghét bị người lớn sai bảo. Nhưng mày không phải người lớn.
?thang_sam > **Bảo:** Lớp nghỉ một hôm. Đi học thực hành.
?!thang_sam > **Bảo:** Thằng Sấm không đi. Tao đi. Mấy đứa học trò đòi theo, tao cho theo.
@chu
@toi .4
@vai sam 64,60 0
@vai bao 65,60 0
@vai hoctro 66,60 0
@vai na -16,-8 200
@vai tnb -14.6,-7.4 240
@cam o3
@chu Ô 3 · BÃI GIÓ
@sang .4
> **Na:** Xe khách mười một giờ trưa. Tám tiếng. Kịp. *(quay sang đám thanh niên bến)* Đứa nào say xe thì ở nhà!
> **Na:** Đánh xong thì bao ăn đấy nhé.
@chu
@toi .4
@vai na 67,60 0
@vai tnb 68,60 0
?tuan_ve_phe @vai tuan 27,3 270
?tuan_ve_phe @lam tuan ngoi
@cam o4
@chu Ô 4 · CHỢ ĐÊM
@sang .4
?tuan_ve_phe > **Tin nhắn – Tuấn:** Ok.
?!tuan_ve_phe @chu Ô 4 · KHÔNG LIÊN LẠC ĐƯỢC
?!tuan_ve_phe @cho 1.2
@chu
@toi .4
@vai tuan 69,60 0
?gap_son @vai son 20.6,3 180
?gap_son @vai cuongbd 22,2 210
?gap_son @vai khanh 19,2.2 150
?gap_son @vai bd1 19.4,4.4 0
?gap_son @vai bd2 21.8,4.4 0
?gap_son @cam o5
?gap_son @chu Ô 5 · QUÁN TRÀ SỮA PHỐ BÊN
?gap_son @sang .4
?gap_son > **Sơn "Núi"** *(đứng giữa quán, cầm điện thoại giơ cao)*: Đại ca Phong gọi! Ai còn nhớ sân thượng Bá Vương thì đứng lên!
?gap_son > **Cường "Bầy Đàn"** *(chủ quán, đeo tạp dề, gõ muôi vào quầy)*: Quán đóng cửa! Trà sữa để sau! Bầy Đàn ra đường!
?gap_son > **Khánh "Lớp Trưởng"** *(áo sơ mi, cặp tài liệu, kính gọng mảnh)*: Tao học luật năm hai. Tao đi để đọc giấy. Chúng mày đi để đánh. Rõ chưa?
?gap_son > **Đàn em trường cũ:** Rõ!
?gap_son @chu
?gap_son @toi .4
@vai son 70,60 0
@vai cuongbd 71,60 0
@vai khanh 72,60 0
@vai bd1 73,60 0
@vai bd2 74,60 0
@vai phong -0.4,39.6 180
@vai trang 0.4,39.6 180
@lam phong ngoi
@lam trang ngoi
@cam san
@sang .6
> **Trang:** Từng ấy người đi xa thế… vì một khu trọ không phải của họ?
> **Phong:** Họ không đi vì khu trọ.
> **Trang:** Thế vì gì?
@can phong 1
> **Phong** *(nhìn điện thoại, các ô sáng dần tắt)*: Vì có người cũng từng đi xa vì họ.
@co goi_vien_binh
@chu VIỆN BINH TỚI THEO QUÝ MẾN TỪNG VÙNG · TỐI ĐA 5 ĐỢT
@cho 2
@chu
@toi 1
`,
};
