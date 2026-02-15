// Hot Page Add-to-Cart Enhancements

// Ensure DOM is Loaded
window.addEventListener("DOMContentLoaded", () => {
  const cartPanel = document.getElementById("cart-panel");
  const openCartBtn = document.getElementById("open-cart");
  const closeCartBtn = document.getElementById("close-cart");
  const addButtons = document.querySelectorAll(".add-to-cart");

  // OPEN CART
  function openCart() {
    cartPanel.classList.add("open");
  }

  // CLOSE CART
  function closeCart() {
    cartPanel.classList.remove("open");
  }

  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);

  // ADD TO CART + OPEN AUTOMATICALLY
  addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const item = {
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        image: btn.dataset.image
      };

      // Get old cart
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));

      // Add button animation
      btn.classList.add("added");
      setTimeout(() => btn.classList.remove("added"), 400);

      // Open cart panel
      openCart();
    });
  });
});
addButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if(!btn.dataset.name || !btn.dataset.price || !btn.dataset.image) return; // skip invalid
    const item = {
      name: btn.dataset.name,
      price: parseFloat(btn.dataset.price),
      image: btn.dataset.image
    };
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    openCart();
  });
});
