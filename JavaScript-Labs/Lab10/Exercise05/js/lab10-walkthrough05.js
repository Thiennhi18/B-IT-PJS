// Exercise 10.5 - THIEN NHI CAMERA STORE

$(function () {

    // Tạo phần tử hình ảnh bằng jQuery.
    var img = $('<img>').attr({
        src: '../images/travel/medium/5855774224.jpg', alt: 'Ảnh mẫu nhiếp ảnh'
    }).addClass('photo');
    var panel = $('.panel');

    // Thử các phương thức chèn và di chuyển phần tử DOM.
    function move(method) {
        switch (method) {
            case 'after':
                panel.after(img);
                break;
            case 'before':
                panel.before(img);
                break;
            case 'append':
                panel.append(img);
                break;
            case 'prepend':
                panel.prepend(img);
                break;
            case 'appendTo':
                img.appendTo(panel);
                break;
            case 'prependTo':
                img.prependTo(panel);
                break;
            case 'insertBefore':
                img.insertBefore(panel);
                break;
        }
        $('#status').text('Đã thực hiện ' + method + '()');
    }

    // Gắn sự kiện cho các nút chọn phương thức.
    $('#controls button').on('click', function () {
        move($(this).data('method'));
    });
    move('insertBefore');
});
