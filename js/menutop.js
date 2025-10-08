$(document).ready(function () {
  renderListCategoryMenu();
});

function renderProductCategories(categories) {
  const menuList = document.createElement("ul");
  menuList.className = "topmenu__info-option";

  categories.forEach((category) => {
    const categoryItem = document.createElement("li");
    categoryItem.className =
      "topmenu__info-option-item topmenu__info-option-item-select";

    // HTML phần thể loại + icon
    const categoryLink = `
      <div class="topmenu__info-option-item-link brandBtn" data-id="${category.id}">
        ${category.name}
        <i class="fa-solid fa-chevron-right"></i>
      </div>`;

    // HTML các chủ đề con
    const subList = category.topics
      .map(
        (topic) => `
        <li class="topmenu__info-option-item-1">
          <div class="topmenu__info-option-item-link-1 topicBtn" data-category-id="${category.id}" data-id="${topic.id}">
            ${topic.name}
          </div>
        </li>`
      )
      .join("");

    categoryItem.innerHTML =
      categoryLink + `<ul class="topmenu__info-option-1">${subList}</ul>`;
    menuList.appendChild(categoryItem);
  });

  // Gán vào DOM
  const subCateElement = document.getElementById("sub-cate");
  subCateElement.innerHTML = ""; // Xóa cũ
  subCateElement.appendChild(menuList);
}

function renderListCategoryMenu() {
  $.ajax({
    url: "./controller/category.controller.php",
    type: "POST",
    data: {
      function: "rendercategories",
      trangthai_id: 1,
    },
    dataType: "json",
    success: function (data) {
      if (data.success && Array.isArray(data.categoriesthemes)) {
        renderProductCategories(data.categoriesthemes);
      } else {
        $("#sub-cate").html(
          `<h5 class="message-fail-m">${
            data.message || "Không có dữ liệu."
          }</h5>`
        );
      }
    },
    error: function (xhr, status, error) {
      console.error("Lỗi:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    },
  });
}
