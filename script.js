
/* =====================================
   SS FUZZY CRAFT - PRODUCT & CART SYSTEM
===================================== */

// WhatsApp number পরে নিজের নম্বর দিয়ে বদলাবে
const WHATSAPP_NUMBER = "919239245406";

// All Products
const products = [

  // FLOWER LAMPS
  {name:"Peach Lily Glow", category:"Flower Lamps", price:825, image:"IMG-20261202-WA0045.jpg"},
  {name:"Sunset Bloom Lamp", category:"Flower Lamps", price:579, image:"IMG-20261202-WA0046.jpg"},
  {name:"Five Bloom Combo", category:"Flower Lamps", price:2499, image:"IMG-20261202-WA0047.jpg"},
  {name:"Moonlight Bloom", category:"Flower Lamps", price:819, image:"IMG-20261202-WA0044.jpg"},
  {name:"Golden Orchid Glow", category:"Flower Lamps", price:649, image:"IMG-20261202-WA0043.jpg"},
  {name:"Little Lily Lamp", category:"Flower Lamps", price:449, image:"IMG-20261202-WA0048.jpg"},
  {name:"Bluebell Fairy Cottage", category:"Flower Lamps", price:899, image:"IMG-20261202-WA0059.jpg"},
  {name:"Lavender Mushroom Cottage", category:"Flower Lamps", price:1299, image:"IMG-20261202-WA0060.jpg"},

  // KEY CHAINS
  {name:"Pink Octopus Charm", category:"Key Chains", price:149, image:"80940937e1489ae25dc5eb240dadeef8.jpg"},
  {name:"Pastel Flower Charm", category:"Key Chains", price:145, image:"3f8ce1299ee7943f4e40badc46005f63.jpg"},
  {name:"Kawaii Charm Combo", category:"Key Chains", price:499, image:"b20cbf15815af58e4e390280222b950b.jpg"},
  {name:"Blue Jellyfish Charm", category:"Key Chains", price:129, image:"f78968047ceb8bce8ea9f34c804b10d7.jpg"},
  {name:"Cocoa Paw Charm", category:"Key Chains", price:99, image:"9512d41afbf503a26e2f6a2b5edfeefb.jpg"},
  {name:"Jersey & Football Combo", category:"Key Chains", price:499, image:"9b0de47cb3f7da4f2d3de71efc731d32.jpg"},
  {name:"Panda Football Duo", category:"Key Chains", price:149, image:"5fa7c0d5d3b46d2bf04349a8ad31e575.jpg"},
  {name:"Bunny Carrot Pair", category:"Key Chains", price:279, image:"bf6ee2520857ba3e1911a130191966ca.jpg"},

  // ANIMALS & PLANTS
  {name:"Panda Bamboo Buddy", category:"Animals & Plants", price:1099, image:"054c6bf3c88fe40c5fcdc4e5208fc6e0.jpg"},

  // BOUQUETS
  {name:"Pink Lily Dream", category:"Bouquets", price:799, image:"IMG-20261202-WA0052.jpg"},
  {name:"Blue Love Bouquet", category:"Bouquets", price:699, image:"IMG-20261202-WA0053.jpg"},
  {name:"Golden Sunflower Bouquet", category:"Bouquets", price:749, image:"IMG-20261202-WA0055.jpg"},
  {name:"Burgundy Lily Bouquet", category:"Bouquets", price:589, image:"IMG-20261202-WA0061.jpg"},
  {name:"Blush Pink Bloom", category:"Bouquets", price:749, image:"IMG-20261203-WA0008.jpg"},
  {name:"Sky Blue Bloom", category:"Bouquets", price:1099, image:"IMG-20261203-WA0007.jpg"},
  {name:"Sunshine Daisy Bouquet", category:"Bouquets", price:749, image:"IMG-20261203-WA0006.jpg"},
  {name:"Pastel Bloom Collection", category:"Bouquets", price:699, image:"IMG-20261203-WA0005.jpg"},
  {name:"Blue Daisy Mini Bouquet", category:"Bouquets", price:529, image:"IMG-20261203-WA0002.jpg"},
  {name:"Lavender Lily Bouquet", category:"Bouquets", price:849, image:"IMG-20261203-WA0009.jpg"},

  // PLANTS
  {name:"Mini Bonsai Pot", category:"Plants", price:1599, image:"538894225e289b0b019f84d82fbc828b.jpg"},
  {name:"Evergreen Christmas Tree", category:"Plants", price:1699, image:"8d838f423dcad27c9e9720d24ea8d318.jpg"},
  {name:"Little Christmas Tree", category:"Plants", price:1349, image:"IMG-20261203-WA0001.jpg"},
  {name:"Cactus Duo Pot", category:"Plants", price:1299, image:"50a99f970eec80d02b251f9f78f92d88.jpg"},
  {name:"Mini Palm Tree", category:"Plants", price:799, image:"a90b5e6f6a73605604f7416190d452f9.jpg"},
  {name:"Green Garden Tree", category:"Plants", price:1499, image:"24da1facb5059b44137d362a41c4f439.jpg"},
  {name:"Variegated Snake Plant", category:"Plants", price:579, image:"d4272108899c5afa89c7ac74c3d4154c.jpg"},

  // FLOWER CARDS
  {name:"Mini Bloom Cards - Set of 5", category:"Flower Cards", price:699, image:"IMG-20261203-WA0004.jpg"},
  {name:"Everyday Flower Cards - Set of 7", category:"Flower Cards", price:999, image:"IMG-20261203-WA0003.jpg"},

  // WALL HANGINGS
  {name:"Daisy Arch Hanging", category:"Wall Hangings", price:799, image:"e7a0def68fdde1557993a22f614e27bb.jpg"},
  {name:"Blue Floral Hoop", category:"Wall Hangings", price:899, image:"2e93dba51e9fe8c029725253830e8eff.jpg"},
  {name:"Pink Lotus Hoop", category:"Wall Hangings", price:1149, image:"3ce667cd6492e817d9399d23d6f1d446.jpg"},
  {name:"Sunshine Daisy Cascade", category:"Wall Hangings", price:1399, image:"1f5e2414ddc216712904eb190758ce96.jpg"},
  {name:"Sunflower Wreath", category:"Wall Hangings", price:819, image:"c7e9eed0067888134e63aac0dd298e89.jpg"}
];

