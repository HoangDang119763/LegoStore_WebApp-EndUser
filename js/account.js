var modalAddressCreated = false;
var modalOrderDetailCreated = false;
var addressData = [];
var userData = [];
var filterOrder = { status: 6, numorder: 5 };

$(document).ready(function () {
  renderTabContent("profile");

  // Cuộn lên đầu trang khi nhấn tab
  $(document)
    .off("click", ".tab-item, .order-tab-item")
    .on("click", ".tab-item, .order-tab-item", function () {
      $("html, body").animate({ scrollTop: $(".tabs").offset().top }, 600);
    });

  // Chuyển tab và cập nhật nội dung
  $(document)
    .off("click", ".tab-item")
    .on("click", ".tab-item", function (e) {
      e.preventDefault();
      $(".tab-item").removeClass("active");
      $(this).addClass("active");
      renderTabContent($(this).data("tab"));
    });

  // Đổi mật khẩu
  $(document)
    .off("click", "#change-pass")
    .on("click", "#change-pass", function (e) {
      e.preventDefault();
      changePassword($("#current-password").val(), $("#new-password").val());
    });

  // Xử lý chọn tỉnh/thành
  $(document)
    .off("change", "#city")
    .on("change", "#city", function () {
      updateDistricts($(this).val());
    });

  // Xử lý chọn quận/huyện
  $(document)
    .off("change", "#district")
    .on("change", "#district", function () {
      updateWards($("#city").val(), $(this).val());
    });

  // Xóa địa chỉ
  $(document)
    .off("click", ".delete-address")
    .on("click", ".delete-address", function () {
      removeAddressById(
        parseInt($(this).closest(".address-item").attr("id")),
        $(this).closest(".address-item")
      );
    });

  // Thêm hoặc cập nhật địa chỉ
  $(document)
    .off("click", "#add-address, .update-address")
    .on("click", "#add-address, .update-address", function (e) {
      e.preventDefault();
      openAddressModal(
        $(this).is("#add-address") ? "add" : "update",
        $(this).closest(".address-item")
      );
    });

  // Xem chi tiết đơn hàng
  $(document)
    .off("click", ".btnXemChiTiet")
    .on("click", ".btnXemChiTiet", function (e) {
      e.preventDefault();
      showOrderDetail($(this).closest(".order").attr("id"));
    });

  // Hủy đơn hàng
  $(document)
    .off("click", ".btnHuyDon")
    .on("click", ".btnHuyDon", function (e) {
      e.preventDefault();
      var userConfirmed = confirm(
        "Bạn có chắc chắn muốn huỷ đơn hàng này không?"
      );

      // Nếu người dùng chọn "Yes", thực hiện requestCancelOrder
      if (userConfirmed) {
        requestCancelOrder($(this).closest(".order").attr("id"));
      }
    });

  // Thay đổi thông tin cá nhân
  $(document)
    .off("click", ".change-button")
    .on("click", ".change-button", function (e) {
      e.preventDefault();
      const type = $(this).data("type");
      const value = userData[type] || "";
      handleFieldChange(type, value);
    });

  // Mở file upload avatar
  $(document)
    .off("click", "#upload-button")
    .on("click", "#upload-button", function (e) {
      e.preventDefault();
      $("#file-input").trigger("click");
    });

  // Xử lý tải ảnh avatar
  $(document)
    .off("change", "#file-input")
    .on("change", "#file-input", function () {
      handleFileUpload(this);
    });
});

// Cập nhật danh sách quận/huyện
function updateDistricts(city) {
  $("#district").html('<option value="">Chọn Quận/Huyện</option>');
  $("#ward").html('<option value="">Chọn Phường/Xã</option>');
  const selectedCity = locations.find((loc) => loc.city === city);
  if (selectedCity) {
    selectedCity.districts.forEach((district) => {
      $("#district").append(
        `<option value="${district.district}">${district.district}</option>`
      );
    });
  }
}

// Cập nhật danh sách phường/xã
function updateWards(city, district) {
  $("#ward").html('<option value="">Chọn Phường/Xã</option>');
  const selectedCity = locations.find((loc) => loc.city === city);
  const selectedDistrict = selectedCity
    ? selectedCity.districts.find((d) => d.district === district)
    : null;
  if (selectedDistrict) {
    selectedDistrict.wards.forEach((ward) => {
      $("#ward").append(`<option value="${ward}">${ward}</option>`);
    });
  }
}

// Xử lý tải ảnh
function handleFileUpload(input) {
  const file = input.files[0];
  const validTypes = ["image/jpeg", "image/png", "image/webp"];
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (!file) return;
  if (!validTypes.includes(file.type)) {
    return $("#error-message").text("Vui lòng chọn ảnh JPG, PNG hoặc WebP.");
  }
  if (file.size > maxSize) {
    return $("#error-message").text("Kích thước ảnh vượt quá 5MB.");
  }
  const reader = new FileReader();
  reader.onload = function (e) {
    $("#avatar").attr("src", e.target.result);
    userData["picture"] = e.target.result;
    $("#error-message").text("");
  };
  reader.readAsDataURL(file);
}

function renderTabContent(page) {
  let contentHTML = "";
  switch (page) {
    case "profile":
      contentHTML = renderProfilePage;
      $(".tab-content").html(contentHTML());
      renderProfile();
      return;
    case "address":
      contentHTML = renderAddressPage;
      $(".tab-content").html(contentHTML());
      renderListAddress();
      return;
    case "order":
      contentHTML = renderOrderPage;
      $(".tab-content").html(contentHTML());
      renderOrder();
      return;
    case "changepassword":
      contentHTML = renderChangPassPage;
      break;
    default:
      window.location.href = "index.php?page=home";
      return;
  }
  $(".tab-content").html(contentHTML());
}

