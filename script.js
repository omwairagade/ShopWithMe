// LOGIN CHECK

const user = localStorage.getItem("loggedInUser");

if (!user) {
  window.location.href = "login.html";
}

document.getElementById("welcome").innerText = `👤 ${user}`;

// PRODUCTS

const products = [

  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "images/laptop.jpg"
  },

  {
    id: 2,
    name: "Phone",
    price: 20000,
    image: "images/mobile.jpg"
  },

  {
    id: 3,
    name: "Headphones",
    price: 2000,
    image: "images/headphone.jpg"
  },

  {
    id: 4,
    name: "Smart Watch",
    price: 5000,
    image: "images/smartwatch.jpg"
  },

  {
    id: 5,
    name: "Keyboard",
    price: 1500,
    image: "images/keyboard.jpg"
  },

  {
    id: 6,
    name: "Mouse",
    price: 800,
    image: "images/mouse.jpg"
  },

  {
    id: 7,
    name: "Tablet",
    price: 15000,
    image: "images/tablet.jpg"
  },

  {
    id: 8,
    name: "Camera",
    price: 30000,
    image: "images/camera.jpeg"
  }

];

// CART

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// WISHLIST

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// SHOW PRODUCTS

function showProducts(list = products) {

  const div = document.getElementById("products");

  div.innerHTML = "";

  list.forEach(product => {

    div.innerHTML += `

      <div class="product">

        <button class="wishlist-btn"
          onclick="addToWishlist(${product.id})">
          ❤️
        </button>

        <img src="${product.image}" class="product-img">

        <h3>${product.name}</h3>

        <p>₹${product.price}</p>

        <p>⭐⭐⭐⭐☆</p>

        <button onclick="addToCart(${product.id})">
          Add To Cart
        </button>

      </div>

    `;
  });
}

// ADD TO CART

function addToCart(id) {

  const existing = cart.find(item => item.id === id);

  if (existing) {

    existing.quantity += 1;

  } else {

    const product = products.find(p => p.id === id);

    cart.push({
      ...product,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  showCart();

  showToast("Product Added ✅");
}

// REMOVE FROM CART

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  showCart();

  showToast("Product Removed ❌");
}

// INCREASE QUANTITY

function increaseQty(id) {

  const item = cart.find(p => p.id === id);

  item.quantity++;

  localStorage.setItem("cart", JSON.stringify(cart));

  showCart();
}

// DECREASE QUANTITY

function decreaseQty(id) {

  const item = cart.find(p => p.id === id);

  if (item.quantity > 1) {

    item.quantity--;

  } else {

    removeFromCart(id);

    return;
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  showCart();
}

// SHOW CART

function showCart() {

  const div = document.getElementById("cart");

  div.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {

    div.innerHTML = `

      <div class="empty-cart">

        <h2>🛒 Your Cart is Empty</h2>

      </div>

    `;

    return;
  }

  cart.forEach(item => {

    total += item.price * item.quantity;

    div.innerHTML += `

      <div class="product">

        <img src="${item.image}" class="product-img">

        <h3>${item.name}</h3>

        <p>₹${item.price}</p>

        <div class="qty-box">

          <button onclick="decreaseQty(${item.id})">
            -
          </button>

          <span>${item.quantity}</span>

          <button onclick="increaseQty(${item.id})">
            +
          </button>

        </div>

        <p>Total: ₹${item.price * item.quantity}</p>

        <button onclick="removeFromCart(${item.id})">
          Remove
        </button>

      </div>

    `;
  });

  div.innerHTML += `

    <h2 style="padding:20px;">
      Grand Total: ₹${total}
    </h2>

  `;
}

// UPDATE CART COUNT

function updateCartCount() {

  const count = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  document.getElementById("cart-count").innerText = count;
}

// SEARCH PRODUCTS

function searchProducts() {

  const value = document
    .getElementById("search")
    .value
    .toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(value)
  );

  showProducts(filtered);
}

// CHECKOUT

function goToCheckout() {

  if (cart.length === 0) {

    showToast("Cart is Empty ❌");

    return;
  }

  window.location.href = "checkout.html";
}

// DARK MODE

function toggleDarkMode() {

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {

    localStorage.setItem("theme", "dark");

  } else {

    localStorage.setItem("theme", "light");
  }
}

if (localStorage.getItem("theme") === "dark") {

  document.body.classList.add("dark");
}

// LOGOUT

function logout() {

  localStorage.removeItem("loggedInUser");

  window.location.href = "login.html";
}

// TOAST NOTIFICATION

function showToast(message) {

  const toast = document.createElement("div");

  toast.innerText = message;

  toast.classList.add("toast");

  document.body.appendChild(toast);

  setTimeout(() => {

    toast.remove();

  }, 3000);
}

// WISHLIST

function addToWishlist(id) {

  const product = products.find(p => p.id === id);

  wishlist.push(product);

  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  showToast("Added To Wishlist ❤️");
}

// INITIALIZE

showProducts();

showCart();

updateCartCount();