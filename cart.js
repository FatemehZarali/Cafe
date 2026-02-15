/* ===================== CART SYSTEM WITH QUANTITY + REMOVE BUTTON ===================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Render Cart Items
function updateCartUI() {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total-price");

  list.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <span class="remove-btn" data-index="${index}">×</span>

      <img src="${item.image}" />

      <div class="info">
        <p class="name">${item.name}</p>
        <p class="price">$${(item.price * item.qty).toFixed(2)}</p>
      </div>

      <div class="qty-box">
  <button class="qty-btn plus" data-index="${index}">+</button>
  <span class="qty">${item.qty}</span>
  <button class="qty-btn minus" data-index="${index}">-</button>
</div>
    `;

    list.appendChild(li);
  });

  totalEl.textContent = total.toFixed(2);
  saveCart();
}

// Add to cart
function addToCart(item) {
  const found = cart.find((p) => p.name === item.name);

  if (found) {
    found.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  saveCart();
  updateCartUI();
}

// Handle quantity buttons & remove button
function setupButtons() {
  document.addEventListener("click", (e) => {

    // PLUS BUTTON
    if (e.target.classList.contains("plus")) {
      let index = e.target.dataset.index;
      cart[index].qty++;
      updateCartUI();
    }

    // MINUS BUTTON
    if (e.target.classList.contains("minus")) {
      let index = e.target.dataset.index;
      cart[index].qty--;

      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }

      updateCartUI();
    }

    // REMOVE BUTTON (×)
    if (e.target.classList.contains("remove-btn")) {
      let index = e.target.dataset.index;
      cart.splice(index, 1);
      updateCartUI();
    }
  });
}

// Open Cart
function openCartPanel() {
  document.getElementById("cart-panel").classList.add("open");
}

// Close Cart
function closeCartPanel() {
  document.getElementById("cart-panel").classList.remove("open");
}

// Setup Add-to-Cart Buttons
function setupAddButtons() {
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = {
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        image: btn.dataset.image,
      };

      addToCart(item);
      openCartPanel();
    });
  });
}

// Initialize
window.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
  setupAddButtons();
  setupButtons();

  document.getElementById("open-cart").addEventListener("click", openCartPanel);
  document.getElementById("close-cart").addEventListener("click", closeCartPanel);
});