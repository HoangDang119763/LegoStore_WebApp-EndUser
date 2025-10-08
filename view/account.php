<?php
if (!isset($_SESSION['username'])) {
    echo "<script>alert('Vui lòng đăng nhập!')</script>";
    echo "<script>window.location.href = 'index.php?page=home'</script>";
    exit;
}
?>

<link rel="stylesheet" href="./css/account.css" />
<link rel="stylesheet" href="./css/reponsive/account.reponsive.css" />
<div class="grid">
    <div class="account-container">
        <div class="content">
            <div class="tabs">
                <div class="tab-item active" data-tab="profile">
                    <i class="tab-icon fas fa-user"></i>
                    Thông tin người dùng
                </div>
                <div class="tab-item" data-tab="address">
                    <i class="tab-icon fas fa-map-marker-alt"></i>
                    Địa chỉ
                </div>
                <div class="tab-item" data-tab="order">
                    <i class="tab-icon fas fa-box"></i>
                    Thông tin đơn hàng
                </div>
                <div class="tab-item" data-tab="changepassword">
                    <i class="tab-icon fas fa-key"></i>
                    Đổi mật khẩu
                </div>
            </div>

            <div class="tab-content">
                
            </div>
        </div>
    </div>
</div>

<script defer src="./js/account.js?v=<?php echo time(); ?>"></script>