var itemsPerPage = 8;

var modalProductDetailCreated = false;

$(document).ready(function () {
  renderListCategory();
  renderProductsPerPage(1, itemsPerPage);

  // Sự kiện phân trang
  $(document)
    .off("click", ".pagination-btn")
    .on("click", ".pagination-btn", function () {
      $("html, body").animate(
        { scrollTop: $(".sidebar-container").offset().top },
        500
      );
      renderProductsPerPage(parseInt($(this).attr("data")), itemsPerPage);
    });

  // Reset bộ lọc
  $(document)
    .off("click", "#reset_all")
    .on("click", "#reset_all", function () {
      resetFilterState();
      renderProductsPerPage(1, itemsPerPage);
    });

  $(document)
    .off("click", ".brandBtn")
    .on("click", ".brandBtn", function (e) {
      e.preventDefault();
      e.stopPropagation();
      // Kiểm tra URL hiện tại
      var currentPage = window.location.href;

      // Nếu không phải trang sản phẩm, load lại trang sản phẩm
      if (!currentPage.includes("page=product")) {
        loadPage("product"); // Gọi hàm loadPage chỉ khi chưa ở trang sản phẩm
      }

      filterState.categoryId = parseInt($(this).data("id"));
      applyFilters(1);
      scroll();
    });

  $(document)
    .off("click", ".topicBtn")
    .on("click", ".topicBtn", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var currentPage = window.location.href;

      // Nếu không phải trang sản phẩm, load lại trang sản phẩm
      if (!currentPage.includes("page=product")) {
        loadPage("product"); // Gọi hàm loadPage chỉ khi chưa ở trang sản phẩm
      }
      filterState.themeId = parseInt($(this).data("id"));
      // console.log(filterState.themeId);
      applyFilters(2);
      scroll();
    });

  $(document)
    .off("keydown", "#searchBasic")
    .on("keydown", "#searchBasic", function (e) {
      var currentPage = window.location.href;
      if (e.key === "Enter") {
        console.log(!currentPage.includes("page=product"));
        // Nếu không phải trang sản phẩm, load lại trang sản phẩm
        if (!currentPage.includes("page=product")) {
          loadPage("product"); // Gọi hàm loadPage chỉ khi chưa ở trang sản phẩm
        }
        applyFilters(3);
        scroll();
      }
    });

  // Lọc và tìm kiếm
  $(document)
    .off("keydown", "#searchInput, #search-price-min, #search-price-max")
    .on(
      "keydown",
      "#searchInput, #search-price-min, #search-price-max",
      function (event) {
        if (event.key === "Enter") {
          applyFilters(0);
          scroll();
        }
      }
    );

  //nút kính lúp
  $(document).on("click", "#searchBtn", function () {
    var currentPage = window.location.href;
    // Nếu không phải trang sản phẩm, load lại trang sản phẩm
    if (!currentPage.includes("page=product")) {
      loadPage("product"); // Gọi hàm loadPage chỉ khi chưa ở trang sản phẩm
    }
    applyFilters(3);
    scroll();
  });

  // Tìm kiếm sản phẩm
  $(document).on("input", "#searchBasic", function () {
    const query = $(this).val().trim().toLowerCase();
    const $suggestions = $("#searchSuggestions")[0];

    if (query === "") {
      $suggestions.style.display = "none";
      $suggestions.innerHTML = "";
      return;
    }

    function formatSellingPrice(price) {
      return parseInt(price).toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
      });
    }

    // Gọi Ajax lấy sản phẩm theo keyword
    $.ajax({
      url: "./controller/product.controller.php",
      type: "POST",
      data: {
        function: "renderproducts",
        currentPage: 1,
        productsPerPage: 5,
        listThemeIds: [],
        minprice: 0,
        maxprice: null,
        keyword: query,
        categoryId: null,
      },
      dataType: "json",
      success: function (data) {
        if (data.success) {
          const productList = data.products;

          if (!productList || productList.length === 0) {
            $suggestions.innerHTML = `<div style="padding: 10px; color: red; border-radius: 4px;">Không tìm thấy sản phẩm</div>`;
          } else {
            const itemsHtml = productList
              .map(
                (product) => ` 
                    <div class="suggestion-item" data-product='${JSON.stringify(
                      product
                    )}'>
                      <img src="${product.image_url}" alt="${product.name}">
                      <div class="product-details">
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">${formatSellingPrice(
                          product.selling_price
                        )}</div>
                      </div>
                    </div>
                  `
              )
              .join("");

            $suggestions.innerHTML = itemsHtml;

            $(".suggestion-item").on("click", function () {
              (function () {
                var currentPage = window.location.href;
                // Nếu không phải trang sản phẩm, load lại trang sản phẩm
                if (!currentPage.includes("page=product")) {
                  loadPage("product"); // Gọi hàm loadPage chỉ khi chưa ở trang sản phẩm
                }
                applyFilters(3);
                scroll();
              })();
              const product = JSON.parse($(this).attr("data-product"));
              $("#searchSuggestions")[0].style.display = "none";
              showProductDetail(product.id);
            });
          }

          $suggestions.style.display = "block";
        } else {
          $suggestions.innerHTML = `<div style="padding: 10px; color: red; border-radius: 4px;">Không tìm thấy sản phẩm</div>`;
          $suggestions.style.display = "block";
        }
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        $suggestions.innerHTML = `<div>Lỗi khi tải dữ liệu</div>`;
        $suggestions.style.display = "block";
      },
    });
  });

  // Ẩn modal khi click ra ngoài
  $(document).on("click", function (e) {
    if (!$(e.target).closest("#searchBasic, #searchSuggestions").length) {
      $("#searchSuggestions")[0].style.display = "none";
    }
  });

  // Hiển thị lại gợi ý khi click vào ô input
  $(document).on("focus", "#searchBasic", function () {
    const query = $(this).val().trim().toLowerCase();
    const $suggestions = $("#searchSuggestions")[0];

    if (query === "") {
      $suggestions.style.display = "none";
      $suggestions.innerHTML = "";
      return;
    }

    function formatSellingPrice(price) {
      return parseInt(price).toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
      });
    }

    // Gọi lại Ajax truy vấn nếu có giá trị trong ô input
    $.ajax({
      url: "./controller/product.controller.php",
      type: "POST",
      data: {
        function: "renderproducts",
        currentPage: 1,
        productsPerPage: 5,
        listThemeIds: [],
        minprice: 0,
        maxprice: null,
        keyword: query,
        categoryId: null,
      },
      dataType: "json",
      success: function (data) {
        if (data.success) {
          const productList = data.products;

          if (!productList || productList.length === 0) {
            $suggestions.innerHTML = `<div style="padding: 10px; color: red; border-radius: 4px;">Không tìm thấy sản phẩm</div>`;
          } else {
            const itemsHtml = productList
              .map(
                (product) => ` 
                    <div class="suggestion-item" data-product='${JSON.stringify(
                      product
                    )}'>
                      <img src="${product.image_url}" alt="${product.name}">
                      <div class="product-details">
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">${formatSellingPrice(
                          product.selling_price
                        )}</div>
                      </div>
                    </div>
                  `
              )
              .join("");

            $suggestions.innerHTML = itemsHtml;

            $(".suggestion-item").on("click", function () {
              (function () {
                var currentPage = window.location.href;
                // Nếu không phải trang sản phẩm, load lại trang sản phẩm
                if (!currentPage.includes("page=product")) {
                  loadPage("product"); // Gọi hàm loadPage chỉ khi chưa ở trang sản phẩm
                }
                applyFilters(3);
                scroll();
              })();
              const product = JSON.parse($(this).attr("data-product"));
              $("#searchSuggestions")[0].style.display = "none";
              showProductDetail(product.id);
            });
          }

          $suggestions.style.display = "block";
        } else {
          $suggestions.innerHTML = `<div style="padding: 10px; color: red; border-radius: 4px;">Không tìm thấy sản phẩm</div>`;
          $suggestions.style.display = "block";
        }
      },
      error: function (xhr, status, error) {
        console.error("Lỗi:", error);
        $suggestions.innerHTML = `<div>Lỗi khi tải dữ liệu</div>`;
        $suggestions.style.display = "block";
      },
    });
  });

  $(document)
    .off("click", ".theme_checkbox[name='chude']")
    .on("click", ".theme_checkbox[name='chude']", function () {
      syncCategoryCheckbox($(this)); // Cập nhật checkbox cha
      applyFilters(0);
      scroll();
    });

  $(document)
    .off("click", ".category_checkbox[name='theloai']")
    .on("click", ".category_checkbox[name='theloai']", function () {
      const categoryId = $(this).attr("data-id");
      const isChecked = $(this).is(":checked");
      // Đồng bộ tất cả theme thuộc category đó
      $(`.theme_checkbox[data-category-id='${categoryId}']`).prop(
        "checked",
        isChecked
      );
      applyFilters(0);
      scroll();
    });
  // Xem chi tiết sản phẩm
  $(document)
    .off("click", ".action-detail")
    .on("click", ".action-detail", function (e) {
      e.preventDefault();
      showProductDetail(parseInt($(this).closest(".product-card").attr("id")));
    });

  // Thêm sản phẩm vào giỏ hàng
  $(document)
    .off("click", ".action-addcart")
    .on("click", ".action-addcart", function (e) {
      e.preventDefault();
      addProductToCart(
        parseInt($(this).closest(".product-card").attr("id")),
        1
      );
    });

  // Mua ngay từ modal chi tiết sản phẩm
  $(document)
    .off("click", ".action_detail-buynow")
    .on("click", ".action_detail-buynow", function (e) {
      e.preventDefault();
      const modal = $(this).closest(".layout_right");
      checkProductInCart(
        modal.attr("id"),
        parseInt(modal.find(".inputQuantity").val())
      );
    });

  // Thêm vào giỏ hàng từ modal chi tiết sản phẩm
  $(document)
    .off("click", ".action_detail-addcart")
    .on("click", ".action_detail-addcart", function (e) {
      e.preventDefault();
      const modal = $(this).closest(".layout_right");
      addProductToCart(
        modal.attr("id"),
        parseInt(modal.find(".inputQuantity").val())
      );
    });

  // Cập nhật số lượng sản phẩm trong modal
  $(document)
    .off("click", ".btn-des, .btn-ins")
    .on("click", ".btn-des, .btn-ins", function (e) {
      e.preventDefault();
      const quantityInput = $(this).closest("div").find(".inputQuantity");
      let quantity = parseInt(quantityInput.val());
      const maxQuantity = parseInt(quantityInput.attr("max")); // Lấy số lượng tồn

      if ($(this).hasClass("btn-des")) {
        quantity = Math.max(1, quantity - 1);
      } else {
        quantity = Math.min(maxQuantity, quantity + 1);
      }
      quantityInput.val(quantity);
    });

  $(document)
    .off("change", ".inputQuantity")
    .on("change", ".inputQuantity", function () {
      let quantity = parseInt($(this).val().trim());
      const maxQuantity = parseInt($(this).attr("max")); // Lấy số lượng tồn
      if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
      } else if (quantity > maxQuantity) {
        quantity = maxQuantity;
      }
      $(this).val(quantity);
    });
});

