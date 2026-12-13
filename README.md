# Ôn Tập Lý Thuyết Vật Lý 1 (PH1003 · Chương 4–8)

Hệ thống trắc nghiệm **thuần lý thuyết & định tính** (L.O.1) môn **Vật lý 1 (PH1003 — ĐH Bách Khoa TP.HCM / HCMUT)**, bao phủ trọn vẹn phạm vi thi cuối kỳ từ **Chương 4 đến Chương 8**.

- **Trực tuyến (GitHub Pages):** https://canar1406.github.io/ph1003-vat-ly-1-ly-thuyet/
- **Tác giả / Biên soạn:** Heavietnam

## Cấu trúc ngân hàng câu hỏi (170 câu · 44 hình vẽ SVG)

| Chương | Chủ đề | Số câu | Hình SVG |
|---|---|---:|---:|
| Chương 4 | Thuyết động học phân tử & Chất khí | 25 | 6 |
| Chương 5 | Nhiệt động lực học (Nguyên lý I, II, Chu trình, Entropy) | 40 | 10 |
| Chương 6 | Trường tĩnh điện, Định lý Gauss, Vật dẫn & Điện môi | 35 | 10 |
| Chương 7 | Từ trường không đổi, Biot–Savart–Laplace, Ampère & Lực Lorentz | 30 | 6 |
| Chương 8 | Cảm ứng điện từ, Faraday–Lenz, Tự cảm, Trường xoáy & Hiệu ứng Hall | 40 | 12 |
| **Tổng** | **5 chương (4 dạng: Đúng/Sai · Định tính · Nhận diện công thức · Đồ thị/Chiều)** | **170** | **44** |

## Quy ước giáo trình PH1003 (HCMUT)

1. **Nguyên lý I Nhiệt động lực học:** $\Delta U = Q + A$ với $\delta A = -P\,dV$ (hệ nhận công $A > 0$, hệ sinh công $A < 0$).
2. **Bậc tự do khí đa nguyên tử (kể cả $\text{CO}_2$):** $i = 6$.

## Tính năng chính

- **Luyện tập (170 câu):** Lọc theo chương, trạng thái (chưa làm / làm đúng / làm sai / đánh dấu), đảo thứ tự câu, tự động ánh xạ lại ký tự phương án trong lời giải khi đảo đáp án, lưu tiến độ bằng `localStorage`.
- **Thi thử (25 phút):** Đề ngẫu nhiên 20 câu theo đúng tỷ trọng đề cuối kỳ HCMUT, phiếu trả lời cuộn dọc 2×2, đồng hồ đếm ngược, chấm điểm và xem lời giải chi tiết từng câu.
- **Tra cứu & Ôn nhanh:** Tìm kiếm tức thì theo từ khóa/chương, bật/tắt tô sáng sẵn đáp án đúng để ôn nhanh trước giờ thi.
- **Ngăn kéo 34 Bẫy lý thuyết (L.O.1) & Bảng tóm tắt công thức:** Tổng hợp 34 bẫy dễ mất điểm kèm bảng đối chiếu công thức 5 chương.
- **Chạy 100% Offline:** Tích hợp sẵn KaTeX cục bộ (`vendor/katex/`), mở trực tiếp `index.html` trên trình duyệt không cần Internet hay bước build.

## Chạy cục bộ

Mở trực tiếp tệp `index.html`, hoặc chạy máy chủ tĩnh:

```bash
python3 -m http.server 8765
```

Sau đó truy cập `http://localhost:8765/`.
