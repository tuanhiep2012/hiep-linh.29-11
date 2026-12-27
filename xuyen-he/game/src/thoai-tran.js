/* Câu nói trong trận (THOAI.md mục "Thoại trận – câu theo tình huống", đã duyệt). Mỗi tình huống bốc ngẫu nhiên 1 câu, không lặp câu vừa nói.
   Thêm người: thêm khoá vào NOI (đồng đội, theo khoá HEROES) hoặc DICH (địch, theo bậc TIERS). Thiếu tình huống thì dùng HEROES.<k>.lines.
   Tình huống đoàn: ra (vào trận) · dot (đợt mới) · trum (trùm ra sân) · ha (hạ địch) · cuu (cứu bạn) · day (được kéo dậy) · guc · mau (ít máu) · combo · thang.
   Tình huống địch: ra · thayGuc (thấy đồng bọn gục) · mau (sắp chạy / ít máu) · haPhong (hạ được Phong) · pha (bị phá thế đỡ) · guc.
   DUA: đùa giữa hội bạn lúc ngớt địch – [ai1, câu1, ai2, câu2, điều kiện?] (điều kiện: 'cuoi' = đợt cuối, 'dayDai' = Đại vừa được kéo dậy). */
export const NOI = {
  phong: {
    ra: ['Đánh đúng người thôi.', 'Thế thì đi.', 'Ai muốn về thì về bây giờ.', 'Đứng sau tao.'],
    dot: ['Còn nữa à.', 'Đông thì đánh lâu hơn thôi.', 'Khải, bên trái.'],
    trum: ['Mày là người cầm đầu?', 'Cuối cùng cũng chịu ra.'],
    ha: ['Một.', 'Nằm đấy.', 'Tiếp.', 'Đứng lên làm gì.'],
    cuu: ['Tao đây.', 'Dậy. Chưa xong đâu.', 'Bám vai tao.'],
    day: ['…Cảm ơn.', 'Tao vẫn đứng được.'],
    guc: ['…Chưa xong đâu.', 'Chết tiệt…'],
    mau: ['Hơi đau đấy.', 'Chưa đến lúc nằm.'],
    combo: ['Giờ.', 'Cùng lúc!'],
    thang: ['Xong.', 'Giờ thì có rồi.', 'Đi tiếp.'],
  },
  khai: {
    ra: ['Đếm đi, hôm nay tao hạ nhiều hơn.', 'Thằng Bá Vương, xem tao đây!', 'Tốt, đang ngứa tay.'],
    dot: ['Thêm điểm cho tao kìa!', 'Lại thêm à? Càng tốt!', 'Bọn mày xếp hàng lên đi.'],
    trum: ['Thằng to nhất là của tao!', 'Ê, Bá Vương, thằng này tao xí trước!'],
    ha: ['Cộng một vào bảng!', 'Mấy rồi? Tao đếm mất rồi!', 'Mày thấy chưa, Bá Vương?', 'Nhẹ quá, không tính.'],
    cuu: ['Nằm xuống, thằng Bá Vương!', 'Đứa nào đánh nó, ra đây với tao!', 'Dậy đi, tao chưa thắng mày đâu đấy!'],
    day: ['Tao trượt chân. Đừng có kể ai.', 'Không cần! …Cảm ơn.'],
    guc: ['Tao… chỉ trượt chân thôi…', 'Không tính… lượt này không tính…'],
    mau: ['Ơ… hơi choáng.', 'Thằng nào vừa đấm tao? Ra đây!'],
    combo: ['Song Sơn! Húc!', 'Theo tao, Bá Vương!'],
    thang: ['Tao hơn mày một!', 'Ghi bảng! Ghi bảng!', 'Thế thôi à? Chán.'],
  },
  khoa: {
    ra: ['Tớ đứng sau. Nhưng tớ thấy hết.', 'Đếm rồi. Mười hai đứa. À không, mười ba.', 'Đừng để bị vây. Lùi sát tường.'],
    dot: ['Bên phải! Ba đứa nữa!', 'Đợt này có thằng to. Cẩn thận.', 'Tớ đã bảo là còn mà.'],
    trum: ['Thằng đó ra đòn chậm. Né rồi hãy đánh.', 'Nó đấm tay phải nhiều hơn. Né sang trái.'],
    ha: ['Đúng như tớ tính.', '…Ơ, tớ đánh trúng à?', 'Xin lỗi. À không, không xin lỗi.'],
    cuu: ['Sau lưng mày kìa!', 'Có người gục! Phong!', 'Dậy đi, kính tớ còn chưa vỡ mà.'],
    day: ['Cảm ơn. Kính… kính vẫn còn.', 'Tớ ổn. Chắc thế.'],
    guc: ['Kính… kính tao đâu…', 'Tớ… tính sai một bước…'],
    mau: ['Tớ cần lùi ra chút.', 'Không phải sợ. Là chiến thuật.'],
    combo: ['Kính Lúp! Đánh chỗ tớ chỉ!', 'Ba đòn tới, Phong!'],
    thang: ['Thắng. Thống kê sau.', 'Tớ ghi rồi: Khải mười một, Phong mười hai.'],
  },
  hung: {
    ra: ['Để tao.', 'Cày xong ruộng rồi, giờ cày bọn này.', 'Đứa nào động vào làng tao?'],
    dot: ['Đông như châu chấu.', 'Thêm mấy bao thóc nữa.'],
    trum: ['Thằng này to. To bằng con trâu nhà tao.', 'Để tao kéo nó.'],
    ha: ['Nhẹ như bao thóc.', 'Nằm yên đấy.', 'Về mà cày ruộng đi.'],
    cuu: ['Để tao!', 'Đứa nào động vào bạn tao?!', 'Lên, tao cõng.'],
    day: ['Tao… chỉ nằm tí thôi.', 'Ừ. Cảm ơn mày.'],
    guc: ['Tao… nằm tí thôi…', 'Mệt hơn kéo cày…'],
    mau: ['Tao vẫn còn sức.', 'Đau như bị trâu húc.'],
    combo: ['Kéo Cày! Đá nó đi, ông!', 'Tao ném, ông đá!'],
    thang: ['Xong. Về cày tiếp.', 'Còn sức, đánh thêm được.'],
  },
  dai: {
    ra: ['Đánh xong cho tao ngủ.', 'Có đánh nhau à? Tao đi!', 'Nhanh nhanh, tao đói.'],
    dot: ['Lại nữa… bao giờ mới được ngủ…', 'Đông thế. Thôi, đánh tao trước đi.'],
    trum: ['Thằng này to hơn tao. Hiếm đấy.', 'Để tao ôm nó cho.'],
    ha: ['Ai bảo đứng gần tao.', 'Ngủ ngon nhé.', 'Ơ, ngã rồi à?'],
    cuu: ['Đánh tao này, đánh nó làm gì!', 'Đứng sau tao.', 'Dậy, dậy, tao không cõng nổi đâu.'],
    day: ['Tao tưởng được ngủ rồi chứ.', 'Ơ, cảm ơn. Có gì ăn không?'],
    guc: ['Thôi… ngủ luôn đây…', 'Năm phút nữa thôi…'],
    mau: ['Hơi đói. À, đau.', 'Bụng tao đỡ hết rồi đấy.'],
    combo: ['Ôm Lưu Ban! Đánh nhanh, tao mỏi tay!', 'Tao giữ, mày đấm!'],
    thang: ['Ngủ được chưa?', 'Xong. Ăn gì đây?'],
  },
};

