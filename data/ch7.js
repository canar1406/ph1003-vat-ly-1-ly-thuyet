// Chương 7: Vật dẫn, Điện môi & Tụ điện (30 câu)
// 100% Lý thuyết (L.O.1 & Định tính) — Chuẩn PH1003 HCMUT (file:// friendly)
window.VL1_BANK = window.VL1_BANK || [];
window.VL1_BANK.push(
{
    "id": "ch7-01",
    "chapter": 7,
    "topic": "Tiếp xúc vật dẫn & Cơ chế dịch chuyển electron",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 1001 (Câu 17)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một vật kim loại $A$ nhiễm điện dương được đưa tiếp xúc với một vật kim loại $B$ không nhiễm điện khác. Sau khi hệ ổn định, phát biểu nào sau đây <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "Điện tích âm từ $B$ chạy sang $A$ và điện thế tại mọi điểm trên hai vật bằng nhau.",
      "Điện tích âm từ $B$ chạy sang $A$ và điện tích trên hai vật bằng nhau.",
      "Điện tích dương từ $A$ chạy sang $B$ và điện tích trên hai vật bằng nhau.",
      "Điện tích dương từ $A$ chạy sang $B$ và điện thế tại mọi điểm trên hai vật bằng nhau."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Trong kim loại, các ion dương nằm cố định tại các nút mạng tinh thể nên <strong>chỉ có electron tự do (điện tích âm)</strong> dịch chuyển (từ vật điện thế thấp $B$ sang vật điện thế cao $A$). Khi ổn định, hai vật tiếp xúc trở thành một khối dẫn điện đẳng thế nên <strong>điện thế tại mọi điểm trên hai vật bằng nhau ($V_A = V_B$)</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Chạm hai kim loại: (1) <strong>chỉ electron âm chạy</strong> (loại ngay các câu nói điện tích dương chạy); (2) cái bằng nhau là <strong>điện thế $V$</strong>, không phải điện tích $Q$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Điện tích âm từ $B$ sang $A$ và điện tích bằng nhau\"</em> sai vế sau vì điện tích phân bố phụ thuộc kích thước và hình dạng hai vật (chỉ bằng nhau khi hai vật giống hệt nhau); (2) và (3) đều sai bản chất dẫn điện kim loại khi cho rằng điện tích dương (ion dương) chạy từ $A$ sang $B$."
    }
  },
  {
    "id": "ch7-02",
    "chapter": 7,
    "topic": "Hai quả cầu dẫn nối dây mảnh",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 1001 (Câu 28)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Hai quả cầu dẫn điện có bán kính $R_1$ và $R_2$ ($R_1 \\ne R_2$) đặt rất xa nhau, được nối với nhau bằng một sợi dây dẫn mảnh. Ở trạng thái cân bằng tĩnh điện, chúng có điện tích $Q_1, Q_2$, điện trường trên bề mặt $E_1, E_2$ và điện thế $V_1, V_2$. Phát biểu nào sau đây là <strong>chính xác</strong>?",
    "svg": null,
    "options": [
      "$Q_1 = Q_2$.",
      "$E_1 = E_2$.",
      "$V_1 = V_2$.",
      "$Q_1 V_1 = Q_2 V_2$."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Khi nối bằng dây dẫn, hai quả cầu và sợi dây hợp thành một vật dẫn thống nhất ở trạng thái cân bằng tĩnh điện (một khối đẳng thế), do đó <strong>điện thế hai quả cầu luôn bằng nhau: $V_1 = V_2$</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nối dây hai vật dẫn $\\Longleftrightarrow$ điều kiện cân bằng duy nhất là <strong>$V_1 = V_2$</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $Q_1 = Q_2$ sai vì $V_1 = V_2 \\implies \\frac{Q_1}{Q_2} = \\frac{R_1}{R_2} \\ne 1$; (2) $E_1 = E_2$ sai vì $E = \\frac{V}{R} \\implies \\frac{E_1}{E_2} = \\frac{R_2}{R_1} \\ne 1$ (quả cầu nhỏ hơn có điện trường bề mặt mạnh hơn); (3) $Q_1 V_1 = Q_2 V_2$ sai vì $V_1 = V_2$ trong khi $Q_1 \\ne Q_2$."
    }
  },
  {
    "id": "ch7-03",
    "chapter": 7,
    "topic": "Vật dẫn cân bằng tĩnh điện & Mặt đẳng thế",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 2001 (Câu 24)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Vectơ cường độ điện trường bên trong quả cầu kim loại nhiễm điện âm luôn hướng về tâm quả cầu.",
      "Điện thế tại mọi điểm trên bề mặt vật bất kỳ bằng kim loại nhiễm điện ở trạng thái cân bằng tĩnh điện là giống nhau.",
      "Lực tĩnh điện là lực thế.",
      "Công để di chuyển điện tích $q$ một đoạn $d$ trên bề mặt quả cầu kim loại cân bằng tĩnh điện bằng không."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Bên trong <strong>mọi vật dẫn</strong> (kể cả quả cầu kim loại nhiễm điện âm hay dương) ở trạng thái cân bằng tĩnh điện, cường độ điện trường tại mọi điểm đều <strong>bằng không ($\\vec{E}_{\\text{trong}} = \\vec{0}$)</strong>, không tồn tại điện trường hướng về tâm.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Trong lòng kim loại cân bằng tĩnh điện luôn có <strong>$\\vec{E} = \\vec{0}$</strong> (nếu $\\vec{E} \\ne \\vec{0}$, electron tự do sẽ tiếp tục chạy và hệ chưa cân bằng!).",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Điện thế mọi điểm trên mặt kim loại giống nhau\"</em> đúng vì bề mặt vật dẫn cân bằng tĩnh điện là mặt đẳng thế bất chấp hình dạng; (2) <em>\"Lực tĩnh điện là lực thế\"</em> đúng vì công không phụ thuộc đường đi ($\\oint\\vec{E}\\cdot d\\vec{l} = 0$); (3) <em>\"Công di chuyển $q$ trên bề mặt bằng $0$\"</em> đúng vì $A_{12} = q(V_1 - V_2) = 0$."
    }
  },
  {
    "id": "ch7-04",
    "chapter": 7,
    "topic": "Tỉ lệ điện tích – bán kính khi nối dây hai quả cầu dẫn",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 2001 (Câu 29)",
    "difficulty": "medium",
    "isTrap": false,
    "stem": "Hai quả cầu dẫn điện có bán kính $R_1$ và $R_2$ đặt rất xa nhau, được nối với nhau bằng một sợi dây dẫn mảnh. Ở trạng thái cân bằng tĩnh điện, chúng mang điện tích $Q_1$ và $Q_2 = 2Q_1$. Hệ thức nào sau đây là <strong>chính xác</strong>?",
    "svg": null,
    "options": [
      "$R_2 = R_1$.",
      "$R_2 = \\sqrt{2}\\,R_1$.",
      "$R_2 = 2R_1$.",
      "$R_2 = R_1 / 2$."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Khi nối dây và đặt rất xa nhau (bỏ qua điện hưởng lẫn nhau), điện thế hai quả cầu bằng nhau: $V_1 = V_2 \\implies \\dfrac{kQ_1}{R_1} = \\dfrac{kQ_2}{R_2} \\implies \\dfrac{R_2}{R_1} = \\dfrac{Q_2}{Q_1} = 2 \\implies R_2 = 2R_1$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nối dây hai quả cầu ở xa: <strong>điện tích tỉ lệ thuận với bán kính ($Q \\propto R$)</strong> — bán kính gấp đôi thì điện tích gấp đôi!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $R_2 = R_1$ sẽ cho $Q_2 = Q_1$; (2) $R_2 = \\sqrt{2}\\,R_1$ là bẫy nhầm điện tích tỉ lệ theo diện tích mặt cầu $4\\pi R^2$ (thực tế mật độ $\\sigma \\propto 1/R$ không giống nhau); (3) $R_2 = R_1/2$ là bẫy nhầm tỉ lệ nghịch $Q \\propto 1/R$."
    }
  },
  {
    "id": "ch7-05",
    "chapter": 7,
    "topic": "Đồ thị E(r) của quả cầu kim loại đặc",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 3001 (Câu 26)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một quả cầu đặc bằng kim loại dẫn điện bán kính $R$ mang điện tích dương ở trạng thái cân bằng tĩnh điện. Trong ba đồ thị (A), (B), (C) ở hình vẽ, đồ thị nào thể hiện đúng mối quan hệ giữa cường độ điện trường $E$ và khoảng cách $r$ tính từ tâm quả cầu?",
    "svg": "<svg viewBox='0 0 360 158' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c705-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='22' y1='116' x2='22' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c705-ax)'/><line x1='22' y1='116' x2='116' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c705-ax)'/><text x='9' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='118' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='58' y1='113' x2='58' y2='119' stroke='#1a1a1a' stroke-width='1.4'/><text x='53' y='131' font-size='13' font-style='italic' fill='#1a1a1a'>R</text><line x1='22' y1='44' x2='58' y2='44' stroke='#1f4e8c' stroke-width='2.3'/><path d='M 58,44 L 60.6,50.7 L 63.2,56.4 L 65.8,61.3 L 68.4,65.6 L 71.1,69.3 L 73.7,72.6 L 76.3,75.5 L 78.9,78.0 L 81.5,80.4 L 84.1,82.4 L 86.7,84.3 L 89.3,86.0 L 91.9,87.6 L 94.5,89.0 L 97.1,90.3 L 99.8,91.5 L 102.4,92.6 L 105.0,93.6 L 107.6,94.6 L 110.2,95.5' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><text x='64' y='150' font-size='14' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(A)</text><line x1='136' y1='116' x2='136' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c705-ax)'/><line x1='136' y1='116' x2='230' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c705-ax)'/><text x='123' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='232' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='172' y1='113' x2='172' y2='119' stroke='#1a1a1a' stroke-width='1.4'/><text x='167' y='131' font-size='13' font-style='italic' fill='#1a1a1a'>R</text><path d='M 136,116 Q 160,112 172,42' fill='none' stroke='#147d7d' stroke-width='2.3'/><path d='M 172,42 L 174.6,51.7 L 177.2,59.6 L 179.8,66.1 L 182.4,71.5 L 185.1,76.1 L 187.7,80.1 L 190.3,83.4 L 192.9,86.4 L 195.5,88.9 L 198.1,91.1 L 200.7,93.1 L 203.3,94.8 L 205.9,96.4 L 208.5,97.8 L 211.1,99.0 L 213.8,100.1 L 216.4,101.2 L 219.0,102.1 L 221.6,102.9 L 224.2,103.7' fill='none' stroke='#147d7d' stroke-width='2.3'/><text x='178' y='150' font-size='14' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(B)</text><line x1='250' y1='116' x2='250' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c705-ax)'/><line x1='250' y1='116' x2='344' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c705-ax)'/><text x='237' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='346' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='286' y1='113' x2='286' y2='119' stroke='#1a1a1a' stroke-width='1.4'/><text x='281' y='131' font-size='13' font-style='italic' fill='#1a1a1a'>R</text><line x1='250' y1='116' x2='286' y2='42' stroke='#c00000' stroke-width='2.3'/><path d='M 286,42 L 288.6,51.7 L 291.2,59.6 L 293.8,66.1 L 296.4,71.5 L 299.1,76.1 L 301.7,80.1 L 304.3,83.4 L 306.9,86.4 L 309.5,88.9 L 312.1,91.1 L 314.7,93.1 L 317.3,94.8 L 319.9,96.4 L 322.5,97.8 L 325.1,99.0 L 327.8,100.1 L 330.4,101.2 L 333.0,102.1 L 335.6,102.9 L 338.2,103.7' fill='none' stroke='#c00000' stroke-width='2.3'/><text x='292' y='150' font-size='14' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(C)</text></svg>",
    "options": [
      "Đồ thị (A).",
      "Đồ thị (B).",
      "Đồ thị (C).",
      "Tất cả các đáp án còn lại đều sai."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Với <strong>quả cầu kim loại dẫn điện</strong> bán kính $R$, điện tích chỉ phân bố trên mặt ngoài nên theo định lý Gauss:<br/>• Bên trong ($0 \\le r < R$): <strong>$E(r) = 0$</strong> (đồ thị phải nằm bẹp trên trục hoành $Or$).<br/>• Tại bề mặt ($r = R$): $E$ nhảy bậc đột ngột lên cực đại $E_{\\max} = \\dfrac{kQ}{R^2}$.<br/>• Bên ngoài ($r > R$): $E(r) = \\dfrac{kQ}{r^2}$ giảm theo quy luật nghịch đảo bình phương.<br/>Không có đồ thị nào trong (A), (B), (C) có $E = 0$ trên đoạn $[0, R)$, nên chọn <strong>\"Tất cả các đáp án còn lại đều sai\"</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Soi ngay đoạn $0 < r < R$: cầu <strong>kim loại</strong> bắt buộc $E = 0$! Cả (A), (B), (C) đều có đồ thị khác $0$ bên trong $\\Rightarrow$ loại sạch trong 2 giây!",
      "trapAnalysis": "<strong>Bóc tách 3 đồ thị bẫy:</strong> (1) Đồ thị (A) là bẫy cực thâm — đó là dạng đồ thị <strong>điện thế $V(r)$</strong> của quả cầu dẫn (hằng số bên trong, giảm $\\propto 1/r$ bên ngoài), KHÔNG phải $E(r)$; (2) Đồ thị (B) sai vì bên trong kim loại không có điện trường cong đi lên; (3) Đồ thị (C) là bẫy kinh điển — đó là đồ thị $E(r)$ của <strong>quả cầu điện môi (cách điện)</strong> tích điện khối đều $\\rho$ ($E \\propto r$ bên trong)."
    }
  },
  {
    "id": "ch7-06",
    "chapter": 7,
    "topic": "Điện dung vật dẫn cô lập & Mật độ năng lượng điện trường",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 1132 (Câu 5)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Năng lượng điện trường định xứ trong không gian có điện trường.",
      "Mật độ năng lượng điện trường không phụ thuộc vào hằng số điện môi.",
      "Điện dung của vật dẫn cô lập đặc trưng cho khả năng tích điện của vật dẫn.",
      "Điện dung của vật dẫn cô lập phụ thuộc vào hình dạng, kích thước và môi trường xung quanh vật dẫn."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Mật độ năng lượng điện trường tại một điểm trong môi trường điện môi đồng chất đẳng hướng là $w_e = \\dfrac{1}{2}\\varepsilon_0 \\varepsilon E^2 = \\dfrac{1}{2} E D\\ (\\mathrm{J/m^3})$, <strong>phụ thuộc trực tiếp vào hằng số điện môi $\\varepsilon$</strong> của môi trường.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nhìn thẳng công thức $w_e = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2$: có $\\varepsilon$ đứng ngay trước $E^2 \\implies$ nói \"không phụ thuộc $\\varepsilon$\" là <strong>SAI</strong>!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Năng lượng định xứ trong không gian có điện trường\"</em> đúng theo quan điểm trường của Faraday–Maxwell; (2) <em>\"Điện dung đặc trưng khả năng tích điện\"</em> và (3) <em>\"Phụ thuộc hình dạng, kích thước, môi trường\"</em> đều là định nghĩa chuẩn của điện dung vật dẫn cô lập $C = Q/V$."
    }
  },
  {
    "id": "ch7-07",
    "chapter": 7,
    "topic": "Vỏ cầu dẫn đồng tâm — Điện trường trong khoang rỗng",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 1132 (Câu 16)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Điện tích $-Q$ được phân bố đều trên một lớp vỏ hình cầu dẫn điện có bán kính trong $R_1$ và bán kính ngoài $R_2$ (đặt trong chân không). Một điện tích điểm $q$ được đặt tại tâm của vỏ cầu này. Biểu thức cường độ điện trường tại một điểm trong khoang rỗng, cách tâm một khoảng $r$ ($r < R_1$), là:",
    "svg": null,
    "options": [
      "$\\dfrac{q + Q}{4\\pi\\varepsilon_0 r^2}$",
      "$0$",
      "$\\dfrac{q}{4\\pi\\varepsilon_0 r^2}$",
      "$\\dfrac{q - Q}{4\\pi\\varepsilon_0 r^2}$"
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Áp dụng Định lý Gauss cho mặt cầu đồng tâm bán kính $r < R_1$ nằm hoàn toàn trong khoang rỗng: tổng điện tích chứa bên trong mặt Gauss chỉ là $\\sum q_{\\text{in}} = q$ (toàn bộ điện tích trên vỏ cầu đều nằm ở $r \\ge R_1$ nên không gây điện trường bên trong do đối xứng cầu). Suy ra $E\\cdot 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0} \\implies E = \\dfrac{q}{4\\pi\\varepsilon_0 r^2}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Định lý Gauss vỏ cầu: vùng nào chỉ cộng điện tích nằm <strong>bên trong</strong> bán kính $r$! Vùng $r < R_1$ chỉ bao bọc đúng $q$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $0$ là bẫy nhầm sang vùng thịt kim loại ($R_1 < r < R_2$) hoặc trường hợp khoang rỗng không có điện tích ở tâm; (2) $\\frac{q - Q}{4\\pi\\varepsilon_0 r^2}$ là điện trường vùng bên ngoài vỏ cầu ($r > R_2$); (3) $\\frac{q + Q}{4\\pi\\varepsilon_0 r^2}$ vừa nhầm vùng vừa sai dấu của $-Q$."
    }
  },
  {
    "id": "ch7-08",
    "chapter": 7,
    "topic": "Vật dẫn hình dạng bất kỳ & Mật độ điện mặt",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 1132 (Câu 23)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một vật hình quả táo bằng nhôm nhiễm điện ở trạng thái cân bằng tĩnh điện. Kết luận nào sau đây là <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "Mật độ điện tích phân bố giảm dần từ lõi ra bề mặt.",
      "Điện thế các điểm trên bề mặt quả táo không đều, cao nhất ở chỗ lõm.",
      "Mật độ điện tích phân bố đều trên bề mặt và điện tích chỉ tập trung ở mặt ngoài.",
      "Điện thế trên mặt quả táo bằng điện thế tại tâm, và trong lòng quả táo không có điện tích."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Nhôm là kim loại (vật dẫn). Ở trạng thái cân bằng tĩnh điện, toàn bộ khối vật dẫn là <strong>một khối đẳng thế</strong> ($V_{\\text{mặt}} = V_{\\text{tâm}}$) và điện tích dư <strong>chỉ nằm ở bề mặt ngoài</strong>, hoàn toàn không có điện tích dư trong lòng vật ($\\rho_{\\text{trong}} = 0$).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Vật dẫn hình dạng méo (quả táo, quả lê): <strong>điện thế $V$ đều khắp vật, nhưng mật độ điện mặt $\\sigma$ KHÔNG đều</strong> (lớn ở chỗ cong lồi/nhọn, nhỏ ở chỗ lõm)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Mật độ giảm dần từ lõi ra mặt\"</em> sai vì trong lõi kim loại không có điện tích dư; (2) <em>\"Điện thế không đều, cao nhất ở chỗ lõm\"</em> sai vì bề mặt vật dẫn cân bằng tĩnh điện là mặt đẳng thế; (3) <em>\"Mật độ điện tích phân bố đều trên bề mặt\"</em> là bẫy siêu hiểm — quả táo không có dạng cầu đối xứng nên $\\sigma$ không đều trên bề mặt."
    }
  },
  {
    "id": "ch7-09",
    "chapter": 7,
    "topic": "Mật độ điện tích liên kết trên mặt điện môi",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 1132 (Câu 38)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét hai mặt phẳng rộng vô hạn tích điện trái dấu có độ lớn mật độ điện tích mặt là $\\sigma$ ($\\sigma > 0$). Đặt vào giữa hai mặt phẳng một bản điện môi đồng chất có hằng số điện môi $\\varepsilon$. Khi đó độ lớn mật độ điện tích mặt liên kết $\\sigma'$ trên bề mặt bản điện môi là:",
    "svg": null,
    "options": [
      "$\\dfrac{\\varepsilon - 1}{\\varepsilon}\\,\\sigma$",
      "$\\dfrac{\\varepsilon}{\\varepsilon - 1}\\,\\sigma$",
      "$\\dfrac{\\varepsilon - 1}{\\sigma}\\,\\varepsilon$",
      "$\\dfrac{\\varepsilon - 1}{\\varepsilon\\,\\sigma}$"
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Cường độ điện trường tổng hợp trong điện môi giảm $\\varepsilon$ lần: $E = \\dfrac{E_0}{\\varepsilon} = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$. Mật độ điện tích liên kết trên bề mặt điện môi là $\\sigma' = P_e = \\varepsilon_0(\\varepsilon - 1)E = \\varepsilon_0(\\varepsilon - 1)\\dfrac{\\sigma}{\\varepsilon_0\\varepsilon} = \\dfrac{\\varepsilon - 1}{\\varepsilon}\\,\\sigma$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Lọc đáp án chữ bằng 2 phép thử: (1) Chân không $\\varepsilon = 1 \\implies$ phải ra $\\sigma' = 0$ (loại biểu thức có $\\varepsilon - 1$ dưới mẫu!); (2) Thứ nguyên $[\\sigma'] = [\\sigma]$ nên $\\sigma$ phải nằm trên tử!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\frac{\\varepsilon}{\\varepsilon - 1}\\sigma$ cho $\\sigma' > \\sigma$ và tiến tới $\\infty$ khi $\\varepsilon \\to 1$ (vô lý vì điện tích liên kết luôn nhỏ hơn điện tích tự do); (2) $\\frac{\\varepsilon - 1}{\\sigma}\\varepsilon$ và (3) $\\frac{\\varepsilon - 1}{\\varepsilon\\sigma}$ đều sai thứ nguyên hoàn toàn vì đẩy $\\sigma$ xuống mẫu số."
    }
  },
  {
    "id": "ch7-10",
    "chapter": 7,
    "topic": "Phân biệt vật cách điện (điện môi) vs vật dẫn",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 1132 (Câu 39)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Phát biểu nào sau đây là <strong>đúng</strong> về một vật cách điện (điện môi) nhiễm điện?",
    "svg": null,
    "options": [
      "Không có đáp án nào đúng.",
      "Điện tích có thể tồn tại bên trong lòng vật.",
      "Bề mặt vật là một mặt đẳng thế.",
      "Toàn bộ điện tích chỉ tập trung trên bề mặt vật."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Trong vật cách điện (điện môi), không có các electron tự do di chuyển ra bề mặt như kim loại, nên điện tích được đưa vào vùng nào sẽ bị giữ cố định ở vùng đó — hoàn toàn <strong>có thể tồn tại điện tích phân bố bên trong lòng vật</strong> (như quả cầu cách điện tích điện khối $\\rho$).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Đọc thật kỹ là <strong>vật dẫn</strong> hay <strong>vật cách điện</strong>: bộ tính chất \"$E_{\\text{trong}}=0$, đẳng thế, điện tích chỉ ở mặt ngoài\" CHỈ đúng cho <strong>vật dẫn</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Bề mặt vật là mặt đẳng thế\"</em> và (2) <em>\"Toàn bộ điện tích chỉ tập trung trên bề mặt\"</em> đều là tính chất riêng của <em>vật dẫn</em> cân bằng tĩnh điện, không đúng cho vật cách điện; (3) Do phát biểu điện tích có thể tồn tại trong lòng vật đúng nên <em>\"Không có đáp án nào đúng\"</em> bị loại."
    }
  },
  {
    "id": "ch7-11",
    "chapter": 7,
    "topic": "Hiện tượng điện hưởng một phần",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 2485 (Câu 6)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một quả cầu đặc bằng đồng ban đầu không nhiễm điện được đưa lại gần một thanh nhiễm điện (không chạm nhau). Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Điện tích trên quả cầu phân bố lại, bên trong ruột quả cầu có điện tích lớn hay nhỏ tùy vào thanh nhiễm điện nhiều hay ít.",
      "Điện tích trên quả cầu phân bố lại, trong lòng quả cầu không có điện tích dư.",
      "Tổng lực tương tác của thanh lên quả cầu là lực hút.",
      "Tổng điện tích trên quả cầu không đổi."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Khi đặt quả cầu đồng trung hòa gần thanh mang điện, xảy ra <strong>hiện tượng điện hưởng</strong>: các electron tự do dịch chuyển làm xuất hiện hai vùng điện tích cảm ứng trái dấu chỉ trên <strong>bề mặt ngoài</strong> quả cầu sao cho $\\vec{E}_{\\text{trong}} = \\vec{0}$. Theo định lý Gauss, <strong>bên trong ruột quả cầu luôn không có điện tích dư ($\\rho = 0$)</strong>, bất kể thanh nhiễm điện mạnh đến mức nào.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Kim loại đặt gần vật mang điện (điện hưởng): <strong>ruột luôn trung hòa ($\\rho = 0, E = 0$)</strong> và luôn chịu <strong>lực hút</strong>!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Trong lòng không có điện tích dư\"</em> đúng theo điều kiện cân bằng tĩnh điện của vật dẫn; (2) <em>\"Tổng tương tác là lực hút\"</em> đúng vì nửa mặt cầu mang điện trái dấu nằm gần thanh hơn nên lực hút luôn thắng lực đẩy lên nửa cùng dấu ở xa hơn; (3) <em>\"Tổng điện tích không đổi\"</em> đúng vì quả cầu cô lập (không tiếp xúc thanh) nên tổng đại số điện tích vẫn bằng $0$."
    }
  },
  {
    "id": "ch7-12",
    "chapter": 7,
    "topic": "Vỏ cầu dẫn đồng tâm — Điện trường bên ngoài vỏ",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 2485 (Câu 15)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Điện tích $-Q$ được đặt lên một lớp vỏ hình cầu dẫn điện cô lập có bán kính trong $R_1$ và bán kính ngoài $R_2$ (đặt trong chân không). Một điện tích điểm $+q$ được đặt tại tâm của vỏ cầu này. Cường độ điện trường tại một điểm bên ngoài lớp vỏ, cách tâm một khoảng $r$ ($r > R_2$), có biểu thức:",
    "svg": null,
    "options": [
      "$\\dfrac{q + Q}{4\\pi\\varepsilon_0 r^2}$",
      "$\\dfrac{q}{4\\pi\\varepsilon_0 r^2}$",
      "$\\dfrac{q - Q}{4\\pi\\varepsilon_0 r^2}$",
      "$0$"
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Xét mặt cầu Gauss đồng tâm bán kính $r > R_2$ bao trùm toàn bộ hệ: tổng điện tích chứa trong mặt Gauss bằng tổng đại số điện tích ở tâm và điện tích của vỏ cầu cô lập: $\\sum q_{\\text{in}} = (+q) + (-Q) = q - Q$ (cũng chính là điện tích mặt ngoài $q_{\\text{ngoài}} = Q_{\\text{vỏ}} + q = q - Q$). Do đó $E = \\dfrac{q - Q}{4\\pi\\varepsilon_0 r^2}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Gauss bên ngoài vỏ cầu cô lập ($r > R_2$): cứ cộng đại số <strong>tất cả</strong> điện tích trong hệ lại: $(+q) + (-Q) = q - Q$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\frac{q + Q}{4\\pi\\varepsilon_0 r^2}$ nhầm dấu điện tích vỏ cầu ($-Q$ thành $+Q$); (2) $\\frac{q}{4\\pi\\varepsilon_0 r^2}$ bỏ quên điện tích $-Q$ trên vỏ cầu (đó là công thức trong khoang rỗng $r < R_1$); (3) $0$ là điện trường bên trong thịt kim loại ($R_1 < r < R_2$)."
    }
  },
  {
    "id": "ch7-13",
    "chapter": 7,
    "topic": "Ma trận bẫy tụ điện — Nối nguồn + Chèn điện môi",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 2485 (Câu 16)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một tụ điện phẳng được <strong>nối vào một nguồn điện có hiệu điện thế không đổi</strong>, ban đầu giữa hai bản là không khí. Sau đó người ta đưa thêm một lớp điện môi ($\\varepsilon > 1$) lấp đầy không gian giữa hai bản tụ (vẫn nối nguồn). Kết luận nào sau đây <strong>sai</strong>?",
    "svg": null,
    "options": [
      "Điện dung của tụ điện tăng lên.",
      "Điện tích của tụ điện tăng lên.",
      "Năng lượng điện trường của tụ điện tăng lên.",
      "Cường độ điện trường giữa hai bản tụ tăng lên."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Vì tụ luôn <strong>nối nguồn</strong> nên $U = U_0 = \\text{const}$ và $d = \\text{const}$. Khi lấp đầy điện môi $\\varepsilon > 1$:<br/>• $C = \\varepsilon C_0$ tăng $\\varepsilon$ lần; $Q = CU$ tăng $\\varepsilon$ lần (nguồn nạp thêm điện tích); $W = \\frac{1}{2}CU^2$ tăng $\\varepsilon$ lần.<br/>• Riêng <strong>$E = \\dfrac{U}{d}$ hoàn toàn KHÔNG ĐỔI!</strong> Do đó nói cường độ điện trường tăng lên là <strong>SAI</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Khóa cứng ma trận nối nguồn: <strong>$U = \\text{const} \\implies E = U/d$ độc lập $\\varepsilon$</strong> $\\Rightarrow$ chèn điện môi thì $E$ <strong>KHÔNG ĐỔI</strong>!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng) &amp; tâm lý bẫy:</strong> Điện dung $C$, điện tích $Q$ và năng lượng $W$ đều tăng $\\varepsilon$ lần đúng như ba phương án kia. Sinh viên hay bị tâm lý \"thấy $Q$ tăng nên nghĩ $E$ cũng tăng\" mà quên rằng điện trường phụ của điện tích liên kết đã giảm $E$ đi đúng $\\varepsilon$ lần ($E = \\frac{\\varepsilon\\sigma_0}{\\varepsilon_0\\varepsilon} = E_0$)."
    }
  },
  {
    "id": "ch7-14",
    "chapter": 7,
    "topic": "Nhiễm điện do cọ xát trên vật cách điện",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 2485 (Câu 25)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một vật cách điện được chà xát với một tấm lụa. Kết luận nào sau đây <strong>sai</strong>?",
    "svg": null,
    "options": [
      "Nếu vật bị nhiễm điện thì tấm lụa sẽ nhiễm điện cùng dấu với vật do tiếp xúc.",
      "Nếu vật bị nhiễm điện thì điện tích sẽ chỉ nằm ở khu vực chà xát.",
      "Vật cách điện có thể bị nhiễm điện.",
      "Nếu vật bị nhiễm điện thì bên trong lòng vật có thể tồn tại điện thế khác $0$."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Khi chà xát hai vật trung hòa với nhau, electron chuyển từ vật này sang vật kia theo định luật bảo toàn điện tích ($q_1 + q_2 = 0$). Do đó hai vật luôn nhiễm điện <strong>trái dấu</strong> (và cùng độ lớn), tuyệt đối không thể cùng dấu!",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Cọ xát hai vật trung hòa $\\Rightarrow$ luôn <strong>TRÁI DẤU</strong>! Chỉ có vật dẫn đã nhiễm điện chạm vào vật trung hòa mới chia sẻ điện tích cùng dấu.",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Điện tích chỉ ở khu vực chà xát\"</em> đúng vì chất cách điện không có electron tự do để lan điện tích đi khắp vật; (2) <em>\"Vật cách điện có thể nhiễm điện\"</em> đúng (như thủy tinh cọ lụa); (3) <em>\"Trong lòng có thể có điện thế khác $0$\"</em> đúng vì điện tích mặt tạo điện thế khác $0$ trong vùng không gian lân cận kể cả bên trong vật."
    }
  },
  {
    "id": "ch7-15",
    "chapter": 7,
    "topic": "Ma trận bẫy tụ điện — Ngắt nguồn + Chèn điện môi",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 3743 (Câu 13)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một tụ điện phẳng không khí được tích một điện tích $Q$ rồi <strong>ngắt ra khỏi nguồn</strong>. Sau đó nhét vào vùng không khí giữa hai bản tụ một lớp điện môi ($\\varepsilon > 1$). Kết luận nào sau đây <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "Cường độ điện trường trong tụ không đổi.",
      "Điện tích trên tụ điện giảm xuống.",
      "Điện tích trên tụ điện tăng lên.",
      "Hiệu điện thế giữa hai bản tụ giảm xuống."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Vì tụ đã <strong>ngắt ra khỏi nguồn</strong> nên bản tụ bị cô lập $\\implies$ điện tích <strong>$Q = \\text{const}$</strong> bảo toàn. Đưa điện môi $\\varepsilon > 1$ vào làm điện dung $C$ tăng lên $\\implies$ hiệu điện thế $U = \\dfrac{Q}{C}$ <strong>giảm xuống</strong> (đồng thời điện trường trong điện môi giảm $\\varepsilon$ lần và năng lượng $W = \\frac{Q^2}{2C}$ giảm).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Ngắt nguồn $\\Rightarrow$ khóa cứng <strong>$Q = \\text{const}$</strong> (loại ngay các câu bảo $Q$ tăng/giảm!) $\\Rightarrow C\\uparrow \\implies U = Q/C\\downarrow$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Cường độ điện trường không đổi\"</em> là bẫy nhầm sang trường hợp vẫn nối nguồn ($U = \\text{const}$); (2) <em>\"Điện tích giảm\"</em> và (3) <em>\"Điện tích tăng\"</em> đều vi phạm định luật bảo toàn điện tích vì tụ đã ngắt khỏi mạch ngoài."
    }
  },
  {
    "id": "ch7-16",
    "chapter": 7,
    "topic": "Vectơ phân cực điện môi & Mật độ điện tích liên kết",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 3743 (Câu 25)",
    "difficulty": "basic",
    "isTrap": false,
    "stem": "Liên hệ giữa vectơ phân cực điện môi $\\vec{P}_e$ và mật độ điện tích mặt liên kết $\\sigma'$ xuất hiện trên mặt giới hạn của khối điện môi (với $\\vec{n}$ là vectơ đơn vị pháp tuyến hướng ra ngoài của mặt giới hạn) là:",
    "svg": null,
    "options": [
      "$\\sigma' = \\vec{P}_e \\times \\vec{n}$",
      "$\\sigma' = \\vec{P}_e \\cdot \\vec{n}$",
      "$\\sigma' = 2\\,\\vec{P}_e \\cdot \\vec{n}$",
      "$\\sigma' = \\dfrac{1}{2}\\,\\vec{P}_e \\cdot \\vec{n}$"
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Mật độ điện tích mặt liên kết $\\sigma'$ trên bề mặt giới hạn khối điện môi bằng hình chiếu của vectơ phân cực điện môi $\\vec{P}_e$ lên vectơ đơn vị pháp tuyến ngoài $\\vec{n}$, tức tích vô hướng: $\\sigma' = \\vec{P}_e \\cdot \\vec{n} = P_{en}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> $\\sigma'$ là <strong>đại lượng vô hướng</strong> $\\Rightarrow$ bắt buộc dùng <strong>tích vô hướng</strong> $\\vec{P}_e \\cdot \\vec{n}$ (loại tích có hướng $\\times$), hệ số bằng $1$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\vec{P}_e \\times \\vec{n}$ là tích có hướng, trả về một vectơ chứ không phải đại lượng vô hướng $\\sigma'$; (2) $2\\,\\vec{P}_e\\cdot\\vec{n}$ và (3) $\\frac{1}{2}\\,\\vec{P}_e\\cdot\\vec{n}$ sai hệ số số học."
    }
  },
  {
    "id": "ch7-17",
    "chapter": 7,
    "topic": "Điện trường & Điện thế trong tụ phẳng lý tưởng",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K19 – Mã 1921 (Câu 34)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Cho một tụ điện phẳng không khí, hai bản cực rất sát nhau, coi mọi điều kiện đều lý tưởng. Phát biểu nào sau đây <strong>sai</strong>?",
    "svg": null,
    "options": [
      "Coi như không có điện trường ở bên ngoài tụ do tụ gây ra.",
      "Năng lượng điện trường của tụ phụ thuộc vào hiệu điện thế đang áp lên tụ.",
      "Điện dung của tụ phụ thuộc vào diện tích và khoảng cách giữa hai bản tụ.",
      "Điện trường giữa hai bản tụ điện tăng đều từ bản cực âm sang bản cực dương."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Trong tụ điện phẳng lý tưởng, điện trường giữa hai bản là <strong>điện trường đều</strong> ($\\vec{E} = \\overrightarrow{\\text{const}}$, độ lớn $E = \\sigma/\\varepsilon_0 = U/d$ như nhau tại mọi điểm, hướng từ bản dương sang bản âm). Đại lượng tăng đều từ bản âm sang bản dương là <strong>điện thế $V$</strong>, KHÔNG phải cường độ điện trường $E$!",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Trong tụ phẳng lý tưởng: <strong>$E$ đều</strong> (hằng số), chỉ có <strong>điện thế $V$ tăng đều</strong> từ bản $(-)$ sang bản $(+)$!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Không có điện trường bên ngoài tụ\"</em> đúng vì hai bản tích điện $+\\sigma$ và $-\\sigma$ triệt tiêu điện trường ở miền ngoài; (2) <em>\"Năng lượng phụ thuộc $U$\"</em> đúng theo $W = \\frac{1}{2}CU^2$; (3) <em>\"Điện dung phụ thuộc $S$ và $d$\"</em> đúng theo $C = \\frac{\\varepsilon_0 S}{d}$."
    }
  },
  {
    "id": "ch7-18",
    "chapter": 7,
    "topic": "Liên hệ giữa D, E và vectơ phân cực điện môi P_e",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K19 – Mã 3574 (Câu 23)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Biểu thức nào sau đây dùng để xác định vectơ phân cực điện môi $\\vec{P}_e$ (với $\\vec{D}$ là vectơ cảm ứng điện, $\\vec{E}$ là vectơ cường độ điện trường, $\\chi_e$ là hệ số cảm điện)?",
    "svg": null,
    "options": [
      "$\\vec{P}_e = \\vec{D} - \\varepsilon_0 \\vec{E}$",
      "$\\vec{P}_e = \\varepsilon_0 \\vec{E}$",
      "Không có đáp án nào đúng.",
      "$\\vec{P}_e = \\chi_e \\vec{E}$"
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo định nghĩa tổng quát của vectơ cảm ứng điện (điện dịch): $\\vec{D} = \\varepsilon_0 \\vec{E} + \\vec{P}_e$. Chuyển vế ta thu được biểu thức đúng cho mọi chất điện môi: $\\vec{P}_e = \\vec{D} - \\varepsilon_0 \\vec{E}$ (cùng đơn vị $\\mathrm{C/m^2}$).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nhớ gốc $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e$ và $\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$ — hễ viết theo $\\vec{E}$ thì bắt buộc phải có hệ số <strong>$\\varepsilon_0$</strong> để khớp thứ nguyên $\\mathrm{C/m^2}$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\chi_e\\vec{E}$ là bẫy cực hiểm vì thiếu thừa số $\\varepsilon_0$ (hệ số $\\chi_e$ không thứ nguyên nên $\\chi_e\\vec{E}$ có đơn vị $\\mathrm{V/m}$, sai thứ nguyên $\\mathrm{C/m^2}$ của $\\vec{P}_e$); (2) $\\varepsilon_0\\vec{E}$ là biểu thức của $\\vec{D}$ trong chân không (nơi $\\vec{P}_e = \\vec{0}$); (3) Vì $\\vec{D} - \\varepsilon_0\\vec{E}$ đúng nên <em>\"Không có đáp án nào đúng\"</em> bị loại."
    }
  },
  {
    "id": "ch7-19",
    "chapter": 7,
    "topic": "Điều kiện biên qua mặt phân cách hai điện môi",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 7 (Câu 12)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Xét mặt phân cách giữa hai môi trường điện môi có hằng số điện môi khác nhau ($\\varepsilon_1 \\ne \\varepsilon_2$, không có điện tích tự do trên mặt phân cách). Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Thành phần pháp tuyến của vectơ cường độ điện trường $\\vec{E}$ biến thiên liên tục qua mặt phân cách.",
      "Thành phần tiếp tuyến của vectơ cảm ứng điện $\\vec{D}$ biến thiên không liên tục qua mặt phân cách.",
      "Thành phần pháp tuyến của vectơ cường độ điện trường $\\vec{E}$ biến thiên không liên tục qua mặt phân cách.",
      "Thành phần pháp tuyến của vectơ cảm ứng điện $\\vec{D}$ biến thiên liên tục qua mặt phân cách."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Từ tính chất thế ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$) và Định lý Gauss cho $\\vec{D}$ ($\\oint \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}} = 0$) qua mặt phân cách không có điện tích tự do, ta có:<br/>• $E_{1t} = E_{2t}$ (<strong>$E$ tiếp tuyến liên tục</strong>) $\\implies \\dfrac{D_{1t}}{\\varepsilon_1} = \\dfrac{D_{2t}}{\\varepsilon_2}$ ($D_t$ <strong>gián đoạn</strong>).<br/>• $D_{1n} = D_{2n}$ (<strong>$D$ pháp tuyến liên tục</strong>) $\\implies \\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$ ($E_n$ <strong>gián đoạn</strong>).<br/>Do đó khẳng định $E_n$ liên tục là <strong>SAI</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Thần chú bất bại: <strong>\"$E$ tiếp – $D$ pháp liên tục\"</strong> ($E_t, D_n$ liên tục; hai thành phần còn lại $E_n, D_t$ bị gián đoạn)!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"$D_t$ không liên tục\"</em> đúng vì $D_{1t}/\\varepsilon_1 = D_{2t}/\\varepsilon_2$ với $\\varepsilon_1 \\ne \\varepsilon_2$; (2) <em>\"$E_n$ không liên tục\"</em> đúng vì $E_{1n}/E_{2n} = \\varepsilon_2/\\varepsilon_1$ do lớp điện tích liên kết trên biên; (3) <em>\"$D_n$ liên tục\"</em> đúng vì không có điện tích tự do trên mặt phân cách."
    }
  },
  {
    "id": "ch7-20",
    "chapter": 7,
    "topic": "Vật dẫn cân bằng tĩnh điện & Hiệu ứng áp điện",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 7 (Câu 18)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Đối với vật dẫn cân bằng tĩnh điện, bên trong vật dẫn, cường độ điện trường tại mọi điểm đều bằng không.",
      "Hiệu ứng áp điện thuận được dùng để chuyển các đại lượng cơ học thành các đại lượng điện hoặc dao động điện.",
      "Đối với vật dẫn cân bằng tĩnh điện, trên mặt vật dẫn, vectơ cường độ điện trường luôn vuông góc với mặt vật dẫn.",
      "Hiệu ứng áp điện nghịch được dùng để chuyển các đại lượng cơ học thành các đại lượng điện hoặc dao động điện."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br/>• <strong>Hiệu ứng áp điện thuận:</strong> biến dạng/ứng suất <strong>cơ học</strong> $\\to$ tạo ra điện áp/dao động <strong>điện</strong> (cảm biến áp suất, bật lửa áp điện).<br/>• <strong>Hiệu ứng áp điện nghịch:</strong> đặt điện áp/dao động <strong>điện</strong> $\\to$ làm tinh thể biến dạng/dao động <strong>cơ học</strong> (đầu phát siêu âm, loa áp điện).<br/>Phát biểu gán chiều Cơ $\\to$ Điện cho hiệu ứng áp điện nghịch là <strong>SAI</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Đúng thứ tự hai chữ <strong>\"Áp (cơ) – Điện\"</strong> là <strong>Thuận</strong> (Cơ $\\to$ Điện); ngược lại (Điện $\\to$ Cơ) là <strong>Nghịch</strong>!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> Hai phát biểu về vật dẫn cân bằng tĩnh điện ($E_{\\text{trong}} = 0$ và $\\vec{E}_{\\text{mặt}} \\perp$ bề mặt vật dẫn) đều là điều kiện cần và đủ của cân bằng tĩnh điện; phát biểu về hiệu ứng áp điện thuận mô tả đúng chiều Cơ $\\to$ Điện."
    }
  },
  {
    "id": "ch7-21",
    "chapter": 7,
    "topic": "Chèn tấm kim loại dày b vào tụ phẳng",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 7 (Câu 39 – Hình 7.1)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một tấm đồng (vật dẫn) có bề dày $b$ được đưa vào giữa hai bản của một tụ điện phẳng không khí có diện tích mỗi bản là $S$ và khoảng cách hai bản là $d$ như hình vẽ. Biết bề dày tấm đồng đúng bằng một nửa khoảng cách giữa hai bản ($b = d/2$). Biểu thức điện dung của tụ sau khi đưa tấm đồng vào là:",
    "svg": "<svg viewBox='0 0 360 198' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c721-red' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#c00000'/></marker><marker id='m-c721-nav' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker></defs><rect x='68' y='38' width='200' height='8' fill='#1f4e8c' rx='1'/><rect x='68' y='154' width='200' height='8' fill='#1f4e8c' rx='1'/><text x='74' y='30' font-size='13' font-weight='bold' fill='#c00000'>+Q</text><text x='232' y='30' font-size='13' font-style='italic' fill='#1f4e8c'>S</text><text x='74' y='180' font-size='13' font-weight='bold' fill='#1f4e8c'>−Q</text><rect x='68' y='73' width='200' height='54' fill='#e8edf4' stroke='#147d7d' stroke-width='2'/><text x='168' y='105' font-size='14' font-weight='bold' fill='#147d7d' text-anchor='middle'>Tấm đồng (E = 0)</text><line x1='48' y1='75' x2='48' y2='125' stroke='#c00000' stroke-width='1.6' marker-start='url(#m-c721-red)' marker-end='url(#m-c721-red)'/><line x1='42' y1='73' x2='66' y2='73' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='42' y1='127' x2='66' y2='127' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><text x='32' y='105' font-size='15' font-style='italic' font-weight='bold' fill='#c00000'>b</text><line x1='292' y1='48' x2='292' y2='152' stroke='#1f4e8c' stroke-width='1.6' marker-start='url(#m-c721-nav)' marker-end='url(#m-c721-nav)'/><line x1='270' y1='46' x2='298' y2='46' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='270' y1='154' x2='298' y2='154' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><text x='306' y='105' font-size='15' font-style='italic' font-weight='bold' fill='#1f4e8c'>d</text></svg>",
    "options": [
      "$\\dfrac{\\varepsilon_0 S}{b}$",
      "$\\dfrac{2\\varepsilon_0 S}{b}$",
      "$\\dfrac{\\varepsilon_0 S}{2b}$",
      "$\\dfrac{\\varepsilon_0 S}{4b}$"
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Bên trong tấm đồng (kim loại cân bằng tĩnh điện) có $E = 0$, nên hệ tương đương hai tụ không khí bề dày $d_1, d_2$ ghép nối tiếp với tổng khoảng trống $d_{\\text{mới}} = d_1 + d_2 = d - b$. Vì $b = d/2 \\implies d = 2b \\implies d_{\\text{mới}} = 2b - b = b$, suy ra $C_{\\text{mới}} = \\dfrac{\\varepsilon_0 S}{d - b} = \\dfrac{\\varepsilon_0 S}{b}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Chèn tấm kim loại dày $b$ vào tụ phẳng: trừ thẳng $b$ khỏi $d$ $\\Rightarrow C_{\\text{mới}} = \\dfrac{\\varepsilon_0 S}{d - b}$ (không phụ thuộc vị trí đặt tấm trên hay dưới)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\frac{\\varepsilon_0 S}{2b}$ chính là điện dung <em>ban đầu</em> $C_0 = \\frac{\\varepsilon_0 S}{d}$ khi chưa chèn tấm đồng; (2) $\\frac{2\\varepsilon_0 S}{b}$ mắc lỗi ghép hai khe không khí $d_1 = d_2 = b/2$ theo kiểu song song ($C_1 + C_2$) thay vì nối tiếp; (3) $\\frac{\\varepsilon_0 S}{4b}$ chia thừa thêm hệ số $2$."
    }
  },
  {
    "id": "ch7-22",
    "chapter": 7,
    "topic": "Tụ phẳng chia đôi vuông góc bản tụ (Ghép song song)",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 7 (Câu 62 – Hình 7.2)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một tụ điện phẳng có diện tích mỗi bản là $S$, khoảng cách giữa hai bản là $d$, được lấp đầy bởi hai khối điện môi $\\varepsilon_1$ và $\\varepsilon_2$ chia đôi theo mặt phẳng <strong>vuông góc</strong> với hai bản tụ (mỗi khối chiếm diện tích $S/2$) như hình vẽ. Biểu thức điện dung $C$ của tụ điện là:",
    "svg": "<svg viewBox='0 0 360 198' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c722-nav' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker></defs><rect x='58' y='50' width='112' height='96' fill='#e8edf4' stroke='#666666' stroke-width='1.2'/><rect x='170' y='50' width='112' height='96' fill='#dff0f0' stroke='#666666' stroke-width='1.2'/><rect x='58' y='42' width='224' height='8' fill='#1f4e8c' rx='1'/><rect x='58' y='146' width='224' height='8' fill='#1f4e8c' rx='1'/><line x1='170' y1='34' x2='170' y2='164' stroke='#c00000' stroke-width='1.7' stroke-dasharray='5,4'/><text x='114' y='104' font-size='17' font-style='italic' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>ε₁</text><text x='226' y='104' font-size='17' font-style='italic' font-weight='bold' fill='#147d7d' text-anchor='middle'>ε₂</text><text x='114' y='31' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>S/2</text><text x='226' y='31' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>S/2</text><line x1='304' y1='52' x2='304' y2='144' stroke='#1f4e8c' stroke-width='1.6' marker-start='url(#m-c722-nav)' marker-end='url(#m-c722-nav)'/><text x='318' y='103' font-size='15' font-style='italic' font-weight='bold' fill='#1f4e8c'>d</text><text x='170' y='182' font-size='13' fill='#666666' text-anchor='middle'>Mặt phân cách vuông góc hai bản tụ</text></svg>",
    "options": [
      "$\\dfrac{\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 + \\varepsilon_2}{2}\\right)$",
      "$\\dfrac{\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 - \\varepsilon_2}{2}\\right)$",
      "$\\dfrac{\\varepsilon_0 S}{2d}\\left(\\dfrac{\\varepsilon_1 + \\varepsilon_2}{2}\\right)$",
      "$\\dfrac{2\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 + \\varepsilon_2}{2}\\right)$"
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Hai nửa bên trái và bên phải nằm giữa cùng hai bản cực kim loại đẳng thế nên có <strong>cùng hiệu điện thế $U$</strong> $\\implies$ tương đương <strong>hai tụ ghép song song</strong> với diện tích mỗi tụ $S/2$: $C = C_1 + C_2 = \\dfrac{\\varepsilon_0\\varepsilon_1(S/2)}{d} + \\dfrac{\\varepsilon_0\\varepsilon_2(S/2)}{d} = \\dfrac{\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 + \\varepsilon_2}{2}\\right)$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Thử ngay giới hạn $\\varepsilon_1 = \\varepsilon_2 = \\varepsilon$: phải thu về đúng $C = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$! Duy nhất $\\frac{\\varepsilon_0 S}{d}\\left(\\frac{\\varepsilon_1 + \\varepsilon_2}{2}\\right)$ vượt qua phép thử!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> Khi thay $\\varepsilon_1 = \\varepsilon_2 = \\varepsilon$: (1) biểu thức có dấu trừ $(\\varepsilon_1 - \\varepsilon_2)$ ra $C = 0$ (vô lý); (2) biểu thức có mẫu $2d$ ra $\\frac{1}{2}C$ (bị chia đôi diện tích hai lần); (3) biểu thức có tử $2\\varepsilon_0 S$ ra $2C$ (nhân thừa hệ số $2$)."
    }
  },
  {
    "id": "ch7-23",
    "chapter": 7,
    "topic": "Tụ phẳng chia đôi song song bản tụ (Ghép nối tiếp)",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 7 (Câu 64 – Hình 7.4)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một tụ điện phẳng có diện tích mỗi bản là $S$, khoảng cách giữa hai bản là $d$, được lấp đầy bởi hai lớp điện môi $\\varepsilon_1$ và $\\varepsilon_2$ xếp chồng <strong>song song</strong> với hai bản tụ (mỗi lớp có bề dày $d/2$) như hình vẽ. Biểu thức điện dung $C$ của tụ điện là:",
    "svg": "<svg viewBox='0 0 360 198' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c723-nav' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker><marker id='m-c723-teal' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#147d7d'/></marker></defs><rect x='58' y='48' width='206' height='52' fill='#e8edf4' stroke='#666666' stroke-width='1.2'/><rect x='58' y='100' width='206' height='52' fill='#dff0f0' stroke='#666666' stroke-width='1.2'/><rect x='58' y='40' width='206' height='8' fill='#1f4e8c' rx='1'/><rect x='58' y='152' width='206' height='8' fill='#1f4e8c' rx='1'/><line x1='48' y1='100' x2='276' y2='100' stroke='#c00000' stroke-width='1.7' stroke-dasharray='5,4'/><text x='161' y='80' font-size='17' font-style='italic' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>ε₁</text><text x='161' y='132' font-size='17' font-style='italic' font-weight='bold' fill='#147d7d' text-anchor='middle'>ε₂</text><text x='161' y='28' font-size='13' fill='#1a1a1a' text-anchor='middle'>Diện tích bản S</text><line x1='286' y1='50' x2='286' y2='98' stroke='#1f4e8c' stroke-width='1.5' marker-start='url(#m-c723-nav)' marker-end='url(#m-c723-nav)'/><text x='298' y='78' font-size='14' font-style='italic' fill='#1f4e8c'>d/2</text><line x1='286' y1='102' x2='286' y2='150' stroke='#147d7d' stroke-width='1.5' marker-start='url(#m-c723-teal)' marker-end='url(#m-c723-teal)'/><text x='298' y='131' font-size='14' font-style='italic' fill='#147d7d'>d/2</text><text x='161' y='182' font-size='13' fill='#666666' text-anchor='middle'>Mặt phân cách song song hai bản tụ</text></svg>",
    "options": [
      "$\\dfrac{\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 + \\varepsilon_2}{2}\\right)$",
      "$\\dfrac{\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 - \\varepsilon_2}{2}\\right)$",
      "$\\dfrac{\\varepsilon_0 S}{2d}\\left(\\dfrac{\\varepsilon_1 + \\varepsilon_2}{2}\\right)$",
      "$\\dfrac{2\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 \\varepsilon_2}{\\varepsilon_1 + \\varepsilon_2}\\right)$"
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Mặt phân cách giữa hai lớp điện môi là một mặt đẳng thế song song bản tụ, nên hệ tương đương <strong>hai tụ phẳng ghép nối tiếp</strong> cùng diện tích $S$, mỗi tụ dày $d/2$: $C_1 = \\dfrac{2\\varepsilon_0\\varepsilon_1 S}{d}$ và $C_2 = \\dfrac{2\\varepsilon_0\\varepsilon_2 S}{d}$. Suy ra $C = \\dfrac{C_1 C_2}{C_1 + C_2} = \\dfrac{2\\varepsilon_0 S}{d}\\left(\\dfrac{\\varepsilon_1 \\varepsilon_2}{\\varepsilon_1 + \\varepsilon_2}\\right)$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Quy tắc ngược hình: <strong>Cắt SONG SONG bản tụ $\\Rightarrow$ ghép NỐI TIẾP</strong> (trung bình điều hòa $\\frac{2\\varepsilon_1\\varepsilon_2}{\\varepsilon_1+\\varepsilon_2}$); <strong>Cắt VUÔNG GÓC bản tụ $\\Rightarrow$ ghép SONG SONG</strong> (trung bình cộng $\\frac{\\varepsilon_1+\\varepsilon_2}{2}$)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\frac{\\varepsilon_0 S}{d}\\left(\\frac{\\varepsilon_1+\\varepsilon_2}{2}\\right)$ là bẫy nhầm sang tụ cắt vuông góc bản tụ (ghép song song); (2) biểu thức chứa $(\\varepsilon_1 - \\varepsilon_2)$ và (3) biểu thức có mẫu $2d$ đều thất bại ngay ở phép thử giới hạn $\\varepsilon_1 = \\varepsilon_2 = \\varepsilon$."
    }
  },
  {
    "id": "ch7-24",
    "chapter": 7,
    "topic": "Năng lượng điện trường của quả cầu dẫn cô lập",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 7 (Câu 49)",
    "difficulty": "medium",
    "isTrap": false,
    "stem": "Một vật dẫn hình cầu cô lập bán kính $r$ mang điện tích $q$ phân bố đều trên bề mặt, đặt trong môi trường điện môi đồng chất có hằng số điện môi $\\varepsilon$. Biểu thức năng lượng điện trường toàn phần dự trữ trong toàn bộ không gian xung quanh vật dẫn là:",
    "svg": null,
    "options": [
      "$\\dfrac{q^2}{8\\pi\\varepsilon_0\\varepsilon r}$",
      "$\\dfrac{q^2}{4\\pi\\varepsilon_0\\varepsilon r}$",
      "$\\dfrac{q^2}{2\\pi\\varepsilon_0\\varepsilon r}$",
      "$\\dfrac{q^2}{2\\pi\\varepsilon_0\\varepsilon r^2}$"
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Quả cầu dẫn cô lập bán kính $r$ trong môi trường $\\varepsilon$ có điện thế mặt $V = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r}$ và điện dung $C = 4\\pi\\varepsilon_0\\varepsilon r$. Năng lượng tĩnh điện toàn phần là $W = \\dfrac{1}{2}qV = \\dfrac{q^2}{2C} = \\dfrac{q^2}{8\\pi\\varepsilon_0\\varepsilon r}$ (trùng khớp với tích phân $\\int_r^\\infty \\frac{1}{2}\\varepsilon_0\\varepsilon E^2\\cdot 4\\pi r'^2\\,dr'$).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Công thức $W = \\frac{1}{2}qV$ lấy $\\frac{1}{2}$ nhân với $\\frac{1}{4\\pi\\varepsilon_0\\varepsilon r} \\implies$ mẫu bắt buộc là <strong>$8\\pi$</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) Mẫu $4\\pi$ quên hệ số $\\frac{1}{2}$ (nhầm $W = qV$ thay vì $\\frac{1}{2}qV$); (2) Mẫu $2\\pi$ sai hệ số nhân đôi; (3) Mẫu $2\\pi\\varepsilon_0\\varepsilon r^2$ sai cả thứ nguyên năng lượng (cho đơn vị lực $\\mathrm{N}$ thay vì $\\mathrm{J}$)."
    }
  },
  {
    "id": "ch7-25",
    "chapter": 7,
    "topic": "Vỏ cầu dẫn đồng tâm — Cô lập vs Nối đất",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Lương Duyên Bình (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một vỏ cầu kim loại đồng tâm có bán kính trong $R_1$, bán kính ngoài $R_2$, ban đầu cô lập và mang điện tích $Q_{\\text{vỏ}}$, có đặt điện tích điểm $+q$ ở tâm $O$ như hình vẽ (mặt Gauss nét đứt đỏ nằm trong lớp kim loại $R_1 < r < R_2$). Nếu ta <strong>nối đất vỏ cầu</strong> (giữ nguyên $+q$ ở tâm), thì điện tích trên mặt trong $q_{\\text{trong}}$ và mặt ngoài $q_{\\text{ngoài}}$ của vỏ cầu lần lượt là:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c725-nav' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker><marker id='m-c725-teal' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#147d7d'/></marker></defs><circle cx='152' cy='114' r='80' fill='#e8edf4' stroke='#1f4e8c' stroke-width='2.2'/><circle cx='152' cy='114' r='42' fill='#ffffff' stroke='#1f4e8c' stroke-width='2'/><circle cx='152' cy='114' r='61' fill='none' stroke='#c00000' stroke-width='1.8' stroke-dasharray='5,4'/><circle cx='152' cy='114' r='4.5' fill='#c00000'/><text x='162' y='119' font-size='15' font-style='italic' font-weight='bold' fill='#c00000'>+q</text><line x1='152' y1='114' x2='122.3' y2='143.7' stroke='#147d7d' stroke-width='1.5' marker-end='url(#m-c725-teal)'/><text x='126' y='126' font-size='13' font-style='italic' font-weight='bold' fill='#147d7d'>R₁</text><line x1='152' y1='114' x2='95.5' y2='57.5' stroke='#1f4e8c' stroke-width='1.5' marker-end='url(#m-c725-nav)'/><text x='90' y='86' font-size='13' font-style='italic' font-weight='bold' fill='#1f4e8c'>R₂</text><line x1='152' y1='53' x2='152' y2='24' stroke='#c00000' stroke-width='1.2'/><text x='152' y='18' font-size='13' font-weight='bold' fill='#c00000' text-anchor='middle'>Mặt Gauss (E = 0)</text><text x='18' y='206' font-size='13' fill='#1f4e8c'>Vỏ cầu kim loại</text><line x1='232' y1='114' x2='298' y2='114' stroke='#1a1a1a' stroke-width='2'/><line x1='298' y1='114' x2='298' y2='148' stroke='#1a1a1a' stroke-width='2'/><line x1='282' y1='148' x2='314' y2='148' stroke='#1a1a1a' stroke-width='2.2'/><line x1='288' y1='154' x2='308' y2='154' stroke='#1a1a1a' stroke-width='2'/><line x1='293' y1='160' x2='303' y2='160' stroke='#1a1a1a' stroke-width='1.8'/><text x='298' y='180' font-size='13' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>Nối đất</text><text x='298' y='196' font-size='12' font-style='italic' fill='#666666' text-anchor='middle'>(V = 0)</text></svg>",
    "options": [
      "$q_{\\text{trong}} = 0$ và $q_{\\text{ngoài}} = 0$ vì nối đất làm toàn bộ điện tích chạy hết xuống đất.",
      "$q_{\\text{trong}} = -q$ và $q_{\\text{ngoài}} = 0$ vì $E = 0$ trong lớp kim loại vẫn khóa chặt $q_{\\text{trong}} = -q$, còn $V_{\\text{vỏ}} = 0$ làm triệt tiêu điện tích mặt ngoài.",
      "$q_{\\text{trong}} = -q$ và $q_{\\text{ngoài}} = Q_{\\text{vỏ}} + q$ vì nối đất không làm thay đổi điện tích trên vỏ cầu.",
      "$q_{\\text{trong}} = +q$ và $q_{\\text{ngoài}} = -q$ để tổng điện tích trên vỏ cầu bằng $0$."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br/>• <strong>Bước 1 (Gauss trong lớp kim loại $R_1 < r < R_2$):</strong> Dù vỏ cầu cô lập hay nối đất, trong thịt kim loại luôn có $E = 0 \\implies q + q_{\\text{trong}} = 0 \\implies \\mathbf{q_{\\text{trong}} = -q}$.<br/>• <strong>Bước 2 (Điều kiện nối đất):</strong> Nối đất ép điện thế vỏ $V(R_2) = 0$. Vì $V(R_2) = \\dfrac{k(q + q_{\\text{trong}} + q_{\\text{ngoài}})}{R_2} = \\dfrac{k\\,q_{\\text{ngoài}}}{R_2} = 0 \\implies \\mathbf{q_{\\text{ngoài}} = 0}$ (toàn bộ điện tích mặt ngoài chảy xuống đất, che chắn hoàn toàn điện trường ra ngoài).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nối đất vỏ cầu chắn tĩnh điện: <strong>mặt ngoài $= 0$</strong> (chắn 100% điện trường ra ngoài!), nhưng <strong>mặt trong $= -q$ vẫn bị $+q$ ở tâm giữ chặt</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$q_{\\text{trong}} = 0, q_{\\text{ngoài}} = 0$\"</em> là bẫy ngộ nhận phổ biến nhất — tưởng nối đất làm mất hết điện tích mà quên $-q$ bị lực hút từ $+q$ giữ chặt để giữ $E = 0$ trong kim loại; (2) <em>\"$q_{\\text{ngoài}} = Q_{\\text{vỏ}} + q$\"</em> là kết quả khi vỏ <strong>cô lập</strong> (chưa nối đất); (3) <em>\"$q_{\\text{trong}} = +q$\"</em> sai dấu (vi phạm $q + q_{\\text{trong}} = 0$)."
    }
  },
  {
    "id": "ch7-26",
    "chapter": 7,
    "topic": "Ma trận bẫy tụ điện — Ngắt nguồn + Kéo dãn khoảng cách d",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Serway Quick Quiz (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một tụ điện phẳng không khí được tích điện đến hiệu điện thế $U_0$ rồi <strong>ngắt ra khỏi nguồn</strong>. Sau đó, người ta kéo hai bản tụ ra xa nhau sao cho khoảng cách giữa hai bản tăng gấp đôi ($d' = 2d$). Trong quá trình này, cường độ điện trường $E$ giữa hai bản tụ và năng lượng $W$ dự trữ trong tụ thay đổi như thế nào?",
    "svg": null,
    "options": [
      "$E$ giảm đi $2$ lần và $W$ giảm đi $2$ lần.",
      "$E$ không đổi và $W$ không đổi vì điện tích $Q$ được bảo toàn.",
      "$E$ không đổi và $W$ tăng lên $2$ lần.",
      "$E$ tăng lên $2$ lần và $W$ tăng lên $2$ lần."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Tụ đã <strong>ngắt nguồn</strong> nên điện tích <strong>$Q = \\text{const}$</strong>. Khi kéo dãn $d' = 2d$:<br/>• Điện dung $C = \\dfrac{\\varepsilon_0 S}{d}$ giảm $2$ lần ($C' = C/2$).<br/>• Cường độ điện trường $E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{Q}{\\varepsilon_0 S}$ độc lập với $d$ nên <strong>$E$ KHÔNG ĐỔI</strong>.<br/>• Năng lượng $W = \\dfrac{Q^2}{2C}$ tỉ lệ nghịch với $C$ nên <strong>$W$ TĂNG $2$ LẦN</strong> (phần năng lượng tăng thêm đúng bằng công cơ học ngoại lực phải thực hiện để kéo tách hai bản hút nhau).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Ngắt nguồn ($Q = \\text{const}$): dùng <strong>$E = Q/(\\varepsilon_0 S)$</strong> (không đổi!) và <strong>$W = Q^2/(2C)$</strong> ($C$ giảm $2 \\Rightarrow W$ tăng $2$)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$E$ giảm $2$, $W$ giảm $2$\"</em> nhầm sang trường hợp vẫn nối nguồn ($U = \\text{const}$); (2) <em>\"$E$ không đổi, $W$ không đổi\"</em> mắc bẫy bỏ quên công cơ học của ngoại lực kéo tách hai bản tụ; (3) <em>\"$E$ tăng $2$, $W$ tăng $2$\"</em> nhầm $U$ tăng $2$ lần kéo theo $E$ tăng (thực tế $E' = (2U)/(2d) = E$)."
    }
  },
  {
    "id": "ch7-27",
    "chapter": 7,
    "topic": "Ma trận bẫy tụ điện — Nối nguồn + Kéo dãn khoảng cách d",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Serway Quick Quiz (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một tụ điện phẳng không khí luôn được <strong>nối chặt vào nguồn điện một chiều có hiệu điện thế $U_0$ không đổi</strong>. Nếu kéo hai bản tụ ra xa nhau để khoảng cách tăng gấp đôi ($d' = 2d$), thì điện tích $Q$, cường độ điện trường $E$ và năng lượng $W$ của tụ thay đổi như thế nào?",
    "svg": null,
    "options": [
      "$Q$ không đổi, $E$ giảm $2$ lần, $W$ giảm $2$ lần.",
      "$Q$ giảm $2$ lần, $E$ giảm $2$ lần, $W$ giảm $2$ lần.",
      "$Q$ giảm $2$ lần, $E$ không đổi, $W$ tăng $2$ lần.",
      "$Q$ tăng $2$ lần, $E$ giảm $2$ lần, $W$ tăng $2$ lần."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Tụ luôn <strong>nối nguồn</strong> nên hiệu điện thế <strong>$U = U_0 = \\text{const}$</strong>. Khi kéo dãn $d' = 2d$:<br/>• Điện dung $C = \\dfrac{\\varepsilon_0 S}{d}$ giảm $2$ lần ($C' = C/2$).<br/>• Điện tích $Q = C U_0$ <strong>giảm $2$ lần</strong> (một nửa điện tích chạy ngược về nguồn).<br/>• Cường độ điện trường $E = \\dfrac{U_0}{d}$ <strong>giảm $2$ lần</strong>.<br/>• Năng lượng $W = \\dfrac{1}{2}C U_0^2$ <strong>giảm $2$ lần</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nối nguồn ($U = \\text{const}$): dùng <strong>$Q = CU$, $E = U/d$, $W = \\frac{1}{2}CU^2$</strong> — kéo dãn $d$ tăng $2$ lần thì cả $C, Q, E, W$ đồng loạt giảm $2$ lần!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$Q$ không đổi\"</em> nhầm điều kiện cô lập của trường hợp ngắt nguồn; (2) <em>\"$E$ không đổi, $W$ tăng $2$ lần\"</em> trộn lẫn kết quả của trường hợp ngắt nguồn; (3) <em>\"$Q$ tăng $2$, $W$ tăng $2$\"</em> nhớ ngược tỉ lệ nghịch giữa điện dung $C$ và khoảng cách $d$."
    }
  },
  {
    "id": "ch7-28",
    "chapter": 7,
    "topic": "Khúc xạ đường sức điện qua mặt phân cách hai điện môi",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Lương Duyên Bình (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một đường sức điện trường đi xiên từ môi trường điện môi $(1)$ có hằng số điện môi $\\varepsilon_1$ sang môi trường điện môi $(2)$ có hằng số điện môi $\\varepsilon_2$ (không có điện tích tự do trên mặt phân cách), hợp với pháp tuyến các góc $\\alpha_1$ và $\\alpha_2$ như hình vẽ. Nếu $\\varepsilon_2 > \\varepsilon_1$, kết luận nào sau đây là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c728-nav' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker><marker id='m-c728-red' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#c00000'/></marker></defs><rect x='22' y='110' width='316' height='96' fill='#edf6f6'/><line x1='22' y1='110' x2='338' y2='110' stroke='#1f4e8c' stroke-width='2'/><line x1='176' y1='20' x2='176' y2='204' stroke='#666666' stroke-width='1.5' stroke-dasharray='5,4'/><text x='184' y='32' font-size='13' font-style='italic' fill='#666666'>Pháp tuyến n</text><text x='30' y='40' font-size='14' fill='#1f4e8c'>Môi trường (1): <tspan font-style='italic' font-weight='bold'>ε₁</tspan></text><text x='30' y='194' font-size='14' fill='#147d7d'>Môi trường (2): <tspan font-style='italic' font-weight='bold'>ε₂ &gt; ε₁</tspan></text><line x1='131' y1='32' x2='153.5' y2='71' stroke='#1f4e8c' stroke-width='2.5' marker-end='url(#m-c728-nav)'/><line x1='153.5' y1='71' x2='176' y2='110' stroke='#1f4e8c' stroke-width='2.5'/><text x='122' y='74' font-size='15' font-style='italic' font-weight='bold' fill='#1f4e8c'>E₁</text><path d='M 176,76 A 34,34 0 0,0 159,80.5' fill='none' stroke='#1f4e8c' stroke-width='1.4'/><text x='158' y='69' font-size='13' font-style='italic' fill='#1f4e8c'>α₁</text><line x1='176' y1='110' x2='280' y2='170' stroke='#c00000' stroke-width='2.5' marker-end='url(#m-c728-red)'/><text x='262' y='148' font-size='15' font-style='italic' font-weight='bold' fill='#c00000'>E₂</text><path d='M 176,144 A 34,34 0 0,0 205.4,127' fill='none' stroke='#c00000' stroke-width='1.4'/><text x='198' y='152' font-size='13' font-style='italic' fill='#c00000'>α₂</text><circle cx='176' cy='110' r='3.5' fill='#1a1a1a'/></svg>",
    "options": [
      "$\\alpha_2 < \\alpha_1$ vì $\\dfrac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\dfrac{\\varepsilon_2}{\\varepsilon_1}$ (đường sức bị bẻ gãy lại gần pháp tuyến).",
      "$\\alpha_2 > \\alpha_1$ vì $\\dfrac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\dfrac{\\varepsilon_1}{\\varepsilon_2}$ (đường sức bị bẻ gãy ra xa pháp tuyến).",
      "$\\alpha_2 = \\alpha_1$ vì đường sức điện luôn truyền thẳng qua mọi mặt phân cách điện môi.",
      "$\\alpha_2 > \\alpha_1$ vì thành phần pháp tuyến $E_n$ liên tục còn thành phần tiếp tuyến $E_t$ giảm $\\varepsilon_2/\\varepsilon_1$ lần."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Từ hai điều kiện biên qua mặt phân cách không có điện tích tự do:<br/>• $E_{1t} = E_{2t} \\implies E_1\\sin\\alpha_1 = E_2\\sin\\alpha_2$.<br/>• $D_{1n} = D_{2n} \\implies \\varepsilon_1 E_1\\cos\\alpha_1 = \\varepsilon_2 E_2\\cos\\alpha_2$.<br/>Chia vế theo vế thu được định luật khúc xạ đường sức: $\\dfrac{\\tan\\alpha_1}{\\varepsilon_1} = \\dfrac{\\tan\\alpha_2}{\\varepsilon_2} \\Longleftrightarrow \\dfrac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\dfrac{\\varepsilon_1}{\\varepsilon_2}$. Vì $\\varepsilon_2 > \\varepsilon_1 \\implies \\tan\\alpha_2 > \\tan\\alpha_1 \\implies \\alpha_2 > \\alpha_1$ (đường sức bẻ gãy <strong>ra xa pháp tuyến</strong>).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Vào điện môi $\\varepsilon$ lớn hơn: $E_t$ giữ nguyên còn $E_n$ bị giảm $\\varepsilon_2/\\varepsilon_1$ lần $\\implies$ vectơ $\\vec{E}_2$ bị ép nằm ngang hơn (<strong>lệch XA pháp tuyến</strong> — ngược với khúc xạ ánh sáng Snell)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$\\alpha_2 < \\alpha_1$, gần pháp tuyến\"</em> là bẫy nhầm máy móc với định luật khúc xạ ánh sáng Snell; (2) <em>\"$\\alpha_2 = \\alpha_1$\"</em> sai vì đường sức chỉ không gãy khi vuông góc ($\\alpha_1 = 0$) hoặc song song mặt phân cách; (3) Phương án bảo <em>\"$E_n$ liên tục, $E_t$ giảm\"</em> nói đúng $\\alpha_2 > \\alpha_1$ nhưng đảo ngược hoàn toàn điều kiện biên ($E_t$ mới liên tục, còn $E_n$ mới bị giảm!)."
    }
  },
  {
    "id": "ch7-29",
    "chapter": 7,
    "topic": "So sánh điện thế & điện trường bề mặt hai quả cầu nối dây",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Lương Duyên Bình (Chuẩn PH1003)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Hai quả cầu kim loại có bán kính $R_1 < R_2$ đặt rất xa nhau, được nối với nhau bằng một dây dẫn mảnh và tích cho hệ một điện tích dương $Q > 0$. Ở trạng thái cân bằng tĩnh điện, so sánh điện tích ($q_1, q_2$), điện thế ($V_1, V_2$), mật độ điện tích mặt ($\\sigma_1, \\sigma_2$) và cường độ điện trường sát bề mặt ($E_1, E_2$) của hai quả cầu, kết luận nào <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "$V_1 = V_2$, $q_1 < q_2$, và $E_1 < E_2$ vì quả cầu lớn mang nhiều điện tích hơn.",
      "$V_1 = V_2$, $q_1 < q_2$, nhưng $\\sigma_1 > \\sigma_2$ và $E_1 > E_2$.",
      "$V_1 > V_2$, $q_1 = q_2$, và $\\sigma_1 > \\sigma_2$.",
      "$V_1 = V_2$, $q_1 > q_2$, và $\\sigma_1 > \\sigma_2$."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Ở cân bằng tĩnh điện, $V_1 = V_2 = V$. Từ đó:<br/>• Điện tích: $q = 4\\pi\\varepsilon_0 R V \\propto R \\implies q_1 < q_2$ (quả cầu lớn chứa nhiều điện tích hơn).<br/>• Mật độ điện mặt: $\\sigma = \\dfrac{q}{4\\pi R^2} = \\dfrac{\\varepsilon_0 V}{R} \\propto \\dfrac{1}{R} \\implies \\sigma_1 > \\sigma_2$.<br/>• Điện trường sát bề mặt: $E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{V}{R} \\propto \\dfrac{1}{R} \\implies E_1 > E_2$.<br/>Đây chính là cơ sở định lượng giải thích <strong>hiệu ứng mũi nhọn</strong> (bán kính cong càng nhỏ, điện trường bề mặt càng mạnh).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nối dây 2 quả cầu ($R_1 < R_2$): <strong>$V$ bằng nhau</strong>; tổng <strong>$q$</strong> thuận theo $R$ ($q_1 < q_2$); còn <strong>$\\sigma$ và $E$</strong> nghịch theo $R$ ($\\sigma_1 > \\sigma_2,\\ E_1 > E_2$)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$E_1 < E_2$ vì quả cầu lớn mang nhiều điện tích hơn\"</em> mắc bẫy cảm tính, quên rằng diện tích mặt cầu tăng theo $R^2$ nhanh hơn $q \\propto R$; (2) <em>\"$V_1 > V_2, q_1 = q_2$\"</em> vi phạm điều kiện đẳng thế khi nối dây; (3) <em>\"$q_1 > q_2$\"</em> đảo ngược tỉ lệ điện tích thuận theo bán kính."
    }
  },
  {
    "id": "ch7-30",
    "chapter": 7,
    "topic": "Công thức điện dung (Trụ – Cầu – Cô lập) & Mật độ năng lượng",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Lương Duyên Bình (Chuẩn PH1003)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét hệ thống công thức chuẩn về tụ điện và năng lượng điện trường trong môi trường điện môi đồng chất $\\varepsilon$ (bán kính trong $R_1$, bán kính ngoài $R_2 > R_1$, chiều dài $L$). Bộ công thức nào sau đây <strong>đúng hoàn toàn</strong>?",
    "svg": null,
    "options": [
      "Tụ trụ: $C = \\dfrac{2\\pi\\varepsilon_0\\varepsilon L}{R_2 - R_1}$; Tụ cầu: $C = \\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{\\ln(R_2/R_1)}$.",
      "Tụ trụ: $C = \\dfrac{2\\pi\\varepsilon_0\\varepsilon L}{\\ln(R_2/R_1)}$; Tụ cầu: $C = \\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}$; Mật độ năng lượng điện trường: $w_e = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{1}{2} E D$.",
      "Tụ trụ: $C = \\dfrac{2\\pi\\varepsilon_0\\varepsilon L}{\\ln(R_2/R_1)}$; Tụ cầu: $C = \\dfrac{4\\pi\\varepsilon_0\\varepsilon (R_2 - R_1)}{R_1 R_2}$; Năng lượng tụ điện: $W = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2\\ (\\mathrm{J/m^3})$.",
      "Tụ cầu: $C = \\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}$; Quả cầu dẫn cô lập bán kính $R$: $C = 4\\pi\\varepsilon_0 R$ (không phụ thuộc môi trường $\\varepsilon$)."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Ba công thức chuẩn tuyệt đối về vật lý và thứ nguyên ($[C] = [\\varepsilon_0]\\cdot\\mathrm{m}$, $[w_e] = \\mathrm{J/m^3}$):<br/>• Tụ điện trụ: $C = \\dfrac{2\\pi\\varepsilon_0\\varepsilon L}{\\ln(R_2/R_1)}$.<br/>• Tụ điện cầu: $C = \\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}$ (khi $R_2 \\to \\infty$ thu về quả cầu cô lập $C = 4\\pi\\varepsilon_0\\varepsilon R$).<br/>• Mật độ năng lượng điện trường: $w_e = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{1}{2}ED\\ (\\mathrm{J/m^3})$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Kiểm tra thứ nguyên $[C] = [\\varepsilon_0]\\cdot[\\text{độ dài}]$: tụ <strong>trụ</strong> đã có $L$ trên tử nên mẫu phải không thứ nguyên ($\\ln(R_2/R_1)$); tụ <strong>cầu</strong> có $\\frac{R_1 R_2}{R_2 - R_1}$ mới ra thứ nguyên mét!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) Bộ tráo ngược mẫu số $R_2 - R_1$ và $\\ln(R_2/R_1)$ sai ngay thứ nguyên ở cả hai tụ; (2) Bộ lộn ngược tụ cầu $\\frac{R_2 - R_1}{R_1 R_2}$ vừa sai thứ nguyên ($\\mathrm{m}^{-1}$) vừa mắc bẫy nhầm năng lượng toàn phần $W$ ($\\mathrm{J}$) với mật độ năng lượng $w_e$ ($\\mathrm{J/m^3}$); (3) Bộ cuối bỏ thiếu hằng số điện môi $\\varepsilon$ trong công thức điện dung quả cầu dẫn cô lập $C = 4\\pi\\varepsilon_0\\varepsilon R$."
    }
  }
);
