
// Truy xuất phần tử stories

var stories = document.getElementById("stories");

// Duyệt các nút con

for (var i = 0; i < stories.childNodes.length; i++) {

    console.log(
        "child " + i + " = " + stories.childNodes[i] +
        " nodeType=" + stories.childNodes[i].nodeType
    );

    // Thay đổi màu nền của nút phần tử HTML

    if (stories.childNodes[i].nodeType === 1) {

        stories.childNodes[i].style.backgroundColor = "green";

        stories.childNodes[i].style.color = "white";
    }
}
