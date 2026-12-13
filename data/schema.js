// Shared global registries (file:// friendly — zero CORS issues when opened directly)
window.VL1_BANK = window.VL1_BANK || [];
window.VL1_CHEATSHEET = window.VL1_CHEATSHEET || null;

window.VL1_META = {
  title: "Vật lý 1 (PH1003) — Hệ thống Trắc Nghiệm Ôn Lý Thuyết Chuẩn Đề Thật",
  author: "Heavietnam",
  term: "HK261 • ĐHBK TP.HCM (HCMUT) • 100% Lý thuyết (L.O.1 & Định tính)",
  chapters: {
    4: { name: "Chương 4: Chất khí & Thuyết ĐHPT", short: "Ch. 4: Chất khí", target20: 2, target40: 3 },
    5: { name: "Chương 5: Các nguyên lý Nhiệt động lực học", short: "Ch. 5: NĐLH", target20: 5, target40: 11 },
    6: { name: "Chương 6: Điện trường tĩnh", short: "Ch. 6: Điện trường", target20: 4, target40: 9 },
    7: { name: "Chương 7: Vật dẫn, Điện môi & Tụ điện", short: "Ch. 7: Vật dẫn – Tụ", target20: 3, target40: 5 },
    8: { name: "Chương 8: Từ trường tĩnh & Hiệu ứng Hall", short: "Ch. 8: Từ trường", target20: 6, target40: 12 }
  },
  qTypeLabels: {
    concept_tf: "Phát biểu Đúng / Sai",
    qualitative: "Suy luận Định tính (Tăng / Giảm)",
    formula_id: "Nhận diện Công thức & Điều kiện",
    graph_dir: "Đồ thị & Quy tắc Chiều"
  },
  sourceLabels: {
    real_exam: "Đề thi thật HCMUT",
    sbt: "SBT PH1003",
    deep_research: "Deep Research Chuẩn PH1003"
  },
  difficultyLabels: {
    basic: "Cơ bản",
    medium: "Vận dụng lý thuyết",
    boss: "Bẫy kinh điển (Boss)"
  }
};
