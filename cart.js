// Simple cart management using localStorage

function getCart() {
  return JSON.parse(localStorage.getItem('jeanzap_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('jeanzap_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const els = document.querySelectorAll('#cartCount');
  els.forEach(el => el.textContent = total);
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += product.qty;
  } else {
    cart.push(product);
  }
  saveCart(cart);
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
}

function updateQty(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty = parseInt(qty);
    if (item.qty <= 0) {
      removeFromCart(id);
      return;
    }
  }
  saveCart(cart);
}

// Update count on load
document.addEventListener('DOMContentLoaded', updateCartCount);
