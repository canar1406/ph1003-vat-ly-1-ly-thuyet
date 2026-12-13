// Ngăn kéo Tra cứu Lý thuyết PH1003 — Quy ước sống còn, 34 Bẫy L.O.1 & Ma trận định tính 5 Chương (Heavietnam)
(function () {
  "use strict";

  window.VL1_CHEATSHEET = {
    // TAB 1: Quy ước sống còn PH1003, Sơ đồ cây dấu & Quy tắc bàn tay ⊙/⊗
    conventions: [
      {
        badge: "QUY ƯỚC #1 — SỐNG CÒN",
        title: "Quy ước dấu Nguyên lý I Nhiệt động lực học tại PH1003",
        formula: "$$\\Delta U = Q + A \\qquad \\text{với} \\qquad dA = -P\\,dV,\\quad A_{12} = -\\int_{V_1}^{V_2} P\\,dV$$",
        points: [
          "Hệ <strong>nhận nhiệt</strong>: $Q > 0$; hệ <strong>tỏa nhiệt</strong>: $Q < 0$.",
          "Hệ <strong>nhận công</strong> (bị nén, $dV < 0$): <strong>$A > 0$</strong>; hệ <strong>sinh công</strong> (giãn nở, $dV > 0$): <strong>$A < 0$</strong>.",
          "<strong>Cảnh báo giáo trình Mỹ:</strong> Halliday–Resnick / Serway định nghĩa $W$ là công hệ sinh ra nên viết $\\Delta U = Q - W$. Trong mọi câu hỏi PH1003, luôn khóa cứng: <strong>$\\Delta U = Q + A$, sinh công $A < 0$, nhận công $A > 0$</strong>!"
        ]
      },
      {
        badge: "QUY ƯỚC #2 — KHÓA CỨNG",
        title: "Số bậc tự do $i$ của khí lý tưởng đa nguyên tử",
        formula: "$$i = 3\\ (\\text{đơn}) \\quad|\\quad i = 5\\ (\\text{lưỡng}) \\quad|\\quad i = 6\\ (\\text{đa nguyên tử } \\ge 3 \\text{ nguyên tử})$$",
        points: [
          "<strong>Đơn nguyên tử</strong> ($\\mathrm{He, Ne, Ar, Kr, Xe}$): $i = 3$ ($3$ tịnh tiến) $\\implies \\gamma = \\frac{5}{3} \\approx 1{,}67$.",
          "<strong>Lưỡng nguyên tử</strong> ($\\mathrm{H_2, O_2, N_2, CO, HCl}$, Không khí): $i = 5$ ($3$ tịnh tiến $+ 2$ quay) $\\implies \\gamma = \\frac{7}{5} = 1{,}40$.",
          "<strong>Đa nguyên tử ($\\ge 3$ nguyên tử)</strong> — <strong>bao gồm cả phân tử thẳng $\\mathrm{CO}_2$</strong>, $\\mathrm{H_2O}$ (hơi), $\\mathrm{O_3, NH_3, CH_4}$: tại PH1003 luôn lấy <strong>$i = 6$</strong> ($3$ tịnh tiến $+ 3$ quay) $\\implies \\gamma = \\frac{4}{3} \\approx 1{,}33$."
        ]
      }
    ],

    signTreeAndGraphs: [
      {
        title: "Sơ đồ cây 3 giây quyết định dấu $\\Delta U, A, Q$ (Khí lý tưởng)",
        items: [
          "<strong>Bước 1 — Dấu $\\Delta U = \\frac{i}{2}nR\\Delta T$:</strong> Nhìn nhiệt độ $T$ $\\to$ $T$ tăng $\\Rightarrow \\Delta U > 0$; $T$ giảm $\\Rightarrow \\Delta U < 0$; đẳng nhiệt $\\Rightarrow \\Delta U = 0$.",
          "<strong>Bước 2 — Dấu $A = -\\int P\\,dV$:</strong> Nhìn thể tích $V$ $\\to$ giãn nở ($V_2 > V_1$) $\\Rightarrow$ sinh công (<strong>$A < 0$</strong>); nén ($V_2 < V_1$) $\\Rightarrow$ nhận công (<strong>$A > 0$</strong>); đẳng tích $\\Rightarrow A = 0$.",
          "<strong>Bước 3 — Dấu $Q = \\Delta U - A$:</strong> Nếu $\\Delta U > 0$ và $A \\le 0$ (giãn đẳng áp, tăng áp đẳng tích, giãn đẳng nhiệt) $\\Rightarrow$ chắc chắn nhận nhiệt (<strong>$Q > 0$</strong>)."
        ]
      },
      {
        title: "Mẹo đọc đồ thị 2 giây (Càng nằm dưới / gần trục $T$, thông số ẩn càng lớn!)",
        items: [
          "<strong>Trên $P\\text{-}V$:</strong> Đường đẳng nhiệt càng <strong>xa gốc $O$</strong> thì $T$ càng cao; tại cùng giao điểm, đường <strong>đoạn nhiệt luôn dốc hơn đường đẳng nhiệt đúng $\\gamma$ lần</strong>.",
          "<strong>Trên $P\\text{-}T$ (tia qua gốc $O$):</strong> Hệ số góc $k = \\frac{nR}{V} \\propto \\frac{1}{V}$ $\\Rightarrow$ đường nằm <strong>dưới (thoai thoải hơn)</strong> có <strong>thể tích $V$ LỚN HƠN</strong>.",
          "<strong>Trên $V\\text{-}T$ (tia qua gốc $O$):</strong> Hệ số góc $k = \\frac{nR}{P} \\propto \\frac{1}{P}$ $\\Rightarrow$ đường nằm <strong>dưới (thoai thoải hơn)</strong> có <strong>áp suất $P$ LỚN HƠN</strong>.",
          "<strong>CẢNH BÁO ĐỎ CHIỀU CHU TRÌNH:</strong> Quy tắc <em>thuận KĐH = Động cơ nhiệt</em> chỉ đúng trên <strong>$P\\text{-}V$</strong> và <strong>$T\\text{-}S$</strong> — <strong>TUYỆT ĐỐI KHÔNG</strong> áp máy móc cho đồ thị $V\\text{-}T$ hay $P\\text{-}T$!"
        ]
      }
    ],

    handRules: [
      {
        title: "Ký hiệu không gian 3D & Tích có hướng thuận",
        items: [
          "<strong>$\\odot$ (chấm tròn):</strong> Vectơ hướng <strong>đi RA</strong> khỏi trang giấy về phía mắt bạn (nhìn thấy đầu mũi tên).",
          "<strong>$\\otimes$ (dấu nhân):</strong> Vectơ hướng <strong>đi VÀO</strong> trong trang giấy (nhìn thấy đuôi lông tên).",
          "<strong>Vòng tròn thuận $(x, y, z)$:</strong> $\\vec{i} \\to \\vec{j} \\to \\vec{k} \\to \\vec{i}$ $\\implies$ $\\vec{i}\\times\\vec{j} = +\\vec{k}$, $\\vec{j}\\times\\vec{k} = +\\vec{i}$, $\\vec{k}\\times\\vec{i} = +\\vec{j}$ (ngược vòng thêm dấu <strong>$-$</strong>)."
        ]
      },
      {
        title: "Quy tắc bàn tay phải 3 bước cho Từ trường & Lực Lorentz",
        items: [
          "<strong>Dòng điện thẳng sinh $\\vec{B}$:</strong> Ngón cái chỉ chiều dòng $I$ $\\to$ 4 ngón tay khum chỉ chiều đường sức từ $\\vec{B}$ (vòng tròn: 4 ngón khum theo $I$, ngón cái chỉ $\\vec{B}$ tại tâm).",
          "<strong>Định lý Ampere $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\mu \\sum I_{\\text{in}}$:</strong> 4 ngón khum theo chiều mũi tên dọc $(C)$ $\\to$ ngón cái chỉ chiều dương của $I$. Đảo chiều $(C)$ $\\Rightarrow$ lưu số <strong>đổi dấu</strong>.",
          "<strong>Lực Lorentz $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$ (Vận tốc trước, Từ trường sau!):</strong> Tìm chiều $\\vec{v}\\times\\vec{B}$ bằng bàn tay phải. Nếu hạt là <strong>ELECTRON / ION ÂM ($q < 0$) $\\implies$ BẮT BUỘC LẬT NGƯỢC CHIỀU LẠI!</strong>",
          "<strong>Mẹo 3 giây Hiệu ứng Hall:</strong> Với dòng $I$ sang phải và $\\vec{B}$ hướng vào ($\\otimes$), cả hạt tải dương ($+$) lẫn electron ($-$) đều bị đẩy dạt về <strong>CÙNG MỘT MÉP TRÊN</strong>! Đo thấy mép trên điện thế cao hơn $\\Rightarrow$ hạt tải dương (bán dẫn loại $p$); thấp hơn $\\Rightarrow$ electron (kim loại / loại $n$)."
        ]
      },
      {
        title: "3 Phép lọc đáp án công thức chữ trong 5 giây",
        items: [
          "<strong>Kiểm tra thứ nguyên:</strong> $B \\sim \\frac{\\mu_0 I}{[L]} \\sim \\mu_0 J [L]$; $E \\sim \\frac{Q}{\\varepsilon_0 [L]^2} \\sim \\frac{\\sigma}{\\varepsilon_0} \\sim \\frac{\\lambda}{\\varepsilon_0 [L]} \\sim \\frac{\\rho [L]}{\\varepsilon_0}$.",
          "<strong>Kiểm tra giới hạn biên ($r\\to 0, r=R, \\varepsilon=1, \\alpha\\to 0$):</strong> Cầu điện môi đặc &amp; trụ đặc liên tục tại $r = R$; mật độ điện tích liên kết $\\sigma'$ phải bằng $0$ khi $\\varepsilon = 1$ (chứa thừa số $\\varepsilon - 1$).",
          "<strong>Kiểm tra không thứ nguyên:</strong> Hiệu suất luôn $0 < H < 1$; biểu thức trong $\\ln(\\dots)$ luôn là tỉ số không thứ nguyên."
        ]
      }
    ],

    // TAB 2: Trọn bộ 34 Bẫy Lý thuyết L.O.1 kinh điển (Ch. 4 → Ch. 8)
    traps34: [
      // Chương 4 (6 bẫy)
      { ch: 4, num: 1, title: "Bỏ qua kích thước ≠ Bỏ qua khối lượng", detail: "Phân tử khí lý tưởng được coi là chất điểm (bỏ qua thể tích riêng), nhưng <strong>CÓ khối lượng $m_0 > 0$ và CÓ động lượng $m_0\\vec{v}$</strong> — nếu $m_0 = 0$ sẽ không tạo ra áp suất lên thành bình." },
      { ch: 4, num: 2, title: "\"Hoàn toàn không tương tác\" là SAI", detail: "Phát biểu <em>\"phân tử KLT hoàn toàn không tương tác lẫn nhau\"</em> là <strong>SAI</strong>. Chuẩn phải là: <strong>chỉ tương tác khi va chạm hoàn toàn đàn hồi</strong> (bỏ qua lực hút/đẩy ở xa)." },
      { ch: 4, num: 3, title: "Động năng trung bình CHỈ phụ thuộc $T$", detail: "$\\bar{E}_t = \\frac{3}{2}k_B T$ <strong>không phụ thuộc áp suất $P$, thể tích $V$ hay khối lượng mol $M$</strong>. Ở cùng nhiệt độ $T$, $\\mathrm{H}_2$ nhẹ hơn $\\mathrm{O}_2$ 16 lần nên $v_{\\text{rms}}$ gấp 4 lần, nhưng động năng tịnh tiến trung bình của chúng <strong>bằng nhau</strong>." },
      { ch: 4, num: 4, title: "Vectơ vận tốc trung bình $= \\vec{0}$ ≠ $v_{\\text{rms}}$", detail: "Các phân tử chuyển động hỗn loạn đẳng hướng nên từng phân tử có tốc độ khác nhau và <strong>vectơ vận tốc trung bình $\\langle\\vec{v}\\rangle = \\vec{0}$</strong>; chỉ có tốc độ căn quân phương $v_{\\text{rms}}$ mới cỡ vài trăm $\\mathrm{m/s}$." },
      { ch: 4, num: 5, title: "Nguồn gốc các định luật đẳng quá trình", detail: "Các định luật Boyle–Mariotte, Charles, Gay–Lussac ban đầu được tìm ra bằng <strong>thực nghiệm trên khí thực ở áp suất thấp</strong>, không phải suy diễn thuần lý thuyết trước rồi mới làm thí nghiệm." },
      { ch: 4, num: 6, title: "Bơm thêm khí vào bình kín KHÔNG phải đẳng tích", detail: "Bơm thêm khí làm <strong>thay đổi số mol $n$</strong> (hệ hở), nên <strong>không phải</strong> quá trình đẳng tích của một lượng khí xác định." },

      // Chương 5 (8 bẫy)
      { ch: 5, num: 7, title: "Phạm vi áp dụng Nguyên lý I NĐLH", detail: "Nói <em>\"Nguyên lý I chỉ đúng cho khí lý tưởng\"</em> hoặc <em>\"là bảo toàn động năng\"</em> là <strong>SAI</strong>. Nguyên lý I là định luật <strong>bảo toàn năng lượng toàn phần</strong> và đúng cho <strong>mọi hệ vật chất (rắn, lỏng, khí)</strong>." },
      { ch: 5, num: 8, title: "Quan hệ giữa Nguyên lý I và Nguyên lý II", detail: "Nguyên lý II <strong>KHÔNG phải hệ quả của Nguyên lý I</strong> và cũng <strong>KHÔNG mâu thuẫn với Nguyên lý I</strong> — nó là nguyên lý độc lập bổ sung <strong>chiều diễn biến tự nhiên</strong> của quá trình." },
      { ch: 5, num: 9, title: "Hình dạng chu trình Carnot trên $T\\text{-}S$", detail: "Trên giản đồ $T\\text{-}S$, chu trình Carnot (2 đẳng nhiệt + 2 đoạn nhiệt thuận nghịch) luôn là một <strong>HÌNH CHỮ NHẬT</strong> (không phải hình tròn hay bắt buộc hình vuông)." },
      { ch: 5, num: 10, title: "Hệ số làm lạnh máy lạnh $\\varepsilon_{\\text{ML}}$ có thể $> 1$", detail: "Khác với hiệu suất động cơ nhiệt luôn $H < 1$, hệ số làm lạnh $\\varepsilon_{\\text{ML}} = \\frac{Q_2}{A}$ có thể <strong>lớn hơn $1$, bằng $1$ hoặc nhỏ hơn $1$</strong>; còn bơm nhiệt luôn có $\\varepsilon_{\\text{BN}} = \\varepsilon_{\\text{ML}} + 1 > 1$." },
      { ch: 5, num: 11, title: "Hạ nhiệt độ KHÔNG bắt buộc phải tỏa nhiệt", detail: "Trong quá trình <strong>giãn đoạn nhiệt</strong> ($Q = 0$), khí thực hiện công làm nhiệt độ giảm mạnh mà <strong>không tỏa chút nhiệt nào</strong>. Ngược lại, giãn đẳng nhiệt nhận nhiệt $Q > 0$ nhưng nhiệt độ và nội năng không đổi." },
      { ch: 5, num: 12, title: "Hiện tượng xảy ra cực nhanh = Quá trình đoạn nhiệt", detail: "Mở nút chai champagne tạo sương mờ, khí nén trong cục nóng máy lạnh, hơi xì van nồi áp suất, kéo giãn nhanh dây cao su, bóp bẹp nhanh bóng bàn đều là các quá trình <strong>gần đoạn nhiệt</strong> (không kịp trao đổi nhiệt)." },
      { ch: 5, num: 13, title: "Entropy hệ cô lập khi nước đóng băng vẫn TĂNG", detail: "Thả đá lạnh làm nước lỏng đông đặc trong bình cô lập: $\\Delta S_{\\text{nước}} < 0$ nhưng $\\Delta S_{\\text{đá}} > |\\Delta S_{\\text{nước}}|$, do đó <strong>tổng $\\Delta S_{\\text{hệ cô lập}} > 0$</strong> (không bao giờ âm!)." },
      { ch: 5, num: 14, title: "Entropy sau một chu trình kín luôn bằng $0$", detail: "Vì $S$ là <strong>hàm trạng thái</strong> (cùng với $U, P, V, T$ — ngược lại $Q, A$ là hàm quá trình), sau một chu trình kín bất kỳ, độ biến thiên entropy của khối khí luôn <strong>$\\Delta S_{\\text{khí}} = 0$</strong>." },

      // Chương 6 (7 bẫy)
      { ch: 6, num: 15, title: "Định lý Earnshaw — Không tồn tại cân bằng tĩnh bền", detail: "Từ Định lý Gauss chứng minh được <strong>KHÔNG TỒN TẠI</strong> hệ điện tích điểm tự do ở trạng thái <strong>cân bằng tĩnh bền</strong> chỉ dưới tác dụng của lực tĩnh điện." },
      { ch: 6, num: 16, title: "Độ lớn $E$ bằng nhau ≠ Vectơ $\\vec{E}$ bằng nhau", detail: "Tại các điểm cách đều sợi dây thẳng dài vô hạn, <strong>độ lớn $E$ bằng nhau</strong>, nhưng <strong>vectơ $\\vec{E}$ khác nhau</strong> vì chúng hướng tỏa tròn theo các phương bán kính khác nhau." },
      { ch: 6, num: 17, title: "Chiều dịch chuyển tự do của điện tích dương vs âm", detail: "Đường sức $\\vec{E}$ hướng từ <strong>$V$ cao $\\to V$ thấp</strong>. Do $\\vec{F} = q\\vec{E}$ nên <strong>điện tích dương ($+$) tự do chạy về nơi $V$ THẤP</strong>, còn <strong>electron ($-$) tự do chạy về nơi $V$ CAO</strong>." },
      { ch: 6, num: 18, title: "Con số $12\\ \\mathrm{V}$ trên pin là Hiệu điện thế, KHÔNG cố định mốc", detail: "$U = V_+ - V_- = 12\\ \\mathrm{V}$ chỉ cho biết độ chênh lệch điện thế giữa hai cực; <strong>không có nghĩa</strong> cực dương bắt buộc $12\\ \\mathrm{V}$ và cực âm bắt buộc $0\\ \\mathrm{V}$ (giá trị $V$ phụ thuộc mốc chọn)." },
      { ch: 6, num: 19, title: "Lực hấp dẫn vs Lực tĩnh điện trong nguyên tử", detail: "Trong nguyên tử, lực hấp dẫn giữa proton và electron vẫn tồn tại ở mọi khoảng cách nhưng <strong>vô cùng nhỏ ($\\sim 10^{-39}$ lần)</strong> so với lực tĩnh điện, không phải <em>\"chỉ tác dụng ở lớp xa\"</em>." },
      { ch: 6, num: 20, title: "Phạm vi của Định lý Gauss điện trường", detail: "Định lý Gauss $\\oint \\vec{E}\\cdot d\\vec{S} = \\frac{\\sum q_{\\text{in}}}{\\varepsilon_0\\varepsilon}$ <strong>CHỈ áp dụng cho MẶT KÍN</strong> (không áp dụng cho mặt hở), đúng với mọi trường tĩnh điện và chỉ phụ thuộc tổng đại số điện tích <em>bên trong</em> mặt kín." },
      { ch: 6, num: 21, title: "Bẫy hạt Neutron trong điện trường", detail: "Hạt <strong>Neutron không mang điện ($q = 0$)</strong> nên lực điện tác dụng lên nó <strong>luôn bằng $0$</strong> bất kể đặt trong điện trường mạnh đến đâu!" },

      // Chương 7 (6 bẫy)
      { ch: 7, num: 22, title: "Trong kim loại CHỈ CÓ ELECTRON di chuyển", detail: "Khi cho hai vật kim loại chạm nhau, các ion dương nằm cố định tại nút mạng; <strong>CHỈ CÓ ELECTRON ($-$)</strong> di chuyển từ vật điện thế thấp sang vật điện thế cao — không có điện tích dương chạy sang!" },
      { ch: 7, num: 23, title: "Chạm 2 vật dẫn: bằng nhau là ĐIỆN THẾ $V$, không phải $q$", detail: "Sau khi nối dây / chạm hai vật dẫn, cái bằng nhau là <strong>điện thế ($V_1 = V_2$)</strong>, không phải điện tích (chỉ $q_1 = q_2$ khi hai vật giống hệt nhau); vật có bán kính nhỏ hơn có $|\\sigma|$ và $E_{\\text{bề mặt}}$ <strong>lớn hơn</strong>." },
      { ch: 7, num: 24, title: "Vật cách điện (điện môi) KHÔNG phải vật đẳng thế", detail: "Chỉ <strong>vật dẫn</strong> cân bằng tĩnh điện mới đẳng thế và có $E_{\\text{trong}} = 0, \\rho_{\\text{trong}} = 0$. Vật cách điện có thể mang điện tích bên trong thể tích và <strong>không đẳng thế</strong>." },
      { ch: 7, num: 25, title: "Cọ xát vật cách điện: Trái dấu & Khu trú tại chỗ", detail: "Hai vật cách điện cọ xát với nhau nhiễm điện <strong>trái dấu</strong> (cùng độ lớn), và điện tích trên vật cách điện <strong>khu trú tại vùng cọ xát</strong> chứ không lan đều khắp bề mặt." },
      { ch: 7, num: 26, title: "Trong tụ phẳng: $\\vec{E}$ ĐỀU, chỉ có $V$ mới tăng đều", detail: "Phát biểu <em>\"điện trường trong tụ phẳng tăng đều từ bản âm sang bản dương\"</em> là <strong>SAI</strong>! Giữa hai bản tụ phẳng lý tưởng, $\\vec{E}$ là <strong>điện trường đều</strong> (hướng từ $+$ sang $-$); chỉ có <strong>điện thế $V$</strong> mới tăng đều từ bản âm sang bản dương." },
      { ch: 7, num: 27, title: "Mật độ năng lượng điện trường $w_e$ CÓ phụ thuộc $\\varepsilon$", detail: "$w_e = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2$ (đơn vị $\\mathrm{J/m^3}$, khác năng lượng toàn phần $W$ tính bằng $\\mathrm{J}$) <strong>có phụ thuộc</strong> vào hằng số điện môi $\\varepsilon$ của môi trường." },

      // Chương 8 (7 bẫy)
      { ch: 8, num: 28, title: "Lực từ Lorentz KHÔNG BAO GIỜ sinh công", detail: "Vì $\\vec{F}_L = q(\\vec{v}\\times\\vec{B}) \\perp \\vec{v}$ mọi lúc, kể cả trong <strong>từ trường KHÔNG ĐỀU</strong>, lực từ không sinh công $\\Rightarrow$ <strong>động năng $K$ và tốc độ $v$ luôn không đổi</strong>, chỉ đổi hướng $\\vec{v}$ (làm đổi vectơ động lượng $\\vec{p}$). Trong Cyclotron, <strong>điện trường</strong> mới là thứ tăng tốc hạt!" },
      { ch: 8, num: 29, title: "Từ trường trong Solenoid dòng $I(t)$ biến thiên KHÔNG tĩnh", detail: "Bên trong ống Solenoid lý tưởng, từ trường luôn <strong>đều</strong> về không gian; nhưng nếu dòng điện $I(t)$ biến thiên theo thời gian thì từ trường đó <strong>KHÔNG phải từ trường tĩnh</strong>!" },
      { ch: 8, num: 30, title: "Mặt kín chứa nửa cục nam châm vẫn có $\\Phi_B = 0$", detail: "Đường sức từ là đường cong <strong>kín</strong>, đi xuyên qua cả lòng nam châm (từ Nam $\\to$ Bắc). Theo Định lý Gauss từ trường, $\\oint_S \\vec{B}\\cdot d\\vec{S} = 0$ cho <strong>MỌI mặt kín</strong> dù chứa nam châm hay dòng điện." },
      { ch: 8, num: 31, title: "Lưu số từ trường ≠ $0$ (Trường xoáy!)", detail: "Khác với trường tĩnh điện ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$, trường thế), từ trường là <strong>trường xoáy</strong> nên $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\mu\\sum I_{\\text{in}}$ có thể khác $0$ và <strong>đổi dấu</strong> khi đảo chiều đường cong kín $(C)$." },
      { ch: 8, num: 32, title: "Hai dây song song: CÙNG chiều HÚT — NGƯỢC chiều ĐẨY", detail: "Ngược hoàn toàn với điện tích cùng dấu đẩy nhau! Các vòng lò xo mang dòng điện chạy cùng chiều sẽ <strong>hút nhau làm lò xo co lại</strong>." },
      { ch: 8, num: 33, title: "Quỹ đạo hạt bay vào từ trường đều KHÔNG luôn là đường tròn", detail: "Có 3 trường hợp theo góc $\\alpha = (\\vec{v}, \\vec{B})$: $\\alpha = 0^\\circ/180^\\circ \\to$ <strong>thẳng đều</strong>; $\\alpha = 90^\\circ \\to$ <strong>tròn đều</strong>; $0^\\circ < \\alpha < 90^\\circ \\to$ <strong>xoắn ốc trụ đều</strong>. Tần số góc $\\omega$, chu kỳ $T$ độc lập với $v$ và $R$!" },
      { ch: 8, num: 34, title: "Dây thẳng vuông góc đi qua tâm vòng tròn: Lực từ $= 0$", detail: "Đường sức từ do dây thẳng dài sinh ra là các vòng tròn đồng tâm nên <strong>tiếp tuyến (song song)</strong> tại mọi phần tử của vòng dây tròn đồng tâm $\\Rightarrow \\sin\\alpha = 0 \\implies \\vec{F} = \\vec{0}$!" }
    ],

    // TAB 3: Bảng nhận diện Công thức lõi & So sánh định tính 5 Chương
    matrices: [
      {
        chapter: 4,
        title: "Ch. 4 — Ba Đẳng Quá Trình, Bậc Tự Do & Vận Tốc Maxwell",
        headers: ["Khía cạnh", "Công thức / Quan hệ cốt lõi", "Điểm định tính hay hỏi thi"],
        rows: [
          ["Trạng thái & Hỗn hợp", "$PV = nRT = Nk_BT$; $P = n_0 k_BT$; $\\rho = \\frac{PM}{RT}$; $P = \\sum P_k$", "Hai bình thông nhau (cùng khí, đẳng nhiệt <em>hoặc</em> cách nhiệt) đều có $P = \\frac{P_1V_1+P_2V_2}{V_1+V_2}$."],
          ["3 Đẳng quá trình", "Đẳng nhiệt $PV=\\text{const}$; Đẳng tích $P/T=\\text{const}$; Đẳng áp $V/T=\\text{const}$", "Hypebol $P\\text{-}V$ xa gốc $\\to T$ lớn; tia $P\\text{-}T$ nằm dưới $\\to V$ lớn; tia $V\\text{-}T$ nằm dưới $\\to P$ lớn."],
          ["Nội năng & Động năng", "$\\bar{E}_t = \\frac{3}{2}k_BT$; $\\bar{E} = \\frac{i}{2}k_BT$; $U = \\frac{i}{2}nRT = \\frac{i}{2}PV$", "$i = 3$ (đơn), $5$ (lưỡng), <strong>$6$ (đa, gồm $\\mathrm{CO}_2$)</strong>. $U$ và $\\bar{E}$ chỉ phụ thuộc $T$."],
          ["Phân bố Maxwell", "$v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}} < \\bar{v} = \\sqrt{\\frac{8RT}{\\pi M}} < v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$", "Tỷ lệ cố định $\\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3}$. Tăng $T$ $\\to$ đỉnh phân bố dịch phải và hạ thấp xuống."]
        ]
      },
      {
        chapter: 5,
        title: "Ch. 5 — 4 Quá Trình NĐLH, 3 Máy Nhiệt & Entropy",
        headers: ["Quá trình / Máy", "Đặc trưng $\\Delta U, A, Q, \\Delta S$ (PH1003)", "Mẹo so sánh định tính"],
        rows: [
          ["Đẳng tích ($V=\\text{const}$)", "$A = 0$; $Q = \\Delta U = nC_V\\Delta T$; $\\Delta S = nC_V\\ln\\frac{T_2}{T_1}$", "Toàn bộ nhiệt nhận vào chỉ làm tăng nội năng $U$."],
          ["Đẳng áp ($P=\\text{const}$)", "$A = -nR\\Delta T$; $Q = nC_P\\Delta T$; $C_P - C_V = R$", "Tỷ lệ vàng cố định: $Q : |A| : \\Delta U = (i+2) : 2 : i$."],
          ["Đẳng nhiệt ($T=\\text{const}$)", "$\\Delta U = 0$; $A = -Q = -nRT\\ln\\frac{V_2}{V_1}$; $\\Delta S = nR\\ln\\frac{V_2}{V_1}$", "Giãn đẳng nhiệt: nhận nhiệt ($Q>0$), sinh công ($A<0$), nội năng không đổi."],
          ["Đoạn nhiệt ($Q=0$)", "$PV^\\gamma = \\text{const}$; $A = \\Delta U$; $\\Delta S = 0$ (nếu thuận nghịch)", "Dốc hơn đường đẳng nhiệt $\\gamma$ lần; giãn đoạn nhiệt làm $T$ giảm mạnh."],
          ["3 Máy nhiệt & Carnot", "ĐCN: $H = 1 - \\frac{T_2}{T_1} < 1$; ML: $\\varepsilon_{\\text{ML}} = \\frac{T_2}{T_1-T_2}$; BN: $\\varepsilon_{\\text{BN}} = \\varepsilon_{\\text{ML}} + 1$", "Chỉ số 1 = nguồn nóng $T_1$, chỉ số 2 = nguồn lạnh $T_2$. Carnot có hiệu suất cực đại; đồ thị $T\\text{-}S$ là hình chữ nhật."],
          ["Entropy hệ cô lập", "$dS = \\frac{\\delta Q_{\\text{tn}}}{T}$; $\\Delta S_{\\text{cô lập}} \\ge 0$; Giãn tự do KLT: $\\Delta S = nR\\ln\\frac{V_2}{V_1} > 0$", "Thuận nghịch $\\Delta S = 0$; bất thuận nghịch $\\Delta S > 0$; chu trình kín $\\Delta S_{\\text{khí}} = 0$."]
        ]
      },
      {
        chapter: 6,
        title: "Ch. 6 — Đối Chiếu $E(r), V(r)$ Gauss, Gradient & Lưỡng Cực",
        headers: ["Hệ vật / Quan hệ", "Miền trong ($r < R$) / Biểu thức", "Miền ngoài ($r \\ge R$) / Nhận diện"],
        rows: [
          ["Cầu dẫn / Mặt cầu rỗng", "$E_{\\text{in}} = 0$; $V_{\\text{in}} = \\frac{kQ}{\\varepsilon R} = \\text{const}$", "$E_{\\text{out}} = \\frac{k|Q|}{\\varepsilon r^2}$; $E$ nhảy bậc tại $r=R$, $V$ liên tục."],
          ["Cầu điện môi đặc đều $\\rho$", "$E_{\\text{in}} = \\frac{\\rho r}{3\\varepsilon_0\\varepsilon} \\propto r$; $V_{\\text{in}} = \\frac{kQ}{2\\varepsilon R}(3 - \\frac{r^2}{R^2})$", "$E$ tuyến tính tăng từ $0\\to R$, liên tục tại $r=R$; $V_{\\text{tâm}} = 1{,}5\\,V_{\\text{mặt}}$."],
          ["Trụ dài đặc $\\rho$ / Dây vô hạn", "Trụ đặc: $E_{\\text{in}} = \\frac{\\rho r}{2\\varepsilon_0\\varepsilon} \\propto r$ (trụ rỗng $=0$)", "Ngoài trụ / dây dài: $E = \\frac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon r} \\propto \\frac{1}{r}$."],
          ["Mặt phẳng vô hạn &amp; Vòng dây", "1 mặt phẳng: $E = \\frac{|\\sigma|}{2\\varepsilon_0\\varepsilon}$ (độc lập $d$!)", "Trục vòng dây: $E = \\frac{k|Q|x}{\\varepsilon(R^2+x^2)^{3/2}}$ đạt cực đại tại $x = R/\\sqrt{2}$."],
          ["Gradient, Mặt đẳng thế &amp; Lưỡng cực", "$\\vec{E} = -\\nabla V$; $\\vec{E} \\perp$ mặt đẳng thế, từ $V$ cao $\\to$ thấp", "$\\vec{p}_e = q\\vec{l}$ (từ $-$ sang $+$); trong $\\vec{E}$ đều $\\sum\\vec{F}=\\vec{0}$ (chỉ quay), $\\theta=0^\\circ$ bền."]
        ]
      },
      {
        chapter: 7,
        title: "Ch. 7 — Ma Trận Bẫy Tụ Nối/Ngắt Nguồn, Vật Dẫn & Điện Môi",
        headers: ["Thao tác trên tụ phẳng $(C_0, Q_0, U_0, E_0, W_0)$", "$C$ &amp; $Q$ &amp; $U$", "Điện trường $E$ &amp; Năng lượng $W$ (BẪY!)"],
        rows: [
          ["1. NỐI NGUỒN ($U = \\text{const}$) + Chèn $\\varepsilon$", "$C$ tăng $\\varepsilon$, $Q$ tăng $\\varepsilon$, <strong>$U$ không đổi</strong>", "<strong>$E = U/d$ KHÔNG ĐỔI</strong> (bẫy!); $W = \\frac{1}{2}CU^2$ tăng $\\varepsilon$ lần."],
          ["2. NGẮT NGUỒN ($Q = \\text{const}$) + Chèn $\\varepsilon$", "$C$ tăng $\\varepsilon$, <strong>$Q$ không đổi</strong>, $U$ giảm $\\varepsilon$", "$E$ giảm $\\varepsilon$ lần; $W = \\frac{Q^2}{2C}$ giảm $\\varepsilon$ lần."],
          ["3. NỐI NGUỒN ($U = \\text{const}$) + Kéo dãn $d$ ($k$ lần)", "$C$ giảm $k$, $Q$ giảm $k$, <strong>$U$ không đổi</strong>", "$E = U/d$ giảm $k$ lần; $W = \\frac{1}{2}CU^2$ giảm $k$ lần."],
          ["4. NGẮT NGUỒN ($Q = \\text{const}$) + Kéo dãn $d$ ($k$ lần)", "$C$ giảm $k$, <strong>$Q$ không đổi</strong>, $U$ tăng $k$", "<strong>$E = \\frac{Q}{\\varepsilon_0\\varepsilon S}$ KHÔNG ĐỔI</strong> (bẫy!); $W = \\frac{Q^2}{2C}$ tăng $k$ lần."],
          ["Vỏ cầu dẫn &amp; Biên điện môi", "Vỏ chứa $q$ ở tâm: $q_{\\text{in}} = -q$, $q_{\\text{out}} = Q_{\\text{vỏ}}+q$", "Điện môi: $\\chi_e = \\varepsilon - 1$, $\\sigma' = \\sigma\\frac{\\varepsilon-1}{\\varepsilon}$; qua mặt phân cách: <strong>$E_{1t}=E_{2t},\\ D_{1n}=D_{2n}$</strong>."]
        ]
      },
      {
        chapter: 8,
        title: "Ch. 8 — Nhận Diện 7 Cấu Hình $B$, Lorentz, Cyclotron & Hall",
        headers: ["Cấu hình / Hiện tượng", "Công thức chuẩn PH1003", "Tính chất định tính &amp; Điều kiện nhận diện"],
        rows: [
          ["Dây thẳng &amp; Cung tròn", "Đoạn thẳng: $\\frac{\\mu_0\\mu I}{4\\pi h}(\\sin\\theta_2\\pm\\sin\\theta_1)$; Cung: $\\frac{\\mu_0\\mu I}{4\\pi R}\\alpha$", "Đoạn dây kéo dài qua $M \\Rightarrow B=0$; góc cung $\\alpha$ bắt buộc tính bằng <strong>radian</strong>."],
          ["Solenoid &amp; Toroid", "Solenoid: $B_{\\text{in}} = \\mu_0\\mu nI$ (ngoài $=0$); Toroid: $\\frac{\\mu_0\\mu NI}{2\\pi r}$", "Solenoid đều, <strong>độc lập bán kính tiết diện</strong>; Toroid <strong>không đều</strong> ($\\propto 1/r$ trong lõi, ngoài $=0$)."],
          ["Dây trụ đặc ($r<R$) vs Ống rỗng", "Trụ đặc đều: $B_{\\text{in}} = \\frac{\\mu_0\\mu I r}{2\\pi R^2} \\propto r$; Rỗng: $B_{\\text{in}} = 0$", "Bên ngoài cả hai đều là $\\frac{\\mu_0\\mu I}{2\\pi r}$; nếu $J = br^k \\Rightarrow B_{\\text{in}} \\propto r^{k+1}$."],
          ["Lực Ampere &amp; Khung kín", "Dây cong $AB$ trong $\\vec{B}$ đều: $\\vec{F} = I\\overrightarrow{AB}\\times\\vec{B}$", "Mọi mạch kín trong $\\vec{B}$ đều có <strong>$\\sum\\vec{F} = \\vec{0}$</strong> (chỉ xoay bởi $\\vec{M} = NI\\vec{S}\\times\\vec{B}$)."],
          ["Lorentz, Lọc $v$ &amp; Cyclotron", "$R = \\frac{mv\\sin\\alpha}{|q|B}$, $T = \\frac{2\\pi m}{|q|B}$; Lọc $v = \\frac{E}{B}$; $K_{\\max} = \\frac{q^2B^2R^2}{2m}$", "$T, f, \\omega$ <strong>độc lập với $v$ và $R$</strong>; bộ lọc $v=E/B$ <strong>độc lập với $q, m$</strong>; lực từ không sinh công."],
          ["Hiệu ứng Hall", "$E_H = v_d B$; $U_H = \\frac{IB}{n|q|t} = \\frac{|R_H|IB}{t}$; $R_H = \\frac{1}{nq}$", "Dưới mẫu là <strong>bề dày $t$ dọc phương $\\vec{B}$</strong> (không phải bề rộng $d$); dấu $U_H$ cho biết dấu hạt tải."]
        ]
      }
    ]
  };
})();