function scroll() {
  $(document).ready(function () {
    var bodyRight = $(".body__right");

    // Kiểm tra sự tồn tại của phần tử .body__right
    if (bodyRight.length) {
      $("html, body").animate(
        {
          scrollTop: bodyRight.offset().top,
        },
        600
      );
    } else {
      // console.error("Không tìm thấy phần tử .body__right.");
    }
  });
}

// Hàm áp dụng bộ lọc
function applyFilters(type) {
  // Tức tìm kiếm lẻ theo category
  if (type == 1) {
    let categoryId = filterState.categoryId;
    resetFilterState();
    filterState.categoryId = categoryId;
  } else if (type == 2) {
    // Tìm kiếm lẻ theo theme
    let themeId = filterState.themeId;
    resetFilterState();
    if (themeId != null) {
      filterState.selectedThemes = [];
      filterState.selectedThemes.push(themeId);
    }
    console.log(filterState);
  } else if (type == 3) {
    let keyword = $("#searchBasic").val().trim();
    resetFilterState();
    filterState.keyword = keyword;
    $("#searchBasic").val(keyword);
  } else {
    filterState.keyword = $("#searchInput").val().trim();
    filterState.selectedPriceRange = $('input[name="giaban"]:checked').val();
    filterState.minPrice = $("#search-price-min").val();
    filterState.maxPrice = $("#search-price-max").val();
    filterState.selectedThemes = [];
    $(".theme_checkbox[name='chude']:checked").each(function () {
      filterState.selectedThemes.push($(this).attr("data-id"));
    });
    filterState.categoryId = null;
    filterState.themeId = null;
    $("#searchBasic").val("");
  }

  // localStorage.setItem("filterState", JSON.stringify(filterState));

  // Kiểm tra dữ liệu
  console.log(JSON.stringify(filterState, null, 2));
  renderProductsPerPage(1, itemsPerPage);
}

