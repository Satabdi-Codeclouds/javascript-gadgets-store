fetch("../js/all-Product.json")
    .then(response => response.json())
    .then(products => {
        const container = document.getElementById("product-container");
        const limited = products.slice(0, 4);
        makeHeroslider(products);
        makeLeftBanner(products);


        limited.forEach((product,productIndex) => {
            const card = document.createElement("div");
            card.classList.add("col-lg-3");

            card.innerHTML =

                `  <div class="single-product">
                        <div class="product-image">
                            <img src="${product.image}" alt="#">
                            <div class="button">
                                <a href="javascript:void(0);" data-product-details='${JSON.stringify(product)}'
                                 id="home-productitem-${productIndex}-cart-btn" class="btn home-trending-product-cart-button"><i class="lni lni-cart"></i> Add to Cart</a>
                            </div>
                        </div>
                        <div class="product-info">
                            <span class="category">${product.category}</span>
                            <h4 class="title">
                                <a href="product-details.html?product-id=${product.id}">${product.name}</a>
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

        setTimeout(() => {
            const cartButtons = document.querySelectorAll(".home-trending-product-cart-button");
            cartButtons.forEach(button => {
                button.addEventListener("click", function () {
                    const productDetailsObj = JSON.parse(this.getAttribute('data-product-details'))
                    addToCart(productDetailsObj);
                    updateCartBadge();
                });
            });
        }, 500)




    });

function makeHeroslider(products) {
    const limited = products.slice(8, 10);
    let html = ''
    limited.forEach(product => {
        html += ` <div class="single-slider"
                                style="background-image: url(${product.image});">
                                <div class="content"> 
                                    <h2><span>${product.heading1}</span>
                                        ${product.heading2}
                                    </h2>
                                    <p>${product.heading3}.</p>
                                    <h3><span>Now Only</span> $${product.price}</h3>
                                    <div class="button">
                                        <a href="product-details.html?product-id=${product.id}" class="btn">Shop Now</a>
                                    </div>
                                </div>
                            </div>`
    });
    const herSliderContainer = document.getElementById('hero-slider');
    herSliderContainer.innerHTML = html;
    setTimeout(() => {
        tns({
            container: '.hero-slider',
            slideBy: 'page',
            autoplay: true,
            autoplayButtonOutput: false,
            mouseDrag: true,
            gutter: 0,
            items: 1,
            nav: false,
            controls: true,
            controlsText: ['<i class="lni lni-chevron-left"></i>', '<i class="lni lni-chevron-right"></i>'],
        });
    })
}

function makeLeftBanner(products) {
    const limited = products.slice(10);
    const leftBanner = document.getElementById('left-banner');
    leftBanner.innerHTML = ` <div class="hero-small-banner"
                                style="background-image: url('${limited[0]['image']}');">
                                <div class="content">
                                    <h2>
                                        <span>New line required</span>
                                     <a href="product-details.html?product-id=${limited[0]['id']}"> ${limited[0]['name']} </a>
                                    </h2>
                                    <h3>$${limited[0]['price']}</h3>
                                </div>
                            </div>`;
}