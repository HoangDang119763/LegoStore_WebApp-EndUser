<?php 
function getProductsByFilter(
    $database,
    $page = 1,
    $itemsPerPage = 8,
    $listThemeIds = [],
    $startRange = null,
    $endRange = null,
    $keyword = '',
    $categoryId = null
) {
    if ($itemsPerPage <= 0 || $page < 1) {
        return (object)[
            "success" => false,
            "message" => "Tham số phân trang không hợp lệ!"
        ];
    }

    $offset = ($page - 1) * $itemsPerPage;
    $params = [];
    $totalParams = [];

    $sqlProducts = "SELECT sp.id, sp.name, sp.description, sp.selling_price, sp.image_url, cd.name AS theme_name
                    FROM sanpham AS sp
                    LEFT JOIN chude AS cd ON sp.chude_id = cd.id
                    LEFT JOIN theloai AS tl ON cd.theloai_id = tl.id
                    WHERE sp.trangthai_id = 4";
                    
    $totalCondition = "sp.trangthai_id = 4";

    if (!empty($keyword)) {
        $sqlProducts .= " AND LOWER(sp.name) LIKE LOWER(?)";
        $totalCondition .= " AND LOWER(sp.name) LIKE LOWER(?)";
        $params[] = $totalParams[] = '%' . strtolower($keyword) . '%';
    }

    if (!empty($listThemeIds)) {
        $placeholders = implode(',', array_fill(0, count($listThemeIds), '?'));
        $sqlProducts .= " AND sp.chude_id IN ($placeholders)";
        $totalCondition .= " AND sp.chude_id IN ($placeholders)";
        $params = array_merge($params, $listThemeIds);
        $totalParams = array_merge($totalParams, $listThemeIds);
    }

    if (!empty($categoryId)) {
        $sqlProducts .= " AND tl.id = ?";
        $totalCondition .= " AND tl.id = ?";
        $params[] = $totalParams[] = $categoryId;
    }

    if ($startRange !== null && $endRange !== null) {
        $sqlProducts .= " AND sp.selling_price BETWEEN ? AND ?";
        $totalCondition .= " AND sp.selling_price BETWEEN ? AND ?";
        $params[] = $totalParams[] = floatval($startRange);
        $params[] = $totalParams[] = floatval($endRange);
    } elseif ($startRange !== null) {
        $sqlProducts .= " AND sp.selling_price >= ?";
        $totalCondition .= " AND sp.selling_price >= ?";
        $params[] = $totalParams[] = floatval($startRange);
    } elseif ($endRange !== null) {
        $sqlProducts .= " AND sp.selling_price <= ?";
        $totalCondition .= " AND sp.selling_price <= ?";
        $params[] = $totalParams[] = floatval($endRange);
    }

    $sqlProducts .= !empty($listThemeIds) ? " ORDER BY selling_price ASC" : " ORDER BY sp.id ASC";
    $sqlProducts .= " LIMIT ? OFFSET ?";
    $params[] = intval($itemsPerPage);
    $params[] = intval($offset);

    $resultProducts = $database->executePrepared($sqlProducts, $params);
    $totalProducts = $database->totalByCondition(
        "sanpham AS sp",
        "LEFT JOIN chude AS cd ON sp.chude_id = cd.id LEFT JOIN theloai AS tl ON cd.theloai_id = tl.id",
        $totalCondition,
        $totalParams
    );

    if ($resultProducts && $resultProducts->num_rows > 0) {
        return (object)[
            "success" => true,
            "products" => $resultProducts->fetch_all(MYSQLI_ASSOC),
            "numtotalproducts" => $totalProducts
        ];
    }

    return (object)[
        "success" => false,
        "message" => "Không tìm thấy sản phẩm"
    ];
}

function getStockQuantityProduct($database, $productId) {
    $sqlProduct = "SELECT stock_quantity FROM sanpham WHERE trangthai_id = 4 AND id = ?";
    
    $resultsqlProduct = $database->executePrepared($sqlProduct, [$productId]);

    // Kiểm tra nếu truy vấn thất bại
    if ($resultsqlProduct === false) {
        return (object) [
            "success" => false,
            "message" => "Lỗi truy vấn cơ sở dữ liệu."
        ];
    }

    // Kiểm tra nếu có dữ liệu trả về
    if ($resultsqlProduct->num_rows > 0) {
        $row = $resultsqlProduct->fetch_assoc();
        $stockQuantity = isset($row['stock_quantity']) ? (int)$row['stock_quantity'] : 0;

        return (object) [
            "success" => true,
            "numproduct" => $stockQuantity,
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy sản phẩm có ID: " . intval($productId)
        ];
    }
}

function getProductById($database, $productId) {
    $sqlProduct = "SELECT 
                        sp.id as id,
                        sp.name AS name, 
                        sp.description AS description, 
                        sp.selling_price AS selling_price, 
                        sp.image_url AS image_url,
                        cd.name AS theme_name,
                        tl.name AS category_name,
                        sp.stock_quantity
                    FROM 
                        sanpham AS sp
                    LEFT JOIN 
                        chude AS cd ON sp.chude_id = cd.id
                    LEFT JOIN 
                        theloai AS tl ON tl.id = cd.theloai_id
                    WHERE 
                        sp.trangthai_id = 4 
                        AND cd.trangthai_id = 1
                        AND tl.trangthai_id = 1
                        AND sp.id = ?";
    
    $resultsqlProduct = $database->executePrepared($sqlProduct, [$productId]);
    
    if ($resultsqlProduct && $resultsqlProduct->num_rows > 0) {
        return (object) [
            "success" => true,
            "product" => $resultsqlProduct->fetch_assoc(), // Lấy dữ liệu sản phẩm
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy sản phẩm có id là: " . $productId // Sửa dấu "+" thành "."
        ];
    }
}
?>