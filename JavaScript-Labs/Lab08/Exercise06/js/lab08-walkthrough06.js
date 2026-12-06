
// 1. String Object và String Literal

document.write("<h2>1. String Object and String Literal</h2>");

var stringOne = new String("Test");
var stringTwo = "Test";
var stringThree = "Test";
var stringFour = new String("Test");

document.write("String One: " + stringOne);

document.write("<br>typeof stringOne = " + typeof stringOne);

document.write("<br>typeof stringThree = " + typeof stringThree);


// 2. So sánh chuỗi

document.write("<h2>2. Comparing Strings</h2>");

if (stringOne == stringTwo)
    document.write("stringOne has = value to stringTwo<br>");

if (stringOne == stringFour)
    document.write("stringOne has = value to stringFour<br>");

if (stringOne === stringTwo)
    document.write("stringOne has = value and = type to stringTwo<br>");

if (stringTwo === stringThree)
    document.write("stringTwo has = value and = type to stringThree<br>");

if (stringTwo === stringFour)
    document.write("stringTwo has = value and = type to stringFour<br>");


// 3. Date Object

document.write("<h2>3. Date Object</h2>");

var dateOne = new Date();

document.write("<p>" + dateOne + "</p>");


// 4. Math Object

document.write("<h2>4. Math Object</h2>");

document.write("Math.PI = " + Math.PI + "<br>");

document.write("Math.sqrt(4) = " + Math.sqrt(4) + "<br>");

document.write("Math.random() = " + Math.random() + "<br>");


// 5. Ứng dụng thương mại điện tử

document.write("<h2>5. Camera Store Application</h2>");

var product = "Fujifilm X-T2";
var price = 12500000;
var discount = 0.1;
var finalPrice = price * (1 - discount);

document.write("Sản phẩm: " + product + "<br>");

document.write("Giá gốc: " +
    price.toLocaleString("vi-VN") + " VNĐ<br>");

document.write("Giảm giá: 10%<br>");

document.write("Giá sau giảm: " +
    finalPrice.toLocaleString("vi-VN") + " VNĐ");
