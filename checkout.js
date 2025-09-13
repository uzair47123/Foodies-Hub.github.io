// ----------------- Load Cart Data on Checkout -----------------
document.addEventListener("DOMContentLoaded", () => {
  const orderSummary = document.getElementById("orderSummary");
  const checkoutTotal = document.getElementById("checkoutTotal");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    orderSummary.innerHTML = "<p class='text-warning'>Your cart is empty.</p>";
    checkoutTotal.textContent = "0.00";
    return;
  }

  let total = 0;
  orderSummary.innerHTML = `
    <ul class="list-group mb-3">
      ${cart.map(item => {
        total += item.price * item.quantity;
        return `
          <li class="list-group-item d-flex justify-content-between align-items-center bg-dark text-light">
            ${item.name} (x${item.quantity})
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        `;
      }).join("")}
    </ul>
  `;

  checkoutTotal.textContent = total.toFixed(2);
});

// ----------------- Place Order -----------------
document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName").value;
  const address = document.getElementById("address").value;
  const payment = document.querySelector("input[name='payment']:checked").value;

  if (!payment) {
    alert("⚠️ Please select a payment method.");
    return;
  }

  // Clear cart after successful order
  localStorage.removeItem("cart");

  // Show success popup
  Swal.fire({
    icon: "success",
    title: "🎉 Order Confirmed!",
    html: `
      <b>${name}</b>, your order has been placed successfully.<br><br>
      Address: <b>${address}</b><br>
      Payment Method: <b>${payment}</b>
    `,
    confirmButtonText: "Track Order",
    confirmButtonColor: "#00ffcc",
    background: "#111",
    color: "#fff",
    timer: 3000,
    timerProgressBar: true
  }).then(() => {
    // 👇 Yahan redirect karna hai
    window.location.href = "order.html"; 
  });
});




// Copy bank account number
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(btn.dataset.copy);
    Swal.fire("✅ Copied!", "Bank account number copied to clipboard.", "success");
  });
});
