/* 🎬 5.7 Sáng: Tập đoàn V (THOAI.md). Bộ cảnh toa_nha, trước cổng (z 8…13). Thoại theo cờ gap_son (Khánh đọc lệnh khám).
   Sau cảnh: về pho-dem (giấy giải toả bóc hết, máy xúc bị kéo đi – oKhi 'sang-v'). Cờ sang_v. */
const LS = { h: 1, w: 1, skin: '#e0b08a', hair: '#141218', hs: 'side', top: '#2a3a5a', topT: 'coat', jk: '#2a3a5a', pants: '#2a3a5a', shoes: '#141218', acc: ['glasses', 'tie:#2a3a5a'], layer: [] };
export default {
  ten: 'Sáng: Tập đoàn V',
  bo: 'toa_nha',
  phu: { luatsu: { n: 'Luật sư tập đoàn', look: LS } },
  goc: { cong: '6,2.4,15 nhin 0,1.2,8', bo: '-1.6,1.6,7.6 nhin 1.6,1.5,10', toan: '2.8,1.6,8.4 nhin 0,1.4,10.6', xa: '0,4,18 nhin 0,6,-4' },
  kich: `
@troi sang
@vai toan 0,10.6 180
@vai bolong 2,11 200
@vai luatsu 3.2,11.6 200
@vai phong 0,8 0
@vai long 1,8 20
@vai khai -1,8 340
@vai khoa -2,7.2 0
@vai trang -3,7 10
@vai dai -4.4,6.4 30
@lam dai ngoi
?gap_son @vai khanh -1.2,10.8 160
@cam cong
@sang 1.4
@chu SÁNG
@cho 1.2
@chu
*(Trời hửng. Xe công an và ba chiếc xe con đỗ trước toà nhà. Chú Toàn cầm tờ lệnh khám. Một người đàn ông tóc hoa râm, vest xanh đen, dáng thẳng như Long, bước xuống xe – không vệ sĩ. Phong, Long, Khải bước ra từ cổng, Long ôm két sắt.)*
?gap_son > **Khánh "Lớp Trưởng"** *(đứng cạnh chú Toàn, đọc lướt tờ lệnh)*: Lệnh khám có chữ ký, có dấu, có người chứng kiến. *(gật với Phong)* Đúng hết.
?gap_son > **Chú Toàn:** Cháu học luật năm mấy?
?gap_son > **Khánh "Lớp Trưởng":** Năm hai ạ.
?gap_son > **Chú Toàn:** Đọc nhanh hơn chú.
@cam toan 1
> **Chú Toàn** *(đi lên trước, giọng to)*: Theo lệnh khám, công an phường tiếp nhận két sắt và giấy tờ trong toà nhà.
@di long 0.6,9.6 1
@cam bo 1
> **Bố Long:** Long. Con thức cả đêm đánh nhau?
> **Long:** Vâng. Lần này đánh đúng người.
> **Bố Long** *(nhìn qua cả đoàn)*: …Những người này là ai?
> **Long:** Bạn con. Ở làng, ở núi, ở biển. Ở đây.
> **Bố Long** *(im lặng lâu)*: Bố sai khi chỉ nhìn con là đứa phá phách. *(quay sang luật sư)* Gom két này với biên bản của ba công an xã và ảnh gốc. Giao cho công an. Báo chí hỏi thì trả lời đầy đủ.
> **Luật sư tập đoàn:** Vâng, thưa anh.
> **Bố Long:** Những người này – bố sẽ lo cho họ.
> **Long:** Con về học tiếp. Nhưng con muốn tự làm một quỹ hỗ trợ bà con bốn vùng. Không treo bia. Không đặt tên bố.
@can bolong 1
> **Bố Long** *(nhìn con, rất lâu)*: …Được.
@quay bolong phong
> **Bố Long:** Cháu là Phong?
> **Phong:** Vâng ạ.
> **Bố Long:** Thằng Long ba tháng không gọi về. Ba hôm trước gọi, câu thứ hai là "bố giúp con một việc tử tế". *(gật đầu)* Cảm ơn cháu.
> **Phong:** Cháu không làm gì ạ. Anh Long tự gọi.
> **Bố Long:** Ừ. *(gần như cười)* Thế mới khó.
*(Ông Cả Hổ được đưa ra xe, tay còng. Khang đi sau, cúi đầu. Bò Tót đi cuối, vẫn lẩm bẩm "tầng này tao giữ".)*
@cam toan 1
> **Chú Toàn:** Hoá đơn máy ảnh. Tên người mua: Nguyễn… Tùng. Mua hồi lớp mười một. *(bấm gửi)* Chú gửi cho Trung uý Đức ở Bãi Gió rồi.
> **Phong:** Đồng hồ còn bao lâu ạ?
> **Minh** *(nhìn điện thoại)*: Ba tiếng.
> **Chú Toàn:** Ba tiếng là thừa. Thằng Đức đọc tin nhắn nhanh lắm.
@cam bo 1
> **Bố Long** *(nói vào điện thoại)*: Thạch. Công an xã có giấy rồi thì đón cậu ấy về phố. Mời cả anh trung uý đi cùng, để làm đủ thủ tục.
> **Long:** Bố.
> **Bố Long:** Ừ?
> **Long:** …Cảm ơn bố.
> **Bố Long** *(cất điện thoại, nhìn đi chỗ khác)*: Về ăn cơm thì cảm ơn sau.
@co sang_v
@chu CẢ HỔ BỊ BẮT · GIẤY TỜ GIẢ BỊ HUỶ Ở CẢ BỐN VÙNG
@cho 2
@chu
@toi 1
`,
};
