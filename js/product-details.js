const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
if (!urlParams.has('product-id')) {
    window.location.href = "index.html"
}
const productId = urlParams.get('product-id');
if (!productId)
    window.location.href = "index.html";

fetch("../js/all-Product.json")
    .then(response => response.json())
    .then(products => {
        let productDetailsObj = null
        if (products.length > 0) {
            productDetailsObj = products.find((product) => parseInt(product.id) === parseInt(productId))
        }

        if (!productDetailsObj)
            window.location.href = "index.html";
        makeProductGallery(productDetailsObj);
        makeProductDetails(productDetailsObj);
        renderCartButton(productDetailsObj);
    })

function makeProductGallery(productDetailsObj) {
    let sliderImagesHtml = '';
    productDetailsObj.images.forEach((img) => {
        sliderImagesHtml += `<img src="images/product-details/${img}" class="img" alt="${productDetailsObj.name}">`
    });
    const productGallerySection = document.getElementById('product-gallery-section');
    const html = ` <main id="gallery">
                                <div class="main-img">
                                    <img src="/${productDetailsObj.image}" id="current" alt="#">
                                </div>
                                <div class="images">
                                    ${sliderImagesHtml}
                                </div>
                            </main>`;
    productGallerySection.innerHTML = html;
    setTimeout(() => {
        const current = document.getElementById("current");
        const opacity = 0.6;
        const imgs = document.querySelectorAll(".img");
        imgs.forEach(img => {
            img.addEventListener("click", (e) => {
                //reset opacity
                imgs.forEach(img => {
                    img.style.opacity = 1;
                });
                current.src = e.target.src;
                //adding class 
                //current.classList.add("fade-in");
                //opacity
                e.target.style.opacity = opacity;
            });
        });
    }, 10)
}

function makeProductDetails(productDetailsObj) {
    const productTitle = document.getElementById('product-title')
    const productCat = document.getElementById('product-cat')
    const productPrice = document.getElementById('product-price')
    const productInfo = document.getElementById('product-info')
    const prdtDtlsPgTl = document.getElementById('prdt-dtls-pg-tl')
    const prdtDtlsBrdTxt = document.getElementById('prdt-dtls-brd-txt')
    productTitle.innerHTML = productDetailsObj.name;
    productCat.innerHTML = `<i class="lni lni-tag"></i> ${productDetailsObj.category}`;
    productPrice.innerHTML = `$${productDetailsObj.price}<span>$${productDetailsObj.mrpPrice}</span>`
    productInfo.innerHTML = `${productDetailsObj.description}`
    prdtDtlsPgTl.innerHTML = `${productDetailsObj.name}`
    prdtDtlsBrdTxt.innerHTML = `${productDetailsObj.name}`
    // toastr.success('Saved!');
}

function renderCartButton(productDetailsObj) {
    const cartBtnCnt = document.getElementById('cart-btn-cnt');
    cartBtnCnt.innerHTML = `<button type="button" id="cart-btn" class="btn" style="width: 100%;">Add to Cart</button>`;
    setTimeout(() => {
        const cartBtn = document.getElementById('cart-btn');
        cartBtn.addEventListener('click', () => {
            addToCart(productDetailsObj);
            updateCartBadge();
        })
    }, 500)
}

