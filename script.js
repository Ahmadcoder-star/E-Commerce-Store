// =======================
// CART SYSTEM
// =======================

// Initialize cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in the navbar
function updateCartCount() {
    let count = cart.reduce((acc, item) => acc + item.quantity, 0);
    let cartCount = document.getElementById("cart-count");
    if (cartCount) cartCount.innerText = count;
}
updateCartCount();

// Add to cart functionality
document.addEventListener("click", function(e) {
    if (e.target.classList.contains("add-to-cart")) {
        const product = {
            id: e.target.getAttribute("data-id"),
            name: e.target.getAttribute("data-name"),
            price: parseFloat(e.target.getAttribute("data-price")),
            quantity: 1,
        };

        let existing = cart.find((item) => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        // alert(product.name + " added to cart!");
    }
});

// Render cart items on cart.html page
function renderCartItems() {
    let container = document.getElementById("cart-items");
    if (!container) return;

    container.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        container.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td>
          <input type="number" class="form-control quantity-input" data-id="${item.id}" value="${item.quantity}" min="1">
        </td>
        <td>$${subtotal.toFixed(2)}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="removeFromCart('${item.id}')">Remove</button>
        </td>
      </tr>
    `;
    });

    document.getElementById("cart-total").innerText = `$${total.toFixed(2)}`;
}

// Update quantity on cart page
document.addEventListener("change", function(e) {
    if (e.target.classList.contains("quantity-input")) {
        let id = e.target.getAttribute("data-id");
        let newQuantity = parseInt(e.target.value);
        let item = cart.find(item => item.id === id);
        if (item) {
            item.quantity = newQuantity;
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartCount();
            renderCartItems();
        }
    }
});

// Remove product from cart
function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
    alert("Item removed from cart!");
}

// Render items on checkout page
function renderCheckoutItems() {
    let container = document.getElementById("checkout-items");
    if (!container) return;

    container.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        container.innerHTML += `
      <li class="list-group-item d-flex justify-content-between lh-sm bg-black">
        <div>
          <h6 class="my-0 text-white">${item.name}</h6>
          <small class="text-light">Quantity: ${item.quantity}</small>
        </div>
        <span class="text-light">$${subtotal.toFixed(2)}</span>
      </li>
    `;
    });

    document.getElementById("checkout-total").innerText = `$${total.toFixed(2)}`;
}


// =======================
// RENDER PRODUCTS
// =======================
function renderProducts() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("product-list");
    if (!container) return;

    container.innerHTML = "";
    products.forEach((product) => {
        container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 product-card">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${product.name}</h5>
            <p>$${product.price}</p>
            <a href="product.html?id=${product.id}" class="btn btn-outline-info btn-sm">Details</a>
            <button class="btn btn-primary add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    });
}

function renderRecentProducts() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("recent-products");
    if (!container) return;

    container.innerHTML = "";
    products.slice(0, 4).forEach((product) => {
        container.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card h-100 product-card">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${product.name}</h5>
            <p>$${product.price}</p>
            <a href="product.html?id=${product.id}" class="btn btn-outline-info btn-sm">Details</a>
            <button class="btn btn-primary add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    });
}

// Render product details on product.html
function renderProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (!productId) return;

    let products = JSON.parse(localStorage.getItem("products")) || [];
    const product = products.find(p => p.id == productId);

    if (product) {
        document.getElementById("product-title").innerText = product.name;
        document.getElementById("product-image").src = product.image;
        document.getElementById("product-price").innerText = `$${product.price}`;
        document.getElementById("product-description").innerText = product.description;

        // Update Add to Cart button
        const addToCartBtn = document.getElementById("add-to-cart-btn");
        if (addToCartBtn) {
            addToCartBtn.setAttribute("data-id", product.id);
            addToCartBtn.setAttribute("data-name", product.name);
            addToCartBtn.setAttribute("data-price", product.price);
        }
    } else {
        const detailSection = document.querySelector(".product-detail-section");
        if(detailSection) {
            detailSection.innerHTML = "<p class='text-center'>Product not found!</p>";
        }
    }
}


window.onload = function() {
    renderRecentProducts();
    renderCartItems();
    renderProducts();
    renderCheckoutItems();
    renderProductDetails();
};


// =======================
// ADMIN REMOVE PRODUCTS
// =======================
function renderAdminProducts() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("admin-product-list");
    if (!container) return;

    container.innerHTML = "";
    products.forEach((product, index) => {
        container.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card h-100">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${product.name}</h5>
            <p>$${product.price}</p>
            <button class="btn btn-danger btn-sm" onclick="removeProduct(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
    });
}

function removeProduct(index) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));

    // Re-render all relevant pages
    renderAdminProducts();
    renderProducts();
    renderRecentProducts();
}