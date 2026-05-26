///FILTER
// //lọc giá nhỏ hơn 200000
const sanPhamUI = [
    { ten: "Chuột", gia: 150000, tonKho: true },
    { ten: "Bàn phím", gia: 500000, tonKho: false },
    { ten: "Màn hình", gia: 3000000, tonKho: true },
    { ten: "Tai nghe", gia: 200000, tonKho: true },

];
const sanPhamFilter = sanPhamUI.filter((sanPham) => {
return sanPham.gia < 200000 && sanPham.tonKho === true
})
console.log(sanPhamFilter);

/// FIND
//tìm phần tử có role là admin
const users = [
    { id: 1, ten: "neko", role: "admin"},
    { id: 2, ten: "mew", role: "tester"},
    { id: 3, ten: "Cat", role: "tester"},
];
const userFindRole = users.find((userRole) => {
return userRole.role === "admin"
})
console.log(userFindRole); 


//// DESTRUCTURING

//BÀI TẬP
//Ví dụ dữ liệu đầu vào
//Khi chạy automation test, ta nhận được một danh sách kết quả như sau:
const testRuns = [
    [
        " login smoke ",
        { browser: " chormium ", env: " staging "},
        " PASS ",
    ],
    [
        " checkout payment ",
        { browser: " firefox ", env: " pro "},
        " FAIL ",
    ],
    [
        " search product ",
        { browser: " webkit ", env: " staging "},
        " PASS ",
    ],
    [" ", { browser: " chromium ", env: " dev " }, " PASS "]
];
// Bài toán
// Viết hàm taoBaoCaoTest(testRuns) để tạo báo cáo từ danh sách kết quả test.

// Yêu cầu
//- Dùng destructuring để bóc tách từng phần tử trong mảng
//- Gợi ý:
//  const [rawTestName, { browser, env }, rawStatus] = item
// tương ứng testName, meta, status
// RULE:
// Nếu testName: rỗng thì tăng invalid và bỏ qua dòng đó
// Nếu status ko phải PASS hoặc FAIL thì tăng invalid và bỏ qua
// Nếu dữ liệu hợp lệ:
// + Tạo chuỗi dạng testName - browser - env (ví dụ login smoke - chromium - staging)
// + Nếu PASS thì đưa vào mảng passed
// + Nếu FAIL thì đưa vào mảng failed
// Kết quả mong đợi
// Hàm cần trả về dữ liệu theo dạng:
// (
//  totalValid: 3,
//  invalid: 3.
//  passed: [
//    "login smoke - chromium - staging"
//    "search product - webkit - staging"
//  ].
//  failed: [
//  "checkout payment - firefox - prod"
//  ]
//}
//)
function taoBaoCaoTest(testRuns){
let invalid = 0;
const passed = [];
const failed = [];

for (const item of testRuns){
const [rawTestName, { browser, env }, rawStatus] = item;
const testName = rawTestName.trim();
const cleanBrowser = browser.trim();
const cleanEnv = env.trim();
const status = rawStatus.trim().toUpperCase();
if ( testName === ""){
    invalid++;
    continue;
}
 if ( status !== "PASS" && status !== "FAIL"){
    invalid++;
    continue;
 }
const reportItem = `${testName} - ${cleanBrowser} - ${cleanEnv}`;
if (status === "PASS"){
    passed.push(reportItem);
} else{
    failed.push(reportItem);
}
}
return{
    totalValid: passed.length + failed.length,
    invalid: invalid,
    passed: passed,
    failed: failed,
};
}

const report = taoBaoCaoTest(testRuns);
console.log(report);

//// SPREAD
// Bài toán
// Cho dữ liệu đầu vào như sau:

// Cấu hình mặc định của bài tập
const configMacDinhBaiTap = {
  baseUrl: "https://staging.neko.vn", // Địa chỉ mặc định đang trỏ tới môi trường staging
  timeout: 30000, // Thời gian chờ tối đa là 30 giây
  headless: true, // Chạy trình duyệt ở chế độ không hiển thị giao diện
  retries: 2, // Số lần thử lại khi có lỗi
};

// Cấu hình dùng để ghi đè một số giá trị mặc định
const configGhiDe = {
  timeout: 10000,
  headless: false,
};

// Danh sách tag mặc định
const tagsMacDinh = [" smoke  ", "  login "];

// Danh sách tag cần thêm
const tagsThem = ["  checkout  ", "  smoke  ", "  regression "];

// Mảng thời gian phản hồi
const tocDoPhanHoi = [1200, 3400, 800, 1500];

// Tên suite thô, chưa được làm sạch
const tenSuiteRaw = "  Payment  Flow  ";
// Yêu cầu
// Viết hàm taoCauHinhChayTest().
// - Dùng object spread để tạo configCuoi từ configMacDinhBaiTap và configGhiDe.
// - Dùng array spread để gộp tagsMacDinh và tagsThem thành một mảng mới.
// - Sau đó xử lý mảng mới bằng cách loại bỏ tag rỗng và chuyển về chữ thường, và có thể xử lý tag trùng (dùng includes)
// - Làm sạch tenSuiteRaw.
// - Nếu tenSuiteRaw rỗng thì dùng giá trị mặc định là "unknown-suite".
// - Tìm thời gian phản hồi lớn nhất bằng spread với Math.max.
// - Trả về object có dạng sau:

// Kết quả mong đợi
// {
//   suiteName: "Payment Flow",
//   config: {
//     baseUrl: "https://staging.neko.vn", // Địa chỉ mặc định đang trỏ tới môi trường staging
//     timeout: 10000, // Thời gian chờ tối đa là 30 giây
//     headless: false, // Chạy trình duyệt ở chế độ không hiển thị giao diện
//     retries: 2,
//   },
//   tags: ["smoke", "login", "checkout", "regression"],
//   slowestRespone: 3400
// }
function taoCauHinhChayTest(){
const configCuoi = {
    ...configMacDinhBaiTap,
    ...configGhiDe
};

const tagsGop = [...tagsMacDinh,...tagsThem];
const uniqueTags = [];
for (const tag of tagsGop){
    let cleanTag = tag.trim().toLowerCase();
    if (cleanTag === ""){
        continue;
    }
    if(!uniqueTags.includes(cleanTag)){
        uniqueTags.push(cleanTag);
    }
}
const tenSuite = tenSuiteRaw.trim() || "unknown-suite";
const maxTimeResponse = Math.max(...tocDoPhanHoi);

return{
SuitName: tenSuite,
config: configCuoi,
tags: uniqueTags,
slowestResponse: maxTimeResponse,

};
}
console.log(taoCauHinhChayTest());
