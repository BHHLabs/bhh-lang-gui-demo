# BHH Lang Playground v0.3

Bản mô phỏng giao diện ngôn ngữ lập trình tiếng Việt của BHHLabs. Dự án mã nguồn mở độc lập với BHH AI Core.

## Sử dụng

Mở index.html bằng trình duyệt. Sửa chương trình mẫu, nhấn Chạy mô phỏng rồi nhấn nút trong cửa sổ kết quả.

## Phòng thực hành thuật toán

Mở mục Thuật toán, chọn một trong 10 chương trình mẫu, nhấn Nạp mẫu, sửa mã và nhấn Chạy thuật toán. Runtime web hỗ trợ biến, hằng, biểu thức số, in(), điều kiện nếu/ngược_lại, vòng lặp trong_khi và một số hàm toán học.

Các bài mẫu: máy tính, giai thừa, Fibonacci, số nguyên tố, UCLN, tổng 1–N, lãi kép giả định, hình tròn, phương trình bậc hai và chẵn/lẻ.

## Mã nguồn

- index.html: giao diện GUI và phòng thực hành.
- math-runtime.js: trình thông dịch số học thử nghiệm có giới hạn bước thực thi.
- examples/xinchao.bhh: ví dụ cú pháp GUI đề xuất.
- LICENSE: MIT.

## Giới hạn

GUI chỉ xem trước một số chuỗi literal. Runtime số học web thực thi tập cú pháp giới hạn, dùng số JavaScript, chưa có module, mảng, hàm tự định nghĩa hoặc biên dịch native. Không sử dụng eval hoặc API key. Cú pháp thử nghiệm chưa phải đặc tả chính thức của BHH Lang Core.

