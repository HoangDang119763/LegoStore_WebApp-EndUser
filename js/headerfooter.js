const locations = [
  {
    city: "Hà Nội",
    districts: [
      {
        district: "Quận Ba Đình",
        wards: [
          "Cống Vị",
          "Điện Biên",
          "Đội Cấn",
          "Giảng Võ",
          "Kim Mã",
          "Liễu Giai",
          "Ngọc Hà",
          "Ngọc Khánh",
          "Nguyễn Trung Trực",
          "Phúc Xá",
          "Quán Thánh",
          "Thành Công",
          "Trúc Bạch",
          "Vĩnh Phúc",
        ],
      },
      {
        district: "Quận Hoàn Kiếm",
        wards: [
          "Chương Dương Độ",
          "Cửa Đông",
          "Cửa Nam",
          "Đồng Xuân",
          "Hàng Bạc",
          "Hàng Bài",
          "Hàng Bồ",
          "Hàng Bông",
          "Hàng Buồm",
          "Hàng Đào",
          "Hàng Gai",
          "Hàng Mã",
          "Hàng Trống",
          "Lý Thái Tổ",
          "Phan Chu Trinh",
          "Phúc Tân",
          "Tràng Tiền",
          "Trần Hưng Đạo",
        ],
      },
      {
        district: "Quận Đống Đa",
        wards: [
          "Cát Linh",
          "Giảng Võ",
          "Hàng Bột",
          "Khâm Thiên",
          "Khương Thượng",
          "Kim Liên",
          "Láng Hạ",
          "Láng Thượng",
          "Nam Đồng",
          "Ngã Tư Sở",
          "Ô Chợ Dừa",
          "Phương Liên",
          "Phương Mai",
          "Quang Trung",
          "Quốc Tử Giám",
          "Thịnh Quang",
          "Thổ Quan",
          "Trung Liệt",
          "Trung Phụng",
          "Trung Tự",
          "Văn Chương",
          "Văn Miếu",
        ],
      },
      {
        district: "Quận Hai Bà Trưng",
        wards: [
          "Bạch Đằng",
          "Bách Khoa",
          "Bạch Mai",
          "Cầu Dền",
          "Đống Mác",
          "Đồng Nhân",
          "Đồng Tâm",
          "Đồng Xuân",
          "Lê Đại Hành",
          "Minh Khai",
          "Nguyễn Du",
          "Phạm Đình Hổ",
          "Phố Huế",
          "Quỳnh Lôi",
          "Quỳnh Mai",
          "Thanh Lương",
          "Thanh Nhàn",
          "Trương Định",
          "Vĩnh Tuy",
        ],
      },
      {
        district: "Quận Thanh Xuân",
        wards: [
          "Hạ Đình",
          "Khương Đình",
          "Khương Mai",
          "Khương Trung",
          "Nhân Chính",
          "Phương Liệt",
          "Thanh Xuân Bắc",
          "Thanh Xuân Nam",
          "Thanh Xuân Trung",
          "Thượng Đình",
        ],
      },
      {
        district: "Quận Tây Hồ",
        wards: [
          "Bưởi",
          "Nhật Tân",
          "Phú Thượng",
          "Quảng An",
          "Thụy Khuê",
          "Tứ Liên",
          "Xuân La",
          "Yên Phụ",
        ],
      },
      {
        district: "Quận Cầu Giấy",
        wards: [
          "Dịch Vọng",
          "Dịch Vọng Hậu",
          "Mai Dịch",
          "Nghĩa Đô",
          "Nghĩa Tân",
          "Quan Hoa",
          "Trung Hòa",
          "Yên Hòa",
        ],
      },
      {
        district: "Quận Hoàng Mai",
        wards: [
          "Đại Kim",
          "Định Công",
          "Giáp Bát",
          "Hoàng Liệt",
          "Hoàng Văn Thụ",
          "Lĩnh Nam",
          "Mai Động",
          "Tân Mai",
          "Thanh Trì",
          "Thịnh Liệt",
          "Trần Phú",
          "Tương Mai",
          "Vĩnh Hưng",
          "Yên Sở",
        ],
      },
      {
        district: "Quận Long Biên",
        wards: [
          "Bồ Đề",
          "Cự Khối",
          "Đức Giang",
          "Gia Thụy",
          "Giang Biên",
          "Long Biên",
          "Ngọc Lâm",
          "Ngọc Thụy",
          "Phúc Đồng",
          "Phúc Lợi",
          "Sài Đồng",
          "Thạch Bàn",
          "Thượng Thanh",
          "Việt Hưng",
        ],
      },
      {
        district: "Quận Nam Từ Liêm",
        wards: [
          "Cầu Diễn",
          "Đại Mỗ",
          "Mễ Trì",
          "Mỹ Đình 1",
          "Mỹ Đình 2",
          "Phú Đô",
          "Phương Canh",
          "Tây Mỗ",
          "Trung Văn",
          "Xuân Phương",
        ],
      },
      {
        district: "Quận Bắc Từ Liêm",
        wards: [
          "Cổ Nhuế 1",
          "Cổ Nhuế 2",
          "Đông Ngạc",
          "Đức Thắng",
          "Liên Mạc",
          "Minh Khai",
          "Phú Diễn",
          "Phúc Diễn",
          "Tây Tựu",
          "Thượng Cát",
          "Thụy Phương",
          "Xuân Đỉnh",
          "Xuân Tảo",
        ],
      },
      {
        district: "Huyện Gia Lâm",
        wards: [
          "Cát Quế",
          "Đặng Xá",
          "Đa Tốn",
          "Đình Xuyên",
          "Dương Hà",
          "Dương Quang",
          "Dương Xá",
          "Kim Lan",
          "Kim Sơn",
          "Lệ Chi",
          "Ninh Hiệp",
          "Phù Đổng",
          "Phú Thị",
          "Trâu Quỳ",
          "Yên Thường",
          "Yên Viên",
        ],
      },
      {
        district: "Huyện Đông Anh",
        wards: [
          "Bắc Hồng",
          "Cổ Loa",
          "Dục Tú",
          "Đại Mạch",
          "Đông Hội",
          "Hải Bối",
          "Kim Chung",
          "Kim Nỗ",
          "Liên Hà",
          "Mai Lâm",
          "Nguyên Khê",
          "Tàm Xá",
          "Thụy Lâm",
          "Tiên Dương",
          "Uy Nỗ",
          "Vân Hà",
          "Vân Nội",
          "Việt Hùng",
          "Vĩnh Ngọc",
          "Võng La",
          "Xuân Canh",
          "Xuân Nộn",
        ],
      },
      {
        district: "Huyện Sóc Sơn",
        wards: [
          "Bắc Sơn",
          "Đông Xuân",
          "Hiền Ninh",
          "Hồng Kỳ",
          "Kim Lũ",
          "Mai Đình",
          "Minh Phú",
          "Minh Trí",
          "Nam Sơn",
          "Phù Linh",
          "Phú Cường",
          "Phú Minh",
          "Phủ Lỗ",
          "Quang Tiến",
          "Tân Dân",
          "Tân Hưng",
          "Thụy Hương",
          "Tiên Dược",
          "Trung Giã",
          "Việt Long",
          "Xuân Giang",
          "Xuân Thu",
        ],
      },
      {
        district: "Huyện Thanh Trì",
        wards: [
          "Đại Áng",
          "Đông Mỹ",
          "Duyên Hà",
          "Hữu Hòa",
          "Liên Ninh",
          "Ngọc Hồi",
          "Tả Thanh Oai",
          "Tam Hiệp",
          "Tân Triều",
          "Thanh Liệt",
          "Tứ Hiệp",
          "Vạn Phúc",
          "Vĩnh Quỳnh",
          "Yên Mỹ",
        ],
      },
      {
        district: "Huyện Thường Tín",
        wards: [
          "Dũng Tiến",
          "Hà Hồi",
          "Hiền Giang",
          "Hòa Bình",
          "Hồng Vân",
          "Khánh Hà",
          "Liên Phương",
          "Minh Cường",
          "Nghiêm Xuyên",
          "Nguyễn Trãi",
          "Nhị Khê",
          "Ninh Sở",
          "Quất Động",
          "Thắng Lợi",
          "Thống Nhất",
          "Thư Phú",
          "Tô Hiệu",
          "Tự Nhiên",
          "Vạn Điểm",
          "Vân Tảo",
          "Văn Bình",
          "Văn Phú",
          "Văn Tự",
          "Vân Tử",
          "Vũ Lăng",
          "Xà Cầu",
          "Duyên Thái",
        ],
      },
    ],
  },
  {
    city: "Hồ Chí Minh",
    districts: [
      {
        district: "Quận 1",
        wards: [
          "Bến Nghé",
          "Bến Thành",
          "Cầu Kho",
          "Cầu Ông Lãnh",
          "Cô Giang",
          "Nguyễn Thái Bình",
          "Phạm Ngũ Lão",
        ],
      },
      {
        district: "Quận 2",
        wards: [
          "Thảo Điền",
          "An Phú",
          "An Khánh",
          "Bình An",
          "Bình Trưng Đông",
          "Bình Trưng Tây",
          "Cát Lái",
          "Thạnh Mỹ Lợi",
        ],
      },
      {
        district: "Quận 3",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
          "Phường 9",
          "Phường 10",
        ],
      },
      {
        district: "Quận 4",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 8",
          "Phường 9",
        ],
      },
      {
        district: "Quận 5",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Quận 6",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Quận 7",
        wards: [
          "Tân Thuận Đông",
          "Tân Thuận Tây",
          "Tân Kiểng",
          "Tân Hưng",
          "Bình Thuận",
          "Phú Mỹ",
          "Tân Phong",
          "Tân Quy",
        ],
      },
      {
        district: "Quận 8",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Quận 9",
        wards: [
          "Long Bình",
          "Long Phước",
          "Long Thạnh Mỹ",
          "Long Trường",
          "Phước Bình",
          "Phước Long A",
          "Phước Long B",
        ],
      },
      {
        district: "Quận 10",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Quận 11",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Quận 12",
        wards: [
          "Thạnh Xuân",
          "Thạnh Lộc",
          "Thới An",
          "Tân Chánh Hiệp",
          "An Phú Đông",
          "Tân Thới Hiệp",
          "Tân Hưng Thuận",
        ],
      },
      {
        district: "Tân Bình",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Tân Phú",
        wards: [
          "Hiệp Tân",
          "Hòa Thạnh",
          "Phú Thọ Hòa",
          "Phú Thạnh",
          "Phú Trung",
          "Sơn Kỳ",
          "Tân Qúy",
          "Tân Sơn Nhì",
        ],
      },
      {
        district: "Bình Thạnh",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Gò Vấp",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Phú Nhuận",
        wards: [
          "Phường 1",
          "Phường 2",
          "Phường 3",
          "Phường 4",
          "Phường 5",
          "Phường 6",
          "Phường 7",
          "Phường 8",
        ],
      },
      {
        district: "Thủ Đức",
        wards: [
          "Bình Chiểu",
          "Bình Thọ",
          "Hiệp Bình Chánh",
          "Hiệp Bình Phước",
          "Linh Chiểu",
          "Linh Đông",
          "Linh Tây",
          "Linh Trung",
        ],
      },
    ],
  },
];

