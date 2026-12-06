// Exercise 10.4 - THIEN NHI CAMERA STORE

$(function () {

    // Hiển thị tọa độ chuột khi di chuyển trong panel.
    function report(e) {
        $('#message').html('x=' + e.pageX + ' y=' + e.pageY);
    }

    // Đăng ký sự kiện di chuyển, rời chuột và nhấn chuột.
    $('.panel').on('mousemove', report).on('mouseleave', function () {
        $('#message').html('goodbye!');
    }).on('click', function () {
        $('#message').html('stopped move reporting');
        $('.panel').off('mousemove');
    });

    // Khôi phục sự kiện mousemove sau khi bị hủy.
    $('#reset').on('click', function () {
        $('.panel').off('mousemove').on('mousemove', report);
        $('#message').text('Di chuyển chuột vào panel');
    });
});
