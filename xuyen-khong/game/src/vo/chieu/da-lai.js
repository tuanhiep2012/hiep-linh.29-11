// Đá lái (Vovinam) – chân trái vòng ngang, xoay hông, trụ chân phải. Dùng cho đá mạnh.
export default {
  ten: 'Đá lái', mon: 'Vovinam',
  moc: { vung: .28, trung: .4, het: .82 },
  khung: [
    { t: 0, p: {} },
    { t: .18, p: { hong: [0, -25, 0], nguc: [-5, -10, 0], vaiP: [-70, 0, -30], khuyuP: [-95, 0, 0], vaiT: [-50, 0, 30], khuyuT: [-90, 0, 0], duiP: [-8, -20, 0], goiP: [14, 0, 0], duiT: [-90, 0, 35], goiT: [120, 0, 0], goc: [.02, 0, 0] } },
    { t: .28, kieu: 'bat', p: { hong: [-5, -50, 0], nguc: [-10, -20, 0], vaiP: [-70, 0, -30], khuyuP: [-95, 0, 0], vaiT: [-50, 0, 30], khuyuT: [-90, 0, 0], duiP: [-6, -35, 0], goiP: [12, 0, 0], duiT: [-85, 0, 60], goiT: [125, 0, 0], chanT: [30, 0, 0], goc: [.02, .03, 0] } },
    { t: .34, p: { hong: [-12, -70, -10], nguc: [-15, -15, -15], dau: [10, 40, 10], vaiP: [-30, 0, -60], khuyuP: [-40, 0, 0], vaiT: [-20, 0, 50], khuyuT: [-50, 0, 0], duiP: [-4, -45, 0], goiP: [8, 0, 0], duiT: [-70, 0, 80], goiT: [8, 0, 0], chanT: [40, 0, 0], goc: [.03, .15, 0] } },
    { t: .4, p: { hong: [-11, -68, -10], nguc: [-14, -15, -14], dau: [10, 38, 10], vaiP: [-32, 0, -58], khuyuP: [-42, 0, 0], vaiT: [-22, 0, 48], khuyuT: [-52, 0, 0], duiP: [-4, -45, 0], goiP: [8, 0, 0], duiT: [-72, 0, 78], goiT: [14, 0, 0], chanT: [38, 0, 0], goc: [.03, .15, 0] } },
    { t: .56, p: { hong: [-4, -35, 0], nguc: [-6, -10, 0], vaiP: [-65, 0, -30], khuyuP: [-90, 0, 0], vaiT: [-55, 0, 30], khuyuT: [-90, 0, 0], duiP: [-8, -25, 0], goiP: [14, 0, 0], duiT: [-90, 0, 45], goiT: [115, 0, 0], goc: [.02, .1, 0] } },
    { t: .82, p: {} },
  ],
};