function getSelectedCategories() {
  $(".catogry_checkbox:checked").each(function () {
    selectedCategories.push($(this).data("id"));
  });

  return selectedCategories;
}

function syncCategoryCheckbox(themeCheckbox) {
  const categoryId = themeCheckbox
    .closest(".category-item")
    .find(".category_checkbox")
    .attr("data-id");

  const allThemes = $(`.theme_checkbox[data-category-id='${categoryId}']`);
  const allChecked = allThemes.length === allThemes.filter(":checked").length;

  $(`.category_checkbox[data-id='${categoryId}']`).prop("checked", allChecked);
}

// Hàm để render HTML của mỗi sản phẩm
function renderProductHTML(products) {
  let productHTML = '<div class="product-list">';
  products.forEach((product) => {
    const formatSellingPrice = parseInt(product.selling_price).toLocaleString(
      "vi-VN",
      {
        style: "currency",
        currency: "VND",
      }
    );

    productHTML += `
        <div class="product-card" id="${product.id}">
          <div class="product-card__img">
            <img src="${product.image_url}" alt="${product.name}" class="product-image">
          </div>
          <div class="product-card__title">
            <h2 class="product-title">${product.name}</h2>
          </div>
          <div class="product-card__description">
            <p class="product-description">${product.description}</p>
          </div>
          <div class="product-card__price">
            <p class="product-price">Giá: ${formatSellingPrice}</p>
          </div>
          <div class="product-card__action">
            <button class="btn btn--primary action-detail">Xem chi tiết</button>
            <button class="btn btn--primary action-addcart">Thêm vào giỏ</button>
          </div>
        </div>
      `;
  });

  productHTML += "</div>";
  return productHTML;
}

