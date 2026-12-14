<div align="center">

<img src="assets/banner.svg" alt="BHH Lang — Lập trình bằng tiếng Việt" width="100%">

<img src="assets/logo.webp" alt="Biểu tượng BHH Lang" width="100">

# BHH Lang Playground

**Không gian học lập trình tiếng Việt · BHHLabs**

[![Playground](https://img.shields.io/badge/Chạy_thử-Playground-087b85?style=for-the-badge)](https://bhhlabs.github.io/bhh-lang-gui-demo/)
[![License](https://img.shields.io/badge/License-MIT-526776?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/Playground-v0.5-235565?style=for-the-badge)](#giới-hạn)

[Trải nghiệm trực tuyến](https://bhhlabs.github.io/bhh-lang-gui-demo/) · [Hướng dẫn](#bắt-đầu) · [Mã nguồn](#cấu-trúc-dự-án)

</div>

---

## Khám phá phòng thực hành

| Phòng thực hành | Nội dung | Trải nghiệm |
| :--- | :--- | :--- |
| **GUI Lab** | 3 mẫu cửa sổ và hộp thoại | [Mở GUI Lab](https://bhhlabs.github.io/bhh-lang-gui-demo/#gui) |
| **Algorithm Lab** | 10 chương trình tính toán và thuật toán | [Mở Algorithm Lab](https://bhhlabs.github.io/bhh-lang-gui-demo/#math) |
| **Media Lab** | Đảo màu, thang xám, Sobel, khung hình video | [Mở Media Lab](https://bhhlabs.github.io/bhh-lang-gui-demo/#media) |
| **Tài liệu** | Cú pháp và ví dụ tiếng Việt | [Đọc hướng dẫn](https://bhhlabs.github.io/bhh-lang-gui-demo/#guide) |

## Chương trình đầu tiên

```text
biến a = 25
biến b = 5

in("Tổng:", a + b)
in("Tích:", a * b)
```

Kết quả kỳ vọng:

```text
Tổng: 30
Tích: 125
```

## Bắt đầu

1. Mở [BHH Lang Playground](https://bhhlabs.github.io/bhh-lang-gui-demo/).
2. Chọn phòng thực hành và nạp chương trình mẫu.
3. Thay đổi mã nguồn hoặc tham số, chạy và quan sát kết quả.

Có thể tải mã nguồn và mở index.html bằng trình duyệt để thực hành cục bộ.

## Thuật toán hiện có

Máy tính, giai thừa, Fibonacci, kiểm tra số nguyên tố, UCLN, tổng 1–N, lãi kép giả định, hình tròn, phương trình bậc hai và chẵn/lẻ.

## Cấu trúc dự án

```text
assets/banner.svg     Banner thương hiệu
assets/logo.webp      Biểu tượng thương hiệu
index.html            Giao diện thực hành
math-runtime.js       Runtime số học thử nghiệm
media-lab.js          Xử lý ảnh và khung hình video
examples/             Mã nguồn mẫu .bhh
LICENSE               Giấy phép MIT
```

## Giới hạn

- Runtime số học web hỗ trợ một tập cú pháp giới hạn, sử dụng số JavaScript, chưa hỗ trợ module, mảng, hàm tự định nghĩa hoặc biên dịch native.
- GUI mô phỏng các chuỗi literal trong cú pháp mẫu.
- Media Lab xử lý thật bằng JavaScript Canvas cục bộ; mã .bhh đi kèm minh họa API đề xuất.
- Chưa có bộ cài SDK được phát hành tại repository này.
- Cú pháp thử nghiệm có thể thay đổi.

## Đóng góp

Gửi đề xuất, báo lỗi và chia sẻ ví dụ qua [GitHub Issues](https://github.com/BHHLabs/bhh-lang-gui-demo/issues).

---

<div align="center">

**BHHLabs · BHH Lang**

Học tập · Thực hành · Nghiên cứu

[MIT License](LICENSE)

</div>


## BHH Download Center

Trang [BHH Lang Playground](https://bhhlabs.github.io/bhh-lang-gui-demo/#downloads) có khu vực tải xuống chỉ hiện các artifact tồn tại trong một GitHub Release công khai đã xác minh SHA-256 và trạng thái test/build. Nếu repository chưa có release hợp lệ, trang không hiển thị nút tải.

Release công khai (nếu có): [GitHub Releases](https://github.com/BHHLabs/bhh-lang-gui-demo/releases). Không có binary từ repository Core riêng tư được sao chép hoặc công khai tự động.

## Dòng Chảy Việt Studio (development)

Mở `ide.html` từ Playground. IDE quản lý tối đa 20 bản nháp `.dcy` hoặc `.bhh`, mỗi tệp tối đa 64 KiB UTF-8, hỗ trợ tạo/mở/đổi tên/xóa/tải xuống, xem màu cú pháp và giao diện responsive. Bản nháp lưu trong localStorage nếu có; không thay thế sao lưu tệp.

- Web thử nghiệm chạy trực tiếp bằng `math-runtime.js`, tối đa 12.000 ký tự; hỗ trợ tập con số học và bí danh let/const/if/else/while. Không phải Native Core, không tương đương đầy đủ ngữ nghĩa Dòng Chảy Việt.
- Core adapter gọi POST `/api/run` với `{source}` và nhận backend `native-restricted` hoặc `python-reference`. Chỉ được chọn trên localhost, yêu cầu IDE được phục vụ cùng origin bởi Web Studio tương thích. Trang GitHub Pages không gửi mã sang localhost; mở Web Studio local bằng liên kết riêng. Chưa tích hợp adapter vào repository Core, chưa nghiệm thu HTTP Native thật. Không fallback khi Core lỗi.
- Tô màu ở chế độ xem chỉ đọc; chưa có debugger, cây thư mục phân cấp, compiler WASM hoặc đồng bộ đám mây.

Kiểm tra development: runtime toán 10/10; Chromium nạp HTML trực tiếp với localStorage double: hóa đơn Việt/Anh, chuỗi, lỗi/khôi phục, đổi tên/nháp, mở/tải UTF-8, tô màu, responsive 360/393/768/1280 và khóa Core ngoài loopback đều đạt. Môi trường chặn điều hướng HTTP/file; không coi đây là kiểm thử triển khai GitHub Pages hay Core end-to-end.
