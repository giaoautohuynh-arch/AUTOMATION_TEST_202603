//Bài 1:
const Price = " 1.000.000 đ " ;
const basePrice = Number(Price.trim().replace(/\./g, "").replace(" đ", "").trim()) ;
const discountRate = 20;
const priceDiscount = " 800.000 đ " ;
const discountedPrice = basePrice * (100 - discountRate)/100;
console.log(discountedPrice);

//Bài 2:
let tenSanPham = "   macbook pro m3   ";
let productName = tenSanPham.trim().toUpperCase().trim();
let giaGoc = "Price: 30,000,000 vnđ";
let basePrice2 = Number(giaGoc.replace("Price:","").replace("vnđ","").replace(/\,/g,"").trim());
let soLuong = "Sl: 2 máy";
let amount = Number(soLuong.replace("Sl:", "").replace("máy","").trim());
let maGiamGia = "DISCOUNT CODE: 10% OFF";
let discount = maGiamGia.trim().replace("DISCOUNT CODE:","").replace("OFF", "");
let total = basePrice2 * amount;
let soTienGiam = (total*10)/ 100;
let subTotal = total - soTienGiam;
console.log(`HÓA ĐƠN THANH TOÁN - ID:#0002 \nSản phẩm: ${productName} \nĐơn giá: ${basePrice2} \nSố lượng: ${amount} \nTổng tiền (Gốc): ${total} \nGiảm Giá: ${discount} \nTHÀNH TIỀN: ${subTotal.toLocaleString('vi-VN')} VNĐ`);