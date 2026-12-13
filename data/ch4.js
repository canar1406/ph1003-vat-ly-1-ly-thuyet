// Chương 4: Chất khí & Thuyết động học phân tử (25 câu)
// 100% Lý thuyết (L.O.1 & Định tính) — Chuẩn PH1003 HCMUT (file:// friendly)
window.VL1_BANK = window.VL1_BANK || [];
window.VL1_BANK.push(
{
    "id": "ch4-01",
    "chapter": 4,
    "topic": "Mô hình khí lý tưởng & Định luật thực nghiệm",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 1001 (Câu 1)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Các công thức đẳng nhiệt, đẳng áp, đẳng tích cho khí lý tưởng là kết quả của thuyết động học phân tử.",
      "Đoạn nhiệt là quá trình dùng làm nguyên lý cho hoạt động của máy lạnh dân dụng.",
      "Khí lý tưởng giãn nở luôn sinh công.",
      "Phân tử khí lý tưởng được coi là không có thể tích."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Các định luật Boyle–Mariotte (đẳng nhiệt), Charles (đẳng tích) và Gay–Lussac (đẳng áp) ban đầu được <strong>tìm ra bằng thực nghiệm trên khí thực</strong> (ở áp suất thấp, nhiệt độ không quá thấp), trước khi thuyết động học phân tử ra đời để giải thích cơ sở vi mô của chúng.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Thấy cụm <em>\"các đẳng quá trình tìm ra từ lý thuyết / thuyết ĐHPT\"</em> là khoanh ngay <strong>SAI</strong> — tên Chương 4 chính là \"Các định luật <strong>thực nghiệm</strong> về chất khí\"!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Đoạn nhiệt làm nguyên lý máy lạnh\"</em> đúng vì máy nén và van tiết lưu nén/giãn môi chất rất nhanh nên coi gần đúng là đoạn nhiệt; (2) <em>\"Khí lý tưởng giãn nở luôn sinh công\"</em> đúng vì khi $dV > 0$, khí đẩy ngoại vật thực hiện công ($A < 0$); (3) <em>\"Phân tử khí lý tưởng không có thể tích\"</em> đúng theo giả thiết coi phân tử là chất điểm (nhưng vẫn có khối lượng $m_0 > 0$)."
    }
  },
  {
    "id": "ch4-02",
    "chapter": 4,
    "topic": "Vận tốc căn quân phương & Các đẳng quá trình",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 1001 (Câu 2)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Khối khí lý tưởng khi giãn nở đoạn nhiệt sẽ luôn giảm nhiệt độ.",
      "Vận tốc căn quân phương của các phân tử khí lý tưởng đơn nguyên tử ở nhiệt độ $300\\ \\mathrm{K}$ bé hơn vận tốc âm thanh trong không khí ($343\\ \\mathrm{m/s}$).",
      "Vận tốc căn quân phương có giá trị phụ thuộc áp suất, thể tích và nhiệt độ khối khí.",
      "Quá trình bơm gas vào bình gas có thể xem là quá trình đẳng tích."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Trong quá trình giãn nở đoạn nhiệt ($Q = 0$), khí thực hiện công ($A < 0$) nên theo Nguyên lý I $\\Delta U = A < 0 \\implies \\Delta T < 0$: nhiệt độ của khối khí lý tưởng <strong>luôn giảm</strong> (cũng suy trực tiếp từ $TV^{\\gamma-1} = \\text{const}$ với $\\gamma > 1$).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Giãn đoạn nhiệt $\\Rightarrow$ sinh công bằng chính nội năng $\\Rightarrow$ lạnh đi ($T\\downarrow$); nén đoạn nhiệt $\\Rightarrow$ nóng lên ($T\\uparrow$).",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$v_{\\text{rms}}$ khí đơn nguyên tử ở $300\\ \\mathrm{K}$ bé hơn $343\\ \\mathrm{m/s}$\"</em> sai vì $\\mathrm{He}$ đạt $\\approx 1368\\ \\mathrm{m/s}$ và ngay cả $\\mathrm{Ar}$ ($40\\ \\mathrm{g/mol}$) cũng đạt $\\approx 432\\ \\mathrm{m/s} > 343\\ \\mathrm{m/s}$; (2) <em>\"$v_{\\text{rms}}$ phụ thuộc $p, V, T$\"</em> sai vì $v_{\\text{rms}} = \\sqrt{3RT/M}$ chỉ phụ thuộc $T$ và khối lượng mol $M$; (3) <em>\"Bơm gas vào bình là đẳng tích\"</em> sai vì bơm thêm khí làm tăng số mol $n$ (hệ hở), không phải đẳng tích của một lượng khí xác định."
    }
  },
  {
    "id": "ch4-03",
    "chapter": 4,
    "topic": "Động năng trung bình & Nội năng khí lý tưởng",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 2001 (Câu 1)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Động năng trung bình của phân tử khí phụ thuộc nhiệt độ, áp suất và thể tích khối khí.",
      "Ở cục nóng của máy lạnh dân dụng xảy ra quá trình nén đoạn nhiệt.",
      "Phân tử khí lý tưởng không tương tác với nhau ngoại trừ khi va chạm.",
      "Nội năng khí lý tưởng là hàm trạng thái."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo thuyết động học phân tử, động năng tịnh tiến trung bình $\\bar{E}_t = \\dfrac{3}{2}k_B T$ và tổng động năng trung bình $\\bar{E} = \\dfrac{i}{2}k_B T$ của một phân tử khí lý tưởng <strong>chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$</strong> (và bậc tự do $i$), hoàn toàn không phụ thuộc riêng lẻ vào áp suất $p$ hay thể tích $V$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nhiệt độ tuyệt đối $T$ là thước đo duy nhất của động năng tịnh tiến trung bình phân tử: $\\bar{E}_t = \\frac{3}{2}k_B T$.",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Cục nóng máy lạnh nén đoạn nhiệt\"</em> đúng vì máy nén ép môi chất lạnh rất nhanh; (2) <em>\"Không tương tác ngoại trừ khi va chạm\"</em> là phát biểu chuẩn mực của giả thiết khí lý tưởng; (3) <em>\"Nội năng là hàm trạng thái\"</em> đúng vì $U = \\frac{i}{2}nRT$ chỉ phụ thuộc trạng thái đầu – cuối."
    }
  },
  {
    "id": "ch4-04",
    "chapter": 4,
    "topic": "Thuyết động học phân tử & Bản chất áp suất",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 2001 (Câu 2)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Nhiệt lượng trao đổi của khối khí lý tưởng là hàm quá trình.",
      "Các phân tử khí lý tưởng ở nhiệt độ phòng ($27^\\circ\\mathrm{C}$) không thể có vận tốc lớn hơn vận tốc âm thanh trong không khí.",
      "Các phân tử khí lý tưởng có thể coi là đủ nhỏ để không có động lượng.",
      "Máy lạnh trong thực tế luôn cần một khối khí lý tưởng để thực hiện chu trình."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Nhiệt lượng $Q$ và công $A$ là các <strong>hàm quá trình</strong> (giá trị phụ thuộc vào đường biến đổi nối trạng thái đầu và cuối), khác với các hàm trạng thái ($U, S, p, V, T$).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Hàm trạng thái là $U, S, p, V, T$; còn $Q$ và $A$ luôn là <strong>hàm quá trình</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Ở $27^\\circ\\mathrm{C}$ không thể nhanh hơn âm thanh\"</em> sai vì ngay cả $v_{\\text{rms}}$ của không khí đã cỡ $508\\ \\mathrm{m/s} > 343\\ \\mathrm{m/s}$; (2) <em>\"Đủ nhỏ để không có động lượng\"</em> là bẫy chết người — khí lý tưởng bỏ qua <em>thể tích riêng</em> nhưng <strong>vẫn có khối lượng $m_0 > 0$ và động lượng $m_0\\vec{v}$</strong> để va chạm tạo áp suất; (3) <em>\"Máy lạnh thực tế luôn cần khí lý tưởng\"</em> sai vì thực tế dùng môi chất lạnh có chuyển pha lỏng–hơi."
    }
  },
  {
    "id": "ch4-05",
    "chapter": 4,
    "topic": "Đẳng quá trình & Sự biến thiên nhiệt độ",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K22 – Mã 3001 (Câu 2)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Các quá trình nào sau đây chắc chắn làm <strong>tăng nhiệt độ</strong> của một khối khí lý tưởng xác định?",
    "svg": null,
    "options": [
      "Tăng áp đẳng tích.",
      "Giãn đẳng nhiệt và nén đoạn nhiệt.",
      "Giãn đoạn nhiệt và nén đẳng áp.",
      "Giãn đẳng nhiệt và giãn đẳng áp."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo định luật Charles (đẳng tích, $V = \\text{const}$), ta có $\\dfrac{p}{T} = \\text{const}$, nên khi tăng áp suất $p$ thì nhiệt độ tuyệt đối $T$ <strong>tăng tỉ lệ thuận</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Quét chữ <em>\"đẳng nhiệt\"</em> ($T = \\text{const}$) để loại ngay hai phương án chứa nó; còn lại <em>giãn đoạn nhiệt</em> &amp; <em>nén đẳng áp</em> đều làm hạ nhiệt độ!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> Hai phương án chứa <em>\"giãn đẳng nhiệt\"</em> đều sai vì quá trình đẳng nhiệt giữ nguyên $T = \\text{const}$ (dù nén đoạn nhiệt hay giãn đẳng áp đi kèm có làm tăng $T$). Phương án <em>\"giãn đoạn nhiệt và nén đẳng áp\"</em> sai hoàn toàn vì cả hai đều làm <strong>giảm nhiệt độ</strong> ($TV^{\\gamma-1}=\\text{const}$ khi $V\\uparrow \\Rightarrow T\\downarrow$, và $V/T=\\text{const}$ khi $V\\downarrow \\Rightarrow T\\downarrow$)."
    }
  },
  {
    "id": "ch4-06",
    "chapter": 4,
    "topic": "Thuyết động học phân tử & Vectơ vận tốc trung bình",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 1132 (Câu 25)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Các phân tử khí lý tưởng được coi là không có kích thước và hoàn toàn không tương tác với nhau.",
      "Vectơ vận tốc trung bình của các phân tử khí có độ lớn tới hàng trăm $\\mathrm{m/s}$ ở nhiệt độ phòng.",
      "Động năng trung bình của phân tử khí chỉ phụ thuộc nhiệt độ.",
      "Vận tốc căn quân phương không phụ thuộc nhiệt độ khối khí."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Theo định lý phân bố đều năng lượng theo bậc tự do, động năng tịnh tiến trung bình $\\bar{E}_t = \\dfrac{3}{2}k_B T$ và tổng động năng trung bình $\\bar{E} = \\dfrac{i}{2}k_B T$ của một loại phân tử khí lý tưởng <strong>chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Gặp <em>\"hoàn toàn không tương tác\"</em> (thiếu <em>\"trừ lúc va chạm\"</em>) $\\Rightarrow$ SAI; gặp <em>\"<strong>vectơ</strong> vận tốc trung bình\"</em> $\\Rightarrow \\langle\\vec{v}\\rangle = \\vec{0} \\Rightarrow$ SAI!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Hoàn toàn không tương tác\"</em> là bẫy ngôn từ kinh điển PH1003 vì phân tử khí lý tưởng <strong>có tương tác khi va chạm đàn hồi</strong>; (2) <em>\"Vectơ vận tốc trung bình cỡ hàng trăm $\\mathrm{m/s}$\"</em> cực hiểm: do chuyển động hỗn loạn đẳng hướng nên trung bình <em>vectơ</em> $\\langle\\vec{v}\\rangle = \\vec{0}$, chỉ có tốc độ $v_{\\text{rms}}$ mới cỡ vài trăm $\\mathrm{m/s}$; (3) <em>\"$v_{\\text{rms}}$ không phụ thuộc $T$\"</em> sai vì $v_{\\text{rms}} = \\sqrt{3RT/M} \\propto \\sqrt{T}$."
    }
  },
  {
    "id": "ch4-07",
    "chapter": 4,
    "topic": "Định luật Boyle–Mariotte & Áp suất thủy tĩnh",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 1132 (Câu 33)",
    "difficulty": "basic",
    "isTrap": false,
    "stem": "Một hồ nước sâu có nhiệt độ ổn định, một con cá nhả ra một bong bóng khí từ đáy hồ. Trong quá trình bong bóng nổi lên mặt thoáng, kết luận nào sau đây <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "Bong bóng nóng dần lên trong quá trình nổi lên ứng với quá trình giãn nở đẳng áp của khí bên trong.",
      "Bong bóng nở ra trong quá trình nổi lên do áp suất từ bên ngoài tác dụng lên bong bóng giảm đi.",
      "Bong bóng sẽ bị co lại và vỡ vụn trong quá trình nổi lên.",
      "Bong bóng nổi lên nhanh dần do khối lượng khí trong bong bóng giảm dần khi nổi lên."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Vì nhiệt độ nước hồ ổn định, khí trong bong bóng biến đổi theo quá trình <strong>đẳng nhiệt</strong> ($pV = \\text{const}$). Khi nổi lên mặt thoáng, độ sâu $h$ giảm nên áp suất thủy tĩnh $p = p_0 + \\rho g h$ giảm $\\implies$ thể tích $V$ tăng lên (bong bóng nở to dần).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Nhiệt độ ổn định $\\Rightarrow$ Boyle–Mariotte ($pV = \\text{const}$): nổi lên $h\\downarrow \\Rightarrow p\\downarrow \\Rightarrow V\\uparrow$.",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Nóng dần lên, giãn đẳng áp\"</em> sai vì đề cho nhiệt độ ổn định và áp suất nước giảm liên tục; (2) <em>\"Co lại và vỡ vụn\"</em> ngược chiều biến đổi vật lý; (3) <em>\"Khối lượng khí giảm dần\"</em> sai vì lượng khí trong bong bóng kín không đổi — bong bóng nổi nhanh dần là do thể tích tăng làm lực đẩy Archimedes tăng."
    }
  },
  {
    "id": "ch4-08",
    "chapter": 4,
    "topic": "Nhận diện đẳng quá trình (Hệ kín vs Hệ hở)",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 2485 (Câu 26)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Hiện tượng đẳng áp có thể xem là xuất hiện ở khối khí trong trường hợp nào sau đây (cho dù đối tượng không phải khí lý tưởng)?<br/>(1) Khí trong nồi áp suất có van điều tiết, sẽ xì khí ra ngoài để đảm bảo áp suất trong nồi là không đổi.<br/>(2) Gia nhiệt chậm lên khí trong một xi-lanh kín để khí giãn nở và đẩy pit-tông di chuyển lên từ từ (bỏ qua ma sát).",
    "svg": null,
    "options": [
      "(1) sai, (2) đúng.",
      "(1) đúng, (2) sai.",
      "(1) và (2) đều sai.",
      "(1) và (2) đều đúng."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Một đẳng quá trình nhiệt động lực học chỉ áp dụng cho <strong>một lượng khí xác định (hệ kín, số mol $n = \\text{const}$)</strong>. Ở (1), van xì khí ra ngoài làm số mol khí giảm (hệ hở) nên <strong>không phải</strong> quá trình đẳng áp. Ở (2), xi-lanh kín giữ nguyên số mol khí và pit-tông di chuyển chậm không ma sát giữ cân bằng áp suất $p = p_0 + mg/S = \\text{const}$ — đây là quá trình đẳng áp chuẩn.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Hễ thấy <em>\"van xì khí\"</em>, <em>\"bơm thêm khí\"</em>, <em>\"bình thủng / mở nắp\"</em> $\\Rightarrow$ số mol $n$ đổi (hệ hở) $\\Rightarrow$ <strong>KHÔNG phải đẳng quá trình</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> Các phương án khẳng định (1) đúng mắc bẫy câu chữ <em>\"đảm bảo áp suất trong nồi không đổi\"</em> mà quên điều kiện tiên quyết $n = \\text{const}$ của hệ kín; phương án <em>\"(1) và (2) đều sai\"</em> bỏ sót trường hợp (2) là ví dụ kinh điển nhất của quá trình giãn nở đẳng áp."
    }
  },
  {
    "id": "ch4-09",
    "chapter": 4,
    "topic": "Thống kê phân tử & Động năng phân tử",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 2485 (Câu 29)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Xét một khối khí lý tưởng đang ở trạng thái cân bằng nhiệt trong một bình kín. Chọn phát biểu <strong>sai</strong>:",
    "svg": null,
    "options": [
      "Động năng của các phân tử khí trong bình là bằng nhau.",
      "Độ lớn vận tốc của các phân tử khí trong bình là khác nhau.",
      "Vận tốc của các phân tử khí trong bình là khác nhau.",
      "Động năng trung bình của các phân tử khí trong bình là bằng nhau."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Do chuyển động hỗn loạn và va chạm liên tục, tại mỗi thời điểm tốc độ $v$ và động năng $E = \\frac{1}{2}m_0 v^2$ của <strong>từng phân tử riêng lẻ khác nhau</strong> (phân bố liên tục theo quy luật Maxwell). Chỉ có giá trị <strong>động năng trung bình</strong> theo thống kê mới bằng nhau tại cùng nhiệt độ $T$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Cảnh giác hai chữ <strong>\"trung bình\"</strong>: \"động năng <em>các</em> phân tử bằng nhau\" = SAI; \"động năng <em>trung bình</em> bằng nhau\" = ĐÚNG!",
      "trapAnalysis": "<strong>Phân tích 3 phương án còn lại (đều đúng):</strong> (1) <em>\"Độ lớn vận tốc khác nhau\"</em> đúng theo đường cong phân bố tốc độ Maxwell; (2) <em>\"Vận tốc khác nhau\"</em> đúng vì khác cả độ lớn lẫn hướng chuyển động hỗn loạn; (3) <em>\"Động năng trung bình bằng nhau\"</em> đúng vì toàn bình có cùng nhiệt độ cân bằng $T$."
    }
  },
  {
    "id": "ch4-10",
    "chapter": 4,
    "topic": "Bảo toàn số mol khí khi bơm vào bóng",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 2485 (Câu 31)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Khi bơm không khí vào một quả bóng cao su, kết luận nào sau đây luôn <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "Áp suất cuối cùng trong bóng bằng tổng áp suất của các lượng khí trong ống bơm trước khi bơm.",
      "Nhiệt độ khí bên trong bóng bằng tổng nhiệt độ của các lượng khí bơm vào.",
      "Tổng số mol khí trong bóng bằng tổng số mol khí ban đầu trong bóng cộng với tổng số mol khí đã bơm vào.",
      "Tổng động năng các phân tử khí trong bóng luôn bằng tổng động năng các phân tử khí trước khi bơm vào."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Số mol (hay số phân tử vật chất) là đại lượng cộng tính được bảo toàn tuyệt đối khi dồn các lượng khí vào cùng một bình kín không rò rỉ: $n_{\\text{sau}} = n_0 + \\sum n_{\\text{bơm}}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Số mol $n$ là đại lượng cộng tính; còn $p, T$ là thông số trạng thái cường độ nên không thể cộng dồn đơn giản!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Cộng áp suất\"</em> sai vì thể tích ống bơm khác thể tích bóng (theo $pV = nRT$, khi đẳng nhiệt chỉ cộng được tích $pV$ chứ không cộng $p$); (2) <em>\"Cộng nhiệt độ\"</em> sai hoàn toàn vì nhiệt độ không có tính cộng tính; (3) <em>\"Bảo toàn tổng động năng\"</em> sai vì thao tác bơm nén sinh công và có thể trao đổi nhiệt làm thay đổi nhiệt độ và tổng động năng."
    }
  },
  {
    "id": "ch4-11",
    "chapter": 4,
    "topic": "Vận tốc căn quân phương & Nội năng",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K20 – Mã 3743 (Câu 16)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Vận tốc căn quân phương của các phân tử khí có độ lớn cỡ vài trăm $\\mathrm{m/s}$ ở nhiệt độ phòng.",
      "Vận tốc căn quân phương của phân tử khí là độ lớn của vectơ vận tốc trung bình của các phân tử khí.",
      "Các đáp án còn lại đều không đúng.",
      "Động năng trung bình của một phân tử khí trong khối khí là nội năng của khối khí đó."
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Ở nhiệt độ phòng ($T \\approx 300\\ \\mathrm{K}$), các khí phổ biến như $\\mathrm{O}_2$ ($\\approx 483\\ \\mathrm{m/s}$), $\\mathrm{N}_2$ ($\\approx 517\\ \\mathrm{m/s}$), không khí ($\\approx 508\\ \\mathrm{m/s}$), $\\mathrm{CO}_2$ ($\\approx 412\\ \\mathrm{m/s}$) đều có vận tốc căn quân phương cỡ vài trăm $\\mathrm{m/s}$ (các khí nhẹ như $\\mathrm{H}_2, \\mathrm{He}$ còn vượt $1000\\ \\mathrm{m/s}$).",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Ở nhiệt độ phòng $300\\ \\mathrm{K}$, $v_{\\text{rms}}$ của phân tử khí thông thường luôn cỡ $400\\text{–}550\\ \\mathrm{m/s}$ (lớn hơn tốc độ âm thanh $343\\ \\mathrm{m/s}$!).",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Là độ lớn vectơ vận tốc trung bình\"</em> sai vì $\\langle\\vec{v}\\rangle = \\vec{0}$ do chuyển động đẳng hướng, còn $v_{\\text{rms}} = \\sqrt{\\langle v^2\\rangle} > 0$; (2) <em>\"Động năng trung bình của một phân tử là nội năng\"</em> sai vì nội năng $U = N\\bar{E}$ là <strong>tổng</strong> động năng của toàn bộ $N$ phân tử; (3) Do phát biểu về thang độ lớn $v_{\\text{rms}}$ đúng nên <em>\"Các đáp án còn lại đều không đúng\"</em> bị loại."
    }
  },
  {
    "id": "ch4-12",
    "chapter": 4,
    "topic": "Mô hình khí lý tưởng & Ý nghĩa v_rms",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K19 – Mã 1921 (Câu 9)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Các phân tử khí lý tưởng được coi là hoàn toàn không tương tác với nhau.",
      "Vận tốc căn quân phương là giá trị vận tốc lớn nhất của một phân tử khí lý tưởng có thể đạt được tại một nhiệt độ cho trước.",
      "Vận tốc căn quân phương là giá trị vận tốc nhỏ nhất của một phân tử khí lý tưởng có thể đạt được tại một nhiệt độ cho trước.",
      "Các đáp án còn lại đều không đúng."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Cả ba phát biểu đầu đều chứa sai sót bản chất theo chuẩn PH1003, do đó đáp án chính xác là <strong>\"Các đáp án còn lại đều không đúng\"</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Trong đề PH1003, khi cả 3 câu còn lại đều dính bẫy chữ rõ rệt, hãy tự tin chọn <strong>\"Các đáp án còn lại đều không đúng\"</strong>!",
      "trapAnalysis": "<strong>Bóc tách cả 3 phương án sai:</strong> (1) <em>\"Hoàn toàn không tương tác\"</em> sai vì thiếu ngoại lệ <em>\"ngoại trừ lúc va chạm đàn hồi\"</em>; (2) <em>\"Là vận tốc lớn nhất\"</em> và (3) <em>\"Là vận tốc nhỏ nhất\"</em> đều sai vì theo phân bố Maxwell, tốc độ phân tử biến thiên liên tục trên $(0, +\\infty)$, nên $v_{\\text{rms}} = \\sqrt{\\overline{v^2}}$ chỉ là một giá trị đặc trưng thống kê nằm giữa phân bố."
    }
  },
  {
    "id": "ch4-13",
    "chapter": 4,
    "topic": "Ý nghĩa vật lý của vận tốc căn quân phương",
    "lo": "LO1",
    "qType": "concept_tf",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK K19 – Mã 3574 (Câu 27)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Chọn phát biểu <strong>đúng</strong>:",
    "svg": null,
    "options": [
      "Vận tốc căn quân phương là giá trị liên quan trực tiếp đến động lượng trung bình của một phân tử khí trong bình chứa ở điều kiện cho trước.",
      "Vận tốc căn quân phương là giá trị liên quan trực tiếp đến động năng trung bình của một phân tử khí trong bình chứa ở điều kiện cho trước.",
      "Các đáp án còn lại đều không đúng.",
      "Các phân tử khí lý tưởng được coi là hoàn toàn không tương tác với nhau."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Từ định nghĩa $v_{\\text{rms}} = \\sqrt{\\overline{v^2}}$, động năng tịnh tiến trung bình của một phân tử liên hệ trực tiếp với bình phương vận tốc căn quân phương qua hệ thức $\\bar{E}_t = \\dfrac{1}{2}m_0\\overline{v^2} = \\dfrac{1}{2}m_0 v_{\\text{rms}}^2 = \\dfrac{3}{2}k_B T$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Động năng chứa $v^2 \\implies$ gắn liền với <strong>căn quân phương</strong> ($\\sqrt{\\overline{v^2}}$); còn vectơ động lượng trung bình $\\langle\\vec{p}\\rangle = \\vec{0}$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Liên quan động lượng trung bình\"</em> sai vì chuyển động hỗn loạn đẳng hướng khiến vectơ động lượng trung bình của phân tử trong bình đứng yên luôn bằng $\\vec{0}$; (2) <em>\"Hoàn toàn không tương tác\"</em> sai do thiếu ngoại lệ va chạm đàn hồi; (3) Vì phát biểu liên hệ động năng trung bình đúng nên <em>\"Các đáp án còn lại đều không đúng\"</em> sai."
    }
  },
  {
    "id": "ch4-14",
    "chapter": 4,
    "topic": "Số bậc tự do i (Quy ước PH1003)",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK CTCT – Mã 1711 (Câu 2)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Theo quy ước của học phần Vật lý 1 (PH1003), đối với các phân tử khí lý tưởng gồm lần lượt $1$ nguyên tử (như $\\mathrm{He}$), $2$ nguyên tử (như $\\mathrm{O}_2$), $3$ nguyên tử (như $\\mathrm{CO}_2, \\mathrm{H}_2\\mathrm{O}$) và $4$ nguyên tử (như $\\mathrm{NH}_3$), số bậc tự do $i$ tương ứng là:",
    "svg": null,
    "options": [
      "$3,\\ 3,\\ 3,\\ 3$.",
      "$3,\\ 4,\\ 5,\\ 6$.",
      "$3,\\ 5,\\ 7,\\ 9$.",
      "$3,\\ 5,\\ 6,\\ 6$."
    ],
    "answer": 3,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Trong mô hình phân tử cứng ở nhiệt độ thường (không xét dao động) theo quy ước khóa cứng tại PH1003:<br/>• $1$ nguyên tử: $3$ tịnh tiến $+ 0$ quay $\\Rightarrow i = 3$.<br/>• $2$ nguyên tử: $3$ tịnh tiến $+ 2$ quay $\\Rightarrow i = 5$.<br/>• Từ $3$ nguyên tử trở lên (kể cả phân tử thẳng $\\mathrm{CO}_2$): $3$ tịnh tiến $+ 3$ quay $\\Rightarrow i = 6$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Khóa cứng dãy PH1003: <strong>Đơn = 3, Lưỡng = 5, Đa ($\\ge 3$ nguyên tử, kể cả $\\mathrm{CO}_2$) = 6</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) Dãy $3, 3, 3, 3$ bỏ qua hoàn toàn chuyển động quay của phân tử nhiều nguyên tử; (2) Dãy $3, 4, 5, 6$ sai vì phân tử $2$ nguyên tử quay quanh $2$ trục vuông góc trục liên kết nên $i = 3 + 2 = 5$, không phải $4$; (3) Dãy $3, 5, 7, 9$ sai vì phân tử cứng trong không gian $3\\mathrm{D}$ tối đa chỉ có $3$ bậc tịnh tiến $+ 3$ bậc quay $= 6$."
    }
  },
  {
    "id": "ch4-15",
    "chapter": 4,
    "topic": "Hai bình thông nhau cách nhiệt (Công thức cân bằng)",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "real_exam",
    "sourceLabel": "Đề CK CTCT – Mã 1811 (Câu 13)",
    "difficulty": "medium",
    "isTrap": false,
    "stem": "Một bình chứa cách nhiệt được chia thành hai ngăn bởi một vách ngăn cách nhiệt. Ban đầu mỗi ngăn chứa cùng một loại khí lý tưởng lưỡng nguyên tử với các thông số lần lượt là $(n_1, p_1, T_1)$ và $(n_2, p_2, T_2)$. Rút bỏ vách ngăn để khí hai bên trộn lẫn đến khi đạt cân bằng. Biểu thức nhiệt độ cân bằng cuối cùng $T_c$ của hệ là:",
    "svg": null,
    "options": [
      "$T_c = \\dfrac{n_1 T_1 + n_2 T_2}{2}$",
      "$T_c = \\dfrac{T_1 + T_2}{2}$",
      "$T_c = \\dfrac{n_1 T_1 + n_2 T_2}{n_1 + n_2}$",
      "$T_c = \\dfrac{T_1 + T_2}{n_1 + n_2}$"
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Bình vỏ cứng và cách nhiệt nên $Q = 0$ và $A = 0 \\implies \\Delta U = 0$ (bảo toàn tổng nội năng: $U_1 + U_2 = U_c$). Do hai ngăn chứa cùng loại khí ($i_1 = i_2 = i$): $\\dfrac{i}{2}n_1 R T_1 + \\dfrac{i}{2}n_2 R T_2 = \\dfrac{i}{2}(n_1 + n_2) R T_c \\implies T_c = \\dfrac{n_1 T_1 + n_2 T_2}{n_1 + n_2}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Kiểm tra thứ nguyên &amp; giới hạn $T_1 = T_2 = T$: biểu thức đúng phải trả về đúng $T$ và có đơn vị $\\mathrm{K}$ $\\Rightarrow$ duy nhất $\\dfrac{n_1 T_1 + n_2 T_2}{n_1 + n_2}$!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\frac{n_1 T_1 + n_2 T_2}{2}$ sai thứ nguyên ($\\mathrm{mol\\cdot K}$, nếu $n_1=n_2=5\\ \\mathrm{mol}$ và $T_1=T_2=T$ sẽ ra $5T$ vô lý); (2) $\\frac{T_1 + T_2}{2}$ là trung bình cộng đơn thuần, chỉ đúng trong trường hợp riêng $n_1 = n_2$; (3) $\\frac{T_1 + T_2}{n_1 + n_2}$ sai thứ nguyên nghiêm trọng ($\\mathrm{K/mol}$)."
    }
  },
  {
    "id": "ch4-16",
    "chapter": 4,
    "topic": "Đọc đồ thị đẳng quá trình (p–T)",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 4 (Câu 14 – Hình 4.1)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Hai quá trình biến đổi liên tiếp $1 \\to 2 \\to 3$ của một lượng khí lý tưởng xác định được biểu diễn trên đồ thị $p\\text{-}T$ như hình vẽ (đoạn $1 \\to 2$ có đường kéo dài đi qua gốc $O$, đoạn $2 \\to 3$ song song trục $OT$). Mô tả nào sau đây về hai quá trình đó là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c416-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker><marker id='m-c416-nav' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker><marker id='m-c416-teal' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#147d7d'/></marker></defs><line x1='64' y1='186' x2='64' y2='24' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c416-ax)'/><line x1='64' y1='186' x2='318' y2='186' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c416-ax)'/><text x='46' y='30' font-size='15' font-style='italic' fill='#1a1a1a'>p</text><text x='324' y='192' font-size='15' font-style='italic' fill='#1a1a1a'>T</text><text x='48' y='200' font-size='14' fill='#1a1a1a'>O</text><line x1='64' y1='186' x2='144' y2='138' stroke='#666666' stroke-width='1.4' stroke-dasharray='5,4'/><line x1='64' y1='66' x2='144' y2='66' stroke='#666666' stroke-width='1.3' stroke-dasharray='4,4'/><line x1='144' y1='66' x2='144' y2='186' stroke='#666666' stroke-width='1.2' stroke-dasharray='3,4'/><line x1='144' y1='138' x2='204' y2='102' stroke='#1f4e8c' stroke-width='2.4' marker-end='url(#m-c416-nav)'/><line x1='204' y1='102' x2='264' y2='66' stroke='#1f4e8c' stroke-width='2.4'/><line x1='264' y1='66' x2='200' y2='66' stroke='#147d7d' stroke-width='2.4' marker-end='url(#m-c416-teal)'/><line x1='200' y1='66' x2='144' y2='66' stroke='#147d7d' stroke-width='2.4'/><circle cx='144' cy='138' r='4' fill='#1f4e8c'/><circle cx='264' cy='66' r='4' fill='#c00000'/><circle cx='144' cy='66' r='4' fill='#147d7d'/><text x='154' y='148' font-size='14' font-weight='bold' fill='#1f4e8c'>1</text><text x='273' y='71' font-size='14' font-weight='bold' fill='#c00000'>2</text><text x='137' y='55' font-size='14' font-weight='bold' fill='#147d7d'>3</text></svg>",
    "options": [
      "Nung nóng đẳng tích, sau đó giãn nở đẳng áp.",
      "Nung nóng đẳng tích, sau đó nén đẳng áp.",
      "Nung nóng đẳng áp, sau đó giãn nở đẳng nhiệt.",
      "Nung nóng đẳng áp, sau đó nén đẳng nhiệt."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br/>• Quá trình $1 \\to 2$: trên hệ $p\\text{-}T$, đường thẳng kéo dài đi qua gốc $O$ thỏa mãn $p/T = \\text{const} \\implies$ <strong>đẳng tích</strong> ($V = \\text{const}$). Mũi tên đi lên về phía $T$ tăng $\\implies$ <strong>nung nóng đẳng tích</strong>.<br/>• Quá trình $2 \\to 3$: đoạn nằm ngang song song trục $OT$ nên $p = \\text{const}$ (<strong>đẳng áp</strong>). Mũi tên hướng sang trái ($T$ giảm) $\\implies$ theo $V/T = \\text{const}$, thể tích $V$ giảm $\\implies$ <strong>nén đẳng áp</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Trên đồ thị $p\\text{-}T$: tia qua gốc $O$ = <strong>đẳng tích</strong>; đoạn nằm ngang = <strong>đẳng áp</strong> (sang trái $T\\downarrow \\Rightarrow V\\downarrow$ = nén!).",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"Nung nóng đẳng tích, sau đó giãn nở đẳng áp\"</em> bị ngược chiều mũi tên đoạn $2 \\to 3$ (mũi tên đi sang trái là giảm $T$, giảm $V$ nên là nén chứ không phải giãn); (2) và (3) đều nhầm hệ trục $p\\text{-}T$ sang $V\\text{-}T$ nên nhận diện sai $1 \\to 2$ thành đẳng áp và $2 \\to 3$ thành đẳng nhiệt."
    }
  },
  {
    "id": "ch4-17",
    "chapter": 4,
    "topic": "Đồ thị nội năng – áp suất (U–p)",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 4 (Câu 61 – Hình 4.3)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Cho $U$ là nội năng và $p$ là áp suất của một lượng khí lý tưởng xác định. Quá trình biến đổi từ trạng thái $(1)$ sang trạng thái $(2)$ được biểu diễn trên đồ thị $U\\text{-}p$ như hình vẽ là quá trình nào?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c417-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker><marker id='m-c417-nav' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1f4e8c'/></marker></defs><line x1='64' y1='182' x2='64' y2='28' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c417-ax)'/><line x1='64' y1='182' x2='318' y2='182' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c417-ax)'/><text x='44' y='34' font-size='15' font-style='italic' fill='#1a1a1a'>U</text><text x='324' y='188' font-size='15' font-style='italic' fill='#1a1a1a'>p</text><text x='48' y='196' font-size='14' fill='#1a1a1a'>O</text><line x1='64' y1='86' x2='116' y2='86' stroke='#666666' stroke-width='1.4' stroke-dasharray='4,4'/><line x1='116' y1='86' x2='204' y2='86' stroke='#1f4e8c' stroke-width='2.5' marker-end='url(#m-c417-nav)'/><line x1='204' y1='86' x2='282' y2='86' stroke='#1f4e8c' stroke-width='2.5'/><circle cx='116' cy='86' r='4' fill='#1f4e8c'/><circle cx='282' cy='86' r='4' fill='#1f4e8c'/><text x='38' y='90' font-size='13' font-style='italic' fill='#666666'>U₀</text><text x='108' y='73' font-size='14' font-weight='bold' fill='#1f4e8c'>(1)</text><text x='274' y='73' font-size='14' font-weight='bold' fill='#1f4e8c'>(2)</text></svg>",
    "options": [
      "Đẳng tích.",
      "Đẳng nhiệt.",
      "Đẳng áp.",
      "Đoạn nhiệt."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Nội năng của một lượng khí lý tưởng xác định chỉ phụ thuộc vào nhiệt độ tuyệt đối: $U = \\dfrac{i}{2}nRT$. Đường biểu diễn nằm ngang chứng tỏ $U = U_0 = \\text{const}$ khi áp suất $p$ thay đổi $\\implies T = \\text{const}$, tức quá trình <strong>đẳng nhiệt</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Với một lượng khí lý tưởng xác định: $U = \\text{const} \\Longleftrightarrow T = \\text{const}$ (đẳng nhiệt)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>Đẳng tích</em> có $p \\propto T \\propto U$ nên đồ thị trên $U\\text{-}p$ phải là tia xiên đi qua gốc $O$; (2) <em>Đẳng áp</em> có $p = \\text{const}$ nên đồ thị phải là đường thẳng đứng vuông góc trục $Op$; (3) <em>Đoạn nhiệt</em> khi nén tăng áp suất $p$ thì nhiệt độ và nội năng $U$ tăng mạnh chứ không nằm ngang."
    }
  },
  {
    "id": "ch4-18",
    "chapter": 4,
    "topic": "Phương trình cơ bản thuyết động học phân tử",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 4 (Câu 45)",
    "difficulty": "basic",
    "isTrap": true,
    "stem": "Phương trình nào sau đây được gọi là <strong>phương trình cơ bản của thuyết động học phân tử chất khí</strong>? (Với $n$ là số mol, $n_0$ là mật độ phân tử, $\\bar{E}_t$ là động năng tịnh tiến trung bình của một phân tử, $k_B$ là hằng số Boltzmann, $R$ là hằng số khí lý tưởng.)",
    "svg": null,
    "options": [
      "$p V = n R T$",
      "$\\dfrac{p V}{T} = \\text{const}$",
      "$p = \\dfrac{2}{3} n_0 \\bar{E}_t$",
      "$p = n_0 k_B T$"
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Phương trình cơ bản của thuyết động học phân tử liên hệ trực tiếp đại lượng vĩ mô (áp suất $p$) với hai đại lượng vi mô (mật độ phân tử $n_0 = N/V$ và động năng tịnh tiến trung bình $\\bar{E}_t = \\frac{1}{2}m_0\\overline{v^2}$): $p = \\dfrac{2}{3}n_0\\bar{E}_t = \\dfrac{1}{3}n_0 m_0\\overline{v^2}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Phân biệt đúng tên gọi giáo trình: $p = \\frac{2}{3}n_0\\bar{E}_t$ là <strong>PT cơ bản thuyết ĐHPT</strong>; $pV = nRT$ là PT trạng thái Clapeyron–Mendeleev.",
      "trapAnalysis": "<strong>Bóc tách 3 phương án nhiễu:</strong> (1) $pV = nRT$ là phương trình trạng thái Clapeyron–Mendeleev; (2) $\\frac{pV}{T} = \\text{const}$ là phương trình trạng thái cho một lượng khí xác định; (3) $p = n_0 k_B T$ là bẫy dễ nhầm nhất — đây chỉ là hệ quả vĩ mô–vi mô thu được <em>sau khi</em> thay $\\bar{E}_t = \\frac{3}{2}k_B T$ vào phương trình cơ bản $p = \\frac{2}{3}n_0\\bar{E}_t$."
    }
  },
  {
    "id": "ch4-19",
    "chapter": 4,
    "topic": "Liên hệ nội năng U và tích pV",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 4 (Câu 59)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một khối khí lý tưởng đơn nguyên tử Heli ($\\mathrm{He}$) ở trạng thái cân bằng có áp suất $p$, thể tích $V$ và nội năng $U$. Hệ thức nào sau đây là <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "$p V = \\dfrac{2}{3} U$",
      "$p V = \\dfrac{2}{5} U$",
      "$p V = \\dfrac{1}{4} U$",
      "$p V = \\dfrac{1}{3} U$"
    ],
    "answer": 0,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Nội năng khí lý tưởng là $U = \\dfrac{i}{2}nRT = \\dfrac{i}{2}pV \\implies pV = \\dfrac{2}{i}U$. Vì Heli ($\\mathrm{He}$) là khí <strong>đơn nguyên tử</strong> có $i = 3$, ta thu được $U = \\dfrac{3}{2}pV \\Longleftrightarrow pV = \\dfrac{2}{3}U$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> $pV = \\dfrac{2}{i}U$: Đơn nguyên tử ($i=3$) $\\Rightarrow \\frac{2}{3}U$; Lưỡng nguyên tử ($i=5$) $\\Rightarrow \\frac{2}{5}U$; Đa nguyên tử ($i=6$) $\\Rightarrow \\frac{1}{3}U$.",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $pV = \\frac{2}{5}U$ ứng với khí lưỡng nguyên tử ($i = 5$, như $\\mathrm{H}_2, \\mathrm{O}_2, \\mathrm{N}_2$); (2) $pV = \\frac{1}{3}U$ ứng với khí đa nguyên tử ($i = 6$, như $\\mathrm{CO}_2, \\mathrm{H}_2\\mathrm{O}$); (3) $pV = \\frac{1}{4}U$ ứng với $i = 8$ (không thuộc mô hình phân tử cứng PH1003)."
    }
  },
  {
    "id": "ch4-20",
    "chapter": 4,
    "topic": "Khối lượng riêng chất khí theo trạng thái (p, T)",
    "lo": "LO1",
    "qType": "formula_id",
    "sourceType": "sbt",
    "sourceLabel": "SBT Ch. 4 (Câu 82)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Một chất khí lý tưởng ở nhiệt độ tuyệt đối $T_1$ và áp suất $p_1$ có khối lượng riêng là $\\rho_1$. Biểu thức khối lượng riêng $\\rho_2$ của chất khí đó ở nhiệt độ tuyệt đối $T_2$ và áp suất $p_2$ là:",
    "svg": null,
    "options": [
      "$\\rho_2 = \\dfrac{p_2 T_2}{p_1 T_1}\\rho_1$",
      "$\\rho_2 = \\dfrac{p_2 T_1}{p_1 T_2}\\rho_1$",
      "$\\rho_2 = \\dfrac{p_1 T_2}{p_2 T_1}\\rho_1$",
      "$\\rho_2 = \\dfrac{p_1 T_1}{p_2 T_2}\\rho_1$"
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Từ phương trình Clapeyron–Mendeleev $pV = \\dfrac{m}{M}RT$, suy ra khối lượng riêng $\\rho = \\dfrac{m}{V} = \\dfrac{pM}{RT}$. Với cùng một chất khí ($M = \\text{const}$), ta có $\\rho \\propto \\dfrac{p}{T} \\implies \\dfrac{\\rho_2}{\\rho_1} = \\dfrac{p_2}{p_1}\\cdot\\dfrac{T_1}{T_2} \\implies \\rho_2 = \\dfrac{p_2 T_1}{p_1 T_2}\\rho_1$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Trực giác vật lý: nén tăng áp ($p_2\\uparrow$) thì khí đặc lại ($\\rho_2\\uparrow \\Rightarrow p_2$ trên tử); đun nóng đẳng áp ($T_2\\uparrow$) thì khí nở ra loãng hơn ($\\rho_2\\downarrow \\Rightarrow T_2$ dưới mẫu)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) $\\frac{p_2 T_2}{p_1 T_1}\\rho_1$ đặt $T_2$ lên tử (mâu thuẫn: đun nóng đẳng áp khí phải loãng đi chứ không đặc lại); (2) $\\frac{p_1 T_2}{p_2 T_1}\\rho_1$ và (3) $\\frac{p_1 T_1}{p_2 T_2}\\rho_1$ đều đặt $p_2$ xuống mẫu (mâu thuẫn: tăng áp suất đẳng nhiệt khí phải đặc hơn)."
    }
  },
  {
    "id": "ch4-21",
    "chapter": 4,
    "topic": "So sánh độ dốc đồ thị đẳng tích (p–T)",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Lương Duyên Bình (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Hình vẽ biểu diễn hai đường đẳng tích ứng với hai thể tích $V_1$ và $V_2$ của cùng một lượng khí lý tưởng xác định trên hệ tọa độ $p\\text{-}T$ (đường $V_1$ dốc hơn đường $V_2$). Kết luận nào sau đây là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c421-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='60' y1='186' x2='60' y2='24' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c421-ax)'/><line x1='60' y1='186' x2='324' y2='186' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c421-ax)'/><text x='42' y='30' font-size='15' font-style='italic' fill='#1a1a1a'>p</text><text x='330' y='192' font-size='15' font-style='italic' fill='#1a1a1a'>T</text><text x='44' y='200' font-size='14' fill='#1a1a1a'>O</text><line x1='60' y1='186' x2='100' y2='142' stroke='#666666' stroke-width='1.3' stroke-dasharray='4,4'/><line x1='100' y1='142' x2='196' y2='36.4' stroke='#1f4e8c' stroke-width='2.5'/><text x='204' y='44' font-size='15' font-style='italic' font-weight='bold' fill='#1f4e8c'>V₁</text><line x1='60' y1='186' x2='120' y2='159' stroke='#666666' stroke-width='1.3' stroke-dasharray='4,4'/><line x1='120' y1='159' x2='296' y2='79.8' stroke='#147d7d' stroke-width='2.5'/><text x='304' y='85' font-size='15' font-style='italic' font-weight='bold' fill='#147d7d'>V₂</text><line x1='176' y1='186' x2='176' y2='58.4' stroke='#c00000' stroke-width='1.3' stroke-dasharray='4,4'/><circle cx='176' cy='58.4' r='3.6' fill='#c00000'/><circle cx='176' cy='133.8' r='3.6' fill='#c00000'/><text x='170' y='204' font-size='14' font-style='italic' fill='#c00000'>T₀</text></svg>",
    "options": [
      "$V_1 > V_2$ vì đường $V_1$ nằm phía trên và có hệ số góc lớn hơn.",
      "$V_1 < V_2$ vì hệ số góc $\\tan\\alpha = \\dfrac{nR}{V}$ tỉ lệ nghịch với thể tích $V$.",
      "$V_1 = V_2$ vì cả hai đường đều có đường kéo dài đi qua gốc tọa độ $O$.",
      "Không thể so sánh được $V_1$ và $V_2$ vì chưa biết loại chất khí và số bậc tự do $i$."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Phương trình đường đẳng tích trên hệ $p\\text{-}T$ là $p = \\left(\\dfrac{nR}{V}\\right)T$. Hệ số góc của tia đi qua gốc $O$ là $k = \\dfrac{nR}{V}$, <strong>tỉ lệ nghịch với thể tích $V$</strong>. Đường $V_1$ dốc hơn ($k_1 > k_2$) nên $V_1 < V_2$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Kẻ đường dọc $T = T_0$ cắt hai tia — cùng $T_0$ mà $p(V_1) > p(V_2)$; do $pV = nRT_0 = \\text{const}$ nên áp suất lớn hơn bắt buộc thể tích nhỏ hơn ($V_1 < V_2$)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$V_1 > V_2$ vì nằm trên\"</em> là bẫy trực giác phổ biến nhất — quy tắc nằm trên lớn hơn chỉ đúng cho đường đẳng nhiệt $T$ trên $p\\text{-}V$, hoàn toàn ngược lại trên $p\\text{-}T$ và $V\\text{-}T$; (2) <em>\"$V_1 = V_2$\"</em> sai vì mọi tia đẳng tích đều đi qua gốc $O$ nhưng khác độ dốc; (3) <em>\"Chưa biết $i$\"</em> sai vì phương trình $pV = nRT$ độc lập với $i$."
    }
  },
  {
    "id": "ch4-22",
    "chapter": 4,
    "topic": "So sánh độ dốc đồ thị đẳng áp (V–T)",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Lương Duyên Bình (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Hình vẽ biểu diễn hai đường đẳng áp ứng với hai áp suất $p_1$ và $p_2$ của cùng một lượng khí lý tưởng xác định trên hệ tọa độ $V\\text{-}T$ (đường $p_1$ nằm trên, dốc hơn đường $p_2$). Kết luận nào sau đây là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c422-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='60' y1='186' x2='60' y2='24' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c422-ax)'/><line x1='60' y1='186' x2='324' y2='186' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c422-ax)'/><text x='42' y='30' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='330' y='192' font-size='15' font-style='italic' fill='#1a1a1a'>T</text><text x='44' y='200' font-size='14' fill='#1a1a1a'>O</text><line x1='60' y1='186' x2='100' y2='142' stroke='#666666' stroke-width='1.3' stroke-dasharray='4,4'/><line x1='100' y1='142' x2='196' y2='36.4' stroke='#1f4e8c' stroke-width='2.5'/><text x='204' y='44' font-size='15' font-style='italic' font-weight='bold' fill='#1f4e8c'>p₁</text><line x1='60' y1='186' x2='120' y2='159' stroke='#666666' stroke-width='1.3' stroke-dasharray='4,4'/><line x1='120' y1='159' x2='296' y2='79.8' stroke='#147d7d' stroke-width='2.5'/><text x='304' y='85' font-size='15' font-style='italic' font-weight='bold' fill='#147d7d'>p₂</text><line x1='176' y1='186' x2='176' y2='58.4' stroke='#c00000' stroke-width='1.3' stroke-dasharray='4,4'/><circle cx='176' cy='58.4' r='3.6' fill='#c00000'/><circle cx='176' cy='133.8' r='3.6' fill='#c00000'/><text x='170' y='204' font-size='14' font-style='italic' fill='#c00000'>T₀</text></svg>",
    "options": [
      "$p_1 > p_2$ vì đường $p_1$ nằm cao hơn đường $p_2$.",
      "$p_1 < p_2$ vì tại cùng một nhiệt độ $T_0$, thể tích trên đường $p_1$ lớn hơn nên áp suất phải nhỏ hơn.",
      "$p_1 = p_2$ vì cả hai đều là đường thẳng đi qua gốc tọa độ $O$.",
      "$p_1 > p_2$ ở nhiệt độ cao và $p_1 < p_2$ ở nhiệt độ thấp."
    ],
    "answer": 1,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Phương trình đường đẳng áp trên hệ $V\\text{-}T$ là $V = \\left(\\dfrac{nR}{p}\\right)T$. Hệ số góc $k = \\dfrac{nR}{p}$ <strong>tỉ lệ nghịch với áp suất $p$</strong>. Do tia $p_1$ dốc hơn tia $p_2$ ($k_1 > k_2$) nên $p_1 < p_2$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Quy tắc vàng cho cả $p\\text{-}T$ lẫn $V\\text{-}T$: <strong>\"Càng nằm dưới (gần trục $T$), thông số ẩn ($V$ hoặc $p$) càng LỚN!\"</strong>",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$p_1 > p_2$ vì nằm cao hơn\"</em> là bẫy ngược chiều kinh điển khi không kẻ đường kiểm chứng $T = T_0$; (2) <em>\"$p_1 = p_2$\"</em> sai vì hai tia khác hệ số góc nên khác áp suất; (3) <em>\"Đổi chiều so sánh theo nhiệt độ\"</em> sai vì $p_1, p_2$ đều là hằng số dọc theo từng đường đẳng áp."
    }
  },
  {
    "id": "ch4-23",
    "chapter": 4,
    "topic": "Đồ thị phân bố vận tốc Maxwell",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Serway Quick Quiz (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Hình vẽ mô tả hai đường cong phân bố tốc độ Maxwell $f(v)$ của cùng một lượng khí $\\mathrm{N}_2$ ở hai trạng thái nhiệt độ $T_1$ (đường liền màu xanh, đỉnh cao lệch trái) và $T_2$ (đường nét đứt màu đỏ, đỉnh thấp hơn và lệch phải). Phát biểu nào sau đây là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c423-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='56' y1='186' x2='56' y2='22' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c423-ax)'/><line x1='56' y1='186' x2='334' y2='186' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c423-ax)'/><text x='24' y='30' font-size='14' font-style='italic' fill='#1a1a1a'>f(v)</text><text x='338' y='192' font-size='15' font-style='italic' fill='#1a1a1a'>v</text><text x='42' y='200' font-size='14' fill='#1a1a1a'>O</text><path d='M 56.0,186.0 L 60.5,184.7 L 65.1,180.7 L 69.6,174.4 L 74.1,165.8 L 78.7,155.5 L 83.2,143.8 L 87.7,131.1 L 92.3,118.1 L 96.8,105.2 L 101.3,92.8 L 105.9,81.4 L 110.4,71.4 L 114.9,63.1 L 119.5,56.7 L 124.0,52.3 L 128.5,49.9 L 133.1,49.6 L 137.6,51.2 L 142.1,54.5 L 146.7,59.4 L 151.2,65.6 L 155.7,72.8 L 160.3,80.8 L 164.8,89.2 L 169.3,98.0 L 173.9,106.8 L 178.4,115.4 L 182.9,123.7 L 187.5,131.6 L 192.0,138.9 L 196.5,145.6 L 201.1,151.7 L 205.6,157.1 L 210.1,161.9 L 214.7,166.1 L 219.2,169.7 L 223.7,172.8 L 228.3,175.3 L 232.8,177.5 L 237.3,179.3 L 241.9,180.7 L 246.4,181.9 L 250.9,182.8 L 255.5,183.6 L 260.0,184.2 L 264.5,184.6 L 269.1,185.0 L 273.6,185.2 L 278.1,185.4 L 282.7,185.6 L 287.2,185.7 L 291.7,185.8 L 296.3,185.8 L 300.8,185.9 L 305.3,185.9 L 309.9,185.9 L 314.4,186.0 L 318.9,186.0 L 323.5,186.0 L 328.0,186.0' fill='none' stroke='#1f4e8c' stroke-width='2.5'/><path d='M 56.0,186.0 L 60.5,185.6 L 65.1,184.6 L 69.6,182.8 L 74.1,180.3 L 78.7,177.2 L 83.2,173.6 L 87.7,169.5 L 92.3,164.9 L 96.8,159.9 L 101.3,154.7 L 105.9,149.4 L 110.4,143.9 L 114.9,138.4 L 119.5,133.0 L 124.0,127.8 L 128.5,122.8 L 133.1,118.1 L 137.6,113.8 L 142.1,109.9 L 146.7,106.6 L 151.2,103.7 L 155.7,101.3 L 160.3,99.5 L 164.8,98.3 L 169.3,97.7 L 173.9,97.5 L 178.4,98.0 L 182.9,98.9 L 187.5,100.3 L 192.0,102.1 L 196.5,104.3 L 201.1,106.8 L 205.6,109.7 L 210.1,112.8 L 214.7,116.1 L 219.2,119.6 L 223.7,123.2 L 228.3,126.8 L 232.8,130.5 L 237.3,134.2 L 241.9,137.9 L 246.4,141.5 L 250.9,144.9 L 255.5,148.3 L 260.0,151.5 L 264.5,154.6 L 269.1,157.5 L 273.6,160.3 L 278.1,162.9 L 282.7,165.3 L 287.2,167.5 L 291.7,169.5 L 296.3,171.4 L 300.8,173.1 L 305.3,174.6 L 309.9,176.1 L 314.4,177.3 L 318.9,178.4 L 323.5,179.4 L 328.0,180.3' fill='none' stroke='#c00000' stroke-width='2.5' stroke-dasharray='6,4'/><line x1='131.6' y1='49.5' x2='131.6' y2='186' stroke='#1f4e8c' stroke-width='1.2' stroke-dasharray='3,3'/><line x1='172.6' y1='97.5' x2='172.6' y2='186' stroke='#c00000' stroke-width='1.2' stroke-dasharray='3,3'/><text x='141.6' y='45.5' font-size='15' font-style='italic' font-weight='bold' fill='#1f4e8c'>T₁</text><text x='198.6' y='93.5' font-size='15' font-style='italic' font-weight='bold' fill='#c00000'>T₂</text><text x='119.6' y='203' font-size='13' font-style='italic' fill='#1f4e8c'>v<tspan font-style='normal' font-size='9' dy='3'>mp1</tspan></text><text x='168.6' y='203' font-size='13' font-style='italic' fill='#c00000'>v<tspan font-style='normal' font-size='9' dy='3'>mp2</tspan></text></svg>",
    "options": [
      "$T_1 > T_2$ và diện tích giới hạn dưới đường cong $T_1$ lớn hơn đường cong $T_2$.",
      "$T_2 > T_1$ và diện tích giới hạn dưới đường cong $T_2$ lớn hơn đường cong $T_1$.",
      "$T_2 > T_1$ và diện tích giới hạn dưới hai đường cong bằng nhau (đều bằng $1$).",
      "$T_1 = T_2$, chỉ có áp suất ở trạng thái $2$ nhỏ hơn trạng thái $1$."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Đỉnh đường cong Maxwell nằm tại vận tốc có xác suất lớn nhất $v_{\\text{mp}} = \\sqrt{\\dfrac{2RT}{M}}$. Vì $v_{\\text{mp2}} > v_{\\text{mp1}}$ (cùng khí $\\mathrm{N}_2$) $\\implies T_2 > T_1$. Do điều kiện chuẩn hóa xác suất $\\int_0^\\infty f(v)\\,dv = 1$, khi tăng nhiệt độ đường cong trải rộng về phía tốc độ cao thì <strong>đỉnh phải hạ thấp xuống để tổng diện tích dưới đường cong luôn bảo toàn bằng $1$</strong>.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Tăng $T$ (hoặc giảm $M$) $\\Rightarrow$ đỉnh Maxwell <strong>dịch phải + hạ thấp + trải rộng</strong>, còn diện tích dưới đường cong <strong>LUÔN = 1</strong>!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) <em>\"$T_1 > T_2$ và diện tích $T_1$ lớn hơn\"</em> sai cả hai vế vì đỉnh cao lệch trái ứng với nhiệt độ thấp hơn; (2) <em>\"$T_2 > T_1$ và diện tích $T_2$ lớn hơn\"</em> là bẫy thị giác tinh vi — đuôi $T_2$ rộng hơn nhưng đỉnh hạ thấp vừa đủ để tích phân tổng xác suất giữ nguyên $= 1$; (3) <em>\"$T_1 = T_2$, chỉ khác áp suất\"</em> sai vì hàm phân bố tốc độ Maxwell $f(v)$ của khí lý tưởng không phụ thuộc áp suất $p$."
    }
  },
  {
    "id": "ch4-24",
    "chapter": 4,
    "topic": "So sánh động năng tịnh tiến vs tổng động năng (Bẫy CO2, H2, He)",
    "lo": "LO1",
    "qType": "qualitative",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Serway Quick Quiz (Chuẩn PH1003)",
    "difficulty": "boss",
    "isTrap": true,
    "stem": "Ba bình riêng biệt chứa ba khí lý tưởng $\\mathrm{He}$ ($M = 4\\ \\mathrm{g/mol}$, $i = 3$), $\\mathrm{H}_2$ ($M = 2\\ \\mathrm{g/mol}$, $i = 5$) và $\\mathrm{CO}_2$ ($M = 44\\ \\mathrm{g/mol}$, $i = 6$) ở <strong>cùng một nhiệt độ tuyệt đối $T$</strong>. So sánh động năng tịnh tiến trung bình $\\bar{E}_t$, tổng động năng trung bình $\\bar{E}$ của mỗi phân tử và vận tốc căn quân phương $v_{\\text{rms}}$ của ba khí theo quy ước PH1003, kết luận nào <strong>đúng</strong>?",
    "svg": null,
    "options": [
      "$\\bar{E}_t(\\mathrm{CO}_2) > \\bar{E}_t(\\mathrm{H}_2) > \\bar{E}_t(\\mathrm{He})$ và $v_{\\text{rms}}(\\mathrm{CO}_2) > v_{\\text{rms}}(\\mathrm{H}_2) > v_{\\text{rms}}(\\mathrm{He})$.",
      "$\\bar{E}_t$ của cả ba khí bằng nhau, $\\bar{E}$ của cả ba khí cũng bằng nhau, còn $v_{\\text{rms}}(\\mathrm{H}_2) > v_{\\text{rms}}(\\mathrm{He}) > v_{\\text{rms}}(\\mathrm{CO}_2)$.",
      "$\\bar{E}_t$ của cả ba khí bằng nhau, $\\bar{E}(\\mathrm{CO}_2) > \\bar{E}(\\mathrm{H}_2) > \\bar{E}(\\mathrm{He})$ và $v_{\\text{rms}}(\\mathrm{H}_2) > v_{\\text{rms}}(\\mathrm{He}) > v_{\\text{rms}}(\\mathrm{CO}_2)$.",
      "$\\bar{E}_t(\\mathrm{H}_2) > \\bar{E}_t(\\mathrm{He}) > \\bar{E}_t(\\mathrm{CO}_2)$ vì phân tử nhẹ chuyển động nhanh hơn."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong> Ở cùng nhiệt độ tuyệt đối $T$:<br/>1. <strong>Động năng tịnh tiến trung bình:</strong> $\\bar{E}_t = \\frac{3}{2}k_B T$ chỉ phụ thuộc $T$ (độc lập $i, M$) $\\implies$ <strong>bằng nhau cho cả ba khí</strong>.<br/>2. <strong>Tổng động năng trung bình</strong> (tịnh tiến + quay): $\\bar{E} = \\frac{i}{2}k_B T \\propto i$. Theo quy ước PH1003, $i_{\\mathrm{CO}_2} = 6 > i_{\\mathrm{H}_2} = 5 > i_{\\mathrm{He}} = 3 \\implies \\bar{E}(\\mathrm{CO}_2) > \\bar{E}(\\mathrm{H}_2) > \\bar{E}(\\mathrm{He})$.<br/>3. <strong>Vận tốc căn quân phương:</strong> $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\propto \\frac{1}{\\sqrt{M}}$. Vì $M_{\\mathrm{H}_2}=2 < M_{\\mathrm{He}}=4 < M_{\\mathrm{CO}_2}=44 \\implies v_{\\text{rms}}(\\mathrm{H}_2) > v_{\\text{rms}}(\\mathrm{He}) > v_{\\text{rms}}(\\mathrm{CO}_2)$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Cùng nhiệt độ $T$: $\\bar{E}_t$ <strong>bằng nhau hết</strong>; $\\bar{E}$ xếp theo <strong>$i$</strong>; $v_{\\text{rms}}$ xếp <strong>ngược theo $M$</strong> (nhẹ bay nhanh)!",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) Phương án xếp $\\bar{E}_t$ theo $i$ và $v_{\\text{rms}}$ theo chiều thuận $M$ nhầm $\\bar{E}_t$ với $\\bar{E}$ và ngược hẳn quy luật khối lượng mol; (2) Phương án cho rằng cả $\\bar{E}$ cũng bằng nhau mắc bẫy quên bậc tự do quay ($i_q = 0, 2, 3$); (3) Phương án xếp $\\bar{E}_t(\\mathrm{H}_2)$ lớn nhất quên rằng $m_0$ nhỏ hơn vừa đủ triệt tiêu $v^2$ lớn hơn để $\\frac{1}{2}m_0\\overline{v^2} = \\frac{3}{2}k_B T$ bất biến."
    }
  },
  {
    "id": "ch4-25",
    "chapter": 4,
    "topic": "Đồ thị đẳng nhiệt (p–V) & Thứ tự 3 vận tốc Maxwell",
    "lo": "LO1",
    "qType": "graph_dir",
    "sourceType": "deep_research",
    "sourceLabel": "Deep Research – Halliday & Irodov (Chuẩn PH1003)",
    "difficulty": "medium",
    "isTrap": true,
    "stem": "Hình vẽ biểu diễn hai đường hypebol đẳng nhiệt $T_1$ (nằm dưới, gần gốc tọa độ hơn) và $T_2$ (nằm trên, xa gốc tọa độ hơn) của cùng một lượng khí lý tưởng xác định trên đồ thị $p\\text{-}V$. Kết luận nào sau đây về $T_1, T_2$, nội năng $U$ và thứ tự ba vận tốc đặc trưng Maxwell ($v_{\\text{mp}}, \\bar{v}, v_{\\text{rms}}$) là <strong>đúng</strong>?",
    "svg": "<svg viewBox='0 0 360 220' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;font-family:\"Times New Roman\",Georgia,serif;'><defs><marker id='m-c425-ax' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1.5 L 10 5 L 0 8.5 z' fill='#1a1a1a'/></marker></defs><line x1='58' y1='186' x2='58' y2='24' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c425-ax)'/><line x1='58' y1='186' x2='328' y2='186' stroke='#1a1a1a' stroke-width='1.8' marker-end='url(#m-c425-ax)'/><text x='41' y='30' font-size='15' font-style='italic' fill='#1a1a1a'>p</text><text x='333' y='192' font-size='15' font-style='italic' fill='#1a1a1a'>V</text><text x='43' y='200' font-size='14' fill='#1a1a1a'>O</text><path d='M 91.8,66.5 L 96.3,80.6 L 100.8,91.7 L 105.4,100.7 L 109.9,108.1 L 114.4,114.4 L 118.9,119.7 L 123.4,124.3 L 128.0,128.3 L 132.5,131.8 L 137.0,134.9 L 141.5,137.6 L 146.1,140.1 L 150.6,142.4 L 155.1,144.4 L 159.6,146.2 L 164.1,147.9 L 168.7,149.5 L 173.2,150.9 L 177.7,152.2 L 182.2,153.5 L 186.7,154.6 L 191.3,155.7 L 195.8,156.7 L 200.3,157.6 L 204.8,158.5 L 209.3,159.3 L 213.9,160.1 L 218.4,160.8 L 222.9,161.5 L 227.4,162.2 L 232.0,162.8 L 236.5,163.4 L 241.0,163.9 L 245.5,164.5 L 250.0,165.0 L 254.6,165.4 L 259.1,165.9 L 263.6,166.3 L 268.1,166.8 L 272.6,167.2 L 277.2,167.6 L 281.7,167.9 L 286.2,168.3 L 290.7,168.6 L 295.2,169.0' fill='none' stroke='#147d7d' stroke-width='2.5'/><path d='M 132.8,50.9 L 136.4,57.1 L 140.0,62.8 L 143.6,68.0 L 147.2,72.8 L 150.8,77.2 L 154.4,81.2 L 158.0,85.0 L 161.6,88.5 L 165.2,91.8 L 168.9,94.9 L 172.5,97.8 L 176.1,100.5 L 179.7,103.0 L 183.3,105.4 L 186.9,107.6 L 190.5,109.8 L 194.1,111.8 L 197.8,113.7 L 201.4,115.5 L 205.0,117.3 L 208.6,118.9 L 212.2,120.5 L 215.8,122.0 L 219.4,123.4 L 223.0,124.8 L 226.6,126.1 L 230.2,127.4 L 233.9,128.6 L 237.5,129.7 L 241.1,130.8 L 244.7,131.9 L 248.3,132.9 L 251.9,133.9 L 255.5,134.9 L 259.1,135.8 L 262.8,136.7 L 266.4,137.5 L 270.0,138.3 L 273.6,139.1 L 277.2,139.9 L 280.8,140.7 L 284.4,141.4 L 288.0,142.1 L 291.6,142.8 L 295.2,143.4' fill='none' stroke='#1f4e8c' stroke-width='2.5'/><line x1='162.0' y1='186' x2='162.0' y2='88.9' stroke='#c00000' stroke-width='1.3' stroke-dasharray='4,4'/><circle cx='162.0' cy='147.2' r='3.6' fill='#c00000'/><circle cx='162.0' cy='88.9' r='3.6' fill='#c00000'/><text x='154.0' y='204' font-size='14' font-style='italic' fill='#c00000'>V₀</text><text x='300' y='166' font-size='15' font-style='italic' font-weight='bold' fill='#147d7d'>T₁</text><text x='300' y='136' font-size='15' font-style='italic' font-weight='bold' fill='#1f4e8c'>T₂</text></svg>",
    "options": [
      "$T_1 > T_2$ và tại mỗi nhiệt độ luôn có thứ tự $v_{\\text{rms}} < \\bar{v} < v_{\\text{mp}}$.",
      "$T_2 > T_1$ nhưng nội năng tại mọi điểm trên hai đường là bằng nhau vì cùng một lượng khí.",
      "$T_2 > T_1$, nội năng trên đường $T_2$ lớn hơn trên đường $T_1$, và tại mỗi trạng thái luôn có $v_{\\text{mp}} < \\bar{v} < v_{\\text{rms}}$.",
      "$T_1 = T_2$, đường nằm trên chỉ ứng với áp suất lớn hơn nên khối khí có nội năng lớn hơn."
    ],
    "answer": 2,
    "explanation": {
      "core": "<strong>Bản chất vật lý:</strong><br/>• Trên đồ thị $p\\text{-}V$, kẻ đường thẳng đứng $V = V_0$ cắt hai đường hypebol thấy $p_2 > p_1$. Theo $T = \\dfrac{pV_0}{nR} \\implies T_2 > T_1$ (đường đẳng nhiệt càng xa gốc tọa độ thì $T$ càng cao), kéo theo nội năng $U_2 = \\frac{i}{2}nRT_2 > U_1$.<br/>• Tỷ lệ vàng ba vận tốc đặc trưng Maxwell luôn thỏa mãn $v_{\\text{mp}} : \\bar{v} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{\\dfrac{8}{\\pi}} : \\sqrt{3} \\approx 1{,}414 : 1{,}596 : 1{,}732 \\implies v_{\\text{mp}} < \\bar{v} < v_{\\text{rms}}$.",
      "shortcut": "<strong>Mẹo nhớ 3 giây:</strong> Trên $p\\text{-}V$: <strong>xa gốc $\\Rightarrow T$ cao</strong>! Thứ tự tốc độ: <strong>đỉnh ($\\sqrt{2}$) &lt; trung bình ($\\sqrt{8/\\pi}$) &lt; căn quân phương ($\\sqrt{3}$)</strong>.",
      "trapAnalysis": "<strong>Bóc tách 3 phương án sai:</strong> (1) Phương án cho $T_1 > T_2$ và $v_{\\text{rms}} < \\bar{v} < v_{\\text{mp}}$ đảo ngược cả hai bất đẳng thức; (2) Phương án cho nội năng hai đường bằng nhau quên rằng $U = \\frac{i}{2}nRT$ tỉ lệ thuận với $T$; (3) Phương án cho $T_1 = T_2$ sai vì hai đường hypebol phân biệt của cùng một lượng khí bắt buộc ứng với hai nhiệt độ khác nhau."
    }
  }
);