function validateField(field, fieldName, alertElement) {
  if (!$(field).val() || $(field).val().trim() === "") {
    $(alertElement).text(`${fieldName} không được để trống!`);
  } else {
    $(alertElement).text("");
  }
}

// Trang thông tin cá nhân -----------------------------------------------------
function renderProfilePage() {
  let profilePageHTML = `<div class="tab-pane" data-tab="info">
                          <h1>Hồ Sơ Của Tôi</h1>
                          <div id="profile-container"> </div>
                          </div>`;
  return profilePageHTML;
}

function renderProfile() {
  $.ajax({
    url: "./controller/account.controller.php",
    type: "POST",
    data: {
      function: "getinformation",
    },
    dataType: "json",
    success: function (data) {
      // console.log(data);
      userData = data.info;
      renderProfileContainer(data);
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function renderProfileHTML(info) {
  let fullnameHTML = "";
  if (info.fullname) {
    fullnameHTML = `<label>Họ và tên:</label>
                  <span>${info.fullname}</span>
                  <button type="button" class="change-button" data-type="fullname">Thay Đổi</button>`;
  } else {
    fullnameHTML = `<label for="fullname">Họ và tên:</label>
                      <input 
                          class="auth-form__input" 
                          type="text" 
                          id="fullname" 
                          placeholder="Nhập tên của bạn"" 
                      />
                      <div class="change-message" id="errMessageFullname"></div>`;
  }

  let phoneHTML = "";
  if (info.phone) {
    phoneHTML = `<label>Số điện thoại:</label>
                  <span>${info.phone}</span>
                  <button type="button" class="change-button" data-type="phone">Thay Đổi</button>`;
  } else {
    phoneHTML = `<label for="phone">Số điện thoại:</label>
                      <input 
                          class="auth-form__input" 
                          type="tel" 
                          id="phone" 
                          placeholder="Nhập số điện thoại"
                      />
                      <div class="change-message" id="errMessagePhone"></div>`;
  }

  let birthHTML = "";
  if (info.date_of_birth === "0000-00-00" || info.date_of_birth === null) {
    birthHTML = ` <label for="birthdate">Ngày sinh:</label>
                  <input class="auth-form__input" type="date" id="birthdate" />
                  <div class="change-message" id="errMessageBirth"></div>`;
  } else {
    let birthDate = new Date(info.date_of_birth);
    let day = String(birthDate.getDate()).padStart(2, "0");
    let month = String(birthDate.getMonth() + 1).padStart(2, "0");
    let year = birthDate.getFullYear();
    birthtext = `${day}-${month}-${year}`;
    birthHTML = `<label>Ngày sinh:</label>
                  <span>${birthtext}</span>
                  <button type="button" class="change-button" data-type="birthdate">Thay Đổi</button>`;
  }

  return `
      
      <div class="profile_container">
          <div class="profile-content-left">
              <form id="profile-form">
                  <div class="auth-form__group">
                    <label>Tài khoản:</label>
                    <span>${info.username}</span>
                  </div>
                  <div class="auth-form__group">
                    <label>Email:</label>
                    <span>${info.email}</span>
                  </div>
                  <div class="auth-form__group" id ="fullname-check">
                    ${fullnameHTML}
                  </div>
                  <div class="auth-form__group" id = "phone-check">
                    ${phoneHTML}
                  </div>
                  <div class="auth-form__group" id = "birth-check">
                    ${birthHTML}
                  </div>
                  <div class="auth-form__controls">
                      <button class="btn btn--primary" id="save-Profile">Lưu</button>
                  </div>
              </form>
          </div>
          <div class="profile-content-right">
              <div id="profile-img_select">
                  <img 
                      src="${info.picture}" 
                      alt="Avatar" 
                      class="avatar" 
                      id="avatar" 
                  />
                  <input 
                      type="file" 
                      id="file-input" 
                      accept="image/jpeg, image/png" 
                      style="display: none;" 
                  />
                  <button 
                      class="btn btn--primary" 
                      id="upload-button"
                  >
                      Chọn Ảnh
                  </button>
                  <div id="errMessageAvatar"></div>
              </div>
          </div>
      </div>
  `;
}

function renderProfileContainer(data) {
  if (data.success) {
    const profileHTML = renderProfileHTML(data.info);
    $("#profile-container").html(profileHTML);
    // console.log(userData);
    $(document)
      .off("click", "#save-Profile")
      .on("click", "#save-Profile", function (e) {
        e.preventDefault();

        const validatedData = validateProfile(data);
        // alert(
        //   validatedData.fullnametext +
        //     validatedData.phonetext +
        //     validatedData.birthtext +
        //     validatedData.picturetext
        // );
        if (validatedData.success) {
          // console.log(userData);
          userData = {
            ...userData,
            fullname: validatedData.fullnametext.trim(),
            phone: validatedData.phonetext.trim(),
            date_of_birth: validatedData.birthtext.trim(),
          };
          updateProfile(
            validatedData.fullnametext,
            validatedData.phonetext,
            validatedData.birthtext,
            validatedData.picturetext
          );
        } else {
          alert("Vui lòng sửa ít nhất một thông tin");
        }
      });
  }
}

function handleFieldChange(type, value = "") {
  let inputHTML = "";
  switch (type) {
    case "fullname":
      inputHTML = `
        <label for="fullname">Họ và tên:</label>
        <input class="auth-form__input" type="text" id="fullname" value="${value}" />
        <div class="change-message" id="errMessageFullname"></div>`;
      $("#fullname-check").html(inputHTML);
      break;
    case "phone":
      inputHTML = `
        <label for="phone">Số điện thoại:</label>
        <input class="auth-form__input" type="tel" id="phone" value="${value}" />
        <div class="change-message" id="errMessagePhone"></div>`;
      $("#phone-check").html(inputHTML);
      break;
    case "birthdate":
      inputHTML = `
        <label for="birthdate">Ngày sinh:</label>
        <input class="auth-form__input" type="date" id="birthdate" value="${value}" />
        <div class="change-message" id="errMessageBirth"></div>`;
      $("#birth-check").html(inputHTML);
      break;
    default:
      console.error("Không xác định được trường thay đổi");
      break;
  }
}

function validateProfile(data) {
  const fullName = $("#fullname");
  const phone = $("#phone");
  const birth = $("#birthdate");
  const avatarInput = $("#file-input");

  const regexFullName = /^[a-zA-ZÀ-ỹ]+( [a-zA-ZÀ-ỹ]+)+$/;
  const regexPhoneNumber = /^0[0-9]{9}$/;

  let fullnametext = data.info.fullname ?? "";
  let phonetext = data.info.phone ?? "";
  let birthtext = data.info.date_of_birth ?? "";
  let picturetext = data.info.picture ?? "";

  let fullnameValid = false;
  let phoneValid = false;
  let birthValid = false;
  let pictureValid = false;
  let hasError = false;

  // Kiểm tra trường họ và tên
  if (fullName.length) {
    if (fullName.val().trim() !== "") {
      if (regexFullName.test(fullName.val().trim())) {
        $("#errMessageFullname").text(``);
        fullnametext = fullName.val();
        fullnameValid = true; // Hợp lệ
      } else {
        $("#errMessageFullname").text(
          `Nhập họ và tên đúng định dạng (ví dụ: Đặng Hoàng)`
        );
        hasError = true;
      }
    } else {
      if (data.info.fullname != "" && data.info.fullname !== null)
        fullnameValid = true;
      else $("#errMessageFullname").text(`Vui lòng điền họ và tên`);
    }
  }

  // Kiểm tra trường số điện thoại
  if (phone.length) {
    if (phone.val().trim() !== "") {
      if (regexPhoneNumber.test(phone.val().trim())) {
        $("#errMessagePhone").text(``);
        phonetext = phone.val();
        phoneValid = true; // Hợp lệ
      } else {
        $("#errMessagePhone").text(
          `Vui lòng điền số điện thoại theo đúng định dạng`
        );
        hasError = true;
      }
    } else {
      if (data.info.phone != "" && data.info.phone !== null) phoneValid = true;
      $("#errMessagePhone").text(`Vui lòng điền số điện thoại`);
    }
  }

  // Kiểm tra trường ngày sinh
  if (birth.length) {
    if (birth.val().trim() !== "" && birth.val().trim() !== "0000-00-00") {
      if (new Date(birth.val()) > new Date()) {
        $("#errMessageBirth").text(
          "Ngày sinh không được là ngày trong tương lai"
        );
        hasError = true;
      } else {
        $("#errMessageBirth").text("");
        birthtext = birth.val();
        birthValid = true; // Hợp lệ
      }
    } else {
      if (
        data.info.date_of_birth != "" &&
        data.info.date_of_birth !== null &&
        data.info.date_of_birth !== "0000-00-00"
      )
        birthValid = true;
      $("#errMessageBirth").text(`Ngày sinh không được để trống`);
    }
  }

  // Kiểm tra avatar
  if (avatarInput.length) {
    const file = avatarInput[0].files[0]; // Lấy file đầu tiên
    if (file) {
      const validTypes = ["image/jpeg", "image/png"];
      if (validTypes.includes(file.type)) {
        picturetext = avatarInput[0].files[0];
        pictureValid = true; // Avatar hợp lệ
      } else {
        $("#errMessageAvatar").text(
          "Vui lòng chọn định dạng ảnh JPEG hoặc PNG."
        );
        hasError = true;
      }
    } else {
      pictureValid = true;
      $("#errMessageAvatar").text("Vui lòng chọn ảnh đại diện.");
    }
  }

  const hasChanges = fullnameValid || phoneValid || birthValid || pictureValid;
  const success =
    hasChanges &&
    !hasError &&
    ((fullName.length &&
      (fullName.val().trim() ||
        (data.info.fullname !== "" && data.info.fullname !== null))) ||
      (phone.length &&
        (phone.val().trim() ||
          (data.info.phone !== "" && data.info.phone !== null))) ||
      (birth.length &&
        (birth.val().trim() ||
          (data.info.date_of_birth !== "" &&
            data.info.date_of_birth !== null &&
            data.info.date_of_birth !== "0000=00-00"))) ||
      (avatarInput.length && avatarInput[0].files.length > 0));
  // console.log(fullnameValid, phoneValid, birthValid, pictureValid);
  // console.log(hasError);
  // console.log(fullnametext, phonetext, birthtext, picturetext);
  // Nếu có sự thay đổi, xóa thông báo lỗi
  // console.log(data.info.picture);
  if (hasChanges && !hasError) {
    if (fullName.length) $("#errMessageFullname").text(``);
    if (phone.length) $("#errMessagePhone").text(``);
    if (birth.length) $("#errMessageBirth").text(``);
  }
  if (data.info.picture != "") $("#errMessageAvatar").text(``);

  return { fullnametext, phonetext, birthtext, picturetext, success };
}

function updateProfile(fullname, phone, dateofbirth, picture) {
  let formData = new FormData();
  formData.append("function", "updateuser");
  formData.append("fullname", fullname);
  formData.append("phone", phone);
  formData.append("dateofbirth", dateofbirth);
  if (picture instanceof File || typeof picture === "string") {
    formData.append("picture", picture); // Chỉ cập nhật ảnh khi có thay đổi hợp lệ
  }
  console.log(picture);

  $.ajax({
    url: "./controller/account.controller.php",
    type: "POST",
    data: formData,
    contentType: false, // Không đặt kiểu dữ liệu, để FormData tự xử lý
    processData: false, // Không xử lý dữ liệu gửi đi
    dataType: "json",
    success: function (data) {
      if (data.success) {
        alert(data.message);
        // renderProfile();
        const profileHTML = renderProfileHTML(userData);
        $("#profile-container").html(profileHTML);
      } else {
        console.log(data.message);
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

// Trang địa chỉ ----------------------------------------------------------------
function openAddressModal(type, addressItem) {
  if (!modalAddressCreated) {
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "addressLayout";
    modal.innerHTML = `
        <div class="modal__overlay"></div>
        <div class="modal__body" id="modalAddress"></div>
    `;

    document.body.appendChild(modal);
    modalAddressCreated = true; // Đánh dấu rằng modal đã được tạo

    if (type === "add") {
      $("#modalAddress").html(getAddAddressForm());
      // Khai báo các trường sau khi cập nhật nội dung modal
      let address = $("#houseNumber");
      let city = $("#city");
      let district = $("#district");
      let ward = $("#ward");
      locations.forEach((location) => {
        const option = new Option(location.city, location.city);
        city.append(option);
      });
      // Gắn sự kiện cho nút Save
      $(document)
        .off("click", "#save-Address")
        .on("click", "#save-Address", function (e) {
          e.preventDefault();
          addAddress(address.val(), city.val(), district.val(), ward.val());
        });
    } else {
      // Lưu trữ địa chỉ cũ
      const existingAddress = addressData.find(
        (addr) => addr.id === parseInt(addressItem.attr("id"))
      );
      $("#modalAddress").html(getUpdateAddressForm(existingAddress));

      // Khai báo các trường sau khi cập nhật nội dung modal
      let address = $("#houseNumber");
      let city = $("#city");
      let district = $("#district");
      let ward = $("#ward");

      // Tải danh sách thành phố vào dropdown
      locations.forEach((location) => {
        const option = new Option(location.city, location.city);
        city.append(option);
        if (location.city === existingAddress.city) {
          option.selected = true;
        }
      });

      // Tìm thành phố được chọn
      const selectedCity = locations.find(
        (location) => location.city === existingAddress.city
      );

      // Làm mới danh sách quận/huyện dựa trên thành phố đã chọn
      if (selectedCity && selectedCity.districts) {
        // Xóa danh sách quận cũ trước khi thêm mới
        district.empty();

        selectedCity.districts.forEach((districtItem) => {
          const option = new Option(
            districtItem.district,
            districtItem.district
          );
          district.append(option);
          if (districtItem.district === existingAddress.district) {
            option.selected = true;
          }
        });

        // Tìm quận được chọn
        const selectedDistrict = selectedCity.districts.find(
          (districtItem) => districtItem.district === existingAddress.district
        );

        // Làm mới danh sách phường/xã dựa trên quận đã chọn
        if (selectedDistrict && selectedDistrict.wards) {
          // Xóa danh sách phường cũ trước khi thêm mới
          ward.empty();

          selectedDistrict.wards.forEach((wardItem) => {
            const option = new Option(wardItem, wardItem);
            ward.append(option);
            if (wardItem === existingAddress.ward) {
              option.selected = true;
            }
          });
        }
      }

      // $("#district").val(existingAddress.district);
      // $("#ward").val(existingAddress.ward);

      // Gắn sự kiện cho nút Update
      $(document)
        .off("click", "#update-Address")
        .on("click", "#update-Address", function (e) {
          e.preventDefault();
          updateAddress(
            existingAddress.id,
            address.val(),
            city.val(),
            district.val(),
            ward.val()
          );
        });
    }

    // Kiểm tra trường hợp rỗng
    // Chỉ gắn sự kiện blur sau khi đã xác định các trường
    $("#houseNumber").on("blur", function () {
      validateField(this, "Số nhà, đường", "#houseNumber-alert");
    });
    $("#city").on("blur", function () {
      validateField(this, "Tỉnh/Thành", "#city-alert");
    });
    $("#district").on("blur", function () {
      validateField(this, "Quận/Huyện", "#district-alert");
    });
    $("#ward").on("blur", function () {
      validateField(this, "Phường/Xã", "#ward-alert");
    });

    $(".modal__overlay").click(closeAddressModal);
  }

  // Hiển thị modal
  $("#addressLayout").show();

  // Gắn sự kiện cho nút Close form
  $(".closeForm").click(closeAddressModal);
}

function getAddAddressForm() {
  return `<div class="auth-form-address__container">
                <span class="closeForm"><i class="fa-solid fa-x"></i></span>
                <div class="auth-form-address__header">
                    <h3 class="auth-form-address__heading">Thêm địa chỉ</h3>
                </div>
                <div class="auth-form-address__form">
                    <label for="houseNumber">Địa chỉ:</label>
                    <div class="auth-form-address__group">
                        <input
                            type="text" id="houseNumber"
                            class="auth-form-address__input--address"
                            placeholder="Nhập số nhà, đường"
                        />
                    </div>
                    <div id="houseNumber-alert"></div>
                </div>
                <div class="selected-form__group">
                    <div class="auth-form-address__group selected-city">
                        <label for="city">Chọn tỉnh/thành:</label>
                        <select id="city">
                            <option value="">Chọn Tỉnh/Thành</option>
                        </select>
                        <div id="city-alert"></div>
                    </div>
                    <div class="auth-form-address__group selected-district">
                        <label for="district">Chọn quận/huyện:</label>
                        <select id="district">
                            <option value="">Chọn Quận/Huyện</option>
                        </select>
                        <div id="district-alert"></div>
                    </div>
                    <div class="auth-form-address__group selected-ward">
                        <label for="ward">Chọn phường/xã:</label>
                        <select id="ward">
                            <option value="">Chọn Phường/Xã</option>
                        </select>
                        <div id="ward-alert"></div>
                    </div>
                </div>
                <div class="auth-form-address__controls">
                    <button class="btn btn--primary" id="save-Address">Thêm</button>
                </div>
            </div>`;
}
function getUpdateAddressForm(address) {
  return `<div class="auth-form-address__container">
                <span class="closeForm"><i class="fa-solid fa-x"></i></span>
                <div class="auth-form-address__header">
                    <h3 class="auth-form-address__heading">Cập nhật địa chỉ</h3>
                </div>
                <div class="auth-form-address__form">
                    <label for="houseNumber">Địa chỉ:</label>
                    <div class="auth-form-address__group">
                        <input
                            type="text" id="houseNumber"
                            class="auth-form-address__input--address"
                            placeholder="Nhập số nhà, đường"
                            value="${address.address}"
                        />
                    </div>
                    <div id="houseNumber-alert"></div>
                </div>
                <div class="selected-form__group">
                    <div class="auth-form-address__group selected-city">
                        <label for="city">Chọn tỉnh/thành:</label>
                        <select id="city">
                            <option value="">Chọn Tỉnh/Thành</option>
                        </select>
                        <div id="city-alert"></div>
                    </div>
                    <div class="auth-form-address__group selected-district">
                        <label for="district">Chọn quận/huyện:</label>
                        <select id="district">
                            <option value="">Chọn Quận/Huyện</option>
                        </select>
                        <div id="district-alert"></div>
                    </div>
                    <div class="auth-form-address__group selected-ward">
                        <label for="ward">Chọn phường/xã:</label>
                        <select id="ward">
                            <option value="">Chọn Phường/Xã</option>
                        </select>
                        <div id="ward-alert"></div>
                    </div>
                </div>
                <div class="auth-form-address__controls">
                    <button class="btn btn--primary" id="update-Address">Cập nhật</button>
                </div>
            </div>`;
}

function addAddress(address, city, district, ward) {
  if (validateAddress()) {
    $.ajax({
      url: "./controller/address.controller.php",
      type: "POST",
      data: {
        function: "addaddress",
        address: address,
        city: city,
        district: district,
        ward: ward,
      },
      dataType: "json",
      success: function (data) {
        // console.log("Dữ liệu nhận được từ server:", data);
        if (data.success) {
          alert(data.message);
          closeAddressModal();
          addressData.push(data.newaddress);
          // console.log(addressData);
          const newAddressHTML = renderAddressHTML([data.newaddress]);
          if (addressCount == 0) {
            $(".address-container").html(newAddressHTML);
          } else {
            $(".address-container").append(newAddressHTML);
          }
          addressCount = addressData.length;
          $("#num").text(addressCount);
        } else {
          alert(data.message);
        }
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        alert("Có lỗi xảy ra, vui lòng thử lại.");
      },
    });
  }
}

function updateAddress(addressId, address, city, district, ward) {
  if (validateAddress()) {
    $.ajax({
      url: "./controller/address.controller.php",
      type: "POST",
      data: {
        function: "updateaddress",
        addressId: addressId,
        address: address,
        city: city,
        district: district,
        ward: ward,
      },
      dataType: "json",
      success: function (data) {
        // console.log("Dữ liệu nhận được từ server:", data);
        if (data.success) {
          alert(data.message);
          closeAddressModal();

          addressData.forEach((addressItem) => {
            if (addressItem.id === addressId) {
              addressItem.address = address.trim();
              addressItem.city = city.trim();
              addressItem.district = district.trim();
              addressItem.ward = ward.trim();
            }
          });
          // console.log(addressData);
          const newAddressHTML = renderAddressHTML(addressData);
          $(".address-container").html(newAddressHTML);
        } else {
          alert(data.message);
        }
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        alert("Có lỗi xảy ra, vui lòng thử lại.");
      },
    });
  }
}

function validateAddress() {
  let isAddress = true;
  let isCity = true;
  let isDistrict = true;
  let isWard = true;

  let address = $("#houseNumber");
  let city = $("#city");
  let district = $("#district");
  let ward = $("#ward");

  const regexAddress = /^\d+[\/\d\w]*\s[\p{L}0-9\s]+$/u;

  // Kiểm tra địa chỉ
  if (address.val().trim() === "") {
    $("#houseNumber-alert").text(`Số nhà, đường không được để trống`);
    isAddress = false;
  } else if (!regexAddress.test(address.val().trim())) {
    $("#houseNumber-alert").text(
      `Nhập địa chỉ đúng định dạng (ví dụ: 273 An Dương Vương)`
    );
    isAddress = false;
  } else {
    $("#houseNumber-alert").text(""); // Xóa thông báo nếu hợp lệ
  }

  // Kiểm tra thành phố
  if (city.val().trim() === "") {
    $("#city-alert").text(`Tỉnh/Thành không được để trống`);
    isCity = false;
  } else {
    $("#city-alert").text(""); // Xóa thông báo nếu hợp lệ
  }

  // Kiểm tra quận
  if (district.val().trim() === "") {
    $("#district-alert").text(`Quận/Huyện không được để trống`);
    isDistrict = false;
  } else {
    $("#district-alert").text(""); // Xóa thông báo nếu hợp lệ
  }

  // Kiểm tra phường
  if (ward.val().trim() === "") {
    $("#ward-alert").text(`Phường/Xã không được để trống`);
    isWard = false;
  } else {
    $("#ward-alert").text(""); // Xóa thông báo nếu hợp lệ
  }

  return isAddress && isCity && isDistrict && isWard;
}

function closeAddressModal() {
  const modal = $("#addressLayout");
  if (modal.length) {
    modal.remove();
    modalAddressCreated = false;
  }
}

function renderAddressHTML(addresses) {
  let addressesHTML = "";
  addresses.forEach((address) => {
    addressesHTML += `<div class="address-item" id = ${address.id}>
                            <div class="address-info">
                                <div class="address-info_body">${address.address}, ${address.ward}, ${address.district}, ${address.city}</div>
                            </div>
                            <div class="address-action">
                                <button class = "btn btn--primary update-address">Cập nhật</button>
                                <button class = "btn btn--primary delete-address">Xóa</button>
                            </div>
                        </div>`;
  });
  return addressesHTML;
}

function renderListAddress() {
  $.ajax({
    url: "./controller/address.controller.php",
    type: "POST",
    data: {
      function: "renderaddresses",
    },
    dataType: "json",
    success: function (data) {
      // console.log(data);
      renderAddressContainer(data);
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function renderAddressContainer(data) {
  if (data.success) {
    addressData = data.addresses;
    // console.log(addressData);
    const addressesHTML = renderAddressHTML(data.addresses);
    $(".address-container").html(`${addressesHTML}`);
    addressCount = addressData.length;
  } else {
    $(".address-container").html(
      `<p class="no-message">Không có địa chỉ có sẵn</p>`
    );
  }
  $("#num").text(addressCount);
}

function removeAddressById(diachiId, div) {
  $.ajax({
    url: "./controller/address.controller.php",
    type: "POST",
    data: {
      function: "removeaddressbyid",
      diachi_id: diachiId,
    },
    dataType: "json",
    success: function (data) {
      // console.log("Dữ liệu nhận được từ server:", data);
      if (data.success) {
        div.remove();

        addressData = addressData.filter((address) => address.id !== diachiId);
        addressCount = addressData.length;
        // console.log(addressData);
        $("#num").text(addressCount);
        alert(data.message);

        if (addressCount == 0) {
          renderAddressContainer({ success: false });
        }
      } else {
        console.log(data.message);
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function renderAddressPage() {
  let addressPageHTML = `<div class="tab-pane" data-tab="address">
                    <h1>Địa chỉ của tôi</h1>
                    <div class="tab-action">
                        <div class="num-address">Địa chỉ hiện có: <span id = "num"></span></div>
                        <button class="btn btn--primary" id="add-address">+ Thêm địa chỉ</button>
                    </div>
                    <div class="address-container"></div>
                </div>`;
  return addressPageHTML;
}

// Trang đơn hàng -------------------------------------------------------------------------
function renderOrderPage() {
  let orderPageHTML = `
      <div class="tab-pane" data-tab="orders">
          <h1>Đơn hàng của bạn</h1>
          <div class="order-wrapper">
              <div class="order-tabs">
                  <div class="order-tab-item active" data-status="6">Chưa xử lý</div>
                  <div class="order-tab-item" data-status="7">Đã xử lý</div>
                  <div class="order-tab-item" data-status="8">Đang giao</div>
                  <div class="order-tab-item" data-status="9">Đã giao</div>
                  <div class="order-tab-item" data-status="10">Đã hủy</div>
              </div>
              <div class = "num-orders">
                <label for="quantity-order">Số lượng hiện thị:</label>
                <select id="quantity-order" name="quantity">
                  <option value="5" selected>5</option>
                  <option value="10">10</option>
                  <option value="15">15</option>
                  <option value="all">Tất cả</option>
                </select>
              </div>
              <div id="order-container"></div>
          </div>
      </div>`;

  $(document).on("click", ".order-tab-item", function (e) {
    e.preventDefault();
    $(".order-tab-item").removeClass("active");
    $(this).addClass("active");
    const status = parseInt($(this).data("status"));
    applyFilters(status, filterOrder.numorder);
  });

  $(document).on("change", "#quantity-order", function (e) {
    e.preventDefault();
    const numorder = parseInt($(this).val());
    applyFilters(filterOrder.status, numorder);
  });
  return orderPageHTML;
}

function renderOrder() {
  $.ajax({
    url: "./controller/order.controller.php",
    type: "POST",
    data: {
      function: "getordersbytrangthaiId",
      trangthaiId: filterOrder.status,
      numorder: filterOrder.numorder,
    },
    dataType: "json",
    success: function (data) {
      renderOrderContainer(data);
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function renderOrderHTML(orders) {
  let orderHTML = ``;

  orders.forEach((order) => {
    const orderDate = new Date(order.order_date);
    const day = String(orderDate.getDate()).padStart(2, "0");
    const month = String(orderDate.getMonth() + 1).padStart(2, "0");
    const year = orderDate.getFullYear();
    orderHTML += `
          <div class="order" id="${order.order_id}">
              <div class="order-header">
                  <div class="order-header-code"><strong>Mã đơn hàng: ${order.order_id}</strong></div>
                  <div class="order-header-content">
                      <div>Ngày tạo: <strong>${day}-${month}-${year}</strong></div>
                      <div>Trạng thái đơn hàng: <strong>${order.trangthai_name}</strong></div>
                  </div>
              </div>
              <div class="order-title">
                  <div class="order-title-content">
                      <div class="title-img">Hình ảnh</div>
                      <div class="title-info">Thông tin</div>
                      <div class="title-totalprice">Thành tiền</div>
                  </div>
              </div>
              <div class="order-item-wrapper">`;

    // Vòng lặp để hiển thị các sản phẩm trong đơn hàng
    order.products.forEach((product) => {
      const formattedTotalPrice = parseInt(
        product.price * product.quantity
      ).toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
      });
      orderHTML += `
                  <div class="order-item">
                      <div class="img-product-order">
                          <div class="product-image">
                              <img src="${product.image_url}" alt="${product.name}" />
                          </div>
                      </div>
                      <div class="info-product-order">
                          <h2 class="product-name">${product.name}</h2>
                          <div class="price-original">
                              <div class="order-price">
                                  <div class="order-item-price">
                                      <div>
                                          <span class="price">Đơn giá: ${product.price} ₫</span>
                                      </div>
                                  </div>
                                  <span class="qty-order">Số lượng: ${product.quantity}</span>
                              </div>
                          </div>
                      </div>
                      <div class="number-product-order">
                          <div class="order-total-price">
                              <span class="order-price">
                                  <span class="price">Thành tiền: ${formattedTotalPrice}</span>
                              </span>
                          </div>
                      </div>
                  </div>`;
    });

    const formattedTotalAmount = parseInt(order.total_amount).toLocaleString(
      "vi-VN",
      {
        style: "currency",
        currency: "VND",
      }
    );
    orderHTML += `
          </div>
          <div class="order-bottom">
              <div class="order-bottom-totalprice">
                  <p>Tổng tiền: <strong>${formattedTotalAmount}</strong></p>
              </div>
              <div class="order-bottom-actions">
              <button class="btnXemChiTiet">Xem chi tiết</button>
                  ${
                    order.trangthai_id === 6
                      ? `
                      <button class="btnHuyDon">Huỷ đơn</button>
                  `
                      : ""
                  }
              </div>
          </div>
      </div>`;
  });

  return orderHTML;
}

function renderOrderContainer(data) {
  if (data.success) {
    // console.log(data);
    const orderHTML = renderOrderHTML(data.orders);
    $("#order-container").html(orderHTML);
  } else {
    $("#order-container").html(
      `<p class="no-message">Không có đơn hàng nào</p>`
    );
  }
}

function showOrderDetail(orderId) {
  $.ajax({
    url: "./controller/order.controller.php",
    type: "POST",
    data: {
      function: "getorderdetailbyid",
      orderId: orderId,
    },
    dataType: "json",
    success: function (data) {
      // console.log(data);
      if (data.success) openOrderDetailModal(data.order);
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function requestCancelOrder(orderId) {
  $.ajax({
    url: "./controller/order.controller.php",
    type: "POST",
    data: {
      function: "requestcancelorder",
      orderId: orderId,
    },
    dataType: "json",
    success: function (data) {
      // console.log(data);
      if (data.success) {
        alert(data.message);
        // location.reload();
        renderTabContent("order");
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function openOrderDetailModal(orderDetail) {
  // Tạo modal nếu chưa tạo
  if (!modalOrderDetailCreated) {
    const formattedTotalAmount = parseInt(
      orderDetail.total_amount
    ).toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND",
    });

    // Định dạng ngày
    const orderDate = new Date(orderDetail.order_date);
    const day = String(orderDate.getDate()).padStart(2, "0");
    const month = String(orderDate.getMonth() + 1).padStart(2, "0");
    const year = orderDate.getFullYear();
    const hours = String(orderDate.getHours()).padStart(2, "0");
    const minutes = String(orderDate.getMinutes()).padStart(2, "0");
    const seconds = String(orderDate.getSeconds()).padStart(2, "0");

    // Tạo modal
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "orderDetailLayout";

    // Phần HTML cơ bản của modal
    modal.innerHTML = `
          <div class="modal__overlay"></div>
          <div class="modal__body" id="modalOrderDetail">
              <span class="closeForm"><i class="fa-solid fa-x"></i></span>
              <div class="auth-form-orderDetail__container">
                  <h2>Thông tin chi tiết</h2>

                  <!-- Thông tin giao hàng -->
                  <div class="info-wrapper">
                      <h3>Thông tin giao hàng</h3>
                      <span><strong>Mã đơn hàng: </strong>${
                        orderDetail.order_id
                      }</span>
                      <span><strong>Họ và tên: </strong>${
                        orderDetail.fullname
                      }</span>
                      <span><strong>Email: </strong>${orderDetail.email}</span>
                      <span><strong>Số điện thoại: </strong>${
                        orderDetail.phone || ""
                      }</span>
                      <span><strong>Địa chỉ: </strong>${orderDetail.address}, ${
      orderDetail.ward
    }, ${orderDetail.district}, ${orderDetail.city}</span>
                  </div>

                  <!-- Thông tin đơn hàng -->
                  <div class="info-wrapper">
                      <h3>Thông tin đơn hàng</h3>
                      <span><strong>Ngày tạo: </strong>Ngày ${day} tháng ${month} năm ${year} lúc ${hours}:${minutes}:${minutes}</span>
                      <span><strong>Phương thức thanh toán: </strong>${
                        orderDetail.payment
                      }</span>
                      <span><strong>Trạng thái đơn hàng: </strong>${
                        orderDetail.trangthai_name
                      }</span>
                      <span><strong>Tổng giá trị: </strong>${formattedTotalAmount}  <em>${
      orderDetail.khuyenmai_id
        ? "Đã áp dụng khuyến mãi"
        : "(Chưa áp dụng mã khuyến mãi)"
    }</em></span>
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
                          <tbody id="productList"></tbody>
                      </table>
                  </div>
              </div>
          </div>
      `;

    document.body.appendChild(modal);
    modalOrderDetailCreated = true; // Đánh dấu modal đã được tạo

    // Hiển thị danh sách sản phẩm
    const productList = modal.querySelector("#productList");
    let productRows = "";

    orderDetail.products.forEach((product) => {
      const formattedTotalPrice = parseInt(product.price).toLocaleString(
        "vi-VN",
        {
          style: "currency",
          currency: "VND",
        }
      );
      productRows += `
              <tr>
                  <td>
                      <div class="order_detail_product-picture">
                          <img src="${product.image_url}" alt="${product.name}">
                      </div>
                  </td>
                  <td>
                      <div class="order_detail_product-name">
                          <h1>${product.name}</h1>
                      </div>
                  </td>
                  <td>
                      <div class="order_detail_product-quantity">
                          <span>${product.quantity}</span>
                      </div>
                  </td>
                  <td>
                      <div class="order_detail_product-price">
                          <span class="price">${formattedTotalPrice}</span>
                      </div>
                  </td>
              </tr>`;
    });

    productList.innerHTML = productRows;

    // Sự kiện đóng modal
    const overlay = modal.querySelector(".modal__overlay");
    const closeButton = modal.querySelector(".closeForm");
    overlay.addEventListener("click", closeOrderDetailModal);
    closeButton.addEventListener("click", closeOrderDetailModal);
  }

  // Hiển thị modal
  $("#orderDetailLayout").show();
}

function closeOrderDetailModal() {
  const modal = $("#orderDetailLayout");
  if (modal.length) {
    modal.remove();
    modalOrderDetailCreated = false;
  }
}

function applyFilters(status) {
  filterOrder.status = status;
  filterOrder.numorder = $("#quantity-order").val();

  renderOrder();
}

// Trang đổi mật khẩu ---------------------------------------------------------------------
function renderChangPassPage() {
  let changPageHTML = `<div class="tab-pane" data-tab="password">
                    <h1>Đổi mật khẩu</h1>
                    <form>
                        <div class="auth-form__group">
                            <label for="current-password">Mật khẩu hiện tại:</label>
                            <input class="auth-form__input" type="password" id="current-password" placeholder="Nhập mật khẩu hiện tại">
                            <div class = "change-message" id ="errMessageCurrPass"></div>
                        </div>
                        <div class="auth-form__group">
                            <label for="new-password">Mật khẩu mới:</label>
                            <input class="auth-form__input" type="password" id="new-password" placeholder="Nhập mật khẩu mới">
                            <div class = "change-message" id ="errMessageNewPass"></div>
                        </div>
                        <div class="auth-form__group">
                            <label for="confirm-password">Xác nhận mật khẩu:</label>
                            <input class="auth-form__input" type="password" id="confirm-password" placeholder="Xác nhận mật khẩu mới">
                            <div class = "change-message" id ="errMessageConfirmPass"></div>
                        </div>
                        <div class="auth-form__controls">
                            <button class="btn btn--primary" type="submit" id ="change-pass">Đổi mật khẩu</button>
                        </div>
                    </form>
                </div>`;

  return changPageHTML;
}

function validateChangePassword() {
  let currentPassword = true;
  let newPassword = true;
  let confirmPassword = true;

  let currPass = $("#current-password");
  let newPass = $("#new-password");
  let confirmPass = $("#confirm-password");

  if (currPass.val().trim() == "") {
    errMessageCurrPass.innerText = "Vui lòng điền mật khẩu hiện tại";
    currentPassword = false;
    currPass.focus();
  } else {
    errMessageCurrPass.innerText = "";
  }

  if (newPass.val().trim() == "") {
    errMessageNewPass.innerText = "Vui lòng điền mật khẩu mới";
    newPassword = false;
  } else if (newPass.val().trim().length < 8) {
    errMessageNewPass.innerText = "Vui lòng điền mật khẩu tối thiểu 8 kí tự";
    newPass.focus();
    newPassword = false;
  } else {
    errMessageNewPass.innerText = "";
  }

  if (confirmPass.val().trim() == "") {
    errMessageCurrPass.innerText = "Vui lòng điền nhập lại mật khẩu mới";
    confirmPassword = false;
  } else if (
    confirmPass.val().trim() != newPass.val().trim() &&
    newPass.val().trim() != ""
  ) {
    errMessageConfirmPass.innerText =
      "Vui lòng điền nhập lại mật khẩu khớp với mật khẩu";
    confirmPass.focus();
    confirmPassword = false;
  } else {
    errMessageConfirmPass.innerText = "";
  }

  return currentPassword && newPassword && confirmPassword;
}

function changePassword(currPass, newPass) {
  if (validateChangePassword()) {
    $.ajax({
      url: "./controller/account.controller.php",
      type: "POST",
      data: {
        function: "checkcurrentpassword",
        currentpassword: currPass,
      },
      dataType: "json",
      success: function (data) {
        console.log("Dữ liệu nhận được từ server:", data);
        if (data.success) {
          updateNewPassword(newPass);
        } else {
          $("#errMessageCurrPass").text(data.message);
        }
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        alert("Có lỗi xảy ra, vui lòng thử lại.");
      },
    });
  }
}

function updateNewPassword(newPass) {
  $.ajax({
    url: "./controller/account.controller.php",
    type: "POST",
    data: {
      function: "updatenewpassword",
      newpassword: newPass,
    },
    dataType: "json",
    success: function (data) {
      console.log("Dữ liệu nhận được từ server:", data);
      if (data.success) {
        alert(data.message);
        logout();
      } else {
        console.log(data.message);
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}
