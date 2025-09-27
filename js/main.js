/*
Template Name: ShopGrids - Bootstrap 5 eCommerce HTML Template.
Author: GrayGrids
*/

(function () {
    //===== Prealoder

    window.onload = function () {
        window.setTimeout(fadeout, 500);
    }

    function fadeout() {
        document.querySelector('.preloader').style.opacity = '0';
        document.querySelector('.preloader').style.display = 'none';
    }


    /*=====================================
    Sticky
    ======================================= */
    window.onscroll = function () {
        var header_navbar = document.querySelector(".navbar-area");
        var sticky = header_navbar.offsetTop;

        // show or hide the back-top-top button
        var backToTo = document.querySelector(".scroll-top");
        if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
            backToTo.style.display = "flex";
        } else {
            backToTo.style.display = "none";
        }
    };

    //===== mobile-menu-btn
    let navbarToggler = document.querySelector(".mobile-menu-btn");
    navbarToggler.addEventListener('click', function () {
        navbarToggler.classList.toggle("active");
    });


})();



fetch("../js/all-Product.json")
    .then(response => response.json())
    .then(products => {
        const container = document.getElementById("product-container");
        const container2 = document.getElementById("product-container2");
        const limited = products.slice(0, 3);
        


        products.forEach(product => {
            const card = document.createElement("div");
            card.classList.add("col-lg-3");

            card.innerHTML =

                `  <div class="single-product">
                        <div class="product-image">
                            <img src="${product.image}" alt="#">
                            <div class="button">
                                <a href="" class="btn"><i class="lni lni-cart"></i> Add to Cart</a>
                            </div>
                        </div>
                        <div class="product-info">
                            <span class="category">${product.category}</span>
                            <h4 class="title">
                                <a href="">${product.name}</a>
                            </h4>
                            <ul class="review">
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star"></i></li>
                                <li><span>4.0 Review(s)</span></li>
                            </ul>
                            <div class="price">
                                <span>$${product.price.toFixed(2)}</span>
                            </div>
                        </div>
                        </div>

                    `;

            container.appendChild(card);






        })

        

        limited.forEach(product => {
            const card = document.createElement("div");
            card.classList.add("col-lg-4");

            card.innerHTML =

                `  <div class="single-product">
                        <div class="product-image">
                            <img src="${product.image}" alt="#">
                            <div class="button">
                                <a href="" class="btn"><i class="lni lni-cart"></i> Add to Cart</a>
                            </div>
                        </div>
                        <div class="product-info">
                            <span class="category">${product.category}</span>
                            <h4 class="title">
                                <a href="">${product.name}</a>
                            </h4>
                            <ul class="review">
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star-filled"></i></li>
                                <li><i class="lni lni-star"></i></li>
                                <li><span>4.0 Review(s)</span></li>
                            </ul>
                            <div class="price">
                                <span>$${product.price.toFixed(2)}</span>
                            </div>
                        </div>
                        </div>

                    `;

            container2.appendChild(card);






        })
    });