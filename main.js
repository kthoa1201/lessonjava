// var fullName = 'Tran Thi Kim Thoa';
// var age = 19;
// alert(fullName);
// alert(age);
// console.log(fullName)
// confirm('Xac nhan ban du tuoi');
// prompt('Nhap tuoi cua ban');
// setTimeout(function () {
//     alert('Thong bao sau 1s');
// }, 1000);
// setInterval(function () {
//     console.log('Thong bao sau moi 1s');
// }, 1000);
// var: cú pháp cũ, ít dùng nữa, có phạm vi hàm.
// let: cú pháp mới, khai báo biến có thể thay đổi, phạm vi trong block { }.
// const: cú pháp mới, khai báo hằng số, không đổi, cũng có phạm vi trong block { }

// Hiển thị thông báo
// alert('Hi JavaScipt basic');

//Khai báo biến
// var fullName = 'Trần Thị Kim Thoa';
// var age = 19;
// Gọi hàm thông báo
// alert(fullName);
// alert(age);
/*Nếu không có dấu ; thì code vẫn chạy bình thường nhưng sẽ không để
lên cùng một dòng lệnh*/

// var fullName = 'Trần Thị Kim Thoa'

// console.log('Đây là 1 dòng log') //Hiển thị thông báo bên dòng log
// console.error(fullName) để báo lỗi

// confirm('Xác nhận bạn đủ tủi!')

// setTimeout(function() {
//     alert('Thông báo')
// }, 1000)//Cho đoạn code hoạt động khoản bao nhiêu mili giây, 1000=1s

// setInterval(function() {
//     console.log('Đây là log' + Math.random)
// }, 1000)//Chạy một đoạn code ở khoảng thời gian liên tục

// //Toán tử số học=========================
// var a = 1 * 2;
// console.log(a)
//Toán tử số học
//+ ,- ,* ,/ ,** ,++ ,--
// var a = 8;
// var b = 2;
// var c = a + b;
// console.log(c);

// //Toán tử gán
// var fullName = 'Trần Thị Kim Thoa'
//Toán tử gán
// var a = 1;

// //Toán tử so sánh
// var a = 1;
// var b = 2;
// if (a == b){
//     alert('Sai');
// }

// //Toán tử logic
// var a = 1;
// var b = 2;
// if (a > 0 && b > 0){
//     alert('a & b lớn hơn 0');
// }

//Toán tử chuỗi
//vd1
// var firstName = 'Thoa'
// var lastName = 'Trần'
// console.log(firstName + '' + lastName)
// //vd 2
// var name = 'Thoa' <=> //var = name + 'Trần'
// name += ' Trần'

/**
Toán tử so sánh ------------------==============================================
var a = 1
var b = 2
if(a >= b){
    console.log('Điều kiện đúng!');
}
else{
    console.log('Điều kiện sai!');
}

Toán tử so sánh 2
*===: so sánh bằng tuyệt đối nó so sánh cả datatype và values
*!==: so sánh bằng tuyệt đối nó so sánh cả datatype và values
var a = '1';
var b = 1;

console.log(a === b) ==> sẽ trả giá trị false con == sẽ trả giá trị true
ngược lại !== và != cũng vậy vì == và != chỉ quan tâm đến values còn 2 cái kia
nó quan tâm đến cả values và datatype
**/


/**=============================================
Kiểu dữ liệu Boolean
var issSucess = true;
console.log(issSucess);

var a = 1;
var b = 2;
var issSucess = a > b;
console.log(issSucess);
**/

/**----================================================
 * Câu điều kiện if - else
 * if () {
    console.log('Điều kiện đúng')
} else {
    console.log('Điều kiện sai')
}
 */

/** 6 giá trị luôn trả về là false
 * 0
 * false
 * ''-""
 * underfined
 * naN
 * null
 *///==============================================================

/**
 * Toán tử logic
* 1. && - and
 * 2. || - or
 * 3. ! - not
vd 1:
   var a = 1;
   var b = 2;
   var c = 3;

   if (a > 0 && b > 0 && c > 0) {
       console.log('Điều kện đúng!');
   }

vd 2:
   var a = 1;
   var b = 2;
   var c = 3;

   if (a > 0 || b < 0 || c = 0) {
       console.log('Điều kện đúng!');
   }

vd 3:
   var a = 1;
   var b = 2;
   var c = 3;

   if (!(a < 0)) {
    console.log('Điều kện đúng!');
   }
*/