var filterState = {
  keyword: "",
  selectedThemes: [],
  minPrice: 0,
  maxPrice: null,
  categoryId: null,
  themeId: null,
};

let modalCreated = false; // Biến cờ kiểm tra xem modal đã được tạo chưa

$(document).ready(function () {
  $("html, body").animate({
    scrollTop: 0, // Cuộn lên trên cùng
  });
});

$(document).ready(function () {
  // Xử lý mở modal
  $(document).on("click", ".registerBtn, .loginBtn", function (e) {
    e.preventDefault();
    const type = $(this).hasClass("registerBtn") ? "register" : "login";
    openModal(type);
  });

  $(document).on(
    "click",
    "#switch_btnLogin, #switch_btnRegister",
    function (e) {
      e.preventDefault();
      const type =
        $(this).attr("id") === "switch_btnRegister" ? "register" : "login";
      openModal(type);
    }
  );

  // Sự kiện cho nút cart
  $(document).on("click", ".cart-btn", function (e) {
    e.preventDefault();
    loadPage("cart");
  });

  $(document).on("click", "#btn-order-success", function (e) {
    e.preventDefault();
    loadPage("home");
  });

  $(document).on("click", ".myAccount", function (e) {
    e.preventDefault();
    loadPage("account");
  });

  $(".userLogout").click(function (e) {
    e.preventDefault();
    // $(this).prop("disabled", true);
    logout();
  });

  $(document).on("click", ".topmenu__info", function (e) {
    e.preventDefault();
    var mode = $(this).find(".topmenu__info-link").data("page"); // Sửa để tìm đúng phần tử
    loadPage(mode); // Gọi hàm load trang
  });
  window.onpopstate = function (event) {
    if (event.state && event.state.page) {
      loadPage(event.state.page);
    }
  };

  $("#flip").click(function (e) {
    e.stopPropagation();
    $("#panel").slideToggle("slow");
  });

  $(window).resize(function () {
    if ($(window).width() > 600) {
      $("#panel").hide(); // Ẩn panel khi màn hình lớn hơn 600px
    }
  });

  $(document).click(function (e) {
    if (!$(e.target).closest("#flip, #panel").length) {
      $("#panel").slideUp("fast");
    }
  });
  $("#panel").on("click", "div", function () {
    $("#panel").slideUp("fast");
  });
});

