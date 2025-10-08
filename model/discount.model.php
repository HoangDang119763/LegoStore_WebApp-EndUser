<?php 
function getAllPromotions($database) {
    $sql = "SELECT
                khuyenmai.type,
                khuyenmai.profit
            FROM
                khuyenmai
            WHERE 
                khuyenmai.endDate >= ?
                AND khuyenmai.startDate <= ?";
    $currentTime = date('Y-m-d H:i:s'); 
    $result = $database->executePrepared($sql, [$currentTime, $currentTime]);
    
    if ($result && $result->num_rows > 0) {
        $discounts = $result->fetch_all(MYSQLI_ASSOC);

        return (object) [
            "success" => true,
            "message" => "Lưu đơn hàng thành công!",
            "discounts" => $discounts // Sửa ở đây
        ];
    }

    return (object) [
        "success" => false,
        "message" => "Không có khuyến mãi nào!"
    ];
} 

function getValidPromotionById($database, $discountId) {
    $sql = "SELECT
                khuyenmai.type,
                khuyenmai.profit,
                khuyenmai.code
            FROM
                khuyenmai
            WHERE 
                khuyenmai.id = ?
                AND khuyenmai.endDate >= ?
                AND khuyenmai.startDate <= ?";

    $currentTime = date('Y-m-d H:i:s'); 
    $result = $database->executePrepared($sql, [$discountId, $currentTime, $currentTime]);

    // Kiểm tra nếu không có kết quả
    if (!$result || mysqli_num_rows($result) == 0) {
        return (object) [
            "success" => false,
            "message" => "Khuyến mãi không hợp lệ!"
        ];
    }

    // Lấy dữ liệu dưới dạng mảng
    $discount = $result->fetch_assoc();

    return (object) [
        "success" => true,
        "message" => "Khuyến mãi hợp lệ!",
        "discount" => $discount // Trả về thông tin chi tiết của khuyến mãi
    ];
}


function getValidPromotionByCode($database, $discountCode) {
    $sql = "SELECT
                khuyenmai.id,
                khuyenmai.name,
                khuyenmai.type,
                khuyenmai.profit
            FROM
                khuyenmai
            WHERE 
                khuyenmai.code = ?
                AND khuyenmai.endDate >= ?
                AND khuyenmai.startDate <= ?";

    $currentTime = date('Y-m-d H:i:s'); 
    $result = $database->executePrepared($sql, [$discountCode, $currentTime, $currentTime]);

    // Kiểm tra nếu không có kết quả
    if (!$result || mysqli_num_rows($result) == 0) {
        return (object) [
            "success" => false,
            "message" => "Khuyến mãi không hợp lệ!"
        ];
    }

    // Chuyển kết quả thành mảng
    $discount = $result->fetch_assoc();

    // Nếu tìm thấy khuyến mãi, trả về thông tin
    return (object) [
        "success" => true,
        "message" => "Khuyến mãi hợp lệ!",
        "discount" => $discount // Trả về thông tin chi tiết của khuyến mãi
    ];
}

?> 