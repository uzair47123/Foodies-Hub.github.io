let cart = [];

function addToCart(item, price) {
  cart.push({ item, price });
  displayCart();
}

function displayCart() {
  let cartItems = document.getElementById("cartItems");
  let cartTotal = document.getElementById("cartTotal");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((c, index) => {
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `${c.item} - $${c.price} 
      <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">Remove</button>`;
    cartItems.appendChild(li);
    total += c.price;
  });

  cartTotal.textContent = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  displayCart();
}



// Search & Filter functionality
const searchBox = document.getElementById("searchBox");
const categoryFilter = document.getElementById("categoryFilter");

searchBox.addEventListener("input", filterMenu);
categoryFilter.addEventListener("change", filterMenu);

function filterMenu() {
  const query = searchBox.value.toLowerCase();
  const category = categoryFilter.value;

  document.querySelectorAll(".card").forEach(card => {
    const name = card.querySelector("h5").innerText.toLowerCase();
    const section = card.closest("section").id;

    const matchesSearch = name.includes(query);
    const matchesCategory = category === "all" || section === category;

    if (matchesSearch && matchesCategory) {
      card.parentElement.style.display = "block";
    } else {
      card.parentElement.style.display = "none";
    }
  });
}
