<?php
include_once('../model/order.model.php');
include_once('../model/cart.model.php');
include_once('../model/discount.model.php');
include_once('../model/address.model.php');
include_once('../model/connect.php');
$database = new connectDB();
session_start();

if (isset($_POST['function'])) {
    $function = $_POST['function'];
    switch ($function) {
        case 'getordersbytrangthaiId':
            funcgetordersbytrangthaiId();
            break;
        case 'getorderdetailbyid':
            funcgetorderdetailbyid();
            break;
        case 'buyoffline':
            funcbuyoffline();
            break;
        case 'confirmvnpay':
            funcconfirmvnpay();
            break;
        case 'processMoMoPayment':
            processMoMoPayment(); 
            break;
        case 'requestcancelorder':
            funcrequestcancelorder();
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

function funcrequestcancelorder() {
    global $database;
    checkLogin();
    if (!isset($_POST['orderId']) || !is_numeric($_POST['orderId']) || intval($_POST['orderId']) <= 0) {
        responseError("Mã đơn hàng không hợp lệ.");
    }

    $nguoidungId = $_SESSION['userId'];
    $orderId = intval($_POST['orderId']);

    // Kiểm tra order này có thật sự thuộc về người này và có trạng thái có thể hủy được không là 6
    $resultCheckOrder = checkValidOrderForCancel($database, $nguoidungId, $orderId);
    if (!$resultCheckOrder->success) {
        responseError($resultCheckOrder->message);
    }

    $resultCancel = cancelOrder($database, $orderId);

    responseJson($resultCancel);

    $database->close(); 
}

function funcgetordersbytrangthaiId() {
    global $database;
    checkLogin();

    if (!isset($_POST['trangthaiId']) || !is_numeric($_POST['trangthaiId']) || intval($_POST['trangthaiId']) <= 0) {
        responseError("Trạng thái đơn hàng không hợp lệ.");
    }
    
    if (!isset($_POST['numorder']) || ($_POST['numorder'] !== 'all' && (!is_numeric($_POST['numorder']) || intval($_POST['numorder']) <= 0))) {
        responseError("Số lượng đơn hàng không hợp lệ.");
    }
    
    $nguoidungId = $_SESSION['userId'];
    $trangthaiId = intval($_POST['trangthaiId']);
    $numorder = $_POST['numorder'];

    // Kiểm tra nếu numorder là 'all' thì truyền null để không giới hạn số lượng
    if ($numorder === 'all') {
        $result = getOrdersByTrangthaiId($database, $nguoidungId, $trangthaiId, 1, null);
    } else {
        $result = getOrdersByTrangthaiId($database, $nguoidungId, $trangthaiId, 1, intval($numorder));
    }

    responseJson($result);
    $database->close(); // Đóng kết nối
}


function funcgetorderdetailbyid() {
    global $database;
    checkLogin();

    if (!isset($_POST['orderId']) || !is_numeric($_POST['orderId']) || intval($_POST['orderId']) <= 0) {
        responseError("Mã đơn hàng không hợp lệ.");
    }

    $nguoidungId = $_SESSION['userId'];
    $orderId = intval($_POST['orderId']);

    $result = getOrderDetailById($database, $nguoidungId, $orderId);
    responseJson($result);
    $database->close(); // Đóng kết nối
}

function funcbuyoffline() {
    global $database;
    checkLogin();

    $nguoidungId = $_SESSION['userId'];

    // Lấy giỏ hàng từ cookie
    if (!isset($_COOKIE['checkedProducts'])) {
        responseError('Có lỗi xảy ra khi lưu đơn hàng: Giỏ hàng không tồn tại.');
    }

    $cart = json_decode($_COOKIE['checkedProducts'], true);
    if (empty($cart)) {
        responseError("Giỏ hàng trống, không thể lưu đơn hàng!");
    }

    // Kiểm tra giỏ hàng hợp lệ
    $resultCheckCart = checkValidCart($database, $nguoidungId, $cart);
    if (!$resultCheckCart->success) {
        responseError($resultCheckCart->message);
    }

    // Lấy địa chỉ từ cookie
    if (!isset($_COOKIE['checkedAddress'])) {
        responseError('Có lỗi xảy ra khi lưu đơn hàng: Địa chỉ không tồn tại.');
    }
    
    $checkedAddress = json_decode($_COOKIE['checkedAddress'], true);
    if (!$checkedAddress) {
        responseError("Địa chỉ không hợp lệ!");
    }

    $addressId = $checkedAddress['id'];
    $addressParts = array_map('trim', explode(',', $checkedAddress['value']));
    $address = $addressParts[0] ?? '';
    $ward = $addressParts[1] ?? '';
    $district = $addressParts[2] ?? '';
    $city = $addressParts[3] ?? '';
    
    // Kiểm tra địa chỉ hợp lệ
    $resultCheckAddress = checkValidAddress($database, $nguoidungId, $addressId, $address, $city, $district, $ward);
    if (!$resultCheckAddress->success) {
        responseError($resultCheckAddress->message);
    }

    // Kiểm tra mã giảm giá (nếu có)
    $discountCode = isset($_POST['discountCode']) ? intval($_POST['discountCode']) : null;
    if ($discountCode) {
        $resultCheckDiscountCode = getValidPromotionById($database, $discountCode);
        if (!$resultCheckDiscountCode->success) {
            responseError($resultCheckDiscountCode->message);
        }
    }

    // Tính tổng tiền giỏ hàng
    $totalPrice = array_reduce($cart, function ($sum, $product) {
        return $sum + ($product['quantity'] * $product['selling_price']);
    }, 0);

    // Áp dụng khuyến mãi (nếu có)
    if ($discountCode) {
        $discount = $resultCheckDiscountCode->discount;
        if ($discount['type'] == 1) { 
            $totalPrice *= (1 - ($discount['profit'] / 100)); // Giảm theo %
        } elseif ($discount['type'] == 2) { 
            $totalPrice -= $discount['profit']; // Giảm theo số tiền cụ thể
        }
        
        $totalPrice = max(0, $totalPrice); // Đảm bảo tổng tiền không âm
    }

    // Kiểm tra tổng tiền gửi từ client
    if (!isset($_POST['total']) || bccomp($_POST['total'], $totalPrice, 2) !== 0) {
        responseError('Tổng tiền không trùng khớp, không thể lưu đơn hàng!');
    }

    // Lưu đơn hàng (dùng transaction để đảm bảo dữ liệu)
    $database->conn->begin_transaction();
    try {
        $orderResult = saveOrderAndDetails($database, $nguoidungId, $address, $city, $district, $ward, $totalPrice, "Thanh toán khi nhận hàng", $discountCode, $cart);
        if (!$orderResult->success) {
            throw new Exception($orderResult->message);
        }
        
        // Xóa cookie sau khi đặt hàng thành công
        setcookie('checkedProducts', '', time() - 3600, '/');
        setcookie('checkedAddress', '', time() - 3600, '/');

        removeOrderCart($database, $nguoidungId, $cart);

        

        $database->conn->commit();
        $_SESSION['order_success'] = true;
        
        echo json_encode(['code' => '00', 'message' => 'Mua hàng thành công!', 'data' => 'index.php?page=order_success']);
    } catch (Exception $e) {
        $database->conn->rollback();
        responseError('Có lỗi xảy ra khi lưu đơn hàng: ' . $e->getMessage());
    }
    $database->close();
}

function funcconfirmvnpay() {
    global $database;
    checkLogin();

    $nguoidungId = $_SESSION['userId'];

    // Lấy giỏ hàng từ cookie
    if (!isset($_COOKIE['checkedProducts'])) {
        responseError('Có lỗi xảy ra khi lưu đơn hàng: Giỏ hàng không tồn tại.');
    }

    $cart = json_decode($_COOKIE['checkedProducts'], true);
    if (empty($cart)) {
        responseError("Giỏ hàng trống, không thể lưu đơn hàng!");
    }

    // Kiểm tra giỏ hàng hợp lệ
    $resultCheckCart = checkValidCart($database, $nguoidungId, $cart);
    if (!$resultCheckCart->success) {
        responseError($resultCheckCart->message);
    }

    // Lấy địa chỉ từ cookie
    if (!isset($_COOKIE['checkedAddress'])) {
        responseError('Có lỗi xảy ra khi lưu đơn hàng: Địa chỉ không tồn tại.');
    }
    
    $checkedAddress = json_decode($_COOKIE['checkedAddress'], true);
    if (!$checkedAddress) {
        responseError("Địa chỉ không hợp lệ!");
    }

    $addressId = $checkedAddress['id'];
    $addressParts = array_map('trim', explode(',', $checkedAddress['value']));
    $address = $addressParts[0] ?? '';
    $ward = $addressParts[1] ?? '';
    $district = $addressParts[2] ?? '';
    $city = $addressParts[3] ?? '';
    
    // Kiểm tra địa chỉ hợp lệ
    $resultCheckAddress = checkValidAddress($database, $nguoidungId, $addressId, $address, $city, $district, $ward);
    if (!$resultCheckAddress->success) {
        responseError($resultCheckAddress->message);
    }

    // Kiểm tra mã giảm giá (nếu có)
    $discountCode = isset($_POST['discountCode']) ? intval($_POST['discountCode']) : null;
    if ($discountCode) {
        $resultCheckDiscountCode = getValidPromotionById($database, $discountCode);
        if (!$resultCheckDiscountCode->success) {
            responseError($resultCheckDiscountCode->message);
        }
    }

    // Tính tổng tiền giỏ hàng
    $totalPrice = array_reduce($cart, function ($sum, $product) {
        return $sum + ($product['quantity'] * $product['selling_price']);
    }, 0);

    // Áp dụng khuyến mãi (nếu có)
    if ($discountCode) {
        $discount = $resultCheckDiscountCode->discount;
        if ($discount['type'] == 1) { 
            $totalPrice *= (1 - ($discount['profit'] / 100)); // Giảm theo %
        } elseif ($discount['type'] == 2) { 
            $totalPrice -= $discount['profit']; // Giảm theo số tiền cụ thể
        }
        
        $totalPrice = max(0, $totalPrice); // Đảm bảo tổng tiền không âm
    }

    // Kiểm tra tổng tiền gửi từ client
    if (!isset($_POST['total']) || bccomp($_POST['total'], $totalPrice, 2) !== 0) {
        responseError('Tổng tiền không trùng khớp, không thể lưu đơn hàng! '.$totalPrice .$_POST['total'].$discountCode);
    }

    // Không lỗi

    date_default_timezone_set('Asia/Ho_Chi_Minh');

    $vnp_TmnCode = "IUADTO4D";
    $vnp_HashSecret = "KPOM2NG386CR71722Q0PKC0KBMQUMU0F";
    $vnp_Url = "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html";
    $vnp_Returnurl = "http://localhost/web2-main/controller/vnpay-callback.php";
    $startTime = date("YmdHis");
    $expire = date('YmdHis', strtotime('+15 minutes', strtotime($startTime)));

    $vnp_TxnRef = time() . "";
    $discount = $discountCode;
    $vnp_OrderInfo = json_encode(['discount' => $discount, 'userId' => $nguoidungId]);
    $vnp_OrderType = 'billpayment';

    $vnp_Amount = $totalPrice * 100; // Tính số tiền
    $vnp_Locale = 'vn';
    $vnp_BankCode = 'NCB';
    $vnp_IpAddr = $_SERVER['REMOTE_ADDR'];

    $vnp_ExpireDate = $expire;

    $inputData = array(
        "vnp_Version" => "2.1.0",
        "vnp_TmnCode" => $vnp_TmnCode,
        "vnp_Amount" => $vnp_Amount,
        "vnp_Command" => "pay",
        "vnp_CreateDate" => date('YmdHis'),
        "vnp_CurrCode" => "VND",
        "vnp_IpAddr" => $vnp_IpAddr,
        "vnp_Locale" => $vnp_Locale,
        "vnp_OrderInfo" => $vnp_OrderInfo,
        "vnp_OrderType" => $vnp_OrderType,
        "vnp_ReturnUrl" => $vnp_Returnurl,
        "vnp_TxnRef" => $vnp_TxnRef,
        "vnp_ExpireDate" => $vnp_ExpireDate,
    );


    if (isset($vnp_BankCode) && $vnp_BankCode != "") {
        $inputData['vnp_BankCode'] = $vnp_BankCode;
    }

    ksort($inputData);
    $query = "";
    $i = 0;
    $hashdata = "";
    foreach ($inputData as $key => $value) {
        if ($i == 1) {
            $hashdata .= '&' . urlencode($key) . "=" . urlencode($value);
        } else {
            $hashdata .= urlencode($key) . "=" . urlencode($value);
            $i = 1;
        }
        $query .= urlencode($key) . "=" . urlencode($value) . '&';
    }

    $vnp_Url = $vnp_Url . "?" . $query;
    if (isset($vnp_HashSecret)) {
        $vnpSecureHash = hash_hmac('sha512', $hashdata, $vnp_HashSecret); 
        $vnp_Url .= 'vnp_SecureHash=' . $vnpSecureHash;
    }

    $returnData = array(
        'code' => '00',
        'message' => 'success',
        'data' => $vnp_Url
    );
    header('Content-Type: application/json');
    echo json_encode($returnData);
    exit;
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

function processMoMoPayment() {
    global $database;
    checkLogin();

    $nguoidungId = $_SESSION['userId'];
    $partnerCode = 'MOMOBKUN20180529';
    $accessKey = 'klm05TvNBzhg7h7j';
    $secretKey = 'at67qH6mk8w5Y1nAyMoYKMWACiEi2bsa';
    
    $orderId = time() . "";
    $redirectUrl = "http://localhost/web2-main/controller/momo-callback.php";
    $ipnUrl = "http://localhost/web2-main/controller/momo-callback.php";
    

    // Kiểm tra dữ liệu từ POST
    if (!isset($_POST['total']) || !is_numeric($_POST['total'])) {
        responseError("Số tiền không hợp lệ.");
    }

    // Lấy giỏ hàng từ cookie
    if (!isset($_COOKIE['checkedProducts'])) {
        responseError('Có lỗi xảy ra khi lưu đơn hàng: Giỏ hàng không tồn tại.');
    }

    $cart = json_decode($_COOKIE['checkedProducts'], true);
    if (empty($cart)) {
        responseError("Giỏ hàng trống, không thể lưu đơn hàng!");
    }

    // Kiểm tra giỏ hàng hợp lệ
    $resultCheckCart = checkValidCart($database, $nguoidungId, $cart);
    if (!$resultCheckCart->success) {
        responseError($resultCheckCart->message);
    }

    // Tính tổng tiền giỏ hàng
    $totalPrice = array_reduce($cart, function ($sum, $product) {
        return $sum + ($product['quantity'] * $product['selling_price']);
    }, 0);

    // Kiểm tra mã giảm giá (nếu có)
    $discountCode = isset($_POST['discountCode']) ? intval($_POST['discountCode']) : null;
    if ($discountCode) {
        $resultCheckDiscountCode = getValidPromotionById($database, $discountCode);
        if (!$resultCheckDiscountCode->success) {
            responseError($resultCheckDiscountCode->message);
        }

        // Áp dụng khuyến mãi
        $discount = $resultCheckDiscountCode->discount;
        $code = $discount['code'];
        if ($discount['type'] == 1) { 
            $totalPrice *= (1 - ($discount['profit'] / 100)); // Giảm theo %
        } elseif ($discount['type'] == 2) { 
            $totalPrice -= $discount['profit']; // Giảm theo số tiền cụ thể
        }
        
        $totalPrice = max(0, $totalPrice); // Đảm bảo tổng tiền không âm
    }

    // Kiểm tra tổng tiền gửi từ client
    if (!isset($_POST['total']) || bccomp($_POST['total'], $totalPrice, 2) !== 0) {
        responseError('Tổng tiền không trùng khớp, không thể lưu đơn hàng!');
    }

    // Không lỗi
    date_default_timezone_set('Asia/Ho_Chi_Minh');
    $requestId = time() . "";
    $discount = $discountCode;
    $requestType = "payWithATM";
    // $orderInfo = json_encode(['discount' => $discount, 'userId' => $nguoidungId]);

    if ($discountCode) {
        $orderInfo = "Khuyến mãi: $code";
    } else {
        $orderInfo = "Khuyến mãi: Không có";
    }

    $extraData = json_encode(['discount' => $discount, 'userId' => $nguoidungId]);
    // Tạo chữ ký HMAC SHA256
    $rawHash = "accessKey=" . $accessKey . "&amount=" . $totalPrice . "&extraData=" . $extraData . "&ipnUrl=" . $ipnUrl . "&orderId=" . $orderId . "&orderInfo=" . $orderInfo . "&partnerCode=" . $partnerCode . "&redirectUrl=" . $redirectUrl . "&requestId=" . $requestId . "&requestType=" . $requestType;
    $signature = hash_hmac("sha256", $rawHash, $secretKey);

    // Dữ liệu gửi đi
    $data = array(
        'partnerCode' => $partnerCode,
        'partnerName' => "Test",
        "storeId" => "MomoTestStore",
        'requestId' => $requestId,
        'amount' => $totalPrice,
        'orderId' => $orderId,
        'orderInfo' => $orderInfo,
        'redirectUrl' => $redirectUrl,
        'ipnUrl' => $ipnUrl,
        'lang' => 'vi',
        'extraData' => $extraData,
        'requestType' => $requestType,
        'signature' => $signature
    );

    $result = execPostRequest("https://test-payment.momo.vn/v2/gateway/api/create", json_encode($data));
    $jsonResult = json_decode($result, true); 

    // Kiểm tra kết quả trả về
    if (isset($jsonResult['payUrl'])) {
        // header('Location: ' . $jsonResult['payUrl']);
        responseJson(["success" => true, "data" => $jsonResult['payUrl']]);
        exit; // Dừng script sau khi chuyển hướng
    } else {
        // Nếu không có payUrl, in ra thông báo lỗi
        responseError("Có lỗi xảy ra: " . $jsonResult['message']);
    }
}

function execPostRequest($url, $data) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "POST");
    curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, array(
        'Content-Type: application/json',
        'Content-Length: ' . strlen($data))
    );
    curl_setopt($ch, CURLOPT_TIMEOUT, 5);
    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 5);
    
    // Execute post
    $result = curl_exec($ch);
    
    // Check for cURL errors
    if ($result === false) {
        echo 'Curl error: ' . curl_error($ch);
        curl_close($ch);
        exit;
    }

    // Close connection
    curl_close($ch);
    return $result;
}

function responseError($message) {
    responseJson(["success" => false, "message" => $message, "logged" => true]);
}
?>