// Cart data
let cart = JSON.parse(localStorage.getItem("ssFuzzyCart")) || [];

// HTML elements
const productGrid = document.getElementById("product-grid");
const filterButtons = document.getElementById("filter-buttons");
const cartButton = document.getElementById("cart-button");
const cartCount = document.getElementById("cart-count");


// SHOW PRODUCTS
function showProducts(category = "All") {
  if (!productGrid) return;

  const filteredProducts = category === "All"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = filteredProducts.map(product => `
    <div class="product-card">
      <img
        src="./${product.image}"
        alt="${product.name}"
        loading="lazy"
        onerror="this.style.display='none'"
      >
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="product-price">₹${product.price.toLocaleString("en-IN")}</p>
        <button class="add-to-cart" data-name="${product.name}">
          Add to Cart +
        </button>
      </div>
    </div>
  `).join("");
}


// CATEGORY FILTER BUTTONS
function createFilters() {
  if (!filterButtons) return;

  const categories = [
    "All",
    "Flower Lamps",
    "Bouquets",
    "Key Chains",
    "Plants",
    "Flower Cards",
    "Wall Hangings",
    "Animals & Plants"
  ];

  filterButtons.innerHTML = categories.map(category => `
    <button
      class="filter-btn ${category === "All" ? "active" : ""}"
      data-filter="${category}">
      ${category}
    </button>
  `).join("");
}

createFilters();
showProducts();


// FILTER BUTTON CLICK
if (filterButtons) {
  filterButtons.addEventListener("click", function(event) {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    filterButtons.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    showProducts(button.dataset.filter);
  });
}


// CATEGORY CARD CLICK
document.querySelectorAll("[data-category]").forEach(card => {
  card.addEventListener("click", function() {
    const category = this.dataset.category;

    showProducts(category);

    filterButtons?.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === category);
    });

    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth"
    });
  });
});


// ADD TO CART
if (productGrid) {
  productGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".add-to-cart");
    if (!button) return;

    const product = products.find(p => p.name === button.dataset.name);
    if (!product) return;

    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({...product, quantity: 1});
    }

    saveCart();
    button.textContent = "Added ✓";

    setTimeout(() => {
      button.textContent = "Add to Cart +";
    }, 1000);
  });
}


// SAVE CART
function saveCart() {
  localStorage.setItem("ssFuzzyCart", JSON.stringify(cart));
  updateCartCount();
}