function loadPage(page) {
  $.ajax({
    url: "./controller/loadpage.controller.php",
    type: "GET",
    data: { page: page },
    success: function (data) {
      $("#content").html(data); // Cập nhật nội dung
      history.pushState({ page: page }, "", "?page=" + page); // Cập nhật URL
    },
    error: function () {
      console.error("Không thể tải trang.");
    },
  });
}

function logout() {
  $.ajax({
    url: "./controller/loginlogout.controller.php",
    type: "POST",
    dataType: "html",
    data: {
      function: "logout",
      logoutRequest: true, // Gửi yêu cầu đăng xuất
    },
    success: function (data) {
      alert(JSON.parse(data).message);
      localStorage.removeItem("promoId");
      localStorage.removeItem("promoProfit");
      localStorage.removeItem("promoType");

      // $(".loginStatus").html(data.html1);
      // $("#panel").html(data.html2);
      window.location.href = "index.php"; // Chuyển hướng đến trang chính
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      // alert("Có lỗi xảy ra khi đăng xuất, vui lòng thử lại.");
    },
    // complete: function () {
    //   $this.prop("disabled", false); // Kích hoạt lại nút
    // },
  });
}

function openModal(type) {
  if (!modalCreated) {
    // Kiểm tra xem modal đã được tạo chưa
    // Tạo modal động
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "myModal";
    modal.innerHTML = `
                <div class="modal__overlay"></div>
                <div class="modal__body" id="modalContent"></div>
            `;
    document.body.appendChild(modal);
    modalCreated = true; // Đánh dấu rằng modal đã được tạo
    $(".modal__overlay").click(closeModal);
  }

  // Cập nhật nội dung modal dựa trên loại
  $("#modalContent").html(
    type === "register" ? getRegisterForm() : getLoginForm()
  );

  // Hiển thị modal
  $("#myModal").show();

  // Gắn sự kiện cho nút Close form
  $(".closeForm").click(closeModal);
  $("#btnLogin").click(handleLogin);
  $("#btnRegister").click(handleRegister);
}

