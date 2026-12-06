
// 1. Khởi tạo mảng ngày trong tuần

var daysOfWeek = new Array(
    "Mon", "Tues", "Wed", "Thur", "Fri"
);

document.write("<p>Mảng ban đầu: " +
    daysOfWeek + "</p>");


// 2. Thêm thứ Bảy vào cuối mảng

daysOfWeek.push("Sat");

document.write("<p>Sau push(): " +
    daysOfWeek + "</p>");


// 3. Thêm Chủ nhật vào đầu mảng

daysOfWeek.unshift("Sun");

document.write("<p>Sau unshift(): " +
    daysOfWeek + "</p>");


// 4. Tạo tiêu đề bảng lịch

document.write("<table>");

document.write("<tr>");

for (var i = 0; i < daysOfWeek.length; i++) {

    var day;

    if (daysOfWeek[i].length < 4) {

        day = daysOfWeek[i];

    } else {

        day = "<em>" + daysOfWeek[i] + "</em>";

    }

    document.write("<th>" + day + "</th>");
}

document.write("</tr>");


// 5. Tạo bảng lịch gồm 30 ngày

var date = 1;

for (var row = 0; row < 5; row++) {

    document.write("<tr>");

    for (var col = 0; col < 7; col++) {

        if (date <= 30) {

            document.write("<td>" + date + "</td>");

            date++;

        } else {

            document.write("<td></td>");

        }
    }

    document.write("</tr>");
}

document.write("</table>");