// CART ITEM COUNT
function updateCartCount() {
  if (!cartCount) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

updateCartCount();


// CREATE CART POPUP
const cartPopup = document.createElement("div");
cartPopup.id = "cart-popup";


cartPopup.innerHTML = `
  <div class="cart-box">
    <button class="cart-close" aria-label="Close cart">×</button>

    <h2>My Shopping Cart ♡</h2>

    <div id="cart-items"></div>
    <div class="cart-total"></div>

    <h3>Delivery Details</h3>

    <form id="customer-order-form">
      <input
        type="text"
        id="customer-name"
        placeholder="Your Full Name"
        required
      >

      <input
        type="tel"
        id="customer-phone"
        placeholder="Mobile Number (10 digits)"
        pattern="[6-9][0-9]{9}"
        maxlength="10"
        required
      >

      <textarea
        id="customer-address"
        placeholder="Full Delivery Address"
        rows="3"
        required
      ></textarea>

<button type="button" id="get-current-location">
  📍 Use My Current Location
</button>
<p id="location-status"></p>

      <input
        type="text"
        id="customer-pin"
        placeholder="6-digit PIN Code"
        pattern="[0-9]{6}"
        maxlength="6"
        required
      >

      <button type="submit" id="whatsapp-order">
        Confirm Order on WhatsApp ♡
      </button>
    </form>
  </div>
`;


document.body.appendChild(cartPopup);


// OPEN CART
function openCart() {
  cartPopup.classList.add("show");
  renderCart();
}

cartButton?.addEventListener("click", openCart);


// CLOSE CART
cartPopup.querySelector(".cart-close").addEventListener("click", () => {
  cartPopup.classList.remove("show");
});

cartPopup.addEventListener("click", event => {
  if (event.target === cartPopup) {
    cartPopup.classList.remove("show");
  }
});


// SHOW CART ITEMS
function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.querySelector(".cart-total");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty ♡</p>";
    cartTotal.textContent = "Total: ₹0";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>₹${item.price.toLocaleString("en-IN")} × ${item.quantity}</p>
      </div>

      <div class="cart-controls">
        <button data-action="minus" data-name="${item.name}">−</button>
        <span>${item.quantity}</span>
        <button data-action="plus" data-name="${item.name}">+</button>
        <button data-action="remove" data-name="${item.name}">Remove</button>
      </div>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  cartTotal.textContent = `Total: ₹${total.toLocaleString("en-IN")}`;
}


// CART QUANTITY & REMOVE
document.getElementById("cart-items").addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const name = button.dataset.name;
  const action = button.dataset.action;
  const item = cart.find(product => product.name === name);

  if (!item) return;

  if (action === "plus") {
    item.quantity++;
  }

  if (action === "minus") {
    item.quantity--;
    if (item.quantity <= 0) {
      cart = cart.filter(product => product.name !== name);
    }
  }

  if (action === "remove") {
    cart = cart.filter(product => product.name !== name);
  }

  saveCart();
  renderCart();
});


// WHATSAPP ORDER

/* CUSTOMER DETAILS + WHATSAPP ORDER */

let customerMapLink = "";

document.getElementById("get-current-location")
.addEventListener("click", function () {
  const status = document.getElementById("location-status");

  if (!navigator.geolocation) {
    status.textContent = "Location is not supported.";
    return;
  }

  status.textContent = "Getting your location...";

  navigator.geolocation.getCurrentPosition(
    function (position) {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      customerMapLink = `https://www.google.com/maps?q=${lat},${lng}`;

      status.textContent = "Location added successfully!";
    },
    function () {
      status.textContent = "Could not get location. Please enter address manually.";
    }
  );
});

document.getElementById("customer-order-form")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const pin = document.getElementById("customer-pin").value.trim();

    if (!name || !phone || !address || !pin) {
      alert("Please fill in all delivery details.");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(pin)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (WHATSAPP_NUMBER.includes("X")) {
      alert("Business WhatsApp number is not set.");
      return;
    }

    let message = "Hello SS Fuzzy Craft! ♡\n";
    message += "I would like to place an order.\n\n";

    message += "CUSTOMER DETAILS\n";
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Address: ${address}\n`;
    message += `PIN Code: ${pin}\n\n`;
<CodeBlock language="javascript" editable>
if (customerMapLink) {
  message += `Google Maps Location: $DIL0\n`;
}

if (customerMapLink) {
  message += `Google Maps Location: ${customerMapLink}\n`;
}

    message += "ORDER DETAILS\n";

    cart.forEach(item => {
      message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    const total = cart.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    message += `\nTotal Product Amount: ₹${total}\n`;
    message += "\nPlease confirm my order and delivery charges.";

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  });
