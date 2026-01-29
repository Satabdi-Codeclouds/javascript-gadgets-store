(function () {
  const CART_KEY = 'my_cart';

  function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function add(product) {
    const cart = getCart();
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    saveCart(cart);
    return cart;
  }

  function remove(productId) {
    let cart = getCart();

    cart = cart.filter(item => parseInt(item.id) !== parseInt(productId));

    saveCart(cart);
    return cart;
  }

  function decrease(productId) {
    const cart = getCart();
    const item = cart.find(i => parseInt(i.id) === parseInt(productId));

    if (!item) return cart;

    item.qty -= 1;

    if (item.qty <= 0) {
      return remove(productId);
    }

    saveCart(cart);
    return cart;
  }

  function count() {
    // return getCart().reduce((sum, item) => sum + item.qty, 0);
    const noOfItems = getCart();
    return noOfItems.length;
  }

  function clearCart() {
     localStorage.setItem(CART_KEY, JSON.stringify([]));
  }

  // Expose globally
  window.CartService = {
    add,
    remove,
    decrease,
    getCart,
    count,
    clearCart
  };
})();
