<?php
$user = ""; // Khởi tạo biến $user

if (isset($_SESSION['username']) && $_SESSION['username'] != "") {
    $user = $_SESSION['username'];
}

$logined = ""; // Khởi tạo biến $logined

if ($user != "") {
    $logined = '<div class="header__navbar-item--strong accountLogin">
                  <i class="fa-solid fa-user user_icon"></i>' . htmlspecialchars($user) . '
                  <ul class="dropdown-menu">
                    <li class="myAccount"><div >Tài khoản của tôi</div></li>
                    <li class="userLogout"><div >Đăng xuất</div></li>
                  </ul>
                </div>';
    $loginedPanel = '<div class = "myAccount">Tài khoản của tôi</div>
                     <div class = "userLogout" >Đăng xuất</div>
                     <div class = "cart-btn" >Giỏ hàng</div>';
} else {
    $logined = '<li class="header__navbar-item header__navbar-item--strong registerBtn">Đăng ký</li>
                <li class="header__navbar-item header__navbar-item--strong loginBtn">Đăng nhập</li>';
    $loginedPanel = '<div class = "loginBtn">Đăng nhập</div>
                    <div class = "registerBtn" >Đăng ký</div>';
}
?>


<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lego Store</title>
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css"
      integrity="sha512-NhSC1YmyruXifcj/KFRWoC561YpHpc5Jtzgvbuzx5VozKpWvQ+4nXhPdFgmx8xqexRcpAglTj9sIBWINXa8x5w=="
      crossorigin="anonymous"
      referrerpolicy="no-referrer"
    />
    <link rel="stylesheet" href="./css/base.css" />
    <link rel="stylesheet" href="./css/headerfooter.css" />
    <link rel="stylesheet" href="./css/reponsive/headerfooter.reponsive.css" />
    <link rel="stylesheet" href="./css/menutop.css" />




    <link
      rel="stylesheet"
      href="./assets/fonts/fontawesome-free-6.6.0-web/css/all.min.css"
    />
    
  </head>
  <body>
    <div class="page">
      <div class="app">
        <div class="header">
          <div class="grid">
            <nav class="header__navbar">
              <ul class="header__navbar-list">
                <li
                  class="header__navbar-item header__navbar-item--has-qr header__navbar-item--separate"
                >
                  Vào cửa hàng trên ứng dụng Lego Shop

                  <!-- Header QR code -->
                  <div class="header__qr">
                    <img
                      src="./assets/img/qr_code.png"
                      alt="QR code"
                      class="header__qr-img"
                    />
                    <div class="header__qr-apps">
                      <!--  -->
                      <a href="" class="header__qr-link"
                        ><img
                          src="./assets/img/appstore.png"
                          alt="App Store"
                          class="header__download-img appstore-img"
                      /></a>
                      <!--  -->
                      <a href="" class="header__qr-link"
                        ><img
                          src="./assets/img/googleplay.png"
                          alt="App Store"
                          class="header__download-img googleplay-img"
                      /></a>
                      <!--  -->
                      <a href="" class="header__qr-link">
                        <img
                          src="./assets/img/appgallery.png"
                          alt="App Store"
                          class="header__download-img appgallery-img"
                        />
                      </a>
                      <!--  -->
                    </div>
                  </div>
                </li>
                <li class="header__navbar-item">
                  <span class="header__navbar-title--no-pointer">Kết nối</span>
                  <a href="" class="header__navbar-icon-link">
                    <i class="header__navbar-icon fa-brands fa-facebook"></i>
                  </a>
                  <a href="" class="header__navbar-icon-link">
                    <i class="header__navbar-icon fa-brands fa-instagram"></i>
                  </a>
                </li>
              </ul>
              <ul class="header__navbar-list">
                <li class="header__navbar-item header__navbar-item--has-notify">
                  <a href="" class="header__navbar-item-link">
                    <i class="header__navbar-icon fa-solid fa-bell"></i>Thông
                    báo</a
                  >
                  <div class="header__notify"></div>
                </li>
                <li class="header__navbar-item">
                  <a href="" class="header__navbar-item-link">
                    <i
                      class="header__navbar-icon fa-regular fa-circle-question"
                    ></i
                    >Trợ giúp</a
                  >
                </li>
                <div class="loginStatus">
                  <?=$logined?>
                </div>
              </ul>
            </nav>
            <!-- Header with search -->
            <div class="header-with-search">
              <div class="header__logo">
                <a href="index.php">
                <img
                  src="./assets/img/lego-icon.png"
                  alt=""
                  class="header__logo-img"
                />
                </a>
              </div>

              <div class="header__search">
                <div class="header__search-input-wrap">
                  <input
                    type="text"
                    class="header__search-input"
                    placeholder="Nhập để tìm kiếm"
                    id = "searchBasic"
                  />
                </div>

                <button class="header__search-btn" id="searchBtn">
                  <i class="header__search-btn-icon fa-solid fa-magnifying-glass"></i>
                </button>

                <div id="searchSuggestions">
                </div>


              </div>
                <div class="header__cart">
                  <div class="header__cart-wrap">
                    <div class="header__cart-target">
                      <i
                        class="cart-btn header__cart-icon fa-solid fa-cart-shopping"
                      ></i>
                    </div>
                    <span class="header__cart-quantity"></span>
                  </div>
                </div>
                <!--  -->
              <div class="header__menu" id ="flip">
                <i class="fa-solid fa-list"></i>
                
              </div>
              </div>
              <!--  -->
            <!--  -->
            <div class="header__menu-option" id="panel">
            <?=$loginedPanel?>
          </div>
            <!--  -->
          </div>
          

        </div>

<script defer src="./js/product.js?v=<?php echo time(); ?>"></script>
        