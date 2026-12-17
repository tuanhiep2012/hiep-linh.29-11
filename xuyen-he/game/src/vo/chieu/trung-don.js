// Trúng đòn: giật ngửa đầu + thân, tay bung ra, khuỵu gối rồi lấy lại thế.
export default {
  ten: 'Trúng đòn', mon: 'Đường phố',
  moc: { vung: 0, trung: .05, het: .32 },
  khung: [
    { t: 0, kieu: 'thang', p: {} },
    { t: .05, p: { hong: [-20, 8, 0], nguc: [-18, 10, 5], dau: [-25, 15, 0], vaiP: [-40, 0, -45], khuyuP: [-40, 0, 0], vaiT: [-35, 0, 45], khuyuT: [-45, 0, 0], goiP: [25, 0, 0], goiT: [20, 0, 0], goc: [-.03, -.06, 0] } },
    { t: .15, p: { hong: [-12, 5, 0], nguc: [-8, 6, 3], dau: [-10, 8, 0], vaiP: [-45, 0, -35], khuyuP: [-60, 0, 0], vaiT: [-45, 0, 35], khuyuT: [-65, 0, 0], goiP: [28, 0, 0], goiT: [22, 0, 0], goc: [-.04, -.05, 0] } },
    { t: .32, p: {} },
  ],
};
