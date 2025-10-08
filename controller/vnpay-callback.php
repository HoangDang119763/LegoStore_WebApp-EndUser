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

    $name = preg_quote($name, '/');
    $regex = "/[?&]{$name}(=([^&#]*)|&|#|$)/";
    $results = preg_match($regex, $url, $matches);

    if (!$results) return null; 
    if (!$matches[2]) return '';

    return urldecode($matches[2]); 
}

function vnpay_callback() {
    global $database;
    date_default_timezone_set('Asia/Ho_Chi_Minh');

    $responseCode = $_GET['vnp_ResponseCode'];
    $result = [];

    if ($responseCode === '00') {
        $vnp_SecureHash = $_GET['vnp_SecureHash'];
        unset($_GET['vnp_SecureHash']);
        ksort($_GET);

        $hashdata = "";
        foreach ($_GET as $key => $value) {
            $hashdata .= '&' . urlencode($key) . "=" . urlencode($value);
        }

        $vnp_HashSecret = "KPOM2NG386CR71722Q0PKC0KBMQUMU0F";
        $secureHash = hash_hmac('sha512', $hashdata, $vnp_HashSecret);

        // Kiểm tra SecureHash
        // if ($secureHash === $vnp_SecureHash) {
            $orderInfo = getParameterByName('vnp_OrderInfo');
            $orderDetails = json_decode($orderInfo, true);
            $cart = json_decode($_COOKIE['checkedProducts'], true);
            $checkedAddress = json_decode($_COOKIE['checkedAddress'], true);
            $addressId = $checkedAddress['id'];
            $addressParts = array_map('trim', explode(',', $checkedAddress['value']));
            $address = $addressParts[0] ?? '';
            $ward = $addressParts[1] ?? '';
            $district = $addressParts[2] ?? '';
            $city = $addressParts[3] ?? '';
            // saveOrderAndDetails($database, $_SESSION['userId'], $orderDetails['discount'], "online", $_GET['vnp_Amount'] / 100);
            $orderResult = saveOrderAndDetails($database, $orderDetails['userId'], $address, $city, $district, $ward, $_GET['vnp_Amount'] / 100, "Thanh toán Online", $orderDetails['discount'], $cart);
            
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
        // } else {
        //     $result['status'] = 'error';
        //     $result['message'] = 'SecureHash không hợp lệ!';
        // }
    } else {
        $result['status'] = 'error';
        $result['message'] = 'Giao dịch không thành công!';
    }

    header('Content-Type: application/json');
    echo json_encode($result);
    $database->close();
    exit();
}

    vnpay_callback();

?>