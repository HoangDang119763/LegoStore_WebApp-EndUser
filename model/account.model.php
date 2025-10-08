<?php 
function checkCurrentPassword($database, $nguoidungId, $currPass) {
    // Đếm số lượng địa chỉ của người dùng
    $sqlCheckCurrPass = "SELECT password 
                      FROM taikhoan 
                      WHERE id = (SELECT taikhoan_id FROM nguoidung WHERE id = ?)";

    $result = $database->executePrepared($sqlCheckCurrPass, [$nguoidungId]);

    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();

        if (!password_verify($currPass, $row['password'])) {
            return (object) [
                "success" => false,
                "message" => "Mật khẩu hiện tại không chính xác!"
            ];
        } else {
            return (object) [
                "success" => true,
                "message" => "Mật khẩu hiện tại chính xác!"
            ];
        }
    } else {
        return (object) [
            "success" => false,
            "message" => "Người dùng không tồn tại!"
        ];
    }
}

function updatePassword($database, $nguoidungId, $newPass) {
    // Băm mật khẩu mới
    $hashedPassword = password_hash($newPass, PASSWORD_DEFAULT);

    // Câu lệnh SQL để cập nhật mật khẩu
    $sqlUpdatePassword = "UPDATE taikhoan
                          SET password = ?
                          WHERE id = (SELECT taikhoan_id FROM nguoidung WHERE id = ?)";

    // Thực hiện câu lệnh cập nhật
    $resultUpdatePassword = $database->executePrepared($sqlUpdatePassword, [$hashedPassword, $nguoidungId]);

    if ($resultUpdatePassword) {
        return (object) [
            "success" => true,
            "message" => "Đổi mật khẩu thành công"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Đổi mật khẩu thất bại"
        ];
    }
}

function getInformation($database, $nguoidungId) {
    $sqlGetInformation = "SELECT 
                                taikhoan.username,
                                nguoidung.fullname,
                                nguoidung.email,
                                nguoidung.phone,
                                nguoidung.picture,
                                nguoidung.date_of_birth 
                            FROM 
                                nguoidung 
                            JOIN 
                                taikhoan ON taikhoan.id = nguoidung.taikhoan_id
                            WHERE 
                                nguoidung.id = ?";

    $result = $database->executePrepared($sqlGetInformation, [$nguoidungId]);

    // Đóng kết nối ngay sau khi thực hiện truy vấn
    

    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();
        return (object) [
            "success" => true,
            "message" => "Lấy thông tin người dùng thành công",
            "info" => $row
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Người dùng không tồn tại!"
        ];
    }
}

function updateUser($database, $nguoidungId, $fullname, $phone, $dateofbirth, $picture) {
    // Câu lệnh SQL để cập nhật thông tin người dùng
    $sqlUpdateUser = "UPDATE nguoidung
                          SET fullname = ?,
                              phone = ?,
                              date_of_birth = ?,
                              picture = ?
                          WHERE id = ?";

    // Thực hiện câu lệnh cập nhật
    $resultUpdateUser = $database->executePrepared($sqlUpdateUser, [$fullname, $phone, $dateofbirth, $picture, $nguoidungId]);

    if ($resultUpdateUser) {
        return (object) [
            "success" => true,
            "message" => "Cập nhật thông tin thành công"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Cập nhật thông tin thất bại"
        ];
    }
}

?>