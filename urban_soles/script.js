const products = [
  {
    id: 1,
    name: "Black High-Top Sneaker",
    category: "sneakers",
    price: 4500,
    image: "images/jordan4-black.jpg",
    tag: "BEST SELLER"
  },
  {
    id: 2,
    name: "White & Burgundy High-Top",
    category: "sneakers",
    price: 4500,
    image: "images/jordan4-white-red.jpg",
    tag: "NEW"
  },
  {
    id: 3,
    name: "Black Double-Buckle Slides",
    category: "slides",
    price: 1500,
    image: "images/black-slides.jpg",
    tag: "POPULAR"
  },
  {
    id: 4,
    name: "White & Black Puma-Style Sneaker",
    category: "sneakers",
    price: 3500,
    image: "images/puma-white-black.jpg",
    tag: "TRENDING"
  },
  {
    id: 5,
    name: "Brown Double-Buckle Slides",
    category: "slides",
    price: 1500,
    image: "images/brown-slides.jpg",
    tag: "NEW"
  }
];

let cart = JSON.parse(localStorage.getItem("urbanSolesCart")) || [];

const productsEl = document.getElementById("products");
const cartEl = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");

const money = n => `KSh ${n.toLocaleString()}`;

function renderProducts(category = "all") {
  const list = category === "all" ? products : products.filter(p => p.category === category);
  productsEl.innerHTML = list.map(p => `
    <article class="product">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="tag">${p.tag}</span>
      </div>
      <div class="product-info">
        <div class="category">${p.category}</div>
        <h3>${p.name}</h3>
        <div class="price">${money(p.price)}</div>
        <button class="add" onclick="addToCart(${p.id})">Add to Order</button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty++;
  else cart.push({...product, qty: 1});
  saveCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function saveCart() {
  localStorage.setItem("urbanSolesCart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartCountEl.textContent = count;
  cartTotalEl.textContent = money(total);

  if (!cart.length) {
    cartItemsEl.innerHTML = `<p style="color:#777;text-align:center;padding:40px 0">Your order is empty. Add a pair to get started.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <strong>${item.name}</strong>
        <div>${item.qty} × ${money(item.price)}</div>
      </div>
      <button class="remove" onclick="removeFromCart(${item.id})">×</button>
    </div>
  `).join("");
}

function openCart() {
  cartEl.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartEl.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.category);
  });
});

document.getElementById("checkout").addEventListener("click", () => {
  if (!cart.length) {
    alert("Please add a product first.");
    return;
  }

  const lines = cart.map(item =>
    `${item.name} — ${item.qty} × ${money(item.price)}`
  ).join("\n");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const message =
    `Hi Urban Soles! I would like to place an order:\n\n${lines}\n\nTotal: ${money(total)}\n\nPlease confirm available sizes and delivery/collection options.`;

  window.open(`https://wa.me/254791299696?text=${encodeURIComponent(message)}`, "_blank");
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("show");
});

renderProducts();
renderCart();
