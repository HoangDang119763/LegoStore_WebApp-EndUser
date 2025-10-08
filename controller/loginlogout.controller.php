<?php
// Include model
include_once('../model/loginlogout.model.php');
include_once('../model/connect.php');
$database = new connectDB();
session_start();


if (isset($_POST['function'])) {
  $function = $_POST['function'];
  switch ($function) {
    case 'login':
      funclogin();
      break;
    case 'logout':
      funclogout();
      break;
    case 'checkRegister':
      funchandleCheckRegister();
      break;
    case 'register':
      funcregister();
      break;
  }
}

function funclogin() {
  global $database;
    if (isset($_POST['usernameLogin']) && isset($_POST['passwordLogin'])) {
        $user = $_POST['usernameLogin'];
        $pass = $_POST['passwordLogin'];
        
        // Kiểm tra thông tin đăng nhập
        $loginResult = checkLogin($database, $user, $pass);
        if ($loginResult->success && $loginResult->status == 1) {
            $_SESSION['username'] = $user;
            $_SESSION['userId'] = $loginResult->nguoidungId;
        }
        echo json_encode($loginResult);
    }
    $database->close();
}

function funclogout() {
  global $database;
  if (isset($_POST['logoutRequest']) && $_POST['logoutRequest']) {
    // Hủy phiên người dùng
    setcookie('checkedProducts', '', time() - 3600, '/');
    setcookie('checkedAddress', '', time() - 3600, '/');

    session_unset();

    // (Nếu cần, bạn có thể loại bỏ các biến khác ở đây)
    echo json_encode(['success' => true, 'message' => 'Đăng xuất thành công!']);
    exit();
    
  }
  $database->close();
}

function funchandleCheckRegister() {
  global $database;
  if (isset($_POST['usernameRegister']) && isset($_POST['emailRegister'])) {
    $username = $_POST['usernameRegister'];
    $email = $_POST['emailRegister'];

    $checkRegisterResult = checkRegister($database, $username, $email);
    header('Content-Type: application/json');
    echo json_encode($checkRegisterResult);

  }
  $database->close();
}

function funcregister() {
  global $database; // Lấy kết nối từ Controller

  if (isset($_POST['usernameRegister']) && isset($_POST['passwordRegister']) && isset($_POST['emailRegister'])) {
      $username = trim($_POST['usernameRegister']);
      $password = trim($_POST['passwordRegister']);
      $email = trim($_POST['emailRegister']);

      // Lấy kết quả kiểm tra
      $checkRegisterResult = checkRegister($database, $username, $email);

      if ($checkRegisterResult->success) {
          // Nếu có thể đăng ký, tiến hành tạo tài khoản mới
          $registerResult = registerNewAccount($database, $username, $email, $password);
          header('Content-Type: application/json');
          echo json_encode($registerResult);
      } else {
          header('Content-Type: application/json');
          echo json_encode($checkRegisterResult);
      }
  }

  // Chỉ đóng kết nối 1 lần sau khi xử lý xong
  $database->close();
}

?>