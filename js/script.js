// User authentication check
let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector("#links");

if (localStorage.getItem("username")) {
    if (links) links.remove();
    if (userInfo) userInfo.style.display = "flex";
    if (userD) userD.innerHTML = localStorage.getItem("username");
}

// Logout functionality
let logOutBtn = document.querySelector("#logout");
if (logOutBtn) {
    logOutBtn.addEventListener("click", function () {
        localStorage.clear();
        setTimeout(() => {
            window.location = "login.html";
        }, 1500);
    });
}

// Coffee products
let products = [
    {
        id: 1,
        title: "Espresso",
        category: "coffee",
        price: 3.99,
        imageUrl: "https://tse2.mm.bing.net/th/id/OIP.E7lgxX77ebrF5p5RNd5bKAHaLI?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        id: 2,
        title: "Cappuccino",
        category: "coffee",
        price: 4.99,
        imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Latte",
        category: "coffee",
        price: 5.49,
        imageUrl: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Croissant",
        category: "pastry",
        price: 2.99,
        imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Chocolate Muffin",
        category: "pastry",
        price: 3.49,
        imageUrl: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "Green Tea",
        category: "tea",
        price: 2.99,
        imageUrl: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

// Get cart and favorites from localStorage
let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];
let favorites = localStorage.getItem("favorites") ? JSON.parse(localStorage.getItem("favorites")) : [];

// DOM elements
let productsContainer = document.getElementById("productsContainer");
let searchInput = document.getElementById("searchInput");
let searchType = document.getElementById("searchType");
let searchBtn = document.getElementById("searchBtn");

// Helper functions
function isInCart(id) {
    return addedItem.some(item => item.id === id);
}

function isFavorite(id) {
    return favorites.some(item => item.id === id);
}

// Filter products based on search
function filterProducts() {
    let searchTerm = searchInput.value.toLowerCase();
    let type = searchType.value;
    
    if (searchTerm === "") return products;
    
    return products.filter(product => {
        if (type === "name") {
            return product.title.toLowerCase().includes(searchTerm);
        } else {
            return product.category.toLowerCase().includes(searchTerm);
        }
    });
}

// products on page
function drawProducts(itemsToDraw = products) {
    if (!productsContainer) return;
    
    let html = itemsToDraw.map(item => `
        <div class="col-md-6 col-lg-4">
            <div class="product-card">
                <div class="product-image">
                    <img src="${item.imageUrl}" alt="${item.title}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${item.title}</h3>
                    <div class="product-category">${item.category}</div>
                    <div class="product-price">$${item.price}</div>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="handleAddToCart(${item.id})">
                        ${isInCart(item.id) ? 'Remove From Cart' : 'Add to Cart'}
                    </button>
                    <i class="fas fa-heart favorite-btn ${isFavorite(item.id) ? 'active' : ''}" 
                       onclick="handleFavorite(${item.id})"></i>
                </div>
            </div>
        </div>
    `).join('');
    
    productsContainer.innerHTML = html;
}

// Search event listeners
if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        let filtered = filterProducts();
        drawProducts(filtered);
    });
}

if (searchInput) {
    searchInput.addEventListener("keyup", () => {
        let filtered = filterProducts();
        drawProducts(filtered);
    });
}

if (searchType) {
    searchType.addEventListener("change", () => {
        let filtered = filterProducts();
        drawProducts(filtered);
    });
}

// Handle add to cart
function handleAddToCart(id) {
    if (!localStorage.getItem("username")) {
        window.location = "register.html";
        return;
    }
    
    let choosenItem = products.find(item => item.id === id);
    let existingItemIndex = addedItem.findIndex(item => item.id === id);
    
    if (existingItemIndex > -1) {
        addedItem.splice(existingItemIndex, 1);
    } else {
        choosenItem.quantity = 1;
        addedItem.push(choosenItem);
    }
    
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    updateCartDropdown();
    drawProducts(filterProducts());
}

// Handle favorites
function handleFavorite(id) {
    if (!localStorage.getItem("username")) {
        window.location = "register.html";
        return;
    }
    
    let choosenItem = products.find(item => item.id === id);
    let existingItemIndex = favorites.findIndex(item => item.id === id);
    
    if (existingItemIndex > -1) {
        favorites.splice(existingItemIndex, 1);
    } else {
        favorites.push(choosenItem);
    }
    
    localStorage.setItem("favorites", JSON.stringify(favorites));
    drawProducts(filterProducts());
}

// Update cart dropdown
function updateCartDropdown() {
    let cartItemsDiv = document.getElementById("cartItems");
    let cartBadge = document.getElementById("cartBadge");
    
    if (!cartItemsDiv || !cartBadge) return;
    
    cartItemsDiv.innerHTML = "";
    
    addedItem.forEach(item => {
        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-quantity">
                    <button onclick="updateQuantityFromDropdown(${item.id}, -1)">-</button>
                    <span>${item.quantity || 1}</span>
                    <button onclick="updateQuantityFromDropdown(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });
    
    cartBadge.style.display = addedItem.length > 0 ? "flex" : "none";
    cartBadge.textContent = addedItem.length;
}

// Update quantity from dropdown
function updateQuantityFromDropdown(id, change) {
    let itemIndex = addedItem.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        if (!addedItem[itemIndex].quantity) addedItem[itemIndex].quantity = 1;
        addedItem[itemIndex].quantity += change;
        
        if (addedItem[itemIndex].quantity < 1) {
            addedItem.splice(itemIndex, 1);
        }
        
        localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        updateCartDropdown();
        drawProducts(filterProducts());
    }
}

// Toggle cart dropdown
let cartIcon = document.getElementById("cartIcon");
let cartDropdown = document.getElementById("cartDropdown");

if (cartIcon && cartDropdown) {
    cartIcon.addEventListener("click", function(e) {
        e.stopPropagation();
        if (addedItem.length > 0) {
            cartDropdown.classList.toggle("show");
        }
    });
    
    document.addEventListener("click", function() {
        cartDropdown.classList.remove("show");
    });
}

// Initialize
if (addedItem.length > 0) {
    updateCartDropdown();
}
drawProducts();

// Make functions global
window.handleAddToCart = handleAddToCart;
window.handleFavorite = handleFavorite;
window.updateQuantityFromDropdown = updateQuantityFromDropdown;