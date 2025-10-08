<?php
include_once('../model/address.model.php');
include_once('../model/connect.php');
$database = new connectDB();
session_start();
const MAXADDRESS = 3;

if (isset($_POST['function'])) {
  $function = $_POST['function'];
  switch ($function) {
    case 'renderaddresses':
      funcrenderaddresses();
      break;
    case 'removeaddressbyid':
        funcremoveaddressbyid();
        break;
    case 'checkaddress':
        funccheckaddress();
        break;
    case 'addaddress':
        funcaddaddress();
        break;
    case 'updateaddress':
        funcupdateaddress();
        break;
  }
}

function funcrenderaddresses() {
    global $database;
    if (isset($_SESSION['userId']) && $_SESSION['userId']) {
        $nguoidungId = $_SESSION['userId'];

        $getAddressesResult = getAddressesByNguoiDungId($database, $nguoidungId);
        header('Content-Type: application/json');
        echo json_encode($getAddressesResult);
    }
    $database->close();
}

function funcremoveaddressbyid() {
    global $database;
    if (isset($_POST['diachi_id'])  && $_POST['diachi_id'] && isset($_SESSION['userId']) && $_SESSION['userId']) {
        $nguoidungId = $_SESSION['userId'];
        $diachiId = $_POST['diachi_id'];
        $removeAddressResult = removeAddressById($database, $nguoidungId, $diachiId);
        header('Content-Type: application/json');
        echo json_encode($removeAddressResult);
    }
    $database->close();
}

function funccheckaddress() {
    global $database;
    if (isset($_SESSION['userId']) && $_SESSION['userId']
        && isset($_POST['address'])  && $_POST['address']
        && isset($_POST['city'])  && $_POST['city']
        && isset($_POST['district'])  && $_POST['district']
        && isset($_POST['ward'])  && $_POST['ward']) {
        $nguoidungId = $_SESSION['userId'];
        $address = $_POST['address'];
        $city = $_POST['city'];
        $district = $_POST['district'];
        $ward = $_POST['ward'];

        $checkAddressResult = checkAddress($database, $nguoidungId, $address, $city, $district, $ward);
        header('Content-Type: application/json');
        echo json_encode($checkAddressResult);
    }
    $database->close();
}

function funcupdateaddress() {
    global $database;
    if (isset($_SESSION['userId']) && $_SESSION['userId']
        && isset($_POST['addressId']) && intval($_POST['addressId']) > 0
        && isset($_POST['address']) && trim($_POST['address']) !== ''
        && isset($_POST['city']) && trim($_POST['city']) !== ''
        && isset($_POST['district']) && trim($_POST['district']) !== ''
        && isset($_POST['ward']) && trim($_POST['ward']) !== '') {
        
        $nguoidungId = $_SESSION['userId'];
        $addressId = intval($_POST['addressId']); // Ép kiểu số nguyên
        $address = trim($_POST['address']);
        $city = trim($_POST['city']);
        $district = trim($_POST['district']);
        $ward = trim($_POST['ward']);

        // Kiểm tra địa chỉ
        $checkAddressResult = checkAddressUpdate($database, $nguoidungId, $addressId, $address, $city, $district, $ward);
        if(!$checkAddressResult->success) {
            $updateAddressResult = updateAddressById($database, $nguoidungId, $addressId, $address, $city, $district, $ward);
            responseJson($updateAddressResult);
        } else {
            // Trả về false . địa chỉ đã có
            responseError("Đã có địa chỉ này!");
        }
    }
    $database->close();
}

function funcaddaddress() {
    global $database;
    if (isset($_SESSION['userId']) && $_SESSION['userId']
        && isset($_POST['address'])  && trim($_POST['address']) !== ''
        && isset($_POST['city'])  && trim($_POST['city']) !== ''
        && isset($_POST['district'])  && trim($_POST['district']) !== ''
        && isset($_POST['ward'])  && trim($_POST['ward']) !== '') {

        $nguoidungId = $_SESSION['userId'];
        $address = trim($_POST['address']);
        $city = trim($_POST['city']);
        $district = trim($_POST['district']);
        $ward = trim($_POST['ward']);

        // Kiểm tra coi có trùng hay không - Nếu không trùng thì trả về false
        $checkAddressResult = checkAddress($database, $nguoidungId, $address, $city, $district, $ward);
        if(!$checkAddressResult->success) {
            if ($checkAddressResult->numaddresses < MAXADDRESS) {
                $addAddressResult = addAddress($database, $nguoidungId, $address, $city, $district, $ward);
                responseJson($addAddressResult);
            } else {
                // Trả về false
                responseError("Đã có tối đa 3 địa chỉ có sẵn!");
            }
        } else {
            // Trả về false . địa chỉ đã có
            responseError("Đã có địa chỉ này!");
        }
    }
    $database->close();
}

function responseJson($data) {
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}


function responseError($message) {
    responseJson(["success" => false, "message" => $message, "logged" => true]);
}

?>