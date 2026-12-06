
// Thiết lập sự kiện submit

function init() {

    document.getElementById("sampleForm")
        .addEventListener("submit", checkForEmptyFields);
}

window.addEventListener("load", init);


// Kiểm tra dữ liệu biểu mẫu

function checkForEmptyFields(e) {

    e.preventDefault();

    // Ẩn thông báo lỗi cũ

    var errorArea = document.getElementById("errors");

    errorArea.className = "hidden";

    var cssSelector =
        "input[type=text],input[type=password]";

    var fields = document.querySelectorAll(cssSelector);

    var fieldList = [];

    // Tìm các ô nhập liệu còn trống

    for (var i = 0; i < fields.length; i++) {

        if (fields[i].value == null ||
            fields[i].value.trim() == "") {

            fieldList.push(fields[i]);
        }
    }

    // Hiển thị thông báo lỗi

    var msg = "The following fields can't be empty: ";

    if (fieldList.length > 0) {

        for (var i = 0; i < fieldList.length; i++) {

            msg += fieldList[i].id + ", ";
        }

        errorArea.innerHTML = "<p>" + msg + "</p>";

        errorArea.className = "visible";

    } else {

        alert("All fields are filled in!");
    }
}
