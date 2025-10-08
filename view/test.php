<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thêm Địa Chỉ</title>
    <link rel="stylesheet" href="./css/test.css">
    <link rel="stylesheet" href="./css/base.css">
    <link rel="stylesheet" href="./css/reponsive/headerfooter.reponsive.css">
</head>

<body>
    <div class="grid">
        <!-- Nội dung có thể được thêm vào đây -->
    </div>
    <div class="modal" id="orderDetailModal">
        <div class="modal__overlay"></div>
        <div class="modal__body" id="modalContent">
            <span class="closeForm"><i class="fa-solid fa-x"></i></span>
            <div class="auth-form-orderDetail__container">
                <h2>Thông tin chi tiết</h2>

                <!-- Thông tin giao hàng -->
                <div class="info-wrapper">
                    <h3>Thông tin giao hàng</h3>
                    <span><strong>Họ và tên: </strong>Đặng Huy Hoàng</span>
                    <span><strong>Số điện thoại: </strong>0585822397</span>
                    <span><strong>Địa chỉ: </strong>dasdasdasd</span>
                </div>

                <!-- Thông tin đơn hàng -->
                <div class="info-wrapper">
                    <h3>Thông tin đơn hàng</h3>
                    <span><strong>Ngày tạo: </strong>22 tháng 2, 2024</span>
                    <span><strong>Trạng thái đơn hàng: </strong>Chờ duyệt</span>
                    <span><strong>Tổng giá trị: </strong>300.000 đ <em>(Chưa áp dụng mã khuyến mãi)</em></span>
                </div>

                <!-- Danh sách sản phẩm -->
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Hình ảnh</th>
                                <th>Tên sản phẩm</th>
                                <th>Số lượng</th>
                                <th>Đơn giá</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div class="order_detail_product-picture">
                                        <img src="./assets/img/lego-minifigure/mini-01.png" alt="Naruto - 01">
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-name">
                                        <h1>Naruto - 01</h1>
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-quantity">
                                        <span>3</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-price">
                                        <span class="price">30000000000000000 đ</span>
                                    </div>
                                </td>
                            </tr>
                            <!--  -->
                            <tr>
                                <td>
                                    <div class="order_detail_product-picture">
                                        <img src="./assets/img/lego-minifigure/mini-01.png" alt="Naruto - 01">
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-name">
                                        <h1>Naruto - 01</h1>
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-quantity">
                                        <span>3</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-price">
                                        <span class="price">30000000000000000 đ</span>
                                    </div>
                                </td>
                            </tr>
                            <!--  -->
                            <tr>
                                <td>
                                    <div class="order_detail_product-picture">
                                        <img src="./assets/img/lego-minifigure/mini-01.png" alt="Naruto - 01">
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-name">
                                        <h1>Naruto - 01</h1>
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-quantity">
                                        <span>3</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="order_detail_product-price">
                                        <span class="price">30000000000000000 đ</span>
                                    </div>
                                </td>
                            </tr>
                            <!--  -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</body>

</html>