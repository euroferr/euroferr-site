let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Aggiunto al carrello!");
}

function getCart() {
  return cart;
}

function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
}