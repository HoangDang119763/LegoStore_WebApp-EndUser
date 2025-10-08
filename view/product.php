<link rel="stylesheet" href="./css/product.css?v=<?php echo time(); ?>" />
<link rel="stylesheet" href="./css/reponsive/product.reponsive.css?v=<?php echo time(); ?>" />

<div class="container">
    <div class="grid">
      <!-- Phần Body Top -->
      <div class="body">
        <div class="body__left">
          <div class="sidebar-container">
            <div class="sidebar-item">
              <div class="sidebar-item__tile">
                <h2>Tên sản phẩm</h2>
                <div id= "reset_all">
                  <i class="fa-solid fa-rotate-right" ></i>Reset
                </div>
                
              </div>
              <!--  -->
              <div class="sidebar-item__list">
                <input type="text" class="sidebar__input" placeholder="Tên sản phẩm tìm kiếm" id ="searchInput"/>
              </div>
            </div>
            <!--  -->
            <div class="sidebar-item">
              <div class="sidebar-item__tile">
                <h2>Thể loại - Chủ đề</h2>
              </div>
              <!--  -->
              <div id="category_container-result"></div>
              
            </div>
            <!--  -->
            <div class="sidebar-item">
              <div class="sidebar-item__tile">
                <h2>Giá bán</h2>
                <!-- <button class="reset_giaban"><i class="fa-solid fa-rotate-right"></i> Reset</button> -->
              </div>
                <div class="price-range">
                    <div>Từ:</div>
                    <input type="number" id="search-price-min" name="price_min" placeholder="Thấp nhất" min="0" max="1000000" step="10000">
                    <div>Đến:</div>
                    <input type="number" id="search-price-max" name="price_max" placeholder="Cao nhất" min="0" max="1000000" step="10000">
                </div>

                <!--  -->
            </div>
            <!--  -->
          </div>
          
        </div>
        <!--  -->
        <div class="body__right">
          <div id="product-container">
            
            <!--  -->
          </div>
        </div>
        <!--  -->
      </div>
      <!--  -->
    </div>
    <!--  -->
</div>

<script defer src="./js/product.js?v=<?php echo time(); ?>"></script>

