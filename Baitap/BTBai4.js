// Bài 1:
let apiResponse = {
    userId: 101,
    username: "neko_tester",
    email: null,
    isActive: true,  // Bug: phải là boolean, không phải string
    phone: "",
    role: "admin"
};
 
// Kiểm tra giá trị null hoặc "" (chuỗi rỗng)
let totalErros = 0;
for (let key in apiResponse){
    if(apiResponse[key] === null || apiResponse[key] === ""){
        console.log(`Cảnh báo: Giá trị trường ${key} rỗng`);
        totalErros++;
    }
// Kiểm tra key isActive có phải boolean hay không 
if(key === "isActive" && typeof apiResponse[key] !== "boolean"){
    console.log(`Trường ${key} không phải boolean`);
    totalErros++
}
}
console.log(`Tổng số lỗi: ${totalErros}`); // Đếm tổng số lỗi tìm được

// Bài 2:
let testedUrl = 0;
let testUrls = [
    { url: "/api/users", status: 200 },
    { url: "", status: null },
    { url: "/api/products", status: 200 },
    { url: "/api/orders", status: 500 },
    { url: "/api/reviews", status: 200 }
];
// Kiểm tra url và status có rỗng hay không
for (let testUrl of testUrls){
        if(testUrl.url === ""){
            console.log(`Cảnh báo: url: "${testUrl.url}", status: ${testUrl.status} rỗng`);
            continue;
        }
// Kiểm tra status === 500 -> in lỗi nghiêm trọng, dùng break dừng ngay
        if(testUrl.status === 500){
            testedUrl++;
            console.log(`Lỗi nghiêm trọng: url: ${testUrl.url}, status: ${testUrl.status}`);
          break;
        }
    //PASS
         else{
         console.log(`url: ${testUrl.url === "" ? '""' : testUrl.url}, status: ${testUrl.status} - PASS`);
         testedUrl++;
    }
}
console.log(`Tổng URL đã test được: ${testedUrl}`);




