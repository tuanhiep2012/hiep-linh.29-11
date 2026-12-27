/* 🎬 Trước trận bãi bồi – đoàn 5 vs 25 (THOAI 2.4 + nháp D5). Bối cảnh = đầu lối ra bãi bồi trên bản đồ làng (kiốt (−15,−6), lều (12,−8.5)).
   Anh Lợi đứng trước nhà (−12.8,−4.6); Tèo cầm xấp giấy; trai làng bên vây quanh, rồi kéo xuống bãi (phía đông). */
import { linh, hero } from './dung-tran.js';
export default {
  ten: 'Đầu bãi bồi',
  bo: 'lang_ben_do', o: { pho: true }, dich: {},   // toạ độ = toạ độ bản đồ làng: nhà anh Lợi đầu lối ra bãi (7.6, 7.4), cửa quay ra lối đất
  nhac: 'lang',
  sau: { mo: 'tran=bai-boi', ten: 'Bãi bồi', o: 'Đoàn 5 vs 25 · 3 đợt' },
  phu: { loi: hero('loi'), t1: linh('Trai làng bên', 7, 'trai'), t2: linh('Trai làng bên', 19, 'trai'), t3: linh('Trai làng bên', 31, 'trai'), t4: linh('Trai làng bên', 43, 'trai'), t5: linh('Trai làng bên', 55, 'trai') },
  goc: { rong: '16,3.6,-1 nhin 11.4,1,5.5', bai: '10.6,3.4,6.5 nhin 15.6,1,14', nha: '12.4,1.8,9.6 nhin 10.2,1.1,7.8' },
  kich: `
@troi chieu
@vai loi 10.2,7.8 90
@vai teo 11.6,7.2 270
@vai t1 11.4,5.6 300
@vai t2 12.1,8.6 250
@vai t3 11,9.6 200
@vai t4 12.2,6.6 270
@vai t5 10.6,4.4 340
@vai phong 12.4,.2 350
@vai khai 13.6,.8 340
@vai hung 10.4,.4 10
@vai dai 14.6,-.4 330
@vai khoa 13,1.2 345
@lam khai khoanh
@cam nha
@sang .8
@can teo .6
> **Tèo:** Ký đi chú. Ký là xong. Công ty trả giá cao.
@can loi .6
> **Anh Lợi:** Giá cao bằng một phần ba giá chợ mà cao à!
@di phong 11.6,3.2 1
@can phong .6
> **Phong:** Thôi đi. Chú ấy đã bảo không ký.
@quay teo phong
@can teo .6
> **Tèo** *(quay lại)*: Người ngoài làng thì biến. Việc này có công ty trả công.
@can phong .6
> **Phong:** Trả công để đi bắt nạt bà con chính làng bên cạnh à?
@di khoa 12.2,2.8 .7
@can khoa .6
> **Khoa** *(liếc xấp giấy)*: Tờ trên cùng viết "hợp đồng chuyễn nhượng". Chuyển có dấu ngã. Giấy này ai in thế?
@can teo .6
> **Tèo:** …Nói nhiều. Xuống bãi bồi!
@di teo 15.5,15.5 2.2 &
@di t1 17,13 2.4 &
@di t2 14,17.4 2.4 &
@di t3 18,17 2.4 &
@di t4 16.4,14 2.4 &
@di t5 13.4,15 2.4 &
@di phong 14.2,10.4 2 &
@di khoa 12.2,9.8 2 &
@di khai 13.4,9.6 2 &
@di hung 15.4,9.8 2 &
@di dai 16.4,10.6 2.2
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
