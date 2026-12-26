/* 🚶 Phố khu trọ Bách Khoa – bản đồ đi bộ (phần 1). Thoại lấy từ THOAI.md (🗨 Lặp, câu trong cảnh).
   Toạ độ như bộ cảnh hem_pho: hẻm dọc z (đầu hẻm z ≈ −3, sân bóng z 33–42), đường lớn dọc x ở z = −7, chợ x 12–30 phía bắc đường.
   diem: điểm vào trận/cảnh (mo) hoặc việc vặt ngay trên phố (viec: nhận → giữ E ở các chỗ → quay lại báo xong → nhận đồ), mở lần lượt theo thứ tự (lưu ở tx_luu.pho). nguoi: den = chỉ có trước khi xong điểm đó, khi = chỉ có sau khi xong. */
/* (bản mẫu do khung/tao.js lọc từ Xuyên Hè – thay bằng bản đồ của game mới) */
export default {
 "ten": "Phố khu trọ Bách Khoa",
 "bo": "hem_pho",
 "troi": "chieu",
 "canCu": [
  {
   "x": -5.6,
   "z": 34.2,
   "ten": "Ghế đá sân bóng",
   "khi": "tra-da"
  }
 ],
 "tiem": {
  "nguoi": "tiem",
  "ai": "Ông chủ tiệm sửa xe đầu ngõ",
  "khi": "bugi",
  "noi": "Xe Wave đời đó chăm là đi khắp nước. Đổi đồ thì chú nhận."
 },
 "tram": [
  {
   "ten": "Trạm y tế phường",
   "x": -11,
   "z": -10.1,
   "ai": "Chị Nga",
   "noi": "Có trầy xước gì thì cứ ghé, chị băng cho.",
   "khi": "ba-chin"
  }
 ],
 "phong": [
  0.4,
  -1.6,
  0
 ],
 "dat": [
  [
   -30,
   -10.4,
   32,
   -2.3
  ],
  [
   -8,
   -2.6,
   -2,
   -0.95
  ],
  [
   -1.85,
   -2.4,
   1.85,
   33.4
  ],
  [
   -6.8,
   33.2,
   6.8,
   42.2
  ],
  [
   12.8,
   -2.4,
   29.8,
   8.1
  ],
  [
   19.8,
   7.6,
   22.4,
   9.2
  ],
  [
   12.8,
   8.7,
   31.2,
   11.3
  ]
 ],
 "chan": [
  [
   -0.6,
   0.5,
   0.75
  ],
  [
   -0.6,
   3,
   0.75
  ],
  [
   -1.85,
   -0.45,
   0.45
  ],
  [
   -4.2,
   -1.95,
   0.45
  ],
  [
   -4.2,
   -1.45,
   0.45
  ],
  [
   1.15,
   8.9,
   0.9
  ],
  [
   14.4,
   1.4,
   1.05
  ],
  [
   17.7,
   1.4,
   1.05
  ],
  [
   21,
   1.4,
   1.05
  ],
  [
   24.3,
   1.4,
   1.05
  ],
  [
   27.6,
   1.4,
   1.05
  ],
  [
   14.4,
   5.6,
   1.05
  ],
  [
   17.7,
   5.6,
   1.05
  ],
  [
   24.3,
   5.6,
   1.05
  ],
  [
   27.6,
   5.6,
   1.05
  ],
  [
   17,
   11,
   0.4
  ],
  [
   24.5,
   11,
   0.4
  ],
  [
   20.5,
   11,
   0.8
  ],
  [
   26.5,
   8.9,
   0.6
  ]
 ],
 "chanHop": [
  [
   -0.35,
   5.33,
   1.95,
   5.47
  ]
 ],
 "diem": [
  {
   "id": "ti-thi",
   "ten": "Tỉ thí với Khải",
   "o": "sân bóng cuối hẻm",
   "x": 0,
   "z": 37,
   "mo": "tran=ti-thi-khai"
  },
  {
   "id": "bang-tin",
   "ten": "Giúp cô Hạnh: bảng tin khu trọ",
   "o": "cô Hạnh ở quán",
   "x": 0.9,
   "z": -0.8,
   "viec": {
    "ten": "Bóc tờ giải toả, dán thông báo khu trọ",
    "truoc": [
     [
      "Cô Hạnh",
      "Hai đứa giúp cô một tay. Bảng tin khu trọ bị chúng nó dán chồng lên hết, sinh viên không đọc được giờ đóng cổng nữa."
     ]
    ],
    "cho": [
     {
      "x": -0.1,
      "z": 6.15,
      "ten": "Bóc giấy giải toả, dán thông báo",
      "giu": 1.1,
      "ve": {
       "loai": "giay",
       "p": [
        -0.1,
        1.62,
        5.45
       ],
       "ry": 0
      }
     },
     {
      "x": 0.35,
      "z": 6.15,
      "ten": "Bóc giấy giải toả, dán thông báo",
      "giu": 1.1,
      "ve": {
       "loai": "giay",
       "p": [
        0.35,
        1.3,
        5.45
       ],
       "ry": 0
      }
     },
     {
      "x": 0.8,
      "z": 6.15,
      "ten": "Bóc giấy giải toả, dán thông báo",
      "giu": 1.1,
      "ve": {
       "loai": "giay",
       "p": [
        0.8,
        1.62,
        5.45
       ],
       "ry": 0
      }
     },
     {
      "x": 1.25,
      "z": 6.15,
      "ten": "Bóc giấy giải toả, dán thông báo",
      "giu": 1.1,
      "ve": {
       "loai": "giay",
       "p": [
        1.25,
        1.3,
        5.45
       ],
       "ry": 0
      }
     },
     {
      "x": 1.7,
      "z": 6.15,
      "ten": "Bóc giấy giải toả, dán thông báo",
      "giu": 1.1,
      "ve": {
       "loai": "giay",
       "p": [
        1.7,
        1.62,
        5.45
       ],
       "ry": 0
      }
     }
    ],
    "sau": [
     [
      "Cô Hạnh",
      "Đây, cầm lấy. Ăn đường. Tìm được bạn thì đưa nó về đây, cô cho ở trọ… miễn là khu trọ còn.",
      "đưa túi bánh mì"
     ]
    ],
    "do": {
     "banh_mi": 2
    },
    "goi": "Nhận Bánh mì ×2 (đồ ăn – hồi máu ngoài trận)"
   }
  },
  {
   "id": "bugi",
   "ten": "Chuẩn bị xe: thay bugi",
   "o": "tiệm sửa xe đầu ngõ",
   "x": -5,
   "z": -2.95,
   "viec": {
    "ten": "Lau tủ kính cho tiệm sửa xe",
    "truoc": [
     [
      "Khải",
      "Con Wave của mày nổ ba phát mới nổ, đi ngoại thành nó chết giữa đường là tao không đẩy đâu."
     ],
     [
      "Ông chủ tiệm sửa xe đầu ngõ",
      "Bugi đen sì rồi. Cháu lau giúp chú cái tủ kính, chú thay cho cái bugi mới."
     ],
     [
      "Phong",
      "Vâng, chú đưa giẻ đây cháu lau."
     ]
    ],
    "cho": [
     {
      "x": -3.1,
      "z": -2.1,
      "ten": "Lau kính tủ",
      "giu": 1.6,
      "ve": {
       "loai": "kinh",
       "p": [
        -3.92,
        0.78,
        -2.1
       ],
       "ry": 1.5707963267948966,
       "s": [
        0.38,
        0.46
       ]
      }
     },
     {
      "x": -3.1,
      "z": -1.7,
      "ten": "Lau kính tủ",
      "giu": 1.6,
      "ve": {
       "loai": "kinh",
       "p": [
        -3.92,
        0.78,
        -1.7
       ],
       "ry": 1.5707963267948966,
       "s": [
        0.38,
        0.46
       ]
      }
     },
     {
      "x": -3.1,
      "z": -1.3,
      "ten": "Lau kính tủ",
      "giu": 1.6,
      "ve": {
       "loai": "kinh",
       "p": [
        -3.92,
        0.78,
        -1.3
       ],
       "ry": 1.5707963267948966,
       "s": [
        0.38,
        0.46
       ]
      }
     }
    ],
    "sau": [
     [
      "Ông chủ tiệm sửa xe đầu ngõ",
      "Bugi mới rồi đấy. Lần này đạp một phát là nổ.",
      "lắp bugi vào con Wave"
     ]
    ],
    "do": {
     "bugi": 1
    },
    "goi": "Nhận Bugi – chú chủ tiệm thay luôn vào con Wave"
   }
  },
  {
   "id": "duong-1",
   "ten": "Đường 1: Phố → Làng Bến Đò",
   "o": "chỗ để xe trong hẻm",
   "x": 0,
   "z": 8.9,
   "mo": "duong=duong-1"
  }
 ],
 "phu": {
  "sv1": {
   "n": "Sinh viên 1",
   "look": {
    "h": 0.97,
    "w": 0.92,
    "skin": "#e0b08a",
    "hair": "#141218",
    "hs": "side",
    "top": "#e0dcd4",
    "topT": "tee",
    "pat": "print:#2f74a8",
    "pants": "#2a3a5a",
    "shoes": "#f2ede0",
    "acc": [
     "glasses"
    ],
    "layer": []
   }
  },
  "sv2": {
   "n": "Sinh viên 2",
   "look": {
    "h": 1,
    "w": 1,
    "skin": "#c98f5a",
    "hair": "#2a1c14",
    "hs": "short",
    "top": "#6f8f5a",
    "topT": "tee",
    "pants": "#3a3a40",
    "shoes": "#5a5048",
    "acc": [],
    "layer": [
     "flip"
    ]
   }
  },
  "xoi": {
   "n": "Bà bán xôi",
   "look": {
    "h": 0.9,
    "w": 1.05,
    "skin": "#c98f5a",
    "hair": "#3a3a3a",
    "hs": "bun",
    "top": "#8a5a8a",
    "topT": "shirt",
    "pants": "#2a2a2e",
    "shoes": "#5a5048",
    "acc": [
     "nonla"
    ],
    "layer": [],
    "old": 1
   }
  },
  "xeom": {
   "n": "Bác xe ôm",
   "look": {
    "h": 1,
    "w": 1.08,
    "skin": "#a8703f",
    "hair": "#2a2a2e",
    "hs": "buzz",
    "top": "#4f6b8a",
    "topT": "shirt",
    "pants": "#3a3a40",
    "shoes": "#5a5048",
    "acc": [
     "helmet:#2f6e9e"
    ],
    "layer": [
     "rolled"
    ]
   }
  },
  "be": {
   "n": "Cậu bé",
   "look": {
    "h": 0.62,
    "w": 0.9,
    "skin": "#e0b08a",
    "hair": "#141218",
    "hs": "short",
    "top": "#e8901c",
    "topT": "tee",
    "pants": "#2f6e9e",
    "shoes": "#f2ede0",
    "acc": [],
    "layer": [
     "flip"
    ],
    "kid": 1
   }
  },
  "tiem": {
   "n": "Ông chủ tiệm sửa xe đầu ngõ",
   "look": {
    "h": 0.98,
    "w": 1.12,
    "skin": "#a8703f",
    "hair": "#3a3a3a",
    "hs": "bald",
    "top": "#5a5a50",
    "topT": "tank",
    "pants": "#2a3a5a",
    "shoes": "#141218",
    "acc": [],
    "layer": []
   }
  }
 },
 "nguoi": [
  {
   "id": "nga",
   "x": -14.4,
   "z": -10.6,
   "h": 160,
   "noi": [
    "Có trầy xước gì thì cứ ghé, chị băng cho.",
    "Trạm có mỗi chị thôi."
   ]
  },
  {
   "id": "cohanh",
   "x": -1.25,
   "z": -0.45,
   "h": 60,
   "noi": [
    "Hai đứa ngồi đi. Trà đá hai cốc, hướng dương cô mời.",
    "Lại cái quảng cáo này. Ngày chiếu chục lần, cô thuộc cả bài nhạc rồi."
   ],
   "sau": {}
  },
  {
   "id": "toan",
   "x": -1.3,
   "z": 3,
   "h": 90,
   "ngoi": 1,
   "noi": [
    "Công ty này mới nổi được hai năm nay thôi. Trước đấy chẳng ai nghe tên."
   ],
   "sau": {}
  },
  {
   "id": "khai",
   "x": 0,
   "z": 39.5,
   "h": 180,
   "den": "ti-thi",
   "noi": [
    "Ra sân bóng khu trọ, đấu lại một trận. Giao hữu thôi. Thua thì đừng khóc.",
    "Vai tao lành lâu rồi. Cái tự ái thì chưa."
   ]
  },
  {
   "id": "sv1",
   "x": -5.6,
   "z": 36,
   "h": 90,
   "den": "ti-thi",
   "noi": [
    "Ê ê, có đánh nhau kìa!"
   ]
  },
  {
   "id": "sv2",
   "x": -5.6,
   "z": 38.5,
   "h": 90,
   "den": "ti-thi",
   "noi": [
    "Giao hữu, giao hữu! Đứa nào thắng tao mời… à tao hết tiền rồi."
   ]
  },
  {
   "id": "sv1",
   "x": -1.3,
   "z": 6.8,
   "h": 90,
   "khi": "ti-thi",
   "noi": [
    "Khu trọ cô Hạnh rẻ nhất phường đấy, phá thì bọn em ra gầm cầu ở.",
    "Đất Vàng ấy ạ? Phòng cháu có hai đứa đăng ký rồi."
   ]
  },
  {
   "id": "xoi",
   "x": 15.2,
   "z": 2.6,
   "h": 0,
   "noi": [
    "Áo đen dán giấy suốt. Hỏi ai ký thì không ai biết."
   ]
  },
  {
   "id": "xeom",
   "x": -2.8,
   "z": -2.9,
   "h": 160,
   "noi": [
    "Bến Đò à? Cứ quốc lộ đi thẳng, thấy đồng lúa thì rẽ theo sông."
   ]
  },
  {
   "id": "be",
   "x": 3.4,
   "z": 34.5,
   "h": 200,
   "noi": [
    "Anh là Bá Vương thật à? Anh trai em bảo hồi đó anh đánh cả trường Hắc Long."
   ]
  },
  {
   "id": "tiem",
   "x": -5,
   "z": -1.6,
   "h": 90,
   "noi": [
    "Bugi đen sì rồi. Cháu lau giúp chú cái tủ kính, chú thay cho cái bugi mới."
   ],
   "sau": {
    "bugi": [
     "Bugi mới rồi đấy. Lần này đạp một phát là nổ."
    ]
   }
  }
 ],
 "qua": [
  [
   [
    -20,
    -2.9
   ],
   [
    10,
    -2.9
   ]
  ],
  [
   [
    0,
    -2
   ],
   [
    0,
    30
   ]
  ],
  [
   [
    14,
    3.5
   ],
   [
    28,
    3.5
   ],
   [
    28,
    -1.5
   ],
   [
    14,
    -1.5
   ]
  ],
  [
   [
    13,
    9.8
   ],
   [
    30,
    9.8
   ]
  ],
  [
   [
    -1.2,
    20
   ],
   [
    1.2,
    30
   ],
   [
    -1.2,
    14
   ]
  ]
 ],
 "xe": [
  [
   "wave",
   -5.2
  ],
  [
   "dream",
   -8.6
  ],
  [
   "xemay",
   -5.4
  ],
  [
   "wave",
   -8.8
  ]
 ]
};
