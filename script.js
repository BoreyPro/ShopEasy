const API = "https://fakestoreapi.com/products";

const products = document.getElementById("products");

const search = document.getElementById("search");

const cartCount = document.getElementById("cart-count");

const wishCount = document.getElementById("wish-count");

let data = [];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

updateBadge();

async function loadProducts() {
  const res = await fetch(API);

  data = await res.json();

  displayProducts(data);
}

function displayProducts(items) {
  products.innerHTML = "";

  items.forEach((product) => {
    products.innerHTML += `

<div class="card">

<img src="${product.image}">

<h3>${product.title}</h3>

<p>${product.category}</p>

<p>⭐ ${product.rating.rate}</p>

<div class="price">$${product.price}</div>

<div class="actions">

<button class="wish"
onclick="addWishlist(${product.id})">

❤️

</button>

<button class="cart"
onclick="addCart(${product.id})">

Add Cart

</button>

</div>

</div>

`;
  });
}

function addCart(id) {
  const product = data.find((p) => p.id === id);

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateBadge();

  toast("Added to Cart");
}

function addWishlist(id) {
  const product = data.find((p) => p.id === id);

  wishlist.push(product);

  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  updateBadge();

  toast("Added to Wishlist");
}

function updateBadge() {
  cartCount.innerHTML = cart.length;

  wishCount.innerHTML = wishlist.length;
}

search.addEventListener("keyup", () => {
  let value = search.value.toLowerCase();

  let filtered = data.filter((p) => p.title.toLowerCase().includes(value));

  displayProducts(filtered);
});

document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
};

function toast(msg) {
  const t = document.getElementById("toast");

  t.innerHTML = msg;

  t.style.display = "block";

  setTimeout(() => {
    t.style.display = "none";
  }, 2000);
}

loadProducts();
