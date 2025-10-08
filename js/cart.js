var modalAddressCreated = false;
var cartCount = 0;
var addressCount = 0;
var modalOrderDetailCreated = false;
var cookies = document.cookie.split("; ");
var checkedProducts = [];

$(document).ready(function () {
  renderCart();
  localStorage.removeItem("promoId");
  localStorage.removeItem("promoProfit");
  localStorage.removeItem("promoType");
  renderListAddress();

  $(document)
    .off("click", ".cart_product-remove")
    .on("click", ".cart_product-remove", function (e) {
      e.preventDefault();
      const tr = $(this).closest("tr");
      const sanphamId = tr.attr("id");
      removeProductIncartBySanPhamId(sanphamId, tr);
    });

  $(document)
    .off("click", ".btn-des, .btn-ins")
    .on("click", ".btn-des, .btn-ins", function (e) {
      e.preventDefault();
      const tr = $(this).closest("tr");
      const sanphamId = tr.attr("id");
      const quantityInput = tr.find(".inputQuantityCart");
      let quantity = parseInt(quantityInput.val());
      const maxQuantity = parseInt(quantityInput.attr("max")); // Lấy số lượng tồn

      if ($(this).hasClass("btn-des")) {
        quantity = Math.max(1, quantity - 1);
      } else {
        quantity = Math.min(maxQuantity, quantity + 1);
      }
      quantityInput.val(quantity);
      updateTotalPriceProduct(tr, quantity);
      updateTotalPriceCart();
      updateProductQuantityInCart(sanphamId, quantity);
      saveCheckedProductsToCookie();
    });

  $(document)
    .off("change", ".inputQuantityCart")
    .on("change", ".inputQuantityCart", function () {
      const tr = $(this).closest("tr");
      let quantity = parseInt($(this).val().trim());
      const sanphamId = tr.attr("id");
      const maxQuantity = parseInt($(this).attr("max")); // Lấy số lượng tồn

      if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
      } else if (quantity > maxQuantity) {
        quantity = maxQuantity;
      }
      $(this).val(quantity);
      updateTotalPriceProduct(tr, quantity);
      updateTotalPriceCart();
      updateProductQuantityInCart(sanphamId, quantity);
      saveCheckedProductsToCookie();
    });

  $(document)
    .off("click", ".addAddress-btn")
    .on("click", ".addAddress-btn", function (e) {
      e.preventDefault();
      openAddressModal();
    });

  $(document)
    .off("change", "#city")
    .on("change", "#city", function (e) {
      e.preventDefault();
      $("#district").html('<option value="">Chọn Quận/Huyện</option>');
      $("#ward").html('<option value="">Chọn Phường/Xã</option>');

      const selectedCity = locations.find(
        (location) => location.city === $(this).val()
      );
      if (selectedCity && selectedCity.districts) {
        selectedCity.districts.forEach((district) => {
          $("#district").append(
            `<option value="${district.district}">${district.district}</option>`
          );
        });
      }
    });

  $(document)
    .off("change", "#district")
    .on("change", "#district", function (e) {
      e.preventDefault();
      $("#ward").html('<option value="">Chọn Phường/Xã</option>');

      const selectedCity = locations.find(
        (location) => location.city === $("#city").val()
      );
      const selectedDistrict = selectedCity
        ? selectedCity.districts.find(
            (district) => district.district === $(this).val()
          )
        : null;
      if (selectedDistrict && selectedDistrict.wards) {
        selectedDistrict.wards.forEach((ward) => {
          $("#ward").append(`<option value="${ward}">${ward}</option>`);
        });
      }
    });

  $(document)
    .off("click", ".delete-address-btn")
    .on("click", ".delete-address-btn", function (e) {
      const div = $(this).closest(".address-item");
      const addressId = div.attr("id");
      removeAddressById(addressId, div);
    });

  $(document)
    .off("change", ".cart_product-checkbox")
    .on("change", ".cart_product-checkbox", function () {
      saveCheckedProductsToCookie();
      updateTotalPriceCart();
    });

  $(document)
    .off("change", "#check-all")
    .on("change", "#check-all", function () {
      // Sửa lại selector đúng
      const isChecked = $(this).prop("checked");
      $("input.cart_product-checkbox").prop("checked", isChecked);
      saveCheckedProductsToCookie();
      updateTotalPriceCart();
    });

  $(document)
    .off("change", "input[name='address-buy-product']")
    .on("change", "input[name='address-buy-product']", function () {
      saveCheckedAddressToCookie();
    });

  $(document)
    .off("click", "#btnBuy")
    .on("click", "#btnBuy", function (e) {
      if (checkedProducts.length <= 0) {
        alert("Vui lòng chọn 1 sản phẩm.");
        return;
      }
      if (!isAddressSelected()) {
        alert("Vui lòng chọn địa chỉ giao hàng.");
        return;
      }
      e.preventDefault();
      var selectedPaymentMethod = $(
        "input[name='payment-method']:checked"
      ).val();
      openOrderConfirmModal(selectedPaymentMethod);
      // if (selectedPaymentMethod === "vnpay") {
      //   handleSubmitBuyVnPay(Number(localStorage.getItem("promoId")) || null);
      // } else if (selectedPaymentMethod === "momo") {
      //   handleSubmitBuyMomo(Number(localStorage.getItem("promoId")) || null);
      // } else {
      //   handleSubmitBuyOffline(Number(localStorage.getItem("promoId")) || null);
      // }
    });

  $(document)
    .off("click", "#apply-promo")
    .on("click", "#apply-promo", applyPromo);
});

