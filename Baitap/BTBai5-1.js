////   Bài 1: Refactor hàm `taoPayloadDangNhap()`

   // Bối cảnh thực tế

   //Form đăng nhập ngoài đời thường rất bẩn:

   //- người dùng gõ thừa khoảng trắng
   //- role viết hoa viết thường lung tung
   //- checkbox `remember me` lúc thì là `true`, lúc là `""yes""`, lúc là `""on""`
   //- dev truyền object input vào nhiều nơi, chỉ cần sửa trực tiếp nhầm một lần là bug dây chuyền

/// Đề bài

//Viết hàm:

   //javascript
   //function taoPayloadDangNhap(formInput, options = {})

/// Bộ data test dùng để làm bài

//javascript
const loginOptions = {
    defaultRole: "guest",
    allowedRoles: ["admin", "tester", "viewer", "guest"],
    minPasswordLength: 8
};

const loginTestData = [
    {
        name: "Case 1 - Hợp lệ cơ bản",
        formInput: {
            username: "  Neko_Admin  ",
            password: "  12345678  ",
            role: " tester ",
            rememberMe: "yes",
            device: "  chrome-win11  "
        }
    },
    {
        name: "Case 2 - Role rỗng, phải dùng defaultRole",
        formInput: {
            username: "  guest_user  ",
            password: "  abcdefgh  ",
            role: "   ",
            rememberMe: "no",
            device: " firefox "
        }
    },
    {
        name: "Case 3 - Username rỗng",
        formInput: {
            username: "    ",
            password: "12345678",
            role: "tester",
            rememberMe: "yes",
            device: "chrome"
        }
    },
    {
        name: "Case 4 - Username có khoảng trắng ở giữa",
        formInput: {
            username: "neko admin",
            password: "12345678",
            role: "tester",
            rememberMe: "yes",
            device: "chrome"
        }
    },
    {
        name: "Case 5 - Password quá ngắn",
        formInput: {
            username: "valid_user",
            password: "123",
            role: "tester",
            rememberMe: true,
            device: "chrome"
        }
    },
    {
        name: "Case 6 - Role không hợp lệ",
        formInput: {
            username: "valid_user",
            password: "12345678",
            role: "manager",
            rememberMe: "on",
            device: "chrome"
        }
    },
    {
        name: "Case 7 - rememberMe là boolean true",
        formInput: {
            username: "admin01",
            password: "abcdefgh",
            role: "admin",
            rememberMe: true,
            device: "edge"
        }
    },
    {
        name: "Case 8 - rememberMe là chuỗi lạ",
        formInput: {
            username: "viewer01",
            password: "abcdefgh",
            role: "viewer",
            rememberMe: "maybe",
            device: "safari"
        }
    }
];


/// Khi làm với bộ data test này:

   //- `formInput` nhận `loginTestData[i].formInput`
   //- `options` nhận `loginOptions`
   //- Ví dụ gọi hàm: `taoPayloadDangNhap(loginTestData[0].formInput, loginOptions)`

/// Yêu cầu

  //1. Dùng object destructuring để lấy dữ liệu từ `formInput`.
  //2. Dùng object destructuring + default value để lấy dữ liệu từ `options`.
    //- Nếu `options.defaultRole` không có thì biến `defaultRole` nhận `""guest""`.
    //- Nếu `options.minPasswordLength` không có thì biến `minPasswordLength` nhận `8`.
    //- `""guest""` và `8` lấy theo `loginOptions` đã cho ở đầu bài, không phải tự nghĩ thêm.
    //- `allowedRoles` lấy thẳng từ `options.allowedRoles`, không tự thêm giá trị khác.
    //- Trong bộ data test hiện tại, `options` đã có đủ field nên 2 giá trị mặc định này có thể không chạy; chúng được giữ lại để bám đúng YC2.
  //3. Chuẩn hóa dữ liệu:
    //- `username` -> trim, chuyển về lowercase
    //- `password` -> trim
    //- `role` -> trim, lowercase
    //- `device` -> trim
    //- `rememberMe` -> chuyển về boolean
  //4. Kiểm tra hợp lệ:
    //- `username` không được rỗng
    //- `username` không được chứa khoảng trắng ở giữa
    //- `password` phải dài ít nhất `minPasswordLength`
    //- `role` phải nằm trong `allowedRoles`
  //5. Không được sửa trực tiếp `formInput` hoặc `options`.
  //6. Phải trả về object theo dạng:

      //```javascript
          //{
            //isValid: true,
            //payload: {
            //username: ""neko_admin"",
            //password: ""12345678"",
            //role: ""tester"",
            //rememberMe: true,
            //device: ""chrome-win11""
          //},
           //errors: []
        //}

//// GỈAI BÀI TẬP 1
function taoPayloadDangNhap(formInput, options = {}){
     let {username, password, role, rememberMe, device } = formInput;
     const { 
        defaultRole = "guest",
        allowedRoles,
        minPasswordLength = 8
     } = options
    const cleanPassword = password.trim();
    const cleanRole = role.trim().toLowerCase();
    const cleanDevice = device.trim();
        const cleanRememberMe = rememberMe === true ||
        rememberMe === "yes" ||
        rememberMe === "on";

    const errors =[];
        const cleanUserName = username.trim().toLowerCase();
    if (!cleanUserName){
         errors.push("User name không được rỗng");

    }
    if (cleanUserName.includes(" ")){
        errors.push("Không được chứa khoảng trắng ở giữa");
    }
    if (cleanPassword.length < minPasswordLength){
        errors.push("Password không hợp lệ");
    }
    if (!allowedRoles.includes(cleanRole)){
       errors.push("Role không hợp lệ");
    }

   
    return{

    isValid: errors.length === 0,
    payload: {
        username : cleanUserName,
        password : cleanPassword,
        role : cleanRole,
        remember : cleanRememberMe,
        device : cleanDevice,
    }, errors
    };
}

for (const item of loginTestData){
    const result = taoPayloadDangNhap (item.formInput, loginOptions);
    console.log(item.name);
    console.log(result);
}

