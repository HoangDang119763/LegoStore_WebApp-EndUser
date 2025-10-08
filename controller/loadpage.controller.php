<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
include_once('../model/connect.php');

if (isset($_GET['page'])) {
    $page = $_GET['page'];
    $viewPath = '';

    switch ($page) {
        case 'about':
            $viewPath = '../view/about.php';
            break;
        case 'product':
            $viewPath = '../view/product.php';
            break;
        case 'contact':
            $viewPath = '../view/contact.php';
            break;
        case 'cart':
            $viewPath = '../view/cart.php';
            break;
        case 'home':
            $viewPath = '../view/home.php';
            break;
        case 'account':
            $viewPath = '../view/account.php';
            break;
        case 'order_success':
            $viewPath = '../view/order_success.php';
            break;        
        default:
            $viewPath = '../view/home.php';
            break;
    }

    // Trả về nội dung trang
    if (file_exists($viewPath)) {
        ob_start(); // Bắt đầu bộ đệm đầu ra
        require_once($viewPath);
        $content = ob_get_clean(); // Lấy nội dung từ bộ đệm
        echo $content; // Trả về nội dung cho AJAX
    } else {
        echo '<h2>Trang không tồn tại</h2>';
    }
} else {
    echo '<h2>Trang không hợp lệ</h2>';
}
