// Exercise 10.1 - THIEN NHI CAMERA STORE

// Kiểm tra thư viện jQuery và hiển thị phiên bản đang sử dụng.
if (window.jQuery) {
    $('#status').addClass('ok').text('jQuery ' + $.fn.jquery + ' đã được tải thành công!');
    console.log('jQuery version: ' + $.fn.jquery);
}
else {
    document.getElementById('status').textContent = 'Không thể tải thư viện jQuery';
}