function applyPromo() {
  const promoCodeInput = document.getElementById("promo-code").value.trim(); // Lấy mã khuyến mãi từ input

  if (!promoCodeInput) return;
  // Kiểm tra xem mã khuyến mãi đã được nhập chưa
  if (localStorage.getItem("promoId")) {
    alert("Bạn đã nhập mã khuyến mãi rồi. Không thể nhập lại.");
    return; // Dừng thực hiện hàm nếu đã nhập mã
  }

  $.ajax({
    url: "./controller/discount.controller.php",
    type: "POST",
    data: {
      function: "applydiscount",
      discountCode: promoCodeInput,
    },
    dataType: "json",
    success: function (data) {
      console.log("Dữ liệu nhận được từ server:", data);
      if (data.logged) {
        if (data.success) {
          alert(
            `Mã khuyến mãi hợp lệ! Bạn đã chọn: ${
              data.discount.name
            } với lợi ích: ${
              data.discount.type == 1
                ? `${parseFloat(data.discount.profit)}%`
                : `${data.discount.profit}`
            }`
          );

          localStorage.setItem("promoId", data.discount.id);
          localStorage.setItem("promoType", data.discount.type);
          localStorage.setItem("promoProfit", data.discount.profit);
          updateTotalPriceCart();
          // window.location.reload(); // Tải lại trang để cập nhật giá
        } else {
          alert("Mã khuyến mãi không hợp lệ.");
        }
      } else {
        alert("Vui lòng đăng nhập");
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function updateTotalPriceProduct(tr, quantity) {
  const priceText = tr.find(".price").text().replace(/\D/g, ""); // Bỏ ký tự không phải số
  const price = parseFloat(priceText);

  if (!isNaN(price)) {
    const totalPrice = price * quantity;
    const formattedTotalPrice = totalPrice.toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND",
    });

    tr.find(".total-price_cart").text(formattedTotalPrice);
  }
}

function updateTotalPriceCart() {
  var cart = $("#user_cart_table").children("tr");
  var total = 0;
  var typeDiscount = localStorage.getItem("promoType");
  var discountValue = parseFloat(localStorage.getItem("promoProfit")) || 0;

  cart.each(function () {
    let checkbox = $(this).find(".cart_product-checkbox"); // Lấy checkbox của sản phẩm
    if (checkbox.prop("checked")) {
      let temp = $(this).find(".total-price_cart").text().replace(/\D/g, "");
      let productPrice = parseFloat(temp) || 0; // Tránh NaN nếu giá trị không hợp lệ
      total += productPrice;
    }
  });

  // Lưu tổng giá trước khi giảm giá
  var originalTotal = total;

  // Áp dụng giảm giá dựa trên loại
  if (typeDiscount === "1") {
    // Giảm giá theo %
    total -= total * (discountValue / 100);
  } else if (typeDiscount === "2") {
    // Giảm giá theo số tiền
    total -= discountValue;
  }

  // alert(total);
  // Đảm bảo tổng giá không âm
  total = Math.max(total, 0);

  // Định dạng giá tiền với toLocaleString và thêm đơn vị VNĐ
  var formattedTotal = total.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });

  var formattedOriginalTotal = originalTotal.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });

  // Hiển thị giá trị tổng, giảm giá và tổng cuối cùng
  $("#summary-price_cart").text(formattedOriginalTotal);
  $("#discount-price_cart").text(
    (originalTotal - total).toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND",
    })
  );
  $("#total-price_cart").text(formattedTotal);
}