// Hàm để render HTML của phân trang
function renderPaginationHTML(data, currentPage, itemsPerPage) {
  let paginationHTML = '<div class="pagination">';
  const totalPage = Math.ceil(data / itemsPerPage);

  if (totalPage <= 1) return ""; // Không hiển thị phân trang nếu chỉ có 1 trang

  // Nút "Previous"
  if (currentPage > 1) {
    const prev = currentPage - 1;
    paginationHTML += `
      <button class="pagination-btn" data="${prev}">
        <i class="fa-solid fa-angle-left"></i>
      </button>`;
  }

  // Nút trang đầu tiên và dấu "..."
  if (currentPage > 3) {
    paginationHTML += '<button class="pagination-btn" data="1">1</button>';
    if (currentPage > 4) {
      paginationHTML += '<span class="dots">...</span>';
    }
  }

  // Các trang gần trang hiện tại
  for (
    let i = Math.max(1, currentPage - 2);
    i <= Math.min(totalPage, currentPage + 2);
    i++
  ) {
    const isActive = currentPage === i ? "active" : "";
    paginationHTML += `<button class="pagination-btn ${isActive}" data="${i}">${i}</button>`;
  }

  // Nút trang cuối và dấu "..."
  if (currentPage < totalPage - 2) {
    if (currentPage < totalPage - 3) {
      paginationHTML += '<span class="dots">...</span>';
    }
    paginationHTML += `<button class="pagination-btn" data="${totalPage}">${totalPage}</button>`;
  }

  // Nút "Next"
  if (currentPage < totalPage) {
    const next = currentPage + 1;
    paginationHTML += `
      <button class="pagination-btn" data="${next}">
        <i class="fa-solid fa-angle-right"></i>
      </button>`;
  }

  paginationHTML += "</div>";
  return paginationHTML;
}

