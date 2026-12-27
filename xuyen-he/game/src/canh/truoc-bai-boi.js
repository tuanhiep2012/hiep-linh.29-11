/* 🎬 Trước trận bãi bồi – đoàn 5 vs 25 (THOAI 2.4 + nháp D5). Sân = sân trận bai-boi (kiốt (−15,−6), lều (12,−8.5)).
   Anh Lợi đứng trước nhà (−12.8,−4.6); Tèo cầm xấp giấy; trai làng bên vây quanh, rồi kéo xuống bãi (phía đông). */
import { linh, hero } from './dung-tran.js';
export default {
  ten: 'Đầu bãi bồi',
  bo: 'san_tran', tran: 'bai-boi',
  nhac: 'lang',
  sau: { mo: 'tran=bai-boi', ten: 'Bãi bồi', o: 'Đoàn 5 vs 25 · 3 đợt' },
  phu: { loi: hero('loi'), t1: linh('Trai làng bên', 7, 'trai'), t2: linh('Trai làng bên', 19, 'trai'), t3: linh('Trai làng bên', 31, 'trai'), t4: linh('Trai làng bên', 43, 'trai'), t5: linh('Trai làng bên', 55, 'trai') },
  goc: { rong: '-17,3.8,6 nhin -6,1,-2', bai: '-2,3.4,9 nhin 10,1,0', nha: '-8.6,1.8,-1.2 nhin -12.8,1,-4.6' },
  kich: `
@troi chieu
@vai loi -12.8,-4.6 90
@vai teo -10.6,-4 270
@vai t1 -10,-6 300
@vai t2 -9.4,-2.8 250
@vai t3 -11.4,-1.8 200
@vai t4 -8.6,-4.6 270
@vai t5 -11.8,-7 340
@vai phong -4,1.5 270
@vai khai -3,3 270
@vai hung -3.2,-.4 270
@vai dai -2,-1.2 270
@vai khoa -2.2,2 270
@lam khai khoanh
@cam nha
@sang .8
@can teo .6
> **Tèo:** Ký đi chú. Ký là xong. Công ty trả giá cao.
@can loi .6
> **Anh Lợi:** Giá cao bằng một phần ba giá chợ mà cao à!
@di phong -7,-1.6 1
@can phong .6
> **Phong:** Thôi đi. Chú ấy đã bảo không ký.
@quay teo phong
@can teo .6
> **Tèo** *(quay lại)*: Người ngoài làng thì biến. Việc này có công ty trả công.
@can phong .6
> **Phong:** Trả công để đi bắt nạt bà con chính làng bên cạnh à?
@di khoa -8.4,-2.2 .7
@can khoa .6
> **Khoa** *(liếc xấp giấy)*: Tờ trên cùng viết "hợp đồng chuyễn nhượng". Chuyển có dấu ngã. Giấy này ai in thế?
@can teo .6
> **Tèo:** …Nói nhiều. Xuống bãi bồi!
@di teo 9.5,.5 2.2 &
@di t1 13,-4 2.4 &
@di t2 13,2 2.4 &
@di t3 14,6 2.4 &
@di t4 12,-1 2.4 &
@di t5 14,-7 2.4 &
@di phong -6,.5 1 &
@di khoa -9.6,1 1 &
@di khai -7.4,2.4 1 &
@di hung -7.2,-1.6 1 &
@di dai -5.4,-2.8 1
@cam bai 1
@can dai .6
> **Đại** *(ngáp)*: Bãi bồi xa không? Tao lười đi bộ.
@can hung .6
> **Hùng:** Gần. Đi qua ruộng nhà tao.
@lam khai dung
@can khai .6
> **Khải** *(đếm ngón tay)*: …Hai mươi lăm. Năm thằng mình. Mỗi thằng năm đứa. Tao lấy bảy.
@can dai .6
> **Đại:** Lấy hết đi, tao ngủ.
@quay teo phong
@lam teo thu
@can teo .6
> **Tèo** *(đứng giữa bãi, xoay hông)*: Đứa nào ra trước?
@lam phong thu
@lam khai thu
@lam hung thu
@lam dai thu
@cam bai 1
@cho .5
@toi .5
`,
};