//Kiểu dữ liệu trong java
/*
 1. Kiểu dữ liệu nguyên thủy
    - Number
        var a = 1;
        var b = 1.5;

        ---------Kiểm tra kiểu dữ liệu
        console.log(typeof Number)

    - String
        var fullName = 'Trần Thị Kim Thoa' hoặc "Trần Thị Kim Thoa"
        var fullName = 'Trần \'Thoa' hoặc 'Kim "Thoa'
     console.log(typeof fullName)

    - Boolean
        var issSucces = true hoặc false;
console.log(typeof issSucces)

    - Undefined
        var age; không gán giá trị cho age thì gọi là undefined
    - Null
        var isNull = null; //Nothing

        ---------Kiểm tra kiểu dữ liệu
        console.log(typeof Null)------Nó sẽ là kiểu object
    - Symbol
        var id = symbol('id'); có đặc tính là unique
        var id2 = symbol('id'); unique

2. Dữ liệu phức tạp
    - Function
        var myFunction = function(){
        alert('Hi. Xin chào các bạn!)
        };

        myFunction();
    - Object
        var myObject ={-----Cần định nghĩa key
            name: 'Trần Thị Kim Thoa',
            age: 19,
            adress: 'TG'
            myFunction: Funtion () {

            }
        };
        console.log('myObject', myObject);
        ============================================================
        var myArray = [---------không cần định nghĩa key
            'JavaScipt',
            'PHP',
            'Ruby'
        ];
        console.log(myArray)
 */

//Toán tử so sánh
/**
 * ===: so sánh bằng giá trị
 * !=: so sánh không bằng giá trị
 */

//Truthy và Falsy
/**
 Truthy - to bool is true
Bất cứ giá trị nào trong Javascript khi chuyển đổi sang kiểu dữ liệu boolean mà có giá trị true thì ta gọi giá trị đó là Truthy.

Các giá trị 1, ['BMW'], { name: 'Miu' } và 'hi' được đề cập trong ví dụ dưới đây là Truthy vì khi chuyển sang Boolean ta nhận được giá trị true.

Ví dụ:

console.log(Boolean(1)) // true
console.log(Boolean(['BMW'])) // true
console.log(Boolean({ name: 'Miu' })) // true

console.log(!!'hi') // true
!! là gì? Đơn giản thôi. Toán tử ! là toán tử not (phủ định) nên !! là 2 lần phủ định, mà 2 lần phủ định lại trở thành "khẳng định". Trong Javascript thì đây là một "tip" để convert (chuyển đổi) mọi kiểu dữ liệu khác sang Boolean.

Ví dụ:

console.log(!!1) // true
console.log(!!'f8') // true
console.log(!!['Mercedes']) // true
Thêm !! phía trước các giá trị truthy sẽ luôn trả về true.

Falsy - to bool is false
Bất cứ giá trị nào trong Javascript khi chuyển đổi sang kiểu dữ liệu boolean mà có giá trị false thì ta gọi giá trị đó là Falsy.

Trong Javascript có 6 giá trị sau được coi là Falsy:

- false
- 0 (số không)
- '' or "" (chuỗi rỗng)
- null
- undefined
- NaN
Ví dụ:

console.log(!!false) // false
console.log(!!0) // false
console.log(!!'') // false
console.log(!!null) // false
console.log(!!undefined) // false
console.log(!!NaN) // false
 */
//==================================
/**
 * Hàm
    - Là một khối mã (code) được thiết kế để
    thực hiện một nhiệm vụ cụ thể.
 *Loại hàm
    - Built-in function: hàm có sẵn trong JS
    - User-defined function: hàm do người dùng định nghĩa
 *Tính chất
    - Không thực thi khi được định nghĩa
    - Phải được gọi (call) để thực thi
    - Có thể nhận tham số (parameters)
    - Có thể trả về một giá trị (return)
 */
