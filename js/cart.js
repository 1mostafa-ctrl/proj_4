let cartItems = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];
let favorites = localStorage.getItem("favorites") ? JSON.parse(localStorage.getItem("favorites")) : [];
let cartContainer = document.getElementById("cartItems");
let favoritesContainer = document.getElementById("favoriteItems");
let cartTotal = document.getElementById("cartTotal");

// cart items 
function drawCartItems() {
    if (!cartContainer) return;
    
    if (cartItems.length === 0) {
        cartContainer.innerHTML = '<div class="empty-message"><i class="fas fa-shopping-cart fa-3x mb-3"></i><h4>Your cart is empty</h4><p>Add some delicious coffee items!</p></div>';
        if (cartTotal) cartTotal.querySelector("span").textContent = "$0";
        return;
    }
    
    let html = cartItems.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.imageUrl}" alt="${item.title}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-category">${item.category}</div>
                <div class="cart-item-price">$${item.price}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity || 1}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `).join('');
    
    cartContainer.innerHTML = html;
    calculateTotal();
}

// favorite items 
function drawFavoriteItems() {
    if (!favoritesContainer) return;
    
    if (favorites.length === 0) {
        favoritesContainer.innerHTML = '<div class="empty-message"><i class="fas fa-heart fa-3x mb-3"></i><h4>No favorite items yet</h4><p>Click the heart icon on products you love!</p></div>';
        return;
    }
    
    let html = favorites.map(item => `
        <div class="favorite-item">
            <div class="favorite-item-image">
                <img src="${item.imageUrl}" alt="${item.title}">
            </div>
            <div class="favorite-item-info">
                <div class="favorite-item-title">${item.title}</div>
                <div class="favorite-item-price">$${item.price}</div>
            </div>
            <button class="favorite-btn" onclick="removeFromFavorites(${item.id})">
                <i class="fas fa-heart"></i>
            </button>
        </div>
    `).join('');
    
    favoritesContainer.innerHTML = html;
}

// Update quantity
function updateQuantity(id, change) {
    let itemIndex = cartItems.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        if (!cartItems[itemIndex].quantity) cartItems[itemIndex].quantity = 1;
        cartItems[itemIndex].quantity += change;
        
        if (cartItems[itemIndex].quantity < 1) {
            cartItems.splice(itemIndex, 1);
        }
        
        localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
        drawCartItems();
        updateHeaderBadge();
    }
}

// Remove from cart
function removeFromCart(id) {
    cartItems = cartItems.filter(item => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
    drawCartItems();
    updateHeaderBadge();
}

// Remove from favorites
function removeFromFavorites(id) {
    favorites = favorites.filter(item => item.id !== id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    drawFavoriteItems();
}

// Calculate total
function calculateTotal() {
    let total = cartItems.reduce((sum, item) => {
        return sum + (item.price * (item.quantity || 1));
    }, 0);
    
    if (cartTotal) {
        cartTotal.querySelector("span").textContent = `$${total.toFixed(2)}`;
    }
}

// Update header badge
function updateHeaderBadge() {
    let badge = document.getElementById("cartBadge");
    if (badge) {
        badge.style.display = cartItems.length > 0 ? "flex" : "none";
        badge.textContent = cartItems.length;
    }
}

// Initialize
drawCartItems();
drawFavoriteItems();
updateHeaderBadge();

// Make functions global
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.removeFromFavorites = removeFromFavorites;