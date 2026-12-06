// Exercise 10.8 - THIEN NHI CAMERA STORE

$(function () {

    // Truy xuất khối cần tạo hiệu ứng.
    var box = $('#box');

    // Thực hiện chuỗi animate() theo thứ tự.
    $('#animate').click(function () {
        box.stop(true, true).css({
            left: 15, top: 15, opacity: .4, height: 130
        });
        $('#status').text('Đang chạy chuỗi animate()');
        var left = Math.min(495, $('.stage').width() - box.outerWidth() - 10);
        box.animate({
            left: left, opacity: 1, height: 50
        }, 400).animate({
            top: 400, opacity: .2
        }, 400).animate({
            height: 200
        }, 2000, function () {
            $('#status').text('Hoàn tất: left=' + left + 'px; top=400px; opacity=0.2; height=200px');
        });
    });

    // Đưa khối về trạng thái ban đầu.
    $('#reset').click(function () {
        box.stop(true, false).css({
            left: 15, top: 15, opacity: .4, height: 130
        });
        $('#status').text('Trạng thái ban đầu');
    });
});
