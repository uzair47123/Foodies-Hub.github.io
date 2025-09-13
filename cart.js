// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Elements
const cartList = document.getElementById("cartList");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCart");

// Render Cart
function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = `<p class="text-center text-light">🛒 Your cart is empty.</p>`;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const card = document.createElement("div");
    card.classList.add("col-md-4");

    card.innerHTML = `
      <div class="cart-item-card h-100">
        <img src="${item.image}" class="card-img-top" alt="${item.name}">
        <div class="card-body">
          <h5>${item.name}</h5>
          <p class="price">$${item.price.toFixed(2)}</p>
          <button class="remove-btn" onclick="removeItem(${index})">❌ Remove</button>
        </div>
      </div>
    `;

    cartList.appendChild(card);
  });

  totalItems.textContent = cart.length;
  totalPrice.textContent = total.toFixed(2);
}

// Remove Item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Clear Cart
clearCartBtn.addEventListener("click", () => {
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
});

// Init
renderCart();


// 🛒 Utility: Get Cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// 🛒 Utility: Save Cart
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

// 🟢 Update Navbar Badge
function updateCartBadge() {
  let cart = getCart();
  let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const badge = document.getElementById("cartCount");
  if (badge) {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? "inline-block" : "none";
  }
}

// Navbar badge init
document.addEventListener("DOMContentLoaded", updateCartBadge);


// Cart Page Rendering
function renderCart() {
  const cartList = document.getElementById("cartList");
  const totalItemsEl = document.getElementById("totalItems");
  const totalPriceEl = document.getElementById("totalPrice");

  let cart = getCart();
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = `<p class="text-center">Your cart is empty 🛒</p>`;
    totalItemsEl.textContent = "0";
    totalPriceEl.textContent = "0.00";
    return;
  }

  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach((item, index) => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;

    cartList.innerHTML += `
      <div class="col-md-4">
        <div class="cart-item-card">
          <img src="${item.img}" alt="${item.name}">
          <div class="card-body">
            <h5>${item.name}</h5>
            <p class="price">$${item.price.toFixed(2)}</p>
            <p>Quantity: ${item.quantity}</p>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  totalItemsEl.textContent = totalItems;
  totalPriceEl.textContent = totalPrice.toFixed(2);
}

// Remove item
function removeFromCart(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

// Clear Cart
document.addEventListener("DOMContentLoaded", () => {
  const clearBtn = document.getElementById("clearCart");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear the cart?")) {
        localStorage.removeItem("cart");
        renderCart();
        updateCartBadge();
      }
    });
  }

  // Cart render init
  renderCart();
});


// 🛒 Saare "Add to Cart" buttons select karo
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;   // product ka naam
    const price = parseFloat(button.dataset.price); // product ka price
    const image = button.dataset.image; // product ki image

    addToCart(name, price, image); // function call
  });
});

// Show/hide card details
document.querySelectorAll('input[name="payment"]').forEach(input => {
  input.addEventListener('change', () => {
    document.getElementById('cardDetails').classList.toggle('d-none', input.id !== 'card');
  });
});



