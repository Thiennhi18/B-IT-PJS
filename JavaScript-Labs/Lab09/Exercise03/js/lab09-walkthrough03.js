// Truy xuất phần tử first

var first = document.getElementById("first");

// Tạo nội dung văn bản

var text = document.createTextNode(
    "this is programmatically created"
);

// Tạo phần tử p

var p = document.createElement("p");

// Thêm văn bản vào phần tử p

p.appendChild(text);

// Thêm phần tử p vào first

first.appendChild(p);
// Truy xuất danh sách phần tử

var icons = document.getElementById("iconList");

// Xóa phần tử có ID deleteThisOne

icons.removeChild(
    document.getElementById("deleteThisOne")
);