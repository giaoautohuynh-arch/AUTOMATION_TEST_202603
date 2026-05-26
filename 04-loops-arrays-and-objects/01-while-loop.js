let matKhauDung = "1234";
let maxLanThu = 3;
let solanNhap = 1;
let matKhauNhap;
while (solanNhap <= maxLanThu){
    console.log(`Lần nhập thứ ${solanNhap}`);
    if(matKhauNhap === matKhauDung){
        console.log("Đúng mật khẩu")
    } else if (matKhauNhap === "9999"){
 console.log("Sai mật khẩu")
} else {
    console.log("Sai mật khẩu")
}
solanNhap++;
}
if(matKhauNhap !== matKhauDung){
    console.log("Tài khoản bị khóa");
} else {
    console.log("Đăng nhập thành công");
}
