// Đứng dậy: chống ngồi → ngồi xổm → về thế thủ. Trạng thái đứng dậy dài .4 s.
export default {
  ten: 'Đứng dậy', mon: 'Đường phố',
  moc: { vung: 0, trung: .2, het: .4 },
  khung: [
    { t: 0, p: { hong: [40, 0, 0], nguc: [20, 0, 0], vaiP: [-20, 0, -30], vaiT: [-20, 0, 30], duiP: [-90, 0, 0], goiP: [120, 0, 0], duiT: [-30, 0, 0], goiT: [100, 0, 0], goc: [.05, -.2, -40] } },
    { t: .2, p: { hong: [35, 0, 0], nguc: [10, 0, 0], vaiP: [-50, 0, -25], khuyuP: [-90, 0, 0], vaiT: [-50, 0, 25], khuyuT: [-90, 0, 0], duiP: [-70, 0, 0], goiP: [110, 0, 0], duiT: [10, 0, 0], goiT: [90, 0, 0], goc: [-.25, 0, -5] } },
    { t: .4, p: {} },
  ],
};