// Hàm để render dữ liệu sản phẩm và phân trang (AJAX)
function renderProductsPerPage(currentPage, productsPerPage) {
  $.ajax({
    url: "./controller/product.controller.php",
    type: "POST",
    data: {
      function: "renderproducts",
      currentPage: currentPage,
      productsPerPage: productsPerPage,
      listThemeIds: filterState.selectedThemes,
      minprice: filterState.minPrice,
      maxprice: filterState.maxPrice,
      keyword: filterState.keyword,
      categoryId: filterState.categoryId,
    },
    dataType: "json",
    success: function (data) {
      // console.log(data);
      renderProductContainer(data, currentPage, productsPerPage);
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function renderProductContainer(data, currentPage, productsPerPage) {
  if (data.success) {
    const productHTML = renderProductHTML(data.products);
    const paginationHTML = renderPaginationHTML(
      data.numtotalproducts,
      currentPage,
      productsPerPage
    );

    $("#product-container").html(`
      <div class="product-container__title">
        <h2>Tất cả sản phẩm</h2>
      </div>
      <div id="product_container-result">
        ${productHTML}${paginationHTML}
      </div>
    `);
  } else {
    $("#product-container").html(
      `<h2 class="message-fail">${data.message}</h2>`
    );
  }
}

function resetFilterState() {
  // Reset ô tìm kiếm
  $("#searchInput").val("");
  $("#searchBasic").val("");
  // Bỏ chọn tất cả checkbox thể loại và chủ đề
  $(".catogry_checkbox[name='theloai']").prop("checked", false);
  $(".category_checkbox").prop("checked", false); // checkbox cha
  $(".theme_checkbox").prop("checked", false); // checkbox con

  // Reset chọn khoảng giá
  $('input[name="giaban"][value="all"]').prop("checked", true);
  $("#search-price-min").val("");
  $("#search-price-max").val("");
  filterState = {
    keyword: "",
    selectedThemes: [],
    minPrice: 0,
    maxPrice: null,
    categoryId: null,
    themeId: null,
  };

  // Xóa bộ lọc khỏi localStorage
  // localStorage.removeItem("filterState");

  // Kiểm tra lại giá trị filterState
  // console.log(JSON.stringify(filterState, null, 2));
}

function renderCategoriesHTML(categories) {
  let categoryHTML = '<ul class="category-tree" id="list-category">';

  categories.forEach((category) => {
    categoryHTML += `
      <li class="category-item">
        <input type="checkbox" class="category_checkbox" id="category${category.id}" data-id="${category.id}" name="theloai" />
        <label for="category${category.id}" class="category-label"><strong>${category.name}</strong></label>
        
        <ul class="theme-sublist">`;

    category.topics.forEach((theme) => {
      categoryHTML += `
          <li class="theme-item">
            <input type="checkbox" class="theme_checkbox" id="theme${theme.id}" data-id="${theme.id}" data-category-id="${category.id}" name="chude" />
            <label for="theme${theme.id}">${theme.name}</label>
          </li>`;
    });

    categoryHTML += `
        </ul>
      </li>`;
  });

  categoryHTML += "</ul>";
  return categoryHTML;
}

function renderListCategory() {
  $.ajax({
    url: "./controller/category.controller.php",
    type: "POST",
    data: {
      function: "rendercategories",
      trangthai_id: 1,
    },
    dataType: "json",
    success: function (data) {
      // console.log(data);
      if (data.success) {
        const categoriesHTML = renderCategoriesHTML(data.categoriesthemes);
        $("#category_container-result").html(`${categoriesHTML}`);
      } else {
        $("#category_container-result").html(
          `<h5 class = "message-fail-m">${data.message}</h5>`
        );
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function openProductDetailModal(product) {
  if (!modalProductDetailCreated) {
    const formatSellingPrice = parseInt(product.selling_price).toLocaleString(
      "vi-VN",
      {
        style: "currency",
        currency: "VND",
      }
    );

    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "productLayout";
    modal.innerHTML = `
          <div class="modal__overlay"></div>
          <div class="modal__body" id="modalProductDetail">
              <div class="product_detail-container">
                  <span class="closeForm"><i class="fa-solid fa-x"></i></span>
                  <div class="layout">
                      <div class="layout_left">
                          <div class="product-detail__img">
                              <img src="${product.image_url}" alt="${product.name}" class="product-detail-image">
                          </div>
                      </div>
                      <div class="layout_right" id ="${product.id}">
                          <div class="product-detail__title">
                              <h2 class="product-detail-title">
                                  Tên sản phẩm: ${product.name}
                              </h2>
                          </div>
                          <div class="product-detail__category">
                              <p class="product-detail-category">
                                  Thể loại: <strong>${product.category_name}</strong>
                              </p>
                          </div>
                          <div class="product-detail__category">
                              <p class="product-detail-category">
                                  Chủ đề: <strong>${product.theme_name}</strong>
                              </p>
                          </div>
                          <div class="product-detail__description">
                              <p class="product-detail-description">
                                  Mô tả: ${product.description}
                              </p>
                          </div>
                          <div class="product-detail__price">
                              <p class="product-detail-price">
                                  Giá: <strong class="priceFormat">${formatSellingPrice}</strong>
                              </p>
                          </div>
                          <div class="product-detail__quantity">
                              <div>
                                  <button class="quantity-btn btn-des">-</button>
                                  <input type="number" value="1" class="inputQuantity" min="1" max="${product.stock_quantity}">
                                  <button class="quantity-btn btn-ins">+</button>
                                  
                              </div>
                              <span>${product.stock_quantity} sản phẩm có sẵn</span>
                          </div>
                          <div class="product-detail__action">
                              <button class="btn btn--primary action_detail-addcart">Thêm vào giỏ</button>
                              <button class="btn btn--primary action_detail-buynow">Mua ngay</button>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      `;

    document.body.appendChild(modal);
    modalProductDetailCreated = true; // Đánh dấu rằng modal đã được tạo
    $(".modal__overlay").click(closeProductDetailModal);
  }

  // Hiển thị modal
  $("#productLayout").show();

  // Gắn sự kiện cho nút Close form
  $(".closeForm").click(closeProductDetailModal);
}

function closeProductDetailModal() {
  const modal = $("#productLayout");
  if (modal.length) {
    modal.remove();
    modalProductDetailCreated = false;
  }
}

function showProductDetail(productId) {
  $.ajax({
    url: "./controller/product.controller.php",
    type: "POST",
    data: {
      function: "getproductbyid",
      product_id: productId,
    },
    dataType: "json",
    success: function (data) {
      // console.log(data);
      if (data.success) openProductDetailModal(data.product);
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}

function addProductToCart(sanphamId, quantity) {
  $.ajax({
    url: "./controller/cart.controller.php",
    type: "POST",
    data: {
      function: "addproducttocart",
      sanpham_id: sanphamId,
      quantity: quantity,
    },
    dataType: "json",
    success: function (data) {
      // console.log("Dữ liệu nhận được từ server:", data);
      if (data.logged === false) {
        alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng.");
        return; // Dừng xử lý nếu chưa đăng nhập
      }
      if (data.success) {
        alert(data.message);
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

function checkProductInCart(sanphamId, quantity) {
  $.ajax({
    url: "./controller/cart.controller.php",
    type: "POST",
    data: {
      function: "checkproductincart",
      sanpham_id: sanphamId,
    },
    dataType: "json",
    success: function (data) {
      // console.log("Dữ liệu nhận được từ server:", data);
      if (data.hasOwnProperty("logged") && data.logged === false) {
        alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng.");
        return; // Dừng xử lý nếu chưa đăng nhập
      }
      if (data.success) {
        window.location.href = "index.php?page=cart";
      } else {
        addProductToCart(sanphamId, quantity);
        window.location.href = "index.php?page=cart";
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}
