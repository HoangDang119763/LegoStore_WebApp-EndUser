<?php 
function getOrdersByTrangthaiId($database, $nguoidungId, $trangthaiId, $orderBy = null, $ordersPerPage = null) {
    $orderDirection = ($orderBy === 1) ? "DESC" : "ASC";
    // Truy vấn để lấy danh sách ID đơn hàng theo số lượng yêu cầu
    $sqlGetOrderIds = "SELECT pb.id FROM phieuban pb
                    WHERE pb.nguoidung_id = ? AND pb.trangthai_id = ?
                    ORDER BY pb.id $orderDirection";

    // Nếu `$ordersPerPage` không phải null, thêm LIMIT
    $params = [$nguoidungId, $trangthaiId];
    if ($ordersPerPage !== null) {
        $sqlGetOrderIds .= " LIMIT ?";
        $params[] = $ordersPerPage;
    }

    $resultOrderIds = $database->executePrepared($sqlGetOrderIds, $params);
    if (!$resultOrderIds || $resultOrderIds->num_rows == 0) {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy đơn hàng nào"
        ];
    }

    // Lấy danh sách ID đơn hàng
    $orderIds = [];
    while ($row = $resultOrderIds->fetch_assoc()) {
        $orderIds[] = $row['id'];
    }

    // Nếu không có đơn hàng nào thì return luôn
    if (empty($orderIds)) {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy đơn hàng nào"
        ];
    }

    $placeholders = implode(',', array_fill(0, count($orderIds), '?'));

    // Truy vấn để lấy chi tiết đơn hàng dựa trên danh sách ID đã có
    $sqlGetOrders = "SELECT 
                        pb.id AS order_id,
                        pb.order_date,
                        pb.total_amount, 
                        tt.name AS trangthai_name,
                        tt.id AS trangthai_id,
                        ctpb.quantity,
                        ctpb.price,
                        sp.name AS product_name,
                        sp.image_url
                    FROM 
                        phieuban pb
                    JOIN 
                        trangthai tt ON tt.id = pb.trangthai_id
                    LEFT JOIN 
                        chitietphieuban ctpb ON ctpb.phieuban_id = pb.id
                    LEFT JOIN 
                        sanpham sp ON sp.id = ctpb.sanpham_id
                    WHERE 
                        pb.id IN ($placeholders)
                    ORDER BY pb.id DESC"; // Đảm bảo ID đúng thứ tự

    // Thực hiện truy vấn với danh sách ID (Sửa lỗi: chỉ chạy 1 lần)
    $resultGetOrders = $database->executePrepared($sqlGetOrders, $orderIds);

    if ($resultGetOrders && $resultGetOrders->num_rows > 0) {
        $orders = $resultGetOrders->fetch_all(MYSQLI_ASSOC);

        // Khởi tạo mảng kết quả
        $groupedOrders = [];

        foreach ($orders as $order) {
            $orderId = $order['order_id'];

            // Nếu chưa có đơn hàng trong mảng, thêm vào
            if (!isset($groupedOrders[$orderId])) {
                $groupedOrders[$orderId] = [
                    "order_id" => $orderId,
                    "order_date" => $order['order_date'],
                    "trangthai_name" => $order['trangthai_name'],
                    "trangthai_id" => $order['trangthai_id'],
                    "total_amount" => $order['total_amount'],
                    "products" => []
                ];
            }

            // Nếu có thông tin sản phẩm thì thêm vào
            if ($order['product_name']) {
                $groupedOrders[$orderId]['products'][] = [
                    "quantity" => $order['quantity'],
                    "price" => $order['price'],
                    "name" => $order['product_name'],
                    "image_url" => $order['image_url']
                ];
            }
        }

        // Trả về kết quả dạng object
        return (object) [
            "success" => true,
            "orders" => array_values($groupedOrders) // Chuyển mảng kết hợp thành mảng chỉ số
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy đơn hàng nào"
        ];
    }
}

