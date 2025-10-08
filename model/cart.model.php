<?php 

function getCartByNguoiDungId($database, $nguoidungId) {
    $sqlGetCartByNguoidung_id = "SELECT 
                                    giohang.sanpham_id,
                                    giohang.quantity,
                                    sanpham.id,
                                    sanpham.name,
                                    sanpham.selling_price,
                                    sanpham.image_url,
                                    sanpham.stock_quantity
                                FROM 
                                    giohang
                                RIGHT JOIN 
                                    sanpham ON giohang.sanpham_id = sanpham.id
                                WHERE 
                                    sanpham.trangthai_id = 4
                                    AND giohang.nguoidung_id = ?";

    $resultGetCartByNguoiDungId = $database->executePrepared($sqlGetCartByNguoidung_id, [$nguoidungId]);

    if ($resultGetCartByNguoiDungId && $resultGetCartByNguoiDungId->num_rows > 0) {
        $cart = $resultGetCartByNguoiDungId->fetch_all(MYSQLI_ASSOC);
        return (object) [
            "success" => true,
            "cart" => $cart
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy sản phẩm nào trong giỏ hàng"
        ];
    }
}

function removeProductInCartBySanPhamId($database, $nguoidungId, $sanphamId) {
    $sqlRemoveProductInCart = "DELETE FROM giohang
                                WHERE nguoidung_id = ?
                                  AND sanpham_id = ?";

    // Thực hiện câu lệnh xóa
    $resultRemoveProductInCart = $database->executePrepared($sqlRemoveProductInCart, [$nguoidungId, $sanphamId]);

    // Kiểm tra kết quả xóa
    if ($resultRemoveProductInCart) {
        return (object) [
            "success" => true,
            "message" => "Xóa sản phẩm khỏi giỏ thành công"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Xóa sản phẩm khỏi giỏ thất bại"
        ];
    }
}

function updateProductInCart($database, $nguoidungId, $sanphamId, $quantity) {

    // Câu lệnh SQL để cập nhật số lượng sản phẩm trong giỏ hàng
    $sqlUpdateProductInCart = "UPDATE giohang
                                SET quantity = ?
                                WHERE nguoidung_id = ?
                                  AND sanpham_id = ?";

    // Thực hiện câu lệnh cập nhật
    $resultUpdateProductInCart = $database->executePrepared($sqlUpdateProductInCart, [$quantity, $nguoidungId, $sanphamId]);

    // Kiểm tra kết quả cập nhật
    if ($resultUpdateProductInCart) {
        return (object) [
            "success" => true,
            "message" => "Cập nhật thành công"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Cập nhật thất bại"
        ];
    }
}

function checkProductInCart($database, $nguoidungId, $sanphamId) {
    $resultCheckProductInCart = $database->selectByCondition("giohang", "nguoidung_id = ? AND sanpham_id = ?", [$nguoidungId, $sanphamId]);

    if ($resultCheckProductInCart && $resultCheckProductInCart->num_rows > 0) {
        $row = $resultCheckProductInCart->fetch_assoc(); 
        return (object) [
            "success" => true,
            "message" => "Đã có sản phẩm trong giỏ",
            "current_quantity" => $row['quantity']
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Chưa có sản phẩm trong giỏ"
        ];
    }
}

function addProductToCart($database, $nguoidungId, $sanphamId, $quantity) {
    // Câu lệnh SQL để thêm sản phẩm vào giỏ hàng
    $sqlAddProductToCart = "INSERT INTO giohang (nguoidung_id, sanpham_id, quantity) 
                            VALUES (?, ?, ?)";

    // Thực hiện câu lệnh thêm sản phẩm
    $result = $database->executePrepared($sqlAddProductToCart, [$nguoidungId, $sanphamId, $quantity]);

    // Kiểm tra kết quả thêm sản phẩm
    if ($result) {
        return (object) [
            "success" => true,
            "message" => "Thêm sản phẩm vào giỏ thành công"
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Thêm sản phẩm vào giỏ thất bại"
        ];
    }
}


function checkValidCart($database, $nguoidungId, $cart) {
    // Kiểm tra giỏ hàng từ cookie có rỗng không
    if (empty($cart)) {
        return (object) [
            "success" => false,
            "message" => "Giỏ hàng của bạn trống."
        ];
    }

    // Lấy giỏ hàng từ database
    $sqlCheckValidOrder = "SELECT 
                                g.sanpham_id,
                                g.quantity AS db_quantity,
                                s.selling_price AS db_price
                            FROM 
                                giohang g
                            INNER JOIN 
                                sanpham s ON g.sanpham_id = s.id
                            WHERE 
                                s.trangthai_id = 4
                                AND g.nguoidung_id = ?";

    $cartInDb = $database->executePrepared($sqlCheckValidOrder, [$nguoidungId]);

    if (!$cartInDb) {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy sản phẩm nào trong giỏ hàng của bạn."
        ];
    }

    // Chuyển dữ liệu từ DB thành mảng ánh xạ
    $cartDbMap = [];
    foreach ($cartInDb as $item) {
        $cartDbMap[intval($item['sanpham_id'])] = $item;
    }

    // Kiểm tra từng sản phẩm trong giỏ hàng từ cookie
    foreach ($cart as $item) {
        $productId = intval($item['sanpham_id']);
        $quantity = intval($item['quantity']);
        $sellingPrice = floatval($item['selling_price']);

        if (!isset($cartDbMap[$productId])) {
            return (object) [
                "success" => false,
                "message" => "Sản phẩm có ID $productId không tồn tại trong giỏ hàng."
                // "message" => $cartDbMap
            ];
        }

        $dbProduct = $cartDbMap[$productId];

        if ($quantity != $dbProduct['db_quantity']) {
            return (object) [
                "success" => false,
                "message" => "Sản phẩm ID $productId có số lượng không trùng khớp trong giỏ hàng."
            ];
        }

        if (bccomp($sellingPrice, $dbProduct['db_price'], 2) !== 0) {
            return (object) [
                "success" => false,
                "message" => "Sản phẩm ID $productId có giá bán không trùng khớp."
            ];
        }
    }

    return (object) [
        "success" => true,
        "message" => "Giỏ hàng hợp lệ."
    ];
}


function removeOrderCart($database, $nguoidungId, $cart) {

    $sql = "SELECT giohang.sanpham_id
            FROM giohang
            LEFT JOIN sanpham ON giohang.sanpham_id = sanpham.id
            WHERE sanpham.trangthai_id = 4
            AND giohang.nguoidung_id = ?";

    // Thực thi truy vấn
    $cartInDb = $database->executePrepared($sql, [$nguoidungId]);

    // Tạo mảng ánh xạ sản phẩm trong giỏ hàng
    $cartDbMap = [];
    foreach ($cartInDb as $item) {
        $cartDbMap[$item['sanpham_id']] = $item;
    }

    // Duyệt qua giỏ hàng hiện tại và xóa sản phẩm không hợp lệ
    foreach ($cart as $item) {
        $productId = $item['sanpham_id'];

        if (isset($cartDbMap[$productId])) {
            // Xóa sản phẩm có trạng thái trangthai_id = 4 khỏi giỏ hàng
            $database->executePrepared(
                "DELETE FROM giohang WHERE nguoidung_id = ? AND sanpham_id = ?",
                [$nguoidungId, $productId]
            );
        }
    }
}


?>