/* 🎬 CS – Rời phố (THOAI.md, phần 1). Thoại chép nguyên văn; dòng *(…)* là ghi chú sân khấu, lệnh @ thực hiện nó.
   Toạ độ: hẻm chạy dọc z (đầu hẻm z ≈ −3), đường lớn dọc x ở z = −7. Hướng: 0° = nhìn +z (vào hẻm), 180° = nhìn ra đường. */
export default {
  ten: 'Rời phố',
  bo: 'hem_pho',
  kich: `
@troi suong
@vai cohanh -1.2,-1.9 0
@vai toan -1.3,0.5 60
@lam toan ngoi
@xe wave wave 0,6 180
@xe dream dream 1.2,6.6 180
@vai phong 0,0
@vai khai 0,0
@len phong wave
@len khai dream
@nhac buon
@cam 0,5,-15 nhin 0,1.5,4
@sang 1.5

*(Sáng sớm, phố còn sương. Cô Hạnh đứng đầu hẻm vẫy tay. Chú Toàn bưng cốc trà đá nhìn theo.)*
@cam -0.6,2.0,1.8 nhin cohanh 2.5 &
@lam cohanh vay
@cho 1.2
> **Cô Hạnh:** Đi sớm về sớm nhá!
@lam cohanh dung
@lam toan uong

*(Wave: một phát – tịt. Hai phát – tịt. Ba phát – nổ. Dream của Khải nổ ngay.)*
*(Có bugi mới trong túi – việc vặt lau tủ kính – thì Wave nổ ngay phát đầu.)*
@cam 1.6,1.3,3.2 nhin wave 1.4
@lam phong dap
?!bugi @no wave tit
?!bugi @cho 0.35
?!bugi @no wave tit
?!bugi @cho 0.45
@no wave no
@lam phong lai
@cam -1.4,1.5,3.8 nhin dream 0.9
@lam khai dap
@no dream no
@lam khai lai
?!bugi > **Khải** *(cười khẩy)*: Nghe như ông già ho.
?bugi > **Khải** *(nhướng mày)*: Ơ, nổ phát một. Bugi mới có khác.
@cam -1.8,1.6,3.6 nhin phong 0.8
?!bugi > **Phong:** Kêu thế thôi, chứ nó vẫn đi tốt.
?bugi > **Phong:** Tao lau tủ kính cho chú tiệm, chú ấy thay cho đấy.

*(Camera bay lên: hai chiếc xe nhỏ xíu rẽ ra quốc lộ, nắng lên. Hiện chữ: BÁ VƯƠNG XUYÊN HÈ.)*
@cam -3.2,2.4,-5 nhin 0,1,1 1.4 &
@lam cohanh vay &
@chay wave 0,-2.2 2.2 &
@cho 0.6
@chay dream 1.2,-1.4 2.4 &
@quay cohanh wave &
@cho 1.7
@chay wave 4,-5.6 1.2 &
@cam 12,32,-3 nhin 28,0,-7 7 &
@troi sang 6 &
@cho 0.9
@chay dream 4,-6.6 1.2 &
@cho 0.4
@chay wave 46,-5.8 7 &
@cho 0.8
@chay dream 46,-6.8 7 &
@cho 2.6
@chu BÁ VƯƠNG XUYÊN HÈ
@cho 3
@toi 1.5
`,
};
