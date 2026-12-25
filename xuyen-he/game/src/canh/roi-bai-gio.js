/* 🎬 CS – Rời Bãi Gió (THOAI.md). Bộ cảnh bai_gio bình minh: bến cá, thuyền ông Năm (2, 7) đã vá, cầu cảng x = −30, đường z = −6.
   Nhận Gạo bến ×1, Cá khô ×5, Bánh căn ×4. Đoàn 11 người, 8 xe; mô tô Long đi đầu. Cờ roi_bai_gio. */
const TN = { h: 1, w: 1, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#2f74a8', topT: 'tank', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: ['flip'] };
export default {
  ten: 'Rời Bãi Gió',
  bo: 'bai_gio',
  phu: { tnben: { n: 'Thanh niên bến cá', look: TN }, bin: { n: 'Thằng Bin', look: { h: .6, w: .8, skin: '#a8703f', hair: '#141218', hs: 'short', top: '#e0b020', topT: 'tee', pants: '#2a3a5a', shorts: true, shoes: '#3a3a40', acc: [], layer: [] } } },
  goc: { ben: '-4,3,-1.6 nhin 2,1.2,5', doan: '-6.6,1.7,-2.4 nhin -9,1.2,-4.6', duc: '42,1.8,-8 nhin 46,1.5,-12.4', duong: '-20,2.6,-2 nhin -6,1,-6' },
  kich: `
@troi sang
@bo lo va
@vai ongnam 2,7 180
@vai na -2,4 200
@vai tnben -3.2,4.6 190
@vai cout -6.4,-3.2 90
@vai thom -4.4,-3.8 150
@vai bin -3.8,-3.4 170
@vai long -9,-5 90
@vai khai -10.4,-4.2 80
@vai vy -11.2,-3.4 70
@vai mai -12,-4.6 60
@vai hai 0,3.8 0
@vai phong -8.4,-3.4 120
@vai hung -11.4,-5.6 80
@vai dai -12.6,-5.4 80
@vai khoa -10,-6.4 90
@vai minh -13.2,-4 70
@vai apao -9.6,-2.8 100
@vai duc 46,-12.4 270
@xe moto moto -8,-6.2
@nhac buon
@cam ben
@sang 1.6
@chu BÌNH MINH TRÊN BẾN CÁ
@cho 1.4
@chu

*(Bình minh trên bến cá. Ông Năm Lưới đứng trên mũi thuyền vừa vá. Na và đám thanh niên bến xếp hàng. Cô Út gói bánh căn cho cả đoàn. Chị Thơm dắt thằng Bin.)*
@cam doan 1.2
@quay khai long
> **Khải** *(nhìn Long)*: Thế là cậu ấm đi mô tô đi đầu đoàn bọn tao.
> **Long:** Gọi thêm một lần nữa là tao để mày đi bộ.
> **Khải:** Cậu ấm.
> **Long:** …Đi bộ.
@quay vy long
> **Vy:** Anh Long là con ông Chủ tịch thật à? Thế sao anh ngủ ngoài bãi cát?
> **Long:** Bãi cát không hỏi tao là con ai.
@lam mai chup
> **Mai** *(chụp)*: Tấm này đặt tên "Cậu ấm ngủ cát".
> **Long:** Xoá đi.
> **Mai:** Không.
@cam ben 1.2
@di ongnam 0.6,4.6 1.4
@lam ongnam dat
> **Ông Năm Lưới** *(dúi cho Hải túi gạo và xâu cá khô)*: Lên phố mà đói thì mở ra. Gạo bến này nấu cơm thơm lắm.
@do gao_ben 1
@do ca_kho 5
@lam na khoanh
> **Na:** Lên phố có đánh to thì gọi. Bọn tao đi xe khách tám tiếng. Đánh xong thì bao ăn đấy nhé.
@can cout 0.8
@do banh_can 4
@can thom 0.8
@lam thom vay
> **Chị Thơm:** Ai bị thương ở phố thì về đây chị băng! …Mà xa quá, thôi kiếm trạm nào gần mà băng.
@cam duc 1.2
*(Trung uý Đức đứng ở cổng trụ sở xã, giơ ba ngón tay.)*
@lam duc vay
> **Trung uý Đức:** Ba ngày.
@cam duong 1.2
*(Tám chiếc xe nổ máy; mô tô của Long gầm lên đi đầu.)*
@co roi_bai_gio
@chu ĐOÀN 11 NGƯỜI · 8 XE · LÊN ĐƯỜNG 4
@cho 2
@chu
@toi 1.2
`,
};
