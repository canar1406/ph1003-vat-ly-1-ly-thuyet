// Chương 8: Từ trường tĩnh & Hiệu ứng Hall — 40 câu 100% Lý thuyết (L.O.1 & Định tính)
// Chuẩn PH1003 HCMUT (file:// friendly — zero CORS)
// Phân bổ nguồn: 24 Đề thi thật HCMUT (60%) + 8 SBT PH1003 (20%) + 8 Deep Research chuẩn PH1003 (20%)
// Phân bổ dạng: 11 concept_tf + 10 qualitative + 9 formula_id + 10 graph_dir (12 hình Inline SVG sắc nét)
// Bao gồm 4 câu Hiệu ứng Hall sắc bén (đủ cả 4 dạng qType, kèm SVG xác định dấu hạt tải +/-)

window.VL1_BANK = window.VL1_BANK || [];
window.VL1_BANK.push(
  {
    "id": "ch8-01",
    "chapter": 8,
    "topic": "Đường sức từ & Định lý Gauss từ trường",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 1001 (Câu 29)",
    "difficulty": "basic",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong> về đường sức từ và từ thông:",
    "svg": null,
    "options": [
      "Đường sức từ là những đường cong kín nên từ thông gửi qua một mặt kín bất kỳ luôn bằng $0$.",
      "Đường sức từ là những đường cong hở, đi ra từ cực Bắc và kết thúc ở cực Nam của một nam châm.",
      "Từ thông gửi qua một mặt kín khác $0$ nếu bên trong mặt kín đó có chứa một thanh nam châm hoặc một dòng điện.",
      "Ở bên trong lòng một thanh nam châm vĩnh cửu không tồn tại các đường sức từ."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Do trong tự nhiên không tồn tại đơn cực từ riêng lẻ, các đường sức từ luôn là những <strong>đường cong kín</strong> (bên ngoài nam châm đi từ cực Bắc sang cực Nam, bên trong lòng nam châm khép kín từ cực Nam trở về cực Bắc). Do đó số đường sức từ đi vào một mặt kín bất kỳ luôn bằng số đường sức đi ra, dẫn tới Định lý Gauss cho từ trường: $\\displaystyle\\oint_S \\vec{B}\\cdot d\\vec{S} = 0$.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Điện trường tĩnh $\\to$ đường sức <strong>hở</strong> (ra $+$, vào $-$); Từ trường $\\to$ đường sức <strong>kín</strong> nên từ thông qua <strong>MỌI mặt kín</strong> luôn $= 0$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Ý nói đường sức từ là đường cong hở mắc lỗi đánh tráo với đường sức điện trường tĩnh. Ý cho rằng bên trong nam châm không có đường sức từ là sai vì đường sức phải đi xuyên qua lòng nam châm để khép kín. Ý cho rằng mặt kín chứa nam châm hay dòng điện có $\\Phi_B \\ne 0$ nhầm với Định lý Gauss điện trường ($\\Phi_E = \\sum q_{\\text{in}}/\\varepsilon_0$)."
    }
  },
  {
    "id": "ch8-02",
    "chapter": 8,
    "topic": "Định lý Gauss từ trường & Không tồn tại đơn cực từ",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 1001 (Câu 36)",
    "difficulty": "basic",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>. Định lý Gauss cho từ trường ($\\displaystyle\\oint_S \\vec{B}\\cdot d\\vec{S} = 0$ hay $\\operatorname{div}\\vec{B} = 0$) trực tiếp dẫn tới kết luận vật lý nào sau đây?",
    "svg": null,
    "options": [
      "Trong tự nhiên không tồn tại cực Bắc và cực Nam riêng lẻ (không có đơn cực từ).",
      "Từ thông gửi qua một mặt phẳng hở bất kỳ luôn bằng $0$.",
      "Lưu số của vectơ cảm ứng từ dọc theo một đường cong kín bất kỳ luôn bằng $0$.",
      "Công của lực từ tác dụng lên một hạt mang điện chuyển động trong từ trường luôn bằng $0$."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Phương trình $\\displaystyle\\oint_S \\vec{B}\\cdot d\\vec{S} = 0$ (dạng vi phân $\\nabla\\cdot\\vec{B} = \\operatorname{div}\\vec{B} = 0$) khẳng định từ trường <strong>không có nguồn điểm (từ tích / đơn cực từ)</strong>. Nếu chặt đôi một thanh nam châm, mỗi nửa lập tức trở thành một nam châm mới đủ cả hai cực Bắc – Nam.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> $\\oint \\vec{B}\\cdot d\\vec{S} = 0 \\iff \\operatorname{div}\\vec{B} = 0 \\iff$ <strong>Không có đơn cực từ</strong> (đường sức từ khép kín)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Ý \"từ thông qua một mặt hở luôn bằng $0$\" sai vì thiếu chữ <strong>mặt kín</strong> (từ thông qua mặt hở như tiết diện khung dây hoàn toàn có thể khác $0$). Ý \"lưu số qua đường cong kín luôn bằng $0$\" là sai bản chất (lưu số $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\mu\\sum I_{\\text{in}}$ nói chung khác $0$ — từ trường là trường xoáy!). Ý \"công lực từ luôn bằng $0$\" tuy đúng về vật lý nhưng là hệ quả của công thức lực Lorentz $\\vec{F}_L \\perp \\vec{v}$, <strong>không phải</strong> hệ quả của Định lý Gauss từ trường."
    }
  },
  {
    "id": "ch8-03",
    "chapter": 8,
    "topic": "Phạm vi áp dụng Định lý Gauss cho từ trường",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 2001 (Câu 34)",
    "difficulty": "basic",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>. Định lý Gauss cho từ trường ($\\displaystyle\\oint_S \\vec{B}\\cdot d\\vec{S} = 0$) được áp dụng cho:",
    "svg": null,
    "options": [
      "Mọi từ trường (tĩnh hay biến thiên, đều hay không đều).",
      "Chỉ áp dụng cho từ trường đều.",
      "Chỉ áp dụng cho từ trường tĩnh.",
      "Chỉ áp dụng cho từ trường sinh ra bởi nam châm vĩnh cửu."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Định lý Gauss cho từ trường ($\\nabla\\cdot\\vec{B} = 0$) là một trong bốn <strong>phương trình Maxwell phổ quát</strong> của điện từ học. Nó đúng nghiệm ngặt cho <strong>mọi loại từ trường</strong> trong tự nhiên: từ trường tĩnh hay biến thiên theo thời gian (kể cả sóng điện từ), đều hay không đều, do nam châm vĩnh cửu hay do dòng điện sinh ra.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Gặp các phương án có chữ hạn chế <em>\"chỉ dành cho...\"</em> ở câu hỏi về Định lý Gauss từ trường $\\Rightarrow$ loại sạch, chọn <strong>mọi từ trường</strong>!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Nhiều sinh viên thấy tiêu đề chương là \"Từ trường tĩnh\" nên chọn nhầm \"chỉ áp dụng cho từ trường tĩnh\". Thực tế chỉ có Định lý Ampere chưa có dòng điện dịch ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\sum I$) mới giới hạn ở từ trường tĩnh, còn Định lý Gauss từ trường $\\oint \\vec{B}\\cdot d\\vec{S} = 0$ đúng với <strong>mọi từ trường</strong>."
    }
  },
  {
    "id": "ch8-04",
    "chapter": 8,
    "topic": "Nguồn gốc từ trường & Phân biệt ký hiệu đại lượng với đơn vị",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 3001 (Câu 25) & Mã 2001 (Câu 25)",
    "difficulty": "basic",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>sai</strong> khi nói về từ trường và nguồn gốc sinh ra từ trường:",
    "svg": null,
    "options": [
      "Một vật rắn cách điện nhiễm điện quay đều quanh một trục cố định sẽ sinh ra từ trường trong không gian xung quanh.",
      "Một vòng dây tròn có dòng điện không đổi chạy qua tương đương với một lưỡng cực từ (một nam châm phẳng).",
      "Trong hệ SI, đơn vị của cảm ứng từ $\\vec{B}$ là Tesla ($\\mathrm{T}$), còn đơn vị của cường độ từ trường $\\vec{H}$ là $\\mathrm{A/m}$.",
      "Nguồn gốc của điện trường là điện tích, còn nguồn gốc của từ trường là các từ tích (cực Bắc riêng lẻ hoặc cực Nam riêng lẻ)."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Trong tự nhiên <strong>không tồn tại từ tích (đơn cực từ)</strong>. Nguồn gốc thực sự của từ trường là <strong>điện tích chuyển động (dòng điện)</strong> và momen từ nội tại (spin) của các hạt sơ cấp — ngay cả nam châm vĩnh cửu cũng có nguồn gốc từ các dòng điện phân tử và spin electron.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Nhớ hai bẫy mở đầu kinh điển của K22: (1) nói nguồn gốc từ trường là \"từ tích\" $\\to$ <strong>SAI</strong>; (2) nói \"ký hiệu đơn vị của từ trường là $B$\" $\\to$ <strong>SAI</strong> ($B$ là ký hiệu đại lượng, đơn vị là Tesla $\\mathrm{T}$!).",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Ý về vật cách điện nhiễm điện quay đều là <strong>đúng</strong> (vì điện tích gắn trên vật đang chuyển động tròn tạo thành các dòng điện đối lưu sinh ra từ trường — tránh nhầm rằng vật cách điện quay thì không có từ trường!). Ý vòng dây tương đương lưỡng cực từ và ý về đơn vị $\\mathrm{T}$ của $\\vec{B}$, $\\mathrm{A/m}$ của $\\vec{H}$ đều hoàn toàn chính xác."
    }
  },
  {
    "id": "ch8-05",
    "chapter": 8,
    "topic": "Tính chất đường cảm ứng từ & Từ trường đều",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K21 – Mã 2201 (Câu 17)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Khi nói về đường sức từ (đường cảm ứng từ), phát biểu nào sau đây là <strong>sai</strong>?",
    "svg": null,
    "options": [
      "Nơi nào các đường cảm ứng từ đồng dạng với nhau thì tại đó có từ trường đều.",
      "Tập hợp các đường cảm ứng từ cho ta hình ảnh trực quan về sự phân bố của từ trường trong không gian.",
      "Độ lớn của vectơ cảm ứng từ tỉ lệ thuận với mật độ đường cảm ứng từ tại vùng không gian đang khảo sát.",
      "Đường cảm ứng từ là đường cong mà tiếp tuyến với nó tại mỗi điểm trùng với phương của vectơ cảm ứng từ tại điểm đó."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Từ trường đều là từ trường mà vectơ $\\vec{B}$ giống nhau tại mọi điểm cả về phương, chiều và độ lớn, nên đường sức của từ trường đều bắt buộc phải là những <strong>đường thẳng song song, cùng chiều và cách đều nhau</strong>. Các đường cong <em>đồng dạng</em> với nhau (ví dụ các đường tròn đồng tâm bao quanh một dây dẫn thẳng dài mang dòng điện) có phương tiếp tuyến thay đổi liên tục và độ lớn $B \\propto 1/r$ giảm dần nên hoàn toàn <strong>không phải từ trường đều</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Thấy từ \"đồng dạng\" (hình học đồng dạng như các vòng tròn đồng tâm) đánh đồng với \"từ trường đều\" $\\Rightarrow$ khoanh <strong>SAI</strong> ngay lập tức!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Bẫy ngôn từ cực thâm của đề K21: sinh viên đọc lướt \"đồng dạng\" dễ nhầm thành \"đồng nhất / song song cách đều\". Ba phát biểu còn lại về ý nghĩa trực quan, quy ước mật độ đường sức tỉ lệ với $B$, và định nghĩa tiếp tuyến của đường sức từ đều là các tính chất chuẩn sách giáo khoa."
    }
  },
  {
    "id": "ch8-06",
    "chapter": 8,
    "topic": "Định luật Biot–Savart–Laplace (Biểu thức vectơ & Quy tắc B = 0)",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Halliday & Lương Duyên Bình)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét phần tử dòng điện $I\\,d\\vec{l}$ đặt trong môi trường đồng chất đẳng hướng có độ từ thẩm $\\mu$. Gọi $\\vec{r}$ là vectơ hướng từ phần tử dòng điện $I\\,d\\vec{l}$ đến điểm khảo sát $M$ (độ lớn $r = |\\vec{r}|$). Biểu thức vectơ đúng của Định luật Biot–Savart–Laplace là:",
    "svg": null,
    "options": [
      "$d\\vec{B} = \\dfrac{\\mu_0 \\mu}{4\\pi} \\dfrac{I\\,d\\vec{l} \\cdot \\vec{r}}{r^3}$",
      "$d\\vec{B} = \\dfrac{\\mu_0 \\mu}{4\\pi} \\dfrac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}$",
      "$d\\vec{B} = \\dfrac{\\mu_0 \\mu}{4\\pi} \\dfrac{I\\,d\\vec{l} \\times \\vec{r}}{r^2}$",
      "$d\\vec{B} = \\dfrac{\\mu_0 \\mu}{4\\pi} \\dfrac{I\\,\\vec{r} \\times d\\vec{l}}{r^3}$"
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo Định luật Biot–Savart–Laplace, $d\\vec{B} = \\dfrac{\\mu_0 \\mu}{4\\pi}\\dfrac{I\\,d\\vec{l}\\times\\vec{e}_r}{r^2}$ với vectơ đơn vị $\\vec{e}_r = \\dfrac{\\vec{r}}{r}$. Khi viết theo vectơ $\\vec{r}$ (có độ lớn $r$), mẫu số bắt buộc là <strong>$r^3$</strong>: $d\\vec{B} = \\dfrac{\\mu_0 \\mu}{4\\pi}\\dfrac{I\\,d\\vec{l}\\times\\vec{r}}{r^3}$. Hệ quả cực quan trọng: nếu điểm $M$ nằm trên đường thẳng kéo dài của một đoạn dây thẳng thì $d\\vec{l} \\parallel \\vec{r} \\implies d\\vec{l}\\times\\vec{r} = \\vec{0} \\implies \\vec{B} = \\vec{0}$.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Kiểm tra 3 bước: (1) tích <strong>có hướng</strong> ($\\times$); (2) thứ tự <strong>$d\\vec{l}$ trước, $\\vec{r}$ sau</strong>; (3) tử có $\\vec{r}$ thì mẫu phải là <strong>$r^3$</strong> (để thứ nguyên rút gọn còn $1/r^2$)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Biểu thức mẫu $r^2$ đi kèm tử $\\vec{r}$ sai thứ nguyên (chỉ đúng nếu tử là vectơ đơn vị $\\vec{e}_r$). Biểu thức $\\vec{r}\\times d\\vec{l}$ bị đảo thứ tự tích có hướng nên ngược dấu hoàn toàn. Biểu thức dùng tích vô hướng $d\\vec{l}\\cdot\\vec{r}$ cho ra đại lượng vô hướng chứ không phải vectơ $d\\vec{B}$."
    }
  },
  {
    "id": "ch8-07",
    "chapter": 8,
    "topic": "Đoạn dây thẳng hữu hạn & Mẹo dấu góc θ₁, θ₂",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Biot–Savart & Quy tắc lệch chân vuông góc)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một đoạn dây dẫn thẳng hữu hạn $AB$ đặt trong không khí mang dòng điện không đổi $I$ chạy từ $A$ đến $B$. Điểm $M$ nằm cách đường thẳng chứa $AB$ một khoảng $MH = h$, trong đó chân đường vuông góc $H$ <strong>nằm ngoài đoạn $AB$ và lệch về phía đầu $A$</strong> như hình vẽ (với $\\theta_1 = \\widehat{HMA}$, $\\theta_2 = \\widehat{HMB}$ và $0 < \\theta_1 < \\theta_2 < 90^\\circ$). Độ lớn và chiều của cảm ứng từ tại $M$ là:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><text x='180' y='20' font-size='12.5' fill='#666666' text-anchor='middle'>Chân đường vuông góc H nằm ngoài AB, lệch về phía A</text><line x1='38' y1='178' x2='152' y2='178' stroke='#666666' stroke-width='1.4' stroke-dasharray='5,4'/><line x1='152' y1='178' x2='318' y2='178' stroke='#1f4e8c' stroke-width='3.2'/><polygon points='244.0,178.0 234.9,182.1 234.9,173.9' fill='#1f4e8c'/><line x1='74' y1='46' x2='74' y2='178' stroke='#666666' stroke-width='1.5' stroke-dasharray='4,3'/><polyline points='74,167 85,167 85,178' fill='none' stroke='#666666' stroke-width='1.2'/><line x1='74' y1='46' x2='152' y2='178' stroke='#147d7d' stroke-width='1.7'/><line x1='74' y1='46' x2='318' y2='178' stroke='#c00000' stroke-width='1.7'/><path d='M 74,88 A 42,42 0 0,0 95.3,82.2' fill='none' stroke='#147d7d' stroke-width='1.8'/><path d='M 74,110 A 64,64 0 0,0 130.3,76.4' fill='none' stroke='#c00000' stroke-width='1.8'/><circle cx='74' cy='46' r='3.5' fill='#1a1a1a'/><circle cx='74' cy='178' r='3' fill='#666666'/><circle cx='152' cy='178' r='3.5' fill='#1f4e8c'/><circle cx='318' cy='178' r='3.5' fill='#1f4e8c'/><text x='62' y='40' font-size='15' font-weight='bold' font-style='italic' fill='#1a1a1a'>M</text><text x='68' y='199' font-size='14' font-style='italic' fill='#666666'>H</text><text x='56' y='120' font-size='15' font-style='italic' fill='#666666'>h</text><text x='146' y='200' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>A</text><text x='312' y='200' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>B</text><text x='232' y='166' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text><text x='78' y='104' font-size='13' font-style='italic' fill='#147d7d'>θ₁</text><text x='122' y='98' font-size='13' font-style='italic' fill='#c00000'>θ₂</text></svg>",
    "options": [
      "$B = \\dfrac{\\mu_0 I}{4\\pi h}(\\sin\\theta_2 - \\sin\\theta_1)$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$).",
      "$B = \\dfrac{\\mu_0 I}{4\\pi h}(\\cos\\theta_2 - \\cos\\theta_1)$, hướng ra khỏi mặt phẳng hình vẽ ($\\odot$).",
      "$B = \\dfrac{\\mu_0 I}{4\\pi h}(\\sin\\theta_2 - \\sin\\theta_1)$, hướng ra khỏi mặt phẳng hình vẽ ($\\odot$).",
      "$B = \\dfrac{\\mu_0 I}{4\\pi h}(\\sin\\theta_2 + \\sin\\theta_1)$, hướng ra khỏi mặt phẳng hình vẽ ($\\odot$)."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Dùng nguyên lý chồng chất, đoạn dây $AB$ bằng hiệu của đoạn $HB$ trừ đi đoạn $HA$ (cả hai đều có một đầu tại chân đường vuông góc $H$): $B_{AB} = B_{HB} - B_{HA} = \\dfrac{\\mu_0 I}{4\\pi h}\\sin\\theta_2 - \\dfrac{\\mu_0 I}{4\\pi h}\\sin\\theta_1 = \\dfrac{\\mu_0 I}{4\\pi h}(\\sin\\theta_2 - \\sin\\theta_1)$. Áp dụng quy tắc nắm tay phải: ngón cái chỉ từ $A \\to B$ (sang phải), 4 ngón tay phía trên dây (tại $M$) hướng <strong>đi ra khỏi trang giấy ($\\odot$)</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Khắc cốt quy tắc PH1003 cho góc lập với đường vuông góc $MH$: <strong>\"Lệch về phía nào thì dấu âm ở đầu đó!\"</strong> Chân $H$ nằm trong $AB \\to \\sin\\theta_1 + \\sin\\theta_2$; lệch phía $A \\to \\sin\\theta_2 - \\sin\\theta_1$; lệch phía $B \\to \\sin\\theta_1 - \\sin\\theta_2$.",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Công thức cộng $(\\sin\\theta_2 + \\sin\\theta_1)$ chỉ đúng khi chân vuông góc $H$ nằm <em>giữa</em> đoạn $AB$. Công thức dùng $\\cos\\theta$ là bẫy nhầm góc: chỉ dùng $\\cos\\alpha_1 - \\cos\\alpha_2$ nếu $\\alpha_1, \\alpha_2$ là hai góc lập với <em>chính sợi dây</em> chứ không phải với đường vuông góc $MH$ (kiểm tra giới hạn $A \\to B \\Rightarrow \\theta_1 \\to \\theta_2$: cả hai đều tiến về $0$, nhưng thử dây dài vô hạn $\\theta_1=0, \\theta_2=90^\\circ$ thì chỉ $\\sin$ mới ra $\\frac{\\mu_0 I}{4\\pi h}$!)."
    }
  },
  {
    "id": "ch8-08",
    "chapter": 8,
    "topic": "Cung tròn góc α (rad) & Quy tắc đoạn thẳng kéo dài qua tâm O",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Cung tròn góc α rad & Đoạn xuyên tâm)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một dây dẫn đặt trong không khí mang dòng điện không đổi $I$ gồm hai đoạn thẳng dài hữu hạn nằm dọc theo các tia xuất phát từ tâm $O$, nối liền với một cung tròn bán kính $R$ chắn góc ở tâm $\\alpha$ (tính bằng <strong>radian</strong>) như hình vẽ. Độ lớn và chiều của cảm ứng từ tại tâm $O$ là:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><text x='180' y='20' font-size='12.5' fill='#666666' text-anchor='middle'>Hai đoạn dây thẳng có đường kéo dài đi qua tâm O</text><line x1='76' y1='174' x2='140.2' y2='102.7' stroke='#666666' stroke-width='1.3' stroke-dasharray='5,4'/><line x1='76' y1='174' x2='172' y2='174' stroke='#666666' stroke-width='1.3' stroke-dasharray='5,4'/><line x1='140.2' y1='102.7' x2='196.4' y2='40.2' stroke='#1f4e8c' stroke-width='2.8'/><polygon points='166.0,74.0 168.9,65.0 174.7,70.1' fill='#1f4e8c'/><line x1='172' y1='174' x2='308' y2='174' stroke='#1f4e8c' stroke-width='2.8'/><polygon points='252.0,174.0 243.3,177.9 243.3,170.1' fill='#1f4e8c'/><path d='M 140.2,102.7 A 96,96 0 0,1 172,174' fill='none' stroke='#c00000' stroke-width='3.2'/><polygon points='163.7,135.0 156.6,128.7 163.7,125.5' fill='#c00000'/><path d='M 114,174 A 38,38 0 0,0 101.4,145.8' fill='none' stroke='#147d7d' stroke-width='1.8'/><circle cx='76' cy='174' r='4' fill='#1a1a1a'/><text x='59' y='186' font-size='15' font-weight='bold' font-style='italic' fill='#1a1a1a'>O</text><text x='120' y='162' font-size='15' font-style='italic' fill='#147d7d'>α</text><text x='104' y='128' font-size='14' font-style='italic' fill='#666666'>R</text><text x='186' y='78' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text><text x='246' y='196' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text><text x='182' y='136' font-size='13' font-weight='bold' fill='#c00000'>Cung tròn (R, α rad)</text></svg>",
    "options": [
      "$B_O = \\dfrac{\\mu_0 I}{4\\pi R}\\,\\alpha + \\dfrac{\\mu_0 I}{2\\pi R}$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$).",
      "$B_O = \\dfrac{\\mu_0 I}{4\\pi R}\\,\\alpha$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$).",
      "$B_O = \\dfrac{\\mu_0 I}{4\\pi R}$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$).",
      "$B_O = \\dfrac{\\mu_0 I}{2\\pi R}\\,\\alpha$, hướng ra khỏi mặt phẳng hình vẽ ($\\odot$)."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Hai đoạn dây thẳng đều có <strong>đường kéo dài đi qua tâm $O$</strong> nên $d\\vec{l}\\times\\vec{r} = \\vec{0} \\implies B_{\\text{thẳng}} = 0$. Toàn bộ từ trường tại $O$ chỉ do cung tròn bán kính $R$, góc ở tâm $\\alpha$ (rad) gây ra: $B_O = \\dfrac{\\mu_0 I}{4\\pi R}\\alpha$. Vì dòng điện chạy dọc cung tròn theo chiều <strong>cùng chiều kim đồng hồ</strong>, theo quy tắc nắm tay phải, $\\vec{B}_O$ hướng <strong>vào trong mặt phẳng hình vẽ ($\\otimes$)</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Thử giới hạn kiểm chứng tức thì: cả vòng tròn ($\\alpha = 2\\pi$) phải ra $B = \\dfrac{\\mu_0 I}{2R}$! Thay $\\alpha = 2\\pi$ vào $\\dfrac{\\mu_0 I}{4\\pi R}\\alpha = \\dfrac{\\mu_0 I}{2R}$ $\\Rightarrow$ khớp tuyệt đối! (Nhớ đổi $\\alpha$ sang <strong>radian</strong>!)",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án $\\dfrac{\\mu_0 I}{4\\pi R}$ mắc đúng lỗi chép tay kinh điển là <strong>quên nhân góc $\\alpha$</strong> (chỉ đúng khi $\\alpha = 1\\ \\mathrm{rad}$). Phương án $\\dfrac{\\mu_0 I}{2\\pi R}\\alpha$ dư hệ số $2$ và ngược chiều. Phương án cộng thêm $\\dfrac{\\mu_0 I}{2\\pi R}$ mắc lỗi cộng nhầm hai đoạn thẳng có đường kéo dài đi qua $O$."
    }
  },
  {
    "id": "ch8-09",
    "chapter": 8,
    "topic": "Mạch dây kẹp tóc & Chồng chất hai cung bán tròn đối xứng",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K19 – Mã 2227 (Câu 39)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Cho dây dẫn đồng chất, tiết diện đều, dài vô hạn được uốn thành mạch điện như hình vẽ: nhánh vào dài vô hạn tiếp tuyến với vòng tròn bán kính $R$ tại đầu trái đường kính ngang, sau đó tách đôi thành hai cung bán tròn giống nhau ghép song song, rồi gộp lại thành nhánh ra dài vô hạn nằm dọc theo đường kính ngang đi qua tâm $O$. Khi dòng điện tổng trong mạch là $I$, độ lớn và chiều của vectơ cường độ từ trường $\\vec{H}$ tại tâm $O$ là:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><line x1='86' y1='106' x2='244' y2='106' stroke='#666666' stroke-width='1.3' stroke-dasharray='5,4'/><circle cx='168' cy='106' r='62' fill='none' stroke='#1f4e8c' stroke-width='2.8'/><line x1='106' y1='206' x2='106' y2='106' stroke='#1f4e8c' stroke-width='2.8'/><polygon points='106.0,152.0 109.9,160.7 102.1,160.7' fill='#1f4e8c'/><line x1='230' y1='106' x2='330' y2='106' stroke='#1f4e8c' stroke-width='2.8'/><polygon points='290.0,106.0 281.3,109.9 281.3,102.1' fill='#1f4e8c'/><polygon points='174.0,44.0 165.8,47.7 165.8,40.3' fill='#147d7d'/><polygon points='174.0,168.0 165.8,171.7 165.8,164.3' fill='#c00000'/><circle cx='168' cy='106' r='4' fill='#1a1a1a'/><line x1='168' y1='106' x2='211.8' y2='62.2' stroke='#666666' stroke-width='1.3'/><text x='159' y='95' font-size='15' font-weight='bold' font-style='italic' fill='#1a1a1a'>O</text><text x='182' y='78' font-size='14' font-style='italic' fill='#666666'>R</text><text x='86' y='162' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text><text x='89' y='206' font-size='15' fill='#666666'>∞</text><text x='278' y='94' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text><text x='320' y='95' font-size='15' fill='#666666'>∞</text><text x='168' y='28' font-size='13' fill='#147d7d' text-anchor='middle'>I/2 (nửa trên)</text><text x='168' y='192' font-size='13' fill='#c00000' text-anchor='middle'>I/2 (nửa dưới)</text></svg>",
    "options": [
      "$\\dfrac{I}{R}\\left(\\dfrac{1}{4\\pi} + \\dfrac{1}{2}\\right)$, hướng ra khỏi mặt phẳng trang giấy ($\\odot$).",
      "$\\dfrac{I}{4\\pi R}$, hướng vào trong mặt phẳng trang giấy ($\\otimes$).",
      "$\\dfrac{I}{4\\pi R}$, hướng ra khỏi mặt phẳng trang giấy ($\\odot$).",
      "$\\dfrac{I}{R}\\left(\\dfrac{1}{4\\pi} + \\dfrac{1}{2}\\right)$, hướng vào trong mặt phẳng trang giấy ($\\otimes$)."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Tách mạch điện thành 3 phần chồng chất tại $O$:<br>1. <strong>Nhánh thẳng vào bán vô hạn</strong> (tiếp tuyến bên trái, đầu mút nằm trên đường vuông góc qua $O$, cách $O$ khoảng $R$): gây ra $H_1 = \\dfrac{I}{4\\pi R}$, chiều <strong>vào trong trang giấy ($\\otimes$)</strong>.<br>2. <strong>Hai nửa vòng tròn đối xứng:</strong> do dây đồng chất tiết diện đều nên dòng $I$ chia đều thành $I/2$ ở nửa trên (cùng chiều KĐH $\\to \\otimes$) và $I/2$ ở nửa dưới (ngược chiều KĐH $\\to \\odot$) $\\implies \\vec{H}_{\\text{trên}} + \\vec{H}_{\\text{dưới}} = \\vec{0}$ (triệt tiêu hoàn toàn!).<br>3. <strong>Nhánh thẳng ra bán vô hạn</strong> nằm trên đường thẳng kéo dài đi qua $O \\implies H_2 = 0$.<br>Suy ra $H_O = \\dfrac{I}{4\\pi R}$, hướng vào trong trang giấy ($\\otimes$).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Chia đôi đối xứng qua vòng tròn $\\Rightarrow H_{\\text{vòng}} = 0$ (giống hệt Câu 21 mẫu K23!); nhánh ra qua tâm $O \\Rightarrow 0$; chỉ còn đúng 1 nửa dây thẳng bán vô hạn $\\dfrac{I}{4\\pi R}$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án cộng thêm $\\dfrac{1}{2}$ (tức $\\dfrac{I}{2R}$) là cái bẫy cực nặng dành cho bạn nào tưởng dòng $I$ chạy trọn một vòng tròn khép kín mà không để ý dòng rẽ làm hai nhánh đối xứng ngược chiều triệt tiêu nhau. Phương án hướng ra ($\\odot$) nhầm chiều quy tắc nắm tay phải của nhánh thẳng đi lên phía bên trái tâm $O$."
    }
  },
  {
    "id": "ch8-10",
    "chapter": 8,
    "topic": "Triệt tiêu từ trường của hai dòng điện thẳng dài song song",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề mẫu CK PH1003 K23 (Câu 18)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Hình vẽ biểu diễn tiết diện hai dây dẫn thẳng dài song song vuông góc với mặt phẳng trang giấy, trong đó dòng điện $I_1$ hướng <strong>đi ra khỏi mặt phẳng hình vẽ ($\\odot$)</strong>. Điểm $M$ nằm trên đường thẳng nối hai dây, ở phía ngoài bên trái gần $I_1$ hơn so với $I_2$. Biết tổng cảm ứng từ do hai dòng điện gây ra tại điểm $M$ bằng $0$. Phát biểu nào sau đây là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><text x='180' y='34' font-size='13' fill='#666666' text-anchor='middle'>Tổng cảm ứng từ tại điểm M bằng 0 (r₁ &lt; r₂)</text><line x1='34' y1='112' x2='326' y2='112' stroke='#666666' stroke-width='1.5'/><circle cx='88' cy='112' r='4.5' fill='#1a1a1a'/><circle cx='184' cy='112' r='14' fill='#eef4fb' stroke='#1f4e8c' stroke-width='2.4'/><circle cx='184' cy='112' r='3.8' fill='#1f4e8c'/><circle cx='280' cy='112' r='14' fill='#f8fafc' stroke='#147d7d' stroke-width='2.4'/><text x='280' y='117' font-size='16' font-weight='bold' fill='#147d7d' text-anchor='middle'>?</text><text x='88' y='92' font-size='16' font-weight='bold' font-style='italic' fill='#1a1a1a' text-anchor='middle'>M</text><text x='184' y='84' font-size='16' font-weight='bold' font-style='italic' fill='#1f4e8c' text-anchor='middle'>I₁ (⊙)</text><text x='280' y='84' font-size='16' font-weight='bold' font-style='italic' fill='#147d7d' text-anchor='middle'>I₂</text><line x1='88' y1='154' x2='184' y2='154' stroke='#666666' stroke-width='1.2'/><line x1='88' y1='149' x2='88' y2='159' stroke='#666666' stroke-width='1.2'/><line x1='184' y1='149' x2='184' y2='159' stroke='#666666' stroke-width='1.2'/><text x='136' y='172' font-size='13.5' font-style='italic' fill='#666666' text-anchor='middle'>r₁</text><line x1='88' y1='186' x2='280' y2='186' stroke='#666666' stroke-width='1.2'/><line x1='88' y1='181' x2='88' y2='191' stroke='#666666' stroke-width='1.2'/><line x1='280' y1='181' x2='280' y2='191' stroke='#666666' stroke-width='1.2'/><text x='184' y='204' font-size='13.5' font-style='italic' fill='#666666' text-anchor='middle'>r₂</text></svg>",
    "options": [
      "$I_2$ đi ra khỏi mặt phẳng hình vẽ ($\\odot$) và $I_2 > I_1$.",
      "$I_2$ đi ra khỏi mặt phẳng hình vẽ ($\\odot$) và $I_2 < I_1$.",
      "$I_2$ đi vào mặt phẳng hình vẽ ($\\otimes$) và $I_2 > I_1$.",
      "$I_2$ đi vào mặt phẳng hình vẽ ($\\otimes$) và $I_2 < I_1$."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Để $\\vec{B}_1 + \\vec{B}_2 = \\vec{0}$ tại điểm $M$ nằm ngoài đoạn nối hai dây:<br>1. <strong>Về chiều:</strong> Tại $M$ (nằm bên trái cả $I_1$ lẫn $I_2$), dòng $I_1 (\\odot)$ gây ra $\\vec{B}_1$ hướng xuống dưới theo quy tắc nắm tay phải. Để $\\vec{B}_2$ hướng lên trên ngược chiều $\\vec{B}_1$, dòng $I_2$ bắt buộc phải ngược chiều $I_1$, tức <strong>đi vào mặt phẳng hình vẽ ($\\otimes$)</strong>.<br>2. <strong>Về độ lớn:</strong> $B_1 = B_2 \\iff \\dfrac{\\mu_0 I_1}{2\\pi r_1} = \\dfrac{\\mu_0 I_2}{2\\pi r_2} \\implies \\dfrac{I_2}{I_1} = \\dfrac{r_2}{r_1}$. Vì $M$ gần $I_1$ hơn nên $r_2 > r_1 \\implies I_2 > I_1$.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Điểm triệt tiêu $B = 0$ nằm <strong>NGOÀI</strong> đoạn nối 2 dây $\\implies$ 2 dòng điện <strong>NGƯỢC CHIỀU</strong> và điểm triệt tiêu luôn nằm <strong>gần dây có cường độ NHỎ HƠN</strong> ($r_1 < r_2 \\Rightarrow I_1 < I_2$)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Hai phương án chọn $I_2$ cùng chiều đi ra ($\\odot$) sai vì hai dòng cùng chiều chỉ có điểm triệt tiêu $B = 0$ nằm ở <em>giữa</em> hai dây. Phương án chọn $I_2 < I_1$ bị đảo ngược tỉ lệ thuận $I/r = \\text{const}$."
    }
  },
  {
    "id": "ch8-11",
    "chapter": 8,
    "topic": "Đĩa tròn tích điện âm quay đều — Bẫy đảo chiều dòng điện",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K19 – Mã 2227 (Câu 40)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Cho một đĩa tròn tâm $O$ tích điện đều với tổng điện tích là <strong>$Q < 0$</strong>, quay đều trong mặt phẳng $Oxy$ quanh trục đối xứng $Oz$. Khi nhìn từ một điểm trên chiều dương trục $Oz$ xuống mặt phẳng $Oxy$, ta thấy đĩa tròn quay <strong>theo chiều kim đồng hồ</strong>. Chiều của vectơ cảm ứng từ do đĩa tròn gây ra tại tâm $O$ là:",
    "svg": null,
    "options": [
      "Không có dòng điện dẫn nên không tồn tại từ trường tại tâm $O$.",
      "Không đủ dữ kiện để xác định chiều vì chưa biết mật độ điện tích mặt của đĩa.",
      "Hướng theo chiều dương trục $Oz$.",
      "Hướng theo chiều âm trục $Oz$."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Chiều quy ước của dòng điện trùng với chiều chuyển động của điện tích dương và <strong>ngược chiều chuyển động của điện tích âm</strong>. Vì đĩa mang điện tích âm ($Q < 0$) quay <strong>cùng chiều kim đồng hồ</strong> (nhìn từ $+Oz$), dòng điện tương đương chạy trên đĩa có chiều <strong>ngược chiều kim đồng hồ</strong>. Áp dụng quy tắc nắm tay phải (4 ngón khum ngược chiều KĐH trong mặt phẳng $Oxy$), ngón cái chỉ dọc theo <strong>chiều dương trục $Oz$</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Gặp bài toán vòng/đĩa mang điện quay hoặc chùm electron chuyển động tròn (giống SBT Ch. 8 Câu 19): kiểm tra ngay dấu $Q$! Nếu <strong>$Q < 0 \\implies$ ĐẢO NGƯỢC chiều quay</strong> để ra chiều dòng điện $I$, rồi mới nắm tay phải!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"theo chiều âm trục $Oz$\" là bẫy chí tử dành cho ai áp dụng thẳng bàn tay phải theo chiều quay mà quên điều kiện $Q < 0$. Phương án \"không có từ trường\" sai vì điện tích chuyển động luôn tạo ra dòng điện đối lưu sinh từ trường (độ lớn tại tâm đĩa $B_O = \\frac{1}{2}\\mu_0 |\\sigma| \\omega R$)."
    }
  },
  {
    "id": "ch8-12",
    "chapter": 8,
    "topic": "Ống dây Solenoid lý tưởng — Tính đều & Tính tĩnh của từ trường",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 3001 (Câu 35)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Từ trường bên trong một ống dây solenoid lý tưởng dài vô hạn là từ trường đều và có thể không tĩnh.",
      "Từ trường bên trong một ống dây solenoid lý tưởng dài vô hạn luôn luôn đều và luôn luôn tĩnh.",
      "Từ trường do một thanh nam châm tự nhiên sinh ra trong không gian xung quanh nó là từ trường đều.",
      "Nếu xét một mặt kín chứa nửa thanh nam châm ở bên trong và nửa còn lại thò ra ngoài mặt kín, từ thông qua mặt kín đó có thể khác $0$."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Trong lòng ống dây solenoid lý tưởng dài vô hạn, cảm ứng từ $B(t) = \\mu_0\\mu n I(t)$ có độ lớn và hướng như nhau tại mọi điểm bên trong lòng ống nên luôn là <strong>từ trường đều</strong> (đồng nhất về không gian). Tuy nhiên, nếu cường độ dòng điện $I(t)$ thay đổi theo thời gian (ví dụ dòng xoay chiều), độ lớn $B(t)$ biến thiên theo thời gian nên từ trường đó <strong>không còn là từ trường tĩnh</strong>!",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Phân biệt rạch ròi hai khái niệm: <strong>Đều</strong> = không đổi theo <em>vị trí không gian</em>; <strong>Tĩnh</strong> = không đổi theo <em>thời gian</em>. Trong Solenoid: luôn đều, nhưng chỉ tĩnh khi $I = \\text{const}$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án nói \"luôn đều và tĩnh\" bị sập bẫy đồng nhất khái niệm đều với tĩnh (cùng bẫy với K22 Mã 2001 Câu 35). Từ trường quanh thanh nam châm phân bố tỏa cong mạnh ở hai cực, yếu ở xa nên không đều. Mặt kín chứa nửa thanh nam châm vẫn có $\\Phi_B = 0$ theo Định lý Gauss từ trường vì đường sức đi xuyên qua cả lòng nam châm."
    }
  },
  {
    "id": "ch8-13",
    "chapter": 8,
    "topic": "Cảm ứng từ Solenoid độc lập với bán kính tiết diện",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K20 – Mã 3743 (Câu 11)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét hai ống dây solenoid lý tưởng đặt trong không khí mang cùng cường độ dòng điện $I$. Ống dây 2 có bán kính tiết diện gấp $2$ lần và số vòng dây quấn trên một đơn vị chiều dài gấp $6$ lần so với ống dây 1. Tỉ số độ lớn cảm ứng từ bên trong lòng hai ống dây $B_2 / B_1$ bằng:",
    "svg": null,
    "options": [
      "$\\dfrac{3}{2}$.",
      "$6$.",
      "$12$.",
      "$3$."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Cảm ứng từ bên trong lòng ống dây solenoid lý tưởng dài vô hạn là $B = \\mu_0 n I$, trong đó $n = N/L$ là số vòng dây trên một đơn vị chiều dài. Biểu thức này <strong>hoàn toàn không phụ thuộc vào bán kính tiết diện $R$</strong> của ống dây. Vì hai ống cùng $I$ và $n_2 = 6 n_1$, ta có ngay $\\dfrac{B_2}{B_1} = \\dfrac{n_2}{n_1} = 6$.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Trong công thức $B = \\mu_0 n I$ của Solenoid <strong>không có mặt bán kính $R$</strong>! Mọi dữ kiện về bán kính ống (gấp đôi, gấp ba) đều là nhiễu để bẫy!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Các đáp án $12$ ($6\\times 2$), $3$ ($6/2$) và $3/2$ ($6/2^2$) là các bẫy điển hình khi sinh viên tưởng lầm $B$ tỉ lệ thuận với $R$, tỉ lệ nghịch với $R$, hoặc tỉ lệ nghịch với diện tích tiết diện $\\pi R^2$. Lưu ý tương tự ở SBT Ch. 8 Câu 105: hai ống solenoid đồng trục khác bán kính nhưng cùng $n$ muốn triệt tiêu từ trường trong ống nhỏ chỉ cần dòng $I$ bằng nhau và ngược chiều."
    }
  },
  {
    "id": "ch8-14",
    "chapter": 8,
    "topic": "So sánh Solenoid (trong / ngoài / đầu ống) và Toroid",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Halliday – Solenoid & Toroid)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "So sánh từ trường của ống dây thẳng dài lý tưởng (Solenoid, mật độ vòng $n = N/L$) và ống dây hình xuyến lý tưởng (Toroid, tổng cộng $N$ vòng), cùng mang dòng điện không đổi $I$ trong chân không. Phát biểu nào sau đây là <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "Cả bên trong ống solenoid dài vô hạn lẫn bên trong lõi ống toroid, từ trường đều là từ trường đều có độ lớn $B = \\mu_0 n I$.",
      "Tại đầu mút của ống solenoid bán vô hạn cảm ứng từ vẫn bằng $\\mu_0 n I$, còn bên ngoài ống solenoid cảm ứng từ giảm tỉ lệ nghịch với khoảng cách $1/r$.",
      "Bên trong lõi toroid cảm ứng từ tỉ lệ thuận với $r$ ($B \\propto r$), còn bên ngoài lõi toroid cảm ứng từ khác $0$ và giảm theo $1/r$.",
      "Tại đầu mút của một ống solenoid bán vô hạn $B_{\\text{đầu}} = \\dfrac{1}{2}\\mu_0 n I$; còn bên trong lõi toroid cảm ứng từ không đều, giảm tỉ lệ nghịch với khoảng cách $r$ đến tâm xuyến theo quy luật $B = \\dfrac{\\mu_0 N I}{2\\pi r}$ và bằng $0$ ở bên ngoài lõi."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br>• <strong>Solenoid dài vô hạn:</strong> bên trong đều $B = \\mu_0 n I$, bên ngoài $B = 0$. Nếu cắt đôi ống vô hạn thành hai ống bán vô hạn, theo nguyên lý chồng chất tại mặt cắt đầu mút mỗi nửa đóng góp đúng một nửa: $B_{\\text{đầu}} = \\dfrac{1}{2}\\mu_0 n I$.<br>• <strong>Toroid ($N$ vòng):</strong> áp dụng Định lý Ampere cho vòng tròn đồng tâm bán kính $r$: bên trong lõi ($R_1 < r < R_2$) vòng Ampere ôm trọn $N$ dòng $I$ nên $B\\cdot 2\\pi r = \\mu_0 N I \\implies B = \\dfrac{\\mu_0 N I}{2\\pi r} \\propto 1/r$ (<strong>không đều</strong>, mạnh ở thành trong, yếu ở thành ngoài); ở miền $r < R_1$ (lỗ rỗng trung tâm, $I_{\\text{in}} = 0$) và miền $r > R_2$ (ngoài xuyến, $N$ dòng đi lên triệt tiêu $N$ dòng đi xuống $\\Rightarrow \\sum I_{\\text{in}} = 0$) đều có <strong>$B = 0$</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Solenoid: trong <strong>đều</strong> ($\\mu_0 n I$), đầu ống <strong>giảm một nửa</strong> ($\\frac{1}{2}\\mu_0 n I$), ngoài $= 0$. Toroid: trong <strong>không đều ($\\propto 1/r$)</strong>, cả trong lỗ lẫn ngoài xuyến đều $= 0$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Bẫy phổ biến nhất là nghĩ từ trường bên trong toroid cũng đều như solenoid — thực tế $B_{\\text{toroid}} \\propto 1/r$ giảm dần từ mép trong ra mép ngoài (chỉ coi gần đều khi độ dày lõi rất nhỏ so với bán kính xuyến). Ngoài ra nhớ ngay K23 Mẫu Câu 24: bên ngoài solenoid lý tưởng $B = 0$!"
    }
  },
  {
    "id": "ch8-15",
    "chapter": 8,
    "topic": "Định lý Ampere lưu số — Trường xoáy vs Trường thế",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 1001 (Câu 34) & Mã 3001 (Câu 34)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét lưu số của vectơ cảm ứng từ $\\displaystyle\\int \\vec{B}\\cdot d\\vec{l}$ và Định lý Ampere ($\\displaystyle\\oint_{(C)} \\vec{B}\\cdot d\\vec{l} = \\mu_0\\mu \\sum I_{\\text{in}}$). Phát biểu nào sau đây là <strong>sai</strong>?",
    "svg": null,
    "options": [
      "Lưu số của từ trường dọc theo một đường cong không phụ thuộc vào chiều đi khảo sát trên đường cong đó.",
      "Định lý Ampere về lưu số từ trường áp dụng cho mọi đường cong kín bất kỳ (không cần là đường sức từ hay mạch điện kín).",
      "Khác với điện trường tĩnh là trường thế ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$), từ trường tĩnh là trường xoáy nên lưu số qua một đường cong kín có thể bằng $0$ hoặc khác $0$.",
      "Lưu số của từ trường dọc theo một đường cong phụ thuộc vào độ lớn và hướng của vectơ cảm ứng từ tại mỗi điểm trên đường cong."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Khi đảo ngược chiều đi trên đường cong $(C)$, vectơ phần tử dịch chuyển $d\\vec{l}$ đổi thành $-d\\vec{l}$, làm tích vô hướng $\\vec{B}\\cdot d\\vec{l}$ đổi dấu tại mọi điểm $\\implies$ <strong>lưu số từ trường bị ĐỔI DẤU</strong>! Điều này khớp hoàn toàn với quy tắc cái đinh ốc của Định lý Ampere: đảo chiều đi trên $(C)$ làm chiều dương quy ước của dòng điện xuyên qua diện tích bị đảo ngược ($\\odot \\leftrightarrow \\otimes$).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Đảo chiều đi trên đường cong $(C)$ $\\implies$ lưu số <strong>đổi dấu</strong> ($\\oint_{-C} = -\\oint_{+C}$)! Và luôn nhớ: điện trường tĩnh = <strong>trường thế</strong> ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$), từ trường tĩnh = <strong>trường xoáy</strong> ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\mu \\sum I_{\\text{in}}$)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Sinh viên dễ nhầm từ tính chất \"độc lập hình dạng đường cong kín\" sang \"không phụ thuộc chiều đi\" — lưu số chỉ độc lập hình dạng khi tập dòng điện xuyên qua không đổi, nhưng <strong>đảo chiều đi thì chắc chắn đổi dấu</strong>! Ba phát biểu còn lại (khớp K22 Mã 1001 Q34 và Mã 3001 Q34) đều hoàn toàn chính xác."
    }
  },
  {
    "id": "ch8-16",
    "chapter": 8,
    "topic": "Định lý Ampere — Đường cong số 8 lồng kép (Winding Number)",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K20 – Mã 1132 (Câu 11)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Sáu dây dẫn thẳng dài vuông góc với mặt phẳng hình vẽ đặt trong chân không mang các dòng điện $I_1 (\\otimes)$, $I_2 (\\odot)$, $I_3 (\\otimes)$, $I_4 (\\odot)$, $I_5 (\\otimes)$ và $I_6 (\\odot)$. Đường cong kín liên tục $(C)$ tự cắt nhau thành hình số 8 có vòng lồng kép bên trái với chiều mũi tên như hình vẽ (vòng nhỏ bên trái và vòng lớn bên trái đều đi ngược chiều kim đồng hồ; vòng lớn bên phải đi cùng chiều kim đồng hồ; $I_4, I_5$ nằm ngoài $(C)$). Theo Định lý Ampere, lưu số $\\displaystyle\\oint_{(C)} \\vec{B}\\cdot d\\vec{l}$ có biểu thức là:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><circle cx='84' cy='108' r='42' fill='none' stroke='#1f4e8c' stroke-width='2.1'/><polygon points='80.0,66.0 87.8,62.5 87.8,69.5' fill='#1f4e8c'/><polygon points='88.0,150.0 80.2,153.5 80.2,146.5' fill='#1f4e8c'/><path d='M 122,28 A 80,80 0 0,0 122,188 L 244,28 A 80,80 0 0,1 244,188 L 122,28 Z' fill='none' stroke='#1f4e8c' stroke-width='2.4'/><polygon points='92.0,182.0 83.0,182.0 86.0,175.3' fill='#1f4e8c'/><polygon points='162.0,135.5 159.9,144.3 154.1,139.8' fill='#1f4e8c'/><polygon points='324.0,116.0 320.3,107.8 327.7,107.8' fill='#1f4e8c'/><polygon points='206.0,138.0 213.9,142.3 208.1,146.8' fill='#1f4e8c'/><circle cx='68' cy='96' r='10' fill='#fdf2f2' stroke='#c00000' stroke-width='1.8'/><path d='M 63.5,91.5 L 72.5,100.5 M 72.5,91.5 L 63.5,100.5' stroke='#c00000' stroke-width='1.8'/><text x='83' y='92' font-size='13' font-weight='bold' font-style='italic' fill='#c00000'>I₁</text><circle cx='96' cy='124' r='10' fill='#edf7f7' stroke='#147d7d' stroke-width='1.8'/><circle cx='96' cy='124' r='2.8' fill='#147d7d'/><text x='72' y='133' font-size='13' font-weight='bold' font-style='italic' fill='#147d7d'>I₂</text><circle cx='146' cy='108' r='10' fill='#fdf2f2' stroke='#c00000' stroke-width='1.8'/><path d='M 141.5,103.5 L 150.5,112.5 M 150.5,103.5 L 141.5,112.5' stroke='#c00000' stroke-width='1.8'/><text x='146' y='92' font-size='13' font-weight='bold' font-style='italic' fill='#c00000' text-anchor='middle'>I₃</text><circle cx='183' cy='50' r='10' fill='#f3f4f6' stroke='#666666' stroke-width='1.8'/><path d='M 178.5,45.5 L 187.5,54.5 M 187.5,45.5 L 178.5,54.5' stroke='#666666' stroke-width='1.8'/><text x='183' y='32' font-size='13' font-weight='bold' font-style='italic' fill='#666666' text-anchor='middle'>I₅</text><circle cx='183' cy='168' r='10' fill='#f3f4f6' stroke='#666666' stroke-width='1.8'/><circle cx='183' cy='168' r='2.8' fill='#666666'/><text x='183' y='195' font-size='13' font-weight='bold' font-style='italic' fill='#666666' text-anchor='middle'>I₄</text><circle cx='274' cy='108' r='10' fill='#edf7f7' stroke='#147d7d' stroke-width='1.8'/><circle cx='274' cy='108' r='2.8' fill='#147d7d'/><text x='274' y='134' font-size='13' font-weight='bold' font-style='italic' fill='#147d7d' text-anchor='middle'>I₆</text><text x='50' y='198' font-size='14' font-weight='bold' fill='#1f4e8c'>(C)</text></svg>",
    "options": [
      "$\\mu_0\\,(I_2 - I_1 - I_3 - I_6)$",
      "$\\mu_0\\,(2I_1 - 2I_2 + I_3 + I_6)$",
      "$\\mu_0\\,(2I_2 - 2I_1 - I_3 + I_6)$",
      "$\\mu_0\\,(2I_2 - 2I_1 - I_3 - I_6)$"
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Tách đường cong kín liên tục $(C)$ thành 3 vòng đơn theo đúng chiều mũi tên rồi cộng đại số (quy tắc số vòng quấn — Winding Number):<br>1. <strong>Vòng tròn nhỏ bên trái</strong> (ngược KĐH $\\implies$ chiều dương $\\odot$): bao $I_1(\\otimes), I_2(\\odot) \\implies +I_2 - I_1$.<br>2. <strong>Vòng lớn bên trái</strong> (ngược KĐH $\\implies$ chiều dương $\\odot$): bao $I_1(\\otimes), I_2(\\odot), I_3(\\otimes) \\implies +I_2 - I_1 - I_3$.<br>3. <strong>Vòng lớn bên phải</strong> (cùng KĐH $\\implies$ chiều dương $\\otimes$): chỉ bao $I_6(\\odot) \\implies -I_6$ (còn $I_4, I_5$ nằm hoàn toàn ngoài $(C)$ nên không đóng góp).<br>Cộng 3 vòng lại: $\\displaystyle\\oint_{(C)} \\vec{B}\\cdot d\\vec{l} = \\mu_0\\,(2I_2 - 2I_1 - I_3 - I_6)$.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Gặp đường cong Ampere lồng kép hoặc số 8: (1) dòng nào bị quấn <strong>$m$ vòng cùng chiều</strong> phải nhân hệ số <strong>$m$</strong> ($I_1, I_2$ nằm trong 2 vòng ngược KĐH $\\to$ nhân $2$!); (2) nhánh bên phải đổi sang cùng KĐH nên chiều dương đảo từ $\\odot$ sang $\\otimes$ ($I_6$ mang dấu <strong>$-$</strong>)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án thiếu hệ số $2$ ở $I_1, I_2$ (chỉ viết $I_2 - I_1 - I_3 - I_6$) là lỗi phổ biến nhất khi quên đếm vòng nhỏ lồng bên trong. Phương án $+I_6$ mắc lỗi áp chung quy ước $\\odot = +$ cho cả nhánh bên phải mà không để ý nhánh phải đi <em>thuận KĐH</em>. Phương án đảo dấu toàn bộ bị ngược quy tắc bàn tay phải."
    }
  },
  {
    "id": "ch8-17",
    "chapter": 8,
    "topic": "Định lý Ampere — Trụ đặc mật độ dòng không đều J = br",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K20 – Mã 2485 (Câu 20)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một hình trụ dẫn điện dài vô hạn, bán kính $R$ đặt trong không khí mang dòng điện $I$ chạy dọc theo trục. Biết mật độ dòng điện không đều mà biến thiên theo khoảng cách $r$ tính từ trục theo quy luật $J(r) = b\\,r$ (với $b$ là hằng số dương). Biểu thức đúng của <strong>lưu số vectơ cảm ứng từ</strong> gửi qua đường tròn đồng trục bán kính $r < R$ là:",
    "svg": null,
    "options": [
      "$\\dfrac{1}{2}\\,\\mu_0 b\\cdot \\pi r^2$",
      "$\\dfrac{1}{3}\\,\\mu_0 b\\cdot 2\\pi r^3$",
      "$\\mu_0 b\\cdot 2\\pi r^3$",
      "$\\mu_0 I\\,\\dfrac{r^2}{R^2}$"
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo Định lý Ampere, lưu số của $\\vec{B}$ qua đường tròn bán kính $r < R$ bằng $\\mu_0 I_{\\text{in}}$. Chia tiết diện tròn bán kính $r$ thành các vành khăn mỏng diện tích $dS = 2\\pi r'\\,dr'$:<br>$I_{\\text{in}} = \\displaystyle\\int_0^r J(r')\\,dS = \\int_0^r (b r')(2\\pi r'\\,dr') = 2\\pi b \\int_0^r r'^2\\,dr' = \\dfrac{2\\pi b r^3}{3}$.<br>Vậy $\\displaystyle\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{in}} = \\dfrac{1}{3}\\,\\mu_0 b\\cdot 2\\pi r^3$ (và suy ra cảm ứng từ bên trong $B(r) = \\dfrac{\\mu_0 b r^2}{3}$).",
      "shortcut": "<strong>Mẹo nhận diện nhanh (Lọc đáp án chữ trong 3 giây!):</strong> Kiểm tra thứ nguyên: $[b] = [J]/[r] = \\mathrm{A/m^3} \\implies [\\mu_0 I_{\\text{in}}] = \\mu_0 [b] [L]^3$ (loại ngay các đáp án bậc $r^2$!). Vì $J(r') \\le br$ trên $[0, r]$, ta phải có $I_{\\text{in}} < (br)(\\pi r^2) = \\pi b r^3$, loại ngay $2\\pi \\mu_0 b r^3$ $\\Rightarrow$ duy nhất $\\dfrac{1}{3}\\mu_0 b\\cdot 2\\pi r^3$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án $\\mu_0 I\\frac{r^2}{R^2}$ là đáp án của trường hợp mật độ dòng <strong>phân bố đều</strong> $J = \\text{const}$ (trúng bẫy Đề K20 Mã 3743 Câu 1!). Phương án $\\mu_0 b\\cdot 2\\pi r^3$ quên hệ số $1/3$ khi lấy nguyên hàm $\\int r'^2 dr' = r^3/3$. Phương án bậc $r^2$ sai thứ nguyên hoàn toàn."
    }
  },
  {
    "id": "ch8-18",
    "chapter": 8,
    "topic": "Đồ thị B(r) dây trụ đặc dòng đều vs ống trụ rỗng thành mỏng",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Định lý Ampere & Đồ thị B(r))",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét hai dây dẫn thẳng dài vô hạn cùng bán kính $R$ và cùng mang tổng dòng điện không đổi $I$: (I) một <strong>dây trụ đặc</strong> có mật độ dòng phân bố đều trên toàn bộ tiết diện; (II) một <strong>ống trụ rỗng thành mỏng</strong> có dòng điện phân bố đều trên lớp vỏ mặt trụ. Trong 4 đồ thị ở hình vẽ, cặp đồ thị nào biểu diễn đúng sự phụ thuộc của độ lớn cảm ứng từ $B(r)$ theo khoảng cách $r$ tính từ trục đối xứng lần lượt cho (I) và (II)?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><line x1='24' y1='90' x2='24' y2='18' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='24.0,16.0 26.4,21.5 21.6,21.5' fill='#1a1a1a'/><line x1='24' y1='90' x2='156' y2='90' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='158.0,90.0 152.5,92.4 152.5,87.6' fill='#1a1a1a'/><text x='12' y='26' font-size='12' font-style='italic' fill='#1a1a1a'>B</text><text x='162' y='94' font-size='12' font-style='italic' fill='#1a1a1a'>r</text><line x1='72' y1='32' x2='72' y2='90' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><text x='68' y='103' font-size='11.5' font-style='italic' fill='#1a1a1a'>R</text><line x1='24' y1='90' x2='72' y2='32' stroke='#1f4e8c' stroke-width='2.4'/><path d='M 72,32 Q 92,68 148,80' fill='none' stroke='#1f4e8c' stroke-width='2.4'/><text x='136' y='28' font-size='13' font-weight='bold' fill='#1f4e8c'>(1)</text><line x1='202' y1='90' x2='202' y2='18' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='202.0,16.0 204.4,21.5 199.6,21.5' fill='#1a1a1a'/><line x1='202' y1='90' x2='334' y2='90' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='336.0,90.0 330.5,92.4 330.5,87.6' fill='#1a1a1a'/><text x='190' y='26' font-size='12' font-style='italic' fill='#1a1a1a'>B</text><text x='340' y='94' font-size='12' font-style='italic' fill='#1a1a1a'>r</text><line x1='250' y1='32' x2='250' y2='90' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><text x='246' y='103' font-size='11.5' font-style='italic' fill='#1a1a1a'>R</text><line x1='202' y1='90' x2='249' y2='90' stroke='#147d7d' stroke-width='3'/><circle cx='250' cy='90' r='2.6' fill='#ffffff' stroke='#147d7d' stroke-width='1.5'/><circle cx='250' cy='32' r='2.6' fill='#147d7d'/><path d='M 250,32 Q 270,68 326,80' fill='none' stroke='#147d7d' stroke-width='2.4'/><text x='314' y='28' font-size='13' font-weight='bold' fill='#147d7d'>(2)</text><line x1='24' y1='198' x2='24' y2='126' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='24.0,124.0 26.4,129.5 21.6,129.5' fill='#1a1a1a'/><line x1='24' y1='198' x2='156' y2='198' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='158.0,198.0 152.5,200.4 152.5,195.6' fill='#1a1a1a'/><text x='12' y='134' font-size='12' font-style='italic' fill='#1a1a1a'>B</text><text x='162' y='202' font-size='12' font-style='italic' fill='#1a1a1a'>r</text><line x1='72' y1='140' x2='72' y2='198' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><text x='68' y='211' font-size='11.5' font-style='italic' fill='#1a1a1a'>R</text><line x1='24' y1='142' x2='72' y2='142' stroke='#c00000' stroke-width='2.4'/><path d='M 72,142 Q 92,176 148,188' fill='none' stroke='#c00000' stroke-width='2.4'/><text x='136' y='136' font-size='13' font-weight='bold' fill='#c00000'>(3)</text><line x1='202' y1='198' x2='202' y2='126' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='202.0,124.0 204.4,129.5 199.6,129.5' fill='#1a1a1a'/><line x1='202' y1='198' x2='334' y2='198' stroke='#1a1a1a' stroke-width='1.3'/><polygon points='336.0,198.0 330.5,200.4 330.5,195.6' fill='#1a1a1a'/><text x='190' y='134' font-size='12' font-style='italic' fill='#1a1a1a'>B</text><text x='340' y='202' font-size='12' font-style='italic' fill='#1a1a1a'>r</text><line x1='250' y1='140' x2='250' y2='198' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><text x='246' y='211' font-size='11.5' font-style='italic' fill='#1a1a1a'>R</text><path d='M 202,198 Q 236,192 250,146' fill='none' stroke='#666666' stroke-width='2.4'/><line x1='250' y1='146' x2='324' y2='146' stroke='#666666' stroke-width='2.4'/><text x='314' y='136' font-size='13' font-weight='bold' fill='#666666'>(4)</text></svg>",
    "options": [
      "Đồ thị (2) cho dây trụ đặc và đồ thị (1) cho ống trụ rỗng.",
      "Đồ thị (1) cho dây trụ đặc và đồ thị (3) cho ống trụ rỗng.",
      "Đồ thị (1) cho dây trụ đặc và đồ thị (2) cho ống trụ rỗng.",
      "Đồ thị (3) cho dây trụ đặc và đồ thị (2) cho ống trụ rỗng."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Áp dụng Định lý Ampere $\\oint \\vec{B}\\cdot d\\vec{l} = B(2\\pi r) = \\mu_0 I_{\\text{in}}$:<br>• <strong>Dây trụ đặc dòng đều (I):</strong> khi $r < R$ thì $I_{\\text{in}} = I\\dfrac{r^2}{R^2} \\implies B = \\dfrac{\\mu_0 I r}{2\\pi R^2} \\propto r$ (tăng tuyến tính qua gốc $O$, đạt cực đại liên tục tại bề mặt $r = R$); khi $r \\ge R$ thì $I_{\\text{in}} = I \\implies B = \\dfrac{\\mu_0 I}{2\\pi r} \\propto 1/r$ $\\Rightarrow$ <strong>Đồ thị (1)</strong>.<br>• <strong>Ống trụ rỗng thành mỏng (II):</strong> khi $r < R$ không có dòng điện bên trong vòng Ampere ($I_{\\text{in}} = 0$) nên <strong>$B = 0$</strong> (khớp Đề K19 Mã 2227 Câu 22); tại $r = R$ đồ thị nhảy bậc lên cực đại rồi giảm theo $1/r$ ở miền $r > R$ $\\Rightarrow$ <strong>Đồ thị (2)</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> <strong>Trụ đặc</strong> = đường thẳng xiên lên ở trong ($B \\propto r$, đừng bao giờ quên biến $r$ trên tử!), rồi tụt $1/r$ ở ngoài; <strong>Ống rỗng</strong> = bẹp sát số $0$ ở trong, nhảy vọt ở $R$ rồi tụt $1/r$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Đồ thị (3) là bẫy cực thâm vì nó có dạng giống đồ thị <em>điện thế $V(r)$ của quả cầu dẫn</em> hoặc lỗi chép tay quên biến $r$ trong $B = \\frac{\\mu_0 I}{2\\pi R^2}$ (tưởng $B$ hằng số bên trong trụ đặc!). Đồ thị (4) sai vì bên ngoài dây dẫn $B$ phải giảm theo $1/r$ chứ không thể giữ hằng số."
    }
  },
  {
    "id": "ch8-19",
    "chapter": 8,
    "topic": "Ống trụ rỗng mang dòng & Điều kiện triệt tiêu từ trường ngoài",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Câu 38)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một hình trụ dẫn điện dài vô hạn, rỗng (bán kính trong $R_i$, bán kính ngoài $R_o$) có dòng điện $I$ phân bố đều trên phần tiết diện thành trụ. Người ta đặt thêm một sợi dây dẫn thẳng dài song song với trục hình trụ nằm ở bên trong phần lõi rỗng ($r < R_i$). Thực nghiệm đo thấy cảm ứng từ bằng $0$ tại <strong>mọi điểm bên ngoài</strong> hình trụ ($r > R_o$). Ta có thể kết luận gì về sợi dây dẫn đặt thêm?",
    "svg": null,
    "options": [
      "Sợi dây nằm đúng trên trục của hình trụ và mang dòng điện có cường độ $I$, cùng chiều với dòng điện trong hình trụ.",
      "Sợi dây có thể nằm ở bất kỳ vị trí nào trong phần rỗng và mang dòng điện $I$ cùng chiều với dòng điện trong hình trụ.",
      "Sợi dây nằm đúng trên trục của hình trụ và mang dòng điện có cường độ $I$, ngược chiều với dòng điện trong hình trụ.",
      "Sợi dây có thể nằm ở bất kỳ vị trí nào trong phần rỗng nhưng phải mang dòng điện $I$ ngược chiều với dòng điện trong hình trụ."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo nguyên lý chồng chất, ở miền bên ngoài ($r > R_o$), từ trường do ống trụ rỗng đối xứng trục sinh ra giống hệt một dây thẳng mang dòng $I$ đặt tại <strong>chính trục đối xứng</strong> của ống trụ: $\\vec{B}_{\\text{ống}}(\\vec{r})$ hướng theo tiếp tuyến vòng tròn tâm $O$. Để $\\vec{B}_{\\text{ống}} + \\vec{B}_{\\text{dây}} = \\vec{0}$ tại <strong>MỌI điểm</strong> bên ngoài ($r > R_o$), từ trường của sợi dây phải triệt tiêu hoàn toàn từ trường của dòng $I$ trên trục ở mọi vị trí $\\implies$ dây bắt buộc phải <strong>đặt trùng đúng trên trục hình trụ</strong> và mang dòng điện bằng đúng <strong>$I$ ngược chiều</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Nếu dây đặt <em>lệch trục</em> dù mang dòng $-I$, lưu số $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I - I) = 0$ đúng, nhưng tại từng điểm bên ngoài $r_{\\text{dây}} \\ne r_{\\text{trục}}$ nên $\\vec{B} \\ne \\vec{0}$! Muốn $\\vec{B} = \\vec{0}$ <strong>mọi nơi</strong> bên ngoài thì dây phải nằm <strong>đúng trên trục</strong>!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"ở bất kỳ vị trí nào trong phần rỗng, dòng $I$ ngược chiều\" là bẫy siêu sâu: nó đánh lừa sinh viên suy luận ngược sai từ $\\oint \\vec{B}\\cdot d\\vec{l} = 0 \\Rightarrow \\vec{B} = \\vec{0}$ (chỉ suy ra được khi hệ có tính đối xứng tròn đồng trục!). Hai phương án cùng chiều làm từ trường bên ngoài cộng tăng gấp đôi."
    }
  },
  {
    "id": "ch8-20",
    "chapter": 8,
    "topic": "Bẫy từ thông qua vòng dây lớn bọc ngoài ống Solenoid",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K20 – Mã 1132 (Câu 17) & K22 – Mã 1001 (Câu 32)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một vòng dây tròn phẳng bán kính $R$ được đặt đồng trục bọc bên ngoài một ống dây solenoid lý tưởng dài vô hạn có bán kính tiết diện $r$ ($r < R$), mật độ vòng dây $n$ và mang dòng điện không đổi $I$. Nếu thay vòng dây ngoài bằng một vòng dây khác đồng trục có bán kính lớn gấp đôi ($R' = 2R$, giữ nguyên ống solenoid), thì từ thông $\\Phi_B$ gửi qua vòng dây ngoài sẽ thay đổi như thế nào?",
    "svg": null,
    "options": [
      "Tăng lên $4$ lần vì diện tích hình tròn giới hạn bởi vòng dây tăng lên $4$ lần.",
      "Tăng lên $2$ lần vì chu vi vòng dây tăng lên $2$ lần.",
      "Giảm đi $4$ lần vì từ trường bên ngoài ống dây yếu dần theo $1/R^2$.",
      "Không đổi (vẫn bằng $\\Phi_B = \\mu_0 n I \\cdot \\pi r^2$)."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Bên trong ống solenoid lý tưởng có từ trường đều $B = \\mu_0 n I$, còn <strong>bên ngoài ống solenoid có $B = 0$</strong>. Do đó, dù vòng dây bọc bên ngoài có bán kính $R > r$ lớn đến đâu, phần diện tích hình vành khăn giữa $r$ và $R$ hoàn toàn không có đường sức từ đi qua! Toàn bộ từ thông gửi qua vòng dây ngoài chỉ bằng từ thông đi qua tiết diện lõi solenoid: $\\Phi_B = B\\cdot S_{\\text{sol}} = \\mu_0 n I \\cdot \\pi r^2$, <strong>hoàn toàn độc lập với $R$</strong> (miễn $R \\ge r$).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Gặp vòng dây lớn ($R$) bọc ngoài Solenoid nhỏ ($r$): <strong>gạch bỏ ngay bán kính $R$</strong>! Chỉ lấy diện tích lõi ống Solenoid $\\pi r^2$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Đây là một trong những câu bẫy hay ra nhất ở K20 (`1132 Q17`) và K22 (`1001 Q32`, `3001 Q36`). Chọn \"tăng 4 lần\" mắc đúng lỗi thay nhầm $S = \\pi R^2$ vào công thức $\\Phi_B = B S$ như thể từ trường đều phủ kín toàn bộ mặt phẳng."
    }
  },
  {
    "id": "ch8-21",
    "chapter": 8,
    "topic": "Hốc trụ rỗng lệch tâm trong dây dẫn đặc (Mẹo Purcell)",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Purcell – Nguyên lý chồng chất hốc trụ)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một dây dẫn trụ tròn đặc dài vô hạn có trục đi qua tâm $O_1$ mang dòng điện phân bố đều với mật độ $\\vec{J}$ hướng ra khỏi mặt phẳng hình vẽ ($\\odot$). Người ta khoét dọc theo dây một hốc trụ rỗng song song với trục, có tâm $O_2$ lệch sang phải so với $O_1$ một đoạn $\\overrightarrow{O_1 O_2}$ như hình vẽ (mật độ dòng $\\vec{J}$ ở phần thịt dẫn điện còn lại vẫn giữ đều). Cảm ứng từ tại mọi điểm bên trong hốc rỗng có tính chất nào sau đây?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><text x='180' y='18' font-size='12.5' fill='#666666' text-anchor='middle'>Mặt cắt dây trụ đặc mang dòng đều J (⊙) khoét hốc lệch tâm O₂</text><circle cx='172' cy='116' r='84' fill='#eef4fb' stroke='#1f4e8c' stroke-width='2.6'/><circle cx='214' cy='116' r='34' fill='#ffffff' stroke='#1f4e8c' stroke-width='2' stroke-dasharray='5,3'/><line x1='172' y1='116' x2='208' y2='116' stroke='#c00000' stroke-width='2.2'/><polygon points='212.0,116.0 204.2,119.5 204.2,112.5' fill='#c00000'/><circle cx='172' cy='116' r='3.3' fill='#1a1a1a'/><circle cx='214' cy='116' r='3' fill='#c00000'/><circle cx='116' cy='116' r='11' fill='#ffffff' stroke='#1f4e8c' stroke-width='1.8'/><circle cx='116' cy='116' r='3' fill='#1f4e8c'/><text x='116' y='144' font-size='14' font-weight='bold' font-style='italic' fill='#1f4e8c' text-anchor='middle'>J (⊙)</text><text x='155' y='134' font-size='14' font-weight='bold' font-style='italic' fill='#1a1a1a'>O₁</text><text x='220' y='111' font-size='14' font-weight='bold' font-style='italic' fill='#c00000'>O₂</text><text x='214' y='140' font-size='11.5' fill='#666666' text-anchor='middle'>Hốc rỗng</text><text x='192' y='105' font-size='12.5' font-style='italic' fill='#c00000' text-anchor='middle'>a</text></svg>",
    "options": [
      "Giảm tỉ lệ nghịch với khoảng cách tính từ tâm $O_1$ của dây trụ lớn.",
      "Là từ trường đều (không phụ thuộc vị trí điểm xét trong hốc), hướng thẳng đứng lên trên vuông góc với $\\overrightarrow{O_1 O_2}$ theo biểu thức $\\vec{B}_{\\text{hốc}} = \\dfrac{\\mu_0}{2}\\,\\vec{J}\\times\\overrightarrow{O_1 O_2}$.",
      "Bằng $0$ tại mọi điểm trong hốc rỗng vì trong hốc không có dòng điện chạy qua.",
      "Tăng tuyến tính theo khoảng cách tính từ tâm $O_2$ của hốc rỗng, bằng $0$ tại $O_2$."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Áp dụng nguyên lý chồng chất (tương tự bài toán hốc cầu điện môi ở Chương 6): xem dây khoét hốc là sự chồng chất của trụ đặc tâm $O_1$ mang $+\\vec{J}$ và trụ nhỏ tâm $O_2$ mang $-\\vec{J}$. Với mọi điểm $P$ bên trong hốc:<br>$\\vec{B}_1 = \\dfrac{\\mu_0}{2}\\vec{J}\\times\\overrightarrow{O_1 P}$, $\\quad \\vec{B}_2 = \\dfrac{\\mu_0}{2}(-\\vec{J})\\times\\overrightarrow{O_2 P}$.<br>Cộng hai vectơ: $\\vec{B}_{\\text{hốc}} = \\dfrac{\\mu_0}{2}\\vec{J}\\times(\\overrightarrow{O_1 P} - \\overrightarrow{O_2 P}) = \\dfrac{\\mu_0}{2}\\vec{J}\\times\\overrightarrow{O_1 O_2} = \\overrightarrow{\\text{const}}$.<br>Vì $\\vec{J}$ hướng ra ($\\odot$) và $\\overrightarrow{O_1 O_2}$ hướng sang phải, $\\vec{B}_{\\text{hốc}}$ là <strong>từ trường đều hướng thẳng đứng lên trên</strong>!",
      "shortcut": "<strong>Mẹo nhận diện nhanh (Hốc lệch tâm Purcell):</strong> Hốc cầu trong cầu điện môi đều $\\to \\vec{E}_{\\text{hốc}} = \\frac{\\rho}{3\\varepsilon_0}\\overrightarrow{O_1 O_2}$ đều; Hốc trụ trong trụ dòng đều $\\to \\vec{B}_{\\text{hốc}} = \\frac{\\mu_0}{2}\\vec{J}\\times\\overrightarrow{O_1 O_2}$ <strong>ĐỀU</strong>! Chỉ khi đồng tâm ($O_1 \\equiv O_2$) mới có $B = 0$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"bằng $0$ tại mọi điểm trong hốc\" chỉ đúng khi hốc nằm <strong>đồng tâm</strong> ($O_2 \\equiv O_1$, ống trụ rỗng đối xứng). Khi lệch tâm, đối xứng tròn bị phá vỡ nên $I_{\\text{in}} = 0$ KHÔNG suy ra $B = 0$!"
    }
  },
  {
    "id": "ch8-22",
    "chapter": 8,
    "topic": "Tương tác từ hai dây song song — Cùng chiều HÚT, Ngược chiều ĐẨY",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K20 – Mã 1132 (Câu 40) & HK171 (Câu 13)",
    "difficulty": "basic",
    "isTrap": true,
    "stem": "Hai sợi dây dẫn thẳng dài song song đặt gần nhau trong không khí, có dòng điện không đổi chạy qua. Kết luận nào sau đây là <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "Hai sợi dây không tương tác lực với nhau vì dây dẫn trung hòa về điện.",
      "Hai sợi dây hút nhau nếu hai dòng điện cùng chiều và đẩy nhau nếu hai dòng điện ngược chiều.",
      "Hai sợi dây đẩy nhau nếu hai dòng điện cùng chiều và hút nhau nếu hai dòng điện ngược chiều.",
      "Hai sợi dây luôn hút nhau bất kể chiều của hai dòng điện."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Dây 1 gây ra tại vị trí dây 2 từ trường $B_1 = \\dfrac{\\mu_0 I_1}{2\\pi d}$ vuông góc với dây 2. Áp dụng công thức lực Ampere $\\vec{F}_{12} = I_2\\vec{L}\\times\\vec{B}_1$, ta thu được độ lớn trên một đơn vị chiều dài $\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ và chiều lực hướng <strong>kéo hai dây lại gần (hút nhau)</strong> khi $I_1, I_2$ <strong>cùng chiều</strong>, còn <strong>đẩy ra xa</strong> khi $I_1, I_2$ <strong>ngược chiều</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Khắc cốt sự tương phản chí tử: <strong>Điện tích</strong>: cùng dấu ĐẨY, trái dấu HÚT; <strong>Dòng điện song song</strong>: <strong>CÙNG CHIỀU HÚT — NGƯỢC CHIỀU ĐẨY!</strong>",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"cùng chiều đẩy, ngược chiều hút\" là cái bẫy quen thuộc nhất do phản xạ nhầm với lực tĩnh điện Coulomb. Phương án \"luôn hút nhau\" sai vì đề K20 (`1132 Q40`) từng gài bẫy: nếu chưa cho biết chiều hai dòng điện thì không thể kết luận chắc chắn hút hay đẩy!"
    }
  },
  {
    "id": "ch8-23",
    "chapter": 8,
    "topic": "Tương tác giữa các vòng lò xo mang dòng điện không đổi",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K20 – Mã 1132 (Câu 12)",
    "difficulty": "basic",
    "isTrap": false,
    "stem": "Chọn phát biểu <strong>đúng</strong>. Khi cho một dòng điện không đổi chạy qua một lò xo kim loại mềm, dài và nhỏ (xem như một cuộn dây ống thẳng):",
    "svg": null,
    "options": [
      "Lò xo có xu hướng co ngắn lại do lực từ hút nhau giữa các vòng dây kế cận.",
      "Lò xo có xu hướng dãn dài ra do lực từ đẩy nhau giữa các vòng dây kế cận.",
      "Đường sức từ sát mặt ngoài của lò xo là các đường tròn đồng tâm bao quanh trục lò xo.",
      "Dòng điện không đổi chạy qua lò xo sẽ không tạo ra từ trường trong lòng lò xo."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Khi dòng điện chạy dọc theo lò xo xoắn ốc, dòng điện trong hai vòng dây kế cận chạy song song và <strong>cùng chiều nhau</strong>. Vì hai dòng điện song song cùng chiều hút nhau, mọi cặp vòng dây lân cận đều hút nhau, làm toàn bộ <strong>lò xo có xu hướng co ngắn lại</strong> (trùng nội dung SBT Ch. 8 Câu 52!).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Các vòng lò xo kề nhau mang dòng <strong>cùng chiều</strong> $\\Rightarrow$ <strong>HÚT nhau</strong> $\\Rightarrow$ lò xo <strong>CO LẠI</strong>!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"dãn dài ra\" mắc lỗi nhớ ngược quy tắc tương tác hai dòng song song. Phương án \"đường sức sát mặt ngoài là đường tròn đồng tâm\" nhầm với dây dẫn thẳng (với ống dây solenoid, đường sức chạy dọc trục bên trong rồi vòng khép kín dọc theo thân ngoài ống). Dòng không đổi vẫn tạo ra từ trường tĩnh mạnh trong lòng lò xo."
    }
  },
  {
    "id": "ch8-24",
    "chapter": 8,
    "topic": "Dây thẳng vuông góc đi qua tâm vòng dây tròn",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K20 – Mã 2485 (Câu 3)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một khung dây dẫn hình tròn có dòng điện $I_1$ chạy qua. Người ta bố trí một sợi dây dẫn thẳng dài vô hạn đặt <strong>vuông góc với mặt phẳng vòng dây và đi qua đúng tâm</strong> của vòng dây đó. Nếu cho dòng điện $I_2$ chạy qua sợi dây thẳng thì lực từ tương tác giữa hai dây là:",
    "svg": null,
    "options": [
      "Lực hút giữa hai dây.",
      "Lực đẩy giữa hai dây.",
      "Hút hay đẩy phụ thuộc vào chiều dòng điện trong mỗi dây.",
      "Không có lực từ tương tác (lực từ bằng $0$)."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Đường sức từ do sợi dây thẳng dài $I_2$ sinh ra là các <strong>đường tròn đồng tâm</strong> nằm trong các mặt phẳng vuông góc với dây thẳng, nhận dây thẳng làm trục. Do vòng dây tròn $I_1$ đồng tâm và nằm vuông góc với dây thẳng, nên tại <strong>mọi phần tử $d\\vec{l}$</strong> của vòng dây tròn, vectơ cảm ứng từ $\\vec{B}_2$ luôn <strong>tiếp tuyến (cùng phương) với $d\\vec{l}$</strong> ($\\alpha = 0^\\circ$ hoặc $180^\\circ$). Suy ra $d\\vec{F} = I_1\\,d\\vec{l}\\times\\vec{B}_2 = \\vec{0}$ trên khắp vòng dây $\\implies$ lực tương tác giữa hai dây <strong>bằng $0$</strong>!",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Dây thẳng qua tâm và vuông góc vòng tròn $\\implies$ vòng tròn trùng khít một đường sức từ của dây thẳng $\\implies d\\vec{l} \\parallel \\vec{B} \\implies \\mathbf{F = 0}$!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Câu bẫy kinh điển của Đề K20 (`2485 Q3`)! Phần lớn sinh viên chọn nhầm \"hút hay đẩy tùy chiều dòng điện\" vì nghĩ hai dòng điện cứ đặt gần nhau là có lực, quên kiểm tra góc $\\alpha = (d\\vec{l}, \\vec{B}) = 0^\\circ$ hoặc $180^\\circ$ (và kiểm tra ngược lại: vòng tròn tạo $\\vec{B}_1$ dọc trục trùng với dây thẳng nên lực lên dây thẳng cũng bằng $0$!)."
    }
  },
  {
    "id": "ch8-25",
    "chapter": 8,
    "topic": "Hợp lực từ lên khung chữ nhật đặt cạnh dây thẳng dài",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K21 – Mã 2201 (Câu 7)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một khung dây dẫn hình chữ nhật cứng mang dòng điện $I_2$ chạy theo chiều kim đồng hồ đặt đồng phẳng cạnh một sợi dây dẫn thẳng dài vô hạn mang dòng điện $I_1$ hướng lên trên như hình vẽ (cạnh gần dây thẳng có dòng $I_2$ cùng chiều $I_1$, cạnh xa có dòng ngược chiều $I_1$). Hợp lực từ toàn phần tác dụng lên khung dây là:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><text x='180' y='22' font-size='12.5' fill='#666666' text-anchor='middle'>Dây thẳng dài vô hạn I₁ và khung chữ nhật đồng phẳng I₂</text><line x1='102' y1='204' x2='102' y2='36' stroke='#1f4e8c' stroke-width='3'/><polygon points='102.0,108.0 106.1,117.1 97.9,117.1' fill='#1f4e8c'/><text x='80' y='118' font-size='16' font-weight='bold' font-style='italic' fill='#1f4e8c'>I₁</text><rect x='164' y='56' width='120' height='122' fill='#eef4fb' fill-opacity='0.45' stroke='#147d7d' stroke-width='2.6'/><polygon points='164.0,110.0 167.9,118.7 160.1,118.7' fill='#147d7d'/><polygon points='232.0,56.0 223.3,59.9 223.3,52.1' fill='#147d7d'/><polygon points='284.0,124.0 280.1,115.3 287.9,115.3' fill='#147d7d'/><polygon points='216.0,178.0 224.7,174.1 224.7,181.9' fill='#147d7d'/><text x='224' y='122' font-size='16' font-weight='bold' font-style='italic' fill='#147d7d' text-anchor='middle'>I₂</text><line x1='102' y1='194' x2='164' y2='194' stroke='#666666' stroke-width='1.2'/><line x1='102' y1='189' x2='102' y2='199' stroke='#666666' stroke-width='1.2'/><line x1='164' y1='189' x2='164' y2='199' stroke='#666666' stroke-width='1.2'/><text x='133' y='210' font-size='13' font-style='italic' fill='#666666' text-anchor='middle'>d</text></svg>",
    "options": [
      "Lực đẩy khung dây ra xa sợi dây thẳng.",
      "Lực đẩy khung dây trượt tịnh tiến song song dọc theo sợi dây thẳng.",
      "Lực hút kéo khung dây lại gần sợi dây thẳng.",
      "Bằng $0$ vì khung dây là một mạch kín."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br>• Hai cạnh nằm ngang trên và dưới đối xứng nhau qua dây thẳng, dòng ngược chiều nên chịu hai lực từ bằng nhau về độ lớn và ngược chiều nhau (triệt tiêu nhau).<br>• Cạnh thẳng đứng bên trái (gần dây $I_1$ hơn, từ trường $B_1$ mạnh hơn) mang dòng $I_2$ <strong>cùng chiều $I_1$</strong> nên chịu <strong>lực hút lớn</strong> về phía dây thẳng.<br>• Cạnh thẳng đứng bên phải (xa dây $I_1$ hơn, từ trường $B_1$ yếu hơn) mang dòng $I_2$ <strong>ngược chiều $I_1$</strong> nên chịu <strong>lực đẩy nhỏ hơn</strong>.<br>Vì $F_{\\text{hút}} > F_{\\text{đẩy}}$, hợp lực toàn phần là <strong>lực hút</strong> kéo khung về phía dây thẳng.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Khung đặt gần dây thẳng $\\implies$ <strong>cạnh GẦN hơn quyết định dấu hợp lực!</strong> Cạnh gần cùng chiều $I_1 \\to$ <strong>HÚT</strong>; ngược chiều $I_1 \\to$ <strong>ĐẨY</strong>!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"bằng $0$ vì là mạch kín\" là cái bẫy siêu hiểm: hợp lực lên mạch kín chỉ bằng $0$ trong <strong>từ trường ĐỀU</strong>! Ở đây từ trường $B_1 = \\frac{\\mu_0 I_1}{2\\pi r}$ do dây thẳng sinh ra là <strong>từ trường KHÔNG ĐỀU</strong> (giảm theo $1/r$) nên hợp lực khác $0$!"
    }
  },
  {
    "id": "ch8-26",
    "chapter": 8,
    "topic": "Lực từ lên dây cong bất kỳ & Khung dây kín trong từ trường đều",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Halliday – Dây cong & Mạch kín trong B đều)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một đoạn dây dẫn uốn cong có hình dạng bất kỳ nối từ điểm đầu $A$ đến điểm cuối $B$, mang dòng điện không đổi $I$, đặt hoàn toàn trong một <strong>từ trường đều $\\vec{B}$</strong> hướng vào trong mặt phẳng hình vẽ ($\\otimes$) như hình vẽ. Biểu thức hợp lực từ tác dụng lên đoạn dây cong $AB$ và hệ quả cho một <strong>khung dây kín</strong> đặt trong từ trường đều $\\vec{B}$ là:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><g stroke='#147d7d' stroke-width='1.2' opacity='0.55'><circle cx='44' cy='42' r='8' fill='none'/><path d='M 40,38 L 48,46 M 48,38 L 40,46'/><circle cx='130' cy='42' r='8' fill='none'/><path d='M 126,38 L 134,46 M 134,38 L 126,46'/><circle cx='216' cy='42' r='8' fill='none'/><path d='M 212,38 L 220,46 M 220,38 L 212,46'/><circle cx='44' cy='180' r='8' fill='none'/><path d='M 40,176 L 48,184 M 48,176 L 40,184'/><circle cx='178' cy='180' r='8' fill='none'/><path d='M 174,176 L 182,184 M 182,176 L 174,184'/><circle cx='314' cy='180' r='8' fill='none'/><path d='M 310,176 L 318,184 M 318,176 L 310,184'/></g><text x='294' y='46' font-size='14.5' font-weight='bold' font-style='italic' fill='#147d7d' text-anchor='middle'>B đều (⊗)</text><path d='M 74,142 C 96,46 150,186 196,86 C 230,18 266,174 294,104' fill='none' stroke='#1f4e8c' stroke-width='3'/><polygon points='198.0,82.0 197.3,91.5 190.5,87.8' fill='#1f4e8c'/><line x1='74' y1='142' x2='288' y2='105' stroke='#c00000' stroke-width='2.2' stroke-dasharray='6,4'/><polygon points='292.0,104.3 284.1,109.6 282.8,102.0' fill='#c00000'/><circle cx='74' cy='142' r='4' fill='#1a1a1a'/><circle cx='294' cy='104' r='4' fill='#1a1a1a'/><text x='57' y='148' font-size='15' font-weight='bold' font-style='italic' fill='#1a1a1a'>A</text><text x='303' y='110' font-size='15' font-weight='bold' font-style='italic' fill='#1a1a1a'>B</text><text x='236' y='142' font-size='13.5' font-weight='bold' font-style='italic' fill='#c00000' text-anchor='middle'>Đoạn thẳng AB</text><text x='224' y='64' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text></svg>",
    "options": [
      "$F_{AB} = I\\,L_{\\text{cong}}\\,B$ (tỉ lệ với tổng chiều dài cung cong của dây); hợp lực lên khung dây kín tỉ lệ với chu vi khung.",
      "$\\vec{F}_{AB} = I\\,\\vec{B}\\times\\overrightarrow{AB}$; hợp lực từ lên khung dây kín luôn khác $\\vec{0}$ nếu mặt phẳng khung song song với $\\vec{B}$.",
      "Hợp lực từ lên khung dây kín trong từ trường đều bằng $\\vec{0}$ kéo theo momen lực từ tác dụng lên khung dây cũng luôn bằng $\\vec{0}$.",
      "$\\vec{F}_{AB} = I\\,\\overrightarrow{AB}\\times\\vec{B}$ (chỉ phụ thuộc điểm đầu $A$ và điểm cuối $B$); do đó hợp lực từ tác dụng lên mọi khung dây kín trong từ trường đều luôn bằng $\\vec{0}$."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Vì $\\vec{B}$ là <strong>từ trường đều</strong> (đưa được ra ngoài dấu tích phân):<br>$\\vec{F}_{AB} = \\displaystyle\\int_A^B I\\,d\\vec{l}\\times\\vec{B} = I\\left(\\int_A^B d\\vec{l}\\right)\\times\\vec{B} = I\\,\\overrightarrow{AB}\\times\\vec{B}$.<br>Như vậy, lực từ lên dây cong bất kỳ trong $\\vec{B}$ đều bằng đúng lực từ lên một đoạn dây thẳng nối trực tiếp từ $A$ đến $B$! Với <strong>mọi khung dây kín</strong> ($B \\equiv A \\implies \\overrightarrow{AB} = \\vec{0}$), ta luôn có <strong>$\\sum\\vec{F} = \\vec{0}$</strong> (khung không bị dịch chuyển tịnh tiến, chỉ có thể bị quay bởi ngẫu lực có momen $\\vec{M} = \\vec{p}_m\\times\\vec{B}$).",
      "shortcut": "<strong>Mẹo nhận diện nhanh (Halliday):</strong> Trong từ trường <strong>ĐỀU</strong>: dây uốn lượn thế nào cũng thay bằng <strong>đoạn thẳng nối $A \\to B$</strong>; còn <strong>khung kín</strong> thì $\\sum\\vec{F} = \\vec{0}$ luôn đúng!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án thay bằng tổng chiều dài cong $L_{\\text{cong}}$ sai vì các đoạn uốn ngược chiều triệt tiêu lực nhau. Phương án viết $\\vec{B}\\times\\overrightarrow{AB}$ đảo ngược thứ tự tích có hướng. Phương án suy từ $\\sum\\vec{F}=\\vec{0}$ ra $\\vec{M}=\\vec{0}$ là bẫy kinh điển: ngẫu lực có tổng lực bằng $0$ nhưng vẫn tạo ra <strong>momen quay $\\vec{M} \\ne \\vec{0}$</strong> (chỉ khi $\\vec{B} \\perp$ mặt phẳng khung, như Đề K19 Mã 3574 Câu 39, mới có đồng thời cả $\\sum\\vec{F} = \\vec{0}$ và $\\vec{M} = \\vec{0}$!)."
    }
  },
  {
    "id": "ch8-27",
    "chapter": 8,
    "topic": "Momen từ khung dây N vòng, Momen lực cực đại & Cân bằng bền",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Câu 55 & Câu 95)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một khung dây phẳng gồm $N$ vòng dây quấn sát nhau, mỗi vòng có diện tích $S$ và mang dòng điện không đổi $I$, đặt trong từ trường đều $\\vec{B}$. Gọi $\\vec{p}_m = N I \\vec{S}$ là vectơ momen từ của khung dây. Chọn phát biểu <strong>đúng</strong> về momen lực từ $\\vec{M} = \\vec{p}_m\\times\\vec{B}$ và thế năng $U_m = -\\vec{p}_m\\cdot\\vec{B}$ của khung dây:",
    "svg": null,
    "options": [
      "Momen lực từ đạt giá trị cực đại $M_{\\max} = N I S B$ khi <strong>mặt phẳng khung dây song song</strong> với $\\vec{B}$; còn khung dây ở trạng thái cân bằng bền ($U_m$ cực tiểu) khi $\\vec{p}_m$ cùng chiều với $\\vec{B}$ (mặt phẳng khung vuông góc với $\\vec{B}$).",
      "Momen lực từ đạt giá trị cực đại khi <strong>mặt phẳng khung dây vuông góc</strong> với $\\vec{B}$; còn khung dây cân bằng bền khi $\\vec{p}_m$ ngược chiều với $\\vec{B}$.",
      "Với cùng diện tích $S$ và số vòng $N$, độ lớn momen lực từ cực đại phụ thuộc vào hình dạng khung dây (hình tròn lớn hơn hình vuông).",
      "Momen từ của khung dây nhiều vòng chỉ phụ thuộc vào $I$ và $S$ theo công thức $p_m = I S$, không phụ thuộc vào số vòng dây $N$."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Với cuộn dây phẳng $N$ vòng, vectơ momen từ là <strong>$\\vec{p}_m = N I \\vec{S}$</strong> (hướng theo pháp tuyến $\\vec{n}$ của mặt phẳng khung theo quy tắc nắm tay phải). Gọi $\\theta = (\\vec{p}_m, \\vec{B}) = (\\vec{n}, \\vec{B})$:<br>• Độ lớn momen lực $M = N I S B \\sin\\theta$ đạt cực đại khi $\\theta = 90^\\circ$, tức $\\vec{n} \\perp \\vec{B} \\iff$ <strong>mặt phẳng khung dây SONG SONG với $\\vec{B}$</strong>!<br>• Thế năng $U_m = -p_m B \\cos\\theta$ đạt cực tiểu (<strong>cân bằng bền</strong>) khi $\\theta = 0^\\circ$, tức $\\vec{p}_m \\uparrow\\uparrow \\vec{B} \\iff$ mặt phẳng khung vuông góc $\\vec{B}$ (lúc này $M = 0$ và từ thông qua khung cực đại).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Bẫy góc $90^\\circ$ cực hay gặp! Mặt phẳng khung <strong>SONG SONG</strong> $\\vec{B} \\implies \\vec{n} \\perp \\vec{B} \\implies M = M_{\\max} = NISB$ (đừng quên hệ số $N$!). Mặt phẳng khung <strong>VUÔNG GÓC</strong> $\\vec{B} \\implies M = 0$ ($\\theta=0^\\circ$ bền, $\\theta=180^\\circ$ không bền)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Hai lỗi chí tử sinh viên thường dính: (1) nhầm góc $\\theta$ giữa $\\vec{n}$ và $\\vec{B}$ thành góc giữa <em>mặt phẳng khung</em> và $\\vec{B}$ nên chọn nhầm cực đại khi khung vuông góc $\\vec{B}$; (2) quên hệ số số vòng $N$ trong $\\vec{p}_m = N I \\vec{S}$ (lỗi chép tay phổ biến!). Ngoài ra, $M = NISB\\sin\\theta$ chỉ phụ thuộc diện tích $S$, hoàn toàn không phụ thuộc hình dạng khung."
    }
  },
  {
    "id": "ch8-28",
    "chapter": 8,
    "topic": "Biểu thức lực Lorentz & Quan hệ vuông góc giữa F, v, B",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Câu 58)",
    "difficulty": "basic",
    "isTrap": true,
    "stem": "Xét công thức vectơ của lực từ Lorentz tác dụng lên hạt mang điện tích $q$ chuyển động với vận tốc $\\vec{v}$ trong từ trường $\\vec{B}$: $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$. Phát biểu nào sau đây là <strong>đúng</strong> về thứ tự tích có hướng và quan hệ phương giữa ba vectơ $\\vec{F}_L, \\vec{v}, \\vec{B}$?",
    "svg": null,
    "options": [
      "Có thể viết tương đương $\\vec{F}_L = q(\\vec{B}\\times\\vec{v})$ vì tích vectơ có tính chất giao hoán.",
      "Lực $\\vec{F}_L$ luôn vuông góc với cả $\\vec{v}$ và $\\vec{B}$ (nhưng $\\vec{v}$ và $\\vec{B}$ không nhất thiết phải vuông góc nhau); đồng thời không thể đổi thứ tự thành $q(\\vec{B}\\times\\vec{v})$.",
      "Cả ba vectơ $\\vec{F}_L$, $\\vec{v}$ và $\\vec{B}$ bắt buộc phải đôi một vuông góc nhau trong mọi chuyển động của hạt.",
      "Lực $\\vec{F}_L$ phải vuông góc với $\\vec{v}$ nhưng không nhất thiết phải vuông góc với $\\vec{B}$."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo định nghĩa tích có hướng của hai vectơ, $\\vec{v}\\times\\vec{B}$ luôn vuông góc với mặt phẳng chứa cả $\\vec{v}$ và $\\vec{B}$, nên <strong>$\\vec{F}_L \\perp \\vec{v}$ và $\\vec{F}_L \\perp \\vec{B}$</strong> trong mọi trường hợp có lực từ. Ngược lại, góc $\\alpha = (\\vec{v}, \\vec{B})$ hoàn toàn tùy ý ($0^\\circ$ đến $180^\\circ$), hai vectơ $\\vec{v}$ và $\\vec{B}$ <strong>không cần vuông góc nhau</strong>. Ngoài ra, tích có hướng phản giao hoán: $\\vec{B}\\times\\vec{v} = -(\\vec{v}\\times\\vec{B})$.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Nhớ khẩu quyết <strong>\"Vận tốc nhân Từ trường — $v$ trước, $B$ sau!\"</strong> ($\\vec{F}_L = q\\vec{v}\\times\\vec{B}$) và phân biệt rõ: $\\vec{F}_L$ vuông góc cả $\\vec{v}$ lẫn $\\vec{B}$, nhưng $\\vec{v}$ và $\\vec{B}$ hợp góc nhọn vẫn được!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Đính chính trực tiếp lỗi chép tay kinh điển viết ngược $q\\vec{B}\\times\\vec{v}$ (sai dấu hoàn toàn!). Phương án \"ba vectơ phải đôi một vuông góc\" là cái bẫy rất nhiều bạn dính ở SBT Ch. 8 Câu 58 vì chỉ nghĩ tới trường hợp quỹ đạo tròn $\\vec{v}\\perp\\vec{B}$ mà quên trường hợp quỹ đạo xoắn ốc ($0^\\circ < \\alpha < 90^\\circ$)."
    }
  },
  {
    "id": "ch8-29",
    "chapter": 8,
    "topic": "Lực từ không sinh công — Động năng bảo toàn & Động lượng đổi hướng",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 3001 (Câu 32) & K20 – Mã 1132 (Câu 14)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một hạt mang điện bay vào một miền không gian chỉ có từ trường (bỏ qua trọng lực và lực cản). Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Vectơ động lượng của hạt có thể thay đổi, nhưng động năng của hạt luôn không đổi (kể cả khi từ trường không đều).",
      "Nếu hạt bay vuông góc với các đường sức từ thì cả động năng lẫn vectơ động lượng của hạt đều không đổi.",
      "Động năng và vectơ động lượng của hạt luôn không đổi trong mọi trường hợp.",
      "Nếu từ trường là đều thì động năng hạt không đổi, còn nếu từ trường không đều thì động năng của hạt sẽ thay đổi."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Tại mọi thời điểm, lực từ Lorentz $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$ luôn <strong>vuông góc với vectơ vận tốc $\\vec{v}$</strong> (bất kể từ trường đều hay không đều!). Do đó công nguyên tố $\\delta A = \\vec{F}_L\\cdot d\\vec{r} = (\\vec{F}_L\\cdot\\vec{v})\\,dt = 0 \\implies$ <strong>lực từ KHÔNG BAO GIỜ sinh công</strong>! Theo định lý động năng, <strong>động năng $K = \\frac{1}{2}mv^2$ và tốc độ $v$ luôn bảo toàn</strong>; lực từ chỉ có thể bẻ cong quỹ đạo làm đổi <em>hướng</em> của $\\vec{v}$, nên <strong>vectơ động lượng $\\vec{p} = m\\vec{v}$ có thể thay đổi</strong> (chỉ không đổi khi $\\vec{v}\\parallel\\vec{B}$).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Lực từ: <strong>$A_L = 0$</strong> $\\Rightarrow$ <strong>$K$ và $v$ (vô hướng) KHÔNG ĐỔI</strong> kể cả trong từ trường không đều; <strong>$\\vec{v}$ và $\\vec{p}$ (vectơ) CÓ THỂ ĐỔI HƯỚNG</strong> (và gia tốc tiếp tuyến $a_t = 0$, gia tốc pháp tuyến $a_n \\ne 0$ khi cắt đường sức)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"từ trường không đều thì động năng đổi\" là bẫy đánh lừa trực giác cực mạnh của K22 (`3001 Q32`) và K20 (`1132 Q14`): dù $B$ thay đổi theo vị trí, tích vô hướng $\\vec{F}_L\\cdot\\vec{v}$ vẫn luôn triệt tiêu đồng nhất! Phương án \"bay vuông góc thì động lượng không đổi\" nhầm giữa <em>độ lớn</em> động lượng $p = mv$ (không đổi) với <em>vectơ</em> động lượng $\\vec{p}$ (đổi hướng liên tục trên đường tròn)."
    }
  },
  {
    "id": "ch8-30",
    "chapter": 8,
    "topic": "Ba dạng quỹ đạo hạt điện trong từ trường đều (α = 0°, 90°, góc nhọn)",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 1001 (Câu 33) & HK181 (Câu 20)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét chuyển động của một hạt mang điện tích $q \\ne 0$ bay với vận tốc ban đầu $\\vec{v}_0$ vào một miền chỉ có từ trường đều $\\vec{B}$. Phát biểu nào sau đây là <strong>sai</strong>?",
    "svg": null,
    "options": [
      "Khi $\\vec{v}_0$ song song (cùng chiều hoặc ngược chiều) với $\\vec{B}$, lực từ bằng $0$ nên hạt chuyển động thẳng đều với cả động năng và động lượng không đổi.",
      "Khi $\\vec{v}_0$ vuông góc với $\\vec{B}$, hạt chuyển động tròn đều trong mặt phẳng vuông góc với đường sức từ.",
      "Khi góc $\\alpha = (\\vec{v}_0, \\vec{B})$ là góc nhọn ($0^\\circ < \\alpha < 90^\\circ$), hạt chuyển động theo đường xoắn ốc nằm trên mặt trụ có trục song song với $\\vec{B}$.",
      "Khi vectơ vận tốc ban đầu $\\vec{v}_0$ không vuông góc với đường sức từ thì quỹ đạo của hạt luôn là một đường xoắn ốc trụ đều."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Có đủ <strong>3 dạng quỹ đạo</strong> tùy theo góc $\\alpha = (\\vec{v}_0, \\vec{B})$:<br>1. $\\alpha = 0^\\circ$ hoặc $180^\\circ$ ($\\vec{v}_0 \\parallel \\vec{B}$): $F_L = |q|vB\\sin\\alpha = 0 \\implies$ chuyển động <strong>thẳng đều</strong> (vẫn thuộc nhóm \"không vuông góc\"!).<br>2. $\\alpha = 90^\\circ$ ($\\vec{v}_0 \\perp \\vec{B}$): chuyển động <strong>tròn đều</strong> bán kính $R = \\frac{mv_0}{|q|B}$.<br>3. $0^\\circ < \\alpha < 90^\\circ$ (hoặc $90^\\circ < \\alpha < 180^\\circ$): chuyển động <strong>xoắn ốc trụ đều</strong> bán kính $R = \\frac{mv_0\\sin\\alpha}{|q|B}$, bước xoắn $h = v_0\\cos\\alpha\\cdot T$.<br>Do đó nói \"không vuông góc thì <em>luôn</em> là xoắn ốc\" là <strong>SAI</strong> vì bỏ sót trường hợp $\\alpha = 0^\\circ/180^\\circ$!",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Gặp từ tuyệt đối hóa \"luôn tròn\" hay \"không vuông góc thì luôn xoắn ốc\" $\\Rightarrow$ nhớ ngay trường hợp <strong>$\\vec{v}_0 \\parallel \\vec{B} \\to$ đi thẳng đều</strong> để phá bẫy!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Đây là câu bẫy logic tập hợp kinh điển xuất hiện ở cả Đề HK181 (`1811 Q20`) lẫn K22 (`1001 Q33`, `Q37`): \"không vuông góc\" bao gồm cả song song ($0^\\circ, 180^\\circ$) — khi đó hạt bay thẳng đều (đặc biệt ở K22 `1001 Q37`, bay ngược chiều $\\vec{B}$ vẫn thẳng đều chứ không hề chậm dần!)."
    }
  },
  {
    "id": "ch8-31",
    "chapter": 8,
    "topic": "Tính bất biến của chu kỳ T, tần số góc ω & Bán kính R",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 2001 (Câu 32)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một hạt mang điện bay vào vùng từ trường đều $\\vec{B}$ theo phương vuông góc với các đường sức từ. Nếu giữ nguyên loại hạt và từ trường $\\vec{B}$ nhưng <strong>tăng tốc độ ban đầu $v$ của hạt lên gấp đôi</strong>, thì bán kính quỹ đạo $R$ và chu kỳ quay $T$ của hạt thay đổi như thế nào?",
    "svg": null,
    "options": [
      "Bán kính quỹ đạo $R$ không đổi, còn chu kỳ quay $T$ giảm đi một nửa.",
      "Bán kính quỹ đạo $R$ tăng lên gấp đôi, nhưng chu kỳ quay $T$ hoàn toàn không đổi.",
      "Bán kính quỹ đạo $R$ tăng lên gấp đôi, còn chu kỳ quay $T$ giảm đi một nửa.",
      "Cả bán kính quỹ đạo $R$ lẫn chu kỳ quay $T$ đều tăng lên gấp đôi."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Lực Lorentz đóng vai trò lực hướng tâm: $|q|vB = \\dfrac{mv^2}{R} \\implies R = \\dfrac{mv}{|q|B}$. Khi tốc độ $v$ tăng gấp đôi thì <strong>bán kính $R$ tăng gấp đôi</strong>. Tuy nhiên, chu kỳ quay một vòng là:<br>$T = \\dfrac{2\\pi R}{v} = \\dfrac{2\\pi}{v}\\cdot\\dfrac{mv}{|q|B} = \\dfrac{2\\pi m}{|q|B}$ (và $\\omega = \\dfrac{|q|B}{m}$, $f = \\dfrac{|q|B}{2\\pi m}$).<br>Tốc độ $v$ tự triệt tiêu sạch $\\implies$ <strong>chu kỳ $T$, tần số $f$ và tần số góc $\\omega$ hoàn toàn ĐỘC LẬP với vận tốc $v$, bán kính $R$ và góc bắn $\\alpha$</strong>!",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Bay nhanh gấp đôi $\\to$ đi vòng to gấp đôi ($R \\propto v$) $\\to$ quãng đường $2\\pi R$ gấp đôi với vận tốc gấp đôi $\\implies$ <strong>thời gian một vòng $T$ KHÔNG ĐỔI</strong>! (Chính là nguyên lý sống còn của máy Cyclotron!)",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Rất nhiều sinh viên nghĩ theo trực giác cơ học \"bay nhanh hơn thì quay hết vòng nhanh hơn\" nên chọn nhầm $T$ giảm một nửa (đáp án nhiễu ở K20 `2485 Q13` & HK171 `Q15`). Hãy nhớ $R$ cũng tăng tỉ lệ thuận với $v$ nên $T = 2\\pi R / v$ giữ nguyên không đổi!"
    }
  },
  {
    "id": "ch8-32",
    "chapter": 8,
    "topic": "Electron & Proton bay vào từ trường đều ⊗ — Quỹ đạo & Chiều quay",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K19 – Mã 2227 (Câu 21)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một electron và một proton chuyển động với <strong>cùng tốc độ</strong> $v$ trên hai quỹ đạo tròn trong miền từ trường đều $\\vec{B}$ hướng <strong>vào trong mặt phẳng trang giấy ($\\otimes$)</strong> như hình vẽ (hình vẽ không theo đúng tỉ lệ thực). Chọn phát biểu <strong>đúng</strong>:",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><g stroke='#147d7d' stroke-width='1.2' opacity='0.5'><circle cx='34' cy='36' r='8' fill='none'/><path d='M 30,32 L 38,40 M 38,32 L 30,40'/><circle cx='326' cy='36' r='8' fill='none'/><path d='M 322,32 L 330,40 M 330,32 L 322,40'/><circle cx='34' cy='186' r='8' fill='none'/><path d='M 30,182 L 38,190 M 38,182 L 30,190'/><circle cx='326' cy='186' r='8' fill='none'/><path d='M 322,182 L 330,190 M 330,182 L 322,190'/></g><circle cx='146' cy='36' r='10' fill='#edf7f7' stroke='#147d7d' stroke-width='1.8'/><path d='M 141,31 L 151,41 M 151,31 L 141,41' stroke='#147d7d' stroke-width='1.8'/><text x='164' y='41' font-size='15' font-weight='bold' font-style='italic' fill='#147d7d'>B đều (⊗)</text><circle cx='106' cy='122' r='34' fill='#fdf2f2' fill-opacity='0.45' stroke='#c00000' stroke-width='2.6'/><circle cx='78' cy='103' r='4.5' fill='#c00000'/><text x='106' y='176' font-size='13.5' font-weight='bold' fill='#c00000' text-anchor='middle'>Vòng tròn nhỏ</text><circle cx='242' cy='122' r='58' fill='#eef4fb' fill-opacity='0.45' stroke='#1f4e8c' stroke-width='2.6'/><circle cx='189' cy='96' r='4.5' fill='#1f4e8c'/><text x='242' y='202' font-size='13.5' font-weight='bold' fill='#1f4e8c' text-anchor='middle'>Vòng tròn lớn</text></svg>",
    "options": [
      "Electron chuyển động ngược chiều kim đồng hồ trên vòng tròn lớn, còn proton chuyển động theo chiều kim đồng hồ trên vòng tròn nhỏ.",
      "Electron chuyển động theo chiều kim đồng hồ trên vòng tròn nhỏ, còn proton chuyển động ngược chiều kim đồng hồ trên vòng tròn lớn.",
      "Electron chuyển động theo chiều kim đồng hồ trên vòng tròn lớn, còn proton chuyển động ngược chiều kim đồng hồ trên vòng tròn nhỏ.",
      "Electron chuyển động ngược chiều kim đồng hồ trên vòng tròn nhỏ, còn proton chuyển động theo chiều kim đồng hồ trên vòng tròn lớn."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br>1. <strong>So sánh bán kính:</strong> $R = \\dfrac{mv}{|q|B}$. Vì electron và proton có cùng tốc độ $v$, cùng độ lớn điện tích $|q| = e$ và cùng từ trường $B$, nhưng khối lượng electron nhỏ hơn proton rất nhiều ($m_e \\ll m_p \\approx 1836\\,m_e$) $\\implies R_e \\ll R_p$: <strong>electron đi vòng nhỏ, proton đi vòng lớn</strong>.<br>2. <strong>Xác định chiều quay trong $\\vec{B} (\\otimes)$:</strong> Lực Lorentz $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$ phải hướng <strong>vào tâm vòng tròn</strong>:<br>• Với <strong>proton ($q > 0$)</strong>: xét tại điểm đáy vòng tròn, muốn $\\vec{v}\\times\\vec{B}$ hướng lên tâm khi $\\vec{B}$ đi vào ($\\otimes$) thì $\\vec{v}$ phải sang phải $\\implies$ proton quay <strong>ngược chiều kim đồng hồ</strong>.<br>• Với <strong>electron ($q < 0$)</strong>: do dấu âm đảo ngược chiều lực nên electron phải quay ngược lại, tức <strong>theo chiều kim đồng hồ</strong>.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Khóa ngay 2 dữ kiện: (1) $R \\propto m \\implies$ <strong>electron nhẹ hơn nên vòng NHỎ hơn</strong>; (2) Trong $\\vec{B}(\\otimes)$: <strong>dương ($+$) ngược KĐH, âm ($-$) cùng KĐH</strong>!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Bẫy kép cực kỳ kinh điển (xuất hiện cả ở Đề K19 `2227 Q21` lẫn SBT Ch. 8 Câu 72): quên đảo chiều lực cho $q < 0$ sẽ đảo ngược chiều quay của cả hai hạt; còn nhầm tỉ lệ $R \\propto 1/m$ sẽ gán sai vòng lớn cho electron!"
    }
  },
  {
    "id": "ch8-33",
    "chapter": 8,
    "topic": "Quỹ đạo xoắn ốc bán kính giảm dần trong từ trường ⊗",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K19 – Mã 1921 (Câu 40)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Trong một vùng không gian có từ trường đều $\\vec{B}$ hướng <strong>vào trong mặt phẳng trang giấy ($\\otimes$)</strong>. Quan sát vết chuyển động của một hạt mang điện trong mặt phẳng trang giấy (trong buồng bọt có lực cản môi trường), ta thấy hạt đi theo một <strong>đường xoắn ốc phẳng có bán kính giảm dần, theo chiều kim đồng hồ</strong>. Một lời giải thích hợp lý là:",
    "svg": null,
    "options": [
      "Hạt mang điện tích âm và đang chuyển động chậm dần.",
      "Hạt mang điện tích âm và đang chuyển động nhanh dần.",
      "Hạt mang điện tích dương và đang chuyển động chậm dần.",
      "Hạt mang điện tích dương và đang chuyển động nhanh dần."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br>1. <strong>Xác định dấu điện tích:</strong> Hạt quay <strong>cùng chiều kim đồng hồ</strong> trong từ trường đều hướng vào trang giấy ($\\otimes$). Xét tại đỉnh trên cùng của vòng xoắn: $\\vec{v}$ hướng sang phải, $\\vec{B}$ hướng vào ($\\otimes$) $\\implies \\vec{v}\\times\\vec{B}$ hướng lên trên (ra ngoài vòng cong). Để lực hướng tâm $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$ kéo xuống dưới (vào tâm cong), hạt bắt buộc phải mang <strong>điện tích âm ($q < 0$)</strong>.<br>2. <strong>Xác định sự biến đổi tốc độ:</strong> Từ $R = \\dfrac{mv}{|q|B}$, trong từ trường đều $B = \\text{const}$, bán kính cong $R$ giảm dần chứng tỏ vận tốc $v$ của hạt đang giảm dần (<strong>chuyển động chậm dần</strong> do mất năng lượng vì lực cản của môi trường buồng bọt — lưu ý không phải do lực từ làm chậm!).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> (1) Quay cùng KĐH trong $\\vec{B}(\\otimes) \\implies$ <strong>điện tích ÂM</strong>; (2) Bán kính $R = \\frac{mv}{|q|B}$ giảm dần $\\implies$ <strong>chậm dần</strong>!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Đây là câu bẫy vật lý hạt nhân buồng bọt cực nổi tiếng (có cả ở K19 `1921 Q40` và SBT Ch. 8 Câu 71). Quên đảo dấu cho điện tích âm sẽ chọn nhầm điện tích dương; còn nhầm $R \\propto 1/v$ sẽ chọn nhầm nhanh dần!"
    }
  },
  {
    "id": "ch8-34",
    "chapter": 8,
    "topic": "Bẫy đảo chiều lực Lorentz cho Electron (q < 0) trong hệ Oxyz",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK PH1003 K22 – Mã 3001 (Câu 40) & K20 – Mã 1132 (Câu 37)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Trong hệ trục tọa độ vuông góc thuận $Oxyz$, một <strong>electron</strong> ($q = -e < 0$) chuyển động với vận tốc $\\vec{v}$ theo <strong>chiều dương trục $Oy$</strong> đi vào một miền có từ trường đều $\\vec{B}$ hướng theo <strong>chiều dương trục $Oz$</strong>. Ngay khi đi vào từ trường, lực từ Lorentz tác dụng lên electron hướng theo chiều nào?",
    "svg": null,
    "options": [
      "Theo chiều dương của trục $Ox$ ($+\\vec{i}$).",
      "Theo chiều âm của trục $Oy$ ($-\\vec{j}$).",
      "Theo chiều dương của trục $Oz$ ($+\\vec{k}$).",
      "Theo chiều âm của trục $Ox$ ($-\\vec{i}$)."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Áp dụng công thức lực Lorentz $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$ trong tam diện thuận $(\\vec{i}, \\vec{j}, \\vec{k})$:<br>• Bước 1 (Tính tích có hướng $\\vec{v}\\times\\vec{B}$): $\\vec{v} = v\\vec{j}$, $\\vec{B} = B\\vec{k} \\implies \\vec{v}\\times\\vec{B} = vB(\\vec{j}\\times\\vec{k}) = +vB\\vec{i}$ (hướng theo chiều dương trục $Ox$).<br>• Bước 2 (Nhân với dấu điện tích electron $q = -e < 0$): $\\vec{F}_L = (-e)(+vB\\vec{i}) = -evB\\vec{i}$, tức <strong>hướng theo chiều âm của trục $Ox$</strong>!",
      "shortcut": "<strong>Mẹo nhận diện nhanh (Vòng tròn thuận $\\vec{i} \\to \\vec{j} \\to \\vec{k} \\to \\vec{i}$):</strong> $\\vec{j}\\times\\vec{k} = +\\vec{i}$; gặp chữ <strong>ELECTRON ($q < 0$)</strong> $\\implies$ <strong>LẬT NGƯỢC DẤU THÀNH $-\\vec{i}$</strong>! (Nếu là proton mới giữ nguyên $+\\vec{i}$!)",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Sai lầm mất điểm số 1 ở K22 (`3001 Q40`) và K20 (`1132 Q37`, `3743 Q22`) là tính đúng $\\vec{j}\\times\\vec{k} = +\\vec{i}$ rồi khoanh ngay \"chiều dương trục $Ox$\", quên mất electron mang điện âm! Ngoài ra nhớ rằng lực từ không bao giờ cùng phương với $\\vec{v}$ ($Oy$) hay $\\vec{B}$ ($Oz$)."
    }
  },
  {
    "id": "ch8-35",
    "chapter": 8,
    "topic": "Bộ lọc vận tốc (E ⊥ B) & Khối phổ ký",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Câu 130)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Trong một máy khối phổ ký, chùm ion mang điện đi vào bộ lọc vận tốc gồm điện trường đều $\\vec{E}$ và từ trường đều $\\vec{B}$ vuông góc với nhau và vuông góc với vận tốc chùm ion. Các ion nào bay thẳng không bị lệch sẽ lọt qua khe đi vào buồng phân tích có từ trường đều $\\vec{B}'$ vuông góc với vận tốc chùm. Phát biểu nào sau đây là <strong>đúng</strong> về tốc độ $v$ được lọc ra và sự phụ thuộc của bán kính cong $R$ trong buồng $\\vec{B}'$?",
    "svg": null,
    "options": [
      "Tốc độ đi thẳng qua bộ lọc là $v = \\dfrac{q E}{m B}$ (phụ thuộc khối lượng $m$); bán kính $R$ tỉ lệ thuận với $\\dfrac{E B'}{B}$.",
      "Tốc độ đi thẳng qua bộ lọc là $v = \\dfrac{B}{E}$; vào buồng $B'$, bán kính $R$ tỉ lệ thuận với $\\dfrac{B B'}{E}$.",
      "Bộ lọc vận tốc chỉ cho các ion mang điện tích dương đi thẳng qua, còn các ion âm cùng tốc độ $v = E/B$ sẽ bị lệch mạnh.",
      "Tốc độ đi thẳng qua bộ lọc là $v = \\dfrac{E}{B}$ (độc lập với $q$ và $m$); vào buồng $B'$, bán kính quỹ đạo $R$ tỉ lệ thuận với $\\dfrac{E}{B B'}$."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br>1. <strong>Trong bộ lọc vận tốc:</strong> Điều kiện để hạt bay thẳng đều (tổng hợp lực bằng $0$) là $q\\vec{E} + q(\\vec{v}\\times\\vec{B}) = \\vec{0} \\implies |q|E = |q|vB \\implies \\mathbf{v = \\dfrac{E}{B}}$. Đại lượng $q$ (kể cả dấu của $q$!) và khối lượng $m$ triệt tiêu hoàn toàn.<br>2. <strong>Trong buồng phân tích $\\vec{B}'$:</strong> Các ion có cùng tốc độ $v = E/B$ chuyển động tròn bán kính:<br>$R = \\dfrac{mv}{|q|B'} = \\dfrac{m}{|q|}\\cdot\\dfrac{E}{B B'} \\implies R \\propto \\dfrac{E}{B B'}$. Nhờ $R \\propto m/|q|$, máy khối phổ tách riêng các đồng vị có khối lượng khác nhau!",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Bộ lọc vận tốc: <strong>$v = E/B$</strong> (độc lập $q, m$ và cả dấu hạt!); thay vào $R = \\frac{mv}{|q|B'}$ ra ngay hệ số <strong>$\\dfrac{E}{BB'}$</strong> (khớp SBT Ch. 8 Câu 130)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"ion âm sẽ bị lệch\" là bẫy tinh vi: khi đổi dấu $q$, CẢ lực điện $q\\vec{E}$ lẫn lực từ $q(\\vec{v}\\times\\vec{B})$ đều đổi chiều đồng thời nên vẫn triệt tiêu nhau hoàn hảo ở đúng $v = E/B$! Các biểu thức $B/E$ hay $EB'/B$ đều sai thứ nguyên ($[E]/[B] = (\\mathrm{V/m})/(\\mathrm{V\\cdot s/m^2}) = \\mathrm{m/s}$)."
    }
  },
  {
    "id": "ch8-36",
    "chapter": 8,
    "topic": "Máy gia tốc Cyclotron — Vai trò E/B, Cộng hưởng & Quy luật K_max ∝ R²",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Câu 82) & Mẫu K23",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Hình vẽ mô tả cấu tạo máy gia tốc hạt Cyclotron gồm hai hộp kim loại rỗng hình chữ D ($D_1, D_2$) đặt trong từ trường đều $\\vec{B}$ hướng ra khỏi mặt phẳng hình vẽ ($\\odot$), nối với nguồn điện áp xoay chiều tần số $f_{\\text{AC}}$ ở khe hở giữa hai hộp. Xét một proton được gia tốc phi tương đối tính từ tâm đến bán kính quỹ đạo cực đại $R$. Phát biểu nào sau đây là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><path d='M 150,36 A 70,70 0 0,0 150,176 Z' fill='#eef4fb' stroke='#1f4e8c' stroke-width='2.3'/><path d='M 166,36 A 70,70 0 0,1 166,176 Z' fill='#eef4fb' stroke='#1f4e8c' stroke-width='2.3'/><line x1='153' y1='64' x2='162' y2='64' stroke='#147d7d' stroke-width='1.6'/><polygon points='164.0,64.0 158.5,66.4 158.5,61.6' fill='#147d7d'/><line x1='163' y1='148' x2='154' y2='148' stroke='#147d7d' stroke-width='1.6'/><polygon points='152.0,148.0 157.5,145.6 157.5,150.4' fill='#147d7d'/><path d='M 158,106 L 166,106 A 12,12 0 0,1 166,130 L 150,130 A 24,24 0 0,1 150,82 L 166,82 A 36,36 0 0,1 166,154 L 150,154 A 48,48 0 0,1 150,58 L 166,58 A 56,56 0 0,1 166,170 L 244,170' fill='none' stroke='#c00000' stroke-width='2.1'/><polygon points='162.0,58.0 154.7,61.3 154.7,54.7' fill='#c00000'/><polygon points='248.0,170.0 239.8,173.7 239.8,166.3' fill='#c00000'/><circle cx='34' cy='42' r='10' fill='#edf7f7' stroke='#147d7d' stroke-width='1.8'/><circle cx='34' cy='42' r='3' fill='#147d7d'/><text x='50' y='47' font-size='14.5' font-weight='bold' font-style='italic' fill='#147d7d'>B (⊙)</text><text x='92' y='44' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>D₁</text><text x='210' y='44' font-size='15' font-weight='bold' font-style='italic' fill='#1f4e8c'>D₂</text><text x='158' y='204' font-size='12.5' font-weight='bold' fill='#147d7d' text-anchor='middle'>Khe điện trường xoay chiều E_AC</text><text x='302' y='174' font-size='12.5' font-weight='bold' fill='#c00000' text-anchor='middle'>Cửa thoát (R)</text><text x='298' y='92' font-size='12.5' fill='#1f4e8c' text-anchor='middle'>Nguồn xoay chiều</text><text x='298' y='110' font-size='12.5' font-style='italic' fill='#666666' text-anchor='middle'>tần số f_AC</text></svg>",
    "options": [
      "Do tốc độ proton tăng dần sau mỗi nửa vòng, tần số nguồn xoay chiều $f_{\\text{AC}}$ bắt buộc phải tăng dần để giữ cộng hưởng với hạt.",
      "Với từ trường $B$ và tần số cộng hưởng cố định, động năng cực đại của hạt khi đạt bán kính cuối $R$ tỉ lệ thuận bậc nhất với $R$.",
      "Hạt chỉ được tăng tốc bởi điện trường xoay chiều trong khe hở giữa hai hộp D (với điều kiện cộng hưởng $f_{\\text{AC}} = \\dfrac{|q|B}{2\\pi m}$ không đổi), còn từ trường chỉ bẻ cong quỹ đạo; động năng cực đại khi thoát ra tỉ lệ thuận với $R^2$.",
      "Trong máy Cyclotron, từ trường đều $B$ vừa bẻ cong quỹ đạo vừa trực tiếp sinh công tăng tốc proton khi nó đi bên trong hai hộp D."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br>• <strong>Phân vai rõ ràng:</strong> Bên trong hai hộp kim loại rỗng $D_1, D_2$, điện trường bằng $0$ (màn chắn tĩnh điện), chỉ có từ trường đều $\\vec{B}$ làm bẻ cong quỹ đạo thành các nửa đường tròn (từ trường <strong>không sinh công, không tăng tốc hạt</strong>!). Mỗi khi proton vượt qua khe hở giữa hai hộp D, <strong>điện trường xoay chiều $\\vec{E}_{\\text{AC}}$</strong> sinh công tăng động năng làm bán kính $R_k = \\frac{mv_k}{|q|B}$ phình to dần.<br>• <strong>Cộng hưởng tần số không đổi:</strong> Do chu kỳ quay $T = \\dfrac{2\\pi m}{|q|B}$ độc lập với $v$ và $R$, tần số nguồn xoay chiều chỉ cần giữ cố định ở đúng $f_{\\text{AC}} = f_c = \\dfrac{|q|B}{2\\pi m}$.<br>• <strong>Động năng cực đại:</strong> $v_{\\max} = \\dfrac{|q|BR}{m} \\implies K_{\\max} = \\dfrac{1}{2}mv_{\\max}^2 = \\dfrac{q^2 B^2 R^2}{2m} \\propto R^2$ (khớp SBT Ch. 8 Câu 82 & Bài 3 Tự luận Mẫu K23!).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Cyclotron = <strong>Điện trường tăng tốc (ở khe), Từ trường bẻ cong (trong hộp D)</strong>; $f_{\\text{AC}} = \\text{const}$; <strong>$K_{\\max} = \\dfrac{q^2 B^2 R^2}{2m} \\propto R^2$</strong>!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án \"từ trường dùng để tăng tốc hạt\" là bẫy trực diện đã ra trong đề thật K22 (`2001 Q35`!). Phương án \"phải tăng dần $f_{\\text{AC}}$\" quên mất tính bất biến của chu kỳ quay $T$ trong chế độ phi tương đối tính. Phương án $K_{\\max} \\propto R$ quên bình phương vận tốc $v_{\\max} \\propto R \\implies K_{\\max} \\propto v_{\\max}^2 \\propto R^2$."
    }
  },
  {
    "id": "ch8-37",
    "chapter": 8,
    "topic": "Hiệu ứng Hall — Cơ chế cân bằng lực điện Hall & lực Lorentz",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Chủ đề 6: Hiệu ứng Hall)",
    "difficulty": "basic",
    "isTrap": false,
    "stem": "Khi đặt một bản thanh dẫn phẳng mang dòng điện không đổi $I$ vào trong một từ trường đều $\\vec{B}$ vuông góc với dòng điện, giữa hai mặt bên đối diện (vuông góc với cả $\\vec{I}$ và $\\vec{B}$) xuất hiện một hiệu điện thế ngang gọi là hiệu điện thế Hall $U_H$. Ở trạng thái dừng (ổn định), phát biểu nào sau đây mô tả <strong>đúng</strong> bản chất vật lý của Hiệu ứng Hall?",
    "svg": null,
    "options": [
      "Điện trường Hall $\\vec{E}_H$ hướng song song với vectơ cảm ứng từ $\\vec{B}$ và tỉ lệ nghịch với tốc độ trôi $v_d$ của hạt tải.",
      "Hiệu ứng Hall chỉ xuất hiện ở chất bán dẫn chứ không xảy ra ở kim loại dẫn điện như bạc hay đồng.",
      "Lực điện trường ngang Hall cân bằng đúng bằng lực từ Lorentz tác dụng lên mỗi hạt tải điện ($|q|E_H = |q|v_d B \\implies E_H = v_d B$), khiến các hạt tải tiếp tục chuyển động thẳng dọc theo chiều dài thanh dẫn.",
      "Lực từ Lorentz làm tăng tốc các hạt tải điện dọc theo thanh dẫn, khiến điện trở suất của thanh giảm về $0$."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Dưới tác dụng của lực từ Lorentz $\\vec{F}_L = q(\\vec{v}_d\\times\\vec{B})$, các hạt tải điện bị đẩy dạt sang một mép của thanh dẫn, tạo ra hai lớp điện tích trái dấu tích tụ ở hai mép đối diện. Hai lớp điện tích này sinh ra <strong>điện trường ngang Hall $\\vec{E}_H$</strong> hướng vuông góc với cả $\\vec{I}$ và $\\vec{B}$. Quá trình tích tụ dừng lại khi lực điện Hall cân bằng lực Lorentz: $|q|E_H = |q|v_d B \\implies E_H = v_d B$, và hiệu điện thế giữa hai mép ổn định tại $U_H = E_H d$.",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Trạng thái dừng Hiệu ứng Hall chính là một \"bộ lọc vận tốc tự nhiên\" bên trong thanh dẫn: <strong>$E_H = v_d B$</strong> (cân bằng $|q|E_H = |q|v_d B$)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án nói $\\vec{E}_H \\parallel \\vec{B}$ sai hoàn toàn về hình học không gian: ba phương $\\vec{I}$, $\\vec{B}$ và $\\vec{E}_H$ đôi một vuông góc nhau! Phương án nói không xảy ra ở kim loại sai thực tế (SBT Ch. 8 có ngay các bài đo Hiệu ứng Hall trên thanh Natri, Bạc và Đồng; kim loại chỉ có $U_H$ nhỏ hơn bán dẫn do mật độ hạt tải $n$ rất lớn)."
    }
  },
  {
    "id": "ch8-38",
    "chapter": 8,
    "topic": "Hiệu ứng Hall — Biểu thức mật độ hạt tải n & Hệ số Hall R_H",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Câu 97)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Trong một phép đo hiệu ứng Hall trên thanh dẫn kim loại Natri ($\\mathrm{Na}$, hạt tải là electron có độ lớn điện tích $e$), cường độ điện trường ngang Hall đo được là $E$, mật độ dòng điện chạy dọc thanh là $j$ và độ lớn cảm ứng từ vuông góc với thanh là $B$. Biểu thức đúng của mật độ electron dẫn $n$ (số electron trong một đơn vị thể tích) là:",
    "svg": null,
    "options": [
      "$n = \\dfrac{B E}{e j}$",
      "$n = \\dfrac{j E}{e B}$",
      "$n = \\dfrac{B j}{e E}$",
      "$n = \\dfrac{e E}{B j}$"
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Kết hợp hai hệ thức cơ bản của Hiệu ứng Hall:<br>1. Điều kiện cân bằng lực ở trạng thái dừng: $E = v_d B \\implies v_d = \\dfrac{E}{B}$.<br>2. Liên hệ mật độ dòng điện và tốc độ trôi: $j = n e v_d$.<br>Thay $v_d = \\dfrac{E}{B}$ vào $j = n e v_d \\implies j = n e \\dfrac{E}{B} \\implies \\mathbf{n = \\dfrac{B j}{e E}}$ (tương đương hệ số Hall $|R_H| = \\dfrac{1}{n e} = \\dfrac{E}{j B}$).",
      "shortcut": "<strong>Mẹo nhận diện nhanh (Kiểm tra tỉ lệ nghịch $E \\propto 1/n$):</strong> Vật dẫn có mật độ hạt tải $n$ càng <strong>LỚN</strong> (kim loại) thì hiệu ứng Hall $E$ càng <strong>NHỎ</strong> $\\implies E$ phải nằm ở <strong>MẪU số</strong>! Loại ngay 3 đáp án có $E$ trên tử trong 2 giây!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Phương án $\\dfrac{eE}{Bj}$ là bẫy đảo ngược tử – mẫu (cho ra đơn vị $\\mathrm{m^3}$ thay vì $\\mathrm{m^{-3}}$). Phương án $\\dfrac{BE}{ej}$ và $\\dfrac{jE}{eB}$ đều đặt nhầm điện trường Hall $E$ lên tử số, trái với thực tế vật lý $E = \\dfrac{Bj}{ne}$."
    }
  },
  {
    "id": "ch8-39",
    "chapter": 8,
    "topic": "Hiệu ứng Hall — Bẫy kích thước hình học (bề dày t vs bề rộng d)",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "sbt",
    "sourceLabel": "SBT Vật lý 1 – PH1003 (Chương 8, Chủ đề 6: Câu 99–103)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một bản thanh dẫn phẳng đồng chất có chiều dài $L$ (dọc theo dòng điện $I$), chiều rộng $d$ (khoảng cách giữa hai mép đặt đầu đo hiệu điện thế Hall $U_H$) và bề dày $t$ (kích thước dọc theo phương của từ trường đều $\\vec{B}$). Nếu giữ nguyên vật liệu ($n$), cường độ dòng điện $I$ và từ trường $B$, nhưng <strong>tăng gấp đôi chiều rộng $d$</strong> (giữ nguyên bề dày $t$), thì hiệu điện thế Hall $U_H$ sẽ thay đổi như thế nào?",
    "svg": null,
    "options": [
      "Tăng lên gấp đôi, vì $U_H = E_H d$ tỉ lệ thuận với khoảng cách $d$ giữa hai mép đo.",
      "Giảm đi một nửa, vì tiết diện $S = t\\cdot d$ tăng gấp đôi làm mật độ dòng giảm một nửa.",
      "Tăng lên $4$ lần vì cả diện tích bề mặt lẫn điện trường Hall đều tăng.",
      "Không đổi, vì $U_H = \\dfrac{I B}{n|q|t}$ chỉ phụ thuộc nghịch biến vào bề dày $t$ dọc theo phương $\\vec{B}$, không phụ thuộc chiều rộng $d$."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Ta có $I = n|q|v_d S = n|q|v_d (t\\cdot d) \\implies v_d = \\dfrac{I}{n|q|t d}$. Do đó:<br>• Điện trường Hall: $E_H = v_d B = \\dfrac{I B}{n|q|t d}$ (khi $d$ tăng gấp đôi, $E_H$ giảm đi một nửa!).<br>• Hiệu điện thế Hall giữa hai mép cách nhau $d$: $U_H = E_H\\cdot d = \\dfrac{I B}{n|q|t d}\\cdot d = \\mathbf{\\dfrac{I B}{n|q|t} = \\dfrac{|R_H| I B}{t}}$.<br>Chiều rộng $d$ đã <strong>tự triệt tiêu hoàn toàn</strong>! Vậy tăng gấp đôi $d$ làm $E_H$ giảm một nửa nhưng <strong>$U_H$ giữ nguyên KHÔNG ĐỔI</strong> (muốn tăng $U_H$ gấp đôi phải giảm bề dày $t$ dọc phương $\\vec{B}$ đi một nửa!).",
      "shortcut": "<strong>Mẹo nhận diện nhanh:</strong> Trong công thức $U_H = \\dfrac{I B}{n|q|t}$, ở dưới mẫu <strong>BẮT BUỘC là bề dày $t$ dọc theo phương $\\vec{B}$</strong> — chiều rộng $d$ giữa 2 cực đo đã triệt tiêu sạch! (Đó là lý do SBT Ch. 8 Câu 99–103 chỉ cần cho bề dày $t$ mà không cần cho bề rộng $d$!)",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Hai bẫy siêu tinh vi chia đôi học sinh: bạn nào chỉ nhìn $U_H = E_H d$ mà quên $E_H$ giảm khi giữ nguyên $I$ sẽ chọn nhầm \"tăng gấp đôi\"; bạn nào chỉ nhìn $v_d \\propto 1/S$ mà quên nhân lại với $d$ sẽ chọn nhầm \"giảm một nửa\". Cả hai thay đổi bù trừ nhau hoàn toàn!"
    }
  },
  {
    "id": "ch8-40",
    "chapter": 8,
    "topic": "Hiệu ứng Hall — Xác định dấu hạt tải điện (+ hay −) trên thanh dẫn",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research Chuẩn PH1003 (Halliday – Xác định dấu hạt tải Hiệu ứng Hall)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Một thanh dẫn phẳng đồng chất mang dòng điện quy ước không đổi $I$ chạy từ trái sang phải, đặt trong từ trường đều $\\vec{B}$ hướng vuông góc <strong>đi vào trong mặt phẳng hình vẽ ($\\otimes$)</strong> như hình vẽ. Dùng vôn kế nhạy đo hiệu điện thế giữa mép trên $M$ và mép dưới $N$ của thanh, ta thấy điện thế tại mép trên <strong>thấp hơn</strong> điện thế tại mép dưới ($V_M < V_N$). Kết luận nào sau đây là <strong>đúng</strong> về dấu của hạt tải điện chủ yếu và dấu của hệ số Hall $R_H = \\dfrac{1}{n q}$ trong thanh dẫn?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><g stroke='#147d7d' stroke-width='1.2' opacity='0.5'><circle cx='44' cy='40' r='8' fill='none'/><path d='M 40,36 L 48,44 M 48,36 L 40,44'/><circle cx='316' cy='40' r='8' fill='none'/><path d='M 312,36 L 320,44 M 320,36 L 312,44'/><circle cx='44' cy='182' r='8' fill='none'/><path d='M 40,178 L 48,186 M 48,178 L 40,186'/><circle cx='316' cy='182' r='8' fill='none'/><path d='M 312,178 L 320,186 M 320,178 L 312,186'/></g><text x='180' y='24' font-size='14' font-weight='bold' font-style='italic' fill='#147d7d' text-anchor='middle'>Từ trường đều B hướng vào trong (⊗)</text><rect x='74' y='74' width='212' height='74' rx='3' fill='#eef4fb' stroke='#1f4e8c' stroke-width='2.6'/><line x1='24' y1='111' x2='74' y2='111' stroke='#1f4e8c' stroke-width='2.8'/><polygon points='62.0,111.0 53.3,114.9 53.3,107.1' fill='#1f4e8c'/><line x1='286' y1='111' x2='336' y2='111' stroke='#1f4e8c' stroke-width='2.8'/><polygon points='326.0,111.0 317.3,114.9 317.3,107.1' fill='#1f4e8c'/><text x='46' y='98' font-size='16' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text><text x='310' y='98' font-size='16' font-weight='bold' font-style='italic' fill='#1f4e8c'>I</text><circle cx='180' cy='74' r='4' fill='#c00000'/><circle cx='180' cy='148' r='4' fill='#c00000'/><text x='180' y='58' font-size='14.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>Mép trên M (V_M thấp hơn)</text><text x='180' y='171' font-size='14.5' font-weight='bold' fill='#1a1a1a' text-anchor='middle'>Mép dưới N (V_N cao hơn)</text><line x1='90' y1='78' x2='90' y2='144' stroke='#666666' stroke-width='1.2' stroke-dasharray='3,2'/><text x='96' y='115' font-size='13.5' font-style='italic' fill='#666666'>d</text><text x='196' y='115' font-size='13' fill='#666666' text-anchor='middle'>Thanh dẫn (bề dày t ∥ B)</text><text x='180' y='204' font-size='12.5' font-weight='bold' fill='#c00000' text-anchor='middle'>Kết quả đo vôn kế: V_M &lt; V_N</text></svg>",
    "options": [
      "Không thể phân biệt dấu của hạt tải điện bằng Hiệu ứng Hall vì hạt dương và hạt âm tạo ra cùng dấu hiệu điện thế $V_M - V_N$.",
      "Hạt tải điện mang điện tích âm nhưng hệ số Hall luôn dương ($R_H > 0$) vì $R_H$ là hằng số vật liệu dương.",
      "Hạt tải điện chủ yếu mang điện tích âm (electron, ví dụ kim loại hoặc bán dẫn loại $n$) và hệ số Hall $R_H < 0$.",
      "Hạt tải điện chủ yếu mang điện tích dương (lỗ trống, bán dẫn loại $p$) và hệ số Hall $R_H > 0$."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Kiểm tra cả hai giả thiết khi dòng quy ước $I$ chạy sang phải và $\\vec{B}$ hướng vào trong ($\\otimes$):<br>• <strong>Nếu hạt tải là dương ($q > 0$):</strong> hạt chuyển động sang phải ($\\vec{v}_d \\to$), $\\vec{v}_d\\times\\vec{B}$ hướng lên trên $\\implies$ lực Lorentz $\\vec{F}_L$ đẩy hạt dương lên <strong>mép trên $M$</strong> $\\implies$ mép $M$ tích điện dương ($V_M > V_N$).<br>• <strong>Nếu hạt tải là âm (electron, $q < 0$):</strong> hạt chuyển động ngược dòng $I$ sang trái ($\\vec{v}_d \\leftarrow$), $\\vec{v}_d\\times\\vec{B}$ hướng xuống dưới, nhưng nhân $q < 0$ đảo chiều $\\implies$ lực Lorentz $\\vec{F}_L$ <strong>VẪN đẩy electron lên mép trên $M$</strong> $\\implies$ mép $M$ tích điện âm, mép $N$ thiếu electron nên tích dương ($V_M < V_N$)!<br>Đề bài đo thấy $V_M < V_N$ nên hạt tải chủ yếu chắc chắn mang <strong>điện tích âm (electron)</strong> và $R_H = \\dfrac{1}{nq} < 0$.",
      "shortcut": "<strong>Mẹo 3 giây Hiệu ứng Hall (Halliday):</strong> Với $I$ sang phải và $\\vec{B} (\\otimes)$, dù hạt tải $+$ hay $-$ thì lực Lorentz <strong>LUÔN đẩy chúng dạt lên CÙNG một mép trên $M$</strong>! Đo thấy $M$ có điện thế cao hơn $\\to$ hạt dương ($+$); thấp hơn $\\to$ hạt âm ($-$)!",
      "trapAnalysis": "<strong>Phân tích bẫy:</strong> Bẫy cực hiểm làm nhiều sinh viên chọn sai là nghĩ hạt âm bị đẩy xuống mép dưới $N$ (quên mất rằng hạt âm vừa chạy ngược chiều $I$ <em>vừa</em> mang dấu $q < 0$, đảo chiều 2 lần nên chiều đẩy về mép $M$ giữ nguyên!). Chính nhờ hạt dương và hạt âm tạo ra hiệu điện thế $V_M - V_N$ <strong>ngược dấu nhau</strong> mà Hiệu ứng Hall là công cụ thực nghiệm số 1 để đo dấu hạt tải trong vật lý chất rắn!"
    }
  }
);
