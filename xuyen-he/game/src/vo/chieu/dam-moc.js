// Đấm móc lên (quyền Anh) – tay phải, đòn thứ 3 trong chuỗi. Khuỵu gối, xoay hông, móc từ dưới lên.
export default {
  ten: 'Đấm móc', mon: 'Quyền Anh',
  moc: { vung: .14, trung: .24, het: .54 },
  khung: [
    { t: 0, p: {} },
    { t: .1, p: { hong: [10, -25, 0], nguc: [10, -15, 0], vaiP: [-20, 0, -20], khuyuP: [-110, 0, 0], duiP: [-30, 0, 0], goiP: [40, 0, 0], duiT: [20, 0, 0], goiT: [30, 0, 0], goc: [-.08, 0, 0] } },
    { t: .14, kieu: 'bat', p: { hong: [12, -28, 0], nguc: [12, -18, 0], vaiP: [-15, 0, -15], khuyuP: [-115, 0, 0], duiP: [-32, 0, 0], goiP: [45, 0, 0], duiT: [22, 0, 0], goiT: [32, 0, 0], goc: [-.1, 0, 0] } },
    { t: .19, p: { hong: [-4, 28, 0], nguc: [-8, 30, 0], dau: [-5, -25, 0], vaiP: [-112, 0, -12], khuyuP: [-100, 0, 0], coTayP: [10, 0, 0], vaiT: [-80, 0, 12], khuyuT: [-105, 0, 0], duiP: [-18, 0, 0], goiP: [14, 0, 0], duiT: [20, 0, 0], goiT: [6, 0, 0], chanT: [20, 0, 0], goc: [.04, .1, 0] } },
    { t: .24, p: { hong: [-3, 26, 0], nguc: [-6, 28, 0], dau: [-5, -24, 0], vaiP: [-108, 0, -12], khuyuP: [-102, 0, 0], vaiT: [-80, 0, 12], khuyuT: [-105, 0, 0], duiP: [-18, 0, 0], goiP: [14, 0, 0], duiT: [20, 0, 0], goiT: [6, 0, 0], chanT: [15, 0, 0], goc: [.03, .1, 0] } },
    { t: .54, p: {} },
  ],
};
