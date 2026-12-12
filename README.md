# BHH Lang Playground v0.5

Không gian thực hành ngôn ngữ lập trình tiếng Việt của BHHLabs. Dự án mã nguồn mở phục vụ học tập, thử nghiệm cú pháp, thuật toán và xử lý đa phương tiện.

## Trải nghiệm trực tuyến

**[▶ Chạy thử BHH Lang Playground](https://bhhlabs.github.io/bhh-lang-gui-demo/)**

Thử viết mã, chạy thuật toán và khám phá các demo ngay trên trình duyệt, không cần cài đặt.

## Sử dụng

Mở index.html bằng trình duyệt. Sửa chương trình mẫu, nhấn Chạy mô phỏng rồi nhấn nút trong cửa sổ kết quả.

## Phòng thực hành thuật toán

Mở mục Thuật toán, chọn một trong 10 chương trình mẫu, nhấn Nạp mẫu, sửa mã và nhấn Chạy thuật toán. Runtime web hỗ trợ biến, hằng, biểu thức số, in(), điều kiện nếu/ngược_lại, vòng lặp trong_khi và một số hàm toán học.

Các bài mẫu: máy tính, giai thừa, Fibonacci, số nguyên tố, UCLN, tổng 1–N, lãi kép giả định, hình tròn, phương trình bậc hai và chẵn/lẻ.

## Phòng thực hành hình ảnh và video

Thử đảo màu, chuyển thang xám và phát hiện cạnh Sobel trên ảnh hoặc khung hình video. Các thao tác xử lý sử dụng JavaScript Canvas cục bộ; mã .bhh đi kèm minh họa cú pháp đề xuất.

## Mã nguồn

- index.html: giao diện GUI và phòng thực hành.
- math-runtime.js: trình thông dịch số học thử nghiệm có giới hạn bước thực thi.
- media-lab.js: phòng thực hành xử lý hình ảnh và khung hình video.
- examples/xinchao.bhh: ví dụ cú pháp GUI đề xuất.
- LICENSE: MIT.

## Giới hạn

GUI chỉ xem trước một số chuỗi literal. Runtime số học web thực thi tập cú pháp giới hạn, dùng số JavaScript, chưa có module, mảng, hàm tự định nghĩa hoặc biên dịch native. Không sử dụng eval hoặc API key. Cú pháp thử nghiệm có thể thay đổi trong các phiên bản tương lai.

