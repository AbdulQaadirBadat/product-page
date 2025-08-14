const products = [
    { id: 1, name: "T-Shirt", category: "clothing", price: 150, img: "https://via.placeholder.com/200" },
    { id: 2, name: "Jeans", category: "clothing", price: 400, img: "https://via.placeholder.com/200" },
    { id: 3, name: "Smartphone", category: "electronics", price: 3500, img: "https://via.placeholder.com/200" },
    { id: 4, name: "Headphones", category: "electronics", price: 800, img: "https://via.placeholder.com/200" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");

function renderProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    productList.innerHTML = "";

    products
        .filter(p => (selectedCategory === "all" || p.category === selectedCategory) &&
                     p.name.toLowerCase().includes(searchText))
        .forEach(product => {
            const productDiv = document.createElement("div");
            productDiv.classList.add("product");
            productDiv.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>R${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            `;
            productList.appendChild(productDiv);
        });
}

function addToCart(id) {
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    cartCount.textContent = `🛒 Cart: ${cart.length}`;
}

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);

renderProducts();
updateCartCount();