function closeModal() {
  const modal = $("#myModal");
  if (modal.length) {
    modal.remove();
    modalCreated = false;
  }
}

function getLoginForm() {
  return `
      <form id="loginForm">
          <div class="auth-form">
              <span class="closeForm"><i class="fa-solid fa-x"></i></span>
              <div class="auth-form__container">
                  <div class="auth-form__header">
                      <h3 class="auth-form__heading">Đăng nhập</h3>
                      <span class="auth-form__swith-btn" id="switch_btnRegister">Đăng ký</span>
                  </div>
                  <div class="auth-form__form">
                      <div class="auth-form__group">
                        <label for="input-username_login">Tài Khoản</label>
                          <input type="text" class="auth-form__input" placeholder="Tên đăng nhập" name="username" id ="usernameLogin" required autocomplete="username"/>
                      </div>
                      <div class="auth-form__group">
                          <label for="password">Mật Khẩu</label>
                          <input type="password" 
                          class="auth-form__input" 
                          placeholder="Mật khẩu" 
                          name="password" 
                          id="passwordLogin" 
                          required 
                          autocomplete="current-password"/>
                        </div>
                  </div>
                  <div class="auth-form__controls">
                      <button type="submit" class="btn btn--primary" id="btnLogin">Đăng nhập</button>
                  </div>
              </div>
              <div class="auth-form__socials">
                  <a href="" class="auth-form__socials--facebook btn btn--size-s btn--with-icon">
                      <i class="auth-form__socials-icon fa-brands fa-square-facebook"></i>
                      <span class="auth-form__socials-title">Kết nối với Facebook</span>
                  </a>
                  <a href="" class="auth-form__socials--google btn btn--size-s btn--with-icon">
                      <i class="auth-form__socials-icon fa-brands fa-google"></i>
                      <span class="auth-form__socials-title">Kết nối với Google</span>
                  </a>
              </div>
          </div>
      </form>
    `;
}
// <button class="btn btn--primary" id="login-form">Đăng nhập</button>