function getOrderDetailById($database, $nguoidungId, $orderId) {
    // Truy vấn SQL lấy thông tin chi tiết đơn hàng
    $sqlGetOrderDetail = "SELECT 
                            pb.id AS order_id,
                            pb.order_date,
                            pb.total_amount,
                            pb.address, 
                            pb.city,
                            pb.district,
                            pb.ward,
                            pb.payment,
                            pb.khuyenmai_id,
                            tt.name AS trangthai_name,
                            ctpb.quantity,
                            ctpb.price,
                            sp.name AS product_name,
                            sp.image_url,
                            nd.fullname AS fullname,
                            nd.email AS email,
                            nd.phone
                        FROM 
                            phieuban pb
                        JOIN 
                            trangthai tt ON tt.id = pb.trangthai_id
                        LEFT JOIN 
                            chitietphieuban ctpb ON ctpb.phieuban_id = pb.id
                        LEFT JOIN 
                            sanpham sp ON sp.id = ctpb.sanpham_id
                        LEFT JOIN
                            nguoidung nd ON nd.id = pb.nguoidung_id
                        WHERE 
                            pb.nguoidung_id = ?
                            AND pb.id = ?";

    // Thực hiện truy vấn
    $resultGetOrderDetail = $database->executePrepared($sqlGetOrderDetail, [$nguoidungId, $orderId]);

    if ($resultGetOrderDetail && $resultGetOrderDetail->num_rows > 0) {
        $orderDetails = $resultGetOrderDetail->fetch_all(MYSQLI_ASSOC);
        
        // Khởi tạo mảng chứa thông tin chi tiết đơn hàng
        $order = [
            "order_id" => $orderDetails[0]['order_id'],
            "order_date" => $orderDetails[0]['order_date'],
            "trangthai_name" => $orderDetails[0]['trangthai_name'],
            "total_amount" => $orderDetails[0]['total_amount'],
            "address" => $orderDetails[0]['address'],
            "city" => $orderDetails[0]['city'],
            "district" => $orderDetails[0]['district'],
            "ward" => $orderDetails[0]['ward'],
            "payment" => $orderDetails[0]['payment'],
            "khuyenmai_id" => $orderDetails[0]['khuyenmai_id'],
            "fullname" => $orderDetails[0]['fullname'],
            "phone" => $orderDetails[0]['phone'],
            "email" => $orderDetails[0]['email'],
            "products" => []
        ];

        // Lặp qua các sản phẩm và thêm vào mảng
        foreach ($orderDetails as $item) {
            $order['products'][] = [
                "quantity" => $item['quantity'],
                "price" => $item['price'],
                "name" => $item['product_name'],
                "image_url" => $item['image_url']
            ];
        }

        // Trả về kết quả dạng object
        return (object) [
            "success" => true,
            "order" => $order
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy đơn hàng này"
        ];
    }
}

function saveOrderAndDetails($database, $nguoidungId, $address, $city, $district, $ward, $totalAmount, $payment, $discount, $cart) {
    try {
        // Bắt đầu transaction
        $database->conn->begin_transaction();

        // Thêm phiếu bán
        $sqlInsertOrder = "INSERT INTO phieuban (
                            nguoidung_id, 
                            order_date, 
                            address, 
                            city, 
                            district, 
                            ward, 
                            total_amount, 
                            trangthai_id, 
                            payment, 
                            khuyenmai_id
                            ) VALUES (?, NOW(), ?, ?, ?, ?, ?, 6, ?, ?);";

        $resultInsertOrder = $database->executePrepared($sqlInsertOrder, [
            $nguoidungId,
            $address,
            $city,
            $district,
            $ward,
            $totalAmount,
            $payment,
            $discount
        ]);

        if (!$resultInsertOrder) {
            throw new Exception("Lỗi khi tạo đơn hàng");
        }

        // Lấy ID của phiếu bán vừa tạo
        $phieuBanId = $database->conn->insert_id;  

        // Thêm chi tiết phiếu bán
        $sqlInsertOrderDetail = "INSERT INTO chitietphieuban (phieuban_id, sanpham_id, quantity, price) VALUES (?, ?, ?, ?)";
        
        foreach ($cart as $item) {
            $resultDetail = $database->executePrepared($sqlInsertOrderDetail, [
                $phieuBanId,
                $item['sanpham_id'],    
                $item['quantity'],      
                $item['selling_price']
            ]);

            if (!$resultDetail) {
                throw new Exception("Lỗi khi thêm chi tiết đơn hàng cho sản phẩm ID " . $item['sanpham_id']);
            }
        }

        // Commit nếu tất cả thành công
        $database->conn->commit();

        // Xóa cookie sau khi lưu thành công
        setcookie('checkedProducts', '', time() - 3600, '/');
        setcookie('checkedAddress', '', time() - 3600, '/');

        return (object) [
            "success" => true,
            "message" => "Lưu đơn hàng thành công!"
        ];
    } catch (Exception $e) {
        // Rollback nếu có lỗi
        $database->conn->rollback();
        return (object) [
            "success" => false,
            "message" => "Lưu đơn hàng thất bại: " . $e->getMessage()
        ];
    }
}

function checkValidOrderForCancel($database, $nguoidungId, $orderId) {
    // Truy vấn SQL lấy thông tin chi tiết đơn hàng
    $sqlGetOrderDetail = "SELECT 
                            pb.id AS order_id
                        FROM 
                            phieuban pb
                        WHERE 
                            pb.nguoidung_id = ?
                            AND pb.id = ?
                            AND (pb.trangthai_id = 6)";  // Fixed the OR condition

    // Thực hiện truy vấn
    $resultCheck = $database->executePrepared($sqlGetOrderDetail, [$nguoidungId, $orderId]);

    if ($resultCheck && $resultCheck->num_rows > 0) {
        $orderDetails = $resultCheck->fetch_all(MYSQLI_ASSOC);

        return (object) [
            "success" => true,
            "message" => "Đơn hàng hợp lệ"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Đơn hàng này không thuộc về người dùng " . $nguoidungId
        ];
    }
}

function cancelOrder($database, $orderId) {
    $sqlCancelOrder = "UPDATE phieuban
                       SET trangthai_id = 10
                       WHERE id = ?";  // Fixed the WHERE clause

    $resultCancelOrder = $database->executePrepared($sqlCancelOrder, [$orderId]);

    if ($resultCancelOrder) {
        return (object) [
            "success" => true,
            "message" => "Hủy đơn hàng thành công"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Hủy đơn hàng thất bại"
        ];
    }
}


?>