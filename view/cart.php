<?php
if (!isset($_SESSION['username'])) {
    echo "<script>alert('Vui lòng đăng nhập!')</script>";
    echo "<script>window.location.href = 'index.php?page=home'</script>";
    exit;
}
?>
<link rel="stylesheet" href="./css/cart.css" />
<link rel="stylesheet" href="./css/reponsive/cart.reponsive.css" />

<div class="grid">
    <div class="bodytop">
        <div class="body__left">
            <div class="cart__container" id="user_cart_container"></div>
        </div>
        <div class="body__right">
            <div class="address-container">
                <p class="addAddress-btn">Thêm địa chỉ</p>
                <h1 class="address-title">Địa chỉ nhận hàng</h1>
                <div id="address-result"></div>
            </div>
            <div class="summary-container">
                <div class="title-container">
                    <h1 class="summary-title">Tạm tính: </h1>
                    <span class="summary-price" id="summary-price_cart">0</span> <!-- Giá trị mặc định -->
                </div>
                <div class="title-container">
                    <h1 class="discount-title">Giảm giá: </h1>
                    <span class="discount-price" id="discount-price_cart">0</span> <!-- Giá trị mặc định -->
                </div>
                <div class="title-container">
                    <h1 class="total-title">Tổng tiền: </h1>
                    <span class="total-price" id="total-price_cart">0</span> <!-- Giá trị mặc định -->
                </div>
                <div class="payment-method">
                    <div class="payment-radio">
                        <input type="radio" id="method-offline" name="payment-method" value="offline" checked>
                        <label for="method-offline">Thanh toán khi nhận hàng</label>
                    </div>
                    <div class="payment-radio">
                        <input type="radio" id="method-online-01" name="payment-method" value="vnpay">
                        <label for="method-online-01">Thanh toán vnpay</label>
                    </div>
                    <div class="payment-radio">
                        <input type="radio" id="method-online-02" name="payment-method" value="momo">
                        <label for="method-online-02">Thanh toán momo</label>
                    </div>
                    <div class="promo-input">
                        <label for="promo-code">Mã khuyến mãi</label>
                        <input type="text" id="promo-code" name="promo-code" placeholder="Nhập mã khuyến mãi">
                        <button type="button" id="apply-promo">Áp dụng</button>
                    </div>
                </div>
            </div>
            <button id="btnBuy">Đặt hàng</button>
        </div>
    </div>
</div>

<script defer src="./js/cart.js?v=<?php echo time(); ?>"></script>