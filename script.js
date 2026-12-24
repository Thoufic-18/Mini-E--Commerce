// ShopLite: beginner-friendly mini e-commerce app

// Product data is stored in JavaScript objects.
// The page creates product cards from this array.
const products = [
  { id: 1, name: "Everyday Backpack", category: "Accessories", price: 1299, emoji: "🎒", color: "#e8e2d4" },
  { id: 2, name: "Wireless Headphones", category: "Electronics", price: 1899, emoji: "🎧", color: "#e1e9e5" },
  { id: 3, name: "Ceramic Coffee Mug", category: "Home", price: 399, emoji: "☕", color: "#eee2dc" },
  { id: 4, name: "Classic Wristwatch", category: "Accessories", price: 2499, emoji: "⌚", color: "#e8e5d8" },
  { id: 5, name: "Running Sneakers", category: "Fashion", price: 2199, emoji: "👟", color: "#e2e7ef" },
  { id: 6, name: "Desk Plant", category: "Home", price: 299, emoji: "🪴", color: "#e4ebdf" },
  { id: 7, name: "Sunglasses", category: "Fashion", price: 799, emoji: "🕶️", color: "#eee7d9" },
  { id: 8, name: "Smart Speaker", category: "Electronics", price: 1599, emoji: "🔊", color: "#e5e3ed" }
];

// Cart stores product IDs and quantities, for example: { 1: 2, 3: 1 }
const cart = {};

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutButton = document.getElementById("checkoutButton");
const toast = document.getElementById("toast");

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

// Render all product cards dynamically from the products array.
function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-art" style="background:${product.color}">
        <span aria-hidden="true">${product.emoji}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-button" data-add="${product.id}">+ Add</button>
        </div>
      </div>
    </article>
  `).join("");
}

// Add one item to the cart.
function addToCart(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  renderCart();
  showToast("Added to your cart");
}

// Calculate the total number of units in the cart.
function getCartCount() {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

// Calculate the total price of all cart items.
function getCartTotal() {
  return products.reduce((sum, product) => {
    return sum + product.price * (cart[product.id] || 0);
  }, 0);
}

// Render cart contents and update item count and total.
function renderCart() {
  cartCount.textContent = getCartCount();
  cartTotal.textContent = formatPrice(getCartTotal());
  checkoutButton.disabled = getCartCount() === 0;

  const selectedProducts = products.filter(product => cart[product.id] > 0);

  if (selectedProducts.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <span>🛍️</span>
        <h3>Your cart is empty</h3>
        <p>Add a few products to get started.</p>
      </div>`;
    return;
  }

  cartItems.innerHTML = selectedProducts.map(product => `
    <div class="cart-row">
      <div class="mini-art" style="background:${product.color}">${product.emoji}</div>
      <div>
        <h4>${product.name}</h4>
        <p class="muted">${formatPrice(product.price)} each</p>
        <div class="quantity">
          <button data-decrease="${product.id}" aria-label="Decrease ${product.name} quantity">−</button>
          <span>${cart[product.id]}</span>
          <button data-increase="${product.id}" aria-label="Increase ${product.name} quantity">+</button>
        </div>
      </div>
      <div>
        <strong>${formatPrice(product.price * cart[product.id])}</strong><br>
        <button class="remove-button" data-remove="${product.id}">Remove</button>
      </div>
    </div>
  `).join("");
}

function changeQuantity(productId, amount) {
  cart[productId] = (cart[productId] || 0) + amount;
  if (cart[productId] <= 0) delete cart[productId];
  renderCart();
}

function openCart() {
  cartOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartOverlay.hidden = true;
  document.body.style.overflow = "";
}

function openCheckoutPreview() {
  if (getCartCount() === 0) return;

  const selectedProducts = products.filter(product => cart[product.id] > 0);
  document.getElementById("previewItems").innerHTML = selectedProducts.map(product => `
    <div class="preview-row">
      <span>${product.name} × ${cart[product.id]}</span>
      <strong>${formatPrice(product.price * cart[product.id])}</strong>
    </div>
  `).join("");

  document.getElementById("previewTotal").textContent = formatPrice(getCartTotal());
  checkoutModal.hidden = false;
}

function closeCheckoutPreview() {
  checkoutModal.hidden = true;
}

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// Event delegation: one listener handles all product Add buttons.
productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(Number(addButton.dataset.add));
});

// Event delegation handles quantity and remove buttons in the cart.
cartItems.addEventListener("click", event => {
  const target = event.target;
  if (target.dataset.increase) changeQuantity(Number(target.dataset.increase), 1);
  if (target.dataset.decrease) changeQuantity(Number(target.dataset.decrease), -1);
  if (target.dataset.remove) {
    delete cart[Number(target.dataset.remove)];
    renderCart();
    showToast("Item removed");
  }
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) closeCart();
});
checkoutButton.addEventListener("click", openCheckoutPreview);
document.getElementById("closeCheckout").addEventListener("click", closeCheckoutPreview);
checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) closeCheckoutPreview();
});
document.getElementById("finishButton").addEventListener("click", () => {
  closeCheckoutPreview();
  closeCart();
  showToast("Checkout preview completed — thank you!");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCheckoutPreview();
    closeCart();
  }
});

// Initial page setup.
renderProducts();
renderCart();
