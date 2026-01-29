/*
Template Name: ShopGrids - Bootstrap 5 eCommerce HTML Template.
Author: GrayGrids
*/

async function include(file, id) {
    let response = await fetch(file);
    let data = await response.text();
    document.getElementById(id).innerHTML = data;
}



async function init() {
    await include("includes/header.html", "header");
    await include("includes/footer.html", "footer");
    menuSelection()
    setTimeout(fadeout, 500);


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
}

function menuSelection() {
    let currentslug = window.location.pathname.split('/').pop();
    currentslug = currentslug ?? "index.html"
    const menuItems = document.querySelectorAll("#nav a");
    menuItems.forEach(link => {
        let href = link.getAttribute("href");
        if (href === currentslug) {
            link.classList.add("active");
            let parent = link.closest(".sub-menu");
            if (parent) {
                const parentMenuLink = link.parentElement?.parentElement?.parentElement?.firstElementChild;
                const childMenuItems = parentMenuLink?.getAttribute("data-children")
                if (childMenuItems?.length > 0 && childMenuItems.includes(href)) {
                    parentMenuLink.classList.add('active')
                }
                parent.classList.add("show");
                let parentToggle = parent.previousElementSibling;
                if (parentToggle) {
                    parentToggle.classList.remove("collapsed");
                    parentToggle.setAttribute("aria-expanded", "true");
                }
            }
        }
    });

}

(function () {
    //===== Prealoder

    init()
    setTimeout(() => { updateCartBadge() }, 1000)

})();



window.updateCartBadge = function () {
    const cartCount = document.getElementById('cart-count')
    cartCount.innerHTML = CartService.count();
};


var totalProducts = [];
var productLoading = true;
fetch("../js/all-Product.json")
    .then(response => response.json())
    .then(products => {
        totalProducts = products;
        productLoading = false
    })
function showSuggestions() {
    if (productLoading) return;
    const input = document.getElementById("searchInput").value.toLowerCase();
    const suggestionsEl = document.getElementById("suggestions");

    suggestionsEl.innerHTML = "";

    if (!input) return;

    const filtered = totalProducts.filter(product =>
        product.name.toLowerCase().includes(input) ||
        product.category.toLowerCase().includes(input) ||
        product.color.toLowerCase().includes(input)
    );
    let html = ''
    filtered.forEach(product => {
        const li = document.createElement("li");
        html += `
      <li><a data-link="product-details.html?product-id=${product.id}" class="suggestion-item" href="javascript:void(0);"><strong>${product.name}</strong>
      <small>(${product.category}, ${product.color})</small></a></li>
    `;
        // li.onclick = () => {
        //     document.getElementById("searchInput").value = product.name;
        //     suggestionsEl.innerHTML = "";
        // };

    });
    suggestionsEl.innerHTML = html

    setTimeout(()=>{
        document.querySelectorAll('.suggestion-item').forEach((suggestionItem)=>{
            suggestionItem.addEventListener('click',function (){
                console.log(this.getAttribute('data-link'))
                window.location.href = this.getAttribute('data-link')
            })
        })
    },1)
}


