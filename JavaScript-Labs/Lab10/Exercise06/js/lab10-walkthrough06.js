// Exercise 10.6 - THIEN NHI CAMERA STORE

$(function () {

    // Cập nhật thông báo khi hiệu ứng kết thúc.
    function done(text) {
        return function () {
            $('#status').text(text + ' — hoàn tất; ảnh ' + ($(this).is(':visible') ? 'đang hiện' : 'đã ẩn'));
        };
    }

    // Nhóm hiệu ứng thay đổi độ trong suốt (fade).
    $('#btnFadeIn').click(function () {
        $('figure').stop(true, true).fadeIn(1000, done('Fade In'));
    });
    $('#btnFadeOut').click(function () {
        $('figure').stop(true, true).fadeOut(1000, done('Fade Out'));
    });
    $('#btnFade').click(function () {
        $('figure').stop(true, true).fadeToggle(500, done('Toggle Fade'));
    });

    // Nhóm hiệu ứng trượt (slide).
    $('#btnSlideDown').click(function () {
        $('figure').stop(true, true).slideDown('slow', done('Slide Down'));
    });
    $('#btnSlideUp').click(function () {
        $('figure').stop(true, true).slideUp('slow', done('Slide Up'));
    });
    $('#btnSlide').click(function () {
        $('figure').stop(true, true).slideToggle(2000, done('Toggle Slide'));
    });
});
