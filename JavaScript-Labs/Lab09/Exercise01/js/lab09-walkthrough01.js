
// 1. Truy xuất phần tử bằng ID

var msg = document.getElementById("msgArea");
msg.value = "here is some text";

var title = document.getElementById("pageTitle");
title.innerHTML = "New Title";

document.getElementById("pageTitle").innerHTML =
    "Even newer title";


// 2. Truy xuất nội dung HTML và văn bản

msg.value = document.getElementById("first").innerHTML;

msg.value = document.getElementById("first").innerText;


// 3. Truy xuất thuộc tính

msg.value = "My class is " + msg.getAttribute("class");


// 4. Truy xuất phần tử bằng tên thẻ

var elem = document.getElementsByTagName("textarea");

elem[0].value = "selected by tag name";

elem = document.getElementsByTagName("span");

for (var i = 0; i < elem.length; i++) {

    msg.value += "\n" + elem[i].innerText;
}


// 5. Truy xuất phần tử bằng class

msg.value = "";

var counts = document.getElementsByClassName("count-number");

for (var i = 0; i < counts.length; i++) {

    msg.value += "\n" + counts[i].innerText;
}

// 6. Sử dụng querySelector()

var ps = document.querySelector("#first p");

msg.value = ps.innerHTML;


// 7. Sử dụng querySelectorAll()

ps = document.querySelectorAll("#first p");

for (var i = 0; i < ps.length; i++) {

    msg.value += ps[i].innerHTML + "\n";
}


// 8. Thay đổi thuộc tính của phần tử

msg.setAttribute("class", "hidden");


// 9. Thay đổi màu nền bằng JavaScript

document.getElementById("features").style.backgroundColor =
    "green";
