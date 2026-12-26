/* 2.2 Quán nước chè Bà Sáu (THOAI.md). Quán đầu đình, toạ độ bộ lang_ben_do: chõng tre (−5.8, −3.1), ghế băng (−5.8, −2.15).
   Hướng 0° = nhìn +z (ra đường), 180° = nhìn vào quán. Lựa chọn 3 câu như THOAI, viết ▸ Hỏi: hỏi được cả hai câu, "Cháu sẽ tìm ra nó." là câu chốt. */
export default {
  ten: 'Quán nước chè Bà Sáu',
  bo: 'lang_ben_do',
  goc: {
    rong: '-2.2,3.6,1.8 nhin -5.8,0.7,-2.8',
    quan: '-3.6,2.0,-0.4 nhin -6.2,0.8,-3.1',
  },
  kich: `
@troi chieu
@vai basau -7.1,-3.3 100
@vai phong -6.3,-2.0 180
@vai khai -5.4,-2.0 180
@vai khoa -4.6,-3.0 270
@lam phong ngoi
@lam khai ngoi
@lam khoa ngoi
@cam rong
@sang 1

*(Quán chè đầu đình, ấm tích, chõng tre, mẹt xôi.)*
@can basau 0.8
> **Bà Sáu:** Thằng Khoa nhà ông giáo đấy à? Ai đây? Bạn trên phố à? Ngồi, ngồi! Chè xanh mới hãm.
@can khoa 0.8
> **Khoa:** Bà ơi, bạn cháu tìm một người. Tóc dựng, béo béo…
@can phong 0.8
> **Phong** *(giơ ảnh lớp 11D)*: Bà xem có phải đứa này không ạ?
@can basau 0.8
> **Bà Sáu** *(nheo mắt)*: Thằng bé tóc dựng, cười nhe răng, hay đeo máy ảnh hả? Có! Nó ra đây uống chè suốt, ăn một lúc ba gói xôi.
@can khai 0.8
> **Khải:** Đúng là nó rồi.
@can basau 0.8
> **Bà Sáu:** Nó đi đo đất cho công ty, ngủ ở lều ngoài bãi bồi. Có đêm bà nghe tiếng chạy rầm rập dọc bờ sông, sáng ra không thấy nó nữa.
> **Bà Sáu:** Bọn công ty bảo nó "nghỉ việc về quê".
@can khoa 0.8
> **Khoa:** Nghỉ việc mà để lại cả ba lô ở lều à?
@can basau 0.8
> **Bà Sáu:** Thế mới lạ chứ lị! Bà hỏi thì thằng Ba Sẹo nó lườm bà. Giời ạ, cái mặt nó.
@cam quan 0.8
▸ Hỏi
- **"Ba Sẹo là ai ạ?"** ⟨cờ: biet_baseo⟩
@can basau 0.8
> **Bà Sáu:** Tay chân của lão Cai Lực, cai công trường. Mặt có cái sẹo ba vệt. Đêm nào nó cũng mò quanh làng.
- **"Bà có sợ không ạ?"** QM +3
@can basau 0.8
> **Bà Sáu** *(rót thêm chè)*: Sợ chứ. Già rồi, sợ cháy quán. Nhưng sợ thì vẫn phải bán chè.
- **"Cháu sẽ tìm ra nó."** QM +3
@can basau 0.8
> **Bà Sáu:** Ừ. Tìm được thì dắt nó về đây, bà cho ăn xôi. Gầy đi là bà mắng đấy.
▸ Hết
@cam rong 1.2 &
@chu MANH MỐI: TÙNG Ở LỀU CÔNG TY NGOÀI BÃI BỒI
@cho 2.4
@chu
@toi 1.2
`,
};
