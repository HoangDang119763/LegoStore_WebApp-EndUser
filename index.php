<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Import connectDB
include_once('model/connect.php');

// Header (cố định)
require_once("view/header.php");
require_once('view/topmenu.php');

?>

<div id="content">
    <?php
    // Danh sách các trang hợp lệ
    $validPages = ['home', 'about', 'product', 'contact', 'cart', 'account', 'order_success'];

    // Kiểm tra trang từ URL, nếu không hợp lệ thì về home
    $page = isset($_GET['page']) && in_array($_GET['page'], $validPages) ? $_GET['page'] : 'home';

    // Định nghĩa đường dẫn file
    $viewPath = "view/{$page}.php";

    // Kiểm tra file trước khi require
    if (file_exists($viewPath)) {
        require_once($viewPath);
    } else {
        echo '<h2>Trang không tồn tại</h2>';
    }
    ?>
</div>

<?php require_once("view/footer.php"); ?>
