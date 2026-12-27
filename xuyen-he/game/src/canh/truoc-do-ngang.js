/* 🎬 Trước tay đôi học chiêu Đò Ngang với Tèo (THOAI 2.4 + nháp D6). Bối cảnh = bãi bồi trên bản đồ làng, toạ độ bản đồ (con đò úp ở (11.6, 13.6) – Khải ngồi trên). Phong (−2.5,0) – Tèo (2.5,0). */
export default {
  ten: 'Bãi bồi sáng sớm',
  bo: 'lang_ben_do', o: { pho: true }, dich: {},
  nhac: 'lang',
  sau: { mo: 'tran=do-ngang', ten: 'Bãi bồi sáng sớm', o: 'Đỡ được ba cú quét của Tèo' },
  goc: { rong: '16.2,3,6.6 nhin 15.6,1,13.4', hai: '16.2,1.5,9.4 nhin 16.2,1.1,13.4' },
  kich: `
@troi suong
@vai teo 18.6,13.4 270
@vai phong 11.6,9.4 30
@vai khai 10.8,9.8 10
@cam rong
@sang 1
@di phong 13.8,13.4 1.4 &
@di khai 11.6,13.55 1.4
@quay khai 90
@lam khai ngoi
@quay phong teo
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
