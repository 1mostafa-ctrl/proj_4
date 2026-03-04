let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector("#links");

if (localStorage.getItem("username")) {
    if (links) links.style.display = "none";
    if (userInfo) userInfo.style.display = "flex";
    if (userD) userD.innerHTML = `<i class="fas fa-user me-1"></i>${localStorage.getItem("username")}`;
}

// Logout functionality
let logOutBtn = document.querySelector("#logout");
if (logOutBtn) {
    logOutBtn.addEventListener("click", function (e) {
        e.preventDefault();
        localStorage.clear();
        setTimeout(() => {
            window.location = "login.html";
        }, 1500);
    });
}

// Update cart badge
let cartBadge = document.getElementById("cartBadge");
let cartProducts = localStorage.getItem("ProductsInCart");
if (cartBadge && cartProducts) {
    let items = JSON.parse(cartProducts);
    if (items.length > 0) {
        cartBadge.style.display = "flex";
        cartBadge.textContent = items.length;
    }
}