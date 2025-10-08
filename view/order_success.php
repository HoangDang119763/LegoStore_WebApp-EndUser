<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
?>

<link rel="stylesheet" href="./css/order_success.css">

<?php if (isset($_SESSION['order_success']) && $_SESSION['order_success'] === true): ?>
    <div class="order-success">
        <div class="icon">🎉</div>
        <h1>Đặt Hàng Thành Công!</h1>
        <p>Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn sớm nhất có thể.</p>
        <div id="btn-order-success">Quay lại trang chủ</div>                
    </div>

    <?php unset($_SESSION['order_success']);?>
<?php else: ?>
    <div class="order-fail">
        <p>Không có đơn hàng nào được thanh toán.</p>
    </div>
<?php endif; ?>