//Tạo hàm
// function showDialog() {
//     alert('Hi! Xin chào các bạn')
// }
// showDialog() //Gọi hàm
//==============================================
/**
 * Tham số
    - Định nghĩa: tham là giá trị có thể truỳen vào hàm khi gọi hàm
    - Kiểu dữ liệu của tham số: mọi kiểu dữ liệu
    - Tính private: chỉ sử dụng được trong hàm
    - 1 tham số
    - Nhiều tham số
 * Truyền tham số
    - 1 tham số
    - Nhiều tham số
 * Arguments
    - Đối tượng arguments
    - Giới thiệu về vòng lặp for...of
 */
// function writeLog(message, message2) { //1 tham số
//     console.log(message)
//     console.log(message2)
// }
// writeLog('Hello F8') //Truyền 1 tham số
// function writeLog() {
//     var myString = '';
//     for (var param of arguments) {
//         myString += `${param} - `
//     }
//     console.log(myString)
// }
// writeLog('Hello F8', 'Xin chào các bạn', 'Học JS cơ bản')
//===========================================

//return trong hàm
/*
    function cong(a, b) {
        return a + b;
    }
    var result = cong(2, 8);
    console.log(result);
*/
//===========================================
/* Khi function đặt trùng tên*/
/*
    function showMessage() {
        console.log('Message 1')
    }
    function showMessage() {
        console.log('Message 2')
    }
    showMessage(); //function sẽ lấy hàm cuối cùng định nghĩa
*/
/* Khai báo biến trong hàm*/
/*
    function showMessage() {
    var fullName = 'Thoa Tran';
    console.log(fullName)
}*/
/* Định nghĩa trong hàm*/
/*
    function showMessage() {
    function showMessage2() {
        console.log('Message 2')
    }
        showMessage2();
}
    showMessage();
*/
//===========================================
//Các loại function
/*
    - Declaration function
    - Expression function
    - Arrow function
*/
//Declaration function
function showMessage() {
    console.log('Declaration function')
}
//Expression function
var showMessage2 = function () {
    console.log('Expression function')
}
showMessage();
//===========================================
//Chuỗi trong JS
/*
1. Tạo chuỗi
    - Các cách tạo chuỗi
    - Nên dung dấu nháy đơn
    - Kiểm tra độ dài chuỗi
*/
// var fullName = 'Thoa Tran';
// 2. Một số case sử dụng backslash (\)
/*
var fullName = 'Thoa Tran la "sinh vien"';
console.log(fullName)
*/
//3. Xem độ dài chuỗi
// console.log(fullName.length)
//4. Chú ý vào độ dài khi viết code. Không nên hơn 80 chữ trên 1 dòng
//5. Template literal (ES6)
/*
var firstName = 'Thoa';
var lastName = 'Tran';
console.log(`Toi la ${firstName} ${lastName}`) //Dùng dấu ` thay vì dấu '' hoặc ""
*/
//===========================================
//Làm việc với chuỗi
var myString = 'Hoc JS tai F8! JS JS JS';
//Keyword: string
// 1. Length
// console.log(myString.length);
// 2. Find index
// console.log(myString.indexOf('JS', 10)); //Tìm từ vị trí thứ 10 trở đi
// 3. Cut string
// console.log(myString.slice(4, 6)); //Cắt từ vị trí 4 đến vị trí 6
// 4. Replace
// 
// 5. Convert to upper case
// console.log(myString.toUpperCase());
// 6. Convert to lower case
// console.log(myString.toLowerCase());
// 7. Trim
// console.log(myString.trim()); //Xoá khoảng trắng 2 đầu
// 8. Split
// console.log(myString.split(' ')); //Tách chuỗi thành mảng
// var languages = 'JS, PHP, Ruby';
// console.log(languages.split(', '));
// 9. Get a character by index
const myString2 = 'Kim Thoa';
console.log(myString2.charAt(0)); //Lấy ký tự tại vị trí 0
console.log(myString2[0]); //Cách này cũng được
//Tạo giá trị Number
//- Các cách tạo
//- Dùng cách nào? Tại sao?
//- Kiểm tra kiểu dữ liệu
var age = 18;
var PI = 3.14;
var result = 18 / 6; //Nó sẽ trả về 3
var result2 = 18 / 'ABC'; //Nó sẽ trả về NaN
// console.log(typeof result);
//Làm việc với Number
//- To string
//- To fixed
// console.log(age.toString());
console.log(PI.toFixed(2)); //Làm tròn 2 số thập phân