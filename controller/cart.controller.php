<?php
include_once('../model/cart.model.php');
include_once('../model/product.model.php');
include_once('../model/connect.php');
$database = new connectDB();
session_start();

if (isset($_POST['function'])) {
    $function = $_POST['function'];
    switch ($function) {
        case 'getcartbynguoidungid':
            funcgetcartbynguoidungid();
            break;
        case 'removeproductincart':
            funcremoveproductincart();
            break;
        case 'updateproductincart':
            funcupdateproductincart();
            break;
        case 'checkproductincart':
            funccheckproductincart();
            break;
        case 'addproducttocart':
            funcaddproducttocart();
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

function funcgetcartbynguoidungid() {
    global $database;
    checkLogin();
    
    $nguoidungId = $_SESSION['userId'];
    $getCartResult = getCartByNguoiDungId($database, $nguoidungId);
    
    responseJson($getCartResult);
    $database->close(); // Đóng kết nối
}

function funcremoveproductincart() {
    global $database;
    checkLogin();

    if (!isset($_POST['sanpham_id']) || !is_numeric($_POST['sanpham_id']) || intval($_POST['sanpham_id']) <= 0) {
        responseError("ID sản phẩm không hợp lệ.");
    }

    $nguoidungId = $_SESSION['userId'];
    $sanphamId = intval($_POST['sanpham_id']);

    $result = removeProductInCartBySanPhamId($database, $nguoidungId, $sanphamId);
    responseJson($result);
    $database->close(); // Đóng kết nối
}

function funcupdateproductincart() {
    global $database;
    checkLogin();

    $sanphamId = isset($_POST['sanpham_id']) ? intval($_POST['sanpham_id']) : 0;
    $quantity = isset($_POST['quantity']) ? intval($_POST['quantity']) : 0;

    if ($sanphamId <= 0 || $quantity <= 0) {
        responseError("Dữ liệu không hợp lệ.");
    }

    $nguoidungId = $_SESSION['userId'];

    // Kiểm tra số lượng tồn kho
    $checkQuantity = getStockQuantityProduct($database, $sanphamId);
    if (!$checkQuantity->success) {
        responseError("Không thể kiểm tra số lượng hàng tồn kho.");
    }

    if ($quantity > $checkQuantity->numproduct) {
        responseError("Số lượng yêu cầu vượt quá số lượng tồn kho!");
    }

    updateProductInCart($database, $nguoidungId, $sanphamId, $quantity);

    responseJson((object) [
        "success" => true,
        "message" => "Cập nhật số lượng sản phẩm trong giỏ hàng thành công."
    ]);

    $database->close(); // Đóng kết nối
}


function funccheckproductincart() {
    global $database;
    checkLogin();

    if (!isset($_POST['sanpham_id']) || !is_numeric($_POST['sanpham_id']) || intval($_POST['sanpham_id']) <= 0) {
        responseError("ID sản phẩm không hợp lệ.");
    }

    $nguoidungId = $_SESSION['userId'];
    $sanphamId = intval($_POST['sanpham_id']);

    $result = checkProductInCart($database, $nguoidungId, $sanphamId);
    responseJson($result);
    $database->close(); // Đóng kết nối
}

function funcaddproducttocart() {
    global $database;
    checkLogin();

    if (!isset($_POST['sanpham_id']) || !is_numeric($_POST['sanpham_id']) || intval($_POST['sanpham_id']) <= 0) {
        responseError("ID sản phẩm không hợp lệ.");
    }

    if (!isset($_POST['quantity']) || !is_numeric($_POST['quantity']) || intval($_POST['quantity']) <= 0) {
        responseError("Số lượng sản phẩm không hợp lệ.");
    }

    $nguoidungId = $_SESSION['userId'];
    $sanphamId = intval($_POST['sanpham_id']);
    $quantity = intval($_POST['quantity']);

    // Kiểm tra số lượng tồn kho
    $checkQuantity = getStockQuantityProduct($database, $sanphamId);
    if (!$checkQuantity->success) {
        responseError("Không thể kiểm tra số lượng hàng tồn kho.");
    }

    if ($checkQuantity->numproduct <= 0) {
        responseError("Sản phẩm đã hết hàng!");
    }

    // Kiểm tra sản phẩm đã có trong giỏ hàng hay chưa
    $resultCheck = checkProductInCart($database, $nguoidungId, $sanphamId);
    if ($resultCheck->success) {
        $newQuantity = $resultCheck->current_quantity + $quantity; // Cộng dồn số lượng

        if ($newQuantity > $checkQuantity->numproduct) {
            responseError("Bạn đã có $resultCheck->current_quantity sản phẩm trong giỏ hàng. Không thể thêm số lượng đã chọn vào giỏ hàng vì sẽ vượt quá giới hạn mua hàng.");
        }

        $resultUpdate = updateProductInCart($database, $nguoidungId, $sanphamId, $newQuantity);
        responseJson((object) [
            "success" => true,
            "message" => "Cập nhật số lượng sản phẩm trong giỏ hàng thành công."
        ]);
    } else {
        if ($quantity > $checkQuantity->numproduct) {
            responseError("Số lượng yêu cầu vượt quá số lượng tồn kho!");
        }

        $resultAddNew = addProductToCart($database, $nguoidungId, $sanphamId, $quantity);
        responseJson($resultAddNew);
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