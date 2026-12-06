// Exercise 10.2 - THIEN NHI CAMERA STORE

$(function () {

    // Truy xuất phần tử theo ID và thay đổi nội dung.
    var msg = $('#msgArea');
    msg.val('here is some new text');
    $('#first').html('<h2>new Title</h2>');
    $('#msgArea').val('My class is ' + $('#msgArea').attr('class'));

    // Truy xuất theo tên thẻ và thay đổi màu sắc.
    var buttons = $('button');
    buttons.css('background-color', 'red');
    var temp = $('body');
    temp.css('background-color', 'ivory');

    // Truy xuất theo class và bổ sung class định dạng.
    $('.center-icons').addClass('selected');
    $('#status').text('Đã áp dụng các bộ chọn và phương thức jQuery');
});
