/* 🎬 Nhiệm vụ phụ "Thuốc cho bà Chín" mở đầu (THOAI.md 1.x) – trạm y tế phường (−13.2, mặt z −12), bộ hem_pho. Nhận thuốc. */
export default {
  ten: 'Trạm y tế phường',
  bo: 'hem_pho',
  o: { pho: true },
  goc: { tram: '-11,1.6,-8.6 nhin -13.4,1.4,-11.2' },
  kich: `
@troi chieu
@vai nga -13.4,-11.2 0
@vai phong -12.8,-9.6 200
@vai khai -11.8,-9.4 220
@cam tram
@sang .8
*(Trạm y tế phường: nhà ống hai tầng sơn trắng, biển xanh chữ thập đỏ, hàng ghế chờ inox. Chị Nga – y sĩ trạm – vừa tiêm cho một em bé vừa nghe điện thoại.)*
> **Chị Nga:** Vâng, vâng, cháu biết rồi bác ơi, nhưng trạm có mỗi cháu, cháu không bỏ đi được… *(cúp máy, thở dài)*
> **Chị Nga:** Hai đứa là sinh viên khu trọ cô Hạnh à? Giúp chị một việc được không?
> **Chị Nga:** Bà Chín ở tầng 4 dãy trọ cũ hết thuốc huyết áp. Thang bộ dốc, bà không xuống được, chị thì không đi được.
▸ Chọn
- **"Chị đưa thuốc đây, em mang lên."**
  > **Chị Nga:** Ngoan. Mỗi sáng một viên, nhắc bà uống sau ăn nhé.
  > **Khải:** Tầng 4 à… mày leo, tao canh xe.
- **"Sao bà không chuyển xuống tầng dưới ạ?"** QM +2
  > **Chị Nga:** Tầng dưới người ta dán giấy giải toả rồi, chủ nhà không dám cho thuê nữa. Thôi, mang giúp chị lên.
▸ Hết
@do thuoc_ba_chin 1
@toi .8
`,
};