function createShowMoreButton(products, cart) {
  const optionCartButton = document.createElement("button");
  optionCartButton.id = "option_show-cart";
  updateButton(optionCartButton, "Xem thêm", "fa-angle-down");

  showProducts(products, 3);

  cart.appendChild(optionCartButton);

  optionCartButton.addEventListener("click", function () {
    const isShowingAll = this.dataset.showingAll === "true";
    if (isShowingAll) {
      showProducts(products, 3);
      updateButton(this, "Xem thêm", "fa-angle-down");
      this.dataset.showingAll = "false";
    } else {
      showAllProducts(products);
      updateButton(this, "Rút gọn", "fa-angle-up");
      this.dataset.showingAll = "true";
    }
  });
}

function updateButton(button, text, iconClass) {
  button.innerHTML = `<span>${text}</span> <i class="fa-solid ${iconClass}"></i>`;
}

function showProducts(products, limit) {
  products.forEach((product, index) => {
    product.style.display = index < limit ? "table-row" : "none";
  });
}

function showAllProducts(products) {
  products.forEach((product) => {
    product.style.display = "table-row";
  });
}

function updateCartCount(cartCount) {
  const $cartCountElement = $("#cart_product_count");
  if ($cartCountElement.length) {
    $cartCountElement.text(cartCount);
  }
}

