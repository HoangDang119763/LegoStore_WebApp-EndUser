<?php

include_once('../model/cart.model.php');
include_once('../model/connect.php');
include_once('../model/order.model.php');
$database = new connectDB();
session_start();

function getParameterByName($name, $url = null) {
    if (!$url) {
        $url = "http://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]";
    }

    $name = str_replace(['[', ']'], ['\\[', '\\]'], $name);
    $name = preg_quote($name, '/');

    $regex = "/[?&]" . $name . "(=([^&#]*)|&|#|$)/";
    preg_match($regex, $url, $matches);

    if (!isset($matches[2])) {
        return null;
    }

    if (empty($matches[2])) {
        return '';
    }

    return urldecode(str_replace('+', ' ', $matches[2]));
}

function momo_callback() {
    global $database;
    date_default_timezone_set('Asia/Ho_Chi_Minh');

    // Lấy các tham số từ URL
    $responseCode = $_GET['resultCode'];
    $orderId = $_GET['orderId'];
    $amount = $_GET['amount'];
    $orderInfo = getParameterByName('extraData');
    // $extraData = $_GET['extraData']; // Nếu có

    $result = [];

    if ($responseCode === '0') {
        $orderDetails = json_decode($orderInfo, true);

        $cart = json_decode($_COOKIE['checkedProducts'], true);
        $checkedAddress = json_decode($_COOKIE['checkedAddress'], true);
        $addressId = $checkedAddress['id'];
        $addressParts = array_map('trim', explode(',', $checkedAddress['value']));
        $address = $addressParts[0] ?? '';
        $ward = $addressParts[1] ?? '';
        $district = $addressParts[2] ?? '';
        $city = $addressParts[3] ?? '';

        // Lưu đơn hàng và chi tiết
        $orderResult = saveOrderAndDetails($database, $orderDetails['userId'], $address, $city, $district, $ward, $amount, "Thanh toán Online", $orderDetails['discount'], $cart);

        if ($orderResult->success) {
            // Xóa cookie sau khi đặt hàng thành công
            setcookie('checkedProducts', '', time() - 3600, '/');
            setcookie('checkedAddress', '', time() - 3600, '/');

            removeOrderCart($database, $orderDetails['userId'], $cart);
        }

        $result['status'] = 'success';
        $result['message'] = 'Thanh toán thành công!';
        $_SESSION['order_success'] = true;
        header('Location: http://localhost/web2-main/index.php?page=order_success');
    } else {
        $result['status'] = 'error';
        $result['message'] = 'Giao dịch không thành công!';
    }

    header('Content-Type: application/json');
    echo json_encode($result);
    $database->close();
    exit();
}

momo_callback();

?>