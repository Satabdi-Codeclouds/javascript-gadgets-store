
function cartListRender() {
    let html = `<div class="row">
                        <div class="col-lg-1 col-md-1 col-12">

                        </div>
                        <div class="col-lg-4 col-md-3 col-12">
                            <p>Product Name</p>
                        </div>
                        <div class="col-lg-2 col-md-2 col-12">
                            <p>Quantity</p>
                        </div>
                        <div class="col-lg-2 col-md-2 col-12">
                            <p>Price</p>
                        </div>
                        <div class="col-lg-2 col-md-2 col-12" style="padding-left: 0;">
                            <p>Subtotal</p>
                        </div>
                        
                        <div class="col-lg-1 col-md-2 col-12" style="padding-left: 0;">
                            <p>Remove</p>
                        </div>
                    </div>`;
    const cartItems = CartService.getCart();
    const cartListHdr = document.getElementById('cart-list-hdr')
    cartListHdr.innerHTML = ""
    if (cartItems.length > 0) {
        let totalAmount = 0.00
        cartItems.forEach((element, index) => {
            const shortDescription = ellipses(element.description, 30)
            const subtotal = parseFloat(element.price * element.qty).toFixed(2);
            totalAmount+=parseFloat(element.price * element.qty)
           
            html += `   <div class="cart-single-list">
                    <div class="row align-items-center">
                        <div class="col-lg-1 col-md-1 col-12">
                            <a href="product-details.html"><img src="${element.image}" alt="${element.name}"></a>
                        </div>
                        <div class="col-lg-4 col-md-3 col-12" style="padding-left: 0;">
                            <h5 class="product-name"><a href="product-details.html">
                                    ${element.name}</a></h5>
                            <p class="product-des">
                                ${shortDescription}
                            </p>
                        </div>
                        <div class="col-lg-2 col-md-2 col-12">
                            <div class="count-input">
                                <input type="text" value="${element.qty}" class="form-control" readonly>
                            </div>
                        </div>
                        <div class="col-lg-2 col-md-2 col-12">
                            <p>$${element.price}</p>
                        </div>
                        <div class="col-lg-2 col-md-2 col-12">
                            <p>$${subtotal}</p>
                        </div>
                       
                        <div class="col-lg-1 col-md-2 col-12">
                            <a  class="remove-item cart-remove-btn" href="javascript:void(0)" data-productid=${element.id}><i class="lni lni-close"></i></a>
                        </div>
                    </div>
                </div>`
        })

        renderCartSubtotal(totalAmount.toFixed(2))
        cartListHdr.innerHTML = html;
        // cartListHdr.insertAdjacentHTML('beforeend', html)

        setTimeout(() => {
            const cartRemoveButtons = document.querySelectorAll('.cart-remove-btn');
            cartRemoveButtons.forEach(button => {
                button.addEventListener("click", function () {
                    removeFromCart(this.getAttribute('data-productid'));
                    updateCartBadge();
                    cartListRender();
                });
            });
        }, 10)
    } else {
        cartListHdr.innerHTML = `<p style="text-align:center;">Cart is Empty...</p>`
    }
}

function ellipses(text, maxLength) {
    if (!text) return '';
    return text.length > maxLength
        ? text.slice(0, maxLength) + '...'
        : text;
}

function renderCartSubtotal(subtotalAmt) {
    if (!subtotalAmt) return;
    const cartSubTotal = document.getElementById('cart-subtotal');
    cartSubTotal.innerHTML = `<div class="right" ><ul>
                                        <li>Cart Subtotal<span>$${subtotalAmt}</span></li>
                                        <li>Shipping<span>Free</span><span style="text-decoration: line-through;margin-right: 5px;">$29</span></li>
                                       
                                        <li class="last">You Pay<span>$${subtotalAmt}</span></li>
                                    </ul>
                                    <div class="button">
                                        <a href="checkout.html" class="btn">Checkout</a>
                                        <a href="shop.html" class="btn btn-alt">Continue shopping</a>
                                    </div></div>`
}

cartListRender();