function getRegisterForm() {
  return `
            <div class="auth-form">
                <span class="closeForm""><i class="fa-solid fa-x"></i></span>
                <div class="auth-form__container">
                    <div class="auth-form__header">
                        <h3 class="auth-form__heading">Đăng ký</h3>
                        <span class="auth-form__swith-btn" id="switch_btnLogin">Đăng nhập</span>
                    </div>
                    <div class="auth-form__form">
                        <div class="auth-form__group">
                            <label for="username">Tài Khoản</label>
                            <input type="text" class="auth-form__input" id="username" placeholder="Tên đăng nhập" />
                            <div class="form-message" id ="errMessageUsernameRegister"></div>
                        </div>
                        <div class="auth-form__group">
                            <label for="email">Email</label>
                            <input type="text" class="auth-form__input" id="email" placeholder="Email của bạn" />
                            <div class="form-message" id ="errMessageEmailRegister"></div>
                        </div>
                        <div class="auth-form__group">
                            <label for="password">Mật Khẩu</label>
                            <input type="password" class="auth-form__input" id="password" placeholder="Mật khẩu của bạn" />
                            <div class="form-message" id ="errMessagePasswordRegister"></div>
                        </div>
                        <div class="auth-form__group">
                            <label for="fillpassword">Nhập Lại Mật Khẩu</label>
                            <input type="password" class="auth-form__input" id="fillpassword" placeholder="Nhập lại mật khẩu" />
                            <div class="form-message" id ="errMessageConfirmPasswordRegister"></div>
                        </div>
                    </div>
                    <div class="auth-form__aside">
                        <p class="auth-form__policy-text">
                            Bằng việc đăng kí, bạn đã đồng ý với Shop về
                            <a href="" class="auth-form__text-link">Điều khoản dịch vụ</a> &
                            <a href="" class="auth-form__text-link">Chính sách bảo mật</a>
                        </p>
                    </div>
                    <div class="auth-form__controls">
                        <button class="btn btn--primary" id="btnRegister">ĐĂNG KÝ</button>
                    </div>
                </div>
                <div class="auth-form__socials">
                    <a href="" class="auth-form__socials--facebook btn btn--size-s btn--with-icon">
                        <i class="auth-form__socials-icon fa-brands fa-square-facebook"></i>
                        <span class="auth-form__socials-title">Kết nối với Facebook</span>
                    </a>
                    <a href="" class="auth-form__socials--google btn btn--size-s btn--with-icon">
                        <i class="auth-form__socials-icon fa-brands fa-google"></i>
                        <span class="auth-form__socials-title">Kết nối với Google</span>
                    </a>
                </div>
            </div>
        `;
}

// Validate Login and Register
const validateLogin = () => {
  let userLoginValue = $("#usernameLogin").val().trim();
  let passLoginValue = $("#passwordLogin").val().trim();

  // Kiểm tra cả tên đăng nhập và mật khẩu
  if (userLoginValue === "" || passLoginValue === "") {
    alert("Vui lòng nhập tên đăng nhập và mật khẩu.");
    return false;
  }
  return true;
};

