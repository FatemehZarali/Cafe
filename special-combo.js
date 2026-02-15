// Special Combo Page Add-to-Cart Enhancements

window.addEventListener("DOMContentLoaded", () => {
  const cartPanel = document.getElementById("cart-panel");
  const openCartBtn = document.getElementById("open-cart");
  const closeCartBtn = document.getElementById("close-cart");
  const addButtons = document.querySelectorAll(".add-to-cart");

  function openCart() { cartPanel.classList.add("open"); }
  function closeCart() { cartPanel.classList.remove("open"); }

  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);

  addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const item = {
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        image: btn.dataset.image
      };
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));

      btn.classList.add("added");
      setTimeout(() => btn.classList.remove("added"), 400);

      openCart();
    });
  });
});
