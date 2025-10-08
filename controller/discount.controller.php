<?php
include_once('../model/discount.model.php');
include_once('../model/connect.php');
$database = new connectDB();
session_start();

if (isset($_POST['function'])) {
    $function = $_POST['function'];
    switch ($function) {
        case 'applydiscount':
            funcapplydiscount();
            break;
    }
}
function checkLogin() {
    if (!isset($_SESSION['userId']) || !$_SESSION['userId']) {
        header('Content-Type: application/json');
        echo json_encode([
            "success" => false,
            "message" => "Bạn cần đăng nhập để thực hiện chức năng này.",
            "logged" => false
        ]);
        exit;
    }
}

function funcapplydiscount() {
    global $database;
    checkLogin();
    $nguoidungId = $_SESSION['userId'];

    if (!isset($_POST['discountCode']) || $_POST['discountCode'] == "") {
        responseError("Mã khuyến mãi không hợp lệ");
    }

    $discountCode = $_POST['discountCode'];

    $resultCheckDiscount = getValidPromotionByCode($database, $discountCode);
    if ($resultCheckDiscount->success) {
        responseJson($resultCheckDiscount);
    } else {
        responseError("Mã khuyến mãi không hợp lệ");
    }

    $database->close(); // Đóng kết nối
}

function responseJson($data) {
    if (is_array($data)) {
        $data['logged'] = true; // Nếu là mảng, thêm giá trị theo dạng mảng
    } else {
        $data->logged = true; // Nếu là object, thêm giá trị theo dạng object
    }
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}


function responseError($message) {
    responseJson(["success" => false, "message" => $message, "logged" => true]);
}
?>
