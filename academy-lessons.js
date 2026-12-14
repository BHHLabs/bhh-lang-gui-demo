"use strict";
// Public curriculum: original examples, no private Core source.
globalThis.DCYAcademyLessons = [
  [
    "01",
    "Chương trình đầu tiên",
    "web",
    "in(...) hiển thị kết quả. Dấu ; cuối câu lệnh là tùy chọn khi xuống dòng. Cả in(\"hello bạn\");, in(\"hello bạn\") ; và in(\"hello bạn\") đều hợp lệ trong Web. Nên viết dấu ; sát câu lệnh.",
    "in(\"hello bạn\");\nin(\"hello bạn\") ;\nin(\"hello bạn\")",
    "hello bạn\nhello bạn\nhello bạn",
    "In chữ BHHLabs.",
    "in(\"BHHLabs\");",
    "BHHLabs"
  ],
  [
    "02",
    "Ghi chú và bố cục",
    "web",
    "Dấu # mở ghi chú đến hết dòng. Dùng ; để phân cách nhiều lệnh trên cùng dòng; khi kết thúc bằng xuống dòng, ; không bắt buộc. Thụt lề 4 dấu cách. Dấu ; trong chuỗi hoặc ghi chú không phải dấu phân cách.",
    "# Chương trình nhỏ\nin(2); in(3);",
    "2\n3",
    "In hai số 4 và 5, mỗi số một dòng.",
    "in(4);\nin(5)",
    "4\n5"
  ],
  [
    "03",
    "Biến và gán",
    "web",
    "biến khai báo tên; dấu = gán giá trị. Bí danh Web: let, bien.",
    "biến tiền = 20\ntiền = tiền + 5\nin(tiền)",
    "25",
    "Khai báo số 10, cộng 7 và in kết quả.",
    "biến a = 10\na = a + 7\nin(a)",
    "17"
  ],
  [
    "04",
    "Hằng số",
    "web",
    "hằng / const / hang không cho gán lại tên đã khai báo.",
    "hằng giá = 12\nin(giá * 3)",
    "36",
    "Dùng hằng 5 và in tích với 4.",
    "hằng a = 5\nin(a * 4)",
    "20"
  ],
  [
    "05",
    "Số và toán tử",
    "web",
    "Nhân chia trước cộng trừ; ngoặc đổi thứ tự. Web dùng số JavaScript, không phải toàn bộ kiểu số Core.",
    "in((2 + 3) * 4)\nin(17 % 5)",
    "20\n2",
    "In kết quả 7 nhân 8 rồi số dư 19 chia 4.",
    "in(7*8)\nin(19%4)",
    "56\n3"
  ],
  [
    "06",
    "Chuỗi và UTF-8",
    "web",
    "Dùng ngoặc kép; tên biến có dấu. Web không hỗ trợ nối chuỗi bằng +. Dấu ; trong chuỗi được giữ nguyên.",
    "biến tên = \"Hùng\"\nin(tên)\nin(\"Dòng 1\\nDòng 2\")\nin(\"a; b\");",
    "Hùng\nDòng 1\nDòng 2\na; b",
    "In đúng hai dòng Việt và Anh bằng một chuỗi.",
    "in(\"Việt\\nAnh\")",
    "Việt\nAnh"
  ],
  [
    "07",
    "Điều kiện",
    "web",
    "nếu ... { ... } ngược_lại { ... }; if/else là bí danh Web.",
    "biến điểm = 8\nnếu điểm >= 5 { in(\"Đạt\") } ngược_lại { in(\"Chưa đạt\") }",
    "Đạt",
    "Kiểm tra điểm 3, in Chưa đạt.",
    "biến điểm = 3\nnếu điểm >= 5 { in(\"Đạt\") } ngược_lại { in(\"Chưa đạt\") }",
    "Chưa đạt"
  ],
  [
    "08",
    "Vòng lặp trong_khi",
    "web",
    "Lặp khi điều kiện còn đúng; cập nhật biến để kết thúc vòng lặp. Runtime giới hạn 30.000 bước.",
    "biến i = 1\ntrong_khi i <= 3 { in(i); i = i + 1 }",
    "1\n2\n3",
    "Đếm từ 1 tới 4.",
    "biến i = 1\ntrong_khi i <= 4 { in(i); i = i + 1 }",
    "1\n2\n3\n4"
  ],
  [
    "09",
    "Hàm toán dựng sẵn",
    "web",
    "Web có căn_bậc_hai, trị_tuyệt_đối, làm_tròn và lũy_thừa; không hỗ trợ hàm tự định nghĩa.",
    "in(căn_bậc_hai(81))\nin(lũy_thừa(2, 4))",
    "9\n16",
    "In căn bậc hai của 49 và trị tuyệt đối của -6.",
    "in(căn_bậc_hai(49))\nin(trị_tuyệt_đối(-6))",
    "7\n6"
  ],
  [
    "10",
    "Tính tổng bằng vòng lặp",
    "web",
    "Khởi tạo bộ tích lũy trước vòng lặp; mỗi lượt cộng số hiện tại.",
    "biến i = 1\nbiến tổng = 0\ntrong_khi i <= 5 { tổng = tổng + i; i = i + 1 }\nin(tổng)",
    "15",
    "Tính tổng từ 1 đến 10.",
    "biến i = 1\nbiến tổng = 0\ntrong_khi i <= 10 { tổng = tổng + i; i = i + 1 }\nin(tổng)",
    "55"
  ],
  [
    "11",
    "Hóa đơn tiếng Việt",
    "web",
    "Cấu trúc: dữ liệu → tính toán → điều kiện → đầu ra.",
    "biến giá = 95\nnếu giá >= 90 { giá = giá - 10 }\nin(giá)",
    "85",
    "Giá 120, giảm 10 nếu đủ 90.",
    "biến giá = 120\nnếu giá >= 90 { giá = giá - 10 }\nin(giá)",
    "110"
  ],
  [
    "12",
    "Hóa đơn tiếng Anh",
    "web",
    "Các bí danh let, const, if, else, while chỉ đổi từ khóa; in vẫn là lệnh in.",
    "let total = 95\nif total >= 90 { total = total - 10 }\nin(total)",
    "85",
    "Viết bằng let và if, giá 150 giảm 20.",
    "let total = 150\nif total >= 90 { total = total - 20 }\nin(total)",
    "130"
  ],
  [
    "13",
    "Lỗi và kiểm tra chương trình",
    "web",
    "Chạy từng phần nhỏ, kiểm tra biến đã khai báo và mẫu số khác 0. Ví dụ dùng điều kiện bảo vệ phép chia.",
    "biến b = 0\nnếu b != 0 { in(10 / b) } ngược_lại { in(\"Không chia cho 0\") }",
    "Không chia cho 0",
    "Đổi b thành 2 để in 5.",
    "biến b = 2\nnếu b != 0 { in(10 / b) } ngược_lại { in(\"Không chia cho 0\") }",
    "5"
  ],
  [
    "14",
    "Hàm tự định nghĩa",
    "core",
    "hàm/func khai báo hàm; trả_về/return trả giá trị. Cần runtime Core tương thích.",
    "hàm gấp_đôi(n) {\n    trả_về n * 2\n}\nin(gấp_đôi(7))",
    "14"
  ],
  [
    "15",
    "Danh sách",
    "core",
    "Danh sách dùng []; chỉ số bắt đầu từ 0; độ_dài và thêm là hàm dựng sẵn của Core.",
    "biến ds = [2, 4, 6]\nin(ds[1])\nin(độ_dài(ds))",
    "4\n3"
  ],
  [
    "16",
    "Từ điển",
    "core",
    "Dùng cặp khóa chuỗi và giá trị; truy cập theo khóa.",
    "biến hàng = {\"giá\": 20, \"số\": 3}\nin(hàng[\"giá\"] * hàng[\"số\"])",
    "60"
  ],
  [
    "17",
    "Vòng lặp cho",
    "core",
    "cho ... từ ... đến ... dùng cận cuối không bao gồm.",
    "cho i từ 0 đến 3 {\n    in(i)\n}",
    "0\n1\n2"
  ],
  [
    "18",
    "Logic và ngắt vòng lặp",
    "core",
    "và/and, hoặc/or, đúng/true, sai/false; dừng thoát vòng lặp, tiếp_tục bỏ lượt hiện tại.",
    "biến i = 0\ntrong_khi i < 5 {\n    i = i + 1\n    nếu i == 3 { dừng }\n    in(i)\n}",
    "1\n2"
  ],
  [
    "19",
    "Module chuẩn",
    "core",
    "nhập chỉ dùng module nằm trong allowlist của phiên bản Core. Không nhập đường dẫn tùy ý.",
    "nhập toan\nin(toan.uoc_chung_lon_nhat(24, 18))",
    "6"
  ],
  [
    "20",
    "Cấu trúc tệp và CLI",
    "core",
    "Tạo tệp UTF-8 .bhh hoặc .dcy; đuôi .dcy cần bản Core hỗ trợ. Các lệnh dưới là lệnh terminal, không phải mã nguồn ngôn ngữ.",
    "bhh run main.bhh\nbhh run main.dcy\nbhh --version\nbhh serve",
    ""
  ],
  [
    "21",
    "Thứ tự thực hiện",
    "web",
    "Phân biệt biểu thức có và không có ngoặc.",
    "in(2+3*4)\nin((2+3)*4)",
    "14\n20",
    "Tính 5+2*6 và (5+2)*6.",
    "in(5+2*6)\nin((5+2)*6)",
    "17\n42"
  ],
  [
    "22",
    "Số âm và trị tuyệt đối",
    "web",
    "Dấu trừ trước biểu thức đổi dấu; trị tuyệt đối luôn không âm.",
    "in(-(-8))\nin(trị_tuyệt_đối(-12))",
    "8\n12",
    "In đối của 9 và trị tuyệt đối của -15.",
    "in(-9)\nin(trị_tuyệt_đối(-15))",
    "-9\n15"
  ],
  [
    "23",
    "Số thực và làm tròn",
    "web",
    "Web dùng dấu chấm thập phân; làm_tròn theo Math.round.",
    "in(2.5*4)\nin(làm_tròn(7.6))",
    "10\n8",
    "Tính 1.5*6 và làm tròn 3.4.",
    "in(1.5*6)\nin(làm_tròn(3.4))",
    "9\n3"
  ],
  [
    "24",
    "So sánh bằng và khác",
    "web",
    "== so sánh; != kiểm tra khác; = dùng để gán.",
    "nếu 5 == 5 { in(1) }\nnếu 5 != 6 { in(2) }",
    "1\n2",
    "In 1 nếu 9 khác 8.",
    "nếu 9 != 8 { in(1) }",
    "1"
  ],
  [
    "25",
    "Điều kiện lồng nhau",
    "web",
    "Kiểm tra điều kiện tổng quát trước rồi tới điều kiện chi tiết.",
    "biến n = 12\nnếu n > 0 { nếu n%2 == 0 { in(\"Dương chẵn\") } }",
    "Dương chẵn",
    "Kiểm tra 7 dương lẻ.",
    "biến n = 7\nnếu n > 0 { nếu n%2 != 0 { in(\"Dương lẻ\") } }",
    "Dương lẻ"
  ],
  [
    "26",
    "Tìm số lớn nhất",
    "web",
    "So sánh hai giá trị và chọn nhánh phù hợp.",
    "biến a = 8\nbiến b = 12\nnếu a > b { in(a) } ngược_lại { in(b) }",
    "12",
    "Tìm số lớn hơn giữa 19 và 4.",
    "biến a = 19\nbiến b = 4\nnếu a > b { in(a) } ngược_lại { in(b) }",
    "19"
  ],
  [
    "27",
    "Đếm ngược",
    "web",
    "Giảm biến điều khiển để vòng lặp dừng.",
    "biến n = 3\ntrong_khi n > 0 { in(n); n = n-1 }",
    "3\n2\n1",
    "Đếm ngược 4 tới 1.",
    "biến n = 4\ntrong_khi n > 0 { in(n); n = n-1 }",
    "4\n3\n2\n1"
  ],
  [
    "28",
    "Đếm số chẵn",
    "web",
    "Tăng bộ đếm nếu số dư khi chia 2 bằng 0.",
    "biến i=1\nbiến dem=0\ntrong_khi i<=6 { nếu i%2==0 { dem=dem+1 } i=i+1 }\nin(dem)",
    "3",
    "Đếm số chẵn từ 1 đến 10.",
    "biến i=1\nbiến dem=0\ntrong_khi i<=10 { nếu i%2==0 { dem=dem+1 } i=i+1 }\nin(dem)",
    "5"
  ],
  [
    "29",
    "Bảng cửu chương",
    "web",
    "Nhân một số cố định với chỉ số chạy.",
    "biến i=1\ntrong_khi i<=4 { in(3*i); i=i+1 }",
    "3\n6\n9\n12",
    "In 4×1 tới 4×5.",
    "biến i=1\ntrong_khi i<=5 { in(4*i); i=i+1 }",
    "4\n8\n12\n16\n20"
  ],
  [
    "30",
    "Giai thừa",
    "web",
    "Bắt đầu tích bằng 1, nhân lần lượt từ 1 tới n.",
    "biến i=1\nbiến k=1\ntrong_khi i<=5 { k=k*i; i=i+1 }\nin(k)",
    "120",
    "Tính 6! bằng vòng lặp.",
    "biến i=1\nbiến k=1\ntrong_khi i<=6 { k=k*i; i=i+1 }\nin(k)",
    "720"
  ],
  [
    "31",
    "Fibonacci",
    "web",
    "Giữ hai số liên tiếp; dùng biến tạm trước khi gán lại.",
    "biến a=0\nbiến b=1\nbiến t=0\nbiến i=0\ntrong_khi i<5 { in(a); t=a+b; a=b; b=t; i=i+1 }",
    "0\n1\n1\n2\n3",
    "In 7 số đầu tiên.",
    "biến a=0\nbiến b=1\nbiến t=0\nbiến i=0\ntrong_khi i<7 { in(a); t=a+b; a=b; b=t; i=i+1 }",
    "0\n1\n1\n2\n3\n5\n8"
  ],
  [
    "32",
    "Ước chung lớn nhất",
    "web",
    "Euclid: lặp (a,b) ← (b,a%b) tới khi b=0.",
    "biến a=24\nbiến b=18\nbiến t=0\ntrong_khi b!=0 { t=a%b; a=b; b=t }\nin(a)",
    "6",
    "Tính UCLN của 84 và 30.",
    "biến a=84\nbiến b=30\nbiến t=0\ntrong_khi b!=0 { t=a%b; a=b; b=t }\nin(a)",
    "6"
  ],
  [
    "33",
    "Kiểm tra số nguyên tố",
    "web",
    "Với n≥2, thử các ước i tới khi i*i>n.",
    "biến n=13\nbiến i=2\nbiến hop=0\ntrong_khi i*i<=n { nếu n%i==0 { hop=1 } i=i+1 }\nnếu n<2 { in(0) } ngược_lại { nếu hop==0 { in(1) } ngược_lại { in(0) } }",
    "1",
    "Kiểm tra 15, in 0 nếu không nguyên tố.",
    "biến n=15\nbiến i=2\nbiến hop=0\ntrong_khi i*i<=n { nếu n%i==0 { hop=1 } i=i+1 }\nnếu n<2 { in(0) } ngược_lại { nếu hop==0 { in(1) } ngược_lại { in(0) } }",
    "0"
  ],
  [
    "34",
    "Diện tích và chu vi",
    "web",
    "Hình chữ nhật: diện tích dài×rộng; chu vi 2×(dài+rộng).",
    "biến d=8\nbiến r=3\nin(d*r)\nin(2*(d+r))",
    "24\n22",
    "Tính diện tích và chu vi hình 7×4.",
    "biến d=7\nbiến r=4\nin(d*r)\nin(2*(d+r))",
    "28\n22"
  ],
  [
    "35",
    "Đổi đơn vị nhiệt độ",
    "web",
    "F = C×9/5+32; đây là phép tính, không cần API.",
    "biến c=20\nin(c*9/5+32)",
    "68",
    "Đổi 30 độ C sang F.",
    "biến c=30\nin(c*9/5+32)",
    "86"
  ],
  [
    "36",
    "Dự án tính tiền hàng",
    "web",
    "Số lượng × đơn giá; giảm giá theo ngưỡng.",
    "biến sl=4\nbiến gia=25\nbiến tong=sl*gia\nnếu tong>=100 { tong=tong-10 }\nin(tong)",
    "90",
    "Mua 6 món giá 25, giảm 10 khi đủ 100.",
    "biến sl=6\nbiến gia=25\nbiến tong=sl*gia\nnếu tong>=100 { tong=tong-10 }\nin(tong)",
    "140"
  ],
  [
    "37",
    "Dự án quản lý ngân sách",
    "web",
    "Tính số tiền còn lại; không nhầm thu nhập với chi phí.",
    "biến thu=500\nbiến chi=350\nin(thu-chi)",
    "150",
    "Thu 800, chi 625, in số còn lại.",
    "biến thu=800\nbiến chi=625\nin(thu-chi)",
    "175"
  ],
  [
    "38",
    "Dự án tính tồn kho",
    "web",
    "Tồn cuối = tồn đầu + nhập - xuất; kiểm tra xuất vượt tồn.",
    "biến ton=30\nbiến nhap=20\nbiến xuat=18\nnếu xuat<=ton+nhap { in(ton+nhap-xuat) } ngược_lại { in(\"Thiếu hàng\") }",
    "32",
    "Tồn 10, nhập 5, xuất 20; báo thiếu.",
    "biến ton=10\nbiến nhap=5\nbiến xuat=20\nnếu xuat<=ton+nhap { in(ton+nhap-xuat) } ngược_lại { in(\"Thiếu hàng\") }",
    "Thiếu hàng"
  ],
  [
    "39",
    "Dự án xếp loại điểm",
    "web",
    "Xét ngưỡng cao trước, sau đó xét ngưỡng thấp.",
    "biến diem=8\nnếu diem>=8 { in(\"Tốt\") } ngược_lại { nếu diem>=5 { in(\"Đạt\") } ngược_lại { in(\"Chưa đạt\") } }",
    "Tốt",
    "Xếp loại điểm 6 theo cùng quy tắc.",
    "biến diem=6\nnếu diem>=8 { in(\"Tốt\") } ngược_lại { nếu diem>=5 { in(\"Đạt\") } ngược_lại { in(\"Chưa đạt\") } }",
    "Đạt"
  ],
  [
    "40",
    "Bài kiểm tra cơ bản",
    "web",
    "Vận dụng biến, toán tử, điều kiện và vòng lặp. Đầu ra chỉ là một ca kiểm thử.",
    "biến i=1\nbiến tong=0\ntrong_khi i<=4 { tong=tong+i*i; i=i+1 }\nin(tong)",
    "30",
    "Tính tổng bình phương từ 1 đến 5.",
    "biến i=1\nbiến tong=0\ntrong_khi i<=5 { tong=tong+i*i; i=i+1 }\nin(tong)",
    "55"
  ],
  [
    "41",
    "Kiểm tra Việt–Anh",
    "web",
    "Bí danh chỉ thay từ khóa, không thay nội dung chuỗi hay ghi chú.",
    "let n=3\nwhile n>0 { in(n); n=n-1 }\nin(\"let if\")",
    "3\n2\n1\nlet if",
    "Dùng const, let, if để in 12 khi tích 3×4 >=10.",
    "const a=3\nlet b=4\nif a*b>=10 { in(a*b) }",
    "12"
  ],
  [
    "42",
    "Kiểm tra tổng hợp Web",
    "web",
    "Kết hợp vòng lặp, số dư, điều kiện và bộ tích lũy.",
    "biến i=1\nbiến tong=0\ntrong_khi i<=8 { nếu i%2==0 { tong=tong+i } i=i+1 }\nin(tong)",
    "20",
    "Tính tổng số lẻ từ 1 đến 9.",
    "biến i=1\nbiến tong=0\ntrong_khi i<=9 { nếu i%2!=0 { tong=tong+i } i=i+1 }\nin(tong)",
    "25"
  ],
  [
    "43",
    "Hàm có nhiều tham số",
    "core",
    "Tách phép tính thành hàm; tham số nhận dữ liệu, trả_về trả kết quả.",
    "hàm diện_tích(d, r) {\n    trả_về d*r\n}\nin(diện_tích(8, 3))",
    "24"
  ],
  [
    "44",
    "Đệ quy",
    "core",
    "Hàm gọi lại chính nó; luôn đặt điều kiện dừng. Cần Core tương thích.",
    "hàm gt(n) {\n    nếu n <= 1 { trả_về 1 }\n    trả_về n*gt(n-1)\n}\nin(gt(5))",
    "120"
  ],
  [
    "45",
    "Cập nhật danh sách",
    "core",
    "Chỉ số từ 0, thêm phần tử bằng thêm. Chỉ chạy trên Core hỗ trợ danh sách.",
    "biến ds=[2,4]\nds[0]=3\nthêm(ds,6)\nin(độ_dài(ds))\nin(ds[0])",
    "3\n3"
  ],
  [
    "46",
    "Tìm kiếm tuyến tính",
    "core",
    "Duyệt từng phần tử, giữ chỉ số tìm được hoặc -1.",
    "biến ds=[4,7,9]\nbiến i=0\nbiến vitri=-1\ntrong_khi i<độ_dài(ds) {\n    nếu ds[i]==7 { vitri=i; dừng }\n    i=i+1\n}\nin(vitri)",
    "1"
  ],
  [
    "47",
    "Cấu trúc dữ liệu sản phẩm",
    "core",
    "Từ điển chứa trường giá và số lượng. Không phải cơ sở dữ liệu.",
    "biến sp={\"gia\":12,\"sl\":5}\nsp[\"sl\"]=6\nin(sp[\"gia\"]*sp[\"sl\"])",
    "72"
  ],
  [
    "48",
    "Logic ngắn mạch",
    "core",
    "Dùng và/or theo quy tắc đánh giá ngắn mạch; ví dụ này tránh chia cho 0.",
    "biến b=0\nnếu b != 0 và 10/b > 1 { in(1) } ngược_lại { in(0) }",
    "0"
  ],
  [
    "49",
    "Định dạng đầu ra",
    "core",
    "Thuộc tính màu/đậm là tính năng Core tùy phiên bản; đầu ra văn bản vẫn là Xin chào.",
    "in(\"Xin chào\", màu: \"#00FF88\", đậm: bật)",
    "Xin chào"
  ],
  [
    "50",
    "Dự án hóa đơn danh sách",
    "core",
    "Tách dữ liệu, duyệt danh sách, áp dụng quy tắc giảm giá và xuất kết quả. Đây là mẫu Core tham khảo.",
    "biến ds=[25,40,30]\nbiến tổng=0\ncho i từ 0 đến độ_dài(ds) { tổng=tổng+ds[i] }\nnếu tổng>=90 { tổng=tổng-10 }\nin(tổng)",
    "85"
  ]
];
