// Exercise 10.9 - THIEN NHI CAMERA STORE

$(function () {

    // Địa chỉ dịch vụ gốc của giáo trình.
    var remote = 'https://www.randyconnolly.com/funwebdev/services/travel/cities.php';

    // Gửi yêu cầu GET và hiển thị danh sách thành phố.
    function load(url, label) {
        $('#status').removeClass('ok error').text('Đang tải: ' + label);
        $('#results').html('<ul></ul>');
        $.ajaxSetup({
            timeout: 6000
        });
        $.get(url, function (data, status) {
            if (status === 'success' && Array.isArray(data)) {
                $.each(data, function (index, value) {
                    $('<li/>').text(value.name).appendTo('#results ul');
                });
                $('#status').addClass('ok').text('GET success — ' + label + ' — ' + data.length + ' thành phố');
            }
            else {
                $('#status').addClass('error').text('Phản hồi không phải mảng JSON — ' + label);
            }
        }, 'json').fail(function (xhr, status) {
            $('#status').addClass('error').text('GET thất bại (' + status + ') — ' + label + '. Có thể thử dữ liệu mẫu cục bộ.');
        });
    }

    // Chọn dịch vụ gốc hoặc dữ liệu JSON mẫu cục bộ.
    $('#consume').click(function () {
        load(remote, 'dịch vụ gốc');
    });
    $('#local').click(function () {
        load('../data/cities.json', 'dữ liệu mẫu cục bộ');
    });
});