const LINH = {
  ra: ['Bọn ranh con ở đâu ra đây?', 'Lên! Đông hơn mà sợ gì!', 'Công ty trả tiền, đánh cho nhanh!'],
  thayGuc: ['Ơ… nó đánh ghê thế?', 'Đứa nào vừa nằm đấy?'],
  mau: ['Thôi, tao không ăn lương đủ để chịu đòn thế này.', 'Báo anh Cai! Báo anh Cai!'],
  haPhong: ['Nằm rồi! Bá Vương gì mà nằm!'],
};
const KHA = { ra: ['Tránh ra, để anh.', 'Đấm thử tao xem nào.'], pha: ['Ơ… thằng này húc khoẻ!'], guc: ['Hôm nay… xui…'], haPhong: LINH.haPhong };
export const DICH = {
  linh: LINH, trai: LINH, kha: KHA, truong: KHA,
  giat: { ra: ['Hàng này giờ là của tao!', 'Thằng shipper có đồng bọn à?'], mau: ['Chuồn! Chuồn!'], thayGuc: LINH.thayGuc },
  baseo: { ra: ['Đập hết cho tao!', 'Ở làng này tao nói là luật!', 'Ông Cai mà biết thì bọn mày toi!'], mau: ['Bọn mày chờ đấy!'] },
  teo: { ra: ['Đò Ngang!', 'Bãi bồi này tao lớn lên, mày biết gì!', 'Né được một lần thôi!'], mau: ['…Mày đánh ra đòn thật đấy.'] },
  cailuc: { ra: ['Tao làm cai hai mươi năm!', 'Đứng im cho tao đấm!', 'Lũ ranh!', 'Mang bao ra! Đè chết chúng nó!'] },   // câu pha 2 "Chúng mày! Ra hết đây!" đã có ở TIERS.cailuc.pha2
};

export const DUA = [
  ['khai', 'Mấy rồi, Bá Vương?', 'phong', 'Không đếm.', null, ['khai', 'Thế là ít hơn tao.']],
  ['dai', 'Hùng, đánh xong mày nấu gì?', 'hung', 'Cháo.', null, ['dai', 'Lại cháo…']],
  ['khoa', 'Khải, cậu đếm sai rồi, lúc nãy là Phong hạ.', 'khai', 'Kính mày bẩn đấy.'],
  ['hung', 'Ông Phong đánh như máy cày.', 'phong', 'Máy cày không biết né.'],
  ['dai', 'Tao đứng chắn hết đòn rồi đấy nhé.', 'khai', 'Tại mày to nhất, đứng đâu cũng trúng.'],
  ['khoa', 'Phong, tỉ lệ thắng của mình đang là…', 'phong', 'Đừng nói.'],
  ['khai', 'Hùng, thằng kia của tao!', 'hung', 'Tao kéo về rồi. Ai kéo được thì của người đấy.'],
  ['dai', 'Có ai mang nước không?', 'khoa', 'Cậu uống hết từ sáng rồi.'],
  ['hung', 'Ở phố người ta đánh nhau thế này à?', 'khai', 'Không. Ở phố bọn tao đánh hay hơn.'],
  ['phong', 'Khoa, lùi ra.', 'khoa', 'Tớ lùi rồi. Đây là chỗ xa nhất mà vẫn nhìn thấy cậu.'],
  ['khai', 'Mày ngủ thật đấy à?', 'dai', 'Mơ đang đến đoạn hay…', 'dayDai'],
  ['khai', 'Đợt cuối! Ai hạ ít nhất thì rửa bát!', 'hung', 'Tao rửa quen rồi.', 'cuoi'],
];
