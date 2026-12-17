/* Đo khung hình + tự hạ trần số người khi máy yếu (GDD §16, KE_HOACH GĐ2 "Đo rủi ro sớm").
   Dùng: const d = new DoKhung({ nguong: 30, thang: [200, 120, 60] }); mỗi khung gọi d.tick(now) → { fps, ms, ha } */
export class DoKhung {
  constructor({ nguong = 30, thang = [200, 120, 60], cho = 2 } = {}) {
    Object.assign(this, { nguong, thang, cho, bac: 0, fps: 0, ms: 0, n: 0, t0: 0, last: 0, duoi: 0, tu: true });
  }
  get tran() { return this.thang[this.bac]; }   // số người tối đa đang cho phép
  datTran(n) { const i = this.thang.indexOf(n); this.bac = i < 0 ? 0 : i; this.duoi = 0; }
  tick(now) {
    if (!this.t0) { this.t0 = this.last = now; return { fps: 0, ms: 0, ha: false }; }
    this.ms += ((now - this.last) - this.ms) * .1; this.last = now; this.n++;
    let ha = false;
    if (now - this.t0 >= 1000) {                       // mỗi giây chốt 1 lần
      this.fps = this.n * 1000 / (now - this.t0); this.n = 0; this.t0 = now;
      this.duoi = this.fps < this.nguong ? this.duoi + 1 : 0;
      if (this.tu && this.duoi >= this.cho && this.bac < this.thang.length - 1) { this.bac++; this.duoi = 0; ha = true; }
    }
    return { fps: this.fps, ms: this.ms, ha };
  }
}
