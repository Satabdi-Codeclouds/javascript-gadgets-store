const productListContainer = document.getElementById("product-list-container");
const paginationEl = document.getElementById("pagination");
let productList = [];
const itemsPerPage = 6;
let currentPage = 1;

fetch("../js/all-Product.json")
    .then(response => response.json())
    .then(products => {
        productList = products;
        // const container = document.getElementById("product-list-container");
        // const productListContainer = document.getElementById("product-list-container");
        // const paginationEl = document.getElementById("pagination");
        // const itemsPerPage = 6;
        // let currentPage = 1;
        // productListContainer.innerHTML = "";
        // const start = (currentPage - 1) * itemsPerPage;
        // const end = start + itemsPerPage;

        // const limited = products.slice(start, end);

        // limited.forEach((product, productIndex) => {
        //     const card = document.createElement("div");
        //     card.classList.add("col-lg-4");

        //     card.innerHTML =

        //         `  <div class="single-product">
        //                 <div class="product-image">
        //                     <img src="${product.image}" alt="#">
        //                     <div class="button">
        //                         <a
                                
        //                         data-product-details='${JSON.stringify(product)}'
        //                          href="javascript:void(0);" id="productitem-${productIndex}-cart-btn" class="btn product-cart-button"><i class="lni lni-cart"></i> Add to Cart</a>
        //                     </div>
        //                 </div>
        //                 <div class="product-info">
        //                     <span class="category">${product.category}</span>
        //                     <h4 class="title">
        //                         <a href="product-details.html?product-id=${product.id}">${product.name}</a>
        //                     </h4>
        //                     <ul class="review">
        //                         <li><i class="lni lni-star-filled"></i></li>
        //                         <li><i class="lni lni-star-filled"></i></li>
        //                         <li><i class="lni lni-star-filled"></i></li>
        //                         <li><i class="lni lni-star-filled"></i></li>
        //                         <li><i class="lni lni-star"></i></li>
        //                         <li><span>4.0 Review(s)</span></li>
        //                     </ul>
        //                     <div class="price">
        //                         <span>$${product.price.toFixed(2)}</span>
        //                     </div>
        //                 </div>
        //                 </div>

        //             `;

        //     productListContainer.appendChild(card);






        // })
        // setTimeout(() => {
        //     const cartButtons = document.querySelectorAll(".product-cart-button");
        //     cartButtons.forEach(button => {
        //         button.addEventListener("click", function () {
        //             const productDetailsObj = JSON.parse(this.getAttribute('data-product-details'))
        //             addToCart(productDetailsObj);
        //             updateCartBadge();
        //         });
        //     });
        // }, 500)
        updateUI();
    });
function renderProducts() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const limited = productList.slice(start, end);
    let productItemHtml = '';
    limited.forEach((product, productIndex) => {

        // const card = document.createElement("div");
        // card.classList.add("col-lg-4");

       productItemHtml +=

            `  <div class="col-lg-4"><div class="single-product">
                        <div class="product-image">
                            <img style="height:350px" src="${product.image}" alt="${product.name}">
                            <div class="button">
                                <a
                                
                                data-product-details='${JSON.stringify(product)}'
                                 href="javascript:void(0);" id="productitem-${productIndex}-cart-btn" class="btn product-cart-button"><i class="lni lni-cart"></i> Add to Cart</a>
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

                    </div>`;

        // productListContainer.appendChild(card);
    })
    productListContainer.innerHTML = productItemHtml
    setTimeout(() => {
        const cartButtons = document.querySelectorAll(".product-cart-button");
        cartButtons.forEach(button => {
            button.addEventListener("click", function () {
                const productDetailsObj = JSON.parse(this.getAttribute('data-product-details'))
                addToCart(productDetailsObj);
                updateCartBadge();
            });
        });
    }, 500)
}
function renderPagination() {
    paginationEl.innerHTML = "";
    const totalPages = Math.ceil(productList.length / itemsPerPage);

    // Prev
    const prevLi = document.createElement("li");
    prevLi.textContent = "Prev";
    prevLi.className = currentPage === 1 ? "disabled" : "";
    prevLi.onclick = () => {
        if (currentPage > 1) {
            currentPage--;
            updateUI();
        }
    };
    paginationEl.appendChild(prevLi);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement("li");
        li.textContent = i;

        if (i === currentPage) li.classList.add("active");

        li.onclick = () => {
            currentPage = i;
            updateUI();
        };

        paginationEl.appendChild(li);
    }

    // Next
    const nextLi = document.createElement("li");
    nextLi.textContent = "Next";
    nextLi.className = currentPage === totalPages ? "disabled" : "";
    nextLi.onclick = () => {
        if (currentPage < totalPages) {
            currentPage++;
            updateUI();
        }
    };
    paginationEl.appendChild(nextLi);
}

function updateUI() {
  renderProducts();
  renderPagination();
}