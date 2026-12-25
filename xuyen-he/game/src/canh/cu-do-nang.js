/* 🎬 Nhiệm vụ phụ "Cụ Đồ say nắng" (THOAI.md 2.2) – bờ ruộng phía nam đường, bộ lang_ben_do. Sau cảnh: cõng cụ về trạm y tế xã (bản đồ, cơ chế cong). */
import { dan } from './ket-chung.js';
export default {
  ten: 'Cụ Đồ say nắng',
  bo: 'lang_ben_do',
  phu: { hoa: dan('Chị Hoa', { skin: '#c98f5a', hs: 'long', top: '#c8506a', acc: ['nonla'] }) },
  goc: { bo: '-4.2,1.5,5.6 nhin -6.6,.8,8.4' },
  kich: `
@troi chieu
@vai cudo -6.9,8.6 0
@lam cudo ngoi
@vai hoa -5.6,9.2 200
@vai phong -6.4,6.4 0
@vai khoa -5.8,5.8 10
@vai khai -7,5.6 350
@cam bo
@sang .8
*(Trưa nắng. Giữa đồng, một cụ già ngồi bệt bên bờ ruộng, nón rơi, tay run. Chị Hoa đứng cạnh, cuống quýt.)*
> **Chị Hoa:** Các em ơi! Cụ Đồ ra thăm ruộng, say nắng rồi! Trạm y tế ở cạnh trụ sở xã, em cõng không nổi!
> **Khoa:** Say nắng thì phải đưa vào bóng râm, nới áo, cho uống nước từng ngụm nhỏ. Tớ đọc rồi.
@can phong .8
> **Phong:** Đọc thì để sau. Cụ ơi, cháu cõng cụ nhé.
@chu CÕNG CỤ ĐỒ VỀ TRẠM Y TẾ XÃ · ĐI CHẬM
@cho 1.6
@chu
@toi .8
`,
};
