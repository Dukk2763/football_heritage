// ============================================================================
// DỮ LIỆU SA BÀN BÀN THẮNG & LOẠT SÚT LUÂN LƯU THỰC TẾ — 100 TRẬN CẦU KINH ĐIỂN
// (403 BÀN THẮNG TRONG TRẬN + 191 LƯỢT SÚT LUÂN LƯU 11M LỊCH SỬ)
// Tọa độ chuẩn sân 100 x 100:
// - Đội chủ nhà (home, bên trái) tấn công từ Trái -> Phải vào khung thành [99.2, 43..57]
//   (Chấm phạt đền phải: [88.8, 50] · Góc phạt góc phải-trên: [98, 3.5] · Phải-dưới: [98, 96.5])
// - Đội khách (away, bên phải) tấn công từ Phải -> Trái vào khung thành [0.8, 43..57]
//   (Chấm phạt đền trái: [11.2, 50] · Góc phạt góc trái-trên: [2, 3.5] · Trái-dưới: [2, 96.5])
// - Loạt sút luân lưu 11m: Cả 2 đội xếp hàng khoác vai ở vòng tròn giữa sân (x = 47..53)
//   và luân phiên bước lên chấm phạt đền khung thành Phải [88.8, 50] -> [99.2, 43..57].
// ============================================================================
(function () {
  'use strict';
  window.CLASSIC_GOAL_REPLAYS = {
  "cm-wc2022-final": [
    {
      "no": 1,
      "min": "23'",
      "scorer": "Lionel Messi (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "23'",
      "label": "Bàn 1 (23') · Messi 1–0",
      "summary": "Di María ngoặt bóng qua Dembélé bên cánh trái kiếm phạt đền; Messi đánh lừa Lloris mở tỉ số 1–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            64,
            78
          ],
          "to": [
            78,
            84
          ],
          "actor": "A. Mac Allister",
          "desc": "Mac Allister chuyền ra biên trái cho Ángel Di María đối mặt Ousmane Dembélé",
          "dur": 620
        },
        {
          "type": "dribble",
          "from": [
            78,
            84
          ],
          "to": [
            86,
            72
          ],
          "curve": [
            83,
            82
          ],
          "actor": "Á. Di María",
          "desc": "Di María đảo chân ngoặt bóng vào vòng cấm khiến Dembélé phạm lỗi từ phía sau — Phạt đền!",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            55.5
          ],
          "actor": "L. Messi (11m)",
          "desc": "Messi nhịp bước lạnh lùng chờ Lloris đổ sang phải rồi sút chìm vào góc trái! (1–0)",
          "dur": 580
        }
      ]
    },
    {
      "no": 2,
      "min": "36'",
      "scorer": "Ángel Di María",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "36'",
      "label": "Bàn 2 (36') · Di María 2–0",
      "summary": "Siêu phẩm phản công 5 chạm mẫu mực từ sân nhà: Molina → Mac Allister → Messi → Álvarez → Mac Allister → Di María.",
      "steps": [
        {
          "type": "pass",
          "from": [
            24,
            20
          ],
          "to": [
            36,
            35
          ],
          "actor": "N. Molina",
          "desc": "Nahuel Molina cắt bóng bên phần sân nhà rồi chuyền một chạm lên trung lộ cho Mac Allister",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            36,
            35
          ],
          "to": [
            48,
            22
          ],
          "actor": "A. Mac Allister",
          "desc": "Mac Allister đẩy bóng lên cho Lionel Messi đang quay lưng hút trung vệ Upamecano",
          "dur": 580
        },
        {
          "type": "through",
          "from": [
            48,
            22
          ],
          "to": [
            57,
            33
          ],
          "curve": [
            53,
            24
          ],
          "actor": "L. Messi",
          "desc": "Messi vẩy má ngoài chân trái cực nhanh mở toang khoảng trống cho Julián Álvarez",
          "dur": 620
        },
        {
          "type": "through",
          "from": [
            57,
            33
          ],
          "to": [
            77,
            40
          ],
          "actor": "J. Álvarez",
          "desc": "Álvarez chọc khe dọc trung lộ đúng đà băng tốc độ cao của Mac Allister",
          "dur": 740
        },
        {
          "type": "cross",
          "from": [
            77,
            40
          ],
          "to": [
            86,
            68
          ],
          "curve": [
            82,
            55
          ],
          "actor": "A. Mac Allister",
          "desc": "Mac Allister căng ngang một chạm sang thoáng cánh trái loại bỏ hoàn toàn Koundé",
          "dur": 720
        },
        {
          "type": "shot",
          "from": [
            86,
            68
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "Á. Di María",
          "desc": "Di María băng lên đặt lòng chân trái đập đất nảy qua tay Hugo Lloris! (2–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "80'",
      "scorer": "Kylian Mbappé (Pen)",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "80'",
      "label": "Bàn 3 (80') · Mbappé 2–1",
      "summary": "Kolo Muani bứt tốc vượt mặt Otamendi buộc trung vệ Argentina phạm lỗi trong vòng cấm; Mbappé sút phạt đền rút ngắn 1–2.",
      "steps": [
        {
          "type": "through",
          "from": [
            42,
            34
          ],
          "to": [
            22,
            38
          ],
          "actor": "R. Kolo Muani",
          "desc": "Kolo Muani cướp bóng bứt tốc xâm nhập vòng cấm khiến Otamendi kéo ngã — Phạt đền cho Pháp!",
          "dur": 780
        },
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            55.8
          ],
          "actor": "K. Mbappé (11m)",
          "desc": "Mbappé sút căng như búa bổ vào góc thấp bên phải dù Dibu Martínez chạm được đầu ngón tay! (2–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 4,
      "min": "81'",
      "scorer": "Kylian Mbappé",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "81'",
      "label": "Bàn 4 (81') · Mbappé 2–2",
      "summary": "Chỉ 97 giây sau: Coman cướp bóng của Messi, Rabiot bấm bóng để Mbappé bật tường một chạm với Thuram rồi vô-lê ngang người!",
      "steps": [
        {
          "type": "pass",
          "from": [
            54,
            72
          ],
          "to": [
            41,
            46
          ],
          "actor": "K. Coman",
          "desc": "Kingsley Coman đoạt bóng từ chân Messi ở giữa sân rồi triển khai nhanh cho Rabiot",
          "dur": 620
        },
        {
          "type": "through",
          "from": [
            41,
            46
          ],
          "to": [
            24,
            30
          ],
          "curve": [
            32,
            36
          ],
          "actor": "A. Rabiot",
          "desc": "Rabiot phất bóng bổng lên rìa vòng cấm cho Mbappé",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            24,
            30
          ],
          "to": [
            25,
            42
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé đánh đầu nhả một chạm vào trung lộ cho Marcus Thuram làm tường",
          "dur": 520
        },
        {
          "type": "through",
          "from": [
            25,
            42
          ],
          "to": [
            16.5,
            31
          ],
          "curve": [
            20,
            34
          ],
          "actor": "M. Thuram",
          "desc": "Thuram tâng bóng bổng trả lại đúng tầm băng vào vòng cấm của Mbappé",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            16.5,
            31
          ],
          "to": [
            0.8,
            55.2
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé ngả người bắt vô-lê một chạm sấm sét chéo góc gỡ hòa 2–2!",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "108'",
      "scorer": "Lionel Messi",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "108'",
      "label": "Bàn 5 (108') · Messi 3–2",
      "summary": "Pha phối hợp tam giác Enzo – Messi – Lautaro phá bẫy việt vị; Lloris cản cú sút của Lautaro và Messi ập vào đá bồi qua vạch vôi.",
      "steps": [
        {
          "type": "pass",
          "from": [
            63,
            48
          ],
          "to": [
            72,
            46
          ],
          "actor": "E. Fernández",
          "desc": "Enzo Fernández đập nhả nhanh ở trung lộ với Lionel Messi",
          "dur": 560
        },
        {
          "type": "through",
          "from": [
            72,
            46
          ],
          "to": [
            88,
            34
          ],
          "actor": "E. Fernández",
          "desc": "Enzo chọc khe xé toang hàng thủ Pháp cho Lautaro Martínez thoát xuống góc hẹp bên phải",
          "dur": 660
        },
        {
          "type": "rebound",
          "from": [
            88,
            34
          ],
          "to": [
            95.5,
            45
          ],
          "actor": "La. Martínez",
          "desc": "Lautaro nã đại bác góc hẹp buộc Hugo Lloris tung người đấm bóng bật ra trước cầu môn",
          "dur": 520
        },
        {
          "type": "pass",
          "from": [
            95.5,
            45
          ],
          "to": [
            94.5,
            51
          ],
          "actor": "H. Lloris (Đẩy ra)",
          "desc": "Bóng bật ra ngay khu 5m50 đúng vị trí Messi băng vào",
          "dur": 360
        },
        {
          "type": "shot",
          "from": [
            94.5,
            51
          ],
          "to": [
            99.1,
            51.5
          ],
          "actor": "L. Messi",
          "desc": "Messi đệm bóng cận thành bằng chân phải vượt qua vạch vôi trước khi Upamecano kịp phá! (3–2)",
          "dur": 480
        }
      ]
    },
    {
      "no": 6,
      "min": "118'",
      "scorer": "Kylian Mbappé (Pen)",
      "side": "away",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "118'",
      "label": "Bàn 6 (118') · Mbappé 3–3",
      "summary": "Cú sút xa của Mbappé sau quả phạt góc chạm khuỷu tay Montiel; Mbappé hoàn tất cú hat-trick Chung kết World Cup!",
      "steps": [
        {
          "type": "shot",
          "from": [
            21,
            38
          ],
          "to": [
            14.5,
            45
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé tung cú vô-lê ngoài vòng cấm đưa bóng trúng tay Gonzalo Montiel — Phạt đền lần 2!",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            44.5
          ],
          "actor": "K. Mbappé (11m)",
          "desc": "Mbappé đánh lừa Dibu Martínez sút vào góc cao bên trái hoàn tất cú Hat-trick lịch sử! (3–3)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-wc2026-final": [
    {
      "no": 1,
      "min": "109'",
      "scorer": "Dani Olmo",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "109'",
      "label": "Bàn 1 (109') · Dani Olmo 1–0",
      "summary": "Pedri mở bóng sang phải, Lamine Yamal đột phá vượt qua Tagliafico rồi trả ngược tuyến hai cho Dani Olmo đặt lòng quyết định.",
      "steps": [
        {
          "type": "pass",
          "from": [
            54,
            48
          ],
          "to": [
            67,
            22
          ],
          "actor": "Rodri → Pedri",
          "desc": "Rodri và Pedri luân chuyển bóng ở trung lộ rồi mở nhanh ra hành lang phải cho Lamine Yamal",
          "dur": 660
        },
        {
          "type": "dribble",
          "from": [
            67,
            22
          ],
          "to": [
            89,
            26
          ],
          "curve": [
            79,
            16
          ],
          "actor": "L. Yamal",
          "desc": "Lamine Yamal tăng tốc ngoặt bóng loại bỏ Tagliafico, xâm nhập sát đáy biên phải vòng cấm",
          "dur": 820
        },
        {
          "type": "pass",
          "from": [
            89,
            26
          ],
          "to": [
            84,
            52
          ],
          "actor": "L. Yamal",
          "desc": "Yamal nhả bóng sệt ngược ra tuyến hai loại bỏ tầm băng cắt của Cristian Romero",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            84,
            52
          ],
          "to": [
            99.2,
            55.5
          ],
          "actor": "D. Olmo",
          "desc": "Dani Olmo băng lên đặt lòng một chạm hiểm hóc vào góc xa hạ gục Emi Martínez! (1–0)",
          "dur": 560
        }
      ]
    }
  ],
  "cm-istanbul-2005": [
    {
      "no": 1,
      "min": "1'",
      "scorer": "Paolo Maldini",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "1'",
      "label": "Bàn 1 (1') · Maldini 1–0",
      "summary": "Ngay giây thứ 51: Andrea Pirlo treo bóng đá phạt chếch cánh phải về chấm 11m để đội trưởng Maldini vô-lê đập đất tung lưới.",
      "steps": [
        {
          "type": "cross",
          "from": [
            76,
            12
          ],
          "to": [
            87.5,
            51
          ],
          "curve": [
            83,
            28
          ],
          "actor": "A. Pirlo (Đá phạt)",
          "desc": "Pirlo treo quả đá phạt xoáy ngược ra tuyến hai thay vì câu sâu vào khu 5m50",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            87.5,
            51
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "P. Maldini (51s)",
          "desc": "Paolo Maldini bắt vô-lê chân phải đập đất xuyên qua rừng chân cầu thủ Liverpool! (1–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "39'",
      "scorer": "Hernán Crespo",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "39'",
      "label": "Bàn 2 (39') · Crespo 2–0",
      "summary": "Phản công tốc độ cao: Kaká kéo bóng từ giữa sân tỉa sang phải cho Shevchenko căng ngang dọn cỗ để Crespo đệm cận thành.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            46,
            50
          ],
          "to": [
            70,
            42
          ],
          "actor": "Kaká",
          "desc": "Kaká bứt tốc dẫn bóng phản công xộc thẳng vào trung lộ Liverpool",
          "dur": 740
        },
        {
          "type": "through",
          "from": [
            70,
            42
          ],
          "to": [
            88,
            28
          ],
          "actor": "Kaká",
          "desc": "Kaká tỉa bóng đúng nhịp sang nách phải vòng cấm cho Andriy Shevchenko",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            88,
            28
          ],
          "to": [
            93.5,
            55
          ],
          "actor": "A. Shevchenko",
          "desc": "Shevchenko căng ngang sệt cắt mặt khung thành loại bỏ thủ môn Jerzy Dudek",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            93.5,
            55
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "H. Crespo",
          "desc": "Hernán Crespo băng vào cột hai đệm lòng cận thành nâng tỉ số lên 2–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "44'",
      "scorer": "Hernán Crespo",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "44'",
      "label": "Bàn 3 (44') · Crespo 3–0",
      "summary": "Một trong những pha kiến tạo vĩ đại nhất lịch sử C1: Kaká xoay người qua Gerrard rồi chọc khe xoáy 40m cho Crespo bấm bóng qua Dudek.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            44,
            52
          ],
          "to": [
            51,
            48
          ],
          "actor": "Kaká",
          "desc": "Kaká đỡ bước một xoay người thoát khỏi cú xoạc của Steven Gerrard ngay vòng tròn giữa sân",
          "dur": 640
        },
        {
          "type": "through",
          "from": [
            51,
            48
          ],
          "to": [
            84,
            49
          ],
          "curve": [
            66,
            63
          ],
          "actor": "Kaká",
          "desc": "Kaká tung đường chọc khe cong 40m lách qua chân Jamie Carragher đặt Crespo đối mặt thủ môn!",
          "dur": 880
        },
        {
          "type": "shot",
          "from": [
            84,
            49
          ],
          "to": [
            99.2,
            48.5
          ],
          "curve": [
            92,
            43
          ],
          "actor": "H. Crespo",
          "desc": "Crespo chạm tinh tế bấm bóng kỹ thuật qua người Dudek đang lao ra! (3–0)",
          "dur": 580
        }
      ]
    },
    {
      "no": 4,
      "min": "54'",
      "scorer": "Steven Gerrard",
      "side": "away",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "54'",
      "label": "Bàn 4 (54') · Gerrard 3–1",
      "summary": "Riise tạt bóng chuẩn xác từ biên trái vào vòng cấm để đội trưởng Steven Gerrard bật cao lắc đầu hiểm hóc vào góc xa.",
      "steps": [
        {
          "type": "pass",
          "from": [
            34,
            24
          ],
          "to": [
            22,
            14
          ],
          "actor": "X. Alonso",
          "desc": "Xabi Alonso mở bóng ra hành lang cánh trái cho John Arne Riise",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            22,
            14
          ],
          "to": [
            12.5,
            49
          ],
          "curve": [
            15,
            28
          ],
          "actor": "J.A. Riise",
          "desc": "Riise tạt bóng xoáy tầm cao vượt qua đầu Jaap Stam vào giữa vòng cấm Milan",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            12.5,
            49
          ],
          "to": [
            0.8,
            55.5
          ],
          "actor": "S. Gerrard",
          "desc": "Gerrard bật cao đánh đầu lái bóng vào góc xa đánh bại Dida, thắp lửa ngược dòng! (3–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 5,
      "min": "56'",
      "scorer": "Vladimír Šmicer",
      "side": "away",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "56'",
      "label": "Bàn 5 (56') · Šmicer 3–2",
      "summary": "Hamann chuyền ngang ngoài vòng cấm, Vladimír Šmicer tung cú đại bác sệt từ cự ly 24m găm thẳng vào góc thấp.",
      "steps": [
        {
          "type": "pass",
          "from": [
            35,
            42
          ],
          "to": [
            26,
            56
          ],
          "actor": "D. Hamann",
          "desc": "Dietmar Hamann thu hồi bóng ở trung lộ rồi đẩy ngang cho Vladimír Šmicer khoảng trống trước vòng cấm",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            26,
            56
          ],
          "to": [
            0.8,
            44.5
          ],
          "actor": "V. Šmicer",
          "desc": "Šmicer nã cú sút xa chìm căng như kẻ chỉ từ 24m khiến Milan Baroš né người và Dida bó tay! (3–2)",
          "dur": 600
        }
      ]
    },
    {
      "no": 6,
      "min": "60'",
      "scorer": "Xabi Alonso",
      "side": "away",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "60'",
      "label": "Bàn 6 (60') · X. Alonso 3–3",
      "summary": "Baroš đánh gót cho Gerrard xâm nhập bị Gattuso kéo ngã; Dida đẩy cú sút 11m đầu tiên nhưng Xabi Alonso băng vào sút bồi nóc lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            20,
            50
          ],
          "to": [
            14,
            46
          ],
          "actor": "M. Baroš → Gerrard",
          "desc": "Baroš nhả gót một chạm để Gerrard lao vào vòng cấm buộc Gattuso phạm lỗi — Phạt đền!",
          "dur": 660
        },
        {
          "type": "rebound",
          "from": [
            11.2,
            50
          ],
          "to": [
            3.2,
            54.5
          ],
          "actor": "X. Alonso (11m)",
          "desc": "Xabi Alonso sút phạt đền chìm vào góc trái nhưng Dida xuất sắc đổ người đẩy bóng bật ra",
          "dur": 520
        },
        {
          "type": "pass",
          "from": [
            3.2,
            54.5
          ],
          "to": [
            6.8,
            52
          ],
          "actor": "Dida (Đẩy ra)",
          "desc": "Bóng nảy ngược trở lại khu 5m50",
          "dur": 350
        },
        {
          "type": "shot",
          "from": [
            6.8,
            52
          ],
          "to": [
            0.8,
            49.5
          ],
          "actor": "X. Alonso (Đá bồi)",
          "desc": "Xabi Alonso ập vào sút bồi chân trái tung nóc lưới hoàn tất 3 bàn trong 6 phút điên rồ! (3–3)",
          "dur": 480
        }
      ]
    }
  ],
  "cm-campnou-1999": [
    {
      "no": 1,
      "min": "6'",
      "scorer": "Mario Basler",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "6'",
      "label": "Bàn 1 (6') · Basler 0–1",
      "summary": "Ronny Johnsen phạm lỗi với Jancker sát vòng cấm; Mario Basler sút phạt chìm vòng qua hàng rào đánh lừa Peter Schmeichel.",
      "steps": [
        {
          "type": "shot",
          "from": [
            21,
            56
          ],
          "to": [
            0.8,
            55.5
          ],
          "curve": [
            12,
            62
          ],
          "actor": "M. Basler (Đá phạt)",
          "desc": "Mario Basler sút phạt chìm đi vòng qua mép ngoài hàng rào vào góc gần khiến Schmeichel chôn chân! (0–1)",
          "dur": 700
        }
      ]
    },
    {
      "no": 2,
      "min": "90+1'",
      "scorer": "Teddy Sheringham",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "90+1'",
      "label": "Bàn 2 (90+1') · Sheringham 1–1",
      "summary": "Phạt góc của Beckham (cả Schmeichel lên tham gia): Bayern phá ra rìa vòng cấm, Giggs vô-lê chân phải thành đường chuyền cho Sheringham xoay người quét bóng!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            91,
            52
          ],
          "curve": [
            94,
            74
          ],
          "actor": "D. Beckham (Phạt góc)",
          "desc": "Beckham câu phạt góc cánh trái vào khu hỗn loạn nơi cả thủ môn Schmeichel cũng băng lên",
          "dur": 740
        },
        {
          "type": "pass",
          "from": [
            91,
            52
          ],
          "to": [
            82,
            38
          ],
          "actor": "T. Fink (Phá ra)",
          "desc": "Hậu vệ Bayern phá bóng lửng ra rìa vòng cấm đúng vị trí Ryan Giggs chờ sẵn",
          "dur": 560
        },
        {
          "type": "pass",
          "from": [
            82,
            38
          ],
          "to": [
            92,
            49
          ],
          "actor": "R. Giggs",
          "desc": "Giggs sút nối bằng chân phải không thuận đưa bóng đi sệt thẳng tới chân Teddy Sheringham",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            92,
            49
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "T. Sheringham",
          "desc": "Sheringham xoay người đá nối cận thành sát cột dọc gỡ hòa 1–1 ở phút bù giờ 90+1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "90+3'",
      "scorer": "Ole Gunnar Solskjær",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "90+3'",
      "label": "Bàn 3 (90+3') · Solskjær 2–1",
      "summary": "Lại là phạt góc cánh trái của Beckham: Sheringham bật cao đánh đầu nối về cột hai cho \"Sát thủ có gương mặt trẻ thơ\" Solskjær đệm tung nóc lưới!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            92,
            46
          ],
          "curve": [
            94,
            72
          ],
          "actor": "D. Beckham (Phạt góc)",
          "desc": "Phút 92:17 — Beckham treo quả phạt góc xoáy vào cột gần",
          "dur": 740
        },
        {
          "type": "pass",
          "from": [
            92,
            46
          ],
          "to": [
            96,
            53
          ],
          "actor": "T. Sheringham",
          "desc": "Sheringham bật cao đánh đầu ngược đưa bóng sượt xuống sát vạch 5m50",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            96,
            53
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "O.G. Solskjær",
          "desc": "Solskjær vươn mũi giày chích bóng dội thẳng lên nóc lưới Oliver Kahn — Cú ăn ba bất tử! (2–1)",
          "dur": 480
        }
      ]
    }
  ],
  "cm-barca-real-5-0-2010": [
    {
      "no": 1,
      "min": "10'",
      "scorer": "Xavi Hernández",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "10'",
      "label": "Bàn 1 (10') · Xavi 1–0",
      "summary": "Iniesta chọc khe tinh tế từ trung lộ chạm gót Marcelo nảy lên vừa tầm để Xavi đỡ bóng rồi vẩy qua người Iker Casillas.",
      "steps": [
        {
          "type": "through",
          "from": [
            70,
            60
          ],
          "to": [
            88,
            46
          ],
          "curve": [
            79,
            55
          ],
          "actor": "A. Iniesta",
          "desc": "Andrés Iniesta tỉa đường chọc khe xé khe giữa cặp trung vệ Real cho Xavi âm thầm xâm nhập",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            88,
            46
          ],
          "to": [
            99.2,
            48
          ],
          "curve": [
            94,
            44
          ],
          "actor": "Xavi Hernández",
          "desc": "Xavi khống chế bằng gót rồi chích mũi giày bấm bóng qua người Casillas mở tỉ số 1–0!",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "18'",
      "scorer": "Pedro Rodríguez",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "18'",
      "label": "Bàn 2 (18') · Pedro 2–0",
      "summary": "Chuỗi 22 đường chuyền Tiki-Taka liên tiếp khép lại khi Xavi mở bóng sang trái, David Villa vượt qua Ramos căng ngang cho Pedro đệm cận thành.",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            44
          ],
          "to": [
            68,
            32
          ],
          "actor": "S. Busquets → Xavi",
          "desc": "Sau 20 nhịp đan bóng Tiki-Taka, Busquets chuyền lên cho Xavi điều phối",
          "dur": 580
        },
        {
          "type": "through",
          "from": [
            68,
            32
          ],
          "to": [
            85,
            78
          ],
          "curve": [
            75,
            58
          ],
          "actor": "Xavi Hernández",
          "desc": "Xavi mở bóng dài đảo cánh sang biên trái cho David Villa",
          "dur": 720
        },
        {
          "type": "dribble",
          "from": [
            85,
            78
          ],
          "to": [
            92,
            70
          ],
          "actor": "D. Villa",
          "desc": "David Villa đảo chân loại bỏ Sergio Ramos sát đáy biên trái",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            92,
            70
          ],
          "to": [
            95,
            50
          ],
          "actor": "D. Villa",
          "desc": "Villa căng ngang khiến Casillas vồ bóng trượt tay",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            95,
            50
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "Pedro Rodríguez",
          "desc": "Pedro ập vào đệm bóng cự ly gần nhân đôi cách biệt 2–0!",
          "dur": 460
        }
      ]
    },
    {
      "no": 3,
      "min": "55'",
      "scorer": "David Villa",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "55'",
      "label": "Bàn 3 (55') · D. Villa 3–0",
      "summary": "\"Số 9 ảo\" Lionel Messi lùi sâu hút Pepe & Carvalho rồi chọc khe xé toang bẫy việt vị cho David Villa cứa lòng chân phải.",
      "steps": [
        {
          "type": "pass",
          "from": [
            62,
            30
          ],
          "to": [
            72,
            48
          ],
          "actor": "Pedro → L. Messi",
          "desc": "Pedro nhả bóng vào trung lộ cho Số 9 ảo Messi lùi sâu nhận bóng",
          "dur": 580
        },
        {
          "type": "dribble",
          "from": [
            72,
            48
          ],
          "to": [
            76,
            52
          ],
          "actor": "L. Messi",
          "desc": "Messi nhử nhịp hút cả Pepe và Carvalho lao lên bẫy việt vị",
          "dur": 520
        },
        {
          "type": "through",
          "from": [
            76,
            52
          ],
          "to": [
            88,
            56
          ],
          "actor": "L. Messi",
          "desc": "Messi chọc khe sắc như dao cạo cho David Villa băng chéo từ cánh trái vào",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            88,
            56
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "D. Villa",
          "desc": "David Villa đặt lòng chân phải tung góc xa khung thành Casillas! (3–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 4,
      "min": "58'",
      "scorer": "David Villa",
      "side": "home",
      "scoreH": 4,
      "scoreA": 0,
      "tlMin": "58'",
      "label": "Bàn 4 (58') · D. Villa 4–0",
      "summary": "Chỉ 3 phút sau: Lại là Messi lùi tận vòng tròn giữa sân tung đường chọc khe cong 35m để Villa thoát xuống xỏ háng Casillas.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            54,
            48
          ],
          "to": [
            63,
            52
          ],
          "actor": "L. Messi",
          "desc": "Messi nhận bóng từ Xavi ở giữa sân, tăng tốc vượt qua Xabi Alonso",
          "dur": 620
        },
        {
          "type": "through",
          "from": [
            63,
            52
          ],
          "to": [
            88,
            62
          ],
          "curve": [
            75,
            68
          ],
          "actor": "L. Messi",
          "desc": "Messi vẽ đường chọc khe cong loại bỏ Sergio Ramos cho Villa băng xuống tốc độ cao",
          "dur": 780
        },
        {
          "type": "shot",
          "from": [
            88,
            62
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "D. Villa",
          "desc": "David Villa sút chìm một chạm xỏ thẳng qua hai chân Iker Casillas! (4–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 5,
      "min": "90+1'",
      "scorer": "Jeffrén Suárez",
      "side": "home",
      "scoreH": 5,
      "scoreA": 0,
      "tlMin": "90+1'",
      "label": "Bàn 5 (90+1') · Jeffrén 5–0",
      "summary": "Hai tài năng La Masia vào sân thay người phối hợp: Bojan Krkić thoát xuống cánh phải căng ngang cho Jeffrén trượt người đệm bóng ấn định \"La Manita\" 5–0.",
      "steps": [
        {
          "type": "through",
          "from": [
            70,
            32
          ],
          "to": [
            88,
            22
          ],
          "actor": "Bojan Krkić",
          "desc": "Bojan Krkić bứt tốc bên hành lang phải đón đường mở bóng chiều sâu",
          "dur": 680
        },
        {
          "type": "cross",
          "from": [
            88,
            22
          ],
          "to": [
            93.5,
            50
          ],
          "actor": "Bojan Krkić",
          "desc": "Bojan căng ngang tầm thấp cắt ngang mặt khung thành Real Madrid",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            93.5,
            50
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "Jeffrén Suárez",
          "desc": "Jeffrén lao người đệm bóng cận thành ấn định chiến thắng 5–0 kinh điển!",
          "dur": 480
        }
      ]
    }
  ],
  "cm-thuong-chau-2018": [
    {
      "no": 1,
      "min": "39'",
      "scorer": "Akram Afif (Pen)",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "39'",
      "label": "Bàn 1 (39') · Akram Afif 0–1",
      "summary": "Trọng tài Muhammad Taqi thổi phạt đền gây tranh cãi khi Almoez Ali ngã trong vòng cấm; Akram Afif mở tỉ số cho U23 Qatar.",
      "steps": [
        {
          "type": "cross",
          "from": [
            28,
            32
          ],
          "to": [
            13,
            48
          ],
          "curve": [
            20,
            38
          ],
          "actor": "U23 Qatar",
          "desc": "Quả treo bóng vào vòng cấm U23 Việt Nam dẫn đến tình huống phạt đền gây tranh cãi",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            45.5
          ],
          "actor": "Akram Afif (11m)",
          "desc": "Akram Afif sút phạt đền chìm vào góc phải đánh lừa Bùi Tiến Dũng (0–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "69'",
      "scorer": "Nguyễn Quang Hải",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "69'",
      "label": "Bàn 2 (69') · Quang Hải 1–1",
      "summary": "Quả tạt từ biên vào vòng cấm khiến hậu vệ Qatar phá hụt lập bập; Quang Hải chớp thời cơ tung cú vô-lê chân trái cận thành gỡ hòa 1–1!",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            82
          ],
          "to": [
            90,
            52
          ],
          "curve": [
            86,
            68
          ],
          "actor": "Phan Văn Đức / Hồng Duy",
          "desc": "Bóng được tạt xoáy từ cánh trái vào trung tâm vòng cấm U23 Qatar",
          "dur": 700
        },
        {
          "type": "pass",
          "from": [
            90,
            52
          ],
          "to": [
            91.5,
            44
          ],
          "actor": "Hậu vệ Qatar (Phá hụt)",
          "desc": "Hai cầu thủ Qatar va vào nhau phá hụt khiến bóng bật ra ngay tầm chân Quang Hải",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            91.5,
            44
          ],
          "to": [
            99.2,
            47
          ],
          "actor": "Nguyễn Quang Hải",
          "desc": "Quang Hải vung chân trái dứt điểm sấm sét ở cự ly gần xé toang lưới Al-Bakri! (1–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "87'",
      "scorer": "Almoez Ali",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "87'",
      "label": "Bàn 3 (87') · Almoez Ali 1–2",
      "summary": "Pha lộn xộn sau quả phạt góc của Qatar: bóng được đánh đầu nối vào khu 5m50 để Almoez Ali dứt điểm cận thành nâng tỉ số 2–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            11,
            46
          ],
          "curve": [
            7,
            24
          ],
          "actor": "Akram Afif (Phạt góc)",
          "desc": "Qatar treo phạt góc gây lộn xộn trước cầu môn U23 Việt Nam",
          "dur": 700
        },
        {
          "type": "pass",
          "from": [
            11,
            46
          ],
          "to": [
            6.5,
            52
          ],
          "actor": "T. Salman",
          "desc": "Bóng được đánh đầu nhồi tiếp vào sát vạch 5m50",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            6.5,
            52
          ],
          "to": [
            0.8,
            51
          ],
          "actor": "Almoez Ali",
          "desc": "Almoez Ali ập vào đệm cận thành đưa Qatar dẫn lại 2–1 ở phút 87",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "88'",
      "scorer": "Nguyễn Quang Hải",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "88'",
      "label": "Bàn 4 (88') · Quang Hải 2–2",
      "summary": "Chỉ 69 giây sau bàn thua: Quang Hải nhận bóng trước vòng cấm, quặt giả hai nhịp loại bỏ 2 tiền vệ Qatar rồi cứa lòng chân trái vẽ cầu vồng tuyệt mỹ!",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            42
          ],
          "to": [
            78,
            38
          ],
          "actor": "Lương Xuân Trường",
          "desc": "Ngay sau pha giao bóng, U23 Việt Nam đẩy bóng nhanh lên trước vòng cấm Qatar cho Quang Hải",
          "dur": 620
        },
        {
          "type": "dribble",
          "from": [
            78,
            38
          ],
          "to": [
            80.5,
            47
          ],
          "curve": [
            81,
            41
          ],
          "actor": "Nguyễn Quang Hải",
          "desc": "Quang Hải giả sút rồi ngoặt bóng sang chân trái cực dẻo làm lố đà liền 2 cầu thủ phòng ngự Qatar!",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            80.5,
            47
          ],
          "to": [
            99.2,
            56.5
          ],
          "curve": [
            90,
            61
          ],
          "actor": "Nguyễn Quang Hải",
          "desc": "Siêu phẩm cứa lòng chân trái từ 20m vẽ đường cong găm thẳng vào góc xa gỡ hòa 2–2 lịch sử!",
          "dur": 680
        }
      ]
    }
  ],
  "cm-aff2008-final": [
    {
      "no": 1,
      "min": "21'",
      "scorer": "Teerasil Dangda",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "21'",
      "label": "Bàn 1 (21') · Teerasil 0–1",
      "summary": "Sutee Suksomkit tạt bóng xoáy từ hành lang cánh trái để tiền đạo trẻ Teerasil Dangda bật cao đánh đầu mở tỉ số tại Mỹ Đình.",
      "steps": [
        {
          "type": "cross",
          "from": [
            24,
            18
          ],
          "to": [
            9.5,
            50
          ],
          "curve": [
            16,
            31
          ],
          "actor": "S. Sutee",
          "desc": "Sutee Suksomkit treo bóng chuẩn xác từ biên trái vào trung tâm vòng cấm ĐT Việt Nam",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            9.5,
            50
          ],
          "to": [
            0.8,
            47
          ],
          "actor": "Teerasil Dangda",
          "desc": "Teerasil Dangda bật cao đánh đầu cận thành hạ Dương Hồng Sơn, đưa tổng tỉ số về 2–2 (0–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "90+4'",
      "scorer": "Lê Công Vinh",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "90+4'",
      "label": "Bàn 2 (90+4') · Công Vinh 1–1",
      "summary": "Phút bù giờ cuối cùng: Minh Phương treo quả đá phạt từ biên trái, Lê Công Vinh lắc đầu ngược đưa bóng bay cầu vồng vào góc xa mang cúp Đông Nam Á đầu tiên về Việt Nam!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            70,
            82
          ],
          "to": [
            77,
            86
          ],
          "actor": "Lê Công Vinh",
          "desc": "Công Vinh nỗ lực đi bóng bị phạm lỗi bên hành lang cánh trái ở phút bù giờ cuối cùng",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            77,
            86
          ],
          "to": [
            88.5,
            45
          ],
          "curve": [
            83,
            66
          ],
          "actor": "Nguyễn Minh Phương (Đá phạt)",
          "desc": "Minh Phương treo bóng xoáy điểm rơi chuẩn từng centimet vào trước chấm 11m Thái Lan",
          "dur": 820
        },
        {
          "type": "shot",
          "from": [
            88.5,
            45
          ],
          "to": [
            99.2,
            43.5
          ],
          "curve": [
            94,
            38
          ],
          "actor": "Lê Công Vinh (90+4')",
          "desc": "CÚ ĐÁNH ĐẦU NGƯỢC BẤT TỬ! Bóng bay cầu vồng qua đầu Kosin rơi vào góc xa — VIỆT NAM VÔ ĐỊCH! (1–1)",
          "dur": 720
        }
      ]
    }
  ],
  "cm-mineirazo-2014": [
    {
      "no": 1,
      "min": "11'",
      "scorer": "Thomas Müller",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "11'",
      "label": "Bàn 1 (11') · Müller 0–1",
      "summary": "Toni Kroos đá phạt góc cánh phải, David Luiz bỏ quên Thomas Müller ở cột hai để tiền đạo Đức thoải mái đệm lòng mở tỉ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            9.5,
            43
          ],
          "curve": [
            7,
            70
          ],
          "actor": "T. Kroos (Phạt góc)",
          "desc": "Toni Kroos treo phạt góc vượt qua đám đông trung vệ Brazil về phía cột xa",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            9.5,
            43
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "T. Müller",
          "desc": "Thomas Müller hoàn toàn không bị ai kèm đặt lòng vô-lê cận thành mở tỉ số 1–0 cho Đức!",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "23'",
      "scorer": "Miroslav Klose",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "23'",
      "label": "Bàn 2 (23') · Klose 0–2",
      "summary": "Kroos chọc khe cho Müller nhả ngược; Júlio César đẩy cú sút đầu của Klose nhưng huyền thoại Đức ập vào đá bồi lập kỷ lục 16 bàn World Cup!",
      "steps": [
        {
          "type": "through",
          "from": [
            28,
            45
          ],
          "to": [
            13,
            58
          ],
          "actor": "T. Kroos",
          "desc": "Kroos chọc khe xuyên tuyến vào vòng cấm cho Thomas Müller băng xuống",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            13,
            58
          ],
          "to": [
            12,
            48
          ],
          "actor": "T. Müller",
          "desc": "Müller nhả bóng ngược một chạm cho Miroslav Klose ở trung tâm vòng cấm",
          "dur": 520
        },
        {
          "type": "rebound",
          "from": [
            12,
            48
          ],
          "to": [
            4.2,
            49
          ],
          "actor": "M. Klose",
          "desc": "Klose sút lần một bị thủ môn Júlio César đổ người đẩy ra",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            7.5,
            49
          ],
          "to": [
            0.8,
            53
          ],
          "actor": "M. Klose (Bàn WC #16)",
          "desc": "Klose lập tức đá bồi tung lưới, chính thức độc chiếm kỷ lục 16 bàn thắng lịch sử World Cup! (0–2)",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "24'",
      "scorer": "Toni Kroos",
      "side": "away",
      "scoreH": 0,
      "scoreA": 3,
      "tlMin": "24'",
      "label": "Bàn 3 (24') · Kroos 0–3",
      "summary": "Chỉ 69 giây sau: Philipp Lahm căng ngang từ cánh phải, Müller sút hụt vô tình nhường bóng đúng tầm chân trái Toni Kroos nã đại bác.",
      "steps": [
        {
          "type": "pass",
          "from": [
            32,
            34
          ],
          "to": [
            17,
            82
          ],
          "curve": [
            24,
            60
          ],
          "actor": "M. Özil → P. Lahm",
          "desc": "Özil mở bóng thoáng ra biên phải cho đội trưởng Philipp Lahm băng lên",
          "dur": 660
        },
        {
          "type": "cross",
          "from": [
            17,
            82
          ],
          "to": [
            17,
            46
          ],
          "actor": "P. Lahm",
          "desc": "Lahm căng ngang tầm thấp cắt ngang rìa vòng cấm (Müller bước hụt làm lỡ nhịp hàng thủ Brazil)",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            17,
            46
          ],
          "to": [
            0.8,
            55
          ],
          "actor": "T. Kroos",
          "desc": "Toni Kroos bắt nửa nảy bằng chân trái không thuận cháy lưới Júlio César! (0–3)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "26'",
      "scorer": "Toni Kroos",
      "side": "away",
      "scoreH": 0,
      "scoreA": 4,
      "tlMin": "26'",
      "label": "Bàn 4 (26') · Kroos 0–4",
      "summary": "Brazil vừa giao bóng, Kroos cướp bóng ngay trong chân Fernandinho rồi đập nhả 2 chạm với Sami Khedira trước khi đệm vào lưới trống!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            27,
            52
          ],
          "to": [
            21,
            48
          ],
          "actor": "T. Kroos (Cướp bóng)",
          "desc": "Kroos ập vào cướp bóng ngay trong chân Fernandinho trước vòng cấm Brazil!",
          "dur": 560
        },
        {
          "type": "pass",
          "from": [
            21,
            48
          ],
          "to": [
            14,
            58
          ],
          "actor": "T. Kroos",
          "desc": "Kroos chuyền ngang cho Sami Khedira hút cả thủ môn Júlio César lẫn Dante",
          "dur": 520
        },
        {
          "type": "pass",
          "from": [
            14,
            58
          ],
          "to": [
            12.5,
            47
          ],
          "actor": "S. Khedira",
          "desc": "Khedira đồng đội chuyền ngang trả lại cho Kroos trước khung thành bỏ trống",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            12.5,
            47
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "T. Kroos",
          "desc": "Toni Kroos nhẹ nhàng đệm bóng hoàn tất cú đúp chỉ trong 179 giây! (0–4)",
          "dur": 460
        }
      ]
    },
    {
      "no": 5,
      "min": "29'",
      "scorer": "Sami Khedira",
      "side": "away",
      "scoreH": 0,
      "scoreA": 5,
      "tlMin": "29'",
      "label": "Bàn 5 (29') · Khedira 0–5",
      "summary": "Mats Hummels cắt bóng dâng cao tới sát vòng cấm Brazil, Khedira bật tường với Mesut Özil rồi sút tung lưới nâng tỉ số 5–0 sau 29 phút!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            48,
            42
          ],
          "to": [
            27,
            46
          ],
          "actor": "M. Hummels",
          "desc": "Trung vệ Hummels cắt bóng ở giữa sân rồi dốc thẳng một mạch tới sát khu chữ D Brazil",
          "dur": 680
        },
        {
          "type": "pass",
          "from": [
            27,
            46
          ],
          "to": [
            20,
            52
          ],
          "actor": "M. Hummels → S. Khedira",
          "desc": "Hummels nhả bóng cho Sami Khedira ở trung lộ",
          "dur": 500
        },
        {
          "type": "pass",
          "from": [
            20,
            52
          ],
          "to": [
            13,
            35
          ],
          "actor": "S. Khedira → M. Özil",
          "desc": "Khedira đẩy sang nách trái cho Mesut Özil hút Maicon và César",
          "dur": 520
        },
        {
          "type": "pass",
          "from": [
            13,
            35
          ],
          "to": [
            14.5,
            49
          ],
          "actor": "M. Özil",
          "desc": "Özil trả ngược một chạm dọn cỗ ra giữa vòng cấm",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            14.5,
            49
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "S. Khedira",
          "desc": "Khedira đặt lòng chuẩn xác nâng tỉ số lên 5–0 chỉ sau 29 phút thi đấu!",
          "dur": 500
        }
      ]
    },
    {
      "no": 6,
      "min": "69'",
      "scorer": "André Schürrle",
      "side": "away",
      "scoreH": 0,
      "scoreA": 6,
      "tlMin": "69'",
      "label": "Bàn 6 (69') · Schürrle 0–6",
      "summary": "Philipp Lahm thoát xuống bên cánh phải nhận đường chuyền của Müller rồi căng ngang cho siêu dự bị André Schürrle đệm bóng.",
      "steps": [
        {
          "type": "pass",
          "from": [
            26,
            70
          ],
          "to": [
            14,
            78
          ],
          "actor": "T. Müller → P. Lahm",
          "desc": "Thomas Müller chọc bóng xuống hành lang phải cho Lahm xâm nhập vòng cấm",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            14,
            78
          ],
          "to": [
            10.5,
            50
          ],
          "actor": "P. Lahm",
          "desc": "Lahm căng ngang sệt thuận lợi vào giữa cầu môn Brazil",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            10.5,
            50
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "A. Schürrle",
          "desc": "André Schürrle băng vào đệm lòng một chạm nâng tỉ số lên 6–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 7,
      "min": "79'",
      "scorer": "André Schürrle",
      "side": "away",
      "scoreH": 0,
      "scoreA": 7,
      "tlMin": "79'",
      "label": "Bàn 7 (79') · Schürrle 0–7",
      "summary": "Müller chuyền bổng từ biên trái để Schürrle đỡ bước một rồi nã đại bác chân trái góc hẹp dội mép dưới xà ngang vào lưới!",
      "steps": [
        {
          "type": "cross",
          "from": [
            25,
            22
          ],
          "to": [
            12,
            33
          ],
          "curve": [
            18,
            25
          ],
          "actor": "T. Müller",
          "desc": "Müller phất bóng chéo vào nách trái vòng cấm cho Schürrle bứt tốc vượt David Luiz",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            12,
            33
          ],
          "to": [
            0.8,
            46
          ],
          "actor": "A. Schürrle",
          "desc": "Schürrle vung chân trái nã đại bác góc hẹp dội mép dưới xà ngang tung lưới — 7–0 kinh hoàng!",
          "dur": 520
        }
      ]
    },
    {
      "no": 8,
      "min": "90'",
      "scorer": "Oscar",
      "side": "home",
      "scoreH": 1,
      "scoreA": 7,
      "tlMin": "90'",
      "label": "Bàn 8 (90') · Oscar 1–7",
      "summary": "Marcelo phất đường chuyền dài dọc biên trái để Oscar thoát xuống ngoặt qua Boateng rồi dứt điểm hạ Manuel Neuer gỡ 1–7.",
      "steps": [
        {
          "type": "through",
          "from": [
            42,
            74
          ],
          "to": [
            78,
            60
          ],
          "actor": "Marcelo",
          "desc": "Marcelo phất bóng dài phản công lên phía trước cho Oscar bứt tốc",
          "dur": 720
        },
        {
          "type": "dribble",
          "from": [
            78,
            60
          ],
          "to": [
            88,
            52
          ],
          "actor": "Oscar",
          "desc": "Oscar ngoặt bóng loại bỏ Jérôme Boateng trong vòng cấm Đức",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            88,
            52
          ],
          "to": [
            99.2,
            47
          ],
          "actor": "Oscar",
          "desc": "Oscar sút qua người Manuel Neuer ghi bàn danh dự 1–7 cho Brazil",
          "dur": 520
        }
      ]
    }
  ],
  "cm-remontada-2017": [
    {
      "no": 1,
      "min": "3'",
      "scorer": "Luis Suárez",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "3'",
      "label": "Bàn 1 (3') · Suárez 1–0",
      "summary": "Rafinha tạt bóng từ cánh phải gây lộn xộn, bóng nảy cao trước khu 5m50 và Luis Suárez đánh đầu cầu vồng qua tay Kevin Trapp.",
      "steps": [
        {
          "type": "cross",
          "from": [
            80,
            18
          ],
          "to": [
            91,
            48
          ],
          "curve": [
            86,
            30
          ],
          "actor": "Rafinha",
          "desc": "Rafinha tạt bóng vào vòng cấm khiến hàng thủ PSG phá bóng bật bổng lên không trung",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            92.5,
            48
          ],
          "to": [
            99.2,
            51
          ],
          "curve": [
            96,
            45
          ],
          "actor": "L. Suárez",
          "desc": "Luis Suárez ập vào đánh đầu rót qua đầu Trapp vượt vạch vôi trước khi Meunier phá ra! (1–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "40'",
      "scorer": "Layvin Kurzawa (OG)",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "40'",
      "label": "Bàn 2 (40') · Kurzawa OG 2–0",
      "summary": "Suárez bấm bóng cho Iniesta thoát sát vạch vôi đáy biên đánh gót ngược qua Marquinhos khiến Kurzawa lúng túng đá phản lưới nhà.",
      "steps": [
        {
          "type": "through",
          "from": [
            79,
            44
          ],
          "to": [
            95,
            38
          ],
          "actor": "L. Suárez",
          "desc": "Suárez bấm bóng vào vòng cấm cho đội trưởng Andrés Iniesta lẻn sau lưng Marquinhos",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            95,
            38
          ],
          "to": [
            93.5,
            51
          ],
          "actor": "A. Iniesta (Đánh gót)",
          "desc": "Iniesta rướn người đánh gót điệu nghệ ngay trên vạch biên ngang qua tay Trapp!",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            93.5,
            51
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "L. Kurzawa (Phản lưới)",
          "desc": "Bóng đập chân Layvin Kurzawa đổi hướng bay thẳng vào góc gần lưới PSG! (2–0)",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "50'",
      "scorer": "Lionel Messi (Pen)",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "50'",
      "label": "Bàn 3 (50') · Messi 3–0",
      "summary": "Iniesta chọc khe cho Neymar thoát xuống bên trái khi Meunier trượt ngã ngáng đường; Messi sút phạt đền uy lực nâng tỉ số 3–0.",
      "steps": [
        {
          "type": "through",
          "from": [
            76,
            66
          ],
          "to": [
            90,
            68
          ],
          "actor": "A. Iniesta → Neymar",
          "desc": "Neymar băng xuống vòng cấm và vấp ngã qua người Thomas Meunier vừa trượt chân — Phạt đền!",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "L. Messi (11m)",
          "desc": "Lionel Messi nã đại bác 11m căng như kẻ chỉ vào góc trái đánh bại Kevin Trapp! (3–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "62'",
      "scorer": "Edinson Cavani",
      "side": "away",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "62'",
      "label": "Bàn 4 (62') · Cavani 3–1",
      "summary": "Từ quả đá phạt dài của PSG, Kurzawa băng xuống đánh đầu nhả ngược để Edinson Cavani bắt vô-lê cháy lưới ter Stegen!",
      "steps": [
        {
          "type": "cross",
          "from": [
            42,
            40
          ],
          "to": [
            8,
            34
          ],
          "curve": [
            24,
            28
          ],
          "actor": "PSG (Đá phạt dài)",
          "desc": "PSG treo bóng bổng sâu về cột xa bên trái vòng cấm Barcelona",
          "dur": 740
        },
        {
          "type": "pass",
          "from": [
            8,
            34
          ],
          "to": [
            12.5,
            49
          ],
          "actor": "L. Kurzawa",
          "desc": "Kurzawa bật cao đánh đầu trả ngược thuận lợi ra trung tâm vòng cấm",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            12.5,
            49
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "E. Cavani",
          "desc": "Edinson Cavani tung cú nửa nảy sấm sét tung nóc lưới, buộc Barca phải ghi thêm 3 bàn! (3–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "88'",
      "scorer": "Neymar Jr",
      "side": "home",
      "scoreH": 4,
      "scoreA": 1,
      "tlMin": "88'",
      "label": "Bàn 5 (88') · Neymar 4–1",
      "summary": "Phút 88: Neymar vẽ tuyệt phẩm đá phạt hàng rào chếch cánh trái găm thẳng vào góc chữ A gần khiến Kevin Trapp đứng chôn chân!",
      "steps": [
        {
          "type": "shot",
          "from": [
            79,
            72
          ],
          "to": [
            99.2,
            56.5
          ],
          "curve": [
            89,
            76
          ],
          "actor": "Neymar Jr (Đá phạt)",
          "desc": "Neymar cứa lòng đá phạt tuyệt mỹ vòng qua hàng rào găm thẳng góc chữ A khung thành PSG! (4–1)",
          "dur": 720
        }
      ]
    },
    {
      "no": 6,
      "min": "90+1'",
      "scorer": "Neymar Jr (Pen)",
      "side": "home",
      "scoreH": 5,
      "scoreA": 1,
      "tlMin": "90+1'",
      "label": "Bàn 6 (90+1') · Neymar 5–1",
      "summary": "Messi phất bóng bổng để Suárez cài người ngã trước Marquinhos; Neymar nhảy chân sáo đánh lừa Trapp nâng tỉ số 5–1!",
      "steps": [
        {
          "type": "cross",
          "from": [
            72,
            46
          ],
          "to": [
            90,
            47
          ],
          "curve": [
            81,
            40
          ],
          "actor": "L. Messi → Suárez",
          "desc": "Messi bấm bóng qua đầu hàng thủ PSG cho Suárez xâm nhập dẫn đến quả phạt đền phút 90",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            55.5
          ],
          "actor": "Neymar Jr (11m)",
          "desc": "Neymar dừng nhịp lạnh lùng đánh lừa Kevin Trapp sút vào góc phải — Tỉ số 5–1 (chung cuộc 5–5)!",
          "dur": 540
        }
      ]
    },
    {
      "no": 7,
      "min": "90+5'",
      "scorer": "Sergi Roberto",
      "side": "home",
      "scoreH": 6,
      "scoreA": 1,
      "tlMin": "90+5'",
      "label": "Bàn 7 (90+5') · S. Roberto 6–1",
      "summary": "Giây 94:40 (cả ter Stegen lên giữa sân đoạt lại bóng): Neymar ngoặt sang chân trái rồi bấm bóng chéo vào vòng cấm cho Sergi Roberto bay người đệm vô-lê lịch sử!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            69,
            62
          ],
          "to": [
            73,
            54
          ],
          "actor": "Neymar Jr",
          "desc": "Sau khi ter Stegen câu đá phạt bị phá ra, Neymar nhận bóng ngoặt vào trung lộ bằng chân trái",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            73,
            54
          ],
          "to": [
            93.5,
            47
          ],
          "curve": [
            84,
            42
          ],
          "actor": "Neymar Jr",
          "desc": "Neymar tung cú bấm bóng xoáy điểm rơi xé toang bẫy việt vị của hàng thủ PSG!",
          "dur": 780
        },
        {
          "type": "shot",
          "from": [
            93.5,
            47
          ],
          "to": [
            99.2,
            49.5
          ],
          "actor": "Sergi Roberto (94:40)",
          "desc": "SERGI ROBERTO BAY NGƯỜI ĐỆM BÓNG! LA REMONTADA 6–1 (CHUNG CUỘC 6–5) LÀM RUNG CHUYỂN ĐỊA CẦU!",
          "dur": 540
        }
      ]
    }
  ],
  "cm-anfield-2019": [
    {
      "no": 1,
      "min": "7'",
      "scorer": "Divock Origi",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "7'",
      "label": "Bàn 1 (7') · Origi 1–0",
      "summary": "Jordi Alba đánh đầu chuyền về bất cẩn, Mané cướp bóng chọc cho Henderson sút buộc ter Stegen đẩy ra đúng chân Divock Origi đệm lưới trống.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            64
          ],
          "to": [
            84,
            44
          ],
          "actor": "S. Mané",
          "desc": "Sadio Mané cắt pha đánh đầu về lỗi của Alba rồi tỉa bóng cho đội trưởng Jordan Henderson xâm nhập",
          "dur": 640
        },
        {
          "type": "rebound",
          "from": [
            84,
            44
          ],
          "to": [
            95,
            48
          ],
          "actor": "J. Henderson",
          "desc": "Henderson rướn người sút chéo góc buộc ter Stegen đổ người đẩy bóng sang ngang",
          "dur": 540
        },
        {
          "type": "pass",
          "from": [
            95,
            48
          ],
          "to": [
            94,
            55
          ],
          "actor": "ter Stegen (Đẩy ra)",
          "desc": "Bóng nảy sang cột hai đúng đà băng vào của Divock Origi",
          "dur": 360
        },
        {
          "type": "shot",
          "from": [
            94,
            55
          ],
          "to": [
            99.2,
            53
          ],
          "actor": "D. Origi",
          "desc": "Origi dễ dàng đệm bóng vào lưới trống mở tỉ số ngay phút thứ 7 tại Anfield! (1–0)",
          "dur": 460
        }
      ]
    },
    {
      "no": 2,
      "min": "54'",
      "scorer": "Georginio Wijnaldum",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "54'",
      "label": "Bàn 2 (54') · Wijnaldum 2–0",
      "summary": "Trent Alexander-Arnold giật bóng cướp lại từ Jordi Alba bên biên phải rồi căng ngang vào vòng cấm cho Wijnaldum băng lên sút tung lưới.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            76,
            14
          ],
          "to": [
            88,
            16
          ],
          "actor": "T. Alexander-Arnold",
          "desc": "Alexander-Arnold cướp bóng ngay trong chân Alba rồi dốc sát biên phải",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            88,
            16
          ],
          "to": [
            88.5,
            49
          ],
          "actor": "T. Alexander-Arnold",
          "desc": "Trent căng ngang mạnh tầm thấp chạm nhẹ Rakitić lăn đúng giữa vòng cấm",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            88.5,
            49
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "G. Wijnaldum",
          "desc": "Wijnaldum băng từ tuyến hai lên dứt điểm một chạm xuyên qua bụng ter Stegen! (2–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "56'",
      "scorer": "Georginio Wijnaldum",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "56'",
      "label": "Bàn 3 (56') · Wijnaldum 3–0",
      "summary": "Chỉ 122 giây sau: Xherdan Shaqiri treo bóng điểm rơi từ cánh trái để Wijnaldum bật cao đánh đầu cháy góc cao gỡ hòa 3–3 chung cuộc!",
      "steps": [
        {
          "type": "pass",
          "from": [
            72,
            82
          ],
          "to": [
            80,
            86
          ],
          "actor": "J. Milner → X. Shaqiri",
          "desc": "Milner nhả bóng xuống hành lang trái cho Xherdan Shaqiri lấy đà tạt bóng",
          "dur": 540
        },
        {
          "type": "cross",
          "from": [
            80,
            86
          ],
          "to": [
            89.5,
            49
          ],
          "curve": [
            85,
            68
          ],
          "actor": "X. Shaqiri",
          "desc": "Shaqiri tạt bóng chân trái xoáy vòng cung hoàn hảo vào giữa cặp Piqué – Lenglet",
          "dur": 720
        },
        {
          "type": "shot",
          "from": [
            89.5,
            49
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "G. Wijnaldum",
          "desc": "Wijnaldum bật nhảy lắc đầu sấm sét găm góc chữ A — Anfield nổ tung với bàn 3–0!",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "79'",
      "scorer": "Divock Origi",
      "side": "home",
      "scoreH": 4,
      "scoreA": 0,
      "tlMin": "79'",
      "label": "Bàn 4 (79') · Origi 4–0",
      "summary": "\"CORNER TAKEN QUICKLY... ORIGI!\" — Alexander-Arnold giả bỏ đi rồi bất ngờ quay lại căng phạt góc nhanh khi toàn bộ hàng thủ Barca mất tập trung!",
      "steps": [
        {
          "type": "pass",
          "from": [
            98,
            4
          ],
          "to": [
            91.5,
            46
          ],
          "actor": "T. Alexander-Arnold (Phạt góc nhanh)",
          "desc": "Trent giả bước nhường Shaqiri rồi bất thình lình xoay người căng sệt cực nhanh vào vòng cấm khi Barca còn đang quay lưng!",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            91.5,
            46
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "D. Origi",
          "desc": "Divock Origi hoàn toàn không ai kèm đá nối một chạm vào góc cao ấn định kỳ tích 4–0 bất tử!",
          "dur": 480
        }
      ]
    }
  ],
  "cm-wc1970-final": [
    {
      "no": 1,
      "min": "18'",
      "scorer": "Pelé",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "18'",
      "label": "Bàn 1 (18') · Pelé 1–0",
      "summary": "Tostão ném biên nhanh cho Rivellino tạt bổng bằng chân phải vào cột hai để Pelé bật cao treo mình trên không đánh đầu hạ Albertosi.",
      "steps": [
        {
          "type": "pass",
          "from": [
            78,
            96
          ],
          "to": [
            80,
            84
          ],
          "actor": "Tostão → Rivellino",
          "desc": "Tostão ném biên cánh trái cho Roberto Rivellino xoay người tạt bóng ngay",
          "dur": 540
        },
        {
          "type": "cross",
          "from": [
            80,
            84
          ],
          "to": [
            91.5,
            44
          ],
          "curve": [
            86,
            66
          ],
          "actor": "Rivellino",
          "desc": "Rivellino treo bóng bổng về cột hai vượt tầm kiểm soát của hàng thủ Ý",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            91.5,
            44
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "Pelé",
          "desc": "Vua bóng đá Pelé bật cao đè đầu Tarcisio Burgnich lắc đầu dũng mãnh mở tỉ số 1–0!",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "37'",
      "scorer": "Roberto Boninsegna",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "37'",
      "label": "Bàn 2 (37') · Boninsegna 1–1",
      "summary": "Clodoaldo đánh gót lỗi bên phần sân nhà, Roberto Boninsegna cướp bóng vượt qua cả thủ môn Félix băng ra rồi sút vào lưới trống.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            29,
            48
          ],
          "to": [
            18,
            45
          ],
          "curve": [
            23,
            39
          ],
          "actor": "R. Boninsegna",
          "desc": "Boninsegna cắt đường đánh gót hỏng của Clodoaldo, lừa qua cả thủ môn Félix lao ra ngoài vòng cấm",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            18,
            45
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "R. Boninsegna",
          "desc": "Boninsegna bình tĩnh sút chân trái vào khung thành bỏ trống gỡ hòa 1–1 cho ĐT Ý!",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "66'",
      "scorer": "Gérson",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "66'",
      "label": "Bàn 3 (66') · Gérson 2–1",
      "summary": "\"Bộ não\" Gérson nhận bóng trung lộ, lách qua một tiền vệ Ý rồi tung cú nã đại bác chân trái từ cự ly 20m găm thẳng góc thấp!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            71,
            56
          ],
          "to": [
            78.5,
            51
          ],
          "actor": "Gérson",
          "desc": "Gérson đẩy bóng ngang tìm khoảng trống ngay trước vòng cung 16m50 của ĐT Ý",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            78.5,
            51
          ],
          "to": [
            99.2,
            45
          ],
          "actor": "Gérson",
          "desc": "Gérson vung cái chân trái vàng nã đại bác chéo góc hạ gục Albertosi nâng tỉ số 2–1!",
          "dur": 560
        }
      ]
    },
    {
      "no": 4,
      "min": "71'",
      "scorer": "Jairzinho",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "71'",
      "label": "Bàn 4 (71') · Jairzinho 3–1",
      "summary": "Gérson phất bóng dài 45m từ sân nhà lên vòng cấm để Pelé hãm ngực đánh đầu nhả cho Jairzinho băng vào ghi bàn trận thứ 6 liên tiếp!",
      "steps": [
        {
          "type": "cross",
          "from": [
            46,
            52
          ],
          "to": [
            87,
            46
          ],
          "curve": [
            66,
            38
          ],
          "actor": "Gérson",
          "desc": "Gérson phất đường chuyền dài vượt tuyến chính xác từng mét lên thẳng vòng cấm cho Pelé",
          "dur": 820
        },
        {
          "type": "pass",
          "from": [
            87,
            46
          ],
          "to": [
            91,
            54
          ],
          "actor": "Pelé",
          "desc": "Pelé bật cao đánh đầu nhả bóng ngang dọn cỗ loại bỏ Facchetti",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            91,
            54
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "Jairzinho",
          "desc": "Jairzinho ập vào dứt điểm cận thành — ghi bàn trong cả 6 trận liên tiếp tại World Cup 1970! (3–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "86'",
      "scorer": "Carlos Alberto",
      "side": "home",
      "scoreH": 4,
      "scoreA": 1,
      "tlMin": "86'",
      "label": "Bàn 5 (86') · Carlos Alberto 4–1",
      "summary": "Bàn thắng đồng đội vĩ đại nhất mọi thời đại: Clodoaldo rê qua 4 cầu thủ Ý → Rivellino → Jairzinho → Pelé dừng bóng rồi lăn ngang không cần nhìn cho đội trưởng Carlos Alberto nã pháo!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            34,
            62
          ],
          "to": [
            46,
            76
          ],
          "curve": [
            40,
            68
          ],
          "actor": "Clodoaldo",
          "desc": "Clodoaldo nhảy múa lừa bóng qua liền 4 cầu thủ Ý bên phần sân nhà Brazil!",
          "dur": 760
        },
        {
          "type": "pass",
          "from": [
            46,
            76
          ],
          "to": [
            54,
            86
          ],
          "actor": "Clodoaldo → Rivellino",
          "desc": "Clodoaldo đẩy bóng ra biên trái cho Roberto Rivellino",
          "dur": 520
        },
        {
          "type": "through",
          "from": [
            54,
            86
          ],
          "to": [
            74,
            78
          ],
          "actor": "Rivellino → Jairzinho",
          "desc": "Rivellino phất dọc biên trái cho Jairzinho (đã đảo cánh sang trái) tăng tốc",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            74,
            78
          ],
          "to": [
            80,
            64
          ],
          "actor": "Jairzinho",
          "desc": "Jairzinho ngoặt bóng vào trung lộ kéo toàn bộ hàng thủ Ý lệch sang cánh trái",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            80,
            64
          ],
          "to": [
            79,
            49
          ],
          "actor": "Jairzinho → Pelé",
          "desc": "Jairzinho chuyền ngang vào trung tâm trước vòng cấm cho Pelé",
          "dur": 520
        },
        {
          "type": "through",
          "from": [
            79,
            49
          ],
          "to": [
            87,
            30
          ],
          "actor": "Pelé",
          "desc": "Pelé dừng bóng 1 nhịp rồi điềm tĩnh lăn nhẹ sang khoảng trống mênh mông bên phải cho đội trưởng băng lên!",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            87,
            30
          ],
          "to": [
            99.2,
            55.5
          ],
          "actor": "Carlos Alberto (C)",
          "desc": "Hậu vệ phải Carlos Alberto lao lên như tàu tốc hành nã đại bác một chạm cháy góc xa! (4–1)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-wc1970-game-of-century": [
    {
      "no": 1,
      "min": "8'",
      "scorer": "Roberto Boninsegna",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "8'",
      "label": "Bàn 1 (8') · Boninsegna 1–0",
      "summary": "Boninsegna bật tường với Gigi Riva trước vòng cấm, bóng bật hậu vệ Đức nảy ra và Boninsegna nã chân trái chìm hạ Sepp Maier.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            48
          ],
          "to": [
            81,
            56
          ],
          "actor": "R. Boninsegna → G. Riva",
          "desc": "Boninsegna phối hợp đập nhả với Gigi Riva ngay rìa vòng cấm Tây Đức",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            81,
            56
          ],
          "to": [
            79.5,
            47
          ],
          "actor": "Bóng bật ra",
          "desc": "Hậu vệ Schulz cản bóng bật ngược lại đúng tầm chân trái của Boninsegna",
          "dur": 460
        },
        {
          "type": "shot",
          "from": [
            79.5,
            47
          ],
          "to": [
            99.2,
            55
          ],
          "actor": "R. Boninsegna",
          "desc": "Boninsegna tung cú sút sệt hiểm hóc từ 18m mở tỉ số 1–0 cho Azzurri!",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "90'",
      "scorer": "Karl-Heinz Schnellinger",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "90'",
      "label": "Bàn 2 (90') · Schnellinger 1–1",
      "summary": "Phút 90: Jürgen Grabowski tạt bóng từ cánh trái để hậu vệ Schnellinger (đang khoác áo AC Milan!) bay người đệm bóng kéo trận đấu vào hiệp phụ!",
      "steps": [
        {
          "type": "cross",
          "from": [
            20,
            22
          ],
          "to": [
            8,
            51
          ],
          "curve": [
            14,
            34
          ],
          "actor": "J. Grabowski",
          "desc": "Grabowski treo bóng bổng từ biên trái vào sâu khu 5m50 ĐT Ý ở phút 90",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            8,
            51
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "K-H. Schnellinger",
          "desc": "Hậu vệ Schnellinger rướn hết cỡ vô-lê cận thành ghi bàn thắng duy nhất trong sự nghiệp ĐTQG! (1–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "94'",
      "scorer": "Gerd Müller",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "94'",
      "label": "Bàn 3 (94') · G. Müller 1–2",
      "summary": "Từ quả phạt góc, Uwe Seeler đánh đầu bổng khiến hậu vệ Poletti phá hụt và \"Vua dội bom\" Gerd Müller lẻn vào chích bóng qua Albertosi.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            10,
            48
          ],
          "curve": [
            7,
            72
          ],
          "actor": "Tây Đức (Phạt góc)",
          "desc": "Quả phạt góc được treo vào khu vực trung tâm vòng cấm Ý",
          "dur": 700
        },
        {
          "type": "pass",
          "from": [
            10,
            48
          ],
          "to": [
            5.5,
            53
          ],
          "actor": "U. Seeler (Đánh đầu)",
          "desc": "Uwe Seeler đánh đầu nhồi bóng rơi sát cột dọc khiến Poletti và Albertosi lúng túng",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            5.5,
            53
          ],
          "to": [
            0.8,
            52
          ],
          "actor": "G. Müller",
          "desc": "Gerd Müller chớp thời cơ thò chân chạm bóng lăn từ từ vào lưới đưa Tây Đức dẫn 2–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "98'",
      "scorer": "Tarcisio Burgnich",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "98'",
      "label": "Bàn 4 (98') · Burgnich 2–2",
      "summary": "Gianni Rivera đá phạt đưa bóng chạm chân Siggi Held bật ra đúng chỗ hậu vệ Tarcisio Burgnich dâng cao sút cận thành gỡ 2–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            74,
            30
          ],
          "to": [
            88,
            46
          ],
          "curve": [
            81,
            36
          ],
          "actor": "G. Rivera (Đá phạt)",
          "desc": "Gianni Rivera treo quả đá phạt vào vòng cấm Tây Đức",
          "dur": 680
        },
        {
          "type": "pass",
          "from": [
            88,
            46
          ],
          "to": [
            91.5,
            49
          ],
          "actor": "S. Held (Phá lỗi)",
          "desc": "Siggi Held cắt bóng hỏng vô tình làm tường ngay trước mặt Sepp Maier",
          "dur": 460
        },
        {
          "type": "shot",
          "from": [
            91.5,
            49
          ],
          "to": [
            99.2,
            48
          ],
          "actor": "T. Burgnich",
          "desc": "Hậu vệ phải Burgnich dứt điểm gọn gàng gỡ hòa 2–2 trong hiệp phụ rực lửa!",
          "dur": 480
        }
      ]
    },
    {
      "no": 5,
      "min": "104'",
      "scorer": "Luigi Riva",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "104'",
      "label": "Bàn 5 (104') · Gigi Riva 3–2",
      "summary": "Angelo Domenghini băng xuống cánh trái chuyền vào cho Gigi Riva khống chế một nhịp vượt Schnellinger rồi sút chìm chéo góc.",
      "steps": [
        {
          "type": "pass",
          "from": [
            75,
            76
          ],
          "to": [
            86,
            58
          ],
          "actor": "A. Domenghini",
          "desc": "Domenghini căng bóng từ cánh trái vào vòng cấm cho chân sút chủ lực Luigi Riva",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            86,
            58
          ],
          "to": [
            88.5,
            54
          ],
          "actor": "L. Riva",
          "desc": "Gigi Riva đẩy bóng một nhịp loại bỏ Schnellinger mở góc sút chân trái sở trường",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            88.5,
            54
          ],
          "to": [
            99.2,
            45.5
          ],
          "actor": "L. Riva",
          "desc": "Cú sút chìm sấm sét của Gigi Riva găm vào góc xa đưa ĐT Ý vượt lên dẫn lại 3–2!",
          "dur": 500
        }
      ]
    },
    {
      "no": 6,
      "min": "110'",
      "scorer": "Gerd Müller",
      "side": "away",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "110'",
      "label": "Bàn 6 (110') · G. Müller 3–3",
      "summary": "Phạt góc ngắn của Tây Đức được tạt vào cột xa cho Uwe Seeler đánh đầu ngang cầu môn; Gerd Müller bay người đánh đầu nối qua người Rivera đứng ở cột dọc!",
      "steps": [
        {
          "type": "cross",
          "from": [
            12,
            86
          ],
          "to": [
            9,
            38
          ],
          "curve": [
            12,
            62
          ],
          "actor": "J. Grabowski",
          "desc": "Sau pha phối hợp phạt góc, bóng được câu bổng sang cột xa khung thành Ý",
          "dur": 700
        },
        {
          "type": "pass",
          "from": [
            9,
            38
          ],
          "to": [
            5.5,
            52
          ],
          "actor": "U. Seeler",
          "desc": "Uwe Seeler bật cao đánh đầu chuyền ngang cắt mặt khung thành Albertosi",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            5.5,
            52
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "G. Müller",
          "desc": "Gerd Müller bay người đánh đầu nối sát cột dọc gỡ hòa 3–3 nghẹt thở!",
          "dur": 480
        }
      ]
    },
    {
      "no": 7,
      "min": "111'",
      "scorer": "Gianni Rivera",
      "side": "home",
      "scoreH": 4,
      "scoreA": 3,
      "tlMin": "111'",
      "label": "Bàn 7 (111') · G. Rivera 4–3",
      "summary": "Chỉ đúng 60 giây sau bàn thua 3–3! Facchetti mở bóng dài cho Boninsegna càn lướt bên cánh trái rồi trả ngược tuyến hai để Gianni Rivera đặt lòng ấn định 4–3!",
      "steps": [
        {
          "type": "through",
          "from": [
            54,
            72
          ],
          "to": [
            88,
            74
          ],
          "actor": "G. Facchetti → R. Boninsegna",
          "desc": "Ngay từ pha giao bóng, Facchetti chuyền dọc biên trái cho Boninsegna tăng tốc vượt Schulz",
          "dur": 700
        },
        {
          "type": "pass",
          "from": [
            88,
            74
          ],
          "to": [
            87,
            50
          ],
          "actor": "R. Boninsegna",
          "desc": "Boninsegna sát đáy biên trả bóng ngược cực chuẩn về chấm phạt đền",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            87,
            50
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "G. Rivera",
          "desc": "Quả bóng vàng Gianni Rivera đánh lừa Sepp Maier đặt lòng nhẹ nhàng vào góc phải ấn định 4–3 lịch sử!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-wc1986-arg-eng": [
    {
      "no": 1,
      "min": "51'",
      "scorer": "Diego Maradona",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "51'",
      "label": "Bàn 1 (51') · Maradona 1–0",
      "summary": "\"Bàn tay của Chúa\" (La Mano de Dios): Maradona rê chéo trung lộ chuyền cho Valdano, Steve Hodge phá bóng bổng ngược về để Maradona bật lên đấm bóng qua Peter Shilton!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            65,
            34
          ],
          "to": [
            78,
            46
          ],
          "curve": [
            71,
            38
          ],
          "actor": "D. Maradona",
          "desc": "Maradona dẫn bóng lắt léo từ cánh phải cắt chéo vào trước vòng cấm ĐT Anh",
          "dur": 680
        },
        {
          "type": "pass",
          "from": [
            78,
            46
          ],
          "to": [
            82,
            52
          ],
          "actor": "D. Maradona → J. Valdano",
          "desc": "Maradona tỉa bóng cho Valdano ngay rìa khu 16m50 và tiếp tục lao thẳng vào vòng cấm",
          "dur": 500
        },
        {
          "type": "cross",
          "from": [
            82,
            52
          ],
          "to": [
            92,
            48
          ],
          "curve": [
            87,
            40
          ],
          "actor": "S. Hodge (Phá ngược)",
          "desc": "Tiền vệ Anh Steve Hodge vung chân phá bóng lỗi khiến bóng bay bổng ngược về cầu môn Peter Shilton!",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            92,
            48
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "D. Maradona (\"La Mano de Dios\")",
          "desc": "Maradona bật nhảy kín đáo dùng nắm tay trái đẩy bóng qua đầu Shilton cao hơn mình 20cm! (1–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "55'",
      "scorer": "Diego Maradona",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "55'",
      "label": "Bàn 2 (55') · Maradona 2–0",
      "summary": "\"Bàn thắng Thế kỷ 20\": Nhận bóng từ Héctor Enrique bên phần sân nhà, Maradona xoay người thoát Beardsley & Reid rồi dốc bóng 60m trong 10 giây qua Butcher, Fenwick và cả thủ môn Shilton!",
      "steps": [
        {
          "type": "pass",
          "from": [
            40,
            30
          ],
          "to": [
            45,
            22
          ],
          "actor": "H. Enrique",
          "desc": "Héctor Enrique chuyền bóng cho Maradona bên phần sân nhà Argentina",
          "dur": 480
        },
        {
          "type": "dribble",
          "from": [
            45,
            22
          ],
          "to": [
            56,
            20
          ],
          "curve": [
            49,
            15
          ],
          "actor": "D. Maradona",
          "desc": "Maradona xoay compa 180 độ bằng gầm giày thoát khỏi sự vây ráp của cả Peter Beardsley lẫn Peter Reid!",
          "dur": 740
        },
        {
          "type": "dribble",
          "from": [
            56,
            20
          ],
          "to": [
            76,
            28
          ],
          "curve": [
            66,
            22
          ],
          "actor": "D. Maradona",
          "desc": "Maradona tăng tốc như cơn lốc bên hành lang phải, ngoặt bóng loại bỏ Terry Butcher",
          "dur": 760
        },
        {
          "type": "dribble",
          "from": [
            76,
            28
          ],
          "to": [
            88,
            42
          ],
          "curve": [
            83,
            33
          ],
          "actor": "D. Maradona",
          "desc": "Xâm nhập vòng cấm, Maradona chạm nhẹ vượt qua Terry Fenwick đang lao ra truy cản",
          "dur": 680
        },
        {
          "type": "dribble",
          "from": [
            88,
            42
          ],
          "to": [
            94.5,
            38
          ],
          "curve": [
            92,
            36
          ],
          "actor": "D. Maradona",
          "desc": "Maradona đảo chân lừa qua luôn thủ môn Peter Shilton đang đổ người vồ bóng!",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            94.5,
            38
          ],
          "to": [
            99.2,
            48
          ],
          "actor": "D. Maradona (Bàn thắng Thế kỷ)",
          "desc": "Dù bị Butcher xoạc từ phía sau, Maradona vẫn đẩy bóng tung lưới trống — Tuyệt tác vĩ đại nhất Thế kỷ 20! (2–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "81'",
      "scorer": "Gary Lineker",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "81'",
      "label": "Bàn 3 (81') · Lineker 2–1",
      "summary": "Dự bị John Barnes đi bóng lắt léo bên cánh trái rồi tạt chuẩn xác để Vua phá lưới Gary Lineker đánh đầu cận thành rút ngắn 1–2.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            26,
            18
          ],
          "to": [
            11,
            14
          ],
          "actor": "J. Barnes",
          "desc": "John Barnes đột phá tốc độ qua Giusti dọc hành lang cánh trái",
          "dur": 680
        },
        {
          "type": "cross",
          "from": [
            11,
            14
          ],
          "to": [
            7,
            50
          ],
          "curve": [
            8,
            30
          ],
          "actor": "J. Barnes",
          "desc": "Barnes treo bóng xoáy qua đầu thủ môn Pumpido vào sát khu 5m50",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            7,
            50
          ],
          "to": [
            0.8,
            51
          ],
          "actor": "G. Lineker",
          "desc": "Gary Lineker bật cao đánh đầu cận thành rút ngắn tỉ số 1–2 cho ĐT Anh",
          "dur": 500
        }
      ]
    }
  ],
  "cm-la-decima-2014": [
    {
      "no": 1,
      "min": "36'",
      "scorer": "Diego Godín",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "36'",
      "label": "Bàn 1 (36') · Godín 0–1",
      "summary": "Sau quả phạt góc bị phá ra, Juanfran đánh đầu nhồi ngược vào vòng cấm; Casillas băng ra lỡ trớn và Diego Godín đánh đầu ngược qua đầu mở tỉ số!",
      "steps": [
        {
          "type": "pass",
          "from": [
            24,
            62
          ],
          "to": [
            11,
            47
          ],
          "curve": [
            17,
            54
          ],
          "actor": "Juanfran",
          "desc": "Juanfran bật cao đánh đầu nhồi bóng bổng trở lại vòng cấm Real Madrid",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            11,
            47
          ],
          "to": [
            0.8,
            50
          ],
          "curve": [
            5,
            44
          ],
          "actor": "D. Godín",
          "desc": "Diego Godín bật thắng Khedira đánh đầu cầu vồng qua đầu Iker Casillas đang băng ra lỡ trớn! (0–1)",
          "dur": 620
        }
      ]
    },
    {
      "no": 2,
      "min": "90+3'",
      "scorer": "Sergio Ramos (92:48)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "90+3'",
      "label": "Bàn 2 (92:48) · S. Ramos 1–1",
      "summary": "Đồng hồ chỉ 92:48: Luka Modrić treo phạt góc cánh phải vào chấm 11m để đội phó Sergio Ramos thoát kèm bật cao lắc đầu vào góc xa cứu rỗi lịch sử Real!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            3.5
          ],
          "to": [
            89,
            49
          ],
          "curve": [
            93,
            26
          ],
          "actor": "L. Modrić (Phạt góc 92:48)",
          "desc": "Luka Modrić treo quả phạt góc xoáy căng chuẩn xác vào trung tâm vòng cấm Atlético",
          "dur": 780
        },
        {
          "type": "shot",
          "from": [
            89,
            49
          ],
          "to": [
            99.2,
            56
          ],
          "actor": "S. Ramos (92:48)",
          "desc": "SERGIO RAMOS BẬT CAO ĐÁNH ĐẦU! Bóng đập đất găm góc xa ngoài tầm với của Courtois — 1–1 PHÚT 92:48!",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "110'",
      "scorer": "Gareth Bale",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "110'",
      "label": "Bàn 3 (110') · G. Bale 2–1",
      "summary": "Ángel Di María solo thần sầu qua 3 hậu vệ Atlético bên cánh trái rồi sút chạm chân Courtois nảy bổng lên cột hai cho Gareth Bale đánh đầu bồi!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            68,
            82
          ],
          "to": [
            88,
            68
          ],
          "curve": [
            79,
            84
          ],
          "actor": "Á. Di María",
          "desc": "Di María bứt tốc ngoặt bóng xuyên qua liền Juanfran và Miranda bên hành lang trái!",
          "dur": 800
        },
        {
          "type": "rebound",
          "from": [
            88,
            68
          ],
          "to": [
            94,
            48
          ],
          "actor": "Á. Di María",
          "desc": "Di María sút chân trái góc hẹp chạm ống đồng thủ môn Thibaut Courtois nảy bổng sang cột xa",
          "dur": 540
        },
        {
          "type": "pass",
          "from": [
            94,
            48
          ],
          "to": [
            95,
            42
          ],
          "actor": "Courtois (Bóng nảy bổng)",
          "desc": "Bóng vồng qua đầu Courtois về phía cột hai",
          "dur": 380
        },
        {
          "type": "shot",
          "from": [
            95,
            42
          ],
          "to": [
            99.2,
            44
          ],
          "actor": "G. Bale",
          "desc": "Gareth Bale bật cao đánh đầu cận thành vào góc hẹp đưa Real Madrid dẫn ngược 2–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "118'",
      "scorer": "Marcelo",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "118'",
      "label": "Bàn 4 (118') · Marcelo 3–1",
      "summary": "Hàng thủ Atlético kiệt sức lùi sâu không ai áp sát; Marcelo ung dung dẫn bóng thẳng vào trung lộ rồi sút chân trái xuyên tay Courtois.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            68,
            62
          ],
          "to": [
            83.5,
            52
          ],
          "actor": "Marcelo",
          "desc": "Marcelo nhận bóng từ Ronaldo rồi dốc thẳng tới vạch 16m50 khi các cầu thủ Atlético đã kiệt sức",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            83.5,
            52
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "Marcelo",
          "desc": "Marcelo tung cú sút chìm căng bằng chân trái chạm tay Courtois bay vào lưới! (3–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 5,
      "min": "120'",
      "scorer": "Cristiano Ronaldo (Pen)",
      "side": "home",
      "scoreH": 4,
      "scoreA": 1,
      "tlMin": "120'",
      "label": "Bàn 5 (120') · C. Ronaldo 4–1",
      "summary": "Cristiano Ronaldo đột phá vào vòng cấm bị Gabi đốn ngã; chính CR7 lạnh lùng sút phạt đền ấn định 4–1 và kỷ lục 17 bàn/mùa Champions League!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            80,
            60
          ],
          "to": [
            88,
            54
          ],
          "actor": "C. Ronaldo",
          "desc": "Ronaldo ngoặt bóng trong vòng cấm buộc đội trưởng Gabi phạm lỗi — Phạt đền phút 120!",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            55.5
          ],
          "actor": "C. Ronaldo (11m)",
          "desc": "Ronaldo đánh lừa Courtois ấn định chiến thắng 4–1 — La Décima lịch sử cho Real Madrid!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-aguero-9320": [
    {
      "no": 1,
      "min": "39'",
      "scorer": "Pablo Zabaleta",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "39'",
      "label": "Bàn 1 (39') · Zabaleta 1–0",
      "summary": "Yaya Touré tỉa bóng tinh tế vào nách phải vòng cấm cho hậu vệ Pablo Zabaleta băng lên dứt điểm đập tay Paddy Kenny dội cột dọc vào lưới.",
      "steps": [
        {
          "type": "through",
          "from": [
            74,
            38
          ],
          "to": [
            88,
            28
          ],
          "actor": "Y. Touré",
          "desc": "Yaya Touré giữ bóng rồi chọc khe sang phải vòng cấm cho Zabaleta âm thầm băng lên",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            88,
            28
          ],
          "to": [
            99.2,
            44
          ],
          "actor": "P. Zabaleta",
          "desc": "Zabaleta tung cú sút căng đập tay thủ môn Paddy Kenny văng trúng cột xa bay vào lưới! (1–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "48'",
      "scorer": "Djibril Cissé",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "48'",
      "label": "Bàn 2 (48') · D. Cissé 1–1",
      "summary": "Đường chuyền dài vượt tuyến của QPR khiến Joleon Lescott đánh đầu phá lỗi về phía sau, đặt Djibril Cissé đối mặt sút cháy lưới Joe Hart.",
      "steps": [
        {
          "type": "cross",
          "from": [
            52,
            44
          ],
          "to": [
            25,
            48
          ],
          "curve": [
            38,
            38
          ],
          "actor": "QPR → Lescott (Lỗi)",
          "desc": "Quả phất bóng dài khiến trung vệ Lescott đánh đầu hụt trượt ngược về sau lưng hàng thủ Man City",
          "dur": 700
        },
        {
          "type": "dribble",
          "from": [
            25,
            48
          ],
          "to": [
            16,
            48
          ],
          "actor": "D. Cissé",
          "desc": "Djibril Cissé bứt tốc đón bóng đối mặt trực diện thủ môn Joe Hart",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            16,
            48
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "D. Cissé",
          "desc": "Cissé nã đại bác một chạm không cho Joe Hart bất kỳ cơ hội nào — 1–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "66'",
      "scorer": "Jamie Mackie",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "66'",
      "label": "Bàn 3 (66') · J. Mackie 1–2",
      "summary": "Dù chỉ còn 10 người, QPR phản công thần tốc: Armand Traoré dốc biên trái tạt bổng sang cột xa cho Jamie Mackie bay người đánh đầu đập đất!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            46,
            18
          ],
          "to": [
            16,
            15
          ],
          "actor": "A. Traoré",
          "desc": "Armand Traoré bứt tốc 40m bên hành lang cánh trái trong pha phản công của 10 cầu thủ QPR",
          "dur": 760
        },
        {
          "type": "cross",
          "from": [
            16,
            15
          ],
          "to": [
            9,
            57
          ],
          "curve": [
            11,
            36
          ],
          "actor": "A. Traoré",
          "desc": "Traoré tạt bóng bổng loại bỏ toàn bộ hàng thủ Man City sang cột hai",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            9,
            57
          ],
          "to": [
            0.8,
            53
          ],
          "actor": "J. Mackie",
          "desc": "Jamie Mackie bay người đánh đầu đập đất tung lưới Joe Hart — Cú sốc 2–1 cho QPR!",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "90+2'",
      "scorer": "Edin Džeko (91:15)",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "90+2'",
      "label": "Bàn 4 (90+2') · Džeko 2–2",
      "summary": "Quả phạt góc thứ 19 của Man City (91:15): David Silva treo bóng xoáy từ góc phải để siêu dự bị Edin Džeko bật cao đánh đầu gỡ hòa 2–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            3.5
          ],
          "to": [
            91.5,
            48
          ],
          "curve": [
            94,
            26
          ],
          "actor": "David Silva (Phạt góc)",
          "desc": "David Silva treo quả phạt góc cánh phải chuẩn xác vào khu 5m50 QPR",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            91.5,
            48
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "E. Džeko (91:15)",
          "desc": "Edin Džeko bật cao đánh đầu dũng mãnh gỡ hòa 2–2, thắp lại tia hy vọng cuối cùng!",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "90+4'",
      "scorer": "Sergio Agüero (93:20)",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "90+4'",
      "label": "Bàn 5 (93:20) · AGÜEROOOO 3–2",
      "summary": "Khoảnh khắc 93:20 vĩ đại nhất lịch sử Premier League: De Jong dẫn bóng chuyền cho Agüero; Agüero đập tường với Balotelli (đang ngã nhoài người gẩy bóng!) rồi ngoặt qua Taiwo nã pháo góc gần!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            60,
            48
          ],
          "to": [
            73,
            47
          ],
          "actor": "N. de Jong",
          "desc": "Nigel de Jong dốc bóng từ giữa sân lên áp sát trung lộ QPR ở phút bù giờ thứ 4",
          "dur": 620
        },
        {
          "type": "pass",
          "from": [
            73,
            47
          ],
          "to": [
            79,
            44
          ],
          "actor": "N. de Jong → S. Agüero",
          "desc": "De Jong đẩy bóng lên cho Sergio Agüero trước vòng vây dày đặc áo sọc QPR",
          "dur": 500
        },
        {
          "type": "pass",
          "from": [
            79,
            44
          ],
          "to": [
            82.5,
            49
          ],
          "actor": "S. Agüero → M. Balotelli",
          "desc": "Agüero chọc ngắn vào cho Mario Balotelli đang quay lưng cài đè Anton Ferdinand",
          "dur": 500
        },
        {
          "type": "through",
          "from": [
            82.5,
            49
          ],
          "to": [
            86.5,
            41
          ],
          "actor": "M. Balotelli (Ngã người gẩy bóng)",
          "desc": "Balotelli vừa ngã xuống sân vừa rướn mũi giày quét bóng nối cho Agüero — Pha kiến tạo duy nhất cả mùa ở EPL của Balotelli!",
          "dur": 620
        },
        {
          "type": "dribble",
          "from": [
            86.5,
            41
          ],
          "to": [
            90.5,
            37
          ],
          "actor": "S. Agüero",
          "desc": "Agüero đẩy một chạm sang phải né cú xoạc tuyệt vọng của Taye Taiwo",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            90.5,
            37
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "S. Agüero (93:20)",
          "desc": "\"AGÜEROOOOOOO!\" — Cú sút sấm sét góc gần ở giây 93:20 đưa Man City vô địch Ngoại hạng Anh sau 44 năm! (3–2)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-barca-inter-2010": [
    {
      "no": 1,
      "min": "84'",
      "scorer": "Gerard Piqué",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "84'",
      "label": "Bàn 1 (84') · Piqué 1–0",
      "summary": "Trung vệ Gerard Piqué dâng lên đá cắm nhận đường chọc khe của Xavi, xoay compa 180 độ biến cả Iván Córdoba lẫn thủ môn Júlio César thành khán giả!",
      "steps": [
        {
          "type": "through",
          "from": [
            74,
            42
          ],
          "to": [
            89,
            45
          ],
          "actor": "Xavi Hernández",
          "desc": "Xavi tung đường chọc khe sắc lẹm xuyên qua bức tường phòng ngự 10 người của José Mourinho",
          "dur": 700
        },
        {
          "type": "dribble",
          "from": [
            89,
            45
          ],
          "to": [
            92,
            51
          ],
          "curve": [
            93,
            46
          ],
          "actor": "G. Piqué (Xoay 180°)",
          "desc": "Trung vệ Piqué kéo gầm giày xoay compa 180 độ ngoạn mục làm lố đà cả Córdoba lẫn thủ môn Júlio César!",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            92,
            51
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "G. Piqué",
          "desc": "Piqué đệm bóng vào khung thành bỏ trống mở tỉ số 1–0 (nhưng Inter vẫn kiên cường giữ 3–2 chung cuộc)!",
          "dur": 500
        }
      ]
    }
  ],
  "cm-maracanazo-1950": [
    {
      "no": 1,
      "min": "47'",
      "scorer": "Friaça",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "47'",
      "label": "Bàn 1 (47') · Friaça 1–0",
      "summary": "Ngay đầu hiệp hai, trung phong Ademir chọc khe xẻ nách sang cánh phải cho Friaça băng xuống sút chìm chéo góc hạ thủ thành Roque Máspoli.",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            44
          ],
          "to": [
            72,
            36
          ],
          "actor": "Zizinho → Ademir",
          "desc": "Zizinho đẩy bóng lên trung lộ cho trung phong Ademir kéo giãn cặp hậu vệ Uruguay",
          "dur": 560
        },
        {
          "type": "through",
          "from": [
            72,
            36
          ],
          "to": [
            86,
            26
          ],
          "actor": "Ademir → Friaça",
          "desc": "Ademir tỉa bóng sắc lẹm sang hành lang phải cho tiền đạo cánh Friaça băng xuống",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            86,
            26
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "Friaça",
          "desc": "Friaça dứt điểm chìm chéo góc hiểm hóc làm nổ tung gần 200.000 khán giả Maracanã! (1–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "66'",
      "scorer": "J. A. Schiaffino",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "66'",
      "label": "Bàn 2 (66') · Schiaffino 1–1",
      "summary": "Thủ quân Obdulio Varela mở bóng sang biên phải cho Alcides Ghiggia bứt tốc vượt mặt Bigode rồi căng ngang để Juan Alberto Schiaffino sút tung nóc lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            56,
            58
          ],
          "to": [
            40,
            82
          ],
          "actor": "O. Varela → A. Ghiggia",
          "desc": "Đội trưởng Obdulio Varela phất bóng mở ra hành lang cánh phải cho Alcides Ghiggia",
          "dur": 600
        },
        {
          "type": "dribble",
          "from": [
            40,
            82
          ],
          "to": [
            13,
            80
          ],
          "actor": "A. Ghiggia",
          "desc": "Ghiggia tăng tốc vượt qua hậu vệ trái Bigode sát đường biên dọc bên phải",
          "dur": 760
        },
        {
          "type": "cross",
          "from": [
            13,
            80
          ],
          "to": [
            11,
            47
          ],
          "actor": "A. Ghiggia → J. A. Schiaffino",
          "desc": "Ghiggia căng ngang chuẩn xác vào trung tâm vòng cấm cho Schiaffino băng lên",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            11,
            47
          ],
          "to": [
            0.8,
            46.5
          ],
          "actor": "J. A. Schiaffino",
          "desc": "Schiaffino vung chân phải sút một chạm cháy nóc lưới Barbosa — Gỡ hòa 1–1 cho Uruguay!",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "79'",
      "scorer": "Alcides Ghiggia",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "79'",
      "label": "Bàn 3 (79') · Ghiggia 1–2",
      "summary": "Ghiggia đập nhả một-hai với Julio Pérez bên cánh phải, lao vào vòng cấm giả vờ căng ngang khiến thủ môn Barbosa bước lệch cột gần rồi sút chìm kết liễu!",
      "steps": [
        {
          "type": "pass",
          "from": [
            42,
            80
          ],
          "to": [
            30,
            68
          ],
          "actor": "A. Ghiggia → J. Pérez",
          "desc": "Ghiggia bó từ biên phải vào đập tường một chạm với tiền vệ trong Julio Pérez",
          "dur": 520
        },
        {
          "type": "through",
          "from": [
            30,
            68
          ],
          "to": [
            17,
            76
          ],
          "actor": "J. Pérez → A. Ghiggia",
          "desc": "Julio Pérez chọc khe trả bóng ra sau lưng Bigode cho Ghiggia bứt tốc",
          "dur": 600
        },
        {
          "type": "dribble",
          "from": [
            17,
            76
          ],
          "to": [
            10.5,
            65
          ],
          "actor": "A. Ghiggia",
          "desc": "Ghiggia xâm nhập góc phải vòng cấm khiến Barbosa bước ra bắt bài đường căng ngang",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            10.5,
            65
          ],
          "to": [
            0.8,
            55.2
          ],
          "actor": "A. Ghiggia",
          "desc": "Ghiggia sút chìm sát sạt vào khe hẹp cột gần làm câm lặng 20 vạn khán giả Maracanã! (1–2)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-match-of-century-1953": [
    {
      "no": 1,
      "min": "1'",
      "scorer": "Nándor Hidegkuti",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "1'",
      "label": "Bàn 1 (1') · Hidegkuti 0–1",
      "summary": "Ngay giây thứ 45, Số 9 ảo Nándor Hidegkuti bật tường với József Bozsik rồi dẫn bóng tới vạch 16m50 nã đại bác tung góc cao khung thành Wembley!",
      "steps": [
        {
          "type": "pass",
          "from": [
            34,
            56
          ],
          "to": [
            24,
            48
          ],
          "actor": "J. Bozsik → N. Hidegkuti",
          "desc": "Nhạc trưởng József Bozsik đập nhả trung lộ đưa bóng cho Số 9 ảo Hidegkuti ở khoảng trống giữa sân",
          "dur": 560
        },
        {
          "type": "dribble",
          "from": [
            24,
            48
          ],
          "to": [
            18,
            46
          ],
          "actor": "N. Hidegkuti",
          "desc": "Hidegkuti ngoặt bóng loại Harry Johnston trước vạch 16m50",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            18,
            46
          ],
          "to": [
            0.8,
            45
          ],
          "actor": "N. Hidegkuti",
          "desc": "Hidegkuti nã đại bác sấm sét mở tỉ số 0–1 cho Hungary ngay giây thứ 45!",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "13'",
      "scorer": "Jackie Sewell",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "13'",
      "label": "Bàn 2 (13') · J. Sewell 1–1",
      "summary": "Stan Mortensen chọc khe vào nách trái vòng cấm cho Jackie Sewell thoát xuống sút chìm chéo góc hạ thủ môn Gyula Grosics.",
      "steps": [
        {
          "type": "through",
          "from": [
            68,
            52
          ],
          "to": [
            85,
            61
          ],
          "actor": "S. Mortensen → J. Sewell",
          "desc": "Stan Mortensen tỉa đường bóng sắc lẹm vào hành lang trong bên trái cho Jackie Sewell",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            85,
            61
          ],
          "to": [
            99.2,
            47
          ],
          "actor": "J. Sewell",
          "desc": "Jackie Sewell dứt điểm chìm gọn gàng qua tay Grosics gỡ hòa 1–1 cho tuyển Anh!",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "20'",
      "scorer": "Nándor Hidegkuti",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "20'",
      "label": "Bàn 3 (20') · Hidegkuti 1–2",
      "summary": "Zoltán Czibor căng ngang từ cánh trái khiến hàng thủ Anh phá bóng lập bập bật ra đúng tầm Nándor Hidegkuti băng vào vô-lê cháy lưới!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            28,
            16
          ],
          "to": [
            13,
            18
          ],
          "actor": "Z. Czibor",
          "desc": "Zoltán Czibor đi bóng tốc độ khoét sâu xuống đáy biên trái tuyển Anh",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            13,
            18
          ],
          "to": [
            11,
            50
          ],
          "curve": [
            10,
            34
          ],
          "actor": "Z. Czibor → N. Hidegkuti",
          "desc": "Quả căng ngang của Czibor đập chân hậu vệ Anh nảy ra ngay chấm phạt đền",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            11,
            50
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "N. Hidegkuti",
          "desc": "Hidegkuti băng lên từ tuyến hai sút tung lưới Gil Merrick nâng tỉ số 1–2!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "24'",
      "scorer": "Ferenc Puskás",
      "side": "away",
      "scoreH": 1,
      "scoreA": 3,
      "tlMin": "24'",
      "label": "Bàn 4 (24') · Puskás 1–3",
      "summary": "Pha bóng huyền thoại nhất Wembley: nhận đường chuyền ngang của Czibor, Puskás kéo gầm giày \"drag-back\" khiến đội trưởng Billy Wright xoạc trượt vào khoảng không rồi sút tung nóc lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            16,
            18
          ],
          "to": [
            11.5,
            40
          ],
          "actor": "Z. Czibor → F. Puskás",
          "desc": "Czibor căng sệt từ cánh trái vào khu cấm địa cho Ferenc Puskás",
          "dur": 580
        },
        {
          "type": "dribble",
          "from": [
            11.5,
            40
          ],
          "to": [
            13,
            48
          ],
          "actor": "F. Puskás (Kéo gầm giày Drag-back)",
          "desc": "Billy Wright lao vào xoạc hết chân nhưng Puskás kéo giật bóng bằng gầm giày chân trái làm Wright bay lố đà!",
          "dur": 720
        },
        {
          "type": "shot",
          "from": [
            13,
            48
          ],
          "to": [
            0.8,
            45.5
          ],
          "actor": "F. Puskás",
          "desc": "Puskás vung chân trái sấm sét găm bóng thẳng lên nóc lưới Wembley! (1–3)",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "27'",
      "scorer": "Ferenc Puskás",
      "side": "away",
      "scoreH": 1,
      "scoreA": 4,
      "tlMin": "27'",
      "label": "Bàn 5 (27') · Puskás 1–4",
      "summary": "József Bozsik sút phạt chìm uy lực từ cự ly 24m để Ferenc Puskás khẽ chạm mũi giày đổi hướng làm bó tay thủ thành Merrick.",
      "steps": [
        {
          "type": "pass",
          "from": [
            24,
            62
          ],
          "to": [
            9.5,
            52
          ],
          "actor": "J. Bozsik → F. Puskás",
          "desc": "Bozsik đá phạt căng tầm thấp xuyên qua hàng rào tuyển Anh vào khu 5m50",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            9.5,
            52
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "F. Puskás",
          "desc": "Puskás đá nối nhạy cảm đổi hướng bóng vào lưới — 1–4 chỉ sau 27 phút!",
          "dur": 460
        }
      ]
    },
    {
      "no": 6,
      "min": "38'",
      "scorer": "Stan Mortensen",
      "side": "home",
      "scoreH": 2,
      "scoreA": 4,
      "tlMin": "38'",
      "label": "Bàn 6 (38') · Mortensen 2–4",
      "summary": "Ernie Taylor đánh đầu làm tường trung lộ mở đường cho Stan Mortensen thoát xuống sút chìm rút ngắn tỉ số 2–4.",
      "steps": [
        {
          "type": "through",
          "from": [
            70,
            38
          ],
          "to": [
            85,
            48
          ],
          "actor": "E. Taylor → S. Mortensen",
          "desc": "Ernie Taylor gẩy bóng xuyên trung lộ cho trung phong Stan Mortensen bứt tốc",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            85,
            48
          ],
          "to": [
            99.2,
            53
          ],
          "actor": "S. Mortensen",
          "desc": "Mortensen sút chìm góc xa rút ngắn cách biệt 2–4 cho chủ nhà Anh!",
          "dur": 520
        }
      ]
    },
    {
      "no": 7,
      "min": "50'",
      "scorer": "József Bozsik",
      "side": "away",
      "scoreH": 2,
      "scoreA": 5,
      "tlMin": "50'",
      "label": "Bàn 7 (50') · Bozsik 2–5",
      "summary": "Puskás nhả bóng vừa tầm ra tuyến hai để nhạc trưởng József Bozsik vuốt bóng nửa nẩy tuyệt đẹp từ 22m găm vào góc cao!",
      "steps": [
        {
          "type": "pass",
          "from": [
            18,
            40
          ],
          "to": [
            23,
            54
          ],
          "actor": "F. Puskás → J. Bozsik",
          "desc": "Puskás thu hút hậu vệ Anh rồi nhả bóng ngược ra trung lộ cho József Bozsik",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            23,
            54
          ],
          "to": [
            0.8,
            44
          ],
          "curve": [
            12,
            48
          ],
          "actor": "J. Bozsik",
          "desc": "Bozsik tung cú sút xa nửa nẩy 22m vẽ đường cong vào góc cao khung thành! (2–5)",
          "dur": 620
        }
      ]
    },
    {
      "no": 8,
      "min": "53'",
      "scorer": "Nándor Hidegkuti",
      "side": "away",
      "scoreH": 2,
      "scoreA": 6,
      "tlMin": "53'",
      "label": "Bàn 8 (53') · Hidegkuti 2–6",
      "summary": "Pha phối hợp kinh điển của Đội tuyển Vàng: Puskás bấm bóng bổng điệu nghệ qua đầu hàng thủ để Hidegkuti bắt vô-lê một chạm hoàn tất hat-trick!",
      "steps": [
        {
          "type": "pass",
          "from": [
            32,
            34
          ],
          "to": [
            21,
            38
          ],
          "actor": "Z. Czibor → F. Puskás",
          "desc": "Czibor phối hợp ngắn bên nách trái với đội trưởng Ferenc Puskás",
          "dur": 520
        },
        {
          "type": "cross",
          "from": [
            21,
            38
          ],
          "to": [
            10.5,
            51
          ],
          "curve": [
            15,
            42
          ],
          "actor": "F. Puskás → N. Hidegkuti",
          "desc": "Puskás lốp bóng mềm mại qua đầu hàng phòng ngự Anh cho Hidegkuti băng vào",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            10.5,
            51
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "N. Hidegkuti",
          "desc": "Hidegkuti bắt vô-lê một chạm cháy lưới hoàn tất cú hat-trick lịch sử tại Wembley! (2–6)",
          "dur": 500
        }
      ]
    },
    {
      "no": 9,
      "min": "57'",
      "scorer": "Alf Ramsey (Pen)",
      "side": "home",
      "scoreH": 3,
      "scoreA": 6,
      "tlMin": "57'",
      "label": "Bàn 9 (57') · A. Ramsey 3–6",
      "summary": "Thủ môn Grosics băng ra phạm lỗi với Stan Mortensen; hậu vệ phải Alf Ramsey sút phạt đền chuẩn xác ấn định tỉ số 3–6.",
      "steps": [
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "A. Ramsey (Phạt đền 11m)",
          "desc": "Alf Ramsey sút phạt đền hiểm hóc vào góc phải ấn định kết quả 3–6 lịch sử!",
          "dur": 540
        }
      ]
    }
  ],
  "cm-miracle-of-bern-1954": [
    {
      "no": 1,
      "min": "6'",
      "scorer": "Ferenc Puskás",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "6'",
      "label": "Bàn 1 (6') · Puskás 0–1",
      "summary": "Bozsik chọc khe cho Kocsis dứt điểm đập chân Liebrich bật sang trái, nơi Ferenc Puskás chớp thời cơ sút chìm chéo góc hạ Toni Turek!",
      "steps": [
        {
          "type": "through",
          "from": [
            31,
            56
          ],
          "to": [
            16,
            54
          ],
          "actor": "J. Bozsik → S. Kocsis",
          "desc": "Bozsik tung đường chọc khe trung lộ cho Sándor Kocsis trong vòng cấm Tây Đức",
          "dur": 580
        },
        {
          "type": "rebound",
          "from": [
            16,
            54
          ],
          "to": [
            11.5,
            38
          ],
          "actor": "W. Liebrich → F. Puskás",
          "desc": "Cú sút của Kocsis đập người trung vệ Liebrich nảy sang góc trái đúng đà băng xuống của Puskás",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            11.5,
            38
          ],
          "to": [
            0.8,
            53.5
          ],
          "actor": "F. Puskás",
          "desc": "Dù cổ chân chưa lành hẳn, Puskás vẫn sút chìm quyết đoán mở tỉ số 0–1!",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "8'",
      "scorer": "Zoltán Czibor",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "8'",
      "label": "Bàn 2 (8') · Czibor 0–2",
      "summary": "Hậu vệ Werner Kohlmeyer chuyền về non trên mặt sân trơn trượt khiến thủ môn Turek bắt ói bóng, tạo điều kiện cho Zoltán Czibor đệm vào lưới trống!",
      "steps": [
        {
          "type": "pass",
          "from": [
            16,
            62
          ],
          "to": [
            8.5,
            53
          ],
          "actor": "W. Kohlmeyer (Chuyền về lỗi)",
          "desc": "Kohlmeyer trả bóng về thiếu lực trên mặt cỏ ướt sũng khiến thủ môn Turek khống chế trượt",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            8.5,
            53
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "Z. Czibor",
          "desc": "Zoltán Czibor ập vào cực nhanh cướp bóng đệm vào khung thành trống — 0–2 chỉ sau 8 phút!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "10'",
      "scorer": "Max Morlock",
      "side": "home",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "10'",
      "label": "Bàn 3 (10') · Morlock 1–2",
      "summary": "Đảo cánh sang trái, Helmut Rahn căng bóng tầm thấp xuyên qua vòng cấm để Max Morlock nhoài người chuồi bóng rút ngắn tỉ số ngay tức khắc!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            68,
            76
          ],
          "to": [
            83,
            74
          ],
          "actor": "H. Rahn",
          "desc": "Helmut Rahn dạt sang hành lang trái dốc bóng áp sát khu cấm địa Hungary",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            83,
            74
          ],
          "to": [
            91.5,
            51
          ],
          "actor": "H. Rahn → M. Morlock",
          "desc": "Rahn căng sệt khó chịu cắt ngang mặt hai trung vệ Hungary",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            91.5,
            51
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "M. Morlock",
          "desc": "Max Morlock nhoài người hết cỡ chích mũi giày tung lưới Grosics rút ngắn 1–2!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "18'",
      "scorer": "Helmut Rahn",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "18'",
      "label": "Bàn 4 (18') · H. Rahn 2–2",
      "summary": "Đội trưởng Fritz Walter treo quả phạt góc xoáy từ cánh trái vượt qua tầm tay Grosics đến cột xa cho Helmut Rahn bắt vô-lê gỡ hòa 2–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            92,
            39
          ],
          "curve": [
            94,
            68
          ],
          "actor": "F. Walter (Phạt góc)",
          "desc": "Thủ quân Fritz Walter câu quả phạt góc xoáy cuộn qua đầu đám đông trong mưa Bern",
          "dur": 780
        },
        {
          "type": "shot",
          "from": [
            92,
            39
          ],
          "to": [
            99.2,
            45.5
          ],
          "actor": "H. Rahn",
          "desc": "Helmut Rahn đón lõng ở cột hai đệm bóng gọn gàng gỡ hòa 2–2!",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "84'",
      "scorer": "Helmut Rahn",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "84'",
      "label": "Bàn 5 (84') · H. Rahn 3–2",
      "summary": "Phép màu thành Bern: Hans Schäfer tạt bóng từ cánh trái, Bozsik phá bóng không xa bị Helmut Rahn đoạt được, Rahn ngoặt bóng chân trái qua Lantos rồi sút chìm góc xa!",
      "steps": [
        {
          "type": "cross",
          "from": [
            76,
            84
          ],
          "to": [
            81,
            41
          ],
          "curve": [
            84,
            62
          ],
          "actor": "H. Schäfer → H. Rahn",
          "desc": "Quả tạt của Hans Schäfer bị hậu vệ Hungary đánh đầu bật ra đúng vị trí Helmut Rahn rìa vòng cấm",
          "dur": 680
        },
        {
          "type": "dribble",
          "from": [
            81,
            41
          ],
          "to": [
            84.5,
            53
          ],
          "actor": "H. Rahn",
          "desc": "Helmut Rahn giả sút chân phải rồi ngoặt ngang sang chân trái loại bỏ hoàn toàn Mihály Lantos!",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            84.5,
            53
          ],
          "to": [
            99.2,
            55
          ],
          "actor": "H. Rahn",
          "desc": "\"RAHN SCHIESST — TOR! TOR! TOR!\" — Cú sút chìm chân trái mang Cúp Vàng về cho Tây Đức! (3–2)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-eurocup-1960-final": [
    {
      "no": 1,
      "min": "18'",
      "scorer": "Richard Kreß",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "18'",
      "label": "Bàn 1 (18') · R. Kreß 0–1",
      "summary": "Erwin Stein dạt phải căng ngang sắc lẹm vào cột gần cho Richard Kreß băng cắt đệm bóng mở tỉ số cho Eintracht Frankfurt.",
      "steps": [
        {
          "type": "cross",
          "from": [
            15,
            80
          ],
          "to": [
            9,
            53
          ],
          "actor": "E. Stein → R. Kreß",
          "desc": "Erwin Stein thoát xuống cánh phải rồi căng ngang tầm thấp vào trước khu 5m50 Real Madrid",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            9,
            53
          ],
          "to": [
            0.8,
            52
          ],
          "actor": "R. Kreß",
          "desc": "Richard Kreß cắt mặt hậu vệ Real đệm bóng cận thành mở tỉ số bất ngờ 0–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "27'",
      "scorer": "Alfredo Di Stéfano",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "27'",
      "label": "Bàn 2 (27') · Di Stéfano 1–1",
      "summary": "Canário đi bóng tốc độ bên hành lang phải rồi tạt sệt vào trong để Mũi tên Bạc Alfredo Di Stéfano ập vào gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            72,
            16
          ],
          "to": [
            88,
            18
          ],
          "actor": "Canário",
          "desc": "Canário bứt tốc vượt hậu vệ biên Frankfurt bên hành lang cánh phải",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            88,
            18
          ],
          "to": [
            92.5,
            50
          ],
          "actor": "Canário → A. Di Stéfano",
          "desc": "Canário căng bóng cắt ngang mặt khung thành cho Di Stéfano lao vào",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            92.5,
            50
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "A. Di Stéfano",
          "desc": "Di Stéfano đệm bóng cận thành san bằng tỉ số 1–1 cho Real Madrid!",
          "dur": 460
        }
      ]
    },
    {
      "no": 3,
      "min": "30'",
      "scorer": "Alfredo Di Stéfano",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "30'",
      "label": "Bàn 3 (30') · Di Stéfano 2–1",
      "summary": "Cú sút xa uy lực của Canário khiến thủ môn Egon Loy đẩy bóng bật ra, Di Stéfano lao vào đá bồi sấm sét nâng tỉ số 2–1!",
      "steps": [
        {
          "type": "pass",
          "from": [
            83,
            33
          ],
          "to": [
            94,
            46
          ],
          "actor": "Canário",
          "desc": "Canário tung cú sút căng từ góc phải buộc thủ thành Loy vất vả đấm bóng",
          "dur": 540
        },
        {
          "type": "rebound",
          "from": [
            94,
            46
          ],
          "to": [
            90,
            53
          ],
          "actor": "E. Loy (Đẩy bóng ra)",
          "desc": "Trái bóng bật ngược ra đúng đà rình rập của Alfredo Di Stéfano",
          "dur": 440
        },
        {
          "type": "shot",
          "from": [
            90,
            53
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "A. Di Stéfano",
          "desc": "Di Stéfano sút bồi quyết đoán tung nóc lưới đưa Real dẫn ngược 2–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "45+1'",
      "scorer": "Ferenc Puskás",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "45+1'",
      "label": "Bàn 4 (45+1') · Puskás 3–1",
      "summary": "Luis del Sol tranh chấp tạo cơ hội bên nách trái vòng cấm để Ferenc Puskás dốc xuống nã đại bác chân trái vào góc cao gần!",
      "steps": [
        {
          "type": "pass",
          "from": [
            80,
            60
          ],
          "to": [
            90,
            62
          ],
          "actor": "L. del Sol → F. Puskás",
          "desc": "Luis del Sol đoạt bóng đẩy xuống nách trái khu cấm địa cho Ferenc Puskás",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            90,
            62
          ],
          "to": [
            99.2,
            53.5
          ],
          "actor": "F. Puskás",
          "desc": "Puskás nã đại bác chân trái góc hẹp găm bóng thẳng lên nóc lưới Frankfurt! (3–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "56'",
      "scorer": "Ferenc Puskás (Pen)",
      "side": "home",
      "scoreH": 4,
      "scoreA": 1,
      "tlMin": "56'",
      "label": "Bàn 5 (56') · Puskás 4–1",
      "summary": "Francisco Gento bị truy cản trái phép trong vòng cấm; Ferenc Puskás lạnh lùng sút phạt đền nâng tỉ số lên 4–1.",
      "steps": [
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "F. Puskás (Phạt đền 11m)",
          "desc": "Khẩu thần công Puskás sút phạt đền căng như kẻ chỉ nâng tỉ số 4–1!",
          "dur": 520
        }
      ]
    },
    {
      "no": 6,
      "min": "60'",
      "scorer": "Ferenc Puskás",
      "side": "home",
      "scoreH": 5,
      "scoreA": 1,
      "tlMin": "60'",
      "label": "Bàn 6 (60') · Puskás 5–1",
      "summary": "Cơn lốc đường biên Francisco Gento dốc bóng thần tốc bên cánh trái rồi treo bóng điểm rơi cho Puskás đánh đầu hoàn tất hat-trick!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            66,
            86
          ],
          "to": [
            91,
            82
          ],
          "actor": "F. Gento",
          "desc": "Francisco Gento mở tốc độ kinh hoàng loại bỏ hậu vệ biên phải Frankfurt",
          "dur": 700
        },
        {
          "type": "cross",
          "from": [
            91,
            82
          ],
          "to": [
            93,
            49
          ],
          "curve": [
            94,
            66
          ],
          "actor": "F. Gento → F. Puskás",
          "desc": "Gento câu bóng mềm mại vào chính diện khung thành",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            93,
            49
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "F. Puskás",
          "desc": "Ferenc Puskás bật lên đánh đầu chuẩn xác hoàn tất cú hat-trick! (5–1)",
          "dur": 480
        }
      ]
    },
    {
      "no": 7,
      "min": "71'",
      "scorer": "Ferenc Puskás",
      "side": "home",
      "scoreH": 6,
      "scoreA": 1,
      "tlMin": "71'",
      "label": "Bàn 7 (71') · Puskás 6–1",
      "summary": "Di Stéfano chuyền ngang trước vòng cấm để Ferenc Puskás xoay người tung cú sút chân trái cháy lưới — cú Poker 4 bàn lịch sử!",
      "steps": [
        {
          "type": "pass",
          "from": [
            77,
            46
          ],
          "to": [
            83,
            56
          ],
          "actor": "A. Di Stéfano → F. Puskás",
          "desc": "Di Stéfano mớm bóng sang chếch trái rìa vòng cấm cho người đồng đội ăn ý Puskás",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            83,
            56
          ],
          "to": [
            99.2,
            45
          ],
          "actor": "F. Puskás (Poker 4 bàn)",
          "desc": "Puskás xoay người bắt nửa nẩy chân trái găm vào góc chữ A — Bàn thứ 4 của riêng ông! (6–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 8,
      "min": "72'",
      "scorer": "Erwin Stein",
      "side": "away",
      "scoreH": 6,
      "scoreA": 2,
      "tlMin": "72'",
      "label": "Bàn 8 (72') · E. Stein 6–2",
      "summary": "Dieter Lindner chọc khe trung lộ để trung phong Erwin Stein thoát xuống dứt điểm gọn gàng rút ngắn 6–2 cho Frankfurt.",
      "steps": [
        {
          "type": "through",
          "from": [
            26,
            46
          ],
          "to": [
            13,
            52
          ],
          "actor": "D. Lindner → E. Stein",
          "desc": "Lindner tỉa bóng xuyên hàng thủ Real đang dâng cao cho Erwin Stein",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            13,
            52
          ],
          "to": [
            0.8,
            51
          ],
          "actor": "E. Stein",
          "desc": "Erwin Stein sút chìm hạ thủ môn Domínguez rút ngắn tỉ số 6–2!",
          "dur": 480
        }
      ]
    },
    {
      "no": 9,
      "min": "73'",
      "scorer": "Alfredo Di Stéfano",
      "side": "home",
      "scoreH": 7,
      "scoreA": 2,
      "tlMin": "73'",
      "label": "Bàn 9 (73') · Di Stéfano 7–2",
      "summary": "Chỉ 15 giây ngay sau quả giao bóng giữa sân, Alfredo Di Stéfano tự mình dốc thẳng qua trung lộ Frankfurt rồi sút chìm hoàn tất hat-trick!",
      "steps": [
        {
          "type": "pass",
          "from": [
            50,
            50
          ],
          "to": [
            56,
            48
          ],
          "actor": "F. Puskás → A. Di Stéfano",
          "desc": "Từ chấm giao bóng giữa sân, Puskás nhả nhịp khai cuộc cho Alfredo Di Stéfano",
          "dur": 440
        },
        {
          "type": "dribble",
          "from": [
            56,
            48
          ],
          "to": [
            81,
            47
          ],
          "actor": "A. Di Stéfano",
          "desc": "Mũi tên Bạc dốc bóng xé gió vượt qua hai tiền vệ Frankfurt tiến sát vạch 16m50",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            81,
            47
          ],
          "to": [
            99.2,
            45
          ],
          "actor": "A. Di Stéfano",
          "desc": "Di Stéfano sút chìm hiểm hóc từ 18m hoàn tất cú hat-trick — 7–2 chỉ sau 15 giây!",
          "dur": 520
        }
      ]
    },
    {
      "no": 10,
      "min": "75'",
      "scorer": "Erwin Stein",
      "side": "away",
      "scoreH": 7,
      "scoreA": 3,
      "tlMin": "75'",
      "label": "Bàn 10 (75') · E. Stein 7–3",
      "summary": "Erwin Stein cắt đường chuyền ngang bên phần sân Real Madrid rồi thoát xuống dứt điểm khép lại trận Chung kết 10 bàn vĩ đại nhất lịch sử.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            21,
            47
          ],
          "to": [
            13,
            48
          ],
          "actor": "E. Stein",
          "desc": "Erwin Stein cắt đường chuyền của hậu vệ Real rồi băng thẳng vào vòng cấm",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            13,
            48
          ],
          "to": [
            0.8,
            47.5
          ],
          "actor": "E. Stein",
          "desc": "Stein dứt điểm lạnh lùng ấn định tỉ số huyền thoại 7–3 tại Hampden Park!",
          "dur": 500
        }
      ]
    }
  ],
  "cm-wc1966-final": [
    {
      "no": 1,
      "min": "12'",
      "scorer": "Helmut Haller",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "12'",
      "label": "Bàn 1 (12') · H. Haller 0–1",
      "summary": "Sigfried Held treo bóng từ cánh trái khiến hậu vệ Ray Wilson đánh đầu phá bóng vào ngay chân Helmut Haller xoay người sút mở tỉ số!",
      "steps": [
        {
          "type": "cross",
          "from": [
            17,
            18
          ],
          "to": [
            12,
            46
          ],
          "curve": [
            13,
            30
          ],
          "actor": "S. Held → R. Wilson (Lỗi)",
          "desc": "Sigfried Held câu bóng từ cánh trái khiến Ray Wilson đánh đầu hụt rơi ngay trước chấm 11m",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            12,
            46
          ],
          "to": [
            0.8,
            45.5
          ],
          "actor": "H. Haller",
          "desc": "Helmut Haller xoay người sút sệt hiểm hóc qua tay Gordon Banks mở tỉ số 0–1!",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "18'",
      "scorer": "Geoff Hurst",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "18'",
      "label": "Bàn 2 (18') · G. Hurst 1–1",
      "summary": "Vừa bị phạm lỗi ở giữa sân, đội trưởng Bobby Moore đứng dậy đá phạt nhanh như điện treo bóng điểm rơi cho Geoff Hurst đánh đầu gỡ hòa!",
      "steps": [
        {
          "type": "cross",
          "from": [
            63,
            56
          ],
          "to": [
            91,
            49
          ],
          "curve": [
            78,
            42
          ],
          "actor": "B. Moore → G. Hurst",
          "desc": "Bobby Moore đá phạt nhanh khi hàng thủ Tây Đức chưa kịp lùi về kèm người",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            91,
            49
          ],
          "to": [
            99.2,
            48
          ],
          "actor": "G. Hurst",
          "desc": "Geoff Hurst thoát khỏi Wolfgang Schulz lắc đầu hiểm hóc gỡ hòa 1–1!",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "78'",
      "scorer": "Martin Peters",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "78'",
      "label": "Bàn 3 (78') · M. Peters 2–1",
      "summary": "Alan Ball đá phạt góc cánh trái tới vị trí Geoff Hurst; cú sút của Hurst đập Höttges nảy bổng đúng đà băng vào vô-lê của Martin Peters!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            86,
            56
          ],
          "curve": [
            91,
            78
          ],
          "actor": "A. Ball → G. Hurst",
          "desc": "Alan Ball treo phạt góc ra tuyến hai cho Geoff Hurst dứt điểm",
          "dur": 680
        },
        {
          "type": "rebound",
          "from": [
            86,
            56
          ],
          "to": [
            91.5,
            46
          ],
          "actor": "H.-D. Höttges → M. Peters",
          "desc": "Cú sút của Hurst đập chân Höttges nảy vồng lên ngay trước khu 5m50",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            91.5,
            46
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "M. Peters",
          "desc": "Martin Peters âm thầm ập vào bắt nửa nẩy tung lưới Tilkowski nâng tỉ số 2–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "89'",
      "scorer": "Wolfgang Weber",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "89'",
      "label": "Bàn 4 (89') · W. Weber 2–2",
      "summary": "Phút 89 kịch tính: cú đá phạt của Emmerich đập người Schnellinger lăn ngang khung thành để trung vệ Wolfgang Weber chuồi bóng gỡ hòa 2–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            26,
            34
          ],
          "to": [
            10,
            48
          ],
          "actor": "L. Emmerich → K.-H. Schnellinger",
          "desc": "Emmerich sút phạt mạnh đưa bóng dội vào khu hỗn loạn trước cầu môn Gordon Banks",
          "dur": 620
        },
        {
          "type": "rebound",
          "from": [
            10,
            48
          ],
          "to": [
            5.5,
            55
          ],
          "actor": "K.-H. Schnellinger → W. Weber",
          "desc": "Trái bóng bật lưng Schnellinger trôi sang cột xa bên phải",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            5.5,
            55
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "W. Weber",
          "desc": "Wolfgang Weber nhoài người đệm bóng cận thành gỡ hòa 2–2 ở phút 89!",
          "dur": 460
        }
      ]
    },
    {
      "no": 5,
      "min": "101'",
      "scorer": "Geoff Hurst",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "101'",
      "label": "Bàn 5 (101') · G. Hurst 3–2",
      "summary": "Bàn thắng vạch vôi nổi tiếng nhất lịch sử World Cup: Alan Ball dốc biên phải căng ngang để Geoff Hurst xoay người sút dội mép dưới xà ngang đập xuống vạch vôi!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            72,
            16
          ],
          "to": [
            90,
            20
          ],
          "actor": "A. Ball",
          "desc": "Alan Ball bền bỉ dốc bóng bên cánh phải trong hiệp phụ thứ nhất",
          "dur": 660
        },
        {
          "type": "cross",
          "from": [
            90,
            20
          ],
          "to": [
            91,
            47
          ],
          "actor": "A. Ball → G. Hurst",
          "desc": "Alan Ball căng ngang tầm thấp chuẩn xác vào khu vực 10m cho Geoff Hurst",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            91,
            47
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "G. Hurst (Bàn thắng vạch vôi)",
          "desc": "Hurst xoay người nã pháo dội mép dưới xà ngang đập xuống vạch vôi — Trọng tài công nhận 3–2!",
          "dur": 520
        }
      ]
    },
    {
      "no": 6,
      "min": "120'",
      "scorer": "Geoff Hurst",
      "side": "home",
      "scoreH": 4,
      "scoreA": 2,
      "tlMin": "120'",
      "label": "Bàn 6 (120') · G. Hurst 4–2",
      "summary": "Phút 120: Bobby Moore bình tĩnh phất đường chuyền dài 50m từ sân nhà cho Geoff Hurst bứt tốc sút cháy lưới chân trái hoàn tất cú hat-trick!",
      "steps": [
        {
          "type": "through",
          "from": [
            30,
            58
          ],
          "to": [
            65,
            64
          ],
          "curve": [
            48,
            66
          ],
          "actor": "B. Moore → G. Hurst",
          "desc": "Đội trưởng Bobby Moore ngẩng cao đầu phất đường chuyền dài 50m vượt tuyến phản công",
          "dur": 760
        },
        {
          "type": "dribble",
          "from": [
            65,
            64
          ],
          "to": [
            87,
            58
          ],
          "actor": "G. Hurst",
          "desc": "Geoff Hurst dốc bóng một mạch vào nách trái vòng cấm Tây Đức khi khán giả bắt đầu tràn sát biên",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            87,
            58
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "G. Hurst (Hat-trick)",
          "desc": "\"IT IS NOW!\" — Cú sút chân trái cháy nóc lưới hoàn tất hat-trick Chung kết World Cup! (4–2)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-wc1974-final": [
    {
      "no": 1,
      "min": "2'",
      "scorer": "Johan Neeskens (Pen)",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "2'",
      "label": "Bàn 1 (2') · Neeskens 0–1",
      "summary": "Sau 16 đường chuyền liên tiếp không cho Tây Đức chạm bóng, Johan Cruyff đột phá thẳng từ giữa sân kiếm phạt đền để Johan Neeskens sút cháy lưới!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            48,
            50
          ],
          "to": [
            15,
            49
          ],
          "actor": "J. Cruyff",
          "desc": "Sau 15 đường chuyền giữ bóng, Johan Cruyff tăng tốc xé gió qua Berti Vogts buộc Uli Hoeneß phạm lỗi!",
          "dur": 820
        },
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "J. Neeskens (Phạt đền 11m)",
          "desc": "Johan Neeskens sút phạt đền cực mạnh thẳng vào chính giữa khung thành trước khi Đức kịp chạm bóng! (0–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "25'",
      "scorer": "Paul Breitner (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "25'",
      "label": "Bàn 2 (25') · Breitner 1–1",
      "summary": "Bernd Hölzenbein đi bóng lắt léo xâm nhập vòng cấm buộc Wim Jansen ngáng chân; hậu vệ trái Paul Breitner sút phạt đền lạnh lùng gỡ hòa!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            74,
            72
          ],
          "to": [
            87,
            60
          ],
          "actor": "B. Hölzenbein",
          "desc": "Hölzenbein đột phá từ cánh trái xộc vào khu cấm địa khiến Wim Jansen phạm lỗi",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "P. Breitner (Phạt đền 11m)",
          "desc": "Paul Breitner chạy đà ngắn sút chìm góc phải đánh bại Jongbloed — Gỡ hòa 1–1!",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "43'",
      "scorer": "Gerd Müller",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "43'",
      "label": "Bàn 3 (43') · G. Müller 2–1",
      "summary": "Rainer Bonhof bứt tốc xuống đáy biên phải căng ngang; bóng nẩy hơi lố lưng nhưng \"Vua dội bom\" Gerd Müller xoay compa 180 độ sút chìm chéo góc thượng thừa!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            75,
            18
          ],
          "to": [
            93,
            20
          ],
          "actor": "R. Bonhof",
          "desc": "Rainer Bonhof bứt tốc vượt mặt Arie Haan sát đáy biên bên phải",
          "dur": 660
        },
        {
          "type": "cross",
          "from": [
            93,
            20
          ],
          "to": [
            89,
            46
          ],
          "actor": "R. Bonhof → G. Müller",
          "desc": "Bonhof căng ngang sệt vào vòng cấm cho sát thủ Gerd Müller",
          "dur": 560
        },
        {
          "type": "dribble",
          "from": [
            89,
            46
          ],
          "to": [
            88,
            50
          ],
          "actor": "G. Müller (Xoay người 180°)",
          "desc": "Bước một nẩy lố sau lưng, Gerd Müller lập tức xoay người 180 độ giữ bóng trong phạm vi 1m vuông!",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            88,
            50
          ],
          "to": [
            99.2,
            55
          ],
          "actor": "G. Müller",
          "desc": "Gerd Müller tỉa bóng chìm hiểm hóc vào góc xa ấn định chức vô địch World Cup 1974 cho Tây Đức! (2–1)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-euro1976-final": [
    {
      "no": 1,
      "min": "8'",
      "scorer": "Ján Švehlík",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "8'",
      "label": "Bàn 1 (8') · Švehlík 1–0",
      "summary": "Marián Masný thoát xuống bên phải vòng cấm căng trả ngược để Ján Švehlík băng vào dứt điểm mở tỉ số sớm cho Tiệp Khắc!",
      "steps": [
        {
          "type": "pass",
          "from": [
            76,
            32
          ],
          "to": [
            90,
            28
          ],
          "actor": "Z. Nehoda → M. Masný",
          "desc": "Sau pha vây ráp tầm cao, bóng được đẩy sang góc phải vòng cấm cho Marián Masný",
          "dur": 580
        },
        {
          "type": "cross",
          "from": [
            90,
            28
          ],
          "to": [
            89,
            49
          ],
          "actor": "M. Masný → J. Švehlík",
          "desc": "Masný trả bóng ngược thuận lợi vào chính diện khung thành Sepp Maier",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            89,
            49
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "J. Švehlík",
          "desc": "Ján Švehlík đệm lòng chuẩn xác mở tỉ số 1–0 cho Tiệp Khắc!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "25'",
      "scorer": "Karol Dobiaš",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "25'",
      "label": "Bàn 2 (25') · Dobiaš 2–0",
      "summary": "Quả đá phạt bên cánh trái của Panenka bị hàng thủ Tây Đức phá ra đúng tầm hậu vệ biên dâng cao Karol Dobiaš tung cú sút chìm chéo góc!",
      "steps": [
        {
          "type": "cross",
          "from": [
            78,
            82
          ],
          "to": [
            84,
            44
          ],
          "curve": [
            86,
            64
          ],
          "actor": "A. Panenka → K. Dobiaš",
          "desc": "Quả đá phạt của Antonín Panenka bị phá ra rìa vòng cấm đúng vị trí Karol Dobiaš",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            84,
            44
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "K. Dobiaš",
          "desc": "Karol Dobiaš bắt nửa nẩy chân trái chéo góc nâng tỉ số 2–0 cho Tiệp Khắc!",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "28'",
      "scorer": "Dieter Müller",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "28'",
      "label": "Bàn 3 (28') · D. Müller 2–1",
      "summary": "Rainer Bonhof câu bóng chuẩn xác từ cánh phải vào vòng cấm để trung phong Dieter Müller tung người bắt vô-lê trên không tuyệt đẹp!",
      "steps": [
        {
          "type": "cross",
          "from": [
            20,
            82
          ],
          "to": [
            11,
            47
          ],
          "curve": [
            14,
            65
          ],
          "actor": "R. Bonhof → D. Müller",
          "desc": "Rainer Bonhof tạt bóng xoáy từ hành lang phải vào khu cấm địa Tiệp Khắc",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            11,
            47
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "D. Müller",
          "desc": "Dieter Müller ngả người bắt vô-lê trên không tung lưới Ivo Viktor rút ngắn 2–1!",
          "dur": 500
        }
      ]
    },
    {
      "no": 4,
      "min": "89'",
      "scorer": "Bernd Hölzenbein",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "89'",
      "label": "Bàn 4 (89') · Hölzenbein 2–2",
      "summary": "Phút 89 định mệnh: Rainer Bonhof đá phạt góc cánh trái để Bernd Hölzenbein bật cao hơn thủ thành Ivo Viktor đánh đầu gỡ hòa 2–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            8,
            49
          ],
          "curve": [
            6,
            26
          ],
          "actor": "R. Bonhof (Phạt góc)",
          "desc": "Bonhof treo quả phạt góc xoáy cuộn vào khu 5m50 ở phút thi đấu chính thức áp chót",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            8,
            49
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "B. Hölzenbein",
          "desc": "Bernd Hölzenbein bật cao đánh đầu tung lưới gỡ hòa 2–2 kéo trận đấu tới cú luân lưu Panenka!",
          "dur": 500
        }
      ]
    }
  ],
  "cm-wc1982-ita-bra": [
    {
      "no": 1,
      "min": "5'",
      "scorer": "Paolo Rossi",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "5'",
      "label": "Bàn 1 (5') · P. Rossi 1–0",
      "summary": "Bruno Conti mở bóng rộng sang cánh trái cho Antonio Cabrini băng lên tạt bổng sang cột hai để Paolo Rossi đánh đầu mở tỉ số!",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            26
          ],
          "to": [
            72,
            82
          ],
          "actor": "B. Conti → A. Cabrini",
          "desc": "Bruno Conti chuyển cánh dài sang hành lang trái cho hậu vệ biên Antonio Cabrini băng lên",
          "dur": 640
        },
        {
          "type": "cross",
          "from": [
            72,
            82
          ],
          "to": [
            93,
            44
          ],
          "curve": [
            85,
            66
          ],
          "actor": "A. Cabrini → P. Rossi",
          "desc": "Cabrini treo quả tạt vòng cung loại bỏ toàn bộ hàng thủ Brazil sang cột xa",
          "dur": 720
        },
        {
          "type": "shot",
          "from": [
            93,
            44
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "P. Rossi",
          "desc": "Paolo Rossi lặng lẽ băng vào đánh đầu cận thành mở tỉ số 1–0 cho Azzurri!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "12'",
      "scorer": "Sócrates",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "12'",
      "label": "Bàn 2 (12') · Sócrates 1–1",
      "summary": "Đỉnh cao Joga Bonito: Sócrates dẫn bóng từ giữa sân bật cho Zico; Zico xoay người vẩy má ngoài không cần nhìn để Bác sĩ Sócrates sút khe hẹp cột gần!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            44,
            70
          ],
          "to": [
            28,
            66
          ],
          "actor": "Sócrates",
          "desc": "Đội trưởng Sócrates sải bước dài thanh thoát dẫn bóng áp sát phần sân Ý",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            28,
            66
          ],
          "to": [
            22,
            60
          ],
          "actor": "Sócrates → Zico",
          "desc": "Sócrates chuyền vào trung lộ cho \"Pelé trắng\" Zico đang bị Gentile theo sát",
          "dur": 480
        },
        {
          "type": "through",
          "from": [
            22,
            60
          ],
          "to": [
            10,
            65
          ],
          "actor": "Zico → Sócrates",
          "desc": "Zico xoay người loại Gentile rồi vẩy má ngoài chọc khe thiên tài xuống nách phải cho Sócrates",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            10,
            65
          ],
          "to": [
            0.8,
            55.5
          ],
          "actor": "Sócrates",
          "desc": "Sócrates sút chìm sấm sét vào khe hẹp cột gần đánh lừa thủ thành Dino Zoff! (1–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "25'",
      "scorer": "Paolo Rossi",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "25'",
      "label": "Bàn 3 (25') · P. Rossi 2–1",
      "summary": "Toninho Cerezo chuyền ngang bất cẩn trước vòng cấm địa nhà; Paolo Rossi lao ra cắt bóng dốc thẳng tới vạch 16m50 nã pháo tung lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            34
          ],
          "to": [
            78,
            50
          ],
          "actor": "T. Cerezo (Chuyền ngang lỗi)",
          "desc": "Toninho Cerezo chuyền ngang cẩu thả qua mặt vòng cấm Brazil giữa vòng vây áo thiên thanh",
          "dur": 560
        },
        {
          "type": "dribble",
          "from": [
            78,
            50
          ],
          "to": [
            84,
            50
          ],
          "actor": "P. Rossi",
          "desc": "Paolo Rossi đọc bài cắt bóng ở tốc độ cao tiến sát vạch 16m50",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            84,
            50
          ],
          "to": [
            99.2,
            48.5
          ],
          "actor": "P. Rossi",
          "desc": "Rossi tung cú sút căng như búa bổ hạ gục Valdir Peres lần thứ hai! (2–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 4,
      "min": "68'",
      "scorer": "Falcão",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "68'",
      "label": "Bàn 4 (68') · Falcão 2–2",
      "summary": "Júnior bó vào từ biên trái chuyền cho Falcão; Cerezo băng chồng biên hút theo 2 hậu vệ Ý để Falcão giả chuyền rồi sút chân trái cháy lưới!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            34,
            20
          ],
          "to": [
            23,
            36
          ],
          "actor": "Júnior",
          "desc": "Hậu vệ trái Júnior dẫn bóng bó vào trung lộ mở toang hành lang tấn công",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            23,
            36
          ],
          "to": [
            19,
            48
          ],
          "actor": "Júnior → Falcão",
          "desc": "Júnior chuyền ngang trước vạch 16m50 cho Paulo Roberto Falcão",
          "dur": 500
        },
        {
          "type": "dribble",
          "from": [
            19,
            48
          ],
          "to": [
            17,
            53
          ],
          "actor": "Falcão",
          "desc": "Cerezo chạy chim mồi kéo dạt 2 hậu vệ Ý, Falcão ngoặt sang chân trái mở góc sút rộng",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            17,
            53
          ],
          "to": [
            0.8,
            46
          ],
          "actor": "Falcão",
          "desc": "Falcão nã đại bác chân trái vào góc gần gỡ hòa 2–2 cho Selecao!",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "74'",
      "scorer": "Paolo Rossi",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "74'",
      "label": "Bàn 5 (74') · P. Rossi 3–2",
      "summary": "Quả phạt góc của Bruno Conti bị phá ra tuyến hai cho Marco Tardelli sút chìm vào đám đông, nơi Paolo Rossi xoay người đá nối hoàn tất hat-trick bất tử!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            3.5
          ],
          "to": [
            83,
            45
          ],
          "curve": [
            90,
            24
          ],
          "actor": "B. Conti → M. Tardelli",
          "desc": "Quả phạt góc cánh phải của Conti bật ra rìa vòng cấm đúng chân Marco Tardelli",
          "dur": 680
        },
        {
          "type": "pass",
          "from": [
            83,
            45
          ],
          "to": [
            92,
            50
          ],
          "actor": "M. Tardelli → P. Rossi",
          "desc": "Tardelli sút chìm đưa bóng xuyên vào khu 6m nơi Paolo Rossi đang rình sẵn",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            92,
            50
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "P. Rossi (Hat-trick)",
          "desc": "Sát thủ Pablito xoay người chạm bóng tinh tế hoàn tất cú hat-trick tiễn Brazil rời World Cup! (3–2)",
          "dur": 480
        }
      ]
    }
  ],
  "cm-wc1982-ger-fra": [
    {
      "no": 1,
      "min": "17'",
      "scorer": "Pierre Littbarski",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "17'",
      "label": "Bàn 1 (17') · Littbarski 1–0",
      "summary": "Klaus Fischer thoát xuống buộc thủ môn Ettori lao ra cản phá ngoài khu 5m50; bóng bật ra rìa vòng cấm để Pierre Littbarski sút bồi một chạm mở tỉ số!",
      "steps": [
        {
          "type": "through",
          "from": [
            70,
            52
          ],
          "to": [
            86,
            48
          ],
          "actor": "F. Magath → K. Fischer",
          "desc": "Felix Magath chọc khe trung lộ cho Klaus Fischer lao xuống đối mặt Ettori",
          "dur": 600
        },
        {
          "type": "rebound",
          "from": [
            86,
            48
          ],
          "to": [
            80,
            45
          ],
          "actor": "J.-L. Ettori → P. Littbarski",
          "desc": "Thủ môn Ettori băng ra cản bóng bật ngược ra sát vạch 18m",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            80,
            45
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "P. Littbarski",
          "desc": "Pierre Littbarski đặt lòng một chạm cực hiểm từ 18m mở tỉ số 1–0 cho Tây Đức!",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "26'",
      "scorer": "Michel Platini (Pen)",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "26'",
      "label": "Bàn 2 (26') · Platini 1–1",
      "summary": "Dominique Rocheteau bị Bernd Förster kéo ngã trong vòng cấm; nhạc trưởng Michel Platini lạnh lùng đánh lừa Schumacher trên chấm 11m.",
      "steps": [
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            45.5
          ],
          "actor": "M. Platini (Phạt đền 11m)",
          "desc": "Đội trưởng Michel Platini sút phạt đền gọn gàng vào góc trái gỡ hòa 1–1 cho Pháp!",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "92'",
      "scorer": "Marius Trésor",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "92'",
      "label": "Bàn 3 (92') · M. Trésor 1–2",
      "summary": "Đầu hiệp phụ thứ nhất, Alain Giresse treo bóng đá phạt từ cánh phải sang cột hai cho trung vệ Marius Trésor tung cú vô-lê chân trái sấm sét!",
      "steps": [
        {
          "type": "cross",
          "from": [
            26,
            78
          ],
          "to": [
            11,
            40
          ],
          "curve": [
            17,
            60
          ],
          "actor": "A. Giresse → M. Trésor",
          "desc": "Alain Giresse câu quả đá phạt vòng cung vượt qua hàng thủ Đức sang bên trái vòng cấm",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            11,
            40
          ],
          "to": [
            0.8,
            47
          ],
          "actor": "M. Trésor",
          "desc": "Trung vệ Marius Trésor nhảy lên bắt vô-lê chân trái dội nóc lưới Schumacher! (1–2)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "98'",
      "scorer": "Alain Giresse",
      "side": "away",
      "scoreH": 1,
      "scoreA": 3,
      "tlMin": "98'",
      "label": "Bàn 4 (98') · A. Giresse 1–3",
      "summary": "Didier Six dẫn bóng bên cánh trái rồi nhả ngang ra đầu vòng cung 16m50 cho Alain Giresse đặt lòng một chạm dội cột dọc bay vào lưới!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            32,
            22
          ],
          "to": [
            20,
            28
          ],
          "actor": "D. Six",
          "desc": "Didier Six cầm bóng đột phá bên hành lang trái kéo dãn hàng phòng ngự Tây Đức",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            20,
            28
          ],
          "to": [
            18,
            48
          ],
          "actor": "D. Six → A. Giresse",
          "desc": "Didier Six nhả bóng ra chính diện rìa vòng cấm cho Alain Giresse băng lên",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            18,
            48
          ],
          "to": [
            0.8,
            54.5
          ],
          "actor": "A. Giresse",
          "desc": "Giresse sút một chạm dội mép trong cột dọc vào lưới — Pháp dẫn tới 3–1 ở hiệp phụ!",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "102'",
      "scorer": "K.-H. Rummenigge",
      "side": "home",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "102'",
      "label": "Bàn 5 (102') · Rummenigge 2–3",
      "summary": "Nén đau vào sân từ ghế dự bị, Karl-Heinz Rummenigge phát động phản công rồi băng vào cột gần vẩy má ngoài từ đường tạt của Littbarski!",
      "steps": [
        {
          "type": "pass",
          "from": [
            66,
            62
          ],
          "to": [
            87,
            78
          ],
          "actor": "K.-H. Rummenigge → P. Littbarski",
          "desc": "Rummenigge mở bóng sang biên trái cho Pierre Littbarski thoát xuống rồi lập tức lao vào vòng cấm",
          "dur": 640
        },
        {
          "type": "cross",
          "from": [
            87,
            78
          ],
          "to": [
            92,
            56
          ],
          "actor": "P. Littbarski → K.-H. Rummenigge",
          "desc": "Littbarski tạt bóng tầm thấp vào cột gần khung thành Pháp",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            92,
            56
          ],
          "to": [
            99.2,
            53
          ],
          "actor": "K.-H. Rummenigge",
          "desc": "Quả bóng vàng Rummenigge vẩy má ngoài điệu nghệ rút ngắn 2–3 cho Tây Đức!",
          "dur": 480
        }
      ]
    },
    {
      "no": 6,
      "min": "108'",
      "scorer": "Klaus Fischer",
      "side": "home",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "108'",
      "label": "Bàn 6 (108') · K. Fischer 3–3",
      "summary": "Đỉnh cao Đêm Sevilla: Littbarski treo bóng từ cánh phải sang cột xa cho Hrubesch đánh đầu nối vào giữa để Klaus Fischer tung người móc bóng xe đạp chổng ngược!",
      "steps": [
        {
          "type": "cross",
          "from": [
            83,
            22
          ],
          "to": [
            92.5,
            59
          ],
          "curve": [
            89,
            40
          ],
          "actor": "P. Littbarski → H. Hrubesch",
          "desc": "Littbarski bấm bóng bổng từ cánh phải sang cột hai cho \"Quái thú đánh đầu\" Horst Hrubesch",
          "dur": 700
        },
        {
          "type": "pass",
          "from": [
            92.5,
            59
          ],
          "to": [
            91,
            48
          ],
          "actor": "H. Hrubesch → K. Fischer",
          "desc": "Hrubesch bật cao đánh đầu trả bóng bổng ngang mặt khung thành cho Klaus Fischer",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            91,
            48
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "K. Fischer (Xe đạp chổng ngược)",
          "desc": "Klaus Fischer tung người ngả bàn đèn móc bóng cháy lưới Ettori gỡ hòa 3–3 không tưởng!",
          "dur": 540
        }
      ]
    }
  ],
  "cm-euro1988-final": [
    {
      "no": 1,
      "min": "32'",
      "scorer": "Ruud Gullit",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "32'",
      "label": "Bàn 1 (32') · R. Gullit 0–1",
      "summary": "Sau quả phạt góc bật ra, Erwin Koeman treo bóng bổng sang cột xa để Van Basten đánh đầu ngược vào giữa cho thủ quân Ruud Gullit dội bom bằng đầu!",
      "steps": [
        {
          "type": "cross",
          "from": [
            24,
            34
          ],
          "to": [
            10,
            62
          ],
          "curve": [
            15,
            48
          ],
          "actor": "E. Koeman → M. van Basten",
          "desc": "Erwin Koeman câu bóng bổng trở lại vòng cấm khi hàng thủ Liên Xô dâng lên bẫy việt vị hụt",
          "dur": 700
        },
        {
          "type": "pass",
          "from": [
            10,
            62
          ],
          "to": [
            8,
            49
          ],
          "actor": "M. van Basten → R. Gullit",
          "desc": "Marco van Basten rướn người đánh đầu kiến tạo ngang qua mặt khung thành Dasayev",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            8,
            49
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "R. Gullit",
          "desc": "Đội trưởng Ruud Gullit băng vào đánh đầu như búa bổ mở tỉ số 0–1 cho Hà Lan!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "54'",
      "scorer": "Marco van Basten",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "54'",
      "label": "Bàn 2 (54') · Van Basten 0–2",
      "summary": "Bàn thắng đẹp nhất lịch sử EURO: Van Tiggelen cắt bóng chuyền cho Arnold Mühren tạt bổng 40m sang góc phải cực hẹp, nơi Marco van Basten bắt vô-lê một chạm không tưởng qua đầu Dasayev!",
      "steps": [
        {
          "type": "pass",
          "from": [
            46,
            42
          ],
          "to": [
            30,
            16
          ],
          "actor": "A. van Tiggelen → A. Mühren",
          "desc": "Adri van Tiggelen cắt bóng giữa sân rồi tỉa sang biên trái cho lão tướng Arnold Mühren",
          "dur": 580
        },
        {
          "type": "cross",
          "from": [
            30,
            16
          ],
          "to": [
            7.5,
            78
          ],
          "curve": [
            16,
            46
          ],
          "actor": "A. Mühren → M. van Basten",
          "desc": "Arnold Mühren treo quả bóng bổng dài 40m rơi sát rìa phải khu cấm địa gần đáy biên",
          "dur": 820
        },
        {
          "type": "shot",
          "from": [
            7.5,
            78
          ],
          "to": [
            0.8,
            43.8
          ],
          "curve": [
            4.2,
            57
          ],
          "actor": "M. van Basten (Vô-lê góc không tưởng)",
          "desc": "Ở góc gần như bằng 0, Van Basten vung chân phải bắt vô-lê cầu vồng bay qua đầu Dasayev vào góc xa! (0–2)",
          "dur": 640
        }
      ]
    }
  ],
  "cm-ucl1994-final": [
    {
      "no": 1,
      "min": "22'",
      "scorer": "Daniele Massaro",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "22'",
      "label": "Bàn 1 (22') · Massaro 1–0",
      "summary": "Dejan Savićević tì đè vượt qua Miguel Ángel Nadal bên cánh phải vòng cấm rồi vẩy bóng qua tay Zubizarreta cho Daniele Massaro đệm cột hai!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            77,
            22
          ],
          "to": [
            91,
            28
          ],
          "actor": "D. Savićević",
          "desc": "Dejan Savićević lướt đi mạnh mẽ bên hành lang phải vượt qua sự truy cản của Nadal",
          "dur": 660
        },
        {
          "type": "cross",
          "from": [
            91,
            28
          ],
          "to": [
            94.5,
            56
          ],
          "curve": [
            93,
            42
          ],
          "actor": "D. Savićević → D. Massaro",
          "desc": "Savićević bấm bóng ngang qua khu 5m50 loại bỏ thủ thành Zubizarreta",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            94.5,
            56
          ],
          "to": [
            99.2,
            53
          ],
          "actor": "D. Massaro",
          "desc": "Daniele Massaro ập vào cột xa đệm bóng mở tỉ số 1–0 cho AC Milan!",
          "dur": 460
        }
      ]
    },
    {
      "no": 2,
      "min": "45+2'",
      "scorer": "Daniele Massaro",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "45+2'",
      "label": "Bàn 2 (45+2') · Massaro 2–0",
      "summary": "Roberto Donadoni đột phá lắt léo xuống đáy biên trái rồi nhả ngược như đặt ra chấm 11m để Daniele Massaro nã đại bác chân trái cháy lưới!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            78,
            82
          ],
          "to": [
            92,
            76
          ],
          "actor": "R. Donadoni",
          "desc": "Roberto Donadoni đi bóng qua Ferrer xuống sát đáy biên trái Barca",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            92,
            76
          ],
          "to": [
            88,
            52
          ],
          "actor": "R. Donadoni → D. Massaro",
          "desc": "Donadoni trả bóng ngược ra tuyến hai cho Massaro hoàn toàn trống trải",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            88,
            52
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "D. Massaro",
          "desc": "Massaro vung chân trái một chạm sấm sét nâng tỉ số 2–0 đúng phút bù giờ hiệp 1!",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "47'",
      "scorer": "Dejan Savićević",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "47'",
      "label": "Bàn 3 (47') · Savićević 3–0",
      "summary": "Siêu phẩm để đời tại Athens: Savićević cướp bóng nảy từ chân Nadal sát góc phải vòng cấm rồi lốp bóng chân trái vẽ đường cầu vồng qua đầu Zubizarreta!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            77,
            20
          ],
          "to": [
            81.5,
            19
          ],
          "actor": "M. Á. Nadal → D. Savićević",
          "desc": "Nadal khống chế bóng bổng lỗi để \"Thiên tài\" Dejan Savićević cướp gọn ở rìa phải vòng cấm",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            81.5,
            19
          ],
          "to": [
            99.2,
            54
          ],
          "curve": [
            91,
            24
          ],
          "actor": "D. Savićević (Siêu phẩm lốp bóng)",
          "desc": "Thấy Zubizarreta dâng cao, Savićević vuốt lốp bóng chân trái tuyệt mỹ rót thẳng vào góc xa! (3–0)",
          "dur": 700
        }
      ]
    },
    {
      "no": 4,
      "min": "58'",
      "scorer": "Marcel Desailly",
      "side": "home",
      "scoreH": 4,
      "scoreA": 0,
      "tlMin": "58'",
      "label": "Bàn 4 (58') · Desailly 4–0",
      "summary": "Demetrio Albertini chọc khe trung lộ để tiền vệ trụ Marcel Desailly băng xuống cứa lòng chân phải găm vào góc cao ấn định đại thắng 4–0!",
      "steps": [
        {
          "type": "through",
          "from": [
            71,
            46
          ],
          "to": [
            84,
            42
          ],
          "actor": "D. Albertini → M. Desailly",
          "desc": "Albertini tỉa bóng xuyên qua Ronald Koeman cho Marcel Desailly thoát xuống đối mặt",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            84,
            42
          ],
          "to": [
            99.2,
            53.5
          ],
          "curve": [
            92,
            46
          ],
          "actor": "M. Desailly",
          "desc": "Desailly đặt lòng trong chân phải đưa bóng cuộn vào góc cao nhấn chìm Dream Team 4–0!",
          "dur": 560
        }
      ]
    }
  ],
  "cm-wc1998-final": [
    {
      "no": 1,
      "min": "27'",
      "scorer": "Zinedine Zidane",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "27'",
      "label": "Bàn 1 (27') · Zidane 0–1",
      "summary": "Emmanuel Petit treo quả phạt góc xoáy từ cánh phải vào cột gần để Zinedine Zidane bật cao đè Leonardo đánh đầu dũng mãnh mở tỉ số!",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            7.5,
            53
          ],
          "curve": [
            6,
            74
          ],
          "actor": "E. Petit (Phạt góc)",
          "desc": "Emmanuel Petit câu quả phạt góc xoáy cuộn vào khoảng trống cột gần khung thành Taffarel",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            7.5,
            53
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "Z. Zidane",
          "desc": "Zinedine Zidane bật cao đánh đầu đập đất sấm sét mở tỉ số 0–1 cho chủ nhà Pháp!",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "45+1'",
      "scorer": "Zinedine Zidane",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "45+1'",
      "label": "Bàn 2 (45+1') · Zidane 0–2",
      "summary": "Lần này từ chấm phạt góc cánh trái của Youri Djorkaeff, Zidane lao người đánh đầu tầm thấp xuyên qua hai chân Roberto Carlos trên vạch vôi!",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            7,
            47
          ],
          "curve": [
            6,
            25
          ],
          "actor": "Y. Djorkaeff (Phạt góc)",
          "desc": "Djorkaeff treo quả phạt góc tầm trung cắt mặt hàng phòng ngự khu vực của Brazil",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            7,
            47
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "Z. Zidane",
          "desc": "Zidane chúi đầu dứt điểm xuyên qua hai chân Roberto Carlos — Cú đúp đánh đầu lịch sử! (0–2)",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "90+3'",
      "scorer": "Emmanuel Petit",
      "side": "away",
      "scoreH": 0,
      "scoreA": 3,
      "tlMin": "90+3'",
      "label": "Bàn 3 (90+3') · E. Petit 0–3",
      "summary": "Dù chỉ còn 10 người, Pháp phản công chớp nhoáng: Dugarry chuyền cho Patrick Vieira chọc khe một chạm để đồng đội Arsenal Emmanuel Petit sút chéo góc ấn định 3–0!",
      "steps": [
        {
          "type": "pass",
          "from": [
            54,
            52
          ],
          "to": [
            36,
            46
          ],
          "actor": "C. Dugarry → P. Vieira",
          "desc": "Christophe Dugarry phát động phản công đẩy bóng lên cho siêu dự bị Patrick Vieira",
          "dur": 580
        },
        {
          "type": "through",
          "from": [
            36,
            46
          ],
          "to": [
            15,
            38
          ],
          "actor": "P. Vieira → E. Petit",
          "desc": "Patrick Vieira chọc khe một chạm tinh tế cho Emmanuel Petit băng lên không ai kèm",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            15,
            38
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "E. Petit",
          "desc": "Petit đặt lòng chân trái chìm chéo góc qua tay Taffarel ấn định ngôi vô địch World Cup 3–0!",
          "dur": 540
        }
      ]
    }
  ],
  "cm-euro2000-final": [
    {
      "no": 1,
      "min": "55'",
      "scorer": "Marco Delvecchio",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "55'",
      "label": "Bàn 1 (55') · Delvecchio 0–1",
      "summary": "Francesco Totti đánh gót nghệ sĩ mở toang biên phải cho Gianluca Pessotto thoát xuống tạt bóng chuẩn xác để Marco Delvecchio đệm lòng mở tỉ số!",
      "steps": [
        {
          "type": "through",
          "from": [
            28,
            80
          ],
          "to": [
            16,
            84
          ],
          "actor": "F. Totti (Đánh gót) → G. Pessotto",
          "desc": "Francesco Totti giật gót điệu nghệ loại bỏ Lizarazu đưa Pessotto thoát xuống biên phải",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            16,
            84
          ],
          "to": [
            8,
            50
          ],
          "curve": [
            11,
            67
          ],
          "actor": "G. Pessotto → M. Delvecchio",
          "desc": "Pessotto tạt bóng vượt qua tầm bật nhảy của Marcel Desailly",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            8,
            50
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "M. Delvecchio",
          "desc": "Marco Delvecchio đệm chân trái trên không tung lưới Barthez mở tỉ số 0–1 cho Ý!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "90+4'",
      "scorer": "Sylvain Wiltord",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "90+4'",
      "label": "Bàn 2 (90+4') · Wiltord 1–1",
      "summary": "Phút 90+4 nghẹt thở: Barthez đá phạt dài 70m từ sân nhà, Trezeguet đánh đầu sượt qua Cannavaro rơi sang trái cho Sylvain Wiltord sút chìm xuyên nách Toldo!",
      "steps": [
        {
          "type": "cross",
          "from": [
            26,
            50
          ],
          "to": [
            78,
            54
          ],
          "curve": [
            52,
            38
          ],
          "actor": "F. Barthez → D. Trezeguet",
          "desc": "Thủ thành Barthez phất quả đá phạt dài cuối cùng lên thẳng trung lộ vòng cấm Ý",
          "dur": 780
        },
        {
          "type": "pass",
          "from": [
            78,
            54
          ],
          "to": [
            86,
            68
          ],
          "actor": "D. Trezeguet → S. Wiltord",
          "desc": "Trezeguet bật nhảy khiến Cannavaro đánh đầu sượt bóng văng sang nách trái cho Wiltord",
          "dur": 540
        },
        {
          "type": "dribble",
          "from": [
            86,
            68
          ],
          "to": [
            92,
            63
          ],
          "actor": "S. Wiltord",
          "desc": "Sylvain Wiltord khống chế gọn rồi xộc xuống góc hẹp bên trái khu cấm địa",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            92,
            63
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "S. Wiltord",
          "desc": "Wiltord sút chìm chéo góc lọt qua người Francesco Toldo gỡ hòa 1–1 ở giây cuối cùng!",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "103'",
      "scorer": "David Trezeguet",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "103'",
      "label": "Bàn 3 (103') · Trezeguet 2–1",
      "summary": "Bàn thắng Vàng bất tử: Robert Pirès cướp bóng bên cánh trái, lướt qua cả Cannavaro lẫn Albertini xuống đáy biên rồi trả ngược để David Trezeguet vô-lê cháy nóc lưới!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            65,
            84
          ],
          "to": [
            90,
            79
          ],
          "actor": "R. Pirès",
          "desc": "Robert Pirès cắt bóng của Cannavaro rồi dốc biên trái vượt qua hai cầu thủ Ý xuống sát đáy biên",
          "dur": 780
        },
        {
          "type": "cross",
          "from": [
            90,
            79
          ],
          "to": [
            88.5,
            51
          ],
          "actor": "R. Pirès → D. Trezeguet",
          "desc": "Pirès vẩy đường trả ngược tầm trung vào chính giữa vòng cấm cho Trezeguet",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            88.5,
            51
          ],
          "to": [
            99.2,
            48
          ],
          "actor": "D. Trezeguet (Bàn Thắng Vàng)",
          "desc": "Trezeguet bắt nửa nẩy chân trái xé toạc nóc lưới Toldo — BÀN THẮNG VÀNG ĐƯA PHÁP VÔ ĐỊCH EURO 2000! (2–1)",
          "dur": 500
        }
      ]
    }
  ],
  "cm-ucl2002-final": [
    {
      "no": 1,
      "min": "8'",
      "scorer": "Raúl González",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "8'",
      "label": "Bàn 1 (8') · Raúl 0–1",
      "summary": "Từ vạch giữa sân bên cánh trái, Roberto Carlos ném biên xa tới 45m như một quả đá phạt để Chúa nhẫn Raúl lẻn sau hàng thủ dứt điểm một chạm mở tỉ số!",
      "steps": [
        {
          "type": "through",
          "from": [
            46,
            2
          ],
          "to": [
            15,
            33
          ],
          "curve": [
            30,
            12
          ],
          "actor": "Roberto Carlos (Ném biên 45m) → Raúl",
          "desc": "Roberto Carlos ném biên sấm sét dọc biên trái đánh úp hoàn toàn cặp trung vệ Leverkusen",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            15,
            33
          ],
          "to": [
            0.8,
            53.5
          ],
          "actor": "Raúl",
          "desc": "Raúl chạm chân trái tinh tế đưa bóng lăn chìm vào góc xa hạ thủ môn Hans-Jörg Butt! (0–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "13'",
      "scorer": "Lúcio",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "13'",
      "label": "Bàn 2 (13') · Lúcio 1–1",
      "summary": "Bernd Schneider treo quả đá phạt chuẩn xác từ hành lang trái vào vòng cấm để trung vệ Lúcio bật cao đánh đầu gỡ hòa 1–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            76,
            74
          ],
          "to": [
            91.5,
            49
          ],
          "curve": [
            84,
            60
          ],
          "actor": "B. Schneider → Lúcio",
          "desc": "Bernd Schneider câu bóng xoáy vào trước khu 5m50 Real Madrid",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            91.5,
            49
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "Lúcio",
          "desc": "Trung vệ Lúcio đè Fernando Hierro đánh đầu dũng mãnh san bằng tỉ số 1–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "45'",
      "scorer": "Zinedine Zidane",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "45'",
      "label": "Bàn 3 (45') · Zidane 1–2",
      "summary": "Tuyệt tác số 1 lịch sử Champions League: Santiago Solari bấm bóng dọc biên trái cho Roberto Carlos tạt quả cầu vồng cao vút lên bầu trời, để Zinedine Zidane xoay hông bắt vô-lê chân trái cháy góc chữ A!",
      "steps": [
        {
          "type": "through",
          "from": [
            38,
            18
          ],
          "to": [
            17,
            15
          ],
          "curve": [
            27,
            13
          ],
          "actor": "S. Solari → Roberto Carlos",
          "desc": "Santiago Solari bấm bóng bổng dọc biên trái cho Roberto Carlos mở hết tốc lực đua tốc độ",
          "dur": 660
        },
        {
          "type": "cross",
          "from": [
            17,
            15
          ],
          "to": [
            15.5,
            47
          ],
          "curve": [
            13,
            30
          ],
          "actor": "Roberto Carlos → Z. Zidane",
          "desc": "Roberto Carlos rướn chân móc quả bóng bay vọt lên bầu trời Glasgow rồi rơi thẳng xuống rìa vòng cấm",
          "dur": 860
        },
        {
          "type": "shot",
          "from": [
            15.5,
            47
          ],
          "to": [
            0.8,
            44
          ],
          "actor": "Z. Zidane (Siêu phẩm vô-lê La Novena)",
          "desc": "Zidane giữ thăng bằng hoàn hảo vung chân trái ngang vai găm trái bóng vào góc cao khung thành! (1–2)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-oldtrafford-2003": [
    {
      "no": 1,
      "min": "12'",
      "scorer": "Ronaldo (R9)",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "12'",
      "label": "Bàn 1 (12') · Ronaldo 0–1",
      "summary": "Guti tung đường chọc khe xé toang hàng thủ Man Utd cho Người ngoài hành tinh Ronaldo bứt tốc sút một chạm vào góc gần đánh bại Fabien Barthez!",
      "steps": [
        {
          "type": "through",
          "from": [
            38,
            52
          ],
          "to": [
            15.5,
            65
          ],
          "actor": "Guti → Ronaldo",
          "desc": "Guti chọc khe xuyên tuyến sắc như dao cạo đưa Ronaldo thoát xuống bên phải vòng cấm",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            15.5,
            65
          ],
          "to": [
            0.8,
            55
          ],
          "actor": "Ronaldo",
          "desc": "Ronaldo vung chân phải một chạm cực nhanh bắn thẳng vào góc gần hạ Barthez! (0–1)",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "43'",
      "scorer": "R. van Nistelrooy",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "43'",
      "label": "Bàn 2 (43') · Van Nistelrooy 1–1",
      "summary": "Ole Gunnar Solskjær đột phá bên phải vòng cấm căng sệt khiến Casillas chạm tay làm bóng trôi đúng vị trí Ruud van Nistelrooy đệm cận thành!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            80,
            22
          ],
          "to": [
            91,
            32
          ],
          "actor": "O. G. Solskjær",
          "desc": "Solskjær thoát xuống nách phải khu cấm địa Real Madrid",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            91,
            32
          ],
          "to": [
            93.5,
            49
          ],
          "actor": "O. G. Solskjær → R. van Nistelrooy",
          "desc": "Đường căng ngang của Solskjær khẽ chạm tay Casillas lăn tới trước vạch cầu môn",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            93.5,
            49
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "R. van Nistelrooy",
          "desc": "Sát thủ Van Nistelrooy ập vào đệm bóng gỡ hòa 1–1 trước giờ nghỉ!",
          "dur": 460
        }
      ]
    },
    {
      "no": 3,
      "min": "50'",
      "scorer": "Ronaldo (R9)",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "50'",
      "label": "Bàn 3 (50') · Ronaldo 1–2",
      "summary": "Đỉnh cao Galácticos: Figo chuyển vào cho Zidane chọc khe xuống nách trái vòng cấm để Roberto Carlos căng ngang dọn cỗ cho Ronaldo đệm lưới trống!",
      "steps": [
        {
          "type": "pass",
          "from": [
            34,
            66
          ],
          "to": [
            25,
            38
          ],
          "actor": "L. Figo → Z. Zidane",
          "desc": "Luis Figo mở bóng sang trung lộ chếch trái cho nhạc trưởng Zinedine Zidane",
          "dur": 560
        },
        {
          "type": "through",
          "from": [
            25,
            38
          ],
          "to": [
            11,
            26
          ],
          "actor": "Z. Zidane → Roberto Carlos",
          "desc": "Zidane chọc khe tinh tế cho Roberto Carlos băng chồng biên thần tốc vào vòng cấm",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            11,
            26
          ],
          "to": [
            9,
            50
          ],
          "actor": "Roberto Carlos → Ronaldo",
          "desc": "Roberto Carlos căng ngang một chạm loại bỏ hoàn toàn Barthez",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            9,
            50
          ],
          "to": [
            0.8,
            50
          ],
          "actor": "Ronaldo",
          "desc": "Ronaldo dễ dàng đệm bóng vào khung thành trống hoàn tất pha phối hợp kinh điển! (1–2)",
          "dur": 460
        }
      ]
    },
    {
      "no": 4,
      "min": "52'",
      "scorer": "Iván Helguera (OG)",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "52'",
      "label": "Bàn 4 (52') · Helguera (OG) 2–2",
      "summary": "Verón bấm bóng tinh tế cho Solskjær thoát xuống căng ngang mạnh khiến trung vệ Iván Helguera xoạc bóng đốt lưới nhà.",
      "steps": [
        {
          "type": "through",
          "from": [
            74,
            46
          ],
          "to": [
            89,
            32
          ],
          "curve": [
            82,
            36
          ],
          "actor": "J. S. Verón → O. G. Solskjær",
          "desc": "Verón bấm bóng qua đầu hàng thủ Real cho Solskjær băng xuống bên phải vòng cấm",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            89,
            32
          ],
          "to": [
            93,
            49
          ],
          "actor": "O. G. Solskjær → I. Helguera",
          "desc": "Solskjær căng ngang căng vào khu 5m50 buộc Iván Helguera nhoài chân cản phá",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            93,
            49
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "I. Helguera (Phản lưới)",
          "desc": "Bóng bật ống đồng Helguera bay vọt qua đầu Casillas vào lưới — 2–2!",
          "dur": 460
        }
      ]
    },
    {
      "no": 5,
      "min": "59'",
      "scorer": "Ronaldo (R9)",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "59'",
      "label": "Bàn 5 (59') · Ronaldo 2–3",
      "summary": "Khoảnh khắc khiến cả sân Old Trafford đứng dậy vỗ tay: nhận bóng từ Makelele, Ronaldo dẫn tới 25m rồi nã đại bác cầu vồng bay vọt qua đầu Barthez!",
      "steps": [
        {
          "type": "pass",
          "from": [
            44,
            52
          ],
          "to": [
            32,
            48
          ],
          "actor": "C. Makelele → Ronaldo",
          "desc": "Makelele thu hồi bóng rồi chuyền lên trung lộ cho Ronaldo R9",
          "dur": 540
        },
        {
          "type": "dribble",
          "from": [
            32,
            48
          ],
          "to": [
            23.5,
            52
          ],
          "actor": "Ronaldo",
          "desc": "Ronaldo đẩy bóng dồn ép cặp trung vệ Rio Ferdinand – Wes Brown lùi sâu",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            23.5,
            52
          ],
          "to": [
            0.8,
            46
          ],
          "curve": [
            12,
            44
          ],
          "actor": "Ronaldo (Hat-trick Old Trafford)",
          "desc": "Từ cự ly 25m, R9 nã đại bác sấm sét găm bóng vào góc cao hoàn tất cú hat-trick huyền thoại! (2–3)",
          "dur": 560
        }
      ]
    },
    {
      "no": 6,
      "min": "71'",
      "scorer": "David Beckham",
      "side": "home",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "71'",
      "label": "Bàn 6 (71') · Beckham 3–3",
      "summary": "Vào sân từ ghế dự bị, David Beckham thực hiện cú sút phạt hàng rào thương hiệu từ 22m vẽ đường cong dội mép dưới xà ngang tung lưới Casillas!",
      "steps": [
        {
          "type": "shot",
          "from": [
            79,
            44
          ],
          "to": [
            99.2,
            46
          ],
          "curve": [
            89,
            36
          ],
          "actor": "D. Beckham (Đá phạt 22m)",
          "desc": "Beckham cứa lòng chân phải tuyệt mỹ vòng qua hàng rào dội mép dưới xà ngang vào lưới! (3–3)",
          "dur": 680
        }
      ]
    },
    {
      "no": 7,
      "min": "85'",
      "scorer": "David Beckham",
      "side": "home",
      "scoreH": 4,
      "scoreA": 3,
      "tlMin": "85'",
      "label": "Bàn 7 (85') · Beckham 4–3",
      "summary": "Solskjær chọc bóng qua Casillas khiến Hierro lúng túng trên vạch vôi, David Beckham ập vào đệm bóng ấn định chiến thắng 4–3 cho Man Utd!",
      "steps": [
        {
          "type": "through",
          "from": [
            82,
            38
          ],
          "to": [
            94.5,
            51
          ],
          "actor": "O. G. Solskjær → D. Beckham",
          "desc": "Bóng được chích qua người Casillas lăn sát vạch vôi trước nỗ lực truy cản của Hierro",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            94.5,
            51
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "D. Beckham",
          "desc": "David Beckham lao vào dứt điểm cận thành ấn định tỉ số 4–3 đầy cảm xúc tại Old Trafford!",
          "dur": 460
        }
      ]
    }
  ],
  "cm-depor-milan-2004": [
    {
      "no": 1,
      "min": "5'",
      "scorer": "Walter Pandiani",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "5'",
      "label": "Bàn 1 (5') · Pandiani 1–0",
      "summary": "Joan Capdevila chuyền sệt từ cánh trái vào vòng cấm cho Walter Pandiani xoay lưng loại bỏ Paolo Maldini rồi sút chìm vào góc gần hạ Dida!",
      "steps": [
        {
          "type": "pass",
          "from": [
            75,
            76
          ],
          "to": [
            86,
            56
          ],
          "actor": "J. Capdevila → W. Pandiani",
          "desc": "Capdevila đưa bóng sệt vào khu cấm địa cho trung phong Walter Pandiani đang quay lưng",
          "dur": 580
        },
        {
          "type": "dribble",
          "from": [
            86,
            56
          ],
          "to": [
            87.5,
            51
          ],
          "actor": "W. Pandiani",
          "desc": "Pandiani xoay trụ cực nhanh qua mặt huyền thoại Paolo Maldini mở góc dứt điểm",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            87.5,
            51
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "W. Pandiani",
          "desc": "\"El Rifle\" Pandiani sút chân trái chìm hiểm hóc mở màn cuộc lội ngược dòng ngay phút thứ 5! (1–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "35'",
      "scorer": "J. C. Valerón",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "35'",
      "label": "Bàn 2 (35') · Valerón 2–0",
      "summary": "Albert Luque treo bóng xoáy từ biên trái khiến thủ thành Dida băng ra phán đoán hụt, để nhạc trưởng Juan Carlos Valerón đánh đầu vào lưới trống!",
      "steps": [
        {
          "type": "cross",
          "from": [
            81,
            82
          ],
          "to": [
            93,
            49
          ],
          "curve": [
            88,
            66
          ],
          "actor": "A. Luque → J. C. Valerón",
          "desc": "Albert Luque câu quả tạt xoáy khó chịu vượt qua tầm đấm bóng của thủ môn Dida",
          "dur": 720
        },
        {
          "type": "shot",
          "from": [
            93,
            49
          ],
          "to": [
            99.2,
            49
          ],
          "actor": "J. C. Valerón",
          "desc": "Juan Carlos Valerón điềm tĩnh lắc đầu vào khung thành bỏ trống nâng tỉ số 2–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "44'",
      "scorer": "Albert Luque",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "44'",
      "label": "Bàn 3 (44') · A. Luque 3–0",
      "summary": "Đường phất dài từ sân nhà khiến Nesta phá hụt bóng; Albert Luque cướp bóng bứt tốc bên cánh trái rồi nã đại bác chân trái cháy nóc lưới Dida!",
      "steps": [
        {
          "type": "through",
          "from": [
            34,
            54
          ],
          "to": [
            74,
            68
          ],
          "curve": [
            54,
            64
          ],
          "actor": "J. F. Molina → A. Nesta (Lỗi)",
          "desc": "Quả phát bóng dài vượt tuyến khiến trung vệ Alessandro Nesta trượt chân đón hụt điểm rơi",
          "dur": 740
        },
        {
          "type": "dribble",
          "from": [
            74,
            68
          ],
          "to": [
            88,
            61
          ],
          "actor": "A. Luque",
          "desc": "Albert Luque tăng tốc xộc thẳng vào nách trái vòng cấm AC Milan",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            88,
            61
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "A. Luque",
          "desc": "Luque nã đại bác chân trái găm thẳng lên nóc lưới gần — 3–0 (tổng 4–4) ngay hiệp 1!",
          "dur": 500
        }
      ]
    },
    {
      "no": 4,
      "min": "76'",
      "scorer": "Fran González",
      "side": "home",
      "scoreH": 4,
      "scoreA": 0,
      "tlMin": "76'",
      "label": "Bàn 4 (76') · Fran 4–0",
      "summary": "Sergio mở bóng sang trái vòng cấm cho biểu tượng số 10 Fran González đỡ ngực rồi tung cú sút chân trái chạm nhẹ Cafu bay vào lưới hoàn tất phép màu 4–0!",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            56
          ],
          "to": [
            86,
            65
          ],
          "actor": "Sergio → Fran",
          "desc": "Sergio tỉa bóng sang góc trái vòng cấm cho lão tướng dự bị Fran González",
          "dur": 600
        },
        {
          "type": "dribble",
          "from": [
            86,
            65
          ],
          "to": [
            89,
            60
          ],
          "actor": "Fran",
          "desc": "Fran khống chế gọn gàng rồi đẩy một nhịp mở góc sút chân trái trước mặt Cafu",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            89,
            60
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "Fran",
          "desc": "Fran dứt điểm quyết đoán hạ gục Dida — Phép màu Riazor 4–0 loại ĐKVĐ AC Milan!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-vlwc2022-vn-chn": [
    {
      "no": 1,
      "min": "9'",
      "scorer": "Hồ Tấn Tài",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "9'",
      "label": "Bàn 1 (9') · Hồ Tấn Tài 1–0",
      "summary": "Quang Hải nhả bóng bên cánh trái cho đội trưởng Đỗ Hùng Dũng treo bóng vòng cung sang cột hai để hậu vệ phải Hồ Tấn Tài bật cao đánh đầu mở lộc Mùng 1 Tết!",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            78
          ],
          "to": [
            80,
            72
          ],
          "actor": "N. Quang Hải → Đ. Hùng Dũng",
          "desc": "Quang Hải phối hợp bên hành lang trái rồi nhả lại đúng nhịp băng lên của thủ quân Đỗ Hùng Dũng",
          "dur": 560
        },
        {
          "type": "cross",
          "from": [
            80,
            72
          ],
          "to": [
            92,
            36
          ],
          "curve": [
            87,
            52
          ],
          "actor": "Đ. Hùng Dũng → H. Tấn Tài",
          "desc": "Hùng Dũng vung chân phải tạt bóng xoáy chuẩn từng centimet sang cột xa",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            92,
            36
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "H. Tấn Tài",
          "desc": "Hồ Tấn Tài bật cao đè Wang Shenchao đánh đầu hiểm hóc tung lưới Yan Junling! (1–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "16'",
      "scorer": "Nguyễn Tiến Linh",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "16'",
      "label": "Bàn 2 (16') · Tiến Linh 2–0",
      "summary": "Pha phối hợp thêu hoa dệt gấm: Phạm Tuấn Hải giữ bóng khéo léo rồi chọc khe xuống đáy biên phải cho Đỗ Hùng Dũng căng ngang dọn cỗ để Tiến Linh đệm bóng!",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            28
          ],
          "to": [
            83,
            30
          ],
          "actor": "H. Tấn Tài → P. Tuấn Hải",
          "desc": "Bóng được luân chuyển bên cánh phải tới chân tiền đạo Phạm Tuấn Hải trước vòng cấm",
          "dur": 540
        },
        {
          "type": "through",
          "from": [
            83,
            30
          ],
          "to": [
            92.5,
            33
          ],
          "actor": "P. Tuấn Hải → Đ. Hùng Dũng",
          "desc": "Tuấn Hải xoay người chọc khe thông minh cho đội trưởng Hùng Dũng thoát xuống sát đáy biên",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            92.5,
            33
          ],
          "to": [
            93.5,
            50
          ],
          "actor": "Đ. Hùng Dũng → N. Tiến Linh",
          "desc": "Hùng Dũng căng ngang một chạm cắt mặt thủ môn Yan Junling",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            93.5,
            50
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "N. Tiến Linh",
          "desc": "Nguyễn Tiến Linh băng vào đệm bóng cận thành nhân đôi cách biệt 2–0 cho ĐT Việt Nam!",
          "dur": 460
        }
      ]
    },
    {
      "no": 3,
      "min": "76'",
      "scorer": "Phan Văn Đức",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "76'",
      "label": "Bàn 3 (76') · Phan Văn Đức 3–0",
      "summary": "Siêu phẩm chấn động Mỹ Đình: Hoàng Đức mở bóng ở trung tuyến cho Phan Văn Đức đi bóng ngang rồi nã đại bác chân trái không thuận từ 24m dội cột dọc vào lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            60,
            48
          ],
          "to": [
            71,
            60
          ],
          "actor": "N. Hoàng Đức → P. Văn Đức",
          "desc": "Nguyễn Hoàng Đức thoát pressing giữa sân rồi chuyền cho siêu dự bị Phan Văn Đức",
          "dur": 600
        },
        {
          "type": "dribble",
          "from": [
            71,
            60
          ],
          "to": [
            77,
            54
          ],
          "actor": "P. Văn Đức",
          "desc": "Phan Văn Đức đẩy bóng sang chân trái mở góc dứt điểm ở cự ly 24m",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            77,
            54
          ],
          "to": [
            99.2,
            45
          ],
          "actor": "P. Văn Đức (Sút xa 24m)",
          "desc": "Văn Đức nã đại bác chân trái cháy không khí dội mép trong cột dọc bay thẳng vào lưới! (3–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 4,
      "min": "90+7'",
      "scorer": "Xu Xin",
      "side": "away",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "90+7'",
      "label": "Bàn 4 (90+7') · Xu Xin 3–1",
      "summary": "Phút bù giờ cuối cùng, Wei Shihao tạt bóng từ cánh trái vào vòng cấm để tiền vệ Xu Xin bắt vô-lê rút ngắn tỉ số 3–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            14,
            20
          ],
          "to": [
            10,
            52
          ],
          "curve": [
            11,
            36
          ],
          "actor": "Wei Shihao → Xu Xin",
          "desc": "Wei Shihao đi bóng bên cánh trái rồi treo vào khu cấm địa ĐT Việt Nam",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            10,
            52
          ],
          "to": [
            0.8,
            51
          ],
          "actor": "Xu Xin",
          "desc": "Xu Xin dứt điểm rút ngắn 3–1 trước khi tiếng còi mãn cuộc vang lên mở hội Mùng 1 Tết tại Mỹ Đình!",
          "dur": 500
        }
      ]
    }
  ],
  "cm-ajax-spurs-2019": [
    {
      "no": 1,
      "min": "5'",
      "scorer": "Matthijs de Ligt",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "5'",
      "label": "Bàn 1 (5') · De Ligt 1–0",
      "summary": "Lasse Schöne đá phạt góc bên cánh phải, thủ quân 19 tuổi Matthijs de Ligt bật cao đánh đầu chéo góc mở tỉ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            89,
            48
          ],
          "curve": [
            93,
            74
          ],
          "actor": "L. Schöne",
          "desc": "Lasse Schöne treo bóng phạt góc xoáy cuộn vào trung tâm vòng cấm Tottenham",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            89,
            48
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "M. de Ligt",
          "desc": "Thủ quân 19 tuổi De Ligt thoát khỏi Trippier bật cao đánh đầu sấm sét vào góc xa! (1–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "35'",
      "scorer": "Hakim Ziyech",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "35'",
      "label": "Bàn 2 (35') · Ziyech 2–0",
      "summary": "Van de Beek cướp bóng phản công mở sang trái cho Tadić trả ngược để Hakim Ziyech nã đại bác chân trái chéo góc.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            54,
            48
          ],
          "to": [
            72,
            58
          ],
          "actor": "D. van de Beek",
          "desc": "Van de Beek dẫn bóng phản công tốc độ cao xuyên trung lộ Spurs",
          "dur": 660
        },
        {
          "type": "pass",
          "from": [
            72,
            58
          ],
          "to": [
            85,
            76
          ],
          "actor": "D. van de Beek → D. Tadić",
          "desc": "Van de Beek tỉa bóng sang biên trái vòng cấm cho Dušan Tadić",
          "dur": 560
        },
        {
          "type": "pass",
          "from": [
            85,
            76
          ],
          "to": [
            84,
            38
          ],
          "actor": "D. Tadić → H. Ziyech",
          "desc": "Tadić bình tĩnh ngoặt bóng trả ngược ngang vòng cấm sang cánh đối diện",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            84,
            38
          ],
          "to": [
            99.2,
            55.8
          ],
          "actor": "H. Ziyech",
          "desc": "Hakim Ziyech băng lên sút một chạm chân trái găm bóng vào góc xa Lloris! (2–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "55'",
      "scorer": "Lucas Moura",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "55'",
      "label": "Bàn 3 (55') · Lucas Moura 2–1",
      "summary": "Danny Rose xâu kim thoát pressing chuyền dọc cho Lucas Moura bật tường tốc độ với Dele Alli rồi sút chìm rút ngắn 1–2.",
      "steps": [
        {
          "type": "pass",
          "from": [
            72,
            18
          ],
          "to": [
            48,
            36
          ],
          "actor": "D. Rose → Lucas Moura",
          "desc": "Danny Rose thoát vây bên sân nhà rồi phất bóng lên cho Lucas Moura bứt tốc",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            48,
            36
          ],
          "to": [
            25,
            44
          ],
          "actor": "Lucas Moura & D. Alli",
          "desc": "Lucas Moura dốc bóng sấm sét phối hợp đẩy nhịp cùng Dele Alli vượt qua De Jong",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            15,
            47
          ],
          "to": [
            0.8,
            54.5
          ],
          "actor": "Lucas Moura",
          "desc": "Lucas Moura rướn người sút chìm chân trái gọn gàng hạ gục André Onana! (2–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "59'",
      "scorer": "Lucas Moura",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "59'",
      "label": "Bàn 4 (59') · Lucas Moura 2–2",
      "summary": "Onana cứu thua xuất thần trước Llorente nhưng Lucas Moura đoạt bóng xoay người thoát 3 cầu thủ Ajax sút chân trái gỡ 2–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            20,
            84
          ],
          "to": [
            7,
            52
          ],
          "curve": [
            12,
            72
          ],
          "actor": "K. Trippier → F. Llorente",
          "desc": "Trippier căng ngang tầm thấp cho Llorente đệm cận thành buộc Onana phản xạ đẩy ra",
          "dur": 660
        },
        {
          "type": "dribble",
          "from": [
            11,
            46
          ],
          "to": [
            13,
            55
          ],
          "curve": [
            14,
            49
          ],
          "actor": "Lucas Moura",
          "desc": "Lucas Moura chớp bóng bật ra, xoay chân lách qua cả De Jong lẫn Blind trong không gian cực hẹp",
          "dur": 720
        },
        {
          "type": "shot",
          "from": [
            13,
            55
          ],
          "to": [
            0.8,
            44.8
          ],
          "actor": "Lucas Moura",
          "desc": "Lucas Moura quặt chân trái sút chìm xuyên rừng chân vào góc phải khung thành! (2–2)",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "90+6'",
      "scorer": "Lucas Moura",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "90+6'",
      "label": "Bàn 5 (90+6') · Lucas Moura 2–3",
      "summary": "Giây 95:01 lịch sử: Sissoko phất bóng dài -> Llorente làm tường -> Dele Alli chọc một chạm -> Lucas Moura kết liễu bằng chân trái!",
      "steps": [
        {
          "type": "pass",
          "from": [
            56,
            56
          ],
          "to": [
            23,
            47
          ],
          "curve": [
            38,
            44
          ],
          "actor": "M. Sissoko → F. Llorente",
          "desc": "Phút 95:00: Moussa Sissoko phất bóng dài cuối cùng thẳng lên trước vòng cấm Ajax",
          "dur": 760
        },
        {
          "type": "pass",
          "from": [
            23,
            47
          ],
          "to": [
            19,
            53
          ],
          "actor": "F. Llorente → D. Alli",
          "desc": "Llorente tì đè De Ligt hãm bóng nhả lại cho Dele Alli chọc khe một chạm tinh tế",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            15,
            52
          ],
          "to": [
            0.8,
            44.2
          ],
          "actor": "Lucas Moura",
          "desc": "GIÂY 95:01! Lucas Moura băng xuống sút chìm chân trái qua tay Onana hoàn tất cú hat-trick thế kỷ! (2–3)",
          "dur": 560
        }
      ]
    }
  ],
  "cm-real-city-2022": [
    {
      "no": 1,
      "min": "73'",
      "scorer": "Riyad Mahrez",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "73'",
      "label": "Bàn 1 (73') · Mahrez 0–1",
      "summary": "Bernardo Silva dẫn bóng xuyên trung lộ hút hàng thủ Real rồi tỉa sang phải cho Riyad Mahrez sút tung góc gần Courtois.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            54,
            45
          ],
          "to": [
            24,
            54
          ],
          "actor": "Bernardo Silva",
          "desc": "Bernardo Silva một mình dốc bóng từ giữa sân xộc thẳng vào trước vòng cấm Real Madrid",
          "dur": 740
        },
        {
          "type": "pass",
          "from": [
            24,
            54
          ],
          "to": [
            15,
            70
          ],
          "actor": "Bernardo Silva → R. Mahrez",
          "desc": "Bernardo tỉa bóng đúng nhịp sang cánh phải vòng cấm cho Riyad Mahrez",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            15,
            70
          ],
          "to": [
            0.8,
            55.6
          ],
          "actor": "R. Mahrez",
          "desc": "Mahrez vung chân trái một chạm găm bóng cháy lưới góc gần đánh bại Courtois! (0–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "90'",
      "scorer": "Rodrygo",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "90'",
      "label": "Bàn 2 (90') · Rodrygo 1–1",
      "summary": "Camavinga bấm bóng chéo góc vòng cấm cho Benzema đệm ngược một chạm để Rodrygo lao vào cắt mặt Ederson gỡ 1–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            68,
            22
          ],
          "to": [
            92,
            68
          ],
          "curve": [
            82,
            42
          ],
          "actor": "E. Camavinga → K. Benzema",
          "desc": "Camavinga treo bóng bổng từ hành lang phải sang sát đường biên ngang cột xa",
          "dur": 740
        },
        {
          "type": "pass",
          "from": [
            92,
            68
          ],
          "to": [
            93,
            49
          ],
          "actor": "K. Benzema → Rodrygo",
          "desc": "Karim Benzema rướn chân trái đệm bóng một chạm ngược vào khu 5m50 trước khi bóng ra biên",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            93,
            49
          ],
          "to": [
            99.2,
            47.5
          ],
          "actor": "Rodrygo",
          "desc": "Rodrygo lao nhanh như điện cắt mặt Rúben Dias và Ederson chích bóng tung lưới! (1–1)",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "90+1'",
      "scorer": "Rodrygo",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "90+1'",
      "label": "Bàn 3 (90+1') · Rodrygo 2–1",
      "summary": "Chỉ 91 giây sau: Carvajal tạt bóng bên cánh phải khẽ sượt đầu Asensio để Rodrygo bật cao đánh đầu tung nóc lưới Man City!",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            18
          ],
          "to": [
            88,
            12
          ],
          "actor": "F. Valverde → D. Carvajal",
          "desc": "Real Madrid tràn lên như sóng vỡ bờ mở bóng xuống biên phải cho Dani Carvajal",
          "dur": 520
        },
        {
          "type": "cross",
          "from": [
            88,
            12
          ],
          "to": [
            91,
            49
          ],
          "curve": [
            90,
            30
          ],
          "actor": "D. Carvajal (chạm nhẹ Asensio)",
          "desc": "Carvajal tạt bổng vào vòng cấm, bóng khẽ sượt đỉnh đầu Marco Asensio đổi tầm nhẹ",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            91,
            49
          ],
          "to": [
            99.2,
            45.2
          ],
          "actor": "Rodrygo",
          "desc": "RODRYGO BẬT CAO HƠN CẢ LAPORTE LẮN ĐẦU TUNG NÓC LƯỚI KÉO TRẬN ĐẤU VÀO HIỆP PHỤ! (2–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "95'",
      "scorer": "Karim Benzema (Pen)",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "95'",
      "label": "Bàn 4 (95') · Benzema 3–1",
      "summary": "Rodrygo căng ngang cho Benzema nhanh chân chạm bóng khiến Rúben Dias phạm lỗi; Benzema sút 11m ấn định tổng tỉ số 6–5.",
      "steps": [
        {
          "type": "pass",
          "from": [
            84,
            20
          ],
          "to": [
            88,
            46
          ],
          "actor": "Rodrygo → K. Benzema",
          "desc": "Rodrygo đột phá cánh phải chuyền sệt vào cho Benzema chạm bóng trước mũi giày Rúben Dias — Phạt đền!",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            55.4
          ],
          "actor": "K. Benzema (11m)",
          "desc": "Benzema đánh lừa Ederson đổ sang trái, sút chìm gọn gàng vào góc phải hoàn tất đêm huyền thoại! (3–1)",
          "dur": 560
        }
      ]
    }
  ],
  "cm-chelsea-bayern-2012": [
    {
      "no": 1,
      "min": "83'",
      "scorer": "Thomas Müller",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "83'",
      "label": "Bàn 1 (83') · Müller 1–0",
      "summary": "Toni Kroos treo bóng về cột hai để Thomas Müller thoát sau lưng Ashley Cole đánh đầu đập đất bật mép xà ngang vào lưới.",
      "steps": [
        {
          "type": "cross",
          "from": [
            77,
            78
          ],
          "to": [
            93,
            38
          ],
          "curve": [
            86,
            62
          ],
          "actor": "T. Kroos",
          "desc": "Toni Kroos treo bóng xoáy từ hành lang trái sâu về phía cột xa khung thành Chelsea",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            93,
            38
          ],
          "to": [
            99.2,
            45.5
          ],
          "actor": "T. Müller",
          "desc": "Thomas Müller đánh đầu đập đất hiểm hóc bật qua tay Petr Čech dội mép dưới xà ngang vào lưới! (1–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "88'",
      "scorer": "Didier Drogba",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "88'",
      "label": "Bàn 2 (88') · Drogba 1–1",
      "summary": "Quả phạt góc đầu tiên của Chelsea: Juan Mata treo bóng ra cột gần để Didier Drogba bật cao đánh đầu như búa bổ gỡ hòa 1–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            9.5,
            55
          ],
          "curve": [
            6,
            78
          ],
          "actor": "J. Mata",
          "desc": "Phút 88 — quả phạt góc đầu tiên của Chelsea: Juan Mata tạt xoáy căng ra cột gần",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            9.5,
            55
          ],
          "to": [
            0.8,
            53.5
          ],
          "actor": "D. Drogba",
          "desc": "DIDIER DROGBA CẮT MẶT BOATENG LẮC ĐẦU SẤM SÉT XUYÊN TAY NEUER GỠ HÒA 1–1!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-roma-barca-2018": [
    {
      "no": 1,
      "min": "6'",
      "scorer": "Edin Džeko",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "6'",
      "label": "Bàn 1 (6') · Džeko 1–0",
      "summary": "Daniele De Rossi phất bóng vượt tuyến 45m xé đôi Alba và Umtiti cho Edin Džeko hãm ngực chích mũi giày mở tỉ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            46,
            44
          ],
          "to": [
            88,
            52
          ],
          "curve": [
            67,
            46
          ],
          "actor": "D. De Rossi → E. Džeko",
          "desc": "Thủ quân De Rossi phất đường bóng dài 45m chuẩn xác rơi sau lưng Umtiti và Jordi Alba",
          "dur": 820
        },
        {
          "type": "shot",
          "from": [
            88,
            52
          ],
          "to": [
            99.2,
            48
          ],
          "actor": "E. Džeko",
          "desc": "Džeko tì đè dũng mãnh hãm bóng bằng ngực rồi rướn chân trái chích bóng qua Ter Stegen! (1–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "58'",
      "scorer": "Daniele De Rossi (Pen)",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "58'",
      "label": "Bàn 2 (58') · De Rossi 2–0",
      "summary": "Džeko càn lướt buộc Piqué kéo ngã trong vòng cấm; thủ quân Daniele De Rossi sút phạt đền cháy lưới Ter Stegen.",
      "steps": [
        {
          "type": "pass",
          "from": [
            65,
            54
          ],
          "to": [
            86,
            48
          ],
          "actor": "K. Strootman → E. Džeko",
          "desc": "Džeko đón đường bấm bóng xoay người đối mặt khiến Piqué phải kéo ngã chịu phạt đền!",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            55.2
          ],
          "actor": "D. De Rossi (11m)",
          "desc": "De Rossi sút phạt đền cực căng vào góc trái dù Ter Stegen đoán đúng hướng! (2–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "82'",
      "scorer": "Kostas Manolas",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "82'",
      "label": "Bàn 3 (82') · Manolas 3–0",
      "summary": "Cengiz Ünder đá phạt góc bên cánh phải để trung vệ Hy Lạp Kostas Manolas cắt mặt cột gần đánh đầu chéo góc hoàn tất kỳ tích.",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            3.5
          ],
          "to": [
            92,
            41
          ],
          "curve": [
            95,
            22
          ],
          "actor": "C. Ünder",
          "desc": "Cengiz Ünder treo quả phạt góc bên cánh phải xoáy tầm vừa ra cột gần",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            92,
            41
          ],
          "to": [
            99.2,
            55.8
          ],
          "actor": "K. Manolas",
          "desc": "KOSTAS MANOLAS CẮT MẶT SEMEDO LẮC ĐẦU VÀO GÓC XA HOÀN TẤT KỲ TÍCH \"ROMANTADA\" 3–0!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-real-barca-2-6-2009": [
    {
      "no": 1,
      "min": "14'",
      "scorer": "Gonzalo Higuaín",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "14'",
      "label": "Bàn 1 (14') · Higuaín 1–0",
      "summary": "Sergio Ramos bứt tốc bên cánh phải tạt bóng như đặt cho Gonzalo Higuaín đánh đầu cận thành mở tỉ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            14
          ],
          "to": [
            90,
            50
          ],
          "curve": [
            87,
            30
          ],
          "actor": "S. Ramos",
          "desc": "Sergio Ramos băng lên biên phải treo bóng chuẩn xác vào trung tâm vòng cấm",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            90,
            50
          ],
          "to": [
            99.2,
            47
          ],
          "actor": "G. Higuaín",
          "desc": "Higuaín không bị ai kèm đánh đầu tung lưới Víctor Valdés! (1–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "18'",
      "scorer": "Thierry Henry",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "18'",
      "label": "Bàn 2 (18') · Henry 1–1",
      "summary": "Số 9 ảo Messi lùi sâu bấm bóng qua đầu Sergio Ramos để Thierry Henry băng xuống cứa lòng gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            32,
            48
          ],
          "to": [
            14,
            34
          ],
          "curve": [
            22,
            38
          ],
          "actor": "L. Messi → T. Henry",
          "desc": "Messi lùi về khoảng trống số 9 ảo, bấm bóng tinh tế qua đầu Ramos",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            14,
            34
          ],
          "to": [
            0.8,
            54.5
          ],
          "actor": "T. Henry",
          "desc": "Thierry Henry mở lòng chân phải sở trường đặt bóng vào góc xa hạ Casillas! (1–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "20'",
      "scorer": "Carles Puyol",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "20'",
      "label": "Bàn 3 (20') · Puyol 1–2",
      "summary": "Xavi treo bóng đá phạt bên cánh trái cho đội trưởng Carles Puyol bật cao đánh đầu tung lưới Real Madrid.",
      "steps": [
        {
          "type": "cross",
          "from": [
            23,
            14
          ],
          "to": [
            9,
            49
          ],
          "curve": [
            15,
            30
          ],
          "actor": "Xavi",
          "desc": "Xavi thực hiện quả đá phạt xoáy vào khu 5m50 của Real Madrid",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            9,
            49
          ],
          "to": [
            0.8,
            46.5
          ],
          "actor": "C. Puyol (C)",
          "desc": "Thủ quân Carles Puyol bật cao đánh đầu dũng mãnh rồi tháo băng đội trưởng hôn đầy tự hào! (1–2)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "36'",
      "scorer": "Lionel Messi",
      "side": "away",
      "scoreH": 1,
      "scoreA": 3,
      "tlMin": "36'",
      "label": "Bàn 4 (36') · Messi 1–3",
      "summary": "Xavi áp sát cướp bóng trong chân Lass Diarra rồi chọc khe ngay cho Messi thoát xuống chích bóng hạ Casillas.",
      "steps": [
        {
          "type": "pass",
          "from": [
            27,
            56
          ],
          "to": [
            15,
            52
          ],
          "actor": "Xavi (cướp bóng) → L. Messi",
          "desc": "Xavi đoạt bóng ngay trong chân Lass Diarra rồi chọc khe một chạm cho Messi đối mặt",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            13,
            51
          ],
          "to": [
            0.8,
            46
          ],
          "actor": "L. Messi",
          "desc": "Messi bình tĩnh chích bóng chân trái qua người Iker Casillas! (1–3)",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "56'",
      "scorer": "Sergio Ramos",
      "side": "home",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "56'",
      "label": "Bàn 5 (56') · Ramos 2–3",
      "summary": "Arjen Robben treo đá phạt bên cánh phải để Sergio Ramos đánh đầu rút ngắn tỉ số xuống 2–3.",
      "steps": [
        {
          "type": "cross",
          "from": [
            78,
            16
          ],
          "to": [
            91,
            48
          ],
          "curve": [
            86,
            30
          ],
          "actor": "A. Robben",
          "desc": "Robben treo bóng đá phạt chân trái xoáy cuộn vào vòng cấm Barca",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            91,
            48
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "S. Ramos",
          "desc": "Sergio Ramos bật cao đánh đầu cận thành rút ngắn cách biệt 2–3!",
          "dur": 500
        }
      ]
    },
    {
      "no": 6,
      "min": "58'",
      "scorer": "Thierry Henry",
      "side": "away",
      "scoreH": 2,
      "scoreA": 4,
      "tlMin": "58'",
      "label": "Bàn 6 (58') · Henry 2–4",
      "summary": "Xavi chọc khe bổng 35m phá bẫy việt vị khiến Casillas băng ra lỡ trớn, Henry đệm bóng một chạm vào lưới trống.",
      "steps": [
        {
          "type": "pass",
          "from": [
            46,
            54
          ],
          "to": [
            19,
            40
          ],
          "curve": [
            32,
            45
          ],
          "actor": "Xavi → T. Henry",
          "desc": "Xavi phất đường bóng bổng 35m loại toàn bộ hàng thủ dâng cao của Real Madrid",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            19,
            40
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "T. Henry",
          "desc": "Casillas lao ra ngoài vòng cấm lỡ trớn, Henry vuốt bóng một chạm lăn vào khung thành trống! (2–4)",
          "dur": 560
        }
      ]
    },
    {
      "no": 7,
      "min": "75'",
      "scorer": "Lionel Messi",
      "side": "away",
      "scoreH": 2,
      "scoreA": 5,
      "tlMin": "75'",
      "label": "Bàn 7 (75') · Messi 2–5",
      "summary": "Xavi xoay compa giữa sân rồi kiến tạo lần thứ 4 trong trận để Messi ngoặt nhịp giả sút dứt điểm vào góc gần.",
      "steps": [
        {
          "type": "pass",
          "from": [
            34,
            52
          ],
          "to": [
            14,
            56
          ],
          "actor": "Xavi → L. Messi",
          "desc": "Xavi xoay người 360 độ giữ bóng rồi chọc khe dọn cỗ lần thứ 4 trong trận",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            11,
            55
          ],
          "to": [
            0.8,
            55
          ],
          "actor": "L. Messi",
          "desc": "Messi nhịp giả khiến Casillas khựng lại rồi sút gọn vào góc gần hoàn tất cú đúp! (2–5)",
          "dur": 520
        }
      ]
    },
    {
      "no": 8,
      "min": "83'",
      "scorer": "Gerard Piqué",
      "side": "away",
      "scoreH": 2,
      "scoreA": 6,
      "tlMin": "83'",
      "label": "Bàn 8 (83') · Piqué 2–6",
      "summary": "Trung vệ Gerard Piqué lao lên phản công, đón đường căng ngang của Eto'o rồi xoay người đánh lừa Casillas ấn định 6–2.",
      "steps": [
        {
          "type": "pass",
          "from": [
            13,
            76
          ],
          "to": [
            11,
            52
          ],
          "actor": "S. Eto'o → G. Piqué",
          "desc": "Eto'o căng ngang từ cánh phải cho Piqué dứt điểm nhịp đầu bị Casillas cản ra",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            10,
            50
          ],
          "to": [
            0.8,
            47
          ],
          "actor": "G. Piqué",
          "desc": "Piqué giật bóng xoay người đánh lừa cả Casillas lẫn Cannavaro sút tung lưới ấn định 6–2!",
          "dur": 540
        }
      ]
    }
  ],
  "cm-inter-bayern-2010": [
    {
      "no": 1,
      "min": "35'",
      "scorer": "Diego Milito",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "35'",
      "label": "Bàn 1 (35') · Milito 0–1",
      "summary": "Phối hợp 3 chạm kinh điển: Júlio César phát bóng 65m -> Milito đánh đầu nhả cho Sneijder -> Sneijder chọc khe -> Milito hạ Butt.",
      "steps": [
        {
          "type": "pass",
          "from": [
            89,
            50
          ],
          "to": [
            36,
            48
          ],
          "curve": [
            62,
            44
          ],
          "actor": "Júlio César → D. Milito",
          "desc": "Thủ môn Júlio César phát bóng dài 65m thẳng sang phần sân Bayern Munich",
          "dur": 780
        },
        {
          "type": "pass",
          "from": [
            36,
            48
          ],
          "to": [
            29,
            54
          ],
          "actor": "D. Milito → W. Sneijder",
          "desc": "Milito bật cao đánh đầu nhả bóng cho Sneijder rồi lập tức xoay người chạy xuyên trung vệ Bayern",
          "dur": 540
        },
        {
          "type": "pass",
          "from": [
            29,
            54
          ],
          "to": [
            15,
            48
          ],
          "actor": "W. Sneijder → D. Milito",
          "desc": "Sneijder chọc khe một chạm xé đôi Demichelis và Van Buyten",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            12,
            48
          ],
          "to": [
            0.8,
            46
          ],
          "actor": "D. Milito",
          "desc": "Milito nhấp giả khiến Hans-Jörg Butt đổ người rồi bấm bóng tinh tế tung nóc lưới! (0–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "70'",
      "scorer": "Diego Milito",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "70'",
      "label": "Bàn 2 (70') · Milito 0–2",
      "summary": "Eto'o mở bóng phản công cho Diego Milito một đấu một lắc hông đánh bại Van Buyten rồi cứa lòng góc xa.",
      "steps": [
        {
          "type": "pass",
          "from": [
            54,
            42
          ],
          "to": [
            32,
            34
          ],
          "actor": "S. Eto'o → D. Milito",
          "desc": "Samuel Eto'o chuyền mở phản công dọc nách trái cho Diego Milito đối mặt Van Buyten",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            32,
            34
          ],
          "to": [
            13,
            39
          ],
          "curve": [
            20,
            31
          ],
          "actor": "D. Milito",
          "desc": "Milito dẫn bóng vào vòng cấm, lắc hông giả ngoặt trong rồi bẻ ra ngoài khiến Van Buyten lỡ đà hoàn toàn",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            13,
            39
          ],
          "to": [
            0.8,
            54.8
          ],
          "actor": "D. Milito",
          "desc": "Milito mở lòng chân phải cứa bóng hoàn hảo vào góc xa hoàn tất Cú ăn Ba cho Inter Milan! (0–2)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-barca-manutd-2011": [
    {
      "no": 1,
      "min": "27'",
      "scorer": "Pedro",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "27'",
      "label": "Bàn 1 (27') · Pedro 1–0",
      "summary": "Iniesta tỉa bóng cho Xavi dẫn hút Vidić vào trung lộ rồi vẩy má ngoài chân phải cho Pedro đặt lòng góc gần.",
      "steps": [
        {
          "type": "pass",
          "from": [
            56,
            56
          ],
          "to": [
            70,
            46
          ],
          "actor": "A. Iniesta → Xavi",
          "desc": "Iniesta kéo bóng qua giữa sân rồi mở cho nhạc trưởng Xavi",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            74,
            44
          ],
          "to": [
            86,
            30
          ],
          "curve": [
            81,
            35
          ],
          "actor": "Xavi → Pedro",
          "desc": "Xavi nhìn về Messi đánh lừa Vidić rồi vẩy má ngoài đưa bóng sang phải cho Pedro trống trải",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            87,
            31
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "Pedro",
          "desc": "Pedro đặt lòng một chạm vào góc gần khiến Van der Sar lỡ trớn đổ người! (1–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "34'",
      "scorer": "Wayne Rooney",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "34'",
      "label": "Bàn 2 (34') · Rooney 1–1",
      "summary": "Wayne Rooney đi bóng cắt vào trung lộ, bật tường một-hai mượt mà với Ryan Giggs rồi cứa lòng gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            34,
            66
          ],
          "to": [
            22,
            54
          ],
          "actor": "W. Rooney",
          "desc": "Rooney phối hợp với Carrick rồi đâm thẳng vào trung lộ Barca",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            22,
            54
          ],
          "to": [
            14,
            62
          ],
          "actor": "W. Rooney → R. Giggs",
          "desc": "Rooney tỉa bóng sang phải vòng cấm cho Ryan Giggs",
          "dur": 500
        },
        {
          "type": "pass",
          "from": [
            14,
            62
          ],
          "to": [
            13,
            49
          ],
          "actor": "R. Giggs → W. Rooney",
          "desc": "Ryan Giggs nhả lại một chạm vừa tầm băng vào của Rooney",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            13,
            49
          ],
          "to": [
            0.8,
            44.2
          ],
          "actor": "W. Rooney",
          "desc": "Wayne Rooney cứa lòng chân phải tung góc cao khung thành Víctor Valdés! (1–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "54'",
      "scorer": "Lionel Messi",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "54'",
      "label": "Bàn 3 (54') · Messi 2–1",
      "summary": "Iniesta chuyền ngang trung lộ cho Messi bứt hai nhịp rồi tung cú sút sệt chân trái từ 22m hạ gục Van der Sar.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            62
          ],
          "to": [
            75,
            51
          ],
          "actor": "A. Iniesta → L. Messi",
          "desc": "Iniesta tỉa bóng vào khoảng trống trước mặt hàng thủ Man Utd cho Messi",
          "dur": 580
        },
        {
          "type": "dribble",
          "from": [
            75,
            51
          ],
          "to": [
            79,
            49
          ],
          "actor": "L. Messi",
          "desc": "Messi đẩy bóng một nhịp cực nhanh lấy đà trước khi Evra kịp lao ra chắn",
          "dur": 460
        },
        {
          "type": "shot",
          "from": [
            79,
            49
          ],
          "to": [
            99.2,
            51.5
          ],
          "actor": "L. Messi",
          "desc": "Messi quăng chân trái sút căng như kẻ chỉ đập đất găm vào lưới Van der Sar! (2–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "69'",
      "scorer": "David Villa",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "69'",
      "label": "Bàn 4 (69') · David Villa 3–1",
      "summary": "Messi đột phá cánh phải khiến hàng thủ MU xô lệch, Busquets nhả bóng ra tuyến hai cho David Villa cứa lòng góc chữ A.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            78,
            22
          ],
          "to": [
            90,
            32
          ],
          "curve": [
            86,
            20
          ],
          "actor": "L. Messi",
          "desc": "Messi vượt qua Nani bên biên phải xâm nhập vòng cấm kéo dãn hàng thủ MU",
          "dur": 680
        },
        {
          "type": "pass",
          "from": [
            86,
            44
          ],
          "to": [
            80,
            56
          ],
          "actor": "S. Busquets → D. Villa",
          "desc": "Busquets đoạt bóng nhả nhẹ ra rìa vòng cấm cho David Villa hoàn toàn trống trải",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            80,
            56
          ],
          "to": [
            99.2,
            43.8
          ],
          "curve": [
            90,
            48
          ],
          "actor": "D. Villa",
          "desc": "DAVID VILLA ĐẶT LÒNG CHÂN PHẢI VẼ ĐƯỜNG CONG HOÀN MỸ VÀO GÓC CHỮ A KHUNG THÀNH WEMBLEY! (3–1)",
          "dur": 580
        }
      ]
    }
  ],
  "cm-liverpool-newcastle-1996": [
    {
      "no": 1,
      "min": "2'",
      "scorer": "Robbie Fowler",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "2'",
      "label": "Bàn 1 (2') · Fowler 1–0",
      "summary": "Stan Collymore dạt biên trái treo bóng chuẩn xác để Robbie Fowler băng vào đánh đầu mở tỉ số ngay giây 110.",
      "steps": [
        {
          "type": "cross",
          "from": [
            80,
            84
          ],
          "to": [
            91,
            49
          ],
          "curve": [
            86,
            68
          ],
          "actor": "S. Collymore",
          "desc": "Collymore dạt cánh trái treo bóng xoáy vào trước khu 5m50 Newcastle",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            91,
            49
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "R. Fowler",
          "desc": "Robbie Fowler chọn điểm rơi đánh đầu tung lưới Pavel Srníček! (1–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "10'",
      "scorer": "Les Ferdinand",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "10'",
      "label": "Bàn 2 (10') · Ferdinand 1–1",
      "summary": "Asprilla khuấy đảo cánh phải căng vào cho Les Ferdinand tì đè xoay người dứt điểm cận thành gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            12,
            82
          ],
          "to": [
            11,
            54
          ],
          "actor": "F. Asprilla → L. Ferdinand",
          "desc": "Asprilla giữ bóng sát biên phải rồi chuyền ngang vào vòng cấm",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            11,
            54
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "L. Ferdinand",
          "desc": "Les Ferdinand che bóng xoay người sút căng hạ gục David James! (1–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "14'",
      "scorer": "David Ginola",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "14'",
      "label": "Bàn 3 (14') · Ginola 1–2",
      "summary": "Les Ferdinand chọc khe phản công dọc hành lang trái cho David Ginola bứt tốc dứt điểm đưa Newcastle dẫn 2–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            44,
            40
          ],
          "to": [
            16,
            30
          ],
          "actor": "L. Ferdinand → D. Ginola",
          "desc": "Ferdinand xoay người tỉa bóng phản công sắc lẹm sang cánh trái cho Ginola",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            14,
            32
          ],
          "to": [
            0.8,
            53.5
          ],
          "actor": "D. Ginola",
          "desc": "David Ginola băng xuống sút chéo góc lạnh lùng hạ David James! (1–2)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "55'",
      "scorer": "Robbie Fowler",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "55'",
      "label": "Bàn 4 (55') · Fowler 2–2",
      "summary": "Steve McManaman đi bóng lắt léo từ cánh phải vào trung lộ mở bóng cho Robbie Fowler sút tung nóc lưới gỡ 2–2.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            64,
            24
          ],
          "to": [
            84,
            45
          ],
          "actor": "S. McManaman",
          "desc": "McManaman dốc bóng xuyên qua hai tiền vệ Newcastle tiến sát vòng cấm",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            87,
            54
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "R. Fowler",
          "desc": "Bóng bật sang trái cho Robbie Fowler vung chân trái nã đại bác gỡ hòa 2–2!",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "57'",
      "scorer": "Faustino Asprilla",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "57'",
      "label": "Bàn 5 (57') · Asprilla 2–3",
      "summary": "Beresford chọc khe xuyên tuyến từ cánh trái để Faustino Asprilla thoát xuống vẩy má ngoài đưa Newcastle dẫn 3–2.",
      "steps": [
        {
          "type": "pass",
          "from": [
            40,
            22
          ],
          "to": [
            15,
            44
          ],
          "actor": "J. Beresford → F. Asprilla",
          "desc": "John Beresford chọc khe xuyên khe trung vệ Liverpool cho Asprilla thoát xuống",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            14,
            45
          ],
          "to": [
            0.8,
            54.5
          ],
          "actor": "F. Asprilla",
          "desc": "Tiền đạo Colombia Asprilla tỉa bóng má ngoài chân phải điệu nghệ vào góc xa! (2–3)",
          "dur": 520
        }
      ]
    },
    {
      "no": 6,
      "min": "68'",
      "scorer": "Stan Collymore",
      "side": "home",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "68'",
      "label": "Bàn 6 (68') · Collymore 3–3",
      "summary": "Jason McAteer căng ngang xoáy từ cánh phải cắt ngang khu 5m50 cho Stan Collymore ập vào cột xa đệm bóng gỡ 3–3.",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            16
          ],
          "to": [
            93,
            56
          ],
          "curve": [
            89,
            36
          ],
          "actor": "J. McAteer",
          "desc": "McAteer căng ngang tầm thấp cực hiểm cắt qua mặt toàn bộ hàng thủ Newcastle",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            93,
            56
          ],
          "to": [
            99.2,
            53
          ],
          "actor": "S. Collymore",
          "desc": "Stan Collymore lao vào trượt cỏ đệm bóng cận thành san bằng tỉ số 3–3!",
          "dur": 480
        }
      ]
    },
    {
      "no": 7,
      "min": "90+2'",
      "scorer": "Stan Collymore",
      "side": "home",
      "scoreH": 4,
      "scoreA": 3,
      "tlMin": "90+2'",
      "label": "Bàn 7 (90+2') · Collymore 4–3",
      "summary": "John Barnes đập nhả một chạm với Ian Rush rồi tỉa sang trái cho Stan Collymore nã đại bác phút 92 hạ gục Newcastle!",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            48
          ],
          "to": [
            82,
            44
          ],
          "actor": "J. Barnes ↔ I. Rush",
          "desc": "Hai lão tướng John Barnes và Ian Rush bật tường một-hai điềm tĩnh ngay trước vòng cấm",
          "dur": 620
        },
        {
          "type": "pass",
          "from": [
            81,
            48
          ],
          "to": [
            88,
            63
          ],
          "actor": "J. Barnes → S. Collymore",
          "desc": "John Barnes xỉa bóng sang nách trái vòng cấm cho Stan Collymore băng lên",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            88,
            63
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "S. Collymore",
          "desc": "COLLYMORE SÚT CHÁY LƯỚI GÓC GẦN PHÚT 90+2! KEVIN KEEGAN ĐỔ GỤC LÊN BẢNG QUẢNG CÁO ANFIELD! (4–3)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-superclasico-2018": [
    {
      "no": 1,
      "min": "44'",
      "scorer": "Darío Benedetto",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "44'",
      "label": "Bàn 1 (44') · Benedetto 0–1",
      "summary": "Nahitan Nández tung đường chọc khe phản công 40m xuyên đôi hàng thủ River cho Benedetto thoát xuống mở tỉ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            54
          ],
          "to": [
            20,
            48
          ],
          "actor": "N. Nández → D. Benedetto",
          "desc": "Từ pha phản công sau quả phạt góc của River, Nández chọc khe 40m xé toang trung lộ",
          "dur": 760
        },
        {
          "type": "dribble",
          "from": [
            20,
            48
          ],
          "to": [
            13,
            49
          ],
          "actor": "D. Benedetto",
          "desc": "Benedetto ngoặt bóng một nhịp loại bỏ hoàn toàn trung vệ Maidana",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            13,
            49
          ],
          "to": [
            0.8,
            45.5
          ],
          "actor": "D. Benedetto",
          "desc": "Benedetto đặt lòng chân phải gọn gàng qua tay Franco Armani mở tỉ số cho Boca! (0–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "68'",
      "scorer": "Lucas Pratto",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "68'",
      "label": "Bàn 2 (68') · Pratto 1–1",
      "summary": "Nacho Fernández bật tường tam giác với Exequiel Palacios xâm nhập vòng cấm rồi trả ngược cho Lucas Pratto đệm bóng gỡ 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            38
          ],
          "to": [
            83,
            44
          ],
          "actor": "I. Fernández ↔ E. Palacios",
          "desc": "Nacho Fernández đập nhả một chạm tốc độ cao với Palacios đâm thẳng vào vòng cấm Boca",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            89,
            36
          ],
          "to": [
            88,
            50
          ],
          "actor": "I. Fernández → L. Pratto",
          "desc": "Nacho Fernández căng ngang trả ngược loại bỏ thủ môn Andrada",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            88,
            50
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "L. Pratto",
          "desc": "Lucas Pratto ập vào dứt điểm một chạm tung lưới gỡ hòa 1–1 (chung cuộc 3–3)!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "109'",
      "scorer": "Juan Fernando Quintero",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "109'",
      "label": "Bàn 3 (109') · Quintero 2–1",
      "summary": "Camilo Mayada chuyền ngang ngoài vòng cấm, Juanfer Quintero khống chế một nhịp rồi nã đại bác chân trái dội xà ngang vào lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            83,
            20
          ],
          "to": [
            80,
            42
          ],
          "actor": "C. Mayada → J. F. Quintero",
          "desc": "Camilo Mayada nhả bóng từ cánh phải vào trước vạch 16m50 cho Juanfer Quintero",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            80,
            44
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "J. F. Quintero",
          "desc": "SIÊU PHẨM THẾ KỶ! Quintero vung chân trái nã đại bác găm bóng dội mép dưới xà ngang tung lưới Boca! (2–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 4,
      "min": "120+2'",
      "scorer": "Pity Martínez",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "120+2'",
      "label": "Bàn 4 (120+2') · Pity Martínez 3–1",
      "summary": "Thủ môn Boca bỏ khung thành lên phạt góc; Quintero đánh gót cho Pity Martínez băng 60m ghi bàn vào lưới trống.",
      "steps": [
        {
          "type": "pass",
          "from": [
            32,
            54
          ],
          "to": [
            52,
            52
          ],
          "actor": "J. F. Quintero → Pity Martínez",
          "desc": "Sau quả phạt góc có cả thủ môn Andrada, Quintero đánh gót mở toang khoảng trống mênh mông",
          "dur": 620
        },
        {
          "type": "dribble",
          "from": [
            52,
            52
          ],
          "to": [
            88,
            50
          ],
          "actor": "Pity Martínez",
          "desc": "Pity Martínez một mình bứt tốc băng qua nửa sân hướng về khung thành bỏ trống",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            88,
            50
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "Pity Martínez",
          "desc": "Pity Martínez đệm bóng vào lưới trống ấn định ngôi vương Copa Libertadores lịch sử tại Bernabéu! (3–1)",
          "dur": 460
        }
      ]
    }
  ],
  "cm-wc1986-bra-fra": [
    {
      "no": 1,
      "min": "17'",
      "scorer": "Careca",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "17'",
      "label": "Bàn 1 (17') · Careca 1–0",
      "summary": "Júnior và Müller bật tường tam giác một chạm trước vòng cấm rồi tỉa bóng cho Careca sút căng mở tỉ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            56
          ],
          "to": [
            78,
            44
          ],
          "actor": "Júnior ↔ Müller",
          "desc": "Júnior đập nhả một chạm tốc độ cao với Müller ngay trước trung lộ hàng thủ Pháp",
          "dur": 620
        },
        {
          "type": "pass",
          "from": [
            79,
            46
          ],
          "to": [
            86,
            54
          ],
          "actor": "Júnior → Careca",
          "desc": "Júnior vẩy bóng một chạm xé toang khe trung vệ Battiston – Bossis cho Careca",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            86,
            54
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "Careca",
          "desc": "Careca vung chân phải sút căng một chạm hạ gục thủ thành Joël Bats! (1–0)",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "40'",
      "scorer": "Michel Platini",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "40'",
      "label": "Bàn 2 (40') · Platini 1–1",
      "summary": "Giresse mở biên phải cho Rocheteau căng ngang cắt mặt khung thành; Platini ập vào cột hai đệm bóng gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            36,
            36
          ],
          "to": [
            18,
            82
          ],
          "actor": "A. Giresse → D. Rocheteau",
          "desc": "Alain Giresse tỉa bóng tinh tế ra hành lang phải cho Dominique Rocheteau bứt tốc",
          "dur": 660
        },
        {
          "type": "cross",
          "from": [
            14,
            82
          ],
          "to": [
            7,
            42
          ],
          "curve": [
            10,
            62
          ],
          "actor": "D. Rocheteau",
          "desc": "Rocheteau căng ngang tầm thấp cắt qua pha băng ra va chạm giữa thủ môn Carlos và Stopyra",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            7,
            42
          ],
          "to": [
            0.8,
            46
          ],
          "actor": "M. Platini (C)",
          "desc": "Michel Platini ập vào cột hai đệm bóng gọn gàng gỡ hòa 1–1 đúng ngày sinh nhật tuổi 31!",
          "dur": 460
        }
      ]
    }
  ],
  "cm-wc1994-final": [],
  "cm-wc2006-ger-ita": [
    {
      "no": 1,
      "min": "119'",
      "scorer": "Fabio Grosso",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "119'",
      "label": "Bàn 1 (119') · Grosso 0–1",
      "summary": "Từ bóng hai sau quả phạt góc của Del Piero, Andrea Pirlo rê ngang rồi chọc khe không nhìn cho Fabio Grosso cứa lòng chân trái mở tỉ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            18,
            46
          ],
          "curve": [
            10,
            22
          ],
          "actor": "A. Del Piero (Phạt góc)",
          "desc": "Del Piero treo phạt góc vào vòng cấm và hàng thủ Đức đánh đầu phá bóng ra trước vạch 16m50",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            23,
            46
          ],
          "to": [
            21,
            58
          ],
          "actor": "A. Pirlo",
          "desc": "Andrea Pirlo đón bóng hai, bình tĩnh rê ngang sang phải hút 3 bóng áo trắng lao ra chắn sút",
          "dur": 620
        },
        {
          "type": "pass",
          "from": [
            21,
            58
          ],
          "to": [
            13,
            64
          ],
          "actor": "A. Pirlo → F. Grosso",
          "desc": "ĐƯỜNG CHUYỀN KHÔNG NHÌN! Pirlo bất ngờ xỉa bóng xuyên khe hẹp vào góc phải vòng cấm cho Grosso",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            13,
            64
          ],
          "to": [
            0.8,
            44.5
          ],
          "curve": [
            6,
            56
          ],
          "actor": "F. Grosso",
          "desc": "FABIO GROSSO CỨA LÒNG CHÂN TRÁI MỘT CHẠM XOÁY VÀO GÓC XA HẠ LEHMANN PHÚT 119! (0–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "120+1'",
      "scorer": "Alessandro Del Piero",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "120+1'",
      "label": "Bàn 2 (120+1') · Del Piero 0–2",
      "summary": "Cannavaro cắt bóng phát động phản công -> Totti phất 35m -> Gilardino nhả bóng tinh tế -> Del Piero băng lên bấm bóng góc cao!",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            52
          ],
          "to": [
            64,
            46
          ],
          "actor": "F. Cannavaro → F. Totti",
          "desc": "Thủ quân Fabio Cannavaro xoạc cắt bóng dũng mãnh trước vòng cấm nhà rồi đẩy nhanh lên cho Totti",
          "dur": 560
        },
        {
          "type": "pass",
          "from": [
            64,
            46
          ],
          "to": [
            26,
            58
          ],
          "actor": "F. Totti → A. Gilardino",
          "desc": "Francesco Totti phất bóng một chạm 35m sang phần sân Đức cho Alberto Gilardino",
          "dur": 680
        },
        {
          "type": "dribble",
          "from": [
            26,
            58
          ],
          "to": [
            17,
            54
          ],
          "actor": "A. Gilardino",
          "desc": "Gilardino dẫn bóng vào vòng cấm chờ nhịp băng lên như tên bắn của Alessandro Del Piero bên trái",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            17,
            54
          ],
          "to": [
            13,
            44
          ],
          "actor": "A. Gilardino → A. Del Piero",
          "desc": "Gilardino xỉa gót trả bóng tinh tế loại bỏ hoàn toàn Metzelder",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            13,
            44
          ],
          "to": [
            0.8,
            45.2
          ],
          "actor": "A. Del Piero",
          "desc": "DEL PIERO ĐẶT LÒNG LÊN GÓC CAO! ANDIAMO A BERLINO! ĐT Ý TIẾN VÀO CHUNG KẾT! (0–2)",
          "dur": 500
        }
      ]
    }
  ],
  "cm-wc2010-uru-gha": [
    {
      "no": 1,
      "min": "45+2'",
      "scorer": "Sulley Muntari",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "45+2'",
      "label": "Bàn 1 (45+2') · Muntari 0–1",
      "summary": "Asamoah Gyan nhả bóng tuyến hai để Sulley Muntari nã đại bác 35m đưa trái bóng Jabulani liệng vào lưới Muslera.",
      "steps": [
        {
          "type": "pass",
          "from": [
            36,
            40
          ],
          "to": [
            33,
            52
          ],
          "actor": "A. Gyan → S. Muntari",
          "desc": "Asamoah Gyan nhả bóng ra khoảng trống trung lộ cách khung thành Uruguay 35m",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            31,
            52
          ],
          "to": [
            0.8,
            54.5
          ],
          "curve": [
            15,
            48
          ],
          "actor": "S. Muntari",
          "desc": "Sulley Muntari nã đại bác chân trái từ 35m khiến bóng Jabulani đổi quỹ đạo hạ Muslera! (0–1)",
          "dur": 620
        }
      ]
    },
    {
      "no": 2,
      "min": "55'",
      "scorer": "Diego Forlán",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "55'",
      "label": "Bàn 2 (55') · Forlán 1–1",
      "summary": "Từ quả đá phạt chếch bên cánh trái, Diego Forlán sút xoáy đưa bóng Jabulani chúc xuống góc cao qua đầu thủ môn Kingson.",
      "steps": [
        {
          "type": "shot",
          "from": [
            79,
            80
          ],
          "to": [
            99.2,
            46.2
          ],
          "curve": [
            90,
            62
          ],
          "actor": "D. Forlán (Đá phạt)",
          "desc": "SIÊU PHẨM JABULANI! Diego Forlán đá phạt từ biên trái đưa bóng vọt qua hàng rào rồi cắm xuống góc cao! (1–1)",
          "dur": 660
        }
      ]
    }
  ],
  "cm-wc2014-esp-ned": [
    {
      "no": 1,
      "min": "27'",
      "scorer": "Xabi Alonso (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "27'",
      "label": "Bàn 1 (27') · Xabi Alonso 1–0",
      "summary": "Xavi chọc khe cho Diego Costa ngoặt bóng kiếm phạt đền; Xabi Alonso dứt điểm chuẩn xác mở tỉ số cho Tây Ban Nha.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            48
          ],
          "to": [
            84,
            55
          ],
          "actor": "Xavi → D. Costa",
          "desc": "Xavi chọc khe xuyên tuyến cho Diego Costa xâm nhập vòng cấm và bị De Vrij cản ngã — Phạt đền!",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            54.8
          ],
          "actor": "X. Alonso (11m)",
          "desc": "Xabi Alonso sút chìm cực căng vào góc phải đánh bại Cillessen dù thủ môn Hà Lan đoán đúng hướng! (1–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "44'",
      "scorer": "Robin van Persie",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "44'",
      "label": "Bàn 2 (44') · Van Persie 1–1",
      "summary": "Daley Blind phất bóng chéo sân 48m từ biên trái; Robin van Persie bay người đánh đầu lốp bóng từ cự ly 16m qua đầu Casillas!",
      "steps": [
        {
          "type": "cross",
          "from": [
            54,
            10
          ],
          "to": [
            16,
            48
          ],
          "curve": [
            34,
            24
          ],
          "actor": "D. Blind",
          "desc": "Daley Blind tung đường chuyền chéo sân 48m từ sát biên trái qua đầu cặp Piqué – Ramos",
          "dur": 820
        },
        {
          "type": "shot",
          "from": [
            16,
            48
          ],
          "to": [
            0.8,
            47.5
          ],
          "curve": [
            8,
            45
          ],
          "actor": "R. van Persie (C)",
          "desc": "NGƯỜI HÀ LAN BAY! Van Persie phóng người trên không đánh đầu lốp bóng qua tầm với của Casillas! (1–1)",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "53'",
      "scorer": "Arjen Robben",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "53'",
      "label": "Bàn 3 (53') · Robben 1–2",
      "summary": "Daley Blind tiếp tục phất dài 45m cho Arjen Robben đỡ bóng một chạm trên không, ngoặt qua Piqué rồi sút tung lưới Casillas.",
      "steps": [
        {
          "type": "cross",
          "from": [
            52,
            14
          ],
          "to": [
            17,
            50
          ],
          "curve": [
            34,
            30
          ],
          "actor": "D. Blind",
          "desc": "Daley Blind phất đường bóng dài thứ hai liên tiếp vào trung lộ vòng cấm Tây Ban Nha",
          "dur": 760
        },
        {
          "type": "dribble",
          "from": [
            17,
            50
          ],
          "to": [
            12,
            46
          ],
          "actor": "A. Robben",
          "desc": "Arjen Robben đỡ bóng trên không mượt mà rồi ngoặt chân trái loại bỏ Gerard Piqué",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            12,
            46
          ],
          "to": [
            0.8,
            51.5
          ],
          "actor": "A. Robben",
          "desc": "Robben sút chân trái lạnh lùng chạm nhẹ Ramos bay vào lưới đưa Hà Lan dẫn ngược 2–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "64'",
      "scorer": "Stefan de Vrij",
      "side": "away",
      "scoreH": 1,
      "scoreA": 3,
      "tlMin": "64'",
      "label": "Bàn 4 (64') · De Vrij 1–3",
      "summary": "Wesley Sneijder treo quả đá phạt xoáy sâu từ cánh trái về cột xa cho trung vệ Stefan de Vrij đánh đầu cận thành.",
      "steps": [
        {
          "type": "cross",
          "from": [
            24,
            14
          ],
          "to": [
            5,
            57
          ],
          "curve": [
            12,
            36
          ],
          "actor": "W. Sneijder (Đá phạt)",
          "desc": "Wesley Sneijder treo bóng đá phạt cực xoáy qua đầu Casillas về phía cột hai",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            5,
            57
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "S. de Vrij",
          "desc": "Trung vệ Stefan de Vrij ập vào cột xa đánh đầu cận thành nâng tỉ số lên 3–1!",
          "dur": 460
        }
      ]
    },
    {
      "no": 5,
      "min": "72'",
      "scorer": "Robin van Persie",
      "side": "away",
      "scoreH": 1,
      "scoreA": 4,
      "tlMin": "72'",
      "label": "Bàn 5 (72') · Van Persie 1–4",
      "summary": "Sergio Ramos chuyền về, Iker Casillas khống chế bóng dài và bị Robin van Persie ập vào đoạt bóng dứt điểm lưới trống.",
      "steps": [
        {
          "type": "pass",
          "from": [
            18,
            64
          ],
          "to": [
            9,
            50
          ],
          "actor": "S. Ramos → I. Casillas (Lỗi)",
          "desc": "Ramos chuyền về cho Iker Casillas nhưng thủ quân Tây Ban Nha đỡ bước một bật quá xa chân",
          "dur": 580
        },
        {
          "type": "dribble",
          "from": [
            11,
            49
          ],
          "to": [
            7,
            45
          ],
          "actor": "R. van Persie (C)",
          "desc": "Van Persie lao vào cướp bóng ngay trong chân Casillas",
          "dur": 440
        },
        {
          "type": "shot",
          "from": [
            7,
            45
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "R. van Persie (C)",
          "desc": "Van Persie dứt điểm gọn gàng vào lưới trống nâng tỉ số lên 4–1!",
          "dur": 440
        }
      ]
    },
    {
      "no": 6,
      "min": "80'",
      "scorer": "Arjen Robben",
      "side": "away",
      "scoreH": 1,
      "scoreA": 5,
      "tlMin": "80'",
      "label": "Bàn 6 (80') · Robben 1–5",
      "summary": "Sneijder phất phản công cho Arjen Robben bứt tốc 37 km/h vượt mặt Ramos, rê bóng qua Casillas hai nhịp rồi sút tung nóc lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            66,
            36
          ],
          "to": [
            32,
            54
          ],
          "actor": "W. Sneijder → A. Robben",
          "desc": "Wesley Sneijder mở bóng phản công từ sân nhà cho Arjen Robben mở tốc độ 37 km/h",
          "dur": 680
        },
        {
          "type": "dribble",
          "from": [
            32,
            54
          ],
          "to": [
            11,
            48
          ],
          "curve": [
            20,
            56
          ],
          "actor": "A. Robben",
          "desc": "Robben bứt tốc vượt mặt Sergio Ramos rồi ngoặt bóng hai nhịp khiến Casillas bò nhoài trên cỏ",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            11,
            48
          ],
          "to": [
            0.8,
            49.5
          ],
          "actor": "A. Robben",
          "desc": "ROBBEN NÃ ĐẠI BÁC CHÂN TRÁI LÊN NÓC LƯỚI ẤN ĐỊNH ĐẠI THẮNG LỊCH SỬ 5–1!",
          "dur": 480
        }
      ]
    }
  ],
  "cm-euro2004-ned-cze": [
    {
      "no": 1,
      "min": "4'",
      "scorer": "Wilfred Bouma",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "4'",
      "label": "Bàn 1 (4') · Bouma 1–0",
      "summary": "Arjen Robben treo bóng đá phạt xoáy vào cột xa cho trung vệ Wilfred Bouma thoát xuống đánh đầu cận thành.",
      "steps": [
        {
          "type": "cross",
          "from": [
            76,
            18
          ],
          "to": [
            94,
            57
          ],
          "curve": [
            88,
            38
          ],
          "actor": "A. Robben",
          "desc": "Arjen Robben bấm bóng xoáy về cột hai loại bỏ hàng phòng ngự CH Séc",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            94,
            57
          ],
          "to": [
            99.2,
            53
          ],
          "actor": "W. Bouma",
          "desc": "Trung vệ Wilfred Bouma băng vào đánh đầu cận thành hạ Petr Čech mở tỉ số 1–0!",
          "dur": 460
        }
      ]
    },
    {
      "no": 2,
      "min": "19'",
      "scorer": "Ruud van Nistelrooy",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "19'",
      "label": "Bàn 2 (19') · Van Nistelrooy 2–0",
      "summary": "Edgar Davids chọc khe cho Arjen Robben thoát xuống bên cánh trái căng ngang dọn cỗ để Van Nistelrooy đệm bóng cận thành.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            72
          ],
          "to": [
            88,
            70
          ],
          "actor": "E. Davids → A. Robben",
          "desc": "Edgar Davids chọc khe sắc lẹm dọc nách trái vòng cấm cho Robben phá bẫy việt vị",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            91,
            66
          ],
          "to": [
            93,
            50
          ],
          "actor": "A. Robben → R. van Nistelrooy",
          "desc": "Robben căng ngang một chạm loại bỏ hoàn toàn thủ môn Petr Čech",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            93,
            50
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "R. van Nistelrooy",
          "desc": "Ruud van Nistelrooy dễ dàng đệm bóng vào lưới trống nâng tỉ số lên 2–0!",
          "dur": 440
        }
      ]
    },
    {
      "no": 3,
      "min": "23'",
      "scorer": "Jan Koller",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "23'",
      "label": "Bàn 3 (23') · Koller 2–1",
      "summary": "Milan Baroš cướp bóng giữa sân dốc thẳng vào vòng cấm Hà Lan rồi căng ngang cho Jan Koller dứt điểm cận thành.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            44,
            58
          ],
          "to": [
            12,
            62
          ],
          "actor": "M. Baroš",
          "desc": "Milan Baroš cắt đường chuyền ngang của Cocu rồi dốc bóng dũng mãnh vượt qua Jaap Stam",
          "dur": 740
        },
        {
          "type": "pass",
          "from": [
            11,
            60
          ],
          "to": [
            9,
            48
          ],
          "actor": "M. Baroš → J. Koller",
          "desc": "Baroš căng ngang qua người Van der Sar vào trung tâm khu 5m50",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            9,
            48
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "J. Koller",
          "desc": "Jan Koller khống chế một nhịp rồi sút cận thành rút ngắn tỉ số 1–2 cho CH Séc!",
          "dur": 460
        }
      ]
    },
    {
      "no": 4,
      "min": "71'",
      "scorer": "Milan Baroš",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "71'",
      "label": "Bàn 4 (71') · Baroš 2–2",
      "summary": "Pavel Nedvěd treo bóng từ cánh trái cho Jan Koller hãm ngực nhả lại để Milan Baroš bắt vô-lê sấm sét gỡ hòa 2–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            26,
            18
          ],
          "to": [
            14,
            52
          ],
          "curve": [
            18,
            34
          ],
          "actor": "P. Nedvěd (C)",
          "desc": "Thủ quân Pavel Nedvěd treo bóng chuẩn xác từ biên trái vào vòng cấm Hà Lan",
          "dur": 660
        },
        {
          "type": "pass",
          "from": [
            14,
            52
          ],
          "to": [
            17,
            45
          ],
          "actor": "J. Koller → M. Baroš",
          "desc": "Jan Koller dùng ngực hãm bóng làm tường mềm mại ngay trước mặt Jaap Stam",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            17,
            45
          ],
          "to": [
            0.8,
            45.2
          ],
          "actor": "M. Baroš",
          "desc": "TUYỆT PHẨM! Milan Baroš ngả người bắt vô-lê nửa nảy găm thẳng vào góc chữ A gỡ hòa 2–2!",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "88'",
      "scorer": "Vladimír Šmicer",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "88'",
      "label": "Bàn 5 (88') · Šmicer 2–3",
      "summary": "Van der Sar đẩy cú sút xa của Marek Heinz; Karel Poborský băng xuống vị tha hất bóng ngang qua thủ môn cho Šmicer đệm lưới trống!",
      "steps": [
        {
          "type": "shot",
          "from": [
            24,
            48
          ],
          "to": [
            8,
            56
          ],
          "actor": "M. Heinz → Van der Sar đẩy ra",
          "desc": "Marek Heinz sút xa uy lực buộc Van der Sar đổ người đẩy bóng sang cánh phải vòng cấm",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            9,
            60
          ],
          "to": [
            8,
            47
          ],
          "curve": [
            7,
            54
          ],
          "actor": "K. Poborský → V. Šmicer",
          "desc": "Đối mặt Van der Sar, Karel Poborský không sút mà hất bóng bổng qua đầu thủ môn đầy vị tha",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            8,
            47
          ],
          "to": [
            0.8,
            49.5
          ],
          "actor": "V. Šmicer",
          "desc": "VLADIMÍR ŠMICER ĐỆM BÓNG VÀO LƯỚI TRỐNG HOÀN TẤT MÀN NGƯỢC DÒNG KINH ĐIỂN 3–2!",
          "dur": 460
        }
      ]
    }
  ],
  "cm-euro2008-tur-cze": [
    {
      "no": 1,
      "min": "34'",
      "scorer": "Jan Koller",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "34'",
      "label": "Bàn 1 (34') · Koller 0–1",
      "summary": "Zdeněk Grygera tạt bóng từ hành lang phải cho tiền đạo cao 2m02 Jan Koller bật cao đánh đầu dội mép dưới xà ngang vào lưới.",
      "steps": [
        {
          "type": "cross",
          "from": [
            24,
            84
          ],
          "to": [
            11,
            50
          ],
          "curve": [
            16,
            68
          ],
          "actor": "Z. Grygera",
          "desc": "Grygera treo bóng bổng từ cánh phải vào thẳng trung tâm vòng cấm Thổ Nhĩ Kỳ",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            11,
            50
          ],
          "to": [
            0.8,
            48.5
          ],
          "actor": "J. Koller",
          "desc": "Jan Koller bật cao đánh đầu dũng mãnh dội mép dưới xà ngang mở tỉ số cho CH Séc! (0–1)",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "62'",
      "scorer": "Jaroslav Plašil",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "62'",
      "label": "Bàn 2 (62') · Plašil 0–2",
      "summary": "Libor Sionko bứt tốc bên cánh phải căng ngang xoáy để Jaroslav Plašil nhoài người đệm bóng cận thành.",
      "steps": [
        {
          "type": "cross",
          "from": [
            16,
            84
          ],
          "to": [
            8,
            45
          ],
          "curve": [
            11,
            64
          ],
          "actor": "L. Sionko",
          "desc": "Libor Sionko tạt bóng tầm thấp cắt ngang khung thành dưới cơn mưa lớn",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            8,
            45
          ],
          "to": [
            0.8,
            46.5
          ],
          "actor": "J. Plašil",
          "desc": "Jaroslav Plašil nhoài người chạm mũi giày đưa bóng vào lưới nâng tỉ số lên 2–0!",
          "dur": 460
        }
      ]
    },
    {
      "no": 3,
      "min": "75'",
      "scorer": "Arda Turan",
      "side": "home",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "75'",
      "label": "Bàn 3 (75') · Arda Turan 1–2",
      "summary": "Hamit Altıntop dốc bóng bên cánh phải trả ngược vào vòng cấm cho Arda Turan sút chìm dội cột dọc vào lưới.",
      "steps": [
        {
          "type": "pass",
          "from": [
            84,
            18
          ],
          "to": [
            86,
            60
          ],
          "actor": "Hamit Altıntop → Arda Turan",
          "desc": "Hamit Altıntop thoát xuống cánh phải rồi căng ngang trả ngược sang bên trái vòng cấm",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            86,
            60
          ],
          "to": [
            99.2,
            55.2
          ],
          "actor": "Arda Turan",
          "desc": "Arda Turan sút chìm một chạm đập mép trong cột dọc vượt qua tay Petr Čech! (1–2)",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "87'",
      "scorer": "Nihat Kahveci",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "87'",
      "label": "Bàn 4 (87') · Nihat 2–2",
      "summary": "Quả tạt bổng dưới mưa của Hamit Altıntop khiến thủ môn Petr Čech bắt tuột bóng; thủ quân Nihat Kahveci ập vào gỡ hòa 2–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            74,
            18
          ],
          "to": [
            93,
            49
          ],
          "curve": [
            86,
            32
          ],
          "actor": "Hamit Altıntop → P. Čech lỗi",
          "desc": "Hamit Altıntop treo bóng xoáy vào khu 5m50 khiến Petr Čech bắt tuột tay dưới trời mưa",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            94,
            51
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "Nihat Kahveci (C)",
          "desc": "Thủ quân Nihat Kahveci chớp thời cơ đệm bóng vào lưới trống san bằng tỉ số 2–2!",
          "dur": 440
        }
      ]
    },
    {
      "no": 5,
      "min": "89'",
      "scorer": "Nihat Kahveci",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "89'",
      "label": "Bàn 5 (89') · Nihat 3–2",
      "summary": "Hamit Altıntop chọc khe xé toang bẫy việt vị cho Nihat Kahveci cứa lòng một chạm dội mép dưới xà ngang ấn định màn ngược dòng 3–2!",
      "steps": [
        {
          "type": "pass",
          "from": [
            66,
            36
          ],
          "to": [
            81,
            52
          ],
          "actor": "Hamit Altıntop → Nihat Kahveci",
          "desc": "Hamit Altıntop chọc khe hoàn hảo hoàn tất cú hat-trick kiến tạo cho Nihat phá bẫy việt vị",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            81,
            52
          ],
          "to": [
            99.2,
            45.2
          ],
          "curve": [
            91,
            47
          ],
          "actor": "Nihat Kahveci (C)",
          "desc": "SIÊU PHẨM ĐỂ ĐỜI! Nihat Kahveci cứa lòng một chạm dội mép dưới xà ngang tung lưới Petr Čech phút 89! (3–2)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-asian2019-jor-vn": [
    {
      "no": 1,
      "min": "39'",
      "scorer": "Baha' Abdel-Rahman",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "39'",
      "label": "Bàn 1 (39') · Abdel-Rahman 1–0",
      "summary": "Từ quả đá phạt gián tiếp sát rìa trái vòng cấm Việt Nam, Al-Rawashdeh chạm nhẹ để Baha' Abdel-Rahman cứa lòng vào góc cao xa.",
      "steps": [
        {
          "type": "pass",
          "from": [
            83,
            81
          ],
          "to": [
            82,
            79
          ],
          "actor": "Y. Al-Rawashdeh",
          "desc": "Al-Rawashdeh nhích nhẹ trái bóng đúng luật phạt gián tiếp ngay rìa trái vòng cấm Việt Nam",
          "dur": 420
        },
        {
          "type": "shot",
          "from": [
            82,
            79
          ],
          "to": [
            99.2,
            44.5
          ],
          "curve": [
            91,
            64
          ],
          "actor": "Baha' Abdel-Rahman",
          "desc": "Baha' Abdel-Rahman cứa lòng vòng cung găm bóng thẳng vào góc chữ A xa ngoài tầm với của Văn Lâm! (1–0)",
          "dur": 620
        }
      ]
    },
    {
      "no": 2,
      "min": "51'",
      "scorer": "Nguyễn Công Phượng",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "51'",
      "label": "Bàn 2 (51') · Công Phượng 1–1",
      "summary": "Duy Mạnh mở bóng biên phải cho Trọng Hoàng tạt một chạm tầm thấp cực căng để Nguyễn Công Phượng băng cắt vô-lê gỡ hòa 1–1!",
      "steps": [
        {
          "type": "pass",
          "from": [
            42,
            74
          ],
          "to": [
            22,
            86
          ],
          "actor": "Đ. Duy Mạnh → N. Trọng Hoàng",
          "desc": "Đỗ Duy Mạnh đẩy bóng dọc biên phải cho Nguyễn Trọng Hoàng băng lên trống trải",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            21,
            86
          ],
          "to": [
            11,
            51
          ],
          "curve": [
            15,
            70
          ],
          "actor": "N. Trọng Hoàng",
          "desc": "Trọng Hoàng căng ngang một chạm sắc lẹm vào khoảng trống sau lưng trung vệ Jordan",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            11,
            51
          ],
          "to": [
            0.8,
            49.5
          ],
          "actor": "N. Công Phượng",
          "desc": "CÔNG PHƯỢNG BĂNG CẮT BẮT VÔ-LÊ MỘT CHẠM TUNG NÓC LƯỚI AMER SHAFI GỠ HÒA 1–1!",
          "dur": 480
        }
      ]
    }
  ],
  "cm-asean2024-final2": [
    {
      "no": 1,
      "min": "8'",
      "scorer": "Phạm Tuấn Hải",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "8'",
      "label": "Bàn 1 (8') · Tuấn Hải 0–1",
      "summary": "Phạm Xuân Mạnh treo quả đá phạt từ giữa sân qua đầu cặp trung vệ Thái Lan cho Phạm Tuấn Hải tâng bóng một chạm qua Patiwat!",
      "steps": [
        {
          "type": "cross",
          "from": [
            54,
            66
          ],
          "to": [
            14,
            48
          ],
          "curve": [
            34,
            58
          ],
          "actor": "P. Xuân Mạnh (Đá phạt)",
          "desc": "Phạm Xuân Mạnh phất bóng phạt dài 40m rơi thẳng vào khe giữa Khemdee và Pansa",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            13,
            48
          ],
          "to": [
            0.8,
            50.5
          ],
          "curve": [
            7,
            49
          ],
          "actor": "P. Tuấn Hải",
          "desc": "PHẠM TUẤN HẢI LẺN XUỐNG CHẠM MŨI GIÀY TÂNG BÓNG QUA ĐẦU PATIWAT MỞ TỈ SỐ! (0–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "28'",
      "scorer": "Ben Davis",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "28'",
      "label": "Bàn 2 (28') · Ben Davis 1–1",
      "summary": "Ben Davis cắt bóng ngay trước vòng cấm Việt Nam sau pha trượt chân rồi đặt lòng một chạm từ 22m vào góc thấp.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            76,
            48
          ],
          "to": [
            79,
            46
          ],
          "actor": "Ben Davis",
          "desc": "Ben Davis đoạt bóng ngay trước trung lộ vòng cấm ĐT Việt Nam",
          "dur": 460
        },
        {
          "type": "shot",
          "from": [
            79,
            46
          ],
          "to": [
            99.2,
            55.2
          ],
          "curve": [
            90,
            52
          ],
          "actor": "Ben Davis",
          "desc": "Ben Davis cứa lòng chân phải hiểm hóc sát cột dọc gỡ hòa 1–1 cho Thái Lan!",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "64'",
      "scorer": "Supachok Sarachat",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "64'",
      "label": "Bàn 3 (64') · Supachok 2–1",
      "summary": "Từ pha ném biên không trả bóng fair-play, Ben Davis chuyền cho Supachok Sarachat cứa lòng từ 28m vào góc chữ A.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            76
          ],
          "to": [
            75,
            64
          ],
          "actor": "Ben Davis → Supachok",
          "desc": "Từ quả ném biên bên cánh trái, Ben Davis chuyền nhanh cho Supachok khi hàng thủ Việt Nam chờ trả bóng",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            75,
            64
          ],
          "to": [
            99.2,
            45.2
          ],
          "curve": [
            88,
            55
          ],
          "actor": "Supachok Sarachat",
          "desc": "Supachok cứa lòng từ 28m găm bóng vào góc cao nâng tỉ số 2–1 (tổng tỉ số 3–3)",
          "dur": 580
        }
      ]
    },
    {
      "no": 4,
      "min": "82'",
      "scorer": "Phạm Tuấn Hải / Pansa (OG)",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "82'",
      "label": "Bàn 4 (82') · Tuấn Hải / Pansa 2–2",
      "summary": "Nguyễn Quang Hải nhả bóng sang trái vòng cấm cho Phạm Tuấn Hải cứa lòng chạm ống đồng Pansa Hemviboon bay vào lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            24,
            50
          ],
          "to": [
            15,
            36
          ],
          "actor": "N. Quang Hải → P. Tuấn Hải",
          "desc": "Nguyễn Quang Hải cầm nhịp trước vòng cấm rồi tỉa bóng sang nách trái cho Tuấn Hải",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            14,
            36
          ],
          "to": [
            0.8,
            53.5
          ],
          "curve": [
            7,
            46
          ],
          "actor": "P. Tuấn Hải → Pansa (OG)",
          "desc": "TUẤN HẢI CỨA LÒNG CHẠM CHÂN PANSA HEMVIBOON ĐỔI HƯỚNG TUNG LƯỚI THÁI LAN! (2–2 · Tổng 3–4)",
          "dur": 560
        }
      ]
    },
    {
      "no": 5,
      "min": "90+20'",
      "scorer": "Nguyễn Hai Long",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "90+20'",
      "label": "Bàn 5 (90+20') · Hai Long 2–3",
      "summary": "Thủ môn Patiwat bỏ khung thành lên phạt góc; Nguyễn Hai Long nhận bóng ở vạch giữa sân cứa lòng từ 40m lăn thẳng vào lưới trống!",
      "steps": [
        {
          "type": "pass",
          "from": [
            82,
            48
          ],
          "to": [
            52,
            44
          ],
          "actor": "Hàng thủ Việt Nam phá bóng → N. Hai Long",
          "desc": "Việt Nam hóa giải quả phạt góc có cả thủ môn Patiwat, bóng bật lên vạch giữa sân cho Hai Long",
          "dur": 660
        },
        {
          "type": "dribble",
          "from": [
            52,
            44
          ],
          "to": [
            44,
            42
          ],
          "actor": "N. Hai Long",
          "desc": "Nguyễn Hai Long đẩy bóng qua vạch giữa sân quan sát khung thành Rajamangala hoàn toàn bỏ trống",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            44,
            42
          ],
          "to": [
            0.8,
            50
          ],
          "curve": [
            22,
            46
          ],
          "actor": "N. Hai Long",
          "desc": "PHÚT 90+20! TRÁI BÓNG TỪ TỪ LĂN 40 MÉT VÀO LƯỚI TRỐNG! ĐT VIỆT NAM ĐĂNG QUANG VÔ ĐỊCH ĐÔNG NAM Á! (2–3)",
          "dur": 920
        }
      ]
    }
  ],
  "cm-euro1984-fra-por": [
    {
      "no": 1,
      "min": "24'",
      "scorer": "Jean-François Domergue",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "24'",
      "label": "Bàn 1 (24') · Domergue 1–0",
      "summary": "Hậu vệ trái Jean-François Domergue bất ngờ tung cú sút phạt chân trái cực căng găm thẳng góc cao mở tỉ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            34
          ],
          "to": [
            77,
            36
          ],
          "actor": "M. Platini",
          "desc": "Platini chạy đà giả đánh lừa hàng rào Bồ Đào Nha rồi đẩy nhẹ cho Domergue",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            77,
            36
          ],
          "to": [
            99.2,
            44.5
          ],
          "curve": [
            89,
            39
          ],
          "actor": "J.-F. Domergue",
          "desc": "Domergue tung cú đá phạt chân trái như búa bổ găm vào góc cao khung thành Bento! (1–0)",
          "dur": 640
        }
      ]
    },
    {
      "no": 2,
      "min": "74'",
      "scorer": "Rui Jordão",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "74'",
      "label": "Bàn 2 (74') · Jordão 1–1",
      "summary": "Fernando Chalana đi bóng cánh trái rồi treo bóng chuẩn xác để Rui Jordão bật cao đánh đầu gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            26,
            16
          ],
          "to": [
            12,
            12
          ],
          "curve": [
            18,
            13
          ],
          "actor": "F. Chalana",
          "desc": "Chalana đảo chân vượt qua hậu vệ biên Pháp bên hành lang trái",
          "dur": 680
        },
        {
          "type": "cross",
          "from": [
            12,
            12
          ],
          "to": [
            10,
            52
          ],
          "curve": [
            9,
            32
          ],
          "actor": "F. Chalana",
          "desc": "Chalana tạt bóng xoáy vào cột xa cho Rui Jordão băng vào",
          "dur": 640
        },
        {
          "type": "header",
          "from": [
            10,
            52
          ],
          "to": [
            0.8,
            55.2
          ],
          "actor": "R. Jordão",
          "desc": "Rui Jordão bật cao đánh đầu hiểm hóc đánh bại Joël Bats! (1–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 3,
      "min": "98'",
      "scorer": "Rui Jordão",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "98'",
      "label": "Bàn 3 (98') · Jordão 1–2",
      "summary": "Lại là Chalana tạt bóng từ biên trái để Rui Jordão bắt vô-lê đập đất bay cầu vồng qua đầu Bats đưa Bồ Đào Nha dẫn 2–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            28,
            18
          ],
          "to": [
            13,
            14
          ],
          "actor": "F. Chalana",
          "desc": "Chalana tiếp tục làm khổ hành lang phải tuyển Pháp trong hiệp phụ",
          "dur": 660
        },
        {
          "type": "cross",
          "from": [
            13,
            14
          ],
          "to": [
            12,
            62
          ],
          "curve": [
            10,
            38
          ],
          "actor": "F. Chalana",
          "desc": "Quả tạt sâu ra cột xa cực kỳ chuẩn xác của Chalana",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            12,
            62
          ],
          "to": [
            0.8,
            46.2
          ],
          "curve": [
            6,
            54
          ],
          "actor": "R. Jordão",
          "desc": "Jordão bắt vô-lê đập đất đầy bất ngờ bay qua đầu Bats vào góc xa! (1–2)",
          "dur": 620
        }
      ]
    },
    {
      "no": 4,
      "min": "114'",
      "scorer": "Jean-François Domergue",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "114'",
      "label": "Bàn 4 (114') · Domergue 2–2",
      "summary": "Platini đột phá trung lộ làm rối loạn hàng thủ Bồ Đào Nha để Domergue băng vào sút bồi quyết đoán gỡ hòa 2–2.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            74,
            48
          ],
          "to": [
            88,
            50
          ],
          "actor": "M. Platini",
          "desc": "Platini dẫn bóng xuyên thẳng trung lộ khiến hàng thủ Bồ Đào Nha rối loạn",
          "dur": 680
        },
        {
          "type": "pass",
          "from": [
            88,
            50
          ],
          "to": [
            90,
            58
          ],
          "actor": "Y. Le Roux",
          "desc": "Bóng bật ra trong vòng cấm đúng tầm băng lên của Domergue",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            90,
            58
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "J.-F. Domergue",
          "desc": "Domergue tung cú sút bồi uy lực găm tung lưới Bento gỡ hòa 2–2!",
          "dur": 560
        }
      ]
    },
    {
      "no": 5,
      "min": "119'",
      "scorer": "Michel Platini",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "119'",
      "label": "Bàn 5 (119') · Platini 3–2",
      "summary": "Jean Tigana bứt tốc ngoạn mục dọc biên phải ở phút 119 rồi trả ngược để Michel Platini bình tĩnh sút tung nóc lưới ấn định 3–2.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            54,
            18
          ],
          "to": [
            91,
            20
          ],
          "curve": [
            74,
            14
          ],
          "actor": "J. Tigana",
          "desc": "Jean Tigana mở hết tốc lực vượt qua hai hậu vệ Bồ Đào Nha dọc biên phải ở phút 119!",
          "dur": 820
        },
        {
          "type": "pass",
          "from": [
            91,
            20
          ],
          "to": [
            91,
            47
          ],
          "actor": "J. Tigana",
          "desc": "Tigana trả ngược cực kỳ tỉnh táo vào trung lộ cho Michel Platini",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            91,
            47
          ],
          "to": [
            99.2,
            45.5
          ],
          "actor": "M. Platini",
          "desc": "Platini hãm bóng một nhịp rồi vung chân sút tung nóc lưới Bento ấn định chiến thắng 3–2!",
          "dur": 600
        }
      ]
    }
  ],
  "cm-euro1992-final": [
    {
      "no": 1,
      "min": "18'",
      "scorer": "John Jensen",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "18'",
      "label": "Bàn 1 (18') · John Jensen 1–0",
      "summary": "Flemming Povlsen cướp bóng bên cánh phải rồi nhả ngược để John Jensen tung cú đại bác cháy góc chữ A.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            74,
            18
          ],
          "to": [
            88,
            22
          ],
          "actor": "F. Povlsen",
          "desc": "Povlsen pressing đoạt bóng từ chân Brehme rồi bứt xuống sát biên phải",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            88,
            22
          ],
          "to": [
            82,
            42
          ],
          "actor": "F. Povlsen",
          "desc": "Povlsen căng ngược đúng tầm băng lên từ tuyến hai của John Jensen",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            82,
            42
          ],
          "to": [
            99.2,
            44.2
          ],
          "actor": "J. Jensen",
          "desc": "John Jensen nã đại bác chân phải không thể cản phá găm thẳng góc cao khung thành Illgner! (1–0)",
          "dur": 600
        }
      ]
    },
    {
      "no": 2,
      "min": "78'",
      "scorer": "Kim Vilfort",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "78'",
      "label": "Bàn 2 (78') · Kim Vilfort 2–0",
      "summary": "Kim Vilfort khống chế bóng loại bỏ hai hậu vệ Đức trước vòng cấm rồi sút chân trái dội mép trong cột dọc vào lưới ấn định 2–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            62
          ],
          "to": [
            76,
            56
          ],
          "actor": "K. Christofte",
          "desc": "Đan Mạch phất bóng phản công nhanh lên cho Kim Vilfort trước vòng cấm",
          "dur": 600
        },
        {
          "type": "dribble",
          "from": [
            76,
            56
          ],
          "to": [
            83,
            46
          ],
          "curve": [
            80,
            52
          ],
          "actor": "K. Vilfort",
          "desc": "Vilfort ngoặt bóng khéo léo vượt qua cả Helmer lẫn Brehme",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            83,
            46
          ],
          "to": [
            99.2,
            55.6
          ],
          "actor": "K. Vilfort",
          "desc": "Vilfort tung cú sút chìm chân trái dội mép trong cột dọc bay vào lưới! Cổ tích 2–0!",
          "dur": 620
        }
      ]
    }
  ],
  "cm-euro2012-final": [
    {
      "no": 1,
      "min": "14'",
      "scorer": "David Silva",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "14'",
      "label": "Bàn 1 (14') · David Silva 1–0",
      "summary": "Iniesta chọc khe để Fàbregas thoát xuống đáy biên phải tạt ngược cho David Silva bật cao đánh đầu mở tỉ số.",
      "steps": [
        {
          "type": "through",
          "from": [
            68,
            42
          ],
          "to": [
            91,
            24
          ],
          "actor": "A. Iniesta",
          "desc": "Iniesta chọc khe xé toang nách trái hàng thủ Ý cho Cesc Fàbregas",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            91,
            24
          ],
          "to": [
            92,
            50
          ],
          "curve": [
            94,
            37
          ],
          "actor": "C. Fàbregas",
          "desc": "Fàbregas ngoặt qua Chiellini rồi tạt ngược vào giữa cho David Silva",
          "dur": 580
        },
        {
          "type": "header",
          "from": [
            92,
            50
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "D. Silva",
          "desc": "David Silva bật cao đánh đầu tung nóc lưới Buffon mở tỉ số 1–0!",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "41'",
      "scorer": "Jordi Alba",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "41'",
      "label": "Bàn 2 (41') · Jordi Alba 2–0",
      "summary": "Jordi Alba bứt tốc 70m từ sân nhà đón đường chọc khe như đặt của Xavi rồi lạnh lùng hạ gục Buffon.",
      "steps": [
        {
          "type": "pass",
          "from": [
            36,
            78
          ],
          "to": [
            56,
            56
          ],
          "actor": "J. Alba",
          "desc": "Jordi Alba chuyền vào trung lộ cho Xavi rồi lập tức mở tốc độ lao lên",
          "dur": 580
        },
        {
          "type": "through",
          "from": [
            56,
            56
          ],
          "to": [
            87,
            62
          ],
          "actor": "Xavi",
          "desc": "Xavi chọc khe chuẩn từng centimet xé toang cặp trung vệ Barzagli – Bonucci",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            87,
            62
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "J. Alba",
          "desc": "Jordi Alba dứt điểm chân trái gọn gàng đánh bại Buffon nâng tỉ số 2–0!",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "84'",
      "scorer": "Fernando Torres",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "84'",
      "label": "Bàn 3 (84') · Torres 3–0",
      "summary": "Xavi tiếp tục chọc khe sắc lẹm để Fernando Torres thoát xuống cứa lòng tinh tế qua tay Buffon.",
      "steps": [
        {
          "type": "through",
          "from": [
            66,
            54
          ],
          "to": [
            86,
            60
          ],
          "actor": "Xavi",
          "desc": "Xavi chọc khe loại bỏ toàn bộ hàng thủ Ý đã kiệt sức",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            86,
            60
          ],
          "to": [
            99.2,
            46
          ],
          "curve": [
            93,
            52
          ],
          "actor": "F. Torres",
          "desc": "Fernando Torres cứa lòng chân phải điệu nghệ vào góc xa nâng tỉ số 3–0!",
          "dur": 600
        }
      ]
    },
    {
      "no": 4,
      "min": "88'",
      "scorer": "Juan Mata",
      "side": "home",
      "scoreH": 4,
      "scoreA": 0,
      "tlMin": "88'",
      "label": "Bàn 4 (88') · Juan Mata 4–0",
      "summary": "Busquets chọc khe cho Torres thoát xuống đối mặt rồi đồng đội căng ngang dọn cỗ để Juan Mata ấn định 4–0.",
      "steps": [
        {
          "type": "through",
          "from": [
            68,
            44
          ],
          "to": [
            90,
            38
          ],
          "actor": "S. Busquets",
          "desc": "Busquets bấm bóng thông minh cho Fernando Torres thoát xuống vòng cấm",
          "dur": 620
        },
        {
          "type": "pass",
          "from": [
            90,
            38
          ],
          "to": [
            92,
            54
          ],
          "actor": "F. Torres",
          "desc": "Torres không ích kỷ căng ngang loại bỏ cả Buffon cho Juan Mata",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            92,
            54
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "J. Mata",
          "desc": "Juan Mata dễ dàng đệm bóng vào lưới trống ấn định chiến thắng lịch sử 4–0!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-euro2016-final": [
    {
      "no": 1,
      "min": "109'",
      "scorer": "Éder",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "109'",
      "label": "Bàn 1 (109') · Éder 1–0",
      "summary": "Nhận bóng từ João Moutinho, Éder tì đè loại bỏ Koscielny rồi tung cú sút xa 25m chìm hiểm hóc hạ gục Lloris.",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            72
          ],
          "to": [
            68,
            66
          ],
          "actor": "J. Moutinho",
          "desc": "João Moutinho đoạt bóng giữa sân rồi chuyền dọc biên cho Éder",
          "dur": 580
        },
        {
          "type": "dribble",
          "from": [
            68,
            66
          ],
          "to": [
            77,
            54
          ],
          "curve": [
            73,
            62
          ],
          "actor": "Éder",
          "desc": "Éder che chắn cực khỏe vượt qua Laurent Koscielny rồi ngoặt vào trung lộ",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            77,
            54
          ],
          "to": [
            99.2,
            55.4
          ],
          "actor": "Éder",
          "desc": "Éder tung cú nã đại bác chìm từ cự ly 25m găm sát cột dọc đánh bại Lloris! (1–0)",
          "dur": 660
        }
      ]
    }
  ],
  "cm-wc1978-final": [
    {
      "no": 1,
      "min": "38'",
      "scorer": "Mario Kempes",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "38'",
      "label": "Bàn 1 (38') · Kempes 1–0",
      "summary": "Luque chuyền bóng vào nách phải cho Mario Kempes tì đè bứt tốc rồi rướn người chích bóng qua Jongbloed.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            36
          ],
          "to": [
            82,
            46
          ],
          "actor": "L. Luque",
          "desc": "Leopoldo Luque chuyền khe vào vòng cấm cho Mario Kempes băng lên",
          "dur": 580
        },
        {
          "type": "dribble",
          "from": [
            82,
            46
          ],
          "to": [
            90,
            50
          ],
          "actor": "M. Kempes",
          "desc": "Kempes tì đè mạnh mẽ vượt qua sự truy cản của hậu vệ Hà Lan",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            90,
            50
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "M. Kempes",
          "desc": "Kempes rướn người chích mũi giày chân trái đánh bại Jongbloed! (1–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "82'",
      "scorer": "Dick Nanninga",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "82'",
      "label": "Bàn 2 (82') · Nanninga 1–1",
      "summary": "René van de Kerkhof tạt bóng chuẩn xác từ cánh phải để Dick Nanninga bật cao đánh đầu gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            24,
            84
          ],
          "to": [
            12,
            86
          ],
          "actor": "R. van de Kerkhof",
          "desc": "René van de Kerkhof bứt tốc xuống biên phải rồi ngoặt bóng tạt vào",
          "dur": 620
        },
        {
          "type": "cross",
          "from": [
            12,
            86
          ],
          "to": [
            10,
            48
          ],
          "curve": [
            9,
            68
          ],
          "actor": "R. van de Kerkhof",
          "desc": "Đường tạt bổng điểm rơi chuẩn xác vào giữa vòng cấm Argentina",
          "dur": 640
        },
        {
          "type": "header",
          "from": [
            10,
            48
          ],
          "to": [
            0.8,
            45.2
          ],
          "actor": "D. Nanninga",
          "desc": "Tiền đạo dự bị Dick Nanninga bật cao đánh đầu dũng mãnh gỡ hòa 1–1!",
          "dur": 560
        }
      ]
    },
    {
      "no": 3,
      "min": "105'",
      "scorer": "Mario Kempes",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "105'",
      "label": "Bàn 3 (105') · Kempes 2–1",
      "summary": "Mario Kempes đột phá xuyên qua hai hậu vệ Hà Lan rồi băng vào đá bồi qua vạch vôi trong hiệp phụ.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            74,
            58
          ],
          "to": [
            89,
            52
          ],
          "curve": [
            82,
            56
          ],
          "actor": "M. Kempes",
          "desc": "Kempes đi bóng lắt léo xuyên qua hai hậu vệ Hà Lan tiến thẳng vào vòng 5m50",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            89,
            52
          ],
          "to": [
            94,
            51
          ],
          "actor": "M. Kempes",
          "desc": "Cú sút đầu tiên bật người thủ môn Jongbloed văng lên cao",
          "dur": 460
        },
        {
          "type": "shot",
          "from": [
            94,
            51
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "M. Kempes",
          "desc": "Kempes ập vào sút bồi quyết đoán qua vạch vôi nâng tỉ số 2–1!",
          "dur": 500
        }
      ]
    },
    {
      "no": 4,
      "min": "115'",
      "scorer": "Daniel Bertoni",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "115'",
      "label": "Bàn 4 (115') · Bertoni 3–1",
      "summary": "Bertoni bật tường một-hai với Kempes rồi dứt điểm chéo góc ấn định chức vô địch World Cup đầu tiên cho Argentina.",
      "steps": [
        {
          "type": "pass",
          "from": [
            76,
            34
          ],
          "to": [
            86,
            44
          ],
          "actor": "D. Bertoni",
          "desc": "Bertoni chuyền vào trung lộ cho Mario Kempes làm tường",
          "dur": 540
        },
        {
          "type": "pass",
          "from": [
            86,
            44
          ],
          "to": [
            89,
            36
          ],
          "actor": "M. Kempes",
          "desc": "Kempes đánh gót trả bóng lại đúng nhịp băng xuống của Bertoni",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            89,
            36
          ],
          "to": [
            99.2,
            54.6
          ],
          "actor": "D. Bertoni",
          "desc": "Daniel Bertoni sút chéo góc chuẩn xác ấn định chiến thắng 3–1!",
          "dur": 580
        }
      ]
    }
  ],
  "cm-wc1986-final": [
    {
      "no": 1,
      "min": "23'",
      "scorer": "José Luis Brown",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "23'",
      "label": "Bàn 1 (23') · Brown 1–0",
      "summary": "Burruchaga đá phạt treo bóng từ cánh phải, Schumacher ra lỡ trớn để trung vệ thòng José Luis Brown đánh đầu mở tỉ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            74,
            16
          ],
          "to": [
            91,
            50
          ],
          "curve": [
            84,
            30
          ],
          "actor": "J. Burruchaga",
          "desc": "Jorge Burruchaga đá phạt treo bóng cực xoáy từ cánh phải vào vòng cấm",
          "dur": 680
        },
        {
          "type": "header",
          "from": [
            91,
            50
          ],
          "to": [
            99.2,
            52.5
          ],
          "actor": "J. L. Brown",
          "desc": "Schumacher lao ra đấm hụt, José Luis Brown bật cao đánh đầu vào lưới trống! (1–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "56'",
      "scorer": "Jorge Valdano",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "56'",
      "label": "Bàn 2 (56') · Valdano 2–0",
      "summary": "Maradona khởi xướng pha phản công mẫu mực, Héctor Enrique chọc khe để Valdano bình tĩnh cứa lòng góc xa nâng tỉ số 2–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            44,
            52
          ],
          "to": [
            56,
            62
          ],
          "actor": "D. Maradona",
          "desc": "Maradona xoay người thoát pressing rồi chuyền sang cánh trái cho Héctor Enrique",
          "dur": 580
        },
        {
          "type": "through",
          "from": [
            56,
            62
          ],
          "to": [
            84,
            64
          ],
          "actor": "H. Enrique",
          "desc": "Enrique chọc khe dài loại bỏ hàng thủ Đức cho Jorge Valdano bứt tốc",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            84,
            64
          ],
          "to": [
            99.2,
            45.6
          ],
          "curve": [
            92,
            54
          ],
          "actor": "J. Valdano",
          "desc": "Valdano bình tĩnh cứa lòng chân phải vào góc xa hạ gục Schumacher! (2–0)",
          "dur": 600
        }
      ]
    },
    {
      "no": 3,
      "min": "74'",
      "scorer": "Karl-Heinz Rummenigge",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "74'",
      "label": "Bàn 3 (74') · Rummenigge 2–1",
      "summary": "Brehme đá phạt góc, Rudi Völler đánh đầu nối để đội trưởng Rummenigge đá nối cận thành rút ngắn 1–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            11,
            56
          ],
          "curve": [
            5,
            76
          ],
          "actor": "A. Brehme",
          "desc": "Andreas Brehme đá phạt góc cực xoáy từ cánh phải vào vòng 5m50",
          "dur": 660
        },
        {
          "type": "header",
          "from": [
            11,
            56
          ],
          "to": [
            6,
            46
          ],
          "actor": "R. Völler",
          "desc": "Rudi Völler bật cao đánh đầu chuyền nối sang cột xa",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            6,
            46
          ],
          "to": [
            0.8,
            47
          ],
          "actor": "K.-H. Rummenigge",
          "desc": "Rummenigge nhanh chân đệm bóng cận thành rút ngắn tỉ số xuống 1–2!",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "81'",
      "scorer": "Rudi Völler",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "81'",
      "label": "Bàn 4 (81') · Völler 2–2",
      "summary": "Tiếp tục từ quả phạt góc của Brehme, Thomas Berthold đánh đầu ngược để Rudi Völler dứt điểm cận thành gỡ hòa 2–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            10,
            40
          ],
          "curve": [
            5,
            22
          ],
          "actor": "A. Brehme",
          "desc": "Brehme tiếp tục đá phạt góc chuẩn xác từ cánh trái",
          "dur": 660
        },
        {
          "type": "header",
          "from": [
            10,
            40
          ],
          "to": [
            6,
            52
          ],
          "actor": "T. Berthold",
          "desc": "Thomas Berthold đánh đầu ngược qua tầm với Pumpido",
          "dur": 500
        },
        {
          "type": "header",
          "from": [
            6,
            52
          ],
          "to": [
            0.8,
            52.5
          ],
          "actor": "R. Völler",
          "desc": "Rudi Völler ập vào đánh đầu cận thành gỡ hòa 2–2 đầy ngoạn mục!",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "84'",
      "scorer": "Jorge Burruchaga",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "84'",
      "label": "Bàn 5 (84') · Burruchaga 3–2",
      "summary": "Maradona tung đường chọc khe một chạm thế kỷ từ giữa sân để Jorge Burruchaga bứt tốc 40m ấn định 3–2.",
      "steps": [
        {
          "type": "through",
          "from": [
            50,
            52
          ],
          "to": [
            78,
            34
          ],
          "actor": "D. Maradona",
          "desc": "Maradona dù bị vây kín vẫn vẩy bóng một chạm xé toang hàng thủ Tây Đức!",
          "dur": 680
        },
        {
          "type": "dribble",
          "from": [
            78,
            34
          ],
          "to": [
            88,
            42
          ],
          "actor": "J. Burruchaga",
          "desc": "Burruchaga bứt tốc vượt qua Briegel tiến thẳng đối mặt Schumacher",
          "dur": 720
        },
        {
          "type": "shot",
          "from": [
            88,
            42
          ],
          "to": [
            99.2,
            54.4
          ],
          "actor": "J. Burruchaga",
          "desc": "Burruchaga đặt lòng chìm hiểm hóc hạ gục Schumacher ấn định ngôi vô địch 3–2!",
          "dur": 600
        }
      ]
    }
  ],
  "cm-wc2006-final": [
    {
      "no": 1,
      "min": "7'",
      "scorer": "Zinédine Zidane (Pen)",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "7'",
      "label": "Bàn 1 (7') · Zidane 0–1 (Panenka)",
      "summary": "Malouda kiếm phạt đền, Zidane thực hiện cú sút Panenka táo bạo dội mép dưới xà ngang qua vạch vôi mở tỉ số.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            24,
            24
          ],
          "to": [
            14,
            34
          ],
          "actor": "F. Malouda",
          "desc": "Malouda đột phá vào vòng cấm bị Materazzi truy cản ngã — Phạt đền cho Pháp!",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            49.5
          ],
          "curve": [
            6,
            44
          ],
          "actor": "Z. Zidane (11m)",
          "desc": "Zidane sút Panenka cực kỳ táo bạo: bóng dội xà ngang rơi qua vạch vôi trước mắt Buffon! (0–1)",
          "dur": 680
        }
      ]
    },
    {
      "no": 2,
      "min": "19'",
      "scorer": "Marco Materazzi",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "19'",
      "label": "Bàn 2 (19') · Materazzi 1–1",
      "summary": "Andrea Pirlo đá phạt góc chuẩn xác từ cánh phải để Marco Materazzi bật cao hơn Patrick Vieira đánh đầu gỡ hòa 1–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            90,
            50
          ],
          "curve": [
            94,
            74
          ],
          "actor": "A. Pirlo",
          "desc": "Andrea Pirlo đá phạt góc chân phải cực xoáy từ góc phải vào trung lộ",
          "dur": 680
        },
        {
          "type": "header",
          "from": [
            90,
            50
          ],
          "to": [
            99.2,
            45.8
          ],
          "actor": "M. Materazzi",
          "desc": "Materazzi bật cao hơn Patrick Vieira đánh đầu dũng mãnh tung lưới Barthez! (1–1)",
          "dur": 580
        }
      ]
    }
  ],
  "cm-ucl1999-juve-manutd": [
    {
      "no": 1,
      "min": "6'",
      "scorer": "Filippo Inzaghi",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "6'",
      "label": "Bàn 1 (6') · Inzaghi 1–0",
      "summary": "Zidane treo bóng cực xoáy từ cánh trái, Inzaghi băng cắt cột xa đệm bóng mở tỉ số cho Juventus.",
      "steps": [
        {
          "type": "cross",
          "from": [
            78,
            84
          ],
          "to": [
            94,
            42
          ],
          "curve": [
            88,
            66
          ],
          "actor": "Z. Zidane",
          "desc": "Zidane tung quả tạt sâu cực xoáy từ cánh trái ra cột xa",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            94,
            42
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "F. Inzaghi",
          "desc": "Pippo Inzaghi lẻn sau hàng thủ Man Utd đệm bóng cận thành mở tỉ số 1–0!",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "11'",
      "scorer": "Filippo Inzaghi",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "11'",
      "label": "Bàn 2 (11') · Inzaghi 2–0",
      "summary": "Inzaghi thoát xuống vòng cấm dứt điểm chạm chân Jaap Stam đổi hướng bay qua đầu Schmeichel nhân đôi cách biệt.",
      "steps": [
        {
          "type": "through",
          "from": [
            66,
            48
          ],
          "to": [
            88,
            44
          ],
          "actor": "A. Di Livio",
          "desc": "Juventus phản công nhanh chọc khe cho Inzaghi thoát xuống",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            88,
            44
          ],
          "to": [
            99.2,
            53
          ],
          "curve": [
            93,
            47
          ],
          "actor": "F. Inzaghi",
          "desc": "Cú sút của Inzaghi chạm chân Stam đổi hướng bay cầu vồng qua đầu Schmeichel! (2–0)",
          "dur": 600
        }
      ]
    },
    {
      "no": 3,
      "min": "24'",
      "scorer": "Roy Keane",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "24'",
      "label": "Bàn 3 (24') · Roy Keane 2–1",
      "summary": "David Beckham đá phạt góc từ cánh phải để đội trưởng Roy Keane băng cắt đánh đầu hiểm hóc rút ngắn 1–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            10,
            52
          ],
          "curve": [
            5,
            76
          ],
          "actor": "D. Beckham",
          "desc": "David Beckham đá phạt góc cực chuẩn từ cánh phải vào vòng cấm Juventus",
          "dur": 660
        },
        {
          "type": "header",
          "from": [
            10,
            52
          ],
          "to": [
            0.8,
            45.6
          ],
          "actor": "R. Keane",
          "desc": "Đội trưởng Roy Keane bật cao đánh đầu lái bóng cực hiểm vào góc xa! (2–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 4,
      "min": "34'",
      "scorer": "Dwight Yorke",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "34'",
      "label": "Bàn 4 (34') · Dwight Yorke 2–2",
      "summary": "Andy Cole tạt bóng như đặt từ cánh phải để Dwight Yorke bay người đánh đầu cận thành gỡ hòa 2–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            14,
            82
          ],
          "to": [
            9,
            48
          ],
          "curve": [
            10,
            66
          ],
          "actor": "A. Cole",
          "desc": "Andy Cole treo bóng chuẩn từng centimet từ hành lang phải vào cột gần",
          "dur": 640
        },
        {
          "type": "header",
          "from": [
            9,
            48
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "D. Yorke",
          "desc": "Dwight Yorke bay người đánh đầu dũng mãnh đánh bại Peruzzi gỡ hòa 2–2!",
          "dur": 540
        }
      ]
    },
    {
      "no": 5,
      "min": "84'",
      "scorer": "Andy Cole",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "84'",
      "label": "Bàn 5 (84') · Andy Cole 2–3",
      "summary": "Yorke thoát xuống bị Peruzzi cản ngã, bóng bật ra đúng vị trí để Andy Cole dễ dàng đệm vào lưới trống ấn định 3–2.",
      "steps": [
        {
          "type": "through",
          "from": [
            36,
            52
          ],
          "to": [
            12,
            46
          ],
          "actor": "D. Beckham",
          "desc": "Man Utd phản công sắc bén chọc khe cho Dwight Yorke đối mặt Peruzzi",
          "dur": 660
        },
        {
          "type": "pass",
          "from": [
            12,
            46
          ],
          "to": [
            9,
            58
          ],
          "actor": "D. Yorke",
          "desc": "Peruzzi lao ra cản ngã Yorke nhưng bóng văng ngang sang cánh trái",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            9,
            58
          ],
          "to": [
            0.8,
            52.5
          ],
          "actor": "A. Cole",
          "desc": "Andy Cole băng vào đệm bóng gọn gàng vào lưới trống ấn định chiến thắng 3–2 tại Turin!",
          "dur": 540
        }
      ]
    }
  ],
  "cm-ucl2009-chelsea-barca": [
    {
      "no": 1,
      "min": "9'",
      "scorer": "Michael Essien",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "9'",
      "label": "Bàn 1 (9') · Essien 1–0",
      "summary": "Bóng bật ra trước vòng cấm, Michael Essien vung chân trái bắt vô-lê một chạm dội xà ngang bay vào lưới Valdés.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            74
          ],
          "to": [
            79,
            52
          ],
          "actor": "F. Lampard",
          "desc": "Cú đá của Lampard chạm hậu vệ Barça bật bổng ra ngay trước vạch 16m50",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            79,
            52
          ],
          "to": [
            99.2,
            44.5
          ],
          "curve": [
            90,
            47
          ],
          "actor": "M. Essien",
          "desc": "SIÊU PHẨM! Michael Essien bắt vô-lê chân trái một chạm dội mép dưới xà ngang tung lưới! (1–0)",
          "dur": 640
        }
      ]
    },
    {
      "no": 2,
      "min": "90+3'",
      "scorer": "Andrés Iniesta",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "90+3'",
      "label": "Bàn 2 (90+3') · Iniesta 1–1",
      "summary": "Đúng phút 90+3, Messi nhả bóng ngang rìa vòng cấm để Andrés Iniesta vung má ngoài chân phải găm thẳng góc chữ A.",
      "steps": [
        {
          "type": "cross",
          "from": [
            18,
            86
          ],
          "to": [
            15,
            58
          ],
          "actor": "D. Alves",
          "desc": "Dani Alves tạt bóng từ cánh phải, Essien phá hụt tạo cơ hội cho Messi",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            15,
            58
          ],
          "to": [
            19,
            46
          ],
          "actor": "L. Messi",
          "desc": "Messi đi bóng cắt ngang rìa vòng cấm rồi nhả bóng cực vừa tầm cho Iniesta",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            19,
            46
          ],
          "to": [
            0.8,
            44.2
          ],
          "curve": [
            9,
            44
          ],
          "actor": "A. Iniesta",
          "desc": "INIESTAZO PHÚT 90+3! Iniesta sút má ngoài chân phải găm thẳng góc cao đánh bại Petr Čech! (1–1)",
          "dur": 660
        }
      ]
    }
  ],
  "cm-ucl2018-final": [
    {
      "no": 1,
      "min": "51'",
      "scorer": "Karim Benzema",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "51'",
      "label": "Bàn 1 (51') · Benzema 1–0",
      "summary": "Karius ném bóng bất cẩn đúng chân Karim Benzema đang ập vào, bóng lăn thẳng vào lưới mở tỉ số 1–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            94,
            48
          ],
          "to": [
            88,
            52
          ],
          "actor": "L. Karius",
          "desc": "Thủ môn Karius ném bóng bằng tay hướng ra cánh phải nhưng không để ý Benzema",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            88,
            52
          ],
          "to": [
            99.2,
            51.5
          ],
          "actor": "K. Benzema",
          "desc": "Benzema nhanh chân thò mũi giày chặn bóng, bóng lăn từ từ vào lưới trong sự bàng hoàng! (1–0)",
          "dur": 640
        }
      ]
    },
    {
      "no": 2,
      "min": "55'",
      "scorer": "Sadio Mané",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "55'",
      "label": "Bàn 2 (55') · Mané 1–1",
      "summary": "Milner đá phạt góc để Dejan Lovren bật cao đánh đầu nối cho Sadio Mané đá nối cận thành gỡ hòa 1–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            11,
            44
          ],
          "curve": [
            5,
            72
          ],
          "actor": "J. Milner",
          "desc": "James Milner đá phạt góc xoáy từ cánh phải vào vòng cấm Real",
          "dur": 640
        },
        {
          "type": "header",
          "from": [
            11,
            44
          ],
          "to": [
            5,
            52
          ],
          "actor": "D. Lovren",
          "desc": "Lovren bật cao hơn Ramos đánh đầu chuyền nối vào trước khung thành",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            5,
            52
          ],
          "to": [
            0.8,
            51
          ],
          "actor": "S. Mané",
          "desc": "Sadio Mané rướn người đệm bóng nhanh như chớp gỡ hòa 1–1!",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "64'",
      "scorer": "Gareth Bale",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "64'",
      "label": "Bàn 3 (64') · Bale 2–1 (Xe đạp)",
      "summary": "Chỉ 2 phút sau khi vào sân, Gareth Bale tung cú xe đạp chổng ngược bất tử từ quả tạt chân phải của Marcelo.",
      "steps": [
        {
          "type": "cross",
          "from": [
            76,
            82
          ],
          "to": [
            87,
            48
          ],
          "curve": [
            83,
            66
          ],
          "actor": "Marcelo",
          "desc": "Marcelo ngoặt sang chân phải rồi tạt bổng vào chấm phạt đền",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            87,
            48
          ],
          "to": [
            99.2,
            44.5
          ],
          "curve": [
            93,
            45
          ],
          "actor": "G. Bale",
          "desc": "KIỆT TÁC BẤT TỬ! Gareth Bale tung người móc xe đạp chổng ngược găm thẳng góc chữ A! (2–1)",
          "dur": 680
        }
      ]
    },
    {
      "no": 4,
      "min": "83'",
      "scorer": "Gareth Bale",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "83'",
      "label": "Bàn 4 (83') · Bale 3–1",
      "summary": "Gareth Bale tung cú sút xa 30m quỹ đạo knuckleball lắc mạnh khiến Karius bắt trượt bóng bay vào lưới ấn định 3–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            64,
            28
          ],
          "to": [
            72,
            34
          ],
          "actor": "G. Bale",
          "desc": "Gareth Bale đi bóng cắt từ cánh phải vào trung lộ ở cự ly gần 30m",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            72,
            34
          ],
          "to": [
            99.2,
            48
          ],
          "curve": [
            86,
            40
          ],
          "actor": "G. Bale",
          "desc": "Cú nã đại bác knuckleball của Bale lắc dữ dội khiến Karius bắt hụt! 3–1 cho Real Madrid!",
          "dur": 680
        }
      ]
    }
  ],
  "cm-arsenal-leicester-2004": [
    {
      "no": 1,
      "min": "26'",
      "scorer": "Paul Dickov",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "26'",
      "label": "Bàn 1 (26') · Dickov 0–1",
      "summary": "Frank Sinclair tạt bóng từ cánh phải để Paul Dickov bật cao đánh đầu mở tỉ số bất ngờ tại Highbury.",
      "steps": [
        {
          "type": "cross",
          "from": [
            14,
            84
          ],
          "to": [
            9,
            50
          ],
          "curve": [
            10,
            68
          ],
          "actor": "F. Sinclair",
          "desc": "Frank Sinclair treo bóng bổng từ biên phải vào vòng cấm Arsenal",
          "dur": 640
        },
        {
          "type": "header",
          "from": [
            9,
            50
          ],
          "to": [
            0.8,
            46.5
          ],
          "actor": "P. Dickov",
          "desc": "Paul Dickov đánh đầu hiểm hóc đánh bại Jens Lehmann mở tỉ số 1–0 cho Leicester!",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "47'",
      "scorer": "Thierry Henry (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "47'",
      "label": "Bàn 2 (47') · Henry 1–1 (Pen)",
      "summary": "Ashley Cole bị phạm lỗi trong vòng cấm, Thierry Henry thực hiện thành công quả phạt đền gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            76,
            80
          ],
          "to": [
            88,
            66
          ],
          "actor": "A. Cole",
          "desc": "Ashley Cole băng vào vòng cấm bị hậu vệ Leicester kéo ngã — Phạt đền!",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            55.2
          ],
          "actor": "T. Henry (11m)",
          "desc": "Thierry Henry sút chìm cực căng vào góc trái đánh bại Ian Walker! (1–1)",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "66'",
      "scorer": "Patrick Vieira",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "66'",
      "label": "Bàn 3 (66') · Vieira 2–1",
      "summary": "Dennis Bergkamp xoay người tung đường chọc khe thiên tài để Patrick Vieira vượt qua thủ môn ấn định mùa giải bất bại 38 trận.",
      "steps": [
        {
          "type": "through",
          "from": [
            68,
            54
          ],
          "to": [
            88,
            44
          ],
          "actor": "D. Bergkamp",
          "desc": "Dennis Bergkamp tung đường chọc khe nghệ thuật xé toang hàng thủ Leicester!",
          "dur": 660
        },
        {
          "type": "dribble",
          "from": [
            88,
            44
          ],
          "to": [
            94,
            48
          ],
          "actor": "P. Vieira",
          "desc": "Đội trưởng Patrick Vieira khéo léo đẩy bóng vượt qua thủ môn Ian Walker",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            94,
            48
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "P. Vieira",
          "desc": "Vieira đệm bóng vào lưới trống ấn định 2–1 và chiến tích The Invincibles bất bại 38 trận!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-manutd-mancity-1-6-2011": [
    {
      "no": 1,
      "min": "22'",
      "scorer": "Mario Balotelli",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "22'",
      "label": "Bàn 1 (22') · Balotelli 0–1",
      "summary": "James Milner trả ngược từ cánh trái để Mario Balotelli đặt lòng chân phải cực hiểm mở tỉ số và khoe áo \"Why Always Me?\".",
      "steps": [
        {
          "type": "pass",
          "from": [
            20,
            18
          ],
          "to": [
            17,
            46
          ],
          "actor": "J. Milner",
          "desc": "David Silva mở bóng sang trái cho Milner trả ngược vào tuyến hai",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            17,
            46
          ],
          "to": [
            0.8,
            55.2
          ],
          "actor": "M. Balotelli",
          "desc": "Balotelli đặt lòng một chạm cực hiểm sát cột dọc mở tỉ số 1–0!",
          "dur": 600
        }
      ]
    },
    {
      "no": 2,
      "min": "60'",
      "scorer": "Mario Balotelli",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "60'",
      "label": "Bàn 2 (60') · Balotelli 0–2",
      "summary": "David Silva chọc khe cho Milner căng ngang dọn cỗ để Balotelli đệm bóng cận thành hoàn tất cú đúp.",
      "steps": [
        {
          "type": "through",
          "from": [
            32,
            42
          ],
          "to": [
            10,
            22
          ],
          "actor": "D. Silva",
          "desc": "David Silva chọc khe tinh tế xé toang hành lang phải Man Utd cho Milner",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            10,
            22
          ],
          "to": [
            6,
            54
          ],
          "actor": "J. Milner",
          "desc": "Milner căng ngang tầm thấp loại bỏ cả hàng thủ lẫn De Gea",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            6,
            54
          ],
          "to": [
            0.8,
            52
          ],
          "actor": "M. Balotelli",
          "desc": "Balotelli dễ dàng đệm bóng cận thành nhân đôi cách biệt 2–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "69'",
      "scorer": "Sergio Agüero",
      "side": "away",
      "scoreH": 0,
      "scoreA": 3,
      "tlMin": "69'",
      "label": "Bàn 3 (69') · Agüero 0–3",
      "summary": "Micah Richards bứt tốc biên phải căng ngang để Sergio Agüero băng cắt dứt điểm nâng tỉ số 3–0.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            34,
            84
          ],
          "to": [
            10,
            82
          ],
          "actor": "M. Richards",
          "desc": "Micah Richards mở tốc độ xé toang hành lang trái Man Utd",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            10,
            82
          ],
          "to": [
            7,
            50
          ],
          "actor": "M. Richards",
          "desc": "Richards căng ngang cực căng cắt mặt khung thành De Gea",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            7,
            50
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "S. Agüero",
          "desc": "Sergio Agüero băng vào đệm bóng gọn gàng nâng tỉ số lên 3–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "81'",
      "scorer": "Darren Fletcher",
      "side": "home",
      "scoreH": 1,
      "scoreA": 3,
      "tlMin": "81'",
      "label": "Bàn 4 (81') · Fletcher 1–3",
      "summary": "Darren Fletcher bật tường cùng Chicharito rồi cứa lòng chân phải điệu nghệ vào góc xa rút ngắn 1–3.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            46
          ],
          "to": [
            81,
            42
          ],
          "actor": "D. Fletcher",
          "desc": "Fletcher phối hợp một-hai cùng đồng đội trước rìa vòng cấm Man City",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            81,
            42
          ],
          "to": [
            99.2,
            55.4
          ],
          "curve": [
            91,
            49
          ],
          "actor": "D. Fletcher",
          "desc": "Fletcher cứa lòng chân phải cực đẹp vào góc xa hạ gục Joe Hart! (1–3)",
          "dur": 620
        }
      ]
    },
    {
      "no": 5,
      "min": "90'",
      "scorer": "Edin Džeko",
      "side": "away",
      "scoreH": 1,
      "scoreA": 4,
      "tlMin": "90'",
      "label": "Bàn 5 (90') · Džeko 1–4",
      "summary": "Từ quả phạt góc của Milner, Gareth Barry đánh đầu nối để Edin Džeko chạm bóng cận thành nâng tỉ số 4–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            11,
            42
          ],
          "curve": [
            5,
            22
          ],
          "actor": "J. Milner",
          "desc": "Milner đá phạt góc xoáy từ cánh trái vào cột gần",
          "dur": 620
        },
        {
          "type": "header",
          "from": [
            11,
            42
          ],
          "to": [
            6,
            54
          ],
          "actor": "G. Barry",
          "desc": "Gareth Barry đánh đầu nối sang cột xa cho Džeko",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            6,
            54
          ],
          "to": [
            0.8,
            53
          ],
          "actor": "E. Džeko",
          "desc": "Edin Džeko chạm đầu gối cận thành nâng tỉ số lên 4–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 6,
      "min": "90+1'",
      "scorer": "David Silva",
      "side": "away",
      "scoreH": 1,
      "scoreA": 5,
      "tlMin": "90+1'",
      "label": "Bàn 6 (90+1') · David Silva 1–5",
      "summary": "Džeko chọc khe phản công để David Silva bứt tốc rồi xâu kim De Gea nâng tỉ số lên 5–1.",
      "steps": [
        {
          "type": "through",
          "from": [
            36,
            48
          ],
          "to": [
            13,
            44
          ],
          "actor": "E. Džeko",
          "desc": "Džeko chọc khe xé toang hàng thủ Man Utd dâng cao quá nửa sân",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            13,
            44
          ],
          "to": [
            0.8,
            49.5
          ],
          "actor": "D. Silva",
          "desc": "David Silva bình tĩnh dứt điểm qua hai chân De Gea nâng tỉ số 5–1!",
          "dur": 580
        }
      ]
    },
    {
      "no": 7,
      "min": "90+3'",
      "scorer": "Edin Džeko",
      "side": "away",
      "scoreH": 1,
      "scoreA": 6,
      "tlMin": "90+3'",
      "label": "Bàn 7 (90+3') · Džeko 1–6",
      "summary": "David Silva tung đường chuyền vô-lê nửa sân ma thuật để Edin Džeko dứt điểm chéo góc ấn định tỷ số 6–1.",
      "steps": [
        {
          "type": "through",
          "from": [
            48,
            44
          ],
          "to": [
            14,
            58
          ],
          "curve": [
            32,
            48
          ],
          "actor": "D. Silva",
          "desc": "ĐƯỜNG CHUYỀN MA THUẬT! David Silva vẩy vô-lê một chạm nửa sân loại bỏ toàn bộ hàng thủ Man Utd!",
          "dur": 740
        },
        {
          "type": "shot",
          "from": [
            14,
            58
          ],
          "to": [
            0.8,
            45.8
          ],
          "actor": "E. Džeko",
          "desc": "Edin Džeko dứt điểm chân trái chéo góc ấn định chiến thắng kinh hoàng 6–1 ngay tại Old Trafford!",
          "dur": 580
        }
      ]
    }
  ],
  "cm-dortmund-real-4-1-2013": [
    {
      "no": 1,
      "min": "8'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "8'",
      "label": "Bàn 1 (8') · Lewandowski 1–0",
      "summary": "Mario Götze tạt bóng cực xoáy từ cánh trái để Lewandowski băng cắt trước Pepe đệm bóng mở tỉ số 1–0.",
      "steps": [
        {
          "type": "cross",
          "from": [
            78,
            82
          ],
          "to": [
            94,
            46
          ],
          "curve": [
            87,
            66
          ],
          "actor": "M. Götze",
          "desc": "Mario Götze treo bóng cực xoáy bằng chân phải từ hành lang trái",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            94,
            46
          ],
          "to": [
            99.2,
            48
          ],
          "actor": "R. Lewandowski",
          "desc": "Lewandowski rướn người đệm bóng cận thành qua tay Diego López! (1–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "43'",
      "scorer": "Cristiano Ronaldo",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "43'",
      "label": "Bàn 2 (43') · Ronaldo 1–1",
      "summary": "Higuaín cướp bóng từ sai lầm của Hummels rồi căng ngang để Cristiano Ronaldo dễ dàng đệm vào lưới trống gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            32,
            66
          ],
          "to": [
            14,
            62
          ],
          "actor": "G. Higuaín",
          "desc": "Higuaín cướp đường chuyền về lỗi của Hummels rồi bứt tốc vào vòng cấm",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            14,
            62
          ],
          "to": [
            9,
            46
          ],
          "actor": "G. Higuaín",
          "desc": "Higuaín căng ngang loại bỏ thủ môn Weidenfeller cho Ronaldo",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            9,
            46
          ],
          "to": [
            0.8,
            48
          ],
          "actor": "C. Ronaldo",
          "desc": "Cristiano Ronaldo dễ dàng đệm bóng vào lưới trống gỡ hòa 1–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "50'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "50'",
      "label": "Bàn 3 (50') · Lewandowski 2–1",
      "summary": "Marco Reus sút chìm vào vòng cấm, Lewandowski khống chế xoay người dứt điểm cực nhanh nâng tỉ số 2–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            76,
            62
          ],
          "to": [
            90,
            50
          ],
          "actor": "M. Reus",
          "desc": "Marco Reus tung cú sút chìm đưa bóng đúng tầm di chuyển của Lewandowski",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            90,
            50
          ],
          "to": [
            99.2,
            45.8
          ],
          "actor": "R. Lewandowski",
          "desc": "Lewandowski xoay người dứt điểm cực gọn trong vòng 5m50 nâng tỉ số 2–1!",
          "dur": 540
        }
      ]
    },
    {
      "no": 4,
      "min": "55'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "55'",
      "label": "Bàn 4 (55') · Lewandowski 3–1",
      "summary": "Schmelzer chuyền vào vòng cấm, Lewandowski kéo gầm giày xoay 180 độ loại bỏ Pepe rồi sút cháy nóc lưới hoàn tất hat-trick.",
      "steps": [
        {
          "type": "pass",
          "from": [
            78,
            76
          ],
          "to": [
            89,
            54
          ],
          "actor": "M. Schmelzer",
          "desc": "Schmelzer sút chìm từ biên trái đưa bóng tới chân Lewandowski trong vòng cấm",
          "dur": 560
        },
        {
          "type": "dribble",
          "from": [
            89,
            54
          ],
          "to": [
            91,
            48
          ],
          "curve": [
            90,
            52
          ],
          "actor": "R. Lewandowski",
          "desc": "Lewandowski kéo gầm giày xoay 180 độ siêu đẳng loại bỏ hoàn toàn Pepe!",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            91,
            48
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "R. Lewandowski",
          "desc": "Cú sút như búa bổ găm tung nóc lưới Diego López! Hat-trick cho Lewandowski! (3–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 5,
      "min": "67'",
      "scorer": "Robert Lewandowski (Pen)",
      "side": "home",
      "scoreH": 4,
      "scoreA": 1,
      "tlMin": "67'",
      "label": "Bàn 5 (67') · Lewandowski 4–1 (Poker)",
      "summary": "Marco Reus bị Xabi Alonso phạm lỗi trong vòng cấm; Lewandowski sút phạt đền đầy uy lực hoàn tất cú Poker lịch sử.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            76,
            66
          ],
          "to": [
            88,
            58
          ],
          "actor": "M. Reus",
          "desc": "Marco Reus tăng tốc đột phá vào vòng cấm bị Xabi Alonso đẩy ngã — Phạt đền!",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            46.8
          ],
          "actor": "R. Lewandowski (11m)",
          "desc": "Lewandowski sút cực căng vào chính giữa nóc lưới hoàn tất cú Poker lịch sử 4–1!",
          "dur": 580
        }
      ]
    }
  ],
  "cm-aff2018-final2": [
    {
      "no": 1,
      "min": "6'",
      "scorer": "Nguyễn Anh Đức",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "6'",
      "label": "Bàn 1 (6') · Anh Đức 1–0",
      "summary": "Quang Hải đảo chân bên biên trái rồi tạt bóng điểm rơi hoàn hảo để Nguyễn Anh Đức ngả người bắt vô-lê chân trái mở tỉ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            72
          ],
          "to": [
            82,
            82
          ],
          "actor": "Phan Văn Đức",
          "desc": "Phan Văn Đức phối hợp chồng biên mở bóng ra cánh trái cho Quang Hải",
          "dur": 560
        },
        {
          "type": "cross",
          "from": [
            82,
            82
          ],
          "to": [
            91,
            48
          ],
          "curve": [
            88,
            66
          ],
          "actor": "Nguyễn Quang Hải",
          "desc": "Quang Hải vung chân trái treo bóng cực xoáy vào giữa vòng cấm Malaysia",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            91,
            48
          ],
          "to": [
            99.2,
            45.8
          ],
          "actor": "Nguyễn Anh Đức",
          "desc": "TUYỆT PHẨM! Anh Đức bắt vô-lê chân trái một chạm tung lưới Farizal Marlias! (1–0)",
          "dur": 580
        }
      ]
    }
  ],
  "cm-asian2007-vn-uae": [
    {
      "no": 1,
      "min": "64'",
      "scorer": "Huỳnh Quang Thanh",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "64'",
      "label": "Bàn 1 (64') · Quang Thanh 1–0",
      "summary": "Đội trưởng Minh Phương treo bóng bổng từ giữa sân để hậu vệ phải Huỳnh Quang Thanh băng lên đỡ ngực rồi sút tung nóc lưới.",
      "steps": [
        {
          "type": "through",
          "from": [
            62,
            46
          ],
          "to": [
            89,
            32
          ],
          "curve": [
            76,
            36
          ],
          "actor": "Nguyễn Minh Phương",
          "desc": "Minh Phương phất bóng bổng chuẩn từng centimet ra sau lưng hàng thủ UAE",
          "dur": 700
        },
        {
          "type": "shot",
          "from": [
            89,
            32
          ],
          "to": [
            99.2,
            45.5
          ],
          "actor": "Huỳnh Quang Thanh",
          "desc": "Quang Thanh đỡ bóng bước một hoàn hảo rồi sút tung nóc lưới Majed Naser! (1–0)",
          "dur": 580
        }
      ]
    },
    {
      "no": 2,
      "min": "73'",
      "scorer": "Lê Công Vinh",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "73'",
      "label": "Bàn 2 (73') · Công Vinh 2–0",
      "summary": "Công Vinh phá bẫy việt vị đón đường chọc khe dài rồi lốp bóng điệu nghệ qua đầu thủ môn Majed Naser ấn định 2–0.",
      "steps": [
        {
          "type": "through",
          "from": [
            54,
            56
          ],
          "to": [
            84,
            52
          ],
          "actor": "Nguyễn Minh Phương",
          "desc": "Đường chọc khe dài xé toang bẫy việt vị của hàng thủ UAE cho Công Vinh bứt tốc",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            84,
            52
          ],
          "to": [
            99.2,
            48
          ],
          "curve": [
            92,
            43
          ],
          "actor": "Lê Công Vinh",
          "desc": "SIÊU PHẨM LỐP BÓNG! Lê Công Vinh bấm bóng tinh tế qua đầu thủ môn UAE ấn định 2–0!",
          "dur": 660
        }
      ]
    }
  ],
  "cm-wc2022-ned-arg": [
    {
      "no": 1,
      "min": "35'",
      "scorer": "Nahuel Molina",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "35'",
      "label": "Bàn 1 (35') · Molina 0–1 (Messi kiến tạo)",
      "summary": "Messi đi bóng cắt ngang trung lộ rồi tung đường chọc khe không cần nhìn xuyên qua hàng thủ Hà Lan cho Nahuel Molina mở tỉ số.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            36,
            48
          ],
          "to": [
            26,
            44
          ],
          "curve": [
            31,
            45
          ],
          "actor": "L. Messi",
          "desc": "Messi kéo bóng ngoặt qua Nathan Aké hút toàn bộ sự chú ý của hàng thủ Hà Lan",
          "dur": 660
        },
        {
          "type": "through",
          "from": [
            26,
            44
          ],
          "to": [
            11,
            56
          ],
          "actor": "L. Messi",
          "desc": "ĐƯỜNG CHỌC KHE KHÔNG CẦN NHÌN! Messi xẻ bóng qua khe hở hẹp cho Molina băng xuống!",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            11,
            56
          ],
          "to": [
            0.8,
            53.5
          ],
          "actor": "N. Molina",
          "desc": "Nahuel Molina rướn người chích mũi giày đánh bại Noppert mở tỉ số 1–0!",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "73'",
      "scorer": "Lionel Messi (Pen)",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "73'",
      "label": "Bàn 2 (73') · Messi 0–2 (Pen)",
      "summary": "Acuña bị Dumfries phạm lỗi trên vạch 16m50; Messi đá phạt đền lạnh lùng nâng tỉ số lên 2–0.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            22,
            16
          ],
          "to": [
            15,
            22
          ],
          "actor": "M. Acuña",
          "desc": "Acuña ngoặt bóng buộc Dumfries phạm lỗi sát mép vòng cấm — Phạt đền!",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            45.2
          ],
          "actor": "L. Messi (11m)",
          "desc": "Messi sút căng vào góc phải trong khi Noppert đứng chôn chân! (0–2)",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "83'",
      "scorer": "Wout Weghorst",
      "side": "home",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "83'",
      "label": "Bàn 3 (83') · Weghorst 1–2",
      "summary": "Steven Berghuis tạt bóng sớm cực xoáy từ cánh phải để Wout Weghorst lắc đầu hiểm hóc rút ngắn 1–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            74,
            18
          ],
          "to": [
            90,
            50
          ],
          "curve": [
            83,
            30
          ],
          "actor": "S. Berghuis",
          "desc": "Berghuis tạt bóng chân trái cực xoáy từ hành lang phải vào vòng cấm",
          "dur": 660
        },
        {
          "type": "header",
          "from": [
            90,
            50
          ],
          "to": [
            99.2,
            55.2
          ],
          "actor": "W. Weghorst",
          "desc": "Wout Weghorst lắc đầu cực hiểm vào góc xa đánh bại Dibu Martínez! (1–2)",
          "dur": 560
        }
      ]
    },
    {
      "no": 4,
      "min": "90+11'",
      "scorer": "Wout Weghorst",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "90+11'",
      "label": "Bàn 4 (90+11') · Weghorst 2–2 (Đá phạt)",
      "summary": "Bài dàn xếp đá phạt lịch sử phút 90+11: Koopmeiners bất ngờ chuyền sệt xuyên hàng rào để Weghorst xoay người gỡ hòa 2–2.",
      "steps": [
        {
          "type": "through",
          "from": [
            81,
            46
          ],
          "to": [
            90,
            52
          ],
          "actor": "T. Koopmeiners",
          "desc": "BÀI ĐÁ PHẠT THIÊN TÀI! Thay vì sút thẳng, Koopmeiners chuyền sệt lách qua hàng rào!",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            90,
            52
          ],
          "to": [
            99.2,
            54.6
          ],
          "actor": "W. Weghorst",
          "desc": "Weghorst tì đè Enzo Fernández rồi xoay người sút chân trái gỡ hòa 2–2 ở phút 90+11!",
          "dur": 580
        }
      ]
    }
  ],
  "cm-wc2010-final": [
    {
      "no": 1,
      "min": "116'",
      "scorer": "Andrés Iniesta",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "116'",
      "label": "Bàn 1 (116') · Iniesta 0–1 (Vô địch)",
      "summary": "Fàbregas chọc khe tinh tế để Andrés Iniesta đỡ một nhịp rồi bắt vô-lê chéo góc phút 116 mang về ngôi sao đầu tiên cho Tây Ban Nha.",
      "steps": [
        {
          "type": "pass",
          "from": [
            34,
            62
          ],
          "to": [
            22,
            48
          ],
          "actor": "F. Torres",
          "desc": "Bóng bật ra trước vòng cấm Hà Lan tới chân Cesc Fàbregas",
          "dur": 580
        },
        {
          "type": "through",
          "from": [
            22,
            48
          ],
          "to": [
            10,
            62
          ],
          "actor": "C. Fàbregas",
          "desc": "Fàbregas chọc khe cực kỳ tỉnh táo vào góc phải vòng cấm cho Iniesta",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            10,
            62
          ],
          "to": [
            0.8,
            45.6
          ],
          "actor": "A. Iniesta",
          "desc": "VÀOOO! Andrés Iniesta bắt vô-lê chéo góc hạ gục Stekelenburg ở phút 116! (0–1)",
          "dur": 620
        }
      ]
    }
  ],
  "cm-wc2014-final": [
    {
      "no": 1,
      "min": "113'",
      "scorer": "Mario Götze",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "113'",
      "label": "Bàn 1 (113') · Götze 1–0 (Vô địch)",
      "summary": "André Schürrle bứt tốc biên trái tạt vào góc gần để Mario Götze đỡ ngực cực mềm rồi vô-lê chân trái hạ gục Romero.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            66,
            82
          ],
          "to": [
            86,
            84
          ],
          "curve": [
            76,
            86
          ],
          "actor": "A. Schürrle",
          "desc": "André Schürrle bứt tốc vượt qua hai cầu thủ Argentina dọc biên trái",
          "dur": 700
        },
        {
          "type": "cross",
          "from": [
            86,
            84
          ],
          "to": [
            92,
            56
          ],
          "curve": [
            90,
            70
          ],
          "actor": "A. Schürrle",
          "desc": "Schürrle treo bóng điểm rơi hoàn hảo vào vòng 5m50 cho Mario Götze",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            92,
            56
          ],
          "to": [
            99.2,
            45.8
          ],
          "actor": "M. Götze",
          "desc": "SIÊU PHẨM! Götze đỡ ngực rồi vung chân trái vô-lê chéo góc tung lưới Romero! (1–0)",
          "dur": 600
        }
      ]
    }
  ],
  "cm-wc2018-fra-arg": [
    {
      "no": 1,
      "min": "13'",
      "scorer": "Antoine Griezmann (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "13'",
      "label": "Bàn 1 (13') · Griezmann 1–0 (Pen)",
      "summary": "Mbappé bứt tốc 70m từ sân nhà buộc Marcos Rojo phạm lỗi trong vòng cấm; Griezmann lạnh lùng mở tỉ số.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            26,
            42
          ],
          "to": [
            88,
            46
          ],
          "curve": [
            58,
            38
          ],
          "actor": "K. Mbappé",
          "desc": "CÚ NƯỚC RÚT 70M CHẤN ĐỘNG! Mbappé bỏ rơi 4 cầu thủ Argentina buộc Rojo phạm lỗi!",
          "dur": 860
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "A. Griezmann (11m)",
          "desc": "Griezmann sút chính giữa khung thành khi Armani đổ người sang phải! (1–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "41'",
      "scorer": "Ángel Di María",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "41'",
      "label": "Bàn 2 (41') · Di María 1–1",
      "summary": "Di María nhận bóng từ Banega rồi tung cú đại bác chân trái 30m găm thẳng góc chữ A gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            36,
            36
          ],
          "to": [
            28,
            44
          ],
          "actor": "É. Banega",
          "desc": "Banega chuyền ngang vào trung lộ nơi Di María hoàn toàn không bị kèm",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            28,
            44
          ],
          "to": [
            0.8,
            44.5
          ],
          "curve": [
            14,
            42
          ],
          "actor": "Á. Di María",
          "desc": "SIÊU PHẨM 30M! Di María nã đại bác chân trái găm thẳng góc cao khung thành Lloris! (1–1)",
          "dur": 660
        }
      ]
    },
    {
      "no": 3,
      "min": "48'",
      "scorer": "Gabriel Mercado",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "48'",
      "label": "Bàn 3 (48') · Mercado 1–2",
      "summary": "Messi xoay người sút chân trái trong vòng cấm, bóng chạm chân Gabriel Mercado đổi hướng làm Lloris bó tay.",
      "steps": [
        {
          "type": "shot",
          "from": [
            14,
            64
          ],
          "to": [
            8,
            52
          ],
          "actor": "L. Messi",
          "desc": "Messi xoay người sút chân trái chéo góc trong vòng cấm",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            8,
            52
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "G. Mercado",
          "desc": "Bóng chạm chân Gabriel Mercado đổi hướng hoàn toàn khiến Lloris bó tay! (1–2)",
          "dur": 500
        }
      ]
    },
    {
      "no": 4,
      "min": "57'",
      "scorer": "Benjamin Pavard",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "57'",
      "label": "Bàn 4 (57') · Pavard 2–2 (Siêu phẩm)",
      "summary": "Lucas Hernández tạt bóng sâu từ cánh trái để Benjamin Pavard tung cú vô-lê má ngoài chân phải đẹp nhất World Cup 2018.",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            86
          ],
          "to": [
            80,
            32
          ],
          "curve": [
            84,
            60
          ],
          "actor": "L. Hernández",
          "desc": "Lucas Hernández tạt bóng sâu vượt qua toàn bộ vòng cấm ra biên phải",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            80,
            32
          ],
          "to": [
            99.2,
            55.6
          ],
          "curve": [
            92,
            40
          ],
          "actor": "B. Pavard",
          "desc": "TUYỆT PHẨM BÀN THẮNG ĐẸP NHẤT GIẢI! Pavard vung má ngoài vẽ đường cong cháy lưới! (2–2)",
          "dur": 660
        }
      ]
    },
    {
      "no": 5,
      "min": "64'",
      "scorer": "Kylian Mbappé",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "64'",
      "label": "Bàn 5 (64') · Mbappé 3–2",
      "summary": "Mbappé nhận bóng bật ra trong vòng cấm, đảo chân đẩy sang trái rồi sút chìm cực căng hạ gục Armani.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            86,
            62
          ],
          "to": [
            91,
            56
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé khống chế cực nhanh, đảo chân qua hậu vệ Argentina trong không gian hẹp",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            91,
            56
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé sút chân trái cực mạnh dưới tay Armani đưa Pháp dẫn 3–2!",
          "dur": 540
        }
      ]
    },
    {
      "no": 6,
      "min": "68'",
      "scorer": "Kylian Mbappé",
      "side": "home",
      "scoreH": 4,
      "scoreA": 2,
      "tlMin": "68'",
      "label": "Bàn 6 (68') · Mbappé 4–2 (Cú đúp)",
      "summary": "Pháp phản công mẫu mực: Matuidi → Giroud chọc khe một chạm để Mbappé bứt tốc sút chéo góc hoàn tất cú đúp.",
      "steps": [
        {
          "type": "pass",
          "from": [
            54,
            66
          ],
          "to": [
            72,
            52
          ],
          "actor": "B. Matuidi",
          "desc": "Pháp chuyển trạng thái cực nhanh từ sân nhà lên cho Olivier Giroud",
          "dur": 560
        },
        {
          "type": "through",
          "from": [
            72,
            52
          ],
          "to": [
            88,
            36
          ],
          "actor": "O. Giroud",
          "desc": "Giroud thả bóng một chạm chuẩn xác vào đà chạy của Mbappé",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            88,
            36
          ],
          "to": [
            99.2,
            54.8
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé đặt lòng chéo góc hoàn hảo nâng tỉ số lên 4–2!",
          "dur": 560
        }
      ]
    },
    {
      "no": 7,
      "min": "90+3'",
      "scorer": "Sergio Agüero",
      "side": "away",
      "scoreH": 4,
      "scoreA": 3,
      "tlMin": "90+3'",
      "label": "Bàn 7 (90+3') · Agüero 4–3",
      "summary": "Messi treo bóng đầy cảm giác từ giữa sân để Sergio Agüero đánh đầu chuẩn xác rút ngắn 3–4 ở phút bù giờ.",
      "steps": [
        {
          "type": "cross",
          "from": [
            34,
            58
          ],
          "to": [
            9,
            48
          ],
          "curve": [
            20,
            50
          ],
          "actor": "L. Messi",
          "desc": "Messi phất bóng bổng điểm rơi chính xác vào khoảng trống sau hàng thủ Pháp",
          "dur": 680
        },
        {
          "type": "header",
          "from": [
            9,
            48
          ],
          "to": [
            0.8,
            46.2
          ],
          "actor": "S. Agüero",
          "desc": "Agüero đánh đầu góc xa rút ngắn tỉ số còn 3–4!",
          "dur": 560
        }
      ]
    }
  ],
  "cm-euro2024-final": [
    {
      "no": 1,
      "min": "47'",
      "scorer": "Nico Williams",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "47'",
      "label": "Bàn 1 (47') · Nico Williams 1–0",
      "summary": "Lamine Yamal đi bóng cắt vào trung lộ rồi chuyền dọn cỗ sang cánh trái để Nico Williams sút chéo góc mở tỉ số.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            68,
            22
          ],
          "to": [
            78,
            36
          ],
          "curve": [
            74,
            28
          ],
          "actor": "L. Yamal",
          "desc": "Lamine Yamal đi bóng cắt từ cánh phải vào trung lộ hút toàn bộ hàng thủ Anh",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            78,
            36
          ],
          "to": [
            87,
            64
          ],
          "actor": "L. Yamal",
          "desc": "Yamal chuyền sệt xuyên tuyến hoàn hảo cho Nico Williams băng lên bên trái",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            87,
            64
          ],
          "to": [
            99.2,
            45.6
          ],
          "actor": "N. Williams",
          "desc": "Nico Williams sút chân trái một chạm chéo góc hạ gục Pickford! (1–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "73'",
      "scorer": "Cole Palmer",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "73'",
      "label": "Bàn 2 (73') · Cole Palmer 1–1",
      "summary": "Saka chuyền vào vòng cấm cho Bellingham nhả lại tuyến hai để Cole Palmer cứa lòng chìm cực hiểm gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            24,
            78
          ],
          "to": [
            15,
            56
          ],
          "actor": "B. Saka",
          "desc": "Bukayo Saka căng ngang vào vòng cấm cho Jude Bellingham làm tường",
          "dur": 560
        },
        {
          "type": "pass",
          "from": [
            15,
            56
          ],
          "to": [
            22,
            48
          ],
          "actor": "J. Bellingham",
          "desc": "Bellingham nhả bóng một chạm cực vừa tầm cho Cole Palmer băng lên",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            22,
            48
          ],
          "to": [
            0.8,
            55.2
          ],
          "curve": [
            11,
            52
          ],
          "actor": "C. Palmer",
          "desc": "Cole Palmer cứa lòng chìm chân trái găm sát cột dọc đánh bại Unai Simón! (1–1)",
          "dur": 620
        }
      ]
    },
    {
      "no": 3,
      "min": "86'",
      "scorer": "Mikel Oyarzabal",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "86'",
      "label": "Bàn 3 (86') · Oyarzabal 2–1 (Vô địch)",
      "summary": "Oyarzabal mở bóng ra biên trái rồi tự mình băng vào đệm đường căng ngang chuẩn xác của Marc Cucurella ấn định 2–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            66,
            56
          ],
          "to": [
            84,
            84
          ],
          "actor": "M. Oyarzabal",
          "desc": "Oyarzabal đẩy bóng ra biên trái cho Cucurella rồi lao thẳng vào vòng 5m50",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            84,
            84
          ],
          "to": [
            93,
            50
          ],
          "actor": "M. Cucurella",
          "desc": "Marc Cucurella căng ngang tầm thấp loại bỏ cả Stones và Guéhi",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            93,
            50
          ],
          "to": [
            99.2,
            47
          ],
          "actor": "M. Oyarzabal",
          "desc": "Mikel Oyarzabal rướn người đệm bóng tinh tế mang về chiếc cúp EURO thứ 4 cho Tây Ban Nha! (2–1)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-euro2020-final": [
    {
      "no": 1,
      "min": "2'",
      "scorer": "Luke Shaw",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "2'",
      "label": "Bàn 1 (2') · Luke Shaw 0–1 (Phút 2)",
      "summary": "Harry Kane mở bóng sang phải cho Trippier tạt cột xa để Luke Shaw bắt vô-lê chân trái mở tỉ số ngay phút thứ 2.",
      "steps": [
        {
          "type": "pass",
          "from": [
            44,
            52
          ],
          "to": [
            20,
            84
          ],
          "actor": "H. Kane",
          "desc": "Harry Kane lùi sâu chuyền mở biên phải cực thoáng cho Kieran Trippier",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            20,
            84
          ],
          "to": [
            11,
            24
          ],
          "curve": [
            14,
            54
          ],
          "actor": "K. Trippier",
          "desc": "Trippier tạt bóng vượt qua toàn bộ hàng thủ Ý ra cột xa cho Luke Shaw",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            11,
            24
          ],
          "to": [
            0.8,
            45.2
          ],
          "actor": "L. Shaw",
          "desc": "Luke Shaw bắt vô-lê chân trái dội cột dọc bay vào lưới ngay giây 117! (0–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "67'",
      "scorer": "Leonardo Bonucci",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "67'",
      "label": "Bàn 2 (67') · Bonucci 1–1",
      "summary": "Từ quả phạt góc, Verratti đánh đầu bị Pickford đẩy dội cột dọc và Leonardo Bonucci ập vào đá bồi gỡ hòa 1–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            92,
            46
          ],
          "curve": [
            95,
            72
          ],
          "actor": "D. Berardi",
          "desc": "Ý đá phạt góc xoáy vào vòng cấm, Cristante đánh đầu nối cho Verratti",
          "dur": 620
        },
        {
          "type": "header",
          "from": [
            92,
            46
          ],
          "to": [
            97,
            52
          ],
          "actor": "M. Verratti",
          "desc": "Verratti đánh đầu bị Pickford đẩy dội cột dọc bật ra sát vạch vôi",
          "dur": 480
        },
        {
          "type": "shot",
          "from": [
            97,
            52
          ],
          "to": [
            99.2,
            51.5
          ],
          "actor": "L. Bonucci",
          "desc": "Leonardo Bonucci nhanh chân đá bồi tung lưới tuyển Anh gỡ hòa 1–1!",
          "dur": 480
        }
      ]
    }
  ],
  "cm-euro2004-final": [
    {
      "no": 1,
      "min": "57'",
      "scorer": "Angelos Charisteas",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "57'",
      "label": "Bàn 1 (57') · Charisteas 0–1 (Vô địch)",
      "summary": "Từ quả phạt góc duy nhất của Hy Lạp do Angelos Basinas thực hiện, Angelos Charisteas bật cao đánh đầu ghi bàn quyết định.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            9,
            50
          ],
          "curve": [
            5,
            74
          ],
          "actor": "A. Basinas",
          "desc": "Angelos Basinas đá phạt góc cực xoáy từ cánh phải vào giữa vòng 5m50",
          "dur": 680
        },
        {
          "type": "header",
          "from": [
            9,
            50
          ],
          "to": [
            0.8,
            47
          ],
          "actor": "A. Charisteas",
          "desc": "Charisteas bật cao vượt qua Costinha và thủ môn Ricardo đánh đầu lịch sử! (0–1)",
          "dur": 580
        }
      ]
    }
  ],
  "cm-copa2021-final": [
    {
      "no": 1,
      "min": "22'",
      "scorer": "Ángel Di María",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "22'",
      "label": "Bàn 1 (22') · Di María 0–1 (Lốp bóng)",
      "summary": "Rodrigo De Paul phất bóng 50m từ sân nhà, Di María khống chế tinh tế rồi lốp bóng điệu nghệ qua đầu Ederson.",
      "steps": [
        {
          "type": "through",
          "from": [
            58,
            56
          ],
          "to": [
            16,
            66
          ],
          "curve": [
            38,
            60
          ],
          "actor": "R. De Paul",
          "desc": "Rodrigo De Paul phất bóng dài 50m chuẩn xác qua đầu Renan Lodi!",
          "dur": 760
        },
        {
          "type": "shot",
          "from": [
            16,
            66
          ],
          "to": [
            0.8,
            47.5
          ],
          "curve": [
            8,
            55
          ],
          "actor": "Á. Di María",
          "desc": "TUYỆT TÁC! Di María đỡ bước một hoàn hảo rồi bấm bóng qua đầu Ederson tại Maracanã! (0–1)",
          "dur": 660
        }
      ]
    }
  ],
  "cm-copa2015-final": [],
  "cm-copa2024-final": [
    {
      "no": 1,
      "min": "112'",
      "scorer": "Lautaro Martínez",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "112'",
      "label": "Bàn 1 (112') · Lautaro 1–0 (Vô địch)",
      "summary": "Paredes cắt bóng giữa sân, Lo Celso chọc khe một chạm tinh tế để Lautaro Martínez bứt tốc sút căng ấn định 1–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            52,
            46
          ],
          "to": [
            64,
            44
          ],
          "actor": "L. Paredes",
          "desc": "Leandro Paredes xoạc bóng chuẩn xác rồi chuyền ngay cho Giovani Lo Celso",
          "dur": 560
        },
        {
          "type": "through",
          "from": [
            64,
            44
          ],
          "to": [
            87,
            38
          ],
          "actor": "G. Lo Celso",
          "desc": "Lo Celso chọc khe một chạm xé toang hàng thủ Colombia cho Lautaro Martínez!",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            87,
            38
          ],
          "to": [
            99.2,
            46.2
          ],
          "actor": "L. Martínez",
          "desc": "Lautaro Martínez sút căng xuyên qua tay Vargas ấn định chức vô địch Copa América thứ 16! (1–0)",
          "dur": 580
        }
      ]
    }
  ],
  "cm-ucl2008-final": [
    {
      "no": 1,
      "min": "26'",
      "scorer": "Cristiano Ronaldo",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "26'",
      "label": "Bàn 1 (26') · Ronaldo 1–0",
      "summary": "Wes Brown ngoặt sang chân trái tạt bóng chuẩn xác để Cristiano Ronaldo bật cao hơn Essien đánh đầu mở tỉ số 1–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            24
          ],
          "to": [
            82,
            16
          ],
          "actor": "P. Scholes",
          "desc": "Paul Scholes bật tường mở biên phải cho Wes Brown dâng cao",
          "dur": 540
        },
        {
          "type": "cross",
          "from": [
            82,
            16
          ],
          "to": [
            91,
            54
          ],
          "curve": [
            88,
            34
          ],
          "actor": "W. Brown",
          "desc": "Wes Brown ngoặt sang chân trái treo bóng điểm rơi hoàn hảo ra cột xa",
          "dur": 640
        },
        {
          "type": "header",
          "from": [
            91,
            54
          ],
          "to": [
            99.2,
            54.6
          ],
          "actor": "C. Ronaldo",
          "desc": "Ronaldo bật cao vượt trội đánh đầu cực hiểm hạ gục Petr Čech! (1–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "45'",
      "scorer": "Frank Lampard",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "45'",
      "label": "Bàn 2 (45') · Lampard 1–1",
      "summary": "Cú sút xa của Essien đổi hướng chạm hậu vệ, Frank Lampard băng vào đệm bóng tinh tế khi Van der Sar trượt chân.",
      "steps": [
        {
          "type": "shot",
          "from": [
            28,
            42
          ],
          "to": [
            13,
            46
          ],
          "actor": "M. Essien",
          "desc": "Essien sút xa chạm cả Vidić lẫn Ferdinand đổi hướng đầy bất ngờ",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            13,
            46
          ],
          "to": [
            0.8,
            52
          ],
          "actor": "F. Lampard",
          "desc": "Frank Lampard băng vào đệm bóng gọn gàng khi Van der Sar trượt chân! (1–1)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-ucl2020-barca-bayern": [
    {
      "no": 1,
      "min": "4'",
      "scorer": "Thomas Müller",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "4'",
      "label": "Bàn 1 (4') · Müller 0–1",
      "summary": "Perišić tạt vào cho Lewandowski làm tường một chạm để Thomas Müller sút chân trái hiểm hóc mở tỉ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            20,
            16
          ],
          "to": [
            13,
            48
          ],
          "actor": "I. Perišić",
          "desc": "Perišić căng ngang từ cánh trái vào trung lộ cho Lewandowski",
          "dur": 540
        },
        {
          "type": "pass",
          "from": [
            13,
            48
          ],
          "to": [
            15,
            55
          ],
          "actor": "R. Lewandowski",
          "desc": "Lewandowski nhả bóng một chạm cực ngọt cho Thomas Müller",
          "dur": 460
        },
        {
          "type": "shot",
          "from": [
            15,
            55
          ],
          "to": [
            0.8,
            54.5
          ],
          "actor": "T. Müller",
          "desc": "Müller tung cú vô-lê chân trái hiểm hóc hạ gục Ter Stegen! (0–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "7'",
      "scorer": "David Alaba (OG)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "7'",
      "label": "Bàn 2 (7') · Alaba (OG) 1–1",
      "summary": "Jordi Alba căng ngang mạnh từ biên trái khiến David Alaba phá bóng lỗi bay thẳng vào góc cao lưới nhà.",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            84
          ],
          "to": [
            90,
            52
          ],
          "actor": "J. Alba",
          "desc": "Jordi Alba căng ngang cực mạnh từ biên trái hướng tới Luis Suárez",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            90,
            52
          ],
          "to": [
            99.2,
            44.8
          ],
          "curve": [
            94,
            46
          ],
          "actor": "D. Alaba (OG)",
          "desc": "David Alaba rướn người phá bóng nhưng bóng lại bay cầu vồng vào góc cao lưới nhà! (1–1)",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "21'",
      "scorer": "Ivan Perišić",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "21'",
      "label": "Bàn 3 (21') · Perišić 1–2",
      "summary": "Gnabry pressing đoạt bóng rồi chuyền sang cánh trái để Ivan Perišić tung cú sút chéo góc cực căng nâng tỉ số 2–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            30,
            56
          ],
          "to": [
            15,
            24
          ],
          "actor": "S. Gnabry",
          "desc": "Gnabry cướp bóng của Sergi Roberto rồi mở bóng thoáng sang cánh trái",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            15,
            24
          ],
          "to": [
            0.8,
            54.6
          ],
          "actor": "I. Perišić",
          "desc": "Perišić sút chân trái uy lực xuyên qua tay Ter Stegen! (1–2)",
          "dur": 560
        }
      ]
    },
    {
      "no": 4,
      "min": "27'",
      "scorer": "Serge Gnabry",
      "side": "away",
      "scoreH": 1,
      "scoreA": 3,
      "tlMin": "27'",
      "label": "Bàn 4 (27') · Gnabry 1–3",
      "summary": "Leon Goretzka bấm bóng một chạm qua đầu hàng thủ Barça để Serge Gnabry băng xuống dứt điểm nâng tỉ số 3–1.",
      "steps": [
        {
          "type": "through",
          "from": [
            32,
            48
          ],
          "to": [
            11,
            66
          ],
          "curve": [
            22,
            54
          ],
          "actor": "L. Goretzka",
          "desc": "Goretzka bấm bóng một chạm tinh tế qua đầu Clement Lenglet",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            11,
            66
          ],
          "to": [
            0.8,
            46.2
          ],
          "actor": "S. Gnabry",
          "desc": "Serge Gnabry tì đè Lenglet rồi sút chìm góc xa nâng tỉ số 3–1!",
          "dur": 540
        }
      ]
    },
    {
      "no": 5,
      "min": "31'",
      "scorer": "Thomas Müller",
      "side": "away",
      "scoreH": 1,
      "scoreA": 4,
      "tlMin": "31'",
      "label": "Bàn 5 (31') · Müller 1–4",
      "summary": "Joshua Kimmich tạt bóng sớm từ cánh phải để Thomas Müller băng cắt cột gần đệm bóng hoàn tất cú đúp.",
      "steps": [
        {
          "type": "cross",
          "from": [
            16,
            84
          ],
          "to": [
            8,
            52
          ],
          "curve": [
            11,
            68
          ],
          "actor": "J. Kimmich",
          "desc": "Kimmich tạt bóng tầm thấp cực nhanh vào cột gần",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            8,
            52
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "T. Müller",
          "desc": "Müller băng cắt trước Lenglet đệm bóng cận thành nâng tỉ số 4–1 chỉ sau 31 phút!",
          "dur": 500
        }
      ]
    },
    {
      "no": 6,
      "min": "57'",
      "scorer": "Luis Suárez",
      "side": "home",
      "scoreH": 2,
      "scoreA": 4,
      "tlMin": "57'",
      "label": "Bàn 6 (57') · Suárez 2–4",
      "summary": "Luis Suárez nhận bóng từ Alba, ngoặt bóng loại bỏ Jérôme Boateng rồi cứa lòng chân trái rút ngắn 2–4.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            80
          ],
          "to": [
            84,
            54
          ],
          "actor": "J. Alba",
          "desc": "Jordi Alba chuyền cắt vào trung lộ cho Luis Suárez trước vòng cấm",
          "dur": 540
        },
        {
          "type": "dribble",
          "from": [
            84,
            54
          ],
          "to": [
            88,
            46
          ],
          "actor": "L. Suárez",
          "desc": "Suárez giả sút ngoặt bóng cực khéo đánh lừa Boateng",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            88,
            46
          ],
          "to": [
            99.2,
            54.4
          ],
          "actor": "L. Suárez",
          "desc": "Suárez đặt lòng chân trái vào góc xa hạ gục Neuer rút ngắn 2–4!",
          "dur": 560
        }
      ]
    },
    {
      "no": 7,
      "min": "63'",
      "scorer": "Joshua Kimmich",
      "side": "away",
      "scoreH": 2,
      "scoreA": 5,
      "tlMin": "63'",
      "label": "Bàn 7 (63') · Kimmich 2–5 (Davies solo)",
      "summary": "Alphonso Davies solo qua Nelson Semedo dọc biên ngang rồi căng ngang dọn cỗ để Joshua Kimmich đệm bóng nâng tỉ số 5–2.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            26,
            12
          ],
          "to": [
            6,
            22
          ],
          "curve": [
            14,
            10
          ],
          "actor": "A. Davies",
          "desc": "PHA SOLO ĐỂ ĐỜI! Alphonso Davies ngoặt bóng biến Semedo thành khán giả sát biên ngang!",
          "dur": 780
        },
        {
          "type": "pass",
          "from": [
            6,
            22
          ],
          "to": [
            7,
            52
          ],
          "actor": "A. Davies",
          "desc": "Davies căng ngang chuẩn xác vào vòng 5m50 cho Kimmich",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            7,
            52
          ],
          "to": [
            0.8,
            50.5
          ],
          "actor": "J. Kimmich",
          "desc": "Joshua Kimmich dễ dàng đệm bóng cận thành nâng tỉ số 5–2!",
          "dur": 480
        }
      ]
    },
    {
      "no": 8,
      "min": "82'",
      "scorer": "Robert Lewandowski",
      "side": "away",
      "scoreH": 2,
      "scoreA": 6,
      "tlMin": "82'",
      "label": "Bàn 8 (82') · Lewandowski 2–6",
      "summary": "Philippe Coutinho treo bóng chuẩn xác sang cột xa để Robert Lewandowski dễ dàng đánh đầu cận thành nâng tỉ số 6–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            14,
            22
          ],
          "to": [
            6,
            58
          ],
          "curve": [
            9,
            40
          ],
          "actor": "P. Coutinho",
          "desc": "Coutinho tạt bóng nhẹ nhàng qua đầu hàng thủ Barça ra cột xa",
          "dur": 600
        },
        {
          "type": "header",
          "from": [
            6,
            58
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "R. Lewandowski",
          "desc": "Lewandowski không bị ai kèm đánh đầu cận thành nâng tỉ số lên 6–2!",
          "dur": 500
        }
      ]
    },
    {
      "no": 9,
      "min": "85'",
      "scorer": "Philippe Coutinho",
      "side": "away",
      "scoreH": 2,
      "scoreA": 7,
      "tlMin": "85'",
      "label": "Bàn 9 (85') · Coutinho 2–7",
      "summary": "Müller chuyền bóng vào vòng cấm để Philippe Coutinho dứt điểm chân phải gọn gàng vào lưới đội bóng chủ quản.",
      "steps": [
        {
          "type": "pass",
          "from": [
            22,
            42
          ],
          "to": [
            12,
            34
          ],
          "actor": "T. Müller",
          "desc": "Thomas Müller chuyền ngang thoáng vào vòng cấm cho Coutinho",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            12,
            34
          ],
          "to": [
            0.8,
            46.5
          ],
          "actor": "P. Coutinho",
          "desc": "Coutinho sút chìm đánh bại Ter Stegen nâng tỉ số lên 7–2!",
          "dur": 520
        }
      ]
    },
    {
      "no": 10,
      "min": "89'",
      "scorer": "Philippe Coutinho",
      "side": "away",
      "scoreH": 2,
      "scoreA": 8,
      "tlMin": "89'",
      "label": "Bàn 10 (89') · Coutinho 2–8",
      "summary": "Lucas Hernández đánh đầu chuyền trong vòng cấm để Coutinho sút chân trái ấn định tỷ số kinh hoàng 8–2.",
      "steps": [
        {
          "type": "header",
          "from": [
            12,
            26
          ],
          "to": [
            7,
            46
          ],
          "actor": "L. Hernández",
          "desc": "Lucas Hernández đánh đầu chuyền ngang vào giữa vòng 5m50",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            7,
            46
          ],
          "to": [
            0.8,
            47
          ],
          "actor": "P. Coutinho",
          "desc": "Coutinho sút chân trái cận thành ấn định chiến thắng không tưởng 8–2 cho Bayern!",
          "dur": 500
        }
      ]
    }
  ],
  "cm-ucl2023-final": [
    {
      "no": 1,
      "min": "68'",
      "scorer": "Rodri",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "68'",
      "label": "Bàn 1 (68') · Rodri 1–0 (Vô địch)",
      "summary": "Akanji chọc khe cho Bernardo Silva căng ngược từ đáy biên phải để Rodri băng lên đặt lòng tuyến hai hạ gục Onana.",
      "steps": [
        {
          "type": "through",
          "from": [
            68,
            28
          ],
          "to": [
            92,
            24
          ],
          "actor": "M. Akanji",
          "desc": "Manuel Akanji bất ngờ tung đường chọc khe xé toang nách phải cho Bernardo Silva!",
          "dur": 620
        },
        {
          "type": "pass",
          "from": [
            92,
            24
          ],
          "to": [
            84,
            46
          ],
          "actor": "B. Silva",
          "desc": "Bernardo Silva trả ngược bóng chạm nhẹ hậu vệ Inter đúng đà Rodri băng lên",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            84,
            46
          ],
          "to": [
            99.2,
            54.8
          ],
          "actor": "Rodri",
          "desc": "VÀOOO! Rodri đặt lòng lòng trong chân phải xuyên qua rừng chân hạ gục Onana! (1–0)",
          "dur": 600
        }
      ]
    }
  ],
  "cm-ucl2013-final": [
    {
      "no": 1,
      "min": "60'",
      "scorer": "Mario Mandžukić",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "60'",
      "label": "Bàn 1 (60') · Mandžukić 0–1",
      "summary": "Ribéry chọc khe cho Robben thoát xuống đáy biên trái căng ngang để Mario Mandžukić đệm bóng vào lưới trống.",
      "steps": [
        {
          "type": "through",
          "from": [
            26,
            28
          ],
          "to": [
            8,
            24
          ],
          "actor": "F. Ribéry",
          "desc": "Franck Ribéry chọc khe thông minh vào khoảng trống cho Arjen Robben",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            8,
            24
          ],
          "to": [
            7,
            52
          ],
          "actor": "A. Robben",
          "desc": "Robben vượt qua Weidenfeller rồi căng ngang dọn cỗ vào giữa",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            7,
            52
          ],
          "to": [
            0.8,
            51
          ],
          "actor": "M. Mandžukić",
          "desc": "Mario Mandžukić dễ dàng đệm bóng vào lưới trống mở tỉ số 1–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "68'",
      "scorer": "İlkay Gündoğan (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "68'",
      "label": "Bàn 2 (68') · Gündoğan 1–1 (Pen)",
      "summary": "Dante phạm lỗi với Marco Reus trong vòng cấm; İlkay Gündoğan đánh lừa Manuel Neuer gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            78,
            54
          ],
          "to": [
            88,
            52
          ],
          "actor": "M. Reus",
          "desc": "Marco Reus xâm nhập vòng cấm bị Dante đá trúng bụng — Phạt đền!",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            54.8
          ],
          "actor": "İ. Gündoğan (11m)",
          "desc": "İlkay Gündoğan lạnh lùng đánh lừa Neuer gỡ hòa 1–1 cho Dortmund!",
          "dur": 560
        }
      ]
    },
    {
      "no": 3,
      "min": "89'",
      "scorer": "Arjen Robben",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "89'",
      "label": "Bàn 3 (89') · Robben 1–2 (Phút 89)",
      "summary": "Boateng phất bóng dài, Ribéry đánh gót tinh tế để Arjen Robben lách qua hai hậu vệ vẩy bóng nhẹ nhàng ấn định 2–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            46,
            56
          ],
          "to": [
            19,
            46
          ],
          "actor": "J. Boateng",
          "desc": "Jérôme Boateng phất bóng dài chuẩn xác lên cho Franck Ribéry",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            19,
            46
          ],
          "to": [
            14,
            48
          ],
          "actor": "F. Ribéry",
          "desc": "Ribéry che bóng rồi đánh gót cực kỳ tinh tế cho Arjen Robben băng lên",
          "dur": 500
        },
        {
          "type": "dribble",
          "from": [
            14,
            48
          ],
          "to": [
            9,
            50
          ],
          "actor": "A. Robben",
          "desc": "Robben lách cực nhanh qua khe giữa Hummels và Subotić",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            9,
            50
          ],
          "to": [
            0.8,
            54.4
          ],
          "actor": "A. Robben",
          "desc": "PHÚT 89 BẤT TỬ! Robben vẩy má trong chân trái tinh tế đánh bại Weidenfeller! (1–2)",
          "dur": 560
        }
      ]
    }
  ],
  "cm-ucl2007-final": [
    {
      "no": 1,
      "min": "45'",
      "scorer": "Filippo Inzaghi",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "45'",
      "label": "Bàn 1 (45') · Inzaghi 1–0",
      "summary": "Andrea Pirlo đá phạt thẳng, Filippo Inzaghi khéo léo đưa vai đổi hướng bóng khiến Pepe Reina bó tay.",
      "steps": [
        {
          "type": "shot",
          "from": [
            77,
            56
          ],
          "to": [
            88,
            52
          ],
          "actor": "A. Pirlo",
          "desc": "Andrea Pirlo tung cú đá phạt cực mạnh từ cự ly 22m xuyên qua hàng rào",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            88,
            52
          ],
          "to": [
            99.2,
            46
          ],
          "actor": "F. Inzaghi",
          "desc": "Bóng chạm vai Inzaghi đổi hướng hoàn toàn đánh lừa Pepe Reina! (1–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "82'",
      "scorer": "Filippo Inzaghi",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "82'",
      "label": "Bàn 2 (82') · Inzaghi 2–0 (Kaká kiến tạo)",
      "summary": "Kaká chọc khe thiên tài để Inzaghi phá bẫy việt vị, lừa qua Reina rồi nhẹ nhàng dứt điểm góc hẹp.",
      "steps": [
        {
          "type": "through",
          "from": [
            66,
            48
          ],
          "to": [
            88,
            38
          ],
          "actor": "Kaká",
          "desc": "Kaká tung đường chọc khe xé toang hàng thủ Liverpool cho Inzaghi!",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            88,
            38
          ],
          "to": [
            95,
            42
          ],
          "actor": "F. Inzaghi",
          "desc": "Inzaghi đẩy bóng tinh tế vượt qua thủ môn Pepe Reina",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            95,
            42
          ],
          "to": [
            99.2,
            47.5
          ],
          "actor": "F. Inzaghi",
          "desc": "Inzaghi dứt điểm gọn gàng góc hẹp nhân đôi cách biệt 2–0 cho AC Milan!",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "89'",
      "scorer": "Dirk Kuyt",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "89'",
      "label": "Bàn 3 (89') · Kuyt 2–1",
      "summary": "Từ quả phạt góc, Daniel Agger đánh đầu nối để Dirk Kuyt đánh đầu cận thành rút ngắn 1–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            10,
            42
          ],
          "curve": [
            5,
            22
          ],
          "actor": "J. Pennant",
          "desc": "Liverpool đá phạt góc từ cánh trái vào cột gần",
          "dur": 600
        },
        {
          "type": "header",
          "from": [
            10,
            42
          ],
          "to": [
            5,
            54
          ],
          "actor": "D. Agger",
          "desc": "Agger đánh đầu nối sang cột xa cho Dirk Kuyt",
          "dur": 460
        },
        {
          "type": "header",
          "from": [
            5,
            54
          ],
          "to": [
            0.8,
            53
          ],
          "actor": "D. Kuyt",
          "desc": "Dirk Kuyt đánh đầu cận thành rút ngắn 1–2 cho Liverpool!",
          "dur": 480
        }
      ]
    }
  ],
  "cm-elclasico-2017-2-3": [
    {
      "no": 1,
      "min": "28'",
      "scorer": "Casemiro",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "28'",
      "label": "Bàn 1 (28') · Casemiro 1–0",
      "summary": "Sergio Ramos dứt điểm dội cột dọc, Casemiro băng vào đệm bóng vào lưới trống mở tỉ số cho Real Madrid.",
      "steps": [
        {
          "type": "shot",
          "from": [
            91,
            46
          ],
          "to": [
            98,
            43.5
          ],
          "actor": "S. Ramos",
          "desc": "Marcelo tạt bóng để Ramos đệm bóng dội cột dọc bật ra",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            95,
            54
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "Casemiro",
          "desc": "Casemiro ập vào đệm bóng vào lưới trống mở tỉ số 1–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "33'",
      "scorer": "Lionel Messi",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "33'",
      "label": "Bàn 2 (33') · Messi 1–1",
      "summary": "Rakitić chuyền vào trung lộ, Messi ngoặt bóng loại bỏ Carvajal rồi sút chìm tinh tế gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            26,
            62
          ],
          "to": [
            16,
            52
          ],
          "actor": "I. Rakitić",
          "desc": "Rakitić nhả bóng vào trung lộ cho Lionel Messi",
          "dur": 520
        },
        {
          "type": "dribble",
          "from": [
            16,
            52
          ],
          "to": [
            11,
            46
          ],
          "actor": "L. Messi",
          "desc": "Messi ngoặt bóng ma thuật loại bỏ Carvajal trong vòng cấm",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            11,
            46
          ],
          "to": [
            0.8,
            54.2
          ],
          "actor": "L. Messi",
          "desc": "Messi dứt điểm chìm chân trái hạ gục Keylor Navas gỡ hòa 1–1!",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "73'",
      "scorer": "Ivan Rakitić",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "73'",
      "label": "Bàn 3 (73') · Rakitić 1–2",
      "summary": "Rakitić ngoặt bóng chân trái loại bỏ Toni Kroos rồi tung cú cứa lòng 22m găm góc xa nâng tỉ số 2–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            24,
            58
          ],
          "to": [
            21,
            48
          ],
          "actor": "I. Rakitić",
          "desc": "Rakitić đảo chân ngoặt sang chân trái loại bỏ hoàn toàn Toni Kroos",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            21,
            48
          ],
          "to": [
            0.8,
            44.6
          ],
          "curve": [
            10,
            45
          ],
          "actor": "I. Rakitić",
          "desc": "SIÊU PHẨM! Rakitić cứa lòng chân trái găm thẳng góc cao khung thành Navas! (1–2)",
          "dur": 640
        }
      ]
    },
    {
      "no": 4,
      "min": "85'",
      "scorer": "James Rodríguez",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "85'",
      "label": "Bàn 4 (85') · James 2–2",
      "summary": "Marcelo tạt bóng tầm thấp cực chuẩn từ cánh trái để James Rodríguez băng cắt đệm bóng cột gần gỡ hòa 2–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            84
          ],
          "to": [
            94,
            54
          ],
          "curve": [
            89,
            70
          ],
          "actor": "Marcelo",
          "desc": "Marcelo căng ngang chuẩn từng centimet từ biên trái vào cột gần",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            94,
            54
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "J. Rodríguez",
          "desc": "James Rodríguez băng cắt dứt điểm cận thành tung nóc lưới gỡ hòa 2–2!",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "90+2'",
      "scorer": "Lionel Messi",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "90+2'",
      "label": "Bàn 5 (90+2') · Messi 2–3 (Bàn thứ 500)",
      "summary": "Sergi Roberto bứt tốc 60m xuyên trung lộ, Jordi Alba trả ngược để Messi đặt lòng một chạm phút 90+2 ấn định 3–2.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            74,
            56
          ],
          "to": [
            32,
            46
          ],
          "curve": [
            54,
            48
          ],
          "actor": "S. Roberto",
          "desc": "CÚ NƯỚC RÚT 60M BẤT TỬ! Sergi Roberto vượt qua Modrić và Marcelo lao thẳng lên sân Real!",
          "dur": 820
        },
        {
          "type": "pass",
          "from": [
            32,
            46
          ],
          "to": [
            14,
            18
          ],
          "actor": "A. Gomes",
          "desc": "André Gomes mở bóng thoáng sang hành lang trái cho Jordi Alba",
          "dur": 540
        },
        {
          "type": "pass",
          "from": [
            14,
            18
          ],
          "to": [
            17,
            48
          ],
          "actor": "J. Alba",
          "desc": "Jordi Alba trả ngược đúng nhịp băng lên của Lionel Messi!",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            17,
            48
          ],
          "to": [
            0.8,
            45.6
          ],
          "actor": "L. Messi",
          "desc": "PHÚT 90+2! Messi cứa lòng một chạm găm góc gần ghi bàn thứ 500 cho Barça (2–3)!",
          "dur": 600
        }
      ]
    }
  ],
  "cm-bayern-wolfsburg-5-1-2015": [
    {
      "no": 1,
      "min": "26'",
      "scorer": "Daniel Caligiuri",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "26'",
      "label": "Bàn 1 (26') · Caligiuri 0–1",
      "summary": "Julian Draxler chuyển cánh sang phải để Daniel Caligiuri khống chế rồi sút cháy góc hẹp mở tỉ số cho Wolfsburg.",
      "steps": [
        {
          "type": "pass",
          "from": [
            38,
            42
          ],
          "to": [
            14,
            72
          ],
          "actor": "J. Draxler",
          "desc": "Draxler mở bóng chuẩn xác sang cánh phải cho Caligiuri",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            14,
            72
          ],
          "to": [
            0.8,
            54.2
          ],
          "actor": "D. Caligiuri",
          "desc": "Caligiuri sút cực căng góc hẹp đánh bại Manuel Neuer! (0–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "51'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "51'",
      "label": "Bàn 2 (51') · Lewandowski 1–1 (#1/5)",
      "summary": "Bàn 1/5 (51'): Bóng bật ra sau pha xâm nhập của Müller, Lewandowski nhanh chân đệm bóng gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            84,
            44
          ],
          "to": [
            92,
            50
          ],
          "actor": "T. Müller",
          "desc": "Müller xâm nhập vòng cấm, bóng bật ra đúng vị trí Lewandowski",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            92,
            50
          ],
          "to": [
            99.2,
            51
          ],
          "actor": "R. Lewandowski",
          "desc": "Bàn 1/5! Lewandowski dễ dàng đệm bóng cận thành gỡ hòa 1–1!",
          "dur": 480
        }
      ]
    },
    {
      "no": 3,
      "min": "52'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "52'",
      "label": "Bàn 3 (52') · Lewandowski 2–1 (#2/5)",
      "summary": "Bàn 2/5 (52'): Chỉ 60 giây sau, Lewandowski tung cú sút chìm 20m găm sát cột dọc đưa Bayern dẫn 2–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            62
          ],
          "to": [
            79,
            54
          ],
          "actor": "D. Costa",
          "desc": "Douglas Costa chuyền vào trung lộ trước vòng cấm cho Lewandowski",
          "dur": 500
        },
        {
          "type": "shot",
          "from": [
            79,
            54
          ],
          "to": [
            99.2,
            55.4
          ],
          "actor": "R. Lewandowski",
          "desc": "Bàn 2/5! Cú sút chìm hiểm hóc từ 20m chỉ 60 giây sau bàn mở màn! (2–1)",
          "dur": 580
        }
      ]
    },
    {
      "no": 4,
      "min": "55'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "55'",
      "label": "Bàn 4 (55') · Lewandowski 3–1 (#3/5 Hat-trick)",
      "summary": "Bàn 3/5 (55'): Sau 2 pha dứt điểm trúng cột và trúng Benaglio, Lewandowski sút bồi lần 3 hoàn tất hat-trick trong 3 phút 22 giây!",
      "steps": [
        {
          "type": "through",
          "from": [
            74,
            44
          ],
          "to": [
            90,
            48
          ],
          "actor": "T. Müller",
          "desc": "Müller chọc khe để Lewandowski đối mặt: cú sút đầu dội cột, cú thứ hai bật tay Benaglio!",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            93,
            52
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "R. Lewandowski",
          "desc": "Bàn 3/5! Hat-trick nhanh nhất lịch sử Bundesliga (3 phút 22 giây)! (3–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "57'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 4,
      "scoreA": 1,
      "tlMin": "57'",
      "label": "Bàn 5 (57') · Lewandowski 4–1 (#4/5 Poker)",
      "summary": "Bàn 4/5 (57'): Douglas Costa bứt tốc biên trái căng ngang để Lewandowski bắt vô-lê gọn gàng nâng tỉ số 4–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            74,
            84
          ],
          "to": [
            88,
            82
          ],
          "actor": "D. Costa",
          "desc": "Douglas Costa tăng tốc xé toang hành lang trái rồi căng ngang",
          "dur": 560
        },
        {
          "type": "pass",
          "from": [
            88,
            82
          ],
          "to": [
            90,
            48
          ],
          "actor": "D. Costa",
          "desc": "Đường căng ngang tầm trung chuẩn xác vào giữa vòng cấm",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            90,
            48
          ],
          "to": [
            99.2,
            46.5
          ],
          "actor": "R. Lewandowski",
          "desc": "Bàn 4/5! Lewandowski bắt vô-lê một chạm nâng tỉ số 4–1!",
          "dur": 520
        }
      ]
    },
    {
      "no": 6,
      "min": "60'",
      "scorer": "Robert Lewandowski",
      "side": "home",
      "scoreH": 5,
      "scoreA": 1,
      "tlMin": "60'",
      "label": "Bàn 6 (60') · Lewandowski 5–1 (#5/5 Siêu phẩm)",
      "summary": "Bàn 5/5 (60'): Mario Götze tạt bóng từ cánh phải để Lewandowski bay người cắt kéo vô-lê không tưởng hoàn tất 5 bàn trong 9 phút!",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            16
          ],
          "to": [
            86,
            48
          ],
          "curve": [
            85,
            32
          ],
          "actor": "M. Götze",
          "desc": "Mario Götze treo bóng từ hành lang phải vào mép vòng cấm",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            86,
            48
          ],
          "to": [
            99.2,
            55.2
          ],
          "curve": [
            93,
            51
          ],
          "actor": "R. Lewandowski",
          "desc": "BÀN 5/5 TRONG 8 PHÚT 59 GIÂY! Cú bay người vô-lê không tưởng khiến Pep Guardiola ôm đầu! (5–1)",
          "dur": 640
        }
      ]
    }
  ],
  "cm-mancity-leicester-1-3-2016": [
    {
      "no": 1,
      "min": "3'",
      "scorer": "Robert Huth",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "3'",
      "label": "Bàn 1 (3') · Huth 0–1",
      "summary": "Riyad Mahrez đá phạt xoáy từ cánh phải để trung vệ Robert Huth băng cắt đệm bóng mở tỉ số ngay phút thứ 3.",
      "steps": [
        {
          "type": "cross",
          "from": [
            18,
            86
          ],
          "to": [
            8,
            52
          ],
          "curve": [
            12,
            70
          ],
          "actor": "R. Mahrez",
          "desc": "Mahrez đá phạt treo bóng cực xoáy vào vòng 5m50 Man City",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            8,
            52
          ],
          "to": [
            0.8,
            52
          ],
          "actor": "R. Huth",
          "desc": "Robert Huth băng cắt đệm bóng cận thành mở tỉ số ngay phút thứ 3! (0–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "48'",
      "scorer": "Riyad Mahrez",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "48'",
      "label": "Bàn 2 (48') · Mahrez 0–2 (Solo)",
      "summary": "Kanté cướp bóng chuyền lên, Mahrez đảo chân loại bỏ Demichelis rồi sút chân phải cháy nóc lưới Joe Hart.",
      "steps": [
        {
          "type": "pass",
          "from": [
            36,
            52
          ],
          "to": [
            20,
            56
          ],
          "actor": "N. Kanté",
          "desc": "N'Golo Kanté đoạt bóng giữa sân rồi chọc lên cho Riyad Mahrez",
          "dur": 560
        },
        {
          "type": "dribble",
          "from": [
            20,
            56
          ],
          "to": [
            13,
            46
          ],
          "curve": [
            17,
            52
          ],
          "actor": "R. Mahrez",
          "desc": "Mahrez đảo chân ngoặt bóng cực dẻo đánh gục Demichelis ngã sõng soài!",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            13,
            46
          ],
          "to": [
            0.8,
            44.8
          ],
          "actor": "R. Mahrez",
          "desc": "SIÊU PHẨM! Mahrez sút chân phải găm thẳng góc cao khung thành Joe Hart! (0–2)",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "60'",
      "scorer": "Robert Huth",
      "side": "away",
      "scoreH": 0,
      "scoreA": 3,
      "tlMin": "60'",
      "label": "Bàn 3 (60') · Huth 0–3 (Cú đúp)",
      "summary": "Christian Fuchs đá phạt góc từ cánh trái để Robert Huth bật cao đánh đầu hiểm hóc vào góc xa nâng tỉ số 3–0.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            11,
            52
          ],
          "curve": [
            6,
            26
          ],
          "actor": "C. Fuchs",
          "desc": "Fuchs đá phạt góc cực chuẩn từ cánh trái vào trung lộ",
          "dur": 620
        },
        {
          "type": "header",
          "from": [
            11,
            52
          ],
          "to": [
            0.8,
            55.2
          ],
          "actor": "R. Huth",
          "desc": "Robert Huth bật cao đánh đầu cầu vồng vào góc xa lập cú đúp! (0–3)",
          "dur": 580
        }
      ]
    },
    {
      "no": 4,
      "min": "87'",
      "scorer": "Sergio Agüero",
      "side": "home",
      "scoreH": 1,
      "scoreA": 3,
      "tlMin": "87'",
      "label": "Bàn 4 (87') · Agüero 1–3",
      "summary": "Bersant Celina tạt bóng từ biên phải để Sergio Agüero đánh đầu rút ngắn 1–3 cho Man City.",
      "steps": [
        {
          "type": "cross",
          "from": [
            82,
            18
          ],
          "to": [
            91,
            48
          ],
          "curve": [
            87,
            32
          ],
          "actor": "D. Silva",
          "desc": "Man City treo bóng từ biên phải vào vòng cấm Leicester",
          "dur": 580
        },
        {
          "type": "header",
          "from": [
            91,
            48
          ],
          "to": [
            99.2,
            53.5
          ],
          "actor": "S. Agüero",
          "desc": "Sergio Agüero đánh đầu góc xa ghi bàn danh dự 1–3!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-leverkusen-bremen-5-0-2024": [
    {
      "no": 1,
      "min": "25'",
      "scorer": "Victor Boniface (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "25'",
      "label": "Bàn 1 (25') · Boniface 1–0 (Pen)",
      "summary": "Jonas Hofmann bị phạm lỗi trong vòng cấm; Victor Boniface thực hiện thành công quả phạt đền mở tỉ số.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            78,
            36
          ],
          "to": [
            88,
            44
          ],
          "actor": "J. Hofmann",
          "desc": "Hofmann xâm nhập vòng cấm bị hậu vệ Bremen đốn ngã — Phạt đền!",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            54.6
          ],
          "actor": "V. Boniface (11m)",
          "desc": "Victor Boniface lạnh lùng sút chìm góc trái mở tỉ số 1–0!",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "60'",
      "scorer": "Granit Xhaka",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "60'",
      "label": "Bàn 2 (60') · Xhaka 2–0 (Siêu phẩm)",
      "summary": "Victor Boniface nhả ngược tuyến hai để Granit Xhaka tung cú cứa lòng chân trái 25m găm góc cao nâng tỉ số 2–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            84,
            52
          ],
          "to": [
            77,
            48
          ],
          "actor": "V. Boniface",
          "desc": "Boniface xoay người nhả bóng tuyến hai cực vừa tầm cho Granit Xhaka",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            77,
            48
          ],
          "to": [
            99.2,
            55.5
          ],
          "curve": [
            89,
            53
          ],
          "actor": "G. Xhaka",
          "desc": "SIÊU PHẨM! Granit Xhaka cứa lòng chân trái 25m găm góc cao! (2–0)",
          "dur": 640
        }
      ]
    },
    {
      "no": 3,
      "min": "68'",
      "scorer": "Florian Wirtz",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "68'",
      "label": "Bàn 3 (68') · Wirtz 3–0",
      "summary": "Robert Andrich chuyền cho Florian Wirtz tung cú đại bác 25m găm thẳng nóc lưới Zetterer nâng tỉ số 3–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            44
          ],
          "to": [
            76,
            52
          ],
          "actor": "R. Andrich",
          "desc": "Andrich đẩy bóng lên trung lộ cho Florian Wirtz lấy đà",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            76,
            52
          ],
          "to": [
            99.2,
            45.2
          ],
          "curve": [
            88,
            48
          ],
          "actor": "F. Wirtz",
          "desc": "Wirtz nã đại bác sấm sét từ 25m găm thẳng nóc lưới! (3–0)",
          "dur": 620
        }
      ]
    },
    {
      "no": 4,
      "min": "83'",
      "scorer": "Florian Wirtz",
      "side": "home",
      "scoreH": 4,
      "scoreA": 0,
      "tlMin": "83'",
      "label": "Bàn 4 (83') · Wirtz 4–0",
      "summary": "Exequiel Palacios phất bóng dài từ sân nhà để Florian Wirtz thoát xuống đối mặt lạnh lùng nâng tỉ số 4–0.",
      "steps": [
        {
          "type": "through",
          "from": [
            46,
            52
          ],
          "to": [
            85,
            48
          ],
          "curve": [
            66,
            48
          ],
          "actor": "E. Palacios",
          "desc": "Palacios phất bóng dài xé toang hàng thủ Bremen cho Wirtz bứt tốc",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            85,
            48
          ],
          "to": [
            99.2,
            53.5
          ],
          "actor": "F. Wirtz",
          "desc": "Wirtz đặt lòng gọn gàng đánh bại Zetterer hoàn tất cú đúp! (4–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 5,
      "min": "90'",
      "scorer": "Florian Wirtz",
      "side": "home",
      "scoreH": 5,
      "scoreA": 0,
      "tlMin": "90'",
      "label": "Bàn 5 (90') · Wirtz 5–0 (Hat-trick)",
      "summary": "Álex Grimaldo chuyền ngang sang phải để Florian Wirtz sút chìm hoàn tất hat-trick và mở tiệc Đĩa Bạc tại BayArena.",
      "steps": [
        {
          "type": "pass",
          "from": [
            74,
            72
          ],
          "to": [
            88,
            44
          ],
          "actor": "Á. Grimaldo",
          "desc": "Grimaldo mở bóng ngang cực thoáng sang cánh phải cho Wirtz",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            88,
            44
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "F. Wirtz",
          "desc": "HAT-TRICK WIRTZ! 5–0 — Bayer Leverkusen vô địch Bundesliga lần đầu tiên trong lịch sử!",
          "dur": 560
        }
      ]
    }
  ],
  "cm-u23-2018-final": [
    {
      "no": 1,
      "min": "8'",
      "scorer": "Rustamjon Ashurmatov",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "8'",
      "label": "Bàn 1 (8') · Ashurmatov 0–1",
      "summary": "Khamdamov đá phạt góc giữa trời tuyết để Ashurmatov băng cắt đánh đầu góc gần mở tỉ số cho U23 Uzbekistan.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            8,
            46
          ],
          "curve": [
            5,
            24
          ],
          "actor": "D. Khamdamov",
          "desc": "Khamdamov đá phạt góc xoáy từ cánh trái giữa màn tuyết trắng",
          "dur": 620
        },
        {
          "type": "header",
          "from": [
            8,
            46
          ],
          "to": [
            0.8,
            46.8
          ],
          "actor": "R. Ashurmatov",
          "desc": "Ashurmatov lao vào đánh đầu cận thành mở tỉ số 1–0 cho Uzbekistan.",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "41'",
      "scorer": "Nguyễn Quang Hải",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "41'",
      "label": "Bàn 2 (41') · Quang Hải 1–1 (Cầu vồng trong tuyết)",
      "summary": "Đồng đội cào tuyết đặt bóng, Nguyễn Quang Hải vẽ đường cong chân trái bất tử găm góc chữ A gỡ hòa 1–1.",
      "steps": [
        {
          "type": "shot",
          "from": [
            80,
            44
          ],
          "to": [
            99.2,
            44.5
          ],
          "curve": [
            91,
            39
          ],
          "actor": "Nguyễn Quang Hải",
          "desc": "CẦU VỒNG TRONG TUYẾT! Quang Hải cứa lòng chân trái qua hàng rào găm thẳng góc cao khung thành Uzbekistan! (1–1)",
          "dur": 760
        }
      ]
    },
    {
      "no": 3,
      "min": "119'",
      "scorer": "Andrey Sidorov",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "119'",
      "label": "Bàn 3 (119') · Sidorov 1–2",
      "summary": "Từ quả phạt góc phút 119, tiền đạo vừa vào sân Andrey Sidorov băng vào đệm bóng cận thành ấn định 2–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            7,
            48
          ],
          "curve": [
            5,
            24
          ],
          "actor": "D. Khamdamov",
          "desc": "Quả phạt góc phút áp chót hiệp phụ của U23 Uzbekistan",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            7,
            48
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "A. Sidorov",
          "desc": "Andrey Sidorov đệm bóng cận thành ấn định 2–1 ngay phút 119.",
          "dur": 520
        }
      ]
    }
  ],
  "cm-u23-2018-iraq": [
    {
      "no": 1,
      "min": "12'",
      "scorer": "Nguyễn Công Phượng",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "12'",
      "label": "Bàn 1 (12') · Công Phượng 0–1",
      "summary": "Từ quả phạt góc, Phan Văn Đức tung người móc bóng kiến tạo để Nguyễn Công Phượng đệm cận thành mở tỉ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            11,
            56
          ],
          "curve": [
            6,
            76
          ],
          "actor": "Nguyễn Quang Hải",
          "desc": "Quang Hải treo bóng từ quả phạt góc vào cột xa",
          "dur": 600
        },
        {
          "type": "pass",
          "from": [
            11,
            56
          ],
          "to": [
            6,
            48
          ],
          "actor": "Phan Văn Đức",
          "desc": "Phan Văn Đức ngả người móc bóng chuyền ngược vào trước khung thành",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            6,
            48
          ],
          "to": [
            0.8,
            49
          ],
          "actor": "Nguyễn Công Phượng",
          "desc": "Công Phượng nhanh chân đệm bóng mở tỉ số 1–0 cho U23 Việt Nam!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "29'",
      "scorer": "Ayman Hussein (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "29'",
      "label": "Bàn 2 (29') · Ayman Hussein 1–1 (Pen)",
      "summary": "Ayman Hussein thực hiện thành công quả phạt đền gỡ hòa 1–1 cho U23 Iraq.",
      "steps": [
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            54.5
          ],
          "actor": "A. Hussein (11m)",
          "desc": "Ayman Hussein sút chìm vào góc trái gỡ hòa 1–1 cho Iraq.",
          "dur": 580
        }
      ]
    },
    {
      "no": 3,
      "min": "94'",
      "scorer": "Ayman Hussein",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "94'",
      "label": "Bàn 3 (94') · Ayman Hussein 2–1",
      "summary": "Từ quả phạt góc đầu hiệp phụ 1, Ayman Hussein bật cao đánh đầu đưa Iraq dẫn ngược 2–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            3.5
          ],
          "to": [
            91,
            50
          ],
          "curve": [
            94,
            26
          ],
          "actor": "B. Resan",
          "desc": "Iraq treo bóng phạt góc tầm cao vào vòng 5m50",
          "dur": 600
        },
        {
          "type": "header",
          "from": [
            91,
            50
          ],
          "to": [
            99.2,
            47
          ],
          "actor": "A. Hussein",
          "desc": "Ayman Hussein bật cao đánh đầu đưa U23 Iraq dẫn 2–1.",
          "dur": 540
        }
      ]
    },
    {
      "no": 4,
      "min": "108'",
      "scorer": "Phan Văn Đức",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "108'",
      "label": "Bàn 4 (108') · Phan Văn Đức 2–2",
      "summary": "Trong pha bóng lộn xộn sau quả phạt góc, Phan Văn Đức xoay người sút cực nhanh gỡ hòa 2–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            3.5
          ],
          "to": [
            9,
            52
          ],
          "curve": [
            5,
            26
          ],
          "actor": "Lương Xuân Trường",
          "desc": "Xuân Trường đá phạt góc khiến thủ môn Iraq đấm bóng thiếu dứt khoát",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            9,
            52
          ],
          "to": [
            0.8,
            53.5
          ],
          "actor": "Phan Văn Đức",
          "desc": "VÀO! Phan Văn Đức xoay người sút nhanh như chớp gỡ hòa 2–2!",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "112'",
      "scorer": "Hà Đức Chinh",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "112'",
      "label": "Bàn 5 (112') · Hà Đức Chinh 2–3",
      "summary": "Xuân Trường đá phạt góc chuẩn xác để Hà Đức Chinh đánh đầu ngược đưa U23 Việt Nam dẫn ngược 3–2!",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            9,
            50
          ],
          "curve": [
            5,
            74
          ],
          "actor": "Lương Xuân Trường",
          "desc": "Xuân Trường tiếp tục đá phạt góc điểm rơi cực chuẩn từ cánh phải",
          "dur": 620
        },
        {
          "type": "header",
          "from": [
            9,
            50
          ],
          "to": [
            0.8,
            45.8
          ],
          "actor": "Hà Đức Chinh",
          "desc": "VỠ ÒA! Hà Đức Chinh bật cao đánh đầu ngược nâng tỉ số 3–2 cho U23 Việt Nam!",
          "dur": 560
        }
      ]
    },
    {
      "no": 6,
      "min": "116'",
      "scorer": "Alaa Mhawi",
      "side": "home",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "116'",
      "label": "Bàn 6 (116') · Alaa Mhawi 3–3",
      "summary": "Alaa Mhawi nhận bóng trong vòng cấm rồi tung cú sút chéo góc căng gỡ hòa 3–3 đưa trận đấu vào luân lưu.",
      "steps": [
        {
          "type": "pass",
          "from": [
            78,
            62
          ],
          "to": [
            88,
            60
          ],
          "actor": "B. Resan",
          "desc": "Iraq dồn toàn lực nhồi bóng vào vòng cấm phút 116",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            88,
            60
          ],
          "to": [
            99.2,
            46.2
          ],
          "actor": "A. Mhawi",
          "desc": "Alaa Mhawi sút chéo góc cực mạnh gỡ hòa 3–3!",
          "dur": 560
        }
      ]
    }
  ],
  "cm-seagames31-final": [
    {
      "no": 1,
      "min": "83'",
      "scorer": "Nhâm Mạnh Dũng",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "83'",
      "label": "Bàn 1 (83') · Nhâm Mạnh Dũng 1–0 (HCV)",
      "summary": "Phan Tuấn Tài tạt bóng như đặt từ cánh trái để Nhâm Mạnh Dũng đánh đầu ngược găm góc chữ A hạ gục Kawin.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            68,
            84
          ],
          "to": [
            82,
            86
          ],
          "actor": "Phan Tuấn Tài",
          "desc": "Phan Tuấn Tài dâng cao bên hành lang trái lấy đà tạt bóng dưới trời mưa Mỹ Đình",
          "dur": 600
        },
        {
          "type": "cross",
          "from": [
            82,
            86
          ],
          "to": [
            89,
            52
          ],
          "curve": [
            86,
            68
          ],
          "actor": "Phan Tuấn Tài",
          "desc": "Đường tạt chân trái điểm rơi hoàn hảo vào giữa vòng cấm U23 Thái Lan",
          "dur": 640
        },
        {
          "type": "header",
          "from": [
            89,
            52
          ],
          "to": [
            99.2,
            44.5
          ],
          "curve": [
            94,
            46
          ],
          "actor": "Nhâm Mạnh Dũng",
          "desc": "SIÊU PHẨM ĐÁNH ĐẦU NGƯỢC! Nhâm Mạnh Dũng lái bóng găm góc chữ A bảo vệ HCV SEA Games! (1–0)",
          "dur": 620
        }
      ]
    }
  ],
  "cm-copa2004-final": [
    {
      "no": 1,
      "min": "21'",
      "scorer": "Kily González (Pen)",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "21'",
      "label": "Bàn 1 (21') · Kily González 0–1",
      "summary": "Lucho González bị Luisão phạm lỗi trong vòng cấm; Kily González sút phạt đền căng mở tỷ số cho Argentina.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            26,
            66
          ],
          "to": [
            14,
            60
          ],
          "actor": "L. González",
          "desc": "Lucho González đột phá vào vòng cấm bị Luisão phạm lỗi — Phạt đền!",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            45.4
          ],
          "actor": "Kily González (11m)",
          "desc": "Kily González sút chân trái uy lực vào góc thấp! (0–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "45+1'",
      "scorer": "Luisão",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "45+1'",
      "label": "Bàn 2 (45+1') · Luisão 1–1",
      "summary": "Đội trưởng Alex treo bóng chuẩn xác từ chấm đá phạt để trung vệ Luisão bật cao đánh đầu gỡ hòa 1–1.",
      "steps": [
        {
          "type": "cross",
          "from": [
            70,
            22
          ],
          "to": [
            91,
            46
          ],
          "actor": "Alex (C)",
          "desc": "Alex treo bóng xoáy từ quả đá phạt bên cánh phải vào vòng cấm",
          "dur": 740,
          "curve": [
            82,
            26
          ]
        },
        {
          "type": "shot",
          "from": [
            91,
            46
          ],
          "to": [
            99.2,
            54.2
          ],
          "actor": "Luisão",
          "desc": "Luisão bật cao hơn toàn bộ hàng thủ Argentina đánh đầu găm góc xa! (1–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "87'",
      "scorer": "César Delgado",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "87'",
      "label": "Bàn 3 (87') · Delgado 1–2",
      "summary": "Bóng bật ra từ pha phá bóng của hàng thủ Brazil, César Delgado tung cú sút chéo góc hiểm hóc tưởng chừng định đoạt chung kết.",
      "steps": [
        {
          "type": "cross",
          "from": [
            22,
            18
          ],
          "to": [
            11,
            46
          ],
          "actor": "C. Tevez",
          "desc": "Tevez căng ngang gây hỗn loạn trong vòng cấm Brazil",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            13,
            64
          ],
          "to": [
            0.8,
            44.8
          ],
          "actor": "C. Delgado",
          "desc": "Delgado băng vào tung cú vô-lê chéo góc hiểm hóc! (1–2)",
          "dur": 560
        }
      ]
    },
    {
      "no": 4,
      "min": "90+3'",
      "scorer": "Adriano",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "90+3'",
      "label": "Bàn 4 (90+3') · Adriano 2–2",
      "summary": "Khoảnh khắc bất tử phút 90+3: Adriano đỡ bóng trên không giữa vòng vây 3 hậu vệ rồi xoay người vô-lê chân trái cháy lưới!",
      "steps": [
        {
          "type": "cross",
          "from": [
            66,
            76
          ],
          "to": [
            87,
            48
          ],
          "actor": "Diego",
          "desc": "Diego câu bóng dài vào vòng cấm Argentina ở phút bù giờ cuối cùng",
          "dur": 760,
          "curve": [
            78,
            66
          ]
        },
        {
          "type": "dribble",
          "from": [
            87,
            48
          ],
          "to": [
            89,
            46
          ],
          "actor": "Adriano",
          "desc": "Adriano tì đè đỡ bóng trên không xoay người 180 độ giữa 3 hậu vệ",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            89,
            46
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "Adriano",
          "desc": "Cú vô-lê chân trái như búa bổ xé toang mành lưới Abbondanzieri! (2–2)",
          "dur": 500
        }
      ]
    }
  ],
  "cm-copa2016-final": [],
  "cm-copa1999-arg-col": [
    {
      "no": 1,
      "min": "10'",
      "scorer": "Iván Córdoba (Pen)",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "10'",
      "label": "Bàn 1 (10') · Córdoba 0–1",
      "summary": "Trung vệ Iván Córdoba lạnh lùng sút phạt đền mở tỷ số ngay sau khi Palermo đá hỏng quả 11m đầu tiên.",
      "steps": [
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            54.8
          ],
          "actor": "I. Córdoba (11m)",
          "desc": "Iván Córdoba sút chìm quyết đoán đánh bại Germán Burgos! (0–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "79'",
      "scorer": "Edwin Congo",
      "side": "away",
      "scoreH": 0,
      "scoreA": 2,
      "tlMin": "79'",
      "label": "Bàn 2 (79') · Congo 0–2",
      "summary": "Chỉ 3 phút sau quả phạt đền hỏng thứ hai của Palermo, Colombia phản công chớp nhoáng nhân đôi cách biệt.",
      "steps": [
        {
          "type": "pass",
          "from": [
            52,
            44
          ],
          "to": [
            24,
            64
          ],
          "actor": "J. Lozano",
          "desc": "Lozano chọc khe phản công đánh thẳng vào khoảng trống sau lưng hàng thủ 3 người Argentina",
          "dur": 680
        },
        {
          "type": "dribble",
          "from": [
            24,
            64
          ],
          "to": [
            13,
            58
          ],
          "actor": "E. Congo",
          "desc": "Edwin Congo bứt tốc vượt qua hậu vệ đối mặt thủ môn",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            13,
            58
          ],
          "to": [
            0.8,
            45.6
          ],
          "actor": "E. Congo",
          "desc": "Congo dứt điểm gọn gàng nhân đôi cách biệt! (0–2)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "87'",
      "scorer": "Johnnier Montaño",
      "side": "away",
      "scoreH": 0,
      "scoreA": 3,
      "tlMin": "87'",
      "label": "Bàn 3 (87') · Montaño 0–3",
      "summary": "Thần đồng 16 tuổi Johnnier Montaño đi bóng kỹ thuật ấn định chiến thắng 3–0 lịch sử cho Colombia.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            30,
            38
          ],
          "to": [
            15,
            48
          ],
          "actor": "J. Montaño",
          "desc": "Tài năng trẻ 16 tuổi Montaño lắt léo loại bỏ 2 hậu vệ Argentina",
          "dur": 740,
          "curve": [
            22,
            40
          ]
        },
        {
          "type": "shot",
          "from": [
            15,
            48
          ],
          "to": [
            0.8,
            54.2
          ],
          "actor": "J. Montaño",
          "desc": "Cú sút chân trái hiểm hóc ấn định chiến thắng 3–0! (0–3)",
          "dur": 540
        }
      ]
    }
  ],
  "cm-euro2000-yug-esp": [
    {
      "no": 1,
      "min": "30'",
      "scorer": "Savo Milošević",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "30'",
      "label": "Bàn 1 (30') · Milošević 1–0",
      "summary": "Ljubinko Drulović tạt bóng chuẩn xác từ biên trái để Savo Milošević bật cao đánh đầu mở tỷ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            80,
            86
          ],
          "to": [
            92,
            48
          ],
          "actor": "L. Drulović",
          "desc": "Drulović bứt tốc bên biên trái tạt bóng chuẩn xác vào vòng 5m50",
          "dur": 720,
          "curve": [
            88,
            72
          ]
        },
        {
          "type": "shot",
          "from": [
            92,
            48
          ],
          "to": [
            99.2,
            54.2
          ],
          "actor": "S. Milošević",
          "desc": "Milošević đánh đầu cận thành đánh bại Cañizares! (1–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "38'",
      "scorer": "Alfonso",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "38'",
      "label": "Bàn 2 (38') · Alfonso 1–1",
      "summary": "Raúl chọc khe tinh tế để Alfonso băng xuống dứt điểm chéo góc san bằng tỷ số 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            34,
            54
          ],
          "to": [
            16,
            42
          ],
          "actor": "Raúl (C)",
          "desc": "Raúl xoay người chọc khe xé toang hàng thủ Nam Tư",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            16,
            42
          ],
          "to": [
            0.8,
            54.5
          ],
          "actor": "Alfonso",
          "desc": "Alfonso dứt điểm một chạm chéo góc gỡ hòa! (1–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "50'",
      "scorer": "Dejan Govedarica",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "50'",
      "label": "Bàn 3 (50') · Govedarica 2–1",
      "summary": "Drulović nhả bóng tuyến hai để cầu thủ vào sân thay người Govedarica sút xa sấm sét tung nóc lưới.",
      "steps": [
        {
          "type": "pass",
          "from": [
            82,
            82
          ],
          "to": [
            76,
            56
          ],
          "actor": "L. Drulović",
          "desc": "Drulović trả ngược tuyến hai cho Govedarica",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            76,
            56
          ],
          "to": [
            99.2,
            44.8
          ],
          "actor": "D. Govedarica",
          "desc": "Cú sút xa như đại bác găm thẳng nóc lưới! (2–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 4,
      "min": "51'",
      "scorer": "Pedro Munitis",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "51'",
      "label": "Bàn 4 (51') · Munitis 2–2",
      "summary": "Chỉ 1 phút sau bàn thua, Pedro Munitis đi bóng từ biên trái rồi cứa lòng chân phải tuyệt đẹp vào góc xa.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            28,
            20
          ],
          "to": [
            19,
            36
          ],
          "actor": "P. Munitis",
          "desc": "Munitis cắt vào trung lộ từ cánh trái tạo góc sút",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            19,
            36
          ],
          "to": [
            0.8,
            55.4
          ],
          "actor": "P. Munitis",
          "desc": "Siêu phẩm cứa lòng chân phải găm góc cao! (2–2)",
          "dur": 560,
          "curve": [
            10,
            48
          ]
        }
      ]
    },
    {
      "no": 5,
      "min": "75'",
      "scorer": "Slobodan Komljenović",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "75'",
      "label": "Bàn 5 (75') · Komljenović 3–2",
      "summary": "Dù chơi thiếu người, Nam Tư vẫn vượt lên 3–2 sau quả đá phạt của Mihajlović để Komljenović đệm bóng cận thành.",
      "steps": [
        {
          "type": "cross",
          "from": [
            74,
            20
          ],
          "to": [
            93,
            52
          ],
          "actor": "S. Mihajlović",
          "desc": "Mihajlović treo bóng khó chịu từ quả đá phạt biên phải",
          "dur": 700,
          "curve": [
            84,
            30
          ]
        },
        {
          "type": "shot",
          "from": [
            93,
            52
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "S. Komljenović",
          "desc": "Komljenović nhanh chân đệm bóng cận thành nâng tỷ số 3–2!",
          "dur": 500
        }
      ]
    },
    {
      "no": 6,
      "min": "90+4'",
      "scorer": "Gaizka Mendieta (Pen)",
      "side": "away",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "90+4'",
      "label": "Bàn 6 (90+4') · Mendieta 3–3",
      "summary": "Phút bù giờ thứ 4, Abelardo kiếm phạt đền và chuyên gia sút 11m Mendieta lạnh lùng gỡ hòa 3–3.",
      "steps": [
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            45.2
          ],
          "actor": "G. Mendieta (11m)",
          "desc": "Mendieta sút phạt đền chính xác thắp lên hy vọng phút 90+4! (3–3)",
          "dur": 560
        }
      ]
    },
    {
      "no": 7,
      "min": "90+5'",
      "scorer": "Alfonso",
      "side": "away",
      "scoreH": 3,
      "scoreA": 4,
      "tlMin": "90+5'",
      "label": "Bàn 7 (90+5') · Alfonso 3–4",
      "summary": "Chỉ 40 giây sau, Pep Guardiola bấm bóng dài, Urzáiz làm tường bằng đầu để Alfonso bắt vô-lê chân trái ấn định 4–3!",
      "steps": [
        {
          "type": "pass",
          "from": [
            44,
            52
          ],
          "to": [
            14,
            58
          ],
          "actor": "P. Guardiola",
          "desc": "Guardiola bấm bóng dài vào vòng cấm Nam Tư",
          "dur": 720,
          "curve": [
            28,
            60
          ]
        },
        {
          "type": "pass",
          "from": [
            14,
            58
          ],
          "to": [
            13,
            44
          ],
          "actor": "I. Urzáiz",
          "desc": "Urzáiz bật cao đánh đầu nhả bóng đúng tầm chân trái Alfonso",
          "dur": 520
        },
        {
          "type": "shot",
          "from": [
            13,
            44
          ],
          "to": [
            0.8,
            45.5
          ],
          "actor": "Alfonso",
          "desc": "CÚ VÔ-LÊ CHÂN TRÁI PHÚT 90+5! Tây Ban Nha thắng ngược 4–3 không tưởng!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-euro2020-fra-sui": [
    {
      "no": 1,
      "min": "15'",
      "scorer": "Haris Seferović",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "15'",
      "label": "Bàn 1 (15') · Seferović 0–1",
      "summary": "Steven Zuber tạt bóng chuẩn xác từ biên trái để Haris Seferović đè mặt Lenglet đánh đầu mở tỷ số.",
      "steps": [
        {
          "type": "cross",
          "from": [
            20,
            16
          ],
          "to": [
            9,
            52
          ],
          "actor": "S. Zuber",
          "desc": "Zuber tạt bóng cuộn từ cánh trái vào vòng cấm Pháp",
          "dur": 700,
          "curve": [
            14,
            30
          ]
        },
        {
          "type": "shot",
          "from": [
            9,
            52
          ],
          "to": [
            0.8,
            45.4
          ],
          "actor": "H. Seferović",
          "desc": "Seferović bật cao đánh đầu hạ gục Lloris! (0–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "57'",
      "scorer": "Karim Benzema",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "57'",
      "label": "Bàn 2 (57') · Benzema 1–1",
      "summary": "Ngay sau khi Lloris cản 11m, Mbappé chọc khe để Benzema đỡ gót tinh tế rồi sút góc xa gỡ hòa 1–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            72,
            62
          ],
          "to": [
            88,
            52
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé chọc khe xé toang hàng thủ Thụy Sĩ",
          "dur": 620
        },
        {
          "type": "dribble",
          "from": [
            88,
            52
          ],
          "to": [
            91,
            48
          ],
          "actor": "K. Benzema",
          "desc": "Benzema giật gót khống chế bước một siêu hạng loại bỏ Sommer",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            91,
            48
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "K. Benzema",
          "desc": "Benzema gẩy bóng nhẹ nhàng vào lưới! (1–1)",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "59'",
      "scorer": "Karim Benzema",
      "side": "home",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "59'",
      "label": "Bàn 3 (59') · Benzema 2–1",
      "summary": "Chỉ 105 giây sau, Mbappé đánh gót cho Griezmann lốp bóng chạm Sommer, Benzema đánh đầu bồi nâng 2–1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            78,
            58
          ],
          "to": [
            88,
            42
          ],
          "actor": "K. Mbappé",
          "desc": "Mbappé đánh gót tinh tế cho Griezmann băng xuống",
          "dur": 580
        },
        {
          "type": "pass",
          "from": [
            88,
            42
          ],
          "to": [
            95,
            52
          ],
          "actor": "A. Griezmann",
          "desc": "Griezmann lốp bóng qua Sommer chạm tay thủ môn rơi đúng cột xa",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            95,
            52
          ],
          "to": [
            99.2,
            52
          ],
          "actor": "K. Benzema",
          "desc": "Benzema đánh đầu cận thành hoàn tất cú đúp trong 105 giây! (2–1)",
          "dur": 480
        }
      ]
    },
    {
      "no": 4,
      "min": "75'",
      "scorer": "Paul Pogba",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "75'",
      "label": "Bàn 4 (75') · Pogba 3–1",
      "summary": "Paul Pogba tung siêu phẩm cứa lòng chân phải từ cự ly 25m găm thẳng góc chữ A không thể cản phá.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            68,
            54
          ],
          "to": [
            74,
            52
          ],
          "actor": "P. Pogba",
          "desc": "Pogba đi bóng vài nhịp trước vòng cấm tạo không gian dứt điểm",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            74,
            52
          ],
          "to": [
            99.2,
            44.2
          ],
          "actor": "P. Pogba",
          "desc": "SIÊU PHẨM CỨA LÒNG GÓC CHỮ A TỪ 25M! (3–1)",
          "dur": 580,
          "curve": [
            88,
            40
          ]
        }
      ]
    },
    {
      "no": 5,
      "min": "81'",
      "scorer": "Haris Seferović",
      "side": "away",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "81'",
      "label": "Bàn 5 (81') · Seferović 3–2",
      "summary": "Kevin Mbabu tạt bóng từ biên phải để Seferović bật cao đánh đầu rút ngắn 2–3, thắp lại hy vọng.",
      "steps": [
        {
          "type": "cross",
          "from": [
            18,
            84
          ],
          "to": [
            9,
            48
          ],
          "actor": "K. Mbabu",
          "desc": "Mbabu treo bóng sớm từ biên phải vào giữa vòng cấm",
          "dur": 700,
          "curve": [
            12,
            70
          ]
        },
        {
          "type": "shot",
          "from": [
            9,
            48
          ],
          "to": [
            0.8,
            54.2
          ],
          "actor": "H. Seferović",
          "desc": "Seferović đánh đầu hiểm hóc hoàn tất cú đúp! (3–2)",
          "dur": 520
        }
      ]
    },
    {
      "no": 6,
      "min": "90'",
      "scorer": "Mario Gavranović",
      "side": "away",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "90'",
      "label": "Bàn 6 (90') · Gavranović 3–3",
      "summary": "Granit Xhaka cướp bóng từ Pogba rồi chọc khe mẫu mực để Gavranović ngoặt bóng loại Kimpembe gỡ hòa 3–3 phút 90!",
      "steps": [
        {
          "type": "pass",
          "from": [
            46,
            50
          ],
          "to": [
            19,
            56
          ],
          "actor": "G. Xhaka (C)",
          "desc": "Xhaka cướp bóng ở giữa sân và chọc khe xé toang hàng thủ Pháp",
          "dur": 680
        },
        {
          "type": "dribble",
          "from": [
            19,
            56
          ],
          "to": [
            15,
            50
          ],
          "actor": "M. Gavranović",
          "desc": "Gavranović ngoặt bóng loại bỏ Kimpembe ngay trước vòng cấm",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            15,
            50
          ],
          "to": [
            0.8,
            45.4
          ],
          "actor": "M. Gavranović",
          "desc": "Cú sút chìm lạnh lùng gỡ hòa 3–3 ở phút 90! (3–3)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-wc1998-arg-eng": [
    {
      "no": 1,
      "min": "6'",
      "scorer": "Gabriel Batistuta (Pen)",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "6'",
      "label": "Bàn 1 (6') · Batistuta 1–0",
      "summary": "Seaman phạm lỗi với Simeone; \"Vua sư tử\" Batistuta sút phạt đền cực mạnh mở tỷ số.",
      "steps": [
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            54.4
          ],
          "actor": "G. Batistuta (11m)",
          "desc": "Batistuta sút căng chìm góc trái dù Seaman đoán đúng hướng! (1–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 2,
      "min": "10'",
      "scorer": "Alan Shearer (Pen)",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "10'",
      "label": "Bàn 2 (10') · Shearer 1–1",
      "summary": "Michael Owen bứt tốc kiếm phạt đền và đội trưởng Alan Shearer sút như búa bổ gỡ hòa 1–1.",
      "steps": [
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            55.2
          ],
          "actor": "A. Shearer (11m)",
          "desc": "Shearer nã đại bác vào góc cao gỡ hòa 1–1! (1–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "16'",
      "scorer": "Michael Owen",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "16'",
      "label": "Bàn 3 (16') · Owen 1–2",
      "summary": "Siêu phẩm solo 50m để đời của thần đồng 18 tuổi Michael Owen vượt qua Chamot và Ayala rồi sút cháy lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            66
          ],
          "to": [
            44,
            54
          ],
          "actor": "D. Beckham",
          "desc": "Beckham chuyền dài chuẩn xác cho Owen bứt tốc từ giữa sân",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            44,
            54
          ],
          "to": [
            14,
            56
          ],
          "actor": "M. Owen",
          "desc": "Thần đồng 18 tuổi tăng tốc vượt qua Chamot rồi ngoặt loại Ayala cực đỉnh!",
          "dur": 860,
          "curve": [
            26,
            62
          ]
        },
        {
          "type": "shot",
          "from": [
            14,
            56
          ],
          "to": [
            0.8,
            45.2
          ],
          "actor": "M. Owen",
          "desc": "Cú sút chân phải găm thẳng góc cao đánh bại Carlos Roa! (1–2)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "45+1'",
      "scorer": "Javier Zanetti",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "45+1'",
      "label": "Bàn 4 (45+1') · Zanetti 2–2",
      "summary": "Bài đá phạt kinh điển nhất lịch sử World Cup: Batistuta làm động tác giả, Verón chuyền sệt qua hàng rào cho Zanetti xoay người sút tung nóc lưới!",
      "steps": [
        {
          "type": "pass",
          "from": [
            77,
            56
          ],
          "to": [
            88,
            38
          ],
          "actor": "J. S. Verón",
          "desc": "Batistuta chạy qua bóng đánh lừa hàng rào, Verón chuyền sệt cho Zanetti đứng tách riêng",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            88,
            38
          ],
          "to": [
            99.2,
            44.5
          ],
          "actor": "J. Zanetti",
          "desc": "Zanetti đỡ một nhịp rồi sút chân trái cháy nóc lưới Seaman! (2–2)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-wc1930-final": [
    {
      "no": 1,
      "min": "12'",
      "scorer": "Pablo Dorado",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "12'",
      "label": "Bàn 1 (12') · Dorado 1–0",
      "summary": "Pablo Dorado ghi bàn thắng đầu tiên lịch sử chung kết World Cup với cú sút chéo góc xuyên qua chân thủ môn Botasso.",
      "steps": [
        {
          "type": "pass",
          "from": [
            72,
            46
          ],
          "to": [
            86,
            26
          ],
          "actor": "H. Castro",
          "desc": "Castro đẩy bóng sang cánh phải cho Dorado băng lên",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            86,
            26
          ],
          "to": [
            99.2,
            53.5
          ],
          "actor": "P. Dorado",
          "desc": "Dorado sút chéo góc thấp mở tỷ số trận chung kết World Cup đầu tiên! (1–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 2,
      "min": "20'",
      "scorer": "Carlos Peucelle",
      "side": "away",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "20'",
      "label": "Bàn 2 (20') · Peucelle 1–1",
      "summary": "Ferreira mở bóng để Peucelle bứt tốc dứt điểm uy lực gỡ hòa 1–1 cho Argentina.",
      "steps": [
        {
          "type": "pass",
          "from": [
            34,
            48
          ],
          "to": [
            16,
            66
          ],
          "actor": "M. Ferreira (C)",
          "desc": "Đội trưởng Ferreira chọc khe cho Peucelle bên cánh phải",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            16,
            66
          ],
          "to": [
            0.8,
            46
          ],
          "actor": "C. Peucelle",
          "desc": "Peucelle sút căng tung lưới Ballestrero! (1–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "37'",
      "scorer": "Guillermo Stábile",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "37'",
      "label": "Bàn 3 (37') · Stábile 1–2",
      "summary": "Vua phá lưới Guillermo Stábile phá bẫy việt vị dứt điểm gọn gàng đưa Argentina dẫn 2–1 sau hiệp 1.",
      "steps": [
        {
          "type": "pass",
          "from": [
            38,
            50
          ],
          "to": [
            14,
            52
          ],
          "actor": "M. Ferreira (C)",
          "desc": "Bóng dài vượt tuyến cho trung phong Stábile băng xuống",
          "dur": 660
        },
        {
          "type": "shot",
          "from": [
            14,
            52
          ],
          "to": [
            0.8,
            54.4
          ],
          "actor": "G. Stábile",
          "desc": "Stábile sút bóng găm góc cao đưa Argentina dẫn 2–1!",
          "dur": 540
        }
      ]
    },
    {
      "no": 4,
      "min": "57'",
      "scorer": "Pedro Cea",
      "side": "home",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "57'",
      "label": "Bàn 4 (57') · Cea 2–2",
      "summary": "Đổi sang quả bóng của Uruguay ở hiệp 2, Scarone kiến tạo để Pedro Cea sút cận thành gỡ hòa 2–2.",
      "steps": [
        {
          "type": "pass",
          "from": [
            78,
            42
          ],
          "to": [
            89,
            54
          ],
          "actor": "H. Scarone",
          "desc": "Scarone đánh gót tinh tế trong vòng cấm cho Pedro Cea",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            89,
            54
          ],
          "to": [
            99.2,
            53.8
          ],
          "actor": "P. Cea",
          "desc": "Pedro Cea dứt điểm cận thành san bằng tỷ số! (2–2)",
          "dur": 520
        }
      ]
    },
    {
      "no": 5,
      "min": "68'",
      "scorer": "Santos Iriarte",
      "side": "home",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "68'",
      "label": "Bàn 5 (68') · Iriarte 3–2",
      "summary": "Santos Iriarte tung cú đại bác từ cự ly 25m đưa Uruguay dẫn ngược 3–2 trước 68.000 khán giả Centenario.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            68,
            74
          ],
          "to": [
            75,
            66
          ],
          "actor": "S. Iriarte",
          "desc": "Iriarte dẫn bóng vào trung lộ từ cánh trái",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            75,
            66
          ],
          "to": [
            99.2,
            44.8
          ],
          "actor": "S. Iriarte",
          "desc": "Cú sút xa 25m uy lực đưa Uruguay vượt lên dẫn 3–2!",
          "dur": 560
        }
      ]
    },
    {
      "no": 6,
      "min": "89'",
      "scorer": "Héctor Castro",
      "side": "home",
      "scoreH": 4,
      "scoreA": 2,
      "tlMin": "89'",
      "label": "Bàn 6 (89') · Castro 4–2",
      "summary": "Tiền đạo cụt một tay Héctor Castro bật cao đánh đầu ấn định 4–2, mang về chức vô địch World Cup đầu tiên cho Uruguay.",
      "steps": [
        {
          "type": "cross",
          "from": [
            80,
            16
          ],
          "to": [
            92,
            52
          ],
          "actor": "P. Dorado",
          "desc": "Dorado tạt bóng chuẩn xác từ cánh phải sang cột xa",
          "dur": 680,
          "curve": [
            88,
            28
          ]
        },
        {
          "type": "shot",
          "from": [
            92,
            52
          ],
          "to": [
            99.2,
            54.4
          ],
          "actor": "H. Castro",
          "desc": "Héctor Castro đánh đầu dũng mãnh ấn định 4–2 lịch sử!",
          "dur": 520
        }
      ]
    }
  ],
  "cm-ucl2025-inter-barca": [
    {
      "no": 1,
      "min": "21'",
      "scorer": "Lautaro Martínez",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "21'",
      "label": "Bàn 1 (21') · Lautaro 1–0",
      "summary": "Dimarco cắt bóng chọc khe cho Dumfries phá bẫy việt vị căng ngang dọn cỗ cho đội trưởng Lautaro mở tỷ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            54,
            72
          ],
          "to": [
            82,
            26
          ],
          "actor": "F. Dimarco",
          "desc": "Dimarco chọc khe vượt bẫy việt vị cho Dumfries bứt tốc",
          "dur": 660
        },
        {
          "type": "pass",
          "from": [
            82,
            26
          ],
          "to": [
            90,
            48
          ],
          "actor": "D. Dumfries",
          "desc": "Dumfries căng ngang loại bỏ thủ môn Szczęsny",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            90,
            48
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "L. Martínez (C)",
          "desc": "Lautaro đệm bóng vào lưới trống mở tỷ số! (1–0)",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "45+1'",
      "scorer": "Hakan Çalhanoğlu (Pen)",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "45+1'",
      "label": "Bàn 2 (45+1') · Çalhanoğlu 2–0",
      "summary": "Cubarsí phạm lỗi với Lautaro trong vòng cấm; Çalhanoğlu sút 11m lạnh lùng nhân đôi cách biệt.",
      "steps": [
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            55
          ],
          "actor": "H. Çalhanoğlu (11m)",
          "desc": "Çalhanoğlu sút chìm góc trái đánh lừa Szczęsny! (2–0)",
          "dur": 560
        }
      ]
    },
    {
      "no": 3,
      "min": "54'",
      "scorer": "Eric García",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "54'",
      "label": "Bàn 3 (54') · Eric García 2–1",
      "summary": "Gerard Martín tạt bóng từ biên trái để hậu vệ phải Eric García băng vào bắt vô-lê góc cao rút ngắn 1–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            22,
            14
          ],
          "to": [
            11,
            64
          ],
          "actor": "G. Martín",
          "desc": "Gerard Martín tạt bóng từ biên trái sang cột xa",
          "dur": 700,
          "curve": [
            15,
            28
          ]
        },
        {
          "type": "shot",
          "from": [
            11,
            64
          ],
          "to": [
            0.8,
            55.4
          ],
          "actor": "E. García",
          "desc": "Eric García bắt vô-lê một chạm găm góc cao! (2–1)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "60'",
      "scorer": "Dani Olmo",
      "side": "away",
      "scoreH": 2,
      "scoreA": 2,
      "tlMin": "60'",
      "label": "Bàn 4 (60') · Olmo 2–2",
      "summary": "Lại là Gerard Martín tạt bóng như đặt để Dani Olmo đánh đầu cận thành gỡ hòa 2–2 (tổng tỷ số 5–5).",
      "steps": [
        {
          "type": "cross",
          "from": [
            24,
            14
          ],
          "to": [
            8,
            50
          ],
          "actor": "G. Martín",
          "desc": "Gerard Martín tiếp tục treo bóng chuẩn xác từ biên trái",
          "dur": 700,
          "curve": [
            14,
            28
          ]
        },
        {
          "type": "shot",
          "from": [
            8,
            50
          ],
          "to": [
            0.8,
            45.6
          ],
          "actor": "D. Olmo",
          "desc": "Dani Olmo lao vào đánh đầu tung lưới Sommer! (2–2)",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "87'",
      "scorer": "Raphinha",
      "side": "away",
      "scoreH": 2,
      "scoreA": 3,
      "tlMin": "87'",
      "label": "Bàn 5 (87') · Raphinha 2–3",
      "summary": "Pedri chọc khe cho Raphinha dứt điểm bị Sommer đẩy ra, nhưng ngôi sao người Brazil đá bồi chân phải đưa Barca dẫn 3–2!",
      "steps": [
        {
          "type": "pass",
          "from": [
            32,
            44
          ],
          "to": [
            14,
            38
          ],
          "actor": "Pedri",
          "desc": "Pedri chọc khe thông minh cho Raphinha thoát xuống cánh trái",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            14,
            38
          ],
          "to": [
            0.8,
            54
          ],
          "actor": "Raphinha",
          "desc": "Sau cú sút đầu bị đẩy, Raphinha đá bồi góc xa đưa Barca dẫn 3–2!",
          "dur": 560
        }
      ]
    },
    {
      "no": 6,
      "min": "90+3'",
      "scorer": "Francesco Acerbi",
      "side": "home",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "90+3'",
      "label": "Bàn 6 (90+3') · Acerbi 3–3",
      "summary": "Khoảnh khắc không tưởng phút 90+3: trung vệ 37 tuổi Francesco Acerbi lao lên đá trung phong đệm bóng gỡ hòa 3–3!",
      "steps": [
        {
          "type": "cross",
          "from": [
            84,
            18
          ],
          "to": [
            92,
            46
          ],
          "actor": "D. Dumfries",
          "desc": "Dumfries cướp bóng từ Martín rồi căng ngang tầm thấp vào vòng 5m50",
          "dur": 640
        },
        {
          "type": "shot",
          "from": [
            92,
            46
          ],
          "to": [
            99.2,
            44.8
          ],
          "actor": "F. Acerbi",
          "desc": "TRUNG VỆ 37 TUỔI ACERBI ĐỆM BÓNG GÓC CAO GỠ HÒA 3–3 PHÚT 90+3!",
          "dur": 500
        }
      ]
    },
    {
      "no": 7,
      "min": "99'",
      "scorer": "Davide Frattesi",
      "side": "home",
      "scoreH": 4,
      "scoreA": 3,
      "tlMin": "99'",
      "label": "Bàn 7 (99') · Frattesi 4–3",
      "summary": "Thuram đi bóng bên cánh phải, Taremi làm tường nhả bóng để Frattesi cứa lòng chân trái ấn định 4–3 (7–6)!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            78,
            18
          ],
          "to": [
            90,
            24
          ],
          "actor": "M. Thuram",
          "desc": "Thuram càn lướt vượt qua hậu vệ Barca bên cánh phải",
          "dur": 640
        },
        {
          "type": "pass",
          "from": [
            90,
            24
          ],
          "to": [
            86,
            44
          ],
          "actor": "M. Taremi",
          "desc": "Thuram căng vào, Taremi nhả bóng tinh tế cho Frattesi",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            86,
            44
          ],
          "to": [
            99.2,
            55.2
          ],
          "actor": "D. Frattesi",
          "desc": "FRATTESI CỨA LÒNG CHÂN TRÁI PHÚT 99! Inter vào chung kết (7–6)!",
          "dur": 540,
          "curve": [
            93,
            52
          ]
        }
      ]
    }
  ],
  "cm-ucl2025-final": [
    {
      "no": 1,
      "min": "12'",
      "scorer": "Achraf Hakimi",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "12'",
      "label": "Bàn 1 (12') · Hakimi 1–0",
      "summary": "Vitinha chọc khe tinh tế cho Désiré Doué căng ngang dọn cỗ để Hakimi đệm bóng vào lưới đội bóng cũ.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            56
          ],
          "to": [
            86,
            62
          ],
          "actor": "Vitinha",
          "desc": "Vitinha chọc khe xé toang hàng thủ 5 người Inter",
          "dur": 620
        },
        {
          "type": "pass",
          "from": [
            86,
            62
          ],
          "to": [
            91,
            46
          ],
          "actor": "D. Doué",
          "desc": "Tài năng 19 tuổi Doué căng ngang dọn cỗ cho Hakimi",
          "dur": 540
        },
        {
          "type": "shot",
          "from": [
            91,
            46
          ],
          "to": [
            99.2,
            50
          ],
          "actor": "A. Hakimi",
          "desc": "Hakimi đệm bóng cận thành mở tỷ số 1–0!",
          "dur": 480
        }
      ]
    },
    {
      "no": 2,
      "min": "20'",
      "scorer": "Désiré Doué",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "20'",
      "label": "Bàn 2 (20') · Doué 2–0",
      "summary": "PSG phản công chớp nhoáng: Dembélé chuyển cánh sang phải cho Doué bắt vô-lê nhân đôi cách biệt.",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            72
          ],
          "to": [
            85,
            24
          ],
          "actor": "O. Dembélé",
          "desc": "Dembélé chuyển cánh mẫu mực sang biên phải cho Doué",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            85,
            24
          ],
          "to": [
            99.2,
            46.2
          ],
          "actor": "D. Doué",
          "desc": "Doué bắt vô-lê đập Dimarco đổi hướng bay vào lưới! (2–0)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "63'",
      "scorer": "Désiré Doué",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "63'",
      "label": "Bàn 3 (63') · Doué 3–0",
      "summary": "Dembélé đánh gót cho Vitinha chọc khe để Désiré Doué bứt tốc dứt điểm góc gần hoàn tất cú đúp lịch sử.",
      "steps": [
        {
          "type": "pass",
          "from": [
            60,
            48
          ],
          "to": [
            72,
            46
          ],
          "actor": "O. Dembélé",
          "desc": "Dembélé đánh gót tinh tế mở ra pha phản công mẫu mực",
          "dur": 540
        },
        {
          "type": "pass",
          "from": [
            72,
            46
          ],
          "to": [
            87,
            34
          ],
          "actor": "Vitinha",
          "desc": "Vitinha chọc khe sắc lẹm cho Doué thoát xuống",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            87,
            34
          ],
          "to": [
            99.2,
            45.4
          ],
          "actor": "D. Doué",
          "desc": "Doué sút góc gần lạnh lùng hoàn tất cú đúp! (3–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "73'",
      "scorer": "Khvicha Kvaratskhelia",
      "side": "home",
      "scoreH": 4,
      "scoreA": 0,
      "tlMin": "73'",
      "label": "Bàn 4 (73') · Kvaratskhelia 4–0",
      "summary": "Dembélé chọc khe xuyên tuyến để Kvaratskhelia bứt tốc đánh bại Sommer trong thế đối mặt.",
      "steps": [
        {
          "type": "pass",
          "from": [
            58,
            52
          ],
          "to": [
            82,
            66
          ],
          "actor": "O. Dembélé",
          "desc": "Dembélé chọc khe xuyên tuyến cho Kvaratskhelia tăng tốc",
          "dur": 640
        },
        {
          "type": "dribble",
          "from": [
            82,
            66
          ],
          "to": [
            90,
            58
          ],
          "actor": "K. Kvaratskhelia",
          "desc": "Kvaratskhelia bứt tốc loại bỏ hậu vệ đối mặt Sommer",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            90,
            58
          ],
          "to": [
            99.2,
            54.6
          ],
          "actor": "K. Kvaratskhelia",
          "desc": "Cú đặt lòng gọn gàng nâng tỷ số 4–0! (4–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 5,
      "min": "86'",
      "scorer": "Senny Mayulu",
      "side": "home",
      "scoreH": 5,
      "scoreA": 0,
      "tlMin": "86'",
      "label": "Bàn 5 (86') · Mayulu 5–0",
      "summary": "Barcola bật tường tinh tế để tài năng trẻ 19 tuổi Senny Mayulu sút góc hẹp ấn định kỷ lục 5–0!",
      "steps": [
        {
          "type": "pass",
          "from": [
            80,
            68
          ],
          "to": [
            91,
            60
          ],
          "actor": "B. Barcola",
          "desc": "Barcola phối hợp bật tường xé toang cánh trái Inter",
          "dur": 580
        },
        {
          "type": "shot",
          "from": [
            91,
            60
          ],
          "to": [
            99.2,
            54.8
          ],
          "actor": "S. Mayulu",
          "desc": "Cầu thủ 19 tuổi Mayulu sút góc hẹp ấn định chiến thắng 5–0 lịch sử!",
          "dur": 500
        }
      ]
    }
  ],
  "cm-ucl2005-chelsea-barca": [
    {
      "no": 1,
      "min": "8'",
      "scorer": "Eiður Guðjohnsen",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "8'",
      "label": "Bàn 1 (8') · Guðjohnsen 1–0",
      "summary": "Chelsea phản công tốc độ, Kežman chuyền sang phải để Guðjohnsen ngoặt bóng dứt điểm mở tỷ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            66,
            56
          ],
          "to": [
            85,
            38
          ],
          "actor": "M. Kežman",
          "desc": "Kežman chọc khe phản công cho Guðjohnsen",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            85,
            38
          ],
          "to": [
            99.2,
            54.4
          ],
          "actor": "E. Guðjohnsen",
          "desc": "Guðjohnsen bình tĩnh sút chìm góc xa mở tỷ số! (1–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 2,
      "min": "17'",
      "scorer": "Frank Lampard",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "17'",
      "label": "Bàn 2 (17') · Lampard 2–0",
      "summary": "Valdés đẩy cú sút của Joe Cole nhưng Frank Lampard băng vào đá bồi nhân đôi cách biệt.",
      "steps": [
        {
          "type": "pass",
          "from": [
            80,
            32
          ],
          "to": [
            90,
            48
          ],
          "actor": "J. Cole",
          "desc": "Joe Cole sút căng buộc Valdés đẩy bóng ra giữa vòng cấm",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            90,
            48
          ],
          "to": [
            99.2,
            53.6
          ],
          "actor": "F. Lampard",
          "desc": "Lampard băng vào đá bồi gọn gàng nâng tỷ số 2–0!",
          "dur": 500
        }
      ]
    },
    {
      "no": 3,
      "min": "19'",
      "scorer": "Damien Duff",
      "side": "home",
      "scoreH": 3,
      "scoreA": 0,
      "tlMin": "19'",
      "label": "Bàn 3 (19') · Duff 3–0",
      "summary": "Joe Cole chọc khe xé toang hàng thủ Barca để Damien Duff hoàn tất 19 phút bão táp 3–0!",
      "steps": [
        {
          "type": "pass",
          "from": [
            66,
            44
          ],
          "to": [
            86,
            58
          ],
          "actor": "J. Cole",
          "desc": "Joe Cole chọc khe thông minh cho Damien Duff băng xuống",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            86,
            58
          ],
          "to": [
            99.2,
            46.2
          ],
          "actor": "D. Duff",
          "desc": "Duff dứt điểm chân trái lạnh lùng nâng tỷ số 3–0 chỉ sau 19 phút!",
          "dur": 520
        }
      ]
    },
    {
      "no": 4,
      "min": "27'",
      "scorer": "Ronaldinho (Pen)",
      "side": "away",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "27'",
      "label": "Bàn 4 (27') · Ronaldinho 3–1",
      "summary": "Ferreira để bóng chạm tay trong vòng cấm; Ronaldinho sút 11m rút ngắn 1–3.",
      "steps": [
        {
          "type": "shot",
          "from": [
            11.2,
            50
          ],
          "to": [
            0.8,
            54.8
          ],
          "actor": "Ronaldinho (11m)",
          "desc": "Ronaldinho sút phạt đền chính xác rút ngắn cách biệt! (3–1)",
          "dur": 560
        }
      ]
    },
    {
      "no": 5,
      "min": "38'",
      "scorer": "Ronaldinho",
      "side": "away",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "38'",
      "label": "Bàn 5 (38') · Ronaldinho 3–2",
      "summary": "Siêu phẩm lắc hông bất tử: đứng gần như bất động trước vòng cấm, Ronaldinho lắc hông 2 nhịp rồi chích mũi giày vào góc chết khiến Čech chôn chân!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            24,
            48
          ],
          "to": [
            21,
            50
          ],
          "actor": "Ronaldinho",
          "desc": "Ronaldinho đứng gần như tại chỗ lắc hông 2 nhịp đánh lừa Carvalho",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            21,
            50
          ],
          "to": [
            0.8,
            44.6
          ],
          "actor": "Ronaldinho",
          "desc": "CÚ CHÍCH MŨI GIÀY BẤT TỬ VÀO GÓC CHẾT! Petr Čech đứng chôn chân! (3–2)",
          "dur": 560,
          "curve": [
            11,
            46
          ]
        }
      ]
    },
    {
      "no": 6,
      "min": "76'",
      "scorer": "John Terry",
      "side": "home",
      "scoreH": 4,
      "scoreA": 2,
      "tlMin": "76'",
      "label": "Bàn 6 (76') · Terry 4–2",
      "summary": "Từ quả phạt góc của Damien Duff, đội trưởng John Terry bật cao đánh đầu ấn định 4–2 (chung cuộc 5–4)!",
      "steps": [
        {
          "type": "cross",
          "from": [
            98,
            96.5
          ],
          "to": [
            91,
            48
          ],
          "actor": "D. Duff",
          "desc": "Damien Duff đá phạt góc xoáy từ cánh trái vào vòng 5m50",
          "dur": 700,
          "curve": [
            94,
            72
          ]
        },
        {
          "type": "shot",
          "from": [
            91,
            48
          ],
          "to": [
            99.2,
            45.2
          ],
          "actor": "J. Terry (C)",
          "desc": "John Terry đánh đầu hiểm hóc đưa Chelsea vào tứ kết! (4–2)",
          "dur": 520
        }
      ]
    }
  ],
  "cm-liverpool-alaves-2001": [
    {
      "no": 1,
      "min": "3'",
      "scorer": "Markus Babbel",
      "side": "home",
      "scoreH": 1,
      "scoreA": 0,
      "tlMin": "3'",
      "label": "Bàn 1 (3') · Babbel 1–0",
      "summary": "Gary McAllister đá phạt chuẩn xác để Markus Babbel đánh đầu mở tỷ số ngay phút thứ 3.",
      "steps": [
        {
          "type": "cross",
          "from": [
            72,
            24
          ],
          "to": [
            91,
            46
          ],
          "actor": "G. McAllister",
          "desc": "McAllister treo bóng chuẩn xác từ chấm đá phạt",
          "dur": 680,
          "curve": [
            82,
            30
          ]
        },
        {
          "type": "shot",
          "from": [
            91,
            46
          ],
          "to": [
            99.2,
            54
          ],
          "actor": "M. Babbel",
          "desc": "Babbel bật cao đánh đầu mở tỷ số! (1–0)",
          "dur": 500
        }
      ]
    },
    {
      "no": 2,
      "min": "16'",
      "scorer": "Steven Gerrard",
      "side": "home",
      "scoreH": 2,
      "scoreA": 0,
      "tlMin": "16'",
      "label": "Bàn 2 (16') · Gerrard 2–0",
      "summary": "Michael Owen chọc khe tinh tế để Steven Gerrard băng xuống sút chéo góc nâng tỷ số 2–0.",
      "steps": [
        {
          "type": "pass",
          "from": [
            68,
            48
          ],
          "to": [
            86,
            36
          ],
          "actor": "M. Owen",
          "desc": "Owen chọc khe chuẩn xác cho Gerrard băng lên từ cánh phải",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            86,
            36
          ],
          "to": [
            99.2,
            54.6
          ],
          "actor": "S. Gerrard",
          "desc": "Gerrard sút căng chéo góc hạ gục Herrera! (2–0)",
          "dur": 520
        }
      ]
    },
    {
      "no": 3,
      "min": "26'",
      "scorer": "Iván Alonso",
      "side": "away",
      "scoreH": 2,
      "scoreA": 1,
      "tlMin": "26'",
      "label": "Bàn 3 (26') · Iván Alonso 2–1",
      "summary": "Cosmin Contra tạt bóng từ biên phải để tiền đạo vừa vào sân Iván Alonso đánh đầu rút ngắn 1–2.",
      "steps": [
        {
          "type": "cross",
          "from": [
            18,
            84
          ],
          "to": [
            9,
            48
          ],
          "actor": "C. Contra",
          "desc": "Contra tạt bóng tầm cao từ biên phải",
          "dur": 680,
          "curve": [
            12,
            70
          ]
        },
        {
          "type": "shot",
          "from": [
            9,
            48
          ],
          "to": [
            0.8,
            54.4
          ],
          "actor": "I. Alonso",
          "desc": "Iván Alonso đánh đầu cận thành rút ngắn 1–2!",
          "dur": 500
        }
      ]
    },
    {
      "no": 4,
      "min": "40'",
      "scorer": "Gary McAllister (Pen)",
      "side": "home",
      "scoreH": 3,
      "scoreA": 1,
      "tlMin": "40'",
      "label": "Bàn 4 (40') · McAllister 3–1",
      "summary": "Owen bị thủ môn Herrera đốn ngã; lão tướng McAllister sút phạt đền nâng tỷ số 3–1.",
      "steps": [
        {
          "type": "shot",
          "from": [
            88.8,
            50
          ],
          "to": [
            99.2,
            45
          ],
          "actor": "G. McAllister (11m)",
          "desc": "McAllister sút 11m lạnh lùng tái lập cách biệt 2 bàn! (3–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 5,
      "min": "47'",
      "scorer": "Javi Moreno",
      "side": "away",
      "scoreH": 3,
      "scoreA": 2,
      "tlMin": "47'",
      "label": "Bàn 5 (47') · Javi Moreno 3–2",
      "summary": "Đầu hiệp 2, Contra lại tạt bóng chuẩn xác để Javi Moreno đánh đầu rút ngắn 2–3.",
      "steps": [
        {
          "type": "cross",
          "from": [
            20,
            84
          ],
          "to": [
            9,
            52
          ],
          "actor": "C. Contra",
          "desc": "Contra tiếp tục tạt bóng khó chịu từ hành lang phải",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            9,
            52
          ],
          "to": [
            0.8,
            45.6
          ],
          "actor": "J. Moreno",
          "desc": "Javi Moreno đánh đầu uy lực rút ngắn 2–3!",
          "dur": 500
        }
      ]
    },
    {
      "no": 6,
      "min": "49'",
      "scorer": "Javi Moreno",
      "side": "away",
      "scoreH": 3,
      "scoreA": 3,
      "tlMin": "49'",
      "label": "Bàn 6 (49') · Javi Moreno 3–3",
      "summary": "Chỉ 2 phút sau, Javi Moreno sút phạt chìm xuyên hàng rào gỡ hòa 3–3 điên rồ!",
      "steps": [
        {
          "type": "shot",
          "from": [
            22,
            48
          ],
          "to": [
            0.8,
            45.4
          ],
          "actor": "J. Moreno",
          "desc": "Cú sút phạt sệt xuyên khe hàng rào gỡ hòa 3–3 trong 2 phút!",
          "dur": 560
        }
      ]
    },
    {
      "no": 7,
      "min": "72'",
      "scorer": "Robbie Fowler",
      "side": "home",
      "scoreH": 4,
      "scoreA": 3,
      "tlMin": "72'",
      "label": "Bàn 7 (72') · Fowler 4–3",
      "summary": "Cầu thủ vào sân thay người Robbie Fowler đi bóng cắt vào trung lộ rồi cứa lòng góc xa nâng tỷ số 4–3.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            74,
            72
          ],
          "to": [
            83,
            58
          ],
          "actor": "R. Fowler",
          "desc": "Fowler dẫn bóng từ biên trái cắt vào trước vòng cấm",
          "dur": 620
        },
        {
          "type": "shot",
          "from": [
            83,
            58
          ],
          "to": [
            99.2,
            45.2
          ],
          "actor": "R. Fowler",
          "desc": "Fowler cứa lòng chân phải hiểm hóc vào góc xa! (4–3)",
          "dur": 540
        }
      ]
    },
    {
      "no": 8,
      "min": "88'",
      "scorer": "Jordi Cruyff",
      "side": "away",
      "scoreH": 4,
      "scoreA": 4,
      "tlMin": "88'",
      "label": "Bàn 8 (88') · Jordi Cruyff 4–4",
      "summary": "Phút 88, con trai huyền thoại Johan Cruyff bật cao đánh đầu từ quả phạt góc gỡ hòa 4–4!",
      "steps": [
        {
          "type": "cross",
          "from": [
            2,
            96.5
          ],
          "to": [
            8,
            52
          ],
          "actor": "P. Gómez",
          "desc": "Quả phạt góc cuộn vào giữa vòng 5m50 của Liverpool",
          "dur": 680
        },
        {
          "type": "shot",
          "from": [
            8,
            52
          ],
          "to": [
            0.8,
            45.8
          ],
          "actor": "J. Cruyff",
          "desc": "Jordi Cruyff đánh đầu gỡ hòa 4–4 đưa chung kết vào hiệp phụ!",
          "dur": 500
        }
      ]
    },
    {
      "no": 9,
      "min": "116'",
      "scorer": "Delfí Geli (OG)",
      "side": "home",
      "scoreH": 5,
      "scoreA": 4,
      "tlMin": "116'",
      "label": "Bàn 9 (116') · Bàn Thắng Vàng 5–4",
      "summary": "Quả đá phạt xoáy khó chịu của Gary McAllister ở phút 116 buộc Delfí Geli đánh đầu ngược phản lưới — Bàn Thắng Vàng!",
      "steps": [
        {
          "type": "cross",
          "from": [
            74,
            82
          ],
          "to": [
            92,
            46
          ],
          "actor": "G. McAllister",
          "desc": "McAllister treo bóng đá phạt xoáy cực khó chịu vào cột gần",
          "dur": 720,
          "curve": [
            84,
            72
          ]
        },
        {
          "type": "shot",
          "from": [
            92,
            46
          ],
          "to": [
            99.2,
            45
          ],
          "actor": "D. Geli (OG)",
          "desc": "BÀN THẮNG VÀNG PHÚT 116! Delfí Geli đánh đầu ngược phản lưới nhà! (5–4)",
          "dur": 500
        }
      ]
    }
  ],
  "cm-arsenal-manutd-1999": [
    {
      "no": 1,
      "min": "17'",
      "scorer": "David Beckham",
      "side": "away",
      "scoreH": 0,
      "scoreA": 1,
      "tlMin": "17'",
      "label": "Bàn 1 (17') · Beckham 0–1",
      "summary": "Teddy Sheringham nhả bóng tuyến hai để David Beckham cứa lòng từ 25m găm góc xa mở tỷ số.",
      "steps": [
        {
          "type": "pass",
          "from": [
            22,
            54
          ],
          "to": [
            27,
            48
          ],
          "actor": "T. Sheringham",
          "desc": "Sheringham nhả bóng lại tuyến hai cho David Beckham",
          "dur": 560
        },
        {
          "type": "shot",
          "from": [
            27,
            48
          ],
          "to": [
            0.8,
            55
          ],
          "actor": "D. Beckham",
          "desc": "Cú cứa lòng chân phải từ 25m đánh bại David Seaman! (0–1)",
          "dur": 580,
          "curve": [
            14,
            56
          ]
        }
      ]
    },
    {
      "no": 2,
      "min": "69'",
      "scorer": "Dennis Bergkamp",
      "side": "home",
      "scoreH": 1,
      "scoreA": 1,
      "tlMin": "69'",
      "label": "Bàn 2 (69') · Bergkamp 1–1",
      "summary": "Dennis Bergkamp sút xa từ ngoài vòng cấm bóng khẽ chạm chân Jaap Stam đổi hướng gỡ hòa 1–1.",
      "steps": [
        {
          "type": "dribble",
          "from": [
            70,
            56
          ],
          "to": [
            76,
            52
          ],
          "actor": "D. Bergkamp",
          "desc": "Bergkamp xoay sở khéo léo trước vòng cấm Man United",
          "dur": 600
        },
        {
          "type": "shot",
          "from": [
            76,
            52
          ],
          "to": [
            99.2,
            54.8
          ],
          "actor": "D. Bergkamp",
          "desc": "Cú sút chạm Stam đổi hướng khiến Schmeichel bó tay! (1–1)",
          "dur": 540
        }
      ]
    },
    {
      "no": 3,
      "min": "109'",
      "scorer": "Ryan Giggs",
      "side": "away",
      "scoreH": 1,
      "scoreA": 2,
      "tlMin": "109'",
      "label": "Bàn 3 (109') · Giggs 1–2",
      "summary": "Pha solo vĩ đại nhất lịch sử FA Cup: Ryan Giggs cướp bóng từ Patrick Vieira ở giữa sân, dốc bóng 60m qua 5 hậu vệ Arsenal rồi sút cháy nóc lưới Seaman!",
      "steps": [
        {
          "type": "dribble",
          "from": [
            54,
            38
          ],
          "to": [
            32,
            34
          ],
          "actor": "R. Giggs",
          "desc": "Giggs cắt đường chuyền hỏng của Vieira ở vạch giữa sân rồi tăng tốc",
          "dur": 660
        },
        {
          "type": "dribble",
          "from": [
            32,
            34
          ],
          "to": [
            11,
            40
          ],
          "actor": "R. Giggs",
          "desc": "Giggs lắt léo vượt qua Lee Dixon (2 lần), Martin Keown và Tony Adams!",
          "dur": 860,
          "curve": [
            21,
            46
          ]
        },
        {
          "type": "shot",
          "from": [
            11,
            40
          ],
          "to": [
            0.8,
            55.6
          ],
          "actor": "R. Giggs",
          "desc": "CÚ ĐẠI BÁC CHÂN TRÁI CHÁY NÓC LƯỚI SEAMAN PHÚT 109! (1–2)",
          "dur": 500
        }
      ]
    }
  ]
};

  window.CLASSIC_PENALTY_SHOOTOUTS = {
  "cm-wc2022-final": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "Kylian Mbappé",
      "num": 10,
      "keeper": "E. Martínez",
      "outcome": "goal",
      "style": "power",
      "penH": 0,
      "penA": 1,
      "targetY": 54.8,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Pháp): Kylian Mbappé sút chìm cực căng vào góc trái; Emiliano Martínez đổ người chạm đầu ngón tay nhưng bóng vẫn găm vào lưới! (Pen 0–1)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "Lionel Messi (C)",
      "num": 10,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 53.2,
      "keeperDiveY": 45.2,
      "desc": "Lượt 1 (Argentina): Lionel Messi chạy đà chậm nhìn Hugo Lloris nhích người sang phải rồi nhẹ nhàng gẩy bóng sệt vào góc trái! (Pen 1–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "Kingsley Coman",
      "num": 20,
      "keeper": "E. Martínez",
      "outcome": "saved",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 54.2,
      "keeperDiveY": 54.2,
      "rebound": [
        91.5,
        62
      ],
      "desc": "Lượt 2 (Pháp): DIBU MARTÍNEZ CẢN PHÁ! Martínez bay người hết cỡ sang phải đấm văng cú sút của Kingsley Coman rồi nhảy múa phấn khích! (Pen 1–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "Paulo Dybala",
      "num": 21,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 1,
      "targetY": 50.2,
      "keeperDiveY": 44.5,
      "desc": "Lượt 2 (Argentina): Vào sân ở phút 120+1 riêng để đá luân lưu, Paulo Dybala sút thẳng vào chính giữa cầu môn khi Lloris đã đổ người! (Pen 2–1)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "A. Tchouaméni",
      "num": 8,
      "keeper": "E. Martínez",
      "outcome": "miss",
      "style": "wide",
      "penH": 2,
      "penA": 1,
      "targetY": 60.4,
      "keeperDiveY": 55.2,
      "desc": "Lượt 3 (Pháp): SÚT RA NGOÀI! Bị Martínez ném bóng ra xa gây áp lực tâm lý, Aurélien Tchouaméni sút chìm chệch hẳn cột dọc bên phải! (Pen 2–1)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "Leandro Paredes",
      "num": 5,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 1,
      "targetY": 54.6,
      "keeperDiveY": 53.6,
      "desc": "Lượt 3 (Argentina): Leandro Paredes nã đại bác sấm sét vào góc thấp bên trái vượt qua sải tay Hugo Lloris! (Pen 3–1)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "R. Kolo Muani",
      "num": 12,
      "keeper": "E. Martínez",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 49.6,
      "keeperDiveY": 44.8,
      "desc": "Lượt 4 (Pháp): Randal Kolo Muani bản lĩnh sút căng thẳng vào trung lộ níu giữ hy vọng cho ĐT Pháp! (Pen 3–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "Gonzalo Montiel",
      "num": 4,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "placed",
      "penH": 4,
      "penA": 2,
      "targetY": 54.8,
      "keeperDiveY": 44.8,
      "desc": "Lượt 4 (Argentina): GONZALO MONTIEL ẤN ĐỊNH NGÔI VƯƠNG! Montiel đánh lừa Lloris sút gọn vào góc trái — ARGENTINA VÔ ĐỊCH WORLD CUP 2022 (Pen 4–2)!"
    }
  ],
  "cm-istanbul-2005": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Serginho",
      "num": 27,
      "keeper": "J. Dudek",
      "outcome": "miss",
      "style": "over",
      "penH": 0,
      "penA": 0,
      "targetY": 39.6,
      "keeperDiveY": 46.5,
      "desc": "Lượt 1 (AC Milan): VỌT XÀ NGANG! Bị phân tâm bởi điệu nhảy \"chân mì ống\" trên vạch vôi của Jerzy Dudek, Serginho sút vọt hẳn lên khán đài Istanbul! (Pen 0–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Dietmar Hamann",
      "num": 16,
      "keeper": "Dida",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 54.2,
      "keeperDiveY": 52.8,
      "desc": "Lượt 1 (Liverpool): Dù bị gãy xương ngón chân trong hiệp phụ, Dietmar Hamann vẫn đặt lòng chuẩn xác đánh bại Dida! (Pen 0–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Andrea Pirlo",
      "num": 21,
      "keeper": "J. Dudek",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 45.6,
      "keeperDiveY": 45.6,
      "rebound": [
        92,
        38
      ],
      "desc": "Lượt 2 (AC Milan): DUDEK CẢN PHÁ! Jerzy Dudek bay người sang phải đẩy gọn cú đặt lòng tầm thấp của nhạc trưởng Andrea Pirlo! (Pen 0–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Djibril Cissé",
      "num": 9,
      "keeper": "Dida",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 2,
      "targetY": 45.2,
      "keeperDiveY": 54.8,
      "desc": "Lượt 2 (Liverpool): Djibril Cissé đánh lừa Dida đổ người ngược hướng, nhẹ nhàng nâng tỉ số luân lưu lên 0–2 cho Liverpool!"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "J. D. Tomasson",
      "num": 15,
      "keeper": "J. Dudek",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 54.5,
      "keeperDiveY": 45.8,
      "desc": "Lượt 3 (AC Milan): Jon Dahl Tomasson sút căng lên góc cao ghi bàn luân lưu đầu tiên cho Rossoneri! (Pen 1–2)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "John Arne Riise",
      "num": 6,
      "keeper": "Dida",
      "outcome": "saved",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 55,
      "keeperDiveY": 55,
      "rebound": [
        92.5,
        63
      ],
      "desc": "Lượt 3 (Liverpool): DIDA CỨU THUA! Thủ thành Dida bay hết sải tay đẩy cú sút sệt góc xa của John Arne Riise ra ngoài cột dọc! (Pen 1–2)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Kaká",
      "num": 22,
      "keeper": "J. Dudek",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 2,
      "targetY": 52.4,
      "keeperDiveY": 45.5,
      "desc": "Lượt 4 (AC Milan): Kaká lạnh lùng sút tung nóc lưới san bằng tỉ số luân lưu 2–2!"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Vladimír Šmicer",
      "num": 11,
      "keeper": "Dida",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 45.2,
      "keeperDiveY": 54.5,
      "desc": "Lượt 4 (Liverpool): Trong lần chạm bóng cuối cùng cho Liverpool, Vladimír Šmicer sút hiểm hóc vào góc phải rồi hôn lên logo trên ngực áo! (Pen 2–3)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "A. Shevchenko",
      "num": 7,
      "keeper": "J. Dudek",
      "outcome": "saved",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 50.6,
      "keeperDiveY": 48.2,
      "rebound": [
        91.5,
        47
      ],
      "desc": "Lượt 5 (AC Milan): PHÉP MÀU ISTANBUL HOÀN TẤT! Dudek đổ người nhưng vẫn giơ bàn tay trái cản đứng cú sút của Quả bóng vàng Shevchenko — LIVERPOOL VÔ ĐỊCH CHÂU ÂU (Pen 2–3)!"
    }
  ],
  "cm-thuong-chau-2018": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "Akram Afif",
      "num": 10,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "goal",
      "style": "power",
      "penH": 0,
      "penA": 1,
      "targetY": 54.2,
      "keeperDiveY": 53.5,
      "desc": "Lượt 1 (U23 Qatar): Akram Afif sút rất căng vào góc phải; Bùi Tiến Dũng đoán đúng hướng chạm đầu ngón tay nhưng bóng vẫn đi vào lưới! (Pen 0–1)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "Nguyễn Quang Hải",
      "num": 19,
      "keeper": "M. Al-Bakri",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 45.8,
      "keeperDiveY": 45.8,
      "rebound": [
        92,
        39
      ],
      "desc": "Lượt 1 (U23 Việt Nam): Người hùng lập cú đúp Quang Hải đặt lòng chân trái tầm thấp nhưng thủ môn Mohammed Al-Bakri đổ người đẩy được! (Pen 0–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "Ahmad Moein",
      "num": 17,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 53.8,
      "keeperDiveY": 53.8,
      "rebound": [
        91.5,
        61
      ],
      "desc": "Lượt 2 (U23 Qatar): BÙI TIẾN DŨNG CẢN PHÁ! Tiến Dũng đổ người sang trái bắt bài hoàn hảo cú sút của đội trưởng Ahmad Moein, giải tỏa gánh nặng cho Quang Hải! (Pen 0–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "Lương Xuân Trường (C)",
      "num": 6,
      "keeper": "M. Al-Bakri",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 54.5,
      "keeperDiveY": 45.5,
      "desc": "Lượt 2 (U23 Việt Nam): Thủ quân Lương Xuân Trường bản lĩnh sút căng vào góc trái đánh lừa Al-Bakri gỡ hòa 1–1!"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "M. Al-Shammeri",
      "num": 12,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 45.2,
      "keeperDiveY": 54.2,
      "desc": "Lượt 3 (U23 Qatar): Meshaal Al-Shammeri dứt điểm quyết đoán lên góc cao đưa U23 Qatar dẫn 2–1."
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "Hà Đức Chinh",
      "num": 18,
      "keeper": "M. Al-Bakri",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 2,
      "targetY": 54.8,
      "keeperDiveY": 45.2,
      "desc": "Lượt 3 (U23 Việt Nam): Hà Đức Chinh lạnh lùng sút tung nóc lưới góc trái san bằng tỉ số luân lưu 2–2!"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "Almoez Ali",
      "num": 19,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 54,
      "keeperDiveY": 46,
      "desc": "Lượt 4 (U23 Qatar): Vua phá lưới Almoez Ali đánh lừa Bùi Tiến Dũng nâng tỉ số lên 2–3."
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "Phan Văn Đức",
      "num": 14,
      "keeper": "M. Al-Bakri",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 4 (U23 Việt Nam): Phan Văn Đức đặt lòng chuẩn xác vào góc cao bên phải gỡ hòa 3–3!"
    },
    {
      "no": 9,
      "round": 5,
      "side": "away",
      "kicker": "Sultan Al-Brake",
      "num": 13,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "saved",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 45.6,
      "keeperDiveY": 45.6,
      "rebound": [
        92,
        38
      ],
      "desc": "Lượt 5 (U23 Qatar): BÙI TIẾN DŨNG BAY NGƯỜI CẢN PHÁ QUẢ THỨ HAI! Cú đổ người sang phải thần sầu đặt tấm vé Chung kết vào chân U23 Việt Nam! (Pen 3–3)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "home",
      "kicker": "Vũ Văn Thanh",
      "num": 17,
      "keeper": "M. Al-Bakri",
      "outcome": "goal",
      "style": "placed",
      "penH": 4,
      "penA": 3,
      "targetY": 45,
      "keeperDiveY": 54.8,
      "desc": "Lượt 5 (U23 Việt Nam): VŨ VĂN THANH ẤN ĐỊNH 4–3 RỒI KHOANH TAY HIÊN NGANG! U23 Việt Nam hiên ngang tiến vào Chung kết U23 Châu Á giữa tuyết trắng Thường Châu!"
    }
  ],
  "cm-euro1976-final": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Marián Masný",
      "num": 10,
      "keeper": "S. Maier",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 0,
      "targetY": 45.2,
      "keeperDiveY": 54.5,
      "desc": "Lượt 1 (Tiệp Khắc): Marián Masný mở màn loạt luân lưu Chung kết châu lục đầu tiên trong lịch sử bằng cú sút góc phải đánh lừa Sepp Maier! (Pen 1–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Rainer Bonhof",
      "num": 7,
      "keeper": "I. Viktor",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 54.6,
      "keeperDiveY": 45.5,
      "desc": "Lượt 1 (Tây Đức): Chuyên gia sút xa Rainer Bonhof nã đại bác sấm sét gỡ hòa 1–1 cho Tây Đức!"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Zdeněk Nehoda",
      "num": 11,
      "keeper": "S. Maier",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 1,
      "targetY": 54.4,
      "keeperDiveY": 45.5,
      "desc": "Lượt 2 (Tiệp Khắc): Trung phong Zdeněk Nehoda sút chìm quyết đoán vào góc trái! (Pen 2–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Heinz Flohe",
      "num": 15,
      "keeper": "I. Viktor",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 45.5,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Tây Đức): Cầu thủ dự bị Heinz Flohe đánh lừa Ivo Viktor san bằng cách biệt 2–2."
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Anton Ondruš (C)",
      "num": 4,
      "keeper": "S. Maier",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 45.8,
      "keeperDiveY": 54.2,
      "desc": "Lượt 3 (Tiệp Khắc): Đội trưởng trung vệ Anton Ondruš sút căng chuẩn xác đưa Tiệp Khắc dẫn 3–2!"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Hans Bongartz",
      "num": 14,
      "keeper": "I. Viktor",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 54.2,
      "keeperDiveY": 46,
      "desc": "Lượt 3 (Tây Đức): Hans Bongartz thực hiện lạnh lùng giữ thế cân bằng 3–3."
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Ladislav Jurkemik",
      "num": 6,
      "keeper": "S. Maier",
      "outcome": "goal",
      "style": "power",
      "penH": 4,
      "penA": 3,
      "targetY": 46,
      "keeperDiveY": 46.8,
      "desc": "Lượt 4 (Tiệp Khắc): Ladislav Jurkemik sút cực mạnh vượt tầm tay Sepp Maier nâng tỉ số lên 4–3!"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Uli Hoeneß",
      "num": 8,
      "keeper": "I. Viktor",
      "outcome": "miss",
      "style": "over",
      "penH": 4,
      "penA": 3,
      "targetY": 39.2,
      "keeperDiveY": 53.5,
      "desc": "Lượt 4 (Tây Đức): VỌT XÀ NGANG! Dưới áp lực nghẹt thở, Uli Hoeneß sút bóng bay vọt hẳn lên bầu trời đêm Belgrade! (Pen 4–3)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "Antonín Panenka",
      "num": 7,
      "keeper": "S. Maier",
      "outcome": "goal",
      "style": "panenka",
      "penH": 5,
      "penA": 3,
      "targetY": 50,
      "keeperDiveY": 55.4,
      "desc": "Lượt 5 (Tiệp Khắc): CÚ SÚT PANENKA KHAI SINH LỊCH SỬ! Antonín Panenka chạy đà dài rồi chích mũi giày bấm bóng rơi nhẹ như chiếc lá vào chính giữa cầu môn khi Sepp Maier đã bay sang trái — TIỆP KHẮC VÔ ĐỊCH EURO 1976 (Pen 5–3)!"
    }
  ],
  "cm-wc1982-ger-fra": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "Alain Giresse",
      "num": 12,
      "keeper": "H. Schumacher",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 1 (Pháp): Alain Giresse thực hiện thành công quả luân lưu đầu tiên trong lịch sử FIFA World Cup! (Pen 0–1)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "Manfred Kaltz (C)",
      "num": 20,
      "keeper": "J.-L. Ettori",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 54.5,
      "keeperDiveY": 45.5,
      "desc": "Lượt 1 (Tây Đức): Hậu vệ phải Manfred Kaltz sút chìm gọn gàng gỡ hòa 1–1."
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "Manuel Amoros",
      "num": 2,
      "keeper": "H. Schumacher",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 54.2,
      "keeperDiveY": 45.8,
      "desc": "Lượt 2 (Pháp): Hậu vệ trẻ 20 tuổi Manuel Amoros sút căng quyết đoán đưa Pháp dẫn 2–1."
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "Paul Breitner",
      "num": 3,
      "keeper": "J.-L. Ettori",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 2,
      "targetY": 54.6,
      "keeperDiveY": 45.2,
      "desc": "Lượt 2 (Tây Đức): Lão tướng từng ghi bàn phạt đền CK World Cup 1974 Paul Breitner sút chuẩn xác gỡ hòa 2–2!"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "D. Rocheteau",
      "num": 18,
      "keeper": "H. Schumacher",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 45.6,
      "keeperDiveY": 54.4,
      "desc": "Lượt 3 (Pháp): Dominique Rocheteau đánh lừa Schumacher nâng tỉ số lên 2–3 cho Pháp."
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "Uli Stielike",
      "num": 15,
      "keeper": "J.-L. Ettori",
      "outcome": "saved",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 46.2,
      "keeperDiveY": 46.2,
      "rebound": [
        92,
        39
      ],
      "desc": "Lượt 3 (Tây Đức): ETTORI CẢN PHÁ! Jean-Luc Ettori đổ người đẩy cú sút của Uli Stielike; Stielike gục mặt xuống áo khóc nức nở ngay trên chấm 11m! (Pen 2–3)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "Didier Six",
      "num": 16,
      "keeper": "H. Schumacher",
      "outcome": "saved",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 54,
      "keeperDiveY": 54,
      "rebound": [
        91.8,
        61
      ],
      "desc": "Lượt 4 (Pháp): SCHUMACHER CỨU TÂY ĐỨC! Harald Schumacher bay người sang trái đẩy gọn cú sút của Didier Six, giữ Tây Đức ở lại cõi sống! (Pen 2–3)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "Pierre Littbarski",
      "num": 7,
      "keeper": "J.-L. Ettori",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 45.2,
      "keeperDiveY": 54.5,
      "desc": "Lượt 4 (Tây Đức): Pierre Littbarski sút lạnh lùng san bằng tỉ số luân lưu 3–3!"
    },
    {
      "no": 9,
      "round": 5,
      "side": "away",
      "kicker": "Michel Platini (C)",
      "num": 10,
      "keeper": "H. Schumacher",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 4,
      "targetY": 54.8,
      "keeperDiveY": 45.2,
      "desc": "Lượt 5 (Pháp): Thủ quân Michel Platini thực hiện hoàn hảo đưa Pháp dẫn 4–3!"
    },
    {
      "no": 10,
      "round": 5,
      "side": "home",
      "kicker": "K.-H. Rummenigge",
      "num": 11,
      "keeper": "J.-L. Ettori",
      "outcome": "goal",
      "style": "power",
      "penH": 4,
      "penA": 4,
      "targetY": 45.5,
      "keeperDiveY": 54,
      "desc": "Lượt 5 (Tây Đức): Karl-Heinz Rummenigge nén đau cơ đùi sút cháy lưới kéo loạt luân lưu sang lượt đột tử thứ 6! (Pen 4–4)"
    },
    {
      "no": 11,
      "round": 6,
      "side": "away",
      "kicker": "Maxime Bossis",
      "num": 4,
      "keeper": "H. Schumacher",
      "outcome": "saved",
      "style": "power",
      "penH": 4,
      "penA": 4,
      "targetY": 46,
      "keeperDiveY": 46,
      "rebound": [
        92,
        38
      ],
      "desc": "Lượt 6 Đột tử (Pháp): SCHUMACHER CẢN PHÁ LẦN THỨ HAI! Hậu vệ hào hoa Maxime Bossis không thắng được phản xạ của Schumacher! (Pen 4–4)"
    },
    {
      "no": 12,
      "round": 6,
      "side": "home",
      "kicker": "Horst Hrubesch",
      "num": 9,
      "keeper": "J.-L. Ettori",
      "outcome": "goal",
      "style": "power",
      "penH": 5,
      "penA": 4,
      "targetY": 54.6,
      "keeperDiveY": 45,
      "desc": "Lượt 6 Đột tử (Tây Đức): HORST HRUBESCH ẤN ĐỊNH ĐÊM SEVILLA 5–4! Cú sút sấm sét đưa Tây Đức vượt qua loạt luân lưu lịch sử vào Chung kết World Cup!"
    }
  ],
  "cm-chelsea-bayern-2012": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Philipp Lahm (C)",
      "num": 21,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 0,
      "targetY": 45.2,
      "keeperDiveY": 45.5,
      "desc": "Lượt 1 (Bayern): Thủ quân Philipp Lahm sút góc trái — Petr Čech chạm đầu ngón tay nhưng bóng vẫn lọt vào lưới! (Pen 1–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Juan Mata",
      "num": 10,
      "keeper": "M. Neuer",
      "outcome": "saved",
      "style": "placed",
      "penH": 1,
      "penA": 0,
      "targetY": 53.5,
      "keeperDiveY": 53.5,
      "rebound": [
        92,
        60
      ],
      "desc": "Lượt 1 (Chelsea): MANUEL NEUER CẢN PHÁ! Cú sút chân trái hơi hiền của Juan Mata bị Neuer đổ người đẩy ra! (Pen 1–0)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Mario Gómez",
      "num": 33,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 0,
      "targetY": 54.8,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Bayern): Mario Gómez sút căng chìm sát cột dọc đưa Bayern dẫn 2–0 (Čech tiếp tục đoán đúng hướng)!"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "David Luiz",
      "num": 4,
      "keeper": "M. Neuer",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 44.5,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Chelsea): Trung vệ David Luiz lấy đà xa 15m nã đại bác sấm sét tung nóc lưới Neuer! (Pen 2–1)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Manuel Neuer",
      "num": 1,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 1,
      "targetY": 45.5,
      "keeperDiveY": 46,
      "desc": "Lượt 3 (Bayern): Bất ngờ thủ môn Manuel Neuer tự bước lên sút phạt đền chìm hiểm hóc nâng tỉ số 3–1!"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Frank Lampard (C)",
      "num": 8,
      "keeper": "M. Neuer",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 49.5,
      "keeperDiveY": 55,
      "desc": "Lượt 3 (Chelsea): Thủ quân Frank Lampard sút thẳng lên nóc lưới đầy bản lĩnh giữ hy vọng cho Chelsea! (Pen 3–2)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Ivica Olić",
      "num": 11,
      "keeper": "P. Čech",
      "outcome": "saved",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 45.8,
      "keeperDiveY": 45.8,
      "rebound": [
        91.5,
        39
      ],
      "desc": "Lượt 4 (Bayern): PETR ČECH CỨU THUA! Čech bay người sang phải đẩy gọn cú sút của Ivica Olić! (Pen 3–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Ashley Cole",
      "num": 3,
      "keeper": "M. Neuer",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 3,
      "targetY": 55.2,
      "keeperDiveY": 55,
      "desc": "Lượt 4 (Chelsea): Ashley Cole sút chân trái hiểm hóc sát mép trong cột dọc gỡ hòa 3–3!"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "B. Schweinsteiger",
      "num": 31,
      "keeper": "P. Čech",
      "outcome": "saved",
      "style": "placed",
      "penH": 3,
      "penA": 3,
      "targetY": 55.8,
      "keeperDiveY": 55.8,
      "rebound": [
        93,
        62
      ],
      "desc": "Lượt 5 (Bayern): ĐẦU NGÓN TAY CỦA ČECH ĐƯA BÓNG DỘI CỘT DỌC! Schweinsteiger khựng nhịp nhưng Čech vẫn chạm nhẹ tay khiến bóng bật cột dọc ra ngoài! (Pen 3–3)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "away",
      "kicker": "Didier Drogba",
      "num": 11,
      "keeper": "M. Neuer",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 4,
      "targetY": 45.2,
      "keeperDiveY": 54.8,
      "desc": "Lượt 5 Quyết định (Chelsea): DIDIER DROGBA ĐÁNH LỪA NEUER ĐƯA CHELSEA LÊN ĐỈNH CHÂU ÂU LẦN ĐẦU TIÊN TRONG LỊCH SỬ! (Pen 3–4)"
    }
  ],
  "cm-wc1986-bra-fra": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Sócrates",
      "num": 18,
      "keeper": "J. Bats",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 0,
      "targetY": 45.8,
      "keeperDiveY": 45.8,
      "rebound": [
        91.5,
        39
      ],
      "desc": "Lượt 1 (Brazil): JOËL BATS CẢN PHÁ! Sócrates sút phạt đền không lấy đà đặc trưng nhưng Bats đổ người sang phải đẩy gọn! (Pen 0–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Yannick Stopyra",
      "num": 19,
      "keeper": "Carlos",
      "outcome": "goal",
      "style": "power",
      "penH": 0,
      "penA": 1,
      "targetY": 54.5,
      "keeperDiveY": 45,
      "desc": "Lượt 1 (Pháp): Yannick Stopyra sút căng gọn gàng đưa Pháp dẫn trước 1–0!"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Alemão",
      "num": 5,
      "keeper": "J. Bats",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Brazil): Tiền vệ Alemão dứt điểm quyết đoán gỡ hòa 1–1 cho Selecao!"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Manuel Amoros",
      "num": 2,
      "keeper": "Carlos",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 2,
      "targetY": 45.5,
      "keeperDiveY": 54.5,
      "desc": "Lượt 2 (Pháp): Hậu vệ phải Manuel Amoros đánh lừa thủ môn Carlos nâng tỉ số 2–1!"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Zico",
      "num": 10,
      "keeper": "J. Bats",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 54.8,
      "keeperDiveY": 45.5,
      "desc": "Lượt 3 (Brazil): Zico vượt qua ám ảnh đá hỏng phút 75 để sút thành công gỡ hòa 2–2!"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Bruno Bellone",
      "num": 16,
      "keeper": "Carlos",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 3,
      "targetY": 44.2,
      "keeperDiveY": 44.8,
      "desc": "Lượt 3 (Pháp): QUẢ LUÂN LƯU KỲ LẠ NHẤT LỊCH SỬ! Cú sút của Bellone đập cột dọc rồi bật trúng lưng thủ môn Carlos bay ngược vào lưới! (Pen 2–3)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Branco",
      "num": 17,
      "keeper": "J. Bats",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 4 (Brazil): Hậu vệ trái Branco sút chân trái uy lực san bằng tỉ số 3–3!"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Michel Platini (C)",
      "num": 10,
      "keeper": "Carlos",
      "outcome": "miss",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 38.2,
      "keeperDiveY": 54,
      "desc": "Lượt 4 (Pháp): PLATINI SÚT VỌT XÀ NGANG! Ngay trong ngày sinh nhật tuổi 31, thủ quân Pháp lại đưa bóng bay thẳng lên khán đài Guadalajara! (Pen 3–3)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "Júlio César",
      "num": 14,
      "keeper": "J. Bats",
      "outcome": "miss",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 41.8,
      "keeperDiveY": 54.5,
      "rebound": [
        93,
        35
      ],
      "desc": "Lượt 5 (Brazil): DỘI CỘT DỌC! Trung vệ trẻ Júlio César nã đại bác sấm sét dội thẳng cột dọc bên trái khung thành Bats bật ra ngoài! (Pen 3–3)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "away",
      "kicker": "Luis Fernández",
      "num": 9,
      "keeper": "Carlos",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 4,
      "targetY": 54.8,
      "keeperDiveY": 45.2,
      "desc": "Lượt 5 Quyết định (Pháp): LUIS FERNÁNDEZ ĐÁNH LỪA CARLOS ĐƯA ĐT PHÁP VÀO BÁN KẾT WORLD CUP 1986! (Pen 3–4)"
    }
  ],
  "cm-wc1994-final": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "Franco Baresi (C)",
      "num": 6,
      "keeper": "C. Taffarel",
      "outcome": "miss",
      "style": "power",
      "penH": 0,
      "penA": 0,
      "targetY": 38,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Ý): FRANCO BARESI SÚT VỌT XÀ! Sau 120 phút kiệt sức và chuột rút cả hai chân, thủ quân huyền thoại ĐT Ý sút bóng vọt xà ngang rồi bật khóc! (Pen 0–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "Márcio Santos",
      "num": 15,
      "keeper": "G. Pagliuca",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 0,
      "targetY": 54.2,
      "keeperDiveY": 54.2,
      "rebound": [
        92,
        60
      ],
      "desc": "Lượt 1 (Brazil): GIANLUCA PAGLIUCA CẢN PHÁ! Pagliuca bay người sang trái đẩy gọn cú sút của trung vệ Márcio Santos! (Pen 0–0)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "Demetrio Albertini",
      "num": 11,
      "keeper": "C. Taffarel",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Ý): Tiền vệ Demetrio Albertini sút gọn gàng vào góc cao mở tỉ số luân lưu 1–0 cho Azzurri!"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "Romário",
      "num": 11,
      "keeper": "G. Pagliuca",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 44.2,
      "keeperDiveY": 54.5,
      "desc": "Lượt 2 (Brazil): Romário sút dội mép trong cột dọc lăn vào lưới đầy nghẹt thở gỡ hòa 1–1!"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "Alberico Evani",
      "num": 17,
      "keeper": "C. Taffarel",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 2,
      "targetY": 49.8,
      "keeperDiveY": 45,
      "desc": "Lượt 3 (Ý): Cầu thủ dự bị Alberico Evani bình tĩnh sút thẳng vào chính giữa khung thành đưa Ý dẫn 2–1!"
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "Branco",
      "num": 6,
      "keeper": "G. Pagliuca",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 2,
      "targetY": 55.2,
      "keeperDiveY": 54.8,
      "desc": "Lượt 3 (Brazil): Hậu vệ trái Branco sút chìm sấm sét sát cột dọc san bằng tỉ số 2–2!"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "Daniele Massaro",
      "num": 19,
      "keeper": "C. Taffarel",
      "outcome": "saved",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 53.8,
      "keeperDiveY": 53.8,
      "rebound": [
        91.5,
        59
      ],
      "desc": "Lượt 4 (Ý): CLÁUDIO TAFFAREL CỨU THUA! Taffarel đổ người sang trái cản phá xuất sắc cú đá của Daniele Massaro! (Pen 2–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "Dunga (C)",
      "num": 8,
      "keeper": "G. Pagliuca",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 4 (Brazil): Thủ quân Dunga sút quyết đoán đưa Brazil vươn lên dẫn 3–2 trước lượt cuối!"
    },
    {
      "no": 9,
      "round": 5,
      "side": "away",
      "kicker": "Roberto Baggio",
      "num": 10,
      "keeper": "C. Taffarel",
      "outcome": "miss",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 37.5,
      "keeperDiveY": 45.5,
      "desc": "Lượt 5 Quyết định (Ý): ROBERTO BAGGIO SÚT VỌT XÀ LÊN BẦU TRỜI PASADENA! Baggio đứng lặng cúi gằm đầu trong khi Taffarel quỳ gối vươn hai tay lên trời ăn mừng ngôi vô địch World Cup thứ 4 của Brazil! (Pen 3–2)"
    }
  ],
  "cm-wc2010-uru-gha": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Diego Forlán",
      "num": 10,
      "keeper": "R. Kingson",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 0,
      "targetY": 54.8,
      "keeperDiveY": 45.2,
      "desc": "Lượt 1 (Uruguay): Ngôi sao số 10 Diego Forlán đánh lừa thủ môn Kingson mở tỉ số luân lưu 1–0!"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Asamoah Gyan",
      "num": 3,
      "keeper": "F. Muslera",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 44.5,
      "keeperDiveY": 45,
      "desc": "Lượt 1 (Ghana): Đầy bản lĩnh chỉ vài phút sau cú đá hỏng phút 120+2, Asamoah Gyan nã đại bác vào góc chữ A gỡ hòa 1–1!"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Mauricio Victorino",
      "num": 6,
      "keeper": "R. Kingson",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 46.2,
      "keeperDiveY": 54.5,
      "desc": "Lượt 2 (Uruguay): Trung vệ Mauricio Victorino sút căng lên nóc lưới đưa Uruguay dẫn 2–1!"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Stephen Appiah",
      "num": 10,
      "keeper": "F. Muslera",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 45.4,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Ghana): Lão tướng Stephen Appiah dứt điểm gọn gàng san bằng tỉ số 2–2!"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Andrés Scotti",
      "num": 19,
      "keeper": "R. Kingson",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 49.5,
      "keeperDiveY": 45,
      "desc": "Lượt 3 (Uruguay): Trung vệ dự bị Andrés Scotti sút thẳng cực mạnh vào giữa khung thành nâng tỉ số 3–2!"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "John Mensah (C)",
      "num": 5,
      "keeper": "F. Muslera",
      "outcome": "saved",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 53.5,
      "keeperDiveY": 53.5,
      "rebound": [
        92,
        58
      ],
      "desc": "Lượt 3 (Ghana): MUSLERA CẢN PHÁ! Thủ quân John Mensah lấy đà chỉ một bước sút quá nhẹ bị Fernando Muslera bắt bài! (Pen 3–2)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Maxi Pereira",
      "num": 16,
      "keeper": "R. Kingson",
      "outcome": "miss",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 38.2,
      "keeperDiveY": 45.5,
      "desc": "Lượt 4 (Uruguay): Maxi Pereira sút vọt thẳng lên khán đài Johannesburg bỏ lỡ cơ hội nới rộng cách biệt! (Pen 3–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Dominic Adiyiah",
      "num": 18,
      "keeper": "F. Muslera",
      "outcome": "saved",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 54.8,
      "keeperDiveY": 54.8,
      "rebound": [
        91.5,
        61
      ],
      "desc": "Lượt 4 (Ghana): MUSLERA CẢN PHÁ LẦN THỨ HAI! Chính Adiyiah bị Suárez chặn bóng bằng tay phút 120 lại không thắng được pha bay người xuất thần của Muslera! (Pen 3–2)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "Sebastián Abreu",
      "num": 13,
      "keeper": "R. Kingson",
      "outcome": "goal",
      "style": "panenka",
      "penH": 4,
      "penA": 2,
      "targetY": 50,
      "keeperDiveY": 55,
      "desc": "Lượt 5 Quyết định (Uruguay): CÚ PANENKA LẠNH GÁY CỦA \"EL LOCO\" ABREU! Abreu nhẹ nhàng xúc bóng bổng vào chính giữa khung thành đưa Uruguay vào Bán kết World Cup 2010! (Pen 4–2)"
    }
  ],
  "cm-asian2019-jor-vn": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "Quế Ngọc Hải (C)",
      "num": 3,
      "keeper": "A. Shafi",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 54.8,
      "keeperDiveY": 45.5,
      "desc": "Lượt 1 (Việt Nam sút trước): Thủ quân Quế Ngọc Hải nhảy chân sáo đánh lừa Amer Shafi mở tỉ số luân lưu 0–1!"
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "Baha' Abdel-Rahman",
      "num": 4,
      "keeper": "Đ. Văn Lâm",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 45.2,
      "keeperDiveY": 54.5,
      "desc": "Lượt 1 (Jordan): Baha' Abdel-Rahman sút căng vào góc cao san bằng tỉ số 1–1!"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "Đỗ Hùng Dũng",
      "num": 16,
      "keeper": "A. Shafi",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 2,
      "targetY": 45.5,
      "keeperDiveY": 54.2,
      "desc": "Lượt 2 (Việt Nam): Đỗ Hùng Dũng đặt lòng điềm tĩnh đánh lừa Amer Shafi đưa Việt Nam dẫn 1–2!"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "Baha' Faisal",
      "num": 9,
      "keeper": "Đ. Văn Lâm",
      "outcome": "miss",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 39.2,
      "keeperDiveY": 46,
      "rebound": [
        90,
        48
      ],
      "desc": "Lượt 2 (Jordan): DỘI XÀ NGANG! Tiền đạo dự bị Baha' Faisal sút quá căng dội thẳng xà ngang khung thành Đặng Văn Lâm bật ra! (Pen 1–2)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "Lương Xuân Trường",
      "num": 6,
      "keeper": "A. Shafi",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 3,
      "targetY": 55.2,
      "keeperDiveY": 54.8,
      "desc": "Lượt 3 (Việt Nam): Lương Xuân Trường sút chìm sát mép trong cột dọc vượt qua đầu ngón tay Shafi nâng tỉ số 1–3!"
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "Ahmed Samir",
      "num": 10,
      "keeper": "Đ. Văn Lâm",
      "outcome": "saved",
      "style": "placed",
      "penH": 1,
      "penA": 3,
      "targetY": 45.8,
      "keeperDiveY": 45.8,
      "rebound": [
        91.5,
        39
      ],
      "desc": "Lượt 3 (Jordan): ĐẶNG VĂN LÂM CỨU THUA XUẤT THẦN! Văn Lâm bay người hết cỡ sang phải đẩy gọn cú sút của số 10 Ahmed Samir! (Pen 1–3)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "Trần Minh Vương",
      "num": 14,
      "keeper": "A. Shafi",
      "outcome": "saved",
      "style": "placed",
      "penH": 1,
      "penA": 3,
      "targetY": 53.8,
      "keeperDiveY": 53.8,
      "rebound": [
        92,
        59
      ],
      "desc": "Lượt 4 (Việt Nam): Thủ thành kỳ cựu Amer Shafi đoán đúng hướng cản phá cú sút của Trần Minh Vương! (Pen 1–3)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "Ahmad Ersan",
      "num": 14,
      "keeper": "Đ. Văn Lâm",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 3,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 4 (Jordan): Ahmad Ersan sút quyết đoán rút ngắn tỉ số luân lưu xuống 2–3!"
    },
    {
      "no": 9,
      "round": 5,
      "side": "away",
      "kicker": "Bùi Tiến Dũng",
      "num": 4,
      "keeper": "A. Shafi",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 4,
      "targetY": 54.8,
      "keeperDiveY": 45.2,
      "desc": "Lượt 5 Quyết định (Việt Nam): TRUNG VỆ BÙI TIẾN DŨNG ĐÁNH LỪA AMER SHAFI RỒI CHÀO QUÂN ĐỘI — ĐT VIỆT NAM TIẾN VÀO TỨ KẾT ASIAN CUP 2019! (Pen 2–4)"
    }
  ],
  "cm-wc2006-final": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Andrea Pirlo",
      "num": 21,
      "keeper": "F. Barthez",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 0,
      "targetY": 48.5,
      "keeperDiveY": 54.5,
      "desc": "Lượt 1 (Ý): Andrea Pirlo sút quyết đoán vào chính giữa nóc lưới khi Barthez đổ người sang trái! (Pen 1–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Sylvain Wiltord",
      "num": 11,
      "keeper": "G. Buffon",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 45.2,
      "keeperDiveY": 54.5,
      "desc": "Lượt 1 (Pháp): Sylvain Wiltord đặt lòng chìm gọn gàng vào góc phải đánh lừa Buffon! (Pen 1–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Marco Materazzi",
      "num": 23,
      "keeper": "F. Barthez",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 54.5,
      "keeperDiveY": 45,
      "desc": "Lượt 2 (Ý): Marco Materazzi tung cú sút chân trái cực căng vào góc trái đánh bại Barthez! (Pen 2–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "David Trezeguet",
      "num": 20,
      "keeper": "G. Buffon",
      "outcome": "post",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 43.2,
      "keeperDiveY": 54.5,
      "rebound": [
        93.5,
        45.5
      ],
      "desc": "Lượt 2 (Pháp): DỘI XÀ NGANG! David Trezeguet sút cực mạnh trúng mép dưới xà ngang nảy ra ngoài vạch vôi! (Pen 2–1)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Daniele De Rossi",
      "num": 4,
      "keeper": "F. Barthez",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 1,
      "targetY": 44.8,
      "keeperDiveY": 54,
      "desc": "Lượt 3 (Ý): Daniele De Rossi sút căng găm thẳng góc cao bên phải không cho Barthez cơ hội! (Pen 3–1)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Éric Abidal",
      "num": 3,
      "keeper": "G. Buffon",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 54.4,
      "keeperDiveY": 45.5,
      "desc": "Lượt 3 (Pháp): Éric Abidal lạnh lùng sút chân trái vào góc thấp đánh lừa Buffon! (Pen 3–2)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Alessandro Del Piero",
      "num": 7,
      "keeper": "F. Barthez",
      "outcome": "goal",
      "style": "placed",
      "penH": 4,
      "penA": 2,
      "targetY": 44.6,
      "keeperDiveY": 54.2,
      "desc": "Lượt 4 (Ý): Alessandro Del Piero sút đẳng cấp găm thẳng góc chữ A bên phải! (Pen 4–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Willy Sagnol",
      "num": 19,
      "keeper": "G. Buffon",
      "outcome": "goal",
      "style": "power",
      "penH": 4,
      "penA": 3,
      "targetY": 45,
      "keeperDiveY": 54,
      "desc": "Lượt 4 (Pháp): Willy Sagnol giữ lại hy vọng cuối cùng cho Pháp bằng cú sút chính xác vào góc phải! (Pen 4–3)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "Fabio Grosso",
      "num": 3,
      "keeper": "F. Barthez",
      "outcome": "goal",
      "style": "power",
      "penH": 5,
      "penA": 3,
      "targetY": 44.4,
      "keeperDiveY": 54.5,
      "desc": "Lượt 5 (Ý): VÀOOO! Fabio Grosso sút chân trái hoàn hảo vào góc cao! Ý VÔ ĐỊCH WORLD CUP 2006 (Pen 5–3)!"
    }
  ],
  "cm-wc2022-ned-arg": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Virgil van Dijk (C)",
      "num": 4,
      "keeper": "E. Martínez",
      "outcome": "saved",
      "style": "power",
      "penH": 0,
      "penA": 0,
      "targetY": 45.2,
      "keeperDiveY": 45.2,
      "rebound": [
        92,
        40
      ],
      "desc": "Lượt 1 (Hà Lan): DIBU MARTÍNEZ CẢN PHÁ! Martínez đổ người đúng hướng đẩy cú sút cực mạnh của Van Dijk! (Pen 0–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Lionel Messi (C)",
      "num": 10,
      "keeper": "A. Noppert",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 53.5,
      "keeperDiveY": 50,
      "desc": "Lượt 1 (Argentina): Lionel Messi thong dong sút nhẹ vào góc trái khi Noppert đứng chôn chân! (Pen 0–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Steven Berghuis",
      "num": 11,
      "keeper": "E. Martínez",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 54,
      "keeperDiveY": 54,
      "rebound": [
        92,
        60
      ],
      "desc": "Lượt 2 (Hà Lan): LẠI LÀ DIBU MARTÍNEZ! Cản phá liên tiếp quả thứ hai trước Steven Berghuis! (Pen 0–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Leandro Paredes",
      "num": 5,
      "keeper": "A. Noppert",
      "outcome": "goal",
      "style": "power",
      "penH": 0,
      "penA": 2,
      "targetY": 45,
      "keeperDiveY": 46.5,
      "desc": "Lượt 2 (Argentina): Leandro Paredes sút cực căng vào góc phải đánh bại Noppert! (Pen 0–2)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Teun Koopmeiners",
      "num": 20,
      "keeper": "E. Martínez",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 2,
      "targetY": 54.4,
      "keeperDiveY": 45.5,
      "desc": "Lượt 3 (Hà Lan): Koopmeiners sút chân trái chuẩn xác rút ngắn tỉ số luân lưu! (Pen 1–2)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Gonzalo Montiel",
      "num": 4,
      "keeper": "A. Noppert",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 3,
      "targetY": 54.2,
      "keeperDiveY": 45.5,
      "desc": "Lượt 3 (Argentina): Gonzalo Montiel lạnh lùng đánh lừa Noppert nâng tỉ số 3–1! (Pen 1–3)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Wout Weghorst",
      "num": 19,
      "keeper": "E. Martínez",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 45.2,
      "keeperDiveY": 54.2,
      "desc": "Lượt 4 (Hà Lan): Weghorst tiếp tục giữ lạnh cái đầu đánh lừa Dibu Martínez! (Pen 2–3)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Enzo Fernández",
      "num": 24,
      "keeper": "A. Noppert",
      "outcome": "miss",
      "style": "power",
      "penH": 2,
      "penA": 3,
      "targetY": 58.2,
      "keeperDiveY": 46,
      "desc": "Lượt 4 (Argentina): RA NGOÀI! Enzo Fernández sút chệch cột dọc trái khiến loạt 11m thêm kịch tính! (Pen 2–3)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "Luuk de Jong",
      "num": 9,
      "keeper": "E. Martínez",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 3,
      "targetY": 54,
      "keeperDiveY": 45.5,
      "desc": "Lượt 5 (Hà Lan): Luuk de Jong sút chính xác gỡ hòa 3–3 dồn áp lực lên lượt cuối! (Pen 3–3)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "away",
      "kicker": "Lautaro Martínez",
      "num": 22,
      "keeper": "A. Noppert",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 4,
      "targetY": 54.6,
      "keeperDiveY": 45.2,
      "desc": "Lượt 5 (Argentina): VÀOOO! Lautaro Martínez sút căng vào góc trái đưa Argentina vào Bán kết (Pen 3–4)!"
    }
  ],
  "cm-euro2020-final": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Domenico Berardi",
      "num": 11,
      "keeper": "J. Pickford",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 0,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 1 (Ý): Berardi lạnh lùng đánh lừa Pickford mở màn loạt luân lưu! (Pen 1–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Harry Kane (C)",
      "num": 9,
      "keeper": "G. Donnarumma",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 54.8,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Anh): Harry Kane sút sệt cực căng vào góc trái dù Donnarumma đoán đúng hướng! (Pen 1–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Andrea Belotti",
      "num": 9,
      "keeper": "J. Pickford",
      "outcome": "saved",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 54,
      "keeperDiveY": 54,
      "rebound": [
        92,
        60
      ],
      "desc": "Lượt 2 (Ý): PICKFORD CẢN PHÁ! Thủ môn tuyển Anh bay người đẩy cú sút của Belotti! (Pen 1–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Harry Maguire",
      "num": 6,
      "keeper": "G. Donnarumma",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 44.2,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Anh): Harry Maguire sút cháy lưới góc chữ A làm vỡ luôn camera khung thành! (Pen 1–2)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Leonardo Bonucci",
      "num": 19,
      "keeper": "J. Pickford",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 2,
      "targetY": 44.8,
      "keeperDiveY": 54,
      "desc": "Lượt 3 (Ý): Bonucci sút căng vào góc cao gỡ hòa 2–2! (Pen 2–2)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Marcus Rashford",
      "num": 11,
      "keeper": "G. Donnarumma",
      "outcome": "post",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 56.8,
      "keeperDiveY": 45,
      "rebound": [
        94,
        62
      ],
      "desc": "Lượt 3 (Anh): DỘI CỘT DỌC! Rashford đánh lừa được Donnarumma nhưng bóng lại trúng mép ngoài cột dọc trái! (Pen 2–2)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Federico Bernardeschi",
      "num": 20,
      "keeper": "J. Pickford",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 2,
      "targetY": 50,
      "keeperDiveY": 45.2,
      "desc": "Lượt 4 (Ý): Bernardeschi sút thẳng giữa khung thành đưa Ý vượt lên 3–2! (Pen 3–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Jadon Sancho",
      "num": 17,
      "keeper": "G. Donnarumma",
      "outcome": "saved",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 45.6,
      "keeperDiveY": 45.6,
      "rebound": [
        92,
        40
      ],
      "desc": "Lượt 4 (Anh): DONNARUMMA CẢN PHÁ! Đổ người xuất sắc đẩy cú sút của Jadon Sancho! (Pen 3–2)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "Jorginho",
      "num": 8,
      "keeper": "J. Pickford",
      "outcome": "saved",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 54,
      "keeperDiveY": 54,
      "rebound": [
        93,
        56
      ],
      "desc": "Lượt 5 (Ý): PICKFORD CỨU TUYỂN ANH! Pickford đẩy được cú đá nhảy chân sáo của Jorginho dội cột dọc! (Pen 3–2)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "away",
      "kicker": "Bukayo Saka",
      "num": 25,
      "keeper": "G. Donnarumma",
      "outcome": "saved",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 54.2,
      "keeperDiveY": 54.2,
      "rebound": [
        92,
        60
      ],
      "desc": "Lượt 5 (Anh): DONNARUMMA NGƯỜI HÙNG! Cản phá cú sút của Bukayo Saka — Ý VÔ ĐỊCH EURO 2020 (Pen 3–2)!"
    }
  ],
  "cm-copa2015-final": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Matías Fernández",
      "num": 14,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 0,
      "targetY": 44.2,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Chile): Matías Fernández sút hoàn hảo găm góc chữ A không thể cản phá! (Pen 1–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Lionel Messi (C)",
      "num": 10,
      "keeper": "C. Bravo",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 54.4,
      "keeperDiveY": 45.5,
      "desc": "Lượt 1 (Argentina): Lionel Messi đánh lừa Bravo gỡ hòa 1–1! (Pen 1–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Arturo Vidal",
      "num": 8,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 54.5,
      "keeperDiveY": 53.5,
      "desc": "Lượt 2 (Chile): Arturo Vidal sút cực mạnh xuyên qua đầu ngón tay Romero! (Pen 2–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Gonzalo Higuaín",
      "num": 9,
      "keeper": "C. Bravo",
      "outcome": "miss",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 41,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Argentina): VỌT XÀ NGANG! Gonzalo Higuaín sút thẳng lên khán đài! (Pen 2–1)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Charles Aránguiz",
      "num": 20,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 1,
      "targetY": 44.5,
      "keeperDiveY": 54,
      "desc": "Lượt 3 (Chile): Aránguiz sút căng như búa bổ vào góc cao! (Pen 3–1)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Éver Banega",
      "num": 19,
      "keeper": "C. Bravo",
      "outcome": "saved",
      "style": "placed",
      "penH": 3,
      "penA": 1,
      "targetY": 46,
      "keeperDiveY": 46,
      "rebound": [
        92,
        41
      ],
      "desc": "Lượt 3 (Argentina): CLAUDIO BRAVO CẢN PHÁ! Bravo đổ người chính xác bắt gọn cú đá của Banega! (Pen 3–1)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Alexis Sánchez",
      "num": 7,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "panenka",
      "penH": 4,
      "penA": 1,
      "targetY": 50,
      "keeperDiveY": 45,
      "desc": "Lượt 4 (Chile): PANENKA BẤT TỬ! Alexis Sánchez bấm bóng nhẹ nhàng vào giữa khung thành — CHILE VÔ ĐỊCH COPA AMÉRICA 2015 (Pen 4–1)!"
    }
  ],
  "cm-ucl2008-final": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "Carlos Tévez",
      "num": 32,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 0,
      "targetY": 45.4,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Man Utd): Carlos Tévez lạnh lùng đánh lừa Petr Čech! (Pen 1–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "Michael Ballack",
      "num": 13,
      "keeper": "E. van der Sar",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 45,
      "keeperDiveY": 54.2,
      "desc": "Lượt 1 (Chelsea): Michael Ballack sút căng vào góc phải gỡ hòa 1–1! (Pen 1–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "Michael Carrick",
      "num": 16,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 1,
      "targetY": 54.2,
      "keeperDiveY": 45.5,
      "desc": "Lượt 2 (Man Utd): Michael Carrick dứt điểm chuẩn xác vào góc trái! (Pen 2–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "Juliano Belletti",
      "num": 35,
      "keeper": "E. van der Sar",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Chelsea): Juliano Belletti (vừa vào sân phút 120) sút gọn gàng gỡ hòa 2–2! (Pen 2–2)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "Cristiano Ronaldo",
      "num": 7,
      "keeper": "P. Čech",
      "outcome": "saved",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 46,
      "keeperDiveY": 46,
      "rebound": [
        92,
        41
      ],
      "desc": "Lượt 3 (Man Utd): PETR ČECH CẢN PHÁ! Ronaldo khựng nhịp rồi sút bị Čech bay người đẩy ra! (Pen 2–2)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "Frank Lampard",
      "num": 8,
      "keeper": "E. van der Sar",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 3,
      "targetY": 54.6,
      "keeperDiveY": 45.5,
      "desc": "Lượt 3 (Chelsea): Frank Lampard sút căng đưa Chelsea dẫn trước 3–2! (Pen 2–3)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "Owen Hargreaves",
      "num": 4,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 44.2,
      "keeperDiveY": 54,
      "desc": "Lượt 4 (Man Utd): Owen Hargreaves sút cháy góc chữ A gỡ hòa 3–3! (Pen 3–3)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "Ashley Cole",
      "num": 3,
      "keeper": "E. van der Sar",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 4,
      "targetY": 54.4,
      "keeperDiveY": 53.5,
      "desc": "Lượt 4 (Chelsea): Ashley Cole sút xuyên qua tay Van der Sar nâng tỉ số 4–3! (Pen 3–4)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "Nani",
      "num": 17,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "power",
      "penH": 4,
      "penA": 4,
      "targetY": 54.5,
      "keeperDiveY": 53.5,
      "desc": "Lượt 5 (Man Utd): Nani sút cực mạnh xuyên qua đầu ngón tay Čech giữ hy vọng 4–4! (Pen 4–4)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "away",
      "kicker": "John Terry (C)",
      "num": 26,
      "keeper": "E. van der Sar",
      "outcome": "post",
      "style": "power",
      "penH": 4,
      "penA": 4,
      "targetY": 42.8,
      "keeperDiveY": 54.5,
      "rebound": [
        94,
        38
      ],
      "desc": "Lượt 5 (Chelsea): CÚ TRƯỢT CHÂN ĐỊNH MỆNH! John Terry trượt chân trụ trên cỏ ướt, bóng dội cột dọc ra ngoài! (Pen 4–4)"
    },
    {
      "no": 11,
      "round": 6,
      "side": "home",
      "kicker": "Anderson",
      "num": 8,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "power",
      "penH": 5,
      "penA": 4,
      "targetY": 49.5,
      "keeperDiveY": 45.2,
      "desc": "Lượt 6 (Man Utd): Anderson sút căng chính giữa nóc lưới! (Pen 5–4)"
    },
    {
      "no": 12,
      "round": 6,
      "side": "away",
      "kicker": "Salomon Kalou",
      "num": 21,
      "keeper": "E. van der Sar",
      "outcome": "goal",
      "style": "placed",
      "penH": 5,
      "penA": 5,
      "targetY": 54.4,
      "keeperDiveY": 45.2,
      "desc": "Lượt 6 (Chelsea): Salomon Kalou đánh lừa Van der Sar gỡ hòa 5–5! (Pen 5–5)"
    },
    {
      "no": 13,
      "round": 7,
      "side": "home",
      "kicker": "Ryan Giggs",
      "num": 11,
      "keeper": "P. Čech",
      "outcome": "goal",
      "style": "placed",
      "penH": 6,
      "penA": 5,
      "targetY": 45.2,
      "keeperDiveY": 54.2,
      "desc": "Lượt 7 (Man Utd): Lão tướng Ryan Giggs bản lĩnh đánh lừa Čech nâng tỉ số 6–5! (Pen 6–5)"
    },
    {
      "no": 14,
      "round": 7,
      "side": "away",
      "kicker": "Nicolas Anelka",
      "num": 39,
      "keeper": "E. van der Sar",
      "outcome": "saved",
      "style": "placed",
      "penH": 6,
      "penA": 5,
      "targetY": 45.6,
      "keeperDiveY": 45.6,
      "rebound": [
        92,
        40
      ],
      "desc": "Lượt 7 (Chelsea): VAN DER SAR NGƯỜI HÙNG! Cản phá cú sút của Anelka — MAN UTD VÔ ĐỊCH C1 2008 (Pen 6–5)!"
    }
  ],
  "cm-u23-2018-iraq": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "Vũ Văn Thanh",
      "num": 17,
      "keeper": "A. Basil",
      "outcome": "goal",
      "style": "power",
      "penH": 0,
      "penA": 1,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (U23 Việt Nam): Vũ Văn Thanh sút lạnh lùng mở màn hoàn hảo! (Pen 0–1)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "Bashar Resan (C)",
      "num": 14,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 54,
      "keeperDiveY": 54,
      "rebound": [
        92,
        60
      ],
      "desc": "Lượt 1 (U23 Iraq): BÙI TIẾN DŨNG CẢN PHÁ! Đổ người chuẩn xác đẩy cú sút của đội trưởng Iraq! (Pen 0–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "Nguyễn Quang Hải",
      "num": 19,
      "keeper": "A. Basil",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 2,
      "targetY": 54.4,
      "keeperDiveY": 45.5,
      "desc": "Lượt 2 (U23 Việt Nam): Quang Hải sút chân trái cực hiểm nâng tỉ số 2–0! (Pen 0–2)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "Ayman Hussein",
      "num": 18,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 45,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (U23 Iraq): Ayman Hussein rút ngắn 1–2 cho Iraq! (Pen 1–2)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "Lương Xuân Trường (C)",
      "num": 6,
      "keeper": "A. Basil",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 3,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 3 (U23 Việt Nam): Đội trưởng Xuân Trường sút cực kỳ tự tin nâng tỉ số 3–1! (Pen 1–3)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "Alaa Mhawi",
      "num": 13,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 3,
      "targetY": 54.2,
      "keeperDiveY": 45.5,
      "desc": "Lượt 3 (U23 Iraq): Alaa Mhawi giữ hy vọng 2–3 cho Iraq! (Pen 2–3)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "Hà Đức Chinh",
      "num": 13,
      "keeper": "A. Basil",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 4,
      "targetY": 54.6,
      "keeperDiveY": 45.5,
      "desc": "Lượt 4 (U23 Việt Nam): Hà Đức Chinh sút căng vào góc trái nâng tỉ số 4–2! (Pen 2–4)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "Amjad Attwan",
      "num": 16,
      "keeper": "Bùi Tiến Dũng",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 4,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 4 (U23 Iraq): Iraq rút ngắn 3–4 dồn toàn bộ ánh nhìn vào lượt cuối! (Pen 3–4)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "away",
      "kicker": "Bùi Tiến Dũng (CB)",
      "num": 4,
      "keeper": "A. Basil",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 5,
      "targetY": 44.8,
      "keeperDiveY": 54.2,
      "desc": "Lượt 5 (U23 Việt Nam): VÀOOO! Trung vệ Bùi Tiến Dũng sút cháy lưới — U23 VIỆT NAM VÀO BÁN KẾT CHÂU Á (Pen 3–5)!"
    }
  ],
  "cm-copa2004-final": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "A. D'Alessandro",
      "num": 10,
      "keeper": "Júlio César",
      "outcome": "saved",
      "style": "placed",
      "penH": 0,
      "penA": 0,
      "targetY": 54.2,
      "keeperDiveY": 54.2,
      "desc": "Lượt 1 (Argentina): JÚLIO CÉSAR CẢN PHÁ! Thủ môn Brazil đổ người xuất sắc chặn cú đá của D'Alessandro! (Pen 0–0)",
      "rebound": [
        91.5,
        61
      ]
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "Adriano",
      "num": 7,
      "keeper": "R. Abbondanzieri",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 0,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Brazil): Adriano sút chân trái sấm sét mở tỷ số loạt luân lưu! (Pen 1–0)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "G. Heinze",
      "num": 6,
      "keeper": "Júlio César",
      "outcome": "missed",
      "style": "power",
      "penH": 1,
      "penA": 0,
      "targetY": 39.5,
      "keeperDiveY": 46,
      "desc": "Lượt 2 (Argentina): HỎNG ĂN! Gabriel Heinze sút bóng vọt xà ngang! (Pen 1–0)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "Edu",
      "num": 11,
      "keeper": "R. Abbondanzieri",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 0,
      "targetY": 54.6,
      "keeperDiveY": 45.4,
      "desc": "Lượt 2 (Brazil): Edu lạnh lùng đánh lừa Abbondanzieri nâng tỷ số 2–0! (Pen 2–0)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "Kily González",
      "num": 18,
      "keeper": "Júlio César",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 45,
      "keeperDiveY": 53.5,
      "desc": "Lượt 3 (Argentina): Kily González sút căng rút ngắn 1–2! (Pen 2–1)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "Diego",
      "num": 19,
      "keeper": "R. Abbondanzieri",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 1,
      "targetY": 54.2,
      "keeperDiveY": 46,
      "desc": "Lượt 3 (Brazil): Diego thực hiện chuẩn xác nâng tỷ số 3–1! (Pen 3–1)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "J. P. Sorín",
      "num": 3,
      "keeper": "Júlio César",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 46,
      "keeperDiveY": 54,
      "desc": "Lượt 4 (Argentina): Đội trưởng Sorín giữ lại hy vọng mong manh 2–3! (Pen 3–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "Juan",
      "num": 4,
      "keeper": "R. Abbondanzieri",
      "outcome": "goal",
      "style": "power",
      "penH": 4,
      "penA": 2,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 4 (Brazil): VÀO! Trung vệ Juan ấn định chiến thắng 4–2, Brazil vô địch Copa América 2004! (Pen 4–2)"
    }
  ],
  "cm-copa2016-final": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "A. Vidal",
      "num": 8,
      "keeper": "S. Romero",
      "outcome": "saved",
      "style": "power",
      "penH": 0,
      "penA": 0,
      "targetY": 54,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Chile): ROMERO CẢN PHÁ! Sergio Romero đổ người chặn cú sút căng của Arturo Vidal! (Pen 0–0)",
      "rebound": [
        91.5,
        60
      ]
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "L. Messi (C)",
      "num": 10,
      "keeper": "C. Bravo",
      "outcome": "missed",
      "style": "power",
      "penH": 0,
      "penA": 0,
      "targetY": 39.2,
      "keeperDiveY": 45.8,
      "desc": "Lượt 1 (Argentina): CÚ SỐC METLIFE! Lionel Messi sút bóng vọt xà ngang! (Pen 0–0)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "N. Castillo",
      "num": 19,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "power",
      "penH": 0,
      "penA": 1,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 2 (Chile): Nicolás Castillo sút căng mở tỷ số loạt luân lưu! (Pen 0–1)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "J. Mascherano",
      "num": 14,
      "keeper": "C. Bravo",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 54.4,
      "keeperDiveY": 46,
      "desc": "Lượt 2 (Argentina): Mascherano gỡ hòa 1–1 lạnh lùng! (Pen 1–1)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "C. Aránguiz",
      "num": 20,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 2,
      "targetY": 44.8,
      "keeperDiveY": 53.6,
      "desc": "Lượt 3 (Chile): Aránguiz sút tung nóc lưới đưa Chile dẫn 2–1! (Pen 1–2)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "S. Agüero",
      "num": 11,
      "keeper": "C. Bravo",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 54.2,
      "keeperDiveY": 45.8,
      "desc": "Lượt 3 (Argentina): Agüero san bằng 2–2! (Pen 2–2)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "J. Beausejour",
      "num": 15,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 54.6,
      "keeperDiveY": 46.2,
      "desc": "Lượt 4 (Chile): Beausejour sút chân trái hiểm hóc nâng 3–2! (Pen 2–3)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "L. Biglia",
      "num": 6,
      "keeper": "C. Bravo",
      "outcome": "saved",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 45.6,
      "keeperDiveY": 45.6,
      "desc": "Lượt 4 (Argentina): CLAUDIO BRAVO CẢN PHÁ! Đội trưởng Chile chặn đứng cú sút của Biglia! (Pen 2–3)",
      "rebound": [
        91.5,
        40
      ]
    },
    {
      "no": 9,
      "round": 5,
      "side": "away",
      "kicker": "F. Silva",
      "num": 5,
      "keeper": "S. Romero",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 4,
      "targetY": 54.2,
      "keeperDiveY": 45.4,
      "desc": "Lượt 5 (Chile): VÀO! Francisco Silva ấn định 4–2 — Chile bảo vệ thành công ngôi vương Copa América! (Pen 2–4)"
    }
  ],
  "cm-euro2020-fra-sui": [
    {
      "no": 1,
      "round": 1,
      "side": "away",
      "kicker": "M. Gavranović",
      "num": 19,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "placed",
      "penH": 0,
      "penA": 1,
      "targetY": 54.4,
      "keeperDiveY": 46,
      "desc": "Lượt 1 (Thụy Sĩ): Gavranović lạnh lùng mở tỷ số! (Pen 0–1)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "home",
      "kicker": "P. Pogba",
      "num": 6,
      "keeper": "Y. Sommer",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 44.6,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Pháp): Pogba sút góc cao cực căng gỡ hòa 1–1! (Pen 1–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "away",
      "kicker": "F. Schär",
      "num": 22,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 2,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 2 (Thụy Sĩ): Fabian Schär đánh lừa Lloris! (Pen 1–2)"
    },
    {
      "no": 4,
      "round": 2,
      "side": "home",
      "kicker": "O. Giroud",
      "num": 9,
      "keeper": "Y. Sommer",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 54.2,
      "keeperDiveY": 45.8,
      "desc": "Lượt 2 (Pháp): Giroud sút chân trái chuẩn xác! (Pen 2–2)"
    },
    {
      "no": 5,
      "round": 3,
      "side": "away",
      "kicker": "M. Akanji",
      "num": 5,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 3,
      "targetY": 54.6,
      "keeperDiveY": 46.2,
      "desc": "Lượt 3 (Thụy Sĩ): Akanji dứt điểm gọn gàng nâng 3–2! (Pen 2–3)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "home",
      "kicker": "M. Thuram",
      "num": 26,
      "keeper": "Y. Sommer",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 45.2,
      "keeperDiveY": 54,
      "desc": "Lượt 3 (Pháp): Marcus Thuram gỡ hòa 3–3! (Pen 3–3)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "away",
      "kicker": "R. Vargas",
      "num": 11,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 4,
      "targetY": 45.8,
      "keeperDiveY": 46.4,
      "desc": "Lượt 4 (Thụy Sĩ): Lloris chạm tay nhưng bóng vẫn bay vào lưới! (Pen 3–4)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "home",
      "kicker": "P. Kimpembe",
      "num": 3,
      "keeper": "Y. Sommer",
      "outcome": "goal",
      "style": "power",
      "penH": 4,
      "penA": 4,
      "targetY": 44.8,
      "keeperDiveY": 53.8,
      "desc": "Lượt 4 (Pháp): Kimpembe sút nóc lưới cân bằng 4–4! (Pen 4–4)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "away",
      "kicker": "A. Mehmedi",
      "num": 18,
      "keeper": "H. Lloris",
      "outcome": "goal",
      "style": "placed",
      "penH": 4,
      "penA": 5,
      "targetY": 54.4,
      "keeperDiveY": 45.6,
      "desc": "Lượt 5 (Thụy Sĩ): Mehmedi đá thành công — áp lực đè nặng lên Mbappé! (Pen 4–5)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "home",
      "kicker": "K. Mbappé",
      "num": 10,
      "keeper": "Y. Sommer",
      "outcome": "saved",
      "style": "placed",
      "penH": 4,
      "penA": 5,
      "targetY": 54,
      "keeperDiveY": 54,
      "desc": "Lượt 5 (Pháp): YANN SOMMER CẢN PHÁ! Sommer đổ người chặn cú sút của Mbappé — Thụy Sĩ tạo địa chấn 5–4! (Pen 4–5)",
      "rebound": [
        91.5,
        61
      ]
    }
  ],
  "cm-wc1998-arg-eng": [
    {
      "no": 1,
      "round": 1,
      "side": "home",
      "kicker": "S. Berti",
      "num": 16,
      "keeper": "D. Seaman",
      "outcome": "goal",
      "style": "placed",
      "penH": 1,
      "penA": 0,
      "targetY": 54.2,
      "keeperDiveY": 46,
      "desc": "Lượt 1 (Argentina): Sergio Berti mở tỷ số gọn gàng! (Pen 1–0)"
    },
    {
      "no": 2,
      "round": 1,
      "side": "away",
      "kicker": "A. Shearer (C)",
      "num": 9,
      "keeper": "C. Roa",
      "outcome": "goal",
      "style": "power",
      "penH": 1,
      "penA": 1,
      "targetY": 44.8,
      "keeperDiveY": 54,
      "desc": "Lượt 1 (Anh): Alan Shearer sút uy lực gỡ hòa 1–1! (Pen 1–1)"
    },
    {
      "no": 3,
      "round": 2,
      "side": "home",
      "kicker": "H. Crespo",
      "num": 19,
      "keeper": "D. Seaman",
      "outcome": "saved",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 45.6,
      "keeperDiveY": 45.6,
      "desc": "Lượt 2 (Argentina): SEAMAN CẢN PHÁ! Thủ môn Anh cản cú đá của Hernán Crespo! (Pen 1–1)",
      "rebound": [
        91.5,
        40
      ]
    },
    {
      "no": 4,
      "round": 2,
      "side": "away",
      "kicker": "P. Ince",
      "num": 4,
      "keeper": "C. Roa",
      "outcome": "saved",
      "style": "placed",
      "penH": 1,
      "penA": 1,
      "targetY": 54.2,
      "keeperDiveY": 54.2,
      "desc": "Lượt 2 (Anh): CARLOS ROA ĐÁP TRẢ! Roa đổ người chặn cú sút của Paul Ince! (Pen 1–1)",
      "rebound": [
        91.5,
        60
      ]
    },
    {
      "no": 5,
      "round": 3,
      "side": "home",
      "kicker": "J. S. Verón",
      "num": 11,
      "keeper": "D. Seaman",
      "outcome": "goal",
      "style": "power",
      "penH": 2,
      "penA": 1,
      "targetY": 44.8,
      "keeperDiveY": 54,
      "desc": "Lượt 3 (Argentina): Verón sút căng đưa Argentina dẫn 2–1! (Pen 2–1)"
    },
    {
      "no": 6,
      "round": 3,
      "side": "away",
      "kicker": "P. Merson",
      "num": 15,
      "keeper": "C. Roa",
      "outcome": "goal",
      "style": "placed",
      "penH": 2,
      "penA": 2,
      "targetY": 54.4,
      "keeperDiveY": 46,
      "desc": "Lượt 3 (Anh): Paul Merson gỡ hòa 2–2! (Pen 2–2)"
    },
    {
      "no": 7,
      "round": 4,
      "side": "home",
      "kicker": "M. Gallardo",
      "num": 20,
      "keeper": "D. Seaman",
      "outcome": "goal",
      "style": "placed",
      "penH": 3,
      "penA": 2,
      "targetY": 54,
      "keeperDiveY": 45.8,
      "desc": "Lượt 4 (Argentina): Gallardo sút chính xác nâng 3–2! (Pen 3–2)"
    },
    {
      "no": 8,
      "round": 4,
      "side": "away",
      "kicker": "M. Owen",
      "num": 20,
      "keeper": "C. Roa",
      "outcome": "goal",
      "style": "power",
      "penH": 3,
      "penA": 3,
      "targetY": 45,
      "keeperDiveY": 54,
      "desc": "Lượt 4 (Anh): Thần đồng 18 tuổi Owen lạnh lùng gỡ 3–3! (Pen 3–3)"
    },
    {
      "no": 9,
      "round": 5,
      "side": "home",
      "kicker": "R. Ayala",
      "num": 2,
      "keeper": "D. Seaman",
      "outcome": "goal",
      "style": "placed",
      "penH": 4,
      "penA": 3,
      "targetY": 45.4,
      "keeperDiveY": 54.2,
      "desc": "Lượt 5 (Argentina): Roberto Ayala sút thành công nâng 4–3! (Pen 4–3)"
    },
    {
      "no": 10,
      "round": 5,
      "side": "away",
      "kicker": "D. Batty",
      "num": 8,
      "keeper": "C. Roa",
      "outcome": "saved",
      "style": "placed",
      "penH": 4,
      "penA": 3,
      "targetY": 54,
      "keeperDiveY": 54,
      "desc": "Lượt 5 (Anh): CARLOS ROA CẢN PHÁ! Chặn đứng cú đá của David Batty — Argentina thắng 4–3! (Pen 4–3)",
      "rebound": [
        91.5,
        61
      ]
    }
  ]
};
})();