function renderCart() {
  $.ajax({
    url: "./controller/cart.controller.php",
    type: "POST",
    data: {
      function: "getcartbynguoidungid",
    },
    dataType: "json",
    success: function (data) {
      // console.log("Dữ liệu nhận được từ server:", data);
      renderProductInCartContainer(data);
      product = data.cart;
      //loadCheckedProductsFromCookie();
      updateTotalPriceCart();
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function renderProductInCartHTML(cart) {
  let productInCartHTML = "";
  const cookies = document.cookie.split("; "); // Tách các cookie thành mảng

  cookies.forEach((cookie) => {
    let parts = cookie.split("=");
    if (parts[0].trim() === "checkedProducts") {
      try {
        checkedProducts = JSON.parse(parts[1]); // Giải mã cookie
      } catch (e) {
        console.error("Lỗi khi đọc cookie:", e);
        checkedProducts = [];
      }
    }
  });
  // console.log(checkedProducts);
  checkedProducts = checkedProducts.filter((item) =>
    cart.some((product) => product.id == item.sanpham_id)
  );

  cart.forEach((product) => {
    let isChecked = "";

    // Kiểm tra xem sản phẩm có trong danh sách checkedProducts không
    let foundIndex = checkedProducts.findIndex(
      (item) => item.sanpham_id == product.id
    );
    if (foundIndex !== -1) {
      isChecked = "checked";

      // Cập nhật quantity và selling_price của sản phẩm trong danh sách
      checkedProducts[foundIndex].quantity = product.quantity;
      checkedProducts[foundIndex].selling_price = product.selling_price;
      document.cookie = `checkedProducts=${JSON.stringify(
        checkedProducts
      )}; path=/; max-age=${60 * 60 * 24 * 7}`;
    }

    const formatSellingPrice = parseInt(product.selling_price).toLocaleString(
      "vi-VN",
      {
        style: "currency",
        currency: "VND",
      }
    );

    const formatTotalSellingPrice = parseInt(
      product.selling_price * product.quantity
    ).toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND",
    });

    productInCartHTML += `
          <tr class="cart_product" id="${product.id}">
              <td>
                  <input type="checkbox" class="cart_product-checkbox" ${isChecked}>
              </td>
              <td>
                  <div class="cart_product-picture">
                      <img src="${product.image_url}" alt="${product.name}">
                  </div>
              </td>
              <td>
                  <div class="cart_product-name">
                      <h1>${product.name}</h1>
                  </div>
              </td>
              <td>
                  <div class="cart_product-price">
                      <span class="price">${formatSellingPrice}</span>
                  </div>
              </td>
              <td>
                  <div class="cart_product-quantity">
                      <button class="quantity-btn btn-des">-</button>
                      <input type="number" value="${product.quantity}" class="inputQuantityCart" min="1" max="${product.stock_quantity}">
                      <button class="quantity-btn btn-ins">+</button>
                  </div>
              </td>
              <td>
                  <div class="cart_product-total">
                      <span class="total-price_cart">${formatTotalSellingPrice}</span>
                  </div>
              </td>
              <td>
                  <div class="cart_product-action">
                      <img src="./assets/img/bin.png" alt="Delete" class="cart_product-remove">
                  </div>
              </td>
          </tr>
      `;
  });
  // console.log(checkedProducts.length);
  return productInCartHTML;
}

function renderAddressHTML(addresses, startIndex = 0) {
  let addressesHTML = "";

  // Lấy địa chỉ đã chọn từ cookie
  let checkedAddress = null;
  let cookies = document.cookie.split("; ");
  cookies.forEach((cookie) => {
    let parts = cookie.split("=");
    if (parts[0].trim() === "checkedAddress") {
      try {
        checkedAddress = JSON.parse(decodeURIComponent(parts[1])); // Giải mã cookie
      } catch (e) {
        console.error("Lỗi khi đọc cookie:", e);
        checkedAddress = null;
      }
    }
  });

  addresses.forEach((address, index) => {
    const currentIndex = startIndex + index; // Tính toán chỉ số hiện tại
    let isChecked;
    // checkedAddress && checkedAddress.id == address.id ? "checked" : "";
    if (checkedAddress && checkedAddress.id == address.id) {
      isChecked = "checked";
      checkedAddress.value = `${address.address}, ${address.ward}, ${address.district}, ${address.city}`;
      document.cookie = `checkedAddress=${JSON.stringify(
        checkedAddress
      )}; path=/; max-age=${60 * 60 * 24 * 7}`;
    } else {
      isChecked = "";
    }

    addressesHTML += `<div class="address-item" id="${address.id}">
                          <div>
                              <input type="radio" id="address-${currentIndex}" name="address-buy-product" value="${address.address}, ${address.ward}, ${address.district}, ${address.city}" ${isChecked}>
                              <label for="address-${currentIndex}">${address.address}, ${address.ward}, ${address.district}, ${address.city}</label>
                          </div>
                        </div>`;
  });
  return addressesHTML;
}

function renderProductInCartContainer(data) {
  if (data.success) {
    const producInCarttHTML = renderProductInCartHTML(data.cart);
    cartCount = data.cart.length;
    $("#user_cart_container").html(`
          <h1>Giỏ hàng của tôi</h1>
          <h2>Số lượng sản phẩm: <span id="cart_product_count">${cartCount}</span></h2>
          <div class="table-responsive">
              <table class="cart__table">
                  <thead>
                      <tr>
                          <!-- <th>Lựa chọn</th> -->
                          <th><input type ="checkbox" id ="check-all"></th>
                          <th>Hình ảnh</th>
                          <th>Tên sản phẩm</th>
                          <th>Giá</th>
                          <th>Số lượng</th>
                          <th>Thành tiền</th> <!-- Thêm cột Thành tiền -->
                          <th>Hành động</th>
                      </tr>
                  </thead>
                  <tbody id="user_cart_table">
                      ${producInCarttHTML}
                  </tbody>
              </table>
          </div>
      `);
  } else {
    $("#user_cart_container").html(
      `<h1 class="message-fail">Không tìm thấy sản phẩm nào trong giỏ hàng</h1>`
    );
  }
}

function removeProductIncartBySanPhamId(sanphamId, tr) {
  $.ajax({
    url: "./controller/cart.controller.php",
    type: "POST",
    data: {
      function: "removeproductincart",
      sanpham_id: sanphamId,
    },
    dataType: "json",
    success: function (data) {
      // console.log("Dữ liệu nhận được từ server:", data);
      if (data.success) {
        tr.remove();
        cartCount--;
        // alert(cartCount);
        updateCartCount(cartCount);
        updateTotalPriceCart();
        saveCheckedProductsToCookie();

        if (cartCount == 0) {
          renderProductInCartContainer({ success: false });
        }
        // if (cartCount <= 3) {
        //   const optionCartButton = document.getElementById("option_show-cart");
        //   if (optionCartButton) optionCartButton.remove();
        //   showAllProducts(updatedProducts);
        // }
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

function updateProductQuantityInCart(sanphamId, newQuantity) {
  $.ajax({
    url: "./controller/cart.controller.php",
    type: "POST",
    data: {
      function: "updateproductincart",
      sanpham_id: sanphamId,
      quantity: newQuantity,
    },
    dataType: "json",
    success: function (data) {
      if (data.success) {
        // console.log("Cập nhật thành công!");
      } else {
        console.log(data.message);
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi cập nhật số lượng:", error);
      alert("Có lỗi xảy ra khi cập nhật số lượng, vui lòng thử lại.");
    },
  });
}

function openAddressModal() {
  if (!modalAddressCreated) {
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "addressLayout";
    modal.innerHTML = `
        <div class="modal__overlay"></div>
        <div class="modal__body" id="modalAddress">
            <div class="auth-form-address__container">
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
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modalAddressCreated = true; // Đánh dấu rằng modal đã được tạo

    let address = $("#houseNumber");
    let city = $("#city");
    let district = $("#district");
    let ward = $("#ward");

    address.on("blur", function () {
      validateField(this, "Số nhà, đường", "#houseNumber-alert");
    });

    city.on("blur", function () {
      validateField(this, "Tỉnh/Thành", "#city-alert");
    });

    district.on("blur", function () {
      validateField(this, "Quận/Huyện", "#district-alert");
    });

    ward.on("blur", function () {
      validateField(this, "Phường/Xã", "#ward-alert");
    });

    locations.forEach((location) => {
      const option = document.createElement("option");
      option.value = location.city;
      option.textContent = location.city;
      city.append(option);
    });

    $(".modal__overlay").click(closeAddressModal);

    $(document)
      .off("click", "#save-Address")
      .on("click", "#save-Address", function (e) {
        e.preventDefault();
        addAddress(address, city, district, ward);
      });
  }

  // Hiển thị modal
  $("#addressLayout").show();

  // Gắn sự kiện cho nút Close form
  $(".closeForm").click(closeAddressModal);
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

function validateField(field, fieldName, alertElement) {
  if (!$(field).val() || $(field).val().trim() === "") {
    $(alertElement).text(`${fieldName} không được để trống!`);
  } else {
    $(alertElement).text("");
  }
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
      renderAddressResult(data);
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function renderAddressResult(data) {
  if (data.success) {
    const addressesHTML = renderAddressHTML(data.addresses);
    $("#address-result").html(`${addressesHTML}`);
    addressCount = data.addresses.length;
  } else {
    $("#address-result").html(
      `<p class="no-address-message">Không có địa chỉ có sẵn</p>`
    );
  }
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
        addressCount--;
        alert(data.message);

        if (addressCount == 0) {
          renderAddressResult({ success: false });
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

// Chức năng thêm địa chỉ
function addAddress(address, city, district, ward) {
  if (validateAddress()) {
    $.ajax({
      url: "./controller/address.controller.php",
      type: "POST",
      data: {
        function: "addaddress",
        address: address.val(),
        city: city.val(),
        district: district.val(),
        ward: ward.val(),
      },
      dataType: "json",
      success: function (data) {
        console.log("Dữ liệu nhận được từ server:", data);
        if (data.success) {
          alert(data.message);
          closeAddressModal();
          const newAddressHTML = renderAddressHTML(
            [data.newaddress],
            addressCount
          );
          if (addressCount == 0) {
            $("#address-result").html(newAddressHTML);
          } else {
            $("#address-result").append(newAddressHTML);
          }
          addressCount++;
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

function saveCheckedProductsToCookie() {
  checkedProducts = []; // Đảm bảo danh sách bắt đầu rỗng

  $(".cart_product-checkbox").each(function () {
    let row = $(this).closest("tr");
    let productId = row.attr("id");

    if ($(this).is(":checked")) {
      let product = {
        sanpham_id: productId,
        quantity: row.find(".inputQuantityCart").val(),
        selling_price: row.find(".price").text().replace(/\D/g, ""),
      };

      // Thêm sản phẩm vào danh sách
      if (!checkedProducts.some((item) => item.sanpham_id == productId)) {
        checkedProducts.push(product);
      }
    }
  });

  // Lưu lại cookie (7 ngày)
  document.cookie = `checkedProducts=${JSON.stringify(
    checkedProducts
  )}; path=/; max-age=${60 * 60 * 24 * 7}`;
}

function saveCheckedAddressToCookie() {
  let checkedAddress = null;
  // Lấy radio button được chọn
  let selectedRadio = $("input[name='address-buy-product']:checked");
  if (selectedRadio.length) {
    let addressItem = selectedRadio.closest(".address-item");
    checkedAddress = {
      id: addressItem.attr("id"), // ID địa chỉ
      value: selectedRadio.val(), // Giá trị địa chỉ theo format "address, ward, district, city"
    };
  }

  // Xóa cookie cũ nếu có
  document.cookie = `checkedAddress=; path=/; max-age=0`;

  // Lưu vào cookie (7 ngày)
  document.cookie = `checkedAddress=${JSON.stringify(
    checkedAddress
  )}; path=/; max-age=${60 * 60 * 24 * 7}`;
}

function isAddressSelected() {
  const cookieName = "checkedAddress=";
  const decodedCookie = decodeURIComponent(document.cookie);
  const cookiesArray = decodedCookie.split(";");

  for (let i = 0; i < cookiesArray.length; i++) {
    const cookie = cookiesArray[i].trim();
    if (cookie.indexOf(cookieName) === 0) {
      return true; // Địa chỉ đã được chọn
    }
  }
  return false; // Không có địa chỉ nào được chọn
}

function handleSubmitBuyVnPay(discountCode = null) {
  const totalPriceText = $("#total-price_cart").text();
  const totalPriceElement = parseFloat(totalPriceText.replace(/[^0-9]/g, ""));

  if (checkedProducts.length <= 0) {
    alert("Vui lòng chọn 1 sản phẩm.");
    return;
  }

  if (!isAddressSelected()) {
    alert("Vui lòng chọn địa chỉ giao hàng.");
    return;
  }
  // alert(discountCode);
  const requestData = {
    function: "confirmvnpay",
    total: totalPriceElement,
  };

  // Chỉ thêm discountCode nếu có giá trị hợp lệ
  if (discountCode) {
    requestData.discountCode = discountCode;
  }

  $.ajax({
    url: "./controller/order.controller.php",
    type: "POST",
    data: requestData,
    dataType: "json",
    success: function (data) {
      if (data.code === "00") {
        // Xóa các mục khỏi localStorage
        localStorage.removeItem("promoId");
        localStorage.removeItem("promoProfit");
        localStorage.removeItem("promoType");
        window.location.href = data.data;
      } else {
        alert("Có lỗi xảy ra: " + data.message);
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      console.error("Phản hồi không hợp lệ:", xhr.responseText);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function handleSubmitBuyMomo(discountCode = null) {
  const totalPriceText = $("#total-price_cart").text();
  const totalPriceElement = parseFloat(totalPriceText.replace(/[^0-9]/g, ""));

  if (checkedProducts.length <= 0) {
    alert("Vui lòng chọn 1 sản phẩm.");
    return;
  }

  if (!isAddressSelected()) {
    alert("Vui lòng chọn địa chỉ giao hàng.");
    return;
  }

  const requestData = {
    function: "processMoMoPayment",
    total: totalPriceElement,
  };

  // Chỉ thêm discountCode nếu có giá trị hợp lệ
  if (discountCode) {
    requestData.discountCode = discountCode;
  }

  $.ajax({
    url: "./controller/order.controller.php",
    type: "POST",
    data: requestData,
    dataType: "json",
    success: function (data) {
      console.log("Phản hồi từ server:", data);
      if (data.success) {
        // Xóa các mục khỏi localStorage
        localStorage.removeItem("promoId");
        localStorage.removeItem("promoProfit");
        localStorage.removeItem("promoType");
        window.location.href = data.data; // Chuyển hướng đến trang thành công
      } else {
        alert("Có lỗi xảy ra: " + data.message);
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      console.error("Phản hồi không hợp lệ:", xhr.responseText);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function handleSubmitBuyOffline(discountCode = null) {
  const totalPriceText = $("#total-price_cart").text();
  const totalPriceElement = parseFloat(totalPriceText.replace(/[^0-9]/g, ""));
  if (checkedProducts.length <= 0) {
    alert("Vui lòng chọn 1 sản phẩm.");
    return;
  }

  if (!isAddressSelected()) {
    alert("Vui lòng chọn địa chỉ giao hàng.");
    return;
  }

  // Tạo đối tượng dữ liệu để gửi đến server
  const requestData = {
    function: "buyoffline",
    total: totalPriceElement,
  };

  // Chỉ thêm discountCode nếu có giá trị hợp lệ
  if (discountCode) {
    requestData.discountCode = discountCode;
  }

  // Gửi yêu cầu AJAX đến server
  $.ajax({
    url: "./controller/order.controller.php",
    type: "POST",
    data: requestData,
    dataType: "json",
    success: function (data) {
      console.log("Phản hồi từ server:", data);
      if (data.code === "00") {
        // Điều hướng đến trang cảm ơn hoặc thành công
        // Xóa các mục khỏi localStorage
        localStorage.removeItem("promoId");
        localStorage.removeItem("promoProfit");
        localStorage.removeItem("promoType");
        window.location.href = data.data;
      } else {
        alert("Có lỗi xảy ra: " + data.message);
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      console.error("Phản hồi không hợp lệ:", xhr.responseText);
      // alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

async function openOrderConfirmModal(paymentMethod) {
  const promoProfit = localStorage.getItem("promoProfit");
  const promoId = localStorage.getItem("promoId");
  const promoType = localStorage.getItem("promoType");
  const cart = JSON.parse(getCookie("checkedProducts") || "[]");
  const checkedAddress = JSON.parse(getCookie("checkedAddress") || "{}");

  // Tạo modal nếu chưa tạo
  if (!modalOrderDetailCreated) {
    // Tạo modal
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "orderConfirmLayout";

    // Phần HTML cơ bản của modal
    modal.innerHTML = `
      <div class="modal__overlay"></div>
      <div class="modal__body" id="modalOrderDetail">
          <span class="closeForm"><i class="fa-solid fa-x"></i></span>
          <div class="auth-form-orderDetail__container">
              <h2>Thông tin chi tiết</h2>

              <!-- Thông tin đơn hàng -->
              <div class="info-wrapper">
                  <h3>Thông tin đơn hàng</h3>
                  <span><strong>Phương thức thanh toán: </strong>${
                    paymentMethod === "vnpay"
                      ? "VNPay"
                      : paymentMethod === "momo"
                      ? "Momo"
                      : "Thanh toán khi nhận hàng"
                  }</span>
                  <span><strong>Địa chỉ nhận hàng: </strong><em>${
                    checkedAddress.value || "Chưa có địa chỉ"
                  }</em></span>
                  <span><strong>Khuyến mãi: </strong><em>${
                    promoId ? "Đã áp dụng" : "Không có"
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
                              <th>Thành tiền</th>
                          </tr>
                      </thead>
                      <tbody id="productList"></tbody>
                      <tfoot id="orderSummary"></tfoot>
                  </table>
              </div>
              
              <!-- Nút xác nhận -->
              <div class="confirm-button-wrapper">
                  <button id="confirmOrderButton" class="btn btn-primary">Xác nhận đơn hàng</button>
              </div>
          </div>
      </div>
    `;

    document.body.appendChild(modal);
    modalOrderDetailCreated = true;

    const productList = modal.querySelector("#productList");
    const orderSummary = modal.querySelector("#orderSummary");
    let productRows = "";
    let subtotal = 0;

    try {
      // Lấy thông tin sản phẩm từ server
      const products = await getCart();

      // Kiểm tra nếu products không tồn tại hoặc không phải array
      if (!Array.isArray(products)) {
        throw new Error("Dữ liệu sản phẩm không hợp lệ");
      }

      // Render từng sản phẩm và tính tổng tiền
      cart.forEach((cartItem) => {
        const matchedProduct = products.find(
          (p) => p.id.toString() === cartItem.sanpham_id.toString()
        );

        if (matchedProduct) {
          const price = parseFloat(
            cartItem.selling_price || matchedProduct.selling_price
          );
          const quantity = parseInt(cartItem.quantity);
          const total = price * quantity;
          subtotal += total;

          const formattedPrice = price.toLocaleString("vi-VN", {
            style: "currency",
            currency: "VND",
          });

          const formattedTotal = total.toLocaleString("vi-VN", {
            style: "currency",
            currency: "VND",
          });

          productRows += `
            <tr>
              <td>
                <div class="order_detail_product-picture">
                  <img src="${matchedProduct.image_url}" alt="${matchedProduct.name}">
                </div>
              </td>
              <td>
                <div class="order_detail_product-name">
                  <h1>${matchedProduct.name}</h1>
                </div>
              </td>
              <td>
                <div class="order_detail_product-quantity">
                  <span>${quantity}</span>
                </div>
              </td>
              <td>
                <div class="order_detail_product-price">
                  <span class="price">${formattedPrice}</span>
                </div>
              </td>
              <td>
                <div class="order_detail_product-total">
                  <span class="price">${formattedTotal}</span>
                </div>
              </td>
            </tr>`;
        }
      });

      productList.innerHTML = productRows;

      // Tính toán tổng giá trị đơn hàng
      const discount = promoProfit
        ? promoType == 1
          ? parseFloat((promoProfit / 100) * subtotal)
          : parseFloat(promoProfit)
        : 0;
      const totalAmount = subtotal - discount;

      const formattedSubtotal = subtotal.toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
      });

      const formattedDiscount = discount.toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
      });

      const formattedTotalAmount = totalAmount.toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
      });

      // Hiển thị tổng kết đơn hàng
      orderSummary.innerHTML = `
        <tr class="order-summary-row">
          <td colspan="4" class="order-summary-label">Tổng tiền:</td>
          <td class="order-summary-value">${formattedSubtotal}</td>
        </tr>
        ${
          promoProfit
            ? `
        <tr class="order-summary-row order-summary-discount">
          <td colspan="4" class="order-summary-label">Khuyến mãi:</td>
          <td class="order-summary-value">-${formattedDiscount}</td>
        </tr>
        `
            : ""
        }
        <tr class="order-summary-row order-summary-total">
          <td colspan="4" class="order-summary-label">Tổng thanh toán:</td>
          <td class="order-summary-value">${formattedTotalAmount}</td>
        </tr>
      `;
    } catch (error) {
      console.error("Lỗi khi tải giỏ hàng:", error);
      productList.innerHTML = `<tr><td colspan="5">Không thể tải thông tin sản phẩm</td></tr>`;
    }

    // Sự kiện đóng modal
    const overlay = modal.querySelector(".modal__overlay");
    const closeButton = modal.querySelector(".closeForm");
    overlay.addEventListener("click", closeOrderConfirmModal);
    closeButton.addEventListener("click", closeOrderConfirmModal);

    // Thêm sự kiện cho nút xác nhận
    const confirmButton = modal.querySelector("#confirmOrderButton");
    confirmButton.addEventListener("click", function () {
      if (paymentMethod === "vnpay") {
        handleSubmitBuyVnPay(Number(promoId) || null);
      } else if (paymentMethod === "momo") {
        handleSubmitBuyMomo(Number(promoId) || null);
      } else {
        handleSubmitBuyOffline(Number(promoId) || null);
      }
    });
  }

  // Hiển thị modal
  document.getElementById("orderConfirmLayout").style.display = "block";
}
// Hàm lấy cookie
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
}

function getCart() {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: "./controller/cart.controller.php",
      type: "POST",
      data: {
        function: "getcartbynguoidungid",
      },
      dataType: "json",
      success: function (data) {
        resolve(data.cart);
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        alert("Có lỗi xảy ra, vui lòng thử lại.");
        reject(error);
      },
    });
  });
}

function closeOrderConfirmModal() {
  const modal = $("#orderConfirmLayout");
  if (modal.length) {
    modal.remove();
    modalOrderDetailCreated = false;
  }
}
