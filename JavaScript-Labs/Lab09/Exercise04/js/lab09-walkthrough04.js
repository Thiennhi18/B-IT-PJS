
// Biến quản lý hiệu ứng chuyển tiếp

var timer;


// Hàm ẩn và hiện nội dung

function simpleHandler(event) {

    var content = document.getElementById("content");

    clearTimeout(timer);

    if (btn.innerHTML == "Hide") {

        btn.innerHTML = "Show";

        content.className = "makeItDisappear";

        timer = setTimeout(function() {

            content.style.display = "none";

        }, 1000);

    } else {

        btn.innerHTML = "Hide";

        content.style.display = "block";

        timer = setTimeout(function() {

            content.className = "makeItNormal";

        }, 500);
    }
}


// Sự kiện click

var btn = document.getElementById("testButton");

btn.addEventListener("click", simpleHandler);


// Sự kiện mouseover

var img = document.getElementById("mainImage");

img.addEventListener("mouseover", function(event) {

    img.className = "makeItGray";
});


// Sự kiện mouseout

img.addEventListener("mouseout", function(event) {

    img.className = "makeItNormal";
});
