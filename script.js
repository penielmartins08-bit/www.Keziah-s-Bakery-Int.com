// Bakery Products
const products = [
  { id: 1, name: "Chocolate Cupcake", price: 3 },
  { id: 2, name: "Red Velvet Slice", price: 4 },
  { id: 3, name: "Blueberry Muffin", price: 2.5 },
  { id: 4, name: "Cinnamon Roll", price: 3.5 }
];

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-items");
let cart = [];

// Display products
if (productList) {
  products.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <h3>${prod.name}</h3>
      <p>$${prod.price.toFixed(2)}</p>
      <button onclick="addToCart(${prod.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  const item = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...item, qty: 1 });
  renderCart();
}

// Render cart
function renderCart() {
  cartList.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.qty}`;
    cartList.appendChild(li);
  });
}

// Checkout
const checkoutBtn = document.getElementById("checkout");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    const name = prompt("Enter your name:");
    const address = prompt("Enter your address:");
    const location = prompt("Enter your location (e.g. city or neighborhood):");
    if (!name || !address || !location  ) return alert("All fields are required!");

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push({ name, address, location, items: cart });
    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Order placed successfully!");
    cart = [];
    renderCart();
  });
}
