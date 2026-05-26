let apiResponse = {
    userId: 9999,
    userName: "neko_auto",
    role: "admin",
    isActive: "yes",
}
let danhsachAPI = Object.keys(apiResponse);
console.log(danhsachAPI);
console.log(Object.hasOwn(apiResponse, "userId") && Object.hasOwn(apiResponse, "email") && Object.hasOwn(apiResponse, "role"));
if(typeof apiResponse.isActive === "boolean"){
    console.log("isActive là boolean");
} else{
    console.log("isActive không phải boolean");
}
let danhSachValue = Object.values(apiResponse);
console.log(danhSachValue.includes("admin"));