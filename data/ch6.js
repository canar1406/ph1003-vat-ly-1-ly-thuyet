// Chương 6: Điện trường tĩnh — 35 câu 100% Lý thuyết (L.O.1 & Định tính)
// Chuẩn PH1003 HCMUT: 21 Đề thi thật (K19–K23, 1711, 1812) + 7 SBT PH1003 + 7 Deep Research
// Phân bổ qType: 9 concept_tf + 9 qualitative + 8 formula_id + 9 graph_dir (10 hình Inline SVG sắc nét)
window.VL1_BANK = window.VL1_BANK || [];
window.VL1_BANK.push(
{
  "id": "ch6-01",
  "chapter": 6,
  "topic": "Định luật Coulomb & Tỉ lệ lực tĩnh điện – hấp dẫn",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 18)",
  "difficulty": "basic",
  "isTrap": true,
  "stem": "Cho rằng lực tương tác giữa hạt nhân và electron trong mô hình nguyên tử hành tinh chỉ gồm hai lực chính là lực hấp dẫn và lực tĩnh điện. Phát biểu nào sau đây <strong>đúng</strong>?",
  "svg": null,
  "options": [
    "Lực hấp dẫn chỉ tác dụng lên các electron ở các lớp vỏ xa hạt nhân, không tác dụng lên electron ở lớp gần hạt nhân.",
    "Khi xét electron ở lớp gần hạt nhân thì phải kể tới lực hấp dẫn, còn khi ở xa hạt nhân mới được bỏ qua.",
    "Lực hấp dẫn giữa hạt nhân và electron vô cùng nhỏ so với lực tĩnh điện ở mọi khoảng cách.",
    "Hai lực này thực chất là hai mặt khác nhau của cùng một tương tác cơ bản vì biểu thức đều tỉ lệ nghịch với $r^2$."
  ],
  "answer": 2,
  "explanation": {
    "core": "Cả lực tĩnh điện Coulomb $F_e = \\dfrac{k|q_1 q_2|}{\\varepsilon r^2}$ và lực hấp dẫn Newton $F_g = G\\dfrac{m_1 m_2}{r^2}$ đều tỉ lệ nghịch với $r^2$, nên tỉ số $F_e / F_g$ <strong>không phụ thuộc vào khoảng cách $r$</strong>. Đối với cặp proton–electron, tỉ số này vào cỡ $2{,}3 \\times 10^{39}$, nghĩa là lực hấp dẫn cực kỳ nhỏ so với lực tĩnh điện ở mọi lớp electron.",
    "shortcut": "Trong thế giới vi mô (nguyên tử), $F_{\\text{tĩnh điện}} \\gg F_{\\text{hấp dẫn}}$ (gấp $\\sim 10^{39}$ lần) và tỉ lệ này <strong>độc lập với $r$</strong>!",
    "trapAnalysis": "Phương án A và B sai vì cả hai lực đều tuân theo quy luật $1/r^2$ nên tỉ lệ giữa chúng không hề đổi theo lớp gần hay lớp xa hạt nhân. Phương án D sai vì lực hấp dẫn (tác dụng theo khối lượng) và lực điện từ (tác dụng theo điện tích) là hai trong bốn tương tác cơ bản hoàn toàn khác bản chất nhau."
  }
},
{
  "id": "ch6-02",
  "chapter": 6,
  "topic": "Định luật Coulomb & Cực đại lực tương tác",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "real_exam",
  "sourceLabel": "Đề ôn tập CK PH1003 mẫu K23 (Câu 5)",
  "difficulty": "basic",
  "isTrap": false,
  "stem": "Một vật nhỏ mang điện tích $Q$ được chia thành hai phần điện tích $q$ và $(Q - q)$ đặt trên hai vật điểm cách nhau một khoảng $r$ không đổi trong môi trường đồng chất có hằng số điện môi $\\varepsilon$. Để độ lớn lực tương tác tĩnh điện giữa hai vật đạt giá trị <strong>lớn nhất</strong>, điện tích $q$ phải bằng bao nhiêu?",
  "svg": null,
  "options": [
    "$q = Q/4$.",
    "$q = Q/3$.",
    "$q = Q/2$.",
    "$q = 3Q/4$."
  ],
  "answer": 2,
  "explanation": {
    "core": "Theo định luật Coulomb, độ lớn lực tương tác giữa hai phần điện tích là $F = \\dfrac{k|q(Q-q)|}{\\varepsilon r^2}$. Với $r, \\varepsilon, Q$ không đổi, $F$ đạt cực đại khi tích $f(q) = q(Q - q) = \\dfrac{Q^2}{4} - \\left(q - \\dfrac{Q}{2}\\right)^2$ đạt cực đại, tức là tại <strong>$q = Q/2$</strong> (hai phần điện tích bằng nhau).",
    "shortcut": "Theo bất đẳng thức Cauchy: tổng $q_1 + q_2 = Q$ không đổi thì tích $q_1 q_2$ cực đại $\\iff q_1 = q_2 = Q/2$.",
    "trapAnalysis": "Phương án A ($Q/4$), B ($Q/3$) và D ($3Q/4$) đều cho tích $q(Q-q)$ nhỏ hơn $Q^2/4$ (cụ thể $3Q^2/16 < 2Q^2/9 < Q^2/4$). Lưu ý thêm: trong môi trường điện môi $\\varepsilon > 1$, lực giảm $\\varepsilon$ lần nhưng vị trí cực đại $q = Q/2$ vẫn giữ nguyên."
  }
},
{
  "id": "ch6-03",
  "chapter": 6,
  "topic": "Định lý Earnshaw — Cân bằng hệ điện tích tự do",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 21)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Hai điện tích điểm tự do cùng khối lượng mang điện tích lần lượt là $q$ và $2q$ đặt ở hai đỉnh của một tam giác đều. Đặt một điện tích điểm tự do thứ ba có cùng khối lượng vào đỉnh còn lại. Kết luận nào sau đây <strong>đúng</strong>?",
  "svg": null,
  "options": [
    "Hệ ba điện tích điểm này không thể cân bằng tĩnh.",
    "Hệ ba điện tích điểm sẽ cân bằng tĩnh nếu điện tích thứ ba mang dấu âm thích hợp.",
    "Ba điện tích luôn duy trì thế năng tương tác tĩnh điện không đổi.",
    "Nếu ba điện tích dịch chuyển do tương tác tĩnh điện, động năng của chúng tại mỗi thời điểm luôn bằng nhau."
  ],
  "answer": 0,
  "explanation": {
    "core": "Tại mỗi đỉnh của tam giác đều, hai lực Coulomb do hai điện tích còn lại tác dụng lên điện tích ở đỉnh đó nằm dọc theo hai cạnh hợp với nhau góc $60^\\circ$ (không cùng phương), nên <strong>hợp lực không bao giờ triệt tiêu</strong> bất kể dấu và độ lớn điện tích thứ ba. Tổng quát hơn, từ định lý Gauss suy ra <strong>định lý Earnshaw</strong>: không tồn tại hệ điện tích điểm tự do nào ở trạng thái cân bằng tĩnh bền chỉ dưới tác dụng của lực tĩnh điện.",
    "shortcut": "Thấy \"hệ điện tích điểm <strong>tự do</strong> cân bằng tĩnh (bền)\" dưới lực tĩnh điện thuần túy $\\Rightarrow$ <strong>KHÔNG BAO GIỜ cân bằng</strong> (Định lý Earnshaw)!",
    "trapAnalysis": "Phương án B sai vì dù chọn điện tích thứ ba âm, hai vectơ lực tại một đỉnh hợp góc $60^\\circ$ hoặc $120^\\circ$ không thể cộng nhau bằng $\\vec{0}$. Phương án C sai vì khi các điện tích chuyển động dưới tác dụng lực điện, thế năng chuyển hóa thành động năng nên thế năng thay đổi. Phương án D sai vì lực tác dụng lên ba hạt khác nhau (do $q, 2q, q_3$ khác độ lớn) nên gia tốc và động năng của chúng không bằng nhau."
  }
},
{
  "id": "ch6-04",
  "chapter": 6,
  "topic": "Ý nghĩa hiệu điện thế & Bẫy chọn gốc điện thế",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 22)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Giá trị $12\\ \\mathrm{V}$ được ghi trên một viên pin (hoặc acquy) có nghĩa là:",
  "svg": null,
  "options": [
    "Suất điện động của viên pin bằng hiệu điện thế đo giữa hai cực khi không sử dụng (mạch hở) và gần với giá trị $12\\ \\mathrm{V}$.",
    "Điện thế trên cực dương luôn là $+12\\ \\mathrm{V}$ và điện thế trên cực âm luôn là $-12\\ \\mathrm{V}$.",
    "Viên pin luôn duy trì hiệu điện thế giữa hai cực đúng bằng $12\\ \\mathrm{V}$ với mọi mạch điện nối vào nó.",
    "Điện thế trên cực dương bắt buộc bằng $12\\ \\mathrm{V}$ và điện thế trên cực âm bắt buộc bằng $0\\ \\mathrm{V}$."
  ],
  "answer": 0,
  "explanation": {
    "core": "Con số $12\\ \\mathrm{V}$ ghi trên pin là <strong>suất điện động</strong> $\\mathcal{E}$ (bằng hiệu điện thế mạch hở $U = V_+ - V_- \\approx 12\\ \\mathrm{V}$). Nó chỉ xác định <strong>độ chênh lệch điện thế</strong> giữa hai cực, còn giá trị điện thế riêng của từng cực phụ thuộc hoàn toàn vào cách chọn gốc điện thế ($V = 0$).",
    "shortcut": "Hiệu điện thế $U_{AB} = V_A - V_B$ là đại lượng tuyệt đối (độc lập gốc thế), còn $V_A, V_B$ riêng lẻ <strong>phụ thuộc gốc thế</strong>!",
    "trapAnalysis": "Phương án B sai vì nếu $V_+ = +12\\ \\mathrm{V}, V_- = -12\\ \\mathrm{V}$ thì hiệu điện thế sẽ là $24\\ \\mathrm{V}$. Phương án C sai vì khi nối vào mạch kín có dòng $I$ và điện trở trong $r$, hiệu điện thế mạch ngoài bị sụt áp còn $U = \\mathcal{E} - Ir < 12\\ \\mathrm{V}$. Phương án D là bẫy kinh điển: nếu chọn mốc $V = 0$ tại cực dương thì $V_+ = 0\\ \\mathrm{V}$ và $V_- = -12\\ \\mathrm{V}$ vẫn hoàn toàn hợp lệ!"
  }
},
{
  "id": "ch6-05",
  "chapter": 6,
  "topic": "Đồ thị E(r) — Mặt cầu rỗng vs Quả cầu điện môi đặc đều",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 25)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Cho hai đồ thị <strong>Hình 1</strong> và <strong>Hình 2</strong> biểu diễn sự phụ thuộc của độ lớn cường độ điện trường $E$ theo khoảng cách $r$ tính từ tâm của một vật có bán kính $r'$ (xem hình vẽ). Chọn phát biểu <strong>đúng</strong>:",
  "svg": "<svg viewBox='0 0 360 176' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c605-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='36' y1='130' x2='36' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c605-ax)'/><line x1='36' y1='130' x2='164' y2='130' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c605-ax)'/><text x='20' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='166' y='134' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><text x='26' y='143' font-size='12' fill='#666666'>0</text><line x1='84' y1='130' x2='84' y2='30' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='84' y1='127' x2='84' y2='133' stroke='#1a1a1a' stroke-width='1.3'/><text x='84' y='146' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>r'</text><line x1='36' y1='130' x2='81' y2='130' stroke='#1f4e8c' stroke-width='2.8'/><circle cx='84' cy='130' r='3' fill='#ffffff' stroke='#1f4e8c' stroke-width='1.8'/><circle cx='84' cy='44' r='3.2' fill='#1f4e8c'/><path d='M 84.0,44.0 L 87.1,54.1 L 90.2,62.5 L 93.2,69.5 L 96.3,75.6 L 99.4,80.7 L 102.5,85.2 L 105.6,89.1 L 108.7,92.5 L 111.8,95.5 L 114.8,98.1 L 117.9,100.5 L 121.0,102.6 L 124.1,104.5 L 127.2,106.2 L 130.2,107.7 L 133.3,109.1 L 136.4,110.3 L 139.5,111.5 L 142.6,112.6 L 145.7,113.5 L 148.8,114.4 L 151.8,115.2 L 154.9,116.0 L 158.0,116.7' fill='none' stroke='#1f4e8c' stroke-width='2.4'/><text x='128' y='64' font-size='12.5' fill='#1f4e8c' text-anchor='middle'>~ 1/r<tspan dy='-4' font-size='9.5'>2</tspan></text><text x='98' y='167' font-size='13.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>Hình 1</text><line x1='214' y1='130' x2='214' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c605-ax)'/><line x1='214' y1='130' x2='344' y2='130' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c605-ax)'/><text x='198' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='346' y='134' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><text x='204' y='143' font-size='12' fill='#666666'>0</text><line x1='262' y1='130' x2='262' y2='30' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='262' y1='127' x2='262' y2='133' stroke='#1a1a1a' stroke-width='1.3'/><text x='262' y='146' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>r'</text><line x1='214' y1='130' x2='262' y2='44' stroke='#c00000' stroke-width='2.4'/><circle cx='262' cy='44' r='3.2' fill='#c00000'/><path d='M 262.0,44.0 L 265.1,54.1 L 268.2,62.5 L 271.2,69.5 L 274.3,75.6 L 277.4,80.7 L 280.5,85.2 L 283.6,89.1 L 286.7,92.5 L 289.8,95.5 L 292.8,98.1 L 295.9,100.5 L 299.0,102.6 L 302.1,104.5 L 305.2,106.2 L 308.2,107.7 L 311.3,109.1 L 314.4,110.3 L 317.5,111.5 L 320.6,112.6 L 323.7,113.5 L 326.8,114.4 L 329.8,115.2 L 332.9,116.0 L 336.0,116.7' fill='none' stroke='#c00000' stroke-width='2.4'/><text x='232' y='68' font-size='12.5' fill='#c00000' text-anchor='middle'>~ r</text><text x='308' y='64' font-size='12.5' fill='#c00000' text-anchor='middle'>~ 1/r<tspan dy='-4' font-size='9.5'>2</tspan></text><text x='276' y='167' font-size='13.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>Hình 2</text></svg>",
  "options": [
    "Hình 1 thể hiện sự phụ thuộc của $E$ vào $r$ của đĩa tròn bán kính $r'$ tích điện đều trên bề mặt.",
    "Hình 1 thể hiện sự phụ thuộc của $E$ vào $r$ của quả cầu cách điện bán kính $r'$ tích điện đều trên toàn bộ thể tích.",
    "Hình 2 thể hiện sự phụ thuộc của $E$ vào $r$ của quả cầu bán kính $r'$ tích điện đều chỉ trên bề mặt.",
    "Hình 2 thể hiện sự phụ thuộc của $E$ vào $r$ của quả cầu cách điện đặc bán kính $r'$ nhiễm điện đều trên toàn bộ thể tích."
  ],
  "answer": 3,
  "explanation": {
    "core": "Áp dụng định lý Gauss cho <strong>quả cầu cách điện đặc</strong> bán kính $r'$ tích điện đều với mật độ khối $\\rho$: bên trong ($r < r'$), điện tích bao quanh tỉ lệ với $r^3$ nên $E_{\\text{in}} = \\dfrac{\\rho r}{3\\varepsilon_0} = \\dfrac{kQr}{r'^3} \\propto r$ (tăng tuyến tính từ $0$ đến cực đại tại bề mặt); bên ngoài ($r > r'$), $E_{\\text{out}} = \\dfrac{kQ}{r^2} \\propto 1/r^2$ $\\Rightarrow$ khớp hoàn toàn <strong>Hình 2</strong>.",
    "shortcut": "<strong>Hình 1</strong> ($E_{\\text{in}} = 0$, nhảy bậc ở $r'$) = <strong>mặt cầu rỗng / quả cầu dẫn</strong>; <strong>Hình 2</strong> ($E_{\\text{in}} \\propto r$, liên tục ở $r'$) = <strong>quả cầu điện môi đặc đều $\\rho = \\text{const}$</strong>!",
    "trapAnalysis": "Phương án A sai vì đĩa tròn không có đối xứng cầu nên không có $E = 0$ trong miền $r < r'$ và không giảm đúng theo $1/r^2$ ngay sát đĩa. Phương án B và C bị tráo ngược bản chất giữa Hình 1 (điện tích phân bố trên bề mặt mặt cầu) và Hình 2 (điện tích phân bố đều khắp thể tích quả cầu cách điện)."
  }
},
{
  "id": "ch6-06",
  "chapter": 6,
  "topic": "Định lý Gauss — Quả cầu điện môi mật độ khối ρ tỉ lệ thuận r",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 23)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Một quả cầu rắn cách điện bán kính $R$ mang điện tích dương được phân bố theo mật độ điện tích khối $\\rho$ đặt trong không khí. Biết rằng $\\rho$ không phụ thuộc vào góc và <strong>tỉ lệ thuận</strong> với khoảng cách tính từ tâm quả cầu ($\\rho = a r$, $a > 0$). Đồ thị nào bên dưới thể hiện đúng mối quan hệ giữa độ lớn cường độ điện trường $E$ và khoảng cách $r$ tính từ tâm quả cầu?",
  "svg": "<svg viewBox='0 0 360 158' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c606-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='22' y1='116' x2='22' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c606-ax)'/><line x1='22' y1='116' x2='116' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c606-ax)'/><text x='9' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='118' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='58' y1='116' x2='58' y2='44' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='58' y1='113' x2='58' y2='119' stroke='#1a1a1a' stroke-width='1.3'/><text x='58' y='132' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>R</text><line x1='22' y1='44' x2='58' y2='44' stroke='#1f4e8c' stroke-width='2.3'/><path d='M 58.0,44.0 L 60.2,51.9 L 62.3,58.6 L 64.5,64.3 L 66.7,69.2 L 68.8,73.5 L 71.0,77.1 L 73.2,80.4 L 75.3,83.2 L 77.5,85.7 L 79.7,87.9 L 81.8,89.9 L 84.0,91.7 L 86.2,93.3 L 88.3,94.8 L 90.5,96.1 L 92.7,97.3 L 94.8,98.4 L 97.0,99.4 L 99.2,100.3 L 101.3,101.2 L 103.5,102.0 L 105.7,102.7 L 107.8,103.3 L 110.0,104.0' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><circle cx='58' cy='44' r='2.8' fill='#1f4e8c'/><text x='66.0' y='150' font-size='13.5' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(A)</text><line x1='136' y1='116' x2='136' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c606-ax)'/><line x1='136' y1='116' x2='230' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c606-ax)'/><text x='123' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='232' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='172' y1='116' x2='172' y2='42' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='172' y1='113' x2='172' y2='119' stroke='#1a1a1a' stroke-width='1.3'/><text x='172' y='132' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>R</text><path d='M 136.0,116.0 L 138.0,115.8 L 140.0,115.1 L 142.0,113.9 L 144.0,112.3 L 146.0,110.3 L 148.0,107.8 L 150.0,104.8 L 152.0,101.4 L 154.0,97.5 L 156.0,93.2 L 158.0,88.4 L 160.0,83.1 L 162.0,77.4 L 164.0,71.2 L 166.0,64.6 L 168.0,57.5 L 170.0,50.0 L 172.0,42.0' fill='none' stroke='#147d7d' stroke-width='2.3'/><path d='M 172.0,42.0 L 174.2,50.2 L 176.3,57.0 L 178.5,62.9 L 180.7,67.9 L 182.8,72.3 L 185.0,76.1 L 187.2,79.4 L 189.3,82.3 L 191.5,84.9 L 193.7,87.2 L 195.8,89.2 L 198.0,91.1 L 200.2,92.7 L 202.3,94.2 L 204.5,95.6 L 206.7,96.8 L 208.8,97.9 L 211.0,99.0 L 213.2,99.9 L 215.3,100.8 L 217.5,101.6 L 219.7,102.3 L 221.8,103.0 L 224.0,103.6' fill='none' stroke='#147d7d' stroke-width='2.3'/><circle cx='172' cy='42' r='2.8' fill='#147d7d'/><text x='180.0' y='150' font-size='13.5' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(B)</text><line x1='250' y1='116' x2='250' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c606-ax)'/><line x1='250' y1='116' x2='344' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c606-ax)'/><text x='237' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='346' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='286' y1='116' x2='286' y2='42' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='286' y1='113' x2='286' y2='119' stroke='#1a1a1a' stroke-width='1.3'/><text x='286' y='132' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>R</text><line x1='250' y1='116' x2='286' y2='42' stroke='#c00000' stroke-width='2.3'/><path d='M 286.0,42.0 L 288.2,50.2 L 290.3,57.0 L 292.5,62.9 L 294.7,67.9 L 296.8,72.3 L 299.0,76.1 L 301.2,79.4 L 303.3,82.3 L 305.5,84.9 L 307.7,87.2 L 309.8,89.2 L 312.0,91.1 L 314.2,92.7 L 316.3,94.2 L 318.5,95.6 L 320.7,96.8 L 322.8,97.9 L 325.0,99.0 L 327.2,99.9 L 329.3,100.8 L 331.5,101.6 L 333.7,102.3 L 335.8,103.0 L 338.0,103.6' fill='none' stroke='#c00000' stroke-width='2.3'/><circle cx='286' cy='42' r='2.8' fill='#c00000'/><text x='294.0' y='150' font-size='13.5' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(C)</text></svg>",
  "options": [
    "Đồ thị (A).",
    "Đồ thị (B).",
    "Đồ thị (C).",
    "Tất cả các đáp án còn lại đều sai."
  ],
  "answer": 1,
  "explanation": {
    "core": "Chọn mặt Gauss hình cầu đồng tâm bán kính $r < R$. Điện tích bên trong mặt Gauss là $q_{\\text{in}} = \\int_0^r (a r')\\,4\\pi r'^2\\,dr' = \\pi a r^4$. Từ định lý Gauss $E\\cdot 4\\pi r^2 = \\dfrac{q_{\\text{in}}}{\\varepsilon_0} \\implies E_{\\text{in}}(r) = \\dfrac{a r^2}{4\\varepsilon_0} \\propto r^2$ (đường cong <strong>parabol lõm lên</strong> từ $0$). Bên ngoài ($r \\ge R$), $q_{\\text{in}} = Q = \\text{const} \\implies E_{\\text{out}} \\propto 1/r^2$. Vậy <strong>Đồ thị (B)</strong> đúng.",
    "shortcut": "Mẹo siêu tốc cho quả cầu $\\rho \\propto r^n$: tích phân $q_{\\text{in}} \\propto r^{n+3}$, chia cho $r^2$ được <strong>$E_{\\text{in}} \\propto r^{n+1}$</strong>! Với $\\rho \\propto r^1$ ($n=1$) $\\implies E_{\\text{in}} \\propto r^2$ (parabol lõm lên)!",
    "trapAnalysis": "Đồ thị (A) có $E_{\\text{in}} = \\text{const}$ ứng với $\\rho \\propto 1/r$ ($n = -1$). Đồ thị (C) có $E_{\\text{in}} \\propto r$ (đường thẳng qua gốc) là bẫy cực phổ biến — nó chỉ đúng khi mật độ khối <strong>đều</strong> $\\rho = \\text{const}$ ($n = 0$). Do (B) đã khớp chính xác nên D sai."
  }
},
{
  "id": "ch6-07",
  "chapter": 6,
  "topic": "Định lý Gauss & Điện trường mặt phẳng vô hạn vs dây vô hạn",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 26)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Chọn phát biểu <strong>đúng</strong>:",
  "svg": null,
  "options": [
    "Điện trường do sợi dây thẳng dài vô hạn tích điện đều gây ra tại một điểm cách dây đoạn $d$ là một hằng số không phụ thuộc vào $d$.",
    "Định lý Gauss cho điện trường tĩnh áp dụng cho cả mặt kín lẫn mặt hở bất kỳ.",
    "Định lý Gauss cho điện trường tĩnh về bản chất là định luật bảo toàn thế năng điện trường.",
    "Điện trường do mặt phẳng rộng vô hạn tích điện đều gây ra tại một điểm cách nó một đoạn $d$ có độ lớn là hằng số không phụ thuộc vào $d$."
  ],
  "answer": 3,
  "explanation": {
    "core": "Áp dụng định lý Gauss cho mặt phẳng rộng vô hạn tích điện đều mật độ mặt $\\sigma$ trong môi trường $\\varepsilon$, ta thu được $E = \\dfrac{|\\sigma|}{2\\varepsilon_0 \\varepsilon}$: cường độ điện trường vuông góc với mặt phẳng và <strong>hoàn toàn không phụ thuộc vào khoảng cách $d$</strong> tới mặt phẳng (là điện trường đều ở mỗi phía).",
    "shortcut": "Chỉ <strong>mặt phẳng vô hạn</strong> mới có $E$ độc lập khoảng cách $d$; dây dài vô hạn giảm theo $1/d$; điện tích điểm giảm theo $1/d^2$!",
    "trapAnalysis": "Phương án A sai vì dây thẳng dài vô hạn có $E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon d} \\propto 1/d$, phụ thuộc vào $d$. Phương án B sai vì định lý Gauss $\\oint_S \\vec{E}\\cdot d\\vec{S} = \\dfrac{\\sum q_{\\text{in}}}{\\varepsilon_0\\varepsilon}$ chỉ áp dụng cho <strong>mặt kín</strong>. Phương án C sai vì định lý Gauss phản ánh <strong>tính có nguồn</strong> của điện trường tĩnh và định luật tỉ lệ nghịch $1/r^2$, còn bảo toàn thế năng/công gắn với tính chất thế $\\oint \\vec{E}\\cdot d\\vec{l} = 0$."
  }
},
{
  "id": "ch6-08",
  "chapter": 6,
  "topic": "Liên hệ điện trường – điện thế (E = −∇V)",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 27)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Xét vùng điện trường tĩnh hướng theo chiều dương của trục $Ox$ và có độ lớn cho bởi $E = C x^3$, trong đó $C$ là hằng số dương. Chọn gốc điện thế tại $x = 0$, điện thế $V(x)$ được cho bởi biểu thức nào sau đây?",
  "svg": null,
  "options": [
    "$V = 3Cx^2$.",
    "$V = -\\dfrac{Cx^4}{4}$.",
    "$V = -3Cx^2$.",
    "$V = \\dfrac{Cx^4}{4}$."
  ],
  "answer": 1,
  "explanation": {
    "core": "Từ liên hệ vi phân $E_x = -\\dfrac{dV}{dx}$, suy ra $dV = -E_x\\,dx = -C x^3\\,dx$. Lấy tích phân từ gốc $x = 0$ (với $V(0) = 0$) đến $x$ thu được $V(x) = -\\int_0^x C x'^3\\,dx' = -\\dfrac{Cx^4}{4}$.",
    "shortcut": "Từ $E \\to V$ là <strong>tích phân CÓ DẤU TRỪ</strong> (tăng bậc $x^3 \\to x^4$); kiểm tra dấu 1 giây: $\\vec{E}$ hướng $+Ox$ nên khi $x$ tăng từ $0$, đi xuôi chiều $\\vec{E}$ thì <strong>$V$ phải giảm</strong> ($V < 0$)!",
    "trapAnalysis": "Phương án A và C mắc bẫy lấy <strong>đạo hàm</strong> thay vì nguyên hàm (nhầm chiều $V \\to E$ với $E \\to V$). Phương án D lấy đúng nguyên hàm nhưng <strong>quên dấu trừ</strong> trong $E_x = -dV/dx$, khiến $V$ tăng theo chiều $\\vec{E}$ (trái quy luật điện thế luôn giảm dọc theo đường sức)."
  }
},
{
  "id": "ch6-09",
  "chapter": 6,
  "topic": "Định lý Gauss — Quả cầu điện môi mật độ khối ρ tỉ lệ nghịch r",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 2 (Mã 2001, Câu 26)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Một quả cầu rắn cách điện bán kính $R$ mang điện tích dương được phân bố theo mật độ điện tích khối $\\rho$ đặt trong không khí. Biết rằng $\\rho$ không phụ thuộc vào góc và <strong>tỉ lệ nghịch</strong> với khoảng cách tính từ tâm quả cầu ($\\rho = a/r$, $a > 0$). Đồ thị nào bên dưới thể hiện đúng mối quan hệ giữa độ lớn cường độ điện trường $E$ và khoảng cách $r$ tính từ tâm quả cầu?",
  "svg": "<svg viewBox='0 0 360 158' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c609-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='22' y1='116' x2='22' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c609-ax)'/><line x1='22' y1='116' x2='116' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c609-ax)'/><text x='9' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='118' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='58' y1='116' x2='58' y2='44' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='58' y1='113' x2='58' y2='119' stroke='#1a1a1a' stroke-width='1.3'/><text x='58' y='132' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>R</text><line x1='22' y1='44' x2='58' y2='44' stroke='#147d7d' stroke-width='2.3'/><path d='M 58.0,44.0 L 60.2,51.9 L 62.3,58.6 L 64.5,64.3 L 66.7,69.2 L 68.8,73.5 L 71.0,77.1 L 73.2,80.4 L 75.3,83.2 L 77.5,85.7 L 79.7,87.9 L 81.8,89.9 L 84.0,91.7 L 86.2,93.3 L 88.3,94.8 L 90.5,96.1 L 92.7,97.3 L 94.8,98.4 L 97.0,99.4 L 99.2,100.3 L 101.3,101.2 L 103.5,102.0 L 105.7,102.7 L 107.8,103.3 L 110.0,104.0' fill='none' stroke='#147d7d' stroke-width='2.3'/><circle cx='58' cy='44' r='2.8' fill='#147d7d'/><text x='66.0' y='150' font-size='13.5' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(A)</text><line x1='136' y1='116' x2='136' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c609-ax)'/><line x1='136' y1='116' x2='230' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c609-ax)'/><text x='123' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='232' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='172' y1='116' x2='172' y2='42' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='172' y1='113' x2='172' y2='119' stroke='#1a1a1a' stroke-width='1.3'/><text x='172' y='132' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>R</text><path d='M 136.0,116.0 L 138.0,115.8 L 140.0,115.1 L 142.0,113.9 L 144.0,112.3 L 146.0,110.3 L 148.0,107.8 L 150.0,104.8 L 152.0,101.4 L 154.0,97.5 L 156.0,93.2 L 158.0,88.4 L 160.0,83.1 L 162.0,77.4 L 164.0,71.2 L 166.0,64.6 L 168.0,57.5 L 170.0,50.0 L 172.0,42.0' fill='none' stroke='#c00000' stroke-width='2.3'/><path d='M 172.0,42.0 L 174.2,50.2 L 176.3,57.0 L 178.5,62.9 L 180.7,67.9 L 182.8,72.3 L 185.0,76.1 L 187.2,79.4 L 189.3,82.3 L 191.5,84.9 L 193.7,87.2 L 195.8,89.2 L 198.0,91.1 L 200.2,92.7 L 202.3,94.2 L 204.5,95.6 L 206.7,96.8 L 208.8,97.9 L 211.0,99.0 L 213.2,99.9 L 215.3,100.8 L 217.5,101.6 L 219.7,102.3 L 221.8,103.0 L 224.0,103.6' fill='none' stroke='#c00000' stroke-width='2.3'/><circle cx='172' cy='42' r='2.8' fill='#c00000'/><text x='180.0' y='150' font-size='13.5' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(B)</text><line x1='250' y1='116' x2='250' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c609-ax)'/><line x1='250' y1='116' x2='344' y2='116' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c609-ax)'/><text x='237' y='24' font-size='13' font-style='italic' fill='#1a1a1a'>E</text><text x='346' y='121' font-size='13' font-style='italic' fill='#1a1a1a'>r</text><line x1='286' y1='116' x2='286' y2='42' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='286' y1='113' x2='286' y2='119' stroke='#1a1a1a' stroke-width='1.3'/><text x='286' y='132' font-size='13' font-style='italic' fill='#1a1a1a' text-anchor='middle'>R</text><line x1='250' y1='116' x2='286' y2='42' stroke='#1f4e8c' stroke-width='2.3'/><path d='M 286.0,42.0 L 288.2,50.2 L 290.3,57.0 L 292.5,62.9 L 294.7,67.9 L 296.8,72.3 L 299.0,76.1 L 301.2,79.4 L 303.3,82.3 L 305.5,84.9 L 307.7,87.2 L 309.8,89.2 L 312.0,91.1 L 314.2,92.7 L 316.3,94.2 L 318.5,95.6 L 320.7,96.8 L 322.8,97.9 L 325.0,99.0 L 327.2,99.9 L 329.3,100.8 L 331.5,101.6 L 333.7,102.3 L 335.8,103.0 L 338.0,103.6' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><circle cx='286' cy='42' r='2.8' fill='#1f4e8c'/><text x='294.0' y='150' font-size='13.5' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(C)</text></svg>",
  "options": [
    "Đồ thị (A).",
    "Đồ thị (B).",
    "Đồ thị (C).",
    "Tất cả các đáp án còn lại đều sai."
  ],
  "answer": 0,
  "explanation": {
    "core": "Với mặt Gauss cầu đồng tâm bán kính $0 < r < R$: điện tích chứa bên trong là $q_{\\text{in}} = \\int_0^r \\dfrac{a}{r'}\\,4\\pi r'^2\\,dr' = 2\\pi a r^2$. Áp dụng định lý Gauss: $E_{\\text{in}}(r) = \\dfrac{q_{\\text{in}}}{4\\pi\\varepsilon_0 r^2} = \\dfrac{a}{2\\varepsilon_0} = \\text{const}$ (<strong>không phụ thuộc $r$</strong> trong toàn bộ lòng quả cầu!). Bên ngoài ($r \\ge R$), $E_{\\text{out}} \\propto 1/r^2$. Vậy <strong>Đồ thị (A)</strong> chính xác.",
    "shortcut": "Dùng lại công thức bậc nhanh cho quả cầu $\\rho \\propto r^n \\implies E_{\\text{in}} \\propto r^{n+1}$: ở đây $\\rho \\propto r^{-1}$ ($n = -1$) $\\implies E_{\\text{in}} \\propto r^0 = \\text{const}$ (đoạn nằm ngang)! (Tương tự cho trụ dài $\\rho \\propto 1/r \\implies E_{\\text{in}} = \\text{const}$!)",
    "trapAnalysis": "Đồ thị (B) ứng với $\\rho \\propto r$ ($E_{\\text{in}} \\propto r^2$). Đồ thị (C) ứng với $\\rho = \\text{const}$ ($E_{\\text{in}} \\propto r$). Do (A) đã khớp hoàn toàn nên phương án D sai. Rất nhiều sinh viên tưởng $\\rho \\propto 1/r$ thì $E$ phải giảm theo $r$ ngay từ trong lòng quả cầu, nhưng vì thể tích vỏ cầu $4\\pi r^2 dr$ tăng bậc $2$ nên đã triệt tiêu đúng mẫu $r^2$ trong định lý Gauss!"
  }
},
{
  "id": "ch6-10",
  "chapter": 6,
  "topic": "Hai mặt phẳng vô hạn trái dấu & Chọn gốc điện thế tại bản dương",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 2 (Mã 2001, Câu 28)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Cho hai mặt phẳng rộng vô hạn, tích điện đều với mật độ điện tích mặt $+\\sigma$ và $-\\sigma$ ($\\sigma > 0$), đặt song song nhau trong không khí và cách nhau một khoảng $L$. Chọn <strong>gốc điện thế ($V = 0$) tại mặt phẳng $+\\sigma$</strong>. Điện thế tại điểm $M$ nằm cách đều hai mặt phẳng (cách mỗi mặt phẳng $L/2$) là:",
  "svg": null,
  "options": [
    "$V = \\dfrac{L\\sigma}{2\\varepsilon_0}$.",
    "$V = -\\dfrac{L\\sigma}{2\\varepsilon_0}$.",
    "$V = \\dfrac{L\\sigma}{\\varepsilon_0}$.",
    "$V = -\\dfrac{L\\sigma}{\\varepsilon_0}$."
  ],
  "answer": 1,
  "explanation": {
    "core": "Trong vùng giữa hai mặt phẳng song song tích điện trái dấu $+\\sigma$ và $-\\sigma$, hai điện trường thành phần cùng chiều (từ mặt $+\\sigma$ sang mặt $-\\sigma$) nên điện trường tổng hợp đều có độ lớn $E = \\dfrac{\\sigma}{2\\varepsilon_0} + \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{\\sigma}{\\varepsilon_0}$. Đi từ mặt $+\\sigma$ đến trung điểm $M$ là đi <strong>xuôi chiều $\\vec{E}$</strong> một đoạn $d = L/2$, nên hiệu điện thế $V(+\\sigma) - V_M = E\\cdot \\dfrac{L}{2} = \\dfrac{L\\sigma}{2\\varepsilon_0}$. Vì gốc thế $V(+\\sigma) = 0$ nên $V_M = -\\dfrac{L\\sigma}{2\\varepsilon_0}$.",
    "shortcut": "Chốt dấu 1 giây: bản $+\\sigma$ có điện thế <strong>cao nhất</strong> mà lại được gán bằng $0$, nên mọi điểm đi về phía bản $-\\sigma$ <strong>bắt buộc có điện thế âm ($V < 0$)</strong> — loại ngay A và C!",
    "trapAnalysis": "Phương án A quên dấu trừ (đúng về độ lớn nhưng sai chiều biến thiên điện thế vì chọn mốc tại bản dương chứ không phải bản âm). Phương án C và D sai hệ số $2$ do dùng cả khoảng cách $L$ thay vì $L/2$ (đó là hiệu điện thế giữa hai bản, không phải tại trung điểm)."
  }
},
{
  "id": "ch6-11",
  "chapter": 6,
  "topic": "Nguyên lý chồng chất điện trường & Ý nghĩa phép đo thực nghiệm",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 15)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Người thứ nhất bố trí một hệ hai điện tích điểm trái dấu $Q_1, Q_2$; theo lý thuyết, các vectơ cường độ điện trường thành phần $\\vec{E}_1, \\vec{E}_2$ và vectơ tổng hợp $\\vec{E}$ tại điểm $M$ được mô tả như hình vẽ. Sau khi người thứ nhất che kín hoàn toàn hệ điện tích nguồn, người thứ hai chỉ tiến hành đo điện trường tại duy nhất điểm $M$ bằng điện tích thử. Trong thực nghiệm này, người thứ hai đo được đại lượng nào?",
  "svg": "<svg viewBox='0 0 360 192' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c611-e1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#147d7d'/></marker><marker id='m-c611-e2' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker><marker id='m-c611-er' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#c00000'/></marker></defs><line x1='66' y1='148' x2='144' y2='96' stroke='#666666' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='144' y1='96' x2='242' y2='148' stroke='#666666' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='248' y1='27' x2='320' y2='65' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='216' y1='134' x2='320' y2='65' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='144' y1='96' x2='246' y2='28' stroke='#147d7d' stroke-width='2.1' marker-end='url(#m-c611-e1)'/><line x1='144' y1='96' x2='214' y2='133' stroke='#1f4e8c' stroke-width='2.1' marker-end='url(#m-c611-e2)'/><line x1='144' y1='96' x2='318' y2='65' stroke='#c00000' stroke-width='2.6' marker-end='url(#m-c611-er)'/><circle cx='144' cy='96' r='3.5' fill='#1a1a1a'/><text x='126' y='94' font-size='14' font-style='italic' font-weight='bold' fill='#1a1a1a'>M</text><circle cx='66' cy='148' r='11' fill='#fde8e8' stroke='#c00000' stroke-width='1.8'/><text x='66' y='153' font-size='15' font-weight='bold' fill='#c00000' text-anchor='middle'>+</text><text x='66' y='177' font-size='13.5' font-style='italic' fill='#c00000' text-anchor='middle'>Q<tspan dy='3' font-size='10' font-style='normal'>1</tspan></text><circle cx='242' cy='148' r='11' fill='#e6eef8' stroke='#1f4e8c' stroke-width='1.8'/><text x='242' y='153' font-size='16' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>−</text><text x='242' y='177' font-size='13.5' font-style='italic' fill='#1f4e8c' text-anchor='middle'>Q<tspan dy='3' font-size='10' font-style='normal'>2</tspan></text><text x='186' y='46' font-size='14' font-style='italic' font-weight='bold' fill='#147d7d'>E<tspan dy='3' font-size='10' font-style='normal'>1</tspan></text><line x1='186' y1='34' x2='196' y2='34' stroke='#147d7d' stroke-width='1.1'/><text x='171' y='137' font-size='14' font-style='italic' font-weight='bold' fill='#1f4e8c'>E<tspan dy='3' font-size='10' font-style='normal'>2</tspan></text><line x1='171' y1='125' x2='181' y2='125' stroke='#1f4e8c' stroke-width='1.1'/><text x='328' y='69' font-size='15' font-style='italic' font-weight='bold' fill='#c00000'>E</text><line x1='328' y1='56' x2='339' y2='56' stroke='#c00000' stroke-width='1.2'/></svg>",
  "options": [
    "Chỉ đo được phương, chiều và độ lớn của hai vectơ thành phần $\\vec{E}_1$ và $\\vec{E}_2$.",
    "Chỉ đo được phương, chiều nhưng không thể đo được độ lớn của vectơ $\\vec{E}$.",
    "Đo được đồng thời phương, chiều và độ lớn của cả ba vectơ $\\vec{E}, \\vec{E}_1, \\vec{E}_2$.",
    "Chỉ đo được phương, chiều và độ lớn của vectơ cường độ điện trường tổng hợp $\\vec{E}$."
  ],
  "answer": 3,
  "explanation": {
    "core": "Tại mỗi điểm $M$ trong không gian chỉ tồn tại <strong>một điện trường thực tế duy nhất</strong> được đặc trưng bởi vectơ tổng hợp $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$. Một điện tích thử $q_0$ đặt tại $M$ chỉ chịu duy nhất hợp lực $\\vec{F} = q_0\\vec{E}$, do đó phép đo trực tiếp tại $M$ (khi không biết cấu hình nguồn) chỉ có thể xác định phương, chiều và độ lớn của $\\vec{E} = \\vec{F}/q_0$.",
    "shortcut": "Chồng chất $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$ là công cụ giải tích khi biết nguồn; còn phép đo tại 1 điểm $M$ chỉ thấy <strong>duy nhất vectơ tổng hợp $\\vec{E}$</strong>!",
    "trapAnalysis": "Phương án A và C sai vì có vô số cặp vectơ $(\\vec{E}_1, \\vec{E}_2)$ khác nhau cộng lại cho cùng một vectơ tổng $\\vec{E}$, nên khi che nguồn thì không thể tách ngược lại $\\vec{E}_1, \\vec{E}_2$ từ phép đo tại 1 điểm. Phương án B sai vì đo lực $\\vec{F}$ trên điện tích thử $q_0$ đã biết cho phép xác định cả hướng lẫn độ lớn $E = F/|q_0|$."
  }
},
{
  "id": "ch6-12",
  "chapter": 6,
  "topic": "Bảo toàn cơ năng & Thế năng tương tác hai điện tích điểm",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 14)",
  "difficulty": "basic",
  "isTrap": false,
  "stem": "Hai điện tích điểm cùng dấu ban đầu được giữ đứng yên cách nhau một khoảng $d$, sau đó thả tự do để chúng đẩy nhau ra xa cho tới khi khoảng cách giữa chúng rất lớn ($r \\to \\infty$). Giả sử chỉ có tương tác tĩnh điện giữa hai điện tích và chọn mốc thế năng ở vô cùng, kết luận nào sau đây <strong>đúng</strong>?",
  "svg": null,
  "options": [
    "Tổng động năng của hai điện tích ở trạng thái cuối cùng bằng thế năng điện trường ban đầu của hệ.",
    "Tổng động năng của hai điện tích luôn không đổi trong suốt quá trình chuyển động.",
    "Thế năng tương tác của hệ hai điện tích tăng dần khi chúng đẩy nhau ra rất xa.",
    "Thế năng của hệ tăng dần tới một khoảng cách $d'$ nào đó rồi mới giảm dần về $0$ khi chúng ở rất xa nhau."
  ],
  "answer": 0,
  "explanation": {
    "core": "Lực tĩnh điện là <strong>lực thế</strong>, nên cơ năng của hệ cô lập hai điện tích được bảo toàn: $K_{\\text{đầu}} + W_{\\text{đầu}} = K_{\\text{cuối}} + W_{\\text{cuối}}$. Ban đầu hai hạt đứng yên ($K_{\\text{đầu}} = 0$) với thế năng dương $W_{\\text{đầu}} = \\dfrac{kq_1 q_2}{d} > 0$; khi ra rất xa ($r \\to \\infty$), thế năng $W_{\\text{cuối}} \\to 0$ nên $K_{\\text{cuối}} = W_{\\text{đầu}}$.",
    "shortcut": "Hai điện tích <strong>cùng dấu</strong> đẩy nhau: $r$ tăng $\\implies W = \\frac{kq_1 q_2}{r} > 0$ <strong>giảm đơn điệu</strong> về $0$, toàn bộ thế năng chuyển hóa thành tổng động năng $K_{\\text{cuối}} = W_{\\text{đầu}}$!",
    "trapAnalysis": "Phương án B sai vì hai điện tích chuyển động nhanh dần ra xa nhau nên tổng động năng tăng dần từ $0$ đến $W_{\\text{đầu}}$. Phương án C và D sai vì $q_1 q_2 > 0$ nên $W(r) = kq_1 q_2 / r$ luôn giảm đơn điệu khi $r$ tăng (chỉ hai điện tích <strong>trái dấu</strong> có $W < 0$ mới tăng thế năng khi ra xa nhau)."
  }
},
{
  "id": "ch6-13",
  "chapter": 6,
  "topic": "Tính chất đường sức điện trường & Tính chất thế",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K21 (Mã 2201, Câu 4)",
  "difficulty": "basic",
  "isTrap": true,
  "stem": "Chọn phát biểu <strong>đúng</strong> về đường sức điện trường tĩnh và tính chất của trường tĩnh điện:",
  "svg": null,
  "options": [
    "Phổ các đường sức của điện trường đều là những đường tròn đồng tâm có tâm tại nơi đặt điện tích.",
    "Đường sức điện trường tĩnh là những đường cong hở, xuất phát từ điện tích dương (hoặc vô cùng) và tận cùng ở điện tích âm (hoặc vô cùng).",
    "Các đường sức điện trường có thể cắt nhau tại một điểm nếu vùng đó có nhiều điện tích điểm gây ra điện trường.",
    "Lực tĩnh điện luôn sinh công $A \\ne 0$ khi dịch chuyển một hạt mang điện dọc theo một đường cong kín."
  ],
  "answer": 1,
  "explanation": {
    "core": "Vì trường tĩnh điện là <strong>trường có nguồn</strong> (điện tích) và <strong>không xoáy</strong> ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$), đường sức điện trường tĩnh không bao giờ khép kín mà luôn là các <strong>đường cong hở</strong>, đi ra từ điện tích dương (hoặc từ vô cùng) và đi vào điện tích âm (hoặc ra vô cùng), đồng thời mật độ đường sức tỉ lệ thuận với độ lớn $E$.",
    "shortcut": "So sánh nhanh Ch. 6 vs Ch. 8: <strong>Đường sức điện tĩnh = đường cong HỞ</strong> (ra $+$, vào $-$); <strong>Đường sức từ = đường cong KÍN</strong>!",
    "trapAnalysis": "Phương án A sai vì phổ đường sức của điện trường đều là các đường <strong>thẳng song song cách đều nhau</strong> (đường tròn đồng tâm là đường sức từ của dây thẳng có dòng điện!). Phương án C sai vì tại mỗi điểm trong điện trường chỉ có duy nhất một vectơ $\\vec{E}$ tổng hợp nên các đường sức <strong>không bao giờ cắt nhau</strong>. Phương án D sai vì lực tĩnh điện là lực thế nên công trên mọi đường cong kín luôn bằng $0$."
  }
},
{
  "id": "ch6-14",
  "chapter": 6,
  "topic": "Chồng chất hai tấm phẳng song song cùng dấu (Bẫy thiếu σ₁ = σ₂)",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 23)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Cho hai tấm phẳng cách điện rất rộng, nhiễm điện đều <strong>cùng dấu</strong>, đặt song song và rất gần nhau trong không khí. Chọn phát biểu <strong>đúng</strong> về cường độ điện trường tại vùng giữa hai tấm phẳng:",
  "svg": null,
  "options": [
    "Cường độ điện trường giữa hai tấm phẳng chắc chắn bằng $0$.",
    "Cường độ điện trường giữa hai tấm phẳng chắc chắn khác $0$.",
    "Không đủ dữ kiện để kết luận cường độ điện trường giữa hai tấm phẳng bằng $0$ hay khác $0$.",
    "Cường độ điện trường giữa hai tấm phẳng bằng $0$ chỉ cần hai tấm phẳng có cùng diện tích."
  ],
  "answer": 2,
  "explanation": {
    "core": "Trong vùng giữa hai tấm phẳng song song rộng vô hạn tích điện cùng dấu với mật độ mặt $\\sigma_1, \\sigma_2$, hai vectơ điện trường thành phần ngược chiều nhau nên độ lớn điện trường tổng hợp là $E_{\\text{giữa}} = \\dfrac{|\\sigma_1 - \\sigma_2|}{2\\varepsilon_0}$. Đề bài chỉ nói hai tấm \"nhiễm điện cùng dấu\" mà <strong>không cho biết mật độ điện tích mặt $\\sigma_1$ có bằng $\\sigma_2$ hay không</strong>, nên $E_{\\text{giữa}}$ có thể bằng $0$ (nếu $\\sigma_1 = \\sigma_2$) hoặc khác $0$ (nếu $\\sigma_1 \\ne \\sigma_2$).",
    "shortcut": "Bẫy đọc lướt cực hiểm của đề K22: Hai bản cùng dấu chỉ triệt tiêu ở giữa khi <strong>cùng mật độ $|\\sigma_1| = |\\sigma_2|$</strong> — thiếu dữ kiện độ lớn thì khoanh <strong>không đủ dữ kiện</strong>!",
    "trapAnalysis": "Phương án A là bẫy số 1 vì sinh viên mặc định ngầm $\\sigma_1 = \\sigma_2$. Phương án B cũng sai vì vẫn có trường hợp $\\sigma_1 = \\sigma_2$ làm $E = 0$. Phương án D sai vì $E$ phụ thuộc mật độ $\\sigma = Q/S$, cùng diện tích $S$ mà khác điện tích $Q$ thì $\\sigma_1 \\ne \\sigma_2$ nên $E$ vẫn khác $0$."
  }
},
{
  "id": "ch6-15",
  "chapter": 6,
  "topic": "Dây thẳng dài vô hạn — Bẫy Vectơ E vs Độ lớn E",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K20 Ca 1 (Mã 1132, Câu 13)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Một sợi dây thẳng dài vô hạn nhiễm điện đều với mật độ điện dài $\\lambda > 0$ đặt trong không khí. Kết luận nào sau đây là <strong>sai</strong>?",
  "svg": null,
  "options": [
    "Điện thế tại mọi điểm cách đều trục sợi dây có giá trị bằng nhau.",
    "Vectơ cường độ điện trường tại mọi điểm cách sợi dây một đoạn như nhau là bằng nhau.",
    "Độ lớn cường độ điện trường tại mọi điểm cách sợi dây một đoạn như nhau là bằng nhau.",
    "Sợi dây dài vô hạn có tổng điện tích là vô hạn."
  ],
  "answer": 1,
  "explanation": {
    "core": "Xung quanh sợi dây thẳng dài vô hạn mang điện đều, tại các điểm cách dây cùng khoảng $r$, <strong>độ lớn</strong> $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$ là bằng nhau, nhưng <strong>vectơ</strong> $\\vec{E}$ hướng tỏa tròn vuông góc ra khỏi trục dây theo mọi phương bán kính khác nhau. Hai vectơ khác hướng thì <strong>không bằng nhau</strong>, do đó phát biểu B là <strong>sai</strong>.",
    "shortcut": "Phân biệt chữ <strong>\"Vectơ $\\vec{E}$\"</strong> (cần cùng độ lớn VÀ cùng hướng) vs <strong>\"Độ lớn $E$\"</strong> — quanh dây tròn/quả cầu, độ lớn bằng nhau nhưng vectơ $\\vec{E}$ khác nhau!",
    "trapAnalysis": "Phương án A đúng vì mặt trụ đồng trục bán kính $r$ vuông góc với mọi đường sức $\\vec{E}$ nên là một mặt đẳng thế. Phương án C đúng vì $E = \\lambda / (2\\pi\\varepsilon_0 r)$ chỉ phụ thuộc khoảng cách $r$. Phương án D đúng vì mật độ $\\lambda = \\text{const} > 0$ phân bố trên chiều dài $L \\to \\infty$ cho tổng điện tích $Q = \\lambda L \\to \\infty$."
  }
},
{
  "id": "ch6-16",
  "chapter": 6,
  "topic": "Xác định vectơ E từ hàm điện thế V(x,y,z) qua E = −∇V",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K20 Ca 1 (Mã 1132, Câu 32)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Xét một vùng điện trường tĩnh có biểu thức điện thế trong hệ tọa độ Descartes (đơn vị SI) là $V(x,y,z) = 3x^2 + 6y^2 - 3z^2$. Khi đó vectơ cường độ điện trường $\\vec{E}$ được cho bởi biểu thức nào sau đây?",
  "svg": null,
  "options": [
    "$\\vec{E} = x^3\\vec{i} + 2y^3\\vec{j} - z^3\\vec{k}$.",
    "$\\vec{E} = -x^3\\vec{i} - 2y^3\\vec{j} + z^3\\vec{k}$.",
    "$\\vec{E} = 6x\\vec{i} + 12y\\vec{j} - 6z\\vec{k}$.",
    "$\\vec{E} = -6x\\vec{i} - 12y\\vec{j} + 6z\\vec{k}$."
  ],
  "answer": 3,
  "explanation": {
    "core": "Áp dụng liên hệ gradient $\\vec{E} = -\\nabla V = -\\left(\\dfrac{\\partial V}{\\partial x}\\vec{i} + \\dfrac{\\partial V}{\\partial y}\\vec{j} + \\dfrac{\\partial V}{\\partial z}\\vec{k}\\right)$, ta tính từng thành phần: $E_x = -\\dfrac{\\partial V}{\\partial x} = -6x$, $E_y = -\\dfrac{\\partial V}{\\partial y} = -12y$, và $E_z = -\\dfrac{\\partial V}{\\partial z} = -(-6z) = +6z$. Suy ra $\\vec{E} = -6x\\vec{i} - 12y\\vec{j} + 6z\\vec{k}$.",
    "shortcut": "Mẹo chống mất điểm oan ở $\\vec{E} = -\\nabla V$: lấy đạo hàm riêng từng biến rồi <strong>đổi dấu 100% các số hạng</strong> ($+, +, -$ đổi thành $-, -, +$)! ",
    "trapAnalysis": "Phương án A và B lấy nhầm <strong>nguyên hàm</strong> (tăng bậc lên mũ 3) thay vì đạo hàm riêng. Phương án C là bẫy kinh điển nhất: lấy đúng đạo hàm riêng nhưng <strong>quên dấu trừ</strong> trước $\\nabla V$, khiến cả ba thành phần đều ngược dấu."
  }
},
{
  "id": "ch6-17",
  "chapter": 6,
  "topic": "Chồng chất điện trường của hai tấm phẳng cách điện +σ và −3σ",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K20 Ca 2 (Mã 2485, Câu 27)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Cho hai tấm cách điện phẳng rất rộng đặt song song trong không khí, có mật độ điện tích mặt lần lượt là $+\\sigma$ ($\\sigma > 0$) và $\\sigma' = -3\\sigma$. Khoảng cách giữa hai tấm rất nhỏ so với kích thước của chúng (xem hình vẽ). Độ lớn cường độ điện trường tại điểm $A$ (nằm giữa hai tấm) và điểm $B$ (nằm ngoài phía bên phải) lần lượt là:",
  "svg": "<svg viewBox='0 0 360 175' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><rect x='108' y='30' width='8' height='114' fill='#fde8e8' stroke='#c00000' stroke-width='1.6'/><text x='112' y='21' font-size='14' font-weight='bold' fill='#c00000' text-anchor='middle'>+σ</text><text x='112' y='50' font-size='11' font-weight='bold' fill='#c00000' text-anchor='middle'>+</text><text x='112' y='74' font-size='11' font-weight='bold' fill='#c00000' text-anchor='middle'>+</text><text x='112' y='98' font-size='11' font-weight='bold' fill='#c00000' text-anchor='middle'>+</text><text x='112' y='122' font-size='11' font-weight='bold' fill='#c00000' text-anchor='middle'>+</text><text x='112' y='140' font-size='11' font-weight='bold' fill='#c00000' text-anchor='middle'>+</text><rect x='220' y='30' width='8' height='114' fill='#e6eef8' stroke='#1f4e8c' stroke-width='1.6'/><text x='224' y='21' font-size='14' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>σ' = −3σ</text><text x='224' y='50' font-size='12' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>−</text><text x='224' y='74' font-size='12' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>−</text><text x='224' y='98' font-size='12' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>−</text><text x='224' y='122' font-size='12' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>−</text><text x='224' y='140' font-size='12' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>−</text><circle cx='168' cy='90' r='3.6' fill='#147d7d'/><text x='168' y='111' font-size='14' font-weight='bold' font-style='italic' fill='#147d7d' text-anchor='middle'>A</text><circle cx='292' cy='90' r='3.6' fill='#147d7d'/><text x='292' y='111' font-size='14' font-weight='bold' font-style='italic' fill='#147d7d' text-anchor='middle'>B</text><text x='180' y='166' font-size='11.5' fill='#666666' text-anchor='middle'>Hai tấm cách điện phẳng rất rộng, song song (σ &gt; 0)</text></svg>",
  "options": [
    "$\\dfrac{4\\sigma}{\\varepsilon_0}$ và $\\dfrac{2\\sigma}{\\varepsilon_0}$.",
    "$\\dfrac{2\\sigma}{\\varepsilon_0}$ và $\\dfrac{\\sigma}{\\varepsilon_0}$.",
    "$\\dfrac{\\sigma}{\\varepsilon_0}$ và $\\dfrac{2\\sigma}{\\varepsilon_0}$.",
    "$\\dfrac{2\\sigma}{\\varepsilon_0}$ và $\\dfrac{2\\sigma}{\\varepsilon_0}$."
  ],
  "answer": 1,
  "explanation": {
    "core": "Mỗi tấm phẳng rộng vô hạn tạo ra điện trường đều $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$ (hướng ra xa tấm $+\\sigma$) và $E_2 = \\dfrac{3\\sigma}{2\\varepsilon_0}$ (hướng về phía tấm $-3\\sigma$). Tại điểm $A$ nằm giữa hai tấm, $\\vec{E}_1$ và $\\vec{E}_2$ <strong>cùng hướng sang phải</strong> nên $E_A = E_1 + E_2 = \\dfrac{\\sigma + 3\\sigma}{2\\varepsilon_0} = \\dfrac{2\\sigma}{\\varepsilon_0}$. Tại điểm $B$ ở bên phải tấm $-3\\sigma$, $\\vec{E}_1$ hướng sang phải còn $\\vec{E}_2$ hướng sang trái (<strong>ngược chiều</strong>) nên $E_B = |E_2 - E_1| = \\dfrac{3\\sigma - \\sigma}{2\\varepsilon_0} = \\dfrac{\\sigma}{\\varepsilon_0}$.",
    "shortcut": "Mỗi bản phẳng cách điện đóng góp $\\dfrac{|\\sigma_i|}{2\\varepsilon_0}$ (nhớ có <strong>số 2 dưới mẫu</strong>!): giữa hai bản trái dấu thì <strong>cộng</strong>, ngoài hai bản trái dấu thì <strong>trừ</strong>!",
    "trapAnalysis": "Phương án A quên chia $2$ trong công thức điện trường của một mặt phẳng vô hạn ($\\frac{\\sigma}{2\\varepsilon_0}$ bị nhầm thành $\\frac{\\sigma}{\\varepsilon_0}$ của sát mặt vật dẫn!). Phương án C bị đảo ngược giá trị giữa $A$ và $B$. Phương án D sai vì ở ngoài hai bản, hai vectơ điện trường ngược chiều nên không thể có cùng độ lớn $2\\sigma/\\varepsilon_0$."
  }
},
{
  "id": "ch6-18",
  "chapter": 6,
  "topic": "Lực tĩnh điện F = qE & Bẫy hạt Neutron không mang điện",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K20 Ca 3 (Mã 3743, Câu 38)",
  "difficulty": "basic",
  "isTrap": true,
  "stem": "Đặt một hạt <strong>neutron</strong> vào trong một điện trường đều có cường độ $\\vec{E}$ hướng theo chiều âm của trục $Ox$. Lực tĩnh điện do điện trường này tác dụng lên hạt neutron có đặc điểm nào sau đây?",
  "svg": null,
  "options": [
    "Bằng $0$.",
    "Có độ lớn $eE$ và hướng theo chiều âm của trục $Ox$.",
    "Có độ lớn $eE$ và hướng theo chiều dương của trục $Ox$.",
    "Có độ lớn $eE$ và hướng vuông góc với trục $Ox$."
  ],
  "answer": 0,
  "explanation": {
    "core": "Lực tĩnh điện tác dụng lên hạt mang điện là $\\vec{F} = q\\vec{E}$. Hạt <strong>neutron</strong> là hạt trung hòa về điện ($q = 0$), do đó lực tĩnh điện tác dụng lên neutron luôn <strong>bằng $0$</strong> bất chấp độ lớn và hướng của điện trường $\\vec{E}$.",
    "shortcut": "Đọc kỹ tên hạt trước khi xét dấu: <strong>Proton</strong> ($q = +e$: $\\vec{F} \\uparrow\\uparrow \\vec{E}$), <strong>Electron</strong> ($q = -e$: $\\vec{F} \\uparrow\\downarrow \\vec{E}$), <strong>Neutron</strong> ($q = 0$: <strong>$\\vec{F} = \\vec{0}$</strong>)!",
    "trapAnalysis": "Phương án B là bẫy dành cho người đọc nhầm neutron thành <strong>proton</strong> ($q = +e$, lực cùng chiều $\\vec{E}$). Phương án C là bẫy đọc nhầm neutron thành <strong>electron</strong> ($q = -e$, lực ngược chiều $\\vec{E}$). Phương án D nhầm sang lực từ Lorentz vuông góc với $\\vec{B}$."
  }
},
{
  "id": "ch6-19",
  "chapter": 6,
  "topic": "Điều kiện cân bằng của điện tích điểm thứ ba (hai nguồn trái dấu)",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K19 Ca 2 (Mã 2227, Câu 8)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Hai điện tích điểm <strong>trái dấu</strong> có độ lớn khác nhau ($|q_1| \\ne |q_2|$) được đặt cố định tại hai điểm $A, B$ trong không gian. Để một điện tích điểm thứ ba $q_3$ đặt vào đó chịu hợp lực tĩnh điện bằng $0$, thì $q_3$ phải được đặt ở đâu?",
  "svg": null,
  "options": [
    "Trên đoạn thẳng nối $A, B$ và nằm giữa hai điện tích.",
    "Tại trung điểm của đoạn thẳng $AB$.",
    "Trên đường thẳng nối $A, B$, nằm <strong>ngoài</strong> đoạn $AB$ và gần phía điện tích có độ lớn nhỏ hơn.",
    "Tại điểm bất kỳ nằm trên mặt đẳng thế $V = 0$ của hệ hai điện tích đó."
  ],
  "answer": 2,
  "explanation": {
    "core": "Để $\\vec{F}_3 = \\vec{F}_{13} + \\vec{F}_{23} = \\vec{0}$, hai lực thành phần phải cùng phương ngược chiều và cùng độ lớn. Vì $q_1, q_2$ <strong>trái dấu</strong>, tại mọi điểm nằm giữa $A, B$ hai điện trường thành phần cùng chiều nên không thể triệt tiêu; chúng chỉ ngược chiều tại các điểm nằm <strong>ngoài đoạn $AB$</strong> trên đường thẳng nối $A, B$. Để cân bằng độ lớn $\\dfrac{|q_1|}{r_1^2} = \\dfrac{|q_2|}{r_2^2}$, điểm đặt phải gần điện tích có độ lớn <strong>nhỏ hơn</strong>.",
    "shortcut": "Thần chú 3 giây: <strong>\"Cùng dấu đặt TRONG, trái dấu đặt NGOÀI — luôn nằm GẦN điện tích có độ lớn NHỎ HƠN\"</strong> (với $r_1/r_2 = \\sqrt{|q_1|/|q_2|}$).",
    "trapAnalysis": "Phương án A chỉ đúng khi $q_1, q_2$ <strong>cùng dấu</strong>. Phương án B sai vì hai điện tích vừa trái dấu vừa khác độ lớn (ngay cả khi trái dấu bằng độ lớn cũng không cân bằng tại trung điểm!). Phương án D là bẫy cực tinh vi: trên mặt đẳng thế $V = 0$ thì điện thế bằng $0$, nhưng cường độ điện trường $\\vec{E} = -\\nabla V \\ne \\vec{0}$!"
  }
},
{
  "id": "ch6-20",
  "chapter": 6,
  "topic": "Chuyển động của ion dương thả tự do — Đường sức cong vs Điện thế",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 K21 (Mã 2201, Câu 3)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Thả một <strong>ion dương</strong> cho chuyển động không vận tốc đầu trong một điện trường tĩnh không đều do hai điện tích điểm gây ra (bỏ qua trọng lực). Chọn kết luận <strong>đúng nhất</strong> về chuyển động của ion đó ngay sau khi thả:",
  "svg": null,
  "options": [
    "Ion chuyển động dọc theo một đường nằm trên mặt đẳng thế.",
    "Ion chuyển động từ nơi có điện thế cao đến nơi có điện thế thấp.",
    "Ion luôn chuyển động dọc theo đúng một đường sức điện trường.",
    "Ion chuyển động từ nơi có điện thế thấp đến nơi có điện thế cao."
  ],
  "answer": 1,
  "explanation": {
    "core": "Bắt đầu từ trạng thái nghỉ ($K_1 = 0$), dưới tác dụng của lực tĩnh điện $\\vec{F} = q\\vec{E}$ ($q > 0$), ion thu động năng $K_2 > 0$. Theo định lý động năng $A_{\\text{điện}} = q(V_1 - V_2) = K_2 - K_1 > 0$, vì $q > 0$ nên chắc chắn $V_2 < V_1$: ion dương luôn dịch chuyển từ nơi có <strong>điện thế cao đến nơi có điện thế thấp</strong>.",
    "shortcut": "Bẫy kinh điển giữa B và C: <strong>Quỹ đạo hạt KHÔNG trùng đường sức cong!</strong> Hạt chỉ chạy dọc theo đường sức khi đường sức là <strong>đường thẳng</strong> (như điện trường đều hoặc xuyên tâm 1 điện tích điểm)!",
    "trapAnalysis": "Phương án C là bẫy siêu kinh điển: điện trường của hai điện tích điểm có đường sức là các <strong>đường cong</strong>; lực $\\vec{F} = q\\vec{E}$ luôn tiếp tuyến với đường sức nên tạo gia tốc hướng theo tiếp tuyến, nhưng do quán tính hạt sẽ lệch ra khỏi đường sức cong ngay sau khoảnh khắc đầu tiên! Phương án A sai vì lực điện vuông góc với mặt đẳng thế. Phương án D chỉ đúng cho <strong>hạt mang điện âm</strong> (như electron) thả từ trạng thái nghỉ."
  }
},
{
  "id": "ch6-21",
  "chapter": 6,
  "topic": "Chiều vectơ momen lực lên lưỡng cực điện (M = pₑ × E)",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "real_exam",
  "sourceLabel": "Đề thi CK PH1003 HK1 2018–2019 Ca 1 (Mã 1812, Câu 17)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Trong hệ tọa độ Descartes $Oxyz$ thuận, một lưỡng cực điện có vectơ momen lưỡng cực $\\vec{p}_e$ hướng theo <strong>chiều dương trục $Ox$</strong>, đặt trong một điện trường đều $\\vec{E}$ hướng theo <strong>chiều dương trục $Oz$</strong>. Vectơ momen lực $\\vec{M}$ do điện trường tác dụng lên lưỡng cực có chiều nào sau đây?",
  "svg": null,
  "options": [
    "Hướng theo chiều âm trục $Oy$.",
    "Không có chiều vì momen lực là đại lượng vô hướng, không phải vectơ.",
    "Hướng theo chiều dương trục $Oy$.",
    "Hướng theo chiều dương trục $Ox$."
  ],
  "answer": 0,
  "explanation": {
    "core": "Momen ngẫu lực do điện trường đều tác dụng lên lưỡng cực điện là $\\vec{M} = \\vec{p}_e \\times \\vec{E}$. Với $\\vec{p}_e = p_e\\vec{i}$ và $\\vec{E} = E\\vec{k}$, áp dụng quy tắc tích có hướng trong hệ tọa độ thuận ($\\vec{i} \\times \\vec{j} = \\vec{k}$, $\\vec{i} \\times \\vec{k} = -\\vec{j}$), ta được $\\vec{M} = p_e E(\\vec{i} \\times \\vec{k}) = -p_e E\\vec{j}$, tức là hướng theo <strong>chiều âm trục $Oy$</strong>.",
    "shortcut": "Thứ tự sống còn: <strong>$\\vec{M} = \\vec{p}_e \\times \\vec{E}$</strong> (KHÔNG phải $\\vec{E} \\times \\vec{p}_e$!). Vòng tròn thuận $x \\to y \\to z \\to x$: đi ngược vòng $x \\to z$ sinh dấu <strong>trừ ($-Oy$)</strong>!",
    "trapAnalysis": "Phương án B sai vì momen lực $\\vec{M}$ là một đại lượng vectơ (trục quay). Phương án C mắc lỗi đảo ngược thứ tự tích có hướng thành $\\vec{E} \\times \\vec{p}_e = \\vec{k} \\times \\vec{i} = +\\vec{j}$. Phương án D sai vì tích có hướng luôn vuông góc với cả $\\vec{p}_e$ lẫn $\\vec{E}$."
  }
},
{
  "id": "ch6-22",
  "chapter": 6,
  "topic": "Định lý Gauss — Điện thông độc lập kích thước & hình dạng mặt kín",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "sbt",
  "sourceLabel": "SBT PH1003 – Chương 6 (Câu 5 & Câu 181)",
  "difficulty": "basic",
  "isTrap": true,
  "stem": "Hai mặt cầu kín đồng tâm bán kính $R$ và $2R$ lần lượt bao ngoài cùng một điện tích điểm cô lập $q$ đặt tại tâm trong chân không. Tỉ số giữa điện thông gửi qua mặt cầu bán kính $2R$ và điện thông gửi qua mặt cầu bán kính $R$ bằng bao nhiêu?",
  "svg": null,
  "options": [
    "$4$.",
    "$2$.",
    "$1/4$.",
    "$1$."
  ],
  "answer": 3,
  "explanation": {
    "core": "Theo định lý Ostrogradsky–Gauss, điện thông gửi qua một mặt kín bất kỳ là $\\Phi_E = \\oint_S \\vec{E}\\cdot d\\vec{S} = \\dfrac{\\sum q_{\\text{trong}}}{\\varepsilon_0\\varepsilon}$, <strong>chỉ phụ thuộc vào tổng điện tích bên trong mặt kín</strong>, hoàn toàn không phụ thuộc vào bán kính, diện tích hay hình dạng mặt kín. Cả hai mặt cầu đều bao cùng một điện tích $q$ nên $\\Phi_{2R} = \\Phi_R = \\dfrac{q}{\\varepsilon_0}$, suy ra tỉ số bằng <strong>$1$</strong>.",
    "shortcut": "Bán kính tăng $2$ lần $\\implies$ diện tích $S = 4\\pi r^2$ tăng $4$ lần nhưng $E \\propto 1/r^2$ giảm $4$ lần $\\implies$ tích $\\Phi_E = E\\cdot S$ <strong>bất biến (tỉ số $= 1$)</strong>!",
    "trapAnalysis": "Phương án A ($4$) và B ($2$) bị đánh lừa bởi diện tích mặt cầu lớn hơn gấp $4$ lần (hoặc bán kính gấp $2$ lần) mà quên rằng điện trường trên mặt cầu lớn đã suy giảm tương ứng $4$ lần. Phương án C ($1/4$) chỉ so sánh cường độ điện trường $E$ chứ không phải điện thông $\\Phi_E$."
  }
},
{
  "id": "ch6-23",
  "chapter": 6,
  "topic": "Tính chất Mặt đẳng thế & Công của lực tĩnh điện",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "sbt",
  "sourceLabel": "SBT PH1003 – Chương 6 (Câu 49)",
  "difficulty": "basic",
  "isTrap": false,
  "stem": "Chọn phát biểu <strong>sai</strong> khi nói về mặt đẳng thế trong điện trường tĩnh:",
  "svg": null,
  "options": [
    "Mặt đẳng thế là quỹ tích tất cả các điểm trong điện trường có cùng giá trị điện thế.",
    "Các mặt đẳng thế của điện trường đều là những mặt phẳng song song và vuông góc với các đường sức điện.",
    "Các mặt đẳng thế ứng với những giá trị điện thế khác nhau có thể cắt nhau tại một số điểm.",
    "Công của lực tĩnh điện khi dịch chuyển một điện tích điểm $q$ dọc theo một đường bất kỳ nằm trên cùng một mặt đẳng thế bằng $0$."
  ],
  "answer": 2,
  "explanation": {
    "core": "Tại mỗi điểm trong điện trường tĩnh, điện thế $V$ là một hàm đơn trị (chỉ có <strong>một giá trị duy nhất</strong>). Nếu hai mặt đẳng thế có điện thế khác nhau $V_1 \\ne V_2$ cắt nhau, thì giao điểm của chúng sẽ đồng thời có hai giá trị điện thế khác nhau — điều này vô lý! Do đó các mặt đẳng thế khác mức thế <strong>không bao giờ cắt nhau</strong>.",
    "shortcut": "Hai thứ <strong>TUYỆT ĐỐI KHÔNG CẮT NHAU</strong> trong điện trường tĩnh: (1) Các đường sức điện; (2) Các mặt đẳng thế khác giá trị $V$!",
    "trapAnalysis": "Phương án A là định nghĩa chuẩn của mặt đẳng thế ($V(x,y,z) = \\text{const}$). Phương án B đúng vì đường sức điện trường đều là các đường thẳng song song, nên mặt vuông góc với chúng là họ mặt phẳng song song. Phương án D đúng vì $A_{MN} = q(V_M - V_N) = 0$ khi $V_M = V_N$."
  }
},
{
  "id": "ch6-24",
  "chapter": 6,
  "topic": "Điều kiện đối xứng khi áp dụng Định lý Gauss cho khối lập phương",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "sbt",
  "sourceLabel": "SBT PH1003 – Chương 6 (Câu 69 & Câu 70)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Một điện tích điểm $q$ được đặt <strong>bên trong</strong> một khối lập phương cạnh $a$ trong chân không, nhưng <strong>lệch khỏi tâm</strong> khối lập phương. Kết luận nào sau đây <strong>đúng</strong> về điện thông gửi qua khối lập phương?",
  "svg": null,
  "options": [
    "Tổng điện thông gửi qua toàn bộ 6 mặt của khối lập phương thay đổi tùy theo vị trí đặt $q$ bên trong khối.",
    "Điện thông gửi qua mỗi mặt đơn lẻ của khối lập phương vẫn bằng nhau và bằng $\\dfrac{q}{6\\varepsilon_0}$.",
    "Tổng điện thông gửi qua cả khối lập phương bằng $0$ do hệ mất tính đối xứng cầu.",
    "Tổng điện thông gửi qua cả 6 mặt vẫn bằng $\\dfrac{q}{\\varepsilon_0}$, nhưng không thể suy trực tiếp điện thông qua từng mặt đơn lẻ bằng $\\dfrac{q}{6\\varepsilon_0}$ do mất tính đối xứng."
  ],
  "answer": 3,
  "explanation": {
    "core": "Theo định lý Gauss, <strong>tổng điện thông</strong> gửi qua toàn bộ mặt kín (6 mặt khối lập phương) luôn bằng $\\Phi_{\\text{tổng}} = \\dfrac{q}{\\varepsilon_0}$ bất kể $q$ nằm ở vị trí nào miễn là ở bên trong khối. Tuy nhiên, phép chia đều $\\Phi_{\\text{1 mặt}} = \\dfrac{q}{6\\varepsilon_0}$ chỉ hợp lệ khi $q$ nằm <strong>đúng tại tâm</strong> (do đối xứng 6 mặt hoàn toàn như nhau); khi $q$ đặt lệch tâm, mặt gần $q$ nhận thông lượng lớn hơn mặt xa $q$ nên không thể dùng trực tiếp định lý Gauss để tính thông lượng qua 1 mặt riêng lẻ.",
    "shortcut": "Lệch tâm trong mặt kín: <strong>Tổng $\\Phi_E = q/\\varepsilon_0$ KHÔNG ĐỔI</strong>, nhưng <strong>không còn chia đều cho từng mặt</strong> được nữa!",
    "trapAnalysis": "Phương án A sai vì tổng điện thông qua mặt kín bất biến theo vị trí điện tích bên trong. Phương án B nhầm với trường hợp đối xứng $q$ nằm ngay tâm khối lập phương. Phương án C sai vì định lý Gauss đúng cho mọi mặt kín dù có đối xứng hay không."
  }
},
{
  "id": "ch6-25",
  "chapter": 6,
  "topic": "Công lực điện & Biến thiên thế năng của electron trong E đều",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "sbt",
  "sourceLabel": "SBT PH1003 – Chương 6 (Câu 88)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Một <strong>electron</strong> ($q = -e < 0$) dịch chuyển từ điểm $M$ đến điểm $N$ <strong>cùng chiều</strong> với vectơ cường độ điện trường đều $\\vec{E}$. Nhận xét nào sau đây <strong>đúng</strong> về công của lực điện $A_{\\text{điện}}$ và thế năng $W$ của hệ electron – điện trường?",
  "svg": null,
  "options": [
    "$A_{\\text{điện}} < 0$ và thế năng $W$ tăng.",
    "$A_{\\text{điện}} > 0$ và thế năng $W$ tăng.",
    "$A_{\\text{điện}} > 0$ và thế năng $W$ giảm.",
    "$A_{\\text{điện}} < 0$ và thế năng $W$ giảm."
  ],
  "answer": 0,
  "explanation": {
    "core": "Do electron mang điện tích âm ($q = -e < 0$), lực tĩnh điện $\\vec{F} = -e\\vec{E}$ tác dụng lên nó <strong>ngược chiều</strong> với $\\vec{E}$. Khi electron dịch chuyển cùng chiều $\\vec{E}$, góc giữa $\\vec{F}$ và độ dời $\\overrightarrow{MN}$ bằng $180^\\circ$ nên lực điện sinh <strong>công âm</strong> ($A_{\\text{điện}} = \\vec{F}\\cdot\\overrightarrow{MN} < 0$). Mặt khác $A_{\\text{điện}} = W_M - W_N = -\\Delta W < 0 \\implies \\Delta W > 0$, tức là <strong>thế năng $W$ tăng</strong>.",
    "shortcut": "Chốt 2 quy tắc bất bại: (1) Electron đi xuôi $\\vec{E}$ là đi <strong>ngược chiều lực điện</strong> $\\implies A_{\\text{điện}} < 0$; (2) Luôn có <strong>$A_{\\text{điện}} = -\\Delta W$</strong> (công lực điện và biến thiên thế năng <strong>luôn trái dấu</strong> — loại ngay B và D)!",
    "trapAnalysis": "Phương án B và D vi phạm hệ thức cơ bản $A_{\\text{điện}} = -\\Delta W$ (không thể cùng dương hoặc cùng âm!). Phương án C đúng với <strong>điện tích dương</strong> (proton), nhưng sai với <strong>electron</strong> vì lực lên electron ngược chiều $\\vec{E}$."
  }
},
{
  "id": "ch6-26",
  "chapter": 6,
  "topic": "Vòng dây tròn tích điện đều — So sánh E và V tại tâm vòng",
  "lo": "LO1",
  "qType": "qualitative",
  "sourceType": "sbt",
  "sourceLabel": "SBT PH1003 – Chương 6 (Câu 118)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Một vòng dây tròn mảnh bán kính $R$ tích điện đều với tổng điện tích $Q > 0$, đặt trong không khí (chọn gốc điện thế ở vô cùng). Xét các điểm nằm trên trục đối xứng của vòng dây, phát biểu nào sau đây <strong>đúng</strong> về độ lớn cường độ điện trường $E$ và điện thế $V$ tại <strong>tâm $O$</strong> của vòng dây?",
  "svg": null,
  "options": [
    "$E$ đạt cực đại và $V$ đạt cực đại.",
    "$E = 0$ và $V$ đạt cực đại.",
    "$E$ đạt cực đại và $V = 0$.",
    "$E = 0$ và $V = 0$."
  ],
  "answer": 1,
  "explanation": {
    "core": "Tại tâm $O$ ($x = 0$) của vòng dây tích điện đều, mọi cặp phần tử điện tích đối xứng xuyên tâm gây ra các vectơ $d\\vec{E}$ bằng nhau và ngược chiều nên triệt tiêu hoàn toàn: <strong>$E(0) = 0$</strong>. Ngược lại, điện thế là đại lượng vô hướng cộng đại số và mọi phần tử $dq > 0$ đều cách $O$ một khoảng nhỏ nhất $r = R$, nên $V(x) = \\dfrac{kQ}{\\sqrt{R^2 + x^2}}$ đạt <strong>giá trị cực đại</strong> $V_{\\max} = \\dfrac{kQ}{R} > 0$ ngay tại tâm $O$.",
    "shortcut": "Bẫy kinh điển <strong>\"$E = 0 \\not\\Rightarrow V = 0$\"</strong>: $\\vec{E}$ cộng vectơ nên triệt tiêu tại tâm đối xứng, còn $V$ cộng đại số cùng dấu ($Q > 0$) nên cộng dồn lên <strong>cực đại</strong>!",
    "trapAnalysis": "Phương án A và C sai vì tại tâm vòng dây $E = 0$ (chỉ đạt $E_{\\max}$ tại $x = R/\\sqrt{2}$). Phương án D là bẫy lớn nhất: nhiều sinh viên suy nhầm từ $E = 0$ ra $V = 0$, quên rằng $E = -dV/dx = 0$ chính là điều kiện đạt <strong>cực trị</strong> của hàm $V(x)$!"
  }
},
{
  "id": "ch6-27",
  "chapter": 6,
  "topic": "Bẫy kinh điển Định lý Gauss — Φ_E = 0 không suy ra E = 0",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "sbt",
  "sourceLabel": "SBT PH1003 – Chương 6 (Câu 139)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Nếu tổng điện thông $\\Phi_E$ gửi qua một mặt kín $(S)$ bất kỳ bằng $0$, kết luận nào sau đây là <strong>chính xác nhất</strong>?",
  "svg": null,
  "options": [
    "Bên trong mặt kín $(S)$ chắc chắn không tồn tại bất kỳ điện tích nào.",
    "Cường độ điện trường $\\vec{E}$ tại mọi điểm trên mặt kín $(S)$ bắt buộc phải bằng $\\vec{0}$.",
    "Tổng đại số các điện tích nằm bên trong mặt kín $(S)$ bằng $0$ (nhưng $\\vec{E}$ trên mặt $(S)$ vẫn có thể khác $\\vec{0}$).",
    "Không có đường sức điện trường nào đi xuyên qua mặt kín $(S)$."
  ],
  "answer": 2,
  "explanation": {
    "core": "Từ định lý Gauss $\\Phi_E = \\oint_S \\vec{E}\\cdot d\\vec{S} = \\dfrac{\\sum q_{\\text{trong}}}{\\varepsilon_0\\varepsilon}$, điều kiện $\\Phi_E = 0$ chỉ tương đương duy nhất với <strong>tổng đại số điện tích bên trong mặt kín bằng $0$</strong> ($\\sum q_{\\text{trong}} = 0$). Điện trường $\\vec{E}$ trên mặt $(S)$ hoàn toàn vẫn có thể khác $\\vec{0}$ (ví dụ: bên trong $(S)$ chứa một lưỡng cực điện $+q$ và $-q$, hoặc có điện tích nằm <strong>bên ngoài</strong> $(S)$ gửi đường sức đi vào rồi đi ra hết khỏi $(S)$).",
    "shortcut": "Khắc cốt ghi tâm: <strong>$\\Phi_E = 0 \\iff \\sum q_{\\text{trong}} = 0$</strong>, TUYỆT ĐỐI <strong>KHÔNG</strong> suy ra $\\vec{E} = \\vec{0}$ hay \"không có điện tích nào\"!",
    "trapAnalysis": "Phương án A sai vì bên trong $(S)$ có thể chứa các cặp điện tích trái dấu tổng bằng $0$ (như một lưỡng cực điện). Phương án B là bẫy phổ biến nhất: tích phân mặt bằng $0$ chỉ có nghĩa thông lượng đi vào bù trừ đúng bằng thông lượng đi ra, không có nghĩa $\\vec{E} = \\vec{0}$ tại từng điểm! Phương án D sai vì đường sức từ nguồn bên ngoài vẫn xuyên vào rồi xuyên ra khỏi $(S)$."
  }
},
{
  "id": "ch6-28",
  "chapter": 6,
  "topic": "Lưỡng cực điện trong E đều — So sánh độ lớn momen lực M",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "sbt",
  "sourceLabel": "SBT PH1003 – Chương 6 (Câu 31 – Hình 6.23)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Bốn sơ đồ (1), (2), (3), (4) ở hình vẽ biểu diễn 4 hướng đặt của cùng một lưỡng cực điện $\\vec{p}_e$ trong cùng một điện trường đều $\\vec{E}$, trong đó góc nhọn $\\alpha$ tạo bởi phương của $\\vec{p}_e$ với phương của $\\vec{E}$ ở hình (2) và hình (4) là bằng nhau ($\\theta_2 = \\alpha$, $\\theta_4 = 180^\\circ - \\alpha$). Sắp xếp bốn trường hợp theo thứ tự <strong>tăng dần</strong> của độ lớn momen lực $M$ tác dụng lên lưỡng cực:",
  "svg": "<svg viewBox='0 0 360 162' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c628-e' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker><marker id='m-c628-p' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#c00000'/></marker></defs><line x1='14' y1='42' x2='80' y2='42' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><line x1='14' y1='74' x2='80' y2='74' stroke='#1f4e8c' stroke-width='1.4' stroke-opacity='1' marker-end='url(#m-c628-e)'/><line x1='14' y1='106' x2='80' y2='106' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><text x='76' y='34' font-size='12' font-style='italic' font-weight='bold' fill='#1f4e8c'>E</text><line x1='31.0' y1='63.0' x2='65.0' y2='63.0' stroke='#c00000' stroke-width='2.5' marker-end='url(#m-c628-p)'/><text x='42' y='56.0' font-size='12' font-style='italic' font-weight='bold' fill='#c00000'>p<tspan dy='2.5' font-size='9' font-style='normal'>e</tspan></text><text x='48' y='144' font-size='13.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>(1)</text><line x1='102' y1='42' x2='168' y2='42' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><line x1='102' y1='74' x2='168' y2='74' stroke='#1f4e8c' stroke-width='1.4' stroke-opacity='1' marker-end='url(#m-c628-e)'/><line x1='102' y1='106' x2='168' y2='106' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><text x='164' y='34' font-size='12' font-style='italic' font-weight='bold' fill='#1f4e8c'>E</text><line x1='123.0' y1='84.9' x2='149.0' y2='63.1' stroke='#c00000' stroke-width='2.5' marker-end='url(#m-c628-p)'/><path d='M 150,74 A 14,14 0 0,0 146.7,65.0' fill='none' stroke='#147d7d' stroke-width='1.3'/><text x='155' y='68' font-size='11' font-style='italic' fill='#147d7d'>α</text><text x='122' y='56' font-size='12' font-style='italic' font-weight='bold' fill='#c00000'>p<tspan dy='2.5' font-size='9' font-style='normal'>e</tspan></text><text x='136' y='144' font-size='13.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>(2)</text><line x1='190' y1='42' x2='256' y2='42' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><line x1='190' y1='74' x2='256' y2='74' stroke='#1f4e8c' stroke-width='1.4' stroke-opacity='1' marker-end='url(#m-c628-e)'/><line x1='190' y1='106' x2='256' y2='106' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><text x='252' y='34' font-size='12' font-style='italic' font-weight='bold' fill='#1f4e8c'>E</text><line x1='224.0' y1='91.0' x2='224.0' y2='57.0' stroke='#c00000' stroke-width='2.5' marker-end='url(#m-c628-p)'/><polyline points='224,67 231,67 231,74' fill='none' stroke='#147d7d' stroke-width='1.2'/><text x='207' y='59' font-size='12' font-style='italic' font-weight='bold' fill='#c00000'>p<tspan dy='2.5' font-size='9' font-style='normal'>e</tspan></text><text x='224' y='144' font-size='13.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>(3)</text><line x1='278' y1='42' x2='344' y2='42' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><line x1='278' y1='74' x2='344' y2='74' stroke='#1f4e8c' stroke-width='1.4' stroke-opacity='1' marker-end='url(#m-c628-e)'/><line x1='278' y1='106' x2='344' y2='106' stroke='#1f4e8c' stroke-width='1.05' stroke-opacity='0.42' marker-end='url(#m-c628-e)'/><text x='340' y='34' font-size='12' font-style='italic' font-weight='bold' fill='#1f4e8c'>E</text><line x1='325.0' y1='84.9' x2='299.0' y2='63.1' stroke='#c00000' stroke-width='2.5' marker-end='url(#m-c628-p)'/><path d='M 298,74 A 14,14 0 0,1 301.3,65.0' fill='none' stroke='#147d7d' stroke-width='1.3'/><text x='288' y='68' font-size='11' font-style='italic' fill='#147d7d'>α</text><text x='316' y='56' font-size='12' font-style='italic' font-weight='bold' fill='#c00000'>p<tspan dy='2.5' font-size='9' font-style='normal'>e</tspan></text><text x='312' y='144' font-size='13.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>(4)</text></svg>",
  "options": [
    "$4,\\ 1,\\ 2,\\ 3$.",
    "$1,\\ 2,\\ 4,\\ 3$.",
    "$3,\\ 2 = 4,\\ 1$.",
    "$1,\\ 2 = 4,\\ 3$."
  ],
  "answer": 3,
  "explanation": {
    "core": "Độ lớn momen lực do điện trường đều tác dụng lên lưỡng cực điện là $M = |\\vec{p}_e \\times \\vec{E}| = p_e E \\sin\\theta$, với $\\theta = (\\vec{p}_e, \\vec{E})$. Ta có: $\\sin\\theta_1 = \\sin 0^\\circ = 0$; $\\sin\\theta_2 = \\sin\\alpha = \\sin(180^\\circ - \\alpha) = \\sin\\theta_4$; và $\\sin\\theta_3 = \\sin 90^\\circ = 1$. Do đó thứ tự tăng dần độ lớn momen lực là <strong>$M_1 < M_2 = M_4 < M_3$</strong>, tức là <strong>$1,\\ 2 = 4,\\ 3$</strong>.",
    "shortcut": "Momen lực $M = p_e E \\sin\\theta$ phụ thuộc $\\sin\\theta$ (góc bù có $\\sin$ bằng nhau $\\Rightarrow M_2 = M_4$!), khác với <strong>thế năng</strong> $W_t = -p_e E \\cos\\theta$ có $W_{t1} < W_{t2} < W_{t3} < W_{t4}$!",
    "trapAnalysis": "Phương án A và B bị đánh lừa bởi góc tù ở hình (4) — nhầm sang thứ tự của <strong>thế năng</strong> $W_t = -p_e E\\cos\\theta$ (với thế năng thì $1 < 2 < 3 < 4$, KHÔNG có $2 = 4$!). Phương án C sắp xếp ngược thứ tự (từ lớn đến nhỏ thay vì tăng dần)."
  }
},
{
  "id": "ch6-29",
  "chapter": 6,
  "topic": "Vật mang điện liên tục — Vị trí E_max trên trục vòng tròn & Đĩa tròn",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "deep_research",
  "sourceLabel": "Deep Research – Halliday–Resnick & Lương Duyên Bình (Chuẩn PH1003)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Xét một vòng dây tròn mảnh bán kính $R$ mang điện tích dương $Q$ phân bố đều đặt trong không khí, có độ lớn cường độ điện trường tại điểm trên trục cách tâm một đoạn $x$ là $E(x) = \\dfrac{kQx}{(R^2 + x^2)^{3/2}}$. Phát biểu nào sau đây <strong>đúng</strong>?",
  "svg": null,
  "options": [
    "$E(x)$ bằng $0$ tại tâm vòng ($x = 0$), tăng đến cực đại tại $x = \\dfrac{R}{\\sqrt{2}}$ rồi giảm dần về $0$ khi $x \\to \\infty$.",
    "$E(x)$ đạt cực đại ngay tại tâm vòng ($x = 0$) và giảm đơn điệu về $0$ khi $x \\to \\infty$.",
    "$E(x)$ đạt cực đại tại $x = R$ và tỉ lệ nghịch với $x^2$ với mọi $x > 0$.",
    "Đối với đĩa tròn bán kính $R$ tích điện đều mật độ $\\sigma$, khi $R \\to \\infty$ thì cường độ điện trường trên trục đĩa tiến về $0$."
  ],
  "answer": 0,
  "explanation": {
    "core": "Lấy đạo hàm theo $x$: $\\dfrac{dE}{dx} = kQ\\dfrac{(R^2 + x^2) - 3x^2}{(R^2 + x^2)^{5/2}} = kQ\\dfrac{R^2 - 2x^2}{(R^2 + x^2)^{5/2}}$. Giải $\\dfrac{dE}{dx} = 0$ được $x = \\dfrac{R}{\\sqrt{2}}$. Như vậy $E(x)$ xuất phát từ $0$ tại tâm $x = 0$, đạt cực đại tại <strong>$x = \\dfrac{R}{\\sqrt{2}}$</strong>, rồi giảm dần (khi $x \\gg R$ mới tiến gần quy luật điện tích điểm $kQ/x^2 \\to 0$).",
    "shortcut": "Con số vàng của vòng tròn tích điện đều: <strong>$E = 0$ tại $x = 0$</strong>, <strong>$E_{\\max}$ tại $x = R/\\sqrt{2}$</strong> (và luôn nhớ giới hạn đĩa tròn $E = \\frac{\\sigma}{2\\varepsilon_0}\\bigl(1 - \\frac{x}{\\sqrt{R^2+x^2}}\\bigr) \\xrightarrow{R\\to\\infty} \\frac{\\sigma}{2\\varepsilon_0}$ của mặt phẳng vô hạn!).",
    "trapAnalysis": "Phương án B nhầm đồ thị $E(x)$ với đồ thị điện thế $V(x)$ (chỉ $V$ mới cực đại tại tâm). Phương án C sai cả vị trí cực đại lẫn quy luật $1/x^2$ (chỉ đúng tiệm cận khi $x \\gg R$). Phương án D sai giới hạn: khi $R \\to \\infty$, đĩa tròn trở thành mặt phẳng rộng vô hạn nên $E \\to \\dfrac{|\\sigma|}{2\\varepsilon_0} \\ne 0$."
  }
},
{
  "id": "ch6-30",
  "chapter": 6,
  "topic": "Công lực điện vs Công ngoại lực & Bất biến khi đổi gốc điện thế",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "deep_research",
  "sourceLabel": "Deep Research – Halliday–Resnick & Serway (Chuẩn PH1003)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Trong điện trường tĩnh bất kỳ, xét quá trình đưa chậm (động năng đầu và cuối đều bằng $0$) một điện tích điểm $q$ từ điểm $A$ (điện thế $V_A$) đến điểm $B$ (điện thế $V_B$). Phát biểu nào sau đây <strong>đúng</strong>?",
  "svg": null,
  "options": [
    "Công của lực tĩnh điện là $A_{\\text{điện}} = q(V_B - V_A)$ và phụ thuộc vào hình dạng đường đi nối $A$ với $B$.",
    "Công tối thiểu của ngoại lực là $A_{\\text{ng}} = q(V_A - V_B)$ và thay đổi nếu ta dời gốc điện thế ($V = 0$) từ vô cùng về một điểm $C$ bất kỳ.",
    "Công của lực tĩnh điện là $A_{\\text{điện}} = q(V_A - V_B)$, công tối thiểu của ngoại lực là $A_{\\text{ng}} = q(V_B - V_A)$, và cả hai đều không phụ thuộc đường đi lẫn gốc điện thế được chọn.",
    "Lưu số của vectơ cường độ điện trường dọc theo đường cong kín $\\oint \\vec{E}\\cdot d\\vec{l}$ chỉ bằng $0$ khi điện trường là điện trường đều."
  ],
  "answer": 2,
  "explanation": {
    "core": "Vì lực tĩnh điện là lực thế ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$ với <strong>mọi</strong> điện trường tĩnh), công của lực điện đi từ $A \\to B$ là $A_{\\text{điện}} = W_A - W_B = q(V_A - V_B)$, không phụ thuộc đường đi. Để đưa chậm $q$ từ $A \\to B$ ($\\Delta K = 0$), ngoại lực phải thực hiện công $A_{\\text{ng}} = -A_{\\text{điện}} = \\Delta W = q(V_B - V_A)$. Khi đổi gốc thế ($V' = V + C$), hiệu $V'_A - V'_B = V_A - V_B$ <strong>hoàn toàn bất biến</strong>.",
    "shortcut": "Khóa chặt cặp dấu sinh tử: <strong>Công LỰC ĐIỆN = $q(V_{\\text{đầu}} - V_{\\text{cuối}})$</strong>; <strong>Công NGOẠI LỰC = $q(V_{\\text{cuối}} - V_{\\text{đầu}})$</strong> — đổi gốc $V$ KHÔNG đổi hiệu điện thế $U_{AB}$!",
    "trapAnalysis": "Phương án A đảo ngược dấu của $A_{\\text{điện}}$ và nói sai về sự phụ thuộc đường đi. Phương án B đảo ngược dấu của $A_{\\text{ng}}$ và mắc bẫy tưởng đổi gốc điện thế làm đổi hiệu điện thế (cùng câu bẫy kinh điển của đề HK1 2018–2019 Ca 2). Phương án D sai vì $\\oint \\vec{E}\\cdot d\\vec{l} = 0$ đúng cho <strong>mọi điện trường tĩnh</strong> (kể cả không đều!)."
  }
},
{
  "id": "ch6-31",
  "chapter": 6,
  "topic": "Mẹo Hình lập phương Gauss — Điện tích điểm đặt tại 1 đỉnh",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "deep_research",
  "sourceLabel": "Deep Research – Halliday–Resnick & Serway Quick Quiz (Chuẩn PH1003)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Một điện tích điểm $q > 0$ được đặt ngay tại <strong>một đỉnh</strong> của một khối lập phương cạnh $a$ trong chân không (xem hình vẽ). Áp dụng định lý Gauss và phép ghép hình đối xứng, tổng điện thông gửi qua <strong>toàn bộ khối lập phương</strong> ($\\Phi_{\\text{khối}}$) và điện thông gửi qua <strong>mỗi mặt không đi qua đỉnh chứa $q$</strong> ($\\Phi_{\\text{1 mặt đối}}$) lần lượt là:",
  "svg": "<svg viewBox='0 0 360 205' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c631-n' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker></defs><polygon points='134,166 182,140 182,64 134,90' fill='#dbeafe' fill-opacity='0.85' stroke='#1f4e8c' stroke-width='1.6'/><polygon points='60,68 134,90 182,64 108,42' fill='#f3f4f6' fill-opacity='0.75' stroke='#1a1a1a' stroke-width='1.4'/><polygon points='60,144 134,166 134,90 60,68' fill='#f3f4f6' fill-opacity='0.65' stroke='#1a1a1a' stroke-width='1.4'/><line x1='60' y1='144' x2='108' y2='118' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='108' y1='118' x2='182' y2='140' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='108' y1='118' x2='108' y2='42' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='158' y1='115' x2='196' y2='127' stroke='#1f4e8c' stroke-width='2.1' marker-end='url(#m-c631-n)'/><line x1='121' y1='154' x2='121' y2='186' stroke='#1f4e8c' stroke-width='1.9' stroke-dasharray='3,2' marker-end='url(#m-c631-n)'/><line x1='158' y1='76' x2='188' y2='54' stroke='#1f4e8c' stroke-width='1.9' stroke-dasharray='3,2' marker-end='url(#m-c631-n)'/><circle cx='60' cy='68' r='7.5' fill='#c00000'/><text x='60' y='72' font-size='12' font-weight='bold' fill='#ffffff' text-anchor='middle'>+</text><text x='41' y='65' font-size='14' font-style='italic' font-weight='bold' fill='#c00000' text-anchor='end'>+q</text><text x='48' y='112' font-size='13' font-style='italic' fill='#1a1a1a'>a</text><rect x='212' y='28' width='140' height='142' rx='7' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/><circle cx='226' cy='50' r='5' fill='#c00000'/><text x='237' y='54' font-size='11.5' fill='#1a1a1a'>+q tại 1 đỉnh khối</text><rect x='220' y='72' width='12' height='12' fill='#f3f4f6' stroke='#1a1a1a' stroke-width='1'/><text x='237' y='82' font-size='11.5' fill='#1a1a1a'>3 mặt kề đỉnh:</text><text x='237' y='97' font-size='11.5' font-style='italic' fill='#666666'>E // mặt ⇒ Φ = 0</text><rect x='220' y='114' width='12' height='12' fill='#dbeafe' stroke='#1f4e8c' stroke-width='1.1'/><text x='237' y='124' font-size='11.5' fill='#1f4e8c' font-weight='bold'>3 mặt đối diện:</text><text x='237' y='139' font-size='11.5' fill='#1f4e8c'>Nhận toàn bộ Φ<tspan dy='2.5' font-size='9'>khối</tspan></text><text x='237' y='157' font-size='11' fill='#666666'>(chia đều 3 mặt)</text></svg>",
  "options": [
    "$\\Phi_{\\text{khối}} = \\dfrac{q}{8\\varepsilon_0}$ và $\\Phi_{\\text{1 mặt đối}} = \\dfrac{q}{48\\varepsilon_0}$.",
    "$\\Phi_{\\text{khối}} = \\dfrac{q}{8\\varepsilon_0}$ và $\\Phi_{\\text{1 mặt đối}} = \\dfrac{q}{24\\varepsilon_0}$.",
    "$\\Phi_{\\text{khối}} = \\dfrac{q}{6\\varepsilon_0}$ và $\\Phi_{\\text{1 mặt đối}} = \\dfrac{q}{36\\varepsilon_0}$.",
    "$\\Phi_{\\text{khối}} = \\dfrac{q}{4\\varepsilon_0}$ và $\\Phi_{\\text{1 mặt đối}} = \\dfrac{q}{12\\varepsilon_0}$."
  ],
  "answer": 1,
  "explanation": {
    "core": "Ghép <strong>8 khối lập phương</strong> cạnh $a$ xung quanh đỉnh chứa $q$ để tạo thành một khối lập phương lớn $2a \\times 2a \\times 2a$ có $q$ nằm đúng tại tâm. Theo định lý Gauss, điện thông qua khối lớn là $\\dfrac{q}{\\varepsilon_0}$, nên qua 1 khối ban đầu là $\\Phi_{\\text{khối}} = \\dfrac{q}{8\\varepsilon_0}$. Xét 6 mặt của khối ban đầu: 3 mặt đi qua đỉnh chứa $q$ có các đường sức $\\vec{E}$ nằm song song trong mặt phẳng mỗi mặt ($\\vec{E} \\perp d\\vec{S} \\implies \\Phi = 0$); toàn bộ thông lượng $\\dfrac{q}{8\\varepsilon_0}$ đi đều qua <strong>3 mặt đối diện còn lại</strong>, nên mỗi mặt đối diện nhận $\\Phi_{\\text{1 mặt đối}} = \\dfrac{1}{3}\\cdot\\dfrac{q}{8\\varepsilon_0} = \\dfrac{q}{24\\varepsilon_0}$.",
    "shortcut": "Bảng 4 vị trí vàng của $q$ trên hình lập phương Gauss: <strong>Tâm khối</strong> ($\\frac{q}{\\varepsilon_0}$, 1 mặt $\\frac{q}{6\\varepsilon_0}$) • <strong>Tâm 1 mặt</strong> ($\\frac{q}{2\\varepsilon_0}$) • <strong>Trung điểm 1 cạnh</strong> ($\\frac{q}{4\\varepsilon_0}$) • <strong>1 đỉnh</strong> ($\\frac{q}{8\\varepsilon_0}$, mỗi mặt trong 3 mặt đối $= \\frac{q}{24\\varepsilon_0}$)!",
    "trapAnalysis": "Phương án A là bẫy siêu kinh điển: tính đúng $\\Phi_{\\text{khối}} = q/(8\\varepsilon_0)$ nhưng lại đem chia cho cả <strong>6 mặt</strong> thành $q/(48\\varepsilon_0)$, quên rằng 3 mặt kề đỉnh có thông lượng bằng $0$! Phương án C nhầm chia 6 mặt của trường hợp đặt ở tâm. Phương án D nhầm $\\Phi_{\\text{khối}}$ với trường hợp $q$ đặt tại <strong>trung điểm một cạnh</strong> (ghép 4 khối $\\Rightarrow q/(4\\varepsilon_0)$)."
  }
},
{
  "id": "ch6-32",
  "chapter": 6,
  "topic": "Mẹo Purcell — Điện trường đều trong hốc cầu lệch tâm",
  "lo": "LO1",
  "qType": "formula_id",
  "sourceType": "deep_research",
  "sourceLabel": "Deep Research – Purcell & Lương Duyên Bình (Chuẩn PH1003)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Một quả cầu cách điện đặc tâm $O_1$, tích điện khối phân bố đều với mật độ $\\rho > 0$ (coi hằng số điện môi $\\varepsilon = 1$), bị khoét bỏ một <strong>hốc cầu rỗng lệch tâm</strong> có tâm $O_2$ nằm hoàn toàn bên trong quả cầu (xem hình vẽ). Áp dụng nguyên lý chồng chất, vectơ cường độ điện trường $\\vec{E}_{\\text{hốc}}$ tại một điểm $M$ bất kỳ bên trong hốc rỗng là:",
  "svg": "<svg viewBox='0 0 360 210' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c632-v' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#c00000'/></marker><marker id='m-c632-e' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker></defs><circle cx='148' cy='106' r='84' fill='#e6eef8' stroke='#1f4e8c' stroke-width='2'/><text x='88' y='80' font-size='13' fill='#1f4e8c' opacity='0.7'>+</text><text x='82' y='120' font-size='13' fill='#1f4e8c' opacity='0.7'>+</text><text x='110' y='156' font-size='13' fill='#1f4e8c' opacity='0.7'>+</text><text x='122' y='52' font-size='13' fill='#1f4e8c' opacity='0.7'>+</text><text x='172' y='48' font-size='13' fill='#1f4e8c' opacity='0.7'>+</text><text x='164' y='172' font-size='13' fill='#1f4e8c' opacity='0.7'>+</text><circle cx='186' cy='106' r='36' fill='#ffffff' stroke='#147d7d' stroke-width='1.9'/><line x1='164' y1='86' x2='206' y2='86' stroke='#1f4e8c' stroke-width='1.6' marker-end='url(#m-c632-e)'/><line x1='164' y1='126' x2='206' y2='126' stroke='#1f4e8c' stroke-width='1.6' marker-end='url(#m-c632-e)'/><circle cx='148' cy='106' r='3.2' fill='#1a1a1a'/><circle cx='186' cy='106' r='3.2' fill='#147d7d'/><line x1='148' y1='106' x2='181' y2='106' stroke='#c00000' stroke-width='2.3' marker-end='url(#m-c632-v)'/><text x='139' y='121' font-size='13' font-style='italic' font-weight='bold' fill='#1a1a1a' text-anchor='end'>O<tspan dy='3' font-size='9.5' font-style='normal'>1</tspan></text><text x='194' y='115' font-size='13' font-style='italic' font-weight='bold' fill='#147d7d'>O<tspan dy='3' font-size='9.5' font-style='normal'>2</tspan></text><circle cx='196' cy='95' r='2.8' fill='#c00000'/><text x='202' y='98' font-size='12.5' font-style='italic' font-weight='bold' fill='#c00000'>M</text><line x1='216' y1='82' x2='248' y2='62' stroke='#666666' stroke-width='1.1'/><text x='252' y='60' font-size='12' font-weight='bold' fill='#147d7d'>Hốc cầu rỗng</text><text x='252' y='76' font-size='11.5' fill='#666666'>(tâm O<tspan dy='2.5' font-size='9'>2</tspan><tspan dy='-2.5'> lệch O</tspan><tspan dy='2.5' font-size='9'>1</tspan><tspan dy='-2.5'>)</tspan></text><text x='252' y='114' font-size='12' font-weight='bold' fill='#1f4e8c'>Quả cầu đặc đều</text><text x='252' y='130' font-size='12' font-style='italic' fill='#1f4e8c'>ρ &gt; 0, ε = 1</text><text x='252' y='162' font-size='12' font-weight='bold' fill='#c00000'>E<tspan dy='3' font-size='9' font-weight='normal'>hốc</tspan><tspan dy='-3'>(M) = ?</tspan></text></svg>",
  "options": [
    "Điện trường <strong>đều</strong> có biểu thức $\\vec{E}_{\\text{hốc}} = \\dfrac{\\rho}{3\\varepsilon_0}\\overrightarrow{O_1 O_2}$, không phụ thuộc vào bán kính hốc hay vị trí điểm $M$ bên trong hốc.",
    "Luôn bằng $\\vec{0}$ tại mọi điểm bên trong hốc rỗng (tương tự khoang rỗng bên trong một vật dẫn cân bằng tĩnh điện).",
    "Hướng xuyên tâm từ $O_2$ đến $M$ với độ lớn $E = \\dfrac{\\rho \\cdot O_2 M}{3\\varepsilon_0}$, tỉ lệ thuận với khoảng cách từ tâm hốc $O_2$.",
    "Điện trường đều hướng từ $O_2$ về $O_1$ và có độ lớn tỉ lệ thuận với bán kính của hốc rỗng."
  ],
  "answer": 0,
  "explanation": {
    "core": "Áp dụng mẹo \"lấp hốc\" bằng nguyên lý chồng chất: quả cầu có hốc rỗng tương đương với <strong>quả cầu đặc đầy $(+\\rho)$ tâm $O_1$</strong> chồng thêm <strong>quả cầu nhỏ $(-\\rho)$ tâm $O_2$</strong> đúng bằng phần khoét. Tại điểm $M$ bất kỳ bên trong hốc, ta có $\\vec{E}_{\\text{hốc}}(M) = \\dfrac{+\\rho}{3\\varepsilon_0}\\overrightarrow{O_1 M} + \\dfrac{-\\rho}{3\\varepsilon_0}\\overrightarrow{O_2 M} = \\dfrac{\\rho}{3\\varepsilon_0}(\\overrightarrow{O_1 M} - \\overrightarrow{O_2 M}) = \\dfrac{\\rho}{3\\varepsilon_0}\\overrightarrow{O_1 O_2} = \\overrightarrow{\\text{const}}$. Điểm $M$ và bán kính hốc bị triệt tiêu hoàn toàn nên điện trường trong hốc là <strong>điện trường đều</strong>!",
    "shortcut": "Chồng chất 1 dòng Purcell: $\\vec{E}_{\\text{hốc}} = \\dfrac{\\rho}{3\\varepsilon_0\\varepsilon}\\overrightarrow{O_1 O_2}$ — <strong>đều 100%</strong>, hướng $O_1 \\to O_2$ khi $\\rho > 0$ (chỉ bằng $\\vec{0}$ khi hốc <strong>đồng tâm</strong> $O_2 \\equiv O_1$)!",
    "trapAnalysis": "Phương án B là bẫy nhầm giữa <strong>vật cách điện (điện môi)</strong> có điện tích cố định với <strong>vật dẫn (kim loại)</strong> (chỉ vật dẫn rỗng không chứa điện tích mới chắn điện trường để $E_{\\text{hốc}} = 0$). Phương án C quên đóng góp của quả cầu mẹ tâm $O_1$. Phương án D ngược dấu vectơ ($O_2 \\to O_1$ là ứng với $\\rho < 0$) và sai khi cho rằng $E$ phụ thuộc bán kính hốc."
  }
},
{
  "id": "ch6-33",
  "chapter": 6,
  "topic": "Đọc bản đồ Mặt đẳng thế — Chiều và Độ lớn vectơ E",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "deep_research",
  "sourceLabel": "Deep Research – Halliday–Resnick Quick Quiz (Chuẩn PH1003)",
  "difficulty": "medium",
  "isTrap": true,
  "stem": "Hình vẽ biểu diễn mặt cắt của các mặt đẳng thế trong một vùng điện trường tĩnh với giá trị điện thế giảm dần từ trái sang phải ($60\\ \\mathrm{V},\\ 40\\ \\mathrm{V},\\ 20\\ \\mathrm{V},\\ 0\\ \\mathrm{V}$). Các mặt đẳng thế nằm dày sát nhau quanh điểm $A$ và thưa dần quanh điểm $B$. Kết luận nào sau đây <strong>đúng</strong> về hướng của vectơ $\\vec{E}$ và so sánh độ lớn $E_A, E_B$?",
  "svg": "<svg viewBox='0 0 360 212' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><path d='M 98,34 Q 76,105 34,172' fill='none' stroke='#147d7d' stroke-width='2.1'/><path d='M 126,34 Q 116,105 98,172' fill='none' stroke='#147d7d' stroke-width='2.1'/><path d='M 154,34 Q 164,105 180,172' fill='none' stroke='#147d7d' stroke-width='2.1'/><path d='M 182,34 Q 208,105 250,172' fill='none' stroke='#147d7d' stroke-width='2.1'/><text x='92' y='24' font-size='12' font-weight='bold' fill='#147d7d' text-anchor='middle'>60 V</text><text x='125' y='24' font-size='12' font-weight='bold' fill='#147d7d' text-anchor='middle'>40 V</text><text x='156' y='24' font-size='12' font-weight='bold' fill='#147d7d' text-anchor='middle'>20 V</text><text x='187' y='24' font-size='12' font-weight='bold' fill='#147d7d' text-anchor='middle'>0 V</text><circle cx='140' cy='58' r='4' fill='#c00000'/><text x='140' y='76' font-size='14' font-style='italic' font-weight='bold' fill='#c00000' text-anchor='middle'>A</text><circle cx='140' cy='146' r='4' fill='#1f4e8c'/><text x='140' y='165' font-size='14' font-style='italic' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>B</text><line x1='194' y1='58' x2='248' y2='58' stroke='#c00000' stroke-width='1.1' stroke-dasharray='3,2'/><text x='254' y='62' font-size='11.5' font-weight='bold' fill='#c00000'>Mặt đẳng thế dày</text><line x1='240' y1='146' x2='266' y2='146' stroke='#1f4e8c' stroke-width='1.1' stroke-dasharray='3,2'/><text x='272' y='143' font-size='11.5' font-weight='bold' fill='#1f4e8c'>Mặt đẳng thế</text><text x='272' y='158' font-size='11.5' font-weight='bold' fill='#1f4e8c'>thưa dần</text><text x='180' y='198' font-size='11' fill='#666666' text-anchor='middle'>Mặt cắt các mặt đẳng thế tĩnh điện (ΔV = 20 V giữa hai mặt kề nhau)</text></svg>",
  "options": [
    "$\\vec{E}$ tiếp tuyến với các mặt đẳng thế và $E_A < E_B$.",
    "$\\vec{E}$ vuông góc với các mặt đẳng thế, hướng từ phải sang trái ($0\\ \\mathrm{V} \\to 60\\ \\mathrm{V}$) và $E_A > E_B$.",
    "$\\vec{E}$ vuông góc với các mặt đẳng thế, hướng từ trái sang phải ($60\\ \\mathrm{V} \\to 0\\ \\mathrm{V}$) và $E_A < E_B$.",
    "$\\vec{E}$ vuông góc với các mặt đẳng thế, hướng từ trái sang phải ($60\\ \\mathrm{V} \\to 0\\ \\mathrm{V}$) và $E_A > E_B$."
  ],
  "answer": 3,
  "explanation": {
    "core": "Từ hệ thức $\\vec{E} = -\\nabla V$: (1) vectơ $\\vec{E}$ luôn <strong>vuông góc</strong> với mặt đẳng thế và hướng theo chiều <strong>điện thế giảm</strong> (từ $60\\ \\mathrm{V}$ sang $0\\ \\mathrm{V}$, tức từ trái sang phải); (2) độ lớn $E \\approx \\left|\\dfrac{\\Delta V}{\\Delta n}\\right|$, với cùng độ chênh thế $\\Delta V = 20\\ \\mathrm{V}$ giữa hai mặt kề nhau, nơi nào các mặt đẳng thế nằm càng <strong>dày sát nhau</strong> ($\\Delta n$ nhỏ) thì điện trường càng <strong>mạnh</strong>, suy ra <strong>$E_A > E_B$</strong>.",
    "shortcut": "Đọc bản đồ mặt đẳng thế 2 giây: <strong>$\\vec{E} \\perp$ mặt đẳng thế</strong>, chỉ từ <strong>$V$ CAO $\\to V$ THẤP</strong>, và <strong>\"mặt đẳng thế càng DÀY $\\Rightarrow E$ càng MẠNH\"</strong>!",
    "trapAnalysis": "Phương án A sai cả hai vế ($\\vec{E}$ tiếp tuyến với *đường sức*, còn với *mặt đẳng thế* phải là <strong>vuông góc</strong>). Phương án B sai dấu trừ trong $\\vec{E} = -\\nabla V$ nên chỉ ngược chiều từ thế thấp sang thế cao. Phương án C nhầm khoảng cách $\\Delta n$ lớn hơn thì $E$ lớn hơn (ngược với $E = |\\Delta V|/\\Delta n$)."
  }
},
{
  "id": "ch6-34",
  "chapter": 6,
  "topic": "So sánh đồ thị Điện thế V(r) — Cầu điện môi đặc đều vs Mặt cầu rỗng",
  "lo": "LO1",
  "qType": "graph_dir",
  "sourceType": "deep_research",
  "sourceLabel": "Deep Research – Halliday–Resnick & Lương Duyên Bình (Chuẩn PH1003)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Xét hai vật hình cầu cùng bán kính $R$, cùng mang tổng điện tích dương $Q > 0$ đặt trong không khí (chọn gốc điện thế ở vô cùng): <strong>(I)</strong> Mặt cầu rỗng tích điện đều trên bề mặt, và <strong>(II)</strong> Quả cầu cách điện đặc tích điện đều trên toàn bộ thể tích. Đồ thị hình vẽ biểu diễn sự phụ thuộc của điện thế $V(r)$ theo khoảng cách $r$ tính từ tâm bằng hai đường (1) và (2). Phát biểu nào sau đây <strong>đúng</strong>?",
  "svg": "<svg viewBox='0 0 360 202' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c634-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='62' y1='168' x2='62' y2='18' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c634-ax)'/><line x1='62' y1='168' x2='338' y2='168' stroke='#1a1a1a' stroke-width='1.5' marker-end='url(#m-c634-ax)'/><text x='46' y='24' font-size='13.5' font-style='italic' fill='#1a1a1a'>V</text><text x='342' y='173' font-size='13.5' font-style='italic' fill='#1a1a1a'>r</text><text x='52' y='182' font-size='12' fill='#666666'>0</text><line x1='162' y1='168' x2='162' y2='92' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='162' y1='165' x2='162' y2='171' stroke='#1a1a1a' stroke-width='1.3'/><text x='162' y='185' font-size='13.5' font-style='italic' fill='#1a1a1a' text-anchor='middle'>R</text><line x1='58' y1='92' x2='66' y2='92' stroke='#1a1a1a' stroke-width='1.3'/><text x='54' y='96' font-size='12.5' font-style='italic' fill='#1f4e8c' text-anchor='end'>V<tspan dy='3' font-size='9.5' font-style='normal'>R</tspan></text><line x1='58' y1='54.0' x2='66' y2='54.0' stroke='#1a1a1a' stroke-width='1.3'/><text x='54' y='58.0' font-size='12' fill='#c00000' text-anchor='end'>1,5 V<tspan dy='3' font-size='9'>R</tspan></text><path d='M 62.0,54.0 L 66.2,54.1 L 70.3,54.3 L 74.5,54.6 L 78.7,55.1 L 82.8,55.6 L 87.0,56.4 L 91.2,57.2 L 95.3,58.2 L 99.5,59.3 L 103.7,60.6 L 107.8,62.0 L 112.0,63.5 L 116.2,65.1 L 120.3,66.9 L 124.5,68.8 L 128.7,70.9 L 132.8,73.1 L 137.0,75.4 L 141.2,77.8 L 145.3,80.4 L 149.5,83.1 L 153.7,85.9 L 157.8,88.9 L 162.0,92.0' fill='none' stroke='#c00000' stroke-width='2.5'/><line x1='62' y1='92' x2='162' y2='92' stroke='#1f4e8c' stroke-width='2.5' stroke-dasharray='6,3'/><path d='M 162.0,92.0 L 167.7,96.1 L 173.3,99.7 L 179.0,103.0 L 184.6,106.0 L 190.3,108.8 L 195.9,111.3 L 201.6,113.6 L 207.2,115.7 L 212.9,117.6 L 218.6,119.5 L 224.2,121.1 L 229.9,122.7 L 235.5,124.2 L 241.2,125.6 L 246.8,126.9 L 252.5,128.1 L 258.1,129.3 L 263.8,130.3 L 269.4,131.4 L 275.1,132.3 L 280.8,133.3 L 286.4,134.1 L 292.1,135.0 L 297.7,135.8 L 303.4,136.5 L 309.0,137.2 L 314.7,137.9 L 320.3,138.6 L 326.0,139.2' fill='none' stroke='#147d7d' stroke-width='2.5'/><circle cx='162' cy='92' r='3.5' fill='#147d7d'/><text x='114' y='54' font-size='13' font-weight='bold' fill='#c00000' text-anchor='middle'>(1)</text><text x='112' y='110' font-size='13' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>(2)</text><text x='246' y='108' font-size='12.5' fill='#147d7d' text-anchor='middle'>V<tspan dy='3' font-size='9.5'>ngoài</tspan><tspan dy='-3'> ~ 1/r</tspan></text><text x='180' y='195' font-size='10.8' fill='#666666' text-anchor='middle'>Điện thế V(r) của hai vật cầu tích điện dương Q &gt; 0 (mốc V(∞) = 0)</text></svg>",
  "options": [
    "Đường (2) ứng với quả cầu cách điện đặc (II) vì điện thế bên trong quả cầu cách điện luôn bằng hằng số $V_R$.",
    "Đường (1) ứng với mặt cầu rỗng (I) vì tại tâm mặt cầu rỗng điện thế đạt cực đại $V_0 = 1{,}5\\,V_R$.",
    "Đường (1) ứng với quả cầu cách điện đặc (II) có $V_{\\text{in}}(r) = \\dfrac{kQ}{2R}\\!\\left(3 - \\dfrac{r^2}{R^2}\\right)$ đạt cực đại $1{,}5\\,V_R$ tại tâm và liên tục tại $r = R$; đường (2) ứng với mặt cầu rỗng (I) có $V_{\\text{in}} = V_R = \\text{const}$.",
    "Tại mặt cầu $r = R$, điện thế $V(r)$ của cả hai vật đều bị nhảy bước gián đoạn giống như cường độ điện trường $E(r)$ của mặt cầu rỗng."
  ],
  "answer": 2,
  "explanation": {
    "core": "Với <strong>mặt cầu rỗng (I)</strong>: bên trong $E_{\\text{in}} = 0 \\implies dV/dr = 0 \\implies V_{\\text{in}} = V_R = \\dfrac{kQ}{R} = \\text{const}$ (đường ngang <strong>(2)</strong>). Với <strong>quả cầu điện môi đặc đều (II)</strong>: bên trong có $E_{\\text{in}} = \\dfrac{kQr}{R^3} > 0$ hướng ra ngoài nên đi từ mặt cầu vào tâm (ngược chiều $\\vec{E}$) điện thế phải <strong>tiếp tục tăng</strong>: $V_{\\text{in}}(r) = V_R + \\int_r^R E_{\\text{in}}(r')\\,dr' = \\dfrac{kQ}{2R}\\!\\left(3 - \\dfrac{r^2}{R^2}\\right)$ (parabol úp <strong>(1)</strong>), đạt cực đại $V(0) = 1{,}5\\,V_R$ tại tâm và <strong>liên tục</strong> tại $r = R$ (khi $r = R$ thu lại đúng $V_R$).",
    "shortcut": "Mẹo kiểm tra liên tục tại $r = R$: thay $r = R$ vào $V_{\\text{in}} = \\frac{kQ}{2\\varepsilon R}(3 - r^2/R^2)$ ra đúng $\\frac{kQ}{\\varepsilon R} = V_{\\text{out}}$! Và nhớ tỉ số vàng của cầu điện môi đặc đều: <strong>$V_{\\text{tâm}} = 1{,}5\\,V_{\\text{mặt}}$</strong>!",
    "trapAnalysis": "Phương án A và B đánh tráo ngược đặc trưng giữa mặt cầu rỗng (đẳng thế bên trong) và quả cầu điện môi đặc (tồn tại $E_{\\text{in}} \\ne 0$ nên có chênh lệch điện thế bên trong — cùng bẫy với đề HK1 2017–2018 Câu 10!). Phương án D sai bản chất: $E(r)$ của mặt cầu rỗng nhảy bước tại $r = R$, nhưng điện thế $V(r)$ là tích phân của $E$ nên <strong>luôn liên tục</strong> tại $r = R$!"
  }
},
{
  "id": "ch6-35",
  "chapter": 6,
  "topic": "Lưỡng cực điện — Chiều pₑ, Cân bằng bền/kém bền & E đều vs không đều",
  "lo": "LO1",
  "qType": "concept_tf",
  "sourceType": "deep_research",
  "sourceLabel": "Deep Research – Halliday–Resnick & Purcell (Chuẩn PH1003)",
  "difficulty": "boss",
  "isTrap": true,
  "stem": "Xét một lưỡng cực điện cứng gồm hai điện tích $-q$ và $+q$ ($q > 0$) cách nhau đoạn $l$, có vectơ momen lưỡng cực $\\vec{p}_e = q\\vec{l}$. Phát biểu nào sau đây <strong>sai</strong>?",
  "svg": null,
  "options": [
    "Theo quy ước chuẩn, vectơ $\\vec{l}$ và vectơ momen lưỡng cực $\\vec{p}_e$ hướng từ điện tích âm ($-q$) sang điện tích dương ($+q$).",
    "Đặt trong điện trường <strong>đều</strong> $\\vec{E}$, hợp lực tĩnh điện tác dụng lên lưỡng cực bằng $\\vec{0}$ nên lưỡng cực chỉ quay về hướng $\\vec{E}$ mà không tịnh tiến.",
    "Với thế năng $W_t = -\\vec{p}_e\\cdot\\vec{E} = -p_e E\\cos\\theta$, trạng thái $\\theta = 0^\\circ$ ($\\vec{p}_e \\uparrow\\uparrow \\vec{E}$) là cân bằng <strong>bền</strong> ($W_t$ cực tiểu), còn $\\theta = 180^\\circ$ ($\\vec{p}_e \\uparrow\\downarrow \\vec{E}$) là cân bằng <strong>kém bền</strong> ($W_t$ cực đại).",
    "Đặt trong điện trường <strong>không đều</strong>, vì tổng điện tích của lưỡng cực bằng $0$ nên hợp lực tĩnh điện tác dụng lên lưỡng cực vẫn luôn bằng $\\vec{0}$ và lưỡng cực chỉ quay tại chỗ."
  ],
  "answer": 3,
  "explanation": {
    "core": "Trong điện trường <strong>không đều</strong>, cường độ điện trường tại vị trí $+q$ và tại vị trí $-q$ khác nhau ($\\vec{E}_+ \\ne \\vec{E}_-$), nên hợp lực $\\vec{F} = q\\vec{E}_+ - q\\vec{E}_- = q(\\vec{E}_+ - \\vec{E}_-) \\ne \\vec{0}$. Do đó lưỡng cực <strong>vừa quay</strong> để $\\vec{p}_e$ hướng theo $\\vec{E}$, <strong>vừa bị hút tịnh tiến</strong> về phía vùng có điện trường mạnh hơn (đây chính là cơ chế thanh nhựa nhiễm điện hút mẩu giấy vụn trung hòa!). Vậy phát biểu D là <strong>sai</strong>.",
    "shortcut": "Lưỡng cực điện nhớ 3 chốt: (1) Chiều $\\vec{p}_e$: <strong>Âm ($-$) $\\to$ Dương ($+$)</strong>; (2) Trong $\\vec{E}$ <strong>đều</strong>: $\\vec{F} = \\vec{0}$, chỉ quay; (3) Trong $\\vec{E}$ <strong>không đều</strong>: $\\vec{F} \\ne \\vec{0}$, <strong>vừa quay vừa hút về vùng $E$ mạnh</strong>!",
    "trapAnalysis": "Phương án A đúng chuẩn quy ước quốc tế & PH1003 ($\\vec{l} = \\vec{r}_+ - \\vec{r}_-$ đi từ âm sang dương — rất hay bẫy dấu ở đề K20 Ca 2!). Phương án B đúng vì trong $\\vec{E}$ đều thì $\\vec{F}_+ = q\\vec{E}$ và $\\vec{F}_- = -q\\vec{E}$ triệt tiêu nhau. Phương án C đúng vì $W_t(\\theta) = -p_e E\\cos\\theta$ cực tiểu $-p_e E$ tại $\\theta = 0^\\circ$ (bền) và cực đại $+p_e E$ tại $\\theta = 180^\\circ$ (kém bền)."
  }
}
);
