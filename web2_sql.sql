-- Create Schema web2_sql;
-- use web2_sql;
-- drop database web2_sql;

CREATE TABLE `trangthai` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `trangthai` (`id`, `name`, `description`) VALUES
(1, 'Hoạt động', 'Trạng thái hoạt động'),
(2, 'Ngưng hoạt động', 'Trạng thái hoạt động'),
(3, 'Khóa', 'Tài khoản bị khóa'),
(4, 'Đang kinh doanh', 'Sản phẩm đang kinh doanh'),
(5, 'Ngừng kinh doanh', 'Sản phẩm ngừng kinh doanh'),
(6, 'Chưa xử lý', 'Đơn hàng chưa xử lý'),
(7, 'Đã xử lý', 'Đơn hàng đã xử lý'),
(8, 'Đang giao', 'Đơn hàng đang được giao'),
(9, 'Đã giao', 'Đơn hàng đã được giao'),
(10, 'Đã hủy', 'Đơn hàng đã được hủy'),
(11, 'Chưa xử lý bảo hành', 'Yêu cầu bảo hành chưa được xử lý'),
(12, 'Đã xử lý bảo hành', 'Yêu cầu bảo hành đã được xử lý');

CREATE TABLE `chucvu` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `role_name` varchar(50) NOT NULL,
  `role_description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `role_name` (`role_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `chucvu` (`id`, `role_name`, `role_description`) VALUES
(1, 'Khách hàng', 'Khách hàng'),
(2, 'Quản trị viên', 'Người quản lý hệ thống'),
(3, 'Nhân viên kho', 'Nhân viên quản kho');

CREATE TABLE `quyen` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `quyen` (`id`, `name`) VALUES
(4, 'Quản lý kho'),
(1, 'Quản lý khách hàng'),
(2, 'Quản lý sản phẩm'),
(3, 'Quản lý đơn hàng');

