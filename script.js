 const products = [
  { id: 1, name: "T-shirt", price: 299, image: "https://via.placeholder.com/200x150?text=T-shirt" },
  { id: 2, name: "Jeans", price: 799, image: "https://via.placeholder.com/200x150?text=Jeans" },
  { id: 3, name: "Sneakers", price: 1499, image: "https://via.placeholder.com/200x150?text=Sneakers" },
  { id: 4, name: "Cap", price: 199, image: "https://via.placeholder.com/200x150?text=Cap" },
  { id: 5, name: "Jacket", price: 999, image: "https://via.placeholder.com/200x150?text=Jacket" }
];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const cartIcon = document.getElementById("cart-icon");
const cartSection = document.getElementById("cart");
const themeToggle = document.getElementById("theme-toggle");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {
  cartItems.innerHTML = "";
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });
  cartCount.textContent = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  cart.push(product);
  updateCart();
}

products.forEach((product) => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}" style="width:100%; border-radius:8px;">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
  `;
  productsContainer.appendChild(div);
});

cartIcon.addEventListener("click", () => {
  cartSection.classList.toggle("hidden");
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

updateCart();
