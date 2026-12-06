// Exercise 10.3 - THIEN NHI CAMERA STORE

$(function () {

    // Khôi phục màu sắc trước khi thử bộ chọn khác.
    function reset() {
        $('form *').css('background-color', '');
        $('label').css('color', '');
    }

    // Chọn các ô mật khẩu bằng :password.
    function password() {
        reset();
        $(':password').css('background-color', 'yellow');
        $('#status').text(':password — các ô mật khẩu màu vàng');
    }

    // Chọn phần tử theo vị trí và nội dung văn bản.
    function nth() {
        reset();
        $('form :nth-child(4n)').css('background-color', 'yellow');
        $('label:contains("word")').css('color', 'black');
        $('#status').text(':nth-child(4n) — phần tử thứ 4, 8 màu vàng; :contains("word") — nhãn màu đen');
    }

    // Gắn sự kiện cho các nút thực hành.
    $('#password').on('click', password);
    $('#nth').on('click', nth);
    $('#contains').on('click', function () {
        reset();
        $('label:contains("word")').css('color', 'black');
        $('#status').text(':contains("word") — nhãn chứa word chuyển màu đen');
    });
    $('form').on('submit', function (e) {
        e.preventDefault();
    });
    nth();
});
