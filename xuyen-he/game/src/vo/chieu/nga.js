// Ngã ngửa: hẫng chân, đổ ra sau, nảy nhẹ khi chạm đất rồi nằm dang tay. Dùng cho ngã và bị hạ.
export default {
  ten: 'Ngã', mon: 'Đường phố',
  moc: { vung: 0, trung: .3, het: .6 },
  khung: [
    { t: 0, kieu: 'thang', p: {} },
    { t: .12, kieu: 'bat', p: { hong: [-20, 0, 0], dau: [20, 0, 0], vaiP: [-90, 0, -60], vaiT: [-90, 0, 60], duiP: [-30, 0, 0], goiP: [50, 0, 0], goiT: [40, 0, 0], goc: [-.2, -.1, -30] } },
    { t: .3, p: { dau: [15, 0, 10], vaiP: [-150, 0, -50], khuyuP: [-20, 0, 0], vaiT: [-140, 0, 40], khuyuT: [-15, 0, 0], duiP: [-20, 0, 0], goiP: [30, 0, 0], duiT: [10, 0, 0], goiT: [10, 0, 0], goc: [.14, -.3, -86] } },
    { t: .42, p: { dau: [5, 0, 10], vaiP: [-145, 0, -55], khuyuP: [-25, 0, 0], vaiT: [-135, 0, 45], khuyuT: [-20, 0, 0], duiP: [-28, 0, 0], goiP: [40, 0, 0], duiT: [4, 0, 0], goiT: [16, 0, 0], goc: [.17, -.31, -82] } },
    { t: .6, p: { dau: [10, 0, 14], vaiP: [-150, 0, -50], khuyuP: [-20, 0, 0], vaiT: [-140, 0, 40], khuyuT: [-15, 0, 0], duiP: [-20, 0, 0], goiP: [30, 0, 0], duiT: [10, 0, 0], goiT: [10, 0, 0], goc: [.14, -.32, -86] } },
  ],
};
