let cart = [];
const cartSidebar = document.getElementById("cart-sidebar");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

document.getElementById("cart-btn").addEventListener("click", toggleCart);

function toggleCart() {
  cartSidebar.classList.toggle("active");
}

function addToCart(name, price) {
  const item = cart.find((i) => i.name === name);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} x${item.quantity} <span>$${
      item.price * item.quantity
    }</span>`;
    cartItems.appendChild(li);
    total += item.price * item.quantity;
  });

  cartTotal.textContent = total.toFixed(2);
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  alert("Thank you for your purchase!");
  cart = [];
  updateCart();
  toggleCart();
}
