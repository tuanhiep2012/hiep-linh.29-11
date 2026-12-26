// Đá tống trước (Vovinam) – chân trái (chân sau). Co gối → đạp gót thẳng → co lại → đặt chân.
export default {
  ten: 'Đá tống', mon: 'Vovinam',
  moc: { vung: .15, trung: .25, het: .51 },
  khung: [
    { t: 0, p: {} },
    { t: .1, p: { nguc: [-8, 0, 0], vaiP: [-75, 0, -25], khuyuP: [-95, 0, 0], vaiT: [-60, 0, 20], khuyuT: [-100, 0, 0], duiP: [-12, 0, 0], goiP: [18, 0, 0], duiT: [-95, 0, 0], goiT: [115, 0, 0], chanT: [20, 0, 0], goc: [.02, 0, 0] } },
    { t: .15, kieu: 'bat', p: { nguc: [-12, 0, 0], vaiP: [-75, 0, -25], khuyuP: [-95, 0, 0], vaiT: [-60, 0, 20], khuyuT: [-100, 0, 0], duiP: [-10, 0, 0], goiP: [16, 0, 0], duiT: [-110, 0, 0], goiT: [125, 0, 0], chanT: [10, 0, 0], goc: [.02, .02, 0] } },
    { t: .2, p: { hong: [-6, 0, 0], nguc: [-22, 0, 0], dau: [15, 0, 0], vaiP: [-40, 0, -35], khuyuP: [-70, 0, 0], vaiT: [-30, 0, 30], khuyuT: [-60, 0, 0], duiP: [-4, 0, 0], goiP: [8, 0, 0], duiT: [-88, 0, 0], goiT: [8, 0, 0], chanT: [-35, 0, 0], goc: [0, .18, 0] } },
    { t: .25, p: { hong: [-6, 0, 0], nguc: [-20, 0, 0], dau: [14, 0, 0], vaiP: [-42, 0, -35], khuyuP: [-72, 0, 0], vaiT: [-32, 0, 30], khuyuT: [-62, 0, 0], duiP: [-4, 0, 0], goiP: [8, 0, 0], duiT: [-86, 0, 0], goiT: [12, 0, 0], chanT: [-30, 0, 0], goc: [0, .18, 0] } },
    { t: .36, p: { nguc: [-8, 0, 0], vaiP: [-70, 0, -25], khuyuP: [-90, 0, 0], vaiT: [-60, 0, 20], khuyuT: [-100, 0, 0], duiP: [-12, 0, 0], goiP: [18, 0, 0], duiT: [-95, 0, 0], goiT: [110, 0, 0], chanT: [15, 0, 0], goc: [.01, .1, 0] } },
    { t: .51, p: {} },
  ],
};
