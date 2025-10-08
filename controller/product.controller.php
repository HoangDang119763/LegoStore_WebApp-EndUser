<?php
include_once('../model/product.model.php');
include_once('../model/connect.php');
$database = new connectDB();

if (isset($_POST['function'])) {
  $function = $_POST['function'];
  switch ($function) {
    case 'renderproducts':
      funcrenderproducts();
      break;
    case 'getproductbyid':
        funcgetproductbyid();
        break;
    }
}

function funcrenderproducts() {
  global $database;

  if (isset($_POST['currentPage']) && isset($_POST['productsPerPage']) && $_POST['currentPage'] && $_POST['productsPerPage']) {
      $currPage = $_POST['currentPage'];
      $productPerPage = $_POST['productsPerPage'];

      $listThemeIds = [];
      if (isset($_POST['listThemeIds']) && $_POST['listThemeIds'] != null) {
          if (is_array($_POST['listThemeIds']) && count($_POST['listThemeIds']) > 0) {
              foreach ($_POST['listThemeIds'] as $themeId) {
                  $listThemeIds[] = intval($themeId);
              }
          }
      }

      $startRange = isset($_POST['minprice']) && is_numeric($_POST['minprice']) ? floatval($_POST['minprice']) : 0;
      $endRange = isset($_POST['maxprice']) && is_numeric($_POST['maxprice']) ? floatval($_POST['maxprice']) : 1000000000;

      if (!isset($_POST['maxprice']) || $_POST['maxprice'] === "") {
          $endRange = 1000000000;
      }

      if (!isset($_POST['minprice']) || $_POST['minprice'] === "" || floatval($_POST['minprice']) <= 0) {
          $startRange = 0;
      }

      $keyword = isset($_POST['keyword']) ? $_POST['keyword'] : '';
      $categoryId = isset($_POST['categoryId']) ? intval($_POST['categoryId']) : null;

      $renderProductsResult = getProductsByFilter(
          $database,
          $currPage,
          $productPerPage,
          $listThemeIds,
          $startRange,
          $endRange,
          $keyword,
          $categoryId
      );

      header('Content-Type: application/json');
      echo json_encode($renderProductsResult);
  }

  $database->close();
}

function funcgetproductbyid() {
    global $database;
    if (isset($_POST['product_id']) && $_POST['product_id']) {
        $productId = $_POST['product_id'];

        $getProductByIdResult = getProductById($database, $productId);
        header('Content-Type: application/json');
        echo json_encode($getProductByIdResult);
    }
    $database->close();
}
function responseError($message) {
    responseJson(["success" => false, "message" => $message]);
}
?>