function validateRegister() {
  let isRegisterUsername = true;
  let isEmailUsername = true;
  let isRegisterPassword = true;
  let isfillRegisterPassword = true;
  let registerUsername = $("#username");
  let registerEmail = $("#email");
  let registerPassword = $("#password");
  let fillRegisterPassword = $("#fillpassword");

  const regexUsername = /^[a-zA-Z][a-zA-Z0-9]{7,}$/;
  const regexEmail =
    /^(([A-Za-z0-9]+((\.|\-|\_|\+)?[A-Za-z0-9]?)*[A-Za-z0-9]+)|[A-Za-z0-9]+)@(([A-Za-z0-9]+)+((\.|\-|\_)?([A-Za-z0-9]+)+)*)+\.([A-Za-z]{2,})+$/;

  if (registerUsername.val().trim() == "") {
    errMessageUsernameRegister.innerText = "Vui lòng điền tài khoản";
    registerUsername.focus();
    isRegisterUsername = false;
  } else if (!regexUsername.test(registerUsername.val().trim())) {
    errMessageUsernameRegister.innerText =
      "Nhập username đúng định dạng, kí tự bắt đầu là chữ và tối thiểu 8 kí tự (ví dụ: huyhoang123)";
    registerUsername.focus();
    isRegisterUsername = false;
  } else {
    errMessageUsernameRegister.innerText = "";
  }

  if (registerEmail.val().trim() == "") {
    errMessageEmailRegister.innerText = "Vui lòng điền email";
    isEmailUsername = false;
  } else if (!regexEmail.test(registerEmail.val().trim())) {
    errMessageEmailRegister.innerText =
      "Nhập email đúng định dạng (ví dụ: huyhoang119763@gmail.com)";
    registerEmail.focus();
    isEmailUsername = false;
  } else {
    errMessageEmailRegister.innerText = "";
  }

  if (registerPassword.val().trim() == "") {
    errMessagePasswordRegister.innerText = "Vui lòng điền mật khẩu";
    isRegisterPassword = false;
  } else if (registerPassword.val().trim().length < 8) {
    errMessagePasswordRegister.innerText =
      "Vui lòng điền mật khẩu tối thiểu 8 kí tự";
    registerPassword.focus();
    isRegisterPassword = false;
  } else {
    errMessagePasswordRegister.innerText = "";
  }

  if (fillRegisterPassword.val().trim() == "") {
    errMessageConfirmPasswordRegister.innerText =
      "Vui lòng điền nhập lại mật khẩu";
    isfillRegisterPassword = false;
  } else if (
    fillRegisterPassword.val().trim() != registerPassword.val().trim() &&
    registerPassword.val().trim() != ""
  ) {
    errMessageConfirmPasswordRegister.innerText =
      "Vui lòng điền nhập lại mật khẩu khớp với mật khẩu";
    fillRegisterPassword.focus();
    isfillRegisterPassword = false;
  } else {
    errMessageConfirmPasswordRegister.innerText = "";
  }
  return (
    isRegisterUsername &&
    isEmailUsername &&
    isRegisterPassword &&
    isfillRegisterPassword
  );
}

function handleLogin(event) {
  event.preventDefault();
  if (validateLogin()) {
    var username = $("#usernameLogin").val().trim();
    var password = $("#passwordLogin").val().trim();
    $.ajax({
      url: "./controller/loginlogout.controller.php",
      type: "POST",
      data: {
        function: "login",
        usernameLogin: username,
        passwordLogin: password,
      },
      dataType: "json",
      success: function (data) {
        // console.log("Dữ liệu nhận được từ server:", data);
        if (data.success) {
          alert("Đăng nhập thành công!");
          // $(".loginStatus").html(data.html1);
          // $("#panel").html(data.html2);
          window.location.href = "index.php";
        } else {
          alert("Đăng nhập thất bại: " + data.message);
        }
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        alert("Có lỗi xảy ra, vui lòng thử lại.");
      },
    });
  }
}

function handleRegister(event) {
  event.preventDefault();
  if (validateRegister()) {
    let usernameRegister = $("#username").val().trim();
    let emailRegister = $("#email").val().trim();
    let passwordRegister = $("#password").val().trim();
    // console.log(usernameRegister, emailRegister, passwordRegister);
    $.ajax({
      url: "./controller/loginlogout.controller.php",
      type: "POST",
      data: {
        function: "register",
        usernameRegister: usernameRegister,
        emailRegister: emailRegister,
        passwordRegister: passwordRegister,
      },
      dataType: "json", // Sử dụng json ở đây
      success: function (data) {
        // console.log("Dữ liệu nhận được từ server:", data);
        if (data.success) {
          alert("Tạo tài khoản thành công!");
          closeModal();
        } else {
          if (data.existUsername) {
            $("#errMessageUsernameRegister").text(`${data.message}`);
          }

          if (data.existEmail) {
            $("#errMessageEmailRegister").text(`${data.message}`);
          }
        }
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        alert("Có lỗi xảy ra, vui lòng thử lại.");
      },
    });
  }
}
