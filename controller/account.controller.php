<?php
include_once('../model/account.model.php');
include_once('../model/connect.php');
$database = new connectDB();
session_start();

if (isset($_POST['function'])) {
  $function = $_POST['function'];
  switch ($function) {
    case 'checkcurrentpassword':
      funccheckcurrentpassword();
      break;
    case 'updatenewpassword':
        funcupdatenewpassword();
        break;
    case 'getinformation':
        funcgetinformation();
        break;
    case 'updateuser':
        funcupdateuser();
        break;
  }
}

function funccheckcurrentpassword() {
    global $database;
    if (isset($_SESSION['userId']) && $_SESSION['userId'] && isset($_POST['currentpassword']) && $_POST['currentpassword']) {
        $nguoidungId = $_SESSION['userId'];
        $currPass = $_POST['currentpassword'];

        $checkCurrPassResult = checkCurrentPassword($database, $nguoidungId, $currPass);
        header('Content-Type: application/json');
        echo json_encode($checkCurrPassResult);
    }
    $database->close();
}

function funcupdatenewpassword() {
    global $database;
    if (isset($_SESSION['userId']) && $_SESSION['userId'] && isset($_POST['newpassword']) && $_POST['newpassword']) {
        $nguoidungId = $_SESSION['userId'];
        $newpass = $_POST['newpassword'];

        $updateNewPassResult = updatePassword($database, $nguoidungId, $newpass);
        header('Content-Type: application/json');
        echo json_encode($updateNewPassResult);
    }
    $database->close();
}

function funcgetinformation() {
    global $database;
    if (isset($_SESSION['userId']) && $_SESSION['userId']) {
      $nguoidungId = $_SESSION['userId'];

      $getInformationUserResult = getInformation($database, $nguoidungId);
      header('Content-Type: application/json');
      echo json_encode($getInformationUserResult);
    }
  $database->close();
}

function funcupdateuser() {
    global $database;
    if ((isset($_POST['phone']) && trim($_POST['phone']) !== '') || 
    (isset($_POST['dateofbirth']) && trim($_POST['dateofbirth']) !== '') || 
    (isset($_FILES['picture']) && $_FILES['picture']['error'] == UPLOAD_ERR_OK) || 
    (!empty($_POST['picture']) && is_string($_POST['picture']))) {
    
    $nguoidungId = $_SESSION['userId'];
    $fullname = trim($_POST['fullname']);
    $phone = isset($_POST['phone']) ? trim($_POST['phone']) : ''; // Nếu không có phone thì để trống
    $dateofbirth = isset($_POST['dateofbirth']) ? trim($_POST['dateofbirth']) : '';

    //   $picture = "./assets/img/user-img/user_default.png"; // Mặc định rỗng nếu không có file mới

      if (isset($_FILES['picture']) && $_FILES['picture']['error'] == UPLOAD_ERR_OK) {
          $fileTmpPath = $_FILES['picture']['tmp_name'];
          $fileName = $_FILES['picture']['name'];
          $fileSize = $_FILES['picture']['size'];
          $fileType = $_FILES['picture']['type'];
          
          // Định dạng thư mục lưu ảnh
          $uploadDir = "../assets/img/user-img/";
          $fileExt = pathinfo($fileName, PATHINFO_EXTENSION);
          $newFileName = "user_" . $nguoidungId . "." . $fileExt;
          $destPath = $uploadDir . $newFileName;

          // Kiểm tra và xóa ảnh cũ nếu có
          if (file_exists($destPath)) {
              unlink($destPath);
          }

          // Lưu file mới
          if (move_uploaded_file($fileTmpPath, $destPath)) {
              $picture = "./assets/img/user-img/" . $newFileName; // Đường dẫn ảnh lưu trong DB
          } else {
              echo json_encode(["success" => false, "message" => "Không thể lưu ảnh."]);
              exit;
          }
      } elseif (!empty($_POST['picture']) && is_string($_POST['picture'])) {
        $picture = $_POST['picture'];
    }

      // Gọi hàm update database
      $updateUserResult = updateUser($database, $nguoidungId, $fullname, $phone, $dateofbirth, $picture);
      header('Content-Type: application/json');
      echo json_encode($updateUserResult);
  }
  $database->close();
}

?>