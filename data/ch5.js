// Chương 5: Các nguyên lý Nhiệt động lực học — 40 câu 100% Lý thuyết (L.O.1 & Định tính)
// Chuẩn PH1003 HCMUT: Quy ước dấu ΔU = Q + A (dA = -P dV; nhận công A > 0, sinh công A < 0); khí đa nguyên tử (kể cả CO2) lấy i = 6.
// Phân bổ: 24 Đề thi thật HCMUT (60%) + 8 SBT PH1003 (20%) + 8 Deep Research chuẩn PH1003 (20%)
// Phân bổ qType: 12 concept_tf + 10 qualitative + 8 formula_id + 10 graph_dir (10 hình Inline SVG sắc nét)

window.VL1_BANK.push(
  // =========================================================================
  // PHẦN 1: PHÁT BIỂU ĐÚNG / SAI (concept_tf — 12 câu: ch5-01 .. ch5-12)
  // =========================================================================
  {
    id: "ch5-01",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 6)",
    difficulty: "basic",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>sai</strong>?",
    svg: null,
    options: [
      "Nguyên lý II Nhiệt động lực học có thể phát biểu đại ý là: quá trình truyền nhiệt tự nhiên chỉ diễn ra theo một chiều.",
      "Nguyên lý I Nhiệt động lực học chỉ áp dụng cho khí lý tưởng.",
      "Một phân tử khí lý tưởng lưỡng nguyên tử có $5$ bậc tự do.",
      "Giữa các động cơ nhiệt hoạt động với cùng hai nguồn nhiệt nóng – lạnh, động cơ chạy theo chu trình Carnot có hiệu suất cao nhất."
    ],
    answer: 1,
    explanation: {
      core: "Nguyên lý I Nhiệt động lực học ($\\Delta U = Q + A$) thực chất là <strong>định luật bảo toàn và chuyển hóa năng lượng</strong> áp dụng cho các quá trình nhiệt động. Do đó, nó đúng phổ quát cho <strong>mọi hệ vật chất</strong> (chất rắn, chất lỏng, khí thực, khí lý tưởng), hoàn toàn không bị giới hạn ở khí lý tưởng.",
      shortcut: "Gặp cụm từ \"Nguyên lý I chỉ đúng cho khí lý tưởng\" hoặc \"chỉ đúng cho chất khí\" $\\Rightarrow$ khoanh <strong>SAI</strong> trong 2 giây!",
      trapAnalysis: "Phương án A đúng theo phát biểu Clausius (nhiệt tự truyền từ vật nóng sang vật lạnh). Phương án C đúng theo quy ước bậc tự do PH1003 ($i = 3$ đơn nguyên tử, $i = 5$ lưỡng nguyên tử, $i = 6$ đa nguyên tử). Phương án D đúng theo định lý Carnot ($H \\le H_{\\text{Carnot}} = 1 - T_2/T_1$). Chỉ phương án B thu hẹp sai phạm vi áp dụng của Nguyên lý I."
    }
  },
  {
    id: "ch5-02",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 1)",
    difficulty: "basic",
    isTrap: true,
    stem: "Chọn phát biểu <strong>đúng</strong> cho khí lý tưởng:",
    svg: null,
    options: [
      "Entropy và nhiệt lượng đều là hàm trạng thái, không phải hàm quá trình.",
      "Nhiệt độ, áp suất, thể tích và công đều là hàm trạng thái, không phải hàm quá trình.",
      "Nội năng là hàm trạng thái, không phải hàm quá trình.",
      "Một hệ nhiệt động cô lập có xảy ra trao đổi nhiệt giữa các thành phần bên trong thì entropy của hệ luôn không đổi."
    ],
    answer: 2,
    explanation: {
      core: "Nội năng $U = \\dfrac{i}{2}nRT$ của khí lý tưởng chỉ phụ thuộc vào trạng thái nhiệt động hiện tại (nhiệt độ tuyệt đối $T$), không phụ thuộc vào con đường biến đổi từ trạng thái đầu đến trạng thái cuối, nên $U$ là <strong>hàm trạng thái</strong> (độ biến thiên trên chu trình kín $\\oint dU = 0$).",
      shortcut: "Nhớ ranh giới tuyệt đối: <strong>Hàm trạng thái</strong> = $\\{U, S, P, V, T\\}$; <strong>Hàm quá trình</strong> = $\\{Q, A\\}$ (chỉ có 2 đại lượng!).",
      trapAnalysis: "Phương án A sai vì nhiệt lượng $Q$ là hàm quá trình (chỉ $S$ là hàm trạng thái). Phương án B sai vì công $A$ là hàm quá trình (phụ thuộc đường đi trên đồ thị $P\\text{-}V$). Phương án D sai vì trao đổi nhiệt giữa các phần khác nhiệt độ trong hệ cô lập là quá trình bất thuận nghịch nên entropy của hệ phải <strong>tăng</strong> ($\\Delta S > 0$)."
    }
  },
  {
    id: "ch5-03",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 4)",
    difficulty: "medium",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>sai</strong>?",
    svg: null,
    options: [
      "Nguyên lý I Nhiệt động lực học có bản chất là định luật bảo toàn động năng của các phân tử khí.",
      "Nguyên lý II Nhiệt động lực học có thể phát biểu đại ý là: mức độ hỗn loạn của một hệ cô lập luôn tăng hoặc giữ không đổi.",
      "Số bậc tự do của phân tử khí $\\mathrm{H}_2$ (theo quy ước PH1003) bằng $5$.",
      "Hiệu suất của động cơ nhiệt bằng tỉ số giữa độ lớn công sinh ra và nhiệt lượng nhận được từ nguồn nóng trong một chu trình."
    ],
    answer: 0,
    explanation: {
      core: "Nguyên lý I Nhiệt động lực học là định luật <strong>bảo toàn năng lượng toàn phần</strong> (bao gồm nội năng — gồm cả động năng nhiệt lẫn thế năng tương tác phân tử đối với hệ tổng quát — cùng sự chuyển hóa giữa nhiệt lượng và công cơ học), KHÔNG phải chỉ bảo toàn động năng hay bảo toàn động lượng.",
      shortcut: "Nguyên lý I = Bảo toàn <strong>năng lượng toàn phần</strong>; thấy \"bảo toàn động năng\" hoặc \"bảo toàn động lượng\" là bẫy đánh tráo khái niệm!",
      trapAnalysis: "Phương án B đúng theo nguyên lý tăng entropy ($\\Delta S_{\\text{cô lập}} \\ge 0$). Phương án C đúng vì $\\mathrm{H}_2$ là khí lưỡng nguyên tử ($i = 3 + 2 = 5$). Phương án D đúng theo định nghĩa hiệu suất động cơ nhiệt $H = |A|/Q_1$."
    }
  },
  {
    id: "ch5-04",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K21 (Mã 2201, Câu 18)",
    difficulty: "medium",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>sai</strong> khi nói về nội năng, công và nhiệt lượng theo quy ước PH1003?",
    svg: null,
    options: [
      "Công $A$ và nhiệt lượng $Q$ phụ thuộc vào quá trình biến đổi, còn độ biến thiên nội năng $\\Delta U$ chỉ phụ thuộc trạng thái đầu và cuối.",
      "Theo quy ước PH1003, công $A$ và nhiệt lượng $Q$ mang dấu dương khi hệ nhận từ bên ngoài ($\\Delta U = Q + A$).",
      "Nhiệt lượng $Q$ là phần năng lượng trao đổi trực tiếp giữa các phân tử của hệ và môi trường ngoài thông qua chuyển động hỗn loạn nhiệt.",
      "Nội năng của một hệ nhiệt động bao gồm công và nhiệt lượng mà hệ đó trao đổi với bên ngoài."
    ],
    answer: 3,
    explanation: {
      core: "Nội năng $U$ là năng lượng <strong>chứa bên trong</strong> hệ (tổng động năng chuyển động nhiệt và thế năng tương tác giữa các hạt cấu tạo nên hệ). Công $A$ và nhiệt lượng $Q$ không nằm trong nội năng mà chỉ là <strong>hai hình thức truyền năng lượng</strong> qua biên hệ, làm thay đổi nội năng một lượng $\\Delta U = Q + A$.",
      shortcut: "Phân biệt rõ: $U$ là \"số dư trong tài khoản\" (trạng thái), còn $Q, A$ là \"giao dịch nạp/rút\" (quá trình) — tài khoản không \"chứa\" các giao dịch!",
      trapAnalysis: "Phương án A đúng về bản chất hàm quá trình vs hàm trạng thái. Phương án B đúng tuyệt đối theo quy ước dấu PH1003 (nhận dương, sinh/tỏa âm). Phương án C đúng với định nghĩa vi mô của truyền nhiệt. Phương án D đánh tráo khái niệm giữa nội năng $U$ và các đại lượng trao đổi $Q, A$."
    }
  },
  {
    id: "ch5-05",
    chapter: 5,
    topic: "Nguyên lý II & Máy nhiệt",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 9)",
    difficulty: "medium",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>sai</strong>?",
    svg: null,
    options: [
      "Entropy là đại lượng đặc trưng cho mức độ hỗn loạn của một hệ nhiệt động.",
      "Các định luật đẳng áp, đẳng tích, đẳng nhiệt ban đầu được tìm ra bằng thực nghiệm trên khí thực ở áp suất thấp.",
      "Nguyên lý I Nhiệt động lực học khẳng định không thể chế tạo được động cơ vĩnh cửu loại hai.",
      "Hệ số làm lạnh $\\varepsilon_{\\text{ML}}$ của máy lạnh có thể nhỏ hơn, bằng hoặc lớn hơn $1$."
    ],
    answer: 2,
    explanation: {
      core: "<strong>Nguyên lý I</strong> cấm chế tạo <strong>động cơ vĩnh cửu loại một</strong> (tự sinh công không cần tiêu thụ năng lượng). Trong khi đó, <strong>động cơ vĩnh cửu loại hai</strong> (hoạt động tuần hoàn chỉ nhận nhiệt từ một nguồn duy nhất rồi biến hoàn toàn thành công, không vi phạm bảo toàn năng lượng) bị cấm bởi <strong>Nguyên lý II</strong> (phát biểu Kelvin–Planck).",
      shortcut: "Ghi nhớ cặp số trùng khớp: <strong>NL I cấm Loại 1</strong> (sinh công từ hư vô); <strong>NL II cấm Loại 2</strong> (chuyển hóa $100\\%$ nhiệt từ 1 nguồn thành công).",
      trapAnalysis: "Phương án A đúng theo ý nghĩa thống kê Boltzmann ($S = k_B \\ln\\Omega$). Phương án B đúng về lịch sử khoa học (Boyle–Mariotte, Charles, Gay–Lussac đều là định luật thực nghiệm). Phương án D đúng vì $\\varepsilon_{\\text{ML}} = Q_2/A = T_2/(T_1 - T_2)$ hoàn toàn có thể lớn hơn $1$ (tủ lạnh/điều hòa thực tế thường có $\\varepsilon_{\\text{ML}} \\approx 3\\text{–}5$)."
    }
  },
  {
    id: "ch5-06",
    chapter: 5,
    topic: "Nguyên lý II & Máy nhiệt",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 14)",
    difficulty: "basic",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>sai</strong>?",
    svg: null,
    options: [
      "Nguyên lý II là hệ quả suy ra trực tiếp từ Nguyên lý I trong bài toán khí lý tưởng.",
      "Nguyên lý I về bản chất là định luật bảo toàn và chuyển hóa năng lượng.",
      "Nguyên lý I luôn đúng cho cả vật rắn, chất lỏng lẫn chất khí.",
      "Entropy là đại lượng đặc trưng cho mức độ hỗn loạn của một hệ."
    ],
    answer: 0,
    explanation: {
      core: "Nguyên lý I và Nguyên lý II là <strong>hai tiên đề độc lập</strong>, bổ sung cho nhau và không mâu thuẫn nhau: Nguyên lý I xác định <strong>định lượng bảo toàn năng lượng</strong>, còn Nguyên lý II xác định <strong>chiều diễn biến tự nhiên</strong> của các quá trình nhiệt động mà Nguyên lý I không dự đoán được.",
      shortcut: "NL II <strong>không phải hệ quả</strong> của NL I, và cũng <strong>không mâu thuẫn</strong> với NL I!",
      trapAnalysis: "Các phương án B, C, D đều là phát biểu chuẩn xác trong giáo trình PH1003. Đề K22 còn biến thể câu này ở mã 2001/3001 thành bẫy \"NL I và NL II mâu thuẫn nhau\" hoặc \"là hai cách phát biểu khác nhau của cùng một nguyên lý\" — cả hai biến thể đó đều SAI."
    }
  },
  {
    id: "ch5-07",
    chapter: 5,
    topic: "Chu trình Carnot & Hiệu suất",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 2 (Mã 2001, Câu 11)",
    difficulty: "medium",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>đúng</strong>?",
    svg: null,
    options: [
      "Chu trình Carnot biểu diễn trên giản đồ $T\\text{-}S$ là một hình tròn.",
      "Entropy là hàm trạng thái.",
      "Khí lý tưởng luôn tăng nội năng khi nhận nhiệt lượng.",
      "Hiệu suất của động cơ nhiệt lý tưởng hoạt động theo chu trình Carnot sẽ tăng khi tăng lượng khí sử dụng trong động cơ."
    ],
    answer: 1,
    explanation: {
      core: "Entropy $S$ là một <strong>hàm trạng thái</strong> (giá trị $S$ và biến thiên $\\Delta S$ chỉ phụ thuộc trạng thái đầu và trạng thái cuối, không phụ thuộc đường đi), cho phép ta thay một quá trình bất thuận nghịch bằng một quá trình thuận nghịch bất kỳ có cùng điểm đầu và điểm cuối để tính $\\Delta S$.",
      shortcut: "Nhận nhiệt chưa chắc tăng $T$ (giãn đẳng nhiệt: $Q > 0$ nhưng $\\Delta U = 0$); Carnot trên $T\\text{-}S$ là <strong>hình chữ nhật</strong>; $H_{\\text{Carnot}}$ chỉ phụ thuộc $T_1, T_2$!",
      trapAnalysis: "Phương án A sai vì chu trình Carnot gồm 2 đẳng nhiệt ($T = \\text{const}$, nằm ngang) và 2 đoạn nhiệt thuận nghịch ($S = \\text{const}$, thẳng đứng) nên trên $T\\text{-}S$ là <strong>hình chữ nhật</strong>. Phương án C sai vì khi giãn nở đẳng nhiệt, khí nhận nhiệt ($Q > 0$) nhưng chuyển hết thành công sinh ra ($A = -Q$) nên $\\Delta U = 0$. Phương án D sai vì $H_{\\text{Carnot}} = 1 - T_2/T_1$ hoàn toàn độc lập với lượng khí $n$ và bản chất tác nhân."
    }
  },
  {
    id: "ch5-08",
    chapter: 5,
    topic: "Nguyên lý II & Máy nhiệt",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 12)",
    difficulty: "boss",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>đúng</strong>?",
    svg: null,
    options: [
      "Với khí lý tưởng, chu trình Carnot trong hệ tọa độ $T\\text{-}S$ luôn là một hình vuông.",
      "Khí lý tưởng khi hạ nhiệt độ luôn phải đi kèm với việc tỏa nhiệt ra môi trường ngoài.",
      "Máy lạnh dùng khí lý tưởng luôn nhận công lớn hơn lượng nhiệt xả ra nguồn nóng trong mỗi chu trình.",
      "Quá trình truyền nhiệt tự nhiên có tính bất đối xứng (chỉ tự diễn biến theo chiều từ vật nóng sang vật lạnh)."
    ],
    answer: 3,
    explanation: {
      core: "Nguyên lý II Nhiệt động lực học phản ánh <strong>tính bất đối xứng (một chiều)</strong> của các quá trình vĩ mô tự nhiên: nhiệt tự truyền từ vật có nhiệt độ cao sang vật có nhiệt độ thấp cho đến khi cân bằng nhiệt, còn chiều ngược lại không thể tự xảy ra nếu không có tác động công từ bên ngoài.",
      shortcut: "Bẫy cực tinh vi ở phương án A: Carnot trên $T\\text{-}S$ là <strong>hình chữ nhật</strong>, KHÔNG bắt buộc là hình vuông (vì $T$ và $S$ thậm chí khác thứ nguyên!).",
      trapAnalysis: "Phương án A dính bẫy ngôn từ \"hình vuông\" thay vì \"hình chữ nhật\". Phương án B sai vì quá trình <strong>giãn nở đoạn nhiệt</strong> ($Q = 0$) làm hạ nhiệt độ rất mạnh mà không hề tỏa nhiệt. Phương án C sai vì bảo toàn năng lượng cho máy lạnh cho $|Q_1| = Q_2 + A$, suy ra công nhận vào $A$ luôn <strong>nhỏ hơn</strong> nhiệt xả ra nguồn nóng $|Q_1|$."
    }
  },
  {
    id: "ch5-09",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 10)",
    difficulty: "boss",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>đúng</strong>?",
    svg: null,
    options: [
      "Khí lý tưởng thực hiện chu trình kín thuận chiều kim đồng hồ trên giản đồ $T\\text{-}S$ sẽ nhận công từ bên ngoài.",
      "Khí lý tưởng thực hiện quá trình giãn nở đẳng nhiệt sẽ làm tăng nội năng.",
      "Khí lý tưởng thực hiện một chu trình kín bất kỳ sẽ có độ biến thiên entropy $\\Delta S = 0$.",
      "Hiệu suất của động cơ nhiệt lý tưởng hoạt động giữa nguồn nóng $300^\\circ\\mathrm{C}$ và nguồn lạnh $0^\\circ\\mathrm{C}$ có thể đạt $95\\%$."
    ],
    answer: 2,
    explanation: {
      core: "Vì entropy $S$ là <strong>hàm trạng thái</strong>, sau bất kỳ <strong>chu trình kín</strong> nào (trạng thái cuối trùng khít trạng thái đầu), độ biến thiên entropy của bản thân khối khí tác nhân luôn bằng không: $\\Delta S_{\\text{khí}} = \\oint dS = 0$ (tương tự $\\Delta U_{\\text{khí}} = 0$).",
      shortcut: "Hễ thấy \"chu trình kín\" của khối khí $\\Rightarrow$ lập tức nhớ $\\Delta U_{\\text{khí}} = 0$ và $\\Delta S_{\\text{khí}} = 0$!",
      trapAnalysis: "Phương án A sai vì chu trình thuận chiều kim đồng hồ trên giản đồ $T\\text{-}S$ là <strong>động cơ nhiệt</strong>, tức hệ <strong>sinh công</strong> ($A < 0$), không phải nhận công. Phương án B sai vì đẳng nhiệt ($\\Delta T = 0$) nên $\\Delta U = 0$. Phương án D là bẫy quên đổi $^\\circ\\mathrm{C} \\to \\mathrm{K}$: $T_1 = 573\\ \\mathrm{K}$, $T_2 = 273\\ \\mathrm{K} \\Rightarrow H_{\\max} = 1 - 273/573 \\approx 52{,}4\\%$, không bao giờ đạt tới $95\\%$."
    }
  },
  {
    id: "ch5-10",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K20 Ca 1 (Mã 1132, Câu 28)",
    difficulty: "boss",
    isTrap: true,
    stem: "Phát biểu nào sau đây là <strong>sai</strong>?",
    svg: null,
    options: [
      "Nguyên lý II Nhiệt động lực học chứng tỏ không thể chế tạo động cơ vĩnh cửu loại hai.",
      "Độ biến thiên entropy bằng giá trị đạo hàm của lượng nhiệt khí nhận theo nhiệt độ khí ($\\Delta S = \\dfrac{dQ}{dT}$).",
      "Từ chu trình Carnot thấy rằng để hướng tới động cơ hiệu suất cao, cần thiết kế động cơ làm việc với nguồn nóng có nhiệt độ càng cao càng tốt.",
      "Nguyên lý I Nhiệt động lực học không chỉ đúng cho khí lý tưởng mà đúng cho cả chất rắn và chất lỏng."
    ],
    answer: 1,
    explanation: {
      core: "Theo định nghĩa Clausius, vi phân entropy được xác định bởi $dS = \\dfrac{\\delta Q_{\\text{tn}}}{T}$, dẫn đến tích phân $\\Delta S = \\displaystyle\\int_1^2 \\dfrac{\\delta Q_{\\text{tn}}}{T}$ (chỉ rút gọn thành $\\Delta S = Q/T$ khi $T = \\text{const}$). Tuyệt đối <strong>không có</strong> công thức lấy đạo hàm $\\dfrac{dQ}{dT}$ hay chia $\\dfrac{\\Delta Q}{\\Delta T}$ (lưu ý $\\dfrac{\\delta Q}{dT}$ chính là <strong>nhiệt dung</strong> $C$, không phải entropy!).",
      shortcut: "Cảnh báo đỏ: $\\dfrac{\\delta Q}{dT}$ là <strong>nhiệt dung $C$</strong>, còn $dS = \\dfrac{\\delta Q_{\\text{tn}}}{T}$ — mẫu là $T$ chứ KHÔNG phải $dT$ hay $\\Delta T$!",
      trapAnalysis: "Phương án A đúng theo phát biểu Kelvin–Planck. Phương án C đúng vì $H_{\\max} = 1 - T_2/T_1$ tăng khi $T_1$ tăng (giải thích vì sao động cơ phản lực có hiệu suất cao hơn động cơ xe máy). Phương án D đúng về tính phổ quát của Nguyên lý I."
    }
  },
  {
    id: "ch5-11",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 46)",
    difficulty: "boss",
    isTrap: true,
    stem: "Khi xét một quá trình <strong>đoạn nhiệt</strong> ($Q = 0$) của một hệ nhiệt động, kết luận nào sau đây về độ biến thiên entropy $\\Delta S$ là <strong>đúng</strong>?",
    svg: null,
    options: [
      "$\\Delta S = 0$ với mọi quá trình đoạn nhiệt bất kỳ (kể cả giãn nở tự do hay có ma sát).",
      "$\\Delta S$ luôn dương vì mọi quá trình đoạn nhiệt đều làm tăng mức độ hỗn loạn.",
      "$\\Delta S < 0$ khi hệ giãn nở đoạn nhiệt vì nhiệt độ của hệ giảm xuống.",
      "$\\Delta S = 0$ nếu quá trình đoạn nhiệt là thuận nghịch, và $\\Delta S > 0$ nếu quá trình đoạn nhiệt là bất thuận nghịch."
    ],
    answer: 3,
    explanation: {
      core: "Theo phương trình cân bằng entropy $\\Delta S = S_{\\text{tđ}} + S_{\\text{tr}}$, trong quá trình đoạn nhiệt không có trao đổi nhiệt nên entropy trao đổi $S_{\\text{tđ}} = 0$, suy ra $\\Delta S = S_{\\text{tr}} \\ge 0$. Nếu quá trình <strong>thuận nghịch</strong>, $S_{\\text{tr}} = 0 \\Rightarrow \\Delta S = 0$ (đẳng entropy); nếu <strong>bất thuận nghịch</strong> (như giãn nở tự do vào chân không hoặc nén nhanh có ma sát), $S_{\\text{tr}} > 0 \\Rightarrow \\Delta S > 0$.",
      shortcut: "Đoạn nhiệt $\\neq$ luôn đẳng entropy! Phải có đủ hai điều kiện: <strong>Đoạn nhiệt + Thuận nghịch</strong> thì mới suy ra $\\Delta S = 0$.",
      trapAnalysis: "Phương án A là bẫy phổ biến nhất: sinh viên thấy $Q = 0$ liền thay máy móc $\\Delta S = Q/T = 0$ mà quên mất công thức $\\int \\delta Q/T$ chỉ áp dụng cho quá trình <strong>thuận nghịch</strong>. Phương án B sai cho đoạn nhiệt thuận nghịch ($\\Delta S = 0$). Phương án C vi phạm nguyên lý tăng entropy cho hệ cô lập nhiệt ($\\Delta S$ không bao giờ âm khi $Q = 0$)."
    }
  },
  {
    id: "ch5-12",
    chapter: 5,
    topic: "Nguyên lý II & Máy nhiệt",
    lo: "LO1",
    qType: "concept_tf",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Halliday–Resnick & K20 Mã 3743)",
    difficulty: "medium",
    isTrap: true,
    stem: "Khi bật điều hòa làm lạnh một căn phòng kín, nhiệt độ không khí trong phòng giảm xuống nên entropy của không khí trong phòng giảm ($\\Delta S_{\\text{phòng}} < 0$). Kết luận nào sau đây là <strong>đúng</strong> theo Nguyên lý II Nhiệt động lực học?",
    svg: null,
    options: [
      "Nguyên lý II không bị vi phạm vì căn phòng không phải là hệ cô lập; tổng entropy của cả hệ mở rộng (phòng + máy lạnh + môi trường bên ngoài) vẫn tăng ($\\Delta S_{\\text{tổng}} > 0$).",
      "Nguyên lý II bị vi phạm tạm thời khi có thiết bị cơ điện tiêu thụ năng lượng can thiệp vào hệ.",
      "Quá trình hoạt động của máy lạnh là thuận nghịch hoàn toàn nên tổng entropy của phòng và môi trường luôn bằng $0$.",
      "Không khí trong phòng lạnh đi nhưng entropy của không khí trong phòng vẫn tăng vì máy lạnh sinh công cơ học."
    ],
    answer: 0,
    explanation: {
      core: "Nguyên lý tăng entropy ($\\Delta S \\ge 0$) chỉ áp dụng cho <strong>hệ cô lập</strong>. Khi bật điều hòa, căn phòng <strong>không cô lập</strong> vì máy lạnh nhận công điện $A > 0$ từ ngoài để bơm nhiệt từ phòng ra môi trường nóng ngoài trời. Entropy không khí trong phòng giảm ($\\Delta S_{\\text{phòng}} < 0$), nhưng cục nóng xả lượng nhiệt lớn hơn $|Q_1| = Q_2 + A$ ra ngoài làm entropy môi trường tăng mạnh hơn ($\\Delta S_{\\text{ngoài}} > |\\Delta S_{\\text{phòng}}|$), nên tổng $\\Delta S_{\\text{tổng}} > 0$.",
      shortcut: "Entropy của một <strong>phần hệ không cô lập</strong> hoàn toàn có thể giảm ($\\Delta S_{\\text{phòng}} < 0$), miễn là tổng $\\Delta S$ của <strong>hệ cô lập toàn phần</strong> không giảm!",
      trapAnalysis: "Phương án B là bẫy kinh điển từng ra trong đề K20 Ca 3 (3743, Câu 6): máy móc không bao giờ làm sai Nguyên lý I hay Nguyên lý II. Phương án C sai vì mọi máy lạnh thực tế đều vận hành bất thuận nghịch ($\\Delta S_{\\text{tổng}} > 0$). Phương án D sai về cả hai vế: không khí lạnh đi thì entropy giảm, và máy lạnh <strong>nhận công</strong> ($A > 0$) chứ không sinh công."
    }
  },

  // =========================================================================
  // PHẦN 2: SUY LUẬN ĐỊNH TÍNH — TĂNG / GIẢM / DẤU (qualitative — 10 câu: ch5-13 .. ch5-22)
  // =========================================================================
  {
    id: "ch5-13",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 2 (Mã 2001, Câu 4)",
    difficulty: "basic",
    isTrap: false,
    stem: "Trong các quá trình thuận nghịch sau đây của một khối khí lý tưởng, quá trình nào làm <strong>tăng entropy</strong> của khối khí?",
    svg: null,
    options: [
      "Làm lạnh đẳng tích.",
      "Nén đoạn nhiệt thuận nghịch.",
      "Giãn nở đẳng áp.",
      "Giãn đẳng nhiệt rồi nén đẳng nhiệt trở về đúng trạng thái ban đầu."
    ],
    answer: 2,
    explanation: {
      core: "Trong quá trình <strong>giãn nở đẳng áp</strong> ($P = \\text{const}$, $V_2 > V_1 \\Rightarrow T_2 > T_1$), khối khí nhận nhiệt ($Q = nC_P\\Delta T > 0$) nên độ biến thiên entropy $\\Delta S = nC_P\\ln\\dfrac{T_2}{T_1} = nC_P\\ln\\dfrac{V_2}{V_1} > 0$ (cả nhiệt độ lẫn thể tích đều tăng làm mức độ hỗn loạn tăng mạnh).",
      shortcut: "Xét dấu $\\Delta S$ thuận nghịch siêu nhanh: <strong>Nhận nhiệt ($Q > 0$) $\\Rightarrow \\Delta S > 0$</strong>; <strong>Tỏa nhiệt ($Q < 0$) $\\Rightarrow \\Delta S < 0$</strong>; <strong>Đoạn nhiệt thuận nghịch ($Q = 0$) hoặc Chu trình kín $\\Rightarrow \\Delta S = 0$</strong>.",
      trapAnalysis: "Phương án A: làm lạnh đẳng tích tỏa nhiệt ($T_2 < T_1$) nên $\\Delta S = nC_V\\ln(T_2/T_1) < 0$. Phương án B: nén đoạn nhiệt thuận nghịch có $Q = 0$ nên $\\Delta S = 0$. Phương án D: tạo thành một chu trình kín trở về trạng thái đầu nên $\\Delta S = 0$."
    }
  },
  {
    id: "ch5-14",
    chapter: 5,
    topic: "Bốn quá trình cơ bản",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 2)",
    difficulty: "basic",
    isTrap: true,
    stem: "Quá trình nào sau đây chắc chắn làm <strong>tăng nhiệt độ</strong> của một khối khí lý tưởng xác định?",
    svg: null,
    options: [
      "Giãn nở đẳng nhiệt và nén đoạn nhiệt.",
      "Tăng áp đẳng tích.",
      "Giãn nở đoạn nhiệt và nén đẳng áp.",
      "Giãn nở đẳng nhiệt và giãn nở đẳng áp."
    ],
    answer: 1,
    explanation: {
      core: "Trong quá trình <strong>đẳng tích</strong> ($V = \\text{const}$), theo định luật Charles ta có $\\dfrac{P}{T} = \\text{const}$, nên khi áp suất $P$ tăng thì nhiệt độ tuyệt đối $T$ chắc chắn tăng theo ($T_2 > T_1$).",
      shortcut: "Kiểm tra nhanh 4 quá trình tăng $T$: (1) Tăng áp đẳng tích, (2) Giãn đẳng áp, (3) Nén đoạn nhiệt. Hễ phương án nào chứa \"đẳng nhiệt\" ($T = \\text{const}$) thì loại ngay!",
      trapAnalysis: "Phương án A và D đều gài cụm \"giãn nở đẳng nhiệt\" (có $T = \\text{const}$, không làm tăng nhiệt độ) để bẫy thí sinh đọc lướt. Phương án C ngược hoàn toàn: giãn đoạn nhiệt ($TV^{\\gamma-1}=\\text{const} \\Rightarrow T$ giảm) và nén đẳng áp ($V/T=\\text{const} \\Rightarrow T$ giảm) đều làm <strong>giảm</strong> nhiệt độ."
    }
  },
  {
    id: "ch5-15",
    chapter: 5,
    topic: "Bốn quá trình cơ bản",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K21 (Mã 2201, Câu 39)",
    difficulty: "medium",
    isTrap: false,
    stem: "Một khối khí lý tưởng ở cùng trạng thái ban đầu $(P_1, V_1, T_1)$ được giãn nở đến cùng thể tích cuối $V_2 > V_1$ theo ba quá trình khác nhau: (1) đoạn nhiệt thuận nghịch, (2) đẳng nhiệt, (3) đẳng áp. Gọi $\\Delta U_1, \\Delta U_2, \\Delta U_3$ lần lượt là độ biến thiên nội năng của khí trong ba quá trình đó. Kết luận nào sau đây <strong>đúng</strong>?",
    svg: null,
    options: [
      "$\\Delta U_1 > 0,\\quad \\Delta U_2 = 0,\\quad \\Delta U_3 < 0$.",
      "$\\Delta U_1 = 0,\\quad \\Delta U_2 > 0,\\quad \\Delta U_3 > 0$.",
      "$\\Delta U_1 > 0,\\quad \\Delta U_2 > 0,\\quad \\Delta U_3 = 0$.",
      "$\\Delta U_1 < 0,\\quad \\Delta U_2 = 0,\\quad \\Delta U_3 > 0$."
    ],
    answer: 3,
    explanation: {
      core: "Vì nội năng khí lý tưởng $\\Delta U = \\dfrac{i}{2}nR\\Delta T$ chỉ phụ thuộc vào độ biến thiên nhiệt độ $\\Delta T$: (1) Giãn đoạn nhiệt ($Q = 0$, sinh công $A < 0$) $\\Rightarrow \\Delta U_1 = A < 0$ ($T$ giảm); (2) Giãn đẳng nhiệt ($T = \\text{const}$) $\\Rightarrow \\Delta U_2 = 0$; (3) Giãn đẳng áp ($V/T = \\text{const}$, $V$ tăng $\\Rightarrow T$ tăng) $\\Rightarrow \\Delta U_3 > 0$.",
      shortcut: "Cùng giãn nở $V_1 \\to V_2$: <strong>Đoạn nhiệt tụt $T$ ($\\Delta U < 0$) < Đẳng nhiệt giữ $T$ ($\\Delta U = 0$) < Đẳng áp tăng $T$ ($\\Delta U > 0$)</strong>.",
      trapAnalysis: "Phương án A đảo ngược hoàn toàn dấu của đoạn nhiệt và đẳng áp. Phương án B và C sai ngay ở quá trình đẳng nhiệt (nhầm $\\Delta U_2 > 0$ dù $T$ không đổi) và nhầm đoạn nhiệt có $\\Delta U = 0$ (thực ra đoạn nhiệt là $Q = 0$, KHÔNG phải $\\Delta U = 0$!)."
    }
  },
  {
    id: "ch5-16",
    chapter: 5,
    topic: "Bốn quá trình cơ bản",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 3 (Mã 3001, Câu 3)",
    difficulty: "basic",
    isTrap: true,
    stem: "Hiện tượng thực tế nào sau đây có thể xem gần đúng là <strong>quá trình đoạn nhiệt</strong> (cho dù môi chất không phải khí lý tưởng)?",
    svg: null,
    options: [
      "Khí gas trong máy lạnh dân dụng giãn nở đột ngột qua van tiết lưu ở cục lạnh và bị nén đột ngột ở cục nóng.",
      "Đun nóng chậm một lượng khí bên trong nồi kim loại hoàn toàn kín.",
      "Quả bóng bay nở dần ra khi nhiệt độ không khí xung quanh tăng lên từ từ.",
      "Mài một cục kim loại với đá mài làm nhiệt độ cục kim loại tăng lên."
    ],
    answer: 0,
    explanation: {
      core: "Quá trình đoạn nhiệt xảy ra khi hệ không kịp trao đổi nhiệt với môi trường ($Q \\approx 0$). Trong thực tế, hai dấu hiệu nhận biết kinh điển là: hệ đặt trong vỏ cách nhiệt tốt, hoặc quá trình <strong>diễn ra cực nhanh/đột ngột</strong> (như nén/giãn nhanh khí gas trong máy lạnh, mở nhanh chai champagne tạo sương mù, kéo giãn nhanh dây cao su, bóp bẹp nhanh bóng bàn).",
      shortcut: "Từ khóa vàng nhận diện đoạn nhiệt ngoài đời: <strong>\"đột ngột\"</strong>, <strong>\"rất nhanh\"</strong>, <strong>\"không kịp trao đổi nhiệt\"</strong>!",
      trapAnalysis: "Phương án B là quá trình <strong>đẳng tích</strong> có cấp nhiệt ($Q > 0$). Phương án C là quá trình <strong>giãn nở chậm</strong> có trao đổi nhiệt từ môi trường (gần đẳng áp). Phương án D là sinh nhiệt do ma sát bề mặt và truyền nhiệt trực tiếp ra môi trường, không phải quá trình giãn/nén đoạn nhiệt."
    }
  },
  {
    id: "ch5-17",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 HK1 2017–2018 (Mã 1711, Câu 3)",
    difficulty: "boss",
    isTrap: true,
    stem: "Cho một cục nước đá lớn có nhiệt độ dưới $0^\\circ\\mathrm{C}$ tiếp xúc với một lượng nước lỏng nhỏ ở $4^\\circ\\mathrm{C}$ bên trong một bình kín hoàn toàn cách nhiệt. Quá trình trao đổi nhiệt diễn ra và kết quả cuối cùng là toàn bộ lượng nước lỏng bị đông đặc thành đá. Entropy của <strong>cả hệ cô lập</strong> (nước đá + nước) sau quá trình này thay đổi như thế nào?",
    svg: null,
    options: [
      "Giảm ($\\Delta S_{\\text{hệ}} < 0$) vì nước lỏng chuyển sang nước đá có cấu trúc tinh thể trật tự hơn.",
      "Tăng ($\\Delta S_{\\text{hệ}} > 0$) vì quá trình truyền nhiệt tự phát giữa hai vật khác nhiệt độ trong hệ cô lập là bất thuận nghịch.",
      "Không đổi ($\\Delta S_{\\text{hệ}} = 0$) vì bình hoàn toàn cách nhiệt với bên ngoài nên không trao đổi nhiệt lượng ($Q = 0$).",
      "Không đủ dữ kiện kết luận vì chưa biết khối lượng và nhiệt độ ban đầu cụ thể của cục đá và lượng nước."
    ],
    answer: 1,
    explanation: {
      core: "Hệ gồm (cục đá lớn + nước nhỏ) nằm trong bình kín cách nhiệt là một <strong>hệ cô lập</strong>. Quá trình truyền nhiệt tự phát từ nước ($4^\\circ\\mathrm{C}$) sang đá (dưới $0^\\circ\\mathrm{C}$) là <strong>bất thuận nghịch</strong>, do đó theo Nguyên lý II chắc chắn $\\Delta S_{\\text{hệ}} = \\Delta S_{\\text{nước}} + \\Delta S_{\\text{đá}} > 0$. Dù phần nước đóng băng có $\\Delta S_{\\text{nước}} < 0$, phần đá lạnh nhận cùng lượng nhiệt ở nhiệt độ thấp hơn nên có $\\Delta S_{\\text{đá}} > |\\Delta S_{\\text{nước}}|$.",
      shortcut: "Bẫy tâm lý siêu kinh điển! Hễ thấy <strong>hệ cô lập</strong> có trao đổi nhiệt tự phát giữa 2 nhiệt độ khác nhau $\\Rightarrow$ bất chấp bên trong có đóng băng hay ngưng tụ, <strong>tổng $\\Delta S_{\\text{hệ}}$ LUÔN TĂNG ($> 0$)</strong>!",
      trapAnalysis: "Phương án A đánh trúng trực giác sai lầm của đa số sinh viên khi chỉ nhìn vào phần nước đông đặc mà quên mất cục đá lớn nóng lên tăng entropy nhiều hơn. Phương án C nhầm hệ cô lập bất thuận nghịch với thuận nghịch. Phương án D sai vì Nguyên lý II khẳng định dấu $\\Delta S > 0$ không phụ thuộc con số cụ thể."
    }
  },
  {
    id: "ch5-18",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K20 Ca 3 (Mã 3743, Câu 35)",
    difficulty: "basic",
    isTrap: true,
    stem: "Trong các quá trình biến đổi sau đây của một khối khí lý tưởng, quá trình nào khối khí <strong>chắc chắn nhận nhiệt</strong> ($Q > 0$)?",
    svg: null,
    options: [
      "Giãn nở đoạn nhiệt.",
      "Hạ nhiệt độ đẳng tích.",
      "Nén đẳng nhiệt.",
      "Giãn nở đẳng nhiệt."
    ],
    answer: 3,
    explanation: {
      core: "Xét quá trình <strong>giãn nở đẳng nhiệt</strong>: vì $T = \\text{const}$ nên $\\Delta U = 0$; vì khí giãn nở ($V_2 > V_1$) nên hệ sinh công ($A < 0$ theo quy ước PH1003). Áp dụng Nguyên lý I $\\Delta U = Q + A = 0 \\implies Q = -A > 0$, tức khối khí <strong>chắc chắn nhận nhiệt</strong> từ nguồn điều nhiệt để duy trì nhiệt độ không đổi khi sinh công.",
      shortcut: "Cây quyết định dấu 3 giây PH1003: $Q = \\Delta U - A$. Giãn đẳng nhiệt: $\\Delta U = 0$, sinh công $A < 0 \\Rightarrow Q = -A > 0$!",
      trapAnalysis: "Phương án A: đoạn nhiệt có $Q = 0$ (không nhận, không tỏa nhiệt). Phương án B: hạ nhiệt đẳng tích có $A = 0, \\Delta U < 0 \\Rightarrow Q = \\Delta U < 0$ (tỏa nhiệt). Phương án C: nén đẳng nhiệt có $\\Delta U = 0$, hệ nhận công $A > 0 \\Rightarrow Q = -A < 0$ (tỏa nhiệt)."
    }
  },
  {
    id: "ch5-19",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 40)",
    difficulty: "medium",
    isTrap: true,
    stem: "Cho hai vật nóng $(N)$ và lạnh $(L)$ tiếp xúc nhiệt với nhau bên trong một vỏ cách nhiệt hoàn toàn với bên ngoài cho đến khi hệ đạt trạng thái cân bằng nhiệt. Gọi $\\Delta S_N$, $\\Delta S_L$ và $\\Delta S$ lần lượt là độ biến thiên entropy của vật nóng, vật lạnh và cả hệ. Kết luận nào sau đây là <strong>đúng</strong>?",
    svg: null,
    options: [
      "$\\Delta S_N > 0;\\quad \\Delta S_L < 0;\\quad \\Delta S > 0$.",
      "$\\Delta S_N < 0;\\quad \\Delta S_L > 0;\\quad \\Delta S = 0$.",
      "$\\Delta S_N < 0;\\quad \\Delta S_L > 0;\\quad \\Delta S > 0$.",
      "$\\Delta S_N > 0;\\quad \\Delta S_L < 0;\\quad \\Delta S = 0$."
    ],
    answer: 2,
    explanation: {
      core: "Khi trao đổi nhiệt đến cân bằng ở nhiệt độ $T_{\\text{cb}}$ ($T_L < T_{\\text{cb}} < T_N$): vật nóng tỏa nhiệt giảm nhiệt độ nên $\\Delta S_N = m_N c_N \\ln(T_{\\text{cb}}/T_N) < 0$; vật lạnh nhận nhiệt tăng nhiệt độ nên $\\Delta S_L = m_L c_L \\ln(T_{\\text{cb}}/T_L) > 0$. Vì cùng một nhiệt lượng truyền đi $|\\delta Q|$ nhưng $T_L < T_N \\Rightarrow \\dfrac{|\\delta Q|}{T_L} > \\dfrac{|\\delta Q|}{T_N}$, nên tổng $\\Delta S = \\Delta S_N + \\Delta S_L > 0$.",
      shortcut: "Vật nóng nguội đi ($\\Delta S_N < 0$), vật lạnh nóng lên ($\\Delta S_L > 0$), và phần tăng luôn thắng phần giảm ($\\Delta S_{\\text{hệ}} > 0$)!",
      trapAnalysis: "Phương án A và D đảo ngược dấu entropy của vật nóng và vật lạnh. Phương án B là bẫy rất phổ biến: sinh viên tưởng vì vật nóng tỏa bao nhiêu nhiệt vật lạnh thu bấy nhiêu ($Q_N + Q_L = 0$) nên $\\Delta S$ cũng triệt tiêu bằng $0$ — sai vì chia cho hai nhiệt độ khác nhau ($T_L < T_N$)."
    }
  },
  {
    id: "ch5-20",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 1)",
    difficulty: "boss",
    isTrap: true,
    stem: "Xác định phát biểu <strong>đúng</strong> đối với một lượng khí lý tưởng xác định:",
    svg: null,
    options: [
      "Sự biến thiên nội năng của khối khí luôn kèm theo sự thay đổi nhiệt độ.",
      "Sự biến thiên thể tích của khối khí luôn kèm theo sự trao đổi công.",
      "Sự biến thiên nhiệt độ của khối khí luôn kèm theo sự trao đổi nhiệt lượng.",
      "Cả ba phát biểu trên đều sai."
    ],
    answer: 0,
    explanation: {
      core: "Nội năng của một lượng khí lý tưởng xác định chỉ là hàm bậc nhất của nhiệt độ tuyệt đối: $U = \\dfrac{i}{2}nRT \\implies \\Delta U = \\dfrac{i}{2}nR\\Delta T$. Do đó, $\\Delta U \\neq 0 \\iff \\Delta T \\neq 0$: sự biến thiên nội năng <strong>luôn luôn</strong> đi kèm sự thay đổi nhiệt độ (và ngược lại).",
      shortcut: "Bẫy kinh điển SBT Ch. 5 Câu 1: Thể tích tăng mà $A = 0$? Có (<strong>giãn nở tự do chân không</strong>)! Nhiệt độ đổi mà $Q = 0$? Có (<strong>đoạn nhiệt</strong>)! Chỉ có $\\Delta U \\iff \\Delta T$ là tuyệt đối!",
      trapAnalysis: "Phương án B là bẫy cực hiểm: khi khí giãn nở tự do vào chân không, thể tích tăng ($\\Delta V > 0$) nhưng không chống lại áp suất ngoài ($P_{\\text{ng}} = 0$) nên $A = 0$ (không trao đổi công!). Phương án C sai vì quá trình đoạn nhiệt ($Q = 0$) vẫn làm thay đổi nhiệt độ rất mạnh."
    }
  },
  {
    id: "ch5-21",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Halliday–Resnick Ch. 20 & SBT Câu 75–76)",
    difficulty: "boss",
    isTrap: true,
    stem: "Một bình cứng, thành cách nhiệt hoàn toàn được chia làm hai ngăn bởi vách mỏng: ngăn trái chứa $n$ mol khí lý tưởng ở nhiệt độ $T_1$, thể tích $V_1$; ngăn phải là chân không. Đâm thủng vách ngăn để khí giãn nở tự do chiếm toàn bộ thể tích bình $V_2 > V_1$. Theo quy ước PH1003, bộ kết luận nào sau đây <strong>đúng hoàn toàn</strong>?",
    svg: null,
    options: [
      "$Q = 0,\\ A = 0,\\ \\Delta U = 0,\\ \\Delta T = 0$, nhưng độ biến thiên entropy $\\Delta S = nR\\ln\\dfrac{V_2}{V_1} > 0$.",
      "$Q = 0,\\ A = 0,\\ \\Delta U = 0,\\ \\Delta T = 0$, và vì là quá trình đoạn nhiệt nên $\\Delta S = 0$.",
      "$Q = 0$, khí giãn nở nên sinh công $A < 0$, làm nội năng giảm ($\\Delta U < 0$), nhiệt độ giảm và $\\Delta S = 0$.",
      "$Q > 0,\\ A < 0,\\ \\Delta U = 0,\\ \\Delta T = 0$, và $\\Delta S = nR\\ln\\dfrac{V_2}{V_1} > 0$."
    ],
    answer: 0,
    explanation: {
      core: "Trong <strong>giãn nở tự do vào chân không</strong>: bình cách nhiệt $\\Rightarrow Q = 0$; khí giãn vào chân không không đẩy piston hay áp suất ngoài $\\Rightarrow A = 0$. Theo Nguyên lý I: $\\Delta U = Q + A = 0 \\implies \\Delta T = 0$ ($T_2 = T_1$). Tuy nhiên, quá trình này <strong>bất thuận nghịch hoàn toàn</strong>; vì $S$ là hàm trạng thái, ta nối $(V_1, T_1)$ tới $(V_2, T_1)$ bằng đường đẳng nhiệt thuận nghịch tưởng tượng và thu được $\\Delta S = nR\\ln\\dfrac{V_2}{V_1} > 0$.",
      shortcut: "Giãn nở tự do chân không = <strong>Bộ bốn số 0 ($Q = A = \\Delta U = \\Delta T = 0$) + 1 số dương ($\\Delta S = nR\\ln\\dfrac{V_2}{V_1} > 0$)</strong>!",
      trapAnalysis: "Phương án B là bẫy chí tử nhất chương 5: tưởng $Q = 0 \\Rightarrow \\Delta S = 0$, quên mất đây là quá trình <strong>bất thuận nghịch</strong>. Phương án C nhầm giãn nở tự do với giãn nở đoạn nhiệt thuận nghịch có sinh công ($A < 0, T$ giảm). Phương án D nhầm sang quá trình giãn đẳng nhiệt thuận nghịch (khi đó mới có $Q > 0, A < 0$)."
    }
  },
  {
    id: "ch5-22",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "qualitative",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Serway / Young–Freedman — Chuẩn hóa dấu PH1003)",
    difficulty: "medium",
    isTrap: true,
    stem: "Xét một khối khí lý tưởng bị <strong>nén đoạn nhiệt thuận nghịch</strong> từ thể tích $V_1$ xuống $V_2 < V_1$. Theo đúng quy ước dấu Nguyên lý I Nhiệt động lực học tại PH1003 ($\\Delta U = Q + A$ với $dA = -P\\,dV$), dấu của bốn đại lượng $(Q,\\ A,\\ \\Delta U,\\ \\Delta S)$ lần lượt là:",
    svg: null,
    options: [
      "$Q = 0,\\quad A < 0,\\quad \\Delta U > 0,\\quad \\Delta S = 0$.",
      "$Q = 0,\\quad A > 0,\\quad \\Delta U > 0,\\quad \\Delta S = 0$.",
      "$Q = 0,\\quad A > 0,\\quad \\Delta U < 0,\\quad \\Delta S < 0$.",
      "$Q < 0,\\quad A > 0,\\quad \\Delta U = 0,\\quad \\Delta S < 0$."
    ],
    answer: 1,
    explanation: {
      core: "Vì quá trình là <strong>đoạn nhiệt thuận nghịch</strong> nên $Q = 0$ và $\\Delta S = 0$. Khí bị <strong>nén</strong> ($dV < 0$), tức môi trường thực hiện công lên hệ (hệ <strong>nhận công</strong>): theo quy ước PH1003 $A = -\\int_{V_1}^{V_2} P\\,dV > 0$. Do đó theo Nguyên lý I: $\\Delta U = Q + A = A > 0$ (nhiệt độ khí tăng lên mạnh).",
      shortcut: "Khóa cứng quy ước PH1003: <strong>Nén ($V$ giảm) $\\Rightarrow$ Nhận công ($A > 0$)</strong>; <strong>Giãn ($V$ tăng) $\\Rightarrow$ Sinh công ($A < 0$)</strong>!",
      trapAnalysis: "Phương án A là bẫy ngược dấu từ giáo trình Mỹ (*Halliday–Resnick, Serway* viết $\\Delta U = Q - W$ với $W_{\\text{nén}} < 0$ — nếu dùng nhầm trong bài thi PH1003 sẽ mất điểm oan!). Phương án C sai dấu $\\Delta U$ và $\\Delta S$. Phương án D thực chất là bộ dấu của quá trình <strong>nén đẳng nhiệt</strong>, không phải nén đoạn nhiệt."
    }
  },

  // =========================================================================
  // PHẦN 3: NHẬN DIỆN CÔNG THỨC & ĐIỀU KIỆN ÁP DỤNG (formula_id — 8 câu: ch5-23 .. ch5-30)
  // =========================================================================
  {
    id: "ch5-23",
    chapter: 5,
    topic: "Bốn quá trình cơ bản",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 HK1 2017–2018 (Mã 1711, Câu 38)",
    difficulty: "medium",
    isTrap: true,
    stem: "Trong quá trình đoạn nhiệt thuận nghịch của một khối khí lý tưởng có chỉ số đoạn nhiệt $\\gamma = \\dfrac{C_P}{C_V} > 1$, mối liên hệ giữa áp suất $P$ và nhiệt độ tuyệt đối $T$ có dạng nào sau đây (với $a$ là hằng số dương)?",
    svg: null,
    options: [
      "$P = a \\cdot T^{\\frac{\\gamma - 1}{\\gamma}}$.",
      "$P = a \\cdot T^{\\frac{\\gamma}{\\gamma + 1}}$.",
      "$P = a \\cdot T^{\\frac{\\gamma}{\\gamma - 1}}$.",
      "$P = a \\cdot T^{1 - \\gamma}$."
    ],
    answer: 2,
    explanation: {
      core: "Xuất phát từ phương trình Poisson $PV^\\gamma = \\text{const}$ và phương trình trạng thái $V = \\dfrac{nRT}{P}$, ta thay $V$ vào: $P\\left(\\dfrac{nRT}{P}\\right)^\\gamma = \\text{const} \\implies P^{1-\\gamma} T^\\gamma = \\text{const} \\implies P^{\\gamma - 1} \\propto T^\\gamma \\implies P = a \\cdot T^{\\frac{\\gamma}{\\gamma - 1}}$.",
      shortcut: "Mẹo kiểm tra 3 giây không cần thuộc: khi <strong>nén đoạn nhiệt</strong>, $T$ tăng thì $P$ phải tăng <strong>nhanh hơn bậc 1</strong> (vì $P \\propto T/V$ có cả $T$ tăng và $V$ giảm). Vì $\\gamma > 1$, chỉ duy nhất số mũ $\\dfrac{\\gamma}{\\gamma - 1} > 1$ thỏa mãn!",
      trapAnalysis: "Phương án A có số mũ $(\\gamma - 1)/\\gamma < 1$ (đảo ngược vế — thực ra $T \\propto P^{(\\gamma - 1)/\\gamma}$ chứ không phải $P$ theo $T$!). Phương án B có mẫu $\\gamma + 1$ sai đại số (số mũ $< 1$). Phương án D có số mũ $1 - \\gamma < 0$ làm $P$ nghịch biến với $T$, trái hoàn toàn vật lý nén đoạn nhiệt."
    }
  },
  {
    id: "ch5-24",
    chapter: 5,
    topic: "Bốn quá trình cơ bản",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 HK1 2017–2018 (Mã 1711, Câu 2) & K19 (Mã 2227, Câu 20)",
    difficulty: "medium",
    isTrap: true,
    stem: "Theo quy ước chương trình PH1003, đối với khí lý tưởng đa nguyên tử như $\\mathrm{CO}_2$ (phân tử gồm $3$ nguyên tử), bộ giá trị đúng của số bậc tự do $i$, nhiệt dung mol đẳng tích $C_V$, nhiệt dung mol đẳng áp $C_P$ và chỉ số đoạn nhiệt $\\gamma$ là:",
    svg: null,
    options: [
      "$i = 5,\\quad C_V = \\dfrac{5}{2}R,\\quad C_P = \\dfrac{7}{2}R,\\quad \\gamma = \\dfrac{7}{5}$.",
      "$i = 6,\\quad C_V = 3R,\\quad C_P = \\dfrac{7}{2}R,\\quad \\gamma = \\dfrac{7}{6}$.",
      "$i = 7,\\quad C_V = \\dfrac{7}{2}R,\\quad C_P = \\dfrac{9}{2}R,\\quad \\gamma = \\dfrac{9}{7}$.",
      "$i = 6,\\quad C_V = 3R,\\quad C_P = 4R,\\quad \\gamma = \\dfrac{4}{3}$."
    ],
    answer: 3,
    explanation: {
      core: "Trong chương trình PH1003, mọi chất khí lý tưởng từ <strong>$3$ nguyên tử trở lên</strong> (bao gồm cả $\\mathrm{CO}_2, \\mathrm{H}_2\\mathrm{O}, \\mathrm{O}_3, \\mathrm{CH}_4$) đều quy ước lấy $i = 6$ ($3$ bậc tịnh tiến + $3$ bậc quay). Suy ra: $C_V = \\dfrac{i}{2}R = 3R$, theo hệ thức Mayer $C_P = C_V + R = 4R$, và chỉ số đoạn nhiệt $\\gamma = \\dfrac{C_P}{C_V} = \\dfrac{i+2}{i} = \\dfrac{8}{6} = \\dfrac{4}{3}$.",
      shortcut: "Bảng thuộc lòng PH1003: Đơn ($i=3, \\gamma=5/3$) — Lưỡng ($i=5, \\gamma=7/5$) — <strong>Đa $\\ge 3$ nguyên tử kể cả $\\mathrm{CO}_2$ ($i=6, C_V=3R, C_P=4R, \\gamma=4/3$)</strong>!",
      trapAnalysis: "Phương án A là bẫy kiến thức Hóa đại cương (xét $\\mathrm{CO}_2$ phân tử thẳng chỉ có $2$ bậc quay $\\Rightarrow i=5$); tuy nhiên đáp án chính thức các kỳ thi PH1003 HCMUT (như K19 2227 Q20 và 1711 Q2) đều khóa cứng $i = 6$ cho mọi phân tử $\\ge 3$ nguyên tử. Phương án B vi phạm hệ thức Mayer $C_P - C_V = R$. Phương án C nhầm công thức số bậc tự do."
    }
  },
  {
    id: "ch5-25",
    chapter: 5,
    topic: "Chu trình & Đồ thị nhiệt động",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 HK1 2017–2018 (Mã 1711, Câu 36)",
    difficulty: "boss",
    isTrap: true,
    stem: "Một khối khí lý tưởng có chỉ số đoạn nhiệt $\\gamma = \\dfrac{C_P}{C_V}$ thực hiện chu trình động cơ nhiệt gồm $3$ quá trình: $(1) \\to (2)$ giãn nở đẳng áp, $(2) \\to (3)$ làm lạnh đẳng tích, và $(3) \\to (1)$ nén đoạn nhiệt thuận nghịch. Biểu thức hiệu suất $H$ của chu trình theo các nhiệt độ tuyệt đối $T_1, T_2, T_3$ là:",
    svg: null,
    options: [
      "$H = 1 - \\dfrac{T_2 - T_3}{\\gamma(T_2 - T_1)}$.",
      "$H = 1 - \\dfrac{\\gamma(T_2 - T_3)}{T_2 - T_1}$.",
      "$H = 1 - \\dfrac{T_3 - T_2}{\\gamma(T_2 - T_1)}$.",
      "$H = 1 - \\dfrac{T_1}{T_2}$."
    ],
    answer: 0,
    explanation: {
      core: "Xác định nhiệt trao đổi trên từng đoạn: $(1)\\to(2)$ giãn đẳng áp ($T_2 > T_1$) nên khí <strong>thu nhiệt</strong> $Q_1 = nC_P(T_2 - T_1) > 0$; $(2)\\to(3)$ làm lạnh đẳng tích ($T_3 < T_2$) nên khí <strong>tỏa nhiệt</strong> $Q_2 = nC_V(T_3 - T_2) < 0 \\Rightarrow |Q_2| = nC_V(T_2 - T_3)$; $(3)\\to(1)$ đoạn nhiệt nên $Q_{31} = 0$. Do đó: $H = 1 - \\dfrac{|Q_2|}{Q_1} = 1 - \\dfrac{nC_V(T_2 - T_3)}{nC_P(T_2 - T_1)} = 1 - \\dfrac{T_2 - T_3}{\\gamma(T_2 - T_1)}$.",
      shortcut: "Đoạn thu nhiệt là <strong>đẳng áp</strong> ($C_P$ nằm ở mẫu), đoạn tỏa nhiệt là <strong>đẳng tích</strong> ($C_V$ nằm ở tử) $\\Rightarrow \\dfrac{C_V}{C_P} = \\dfrac{1}{\\gamma}$ nên $\\gamma$ chắc chắn nằm ở <strong>mẫu</strong>! Loại ngay B, D; kiểm tra dấu dương $|Q_2| \\propto (T_2 - T_3) > 0$ loại luôn C!",
      trapAnalysis: "Phương án B đảo nhầm tỉ số $C_V/C_P$ thành $\\gamma$ trên tử. Phương án C quên lấy trị tuyệt đối $|Q_2|$ khiến $T_3 - T_2 < 0$ làm $H > 1$ (vô lý!). Phương án D dùng bừa công thức Carnot $1 - T_{\\min}/T_{\\max}$ cho chu trình không phải Carnot."
    }
  },
  {
    id: "ch5-26",
    chapter: 5,
    topic: "Nguyên lý II & Máy nhiệt",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 66)",
    difficulty: "medium",
    isTrap: true,
    stem: "Theo quy ước dấu PH1003 ($\\Delta U = Q + A$), đối với một máy nhiệt bất kỳ hoạt động theo chu trình kín trao đổi các nhiệt lượng đại số $Q_1, Q_2$ với hai nguồn nhiệt có nhiệt độ tuyệt đối $T_1, T_2$ và trao đổi công đại số $A$, cặp hệ thức biểu diễn Nguyên lý I và Nguyên lý II (bất đẳng thức Clausius) là:",
    svg: null,
    options: [
      "$Q_1 + Q_2 - A = 0;\\quad \\dfrac{Q_1}{T_1} + \\dfrac{Q_2}{T_2} \\le 0$.",
      "$Q_1 + Q_2 + A = 0;\\quad \\dfrac{Q_1}{T_1} + \\dfrac{Q_2}{T_2} \\ge 0$.",
      "$Q_1 + Q_2 - A = 0;\\quad \\dfrac{Q_1}{T_1} + \\dfrac{Q_2}{T_2} \\ge 0$.",
      "$Q_1 + Q_2 + A = 0;\\quad \\dfrac{Q_1}{T_1} + \\dfrac{Q_2}{T_2} \\le 0$."
    ],
    answer: 3,
    explanation: {
      core: "Sau một chu trình kín, nội năng trở về giá trị ban đầu ($\\Delta U_{\\text{ct}} = 0$). Theo quy ước dấu PH1003 ($\\Delta U = Q + A$), ta có phương trình Nguyên lý I dạng đại số: $Q_1 + Q_2 + A = 0$. Đồng thời, theo Nguyên lý II (bất đẳng thức Clausius $\\oint \\dfrac{\\delta Q}{T} \\le 0$), với hai nguồn nhiệt $T_1, T_2$ ta có $\\dfrac{Q_1}{T_1} + \\dfrac{Q_2}{T_2} \\le 0$ (dấu \"=\" cho chu trình thuận nghịch Carnot, dấu \"<\" cho chu trình bất thuận nghịch).",
      shortcut: "Hai dấu khóa cứng: <strong>Cộng $A$</strong> ($Q_1 + Q_2 + A = 0$) theo chuẩn PH1003 và <strong>$\\le 0$</strong> (Clausius) — nhớ \"nhỏ hơn hoặc bằng 0\" cho chu trình!",
      trapAnalysis: "Phương án A và C dùng nhầm $Q_1 + Q_2 - A = 0$ (theo quy ước sách Mỹ $\\Delta U = Q - W$). Phương án B và C đảo ngược chiều bất đẳng thức Clausius thành $\\ge 0$ (nhầm với bất đẳng thức tăng entropy $\\Delta S_{\\text{cô lập}} \\ge 0$)."
    }
  },
  {
    id: "ch5-27",
    chapter: 5,
    topic: "Bốn quá trình cơ bản",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 71)",
    difficulty: "medium",
    isTrap: false,
    stem: "Một khối khí lý tưởng lưỡng nguyên tử ($i = 5$) thực hiện quá trình giãn nở <strong>đẳng áp</strong>. Phần nhiệt lượng chuyển hóa thành công (tỉ số $\\dfrac{|A|}{Q}$) và phần nhiệt lượng dùng để tăng nội năng (tỉ số $\\dfrac{\\Delta U}{Q}$) lần lượt là:",
    svg: null,
    options: [
      "$\\dfrac{|A|}{Q} = \\dfrac{2}{5}$ và $\\dfrac{\\Delta U}{Q} = \\dfrac{3}{5}$.",
      "$\\dfrac{|A|}{Q} = \\dfrac{5}{7}$ và $\\dfrac{\\Delta U}{Q} = \\dfrac{2}{7}$.",
      "$\\dfrac{|A|}{Q} = \\dfrac{2}{7}$ và $\\dfrac{\\Delta U}{Q} = \\dfrac{5}{7}$.",
      "$\\dfrac{|A|}{Q} = \\dfrac{1}{4}$ và $\\dfrac{\\Delta U}{Q} = \\dfrac{3}{4}$."
    ],
    answer: 2,
    explanation: {
      core: "Trong quá trình đẳng áp của khí lý tưởng có bậc tự do $i$: $Q = \\dfrac{i+2}{2}nR\\Delta T$, $|A| = nR\\Delta T = \\dfrac{2}{2}nR\\Delta T$, $\\Delta U = \\dfrac{i}{2}nR\\Delta T$. Do đó ta luôn có <strong>tỷ lệ vàng đẳng áp</strong>: $Q : |A| : \\Delta U = (i + 2) : 2 : i$. Với khí lưỡng nguyên tử ($i = 5$): $\\dfrac{|A|}{Q} = \\dfrac{2}{5+2} = \\dfrac{2}{7}$ và $\\dfrac{\\Delta U}{Q} = \\dfrac{5}{7}$.",
      shortcut: "Thuộc ngay Tỷ lệ vàng đẳng áp <strong>$Q : |A| : \\Delta U = (i+2) : 2 : i$</strong>: đơn nguyên tử ($i=3$) $\\to 2/5$ & $3/5$; lưỡng nguyên tử ($i=5$) $\\to 2/7$ & $5/7$; đa nguyên tử ($i=6$) $\\to 1/4$ & $3/4$!",
      trapAnalysis: "Phương án A là tỷ lệ của khí <strong>đơn nguyên tử</strong> ($i = 3$). Phương án B tráo ngược hai tỉ số công và nội năng (nhớ rằng với khí lý tưởng $i \\ge 3 > 2$, trong đẳng áp phần nhiệt tăng nội năng luôn <strong>lớn hơn</strong> phần sinh công!). Phương án D là tỷ lệ của khí <strong>đa nguyên tử</strong> ($i = 6$)."
    }
  },
  {
    id: "ch5-28",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 37)",
    difficulty: "basic",
    isTrap: true,
    stem: "Độ biến thiên entropy $\\Delta S$ giữa hai trạng thái cân bằng $(1)$ và $(2)$ của một hệ chỉ được phép tính trực tiếp bằng tích phân $\\Delta S = \\displaystyle\\int_1^2 \\dfrac{\\delta Q}{T}$ khi thỏa mãn điều kiện nào sau đây?",
    svg: null,
    options: [
      "Quá trình nối từ trạng thái $(1)$ đến $(2)$ dùng để lấy tích phân phải là quá trình <strong>thuận nghịch</strong>.",
      "Quá trình nối từ trạng thái $(1)$ đến $(2)$ phải là quá trình <strong>bất thuận nghịch</strong>.",
      "Quá trình nối từ trạng thái $(1)$ đến $(2)$ bắt buộc phải là quá trình đẳng nhiệt ($T = \\text{const}$).",
      "Hệ phải hoàn toàn cô lập nhiệt với môi trường ngoài ($\\delta Q = 0$)."
    ],
    answer: 0,
    explanation: {
      core: "Theo định nghĩa Clausius, $dS = \\dfrac{\\delta Q_{\\text{tn}}}{T}$ chỉ đúng dọc theo một <strong>quá trình thuận nghịch</strong> (với quá trình bất thuận nghịch thì $dS > \\dfrac{\\delta Q_{\\text{btn}}}{T}$). Tuy nhiên, vì $S$ là <strong>hàm trạng thái</strong>, muốn tính $\\Delta S$ của một quá trình thực tế bất thuận nghịch, ta thay thế nó bằng một quá trình thuận nghịch bất kỳ nối cùng hai trạng thái $(1)$ và $(2)$ rồi mới tích phân $\\int \\dfrac{\\delta Q_{\\text{tn}}}{T}$.",
      shortcut: "Trong công thức định nghĩa entropy, chữ viết nhỏ dưới chân $\\delta Q$ luôn là <strong>\"tn\" (thuận nghịch)</strong>!",
      trapAnalysis: "Phương án B ngược hoàn toàn điều kiện định nghĩa (nếu dùng $\\delta Q_{\\text{btn}}$ sẽ tính ra $S_{\\text{tđ}} < \\Delta S$, thiếu phần entropy tạo ra $S_{\\text{tr}} > 0$). Phương án C quá hẹp: tích phân $\\int \\delta Q_{\\text{tn}}/T$ áp dụng cho mọi quá trình thuận nghịch (đẳng tích, đẳng áp, đa biến...), không chỉ đẳng nhiệt. Phương án D sai vì $\\delta Q = 0$ chỉ là trường hợp riêng đoạn nhiệt."
    }
  },
  {
    id: "ch5-29",
    chapter: 5,
    topic: "Chu trình Carnot & Hiệu suất",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Halliday–Resnick / Young–Freedman Ch. 20)",
    difficulty: "medium",
    isTrap: true,
    stem: "Xét một máy lạnh lý tưởng và một máy bơm nhiệt lý tưởng cùng chạy chu trình Carnot ngược giữa nguồn nóng ở nhiệt độ tuyệt đối $T_1$ và nguồn lạnh ở nhiệt độ tuyệt đối $T_2$ ($T_1 > T_2$, đơn vị $\\mathrm{K}$). Hệ thức nào sau đây mô tả <strong>đúng</strong> hệ số làm lạnh $\\varepsilon_{\\text{ML}}$, hệ số bơm nhiệt $\\varepsilon_{\\text{BN}}$ và mối liên hệ giữa chúng?",
    svg: null,
    options: [
      "$\\varepsilon_{\\text{ML}} = \\dfrac{T_1}{T_1 - T_2}$, $\\varepsilon_{\\text{BN}} = \\dfrac{T_2}{T_1 - T_2}$, và $\\varepsilon_{\\text{ML}} = \\varepsilon_{\\text{BN}} + 1$.",
      "$\\varepsilon_{\\text{ML}} = \\dfrac{T_2}{T_1 - T_2}$, $\\varepsilon_{\\text{BN}} = \\dfrac{T_1}{T_1 - T_2}$, và $\\varepsilon_{\\text{BN}} = \\varepsilon_{\\text{ML}} + 1 > 1$.",
      "$\\varepsilon_{\\text{ML}} = 1 - \\dfrac{T_2}{T_1}$, $\\varepsilon_{\\text{BN}} = 1 + \\dfrac{T_2}{T_1}$, và cả hai đều luôn nhỏ hơn $1$.",
      "$\\varepsilon_{\\text{ML}} = \\dfrac{t_2}{t_1 - t_2}$, $\\varepsilon_{\\text{BN}} = \\dfrac{t_1}{t_1 - t_2}$ (có thể thay trực tiếp nhiệt độ $t_1, t_2$ theo thang $^\\circ\\mathrm{C}$)."
    ],
    answer: 1,
    explanation: {
      core: "Cả máy lạnh và bơm nhiệt đều tiêu tốn công $A = |Q_1| - Q_2 > 0$. Mục đích của <strong>máy lạnh</strong> là lấy nhiệt $Q_2$ từ nguồn lạnh $T_2$ nên $\\varepsilon_{\\text{ML}} = \\dfrac{Q_2}{A} = \\dfrac{T_2}{T_1 - T_2}$; mục đích của <strong>bơm nhiệt</strong> là cấp nhiệt $|Q_1|$ cho nguồn nóng $T_1$ nên $\\varepsilon_{\\text{BN}} = \\dfrac{|Q_1|}{A} = \\dfrac{T_1}{T_1 - T_2}$. Lấy hiệu hai biểu thức ta thu được đồng nhất thức bất biến: $\\varepsilon_{\\text{BN}} - \\varepsilon_{\\text{ML}} = \\dfrac{T_1 - T_2}{T_1 - T_2} = 1 \\implies \\varepsilon_{\\text{BN}} = \\varepsilon_{\\text{ML}} + 1 > 1$.",
      shortcut: "Mẹo nhớ tử số 1 giây: <strong>Máy LẠNH</strong> phục vụ nguồn <strong>LẠNH ($T_2$)</strong> $\\Rightarrow$ tử là $T_2$; <strong>Bơm NHIỆT</strong> sưởi ấm nguồn <strong>NÓNG ($T_1$)</strong> $\\Rightarrow$ tử là $T_1$; và luôn có <strong>$\\varepsilon_{\\text{BN}} = \\varepsilon_{\\text{ML}} + 1 > 1$</strong>!",
      trapAnalysis: "Phương án A đảo ngược tử số $T_1$ và $T_2$ giữa máy lạnh và bơm nhiệt. Phương án C nhầm công thức hiệu suất động cơ nhiệt $H = 1 - T_2/T_1$ sang máy lạnh. Phương án D là bẫy đơn vị chết người: mẫu số $(T_1 - T_2) = (t_1 - t_2)$ nhưng <strong>tử số $T_1, T_2$ bắt buộc phải đổi sang Kelvin ($\\mathrm{K}$)</strong>!"
    }
  },
  {
    id: "ch5-30",
    chapter: 5,
    topic: "Entropy & Nguyên lý tăng Entropy",
    lo: "LO1",
    qType: "formula_id",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Giáo trình PH1003 & Bẫy chuyển pha)",
    difficulty: "medium",
    isTrap: true,
    stem: "Đối với $n$ mol khí lý tưởng biến đổi giữa hai trạng thái $(P_1, V_1, T_1)$ và $(P_2, V_2, T_2)$, và đối với khối chất rắn/lỏng khối lượng $m$ chuyển pha đẳng nhiệt tại nhiệt độ tuyệt đối $T$ (nhiệt ẩn chuyển pha $L > 0$), cặp công thức tính độ biến thiên entropy $\\Delta S$ nào sau đây là <strong>đúng</strong>?",
    svg: null,
    options: [
      "Khí lý tưởng: $\\Delta S = nC_V\\ln\\dfrac{T_2}{T_1} - nR\\ln\\dfrac{V_2}{V_1}$; Chuyển pha nóng chảy/hóa hơi: $\\Delta S = +\\dfrac{mL}{T}$.",
      "Khí lý tưởng: $\\Delta S = nC_P\\ln\\dfrac{T_2}{T_1} + nR\\ln\\dfrac{P_2}{P_1}$; Chuyển pha đông đặc/ngưng tụ: $\\Delta S = +\\dfrac{mL}{T}$.",
      "Khí lý tưởng: $\\Delta S = \\dfrac{Q}{T_2 - T_1}$; Chuyển pha đẳng nhiệt: $\\Delta S = 0$ vì nhiệt độ không đổi.",
      "Khí lý tưởng: $\\Delta S = nC_V\\ln\\dfrac{T_2}{T_1} + nR\\ln\\dfrac{V_2}{V_1}$; Chuyển pha nóng chảy/hóa hơi: $\\Delta S = +\\dfrac{mL}{T}$."
    ],
    answer: 3,
    explanation: {
      core: "Từ Nguyên lý I cho quá trình thuận nghịch $dS = \\dfrac{\\delta Q_{\\text{tn}}}{T} = \\dfrac{nC_V\\,dT + P\\,dV}{T} = nC_V\\dfrac{dT}{T} + nR\\dfrac{dV}{V}$, lấy tích phân cho công thức tổng quát $\\Delta S = nC_V\\ln\\dfrac{T_2}{T_1} + nR\\ln\\dfrac{V_2}{V_1} = nC_P\\ln\\dfrac{T_2}{T_1} - nR\\ln\\dfrac{P_2}{P_1}$. Với chuyển pha đẳng nhiệt ($T = \\text{const}$), nóng chảy/hóa hơi thu nhiệt ($Q = +mL$) nên $\\Delta S = +\\dfrac{mL}{T} > 0$ (đông đặc/ngưng tụ tỏa nhiệt nên mang dấu $-$).",
      shortcut: "Kiểm tra dấu số hạng thứ hai: cùng $T$ mà tăng $V$ (giãn đẳng nhiệt) $\\Rightarrow \\Delta S > 0$ nên trước $\\ln(V_2/V_1)$ là dấu <strong>$+$</strong>, còn tăng $P$ (nén đẳng nhiệt) $\\Rightarrow \\Delta S < 0$ nên trước $\\ln(P_2/P_1)$ phải là dấu <strong>$-$</strong>!",
      trapAnalysis: "Phương án A sai dấu trừ trước $nR\\ln(V_2/V_1)$. Phương án B sai kép: phải là $-nR\\ln(P_2/P_1)$ và đông đặc/ngưng tụ là tỏa nhiệt nên $\\Delta S = -mL/T < 0$. Phương án C dính hai lỗi nặng: chia nhầm cho $(T_2 - T_1)$ và nhầm $T = \\text{const}$ khi chuyển pha suy ra $\\Delta S = 0$."
    }
  },

  // =========================================================================
  // PHẦN 4: ĐỒ THỊ & QUY TẮC CHIỀU (graph_dir — 10 câu CÓ INLINE SVG: ch5-31 .. ch5-40)
  // =========================================================================
  {
    id: "ch5-31",
    chapter: 5,
    topic: "Chu trình & Đồ thị nhiệt động",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K22 Ca 1 (Mã 1001, Câu 12 — Định tính đồ thị V-T)",
    difficulty: "boss",
    isTrap: true,
    stem: "Xét chu trình kín $(1)\\text{-}(2)\\text{-}(3)\\text{-}(4)$ của một khối khí lý tưởng biểu diễn trên giản đồ $V\\text{-}T$ như hình vẽ (hai đoạn $(2)\\to(3)$ và $(4)\\to(1)$ có đường kéo dài đi qua gốc tọa độ $O$). Theo quy ước dấu PH1003, chu trình này là của thiết bị nào và dấu của công toàn chu trình $A_{\\text{ct}}$ là gì?",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='48' y1='188' x2='48' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='48.0,18.0 51.4,26.5 48.0,24.1 44.6,26.5' fill='#1a1a1a'/><line x1='48' y1='188' x2='331' y2='188' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='336.0,188.0 327.5,191.4 329.9,188.0 327.5,184.6' fill='#1a1a1a'/><text x='32' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='340' y='193' font-size='15' font-style='italic' fill='#1a1a1a'>T</text><text x='34' y='201' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='48' y1='188' x2='128' y2='128' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='48' y1='188' x2='168' y2='128' stroke='#666666' stroke-width='1.1' stroke-dasharray='4,3'/><line x1='48' y1='128' x2='128' y2='128' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='48' y1='68' x2='208' y2='68' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='128' y1='128' x2='128' y2='188' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='168' y1='128' x2='168' y2='188' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='208' y1='68' x2='208' y2='188' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='288' y1='68' x2='288' y2='188' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><polygon points='128,128 168,128 288,68 208,68' fill='#eef4fb' opacity='0.82'/><polygon points='128,128 168,128 288,68 208,68' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='152.8,128.0 144.3,131.6 146.7,128.0 144.3,124.4' fill='#1f4e8c'/><polygon points='234.0,95.0 227.3,102.8 227.9,98.1 223.7,95.7' fill='#1f4e8c'/><polygon points='244.0,68.0 253.5,64.0 250.8,68.0 253.5,72.0' fill='#1f4e8c'/><polygon points='164.0,101.0 169.2,92.1 169.5,96.9 174.0,98.5' fill='#1f4e8c'/><circle cx='128' cy='128' r='3.3' fill='#1f4e8c'/><circle cx='168' cy='128' r='3.3' fill='#1f4e8c'/><circle cx='288' cy='68' r='3.3' fill='#1f4e8c'/><circle cx='208' cy='68' r='3.3' fill='#1f4e8c'/><text x='108' y='121' font-size='13' font-weight='bold' fill='#1f4e8c'>(1)</text><text x='172' y='143' font-size='13' font-weight='bold' fill='#1f4e8c'>(2)</text><text x='294' y='65' font-size='13' font-weight='bold' fill='#1f4e8c'>(3)</text><text x='199' y='56' font-size='13' font-weight='bold' fill='#1f4e8c'>(4)</text><text x='24' y='132' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>1</tspan></text><text x='24' y='72' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>4</tspan></text><text x='121' y='204' font-size='13' font-style='italic' fill='#1a1a1a'>T<tspan dy='3' font-size='10'>1</tspan></text><text x='161' y='204' font-size='13' font-style='italic' fill='#1a1a1a'>T<tspan dy='3' font-size='10'>2</tspan></text><text x='201' y='204' font-size='13' font-style='italic' fill='#1a1a1a'>T<tspan dy='3' font-size='10'>4</tspan></text><text x='281' y='204' font-size='13' font-style='italic' fill='#1a1a1a'>T<tspan dy='3' font-size='10'>3</tspan></text></svg>",
    options: [
      "Máy lạnh, vì chu trình quay ngược chiều kim đồng hồ nên hệ nhận công ($A_{\\text{ct}} > 0$).",
      "Động cơ nhiệt, vì khí giãn đẳng áp $(2)\\to(3)$ ở áp suất cao hơn khi nén đẳng áp $(4)\\to(1)$ nên tổng công $A_{\\text{ct}} < 0$ (sinh công).",
      "Máy lạnh, nhưng hệ sinh công ($A_{\\text{ct}} < 0$) vì thể tích $V_4 > V_1$.",
      "Không thể xác định loại máy nhiệt khi chỉ có giản đồ $V\\text{-}T$ mà chưa biết số mol $n$ và bậc tự do $i$."
    ],
    answer: 1,
    explanation: {
      core: "Trên giản đồ $V\\text{-}T$, đường đẳng áp qua gốc $O$ có hệ số góc $k = \\dfrac{V}{T} = \\dfrac{nR}{P} \\propto \\dfrac{1}{P}$: đường nằm <strong>dưới</strong> (thoai thoải hơn) ứng với <strong>áp suất LỚN HƠN</strong> ($P_{23} > P_{41}$). Hai đoạn $(1)\\to(2)$ và $(3)\\to(4)$ nằm ngang là đẳng tích ($A_{12} = A_{34} = 0$). Do đó, tổng công chu trình $A_{\\text{ct}} = A_{23} + A_{41} = -P_{23}(V_4 - V_1) + P_{41}(V_4 - V_1) = -(P_{23} - P_{41})(V_4 - V_1) < 0$. Khí <strong>sinh công</strong> nên đây là <strong>Động cơ nhiệt</strong>!",
      shortcut: "<strong>CẢNH BÁO ĐỎ ĐỒ THỊ $V\\text{-}T$:</strong> Quy tắc \"thuận KĐH = ĐCN\" <strong>CHỈ áp dụng cho $P\\text{-}V$ và $T\\text{-}S$</strong>, KHÔNG áp dụng máy móc cho $V\\text{-}T$! Trên $V\\text{-}T$, đường đẳng áp nằm thấp hơn có $P$ cao hơn $\\Rightarrow$ ngược KĐH lại thành <strong>Động cơ nhiệt ($A_{\\text{ct}} < 0$)</strong>!",
      trapAnalysis: "Phương án A là cái bẫy lớn nhất đề K22 Ca 1 (1001 Q12): hơn nửa sinh viên nhìn chiều ngược KĐH liền chọn ngay \"Máy lạnh\" mà quên mất hệ trục đang là $V\\text{-}T$ chứ không phải $P\\text{-}V$. Phương án C tự mâu thuẫn (máy lạnh phải nhận công $A > 0$, không thể $A < 0$). Phương án D sai vì dấu $A_{\\text{ct}}$ chỉ phụ thuộc hình học chu trình."
    }
  },
  {
    id: "ch5-32",
    chapter: 5,
    topic: "Chu trình & Đồ thị nhiệt động",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K20 Ca 2 (Mã 2485, Câu 4) & K21 (Mã 2201, Câu 5)",
    difficulty: "medium",
    isTrap: true,
    stem: "Cho một động cơ nhiệt hoạt động theo chu trình Stirling thuận chiều kim đồng hồ $(1)\\to(2)\\to(3)\\to(4)\\to(1)$ gồm hai quá trình đẳng nhiệt và hai quá trình đẳng tích trên giản đồ $P\\text{-}V$ như hình vẽ. Phát biểu nào sau đây <strong>đúng</strong>?",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='52' y1='186' x2='52' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='52.0,18.0 55.4,26.5 52.0,24.1 48.6,26.5' fill='#1a1a1a'/><line x1='52' y1='186' x2='327' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='332.0,186.0 323.5,189.4 325.9,186.0 323.5,182.6' fill='#1a1a1a'/><text x='36' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>P</text><text x='336' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='38' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='110' y1='118' x2='110' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='260' y1='158' x2='260' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><path d='M110,46 Q165,92 260,108 L260,158 Q165,152 110,118 Z' fill='#eef4fb' opacity='0.82'/><path d='M110,46 Q165,92 260,108 L260,158 Q165,152 110,118 Z' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='178.0,85.7 167.7,85.9 171.7,83.2 170.7,78.5' fill='#1f4e8c'/><polygon points='260.0,136.0 256.0,126.5 260.0,129.2 264.0,126.5' fill='#1f4e8c'/><polygon points='172.0,144.2 182.2,142.9 178.6,146.0 180.1,150.6' fill='#1f4e8c'/><polygon points='110.0,79.1 114.0,88.6 110.0,86.0 106.0,88.6' fill='#1f4e8c'/><circle cx='110' cy='46' r='3.3' fill='#1f4e8c'/><circle cx='260' cy='108' r='3.3' fill='#1f4e8c'/><circle cx='260' cy='158' r='3.3' fill='#1f4e8c'/><circle cx='110' cy='118' r='3.3' fill='#1f4e8c'/><text x='104' y='37' font-size='14' font-weight='bold' fill='#1f4e8c'>3</text><text x='269' y='111' font-size='14' font-weight='bold' fill='#1f4e8c'>4</text><text x='269' y='163' font-size='14' font-weight='bold' fill='#1f4e8c'>1</text><text x='93' y='123' font-size='14' font-weight='bold' fill='#1f4e8c'>2</text><text x='99' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>min</tspan></text><text x='249' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>max</tspan></text><text x='344' y='33' text-anchor='end' font-size='12.5' font-weight='bold' fill='#147d7d'>Chu trình Stirling</text><text x='344' y='49' text-anchor='end' font-size='11.5' font-style='italic' fill='#666666'>(2 đẳng nhiệt + 2 đẳng tích)</text></svg>",
    options: [
      "Các quá trình khí tỏa nhiệt là $(2)\\to(3)$ và $(3)\\to(4)$.",
      "Trong quá trình $(2)\\to(3)$, entropy của khối khí giảm.",
      "Trong cả hai quá trình $(3)\\to(4)$ và $(1)\\to(2)$, entropy của khối khí đều tăng.",
      "Các quá trình khối khí nhận nhiệt là $(2)\\to(3)$ và $(3)\\to(4)$."
    ],
    answer: 3,
    explanation: {
      core: "Xét từng giai đoạn trên chu trình Stirling: $(2)\\to(3)$ là đun nóng đẳng tích ($P$ tăng $\\Rightarrow T$ tăng, $A = 0 \\Rightarrow Q_{23} = \\Delta U_{23} > 0$, $\\Delta S_{23} > 0$); $(3)\\to(4)$ là giãn nở đẳng nhiệt ($\\Delta U = 0$, sinh công $A < 0 \\Rightarrow Q_{34} = -A > 0$, $\\Delta S_{34} > 0$). Ngược lại, $(4)\\to(1)$ (làm nguội đẳng tích) và $(1)\\to(2)$ (nén đẳng nhiệt) đều tỏa nhiệt ($Q < 0$) và giảm entropy ($\\Delta S < 0$).",
      shortcut: "Trên đồ thị $P\\text{-}V$, các nhánh đi <strong>LÊN (tăng $P$)</strong> hoặc đi <strong>SANG PHẢI (giãn $V$)</strong> đều nhận nhiệt ($Q > 0$) và tăng entropy ($\\Delta S > 0$): đó chính là $(2)\\to(3)$ và $(3)\\to(4)$!",
      trapAnalysis: "Phương án A đảo ngược hoàn toàn thu nhiệt thành tỏa nhiệt. Phương án B sai vì $(2)\\to(3)$ tăng áp đẳng tích ($T$ tăng) nên $\\Delta S = nC_V\\ln(T_3/T_2) > 0$. Phương án C sai vì $(1)\\to(2)$ là nén đẳng nhiệt ($V$ giảm) nên $\\Delta S_{12} = nR\\ln(V_{\\min}/V_{\\max}) < 0$."
    }
  },
  {
    id: "ch5-33",
    chapter: 5,
    topic: "Chu trình & Đồ thị nhiệt động",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K20 Ca 2 (Mã 2485, Câu 12)",
    difficulty: "boss",
    isTrap: true,
    stem: "Một động cơ nhiệt hoạt động theo chu trình Otto thuận chiều kim đồng hồ $A\\text{-}B\\text{-}C\\text{-}D$ trên giản đồ $P\\text{-}V$ gồm hai quá trình đoạn nhiệt thuận nghịch ($A\\to B$ và $C\\to D$, có $Q = 0$) và hai quá trình đẳng tích ($D\\to A$ và $B\\to C$) như hình vẽ. Tác nhân là khí lý tưởng có chỉ số đoạn nhiệt $\\gamma$, nhiệt độ tại $A$ và $B$ lần lượt là $T_A$ và $T_B$. Hiệu suất của động cơ là:",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='52' y1='186' x2='52' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='52.0,18.0 55.4,26.5 52.0,24.1 48.6,26.5' fill='#1a1a1a'/><line x1='52' y1='186' x2='327' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='332.0,186.0 323.5,189.4 325.9,186.0 323.5,182.6' fill='#1a1a1a'/><text x='36' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>P</text><text x='336' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='38' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='115' y1='108' x2='115' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='265' y1='154' x2='265' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><path d='M115,44 Q170,88 265,102 L265,154 Q170,144 115,108 Z' fill='#eef4fb' opacity='0.82'/><path d='M115,44 Q170,88 265,102 L265,154 Q170,144 115,108 Z' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='183.0,81.6 172.7,82.1 176.6,79.2 175.5,74.6' fill='#1f4e8c'/><polygon points='265.0,131.1 261.0,121.6 265.0,124.3 269.0,121.6' fill='#1f4e8c'/><polygon points='177.0,136.6 187.3,135.6 183.5,138.6 184.9,143.3' fill='#1f4e8c'/><polygon points='115.0,73.4 119.0,82.9 115.0,80.3 111.0,82.9' fill='#1f4e8c'/><circle cx='115' cy='44' r='3.3' fill='#1f4e8c'/><circle cx='265' cy='102' r='3.3' fill='#1f4e8c'/><circle cx='265' cy='154' r='3.3' fill='#1f4e8c'/><circle cx='115' cy='108' r='3.3' fill='#1f4e8c'/><text x='92' y='36' font-size='13' font-weight='bold' fill='#1f4e8c'>A (T<tspan dy='3' font-size='10'>A</tspan><tspan dy='-3'>)</tspan></text><text x='273' y='101' font-size='13' font-weight='bold' fill='#1f4e8c'>B (T<tspan dy='3' font-size='10'>B</tspan><tspan dy='-3'>)</tspan></text><text x='273' y='158' font-size='13' font-weight='bold' fill='#1f4e8c'>C</text><text x='96' y='113' font-size='13' font-weight='bold' fill='#1f4e8c'>D</text><text x='184' y='71' font-size='13' font-style='italic' fill='#c00000'>Q = 0</text><text x='176' y='162' font-size='13' font-style='italic' fill='#c00000'>Q = 0</text><text x='108' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>1</tspan></text><text x='258' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>2</tspan></text></svg>",
    options: [
      "$H = 1 - \\dfrac{T_B}{T_A}$.",
      "$H = 1 - \\dfrac{T_A}{T_B}$.",
      "$H = 1 - \\dfrac{T_B - T_C}{\\gamma(T_A - T_D)}$.",
      "$H = \\dfrac{T_B - T_A}{T_B}$."
    ],
    answer: 0,
    explanation: {
      core: "Khí chỉ thu nhiệt trên đoạn đẳng tích $D\\to A$ ($Q_1 = nC_V(T_A - T_D)$) và tỏa nhiệt trên đoạn đẳng tích $B\\to C$ ($|Q_2| = nC_V(T_B - T_C)$). Vì hai nhánh $A\\to B$ và $C\\to D$ là đoạn nhiệt giữa cùng hai thể tích $V_1, V_2$, ta có $\\dfrac{T_B}{T_A} = \\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma - 1} = \\dfrac{T_C}{T_D} \\implies \\dfrac{T_B - T_C}{T_A - T_D} = \\dfrac{T_B}{T_A}$. Suy ra hiệu suất $H = 1 - \\dfrac{|Q_2|}{Q_1} = 1 - \\dfrac{T_B - T_C}{T_A - T_D} = 1 - \\dfrac{T_B}{T_A}$.",
      shortcut: "Nhìn hình thấy $A\\to B$ là <strong>giãn đoạn nhiệt</strong> nên $T_A > T_B > 0$. Yêu cầu bắt buộc $0 < H < 1$: chỉ phương án A ($1 - T_B/T_A$) nằm trong $(0, 1)$, còn B và D đều ra số <strong>âm</strong>! C sai vì cả hai đoạn trao đổi nhiệt đều đẳng tích nên $C_V/C_V = 1$, không có $\\gamma$!",
      trapAnalysis: "Phương án B và D đều cho kết quả $H < 0$ vì $T_A > T_B$. Phương án C là bẫy rất khéo dành cho sinh viên nhớ mang máng công thức có $\\gamma$ ở mẫu (công thức đó chỉ xuất hiện khi một nhánh là đẳng áp và nhánh kia là đẳng tích, còn ở đây cả $D\\to A$ và $B\\to C$ đều là đẳng tích nên $C_V$ triệt tiêu hoàn toàn)."
    }
  },
  {
    id: "ch5-34",
    chapter: 5,
    topic: "Chu trình & Đồ thị nhiệt động",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K20 Ca 3 (Mã 3743, Câu 33 — Định tính chu trình P-V)",
    difficulty: "basic",
    isTrap: false,
    stem: "Một động cơ nhiệt dùng khí lý tưởng thực hiện chu trình hình chữ nhật $A\\text{-}B\\text{-}C\\text{-}D$ quay thuận chiều kim đồng hồ trên giản đồ $P\\text{-}V$ như hình vẽ. Để tính tổng nhiệt lượng nhận vào $Q_1$ trong một chu trình (phục vụ tính hiệu suất $H = |A_{\\text{ct}}|/Q_1$), ta phải cộng nhiệt lượng của những giai đoạn nào?",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='54' y1='186' x2='54' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='54.0,18.0 57.4,26.5 54.0,24.1 50.6,26.5' fill='#1a1a1a'/><line x1='54' y1='186' x2='327' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='332.0,186.0 323.5,189.4 325.9,186.0 323.5,182.6' fill='#1a1a1a'/><text x='38' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>P</text><text x='336' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='40' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='54' y1='62' x2='112' y2='62' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='54' y1='142' x2='112' y2='142' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='112' y1='142' x2='112' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='272' y1='142' x2='272' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><rect x='112' y='62' width='160' height='80' fill='#eef4fb' opacity='0.85' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='196.8,62.0 187.3,66.0 190.0,62.0 187.3,58.0' fill='#1f4e8c'/><polygon points='272.0,106.0 268.0,96.5 272.0,99.2 276.0,96.5' fill='#1f4e8c'/><polygon points='187.2,142.0 196.7,138.0 194.0,142.0 196.7,146.0' fill='#1f4e8c'/><polygon points='112.0,98.0 116.0,107.5 112.0,104.8 108.0,107.5' fill='#1f4e8c'/><circle cx='112' cy='62' r='3.3' fill='#1f4e8c'/><circle cx='272' cy='62' r='3.3' fill='#1f4e8c'/><circle cx='272' cy='142' r='3.3' fill='#1f4e8c'/><circle cx='112' cy='142' r='3.3' fill='#1f4e8c'/><text x='95' y='56' font-size='14' font-weight='bold' fill='#1f4e8c'>A</text><text x='278' y='56' font-size='14' font-weight='bold' fill='#1f4e8c'>B</text><text x='278' y='152' font-size='14' font-weight='bold' fill='#1f4e8c'>C</text><text x='95' y='156' font-size='14' font-weight='bold' fill='#1f4e8c'>D</text><text x='164' y='107' font-size='13.5' font-style='italic' fill='#147d7d'>|A<tspan dy='3' font-size='10'>ct</tspan><tspan dy='-3'>| = S</tspan></text><text x='29' y='66' font-size='13' font-style='italic' fill='#1a1a1a'>P<tspan dy='3' font-size='10'>2</tspan></text><text x='29' y='146' font-size='13' font-style='italic' fill='#1a1a1a'>P<tspan dy='3' font-size='10'>1</tspan></text><text x='105' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>1</tspan></text><text x='265' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>2</tspan></text></svg>",
    options: [
      "Chỉ duy nhất giai đoạn giãn đẳng áp $A \\to B$.",
      "Hai giai đoạn $A \\to B$ và $B \\to C$.",
      "Hai giai đoạn $D \\to A$ (đun nóng đẳng tích) và $A \\to B$ (giãn nở đẳng áp).",
      "Cả bốn giai đoạn $D \\to A$, $A \\to B$, $B \\to C$ và $C \\to D$."
    ],
    answer: 2,
    explanation: {
      core: "Theo định nghĩa động cơ nhiệt, $Q_1 = \\sum Q_{\\text{thu}} > 0$ là tổng nhiệt lượng của riêng các quá trình có $Q > 0$: giai đoạn $D\\to A$ là tăng áp đẳng tích ($T$ tăng, $A = 0 \\Rightarrow Q_{DA} = nC_V\\Delta T > 0$) và giai đoạn $A\\to B$ là giãn nở đẳng áp ($T$ tăng, $V$ tăng $\\Rightarrow Q_{AB} = nC_P\\Delta T > 0$). Còn $B\\to C$ (giảm áp đẳng tích) và $C\\to D$ (nén đẳng áp) đều có $T$ giảm và $Q < 0$ (tỏa nhiệt ra nguồn lạnh).",
      shortcut: "Trên chu trình chữ nhật $P\\text{-}V$ thuận KĐH: <strong>Lên ($D\\to A$) + Phải ($A\\to B$) = THU nhiệt ($Q_1$)</strong>; <strong>Xuống ($B\\to C$) + Trái ($C\\to D$) = TỎA nhiệt ($Q_2$)</strong>!",
      trapAnalysis: "Phương án A là lỗi sai phổ biến nhất khi giải bài tập chu trình chữ nhật: sinh viên quên mất đoạn $D\\to A$ cũng thu nhiệt nên tính ra hiệu suất lớn hơn thực tế. Phương án B nhầm đoạn $B\\to C$ (tỏa nhiệt) vào $Q_1$. Phương án D cộng cả 4 đoạn sẽ ra $Q_{\\text{ct}} = |A_{\\text{ct}}| \\implies H = 100\\%$ (vô lý!)."
    }
  },
  {
    id: "ch5-35",
    chapter: 5,
    topic: "Bốn quá trình cơ bản",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "real_exam",
    sourceLabel: "Đề thi CK PH1003 K19 Ca 1 (Mã 1921, Câu 7) & SBT Chương 5 (Câu 9)",
    difficulty: "medium",
    isTrap: true,
    stem: "Hai đường cong $(1)$ và $(2)$ trên giản đồ $P\\text{-}V$ biểu diễn quá trình giãn nở <strong>đẳng nhiệt</strong> và <strong>đoạn nhiệt thuận nghịch</strong> của cùng một khối khí lý tưởng xuất phát từ cùng trạng thái đầu $(P_1, V_1)$ đến cùng thể tích cuối $V_2 > V_1$ (hình vẽ). Kết luận nào sau đây là <strong>đúng</strong>?",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='52' y1='186' x2='52' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='52.0,18.0 55.4,26.5 52.0,24.1 48.6,26.5' fill='#1a1a1a'/><line x1='52' y1='186' x2='327' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='332.0,186.0 323.5,189.4 325.9,186.0 323.5,182.6' fill='#1a1a1a'/><text x='36' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>P</text><text x='336' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='38' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='52' y1='48' x2='104' y2='48' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='104' y1='48' x2='104' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='272' y1='108' x2='272' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><path d='M104,48 Q172,94 272,108 L272,154 Q158,132 104,48 Z' fill='#eef4fb' opacity='0.78'/><path d='M104,48 Q172,94 272,108' fill='none' stroke='#147d7d' stroke-width='2.4'/><polygon points='186.8,88.3 176.5,89.1 180.3,86.2 179.0,81.5' fill='#147d7d'/><path d='M104,48 Q158,132 272,154' fill='none' stroke='#1f4e8c' stroke-width='2.4'/><polygon points='176.4,118.6 166.2,117.1 170.5,115.0 170.3,110.2' fill='#1f4e8c'/><circle cx='104' cy='48' r='3.6' fill='#c00000'/><circle cx='272' cy='108' r='3.3' fill='#147d7d'/><circle cx='272' cy='154' r='3.3' fill='#1f4e8c'/><text x='112' y='43' font-size='13' font-weight='bold' fill='#c00000'>M(P<tspan dy='3' font-size='10'>1</tspan><tspan dy='-3'>, V</tspan><tspan dy='3' font-size='10'>1</tspan><tspan dy='-3'>)</tspan></text><text x='280' y='112' font-size='14' font-weight='bold' fill='#147d7d'>(1)</text><text x='280' y='158' font-size='14' font-weight='bold' fill='#1f4e8c'>(2)</text><text x='28' y='52' font-size='13' font-style='italic' fill='#1a1a1a'>P<tspan dy='3' font-size='10'>1</tspan></text><text x='98' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>1</tspan></text><text x='266' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>2</tspan></text></svg>",
    options: [
      "Đường $(1)$ là đoạn nhiệt, đường $(2)$ là đẳng nhiệt; quá trình đoạn nhiệt sinh công lớn hơn đẳng nhiệt.",
      "Đường $(1)$ là đẳng nhiệt, đường $(2)$ là đoạn nhiệt (dốc hơn $\\gamma$ lần tại giao điểm $M$); quá trình đẳng nhiệt sinh công có độ lớn lớn hơn và nhiệt độ cuối cao hơn đoạn nhiệt.",
      "Đường $(1)$ là đẳng nhiệt, đường $(2)$ là đoạn nhiệt; cả hai quá trình sinh công bằng nhau vì có cùng độ tăng thể tích $V_2 - V_1$.",
      "Đường $(2)$ là đoạn nhiệt và cho nhiệt độ cuối cao hơn đường $(1)$ vì khí không bị thất thoát nhiệt ra ngoài."
    ],
    answer: 1,
    explanation: {
      core: "Tại giao điểm $(P_1, V_1)$, độ dốc đường đẳng nhiệt là $\\left(\\dfrac{dP}{dV}\\right)_T = -\\dfrac{P_1}{V_1}$, còn độ dốc đường đoạn nhiệt là $\\left(\\dfrac{dP}{dV}\\right)_S = -\\gamma\\dfrac{P_1}{V_1}$. Vì $\\gamma > 1$, đường <strong>đoạn nhiệt luôn dốc hơn đẳng nhiệt đúng $\\gamma$ lần</strong> nên nằm dưới khi giãn nở: $(2)$ là đoạn nhiệt, $(1)$ là đẳng nhiệt. Diện tích dưới đường $(1)$ lớn hơn dưới đường $(2)$ nên $|A_{\\text{đẳng nhiệt}}| > |A_{\\text{đoạn nhiệt}}|$, đồng thời điểm cuối của $(2)$ nằm dưới đường đẳng nhiệt $T_1$ nên $T_{\\text{đoạn nhiệt}} < T_1$.",
      shortcut: "<strong>Đoạn nhiệt DỐC HƠN đẳng nhiệt $\\gamma$ lần!</strong> Khi cùng giãn $V_1 \\to V_2$, đường đoạn nhiệt tụt xuống thấp hơn $\\Rightarrow$ sinh công ít hơn và lạnh hơn!",
      trapAnalysis: "Phương án A nhận diện ngược hai đường cong. Phương án C quên rằng công bằng diện tích dưới đường cong $P(V)$, không chỉ phụ thuộc $\\Delta V$. Phương án D là ngộ nhận thường gặp: giãn đoạn nhiệt không tỏa nhiệt nhưng lấy nội năng ra sinh công nên khí <strong>lạnh đi</strong> chứ không nóng lên."
    }
  },
  {
    id: "ch5-36",
    chapter: 5,
    topic: "Chu trình Carnot & Hiệu suất",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 51 & Câu 60)",
    difficulty: "medium",
    isTrap: true,
    stem: "Một khối khí lý tưởng thực hiện chu trình hình chữ nhật $(1)\\to(2)\\to(3)\\to(4)\\to(1)$ quay <strong>ngược chiều kim đồng hồ</strong> trên giản đồ $T\\text{-}S$ như hình vẽ. Theo quy ước dấu PH1003, đây là chu trình của thiết bị nào và dấu của tổng nhiệt lượng $Q_{\\text{ct}}$ cùng tổng công $A_{\\text{ct}}$ sau một chu trình là gì?",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='54' y1='186' x2='54' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='54.0,18.0 57.4,26.5 54.0,24.1 50.6,26.5' fill='#1a1a1a'/><line x1='54' y1='186' x2='327' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='332.0,186.0 323.5,189.4 325.9,186.0 323.5,182.6' fill='#1a1a1a'/><text x='38' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>T</text><text x='336' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>S</text><text x='40' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='54' y1='60' x2='114' y2='60' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='54' y1='140' x2='114' y2='140' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='114' y1='140' x2='114' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='274' y1='140' x2='274' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><rect x='114' y='60' width='160' height='80' fill='#eef4fb' opacity='0.85' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='198.8,140.0 189.3,144.0 192.0,140.0 189.3,136.0' fill='#1f4e8c'/><polygon points='274.0,96.0 278.0,105.5 274.0,102.8 270.0,105.5' fill='#1f4e8c'/><polygon points='189.2,60.0 198.7,56.0 196.0,60.0 198.7,64.0' fill='#1f4e8c'/><polygon points='114.0,104.0 110.0,94.5 114.0,97.2 118.0,94.5' fill='#1f4e8c'/><circle cx='114' cy='140' r='3.3' fill='#1f4e8c'/><circle cx='274' cy='140' r='3.3' fill='#1f4e8c'/><circle cx='274' cy='60' r='3.3' fill='#1f4e8c'/><circle cx='114' cy='60' r='3.3' fill='#1f4e8c'/><text x='91' y='155' font-size='13' font-weight='bold' fill='#1f4e8c'>(1)</text><text x='280' y='155' font-size='13' font-weight='bold' fill='#1f4e8c'>(2)</text><text x='280' y='56' font-size='13' font-weight='bold' fill='#1f4e8c'>(3)</text><text x='91' y='56' font-size='13' font-weight='bold' fill='#1f4e8c'>(4)</text><text x='29' y='64' font-size='13' font-style='italic' fill='#1a1a1a'>T<tspan dy='3' font-size='10'>1</tspan></text><text x='29' y='144' font-size='13' font-style='italic' fill='#1a1a1a'>T<tspan dy='3' font-size='10'>2</tspan></text><text x='107' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>S<tspan dy='3' font-size='10'>1</tspan></text><text x='267' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>S<tspan dy='3' font-size='10'>2</tspan></text></svg>",
    options: [
      "Động cơ nhiệt Carnot thuận; $Q_{\\text{ct}} > 0$ và $A_{\\text{ct}} < 0$.",
      "Động cơ nhiệt Carnot thuận; $Q_{\\text{ct}} < 0$ và $A_{\\text{ct}} > 0$.",
      "Chu trình Carnot ngược (máy lạnh hoặc bơm nhiệt); $Q_{\\text{ct}} > 0$ và $A_{\\text{ct}} < 0$.",
      "Chu trình Carnot ngược (máy lạnh hoặc bơm nhiệt); $Q_{\\text{ct}} < 0$ và $A_{\\text{ct}} > 0$."
    ],
    answer: 3,
    explanation: {
      core: "Hình chữ nhật trên $T\\text{-}S$ gồm 2 đường đẳng nhiệt ($T_1, T_2$) và 2 đường đoạn nhiệt thuận nghịch ($S_1, S_2$) nên chắc chắn là <strong>chu trình Carnot</strong>. Khi đi ngược chiều KĐH: $(1)\\to(2)$ thu nhiệt $Q_2 = T_2(S_2 - S_1) > 0$ ở nguồn lạnh $T_2$; $(3)\\to(4)$ tỏa nhiệt $Q_1 = -T_1(S_2 - S_1) < 0$ ra nguồn nóng $T_1$. Tổng nhiệt lượng $Q_{\\text{ct}} = Q_1 + Q_2 = -(T_1 - T_2)(S_2 - S_1) < 0$, và theo Nguyên lý I ($Q_{\\text{ct}} + A_{\\text{ct}} = 0$) suy ra $A_{\\text{ct}} = -Q_{\\text{ct}} > 0$ (hệ <strong>nhận công</strong> $\\Rightarrow$ máy lạnh/bơm nhiệt).",
      shortcut: "Trên cả hai giản đồ chuẩn <strong>$P\\text{-}V$</strong> và <strong>$T\\text{-}S$</strong>: Thuận KĐH = ĐCN ($Q_{\\text{ct}} > 0, A_{\\text{ct}} < 0$); <strong>Ngược KĐH = Máy lạnh/Bơm nhiệt ($Q_{\\text{ct}} < 0, A_{\\text{ct}} > 0$)</strong>!",
      trapAnalysis: "Phương án A mô tả chiều thuận KĐH (động cơ nhiệt). Phương án B và C tự mâu thuẫn giữa tên thiết bị và dấu của công/nhiệt: theo chuẩn PH1003, máy lạnh/bơm nhiệt luôn nhận công ($A_{\\text{ct}} > 0$) và có tổng đại số nhiệt lượng âm ($Q_{\\text{ct}} < 0$, tức xả nhiệt ra nguồn nóng nhiều hơn hút từ nguồn lạnh)."
    }
  },
  {
    id: "ch5-37",
    chapter: 5,
    topic: "Chu trình Carnot & Hiệu suất",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "sbt",
    sourceLabel: "SBT Vật lý 1 PH1003 – Chương 5 (Câu 65, Hình 5.10)",
    difficulty: "medium",
    isTrap: false,
    stem: "Xét chu trình động cơ Carnot thuận $(1)\\to(2)\\to(3)\\to(4)\\to(1)$ của khí lý tưởng trên giản đồ $P\\text{-}V$ như hình vẽ, gồm hai quá trình đẳng nhiệt ở $T_1$ và $T_2$ xen kẽ với hai quá trình đoạn nhiệt thuận nghịch $(2)\\to(3)$ và $(4)\\to(1)$. Hệ thức liên hệ đúng giữa các thể tích $V_1, V_2, V_3, V_4$ tại bốn đỉnh của chu trình là:",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='50' y1='186' x2='50' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='50.0,18.0 53.4,26.5 50.0,24.1 46.6,26.5' fill='#1a1a1a'/><line x1='50' y1='186' x2='329' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='334.0,186.0 325.5,189.4 327.9,186.0 325.5,182.6' fill='#1a1a1a'/><text x='34' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>P</text><text x='338' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='36' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='95' y1='46' x2='95' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='145' y1='134' x2='145' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='195' y1='86' x2='195' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='285' y1='152' x2='285' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><path d='M95,46 Q138,74 195,86 Q228,134 285,152 Q208,148 145,134 Q112,104 95,46 Z' fill='#eef4fb' opacity='0.82'/><path d='M95,46 Q138,74 195,86' fill='none' stroke='#147d7d' stroke-width='2.3'/><polygon points='145.5,71.6 135.2,71.9 139.1,69.1 138.1,64.4' fill='#147d7d'/><path d='M195,86 Q228,134 285,152' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='237.6,129.1 227.6,127.0 232.0,125.2 232.1,120.4' fill='#1f4e8c'/><path d='M285,152 Q208,148 145,134' fill='none' stroke='#147d7d' stroke-width='2.3'/><polygon points='205.9,144.8 215.9,142.1 212.7,145.7 214.8,150.0' fill='#147d7d'/><path d='M145,134 Q112,104 95,46' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='114.0,93.4 122.1,99.9 117.3,99.5 115.0,103.7' fill='#1f4e8c'/><circle cx='95' cy='46' r='3.3' fill='#1f4e8c'/><circle cx='195' cy='86' r='3.3' fill='#1f4e8c'/><circle cx='285' cy='152' r='3.3' fill='#1f4e8c'/><circle cx='145' cy='134' r='3.3' fill='#1f4e8c'/><text x='77' y='42' font-size='13' font-weight='bold' fill='#1f4e8c'>(1)</text><text x='201' y='82' font-size='13' font-weight='bold' fill='#1f4e8c'>(2)</text><text x='291' y='155' font-size='13' font-weight='bold' fill='#1f4e8c'>(3)</text><text x='123' y='145' font-size='13' font-weight='bold' fill='#1f4e8c'>(4)</text><text x='146' y='58' font-size='13' font-style='italic' fill='#147d7d'>T<tspan dy='3' font-size='10'>1</tspan></text><text x='214' y='166' font-size='13' font-style='italic' fill='#147d7d'>T<tspan dy='3' font-size='10'>2</tspan></text><line x1='224' y1='32' x2='246' y2='32' stroke='#147d7d' stroke-width='2.2'/><text x='252' y='36' font-size='12' fill='#147d7d'>Đẳng nhiệt</text><line x1='224' y1='49' x2='246' y2='49' stroke='#1f4e8c' stroke-width='2.2'/><text x='252' y='53' font-size='12' fill='#1f4e8c'>Đoạn nhiệt</text><text x='88' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>1</tspan></text><text x='138' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>4</tspan></text><text x='188' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>2</tspan></text><text x='278' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>3</tspan></text></svg>",
    options: [
      "$V_2 - V_1 = V_3 - V_4$.",
      "$\\dfrac{V_2}{V_1} = \\dfrac{V_3}{V_4}$ (tương đương $V_1 V_3 = V_2 V_4$).",
      "$\\dfrac{V_2}{V_1} = \\dfrac{V_4}{V_3}$ (tương đương $V_1 V_4 = V_2 V_3$).",
      "$V_1 + V_3 = V_2 + V_4$."
    ],
    answer: 1,
    explanation: {
      core: "Áp dụng phương trình đoạn nhiệt $TV^{\\gamma-1} = \\text{const}$ cho hai nhánh đoạn nhiệt nối cùng hai nhiệt độ $T_1$ và $T_2$: nhánh $(2)\\to(3)$ cho $T_1 V_2^{\\gamma-1} = T_2 V_3^{\\gamma-1}$, nhánh $(4)\\to(1)$ cho $T_1 V_1^{\\gamma-1} = T_2 V_4^{\\gamma-1}$. Chia vế theo vế hai phương trình và rút căn bậc $(\\gamma - 1)$ ta thu được <strong>tỉ số thể tích giãn đẳng nhiệt bằng tỉ số thể tích nén đẳng nhiệt</strong>: $\\dfrac{V_2}{V_1} = \\dfrac{V_3}{V_4}$ (tức $V_1 V_3 = V_2 V_4$).",
      shortcut: "Cách nhớ siêu nhanh qua entropy: hai nhánh đoạn nhiệt có $\\Delta S = 0$, nên $|\\Delta S_{12}| = |\\Delta S_{34}| \\iff nR\\ln\\dfrac{V_2}{V_1} = nR\\ln\\dfrac{V_3}{V_4} \\implies \\dfrac{V_2}{V_1} = \\dfrac{V_3}{V_4}$!",
      trapAnalysis: "Phương án A và D nhầm tỉ số hình học (cấp số nhân) thành hiệu/tổng tuyến tính. Phương án C đảo ngược tỉ số: vì $V_2 > V_1$ và $V_3 > V_4$, vế trái $> 1$ còn vế phải $V_4/V_3 < 1$ nên vô lý ngay lập tức."
    }
  },
  {
    id: "ch5-38",
    chapter: 5,
    topic: "Nguyên lý I & Quy ước dấu",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Halliday–Resnick Ch. 18 / Serway Quick Quiz)",
    difficulty: "medium",
    isTrap: true,
    stem: "Một khối khí lý tưởng biến đổi từ cùng trạng thái đầu $(1)$ đến cùng trạng thái cuối $(2)$ theo ba đường đi thuận nghịch khác nhau $a, b, c$ như biểu diễn trên giản đồ $P\\text{-}V$. So sánh độ biến thiên nội năng $\\Delta U$, độ lớn công sinh ra $|A|$ và nhiệt lượng trao đổi $Q$ dọc theo ba đường đi:",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='52' y1='186' x2='52' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='52.0,18.0 55.4,26.5 52.0,24.1 48.6,26.5' fill='#1a1a1a'/><line x1='52' y1='186' x2='327' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='332.0,186.0 323.5,189.4 325.9,186.0 323.5,182.6' fill='#1a1a1a'/><text x='36' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>P</text><text x='336' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='38' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='52' y1='56' x2='108' y2='56' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='52' y1='144' x2='108' y2='144' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='108' y1='144' x2='108' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='272' y1='144' x2='272' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><polyline points='108,56 272,56 272,144' fill='none' stroke='#1f4e8c' stroke-width='2.3'/><polygon points='194.9,56.0 185.4,60.0 188.1,56.0 185.4,52.0' fill='#1f4e8c'/><polygon points='272.0,104.4 268.0,94.9 272.0,97.6 276.0,94.9' fill='#1f4e8c'/><line x1='108' y1='56' x2='272' y2='144' stroke='#147d7d' stroke-width='2.3'/><polygon points='194.9,102.6 184.7,101.7 188.9,99.4 188.4,94.6' fill='#147d7d'/><polyline points='108,56 108,144 272,144' fill='none' stroke='#c00000' stroke-width='2.3'/><polygon points='108.0,104.4 104.0,94.9 108.0,97.6 112.0,94.9' fill='#c00000'/><polygon points='194.9,144.0 185.4,148.0 188.1,144.0 185.4,140.0' fill='#c00000'/><circle cx='108' cy='56' r='3.6' fill='#1a1a1a'/><circle cx='272' cy='144' r='3.6' fill='#1a1a1a'/><text x='86' y='50' font-size='13' font-weight='bold' fill='#1a1a1a'>(1)</text><text x='279' y='150' font-size='13' font-weight='bold' fill='#1a1a1a'>(2)</text><text x='206' y='46' font-size='14' font-style='italic' font-weight='bold' fill='#1f4e8c'>a</text><text x='204' y='96' font-size='14' font-style='italic' font-weight='bold' fill='#147d7d'>b</text><text x='186' y='162' font-size='14' font-style='italic' font-weight='bold' fill='#c00000'>c</text><text x='28' y='60' font-size='13' font-style='italic' fill='#1a1a1a'>P<tspan dy='3' font-size='10'>1</tspan></text><text x='28' y='148' font-size='13' font-style='italic' fill='#1a1a1a'>P<tspan dy='3' font-size='10'>2</tspan></text><text x='101' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>1</tspan></text><text x='265' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>2</tspan></text></svg>",
    options: [
      "$\\Delta U_a > \\Delta U_b > \\Delta U_c$ và $|A_a| > |A_b| > |A_c|$.",
      "$\\Delta U_a = \\Delta U_b = \\Delta U_c$ và $|A_a| = |A_b| = |A_c|$.",
      "$\\Delta U_a = \\Delta U_b = \\Delta U_c$, nhưng $|A_a| > |A_b| > |A_c|$ và $Q_a > Q_b > Q_c$.",
      "$\\Delta U_a = \\Delta U_b = \\Delta U_c$, nhưng $|A_a| < |A_b| < |A_c|$ và $Q_a < Q_b < Q_c$."
    ],
    answer: 2,
    explanation: {
      core: "Vì nội năng $U$ là <strong>hàm trạng thái</strong> và cả ba đường đều có chung điểm đầu $(1)$ và điểm cuối $(2)$ nên $\\Delta U_a = \\Delta U_b = \\Delta U_c$. Ngược lại, công sinh ra $|A| = \\int_{V_1}^{V_2} P\\,dV$ bằng <strong>diện tích hình phẳng giới hạn bởi đường cong và trục $OV$</strong>: đường $a$ nằm cao nhất nên $|A_a| > |A_b| > |A_c|$ (theo quy ước PH1003, $A_a < A_b < A_c < 0$). Từ Nguyên lý I $Q = \\Delta U - A = \\Delta U + |A|$, suy ra $Q_a > Q_b > Q_c$.",
      shortcut: "Chung đầu $(1)$ – chung cuối $(2)$ $\\Rightarrow \\Delta U$ (và $\\Delta S$) <strong>BẰNG NHAU</strong>; đường nằm <strong>càng cao</strong> trên $P\\text{-}V$ khi giãn nở $\\Rightarrow$ diện tích $|A|$ <strong>càng lớn</strong> và nhận nhiệt $Q$ <strong>càng lớn</strong>!",
      trapAnalysis: "Phương án A nhầm $\\Delta U$ phụ thuộc đường đi. Phương án B nhầm công $A$ là hàm trạng thái. Phương án D so sánh ngược diện tích dưới các đường cong trên giản đồ $P\\text{-}V$."
    }
  },
  {
    id: "ch5-39",
    chapter: 5,
    topic: "Chu trình & Đồ thị nhiệt động",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Halliday–Resnick / Bài toán cực trị T trên P-V)",
    difficulty: "boss",
    isTrap: true,
    stem: "Một khối khí lý tưởng biến đổi từ trạng thái $A$ sang trạng thái $B$ dọc theo đoạn thẳng dốc xuống trên giản đồ $P\\text{-}V$ có đường kéo dài cắt trục tung tại $P_0$ và trục hoành tại $V_0$: $P = P_0\\left(1 - \\dfrac{V}{V_0}\\right)$ (hình vẽ). Nhiệt độ của khối khí đạt giá trị cực đại $T_{\\max}$ tại vị trí nào trên đoạn thẳng?",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='54' y1='186' x2='54' y2='23' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='54.0,18.0 57.4,26.5 54.0,24.1 50.6,26.5' fill='#1a1a1a'/><line x1='54' y1='186' x2='327' y2='186' stroke='#1a1a1a' stroke-width='1.5'/><polygon points='332.0,186.0 323.5,189.4 325.9,186.0 323.5,182.6' fill='#1a1a1a'/><text x='38' y='25' font-size='15' font-style='italic' fill='#1a1a1a'>P</text><text x='336' y='191' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='40' y='199' font-size='13' font-style='italic' fill='#1a1a1a'>O</text><line x1='54' y1='46' x2='94' y2='69.3' stroke='#666666' stroke-width='1.2' stroke-dasharray='4,3'/><line x1='254' y1='162.7' x2='294' y2='186' stroke='#666666' stroke-width='1.2' stroke-dasharray='4,3'/><path d='M 108.0,30.4 L 114.0,46.0 L 120.0,58.7 L 126.0,69.3 L 132.0,78.3 L 138.0,86.0 L 144.0,92.7 L 150.0,98.5 L 156.0,103.6 L 162.0,108.2 L 168.0,112.3 L 174.0,116.0 L 180.0,119.3 L 186.0,122.4 L 192.0,125.1 L 198.0,127.7 L 204.0,130.0 L 210.0,132.2 L 216.0,134.1 L 222.0,136.0 L 228.0,137.7 L 234.0,139.3 L 240.0,140.8 L 246.0,142.2 L 252.0,143.6 L 258.0,144.8 L 264.0,146.0 L 270.0,147.1 L 276.0,148.2 L 282.0,149.2 L 288.0,150.1 L 294.0,151.0 L 300.0,151.9 L 306.0,152.7' fill='none' stroke='#147d7d' stroke-width='1.7' stroke-dasharray='5,3'/><line x1='54' y1='116' x2='174' y2='116' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='174' y1='116' x2='174' y2='186' stroke='#666666' stroke-width='1' stroke-dasharray='3,3'/><line x1='94' y1='69.3' x2='254' y2='162.7' stroke='#1f4e8c' stroke-width='2.4'/><polygon points='138.8,95.5 128.6,94.1 132.9,92.0 132.6,87.2' fill='#1f4e8c'/><polygon points='218.8,142.2 208.6,140.8 212.9,138.7 212.6,133.9' fill='#1f4e8c'/><circle cx='94' cy='69.3' r='3.3' fill='#1f4e8c'/><circle cx='254' cy='162.7' r='3.3' fill='#1f4e8c'/><circle cx='174' cy='116' r='4.2' fill='#c00000'/><text x='80' y='83' font-size='14' font-weight='bold' fill='#1f4e8c'>A</text><text x='244' y='178' font-size='14' font-weight='bold' fill='#1f4e8c'>B</text><text x='182' y='108' font-size='14' font-weight='bold' fill='#c00000'>M</text><text x='240' y='134' font-size='12' font-style='italic' fill='#147d7d'>Đẳng nhiệt T<tspan dy='3' font-size='9'>max</tspan></text><text x='29' y='50' font-size='13' font-style='italic' fill='#1a1a1a'>P<tspan dy='3' font-size='10'>0</tspan></text><text x='16' y='120' font-size='12' font-style='italic' fill='#c00000'>P<tspan dy='3' font-size='9'>0</tspan><tspan dy='-3'>/2</tspan></text><text x='161' y='202' font-size='12' font-style='italic' fill='#c00000'>V<tspan dy='3' font-size='9'>0</tspan><tspan dy='-3'>/2</tspan></text><text x='288' y='202' font-size='13' font-style='italic' fill='#1a1a1a'>V<tspan dy='3' font-size='10'>0</tspan></text></svg>",
    options: [
      "Tại điểm đầu $A$ vì tại đó áp suất $P$ của khối khí đạt giá trị lớn nhất.",
      "Tại điểm cuối $B$ vì tại đó thể tích $V$ của khối khí đạt giá trị lớn nhất.",
      "Tại đúng trung điểm $M\\left(\\dfrac{V_0}{2},\\ \\dfrac{P_0}{2}\\right)$ nơi đoạn thẳng tiếp xúc với đường hypebol đẳng nhiệt cao nhất.",
      "Nhiệt độ không đổi dọc theo toàn bộ đoạn thẳng $AB$ vì áp suất giảm tuyến tính khi thể tích tăng."
    ],
    answer: 2,
    explanation: {
      core: "Từ phương trình trạng thái $T = \\dfrac{PV}{nR} = \\dfrac{P_0}{nR}\\left(V - \\dfrac{V^2}{V_0}\\right)$, đây là một hàm parabol úp ngược theo $V$. Lấy đạo hàm $\\dfrac{dT}{dV} = 0 \\implies 1 - \\dfrac{2V}{V_0} = 0 \\implies V = \\dfrac{V_0}{2}$ và $P = \\dfrac{P_0}{2}$. Về mặt hình học, trên đồ thị $P\\text{-}V$, $T_{\\max}$ đạt tại điểm $M$ mà đoạn thẳng <strong>tiếp xúc với đường hypebol đẳng nhiệt xa gốc nhất</strong> — tức đúng trung điểm $M\\left(\\dfrac{V_0}{2},\\dfrac{P_0}{2}\\right)$.",
      shortcut: "Đoạn thẳng cắt hai trục tại $P_0, V_0$: theo BĐT Cauchy $PV \\le \\dfrac{P_0 V_0}{4}$, dấu bằng đạt ngay tại <strong>trung điểm $M(V_0/2,\\ P_0/2)$</strong> — $T$ tăng từ $A\\to M$ rồi giảm từ $M\\to B$!",
      trapAnalysis: "Phương án A và B đều sai vì nhiệt độ tỉ lệ với <strong>tích $PV$</strong>, không tỉ lệ riêng rẽ với $P$ hay $V$. Phương án D là bẫy phổ biến: đường đẳng nhiệt trên $P\\text{-}V$ là <strong>hypebol cong</strong> ($PV = \\text{const}$), KHÔNG phải đường thẳng dốc xuống."
    }
  },
  {
    id: "ch5-40",
    chapter: 5,
    topic: "Nguyên lý II & Máy nhiệt",
    lo: "LO1",
    qType: "graph_dir",
    sourceType: "deep_research",
    sourceLabel: "Deep Research PH1003 (Chuẩn hóa ký hiệu nguồn Q₁, Q₂ & dấu PH1003)",
    difficulty: "basic",
    isTrap: true,
    stem: "Quan sát sơ đồ dòng năng lượng giữa nguồn nóng $T_1$ và nguồn lạnh $T_2$ ($T_1 > T_2$) ở Hình I (Động cơ nhiệt) và Hình II (Máy lạnh / Bơm nhiệt). Theo quy ước dấu PH1003 ($\\Delta U = Q + A$, nhận dương – tỏa/sinh âm; chỉ số $1$ gắn với nguồn nóng $T_1$, chỉ số $2$ gắn với nguồn lạnh $T_2$), bộ quan hệ nào sau đây <strong>đúng</strong> cho cả hai sơ đồ?",
    svg: "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='font-family:Times New Roman,serif;max-width:100%;height:auto'><rect x='1' y='1' width='358' height='218' rx='8' fill='#ffffff' stroke='#dde3ec' stroke-width='1'/><line x1='180' y1='14' x2='180' y2='206' stroke='#dde3ec' stroke-width='1.2' stroke-dasharray='4,3'/><rect x='26' y='20' width='104' height='28' rx='5' fill='#fdf2f2' stroke='#c00000' stroke-width='1.4'/><text x='78' y='39' text-anchor='middle' font-size='12' font-weight='bold' fill='#c00000'>Nguồn nóng T<tspan dy='2' font-size='9'>1</tspan></text><circle cx='78' cy='104' r='22' fill='#eef4fb' stroke='#1f4e8c' stroke-width='1.8'/><text x='78' y='108' text-anchor='middle' font-size='12' font-weight='bold' fill='#1f4e8c'>ĐCN</text><rect x='26' y='158' width='104' height='28' rx='5' fill='#eef8f8' stroke='#147d7d' stroke-width='1.4'/><text x='78' y='177' text-anchor='middle' font-size='12' font-weight='bold' fill='#147d7d'>Nguồn lạnh T<tspan dy='2' font-size='9'>2</tspan></text><line x1='78' y1='48' x2='78' y2='76' stroke='#c00000' stroke-width='2.2'/><polygon points='78.0,82.0 74.4,73.5 78.0,75.9 81.6,73.5' fill='#c00000'/><text x='55' y='69' font-size='13' font-style='italic' font-weight='bold' fill='#c00000'>Q<tspan dy='3' font-size='10'>1</tspan></text><line x1='78' y1='126' x2='78' y2='152' stroke='#147d7d' stroke-width='2.2'/><polygon points='78.0,158.0 74.4,149.5 78.0,151.9 81.6,149.5' fill='#147d7d'/><text x='55' y='146' font-size='13' font-style='italic' font-weight='bold' fill='#147d7d'>Q<tspan dy='3' font-size='10'>2</tspan></text><line x1='100' y1='104' x2='148' y2='104' stroke='#1f4e8c' stroke-width='2.2'/><polygon points='154.0,104.0 145.5,107.6 147.9,104.0 145.5,100.4' fill='#1f4e8c'/><text x='128' y='95' font-size='13' font-style='italic' font-weight='bold' fill='#1f4e8c'>A</text><text x='90' y='206' text-anchor='middle' font-size='12' font-weight='bold' fill='#1a1a1a'>Hình I: Động cơ nhiệt</text><rect x='204' y='20' width='104' height='28' rx='5' fill='#fdf2f2' stroke='#c00000' stroke-width='1.4'/><text x='256' y='39' text-anchor='middle' font-size='12' font-weight='bold' fill='#c00000'>Nguồn nóng T<tspan dy='2' font-size='9'>1</tspan></text><circle cx='256' cy='104' r='22' fill='#eef4fb' stroke='#1f4e8c' stroke-width='1.8'/><text x='256' y='108' text-anchor='middle' font-size='11' font-weight='bold' fill='#1f4e8c'>ML / BN</text><rect x='204' y='158' width='104' height='28' rx='5' fill='#eef8f8' stroke='#147d7d' stroke-width='1.4'/><text x='256' y='177' text-anchor='middle' font-size='12' font-weight='bold' fill='#147d7d'>Nguồn lạnh T<tspan dy='2' font-size='9'>2</tspan></text><line x1='256' y1='82' x2='256' y2='54' stroke='#c00000' stroke-width='2.2'/><polygon points='256.0,48.0 259.6,56.5 256.0,54.1 252.4,56.5' fill='#c00000'/><text x='233' y='69' font-size='13' font-style='italic' font-weight='bold' fill='#c00000'>Q<tspan dy='3' font-size='10'>1</tspan></text><line x1='256' y1='158' x2='256' y2='132' stroke='#147d7d' stroke-width='2.2'/><polygon points='256.0,126.0 259.6,134.5 256.0,132.1 252.4,134.5' fill='#147d7d'/><text x='233' y='146' font-size='13' font-style='italic' font-weight='bold' fill='#147d7d'>Q<tspan dy='3' font-size='10'>2</tspan></text><line x1='334' y1='104' x2='284' y2='104' stroke='#1f4e8c' stroke-width='2.2'/><polygon points='278.0,104.0 286.5,100.4 284.1,104.0 286.5,107.6' fill='#1f4e8c'/><text x='308' y='95' font-size='13' font-style='italic' font-weight='bold' fill='#1f4e8c'>A</text><text x='270' y='206' text-anchor='middle' font-size='12' font-weight='bold' fill='#1a1a1a'>Hình II: Máy lạnh / Bơm nhiệt</text></svg>",
    options: [
      "Hình I: $Q_1 > 0,\\ Q_2 < 0,\\ A < 0,\\ |Q_1| = |Q_2| + |A|$; Hình II: $Q_2 > 0,\\ Q_1 < 0,\\ A > 0,\\ |Q_1| = Q_2 + A$.",
      "Hình I: $Q_1 > 0,\\ Q_2 < 0,\\ A > 0,\\ |Q_1| = |Q_2| + |A|$; Hình II: $Q_2 > 0,\\ Q_1 < 0,\\ A < 0,\\ |Q_1| = Q_2 + |A|$.",
      "Hình I: $Q_1 < 0,\\ Q_2 > 0,\\ A < 0,\\ |Q_2| = |Q_1| + |A|$; Hình II: $Q_1 > 0,\\ Q_2 < 0,\\ A > 0,\\ Q_1 = |Q_2| + A$.",
      "Ở cả hai sơ đồ, nhiệt lượng trao đổi với nguồn lạnh luôn có độ lớn lớn hơn nguồn nóng ($|Q_2| > |Q_1|$)."
    ],
    answer: 0,
    explanation: {
      core: "Nhìn chiều mũi tên đi <strong>vào</strong> vòng tròn là hệ nhận ($+$), đi <strong>ra</strong> khỏi vòng tròn là hệ tỏa/sinh ($-$): ở <strong>Hình I (ĐCN)</strong>, hệ nhận nhiệt từ nguồn nóng ($Q_1 > 0$), sinh công ra ngoài ($A < 0$) và thải nhiệt ra nguồn lạnh ($Q_2 < 0$), bảo toàn năng lượng cho $|Q_1| = |Q_2| + |A|$. Ở <strong>Hình II (ML/BN)</strong>, hệ lấy nhiệt từ nguồn lạnh ($Q_2 > 0$) và nhận công từ ngoài ($A > 0$), xả tổng nhiệt ra nguồn nóng ($Q_1 < 0$), nên $|Q_1| = Q_2 + A$.",
      shortcut: "Quy tắc bất di bất dịch: <strong>Mũi tên đi VÀO máy = dương ($+$), đi RA khỏi máy = âm ($-$)</strong>; và dù là ĐCN hay Máy lạnh/Bơm nhiệt, <strong>$|Q_1|$ (phía nguồn nóng $T_1$) LUÔN LỚN HƠN $|Q_2|$ (phía nguồn lạnh $T_2$)</strong>!",
      trapAnalysis: "Phương án B đảo ngược dấu công $A$ giữa hai máy (dính bẫy quy ước sách Mỹ). Phương án C đảo ngược hoàn toàn vai trò nhận/tỏa nhiệt của hai nguồn $Q_1, Q_2$ (lỗi rất hay chép nhầm trong vở ghi!). Phương án D sai hoàn toàn vì ở cả hai thiết bị đều có $|Q_1| = |Q_2| + |A| > |Q_2|$."
    }
  }
);
