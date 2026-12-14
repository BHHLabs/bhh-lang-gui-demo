"use strict";
// Original public math curriculum; numeric expected answers checked against Web Runtime.
globalThis.DCYMathLessons = [
  {
    "category": "Số học",
    "title": "Cộng",
    "example": "2+3",
    "expected": 5,
    "exercise": "7+8",
    "answer": 15,
    "description": "Cộng các số hạng.",
    "id": 1
  },
  {
    "category": "Số học",
    "title": "Trừ",
    "example": "9−4",
    "expected": 5,
    "exercise": "20−7",
    "answer": 13,
    "description": "Ký hiệu − và - đều dùng được.",
    "id": 2
  },
  {
    "category": "Số học",
    "title": "Nhân",
    "example": "6×7",
    "expected": 42,
    "exercise": "8×9",
    "answer": 72,
    "description": "Ký hiệu × tương đương *.",
    "id": 3
  },
  {
    "category": "Số học",
    "title": "Chia",
    "example": "36÷6",
    "expected": 6,
    "exercise": "81÷9",
    "answer": 9,
    "description": "Mẫu số phải khác 0.",
    "id": 4
  },
  {
    "category": "Số học",
    "title": "Chia dư",
    "example": "17%5",
    "expected": 2,
    "exercise": "29%6",
    "answer": 5,
    "description": "% là chia dư, không phải phần trăm.",
    "id": 5
  },
  {
    "category": "Số học",
    "title": "Thứ tự phép toán",
    "example": "2+3×4",
    "expected": 14,
    "exercise": "5+2×6",
    "answer": 17,
    "description": "Nhân chia trước cộng trừ.",
    "id": 6
  },
  {
    "category": "Số học",
    "title": "Dấu ngoặc",
    "example": "(2+3)×4",
    "expected": 20,
    "exercise": "(5+2)×6",
    "answer": 42,
    "description": "Ngoặc thay đổi thứ tự tính.",
    "id": 7
  },
  {
    "category": "Số học",
    "title": "Số âm",
    "example": "−8+3",
    "expected": -5,
    "exercise": "−9−4",
    "answer": -13,
    "description": "Số âm có dấu trừ phía trước.",
    "id": 8
  },
  {
    "category": "Số học",
    "title": "Trị tuyệt đối",
    "example": "abs(−12)",
    "expected": 12,
    "exercise": "trị_tuyệt_đối(−19)",
    "answer": 19,
    "description": "Khoảng cách tới 0 không âm.",
    "id": 9
  },
  {
    "category": "Số học",
    "title": "Ước chung lớn nhất",
    "example": "ucln(84,30)",
    "expected": 6,
    "exercise": "gcd(48,18)",
    "answer": 6,
    "description": "UCLN dùng hai số nguyên an toàn.",
    "id": 10
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Bình phương",
    "example": "7²",
    "expected": 49,
    "exercise": "9²",
    "answer": 81,
    "description": "Bình phương là nhân số đó với chính nó.",
    "id": 11
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Lập phương",
    "example": "3³",
    "expected": 27,
    "exercise": "4³",
    "answer": 64,
    "description": "Lập phương là tích ba thừa số bằng nhau.",
    "id": 12
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Số mũ nhiều chữ số",
    "example": "2¹⁰",
    "expected": 1024,
    "exercise": "2⁸",
    "answer": 256,
    "description": "Số mũ Unicode tối đa bốn chữ số.",
    "id": 13
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Lũy thừa phải",
    "example": "2^3^2",
    "expected": 512,
    "exercise": "3^2^2",
    "answer": 81,
    "description": "Tính lũy thừa bên phải trước.",
    "id": 14
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Mũ âm",
    "example": "2^(−3)",
    "expected": 0.125,
    "exercise": "4^(−2)",
    "answer": 0.0625,
    "description": "Mũ âm cho nghịch đảo của lũy thừa.",
    "id": 15
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Dấu trừ và số mũ",
    "example": "−2^2",
    "expected": -4,
    "exercise": "(−3)^2",
    "answer": 9,
    "description": "Ngoặc phân biệt bình phương số âm với đổi dấu.",
    "id": 16
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Căn bậc hai",
    "example": "√81",
    "expected": 9,
    "exercise": "√144",
    "answer": 12,
    "description": "Căn chính của số không âm.",
    "id": 17
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Căn bậc ba",
    "example": "∛27",
    "expected": 3,
    "exercise": "∛125",
    "answer": 5,
    "description": "Căn bậc ba có thể nhận số âm.",
    "id": 18
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Hàm lũy thừa",
    "example": "pow(3,4)",
    "expected": 81,
    "exercise": "lũy_thừa(5,3)",
    "answer": 125,
    "description": "Dùng hàm hai đối số.",
    "id": 19
  },
  {
    "category": "Lũy thừa và căn",
    "title": "Giai thừa",
    "example": "5!",
    "expected": 120,
    "exercise": "6!",
    "answer": 720,
    "description": "Tích các số nguyên từ 1 tới n; 0! = 1.",
    "id": 20
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Phân số",
    "example": "1/4+1/2",
    "expected": 0.75,
    "exercise": "1/8+3/8",
    "answer": 0.5,
    "description": "Web tính số dấu phẩy động, không lưu phân số chính xác.",
    "id": 21
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Tỷ lệ phần trăm",
    "example": "percent(25)",
    "expected": 0.25,
    "exercise": "phần_trăm(75)",
    "answer": 0.75,
    "description": "Dùng hàm percent, không viết 25%.",
    "id": 22
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Giảm giá",
    "example": "200×(1−percent(15))",
    "expected": 170,
    "exercise": "500×(1−percent(20))",
    "answer": 400,
    "description": "Giá sau giảm bằng giá gốc nhân phần còn lại.",
    "id": 23
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Tăng giá",
    "example": "100×(1+percent(8))",
    "expected": 108,
    "exercise": "200×(1+percent(10))",
    "answer": 220,
    "description": "Tăng theo tỷ lệ của giá gốc.",
    "id": 24
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Trung bình hai số",
    "example": "(12+18)/2",
    "expected": 15,
    "exercise": "(7+13)/2",
    "answer": 10,
    "description": "Tổng chia số lượng.",
    "id": 25
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Giá trị nhỏ nhất",
    "example": "min(3,8)",
    "expected": 3,
    "exercise": "nhỏ_nhất(−4,2)",
    "answer": -4,
    "description": "Hàm min nhận hai đối số.",
    "id": 26
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Giá trị lớn nhất",
    "example": "max(3,8)",
    "expected": 8,
    "exercise": "lớn_nhất(−4,2)",
    "answer": 2,
    "description": "Hàm max nhận hai đối số.",
    "id": 27
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Làm tròn",
    "example": "round(7.6)",
    "expected": 8,
    "exercise": "làm_tròn(4.2)",
    "answer": 4,
    "description": "Theo quy tắc Math.round của Web.",
    "id": 28
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Phương trình bậc nhất",
    "example": "(11−3)/2",
    "expected": 4,
    "exercise": "(17−2)/3",
    "answer": 5,
    "description": "Với ax+b=c, x=(c−b)/a nếu a khác 0.",
    "id": 29
  },
  {
    "category": "Phân số, phần trăm và đại số",
    "title": "Nghiệm phương trình bậc hai",
    "example": "(5+√(25−24))/2",
    "expected": 3,
    "exercise": "(7−√(49−40))/2",
    "answer": 2,
    "description": "Áp dụng công thức nghiệm với biệt thức không âm.",
    "id": 30
  },
  {
    "category": "Hình học",
    "title": "Chu vi hình vuông",
    "example": "4×6",
    "expected": 24,
    "exercise": "4×9",
    "answer": 36,
    "description": "Bốn cạnh bằng nhau.",
    "id": 31
  },
  {
    "category": "Hình học",
    "title": "Diện tích hình vuông",
    "example": "6²",
    "expected": 36,
    "exercise": "11²",
    "answer": 121,
    "description": "Bình phương độ dài cạnh.",
    "id": 32
  },
  {
    "category": "Hình học",
    "title": "Diện tích hình chữ nhật",
    "example": "8×5",
    "expected": 40,
    "exercise": "12×7",
    "answer": 84,
    "description": "Dài nhân rộng.",
    "id": 33
  },
  {
    "category": "Hình học",
    "title": "Chu vi hình chữ nhật",
    "example": "2×(8+5)",
    "expected": 26,
    "exercise": "2×(12+7)",
    "answer": 38,
    "description": "Hai lần tổng dài và rộng.",
    "id": 34
  },
  {
    "category": "Hình học",
    "title": "Diện tích tam giác",
    "example": "8×5/2",
    "expected": 20,
    "exercise": "10×6/2",
    "answer": 30,
    "description": "Đáy nhân chiều cao chia hai.",
    "id": 35
  },
  {
    "category": "Hình học",
    "title": "Diện tích hình thang",
    "example": "(6+10)×4/2",
    "expected": 32,
    "exercise": "(8+12)×5/2",
    "answer": 50,
    "description": "Tổng hai đáy nhân chiều cao chia hai.",
    "id": 36
  },
  {
    "category": "Hình học",
    "title": "Chu vi đường tròn",
    "example": "2×π×5",
    "expected": 31.41592653589793,
    "exercise": "2×π×3",
    "answer": 18.84955592153876,
    "description": "Công thức 2πr.",
    "id": 37
  },
  {
    "category": "Hình học",
    "title": "Diện tích hình tròn",
    "example": "π×5²",
    "expected": 78.53981633974483,
    "exercise": "π×4²",
    "answer": 50.26548245743669,
    "description": "Công thức πr².",
    "id": 38
  },
  {
    "category": "Hình học",
    "title": "Định lý Pythagoras",
    "example": "√(3²+4²)",
    "expected": 5,
    "exercise": "√(5²+12²)",
    "answer": 13,
    "description": "Cạnh huyền của tam giác vuông.",
    "id": 39
  },
  {
    "category": "Hình học",
    "title": "Thể tích hình hộp",
    "example": "3×4×5",
    "expected": 60,
    "exercise": "2×6×7",
    "answer": 84,
    "description": "Dài nhân rộng nhân cao.",
    "id": 40
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Đổi độ sang radian",
    "example": "radian(180)",
    "expected": 3.141592653589793,
    "exercise": "radian(90)",
    "answer": 1.5707963267948966,
    "description": "Các hàm lượng giác dùng radian.",
    "id": 41
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Sin góc",
    "example": "sin(radian(30))",
    "expected": 0.5,
    "exercise": "sin(radian(90))",
    "answer": 1,
    "description": "Sin nhận góc radian.",
    "id": 42
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Cos góc",
    "example": "cos(radian(60))",
    "expected": 0.5,
    "exercise": "cos(radian(0))",
    "answer": 1,
    "description": "Cos nhận góc radian.",
    "id": 43
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Tang góc",
    "example": "tan(radian(45))",
    "expected": 1,
    "exercise": "tan(radian(0))",
    "answer": 0,
    "description": "Tránh điểm kỳ dị như 90°.",
    "id": 44
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Logarit tự nhiên",
    "example": "ln(1)",
    "expected": 0,
    "exercise": "ln(exp(2))",
    "answer": 2,
    "description": "Logarit tự nhiên có cơ số e.",
    "id": 45
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Logarit cơ số 10",
    "example": "log10(1000)",
    "expected": 3,
    "exercise": "log10(100)",
    "answer": 2,
    "description": "Đối số phải dương.",
    "id": 46
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Giá trị hàm tuyến tính",
    "example": "2×3+1",
    "expected": 7,
    "exercise": "3×4−2",
    "answer": 10,
    "description": "Thay x bằng giá trị cho trước trong ax+b.",
    "id": 47
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Giá trị hàm bậc hai",
    "example": "3²+2×3+1",
    "expected": 16,
    "exercise": "4²−4×4+4",
    "answer": 4,
    "description": "Thay x trong biểu thức bậc hai.",
    "id": 48
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Xác suất đơn giản",
    "example": "3/10",
    "expected": 0.3,
    "exercise": "2/8",
    "answer": 0.25,
    "description": "Số kết quả thuận lợi chia số kết quả đồng khả năng.",
    "id": 49
  },
  {
    "category": "Lượng giác, hàm số và thống kê",
    "title": "Trung bình và phương sai",
    "example": "((2−4)²+(4−4)²+(6−4)²)/3",
    "expected": 2.6666666666666665,
    "exercise": "((1−3)²+(3−3)²+(5−3)²)/3",
    "answer": 2.6666666666666665,
    "description": "Phương sai tổng thể: trung bình bình phương độ lệch.",
    "id": 50
  }
];
