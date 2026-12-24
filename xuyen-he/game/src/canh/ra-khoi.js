/* 🎬 4.3 Thuyền ông Năm – ra khơi (THOAI.md). Sau việc vá thuyền (bản đồ đi bộ bai-gio). Chiều muộn, thuyền ông Năm
   ra khỏi bến, đoàn đứng trên bãi nhìn theo. Cờ hai_nhap_doan, sua_thuyen; Cá khô ×3. Đoàn 10 người. */
export default {
  ten: 'Thuyền ông Năm – ra khơi',
  bo: 'bai_gio',
  goc: { bai: '6,2.4,4 nhin 2,0.9,12', thuyen: '-1,1.8,14 nhin 3,1,19' },
  kich: `
@troi hoanghon
@bo lo va
@xe thuyen thuyen 2,15 0
@vai ongnam 1.6,15.4 180
@lam ongnam ngoi
@vai hai 2.6,14.6 0
@vai apao 2,16.6 0
@lam apao ngoi
@vai phong 4,12.4 330
@vai hung 5,11.6 320
@vai khoa 6.2,11 320
@vai vy 3.2,11.2 350
@vai mai 7,12 310
@vai dai 5.6,10.2 330
@vai khai 2.2,10.6 10
?minh_nhap_doan @vai minh 7.8,10.6 310
@cam bai
@sang 1
@chu Ra khơi – kéo lưới theo nhịp sóng
@cho 1.6
@chu
@can ongnam 0.8
> **Ông Năm Lưới:** Hồi trước bến này hai chục chiếc thuyền. Giờ còn chín. Mấy nhà ký giấy rồi, lên phố ở nhà ống, ngày nào cũng ra ban công nhìn về hướng biển.
> **Ông Năm Lưới:** Thuyền này ông không bán. Ông chết thì thằng Hải giữ.
@can hai 0.8
> **Hải:** Bọn chúng đập thuyền ông tôi. *(quay sang Phong)* Tôi đi với các anh tới tận ông trùm.
@can ongnam 0.8
> **Ông Năm Lưới:** Đi thì đi. Nhớ về.
@co hai_nhap_doan sua_thuyen
@do ca_kho 3
@chu HẢI NHẬP ĐOÀN
@cho 2
@chu
@cam thuyen 1.2
> **A Páo** *(ngồi mũi thuyền, nhìn biển)*: Anh Hải dạy em chèo thúng nhé?
@can hai 0.8
> **Hải:** Ừ. Mai. Sóng lặng thì dạy.
@toi 1.4
`,
};
