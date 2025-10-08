<?php
include_once('../model/category.model.php');
include_once('../model/connect.php');
$database = new connectDB();

if (isset($_POST['function'])) {
  $function = $_POST['function'];
  switch ($function) {
    case 'rendercategories':
      renderCategories();
      break;
  }
}

function renderCategories() {
  global $database;
  if (isset($_POST['trangthai_id'])) {
    $trangthai_id = $_POST['trangthai_id'];
    
    $renderCategoriesResult = getCategorieByTrangThai($database, $trangthai_id);
    header('Content-Type: application/json');
    echo json_encode($renderCategoriesResult);
  }
  $database->close();
}
?>