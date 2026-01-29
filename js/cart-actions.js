window.addToCart = function (product) {
  CartService.add({...product});
//   showToast(`${name} added to cart`, 'success');
  toastr.success('Successfully added to cart!');
  updateCartBadge();
};

window.removeFromCart = function (id) {
  CartService.remove(id);
//   showToast('Item removed from cart', 'info');
toastr.success('Successfully removed from the cart!');
  updateCartBadge();
};

window.removeOneFromCart = function (id) {
  CartService.decrease(id);
  updateCartBadge();
};
window.clearCart = function() {
  CartService.clearCart();
}