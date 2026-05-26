let danhSachUrl = ["/login", "/dashboard", "/profile"];
for (let url of danhSachUrl){
    console.log(`Đang kiểm tra: ${url}`);
}
let products = [
    { ten: "iphone", gia: 200000},
    { ten: "airpods", gia: 300000},
    { ten: "macbook", gia: 100000},
];
for (let product of products){
   for (let key in product){
    console.log(`${key} : ${product[key]}`);
}
console.log("---");
}
//tìm sản phẩm hết hàng đầu tiên
let sanPhams = [
    { ten: "iphone", conHang: true},
    { ten: "airpods", conHang: false},
    { ten: "macbook", conHang: true},
];
for(let sanPham of sanPhams){
        if(sanPham.conHang === false){ //hoặc dùng if(!sanPham.conHang)
            console.log(`Sản phẩm ${sanPham.ten} đã hết hàng đầu tiên`);
            break;}}
        
 //bỏ qua sản phẩm hết hàng, in ra sản phẩm còn hàng
 for(let sanPham of sanPhams){
            if(sanPham.conHang === false){
            continue;
        }       console.log(`Sản phẩm còn hàng: ${sanPham.ten}`);

    }
// dùng includes, và continue trong array -> bỏ qua field nhạy cảm dựa trên array fieldAndi -> in ra key và value hợp lệ
let userInfo ={
    ten: "neko",
    email: "neko@gmail.com",
    password: "abc123",
    role: "admin",
};
let fieldAndi = ["password"];
for (let password in userInfo){
    if(fieldAndi.includes(password) === true){
        continue;
    } console.log(`${password} : ${userInfo[password]}`);
}
//hoặc
for(let truong in userInfo){
    if(fieldAndi.includes(truong)){
        continue;
    }
    console.log(`${truong} : ${userInfo[truong]}`);
}
//ví dụ
// Mình đang test trang TIKI, lấy được danh sách giá 6 sản phẩm. Yêu cầu:
// lọc ra những sản phẩm có giá lớn 100k và đếm xem có bao nhiêu sản phẩm là sp vip
let danhSachGia = [5000, 120000, 80000, 30000, 25000, 50000];

//Yêu cầu
// tạo 1 array rỗng danhSachVip
/// Nếu giá > 100000 thì ta cho sản phẩm vào danh sách vip
// và làm tiếp yêu cầu đề bài, là in ra danh sách vip và số lượng.

let danhSachVip = [];
for (let gia of danhSachGia){
    if (gia > 100000){
        danhSachVip.push(gia);
}}
console.log("Danh sách VIP:", danhSachVip);
console.log("Số lượng sản phẩm VIP:", danhSachVip.length);
