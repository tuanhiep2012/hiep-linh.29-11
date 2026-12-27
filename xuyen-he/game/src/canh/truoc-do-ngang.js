/* 🎬 Trước tay đôi học chiêu Đò Ngang với Tèo (THOAI 2.4 + nháp D6). Sân = sân trận do-ngang (bãi bồi sáng sớm). Phong (−2.5,0) – Tèo (2.5,0). */
export default {
  ten: 'Bãi bồi sáng sớm',
  bo: 'san_tran', tran: 'do-ngang',
  nhac: 'lang',
  sau: { mo: 'tran=do-ngang', ten: 'Bãi bồi sáng sớm', o: 'Đỡ được ba cú quét của Tèo' },
  goc: { rong: '0,3,9 nhin 0,1,0', hai: '0,1.5,4.6 nhin 0,1.1,0' },
  kich: `
@troi suong
@vai teo 2.5,0 270
@vai phong -7,1.6 90
@vai khai -8,2.6 90
@cam rong
@sang 1
@di phong -2.5,0 1.2 &
@di khai -4.6,4.4 1.3
@lam khai ngoi
@can teo .6
> **Tèo:** Đến thật à? Tao tưởng mày nói cho sang.
@can phong .6
> **Phong:** Mày bảo đỡ được ba lần thì dạy.
@can teo .6
> **Tèo:** Ba lần. Không phải né. Đỡ. Né thì ai chả né được.
@can khai .6
> **Khải** *(ngồi trên mạn đò)*: Đỡ không được thì tao học thay nhé.
@lam teo thu
@can teo .6
> **Tèo:** Mày đứng đấy mà xem. *(xoay hông)* Cú này không ở tay. Ở hông. Hồi bé tao chèo đò qua sông mỗi ngày.
@lam phong thu
@can phong .6
> **Phong** *(đứng vào thế)*: Thế thì quét đi.
@cam hai 1
@cho .5
@toi .5
`,
};
