// Exercise 10.7 - THIEN NHI CAMERA STORE

$(function () {

    // Cập nhật vị trí khung xem trước theo con trỏ chuột.
    function movePreview(e) {
        var p = $('#preview');
        p.css({
            top: Math.max(0, e.pageY - 10) + 'px', left: Math.max(0, Math.min(e.pageX + 30, $(window).scrollLeft() + $(window).width() - p.outerWidth() - 10)) + 'px'
        });
    }

    // Xóa ảnh xem trước khi rời chuột.
    function removePreview() {
        $(this).removeClass('gray');
        $('#preview').remove();
    }

    // Tạo ảnh xem trước và gắn sự kiện chuột.
    $('figure img').on('mouseover', function (e) {
        $('#preview').remove();
        var alt = $(this).attr('alt'), src = $(this).attr('src'), newsrc = src.replace('small', 'medium');
        var preview = $('<div id="preview"></div>');
        preview.append($('<img>').attr({
            src: newsrc, alt: alt
        }));
        preview.append($('<p>').text(alt));
        $('body').append(preview);
        $(this).addClass('gray');
        movePreview(e);
        preview.fadeIn(1000);
    }).on('mouseleave', removePreview).on('mousemove', movePreview);
});
