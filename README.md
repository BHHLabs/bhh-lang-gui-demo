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

## Dòng Chảy Việt Studio v0.2 (development)

Mở `ide.html` từ Playground. IDE quản lý tối đa 20 bản nháp .dcy hoặc .bhh, mỗi tệp tối đa 64 KiB UTF-8. Tạo, mở, đổi tên, xóa, tải tệp; tô màu trực tiếp khi soạn thảo, hỗ trợ sự kiện IME, đồng bộ cuộn và thu gọn workspace trên màn hình hẹp. Logo dùng asset công khai hiện có, ký hiệu DCV dự phòng nếu ảnh không tải được.

- Workspace lưu nháp trong localStorage nếu có. Xuất JSON để sao lưu cả workspace; nhập JSON kiểm tra phiên bản, tên, kích thước, tệp trùng và tệp đang mở trước khi hỏi xác nhận thay thế. Không tự ghi đè nếu dữ liệu lỗi hoặc người dùng hủy.
- Web thử nghiệm chạy trực tiếp bằng math-runtime.js, tối đa 12.000 ký tự; hỗ trợ tập con số học và bí danh let/const/if/else/while. Không phải Native Core, không tương đương đầy đủ ngữ nghĩa Dòng Chảy Việt.
- Core adapter gọi POST /api/run với {source} và nhận backend native-restricted hoặc python-reference. Chỉ được chọn trên localhost, yêu cầu IDE được phục vụ cùng origin bởi Web Studio tương thích. GitHub Pages không gửi mã sang localhost; mở Web Studio local bằng liên kết riêng. Chưa tích hợp adapter vào repository Core, chưa nghiệm thu HTTP Native thật. Không fallback khi Core lỗi.
- Chưa có debugger, cây thư mục phân cấp, compiler WASM hoặc đồng bộ đám mây.

### Kết quả kiểm thử development

Chromium: 15 nhóm kiểm thử đạt, gồm Việt–Anh .bhh/.dcy, chuỗi/ghi chú, lỗi/khôi phục, tô màu trực tiếp, IME mô phỏng, đồng bộ cuộn, mở/tải UTF-8, sao lưu/khôi phục/hủy/từ chối dữ liệu lỗi, khôi phục nháp với localStorage double, responsive và đồng bộ kích thước 360/393/768/1280, menu mobile và khóa Core ngoài loopback. Node.js: 10/10 chương trình toán có đầu ra khớp kỳ vọng. HTML nạp trực tiếp do môi trường chặn điều hướng HTTP/file; chưa kiểm thử GitHub Pages thật, bàn phím Android thật, hoặc Core end-to-end.

### Native WebAssembly — chưa triển khai binary

Hướng tích hợp: build cùng evaluator trong workspace Core riêng tư bằng Emscripten; dùng ABI JSON hiện có thay vì viết interpreter khác. Chọn đầu ra ES module modularized, export đúng hàm ABI và phương thức chuyển đổi UTF-8, cấp/giải phóng bộ nhớ theo hợp đồng ABI đã kiểm chứng. Nạp module trong Web Worker riêng, giới hạn kích thước input/output và bộ nhớ, đặt deadline, terminate worker nếu quá hạn. Không fallback sang JS khi WASM được chọn nhưng lỗi. Chỉ bật chế độ Native WASM sau khi manifest, hash và nghiệm thu artifact phù hợp; không có binary giả hoặc nút tải giả.

Mốc hiện tại: môi trường có clang++ và wasm-ld nhưng thiếu emcc và sysroot Emscripten đã xác minh, Python 3.13/UCD15.1 không khớp generator Unicode 14 của Core. Không lấy mã nguồn hoặc binary từ kho riêng tư đưa vào kho công khai; không đổi Core, main, Release hoặc CI. Build thử nghiệm phải thực hiện trong checkout Core được phép, xác minh .bhh/.dcy Việt–Anh và lỗi/giới hạn tài nguyên qua chính WASM, so sánh với CLI Native. Không công bố artifact cho đến khi có phê duyệt riêng.

Tài liệu tham khảo: [Emscripten compiler settings](https://emscripten.org/docs/tools_reference/settings_reference.html), [Connecting C++ and JavaScript](https://emscripten.org/docs/porting/connecting_cpp_and_javascript/Interacting-with-code.html).


## Dòng Chảy Việt Academy v0.2 (development)

Mở `academy.html` từ Playground hoặc Studio. Giáo trình gồm 50 bài: 35 bài Web có ví dụ chỉnh sửa, chạy thực, bài tập chấm theo đầu ra, lời giải, tải .dcy và lưu tiến độ; 15 bài Core tham khảo. Dữ liệu bài học nằm trong academy-lessons.js. Bảng lệnh phân biệt phạm vi Web và Core. Các ví dụ Core cần runtime tương thích để nghiệm thu.

### Quy chuẩn trình bày dấu chấm phẩy

```text
in("hello bạn");
in("hello bạn") ;
in("hello bạn")
```

Ba cách trên đều cho cùng đầu ra trong Web Runtime. Khuyến nghị viết dấu ; sát câu lệnh nếu sử dụng. Dấu ; là tùy chọn cuối dòng; dùng ; để phân cách nhiều lệnh trên cùng dòng. Thụt lề 4 dấu cách. Không thay đổi dấu ; trong chuỗi hoặc ghi chú.

Studio formatter chuẩn hóa khoảng trắng trước dấu ; ngoài chuỗi và ghi chú, giữ nguyên nội dung lệnh và không tự thêm dấu ;. Quy tắc trình bày không phải thay đổi ngữ pháp Core.

Kiểm tra JavaScript: 70/70 ví dụ và lời giải Web, 7/7 ca formatter, 3/3 cách viết in và 10/10 mẫu thuật toán tại mốc giáo trình 50 bài. Chưa nghiệm thu Chromium v0.3/Academy hoặc xác minh GitHub Pages. Không tuyên bố các mẫu Core đã chạy Native.