CREATE TABLE `chitietphanquyen` (
  `chucvu_id` int(11) NOT NULL,
  `quyen_id` int(11) NOT NULL,
  `status` tinyint(1) DEFAULT 0,
  PRIMARY KEY (`chucvu_id`, `quyen_id`),
  KEY `quyen_id` (`quyen_id`),
  FOREIGN KEY (`chucvu_id`) REFERENCES `chucvu` (`id`),
  FOREIGN KEY (`quyen_id`) REFERENCES `quyen` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `taikhoan` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `trangthai_id` int(11) DEFAULT NULL,
  `type_account` tinyint(4) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  KEY `trangthai_id` (`trangthai_id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `taikhoan` (`id`, `username`, `password`, `trangthai_id`, `type_account`, `created_at`) VALUES
(1, 'huyhoang119763', '$2y$10$PgvU1Fr9JYvfLUFM7MaGfe9MTmsfR6NO9iN0mt.IP6GJp38Wnmyeq', 1, 1, '2025-02-04 10:13:53'),
(2, 'thanhdien123', '$2y$10$Wrq27ZqBJgcI7c0402mrqOfaxPb0S4XH6q3rH.3z12lZYjqz7JzY6', 1, 1, '2025-02-04 10:13:53'),
(3, 'huyhoang119762', '$2y$10$b.nugxy1ewyn/Q3BSqnqiuOuQozMEsx4EcCYDLkei52QTAc17bdfe', 1, 1, '2025-02-15 13:27:53');

CREATE TABLE `nguoidung` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `fullname` varchar(100) DEFAULT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(15) DEFAULT NULL,
  `taikhoan_id` int(11) DEFAULT NULL,
  `chucvu_id` int(11) DEFAULT NULL,
  `picture` varchar(255) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `taikhoan_id` (`taikhoan_id`),
  KEY `chucvu_id` (`chucvu_id`),
  FOREIGN KEY (`taikhoan_id`) REFERENCES `taikhoan` (`id`),
  FOREIGN KEY (`chucvu_id`) REFERENCES `chucvu` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `nguoidung` (`id`, `fullname`, `email`, `phone`, `taikhoan_id`, `chucvu_id`, `picture`, `date_of_birth`) VALUES
(1, 'Đặng Huy', 'huyhoang119763@gmail.com', '0585822398', 1, 1,  './assets/img/user-img/user_default.png', '2004-06-11'),
(2, 'Nguyễn Thanh Điền', 'nguyenthanhdien@gmail.com', '0585822396', 2, 1, './assets/img/user-img/user_default.png', '2004-09-11'),
(3, 'Đặng Huy', 'huyhoang119762@gmail.com', '0585822397', 3, 1, './assets/img/user-img/user_default.png', '2004-03-11');

CREATE TABLE `diachi` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `address` varchar(100) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `district` varchar(100) DEFAULT NULL,
  `ward` varchar(100) DEFAULT NULL,
  `nguoidung_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `nguoidung_id` (`nguoidung_id`),
  FOREIGN KEY (`nguoidung_id`) REFERENCES `nguoidung` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `khuyenmai` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `code` varchar(100) NOT NULL,
  `profit` decimal(10,2) NOT NULL,
  `type` varchar(10) NOT NULL,
  `startDate` datetime NOT NULL,
  `endDate` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `khuyenmai` (`id`, `name`, `code`, `profit`, `type`, `startDate`, `endDate`) VALUES
(1, 'Khuyến mãi mùa hè', 'MUAHE1', 10.00, '1', '2025-06-01 00:00:00', '2025-06-30 23:59:59'),
(2, 'Khuyến mãi Black Friday', 'BLACKFRIDAY1', 20.00, '1', '2025-11-20 00:00:00', '2025-11-30 23:59:59'),
(3, 'Khuyến mãi Giáng sinh', 'GIANGSINH1', 50000.00, '2', '2025-12-01 00:00:00', '2025-12-25 23:59:59'),
(4, 'Khuyến mãi 8 tháng 3 ', '8THANG3', 25000.00, '2', '2025-02-08 00:00:00', '2025-05-25 23:59:59');

CREATE TABLE `nhacungcap` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `contact_person` varchar(100) DEFAULT NULL,
  `contact_email` varchar(100) DEFAULT NULL,
  `contact_phone` varchar(15) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `trangthai_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  KEY `trangthai_id` (`trangthai_id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `nhacungcap` (`id`, `name`, `contact_person`, `contact_email`, `contact_phone`, `address`, `trangthai_id`) VALUES
(1, 'Công ty A', 'Nguyen Van C', 'contact_a@example.com', '0123456789', '789 Đường A', 1),
(2, 'Công ty B', 'Tran Thi D', 'contact_b@example.com', '0987654321', '321 Đường B', 1);

CREATE TABLE `theloai` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `trangthai_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  KEY `trangthai_id` (`trangthai_id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `theloai` (`id`, `name`, `description`, `trangthai_id`) VALUES
(1, 'Minifigure', 'Nhân vật Lego', 1),
(2, 'Technic', 'Lego Technic', 1),
(3, 'Architecture', 'Lego chủ đề kiến trúc', 1),
(4, 'Classic', 'Lego chủ đề cổ điển', 1),
(5, 'Moc', 'Lego được sáng tạo bởi những cá nhân riêng biệt', 1);

CREATE TABLE `chude` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `theloai_id` int(11) DEFAULT NULL,
  `trangthai_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  KEY `trangthai_id` (`trangthai_id`),
  KEY `theloai_id` (`theloai_id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`),
  FOREIGN KEY (`theloai_id`) REFERENCES `theloai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `chude` (`id`, `name`, `theloai_id`, `trangthai_id`) VALUES
(1, 'Naruto', 1, 1),
(2, 'One Piece', 1, 1),
(3, 'Ô tô', 2, 1),
(4, 'Mô tô', 2, 1),
(5, 'Quân sự', 5, 1),
(6, 'Dragon Ball', 1, 1),
(7, 'Marvel', 1, 1);

CREATE TABLE `sanpham` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `selling_price` decimal(10,2) NOT NULL,
  `stock_quantity` int(11) NOT NULL DEFAULT 0,
  `chude_id` int(11) DEFAULT NULL,
  `trangthai_id` int(11) DEFAULT NULL,
  `warranty_days` int(11) NOT NULL DEFAULT 0,
  `image_url` varchar(255) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `chude_id` (`chude_id`),
  KEY `trangthai_id` (`trangthai_id`),
  FOREIGN KEY (`chude_id`) REFERENCES `chude` (`id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

INSERT INTO `sanpham` (`id`, `name`, `description`, `selling_price`, `stock_quantity`, `chude_id`, `trangthai_id`, `warranty_days`, `image_url`, `updated_at`) VALUES
(1, 'Naruto - 01', 'Minifigure nhân vật Naruto.', 33000.00, 99, 1, 4, 0, './assets/img/lego-minifigure/mini-01.png', '2025-02-14 06:42:49'),
(2, 'Naruto - 02', 'Minifigure Naruto trong trạng thái chiến đấu.', 27500.00, 99, 1, 4, 0, './assets/img/lego-minifigure/mini-02.png', '2025-02-14 06:42:49'),
(3, 'Minato - 03', 'Minifigure Minato, cha của Naruto.', 32450.00, 99, 1, 4, 0, './assets/img/lego-minifigure/mini-03.png', '2025-02-14 06:42:49'),
(4, 'Sasuke - 04', 'Minifigure Sasuke, bạn thân của Naruto.', 25850.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-04.png', '2025-02-14 06:42:49'),
(5, 'Boruto - 05', 'Minifigure Boruto, con trai của Naruto.', 28050.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-05.png', '2025-02-14 06:42:49'),
(6, 'Itachi - 06', 'Minifigure Itachi, anh trai của Sasuke.', 32890.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-06.png', '2025-02-14 06:42:49'),
(7, 'Obito - 07', 'Minifigure Obito, một nhân vật quan trọng.', 34100.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-07.png', '2025-02-14 06:42:49'),
(8, 'Kakashi - 08', 'Minifigure Kakashi, thầy của Naruto.', 23100.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-08.png', '2025-02-14 06:42:49'),
(9, 'Sasori - 09', 'Minifigure Sasori, một nhân vật phản diện.', 19800.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-09.png', '2025-02-14 06:42:49'),
(10, 'Sasuke - 10', 'Minifigure Sasuke trong dạng mạnh mẽ.', 17600.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-10.png', '2025-02-14 06:42:49'),
(11, 'Naruto - 11', 'Minifigure Naruto trong bộ đồ ninja.', 16500.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-11.png', '2025-02-14 06:42:49'),
(12, 'Naruto - 12', 'Minifigure Naruto với biểu cảm quyết tâm.', 22000.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-12.png', '2025-02-14 06:42:49'),
(13, 'Jiraiya - 13', 'Minifigure Jiraiya, thầy của Naruto.', 20900.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-13.png', '2025-02-14 06:42:49'),
(14, 'Sarada - 14', 'Minifigure Sarada, con gái của Sasuke.', 33000.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-14.png', '2025-02-14 06:42:49'),
(15, 'Naruto - 15', 'Minifigure Naruto trong trang phục chiến đấu.', 28600.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-15.png', '2025-02-14 06:42:49'),
(16, 'Naruto - 16', 'Minifigure Naruto với phong cách độc đáo.', 25300.00, 100, 1, 4, 0, './assets/img/lego-minifigure/mini-16.png', '2025-02-14 06:42:49'),
(17, 'Awp Asiimov', 'Mô hình súng Awp Asiimov.', 2088900.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-01.jpg', '2025-02-14 06:42:49'),
(18, 'HK G28', 'Mô hình súng HK G28.', 1868900.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-02.png', '2025-02-14 06:42:49'),
(19, 'Scar-L Asiimov', 'Mô hình súng Scar-L Asiimov.', 1867800.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-03.png', '2025-02-14 06:42:49'),
(20, 'Sniper XPR-50', 'Mô hình súng Sniper XPR-50.', 1857900.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-04.png', '2025-02-14 06:42:49'),
(21, 'M4A1-S', 'Mô hình súng M4A1-S.', 1538900.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-05.png', '2025-02-14 06:42:49'),
(22, 'AWM - 06', 'Mô hình súng AWM - 06.', 2198900.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-06.png', '2025-02-14 06:42:49'),
(23, 'AWM - 07', 'Mô hình súng AWM - 07.', 2121900.00, 99, 5, 4, 7, './assets/img/lego-moc/moc-07.png', '2025-02-14 06:42:49'),
(24, 'AWM - 08', 'Mô hình súng AWM - 08.', 2066900.00, 99, 5, 4, 7, './assets/img/lego-moc/moc-08.png', '2025-02-14 06:42:49'),
(25, 'K-98', 'Mô hình súng K-98.', 1241900.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-09.png', '2025-02-14 06:42:49'),
(26, 'AWm - 10', 'Mô hình súng AWm - 10.', 2181300.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-10.png', '2025-02-14 06:42:49'),
(27, 'M24', 'Mô hình súng M24.', 1474000.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-11.png', '2025-02-14 06:42:49'),
(28, 'AWM - 12', 'Mô hình súng AWM - 12.', 2083400.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-12.png', '2025-02-14 06:42:49'),
(29, 'AWM - 13', 'Mô hình súng AWM - 13.', 1870000.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-14.png', '2025-02-14 06:42:49'),
(30, 'Scar', 'Mô hình súng Scar.', 1650000.00, 100, 5, 4, 7, './assets/img/lego-moc/moc-15.png', '2025-02-14 06:42:49'),
(31, 'Siêu Xe Lamborghini Sian FKP 37', 'Mô hình siêu xe Lamborghini Sian.', 13464000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-01.png', '2025-02-14 06:42:49'),
(32, 'Siêu Xe Ferrari Daytona SP3', 'Mô hình siêu xe Ferrari Daytona SP3.', 15620000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-02.png', '2025-02-14 06:42:49'),
(33, 'Xe mô tô thể thao Kawasaki Ninja H2®R', 'Mô hình xe mô tô Kawasaki Ninja H2®R.', 2182400.00, 100, 4, 4, 7, './assets/img/lego-technic/technic-03.png', '2025-02-14 06:42:49'),
(34, 'Siêu Xe Lamborghini Huracán Tecnica', 'Mô hình siêu xe Lamborghini Huracán Tecnica.', 1532300.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-04.png', '2025-02-14 06:42:49'),
(35, 'Siêu Xe Lamborghini', 'Mô hình siêu xe Lamborghini.', 2189000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-05.png', '2025-02-14 06:42:49'),
(36, 'Siêu Xe Juggernaut Koenigsegg', 'Mô hình siêu xe Juggernaut Koenigsegg.', 1958000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-06.png', '2025-02-14 06:42:49'),
(37, 'Siêu Xe Lamborghini Urus ST-X', 'Mô hình siêu xe Lamborghini Urus ST-X.', 1419000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-07.png', '2025-02-14 06:42:49'),
(38, 'Siêu Xe Thể thao', 'Mô hình siêu xe thể thao.', 1911800.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-08.png', '2025-02-14 06:42:49'),
(39, 'Siêu Xe Pagani màu tím', 'Mô hình siêu xe Pagani màu tím.', 2090000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-09.png', '2025-02-14 06:42:49'),
(40, 'Siêu Xe Lamborghini Aventador', 'Mô hình siêu xe Lamborghini Aventador.', 2310000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-10.png', '2025-02-14 06:42:49'),
(41, 'Siêu Xe Lamborghini', 'Mô hình siêu xe Lamborghini.', 2200000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-11.png', '2025-02-14 06:42:49'),
(42, 'Motor H2R', 'Mô hình Motor H2R.', 1595000.00, 100, 4, 4, 7, './assets/img/lego-technic/technic-12.png', '2025-02-14 06:42:49'),
(43, 'Siêu xe vượt địa hình', 'Mô hình siêu xe vượt địa hình.', 990000.00, 100, 3, 4, 7, './assets/img/lego-technic/technic-13.png', '2025-02-14 06:42:49'),
(44, 'Siêu Xe Yamaha RIM', 'Mô hình siêu xe Yamaha RIM.', 1529000.00, 100, 4, 4, 7, './assets/img/lego-technic/technic-14.png', '2025-02-14 06:42:49'),
(45, 'Siêu Xe Ducati', 'Mô hình siêu xe Ducati.', 1650000.00, 100, 4, 4, 7, './assets/img/lego-technic/technic-15.png', '2025-02-14 06:42:49'),
(46, 'Broly - 19', 'Minifigure Broly với phong cách độc đáo.', 25300.00, 100, 6, 4, 0, './assets/img/lego-minifigure/mini-19.png', '2025-02-14 06:42:49'),
(47, 'Songoku - 20', 'Minifigure Songoku với phong cách độc đáo.', 25300.00, 100, 6, 4, 0, './assets/img/lego-minifigure/mini-20.png', '2025-02-14 06:42:49'),
(48, 'Thanos - 21', 'Minifigure Thanos trong phim Marvel.', 25300.00, 100, 7, 4, 0,'./assets/img/lego-minifigure/mini-21.png', '2025-02-14 06:42:49'),
(49, 'Iron Man - 22', 'Minifigure Iron Man trong phim Marvel.', 25300.00, 100, 7, 4, 0, './assets/img/lego-minifigure/mini-22.png', '2025-02-14 06:42:49'),
(50, 'Zoro - 23', 'Minifigure Zoro trong phim One Piece.', 25300.00, 20, 2, 4, 0, './assets/img/lego-minifigure/mini-23.png', '2025-02-14 06:42:49');

CREATE TABLE `giohang` (
  `nguoidung_id` int(11) NOT NULL,
  `sanpham_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  PRIMARY KEY (`nguoidung_id`, `sanpham_id`),
  KEY `sanpham_id` (`sanpham_id`),
  FOREIGN KEY (`nguoidung_id`) REFERENCES `nguoidung` (`id`),
  FOREIGN KEY (`sanpham_id`) REFERENCES `sanpham` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `phieuban` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nguoidung_id` int(11) DEFAULT NULL,
  `address` varchar(100) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `district` varchar(100) DEFAULT NULL,
  `ward` varchar(100) DEFAULT NULL,
  `order_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `total_amount` decimal(10,2) NOT NULL,
  `trangthai_id` int(11) DEFAULT NULL,
  `payment` varchar(30) DEFAULT NULL,
  `khuyenmai_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `nguoidung_id` (`nguoidung_id`),
  KEY `trangthai_id` (`trangthai_id`),
  KEY `khuyenmai_id` (`khuyenmai_id`),
  FOREIGN KEY (`nguoidung_id`) REFERENCES `nguoidung` (`id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`),
  FOREIGN KEY (`khuyenmai_id`) REFERENCES `khuyenmai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `chitietphieuban` (
  `phieuban_id` int(11) NOT NULL,
  `sanpham_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`phieuban_id`, `sanpham_id`),
  KEY `sanpham_id` (`sanpham_id`),
  FOREIGN KEY (`phieuban_id`) REFERENCES `phieuban` (`id`),
  FOREIGN KEY (`sanpham_id`) REFERENCES `sanpham` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `phieunhap` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nhacungcap_id` int(11) DEFAULT NULL,
  `nguoidung_id` int(11) DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT current_timestamp(),
  `trangthai_id` int(11) DEFAULT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `nhacungcap_id` (`nhacungcap_id`),
  KEY `nguoidung_id` (`nguoidung_id`),
  KEY `trangthai_id` (`trangthai_id`),
  FOREIGN KEY (`nhacungcap_id`) REFERENCES `nhacungcap` (`id`),
  FOREIGN KEY (`nguoidung_id`) REFERENCES `nguoidung` (`id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `chitietphieunhap` (
  `phieunhap_id` int(11) NOT NULL,
  `sanpham_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL,
  `profit` decimal(10,2) NOT NULL,
  PRIMARY KEY (`phieunhap_id`, `sanpham_id`),
  KEY `sanpham_id` (`sanpham_id`),
  FOREIGN KEY (`phieunhap_id`) REFERENCES `phieunhap` (`id`),
  FOREIGN KEY (`sanpham_id`) REFERENCES `sanpham` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `phieubaohanh` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `phieuban_id` int(11) DEFAULT NULL,
  `nguoidung_id` int(11) DEFAULT NULL,
  `nguoixuly_id` int(11) DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT current_timestamp(),
  `trangthai_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `phieuban_id` (`phieuban_id`),
  KEY `nguoidung_id` (`nguoidung_id`),
  KEY `nguoixuly_id` (`nguoixuly_id`),
  KEY `trangthai_id` (`trangthai_id`),
  FOREIGN KEY (`nguoidung_id`) REFERENCES `nguoidung` (`id`),
  FOREIGN KEY (`nguoixuly_id`) REFERENCES `nguoidung` (`id`),
  FOREIGN KEY (`phieuban_id`) REFERENCES `phieuban` (`id`),
  FOREIGN KEY (`trangthai_id`) REFERENCES `trangthai` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE `chitietphieubaohanh` (
  `phieubaohanh_id` int(11) NOT NULL,
  `sanpham_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`phieubaohanh_id`, `sanpham_id`),
  KEY `sanpham_id` (`sanpham_id`),
  FOREIGN KEY (`phieubaohanh_id`) REFERENCES `phieubaohanh` (`id`),
  FOREIGN KEY (`sanpham_id`) REFERENCES `sanpham` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
