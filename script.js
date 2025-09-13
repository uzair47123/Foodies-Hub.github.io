// Save user signup info
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const checkoutForm = document.getElementById("checkoutForm");

  // Signup
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signupName").value;
      const email = document.getElementById("signupEmail").value;
      const password = document.getElementById("signupPassword").value;

      localStorage.setItem("user", JSON.stringify({ name, email, password }));
      alert("Signup successful! Please login.");
      window.location.href = "index.html";
    });
  }

  // Login
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const user = JSON.parse(localStorage.getItem("user"));

      if (user && user.email === email && user.password === password) {
        alert("Login successful!");
        window.location.href = "home.html";
      } else {
        alert("Invalid credentials.");
      }
    });
  }

  // Cart Logic
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  window.addToCart = (name, price) => {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
  };

  function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    if (cartItems) {
      cartItems.innerHTML = "";
      let total = 0;
      cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `<li>${item.name} - $${item.price} <button onclick="removeItem(${index})">Remove</button></li>`;
      });
      cartTotal.textContent = total;
    }
  }

  window.removeItem = (index) => {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
  };

  if (document.getElementById("cartItems")) {
    displayCart();
  }

  // Checkout
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("orderMessage").textContent =
        "✅ Your order has been placed successfully!";
      localStorage.removeItem("cart");
      cart = [];
      displayCart();
    });
  }
});
