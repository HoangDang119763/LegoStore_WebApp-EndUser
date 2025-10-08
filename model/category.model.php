<?php 
function getCategorieByTrangThai($database, $trangthai_id) {
    $sqlGetCategoryAndTheme = "SELECT 
                        tl.id AS theloai_id,
                        tl.name AS theloai_name,
                        cd.id AS chude_id,
                        cd.name AS chude_name
                    FROM 
                        theloai AS tl
                    JOIN 
                        chude AS cd ON tl.id = cd.theloai_id
                    WHERE 
                        tl.trangthai_id = ?
                        AND cd.trangthai_id = 1";

    // Query lấy các bản ghi thỏa mãn
    $resultCategories = $database->executePrepared($sqlGetCategoryAndTheme, [$trangthai_id]);

    if ($resultCategories && $resultCategories->num_rows > 0) {
        $categoriesThemes = $resultCategories->fetch_all(MYSQLI_ASSOC);
        $groupedCategoryTheme = [];

        foreach ($categoriesThemes as $categorytheme) {
            $categoryId = $categorytheme['theloai_id'];
            if (!isset($groupedCategoryTheme[$categoryId])) {
                $groupedCategoryTheme[$categoryId] = [
                    "id" => $categoryId,
                    "name" => $categorytheme['theloai_name'],
                    "topics" => []
                ];
            }

            $groupedCategoryTheme[$categoryId]['topics'][] = [
                "id" => $categorytheme['chude_id'],
                "name" => $categorytheme['chude_name']
            ];
        }

        return (object) [
            "success" => true,
            "categoriesthemes" => array_values($groupedCategoryTheme),
        ];
    } else {
        return (object) [
            "success" => false,
            "message" => "Không tìm thấy thể loại phù hợp"
        ];
    }
}


?>