
// Hàm thay đổi màu nền của ô nhập liệu

function setBackground(e) {

    if (e.type == "focus") {

        e.target.style.backgroundColor = "#FFE393";

    } else if (e.type == "blur") {

        e.target.style.backgroundColor = "white";
    }
}


// Chờ website tải hoàn tất

window.addEventListener("load", function() {

    var cssSelector = "input[type=text],input[type=password]";

    var fields = document.querySelectorAll(cssSelector);

    for (var i = 0; i < fields.length; i++) {

        fields[i].addEventListener("focus", setBackground);

        fields[i].addEventListener("blur", setBackground);
    }

    // Ngăn gửi thông tin trong biểu mẫu thực hành

    document.getElementById("sampleForm")
        .addEventListener("submit", function(e) {
            e.preventDefault();
        });
});
