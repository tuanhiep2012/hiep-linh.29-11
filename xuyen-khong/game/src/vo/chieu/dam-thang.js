// Đấm thẳng (quyền Anh) – tay phải (tay trước). Làm trong xưởng võ: xuong.html?chieu=dam-thang
// Góc: độ, [gập, xoay, nghiêng]. goc: [cao m, tiến m, ngả độ]. Khớp bỏ trống = thế thủ.
export default {
  ten: 'Đấm thẳng', mon: 'Quyền Anh',
  moc: { vung: .09, trung: .19, het: .33 },   // lấy đà tới 'vung', trúng đòn tới 'trung', thu về tới 'het' (giây)
  khung: [
    { t: 0, p: {} },
    { t: .09, kieu: 'bat', p: { hong: [8, -12, 0], nguc: [0, -8, 0], vaiP: [-55, 0, -25], khuyuP: [-100, 0, 0], goiP: [26, 0, 0], goiT: [18, 0, 0], goc: [-.02, 0, 0] } },
    { t: .15, p: { hong: [10, 18, 0], nguc: [6, 22, 0], dau: [0, -18, 0], vaiP: [-92, 0, -4], khuyuP: [-4, 0, 0], coTayP: [0, 0, 0], vaiT: [-80, 0, 10], khuyuT: [-100, 0, 0], duiP: [-24, 0, 0], goiP: [24, 0, 0], duiT: [22, 0, 0], goiT: [8, 0, 0], goc: [-.03, .12, 0] } },
    { t: .19, p: { hong: [10, 16, 0], nguc: [6, 20, 0], dau: [0, -16, 0], vaiP: [-90, 0, -5], khuyuP: [-8, 0, 0], vaiT: [-80, 0, 10], khuyuT: [-100, 0, 0], duiP: [-24, 0, 0], goiP: [24, 0, 0], duiT: [22, 0, 0], goiT: [8, 0, 0], goc: [-.03, .11, 0] } },
    { t: .33, p: {} },
  ],
};
