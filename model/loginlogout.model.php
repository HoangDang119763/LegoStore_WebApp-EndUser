<?php

function checkLogin($database, $username, $password)
{
    $sqlCheckLogin = "SELECT 
                        nguoidung.id AS nguoidung_id,
                        taikhoan.type_account,
                        taikhoan.trangthai_id,
                        taikhoan.password
                    FROM 
                        taikhoan
                    LEFT JOIN 
                        nguoidung ON taikhoan.id = nguoidung.taikhoan_id
                    WHERE 
                        taikhoan.username = ?";

    // Sử dụng prepared statements để tránh SQL Injection
    $result = $database->executePrepared($sqlCheckLogin, [$username]);

    // Kiểm tra xem có tồn tại không?
    if ($result && $result->num_rows === 0) {
        // $database->close(); // Đóng kết nối
        return (object) [
            "success" => false,
            "message" => "Hệ thống không tồn tại tài khoản này!"
        ];
    }

    $row = $result->fetch_assoc();

    // Chặn không cho tài khoản admin, nhân viên đăng nhập mua hàng
    // type_account == 0 tức là admin, nhân viên, 1 là khách hàng
    if ($row['type_account'] != '1') {
        // $database->close(); // Đóng kết nối
        return (object) [
            "success" => false,
            "message" => "Tài khoản không đủ quyền truy cập!"
        ];
    }

    // Kiểm tra trạng thái tài khoản
    if ($row['trangthai_id'] == 0) {
        // $database->close(); // Đóng kết nối
        return (object) [
            "success" => false,
            "status" => $row['trangthai_id'],
            "message" => "Tài khoản của bạn đã bị khoá!"
        ];
    }

    // So sánh mật khẩu nhập vào với mật khẩu trong cơ sở dữ liệu
    if (!password_verify($password, $row['password'])) {
        // $database->close(); // Đóng kết nối
        return (object) [
            "success" => false,
            "message" => "Tài khoản hoặc mật khẩu không chính xác!"
        ];
    }

    // $database->close(); // Đóng kết nối
    return (object) [
        "success" => true,
        "status" => $row['trangthai_id'],
        "message" => "Đăng nhập thành công!",
        "nguoidungId" => $row['nguoidung_id']
    ];
}
function registerNewAccount($database, $username, $email, $password)
{
    // Mã hóa mật khẩu
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Thực hiện truy vấn để tạo tài khoản
    $sqlInsertAccount = "INSERT INTO taikhoan (username, password, trangthai_id, type_account, created_at) 
                        VALUES (?, ?, 1, 1, NOW())";

    // Thêm tài khoản vào cơ sở dữ liệu
    $resultAccount = $database->executePrepared($sqlInsertAccount, [$username, $hashedPassword]);

    if ($resultAccount) {
        // Lấy ID của tài khoản vừa tạo
        $taikhoan_id = $database->conn->insert_id; // Sử dụng conn để lấy insert_id

        // Thực hiện truy vấn để thêm thông tin người dùng
        $sqlInsertUserInfo = "INSERT INTO nguoidung (fullname, email, phone, taikhoan_id, chucvu_id, picture, date_of_birth)
                              VALUES (?, ?, '', ?, 1,'./assets/img/user-img/user_default.png', '')";
        $resultUserInfo = $database->executePrepared($sqlInsertUserInfo, [$username, $email, $taikhoan_id]);

        if ($resultUserInfo) {
            // $database->close();
            return (object) [
                'success' => true,
                'message' => "Đăng ký thành công"
            ];
        } else {
            // $database->close();
            return (object) [
                'success' => false,
                'message' => "Đã xảy ra lỗi khi thêm thông tin người dùng."
            ];
        }
    } else {
        // $database->close();
        return (object) [
            'success' => false,
            'message' => "Đã xảy ra lỗi khi tạo tài khoản."
        ];
    }
}

function checkRegister($database, $username, $email)
{
    // Kiểm tra username có tồn tại hay chưa
    $resultUsername = $database->selectByCondition("taikhoan", "username = ?", [$username]);
    if ($resultUsername->num_rows > 0) {
        // $database->close();
        return (object) [
            "success" => false,
            "existUsername" => true,
            "existEmail" => false,
            "message" => "Hệ thống đã tồn tại username"
        ];
    }

    // Kiểm tra email có tồn tại hay chưa
    $resultEmail = $database->selectByCondition("nguoidung", "email = ?", [$email]);
    if ($resultEmail->num_rows > 0) {
        // $database->close();
        return (object) [
            "success" => false,
            "existUsername" => false,
            "existEmail" => true,
            "message" => "Hệ thống đã tồn tại email"
        ];
    }

    // $database->close();
    // Nếu username và email đều không tồn tại
    return (object) [
        "success" => true,
        "existUsername" => false,
        "existEmail" => false,
        "message" => "Username và email có thể được sử dụng."
    ];
}
?>