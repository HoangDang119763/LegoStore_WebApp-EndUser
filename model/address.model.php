<?php 
function getAddressesByNguoiDungId($database, $nguoidungId) {
    // Câu lệnh SQL để thêm sản phẩm vào giỏ hàng
    $sqlGetAddresses = "SELECT id, address, city, ward, district FROM diachi WHERE nguoidung_id = ?";

    // Thực hiện câu lệnh thêm sản phẩm
    $resultGetAddresses = $database->executePrepared($sqlGetAddresses, [$nguoidungId]);

    if ($resultGetAddresses && $resultGetAddresses->num_rows > 0) {
        $addresses = $resultGetAddresses->fetch_all(MYSQLI_ASSOC);
        return (object) [
            "success" => true,
            "addresses" => $addresses
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy địa chỉ có sẵn nào"
        ];
    }
}

function removeAddressById($database, $nguoidungId, $addressId) {
    $sqlRemoveAddress = "DELETE FROM diachi
                                WHERE nguoidung_id = ?
                                  AND diachi.id = ?";

    // Thực hiện câu lệnh xóa
    $resultRemoveAddress = $database->executePrepared($sqlRemoveAddress, [$nguoidungId, $addressId]);

    // Kiểm tra kết quả xóa
    if ($resultRemoveAddress) {
        return (object) [
            "success" => true,
            "message" => "Xóa địa chỉ thành công"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Xóa địa chỉ thất bại"
        ];
    }
}

function checkAddress($database, $nguoidungId, $address, $city, $district, $ward) {
    // Đếm số lượng địa chỉ của người dùng
    $resultTotalAddresses = $database->totalByCondition("diachi", "", "nguoidung_id = ?", [$nguoidungId]);

    // Nếu không có địa chỉ nào, trả về false
    if ($resultTotalAddresses == 0) {
        return (object) [
            "success" => false,
            "message" => "Chưa có địa chỉ nào",
            "numaddresses" => $resultTotalAddresses
        ];
    }

    // Kiểm tra xem địa chỉ cụ thể có tồn tại hay không
    $resultCheckAddress = $database->selectByCondition("diachi", "nguoidung_id = ? AND address = ? AND city = ? AND district = ? AND ward = ?", [$nguoidungId, $address, $city, $district, $ward]);

    // Kiểm tra kết quả truy vấn
    if ($resultCheckAddress && $resultCheckAddress->num_rows > 0) {
        return (object) [
            "success" => true,
            "message" => "Đã có địa chỉ này"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Địa chỉ không tồn tại",
            "numaddresses" => $resultTotalAddresses
        ];
    }
}

function addAddress($database, $nguoidungId, $address, $city, $district, $ward) {
    // Câu lệnh SQL để thêm sản phẩm vào giỏ hàng
    $sqlAddAddress = "INSERT INTO diachi (address, city, district, ward, nguoidung_id) 
                            VALUES (?, ?, ?, ?, ?)";

    // Thực hiện câu lệnh thêm sản phẩm
    $result = $database->executePrepared($sqlAddAddress, [$address, $city, $district, $ward, $nguoidungId]);

    // Kiểm tra kết quả thêm sản phẩm
    if ($result) {
        $newAddressId = $database->conn->insert_id;
        return (object) [
            "success" => true,
            "message" => "Thêm địa chỉ thành công",
            "newaddress" => [
                "id" => $newAddressId,
                "address" => $address,
                "city" => $city,
                "district" => $district,
                "ward" => $ward]
            ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Thêm địa chỉ thất bại"
        ];
    }
}

function updateAddressById($database, $nguoidungId, $addressId, $address, $city, $district, $ward) {
    $sqlUpdateAddress = "UPDATE diachi
    SET address = ?,
        city = ?,
        district = ?,
        ward = ?
    WHERE nguoidung_id = ?
      AND diachi.id = ?";

    $resultUpdateAddress = $database->executePrepared($sqlUpdateAddress, [$address, $city, $district, $ward, $nguoidungId, $addressId]);

    if ($resultUpdateAddress) {
        return (object) [
            "success" => true,
            "message" => "Cập nhật địa chỉ thành công"
            ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Cập nhật địa chỉ thất bại"
        ];
    }
}

function checkAddressUpdate($database, $nguoidungId, $addressId, $address, $city, $district, $ward) {
    // Đếm số lượng địa chỉ của người dùng (trừ địa chỉ đang kiểm tra)
    $resultTotalAddresses = $database->totalByCondition("diachi", "", "nguoidung_id = ? AND id != ?", [$nguoidungId, $addressId]);

    // Nếu không có địa chỉ nào, trả về false
    if (!$resultTotalAddresses || $resultTotalAddresses == 0) {
        return (object) [
            "success" => false,
            "message" => "Chưa có địa chỉ nào",
            "numaddresses" => $resultTotalAddresses
        ];
    }

    // Kiểm tra xem địa chỉ cụ thể có tồn tại hay không
    $resultCheckAddress = $database->selectByCondition("diachi", "nguoidung_id = ? AND address = ? AND city = ? AND district = ? AND ward = ? AND id != ?", [$nguoidungId, $address, $city, $district, $ward, $addressId]);

    // Kiểm tra kết quả truy vấn
    if ($resultCheckAddress && $resultCheckAddress->num_rows > 0) {
        return (object) [
            "success" => true,
            "message" => "Đã có địa chỉ này"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Địa chỉ không tồn tại",
            "numaddresses" => $resultTotalAddresses
        ];
    }
}

function checkValidAddress($database, $nguoidungId, $addressId, $address, $city, $district, $ward) {
    // Kiểm tra địa chỉ có tồn tại không
    $resultCheckAddress = $database->selectByCondition(
        "diachi",
        "nguoidung_id = ? AND address = ? AND city = ? AND district = ? AND ward = ? AND id = ?",
        [$nguoidungId, $address, $city, $district, $ward, $addressId]
    );

    if ($resultCheckAddress && $resultCheckAddress->num_rows > 0) {
        return (object) [
            "success" => true,
            "message" => "Địa chỉ hợp lệ"
        ];
    }

    // Kiểm tra tổng số địa chỉ của người dùng
    $resultTotalAddresses = $database->totalByCondition("diachi", "", "nguoidung_id = ?", [$nguoidungId]) ?? 0;

    if ($resultTotalAddresses == 0) {
        return (object) [
            "success" => false,
            "message" => "Chưa có địa chỉ nào",
            "numaddresses" => $resultTotalAddresses
        ];
    }

    return (object) [
        "success" => false,
        "message" => "Địa chỉ không tồn tại"
    ];
}


?>