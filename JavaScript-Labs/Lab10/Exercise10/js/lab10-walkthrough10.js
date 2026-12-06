// Exercise 10.10 - THIEN NHI CAMERA STORE

$(function () {

    // Địa chỉ dịch vụ gốc của giáo trình.
    var remote = 'https://www.randyconnolly.com/funwebdev/services/travel/cities.php';
    $('.animLoading').hide();

    // Gửi yêu cầu GET; xử lý thành công, lỗi và kết thúc bằng jqXHR.
    function load(url, label) {
        $('#results ul').empty();
        $('#status').removeClass('ok error').text('Đang tải — ' + label);
        $('.animLoading').show();
        $('button').prop('disabled', true);
        $.ajaxSetup({
            timeout: 6000
        });
        $.get(url, undefined, undefined, 'json').done(function (data) {
            if (!Array.isArray(data)) {
                $('#status').addClass('error').text('.done() — phản hồi không phải mảng JSON');
                return;
            }
            $.each(data, function (index, value) {
                $('<li/>').text(value.name).appendTo('#results ul');
            });
            $('#status').addClass('ok').text('.done() — ' + label + ' — ' + data.length + ' thành phố');
        }).fail(function (xhr, status, error) {
            $('#status').addClass('error').text('.fail() — failed loading data - status=' + status + ' error=' + error + ' (HTTP ' + xhr.status + ')');
        }).always(function () {
            $('.animLoading').fadeOut('slow', function () {
                $('#status').append(' | .always(): đã ẩn loading');
                $('button').prop('disabled', false);
            });
        });
    }

    // Kiểm thử dịch vụ gốc, dữ liệu mẫu và yêu cầu sai.
    $('#consume').click(function () {
        load(remote, 'dịch vụ gốc');
    });
    $('#local').click(function () {
        load('../data/cities.json', 'dữ liệu mẫu cục bộ');
    });
    $('#fail').click(function () {
        load('../data/missing-test.json', 'kiểm thử đường dẫn sai');
    });
});
